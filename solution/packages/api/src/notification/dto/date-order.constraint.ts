import {
  registerDecorator,
  type ValidationArguments,
  type ValidationOptions,
  ValidatorConstraint,
  type ValidatorConstraintInterface,
} from "class-validator";

@ValidatorConstraint({ name: "dateOrder" })
export class DateOrderConstraint implements ValidatorConstraintInterface {
  validate(arrivalDate: string, args: ValidationArguments): boolean {
    const entryDate = (args.object as Record<string, unknown>).entryDate;
    return (
      typeof entryDate === "string" &&
      /^\d{4}-\d{2}-\d{2}$/.test(entryDate) &&
      arrivalDate >= entryDate
    );
  }

  defaultMessage(): string {
    return "arrivalDate must not be earlier than entryDate";
  }
}

export function IsNotBeforeEntryDate(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName,
      constraints: [],
      validator: DateOrderConstraint,
      ...(validationOptions && { options: validationOptions }),
    });
  };
}
