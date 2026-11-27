import { Box, cn, cx, cw, dl, STRAND_COLOR } from '../canvas';
import { Dots, Icon, StrandMark, type IconName } from '../icons';
import type { ImgKey } from '../images';
import { STRANDS, STRAND_ORDER } from '../strands';
import { Counter, Kicker, Lines, Photo, Timecode } from '../ui';
import { ParallelLives, RuntimeBar } from '../diagrams/charts';

type P = { a: boolean };

function Corners({ x, y, w, h, len = 34 }: { x: number; y: number; w: number; h: number; len?: number }) {
  const c: [number, number, number, number][] = [
    [x, y, 1, 1],
    [x + w, y, -1, 1],
    [x, y + h, 1, -1],
    [x + w, y + h, -1, -1],
  ];
  return (
    <svg className="vf" width={1600} height={900} viewBox="0 0 1600 900" aria-hidden="true">
      {c.map(([px, py, sx, sy], i) => (
        <path key={i} className="dr" pathLength={1} d={`M${px} ${py + sy * len}V${py}H${px + sx * len}`} style={dl(200 + i * 60)} />
      ))}
      <path className="dr vf-cross" pathLength={1} d="M788 450h24M800 438v24" style={dl(500)} />
    </svg>
  );
}

export function Cover({ a }: P) {
  return (
    <>
      <Corners x={56} y={40} w={1488} h={820} />
      <Box x={84} y={60} className="hud mono rv-f" style={dl(250)}>
        <i className="rec" /> REC <Timecode active={a} />
      </Box>
      <Box x={920} y={60} w={596} className="hud mono ta-r rv-f" style={dl(300)}>
        UHD 3840 × 2160 · 23.976 · ISO 12,800 · T2
      </Box>
      <Box x={84} y={388} className="rv" style={dl(300)}>
        <Dots size={15} gap={10} />
      </Box>
      <Box x={78} y={424} w={1150} className="h-xxl">
        <Lines text={'Same City,\nDifferent Worlds'} d={380} step={130} />
      </Box>
      <Box x={84} y={712} w={900} className="lead rv" style={dl(780)}>
        Episode 01: <b>The Last Train Home</b>
      </Box>
      <Box x={84} y={762} w={900} className="mono rv-f dim2" style={dl(920)}>
        A 30-minute London anthology film · Pre-production pitch deck
      </Box>
      <Box x={1156} y={612} w={360} className="cover-strands">
        {STRAND_ORDER.map((id, i) => {
          const s = STRANDS[id];
          return (
            <div key={id} className="cover-strand rv" style={dl(900 + i * 120, { color: s.color })}>
              <StrandMark id={id} size={40} />
              <span className="mono">{s.numeral}</span>
              <b>{s.title}</b>
              <em>{s.character}</em>
            </div>
          );
        })}
      </Box>
      <Box x={920} y={818} w={596} className="hud mono ta-r rv-f" style={dl(320)}>
        London · One night · Three strands · Zero crossings
      </Box>
    </>
  );
}

const TRIPTYCH: { id: keyof typeof STRANDS; img: ImgKey; pos: string; verb: string }[] = [
  { id: 'alena', img: 'alenaPlatformFigure', pos: '50% 42%', verb: 'Stops waiting.' },
  { id: 'tj', img: 'tjNightBusWindow', pos: '50% 46%', verb: 'Lets go.' },
  { id: 'sudharshan', img: 'suSilhouettes', pos: '50% 50%', verb: 'Begins.' },
];

export function Logline() {
  return (
    <>
      <Kicker style={{ left: 80, top: 104, position: 'absolute' }}>01 · Logline</Kicker>
      <Box x={80} y={140} w={1400} className="logline rv" style={dl(150)}>
        Across one wet London night, three strangers to one another each make a private decision about love:{' '}
        <span style={{ color: STRAND_COLOR.alena }}>to stop waiting</span>, <span style={{ color: STRAND_COLOR.tj }}>to let go</span>, or{' '}
        <span style={{ color: STRAND_COLOR.sudharshan }}>to begin without a script</span>.
      </Box>
      {TRIPTYCH.map((t, i) => {
        const s = STRANDS[t.id];
        const x = cx(i * 4);
        const boxW = cw(4);
        const boxH = 300;
        const fw = s.ratio > boxW / boxH ? boxW : boxH * s.ratio;
        const fh = s.ratio > boxW / boxH ? boxW / s.ratio : boxH;
        return (
          <div key={t.id}>
            <Box x={x} y={392} w={boxW} h={boxH} className="frame-well rv-f" style={dl(300 + i * 120)} />
            <Photo k={t.img} x={x + (boxW - fw) / 2} y={392 + (boxH - fh) / 2} w={fw} h={fh} pos={t.pos} wipe="u" d={400 + i * 150} cap="none" />
            <Box x={x} y={392 + boxH - 26} w={boxW} className="mono frame-tag rv-f" style={dl(800 + i * 150)}>
              {s.ratioLabel}
            </Box>
            <Box x={x} y={712} w={boxW} className="mono rv" style={dl(700 + i * 150, { color: s.color })}>
              {s.numeral} · {s.title}
            </Box>
            <Box x={x} y={738} w={boxW} className="h-xs rv" style={dl(780 + i * 150)}>
              {s.character} {t.verb.toLowerCase()}
            </Box>
            <Box x={x} y={786} w={boxW} className="mono dim2 rv-f" style={dl(900 + i * 150)}>
              {s.grammar.join(' · ')}
            </Box>
          </div>
        );
      })}
    </>
  );
}

const STATS: { icon: IconName; n: number; unit?: string; label: string; sub: string }[] = [
  { icon: 'clock', n: 30, unit: 'min', label: 'Runtime', sub: 'Anthology pilot' },
  { icon: 'strands', n: 3, label: 'Independent stories', sub: 'Zero crossovers' },
  { icon: 'person', n: 3, label: 'Speaking performers', sub: 'Alena · TJ · Sudharshan' },
  { icon: 'crew', n: 3, label: 'Core crew', sub: 'Roles rotate per strand' },
  { icon: 'moon', n: 4, label: 'Shoot nights', sub: 'Plus one pickup window' },
  { icon: 'frame', n: 37, label: 'Planned set-ups', sub: 'From the shot list' },
  { icon: 'script', n: 35, label: 'Scene headings', sub: 'Prologue to black' },
  { icon: 'pin', n: 11, label: 'Locations', sub: 'East London, no landmarks' },
];

export function Numbers({ a }: P) {
  return (
    <>
      <Kicker style={{ left: 80, top: 104, position: 'absolute' }}>02 · At a glance</Kicker>
      <Box x={80} y={140} w={cw(4)} className="h-l">
        <Lines text={'The film\nin numbers.'} d={150} />
      </Box>
      <Box x={80} y={372} w={cw(3)} className="body rv dim2" style={dl(400)}>
        Built for a small unit and a single camera, with no paid extras, no unseen voices and no licensed music.
      </Box>
      {STATS.map((s, i) => {
        const col = i % 4;
        const row = Math.floor(i / 4);
        const x = cx(4) + col * (220 + 24);
        const y = 140 + row * 230;
        return (
          <Box key={s.label} x={x} y={y} w={220} h={206} className="stat">
            <span className="stat-rule gx" style={dl(200 + i * 60)} />
            <Icon name={s.icon} size={22} className="rv-f" style={dl(300 + i * 60)} />
            <div className="stat-n">
              <Counter to={s.n} active={a} pad={2} d={250 + i * 60} />
              {s.unit && <small>{s.unit}</small>}
            </div>
            <div className="stat-label rv" style={dl(500 + i * 60)}>
              {s.label}
            </div>
            <div className="mono dim2 rv-f" style={dl(600 + i * 60)}>
              {s.sub}
            </div>
          </Box>
        );
      })}
      <Box x={80} y={640} className="mono rv-f" style={dl(800)}>
        Runtime architecture
      </Box>
      <Box x={80} y={672} w={1440} h={110}>
        <RuntimeBar width={1440} />
      </Box>
    </>
  );
}

export function Rule() {
  const never = ['Meet', 'Message', 'Call', 'Share a scene', 'Cause an event'];
  const only = ['Rhymes of image', 'Sound bridges between acts', 'One subject: stay, leave, begin'];
  return (
    <>
      <Kicker style={{ left: 80, top: 104, position: 'absolute' }}>03 · The rule</Kicker>
      <Box x={80} y={138} w={cw(9)} className="h-l">
        <Lines text={'Three lives.\nZero intersections.'} d={150} />
      </Box>
      <Box x={80} y={388} w={1000} h={420}>
        <ParallelLives width={1000} />
      </Box>
      <Box x={cx(9) + 10} y={390} w={cw(3) - 10} className="rule-list">
        <div className="mono rv-f" style={dl(500)}>
          The characters never
        </div>
        {never.map((t, i) => (
          <div key={t} className="rule-row is-never rv" style={dl(560 + i * 70)}>
            <Icon name="nocross" size={18} />
            {t}
          </div>
        ))}
        <div className="mono rv-f" style={dl(1000, { marginTop: 26 })}>
          They only share
        </div>
        {only.map((t, i) => (
          <div key={t} className="rule-row rv" style={dl(1060 + i * 70)}>
            <Icon name="check" size={18} />
            {t}
          </div>
        ))}
      </Box>
    </>
  );
}

const MOTIF = [
  { at: 0.5, act: 'Prologue', text: 'Three dots in an unsent message, then the screen goes dark.' },
  { at: 5, act: 'I · Alena', text: '“Take your time.” Sent. The dots appear, and vanish.', color: STRAND_COLOR.alena },
  { at: 16.8, act: 'II · TJ', text: 'A buzz at the bus stop. A weather alert, not him.', color: STRAND_COLOR.tj },
  { at: 22.4, act: 'III · Sudharshan', text: 'Select all. Delete. A blank field where the dots would be.', color: STRAND_COLOR.sudharshan },
  { at: 29.8, act: 'Final image', text: 'One set of dots pulses once. Cut before a message arrives.' },
];

export function Motif() {
  const left = cx(5);
  const width = cw(7);
  return (
    <>
      <Kicker style={{ left: 80, top: 104, position: 'absolute' }}>04 · The motif</Kicker>
      <Box x={110} y={150} w={300} h={620} className="phone rv-s" style={dl(200)}>
        <span className="phone-notch" />
        <span className="phone-bar" style={{ width: '62%' }} />
        <span className="phone-bar is-out" style={{ width: '48%' }} />
        <span className="phone-bar" style={{ width: '70%' }} />
        <span className="phone-bar is-out" style={{ width: '40%' }} />
        <span className="phone-bubble">
          <Dots size={11} gap={7} />
        </span>
        <span className="phone-field mono">iMessage-free fiction · no names · no readable text</span>
      </Box>
      <Box x={left} y={140} w={width} className="h-m">
        <Lines text={'The promise of an answer\nbefore an answer exists.'} d={200} />
      </Box>
      <Box x={left} y={330} w={cw(5)} className="lead dim2 rv" style={dl(500)}>
        Each act opens on the typing dots in a new context. The film never shows the message.
      </Box>
      <Box x={left} y={500} w={width} h={2} className="motif-line gx" style={dl(500)} />
      {MOTIF.map((m, i) => {
        const x = left + (m.at / 30) * width;
        const up = i % 2 === 0;
        return (
          <div key={m.act}>
            <Box x={x - 22} y={488} className="motif-pin pop" style={dl(700 + i * 120, { color: m.color ?? '#ECE9E2' })}>
              <Dots size={7} gap={5} live={i === 4} />
            </Box>
            <Box
              x={Math.min(x - 10, left + width - 230)}
              y={up ? 540 : 620}
              w={230}
              className={cn('motif-note rv', up ? 'is-up' : 'is-down')}
              style={dl(800 + i * 120)}
            >
              <span className="mono" style={{ color: m.color }}>
                {m.act}
              </span>
              {m.text}
            </Box>
          </div>
        );
      })}
      <Box x={left} y={760} w={width} className="mono dim rv-f" style={dl(1500)}>
        00:00 ———————————————— runtime ———————————————— 30:00
      </Box>
    </>
  );
}

export function WhyNow({ a }: P) {
  return (
    <>
      <Kicker style={{ left: 80, top: 104, position: 'absolute' }}>05 · Why this, why now</Kicker>
      <Box x={80} y={140} w={cw(8)} className="h-l">
        <Lines text={'Messaging made\nwaiting visible.'} d={150} />
      </Box>
      <Photo k="sevenTrain" x={cx(9)} y={110} w={cw(3)} h={600} pos="50% 50%" wipe="u" d={300} />
      <Box x={80} y={420} w={cw(3)} className="why">
        <div className="why-n">
          <Counter to={8.8} digits={1} active={a} d={400} />m
        </div>
        <b className="rv" style={dl(600)}>
          people live in London
        </b>
        <p className="rv" style={dl(700)}>
          Proximity is not intimacy. The film lives in that gap.
        </p>
        <span className="mono dim rv-f" style={dl(800)}>
          ONS · Census 2021
        </span>
      </Box>
      <Box x={cx(3)} y={420} w={cw(3)} className="why">
        <div className="why-n">
          1 in <Counter to={14} active={a} d={500} />
        </div>
        <b className="rv" style={dl(700)}>
          adults in Great Britain feel lonely often or always
        </b>
        <p className="rv" style={dl(800)}>
          Common, quiet and rarely dramatic, so we film it at human scale.
        </p>
        <span className="mono dim rv-f" style={dl(900)}>
          ONS · Oct 2020 – Feb 2021 · 7.2%
        </span>
      </Box>
      <Box x={cx(6)} y={420} w={cw(3)} className="why">
        <div className="why-n why-dots">
          <Dots size={22} gap={14} live={a} />
        </div>
        <b className="rv" style={dl(800)}>
          typing indicators, read receipts, last seen
        </b>
        <p className="rv" style={dl(900)}>
          Every phone now shows the gap between a message and an answer. That gap is our drama.
        </p>
        <span className="mono dim rv-f" style={dl(1000)}>
          Every messaging app
        </span>
      </Box>
    </>
  );
}
