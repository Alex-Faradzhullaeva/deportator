import type { TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { useField } from "./field";

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement>;

export function Textarea({
  className,
  id,
  rows = 4,
  "aria-invalid": ariaInvalid,
  "aria-describedby": ariaDescribedBy,
  ...props
}: TextareaProps) {
  const field = useField();
  return (
    <textarea
      id={id ?? field?.id}
      rows={rows}
      aria-invalid={ariaInvalid ?? (field?.invalid || undefined)}
      aria-describedby={ariaDescribedBy ?? field?.describedBy}
      className={cn(
        "w-full rounded-lg border border-transparent bg-field px-4 py-3 text-[15px] text-foreground transition-colors",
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
