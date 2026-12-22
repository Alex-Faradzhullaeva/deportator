import { Fragment } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface WizardStepsProps {
  steps: string[];
  current: number;
  onStepClick?: ((index: number) => void) | undefined;
  className?: string;
}

const circleView = {
  done: "bg-primary text-white",
  current: "bg-primary text-white ring-[3px] ring-primary-soft",
  pending: "bg-neutral-soft text-muted-foreground",
} as const;

const labelView = {
  done: "text-foreground",
  current: "font-semibold text-primary",
  pending: "text-muted-foreground",
} as const;

export function WizardSteps({
  steps,
  current,
  onStepClick,
  className,
}: WizardStepsProps) {
  return (
    <ol className={cn("flex items-center", className)}>
      {steps.map((step, index) => {
        const state =
          index < current ? "done" : index === current ? "current" : "pending";
        const circle = (
          <span
            className={cn(
              "flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
              circleView[state],
            )}
          >
            {state === "done" ? <Check className="size-3.5" /> : index + 1}
          </span>
        );
        const label = (
          <span className={cn("text-sm whitespace-nowrap", labelView[state])}>
            {step}
          </span>
        );
        return (
          <Fragment key={step}>
            {index > 0 && (
              <li
                aria-hidden
                className={cn(
                  "mx-2 h-0.5 min-w-4 flex-1 rounded-full",
                  index <= current ? "bg-primary" : "bg-neutral-soft",
                )}
              />
            )}
            <li className="flex flex-none items-center gap-2">
              {state === "done" && onStepClick ? (
                <button
                  type="button"
                  onClick={() => onStepClick(index)}
                  className="flex items-center gap-2 rounded-lg"
                >
                  {circle}
                  {label}
                </button>
              ) : (
                <>
                  {circle}
                  {label}
                </>
              )}
            </li>
          </Fragment>
        );
      })}
    </ol>
  );
}
