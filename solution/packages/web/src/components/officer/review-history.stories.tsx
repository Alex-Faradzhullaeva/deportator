import type { Meta, StoryObj } from "@storybook/react-vite";
import { ReviewHistory } from "./review-history";

const meta: Meta<typeof ReviewHistory> = {
  title: "Officer/ReviewHistory",
  component: ReviewHistory,
};

export default meta;
type Story = StoryObj<typeof ReviewHistory>;

export const WithRevision: Story = {
  args: {
    items: [
      { date: "2026-12-20", statusLabel: "Подано" },
      { date: "2026-12-21", statusLabel: "Взято на рассмотрение" },
      {
        date: "2026-12-23",
        statusLabel: "Возвращено на доработку",
        comment:
          "Не читается разворот паспорта. Приложите более качественный скан.",
      },
      { date: "2026-12-24", statusLabel: "Подано повторно" },
    ],
  },
};
