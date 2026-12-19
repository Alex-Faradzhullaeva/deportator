import { InjectRepository } from "@nestjs/typeorm";
import { Injectable } from "@nestjs/common";
import { IsNull, Repository } from "typeorm";
import { NotificationStatus } from "../common/enums.js";
import { Attachment } from "../database/entities/attachment.entity.js";
import { Notification } from "../database/entities/notification.entity.js";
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
  ) {}

  save(notification: Notification): Promise<Notification> {
    return this.notifications.save(notification);
  }

  findById(notificationId: number): Promise<Notification | null> {
    return this.notifications.findOne({
      where: { id: notificationId },
      relations: { owner: true, citizenship: true, rule: true },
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
  ): Promise<void> {
    await this.attachments.insert({
      notification: { id: notificationId },
      docType,
      fileKey,
      uploadedAt: new Date(),
    });
  }

  listAttachments(notificationId: number): Promise<Attachment[]> {
    return this.attachments.find({
      where: { notification: { id: notificationId } },
    });
  }

  async addRevisionRequest(request: RevisionRequest): Promise<void> {
    await this.revisionRequests.insert(request);
  }

  openRevisionRequest(notificationId: number): Promise<RevisionRequest | null> {
    return this.revisionRequests.findOne({
      where: { notification: { id: notificationId }, resolvedAt: IsNull() },
      order: { id: "DESC" },
    });
  }

  async saveRevisionRequest(request: RevisionRequest): Promise<void> {
    await this.revisionRequests.save(request);
  }

  async listOpen(): Promise<Notification[]> {
    return this.notifications.find({
      where: [
        { status: NotificationStatus.Sent },
        { status: NotificationStatus.UnderRevision },
      ],
      relations: { owner: true, citizenship: true, rule: true },
      order: { id: "ASC" },
    });
  }
}
