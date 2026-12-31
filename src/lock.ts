import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const RINGS = 8;
const CELLS = 12;
const RADIUS = 0.92;
const WIDTH = 0.44;
const BEVEL = 0.035;
const STEP = (Math.PI * 2) / CELLS;
const FILLER = 'ABCGHKLMNQUVXZ';

export interface Lock {
  /** 0 shows the first word, 1 the second, and so on. Values between are mid-turn. */
  dial(progress: number): void;
  /** Extra spin, used for the opening. 0 is settled. */
  scramble(amount: number): void;
  point(x: number, y: number): void;
  destroy(): void;
}

/** One strip of letters that wraps round a ring. Returns colour and depth versions. */
function letterStrip(letters: string[]) {
  const cell = 256;
  const height = Math.round((cell * WIDTH) / (RADIUS * STEP));
  const draw = (paper: string, ink: string) => {
    const canvas = document.createElement('canvas');
    canvas.width = cell * CELLS;
    canvas.height = height;
    const c = canvas.getContext('2d')!;
    c.fillStyle = paper;
    c.fillRect(0, 0, canvas.width, height);
    c.fillStyle = ink;
    c.font = `${cell * 0.74}px 'Tenor Sans', sans-serif`;
    c.textAlign = 'center';
    c.textBaseline = 'alphabetic';
    letters.forEach((letter, i) => {
      c.save();
      c.translate((i + 0.5) * cell, height / 2);
      c.rotate(-Math.PI / 2);
      c.fillText(letter, 0, cell * 0.26);
      c.restore();
    });
    const texture = new THREE.CanvasTexture(canvas);
    texture.anisotropy = 8;
    return texture;
  };
  const map = draw('#b99a7c', '#1c0b05');
  map.colorSpace = THREE.SRGBColorSpace;
  return { map, depth: draw('#ffffff', '#000000') };
}

export function createLock(canvas: HTMLCanvasElement, words: string[]): Lock {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.95;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = pmrem.fromScene(new RoomEnvironment(), 0.03);
  scene.environment = room.texture;
  scene.environmentIntensity = 0.55;
  const camera = new THREE.PerspectiveCamera(24, 1, 0.1, 50);

  const key = new THREE.DirectionalLight('#fff4e4', 2.4);
  key.position.set(-3, 4, 5);
  const rim = new THREE.DirectionalLight('#19d3c5', 3.2);
  rim.position.set(4, -3, 2);
  scene.add(key, rim);

  const lock = new THREE.Group();
  // Cylinders stand upright by default; this lays the whole lock on its side.
  const axle = new THREE.Group();
  axle.rotation.z = -Math.PI / 2;
  lock.add(axle);
  scene.add(lock);

  const steel = new THREE.MeshStandardMaterial({ color: '#d2b290', metalness: 1, roughness: 0.24 });
  const dark = new THREE.MeshStandardMaterial({ color: '#3a2016', metalness: 1, roughness: 0.38 });
  const turquoise = new THREE.MeshStandardMaterial({ color: '#19d3c5', metalness: 0.9, roughness: 0.22, emissive: '#0b8f86', emissiveIntensity: 0.8 });

  const turned = (top: number, bottom: number, height: number, y: number, material: THREE.Material, parent: THREE.Object3D, open = false) => {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(top, bottom, height, 96, 1, open), material);
    mesh.position.y = y;
    parent.add(mesh);
    return mesh;
  };

  const start = (-(RINGS - 1) / 2) * WIDTH;
  const flat = WIDTH - BEVEL * 2 - 0.012;
  const rings = Array.from({ length: RINGS }, (_, i) => {
    // Place each word's letter, spread around the ring, then fill the gaps.
    const letters: string[] = Array.from({ length: CELLS }, (_, k) => FILLER[(i * 5 + k * 3) % FILLER.length]);
    const cells = words.map((word, w) => {
      const cell = (w * 5 + i) % CELLS;
      letters[cell] = word[i];
      return cell;
    });
    const { map, depth } = letterStrip(letters);
    const face = new THREE.MeshStandardMaterial({ map, bumpMap: depth, bumpScale: 1.2, metalness: 0.92, roughness: 0.3 });
    const ring = new THREE.Group();
    ring.position.y = start + i * WIDTH;
    turned(RADIUS, RADIUS, flat, 0, face, ring, true);
    turned(RADIUS - BEVEL, RADIUS, BEVEL, flat / 2 + BEVEL / 2, steel, ring, true);
    turned(RADIUS, RADIUS - BEVEL, BEVEL, -flat / 2 - BEVEL / 2, steel, ring, true);
    axle.add(ring);

    // Angles that bring each word's letter to the front, always one more full turn along.
    const direction = i % 2 ? 1 : -1;
    const angles = cells.map((cell) => -(cell + 0.5) * STEP);
    for (let w = 1; w < angles.length; w++) {
      const turn = Math.PI * 2 * direction;
      let next = angles[w];
      while ((next - angles[w - 1]) * direction < Math.PI) next += turn;
      while ((next - angles[w - 1]) * direction > Math.PI * 3) next -= turn;
      angles[w] = next;
    }
    return { ring, angles, direction };
  });

  const half = (RINGS * WIDTH) / 2;
  turned(RADIUS - 0.06, RADIUS - 0.06, half * 2, 0, dark, axle);
  for (const side of [-1, 1]) {
    const cap = (radiusIn: number, radiusOut: number, height: number, distance: number, material: THREE.Material) =>
      turned(side > 0 ? radiusOut : radiusIn, side > 0 ? radiusIn : radiusOut, height, side * (half + distance), material, axle);
    cap(1.0, 1.0, 0.1, 0.06, steel);
    cap(1.0, 0.94, 0.05, 0.135, dark);
    cap(0.8, 0.8, 0.16, 0.23, dark);
    cap(0.8, 0.72, 0.05, 0.335, turquoise);
  }
  // Two rails frame the row you read.
  for (const side of [-1, 1]) {
    const angle = side * STEP * 0.56;
    const rail = turned(0.016, 0.016, half * 2 + 0.12, 0, turquoise, axle);
    rail.position.set(Math.sin(angle) * 0.985, 0, Math.cos(angle) * 0.985);
  }

  let progress = 0;
  let spin = 0;
  const aim = { x: 0, y: 0 };
  const smooth = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Keep the full lock in view on any shape of screen.
    const fit = (half + 0.5) / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) / camera.aspect;
    camera.position.z = Math.max(fit + 1, 6.6);
    camera.updateProjectionMatrix();
  };
  const watcher = new ResizeObserver(resize);
  watcher.observe(canvas);
  resize();

  const render = () => {
    const last = words.length - 1;
    const from = Math.min(Math.floor(progress), Math.max(last - 1, 0));
    const local = progress - from;
    rings.forEach(({ ring, angles, direction }, i) => {
      const t = smooth(THREE.MathUtils.clamp(local * 1.5 - (i / RINGS) * 0.5, 0, 1));
      const base = angles[from] + ((angles[from + 1] ?? angles[from]) - angles[from]) * t;
      ring.rotation.y = base + spin * direction * (4 + i * 0.9);
    });
    lock.rotation.x += (aim.y * 0.16 - lock.rotation.x) * 0.06;
    lock.rotation.y += (aim.x * 0.32 - 0.12 - lock.rotation.y) * 0.06;
    renderer.render(scene, camera);
  };
  const visible = new IntersectionObserver(([entry]) => renderer.setAnimationLoop(entry.isIntersecting ? render : null));
  visible.observe(canvas);

  return {
    dial: (value) => { progress = THREE.MathUtils.clamp(value, 0, words.length - 1); },
    scramble: (value) => { spin = value; },
    point: (x, y) => { aim.x = x; aim.y = y; },
    destroy() {
      renderer.setAnimationLoop(null);
      watcher.disconnect();
      visible.disconnect();
      scene.traverse((node) => {
        if (!(node instanceof THREE.Mesh)) return;
        node.geometry.dispose();
        const material = node.material as THREE.MeshStandardMaterial;
        material.map?.dispose();
        material.bumpMap?.dispose();
        material.dispose();
      });
      room.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}
