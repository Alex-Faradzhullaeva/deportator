import { Download, FileText } from "lucide-react";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";

export interface AttachmentItem {
  id: number;
  name: string;
  uploadedAt: string;
}

export interface AttachmentListProps {
  items: AttachmentItem[];
  onDownload?: ((id: number) => void) | undefined;
  className?: string;
}

export function AttachmentList({
  items,
  onDownload,
  className,
}: AttachmentListProps) {
  if (items.length === 0) {
    return (
      <p className={cn("text-sm text-muted-foreground", className)}>
        Документы не приложены
      </p>
    );
  }
  return (
    <ul className={cn("flex flex-col gap-3", className)}>
      {items.map((item) => (
        <li
          key={item.id}
          className="flex items-center gap-3 rounded-xl border border-neutral-soft bg-white p-3"
        >
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
            <FileText className="size-5" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-medium text-foreground">
              {item.name}
            </span>
            <span className="block text-xs text-muted-foreground">
              Загружено {formatDate(item.uploadedAt)}
            </span>
          </span>
          {onDownload && (
            <button
              type="button"
              aria-label={`Скачать: ${item.name}`}
              onClick={() => onDownload(item.id)}
              className="flex size-8 shrink-0 items-center justify-center rounded-lg text-primary transition-colors hover:bg-primary-soft"
            >
              <Download className="size-4" />
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}
