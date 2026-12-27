import { extname } from "node:path";
import { Injectable } from "@nestjs/common";
import {
  BadRequestException,
  ForbiddenException,
  NotFoundException,
} from "@nestjs/common";
import { InjectDataSource } from "@nestjs/typeorm";
import { DataSource } from "typeorm";
import { NotificationStatus, DeadlineBase } from "../common/enums.js";
import { Country } from "../database/entities/country.entity.js";
import { Notification } from "../database/entities/notification.entity.js";
import { RevisionRequest } from "../database/entities/revision-request.entity.js";
import { SubmitNotificationDto } from "./dto/submit-notification.dto.js";
import { DeadlinePreviewDto } from "./dto/deadline-preview.dto.js";
import { DeadlineCalculator } from "./deadline-calculator.service.js";
import { FileStorage } from "./file-storage.js";
import { isOverdue } from "./overdue.js";
import { NotificationRepository } from "./notification.repository.js";
import { StatusHistoryRepository } from "./status-history.repository.js";
import { DomainError } from "../common/domain-error.js";

export interface NotificationView {
  id: number;
  status: NotificationStatus;
  foreignerLastName: string;
  foreignerFirstName: string;
  foreignerBirthDate: string;
  citizenship: string;
  citizenshipName: string;
  category: string;
  wasRegistered: boolean;
  placeChanged: boolean;
  propertyAddress: string;
  entryDate: string;
  arrivalDate: string;
  deadlineDate: string | null;
  deadlineDays: number | null;
  sentAt: Date | null;
  overdue: boolean;
  attachments?: Array<{ id: number; docType: string; uploadedAt: Date }>;
}

export interface DeadlinePreviewView {
  deadlineDate: string;
  days: number;
  base: DeadlineBase;
}

const REQUIRED_DOC_TYPES = ["passport", "migration_card"];

@Injectable()
export class NotificationService {
  constructor(
    private readonly notifications: NotificationRepository,
    private readonly history: StatusHistoryRepository,
    private readonly calculator: DeadlineCalculator,
    private readonly storage: FileStorage,
    @InjectDataSource()
    private readonly dataSource: DataSource,
  ) {}

  async deadlinePreview(dto: DeadlinePreviewDto): Promise<DeadlinePreviewView> {
    const { rule, deadlineDate } = await this.calculator.calculate(
      dto.citizenship,
      dto.category,
      dto.wasRegistered,
      dto.placeChanged,
      dto.entryDate,
      dto.arrivalDate,
    );
    return { deadlineDate, days: rule.deadlineDays, base: rule.countFrom };
  }

  async submit(
    ownerId: number,
    dto: SubmitNotificationDto,
    files: Express.Multer.File[],
  ): Promise<{
    notificationId: number;
    status: NotificationStatus;
    deadlineDate: string | null;
    overdue: boolean;
  }> {
    const docTypes = this.parseDocTypes(dto.docTypes, files.length);

    let notification: Notification;
    let openRequest: RevisionRequest | null = null;
    if (dto.notificationId !== undefined) {
      const found = await this.notifications.findById(dto.notificationId);
      if (
        !found ||
        (found.status !== NotificationStatus.Draft &&
          found.status !== NotificationStatus.UnderRevision)
      ) {
        throw new DomainError(
          "notification_not_submittable",
          "Notification not found or has already been submitted",
        );
      }
      if (found.owner.id !== ownerId) {
        throw new ForbiddenException("No access to this notification");
      }
      notification = found;
      if (found.status === NotificationStatus.UnderRevision) {
        openRequest = await this.notifications.openRevisionRequest(found.id);
      }
    } else {
      notification = new Notification();
      notification.status = NotificationStatus.Draft;
      notification.sentAt = null;
      notification.deadlineDate = null;
      notification.rule = null;
    }
    const isNew = dto.notificationId === undefined;

    if (
      notification.status === NotificationStatus.Draft &&
      files.length === 0
    ) {
      throw new DomainError(
        "documents_required",
        "Copies of documents are required",
      );
    }

    notification.owner = { id: ownerId } as Notification["owner"];
    notification.foreignerLastName = dto.foreignerLastName;
    notification.foreignerFirstName = dto.foreignerFirstName;
    notification.foreignerBirthDate = dto.foreignerBirthDate;
    notification.citizenship = { isoCode: dto.citizenship } as Country;
    notification.category = dto.category;
    notification.wasRegistered = dto.wasRegistered;
    notification.placeChanged = dto.placeChanged;
    notification.propertyAddress = dto.propertyAddress;
    notification.entryDate = dto.entryDate;
    notification.arrivalDate = dto.arrivalDate;

    const { rule, deadlineDate } = await this.calculator.calculate(
      dto.citizenship,
      dto.category,
      dto.wasRegistered,
      dto.placeChanged,
      dto.entryDate,
      dto.arrivalDate,
    );
    notification.rule = rule;
    notification.deadlineDate = deadlineDate;

    // Файлы загружаются в S3 до записи в БД: если загрузка не удалась,
    // никакие изменения заявления не сохраняются.
    const uploads: Array<{ fileKey: string; docType: string }> = [];
    try {
      for (const [index, file] of files.entries()) {
        uploads.push({
          fileKey: await this.storage.upload(file),
          docType: docTypes[index] ?? "document",
        });
      }
    } catch {
      await this.storage.remove(
        uploads.map((upload) => upload.fileKey),
      );
      throw new BadRequestException({
        message: "File upload failed, no changes were saved",
        notificationId: isNew ? null : notification.id,
      });
    }

    try {
      // Все изменения БД одной транзакцией: при любой ошибке внутри
      // база откатывается к состоянию до подачи.
      return await this.dataSource.transaction(async (manager) => {
        const now = new Date();
        if (notification.status === NotificationStatus.Draft) {
          notification.submit(now);
        } else {
          notification.resubmit(now);
          if (openRequest) {
            openRequest.resolve();
            await this.notifications.saveRevisionRequest(openRequest, manager);
          }
        }
        const saved = await this.notifications.save(notification, manager);
        for (const upload of uploads) {
          await this.notifications.addAttachment(
            saved.id,
            upload.docType,
            upload.fileKey,
            openRequest?.id ?? null,
            manager,
          );
        }
        const attachments = await this.notifications.listAttachments(
          saved.id,
          manager,
        );
        const present = new Set(attachments.map((item) => item.docType));
        const missing = REQUIRED_DOC_TYPES.filter((type) => !present.has(type));
        if (missing.length > 0) {
          throw new DomainError(
            "documents_required",
            `Required document copies are missing: ${missing.join(", ")}`,
          );
        }
        if (openRequest) {
          const requested = openRequest.requestedDocTypes
            ? (JSON.parse(openRequest.requestedDocTypes) as string[])
            : [];
          const requestAttachments =
            await this.notifications.listRequestAttachments(
              saved.id,
              openRequest.id,
              manager,
            );
          const sentNow = new Set(
            requestAttachments.map((item) => item.docType),
          );
          const notSent = requested.filter((type) => !sentNow.has(type));
          if (notSent.length > 0) {
            throw new DomainError(
              "revision_documents_missing",
              `Requested documents are still missing: ${notSent.join(", ")}`,
            );
          }
        }
        await this.history.add(
          saved.id,
          saved.status,
          ownerId,
          undefined,
          manager,
        );
        return {
          notificationId: saved.id,
          status: saved.status,
          deadlineDate: saved.deadlineDate,
          overdue: isOverdue(saved),
        };
      });
    } catch (error) {
      // База уже откатилась, остаётся убрать загруженные файлы из S3.
      await this.storage.remove(uploads.map((upload) => upload.fileKey));
      throw error;
    }
  }

  async get(
    ownerId: number,
    notificationId: number,
  ): Promise<NotificationView> {
    const notification = await this.loadOwned(ownerId, notificationId);
    const attachments =
      await this.notifications.listAttachments(notificationId);
    return {
      ...this.toView(notification),
      attachments: attachments.map((attachment) => ({
        id: attachment.id,
        docType: attachment.docType,
        uploadedAt: attachment.uploadedAt,
      })),
    };
  }

  async list(ownerId: number): Promise<NotificationView[]> {
    const notifications = await this.notifications.findByOwner(ownerId);
    return notifications.map((notification) => this.toView(notification));
  }

  async getHistory(ownerId: number, notificationId: number) {
    const notification = await this.loadOwned(ownerId, notificationId);
    const entries = await this.history.forNotification(notification.id);
    return entries.map((entry) => ({
      status: entry.status,
      changedAt: entry.changedAt,
      comment: entry.comment,
    }));
  }

  async getDocument(
    ownerId: number,
    notificationId: number,
  ): Promise<{ content: Buffer; fileName: string }> {
    const notification = await this.loadOwned(ownerId, notificationId);
    const document = await this.notifications.findRegistrationDocument(
      notification.id,
    );
    if (!document) {
      throw new DomainError(
        "document_not_ready",
        "Registration document is not issued yet",
      );
    }
    const content = await this.storage.download(document.fileKey);
    return {
      content,
      fileName: `registration-document-${document.issueDate}${extname(document.fileKey)}`,
    };
  }

  private async loadOwned(
    ownerId: number,
    notificationId: number,
  ): Promise<Notification> {
    const notification = await this.notifications.findById(notificationId);
    if (!notification) {
      throw new NotFoundException("Notification not found");
    }
    if (notification.owner.id !== ownerId) {
      throw new ForbiddenException("No access to this notification");
    }
    return notification;
  }

  private toView(notification: Notification): NotificationView {
    return {
      id: notification.id,
      status: notification.status,
      foreignerLastName: notification.foreignerLastName,
      foreignerFirstName: notification.foreignerFirstName,
      foreignerBirthDate: notification.foreignerBirthDate,
      citizenship: notification.citizenship.isoCode,
      citizenshipName: notification.citizenship.name,
      category: notification.category,
      wasRegistered: notification.wasRegistered,
      placeChanged: notification.placeChanged,
      propertyAddress: notification.propertyAddress,
      entryDate: notification.entryDate,
      arrivalDate: notification.arrivalDate,
      deadlineDate: notification.deadlineDate,
      deadlineDays: notification.rule?.deadlineDays ?? null,
      sentAt: notification.sentAt,
      overdue: isOverdue(notification),
    };
  }

  private parseDocTypes(docTypes: string, fileCount: number): string[] {
    let parsed: unknown;
    try {
      parsed = JSON.parse(docTypes);
    } catch {
      throw new DomainError(
        "invalid_doc_types",
        "docTypes must be a JSON array of strings",
      );
    }
    if (
      !Array.isArray(parsed) ||
      parsed.length !== fileCount ||
      parsed.some((item) => typeof item !== "string" || item.length === 0)
    ) {
      throw new DomainError(
        "invalid_doc_types",
        "docTypes must match the number of files",
      );
    }
    return parsed as string[];
  }
}
