import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./button";

const meta: Meta<typeof Button> = {
  title: "UI/Button",
  component: Button,
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: { children: "Войти" },
};

export const Outline: Story = {
  args: { variant: "outline", children: "QR-код" },
};

export const Soft: Story = {
  args: { variant: "soft", size: "sm", children: "Войти" },
};

export const Link: Story = {
  args: { variant: "link", children: "Восстановить" },
};

export const Disabled: Story = {
  args: { children: "Отправить", disabled: true },
};

export const All: Story = {
  render: () => (
    <div className="w-96 rounded-2xl bg-white p-8 shadow-sm">
      <div className="flex flex-col gap-4">
        <Button>Войти</Button>
        <Button variant="outline">QR-код</Button>
        <Button variant="link">Восстановить</Button>
        <Button disabled>Отправить</Button>
      </div>
    </div>
  ),
};
