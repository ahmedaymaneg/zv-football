// Club identity: real names, with crests and kit patterns drawn in code.
export type Club = {
  id: string; name: string; short: string;
  c1: string; c2: string; c3: string;
  pattern: 'solid' | 'stripes' | 'sash' | 'halves' | 'hoops';
  shape: 'shield' | 'circle';
  text: string;
};

export const CLUBS: Record<string, Club> = {
  barca: { id: 'barca', name: 'برشلونة', short: 'FCB', c1: '#a50044', c2: '#004d98', c3: '#edbb00', pattern: 'stripes', shape: 'shield', text: 'FCB' },
  madrid: { id: 'madrid', name: 'ريال مدريد', short: 'RMA', c1: '#f4f5f8', c2: '#d4af37', c3: '#00529f', pattern: 'solid', shape: 'circle', text: 'RMA' },
  city: { id: 'city', name: 'مانشستر سيتي', short: 'MCI', c1: '#6cabdd', c2: '#1c2c5b', c3: '#ffffff', pattern: 'solid', shape: 'circle', text: 'MCI' },
  liverpool: { id: 'liverpool', name: 'ليفربول', short: 'LIV', c1: '#c8102e', c2: '#00b2a9', c3: '#f6eb61', pattern: 'solid', shape: 'shield', text: 'LFC' },
  bayern: { id: 'bayern', name: 'بايرن ميونخ', short: 'FCB', c1: '#dc052d', c2: '#0066b2', c3: '#ffffff', pattern: 'solid', shape: 'circle', text: 'FCB' },
  psg: { id: 'psg', name: 'باريس سان جيرمان', short: 'PSG', c1: '#004170', c2: '#da291c', c3: '#ffffff', pattern: 'sash', shape: 'shield', text: 'PSG' },
  inter: { id: 'inter', name: 'إنتر ميلان', short: 'INT', c1: '#0068a8', c2: '#111111', c3: '#d4af37', pattern: 'stripes', shape: 'circle', text: 'INT' },
  milan: { id: 'milan', name: 'ميلان', short: 'ACM', c1: '#fb090b', c2: '#111111', c3: '#ffffff', pattern: 'stripes', shape: 'shield', text: 'ACM' },
  juve: { id: 'juve', name: 'يوفنتوس', short: 'JUV', c1: '#f4f5f8', c2: '#111111', c3: '#d4af37', pattern: 'stripes', shape: 'shield', text: 'JUV' },
  arsenal: { id: 'arsenal', name: 'أرسنال', short: 'ARS', c1: '#ef0107', c2: '#ffffff', c3: '#063672', pattern: 'solid', shape: 'shield', text: 'ARS' },
  united: { id: 'united', name: 'مانشستر يونايتد', short: 'MUN', c1: '#da291c', c2: '#fbe122', c3: '#111111', pattern: 'solid', shape: 'shield', text: 'MUN' },
  chelsea: { id: 'chelsea', name: 'تشيلسي', short: 'CHE', c1: '#034694', c2: '#dba111', c3: '#ffffff', pattern: 'solid', shape: 'circle', text: 'CHE' },
  spurs: { id: 'spurs', name: 'توتنهام', short: 'TOT', c1: '#f4f5f8', c2: '#132257', c3: '#d4af37', pattern: 'solid', shape: 'shield', text: 'TOT' },
  atleti: { id: 'atleti', name: 'أتلتيكو مدريد', short: 'ATM', c1: '#cb3524', c2: '#f4f5f8', c3: '#1c2c5b', pattern: 'stripes', shape: 'shield', text: 'ATM' },
  dortmund: { id: 'dortmund', name: 'بوروسيا دورتموند', short: 'BVB', c1: '#fde100', c2: '#111111', c3: '#ffffff', pattern: 'hoops', shape: 'circle', text: 'BVB' },
  napoli: { id: 'napoli', name: 'نابولي', short: 'NAP', c1: '#12a0d7', c2: '#ffffff', c3: '#1c2c5b', pattern: 'solid', shape: 'circle', text: 'NAP' },
  nassr: { id: 'nassr', name: 'النصر', short: 'NSR', c1: '#f7d117', c2: '#1c3f94', c3: '#ffffff', pattern: 'solid', shape: 'shield', text: 'NSR' },
  hilal: { id: 'hilal', name: 'الهلال', short: 'HIL', c1: '#0b6ec7', c2: '#ffffff', c3: '#0a2a5e', pattern: 'solid', shape: 'shield', text: 'HIL' },
  ahly: { id: 'ahly', name: 'الأهلي المصري', short: 'AHL', c1: '#c8102e', c2: '#ffffff', c3: '#111111', pattern: 'solid', shape: 'shield', text: 'AHL' },
  zamalek: { id: 'zamalek', name: 'الزمالك', short: 'ZAM', c1: '#f4f5f8', c2: '#c8102e', c3: '#111111', pattern: 'solid', shape: 'shield', text: 'ZAM' },
  miami: { id: 'miami', name: 'إنتر ميامي', short: 'MIA', c1: '#f7b5cd', c2: '#111111', c3: '#ffffff', pattern: 'solid', shape: 'shield', text: 'MIA' },
  alhilal: { id: 'alhilal', name: 'الهلال', short: 'HIL', c1: '#0b6ec7', c2: '#ffffff', c3: '#0a2a5e', pattern: 'solid', shape: 'shield', text: 'HIL' },
  roma: { id: 'roma', name: 'روما', short: 'ROM', c1: '#8e1f2f', c2: '#f0bc42', c3: '#ffffff', pattern: 'solid', shape: 'shield', text: 'ROM' },
  ajax: { id: 'ajax', name: 'أياكس', short: 'AJX', c1: '#d2122e', c2: '#ffffff', c3: '#111111', pattern: 'sash', shape: 'shield', text: 'AJX' },
  benfica: { id: 'benfica', name: 'بنفيكا', short: 'BEN', c1: '#e32636', c2: '#ffffff', c3: '#111111', pattern: 'solid', shape: 'shield', text: 'BEN' },
  porto: { id: 'porto', name: 'بورتو', short: 'POR', c1: '#0033a0', c2: '#ffffff', c3: '#d4af37', pattern: 'stripes', shape: 'circle', text: 'FCP' },
};

const cache: Record<string, string> = {};

export function drawCrest(g: CanvasRenderingContext2D, club: Club, cx: number, cy: number, size: number) {
  const S = size;
  const half = S / 2;
  const path = () => {
    g.beginPath();
    if (club.shape === 'circle') {
      g.arc(cx, cy, S * 0.44, 0, Math.PI * 2);
    } else {
      const w = S * 0.4, h = S * 0.44;
      g.moveTo(cx - w, cy - h);
      g.lineTo(cx + w, cy - h);
      g.lineTo(cx + w, cy + h * 0.25);
      g.quadraticCurveTo(cx + w * 0.6, cy + h * 1.15, cx, cy + h * 1.3);
      g.quadraticCurveTo(cx - w * 0.6, cy + h * 1.15, cx - w, cy + h * 0.25);
      g.closePath();
    }
  };
  g.save();
  path(); g.clip();
  g.fillStyle = club.c1; g.fillRect(cx - half, cy - half, S, S);
  if (club.pattern === 'stripes') {
    g.fillStyle = club.c2;
    for (let i = 0; i < 5; i += 2) g.fillRect(cx - half + (i * S) / 5, cy - half, S / 5, S);
  } else if (club.pattern === 'hoops') {
    g.fillStyle = club.c2;
    for (let i = 0; i < 5; i += 2) g.fillRect(cx - half, cy - half + (i * S) / 5, S, S / 5);
  } else if (club.pattern === 'sash') {
    g.fillStyle = club.c2;
    g.save(); g.translate(cx, cy); g.rotate(-0.6); g.fillRect(-S, -S * 0.13, S * 2, S * 0.26); g.restore();
  } else if (club.pattern === 'halves') {
    g.fillStyle = club.c2; g.fillRect(cx, cy - half, half, S);
  }
  g.strokeStyle = club.c3; g.lineWidth = S * 0.05;
  g.beginPath(); g.arc(cx, cy, S * 0.33, 0, Math.PI * 2); g.stroke();
  g.fillStyle = club.c3;
  g.font = `bold ${S * 0.22}px system-ui, sans-serif`;
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(club.text, cx, cy + S * 0.01);
  g.restore();
  g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = S * 0.035;
  path(); g.stroke();
}

export const ZV_CLUB: Club = { id: 'zv', name: 'ZV FC', short: 'ZV', c1: '#d11f2e', c2: '#f7f8fb', c3: '#e9c46a', pattern: 'stripes', shape: 'shield', text: 'ZV' };

export function crestUrl(clubId: string): string {
  if (cache[clubId]) return cache[clubId];
  const club = CLUBS[clubId] || ZV_CLUB;
  const S = 160;
  const c = document.createElement('canvas');
  c.width = S; c.height = S;
  const g = c.getContext('2d')!;
  g.clearRect(0, 0, S, S);
  drawCrest(g, club, S / 2, S / 2, S);
  const url = c.toDataURL('image/png');
  cache[clubId] = url;
  return url;
}
