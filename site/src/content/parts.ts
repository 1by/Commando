export type Part = {
  id: string;
  index: string;
  name: string;
  headline: string;
  body: string;
  specs: { label: string; value: string }[];
  // procedural placement in the engine model (relative meters from origin)
  pos: [number, number, number];
  // exploded offset direction (unit-ish)
  explode: [number, number, number];
  // procedural geometry hint (label only — meshes are built in EngineModel)
  shape:
    | 'crank'
    | 'rod'
    | 'piston'
    | 'stud'
    | 'head'
    | 'valve'
    | 'cam'
    | 'oilpump'
    | 'turbo'
    | 'manifold'
    | 'intercooler'
    | 'intake'
    | 'rail'
    | 'ecu'
    | 'coil'
    | 'sump'
    | 'flywheel'
    | 'chain'
    | 'pulley'
    | 'sensor'
    | 'nozzle'
    | 'wideband';
};

export const parts: Part[] = [
  {
    id: 'crank', index: '01 / 22', name: 'Forged TCR Crankshaft',
    headline: '4340 forged, nitrided, knife-edged.',
    body: 'Counterweights re-profiled for windage. Dynamic balance to ±0.5g·cm. Survives sustained 7,200 rpm without fatigue cracking the fillets.',
    specs: [{ label: 'STROKE', value: '92.8 mm' }, { label: 'WEIGHT', value: '13.2 kg' }, { label: 'BAL.', value: '±0.5 g·cm' }],
    pos: [0, -0.4, 0], explode: [0, -1.6, 0], shape: 'crank',
  },
  {
    id: 'rods', index: '02 / 22', name: 'Billet H-Beam Rods',
    headline: '4340, ARP 2000 hardware.',
    body: 'Vacuum-degassed, shot-peened. Fatigue life >10⁷ cycles at TCR loads. Side clearance 0.020 in.',
    specs: [{ label: 'BORE', value: '20.0 mm' }, { label: 'LEN.', value: '144.0 mm' }, { label: 'BOLTS', value: 'ARP 2000' }],
    pos: [0, -0.1, 0], explode: [-1.4, -0.6, 0.4], shape: 'rod',
  },
  {
    id: 'pistons', index: '03 / 22', name: 'JE Forged Pistons',
    headline: '9.6:1, fully floating, anodized crown.',
    body: 'Forged 2618 alloy. Lateral gas ports vent combustion pressure beneath the top ring. Survives 2.4 bar of boost without creasing a ring land.',
    specs: [{ label: 'BORE', value: '82.5 mm' }, { label: 'WEIGHT', value: '312 g' }, { label: 'EGT', value: '950°C' }],
    pos: [0, 0.15, 0], explode: [0, 1.6, 0], shape: 'piston',
  },
  {
    id: 'studs', index: '04 / 22', name: 'ARP Head Studs',
    headline: '220,000 psi tensile.',
    body: 'Stretch-torqued to 80 ft-lb. Holds the head against 145 bar of cylinder pressure without lifting.',
    specs: [{ label: 'TENSILE', value: '220 ksi' }, { label: 'TORQUE', value: '80 ft-lb' }, { label: 'COUNT', value: '10' }],
    pos: [0, 0.55, 0], explode: [1.6, 0.6, -0.4], shape: 'stud',
  },
  {
    id: 'head', index: '05 / 22', name: 'CNC-Ported Cylinder Head',
    headline: 'Hand-blended runners. Bowl-radiused.',
    body: 'Aluminum, dual VVT. Flow-bench verified at 28in/H₂O. +14% intake CFM at 0.500" lift.',
    specs: [{ label: 'CFM', value: '+14%' }, { label: 'LIFT', value: '11.2 mm' }, { label: 'SEATS', value: 'Beryllium-Cu' }],
    pos: [0, 0.85, 0], explode: [0, 2.4, 0], shape: 'head',
  },
  {
    id: 'valves', index: '06 / 22', name: 'Sodium-Filled Exhaust Valves',
    headline: 'Liquid metal core. 80°C cooler face.',
    body: 'Stem cavity wicks heat from the valve face during exhaust events. Stops valve-edge erosion at high-EGT race duty.',
    specs: [{ label: 'STEM', value: '6.0 mm' }, { label: 'HEAD', value: '28.0 mm' }, { label: 'CORE', value: 'Na' }],
    pos: [0, 1.0, 0], explode: [0.6, 1.8, 0.6], shape: 'valve',
  },
  {
    id: 'cams', index: '07 / 22', name: 'Dual VVT Cam Actuators',
    headline: '60° intake authority. 30° exhaust.',
    body: 'Hydraulic vane phasers, custom solenoid mapping. Allows aggressive overlap at WOT, civil idle in pit lane.',
    specs: [{ label: 'INT.', value: '60°' }, { label: 'EXH.', value: '30°' }, { label: 'OIL P.', value: '6 bar' }],
    pos: [0, 1.15, 0], explode: [-0.6, 1.8, -0.6], shape: 'cam',
  },
  {
    id: 'oilpump', index: '08 / 22', name: 'Billet Oil Pump',
    headline: 'Variable-displacement. Track-mapped.',
    body: 'Replaces the OE plastic carrier with billet aluminum. Sustained 6 bar at 7,000 rpm in oil temps to 140°C.',
    specs: [{ label: 'PRES.', value: '6.0 bar' }, { label: 'BODY', value: '6061-T6' }, { label: 'GEAR', value: 'Hardened' }],
    pos: [0.4, -0.6, 0], explode: [2.0, -1.2, 0], shape: 'oilpump',
  },
  {
    id: 'turbo', index: '09 / 22', name: 'IS38-Spec Turbocharger',
    headline: 'Billet compressor. 22 psi sustained.',
    body: 'Race-mapped journal-bearing core. Spool below 2,800 rpm, on-target boost held flat to 7,200.',
    specs: [{ label: 'WHEEL', value: 'Billet 7+7' }, { label: 'A/R', value: '0.66' }, { label: 'PEAK', value: '22 psi' }],
    pos: [-1.0, 0.4, 0.0], explode: [-2.4, 1.2, 0.0], shape: 'turbo',
  },
  {
    id: 'manifold-ex', index: '10 / 22', name: 'Tubular Exhaust Manifold',
    headline: 'Equal-length, ceramic-coated.',
    body: 'Investment-cast 347 stainless. 4-into-1 collector tuned to 6,800 rpm peak.',
    specs: [{ label: 'MAT.', value: '347 SS' }, { label: 'COAT', value: 'Cer.' }, { label: 'TUNED', value: '6,800 rpm' }],
    pos: [-0.6, 0.7, 0.0], explode: [-1.6, 1.6, 0.0], shape: 'manifold',
  },
  {
    id: 'intercooler', index: '11 / 22', name: 'Bar-and-Plate Intercooler',
    headline: 'Front-mount. 0.6 psi loss.',
    body: 'Tig-welded aluminum core, 600×300×100 mm. Drops charge temp 60°C below ambient at WOT.',
    specs: [{ label: 'CORE', value: '600×300×100' }, { label: 'ΔP', value: '0.6 psi' }, { label: 'ΔT', value: '−60°C' }],
    pos: [0, -1.0, 1.0], explode: [0, -2.0, 2.4], shape: 'intercooler',
  },
  {
    id: 'intake', index: '12 / 22', name: 'Aluminum Intake Manifold',
    headline: 'Short-runner. Plenum-dampened.',
    body: 'Hand-welded 6061. Flange-matched to the head. Removes the OE plastic resonance at 5,400 rpm.',
    specs: [{ label: 'MAT.', value: '6061' }, { label: 'PLENUM', value: '2.4 L' }, { label: 'RUNNER', value: '180 mm' }],
    pos: [0.6, 1.0, 0.4], explode: [1.8, 1.8, 0.8], shape: 'intake',
  },
  {
    id: 'rails', index: '13 / 22', name: 'Port + DI Fuel Rails',
    headline: 'Dual-injection, 200 bar HPFP.',
    body: 'Port adds mass flow above 5,000 rpm. DI maintains atomization at part throttle. Best of both delivery modes.',
    specs: [{ label: 'DI', value: '200 bar' }, { label: 'PORT', value: '5 bar' }, { label: 'INJ.', value: '8x' }],
    pos: [0.6, 0.95, 0.0], explode: [1.6, 1.4, 0.0], shape: 'rail',
  },
  {
    id: 'ecu', index: '14 / 22', name: 'Bosch MED17 ECU',
    headline: 'Open-source mapped. 33 kHz knock poll.',
    body: 'Custom load tables for race fuel. Adaptive long-term trims locked. Telemetry stream over CAN.',
    specs: [{ label: 'KNOCK', value: '33 kHz' }, { label: 'LOAD', value: '256 cells' }, { label: 'CAN', value: '500 kbps' }],
    pos: [-1.0, -0.2, -0.4], explode: [-2.4, -0.8, -1.2], shape: 'ecu',
  },
  {
    id: 'coils', index: '15 / 22', name: 'Coil-on-Plug Pack',
    headline: 'Iridium-fine wire. 40 kV.',
    body: 'Direct-fire ignition, 40 kV available, 0.7 ms dwell. NGK racing tips, 0.022" gap.',
    specs: [{ label: 'kV', value: '40' }, { label: 'DWELL', value: '0.7 ms' }, { label: 'GAP', value: '0.022"' }],
    pos: [0, 1.25, 0], explode: [0, 2.6, -0.3], shape: 'coil',
  },
  {
    id: 'sump', index: '16 / 22', name: 'Dry-Sump Scavenge',
    headline: 'Three-stage, gerotor.',
    body: 'Pulls 50 kPa vacuum in the crankcase. Reclaims 8–12 hp at high rpm by cutting windage losses.',
    specs: [{ label: 'STAGES', value: '3' }, { label: 'VAC', value: '50 kPa' }, { label: 'GAIN', value: '+10 hp' }],
    pos: [0, -0.9, 0], explode: [0, -2.4, 0.4], shape: 'sump',
  },
  {
    id: 'flywheel', index: '17 / 22', name: 'Lightweight Flywheel',
    headline: '4.8 kg, 4140 chromoly.',
    body: 'Cuts rotational inertia 38% vs. OE dual-mass. Engine picks up rev under throttle — track gear changes get faster.',
    specs: [{ label: 'MASS', value: '4.8 kg' }, { label: 'MAT.', value: '4140' }, { label: 'INERT.', value: '−38%' }],
    pos: [0, -0.3, -0.7], explode: [0, -0.8, -2.0], shape: 'flywheel',
  },
  {
    id: 'chain', index: '18 / 22', name: 'Reinforced Timing Chain',
    headline: 'Updated tensioner. Steel guides.',
    body: 'The Gen3 chain stretch failure mode, eliminated. Race-spec hydraulic tensioner with anti-recoil pawl.',
    specs: [{ label: 'PITCH', value: '8 mm' }, { label: 'GUIDE', value: 'Steel' }, { label: 'TENSION', value: 'Anti-recoil' }],
    pos: [0.8, 0.3, 0], explode: [2.0, 0.8, 0], shape: 'chain',
  },
  {
    id: 'pulley', index: '19 / 22', name: 'Forged Crank Pulley',
    headline: 'Lightweight. Damper-tuned.',
    body: 'CNC-ed from billet. Built-in elastomer damper kills the 4th-order torsional at 5,800 rpm.',
    specs: [{ label: 'DIA.', value: '142 mm' }, { label: 'DAMP.', value: 'Elast.' }, { label: 'MASS', value: '1.6 kg' }],
    pos: [0, -0.3, 0.7], explode: [0, -0.6, 2.0], shape: 'pulley',
  },
  {
    id: 'knock', index: '20 / 22', name: 'Knock Sensor Array',
    headline: 'Dual piezo. Per-cylinder discrimination.',
    body: 'Two-channel knock sense, FFT-filtered in the ECU. Pulls timing per-cylinder, not per-bank.',
    specs: [{ label: 'CHAN.', value: '2' }, { label: 'POLL', value: '33 kHz' }, { label: 'FFT', value: '1 kHz res' }],
    pos: [0.4, 0.5, 0], explode: [1.2, 0.8, 0.6], shape: 'sensor',
  },
  {
    id: 'meth', index: '21 / 22', name: 'Water-Meth Nozzle',
    headline: '50/50 mix. Pre-throttle.',
    body: 'Atomizing nozzle pre-intercooler. Drops IAT 25°C, lifts effective octane by 8 points. Anti-knock insurance.',
    specs: [{ label: 'MIX', value: '50/50' }, { label: 'FLOW', value: '500 cc/min' }, { label: 'OCT.', value: '+8' }],
    pos: [0.6, 0.6, 0.6], explode: [1.6, 1.0, 1.6], shape: 'nozzle',
  },
  {
    id: 'wideband', index: '22 / 22', name: 'Wideband O₂ Sensor',
    headline: 'Bosch LSU 4.9. AFR-locked.',
    body: 'Closed-loop AFR control to 11.2:1 at WOT. Reports λ over CAN every 8 ms.',
    specs: [{ label: 'TYPE', value: 'LSU 4.9' }, { label: 'AFR', value: '11.2:1' }, { label: 'RATE', value: '125 Hz' }],
    pos: [-0.6, 0.4, -0.2], explode: [-1.6, 0.8, -0.6], shape: 'wideband',
  },
];
