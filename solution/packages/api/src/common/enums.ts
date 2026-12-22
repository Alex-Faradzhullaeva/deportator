export enum UserRole {
  Owner = "owner",
  Officer = "officer",
}

export enum ForeignerCategory {
  Regular = "regular",
  Hqs = "hqs",
  HqsFamily = "hqs_family",
  Settler = "settler",
  SettlerFamily = "settler_family",
}

export enum NotificationStatus {
  Draft = "draft",
  Sent = "sent",
  UnderReview = "under_review",
  UnderRevision = "under_revision",
  Registered = "registered",
  Rejected = "rejected",
}

export enum DeadlineBase {
  EntryDate = "entry_date",
  ArrivalDate = "arrival_date",
}
