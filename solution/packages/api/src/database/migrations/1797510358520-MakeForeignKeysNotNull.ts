import type { MigrationInterface, QueryRunner } from "typeorm";

export class MakeForeignKeysNotNull1797510358520 implements MigrationInterface {
  name = "MakeForeignKeysNotNull1797510358520";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "notifications" ALTER COLUMN "owner_id" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "notifications" ALTER COLUMN "deadline_rule_id" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "notifications" ALTER COLUMN "citizenship_iso_code" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "revision_requests" ALTER COLUMN "notification_id" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "revision_requests" ALTER COLUMN "officer_id" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "attachments" ALTER COLUMN "notification_id" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "phone_confirmations" ALTER COLUMN "user_id" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "registration_documents" ALTER COLUMN "notification_id" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "registration_documents" ALTER COLUMN "officer_id" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "status_history" ALTER COLUMN "notification_id" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "status_history" ALTER COLUMN "changed_by" SET NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "status_history" ALTER COLUMN "changed_by" DROP NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "status_history" ALTER COLUMN "notification_id" DROP NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "registration_documents" ALTER COLUMN "officer_id" DROP NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "registration_documents" ALTER COLUMN "notification_id" DROP NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "phone_confirmations" ALTER COLUMN "user_id" DROP NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "attachments" ALTER COLUMN "notification_id" DROP NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "revision_requests" ALTER COLUMN "officer_id" DROP NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "revision_requests" ALTER COLUMN "notification_id" DROP NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "notifications" ALTER COLUMN "citizenship_iso_code" DROP NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "notifications" ALTER COLUMN "deadline_rule_id" DROP NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "notifications" ALTER COLUMN "owner_id" DROP NOT NULL`,
    );
  }
}
