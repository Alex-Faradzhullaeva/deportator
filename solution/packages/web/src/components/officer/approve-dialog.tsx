import { FileText, X } from "lucide-react";
import { Dialog } from "@/components/ui/dialog";
import { Field } from "@/components/ui/field";

export interface ApproveDialogProps {
  fileName?: string | undefined;
  onFileClear?: (() => void) | undefined;
  onFileSelect?: ((file: File) => void) | undefined;
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  pending?: boolean | undefined;
  className?: string | undefined;
}

export function ApproveDialog({
  fileName,
  onFileClear,
  onFileSelect,
  open,
  onClose,
  onConfirm,
  pending,
  className,
}: ApproveDialogProps) {
  return (
    <Dialog
      title="Постановка на учёт"
      confirmLabel="Поставить на учёт"
      cancelLabel="Отмена"
      open={open}
      onClose={onClose}
      onConfirm={onConfirm}
      pending={pending}
      className={className}
    >
      <Field
        label="Документ о постановке на учёт"
        hint="Файл станет доступен собственнику помещения для скачивания."
      >
        {fileName ? (
          <div className="flex items-center gap-3 rounded-xl border border-neutral-soft bg-white p-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
              <FileText className="size-5" />
            </span>
            <span className="min-w-0 flex-1 truncate text-sm font-medium text-foreground">
              {fileName}
            </span>
            <button
              type="button"
              aria-label="Убрать файл"
              onClick={onFileClear}
              className="flex size-8 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-danger-soft hover:text-danger"
            >
              <X className="size-4" />
            </button>
          </div>
        ) : onFileSelect ? (
          <label
            className="block cursor-pointer"
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
              event.preventDefault();
              const file = event.dataTransfer.files[0];
              if (file) {
                onFileSelect(file);
              }
            }}
          >
            <div className="flex flex-col items-center gap-1 rounded-xl border-2 border-dashed border-neutral-soft px-6 py-8 text-center">
              <p className="text-sm text-muted-foreground">
                Перетащите файл сюда или нажмите, чтобы выбрать
              </p>
              <p className="text-xs text-muted-foreground/70">PDF до 10 МБ</p>
            </div>
            <input
              type="file"
              className="sr-only"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) {
                  onFileSelect(file);
                }
                event.target.value = "";
              }}
            />
          </label>
        ) : (
          <div className="flex flex-col items-center gap-1 rounded-xl border-2 border-dashed border-neutral-soft px-6 py-8 text-center">
            <p className="text-sm text-muted-foreground">
              Перетащите файл сюда или нажмите, чтобы выбрать
            </p>
            <p className="text-xs text-muted-foreground/70">PDF до 10 МБ</p>
          </div>
        )}
      </Field>
    </Dialog>
  );
}
