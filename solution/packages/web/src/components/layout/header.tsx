import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Wordmark } from "@/components/ui/wordmark";
import { UserMenu } from "./user-menu";
import { cn } from "@/lib/utils";

export interface HeaderNavItem {
  label: string;
  href: string;
}

export interface HeaderUser {
  name: string;
  roleLabel?: string | undefined;
}

export interface HeaderProps {
  navigation?: HeaderNavItem[];
  audienceLabel?: string;
  user?: HeaderUser | undefined;
  onLogin?: () => void;
  onLogout?: () => void;
  onSearch?: () => void;
  className?: string;
}

const defaultNavigation: HeaderNavItem[] = [
  { label: "Услуги", href: "/services" },
  { label: "Заявления", href: "/notifications" },
  { label: "Помощь", href: "/help" },
];

export function Header({
  navigation = defaultNavigation,
  audienceLabel = "Гражданам",
  user,
  onLogin,
  onLogout,
  onSearch,
  className,
}: HeaderProps) {
  return (
    <header className={cn("border-b border-neutral-soft bg-white", className)}>
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-6">
        <a href="/" className="shrink-0 transition-opacity hover:opacity-80">
          <Wordmark className="text-xl" />
        </a>
        <span className="hidden text-[15px] text-foreground sm:block">
          {audienceLabel}
        </span>
        <div className="ml-auto flex items-center gap-5">
          <nav className="hidden items-center gap-5 md:flex">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-[15px] text-primary transition-colors hover:text-primary-dark"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={onSearch}
            aria-label="Поиск"
            className="flex size-10 items-center justify-center rounded-lg text-primary transition-colors hover:bg-primary-soft"
          >
            <Search className="size-5" />
          </button>
          {user ? (
            <UserMenu
              name={user.name}
              roleLabel={user.roleLabel}
              onLogout={onLogout}
            />
          ) : (
            <Button variant="soft" size="sm" onClick={onLogin}>
              Войти
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
