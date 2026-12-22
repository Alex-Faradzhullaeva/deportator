import type { Meta, StoryObj } from "@storybook/react-vite";
import { FileList } from "./file-list";

const meta: Meta<typeof FileList> = {
  title: "UI/FileList",
  component: FileList,
};

export default meta;
type Story = StoryObj<typeof FileList>;

const docTypes = [
  { value: "passport", label: "Паспорт" },
  { value: "migration_card", label: "Миграционная карта" },
  { value: "other", label: "Иной документ" },
];

export const Empty: Story = {
  args: { files: [], docTypes },
};

export const TwoFiles: Story = {
  args: {
    docTypes,
    files: [
      {
        id: "f1",
        name: "passport-smirnov.pdf",
        size: 2_100_000,
        docType: "passport",
      },
      {
        id: "f2",
        name: "migration_card_scan.jpg",
        size: 850_000,
        docType: "migration_card",
      },
    ],
    onDocTypeChange: () => {},
    onRemove: () => {},
  },
};
