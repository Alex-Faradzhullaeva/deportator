import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { NotificationStatus } from "../../common/enums.js";
import { Notification } from "./notification.entity.js";
import { User } from "./user.entity.js";

@Entity("status_history")
export class StatusHistoryEntry {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => Notification, { nullable: false, onDelete: "CASCADE" })
  @JoinColumn({ name: "notification_id" })
  notification!: Notification;

  @Column({ type: "enum", enum: NotificationStatus })
  status!: NotificationStatus;

  @ManyToOne(() => User, { nullable: false })
  @JoinColumn({ name: "changed_by" })
  changedBy!: User;

  @Column({ type: "timestamptz" })
  changedAt!: Date;

  @Column({ type: "varchar", nullable: true })
  comment!: string | null;
}
