import type { Meta, StoryObj } from "@storybook/react-vite";
import { ScrollText } from "lucide-react";
import { Header } from "@/components/layout/header";
import { ServiceCard } from "@/components/services/service-card";

const meta: Meta = {
  title: "Pages/Services",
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
        <h1 className="text-2xl font-semibold text-foreground">Услуги</h1>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <ServiceCard
            icon={<ScrollText className="size-6" />}
            title="Постановка на миграционный учёт"
            description="Уведомление о прибытии иностранного гражданина в место пребывания."
            actionLabel="Подать уведомление"
            href="#"
          />
        </div>
      </main>
    </div>
  ),
};
