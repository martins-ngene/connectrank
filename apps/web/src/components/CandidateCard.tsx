import React from 'react';
import clsx from 'clsx';
import { ArrowUpRight, MessageSquare, Crown, Globe, Building2 } from 'lucide-react';
import { Candidate } from '../types';

interface CandidateCardProps {
  candidate: Candidate;
  rank: number;
  onDraftDM: (candidate: Candidate) => void;
  /** Index on the current page, used to stagger the entrance. */
  index?: number;
}

const tierStyle = (tier: string) => {
  switch (tier) {
    case 'Direct Decision Maker':
      return 'bg-butter/25 text-[#a06d00] dark:text-butter';
    case 'Engineering Lead':
      return 'bg-flow/10 text-flow';
    case 'Senior Peer Referral':
      return 'bg-sky/15 text-[#1f7fc4] dark:text-sky';
    default:
      return 'bg-ink/5 text-muted';
  }
};

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase())
    .join('');

const AVATAR = [
  'from-flow to-sky',
  'from-peach to-[#ff8a7a]',
  'from-[#7a8bff] to-flow',
  'from-mint to-sky',
  'from-butter to-peach',
];

export const CandidateCard: React.FC<CandidateCardProps> = ({ candidate, rank, onDraftDM, index = 0 }) => {
  const isTopMatch = rank === 1;
  const pct = Math.max(0, Math.min(100, candidate.score));
  const C = 2 * Math.PI * 20;

  return (
    <article
      className={clsx(
        'group relative flex flex-col justify-between overflow-hidden rounded-[22px] bg-surface p-4 ring-1 transition-[transform,box-shadow] duration-700 ease-[var(--ease-apple)] animate-rise hover:-translate-y-1 sm:p-5',
        isTopMatch
          ? 'ring-flow/40 shadow-[0_24px_60px_-28px_rgba(47,107,255,0.55)]'
          : 'ring-line shadow-[0_1px_2px_rgba(11,18,32,0.04)] hover:shadow-[0_24px_50px_-28px_rgba(11,18,32,0.35)]',
      )}
      style={{ animationDelay: `${index * 60}ms` }}
    >
      {isTopMatch && (
        <div className="pointer-events-none absolute -top-16 -right-16 size-40 rounded-full bg-flow/15 blur-2xl" aria-hidden="true" />
      )}

      <div className="relative">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <span
              className={clsx(
                'relative grid size-11 shrink-0 place-items-center rounded-full bg-gradient-to-br text-[0.8rem] font-semibold text-white',
                AVATAR[rank % AVATAR.length],
              )}
              aria-hidden="true"
            >
              {initials(candidate.name) || '•'}
              <span className="absolute -right-1 -bottom-1 grid h-5 min-w-5 place-items-center rounded-full bg-solid px-1 font-mono text-[0.6rem] text-on-solid ring-2 ring-surface">
                {rank}
              </span>
            </span>
            <div className="min-w-0">
              <h3 className="truncate text-[0.98rem] font-medium tracking-[-0.015em] text-ink">{candidate.name}</h3>
              <div className="mt-0.5 flex items-center gap-1.5 text-[0.76rem] text-muted">
                <Building2 className="size-3.5 shrink-0" />
                <span className="truncate">{candidate.company}</span>
              </div>
            </div>
          </div>

          {/* score ring */}
          <div className="relative grid size-[52px] shrink-0 place-items-center" title="Composite score">
            <svg viewBox="0 0 48 48" className="absolute inset-0 -rotate-90" aria-hidden="true">
              <circle cx="24" cy="24" r="20" fill="none" stroke="currentColor" className="text-ink/[0.07]" strokeWidth="4" />
              <circle
                cx="24"
                cy="24"
                r="20"
                fill="none"
                stroke="url(#cr-score)"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={C}
                strokeDashoffset={C * (1 - pct / 100)}
                className="transition-[stroke-dashoffset] duration-1000 ease-[var(--ease-apple)]"
              />
              <defs>
                <linearGradient id="cr-score" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#2f6bff" />
                  <stop offset="1" stopColor="#6cc3ff" />
                </linearGradient>
              </defs>
            </svg>
            <span className="text-[0.78rem] font-semibold tracking-[-0.02em] text-ink tabular-nums">{candidate.score}</span>
          </div>
        </div>

        {isTopMatch && (
          <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-flow px-2.5 py-1 font-mono text-[0.62rem] tracking-[0.08em] text-white uppercase">
            #1 Top Recommendation
          </span>
        )}

        <p className="mt-3 line-clamp-2 text-[0.82rem] leading-snug text-ink/80">{candidate.position}</p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          <span className={clsx('inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[0.68rem] font-medium', tierStyle(candidate.seniority_tier))}>
            {candidate.seniority_tier === 'Direct Decision Maker' && <Crown className="size-3" />}
            {candidate.seniority_tier} (Weight {candidate.authority_weight})
          </span>
          <span className="rounded-full bg-ink/5 px-2.5 py-1 text-[0.68rem] text-ink/70">
            Semantic Match: {candidate.semantic_match_pct}%
          </span>
          {candidate.is_remote_friendly && (
            <span
              className="inline-flex items-center gap-1 rounded-full bg-mint/12 px-2.5 py-1 text-[0.68rem] font-medium text-[#148a5d] dark:text-mint"
              title={candidate.remote_label || 'Remote / Worldwide Friendly'}
            >
              <Globe className="size-3 shrink-0" />
              <span>{candidate.remote_label || 'Remote / Worldwide'}</span>
            </span>
          )}
        </div>
      </div>

      <div className="relative mt-4 flex items-center justify-between gap-2 border-t border-line pt-3.5">
        {candidate.url ? (
          <a
            href={candidate.url.startsWith('http') ? candidate.url : `https://${candidate.url}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group/l inline-flex items-center gap-1 text-[0.78rem] text-muted transition-colors hover:text-ink"
          >
            <span className="link-draw">View Profile</span>
            <ArrowUpRight className="size-3.5 transition-transform duration-500 group-hover/l:translate-x-0.5 group-hover/l:-translate-y-0.5" />
          </a>
        ) : (
          <span className="text-[0.78rem] text-muted/70">No profile link</span>
        )}
        <button
          onClick={() => onDraftDM(candidate)}
          className="group/b relative inline-flex h-9 items-center gap-1.5 overflow-hidden rounded-full bg-flow/10 px-3.5 text-[0.78rem] font-medium text-flow transition-colors duration-500 hover:text-white"
        >
          <span className="absolute inset-0 translate-y-full rounded-full bg-flow transition-transform duration-500 ease-[var(--ease-apple)] group-hover/b:translate-y-0" aria-hidden="true" />
          <MessageSquare className="relative size-3.5" />
          <span className="relative">Draft Cold DM</span>
        </button>
      </div>
    </article>
  );
};
