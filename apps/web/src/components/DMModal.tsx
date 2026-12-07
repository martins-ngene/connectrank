import React, { useState, useEffect } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { Copy, Check, MessageSquare, ExternalLink, Sparkles } from 'lucide-react';
import { SheetOverlay, SheetHeader, sheetContent } from './ui/Sheet';
import { Candidate, DMTemplate } from '../types';

interface DMModalProps {
  candidate: Candidate | null;
  pitch: string;
  isOpen: boolean;
  onClose: () => void;
}

const TEMPLATES: DMTemplate[] = [
  {
    id: 'decision-maker',
    name: 'Direct Pitch (Decision Makers)',
    description: 'High-impact outreach tailored for Founders, CTOs, and VPs.',
    generateText: (c, pitch) => {
      const firstName = c.name.split(' ')[0] || 'there';
      return `Hi ${firstName},

I noticed your work leading engineering initiatives at ${c.company}.

I'm a ${pitch} with hands-on experience delivering scalable systems. I've been following what ${c.company} is building and would love to see if you have any engineering bottlenecks where an experienced contributor could make an immediate impact.

Open to a brief 10-minute sync this week to connect?

Best,
[Your Name]`;
    },
  },
  {
    id: 'peer-referral',
    name: 'Peer / Referral Inquiry',
    description: 'Casual, peer-to-peer approach for Leads and Senior Engineers.',
    generateText: (c, pitch) => {
      const firstName = c.name.split(' ')[0] || 'there';
      return `Hey ${firstName},

Saw that you're working as ${c.position} at ${c.company}—impressive stack and growth!

I specialize as a ${pitch}. I'm exploring new engineering challenges and wanted to reach out directly to someone on the ground. How do you enjoy the engineering culture at ${c.company}? 

Would love to grab a quick virtual coffee if your schedule allows.

Cheers,
[Your Name]`;
    },
  },
  {
    id: 'freelance-contract',
    name: 'Consulting / Gig Offer',
    description: 'Focused on ad-hoc contract or freelance bandwidth.',
    generateText: (c, pitch) => {
      const firstName = c.name.split(' ')[0] || 'there';
      return `Hi ${firstName},

Hope all is well at ${c.company}!

I'm currently taking on selective freelance / advisory projects as a ${pitch}. If your team at ${c.company} is tackling any upcoming roadmap sprints or infrastructure optimizations that need specialized firepower without full-time onboarding lag, I'd love to assist.

Let me know if you'd be open to reviewing a portfolio of recent deliverables.

Best regards,
[Your Name]`;
    },
  },
];

export const DMModal: React.FC<DMModalProps> = ({
  candidate,
  pitch,
  isOpen,
  onClose,
}) => {
  const [selectedTemplateId, setSelectedTemplateId] = useState('decision-maker');
  const [message, setMessage] = useState('');
  const [isCopied, setIsCopied] = useState(false);

  // Auto-select best template depending on seniority
  useEffect(() => {
    if (!candidate) return;
    if (candidate.seniority_tier === 'Direct Decision Maker') {
      setSelectedTemplateId('decision-maker');
    } else {
      setSelectedTemplateId('peer-referral');
    }
  }, [candidate]);

  // Update text when template or candidate changes
  useEffect(() => {
    if (!candidate) return;
    const template = TEMPLATES.find((t) => t.id === selectedTemplateId) || TEMPLATES[0];
    setMessage(template.generateText(candidate, pitch));
    setIsCopied(false);
  }, [candidate, pitch, selectedTemplateId]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2500);
    } catch (e) {
      console.error('Failed to copy', e);
    }
  };

  if (!candidate) return null;

  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <SheetOverlay />
        <Dialog.Content className={sheetContent('max-w-2xl max-h-[90vh]')} data-lenis-prevent>
          <SheetHeader
            icon={<MessageSquare className="size-[18px]" />}
            title="Personalized Cold DM Generator"
            description={`Target: ${candidate.name} (${candidate.position} at ${candidate.company})`}
          />

          <div className="px-5 py-5 sm:px-7">
            <p className="eyebrow mb-3">Strategy</p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {TEMPLATES.map((tmpl) => {
                const active = selectedTemplateId === tmpl.id;
                return (
                  <button
                    key={tmpl.id}
                    onClick={() => setSelectedTemplateId(tmpl.id)}
                    aria-pressed={active}
                    className={`rounded-2xl p-3 text-left ring-1 transition-all duration-300 ${
                      active ? 'bg-flow/8 ring-2 ring-flow' : 'bg-paper-2/60 ring-line hover:ring-ink/20'
                    }`}
                  >
                    <div className={`text-[0.8rem] font-medium ${active ? 'text-flow' : 'text-ink'}`}>{tmpl.name}</div>
                    <div className="mt-1 line-clamp-2 text-[0.7rem] leading-snug text-muted">{tmpl.description}</div>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 mb-2 flex items-center justify-between">
              <span className="eyebrow">Draft message</span>
              <span className="flex items-center gap-1 text-[0.72rem] text-flow">
                <Sparkles className="size-3" />
                Customizable
              </span>
            </div>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={9}
              className="thin-scroll w-full resize-none rounded-2xl bg-paper-2/70 p-4 font-mono text-[0.8rem] leading-[1.7] text-ink ring-1 ring-line outline-none transition-shadow focus:ring-2 focus:ring-flow/60"
            />
          </div>

          <div className="flex flex-col-reverse items-stretch justify-between gap-3 border-t border-line px-5 py-4 sm:flex-row sm:items-center sm:px-7">
            {candidate.url ? (
              <a
                href={candidate.url.startsWith('http') ? candidate.url : `https://${candidate.url}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-1.5 text-[0.8rem] text-muted transition-colors hover:text-ink sm:justify-start"
              >
                <span className="link-draw truncate">View {candidate.name}'s Profile</span>
                <ExternalLink className="size-3.5 shrink-0" />
              </a>
            ) : (
              <div />
            )}
            <button
              type="button"
              onClick={handleCopy}
              className={`flex h-11 items-center justify-center gap-2 rounded-full px-5 text-[0.88rem] font-medium text-white transition-all duration-500 active:scale-95 ${
                isCopied ? 'bg-mint' : 'bg-flow shadow-[0_10px_24px_-10px_rgba(47,107,255,0.8)] hover:bg-flow-deep'
              }`}
            >
              {isCopied ? (
                <>
                  <Check className="size-4 shrink-0" />
                  <span>Copied to Clipboard!</span>
                </>
              ) : (
                <>
                  <Copy className="size-4 shrink-0" />
                  <span>Copy Message</span>
                </>
              )}
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
