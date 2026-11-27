import { Box, cn, cx, cw, dl, STRAND_COLOR } from '../canvas';
import { Icon, type IconName } from '../icons';
import { Counter, Kicker, Lines } from '../ui';
import { BUDGET, DarknessChart, Donut, Gantt, Network, PERMISSIONS, RISKS, RiskMatrix, SETUPS } from '../diagrams/charts';

type P = { a: boolean };

export function ProductionDivider() {
  const chips = ['No paid extras', 'No unseen voices', 'No licensed music', 'Parked van scenes', 'Written permission first'];
  return (
    <>
      <Box x={72} y={92} className="numeral rv-f" style={dl(150)}>
        03
      </Box>
      <Box x={80} y={430} w={cw(9)} className="h-xl">
        <Lines text="Production" d={250} />
      </Box>
      <Box x={84} y={590} w={cw(7)} className="lead rv" style={dl(500)}>
        Three performers. Three crew. One van. Four nights. Every named location is a scout target until it is signed.
      </Box>
      <Box x={84} y={720} className="chips rv-f" style={dl(800)}>
        {chips.map((c) => (
          <span key={c} className="chip mono">
            {c}
          </span>
        ))}
      </Box>
    </>
  );
}

const ROLES: { icon: IconName; role: string; does: string }[] = [
  { icon: 'script', role: 'Director / script supervisor', does: 'Performance, continuity, coverage, timing, consent check-ins.' },
  { icon: 'camera', role: 'Camera / lighting', does: 'Exposure, focus, frame guides, tripod, practical LEDs, lens and card management.' },
  { icon: 'mic', role: 'Sound / production coordinator', does: 'Lav and boom, room tone, releases, location contacts, call sheets, safety spotter.' },
];

const ROTATION = [
  { day: 'Day 01', on: 'Alena', cam: 'TJ', snd: 'Sudharshan', color: STRAND_COLOR.alena },
  { day: 'Day 02', on: 'TJ', cam: 'Sudharshan', snd: 'Alena', color: STRAND_COLOR.tj },
  { day: 'Day 03', on: 'Sudharshan', cam: 'Alena', snd: 'TJ', color: STRAND_COLOR.sudharshan },
  { day: 'Day 04', on: 'Sudharshan', cam: 'Alena', snd: 'TJ', color: STRAND_COLOR.sudharshan },
];

export function Unit() {
  return (
    <>
      <Kicker style={{ left: 80, top: 104, position: 'absolute' }}>Production · The unit</Kicker>
      <Box x={80} y={138} w={cw(7)} className="h-m">
        <Lines text={'Six people.\nRoles that rotate.'} d={150} />
      </Box>
      {ROLES.map((r, i) => (
        <Box key={r.role} x={80} y={360 + i * 140} w={cw(6)} h={120} className="role rv" style={dl(400 + i * 120)}>
          <Icon name={r.icon} size={28} />
          <div>
            <b>{r.role}</b>
            <p>{r.does}</p>
          </div>
        </Box>
      ))}
      <Box x={cx(7)} y={150} w={cw(5)} className="mono dim2 rv-f" style={dl(500)}>
        If the cast doubles as crew
      </Box>
      <Box x={cx(7)} y={180} w={cw(5)} className="rotation">
        <div className="rot-row is-head mono rv-f" style={dl(550)}>
          <span>Night</span>
          <span>On camera</span>
          <span>Operates camera</span>
          <span>Records sound</span>
        </div>
        {ROTATION.map((r, i) => (
          <div key={r.day} className="rot-row rv" style={dl(620 + i * 90)}>
            <span className="mono">{r.day}</span>
            <span style={{ color: r.color }}>● {r.on}</span>
            <span>{r.cam}</span>
            <span>{r.snd}</span>
          </div>
        ))}
      </Box>
      <Box x={cx(7)} y={520} w={cw(5)} className="icon-rules">
        {(
          [
            ['van', 'The designated driver only drives. Camera fixed, monitored by a passenger.'],
            ['drive', 'Every card copied to two separate drives each night. Never formatted until both are verified.'],
            ['shield', 'The performer on camera stays focused on performance and never crews their own scene.'],
          ] as [IconName, string][]
        ).map(([icon, t], i) => (
          <div key={t} className="icon-rule rv" style={dl(1000 + i * 100)}>
            <Icon name={icon} size={22} />
            <p>{t}</p>
          </div>
        ))}
      </Box>
    </>
  );
}

export function CameraKit() {
  const lenses = [24, 28, 35, 50, 85];
  const guides = [
    { r: 2.39, c: STRAND_COLOR.city, l: '2.39' },
    { r: 1.85, c: STRAND_COLOR.tj, l: '1.85' },
    { r: 4 / 3, c: STRAND_COLOR.alena, l: '4:3' },
    { r: 1, c: STRAND_COLOR.sudharshan, l: '1:1' },
  ];
  const gw = 400;
  const gh = 225;
  return (
    <>
      <Kicker style={{ left: 80, top: 104, position: 'absolute' }}>Production · Camera and lens</Kicker>
      <Box x={80} y={138} w={cw(7)} className="h-m">
        <Lines text={'One camera.\nFour frames.'} d={150} />
      </Box>
      {[
        {
          x: 80,
          mark: 'SONY',
          model: 'FX3',
          tag: 'Option A · recommended for nights',
          specs: ['Full-frame sensor', 'Dual base ISO 800 / 12,800', '4K up to 120p · 10-bit 4:2:2', 'Small enough for public pavements'],
        },
        {
          x: cx(4),
          mark: 'BLACKMAGIC',
          model: 'POCKET 6K',
          tag: 'Option B · more grading latitude',
          specs: ['Super 35 sensor', 'Dual native ISO 400 / 3,200', 'Blackmagic RAW', 'Needs more light at night'],
        },
      ].map((c, i) => (
        <Box key={c.mark} x={c.x} y={340} w={cw(4)} h={330} className={cn('kit-card rv', i === 0 && 'is-pick')} style={dl(350 + i * 140)}>
          <span className="mono kit-tag">{c.tag}</span>
          <div className="wordmark">
            {c.mark}
            <b>{c.model}</b>
          </div>
          {c.specs.map((s) => (
            <p key={s}>
              <Icon name="check" size={16} /> {s}
            </p>
          ))}
        </Box>
      ))}
      <Box x={80} y={700} w={cw(8)} className="support">
        {(
          [
            ['tripod', 'Fluid-head tripod'],
            ['camera', 'Monopod and shoulder rig'],
            ['frame', 'Compact slider, where safe'],
            ['van', 'Rated mount + tether, parked only'],
          ] as [IconName, string][]
        ).map(([icon, t], i) => (
          <span key={t} className="rv" style={dl(700 + i * 80)}>
            <Icon name={icon} size={20} />
            {t}
          </span>
        ))}
      </Box>
      <Box x={cx(8)} y={150} w={cw(4)} className="mono dim2 rv-f" style={dl(400)}>
        Prime set · fast, T1.5–T2
      </Box>
      <Box x={cx(8)} y={178} w={cw(4)} h={120} className="lens-set">
        {lenses.map((f, i) => (
          <span key={f} className="lens-disc pop" style={dl(450 + i * 80, { width: 44 + f * 0.36, height: 44 + f * 0.36 })}>
            <b>{f}</b>
          </span>
        ))}
      </Box>
      <Box x={cx(8)} y={330} w={cw(4)} className="mono dim2 rv-f" style={dl(600)}>
        Frame guides loaded on the monitor
      </Box>
      <Box x={cx(8)} y={358} w={gw} h={gh} className="guides rv-f" style={dl(650)}>
        <svg width={gw} height={gh} viewBox={`0 0 ${gw} ${gh}`} aria-hidden="true">
          <rect x="0.5" y="0.5" width={gw - 1} height={gh - 1} className="guides-outer" />
          {guides.map((g, i) => {
            const w = g.r > gw / gh ? gw : gh * g.r;
            const h = g.r > gw / gh ? gw / g.r : gh;
            return (
              <g key={g.l} style={{ color: g.c }}>
                <rect className="dr" pathLength={1} x={(gw - w) / 2} y={(gh - h) / 2} width={w} height={h} style={dl(800 + i * 120)} />
                <text x={(gw - w) / 2 + 6} y={(gh - h) / 2 + 16}>
                  {g.l}
                </text>
              </g>
            );
          })}
        </svg>
      </Box>
      <Box x={cx(8)} y={612} w={cw(4)} className="data-math">
        {[
          ['≈ 1.8 GB / min', 'XAVC S-I 4K 24p at 240 Mb/s'],
          ['≈ 540 GB', 'per copy at a 10:1 shooting ratio'],
          ['2 × 2 TB', 'two verified copies, every night'],
        ].map(([a, b], i) => (
          <div key={a} className="rv" style={dl(900 + i * 90)}>
            <b>{a}</b>
            <span className="mono">{b}</span>
          </div>
        ))}
      </Box>
    </>
  );
}

export function SoundLightKit() {
  const sound: [string, string, string][] = [
    ['ZOOM', 'F6', 'Six-input field recorder in 32-bit float, so a sudden bus or shout can’t clip the take.'],
    ['SENNHEISER', 'MKH 416', 'Short shotgun on a boom: the standard for exterior dialogue.'],
    ['RØDE', 'WIRELESS PRO', 'Lavalier kits with on-board 32-bit float backup recording.'],
    ['RYCOTE', 'BLIMP + FUR', 'Wind protection for docks, bridges and towpaths.'],
  ];
  const light: [string, string, string][] = [
    ['AMARAN', '200x S', 'Bi-colour 2700–6500K. Soft key or fill through diffusion.'],
    ['NANLITE', 'PAVOTUBE II 6C', 'RGBWW tubes that fake sodium, fluorescent green and deep red practicals.'],
    ['GELS', 'CTO · PLUS GREEN · RED', 'The strand colour lives in gels, not the grade.'],
    ['PRACTICALS', '2200K · 2700K', 'Bulbs that sit in frame and motivate every set-up.'],
  ];
  const col = (x: number, title: string, icon: IconName, items: [string, string, string][], d: number) => (
    <Box x={x} y={330} w={cw(6)} className="kit-list">
      <div className="kit-head mono rv-f" style={dl(d)}>
        <Icon name={icon} size={18} /> {title}
      </div>
      {items.map(([brand, model, use], i) => (
        <div key={brand} className="kit-item rv" style={dl(d + 80 + i * 90)}>
          <div className="kit-brand">
            {brand}
            <b>{model}</b>
          </div>
          <p>{use}</p>
        </div>
      ))}
    </Box>
  );
  return (
    <>
      <Kicker style={{ left: 80, top: 104, position: 'absolute' }}>Production · Sound and light</Kicker>
      <Box x={80} y={138} w={cw(9)} className="h-m">
        <Lines text={'Record the city.\nLight the world.'} d={150} />
      </Box>
      {col(80, 'Sound', 'mic', sound, 350)}
      {col(cx(6), 'Light', 'light', light, 450)}
      <Box x={80} y={790} w={1440} className="mono dim2 rv-f" style={dl(1100)}>
        Clean effects to record at every location: keys, phone buzz, rain, bus brakes, dryer, door bell, footsteps. Log aircraft, sirens and clipping.
      </Box>
    </>
  );
}

export function NightWindow({ a }: P) {
  const findings: [IconName, string, string][] = [
    ['sunset', 'Shoot October–November', 'Dark by 16:15–18:10, with 13 to 15 hours of night. More night per shift and calmer overtime.'],
    ['rain', 'Don’t wait for rain', 'Wet the pavements down, with permission. Real rain is a safety and sound problem.'],
    ['light', 'Build the amber', 'Sodium is vanishing from London streets, which are mostly white LED now. The warmth comes from practicals.'],
    ['clock', 'Clocks go back', 'On the last Sunday of October, sunset jumps an hour earlier overnight.'],
  ];
  return (
    <>
      <Kicker style={{ left: 80, top: 104, position: 'absolute' }}>Production · When to shoot</Kicker>
      <Box x={80} y={138} w={cw(4)} className="h-m">
        <Lines text={'Shoot the\nlong nights.'} d={150} />
      </Box>
      <Box x={80} y={350} w={cw(4)} className="findings">
        {findings.map(([icon, h, p], i) => (
          <div key={h} className="finding rv" style={dl(400 + i * 100)}>
            <Icon name={icon} size={22} />
            <div>
              <b>{h}</b>
              <p>{p}</p>
            </div>
          </div>
        ))}
      </Box>
      <Box x={cx(4) + 40} y={130} w={940} h={396}>
        <DarknessChart width={940} />
      </Box>
      <Box x={cx(4) + 40} y={124} className="mono dim rv-f" style={dl(300)}>
        Hours of darkness, London, mid-month
      </Box>
      <Box x={cx(4) + 40} y={590} w={940} className="callouts">
        <div className="rv" style={dl(900)}>
          <b>16:35</b>
          <span className="mono">Sunset, 1 November</span>
        </div>
        <div className="rv" style={dl(1000)}>
          <b>
            ~<Counter to={35} active={a} d={1000} /> min
          </b>
          <span className="mono">Blue hour (civil twilight)</span>
        </div>
        <div className="rv" style={dl(1100)}>
          <b>13–15 h</b>
          <span className="mono">Darkness, October–November</span>
        </div>
      </Box>
      <Box x={cx(4) + 40} y={780} w={940} className="mono dim rv-f" style={dl(1200)}>
        Approximate values. Verify exact sunset, civil twilight and tide tables for the chosen dates.
      </Box>
    </>
  );
}

export function Schedule() {
  const legend = [
    ['Prep', '#8C8A84'],
    ['City', STRAND_COLOR.city],
    ['I · Alena', STRAND_COLOR.alena],
    ['II · TJ', STRAND_COLOR.tj],
    ['III · Sudharshan', STRAND_COLOR.sudharshan],
    ['Wrap / audio', '#B9B6AE'],
  ];
  return (
    <>
      <Kicker style={{ left: 80, top: 104, position: 'absolute' }}>Production · Schedule</Kicker>
      <Box x={80} y={138} w={cw(7)} className="h-m">
        <Lines text={'Four nights,\nby geography.'} d={150} />
      </Box>
      <Box x={cx(8)} y={150} w={cw(4)} className="body dim2 rv" style={dl(400)}>
        Example window: early November. Relative blocks, locked to real sunset, access and tide times. Keep a rain date. The launderette is booked once and serves the prologue and
        two strands.
      </Box>
      <Box x={80} y={340} w={1440} h={450}>
        <Gantt width={1440} />
      </Box>
      <Box x={80} y={806} w={1440} className="legend-chips rv-f" style={dl(1200)}>
        {legend.map(([l, c]) => (
          <span key={l} className="mono">
            <i style={{ background: c }} />
            {l}
          </span>
        ))}
      </Box>
    </>
  );
}

export function Permissions() {
  const scout = [
    'Owner or authority contact, and permission status',
    'Address, access times, load-in, parking, van limits',
    'Toilets, shelter, power, transport, emergency access',
    'Ambient sound at the hour you will film',
    'Public access and privacy risks; release plan',
    'Weather cover and an indoor fallback',
    'Written permission, fee and insurance, before the call sheet',
  ];
  const k = 0.952;
  const nx = cx(4) + 20;
  const ny = 222;
  return (
    <>
      <Kicker style={{ left: 80, top: 104, position: 'absolute' }}>Production · Permissions</Kicker>
      <Box x={80} y={138} w={cw(4)} className="h-m">
        <Lines text={'Who has\nto say yes.'} d={150} />
      </Box>
      <Box x={80} y={350} w={cw(4)} className="checklist">
        <div className="mono dim2 rv-f" style={dl(400)}>
          Every scout must record
        </div>
        {scout.map((t, i) => (
          <div key={t} className="check rv" style={dl(450 + i * 70)}>
            <span className="mono">{String(i + 1).padStart(2, '0')}</span>
            {t}
          </div>
        ))}
      </Box>
      <Box x={nx} y={ny} w={952} h={571}>
        <Network width={952} />
      </Box>
      <Box x={nx + 500 * k - 80} y={ny + 300 * k - 26} w={160} className="net-hub-label rv-f" style={dl(500)}>
        <b>Production</b>
        <span className="mono">permission log</span>
      </Box>
      {PERMISSIONS.map((p, i) => {
        const px = nx + p.x * k;
        const py = ny + p.y * k;
        const right = p.x > 500;
        const w = 230;
        return (
          <Box key={p.who} x={right ? px + 18 : px - 18 - w} y={py - 22} w={w} className={cn('net-label rv', right ? 'is-right' : 'is-left')} style={dl(800 + i * 90)}>
            <b>{p.who}</b>
            <span>{p.what}</span>
          </Box>
        );
      })}
    </>
  );
}

export function Risk() {
  return (
    <>
      <Kicker style={{ left: 80, top: 104, position: 'absolute' }}>Production · Risk</Kicker>
      <Box x={80} y={138} w={cw(9)} className="h-m">
        <Lines text={'No image is worth\nan unsafe method.'} d={150} />
      </Box>
      <Box x={80} y={330} w={490} h={480}>
        <RiskMatrix size={420} />
      </Box>
      <Box x={cx(5)} y={326} w={cw(7)} className="risk-list">
        <div className="risk-key mono rv-f" style={dl(400)}>
          <span>
            <i className="is-from" /> before controls
          </span>
          <span>
            <i className="is-to" /> after controls
          </span>
        </div>
        {RISKS.map((r, i) => (
          <div key={r.n} className="risk-row rv" style={dl(500 + i * 80)}>
            <span className="risk-badge">{r.n}</span>
            <b>{r.name}</b>
            <p>{r.control}</p>
          </div>
        ))}
      </Box>
    </>
  );
}

export function Resources() {
  return (
    <>
      <Kicker style={{ left: 80, top: 104, position: 'absolute' }}>Production · Coverage and resources</Kicker>
      <Box x={80} y={138} w={cw(7)} className="h-m">
        <Lines text={'Where the time\nand money go.'} d={150} />
      </Box>
      <Box x={80} y={350} w={cw(6)} className="setups">
        {SETUPS.map((s, i) => (
          <div key={s.label} className="setup-row rv" style={dl(350 + i * 110)}>
            <span className="mono">{s.label}</span>
            <b style={{ color: s.color }}>{String(s.n).padStart(2, '0')}</b>
            <span className="setup-frames">
              {Array.from({ length: s.n }, (_, j) => (
                <i key={j} className="pop" style={dl(450 + i * 110 + j * 35, { borderColor: s.color })} />
              ))}
            </span>
          </div>
        ))}
        <div className="setup-total rv" style={dl(1000)}>
          <b>37</b> set-ups over four nights, about nine a night, before pickups.
        </div>
      </Box>
      <Box x={cx(7)} y={300} w={360} h={360} className="donut-wrap">
        <Donut size={360} />
        <div className="donut-center">
          <b>100%</b>
          <span className="mono">working allocation</span>
        </div>
      </Box>
      <Box x={cx(7) + 390} y={320} w={cw(5) - 390} className="donut-legend">
        {BUDGET.map((b, i) => (
          <div key={b.label} className="rv" style={dl(500 + i * 100)}>
            <i style={{ background: b.color }} />
            <b>{b.pct}%</b>
            <span>{b.label}</span>
          </div>
        ))}
      </Box>
      <Box x={cx(7)} y={700} w={cw(5)} className="body dim2 rv" style={dl(1200)}>
        A working model, not a quote. Protect access, sound and welfare before expanding camera or grip. Convert to cash only after quotes and insurance terms are confirmed.
      </Box>
    </>
  );
}
