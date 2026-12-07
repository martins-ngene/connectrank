import React, { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { GithubIcon } from './GithubIcon';
import { ConnectRankLogo } from './ConnectRankLogo';
import { gsap, motionEnabled } from '../lib/motion';

interface WatermarkFooterProps {
  onOpenUpload?: () => void;
  onOpenTerms?: () => void;
  onScrollToRecommender: () => void;
}

const linkCls = 'group inline-flex items-center gap-1.5 text-[0.9rem] text-ink/70 transition-colors hover:text-ink';

export const WatermarkFooter: React.FC<WatermarkFooterProps> = ({ onOpenTerms, onScrollToRecommender }) => {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!root.current || !motionEnabled()) return;
    const ctx = gsap.context(() => {
      gsap.from('.ft-mark span', {
        yPercent: 100,
        stagger: 0.035,
        duration: 1.4,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.ft-mark', start: 'top 98%' },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <footer ref={root} className="relative overflow-hidden pt-20">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid gap-12 border-t border-line pt-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <ConnectRankLogo size={34} withBackground />
              <span className="text-[1.2rem] font-semibold tracking-[-0.03em] text-ink">
                Connect<span className="text-flow">Rank</span>
              </span>
            </div>
            <p className="mt-5 max-w-xs font-mono text-[0.8rem] leading-[1.75] text-ink/65">
              An open-source, privacy-first tool to discover and rank relevant decision-makers in your LinkedIn network for warm outreach.
            </p>
            <a
              href="https://flowkeit.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-surface py-1.5 pr-3.5 pl-1.5 text-[0.8rem] text-ink ring-1 ring-line transition-colors hover:ring-flow/40"
            >
              <svg viewBox="0 0 64 64" className="size-6" aria-hidden="true">
                <defs>
                  <linearGradient id="fk-ft" x1="6" y1="2" x2="60" y2="64" gradientUnits="userSpaceOnUse">
                    <stop offset="0" stopColor="#2F6BFF" />
                    <stop offset="1" stopColor="#6CC3FF" />
                  </linearGradient>
                </defs>
                <rect width="64" height="64" rx="16" fill="url(#fk-ft)" />
                <g fill="none" stroke="#fff" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 46V27a8 8 0 0 1 8-8h6" />
                  <path d="M20 32.5h6.5" />
                </g>
                <circle cx="43.6" cy="19" r="4.3" fill="#fff" />
                <circle cx="36.1" cy="32.5" r="4.3" fill="#fff" />
              </svg>
              A Flowkeit product
              <ArrowUpRight className="size-3.5 text-muted" />
            </a>
          </div>

          <nav aria-label="Product">
            <p className="eyebrow mb-4">Product</p>
            <ul className="space-y-2.5">
              <li>
                <button onClick={onScrollToRecommender} className={linkCls}>
                  <span className="link-draw">Workspace</span>
                </button>
              </li>
              <li><a href="#how-it-works" className={linkCls}><span className="link-draw">How It Works</span></a></li>
              <li><a href="#pricing" className={linkCls}><span className="link-draw">Pricing</span></a></li>
              <li><a href="#faq" className={linkCls}><span className="link-draw">FAQ</span></a></li>
            </ul>
          </nav>

          <nav aria-label="Resources">
            <p className="eyebrow mb-4">Resources</p>
            <ul className="space-y-2.5">
              <li>
                <a href="https://github.com/martins-ngene/connectrank" target="_blank" rel="noopener noreferrer" className={linkCls}>
                  <GithubIcon className="size-3.5" />
                  <span className="link-draw">GitHub Repository</span>
                </a>
              </li>
              {onOpenTerms && (
                <li>
                  <button onClick={onOpenTerms} className={linkCls}>
                    <span className="link-draw">Privacy &amp; Terms</span>
                  </button>
                </li>
              )}
            </ul>
          </nav>

          <nav aria-label="Flowkeit">
            <p className="eyebrow mb-4">Flowkeit</p>
            <ul className="space-y-2.5">
              <li><a href="https://flowkeit.com" target="_blank" rel="noopener noreferrer" className={linkCls}><span className="link-draw">flowkeit.com</span></a></li>
              <li><a href="https://calendly.com/flowkeit-official" target="_blank" rel="noopener noreferrer" className={linkCls}><span className="link-draw">Book a consultation</span></a></li>
              <li><a href="https://www.linkedin.com/company/96441851/" target="_blank" rel="noopener noreferrer" className={linkCls}><span className="link-draw">LinkedIn</span></a></li>
            </ul>
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-line py-6 font-mono text-[0.72rem] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 ConnectRank. Released under the MIT License.</p>
          <p>Not affiliated with LinkedIn Corporation.</p>
        </div>
      </div>

      {/* Giant wordmark */}
      <div className="ft-mark pointer-events-none -mb-[2.2vw] overflow-hidden px-3 select-none" aria-hidden="true">
        <p className="flex justify-center text-[17.5vw] leading-[0.8] font-semibold tracking-[-0.07em] whitespace-nowrap text-ink/[0.06]">
          {'ConnectRank'.split('').map((ch, i) => (
            <span key={i} className="inline-block">
              {ch}
            </span>
          ))}
        </p>
      </div>
    </footer>
  );
};
