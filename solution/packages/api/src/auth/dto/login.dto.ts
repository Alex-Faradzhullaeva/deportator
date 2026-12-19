import { IsString, Length, Matches } from "class-validator";

export class LoginDto {
  @Matches(/^\+?\d{10,15}$/)
  phone!: string;

  @IsString()
  @Length(4, 10)
  code!: string;
}
