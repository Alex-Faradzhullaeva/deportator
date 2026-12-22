import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { HeroIllustration } from "./hero-illustration";
import { cn } from "@/lib/utils";

export interface HeroLink {
  label: string;
  href?: string | undefined;
  onClick?: () => void;
}

export interface HeroProps {
  title: string;
  description: string;
  actionLabel: string;
  onAction?: () => void;
  secondary?: HeroLink | undefined;
  illustration?: ReactNode | undefined;
  aside?: ReactNode | undefined;
  className?: string;
}

export function Hero({
  title,
  description,
  actionLabel,
  onAction,
  secondary,
  illustration,
  aside,
  className,
}: HeroProps) {
  return (
    <section
      className={cn(
        "overflow-hidden rounded-2xl bg-white shadow-sm",
        className,
      )}
    >
      <div
        className={cn(
          "grid items-center gap-8 px-8 py-10 md:px-12 md:py-14",
          aside ? "md:grid-cols-[2fr_1fr]" : "md:grid-cols-2",
        )}
      >
        <div className="flex flex-col items-start gap-4">
          <h1 className="text-3xl leading-tight font-semibold tracking-tight text-foreground md:text-4xl">
            {title}
          </h1>
          <p className="max-w-md text-[15px] text-muted-foreground">
            {description}
          </p>
          <div className="mt-2 flex items-center gap-6">
            <Button onClick={onAction}>{actionLabel}</Button>
            {secondary &&
              (secondary.onClick ? (
                <button
                  type="button"
                  onClick={secondary.onClick}
                  className="text-[15px] font-medium text-primary transition-colors hover:text-primary-dark"
                >
                  {secondary.label}
                </button>
              ) : (
                <a
                  href={secondary.href}
                  className="text-[15px] font-medium text-primary transition-colors hover:text-primary-dark"
                >
                  {secondary.label}
                </a>
              ))}
          </div>
        </div>
        {aside ? (
          <div className="flex items-center">{aside}</div>
        ) : (
          <div className="hidden justify-center md:flex">
            {illustration ?? <HeroIllustration className="w-full max-w-md" />}
          </div>
        )}
      </div>
    </section>
  );
}
