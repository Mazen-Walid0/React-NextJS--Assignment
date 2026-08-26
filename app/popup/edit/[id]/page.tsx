"use client";

import { AppShell } from "@/components/app-shell";
import { PopupCreatePage } from "@/components/popup-create/popup-create-page";
import { getPopup } from "@/lib/popup-storage";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function EditPopupPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const [ready, setReady] = useState(false);
  const [initialData, setInitialData] = useState<ReturnType<typeof getPopup>>(undefined);

  useEffect(() => {
    const record = getPopup(id);
    if (!record) {
      router.replace("/");
      return;
    }
    setInitialData(record);
    setReady(true);
  }, [id, router]);

  if (!ready || !initialData) {
    return (
      <AppShell>
        <div className="flex min-h-[calc(100vh-84px)] items-center justify-center bg-[#f9f9f9] text-sm text-[#414454]">
          جاري التحميل...
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <PopupCreatePage mode="edit" popupId={id} initialData={initialData.data} />
    </AppShell>
  );
}
