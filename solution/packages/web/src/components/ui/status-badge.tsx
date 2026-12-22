import { cn } from "@/lib/utils";

export type PortalStatus =
  | "draft"
  | "sent"
  | "under_review"
  | "under_revision"
  | "registered"
  | "rejected";

const statusView: Record<PortalStatus, { label: string; className: string }> = {
  draft: {
    label: "Черновик",
    className: "bg-neutral-soft text-muted-foreground",
  },
  sent: { label: "Отправлено", className: "bg-primary-soft text-primary" },
  under_review: {
    label: "На рассмотрении",
    className: "bg-primary text-white",
  },
  under_revision: {
    label: "На доработке",
    className: "bg-warning-soft text-warning",
  },
  registered: {
    label: "Поставлен на учёт",
    className: "bg-success-soft text-success",
  },
  rejected: { label: "Отказ", className: "bg-danger-soft text-danger" },
};

export interface StatusBadgeProps {
  status: PortalStatus;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const view = statusView[status];
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2.5 py-1 text-[13px] leading-4 font-medium whitespace-nowrap",
        view.className,
        className,
      )}
    >
      {view.label}
    </span>
  );
}
