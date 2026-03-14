import { box, sin, cos, rand } from './helpers.js';

let boxes = [];

export function setup(s) {
  boxes = [];
  for (let i = 0; i < 500; i++) {
    const t = i * rand(0.15, 0.2);
    const r = 3 + sin(t, 1, 1);

    const m = box(0.4, 0.4, 0.4)
      .at(
        cos(t, 1, r),
        sin(t, 1, r),
        t * 0.25
      )
      .add(s);
    boxes.push(m);
  }
}

export function update(t, s) {
  s.rotation += 0.001;
  boxes.forEach((_, i) => {
    _.color(`hsl(${(t * 50 + i) % 360}, 100%, 50%)`);
    _.rot(0, s.rotation, 0);
    const sc = Math.sin(t + i * 0.1) * 0.5 + 1;
    const dist = _.pos.length();
    _.scale(sc, Math.sin(t - dist * 2.0) + 1.5, sc);
  });
}