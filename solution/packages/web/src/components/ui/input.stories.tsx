import type { Meta, StoryObj } from "@storybook/react-vite";
import { Input } from "./input";
import { Button } from "./button";

const meta: Meta<typeof Input> = {
  title: "UI/Input",
  component: Input,
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Empty: Story = {
  args: { placeholder: "Номер телефона" },
};

export const Filled: Story = {
  args: { defaultValue: "+7 999 000 00 02" },
};

export const Invalid: Story = {
  args: { defaultValue: "79123", "aria-invalid": true },
};

export const Disabled: Story = {
  args: { defaultValue: "+7 999 000 00 02", disabled: true },
};

export const LoginComposition: Story = {
  render: () => (
    <form className="w-96 rounded-2xl bg-white p-8 shadow-sm">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <label htmlFor="phone" className="text-sm text-foreground">
            Мобильный телефон
          </label>
          <Input id="phone" placeholder="+7 ___ ___ __ __" inputMode="tel" />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="password" className="text-sm text-foreground">
            Пароль
          </label>
          <Input id="password" type="password" />
          <Button variant="link" size="sm" className="self-start px-0">
            Восстановить
          </Button>
        </div>
        <Button>Войти</Button>
      </div>
    </form>
  ),
};

export const ErrorComposition: Story = {
  render: () => (
    <div className="w-96 rounded-2xl bg-white p-8 shadow-sm">
      <div className="flex flex-col gap-2">
        <label htmlFor="code" className="text-sm text-foreground">
          Код из СМС
        </label>
        <Input
          id="code"
          defaultValue="79123"
          aria-invalid
          aria-describedby="code-error"
        />
        <p id="code-error" className="text-sm text-danger">
          Код должен содержать 6 цифр
        </p>
      </div>
    </div>
  ),
};
