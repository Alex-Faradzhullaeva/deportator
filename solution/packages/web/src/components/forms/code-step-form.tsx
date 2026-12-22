import type { FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { formatPhone } from "@/lib/format";

export interface CodeStepFormProps {
  phone: string;
  code: string;
  onCodeChange: (value: string) => void;
  onSubmit: () => void;
  onBack: () => void;
  pending?: boolean;
  error?: string | undefined;
  className?: string;
}

export function CodeStepForm({
  phone,
  code,
  onCodeChange,
  onSubmit,
  onBack,
  pending = false,
  error,
  className,
}: CodeStepFormProps) {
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
        <Button disabled={pending}>{pending ? "Входим…" : "Войти"}</Button>
        <Button
          type="button"
          variant="link"
          className="self-start px-0"
          onClick={onBack}
        >
          Изменить номер
        </Button>
      </div>
    </form>
  );
}
