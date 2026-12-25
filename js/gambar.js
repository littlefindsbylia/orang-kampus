// ============================================================
//  ORANG KAMPUS — GAMBAR (semuanya SVG yang digambar dengan kode)
// ============================================================
import { LOGO_TOKOH, LOGO_KERTAS } from './logo.js';
export const O = '#2a1a3e';
const S = (w = 8) => `stroke="${O}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const KULIT = [['#f3c49b', '#dba271'], ['#e6aa7b', '#c98757'], ['#b97b50', '#965c36']];
const RAMBUT = { h: '#2b2433', hk: '#5f5670', u: '#a9a4b5', uk: '#dcd9e4' };

// ---------- tokoh pilihan pemain ----------
export const PEMAIN = {
  l: [{ jk: 'l', rambut: 'belah', kulit: 1, baju: '#2f6fd6', kaca: 1 }, { jk: 'l', rambut: 'acak', kulit: 2, baju: '#1fb8a6', kaca: 0 }, { jk: 'l', rambut: 'cepak', kulit: 0, baju: '#5a3fc0', kaca: 0 }],
  p: [{ jk: 'p', rambut: 'jilbab', kain: '#5a3fc0', kulit: 1, baju: '#ffe3b0', kaca: 0 }, { jk: 'p', rambut: 'panjang', kulit: 1, baju: '#e8663a', kaca: 1 }, { jk: 'p', rambut: 'pendek', kulit: 0, baju: '#1fb8a6', kaca: 0 }],
};
export const PASANGAN = { l: { jk: 'p', rambut: 'panjang', kulit: 0, baju: '#e85d8a', kaca: 0 }, p: { jk: 'l', rambut: 'belah', kulit: 1, baju: '#1fb8a6', kaca: 0 } };

function rambutBelakang(w, c) {
  switch (w.rambut) {
    case 'panjang': return `<path d="M0 -156 Q-130 -160 -128 -20 Q-130 90 -112 150 L112 150 Q130 90 128 -20 Q130 -160 0 -156Z" fill="${c}" ${S()}/>`;
    case 'keriting': return `<path d="M0 -164 Q-60 -186 -92 -140 Q-142 -132 -132 -78 Q-162 -40 -130 -4 Q-146 44 -100 52 L100 52 Q146 44 130 -4 Q162 -40 132 -78 Q142 -132 92 -140 Q60 -186 0 -164Z" fill="${c}" ${S()}/>`;
    case 'sanggul': return `<circle cx="0" cy="-150" r="42" fill="${c}" ${S()}/><path d="M0 -140 Q-116 -140 -112 -20 L-100 30 L100 30 L112 -20 Q116 -140 0 -140Z" fill="${c}" ${S()}/>`;
    case 'pendek': return `<path d="M0 -150 Q-124 -150 -122 -20 Q-122 50 -92 72 L92 72 Q122 50 122 -20 Q124 -150 0 -150Z" fill="${c}" ${S()}/>`;
    case 'jilbab': return `<path d="M0 -146 Q-134 -146 -128 10 Q-126 110 -150 210 L150 210 Q126 110 128 10 Q134 -146 0 -146Z" fill="${w.kain}" ${S()}/>`;
    default: return '';
  }
}
function rambutDepan(w, c, k) {
  const kilau = (x, y) => `<path d="M${x} ${y} q26 -18 54 -16" fill="none" stroke="${k}" stroke-width="7" stroke-linecap="round"/>`;
  switch (w.rambut) {
    case 'belah': return `<path d="M-30 -146 Q-112 -140 -112 -30 L-98 -10 Q-96 -56 -64 -74 Q10 -64 60 -92 Q92 -76 98 -10 L112 -30 Q116 -150 -30 -146Z" fill="${c}" ${S()}/>${kilau(-66, -104)}`;
    case 'acak': return `<path d="M0 -158 L-44 -148 L-80 -152 L-92 -118 L-124 -96 L-108 -70 L-116 -28 L-98 -12 Q-94 -50 -78 -66 L-60 -34 L-38 -72 L-16 -40 L8 -76 L34 -42 L54 -74 Q90 -58 98 -12 L114 -30 L110 -72 L126 -100 L94 -120 L80 -152 L42 -146Z" fill="${c}" ${S()}/>${kilau(-58, -112)}`;
    case 'cepak': return `<path d="M0 -140 Q-108 -140 -108 -34 L-98 -18 Q-96 -62 -80 -78 Q0 -92 80 -78 Q96 -62 98 -18 L108 -34 Q108 -140 0 -140Z" fill="${c}" ${S()}/>${kilau(-52, -108)}`;
    case 'tipis': return `<path d="M-104 -44 Q-116 -20 -104 14 L-96 -8 Q-98 -40 -92 -64Z M104 -44 Q116 -20 104 14 L96 -8 Q98 -40 92 -64Z" fill="${c}" ${S()}/><path d="M-60 -112 Q0 -140 62 -110" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round"/>`;
    case 'poni': return `<path d="M0 -146 Q-114 -146 -112 -20 L-96 -14 Q-94 -36 -90 -44 Q0 -28 90 -44 Q94 -36 96 -14 L112 -20 Q114 -146 0 -146Z" fill="${c}" ${S()}/>${kilau(-52, -112)}`;
    case 'topi': return `<path d="M-108 -66 Q-108 -150 0 -150 Q108 -150 108 -66 Z" fill="#2459b0" ${S()}/><path d="M-114 -68 Q0 -92 114 -68 Q132 -48 104 -46 Q0 -70 -104 -46 Q-132 -48 -114 -68Z" fill="#173f86" ${S()}/><circle cx="0" cy="-112" r="13" fill="#ffc62e" ${S(5)}/>`;
    case 'panjang': return `<path d="M-10 -148 Q-116 -146 -114 -20 L-100 20 Q-96 -46 -60 -78 Q-20 -58 -10 -88 Q30 -50 82 -56 Q96 -30 100 20 L114 -20 Q118 -148 -10 -148Z" fill="${c}" ${S()}/>${kilau(-66, -110)}`;
    case 'pendek': return `<path d="M0 -146 Q-114 -146 -112 -10 L-98 10 Q-94 -44 -72 -66 Q-10 -40 40 -76 Q60 -50 90 -44 L98 10 L112 -10 Q114 -146 0 -146Z" fill="${c}" ${S()}/>${kilau(-58, -110)}`;
    case 'keriting': return `<path d="M-100 -36 Q-106 -70 -80 -74 Q-72 -100 -44 -88 Q-24 -108 0 -90 Q24 -108 44 -88 Q72 -100 80 -74 Q106 -70 100 -36 Q104 -128 0 -132 Q-104 -128 -100 -36Z" fill="${c}" ${S()}/>`;
    case 'sanggul': return `<path d="M0 -138 Q-108 -138 -106 -22 Q-92 -70 0 -92 Q92 -70 106 -22 Q108 -138 0 -138Z" fill="${c}" ${S()}/>${kilau(-60, -104)}`;
    case 'jilbab': return `<path d="M0 -146 Q-126 -146 -124 0 Q-122 110 -40 140 Q0 156 40 140 Q122 110 124 0 Q126 -146 0 -146Z M0 -98 Q84 -98 88 -8 Q90 84 40 112 Q0 130 -40 112 Q-90 84 -88 -8 Q-84 -98 0 -98Z" fill="${w.kain}" fill-rule="evenodd" ${S()}/><path d="M-90 -92 Q-60 -128 -14 -130" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="8" stroke-linecap="round"/><path d="M-60 132 Q0 178 74 128 L96 176 Q10 214 -84 180Z" fill="${w.kain}" ${S()}/>`;
    default: return '';
  }
}
function mata(x, e, p) {
  const m = x < 0 ? 1 : -1, iris = `<circle cx="${x + 2}" cy="16" r="16" fill="#5b3420"/><circle cx="${x + 2}" cy="16" r="8.5" fill="${O}"/><circle cx="${x + 8}" cy="9" r="5.5" fill="#fff"/>`;
  if (e === 'senang') return `<path d="M${x - 28} 22 Q${x} -14 ${x + 28} 22" fill="none" ${S(9)}/>`;
  if (e === 'tidur') return `<path d="M${x - 28} 14 Q${x} 34 ${x + 28} 14" fill="none" ${S(9)}/>`;
  const besar = e === 'kaget' ? 1.18 : 1, bulu = p ? `<path d="M${x - 30 * m} 8 l${-13 * m} -9 M${x - 24 * m} -1 l${-10 * m} -11" ${S(5)}/>` : '';
  let g = `<path d="M${x - 29} 16 Q${x} -12 ${x + 29} 16 Q${x + 20} 40 ${x} 40 Q${x - 20} 40 ${x - 29} 16Z" fill="#fff"/>${iris}<path d="M${x - 33} 17 Q${x} -16 ${x + 33} 17" fill="none" ${S(8)}/><path d="M${x - 17} 40 Q${x} 46 ${x + 17} 40" fill="none" ${S(4)}/>${bulu}`;
  if (e === 'lelah') g += `<path d="M${x - 31} 15 Q${x} -14 ${x + 31} 15 L${x + 27} 18 Q${x} 13 ${x - 27} 18Z" fill="${p === 9 ? '#fff' : '#d99c6e'}" ${S(5)}/><path d="M${x - 20} 54 Q${x} 63 ${x + 20} 54" fill="none" stroke="#a9653f" stroke-opacity=".75" stroke-width="5" stroke-linecap="round"/>`;
  return `<g transform="translate(${x} 16) scale(${besar}) translate(${-x} -16)">${g}</g>`;
}
function alis(e, c) {
  const y = e === 'kaget' ? -12 : 0, d = e === 'sedih' || e === 'lelah' ? 1 : 0;
  const a = d ? 'M-80 -18 Q-52 -40 -24 -36' : 'M-82 -24 Q-54 -42 -24 -28', b = d ? 'M80 -18 Q52 -40 24 -36' : 'M82 -24 Q54 -42 24 -28';
  return `<g transform="translate(0 ${y})" fill="none" stroke="${c}" stroke-width="11" stroke-linecap="round"><path d="${a}"/><path d="${b}"/></g>`;
}
const MULUT = {
  biasa: `<path d="M-28 88 Q4 102 34 84" fill="none" ${S(7)}/>`, senang: `<path d="M-36 80 Q0 92 38 80 Q32 118 0 118 Q-32 118 -36 80Z" fill="#8c2f3c" ${S(7)}/><path d="M-20 108 Q0 98 22 108 Q12 117 0 117 Q-12 117 -20 108Z" fill="#ff8f86"/>`,
  lelah: `<path d="M-24 94 Q-8 86 6 94 Q18 100 30 92" fill="none" ${S(7)}/>`, sedih: `<path d="M-28 100 Q0 82 28 100" fill="none" ${S(7)}/>`, kaget: `<ellipse cx="2" cy="96" rx="14" ry="17" fill="#8c2f3c" ${S(7)}/>`, tidur: `<ellipse cx="2" cy="94" rx="9" ry="7" fill="#8c2f3c" ${S(6)}/>`,
};
// kepala dan bahu, pusat di tengah wajah, kira-kira 420 x 520
export function wajah(w, e = 'biasa') {
  const [k, kg] = KULIT[w.kulit || 0], c = w.uban ? RAMBUT.u : RAMBUT.h, ck = w.uban ? RAMBUT.uk : RAMBUT.hk, bahu = w.jk === 'l' ? 200 : 178, L = w.jk === 'l';
  const kerah = L ? `<path d="M-62 142 L0 222 L62 142 L82 172 L34 250 L0 222 L-34 250 L-82 172Z" fill="#fff" ${S()}/><path d="M0 222 V330" ${S(5)}/>` : `<path d="M-52 146 Q0 212 52 146" fill="${k}" ${S()}/>`;
  const muda = w.muda ? `<path d="M-58 138 Q0 214 58 138 Q92 148 78 182 Q0 246 -78 182 Q-92 148 -58 138Z" fill="${w.baju}" ${S()}/><path d="M-24 206 V250 M24 206 V250" stroke="#fff" stroke-width="8" stroke-linecap="round"/>` : '';
  return `<g>${rambutBelakang(w, c)}<path d="M${-bahu} 340 Q${-bahu - 6} 180 -84 148 Q0 124 84 148 Q${bahu + 6} 180 ${bahu} 340Z" fill="${w.baju}" ${S()}/><path d="M-40 92 V152 Q0 196 40 152 V92Z" fill="${kg}" ${S()}/>${w.muda && w.rambut !== 'jilbab' ? muda : w.rambut === 'jilbab' ? '' : kerah}
  ${w.rambut === 'jilbab' ? '' : `<path d="M-100 -4 q-28 -12 -26 16 q4 32 30 30Z M100 -4 q28 -12 26 16 q-4 32 -30 30Z" fill="${kg}" ${S(7)}/>`}
  <path d="M-104 -46 L-102 26 Q-96 ${L ? 78 : 84} -50 ${L ? 114 : 118} Q-22 134 0 134 Q22 134 50 ${L ? 114 : 118} Q96 ${L ? 78 : 84} 102 26 L104 -46 Q92 -124 0 -124 Q-92 -124 -104 -46Z" fill="${k}" ${S()}/><path d="M60 106 Q92 76 98 26 L98 -8 Q84 58 38 122Z" fill="${kg}" opacity=".5"/>
  <ellipse cx="-68" cy="62" rx="17" ry="10" fill="#ff7f78" opacity="${L && !w.anak ? .28 : .55}"/><ellipse cx="70" cy="62" rx="17" ry="10" fill="#ff7f78" opacity="${L && !w.anak ? .28 : .55}"/>
  ${mata(-50, e, !L)}${mata(50, e, !L)}${alis(e, w.uban ? '#7d7788' : O)}<path d="M-4 42 Q-13 62 -2 66 Q6 68 11 64" fill="none" ${S(6)}/>${w.kumis ? `<path d="M-34 80 Q0 62 36 80 Q18 86 0 80 Q-18 86 -34 80Z" fill="${c}" ${S(5)}/>` : ''}${MULUT[e] || MULUT.biasa}${rambutDepan(w, c, ck)}
  ${w.kaca ? `<g fill="#bfeaff" fill-opacity=".14" ${S(7)}><rect x="-90" y="-12" width="76" height="60" rx="20"/><rect x="14" y="-12" width="76" height="60" rx="20"/></g><path d="M-14 10 Q0 0 14 10 M-90 8 L-102 2 M90 8 L102 2" fill="none" ${S(7)}/>` : ''}</g>`;
}
export const toga = `<g transform="translate(0 6)"><path d="M-88 -140 L-90 -92 Q0 -66 90 -92 L88 -140Z" fill="#3b2a78" ${S()}/><path d="M0 -204 L166 -148 L0 -96 L-166 -148Z" fill="#5a3fc0" ${S()}/><path d="M0 -150 L132 -132 L136 -70" fill="none" ${S(16)}/><path d="M0 -150 L132 -132 L136 -70" fill="none" stroke="#ffc62e" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M122 -72 h28 l8 44 h-44Z" fill="#ffc62e" ${S(7)}/></g>`;
export const potretSvg = (w, e, kelas = '', atas = '') => `<svg class="${kelas}" viewBox="-215 -205 430 430" aria-hidden="true">${wajah(w, e)}${atas}</svg>`;

// ---------- latar ----------
const awan = (x, y, k = 1) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0 0 q-14 0 -14 -12 q0 -12 14 -12 q4 -16 20 -14 q12 0 16 12 q18 -4 20 12 q0 14 -14 14Z" fill="#fff" opacity=".9"/>`;
export const LANGIT = { pagi: ['#9fe0ee', '#e4f7ef'], siang: ['#7fd0ef', '#cdeefa'], sore: ['#ffb067', '#ffe0a0'], malam: ['#2c2a63', '#514a9c'], hujan: ['#8aa3b8', '#c3d2dc'], salju: ['#b9d4ea', '#eef6fb'] };
let nomor = 0;
function langit(x, y, w, h, c, isi = '') {
  const id = 'j' + (++nomor), [a, b] = LANGIT[c]; let q = '';
  if (c === 'pagi' || c === 'siang') q = `<circle cx="${x + w * .76}" cy="${y + h * .28}" r="${h * .13}" fill="#ffd84d"/>` + awan(x + w * .2, y + h * .4, .6) + awan(x + w * .58, y + h * .62, .45);
  if (c === 'sore') q = `<circle cx="${x + w * .5}" cy="${y + h * .72}" r="${h * .2}" fill="#ff7a3d"/>` + awan(x + w * .12, y + h * .36, .5);
  if (c === 'malam') q = `<circle cx="${x + w * .74}" cy="${y + h * .3}" r="${h * .13}" fill="#fff3c4"/><g fill="#fff">${[[.15, .2], [.34, .44], [.5, .16], [.24, .68], [.88, .6], [.6, .56]].map(([i, j]) => `<circle cx="${x + w * i}" cy="${y + h * j}" r="1.8"/>`).join('')}</g>`;
  if (c === 'hujan') q = `<g stroke="#eaf3f8" stroke-width="2.4" stroke-linecap="round" class="hujan">${[...Array(16)].map((_, i) => `<path d="M${x + (i * 37 % 100) / 100 * w} ${y + (i * 53 % 90) / 100 * h} l-4 12"/>`).join('')}</g>`;
  if (c === 'salju') q = `<g fill="#fff" class="salju">${[...Array(20)].map((_, i) => `<circle cx="${x + (i * 37 % 100) / 100 * w}" cy="${y + (i * 53 % 96) / 100 * h}" r="${1.6 + i % 3 * .7}"/>`).join('')}</g>`;
  return `<defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient><clipPath id="${id}c"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/></clipPath></defs><g clip-path="url(#${id}c)"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${id})"/>${q}${isi}</g>`;
}
const jendela = (x, y, w, h, c, isi) => langit(x, y, w, h, c, isi) + `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="none" ${S(5)}/><path d="M${x + w / 2} ${y} V${y + h} M${x - 6} ${y + h + 2} H${x + w + 6}" ${S(5)}/>`;
const pohon = (x, y, k = 1, c = '#2fa06b') => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-6 0 V-44 H6 V0Z" fill="#9a6238" ${S(4)}/><path d="M0 -104 Q-42 -100 -36 -64 Q-52 -34 0 -34 Q52 -34 36 -64 Q42 -100 0 -104Z" fill="${c}" ${S(4)}/></g>`;
const gedung = c => `<g><rect x="60" y="74" width="280" height="100" fill="${c}" ${S(4)}/><path d="M50 74 L200 26 L350 74Z" fill="#e8663a" ${S(4)}/>${[84, 130, 244, 290].map(x => `<rect x="${x}" y="96" width="26" height="34" rx="3" fill="#cdeefa" ${S(3)}/>`).join('')}<path d="M178 174 V116 Q200 96 222 116 V174Z" fill="#5a3fc0" ${S(4)}/></g>`;
const buku = (x, y, n) => { const C = ['#ff7a3d', '#1fb8a6', '#5a3fc0', '#ffc62e', '#e85d8a', '#2f6fd6']; let o = '', p = x; for (let i = 0; i < n; i++) { const w = 7 + (i * 5) % 5, h = 24 + (i * 7) % 11; o += `<rect x="${p}" y="${y - h}" width="${w}" height="${h}" rx="1.5" fill="${C[i % 6]}" ${S(2)}/>`; p += w + .6; } return o; };
export function latar(tmp, o = {}) {
  const H = o.H || 200, dasar = (a, b) => `<rect width="400" height="${H}" fill="${a}"/><rect y="${H - 42}" width="400" height="42" fill="${b}"/>`;
  switch (tmp) {
    case 'kelas': return dasar('#cfeee6', '#b98a5b') + `<rect x="36" y="22" width="200" height="98" rx="8" fill="#2f7d6d" ${S(5)}/><path d="M56 48 h84 M56 66 h120 M56 84 h64" stroke="#eafff7" stroke-width="4" stroke-linecap="round" opacity=".85"/><path d="M176 92 q14 -26 30 0" fill="none" stroke="#ffc62e" stroke-width="4"/>` + [30, 116, 202, 288].map(x => `<g><path d="M${x} 176 h72 v10 h-72Z" fill="#ffc98a" ${S(4)}/><path d="M${x + 8} 186 v22 M${x + 64} 186 v22" ${S(4)}/></g>`).join('');
    case 'ruang': return dasar('#ffe7b8', '#c9925c') + jendela(28, 20, 116, 88, o.waktu || 'siang', pohon(60, 116, .62)) + `<path d="M176 62 h120" ${S(6)}/>` + buku(184, 60, 11) + `<rect x="0" y="152" width="400" height="60" fill="#a8683d" ${S(5)}/><path d="M22 150 h70 v-9 h-70Z M28 141 h62 v-9 h-62Z" fill="#fff" ${S(3)}/>`;
    case 'koridor': return dasar('#ffdcae', '#d9a873') + [18, 146, 274].map(x => langit(x, 18, 100, 128, o.waktu || 'siang', pohon(x + 50, 150, .8)) + `<path d="M${x} 146 V66 Q${x + 50} 4 ${x + 100} 66 V146" fill="none" ${S(6)}/>`).join('') + `<path d="M0 158 H400" ${S(5)}/>`;
    case 'rapat': return dasar('#dcd6f7', '#8d7cc9') + `<rect x="130" y="18" width="140" height="74" rx="6" fill="#fff" ${S(5)}/><path d="M150 76 l24 -22 l20 12 l30 -34 l24 14" fill="none" stroke="#ff7a3d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="200" cy="184" rx="216" ry="44" fill="#b97f4d" ${S(5)}/>` + [70, 330].map(x => `<path d="M${x - 20} 160 h40 l-4 20 h-32Z" fill="#fff" ${S(3)}/>`).join('') + `<circle cx="40" cy="42" r="20" fill="#fff" ${S(4)}/><path d="M40 30 V42 L50 48" fill="none" ${S(4)}/>`;
    case 'kafe': return dasar('#ffcfa6', '#a5603a') + jendela(210, 24, 160, 92, o.waktu || 'sore') + `<path d="M0 26 h180 l-10 26 h-160Z" fill="#1fb8a6" ${S(4)}/><path d="M30 26 l-4 26 M66 26 l-2 26 M102 26 v26 M138 26 l3 26" stroke="#fff" stroke-width="12"/><rect x="0" y="154" width="400" height="60" fill="#7d4527" ${S(5)}/><g transform="translate(74 152)"><path d="M-20 -26 h40 v18 q0 10 -10 10 h-20 q-10 0 -10 -10Z" fill="#fff" ${S(4)}/><path d="M20 -22 q14 2 0 16" fill="none" ${S(4)}/><path d="M-8 -34 q-6 -8 0 -16 M8 -34 q-6 -8 0 -16" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>`;
    case 'malam': return dasar('#3d3576', '#2c2558') + jendela(34, 20, 110, 88, 'malam') + `<rect x="0" y="152" width="400" height="60" fill="#5b3d6e" ${S(5)}/><path d="M318 152 V92 L286 66" fill="none" ${S(6)}/><path d="M262 82 L290 46 L312 72Z" fill="#ffc62e" ${S(4)}/><path d="M266 86 L200 152 H336 L310 76Z" fill="#ffe99a" opacity=".32"/><path d="M190 152 l12 -48 h74 l12 48Z" fill="#cfe6ff" ${S(4)}/>`;
    case 'rumah': return dasar('#ffe0d2', '#c98f66') + jendela(36, 22, 104, 84, o.waktu || 'sore') + `<path d="M196 152 v-36 q0 -18 18 -18 h130 q18 0 18 18 v36Z" fill="#1fb8a6" ${S(5)}/><path d="M184 128 q22 0 22 24 v24 h148 v-24 q0 -24 22 -24 q14 0 14 18 v40 h-220 v-40 q0 -18 14 -18Z" fill="#179a8b" ${S(5)}/><rect x="222" y="28" width="46" height="36" rx="3" fill="#fff" ${S(4)}/><path d="M230 58 l10 -14 l8 8 l6 -6 l8 12Z" fill="#ffc62e"/><rect x="290" y="34" width="34" height="42" rx="3" fill="#fff" ${S(4)}/><circle cx="307" cy="52" r="8" fill="#e85d8a"/>`;
    case 'sidang': return dasar('#d9d2f3', '#6d59b8') + `<path d="M40 0 h40 q-6 70 -26 130 h-14Z M360 0 h-40 q6 70 26 130 h14Z" fill="#e8364f" ${S(5)}/><rect x="120" y="20" width="160" height="70" rx="6" fill="#fff" ${S(5)}/><path d="M144 44 h112 M144 62 h74" stroke="#5a3fc0" stroke-width="6" stroke-linecap="round"/><path d="M30 156 h340 v56 h-340Z" fill="#5a3fc0" ${S(5)}/>${[90, 200, 310].map(x => `<path d="M${x - 22} 144 h44 v12 h-44Z" fill="#ffc62e" ${S(3)}/>`).join('')}`;
    case 'wisuda': return dasar('#ffd873', '#c8661f') + [...Array(12)].map((_, i) => `<path d="M200 210 L${200 + 420 * Math.cos(Math.PI + i * .27)} ${210 + 420 * Math.sin(Math.PI + i * .27)} L${200 + 420 * Math.cos(Math.PI + i * .27 + .13)} ${210 + 420 * Math.sin(Math.PI + i * .27 + .13)}Z" fill="#fff" opacity=".3"/>`).join('') + [...Array(22)].map((_, i) => `<rect x="${(i * 67) % 396}" y="${(i * 41) % 140}" width="7" height="11" rx="1.5" transform="rotate(${i * 37} ${(i * 67) % 396} ${(i * 41) % 140})" fill="${['#ff7a3d', '#5a3fc0', '#1fb8a6', '#e85d8a', '#fff'][i % 5]}"/>`).join('') + `<path d="M0 162 h400 v50 h-400Z" fill="#5a3fc0" ${S(5)}/>`;
    case 'luar': return langit(0, 0, 400, H, o.waktu || 'siang') + `<path d="M0 ${H - 62} Q100 ${H - 92} 200 ${H - 64} T400 ${H - 70} V${H} H0Z" fill="#8ed07f" ${S(4)}/>${pohon(50, H - 34, .9)}${pohon(352, H - 30, 1.05, '#3cb37e')}<path d="M110 ${H - 26} h52 v-34 l-26 -20 l-26 20Z" fill="#ffe7b8" ${S(4)}/><path d="M128 ${H - 26} v-18 h16 v18Z" fill="#e8663a" ${S(3)}/>`;
    case 'salju': return langit(0, 0, 400, H, 'salju') + `<path d="M40 ${H - 40} V70 L74 40 L108 70 V${H - 40}Z M112 ${H - 40} V56 L150 22 L188 56 V${H - 40}Z M300 ${H - 40} V74 L336 42 L372 74 V${H - 40}Z" fill="#c98f7a" ${S(4)}/><g fill="#ffe99a" ${S(2.5)}>${[[62, 84], [84, 84], [134, 76], [154, 76], [134, 108], [154, 108], [320, 90], [344, 90]].map(([x, y]) => `<rect x="${x}" y="${y}" width="13" height="18"/>`).join('')}</g><path d="M30 72 L74 34 L118 72 L108 72 L74 46 L40 72Z M100 58 L150 12 L200 58 L188 58 L150 26 L112 58Z M290 76 L336 36 L382 76 L372 76 L336 48 L300 76Z" fill="#fff" ${S(3)}/><path d="M0 ${H - 46} Q120 ${H - 62} 220 ${H - 46} T400 ${H - 50} V${H} H0Z" fill="#fff" ${S(4)}/>`;
    default: return dasar('#ffe7b8', '#c9925c');
  }
}
// banner kejadian: latar + tokoh
export function adegan(tmp, w, e, o = {}) {
  const orang = (w ? `<g class="napas" transform="translate(292 112) scale(.44)">${wajah(w, e)}</g>` : '') + (o.pemain ? `<g transform="translate(${w ? 108 : 200} ${o.toga ? 122 : 116}) scale(${w ? .42 : .44})">${wajah(o.pemain, o.ek)}${o.toga ? toga : ''}</g>` : '');
  return `<svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${latar(tmp, o)}</svg><svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${orang}</svg>`;
}

// ---------- meja kerja: benda-bendanya mengikuti keadaan permainan ----------
export function meja(d) {
  const tumpuk = Math.round(d.a / 11), kertas = [...Array(tumpuk)].map((_, i) => `<path d="M${34 + (i * 7) % 6} ${186 - i * 8} h70 v8 h-70Z" fill="${['#fff', '#ffe9b8', '#d8f3ee'][i % 3]}" ${S(2.5)}/>`).join('');
  const kel = d.kel, or = [d.pemain]; if (kel.pas) or.push(PASANGAN[d.pemain.jk]); if (kel.ibu) or.push({ jk: 'p', rambut: 'jilbab', kain: '#c98bb8', kulit: 1, baju: '#fbe6f1', uban: 1 }); const lebar = or.length + (kel.anak > 0 ? .7 : 0);
  const foto = `<g transform="translate(314 26)"><rect width="70" height="56" rx="4" fill="#fff" ${S(4)}/><clipPath id="fk"><rect x="4" y="4" width="62" height="48"/></clipPath><g clip-path="url(#fk)"><rect width="70" height="56" fill="#bfe9f5"/>${or.map((w, i) => `<g transform="translate(${35 + (i - (lebar - 1) / 2) * 24} 34) scale(.105)">${wajah(w, 'senang')}</g>`).join('')}${kel.anak > 0 ? `<g transform="translate(${35 + (or.length - (lebar - 1) / 2) * 24 - 5} ${kel.anak < 4 ? 46 : 41}) scale(${kel.anak < 4 ? .055 : kel.anak < 11 ? .075 : .095})">${wajah({ jk: 'l', rambut: 'poni', kulit: 1, baju: '#1fb8a6', muda: 1, anak: 1 }, 'senang')}</g>` : ''}</g></g>`;
  const dn = d.s3 ? (d.salju ? ['#dfe6f3', '#8b99b8'] : ['#ffe3cf', '#c9925c']) : d.waktu === 'malam' ? ['#6a5fae', '#4a3f86'] : ['#ffe7b8', '#e9b877'];
  return `<svg viewBox="0 0 400 210" preserveAspectRatio="xMidYMid meet" overflow="visible" aria-hidden="true"><rect x="-1200" y="-900" width="2800" height="1100" fill="${dn[0]}"/>${jendela(18, 16, 104, 84, d.waktu, d.salju ? '' : pohon(44, 112, .5 + Math.min(.55, d.sem * .02)))}
  <path d="M128 40 h64" ${S(5)}/>${buku(131, 38, Math.min(7, 2 + Math.ceil(d.karya / 4)))}<path d="M128 84 h64" ${S(5)}/>${buku(131, 82, Math.max(0, Math.min(5, Math.ceil(d.karya / 4) - 5)))}${d.lv >= 2 ? `<g transform="translate(176 72)"><path d="M-7 10 h14 M0 10 V2" ${S(3)}/><path d="M-8 -12 h16 v6 q0 9 -8 9 q-8 0 -8 -9Z" fill="#ffc62e" ${S(3)}/></g>` : ''}${foto}
  <g class="napas" transform="translate(252 106) scale(.37)">${wajah(d.pemain, d.ek)}${d.gb ? toga : ''}</g>
  <path d="M-1200 150 H1600 V1200 H-1200Z" fill="${d.s3 ? '#8f6a52' : '#a8683d'}" ${S(5)}/><path d="M-1200 162 H1600" stroke="#fff" stroke-opacity=".18" stroke-width="5"/>${kertas}
  <g transform="translate(252 194)"><path d="M-46 -48 h92 q6 0 6 6 v42 h-104 v-42 q0 -6 6 -6Z" fill="#dfe4ee" ${S(4)}/><circle cx="0" cy="-24" r="7" fill="#5a3fc0"/><path d="M-60 0 h120 l6 10 h-132Z" fill="#b9c1d3" ${S(4)}/></g>
  <g transform="translate(150 178)"><path d="M-14 -20 h28 v22 q0 8 -8 8 h-12 q-8 0 -8 -8Z" fill="#1fb8a6" ${S(4)}/><path d="M14 -14 q12 2 0 14" fill="none" ${S(4)}/>${d.ek === 'lelah' ? '' : `<path class="uap" d="M-4 -28 q-5 -7 0 -14 M6 -28 q-5 -7 0 -14" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>`}</g>
  <g transform="translate(346 176)"><path d="M-22 -26 h44 v34 h-44Z" fill="#fff" ${S(4)}/><path d="M-22 -26 h44 v11 h-44Z" fill="#e8364f" ${S(4)}/><text y="4" text-anchor="middle" font-family="Lilita" font-size="17" fill="${O}">${d.pekan}</text></g>${d.kuota ? `<g transform="translate(66 ${182 - tumpuk * 8})"><path d="M-24 4 q0 -20 24 -20 q24 0 24 20Z" fill="#ffa347" ${S(3)}/><circle cx="-18" cy="-8" r="11" fill="#ffa347" ${S(3)}/><path d="M-27 -14 l-1 -10 l8 5 M-11 -17 l5 -8 l3 9" fill="#ffa347" ${S(3)}/><path d="M-23 -8 q2 3 4 0 M-15 -8 q2 3 4 0" fill="none" ${S(2)}/><path d="M23 0 q14 2 10 -12" fill="none" ${S(6)}/></g>` : ''}</svg>`;
}

// ---------- logo ----------
export const sinar = (cx, cy, n = 18) => [...Array(n)].map((_, i) => { const a = i * 2 * Math.PI / n, b = a + Math.PI / n; return `<path d="M${cx} ${cy} L${(cx + 1900 * Math.cos(a)).toFixed(0)} ${(cy + 1900 * Math.sin(a)).toFixed(0)} L${(cx + 1900 * Math.cos(b)).toFixed(0)} ${(cy + 1900 * Math.sin(b)).toFixed(0)}Z" fill="#fff" opacity=".14"/>`; }).join('');
const kata = (s, y, z, f, x) => { const a = `text-anchor="middle" font-family="Lilita" font-size="${z}" letter-spacing="3" stroke-linejoin="round" paint-order="stroke"`; return `<g transform="translate(${x} ${y}) rotate(-3)"><text ${a} y="14" fill="${O}" stroke="${O}" stroke-width="52">${s}</text><text ${a} fill="#fff" stroke="#fff" stroke-width="28">${s}</text><text ${a} fill="${f}">${s}</text></g>`; };
export const tulisanLogo = kata('ORANG', 0, 168, '#ff7a3d', -40) + kata('KAMPUS', 158, 206, '#5a3fc0', 10);
const balon = (x, y, w, s, kanan) => { const tx = kanan ? x + w - 50 : x + 50, l = kanan ? 22 : -22; return `<g><path d="M${x + 24} ${y} h${w - 48} q24 0 24 24 v32 q0 24 -24 24 H${tx + 18} l${l} 30 l${-36 - l} -30 H${x + 24} q-24 0 -24 -24 v-32 q0 -24 24 -24Z" fill="#fff" ${S(7)}/><text x="${x + w / 2}" y="${y + 52}" text-anchor="middle" font-family="Baloo" font-weight="700" font-size="33" fill="${O}">${s}</text></g>`; };
// gambar beranda; bagian tengah 1080 x 1130 selalu utuh, sisanya melebar di layar lebar
export function gambarBeranda() {
  return `<svg viewBox="0 40 1080 1090" preserveAspectRatio="xMidYMax meet" overflow="visible" aria-label="Orang Kampus"><g transform="translate(0 0)"><rect x="-2000" y="-1500" width="2540" height="2640" fill="#1fb8a6"/><rect x="540" y="-1500" width="2540" height="2640" fill="#ffc62e"/>${sinar(540, 760)}<circle cx="540" cy="740" r="320" fill="#fff6e3" opacity=".6"/><g class="napasBesar"><g transform="translate(540 750) scale(1.04)">${LOGO_TOKOH}</g></g><g transform="translate(540 750) scale(1.04)">${LOGO_KERTAS}</g></g><g class="ayunA">${balon(30, 520, 250, 'Kapan lulus?', true)}</g><g class="ayunB">${balon(722, 590, 336, 'Izin bertanya, Pak…', false)}</g><g transform="translate(545 205)">${tulisanLogo}</g></svg>`;
}
export { LOGO_TOKOH, LOGO_KERTAS };

// ---------- ikon ----------
const G = {
  papan: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M7 8h6M7 11h9M9 20l3-4 3 4"/>', pena: '<path d="M4 20l1.2-5L16 4.2a2 2 0 0 1 2.8 0l1 1a2 2 0 0 1 0 2.8L9 18.8 4 20zM14 6.5l3.5 3.5"/>', obrol: '<path d="M4 5h11a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H9l-4 3v-3H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM20 9.5v8.5l-3-2.200h-5"/>',
  tangan: '<path d="M12 20S4 15 4 9.500a4 4 0 0 1 8-1 4 4 0 0 1 8 1C20 15 12 20 12 20z"/><path d="M8 11h2l1.200-2 1.800 4 1-2h2"/>', map: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM8 13h8"/>', koper: '<rect x="3" y="8" width="18" height="11" rx="2"/><path d="M9 8V6a1.500 1.500 0 0 1 1.500-1.500h3A1.500 1.500 0 0 1 15 6v2M3 13h18M12 12v2"/>',
  hati: '<path d="M12 20S3.500 14.800 3.500 9A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 8.500 2c0 5.800-8.500 11-8.500 11z"/>', bulan: '<path d="M20 14.500A8 8 0 1 1 10 4a6.500 6.500 0 0 0 10 10.500zM15 4h4l-4 4h4"/>', bahasa: '<path d="M3 6h9M7.500 4v2M10 6c0 4-3 7-6 8M5 9c1 3 4 4.500 6 5M12 20l4.500-10L21 20M13.500 17h6"/>',
  bagi: '<circle cx="6" cy="12" r="2.500"/><circle cx="17.500" cy="5.500" r="2.500"/><circle cx="17.500" cy="18.500" r="2.500"/><path d="M8.200 10.800l7-4M8.200 13.200l7 4"/>', koleksi: '<path d="M6 4h12v16l-6-4-6 4z"/>', tanya: '<path d="M8.500 9a3.500 3.500 0 1 1 5 3.200c-1 .5-1.500 1.200-1.500 2.300M12 18.500v.1"/>', atur: '<path d="M4 8h9M17 8h3M4 16h3M11 16h9"/><circle cx="15" cy="8" r="2"/><circle cx="9" cy="16" r="2"/>',
  jeda: '<path d="M8.500 5.500v13M15.500 5.500v13"/>', petir: '<path d="M13 3L5 13.500h6L10 21l8-10.500h-6z"/>', uang: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.800"/>', bintang: '<path d="M12 3.500l2.600 5.400 5.900.8-4.300 4.100 1 5.900L12 16.900l-5.200 2.800 1-5.900L3.500 9.700l5.900-.8z"/>', kunci: '<rect x="5" y="10.500" width="14" height="9.500" rx="2"/><path d="M8 10.500V8a4 4 0 0 1 8 0v2.500"/>', silang: '<path d="M6 6l12 12M18 6L6 18"/>', kiri: '<path d="M14.500 5l-7 7 7 7"/>', centang: '<path d="M5 12.500l4.500 4.500L19 7.500"/>', buku: '<path d="M12 6.500C10 5 7 4.500 4 5v13c3-.5 6 0 8 1.500 2-1.500 5-2 8-1.500V5c-3-.5-6 0-8 1.500zM12 6.500v13"/>', ulang: '<path d="M4 12a8 8 0 1 0 2.500-5.800M4 4v4h4"/>', topi: '<path d="M12 5L2.500 9.500 12 14l9.500-4.500zM6 11.500V16c3 2.500 9 2.500 12 0v-4.500M21.500 9.500V15"/>',
  yt: '<path d="M9.500 7.500v9l8-4.500z" fill="currentColor"/>', ig: '<rect x="5" y="5" width="14" height="14" rx="4"/><circle cx="12" cy="12" r="3"/><path d="M16 8v.1"/>', tt: '<path d="M13.500 4v11a3.500 3.500 0 1 1-3.500-3.500M13.500 4c.4 3 2.200 4.600 5 4.800"/>', fb: '<path d="M14 20v-7h2.800l.5-3H14V8.200c0-1 .5-1.700 1.800-1.700h1.500V4c-3.800-.9-6.300.6-6.300 3.800V10H8.500v3H11v7z" fill="currentColor" stroke="none"/>', toko: '<path d="M6 9h12l-1 10H7zM9 9a3 3 0 0 1 6 0"/>',
};
export const ikon = (n, k = '') => `<svg class="ikon ${k}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${G[n] || ''}</svg>`;
