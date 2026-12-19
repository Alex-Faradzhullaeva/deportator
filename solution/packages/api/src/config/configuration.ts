import "./env.js";

export interface DatabaseEnvironment {
  host: string;
  port: number;
  username: string;
  password: string;
  database: string;
}

export interface StorageEnvironment {
  endpoint: string;
  accessKey: string;
  secretKey: string;
  bucket: string;
}

export interface AuthEnvironment {
  jwtSecret: string;
}

export interface Environment {
  port: number;
  database: DatabaseEnvironment;
  storage: StorageEnvironment;
  auth: AuthEnvironment;
}

export const configuration = (): Environment => ({
  port: Number(process.env.PORT ?? 3000),
  database: {
    host: process.env.POSTGRES_HOST ?? "127.0.0.1",
    port: Number(process.env.POSTGRES_PORT ?? 5432),
    username: process.env.POSTGRES_USER ?? "portal",
    password: process.env.POSTGRES_PASSWORD ?? "portal",
    database: process.env.POSTGRES_DB ?? "portal",
  },
  storage: {
    endpoint: process.env.S3_ENDPOINT ?? "http://127.0.0.1:9000",
    accessKey: process.env.S3_ACCESS_KEY ?? "minioadmin",
    secretKey: process.env.S3_SECRET_KEY ?? "minioadmin",
    bucket: process.env.S3_BUCKET ?? "portal-documents",
  },
  auth: {
    jwtSecret: process.env.JWT_SECRET ?? "portal-dev-secret",
  },
});
