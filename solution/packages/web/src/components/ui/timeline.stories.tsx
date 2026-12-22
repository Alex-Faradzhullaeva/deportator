import type { Meta, StoryObj } from "@storybook/react-vite";
import { Timeline } from "./timeline";

const meta: Meta<typeof Timeline> = {
  title: "UI/Timeline",
  component: Timeline,
};

export default meta;
type Story = StoryObj<typeof Timeline>;

export const UnderReview: Story = {
  args: {
    steps: [
      { label: "Уведомление подано", description: "20.12.2026", state: "done" },
      {
        label: "На рассмотрении",
        description: "Госслужащий проверяет документы",
        state: "current",
      },
      { label: "Постановка на учёт", state: "pending" },
    ],
  },
};

export const Completed: Story = {
  args: {
    steps: [
      { label: "Уведомление подано", description: "20.12.2026", state: "done" },
      { label: "На рассмотрении", description: "22.12.2026", state: "done" },
      { label: "Постановка на учёт", description: "22.12.2026", state: "done" },
    ],
  },
};

export const Draft: Story = {
  args: {
    steps: [
      { label: "Уведомление подано", state: "current" },
      { label: "На рассмотрении", state: "pending" },
      { label: "Постановка на учёт", state: "pending" },
    ],
  },
};

export const Rejected: Story = {
  args: {
    steps: [
      { label: "Уведомление подано", description: "20.12.2026", state: "done" },
      { label: "На рассмотрении", description: "22.12.2026", state: "done" },
      { label: "Постановка на учёт", state: "rejected" },
    ],
  },
};
