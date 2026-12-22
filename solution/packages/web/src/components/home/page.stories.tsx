import type { Meta, StoryObj } from "@storybook/react-vite";
import { Header } from "@/components/layout/header";
import { StatusBadge } from "@/components/ui/status-badge";
import { DeadlineChips } from "./deadline-chips";
import { Hero } from "./hero";
import { ProcessSteps } from "./process-steps";

const meta: Meta = {
  title: "Home/Page",
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;
type Story = StoryObj;

export const Guest: Story = {
  render: () => (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-8">
        <Hero
          title="Постановка на миграционный учёт"
          description="Подайте уведомление о прибытии иностранного гражданина и следите за статусом онлайн. Документ о постановке на учёт доступен прямо на портале."
          actionLabel="Подать уведомление"
          secondary={{ label: "Как это работает", href: "#how-it-works" }}
        />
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
        <DeadlineChips
          title="Срок подачи уведомления"
          hint="Считается со дня въезда, а при смене места пребывания — со дня вселения в новое помещение."
          chips={[
            { country: "Беларусь", days: 90 },
            { country: "Украина", days: 90 },
            { country: "Казахстан", days: 30 },
            { country: "Киргизия", days: 30 },
            { country: "Армения", days: 30 },
            { country: "Таджикистан", days: 15 },
            { country: "Узбекистан", days: 15 },
          ]}
        />
      </main>
    </div>
  ),
};

export const Authorized: Story = {
  render: () => (
    <div className="min-h-screen bg-background">
      <Header user={{ name: "Смирнова Анна" }} />
      <main className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-8">
        <Hero
          title="Здравствуйте, Анна!"
          description="Подайте уведомление о прибытии или проверьте статус поданного заявления."
          actionLabel="Подать уведомление"
          aside={
            <div className="w-full rounded-xl border border-neutral-soft p-5">
              <StatusBadge status="under_review" />
              <p className="mt-3 text-sm text-muted-foreground">
                Уведомление о прибытии от 20.12.2026
              </p>
              <a
                href="#"
                className="mt-3 inline-block text-sm font-medium text-primary transition-colors hover:text-primary-dark"
              >
                Подробнее
              </a>
            </div>
          }
        />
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
        <DeadlineChips
          title="Срок подачи уведомления"
          hint="Считается со дня въезда, а при смене места пребывания — со дня вселения в новое помещение."
          chips={[
            { country: "Беларусь", days: 90 },
            { country: "Украина", days: 90 },
            { country: "Казахстан", days: 30 },
            { country: "Киргизия", days: 30 },
            { country: "Армения", days: 30 },
            { country: "Таджикистан", days: 15 },
            { country: "Узбекистан", days: 15 },
          ]}
        />
      </main>
    </div>
  ),
};
