import type { MigrationInterface, QueryRunner } from "typeorm";

export class RestrictDeadlineRuleDelete1797510358521 implements MigrationInterface {
  name = "RestrictDeadlineRuleDelete1797510358521";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "notifications" DROP CONSTRAINT "FK_62449d6c47c8b11edf61fdcce0b"`,
    );
    await queryRunner.query(
      `ALTER TABLE "notifications" ADD CONSTRAINT "FK_62449d6c47c8b11edf61fdcce0b" FOREIGN KEY ("deadline_rule_id") REFERENCES "deadline_rules"("id") ON DELETE RESTRICT ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "notifications" DROP CONSTRAINT "FK_62449d6c47c8b11edf61fdcce0b"`,
    );
    await queryRunner.query(
      `ALTER TABLE "notifications" ADD CONSTRAINT "FK_62449d6c47c8b11edf61fdcce0b" FOREIGN KEY ("deadline_rule_id") REFERENCES "deadline_rules"("id") ON DELETE SET NULL ON UPDATE NO ACTION`,
    );
  }
}
