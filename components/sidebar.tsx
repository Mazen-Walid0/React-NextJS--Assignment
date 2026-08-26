"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

type SidebarProps = {
  isOpen: boolean;
  onClose: () => void;
};

type MenuItemProps = {
  label: string;
  icon: string;
  active?: boolean;
  locked?: boolean;
  href?: string;
  onClick?: () => void;
};

function isPopupCircleIcon(icon: string) {
  return icon.includes("popup-with-notification-circle") || icon.includes("popup-active");
}

function MenuItem({ label, icon, active, locked, href, onClick }: MenuItemProps) {
  const className = `relative flex min-h-[42px] w-full items-center gap-3 rounded-lg border-0 px-4 py-[9px] text-sm leading-5 text-[#1e293b] no-underline ${
    active ? "bg-[#6f008a] text-white" : "bg-transparent"
  } ${locked ? "overflow-hidden" : ""}`;
  const isCircle = isPopupCircleIcon(icon);
  const iconSize = isCircle ? 9 : 24;

  const content = (
    <>
      {locked && (
        <span className="pointer-events-none absolute top-0 left-0 h-[37px] w-[37px]">
          <Image src="/sidebar/lock-badge.svg" alt="" width={37} height={37} className="block h-[37px] w-[37px]" />
        </span>
      )}
      <span className="flex h-6 w-6 shrink-0 items-center justify-center">
        <Image
          src={icon}
          alt=""
          width={iconSize}
          height={iconSize}
          className={isCircle ? "block h-[9px] w-[9px]" : "block h-6 w-6"}
        />
      </span>
      <span className="flex-1 text-right">{label}</span>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={className} onClick={onClick}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" className={className} onClick={onClick}>
      {content}
    </button>
  );
}

type ExpandableItemProps = {
  label: string;
  icon: string;
  open: boolean;
  onToggle: () => void;
};

function ExpandableItem({ label, icon, open, onToggle }: ExpandableItemProps) {
  return (
    <button
      type="button"
      className="flex min-h-[42px] w-full items-center gap-3 rounded-lg border-0 bg-[#f5f5f5] px-4 py-[9px] text-sm leading-5 text-[#1e293b]"
      onClick={onToggle}
      aria-expanded={open}
    >
      <span className="flex h-6 w-6 shrink-0 items-center justify-center">
        <Image src={icon} alt="" width={24} height={24} className="block h-6 w-6" />
      </span>
      <span className="flex-1 text-right">{label}</span>
      <span className="mr-auto flex h-3 w-3 shrink-0 items-center justify-center">
        <Image
          src={open ? "/icons/popup_arrow-.svg" : "/icons/Customising-the-app-interface.svg_arrow.svg"}
          alt=""
          width={12}
          height={12}
          className="block h-3 w-3 transition-transform duration-300 ease-soft"
        />
      </span>
    </button>
  );
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const [customizeOpen, setCustomizeOpen] = useState(false);
  const [popupOpen, setPopupOpen] = useState(true);
  const isPopupList = pathname === "/" || pathname.startsWith("/popup");

  return (
    <aside
      className={`w-[269px] shrink-0 overflow-y-auto border-s border-[#f2f2f2] bg-white transition-transform duration-[400ms] ease-soft max-[1349px]:fixed max-[1349px]:top-[84px] max-[1349px]:right-0 max-[1349px]:bottom-0 max-[1349px]:z-[1000] max-[1349px]:w-[min(269px,85vw)] max-[1349px]:border-s-0 max-[1349px]:shadow-[-4px_0_24px_rgba(0,0,0,0.12)] max-md:top-[58px] min-[1350px]:translate-x-0 ${
        isOpen ? "max-[1349px]:translate-x-0" : "max-[1349px]:translate-x-full"
      }`}
    >
      <div className="flex flex-col gap-4 p-3">
        <div className="rounded-lg bg-[#f9f9f9] px-3 py-[11px]">
          <div className="mb-3 flex items-start gap-[7px]">
            <div className="h-[43px] w-[43px] shrink-0 rounded-sm bg-[#dbdbdb]" />
            <div className="flex-1 text-right">
              <p className="m-0 text-base leading-6 text-[#1e293b]">اسم المتجر</p>
              <p className="mt-1 mb-0 text-xs leading-4 text-[#414454]">ID-762133</p>
            </div>
          </div>

          <div className="flex gap-[7px]">
            <a
              href="#"
              className="flex w-[93px] items-center justify-center gap-1.5 rounded bg-white p-1 text-xs leading-4 text-[#1e293b] no-underline"
            >
              <Image src="/icons/android.svg" alt="" width={18} height={18} className="block h-[18px] w-[18px] shrink-0" />
              <span>حمل أندرويد</span>
            </a>
            <a
              href="#"
              className="flex w-[93px] items-center justify-center gap-1.5 rounded bg-white p-1 text-xs leading-4 text-[#1e293b] no-underline"
            >
              <Image src="/icons/ios.svg" alt="" width={18} height={18} className="block h-[18px] w-[18px] shrink-0" />
              <span>حمل iOS</span>
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <p className="m-0 rounded border border-[#eeeeee]/90 bg-[#f9f9f9] py-2 text-center text-xs leading-4 text-[#6f008a]">
            الباقة الأساسية
          </p>
          <div className="flex flex-col gap-1">
            <p className="m-0 flex items-center justify-center gap-1 rounded border border-[#eeeeee]/90 p-[5px] text-xs leading-4 text-[#416e52]">
              <Image src="/icons/subscription-start.svg" alt="" width={12} height={12} className="block h-3 w-3 shrink-0" />
              <span>بداية الاشتراك 17/01/2024</span>
            </p>
            <p className="m-0 flex items-center justify-center gap-1 rounded border border-[#eeeeee]/90 p-[5px] text-xs leading-4 text-[#9d4138]">
              <Image src="/icons/subscription-end.svg" alt="" width={12} height={12} className="block h-3 w-3 shrink-0" />
              <span>نهاية الاشتراك 17/01/2024</span>
            </p>
          </div>
        </div>

        <nav className="flex flex-col gap-[19px] border-t border-[#eeeeee]/90 pt-4">
          <MenuItem label="استكشف" icon="/sidebar/explore.svg" onClick={onClose} />
          <MenuItem label="طلب انشاء تطبيق" icon="/icons/fluent_home-48-regular.svg" onClick={onClose} />

          <ExpandableItem
            label="تخصيص واجهة التطبيق"
            icon="/icons/Customising-the-app-interface.svg"
            open={customizeOpen}
            onToggle={() => setCustomizeOpen(!customizeOpen)}
          />

          <MenuItem label="السلات المتروكة" icon="/icons/proicons_cart.svg" onClick={onClose} />
          <MenuItem label="الإشعارات" icon="/sidebar/notifications.svg" onClick={onClose} />
          <MenuItem
            label="إشعارات حالات الطلبات"
            icon="/sidebar/order-notifications.svg"
            locked
            onClick={onClose}
          />
          <MenuItem label="الطلبات" icon="/icons/proicons_cart.svg" onClick={onClose} />
          <MenuItem label="تحديث بيانات التطبيق" icon="/icons/pencil-edit-01.svg" onClick={onClose} />
          <MenuItem label="الخدمات والربط" icon="/icons/link-04.svg" locked onClick={onClose} />

          <div className="flex flex-col gap-[19px]">
            <ExpandableItem
              label="البوب اب"
              icon="/icons/popup.svg"
              open={popupOpen}
              onToggle={() => setPopupOpen(!popupOpen)}
            />

            <div className={`reveal ${popupOpen ? "is-open" : ""}`}>
              <div className="reveal-inner">
                <div className="flex flex-col gap-[19px] pt-[19px]">
                  <MenuItem
                    label="البوب اب مع إشعار"
                    icon={isPopupList ? "/sidebar/popup-active.svg" : "/icons/popup-with-notification-circle.svg"}
                    active={isPopupList}
                    href="/"
                    onClick={onClose}
                  />
                  <MenuItem
                    label="البوب اب بدون إشعار"
                    icon="/icons/popup-with-notification-circle.svg"
                    locked
                    onClick={onClose}
                  />
                </div>
              </div>
            </div>
          </div>

          <MenuItem label="المنتجات غير المتوفرة" icon="/sidebar/products.svg" onClick={onClose} />
          <MenuItem label="المفضلة" icon="/sidebar/favorites.svg" onClick={onClose} />
          <MenuItem label="إحصائيات المتجر" icon="/sidebar/stats.svg" onClick={onClose} />
          <MenuItem label="الدعم الفني" icon="/sidebar/support.svg" onClick={onClose} />
        </nav>
      </div>
    </aside>
  );
}
