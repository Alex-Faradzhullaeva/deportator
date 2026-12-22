import type { Meta, StoryObj } from "@storybook/react-vite";
import { DeadlineChips } from "./deadline-chips";

const meta: Meta<typeof DeadlineChips> = {
  title: "Home/DeadlineChips",
  component: DeadlineChips,
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;
type Story = StoryObj<typeof DeadlineChips>;

export const Default: Story = {
  args: {
    title: "Срок подачи уведомления",
    hint: "Считается со дня въезда, а при смене места пребывания — со дня вселения в новое помещение.",
    chips: [
      { country: "Беларусь", days: 90 },
      { country: "Украина", days: 90 },
      { country: "Казахстан", days: 30 },
      { country: "Киргизия", days: 30 },
      { country: "Армения", days: 30 },
      { country: "Таджикистан", days: 15 },
      { country: "Узбекистан", days: 15 },
    ],
  },
};
