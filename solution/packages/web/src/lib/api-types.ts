import type { PortalStatus } from "@/components/ui/status-badge";
import type { DeadlineBaseKind } from "@/components/ui/deadline-banner";
import type { Session } from "./auth";

export type { PortalStatus, DeadlineBaseKind };

export interface NotificationView {
  id: number;
  status: PortalStatus;
  foreignerLastName: string;
  foreignerFirstName: string;
  foreignerBirthDate: string;
  citizenship: string;
  citizenshipName: string;
  category: string;
  wasRegistered: boolean;
  placeChanged: boolean;
  propertyAddress: string;
  entryDate: string;
  arrivalDate: string;
  deadlineDate: string | null;
  deadlineDays: number | null;
  sentAt: string | null;
  overdue: boolean;
  requestedDocTypes?: string[] | null;
  attachments?: Array<{ id: number; docType: string; uploadedAt: string }>;
}

export interface OfficerNotificationView extends NotificationView {
  ownerName: string;
}

export interface HistoryEntry {
  status: PortalStatus;
  changedAt: string;
  comment: string | null;
  requestedDocTypes?: string[] | null;
}

export interface DeadlinePreview {
  deadlineDate: string;
  days: number;
  base: DeadlineBaseKind;
}

export interface SubmitResult {
  notificationId: number;
  status: PortalStatus;
  deadlineDate: string | null;
  overdue: boolean;
}

export interface LoginResponse {
  accessToken: string;
  user: Session["user"];
}

export interface CountriesResponse {
  codes: string[];
}
