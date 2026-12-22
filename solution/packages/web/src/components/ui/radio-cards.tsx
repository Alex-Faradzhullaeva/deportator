import { cn } from "@/lib/utils";

export interface RadioCardOption {
  value: string;
  title: string;
  description?: string | undefined;
}

export interface RadioCardsProps {
  name: string;
  value: string;
  onChange: (value: string) => void;
  options: RadioCardOption[];
  className?: string;
}

export function RadioCards({
  name,
  value,
  onChange,
  options,
  className,
}: RadioCardsProps) {
  return (
    <div className={cn("flex flex-col gap-3", className)}>
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <label
            key={option.value}
            className={cn(
              "flex cursor-pointer items-start gap-3 rounded-xl border-2 p-4 transition-colors",
              selected
                ? "border-primary bg-primary-soft"
                : "border-neutral-soft bg-white hover:border-primary/40",
            )}
          >
            <input
              type="radio"
              name={name}
              checked={selected}
              onChange={() => onChange(option.value)}
              className="peer sr-only"
            />
            <span
              aria-hidden
              className={cn(
                "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
                selected
                  ? "border-primary"
                  : "border-muted-foreground/40 bg-white",
                "peer-focus-visible:ring-4 peer-focus-visible:ring-primary/15",
              )}
            >
              {selected && (
                <span className="size-2.5 rounded-full bg-primary" />
              )}
            </span>
            <span>
              <span className="block text-sm leading-5 font-medium text-foreground">
                {option.title}
              </span>
              {option.description && (
                <span className="mt-0.5 block text-[13px] leading-4 text-muted-foreground">
                  {option.description}
                </span>
              )}
            </span>
          </label>
        );
      })}
    </div>
  );
}
