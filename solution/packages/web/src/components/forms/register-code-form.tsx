import type { FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { formatPhone } from "@/lib/format";

export interface RegisterCodeFormProps {
  phone: string;
  code: string;
  onCodeChange: (code: string) => void;
  onSubmit: () => void;
  pending?: boolean;
  error?: string | undefined;
  className?: string;
}

export function RegisterCodeForm({
  phone,
  code,
  onCodeChange,
  onSubmit,
  pending = false,
  error,
  className,
}: RegisterCodeFormProps) {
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
        <Field
          label="Код из СМС"
          hint={`Отправили на ${formatPhone(phone)}`}
          error={error}
        >
          <Input
            value={code}
            onChange={(event) => onCodeChange(event.target.value)}
            inputMode="numeric"
            maxLength={6}
            autoFocus
          />
        </Field>
        <Button disabled={pending}>
          {pending ? "Подтверждаем…" : "Подтвердить"}
        </Button>
      </div>
    </form>
  );
}
