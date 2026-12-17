import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";
import { UserRole } from "../../common/enums.js";

@Entity("users")
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "enum", enum: UserRole })
  role!: UserRole;

  @Column({ type: "varchar" })
  lastName!: string;

  @Column({ type: "varchar" })
  firstName!: string;

  @Column({ type: "varchar", nullable: true })
  middleName!: string | null;

  @Index({ unique: true })
  @Column({ type: "varchar" })
  phone!: string;

  @Column({ type: "boolean" })
  phoneConfirmed!: boolean;

  @Column({ type: "varchar", nullable: true })
  passwordHash!: string | null;

  @Column({ type: "timestamptz" })
  createdAt!: Date;
}
