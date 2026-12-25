import type {
  MigrationInterface,
  QueryDeepPartialEntity,
  QueryRunner,
} from "typeorm";
import { DeadlineBase, ForeignerCategory } from "../../common/enums.js";
import { Country } from "../entities/country.entity.js";
import { DeadlineRule } from "../entities/deadline-rule.entity.js";

const COMBINATIONS: Array<[boolean, boolean]> = [
  [false, false],
  [false, true],
  [true, false],
  [true, true],
];

const COUNTRY_CODES = ["AM", "BY", "KG", "KZ", "TJ", "UA", "UZ"];

export class SeedReferenceData1797510358516 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    const manager = queryRunner.manager;

    await manager.insert(Country, [
      { isoCode: "AM", name: "Армения" },
      { isoCode: "BY", name: "Белоруссия" },
      { isoCode: "KG", name: "Киргизия" },
      { isoCode: "KZ", name: "Казахстан" },
      { isoCode: "TJ", name: "Таджикистан" },
      { isoCode: "UA", name: "Украина" },
      { isoCode: "UZ", name: "Узбекистан" },
    ]);

    const rules: QueryDeepPartialEntity<DeadlineRule>[] = [];
    for (const [wasRegistered, placeChanged] of COMBINATIONS) {
      for (const country of ["BY", "UA"]) {
        rules.push({
          country: { isoCode: country },
          category: ForeignerCategory.Regular,
          deadlineDays: 90,
          countFrom: DeadlineBase.EntryDate,
          wasRegistered,
          placeChanged,
          priority: 40,
        });
      }
      for (const country of ["KG", "KZ", "AM"]) {
        rules.push({
          country: { isoCode: country },
          category: ForeignerCategory.Regular,
          deadlineDays: 30,
          // п. 1.2: при смене места пребывания срок отсчитывается
          // от прибытия по новому адресу, независимо от прошлого учёта.
          countFrom: placeChanged
            ? DeadlineBase.ArrivalDate
            : DeadlineBase.EntryDate,
          wasRegistered,
          placeChanged,
          priority: 40,
        });
      }
      for (const country of ["TJ", "UZ"]) {
        rules.push({
          country: { isoCode: country },
          category: ForeignerCategory.Regular,
          deadlineDays: 15,
          countFrom: DeadlineBase.EntryDate,
          wasRegistered,
          placeChanged,
          priority: 40,
        });
      }
      const hqsChangedPlace = wasRegistered && placeChanged;
      rules.push({
        country: null,
        category: ForeignerCategory.Hqs,
        deadlineDays: hqsChangedPlace ? 30 : 90,
        countFrom: hqsChangedPlace
          ? DeadlineBase.ArrivalDate
          : DeadlineBase.EntryDate,
        wasRegistered,
        placeChanged,
        priority: 30,
      });
      rules.push({
        country: null,
        category: ForeignerCategory.Settler,
        deadlineDays: 30,
        countFrom: DeadlineBase.ArrivalDate,
        wasRegistered,
        placeChanged,
        priority: 50,
      });
      rules.push({
        country: null,
        category: ForeignerCategory.Regular,
        deadlineDays: 7,
        countFrom: DeadlineBase.EntryDate,
        wasRegistered,
        placeChanged,
        priority: 10,
      });
    }
    await manager.insert(DeadlineRule, rules);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const manager = queryRunner.manager;

    await manager
      .createQueryBuilder()
      .delete()
      .from(DeadlineRule)
      .where("country_iso_code IS NULL OR country_iso_code IN (:...codes)", {
        codes: COUNTRY_CODES,
      })
      .execute();
    await manager
      .createQueryBuilder()
      .delete()
      .from(Country)
      .where("iso_code IN (:...codes)", { codes: COUNTRY_CODES })
      .execute();
  }
}
