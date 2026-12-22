import { Controller, Get, UseGuards } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { JwtAuthGuard } from "../auth/jwt-auth.guard.js";
import { Country } from "../database/entities/country.entity.js";

@Controller("countries")
@UseGuards(JwtAuthGuard)
export class CountryController {
  constructor(
    @InjectRepository(Country)
    private readonly countries: Repository<Country>,
  ) {}

  @Get()
  async list(): Promise<string[]> {
    const found = await this.countries.find();
    return found.map((country) => country.isoCode).sort();
  }
}
