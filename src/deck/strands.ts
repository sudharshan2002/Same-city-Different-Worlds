import { STRAND_COLOR, STRAND_DEEP } from './canvas';
import type { IconName, StrandId } from './icons';
import type { ImgKey } from './images';
import type { SketchKind } from './sketches';

export type Beat = { label: string; detail: string; tension: number; measure: number | string; clock?: string };
export type Shot = { n: number; size: string; lens: string; move: string; desc: string; sketch: SketchKind };
export type PlanKind = 'platform' | 'launderette' | 'cafe';

export type Strand = {
  id: StrandId;
  numeral: string;
  title: string;
  character: string;
  color: string;
  deep: string;
  ratio: number;
  ratioLabel: string;
  grammar: string[];
  runtime: string;
  duration: string;
  question: string;
  turn: string;
  ending: string;
  who: string;
  performance: string;
  casting: string;
  vo: string;
  props: { icon: IconName; label: string }[];
  locations: string[];
  measureLabel: string;
  measureNote: string;
  beats: Beat[];
  hero: ImgKey;
  portrait: ImgKey;
  mood: ImgKey[];
  moodNotes: { light: string; texture: string; avoid: string };
  plan: { scene: string; kind: PlanKind; settings: [string, string][]; fixtures: [string, string][]; note: string };
  shots: Shot[];
};

export const STRANDS: Record<StrandId, Strand> = {
  alena: {
    id: 'alena',
    numeral: 'I',
    title: 'The Platform',
    character: 'Alena',
    color: STRAND_COLOR.alena,
    deep: STRAND_DEEP.alena,
    ratio: 4 / 3,
    ratioLabel: '4:3',
    grammar: ['4:3', 'Close handheld', 'Sodium amber'],
    runtime: '01:30 — 10:30',
    duration: '9:00',
    question: 'Will she keep waiting for a date who has gone silent?',
    turn: 'She realises their lateness is not the only thing keeping her there.',
    ending: 'She leaves before the train arrives and walks into the rain without checking her phone.',
    who: 'An observant person who has become fluent in making waiting look casual.',
    performance:
      'Keep the emotion under the action. We notice the choice in the deleted message and the walk away. We are never told she is empowered.',
    casting: 'Stillness that holds a 4:3 close-up. At ease with small, wordless business: a phone, a cup, a coin.',
    vo: '“I used to think leaving first meant you lost.”',
    props: [
      { icon: 'coat', label: 'Neutral coat, one warm amber detail' },
      { icon: 'cup', label: 'Paper cup, drink level tracked per setup' },
      { icon: 'phone', label: 'Phone in right hand on the platform, in her pocket after she leaves' },
    ],
    locations: ['Custom House DLR: station, concourse, footbridge, platform', 'Station exit and high-street awning', 'Royal Victoria Dock walkway'],
    measureLabel: 'Times she looks at the phone',
    measureNote: 'Counted from the script’s actions. It ends at zero.',
    beats: [
      { label: 'Arrival', clock: '19:41', detail: 'Types. Stops. Deletes. Lets the train go.', tension: 0.32, measure: 2 },
      { label: 'Concourse', detail: '“Sorry. Running late.” “Take your time.” Dots appear, vanish.', tension: 0.5, measure: 3 },
      { label: 'Footbridge', detail: 'A train hums through the grating. She checks anyway.', tension: 0.6, measure: 1 },
      { label: 'Platform', clock: '20:06', detail: 'A cold cup. “I think I’m—” Voice note deleted.', tension: 0.74, measure: 1 },
      { label: 'Awning', detail: '“Are you still coming?” Her thumb hovers. Deleted.', tension: 0.92, measure: 2 },
      { label: 'Dock walk', detail: 'A closed gate. She doesn’t turn back.', tension: 0.46, measure: 0 },
      { label: 'Water', detail: 'The phone lights in her pocket. One ripple.', tension: 0.22, measure: 0 },
    ],
    hero: 'alenaSodiumPlatform',
    portrait: 'alenaPlatformFigure',
    mood: ['alenaSodiumPlatform', 'alenaPlatformFigure', 'alenaAmberPath', 'alenaRainBokeh', 'filmLostInTranslationTrain', 'alenaRiverside'],
    moodNotes: {
      light: 'Most London streets have swapped sodium for white LED, so her amber has to be built: CTO-gelled practicals and a 2000–2400K bulb in frame.',
      texture: 'Wet concrete, glass seams, vibration through metal, a cold paper cup.',
      avoid: 'A triumphant walk-away, slow motion, score under dialogue.',
    },
    plan: {
      scene: 'EXT. Custom House DLR platform, night',
      kind: 'platform',
      settings: [
        ['Support', 'Handheld / monopod'],
        ['Lens', '35mm · 50mm inserts'],
        ['T-stop', 'T2'],
        ['ISO', '12,800 high base'],
        ['Shutter', '1/48 · 180°'],
        ['White bal.', '3600K'],
      ],
      fixtures: [
        ['Sodium practical', '2000K bulb, in frame: the motivation'],
        ['Amaran 200x S', 'Full CTO through diffusion, soft top light'],
        ['PavoTube II 6C', '2200K edge from behind the shelter pillar'],
      ],
      note: 'One warm source per frame. Let the far platform fall away into black.',
    },
    shots: [
      { n: 1, size: 'WS', lens: '28', move: 'Locked', desc: 'The DLR arrives. Doors open. She stays.', sketch: 'platform' },
      { n: 2, size: 'MS', lens: '35', move: 'Handheld', desc: 'She waits. Hold after the train leaves.', sketch: 'figure' },
      { n: 3, size: 'MS', lens: '35', move: 'Handheld', desc: 'Reflection walk: profile, then reverse.', sketch: 'reflection' },
      { n: 4, size: 'INS', lens: '50', move: 'Handheld', desc: 'Phone: a fictional message, unreadable.', sketch: 'phone' },
      { n: 5, size: 'CU', lens: '35', move: 'Locked', desc: 'The grating hums as a train passes below.', sketch: 'grating' },
      { n: 6, size: 'MCU', lens: '50', move: 'Handheld', desc: 'Bench, cold cup, the voice note.', sketch: 'bench' },
      { n: 7, size: 'WS', lens: '28', move: 'Locked', desc: 'Awning. A bus washes the frame with light.', sketch: 'awning' },
      { n: 8, size: 'ECU', lens: '50', move: 'Handheld', desc: 'Her thumb deletes the draft.', sketch: 'thumb' },
      { n: 9, size: 'LS', lens: '85', move: 'Locked', desc: 'She walks the dock; the phone stays pocketed.', sketch: 'walkaway' },
      { n: 10, size: 'INS', lens: '50', move: 'Locked', desc: 'One ripple breaks the reflected light.', sketch: 'ripple' },
    ],
  },
  tj: {
    id: 'tj',
    numeral: 'II',
    title: 'The Key',
    character: 'TJ',
    color: STRAND_COLOR.tj,
    deep: STRAND_DEEP.tj,
    ratio: 1.85,
    ratioLabel: '1.85:1',
    grammar: ['1.85:1', 'Static compositions', 'Damp green'],
    runtime: '10:30 — 20:00',
    duration: '9:30',
    question: 'Can he return the key and end a relationship without reopening it?',
    turn: 'The key won’t fit through the letterbox. Leave it exposed, or keep it?',
    ending: 'He leaves it in the agreed place, lets go, and rides the night bus alone.',
    who: 'Someone ending a relationship through an ordinary errand. He knows the practical steps, and keeps discovering the emotional ones.',
    performance: 'Humour is a defence that occasionally becomes warmth. Keep the bus scene internal, with no visible breakdown and no speech.',
    casting: 'Lightness with weight underneath. Can hold a locked frame without needing to fill it.',
    vo: '“You can give a key back and still remember how it felt in the lock.”',
    props: [
      { icon: 'key', label: 'Brass key on a blue thread' },
      { icon: 'bag', label: 'Canvas bag: sweatshirt, paperback, cracked cup' },
      { icon: 'thread', label: 'Thread on his wrist through the bus scene, then pocketed' },
    ],
    locations: ['Deptford Creek: footpath under the bridge', 'Launderette (shared location)', 'Residential street: the blue door', 'Parked van, bus stop, night bus (controlled)'],
    measureLabel: 'Where the key is',
    measureNote: 'The continuity and the story are the same row.',
    beats: [
      { label: 'Creek', detail: 'Tries the key on a padlock. It doesn’t fit. He knew it wouldn’t.', tension: 0.3, measure: 'Hand' },
      { label: 'Launderette', detail: 'Sweatshirt. Paperback. A cracked cup. A voice note he won’t play.', tension: 0.42, measure: 'Pocket' },
      { label: 'Blue door', detail: 'Reaches for the buzzer. Doesn’t press it.', tension: 0.6, measure: 'Palm' },
      { label: 'Van', detail: '“I brought your key back…” Records it. Deletes it.', tension: 0.7, measure: 'Cup holder' },
      { label: 'Letterbox', detail: 'Too high, too narrow. The plant pot. The agreed box.', tension: 0.9, measure: 'Key box' },
      { label: 'Bus stop', detail: '“Due.” No bus. A weather alert, not a message.', tension: 0.48, measure: 'Gone' },
      { label: 'Night bus', detail: 'Folds the thread once and pockets it. Not thrown away. Not worn.', tension: 0.25, measure: 'Gone' },
    ],
    hero: 'tjBusShelter',
    portrait: 'tjNightBusWindow',
    mood: ['tjBusShelter', 'tjNightBusWindow', 'tjLaunderetteNeon', 'tjKeyRing', 'filmChungkingExpressReflection', 'tjLaundromatCyan'],
    moodNotes: {
      light: 'Cool fluorescent with plus-green on the practical tubes. Skin is corrected back to neutral in camera.',
      texture: 'Acrylic shelter panels, bus glass, a metal letterbox, low-tide mud.',
      avoid: 'Handheld, push-ins, tears.',
    },
    plan: {
      scene: 'INT. Launderette, night',
      kind: 'launderette',
      settings: [
        ['Support', 'Tripod, locked, centred'],
        ['Lens', '35mm'],
        ['T-stop', 'T2.8'],
        ['ISO', '3200'],
        ['Shutter', '1/48 · 180°'],
        ['White bal.', '4300K'],
      ],
      fixtures: [
        ['Fluorescent practicals', 'Existing tubes with plus-green sleeves'],
        ['PavoTube II 6C', 'Green-cyan kicker behind the machines'],
        ['Shopfront spill', 'Street light motivates his key side'],
      ],
      note: 'The symmetry does the acting. Nothing moves except the drum.',
    },
    shots: [
      { n: 1, size: 'WS', lens: '28', move: 'Locked', desc: 'The creek, centred. The key meets the padlock.', sketch: 'bridge' },
      { n: 2, size: 'WS', lens: '35', move: 'Locked', desc: 'Symmetrical launderette master.', sketch: 'launderette' },
      { n: 3, size: 'MS', lens: '50', move: 'Locked', desc: 'The blue door. His hand stops at the buzzer.', sketch: 'door' },
      { n: 4, size: 'MCU', lens: '28', move: 'Dash mount', desc: 'Parked van, voice recorder, a deleted take.', sketch: 'van' },
      { n: 5, size: 'INS', lens: '50', move: 'Locked', desc: 'Letterbox fails. Plant pot. Key box.', sketch: 'box' },
      { n: 6, size: 'MS', lens: '35', move: 'Locked', desc: 'The shelter doubles his reflection.', sketch: 'shelter' },
      { n: 7, size: 'MCU', lens: '35', move: 'Mounted', desc: 'Night bus. Light passes. The thread.', sketch: 'buswindow' },
      { n: 8, size: 'WS', lens: '24', move: 'Locked', desc: 'Under a bridge: darkness, then release.', sketch: 'dark' },
    ],
  },
  sudharshan: {
    id: 'sudharshan',
    numeral: 'III',
    title: 'The Draft',
    character: 'Sudharshan',
    color: STRAND_COLOR.sudharshan,
    deep: STRAND_DEEP.sudharshan,
    ratio: 1,
    ratioLabel: '1:1',
    grammar: ['1:1', 'Patient profiles', 'Oxblood accents'],
    runtime: '20:00 — 29:00',
    duration: '9:00',
    question: 'Can he meet someone without performing the version of himself he thinks they want?',
    turn: 'He deletes the rehearsed speech and arrives with no opening line.',
    ending: 'He sits down. We never see or hear the date. He begins with one honest sentence.',
    who: 'Someone who prepares so thoroughly for a first meeting that preparation starts to replace presence.',
    performance: 'The comedy is gentle and specific. “So. Hi.” is the film’s most exposed line. Play it simply.',
    casting: 'Precise comic timing that can drop into complete openness within a single beat.',
    vo: '“Maybe a beginning isn’t a door opening.”',
    props: [
      { icon: 'laptop', label: 'Laptop with fictional, unreadable notes' },
      { icon: 'notebook', label: 'Notebook: one line, page never torn out' },
      { icon: 'cup', label: 'One cup becomes two, only after a cut; mug crack tracked' },
    ],
    locations: ['Student room', 'Lea Navigation towpath and footbridge', 'Launderette (shared location)', 'Leytonstone cafe, closed-hours shoot'],
    measureLabel: 'Rehearsal vs. presence',
    measureNote: 'As the script falls away, he arrives.',
    beats: [
      { label: 'Room', detail: 'A smile that arrives late. Checks his pocket. Checks again.', tension: 0.3, measure: 1 },
      { label: 'Laptop', detail: '“I like films that make you feel like—” He closes it.', tension: 0.45, measure: 0.85 },
      { label: 'Towpath', detail: 'Select all. Delete. The blank field lights his face.', tension: 0.58, measure: 0.4 },
      { label: 'Bridge', detail: '“No, I’m not nervous.” Beat. “I’m just early.”', tension: 0.5, measure: 0.3 },
      { label: 'Launderette', detail: 'He writes one line and keeps the page.', tension: 0.62, measure: 0.2 },
      { label: 'Cafe', detail: '“I had a whole opening line ready…” “So. Hi.”', tension: 0.95, measure: 0.05 },
      { label: 'Later', detail: 'Two cups. He listens. Nods once.', tension: 0.35, measure: 0 },
    ],
    hero: 'suCafeSteam',
    portrait: 'suSilhouettes',
    mood: ['suCafeSteam', 'suSilhouettes', 'suCafeExterior', 'suTwoCups', 'suNotebook', 'filmInTheMoodForLove'],
    moodNotes: {
      light: 'A muted red practical colours the wall, never his skin. Cafe tungsten at 2700K.',
      texture: 'Steamed glass, rain paths, a chipped mug, a crooked napkin.',
      avoid: 'A reverse shot, a stand-in, any reveal of the date.',
    },
    plan: {
      scene: 'INT. Cafe, Leytonstone, night',
      kind: 'cafe',
      settings: [
        ['Support', 'Tripod, locked'],
        ['Lens', '85mm · 50mm inserts'],
        ['T-stop', 'T2'],
        ['ISO', '3200'],
        ['Shutter', '1/48 · 180°'],
        ['White bal.', '3200K'],
      ],
      fixtures: [
        ['Cream practical', '2700K table lamp, in frame'],
        ['PavoTube II 6C', 'Deep red, low, on the back wall only'],
        ['Amaran 200x S', '4300K outside the window: a soft street key'],
      ],
      note: 'The empty chair stays in frame. Hold the shot as if someone may sit.',
    },
    shots: [
      { n: 1, size: 'WS', lens: '35', move: 'Locked', desc: 'Room master: mirror, jacket, pocket check.', sketch: 'mirror' },
      { n: 2, size: 'INS', lens: '50', move: 'Locked', desc: 'Laptop notes, illegible by design.', sketch: 'laptop' },
      { n: 3, size: 'MS', lens: '50', move: 'Tracking', desc: 'Towpath profile; a bottle turns in a branch.', sketch: 'towpath' },
      { n: 4, size: 'MCU', lens: '85', move: 'Locked', desc: 'Bridge call. Only his side is heard.', sketch: 'call' },
      { n: 5, size: 'WS', lens: '35', move: 'Locked', desc: 'Launderette. The drum slows; a shirt falls.', sketch: 'drum' },
      { n: 6, size: 'MS', lens: '50', move: 'Locked', desc: 'Cafe exterior: his reflection over chairs.', sketch: 'window' },
      { n: 7, size: 'MS', lens: '35', move: 'Locked', desc: 'Table master. The empty chair.', sketch: 'table' },
      { n: 8, size: 'CU', lens: '85', move: 'Locked', desc: 'The bell. He looks up. No reverse.', sketch: 'face' },
      { n: 9, size: 'INS', lens: '50', move: 'Locked', desc: 'Two cups and the chipped mug.', sketch: 'cups' },
    ],
  },
};

export const STRAND_ORDER: StrandId[] = ['alena', 'tj', 'sudharshan'];
