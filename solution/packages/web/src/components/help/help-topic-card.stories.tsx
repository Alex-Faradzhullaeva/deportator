import type { Meta, StoryObj } from "@storybook/react-vite";
import { HelpTopicCard } from "./help-topic-card";

const meta: Meta<typeof HelpTopicCard> = {
  title: "Help/HelpTopicCard",
  component: HelpTopicCard,
};

export default meta;
type Story = StoryObj<typeof HelpTopicCard>;

export const Submission: Story = {
  args: {
    title: "Подача уведомления",
    questions: [
      "Кто должен подавать уведомление о прибытии",
      "Какие документы приложить к уведомлению",
      "Как определяется срок подачи уведомления",
    ],
  },
};
