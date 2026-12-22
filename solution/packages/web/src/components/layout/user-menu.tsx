import { useState } from "react";
import { ChevronDown, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface UserMenuItem {
  label: string;
  href: string;
}

export interface UserMenuProps {
  name: string;
  roleLabel?: string | undefined;
  items?: UserMenuItem[];
  onLogout?: (() => void) | undefined;
  defaultOpen?: boolean;
  className?: string;
}

const defaultItems: UserMenuItem[] = [
  { label: "Профиль", href: "#" },
  { label: "Уведомления", href: "#" },
];

function initials(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join("");
}

export function UserMenu({
  name,
  roleLabel,
  items = defaultItems,
  onLogout,
  defaultOpen = false,
  className,
}: UserMenuProps) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className={cn("relative", className)}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        className="flex items-center gap-1"
      >
        <span className="flex size-10 items-center justify-center rounded-full bg-primary text-sm font-medium text-white">
          {initials(name)}
        </span>
        <ChevronDown
          className={cn(
            "size-4 text-foreground transition-transform",
            open && "rotate-180",
          )}
        />
      </button>
      {open && (
        <div className="absolute top-12 right-0 z-20 w-72 rounded-xl bg-white p-4 shadow-lg">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="font-semibold text-foreground">{name}</p>
              {roleLabel && (
                <p className="text-xs text-muted-foreground">{roleLabel}</p>
              )}
            </div>
            <button
              type="button"
              aria-label="Закрыть меню"
              onClick={() => setOpen(false)}
              className="flex size-8 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-primary-soft hover:text-primary"
            >
              <X className="size-5" />
            </button>
          </div>
          <nav className="mt-3 flex flex-col">
            {items.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="rounded-lg px-2 py-2 text-[15px] text-primary transition-colors hover:bg-primary-soft"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-3 flex items-center justify-end border-t border-neutral-soft pt-3">
            <button
              type="button"
              onClick={onLogout}
              className="text-[15px] text-primary transition-colors hover:text-primary-dark"
            >
              Выйти
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
