import { InjectRepository } from "@nestjs/typeorm";
import { Injectable } from "@nestjs/common";
import { In, IsNull, Repository, type EntityManager } from "typeorm";
import { NotificationStatus } from "../common/enums.js";
import { Attachment } from "../database/entities/attachment.entity.js";
import { Notification } from "../database/entities/notification.entity.js";
import { RegistrationDocument } from "../database/entities/registration-document.entity.js";
import { RevisionRequest } from "../database/entities/revision-request.entity.js";

@Injectable()
export class NotificationRepository {
  constructor(
    @InjectRepository(Notification)
    private readonly notifications: Repository<Notification>,
    @InjectRepository(Attachment)
    private readonly attachments: Repository<Attachment>,
    @InjectRepository(RevisionRequest)
    private readonly revisionRequests: Repository<RevisionRequest>,
    @InjectRepository(RegistrationDocument)
    private readonly registrationDocuments: Repository<RegistrationDocument>,
  ) {}

  save(
    notification: Notification,
    manager?: EntityManager,
  ): Promise<Notification> {
    return (manager?.getRepository(Notification) ?? this.notifications).save(
      notification,
    );
  }

  findById(notificationId: number): Promise<Notification | null> {
    return this.notifications.findOne({
      where: { id: notificationId },
      relations: { owner: true, citizenship: true, rule: true },
    });
  }

  findByIdForUpdate(
    notificationId: number,
    manager: EntityManager,
  ): Promise<Notification | null> {
    return manager.getRepository(Notification).findOne({
      where: { id: notificationId },
      relations: { owner: true, citizenship: true, rule: true },
      lock: { mode: "pessimistic_write" },
    });
  }

  findByOwner(ownerId: number): Promise<Notification[]> {
    return this.notifications.find({
      where: { owner: { id: ownerId } },
      relations: { citizenship: true, rule: true },
      order: { id: "DESC" },
    });
  }

  async addAttachment(
    notificationId: number,
    docType: string,
    fileKey: string,
    revisionRequestId: number | null,
    manager?: EntityManager,
  ): Promise<number> {
    const result = await (
      manager?.getRepository(Attachment) ?? this.attachments
    ).insert({
      notification: { id: notificationId },
      docType,
      fileKey,
      uploadedAt: new Date(),
      revisionRequest:
        revisionRequestId === null ? null : { id: revisionRequestId },
    });
    return (result.identifiers[0] as { id: number }).id;
  }

  findAttachments(
    notificationId: number,
    manager?: EntityManager,
  ): Promise<Attachment[]> {
    return (manager?.getRepository(Attachment) ?? this.attachments).find({
      where: { notification: { id: notificationId } },
    });
  }

  listRequestAttachments(
    notificationId: number,
    revisionRequestId: number,
    manager?: EntityManager,
  ): Promise<Attachment[]> {
    return (manager?.getRepository(Attachment) ?? this.attachments).find({
      where: {
        notification: { id: notificationId },
        revisionRequest: { id: revisionRequestId },
      },
    });
  }

  async removeAttachments(
    attachmentIds: number[],
    manager?: EntityManager,
  ): Promise<void> {
    if (attachmentIds.length === 0) {
      return;
    }
    await (manager?.getRepository(Attachment) ?? this.attachments).delete(
      attachmentIds,
    );
  }

  findAttachment(
    notificationId: number,
    attachmentId: number,
  ): Promise<Attachment | null> {
    return this.attachments.findOne({
      where: { id: attachmentId, notification: { id: notificationId } },
    });
  }

  findRegistrationDocument(
    notificationId: number,
  ): Promise<RegistrationDocument | null> {
    return this.registrationDocuments.findOne({
      where: { notification: { id: notificationId } },
    });
  }

  async setRegistrationDocument(
    document: RegistrationDocument,
    manager?: EntityManager,
  ): Promise<void> {
    await (
      manager?.getRepository(RegistrationDocument) ?? this.registrationDocuments
    ).insert(document);
  }

  async addRevisionRequest(
    request: RevisionRequest,
    manager?: EntityManager,
  ): Promise<void> {
    await (
      manager?.getRepository(RevisionRequest) ?? this.revisionRequests
    ).insert(request);
  }

  findOpenRevisionRequest(
    notificationId: number,
  ): Promise<RevisionRequest | null> {
    return this.revisionRequests.findOne({
      where: { notification: { id: notificationId }, resolvedAt: IsNull() },
      order: { id: "DESC" },
    });
  }

  listRevisionRequests(notificationId: number): Promise<RevisionRequest[]> {
    return this.revisionRequests.find({
      where: { notification: { id: notificationId } },
      order: { id: "ASC" },
    });
  }

  async saveRevisionRequest(
    request: RevisionRequest,
    manager?: EntityManager,
  ): Promise<void> {
    await (
      manager?.getRepository(RevisionRequest) ?? this.revisionRequests
    ).save(request);
  }

  async listQueue(): Promise<Notification[]> {
    return this.notifications.find({
      where: {
        status: In([NotificationStatus.Sent, NotificationStatus.UnderReview]),
      },
      relations: { owner: true, citizenship: true, rule: true },
      order: { id: "DESC" },
    });
  }
}
