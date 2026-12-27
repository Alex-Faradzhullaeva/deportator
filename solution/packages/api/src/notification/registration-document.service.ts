import { extname } from "node:path";
import { Injectable } from "@nestjs/common";
import {
  ForbiddenException,
  NotFoundException,
} from "@nestjs/common";
import { NotificationRepository } from "./notification.repository.js";
import { FileStorage } from "./file-storage.js";
import { DomainError } from "../common/domain-error.js";

export interface RegistrationDocumentFile {
  content: Buffer;
  fileName: string;
}

@Injectable()
export class RegistrationDocumentService {
  constructor(
    private readonly notifications: NotificationRepository,
    private readonly storage: FileStorage,
  ) {}

  async get(
    ownerId: number,
    notificationId: number,
  ): Promise<RegistrationDocumentFile> {
    const notification = await this.notifications.findById(notificationId);
    if (!notification) {
      throw new NotFoundException("Notification not found");
    }
    if (notification.owner.id !== ownerId) {
      throw new ForbiddenException("No access to this notification");
    }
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
}
