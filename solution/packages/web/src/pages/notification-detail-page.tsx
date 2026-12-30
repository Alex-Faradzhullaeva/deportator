import { useMutation, useQuery } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { ChevronLeft } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { NoticeBanner } from "@/components/ui/notice-banner";
import { StatusBadge } from "@/components/ui/status-badge";
import { SummaryList, type SummaryItem } from "@/components/ui/summary-list";
import {
  Timeline,
  type TimelineStep,
  type TimelineStepState,
} from "@/components/ui/timeline";
import {
  AttachmentList,
  type AttachmentItem,
} from "@/components/notifications/attachment-list";
import { api, downloadFile } from "@/lib/api";
import type { HistoryEntry, NotificationView } from "@/lib/api-types";
import { clearSession, getSession, headerUser } from "@/lib/auth";
import { docTypeLabel, formatDate, regionName } from "@/lib/format";
import { categoryLabel } from "@/lib/notification-form";
import { errorMessage } from "@/lib/errors";

function statusStepLabel(status: string, repeated: boolean): string {
  switch (status) {
    case "sent":
      return repeated ? "Подано повторно" : "Подано";
    case "under_review":
      return "На рассмотрении";
    case "under_revision":
      return "Возвращено на доработку";
    case "registered":
      return "Постановка на учёт";
    case "rejected":
      return "Отказ в постановке на учёт";
    default:
      return "Подано";
  }
}

function buildTimeline(
  status: NotificationView["status"],
  history: HistoryEntry[],
): TimelineStep[] {
  const steps: TimelineStep[] = history.map((entry, index) => {
    const isLast = index === history.length - 1;
    let state: TimelineStepState = "done";
    if (isLast) {
      if (status === "under_review" || status === "under_revision") {
        state = "current";
      } else if (status === "sent") {
        state = "current";
      } else if (status === "rejected") {
        state = "rejected";
      }
    }
    const repeated =
      entry.status === "sent" &&
      history.slice(0, index).some((item) => item.status === "sent");
    return {
      label: statusStepLabel(entry.status, repeated),
      description: formatDate(entry.changedAt.slice(0, 10)),
      state,
    };
  });
  const reviewStarted = history.some(
    (entry) =>
      entry.status === "under_review" || entry.status === "under_revision",
  );
  if (status === "sent" && !reviewStarted) {
    steps.push({ label: "На рассмотрении", state: "pending" });
  }
  if (status !== "registered" && status !== "rejected") {
    steps.push({ label: "Постановка на учёт", state: "pending" });
  }
  return steps;
}

export function NotificationDetailPage({ id }: { id: number }) {
  const navigate = useNavigate();
  const session = getSession();
  const view = useQuery({
    queryKey: ["notification", id],
    queryFn: () => api<NotificationView>(`/notifications/${String(id)}`),
  });
  const history = useQuery({
    queryKey: ["notification-history", id],
    queryFn: () => api<HistoryEntry[]>(`/notifications/${String(id)}/history`),
  });
  const docTypes = useQuery({
    queryKey: ["reference-document-types"],
    queryFn: () =>
      api<{ docTypes: Array<{ value: string; label: string }> }>(
        "/reference/document-types",
      ),
  });

  const downloadDocument = useMutation({
    mutationFn: () =>
      downloadFile(
        `/notifications/${String(id)}/document`,
        "registration-document.pdf",
      ),
  });

  const logout = () => {
    clearSession();
    void navigate({ to: "/login" });
  };

  if (view.isPending) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-sm text-muted-foreground">Загрузка…</p>
      </main>
    );
  }
  if (view.error || !view.data) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-sm text-danger" role="alert">
          {errorMessage(view.error)}
        </p>
      </main>
    );
  }
  const data = view.data;
  const entries = history.data ?? [];

  const summaryItems: SummaryItem[] = [
    { label: "Фамилия", value: data.foreignerLastName },
    { label: "Имя", value: data.foreignerFirstName },
    { label: "Дата рождения", value: formatDate(data.foreignerBirthDate) },
    { label: "Гражданство", value: regionName(data.citizenship) },
    {
      label: "Категория",
      value: categoryLabel(data.category),
    },
    { label: "Стоял на учёте ранее", value: data.wasRegistered ? "Да" : "Нет" },
    {
      label: "Меняет место пребывания",
      value: data.placeChanged ? "Да" : "Нет",
    },
    { label: "Адрес помещения", value: data.propertyAddress },
    { label: "Дата въезда", value: formatDate(data.entryDate) },
    { label: "Дата вселения", value: formatDate(data.arrivalDate) },
    {
      label: "Срок подачи",
      value: data.deadlineDate ? formatDate(data.deadlineDate) : "—",
    },
  ];

  const docTypeList = docTypes.data?.docTypes ?? [];
  const attachments: AttachmentItem[] = (data.attachments ?? []).map(
    (attachment) => ({
      id: attachment.id,
      name: docTypeLabel(attachment.docType, docTypeList),
      uploadedAt: attachment.uploadedAt.slice(0, 10),
    }),
  );

  const revisionEntry = entries.findLast(
    (entry) => entry.status === "under_revision",
  );
  const revisionDescription = [
    revisionEntry?.comment,
    (revisionEntry?.requestedDocTypes?.length ?? 0) > 0
      ? `Дослать документы: ${(revisionEntry?.requestedDocTypes ?? []).map((type) => docTypeLabel(type, docTypeList)).join(", ")}`
      : undefined,
  ]
    .filter(Boolean)
    .join(" ");
  const rejectReason = entries.findLast(
    (entry) => entry.status === "rejected",
  )?.comment;
  const registeredAt = entries.findLast(
    (entry) => entry.status === "registered",
  )?.changedAt;

  const documentBlock =
    data.status === "registered" ? (
      <div className="flex flex-col gap-4 rounded-2xl bg-white p-8 shadow-sm">
        <h2 className="text-lg font-semibold text-foreground">
          Документ о постановке на учёт
        </h2>
        <AttachmentList
          items={[
            {
              id: 0,
              name: "Документ о постановке на учёт",
              uploadedAt: (registeredAt ?? data.sentAt ?? "").slice(0, 10),
            },
          ]}
          onDownload={() => downloadDocument.mutate()}
        />
        {downloadDocument.error && (
          <p className="text-sm text-danger" role="alert">
            {errorMessage(downloadDocument.error)}
          </p>
        )}
      </div>
    ) : undefined;

  return (
    <div className="min-h-screen bg-background">
      {session && <Header user={headerUser(session)} onLogout={logout} />}
      <main className="mx-auto flex max-w-3xl flex-col gap-6 px-6 py-8">
        <a
          href="#"
          className="flex items-center gap-1 text-sm text-primary transition-colors hover:text-primary-dark"
          onClick={(event) => {
            event.preventDefault();
            void navigate({ to: "/notifications" });
          }}
        >
          <ChevronLeft className="size-4" />К списку заявлений
        </a>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-2xl font-semibold text-foreground">
            Уведомление № {data.id}
          </h1>
          <StatusBadge status={data.status} />
        </div>
        {data.status === "under_revision" && revisionEntry && (
          <NoticeBanner
            tone="warning"
            title="Госслужащий вернул заявление на доработку"
            description={revisionDescription || undefined}
          />
        )}
        {data.status === "rejected" && (
          <NoticeBanner
            tone="danger"
            title="В постановке на учёт отказано"
            description={rejectReason ?? undefined}
          />
        )}
        <div className="flex flex-col gap-4 rounded-2xl bg-white p-8 shadow-sm">
          <h2 className="text-lg font-semibold text-foreground">
            Статус заявления
          </h2>
          <Timeline steps={buildTimeline(data.status, entries)} />
          {(data.status === "under_revision" || data.status === "draft") && (
            <div className="flex justify-end">
              <Button
                onClick={() =>
                  void navigate({
                    to: "/notifications/new",
                    search: { id: data.id },
                  })
                }
              >
                {data.status === "draft"
                  ? "Продолжить подачу"
                  : "Доработать заявление"}
              </Button>
            </div>
          )}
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
          <AttachmentList items={attachments} />
        </div>
      </main>
    </div>
  );
}
