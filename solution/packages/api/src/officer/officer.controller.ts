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
import { RejectDto } from "./dto/reject.dto.js";
import { RevisionRequestDto } from "./dto/revision-request.dto.js";
import { OfficerService } from "./officer.service.js";

@Controller("officer/notifications")
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.Officer)
export class OfficerController {
  constructor(private readonly officerService: OfficerService) {}

  @Get()
  queue() {
    return this.officerService.queue();
  }

  @Get(":id")
  get(@Param("id", ParseIntPipe) id: number) {
    return this.officerService.get(id);
  }

  @Get(":id/document")
  async getDocument(
    @Param("id", ParseIntPipe) id: number,
    @Res() res: Response,
  ) {
    const file = await this.officerService.getDocument(id);
    res.setHeader("Content-Type", "application/octet-stream");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${file.fileName}"`,
    );
    res.send(file.content);
  }

  @Get(":id/history")
  getHistory(@Param("id", ParseIntPipe) id: number) {
    return this.officerService.getHistory(id);
  }

  @Get(":id/attachments/:attachmentId/download")
  async downloadAttachment(
    @Param("id", ParseIntPipe) id: number,
    @Param("attachmentId", ParseIntPipe) attachmentId: number,
    @Res() res: Response,
  ) {
    const file = await this.officerService.downloadAttachment(id, attachmentId);
    res.setHeader("Content-Type", "application/octet-stream");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${file.fileName}"`,
    );
    res.send(file.content);
  }

  @Post(":id/review")
  open(@Param("id", ParseIntPipe) id: number, @CurrentUser() user: AuthUser) {
    return this.officerService.open(id, user.id);
  }

  @Post(":id/revision-request")
  sendForRevision(
    @Param("id", ParseIntPipe) id: number,
    @CurrentUser() user: AuthUser,
    @Body() dto: RevisionRequestDto,
  ) {
    return this.officerService.sendForRevision(
      id,
      user.id,
      dto.comment,
      dto.docTypes ?? [],
    );
  }

  @Post(":id/reject")
  reject(
    @Param("id", ParseIntPipe) id: number,
    @CurrentUser() user: AuthUser,
    @Body() dto: RejectDto,
  ) {
    return this.officerService.reject(id, user.id, dto.reason);
  }

  @Post(":id/approve")
  @UseInterceptors(
    FileFieldsInterceptor([{ name: "document", maxCount: 1 }], {
      limits: { fileSize: 10 * 1024 * 1024 },
    }),
  )
  approve(
    @Param("id", ParseIntPipe) id: number,
    @CurrentUser() user: AuthUser,
    @UploadedFiles() files: { document?: Express.Multer.File[] },
  ) {
    const document = files?.document?.[0];
    return this.officerService.approve(id, user.id, document);
  }
}
