import { extname } from "node:path";
import { Injectable, NotFoundException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { InjectDataSource } from "@nestjs/typeorm";
import { DataSource } from "typeorm";
import { type Environment } from "../config/configuration.js";
import { NotificationStatus } from "../common/enums.js";
import { RegistrationDocument } from "../database/entities/registration-document.entity.js";
import { RevisionRequest } from "../database/entities/revision-request.entity.js";
import { Notification } from "../database/entities/notification.entity.js";
import { FileStorage } from "../notification/file-storage.js";
import { isOverdue } from "../notification/overdue.js";
import { NotificationRepository } from "../notification/notification.repository.js";
import { StatusHistoryRepository } from "../notification/status-history.repository.js";
import { DomainError } from "../common/domain-error.js";

export interface OfficerNotificationView {
  id: number;
  status: NotificationStatus;
  ownerName: string;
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

export interface StoredFile {
  content: Buffer;
  fileName: string;
}

@Injectable()
export class OfficerService {
  constructor(
    private readonly notifications: NotificationRepository,
    private readonly history: StatusHistoryRepository,
    private readonly storage: FileStorage,
    private readonly config: ConfigService<Environment, true>,
    @InjectDataSource()
    private readonly dataSource: DataSource,
  ) {}

  async queue(): Promise<OfficerNotificationView[]> {
    const notifications = await this.notifications.listQueue();
    return notifications.map((notification) => this.toView(notification));
  }

  async get(notificationId: number): Promise<OfficerNotificationView> {
    const notification = await this.load(notificationId);
    const attachments =
      await this.notifications.findAttachments(notificationId);
    return {
      ...this.toView(notification),
      attachments: attachments.map((attachment) => ({
        id: attachment.id,
        docType: attachment.docType,
        uploadedAt: attachment.uploadedAt,
      })),
    };
  }

  async getHistory(notificationId: number) {
    const notification = await this.load(notificationId);
    const entries = await this.history.forNotification(notification.id);
    return entries.map((entry) => ({
      status: entry.status,
      changedAt: entry.changedAt,
      comment: entry.comment,
    }));
  }

  async open(notificationId: number, officerId: number) {
    return this.dataSource.transaction(async (manager) => {
      const notification = await this.notifications.findByIdForUpdate(
        notificationId,
        manager,
      );
      if (!notification || notification.status === NotificationStatus.Draft) {
        throw new NotFoundException("Notification not found");
      }
      notification.startReview();
      await this.notifications.save(notification, manager);
      await this.history.add(
        notificationId,
        notification.status,
        officerId,
        undefined,
        manager,
      );
      return { notificationId, status: notification.status };
    });
  }

  async sendForRevision(
    notificationId: number,
    officerId: number,
    comment: string,
    requestedDocTypes: string[],
  ) {
    const known = new Set(
      this.config
        .get("documents", { infer: true })
        .docTypes.map((item) => item.value),
    );
    const unknown = requestedDocTypes.filter((type) => !known.has(type));
    if (unknown.length > 0) {
      throw new DomainError(
        "unknown_doc_type",
        `Unknown document types: ${unknown.join(", ")}`,
      );
    }
    return this.dataSource.transaction(async (manager) => {
      const notification = await this.notifications.findByIdForUpdate(
        notificationId,
        manager,
      );
      if (!notification) {
        throw new NotFoundException("Notification not found");
      }
      if (notification.status !== NotificationStatus.UnderReview) {
        throw new DomainError(
          "notification_not_under_review",
          "Only a notification under review can be returned for revision",
        );
      }
      if (comment.length === 0 && requestedDocTypes.length === 0) {
        throw new DomainError(
          "revision_request_empty",
          "Revision request requires a comment or requested documents",
        );
      }
      const request = new RevisionRequest();
      request.notification = notification;
      request.officer = { id: officerId } as RevisionRequest["officer"];
      request.comment = comment;
      request.requestedDocTypes = JSON.stringify(requestedDocTypes);
      request.createdAt = new Date();
      request.resolvedAt = null;
      await this.notifications.addRevisionRequest(request, manager);
      notification.returnForRevision();
      await this.notifications.save(notification, manager);
      await this.history.add(
        notificationId,
        notification.status,
        officerId,
        comment,
        manager,
      );
      return { notificationId, status: notification.status };
    });
  }

  async getDocument(notificationId: number): Promise<StoredFile> {
    const notification = await this.load(notificationId);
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

  async reject(notificationId: number, officerId: number, reason: string) {
    return this.dataSource.transaction(async (manager) => {
      const notification = await this.notifications.findByIdForUpdate(
        notificationId,
        manager,
      );
      if (!notification) {
        throw new NotFoundException("Notification not found");
      }
      if (notification.status !== NotificationStatus.UnderReview) {
        throw new DomainError(
          "notification_not_under_review",
          "Only a notification under review can be rejected",
        );
      }
      notification.reject(reason);
      await this.notifications.save(notification, manager);
      await this.history.add(
        notificationId,
        notification.status,
        officerId,
        reason,
        manager,
      );
      return { notificationId, status: notification.status };
    });
  }

  async approve(
    notificationId: number,
    officerId: number,
    documentFile: Express.Multer.File | undefined,
  ) {
    if (!documentFile || documentFile.size === 0) {
      throw new DomainError(
        "document_file_required",
        "Registration document file is required",
      );
    }
    const fileKey = await this.storage.upload(documentFile);
    try {
      return await this.dataSource.transaction(async (manager) => {
        const notification = await this.notifications.findByIdForUpdate(
          notificationId,
          manager,
        );
        if (!notification) {
          throw new NotFoundException("Notification not found");
        }
        notification.register();
        const document = new RegistrationDocument();
        document.notification = notification;
        document.officer = { id: officerId } as RegistrationDocument["officer"];
        document.issueDate = new Date().toISOString().slice(0, 10);
        document.fileKey = fileKey;
        await this.notifications.setRegistrationDocument(document, manager);
        await this.notifications.save(notification, manager);
        await this.history.add(
          notificationId,
          notification.status,
          officerId,
          undefined,
          manager,
        );
        return {
          notificationId,
          status: notification.status,
          deadlineDate: notification.deadlineDate,
          overdue: isOverdue(notification),
        };
      });
    } catch (error) {
      await this.storage.remove([fileKey]);
      throw error;
    }
  }

  async downloadAttachment(
    notificationId: number,
    attachmentId: number,
  ): Promise<StoredFile> {
    const notification = await this.load(notificationId);
    const attachment = await this.notifications.findAttachment(
      notification.id,
      attachmentId,
    );
    if (!attachment) {
      throw new NotFoundException("Attachment not found");
    }
    const content = await this.storage.download(attachment.fileKey);
    return {
      content,
      fileName: `${attachment.docType}${extname(attachment.fileKey)}`,
    };
  }

  private async load(notificationId: number) {
    const notification = await this.notifications.findById(notificationId);
    if (!notification || notification.status === NotificationStatus.Draft) {
      throw new NotFoundException("Notification not found");
    }
    return notification;
  }

  private toView(notification: Notification): OfficerNotificationView {
    const owner = notification.owner;
    return {
      id: notification.id,
      status: notification.status,
      ownerName: `${owner.lastName} ${owner.firstName}`,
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
}
