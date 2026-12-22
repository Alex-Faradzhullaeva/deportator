import { cn } from "@/lib/utils";

export interface ProcessStep {
  title: string;
  description: string;
}

export interface ProcessStepsProps {
  title: string;
  steps: ProcessStep[];
  className?: string;
}

export function ProcessSteps({ title, steps, className }: ProcessStepsProps) {
  return (
    <section
      className={cn("rounded-2xl bg-white p-8 shadow-sm md:p-10", className)}
    >
      <h2 className="text-xl font-semibold text-foreground">{title}</h2>
      <ol className="mt-6 grid gap-6 md:grid-cols-3 md:gap-8">
        {steps.map((step, index) => (
          <li key={step.title} className="relative flex gap-4">
            {index < steps.length - 1 && (
              <span
                aria-hidden
                className="absolute top-5 left-12 hidden w-[calc(100%-3rem)] border-t border-dashed border-neutral-soft md:block"
              />
            )}
            <span className="relative flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-soft text-sm font-semibold text-primary">
              {index + 1}
            </span>
            <span>
              <span className="block font-semibold text-foreground">
                {step.title}
              </span>
              <span className="mt-1 block text-sm text-muted-foreground">
                {step.description}
              </span>
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
