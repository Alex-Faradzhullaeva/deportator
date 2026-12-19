import { Module } from "@nestjs/common";
import { AuthModule } from "../auth/auth.module.js";
import { NotificationModule } from "../notification/notification.module.js";
import { OfficerController } from "./officer.controller.js";
import { OfficerService } from "./officer.service.js";

@Module({
  imports: [AuthModule, NotificationModule],
  controllers: [OfficerController],
  providers: [OfficerService],
})
export class OfficerModule {}
