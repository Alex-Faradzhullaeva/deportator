import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { ForeignerCategory, NotificationStatus } from "../../common/enums.js";
import { DomainError } from "../../common/domain-error.js";
import { Country } from "./country.entity.js";
import { DeadlineRule } from "./deadline-rule.entity.js";
import { User } from "./user.entity.js";

export interface NotificationForm {
  foreignerLastName: string;
  foreignerFirstName: string;
  foreignerBirthDate: string;
  citizenshipIsoCode: string;
  category: ForeignerCategory;
  wasRegistered: boolean;
  placeChanged: boolean;
  propertyAddress: string;
  entryDate: string;
  arrivalDate: string;
}

@Entity("notifications")
export class Notification {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => User, { nullable: false, onDelete: "CASCADE" })
  @JoinColumn({ name: "owner_id" })
  owner!: User;

  @ManyToOne(() => DeadlineRule, { nullable: false, onDelete: "RESTRICT" })
  @JoinColumn({ name: "deadline_rule_id" })
  rule!: DeadlineRule | null;

  @Column({ type: "varchar" })
  foreignerLastName!: string;

  @Column({ type: "varchar" })
  foreignerFirstName!: string;

  @Column({ type: "date" })
  foreignerBirthDate!: string;

  @ManyToOne(() => Country, { nullable: false })
  @JoinColumn({ name: "citizenship_iso_code" })
  citizenship!: Country;

  @Column({ type: "enum", enum: ForeignerCategory })
  category!: ForeignerCategory;

  @Column({ type: "boolean" })
  wasRegistered!: boolean;

  @Column({ type: "boolean" })
  placeChanged!: boolean;

  @Column({ type: "varchar" })
  propertyAddress!: string;

  @Column({ type: "date" })
  entryDate!: string;

  @Column({ type: "date" })
  arrivalDate!: string;

  @Column({ type: "date", nullable: true })
  deadlineDate!: string | null;

  @Column({ type: "enum", enum: NotificationStatus })
  status!: NotificationStatus;

  @Column({ type: "timestamptz", nullable: true })
  sentAt!: Date | null;

  update(form: NotificationForm): void {
    this.foreignerLastName = form.foreignerLastName;
    this.foreignerFirstName = form.foreignerFirstName;
    this.foreignerBirthDate = form.foreignerBirthDate;
    this.citizenship = { isoCode: form.citizenshipIsoCode } as Country;
    this.category = form.category;
    this.wasRegistered = form.wasRegistered;
    this.placeChanged = form.placeChanged;
    this.propertyAddress = form.propertyAddress;
    this.entryDate = form.entryDate;
    this.arrivalDate = form.arrivalDate;
  }

  setDeadline(rule: DeadlineRule, deadlineDate: string): void {
    this.rule = rule;
    this.deadlineDate = deadlineDate;
  }

  submit(now: Date): void {
    if (this.status !== NotificationStatus.Draft) {
      throw new DomainError(
        "notification_not_draft",
        "Only a draft notification can be submitted",
      );
    }
    this.sentAt = now;
    this.status = NotificationStatus.Sent;
  }

  startReview(): void {
    if (this.status !== NotificationStatus.Sent) {
      throw new DomainError(
        "notification_not_sent",
        "Only a sent notification can be taken for review",
      );
    }
    this.status = NotificationStatus.UnderReview;
  }

  returnForRevision(): void {
    if (this.status !== NotificationStatus.UnderReview) {
      throw new DomainError(
        "notification_not_under_review",
        "Only a notification under review can be returned for revision",
      );
    }
    this.status = NotificationStatus.UnderRevision;
  }

  resubmit(now: Date): void {
    if (this.status !== NotificationStatus.UnderRevision) {
      throw new DomainError(
        "notification_not_under_revision",
        "Only a notification under revision can be resubmitted",
      );
    }
    this.sentAt = now;
    this.status = NotificationStatus.UnderReview;
  }

  register(): void {
    if (this.status !== NotificationStatus.UnderReview) {
      throw new DomainError(
        "notification_not_under_review",
        "Only a notification under review can be registered",
      );
    }
    this.status = NotificationStatus.Registered;
  }

  reject(reason: string): void {
    if (this.status !== NotificationStatus.UnderReview) {
      throw new DomainError(
        "notification_not_under_review",
        "Only a notification under review can be rejected",
      );
    }
    if (reason.length === 0) {
      throw new DomainError(
        "rejection_reason_required",
        "Rejection reason is required",
      );
    }
    this.status = NotificationStatus.Rejected;
  }
}
