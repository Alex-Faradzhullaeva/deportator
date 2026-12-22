import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { RadioCards } from "@/components/ui/radio-cards";
import { Select, type SelectOption } from "@/components/ui/select";
import type { NotificationFormData } from "@/lib/notification-form";
import { cn } from "@/lib/utils";

export type ForeignerValues = Pick<
  NotificationFormData,
  | "lastName"
  | "firstName"
  | "birthDate"
  | "citizenship"
  | "category"
  | "familyMember"
  | "wasRegistered"
  | "placeChanged"
>;

export type ForeignerErrors = Partial<
  Record<"lastName" | "firstName" | "birthDate" | "citizenship", string>
>;

const categoryOptions = [
  {
    value: "regular",
    title: "Общий случай",
    description: "Стандартные сроки постановки на учёт.",
  },
  {
    value: "hqs",
    title: "ВКС",
    description:
      "Иностранец — высококвалифицированный специалист или член его семьи.",
  },
  {
    value: "settler",
    title: "Переселенец",
    description:
      "Иностранец — участник Госпрограммы переселения соотечественников или член его семьи.",
  },
];

export interface ForeignerStepFormProps {
  value: ForeignerValues;
  onChange: (patch: Partial<ForeignerValues>) => void;
  citizenshipOptions: SelectOption[];
  errors?: ForeignerErrors | undefined;
  onNext?: () => void;
  pending?: boolean;
  className?: string;
}

export function ForeignerStepForm({
  value,
  onChange,
  citizenshipOptions,
  errors,
  onNext,
  pending,
  className,
}: ForeignerStepFormProps) {
  return (
    <div className={cn("flex flex-col gap-6", className)}>
      <div className="grid gap-6 md:grid-cols-2">
        <Field label="Фамилия" error={errors?.lastName}>
          <Input
            value={value.lastName}
            onChange={(event) => onChange({ lastName: event.target.value })}
            placeholder="Иванов"
          />
        </Field>
        <Field label="Имя" error={errors?.firstName}>
          <Input
            value={value.firstName}
            onChange={(event) => onChange({ firstName: event.target.value })}
            placeholder="Иван"
          />
        </Field>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <Field label="Дата рождения" error={errors?.birthDate}>
          <Input
            type="date"
            value={value.birthDate}
            onChange={(event) => onChange({ birthDate: event.target.value })}
          />
        </Field>
        <Field label="Гражданство" error={errors?.citizenship}>
          <Select
            value={value.citizenship}
            onChange={(event) => onChange({ citizenship: event.target.value })}
            options={citizenshipOptions}
            placeholder="Выберите страну"
          />
        </Field>
      </div>
      <Field label="Категория">
        <RadioCards
          name="category"
          value={value.category}
          onChange={(category) =>
            onChange({
              category,
              ...(category === "regular" ? { familyMember: false } : {}),
            })
          }
          options={categoryOptions}
        />
      </Field>
      <div className="flex flex-col gap-3">
        {value.category !== "regular" && (
          <Checkbox
            checked={value.familyMember}
            onChange={(familyMember) => onChange({ familyMember })}
            label={
              value.category === "hqs"
                ? "Иностранец — член семьи ВКС"
                : "Иностранец — член семьи участника Госпрограммы"
            }
            description="Срок для члена семьи считается так же, как для самого ВКС или участника Госпрограммы."
          />
        )}
        <Checkbox
          checked={value.wasRegistered}
          onChange={(wasRegistered) => onChange({ wasRegistered })}
          label="Иностранец стоял на миграционном учёте ранее"
          description="Отметьте, если он уже ставился на учёт по другому адресу в России."
        />
        <Checkbox
          checked={value.placeChanged}
          onChange={(placeChanged) => onChange({ placeChanged })}
          label="Иностранец меняет место пребывания"
          description="Для некоторых случаев срок считается со дня вселения в новое помещение, а не со дня въезда — это зависит от гражданства и прошлой регистрации."
        />
      </div>
      <div className="flex justify-end">
        <Button onClick={onNext} disabled={pending}>
          Далее
        </Button>
      </div>
    </div>
  );
}
