import { randomUUID } from "node:crypto";
import { extname } from "node:path";
import {
  CreateBucketCommand,
  DeleteObjectCommand,
  GetObjectCommand,
  HeadBucketCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import {
  Injectable,
  NotFoundException,
  type OnModuleInit,
} from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { type Environment } from "../config/configuration.js";

@Injectable()
export class FileStorage implements OnModuleInit {
  private readonly client: S3Client;
  private readonly bucket: string;

  constructor(config: ConfigService<Environment, true>) {
    const storage = config.get("storage");
    this.bucket = storage.bucket;
    this.client = new S3Client({
      endpoint: storage.endpoint,
      region: "us-east-1",
      forcePathStyle: true,
      credentials: {
        accessKeyId: storage.accessKey,
        secretAccessKey: storage.secretKey,
      },
    });
  }

  async onModuleInit(): Promise<void> {
    try {
      await this.client.send(new HeadBucketCommand({ Bucket: this.bucket }));
    } catch {
      await this.client.send(new CreateBucketCommand({ Bucket: this.bucket }));
    }
  }

  async upload(file: Express.Multer.File): Promise<string> {
    const fileKey = `${randomUUID()}${extname(file.originalname)}`;
    await this.client.send(
      new PutObjectCommand({
        Bucket: this.bucket,
        Key: fileKey,
        Body: file.buffer,
        ContentType: file.mimetype,
      }),
    );
    return fileKey;
  }

  async remove(fileKeys: string[]): Promise<void> {
    for (const fileKey of fileKeys) {
      await this.client.send(
        new DeleteObjectCommand({ Bucket: this.bucket, Key: fileKey }),
      );
    }
  }

  async download(fileKey: string): Promise<Buffer> {
    const response = await this.client.send(
      new GetObjectCommand({ Bucket: this.bucket, Key: fileKey }),
    );
    if (!response.Body) {
      throw new NotFoundException("Stored file not found");
    }
    return Buffer.from(await response.Body.transformToByteArray());
  }
}
