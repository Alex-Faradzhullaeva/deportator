import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { Header } from "@/components/layout/header";
import { DeadlineChips } from "@/components/home/deadline-chips";
import { Hero } from "@/components/home/hero";
import { ProcessSteps } from "@/components/home/process-steps";
import { api } from "@/lib/api";
import { clearSession, getSession } from "@/lib/auth";

interface ReferenceDeadlines {
  deadlines: Array<{ country: string; days: number }>;
  movesFromArrival: string[];
}

export function HomePage() {
  const navigate = useNavigate();
  const session = getSession();
  const isOwner = session?.user.role === "owner";

  const deadlines = useQuery({
    queryKey: ["reference-deadlines"],
    queryFn: () => api<ReferenceDeadlines>("/reference/deadlines"),
  });

  const movesFromArrival = deadlines.data?.movesFromArrival ?? [];
  const hint =
    movesFromArrival.length > 0
      ? `Считается со дня въезда в страну. При смене места пребывания в ${movesFromArrival.join(", ")} срок считается со дня вселения в новое помещение.`
      : "Считается со дня въезда в страну.";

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
        <Hero
          title={
            isOwner
              ? `Здравствуйте, ${session?.user.firstName}!`
              : "Постановка на миграционный учёт"
          }
          description={
            isOwner
              ? "Подайте уведомление о прибытии или проверьте статус поданного заявления."
              : "Подайте уведомление о прибытии иностранного гражданина и следите за статусом онлайн. Документ о постановке на учёт доступен прямо на портале."
          }
          actionLabel="Подать уведомление"
          onAction={() =>
            void navigate({ to: isOwner ? "/notifications/new" : "/login" })
          }
          secondary={
            isOwner
              ? {
                  label: "Мои заявления",
                  onClick: () => void navigate({ to: "/notifications" }),
                }
              : { label: "Как это работает", href: "#how-it-works" }
          }
        />
        <div id="how-it-works">
          <ProcessSteps
            title="Порядок оказания услуги"
            steps={[
              {
                title: "Подайте уведомление",
                description:
                  "Заполните форму о прибытии и приложите копии документов.",
              },
              {
                title: "Дождитесь проверки",
                description:
                  "Заявление рассмотрит госслужащий миграционной службы.",
              },
              {
                title: "Получите документ",
                description:
                  "Скачайте документ о постановке на учёт прямо на портале.",
              },
            ]}
          />
        </div>
        <DeadlineChips
          title="Срок подачи уведомления"
          hint={hint}
          chips={deadlines.data?.deadlines ?? []}
        />
      </main>
    </div>
  );
}
