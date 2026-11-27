import { useEffect, useMemo, useRef, useState } from 'react';
import { assetUrl } from './deck/images';

type Tone = 'ink' | 'paper' | 'amber' | 'green' | 'red';
type Layout =
  | 'cover'
  | 'statement'
  | 'image'
  | 'split'
  | 'quote'
  | 'grid'
  | 'timeline'
  | 'list'
  | 'moodboard'
  | 'palette'
  | 'moviepalette'
  | 'closing';

type Slide = {
  chapter: string;
  kicker?: string;
  title: string;
  body?: string;
  note?: string;
  tone?: Tone;
  layout?: Layout;
  image?: string;
  images?: { src: string; label: string; credit: string }[];
  items?: { label: string; value?: string; detail?: string }[];
};

const slides: Slide[] = [
  {
    chapter: 'Overview',
    kicker: 'Pre-production deck · Episode 01',
    title: 'Same City,\nDifferent Worlds',
    body: 'The Last Train Home',
    note: 'A 30-minute London anthology film',
    tone: 'ink',
    layout: 'cover',
    image: '/images/london-dock.png',
  },
  {
    chapter: 'Overview',
    kicker: '01 · The premise',
    title: 'One wet night.\nThree private decisions.',
    body: 'Three strangers choose whether to stop waiting, let go, or begin without a script.',
    tone: 'paper',
    layout: 'statement',
  },
  {
    chapter: 'Overview',
    kicker: '02 · The rule',
    title: 'Their paths\nnever cross.',
    body: 'No meeting. No message. No causal connection. The stories rhyme only through image, sound and emotional pressure.',
    tone: 'ink',
    layout: 'statement',
  },
  {
    chapter: 'Overview',
    kicker: '03 · Film at a glance',
    title: 'Intimate urban drama,\nmade at human scale.',
    tone: 'paper',
    layout: 'grid',
    items: [
      { label: 'Runtime', value: '30 min', detail: 'anthology pilot' },
      { label: 'Cast', value: '03', detail: 'speaking performers' },
      { label: 'Crew', value: '03', detail: 'core unit' },
      { label: 'Shoot', value: '04 days', detail: '+ pickup window' },
    ],
  },
  {
    chapter: 'Overview',
    kicker: '04 · Narrative architecture',
    title: 'Three complete arcs.\nOne shared night.',
    tone: 'paper',
    layout: 'timeline',
    items: [
      { label: '01:30–10:30', value: 'The Platform', detail: 'Alena stops waiting.' },
      { label: '10:30–20:00', value: 'The Key', detail: 'TJ returns what remains.' },
      { label: '20:00–29:00', value: 'The Draft', detail: 'Sudharshan arrives unprepared.' },
      { label: '29:00–30:00', value: 'Epilogue', detail: 'Three nights continue.' },
    ],
  },
  {
    chapter: 'Overview',
    kicker: '05 · Central motif',
    title: '•••',
    body: 'The little promise of an answer before an answer exists.',
    note: 'Typing dots open each act. The final image cuts before the message arrives.',
    tone: 'ink',
    layout: 'statement',
  },
  {
    chapter: 'Visual language',
    kicker: '06 · City',
    title: 'London,\nwithout the postcard.',
    body: 'Docks. Towpaths. Launderettes. Estate walkways. Night buses. A city built from working surfaces, reflected light and weather.',
    tone: 'ink',
    layout: 'image',
    image: '/images/london-dock.png',
  },
  {
    chapter: 'Visual language',
    kicker: '07 · Image system',
    title: 'Three grammars.\nOne grade.',
    tone: 'paper',
    layout: 'grid',
    items: [
      { label: 'Alena', value: '4:3', detail: 'Close handheld · sodium amber' },
      { label: 'TJ', value: '1.85:1', detail: 'Locked frames · damp green' },
      { label: 'Sudharshan', value: '1:1', detail: 'Patient profiles · oxblood' },
      { label: 'City', value: '2.39:1', detail: 'Wide still transitions' },
    ],
  },
  {
    chapter: 'Visual language',
    kicker: '08 · Location research',
    title: 'The real city is\nthe first reference.',
    body: 'Scout the geometry in daylight, then return at the intended hour. These are location facts—not finished frames.',
    note: 'Reference photography · Wikimedia Commons · licences shown per image',
    tone: 'ink',
    layout: 'moodboard',
    images: [
      {
        src: '/images/research/royal-victoria-dock-real.jpg',
        label: 'Royal Victoria Dock · night',
        credit: 'Thomas Nugent · CC BY-SA 2.0',
      },
      {
        src: '/images/research/custom-house-real.jpg',
        label: 'Custom House · structure',
        credit: 'supchppt · CC0',
      },
      {
        src: '/images/research/deptford-creek-real.jpg',
        label: 'Deptford Creek · industrial edge',
        credit: 'Des Blenkinsopp · CC BY-SA 2.0',
      },
      {
        src: '/images/research/lea-navigation-real.jpg',
        label: 'Lea Navigation · working water',
        credit: 'sludgegulper · CC BY-SA 2.0',
      },
    ],
  },
  {
    chapter: 'Visual language',
    kicker: '09 · Palette',
    title: 'Build colour at\nthe source.',
    body: 'Targets are grounded in practical fixtures and the scout photography. Confirm every source with a grey card and meter on location.',
    note: 'Kelvin values are starting points, not a substitute for fixture tests or a camera test.',
    tone: 'paper',
    layout: 'palette',
    items: [
      { label: 'Dock black', value: '#101820', detail: 'Blue-hour ambient · 6500–8000K' },
      { label: 'Wet steel', value: '#53616A', detail: 'Reflected sky / concrete' },
      { label: 'Sodium amber', value: '#C7843C', detail: 'Alena practical · 2000–2400K' },
      { label: 'Transit green', value: '#5F7465', detail: 'TJ fluorescent bias · 3800–4300K' },
      { label: 'Oxblood', value: '#6F3036', detail: 'Sudharshan accent · controlled RGB' },
      { label: 'Cafe tungsten', value: '#D3A06A', detail: 'Interior practical · 2700K' },
    ],
  },
  {
    chapter: 'Visual language',
    kicker: '10 · Film research',
    title: 'Reference the method,\nnot the surface.',
    tone: 'ink',
    layout: 'grid',
    items: [
      {
        label: 'All of Us Strangers',
        value: 'Reflection',
        detail: 'Night glass as emotional layering. Keep skin warmer than the city.',
      },
      {
        label: 'The Souvenir',
        value: 'Distance',
        detail: 'Withhold the reverse. Let architecture carry relationship pressure.',
      },
      {
        label: 'Lovers Rock',
        value: 'Duration',
        detail: 'Patient bodies and source-led warmth. Let a moment finish before cutting.',
      },
      {
        label: 'After Yang',
        value: 'Frames',
        detail: 'Use thresholds and reflections to separate people without isolating them.',
      },
    ],
    note: 'Visual research only. No shot is to be recreated literally.',
  },
  {
    chapter: 'Visual language',
    kicker: '11 · Cosmos references',
    title: 'People held inside\nthe city.',
    body: 'Reference behavior: isolate with glass, distance and architecture. Faces remain readable, but the environment carries equal emotional weight.',
    note: 'Visual reference only · sourced via Cosmos · rights clearance required for external publication',
    tone: 'ink',
    layout: 'moodboard',
    images: [
      {
        src: '/images/cosmos/in-thin-air-16mm.jpg',
        label: 'In Thin Air · 16mm film still',
        credit: 'Hunter Lyon · original via Instagram / Cosmos',
      },
      {
        src: '/images/cosmos/past-lives-reflection.jpg',
        label: 'Past Lives · distance in one frame',
        credit: 'Celine Song · original via Instagram / Cosmos',
      },
      {
        src: '/images/cosmos/night-bus-nick-turpin.jpg',
        label: 'On The Night Bus · 2017',
        credit: 'Nick Turpin · original via Instagram / Cosmos',
      },
      {
        src: '/images/cosmos/off-peak-melancholy.jpg',
        label: 'Off-peak Melancholy',
        credit: 'Original via Behance / Cosmos',
      },
    ],
  },
  {
    chapter: 'Visual language',
    kicker: '12 · Cosmos references',
    title: 'Spaces that carry\nthe subtext.',
    body: 'Fluorescent rooms repeat. Platforms suspend. Cafes expose. Transport windows turn private emotion into public image.',
    note: 'Visual reference only · sourced via Cosmos · use as method, never as a literal shot list',
    tone: 'paper',
    layout: 'moodboard',
    images: [
      {
        src: '/images/cosmos/platform-night.jpg',
        label: 'Platform · negative space',
        credit: 'Original via Instagram / Cosmos',
      },
      {
        src: '/images/cosmos/laundromat-cinestill.jpg',
        label: 'Laundromat · Cinestill 800T',
        credit: 'Original via Instagram / Cosmos',
      },
      {
        src: '/images/cosmos/le-cercle-rouge-cafe.jpg',
        label: 'Le Cercle Rouge · cafe still',
        credit: 'Jean-Pierre Melville · original via Instagram / Cosmos',
      },
      {
        src: '/images/cosmos/seven-train.jpg',
        label: 'Seven Train · serial windows',
        credit: 'Cal · original via Instagram / Cosmos',
      },
    ],
  },
  {
    chapter: 'Visual language',
    kicker: '13 · Movie palette / Alena',
    title: 'Amber against\ntransit blue.',
    body: 'Warmth is a temporary pool inside a colder city. Keep amber below skin-key intensity so the frame never becomes nostalgic.',
    note: 'Palette sampled directionally from Off-peak Melancholy reference · camera test before lock',
    tone: 'ink',
    layout: 'moviepalette',
    image: '/images/cosmos/off-peak-melancholy.jpg',
    items: [
      { label: 'Night ink', value: '#10151A', detail: 'city base' },
      { label: 'Transit blue', value: '#263846', detail: 'ambient shadow' },
      { label: 'Sodium', value: '#C2762D', detail: 'practical pool' },
      { label: 'Skin warmth', value: '#D0A06B', detail: 'protected midtone' },
      { label: 'Paper light', value: '#E1D1AA', detail: 'small highlight' },
    ],
  },
  {
    chapter: 'Visual language',
    kicker: '14 · Movie palette / TJ',
    title: 'Wet green.\nContained warmth.',
    body: 'The bus and launderette lean cyan-green; skin and the brass key create the only warm counterpoint.',
    note: 'Palette sampled directionally from Nick Turpin’s On The Night Bus reference',
    tone: 'paper',
    layout: 'moviepalette',
    image: '/images/cosmos/night-bus-nick-turpin.jpg',
    items: [
      { label: 'Window black', value: '#071316', detail: 'reflection base' },
      { label: 'Damp teal', value: '#18353A', detail: 'glass / street' },
      { label: 'Fluoro green', value: '#526B65', detail: 'interior bias' },
      { label: 'Brass', value: '#AA7442', detail: 'key accent' },
      { label: 'Skin neutral', value: '#C0A084', detail: 'do not cool' },
    ],
  },
  {
    chapter: 'Visual language',
    kicker: '15 · Movie palette / Sudharshan',
    title: 'Oxblood inside\nquiet cyan.',
    body: 'The cafe should feel warm enough to enter, but not so warm it guarantees safety. Red remains an accent, never a wash.',
    note: 'Palette sampled directionally from Le Cercle Rouge cafe reference',
    tone: 'red',
    layout: 'moviepalette',
    image: '/images/cosmos/le-cercle-rouge-cafe.jpg',
    items: [
      { label: 'Cafe black', value: '#101C1D', detail: 'room depth' },
      { label: 'Tile cyan', value: '#315052', detail: 'environment' },
      { label: 'Oxblood', value: '#71383A', detail: 'story accent' },
      { label: 'Wood warmth', value: '#9C7258', detail: 'table / skin edge' },
      { label: 'Practical cream', value: '#D0C4A1', detail: 'lamp highlight' },
    ],
  },
  {
    chapter: 'Visual language',
    kicker: '16 · Camera',
    title: 'Observe.\nDo not announce.',
    body: 'Hold longer than expected. Let gestures complete. Use reflections as emotional doubles, never as visual tricks.',
    note: '24 / 28mm city wides · 35mm general · 50mm close · 85mm portraits',
    tone: 'ink',
    layout: 'statement',
  },
  {
    chapter: 'Visual language',
    kicker: '17 · Sound',
    title: 'The city is\nthe score.',
    tone: 'paper',
    layout: 'list',
    items: [
      { label: 'Rail rhythm', detail: 'waiting' },
      { label: 'Key on metal', detail: 'ending' },
      { label: 'Dryer rotation', detail: 'rehearsal' },
      { label: 'Water', detail: 'time continuing' },
      { label: 'Three notes', detail: 'transitions only' },
    ],
  },
  {
    chapter: 'Visual language',
    kicker: '18 · Performance',
    title: 'Emotion lives\nunder the action.',
    body: 'Breath, mistakes and silence remain. Nobody explains the symbolism. A deleted message can carry more weight than a speech.',
    tone: 'ink',
    layout: 'quote',
  },
  {
    chapter: 'I · The Platform',
    kicker: '12 · Alena',
    title: 'The Platform',
    body: 'Will she keep waiting for a date who has gone silent?',
    note: '4:3 · handheld · sodium amber',
    tone: 'amber',
    layout: 'image',
    image: '/images/alena-platform.png',
  },
  {
    chapter: 'I · The Platform',
    kicker: '13 · Character',
    title: 'Alena makes waiting\nlook casual.',
    body: 'The story is not about humiliation becoming triumph. It is about noticing the exact moment waiting stops being generous.',
    tone: 'paper',
    layout: 'split',
    items: [
      { label: 'Question', detail: 'Will they come?' },
      { label: 'Turn', detail: 'Lateness is not the only thing keeping her there.' },
      { label: 'Choice', detail: 'She leaves before the train arrives.' },
    ],
  },
  {
    chapter: 'I · The Platform',
    kicker: '14 · Emotional beats',
    title: 'Stay.\nCheck.\nDelete.\nWalk.',
    tone: 'amber',
    layout: 'timeline',
    items: [
      { label: '19:41', value: 'Arrival', detail: 'A train leaves without her.' },
      { label: '20:06', value: 'Delay', detail: 'A cold cup. A deleted voice note.' },
      { label: 'Night', value: 'Threshold', detail: '“Are you still coming?” is erased.' },
      { label: 'After', value: 'Departure', detail: 'The phone stays in her pocket.' },
    ],
  },
  {
    chapter: 'I · The Platform',
    kicker: '15 · Key image',
    title: 'She leaves\nbefore the answer.',
    body: 'Not triumphant. Not broken. Simply walking into rain without checking her phone.',
    tone: 'ink',
    layout: 'quote',
  },
  {
    chapter: 'I · The Platform',
    kicker: '16 · Locations',
    title: 'Glass, steel,\nwater, distance.',
    tone: 'paper',
    layout: 'list',
    items: [
      { label: 'Custom House DLR', detail: 'platform geometry and moving vibration' },
      { label: 'Royal Victoria Dock', detail: 'industrial reflections and departure' },
      { label: 'Footbridge', detail: 'a city felt beneath the body' },
      { label: 'Fallback', detail: 'controlled station details + elevated walkway' },
    ],
  },
  {
    chapter: 'II · The Key',
    kicker: '17 · TJ',
    title: 'The Key',
    body: 'Can he end a relationship without reopening it?',
    note: '1.85:1 · static · damp green',
    tone: 'green',
    layout: 'image',
    image: '/images/tj-bus.png',
  },
  {
    chapter: 'II · The Key',
    kicker: '18 · Character',
    title: 'The practical steps\nare easy.',
    body: 'TJ knows how to return a key. He keeps discovering the emotional steps hidden inside the errand.',
    tone: 'paper',
    layout: 'split',
    items: [
      { label: 'Question', detail: 'Can he return it cleanly?' },
      { label: 'Turn', detail: 'The letterbox will not take the key.' },
      { label: 'Choice', detail: 'He uses the agreed box and lets go.' },
    ],
  },
  {
    chapter: 'II · The Key',
    kicker: '19 · Objects',
    title: 'A breakup told\nthrough things.',
    tone: 'green',
    layout: 'grid',
    items: [
      { label: '01', value: 'Brass key', detail: 'access remembered' },
      { label: '02', value: 'Blue thread', detail: 'attachment retained' },
      { label: '03', value: 'Cracked cup', detail: 'care without repair' },
      { label: '04', value: 'Canvas bag', detail: 'the practical remainder' },
    ],
  },
  {
    chapter: 'II · The Key',
    kicker: '20 · Composition',
    title: 'Hold the frame.\nLet him leave it.',
    body: 'Centered, locked images refuse melodrama. Bus-window reflections briefly layer another life over his, then release it.',
    tone: 'ink',
    layout: 'quote',
  },
  {
    chapter: 'II · The Key',
    kicker: '21 · Locations',
    title: 'Metal, glass,\nfluorescent green.',
    tone: 'paper',
    layout: 'list',
    items: [
      { label: 'Deptford Creek', detail: 'low tide and industrial texture' },
      { label: 'Launderette', detail: 'repetition, controlled sound, objects' },
      { label: 'Blue door', detail: 'the threshold he does not cross' },
      { label: 'Night bus', detail: 'controlled or parked interior preferred' },
    ],
  },
  {
    chapter: 'III · The Draft',
    kicker: '22 · Sudharshan',
    title: 'The Draft',
    body: 'Can he meet someone without performing who he thinks they want?',
    note: '1:1 · patient profile · oxblood accents',
    tone: 'red',
    layout: 'image',
    image: '/images/sudharshan-cafe.png',
  },
  {
    chapter: 'III · The Draft',
    kicker: '23 · Character',
    title: 'Preparation has\nreplaced presence.',
    body: 'Sudharshan rehearses so carefully that the imagined meeting begins to crowd out the real one.',
    tone: 'paper',
    layout: 'split',
    items: [
      { label: 'Question', detail: 'Can he arrive as himself?' },
      { label: 'Turn', detail: 'He deletes the prepared opening.' },
      { label: 'Choice', detail: 'He sits down with one honest sentence.' },
    ],
  },
  {
    chapter: 'III · The Draft',
    kicker: '24 · Emotional beats',
    title: 'Rehearse.\nErase.\nArrive.\nListen.',
    tone: 'red',
    layout: 'timeline',
    items: [
      { label: 'Room', value: 'Script', detail: 'The smile arrives late.' },
      { label: 'Towpath', value: 'Delete', detail: 'The draft becomes a blank field.' },
      { label: 'Cafe', value: 'Honesty', detail: '“I forgot it on the way here.”' },
      { label: 'Later', value: 'Presence', detail: 'Two cups. No reverse shot.' },
    ],
  },
  {
    chapter: 'III · The Draft',
    kicker: '25 · Final line',
    title: '“So.\nHi.”',
    body: 'The film’s most exposed line is also its simplest.',
    tone: 'ink',
    layout: 'quote',
  },
  {
    chapter: 'III · The Draft',
    kicker: '26 · The unseen date',
    title: 'Absence is not\na production gap.',
    body: 'No face. No hands. No voice. The camera stays with Sudharshan; a second cup and the act of listening are enough.',
    tone: 'paper',
    layout: 'statement',
  },
  {
    chapter: 'Production',
    kicker: '27 · Production model',
    title: 'Small unit.\nPrecise intent.',
    tone: 'paper',
    layout: 'grid',
    items: [
      { label: 'Performers', value: '03', detail: 'one per strand' },
      { label: 'Core crew', value: '03', detail: 'roles rotate' },
      { label: 'Vehicle', value: '01', detail: 'one van' },
      { label: 'Camera unit', value: '01', detail: 'compact package' },
    ],
  },
  {
    chapter: 'Production',
    kicker: '28 · Crew design',
    title: 'Three roles.\nClear ownership.',
    tone: 'ink',
    layout: 'list',
    items: [
      { label: 'Director / script', detail: 'performance, continuity, consent' },
      { label: 'Camera / light', detail: 'exposure, focus, frame guides, media' },
      { label: 'Sound / production', detail: 'dialogue, releases, safety, calls' },
      { label: 'All', detail: 'verified dual-drive backup every day' },
    ],
  },
  {
    chapter: 'Production',
    kicker: '29 · Camera package',
    title: 'One camera.\nFour frames.',
    tone: 'paper',
    layout: 'grid',
    items: [
      { label: 'Capture', value: '4K / 24', detail: '16:9 container' },
      { label: 'Wide', value: '24 / 28', detail: 'city and architecture' },
      { label: 'General', value: '35 / 50', detail: 'human proximity' },
      { label: 'Portrait', value: '85', detail: 'compressed isolation' },
    ],
  },
  {
    chapter: 'Production',
    kicker: '30 · Coverage math',
    title: 'Thirty-seven\nplanned setups.',
    body: 'The base list protects each complete arc before optional texture. Average target: nine core setups per shoot day, plus controlled inserts.',
    note: 'Setup count comes directly from the treatment shot list; company moves and relights remain the real time constraint.',
    tone: 'ink',
    layout: 'grid',
    items: [
      { label: 'Prologue', value: '06', detail: 'motif + city grammar' },
      { label: 'Alena', value: '10', detail: 'platform to departure' },
      { label: 'TJ', value: '08', detail: 'creek to night bus' },
      { label: 'Sudharshan', value: '09', detail: 'room to cafe' },
      { label: 'Epilogue', value: '04', detail: 'three lives + black' },
    ],
  },
  {
    chapter: 'Production',
    kicker: '31 · Resource priority',
    title: 'Spend where the\nfilm is audible.',
    body: 'A working allocation model—not a quote. Protect access, sound and welfare before expanding camera or grip.',
    note: 'Convert percentages to cash only after quotes, insurance requirements and location terms are confirmed.',
    tone: 'paper',
    layout: 'grid',
    items: [
      { label: 'Locations / access', value: '25%', detail: 'permissions + quiet windows' },
      { label: 'Transport / cover', value: '20%', detail: 'van + insurance + parking' },
      { label: 'Camera / data', value: '20%', detail: 'package + dual backups' },
      { label: 'Welfare', value: '15%', detail: 'food + warmth + safe nights' },
      { label: 'Post / access', value: '15%', detail: 'mix + grade + captions' },
      { label: 'Contingency', value: '05%', detail: 'weather / pickup reserve' },
    ],
  },
  {
    chapter: 'Production',
    kicker: '32 · Lighting',
    title: 'Light the world,\nnot the actor.',
    body: 'Two compact bi-colour/RGB units support existing sources. Amber bulb. Cool fluorescent. Muted red practical. Natural skin throughout.',
    note: 'Diffusion · black wrap · CTO · plus-green · deep red · rain protection',
    tone: 'ink',
    layout: 'statement',
  },
  {
    chapter: 'Production',
    kicker: '33 · Sound capture',
    title: 'Record what\nthe cut will need.',
    tone: 'paper',
    layout: 'list',
    items: [
      { label: '60 seconds', detail: 'clean atmosphere at every location' },
      { label: 'Wild tracks', detail: 'after every dialogue scene' },
      { label: 'Specifics', detail: 'key, buzz, rain, brakes, dryer, bell' },
      { label: 'Log', detail: 'aircraft, trains, sirens, music, clipping' },
    ],
  },
  {
    chapter: 'Production',
    kicker: '34 · Schedule',
    title: 'Four days,\nby geography.',
    tone: 'paper',
    layout: 'timeline',
    items: [
      { label: 'Day 01', value: 'Royal Victoria', detail: 'Alena · dock · station' },
      { label: 'Day 02', value: 'Deptford', detail: 'TJ · door · creek · bus' },
      { label: 'Day 03', value: 'Lea Navigation', detail: 'Sudharshan · room · towpath' },
      { label: 'Day 04', value: 'Cafe + pickups', detail: 'finale · VO · weather buffer' },
    ],
  },
  {
    chapter: 'Production',
    kicker: '33 · Location lock',
    title: 'A beautiful frame\nis not permission.',
    tone: 'ink',
    layout: 'list',
    items: [
      { label: '01', detail: 'owner / authority contact in writing' },
      { label: '02', detail: 'access, parking, power, toilets, shelter' },
      { label: '03', detail: 'sound test at the intended hour' },
      { label: '04', detail: 'weather cover and interior fallback' },
      { label: '05', detail: 'public privacy and release plan' },
    ],
  },
  {
    chapter: 'Production',
    kicker: '34 · Safety',
    title: 'No image is worth\nan unsafe method.',
    tone: 'paper',
    layout: 'grid',
    items: [
      { label: 'Van', value: 'Fixed', detail: 'tethered camera; driver only drives' },
      { label: 'Water', value: 'Spotted', detail: 'day scout; edge clearance' },
      { label: 'Night', value: 'Visible', detail: 'pavements; hi-vis; no road setup' },
      { label: 'Weather', value: 'Dry route', detail: 'non-slip; covered cables' },
    ],
  },
  {
    chapter: 'Post',
    kicker: '35 · Editorial rhythm',
    title: 'Cut by emotional rhyme,\nnever by false connection.',
    body: 'Preserve each complete arc. Briefly visit another strand after two or three minutes, but never imply shared space or causality.',
    tone: 'ink',
    layout: 'statement',
  },
  {
    chapter: 'Post',
    kicker: '36 · Post-production',
    title: 'Consistency makes\nthe forms cohere.',
    tone: 'paper',
    layout: 'list',
    items: [
      { label: 'Picture', detail: '4K UHD · 24fps · intended ratio changes' },
      { label: 'Sound', detail: 'stereo master + dialogue / music / FX stems' },
      { label: 'Access', detail: 'accurate English captions' },
      { label: 'Privacy', detail: 'frame-by-frame phone, plate and reflection pass' },
      { label: 'Promo', detail: 'never imply a character crossover' },
    ],
  },
  {
    chapter: 'Post',
    kicker: '37 · Final image',
    title: 'Three vibrations.\nNo answer.',
    body: 'Somewhere in this city, somebody is waiting for an answer. Somewhere else, somebody has stopped asking.',
    tone: 'ink',
    layout: 'quote',
  },
  {
    chapter: 'Close',
    kicker: '38 · Why this film',
    title: 'Specific enough\nto feel universal.',
    body: 'A production built from ordinary places, controlled choices and the emotional charge of what people almost say.',
    tone: 'paper',
    layout: 'statement',
  },
  {
    chapter: 'Close',
    kicker: '39 · Next',
    title: 'Scout.\nCast.\nListen.',
    body: 'Lock access and sound before schedule. Rehearse actions, not outcomes. Protect silence in the edit.',
    tone: 'ink',
    layout: 'statement',
  },
  {
    chapter: 'Close',
    kicker: '40 · End',
    title: 'The Last\nTrain Home',
    body: 'Same City, Different Worlds · Episode One',
    note: 'Pre-production presentation',
    tone: 'ink',
    layout: 'closing',
    image: '/images/london-dock.png',
  },
];

function pad(index: number) {
  return String(index + 1).padStart(2, '0');
}

function chapterCode(chapter: string) {
  if (chapter.includes('Platform')) return 'PLT / 4:3';
  if (chapter.includes('Key')) return 'KEY / 1.85';
  if (chapter.includes('Draft')) return 'DFT / 1:1';
  if (chapter === 'Production') return 'PRD / UNIT 01';
  if (chapter === 'Post') return 'PST / 24FPS';
  if (chapter === 'Close') return 'SC/DW / 01';
  return 'VIS / LDN';
}

function VisualMark({ chapter }: { chapter: string }) {
  if (chapter.includes('Platform')) {
    return (
      <svg className="visual-mark" viewBox="0 0 320 320" aria-hidden="true">
        <path d="M36 86h248M36 234h248M72 42v236M248 42v236" />
        <path d="M92 86v148M228 86v148M72 130h176M72 190h176" />
        <circle cx="160" cy="160" r="22" />
      </svg>
    );
  }
  if (chapter.includes('Key')) {
    return (
      <svg className="visual-mark" viewBox="0 0 320 320" aria-hidden="true">
        <circle cx="110" cy="126" r="64" />
        <circle cx="110" cy="126" r="24" />
        <path d="M154 174l104 104M207 227l28-28M231 251l28-28" />
      </svg>
    );
  }
  if (chapter.includes('Draft')) {
    return (
      <svg className="visual-mark" viewBox="0 0 320 320" aria-hidden="true">
        <rect x="58" y="42" width="204" height="236" rx="2" />
        <path d="M90 96h140M90 132h100M90 168h128M90 204h72" />
        <path className="cursor-path" d="M90 236h48" />
      </svg>
    );
  }
  if (chapter === 'Production') {
    return (
      <svg className="visual-mark" viewBox="0 0 320 320" aria-hidden="true">
        <rect x="52" y="92" width="216" height="156" rx="3" />
        <path d="M52 92l32-54h46L98 92m68 0l32-54h46l-32 54M52 132h216" />
        <circle cx="160" cy="190" r="30" />
      </svg>
    );
  }
  if (chapter === 'Post') {
    return (
      <svg className="visual-mark" viewBox="0 0 320 320" aria-hidden="true">
        <path d="M42 80h236M42 160h236M42 240h236" />
        <path d="M80 54v52M132 134v52M226 214v52" />
        <circle cx="80" cy="80" r="12" />
        <circle cx="132" cy="160" r="12" />
        <circle cx="226" cy="240" r="12" />
      </svg>
    );
  }
  return (
    <svg className="visual-mark" viewBox="0 0 320 320" aria-hidden="true">
      <circle cx="74" cy="160" r="30" />
      <circle cx="160" cy="160" r="30" />
      <circle cx="246" cy="160" r="30" />
      <path d="M104 160h26M190 160h26" />
    </svg>
  );
}

function SlideContent({
  slide,
  index,
  isActive,
}: {
  slide: Slide;
  index: number;
  isActive: boolean;
}) {
  const hasImage = Boolean(slide.image && slide.layout !== 'moviepalette');
  const numberedKicker = slide.kicker?.match(/^\d+ · /)
    ? `${pad(index)} · ${slide.kicker.replace(/^\d+ · /, '')}`
    : slide.kicker;

  return (
    <article
      id={`slide-${index + 1}`}
      data-index={index}
      className={`slide tone-${slide.tone ?? 'paper'} layout-${slide.layout ?? 'statement'}${isActive ? ' is-active' : ''}`}
    >
      {hasImage && (
        <div className="slide-image" aria-hidden="true">
          <img src={assetUrl(slide.image)} alt="" />
        </div>
      )}
      <div className="grain" aria-hidden="true" />
      <div className="scan-line" aria-hidden="true" />
      <VisualMark chapter={slide.chapter} />
      <div className="frame-line frame-line-top" />
      <div className="frame-line frame-line-left" />

      <header className="slide-meta">
        <span className="chapter-logo"><i />{chapterCode(slide.chapter)}</span>
        <span>SC/DW — 01</span>
      </header>

      <main className="slide-main">
        <p className="kicker">{numberedKicker}</p>
        <h2>
          {slide.title === '•••'
            ? slide.title.split('').map((dot, dotIndex) => (
                <span className="typing-dot" key={dotIndex}>{dot}</span>
              ))
            : slide.title}
        </h2>
        {slide.body && <p className="body-copy">{slide.body}</p>}

        {slide.layout === 'moviepalette' && slide.image && (
          <figure className="movie-frame">
            <img src={assetUrl(slide.image)} alt="" />
            <figcaption>Frame reference / tonal extraction</figcaption>
          </figure>
        )}

        {slide.images && (
          <div className="reference-board">
            {slide.images.map((image, imageIndex) => (
              <figure key={image.src} style={{ transitionDelay: `${180 + imageIndex * 90}ms` }}>
                <div className="reference-image">
                  <img src={assetUrl(image.src)} alt={image.label} />
                  <span>{String(imageIndex + 1).padStart(2, '0')}</span>
                </div>
                <figcaption>
                  <strong>{image.label}</strong>
                  <small>{image.credit}</small>
                </figcaption>
              </figure>
            ))}
          </div>
        )}

        {slide.items && (
          <div className={`items items-${slide.layout} count-${slide.items.length}`}>
            {slide.items.map((item, itemIndex) => (
              <div
                className="item"
                key={`${item.label}-${itemIndex}`}
                style={{ transitionDelay: `${170 + itemIndex * 75}ms` }}
              >
                {(slide.layout === 'palette' || slide.layout === 'moviepalette') && item.value && (
                  <span className="color-chip" style={{ backgroundColor: item.value }} />
                )}
                <span className="item-label">{item.label}</span>
                {item.value && <strong>{item.value}</strong>}
                {item.detail && <p>{item.detail}</p>}
              </div>
            ))}
          </div>
        )}

        {slide.note && <p className="slide-note">{slide.note}</p>}
      </main>

      <footer className="slide-footer">
        <span>{pad(index)}</span>
        <span className="footer-rule" />
        <span>{pad(slides.length)}</span>
      </footer>
    </article>
  );
}

export default function App() {
  const [active, setActive] = useState(0);
  const [overviewOpen, setOverviewOpen] = useState(false);
  const deckRef = useRef<HTMLDivElement>(null);

  const chapters = useMemo(
    () =>
      slides.reduce<{ name: string; index: number }[]>((acc, slide, index) => {
        if (!acc.some((chapter) => chapter.name === slide.chapter)) {
          acc.push({ name: slide.chapter, index });
        }
        return acc;
      }, []),
    [],
  );

  const goTo = (index: number) => {
    const safeIndex = Math.max(0, Math.min(slides.length - 1, index));
    document.getElementById(`slide-${safeIndex + 1}`)?.scrollIntoView({ behavior: 'smooth' });
    setOverviewOpen(false);
  };

  useEffect(() => {
    const fitSlides = () => {
      document.querySelectorAll<HTMLElement>('.slide').forEach((slide) => {
        const main = slide.querySelector<HTMLElement>('.slide-main');
        if (!main) return;

        main.style.setProperty('--fit-scale', '1');
        const slideStyle = window.getComputedStyle(slide);
        const availableHeight = slide.clientHeight
          - parseFloat(slideStyle.paddingTop)
          - parseFloat(slideStyle.paddingBottom);
        const availableWidth = slide.clientWidth
          - parseFloat(slideStyle.paddingLeft)
          - parseFloat(slideStyle.paddingRight);
        const scale = Math.min(
          1,
          availableHeight / Math.max(main.scrollHeight, 1),
          availableWidth / Math.max(main.scrollWidth, 1),
        );

        main.style.setProperty('--fit-scale', String(scale));
      });
    };

    fitSlides();
    window.addEventListener('resize', fitSlides);
    void document.fonts.ready.then(fitSlides);
    return () => window.removeEventListener('resize', fitSlides);
  }, []);

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('.slide'));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(Number((visible.target as HTMLElement).dataset.index));
      },
      { threshold: [0.45, 0.7] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOverviewOpen(false);
      if (event.key === 'ArrowDown' || event.key === 'ArrowRight' || event.key === ' ') {
        event.preventDefault();
        goTo(active + 1);
      }
      if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
        event.preventDefault();
        goTo(active - 1);
      }
      if (event.key.toLowerCase() === 'o') setOverviewOpen((value) => !value);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [active]);

  return (
    <div className="app-shell">
      <nav className="deck-nav" aria-label="Presentation controls">
        <button className="wordmark" onClick={() => goTo(0)} aria-label="Go to first slide">
          SC<span>/</span>DW
        </button>
        <div className="chapter-nav">
          {chapters.map((chapter) => (
            <button
              key={chapter.name}
              className={slides[active].chapter === chapter.name ? 'is-active' : ''}
              onClick={() => goTo(chapter.index)}
            >
              {chapter.name}
            </button>
          ))}
        </div>
        <button className="index-button" onClick={() => setOverviewOpen(true)}>
          Index <span>{pad(active)}/{slides.length}</span>
        </button>
      </nav>

      <div className="progress-track" aria-hidden="true">
        <span style={{ transform: `scaleX(${(active + 1) / slides.length})` }} />
      </div>

      <div className="deck" ref={deckRef}>
        {slides.map((slide, index) => (
          <SlideContent
            slide={slide}
            index={index}
            isActive={active === index}
            key={`${slide.title}-${index}`}
          />
        ))}
      </div>

      <div className="deck-controls">
        <button onClick={() => goTo(active - 1)} disabled={active === 0} aria-label="Previous slide">
          ←
        </button>
        <span>{pad(active)} / {slides.length}</span>
        <button
          onClick={() => goTo(active + 1)}
          disabled={active === slides.length - 1}
          aria-label="Next slide"
        >
          →
        </button>
      </div>

      {overviewOpen && (
        <div className="overview" role="dialog" aria-modal="true" aria-label="Slide index">
          <div className="overview-head">
            <div>
              <p>Same City, Different Worlds</p>
              <h2>Slide index</h2>
            </div>
            <button onClick={() => setOverviewOpen(false)} aria-label="Close index">
              Close
            </button>
          </div>
          <div className="overview-grid">
            {slides.map((slide, index) => (
              <button
                key={`${slide.title}-overview`}
                className={active === index ? 'is-active' : ''}
                onClick={() => goTo(index)}
              >
                <span>{pad(index)}</span>
                <strong>{slide.title.replaceAll('\n', ' ')}</strong>
                <small>{slide.chapter}</small>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
