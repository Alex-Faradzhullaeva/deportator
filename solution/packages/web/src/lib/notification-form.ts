export interface NotificationFormData {
  lastName: string;
  firstName: string;
  birthDate: string;
  citizenship: string;
  category: string;
  familyMember: boolean;
  wasRegistered: boolean;
  placeChanged: boolean;
  address: string;
  entryDate: string;
  arrivalDate: string;
}

export const emptyNotificationForm: NotificationFormData = {
  lastName: "",
  firstName: "",
  birthDate: "",
  citizenship: "",
  category: "regular",
  familyMember: false,
  wasRegistered: false,
  placeChanged: false,
  address: "",
  entryDate: "",
  arrivalDate: "",
};

export function apiCategory(form: NotificationFormData): string {
  return form.familyMember ? `${form.category}_family` : form.category;
}

export function categoryLabel(category: string): string {
  switch (category) {
    case "hqs":
      return "ВКС";
    case "hqs_family":
      return "Член семьи ВКС";
    case "settler":
      return "Переселенец";
    case "settler_family":
      return "Член семьи переселенца";
    default:
      return "Общий случай";
  }
}
