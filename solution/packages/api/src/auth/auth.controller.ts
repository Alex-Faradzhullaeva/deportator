import {
  Body,
  Controller,
  Get,
  HttpCode,
  Post,
  UseGuards,
} from "@nestjs/common";
import type { AuthUser } from "./auth-user.js";
import { AuthService } from "./auth.service.js";
import { ConfirmPhoneDto } from "./dto/confirm-phone.dto.js";
import { LoginDto } from "./dto/login.dto.js";
import { RegisterDto } from "./dto/register.dto.js";
import { RequestLoginCodeDto } from "./dto/request-login-code.dto.js";
import { CurrentUser } from "./current-user.decorator.js";
import { JwtAuthGuard } from "./jwt-auth.guard.js";

@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("registrations")
  register(@Body() dto: RegisterDto) {
    return this.authService.startRegistration(dto);
  }

  @Post("phone-confirmations")
  @HttpCode(200)
  confirm(@Body() dto: ConfirmPhoneDto) {
    return this.authService.confirmPhone(dto.phone, dto.code);
  }

  @Post("login/code")
  @HttpCode(200)
  requestLoginCode(@Body() dto: RequestLoginCodeDto) {
    return this.authService.requestLoginCode(dto.phone);
  }

  @Post("login")
  @HttpCode(200)
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto.phone, dto.code);
  }

  @Get("me")
  @UseGuards(JwtAuthGuard)
  me(@CurrentUser() user: AuthUser) {
    return this.authService.getProfile(user.id);
  }
}
