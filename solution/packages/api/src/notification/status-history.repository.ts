import { InjectRepository } from "@nestjs/typeorm";
import { Injectable } from "@nestjs/common";
import { Repository, type EntityManager } from "typeorm";
import { NotificationStatus } from "../common/enums.js";
import { StatusHistoryEntry } from "../database/entities/status-history.entity.js";

@Injectable()
export class StatusHistoryRepository {
  constructor(
    @InjectRepository(StatusHistoryEntry)
    private readonly history: Repository<StatusHistoryEntry>,
  ) {}

  async add(
    notificationId: number,
    status: NotificationStatus,
    userId: number,
    comment?: string,
    manager?: EntityManager,
  ): Promise<void> {
    await (manager?.getRepository(StatusHistoryEntry) ?? this.history).insert({
      notification: { id: notificationId },
      status,
      changedBy: { id: userId },
      changedAt: new Date(),
      comment: comment ?? null,
    });
  }

  forNotification(notificationId: number): Promise<StatusHistoryEntry[]> {
    return this.history.find({
      where: { notification: { id: notificationId } },
      order: { id: "ASC" },
    });
  }
}
