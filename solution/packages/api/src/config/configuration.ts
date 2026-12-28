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

export interface DocTypeOption {
  value: string;
  label: string;
}

export interface DocumentsEnvironment {
  docTypes: DocTypeOption[];
  requiredDocTypes: string[];
}

export interface Environment {
  port: number;
  database: DatabaseEnvironment;
  storage: StorageEnvironment;
  auth: AuthEnvironment;
  documents: DocumentsEnvironment;
}

const DOC_TYPES: DocTypeOption[] = [
  { value: "passport", label: "Паспорт" },
  { value: "migration_card", label: "Миграционная карта" },
  { value: "other", label: "Иной документ" },
];

const REQUIRED_DOC_TYPES = ["passport", "migration_card"];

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
  documents: {
    docTypes: process.env.DOC_TYPES
      ? process.env.DOC_TYPES.split(",").map((item) => {
          const [value, label] = item.split(":");
          const docValue = (value ?? "").trim();
          return { value: docValue, label: (label ?? docValue).trim() };
        })
      : DOC_TYPES,
    requiredDocTypes: process.env.REQUIRED_DOC_TYPES
      ? process.env.REQUIRED_DOC_TYPES.split(",").map((item) => item.trim())
      : REQUIRED_DOC_TYPES,
  },
});
