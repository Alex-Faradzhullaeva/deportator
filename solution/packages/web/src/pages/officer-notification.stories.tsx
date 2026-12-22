import type { Meta, StoryObj } from "@storybook/react-vite";
import { ChevronLeft } from "lucide-react";
import { Header } from "@/components/layout/header";
import { StatusBadge, type PortalStatus } from "@/components/ui/status-badge";
import { SummaryList, type SummaryItem } from "@/components/ui/summary-list";
import { Timeline, type TimelineStep } from "@/components/ui/timeline";
import { ActionPanel } from "@/components/officer/action-panel";
import {
  AttachmentList,
  type AttachmentItem,
} from "@/components/notifications/attachment-list";
import {
  ReviewHistory,
  type ReviewHistoryItem,
} from "@/components/officer/review-history";

const meta: Meta = {
  title: "Pages/OfficerNotification",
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
  { label: "Собственник помещения", value: "Смирнова Анна" },
  {
    label: "Адрес помещения",
    value: "г. Екатеринбург, ул. Ленина, д. 51, кв. 12",
  },
  { label: "Дата въезда", value: "1 декабря 2026 г." },
  { label: "Дата вселения", value: "5 декабря 2026 г." },
  { label: "Срок подачи", value: "1 марта 2027 г." },
];

const attachments: AttachmentItem[] = [
  { id: 7, name: "Паспорт", uploadedAt: "2026-12-20" },
  { id: 8, name: "Миграционная карта", uploadedAt: "2026-12-20" },
];

const timeline: TimelineStep[] = [
  { label: "Подано", description: "20 декабря 2026 г.", state: "done" },
  {
    label: "На рассмотрении",
    description: "21 декабря 2026 г.",
    state: "current",
  },
  { label: "Постановка на учёт", state: "pending" },
];

const history: ReviewHistoryItem[] = [
  { date: "2026-12-20", statusLabel: "Подано" },
  { date: "2026-12-21", statusLabel: "Взято на рассмотрение" },
];

const timelineRegistered: TimelineStep[] = [
  { label: "Подано", description: "20 декабря 2026 г.", state: "done" },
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

const historyRegistered: ReviewHistoryItem[] = [
  { date: "2026-12-20", statusLabel: "Подано" },
  { date: "2026-12-21", statusLabel: "Взято на рассмотрение" },
  { date: "2026-12-23", statusLabel: "Поставлен на учёт" },
];

const timelineRejected: TimelineStep[] = [
  { label: "Подано", description: "20 декабря 2026 г.", state: "done" },
  {
    label: "На рассмотрении",
    description: "21 декабря 2026 г.",
    state: "done",
  },
  { label: "Отказ в постановке на учёт", state: "rejected" },
];

function OfficerShell({
  id,
  status,
  banner,
  decision,
  timeline,
  history,
}: {
  id: number;
  status: PortalStatus;
  banner?: React.ReactNode;
  decision?: React.ReactNode;
  timeline: TimelineStep[];
  history: ReviewHistoryItem[];
}) {
  return (
    <div className="min-h-screen bg-background">
      <Header
        audienceLabel="Сотрудникам"
        navigation={[{ label: "Очередь заявлений", href: "#" }]}
        user={{ name: "Петров Пётр", roleLabel: "Госслужащий" }}
      />
      <main className="mx-auto flex max-w-3xl flex-col gap-6 px-6 py-8">
        <a
          href="#"
          className="flex items-center gap-1 text-sm text-primary transition-colors hover:text-primary-dark"
        >
          <ChevronLeft className="size-4" />К очереди заявлений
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
        </div>
        {decision}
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
        <div className="flex flex-col gap-4 rounded-2xl bg-white p-8 shadow-sm">
          <h2 className="text-lg font-semibold text-foreground">
            История рассмотрения
          </h2>
          <ReviewHistory items={history} />
        </div>
      </main>
    </div>
  );
}

export const New: Story = {
  render: () => (
    <OfficerShell
      id={41}
      status="sent"
      timeline={timeline}
      history={history}
      decision={<ActionPanel status="sent" onReview={() => {}} />}
    />
  ),
};

export const UnderReview: Story = {
  render: () => (
    <OfficerShell
      id={41}
      status="under_review"
      timeline={timeline}
      history={history}
      decision={
        <ActionPanel
          status="under_review"
          onRevision={() => {}}
          onReject={() => {}}
          onApprove={() => {}}
        />
      }
    />
  ),
};

export const Registered: Story = {
  render: () => (
    <OfficerShell
      id={35}
      status="registered"
      timeline={timelineRegistered}
      history={historyRegistered}
      decision={
        <div className="flex flex-col gap-4 rounded-2xl bg-white p-8 shadow-sm">
          <h2 className="text-lg font-semibold text-foreground">
            Документ о постановке на учёт
          </h2>
          <AttachmentList
            items={[
              {
                id: 99,
                name: "registration_certificate_41.pdf",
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
    <OfficerShell
      id={33}
      status="rejected"
      timeline={timelineRejected}
      history={[
        { date: "2026-12-20", statusLabel: "Подано" },
        { date: "2026-12-21", statusLabel: "Взято на рассмотрение" },
        {
          date: "2026-12-23",
          statusLabel: "Отказ в постановке на учёт",
          comment:
            "Документы не подтверждают право пользования жилым помещением.",
        },
      ]}
      banner={
        <div className="flex flex-col gap-4 rounded-2xl bg-danger-soft p-6">
          <p className="text-sm font-semibold text-danger">
            В постановке на учёт отказано: документы не подтверждают право
            пользования жилым помещением.
          </p>
        </div>
      }
    />
  ),
};
