import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Res,
  UseGuards,
} from "@nestjs/common";
import type { Response } from "express";
import { UserRole } from "../common/enums.js";
import { type AuthUser } from "../auth/auth-user.js";
import { CurrentUser } from "../auth/current-user.decorator.js";
import { JwtAuthGuard } from "../auth/jwt-auth.guard.js";
import { RolesGuard, Roles } from "../auth/roles.guard.js";
import { RegistrationDocumentService } from "./registration-document.service.js";

@Controller("notifications")
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.Owner)
export class RegistrationDocumentController {
  constructor(
    private readonly registrationDocumentService: RegistrationDocumentService,
  ) {}

  @Get(":id/document")
  async get(
    @CurrentUser() user: AuthUser,
    @Param("id", ParseIntPipe) id: number,
    @Res() res: Response,
  ) {
    const document = await this.registrationDocumentService.get(user.id, id);
    res.setHeader("Content-Type", "application/octet-stream");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${document.fileName}"`,
    );
    res.send(document.content);
  }
}
