import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Notification } from "./notification.entity.js";
import { User } from "./user.entity.js";

@Entity("registration_documents")
export class RegistrationDocument {
  @PrimaryGeneratedColumn()
  id!: number;

  @Index({ unique: true })
  @ManyToOne(() => Notification, { nullable: false, onDelete: "CASCADE" })
  @JoinColumn({ name: "notification_id" })
  notification!: Notification;

  @ManyToOne(() => User, { nullable: false })
  @JoinColumn({ name: "officer_id" })
  officer!: User;

  @Column({ type: "date" })
  issueDate!: string;

  @Column({ type: "varchar" })
  fileKey!: string;
}
