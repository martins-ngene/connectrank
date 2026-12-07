import React, { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import { Trash2, Sun, Moon, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from './GithubIcon';
import { ConnectRankLogo } from './ConnectRankLogo';
import { gsap, motionEnabled, ScrollTrigger, setScrollLocked } from '../lib/motion';

interface HeaderProps {
  sessionId: string | null;
  profileCount: number;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenUpload?: () => void;
  onPurgeSession: () => void;
  onOpenTerms?: () => void;
  isPurging: boolean;
  /** Slide in once the preloader has lifted. */
  ready?: boolean;
}

const REPO = 'https://github.com/martins-ngene/connectrank';

const LINKS = [
  { href: '#recommender', label: 'Workspace', live: true },
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'FAQ' },
];

export const Header: React.FC<HeaderProps> = ({
  sessionId,
  isDark,
  onToggleTheme,
  onPurgeSession,
  isPurging,
  ready = true,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const barRef = useRef<HTMLElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const openRef = useRef(false);

  const closeMenu = () => setIsMobileMenuOpen(false);

  // Slide in after the intro; hide on scroll down, reveal on scroll up.
  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    if (!motionEnabled()) {
      const onScroll = () => setScrolled(window.scrollY > 40);
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => window.removeEventListener('scroll', onScroll);
    }
    if (!ready) {
      gsap.set(bar, { yPercent: -160 });
      return;
    }
    gsap.to(bar, { yPercent: 0, duration: 1.2, delay: 0.4, ease: 'expo.out' });
    const st = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        setScrolled(self.scroll() > 40);
        if (openRef.current) return;
        const hide = self.direction === 1 && self.scroll() > 480;
        gsap.to(bar, { yPercent: hide ? -160 : 0, duration: 0.6, ease: 'power3.out', overwrite: true });
      },
    });
    return () => st.kill();
  }, [ready]);

  useEffect(() => {
    openRef.current = isMobileMenuOpen;
    setScrollLocked(isMobileMenuOpen);
    if (!isMobileMenuOpen || !drawerRef.current || !motionEnabled()) return;
    const el = drawerRef.current;
    const ctx = gsap.context(() => {
      gsap.fromTo(el, { clipPath: 'circle(0% at 100% 0%)' }, { clipPath: 'circle(150% at 100% 0%)', duration: 0.9, ease: 'expo.inOut' });
      gsap.fromTo('.m-item', { yPercent: 120 }, { yPercent: 0, stagger: 0.05, delay: 0.25, duration: 0.9, ease: 'expo.out' });
      gsap.fromTo('.m-foot', { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, delay: 0.5, duration: 0.8 });
    }, el);
    return () => ctx.revert();
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setIsMobileMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isMobileMenuOpen]);

  return (
    <>
      <header ref={barRef} className="fixed inset-x-0 top-3 z-50 px-3 md:top-4">
        <nav
          aria-label="Main"
          className={clsx(
            'mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 rounded-full pr-2 pl-3 transition-[background,box-shadow,border-color] duration-500',
            isMobileMenuOpen ? 'border border-white/10 bg-white/5' : scrolled ? 'glass' : 'border border-transparent',
          )}
        >
          {/* Brand */}
          <a href="#top" onClick={closeMenu} className="group flex shrink-0 items-center gap-2.5" aria-label="ConnectRank home">
            <span className="transition-transform duration-700 ease-[var(--ease-apple)] group-hover:rotate-[-8deg]">
              <ConnectRankLogo size={32} withBackground />
            </span>
            <span className="flex flex-col leading-none">
              <span
                className={clsx('text-[1.08rem] font-semibold tracking-[-0.03em]', isMobileMenuOpen ? 'text-white' : 'text-ink')}
                style={{ fontVariationSettings: '"opsz" 32' }}
              >
                <span>Connect</span>
                <span className="text-flow">Rank</span>
              </span>
              <span className={clsx('mt-1 hidden font-mono text-[0.6rem] tracking-[0.08em] uppercase sm:block', isMobileMenuOpen ? 'text-white/45' : 'text-muted')}>
                by Flowkeit
              </span>
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-0.5 lg:flex">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="group relative flex items-center gap-1.5 overflow-hidden rounded-full px-3.5 py-2 text-[0.88rem] text-ink/75 transition-colors hover:text-ink"
                >
                  <span className="relative block overflow-hidden">
                    <span className="block transition-transform duration-500 ease-[var(--ease-apple)] group-hover:-translate-y-full">{l.label}</span>
                    <span className="absolute inset-0 translate-y-full text-flow transition-transform duration-500 ease-[var(--ease-apple)] group-hover:translate-y-0" aria-hidden="true">
                      {l.label}
                    </span>
                  </span>
                  {l.live && <span className="size-1.5 animate-pulse rounded-full bg-mint" aria-hidden="true" />}
                </a>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="flex shrink-0 items-center gap-1.5">
            <a
              href={REPO}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Repository"
              title="View ConnectRank source code on GitHub"
              className={clsx(
                'hidden size-10 place-items-center rounded-full ring-1 transition-colors sm:grid',
                isMobileMenuOpen ? 'text-white ring-white/15' : 'text-ink ring-line hover:bg-ink/5',
              )}
            >
              <GithubIcon className="size-[18px]" />
            </a>

            <button
              onClick={onToggleTheme}
              aria-label="Toggle Color Theme"
              title={`Switch to ${isDark ? 'Light' : 'Dark'} Mode`}
              className={clsx(
                'relative grid size-10 place-items-center overflow-hidden rounded-full ring-1 transition-colors',
                isMobileMenuOpen ? 'text-white ring-white/15' : 'text-ink ring-line hover:bg-ink/5',
              )}
            >
              <Sun
                className={clsx(
                  'absolute size-[18px] transition-all duration-700 ease-[var(--ease-apple)]',
                  isDark ? 'rotate-0 scale-100 opacity-100' : 'rotate-90 scale-50 opacity-0',
                )}
              />
              <Moon
                className={clsx(
                  'absolute size-[18px] transition-all duration-700 ease-[var(--ease-apple)]',
                  isDark ? '-rotate-90 scale-50 opacity-0' : 'rotate-0 scale-100 opacity-100',
                )}
              />
            </button>

            {sessionId ? (
              <button
                onClick={onPurgeSession}
                disabled={isPurging}
                title="Purge session data immediately from memory (GDPR Right to Erasure)"
                className="flex h-10 items-center gap-1.5 rounded-full bg-rose/10 px-3.5 text-[0.82rem] font-medium text-rose ring-1 ring-rose/30 transition-colors hover:bg-rose hover:text-white"
              >
                <Trash2 className="size-3.5 shrink-0" />
                <span className="hidden sm:inline">{isPurging ? 'Purging...' : 'Purge Data'}</span>
                <span className="sm:hidden">{isPurging ? '...' : 'Purge'}</span>
              </button>
            ) : (
              <span
                className="hidden h-10 cursor-help items-center gap-1.5 rounded-full px-3.5 text-[0.8rem] text-muted ring-1 ring-line xl:flex"
                title="No custom data in memory. This activates when you upload a Connections.csv."
              >
                <Trash2 className="size-3.5" />
                Purge (Idle)
              </span>
            )}

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle mobile navigation menu"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              className={clsx(
                'relative grid size-10 place-items-center rounded-full text-white transition-colors lg:hidden',
                isMobileMenuOpen ? 'bg-flow' : 'bg-[#0b1220] dark:bg-white/10',
              )}
            >
              <span className={clsx('absolute h-[1.5px] w-4 bg-white transition-transform duration-500', isMobileMenuOpen ? 'rotate-45' : '-translate-y-[3px]')} />
              <span className={clsx('absolute h-[1.5px] w-4 bg-white transition-transform duration-500', isMobileMenuOpen ? '-rotate-45' : 'translate-y-[3px]')} />
            </button>
          </div>
        </nav>
      </header>

      {/* Full-screen mobile menu */}
      {isMobileMenuOpen && (
        <div
          ref={drawerRef}
          id="mobile-menu"
          data-testid="mobile-nav-drawer"
          className="fixed inset-0 z-40 flex flex-col bg-[#0b1220] px-6 pt-24 pb-[max(2rem,env(safe-area-inset-bottom))] text-white sm:px-10 lg:hidden"
        >
          <div className="pointer-events-none absolute -right-24 -bottom-24 size-[420px] rounded-full bg-flow/30 blur-[110px]" aria-hidden="true" />
          <p className="eyebrow mb-4 !text-white/40">Menu</p>
          <ul className="relative border-t border-white/10">
            {LINKS.map((l, i) => (
              <li key={l.href} className="overflow-hidden border-b border-white/10">
                <a
                  href={l.href}
                  onClick={closeMenu}
                  className="m-item flex items-baseline justify-between gap-4 py-3.5 text-[clamp(1.75rem,7.6vw,2.6rem)] leading-[1.1] font-medium tracking-[-0.035em] text-white/90 active:text-sky"
                >
                  <span className="flex items-center gap-3">
                    {l.label === 'FAQ' ? 'Frequently Asked Questions' : l.label}
                    {l.live && <span className="size-2 animate-pulse rounded-full bg-mint" aria-hidden="true" />}
                  </span>
                  <span className="font-mono text-[0.7rem] font-normal tracking-normal text-white/35">0{i + 1}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="m-foot relative mt-auto space-y-5 pt-10">
            <a
              href={REPO}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="flex h-14 w-full items-center justify-between rounded-full bg-white/8 pr-2 pl-5 text-[1rem] font-medium ring-1 ring-white/15"
            >
              <span className="flex items-center gap-2.5">
                <GithubIcon className="size-5" />
                GitHub Repository
              </span>
              <span className="grid size-10 place-items-center rounded-full bg-white text-[#0b1220]">
                <ArrowUpRight className="size-5" />
              </span>
            </a>
            <a href="https://flowkeit.com" target="_blank" rel="noopener noreferrer" className="block text-center font-mono text-[0.75rem] tracking-[0.08em] text-white/45 uppercase">
              A Flowkeit product ↗
            </a>
          </div>
        </div>
      )}
    </>
  );
};
