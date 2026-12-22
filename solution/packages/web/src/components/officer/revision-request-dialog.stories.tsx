import type { Meta, StoryObj } from "@storybook/react-vite";
import { RevisionRequestDialog } from "./revision-request-dialog";

const meta: Meta<typeof RevisionRequestDialog> = {
  title: "Officer/RevisionRequestDialog",
  component: RevisionRequestDialog,
};

export default meta;
type Story = StoryObj<typeof RevisionRequestDialog>;

export const Open: Story = {
  args: {
    comment: "",
    onCommentChange: () => {},
    open: true,
    onClose: () => {},
    onConfirm: () => {},
  },
};

export const Filled: Story = {
  args: {
    comment:
      "Не читается разворот паспорта — приложите более качественный скан.",
    onCommentChange: () => {},
    open: true,
    onClose: () => {},
    onConfirm: () => {},
  },
};
