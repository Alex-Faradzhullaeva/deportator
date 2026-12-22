import type { Meta, StoryObj } from "@storybook/react-vite";
import { QueueCard } from "./queue-card";

const meta: Meta<typeof QueueCard> = {
  title: "Officer/QueueCard",
  component: QueueCard,
};

export default meta;
type Story = StoryObj<typeof QueueCard>;

export const UnderReview: Story = {
  args: {
    id: 41,
    status: "under_review",
    foreignerName: "Смирнов Иван",
    citizenship: "Беларусь",
    ownerName: "Смирнова Анна",
    deadlineDate: "2027-03-01",
    overdue: false,
    onOpen: () => {},
  },
};

export const Overdue: Story = {
  args: {
    id: 38,
    status: "under_review",
    foreignerName: "Юсупов Тимур",
    citizenship: "Узбекистан",
    ownerName: "Гусейнов Марат",
    deadlineDate: "2026-12-05",
    overdue: true,
    onOpen: () => {},
  },
};

export const Registered: Story = {
  args: {
    id: 35,
    status: "registered",
    foreignerName: "Ковалёва Анна",
    citizenship: "Казахстан",
    ownerName: "Ковалёва Анна",
    deadlineDate: "2026-12-30",
    overdue: false,
    onOpen: () => {},
  },
};
