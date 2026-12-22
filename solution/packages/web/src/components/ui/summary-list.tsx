import { cn } from "@/lib/utils";

export interface SummaryItem {
  label: string;
  value: string;
}

export interface SummaryListProps {
  items: SummaryItem[];
  className?: string;
}

export function SummaryList({ items, className }: SummaryListProps) {
  return (
    <dl className={cn("flex flex-col", className)}>
      {items.map((item) => (
        <div
          key={item.label}
          className="flex items-baseline justify-between gap-8 border-b border-neutral-soft py-3 last:border-b-0"
        >
          <dt className="shrink-0 text-sm text-muted-foreground">
            {item.label}
          </dt>
          <dd className="text-right text-sm font-medium text-foreground">
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
