import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { NoticeBanner } from "@/components/ui/notice-banner";
import { WizardSteps } from "@/components/ui/wizard-steps";
import { DocumentsStepForm } from "@/components/forms/documents-step-form";
import {
  ForeignerStepForm,
  type ForeignerErrors,
} from "@/components/forms/foreigner-step-form";
import {
  StayStepForm,
  type StayErrors,
} from "@/components/forms/stay-step-form";
import type { AttachedFile } from "@/components/ui/file-list";
import { api, apiForm, ApiError } from "@/lib/api";
import { errorMessage } from "@/lib/errors";
import type {
  DeadlinePreview,
  HistoryEntry,
  NotificationView,
  SubmitResult,
} from "@/lib/api-types";
import { clearSession, getSession, headerUser } from "@/lib/auth";
import { docTypeLabel, formatDate, regionName } from "@/lib/format";
import {
  apiCategory,
  categoryLabel,
  emptyNotificationForm,
  type NotificationFormData,
} from "@/lib/notification-form";

interface WizardFile extends AttachedFile {
  file: File;
}

export function SubmitNotificationPage({
  revisionId,
}: {
  revisionId?: number | undefined;
}) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const session = getSession();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<NotificationFormData>(emptyNotificationForm);
  const [foreignerErrors, setForeignerErrors] = useState<ForeignerErrors>({});
  const [stayErrors, setStayErrors] = useState<StayErrors>({});
  const [files, setFiles] = useState<WizardFile[]>([]);
  const [deadline, setDeadline] = useState<DeadlinePreview | null>(null);
  const [submitError, setSubmitError] = useState<string | undefined>(undefined);
  const [previewPending, setPreviewPending] = useState(false);
  const [submitPending, setSubmitPending] = useState(false);
  const [revisionComment, setRevisionComment] = useState<string | undefined>(
    undefined,
  );
  const [requestedDocTypes, setRequestedDocTypes] = useState<string[]>([]);
  const [draftId, setDraftId] = useState<number | undefined>(undefined);

  const isRevision = revisionId !== undefined;

  const countries = useQuery({
    queryKey: ["countries"],
    queryFn: () => api<string[]>("/countries"),
  });

  const requirements = useQuery({
    queryKey: ["notification-requirements"],
    queryFn: () =>
      api<{
        docTypes: Array<{ value: string; label: string }>;
        requiredDocTypes: string[];
      }>("/notifications/requirements"),
  });

  const docTypes = requirements.data?.docTypes ?? [];
  const requiredDocLabel = (type: string): string =>
    docTypes.find((item) => item.value === type)?.label ?? type;

  const revisionNotification = useQuery({
    queryKey: ["notification", revisionId],
    enabled: isRevision,
    queryFn: () =>
      api<NotificationView>(`/notifications/${String(revisionId)}`),
  });

  const revisionHistory = useQuery({
    queryKey: ["notification-history", revisionId],
    enabled: isRevision,
    queryFn: () =>
      api<HistoryEntry[]>(`/notifications/${String(revisionId)}/history`),
  });

  const draftNotification = useQuery({
    queryKey: ["notification", draftId],
    enabled: draftId !== undefined,
    queryFn: () => api<NotificationView>(`/notifications/${String(draftId)}`),
  });

  const savedView = isRevision
    ? revisionNotification.data
    : draftNotification.data;

  useEffect(() => {
    const view = savedView;
    if (!view || (view.status !== "under_revision" && view.status !== "draft")) {
      return;
    }
    setForm({
      lastName: view.foreignerLastName,
      firstName: view.foreignerFirstName,
      birthDate: view.foreignerBirthDate,
      citizenship: view.citizenship,
      category: view.category.replace(/_family$/, ""),
      familyMember: view.category.endsWith("_family"),
      wasRegistered: view.wasRegistered,
      placeChanged: view.placeChanged,
      address: view.propertyAddress,
      entryDate: view.entryDate,
      arrivalDate: view.arrivalDate,
    });
  }, [savedView]);

  useEffect(() => {
    const entry = revisionHistory.data?.findLast(
      (item) =>
        item.status === "under_revision" &&
        (item.comment || (item.requestedDocTypes?.length ?? 0) > 0),
    );
    if (entry) {
      setRevisionComment(entry.comment ?? undefined);
      setRequestedDocTypes(entry.requestedDocTypes ?? []);
    }
  }, [revisionHistory.data]);

  const citizenshipOptions = (countries.data ?? [])
    .map((code) => ({ value: code, label: regionName(code) }))
    .sort((a, b) => a.label.localeCompare(b.label, "ru"));

  const submitForeigner = () => {
    const errors: ForeignerErrors = {};
    if (!form.lastName) errors.lastName = "Укажите фамилию иностранца";
    if (!form.firstName) errors.firstName = "Укажите имя иностранца";
    if (!form.birthDate) errors.birthDate = "Укажите дату рождения";
    if (!form.citizenship) errors.citizenship = "Выберите страну гражданства";
    setForeignerErrors(errors);
    if (Object.keys(errors).length === 0) {
      setSubmitError(undefined);
      setStep(2);
    }
  };

  const submitStay = async () => {
    const errors: StayErrors = {};
    if (!form.address) errors.address = "Укажите адрес жилого помещения";
    if (!form.entryDate) errors.entryDate = "Укажите дату въезда";
    if (!form.arrivalDate) errors.arrivalDate = "Укажите дату вселения";
    setStayErrors(errors);
    if (Object.keys(errors).length > 0) {
      return;
    }
    setPreviewPending(true);
    setSubmitError(undefined);
    try {
      const preview = await api<DeadlinePreview>(
        "/notifications/deadline-preview",
        {
          body: {
            citizenship: form.citizenship,
            category: apiCategory(form),
            wasRegistered: form.wasRegistered,
            placeChanged: form.placeChanged,
            entryDate: form.entryDate,
            arrivalDate: form.arrivalDate,
          },
        },
      );
      setDeadline(preview);
      setStep(3);
    } catch (requestError) {
      setSubmitError(errorMessage(requestError));
    } finally {
      setPreviewPending(false);
    }
  };

  const submitNotification = async () => {
    setSubmitPending(true);
    setSubmitError(undefined);
    try {
      const formData = new FormData();
      formData.append("foreignerLastName", form.lastName);
      formData.append("foreignerFirstName", form.firstName);
      formData.append("foreignerBirthDate", form.birthDate);
      formData.append("citizenship", form.citizenship);
      formData.append("category", apiCategory(form));
      formData.append("wasRegistered", String(form.wasRegistered));
      formData.append("placeChanged", String(form.placeChanged));
      formData.append("propertyAddress", form.address);
      formData.append("entryDate", form.entryDate);
      formData.append("arrivalDate", form.arrivalDate);
      formData.append("docTypes", JSON.stringify(files.map((f) => f.docType)));
      const continuationId = isRevision
        ? revisionId
        : (draftId ?? undefined);
      if (continuationId !== undefined) {
        formData.append("notificationId", String(continuationId));
      }
      for (const item of files) {
        formData.append("files", item.file);
      }
      const result = await apiForm<SubmitResult>("/notifications", formData);
      await navigate({
        to: "/notifications/$id",
        params: { id: String(result.notificationId) },
      });
    } catch (requestError) {
      if (
        requestError instanceof ApiError &&
        requestError.notificationId !== undefined
      ) {
        if (!isRevision) {
          setDraftId(requestError.notificationId);
        }
        const persisted =
          requestError.code === "documents_required" ||
          requestError.code === "revision_documents_missing";
        if (persisted) {
          setFiles([]);
          if (isRevision && revisionId !== undefined) {
            void queryClient.invalidateQueries({
              queryKey: ["notification", revisionId],
            });
          }
        }
      }
      setSubmitError(errorMessage(requestError));
    } finally {
      setSubmitPending(false);
    }
  };

  const logout = () => {
    clearSession();
    void navigate({ to: "/login" });
  };

  return (
    <div className="min-h-screen bg-background">
      {session && <Header user={headerUser(session)} onLogout={logout} />}
      <main className="mx-auto flex max-w-3xl flex-col gap-6 px-6 py-8">
        {isRevision && (revisionComment || requestedDocTypes.length > 0) && (
          <NoticeBanner
            tone="warning"
            title="Госслужащий вернул заявление на доработку"
            description={[
              revisionComment,
              requestedDocTypes.length > 0
                ? `Дослать документы: ${requestedDocTypes.map(requiredDocLabel).join(", ")}`
                : undefined,
            ]
              .filter(Boolean)
              .join(" ")}
          />
        )}
        <div className="rounded-2xl bg-white px-8 py-5 shadow-sm">
          <WizardSteps
            steps={["Иностранец", "Пребывание", "Документы"]}
            current={step - 1}
            onStepClick={(index) => {
              if (index === 0) {
                setStep(1);
              }
              if (index === 1 && deadline) {
                setStep(2);
              }
            }}
          />
        </div>
        <div className="rounded-2xl bg-white p-8 shadow-sm">
          <h2 className="mb-6 text-lg font-semibold text-foreground">
            {step === 1
              ? "Данные иностранного гражданина"
              : step === 2
                ? "Место пребывания"
                : "Документы и отправка"}
          </h2>
          {step === 1 && (
            <ForeignerStepForm
              value={form}
              onChange={(patch) => setForm((prev) => ({ ...prev, ...patch }))}
              citizenshipOptions={citizenshipOptions}
              errors={foreignerErrors}
              onNext={() => void submitForeigner()}
            />
          )}
          {step === 2 && (
            <StayStepForm
              value={form}
              onChange={(patch) => setForm((prev) => ({ ...prev, ...patch }))}
              errors={stayErrors}
              onBack={() => setStep(1)}
              onNext={() => void submitStay()}
              pending={previewPending}
            />
          )}
          {step === 3 && deadline && (
            <DocumentsStepForm
              deadline={deadline}
              files={files}
              docTypes={docTypes}
              requiredDocTypes={(requirements.data?.requiredDocTypes ?? []).map(
                requiredDocLabel,
              )}
              existingDocuments={
                savedView?.attachments?.length
                  ? savedView.attachments.map((attachment) => ({
                      id: attachment.id,
                      name: docTypeLabel(attachment.docType),
                      uploadedAt: attachment.uploadedAt.slice(0, 10),
                    }))
                  : undefined
              }
              summaryItems={[
                { label: "Фамилия", value: form.lastName },
                { label: "Имя", value: form.firstName },
                { label: "Гражданство", value: regionName(form.citizenship) },
                {
                  label: "Категория",
                  value: categoryLabel(apiCategory(form)),
                },
                { label: "Дата въезда", value: formatDate(form.entryDate) },
                {
                  label: "Дата вселения",
                  value: formatDate(form.arrivalDate),
                },
                { label: "Адрес помещения", value: form.address },
              ]}
              submitLabel={
                isRevision ? "Отправить исправленное" : "Отправить уведомление"
              }
              onAddFiles={(fileList) => {
                const added: WizardFile[] = Array.from(fileList).map(
                  (file) => ({
                    id: crypto.randomUUID(),
                    name: file.name,
                    size: file.size,
                    docType: docTypes[0]?.value ?? "passport",
                    file,
                  }),
                );
                setFiles((prev) => [...prev, ...added]);
              }}
              onDocTypeChange={(id, docType) => {
                setFiles((prev) =>
                  prev.map((item) =>
                    item.id === id ? { ...item, docType } : item,
                  ),
                );
              }}
              onRemove={(id) =>
                setFiles((prev) => prev.filter((item) => item.id !== id))
              }
              onBack={() => setStep(2)}
              onSubmit={() => void submitNotification()}
              pending={submitPending}
              error={submitError}
            />
          )}
          {submitError && step !== 3 && (
            <p className="mt-4 text-sm text-danger" role="alert">
              {submitError}
            </p>
          )}
        </div>
        {isRevision && (
          <div className="flex justify-end">
            <Button
              variant="soft"
              onClick={() =>
                void navigate({
                  to: "/notifications/$id",
                  params: { id: String(revisionId) },
                })
              }
            >
              Отменить
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}
