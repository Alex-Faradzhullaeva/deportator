import { IsString, Length } from "class-validator";

export class RevisionRequestDto {
  @IsString()
  @Length(1, 1000)
  comment!: string;
}
