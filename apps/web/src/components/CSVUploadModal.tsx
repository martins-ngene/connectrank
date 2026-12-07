import React, { useState, useRef } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { UploadCloud, ShieldCheck, FileSpreadsheet, AlertCircle, HelpCircle } from 'lucide-react';
import { SheetOverlay, SheetHeader, sheetContent } from './ui/Sheet';
import { uploadConnectionsCSV } from '../services/api';
import { UploadResponse } from '../types';
import * as Sentry from '@sentry/react';

interface CSVUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUploadSuccess: (res: UploadResponse) => void;
}

export const CSVUploadModal: React.FC<CSVUploadModalProps> = ({
  isOpen,
  onClose,
  onUploadSuccess,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showGuide, setShowGuide] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (file: File) => {
    if (!file.name.toLowerCase().endsWith('.csv')) {
      setError('Please upload a valid .csv file exported from LinkedIn.');
      return;
    }
    setError(null);
    setIsUploading(true);
    try {
      const res = await uploadConnectionsCSV(file);
      onUploadSuccess(res);
      onClose();
    } catch (err: any) {
      if (import.meta.env.VITE_SENTRY_DSN) {
        Sentry.captureException(err);
      }
      setError(err.message || 'Failed to parse CSV. Please ensure it is a valid LinkedIn export.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <SheetOverlay />
        <Dialog.Content className={sheetContent('max-w-xl max-h-[90vh]')} data-lenis-prevent>
          <SheetHeader
            icon={<FileSpreadsheet className="size-[18px]" />}
            title="Upload LinkedIn Connections"
            description="Analyze your personal network in an ephemeral, private session"
          />

          <div className="px-5 py-5 sm:px-7">
            <div className="flex items-start gap-3 rounded-2xl bg-mint/10 p-4 text-[0.8rem] leading-relaxed text-ink/80 ring-1 ring-mint/25">
              <ShieldCheck className="mt-0.5 size-5 shrink-0 text-mint" />
              <div>
                <span className="block font-medium text-ink">Strict GDPR Zero-Persistence Guarantee</span>
                Your file is processed purely in volatile RAM. No PII (names, companies, contacts) is ever stored to disk or database. Auto-purged after 30 minutes or immediately upon clicking 'Purge My Data'.
              </div>
            </div>

            {error && (
              <div className="mt-3 flex items-center gap-2 rounded-2xl bg-rose/10 p-3 text-[0.8rem] text-rose ring-1 ring-rose/25">
                <AlertCircle className="size-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && fileInputRef.current?.click()}
              role="button"
              tabIndex={0}
              aria-label="Choose a Connections.csv file to upload"
              className={`group relative mt-4 flex cursor-pointer flex-col items-center justify-center gap-4 overflow-hidden rounded-[24px] border-2 border-dashed p-8 text-center transition-all duration-500 sm:p-10 ${
                isDragging ? 'scale-[0.99] border-flow bg-flow/8' : 'border-line bg-paper-2/60 hover:border-flow/50'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".csv"
                className="hidden"
                onChange={(e) => {
                  if (e.target.files && e.target.files.length > 0) handleFile(e.target.files[0]);
                }}
              />
              <span className="relative grid size-16 place-items-center">
                <span className={`absolute inset-0 rounded-full bg-flow/20 ${isUploading || isDragging ? 'animate-ping' : ''}`} />
                <span className="relative grid size-16 place-items-center rounded-full bg-gradient-to-br from-flow to-sky text-white shadow-[0_14px_30px_-10px_rgba(47,107,255,0.7)] transition-transform duration-700 ease-[var(--ease-apple)] group-hover:-translate-y-1">
                  <UploadCloud className="size-7" />
                </span>
              </span>
              <div>
                <p className="text-[0.95rem] font-medium tracking-[-0.01em] text-ink">
                  {isUploading ? 'Encoding vectors in RAM...' : 'Drop your Connections.csv here or click to browse'}
                </p>
                <p className="mt-1 font-mono text-[0.72rem] text-muted">Standard LinkedIn data export archive (.csv) up to 15MB</p>
              </div>
              {isUploading && (
                <div className="h-1.5 w-48 overflow-hidden rounded-full bg-ink/10">
                  <div className="h-full w-1/2 animate-[marquee_1.2s_linear_infinite] rounded-full bg-gradient-to-r from-flow to-sky" />
                </div>
              )}
            </div>

            <div className="mt-5 border-t border-line pt-4">
              <button onClick={() => setShowGuide(!showGuide)} className="flex items-center gap-1.5 text-[0.8rem] font-medium text-flow" aria-expanded={showGuide}>
                <HelpCircle className="size-4" />
                <span>How do I export my Connections.csv from LinkedIn?</span>
              </button>
              {showGuide && (
                <ol className="animate-fade-in mt-3 space-y-2 rounded-2xl bg-paper-2/60 p-4 text-[0.8rem] text-ink/80 ring-1 ring-line">
                  <li>1. Go to LinkedIn → <strong className="font-medium text-ink">Settings &amp; Privacy</strong>.</li>
                  <li>2. Select <strong className="font-medium text-ink">Data Privacy</strong> in the left sidebar.</li>
                  <li>3. Click <strong className="font-medium text-ink">Get a copy of your data</strong>.</li>
                  <li>4. Check <strong className="font-medium text-ink">Connections</strong> and click <strong className="font-medium text-ink">Request archive</strong>.</li>
                  <li>5. Download the zip archive from LinkedIn's email and extract <code className="font-mono text-flow">Connections.csv</code>.</li>
                </ol>
              )}
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
