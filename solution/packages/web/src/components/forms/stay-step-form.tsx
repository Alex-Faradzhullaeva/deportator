import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import type { NotificationFormData } from "@/lib/notification-form";
import { cn } from "@/lib/utils";

export type StayValues = Pick<
  NotificationFormData,
  "address" | "entryDate" | "arrivalDate"
>;

export type StayErrors = Partial<
  Record<"address" | "entryDate" | "arrivalDate", string>
>;

export interface StayStepFormProps {
  value: StayValues;
  onChange: (patch: Partial<StayValues>) => void;
  errors?: StayErrors | undefined;
  onBack?: () => void;
  onNext?: () => void;
  pending?: boolean;
  className?: string;
}

export function StayStepForm({
  value,
  onChange,
  errors,
  onBack,
  onNext,
  pending,
  className,
}: StayStepFormProps) {
  return (
    <div className={cn("flex flex-col gap-6", className)}>
      <Field
        label="Адрес жилого помещения"
        error={errors?.address}
        hint="Полный адрес, по которому иностранец будет проживать."
      >
        <Input
          value={value.address}
          onChange={(event) => onChange({ address: event.target.value })}
          placeholder="г. Екатеринбург, ул. Ленина, д. 51, кв. 12"
        />
      </Field>
      <div className="grid gap-6 md:grid-cols-2">
        <Field label="Дата въезда в Россию" error={errors?.entryDate}>
          <Input
            type="date"
            value={value.entryDate}
            onChange={(event) => onChange({ entryDate: event.target.value })}
          />
        </Field>
        <Field label="Дата вселения в помещение" error={errors?.arrivalDate}>
          <Input
            type="date"
            value={value.arrivalDate}
            onChange={(event) => onChange({ arrivalDate: event.target.value })}
          />
        </Field>
      </div>
      <div className="flex items-center justify-between">
        <Button variant="soft" onClick={onBack} disabled={pending}>
          Назад
        </Button>
        <Button onClick={onNext} disabled={pending}>
          Далее
        </Button>
      </div>
    </div>
  );
}
