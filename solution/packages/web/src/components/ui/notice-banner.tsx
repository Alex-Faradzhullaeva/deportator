import { useState } from "react";
import { CircleAlert, TriangleAlert } from "lucide-react";
import { Dialog } from "./dialog";
import { cn } from "@/lib/utils";

export type NoticeBannerTone = "warning" | "danger";

const toneView: Record<NoticeBannerTone, string> = {
  warning: "bg-warning-soft text-warning",
  danger: "bg-danger-soft text-danger",
};

const shortDescriptionLimit = 160;

export interface NoticeBannerProps {
  tone: NoticeBannerTone;
  title: string;
  description?: string | undefined;
  className?: string;
}

export function NoticeBanner({
  tone,
  title,
  description,
  className,
}: NoticeBannerProps) {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const needsExpand =
    description !== undefined && description.length > shortDescriptionLimit;
  return (
    <div
      className={cn(
        "flex items-start gap-3 rounded-xl p-4",
        toneView[tone],
        className,
      )}
    >
      {tone === "warning" ? (
        <TriangleAlert className="mt-0.5 size-5 shrink-0" />
      ) : (
        <CircleAlert className="mt-0.5 size-5 shrink-0" />
      )}
      <div>
        <p className="text-sm font-semibold">{title}</p>
        {description && (
          <p
            className={cn(
              "mt-0.5 max-w-prose text-[13px] leading-4",
              needsExpand && "line-clamp-3",
            )}
          >
            {description}
          </p>
        )}
        {needsExpand && (
          <button
            type="button"
            onClick={() => setDetailsOpen(true)}
            className="mt-1.5 text-[13px] font-medium underline underline-offset-2 transition-opacity hover:opacity-80"
          >
            Показать полностью
          </button>
        )}
      </div>
      <Dialog
        open={detailsOpen}
        onClose={() => setDetailsOpen(false)}
        title={title}
        text={description ?? ""}
      />
    </div>
  );
}
