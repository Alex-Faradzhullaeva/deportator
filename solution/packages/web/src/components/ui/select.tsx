import type { SelectHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { useField } from "./field";

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps extends Omit<
  SelectHTMLAttributes<HTMLSelectElement>,
  "children" | "size"
> {
  options: SelectOption[];
  placeholder?: string | undefined;
  size?: "md" | "sm";
}

export function Select({
  className,
  options,
  placeholder,
  size = "md",
  id,
  "aria-invalid": ariaInvalid,
  "aria-describedby": ariaDescribedBy,
  value,
  ...props
}: SelectProps) {
  const field = useField();
  return (
    <span className={cn("relative block w-full", className)}>
      <select
        id={id ?? field?.id}
        value={value}
        aria-invalid={ariaInvalid ?? (field?.invalid || undefined)}
        aria-describedby={ariaDescribedBy ?? field?.describedBy}
        className={cn(
          "w-full appearance-none rounded-lg border border-transparent bg-field text-[15px] text-foreground transition-colors",
          size === "md" ? "h-12 pl-4 pr-10" : "h-10 pl-3 pr-8 text-sm",
          "hover:bg-field-hover",
          "focus-visible:border-primary focus-visible:bg-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15",
          "aria-[invalid=true]:border-danger aria-[invalid=true]:bg-white aria-[invalid=true]:ring-4 aria-[invalid=true]:ring-danger/15",
          "disabled:pointer-events-none disabled:opacity-60",
          value === "" && "text-muted-foreground",
        )}
        {...props}
      >
        {placeholder !== undefined && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
    </span>
  );
}
