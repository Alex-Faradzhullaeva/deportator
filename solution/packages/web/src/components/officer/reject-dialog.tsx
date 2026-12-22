import { Dialog } from "@/components/ui/dialog";
import { Field } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

export interface RejectDialogProps {
  reason: string;
  onReasonChange: (reason: string) => void;
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  pending?: boolean | undefined;
  className?: string | undefined;
}

export function RejectDialog({
  reason,
  onReasonChange,
  open,
  onClose,
  onConfirm,
  pending,
  className,
}: RejectDialogProps) {
  return (
    <Dialog
      title="Отказ в постановке на учёт"
      confirmLabel="Отказать"
      cancelLabel="Отмена"
      open={open}
      onClose={onClose}
      onConfirm={onConfirm}
      pending={pending}
      className={className}
    >
      <Field
        label="Причина отказа"
        hint="Причина будет видна собственнику помещения в карточке заявления."
      >
        <Textarea
          value={reason}
          onChange={(event) => onReasonChange(event.target.value)}
          placeholder="Например: документы не подтверждают право пользования жилым помещением."
        />
      </Field>
    </Dialog>
  );
}
