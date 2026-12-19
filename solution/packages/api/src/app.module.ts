import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import { configuration, type Environment } from "./config/configuration.js";
import { envFilePath } from "./config/env.js";
import { AuthModule } from "./auth/auth.module.js";
import { NotificationModule } from "./notification/notification.module.js";
import { OfficerModule } from "./officer/officer.module.js";
import { SnakeNamingStrategy } from "./database/snake-naming-strategy.js";
import { AppController } from "./app.controller.js";

@Module({
  imports: [
    AuthModule,
    NotificationModule,
    OfficerModule,
    ConfigModule.forRoot({
      isGlobal: true,
      ...(envFilePath ? { envFilePath } : {}),
      load: [configuration],
    }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService<Environment, true>) => {
        const database = config.get("database");
        return {
          type: "postgres",
          host: database.host,
          port: database.port,
          username: database.username,
          password: database.password,
          database: database.database,
          namingStrategy: new SnakeNamingStrategy(),
          autoLoadEntities: true,
          synchronize: false,
        };
      },
    }),
  ],
  controllers: [AppController],
})
export class AppModule {}
