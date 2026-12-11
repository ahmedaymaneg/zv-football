// three.js scene: stadium, players, lights, shadows for ZV Football.
import * as THREE from 'three';
import { PITCH_X, PITCH_Z, GOAL_HALF, GOAL_H, Kits } from './world';
import { Club, CLUBS, ZV_CLUB, drawCrest } from './clubs';

export const PITCH_L = PITCH_X * 2, PITCH_W = PITCH_Z * 2;

function pitchTexture(): THREE.CanvasTexture {
  const W = 2048, H = 1340;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d')!;
  // base grass
  g.fillStyle = '#3d9257'; g.fillRect(0, 0, W, H);
  // mowing stripes
  const stripes = 16;
  for (let i = 0; i < stripes; i++) {
    const x0 = (i * W) / stripes;
    g.fillStyle = i % 2 ? '#37874d' : '#419a5c';
    g.fillRect(x0, 0, W / stripes, H);
  }
  // subtle noise
  for (let i = 0; i < 26000; i++) {
    const x = Math.random() * W, y = Math.random() * H;
    g.fillStyle = `rgba(${Math.random() > 0.5 ? 255 : 0},${Math.random() > 0.5 ? 255 : 0},${Math.random() > 0.5 ? 255 : 0},0.035)`;
    g.fillRect(x, y, 3, 3);
  }
  // markings: map metres to pixels (pitch area + 3m margin each side)
  const mx = W / (PITCH_L + 8), my = H / (PITCH_W + 6);
  const px = (m: number) => (m + PITCH_L / 2 + 4) * mx;
  const py = (m: number) => (m + PITCH_W / 2 + 3) * my;
  g.strokeStyle = 'rgba(255,255,255,0.92)';
  g.lineWidth = Math.max(3, mx * 0.14);
  const rect = (x0: number, z0: number, x1: number, z1: number) => {
    g.strokeRect(px(x0), py(z0), (x1 - x0) * mx, (z1 - z0) * my);
  };
  rect(-PITCH_X, -PITCH_Z, PITCH_X, PITCH_Z);
  // halfway line
  g.beginPath(); g.moveTo(px(0), py(-PITCH_Z)); g.lineTo(px(0), py(PITCH_Z)); g.stroke();
  // centre circle + spot
  g.beginPath(); g.arc(px(0), py(0), 7 * mx, 0, Math.PI * 2); g.stroke();
  g.beginPath(); g.arc(px(0), py(0), mx * 0.25, 0, Math.PI * 2); g.fillStyle = 'rgba(255,255,255,.92)'; g.fill();
  for (const s of [-1, 1]) {
    rect(s > 0 ? PITCH_X - 9 : -PITCH_X, -11, s > 0 ? PITCH_X : -PITCH_X + 9, 11);
    rect(s > 0 ? PITCH_X - 3.4 : -PITCH_X, -6, s > 0 ? PITCH_X : -PITCH_X + 3.4, 6);
    // penalty spot + arc
    g.beginPath(); g.arc(px(s * (PITCH_X - 6.6)), py(0), mx * 0.22, 0, Math.PI * 2); g.fillStyle = 'rgba(255,255,255,.92)'; g.fill();
    g.beginPath(); g.arc(px(s * (PITCH_X - 6.6)), py(0), 6.2 * mx, s > 0 ? Math.PI * 0.62 : -Math.PI * 0.38, s > 0 ? Math.PI * 1.38 : Math.PI * 0.38); g.stroke();
    // corner arcs
    for (const t of [-1, 1]) {
      g.beginPath();
      g.arc(px(s * PITCH_X), py(t * PITCH_Z), mx * 0.9, 0, Math.PI * 2);
      g.stroke();
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function boardTexture(): THREE.CanvasTexture {
  const W = 2048, H = 128;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d')!;
  const grad = g.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, '#16203a'); grad.addColorStop(1, '#0a1020');
  g.fillStyle = grad; g.fillRect(0, 0, W, H);
  g.fillStyle = '#e9c46a';
  g.font = 'bold 62px system-ui, sans-serif';
  g.textBaseline = 'middle';
  const words = ['ZV FOOTBALL', 'ZV  •  كرة القدم', 'PLAY ZV', 'ZV FOOTBALL', 'ZV  •  كرة القدم', 'PLAY ZV'];
  words.forEach((w, i) => {
    g.fillStyle = i % 2 ? '#f4f7ff' : '#e9c46a';
    g.fillText(w, 40 + i * (W / words.length), H / 2);
    g.fillStyle = 'rgba(255,255,255,.14)';
    g.fillRect(i * (W / words.length), 0, 4, H);
  });
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = THREE.RepeatWrapping;
  return t;
}

function digitTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = 512; c.height = 512;
  const g = c.getContext('2d')!;
  g.clearRect(0, 0, 512, 512);
  g.fillStyle = '#ffffff';
  g.font = 'bold 150px system-ui, sans-serif';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  for (let d = 0; d < 10; d++) g.fillText(String(d), (d % 5) * 102 + 51, Math.floor(d / 5) * 200 + 130);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export type Scene3D = {
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  digitTex: THREE.CanvasTexture;
  render: () => void;
  resize: (w: number, h: number) => void;
  dispose: () => void;
};

export function buildScene(canvas: HTMLCanvasElement): Scene3D {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.42;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#0a1120');
  scene.fog = new THREE.Fog('#0d1526', 70, 190);

  const camera = new THREE.PerspectiveCamera(38, 2.4, 0.3, 400);

  // lights
  const hemi = new THREE.HemisphereLight('#9fc4ff', '#22422a', 0.75);
  scene.add(hemi);
  const amb = new THREE.AmbientLight('#ffffff', 0.35);
  scene.add(amb);
  const sun = new THREE.DirectionalLight('#fff6e0', 2.6);
  sun.position.set(28, 46, 20);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  const sc = sun.shadow.camera as THREE.OrthographicCamera;
  sc.left = -42; sc.right = 42; sc.top = 32; sc.bottom = -32; sc.near = 1; sc.far = 140;
  sun.shadow.bias = -0.0007;
  sun.shadow.normalBias = 0.02;
  scene.add(sun);
  const fill = new THREE.DirectionalLight('#7fa8ff', 0.5);
  fill.position.set(-30, 26, -22);
  scene.add(fill);

  // pitch
  const pitchGeo = new THREE.PlaneGeometry(PITCH_L + 8, PITCH_W + 6);
  const pitchMat = new THREE.MeshStandardMaterial({ map: pitchTexture(), roughness: 0.95, metalness: 0 });
  const pitch = new THREE.Mesh(pitchGeo, pitchMat);
  pitch.rotation.x = -Math.PI / 2;
  pitch.receiveShadow = true;
  scene.add(pitch);
  // surround ground
  const groundMat = new THREE.MeshStandardMaterial({ color: '#12202c', roughness: 1 });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(300, 300), groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.02;
  ground.receiveShadow = true;
  scene.add(ground);

  // advertising boards
  const bTex = boardTexture();
  const bh = 1.15, zB = PITCH_Z + 2.6, xB = PITCH_X + 2.8;
  const boardMat = new THREE.MeshStandardMaterial({ map: bTex, emissive: '#ffffff', emissiveMap: bTex, emissiveIntensity: 0.35, roughness: 0.6 });
  const mkBoard = (w: number, x: number, z: number, ry: number) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, bh), boardMat);
    m.position.set(x, bh / 2, z); m.rotation.y = ry;
    scene.add(m);
    const back = new THREE.Mesh(new THREE.BoxGeometry(w, bh, 0.25), new THREE.MeshStandardMaterial({ color: '#0b1420', roughness: 0.9 }));
    back.position.set(x, bh / 2, z - Math.sign(Math.cos(ry)) * 0.14 * Math.cos(ry) * 0);
    back.rotation.y = ry;
    scene.add(back);
  };
  mkBoard(xB * 2, 0, -zB, 0);
  mkBoard(xB * 2, 0, zB, Math.PI);
  mkBoard(zB * 2, xB, 0, -Math.PI / 2);
  mkBoard(zB * 2, -xB, 0, Math.PI / 2);

  // goals
  const postMat = new THREE.MeshStandardMaterial({ color: '#f7f9ff', roughness: 0.35, metalness: 0.1 });
  const netMat = new THREE.LineBasicMaterial({ color: '#c9d8ea', transparent: true, opacity: 0.5 });
  for (const s of [-1, 1]) {
    const gx = s * PITCH_X;
    const post = new THREE.CylinderGeometry(0.07, 0.07, GOAL_H, 8);
    for (const zs of [-1, 1]) {
      const p = new THREE.Mesh(post, postMat);
      p.position.set(gx, GOAL_H / 2, zs * GOAL_HALF); p.castShadow = true;
      scene.add(p);
    }
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, GOAL_HALF * 2, 8), postMat);
    bar.rotation.x = Math.PI / 2; bar.position.set(gx, GOAL_H, 0); bar.castShadow = true;
    scene.add(bar);
    // net
    const pts: number[] = [];
    const depth = 1.9;
    for (let i = 0; i <= 10; i++) {
      const z = -GOAL_HALF + (i * GOAL_HALF * 2) / 10;
      pts.push(gx, 0, z, gx + s * depth, 0, z * 0.55, gx + s * depth, GOAL_H * 0.98, z * 0.55, gx, GOAL_H, z);
      pts.push(gx, 0, z, gx, GOAL_H, z);
      pts.push(gx, GOAL_H, z, gx + s * depth, GOAL_H * 0.98, z * 0.55);
    }
    for (let i = 0; i <= 6; i++) {
      const y = (i * GOAL_H) / 6;
      pts.push(gx, y, -GOAL_HALF, gx + s * depth, y * 0.98, -GOAL_HALF * 0.55, gx + s * depth, y * 0.98, GOAL_HALF * 0.55, gx, y, GOAL_HALF);
    }
    const netGeo = new THREE.BufferGeometry();
    netGeo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    scene.add(new THREE.LineSegments(netGeo, netMat));
  }

  // stands: tiered blocks + crowd instances
  const concrete = new THREE.MeshStandardMaterial({ color: '#1b2230', roughness: 0.95 });
  const crowdGeo = new THREE.BoxGeometry(0.5, 0.62, 0.5);
  const headGeo = new THREE.BoxGeometry(0.3, 0.28, 0.3);
  const crowdCols = ['#2b3a55', '#3c4a63', '#5b2b2b', '#4a4a52', '#2b4a3a', '#6b5320', '#233046'];
  const seatMat = crowdCols.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.9 }));
  const headMat = new THREE.MeshStandardMaterial({ color: '#c9a07a', roughness: 0.85 });
  const rows = 9, rowDepth = 1.75, rowRise = 1.0, base = 1.6;
  const crowdPos: THREE.Vector3[] = [];
  const crowdCol: number[] = [];
  const addStand = (axis: 'x' | 'z', sign: number) => {
    const out0 = (axis === 'z' ? zB : xB) + 1.4;
    const halfLen = (axis === 'z' ? xB : zB) + 3;
    for (let r = 0; r < rows; r++) {
      const y = base + r * rowRise;
      const out = out0 + r * rowDepth;
      const depth = rowDepth;
      const geo = new THREE.BoxGeometry(axis === 'z' ? halfLen * 2 : depth, rowRise + 0.6, axis === 'z' ? depth : halfLen * 2);
      const tier = new THREE.Mesh(geo, concrete);
      tier.position.set(axis === 'z' ? 0 : sign * (out + depth / 2), y - rowRise / 2 + 0.3, axis === 'z' ? sign * (out + depth / 2) : 0);
      tier.receiveShadow = true;
      scene.add(tier);
      const seats = axis === 'z' ? 74 : 48;
      for (let s2 = 0; s2 < seats; s2++) {
        if (Math.random() < 0.12) continue;
        const t = -halfLen + ((s2 + 0.5) * halfLen * 2) / seats;
        const px = axis === 'z' ? t : sign * (out + depth * 0.55);
        const pz = axis === 'z' ? sign * (out + depth * 0.55) : t;
        crowdPos.push(new THREE.Vector3(px, y + 0.42, pz));
        crowdCol.push((Math.random() * crowdCols.length) | 0);
      }
    }
    // roof
    const roofOut = out0 + rows * rowDepth + 2;
    const roofIn = out0 - 2.2;
    const roofY = base + rows * rowRise + 3.2;
    const roof = new THREE.Mesh(new THREE.BoxGeometry(axis === 'z' ? (xB + 5) * 2 : roofOut - roofIn, 0.5, axis === 'z' ? roofOut - roofIn : (zB + 5) * 2), new THREE.MeshStandardMaterial({ color: '#121824', roughness: 1 }));
    roof.position.set(axis === 'z' ? 0 : sign * (roofIn + roofOut) / 2, roofY, axis === 'z' ? sign * (roofIn + roofOut) / 2 : 0);
    scene.add(roof);
  };
  addStand('z', 1); addStand('z', -1); addStand('x', 1); addStand('x', -1);
  // crowd: one instanced mesh per colour + heads
  const buckets: number[][] = crowdCols.map(() => []);
  crowdCol.forEach((ci, i) => buckets[ci].push(i));
  const mtx = new THREE.Matrix4();
  buckets.forEach((idxs, ci) => {
    if (!idxs.length) return;
    const inst = new THREE.InstancedMesh(crowdGeo, seatMat[ci], idxs.length);
    idxs.forEach((idx, k) => {
      const p = crowdPos[idx];
      mtx.makeTranslation(p.x, p.y + 0.3, p.z);
      inst.setMatrixAt(k, mtx);
    });
    inst.instanceMatrix.needsUpdate = true;
    scene.add(inst);
  });
  const heads = new THREE.InstancedMesh(headGeo, headMat, crowdPos.length);
  crowdPos.forEach((p, i) => { mtx.makeTranslation(p.x, p.y + 0.78, p.z); heads.setMatrixAt(i, mtx); });
  heads.instanceMatrix.needsUpdate = true;
  scene.add(heads);

  // floodlight pylons
  const poleMat = new THREE.MeshStandardMaterial({ color: '#2a3242', roughness: 0.7, metalness: 0.4 });
  const lampMat = new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#fff6d8', emissiveIntensity: 2.4 });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const px = sx * (xB + 6), pz = sz * (zB + 6);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.45, 26, 10), poleMat);
    pole.position.set(px, 13, pz); pole.castShadow = true;
    scene.add(pole);
    const rig = new THREE.Mesh(new THREE.BoxGeometry(5.2, 1.6, 0.5), lampMat);
    rig.position.set(px, 26.4, pz);
    rig.lookAt(0, 0, 0);
    scene.add(rig);
  }

  const digitTex = digitTexture();

  return {
    renderer, scene, camera, digitTex,
    render: () => renderer.render(scene, camera),
    resize: (w: number, h: number) => {
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    },
    dispose: () => { renderer.dispose(); },
  };
}

// ---------- players ----------
function shirtCanvas(club: Club, num: number, side: 'front' | 'back'): THREE.CanvasTexture {
  const W = 256, H = 256;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d')!;
  g.fillStyle = club.c1; g.fillRect(0, 0, W, H);
  if (club.pattern === 'stripes') {
    g.fillStyle = club.c2;
    for (let i = 0; i < 7; i += 2) g.fillRect((i * W) / 7, 0, W / 7, H);
  } else if (club.pattern === 'hoops') {
    g.fillStyle = club.c2;
    for (let i = 0; i < 7; i += 2) g.fillRect(0, (i * H) / 7, W, H / 7);
  } else if (club.pattern === 'sash') {
    g.save(); g.translate(W / 2, H / 2); g.rotate(-0.7); g.fillStyle = club.c2; g.fillRect(-W, -H * 0.11, W * 2, H * 0.22); g.restore();
  } else if (club.pattern === 'halves') {
    g.fillStyle = club.c2; g.fillRect(W / 2, 0, W / 2, H);
  }
  // shading at the sides so the flat box reads as fabric
  const grad = g.createLinearGradient(0, 0, W, 0);
  grad.addColorStop(0, 'rgba(0,0,0,.35)'); grad.addColorStop(0.18, 'rgba(0,0,0,0)');
  grad.addColorStop(0.82, 'rgba(0,0,0,0)'); grad.addColorStop(1, 'rgba(0,0,0,.35)');
  g.fillStyle = grad; g.fillRect(0, 0, W, H);
  // collar
  g.fillStyle = club.c3;
  g.beginPath(); g.ellipse(W / 2, 8, W * 0.16, H * 0.06, 0, 0, Math.PI * 2); g.fill();
  if (side === 'front') {
    drawCrest(g, club, W * 0.26, H * 0.28, W * 0.3);
    // sponsor mark
    g.fillStyle = 'rgba(255,255,255,.92)';
    g.font = `bold ${W * 0.13}px system-ui, sans-serif`;
    g.textAlign = 'center';
    g.fillText('ZV', W / 2, H * 0.52);
    g.font = `bold ${W * 0.05}px system-ui, sans-serif`;
    g.fillText('FOOTBALL', W / 2, H * 0.6);
  } else {
    g.fillStyle = club.c3;
    g.font = `bold ${H * 0.42}px system-ui, sans-serif`;
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(String(num), W / 2, H * 0.45);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

export function makeShirtMats(club: Club, num: number): THREE.Material[] {
  const base = new THREE.MeshStandardMaterial({ color: club.c1, roughness: 0.78 });
  const front = new THREE.MeshStandardMaterial({ map: shirtCanvas(club, num, 'front'), roughness: 0.78 });
  const back = new THREE.MeshStandardMaterial({ map: shirtCanvas(club, num, 'back'), roughness: 0.78 });
  // BoxGeometry material order: +x, -x, +y, -y, +z, -z
  return [base, base, base, base, front, back];
}

export type Player3D = {
  group: THREE.Group;
  pelvis: THREE.Object3D;
  torso: THREE.Object3D;
  head: THREE.Object3D;
  hair: THREE.Object3D;
  arms: THREE.Object3D[];
  fores: THREE.Object3D[];
  thighs: THREE.Object3D[];
  shins: THREE.Object3D[];
  feet: THREE.Object3D[];
  numMeshes: THREE.Mesh[];
  marker: THREE.Mesh;
};

const G = {
  box: new THREE.BoxGeometry(1, 1, 1),
  sphere: new THREE.SphereGeometry(1, 14, 10),
  cyl: new THREE.CylinderGeometry(1, 1, 1, 10),
  plane: new THREE.PlaneGeometry(1, 1),
};

export function makePlayer(clubId: string, num: number, skin: string, hair: string, digitTex: THREE.Texture): Player3D {
  const club = CLUBS[clubId] || ZV_CLUB;
  const shirtMats = makeShirtMats(club, num);
  const shirt = shirtMats[4];
  const shirt2 = new THREE.MeshStandardMaterial({ color: club.c1, roughness: 0.8 });
  const shorts = new THREE.MeshStandardMaterial({ color: new THREE.Color(club.c2), roughness: 0.8 });
  const sock = new THREE.MeshStandardMaterial({ color: new THREE.Color(club.c1), roughness: 0.8 });
  const skinMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(skin), roughness: 0.65 });
  const hairMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(hair), roughness: 0.9 });
  const bootMat = new THREE.MeshStandardMaterial({ color: '#101010', roughness: 0.5, metalness: 0.2 });
  const numMat = new THREE.MeshBasicMaterial({ map: digitTex, transparent: true });

  const mk = (geo: THREE.BufferGeometry, mat: THREE.Material, parent: THREE.Object3D, sx: number, sy: number, sz: number, px = 0, py = 0, pz = 0) => {
    const m = new THREE.Mesh(geo, mat);
    m.scale.set(sx, sy, sz);
    m.position.set(px, py, pz);
    m.castShadow = true;
    parent.add(m);
    return m;
  };

  const group = new THREE.Group();
  const pelvis = new THREE.Object3D();
  pelvis.position.y = 0.92;
  group.add(pelvis);

  // shorts + torso
  mk(G.box, shorts, pelvis, 0.4, 0.26, 0.27, 0, -0.05, 0);
  const torso = new THREE.Object3D();
  torso.position.y = 0.0;
  pelvis.add(torso);
  const torsoMesh = new THREE.Mesh(G.box, shirtMats);
  torsoMesh.scale.set(0.42, 0.55, 0.25);
  torsoMesh.position.set(0, 0.28, 0);
  torsoMesh.castShadow = true;
  torso.add(torsoMesh);
  // chest shading panel + shoulders
  mk(G.box, shirt2, torso, 0.44, 0.1, 0.26, 0, 0.52, 0);
  // collar
  mk(G.cyl, skinMat, torso, 0.07, 0.1, 0.07, 0, 0.57, 0);
  // number on the back
  const s = String(Math.abs(Math.round(num)) || 1);
  const numMeshes: THREE.Mesh[] = [];
  for (let i = 0; i < s.length; i++) {
    const d = parseInt(s[i], 10);
    const geo = new THREE.PlaneGeometry(0.19, 0.24);
    const uv = geo.attributes.uv as THREE.BufferAttribute;
    const u0 = (d % 5) * 0.2, v1 = 1 - Math.floor(d / 5) * 0.5, v0 = v1 - 0.5;
    uv.setXY(0, u0, v0); uv.setXY(1, u0 + 0.2, v0); uv.setXY(2, u0, v1); uv.setXY(3, u0 + 0.2, v1);
    uv.needsUpdate = true;
    const m = new THREE.Mesh(geo, numMat);
    m.position.set(s.length === 1 ? 0 : i === 0 ? 0.105 : -0.105, 0.3, -0.132);
    m.rotation.y = Math.PI;
    torso.add(m);
    numMeshes.push(m);
  }
  // head + hair
  const head = new THREE.Object3D();
  head.position.y = 0.68;
  torso.add(head);
  mk(G.sphere, skinMat, head, 0.145, 0.165, 0.15, 0, 0.02, 0);
  const hairM = mk(G.sphere, hairMat, head, 0.152, 0.12, 0.157, 0, 0.075, -0.005);
  // arms
  const arms: THREE.Object3D[] = [], fores: THREE.Object3D[] = [];
  for (let i = 0; i < 2; i++) {
    const sgn = i === 0 ? 1 : -1;
    const shoulder = new THREE.Object3D();
    shoulder.position.set(sgn * 0.255, 0.47, 0);
    torso.add(shoulder);
    mk(G.box, shirt2, shoulder, 0.115, 0.15, 0.13, 0, -0.07, 0);
    const upper = new THREE.Object3D();
    shoulder.add(upper);
    mk(G.cyl, skinMat, upper, 0.055, 0.26, 0.055, 0, -0.28, 0);
    const fore = new THREE.Object3D();
    fore.position.y = -0.28;
    upper.add(fore);
    mk(G.cyl, skinMat, fore, 0.05, 0.24, 0.05, 0, -0.12, 0);
    arms.push(upper); fores.push(fore);
  }
  // legs
  const thighs: THREE.Object3D[] = [], shins: THREE.Object3D[] = [], feet: THREE.Object3D[] = [];
  for (let i = 0; i < 2; i++) {
    const sgn = i === 0 ? 1 : -1;
    const hip = new THREE.Object3D();
    hip.position.set(sgn * 0.115, -0.1, 0);
    pelvis.add(hip);
    mk(G.cyl, skinMat, hip, 0.078, 0.4, 0.078, 0, -0.2, 0);
    const knee = new THREE.Object3D();
    knee.position.y = -0.4;
    hip.add(knee);
    mk(G.cyl, sock, knee, 0.068, 0.4, 0.068, 0, -0.2, 0);
    const ankle = new THREE.Object3D();
    ankle.position.y = -0.4;
    knee.add(ankle);
    mk(G.box, bootMat, ankle, 0.13, 0.075, 0.26, 0, -0.02, 0.05);
    thighs.push(hip); shins.push(knee); feet.push(ankle);
  }
  // selection marker
  const marker = new THREE.Mesh(new THREE.RingGeometry(0.52, 0.66, 24), new THREE.MeshBasicMaterial({ color: '#ffd447', transparent: true, opacity: 0.9, side: THREE.DoubleSide }));
  marker.rotation.x = -Math.PI / 2;
  marker.position.y = 0.02;
  marker.visible = false;
  group.add(marker);

  return { group, pelvis, torso, head, hair: hairM, arms, fores, thighs, shins, feet, numMeshes, marker };
}
