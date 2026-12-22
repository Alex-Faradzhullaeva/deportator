import { Hint } from "@/components/ui/hint";
import { daysLabel } from "@/lib/format";
import { cn } from "@/lib/utils";

export interface DeadlineChip {
  country: string;
  days: number;
}

export interface DeadlineChipsProps {
  title: string;
  hint?: string | undefined;
  chips: DeadlineChip[];
  className?: string;
}

export function DeadlineChips({
  title,
  hint,
  chips,
  className,
}: DeadlineChipsProps) {
  return (
    <section
      className={cn("rounded-2xl bg-white p-8 shadow-sm md:p-10", className)}
    >
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <h2 className="text-xl font-semibold text-foreground">{title}</h2>
        {hint && <Hint text={hint} />}
      </div>
      <ul className="mt-6 flex flex-wrap gap-3">
        {chips.map((chip) => (
          <li
            key={chip.country}
            className="flex items-baseline gap-2 rounded-full bg-background px-5 py-2.5"
          >
            <span className="text-[15px] font-medium text-foreground">
              {chip.country}
            </span>
            <span className="text-[15px] font-semibold text-primary">
              {daysLabel(chip.days)}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
