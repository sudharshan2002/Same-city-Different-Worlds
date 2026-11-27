import type { CSSProperties } from 'react';
import { STRAND_COLOR } from '../canvas';
import type { StrandId } from '../icons';
import type { Beat } from '../strands';
import { arcPath, polar, seeded, smooth, type Pt } from './geom';

const dd = (ms: number, extra?: CSSProperties) => ({ ['--d' as string]: `${ms}ms`, ...extra }) as CSSProperties;
const C = STRAND_COLOR;

/* ───────────────────────── The rule: three parallel lives ───────────────────────── */

export function ParallelLives({ width = 1000 }: { width?: number }) {
  const lanes: { id: StrandId; y: number; amp: number; phase: number; label: string }[] = [
    { id: 'alena', y: 92, amp: 26, phase: 0, label: 'I · Alena — waiting' },
    { id: 'tj', y: 196, amp: 22, phase: 1.4, label: 'II · TJ — letting go' },
    { id: 'sudharshan', y: 300, amp: 26, phase: 2.6, label: 'III · Sudharshan — beginning' },
  ];
  const pull = (x: number) => Math.exp(-((x - 560) ** 2) / 26000);
  const path = (lane: (typeof lanes)[number]) => {
    const pts: Pt[] = [];
    for (let i = 0; i <= 24; i++) {
      const x = 40 + i * 38;
      const toward = (196 - lane.y) * 0.62 * pull(x);
      pts.push([x, lane.y + Math.sin(i * 0.55 + lane.phase) * lane.amp * (1 - pull(x) * 0.7) + toward]);
    }
    return pts;
  };
  return (
    <svg className="chart lives" width={width} height={width * 0.42} viewBox="0 0 1000 420" aria-hidden="true">
      {['Blue hour', 'Evening', 'Night', 'Last trains'].map((t, i) => (
        <g key={t} className="axis rv-f" style={dd(300 + i * 80)}>
          <path d={`M${40 + i * 300} 380v10`} />
          <text x={40 + i * 300} y={410}>
            {t}
          </text>
        </g>
      ))}
      <path className="axis-line gx" d="M40 384H960" style={dd(200)} />
      <g className="rv-f" style={dd(1500)}>
        <path className="bracket" d="M560 128V266" strokeDasharray="3 5" />
        <text className="anno" x={576} y={150}>
          Closest they come:
        </text>
        <text className="anno" x={576} y={170}>
          the same rain, never the same room.
        </text>
      </g>
      {lanes.map((lane, li) => {
        const pts = path(lane);
        return (
          <g key={lane.id} style={{ color: C[lane.id] }}>
            <path className="life dr" pathLength={1} d={smooth(pts)} style={dd(400 + li * 220)} />
            {pts
              .filter((_, i) => i % 4 === 2)
              .map((p, i) => (
                <circle key={i} className="life-beat pop" cx={p[0]} cy={p[1]} r={5} style={dd(900 + li * 220 + i * 70)} />
              ))}
            <text className="life-label rv-f" x={40} y={pts[0][1] - 18} style={dd(700 + li * 220)}>
              {lane.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/* ───────────────────────── Runtime ───────────────────────── */

export const RUNTIME = [
  { label: 'Prologue', sub: 'Three dots', from: 0, to: 1.5, color: C.city },
  { label: 'I · The Platform', sub: 'Alena', from: 1.5, to: 10.5, color: C.alena },
  { label: 'II · The Key', sub: 'TJ', from: 10.5, to: 20, color: C.tj },
  { label: 'III · The Draft', sub: 'Sudharshan', from: 20, to: 29, color: C.sudharshan },
  { label: 'Epilogue', sub: 'Three nights', from: 29, to: 30, color: '#E9E6DE' },
];

export function RuntimeBar({ width }: { width: number }) {
  const k = width / 30;
  const fmt = (m: number) => `${String(Math.floor(m)).padStart(2, '0')}:${m % 1 ? '30' : '00'}`;
  return (
    <div className="runtime" style={{ width }}>
      {RUNTIME.map((s, i) => (
        <div key={s.label} className="runtime-seg gx" style={dd(200 + i * 120, { left: s.from * k, width: (s.to - s.from) * k - 3 })}>
          <i style={{ background: s.color }} />
          {s.to - s.from > 2 && (
            <span className="mono">
              {s.label}
              <em> {s.sub}</em>
            </span>
          )}
          <b className="mono">{fmt(s.from)}</b>
        </div>
      ))}
      <b className="mono runtime-end">30:00</b>
    </div>
  );
}

/* ───────────────────────── Anthology structures ───────────────────────── */

export type StructureKind = 'night' | 'chungking' | 'wheel' | 'ours';

export function Structure({ kind, width = 320 }: { kind: StructureKind; width?: number }) {
  return (
    <svg className="chart structure" width={width} height={width * 0.56} viewBox="0 0 320 180" aria-hidden="true">
      {kind === 'night' && (
        <>
          {['Los Angeles', 'New York', 'Paris', 'Rome', 'Helsinki'].map((city, i) => (
            <g key={city}>
              <text className="st-label" x={0} y={30 + i * 30}>
                {city}
              </text>
              <rect className="st-bar gx" x={92} y={20 + i * 30} width={214} height={14} style={dd(300 + i * 90)} />
            </g>
          ))}
          <path className="st-mark rv-f" d="M200 8V172" strokeDasharray="3 4" style={dd(900)} />
          <text className="st-anno rv-f" x={206} y={176} style={dd(950)}>
            same night
          </text>
        </>
      )}
      {kind === 'chungking' && (
        <>
          <text className="st-label" x={8} y={58}>
            Story 1 · Cop 223
          </text>
          <text className="st-label" x={176} y={58}>
            Story 2 · Cop 663
          </text>
          <rect className="st-bar gx" x={8} y={70} width={142} height={34} style={dd(300)} />
          <rect className="st-bar gx" x={176} y={70} width={136} height={34} style={dd(520)} />
          <circle className="st-node pop" cx={163} cy={87} r={7} style={dd(800)} />
          <path className="st-mark rv-f" d="M163 96V132" style={dd(850)} />
          <text className="st-anno rv-f" x={163} y={150} textAnchor="middle" style={dd(900)}>
            a snack bar, not a plot
          </text>
        </>
      )}
      {kind === 'wheel' && (
        <>
          {['Magic', 'Door Wide Open', 'Once Again'].map((t, i) => (
            <g key={t}>
              <rect className="st-bar gx" x={8 + i * 104} y={56} width={92} height={50} style={dd(300 + i * 160)} />
              <text className="st-num" x={18 + i * 104} y={88}>
                {i + 1}
              </text>
              <text className="st-label" x={8 + i * 104} y={128}>
                {t}
              </text>
            </g>
          ))}
          <text className="st-anno rv-f" x={8} y={160} style={dd(900)}>
            three complete arcs, no crossings
          </text>
        </>
      )}
      {kind === 'ours' && (
        <>
          {(['alena', 'tj', 'sudharshan'] as StrandId[]).map((id, i) => (
            <g key={id} style={{ color: C[id] }}>
              <rect className="st-sliver pop" x={8} y={30 + i * 40} width={10} height={22} style={dd(250 + i * 60)} />
              <rect className="st-lane gx" x={24 + i * 92} y={30 + i * 40} width={88} height={22} style={dd(400 + i * 200)} />
              {[0, 1].map((k) => (
                <rect key={k} className="st-sliver pop" x={24 + ((i + 1 + k) % 3) * 92 + 34 + k * 20} y={30 + i * 40} width={5} height={22} style={dd(1000 + i * 80 + k * 40)} />
              ))}
              <rect className="st-sliver pop" x={302} y={30 + i * 40} width={10} height={22} style={dd(1200 + i * 60)} />
            </g>
          ))}
          <text className="st-anno rv-f" x={8} y={170} style={dd(1300)}>
            prologue · I · II · III · epilogue
          </text>
        </>
      )}
    </svg>
  );
}

/* ───────────────────────── Lens fields of view ───────────────────────── */

export const LENSES = [
  { f: 24, fov: 73.7, color: C.city, use: 'City wides' },
  { f: 28, fov: 65.5, color: '#9DB6E3', use: 'Establishing' },
  { f: 35, fov: 54.4, color: '#E9E6DE', use: 'Alena · TJ' },
  { f: 50, fov: 39.6, color: C.tj, use: 'Inserts · TJ' },
  { f: 85, fov: 23.9, color: C.sudharshan, use: 'Sudharshan' },
];

export function FovFan({ width = 640 }: { width?: number }) {
  const cx = 320;
  const cy = 362;
  return (
    <svg className="chart fov" width={width} height={width * 0.6} viewBox="0 0 640 384" aria-hidden="true">
      {LENSES.map((l, i) => {
        const r = 190 + i * 35;
        const a0 = -90 - l.fov / 2;
        const a1 = -90 + l.fov / 2;
        const p0 = polar(cx, cy, r, a0);
        const p1 = polar(cx, cy, r, a1);
        const lab = polar(cx, cy, r + 14, a1);
        return (
          <g key={l.f} style={{ color: l.color }}>
            <path className="fov-wedge pop" d={`M${cx} ${cy}L${p0[0]} ${p0[1]}A${r} ${r} 0 0 1 ${p1[0]} ${p1[1]}Z`} style={dd(300 + (4 - i) * 120)} />
            <path className="fov-arc dr" pathLength={1} d={arcPath(cx, cy, r, a0, a1)} style={dd(400 + (4 - i) * 120)} />
            <text className="fov-label rv-f" x={lab[0] + 6} y={lab[1] + 4} style={dd(700 + (4 - i) * 120)}>
              {l.f}mm · {l.fov}°
            </text>
          </g>
        );
      })}
      <rect className="fov-cam" x={cx - 16} y={cy - 4} width={32} height={20} rx={3} />
    </svg>
  );
}

/* ───────────────────────── Sound motifs ───────────────────────── */

export type WaveKind = 'dots' | 'rail' | 'key' | 'dryer' | 'brakes' | 'water';

const ENVELOPE: Record<WaveKind, (t: number) => number> = {
  dots: (t) => {
    const p = (t * 3) % 1;
    return 0.05 + [0.12, 0.2, 0.28].reduce((s, c) => s + 0.9 * Math.exp(-((p - c) ** 2) / 0.0007), 0);
  },
  rail: (t) => {
    const p = (t * 4) % 1;
    return 0.14 + 0.85 * Math.exp(-p * 16) + (p > 0.2 ? 0.62 * Math.exp(-(p - 0.2) * 18) : 0);
  },
  key: (t) => {
    const p = (t * 1.4) % 1;
    return 0.04 + (p > 0.16 ? 0.96 * Math.exp(-(p - 0.16) * 7) : 0);
  },
  dryer: (t) => 0.3 + 0.16 * Math.sin(t * Math.PI * 12) + ((t * 6) % 1 < 0.05 ? 0.46 : 0),
  brakes: (t) => {
    const p = (t * 1.2) % 1;
    return 0.06 + (p > 0.3 ? 0.92 * Math.exp(-(p - 0.3) * 4.2) : 0);
  },
  water: (t) => 0.16 + 0.1 * Math.sin(t * Math.PI * 6.6) + 0.07 * Math.sin(t * Math.PI * 14.2),
};

export function Wave({ kind, width = 720, height = 54, color }: { kind: WaveKind; width?: number; height?: number; color: string }) {
  const rnd = seeded(kind.length * 977 + 13);
  const step = 4;
  const n = Math.floor(width / step);
  let d = '';
  for (let i = 0; i < n; i++) {
    const e = Math.min(1, ENVELOPE[kind](i / n));
    const bar = Math.max(1.5, height * e * (0.55 + 0.45 * rnd()));
    d += `M${(i * step + 1).toFixed(1)} ${((height - bar) / 2).toFixed(1)}v${bar.toFixed(1)}`;
  }
  return (
    <svg className="wave" width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ color }} aria-hidden="true">
      <g className="wave-scroll" style={{ ['--w' as string]: `${-width}px` } as CSSProperties}>
        <path d={d} />
        <path d={d} transform={`translate(${width} 0)`} />
      </g>
    </svg>
  );
}

/* ───────────────────────── Strand tension ───────────────────────── */

export function TensionCurve({ beats, color, id, width, height }: { beats: Beat[]; color: string; id: string; width: number; height: number }) {
  const n = beats.length;
  const pad = width / n / 2;
  const pts: Pt[] = beats.map((b, i) => [pad + i * ((width - pad * 2) / (n - 1)), height - 14 - b.tension * (height - 40)]);
  const line = smooth(pts);
  const area = `${line}L${pts[n - 1][0]} ${height}L${pts[0][0]} ${height}Z`;
  return (
    <svg className="chart tension" width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ color }} aria-hidden="true">
      <defs>
        <linearGradient id={`tg-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity="0.34" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path className="tension-area rv-f" d={area} fill={`url(#tg-${id})`} style={dd(700)} />
      <path className="tension-line dr" pathLength={1} d={line} style={dd(300)} />
      {pts.map((p, i) => (
        <g key={i} className="pop" style={dd(500 + i * 110)}>
          <path className="tension-drop" d={`M${p[0]} ${p[1] + 8}V${height}`} />
          <circle className="tension-dot" cx={p[0]} cy={p[1]} r={beats[i].tension > 0.85 ? 9 : 6} />
        </g>
      ))}
    </svg>
  );
}

/* ───────────────────────── Night window ───────────────────────── */

export const NIGHTS = [
  { m: 'Jan', dark: 15.7, sunset: '16:20' },
  { m: 'Feb', dark: 14.1, sunset: '17:15' },
  { m: 'Mar', dark: 12.2, sunset: '18:05' },
  { m: 'Apr', dark: 10.3, sunset: '19:55' },
  { m: 'May', dark: 8.5, sunset: '20:45' },
  { m: 'Jun', dark: 7.4, sunset: '21:20' },
  { m: 'Jul', dark: 7.8, sunset: '21:10' },
  { m: 'Aug', dark: 9.3, sunset: '20:25' },
  { m: 'Sep', dark: 11.3, sunset: '19:15' },
  { m: 'Oct', dark: 13.3, sunset: '18:10' },
  { m: 'Nov', dark: 15.0, sunset: '16:15' },
  { m: 'Dec', dark: 16.1, sunset: '15:55' },
];

export function DarknessChart({ width = 940 }: { width?: number }) {
  const max = 17;
  const base = 300;
  const scale = 250 / max;
  return (
    <svg className="chart darkness" width={width} height={width * 0.42} viewBox="0 0 940 396" aria-hidden="true">
      {[8, 12, 16].map((h) => (
        <g key={h} className="grid-line rv-f" style={dd(150)}>
          <path d={`M40 ${base - h * scale}H940`} />
          <text x={0} y={base - h * scale + 4}>
            {h}h
          </text>
        </g>
      ))}
      {NIGHTS.map((n, i) => {
        const x = 56 + i * 74;
        const h = n.dark * scale;
        const pick = i === 9 || i === 10;
        return (
          <g key={n.m} className={pick ? 'bar is-pick' : 'bar'}>
            <rect className="gy" x={x} y={base - h} width={44} height={h} style={dd(250 + i * 50)} />
            <text className="bar-val rv-f" x={x + 22} y={base - h - 10} textAnchor="middle" style={dd(600 + i * 50)}>
              {n.dark.toFixed(1)}
            </text>
            <text className="bar-m" x={x + 22} y={base + 26} textAnchor="middle">
              {n.m}
            </text>
            <text className="bar-s" x={x + 22} y={base + 46} textAnchor="middle">
              {n.sunset}
            </text>
          </g>
        );
      })}
      <text className="bar-key" x={0} y={base + 46}>
        Sunset
      </text>
      <g className="rv-f" style={dd(1100)}>
        <path className="bracket" d="M722 380H858" />
        <text className="anno" x={722} y={376 - 14}>
          Recommended window
        </text>
      </g>
    </svg>
  );
}

/* ───────────────────────── Schedule ───────────────────────── */

type Block = { day: number; from: number; to: number; label: string; kind: 'prep' | StrandId | 'city' | 'wrap' };

export const SCHEDULE: { day: string; place: string; blocks: Block[] }[] = [
  {
    day: 'Day 01',
    place: 'Royal Victoria · Alena',
    blocks: [
      { day: 0, from: 14, to: 15.5, label: 'Safety + access', kind: 'prep' },
      { day: 0, from: 16.25, to: 17.25, label: 'Blue-hour wides', kind: 'city' },
      { day: 0, from: 17.5, to: 20.5, label: 'Platform · concourse', kind: 'alena' },
      { day: 0, from: 20.75, to: 22.5, label: 'Dock walk · water', kind: 'alena' },
      { day: 0, from: 22.5, to: 23.25, label: 'Tone · backup', kind: 'wrap' },
    ],
  },
  {
    day: 'Day 02',
    place: 'Deptford · TJ',
    blocks: [
      { day: 1, from: 14, to: 15, label: 'Tide + sound check', kind: 'prep' },
      { day: 1, from: 15.25, to: 17.25, label: 'Creek · padlock', kind: 'tj' },
      { day: 1, from: 17.75, to: 19.25, label: 'Blue door', kind: 'tj' },
      { day: 1, from: 19.5, to: 20.75, label: 'Parked van', kind: 'tj' },
      { day: 1, from: 21, to: 23, label: 'Launderette', kind: 'tj' },
      { day: 1, from: 23.25, to: 24.75, label: 'Bus (parked)', kind: 'tj' },
    ],
  },
  {
    day: 'Day 03',
    place: 'Lea Navigation · Sudharshan',
    blocks: [
      { day: 2, from: 14.5, to: 15.25, label: 'Spotter brief', kind: 'prep' },
      { day: 2, from: 15.25, to: 17.25, label: 'Towpath → blue hour', kind: 'sudharshan' },
      { day: 2, from: 18.5, to: 21.25, label: 'Student room', kind: 'sudharshan' },
      { day: 2, from: 21.5, to: 22.5, label: 'Launderette', kind: 'sudharshan' },
      { day: 2, from: 22.5, to: 23.5, label: 'Wild tracks', kind: 'wrap' },
    ],
  },
  {
    day: 'Day 04',
    place: 'Cafe + pickups',
    blocks: [
      { day: 3, from: 15, to: 16.75, label: 'Pickups · hands', kind: 'city' },
      { day: 3, from: 18, to: 22.25, label: 'Cafe, closed hours', kind: 'sudharshan' },
      { day: 3, from: 22.5, to: 23.5, label: 'Voiceovers', kind: 'wrap' },
      { day: 3, from: 23.5, to: 24.25, label: 'Backup', kind: 'wrap' },
    ],
  },
];

export function Gantt({ width = 1440 }: { width?: number }) {
  const x0 = 250;
  const span = width - x0 - 10;
  const h0 = 14;
  const hours = 11;
  const k = span / hours;
  const X = (t: number) => x0 + (t - h0) * k;
  const rowH = 96;
  const top = 46;
  const color = (kind: Block['kind']) => (kind === 'prep' || kind === 'wrap' ? undefined : kind === 'city' ? C.city : C[kind]);
  return (
    <svg className="chart gantt" width={width} height={top + rowH * 4 + 20} viewBox={`0 0 ${width} ${top + rowH * 4 + 20}`} aria-hidden="true">
      <rect className="bluehour rv-f" x={X(16.58)} y={top - 10} width={X(17.17) - X(16.58)} height={rowH * 4 + 10} style={dd(200)} />
      <text className="anno-s rv-f" x={X(16.58) + 4} y={top - 18} style={dd(250)}>
        Sunset 16:35 → dusk 17:10
      </text>
      {Array.from({ length: hours + 1 }, (_, i) => (
        <g key={i} className="hour">
          <path d={`M${X(h0 + i)} ${top - 4}V${top + rowH * 4}`} />
          <text x={X(h0 + i)} y={top + rowH * 4 + 18} textAnchor="middle">
            {String((h0 + i) % 24).padStart(2, '0')}:00
          </text>
        </g>
      ))}
      {SCHEDULE.map((row, r) => (
        <g key={row.day}>
          <text className="row-day" x={0} y={top + r * rowH + 34}>
            {row.day}
          </text>
          <text className="row-place" x={0} y={top + r * rowH + 56}>
            {row.place}
          </text>
          {row.blocks.map((b, i) => {
            const c = color(b.kind);
            return (
              <g key={i} className={`blk gx blk-${b.kind}`} style={dd(250 + r * 140 + i * 70, c ? { color: c } : undefined)}>
                <rect x={X(b.from)} y={top + r * rowH + 12} width={X(b.to) - X(b.from) - 4} height={52} rx={2} />
                <text x={X(b.from) + 10} y={top + r * rowH + 43}>
                  {b.label}
                </text>
              </g>
            );
          })}
        </g>
      ))}
    </svg>
  );
}

/* ───────────────────────── Permissions ───────────────────────── */

export const PERMISSIONS = [
  { who: 'TfL Filming', what: 'DLR platforms, stations, any bus interior', x: 170, y: 120 },
  { who: 'Canal & River Trust', what: 'Lea Navigation towpath', x: 500, y: 52 },
  { who: 'Borough film services', what: 'Newham · Lewisham · Greenwich · Waltham Forest', x: 830, y: 120 },
  { who: 'Royal Docks estate', what: 'Dock walkways and the water’s edge', x: 900, y: 330 },
  { who: 'Private owners', what: 'Launderette · cafe · the blue door', x: 760, y: 520 },
  { who: 'Insurer', what: 'Public liability certificate, asked for by most sites', x: 240, y: 520 },
  { who: 'Film London', what: 'London-wide guidance and borough liaison', x: 100, y: 330 },
];

export function Network({ width = 1000 }: { width?: number }) {
  const cx = 500;
  const cy = 300;
  return (
    <svg className="chart network" width={width} height={width * 0.6} viewBox="0 0 1000 600" aria-hidden="true">
      <circle className="net-ring dr" pathLength={1} cx={cx} cy={cy} r={150} style={dd(200)} />
      <circle className="net-ring dr" pathLength={1} cx={cx} cy={cy} r={250} style={dd(300)} />
      {PERMISSIONS.map((p, i) => (
        <g key={p.who}>
          <path className="net-link dr" pathLength={1} d={`M${cx} ${cy}L${p.x} ${p.y}`} style={dd(450 + i * 90)} />
          <circle className="net-node pop" cx={p.x} cy={p.y} r={9} style={dd(700 + i * 90)} />
        </g>
      ))}
      <circle className="net-hub pop" cx={cx} cy={cy} r={62} style={dd(300)} />
    </svg>
  );
}

/* ───────────────────────── Risk ───────────────────────── */

export const RISKS = [
  { n: 1, name: 'Van movement', from: [1, 2], to: [0, 2], control: 'Fixed, tethered camera. Driver only drives. No dialogue on the move.' },
  { n: 2, name: 'Water edges', from: [1, 2], to: [0, 2], control: 'Daylight scout, edge clearance, spotter on every towpath set-up.' },
  { n: 3, name: 'Night traffic', from: [1, 1], to: [0, 1], control: 'Pavements only, hi-vis near roads, no lights aimed at drivers.' },
  { n: 4, name: 'Wet floors, cables', from: [2, 0], to: [0, 0], control: 'Non-slip shoes, cables covered and routed, stop if traction goes.' },
  { n: 5, name: 'Public privacy', from: [2, 1], to: [0, 0], control: 'Controlled angles, releases, no intelligible private conversation.' },
  { n: 6, name: 'Fatigue and cold', from: [2, 1], to: [1, 0], control: 'Short nights, warm breaks, buddy check-ins, no tired driving.' },
  { n: 7, name: 'Kit theft', from: [1, 1], to: [0, 1], control: 'One person always on kit. Compact, insured, never unattended.' },
];

export function RiskMatrix({ size = 420 }: { size?: number }) {
  const cell = size / 3;
  const jitter: Record<number, Pt> = { 1: [-18, -14], 2: [18, 14], 3: [-18, -10], 7: [18, 12], 5: [14, -16], 4: [-14, 14], 6: [0, 0] };
  const pos = ([l, s]: number[], n: number): Pt => [cell * l + cell / 2 + jitter[n][0], size - (cell * s + cell / 2) + jitter[n][1]];
  const tone = (l: number, s: number) => ['#2E3A2C', '#3C3B27', '#4A3324', '#553024', '#5E2B26'][Math.min(4, l + s)];
  return (
    <svg className="chart risk" width={size + 70} height={size + 60} viewBox={`-60 0 ${size + 70} ${size + 60}`} aria-hidden="true">
      {[0, 1, 2].map((s) =>
        [0, 1, 2].map((l) => <rect key={`${l}${s}`} className="risk-cell rv-f" x={l * cell + 2} y={size - (s + 1) * cell + 2} width={cell - 4} height={cell - 4} fill={tone(l, s)} style={dd(150 + (l + s) * 60)} />),
      )}
      {['Low', 'Medium', 'High'].map((t, i) => (
        <text key={t} className="risk-axis" x={i * cell + cell / 2} y={size + 26} textAnchor="middle">
          {t}
        </text>
      ))}
      {['Minor', 'Serious', 'Major'].map((t, i) => (
        <text key={t} className="risk-axis" x={-12} y={size - i * cell - cell / 2 + 4} textAnchor="end">
          {t}
        </text>
      ))}
      <text className="risk-title" x={size / 2} y={size + 52} textAnchor="middle">
        LIKELIHOOD →
      </text>
      <text className="risk-title" x={0} y={0} transform={`translate(-52 ${size / 2}) rotate(-90)`} textAnchor="middle">
        SEVERITY →
      </text>
      {RISKS.map((r, i) => {
        const a = pos(r.from, r.n);
        const b = pos(r.to, r.n);
        return (
          <g key={r.n}>
            <path className="risk-move dr" pathLength={1} d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} style={dd(700 + i * 110)} />
            <circle className="risk-from pop" cx={a[0]} cy={a[1]} r={11} style={dd(500 + i * 110)} />
            <g className="pop" style={dd(1000 + i * 110)}>
              <circle className="risk-to" cx={b[0]} cy={b[1]} r={13} />
              <text className="risk-n" x={b[0]} y={b[1] + 4} textAnchor="middle">
                {r.n}
              </text>
            </g>
          </g>
        );
      })}
    </svg>
  );
}

/* ───────────────────────── Resources ───────────────────────── */

export const BUDGET = [
  { label: 'Locations and access', pct: 25, color: C.alena },
  { label: 'Transport and insurance', pct: 20, color: C.city },
  { label: 'Camera and data', pct: 20, color: '#E9E6DE' },
  { label: 'Welfare', pct: 15, color: C.tj },
  { label: 'Post and access', pct: 15, color: C.sudharshan },
  { label: 'Contingency', pct: 5, color: '#6C6A64' },
];

export function Donut({ size = 360 }: { size?: number }) {
  let acc = 0;
  return (
    <svg className="chart donut" width={size} height={size} viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="100" r="78" className="donut-track" />
      {BUDGET.map((b, i) => {
        const offset = -acc;
        acc += b.pct;
        return (
          <circle
            key={b.label}
            className="donut-seg"
            cx="100"
            cy="100"
            r="78"
            pathLength={100}
            stroke={b.color}
            strokeDashoffset={offset}
            style={dd(300 + i * 140, { ['--pct' as string]: `${b.pct - 0.6}` })}
            transform="rotate(-90 100 100)"
          />
        );
      })}
    </svg>
  );
}

export const SETUPS = [
  { label: 'Prologue', n: 6, color: C.city },
  { label: 'I · Alena', n: 10, color: C.alena },
  { label: 'II · TJ', n: 8, color: C.tj },
  { label: 'III · Sudharshan', n: 9, color: C.sudharshan },
  { label: 'Epilogue', n: 4, color: '#E9E6DE' },
];

/* ───────────────────────── Edit ───────────────────────── */

export function EditLanes({ width = 1440 }: { width?: number }) {
  const x0 = 120;
  const k = (width - x0 - 20) / 30;
  const X = (m: number) => x0 + m * k;
  const lanes: { id: StrandId; y: number; from: number; to: number; name: string }[] = [
    { id: 'alena', y: 92, from: 1.5, to: 10.5, name: 'I · Alena' },
    { id: 'tj', y: 162, from: 10.5, to: 20, name: 'II · TJ' },
    { id: 'sudharshan', y: 232, from: 20, to: 29, name: 'III · Sudharshan' },
  ];
  const resets: Record<StrandId, number[]> = { alena: [13.6, 23.4], tj: [4.6, 25.8], sudharshan: [7.4, 16.2] };
  const motif = [0.4, 5.2, 16.8, 22.4, 29.7];
  return (
    <svg className="chart edit" width={width} height={320} viewBox={`0 0 ${width} 320`} aria-hidden="true">
      <text className="lane-name" x={0} y={44}>
        Motif •••
      </text>
      {motif.map((m, i) => (
        <g key={m} className="pop" style={dd(1200 + i * 90)}>
          {[0, 1, 2].map((j) => (
            <circle key={j} className="motif-dot" cx={X(m) - 8 + j * 8} cy={40} r={2.6} />
          ))}
        </g>
      ))}
      {lanes.map((l, i) => (
        <g key={l.id} style={{ color: C[l.id] }}>
          <text className="lane-name" x={0} y={l.y + 22}>
            {l.name}
          </text>
          <path className="lane-track" d={`M${x0} ${l.y + 16}H${width - 20}`} />
          <rect className="lane-sliver pop" x={X(0.15 + i * 0.4)} y={l.y} width={k * 0.32} height={32} style={dd(250 + i * 60)} />
          <rect className="lane-block gx" x={X(l.from)} y={l.y} width={(l.to - l.from) * k - 3} height={32} style={dd(400 + i * 200)} />
          {resets[l.id].map((m, j) => (
            <rect key={m} className="lane-sliver pop" x={X(m)} y={l.y} width={k * 0.18} height={32} style={dd(1000 + i * 90 + j * 50)} />
          ))}
          <rect className="lane-sliver pop" x={X(29.05 + i * 0.32)} y={l.y} width={k * 0.28} height={32} style={dd(1300 + i * 60)} />
        </g>
      ))}
      {[
        { m: 10.5, a: 'ripple', b: 'key click', y1: 124, y2: 162 },
        { m: 20, a: 'air brakes', b: 'dryer drum', y1: 194, y2: 232 },
      ].map((s, i) => (
        <g key={s.m} className="rv-f" style={dd(1500 + i * 120)}>
          <path className="bridge-link" d={`M${X(s.m)} ${s.y1}V${s.y2}`} />
          <text className="anno-s" x={X(s.m) + 8} y={s.y1 + 24}>
            {s.a} → {s.b}
          </text>
        </g>
      ))}
      {[0, 5, 10, 15, 20, 25, 30].map((m) => (
        <g key={m} className="hour">
          <path d={`M${X(m)} 276v8`} />
          <text x={X(m)} y={304} textAnchor="middle">
            {String(m).padStart(2, '0')}:00
          </text>
        </g>
      ))}
      <path className="axis-line gx" d={`M${x0} 280H${width - 20}`} style={dd(150)} />
    </svg>
  );
}

/* ───────────────────────── Roadmap ───────────────────────── */

export const ROADMAP = [
  { label: 'Scout: daylight, then night', from: 1, to: 2.9, tone: 'prep' },
  { label: 'Casting and rehearsal: actions, not outcomes', from: 2, to: 5.9, tone: 'prep' },
  { label: 'Permissions and insurance', from: 2, to: 5.4, tone: 'prep' },
  { label: 'Camera, LUT and wardrobe test', from: 4, to: 4.9, tone: 'prep' },
  { label: 'Tech recce · risk sign-off · call sheets', from: 5, to: 5.9, tone: 'prep' },
  { label: 'Shoot: 4 nights + pickup', from: 6, to: 6.9, tone: 'shoot' },
  { label: 'Edit, sound design, three-note motif', from: 7, to: 10.4, tone: 'post' },
  { label: 'Grade · mix · captions · privacy pass', from: 10, to: 11.9, tone: 'post' },
  { label: 'Festival strategy and submissions', from: 12, to: 12.95, tone: 'release' },
] as const;

export function Roadmap({ width = 1440 }: { width?: number }) {
  const x0 = 0;
  const k = (width - x0) / 12;
  const rowH = 46;
  return (
    <svg className="chart roadmap" width={width} height={ROADMAP.length * rowH + 48} viewBox={`0 0 ${width} ${ROADMAP.length * rowH + 48}`} aria-hidden="true">
      {Array.from({ length: 12 }, (_, i) => (
        <g key={i} className="week">
          <path d={`M${x0 + i * k} 0V${ROADMAP.length * rowH + 14}`} />
          <text x={x0 + i * k + 10} y={ROADMAP.length * rowH + 38}>
            W{String(i + 1).padStart(2, '0')}
          </text>
        </g>
      ))}
      {ROADMAP.map((r, i) => (
        <g key={r.label} className={`road gx road-${r.tone}`} style={dd(200 + i * 90)}>
          <rect x={x0 + (r.from - 1) * k + 4} y={i * rowH + 8} width={(r.to - r.from) * k} height={30} rx={2} />
          <text x={x0 + (r.from - 1) * k + 16} y={i * rowH + 28}>
            {r.label}
          </text>
        </g>
      ))}
    </svg>
  );
}
