import type { Meta, StoryObj } from "@storybook/react-vite";
import { NotificationCard } from "./notification-card";

const meta: Meta<typeof NotificationCard> = {
  title: "Notifications/NotificationCard",
  component: NotificationCard,
};

export default meta;
type Story = StoryObj<typeof NotificationCard>;

export const UnderReview: Story = {
  args: {
    id: 41,
    status: "under_review",
    foreignerName: "Смирнов Иван",
    citizenship: "Беларусь",
    entryDate: "2026-12-01",
    deadlineDate: "2027-03-01",
    overdue: false,
    onOpen: () => {},
  },
};

export const UnderRevision: Story = {
  args: {
    id: 38,
    status: "under_revision",
    foreignerName: "Юсупов Тимур",
    citizenship: "Узбекистан",
    entryDate: "2026-11-20",
    deadlineDate: "2026-12-05",
    overdue: true,
    notice: "Не читается разворот паспорта. Приложите более качественный скан.",
    onOpen: () => {},
  },
};

export const Registered: Story = {
  args: {
    id: 35,
    status: "registered",
    foreignerName: "Ковалёва Анна",
    citizenship: "Казахстан",
    entryDate: "2026-10-01",
    deadlineDate: "2026-12-30",
    overdue: false,
    onOpen: () => {},
  },
};
