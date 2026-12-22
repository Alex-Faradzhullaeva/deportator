import type { Meta, StoryObj } from "@storybook/react-vite";
import { Field } from "./field";
import { Select } from "./select";

const meta: Meta<typeof Select> = {
  title: "UI/Select",
  component: Select,
};

export default meta;
type Story = StoryObj<typeof Select>;

const regionNames = new Intl.DisplayNames("ru", { type: "region" });
const citizenshipOptions = ["AM", "BY", "KG", "KZ", "TJ", "UA", "UZ"]
  .map((code) => ({
    value: code,
    label: regionNames.of(code) ?? code,
  }))
  .sort((a, b) => a.label.localeCompare(b.label, "ru"));

export const Empty: Story = {
  args: {
    value: "",
    placeholder: "Выберите страну",
    options: citizenshipOptions,
    onChange: () => {},
  },
};

export const Selected: Story = {
  args: {
    ...Empty.args,
    value: "BY",
  },
};

export const InField: Story = {
  args: {
    ...Selected.args,
  },
  render: (args) => (
    <Field
      label="Гражданство"
      hint="Страна, паспортом которой владеет иностранец"
    >
      <Select {...args} />
    </Field>
  ),
};
