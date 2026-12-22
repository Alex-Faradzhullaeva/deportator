import { useNavigate } from "@tanstack/react-router";
import { ScrollText } from "lucide-react";
import { Header } from "@/components/layout/header";
import { ServiceCard } from "@/components/services/service-card";
import { clearSession, getSession } from "@/lib/auth";

export function ServicesPage() {
  const navigate = useNavigate();
  const session = getSession();
  const isOwner = session?.user.role === "owner";

  return (
    <div className="min-h-screen bg-background">
      <Header
        user={
          session
            ? {
                name: `${session.user.lastName} ${session.user.firstName}`.trim(),
              }
            : undefined
        }
        onLogin={() => void navigate({ to: "/login" })}
        onLogout={() => {
          clearSession();
          void navigate({ to: "/login" });
        }}
      />
      <main className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-8">
        <h1 className="text-2xl font-semibold text-foreground">Услуги</h1>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <ServiceCard
            icon={<ScrollText className="size-6" />}
            title="Постановка на миграционный учёт"
            description="Уведомление о прибытии иностранного гражданина в место пребывания."
            actionLabel="Подать уведомление"
            href="#"
            onClick={() =>
              void navigate({ to: isOwner ? "/notifications/new" : "/login" })
            }
          />
        </div>
      </main>
    </div>
  );
}
