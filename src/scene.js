import { box } from './helpers.js';

const gs = 15;
const c = Math.pow(gs, 3);
let im;
let c_lvl = 0;

export function setup(s) {
  while (s.children.length > 0) s.remove(s.children[0]);

  im = box(0.8, 0.8, 0.8, c);
  im.mat(0x7777ff, 0.8, 0.2);

  let i = 0;
  for (let x = 0; x < gs; x++) {
    for (let y = 0; y < gs; y++) {
      for (let z = 0; z < gs; z++) {
        im.at(
          i++,
          (x - gs / 2) * 1.5,
          (y - gs / 2) * 1.5,
          (z - gs / 2) * 1.5
        );
      }
    }
  }

  im.add(s);
}

export function update(t, s) {
  const t_lvl = s.eq ? s.lvl * 3 : 0;
  c_lvl += (t_lvl - c_lvl) * 0.5;

  let i = 0;
  for (let x = 0; x < gs; x++) {
    for (let y = 0; y < gs; y++) {
      for (let z = 0; z < gs; z++) {
        const px = (x - gs / 2) * 1.5;
        const py = (y - gs / 2) * 1.5;
        const pz = (z - gs / 2) * 1.5;

        const dt = Math.sqrt(px * px + py * py + pz * pz);
        const w = Math.sin(t * 2 - dt * 0.5);
        const wn = (w + 1) * 0.25;
        im.at(i, px, py + w * 0.5, pz);

        const bs = 0.8;
        im.scale(i, 0.2 + wn * bs + c_lvl);

        im.rot(i, t + py * 0.2, 0, 0);
        i++;
      }
    }
  }

  im.up();
  s.rotation += 0.001 * s.speed;
}