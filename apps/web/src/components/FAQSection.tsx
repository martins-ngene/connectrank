import React, { useState } from 'react';
import clsx from 'clsx';
import { Plus } from 'lucide-react';
import { RevealText } from './ui/RevealText';

interface FAQItem {
  q: string;
  a: string;
}

const FAQS: FAQItem[] = [
  {
    q: 'How does the Zero-Persistence RAM architecture guarantee my data privacy?',
    a: 'When you upload Connections.csv, your file is parsed and vectorized strictly in volatile RAM. No Personally Identifiable Information (PII) like names, companies, or contact links is ever written to disk, database, or object storage. Sessions are automatically garbage-collected after 30 minutes, or you can purge them immediately with a single click via our GDPR Article 17 Right-to-Erasure endpoint.',
  },
  {
    q: 'How does the Remote / Worldwide company filter work without a location column in LinkedIn exports?',
    a: 'LinkedIn CSV exports omit workplace type attributes (Remote vs. On-site). We engineered a 3-tier heuristic classification engine: 1) exact matching against a curated database of 70+ established remote-first employers (GitLab, Automattic, Deel, Supabase, etc.), 2) regex token parsing for distributed company names, and 3) regex detection on role titles matching tokens like "(Remote)", "Worldwide", "Global", or "WFA".',
  },
  {
    q: 'Is ConnectRank affiliated with or authorized by LinkedIn Corporation?',
    a: 'No. ConnectRank is an independent, open-source developer utility built by Flowkeit and is not affiliated with, sponsored by, or endorsed by LinkedIn Corporation or Microsoft. It relies solely on your official, user-requested data export archive, requiring zero scraping, zero automated bots, and zero third-party credential access.',
  },
  {
    q: 'How are the Semantic Match and Hiring Authority scores calculated?',
    a: 'We generate 384-dimensional dense semantic vector embeddings using sentence-transformers/all-MiniLM-L6-v2 to evaluate conceptual role similarity. Simultaneously, a seniority heuristic inspects position titles to assign authority weights (1.0 for Founders/CTOs/VPs, 0.7 for Engineering Leads, and 0.4 for Senior Engineers). You can dynamically tune the balance between semantic accuracy and authority rank using the interactive slider.',
  },
  {
    q: 'Can I customize the generated Cold DM message drafts?',
    a: 'Yes! The Cold DM Generator provides 3 tailored strategies: Direct Decision Maker Pitch, Peer/Referral Inquiry, and Consulting/Gig Offer. All drafts are rendered in an editable textarea before copying, allowing you to add personal touches, portfolio links, or custom notes before reaching out on LinkedIn.',
  },
  {
    q: 'How do I download my Connections.csv archive from LinkedIn?',
    a: "Navigate to LinkedIn → Settings & Privacy → Data Privacy → 'Get a copy of your data'. Check the 'Connections' box and request your archive. LinkedIn will email a secure download link containing Connections.csv within 5 to 10 minutes.",
  },
];

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const toggle = (idx: number) => setOpenIndex((prev) => (prev === idx ? null : idx));

  return (
    <section id="faq" className="relative scroll-mt-20 py-28 md:py-40">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow mb-5 flex items-center gap-3" data-reveal>
            <span className="text-flow">(04)</span>
            <span className="h-px w-8 bg-line" aria-hidden="true" />
            FAQ
          </p>
          <RevealText lines={['Frequently Asked', 'Questions']} lineClassName={(i) => (i === 1 ? 'text-gradient' : undefined)} className="display text-[clamp(2.5rem,5.4vw,4.6rem)] text-ink" />
          <p data-reveal className="mt-6 max-w-xs font-mono text-[0.84rem] leading-[1.75] text-ink/70">
            Common questions about search accuracy, data privacy, and outreach etiquette.
          </p>
        </div>

        <ul className="border-t border-line">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <li key={faq.q} data-reveal className="border-b border-line">
                <h3>
                  <button
                    onClick={() => toggle(idx)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${idx}`}
                    className="group flex w-full items-start justify-between gap-6 py-6 text-left"
                  >
                    <span className="text-[1.05rem] font-medium tracking-[-0.02em] text-ink transition-transform duration-500 ease-[var(--ease-apple)] group-hover:translate-x-1.5 md:text-[1.2rem]">
                      {faq.q}
                    </span>
                    <span
                      className={clsx(
                        'grid size-9 shrink-0 place-items-center rounded-full ring-1 transition-all duration-500 ease-[var(--ease-apple)]',
                        isOpen ? 'rotate-45 bg-flow text-white ring-flow' : 'text-ink ring-line group-hover:bg-ink/5',
                      )}
                    >
                      <Plus className="size-4" />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-a-${idx}`}
                  inert={!isOpen}
                  className={clsx(
                    'grid transition-[grid-template-rows,opacity] duration-700 ease-[var(--ease-apple)]',
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                  )}
                >
                  <p className="overflow-hidden pr-14 font-mono text-[0.84rem] leading-[1.8] text-ink/70">
                    <span className="block pb-7">{faq.a}</span>
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};
