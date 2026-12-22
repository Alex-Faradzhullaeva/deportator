import type { Meta, StoryObj } from "@storybook/react-vite";
import { Hint } from "./hint";

const meta: Meta<typeof Hint> = {
  title: "UI/Hint",
  component: Hint,
};

export default meta;
type Story = StoryObj<typeof Hint>;

export const Closed: Story = {
  args: {
    text: "Считается со дня въезда, а при смене места пребывания — со дня вселения в новое помещение.",
  },
};

export const Open: Story = {
  args: {
    ...Closed.args,
    defaultOpen: true,
  },
};
