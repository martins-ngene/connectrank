import React from 'react';
import clsx from 'clsx';
import { RevealText } from './RevealText';

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  lines: string[];
  description?: string;
  className?: string;
  /** Put the description beside the title on large screens. */
  split?: boolean;
  gradientLine?: number;
}

/** Left-aligned section opener: numbered eyebrow, masked display title, mono lede. */
export const SectionHeading: React.FC<SectionHeadingProps> = ({
  index,
  eyebrow,
  lines,
  description,
  className,
  split = false,
  gradientLine,
}) => (
  <div className={clsx(split && 'lg:grid lg:grid-cols-[1.25fr_0.75fr] lg:items-end lg:gap-12', className)}>
    <div>
      <p className="eyebrow mb-5 flex items-center gap-3" data-reveal>
        <span className="text-flow">({index})</span>
        <span className="h-px w-8 bg-line" aria-hidden="true" />
        {eyebrow}
      </p>
      <RevealText
        lines={lines}
        className="display max-w-[16ch] text-[clamp(2.5rem,6vw,5.2rem)] text-ink"
        lineClassName={(i) => (i === gradientLine ? 'text-gradient' : undefined)}
      />
    </div>
    {description && (
      <p
        data-reveal
        className={clsx(
          'mt-6 max-w-lg font-mono text-[0.84rem] leading-[1.75] text-ink/70 sm:text-[0.9rem]',
          split && 'lg:mt-0 lg:pb-2',
        )}
      >
        {description}
      </p>
    )}
  </div>
);
