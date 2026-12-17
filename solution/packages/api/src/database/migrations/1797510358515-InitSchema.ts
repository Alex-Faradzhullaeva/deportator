import type { MigrationInterface, QueryRunner } from "typeorm";

export class InitSchema1797510358515 implements MigrationInterface {
  name = "InitSchema1797510358515";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "countries" ("iso_code" character varying NOT NULL, "name" character varying NOT NULL, CONSTRAINT "PK_31d60a54633e88225b40081e187" PRIMARY KEY ("iso_code"))`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."deadline_rules_category_enum" AS ENUM('regular', 'hqs', 'settler')`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."deadline_rules_count_from_enum" AS ENUM('entry_date', 'arrival_date')`,
    );
    await queryRunner.query(
      `CREATE TABLE "deadline_rules" ("id" SERIAL NOT NULL, "category" "public"."deadline_rules_category_enum" NOT NULL, "deadline_days" integer NOT NULL, "count_from" "public"."deadline_rules_count_from_enum" NOT NULL, "was_registered" boolean NOT NULL, "place_changed" boolean NOT NULL, "priority" integer NOT NULL, "country_iso_code" character varying, CONSTRAINT "PK_4743ed955f2bc2c60bf01c28942" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."users_role_enum" AS ENUM('owner', 'officer')`,
    );
    await queryRunner.query(
      `CREATE TABLE "users" ("id" SERIAL NOT NULL, "role" "public"."users_role_enum" NOT NULL, "last_name" character varying NOT NULL, "first_name" character varying NOT NULL, "middle_name" character varying, "phone" character varying NOT NULL, "phone_confirmed" boolean NOT NULL, "password_hash" character varying, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL, CONSTRAINT "PK_a3ffb1c0c8416b9fc6f907b7433" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_a000cca60bcf04454e72769949" ON "users"  ("phone") `,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."notifications_category_enum" AS ENUM('regular', 'hqs', 'settler')`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."notifications_status_enum" AS ENUM('draft', 'sent', 'under_review', 'under_revision', 'registered', 'rejected')`,
    );
    await queryRunner.query(
      `CREATE TABLE "notifications" ("id" SERIAL NOT NULL, "foreigner_last_name" character varying NOT NULL, "foreigner_first_name" character varying NOT NULL, "foreigner_birth_date" date NOT NULL, "category" "public"."notifications_category_enum" NOT NULL, "was_registered" boolean NOT NULL, "place_changed" boolean NOT NULL, "property_address" character varying NOT NULL, "entry_date" date NOT NULL, "arrival_date" date NOT NULL, "deadline_date" date, "status" "public"."notifications_status_enum" NOT NULL, "sent_at" TIMESTAMP WITH TIME ZONE, "owner_id" integer, "deadline_rule_id" integer, "citizenship_iso_code" character varying, CONSTRAINT "PK_6a72c3c0f683f6462415e653c3a" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "revision_requests" ("id" SERIAL NOT NULL, "comment" character varying NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL, "resolved_at" TIMESTAMP WITH TIME ZONE, "notification_id" integer, "officer_id" integer, CONSTRAINT "PK_dfacee6965d6e615d1b897e5eff" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "attachments" ("id" SERIAL NOT NULL, "doc_type" character varying NOT NULL, "file_key" character varying NOT NULL, "uploaded_at" TIMESTAMP WITH TIME ZONE NOT NULL, "notification_id" integer, "revision_request_id" integer, CONSTRAINT "PK_5e1f050bcff31e3084a1d662412" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "phone_confirmations" ("id" SERIAL NOT NULL, "code" character varying NOT NULL, "expires_at" TIMESTAMP WITH TIME ZONE NOT NULL, "confirmed_at" TIMESTAMP WITH TIME ZONE, "user_id" integer, CONSTRAINT "PK_88910c80808f756da6f87984c98" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "registration_documents" ("id" SERIAL NOT NULL, "issue_date" date NOT NULL, "file_key" character varying NOT NULL, "notification_id" integer, "officer_id" integer, CONSTRAINT "PK_b7c0d11b37eb60171a8304833ef" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_adeeebd6b811dd5f79dbe58516" ON "registration_documents"  ("notification_id") `,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."status_history_status_enum" AS ENUM('draft', 'sent', 'under_review', 'under_revision', 'registered', 'rejected')`,
    );
    await queryRunner.query(
      `CREATE TABLE "status_history" ("id" SERIAL NOT NULL, "status" "public"."status_history_status_enum" NOT NULL, "changed_at" TIMESTAMP WITH TIME ZONE NOT NULL, "comment" character varying, "notification_id" integer, "changed_by" integer, CONSTRAINT "PK_271a5228edb4eeb41bc01d58fac" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "deadline_rules" ADD CONSTRAINT "FK_3c790f6b942c58d928501cce8ce" FOREIGN KEY ("country_iso_code") REFERENCES "countries"("iso_code") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "notifications" ADD CONSTRAINT "FK_ce0f8e6bad510067df0713f30c2" FOREIGN KEY ("owner_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "notifications" ADD CONSTRAINT "FK_62449d6c47c8b11edf61fdcce0b" FOREIGN KEY ("deadline_rule_id") REFERENCES "deadline_rules"("id") ON DELETE SET NULL ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "notifications" ADD CONSTRAINT "FK_9f5cf835aea7908195fe9677cec" FOREIGN KEY ("citizenship_iso_code") REFERENCES "countries"("iso_code") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "revision_requests" ADD CONSTRAINT "FK_06632a6aaf1475e55d0625bf881" FOREIGN KEY ("notification_id") REFERENCES "notifications"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "revision_requests" ADD CONSTRAINT "FK_6fe1308ee04fd2cecb4004da9b6" FOREIGN KEY ("officer_id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "attachments" ADD CONSTRAINT "FK_b88902e8b16947e78edaf287f0b" FOREIGN KEY ("notification_id") REFERENCES "notifications"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "attachments" ADD CONSTRAINT "FK_5fcd44260414aa0b55ba648d18e" FOREIGN KEY ("revision_request_id") REFERENCES "revision_requests"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "phone_confirmations" ADD CONSTRAINT "FK_d9b3b2cf4c52c388d9a4b76f2a2" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "registration_documents" ADD CONSTRAINT "FK_adeeebd6b811dd5f79dbe585161" FOREIGN KEY ("notification_id") REFERENCES "notifications"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "registration_documents" ADD CONSTRAINT "FK_9d771b98c418d097559082feac5" FOREIGN KEY ("officer_id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "status_history" ADD CONSTRAINT "FK_1a46bb455e3ca198939de56f2ed" FOREIGN KEY ("notification_id") REFERENCES "notifications"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "status_history" ADD CONSTRAINT "FK_94db80d0b63effb1cb773d288c9" FOREIGN KEY ("changed_by") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "status_history" DROP CONSTRAINT "FK_94db80d0b63effb1cb773d288c9"`,
    );
    await queryRunner.query(
      `ALTER TABLE "status_history" DROP CONSTRAINT "FK_1a46bb455e3ca198939de56f2ed"`,
    );
    await queryRunner.query(
      `ALTER TABLE "registration_documents" DROP CONSTRAINT "FK_9d771b98c418d097559082feac5"`,
    );
    await queryRunner.query(
      `ALTER TABLE "registration_documents" DROP CONSTRAINT "FK_adeeebd6b811dd5f79dbe585161"`,
    );
    await queryRunner.query(
      `ALTER TABLE "phone_confirmations" DROP CONSTRAINT "FK_d9b3b2cf4c52c388d9a4b76f2a2"`,
    );
    await queryRunner.query(
      `ALTER TABLE "attachments" DROP CONSTRAINT "FK_5fcd44260414aa0b55ba648d18e"`,
    );
    await queryRunner.query(
      `ALTER TABLE "attachments" DROP CONSTRAINT "FK_b88902e8b16947e78edaf287f0b"`,
    );
    await queryRunner.query(
      `ALTER TABLE "revision_requests" DROP CONSTRAINT "FK_6fe1308ee04fd2cecb4004da9b6"`,
    );
    await queryRunner.query(
      `ALTER TABLE "revision_requests" DROP CONSTRAINT "FK_06632a6aaf1475e55d0625bf881"`,
    );
    await queryRunner.query(
      `ALTER TABLE "notifications" DROP CONSTRAINT "FK_9f5cf835aea7908195fe9677cec"`,
    );
    await queryRunner.query(
      `ALTER TABLE "notifications" DROP CONSTRAINT "FK_62449d6c47c8b11edf61fdcce0b"`,
    );
    await queryRunner.query(
      `ALTER TABLE "notifications" DROP CONSTRAINT "FK_ce0f8e6bad510067df0713f30c2"`,
    );
    await queryRunner.query(
      `ALTER TABLE "deadline_rules" DROP CONSTRAINT "FK_3c790f6b942c58d928501cce8ce"`,
    );
    await queryRunner.query(`DROP TABLE "status_history"`);
    await queryRunner.query(`DROP TYPE "public"."status_history_status_enum"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_adeeebd6b811dd5f79dbe58516"`,
    );
    await queryRunner.query(`DROP TABLE "registration_documents"`);
    await queryRunner.query(`DROP TABLE "phone_confirmations"`);
    await queryRunner.query(`DROP TABLE "attachments"`);
    await queryRunner.query(`DROP TABLE "revision_requests"`);
    await queryRunner.query(`DROP TABLE "notifications"`);
    await queryRunner.query(`DROP TYPE "public"."notifications_status_enum"`);
    await queryRunner.query(`DROP TYPE "public"."notifications_category_enum"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_a000cca60bcf04454e72769949"`,
    );
    await queryRunner.query(`DROP TABLE "users"`);
    await queryRunner.query(`DROP TYPE "public"."users_role_enum"`);
    await queryRunner.query(`DROP TABLE "deadline_rules"`);
    await queryRunner.query(
      `DROP TYPE "public"."deadline_rules_count_from_enum"`,
    );
    await queryRunner.query(
      `DROP TYPE "public"."deadline_rules_category_enum"`,
    );
    await queryRunner.query(`DROP TABLE "countries"`);
  }
}
