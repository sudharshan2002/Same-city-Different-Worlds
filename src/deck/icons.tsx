import type { CSSProperties } from 'react';
import { cn } from './canvas';

export type IconName =
  | 'clock'
  | 'strands'
  | 'person'
  | 'crew'
  | 'calendar'
  | 'frame'
  | 'script'
  | 'nocross'
  | 'moon'
  | 'camera'
  | 'mic'
  | 'light'
  | 'van'
  | 'key'
  | 'phone'
  | 'cup'
  | 'thread'
  | 'bag'
  | 'notebook'
  | 'laptop'
  | 'door'
  | 'bus'
  | 'water'
  | 'check'
  | 'warn'
  | 'film'
  | 'captions'
  | 'speaker'
  | 'shield'
  | 'pin'
  | 'lens'
  | 'tripod'
  | 'drive'
  | 'bell'
  | 'coat'
  | 'rain'
  | 'sunset'
  | 'map'
  | 'eye'
  | 'pound';

const PATHS: Record<IconName, string[]> = {
  clock: ['M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18', 'M12 7v5l3.5 2'],
  strands: ['M3 7c4-2 6 2 9 0s5-2 9 0', 'M3 12c4-2 6 2 9 0s5-2 9 0', 'M3 17c4-2 6 2 9 0s5-2 9 0'],
  person: ['M12 4.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7', 'M5 20c1.4-3.8 4-5.5 7-5.5s5.6 1.7 7 5.5'],
  crew: ['M8 5a3 3 0 1 0 0 6a3 3 0 1 0 0-6', 'M16.5 6a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5', 'M2.5 19c1-3.4 3-5 5.5-5s4.5 1.6 5.5 5', 'M14 14.6c.8-.4 1.6-.6 2.5-.6 2.2 0 4 1.4 5 4.5'],
  calendar: ['M4 6h16v14H4z', 'M4 10.5h16', 'M8.5 3.5v4', 'M15.5 3.5v4'],
  frame: ['M3 7V4h3', 'M18 4h3v3', 'M21 17v3h-3', 'M6 20H3v-3', 'M7 8h10v8H7z'],
  script: ['M6 3h9l4 4v14H6z', 'M15 3v4h4', 'M9 11h7', 'M9 14.5h7', 'M9 18h4'],
  nocross: ['M3 6h18', 'M3 12h18', 'M3 18h18', 'M8 3l8 18'],
  moon: ['M19 14.5A8 8 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z'],
  camera: ['M3 8h13v10H3z', 'M16 11l5-3v10l-5-3', 'M6 5.5h5'],
  mic: ['M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3', 'M6 11a6 6 0 0 0 12 0', 'M12 17v4', 'M9 21h6'],
  light: ['M4 5h9v9H4z', 'M13 7l7-3', 'M13 9.5h8', 'M13 12l7 3', 'M8.5 14v6', 'M5.5 20h6'],
  van: ['M2 7h12v9H2z', 'M14 10h4l3 3v3h-7', 'M6 18.5a1.6 1.6 0 1 0 0-.1', 'M17 18.5a1.6 1.6 0 1 0 0-.1'],
  key: ['M7.5 9a4 4 0 1 0 0 8a4 4 0 1 0 0-8', 'M11.5 13H21', 'M18 13v3.5', 'M15 13v2.5'],
  phone: ['M7 2.5h10v19H7z', 'M10.5 18.5h3', 'M9.5 9.5h.01', 'M12 9.5h.01', 'M14.5 9.5h.01'],
  cup: ['M5 8h11v6a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z', 'M16 10h1.5a2.5 2.5 0 0 1 0 5H16', 'M9 3.5c-1 1 1 2 0 3', 'M12.5 3.5c-1 1 1 2 0 3'],
  thread: ['M3 14c3-6 5 6 8 0s5-6 8 0', 'M19 14l2-1'],
  bag: ['M5 9h14l-1 11H6z', 'M9 9V7a3 3 0 0 1 6 0v2'],
  notebook: ['M6 3h12v18H6z', 'M9 3v18', 'M12 8h4', 'M12 11.5h4'],
  laptop: ['M5 5h14v10H5z', 'M2.5 18.5h19', 'M8 9h8', 'M8 12h5'],
  door: ['M6 3h12v18H6z', 'M15 12h.01', 'M9 7h6'],
  bus: ['M5 3h14v15H5z', 'M5 11h14', 'M8 18v2.5', 'M16 18v2.5', 'M8 14.5h.01', 'M16 14.5h.01'],
  water: ['M3 9c2-2 4-2 6 0s4 2 6 0 4-2 6 0', 'M3 14c2-2 4-2 6 0s4 2 6 0 4-2 6 0', 'M3 19c2-2 4-2 6 0s4 2 6 0 4-2 6 0'],
  check: ['M4.5 12.5l4.5 4.5L19.5 6.5'],
  warn: ['M12 3.5L21.5 20h-19z', 'M12 10v4.5', 'M12 17.2h.01'],
  film: ['M4 3h16v18H4z', 'M8 3v18', 'M16 3v18', 'M4 8h4', 'M4 16h4', 'M16 8h4', 'M16 16h4'],
  captions: ['M3 5h18v14H3z', 'M10.5 10a2.5 2.5 0 1 0 0 4', 'M17 10a2.5 2.5 0 1 0 0 4'],
  speaker: ['M4 9h4l5-4v14l-5-4H4z', 'M16.5 9a4 4 0 0 1 0 6', 'M19 6.5a7.5 7.5 0 0 1 0 11'],
  shield: ['M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z', 'M8.5 12l2.5 2.5 4.5-5'],
  pin: ['M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21z', 'M12 7a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5'],
  lens: ['M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18', 'M12 7a5 5 0 1 0 0 10a5 5 0 1 0 0-10', 'M12 10.5a1.5 1.5 0 1 0 0 3a1.5 1.5 0 1 0 0-3'],
  tripod: ['M9 3h6v4H9z', 'M12 7v4', 'M12 11l-6 10', 'M12 11l6 10', 'M12 11v10'],
  drive: ['M3 6h18v12H3z', 'M3 13h18', 'M17 15.5h.01', 'M14 15.5h.01'],
  bell: ['M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z', 'M10 20.5a2 2 0 0 0 4 0'],
  coat: ['M8 3l4 3 4-3 4 4-2 3v11H6V10L4 7z', 'M12 6v15'],
  rain: ['M7 14l-1.5 4', 'M12 14l-1.5 4', 'M17 14l-1.5 4', 'M6 11a5 5 0 0 1 9.6-2A3.5 3.5 0 1 1 17.5 11z'],
  sunset: ['M3 17h18', 'M6 17a6 6 0 0 1 12 0', 'M12 5v3', 'M4.5 9.5l2 2', 'M19.5 9.5l-2 2', 'M8 21h8'],
  map: ['M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z', 'M9 4v14', 'M15 6v14'],
  eye: ['M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z', 'M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6'],
  pound: ['M16 6.5a3.5 3.5 0 0 0-6.5 1.8V19', 'M7 19h10', 'M7 12.5h7'],
};

export function Icon({
  name,
  size = 24,
  stroke = 1.5,
  className,
  style,
}: {
  name: IconName;
  size?: number;
  stroke?: number;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      className={cn('icon', className)}
      style={style}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

/** Three typing dots — the film's central motif and logo mark. */
export function Dots({ size = 10, gap = 7, className, live = true }: { size?: number; gap?: number; className?: string; live?: boolean }) {
  return (
    <span className={cn('dots', live && 'dots-live', className)} style={{ gap }} aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <i key={i} style={{ width: size, height: size }} />
      ))}
    </span>
  );
}

/** Compact wordmark used in slide chrome and controls. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('logo', className)}>
      <Dots size={5} gap={3} live={false} />
      <span>
        SC<em>/</em>DW
      </span>
    </span>
  );
}

export type StrandId = 'alena' | 'tj' | 'sudharshan';

/** Vector emblems for the three strands. */
export function StrandMark({ id, size = 56, className }: { id: StrandId; size?: number; className?: string }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 64 64',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    className: cn('strand-mark', className),
    'aria-hidden': true,
  };
  if (id === 'alena')
    return (
      <svg {...common}>
        <rect className="dr" pathLength={1} x="8" y="14" width="48" height="36" />
        <path className="dr" pathLength={1} d="M8 40h48" />
        <path className="dr" pathLength={1} d="M14 46h36" strokeDasharray="2 3" />
        <path className="dr" pathLength={1} d="M44 14v8" />
        <circle cx="44" cy="25" r="3.5" fill="currentColor" stroke="none" />
      </svg>
    );
  if (id === 'tj')
    return (
      <svg {...common}>
        <path className="dr" pathLength={1} d="M4 18h56M4 46h56" />
        <circle className="dr" pathLength={1} cx="20" cy="32" r="8" />
        <path className="dr" pathLength={1} d="M28 32h26M48 32v6M42 32v4" />
      </svg>
    );
  return (
    <svg {...common}>
      <rect className="dr" pathLength={1} x="12" y="12" width="40" height="40" />
      <path className="dr" pathLength={1} d="M19 22h26M19 29h18M19 36h22" />
      <path className="caret" d="M19 44h8" strokeWidth={2.4} />
    </svg>
  );
}

const LAUREL_P0 = [96, 172];
const LAUREL_P1 = [18, 150];
const LAUREL_P2 = [46, 34];

/** Leaves distributed along a quadratic Bézier stem, alternating sides. */
const LAUREL_LEAVES = Array.from({ length: 11 }, (_, i) => {
  const t = 0.1 + (i / 10) * 0.86;
  const u = 1 - t;
  const x = u * u * LAUREL_P0[0] + 2 * u * t * LAUREL_P1[0] + t * t * LAUREL_P2[0];
  const y = u * u * LAUREL_P0[1] + 2 * u * t * LAUREL_P1[1] + t * t * LAUREL_P2[1];
  const tx = 2 * u * (LAUREL_P1[0] - LAUREL_P0[0]) + 2 * t * (LAUREL_P2[0] - LAUREL_P1[0]);
  const ty = 2 * u * (LAUREL_P1[1] - LAUREL_P0[1]) + 2 * t * (LAUREL_P2[1] - LAUREL_P1[1]);
  const len = Math.hypot(tx, ty);
  const side = i % 2 === 0 ? 1 : -1;
  const nx = (-ty / len) * side;
  const ny = (tx / len) * side;
  const angle = (Math.atan2(ty, tx) * 180) / Math.PI + 90 + side * 28;
  return { x: x + nx * 7, y: y + ny * 7, angle };
});

/** Festival laurel, drawn as vectors. */
export function Laurel({ size = 220, className }: { size?: number; className?: string }) {
  const stem = `M${LAUREL_P0.join(' ')}Q${LAUREL_P1.join(' ')} ${LAUREL_P2.join(' ')}`;
  const branch = (flip: boolean) => (
    <g transform={flip ? 'translate(200 0) scale(-1 1)' : undefined}>
      <path className="dr" pathLength={1} d={stem} />
      {LAUREL_LEAVES.map((l, i) => (
        <ellipse
          key={i}
          className="leaf"
          cx={l.x}
          cy={l.y}
          rx="4.2"
          ry="10.5"
          transform={`rotate(${l.angle} ${l.x} ${l.y})`}
          style={{ ['--i' as string]: i } as CSSProperties}
        />
      ))}
    </g>
  );
  return (
    <svg className={cn('laurel', className)} width={size} height={size * 0.9} viewBox="0 0 200 180" fill="none" stroke="currentColor" strokeWidth={1.4} aria-hidden="true">
      {branch(false)}
      {branch(true)}
    </svg>
  );
}
