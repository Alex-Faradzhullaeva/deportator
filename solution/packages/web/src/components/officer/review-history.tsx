import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";

export interface ReviewHistoryItem {
  date: string;
  statusLabel: string;
  comment?: string | undefined;
}

export interface ReviewHistoryProps {
  items: ReviewHistoryItem[];
  className?: string;
}

export function ReviewHistory({ items, className }: ReviewHistoryProps) {
  return (
    <ul className={cn("flex flex-col", className)}>
      {items.map((item, index) => (
        <li
          key={`${item.statusLabel}-${index}`}
          className="flex gap-4 border-b border-neutral-soft py-3 last:border-b-0"
        >
          <span className="w-36 shrink-0 text-sm text-muted-foreground">
            {formatDate(item.date)}
          </span>
          <div className="min-w-0">
            <p className="text-sm font-medium text-foreground">
              {item.statusLabel}
            </p>
            {item.comment && (
              <p className="mt-1 text-sm text-muted-foreground">
                {item.comment}
              </p>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
