import { Column, Entity, PrimaryColumn } from "typeorm";

@Entity("countries")
export class Country {
  @PrimaryColumn({ type: "varchar" })
  isoCode!: string;

  @Column({ type: "varchar" })
  name!: string;
}
