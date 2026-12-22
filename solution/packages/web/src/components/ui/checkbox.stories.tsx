import type { Meta, StoryObj } from "@storybook/react-vite";
import { Checkbox } from "./checkbox";

const meta: Meta<typeof Checkbox> = {
  title: "UI/Checkbox",
  component: Checkbox,
};

export default meta;
type Story = StoryObj<typeof Checkbox>;

export const Unchecked: Story = {
  args: {
    checked: false,
    onChange: () => {},
    label: "Иностранец стоял на миграционном учёте ранее",
  },
};

export const Checked: Story = {
  args: {
    ...Unchecked.args,
    checked: true,
  },
};

export const WithDescription: Story = {
  args: {
    checked: true,
    onChange: () => {},
    label: "Иностранец меняет место пребывания",
    description:
      "Срок постановки на учёт будет считаться со дня вселения в новое помещение.",
  },
};
