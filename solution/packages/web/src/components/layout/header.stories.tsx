import type { Meta, StoryObj } from "@storybook/react-vite";
import { Header } from "./header";

const meta: Meta<typeof Header> = {
  title: "Layout/Header",
  component: Header,
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;
type Story = StoryObj<typeof Header>;

export const Guest: Story = {};

export const Authorized: Story = {
  args: {
    user: { name: "Смирнова Анна" },
  },
};

export const Officer: Story = {
  args: {
    user: { name: "Петров Пётр", roleLabel: "Госслужащий" },
  },
};
