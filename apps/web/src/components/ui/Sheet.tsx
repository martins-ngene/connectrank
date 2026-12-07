import React, { type ReactNode } from 'react';
import clsx from 'clsx';
import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';

/** Shared Apple-style dialog sheet used by the upload, outreach and terms modals. */
export const SheetOverlay: React.FC = () => (
  <Dialog.Overlay className="ovl fixed inset-0 z-[60] bg-[#0b1220]/35 backdrop-blur-md dark:bg-black/60" />
);

export const sheetContent = (maxW: string) =>
  clsx(
    'dlg thin-scroll fixed top-1/2 left-1/2 z-[61] w-[94vw] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-[28px] bg-surface text-ink outline-none ring-1 ring-line shadow-[0_40px_120px_-30px_rgba(11,18,32,0.45)]',
    maxW,
  );

export const SheetHeader: React.FC<{ icon: ReactNode; title: string; description: ReactNode; sticky?: boolean }> = ({
  icon,
  title,
  description,
  sticky,
}) => (
  <div className={clsx('flex items-start justify-between gap-3 border-b border-line px-5 pt-5 pb-4 sm:px-7 sm:pt-6', sticky && 'sticky top-0 z-10 bg-surface/90 backdrop-blur-xl')}>
    <div className="flex min-w-0 items-center gap-3">
      <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-flow to-sky text-white shadow-[0_8px_20px_-8px_rgba(47,107,255,0.7)]">
        {icon}
      </span>
      <div className="min-w-0">
        <Dialog.Title className="truncate text-[1.08rem] font-medium tracking-[-0.02em] text-ink sm:text-[1.2rem]">{title}</Dialog.Title>
        <Dialog.Description className="truncate text-[0.78rem] text-muted">{description}</Dialog.Description>
      </div>
    </div>
    <Dialog.Close asChild>
      <button className="grid size-9 shrink-0 place-items-center rounded-full bg-ink/5 text-muted transition-colors hover:bg-ink/10 hover:text-ink" aria-label="Close">
        <X className="size-4" />
      </button>
    </Dialog.Close>
  </div>
);
