import { dataSource } from "./data-source.js";
import { User } from "./entities/user.entity.js";
import { UserRole } from "../common/enums.js";

async function main(): Promise<void> {
  const [phone, lastName, firstName, middleName] = process.argv.slice(2);
  if (!phone || !lastName || !firstName) {
    console.error(
      "Usage: pnpm db:create-officer <phone> <lastName> <firstName> [middleName]",
    );
    process.exitCode = 1;
    return;
  }

  await dataSource.initialize();
  try {
    const repository = dataSource.getRepository(User);
    const existing = await repository.findOne({ where: { phone } });
    if (existing) {
      console.error(`User with phone ${phone} already exists`);
      process.exitCode = 1;
      return;
    }
    await repository.insert({
      role: UserRole.Officer,
      lastName,
      firstName,
      middleName: middleName ?? null,
      phone,
      phoneConfirmed: true,
      passwordHash: null,
      createdAt: new Date(),
    });
    console.log(`Officer ${lastName} ${firstName} created for phone ${phone}`);
  } finally {
    await dataSource.destroy();
  }
}

void main();
