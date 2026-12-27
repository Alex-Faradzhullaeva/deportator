import type { FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { formatPhone } from "@/lib/format";

export interface RegisterDetails {
  lastName: string;
  firstName: string;
  middleName: string;
  phone: string;
}

export interface RegisterDetailsFormProps {
  value: RegisterDetails;
  onChange: (patch: Partial<RegisterDetails>) => void;
  onSubmit: () => void;
  pending?: boolean;
  error?: string | undefined;
  phoneError?: string | undefined;
  className?: string;
}

export function RegisterDetailsForm({
  value,
  onChange,
  onSubmit,
  pending = false,
  error,
  phoneError,
  className,
}: RegisterDetailsFormProps) {
  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    onSubmit();
  };
  return (
    <form
      onSubmit={handleSubmit}
      className={cn("w-96 rounded-2xl bg-white p-8 shadow-sm", className)}
    >
      <div className="flex flex-col gap-5">
        <Field label="Фамилия" error={error && !value.lastName ? error : undefined}>
          <Input
            value={value.lastName}
            onChange={(event) =>
              onChange({ lastName: event.target.value })
            }
            autoFocus
          />
        </Field>
        <Field label="Имя">
          <Input
            value={value.firstName}
            onChange={(event) =>
              onChange({ firstName: event.target.value })
            }
          />
        </Field>
        <Field label="Отчество">
          <Input
            value={value.middleName}
            onChange={(event) =>
              onChange({ middleName: event.target.value })
            }
            placeholder="При наличии"
          />
        </Field>
        <Field label="Мобильный телефон" error={phoneError}>
          <Input
            value={formatPhone(value.phone)}
            onChange={(event) => onChange({ phone: event.target.value })}
            placeholder="+7 993 123 17 56"
            inputMode="tel"
          />
        </Field>
        <Button disabled={pending}>
          {pending ? "Отправляем код…" : "Получить код"}
        </Button>
      </div>
    </form>
  );
}
