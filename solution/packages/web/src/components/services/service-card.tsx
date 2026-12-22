import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface ServiceCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  actionLabel: string;
  href?: string;
  onClick?: () => void;
  className?: string;
}

export function ServiceCard({
  icon,
  title,
  description,
  actionLabel,
  href,
  onClick,
  className,
}: ServiceCardProps) {
  const action = href ? (
    <a
      href={href}
      className="font-medium text-primary transition-colors hover:text-primary-dark"
    >
      {actionLabel}
    </a>
  ) : (
    <button
      type="button"
      onClick={onClick}
      className="font-medium text-primary transition-colors hover:text-primary-dark"
    >
      {actionLabel}
    </button>
  );
  return (
    <article
      className={cn(
        "flex flex-col gap-3 rounded-2xl bg-white p-6 shadow-sm",
        className,
      )}
    >
      <span className="flex size-12 items-center justify-center rounded-xl bg-primary-soft text-primary">
        {icon}
      </span>
      <h3 className="text-lg font-semibold text-foreground">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
      <span className="mt-auto pt-2">{action}</span>
    </article>
  );
}
