import { Transform } from "class-transformer";
import { IsBoolean, IsIn, Matches } from "class-validator";
import { ForeignerCategory } from "../../common/enums.js";
import { IsNotBeforeEntryDate } from "./date-order.constraint.js";
import { IsCalendarDate } from "./calendar-date.constraint.js";

export class DeadlinePreviewDto {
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

  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  @IsCalendarDate()
  entryDate!: string;

  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  @IsCalendarDate()
  @IsNotBeforeEntryDate()
  arrivalDate!: string;
}
