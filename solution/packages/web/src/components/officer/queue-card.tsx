import { Button } from "@/components/ui/button";
import { StatusBadge, type PortalStatus } from "@/components/ui/status-badge";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";

export interface QueueCardProps {
  id: number;
  status: PortalStatus;
  foreignerName: string;
  citizenship: string;
  ownerName: string;
  deadlineDate: string | null;
  overdue: boolean;
  onOpen?: () => void;
  className?: string;
}

function Row({
  label,
  value,
  danger,
}: {
  label: string;
  value: string;
  danger?: boolean;
}) {
  return (
    <div className="flex items-baseline justify-between gap-8 border-b border-neutral-soft py-2.5 last:border-b-0">
      <dt className="shrink-0 text-sm text-muted-foreground">{label}</dt>
      <dd
        className={cn(
          "text-right text-sm font-medium text-foreground",
          danger && "text-danger",
        )}
      >
        {value}
      </dd>
    </div>
  );
}

export function QueueCard({
  id,
  status,
  foreignerName,
  citizenship,
  ownerName,
  deadlineDate,
  overdue,
  onOpen,
  className,
}: QueueCardProps) {
  return (
    <article
      className={cn(
        "flex flex-col gap-4 rounded-2xl bg-white p-6 shadow-sm",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-4">
        <h3 className="font-semibold text-foreground">Уведомление № {id}</h3>
        <StatusBadge status={status} />
      </div>
      <dl className="flex flex-col">
        <Row label="Иностранец" value={foreignerName} />
        <Row label="Гражданство" value={citizenship} />
        <Row label="Собственник помещения" value={ownerName} />
        <Row
          label="Срок подачи"
          value={
            deadlineDate === null
              ? "—"
              : overdue
                ? `${formatDate(deadlineDate)} · просрочено`
                : formatDate(deadlineDate)
          }
          danger={overdue}
        />
      </dl>
      <div className="flex justify-end">
        <Button variant="soft" size="sm" onClick={onOpen}>
          Открыть
        </Button>
      </div>
    </article>
  );
}
