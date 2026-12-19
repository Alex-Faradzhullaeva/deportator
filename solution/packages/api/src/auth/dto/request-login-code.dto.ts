import { Matches } from "class-validator";

export class RequestLoginCodeDto {
  @Matches(/^\+?\d{10,15}$/)
  phone!: string;
}
