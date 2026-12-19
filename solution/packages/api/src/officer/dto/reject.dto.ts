import { IsString, Length } from "class-validator";

export class RejectDto {
  @IsString()
  @Length(1, 1000)
  reason!: string;
}
