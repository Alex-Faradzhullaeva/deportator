import { useState } from "react";
import { CircleHelp } from "lucide-react";
import { Dialog } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export interface HintProps {
  text: string;
  defaultOpen?: boolean;
  className?: string;
}

export function Hint({ text, defaultOpen = false, className }: HintProps) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <>
      <button
        type="button"
        aria-label="Подсказка"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className={cn(
          "flex size-5 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-primary",
          className,
        )}
      >
        <CircleHelp className="size-4" />
      </button>
      <Dialog open={open} onClose={() => setOpen(false)} text={text} />
    </>
  );
}
