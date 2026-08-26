type MobileTab = "preview" | "data";

type MobileTabsProps = {
  activeTab: MobileTab;
  onChange: (tab: MobileTab) => void;
};

export function MobileTabs({ activeTab, onChange }: MobileTabsProps) {
  return (
    <div className="flex gap-[10px] px-4 min-[950px]:hidden">
      <button
        type="button"
        onClick={() => onChange("data")}
        className={`flex flex-1 items-center justify-center rounded-lg border p-4 text-sm font-bold transition-[color,background-color,border-color] duration-300 ease-soft ${
          activeTab === "data"
            ? "border-[rgba(238,238,238,0.93)] bg-white text-[#6f008a]"
            : "border-[#dedede] bg-[rgba(237,237,237,0.5)] text-[#c7c7c7]"
        }`}
      >
        البيانات
      </button>
      <button
        type="button"
        onClick={() => onChange("preview")}
        className={`flex flex-1 items-center justify-center rounded-lg border p-4 text-sm font-bold transition-[color,background-color,border-color] duration-300 ease-soft ${
          activeTab === "preview"
            ? "border-[rgba(238,238,238,0.93)] bg-white text-[#6f008a]"
            : "border-[#dedede] bg-[rgba(237,237,237,0.5)] text-[#c7c7c7]"
        }`}
      >
        المعاينة
      </button>
    </div>
  );
}
