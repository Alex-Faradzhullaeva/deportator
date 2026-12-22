import { cn } from "@/lib/utils";

export interface WordmarkProps {
  className?: string;
}

export function Wordmark({ className }: WordmarkProps) {
  return (
    <span
      className={cn("font-semibold tracking-tight text-primary", className)}
    >
      <span className="text-accent">скуф</span>услуги
    </span>
  );
}
