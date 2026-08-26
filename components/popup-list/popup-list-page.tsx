"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import {
  deletePopup,
  getPopupLabel,
  getPopups,
  togglePopup,
  type PopupRecord,
} from "@/lib/popup-storage";
import { Pagination } from "./pagination";

function ToggleSwitch({ enabled, onChange }: { enabled: boolean; onChange: (value: boolean) => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      onClick={() => onChange(!enabled)}
      className={`relative h-5 w-[43px] shrink-0 rounded-full transition-colors duration-300 ease-soft ${
        enabled ? "bg-[#6f008a]" : "bg-[#d9d9d9]"
      }`}
    >
      <span
        className={`absolute top-0.5 size-4 rounded-full bg-white shadow transition-transform duration-300 ease-soft ${
          enabled ? "left-[23px]" : "left-0.5"
        }`}
      />
    </button>
  );
}

function DesktopRow({
  item,
  onToggle,
  onDelete,
}: {
  item: PopupRecord;
  onToggle: (enabled: boolean) => void;
  onDelete: () => void;
}) {
  return (
    <div className="flex items-center justify-between bg-[#fcfcfc] px-4 py-6">
      <p className="text-xs text-black">{getPopupLabel(item)}</p>
      <div className="flex items-center gap-4 [direction:ltr]">
        <Link href={`/popup/edit/${item.id}`}>
          <Image src="/popup/list/edit.svg" alt="تعديل" width={24} height={24} />
        </Link>
        <button type="button" onClick={onDelete}>
          <Image src="/popup/list/delete.svg" alt="حذف" width={24} height={24} />
        </button>
        <span className="text-xs text-black">{item.enabled ? "مفعل" : "غير مفعل"}</span>
        <ToggleSwitch enabled={item.enabled} onChange={onToggle} />
      </div>
    </div>
  );
}

function MobileRow({
  item,
  onToggle,
  onDelete,
}: {
  item: PopupRecord;
  onToggle: (enabled: boolean) => void;
  onDelete: () => void;
}) {
  return (
    <div className="flex flex-col gap-4 bg-[#fcfcfc] p-4">
      <div className="flex items-center justify-between">
        <p className="text-xs text-black">{getPopupLabel(item)}</p>
        <ToggleSwitch enabled={item.enabled} onChange={onToggle} />
      </div>
      <div className="flex items-center gap-4 [direction:ltr]">
        <Link href={`/popup/edit/${item.id}`}>
          <Image src="/popup/list/edit.svg" alt="تعديل" width={24} height={24} />
        </Link>
        <button type="button" onClick={onDelete}>
          <Image src="/popup/list/delete.svg" alt="حذف" width={24} height={24} />
        </button>
      </div>
    </div>
  );
}

export function PopupListPage() {
  const [items, setItems] = useState<PopupRecord[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  function loadItems() {
    setItems(getPopups());
  }

  useEffect(() => {
    loadItems();
  }, []);

  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const paginatedItems = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return items.slice(start, start + pageSize);
  }, [items, currentPage, pageSize]);

  function handleToggle(id: string, enabled: boolean) {
    togglePopup(id, enabled);
    loadItems();
  }

  function handleDelete(id: string) {
    deletePopup(id);
    loadItems();
    toast.success("تم الحذف بنجاح");
  }

  function handlePageSizeChange(size: number) {
    setPageSize(size);
    setCurrentPage(1);
  }

  return (
    <div className="flex flex-1 flex-col gap-[10px] bg-[#f9f9f9] px-4 pt-[10px] md:px-[38px]">
      <div className="shrink-0 rounded-lg bg-white p-4">
        <div className="flex h-[46px] items-center justify-between">
          <h1 className="text-base font-semibold text-[#1e293b] md:text-2xl md:leading-8">
            البوب اب مع إشعار
          </h1>
          <Link
            href="/popup/create"
            className="flex h-[46px] items-center gap-1 rounded-lg bg-[#6f008a] px-4 text-sm text-white no-underline"
          >
            <Image src="/popup/list/plus.svg" alt="" width={20} height={20} />
            <span>إنشاء جديد</span>
          </Link>
        </div>
      </div>

      <div className="flex min-h-0 flex-1 flex-col rounded-lg bg-white p-4">
        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 py-16 text-center">
            <p className="text-sm text-[#414454]">لا يوجد بوب اب حتى الآن</p>
            <Link
              href="/popup/create"
              className="flex h-[46px] items-center gap-1 rounded-lg bg-[#6f008a] px-4 text-sm text-white no-underline"
            >
              <Image src="/popup/list/plus.svg" alt="" width={20} height={20} />
              <span>إنشاء جديد</span>
            </Link>
          </div>
        ) : (
          <>
            <div className="flex flex-1 flex-col gap-4">
              {paginatedItems.map((item) => (
                <div key={item.id}>
                  <div className="hidden sm:block">
                    <DesktopRow
                      item={item}
                      onToggle={(enabled) => handleToggle(item.id, enabled)}
                      onDelete={() => handleDelete(item.id)}
                    />
                  </div>
                  <div className="sm:hidden">
                    <MobileRow
                      item={item}
                      onToggle={(enabled) => handleToggle(item.id, enabled)}
                      onDelete={() => handleDelete(item.id)}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-auto shrink-0">
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                pageSize={pageSize}
                totalItems={items.length}
                onPageChange={setCurrentPage}
                onPageSizeChange={handlePageSizeChange}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
