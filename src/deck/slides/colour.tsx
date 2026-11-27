import type { CSSProperties } from 'react';
import { Box, cn, cx, cw, dl, STRAND_COLOR } from '../canvas';
import { StrandMark, type StrandId } from '../icons';
import { IMG, type ImgKey, type Swatch } from '../images';
import { Kicker, Lines, Photo, ShareBar, Swatches, textOn } from '../ui';

export type FilmPalette = {
  img: ImgKey;
  title: string;
  year: string;
  director: string;
  dp: string;
  strand: StrandId | 'city' | 'all';
  assign: string;
  pos: string;
  take: string[];
  leave: string;
  onset: string;
};

export const FILM_PALETTES: FilmPalette[] = [
  {
    img: 'filmDriveMirror',
    title: 'Drive',
    year: '2011',
    director: 'Nicolas Winding Refn',
    dp: 'Newton Thomas Sigel',
    strand: 'alena',
    assign: 'I · The Platform',
    pos: '50% 32%',
    take: ['A face carved by one warm source against a near-black, teal-leaning night.', 'Bokeh as information: the city reduced to points of light.'],
    leave: 'Neo-noir gloss and neon styling. Alena stays documentary-real.',
    onset: 'One 2000–2400K practical per set-up, no fill on the shadow side, open to T2 for bokeh.',
  },
  {
    img: 'filmChungkingExpressReflection',
    title: 'Chungking Express',
    year: '1994',
    director: 'Wong Kar-wai',
    dp: 'Christopher Doyle, Andrew Lau',
    strand: 'tj',
    assign: 'II · The Key',
    pos: '50% 50%',
    take: ['Fluorescent green as emotional weather.', 'The reflection as a second self, sharing the frame with him.'],
    leave: 'Step-printing and smeared motion. TJ’s frames stay locked.',
    onset: 'Plus-green on tube practicals, skin corrected back. Reflections in bus and launderette glass, locked off at 50mm.',
  },
  {
    img: 'filmInTheMoodForLove',
    title: 'In the Mood for Love',
    year: '2000',
    director: 'Wong Kar-wai',
    dp: 'Christopher Doyle, Mark Lee Ping-bing',
    strand: 'sudharshan',
    assign: 'III · The Draft',
    pos: '50% 42%',
    take: ['Red as restraint, not passion. It lives in fabric, lampshades and walls.', 'Framing that holds people apart: doorways, profiles, a table.'],
    leave: 'Period glamour and slow-motion romance.',
    onset: 'Oxblood in one practical and one prop per set-up (lamp, mug, coat lining). Skin stays neutral.',
  },
  {
    img: 'filmParisTexasRooftop',
    title: 'Paris, Texas',
    year: '1984',
    director: 'Wim Wenders',
    dp: 'Robby Müller',
    strand: 'city',
    assign: 'City transitions · 2.39',
    pos: '50% 50%',
    take: ['A small figure in a vast, still frame.', 'A blue-hour sky over ground lit only by what is already there.'],
    leave: 'Saturating to neon. London stays damp, not tropical.',
    onset: 'Locked 2.39 wides at blue hour. Hold six to eight seconds and let practical spill do the colour.',
  },
  {
    img: 'filmLostInTranslationTrain',
    title: 'Lost in Translation',
    year: '2003',
    director: 'Sofia Coppola',
    dp: 'Lance Acord',
    strand: 'all',
    assign: 'Epilogue · the shared mood',
    pos: '50% 38%',
    take: ['Loneliness in transit: glass, headphones, the city sliding past.', 'Cool ambient around warm skin. Faces are never cold.'],
    leave: 'The tourist’s-eye city montage.',
    onset: 'Window reflections from inside a parked vehicle: 5600K ambient, 3200K skin key.',
  },
];

const strandColor = (s: FilmPalette['strand']) => (s === 'all' ? '#ECE9E2' : s === 'city' ? STRAND_COLOR.city : STRAND_COLOR[s]);

export function ColourDivider() {
  return (
    <>
      <Box x={72} y={92} className="numeral rv-f" style={dl(150)}>
        02
      </Box>
      <Box x={80} y={420} w={cw(6)} className="h-xl">
        <Lines text={'Movie\npalettes'} d={250} step={110} />
      </Box>
      <Box x={80} y={680} w={cw(5)} className="body dim2 rv" style={dl(600)}>
        Every hex in this chapter was sampled from the frame shown, using k-means clustering into six colours, sorted dark to light. Percentages are each colour’s share of the frame. Click
        any swatch to copy it.
      </Box>
      {FILM_PALETTES.map((f, i) => {
        const y = 110 + i * 142;
        return (
          <div key={f.title}>
            <Photo k={f.img} x={cx(6)} y={y} w={214} h={120} pos={f.pos} wipe="r" d={250 + i * 110} cap="none" />
            <Swatches colors={IMG[f.img].palette as Swatch[]} x={cx(6) + 230} y={y} w={cw(6) - 230} h={120} d={400 + i * 110} share={false} />
            <Box x={cx(6) + 240} y={y + 8} className="strip-title mono rv-f" style={dl(600 + i * 110)}>
              {f.title} · {f.year}
            </Box>
          </div>
        );
      })}
    </>
  );
}

export function MoviePalette({ f, n }: { f: FilmPalette; n: number }) {
  const palette = IMG[f.img].palette as Swatch[];
  const color = strandColor(f.strand);
  return (
    <>
      <Kicker color={color} style={{ left: 80, top: 104, position: 'absolute' }}>
        {String(n).padStart(2, '0')} · Movie palette · {f.assign}
      </Kicker>
      <Photo k={f.img} x={80} y={140} w={cw(8)} h={440} pos={f.pos} wipe="r" d={150} cap="none" kb />
      <Box x={80} y={140} w={cw(8)} h={440} className="still-hud rv-f" style={dl(700)}>
        <span className="mono">
          {f.title.toUpperCase()} · {f.year}
        </span>
        <span className="mono">K-MEANS · 6 · SORTED BY LIGHTNESS</span>
      </Box>
      <Swatches colors={palette} x={80} y={600} w={cw(8)} h={136} d={500} />
      <ShareBar colors={palette} x={80} y={752} w={cw(8)} h={12} d={900} />
      <Box x={80} y={776} w={cw(8)} className="mono dim rv-f ph-credit-row" style={dl(1000)}>
        <span>Share of frame</span>
        <span>
          Still via Cosmos · {IMG[f.img].credit} · © rights holders
        </span>
      </Box>
      <Box x={cx(8) + 40} y={140} w={cw(4) - 40} className="film-card">
        <div className="film-assign rv" style={dl(300, { color })}>
          {f.strand === 'alena' || f.strand === 'tj' || f.strand === 'sudharshan' ? <StrandMark id={f.strand} size={30} /> : <span className="film-dot" />}
          <span className="mono">{f.assign}</span>
        </div>
        <div className="h-s film-title">
          <Lines text={f.title.replace('In the Mood ', 'In the Mood\n').replace('Lost in ', 'Lost in\n').replace('Chungking ', 'Chungking\n')} d={350} />
        </div>
        <div className="mono dim2 rv-f film-meta" style={dl(550)}>
          {f.year} · {f.director}
          <br />
          DP {f.dp}
        </div>
        <div className="film-block rv" style={dl(650)}>
          <span className="mono">What we take</span>
          {f.take.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>
        <div className="film-block rv" style={dl(780)}>
          <span className="mono">What we leave</span>
          <p>{f.leave}</p>
        </div>
        <div className="film-block is-onset rv" style={dl(900, { borderColor: color })}>
          <span className="mono">On set</span>
          <p>{f.onset}</p>
        </div>
      </Box>
    </>
  );
}

const MASTER: { name: string; hex: string; role: string }[] = [
  { name: 'Night base', hex: '#0D1114', role: 'One black density in every strand' },
  { name: 'Wet steel', hex: '#3B4650', role: 'Ambient city, glass, concrete' },
  { name: 'Sodium', hex: '#C9792E', role: 'Alena: practicals only' },
  { name: 'Transit green', hex: '#5F7A4A', role: 'TJ: tubes, shelter, bus glass' },
  { name: 'Oxblood', hex: '#7B3542', role: 'Sudharshan: lamp, mug, lining' },
  { name: 'Protected skin', hex: '#C49A7E', role: 'Every face, every strand' },
  { name: 'Paper light', hex: '#E7DCC4', role: 'Highlights only' },
];

export function MasterPalette() {
  const sources = FILM_PALETTES.slice(0, 3);
  return (
    <>
      <Kicker style={{ left: 80, top: 104, position: 'absolute' }}>17 · Show palette</Kicker>
      <Box x={80} y={138} w={cw(6)} className="h-m">
        <Lines text={'One grade.\nThree accents.'} d={150} />
      </Box>
      {sources.map((f, i) => {
        const y = 344 + i * 128;
        const color = strandColor(f.strand);
        return (
          <div key={f.title}>
            <Box x={80} y={y} className="mono rv" style={dl(300 + i * 120, { color })}>
              {f.assign} ← {f.title}
            </Box>
            <Swatches colors={IMG[f.img].palette as Swatch[]} x={80} y={y + 26} w={cw(5)} h={64} d={350 + i * 120} share={false} />
          </div>
        );
      })}
      <svg className="converge" width={180} height={420} viewBox="0 0 180 420" style={{ position: 'absolute', left: cx(5) + 6, top: 340 }} aria-hidden="true">
        {[58, 186, 314].map((y, i) => (
          <path key={y} className="dr" pathLength={1} d={`M0 ${y}C90 ${y} 90 210 170 210`} style={{ ['--d' as string]: `${700 + i * 100}ms`, color: [STRAND_COLOR.alena, STRAND_COLOR.tj, STRAND_COLOR.sudharshan][i] } as CSSProperties} />
        ))}
      </svg>
      <Box x={cx(6) + 60} y={138} w={cw(6) - 60} h={540} className="master">
        {MASTER.map((m, i) => (
          <div key={m.name} className={cn('master-col gy')} style={dl(500 + i * 90, { background: m.hex, color: textOn(m.hex) })}>
            <span className="mono">{m.hex}</span>
            <b>{m.name}</b>
            <em>{m.role}</em>
          </div>
        ))}
      </Box>
      <Box x={cx(6) + 60} y={700} w={cw(6) - 60} className="rules-4">
        {['Same black density in every strand.', 'Skin sits in one range. Accents never touch faces.', 'Colour lives in a practical or a prop, never a global wash.', 'One show LUT. Strand shifts happen in gels.'].map(
          (r, i) => (
            <div key={r} className="rv" style={dl(1100 + i * 80)}>
              <span className="mono">{String(i + 1).padStart(2, '0')}</span>
              {r}
            </div>
          ),
        )}
      </Box>
    </>
  );
}
