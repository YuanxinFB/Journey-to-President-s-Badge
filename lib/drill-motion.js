(() => {
  'use strict';

  // Metres and radians in the member’s local frame. Left is positive X, forward positive Z.
  const quarterTurn = Math.PI / 2;
  const neutral = {
    width: 0.108, lift: 0, rightLift: 0, arms: 0, balance: 0,
    x: 0, y: 0, z: 0, yaw: 0, head: 0, leftX: 0, rightX: 0,
    leftZ: 0, rightZ: 0, leftHeel: 0, rightHeel: 0, leftToe: 0, rightToe: 0,
    swing: 0, dress: 0, salute: 0, cap: 0, prop: 0, flag: 0, run: 0, lean: 0, nod: 0,
  };
  const ease = { width: 0.305, arms: 1, balance: 0.085 };
  const easy = { ...ease, arms: 2 };
  const keyframes = (...frames) => phase => {
    const next = frames.findIndex(([at]) => at > phase);
    if (next <= 0) return { ...neutral, ...frames.at(-1)[1] };
    const [start, from] = frames[next - 1];
    const [end, to] = frames[next];
    const t = (phase - start) / (end - start);
    const k = t * t * (3 - 2 * t);
    return Object.fromEntries(Object.entries(neutral).map(([name, value]) => {
      const a = from[name] ?? value;
      return [name, a + k * ((to[name] ?? value) - a)];
    }));
  };

  function turn(sign, angle) {
    const at = sign * angle;
    const pivot = sign * 0.047;
    const turned = { yaw: at, x: pivot * (1 - Math.cos(at)), z: pivot * Math.sin(at) };
    const cross = Math.min(angle / quarterTurn, 1.6);
    const toe = sign > 0
      ? { rightHeel: 0.075, rightX: 0.037 * cross, rightZ: -0.09 * cross }
      : { leftHeel: 0.075, leftX: -0.037 * cross, leftZ: -0.09 * cross };
    const raise = sign > 0 ? { rightLift: 1 } : { lift: 1 };
    return keyframes([0, {}], [0.24, {}], [0.39, { ...turned, ...toe }],
      [0.58, { ...turned, ...toe }], [0.70, { ...turned, ...raise }], [0.83, turned]);
  }

  function dress(sign) {
    const dressed = { dress: sign, head: sign * 0.93 };
    const first = sign > 0 ? { rightLift: 1 } : { lift: 1 };
    const second = sign > 0 ? { lift: 1 } : { rightLift: 1 };
    return keyframes([0, {}], [0.24, {}], [0.36, dressed], [0.50, { ...dressed, ...first }],
      [0.60, dressed], [0.74, { ...dressed, ...second }], [0.85, dressed]);
  }

  function sideStep(sign) {
    const distance = 0.195 * sign;
    const extended = sign > 0 ? { leftX: distance } : { rightX: distance };
    const first = sign > 0 ? { lift: 1 } : { rightLift: 1 };
    const second = sign > 0 ? { rightLift: 1 } : { lift: 1 };
    return keyframes([0, {}], [0.20, {}], [0.38, first], [0.49, extended],
      [0.66, { x: distance, ...second }], [0.84, { x: distance }]);
  }

  const gait = { march: [0.66, 0.07, 1], slow: [0.73, 0.045, 0], run: [0.85, 0.19, 0.36] };

  function walk(phase, style = 'march', sign = 1, yaw = 0) {
    const [stride, height, swing] = gait[style];
    const cycle = phase * 4;
    const step = Math.floor(cycle);
    const position = cycle - step;
    const lead = step % 2 === 0 ? 1 : -1;
    const progress = position * position * (3 - 2 * position);
    const advance = (step + 1) * progress + step * (1 - progress);
    const root = (cycle + Math.max(cycle - 1, 0)) / 2 * stride * sign;
    const moving = Math.sin(Math.PI * position);
    const leftZ = (lead > 0 ? (step + 1 - (step ? 2 : 1) * (1 - progress)) * stride * sign : step * stride * sign) - root;
    const rightZ = (lead < 0 ? (step + 1 - 2 * (1 - progress)) * stride * sign : step * stride * sign) - root;
    const arm = Math.cos(Math.PI * advance) * swing;
    return {
      ...neutral, yaw, x: root * Math.sin(yaw), z: root * Math.cos(yaw),
      leftZ, rightZ, leftHeel: lead > 0 ? moving * height : 0, rightHeel: lead < 0 ? moving * height : 0,
      leftToe: lead > 0 ? -moving * 0.32 : 0, rightToe: lead < 0 ? -moving * 0.32 : 0,
      swing: arm * Math.min(phase * 12, 1), y: moving * 0.022 - 0.040,
      lean: style === 'run' ? 0.12 : 0, run: style === 'run' ? 1 : 0,
    };
  }

  function mark(phase) {
    const step = Math.min(phase * 4, 3.9999);
    const lift = Math.sin(Math.PI * (step % 1)) ** 0.73;
    return { ...neutral, ...(Math.floor(step) % 2 === 0 ? { lift, balance: -0.03 * lift } : { rightLift: lift, balance: 0.03 * lift }) };
  }

  function markDouble(phase) {
    return { ...mark(phase), run: 1 };
  }

  function blendPose(a, b, t) {
    return Object.fromEntries(Object.keys(neutral).map(key => [key, a[key] * (1 - t) + b[key] * t]));
  }

  function transition(from, to, phase) {
    const before = from(Math.min(phase * 1.12, 0.5));
    if (phase < 0.35) return before;
    const position = (phase - 0.35) / 0.65;
    const after = to(position * 0.75);
    after.z += from(0.35 * 1.12).z;
    const mix = Math.min(position * 4.7, 1);
    return blendPose(before, after, mix);
  }

  function stopMark(phase, moving) {
    if (phase < 0.44) return moving(phase * 0.56);
    return keyframes([0, moving(0.44 * 0.56)], [0.25, { lift: 1 }], [0.46, {}],
      [0.64, { rightLift: 1 }], [0.83, {}])((phase - 0.44) / 0.56);
  }

  function changeStep(phase, style) {
    const pace = walk(phase, style);
    if (phase < 0.42 || phase > 0.81) return pace;
    const t = (phase - 0.42) / 0.39;
    const lift = Math.sin(Math.PI * t);
    return { ...pace,
      rightHeel: pace.rightHeel + lift * 0.10,
      rightZ: pace.rightZ + lift * 0.14,
      swing: style === 'march' ? pace.swing * (1 - lift) : 0,
    };
  }

  function marchTurn(sign, angle, phase, style, wheeling) {
    const direction = sign * angle;
    const start = walk(phase, style);
    if (phase < 0.31) return start;
    const pivot = walk(0.31, style);
    const t = (phase - 0.31) / 0.69;
    const yaw = direction * Math.min(t * (wheeling ? 1.25 : 3.2), 1);
    const pose = walk(phase, style, 1, yaw);
    const distance = (start.z - pivot.z);
    if (wheeling) {
      const radius = 1.3;
      return { ...pose, x: sign * radius * (1 - Math.cos(yaw)), z: pivot.z + radius * Math.sin(Math.abs(yaw)) + Math.max(0, t - 0.8) * 1.6 };
    }
    const lift = Math.sin(Math.PI * Math.min(t * 3.2, 1));
    return { ...pose, x: distance * Math.sin(yaw), z: pivot.z + distance * Math.cos(yaw),
      ...(sign > 0 ? { rightLift: lift } : { lift }), swing: lift > 0.15 ? 0 : pose.swing };
  }

  function halt(phase, style) {
    if (phase < 0.38) return walk(phase, style);
    const from = walk(0.38, style);
    const { z } = from;
    return keyframes([0, from], [0.28, { z: z + 0.18, leftZ: 0.15, rightZ: -0.17 }],
      [0.54, { z: z + 0.32, leftZ: 0.08, rightLift: 1 }], [0.80, { z: z + 0.40 }])((phase - 0.38) / 0.62);
  }

  function salute(phase, facing, moving) {
    const up = keyframes([0, {}], [0.19, {}], [0.33, { salute: 0.48 }],
      [0.41, { salute: 1, head: facing }], [0.73, { salute: 1, head: facing }],
      [0.82, { salute: 0.45 }], [0.90, {}])(phase);
    return moving ? { ...walk(phase), salute: up.salute, head: up.head } : up;
  }

  function flag(phase, position) {
    const order = { prop: 1 };
    if (position === 0) return { ...neutral, ...order };
    if (position === 1) return keyframes([0, order], [0.34, order], [0.51, { ...order, lift: 1 }],
      [0.7, { ...order, width: ease.width, balance: ease.balance }])(phase);
    if (position === 4) return keyframes([0, { ...order, flag: 2 }],
      [0.20, { ...order, flag: 2 }], [0.39, { ...order, flag: 3 }],
      [0.59, { ...order, flag: 4 }], [0.76, { ...order, flag: 4 }],
      [0.94, { ...order, flag: 2 }])(phase);
    return keyframes([0, order], [0.37, order], [0.65, { ...order, flag: position === 2 ? 1 : 2 }])(phase);
  }

  const motions = {
    attention: () => neutral,
    'at-ease': () => ({ ...neutral, ...ease }),
    'stand-easy': () => ({ ...neutral, ...easy }),
    sedia: keyframes([0, ease], [0.29, ease], [0.50, { lift: 1, balance: -0.04 }], [0.65, {}]),
    senang: keyframes([0, {}], [0.29, {}], [0.50, { lift: 1, balance: -0.04 }], [0.65, ease]),
    rehat: keyframes([0, ease], [0.71, ease], [0.80, easy]),
    recover: keyframes([0, easy], [0.41, easy], [0.57, ease]),
    'dress-left': dress(1), 'dress-right': dress(-1),
    'eyes-front': keyframes([0, { dress: -1, head: -0.93 }], [0.36, { dress: -1, head: -0.93 }], [0.51, {}]),
    'turn-left': turn(1, quarterTurn), 'turn-right': turn(-1, quarterTurn), about: turn(-1, Math.PI),
    'incline-left': turn(1, quarterTurn / 2), 'incline-right': turn(-1, quarterTurn / 2),
    'step-left': sideStep(1), 'step-right': sideStep(-1),
    'step-forward': phase => walk(phase * 0.6, 'slow'), 'step-back': phase => walk(phase * 0.6, 'slow', -1),
    mark, 'slow-mark': mark, 'double-mark': markDouble,
    march: walk, 'slow-march': phase => walk(phase, 'slow'), run: phase => walk(phase, 'run'),
    halt: phase => halt(phase, 'march'), 'quick-halt': phase => halt(phase, 'march'), 'slow-halt': phase => halt(phase, 'slow'),
    'double-halt': phase => halt(phase, 'run'),
    'mark-halt': phase => stopMark(phase, mark),
    'double-mark-halt': phase => stopMark(phase, markDouble),
    'mark-quick': phase => transition(mark, walk, phase),
    'mark-slow': phase => transition(mark, motions['slow-march'], phase),
    'mark-double': phase => transition(markDouble, motions.run, phase),
    'quick-mark': phase => transition(walk, mark, phase),
    'slow-to-mark': phase => transition(motions['slow-march'], mark, phase),
    'quick-slow': phase => transition(walk, motions['slow-march'], phase),
    'slow-quick': phase => transition(motions['slow-march'], walk, phase),
    'quick-double': phase => transition(walk, motions.run, phase),
    'double-quick': phase => transition(motions.run, walk, phase),
    'change-step': phase => changeStep(phase, 'march'),
    'slow-change-step': phase => changeStep(phase, 'slow'),
    'march-left': phase => marchTurn(1, quarterTurn, phase, 'march'),
    'march-right': phase => marchTurn(-1, quarterTurn, phase, 'march'),
    'march-about': phase => marchTurn(-1, Math.PI, phase, 'march'),
    'slow-left': phase => marchTurn(1, quarterTurn, phase, 'slow'),
    'slow-right': phase => marchTurn(-1, quarterTurn, phase, 'slow'),
    'slow-about': phase => marchTurn(-1, Math.PI, phase, 'slow'),
    'march-incline-left': phase => marchTurn(1, quarterTurn / 2, phase, 'march'),
    'march-incline-right': phase => marchTurn(-1, quarterTurn / 2, phase, 'march'),
    'wheel-left': phase => marchTurn(1, quarterTurn, phase, 'march', true),
    'wheel-right': phase => marchTurn(-1, quarterTurn, phase, 'march', true),
    salute: phase => salute(phase, 0, false),
    'salute-front-march': phase => salute(phase, 0, true),
    'salute-left': phase => salute(phase, 0.92, true),
    'salute-right': phase => salute(phase, -0.92, true),
    'eyes-left': phase => ({ ...walk(phase), head: Math.min(phase * 4, 1) * 0.96 }),
    'eyes-right': phase => ({ ...walk(phase), head: -Math.min(phase * 4, 1) * 0.96 }),
    'eyes-front-march': phase => ({ ...walk(phase), head: -Math.max(1 - phase * 3, 0) * 0.96 }),
    'caps-off': keyframes([0, {}], [0.10, {}], [0.23, { cap: 0.4 }], [0.31, { cap: 0.4 }],
      [0.42, { cap: 1 }], [0.51, { cap: 1 }], [0.62, { cap: 2, nod: 0.26 }],
      [0.76, { cap: 2, nod: 0.26 }], [0.84, { cap: 1 }], [0.93, { cap: 0.4 }], [1, {}]),
    'fall-out': phase => phase < 0.46 ? turn(-1, quarterTurn)(phase / 0.46) : walk((phase - 0.46) / 0.54 * 0.75, 'march', 1, -quarterTurn),
    dismiss: phase => phase < 0.64 ? salute(phase / 0.64, 0, false) : walk((phase - 0.64) / 0.36 * 0.75, 'march', 1, -quarterTurn),
    'colour-order': phase => flag(phase, 0), 'colour-ease': phase => flag(phase, 1),
    'colour-slope': phase => flag(phase, 2), 'colour-carry': phase => flag(phase, 3), 'colour-dip': phase => flag(phase, 4),
    'cane-sedia': () => ({ ...neutral, prop: 2 }),
    'cane-ease': phase => ({ ...motions.senang(phase), arms: 0, prop: 2 }),
    'cane-salute': phase => ({ ...motions.salute(phase), prop: 2 }),
    'cane-march': phase => ({ ...walk(phase), prop: 2 }),
  };

  const formationKeys = ['wheel-left', 'wheel-right', 'form-left', 'form-right', 'line-from-column', 'column-from-line', 'two-ranks', 'three-ranks'];
  function formation(key, phase) {
    const t = Math.min(Math.max((phase - 0.12) / 0.75, 0), 1);
    const left = key.endsWith('left');
    const sign = left ? 1 : -1;
    return Array.from({ length: 12 }, (_, index) => {
      const file = Math.floor(index / 3);
      const rank = index % 3;
      const line = [(file - 1.5) * 0.76, (1 - rank) * 0.61];
      const column = [(1 - rank) * 0.66, (1.5 - file) * 0.71];
      if (key.startsWith('wheel')) {
        const angle = sign * quarterTurn * Math.min(Math.max(t * 1.52 - file * 0.16, 0), 1);
        const radius = 1.42 + sign * column[0];
        return { x: sign * (radius * (1 - Math.cos(angle))) + column[0] * Math.cos(angle),
          z: radius * Math.sin(Math.abs(angle)) + column[1] * Math.cos(angle), yaw: angle, lead: index === 0 };
      }
      if (key.startsWith('form-')) {
        const angle = sign * quarterTurn * t;
        const x = line[0] - sign * 1.14;
        return { x: sign * 1.14 + Math.cos(angle) * x + Math.sin(angle) * line[1],
          z: -Math.sin(angle) * x + Math.cos(angle) * line[1], yaw: angle, lead: rank === 0 && file === (left ? 3 : 0) };
      }
      const pair = rank === 1 ? [line[0] + 0.35, file % 2 === 0 ? 0.61 : -0.61] : line;
      const [from, to] = { 'line-from-column': [column, line], 'column-from-line': [line, column],
        'two-ranks': [line, pair], 'three-ranks': [pair, line] }[key];
      return { x: from[0] + t * (to[0] - from[0]), z: from[1] + t * (to[1] - from[1]), yaw: 0, lead: index === 0 };
    });
  }

  const durations = { march: 2.8, 'slow-march': 5, run: 2.1, mark: 2.8, 'slow-mark': 4.8, 'march-about': 5.1, 'colour-dip': 5.5 };
  window.BBMDrillMotion = {
    has: key => Object.hasOwn(motions, key),
    sample: (key, phase) => (motions[key] || motions.attention)(phase),
    formationKeys,
    formation,
    duration: (key, phases) => durations[key] ?? Math.max(2.8, Math.min(phases * 0.9, 9)),
  };
})();
