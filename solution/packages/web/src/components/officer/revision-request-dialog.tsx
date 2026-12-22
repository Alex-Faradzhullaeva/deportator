import { Dialog } from "@/components/ui/dialog";
import { Field } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

export interface RevisionRequestDialogProps {
  comment: string;
  onCommentChange: (comment: string) => void;
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  pending?: boolean | undefined;
  className?: string | undefined;
}

export function RevisionRequestDialog({
  comment,
  onCommentChange,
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
    </Dialog>
  );
}
