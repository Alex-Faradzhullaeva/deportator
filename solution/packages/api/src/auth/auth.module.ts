import { Module } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtModule } from "@nestjs/jwt";
import { TypeOrmModule } from "@nestjs/typeorm";
import { type Environment } from "../config/configuration.js";
import { PhoneConfirmation } from "../database/entities/phone-confirmation.entity.js";
import { User } from "../database/entities/user.entity.js";
import { AuthController } from "./auth.controller.js";
import { AuthService } from "./auth.service.js";
import { JwtAuthGuard } from "./jwt-auth.guard.js";
import { PhoneConfirmationRepository } from "./phone-confirmation.repository.js";
import { RolesGuard } from "./roles.guard.js";
import { SmsSender } from "./sms-sender.js";
import { UserRepository } from "./user.repository.js";

@Module({
  imports: [
    TypeOrmModule.forFeature([User, PhoneConfirmation]),
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService<Environment, true>) => ({
        secret: config.get("auth").jwtSecret,
        signOptions: { expiresIn: "12h" },
      }),
    }),
  ],
  controllers: [AuthController],
  providers: [
    AuthService,
    SmsSender,
    UserRepository,
    PhoneConfirmationRepository,
    JwtAuthGuard,
    RolesGuard,
  ],
  exports: [AuthService, JwtAuthGuard, RolesGuard, JwtModule],
})
export class AuthModule {}
