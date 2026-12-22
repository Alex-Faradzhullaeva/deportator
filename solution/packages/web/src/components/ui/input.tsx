import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { useField } from "./field";

export type InputProps = InputHTMLAttributes<HTMLInputElement>;

export function Input({
  className,
  type,
  id,
  "aria-invalid": ariaInvalid,
  "aria-describedby": ariaDescribedBy,
  ...props
}: InputProps) {
  const field = useField();
  return (
    <input
      type={type}
      id={id ?? field?.id}
      aria-invalid={ariaInvalid ?? (field?.invalid || undefined)}
      aria-describedby={ariaDescribedBy ?? field?.describedBy}
      className={cn(
        "h-12 w-full rounded-lg border border-transparent bg-field px-4 text-[15px] text-foreground transition-colors",
        "placeholder:text-muted-foreground/70",
        "hover:bg-field-hover",
        "focus-visible:border-primary focus-visible:bg-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15",
        "aria-[invalid=true]:border-danger aria-[invalid=true]:bg-white aria-[invalid=true]:ring-4 aria-[invalid=true]:ring-danger/15",
        "disabled:pointer-events-none disabled:opacity-60",
        className,
      )}
      {...props}
    />
  );
}
