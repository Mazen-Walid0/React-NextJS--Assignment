import Image from "next/image";

type HeaderProps = {
  onMenuClick?: () => void;
  isMenuOpen?: boolean;
};

export function Header({ onMenuClick, isMenuOpen = false }: HeaderProps) {
  return (
    <header className="flex h-[84px] shrink-0 items-center justify-between gap-4 border-b border-[#f2f2f2] bg-white px-[54px] max-[1100px]:px-6 max-md:h-auto max-md:min-h-[58px] max-md:px-4 max-md:py-[13px]">
      <div className="flex shrink-0 items-center gap-5 max-md:gap-2">
        <button
          className="hidden h-4 w-4 shrink-0 border-0 bg-transparent p-0 max-[1349px]:block"
          type="button"
          aria-label={isMenuOpen ? "إغلاق القائمة" : "فتح القائمة"}
          aria-expanded={isMenuOpen}
          onClick={onMenuClick}
        >
          <Image src="/menu.svg" alt="" width={16} height={16} className="block h-4 w-4" />
        </button>

        <a href="/" className="flex items-center">
          <Image
            src="/logo-apps-bunches.svg"
            alt="عناقيد التطبيقات"
            width={205}
            height={67}
            priority
            className="block h-auto w-[205px] max-md:hidden"
          />
          <Image
            src="/logo-mobile.svg"
            alt="عناقيد التطبيقات"
            width={100}
            height={32}
            priority
            className="hidden h-auto w-[100px] max-md:block"
          />
        </a>
      </div>

      <div className="flex shrink-0 items-stretch overflow-hidden rounded text-xs leading-4 max-[1100px]:hidden">
        <span className="flex items-center justify-center border border-[#6f008a] bg-[#6f008a] px-2 py-1 rounded-s">
          <Image src="/sales-icon.svg" alt="" width={16} height={16} className="block h-4 w-4" />
        </span>
        <span className="flex items-center whitespace-nowrap border-y border-[#6f008a] bg-[#6f008a] px-1.5 py-1 text-white">
          إجمالي مبيعات المتجر من خلال (تطبيق عناقيد)
        </span>
        <span className="flex items-center gap-1.5 whitespace-nowrap border border-[#eeeeee]/90 border-e-0 bg-[#f9f9f9] px-1.5 py-1 rounded-e">
          <b className="font-normal text-[#416e52]">200,000</b>
          <em className="font-normal not-italic text-[#6f008a]">ر.س</em>
        </span>
      </div>

      <div className="flex shrink-0 items-center gap-[18px] max-md:gap-3 [direction:ltr]">
        <button
          className="flex shrink-0 items-center gap-[13px] border-0 bg-transparent p-0 text-base leading-6 text-[#1e293b] max-md:gap-3"
          type="button"
        >
          <Image src="/arrow.svg" alt="" width={8} height={5} className="block h-[5px] w-2" />
          <span className="whitespace-nowrap max-md:hidden">اسم المتجر</span>
          <span className="flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#f9f9f9]">
            <Image src="/profile.svg" alt="" width={16} height={16} className="block h-4 w-4" />
          </span>
        </button>

        <button
          className="relative flex h-[15px] w-[15px] shrink-0 items-center justify-center border-0 bg-transparent p-0"
          type="button"
          aria-label="الإشعارات"
        >
          <Image src="/Notification Icon.svg" alt="" width={15} height={15} className="block h-[15px] w-[15px]" />
          <em className="absolute -top-1.5 -right-1.5 flex h-3 w-3 items-center justify-center rounded-full bg-[#ff6c62] text-[8px] not-italic leading-none text-white">
            6
          </em>
        </button>

        <div className="flex items-center gap-1.5 whitespace-nowrap rounded border border-[#eeeeee]/90 bg-[#f9f9f9] px-2 py-1 text-xs leading-4 text-[#475569] max-md:hidden">
          <span>200000 إشعار</span>
          <Image src="/iconamoon_notification.svg" alt="" width={16} height={16} className="block h-4 w-4" />
        </div>
      </div>
    </header>
  );
}
