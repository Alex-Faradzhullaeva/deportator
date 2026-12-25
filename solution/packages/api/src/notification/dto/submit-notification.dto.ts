import { Transform } from "class-transformer";
import {
  IsBoolean,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Length,
  Matches,
} from "class-validator";
import { ForeignerCategory } from "../../common/enums.js";
import { IsNotBeforeEntryDate } from "./date-order.constraint.js";
import { IsCalendarDate } from "./calendar-date.constraint.js";

export class SubmitNotificationDto {
  @IsString()
  @Length(1, 100)
  foreignerLastName!: string;

  @IsString()
  @Length(1, 100)
  foreignerFirstName!: string;

  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  @IsCalendarDate()
  foreignerBirthDate!: string;

  @Matches(/^[A-Z]{2}$/)
  citizenship!: string;

  @IsIn(Object.values(ForeignerCategory))
  category!: ForeignerCategory;

  @Transform(({ value }) => value === "true" || value === true)
  @IsBoolean()
  wasRegistered!: boolean;

  @Transform(({ value }) => value === "true" || value === true)
  @IsBoolean()
  placeChanged!: boolean;

  @IsString()
  @Length(1, 300)
  propertyAddress!: string;

  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  @IsCalendarDate()
  entryDate!: string;

  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  @IsCalendarDate()
  @IsNotBeforeEntryDate()
  arrivalDate!: string;

  @IsString()
  @Length(2, 2000)
  docTypes!: string;

  @IsOptional()
  @Transform(({ value }) => (value === undefined ? undefined : Number(value)))
  @IsInt()
  notificationId?: number;
}
