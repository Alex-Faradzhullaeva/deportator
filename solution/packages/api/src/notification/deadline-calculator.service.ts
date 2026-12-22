import { Injectable } from "@nestjs/common";
import { ForeignerCategory } from "../common/enums.js";
import { DeadlineRule } from "../database/entities/deadline-rule.entity.js";
import { DeadlineRuleRepository } from "./deadline-rule.repository.js";
import { DomainError } from "../common/domain-error.js";

export interface DeadlineCalculation {
  rule: DeadlineRule;
  deadlineDate: string;
}

@Injectable()
export class DeadlineCalculator {
  constructor(private readonly rules: DeadlineRuleRepository) {}

  async calculate(
    citizenship: string,
    category: ForeignerCategory,
    wasRegistered: boolean,
    placeChanged: boolean,
    entryDate: string,
    arrivalDate: string,
  ): Promise<DeadlineCalculation> {
    const matching = await this.rules.findMatching(
      citizenship,
      category,
      wasRegistered,
      placeChanged,
    );
    if (matching.length === 0) {
      throw new DomainError(
        "no_deadline_rule",
        "No deadline rule matches the given data",
      );
    }
    const rule = matching.reduce((best, current) =>
      current.priority > best.priority ? current : best,
    );
    const baseDate = rule.baseDate(entryDate, arrivalDate);
    return { rule, deadlineDate: this.addDays(baseDate, rule.deadlineDays) };
  }

  private addDays(date: string, days: number): string {
    const result = new Date(`${date}T00:00:00Z`);
    result.setUTCDate(result.getUTCDate() + days);
    return result.toISOString().slice(0, 10);
  }
}
