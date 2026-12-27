import { Dialog } from "@/components/ui/dialog";
import { Field } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import type { SelectOption } from "@/components/ui/select";

export interface RevisionRequestDialogProps {
  comment: string;
  onCommentChange: (comment: string) => void;
  docTypes: SelectOption[];
  selectedDocTypes: string[];
  onDocTypeToggle: (docType: string) => void;
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  pending?: boolean | undefined;
  className?: string | undefined;
}

export function RevisionRequestDialog({
  comment,
  onCommentChange,
  docTypes,
  selectedDocTypes,
  onDocTypeToggle,
  open,
  onClose,
  onConfirm,
  pending,
  className,
}: RevisionRequestDialogProps) {
  return (
    <Dialog
      title="Вернуть на доработку"
      confirmLabel="Вернуть на доработку"
      cancelLabel="Отмена"
      open={open}
      onClose={onClose}
      onConfirm={onConfirm}
      pending={pending}
      className={className}
    >
      <div className="flex flex-col gap-5">
        <Field
          label="Комментарий собственнику"
          hint="Опишите, что нужно исправить или дослать. Комментарий увидит собственник помещения."
        >
          <Textarea
            value={comment}
            onChange={(event) => onCommentChange(event.target.value)}
            placeholder="Например: не читается разворот паспорта — приложите более качественный скан."
          />
        </Field>
        <Field
          label="Запрашиваемые документы"
          hint="Собственник сможет продолжить подачу, только дослав копии выбранных документов."
        >
          <div className="flex flex-col gap-3">
            {docTypes.map((docType) => (
              <Checkbox
                key={docType.value}
                label={docType.label}
                checked={selectedDocTypes.includes(docType.value)}
                onChange={() => onDocTypeToggle(docType.value)}
              />
            ))}
          </div>
        </Field>
      </div>
    </Dialog>
  );
}
