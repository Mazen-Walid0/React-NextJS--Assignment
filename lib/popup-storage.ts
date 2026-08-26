import { defaultFormData, type PopupFormData } from "@/components/popup-create/types";

export type PopupRecord = {
  id: string;
  enabled: boolean;
  data: PopupFormData;
  createdAt: string;
  updatedAt: string;
};

const STORAGE_KEY = "popup-with-notification-items";

function normalizeFormData(data: PopupFormData): PopupFormData {
  const align = data.textAlign as string;
  const textAlign: PopupFormData["textAlign"] =
    align === "left" || align === "center" || align === "right"
      ? align
      : align === "side"
        ? "right"
        : "center";

  const buttonTextAlign: PopupFormData["buttonTextAlign"] =
    data.buttonTextAlign === "left" ||
    data.buttonTextAlign === "center" ||
    data.buttonTextAlign === "right"
      ? data.buttonTextAlign
      : "center";

  return { ...data, textAlign, buttonTextAlign };
}

function readPopups(): PopupRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return (JSON.parse(raw) as PopupRecord[]).map((item) => ({
      ...item,
      data: normalizeFormData(item.data),
    }));
  } catch {
    return [];
  }
}

function writePopups(popups: PopupRecord[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(popups));
}

export function getPopups(): PopupRecord[] {
  return readPopups();
}

export function getPopup(id: string): PopupRecord | undefined {
  return readPopups().find((item) => item.id === id);
}

export function getPopupLabel(record: PopupRecord) {
  const typeLabel = record.data.popupType === "medium" ? "متوسط" : "كامل";
  return `البوب اب مع اشعار - ${typeLabel}`;
}

async function normalizeImage(image: string) {
  if (!image || !image.startsWith("blob:")) return image;
  const response = await fetch(image);
  const blob = await response.blob();
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

export async function createPopup(data: PopupFormData): Promise<PopupRecord> {
  const popups = readPopups();
  const now = new Date().toISOString();
  const record: PopupRecord = {
    id: crypto.randomUUID(),
    enabled: true,
    data: {
      ...data,
      popupImage: await normalizeImage(data.popupImage),
    },
    createdAt: now,
    updatedAt: now,
  };
  writePopups([record, ...popups]);
  return record;
}

export async function updatePopup(id: string, data: PopupFormData): Promise<PopupRecord | undefined> {
  const popups = readPopups();
  const index = popups.findIndex((item) => item.id === id);
  if (index === -1) return undefined;

  const updated: PopupRecord = {
    ...popups[index],
    data: {
      ...data,
      popupImage: await normalizeImage(data.popupImage),
    },
    updatedAt: new Date().toISOString(),
  };
  popups[index] = updated;
  writePopups(popups);
  return updated;
}

export function deletePopup(id: string) {
  writePopups(readPopups().filter((item) => item.id !== id));
}

export function togglePopup(id: string, enabled: boolean) {
  const popups = readPopups();
  const index = popups.findIndex((item) => item.id === id);
  if (index === -1) return;
  popups[index] = {
    ...popups[index],
    enabled,
    updatedAt: new Date().toISOString(),
  };
  writePopups(popups);
}

export function getEmptyFormData(): PopupFormData {
  return { ...defaultFormData, popupImage: "" };
}

export function normalizePopupFormData(data: PopupFormData): PopupFormData {
  return normalizeFormData(data);
}
