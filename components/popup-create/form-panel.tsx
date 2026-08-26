"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { targetPageOptions, type PopupFormData } from "./types";

type FormPanelProps = {
  data: PopupFormData;
  onChange: (updates: Partial<PopupFormData>) => void;
  onSave: () => void;
  onCancel: () => void;
  saving?: boolean;
  className?: string;
};

type FormErrors = Partial<Record<keyof PopupFormData, string>>;

const REQUIRED_MESSAGE = "هذا الحقل مطلوب";

function Label({
  children,
  required = false,
  size = "sm",
}: {
  children: React.ReactNode;
  required?: boolean;
  size?: "sm" | "md" | "lg";
}) {
  return (
    <label
      className={`mb-2 flex w-full items-center justify-end gap-1 text-[#1e293b] ${
        size === "lg"
          ? "text-base leading-4"
          : size === "md"
            ? "text-[15px] leading-4"
            : "text-sm leading-5"
      }`}
    >
      {required ? <span className="text-[#ff6c62]">*</span> : null}
      <span>{children}</span>
    </label>
  );
}

function FieldError({ message }: { message?: string }) {
  return (
    <div className={`reveal ${message ? "is-open" : ""}`}>
      <div className="reveal-inner">
        {message ? (
          <p className="mt-1 w-full text-right text-xs leading-4 text-[#ff6c62]">{message}</p>
        ) : null}
      </div>
    </div>
  );
}

function fieldBorder(error?: string) {
  return error ? "border-[#ff6c62]" : "border-[#d9d9d9]";
}

function TextInput({
  value,
  onChange,
  maxLength,
  placeholder,
  type = "text",
  error,
}: {
  value: string;
  onChange: (value: string) => void;
  maxLength?: number;
  placeholder?: string;
  type?: "text" | "number";
  error?: string;
}) {
  return (
    <div className="w-full">
      <div
        className={`relative flex h-[52px] items-center rounded-lg border bg-white transition-colors duration-300 ease-soft ${fieldBorder(error)}`}
      >
        {maxLength ? (
          <span className="pointer-events-none absolute top-1/2 left-4 z-10 -translate-y-1/2 text-[15px] text-[#bdbdbd]">
            {value.length}/{maxLength}
          </span>
        ) : null}
        <input
          type={type}
          dir="rtl"
          value={value}
          placeholder={placeholder}
          maxLength={maxLength}
          min={type === "number" ? 0 : undefined}
          onChange={(e) => onChange(e.target.value)}
          className={`h-full w-full border-0 bg-transparent px-4 text-right text-[15px] text-[#1e293b] outline-none placeholder:text-[#bdbdbd] ${
            maxLength ? "pl-16" : ""
          }`}
        />
      </div>
      <FieldError message={error} />
    </div>
  );
}

function TextArea({
  value,
  onChange,
  maxLength,
  error,
}: {
  value: string;
  onChange: (value: string) => void;
  maxLength?: number;
  error?: string;
}) {
  return (
    <div className="w-full">
      <div
        className={`relative flex min-h-[84px] items-start rounded-lg border bg-white transition-colors duration-300 ease-soft ${fieldBorder(error)}`}
      >
        {maxLength ? (
          <span className="pointer-events-none absolute top-4 left-4 z-10 text-[15px] text-[#bdbdbd]">
            {value.length}/{maxLength}
          </span>
        ) : null}
        <textarea
          dir="rtl"
          value={value}
          maxLength={maxLength}
          onChange={(e) => onChange(e.target.value)}
          className={`min-h-[84px] w-full resize-none border-0 bg-transparent p-4 text-right text-[15px] text-[#1e293b] outline-none placeholder:text-[#bdbdbd] ${
            maxLength ? "pl-16" : ""
          }`}
        />
      </div>
      <FieldError message={error} />
    </div>
  );
}

function RadioOption({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <button type="button" onClick={onChange} className="flex items-center gap-2">
      <span className="text-xs text-[#1e293b]">{label}</span>
      {checked ? (
        <Image src="/popup/radio-checked.svg" alt="" width={14} height={14} />
      ) : (
        <Image src="/popup/radio-unchecked.svg" alt="" width={14} height={14} />
      )}
    </button>
  );
}

function toColorPickerValue(value: string) {
  return /^#[0-9A-Fa-f]{6}$/.test(value) ? value : "#000000";
}

function ColorField({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const swatchColor = toColorPickerValue(value);

  return (
    <div className="flex h-[52px] items-center gap-1 [direction:ltr]">
      <label
        className="flex h-full w-[51px] shrink-0 cursor-pointer items-center justify-center rounded-lg border border-black p-4"
        style={{ backgroundColor: swatchColor }}
      >
        <input
          type="color"
          value={swatchColor}
          onChange={(e) => onChange(e.target.value)}
          className="sr-only"
        />
      </label>
      <div className="flex h-full flex-1 items-center rounded-lg border border-[#d9d9d9] bg-white px-4">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full border-0 bg-transparent text-right text-[15px] text-[#1e293b] outline-none"
          dir="ltr"
        />
      </div>
    </div>
  );
}

function AlignmentField({
  value,
  onChange,
}: {
  value: "left" | "center" | "right";
  onChange: (value: "left" | "center" | "right") => void;
}) {
  const selectedBg = "bg-[#f1eafe]";
  const idleBg = "bg-white";

  return (
    <div className="flex h-[52px] overflow-hidden rounded-lg border border-[#d9d9d9] [direction:ltr]">
      <button
        type="button"
        onClick={() => onChange("left")}
        className={`flex h-full flex-1 items-center justify-center border-r border-[#d9d9d9] ${
          value === "left" ? selectedBg : idleBg
        }`}
      >
        <Image src="/popup/align-side-new.svg" alt="" width={18} height={18} />
      </button>
      <button
        type="button"
        onClick={() => onChange("center")}
        className={`flex h-full flex-1 items-center justify-center ${
          value === "center" ? selectedBg : idleBg
        }`}
      >
        <Image src="/popup/align-center.svg" alt="" width={18} height={18} />
      </button>
      <button
        type="button"
        onClick={() => onChange("right")}
        className={`flex h-full flex-1 items-center justify-center border-l border-[#d9d9d9] ${
          value === "right" ? selectedBg : idleBg
        }`}
      >
        <Image src="/popup/align-side-new.svg" alt="" width={18} height={18} className="scale-x-[-1]" />
      </button>
    </div>
  );
}

function PopupTypeCard({
  type,
  label,
  selected,
  onSelect,
}: {
  type: "full" | "medium";
  label: string;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`flex flex-col items-center gap-2 rounded-lg border px-6 py-3 ${
        selected ? "border-[#6f008a] bg-white" : "border-[rgba(238,238,238,0.93)] bg-white"
      } ${type === "full" ? "w-[95px]" : ""}`}
    >
      <div className="flex h-[65px] w-[33px] items-center justify-center overflow-hidden rounded border border-[#6f008a] px-1 py-8">
        <div
          className={`w-full rounded-sm bg-[#6f008a] ${type === "full" ? "h-[57px]" : "h-[27px]"}`}
        />
      </div>
      <span className="text-sm text-[#1e293b]">{label}</span>
    </button>
  );
}

function formatDateTimeDisplay(value: string) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

function DateTimeField({
  value,
  onChange,
  error,
}: {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  function openPicker() {
    const input = inputRef.current;
    if (!input) return;
    if (typeof input.showPicker === "function") {
      input.showPicker();
      return;
    }
    input.focus();
    input.click();
  }

  return (
    <div className="w-full">
      <button
        type="button"
        onClick={openPicker}
        className={`relative flex h-[52px] w-full items-center justify-end gap-2 rounded-lg border bg-white px-4 transition-colors duration-300 ease-soft [direction:ltr] ${fieldBorder(error)}`}
      >
        <input
          ref={inputRef}
          type="datetime-local"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="pointer-events-none absolute inset-0 opacity-0"
          tabIndex={-1}
          aria-hidden
        />
        <span className="min-w-0 text-right text-xs leading-[17px] text-black">
          {formatDateTimeDisplay(value) || "اختر التاريخ والوقت"}
        </span>
        <Image src="/popup/calendar.svg" alt="" width={24} height={24} className="size-6 shrink-0" />
      </button>
      <FieldError message={error} />
    </div>
  );
}

function ImageUploadField({
  value,
  onChange,
  onFileChange,
}: {
  value: string;
  onChange: (value: string) => void;
  onFileChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div className="relative h-[103px] w-full rounded-lg border border-[#d9d9d9] bg-white">
      <label className="flex h-full cursor-pointer items-center justify-end gap-4 px-3 [direction:ltr]">
        <input type="file" accept="image/*" className="hidden" onChange={onFileChange} />
        <div className="flex min-w-0 flex-1 flex-col items-end gap-2 text-right [direction:rtl]">
          <p className="text-xs leading-4 text-[#1e293b]">إضغط هنا لرفع صورة</p>
          <p className="text-xs leading-4 text-[#949494]">
            يرجى تحميل صورة بصيغة ، PNG، JPG، GIF (بحد أقصى 800x400 بكسل).
          </p>
          {value ? (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                onChange("");
              }}
              className="text-xs text-[#6f008a]"
            >
              حذف
            </button>
          ) : null}
        </div>
        <div className="relative size-[90px] shrink-0 overflow-hidden rounded-[12px] bg-white">
          {value ? (
            <div className="size-full overflow-hidden rounded-[12px] border-2 border-[#6f008a]">
              <img src={value} alt="" className="size-full object-contain" />
            </div>
          ) : (
            <>
              <Image
                src="/popup/app-upload-thumb.png"
                alt=""
                width={90}
                height={90}
                className="size-full object-cover"
              />
              <span className="pointer-events-none absolute left-1/2 top-1/2 flex size-[15px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[3px] bg-[#6f008a]">
                <Image src="/popup/upload.svg" alt="" width={9} height={9} />
              </span>
            </>
          )}
        </div>
      </label>
    </div>
  );
}

function TargetPagesSelect({
  value,
  onChange,
  error,
}: {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}) {
  const selectRef = useRef<HTMLSelectElement>(null);

  function openSelect() {
    const select = selectRef.current;
    if (!select) return;
    select.focus();
    if (typeof select.showPicker === "function") {
      select.showPicker();
    }
  }

  return (
    <div className="w-full">
      <div
        className={`relative flex h-[52px] items-center gap-4 rounded-lg border bg-white px-4 transition-colors duration-300 ease-soft [direction:ltr] ${fieldBorder(error)}`}
      >
        <button
          type="button"
          onClick={openSelect}
          className="flex h-[5px] w-2 shrink-0 items-center justify-center"
          aria-label="فتح القائمة"
        >
          <Image src="/popup/select-arrow.svg" alt="" width={8} height={5} className="h-[5px] w-2" />
        </button>
        <select
          ref={selectRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="min-w-0 flex-1 cursor-pointer border-0 bg-transparent text-right text-[16px] leading-[17px] text-black outline-none"
        >
          {targetPageOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
      <FieldError message={error} />
    </div>
  );
}

function DisplayDurationField({
  value,
  onChange,
  error,
}: {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}) {
  const current = Number.parseInt(value || "0", 10) || 0;

  function changeBy(step: number) {
    const next = Math.max(0, current + step);
    onChange(String(next));
  }

  return (
    <div className="w-full">
      <div className="flex items-center justify-end gap-0.5">
        <div
          className={`flex h-8 items-center gap-2 rounded-lg border bg-white px-4 transition-colors duration-300 ease-soft [direction:ltr] ${fieldBorder(error)}`}
        >
          <input
            type="number"
            value={value}
            min={0}
            onChange={(e) => onChange(e.target.value)}
            className="w-8 border-0 bg-transparent text-right text-xs text-[#1e293b] outline-none"
          />
          <div className="relative h-[15px] w-[13px] shrink-0">
            <Image src="/popup/duration-arrow.svg" alt="" width={13} height={15} className="pointer-events-none" />
            <button
              type="button"
              onClick={() => changeBy(1)}
              className="absolute inset-x-0 top-0 h-1/2"
              aria-label="زيادة المدة"
            />
            <button
              type="button"
              onClick={() => changeBy(-1)}
              className="absolute inset-x-0 bottom-0 h-1/2"
              aria-label="تقليل المدة"
            />
          </div>
        </div>
        <div className="flex h-8 items-center rounded-lg border border-[#d9d9d9] bg-white px-4">
          <span className="text-xs text-[#1e293b]">ثانية</span>
        </div>
      </div>
      <FieldError message={error} />
    </div>
  );
}

export function FormPanel({
  data,
  onChange,
  onSave,
  onCancel,
  saving = false,
  className = "",
}: FormPanelProps) {
  const [errors, setErrors] = useState<FormErrors>({});
  const formRef = useRef<HTMLDivElement>(null);

  function clearError(field: keyof PopupFormData) {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  function update(field: keyof PopupFormData, value: string) {
    clearError(field);
    onChange({ [field]: value });
  }

  function handleImageChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    onChange({ popupImage: URL.createObjectURL(file) });
  }

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (!data.notificationTitle.trim()) next.notificationTitle = REQUIRED_MESSAGE;
    if (!data.notificationText.trim()) next.notificationText = REQUIRED_MESSAGE;
    if (!data.popupTitle.trim()) next.popupTitle = REQUIRED_MESSAGE;
    if (!data.buttonText.trim()) next.buttonText = REQUIRED_MESSAGE;
    if (!data.targetPages.trim()) next.targetPages = REQUIRED_MESSAGE;
    if (!data.displayDuration.trim()) next.displayDuration = REQUIRED_MESSAGE;
    if (data.startType === "scheduled" && !data.startDate.trim()) {
      next.startDate = REQUIRED_MESSAGE;
    }
    if (data.endType === "scheduled" && !data.endDate.trim()) {
      next.endDate = REQUIRED_MESSAGE;
    }
    return next;
  }

  function handleSaveClick() {
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) {
      requestAnimationFrame(() => {
        const firstError = formRef.current?.querySelector("[data-field-error='true']");
        firstError?.scrollIntoView({ behavior: "smooth", block: "center" });
      });
      return;
    }
    onSave();
  }

  return (
    <div
      ref={formRef}
      className={`w-full flex-col gap-12 p-4 min-[950px]:min-w-0 min-[950px]:flex-1 min-[950px]:p-[18px] lg:max-w-[528px] ${className}`}
    >
      <div className="flex w-full flex-col items-center gap-[18px]">
        <div className="w-full max-w-[470px] rounded-lg bg-[#f9f9f9] p-4">
          <div className="flex flex-col items-end gap-4">
            <div className="w-full" data-field-error={errors.notificationTitle ? "true" : undefined}>
              <Label required size="md">
                عنوان الاشعار
              </Label>
              <TextInput
                value={data.notificationTitle}
                onChange={(v) => update("notificationTitle", v)}
                maxLength={30}
                error={errors.notificationTitle}
              />
            </div>
            <div className="w-full">
              <Label size="md">العنوان الفرعي</Label>
              <TextInput
                value={data.notificationSubtitle}
                onChange={(v) => update("notificationSubtitle", v)}
                maxLength={30}
              />
              <div className="mt-2 flex items-center justify-end gap-1">
                <span className="text-xs text-[#414454]">للايفون فقط</span>
                <Image src="/popup/about.svg" alt="" width={18} height={18} className="block size-[18px] shrink-0" />
              </div>
            </div>
            <div className="w-full" data-field-error={errors.notificationText ? "true" : undefined}>
              <Label required size="md">
                نص الاشعار
              </Label>
              <TextArea
                value={data.notificationText}
                onChange={(v) => update("notificationText", v)}
                maxLength={4000}
                error={errors.notificationText}
              />
            </div>
          </div>
        </div>

        <div className="w-full max-w-[470px]">
          <Label>نوع البوب اب</Label>
          <div className="mt-2 flex items-center justify-end gap-6">
            <PopupTypeCard
              type="full"
              label="كامل"
              selected={data.popupType === "full"}
              onSelect={() => onChange({ popupType: "full" })}
            />
            <PopupTypeCard
              type="medium"
              label="متوسط"
              selected={data.popupType === "medium"}
              onSelect={() => onChange({ popupType: "medium" })}
            />
          </div>
        </div>

        <div className="w-full max-w-[470px] rounded-lg bg-[#f9f9f9] p-4">
          <div className="flex flex-col items-end gap-4">
            <div className="w-full" data-field-error={errors.popupTitle ? "true" : undefined}>
              <Label required>العنوان</Label>
              <TextInput
                value={data.popupTitle}
                onChange={(v) => update("popupTitle", v)}
                maxLength={30}
                error={errors.popupTitle}
              />
            </div>
            <div className="flex w-full items-start justify-between gap-4 max-lg:flex-col">
              <div className="w-full lg:w-[200px]">
                <Label size="md">محاذاة النص</Label>
                <AlignmentField
                  value={data.textAlign}
                  onChange={(v) => onChange({ textAlign: v })}
                />
              </div>
              <div className="w-full lg:w-[229px]">
                <Label size="md">لون النص</Label>
                <ColorField value={data.textColor} onChange={(v) => update("textColor", v)} />
              </div>
            </div>
          </div>
        </div>

        <div className="w-full max-w-[470px]">
          <Label>صورة</Label>
          <ImageUploadField
            value={data.popupImage}
            onChange={(v) => update("popupImage", v)}
            onFileChange={handleImageChange}
          />
        </div>

        <div className="w-full max-w-[470px] rounded-lg bg-[#f9f9f9] p-4">
          <div className="flex flex-col items-end gap-4">
            <div className="w-full" data-field-error={errors.buttonText ? "true" : undefined}>
              <Label required size="lg">
                نص الزر
              </Label>
              <TextInput
                value={data.buttonText}
                onChange={(v) => update("buttonText", v)}
                maxLength={30}
                error={errors.buttonText}
              />
            </div>
            <div className="flex w-full items-start justify-between gap-4 max-lg:flex-col">
              <div className="w-full lg:w-[200px]">
                <Label size="md">محاذاة النص</Label>
                <AlignmentField
                  value={data.buttonTextAlign}
                  onChange={(v) => onChange({ buttonTextAlign: v })}
                />
              </div>
              <div className="w-full lg:w-[229px]">
                <Label size="md">لون النص</Label>
                <ColorField
                  value={data.buttonTextColor}
                  onChange={(v) => update("buttonTextColor", v)}
                />
              </div>
            </div>
            <div className="flex w-full justify-end">
              <div className="w-full lg:w-[229px]">
                <Label size="md">لون الخلفية</Label>
                <ColorField
                  value={data.buttonBgColor}
                  onChange={(v) => update("buttonBgColor", v)}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="w-full max-w-[470px]" data-field-error={errors.targetPages ? "true" : undefined}>
          <Label required>الصفحات المستهدفة</Label>
          <TargetPagesSelect
            value={data.targetPages}
            onChange={(v) => update("targetPages", v)}
            error={errors.targetPages}
          />
        </div>

        <div className="w-full max-w-[470px] rounded-lg bg-[#f9f9f9] p-4">
          <div data-field-error={errors.displayDuration ? "true" : undefined}>
            <Label required>مدة العرض</Label>
            <DisplayDurationField
              value={data.displayDuration}
              onChange={(v) => update("displayDuration", v)}
              error={errors.displayDuration}
            />
          </div>
        </div>

        <div className="w-full max-w-[470px] rounded-lg bg-[#f9f9f9] p-4">
          <p className="mb-4 w-full text-center text-base leading-6 text-[#1e293b]">الجدولة</p>
          <div className="flex flex-col items-end gap-4">
            <div className="w-full">
              <Label required>بداية العرض</Label>
              <div className="mt-2 flex flex-wrap justify-end gap-4">
                <RadioOption
                  label="وقت محدد"
                  checked={data.startType === "scheduled"}
                  onChange={() => {
                    clearError("startDate");
                    onChange({ startType: "scheduled" });
                  }}
                />
                <RadioOption
                  label="فورًا"
                  checked={data.startType === "immediate"}
                  onChange={() => {
                    clearError("startDate");
                    onChange({ startType: "immediate" });
                  }}
                />
              </div>
              <div className={`reveal ${data.startType === "scheduled" ? "is-open" : ""}`}>
                <div className="reveal-inner">
                  <div className="mt-4" data-field-error={errors.startDate ? "true" : undefined}>
                    <DateTimeField
                      value={data.startDate}
                      onChange={(v) => update("startDate", v)}
                      error={errors.startDate}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full">
              <Label required size="lg">
                نهاية العرض
              </Label>
              <div className="mt-2 flex flex-wrap justify-end gap-4">
                <RadioOption
                  label="وقت محدد"
                  checked={data.endType === "scheduled"}
                  onChange={() => {
                    clearError("endDate");
                    onChange({ endType: "scheduled" });
                  }}
                />
                <RadioOption
                  label="العرض بشكل دائم"
                  checked={data.endType === "permanent"}
                  onChange={() => {
                    clearError("endDate");
                    onChange({ endType: "permanent" });
                  }}
                />
              </div>
              <div className={`reveal ${data.endType === "scheduled" ? "is-open" : ""}`}>
                <div className="reveal-inner">
                  <div className="mt-4" data-field-error={errors.endDate ? "true" : undefined}>
                    <DateTimeField
                      value={data.endDate}
                      onChange={(v) => update("endDate", v)}
                      error={errors.endDate}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full">
              <Label required size="lg">
                كم مرة تريد عرض هذا البوب اب؟
              </Label>
              <div className="mt-2 flex flex-wrap justify-end gap-4">
                <RadioOption
                  label="في كل مرة يتم فيها فتح التطبيق بعد اغلاقه بشكل كامل"
                  checked={data.frequency === "everyOpen"}
                  onChange={() => onChange({ frequency: "everyOpen" })}
                />
                <RadioOption
                  label="مرة واحدة فقط"
                  checked={data.frequency === "once"}
                  onChange={() => onChange({ frequency: "once" })}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center gap-[10px] pb-4">
        <button
          type="button"
          onClick={handleSaveClick}
          disabled={saving}
          className="h-[46px] w-[131px] rounded-lg bg-[#6f008a] text-sm text-white disabled:opacity-60"
        >
          {saving ? "جاري الحفظ..." : "حفظ"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="h-[46px] w-[131px] rounded-lg bg-[rgba(109,36,245,0.05)] text-sm text-[#6f008a]"
        >
          تراجع
        </button>
      </div>
    </div>
  );
}
