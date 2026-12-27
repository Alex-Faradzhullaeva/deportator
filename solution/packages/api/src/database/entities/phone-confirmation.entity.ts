import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { User } from "./user.entity.js";

@Entity("phone_confirmations")
export class PhoneConfirmation {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => User, { nullable: false, onDelete: "CASCADE" })
  @JoinColumn({ name: "user_id" })
  user!: User;

  @Column({ type: "varchar" })
  code!: string;

  @Column({ type: "timestamptz" })
  expiresAt!: Date;

  @Column({ type: "timestamptz", nullable: true })
  confirmedAt!: Date | null;

  verify(code: string, now: Date): boolean {
    return (
      this.code === code &&
      this.confirmedAt === null &&
      this.expiresAt.getTime() > now.getTime()
    );
  }
}
