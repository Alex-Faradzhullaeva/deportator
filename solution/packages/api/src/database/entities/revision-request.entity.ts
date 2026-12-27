import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { DomainError } from "../../common/domain-error.js";
import { Notification } from "./notification.entity.js";
import { User } from "./user.entity.js";

@Entity("revision_requests")
export class RevisionRequest {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => Notification, { nullable: false, onDelete: "CASCADE" })
  @JoinColumn({ name: "notification_id" })
  notification!: Notification;

  @ManyToOne(() => User, { nullable: false })
  @JoinColumn({ name: "officer_id" })
  officer!: User;

  @Column({ type: "varchar" })
  comment!: string;

  @Column({ type: "varchar", nullable: true })
  requestedDocTypes!: string | null;

  @Column({ type: "timestamptz" })
  createdAt!: Date;

  @Column({ type: "timestamptz", nullable: true })
  resolvedAt!: Date | null;

  resolve(): void {
    if (this.resolvedAt !== null) {
      throw new DomainError(
        "revision_already_resolved",
        "Revision request is already resolved",
      );
    }
    this.resolvedAt = new Date();
  }
}
