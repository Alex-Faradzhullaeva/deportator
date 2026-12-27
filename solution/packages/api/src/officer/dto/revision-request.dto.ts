import {
  IsArray,
  IsOptional,
  IsString,
  Length,
} from "class-validator";

export class RevisionRequestDto {
  @IsString()
  @Length(1, 1000)
  comment!: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  docTypes?: string[];
}
