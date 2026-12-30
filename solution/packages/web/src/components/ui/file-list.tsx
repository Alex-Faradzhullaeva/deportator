import { FileText, X } from "lucide-react";
import { formatBytes } from "@/lib/format";
import { Select, type SelectOption } from "./select";
import { cn } from "@/lib/utils";

export interface AttachedFile {
  id: string;
  name: string;
  size: number;
  docType: string;
}

export interface FileListProps {
  files: AttachedFile[];
  docTypes: SelectOption[];
  emptyLabel?: string;
  onAddFiles?: ((files: FileList) => void) | undefined;
  onDocTypeChange?: ((id: string, docType: string) => void) | undefined;
  onRemove?: ((id: string) => void) | undefined;
  className?: string;
}

function Dropzone({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-neutral-soft px-6 py-10 text-center">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="text-xs text-muted-foreground/70">
        PDF, JPG или PNG до 10 МБ
      </p>
    </div>
  );
}

export function FileList({
  files,
  docTypes,
  emptyLabel = "Перетащите файлы сюда или нажмите, чтобы выбрать",
  onAddFiles,
  onDocTypeChange,
  onRemove,
  className,
}: FileListProps) {
  const dropzone = onAddFiles ? (
    <label
      className="block cursor-pointer"
      onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => {
        event.preventDefault();
        if (event.dataTransfer.files.length > 0) {
          onAddFiles(event.dataTransfer.files);
        }
      }}
    >
      <Dropzone label={emptyLabel} />
      <input
        type="file"
        multiple
        className="sr-only"
        onChange={(event) => {
          if (event.target.files) {
            onAddFiles(event.target.files);
          }
          event.target.value = "";
        }}
      />
    </label>
  ) : (
    <Dropzone label={emptyLabel} />
  );
  if (files.length === 0) {
    return <div className={className}>{dropzone}</div>;
  }
  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <ul className="flex flex-col gap-3">
        {files.map((file) => (
          <li
            key={file.id}
            className="flex items-center gap-3 rounded-xl border border-neutral-soft bg-white p-3"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
              <FileText className="size-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium text-foreground">
                {file.name}
              </span>
              <span className="block text-xs text-muted-foreground">
                {formatBytes(file.size)}
              </span>
            </span>
            <Select
              aria-label={`Тип документа: ${file.name}`}
              size="sm"
              className="w-52 shrink-0"
              value={file.docType}
              onChange={(event) =>
                onDocTypeChange?.(file.id, event.target.value)
              }
              options={docTypes}
            />
            {onRemove && (
              <button
                type="button"
                aria-label={`Удалить файл: ${file.name}`}
                onClick={() => onRemove(file.id)}
                className="flex size-8 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-danger-soft hover:text-danger"
              >
                <X className="size-4" />
              </button>
            )}
          </li>
        ))}
      </ul>
      {dropzone}
    </div>
  );
}
