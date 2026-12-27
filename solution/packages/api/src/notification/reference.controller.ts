import { Controller, Get } from "@nestjs/common";
import { DeadlineBase, ForeignerCategory } from "../common/enums.js";
import { DeadlineRuleRepository } from "./deadline-rule.repository.js";

interface CountryDeadline {
  country: string;
  days: number;
}

export interface ReferenceDeadlinesView {
  deadlines: CountryDeadline[];
  movesFromArrival: string[];
}

@Controller("reference")
export class ReferenceController {
  constructor(private readonly rules: DeadlineRuleRepository) {}

  @Get("deadlines")
  async deadlines(): Promise<ReferenceDeadlinesView> {
    const rules = await this.rules.listReference();
    const byCountry = new Map<string, CountryDeadline & { isoCode: string }>();
    const movesFromArrival: string[] = [];
    for (const rule of rules) {
      if (!rule.country) {
        continue;
      }
      if (rule.countFrom === DeadlineBase.ArrivalDate) {
        if (!movesFromArrival.includes(rule.country.name)) {
          movesFromArrival.push(rule.country.name);
        }
        continue;
      }
      if (
        rule.category === ForeignerCategory.Regular &&
        !rule.wasRegistered &&
        !rule.placeChanged
      ) {
        byCountry.set(rule.country.isoCode, {
          isoCode: rule.country.isoCode,
          country: rule.country.name,
          days: rule.deadlineDays,
        });
      }
    }
    const deadlines = [...byCountry.values()]
      .sort((a, b) => a.country.localeCompare(b.country, "ru"))
      .map(({ country, days }) => ({ country, days }));
    return { deadlines, movesFromArrival: movesFromArrival.sort() };
  }
}
