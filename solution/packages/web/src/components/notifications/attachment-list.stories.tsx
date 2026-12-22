import type { Meta, StoryObj } from "@storybook/react-vite";
import { AttachmentList } from "./attachment-list";

const meta: Meta<typeof AttachmentList> = {
  title: "Notifications/AttachmentList",
  component: AttachmentList,
};

export default meta;
type Story = StoryObj<typeof AttachmentList>;

export const TwoDocuments: Story = {
  args: {
    items: [
      { id: 7, name: "Паспорт", uploadedAt: "2026-12-20" },
      { id: 8, name: "Миграционная карта", uploadedAt: "2026-12-20" },
    ],
    onDownload: () => {},
  },
};

export const Empty: Story = {
  args: {
    items: [],
  },
};
