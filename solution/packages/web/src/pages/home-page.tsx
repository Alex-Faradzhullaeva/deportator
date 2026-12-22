import { useNavigate } from "@tanstack/react-router";
import { Header } from "@/components/layout/header";
import { DeadlineChips } from "@/components/home/deadline-chips";
import { Hero } from "@/components/home/hero";
import { ProcessSteps } from "@/components/home/process-steps";
import { clearSession, getSession } from "@/lib/auth";

const deadlineChips = [
  { country: "Беларусь", days: 90 },
  { country: "Украина", days: 90 },
  { country: "Казахстан", days: 30 },
  { country: "Киргизия", days: 30 },
  { country: "Армения", days: 30 },
  { country: "Таджикистан", days: 15 },
  { country: "Узбекистан", days: 15 },
];

export function HomePage() {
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
          hint="Считается со дня въезда, а при смене места пребывания — со дня вселения в новое помещение."
          chips={deadlineChips}
        />
      </main>
    </div>
  );
}
