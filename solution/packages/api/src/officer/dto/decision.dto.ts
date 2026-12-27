import { Transform } from "class-transformer";
import {
  IsArray,
  IsIn,
  IsOptional,
  IsString,
  Length,
} from "class-validator";

export type OfficerDecision = "revision" | "reject" | "approve";

function parseJsonArray(value: unknown): unknown {
  if (typeof value !== "string" || value.length === 0) {
    return undefined;
  }
  try {
    const parsed: unknown = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : undefined;
  } catch {
    return undefined;
  }
}

export class DecisionDto {
  @IsIn(["revision", "reject", "approve"])
  decision!: OfficerDecision;

  @IsOptional()
  @Transform(({ value }) => (value === "" ? undefined : value))
  @IsString()
  @Length(1, 1000)
  comment?: string;

  @IsOptional()
  @Transform(({ value }) => (value === "" ? undefined : value))
  @IsString()
  @Length(1, 1000)
  reason?: string;

  @IsOptional()
  @Transform(({ value }) => parseJsonArray(value))
  @IsArray()
  @IsString({ each: true })
  docTypes?: string[];
}
