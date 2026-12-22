import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./button";
import { Field } from "./field";
import { Input } from "./input";

const meta: Meta<typeof Field> = {
  title: "UI/Field",
  component: Field,
};

export default meta;
type Story = StoryObj<typeof Field>;

export const Default: Story = {
  render: () => (
    <Field label="Мобильный телефон" className="w-96">
      <Input placeholder="+7 ___ ___ __ __" inputMode="tel" />
    </Field>
  ),
};

export const WithHint: Story = {
  render: () => (
    <Field
      label="Код из СМС"
      hint="Отправим на указанный номер телефона"
      className="w-96"
    >
      <Input inputMode="numeric" maxLength={6} />
    </Field>
  ),
};

export const WithError: Story = {
  render: () => (
    <Field
      label="Код из СМС"
      error="Код должен содержать 6 цифр"
      className="w-96"
    >
      <Input defaultValue="79123" inputMode="numeric" maxLength={6} />
    </Field>
  ),
};

export const PhoneForm: Story = {
  render: () => (
    <form className="w-96 rounded-2xl bg-white p-8 shadow-sm">
      <div className="flex flex-col gap-6">
        <Field label="Мобильный телефон">
          <Input placeholder="+7 ___ ___ __ __" inputMode="tel" />
        </Field>
        <Field label="Код из СМС" error="Неверный код, попробуйте ещё раз">
          <Input defaultValue="79123" inputMode="numeric" maxLength={6} />
        </Field>
        <Button>Продолжить</Button>
      </div>
    </form>
  ),
};
