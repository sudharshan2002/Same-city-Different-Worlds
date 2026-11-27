import type { ReactNode } from 'react';

export type SketchKind =
  | 'platform'
  | 'figure'
  | 'reflection'
  | 'phone'
  | 'grating'
  | 'bench'
  | 'awning'
  | 'thumb'
  | 'walkaway'
  | 'ripple'
  | 'bridge'
  | 'launderette'
  | 'door'
  | 'van'
  | 'box'
  | 'shelter'
  | 'buswindow'
  | 'dark'
  | 'mirror'
  | 'laptop'
  | 'towpath'
  | 'call'
  | 'drum'
  | 'window'
  | 'table'
  | 'face'
  | 'cups';

/** Standing figure: head + coat silhouette. */
function Fig({ x, base, s = 1, ghost }: { x: number; base: number; s?: number; ghost?: boolean }) {
  return (
    <g className={ghost ? 'sk-ghost' : 'sk-fig'}>
      <circle cx={x} cy={base - 33 * s} r={4.6 * s} />
      <path d={`M${x - 7 * s} ${base}L${x - 6 * s} ${base - 25 * s}Q${x} ${base - 29.5 * s} ${x + 6 * s} ${base - 25 * s}L${x + 7 * s} ${base}Z`} />
    </g>
  );
}

/** Head and shoulders, optionally in profile. */
function Bust({ x, y, s = 1, ghost, dir = 0 }: { x: number; y: number; s?: number; ghost?: boolean; dir?: -1 | 0 | 1 }) {
  return (
    <g className={ghost ? 'sk-ghost' : 'sk-fig'}>
      <circle cx={x} cy={y} r={11 * s} />
      {dir !== 0 && <path d={`M${x + dir * 10.5 * s} ${y - 1 * s}l${dir * 3.2 * s} ${3 * s}l${-dir * 3 * s} ${1.2 * s}`} />}
      <path d={`M${x - 26 * s} ${y + 40 * s}Q${x - 24 * s} ${y + 15 * s} ${x} ${y + 14 * s}Q${x + 24 * s} ${y + 15 * s} ${x + 26 * s} ${y + 40 * s}Z`} />
    </g>
  );
}

function Rain({ w, h, n = 22, seed = 3 }: { w: number; h: number; n?: number; seed?: number }) {
  const drops: ReactNode[] = [];
  let v = seed;
  for (let i = 0; i < n; i++) {
    v = (v * 9301 + 49297) % 233280;
    const x = (v / 233280) * w;
    v = (v * 9301 + 49297) % 233280;
    const y = (v / 233280) * h;
    drops.push(<path key={i} className="sk-dim" d={`M${x.toFixed(1)} ${y.toFixed(1)}l-1.6 5`} />);
  }
  return <g>{drops}</g>;
}

function draw(kind: SketchKind, w: number, h: number): ReactNode {
  switch (kind) {
    case 'platform':
      return (
        <>
          <path className="sk-line" d="M0 98L110 52M0 14L110 46" />
          <path className="sk-dim" d="M0 110L110 54M30 120L110 56M18 19V90M48 28V78M74 36V67" />
          <path className="sk-acc" d="M0 104L110 53" strokeDasharray="3 3" />
          <circle className="sk-glow" cx="88" cy="40" r="9" />
          <circle className="sk-accfill" cx="88" cy="40" r="2.5" />
          <path className="sk-line" d="M118 40H160V96H118Z" />
          <path className="sk-dim" d="M124 48h12v10h-12zM142 48h12v10h-12z" />
          <Fig x={36} base={84} s={1.05} />
        </>
      );
    case 'figure':
      return (
        <>
          <path className="sk-dim" d="M0 30H160M0 82H160" />
          <circle className="sk-glow" cx="128" cy="38" r="9" />
          <circle className="sk-glow" cx="144" cy="58" r="5" />
          <circle className="sk-glow" cx="112" cy="62" r="4" />
          <Bust x={70} y={52} s={1.25} dir={1} />
          <path className="sk-acc" d="M92 104h10v14H92z" />
        </>
      );
    case 'reflection':
      return (
        <>
          <path className="sk-line" d="M80 0V120" />
          <path className="sk-dim" d="M92 10l40 40M100 4l52 52M110 60l40 40" />
          <Bust x={50} y={58} s={1.05} dir={1} />
          <Bust x={110} y={58} s={1.05} dir={-1} ghost />
        </>
      );
    case 'phone':
      return (
        <>
          <rect className="sk-line" x="58" y="16" width="44" height="84" rx="6" />
          <path className="sk-dim" d="M66 30h28M66 38h20M66 46h24" />
          <rect className="sk-accfill" x="68" y="60" width="26" height="12" rx="6" />
          <circle className="sk-ink" cx="75" cy="66" r="1.6" />
          <circle className="sk-ink" cx="81" cy="66" r="1.6" />
          <circle className="sk-ink" cx="87" cy="66" r="1.6" />
          <path className="sk-fig" d="M104 70q14 6 18 22l8 28H92l-2-18q-8-8 0-16 6 2 14 4z" />
        </>
      );
    case 'grating':
      return (
        <>
          {Array.from({ length: 12 }, (_, i) => (
            <path key={i} className="sk-dim" d={`M${i * 16 - 40} 120L${i * 16 + 20} 50`} />
          ))}
          <path className="sk-line" d="M0 50H160" />
          <path className="sk-acc" d="M0 20H160M0 28H160" strokeDasharray="10 6" />
          <rect className="sk-fig" x="50" y="74" width="30" height="13" rx="6" transform="rotate(-8 65 80)" />
          <rect className="sk-fig" x="86" y="86" width="30" height="13" rx="6" transform="rotate(6 101 92)" />
        </>
      );
    case 'bench':
      return (
        <>
          <path className="sk-dim" d="M0 40H160" />
          <path className="sk-line" d="M24 96H136M32 96v18M128 96v18M24 82H136" />
          <Bust x={64} y={58} s={1} dir={1} />
          <path className="sk-acc" d="M100 82l2-14h8l2 14z" />
        </>
      );
    case 'awning':
      return (
        <>
          <path className="sk-line" d="M8 22H152L140 38H20Z" />
          <path className="sk-acc" d="M0 70H160M0 76H120M30 82H160" strokeDasharray="22 6" />
          <path className="sk-dim" d="M0 104H160" />
          <Rain w={160} h={60} n={14} />
          <Fig x={62} base={104} s={1.3} />
        </>
      );
    case 'thumb':
      return (
        <>
          <rect className="sk-line" x="34" y="8" width="92" height="112" rx="8" />
          <path className="sk-dim" d="M46 30h50M46 40h64" />
          <path className="sk-acc" d="M46 56h56" strokeDasharray="4 3" />
          <path className="sk-line" d="M104 50v12" />
          <path className="sk-fig" d="M98 120q-6-26 8-40 10-8 18 2l12 38z" />
        </>
      );
    case 'walkaway':
      return (
        <>
          <path className="sk-line" d="M0 74L122 50M0 120L122 54" />
          <path className="sk-dim" d="M0 90L122 52M10 70v12M40 64v10M70 58v8M96 54v6" />
          {[14, 44, 72, 98].map((x, i) => (
            <circle key={x} className="sk-glow" cx={x} cy={58 - i * 3} r={4 - i * 0.6} />
          ))}
          <path className="sk-dim" d="M0 40C40 38 90 42 160 36" />
          <Fig x={110} base={60} s={0.45} />
        </>
      );
    case 'ripple':
      return (
        <>
          {[10, 22, 36, 52].map((r) => (
            <ellipse key={r} className="sk-line" cx="80" cy="74" rx={r} ry={r * 0.28} />
          ))}
          <path className="sk-acc" d="M30 20v8M30 34v4M62 14v10M62 30v5M104 18v9M104 33v5M132 24v6" />
          <path className="sk-dim" d="M0 46H160" />
        </>
      );
    case 'bridge':
      return (
        <>
          <path className="sk-line" d="M50 8h12v52H50zM98 8h12v52H98zM50 18h60M62 44h36" />
          <path className="sk-dim" d="M0 44H50M110 44H160" />
          <path className="sk-line" d="M0 62H160" />
          <path className="sk-dim" d="M52 66v10M60 66v6M100 66v10M108 66v6" />
          <Fig x={80} base={62} s={0.5} />
          <circle className="sk-accfill" cx="84" cy="51" r="1.4" />
        </>
      );
    case 'launderette':
      return (
        <>
          <path className="sk-acc" d="M30 6h30M70 6h20M100 6h30" />
          <path className="sk-line" d="M0 50H160" />
          {[14, 37, 60, 83, 106, 129].map((x) => (
            <g key={x}>
              <rect className="sk-dim" x={x} y="22" width="18" height="26" />
              <circle className="sk-line" cx={x + 9} cy="36" r="6" />
            </g>
          ))}
          <path className="sk-line" d="M56 64H104M62 64v14M98 64v14" />
          <Bust x={80} y={52} s={0.42} />
        </>
      );
    case 'door':
      return (
        <>
          <rect className="sk-line" x="70" y="6" width="34" height="72" />
          <rect className="sk-accfill" x="78" y="44" width="18" height="2.5" />
          <circle className="sk-dim" cx="112" cy="30" r="2" />
          <path className="sk-line" d="M0 78H160" />
          <Fig x={44} base={78} s={1.3} />
          <path className="sk-fig-line" d="M48 46L66 34" />
        </>
      );
    case 'van':
      return (
        <>
          <path className="sk-line" d="M0 22Q80 2 160 22M0 70Q80 60 160 70" />
          <Rain w={160} h={44} n={26} seed={11} />
          <path className="sk-dim" d="M26 46h28v24H26z" strokeDasharray="3 3" />
          <Bust x={114} y={46} s={0.72} dir={-1} />
          <circle className="sk-accfill" cx="80" cy="66" r="2" />
        </>
      );
    case 'box':
      return (
        <>
          <path className="sk-line" d="M34 44h34l-4 34H38z" />
          <path className="sk-dim" d="M50 44c-10-16-2-30 0-34M52 44c8-14 16-18 22-20M48 44c-14-8-18-14-22-16" />
          <path className="sk-line" d="M88 60h40v18H88zM88 60l6-14h40l-6 14" />
          <path className="sk-acc" d="M104 54a4 4 0 1 0 8 0a4 4 0 1 0-8 0M112 54h14M122 54v4" />
          <path className="sk-dim" d="M0 78H160" />
        </>
      );
    case 'shelter':
      return (
        <>
          <path className="sk-line" d="M16 8H144M24 8v70M136 8v70M24 22H120" />
          <rect className="sk-acc" x="118" y="12" width="16" height="8" />
          <Fig x={66} base={78} s={1.25} />
          <Fig x={96} base={78} s={1.25} ghost />
          <path className="sk-dim" d="M0 80H160" />
        </>
      );
    case 'buswindow':
      return (
        <>
          <rect className="sk-line" x="8" y="8" width="144" height="62" rx="8" />
          <path className="sk-acc" d="M90 14l30 50M112 12l26 44M70 20l14 22" />
          <Bust x={60} y={46} s={0.78} dir={1} />
          <path className="sk-dim" d="M8 76H152" />
        </>
      );
    case 'dark':
      return (
        <>
          <rect className="sk-black" x="0" y="0" width="160" height="86" />
          <path className="sk-dim" d="M0 24Q80 -8 160 24M0 86V60M160 86V60" />
          <circle className="sk-glow" cx="80" cy="56" r="10" />
          <circle className="sk-accfill" cx="80" cy="56" r="2" />
        </>
      );
    case 'mirror':
      return (
        <>
          <rect className="sk-line" x="92" y="18" width="52" height="96" />
          <circle className="sk-glow" cx="30" cy="40" r="14" />
          <circle className="sk-accfill" cx="30" cy="40" r="3" />
          <Bust x={56} y={96} s={1.1} dir={1} />
          <Bust x={118} y={70} s={0.7} dir={-1} ghost />
          <path className="sk-dim" d="M0 150H160" />
        </>
      );
    case 'laptop':
      return (
        <>
          <rect className="sk-line" x="28" y="34" width="104" height="68" rx="3" />
          <path className="sk-line" d="M16 112H144L132 102H28Z" />
          <rect className="sk-accfill" x="38" y="44" width="50" height="5" rx="2.5" />
          {[58, 68, 78, 88].map((y, i) => (
            <rect key={y} className="sk-blur" x="38" y={y} width={80 - i * 12} height="4" rx="2" />
          ))}
        </>
      );
    case 'towpath':
      return (
        <>
          <path className="sk-line" d="M0 118H160" />
          <path className="sk-dim" d="M0 126H160M0 134H160M0 142H160" />
          <path className="sk-line" d="M0 96H160M12 96v22M52 96v22M92 96v22M132 96v22" />
          <Fig x={66} base={118} s={1.6} />
          <path className="sk-dim" d="M160 30C130 50 120 80 108 128" />
          <rect className="sk-accfill" x="104" y="124" width="10" height="5" rx="2" />
        </>
      );
    case 'call':
      return (
        <>
          <path className="sk-dim" d="M0 110H160M20 110v30M60 110v30M100 110v30M140 110v30" />
          <Bust x={84} y={68} s={1.7} dir={-1} />
          <rect className="sk-accfill" x="94" y="52" width="9" height="22" rx="2" />
        </>
      );
    case 'drum':
      return (
        <>
          <rect className="sk-dim" x="18" y="18" width="124" height="124" />
          <circle className="sk-line" cx="80" cy="80" r="50" />
          <circle className="sk-dim" cx="80" cy="80" r="40" />
          <path className="sk-acc" d="M60 70q10-10 20 0t20 0M62 88q10 8 18 0t18 4" />
        </>
      );
    case 'window':
      return (
        <>
          <rect className="sk-line" x="14" y="14" width="132" height="132" />
          <path className="sk-dim" d="M80 14V146M14 80H146" />
          <path className="sk-dim" d="M36 120h22M40 120v18M54 120v18M100 120h22M104 120v18M118 120v18" />
          <Rain w={160} h={160} n={30} seed={5} />
          <Bust x={80} y={86} s={1.15} ghost />
          <circle className="sk-accfill" cx="122" cy="40" r="3" />
        </>
      );
    case 'table':
      return (
        <>
          <path className="sk-dim" d="M0 40H160M30 0v40M130 0v40" />
          <path className="sk-line" d="M32 108H128M80 108v40" />
          <Bust x={46} y={84} s={0.95} dir={1} />
          <path className="sk-dim" d="M108 70h26v38M108 70v38" strokeDasharray="3 3" />
          <path className="sk-acc" d="M74 108l1-9h8l1 9z" />
        </>
      );
    case 'face':
      return (
        <>
          <circle className="sk-glow" cx="132" cy="40" r="12" />
          <circle className="sk-glow" cx="146" cy="76" r="7" />
          <Bust x={64} y={70} s={2.3} dir={1} />
          <path className="sk-acc" d="M108 64h24" strokeDasharray="2 4" />
        </>
      );
    case 'cups':
      return (
        <>
          <path className="sk-line" d="M10 112H150" />
          <path className="sk-line" d="M42 84h22v28H42zM96 84h22v28H96z" />
          <path className="sk-acc" d="M70 90h20v22H70zM90 96h5a4 4 0 0 1 0 8h-5M78 90l2 8-2 6" />
          <path className="sk-dim" d="M0 40H160" />
        </>
      );
  }
}

/** Vector storyboard frame. */
export function Sketch({ kind, ratio }: { kind: SketchKind; ratio: number }) {
  const w = 160;
  const h = Math.round(w / ratio);
  return (
    <svg className="sketch" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {draw(kind, w, h)}
    </svg>
  );
}
