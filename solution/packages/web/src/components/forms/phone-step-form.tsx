import type { FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { formatPhone, phoneRest } from "@/lib/format";

export interface PhoneStepFormProps {
  phone: string;
  onPhoneChange: (value: string) => void;
  onSubmit: () => void;
  pending?: boolean;
  error?: string | undefined;
  className?: string;
}

export function PhoneStepForm({
  phone,
  onPhoneChange,
  onSubmit,
  pending = false,
  error,
  className,
}: PhoneStepFormProps) {
  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    onSubmit();
  };
  return (
    <form
      onSubmit={handleSubmit}
      className={cn("w-96 rounded-2xl bg-white p-8 shadow-sm", className)}
    >
      <div className="flex flex-col gap-6">
        <Field label="Мобильный телефон" error={error}>
          <Input
            value={formatPhone(phone)}
            onChange={(event) => {
              const rest = phoneRest(event.target.value);
              onPhoneChange(rest ? `+7${rest}` : "");
            }}
            inputMode="tel"
            autoComplete="tel"
            autoFocus
          />
        </Field>
        <Button disabled={pending}>
          {pending ? "Отправляем код…" : "Получить код"}
        </Button>
      </div>
    </form>
  );
}
