import type { Meta, StoryObj } from "@storybook/react-vite";
import { Header } from "@/components/layout/header";
import { HelpTopicCard } from "@/components/help/help-topic-card";

const meta: Meta = {
  title: "Pages/Help",
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <div className="min-h-screen bg-background">
      <Header />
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
  ),
};
