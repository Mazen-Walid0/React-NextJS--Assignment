import Image from "next/image";

type BreadcrumbProps = {
  mode?: "create" | "edit";
};

export function Breadcrumb({ mode = "create" }: BreadcrumbProps) {
  const label = mode === "edit" ? "تعديل" : "إنشاء جديد";

  return (
    <div className="flex h-[46px] w-full items-center justify-start px-4 min-[1300px]:px-4">
      <div className="flex items-center gap-1">
        <Image src="/popup/popup-icon.svg" alt="" width={18} height={18} />
        <span className="text-xs text-[#414454]">البوب اب مع إشعار</span>
        <span className="text-xs text-[#1e293b]">/</span>
        <span className="text-xs text-[#1e293b]">{label}</span>
      </div>
    </div>
  );
}
