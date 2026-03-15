import * as THREE from 'three';
import * as Sketch from './scene.js';

const state = {
  rotation: 0,
  lvl: 0,
  wireframe: false,
  speed: 1,
  eq: false,
  fog: false,
};

// background
const bg = new THREE.Scene();
bg.background = new THREE.Color(0x000000);
const shellGeo = new THREE.IcosahedronGeometry(60, 1);
const shellMat = new THREE.MeshBasicMaterial({
  color: 0x999999,
  wireframe: true,
  side: THREE.BackSide
});
const shell = new THREE.Mesh(shellGeo, shellMat);
bg.add(shell);

// camera
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 30, 20);
camera.lookAt(0, 0, 0);

// render
const renderer = new THREE.WebGLRenderer({
  antialias: true,
  preserveDrawingBuffer: true,
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setClearColor(0x000000, 1);
document.body.appendChild(renderer.domElement);

// main scene
const scene = new THREE.Scene();

// lights
function addLights() {
  const light = new THREE.PointLight(0xffffff, 100);
  light.position.set(0, 10, 15);
  light.lookAt(0, 10, 0);
  scene.add(light, new THREE.AmbientLight(0x999999, 2));
}
addLights();

// sketch
let sketchGroup = new THREE.Group();
scene.add(sketchGroup);

let currentSketch = Sketch;
currentSketch.setup(sketchGroup);

if (import.meta.hot) {
  import.meta.hot.accept('./scene.js', (newModule) => {
    const newGroup = new THREE.Group();

    currentSketch = newModule;
    currentSketch.setup(newGroup);

    scene.remove(sketchGroup);
    scene.add(newGroup);

    sketchGroup = newGroup;
  });
}

let analyzer;

function animate(time) {
  requestAnimationFrame(animate);
  let kick = 0;
  if (analyzer !== undefined) {
    const data = analyzer.getFrequencyData();
    let sum = 0;
    for (let i = 0; i < 2; i++) {
      sum += data[i];
    }
    let avg = sum / 2 / 255;
    const threshold = 0.8;
    if (avg > threshold) {
      kick = (avg - threshold) // (1 - threshold);
    } else {
      kick = 0;
    }
    state.lvl = kick;
  }
  currentSketch.update(time * 0.001, state, sketchGroup);
  bg.rotation.y = -state.rotation;
  scene.rotation.y = state.rotation;
  renderer.render(bg, camera);
  renderer.autoClear = false;
  renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

function initAudio() {
  const listener = new THREE.AudioListener();
  camera.add(listener);
  const sound = new THREE.Audio(listener);
  const audioLoader = new THREE.AudioLoader();
  audioLoader.load('/assets/03 Cut.m4a', (buffer) => {
    sound.setBuffer(buffer);
    sound.setLoop(true);
    sound.setVolume(0.5);
    sound.play();
    analyzer = new THREE.AudioAnalyser(sound, 128);
  });
}

window.addEventListener('click', () => {
  if (!analyzer) {
    initAudio();
  } else {
    const ctx = THREE.AudioContext.getContext();
    if (ctx.state === 'suspended') ctx.resume();
  }
}, { once: true });

window.addEventListener('keydown', (e) => {
  if (e.key === 'w') {
    state.wireframe = !state.wireframe;
    scene.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.material.wireframe = state.wireframe;
      }
    });
  }
  if (e.key === 'f') {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  }
  if (e.key === 'd') {
    state.speed *= 4;
  }
  if (e.key === 'D') {
    state.speed = 1;
  }
  if (e.key === 'e') {
    state.eq = !state.eq;
  }
  if (e.key === 'g') {
    state.fog = !state.fog;
    bg.fog = state.fog ? new THREE.FogExp2(0x333333, 0.02) : null;
  }
});
