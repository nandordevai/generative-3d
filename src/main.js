import * as THREE from 'three';
import * as Sketch from './scene.js';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

function addLights() {
  const light = new THREE.PointLight(0xffffff, 50);
  light.position.set(5, 5, 5);
  scene.add(light, new THREE.AmbientLight(0x999999));
}
addLights();

camera.position.z = 8;

let currentSketch = Sketch;
currentSketch.setup(scene);

if (import.meta.hot) {
  import.meta.hot.accept('./scene.js', (newModule) => {
    // clean up the scene
    while (scene.children.length > 0) {
      scene.remove(scene.children[0]);
    }

    // re-add lights
    addLights();

    // swap to the new code and re-run setup
    currentSketch = newModule;
    currentSketch.setup(scene);
  });
}

const settings = {
  wireframe: false
};

window.addEventListener('keydown', (e) => {
  if (e.key === 'w') {
    settings.wireframe = !settings.wireframe;
    scene.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.material.wireframe = settings.wireframe;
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
});

const state = {
  rotation: 0
};

function animate(time) {
  requestAnimationFrame(animate);
  currentSketch.update(time * 0.001, state);
  renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});