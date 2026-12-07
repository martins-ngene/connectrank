import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { SectionHeading } from './ui/SectionHeading';
import { ExportIllustration, BalanceIllustration, OutreachIllustration } from './illustrations/Orbs';
import { gsap, motionEnabled } from '../lib/motion';

interface HowItWorksProps {
  onOpenUpload: () => void;
}

const steps = [
  {
    num: '01',
    title: 'Export your LinkedIn connections',
    desc: 'Download your Connections.csv archive directly from LinkedIn (Settings & Privacy → Data Privacy). It takes just a couple of minutes.',
    Art: ExportIllustration,
    action: 'Upload Connections.csv',
    isInteractive: true,
  },
  {
    num: '02',
    title: 'Balance relevance & seniority',
    desc: 'Adjust weights to prioritize either exact technical skill alignment or executive decision-maker authority.',
    Art: BalanceIllustration,
    action: 'Instant in-session ranking',
    isInteractive: false,
  },
  {
    num: '03',
    title: 'Reach out with tailored drafts',
    desc: 'Generate thoughtful outreach messages crafted specifically for hiring managers, peer referrals, or consulting proposals.',
    Art: OutreachIllustration,
    action: 'Copy and message directly',
    isInteractive: false,
  },
];

export const HowItWorks: React.FC<HowItWorksProps> = ({ onOpenUpload }) => {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!root.current || !motionEnabled()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hiw-line',
        { scaleX: 0 },
        { scaleX: 1, stagger: 0.35, ease: 'none', scrollTrigger: { trigger: '.hiw-grid', start: 'top 70%', end: 'bottom 70%', scrub: 0.6 } },
      );
      gsap.utils.toArray<HTMLElement>('.hiw-step').forEach((el, i) => {
        gsap.from(el, {
          y: 80,
          autoAlpha: 0,
          duration: 1.4,
          delay: i * 0.12,
          scrollTrigger: { trigger: '.hiw-grid', start: 'top 82%' },
        });
        gsap.from(el.querySelector('.hiw-art'), {
          scale: 0.82,
          rotate: i % 2 ? 4 : -4,
          duration: 1.8,
          delay: i * 0.12,
          scrollTrigger: { trigger: '.hiw-grid', start: 'top 82%' },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="how-it-works" className="relative scroll-mt-20 py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          index="02"
          eyebrow="How it works"
          lines={['How ConnectRank', 'Works']}
          gradientLine={1}
          split
          description="No web scraping, no credential sharing, and no invasive browser extensions. Three steps from export to a warm conversation."
        />

        <div className="hiw-grid relative mt-16 grid grid-cols-1 gap-12 md:mt-24 md:grid-cols-3 md:gap-8">
          {steps.map(({ num, title, desc, Art, action, isInteractive }) => (
            <div key={num} className="hiw-step group relative flex flex-col">
              <div className="hiw-art relative mx-auto aspect-[4/3] w-full max-w-[340px] transition-transform duration-700 ease-[var(--ease-apple)] group-hover:-translate-y-2">
                <Art />
              </div>
              <div className="relative mt-6 flex items-center gap-2" aria-hidden="true">
                <span className="size-2 shrink-0 rounded-full bg-flow ring-4 ring-flow/15" />
                <span className="relative h-px flex-1 overflow-hidden bg-line">
                  <span className="hiw-line absolute inset-0 origin-left bg-gradient-to-r from-flow via-sky to-peach" />
                </span>
              </div>
              <div className="mt-5 flex items-baseline gap-3">
                <span className="font-mono text-[0.78rem] text-flow">{num}</span>
                <h3 className="text-[1.3rem] font-medium tracking-[-0.025em] text-ink">{title}</h3>
              </div>
              <p className="mt-3 font-mono text-[0.8rem] leading-[1.75] text-ink/65">{desc}</p>
              <div className="mt-auto pt-5">
                {isInteractive ? (
                  <button onClick={onOpenUpload} className="group/a inline-flex items-center gap-2 text-[0.88rem] font-medium text-flow">
                    <span className="link-draw">{action}</span>
                    <ArrowRight className="size-4 transition-transform duration-500 group-hover/a:translate-x-1" />
                  </button>
                ) : (
                  <span className="inline-flex items-center gap-2 text-[0.85rem] text-muted">
                    <span className="size-1.5 rounded-full bg-flow" />
                    {action}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
