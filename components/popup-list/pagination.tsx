import Image from "next/image";

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalItems: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
};

const PAGE_SIZE_OPTIONS = Array.from({ length: 50 }, (_, index) => index + 1);

function getVisiblePages(currentPage: number, totalPages: number) {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  let start = Math.max(1, currentPage - 2);
  const end = Math.min(totalPages, start + 4);
  start = Math.max(1, end - 4);

  return Array.from({ length: end - start + 1 }, (_, index) => start + index);
}

export function Pagination({
  currentPage,
  totalPages,
  pageSize,
  onPageChange,
  onPageSizeChange,
}: PaginationProps) {
  const pages = getVisiblePages(currentPage, totalPages);

  return (
    <div className="flex w-full flex-col items-center gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-2 text-sm text-[#8b909a]">
        <span>عرض</span>
        <div className="relative flex h-7 w-[46px] items-center justify-center rounded-md border border-[#d7d7d7] bg-white">
          <select
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            className="h-full w-full cursor-pointer appearance-none bg-transparent text-center text-sm text-[#23272e] outline-none"
          >
            {PAGE_SIZE_OPTIONS.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
          <Image
            src="/popup/list/chevron-down.svg"
            alt=""
            width={16}
            height={16}
            className="pointer-events-none absolute left-0.5"
          />
        </div>
        <span>من 50</span>
      </div>

      <div className="flex items-center gap-[2px]">
        <button
          type="button"
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          className="flex h-7 w-7 items-center justify-center rounded bg-[#f1f2f6] disabled:opacity-40"
        >
          <Image src="/popup/list/chevron-right.svg" alt="" width={16} height={16} />
        </button>
        {pages.map((page) => (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange(page)}
            className={`flex h-7 w-7 items-center justify-center rounded text-xs ${
              page === currentPage
                ? "bg-[#6f008a] text-white shadow-[0px_2px_2px_rgba(165,163,174,0.3)]"
                : "bg-[#f1f2f6] text-[#8b909a]"
            }`}
          >
            {page}
          </button>
        ))}
        <button
          type="button"
          disabled={currentPage === totalPages || totalPages === 0}
          onClick={() => onPageChange(currentPage + 1)}
          className="flex h-7 w-7 items-center justify-center rounded bg-[#f1f2f6] disabled:opacity-40"
        >
          <Image src="/popup/list/chevron-left.svg" alt="" width={16} height={16} />
        </button>
      </div>
    </div>
  );
}
