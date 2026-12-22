import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type TimelineStepState = "done" | "current" | "pending" | "rejected";

export interface TimelineStep {
  label: string;
  description?: string | undefined;
  state: TimelineStepState;
}

export interface TimelineProps {
  steps: TimelineStep[];
  className?: string;
}

const circleView: Record<TimelineStepState, string> = {
  done: "bg-primary text-white",
  current: "bg-primary text-white ring-[3px] ring-primary-soft",
  pending: "bg-neutral-soft",
  rejected: "bg-danger text-white",
};

export function Timeline({ steps, className }: TimelineProps) {
  return (
    <ol className={cn("flex flex-col", className)}>
      {steps.map((step, index) => (
        <li
          key={`${step.label}-${index}`}
          className="relative flex gap-3 pb-4 last:pb-0"
        >
          {index < steps.length - 1 && (
            <span
              aria-hidden
              className={cn(
                "absolute top-6 bottom-0 left-[11px] w-0.5",
                step.state === "done" ? "bg-primary" : "bg-neutral-soft",
              )}
            />
          )}
          <span
            className={cn(
              "relative z-10 flex size-6 shrink-0 items-center justify-center rounded-full",
              circleView[step.state],
            )}
          >
            {step.state === "done" && <Check className="size-3.5" />}
            {step.state === "rejected" && <X className="size-3.5" />}
            {step.state === "current" && (
              <span className="size-1.5 rounded-full bg-white" />
            )}
          </span>
          <span className="flex flex-col gap-0.5">
            <span
              className={cn(
                "text-sm leading-6",
                step.state === "current" && "font-semibold text-primary",
                step.state === "pending" && "text-muted-foreground",
                step.state === "rejected" && "font-semibold text-danger",
              )}
            >
              {step.label}
            </span>
            {step.description && (
              <span className="text-[13px] leading-4 text-muted-foreground">
                {step.description}
              </span>
            )}
          </span>
        </li>
      ))}
    </ol>
  );
}
