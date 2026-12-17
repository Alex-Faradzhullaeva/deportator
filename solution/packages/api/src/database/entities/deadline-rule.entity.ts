import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { DeadlineBase, ForeignerCategory } from "../../common/enums.js";
import { Country } from "./country.entity.js";

@Entity("deadline_rules")
export class DeadlineRule {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => Country, { nullable: true, onDelete: "CASCADE" })
  @JoinColumn({ name: "country_iso_code" })
  country!: Country | null;

  @Column({ type: "enum", enum: ForeignerCategory })
  category!: ForeignerCategory;

  @Column({ type: "integer" })
  deadlineDays!: number;

  @Column({ type: "enum", enum: DeadlineBase })
  countFrom!: DeadlineBase;

  @Column({ type: "boolean" })
  wasRegistered!: boolean;

  @Column({ type: "boolean" })
  placeChanged!: boolean;

  @Column({ type: "integer" })
  priority!: number;

  matches(
    citizenship: string | null,
    category: ForeignerCategory,
    wasRegistered: boolean,
    placeChanged: boolean,
  ): boolean {
    if (this.country !== null && this.country.isoCode !== citizenship) {
      return false;
    }
    return (
      this.category === category &&
      this.wasRegistered === wasRegistered &&
      this.placeChanged === placeChanged
    );
  }

  baseDate(entryDate: string, arrivalDate: string): string {
    return this.countFrom === DeadlineBase.ArrivalDate
      ? arrivalDate
      : entryDate;
  }
}
