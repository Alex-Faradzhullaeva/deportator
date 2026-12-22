import { useEffect, useId, useState, type ReactNode } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface DialogProps {
  title?: string | undefined;
  text?: string | undefined;
  children?: ReactNode | undefined;
  confirmLabel?: string | undefined;
  cancelLabel?: string | undefined;
  pending?: boolean | undefined;
  open?: boolean | undefined;
  defaultOpen?: boolean | undefined;
  onClose?: (() => void) | undefined;
  onConfirm?: (() => void) | undefined;
  className?: string | undefined;
}

export function Dialog({
  title,
  text,
  children,
  confirmLabel = "Понятно",
  cancelLabel,
  pending,
  open,
  defaultOpen = false,
  onClose,
  onConfirm,
  className,
}: DialogProps) {
  const [openState, setOpenState] = useState(defaultOpen);
  const titleId = useId();
  const isOpen = open ?? openState;

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenState(false);
        onClose?.();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const close = () => {
    setOpenState(false);
    onClose?.();
  };

  return (
    <div
      className={cn(
        "fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 p-4",
        className,
      )}
      onClick={close}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        onClick={(event) => event.stopPropagation()}
        className="flex max-h-[calc(100vh-2rem)] w-full max-w-md flex-col rounded-2xl bg-white p-5 shadow-xl"
      >
        <div className="flex shrink-0 items-start justify-between gap-4">
          {title && (
            <h2 id={titleId} className="text-lg font-semibold text-foreground">
              {title}
            </h2>
          )}
          <button
            type="button"
            aria-label="Закрыть"
            onClick={close}
            className="ml-auto flex size-8 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-primary-soft hover:text-primary"
          >
            <X className="size-5" />
          </button>
        </div>
        <div className="mt-2 min-h-0 flex-1 overflow-y-auto">
          {children ? (
            children
          ) : (
            <p className="text-[15px] leading-snug text-foreground">{text}</p>
          )}
        </div>
        <div className="mt-4 flex shrink-0 justify-center gap-3">
          {cancelLabel && (
            <Button variant="soft" onClick={close} disabled={pending}>
              {cancelLabel}
            </Button>
          )}
          <Button
            disabled={pending}
            onClick={() => {
              setOpenState(false);
              onConfirm?.();
              onClose?.();
            }}
          >
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}
