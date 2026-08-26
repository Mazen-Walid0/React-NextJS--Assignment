"use client";

import { Toaster } from "sonner";

export function AppToaster() {
  return (
    <Toaster
      position="top-center"
      dir="rtl"
      closeButton
      duration={3500}
      offset={88}
      toastOptions={{
        classNames: {
          toast:
            "!font-[Tajawal] !rounded-xl !border !border-[#e8dff5] !bg-white !text-[#1e293b] !shadow-[0_8px_30px_rgba(111,0,138,0.12)]",
          title: "!text-sm !font-medium",
          description: "!text-xs !text-[#414454]",
          success: "!border-[#d9f5e5] !bg-[#f4fbf7]",
          error: "!border-[#fde2e2] !bg-[#fff5f5]",
          closeButton: "!bg-white !border-[#e5e5e5] !text-[#414454]",
        },
      }}
    />
  );
}
