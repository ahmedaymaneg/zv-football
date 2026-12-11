// @ts-nocheck
export type Pos = 'GK' | 'CB' | 'LB' | 'RB' | 'DM' | 'CM' | 'AM' | 'LW' | 'RW' | 'ST';

export type Player = {
  id: string; name: string; pos: Pos; rating: number;
  pace: number; shot: number; pass: number; drib: number; def: number; phys: number;
  nation: string; num: number; skin: string; hair: string; club: string;
};

const SKIN = ['#f2cba4', '#e3b389', '#cf9765', '#a9713f', '#7d4a2b'];
const HAIR = ['#171008', '#2c1a0d', '#5c3a1e', '#c8a35b', '#0b0b0b'];

const RAW: any[] = [
  ['messi', 'Messi', 'RW', 93, 86, 93, 94, 96, 38, 66, 'الأرجنتين', 10, 0, 1, 'miami'],
  ['ronaldo', 'Ronaldo', 'ST', 92, 88, 95, 82, 88, 35, 78, 'البرتغال', 7, 1, 0, 'nassr'],
  ['mbappe', 'Mbappé', 'ST', 92, 97, 90, 80, 92, 36, 76, 'فرنسا', 9, 3, 0, 'madrid'],
  ['haaland', 'Haaland', 'ST', 91, 89, 94, 66, 78, 45, 92, 'النرويج', 9, 0, 2, 'city'],
  ['salah', 'Salah', 'RW', 90, 92, 88, 85, 91, 45, 74, 'مصر', 11, 2, 0, 'liverpool'],
  ['vinicius', 'Vinícius Jr', 'LW', 90, 96, 86, 80, 94, 34, 70, 'البرازيل', 7, 3, 0, 'madrid'],
  ['debruyne', 'De Bruyne', 'AM', 90, 76, 88, 96, 86, 62, 78, 'بلجيكا', 17, 0, 2, 'napoli'],
  ['bellingham', 'Bellingham', 'CM', 89, 84, 85, 86, 88, 76, 86, 'إنجلترا', 5, 2, 1, 'madrid'],
  ['rodri', 'Rodri', 'DM', 89, 74, 78, 89, 84, 90, 88, 'إسبانيا', 16, 1, 1, 'city'],
  ['vandijk', 'Van Dijk', 'CB', 88, 78, 62, 76, 72, 93, 94, 'هولندا', 4, 2, 1, 'liverpool'],
  ['courtois', 'Courtois', 'GK', 89, 60, 40, 66, 52, 92, 88, 'بلجيكا', 1, 0, 2, 'madrid'],
  ['alisson', 'Alisson', 'GK', 88, 62, 38, 72, 54, 91, 86, 'البرازيل', 1, 0, 2, 'liverpool'],
  ['kane', 'Kane', 'ST', 89, 72, 93, 86, 82, 48, 86, 'إنجلترا', 9, 0, 2, 'bayern'],
  ['lewa', 'Lewandowski', 'ST', 88, 76, 92, 80, 84, 42, 84, 'بولندا', 9, 0, 2, 'barca'],
  ['kimmich', 'Kimmich', 'DM', 87, 78, 76, 90, 82, 84, 76, 'ألمانيا', 6, 0, 1, 'bayern'],
  ['modric', 'Modrić', 'CM', 87, 72, 78, 92, 88, 68, 66, 'كرواتيا', 10, 0, 2, 'milan'],
  ['valverde', 'Valverde', 'CM', 87, 88, 84, 84, 82, 78, 88, 'أوروغواي', 15, 1, 1, 'madrid'],
  ['saka', 'Saka', 'RW', 87, 90, 84, 84, 88, 48, 68, 'إنجلترا', 7, 4, 0, 'arsenal'],
  ['wirtz', 'Wirtz', 'AM', 87, 84, 82, 89, 90, 52, 66, 'ألمانيا', 10, 0, 1, 'liverpool'],
  ['musiala', 'Musiala', 'AM', 87, 90, 80, 82, 92, 44, 62, 'ألمانيا', 42, 4, 0, 'bayern'],
  ['yamal', 'Lamine Yamal', 'RW', 86, 92, 82, 84, 91, 40, 60, 'إسبانيا', 19, 2, 0, 'barca'],
  ['foden', 'Foden', 'LW', 86, 88, 84, 85, 89, 50, 62, 'إنجلترا', 47, 0, 3, 'city'],
  ['osimhen', 'Osimhen', 'ST', 86, 94, 88, 64, 78, 38, 88, 'نيجيريا', 9, 4, 0, 'galatasaray'],
  ['hakimi', 'Hakimi', 'RB', 86, 94, 74, 82, 84, 76, 76, 'المغرب', 2, 3, 1, 'psg'],
  ['diaz', 'Luis Díaz', 'LW', 86, 92, 84, 76, 90, 44, 70, 'كولومبيا', 7, 4, 0, 'bayern'],
  ['marquinhos', 'Marquinhos', 'CB', 86, 82, 58, 78, 74, 89, 84, 'البرازيل', 5, 3, 1, 'psg'],
  ['rudiger', 'Rüdiger', 'CB', 86, 84, 54, 72, 70, 90, 92, 'ألمانيا', 22, 4, 0, 'madrid'],
  ['alaba', 'Alaba', 'CB', 85, 82, 70, 84, 78, 85, 78, 'النمسا', 4, 3, 0, 'madrid'],
  ['neuer', 'Neuer', 'GK', 87, 66, 44, 76, 60, 89, 84, 'ألمانيا', 1, 0, 2, 'bayern'],
  ['oblak', 'Oblak', 'GK', 88, 58, 36, 64, 50, 92, 84, 'سلوفينيا', 13, 0, 1, 'atleti'],
  ['son', 'Son Heung-min', 'LW', 86, 88, 87, 82, 86, 46, 70, 'كوريا', 7, 0, 0, 'spurs'],
  ['kvaratskhelia', 'Kvaratskhelia', 'LW', 86, 90, 80, 80, 92, 42, 68, 'جورجيا', 77, 1, 1, 'psg'],
  ['pedri', 'Pedri', 'CM', 86, 80, 76, 90, 89, 66, 62, 'إسبانيا', 8, 1, 1, 'barca'],
  ['gavi', 'Gavi', 'CM', 84, 82, 74, 84, 84, 74, 76, 'إسبانيا', 6, 1, 1, 'barca'],
  ['tchouameni', 'Tchouaméni', 'DM', 85, 78, 70, 82, 76, 88, 88, 'فرنسا', 8, 4, 0, 'madrid'],
  ['camavinga', 'Camavinga', 'CM', 84, 86, 72, 82, 84, 80, 80, 'فرنسا', 25, 4, 0, 'madrid'],
  ['trent', 'Alexander-Arnold', 'RB', 85, 82, 76, 92, 82, 74, 72, 'إنجلترا', 66, 2, 1, 'madrid'],
  ['robertson', 'Robertson', 'LB', 84, 88, 70, 86, 78, 82, 80, 'اسكتلندا', 26, 0, 2, 'liverpool'],
  ['cancelo', 'Cancelo', 'LB', 84, 86, 74, 86, 84, 76, 72, 'البرتغال', 20, 2, 1, 'hilal'],
  ['zidane', 'Zidane', 'AM', 92, 78, 86, 94, 95, 56, 82, 'فرنسا', 5, 0, 2, 'madrid'],
  ['vanbasten', 'Van Basten', 'ST', 91, 80, 94, 80, 86, 40, 86, 'هولندا', 9, 0, 3, 'milan'],
  ['delpiero', 'Del Piero', 'AM', 90, 82, 90, 88, 90, 44, 70, 'إيطاليا', 10, 0, 1, 'juve'],
  ['maldini', 'Maldini', 'CB', 90, 82, 50, 78, 76, 95, 90, 'إيطاليا', 3, 0, 1, 'milan'],
  ['gerrard', 'Gerrard', 'CM', 89, 80, 88, 90, 84, 82, 86, 'إنجلترا', 8, 0, 2, 'liverpool'],
  ['drogba', 'Drogba', 'ST', 88, 86, 90, 74, 80, 42, 92, 'كوت ديفوار', 11, 4, 0, 'chelsea'],
  ['sneijder', 'Sneijder', 'AM', 87, 76, 84, 90, 86, 60, 70, 'هولندا', 10, 0, 3, 'ajax'],
  ['buffon', 'Buffon', 'GK', 89, 56, 34, 68, 52, 93, 86, 'إيطاليا', 1, 0, 1, 'juve'],
  ['etoo', "Eto'o", 'ST', 89, 92, 90, 74, 84, 40, 84, 'الكاميرون', 9, 4, 0, 'barca'],
];

export const PLAYERS: Player[] = RAW.map((r) => ({
  id: r[0], name: r[1], pos: r[2], rating: r[3], pace: r[4], shot: r[5], pass: r[6], drib: r[7], def: r[8], phys: r[9],
  nation: r[10], num: r[11], skin: SKIN[r[12] % SKIN.length], hair: HAIR[r[13] % HAIR.length], club: r[14] || 'ahly',
}));
export const byId = (id: string) => PLAYERS.find((p) => p.id === id);

export type Pack = {
  id: string; name: string; sub: string; price: number; count: number;
  minR: number; maxR: number; star: number; c1: string; c2: string; badge: string;
};

export const PACKS: Pack[] = [
  { id: 'starter', name: 'باقة البداية', sub: '٣ لاعبين للانطلاق', price: 500, count: 3, minR: 78, maxR: 87, star: 1, c1: '#1d4ed8', c2: '#0b1a3a', badge: '★' },
  { id: 'potw', name: 'لاعب الأسبوع', sub: 'لاعب واحد قوي', price: 2500, count: 1, minR: 86, maxR: 92, star: 3, c1: '#0f766e', c2: '#05201d', badge: 'POTW' },
  { id: 'gold', name: 'باقة النجوم', sub: '٥ لاعبين ٨٥+', price: 4000, count: 5, minR: 85, maxR: 89, star: 2, c1: '#b8860b', c2: '#2a1c05', badge: '★★' },
  { id: 'black', name: 'باقة النخبة', sub: 'لاعب ٨٨+ مضمون', price: 12000, count: 3, minR: 87, maxR: 91, star: 3, c1: '#4b5563', c2: '#0d1117', badge: '★★★' },
  { id: 'legends', name: 'باقة الأساطير', sub: 'أسطورة ٩٠+ مضمونة', price: 25000, count: 2, minR: 89, maxR: 93, star: 4, c1: '#7c3aed', c2: '#1a0b33', badge: '★★★★' },
  { id: 'icon', name: 'باقة الأيقونات', sub: 'أفضل ما في اللعبة', price: 60000, count: 3, minR: 90, maxR: 93, star: 5, c1: '#c2410c', c2: '#2a0d02', badge: '★★★★★' },
];

export type Slot = { pos: Pos; x: number; z: number };
export type Formation = { id: string; name: string; slots: Slot[] };

export const FORMATIONS: Formation[] = [
  {
    id: '433', name: '٤-٣-٣', slots: [
      { pos: 'GK', x: -0.94, z: 0 },
      { pos: 'LB', x: -0.56, z: -0.76 }, { pos: 'CB', x: -0.64, z: -0.26 },
      { pos: 'CB', x: -0.64, z: 0.26 }, { pos: 'RB', x: -0.56, z: 0.76 },
      { pos: 'DM', x: -0.26, z: 0 }, { pos: 'CM', x: -0.14, z: -0.44 }, { pos: 'CM', x: -0.14, z: 0.44 },
      { pos: 'LW', x: 0.34, z: -0.78 }, { pos: 'ST', x: 0.46, z: 0 }, { pos: 'RW', x: 0.34, z: 0.78 },
    ],
  },
  {
    id: '4231', name: '٤-٢-٣-١', slots: [
      { pos: 'GK', x: -0.94, z: 0 },
      { pos: 'LB', x: -0.56, z: -0.76 }, { pos: 'CB', x: -0.64, z: -0.26 },
      { pos: 'CB', x: -0.64, z: 0.26 }, { pos: 'RB', x: -0.56, z: 0.76 },
      { pos: 'DM', x: -0.3, z: -0.22 }, { pos: 'DM', x: -0.3, z: 0.22 },
      { pos: 'LW', x: 0.16, z: -0.74 }, { pos: 'AM', x: 0.14, z: 0 }, { pos: 'RW', x: 0.16, z: 0.74 },
      { pos: 'ST', x: 0.46, z: 0 },
    ],
  },
  {
    id: '352', name: '٣-٥-٢', slots: [
      { pos: 'GK', x: -0.94, z: 0 },
      { pos: 'CB', x: -0.62, z: -0.46 }, { pos: 'CB', x: -0.68, z: 0 }, { pos: 'CB', x: -0.62, z: 0.46 },
      { pos: 'LB', x: -0.2, z: -0.86 }, { pos: 'CM', x: -0.16, z: -0.3 }, { pos: 'DM', x: -0.12, z: 0 },
      { pos: 'CM', x: -0.16, z: 0.3 }, { pos: 'RB', x: -0.2, z: 0.86 },
      { pos: 'ST', x: 0.44, z: -0.24 }, { pos: 'ST', x: 0.44, z: 0.24 },
    ],
  },
  {
    id: '442', name: '٤-٤-٢', slots: [
      { pos: 'GK', x: -0.94, z: 0 },
      { pos: 'LB', x: -0.56, z: -0.78 }, { pos: 'CB', x: -0.64, z: -0.26 },
      { pos: 'CB', x: -0.64, z: 0.26 }, { pos: 'RB', x: -0.56, z: 0.78 },
      { pos: 'LW', x: 0.0, z: -0.82 }, { pos: 'CM', x: -0.12, z: -0.26 },
      { pos: 'CM', x: -0.12, z: 0.26 }, { pos: 'RW', x: 0.0, z: 0.82 },
      { pos: 'ST', x: 0.42, z: -0.2 }, { pos: 'ST', x: 0.42, z: 0.2 },
    ],
  },
];

const RELATED: Record<string, Pos[]> = {
  GK: ['GK'],
  CB: ['CB', 'LB', 'RB', 'DM'],
  LB: ['LB', 'CB', 'LW', 'DM'],
  RB: ['RB', 'CB', 'RW', 'DM'],
  DM: ['DM', 'CM', 'CB'],
  CM: ['CM', 'DM', 'AM'],
  AM: ['AM', 'CM', 'LW', 'RW', 'ST'],
  LW: ['LW', 'RW', 'AM', 'ST'],
  RW: ['RW', 'LW', 'AM', 'ST'],
  ST: ['ST', 'AM', 'LW', 'RW'],
};

export function posFit(playerPos: Pos, slotPos: Pos): number {
  if (playerPos === slotPos) return 1;
  if ((RELATED[slotPos] || []).includes(playerPos)) return 0.72;
  if (slotPos === 'GK' || playerPos === 'GK') return 0.1;
  return 0.4;
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

export function chemOf(squad: (Player | null)[], formation: Formation): { chem: number; rating: number } {
  const list = squad.filter(Boolean) as Player[];
  if (!list.length) return { chem: 0, rating: 0 };
  let fitSum = 0, ratingSum = 0, count = 0;
  const nations: Record<string, number> = {};
  list.forEach((p, i) => {
    fitSum += posFit(p.pos, formation.slots[i]?.pos || p.pos);
    ratingSum += p.rating;
    nations[p.nation] = (nations[p.nation] || 0) + 1;
    count++;
  });
  const links = Object.values(nations).reduce((a: number, n: any) => a + Math.max(0, n - 1), 0);
  const linkScore = clamp01(links / 4);
  const fit = fitSum / count;
  return { chem: Math.round((fit * 0.68 + linkScore * 0.32) * 100), rating: Math.round(ratingSum / count) };
}

export const OPPONENTS = [
  { name: 'ريال مدريد', kitId: 'madrid', shirt: '#f4f5f8', shorts: '#f4f5f8', sock: '#f4f5f8' },
  { name: 'مانشستر سيتي', kitId: 'city', shirt: '#6cabdd', shorts: '#1c2c5b', sock: '#6cabdd' },
  { name: 'ليفربول', kitId: 'liverpool', shirt: '#c8102e', shorts: '#c8102e', sock: '#c8102e' },
  { name: 'بايرن ميونخ', kitId: 'bayern', shirt: '#dc052d', shorts: '#dc052d', sock: '#dc052d' },
  { name: 'باريس سان جيرمان', kitId: 'psg', shirt: '#004170', shorts: '#004170', sock: '#004170' },
  { name: 'إنتر ميلان', kitId: 'inter', shirt: '#0068a8', shorts: '#111111', sock: '#111111' },
  { name: 'الأهلي المصري', kitId: 'ahly', shirt: '#c8102e', shorts: '#f4f5f8', sock: '#c8102e' },
  { name: 'الهلال', kitId: 'hilal', shirt: '#0b6ec7', shorts: '#0b6ec7', sock: '#ffffff' },
];

export function randomSquad(ratingMin: number, ratingMax: number, size: number): Player[] {
  const pool = PLAYERS.filter((p) => p.rating >= ratingMin && p.rating <= ratingMax);
  const out: Player[] = [];
  const used = new Set<string>();
  while (out.length < size && pool.length) {
    const p = pool[(Math.random() * pool.length) | 0];
    if (used.has(p.id) && pool.length > size) continue;
    used.add(p.id);
    out.push(p);
  }
  return out;
}

export function drawPack(pack: Pack, owned: Set<string>): Player[] {
  const out: Player[] = [];
  const used = new Set<string>();
  for (let i = 0; i < pack.count; i++) {
    const isStar = i === 0;
    const lo = isStar ? Math.max(pack.minR, pack.maxR - 3) : pack.minR;
    let pool = PLAYERS.filter((p) => p.rating >= lo && p.rating <= pack.maxR && !used.has(p.id) && !owned.has(p.id));
    if (!pool.length) pool = PLAYERS.filter((p) => p.rating >= lo && p.rating <= pack.maxR && !used.has(p.id));
    if (!pool.length) pool = PLAYERS.filter((p) => p.rating >= pack.minR && p.rating <= pack.maxR);
    const p = pool[(Math.random() * pool.length) | 0];
    if (p) { used.add(p.id); out.push(p); }
  }
  return out;
}

export const STARTER_IDS = ['messi', 'ronaldo', 'salah', 'debruyne', 'vandijk', 'courtois', 'hakimi', 'pedri', 'kane', 'kvaratskhelia', 'marquinhos'];

export function defaultSquad(formation: Formation): (string | null)[] {
  const squad: (string | null)[] = formation.slots.map(() => null);
  const pool = [...STARTER_IDS];
  formation.slots.forEach((s, i) => {
    let best = -1, bestFit = -1;
    pool.forEach((id, j) => {
      const p = byId(id);
      if (!p) return;
      const f = posFit(p.pos, s.pos) * 100 + p.rating;
      if (f > bestFit) { bestFit = f; best = j; }
    });
    if (best >= 0) { squad[i] = pool[best]; pool.splice(best, 1); }
  });
  return squad;
}
