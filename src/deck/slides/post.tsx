import { Box, cx, cw, dl } from '../canvas';
import { Dots, Icon, Laurel, type IconName } from '../icons';
import { IMG } from '../images';
import { Kicker, Lines } from '../ui';
import { EditLanes, Roadmap } from '../diagrams/charts';

type P = { a: boolean };

export function EditSlide() {
  const rules = [
    'Each strand completes its own arc. No plot is left to be finished by another.',
    'After two or three minutes, a brief image from another strand may reset attention. An image, never an action.',
    'No match cut may imply cause, contact or a shared room.',
  ];
  return (
    <>
      <Kicker style={{ left: 80, top: 104, position: 'absolute' }}>04 · Post · Edit architecture</Kicker>
      <Box x={80} y={138} w={cw(7)} className="h-m">
        <Lines text={'Cut by rhyme,\nnever by cause.'} d={150} />
      </Box>
      <Box x={cx(7) + 40} y={142} w={cw(5) - 40} className="numbered">
        {rules.map((r, i) => (
          <div key={r} className="rv" style={dl(400 + i * 100)}>
            <span className="mono">{String(i + 1).padStart(2, '0')}</span>
            <p>{r}</p>
          </div>
        ))}
      </Box>
      <Box x={80} y={410} w={1440} h={320}>
        <EditLanes width={1440} />
      </Box>
      <Box x={80} y={790} w={1440} className="legend-chips mono rv-f" style={dl(1500)}>
        <span>
          <i className="lg-block" /> act
        </span>
        <span>
          <i className="lg-sliver" /> reset image
        </span>
        <span>
          <i className="lg-link" /> sound bridge
        </span>
        <span>
          <Dots size={5} gap={3} live={false} /> typing-dot motif
        </span>
      </Box>
    </>
  );
}

const DELIVERABLES: [IconName, string, string][] = [
  ['film', 'Picture master', 'UHD 3840 × 2160 at 24 fps, ratio mattes as designed, ProRes 422 HQ mezzanine.'],
  ['speaker', 'Audio', 'Stereo mix plus dialogue, music and effects stems. Checked on headphones and a phone speaker.'],
  ['captions', 'Captions', 'Accurate English captions (SDH), plus a non-SDH version if practical.'],
  ['frame', 'Trailer and teaser', 'Cut only from moments that keep the three plots separate.'],
  ['eye', 'Privacy pass', 'Frame by frame: phones, laptops, reflections, plates, signs, addresses, background voices.'],
  ['check', 'Final QC', 'Runtime, credits, spelling, ratio bars, colour consistency, audio peaks, playback.'],
];

export function Deliverables() {
  return (
    <>
      <Kicker style={{ left: 80, top: 104, position: 'absolute' }}>Post · Deliverables</Kicker>
      <Box x={80} y={138} w={cw(8)} className="h-m">
        <Lines text={'What leaves\nthe edit suite.'} d={150} />
      </Box>
      {DELIVERABLES.map(([icon, title, text], i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);
        return (
          <Box key={title} x={cx(col * 4)} y={350 + row * 236} w={cw(4)} h={212} className="deliv rv" style={dl(350 + i * 90)}>
            <span className="deliv-rule gx" style={dl(300 + i * 90)} />
            <Icon name={icon} size={30} />
            <b>{title}</b>
            <p>{text}</p>
          </Box>
        );
      })}
    </>
  );
}

const FESTIVALS = [
  ['London Short Film Festival', 'London · January'],
  ['BFI London Film Festival', 'London · October'],
  ['Encounters Film Festival', 'Bristol · September'],
  ['Aesthetica Short Film Festival', 'York · November'],
  ['Raindance Film Festival', 'London · Autumn'],
  ['Clermont-Ferrand Short Film Festival', 'France · Jan–Feb'],
];

export function Festivals() {
  const notes = [
    ['Hold premiere status.', 'Most festivals ask for it. No public online release until the run ends.'],
    ['Mind the runtime cap.', 'Short categories often cap at 30 or 40 minutes including credits. Lock picture with margin under 30:00.'],
    ['Then go online.', 'Release with Episode 02 announced. The series is the long game.'],
  ];
  return (
    <>
      <Kicker style={{ left: 80, top: 104, position: 'absolute' }}>Post · Release strategy</Kicker>
      <Box x={80} y={138} w={cw(8)} className="h-m">
        <Lines text={'Premiere first.\nThen the internet.'} d={150} />
      </Box>
      {FESTIVALS.map(([name, where], i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);
        return (
          <Box key={name} x={80 + col * 320} y={340 + row * 240} w={300} h={220} className="festival rv-s" style={dl(300 + i * 110)}>
            <Laurel size={230} />
            <div className="festival-text">
              <span className="mono">Target</span>
              <b>{name}</b>
              <em className="mono">{where}</em>
            </div>
          </Box>
        );
      })}
      <Box x={cx(8) + 30} y={350} w={cw(4) - 30} className="numbered">
        {notes.map(([h, p], i) => (
          <div key={h} className="rv" style={dl(800 + i * 110)}>
            <span className="mono">{String(i + 1).padStart(2, '0')}</span>
            <p>
              <b>{h}</b> {p}
            </p>
          </div>
        ))}
      </Box>
      <Box x={80} y={828} w={1440} className="mono dim rv-f" style={dl(1300)}>
        Targets, not selections. Check each festival’s current dates, fees and premiere rules before submitting.
      </Box>
    </>
  );
}

export function RoadmapSlide() {
  return (
    <>
      <Kicker style={{ left: 80, top: 104, position: 'absolute' }}>Next · Twelve weeks</Kicker>
      <Box x={80} y={138} w={cw(7)} className="h-m">
        <Lines text={'From scout\nto submission.'} d={150} />
      </Box>
      <Box x={cx(8)} y={150} w={cw(4)} className="body dim2 rv" style={dl(400)}>
        Scout and lock access and sound before the schedule. Rehearse actions, not outcomes. Protect silence in the edit.
      </Box>
      <Box x={80} y={330} w={1440} h={462}>
        <Roadmap width={1440} />
      </Box>
    </>
  );
}

export function Sources() {
  const films = Object.values(IMG).filter((i) => i.src.includes('/film-') || i.label.includes('Le Cercle'));
  const named = ['Nick Turpin', 'Dan Sully', 'Sam Wright for Another Man', 'Jake Inez', 'Josh K. Jack', 'Hunter Lyon', 'cal', '@charliemuin_', 'Feature Shoot'];
  return (
    <>
      <Kicker style={{ left: 80, top: 104, position: 'absolute' }}>Sources and credits</Kicker>
      <Box x={80} y={138} w={cw(9)} className="h-s">
        <Lines text="Research, references and credits." d={150} />
      </Box>
      <Box x={80} y={230} w={cw(4)} className="src-col rv" style={dl(300)}>
        <span className="mono">Research</span>
        <p>Same City, Different Worlds, Episode 1: treatment, screenplay and pre-production pack.</p>
        <p>ONS, Census 2021: London population 8,799,800.</p>
        <p>ONS, Mapping loneliness during the coronavirus pandemic (April 2021): 7.2% lonely often or always.</p>
        <p>Sunset and darkness: approximate mid-month London values; verify per date.</p>
        <p>Field of view: 2·atan(18 / f) for a 36 mm sensor width.</p>
        <p>Camera, sound and lighting specifications from manufacturer documentation.</p>
      </Box>
      <Box x={cx(4)} y={230} w={cw(4)} className="src-col rv" style={dl(400)}>
        <span className="mono">Film stills · via Cosmos · © rights holders</span>
        {films.map((f) => (
          <p key={f.src}>
            <b>{f.label}</b> {f.credit}
          </p>
        ))}
      </Box>
      <Box x={cx(8)} y={230} w={cw(4)} className="src-col rv" style={dl(500)}>
        <span className="mono">Photography · via Cosmos</span>
        <p>{named.join(' · ')}, and uncredited photographers via Instagram, Pinterest, Unsplash and Behance. Original links are kept with every image in the deck data.</p>
        <span className="mono">Location scouts · Wikimedia Commons</span>
        <p>Thomas Nugent (CC BY-SA 2.0) · supchppt (CC0) · Des Blenkinsopp (CC BY-SA 2.0) · sludgegulper (CC BY-SA 2.0)</p>
      </Box>
      <Box x={80} y={770} w={1440} className="disclaimer rv-f" style={dl(800)}>
        Reference images are for internal pre-production only and must be cleared or replaced before any public use. Alena, TJ and Sudharshan are performer names only. The characters,
        relationships and events are fictional.
      </Box>
    </>
  );
}

export function End({ a }: P) {
  return (
    <>
      <Box x={0} y={250} w={1600} className="ta-c rv" style={dl(200)}>
        <Dots size={18} gap={12} live={a} />
      </Box>
      <Box x={0} y={300} w={1600} className="h-xl ta-c">
        <Lines text={'Same City,\nDifferent Worlds'} d={300} step={120} />
      </Box>
      <Box x={0} y={590} w={1600} className="lead ta-c rv" style={dl(700)}>
        Episode 01: <b>The Last Train Home</b>
      </Box>
      <Box x={400} y={650} w={800} className="body ta-c dim2 rv" style={dl(850)}>
        Across one wet London night, three strangers to one another each make a private decision about love: to stop waiting, to let go, or to begin without a script.
      </Box>
      <Box x={0} y={790} w={1600} className="mono ta-c rv-f" style={dl(1100)}>
        Next episode: Home
      </Box>
    </>
  );
}
