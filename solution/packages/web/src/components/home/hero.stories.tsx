import type { Meta, StoryObj } from "@storybook/react-vite";
import { StatusBadge } from "@/components/ui/status-badge";
import { Hero } from "./hero";

const meta: Meta<typeof Hero> = {
  title: "Home/Hero",
  component: Hero,
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;
type Story = StoryObj<typeof Hero>;

export const Guest: Story = {
  args: {
    title: "Постановка на миграционный учёт",
    description:
      "Подайте уведомление о прибытии иностранного гражданина и следите за статусом онлайн. Документ о постановке на учёт доступен прямо на портале.",
    actionLabel: "Подать уведомление",
    secondary: { label: "Как это работает", href: "#how-it-works" },
  },
};

export const Authorized: Story = {
  args: {
    title: "Здравствуйте, Анна!",
    description:
      "Подайте уведомление о прибытии или проверьте статус поданного заявления.",
    actionLabel: "Подать уведомление",
    aside: (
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
    ),
  },
};
