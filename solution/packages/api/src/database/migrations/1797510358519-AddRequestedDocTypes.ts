import type { MigrationInterface, QueryRunner } from "typeorm";

export class AddRequestedDocTypes1797510358519 implements MigrationInterface {
  name = "AddRequestedDocTypes1797510358519";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "revision_requests" ADD "requested_doc_types" character varying`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "revision_requests" DROP COLUMN "requested_doc_types"`,
    );
  }
}
