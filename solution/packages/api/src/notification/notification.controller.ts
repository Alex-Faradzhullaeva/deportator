import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
} from "@nestjs/common";
import { FileFieldsInterceptor } from "@nestjs/platform-express";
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
  @HttpCode(HttpStatus.OK)
  deadlinePreview(@Body() dto: DeadlinePreviewDto) {
    return this.notificationService.deadlinePreview(dto);
  }

  @Get("requirements")
  requirements() {
    return {
      docTypes: this.notificationService.docTypes(),
      requiredDocTypes: this.notificationService.requiredDocTypes(),
    };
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
  history(
    @CurrentUser() user: AuthUser,
    @Param("id", ParseIntPipe) id: number,
  ) {
    return this.notificationService.history(user.id, id);
  }
}
