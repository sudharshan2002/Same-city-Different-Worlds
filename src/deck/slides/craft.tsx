import { Box, cx, cw, dl, STRAND_COLOR } from '../canvas';
import { Icon, StrandMark, type IconName } from '../icons';
import { STRANDS, STRAND_ORDER } from '../strands';
import { Kicker, Lines, Photo } from '../ui';
import { FovFan, Wave, type WaveKind } from '../diagrams/charts';

export function Camera() {
  const principles = [
    ['Hold longer than expected.', 'Let gestures complete. The cut comes after the feeling, not during it.'],
    ['Reflections are emotional doubles.', 'Glass, puddles and bus windows, never as tricks.'],
    ['Movement must be earned.', 'Handheld only in Alena’s strand. TJ and Sudharshan stay locked.'],
  ];
  const rows = [
    ['I · Alena', '35 · 50', 'Handheld / monopod', 'Breathing, close'],
    ['II · TJ', '35 · 50', 'Tripod, centred', 'None'],
    ['III · Sudharshan', '50 · 85', 'Tripod / slider', 'Patient profiles'],
    ['City', '24 · 28', 'Tripod', 'Locked wides'],
  ];
  const colors = [STRAND_COLOR.alena, STRAND_COLOR.tj, STRAND_COLOR.sudharshan, STRAND_COLOR.city];
  return (
    <>
      <Kicker style={{ left: 80, top: 104, position: 'absolute' }}>18 · Camera language</Kicker>
      <Box x={80} y={138} w={cw(5)} className="h-m">
        <Lines text={'Observe.\nDon’t announce.'} d={150} />
      </Box>
      <Box x={80} y={350} w={cw(5)} className="principles">
        {principles.map(([h, p], i) => (
          <div key={h} className="principle rv" style={dl(400 + i * 110)}>
            <span className="mono">{String(i + 1).padStart(2, '0')}</span>
            <b>{h}</b>
            <p>{p}</p>
          </div>
        ))}
      </Box>
      <Box x={cx(5) + 60} y={110} w={760} h={456}>
        <FovFan width={760} />
      </Box>
      <Box x={cx(5) + 60} y={590} w={cw(7) - 60} className="lens-table">
        <div className="lens-row is-head mono rv-f" style={dl(500)}>
          <span>Strand</span>
          <span>Lenses</span>
          <span>Support</span>
          <span>Movement</span>
        </div>
        {rows.map((r, i) => (
          <div key={r[0]} className="lens-row rv" style={dl(600 + i * 80)}>
            <span style={{ color: colors[i] }}>{r[0]}</span>
            <span>{r[1]}</span>
            <span>{r[2]}</span>
            <span>{r[3]}</span>
          </div>
        ))}
      </Box>
      <Box x={cx(5) + 60} y={800} w={cw(7) - 60} className="mono dim rv-f" style={dl(1000)}>
        Full-frame horizontal field of view, 2·atan(18 / f). On Super 35, multiply the focal length by about 1.5 for the same view.
      </Box>
    </>
  );
}

const SOUNDS: { kind: WaveKind; name: string; meaning: string; rec: string; color: string }[] = [
  { kind: 'dots', name: 'Typing dots', meaning: 'possibility', rec: 'Phone on a hard surface · contact mic', color: '#ECE9E2' },
  { kind: 'rail', name: 'Rail rhythm', meaning: 'waiting', rec: 'Contact mic on railing · MKH 416 at track level', color: STRAND_COLOR.alena },
  { kind: 'key', name: 'Key on metal', meaning: 'ending', rec: 'Close shotgun · three takes per surface', color: STRAND_COLOR.tj },
  { kind: 'dryer', name: 'Dryer drum', meaning: 'rehearsal, repetition', rec: '60 s room tone + drum cycle', color: STRAND_COLOR.sudharshan },
  { kind: 'brakes', name: 'Air brakes', meaning: 'release', rec: 'Parked bus or library, never a live route', color: STRAND_COLOR.tj },
  { kind: 'water', name: 'Water', meaning: 'time continuing', rec: 'Close MKH at the dock edge, windshield on', color: STRAND_COLOR.city },
];

export function Sound() {
  const rules: [IconName, string][] = [
    ['speaker', 'No score beneath dialogue. Ever.'],
    ['strands', 'One original three-note motif, in transitions and end titles only.'],
    ['mic', 'Sixty seconds of room tone at every location, plus clean effects.'],
    ['water', 'Sound bridges carry the cuts: ripple to key click, air brakes to dryer drum.'],
  ];
  return (
    <>
      <Kicker style={{ left: 80, top: 104, position: 'absolute' }}>19 · Sound</Kicker>
      <Box x={80} y={138} w={cw(5)} className="h-m">
        <Lines text={'The city\nis the score.'} d={150} />
      </Box>
      <Box x={80} y={370} w={cw(4)} className="icon-rules">
        {rules.map(([icon, t], i) => (
          <div key={t} className="icon-rule rv" style={dl(400 + i * 100)}>
            <Icon name={icon} size={22} />
            <p>{t}</p>
          </div>
        ))}
      </Box>
      {SOUNDS.map((s, i) => {
        const y = 128 + i * 116;
        return (
          <div key={s.kind}>
            <Box x={cx(5)} y={y} w={cw(7)} className="wave-head rv" style={dl(300 + i * 90)}>
              <b style={{ color: s.color }}>{s.name}</b>
              <span className="mono">= {s.meaning}</span>
              <em className="mono">{s.rec}</em>
            </Box>
            <Box x={cx(5)} y={y + 34} w={cw(7)} h={56} className="wave-box rv-f" style={dl(400 + i * 90)}>
              <Wave kind={s.kind} width={cw(7)} height={56} color={s.color} />
            </Box>
          </div>
        );
      })}
    </>
  );
}

const GESTURES: Record<string, { gesture: string }> = {
  alena: { gesture: 'Types. Stops. Deletes.' },
  tj: { gesture: 'His hand stays on the box a moment too long.' },
  sudharshan: { gesture: 'Lets the napkin lie crooked.' },
};

export function Performance() {
  return (
    <>
      <Kicker style={{ left: 80, top: 104, position: 'absolute' }}>20 · Performance</Kicker>
      <Box x={80} y={138} w={cw(8)} className="h-m">
        <Lines text={'Emotion lives\nunder the action.'} d={150} />
      </Box>
      <Box x={cx(8) + 20} y={150} w={cw(4) - 20} className="lead dim2 rv" style={dl(400)}>
        Leave room for breath, mistakes and silence. Nobody explains the symbolism.
      </Box>
      <Photo k="filmShortFilmAboutLove" x={80} y={348} w={cw(5)} h={392} pos="50% 50%" wipe="r" d={300} />
      <Box x={80} y={786} w={cw(5)} className="mono dim2 rv-f" style={dl(800)}>
        Reference: the drama is in the hands.
      </Box>
      {STRAND_ORDER.map((id, i) => {
        const s = STRANDS[id];
        const y = 348 + i * 156;
        return (
          <Box key={id} x={cx(5) + 40} y={y} w={cw(7) - 40} h={140} className="gesture rv" style={dl(500 + i * 140, { color: s.color })}>
            <StrandMark id={id} size={44} />
            <div>
              <span className="mono">
                {s.numeral} · {s.character}
              </span>
              <b>{GESTURES[id].gesture}</b>
              <p>{s.performance}</p>
            </div>
          </Box>
        );
      })}
    </>
  );
}
