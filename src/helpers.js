import * as THREE from 'three';

export function mesh(geo, mat) {
  const mesh = new THREE.Mesh(geo, mat);
  return {
    mesh,
    at(x, y, z) {
      mesh.position.set(x, y, z);
      return this;
    },
    scale(x, y, z) {
      if (y === undefined) y = x;
      if (z === undefined) z = x;
      mesh.scale.set(x, y, z);
      return this;
    },
    color(c) {
      mesh.material.color.set(c);
      return this;
    },
    add(scene) {
      scene.add(mesh);
      return this;
    },
    rot(x, y, z) {
      mesh.rotation.set(x, y, z);
      return this;
    },
    get pos() {
      return mesh.position;
    }
  };
}

export function box(w, h, d) {
  const geo = new THREE.BoxGeometry(w, h, d);
  const mat = new THREE.MeshStandardMaterial();
  return mesh(geo, mat);
}

export function sphere(r, wSeg = 16, hSeg = 16) {
  const geo = new THREE.SphereGeometry(r, wSeg, hSeg);
  const mat = new THREE.MeshStandardMaterial();
  return mesh(geo, mat);
}

export function plane(w, h, wSeg = 1, hSeg = 1) {
  const geo = new THREE.PlaneGeometry(w, h, wSeg, hSeg);
  const mat = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide });
  return mesh(geo, mat);
}

export const rand = (min, max) => Math.random() * (max - min) + min;

export const lerp = (start, end, amt) => (1 - amt) * start + amt * end;

export const sin = (t, freq = 1, amp = 1) => Math.sin(t * freq) * amp;

export const cos = (t, freq = 1, amp = 1) => Math.cos(t * freq) * amp;