import type { Meta, StoryObj } from "@storybook/react-vite";
import { RadioCards } from "./radio-cards";

const meta: Meta<typeof RadioCards> = {
  title: "UI/RadioCards",
  component: RadioCards,
};

export default meta;
type Story = StoryObj<typeof RadioCards>;

const categoryOptions = [
  {
    value: "regular",
    title: "Общий случай",
    description: "Стандартные сроки постановки на учёт.",
  },
  {
    value: "hqs",
    title: "ВКС",
    description:
      "Высококвалифицированный специалист: сроки постановки на учёт больше.",
  },
  {
    value: "settler",
    title: "Переселенец",
    description: "Для прибывающих на постоянное место жительства.",
  },
];

export const FirstSelected: Story = {
  args: {
    name: "category",
    value: "regular",
    onChange: () => {},
    options: categoryOptions,
  },
};

export const SecondSelected: Story = {
  args: {
    ...FirstSelected.args,
    value: "hqs",
  },
};
