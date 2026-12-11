// @ts-nocheck
import { clamp, lerp, damp, TAU, angDiff, col } from './core';
import { buildScene, makePlayer, Scene3D } from './t3';
import * as THREE from 'three';
import { buildStadium, buildParts, drawPlayer, drawShadow, restPose, PITCH_X, PITCH_Z, GOAL_HALF, GOAL_H, Kits } from './world';
import { Sound } from './audio';

type Ent = {
  team: number; role: string; p: any;
  x: number; z: number; vx: number; vz: number; yaw: number;
  bx: number; bz: number;
  gait: number; anim: string; animT: number;
  pose: any; cool: number; aiT: number;
  isGK: boolean;
};

export type TeamInfo = { name: string; kits: Kits; players: any[]; kitId?: string };

const FOG = [0.055, 0.075, 0.13];
const FALLBACK = { id: 'x', name: 'لاعب', pos: 'CM', rating: 80, pace: 80, shot: 80, pass: 80, drib: 80, def: 80, phys: 80, nation: 'مصر', num: 8, skin: '#e3b389', hair: '#171008' };

export class Match {
  s3: Scene3D;
  canvas: HTMLCanvasElement;
  sound: Sound;
  ballMesh: any;
  home: TeamInfo;
  away: TeamInfo;
  ents: Ent[] = [];
  ball = { x: 0, y: 0.11, z: 0, vx: 0, vy: 0, vz: 0, spin: 0, rot: 0, curve: 0 };
  owner = -1;
  controlled = 5;
  manualT = 0;
  score = [0, 0];
  clock = 0;
  duration = 180;
  state = 'kickoff';
  stateT = 0;
  msg = '';
  kickoffTeam = 0;
  input = { ix: 0, iz: 0, sprint: false, pass: false, shoot: false, sw: false };
  cam = { x: -16, y: 12, z: 0, tx: 0, ty: 0, tz: 0, shake: 0 };
  running = false;
  raf = 0;
  last = 0;
  hudT = 0;
  onHud: (s: any) => void = () => {};
  idm: any = null;
  goalFlash = 0;
  paused = false;
  batch: any;
  texBatch: any;
  shadowBatch: any;
  lastW = 0;
  lastH = 0;

  constructor(s3: Scene3D, canvas: HTMLCanvasElement, sound: Sound, home: TeamInfo, away: TeamInfo) {
    this.s3 = s3; this.canvas = canvas;
    this.sound = sound; this.home = home; this.away = away;
    this.ballMesh = new THREE.Mesh(new THREE.SphereGeometry(0.115, 18, 14), new THREE.MeshStandardMaterial({ color: '#f7f9ff', roughness: 0.45 }));
    this.ballMesh.castShadow = true;
    s3.scene.add(this.ballMesh);
    this.buildEnts();
    this.resetKickoff(0);
  }

  buildEnts() {
    this.ents = [];
    const bases = [
      { role: 'GK', x: -24, z: 0 },
      { role: 'DEF', x: -15, z: -7 }, { role: 'DEF', x: -15, z: 7 },
      { role: 'MID', x: -5, z: -6 }, { role: 'MID', x: -5, z: 6 },
      { role: 'ATT', x: 7, z: -5 }, { role: 'ATT', x: 7, z: 5 },
    ];
    for (let team = 0; team < 2; team++) {
      const info = team === 0 ? this.home : this.away;
      const sgn = team === 0 ? 1 : -1;
      bases.forEach((b, i) => {
        const p = (info.players && (info.players[i] || info.players[info.players.length - 1])) || FALLBACK;
        const obj = makePlayer(info.kitId || (team === 0 ? 'zv' : 'city'), (p && p.num) || i + 1, (p && p.skin) || '#e3b389', (p && p.hair) || '#171008', this.s3.digitTex);
        this.s3.scene.add(obj.group);
        this.ents.push({
          obj,
          team, role: b.role, p,
          x: b.x * sgn, z: b.z * sgn, vx: 0, vz: 0, yaw: team === 0 ? Math.PI / 2 : -Math.PI / 2,
          bx: b.x * sgn, bz: b.z * sgn,
          gait: Math.random() * 6, anim: 'run', animT: 0,
          pose: restPose(), cool: 0, aiT: 0, isGK: b.role === 'GK',
        });
      });
    }
  }

  resetKickoff(team: number) {
    this.ents.forEach((e) => {
      e.x = e.bx; e.z = e.bz; e.vx = 0; e.vz = 0; e.anim = 'run'; e.animT = 0;
      e.pose = restPose();
      e.yaw = e.team === 0 ? Math.PI / 2 : -Math.PI / 2;
    });
    this.ball.x = 0; this.ball.z = 0; this.ball.y = 0.11;
    this.ball.vx = 0; this.ball.vy = 0; this.ball.vz = 0;
    this.owner = -1;
    this.kickoffTeam = team;
    this.state = 'kickoff';
    this.stateT = 0;
    this.msg = '';
    this.controlled = team === 0 ? 5 : 5;
    this.cam.x = -42; this.cam.y = 24; this.cam.z = 26;
    this.sound.setCrowd(0.05);
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.last = performance.now();
    this.sound.setCrowd(0.06);
    const tick = (t: number) => {
      if (!this.running) return;
      const dt = Math.min(0.05, Math.max(0.001, (t - this.last) / 1000));
      this.last = t;
      if (!this.paused) this.update(dt);
      this.render();
      this.raf = requestAnimationFrame(tick);
    };
    this.raf = requestAnimationFrame(tick);
  }
  stop() { this.running = false; cancelAnimationFrame(this.raf); this.sound.setCrowd(0.0); }
  setInput(o: any) { Object.assign(this.input, o); }

  maxSpeed(e: Ent) { const p = e.p || FALLBACK; return 6.0 + (p.pace / 99) * 3.1; }

  update(dt: number) {
    if (this.state === 'end') { this.camUpdate(dt); return; }
    this.stateT += dt;
    if (this.state === 'kickoff') {
      this.camUpdate(dt);
      if (this.stateT > 0.9) {
        this.state = 'play';
        const idx = this.kickoffTeam * 7 + 5;
        this.owner = idx;
        this.ents[idx].yaw = this.kickoffTeam === 0 ? Math.PI / 2 : -Math.PI / 2;
      }
      this.animAll(dt);
      this.updateHud(dt);
      return;
    }
    if (this.state === 'goal') {
      this.goalFlash = Math.max(0, this.goalFlash - dt);
      this.animAll(dt);
      this.camGoal(dt);
      if (this.stateT > 3.2) { this.resetKickoff(1 - this.kickoffTeam); }
      this.updateHud(dt);
      return;
    }
    if (this.state === 'restart') {
      this.animAll(dt);
      this.camUpdate(dt);
      if (this.stateT > 0.85) { this.state = 'play'; this.stateT = 0; }
      this.updateHud(dt);
      return;
    }
    // play
    this.clock += dt;
    const near = Math.max(0, 1 - Math.abs(this.ball.x) / PITCH_X);
    this.sound.setCrowd(0.05 + near * 0.12);
    if (this.clock >= this.duration) {
      this.state = 'end';
      this.sound.whistle();
      this.sound.setCrowd(0.1);
      this.onHud({ type: 'end', score: this.score, clock: this.clock });
      return;
    }
    this.ents.forEach((e) => { e.cool = Math.max(0, e.cool - dt); });
    this.humanInput(dt);
    this.ai(dt);
    this.physics(dt);
    this.animAll(dt);
    this.camUpdate(dt);
    this.updateHud(dt);
  }

  humanInput(dt: number) {
    const e = this.ents[this.controlled];
    if (!e) return;
    const ix = this.input.ix, iz = this.input.iz;
    const mv = Math.hypot(ix, iz);
    const sprint = this.input.sprint;
    if (mv > 0.14) {
      const dirx = iz / Math.max(1, mv), dirz = ix / Math.max(1, mv);
      const base = this.maxSpeed(e) * (sprint ? 1.1 : 0.86) * (this.owner === this.controlled ? 0.94 : 1);
      e.vx = damp(e.vx, dirx * base * mv, 9, dt);
      e.vz = damp(e.vz, dirz * base * mv, 9, dt);
      if (Math.hypot(e.vx, e.vz) > 0.4) e.yaw = Math.atan2(e.vx, e.vz);
    } else {
      e.vx = damp(e.vx, 0, 11, dt);
      e.vz = damp(e.vz, 0, 11, dt);
    }
    e.x += e.vx * dt; e.z += e.vz * dt;
    this.clampEnt(e);
    if (this.input.pass) { this.input.pass = false; this.doPass(this.controlled); }
    if (this.input.shoot) { this.input.shoot = false; this.doShoot(this.controlled); }
    if (this.input.sw) { this.input.sw = false; this.switchPlayer(); }
    // keeper catch / auto possession is in physics
  }

  switchPlayer() {
    let best = -1, bd = 1e9;
    for (let i = 0; i < this.ents.length; i++) {
      const e = this.ents[i];
      if (e.team !== 0 || e.isGK) continue;
      if (i === this.controlled) continue;
      const d = Math.hypot(e.x - this.ball.x, e.z - this.ball.z);
      if (d < bd) { bd = d; best = i; }
    }
    if (best >= 0) { this.controlled = best; this.manualT = 1.6; }
  }

  nearestOfTeam(team: number, x: number, z: number, skipGK = true) {
    let best = -1, bd = 1e9;
    this.ents.forEach((e, i) => {
      if (e.team !== team) return;
      if (skipGK && e.isGK) return;
      const d = Math.hypot(e.x - x, e.z - z);
      if (d < bd) { bd = d; best = i; }
    });
    return best;
  }

  ai(dt: number) {
    const ball = this.ball;
    // pick the controlled player when the human team does not have the ball
    if (this.owner >= 0 && this.ents[this.owner].team === 0) {
      this.controlled = this.owner;
      this.manualT = 0;
    } else if (this.manualT > 0) {
      this.manualT -= dt;
    } else if (this.owner < 0 || this.ents[this.owner].team === 1) {
      const n = this.nearestOfTeam(0, ball.x, ball.z);
      if (n >= 0) this.controlled = n;
    }
    const chaser = [this.nearestOfTeam(0, ball.x, ball.z), this.nearestOfTeam(1, ball.x, ball.z)];

    this.ents.forEach((e, i) => {
      if (i === this.controlled && e.team === 0) return; // human drives this one
      const dir = e.team === 0 ? 1 : -1;
      const hasBall = this.owner >= 0 && this.ents[this.owner].team === e.team;
      let tx = e.bx, tz = e.bz, spd = 1;
      if (e.isGK) {
        const gx = -dir * (PITCH_X - 1.4);
        tx = gx;
        tz = clamp(ball.z * 0.5, -GOAL_HALF + 0.8, GOAL_HALF - 0.8);
        if (Math.hypot(ball.x - gx, ball.z - tz) < 7 && (!hasBall)) { tx = gx + dir * 2.2; }
        spd = 1.1;
        this.moveEnt(e, tx, tz, spd, dt);
        return;
      }
      if (this.owner === i) {
        // dribble toward goal, avoiding the nearest defender
        const gx = dir * PITCH_X;
        let tz2 = 0;
        let nd = 1e9, nz = 0;
        this.ents.forEach((o) => {
          if (o.team === e.team) return;
          const d = Math.hypot(o.x - e.x, o.z - e.z);
          if (d < nd) { nd = d; nz = o.z; }
        });
        const avoid = e.z > nz ? 1 : -1;
        tz2 = clamp(e.z + avoid * (nd < 4 ? 3.2 : 0.6), -PITCH_Z + 2, PITCH_Z - 2);
        const txx = gx + (Math.abs(e.z) > 10 ? (0 - e.z) * 0.3 : 0);
        this.moveEnt(e, txx, tz2, 0.92, dt);
        this.aiOwner(e, dt);
        return;
      }
      if (chaser[e.team] === i && !hasBall) {
        const lead = 0.18;
        this.moveEnt(e, ball.x + ball.vx * lead, ball.z + ball.vz * lead, 1.0, dt);
        return;
      }
      // formation with ball-side shift
      tx = e.bx + dir * (hasBall ? 4.5 : -1.5);
      tz = e.bz + (ball.z - e.bz) * 0.24;
      tx += (ball.x - e.bx) * 0.16;
      tz = clamp(tz, -PITCH_Z + 1.5, PITCH_Z - 1.5);
      if (hasBall && (e.role === 'ATT')) tx += dir * 3;
      this.moveEnt(e, tx, tz, 0.82, dt);
    });
  }

  aiOwner(e: Ent, dt: number) {
    e.aiT -= dt;
    if (e.aiT > 0) return;
    e.aiT = 0.14;
    const dir = e.team === 0 ? 1 : -1;
    const gx = dir * PITCH_X;
    const dGoal = Math.hypot(gx - e.x, e.z);
    let press = 99;
    this.ents.forEach((o) => {
      if (o.team === e.team) return;
      press = Math.min(press, Math.hypot(o.x - e.x, o.z - e.z));
    });
    const shootChance = dGoal < 17 ? 0.55 : dGoal < 24 ? 0.18 : 0;
    if (Math.random() < shootChance) { this.doShoot(this.ents.indexOf(e)); return; }
    if (press < 3.0 || Math.random() < 0.02) { this.doPass(this.ents.indexOf(e)); }
  }

  moveEnt(e: Ent, tx: number, tz: number, spd: number, dt: number) {
    const dx = tx - e.x, dz = tz - e.z;
    const d = Math.hypot(dx, dz);
    const max = this.maxSpeed(e) * spd;
    let dvx = 0, dvz = 0;
    if (d > 0.2) { const s = Math.min(max, d * 3.0); dvx = (dx / d) * s; dvz = (dz / d) * s; }
    e.vx = damp(e.vx, dvx, 8, dt);
    e.vz = damp(e.vz, dvz, 8, dt);
    e.x += e.vx * dt; e.z += e.vz * dt;
    const sp = Math.hypot(e.vx, e.vz);
    if (sp > 0.5) e.yaw = Math.atan2(e.vx, e.vz);
    this.clampEnt(e);
  }

  clampEnt(e: Ent) {
    e.x = clamp(e.x, -PITCH_X - 2, PITCH_X + 2);
    e.z = clamp(e.z, -PITCH_Z - 2, PITCH_Z + 2);
  }

  doPass(idx: number) {
    const e = this.ents[idx];
    if (!e) return;
    const dir = e.team === 0 ? 1 : -1;
    const aimX = this.input.ix, aimZ = this.input.iz;
    let best = -1, bestScore = -1e9, btx = 0, btz = 0;
    this.ents.forEach((t, i) => {
      if (t.team !== e.team || i === idx) return;
      if (t.isGK) return;
      const dx = t.x - e.x, dz = t.z - e.z;
      const d = Math.hypot(dx, dz);
      if (d < 2.2 || d > 32) return;
      let op = 99;
      this.ents.forEach((o) => { if (o.team !== e.team) op = Math.min(op, Math.hypot(o.x - t.x, o.z - t.z)); });
      const align = Math.hypot(aimX, aimZ) > 0.2 ? (dx * aimZ + dz * aimX) / d : 0.2;
      const fwd = (dx * dir) / 30;
      const score = align * 5 + fwd * 4 + Math.min(op, 9) * 0.55 - d * 0.1;
      if (score > bestScore) { bestScore = score; best = i; btx = t.x + t.vx * 0.25; btz = t.z + t.vz * 0.25; }
    });
    if (best < 0) return;
    const dx = btx - e.x, dz = btz - e.z, d = Math.hypot(dx, dz) || 1;
    const speed = clamp(d * 1.35, 10, 26);
    this.ball.vx = (dx / d) * speed;
    this.ball.vz = (dz / d) * speed;
    this.ball.vy = 0.4;
    this.ball.y = 0.14;
    e.cool = 0.3;
    this.owner = -1;
    this.sound.pass();
    e.anim = 'kick'; e.animT = 0;
  }

  doShoot(idx: number) {
    const e = this.ents[idx];
    if (!e) return;
    const dir = e.team === 0 ? 1 : -1;
    const gx = dir * PITCH_X;
    const tz = clamp((Math.random() - 0.5) * GOAL_HALF * 1.5, -GOAL_HALF + 0.5, GOAL_HALF - 0.5);
    const dx = gx - e.x, dz = tz - e.z, d = Math.hypot(dx, dz) || 1;
    const acc = 0.86 + (e.p.shot / 99) * 0.2;
    const power = clamp(19 + (e.p.shot / 99) * 13, 19, 33) * (0.94 + Math.random() * 0.12);
    this.ball.vx = (dx / d) * power * acc;
    this.ball.vz = (dz / d) * power * acc;
    this.ball.curve = (Math.random() - 0.5) * 0.9 * (0.4 + e.p.drib / 140);
    this.ball.vy = clamp(d * 0.06, 0.8, 3.6) * (0.8 + Math.random() * 0.4);
    this.ball.y = 0.18;
    e.cool = 0.35;
    this.owner = -1;
    e.anim = 'kick'; e.animT = 0;
    this.sound.kick(1);
    if (e.team === 0) this.sound.speak('تسديدة!');
  }

  physics(dt: number) {
    const b = this.ball;
    // possession
    if (this.owner >= 0) {
      const e = this.ents[this.owner];
      const dd = Math.hypot(b.x - e.x, b.z - e.z);
      if (e.cool > 0 || dd > 2.0) this.owner = -1;
      else {
        const fx = Math.sin(e.yaw), fz = Math.cos(e.yaw);
        b.x = e.x + fx * 0.46; b.z = e.z + fz * 0.46; b.y = 0.11;
        b.vx = e.vx; b.vz = e.vz; b.vy = 0;
        b.rot += Math.hypot(e.vx, e.vz) * dt * 2;
        return;
      }
    }
    // free ball
    b.vy -= 15 * dt;
    if (b.curve && b.y > 0.2) {
      const sp = Math.hypot(b.vx, b.vz) || 1;
      const cx = -b.vz / sp, cz = b.vx / sp;
      b.vx += cx * b.curve * dt * 9;
      b.vz += cz * b.curve * dt * 9;
      b.curve *= 1 - dt * 0.9;
    }
    b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt;
    if (b.y < 0.11) {
      b.y = 0.11;
      if (Math.abs(b.vy) > 1.4) { b.vy = -b.vy * 0.52; this.sound.burst(300, 1.2, 0.08, 0.07); }
      else b.vy = 0;
      const fr = Math.exp(-1.35 * dt);
      b.vx *= fr; b.vz *= fr;
      if (Math.hypot(b.vx, b.vz) < 0.25) { b.vx = 0; b.vz = 0; }
    }
    b.rot += Math.hypot(b.vx, b.vz) * dt * 2.4;
    // keepers
    this.ents.forEach((e, i) => {
      if (!e.isGK) return;
      const dir = e.team === 0 ? 1 : -1;
      const gx = dir * PITCH_X;
      const toGoal = (gx - b.x) * dir;
      if (toGoal > 0 && toGoal < 20 && Math.abs(b.vz) > 5 && e.anim !== 'dive') {
        const tHit = Math.abs((gx - b.x) / (b.vx || 0.01));
        if (tHit < 1.1) {
          const predZ = b.z + b.vz * tHit;
          if (Math.abs(predZ) < GOAL_HALF + 1.8) {
            e.anim = 'dive'; e.animT = 0;
            e.pose.roll = (predZ > e.z ? 1 : -1) * 1.1;
            e.pose.y = 0.4;
            e.vz = clamp((predZ - e.z) * 5, -9, 9);
          }
        }
      }
      const dd = Math.hypot(b.x - e.x, b.z - e.z);
      const reach = e.anim === 'dive' ? 1.85 : 1.35;
      if (dd < reach && b.y < 2.4 && Math.hypot(b.vx, b.vz) < 34) {
        this.owner = i; e.cool = 0; this.sound.save();
        if (e.team === 1) this.sound.speak('إنقاذ من الحارس');
        setTimeout(() => { if (this.owner === i) { e.aiT = 0; this.owner = -1; const dir = e.team === 0 ? 1 : -1; b.vx = dir * 14; b.vz = (Math.random() - 0.5) * 10; b.vy = 3; b.y = 0.5; e.cool = 0.4; } }, 900);
      }
    });
    // tackles / interception
    if (this.owner < 0 && Math.hypot(b.vx, b.vz) < 20) {
      let best = -1, bd = 0.95;
      this.ents.forEach((e, i) => {
        if (e.cool > 0 || e.isGK) return;
        const d = Math.hypot(b.x - e.x, b.z - e.z);
        if (d < bd) { bd = d; best = i; }
      });
      if (best >= 0 && b.y < 1.6) { this.owner = best; }
    }
    // goals / out
    if (b.x > PITCH_X || b.x < -PITCH_X) {
      const side = b.x > 0 ? 0 : 1;
      if (Math.abs(b.z) < GOAL_HALF && b.y < GOAL_H && Math.abs(b.x) < PITCH_X + 2.4) {
        this.scoreGoal(side);
      } else if (Math.abs(b.x) > PITCH_X + 2.2) {
        this.throwIn(-Math.sign(b.x) * (PITCH_X - 0.6), clamp(b.z, -PITCH_Z + 0.5, PITCH_Z - 0.5), side === 0 ? 1 : 0);
      }
    } else if (Math.abs(b.z) > PITCH_Z + 1.4) {
      this.throwIn(clamp(b.x, -PITCH_X + 1, PITCH_X - 1), Math.sign(b.z) * (PITCH_Z - 0.6), this.owner >= 0 ? 1 - this.ents[this.owner].team : 0);
    }
  }

  scoreGoal(side: number) {
    this.score[side]++;
    this.state = 'goal';
    this.stateT = 0;
    this.goalFlash = 1;
    this.sound.cheer();
    this.sound.speak('جوووووول!', true);
    this.onHud({ type: 'goal', side, score: this.score });
    const scorer = this.owner >= 0 ? this.ents[this.owner] : null;
    if (scorer) { scorer.anim = 'celebrate'; scorer.animT = 0; }
    this.kickoffTeam = 1 - side;
  }

  throwIn(x: number, z: number, team: number) {
    this.state = 'restart';
    this.stateT = 0;
    this.ball.x = x; this.ball.z = z; this.ball.y = 0.11;
    this.ball.vx = 0; this.ball.vy = 0; this.ball.vz = 0;
    this.owner = -1;
    this.msg = team === 0 ? 'الكرة لك' : 'الكرة للخصم';
    const n = this.nearestOfTeam(team, x, z, false);
    if (n >= 0) {
      const e = this.ents[n];
      e.x = x - (team === 0 ? 1 : -1) * 0.8; e.z = z;
      this.owner = n;
    }
    this.sound.whistle();
  }

  animAll(dt: number) {
    this.ents.forEach((e) => {
      if (e.anim === 'dive') { e.animT += dt; if (e.animT > 0.9) { e.anim = 'run'; e.pose.roll = 0; e.pose.y = 0; } }
      const sp = Math.hypot(e.vx, e.vz);
      e.gait += dt * (2.2 + sp * 0.9);
      if (e.anim === 'kick') { e.animT += dt; if (e.animT > 0.42) e.anim = 'run'; }
      else if (e.anim === 'celebrate') { e.animT += dt; if (e.animT > 2.4) e.anim = 'run'; }
      this.poseFor(e, sp);
    });
  }

  poseFor(e: Ent, sp: number) {
    const p = e.pose;
    const run = clamp(sp / 7.2, 0, 1.25);
    if (e.anim === 'kick') {
      const t = e.animT / 0.42;
      const swing = t < 0.35 ? lerp(0, -0.9, t / 0.35) : lerp(-0.9, 1.15, (t - 0.35) / 0.65);
      p.thigh[1] = swing; p.knee[1] = t < 0.35 ? 1.5 : 0.25;
      p.thigh[0] = -swing * 0.25; p.knee[0] = 0.35;
      p.arm[0] = -0.9; p.arm[1] = 0.7; p.armRoll[0] = 0.5; p.armRoll[1] = -0.5;
      p.pelvis = 0.1; p.y = 0; p.roll = 0; p.pitch = 0;
      return;
    }
    if (e.anim === 'celebrate') {
      const t = e.animT;
      p.arm[0] = -2.5; p.arm[1] = -2.5; p.armRoll[0] = 0.5; p.armRoll[1] = -0.5;
      p.elbow[0] = 0.3; p.elbow[1] = 0.3;
      p.y = Math.abs(Math.sin(t * 6)) * 0.35;
      p.thigh[0] = 0.2; p.thigh[1] = -0.2; p.knee[0] = 0.3; p.knee[1] = 0.3;
      p.pelvis = -0.1; p.pitch = 0; p.roll = 0;
      return;
    }
    const ph = e.gait;
    p.thigh[0] = 0.8 * Math.sin(ph) * run;
    p.thigh[1] = 0.8 * Math.sin(ph + Math.PI) * run;
    p.knee[0] = clamp(0.25 + 1.0 * Math.max(0, Math.sin(ph + 2.3)) * run, 0, 1.9);
    p.knee[1] = clamp(0.25 + 1.0 * Math.max(0, Math.sin(ph + Math.PI + 2.3)) * run, 0, 1.9);
    p.foot[0] = -0.2 * run; p.foot[1] = -0.2 * run;
    p.arm[0] = -0.75 * Math.sin(ph) * run - 0.1;
    p.arm[1] = -0.75 * Math.sin(ph + Math.PI) * run - 0.1;
    p.armRoll[0] = 0.16 + 0.1 * run; p.armRoll[1] = -0.16 - 0.1 * run;
    p.elbow[0] = 0.55 + 0.3 * run; p.elbow[1] = 0.55 + 0.3 * run;
    p.pelvis = 0.05 + 0.2 * run;
    p.y = 0.035 * Math.abs(Math.sin(ph)) * run;
    p.head = -0.05 * run;
    p.pitch = 0; p.roll = 0;
  }

  camUpdate(dt: number) {
    const b = this.ball;
    const targetX = b.x + 5;
    const camX = clamp(b.x - 14.5, -PITCH_X - 4, PITCH_X - 8);
    const camY = 8.8 + Math.min(3.5, Math.hypot(b.vx, b.vz) * 0.05);
    const camZ = clamp(b.z * 0.62, -10, 10);
    this.cam.x = damp(this.cam.x, camX, 3.4, dt);
    this.cam.y = damp(this.cam.y, camY, 3.0, dt);
    this.cam.z = damp(this.cam.z, camZ, 3.2, dt);
    this.cam.tx = damp(this.cam.tx, targetX, 4.2, dt);
    this.cam.ty = damp(this.cam.ty, 1.0, 4, dt);
    this.cam.tz = damp(this.cam.tz, b.z * 0.85, 4.2, dt);
  }

  camGoal(dt: number) {
    const b = this.ball;
    const t = this.stateT;
    const side = b.x > 0 ? 1 : -1;
    const ang = Math.sin(t * 0.9) * 0.7;
    const cx = b.x - side * 10;
    const cz = b.z + Math.sin(ang) * 7;
    this.cam.x = damp(this.cam.x, cx, 2.2, dt);
    this.cam.y = damp(this.cam.y, 4.6, 2.2, dt);
    this.cam.z = damp(this.cam.z, cz, 2.2, dt);
    this.cam.tx = damp(this.cam.tx, b.x, 5, dt);
    this.cam.ty = damp(this.cam.ty, 1.2, 5, dt);
    this.cam.tz = damp(this.cam.tz, b.z, 5, dt);
  }

  updateHud(dt: number) {
    this.hudT -= dt;
    if (this.hudT > 0) return;
    this.hudT = 0.12;
    const owner = this.owner >= 0 ? this.ents[this.owner] : null;
    this.onHud({
      type: 'tick', clock: this.clock, duration: this.duration, score: this.score,
      state: this.state, msg: this.msg,
      ownerName: owner && owner.p ? owner.p.name : '', ownerTeam: owner ? owner.team : -1,
      controlledName: this.ents[this.controlled] && this.ents[this.controlled].p ? this.ents[this.controlled].p.name : '',
    });
  }

  render() {
    const s3 = this.s3;
    const c = this.canvas;
    const w = c.clientWidth || 640, h = c.clientHeight || 360;
    if (w !== this.lastW || h !== this.lastH) {
      s3.resize(w, h);
      this.lastW = w; this.lastH = h;
    }
    if (this.idle) {
      const t = performance.now() / 1000;
      const d = Math.sin(t * 0.12) * 4;
      this.cam.x = -26 + d;
      this.cam.y = 17.5;
      this.cam.z = 24 - d * 0.5;
      this.cam.tx = 2; this.cam.ty = 0.8; this.cam.tz = -2;
    }
    const cam = s3.camera;
    cam.position.set(this.cam.x, this.cam.y, this.cam.z);
    cam.lookAt(this.cam.tx, this.cam.ty, this.cam.tz);
    const aspect = w / h;
    cam.fov = aspect > 2.3 ? 30 : aspect > 1.7 ? 34 : aspect > 1.15 ? 42 : 52;
    cam.updateProjectionMatrix();
    this.ents.forEach((e, i) => {
      const o = e.obj;
      if (!o) return;
      o.group.position.set(e.x, 0, e.z);
      o.group.rotation.set(e.pose.pitch, e.yaw, e.pose.roll);
      o.pelvis.position.y = 0.92 + e.pose.y;
      o.pelvis.rotation.x = e.pose.pelvis;
      o.head.rotation.x = e.pose.head;
      for (let k = 0; k < 2; k++) {
        const sgn = k === 0 ? 1 : -1;
        o.arms[k].rotation.set(e.pose.arm[k], 0, sgn * e.pose.armRoll[k]);
        o.fores[k].rotation.x = e.pose.elbow[k];
        o.thighs[k].rotation.set(e.pose.thigh[k], 0, sgn * e.pose.thighRoll[k]);
        o.shins[k].rotation.x = e.pose.knee[k];
        o.feet[k].rotation.x = e.pose.foot[k];
      }
      o.marker.visible = i === this.controlled && !this.idle;
    });
    this.ballMesh.position.set(this.ball.x, this.ball.y, this.ball.z);
    this.ballMesh.rotation.x = this.ball.rot;
    s3.render();
  }
}
