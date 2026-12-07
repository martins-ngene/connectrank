import React, { useState } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';

interface PitchBarProps {
  onSearch: (pitch: string) => void;
  isLoading: boolean;
  initialValue?: string;
}

const PRESET_PITCHES = [
  'Senior Backend Engineer (Python / AWS)',
  'Technical Recruiter / Talent Lead',
  'CEO / Founder',
];

export const PitchBar: React.FC<PitchBarProps> = ({
  onSearch,
  isLoading,
  initialValue = 'Senior Backend Engineer Python AWS',
}) => {
  const [pitch, setPitch] = useState(initialValue);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pitch.trim()) onSearch(pitch.trim());
  };

  const handleSelectPreset = (preset: string) => {
    setPitch(preset);
    onSearch(preset);
  };

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit} className="relative">
        <label htmlFor="pitch-input" className="eyebrow mb-2 block">
          Who are you looking for?
        </label>
        <div className="group relative flex items-center rounded-full bg-paper-2 ring-1 ring-line transition-[box-shadow,background] duration-500 focus-within:bg-surface focus-within:ring-2 focus-within:ring-flow/60 focus-within:shadow-[0_10px_40px_-14px_rgba(47,107,255,0.45)]">
          <Search className="pointer-events-none absolute left-4 size-4 text-flow" />
          <input
            id="pitch-input"
            type="text"
            value={pitch}
            onChange={(e) => setPitch(e.target.value)}
            placeholder="A role or skills, e.g. 'Backend Engineer'"
            className="h-12 w-full bg-transparent pr-28 pl-11 text-[0.9rem] text-ink placeholder:text-muted/70 outline-none"
          />
          {pitch && (
            <button
              type="button"
              onClick={() => setPitch('')}
              className="absolute right-[5.6rem] grid size-6 place-items-center rounded-full text-muted transition-colors hover:bg-ink/5 hover:text-ink"
              aria-label="Clear pitch"
            >
              <X className="size-3.5" />
            </button>
          )}
          <button
            type="submit"
            disabled={isLoading || !pitch.trim()}
            className="group/s absolute right-1.5 flex h-9 items-center gap-1.5 overflow-hidden rounded-full bg-flow pr-3 pl-4 text-[0.82rem] font-medium text-white shadow-[0_8px_20px_-8px_rgba(47,107,255,0.8)] transition-[transform,background] duration-300 hover:bg-flow-deep active:scale-95 disabled:opacity-50"
          >
            {isLoading ? (
              <span className="mx-3 size-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            ) : (
              <>
                <span>Search</span>
                <ArrowRight className="size-3.5 transition-transform duration-500 ease-[var(--ease-apple)] group-hover/s:translate-x-0.5" />
              </>
            )}
          </button>
        </div>
      </form>

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <span className="mr-1 font-mono text-[0.68rem] tracking-[0.1em] text-muted uppercase">Quick</span>
        {PRESET_PITCHES.map((preset) => (
          <button
            key={preset}
            onClick={() => handleSelectPreset(preset)}
            className="rounded-full bg-surface px-3 py-1.5 text-[0.75rem] text-ink/75 ring-1 ring-line transition-all duration-300 hover:-translate-y-0.5 hover:text-flow hover:ring-flow/40"
          >
            {preset}
          </button>
        ))}
      </div>
    </div>
  );
};
