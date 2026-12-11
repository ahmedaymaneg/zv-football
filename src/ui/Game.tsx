// @ts-nocheck
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { buildScene } from '../game/t3';
import { Match } from '../game/match';
import { Sound } from '../game/audio';
import { PLAYERS, PACKS, FORMATIONS, byId, chemOf, defaultSquad, drawPack, OPPONENTS, randomSquad, STARTER_IDS, posFit } from '../game/data';
import { crestUrl, CLUBS } from '../game/clubs';

type Save = {
  v: number; coins: number; owned: string[]; squad: (string | null)[];
  formation: string; wins: number; played: number; goals: number;
};

const START: Save = {
  v: 1, coins: 500000, owned: [...STARTER_IDS], squad: defaultSquad(FORMATIONS[0]),
  formation: '433', wins: 0, played: 0, goals: 0,
};

const tierOf = (r: number) => (r >= 91 ? 'legend' : r >= 88 ? 'black' : r >= 85 ? 'gold' : r >= 82 ? 'silver' : 'bronze');
const tierName = (r: number) => (r >= 91 ? 'أسطوري' : r >= 88 ? 'نخبة' : r >= 85 ? 'ذهبي' : r >= 82 ? 'فضي' : 'برونزي');

function PlayerCard({ id, big }: { id: string; big?: boolean }) {
  const p = byId(id);
  if (!p) return null;
  const t = tierOf(p.rating);
  return (
    <div className={`zv-card zv-card-${t} ${big ? 'zv-card-big' : ''}`}>
      <div className="zv-card-shine" />
      <div className="zv-card-num">{p.num}</div>
      <div className="zv-card-top">
        <div className="zv-card-rating">{p.rating}</div>
        <div className="zv-card-pos">{p.pos}</div>
      </div>
      <div className="zv-card-name">{p.name}</div>
      <div className="zv-card-club"><img src={crestUrl(p.club)} alt="" /><span>{p.nation}</span></div>
      {big && (
        <div className="zv-card-stats">
          {[['سرعة', p.pace], ['تسديد', p.shot], ['تمرير', p.pass], ['مهارة', p.drib], ['دفاع', p.def], ['قوة', p.phys]].map(([k, v]: any) => (
            <div key={k} className="zv-stat"><span>{k}</span><b>{v}</b></div>
          ))}
        </div>
      )}
    </div>
  );
}

function useSafeSave(key: string, initial: Save) {
  const [v, setV] = React.useState<Save>(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw) return { ...initial, ...JSON.parse(raw) };
    } catch (e) {}
    return initial;
  });
  const [persisted, setPersisted] = React.useState(false);
  const set = React.useCallback((updater: any) => {
    setV((prev: Save) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      try { window.localStorage.setItem(key, JSON.stringify(next)); setPersisted(true); } catch (e) { setPersisted(false); }
      return next;
    });
  }, [key]);
  return [v, set, { ready: true, message: persisted ? 'تقدمك محفوظ على المتصفح ده' : 'التقدم بيفضل ما دام الصفحة مفتوحة' }] as const;
}

function Coin({ n }: { n: number }) {
  return <span className="zv-coin"><i>◈</i>{Number(n || 0).toLocaleString('en-US')}</span>;
}

export default function Game() {
  const [save, setSave, saved] = useSafeSave('zv-football.v1', START);
  const [screen, setScreen] = useState<'home' | 'store' | 'squad' | 'match'>('home');
  const [hud, setHud] = useState<any>({ clock: 0, score: [0, 0], state: 'idle' });
  const [walk, setWalk] = useState<any>(null);
  const [result, setResult] = useState<any>(null);
  const [goalBanner, setGoalBanner] = useState<any>(null);
  const [pickSlot, setPickSlot] = useState<number | null>(null);
  const [err, setErr] = useState<string>('');
  const [soundOn, setSoundOn] = useState(true);
  const [joy, setJoy] = useState<{ x: number; y: number; on: boolean }>({ x: 0, y: 0, on: false });
  const [hint, setHint] = useState('');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const s3Ref = useRef<any>(null);
  const soundRef = useRef<any>(null);
  const matchRef = useRef<any>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const sprintRef = useRef(false);
  const saveRef = useRef<any>(save);
  saveRef.current = save;

  const st = save || START;
  const formation = FORMATIONS.find((f) => f.id === st.formation) || FORMATIONS[0];
  const squadPlayers = (st.squad || []).map((id: string | null) => (id ? byId(id) : null));
  const { chem, rating } = chemOf(squadPlayers as any[], formation);

  useEffect(() => {
    if (!canvasRef.current) return;
    let step = 'scene';
    try {
      const s3 = buildScene(canvasRef.current);
      s3Ref.current = s3;
      step = 'sound';
      const snd = new Sound();
      soundRef.current = snd;
      step = 'match';
      const m = new Match(s3, canvasRef.current, snd,
        { name: 'ZV FC', kits: { shirt: [0.85, 0.13, 0.16], shorts: [0.95, 0.95, 0.97], sock: [0.85, 0.13, 0.16], number: [1, 1, 1] }, players: randomSquad(84, 90, 7) },
        { name: 'الخصم', kits: { shirt: [0.12, 0.3, 0.75], shorts: [0.1, 0.12, 0.25], sock: [0.12, 0.3, 0.75], number: [1, 1, 1] }, players: randomSquad(84, 90, 7) });
      m.idle = true;
      matchRef.current = m;
      step = 'start';
      m.start();
      (window as any).__zv = m;
    } catch (e: any) {
      try { console.error('ZV boot failed at', step, e && e.stack); } catch (er) {}
      setErr('الرسم 3D مش شغال هنا (' + step + '): ' + String((e && (e.message || e)) || ''));
    }
    return () => { try { matchRef.current?.stop(); } catch (e) {} };
  }, []);

  useEffect(() => {
    const keys: Record<string, boolean> = {};
    const apply = () => {
      const ix = (keys['arrowright'] || keys['d'] ? 1 : 0) - (keys['arrowleft'] || keys['a'] ? 1 : 0);
      const iz = (keys['arrowup'] || keys['w'] ? 1 : 0) - (keys['arrowdown'] || keys['s'] ? 1 : 0);
      matchRef.current?.setInput({ ix, iz, sprint: !!keys['shift'] });
    };
    const down = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) e.preventDefault();
      keys[k] = true;
      if (k === 'j') matchRef.current?.setInput({ pass: true });
      if (k === 'k') matchRef.current?.setInput({ shoot: true });
      if (k === ' ') matchRef.current?.setInput({ sw: true });
      apply();
    };
    const up = (e: KeyboardEvent) => { keys[e.key.toLowerCase()] = false; apply(); };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => { window.removeEventListener('keydown', down); window.removeEventListener('keyup', up); };
  }, []);

  const finishMatch = useCallback((s: any) => {
    const myScore = s.score[0], opp = s.score[1];
    const win = myScore > opp;
    const draw = myScore === opp;
    const reward = win ? 9000 : draw ? 5000 : 3000;
    setResult({ myScore, opp, win, draw, reward });
    setSave((prev: Save) => ({ ...prev, coins: prev.coins + reward, played: prev.played + 1, wins: prev.wins + (win ? 1 : 0), goals: prev.goals + myScore }));
    try { matchRef.current?.stop(); } catch (e) {}
    matchRef.current = null;
  }, [setSave]);

  const onHud = useCallback((s: any) => {
    if (s.type === 'end') { finishMatch(s); return; }
    if (s.type === 'goal') {
      setGoalBanner({ side: s.side });
      setTimeout(() => setGoalBanner(null), 2600);
      return;
    }
    setHud(s);
  }, [finishMatch]);

  const startMatch = () => {
    const s3 = s3Ref.current;
    if (!s3) return;
    soundRef.current?.init();
    soundRef.current?.resume();
    soundRef.current?.stopMusic();
    const opp = OPPONENTS[(Math.random() * OPPONENTS.length) | 0];
    const mine = (saveRef.current?.squad || START.squad).map((id: string | null) => (id ? byId(id) : null)).filter(Boolean) as any[];
    const all = (saveRef.current?.owned || START.owned).map((id: string) => byId(id)).filter(Boolean) as any[];
    const pool = mine.length >= 7 ? mine : all;
    const pick = (pred: (p: any) => boolean) => pool.filter(pred);
    const sorted = (a: any[]) => [...a].sort((x, y) => y.rating - x.rating);
    const gks = pick((p) => p.pos === 'GK');
    const defs = pick((p) => ['CB', 'LB', 'RB'].includes(p.pos));
    const mids = pick((p) => ['DM', 'CM', 'AM'].includes(p.pos));
    const atts = pick((p) => ['ST', 'LW', 'RW'].includes(p.pos));
    const line = [sorted(gks)[0], sorted(defs)[0], sorted(defs)[1], sorted(mids)[0], sorted(mids)[1], sorted(atts)[0], sorted(atts)[1]].filter(Boolean);
    const rest = sorted(pool).filter((p) => !line.includes(p));
    while (line.length < 7 && rest.length) line.push(rest.shift());
    const avg = Math.round(pool.reduce((a, p) => a + p.rating, 0) / Math.max(1, pool.length));
    const awayPlayers = randomSquad(avg - 5, avg + 5, 7);
    const home = { name: 'ZV FC', kits: { shirt: [0.82, 0.11, 0.15], shorts: [0.96, 0.96, 0.98], sock: [0.82, 0.11, 0.15], number: [1, 1, 1] }, players: line };
    const away = { name: opp.name, kitId: opp.kitId, kits: { shirt: hexToRgb(opp.shirt), shorts: hexToRgb(opp.shorts), sock: hexToRgb(opp.sock), number: [1, 1, 1] }, players: awayPlayers };
    try { matchRef.current?.stop(); } catch (e) {}
    const m = new Match(s3, canvasRef.current!, soundRef.current, home, away);
    m.onHud = onHud;
    m.idle = false;
    matchRef.current = m;
    setResult(null);
    setHud({ clock: 0, score: [0, 0], state: 'kickoff' });
    setScreen('match');
    setHint('');
    m.start();
    (window as any).__zv = m;
    soundRef.current?.whistle();
  };

  const joyMove = (e: React.PointerEvent) => {
    const el = e.currentTarget as HTMLElement;
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    let dx = e.clientX - cx, dy = e.clientY - cy;
    const max = r.width * 0.42;
    const d = Math.hypot(dx, dy);
    if (d > max) { dx = (dx / d) * max; dy = (dy / d) * max; }
    const nx = dx / max, ny = dy / max;
    setJoy({ x: nx, y: ny, on: true });
    matchRef.current?.setInput({ ix: nx, iz: -ny, sprint: sprintRef.current });
  };
  const joyStart = (e: React.PointerEvent) => {
    try { (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); } catch (er) {}
    joyMove(e);
  };
  const joyEnd = () => {
    setJoy({ x: 0, y: 0, on: false });
    matchRef.current?.setInput({ ix: 0, iz: 0 });
  };

  const openPack = (pack: any) => {
    if (st.coins < pack.price) { setHint('الكوينز مش كافية'); setTimeout(() => setHint(''), 1800); return; }
    soundRef.current?.init();
    const owned = new Set(st.owned);
    const drawn = drawPack(pack, owned);
    setSave((prev: Save) => ({ ...prev, coins: prev.coins - pack.price, owned: [...prev.owned, ...drawn.map((p: any) => p.id)] }));
    setWalk({ pack, list: drawn, i: 0, stage: 0 });
    soundRef.current?.cheer();
    setTimeout(() => setWalk((w: any) => (w ? { ...w, stage: 1 } : w)), 700);
    setTimeout(() => setWalk((w: any) => (w ? { ...w, stage: 2 } : w)), 1250);
  };

  const assign = (slot: number, id: string) => {
    setSave((prev: Save) => {
      const sq = [...(prev.squad || [])];
      const dup = sq.indexOf(id);
      if (dup >= 0 && dup !== slot) sq[dup] = sq[slot] || null;
      sq[slot] = id;
      return { ...prev, squad: sq };
    });
    setPickSlot(null);
  };

  const autoFill = () => {
    const owned = (st.owned || []).map((id: string) => byId(id)).filter(Boolean) as any[];
    const sq: (string | null)[] = formation.slots.map(() => null);
    const used = new Set<string>();
    formation.slots.forEach((s, i) => {
      let best: any = null, bs = -1e9;
      owned.forEach((p: any) => {
        if (used.has(p.id)) return;
        const sc = posFit(p.pos, s.pos) * 200 + p.rating;
        if (sc > bs) { bs = sc; best = p; }
      });
      if (best) { sq[i] = best.id; used.add(best.id); }
    });
    setSave((prev: Save) => ({ ...prev, squad: sq }));
  };

  const changeFormation = (id: string) => {
    setSave((prev: Save) => {
      const old = prev.squad || [];
      const sq: (string | null)[] = (FORMATIONS.find((x) => x.id === id)!.slots).map((s, i) => old[i] || null);
      return { ...prev, formation: id, squad: sq };
    });
  };

  const ownedList = (st.owned || []).map((id: string) => byId(id)).filter(Boolean) as any[];
  const clockText = useMemo(() => {
    const c = Math.min(hud.clock || 0, 180);
    const m = Math.floor((c / 180) * 90);
    const s = Math.floor((((c / 180) * 90) % 1) * 60);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }, [hud.clock]);

  return (
    <div className="zv-wrap">
      <div className="zv-stage" ref={stageRef} dir="rtl" onPointerDown={() => {
        const snd = soundRef.current;
        if (!snd) return;
        snd.init(); snd.resume();
        if (screen !== 'match') snd.startMusic();
      }}>
        <canvas ref={canvasRef} className="zv-canvas" />
        <div className="zv-vig" />
        {err && <div className="zv-err">{err}</div>}

        {screen === 'home' && !walk && !result && (
          <div className="zv-layer zv-home">
            <div className="zv-topbar">
              <div className="zv-logo">ZV<span>FOOTBALL</span></div>
              <div className="zv-topright">
                <Coin n={st.coins} />
                <button className={`zv-icon ${soundOn ? '' : 'off'}`} onClick={() => { setSoundOn(!soundOn); soundRef.current?.setEnabled(!soundOn); }}>{soundOn ? '🔊' : '🔇'}</button>
              </div>
            </div>
            <div className="zv-hero">
              <div className="zv-hero-badge">الدوري العالمي</div>
              <h1>ZV <b>FOOTBALL</b></h1>
              <p>اجمع النجوم، ابني تشكيلتك، والعب ماتشات 3D.</p>
              <div className="zv-actions">
                <button className="zv-btn zv-btn-gold" onClick={() => { soundRef.current?.init(); startMatch(); }}>العب ماتش</button>
                <button className="zv-btn" onClick={() => setScreen('store')}>افتح بكج</button>
                <button className="zv-btn" onClick={() => setScreen('squad')}>التشكيلة</button>
              </div>
            </div>
            <div className="zv-home-stats">
              <div><b>{rating}</b><span>تقييم الفريق</span></div>
              <div><b>{chem}</b><span>الانسجام</span></div>
              <div><b>{st.wins}/{st.played}</b><span>فوز/ماتش</span></div>
              <div><b>{ownedList.length}</b><span>لاعب</span></div>
            </div>
            <div className="zv-nav">
              <button className="on" onClick={() => setScreen('home')}>الرئيسية</button>
              <button onClick={() => setScreen('store')}>البكجات</button>
              <button onClick={() => setScreen('squad')}>التشكيلة</button>
              <button onClick={() => { soundRef.current?.init(); startMatch(); }}>ماتش</button>
            </div>
          </div>
        )}

        {screen === 'store' && !walk && !result && (
          <div className="zv-layer zv-panel">
            <div className="zv-topbar">
              <button className="zv-back" onClick={() => setScreen('home')}>‹</button>
              <div className="zv-title">متجر البكجات</div>
              <Coin n={st.coins} />
            </div>
            {hint && <div className="zv-hint">{hint}</div>}
            <div className="zv-packs">
              {PACKS.map((p) => (
                <div key={p.id} className="zv-pack" style={{ background: `linear-gradient(160deg, ${p.c1}, ${p.c2})` }}>
                  <div className="zv-pack-badge">{p.badge}</div>
                  <div className="zv-pack-name">{p.name}</div>
                  <div className="zv-pack-sub">{p.sub}</div>
                  <div className="zv-pack-stars">{'★'.repeat(p.star)}</div>
                  <button className="zv-pack-open" onClick={() => openPack(p)} disabled={st.coins < p.price}>
                    <Coin n={p.price} />
                  </button>
                </div>
              ))}
            </div>
            <div className="zv-nav">
              <button onClick={() => setScreen('home')}>الرئيسية</button>
              <button className="on" onClick={() => setScreen('store')}>البكجات</button>
              <button onClick={() => setScreen('squad')}>التشكيلة</button>
              <button onClick={() => { soundRef.current?.init(); startMatch(); }}>ماتش</button>
            </div>
          </div>
        )}

        {screen === 'squad' && !walk && !result && (
          <div className="zv-layer zv-panel">
            <div className="zv-topbar">
              <button className="zv-back" onClick={() => setScreen('home')}>‹</button>
              <div className="zv-title">التشكيلة والخطط</div>
              <div className="zv-squadmeta"><span>تقييم <b>{rating}</b></span><span>انسجام <b>{chem}</b></span></div>
            </div>
            <div className="zv-squad">
              <div className="zv-pitch">
                <div className="zv-pitch-lines" />
                {formation.slots.map((s, i) => {
                  const p = squadPlayers[i];
                  return (
                    <button key={i} className={`zv-slot ${p ? 'filled' : ''}`} style={{ left: `${((s.z + 1) / 2) * 100}%`, top: `${(1 - (s.x + 1) / 2) * 100}%` }} onClick={() => setPickSlot(i)}>
                      {p ? (<><b>{p.rating}</b><span>{p.name.split(' ')[0]}</span></>) : (<><b>+</b><span>{s.pos}</span></>)}
                    </button>
                  );
                })}
              </div>
              <div className="zv-squadside">
                <div className="zv-formations">
                  {FORMATIONS.map((f) => (
                    <button key={f.id} className={f.id === formation.id ? 'on' : ''} onClick={() => changeFormation(f.id)}>{f.name}</button>
                  ))}
                </div>
                <button className="zv-btn zv-btn-small" onClick={autoFill}>تشكيلة تلقائية</button>
                <div className="zv-owned">
                  {ownedList.map((p: any) => (
                    <div key={p.id} className={`zv-owner zv-t-${tierOf(p.rating)}`}>
                      <b>{p.rating}</b><img src={crestUrl(p.club)} alt="" /><span>{p.name}</span><i>{p.pos}</i>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="zv-nav">
              <button onClick={() => setScreen('home')}>الرئيسية</button>
              <button onClick={() => setScreen('store')}>البكجات</button>
              <button className="on" onClick={() => setScreen('squad')}>التشكيلة</button>
              <button onClick={() => { soundRef.current?.init(); startMatch(); }}>ماتش</button>
            </div>
          </div>
        )}

        {screen === 'match' && (
          <div className="zv-layer zv-match">
            <div className="zv-score">
              <div className="zv-score-team"><span>ZV FC</span><b>{hud.score ? hud.score[0] : 0}</b></div>
              <div className="zv-score-clock">{clockText}</div>
              <div className="zv-score-team"><b>{hud.score ? hud.score[1] : 0}</b><span>الخصم</span></div>
            </div>
            <div className="zv-ticker">{hud.msg || hud.ownerName || ''}</div>
            <button className="zv-pause" onClick={() => {
              const sc = hud.score || [0, 0];
              try { matchRef.current?.stop(); } catch (e) {}
              matchRef.current = null;
              setResult({ myScore: sc[0], opp: sc[1], win: sc[0] > sc[1], draw: sc[0] === sc[1], reward: 0, quit: true });
            }}>إيقاف</button>
            {goalBanner && <div className="zv-goal">GOAL<small>{goalBanner.side === 0 ? 'ZV FC' : 'الخصم'}</small></div>}
            <div className="zv-controls">
              <div className="zv-joy" onPointerDown={joyStart} onPointerMove={(e) => { if (e.buttons || e.pressure) joyMove(e); }} onPointerUp={joyEnd} onPointerCancel={joyEnd}>
                <div className="zv-joy-ring" />
                <div className="zv-joy-dot" style={{ transform: `translate(${joy.x * 46}%, ${joy.y * 46}%)` }} />
              </div>
              <div className="zv-buttons">
                <button className="zv-b zv-b-pass" onPointerDown={() => matchRef.current?.setInput({ pass: true })}>تمرير</button>
                <button className="zv-b zv-b-shoot" onPointerDown={() => matchRef.current?.setInput({ shoot: true })}>تسديد</button>
                <button className="zv-b zv-b-sprint" onPointerDown={() => { sprintRef.current = true; matchRef.current?.setInput({ sprint: true }); }} onPointerUp={() => { sprintRef.current = false; matchRef.current?.setInput({ sprint: false }); }}>سرعة</button>
                <button className="zv-b zv-b-sw" onPointerDown={() => matchRef.current?.setInput({ sw: true })}>تبديل</button>
              </div>
            </div>
          </div>
        )}

        {walk && (
          <div className="zv-walkout">
            <div className="zv-rays" />
            <div className={`zv-walkcard ${walk.stage >= 1 ? 'in' : ''} ${walk.stage >= 2 ? 'full' : ''}`}>
              <PlayerCard id={walk.list[walk.i]?.id} big />
              <div className="zv-walktier">{tierName(walk.list[walk.i]?.rating || 80)}</div>
            </div>
            <div className="zv-walkfoot">
              <span>{walk.i + 1} / {walk.list.length}</span>
              <button className="zv-btn zv-btn-gold" onClick={() => {
                if (walk.i + 1 < walk.list.length) setWalk({ ...walk, i: walk.i + 1, stage: 2 });
                else setWalk(null);
              }}>{walk.i + 1 < walk.list.length ? 'التالي' : 'تم'}</button>
            </div>
          </div>
        )}

        {result && (
          <div className="zv-result">
            <div className="zv-result-card">
              <div className="zv-result-title">{result.quit ? 'خرجت من الماتش' : result.win ? 'فوز!' : result.draw ? 'تعادل' : 'خسارة'}</div>
              <div className="zv-result-score"><b>{result.myScore}</b><span>-</span><b>{result.opp}</b></div>
              {!result.quit && <div className="zv-result-reward">+<Coin n={result.reward} /></div>}
              <div className="zv-result-btns">
                <button className="zv-btn zv-btn-gold" onClick={() => { setResult(null); startMatch(); }}>ماتش تاني</button>
                <button className="zv-btn" onClick={() => { setResult(null); setScreen('home'); }}>الرئيسية</button>
              </div>
            </div>
          </div>
        )}

        {pickSlot !== null && (
          <div className="zv-picker" onClick={() => setPickSlot(null)}>
            <div className="zv-picker-inner" onClick={(e) => e.stopPropagation()}>
              <div className="zv-picker-head">اختار لاعب لمركز {formation.slots[pickSlot]?.pos}</div>
              <div className="zv-picker-list">
                {[...ownedList].sort((a: any, b: any) => (posFit(b.pos, formation.slots[pickSlot!].pos) * 200 + b.rating) - (posFit(a.pos, formation.slots[pickSlot!].pos) * 200 + a.rating)).map((p: any) => (
                  <button key={p.id} className={`zv-owner zv-t-${tierOf(p.rating)}`} onClick={() => assign(pickSlot, p.id)}>
                    <b>{p.rating}</b><span>{p.name}</span><i>{p.pos}</i>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
      <div className="zv-status">{saved && saved.ready ? (saved.message || 'تقدمك محفوظ على الجهاز') : 'جاري تجهيز الحفظ…'}</div>
    </div>
  );
}

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '');
  return [parseInt(h.slice(0, 2), 16) / 255, parseInt(h.slice(2, 4), 16) / 255, parseInt(h.slice(4, 6), 16) / 255];
}
