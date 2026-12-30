import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { ChevronLeft } from "lucide-react";
import { Header } from "@/components/layout/header";
import { ActionPanel } from "@/components/officer/action-panel";
import { RevisionRequestDialog } from "@/components/officer/revision-request-dialog";
import { RejectDialog } from "@/components/officer/reject-dialog";
import { ApproveDialog } from "@/components/officer/approve-dialog";
import {
  AttachmentList,
  type AttachmentItem,
} from "@/components/notifications/attachment-list";
import { StatusBadge } from "@/components/ui/status-badge";
import { SummaryList, type SummaryItem } from "@/components/ui/summary-list";
import { Timeline, type TimelineStep } from "@/components/ui/timeline";
import { api, apiForm, downloadFile } from "@/lib/api";
import { errorMessage } from "@/lib/errors";
import type { HistoryEntry, OfficerNotificationView } from "@/lib/api-types";
import { clearSession, getSession, headerUser } from "@/lib/auth";
import { docTypeLabel, formatDate, regionName } from "@/lib/format";
import { categoryLabel } from "@/lib/notification-form";

function statusStepLabel(status: string, repeated = false): string {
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

type OfficerDecisionKind = "revision" | "reject" | "approve";

function buildTimeline(
  status: OfficerNotificationView["status"],
  history: HistoryEntry[],
): TimelineStep[] {
  const steps: TimelineStep[] = history.map((entry, index) => {
    const isLast = index === history.length - 1;
    let state: TimelineStep["state"] = "done";
    if (isLast) {
      if (
        status === "under_review" ||
        status === "under_revision" ||
        status === "sent"
      ) {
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

export function OfficerNotificationPage({ id }: { id: number }) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const session = getSession();
  const view = useQuery({
    queryKey: ["officer-notification", id],
    queryFn: () =>
      api<OfficerNotificationView>(`/officer/notifications/${String(id)}`),
  });
  const history = useQuery({
    queryKey: ["officer-notification-history", id],
    queryFn: () =>
      api<HistoryEntry[]>(`/officer/notifications/${String(id)}/history`),
  });
  const docTypes = useQuery({
    queryKey: ["reference-document-types"],
    queryFn: () =>
      api<{ docTypes: Array<{ value: string; label: string }> }>(
        "/reference/document-types",
      ),
  });

  const [revisionOpen, setRevisionOpen] = useState(false);
  const [revisionComment, setRevisionComment] = useState("");
  const [requestedDocTypes, setRequestedDocTypes] = useState<string[]>([]);
  const [rejectOpen, setRejectOpen] = useState(false);
  const [rejectReason, setRejectReason] = useState("");
  const [approveOpen, setApproveOpen] = useState(false);
  const [approveFile, setApproveFile] = useState<File | null>(null);
  const [actionError, setActionError] = useState<string | undefined>(undefined);

  const invalidate = () => {
    void queryClient.invalidateQueries({
      queryKey: ["officer-notification", id],
    });
    void queryClient.invalidateQueries({
      queryKey: ["officer-notification-history", id],
    });
    void queryClient.invalidateQueries({ queryKey: ["officer-queue"] });
  };

  const review = useMutation({
    mutationFn: () =>
      api(`/officer/notifications/${String(id)}/review`, { method: "POST" }),
    onSuccess: () => {
      setActionError(undefined);
      invalidate();
    },
    onError: (error) => setActionError(errorMessage(error)),
  });

  const decide = useMutation({
    mutationFn: (input: {
      kind: OfficerDecisionKind;
      comment?: string;
      reason?: string;
      docTypes?: string[];
    }) => {
      const formData = new FormData();
      formData.append("decision", input.kind);
      if (input.comment !== undefined) {
        formData.append("comment", input.comment);
      }
      if (input.reason !== undefined) {
        formData.append("reason", input.reason);
      }
      if (input.docTypes !== undefined) {
        formData.append("docTypes", JSON.stringify(input.docTypes));
      }
      if (input.kind === "approve") {
        if (!approveFile) {
          throw new Error("Выберите файл документа о постановке на учёт");
        }
        formData.append("document", approveFile);
      }
      return apiForm(
        `/officer/notifications/${String(id)}/decisions`,
        formData,
      );
    },
    onSuccess: (_result, input) => {
      if (input.kind === "revision") {
        setRevisionOpen(false);
        setRevisionComment("");
        setRequestedDocTypes([]);
      }
      if (input.kind === "reject") {
        setRejectOpen(false);
        setRejectReason("");
      }
      if (input.kind === "approve") {
        setApproveOpen(false);
        setApproveFile(null);
      }
      setActionError(undefined);
      invalidate();
    },
    onError: (error) => setActionError(errorMessage(error)),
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
          {view.error?.message ?? "Заявление не найдено"}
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
    { label: "Собственник помещения", value: data.ownerName },
    { label: "Адрес помещения", value: data.propertyAddress },
    { label: "Дата въезда", value: formatDate(data.entryDate) },
    { label: "Дата вселения", value: formatDate(data.arrivalDate) },
    {
      label: "Срок подачи",
      value: data.deadlineDate ? formatDate(data.deadlineDate) : "—",
    },
  ];

  const attachments: AttachmentItem[] = (data.attachments ?? []).map(
    (attachment) => ({
      id: attachment.id,
      name: docTypeLabel(attachment.docType, docTypes.data?.docTypes ?? []),
      uploadedAt: attachment.uploadedAt.slice(0, 10),
    }),
  );

  const registeredAt = entries.findLast(
    (entry) => entry.status === "registered",
  )?.changedAt;

  return (
    <div className="min-h-screen bg-background">
      {session && (
        <Header
          audienceLabel="Сотрудникам"
          navigation={[{ label: "Очередь заявлений", href: "/officer" }]}
          user={headerUser(session)}
          onLogout={logout}
        />
      )}
      <main className="mx-auto flex max-w-3xl flex-col gap-6 px-6 py-8">
        <a
          href="#"
          className="flex items-center gap-1 text-sm text-primary transition-colors hover:text-primary-dark"
          onClick={(event) => {
            event.preventDefault();
            void navigate({ to: "/officer" });
          }}
        >
          <ChevronLeft className="size-4" />К очереди заявлений
        </a>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-2xl font-semibold text-foreground">
            Уведомление № {data.id}
          </h1>
          <StatusBadge status={data.status} />
        </div>
        <div className="flex flex-col gap-4 rounded-2xl bg-white p-8 shadow-sm">
          <h2 className="text-lg font-semibold text-foreground">
            Статус заявления
          </h2>
          <Timeline steps={buildTimeline(data.status, entries)} />
        </div>
        <ActionPanel
          status={data.status}
          onReview={() => review.mutate()}
          onRevision={() => setRevisionOpen(true)}
          onReject={() => setRejectOpen(true)}
          onApprove={() => setApproveOpen(true)}
        />
        {actionError && (
          <p className="text-sm text-danger" role="alert">
            {actionError}
          </p>
        )}
        {data.status === "registered" && (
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
              onDownload={() =>
                void downloadFile(
                  `/officer/notifications/${String(data.id)}/document`,
                  "registration-document.pdf",
                ).catch((error) => setActionError(errorMessage(error)))
              }
            />
          </div>
        )}
        <div className="flex flex-col gap-4 rounded-2xl bg-white p-8 shadow-sm">
          <h2 className="text-lg font-semibold text-foreground">
            Данные заявления
          </h2>
          <SummaryList items={summaryItems} />
        </div>
        <div className="flex flex-col gap-4 rounded-2xl bg-white p-8 shadow-sm">
          <h2 className="text-lg font-semibold text-foreground">Документы</h2>
          <AttachmentList
            items={attachments}
            onDownload={(attachmentId) =>
              void downloadFile(
                `/officer/notifications/${String(data.id)}/attachments/${String(attachmentId)}/content`,
                `document-${attachmentId}`,
              ).catch((error) => setActionError(errorMessage(error)))
            }
          />
        </div>
        <div className="flex flex-col gap-4 rounded-2xl bg-white p-8 shadow-sm">
          <h2 className="text-lg font-semibold text-foreground">
            История рассмотрения
          </h2>
          <ul className="flex flex-col">
            {entries.map((entry, index) => (
              <li
                key={`${entry.status}-${index}`}
                className="flex gap-4 border-b border-neutral-soft py-3 last:border-b-0"
              >
                <span className="w-36 shrink-0 text-sm text-muted-foreground">
                  {formatDate(entry.changedAt.slice(0, 10))}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground">
                    {statusStepLabel(entry.status)}
                  </p>
                  {entry.comment && (
                    <p className="mt-1 text-sm text-muted-foreground">
                      {entry.comment}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <RevisionRequestDialog
        comment={revisionComment}
        onCommentChange={setRevisionComment}
        docTypes={docTypes.data?.docTypes ?? []}
        selectedDocTypes={requestedDocTypes}
        onDocTypeToggle={(docType) =>
          setRequestedDocTypes((previous) =>
            previous.includes(docType)
              ? previous.filter((item) => item !== docType)
              : [...previous, docType],
          )
        }
        open={revisionOpen}
        onClose={() => setRevisionOpen(false)}
        onConfirm={() =>
          decide.mutate({
            kind: "revision",
            comment: revisionComment,
            docTypes: requestedDocTypes,
          })
        }
        pending={decide.isPending}
      />
      <RejectDialog
        reason={rejectReason}
        onReasonChange={setRejectReason}
        open={rejectOpen}
        onClose={() => setRejectOpen(false)}
        onConfirm={() =>
          decide.mutate({ kind: "reject", reason: rejectReason })
        }
        pending={decide.isPending}
      />
      <ApproveDialog
        fileName={approveFile?.name}
        onFileClear={() => setApproveFile(null)}
        onFileSelect={setApproveFile}
        open={approveOpen}
        onClose={() => setApproveOpen(false)}
        onConfirm={() => decide.mutate({ kind: "approve" })}
        pending={decide.isPending}
      />
    </div>
  );
}
