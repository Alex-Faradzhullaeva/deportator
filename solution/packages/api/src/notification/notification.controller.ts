import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Res,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
} from "@nestjs/common";
import { FileFieldsInterceptor } from "@nestjs/platform-express";
import type { Response } from "express";
import { UserRole } from "../common/enums.js";
import { type AuthUser } from "../auth/auth-user.js";
import { CurrentUser } from "../auth/current-user.decorator.js";
import { JwtAuthGuard } from "../auth/jwt-auth.guard.js";
import { RolesGuard, Roles } from "../auth/roles.guard.js";
import { SubmitNotificationDto } from "./dto/submit-notification.dto.js";
import { DeadlinePreviewDto } from "./dto/deadline-preview.dto.js";
import { NotificationService } from "./notification.service.js";

@Controller("notifications")
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.Owner)
export class NotificationController {
  constructor(private readonly notificationService: NotificationService) {}

  @Post("deadline-preview")
  deadlinePreview(@Body() dto: DeadlinePreviewDto) {
    return this.notificationService.deadlinePreview(dto);
  }

  @Post()
  @UseInterceptors(
    FileFieldsInterceptor([{ name: "files", maxCount: 10 }], {
      limits: { fileSize: 10 * 1024 * 1024 },
    }),
  )
  submit(
    @CurrentUser() user: AuthUser,
    @Body() dto: SubmitNotificationDto,
    @UploadedFiles() files: { files?: Express.Multer.File[] },
  ) {
    return this.notificationService.submit(user.id, dto, files.files ?? []);
  }

  @Get()
  list(@CurrentUser() user: AuthUser) {
    return this.notificationService.list(user.id);
  }

  @Get(":id")
  get(@CurrentUser() user: AuthUser, @Param("id", ParseIntPipe) id: number) {
    return this.notificationService.get(user.id, id);
  }

  @Get(":id/history")
  getHistory(
    @CurrentUser() user: AuthUser,
    @Param("id", ParseIntPipe) id: number,
  ) {
    return this.notificationService.getHistory(user.id, id);
  }

  @Get(":id/document")
  async getDocument(
    @CurrentUser() user: AuthUser,
    @Param("id", ParseIntPipe) id: number,
    @Res() res: Response,
  ) {
    const document = await this.notificationService.getDocument(user.id, id);
    res.setHeader("Content-Type", "application/octet-stream");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${document.fileName}"`,
    );
    res.send(document.content);
  }
}
