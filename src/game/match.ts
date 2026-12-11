// @ts-nocheck
import { GL, m4new, m4persp, m4lookAt, m4mul, m4id, col, clamp, lerp, damp, TAU, angDiff, Col, Batch } from './core';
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

export type TeamInfo = { name: string; kits: Kits; players: any[] };

const FOG = [0.055, 0.075, 0.13];
const FALLBACK = { id: 'x', name: 'لاعب', pos: 'CM', rating: 80, pace: 80, shot: 80, pass: 80, drib: 80, def: 80, phys: 80, nation: 'مصر', num: 8, skin: '#e3b389', hair: '#171008' };

export class Match {
  gl: GL;
  canvas: HTMLCanvasElement;
  parts: any;
  stadium: any;
  sound: Sound;
  home: TeamInfo;
  away: TeamInfo;
  ents: Ent[] = [];
  ball = { x: 0, y: 0.11, z: 0, vx: 0, vy: 0, vz: 0, spin: 0, rot: 0 };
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
  idm = m4new();
  goalFlash = 0;
  paused = false;
  batch: any;
  texBatch: any;
  shadowBatch: any;
  scale = 1;
  lastRender = 0;
  frames = 0;
  accDt = 0;

  constructor(gl: GL, canvas: HTMLCanvasElement, parts: any, stadium: any, sound: Sound, home: TeamInfo, away: TeamInfo) {
    this.gl = gl; this.canvas = canvas; this.parts = parts; this.stadium = stadium;
    this.sound = sound; this.home = home; this.away = away;
    m4id(this.idm);
    this.batch = new Batch(gl.gl, 60000);
    this.texBatch = new Batch(gl.gl, 12000);
    this.shadowBatch = new Batch(gl.gl, 6000);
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
        this.ents.push({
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
      const dd = Math.hypot(b.x - e.x, b.z - e.z);
      if (dd < 1.35 && b.y < 2.3 && Math.hypot(b.vx, b.vz) < 34) {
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
    const camX = clamp(b.x - 17, -PITCH_X - 5, PITCH_X - 9);
    const camY = 11.5 + Math.min(4, Math.hypot(b.vx, b.vz) * 0.05);
    const camZ = clamp(b.z * 0.6, -11, 11);
    this.cam.x = damp(this.cam.x, camX, 3.4, dt);
    this.cam.y = damp(this.cam.y, camY, 3.0, dt);
    this.cam.z = damp(this.cam.z, camZ, 3.2, dt);
    this.cam.tx = damp(this.cam.tx, targetX, 4.2, dt);
    this.cam.ty = damp(this.cam.ty, 1.2, 4, dt);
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
    const gl = this.gl;
    const now = performance.now();
    if (this.lastRender) {
      const d = now - this.lastRender;
      this.frames++;
      this.accDt += d;
      if (this.frames >= 40) {
        const avg = this.accDt / this.frames;
        if (avg > 27 && this.scale > 0.62) this.scale = Math.max(0.6, this.scale - 0.12);
        else if (avg < 17 && this.scale < 1) this.scale = Math.min(1, this.scale + 0.06);
        this.frames = 0; this.accDt = 0;
      }
    }
    this.lastRender = now;
    if (this.idle) {
      const t = performance.now() / 1000;
      const d = Math.sin(t * 0.12) * 4;
      this.cam.x = -26 + d;
      this.cam.y = 17.5;
      this.cam.z = 24 - d * 0.5;
      this.cam.tx = 2; this.cam.ty = 0.8; this.cam.tz = -2;
    }
    const c = this.canvas;
    const w = c.clientWidth || 640, h = c.clientHeight || 360;
    const dpr = Math.min(2, (window as any).devicePixelRatio || 1) * this.scale;
    gl.resize(w, h, dpr);
    const aspect = w / h;
    const hfov = (72 * Math.PI) / 180;
    const vfov = 2 * Math.atan(Math.tan(hfov / 2) / Math.max(0.6, aspect));
    const proj = m4new(), view = m4new(), vp = m4new();
    m4persp(proj, vfov, aspect, 0.4, 400);
    m4lookAt(view, this.cam.x, this.cam.y, this.cam.z, this.cam.tx, this.cam.ty, this.cam.tz);
    m4mul(vp, proj, view);
    gl.begin(vp, [this.cam.x, this.cam.y, this.cam.z], FOG, [70, 240]);
    gl.draw(this.stadium.sky, this.idm, {});
    gl.draw(this.stadium.world, this.idm, {});
    this.shadowBatch.reset();
    this.ents.forEach((e) => drawShadow(this.shadowBatch, this.parts, e.x, e.z, 0.72));
    drawShadow(this.shadowBatch, this.parts, this.ball.x, this.ball.z, 0.2);
    gl.setBlend(true);
    this.shadowBatch.flush(gl, { alpha: 0.34 });
    gl.setBlend(false);
    this.batch.reset();
    this.texBatch.reset();
    this.ents.forEach((e, i) => {
      const kits = e.team === 0 ? this.home.kits : this.away.kits;
      const pp = e.p || FALLBACK;
      drawPlayer(this.batch, this.texBatch, this.parts, { x: e.x, y: 0, z: e.z, yaw: e.yaw, num: pp.num, hair: col(pp.hair) }, e.pose, col(pp.skin), kits, i === this.controlled);
    });
    const bm = m4new();
    const bs = 0.115;
    m4id(bm);
    bm[0] = bs; bm[5] = bs; bm[10] = bs;
    bm[12] = this.ball.x; bm[13] = this.ball.y; bm[14] = this.ball.z;
    this.batch.push(this.parts.ball.raw, this.parts.ball.count, bm, col('#f7f8fb'));
    this.batch.flush(gl, { emis: 0.04 });
    this.texBatch.flush(gl, { tex: true });
  }
}
