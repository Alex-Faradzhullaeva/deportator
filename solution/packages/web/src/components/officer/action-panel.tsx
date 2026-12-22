import { Button } from "@/components/ui/button";
import type { PortalStatus } from "@/components/ui/status-badge";
import { cn } from "@/lib/utils";

export interface ActionPanelProps {
  status: PortalStatus;
  onReview?: () => void;
  onRevision?: () => void;
  onReject?: () => void;
  onApprove?: () => void;
  className?: string;
}

export function ActionPanel({
  status,
  onReview,
  onRevision,
  onReject,
  onApprove,
  className,
}: ActionPanelProps) {
  if (status !== "sent" && status !== "under_review") {
    return null;
  }
  return (
    <div
      className={cn(
        "flex flex-col gap-4 rounded-2xl bg-white p-8 shadow-sm",
        className,
      )}
    >
      <h2 className="text-lg font-semibold text-foreground">Рассмотрение</h2>
      {status === "sent" ? (
        <>
          <p className="text-sm text-muted-foreground">
            Заявление ещё не взято в работу. Ознакомьтесь с данными и
            документами, затем возьмите его на рассмотрение.
          </p>
          <div className="flex justify-end">
            <Button onClick={onReview}>Взять в работу</Button>
          </div>
        </>
      ) : (
        <>
          <p className="text-sm text-muted-foreground">
            Выберите решение: вернуть заявление на доработку с комментарием,
            отказать в постановке на учёт или поставить иностранца на учёт.
          </p>
          <div className="flex flex-col gap-3">
            <Button variant="soft" onClick={onRevision}>
              Вернуть на доработку
            </Button>
            <div className="flex gap-3">
              <Button variant="danger" onClick={onReject} className="flex-1">
                Отказать
              </Button>
              <Button onClick={onApprove} className="flex-1">
                Поставить на учёт
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
