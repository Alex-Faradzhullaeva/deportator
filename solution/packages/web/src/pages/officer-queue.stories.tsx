import type { Meta, StoryObj } from "@storybook/react-vite";
import { Header } from "@/components/layout/header";
import { FilterChips } from "@/components/ui/filter-chips";
import { QueueCard } from "@/components/officer/queue-card";

const meta: Meta = {
  title: "Pages/OfficerQueue",
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;
type Story = StoryObj;

const headerProps = {
  audienceLabel: "Сотрудникам",
  navigation: [{ label: "Очередь заявлений", href: "#" }],
  user: { name: "Петров Пётр", roleLabel: "Госслужащий" },
};

const statusOptions = [
  { value: "all", label: "Все" },
  { value: "sent", label: "Новые" },
  { value: "under_review", label: "На рассмотрении" },
  { value: "registered", label: "Поставлены" },
  { value: "rejected", label: "Отказы" },
];

const notifications = [
  {
    id: 41,
    status: "sent" as const,
    foreignerName: "Смирнов Иван",
    citizenship: "Беларусь",
    ownerName: "Смирнова Анна",
    deadlineDate: "2027-03-01",
    overdue: false,
  },
  {
    id: 38,
    status: "under_review" as const,
    foreignerName: "Юсупов Тимур",
    citizenship: "Узбекистан",
    ownerName: "Гусейнов Марат",
    deadlineDate: "2026-12-05",
    overdue: true,
  },
  {
    id: 35,
    status: "registered" as const,
    foreignerName: "Ковалёва Анна",
    citizenship: "Казахстан",
    ownerName: "Ковалёва Анна",
    deadlineDate: "2026-12-30",
    overdue: false,
  },
  {
    id: 33,
    status: "rejected" as const,
    foreignerName: "Ахмедов Рустам",
    citizenship: "Таджикистан",
    ownerName: "Гусейнов Марат",
    deadlineDate: "2026-12-10",
    overdue: false,
  },
];

function QueuePage({ filterValue }: { filterValue: string }) {
  const visible =
    filterValue === "all"
      ? notifications
      : notifications.filter((n) => n.status === filterValue);
  return (
    <div className="min-h-screen bg-background">
      <Header {...headerProps} />
      <main className="mx-auto flex max-w-3xl flex-col gap-6 px-6 py-8">
        <h1 className="text-2xl font-semibold text-foreground">
          Очередь заявлений
        </h1>
        <FilterChips
          options={statusOptions}
          value={filterValue}
          onChange={() => {}}
        />
        <div className="flex flex-col gap-4">
          {visible.map((notification) => (
            <QueueCard
              key={notification.id}
              {...notification}
              onOpen={() => {}}
            />
          ))}
        </div>
      </main>
    </div>
  );
}

export const All: Story = {
  render: () => <QueuePage filterValue="all" />,
};

export const FilteredUnderReview: Story = {
  render: () => <QueuePage filterValue="under_review" />,
};
