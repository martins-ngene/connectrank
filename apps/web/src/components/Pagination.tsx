import React from 'react';
import clsx from 'clsx';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
}

const navBtn =
  'grid size-8 place-items-center rounded-full text-ink/70 ring-1 ring-line transition-colors hover:bg-ink/5 hover:text-ink disabled:pointer-events-none disabled:opacity-30';

export const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, totalItems, pageSize, onPageChange }) => {
  if (totalPages <= 1) return null;

  const startItem = (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalItems);

  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const maxVisible = 5;
    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (currentPage > 3) pages.push('...');
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);
      for (let i = start; i <= end; i++) if (!pages.includes(i)) pages.push(i);
      if (currentPage < totalPages - 2) pages.push('...');
      if (!pages.includes(totalPages)) pages.push(totalPages);
    }
    return pages;
  };

  return (
    <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
      <div className="font-mono text-[0.72rem] text-muted">
        Showing <span className="text-ink">{startItem}</span>–<span className="text-ink">{endItem}</span> of{' '}
        <span className="text-flow">{totalItems}</span> connections
      </div>

      <div className="flex items-center gap-1" role="navigation" aria-label="Pagination Navigation">
        <button onClick={() => onPageChange(1)} disabled={currentPage === 1} aria-label="Go to first page" className={navBtn}>
          <ChevronsLeft className="size-4" />
        </button>
        <button onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1} aria-label="Go to previous page" className={navBtn}>
          <ChevronLeft className="size-4" />
        </button>

        <div className="mx-1 flex items-center gap-0.5 rounded-full bg-ink/[0.04] p-0.5">
          {getPageNumbers().map((num, i) => {
            if (num === '...') {
              return (
                <span key={`ellipsis-${i}`} className="px-1.5 text-[0.75rem] text-muted select-none">
                  …
                </span>
              );
            }
            const pageNumber = num as number;
            const isActive = pageNumber === currentPage;
            return (
              <button
                key={pageNumber}
                onClick={() => onPageChange(pageNumber)}
                aria-current={isActive ? 'page' : undefined}
                aria-label={`Page ${pageNumber}`}
                className={clsx(
                  'grid size-7 place-items-center rounded-full text-[0.75rem] font-medium tabular-nums transition-all duration-300',
                  isActive ? 'bg-flow text-white shadow-[0_6px_16px_-6px_rgba(47,107,255,0.8)]' : 'text-muted hover:text-ink',
                )}
              >
                {pageNumber}
              </button>
            );
          })}
        </div>

        <button onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages} aria-label="Go to next page" className={navBtn}>
          <ChevronRight className="size-4" />
        </button>
        <button onClick={() => onPageChange(totalPages)} disabled={currentPage === totalPages} aria-label="Go to last page" className={navBtn}>
          <ChevronsRight className="size-4" />
        </button>
      </div>
    </div>
  );
};
