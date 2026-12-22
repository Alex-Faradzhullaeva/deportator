import type { Meta, StoryObj } from "@storybook/react-vite";
import { SummaryList } from "./summary-list";

const meta: Meta<typeof SummaryList> = {
  title: "UI/SummaryList",
  component: SummaryList,
};

export default meta;
type Story = StoryObj<typeof SummaryList>;

export const Default: Story = {
  args: {
    items: [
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
    ],
  },
};
