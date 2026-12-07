import React, { useEffect, useLayoutEffect, useRef, type ElementType } from 'react';
import clsx from 'clsx';
import { gsap, motionEnabled } from '../../lib/motion';

interface RevealTextProps {
  /** One entry per visual line; words inside each line rise in sequence. */
  lines: string[];
  as?: ElementType;
  className?: string;
  lineClassName?: (i: number) => string | undefined;
  /** 'scroll' plays when it enters the viewport; 'load' plays once `ready` is true. */
  trigger?: 'scroll' | 'load';
  ready?: boolean;
  delay?: number;
  stagger?: number;
  id?: string;
}

/**
 * Masked word-by-word reveal. The real sentence stays available to screen
 * readers and search engines through aria-label.
 */
export const RevealText: React.FC<RevealTextProps> = ({
  lines,
  as: Tag = 'h2',
  className,
  lineClassName,
  trigger = 'scroll',
  ready = true,
  delay = 0,
  stagger = 0.055,
  id,
}) => {
  const ref = useRef<HTMLElement>(null);

  // Gradient lines: stretch one gradient across the whole line instead of
  // restarting it on every word (each word is its own masked box).
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !lineClassName || typeof ResizeObserver === 'undefined') return;
    const fit = () => {
      el.querySelectorAll<HTMLElement>('.split-line').forEach((line) => {
        const words = Array.from(line.querySelectorAll<HTMLElement>('.split-word.text-gradient'));
        if (words.length < 2) return;
        const x0 = words[0].offsetLeft;
        const last = words[words.length - 1];
        const width = last.offsetLeft + last.offsetWidth - x0;
        words.forEach((w) => {
          // words that wrapped onto a new visual row start their own gradient
          const sameRow = Math.abs(w.offsetTop - words[0].offsetTop) < 4;
          w.style.backgroundSize = sameRow ? `${width}px 100%` : '';
          w.style.backgroundPosition = sameRow ? `${-(w.offsetLeft - x0)}px 0` : '';
        });
      });
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    document.fonts?.ready.then(fit).catch(() => {});
    return () => ro.disconnect();
  }, [lineClassName, lines]);

  useEffect(() => {
    if (!ref.current || !motionEnabled()) return;
    const words = ref.current.querySelectorAll('.split-word');
    const ctx = gsap.context(() => {
      if (trigger === 'load' && !ready) {
        gsap.set(words, { yPercent: 118, rotate: 5 });
        return;
      }
      gsap.fromTo(
        words,
        { yPercent: 118, rotate: 5 },
        {
          yPercent: 0,
          rotate: 0,
          duration: 1.35,
          stagger,
          delay,
          ease: 'expo.out',
          scrollTrigger: trigger === 'scroll' ? { trigger: ref.current, start: 'top 88%' } : undefined,
        },
      );
    }, ref);
    return () => ctx.revert();
  }, [ready, trigger, delay, stagger]);

  return (
    <Tag ref={ref} id={id} className={className} aria-label={lines.join(' ')}>
      {lines.map((line, i) => (
        <span key={i} className="split-line" aria-hidden="true">
          {line.split(' ').map((w, j, arr) => (
            <span key={j} className={clsx('split-word origin-bottom-left', lineClassName?.(i))}>
              {w}
              {j < arr.length - 1 ? ' ' : ''}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
};
