import type { Meta, StoryObj } from "@storybook/react-vite";
import { ScrollText } from "lucide-react";
import { ServiceCard } from "./service-card";

const meta: Meta<typeof ServiceCard> = {
  title: "Services/ServiceCard",
  component: ServiceCard,
};

export default meta;
type Story = StoryObj<typeof ServiceCard>;

export const MigrationRegistration: Story = {
  args: {
    icon: <ScrollText className="size-6" />,
    title: "Постановка на миграционный учёт",
    description:
      "Уведомление о прибытии иностранного гражданина в место пребывания.",
    actionLabel: "Подать уведомление",
    href: "#",
  },
};
