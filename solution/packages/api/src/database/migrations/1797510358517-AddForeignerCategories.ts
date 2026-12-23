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
    // Значение enum в PostgreSQL нельзя удалить напрямую, поэтому
    // перечисление пересоздаётся без семейных категорий, а строки,
    // которые на них ссылаются, переводятся на базовые категории.
    await queryRunner.query(
      `UPDATE "notifications" SET "category" = 'hqs' WHERE "category"::text = 'hqs_family'`,
    );
    await queryRunner.query(
      `UPDATE "notifications" SET "category" = 'settler' WHERE "category"::text = 'settler_family'`,
    );
    await queryRunner.query(
      `UPDATE "deadline_rules" SET "category" = 'hqs' WHERE "category"::text = 'hqs_family'`,
    );
    await queryRunner.query(
      `UPDATE "deadline_rules" SET "category" = 'settler' WHERE "category"::text = 'settler_family'`,
    );
    await queryRunner.query(
      `ALTER TYPE "notifications_category_enum" RENAME TO "notifications_category_enum_old"`,
    );
    await queryRunner.query(
      `CREATE TYPE "notifications_category_enum" AS ENUM('regular', 'hqs', 'settler')`,
    );
    await queryRunner.query(
      `ALTER TABLE "notifications" ALTER COLUMN "category" TYPE "notifications_category_enum" USING "category"::text::"notifications_category_enum"`,
    );
    await queryRunner.query(`DROP TYPE "notifications_category_enum_old"`);
    await queryRunner.query(
      `ALTER TYPE "deadline_rules_category_enum" RENAME TO "deadline_rules_category_enum_old"`,
    );
    await queryRunner.query(
      `CREATE TYPE "deadline_rules_category_enum" AS ENUM('regular', 'hqs', 'settler')`,
    );
    await queryRunner.query(
      `ALTER TABLE "deadline_rules" ALTER COLUMN "category" TYPE "deadline_rules_category_enum" USING "category"::text::"deadline_rules_category_enum"`,
    );
    await queryRunner.query(`DROP TYPE "deadline_rules_category_enum_old"`);
  }
}
