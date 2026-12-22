import type { Meta, StoryObj } from "@storybook/react-vite";
import { Wordmark } from "./wordmark";

const meta: Meta<typeof Wordmark> = {
  title: "UI/Wordmark",
  component: Wordmark,
};

export default meta;
type Story = StoryObj<typeof Wordmark>;

export const Default: Story = {
  args: { className: "text-2xl" },
};

export const Large: Story = {
  args: { className: "text-4xl" },
};

export const Small: Story = {
  args: { className: "text-lg" },
};
