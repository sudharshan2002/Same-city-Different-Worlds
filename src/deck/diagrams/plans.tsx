import type { CSSProperties, ReactNode } from 'react';
import type { PlanKind } from '../strands';

const rad = (deg: number) => (deg * Math.PI) / 180;
const dd = (ms: number) => ({ ['--d' as string]: `${ms}ms` }) as CSSProperties;

/** Camera: body + field-of-view wedge. `dir` is the viewing direction in degrees (0 = east, 90 = south). */
function Cam({ x, y, dir, fov = 46, len = 170, label, d = 0 }: { x: number; y: number; dir: number; fov?: number; len?: number; label: string; d?: number }) {
  const a0 = rad(dir - fov / 2);
  const a1 = rad(dir + fov / 2);
  const wedge = `M${x} ${y}L${x + Math.cos(a0) * len} ${y + Math.sin(a0) * len}A${len} ${len} 0 0 1 ${x + Math.cos(a1) * len} ${y + Math.sin(a1) * len}Z`;
  return (
    <g className="pl-cam pop" style={dd(d)}>
      <path className="pl-fov" d={wedge} />
      <g transform={`translate(${x} ${y}) rotate(${dir})`}>
        <rect x="-22" y="-11" width="22" height="22" rx="2" />
        <path d="M0 -6L10 -9V9L0 6Z" />
      </g>
      <text className="pl-tag" x={x} y={y + 34} textAnchor="middle">
        {label}
      </text>
    </g>
  );
}

function Lamp({ x, y, d = 0, className = 'pl-practical' }: { x: number; y: number; d?: number; className?: string }) {
  return (
    <g className={`${className} pop`} style={dd(d)}>
      <circle className="pl-glow" cx={x} cy={y} r="34" />
      <circle cx={x} cy={y} r="7" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <path key={a} d={`M${x + Math.cos(rad(a)) * 12} ${y + Math.sin(rad(a)) * 12}L${x + Math.cos(rad(a)) * 19} ${y + Math.sin(rad(a)) * 19}`} />
      ))}
    </g>
  );
}

/** LED panel with a dashed beam pointing in `dir` degrees. */
function Panel({ x, y, dir, d = 0, len = 120, spread = 34 }: { x: number; y: number; dir: number; d?: number; len?: number; spread?: number }) {
  const a0 = rad(dir - spread / 2);
  const a1 = rad(dir + spread / 2);
  return (
    <g className="pl-light pop" style={dd(d)}>
      <path className="pl-beam" d={`M${x} ${y}L${x + Math.cos(a0) * len} ${y + Math.sin(a0) * len}M${x} ${y}L${x + Math.cos(a1) * len} ${y + Math.sin(a1) * len}`} />
      <g transform={`translate(${x} ${y}) rotate(${dir})`}>
        <rect x="-6" y="-17" width="12" height="34" rx="2" />
      </g>
    </g>
  );
}

function Tube({ x, y, len, angle = 0, d = 0, className = 'pl-light' }: { x: number; y: number; len: number; angle?: number; d?: number; className?: string }) {
  return (
    <g className={`${className} pop`} style={dd(d)} transform={`rotate(${angle} ${x} ${y})`}>
      <rect x={x - len / 2} y={y - 4} width={len} height="8" rx="4" />
    </g>
  );
}

function Actor({ x, y, id, dir, d = 0, ghost }: { x: number; y: number; id: string; dir: number; d?: number; ghost?: boolean }) {
  return (
    <g className={`pl-actor pop${ghost ? ' is-ghost' : ''}`} style={dd(d)}>
      <circle cx={x} cy={y} r="17" />
      <path d={`M${x + Math.cos(rad(dir)) * 17} ${y + Math.sin(rad(dir)) * 17}L${x + Math.cos(rad(dir)) * 29} ${y + Math.sin(rad(dir)) * 29}`} />
      <text x={x} y={y + 5} textAnchor="middle">
        {id}
      </text>
    </g>
  );
}

function Label({ x, y, tx, ty, children, anchor = 'start', d = 0 }: { x: number; y: number; tx: number; ty: number; children: ReactNode; anchor?: 'start' | 'end' | 'middle'; d?: number }) {
  return (
    <g className="pl-label rv-f" style={dd(d)}>
      <path d={`M${x} ${y}L${tx} ${ty + (ty > y ? -12 : 4)}`} />
      <text x={tx} y={ty} textAnchor={anchor}>
        {children}
      </text>
    </g>
  );
}

function Platform() {
  return (
    <>
      <rect className="pl-zone" x="0" y="352" width="640" height="128" />
      <path className="pl-wall dr" pathLength={1} d="M0 344H640" />
      <path className="pl-safety dr" pathLength={1} d="M0 328H640" />
      <path className="pl-thin dr" pathLength={1} d="M0 386H640M0 410H640M0 440H640M0 464H640" />
      <g className="pl-sleepers">
        {Array.from({ length: 40 }, (_, i) => (
          <path key={i} d={`M${i * 16 + 4} 380v36M${i * 16 + 4} 434v36`} />
        ))}
      </g>
      <path className="pl-wall dr" pathLength={1} d="M0 56H640" />
      <rect className="pl-dash" x="36" y="74" width="568" height="212" />
      <text className="pl-note" x="48" y="96">
        CANOPY
      </text>
      <rect className="pl-object" x="300" y="124" width="112" height="22" />
      <path className="pl-glass dr" pathLength={1} d="M440 92V236" />
      {[120, 240, 360, 480].map((x) => (
        <rect key={x} className="pl-object" x={x - 7} y="236" width="14" height="14" />
      ))}
      <Lamp x={530} y={110} d={500} />
      <Panel x={150} y={124} dir={8} d={650} len={150} />
      <Tube x={486} y={262} len={46} angle={90} d={750} />
      <Actor x={356} y={176} id="A1" dir={90} d={850} />
      <Actor x={566} y={300} id="A2" dir={20} d={950} ghost />
      <path className="pl-move dr" pathLength={1} d="M370 190C430 250 500 300 546 300" markerEnd="url(#arrow)" style={dd(1000)} />
      <Cam x={246} y={296} dir={-48} label="CAM A · 35" d={1050} />
      <path className="pl-move dr" pathLength={1} d="M200 320C220 340 270 342 296 322" style={dd(1150)} />
      <Label x={530} y={90} tx={612} ty={30} anchor="end" d={1250}>
        Sodium practical · 2000K
      </Label>
      <Label x={150} y={110} tx={36} ty={30} d={1300}>
        Amaran 200x S · full CTO
      </Label>
      <Label x={494} y={262} tx={622} ty={226} anchor="end" d={1350}>
        Tube · 2200K edge
      </Label>
      <text className="pl-note" x="12" y="372">
        PLATFORM EDGE
      </text>
      <text className="pl-note" x="12" y="476">
        TRACK BED
      </text>
    </>
  );
}

function Launderette() {
  const machines = [70, 136, 202, 268, 334, 400, 466];
  return (
    <>
      <rect className="pl-wall dr" pathLength={1} x="40" y="40" width="560" height="380" />
      {machines.map((x) => (
        <g key={x} className="pl-object">
          <rect x={x} y="50" width="56" height="56" />
          <circle cx={x + 28} cy="78" r="18" />
        </g>
      ))}
      <rect className="pl-object" x="534" y="50" width="56" height="56" />
      {[150, 228, 306].map((y, i) => (
        <Tube key={y} x={320} y={y} len={360} d={500 + i * 80} className="pl-tube" />
      ))}
      <rect className="pl-object" x="268" y="242" width="104" height="46" />
      <Actor x={320} y={222} id="T1" dir={90} d={800} />
      <Panel x={572} y={130} dir={150} d={880} len={170} />
      <path className="pl-window dr" pathLength={1} d="M70 420H250M70 428H250" />
      <path className="pl-beam" d="M110 470L200 380M170 470L260 380" />
      <Cam x={320} y={444} dir={-90} fov={50} len={190} label="CAM A · 35 · LOCKED, CENTRED" d={950} />
      <path className="pl-thin" d="M320 60V430" strokeDasharray="2 6" />
      <Label x={320} y={150} tx={44} ty={20} d={1150}>
        Fluorescent tubes · plus-green
      </Label>
      <Label x={572} y={120} tx={620} ty={20} anchor="end" d={1200}>
        Tube · green-cyan kicker
      </Label>
      <Label x={160} y={420} tx={60} ty={470} d={1250}>
        Shopfront: street spill
      </Label>
      <Label x={364} y={92} tx={500} ty={212} d={1300}>
        Drum insert
      </Label>
    </>
  );
}

function Cafe() {
  return (
    <>
      <rect className="pl-wall dr" pathLength={1} x="40" y="40" width="560" height="380" />
      <path className="pl-window dr" pathLength={1} d="M70 420H570M70 428H570" />
      <g className="pl-rain">
        {Array.from({ length: 26 }, (_, i) => (
          <path key={i} d={`M${80 + i * 19} 440l-6 14`} />
        ))}
      </g>
      <rect className="pl-object" x="52" y="80" width="40" height="230" />
      <text className="pl-note" x="62" y="330">
        COUNTER
      </text>
      <rect className="pl-object" x="246" y="332" width="128" height="58" />
      <Actor x={226} y={361} id="S1" dir={0} d={800} />
      <Actor x={396} y={361} id="—" dir={180} d={880} ghost />
      <rect className="pl-object" x="452" y="272" width="64" height="48" />
      <Lamp x={484} y={296} d={600} className="pl-practical" />
      <Tube x={180} y={56} len={120} d={650} className="pl-red" />
      <Panel x={310} y={468} dir={-90} d={720} len={150} spread={46} />
      <Cam x={312} y={210} dir={90} fov={36} len={150} label="CAM A · 35 / 85" d={950} />
      <path className="pl-door dr" pathLength={1} d="M600 170V250" />
      <path className="pl-bell" d="M612 196a8 8 0 0 1 16 0v8h-16zM616 210h8" />
      <Label x={396} y={380} tx={470} ty={400} d={1150}>
        Empty chair: never filled on screen
      </Label>
      <Label x={180} y={64} tx={120} ty={26} d={1200}>
        Deep red tube · wall only
      </Label>
      <Label x={484} y={278} tx={560} ty={246} anchor="end" d={1250}>
        Cream practical · 2700K
      </Label>
      <Label x={612} y={192} tx={630} ty={150} anchor="end" d={1300}>
        Bell · offscreen
      </Label>
      <Label x={320} y={466} tx={440} ty={474} d={1350}>
        Amaran 200x S · 4300K outside
      </Label>
    </>
  );
}

export function LightingPlan({ kind, width = 700 }: { kind: PlanKind; width?: number }) {
  return (
    <svg className={`plan plan-${kind}`} width={width} height={width * 0.75} viewBox="0 0 640 480" aria-hidden="true">
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10Z" fill="currentColor" />
        </marker>
      </defs>
      {kind === 'platform' && <Platform />}
      {kind === 'launderette' && <Launderette />}
      {kind === 'cafe' && <Cafe />}
    </svg>
  );
}

export function PlanLegend() {
  const items: [string, ReactNode][] = [
    ['Camera + field of view', <path key="c" d="M2 8h10v8H2zM12 10l6-3v10l-6-3" />],
    ['Practical in frame', <circle key="p" cx="10" cy="12" r="4" />],
    ['Hidden LED / tube', <rect key="l" x="4" y="8" width="12" height="8" rx="2" />],
    ['Performer + eyeline', <circle key="a" cx="10" cy="12" r="6" />],
    ['Movement', <path key="m" d="M2 12h14" strokeDasharray="3 3" />],
  ];
  return (
    <div className="plan-legend mono">
      {items.map(([label, glyph]) => (
        <span key={label}>
          <svg width="20" height="24" viewBox="0 0 20 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            {glyph}
          </svg>
          {label}
        </span>
      ))}
    </div>
  );
}
