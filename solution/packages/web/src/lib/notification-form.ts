export interface NotificationFormData {
  lastName: string;
  firstName: string;
  birthDate: string;
  citizenship: string;
  category: string;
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
  wasRegistered: false,
  placeChanged: false,
  address: "",
  entryDate: "",
  arrivalDate: "",
};
