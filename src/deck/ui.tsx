import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Box, cn, dl, pad2, cx } from './canvas';
import { IMG, assetUrl, type ImgKey, type Swatch } from './images';
import { Logo } from './icons';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Multi-line display text revealed line by line behind a mask. */
export function Lines({ text, d = 0, step = 90, className }: { text: string; d?: number; step?: number; className?: string }) {
  return (
    <span className={cn('lines', className)}>
      {text.split('\n').map((line, i) => (
        <span className="ln" key={i}>
          <span style={dl(d + i * step)}>{line}</span>
        </span>
      ))}
    </span>
  );
}

export function Kicker({ children, color, className, style }: { children: ReactNode; color?: string; className?: string; style?: CSSProperties }) {
  return (
    <div className={cn('kicker mono', className)} style={style}>
      <i style={{ background: color }} />
      {children}
    </div>
  );
}

export function credit(k: ImgKey) {
  const img = IMG[k];
  return `${img.label} · ${img.credit}`;
}

type PhotoProps = {
  k: ImgKey;
  x: number;
  y: number;
  w: number;
  h: number;
  pos?: string;
  wipe?: 'l' | 'r' | 'u' | 'd' | 'none';
  d?: number;
  kb?: boolean;
  cap?: 'below' | 'over' | 'none';
  className?: string;
  eager?: boolean;
  children?: ReactNode;
};

/** Reference image with a directional wipe reveal and source credit. */
export function Photo({ k, x, y, w, h, pos = '50% 50%', wipe = 'l', d = 0, kb = false, cap = 'below', className, eager, children }: PhotoProps) {
  const img = IMG[k];
  return (
    <>
      <Box x={x} y={y} w={w} h={h} className={cn('ph', wipe !== 'none' && `wipe-${wipe}`, kb && 'kb', className)} style={dl(d)}>
        <img src={assetUrl(img.src)} alt={img.label} loading={eager ? 'eager' : 'lazy'} decoding="async" style={{ objectPosition: pos }} />
        {cap === 'over' && (
          <span className="ph-cap mono">
            {img.label}
            <em> · {img.credit}</em>
          </span>
        )}
        {children}
      </Box>
      {cap === 'below' && (
        <Box x={x} y={y + h + 9} w={w} className="ph-credit mono rv-f" style={dl(d + 450)}>
          <span>{img.label}</span>
          <em>{img.credit}</em>
        </Box>
      )}
    </>
  );
}

/** Count-up number that runs whenever its slide becomes active. */
export function Counter({ to, active, digits = 0, dur = 1400, d = 0, pad = 0 }: { to: number; active: boolean; digits?: number; dur?: number; d?: number; pad?: number }) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!active) {
      setValue(0);
      return;
    }
    if (prefersReducedMotion()) {
      setValue(to);
      return;
    }
    let raf = 0;
    const t0 = performance.now() + d;
    const tick = (now: number) => {
      const p = Math.min(1, Math.max(0, (now - t0) / dur));
      setValue(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, to, dur, d]);
  const text = value.toFixed(digits);
  return <>{pad ? text.padStart(pad, '0') : text}</>;
}

/** SMPTE-style timecode ticking at 24 fps while the slide is on screen. */
export function Timecode({ active, start = 0, className }: { active: boolean; start?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const render = (frames: number) => {
      const ff = frames % 24;
      const total = Math.floor(frames / 24) + start;
      const hh = Math.floor(total / 3600) % 24;
      const mm = Math.floor(total / 60) % 60;
      const ss = total % 60;
      el.textContent = `${pad2(hh)}:${pad2(mm)}:${pad2(ss)}:${pad2(ff)}`;
    };
    render(0);
    if (!active || prefersReducedMotion()) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      render(Math.floor((now - t0) / (1000 / 24)));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, start]);
  return <span ref={ref} className={cn('tc mono', className)} />;
}

export function textOn(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return lum > 140 ? '#0B0B0A' : '#F1EFE9';
}

let toastTimer = 0;
function announceCopy(hex: string) {
  window.dispatchEvent(new CustomEvent('deck:toast', { detail: `${hex} copied` }));
  window.clearTimeout(toastTimer);
}

async function copyHex(hex: string) {
  try {
    await navigator.clipboard.writeText(hex);
  } catch {
    /* Clipboard may be unavailable in embedded previews; the toast still confirms the value. */
  }
  announceCopy(hex);
}

/** Equal-width swatches with hex codes and frame share. Click to copy. */
export function Swatches({
  colors,
  x,
  y,
  w,
  h,
  d = 0,
  share = true,
  gap = 0,
}: {
  colors: Swatch[];
  x: number;
  y: number;
  w: number;
  h: number;
  d?: number;
  share?: boolean;
  gap?: number;
}) {
  return (
    <Box x={x} y={y} w={w} h={h} className="sw-row" style={{ gap }}>
      {colors.map((c, i) => (
        <button
          key={`${c.hex}-${i}`}
          type="button"
          className="sw"
          title={`Copy ${c.hex}`}
          style={{ ...dl(d + i * 70), background: c.hex, color: textOn(c.hex) }}
          onClick={() => copyHex(c.hex)}
        >
          <span className="sw-hex mono">{c.hex}</span>
          {share && <span className="sw-share mono">{c.share.toFixed(1)}%</span>}
        </button>
      ))}
    </Box>
  );
}

/** Proportional bar: each colour's share of the frame. */
export function ShareBar({ colors, x, y, w, h = 10, d = 0 }: { colors: Swatch[]; x: number; y: number; w: number; h?: number; d?: number }) {
  const sorted = [...colors].sort((a, b) => b.share - a.share);
  const total = sorted.reduce((s, c) => s + c.share, 0);
  return (
    <Box x={x} y={y} w={w} h={h} className="share-bar gx" style={dl(d)}>
      {sorted.map((c, i) => (
        <i key={`${c.hex}-${i}`} style={{ width: `${(c.share / total) * 100}%`, background: c.hex }} />
      ))}
    </Box>
  );
}

/** Frame lines for an aspect ratio inside a box, with the outside matted down. */
export function RatioGuides({ w, h, ratio, label, color = '#fff', d = 0 }: { w: number; h: number; ratio: number; label?: string; color?: string; d?: number }) {
  const fw = ratio > w / h ? w : h * ratio;
  const fh = ratio > w / h ? w / ratio : h;
  const fx = (w - fw) / 2;
  const fy = (h - fh) / 2;
  const t = 18;
  return (
    <svg className="ratio-guides" width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={dl(d)} aria-hidden="true">
      <path className="matte" d={`M0 0H${w}V${h}H0Z M${fx} ${fy}V${fy + fh}H${fx + fw}V${fy}Z`} fillRule="evenodd" />
      <rect className="dr" pathLength={1} x={fx} y={fy} width={fw} height={fh} stroke={color} />
      {[
        [fx, fy, 1, 1],
        [fx + fw, fy, -1, 1],
        [fx, fy + fh, 1, -1],
        [fx + fw, fy + fh, -1, -1],
      ].map(([px, py, sx, sy], i) => (
        <path key={i} className="dr" pathLength={1} stroke={color} strokeWidth={3} d={`M${px} ${py + sy * t}V${py}H${px + sx * t}`} />
      ))}
      <path className="dr" pathLength={1} stroke={color} strokeOpacity={0.5} d={`M${w / 2 - 12} ${h / 2}h24M${w / 2} ${h / 2 - 12}v24`} />
      {label && (
        <text x={fx + 14} y={fy + 26} className="ratio-label" fill={color}>
          {label}
        </text>
      )}
    </svg>
  );
}

export function Marquee({ items, className }: { items: string[]; className?: string }) {
  const row = items.map((item, i) => (
    <span key={i}>
      {item}
      <i />
    </span>
  ));
  return (
    <div className={cn('marquee mono', className)} aria-hidden="true">
      <div className="marquee-track">
        {row}
        {row}
      </div>
    </div>
  );
}

export function Chrome({ n, total, chapter, code }: { n: number; total: number; chapter: string; code?: string }) {
  return (
    <>
      <Box x={80} y={33} className="chrome rv-f" style={dl(60)}>
        <Logo />
      </Box>
      <Box x={cx(3)} y={36} w={600} className="chrome mono rv-f" style={dl(120)}>
        {chapter}
      </Box>
      <Box x={1220} y={36} w={300} className="chrome mono rv-f ta-r" style={dl(120)}>
        {pad2(n)} <span className="dim">/ {total}</span>
      </Box>
      <Box x={80} y={64} w={1440} h={1} className="hair gx" style={dl(40)} />
      <Box x={80} y={858} w={760} className="chrome mono rv-f dim" style={dl(260)}>
        Same City, Different Worlds — Episode 01 · Pre-production
      </Box>
      {code && (
        <Box x={920} y={858} w={600} className="chrome mono rv-f dim ta-r" style={dl(260)}>
          {code}
        </Box>
      )}
    </>
  );
}

/** Small labelled data row used throughout the production pages. */
export function Spec({ label, value, d = 0, className }: { label: string; value: ReactNode; d?: number; className?: string }) {
  return (
    <div className={cn('spec rv', className)} style={dl(d)}>
      <span className="mono">{label}</span>
      <span>{value}</span>
    </div>
  );
}
