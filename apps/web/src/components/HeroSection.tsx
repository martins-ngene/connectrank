import React, { useEffect, useRef } from 'react';
import { ArrowDown, Upload } from 'lucide-react';
import { gsap, motionEnabled } from '../lib/motion';
import { RevealText } from './ui/RevealText';
import { Button } from './ui/Button';

interface HeroSectionProps {
  onOpenUpload: () => void;
  onScrollToRecommender: () => void;
  /** Hold the intro until the preloader has lifted. */
  ready?: boolean;
}

/** Bar heights (%) for the skyline: a rising ranking with one clear leader. */
const SKYLINE = [14, 20, 17, 26, 22, 31, 28, 37, 33, 44, 40, 52, 47, 61, 55, 70, 64, 92, 74, 66];
const LEADER = 17;

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenUpload, onScrollToRecommender, ready = true }) => {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!root.current || !motionEnabled()) return;
    const el = root.current;
    const ctx = gsap.context(() => {
      // rank skyline: bars rise from the floor, then the network keeps re-ranking —
      // heights reshuffle every few seconds and the top-match marker hops to the new leader
      const bars = gsap.utils.toArray<HTMLElement>('.sk-bar');
      const n = bars.length;
      let leader = LEADER;
      gsap.fromTo(
        bars,
        { height: '0%' },
        { height: (i: number) => `${SKYLINE[i]}%`, duration: 1.8, stagger: 0.045, ease: 'expo.out', delay: 0.2 },
      );
      gsap.fromTo('.sk-mark', { autoAlpha: 0, y: 24 }, { autoAlpha: (i: number) => (i === leader ? 1 : 0), y: 0, duration: 1.2, delay: 1.2 });

      const rerank = () => {
        const next = n - 1 - Math.floor(Math.random() * 6);
        const heights = bars.map((_, i) =>
          i === next ? 90 + Math.random() * 6 : Math.max(8, Math.min(78, 12 + (i / (n - 1)) * 62 + gsap.utils.random(-12, 12))),
        );
        gsap.to(bars, { height: (i: number) => `${heights[i]}%`, duration: 1.6, stagger: 0.025, ease: 'expo.inOut' });
        if (next !== leader) {
          gsap.to(bars[leader].querySelectorAll('.sk-hl, .sk-mark'), { autoAlpha: 0, duration: 0.6 });
          gsap.to(bars[next].querySelectorAll('.sk-hl, .sk-mark'), { autoAlpha: 1, duration: 0.9, delay: 0.7 });
          leader = next;
        }
        gsap.delayedCall(3.2, rerank);
      };
      gsap.delayedCall(3.4, rerank);

      // the skyline leans a little with the cursor
      const sky = el.querySelector<HTMLElement>('.sk-wrap')!;
      const sx = gsap.quickTo(sky, 'x', { duration: 1.6, ease: 'power3.out' });
      const onMove = (e: PointerEvent) => sx((e.clientX / window.innerWidth - 0.5) * -24);
      window.addEventListener('pointermove', onMove);
      gsap.to(sky, { yPercent: 12, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } });

      // leaving the hero: copy lifts and fades, the scene sinks slower (depth)
      gsap.to('.h-copy', {
        yPercent: -14,
        autoAlpha: 0.2,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
      });


      if (!ready) {
        gsap.set('.h-fade', { autoAlpha: 0, y: 26 });
      } else {
        const tl = gsap.timeline({ delay: 0.25 });
        tl.fromTo('.h-fade', { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, stagger: 0.08, duration: 1.2 }, 0.5);
      }
      return () => window.removeEventListener('pointermove', onMove);
    }, el);
    return () => ctx.revert();
  }, [ready]);

  return (
    <section ref={root} id="top" className="relative isolate overflow-hidden">
      {/* background: rank skyline — bars rising toward the top match */}
      <div
        className="sk-wrap pointer-events-none absolute right-0 bottom-0 -z-10 h-[50%] w-full md:h-[70%] md:w-[68%]"
        style={{ maskImage: 'linear-gradient(90deg, transparent 0%, black 38%)', WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, black 38%)' }}
        aria-hidden="true"
      >
        <div className="flex h-full items-end gap-[1.1%] pr-[3%] opacity-50 md:opacity-100">
          {SKYLINE.map((h, i) => {
            const lead = i === LEADER;
            return (
              <div key={i} className="relative flex h-full flex-1 items-end">
                <div
                  className="sk-bar relative w-full rounded-t-[6px]"
                  style={{
                    height: `${h}%`,
                    background: 'linear-gradient(180deg, rgb(47 107 255 / 0.17), rgb(47 107 255 / 0))',
                  }}
                >
                  <span
                    className="sk-hl absolute inset-0 rounded-t-[6px]"
                    style={{ opacity: lead ? 1 : 0, background: 'linear-gradient(180deg, rgb(47 107 255 / 0.6), rgb(47 107 255 / 0.05))' }}
                  />
                  <span className="sk-mark absolute bottom-full left-1/2 mb-3.5 -translate-x-1/2" style={{ opacity: lead ? 1 : 0 }}>
                    <span className="absolute top-1/2 left-1/2 size-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-flow/25 blur-xl" />
                    <span className="absolute inset-0 animate-ping rounded-full bg-flow/40" />
                    <span className="relative block size-3 rounded-full bg-flow ring-4 ring-flow/20" />
                    <span className="absolute top-full left-1/2 mt-1 block h-3 w-px -translate-x-1/2 bg-flow/40" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
        <div className="absolute inset-x-0 bottom-0 h-px bg-flow/15" />
      </div>

      <div className="mx-auto flex min-h-[100svh] max-w-6xl flex-col px-5 pt-32 pb-8 md:px-8 lg:pt-44">
        <div className="h-copy relative z-10">
          <RevealText
            as="h1"
            trigger="load"
            ready={ready}
            delay={0.3}
            lines={['Supercharge Your Network', 'with Smart Outreach.']}
            className="display text-[clamp(2.7rem,7.2vw,6.1rem)] text-ink"
            lineClassName={(i) => (i === 1 ? 'text-gradient' : undefined)}
          />
        </div>

        <div className="mt-10 flex flex-1 flex-col lg:mt-12">
          <div className="h-copy relative z-10 flex flex-col gap-8">
            <p className="h-fade max-w-md font-mono text-[0.86rem] leading-[1.75] text-ink/75 sm:text-[0.92rem]">
              Find the right decision-makers, engineering leads and peers in your LinkedIn network — ranked by skill
              relevance and role seniority, processed privately in a session that never touches a disk.
            </p>
            <div className="h-fade flex flex-wrap items-center gap-3">
              <Button onClick={onScrollToRecommender}>Launch ConnectRank Workspace</Button>
              <Button variant="ghost" arrow={false} icon={<Upload className="size-4" />} onClick={onOpenUpload}>
                Upload Connections.csv
              </Button>
            </div>
          </div>

        </div>

        <div className="h-fade mt-4 hidden justify-center lg:flex">
          <button
            onClick={onScrollToRecommender}
            className="group inline-flex flex-col items-center gap-2 text-muted transition-colors hover:text-ink"
            aria-label="Scroll to workspace"
          >
            <span className="eyebrow">Scroll to explore</span>
            <span className="grid size-9 place-items-center rounded-full ring-1 ring-line transition-transform duration-500 group-hover:translate-y-1">
              <ArrowDown className="size-4" />
            </span>
          </button>
        </div>
      </div>

    </section>
  );
};
