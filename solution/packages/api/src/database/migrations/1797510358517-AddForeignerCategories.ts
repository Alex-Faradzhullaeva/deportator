import type { MigrationInterface, QueryRunner } from "typeorm";

export class AddForeignerCategories1797510358517 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TYPE "notifications_category_enum" ADD VALUE IF NOT EXISTS 'hqs_family'`,
    );
    await queryRunner.query(
      `ALTER TYPE "notifications_category_enum" ADD VALUE IF NOT EXISTS 'settler_family'`,
    );
    await queryRunner.query(
      `ALTER TYPE "deadline_rules_category_enum" ADD VALUE IF NOT EXISTS 'hqs_family'`,
    );
    await queryRunner.query(
      `ALTER TYPE "deadline_rules_category_enum" ADD VALUE IF NOT EXISTS 'settler_family'`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TYPE "deadline_rules_category_enum" DROP VALUE IF EXISTS 'settler_family'`,
    );
    await queryRunner.query(
      `ALTER TYPE "deadline_rules_category_enum" DROP VALUE IF EXISTS 'hqs_family'`,
    );
    await queryRunner.query(
      `ALTER TYPE "notifications_category_enum" DROP VALUE IF EXISTS 'settler_family'`,
    );
    await queryRunner.query(
      `ALTER TYPE "notifications_category_enum" DROP VALUE IF EXISTS 'hqs_family'`,
    );
  }
}
