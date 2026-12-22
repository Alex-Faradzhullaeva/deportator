import type { Meta, StoryObj } from "@storybook/react-vite";
import { DocumentsStepForm } from "./documents-step-form";

const meta: Meta<typeof DocumentsStepForm> = {
  title: "Forms/DocumentsStepForm",
  component: DocumentsStepForm,
};

export default meta;
type Story = StoryObj<typeof DocumentsStepForm>;

const docTypes = [
  { value: "passport", label: "Паспорт" },
  { value: "migration_card", label: "Миграционная карта" },
  { value: "other", label: "Иной документ" },
];

const summaryItems = [
  { label: "Фамилия", value: "Смирнов" },
  { label: "Имя", value: "Иван" },
  { label: "Гражданство", value: "Беларусь" },
  { label: "Категория", value: "Общий случай" },
  { label: "Дата въезда", value: "1 декабря 2026" },
  { label: "Дата прибытия", value: "5 декабря 2026" },
  {
    label: "Адрес помещения",
    value: "г. Екатеринбург, ул. Ленина, д. 51, кв. 12",
  },
];

export const Ready: Story = {
  args: {
    deadline: { deadlineDate: "2027-03-01", days: 90, base: "entry_date" },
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
    docTypes,
    summaryItems,
    onDocTypeChange: () => {},
    onRemove: () => {},
    onBack: () => {},
    onSubmit: () => {},
  },
};

export const NoFiles: Story = {
  args: {
    ...Ready.args,
    files: [],
  },
};
