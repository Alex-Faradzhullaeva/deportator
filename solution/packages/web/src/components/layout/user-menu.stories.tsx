import type { Meta, StoryObj } from "@storybook/react-vite";
import { UserMenu } from "./user-menu";

const meta: Meta<typeof UserMenu> = {
  title: "Layout/UserMenu",
  component: UserMenu,
};

export default meta;
type Story = StoryObj<typeof UserMenu>;

export const Closed: Story = {
  args: { name: "Смирнова Анна" },
};

export const Open: Story = {
  args: { name: "Смирнова Анна", defaultOpen: true },
};

export const OfficerOpen: Story = {
  args: {
    name: "Петров Пётр",
    roleLabel: "Госслужащий",
    defaultOpen: true,
  },
};
