import Image from "next/image";
import type { PopupFormData } from "./types";

type PreviewPanelProps = {
  data: PopupFormData;
  className?: string;
};

function textAlignClass(align: PopupFormData["textAlign"]) {
  if (align === "left") return "text-left";
  if (align === "right") return "text-right";
  return "text-center";
}

function buttonPositionClass(align: PopupFormData["buttonTextAlign"]) {
  if (align === "left") return "justify-start";
  if (align === "right") return "justify-end";
  return "justify-center";
}

function LockScreenPhone({ data }: { data: PopupFormData }) {
  return (
    <div className="relative h-[453px] w-[376px] max-w-full shrink-0">
      <div className="absolute left-0 top-0 h-[467px] w-[375px] max-w-full overflow-hidden rounded-[34px] border-[7px] border-solid border-[#d1d1d1] bg-[#f1f1f1]">
        <div className="absolute left-px top-px h-[44px] w-[375px] bg-white backdrop-blur-[5px]" />

        <Image
          src="/popup/preview/notch-lock.svg"
          alt=""
          width={109}
          height={32}
          className="absolute left-1/2 top-[9px] h-8 w-[109px] -translate-x-1/2"
        />

        <div className="absolute left-1/2 top-[68px] flex w-[187px] -translate-x-1/2 flex-col items-center font-semibold text-[#b3b3b3]">
          <p className="w-full text-center text-[28px] leading-9">12:00</p>
          <p className="w-full text-center text-xl leading-7">Tuesday, October 13</p>
        </div>

        <div className="absolute left-2 top-[216px] h-[153px] w-[344px] rounded-[20px] bg-white">
          <p className="absolute left-[19px] top-[17px] text-xs leading-4 text-[#1e293b]">الان</p>
          <div className="absolute left-[304px] top-[10px] size-6 rounded bg-[#f1f1f1]" />
          <div className="absolute left-[244px] top-[21px] h-[3px] w-12 rounded bg-[#f1f1f1]" />
          <p className="absolute right-4 top-[52px] text-xs leading-4 text-[#1e293b]">
            {data.notificationTitle || "حصريا"}
          </p>
          <p className="absolute right-4 top-[85px] text-xs leading-4 text-[#1e293b]">
            {data.notificationSubtitle || "جديدنا في متجر"}
          </p>
          <p className="absolute right-4 top-[118px] max-w-[200px] text-right text-xs leading-4 text-[#1e293b]">
            {data.notificationText || "اشتري منتج واحصل على الثاني مجانا"}
          </p>
        </div>

        <div className="absolute bottom-0 left-0 h-[34px] w-[375px] bg-white">
          <div className="absolute bottom-2 left-1/2 h-[5px] w-[134px] -translate-x-1/2 rounded-full bg-[#0b0712]" />
        </div>
      </div>

      <div className="pointer-events-none absolute left-1/2 top-[377px] flex h-[137px] w-[505px] -translate-x-1/2 items-center justify-center">
        <div className="h-[137px] w-[505px] rotate-180 bg-gradient-to-b from-white from-[48.158%] to-transparent" />
      </div>
    </div>
  );
}

function PhoneBottomNav() {
  return (
    <div className="absolute bottom-0 left-0 z-[5] w-[375px]">
      <div className="relative h-16 w-[375px] bg-[#cccccc]">
        <div className="pointer-events-none absolute inset-[-25%_-3.47%_-15.63%_-3.47%]">
          <img src="/popup/preview/nav-bar.svg" alt="" className="size-full max-w-none fill-[#cccccc] stroke-[#cccccc]" />
        </div>
        <div className="absolute left-[calc(50%+0.5px)] top-[calc(50%+2px)] flex -translate-x-1/2 -translate-y-1/2 items-start gap-[45px]">
          <div className="relative size-6 shrink-0">
            <div className="absolute inset-[10%_22.13%_9.74%_20.83%]">
              <img src="/popup/preview/nav-profile.svg" alt="" className="size-full max-w-none" />
            </div>
          </div>
          <div className="relative size-6 shrink-0">
            <img src="/popup/preview/nav-heart.svg" alt="" className="size-full max-w-none" />
          </div>
          <div className="relative size-6 shrink-0">
            <div className="absolute inset-[13.09%_14.11%_13.09%_14.1%]">
              <img src="/popup/preview/nav-buy.svg" alt="" className="size-full max-w-none" />
            </div>
          </div>
          <div className="relative size-6 shrink-0">
            <div className="absolute inset-[12.5%_12.5%_12.77%_12.5%]">
              <img src="/popup/preview/nav-category.svg" alt="" className="size-full max-w-none" />
            </div>
          </div>
          <div className="relative size-6 shrink-0">
            <img src="/popup/preview/nav-home.svg" alt="" className="size-full max-w-none" />
          </div>
        </div>
        <div className="absolute inset-[4.69%_12.53%_87.5%_86.13%]">
          <img src="/popup/preview/nav-badge.svg" alt="" className="size-full max-w-none" />
        </div>
      </div>
      <div className="relative h-[34px] bg-[#cccccc]">
        <div className="absolute bottom-2 left-[calc(50%+0.5px)] h-[5px] w-[134px] -translate-x-1/2 rounded-full bg-[#0b0712]" />
      </div>
    </div>
  );
}

function AppPopupPhone({ data }: { data: PopupFormData }) {
  const isMedium = data.popupType === "medium";
  const titleAlign = textAlignClass(data.textAlign);
  const btnPosition = buttonPositionClass(data.buttonTextAlign);

  return (
    <div className="relative h-[849px] w-[375px] max-w-full shrink-0 overflow-hidden rounded-[34px] border-[7px] border-solid border-[#d9d9d9] bg-white">
      <div className="absolute left-1/2 top-[44px] flex w-[343px] -translate-x-1/2 items-center justify-between px-4">
        <Image src="/popup/preview/search.svg" alt="" width={20} height={20} className="size-5" />
        <Image
          src="/popup/preview/store-logo.png"
          alt=""
          width={50}
          height={50}
          className="size-[50px] object-cover"
        />
        <Image src="/popup/preview/menu-icon.svg" alt="" width={20} height={20} className="size-5" />
      </div>

      <div className="absolute left-4 top-[105px] h-[127px] w-[341px] rounded-[13px] bg-[#f0f0f0]" />
      <div className="absolute left-4 top-[241px] h-[115px] w-[163.77px] rounded-[13px] bg-[#f0f0f0]" />
      <div className="absolute right-4 top-[241px] h-[115px] w-[163.77px] rounded-[13px] bg-[#f0f0f0]" />
      <div className="absolute left-[calc(50%+60.85px)] top-[382px] h-[15px] w-[108.647px] rounded-[30px] bg-[#6f008a]" />
      <div className="absolute left-4 top-[417px] flex w-[341px] justify-end gap-[10px] overflow-hidden">
        <Image
          src="/popup/preview/product-block.svg"
          alt=""
          width={264}
          height={135}
          className="h-[135px] w-[264px] shrink-0"
        />
        <Image
          src="/popup/preview/product-block.svg"
          alt=""
          width={264}
          height={135}
          className="h-[135px] w-[264px] shrink-0"
        />
      </div>

      <div className="absolute inset-x-0 top-0 bottom-[98px] z-[1] bg-[rgba(0,0,0,0.2)]" />

      <div
        className={`absolute z-[2] flex flex-col items-center bg-white transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isMedium
            ? "left-4 top-[184.5px] h-[480px] w-[343px] gap-4 rounded-2xl p-4"
            : "left-4 top-11 h-[681px] w-[343px] gap-4 rounded-2xl p-4"
        }`}
      >
        <div className="flex w-full shrink-0 items-start">
          <Image src="/popup/preview/popup-close.svg" alt="" width={24} height={24} className="size-6" />
        </div>

        <div className="flex w-full shrink-0 items-center justify-center">
          <p
            className={`w-full text-sm leading-5 ${titleAlign}`}
            style={{ color: data.textColor }}
          >
            {data.popupTitle || (isMedium ? "بوب اب مع اشعار - متوسط" : "بوب اب مع اشعار - كامل")}
          </p>
        </div>

        <div
          className={`relative w-full overflow-hidden rounded-[22px] bg-[#f9f9f9] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isMedium ? "h-[310px] shrink-0" : "min-h-0 flex-1"
          } ${data.popupImage ? "border-2 border-[#d9d9d9]" : ""}`}
        >
          {data.popupImage ? (
            <img
              src={data.popupImage}
              alt=""
              className="absolute inset-0 size-full object-contain"
            />
          ) : (
            <div className="relative size-full">
              <Image src="/popup/preview/popup-app-image.svg" alt="" fill className="object-contain" />
            </div>
          )}
        </div>

        <div className={`flex w-full shrink-0 ${btnPosition}`}>
          <button
            type="button"
            className="flex h-[46px] w-[131px] shrink-0 items-center justify-center rounded-lg px-3 text-sm leading-5"
            style={{ color: data.buttonTextColor, backgroundColor: data.buttonBgColor }}
          >
            {data.buttonText || "اضغط هنا"}
          </button>
        </div>
      </div>

      <PhoneBottomNav />
    </div>
  );
}

export function PreviewPanel({ data, className = "" }: PreviewPanelProps) {
  return (
    <div
      className={`min-w-0 items-center overflow-clip px-4 pb-12 pt-9 max-[949px]:justify-center max-[949px]:flex-none min-[950px]:min-w-0 min-[950px]:flex-1 min-[950px]:px-6 min-[950px]:pb-12 min-[950px]:pt-9 lg:px-[68px] lg:pb-[109px] ${className}`}
    >
      <div className="flex flex-col items-center justify-center gap-12 md:items-start md:gap-8 lg:gap-[147px]">
        <LockScreenPhone data={data} />
        <AppPopupPhone data={data} />
      </div>
    </div>
  );
}
