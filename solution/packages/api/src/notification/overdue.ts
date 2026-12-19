import { Notification } from "../database/entities/notification.entity.js";

export function isOverdue(notification: Notification): boolean {
  if (notification.deadlineDate === null || notification.sentAt === null) {
    return false;
  }
  const sentDate = notification.sentAt.toISOString().slice(0, 10);
  return notification.deadlineDate < sentDate;
}
