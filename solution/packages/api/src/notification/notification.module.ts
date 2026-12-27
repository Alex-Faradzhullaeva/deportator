import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { AuthModule } from "../auth/auth.module.js";
import { Attachment } from "../database/entities/attachment.entity.js";
import { Country } from "../database/entities/country.entity.js";
import { DeadlineRule } from "../database/entities/deadline-rule.entity.js";
import { Notification } from "../database/entities/notification.entity.js";
import { RegistrationDocument } from "../database/entities/registration-document.entity.js";
import { RevisionRequest } from "../database/entities/revision-request.entity.js";
import { StatusHistoryEntry } from "../database/entities/status-history.entity.js";
import { DeadlineCalculator } from "./deadline-calculator.service.js";
import { CountryController } from "./country.controller.js";
import { DeadlineRuleRepository } from "./deadline-rule.repository.js";
import { FileStorage } from "./file-storage.js";
import { NotificationController } from "./notification.controller.js";
import { NotificationRepository } from "./notification.repository.js";
import { NotificationService } from "./notification.service.js";
import { RegistrationDocumentController } from "./registration-document.controller.js";
import { RegistrationDocumentService } from "./registration-document.service.js";
import { ReferenceController } from "./reference.controller.js";
import { StatusHistoryRepository } from "./status-history.repository.js";

@Module({
  imports: [
    AuthModule,
    TypeOrmModule.forFeature([
      Notification,
      Attachment,
      RevisionRequest,
      StatusHistoryEntry,
      DeadlineRule,
      Country,
      RegistrationDocument,
    ]),
  ],
  controllers: [
    NotificationController,
    RegistrationDocumentController,
    CountryController,
    ReferenceController,
  ],
  providers: [
    NotificationService,
    RegistrationDocumentService,
    DeadlineCalculator,
    DeadlineRuleRepository,
    NotificationRepository,
    StatusHistoryRepository,
    FileStorage,
  ],
  exports: [
    NotificationService,
    NotificationRepository,
    StatusHistoryRepository,
    FileStorage,
  ],
})
export class NotificationModule {}
