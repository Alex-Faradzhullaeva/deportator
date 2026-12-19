import "reflect-metadata";
import { ValidationPipe } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { ConfigService } from "@nestjs/config";
import { type Environment } from "./config/configuration.js";
import { DomainErrorFilter } from "./common/domain-error.filter.js";
import { AppModule } from "./app.module.js";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  app.useGlobalFilters(new DomainErrorFilter());
  app.setGlobalPrefix("api");
  const config = app.get(ConfigService<Environment, true>);
  await app.listen(config.get("port"));
}

void bootstrap();
