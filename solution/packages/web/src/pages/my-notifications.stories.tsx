import type { Meta, StoryObj } from "@storybook/react-vite";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { NotificationCard } from "@/components/notifications/notification-card";

const meta: Meta = {
  title: "Pages/MyNotifications",
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;
type Story = StoryObj;

const notifications = [
  {
    id: 41,
    status: "under_review" as const,
    foreignerName: "Смирнов Иван",
    citizenship: "Беларусь",
    entryDate: "2026-12-01",
    deadlineDate: "2027-03-01",
    overdue: false,
    notice: undefined,
  },
  {
    id: 38,
    status: "under_revision" as const,
    foreignerName: "Юсупов Тимур",
    citizenship: "Узбекистан",
    entryDate: "2026-11-20",
    deadlineDate: "2026-12-05",
    overdue: true,
    notice: "Не читается разворот паспорта. Приложите более качественный скан.",
  },
  {
    id: 35,
    status: "registered" as const,
    foreignerName: "Ковалёва Анна",
    citizenship: "Казахстан",
    entryDate: "2026-10-01",
    deadlineDate: "2026-12-30",
    overdue: false,
    notice: undefined,
  },
];

export const WithNotifications: Story = {
  render: () => (
    <div className="min-h-screen bg-background">
      <Header user={{ name: "Смирнова Анна" }} />
      <main className="mx-auto flex max-w-3xl flex-col gap-6 px-6 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-2xl font-semibold text-foreground">
            Мои заявления
          </h1>
          <Button onClick={() => {}}>Подать уведомление</Button>
        </div>
        <div className="flex flex-col gap-4">
          {notifications.map((notification) => (
            <NotificationCard
              key={notification.id}
              {...notification}
              onOpen={() => {}}
            />
          ))}
        </div>
      </main>
    </div>
  ),
};

export const Empty: Story = {
  render: () => (
    <div className="min-h-screen bg-background">
      <Header user={{ name: "Смирнова Анна" }} />
      <main className="mx-auto flex max-w-3xl flex-col gap-6 px-6 py-8">
        <h1 className="text-2xl font-semibold text-foreground">
          Мои заявления
        </h1>
        <div className="flex flex-col items-center gap-3 rounded-2xl bg-white px-6 py-16 text-center shadow-sm">
          <p className="font-semibold text-foreground">
            У вас пока нет заявлений
          </p>
          <p className="max-w-sm text-sm text-muted-foreground">
            Подайте первое уведомление о прибытии иностранного гражданина — это
            можно сделать онлайн.
          </p>
          <Button className="mt-2" onClick={() => {}}>
            Подать уведомление
          </Button>
        </div>
      </main>
    </div>
  ),
};
