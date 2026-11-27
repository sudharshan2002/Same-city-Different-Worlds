import { Box, cn, cx, cw, dl } from '../canvas';
import { Dots, Icon, StrandMark } from '../icons';
import { IMG, type Swatch } from '../images';
import { Sketch } from '../sketches';
import { STRANDS, type Strand } from '../strands';
import { Kicker, Lines, Photo, RatioGuides, Swatches, Timecode } from '../ui';
import { TensionCurve } from '../diagrams/charts';
import { LightingPlan, PlanLegend } from '../diagrams/plans';

type SP = { s: Strand; a: boolean };

const RUNTIME_START: Record<Strand['id'], number> = { alena: 90, tj: 630, sudharshan: 1200 };

export function StrandDivider({ s, a }: SP) {
  return (
    <>
      <Box x={0} y={0} w={1600} h={900} className="rv-f" style={dl(150)}>
        <RatioGuides w={1600} h={900} ratio={s.ratio} color={s.color} label={`${s.ratioLabel} FRAME GUIDE`} d={200} />
      </Box>
      <Box x={84} y={60} className="hud mono rv-f" style={dl(250)}>
        <i className="rec" /> STRAND {s.numeral} · <Timecode active={a} start={RUNTIME_START[s.id]} />
      </Box>
      <Box x={1000} y={60} w={516} className="hud mono ta-r rv-f" style={dl(300)}>
        {s.grammar.join(' · ')}
      </Box>
      <Box x={70} y={96} className="numeral-strand rv-f" style={dl(250, { color: s.color })}>
        {s.numeral}
      </Box>
      <Box x={84} y={470} w={900} className="mono rv" style={dl(400, { color: s.color })}>
        Strand {s.numeral} · {s.character} · runtime {s.runtime}
      </Box>
      <Box x={78} y={500} w={1200} className="h-xl">
        <Lines text={s.title} d={350} />
      </Box>
      <Box x={84} y={666} w={800} className="lead rv" style={dl(650)}>
        {s.question}
      </Box>
      <Box x={84} y={790} className="chips rv-f" style={dl(850)}>
        {s.grammar.map((g) => (
          <span key={g} className="chip mono" style={{ borderColor: s.color }}>
            {g}
          </span>
        ))}
      </Box>
      <Box x={1360} y={650} className="rv-s" style={dl(700, { color: s.color })}>
        <StrandMark id={s.id} size={150} />
      </Box>
    </>
  );
}

export function StrandCharacter({ s }: SP) {
  const iw = Math.min(cw(4), Math.round(400 * s.ratio));
  const ih = Math.round(iw / s.ratio);
  const portraitPos: Record<Strand['id'], string> = { alena: '72% 58%', tj: '50% 40%', sudharshan: '50% 55%' };
  const arc: [string, string][] = [
    ['Question', s.question],
    ['Turn', s.turn],
    ['Ending', s.ending],
  ];
  return (
    <>
      <Kicker color={s.color} style={{ left: 80, top: 104, position: 'absolute' }}>
        {s.numeral} · {s.title} · Character
      </Kicker>
      <Photo k={s.portrait} x={80} y={140} w={iw} h={ih} pos={portraitPos[s.id]} wipe="u" d={200} />
      <Box x={80} y={140 + ih + 48} w={cw(4)} className="props">
        <div className="mono dim2 rv-f" style={dl(500)}>
          Wardrobe · props · continuity
        </div>
        {s.props.map((p, i) => (
          <div key={p.label} className="prop rv" style={dl(560 + i * 80)}>
            <Icon name={p.icon} size={22} style={{ color: s.color }} />
            <span>{p.label}</span>
          </div>
        ))}
      </Box>
      <Box x={cx(4) + 20} y={128} w={cw(5) - 20} className="h-l">
        <Lines text={s.character} d={200} />
      </Box>
      <Box x={cx(4) + 20} y={250} w={cw(5) - 20} className="lead rv" style={dl(400)}>
        {s.who}
      </Box>
      <Box x={cx(4) + 20} y={430} w={cw(5) - 20} className="arc">
        {arc.map(([k, v], i) => (
          <div key={k} className="arc-row rv" style={dl(550 + i * 110)}>
            <span className="arc-n" style={{ borderColor: s.color, color: s.color }}>
              {i + 1}
            </span>
            <div>
              <span className="mono">{k}</span>
              <p>{v}</p>
            </div>
          </div>
        ))}
      </Box>
      <Box x={cx(9) + 10} y={140} w={cw(3) - 10} className="side">
        <div className="side-block rv" style={dl(500)}>
          <span className="mono">Performance</span>
          <p>{s.performance}</p>
        </div>
        <div className="side-block rv" style={dl(600)}>
          <span className="mono">Casting approach</span>
          <p>{s.casting}</p>
        </div>
        <div className="side-quote rv" style={dl(700, { color: s.color })}>
          {s.vo}
        </div>
        <div className="side-block rv" style={dl(800)}>
          <span className="mono">Locations</span>
          {s.locations.map((l) => (
            <p key={l} className="loc">
              <Icon name="pin" size={14} /> {l}
            </p>
          ))}
        </div>
      </Box>
    </>
  );
}

const BEAT_TITLES: Record<Strand['id'], string> = {
  alena: 'Stay. Check.\nDelete. Walk.',
  tj: 'Try. Hold.\nLeave. Let go.',
  sudharshan: 'Rehearse. Erase.\nArrive. Listen.',
};

function Measure({ s, value }: { s: Strand; value: number | string }) {
  if (typeof value === 'string')
    return (
      <span className={cn('measure-chip mono', value === 'Gone' && 'is-gone')} style={{ borderColor: value === 'Gone' ? undefined : s.color }}>
        <Icon name="key" size={14} /> {value}
      </span>
    );
  if (s.id === 'alena')
    return (
      <span className="measure-dots">
        {Array.from({ length: 4 }, (_, i) => (
          <i key={i} className={i < value ? 'is-on' : ''} style={{ background: i < value ? s.color : undefined }} />
        ))}
        <b className="mono">{value}</b>
      </span>
    );
  return (
    <span className="measure-bars">
      <span>
        <i style={{ width: `${value * 100}%`, background: s.color }} />
      </span>
      <span>
        <i style={{ width: `${(1 - value) * 100}%` }} />
      </span>
    </span>
  );
}

export function StrandBeats({ s }: SP) {
  const colW = 1440 / s.beats.length;
  return (
    <>
      <Kicker color={s.color} style={{ left: 80, top: 104, position: 'absolute' }}>
        {s.numeral} · {s.title} · Beat map
      </Kicker>
      <Box x={80} y={138} w={cw(8)} className="h-m">
        <Lines text={BEAT_TITLES[s.id]} d={150} />
      </Box>
      <Box x={cx(8)} y={146} w={cw(4)} className="beat-meta rv" style={dl(400)}>
        <div>
          <span className="mono">Runtime</span>
          <b>{s.runtime}</b>
        </div>
        <div>
          <span className="mono">Length</span>
          <b>{s.duration}</b>
        </div>
        <div>
          <span className="mono">{s.id === 'alena' ? 'On-screen clock' : 'Turn'}</span>
          <b>{s.id === 'alena' ? '19:41 → 20:06' : s.beats.reduce((m, b) => (b.tension > m.tension ? b : m)).label}</b>
        </div>
      </Box>
      <Box x={80} y={318} w={1440} h={200}>
        <TensionCurve beats={s.beats} color={s.color} id={s.id} width={1440} height={200} />
      </Box>
      <Box x={80} y={318} className="mono dim rv-f" style={dl(500)}>
        Pressure
      </Box>
      {s.beats.map((b, i) => (
        <Box key={b.label} x={80 + i * colW + 8} y={536} w={colW - 22} className={cn('beat rv', b.tension > 0.85 && 'is-peak')} style={dl(500 + i * 90)}>
          <span className="mono beat-n" style={{ color: s.color }}>
            {String(i + 1).padStart(2, '0')}
            {b.clock ? ` · ${b.clock}` : ''}
            {b.tension > 0.85 ? ' · turn' : ''}
          </span>
          <b>{b.label}</b>
          <p>{b.detail}</p>
        </Box>
      ))}
      <Box x={80} y={728} w={1440} h={1} className="hair gx" style={dl(800)} />
      <Box x={80} y={740} w={600} className="mono rv-f" style={dl(900, { color: s.color })}>
        {s.measureLabel}
        {s.id === 'sudharshan' && <span className="dim"> · top: rehearsal · bottom: presence</span>}
      </Box>
      {s.beats.map((b, i) => (
        <Box key={`m${i}`} x={80 + i * colW + 8} y={770} w={colW - 22} className="rv" style={dl(950 + i * 70)}>
          <Measure s={s} value={b.measure} />
        </Box>
      ))}
      <Box x={920} y={740} w={600} className="mono dim ta-r rv-f" style={dl(1000)}>
        {s.measureNote}
      </Box>
    </>
  );
}

export function StrandMood({ s }: SP) {
  const [m0, m1, m2, m3, m4, m5] = s.mood;
  const palette = IMG[s.hero].palette as Swatch[];
  return (
    <>
      <Kicker color={s.color} style={{ left: 80, top: 104, position: 'absolute' }}>
        {s.numeral} · {s.title} · Visual references
      </Kicker>
      <Photo k={m0} x={80} y={136} w={cw(6)} h={450} wipe="r" d={150} cap="over" kb />
      <Photo k={m1} x={cx(6)} y={136} w={cw(3)} h={450} wipe="u" d={280} cap="over" />
      <Photo k={m2} x={cx(9)} y={136} w={cw(3)} h={213} wipe="l" d={380} cap="over" />
      <Photo k={m3} x={cx(9)} y={373} w={cw(3)} h={213} wipe="l" d={460} cap="over" />
      <Photo k={m4} x={80} y={610} w={cw(3)} h={210} wipe="u" d={540} cap="over" />
      <Photo k={m5} x={cx(3)} y={610} w={cw(3)} h={210} wipe="u" d={620} cap="over" />
      <Box x={cx(6)} y={610} w={cw(6)} className="mono rv-f" style={dl(700)}>
        Location palette · extracted from the hero frame
      </Box>
      <Swatches colors={palette} x={cx(6)} y={634} w={cw(6)} h={56} d={720} />
      <Box x={cx(6)} y={706} w={cw(6)} className="mood-notes">
        {(
          [
            ['Light', s.moodNotes.light],
            ['Texture', s.moodNotes.texture],
            ['Avoid', s.moodNotes.avoid],
          ] as const
        ).map(([k, v], i) => (
          <div key={k} className="rv" style={dl(900 + i * 90)}>
            <span className="mono" style={{ color: k === 'Avoid' ? undefined : s.color }}>
              {k}
            </span>
            <p>{v}</p>
          </div>
        ))}
      </Box>
    </>
  );
}

export function StrandPlan({ s }: SP) {
  return (
    <>
      <Kicker color={s.color} style={{ left: 80, top: 104, position: 'absolute' }}>
        {s.numeral} · {s.title} · Lighting and blocking
      </Kicker>
      <Box x={80} y={136} w={cw(8)} className="h-s">
        <Lines text={s.plan.scene} d={150} />
      </Box>
      <Box x={80} y={214} w={800} h={600} className="plan-wrap" style={{ color: s.color }}>
        <LightingPlan kind={s.plan.kind} width={800} />
      </Box>
      <Box x={cx(7) + 30} y={214} w={cw(5) - 30} className="settings">
        {s.plan.settings.map(([k, v], i) => (
          <div key={k} className="setting rv" style={dl(400 + i * 60)}>
            <span className="mono">{k}</span>
            <b>{v}</b>
          </div>
        ))}
      </Box>
      <Box x={cx(7) + 30} y={444} w={cw(5) - 30} className="fixtures">
        <div className="mono dim2 rv-f" style={dl(700)}>
          Fixtures
        </div>
        {s.plan.fixtures.map(([k, v], i) => (
          <div key={k} className="fixture rv" style={dl(760 + i * 80)}>
            <i style={{ background: s.color }} />
            <b>{k}</b>
            <span>{v}</span>
          </div>
        ))}
      </Box>
      <Box x={cx(7) + 30} y={656} w={cw(5) - 30} className="rv-f" style={dl(1000)}>
        <PlanLegend />
      </Box>
      <Box x={cx(7) + 30} y={740} w={cw(5) - 30} className="plan-note rv" style={dl(1100, { borderColor: s.color })}>
        {s.plan.note}
      </Box>
    </>
  );
}

const BOARD: Record<Strand['id'], { title: string; cols: number; summary: string }> = {
  alena: { title: 'Ten set-ups. One exit.', cols: 5, summary: '4:3 guides · 28 / 35 / 50 / 85 · handheld except wides' },
  tj: { title: 'Eight set-ups. No push-ins.', cols: 4, summary: '1.85 guides · 24 / 28 / 35 / 50 · every frame locked' },
  sudharshan: { title: 'Nine set-ups. No reverse.', cols: 6, summary: '1:1 guides · 35 / 50 / 85 · the chair stays in frame' },
};

export function StrandBoard({ s }: SP) {
  const b = BOARD[s.id];
  const fw = (1440 - (b.cols - 1) * 24) / b.cols;
  const fh = fw / s.ratio;
  const rowH = fh + 82;
  return (
    <>
      <Kicker color={s.color} style={{ left: 80, top: 104, position: 'absolute' }}>
        {s.numeral} · {s.title} · Storyboard and shot list
      </Kicker>
      <Box x={80} y={136} w={cw(8)} className="h-s">
        <Lines text={b.title} d={150} />
      </Box>
      <Box x={cx(8)} y={152} w={cw(4)} className="mono dim2 ta-r rv-f" style={dl(400)}>
        {b.summary}
      </Box>
      {s.shots.map((shot, i) => {
        const col = i % b.cols;
        const row = Math.floor(i / b.cols);
        const x = 80 + col * (fw + 24);
        const y = 226 + row * rowH;
        return (
          <div key={shot.n}>
            <Box x={x} y={y} w={fw} h={fh} className="board-frame rv-s" style={dl(250 + i * 70, { color: s.color })}>
              <Sketch kind={shot.sketch} ratio={s.ratio} />
              <span className="board-n mono">{String(shot.n).padStart(2, '0')}</span>
              <span className="board-lens mono">
                {shot.size} · {shot.lens}mm
              </span>
            </Box>
            <Box x={x} y={y + fh + 10} w={fw} className="board-text rv" style={dl(350 + i * 70)}>
              <p>{shot.desc}</p>
              <span className="mono">{shot.move}</span>
            </Box>
          </div>
        );
      })}
      {s.id === 'sudharshan' && (
        <Box x={80 + 3 * (fw + 24)} y={226 + rowH} w={fw * 3 + 48} h={fh} className="board-note rv" style={dl(1000, { borderColor: s.color })}>
          <span className="mono" style={{ color: s.color }}>
            The unseen date
          </span>
          <b>Never shown. Never heard. No stand-in. No reverse shot.</b>
          <p>The camera stays with him. A second cup arrives only after a cut, and the bell may be the door or the wind.</p>
        </Box>
      )}
    </>
  );
}

export function Epilogue({ a }: { a: boolean }) {
  const frames = [
    { s: STRANDS.alena, k: 'alenaAmberPath' as const, pos: '50% 62%', line: 'She walks. The phone stays in her pocket.' },
    { s: STRANDS.tj, k: 'nightBusNickTurpin' as const, pos: '50% 26%', line: 'The blue thread rests in his open palm.' },
    { s: STRANDS.sudharshan, k: 'suTwoCups' as const, pos: '50% 60%', line: 'The chipped mug sits between two cups.' },
  ];
  const h = 300;
  const widths = frames.map((f) => h * f.s.ratio);
  const total = widths.reduce((s, w) => s + w, 0) + 2 * 40;
  let x = 80 + (1440 - total) / 2;
  return (
    <>
      <Kicker style={{ left: 80, top: 104, position: 'absolute' }}>Epilogue · 29:00 to 30:00</Kicker>
      <Box x={80} y={138} w={cw(10)} className="h-m">
        <Lines text="Three separate nights." d={150} />
      </Box>
      {frames.map((f, i) => {
        const w = widths[i];
        const fx = x;
        x += w + 40;
        return (
          <div key={f.s.id}>
            <Photo k={f.k} x={fx} y={262} w={w} h={h} pos={f.pos} wipe="u" d={250 + i * 160} cap="none" />
            <Box x={fx} y={262 + h + 14} w={w} className="mono rv" style={dl(500 + i * 160, { color: f.s.color })}>
              {f.s.numeral} · {f.s.character} · {f.s.ratioLabel}
            </Box>
            <Box x={fx} y={262 + h + 40} w={w} className="body rv" style={dl(600 + i * 160)}>
              {f.line}
            </Box>
          </div>
        );
      })}
      <Box x={80} y={690} w={1440} h={120} className="black-band rv-f" style={dl(900)}>
        <span className="mono dim">BLACK</span>
        <span className="vibes">
          {[0, 1, 2].map((i) => (
            <i key={i} className={a ? 'is-live' : ''} style={{ animationDelay: `${i * 1.1}s` }} />
          ))}
        </span>
        <em>“Somewhere in this city, somebody is waiting for an answer. Somewhere else, somebody has stopped asking.”</em>
        <span className="next mono">
          Next episode: Home <Dots size={6} gap={4} live={a} />
        </span>
      </Box>
    </>
  );
}
