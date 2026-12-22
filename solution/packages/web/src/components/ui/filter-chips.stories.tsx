import type { Meta, StoryObj } from "@storybook/react-vite";
import { FilterChips } from "./filter-chips";

const meta: Meta<typeof FilterChips> = {
  title: "UI/FilterChips",
  component: FilterChips,
};

export default meta;
type Story = StoryObj<typeof FilterChips>;

const statusOptions = [
  { value: "all", label: "Все" },
  { value: "sent", label: "Новые" },
  { value: "under_review", label: "На рассмотрении" },
  { value: "registered", label: "Поставлены" },
  { value: "rejected", label: "Отказы" },
];

export const AllSelected: Story = {
  args: { options: statusOptions, value: "all", onChange: () => {} },
};

export const OneSelected: Story = {
  args: { options: statusOptions, value: "under_review", onChange: () => {} },
};
