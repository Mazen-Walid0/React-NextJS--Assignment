export type PopupFormData = {
  notificationTitle: string;
  notificationSubtitle: string;
  notificationText: string;
  popupType: "full" | "medium";
  popupTitle: string;
  textColor: string;
  textAlign: "left" | "center" | "right";
  popupImage: string;
  buttonText: string;
  buttonTextAlign: "left" | "center" | "right";
  buttonTextColor: string;
  buttonBgColor: string;
  targetPages: string;
  displayDuration: string;
  startType: "immediate" | "scheduled";
  endType: "permanent" | "scheduled";
  startDate: string;
  endDate: string;
  frequency: "once" | "everyOpen";
};

export const targetPageOptions = [
  { value: "", label: "اختر الصفحات" },
  { value: "home", label: "الرئيسية" },
  { value: "products", label: "صفحة المنتجات" },
  { value: "cart", label: "سلة التسوق" },
  { value: "profile", label: "الملف الشخصي" },
  { value: "offers", label: "صفحة العروض" },
];

export const defaultFormData: PopupFormData = {
  notificationTitle: "",
  notificationSubtitle: "",
  notificationText: "",
  popupType: "medium",
  popupTitle: "",
  textColor: "#000000",
  textAlign: "center",
  popupImage: "",
  buttonText: "",
  buttonTextAlign: "center",
  buttonTextColor: "#ffffff",
  buttonBgColor: "#6f008a",
  targetPages: "",
  displayDuration: "",
  startType: "immediate",
  endType: "permanent",
  startDate: "",
  endDate: "",
  frequency: "once",
};
