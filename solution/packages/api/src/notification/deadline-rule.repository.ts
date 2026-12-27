import { InjectRepository } from "@nestjs/typeorm";
import { Injectable } from "@nestjs/common";
import { Repository } from "typeorm";
import { ForeignerCategory } from "../common/enums.js";
import { DeadlineRule } from "../database/entities/deadline-rule.entity.js";

@Injectable()
export class DeadlineRuleRepository {
  constructor(
    @InjectRepository(DeadlineRule)
    private readonly rules: Repository<DeadlineRule>,
  ) {}

  async findMatching(
    citizenship: string,
    category: ForeignerCategory,
    wasRegistered: boolean,
    placeChanged: boolean,
  ): Promise<DeadlineRule[]> {
    const rules = await this.rules.find({ relations: { country: true } });
    return rules.filter((rule) =>
      rule.matches(citizenship, category, wasRegistered, placeChanged),
    );
  }

  listReference(): Promise<DeadlineRule[]> {
    return this.rules.find({
      where: {
        category: ForeignerCategory.Regular,
        wasRegistered: false,
      },
      relations: { country: true },
    });
  }
}
