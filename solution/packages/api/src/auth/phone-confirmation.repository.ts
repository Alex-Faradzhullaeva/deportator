import { InjectRepository } from "@nestjs/typeorm";
import { Injectable } from "@nestjs/common";
import { Repository } from "typeorm";
import { PhoneConfirmation } from "../database/entities/phone-confirmation.entity.js";

@Injectable()
export class PhoneConfirmationRepository {
  constructor(
    @InjectRepository(PhoneConfirmation)
    private readonly confirmations: Repository<PhoneConfirmation>,
  ) {}

  save(confirmation: PhoneConfirmation): Promise<PhoneConfirmation> {
    return this.confirmations.save(confirmation);
  }

  latest(phone: string): Promise<PhoneConfirmation | null> {
    return this.confirmations
      .createQueryBuilder("confirmation")
      .innerJoin("confirmation.user", "user")
      .where("user.phone = :phone", { phone })
      .orderBy("confirmation.id", "DESC")
      .getOne();
  }
}
