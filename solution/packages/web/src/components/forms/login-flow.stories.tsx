import type { Meta, StoryObj } from "@storybook/react-vite";
import { CodeStepForm } from "./code-step-form";
import { PhoneStepForm } from "./phone-step-form";
import { Wordmark } from "@/components/ui/wordmark";

const meta: Meta<typeof PhoneStepForm> = {
  title: "Forms/LoginFlow",
  component: PhoneStepForm,
};

export default meta;
type Story = StoryObj<typeof PhoneStepForm>;

function withWordmark(content: React.ReactNode) {
  return (
    <div className="flex flex-col items-center gap-6">
      <Wordmark className="text-3xl" />
      {content}
    </div>
  );
}

export const PhoneRequest: Story = {
  render: () =>
    withWordmark(
      <PhoneStepForm phone="" onPhoneChange={() => {}} onSubmit={() => {}} />,
    ),
};

export const PhoneInvalid: Story = {
  render: () =>
    withWordmark(
      <PhoneStepForm
        phone="12345"
        onPhoneChange={() => {}}
        onSubmit={() => {}}
        error="Введите номер в формате +7 999 123 45 67"
      />,
    ),
};

export const PhonePending: Story = {
  render: () =>
    withWordmark(
      <PhoneStepForm
        phone="+7 999 000 00 02"
        onPhoneChange={() => {}}
        onSubmit={() => {}}
        pending
      />,
    ),
};

export const CodeRequest: Story = {
  render: () =>
    withWordmark(
      <CodeStepForm
        phone="+7 999 000 00 02"
        code=""
        onCodeChange={() => {}}
        onSubmit={() => {}}
        onBack={() => {}}
      />,
    ),
};

export const CodeInvalid: Story = {
  render: () =>
    withWordmark(
      <CodeStepForm
        phone="+7 999 000 00 02"
        code="79123"
        onCodeChange={() => {}}
        onSubmit={() => {}}
        onBack={() => {}}
        error="Неверный код. Проверьте его и попробуйте ещё раз"
      />,
    ),
};

export const CodePending: Story = {
  render: () =>
    withWordmark(
      <CodeStepForm
        phone="+7 999 000 00 02"
        code="123456"
        onCodeChange={() => {}}
        onSubmit={() => {}}
        onBack={() => {}}
        pending
      />,
    ),
};
