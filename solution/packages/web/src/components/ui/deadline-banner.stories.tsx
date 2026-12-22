import type { Meta, StoryObj } from "@storybook/react-vite";
import { DeadlineBanner } from "./deadline-banner";

const meta: Meta<typeof DeadlineBanner> = {
  title: "UI/DeadlineBanner",
  component: DeadlineBanner,
};

export default meta;
type Story = StoryObj<typeof DeadlineBanner>;

export const FromEntryDate: Story = {
  args: { deadlineDate: "2027-03-01", days: 90, base: "entry_date" },
};

export const FromArrivalDate: Story = {
  args: { deadlineDate: "2027-01-04", days: 30, base: "arrival_date" },
};
