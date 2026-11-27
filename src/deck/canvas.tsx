import type { CSSProperties, ReactNode } from 'react';

/** Design canvas. Every slide is composed at 1600 × 900 and scaled to fit the viewport. */
export const W = 1600;
export const H = 900;
export const M = 80;
export const G = 24;
export const CW = 98;

/** x position of column n (0–11) on the 12-column grid. */
export const cx = (n: number) => M + n * (CW + G);
/** width of a span of k columns. */
export const cw = (k: number) => k * CW + (k - 1) * G;

/** Reveal delay helper for CSS transitions keyed on the active slide. */
export const dl = (ms: number, extra?: CSSProperties): CSSProperties =>
  ({ ['--d' as string]: `${ms}ms`, ...extra }) as CSSProperties;

export const cn = (...classes: (string | false | null | undefined)[]) => classes.filter(Boolean).join(' ');

export const pad2 = (n: number) => String(n).padStart(2, '0');

export const STRAND_COLOR = {
  alena: '#E3913B',
  tj: '#8DB07E',
  sudharshan: '#D04B57',
  city: '#6E93D6',
} as const;

export const STRAND_DEEP = {
  alena: '#7A3608',
  tj: '#1F3A2C',
  sudharshan: '#5A1E2A',
  city: '#14284A',
} as const;

type BoxProps = {
  x: number;
  y: number;
  w?: number;
  h?: number;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
};

/** Absolutely positioned frame in canvas coordinates. */
export function Box({ x, y, w, h, className, style, children }: BoxProps) {
  return (
    <div className={cn('bx', className)} style={{ left: x, top: y, width: w, height: h, ...style }}>
      {children}
    </div>
  );
}
