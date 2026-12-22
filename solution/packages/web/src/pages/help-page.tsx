import { useNavigate } from "@tanstack/react-router";
import { Header } from "@/components/layout/header";
import { HelpTopicCard } from "@/components/help/help-topic-card";
import { clearSession, getSession } from "@/lib/auth";

export function HelpPage() {
  const navigate = useNavigate();
  const session = getSession();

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
        <h1 className="text-2xl font-semibold text-foreground">Помощь</h1>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <HelpTopicCard
            title="Подача уведомления"
            questions={[
              "Кто должен подавать уведомление о прибытии",
              "Какие документы приложить к уведомлению",
              "Как определяется срок подачи уведомления",
            ]}
          />
          <HelpTopicCard
            title="Сроки и категории"
            questions={[
              "Какие сроки действуют для граждан ЕАЭС",
              "Чем отличается срок для ВКС",
              "Что делать при смене места пребывания",
            ]}
          />
          <HelpTopicCard
            title="Рассмотрение и результат"
            questions={[
              "Как отследить статус заявления",
              "Что делать, если заявление вернули на доработку",
              "Как скачать документ о постановке на учёт",
            ]}
          />
        </div>
      </main>
    </div>
  );
}
