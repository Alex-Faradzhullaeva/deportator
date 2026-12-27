import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Notification } from "./notification.entity.js";
import { RevisionRequest } from "./revision-request.entity.js";

@Entity("attachments")
export class Attachment {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => Notification, { nullable: false, onDelete: "CASCADE" })
  @JoinColumn({ name: "notification_id" })
  notification!: Notification;

  @ManyToOne(() => RevisionRequest, { nullable: true, onDelete: "CASCADE" })
  @JoinColumn({ name: "revision_request_id" })
  revisionRequest!: RevisionRequest | null;

  @Column({ type: "varchar" })
  docType!: string;

  @Column({ type: "varchar" })
  fileKey!: string;

  @Column({ type: "timestamptz" })
  uploadedAt!: Date;
}
