import * as THREE from 'three';

const dummy = new THREE.Object3D();

export function mesh(geo, mat, c) {
  const mesh = new THREE.InstancedMesh(geo, mat, c);
  const positions = new Float32Array(c * 3);
  const scales = new Float32Array(c * 3);
  const rotations = new Float32Array(c * 3);

  return {
    mesh,
    at(i, x, y, z) {
      positions.set([x, y, z], i * 3);
      this.updateMatrix(i);
      return this;
    },

    scale(i, x, y, z) {
      if (y === undefined) y = x;
      if (z === undefined) z = x;
      scales.set([x, y, z], i * 3);
      this.updateMatrix(i);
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

    rot(i, x, y, z) {
      rotations.set([x, y, z], i * 3);
      this.updateMatrix(i);
      return this;
    },

    get pos() {
      return mesh.position;
    },

    up() {
      mesh.instanceMatrix.needsUpdate = true;
    },

    sm(i, m) {
      mesh.setMatrixAt(i, m);
      return this;
    },

    mat(c, m, r) {
      if (c) mesh.material.color.set(c);
      if (m) mesh.material.metalness = m;
      if (r) mesh.material.roughness = r;
      return this;
    },

    updateMatrix(i) {
      dummy.position.set(
        positions[i * 3],
        positions[i * 3 + 1],
        positions[i * 3 + 2]
      );
      dummy.scale.set(scales[i * 3] || 1, scales[i * 3 + 1] || 1, scales[i * 3 + 2] || 1);
      dummy.rotation.set(rotations[i * 3] || 0, rotations[i * 3 + 1] || 0, rotations[i * 3 + 2] || 0);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
  };
}

export function box(w, h, d, c) {
  if (h === undefined) h = w;
  if (d === undefined) d = w;
  if (c === undefined) c = 1;
  const geo = new THREE.BoxGeometry(w, h, d);
  const mat = new THREE.MeshStandardMaterial();
  return mesh(geo, mat, c);
}

export function sphere(r, wSeg = 16, hSeg = 16, c = 1) {
  const geo = new THREE.SphereGeometry(r, wSeg, hSeg);
  const mat = new THREE.MeshStandardMaterial();
  return mesh(geo, mat, c);
}

export function plane(w, h, wSeg = 1, hSeg = 1, c = 1) {
  const geo = new THREE.PlaneGeometry(w, h, wSeg, hSeg);
  const mat = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide });
  return mesh(geo, mat, c);
}

export const rand = (min, max) => Math.random() * (max - min) + min;

export const lerp = (start, end, amt) => (1 - amt) * start + amt * end;

export const sin = (t, freq = 1, amp = 1) => Math.sin(t * freq) * amp;

export const cos = (t, freq = 1, amp = 1) => Math.cos(t * freq) * amp;