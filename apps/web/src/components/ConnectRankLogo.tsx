import React, { useId } from 'react';

interface ConnectRankLogoProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
  className?: string;
  /** Draw the mark on its Flowkeit-style gradient tile. */
  withBackground?: boolean;
}

/**
 * ConnectRank mark. Same tile language as Flowkeit's "Pipeline F" (rounded
 * blue→sky square, soft top highlight, white strokes with node-tipped ends),
 * carrying ConnectRank's own glyph: three connections rising to a ranked apex.
 */
export const ConnectRankLogo: React.FC<ConnectRankLogoProps> = ({
  size = 28,
  className = '',
  withBackground = false,
  ...props
}) => {
  const uid = useId().replace(/:/g, '');
  const g = `cr-g-${uid}`;
  const h = `cr-h-${uid}`;
  const stroke = withBackground ? '#fff' : `url(#${g})`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="ConnectRank Logo"
      role="img"
      {...props}
    >
      <defs>
        <linearGradient id={g} x1="6" y1="2" x2="60" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#2F6BFF" />
          <stop offset="1" stopColor="#6CC3FF" />
        </linearGradient>
        <linearGradient id={h} x1="32" y1="0" x2="32" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fff" stopOpacity=".3" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      {withBackground && (
        <>
          <rect width="64" height="64" rx="16" fill={`url(#${g})`} />
          <rect x=".75" y=".75" width="62.5" height="62.5" rx="15.25" fill="none" stroke={`url(#${h})`} strokeWidth="1.5" />
        </>
      )}
      <path
        d="M15 44.5 26.5 33l8 6.5L45 24"
        stroke={stroke}
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="15" cy="44.5" r="4.2" fill={stroke} />
      <circle cx="26.5" cy="33" r="3.4" fill={withBackground ? '#2F6BFF' : '#fff'} stroke={stroke} strokeWidth="3" />
      <circle cx="47.5" cy="20.5" r="7.2" fill={stroke} />
      <path
        d="M47.5 15.6l1.25 3.65 3.65 1.25-3.65 1.25-1.25 3.65-1.25-3.65-3.65-1.25 3.65-1.25z"
        fill={withBackground ? '#2F6BFF' : '#fff'}
      />
    </svg>
  );
};
