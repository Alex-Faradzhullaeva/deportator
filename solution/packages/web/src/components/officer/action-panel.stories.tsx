import type { Meta, StoryObj } from "@storybook/react-vite";
import { ActionPanel } from "./action-panel";

const meta: Meta<typeof ActionPanel> = {
  title: "Officer/ActionPanel",
  component: ActionPanel,
};

export default meta;
type Story = StoryObj<typeof ActionPanel>;

export const New: Story = {
  args: {
    status: "sent",
    onReview: () => {},
  },
};

export const UnderReview: Story = {
  args: {
    status: "under_review",
    onRevision: () => {},
    onReject: () => {},
    onApprove: () => {},
  },
};
