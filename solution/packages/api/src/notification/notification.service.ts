import { extname } from "node:path";
import { Injectable } from "@nestjs/common";
import {
  BadRequestException,
  ForbiddenException,
  NotFoundException,
} from "@nestjs/common";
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

    let saved = await this.notifications.save(notification);

    const { rule, deadlineDate } = await this.calculator.calculate(
      dto.citizenship,
      dto.category,
      dto.wasRegistered,
      dto.placeChanged,
      dto.entryDate,
      dto.arrivalDate,
    );
    saved.rule = rule;
    saved.deadlineDate = deadlineDate;
    saved = await this.notifications.save(saved);

    const uploadedKeys: string[] = [];
    const addedAttachments: number[] = [];
    try {
      for (const [index, file] of files.entries()) {
        const fileKey = await this.storage.upload(file);
        uploadedKeys.push(fileKey);
        addedAttachments.push(
          await this.notifications.addAttachment(
            saved.id,
            docTypes[index] ?? "document",
            fileKey,
            openRequest?.id ?? null,
          ),
        );
      }
    } catch {
      await this.rollbackSubmit(saved.id, addedAttachments, uploadedKeys, isNew);
      throw new BadRequestException({
        message: "File upload failed, partially saved changes are rolled back",
        notificationId: isNew ? null : saved.id,
      });
    }

    const attachments = await this.notifications.listAttachments(saved.id);
    const present = new Set(attachments.map((item) => item.docType));
    const missing = REQUIRED_DOC_TYPES.filter((type) => !present.has(type));
    if (missing.length > 0) {
      throw new DomainError(
        "documents_required",
        `Required document copies are missing: ${missing.join(", ")}`,
      );
    }

    const now = new Date();
    if (notification.status === NotificationStatus.Draft) {
      notification.submit(now);
    } else {
      notification.resubmit(now);
      if (openRequest) {
        openRequest.resolve();
        await this.notifications.saveRevisionRequest(openRequest);
      }
    }
    await this.notifications.save(saved);
    await this.history.add(saved.id, saved.status, ownerId);

    return {
      notificationId: saved.id,
      status: saved.status,
      deadlineDate: saved.deadlineDate,
      overdue: isOverdue(saved),
    };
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

  private async rollbackSubmit(
    notificationId: number,
    attachmentIds: number[],
    fileKeys: string[],
    deleteNotification: boolean,
  ): Promise<void> {
    try {
      if (attachmentIds.length > 0) {
        await this.notifications.removeAttachments(attachmentIds);
      }
      await this.storage.remove(fileKeys);
      if (deleteNotification) {
        await this.notifications.removeNotification(notificationId);
      }
    } catch {
      // rollback is best-effort, the original error is reported anyway
    }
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
