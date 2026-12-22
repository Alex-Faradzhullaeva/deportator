import { DataSource } from "typeorm";
import { SnakeNamingStrategy } from "./snake-naming-strategy.js";
import "../config/env.js";

export const dataSource = new DataSource({
  type: "postgres",
  host: process.env.POSTGRES_HOST ?? "127.0.0.1",
  port: Number(process.env.POSTGRES_PORT ?? 5432),
  username: process.env.POSTGRES_USER ?? "portal",
  password: process.env.POSTGRES_PASSWORD ?? "portal",
  database: process.env.POSTGRES_DB ?? "portal",
  namingStrategy: new SnakeNamingStrategy(),
  entities: ["src/database/entities/*.ts"],
  migrations: ["src/database/migrations/*.ts"],
  migrationsTransactionMode: "each",
});
