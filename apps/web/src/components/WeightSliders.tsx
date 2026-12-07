import React from 'react';
import clsx from 'clsx';
import * as Slider from '@radix-ui/react-slider';
import { RotateCcw, Brain, Crown, Globe } from 'lucide-react';

interface WeightSlidersProps {
  semanticWeight: number; // 0.0 to 1.0
  authorityWeight: number; // 0.0 to 1.0
  topK: number;
  minAuthority: number | undefined;
  remoteOnly: boolean;
  onChangeWeights: (sem: number, auth: number) => void;
  onChangeTopK: (topK: number) => void;
  onChangeMinAuthority: (minAuth: number | undefined) => void;
  onChangeRemoteOnly: (enabled: boolean) => void;
  onReset: () => void;
}

const TIERS: { label: string; val: number | undefined }[] = [
  { label: 'All', val: undefined },
  { label: 'Senior (0.4+)', val: 0.4 },
  { label: 'Leads (0.7+)', val: 0.7 },
  { label: 'Founders/CTOs (1.0)', val: 1.0 },
];

export const WeightSliders: React.FC<WeightSlidersProps> = ({
  semanticWeight,
  authorityWeight,
  topK,
  minAuthority,
  remoteOnly,
  onChangeWeights,
  onChangeTopK,
  onChangeMinAuthority,
  onChangeRemoteOnly,
  onReset,
}) => {
  const semPercent = Math.round(semanticWeight * 100);
  const authPercent = Math.round(authorityWeight * 100);

  const handleSliderChange = (value: number[]) => {
    const sem = value[0] / 100;
    const auth = Number((1 - sem).toFixed(2));
    onChangeWeights(sem, auth);
  };

  return (
    <div className="w-full space-y-5 rounded-3xl bg-paper-2/70 p-4 ring-1 ring-line sm:p-5">
      <div className="flex items-center justify-between">
        <span className="text-[0.88rem] font-medium tracking-[-0.01em] text-ink">Ranking Formula &amp; Authority Tuner</span>
        <button
          onClick={onReset}
          className="group flex items-center gap-1 rounded-full px-2 py-1 text-[0.72rem] text-muted transition-colors hover:bg-ink/5 hover:text-ink"
          title="Reset to 60/40 defaults"
        >
          <RotateCcw className="size-3 transition-transform duration-500 group-hover:-rotate-180" />
          <span>Reset</span>
        </button>
      </div>

      {/* Composite ratio */}
      <div>
        <div className="mb-3 flex items-end justify-between">
          <span className="flex flex-col">
            <span className="flex items-center gap-1 text-[0.7rem] text-muted">
              <Brain className="size-3 text-flow" /> Semantic
            </span>
            <span className="text-[1.5rem] leading-none font-medium tracking-[-0.04em] text-flow tabular-nums">{semPercent}%</span>
          </span>
          <span className="flex flex-col items-end">
            <span className="flex items-center gap-1 text-[0.7rem] text-muted">
              Authority <Crown className="size-3 text-[#d99a1c]" />
            </span>
            <span className="text-[1.5rem] leading-none font-medium tracking-[-0.04em] text-[#c48a10] tabular-nums dark:text-butter">{authPercent}%</span>
          </span>
        </div>
        <Slider.Root
          className="relative flex h-6 w-full cursor-pointer touch-none items-center select-none"
          value={[semPercent]}
          max={100}
          min={0}
          step={5}
          onValueChange={handleSliderChange}
        >
          <Slider.Track className="relative h-2 grow overflow-hidden rounded-full bg-gradient-to-r from-flow/15 to-butter/40">
            <Slider.Range className="absolute h-full rounded-full bg-gradient-to-r from-flow to-sky" />
          </Slider.Track>
          <Slider.Thumb
            className="block size-6 rounded-full bg-white shadow-[0_2px_10px_rgba(11,18,32,0.25),0_0_0_1px_rgba(11,18,32,0.06)] transition-transform duration-300 hover:scale-110 focus:outline-none focus-visible:ring-4 focus-visible:ring-flow/30 active:scale-95"
            aria-label="Composite ratio"
          />
        </Slider.Root>
        <p className="mt-2 font-mono text-[0.66rem] text-muted">Slide right for skill match · left for authority</p>
      </div>

      {/* Seniority + count */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <label className="text-[0.75rem] text-muted">Seniority Tier</label>
          <label className="flex items-center gap-1.5 text-[0.72rem] text-muted">
            Show
            <select
              value={topK}
              onChange={(e) => onChangeTopK(Number(e.target.value))}
              className="rounded-full bg-surface px-2.5 py-1 text-[0.72rem] text-ink ring-1 ring-line outline-none focus:ring-flow"
            >
              <option value={10}>Top 10</option>
              <option value={15}>Top 15</option>
              <option value={25}>Top 25</option>
              <option value={50}>Top 50</option>
            </select>
          </label>
        </div>
        <div className="grid grid-cols-2 gap-1 rounded-2xl bg-ink/[0.04] p-1">
          {TIERS.map((tier) => {
            const active = minAuthority === tier.val;
            return (
              <button
                key={tier.label}
                onClick={() => onChangeMinAuthority(tier.val)}
                aria-pressed={active}
                className={clsx(
                  'rounded-xl px-2 py-2 text-[0.74rem] transition-all duration-300',
                  active ? 'bg-surface font-medium text-ink shadow-[0_2px_8px_-2px_rgba(11,18,32,0.18)]' : 'text-muted hover:text-ink',
                )}
              >
                {tier.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Remote toggle */}
      <div className="flex items-center justify-between gap-3 rounded-2xl bg-surface p-3 ring-1 ring-line">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className={clsx('grid size-8 shrink-0 place-items-center rounded-full transition-colors', remoteOnly ? 'bg-mint/15 text-mint' : 'bg-ink/5 text-muted')}>
            <Globe className="size-4" />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-[0.8rem] font-medium text-ink">Remote / Anywhere / Worldwide Only</span>
            <span className="block text-[0.68rem] text-muted">70+ verified remote-first employers</span>
          </span>
        </div>
        <button
          type="button"
          role="switch"
          id="remote-worldwide-toggle"
          aria-checked={remoteOnly}
          onClick={() => onChangeRemoteOnly(!remoteOnly)}
          title="Toggle Remote / Worldwide / Global Company filter"
          className={clsx(
            'relative inline-flex h-[30px] w-[50px] shrink-0 items-center rounded-full transition-colors duration-300',
            remoteOnly ? 'bg-mint' : 'bg-ink/15',
          )}
        >
          <span
            className={clsx(
              'inline-block size-[26px] rounded-full bg-white shadow-[0_2px_6px_rgba(0,0,0,0.25)] transition-transform duration-500 ease-[var(--ease-apple)]',
              remoteOnly ? 'translate-x-[22px]' : 'translate-x-[2px]',
            )}
          />
        </button>
      </div>
    </div>
  );
};
