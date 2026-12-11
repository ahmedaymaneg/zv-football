// @ts-nocheck
import { Geo, GL, Mesh, Batch, Mat4, Col, col, shade, m4new, m4compose, m4mul, m4id, uvDigit, UV_BOARD_1, UV_BOARD_2, clamp, lerp, TAU } from './core';

export const PITCH_X = 26;   // half length
export const PITCH_Z = 17;   // half width
export const GOAL_HALF = 3.66;
export const GOAL_H = 2.44;

export type Kits = { shirt: Col; shorts: Col; sock: Col; number: Col };

export type Stadium = {
  world: Mesh;
  sky: Mesh;
};

export function buildStadium(gl: GL): Stadium {
  const g = new Geo();
  const grassDark = col('#226b3d');
  const grassLight = col('#277a46');
  const line = col('#e8f4ea');
  const concrete = col('#2a2f3a');
  const concreteDark = col('#1c212a');
  const seat: Col[] = [col('#26364f'), col('#1f2a3d'), col('#2d3d57'), col('#334a63'), col('#5b2b2b'), col('#4a4a52'), col('#2b4a3a')];

  // pitch base
  g.box(0, -0.5, 0, (PITCH_X + 5) * 2, 1, (PITCH_Z + 4) * 2, grassDark);
  // mowing stripes along X
  const stripes = 13;
  for (let i = 0; i < stripes; i++) {
    const x0 = -PITCH_X - 2 + (i * (PITCH_X * 2 + 4)) / stripes;
    const x1 = x0 + (PITCH_X * 2 + 4) / stripes;
    g.rect(x0, -PITCH_Z - 1.6, x1, PITCH_Z + 1.6, 0.005, i % 2 ? grassLight : grassDark);
  }
  // white markings
  const L = 0.16;
  g.rect(-PITCH_X, -PITCH_Z, PITCH_X, -PITCH_Z + L, 0.012, line);
  g.rect(-PITCH_X, PITCH_Z - L, PITCH_X, PITCH_Z, 0.012, line);
  g.rect(-PITCH_X, -PITCH_Z, -PITCH_X + L, PITCH_Z, 0.012, line);
  g.rect(PITCH_X - L, -PITCH_Z, PITCH_X, PITCH_Z, 0.012, line);
  g.rect(-L / 2, -PITCH_Z, L / 2, PITCH_Z, 0.012, line);
  g.ring(0, 0.012, 0, 6.85, 6.97, line, 40);
  g.disc(0, 0.012, 0, 0.16, line, 10);
  for (const s of [-1, 1]) {
    const gx = s * PITCH_X;
    // penalty area
    const bx = s > 0 ? gx - 8 : gx;
    g.rect(bx, -11, bx + 8, -11 + L, 0.012, line);
    g.rect(bx, 11 - L, bx + 8, 11, 0.012, line);
    g.rect(s > 0 ? gx - 8 : gx, -11, s > 0 ? gx - 8 + L : gx + L, 11, 0.012, line);
    g.disc(s * (PITCH_X - 6.5), 0.012, 0, 0.15, line, 10);
    // goal area
    const gx2 = s > 0 ? gx - 3 : gx;
    g.rect(gx2, -5.5, gx2 + 3, -5.5 + L, 0.012, line);
    g.rect(gx2, 5.5 - L, gx2 + 3, 5.5, 0.012, line);
    // goal frame
    const postW = 0.12;
    const goalCol = col('#f4f6fb');
    for (const zs of [-1, 1]) {
      g.box(gx + s * 0.05, GOAL_H / 2, zs * GOAL_HALF, postW, GOAL_H, postW, goalCol);
    }
    g.box(gx + s * 0.05, GOAL_H, 0, postW, postW, GOAL_HALF * 2, goalCol);
    // net: simple grid of thin boxes
    const netCol = col('#c9d6e6');
    for (let i = 0; i <= 6; i++) {
      const z = -GOAL_HALF + (i * GOAL_HALF * 2) / 6;
      g.box(gx + s * 1.5, GOAL_H / 2, z, 0.03, GOAL_H, 0.03, netCol);
    }
    for (let i = 0; i <= 4; i++) {
      const y = (i * GOAL_H) / 4;
      g.box(gx + s * 1.5, y, 0, 0.03, 0.03, GOAL_HALF * 2, netCol);
    }
    g.box(gx + s * 1.5, GOAL_H, 0, 0.03, 0.03, GOAL_HALF * 2, netCol);
  }

  // advertising boards (textured quads facing the pitch)
  const bh = 1.1;
  const zB = PITCH_Z + 2.4;
  const xB = PITCH_X + 2.6;
  const panels = 8;
  for (let i = 0; i < panels; i++) {
    const x0 = -xB + (i * xB * 2) / panels;
    const x1 = x0 + (xB * 2) / panels;
    const uv = i % 2 ? UV_BOARD_1 : UV_BOARD_2;
    g.quad([x0, 0, zB], [x1, 0, zB], [x1, bh, zB], [x0, bh, zB], col('#ffffff'), uv);
    g.quad([x1, 0, -zB], [x0, 0, -zB], [x0, bh, -zB], [x1, bh, -zB], col('#ffffff'), uv);
  }
  for (let i = 0; i < 4; i++) {
    const z0 = -zB + (i * zB * 2) / 4;
    const z1 = z0 + (zB * 2) / 4;
    const uv = i % 2 ? UV_BOARD_1 : UV_BOARD_2;
    g.quad([xB, 0, z0], [xB, 0, z1], [xB, bh, z1], [xB, bh, z0], col('#ffffff'), uv);
    g.quad([-xB, 0, z1], [-xB, 0, z0], [-xB, bh, z0], [-xB, bh, z1], col('#ffffff'), uv);
  }
  // board backs / hoarding mass
  g.box(0, 0.55, zB + 0.3, xB * 2, 1.1, 0.5, concreteDark);
  g.box(0, 0.55, -zB - 0.3, xB * 2, 1.1, 0.5, concreteDark);
  g.box(xB + 0.3, 0.55, 0, 0.5, 1.1, zB * 2, concreteDark);
  g.box(-xB - 0.3, 0.55, 0, 0.5, 1.1, zB * 2, concreteDark);

  // stands: stepped rows of seating with crowd blocks
  const buildStand = (axis: 'x' | 'z', sign: number) => {
    const rows = 8;
    const rowDepth = 1.7;
    const rowRise = 0.95;
    const base = 1.4;
    for (let r = 0; r < rows; r++) {
      const y = base + r * rowRise;
      const out = (axis === 'z' ? zB + 1.2 : xB + 1.2) + r * rowDepth;
      const depth = rowDepth;
      const halfLen = axis === 'z' ? xB + 2 : zB + 2;
      const c = r % 2 ? concrete : concreteDark;
      if (axis === 'z') {
        g.box(0, y - rowRise / 2 + 0.35, sign * (out + depth / 2), halfLen * 2, rowRise + 0.7, depth, c);
      } else {
        g.box(sign * (out + depth / 2), y - rowRise / 2 + 0.35, 0, depth, rowRise + 0.7, halfLen * 2, c);
      }
      // crowd
      const seats = axis === 'z' ? 62 : 42;
      for (let s = 0; s < seats; s++) {
        if (Math.random() < 0.1) continue;
        const t = -halfLen + ((s + 0.5) * halfLen * 2) / seats;
        const px = axis === 'z' ? t : sign * (out + depth / 2);
        const pz = axis === 'z' ? sign * (out + depth / 2) : t;
        const k = seat[(Math.random() * seat.length) | 0];
        const h = 0.55 + Math.random() * 0.22;
        g.box(px, y + 0.42 + h / 2, pz, 0.52, h, 0.52, k, shade(k, 1.3));
        g.box(px, y + 0.42 + h + 0.13, pz, 0.3, 0.26, 0.3, col('#c9a07a'));
      }
    }
    // roof
    const roofOut = (axis === 'z' ? zB + 1.2 : xB + 1.2) + rows * rowDepth + 1.5;
    const roofIn = (axis === 'z' ? zB + 1.2 : xB + 1.2) - 1.5;
    const roofY = base + rows * rowRise + 3.4;
    if (axis === 'z') {
      g.box(0, roofY, sign * (roofIn + roofOut) / 2, (xB + 4) * 2, 0.4, roofOut - roofIn, col('#151a24'));
    } else {
      g.box(sign * (roofIn + roofOut) / 2, roofY, 0, roofOut - roofIn, 0.4, (zB + 4) * 2, col('#151a24'));
    }
  };
  buildStand('z', 1); buildStand('z', -1); buildStand('x', 1); buildStand('x', -1);

  // floodlight towers
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const px = sx * (xB + 4), pz = sz * (zB + 4);
    g.box(px, 11, pz, 0.6, 22, 0.6, concrete);
    g.box(px, 22.4, pz, 4.2, 1.4, 0.9, col('#e8eef8'), col('#fdfcf6'));
  }

  // sky dome: gradient box faces far away
  const sky = new Geo();
  const c1 = col('#2b3a5c'), c2 = col('#182238'), c3 = col('#080d1a');
  const R = 240;
  const corners = [[-R,-R],[R,-R],[R,R],[-R,R]];
  for (let i = 0; i < 4; i++) {
    const a = corners[i], b = corners[(i + 1) % 4];
    sky.quad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], 26, b[1]], [a[0], 26, a[1]], c1);
    sky.quad([a[0], 26, a[1]], [b[0], 26, b[1]], [b[0], 70, b[1]], [a[0], 70, a[1]], c2);
    sky.quad([a[0], 70, a[1]], [b[0], 70, b[1]], [b[0], R, b[1]], [a[0], R, a[1]], c3);
  }
  sky.quad([-R, R, -R], [R, R, -R], [R, R, R], [-R, R, R], top);
  return { world: gl.mesh(g), sky: gl.mesh(sky) };
}

// ---------- player model ----------
export type PartMeshes = {
  box: Mesh; down: Mesh; sphere: Mesh; ball: Mesh; ring: Mesh; disc: Mesh; digits: Mesh[];
};

export function buildParts(gl: GL): PartMeshes {
  const box = new Geo(); box.box(0, 0, 0, 1, 1, 1, [1, 1, 1]);
  const down = new Geo(); down.box(0, -0.5, 0, 1, 1, 1, [1, 1, 1]);
  const sphere = new Geo(); sphere.sphere(0, 0, 0, 1, 12, 8, [1, 1, 1]);
  const ball = new Geo(); ball.sphere(0, 0, 0, 1, 16, 11, [1, 1, 1]);
  const ring = new Geo(); ring.ring(0, 0, 0, 0.62, 0.78, [1, 1, 1], 24);
  const disc = new Geo(); disc.disc(0, 0, 0, 1, [1, 1, 1], 20);
  const digits: Mesh[] = [];
  for (let d = 0; d < 10; d++) {
    const q = new Geo();
    const uv = uvDigit(d);
    q.quad([0.5, -0.5, 0], [-0.5, -0.5, 0], [-0.5, 0.5, 0], [0.5, 0.5, 0], [1, 1, 1], uv);
    digits.push(gl.mesh(q));
  }
  return { box: gl.mesh(box), down: gl.mesh(down), sphere: gl.mesh(sphere), ball: gl.mesh(ball), ring: gl.mesh(ring), disc: gl.mesh(disc), digits };
}

export type Pose = {
  y: number; pitch: number; roll: number;
  pelvis: number; head: number;
  thigh: number[]; thighRoll: number[]; knee: number[]; foot: number[];
  arm: number[]; armRoll: number[]; elbow: number[];
};

export const restPose = (): Pose => ({
  y: 0, pitch: 0, roll: 0, pelvis: 0.04, head: 0,
  thigh: [0, 0], thighRoll: [0.06, -0.06], knee: [0.1, 0.1], foot: [0, 0],
  arm: [0.1, -0.1], armRoll: [0.12, -0.12], elbow: [0.35, 0.35],
});

const _m = [m4new(), m4new(), m4new(), m4new(), m4new(), m4new(), m4new(), m4new()];

export function drawPlayer(batch: Batch, texBatch: Batch, parts: PartMeshes, p: any, pose: Pose, skin: Col, kits: Kits, isControlled: boolean) {
  const root = m4new();
  m4compose(root, p.x, p.y || 0, p.z, pose.pitch, p.yaw, pose.roll);
  const pelvis = m4new();
  m4compose(_m[0], 0, 0.9 + pose.y, 0, pose.pelvis, 0, 0);
  m4mul(pelvis, root, _m[0]);
  const B = parts.box.raw, BD = parts.down.raw, SP = parts.sphere.raw;
  const nb = parts.box.count, nbd = parts.down.count, nsp = parts.sphere.count;
  m4compose(_m[1], 0, 0.27, 0, 0, 0, 0, 0.44, 0.58, 0.26);
  m4mul(_m[2], pelvis, _m[1]);
  batch.push(B, nb, _m[2], kits.shirt);
  m4compose(_m[1], 0, -0.06, 0, 0, 0, 0, 0.4, 0.24, 0.26);
  m4mul(_m[2], pelvis, _m[1]);
  batch.push(B, nb, _m[2], kits.shorts);
  const s = String(Math.abs(Math.round(p.num || 0)));
  m4compose(_m[1], 0, 0.3, -0.145, 0, 0, 0, 0.2, 0.26, 1);
  m4mul(_m[2], pelvis, _m[1]);
  for (let i = 0; i < s.length; i++) {
    const d = parseInt(s[i], 10);
    const xo = s.length === 1 ? 0 : (i === 0 ? 0.11 : -0.11);
    m4compose(_m[3], xo, 0, 0, 0, 0, 0, 1, 1, 1);
    m4mul(_m[4], _m[2], _m[3]);
    const dm = parts.digits[d];
    texBatch.push(dm.raw, dm.count, _m[4], kits.number);
  }
  m4compose(_m[1], 0, 0.72, 0.01, pose.head, 0, 0, 0.145, 0.165, 0.15);
  m4mul(_m[2], pelvis, _m[1]);
  batch.push(SP, nsp, _m[2], skin);
  m4compose(_m[1], 0, 0.775, -0.01, 0, 0, 0, 0.15, 0.115, 0.155);
  m4mul(_m[2], pelvis, _m[1]);
  batch.push(SP, nsp, _m[2], p.hair || col('#20160f'));
  for (let i = 0; i < 2; i++) {
    const sgn = i === 0 ? 1 : -1;
    m4compose(_m[1], sgn * 0.26, 0.46, 0, pose.arm[i], 0, sgn * pose.armRoll[i], 0.115, 0.28, 0.115);
    m4mul(_m[2], pelvis, _m[1]);
    batch.push(BD, nbd, _m[2], shade(kits.shirt, 0.95));
    m4compose(_m[1], 0, -0.28, 0, pose.elbow[i], 0, 0, 0.1, 0.26, 0.1);
    m4mul(_m[3], _m[2], _m[1]);
    batch.push(BD, nbd, _m[3], skin);
    m4compose(_m[1], sgn * 0.115, -0.04, 0, pose.thigh[i], 0, sgn * pose.thighRoll[i], 0.155, 0.42, 0.17);
    m4mul(_m[3], pelvis, _m[1]);
    batch.push(BD, nbd, _m[3], skin);
    m4compose(_m[1], 0, -0.42, 0, pose.knee[i], 0, 0, 0.135, 0.4, 0.15);
    m4mul(_m[4], _m[3], _m[1]);
    batch.push(BD, nbd, _m[4], kits.sock);
    m4compose(_m[1], 0, -0.4, 0.04, pose.foot[i], 0, 0, 0.135, 0.085, 0.26);
    m4mul(_m[5], _m[4], _m[1]);
    batch.push(BD, nbd, _m[5], col('#141414'));
  }
  if (isControlled) {
    const r = m4new();
    m4id(r);
    r[12] = p.x; r[13] = 0.035; r[14] = p.z;
    batch.push(parts.ring.raw, parts.ring.count, r, col('#ffd447'));
  }
}

export function drawShadow(batch: Batch, parts: PartMeshes, x: number, z: number, r: number) {
  const m = m4new();
  m4id(m);
  m[0] = r; m[5] = 1; m[10] = r * 0.62;
  m[12] = x; m[13] = 0.02; m[14] = z;
  batch.push(parts.disc.raw, parts.disc.count, m, [0, 0, 0]);
}
