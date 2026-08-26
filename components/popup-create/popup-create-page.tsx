"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { createPopup, getEmptyFormData, normalizePopupFormData, updatePopup } from "@/lib/popup-storage";
import { Breadcrumb } from "./breadcrumb";
import { FormPanel } from "./form-panel";
import { MobileTabs } from "./mobile-tabs";
import { PreviewPanel } from "./preview-panel";
import type { PopupFormData } from "./types";

type PopupCreatePageProps = {
  mode?: "create" | "edit";
  popupId?: string;
  initialData?: PopupFormData;
};

export function PopupCreatePage({
  mode = "create",
  popupId,
  initialData,
}: PopupCreatePageProps) {
  const router = useRouter();
  const [mobileTab, setMobileTab] = useState<"preview" | "data">("data");
  const [formData, setFormData] = useState<PopupFormData>(initialData ?? getEmptyFormData());
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData(normalizePopupFormData(initialData));
    }
  }, [initialData]);

  function updateForm(updates: Partial<PopupFormData>) {
    setFormData((prev) => {
      if (
        updates.popupImage !== undefined &&
        prev.popupImage.startsWith("blob:") &&
        updates.popupImage !== prev.popupImage
      ) {
        URL.revokeObjectURL(prev.popupImage);
      }
      return { ...prev, ...updates };
    });
  }

  useEffect(() => {
    return () => {
      if (formData.popupImage.startsWith("blob:")) {
        URL.revokeObjectURL(formData.popupImage);
      }
    };
  }, [formData.popupImage]);

  async function handleSave() {
    setSaving(true);
    try {
      if (mode === "edit" && popupId) {
        await updatePopup(popupId, formData);
        toast.success("تم التعديل بنجاح");
      } else {
        await createPopup(formData);
        toast.success("تم الإنشاء بنجاح");
      }
      router.push("/");
    } catch {
      toast.error("حدث خطأ، حاول مرة أخرى");
    } finally {
      setSaving(false);
    }
  }

  function handleCancel() {
    router.push("/");
  }

  return (
    <div className="flex flex-col gap-[10px] bg-[#f9f9f9] max-[949px]:flex-none min-[950px]:flex-1 min-[950px]:gap-6 min-[950px]:pt-[10px]">
      <div className="w-full px-4 md:px-[38px]">
        <Breadcrumb mode={mode} />
      </div>
      <MobileTabs activeTab={mobileTab} onChange={setMobileTab} />

      <div className="mx-4 flex flex-col pb-0 max-[949px]:flex-none md:mx-[38px] min-[950px]:flex-1">
        <div className="relative rounded-lg bg-white [direction:ltr] min-[950px]:flex min-[950px]:items-start min-[950px]:justify-between min-[950px]:gap-4">
          <PreviewPanel
            data={formData}
            className={`min-[950px]:relative min-[950px]:min-w-0 min-[950px]:flex-1 lg:max-w-none ${
              mobileTab === "preview" ? "flex" : "hidden min-[950px]:flex"
            }`}
          />
          <FormPanel
            data={formData}
            onChange={updateForm}
            onSave={handleSave}
            onCancel={handleCancel}
            saving={saving}
            className={`min-[950px]:relative min-[950px]:min-w-0 min-[950px]:flex-1 ${
              mobileTab === "data" ? "flex" : "hidden min-[950px]:flex"
            }`}
          />
        </div>
      </div>
    </div>
  );
}
