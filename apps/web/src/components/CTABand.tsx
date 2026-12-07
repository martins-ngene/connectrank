import React, { useEffect, useRef } from 'react';
import { Upload, ArrowUpRight } from 'lucide-react';
import { RevealText } from './ui/RevealText';
import { Button } from './ui/Button';
import { gsap, motionEnabled } from '../lib/motion';

interface CTABandProps {
  onScrollToRecommender: () => void;
  onOpenUpload: () => void;
}

const CONTACTS = [
  { k: 'Source code', v: 'github.com/martins-ngene/connectrank', href: 'https://github.com/martins-ngene/connectrank' },
  { k: 'Built by', v: 'flowkeit.com', href: 'https://flowkeit.com' },
  { k: 'Need something custom?', v: 'Book a Flowkeit consultation', href: 'https://calendly.com/flowkeit-official' },
];

/** Closing call to action — the "Get in touch" moment from the reference layout. */
export const CTABand: React.FC<CTABandProps> = ({ onScrollToRecommender, onOpenUpload }) => {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!root.current || !motionEnabled()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cta-panel',
        { clipPath: 'inset(12% 6% 12% 6% round 48px)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 36px)',
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top 90%', end: 'top 30%', scrub: 0.8 },
        },
      );
      gsap.to('.cta-blob', { x: 'random(-80, 80)', y: 'random(-50, 50)', duration: 8, ease: 'sine.inOut', repeat: -1, yoyo: true, repeatRefresh: true });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="px-3 py-10 md:px-5" aria-label="Get started">
      <div className="cta-panel relative mx-auto max-w-[1400px] overflow-hidden rounded-[36px] bg-[#0b1220] px-5 py-20 text-white md:px-8 md:py-28">
        <div className="cta-blob pointer-events-none absolute -top-40 -left-24 size-[520px] rounded-full bg-flow/40 blur-[120px]" aria-hidden="true" />
        <div className="cta-blob pointer-events-none absolute -right-24 -bottom-48 size-[520px] rounded-full bg-peach/25 blur-[130px]" aria-hidden="true" />
        <div className="cta-blob pointer-events-none absolute top-1/3 right-1/3 size-[300px] rounded-full bg-sky/20 blur-[110px]" aria-hidden="true" />

        <div className="relative mx-auto max-w-6xl">
          <p className="eyebrow mb-6 !text-white/50">(05) — Get started</p>
          <RevealText
            lines={['Your next opportunity is', 'already in your network.']}
            className="display max-w-[18ch] text-[clamp(2.6rem,6.6vw,6rem)]"
            lineClassName={(i) => (i === 1 ? 'text-gradient' : undefined)}
          />
          <p data-reveal className="mt-8 max-w-lg font-mono text-[0.86rem] leading-[1.75] text-white/65">
            Try the anonymized demo network right now, or bring your own Connections.csv — it lives in memory for 30 minutes at most.
          </p>
          <div data-reveal className="mt-10 flex flex-wrap gap-3">
            <Button variant="light" onClick={onScrollToRecommender}>
              Open the workspace
            </Button>
            <button
              onClick={onOpenUpload}
              className="inline-flex h-[3.25rem] items-center gap-2 rounded-full px-6 text-[0.95rem] font-medium text-white ring-1 ring-white/20 transition-colors hover:bg-white/10"
            >
              <Upload className="size-4" />
              Bring your own CSV
            </button>
          </div>

          <div className="mt-20 grid gap-8 border-t border-white/10 pt-10 sm:grid-cols-3">
            {CONTACTS.map((c) => (
              <a key={c.k} href={c.href} target="_blank" rel="noopener noreferrer" className="group block" data-reveal>
                <span className="eyebrow !text-white/45">{c.k}</span>
                <span className="mt-2 flex items-center gap-1.5 text-[1.02rem] font-medium tracking-[-0.015em] text-white/90 group-hover:text-sky">
                  <span className="link-draw break-all">{c.v}</span>
                  <ArrowUpRight className="size-4 shrink-0 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
