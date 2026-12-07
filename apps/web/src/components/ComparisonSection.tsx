import React, { useEffect, useRef } from 'react';
import { Check, Sparkles } from 'lucide-react';
import { SectionHeading } from './ui/SectionHeading';
import { Button } from './ui/Button';
import { gsap, motionEnabled } from '../lib/motion';

interface ComparisonSectionProps {
  onScrollToRecommender: () => void;
}

const FREE = [
  ['100% Zero-Persistence RAM', '(0 disk writes)'],
  ['Dense Vector MiniLM-L6-v2 Embeddings'],
  ['All 3 Tailored Cold DM Strategies'],
  ['Remote / Worldwide 70+ Employer Filter'],
  ['Unlimited Searches & 15-Item Pagination'],
  ['Immediate GDPR Article 17 Purge'],
];

const PRO = [
  'Everything in Community Free',
  'Multi-Model AI Semantic Search (MiniLM + BGE-Large)',
  'AI-Enriched Candidate Summaries & Match Highlights',
  'Zero-Knowledge Encrypted Session Cloud Vault',
  'Custom Persona Tone & Cold DM Style Tuning',
];

export const ComparisonSection: React.FC<ComparisonSectionProps> = ({ onScrollToRecommender }) => {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!root.current || !motionEnabled()) return;
    const ctx = gsap.context(() => {
      gsap.from('.pr-card', {
        y: 100,
        rotate: (i: number) => (i ? 3 : -3),
        autoAlpha: 0,
        stagger: 0.15,
        duration: 1.6,
        scrollTrigger: { trigger: '.pr-grid', start: 'top 82%' },
      });
      gsap.from('.pr-li', { x: -16, autoAlpha: 0, stagger: 0.05, duration: 0.9, scrollTrigger: { trigger: '.pr-grid', start: 'top 70%' } });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="pricing" className="relative scroll-mt-20 py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          index="03"
          eyebrow="Pricing"
          lines={['Transparent Pricing.', 'No Hidden Fees.']}
          gradientLine={1}
          split
          description="ConnectRank is 100% free and open source. A cloud-hosted Pro tier is planned for teams and advanced workflows."
        />

        <div className="pr-grid mt-16 grid grid-cols-1 items-stretch gap-5 md:mt-24 md:grid-cols-2">
          {/* Free — active */}
          <div className="pr-card relative flex flex-col overflow-hidden rounded-[32px] bg-[#0b1220] p-7 text-white sm:p-9">
            <div className="pointer-events-none absolute -top-24 -right-20 size-[360px] rounded-full bg-flow/45 blur-[90px]" aria-hidden="true" />
            <div className="pointer-events-none absolute -bottom-32 -left-16 size-[300px] rounded-full bg-sky/25 blur-[100px]" aria-hidden="true" />
            <div className="relative flex items-center justify-between gap-3">
              <span className="font-mono text-[0.72rem] tracking-[0.12em] text-white/60 uppercase">Community Open Source</span>
              <span className="shrink-0 whitespace-nowrap rounded-full bg-mint/20 px-3 py-1 text-[0.7rem] font-medium text-mint ring-1 ring-mint/30">Active &amp; 100% Free</span>
            </div>
            <div className="relative mt-8 flex items-baseline gap-2">
              <span className="text-[clamp(4rem,9vw,6.5rem)] leading-none font-medium tracking-[-0.06em]">$0</span>
              <span className="font-mono text-[0.78rem] text-white/55">/ Free Forever</span>
            </div>
            <p className="relative mt-4 max-w-sm text-[0.92rem] leading-relaxed text-white/70">
              Full-featured local and self-hosted recommendation engine with complete privacy guarantees.
            </p>
            <ul className="relative mt-8 space-y-3 border-t border-white/10 pt-7 text-[0.88rem] text-white/85">
              {FREE.map(([a, b]) => (
                <li key={a} className="pr-li flex items-start gap-3">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-flow">
                    <Check className="size-3" />
                  </span>
                  <span>
                    {b ? <strong className="font-medium text-white">{a}</strong> : a} {b}
                  </span>
                </li>
              ))}
            </ul>
            <div className="relative mt-auto pt-10">
              <Button variant="light" onClick={onScrollToRecommender} className="w-full justify-between">
                Use Free ConnectRank Now
              </Button>
            </div>
          </div>

          {/* Pro — coming soon */}
          <div className="pr-card relative flex flex-col overflow-hidden rounded-[32px] bg-surface p-7 ring-1 ring-line sm:p-9">
            <div className="pointer-events-none absolute -right-16 -bottom-24 size-[300px] rounded-full bg-peach/30 blur-[90px]" style={{ opacity: 'var(--blob-opacity)' }} aria-hidden="true" />
            <div className="relative flex items-center justify-between gap-3">
              <span className="font-mono text-[0.72rem] tracking-[0.12em] text-muted uppercase">ConnectRank Pro</span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-flow/10 px-3 py-1 text-[0.7rem] font-medium text-flow ring-1 ring-flow/20">
                <Sparkles className="size-3" />
                <span>Coming Soon</span>
              </span>
            </div>
            <div className="relative mt-8 flex items-baseline gap-2">
              <span className="text-[clamp(4rem,9vw,6.5rem)] leading-none font-medium tracking-[-0.06em] text-ink">$10</span>
              <span className="font-mono text-[0.78rem] text-muted">/ month</span>
            </div>
            <p className="relative mt-4 max-w-sm text-[0.92rem] leading-relaxed text-muted">
              Enhanced cloud capabilities for active networkers, job seekers, and recruiters.
            </p>
            <ul className="relative mt-8 space-y-3 border-t border-line pt-7 text-[0.88rem] text-ink/80">
              {PRO.map((f, i) => (
                <li key={f} className="pr-li flex items-start gap-3">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-flow/10 text-flow">
                    <Check className="size-3" />
                  </span>
                  {i === 0 ? <strong className="font-medium text-ink">{f}</strong> : <span>{f}</span>}
                </li>
              ))}
            </ul>
            <div className="relative mt-auto pt-10">
              <div className="flex h-[3.25rem] w-full items-center justify-center gap-2 rounded-full bg-ink/[0.04] text-[0.92rem] font-medium text-muted ring-1 ring-line select-none">
                <Sparkles className="size-4 animate-pulse text-flow" />
                <span>Coming Soon</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
