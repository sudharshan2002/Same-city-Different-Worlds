import { useEffect, useState } from 'react';
import { Box, cn, cx, cw, dl, STRAND_COLOR } from '../canvas';
import { Icon, StrandMark } from '../icons';
import { IMG, assetUrl, type ImgKey } from '../images';
import { STRANDS, STRAND_ORDER } from '../strands';
import { Kicker, Lines, Marquee, Photo } from '../ui';
import { LondonMap, JOURNEYS, type Focus } from '../diagrams/map';
import { Structure, type StructureKind } from '../diagrams/charts';

type P = { a: boolean };

export function WorldDivider() {
  return (
    <>
      <Box x={72} y={92} className="numeral rv-f" style={dl(150)}>
        01
      </Box>
      <Box x={80} y={420} w={cw(7)} className="h-xl">
        <Lines text="The World" d={250} />
      </Box>
      <Box x={80} y={566} w={cw(6)} className="lead rv" style={dl(500)}>
        Working London after dark: docks, towpaths, launderettes, night buses. Never the postcard.
      </Box>
      <Photo k="cityCanaryWharf" x={cx(7)} y={96} w={cw(5)} h={700} pos="50% 60%" wipe="u" d={200} kb />
      <Box x={0} y={790} w={cx(7) - 40} className="rv-f" style={dl(700)}>
        <Marquee items={['Royal Victoria Dock', 'Custom House', 'Deptford Creek', 'Lea Navigation', 'Leytonstone', 'Night bus', 'Launderette', 'Bus shelter']} />
      </Box>
    </>
  );
}

export function MapSlide() {
  const [focus, setFocus] = useState<Focus>(null);
  return (
    <>
      <Kicker style={{ left: 80, top: 104, position: 'absolute' }}>06 · Geography</Kicker>
      <Box x={80} y={138} w={cw(5)} className="h-m">
        <Lines text={'Three territories.\nOne city.'} d={150} />
      </Box>
      <Box x={80} y={330} w={cw(5)} className="legend">
        {STRAND_ORDER.map((id, i) => {
          const s = STRANDS[id];
          const j = JOURNEYS[id];
          return (
            <button
              key={id}
              type="button"
              className={cn('legend-row rv', focus && focus !== id && 'is-dim')}
              style={dl(400 + i * 120, { color: s.color })}
              onMouseEnter={() => setFocus(id)}
              onMouseLeave={() => setFocus(null)}
              onFocus={() => setFocus(id)}
              onBlur={() => setFocus(null)}
            >
              <StrandMark id={id} size={44} />
              <span>
                <b>
                  {s.numeral} · {s.title}
                </b>
                <em>{j.area}</em>
                <small className="mono">{s.locations.join(' · ')}</small>
              </span>
            </button>
          );
        })}
      </Box>
      <Box x={80} y={770} w={cw(5)} className="mono dim2 rv-f" style={dl(1000)}>
        Schematic, drawn from real coordinates. Hover a strand. Alena’s whole world is about 400 metres across.
      </Box>
      <Box x={690} y={150} w={830} h={664} className="map-wrap rv-f" style={dl(150)}>
        <LondonMap focus={focus} onFocus={setFocus} width={830} />
      </Box>
    </>
  );
}

type Fact = [string, string];

function FactList({ facts, x, y, w, d = 0 }: { facts: Fact[]; x: number; y: number; w: number; d?: number }) {
  return (
    <Box x={x} y={y} w={w} className="facts">
      {facts.map(([k, v], i) => (
        <div key={k} className="fact rv" style={dl(d + i * 70)}>
          <span className="mono">{k}</span>
          <p>{v}</p>
        </div>
      ))}
    </Box>
  );
}

export function ScoutEast() {
  return (
    <>
      <Kicker color={STRAND_COLOR.alena} style={{ left: 80, top: 104, position: 'absolute' }}>
        07 · Location scout · East
      </Kicker>
      <Box x={80} y={136} w={cw(7)} className="h-s">
        <Lines text={'Custom House and\nRoyal Victoria Dock'} d={150} />
      </Box>
      <Photo k="royalVictoriaDockReal" x={80} y={290} w={cw(6)} h={430} pos="50% 55%" wipe="r" d={250} />
      <Photo k="customHouseReal" x={cx(6)} y={290} w={cw(3)} h={430} pos="58% 50%" wipe="u" d={400} />
      <FactList
        x={cx(9)}
        y={290}
        w={cw(3)}
        d={500}
        facts={[
          ['For', 'I · The Platform: Alena, from arrival to the walk away.'],
          ['Why here', 'Elevated rail geometry, glass seams for reflections, black dock water for the final ripple.'],
          ['Permission', 'DLR platforms are TfL property: apply to TfL Filming. Public walkways only, never restricted areas.'],
          ['Night check', 'Light levels 19:30–21:00, train frequency for sound, wind off the dock.'],
          ['Fallback', 'A permitted elevated walkway plus controlled, station-like inserts.'],
        ]}
      />
    </>
  );
}

export function ScoutSouthNorth() {
  const col = (x: number, k: ImgKey, color: string, d: number, facts: Fact[], name: string, pos: string) => (
    <>
      <Photo k={k} x={x} y={250} w={cw(6)} h={300} pos={pos} wipe="u" d={d} />
      <Box x={x} y={590} w={cw(6)} className="scout-name rv" style={dl(d + 200, { color })}>
        {name}
      </Box>
      <Box x={x} y={630} w={cw(6)} className="facts facts-2">
        {facts.map(([kk, v], i) => (
          <div key={kk} className="fact rv" style={dl(d + 300 + i * 70)}>
            <span className="mono">{kk}</span>
            <p>{v}</p>
          </div>
        ))}
      </Box>
    </>
  );
  return (
    <>
      <Kicker style={{ left: 80, top: 104, position: 'absolute' }}>08 · Location scout · South + North</Kicker>
      <Box x={80} y={136} w={cw(10)} className="h-s">
        <Lines text="Deptford Creek · Lea Navigation" d={150} />
      </Box>
      {col(
        80,
        'deptfordCreekReal',
        STRAND_COLOR.tj,
        250,
        [
          ['Why', 'Low-tide mud, a lift bridge, residential and industrial edges.'],
          ['Watch-outs', 'The creek is the Lewisham–Greenwich boundary: two film offices. Check tide tables.'],
          ['Access', 'Legal footpaths only. Safe standing positions agreed on the day scout.'],
          ['Fallback', 'A covered underpass and the parked van, dressed with reflections.'],
        ],
        'II · TJ: the creek, the street, the blue door',
        '50% 60%',
      )}
      {col(
        cx(6),
        'leaNavigationReal',
        STRAND_COLOR.sudharshan,
        400,
        [
          ['Why', 'A narrow black ribbon of water, railings and a small bridge.'],
          ['Watch-outs', 'Canal & River Trust towpath: permission needed. Cyclists. Never block the path.'],
          ['Crew', 'Small footprint, no tripod on the path edge, a spotter on every set-up.'],
          ['Fallback', 'A permitted canal-side path; a student common room dressed as the cafe.'],
        ],
        'III · Sudharshan: the towpath and the bridge',
        '50% 55%',
      )}
    </>
  );
}

const ANTHOLOGIES: { kind: StructureKind; title: string; meta: string; lesson: string; color?: string }[] = [
  { kind: 'night', title: 'Night on Earth', meta: '1991 · Jim Jarmusch', lesson: 'Five taxi rides in five cities on the same night. One night is enough connective tissue.' },
  { kind: 'chungking', title: 'Chungking Express', meta: '1994 · Wong Kar-wai', lesson: 'Two consecutive love stories linked only by a snack bar. Rhyme through place and longing, not plot.' },
  { kind: 'wheel', title: 'Wheel of Fortune and Fantasy', meta: '2021 · Ryusuke Hamaguchi', lesson: 'Three unconnected stories about love and chance. Each arc gets its own complete turn.' },
  { kind: 'ours', title: 'Same City, Different Worlds', meta: 'Episode 01 · this film', lesson: 'Three strands, intercut by emotional rhyme. A prologue and epilogue hold the night together.', color: '#ECE9E2' },
];

export function Anthologies() {
  return (
    <>
      <Kicker style={{ left: 80, top: 104, position: 'absolute' }}>09 · Precedents</Kicker>
      <Box x={80} y={138} w={cw(9)} className="h-m">
        <Lines text={'Anthologies that\ntrust the audience.'} d={150} />
      </Box>
      {ANTHOLOGIES.map((f, i) => (
        <div key={f.title}>
          <Box x={cx(i * 3)} y={340} w={cw(3)} h={192} className={cn('structure-card rv-f', f.kind === 'ours' && 'is-ours')} style={dl(250 + i * 120)}>
            <Structure kind={f.kind} width={cw(3)} />
          </Box>
          <Box x={cx(i * 3)} y={560} w={cw(3)} className="h-xs rv" style={dl(450 + i * 120)}>
            {f.title}
          </Box>
          <Box x={cx(i * 3)} y={i >= 2 ? 640 : 604} w={cw(3)} className="mono dim2 rv-f" style={dl(550 + i * 120)}>
            {f.meta}
          </Box>
          <Box x={cx(i * 3)} y={i >= 2 ? 672 : 636} w={cw(3) - 10} className="body rv" style={dl(600 + i * 120)}>
            {f.lesson}
          </Box>
        </div>
      ))}
    </>
  );
}

const RATIOS: { key: string; r: number; who: string; color: string; img: ImgKey; meaning: string; uhd: string }[] = [
  { key: '4:3', r: 4 / 3, who: 'I · Alena', color: STRAND_COLOR.alena, img: 'alenaSodiumPlatform', meaning: 'The box she won’t leave. Close, handheld.', uhd: '2880 × 2160' },
  { key: '1.85', r: 1.85, who: 'II · TJ', color: STRAND_COLOR.tj, img: 'tjBusShelter', meaning: 'Order and distance. Locked, centred.', uhd: '3840 × 2076' },
  { key: '1:1', r: 1, who: 'III · Sudharshan', color: STRAND_COLOR.sudharshan, img: 'suCafeSteam', meaning: 'Self-scrutiny. Patient profiles.', uhd: '2160 × 2160' },
  { key: '2.39', r: 2.39, who: 'City', color: STRAND_COLOR.city, img: 'coverRainBus', meaning: 'Scale and separation. Wide and still.', uhd: '3840 × 1607' },
];

export function AspectSystem({ a }: P) {
  const [i, setI] = useState(0);
  const [manual, setManual] = useState(false);
  useEffect(() => {
    if (!a || manual) return;
    const t = window.setInterval(() => setI((v) => (v + 1) % RATIOS.length), 2600);
    return () => window.clearInterval(t);
  }, [a, manual]);
  useEffect(() => {
    if (!a) setManual(false);
  }, [a]);
  const vw = 920;
  const vh = 518;
  const cur = RATIOS[i];
  const fw = cur.r > vw / vh ? vw : vh * cur.r;
  const fh = cur.r > vw / vh ? vw / cur.r : vh;
  return (
    <>
      <Kicker style={{ left: 80, top: 104, position: 'absolute' }}>10 · Aspect ratio system</Kicker>
      <Box x={80} y={138} w={cw(8)} className="h-m">
        <Lines text={'Four frames.\nOne story each.'} d={150} />
      </Box>
      <Box x={80} y={300} w={vw} h={vh} className="viewer rv-f" style={dl(250)}>
        <div className="viewer-frame" style={{ width: fw, height: fh, color: cur.color }}>
          {RATIOS.map((r, j) => (
            <img key={r.key} src={assetUrl(IMG[r.img].src)} alt="" className={cn(j === i && 'is-on')} style={{ width: vw, height: vh }} />
          ))}
          <span className="viewer-tag mono">
            {cur.key} · {cur.uhd} of 3840 × 2160
          </span>
        </div>
      </Box>
      <Box x={80} y={828} w={vw} className="mono dim rv-f" style={dl(600)}>
        One UHD 16:9 container. Mattes are applied in the edit; frame guides are loaded on the monitor.
      </Box>
      <Box x={cx(8)} y={300} w={cw(4)} className="ratio-list">
        {RATIOS.map((r, j) => (
          <button
            key={r.key}
            type="button"
            className={cn('ratio-btn rv', j === i && 'is-on')}
            style={dl(400 + j * 90, { color: r.color })}
            onClick={() => {
              setManual(true);
              setI(j);
            }}
          >
            <b>{r.key}</b>
            <span>
              <em className="mono">{r.who}</em>
              {r.meaning}
            </span>
          </button>
        ))}
      </Box>
      <Box x={cx(8)} y={672} w={cw(4)} className="precedent rv" style={dl(800)}>
        <img src={assetUrl(IMG.filmGrandBudapest.src)} alt={IMG.filmGrandBudapest.label} />
        <p>
          <b>Precedents.</b> The Grand Budapest Hotel (2014) changes ratio with each era: 1.37, 2.35, 1.85. Mommy (2014) holds a 1:1 frame. Fish Tank (2009) uses
          a 1.33:1 box.
        </p>
      </Box>
      <Box x={cx(8)} y={826} w={cw(4)} className="mono dim rv-f" style={dl(900)}>
        <Icon name="frame" size={14} /> Click a ratio to hold it
      </Box>
    </>
  );
}
