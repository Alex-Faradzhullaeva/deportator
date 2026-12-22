import type { Meta, StoryObj } from "@storybook/react-vite";
import { RejectDialog } from "./reject-dialog";

const meta: Meta<typeof RejectDialog> = {
  title: "Officer/RejectDialog",
  component: RejectDialog,
};

export default meta;
type Story = StoryObj<typeof RejectDialog>;

export const Open: Story = {
  args: {
    reason: "",
    onReasonChange: () => {},
    open: true,
    onClose: () => {},
    onConfirm: () => {},
  },
};
