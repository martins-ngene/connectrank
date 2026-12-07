import React, { createContext, useContext, useId, type ReactNode } from 'react';
import { motionEnabled } from '../../lib/motion';

/**
 * ConnectRank illustration set — "glass & orbs".
 * Frosted glass sheets, glossy gradient spheres and soft coloured light,
 * drawn to sit beside flowkeit.com's ink line-art without copying it.
 * Every loop is CSS (see index.css .ill-*) or SMIL that only renders when
 * motion is allowed, so reduced-motion visitors get still pictures.
 */

type Tone = 'flow' | 'sky' | 'peach' | 'butter' | 'mint' | 'ink';

const TONES: Record<Tone, [string, string, string]> = {
  flow: ['#a9c2ff', '#2f6bff', '#1638a8'],
  sky: ['#e1f4ff', '#6cc3ff', '#2a86d1'],
  peach: ['#ffeadd', '#ffb38a', '#de6d3f'],
  butter: ['#fff6d6', '#ffd166', '#d99a1c'],
  mint: ['#d4f7e9', '#3fcf98', '#168a5f'],
  ink: ['#7d89a3', '#26304a', '#0b1220'],
};

const IdCtx = createContext('ill');
const useP = () => useContext(IdCtx);

const INK = 'var(--ill-ink)';
const LINE = 'var(--ill-line)';

function Defs() {
  const p = useP();
  return (
    <defs>
      {(Object.keys(TONES) as Tone[]).map((t) => (
        <radialGradient key={t} id={`${p}-${t}`} cx="34%" cy="28%" r="78%">
          <stop offset="0" stopColor="#fff" stopOpacity="0.95" />
          <stop offset="0.16" stopColor={TONES[t][0]} />
          <stop offset="0.62" stopColor={TONES[t][1]} />
          <stop offset="1" stopColor={TONES[t][2]} />
        </radialGradient>
      ))}
      <linearGradient id={`${p}-glass`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" style={{ stopColor: 'var(--ill-ga)' }} />
        <stop offset="1" style={{ stopColor: 'var(--ill-gb)' }} />
      </linearGradient>
      <linearGradient id={`${p}-beam`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#2f6bff" />
        <stop offset="0.55" stopColor="#6cc3ff" />
        <stop offset="1" stopColor="#ffb38a" />
      </linearGradient>
      <filter id={`${p}-blur`} x="-60%" y="-60%" width="220%" height="220%">
        <feGaussianBlur stdDeviation="14" />
      </filter>
      <filter id={`${p}-soft`} x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="4" />
      </filter>
      <filter id={`${p}-drop`} x="-30%" y="-30%" width="160%" height="170%">
        <feDropShadow dx="0" dy="8" stdDeviation="9" style={{ floodColor: 'var(--ill-shadow)' }} floodOpacity="1" />
      </filter>
    </defs>
  );
}

function Frame({ children, label }: { children: ReactNode; label: string }) {
  const p = 'ill' + useId().replace(/[:«»]/g, '');
  return (
    <IdCtx.Provider value={p}>
      <svg viewBox="0 0 240 180" className="h-full w-full overflow-visible" role="img" aria-label={label}>
        <Defs />
        {children}
      </svg>
    </IdCtx.Provider>
  );
}

function Orb({
  cx,
  cy,
  r,
  tone = 'flow',
  className,
  style,
  children,
}: {
  cx: number;
  cy: number;
  r: number;
  tone?: Tone;
  className?: string;
  style?: React.CSSProperties;
  children?: ReactNode;
}) {
  const p = useP();
  return (
    <g className={className} style={style}>
      <circle cx={cx} cy={cy} r={r} fill={`url(#${p}-${tone})`} filter={r > 8 ? `url(#${p}-drop)` : undefined} />
      <ellipse
        cx={cx - r * 0.32}
        cy={cy - r * 0.44}
        rx={r * 0.42}
        ry={r * 0.2}
        fill="#fff"
        opacity="0.5"
        transform={`rotate(-22 ${cx - r * 0.32} ${cy - r * 0.44})`}
      />
      {children}
    </g>
  );
}

function Glass({
  x,
  y,
  w,
  h,
  r = 14,
  className,
  style,
  transform,
  drop = true,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  r?: number;
  className?: string;
  style?: React.CSSProperties;
  transform?: string;
  drop?: boolean;
}) {
  const p = useP();
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={r}
      fill={`url(#${p}-glass)`}
      style={{ stroke: 'var(--ill-gs)', ...style }}
      strokeWidth="1.2"
      filter={drop ? `url(#${p}-drop)` : undefined}
      className={className}
      transform={transform}
    />
  );
}

function Glow({ cx, cy, r, color }: { cx: number; cy: number; r: number; color: string }) {
  const p = useP();
  return <circle cx={cx} cy={cy} r={r} fill={color} filter={`url(#${p}-blur)`} style={{ opacity: 'var(--ill-glow)' }} />;
}

function Ground({ cx, cy, rx }: { cx: number; cy: number; rx: number }) {
  const p = useP();
  return <ellipse cx={cx} cy={cy} rx={rx} ry={rx * 0.12} fill="var(--ill-ink)" opacity="0.12" filter={`url(#${p}-soft)`} />;
}

function Bar({ x, y, w, tone = 'ink', className, style }: { x: number; y: number; w: number; tone?: 'ink' | 'flow'; className?: string; style?: React.CSSProperties }) {
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height={5}
      rx={2.5}
      fill={tone === 'flow' ? '#2f6bff' : INK}
      opacity={tone === 'flow' ? 0.9 : 0.14}
      className={className}
      style={style}
    />
  );
}

const Sparkle = ({ x, y, s = 1, fill = '#fff' }: { x: number; y: number; s?: number; fill?: string }) => (
  <path
    d={`M${x} ${y - 6 * s}l${1.6 * s} ${4.4 * s} ${4.4 * s} ${1.6 * s}-${4.4 * s} ${1.6 * s}-${1.6 * s} ${4.4 * s}-${1.6 * s}-${4.4 * s}-${4.4 * s}-${1.6 * s} ${4.4 * s}-${1.6 * s}z`}
    fill={fill}
  />
);

const Crown = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <path
    d={`M${x - 7 * s} ${y + 4 * s}l-1.5-${9 * s} ${5 * s} ${4 * s} ${3.5 * s}-${6 * s} ${3.5 * s} ${6 * s} ${5 * s}-${4 * s}-1.5 ${9 * s}z`}
    fill="#fff"
    strokeLinejoin="round"
  />
);

/* ------------------------------------------------------------ how it works */

export function ExportIllustration() {
  return (
    <Frame label="A LinkedIn Connections.csv sheet pouring contacts into ConnectRank">
      <Glow cx={120} cy={96} r={58} color="#6cc3ff" />
      <Ground cx={120} cy={170} rx={70} />
      <Glass x={66} y={30} w={92} h={110} transform="rotate(-9 112 85)" style={{ opacity: 0.6 }} />
      <g className="ill-float-alt">
        <Glass x={78} y={22} w={94} h={112} />
        <rect x={90} y={35} width={30} height={9} rx={4.5} fill="#2f6bff" />
        <text x={126} y={43} fontFamily="Geist Mono, monospace" fontSize="8" fill="#2f6bff" opacity="0.8">.csv</text>
        {[0, 1, 2, 3, 4].map((r) => (
          <g key={r}>
            <circle cx={95} cy={60 + r * 14} r={4} fill={r === 1 ? '#2f6bff' : r === 3 ? '#ffb38a' : INK} opacity={r === 1 || r === 3 ? 0.9 : 0.16} />
            <Bar x={104} y={57.5 + r * 14} w={r % 2 ? 34 : 44} tone={r === 1 ? 'flow' : 'ink'} />
            <Bar x={150} y={57.5 + r * 14} w={12} />
          </g>
        ))}
      </g>
      {[104, 124, 144].map((x, i) => (
        <circle key={x} cx={x} cy={142} r={4} fill={['#2f6bff', '#6cc3ff', '#ffb38a'][i]} className="ill-drop" style={{ animationDelay: `${i * 0.55}s` }} />
      ))}
      <Glass x={60} y={150} w={120} h={20} r={10} />
      <rect x={74} y={157} width={92} height={6} rx={3} fill={LINE} />
      <Orb cx={180} cy={38} r={17} tone="flow" className="ill-float">
        <path d="M180 30v14m-6-6 6 6 6-6" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </Orb>
    </Frame>
  );
}

export function BalanceIllustration() {
  return (
    <Frame label="A balance weighing skill match against hiring authority">
      <Glow cx={70} cy={80} r={44} color="#2f6bff" />
      <Glow cx={176} cy={84} r={40} color="#ffd166" />
      <Ground cx={120} cy={164} rx={56} />
      <FulcrumAndBeam />
    </Frame>
  );
}

function FulcrumAndBeam() {
  const p = useP();
  return (
    <>
      <path d="M120 104 96 156h48z" fill={`url(#${p}-glass)`} style={{ stroke: 'var(--ill-gs)' }} strokeWidth="1.2" strokeLinejoin="round" filter={`url(#${p}-drop)`} />
      <circle cx={120} cy={110} r={4} fill="#2f6bff" />
      <g className="ill-tilt" style={{ transformOrigin: '120px 106px' }}>
        <rect x={34} y={101} width={172} height={9} rx={4.5} fill={`url(#${p}-beam)`} filter={`url(#${p}-drop)`} />
        <path d="M60 101V86M180 101V90" stroke="var(--ill-ink)" strokeOpacity="0.25" strokeWidth="1.5" />
        <Orb cx={60} cy={70} r={22} tone="flow">
          <Sparkle x={60} y={70} s={1.3} />
        </Orb>
        <Orb cx={180} cy={76} r={17} tone="butter">
          <Crown x={180} y={76} s={0.9} />
        </Orb>
      </g>
      <text x={42} y={136} fontFamily="Geist Mono, monospace" fontSize="8.5" fill={INK} opacity="0.55">skill</text>
      <text x={164} y={136} fontFamily="Geist Mono, monospace" fontSize="8.5" fill={INK} opacity="0.55">authority</text>
    </>
  );
}

export function OutreachIllustration() {
  const motion = motionEnabled();
  return (
    <Frame label="A drafted outreach message flying to a decision-maker">
      <Glow cx={100} cy={84} r={54} color="#ffb38a" />
      <Ground cx={110} cy={166} rx={70} />
      <g className="ill-float-alt">
        <Glass x={28} y={40} w={138} h={84} r={20} />
        <path d="M52 122 46 140l22-16" fill="var(--ill-ga)" style={{ stroke: 'var(--ill-gs)' }} strokeWidth="1.2" strokeLinejoin="round" />
        <Orb cx={52} cy={62} r={10} tone="peach" />
        <Bar x={70} y={57} w={44} />
        <Bar x={70} y={66} w={26} />
        <Bar x={44} y={84} w={104} tone="flow" className="ill-type" />
        <Bar x={44} y={95} w={88} className="ill-type" style={{ animationDelay: '0.3s' }} />
        <Bar x={44} y={106} w={60} className="ill-type" style={{ animationDelay: '0.6s' }} />
      </g>
      <path d="M166 66 C 186 52, 196 38, 214 26" stroke="#2f6bff" strokeWidth="1.6" strokeDasharray="2 6" strokeLinecap="round" fill="none" opacity="0.7" className="ill-dash" />
      <Orb cx={214} cy={24} r={14} tone="flow" className="ill-float">
        <path d="M207 25l14-7-5 15-3-6z" fill="#fff" />
      </Orb>
      <g className="ill-float" style={{ animationDelay: '1.2s' }}>
        <Glass x={150} y={118} w={66} h={32} r={16} />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={170 + i * 13} cy={134} r={3.4} fill="#2f6bff" className={motion ? 'ill-pulse' : undefined} style={{ animationDelay: `${i * 0.25}s` }} />
        ))}
      </g>
    </Frame>
  );
}

/* --------------------------------------------------------------- features */

export function SemanticIllustration() {
  const pts: [number, number, boolean][] = [
    [78, 62, false], [96, 44, false], [150, 48, true], [170, 70, false], [176, 104, false],
    [152, 126, true], [112, 132, false], [80, 112, false], [134, 86, true], [104, 92, false],
    [124, 58, true], [160, 92, true], [92, 76, false], [140, 108, false],
  ];
  const q: [number, number] = [118, 96];
  return (
    <Frame label="Semantic vectors clustering around your search">
      <SemanticBody pts={pts} q={q} />
    </Frame>
  );
}

function SemanticBody({ pts, q }: { pts: [number, number, boolean][]; q: [number, number] }) {
  const p = useP();
  const motion = motionEnabled();
  return (
    <>
      <Glow cx={124} cy={88} r={60} color="#6cc3ff" />
      <circle cx={124} cy={88} r={66} fill={`url(#${p}-glass)`} style={{ stroke: 'var(--ill-gs)' }} strokeWidth="1.2" filter={`url(#${p}-drop)`} />
      <ellipse cx={124} cy={88} rx={66} ry={20} fill="none" stroke={LINE} strokeWidth="1.2" />
      <ellipse cx={124} cy={88} rx={26} ry={66} fill="none" stroke={LINE} strokeWidth="1.2" />
      <g className="ill-spin" style={{ transformOrigin: '124px 88px' }}>
        <ellipse cx={124} cy={88} rx={86} ry={24} fill="none" stroke="#2f6bff" strokeOpacity="0.35" strokeDasharray="1 6" strokeLinecap="round" strokeWidth="1.6" transform="rotate(-18 124 88)" />
      </g>
      {pts.filter((t) => t[2]).map(([x, y], i) => (
        <path key={i} d={`M${q[0]} ${q[1]}L${x} ${y}`} stroke="#2f6bff" strokeWidth="1.4" strokeDasharray="2 4" className="ill-dash" opacity="0.75" />
      ))}
      {pts.map(([x, y, hit], i) =>
        hit ? (
          <circle key={i} cx={x} cy={y} r={4.6} fill={i % 2 ? '#6cc3ff' : '#2f6bff'} className={motion ? 'ill-pulse' : undefined} style={{ animationDelay: `${i * 0.2}s` }} />
        ) : (
          <circle key={i} cx={x} cy={y} r={2.6} fill={INK} opacity="0.25" />
        ),
      )}
      <Orb cx={q[0]} cy={q[1]} r={12} tone="flow">
        <Sparkle x={q[0]} y={q[1]} s={0.85} />
      </Orb>
      <g className="ill-float" style={{ animationDelay: '0.8s' }}>
        <Glass x={168} y={18} w={58} h={22} r={11} />
        <text x={178} y={33} fontFamily="Geist Mono, monospace" fontSize="8.5" fill="#2f6bff">384-d</text>
      </g>
    </>
  );
}

export function AuthorityIllustration() {
  return (
    <Frame label="A podium lifting decision-makers to the top">
      <AuthorityBody />
    </Frame>
  );
}

function AuthorityBody() {
  const p = useP();
  const motion = motionEnabled();
  const cols = [
    { x: 46, h: 54, tone: 'sky' as Tone, r: 13, n: '2' },
    { x: 100, h: 88, tone: 'butter' as Tone, r: 18, n: '1' },
    { x: 154, h: 36, tone: 'peach' as Tone, r: 11, n: '3' },
  ];
  return (
    <>
      <Glow cx={120} cy={70} r={50} color="#ffd166" />
      <Ground cx={120} cy={166} rx={82} />
      {motion && (
        <>
          <circle cx={120} cy={50} r={30} fill="none" stroke="#ffd166" strokeWidth="1.5" className="ill-pulse" />
          <circle cx={120} cy={50} r={42} fill="none" stroke="#ffd166" strokeOpacity="0.5" strokeWidth="1" className="ill-pulse" style={{ animationDelay: '0.6s' }} />
        </>
      )}
      {cols.map((c, i) => (
        <g key={c.n}>
          <rect x={c.x} y={160 - c.h} width={40} height={c.h} rx={10} fill={`url(#${p}-glass)`} style={{ stroke: 'var(--ill-gs)' }} strokeWidth="1.2" filter={`url(#${p}-drop)`} />
          <text x={c.x + 20} y={160 - c.h + 22} textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="11" fill={INK} opacity="0.45">
            {c.n}
          </text>
          <Orb cx={c.x + 20} cy={160 - c.h - c.r - 4} r={c.r} tone={c.tone} className="ill-float" style={{ animationDelay: `${i * 0.7}s` }}>
            {c.n === '1' && <Crown x={c.x + 20} y={160 - c.h - c.r - 3} s={0.95} />}
          </Orb>
        </g>
      ))}
    </>
  );
}

export function RemoteIllustration() {
  return (
    <Frame label="A glass globe with remote-first companies in orbit">
      <RemoteBody />
    </Frame>
  );
}

function RemoteBody() {
  const p = useP();
  const motion = motionEnabled();
  const orbit = 'M30 112a92 26 -14 1 0 180 -42a92 26 -14 1 0 -180 42';
  return (
    <>
      <Glow cx={120} cy={90} r={56} color="#3fcf98" />
      <Ground cx={120} cy={168} rx={56} />
      <circle cx={120} cy={90} r={54} fill={`url(#${p}-sky)`} opacity="0.25" />
      <circle cx={120} cy={90} r={54} fill={`url(#${p}-glass)`} style={{ stroke: 'var(--ill-gs)' }} strokeWidth="1.2" filter={`url(#${p}-drop)`} />
      {[54, 34, 13].map((rx) => (
        <ellipse key={rx} cx={120} cy={90} rx={rx} ry={54} fill="none" stroke={LINE} strokeWidth="1.2" />
      ))}
      {[-30, 0, 30].map((dy) => (
        <ellipse key={dy} cx={120} cy={90 + dy} rx={Math.sqrt(54 * 54 - dy * dy)} ry={7} fill="none" stroke={LINE} strokeWidth="1.2" />
      ))}
      {[
        [98, 70],
        [142, 98],
        [116, 116],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={4} fill="#3fcf98" className={motion ? 'ill-pulse' : undefined} style={{ animationDelay: `${i * 0.5}s` }} />
      ))}
      <path d={orbit} fill="none" stroke="#2f6bff" strokeOpacity="0.4" strokeWidth="1.4" strokeDasharray="1 6" strokeLinecap="round" />
      {(['flow', 'peach', 'mint'] as Tone[]).map((t, i) => (
        <Orb key={t} cx={0} cy={0} r={i === 0 ? 9 : 7} tone={t} style={motion ? undefined : { transform: `translate(${[210, 34, 160][i]}px, ${[70, 110, 122][i]}px)` }}>
          {motion && (
            <animateMotion dur="9s" repeatCount="indefinite" begin={`${-i * 3}s`} path={orbit} rotate="0" />
          )}
        </Orb>
      ))}
    </>
  );
}

export function DraftsIllustration() {
  return (
    <Frame label="Three outreach templates fanned out like cards">
      <DraftsBody />
    </Frame>
  );
}

function DraftsBody() {
  const cards: { tone: Tone; rot: number; dx: number; dy: number }[] = [
    { tone: 'mint', rot: 9, dx: 22, dy: -6 },
    { tone: 'peach', rot: -6, dx: -16, dy: 2 },
  ];
  return (
    <>
      <Glow cx={120} cy={92} r={56} color="#ffb38a" />
      <Ground cx={120} cy={166} rx={72} />
      {cards.map((c) => (
        <g key={c.tone} transform={`translate(${c.dx} ${c.dy}) rotate(${c.rot} 120 92)`} opacity="0.85">
          <Glass x={58} y={50} w={124} h={84} r={16} />
          <Orb cx={76} cy={68} r={8} tone={c.tone} />
          <Bar x={90} y={65.5} w={40} />
        </g>
      ))}
      <g className="ill-cycle">
        <Glass x={58} y={50} w={124} h={84} r={16} />
        <Orb cx={76} cy={68} r={8} tone="flow" />
        <Bar x={90} y={62} w={52} />
        <Bar x={90} y={71} w={30} />
        <Bar x={70} y={90} w={96} tone="flow" />
        <Bar x={70} y={100} w={84} />
        <Bar x={70} y={110} w={58} />
        <rect x={136} y={116} width={36} height={12} rx={6} fill="#2f6bff" />
      </g>
      <g className="ill-float" style={{ animationDelay: '0.4s' }}>
        <Glass x={160} y={26} w={56} h={22} r={11} />
        <text x={170} y={41} fontFamily="Geist Mono, monospace" fontSize="8.5" fill="#2f6bff">3 tones</text>
      </g>
    </>
  );
}

export function PrivacyIllustration() {
  return (
    <Frame label="A shield over memory, with data evaporating after the session">
      <PrivacyBody />
    </Frame>
  );
}

function PrivacyBody() {
  const p = useP();
  return (
    <>
      <Glow cx={120} cy={96} r={56} color="#2f6bff" />
      <Ground cx={120} cy={164} rx={70} />
      <Glass x={56} y={84} w={128} h={64} r={14} />
      {Array.from({ length: 9 }).map((_, i) => (
        <g key={i}>
          <rect x={66 + i * 13} y={78} width={5} height={7} rx={1.5} fill={INK} opacity="0.2" />
          <rect x={66 + i * 13} y={147} width={5} height={7} rx={1.5} fill={INK} opacity="0.2" />
        </g>
      ))}
      <text x={68} y={140} fontFamily="Geist Mono, monospace" fontSize="8.5" fill={INK} opacity="0.5">RAM · 0 disk</text>
      {[
        [84, 78, '#6cc3ff'],
        [104, 72, '#2f6bff'],
        [140, 74, '#ffb38a'],
        [158, 78, '#6cc3ff'],
        [122, 70, '#ffd166'],
      ].map(([x, y, c], i) => (
        <rect key={i} x={Number(x)} y={Number(y) - 10} width={7} height={7} rx={2} fill={String(c)} className="ill-evaporate" style={{ animationDelay: `${i * 0.6}s` }} />
      ))}
      <g className="ill-float">
        <path
          d="M120 62c10 6 20 8 30 8v26c0 20-14 32-30 38-16-6-30-18-30-38V70c10 0 20-2 30-8z"
          fill={`url(#${p}-flow)`}
          filter={`url(#${p}-drop)`}
        />
        <path d="M108 66c4-2 8-3 12-6" stroke="#fff" strokeOpacity="0.6" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M108 98l8 8 16-17" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
      <g className="ill-float-alt">
        <circle cx={196} cy={44} r={20} fill={`url(#${p}-glass)`} style={{ stroke: 'var(--ill-gs)' }} strokeWidth="1.2" filter={`url(#${p}-drop)`} />
        <circle cx={196} cy={44} r={14} fill="none" stroke={LINE} strokeWidth="3" />
        <circle cx={196} cy={44} r={14} fill="none" stroke="#2f6bff" strokeWidth="3" strokeLinecap="round" strokeDasharray="60 28" className="ill-ring" transform="rotate(-90 196 44)" />
        <text x={196} y={47} textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="7.5" fill={INK} opacity="0.7">30m</text>
      </g>
    </>
  );
}

export function OpenSourceIllustration() {
  return (
    <Frame label="Open code brackets around a commit graph">
      <OpenSourceBody />
    </Frame>
  );
}

function OpenSourceBody() {
  const p = useP();
  return (
    <>
      <Glow cx={120} cy={86} r={54} color="#6cc3ff" />
      <Ground cx={120} cy={164} rx={66} />
      <g filter={`url(#${p}-drop)`}>
        <path d="M86 48 54 86l32 38" stroke={`url(#${p}-beam)`} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M154 48l32 38-32 38" stroke={`url(#${p}-beam)`} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M134 40 106 132" stroke="var(--ill-ga)" strokeWidth="12" strokeLinecap="round" />
      </g>
      <path d="M86 48 54 86l32 38M154 48l32 38-32 38" stroke="#fff" strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" transform="translate(-2 -3)" />
      <path d="M70 152h100M110 152c0-12 20-12 20-24" stroke="var(--ill-ink)" strokeOpacity="0.25" strokeWidth="2" fill="none" strokeLinecap="round" />
      <Orb cx={70} cy={152} r={6} tone="flow" />
      <Orb cx={110} cy={152} r={6} tone="sky" />
      <Orb cx={130} cy={128} r={6} tone="mint" className="ill-float" />
      <Orb cx={170} cy={152} r={6} tone="peach" />
      <g className="ill-float" style={{ animationDelay: '0.6s' }}>
        <Glass x={172} y={22} w={46} h={22} r={11} />
        <text x={195} y={37} textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="8.5" fill="#2f6bff">MIT</text>
      </g>
    </>
  );
}
