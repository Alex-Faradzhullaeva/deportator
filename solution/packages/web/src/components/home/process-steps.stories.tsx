import type { Meta, StoryObj } from "@storybook/react-vite";
import { ProcessSteps } from "./process-steps";

const meta: Meta<typeof ProcessSteps> = {
  title: "Home/ProcessSteps",
  component: ProcessSteps,
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;
type Story = StoryObj<typeof ProcessSteps>;

export const Default: Story = {
  args: {
    title: "Порядок оказания услуги",
    steps: [
      {
        title: "Подайте уведомление",
        description: "Заполните форму о прибытии и приложите копии документов.",
      },
      {
        title: "Дождитесь проверки",
        description: "Заявление рассмотрит госслужащий миграционной службы.",
      },
      {
        title: "Получите документ",
        description: "Скачайте документ о постановке на учёт прямо на портале.",
      },
    ],
  },
};
