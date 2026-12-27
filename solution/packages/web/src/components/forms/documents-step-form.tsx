import { Button } from "@/components/ui/button";
import {
  DeadlineBanner,
  type DeadlineBaseKind,
} from "@/components/ui/deadline-banner";
import { FileList, type AttachedFile } from "@/components/ui/file-list";
import {
  AttachmentList,
  type AttachmentItem,
} from "@/components/notifications/attachment-list";
import { SummaryList, type SummaryItem } from "@/components/ui/summary-list";
import type { SelectOption } from "@/components/ui/select";
import { cn } from "@/lib/utils";

export interface DocumentsStepFormProps {
  deadline: {
    deadlineDate: string;
    days: number;
    base: DeadlineBaseKind;
  };
  files: AttachedFile[];
  docTypes: SelectOption[];
  requiredDocTypes?: string[] | undefined;
  summaryItems: SummaryItem[];
  existingDocuments?: AttachmentItem[] | undefined;
  submitLabel?: string;
  onDocTypeChange?: ((id: string, docType: string) => void) | undefined;
  onAddFiles?: ((files: FileList) => void) | undefined;
  onRemove?: ((id: string) => void) | undefined;
  onBack?: () => void;
  onSubmit?: () => void;
  pending?: boolean;
  error?: string | undefined;
  className?: string;
}

export function DocumentsStepForm({
  deadline,
  files,
  docTypes,
  requiredDocTypes,
  summaryItems,
  existingDocuments,
  submitLabel = "Отправить уведомление",
  onDocTypeChange,
  onAddFiles,
  onRemove,
  onBack,
  onSubmit,
  pending,
  error,
  className,
}: DocumentsStepFormProps) {
  return (
    <div className={cn("flex flex-col gap-6", className)}>
      <DeadlineBanner {...deadline} />
      {existingDocuments && existingDocuments.length > 0 && (
        <div>
          <h3 className="text-sm font-medium text-foreground">
            Ранее загруженные документы
          </h3>
          <p className="mt-0.5 mb-3 text-[13px] text-muted-foreground">
            Они сохранятся в заявлении вместе с новыми файлами.
          </p>
          <AttachmentList items={existingDocuments} />
        </div>
      )}
      <div>
        <h3 className="text-sm font-medium text-foreground">
          Копии документов
        </h3>
        {requiredDocTypes && requiredDocTypes.length > 0 && (
          <p className="mt-0.5 mb-3 text-[13px] text-muted-foreground">
            Обязательные копии: {requiredDocTypes.join(", ")}
          </p>
        )}
        <p className="mt-0.5 mb-3 text-[13px] text-muted-foreground">
          Для каждого файла укажите тип документа.
        </p>
        <FileList
          files={files}
          docTypes={docTypes}
          onAddFiles={onAddFiles}
          onDocTypeChange={onDocTypeChange}
          onRemove={onRemove}
        />
      </div>
      <div>
        <h3 className="mb-1 text-sm font-medium text-foreground">
          Проверьте данные
        </h3>
        <SummaryList items={summaryItems} />
      </div>
      {error && (
        <p className="text-sm text-danger" role="alert">
          {error}
        </p>
      )}
      <div className="flex items-center justify-between">
        <Button variant="soft" onClick={onBack} disabled={pending}>
          Назад
        </Button>
        <Button onClick={onSubmit} disabled={pending}>
          {submitLabel}
        </Button>
      </div>
    </div>
  );
}
