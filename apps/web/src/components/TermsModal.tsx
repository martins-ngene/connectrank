import React from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { ShieldCheck, Scale, AlertTriangle, Lock, Trash2, Info } from 'lucide-react';
import { SheetOverlay, SheetHeader, sheetContent } from './ui/Sheet';

interface TermsModalProps {
  isOpen: boolean;
  onClose: () => void;
  sessionId?: string | null;
  onPurgeSession?: () => void;
  isPurging?: boolean;
}

export const TermsModal: React.FC<TermsModalProps> = ({
  isOpen,
  onClose,
  sessionId,
  onPurgeSession,
  isPurging,
}) => {
  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <SheetOverlay />
        <Dialog.Content className={sheetContent('max-w-2xl max-h-[88vh]')} data-lenis-prevent>
          <SheetHeader
            sticky
            icon={<Scale className="size-[18px]" />}
            title="Terms of Service & GDPR Privacy Policy"
            description="Last Updated: September 2026 • Privacy-by-Design Specification"
          />

          <div className="space-y-4 px-5 py-5 text-[0.86rem] leading-relaxed text-ink/80 sm:px-7">
            <div className="space-y-3 rounded-3xl bg-paper-2/60 p-5 ring-1 ring-line">
              <div className="flex items-center gap-2 text-[0.92rem] font-medium text-ink">
                <span className="grid size-7 place-items-center rounded-full bg-mint/15 text-mint">
                  <ShieldCheck className="size-4" />
                </span>
                <span>1. Zero-Persistence Privacy Policy (GDPR Compliant)</span>
              </div>
              <p>
                We are committed to absolute data privacy. This application is engineered with a strict <strong className="font-medium text-ink">zero-persistence architecture</strong>:
              </p>
              <ul className="list-disc space-y-1.5 pl-5 text-ink/70 marker:text-flow">
                <li><strong className="font-medium text-ink">No User Accounts:</strong> You do not need to register, log in, or provide personal credentials.</li>
                <li><strong className="font-medium text-ink">Volatile RAM Processing Only:</strong> When you upload a LinkedIn <code className="font-mono text-flow">Connections.csv</code>, all profile parsing and vector embedding calculations occur purely in server RAM. No Personally Identifiable Information (PII) is ever written to disk, databases, or persistent object storage.</li>
                <li><strong className="font-medium text-ink">Automatic Expiration (TTL):</strong> Inactive sessions are automatically destroyed and garbage-collected from server memory after 30 minutes.</li>
                <li><strong className="font-medium text-ink">Right to Erasure (GDPR Article 17):</strong> You retain complete control over your data. Clicking the <strong className="font-medium text-ink">'Purge My Data'</strong> button located in the top navigation bar (or directly below) immediately and irreversibly purges your session and all vector indices from server memory.</li>
                <li><strong className="font-medium text-ink">No Third-Party AI Data Sharing:</strong> Embeddings are computed locally using open-source SentenceTransformers. Your LinkedIn network data is never sent to OpenAI, Anthropic, or external model providers.</li>
              </ul>

              <div className="mt-2 flex flex-col items-stretch justify-between gap-3 rounded-2xl bg-surface p-3.5 ring-1 ring-line sm:flex-row sm:items-center">
                <div className="flex min-w-0 items-center gap-2 text-[0.8rem]">
                  <Info className="size-4 shrink-0 text-flow" />
                  {sessionId ? (
                    <span>
                      <strong className="font-medium text-ink">Active Custom Session:</strong> Your uploaded profile data is currently resident in RAM.
                    </span>
                  ) : (
                    <span>
                      <strong className="font-medium text-ink">Current Mode: Demo Network</strong> (No personal data or uploaded CSV exists in memory).
                    </span>
                  )}
                </div>
                <button
                  onClick={() => {
                    onPurgeSession?.();
                    onClose();
                  }}
                  disabled={isPurging}
                  title="Purge session data from server RAM"
                  className={`flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-full px-4 text-[0.8rem] font-medium transition-all active:scale-95 ${
                    sessionId ? 'bg-rose text-white shadow-[0_10px_24px_-10px_rgba(240,80,110,0.8)] hover:brightness-110' : 'bg-ink/5 text-ink ring-1 ring-line hover:bg-ink/10'
                  }`}
                >
                  <Trash2 className="size-3.5" />
                  <span>{isPurging ? 'Purging...' : sessionId ? 'Purge My Data Now' : 'Purge My Data (Demo Mode)'}</span>
                </button>
              </div>
            </div>

            <div className="space-y-2.5 rounded-3xl bg-paper-2/60 p-5 ring-1 ring-line">
              <div className="flex items-center gap-2 text-[0.92rem] font-medium text-ink">
                <span className="grid size-7 place-items-center rounded-full bg-flow/10 text-flow">
                  <Lock className="size-4" />
                </span>
                <span>2. Acceptable Use & Outreach Etiquette</span>
              </div>
              <p>By using this tool to generate cold message recommendations:</p>
              <ul className="list-disc space-y-1.5 pl-5 text-ink/70 marker:text-flow">
                <li>You agree to use message drafts strictly for authentic professional networking, contract discovery, and career referral inquiries.</li>
                <li>You agree NOT to use this service for unsolicited bulk marketing, spamming, harassment, or violating LinkedIn's Professional Community Policies.</li>
                <li>You are solely responsible for reviewing and editing all message copy before sending it to your connections.</li>
              </ul>
            </div>

            <div className="space-y-2.5 rounded-3xl bg-paper-2/60 p-5 ring-1 ring-line">
              <div className="flex items-center gap-2 text-[0.92rem] font-medium text-ink">
                <span className="grid size-7 place-items-center rounded-full bg-butter/25 text-[#b07a00] dark:text-butter">
                  <AlertTriangle className="size-4" />
                </span>
                <span>3. Non-Affiliation Disclaimer</span>
              </div>
              <p className="text-ink/70">
                This project is an independent developer utility and is <strong className="font-medium text-ink">not affiliated with, sponsored by, authorized by, or endorsed by LinkedIn Corporation, Microsoft Corporation, or any of their subsidiaries</strong>. The term "LinkedIn" and associated marks are registered trademarks of LinkedIn Corporation.
              </p>
              <p className="text-ink/70">
                The software is provided "AS IS", without warranty of any kind, express or implied, including but not limited to the warranties of merchantability, fitness for a particular purpose, and noninfringement.
              </p>
            </div>
          </div>

          <div className="flex justify-end border-t border-line px-5 py-4 sm:px-7">
            <button onClick={onClose} className="h-11 rounded-full bg-solid px-6 text-[0.88rem] font-medium text-on-solid transition-transform active:scale-95">
              I Understand & Agree
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
