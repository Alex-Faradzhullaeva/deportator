import { CalendarClock } from "lucide-react";
import { daysLabel, formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";

export type DeadlineBaseKind = "entry_date" | "arrival_date";

const baseLabels: Record<DeadlineBaseKind, string> = {
  entry_date: "со дня въезда",
  arrival_date: "со дня вселения",
};

export interface DeadlineBannerProps {
  deadlineDate: string;
  days: number;
  base: DeadlineBaseKind;
  className?: string;
}

export function DeadlineBanner({
  deadlineDate,
  days,
  base,
  className,
}: DeadlineBannerProps) {
  return (
    <div
      className={cn(
        "flex items-start gap-3 rounded-xl bg-primary-soft p-4",
        className,
      )}
    >
      <CalendarClock className="mt-0.5 size-5 shrink-0 text-primary" />
      <div>
        <p className="text-sm font-semibold text-primary">
          Подайте уведомление до {formatDate(deadlineDate)}
        </p>
        <p className="mt-0.5 text-[13px] leading-4 text-primary/80">
          Срок постановки на учёт — {daysLabel(days)}, {baseLabels[base]}.
        </p>
      </div>
    </div>
  );
}
