import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  description?: string | undefined;
  className?: string;
}

export function Checkbox({
  checked,
  onChange,
  label,
  description,
  className,
}: CheckboxProps) {
  return (
    <label
      className={cn("group flex cursor-pointer items-start gap-3", className)}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="peer sr-only"
      />
      <span
        aria-hidden
        className={cn(
          "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border-2 transition-colors",
          checked
            ? "border-primary bg-primary"
            : "border-muted-foreground/40 bg-white group-hover:border-muted-foreground/70",
          "peer-focus-visible:ring-4 peer-focus-visible:ring-primary/15",
        )}
      >
        {checked && <Check className="size-3.5 text-white" />}
      </span>
      <span>
        <span className="block text-sm leading-5 font-medium text-foreground">
          {label}
        </span>
        {description && (
          <span className="mt-0.5 block text-[13px] leading-4 text-muted-foreground">
            {description}
          </span>
        )}
      </span>
    </label>
  );
}
