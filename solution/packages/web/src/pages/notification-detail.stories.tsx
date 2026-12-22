import type { Meta, StoryObj } from "@storybook/react-vite";
import { ChevronLeft } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { NoticeBanner } from "@/components/ui/notice-banner";
import { StatusBadge, type PortalStatus } from "@/components/ui/status-badge";
import { SummaryList, type SummaryItem } from "@/components/ui/summary-list";
import { Timeline, type TimelineStep } from "@/components/ui/timeline";
import {
  AttachmentList,
  type AttachmentItem,
} from "@/components/notifications/attachment-list";

const meta: Meta = {
  title: "Pages/NotificationDetail",
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;
type Story = StoryObj;

const summaryItems: SummaryItem[] = [
  { label: "Фамилия", value: "Смирнов" },
  { label: "Имя", value: "Иван" },
  { label: "Дата рождения", value: "12 апреля 1990 г." },
  { label: "Гражданство", value: "Беларусь" },
  { label: "Категория", value: "Общий случай" },
  { label: "Стоял на учёте ранее", value: "Да" },
  { label: "Меняет место пребывания", value: "Да" },
  {
    label: "Адрес помещения",
    value: "г. Екатеринбург, ул. Ленина, д. 51, кв. 12",
  },
  { label: "Дата въезда", value: "1 декабря 2026 г." },
  { label: "Дата вселения", value: "5 декабря 2026 г." },
];

const attachments: AttachmentItem[] = [
  { id: 7, name: "Паспорт", uploadedAt: "2026-12-20" },
  { id: 8, name: "Миграционная карта", uploadedAt: "2026-12-20" },
];

const submittedAt = "20 декабря 2026 г.";

const timelineUnderReview: TimelineStep[] = [
  { label: "Подано", description: submittedAt, state: "done" },
  {
    label: "На рассмотрении",
    description: "21 декабря 2026 г.",
    state: "current",
  },
  { label: "Постановка на учёт", state: "pending" },
];

const timelineUnderRevision: TimelineStep[] = [
  { label: "Подано", description: submittedAt, state: "done" },
  {
    label: "На рассмотрении",
    description: "21 декабря 2026 г.",
    state: "done",
  },
  {
    label: "Возвращено на доработку",
    description: "23 декабря 2026 г.",
    state: "current",
  },
  { label: "Постановка на учёт", state: "pending" },
];

const timelineRegistered: TimelineStep[] = [
  { label: "Подано", description: submittedAt, state: "done" },
  {
    label: "На рассмотрении",
    description: "21 декабря 2026 г.",
    state: "done",
  },
  {
    label: "Постановка на учёт",
    description: "23 декабря 2026 г.",
    state: "done",
  },
];

const timelineRejected: TimelineStep[] = [
  { label: "Подано", description: submittedAt, state: "done" },
  {
    label: "На рассмотрении",
    description: "21 декабря 2026 г.",
    state: "done",
  },
  { label: "Отказ в постановке на учёт", state: "rejected" },
];

function DetailShell({
  id,
  status,
  banner,
  timeline,
  documentBlock,
  children,
}: {
  id: number;
  status: PortalStatus;
  banner?: React.ReactNode;
  timeline: TimelineStep[];
  documentBlock?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      <Header user={{ name: "Смирнова Анна" }} />
      <main className="mx-auto flex max-w-3xl flex-col gap-6 px-6 py-8">
        <a
          href="#"
          className="flex items-center gap-1 text-sm text-primary transition-colors hover:text-primary-dark"
        >
          <ChevronLeft className="size-4" />К списку заявлений
        </a>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-2xl font-semibold text-foreground">
            Уведомление № {id}
          </h1>
          <StatusBadge status={status} />
        </div>
        {banner}
        <div className="flex flex-col gap-4 rounded-2xl bg-white p-8 shadow-sm">
          <h2 className="text-lg font-semibold text-foreground">
            Статус заявления
          </h2>
          <Timeline steps={timeline} />
          {children}
        </div>
        {documentBlock}
        <div className="flex flex-col gap-4 rounded-2xl bg-white p-8 shadow-sm">
          <h2 className="text-lg font-semibold text-foreground">
            Данные заявления
          </h2>
          <SummaryList items={summaryItems} />
        </div>
        <div className="flex flex-col gap-4 rounded-2xl bg-white p-8 shadow-sm">
          <h2 className="text-lg font-semibold text-foreground">Документы</h2>
          <AttachmentList items={attachments} onDownload={() => {}} />
        </div>
      </main>
    </div>
  );
}

export const UnderReview: Story = {
  render: () => (
    <DetailShell id={41} status="under_review" timeline={timelineUnderReview}>
      <p className="text-sm text-muted-foreground">
        Заявление находится в очереди на рассмотрение. Когда госслужащий возьмёт
        его в работу, статус обновится.
      </p>
    </DetailShell>
  ),
};

export const UnderRevision: Story = {
  render: () => (
    <DetailShell
      id={38}
      status="under_revision"
      timeline={timelineUnderRevision}
      banner={
        <NoticeBanner
          tone="warning"
          title="Госслужащий вернул заявление на доработку"
          description="Не читается разворот паспорта. Приложите более качественный скан."
        />
      }
    >
      <div className="flex justify-end">
        <Button onClick={() => {}}>Доработать заявление</Button>
      </div>
    </DetailShell>
  ),
};

export const Registered: Story = {
  render: () => (
    <DetailShell
      id={35}
      status="registered"
      timeline={timelineRegistered}
      documentBlock={
        <div className="flex flex-col gap-4 rounded-2xl bg-white p-8 shadow-sm">
          <h2 className="text-lg font-semibold text-foreground">
            Документ о постановке на учёт
          </h2>
          <AttachmentList
            items={[
              {
                id: 99,
                name: "registration_certificate_35.pdf",
                uploadedAt: "2026-12-23",
              },
            ]}
            onDownload={() => {}}
          />
        </div>
      }
    />
  ),
};

export const Rejected: Story = {
  render: () => (
    <DetailShell
      id={33}
      status="rejected"
      timeline={timelineRejected}
      banner={
        <NoticeBanner
          tone="danger"
          title="В постановке на учёт отказано"
          description="Документы не подтверждают право пользования жилым помещением."
        />
      }
    />
  ),
};
