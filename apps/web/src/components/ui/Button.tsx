import React, { useEffect, useRef, type ReactNode } from 'react';
import clsx from 'clsx';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { gsap, isCoarsePointer, motionEnabled } from '../../lib/motion';

type Variant = 'primary' | 'solid' | 'ghost' | 'light';
type Size = 'md' | 'sm';

const styles: Record<Variant, string> = {
  primary: 'bg-flow text-white shadow-[0_12px_30px_-12px_rgba(47,107,255,0.75)]',
  solid: 'bg-solid text-on-solid',
  light: 'bg-white text-[#0b1220]',
  ghost: 'bg-transparent text-ink ring-1 ring-ink/15 hover:ring-ink/30',
};

const fills: Record<Variant, string> = {
  primary: 'bg-[#0b1220] dark:bg-white',
  solid: 'bg-flow',
  light: 'bg-flow',
  ghost: 'bg-solid',
};

const hoverText: Record<Variant, string> = {
  primary: 'dark:group-hover:text-[#0b1220]',
  solid: 'group-hover:text-white',
  light: 'group-hover:text-white',
  ghost: 'group-hover:text-on-solid',
};

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  external?: boolean;
  variant?: Variant;
  size?: Size;
  /** 'up' = diagonal arrow (links out), 'right' = forward arrow, false = none */
  arrow?: 'up' | 'right' | false;
  icon?: ReactNode;
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit';
  title?: string;
}

/**
 * Pill button in the Flowkeit family: a magnetic pull toward the cursor, a
 * liquid fill that wipes up on hover and an arrow chip that swaps on hover.
 */
export const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  href,
  external,
  variant = 'primary',
  size = 'md',
  arrow = 'right',
  icon,
  className,
  disabled,
  type = 'button',
  title,
}) => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !motionEnabled() || isCoarsePointer()) return;
    const xTo = gsap.quickTo(el, 'x', { duration: 0.7, ease: 'elastic.out(1, 0.45)' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.7, ease: 'elastic.out(1, 0.45)' });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * 0.22);
      yTo((e.clientY - (r.top + r.height / 2)) * 0.32);
    };
    const leave = () => {
      xTo(0);
      yTo(0);
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
    };
  }, []);

  const Arrow = arrow === 'up' ? ArrowUpRight : ArrowRight;
  const chipTone =
    variant === 'primary' || variant === 'solid'
      ? 'bg-white/15 dark:bg-black/10'
      : 'bg-ink/5 group-hover:bg-white/15';

  const inner = (
    <>
      <span
        className={clsx(
          'absolute inset-0 translate-y-[101%] rounded-[inherit] transition-transform duration-700 ease-[var(--ease-apple)] group-hover:translate-y-0',
          fills[variant],
        )}
        aria-hidden="true"
      />
      {icon && <span className={clsx('relative z-10 transition-colors duration-500', hoverText[variant])}>{icon}</span>}
      <span className={clsx('relative z-10 transition-colors duration-500', hoverText[variant])}>{children}</span>
      {arrow && (
        <span
          className={clsx(
            'relative z-10 grid place-items-center overflow-hidden rounded-full transition-colors duration-500',
            size === 'sm' ? 'size-6' : 'size-8',
            chipTone,
            hoverText[variant],
          )}
          aria-hidden="true"
        >
          <Arrow
            className={clsx(
              'size-4 transition-transform duration-500 ease-[var(--ease-apple)]',
              arrow === 'up' ? 'group-hover:-translate-y-6 group-hover:translate-x-6' : 'group-hover:translate-x-6',
            )}
          />
          <Arrow
            className={clsx(
              'absolute size-4 transition-transform duration-500 ease-[var(--ease-apple)]',
              arrow === 'up'
                ? '-translate-x-6 translate-y-6 group-hover:translate-x-0 group-hover:translate-y-0'
                : '-translate-x-6 group-hover:translate-x-0',
            )}
          />
        </span>
      )}
    </>
  );

  const cls = clsx(
    'group relative inline-flex items-center justify-center overflow-hidden rounded-full font-medium tracking-[-0.01em] whitespace-nowrap will-change-transform select-none disabled:opacity-50',
    size === 'sm' ? 'h-10 gap-2 pl-4 text-[0.85rem]' : 'h-[3.25rem] gap-3 pl-6 text-[0.95rem]',
    arrow ? (size === 'sm' ? 'pr-2' : 'pr-2.5') : size === 'sm' ? 'pr-4' : 'pr-6',
    styles[variant],
    className,
  );

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        className={cls}
        title={title}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {inner}
      </a>
    );
  }
  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cls}
      title={title}
    >
      {inner}
    </button>
  );
};
