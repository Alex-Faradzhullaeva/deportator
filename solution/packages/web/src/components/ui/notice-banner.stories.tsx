import type { Meta, StoryObj } from "@storybook/react-vite";
import { NoticeBanner } from "./notice-banner";

const meta: Meta<typeof NoticeBanner> = {
  title: "UI/NoticeBanner",
  component: NoticeBanner,
};

export default meta;
type Story = StoryObj<typeof NoticeBanner>;

export const Warning: Story = {
  args: {
    tone: "warning",
    title: "Заявление возвращено на доработку",
    description:
      "Не читается разворот паспорта. Приложите более качественный скан.",
  },
};

export const Danger: Story = {
  args: {
    tone: "danger",
    title: "В постановке на учёт отказано",
    description:
      "Документы не подтверждают право пользования жилым помещением.",
  },
};

export const LongComment: Story = {
  args: {
    tone: "warning",
    title: "Заявление возвращено на доработку",
    description:
      "Не читается разворот паспорта: страница с фотографией размыта, а листок с регистрацией обрезан по краям. Приложите заново полный скан паспорта (все страницы с отметками) и миграционной карты, размеры файлов — до 10 МБ каждый. Также проверьте, что дата вселения не раньше даты въезда, и укажите номер квартиры в адресе помещения.",
  },
};
