import type { CSSProperties } from 'react';
import { STRAND_COLOR } from '../canvas';
import type { StrandId } from '../icons';
import { smooth, type Pt } from './geom';

export type Focus = StrandId | null;

/** Simple equirectangular projection of east London into a 1000 × 800 box. */
const P = (lon: number, lat: number): Pt => [((lon + 0.16) / 0.24) * 1000, ((51.58 - lat) / 0.12) * 800];
const proj = (pts: [number, number][]) => pts.map(([lon, lat]) => P(lon, lat));

const THAMES = proj([
  [-0.175, 51.4812], [-0.145, 51.484], [-0.13, 51.487], [-0.1235, 51.4945], [-0.122, 51.5008], [-0.1195, 51.5065],
  [-0.113, 51.5092], [-0.104, 51.5098], [-0.093, 51.5085], [-0.082, 51.5075], [-0.074, 51.5052], [-0.06, 51.504],
  [-0.047, 51.506], [-0.036, 51.508], [-0.031, 51.5035], [-0.027, 51.496], [-0.024, 51.49], [-0.019, 51.485],
  [-0.01, 51.4842], [-0.004, 51.487], [0.0, 51.495], [0.0025, 51.502], [0.005, 51.5065], [0.009, 51.507],
  [0.014, 51.503], [0.0185, 51.4975], [0.026, 51.4945], [0.0365, 51.4966], [0.05, 51.4975], [0.0626, 51.4952], [0.095, 51.505],
]);

const LEA = proj([
  [-0.052, 51.586], [-0.0475, 51.5655], [-0.038, 51.556], [-0.03, 51.548], [-0.023, 51.542], [-0.015, 51.536],
  [-0.01, 51.529], [-0.005, 51.524], [0.0, 51.517], [0.004, 51.512], [0.006, 51.5085],
]);

type Stop = { name: string; at: Pt; dx?: number; dy?: number; anchor?: 'start' | 'end' };

export const JOURNEYS: Record<StrandId, { stops: Stop[]; tail?: Pt[]; area: string }> = {
  alena: {
    area: 'Custom House · Royal Victoria Dock',
    stops: [
      { name: 'Custom House DLR', at: P(0.0265, 51.5097), dx: 14, dy: -12 },
      { name: 'Dock walkway', at: P(0.0215, 51.5071), dx: 14, dy: 24 },
    ],
  },
  tj: {
    area: 'Deptford',
    stops: [
      { name: 'Deptford Creek', at: P(-0.0185, 51.4795), dx: 14, dy: 4 },
      { name: 'Launderette', at: P(-0.0232, 51.4772), dx: 14, dy: 18 },
      { name: 'Blue door', at: P(-0.0272, 51.4748), dx: 12, dy: 22 },
      { name: 'Bus stop', at: P(-0.031, 51.4772), dx: -14, dy: -10, anchor: 'end' },
    ],
    tail: [P(-0.031, 51.4772), P(-0.048, 51.4825), P(-0.075, 51.4878)],
  },
  sudharshan: {
    area: 'Lea Navigation · Leytonstone',
    stops: [
      { name: 'Student room', at: P(-0.046, 51.5478), dx: -14, dy: 18, anchor: 'end' },
      { name: 'Towpath', at: P(-0.0335, 51.553), dx: -14, dy: -6, anchor: 'end' },
      { name: 'Footbridge', at: P(-0.0298, 51.5562), dx: 14, dy: 4 },
      { name: 'Launderette', at: P(-0.0095, 51.5602), dx: 12, dy: 20 },
      { name: 'Cafe, Leytonstone', at: P(0.0083, 51.5684), dx: 14, dy: -8 },
    ],
  },
};

const LANDMARKS: { name: string; at: Pt }[] = [
  { name: 'Westminster', at: P(-0.1246, 51.5007) },
  { name: 'The City', at: P(-0.09, 51.5152) },
  { name: 'Canary Wharf', at: P(-0.0195, 51.5049) },
  { name: 'Greenwich', at: P(-0.006, 51.4826) },
  { name: 'Stratford', at: P(-0.003, 51.5416) },
];

export function LondonMap({ focus, onFocus, width = 820 }: { focus: Focus; onFocus: (f: Focus) => void; width?: number }) {
  const ids = Object.keys(JOURNEYS) as StrandId[];
  return (
    <svg className="map" width={width} height={width * 0.8} viewBox="0 0 1000 800" aria-label="Schematic map of the three strands across east London">
      <g className="map-grid">
        {Array.from({ length: 12 }, (_, i) => (
          <path key={`v${i}`} d={`M${i * 83.3} 0V800`} />
        ))}
        {Array.from({ length: 12 }, (_, i) => (
          <path key={`h${i}`} d={`M0 ${i * 66.7}H1000`} />
        ))}
      </g>
      <path className="map-river dr" pathLength={1} d={smooth(THAMES)} />
      <path className="map-lea dr" pathLength={1} d={smooth(LEA)} />
      <rect className="map-dock" x="717" y="476" width="116" height="12" rx="3" />
      <rect className="map-dock" x="854" y="478" width="136" height="10" rx="3" />
      <text className="map-water" x="368" y="548">
        RIVER THAMES
      </text>
      <text className="map-water" x="0" y="0" transform="translate(585 330) rotate(-62)">
        RIVER LEA
      </text>
      {LANDMARKS.map((l) => (
        <g key={l.name} className="map-landmark">
          <rect x={l.at[0] - 3} y={l.at[1] - 3} width="6" height="6" />
          <text x={l.at[0] + 10} y={l.at[1] + 5}>
            {l.name}
          </text>
        </g>
      ))}
      {ids.map((id, si) => {
        const j = JOURNEYS[id];
        const color = STRAND_COLOR[id];
        const dim = focus && focus !== id;
        const pts = j.stops.map((s) => s.at);
        return (
          <g
            key={id}
            className={`map-strand${dim ? ' is-dim' : ''}`}
            style={{ color } as CSSProperties}
            onMouseEnter={() => onFocus(id)}
            onMouseLeave={() => onFocus(null)}
          >
            {pts.length > 1 && <path className="map-journey dr" pathLength={1} d={smooth(pts)} style={{ ['--d' as string]: `${700 + si * 250}ms` } as CSSProperties} />}
            {j.tail && <path className="map-tail dr" pathLength={1} d={smooth(j.tail)} style={{ ['--d' as string]: `${1100 + si * 250}ms` } as CSSProperties} />}
            {j.stops.map((s, i) => (
              <g key={s.name} className="map-stop pop" style={{ ['--d' as string]: `${900 + si * 250 + i * 90}ms` } as CSSProperties}>
                {i === 0 && <circle className="pulse" cx={s.at[0]} cy={s.at[1]} r="18" />}
                <circle cx={s.at[0]} cy={s.at[1]} r={i === 0 ? 8 : 5.5} />
                <text x={s.at[0] + (s.dx ?? 12)} y={s.at[1] + (s.dy ?? 4)} textAnchor={s.anchor ?? 'start'}>
                  {s.name}
                </text>
              </g>
            ))}
          </g>
        );
      })}
      <g className="map-north">
        <path d="M960 40l10 26h-20z" />
        <text x="960" y="88" textAnchor="middle">
          N
        </text>
      </g>
      <g className="map-scale">
        <path d="M30 770h120M30 762v16M90 766v8M150 762v16" />
        <text x="30" y="752">
          0
        </text>
        <text x="150" y="752" textAnchor="middle">
          2 km
        </text>
      </g>
    </svg>
  );
}
