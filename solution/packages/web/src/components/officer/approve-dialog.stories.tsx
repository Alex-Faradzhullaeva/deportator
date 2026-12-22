import type { Meta, StoryObj } from "@storybook/react-vite";
import { ApproveDialog } from "./approve-dialog";

const meta: Meta<typeof ApproveDialog> = {
  title: "Officer/ApproveDialog",
  component: ApproveDialog,
};

export default meta;
type Story = StoryObj<typeof ApproveDialog>;

export const Empty: Story = {
  args: {
    open: true,
    onClose: () => {},
    onConfirm: () => {},
  },
};

export const FileChosen: Story = {
  args: {
    open: true,
    onClose: () => {},
    onConfirm: () => {},
    fileName: "registration_certificate_41.pdf",
    onFileClear: () => {},
  },
};
