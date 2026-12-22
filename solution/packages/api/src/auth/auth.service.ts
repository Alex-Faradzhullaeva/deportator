import {
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { RegisterDto } from "./dto/register.dto.js";
import { type AuthProfile, type JwtPayload } from "./auth-user.js";
import { PhoneConfirmationRepository } from "./phone-confirmation.repository.js";
import { SmsSender } from "./sms-sender.js";
import { UserRepository } from "./user.repository.js";
import { User } from "../database/entities/user.entity.js";
import { PhoneConfirmation } from "../database/entities/phone-confirmation.entity.js";
import { UserRole } from "../common/enums.js";
import { DomainError } from "../common/domain-error.js";

const CONFIRMATION_CODE = "123456";
const CONFIRMATION_TTL_MS = 5 * 60 * 1000;

@Injectable()
export class AuthService {
  constructor(
    private readonly users: UserRepository,
    private readonly confirmations: PhoneConfirmationRepository,
    private readonly smsSender: SmsSender,
    private readonly jwt: JwtService,
  ) {}

  async startRegistration(dto: RegisterDto): Promise<{ status: string }> {
    const existing = await this.users.findByPhone(dto.phone);
    if (existing?.phoneConfirmed) {
      throw new DomainError(
        "phone_already_registered",
        "Phone is already registered",
      );
    }
    let user = existing;
    if (user) {
      user.lastName = dto.lastName;
      user.firstName = dto.firstName;
      user.middleName = dto.middleName ?? null;
    } else {
      user = new User();
      user.role = UserRole.Owner;
      user.lastName = dto.lastName;
      user.firstName = dto.firstName;
      user.middleName = dto.middleName ?? null;
      user.phone = dto.phone;
      user.phoneConfirmed = false;
      user.passwordHash = null;
      user.createdAt = new Date();
    }
    await this.users.save(user);
    await this.createConfirmation(user);
    return { status: "code_sent" };
  }

  async confirmPhone(phone: string, code: string): Promise<{ status: string }> {
    const user = await this.users.findByPhone(phone);
    if (!user) {
      throw new DomainError("user_not_registered", "User is not registered");
    }
    await this.checkConfirmation(phone, code);
    user.phoneConfirmed = true;
    await this.users.save(user);
    return { status: "confirmed" };
  }

  async requestLoginCode(phone: string): Promise<{ status: string }> {
    const user = await this.users.findByPhone(phone);
    if (!user) {
      throw new DomainError("user_not_registered", "User is not registered");
    }
    if (!user.phoneConfirmed) {
      throw new ForbiddenException("Phone is not confirmed");
    }
    await this.createConfirmation(user);
    return { status: "code_sent" };
  }

  async login(
    phone: string,
    code: string,
  ): Promise<{ accessToken: string; user: AuthProfile }> {
    const user = await this.users.findByPhone(phone);
    if (!user) {
      throw new DomainError("user_not_registered", "User is not registered");
    }
    if (!user.phoneConfirmed) {
      throw new ForbiddenException("Phone is not confirmed");
    }
    await this.checkConfirmation(phone, code);
    const payload: JwtPayload = { sub: user.id, role: user.role };
    const accessToken = await this.jwt.signAsync(payload);
    return {
      accessToken,
      user: {
        id: user.id,
        phone: user.phone,
        lastName: user.lastName,
        firstName: user.firstName,
        middleName: user.middleName,
        role: user.role,
      },
    };
  }

  async getProfile(userId: number): Promise<AuthProfile> {
    const user = await this.users.findById(userId);
    if (!user) {
      throw new UnauthorizedException("User not found");
    }
    return {
      id: user.id,
      phone: user.phone,
      lastName: user.lastName,
      firstName: user.firstName,
      middleName: user.middleName,
      role: user.role,
    };
  }

  private async checkConfirmation(phone: string, code: string): Promise<void> {
    const confirmation = await this.confirmations.latest(phone);
    if (!confirmation || !confirmation.verify(code, new Date())) {
      throw new DomainError(
        "invalid_confirmation_code",
        "Invalid or expired confirmation code",
      );
    }
    confirmation.confirmedAt = new Date();
    await this.confirmations.save(confirmation);
  }

  private async createConfirmation(user: User): Promise<void> {
    const confirmation = new PhoneConfirmation();
    confirmation.user = user;
    confirmation.code = CONFIRMATION_CODE;
    confirmation.expiresAt = new Date(Date.now() + CONFIRMATION_TTL_MS);
    confirmation.confirmedAt = null;
    await this.confirmations.save(confirmation);
    this.smsSender.send(user.phone, `Код подтверждения: ${confirmation.code}`);
  }
}
