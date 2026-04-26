export const copy = {
  hero: {
    eyebrow: 'EA888.3 / TCR',
    h1: 'Built to redline.\nEngineered to outlast it.',
    sub:
      'A 2.0L of contained violence — 350 hp of forged, balanced, port-and-direct-injected intent. The silhouette of a championship engine.',
    scrollHint: 'Scroll to disassemble',
  },
  manifesto: {
    eyebrow: 'ENGINEERING DOGMA',
    h2: 'Every gram has a job.\nEvery job has a tolerance.',
    body:
      "We didn't redesign the EA888.3. We refused to compromise it. The TCR-spec rebuild is the same architecture Volkswagen Motorsport entrusts to a season of door-to-door racing — forged internals, billet oil pump, sodium-filled exhaust valves, and an IS38-derived turbo mapped for sustained 7,200 rpm punishment.",
    pull: 'Reliability is a horsepower number. We just publish ours.',
  },
  exploded: {
    eyebrow: 'ANATOMY',
    h2: 'Twenty-two parts.\nOne contract.',
    sub: 'Scroll the engine apart. Each component is a decision we re-made.',
  },
  combustion: {
    eyebrow: 'COMBUSTION LOOP',
    h2: 'Four strokes.\n117 times a second at redline.',
    steps: [
      { name: 'INTAKE', body: 'Atomized fuel meets boosted air. Tumble flap closes; charge enters with rotational velocity.' },
      { name: 'COMPRESSION', body: '18:1 dynamic ratio under boost. Knock sensors poll at 33 kHz.' },
      { name: 'POWER', body: 'Spark at 22° BTDC. Peak cylinder pressure: 145 bar.' },
      { name: 'EXHAUST', body: 'Sodium valve dissipates 880°C through the head.' },
    ],
  },
  dyno: {
    eyebrow: 'DYNO',
    h2: '350 hp. 310 lb-ft.\nFlat from 2,800.',
    body: 'Boost target 1.5 bar held to redline. The torque plateau is the result, not the brag.',
    tiles: [
      { label: '0–60', value: '3.4', unit: 's', note: 'in TCR chassis' },
      { label: 'Redline', value: '7,200', unit: 'rpm', note: '' },
      { label: 'Boost peak', value: '22', unit: 'psi', note: '' },
      { label: 'Service', value: '6,000', unit: 'km', note: '/ race weekend' },
    ],
  },
  materials: {
    eyebrow: 'METALLURGY',
    h2: 'The metals decide the limit.\nWe chose them first.',
    cards: [
      { name: '4340 H-beam rods', body: 'Vacuum-degassed, shot-peened. Fatigue life >10⁷ cycles at TCR loads.' },
      { name: '2618 forged pistons', body: 'Higher silicon than 4032. Accepts thermal abuse; tolerates clatter.' },
      { name: 'Sodium-filled valves', body: 'Liquid metal core wicks 80°C off the valve face per cycle.' },
    ],
  },
  configurator: {
    eyebrow: 'BUILD',
    h2: 'Choose your envelope.',
    trims: [
      {
        id: 'street', name: 'STREET', hp: 280, torque: 280, redline: 6800, boost: 14,
        blurb: 'IS20 turbo, pump 98. Daily-driveable. Pulls in Texas summer.',
      },
      {
        id: 'stage2', name: 'STAGE 2', hp: 380, torque: 350, redline: 7000, boost: 22,
        blurb: 'IS38, E40 blend. Front-mount, downpipe, methanol injection.',
      },
      {
        id: 'tcr', name: 'TCR', hp: 480, torque: 410, redline: 7200, boost: 28,
        blurb: 'Race-legal seal. Dry-sump. Telemetry harness. 480 hp open class.',
      },
    ],
  },
  pedigree: {
    eyebrow: 'SINCE 2014',
    h2: 'A decade of homologation,\ntelemetry, and revision.',
    body:
      'Born from the MQB platform, hardened by Nürburgring 24, refined by twelve TCR seasons. Every revision in this engine is a lap recorded.',
    timeline: [
      { year: '2014', tag: 'Gen3 launch', note: 'EA888.3 introduced. Switchable port + DI.' },
      { year: '2017', tag: 'TCR homologation', note: 'Touring Car spec sealed for global TCR series.' },
      { year: '2019', tag: 'N24 finish', note: 'Class win at Nürburgring 24h, customer team.' },
      { year: '2020', tag: 'Evo block', note: 'Cylinder coating change; oil control improved.' },
      { year: '2022', tag: 'Telemetry rev', note: 'CAN stream upgraded; dual knock channels.' },
      { year: '2024', tag: 'Current spec', note: 'Billet oil pump standard. 7,200 rpm certified.' },
    ],
  },
  specs: {
    eyebrow: 'DATA VAULT',
    h2: 'Specifications.',
    rows: [
      ['Displacement', '1,984 cc'],
      ['Bore × Stroke', '82.5 × 92.8 mm'],
      ['Compression', '9.6 : 1'],
      ['Block', 'Cast iron, open-deck, ARP-studded'],
      ['Head', 'Aluminum, CNC-ported, dual VVT'],
      ['Fuel', 'DI + port, 200 bar HPFP'],
      ['Turbo', 'IS38-spec, billet compressor'],
      ['Cooling', 'Bar-and-plate IC, dual-pass radiator'],
      ['Mass', '148 kg dressed'],
      ['Service', '6,000 km / 1 race weekend'],
    ],
  },
  closing: {
    h1: 'Order a longblock.\nOr a campaign.',
    sub: 'Each unit is hand-assembled, dyno-sealed, and documented.',
    cta1: 'Configure a Build',
    cta2: 'Talk to Engineering',
    footer: 'Forged in Wolfsburg. Finished by hand.',
  },
};
