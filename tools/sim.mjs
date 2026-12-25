// Bot penguji keseimbangan. Jalankan: node tools/sim.mjs 200
import * as I from '../js/inti.js'; import * as D from '../js/data.js';
const N = +process.argv[2] || 100;
const GAYA = {
  asal: { ag: s => { const a = I.agendaAda(s); return [...Array(I.slotBebas(s))].map(() => a[Math.floor(Math.random() * a.length)]); }, pil: k => k.p.map((_, i) => i).filter(i => !k.p[i].kunci).sort(() => Math.random() - .5)[0] ?? 0 },
  wajar: { ag: s => { const n = I.slotBebas(s), l = []; if (I.diS3(s)) { if (s.en < 45) l.push('rehat'); if (s.r < 42) l.push('rumah'); if (s.u < 1) l.push('kerja'); if (s.pk % 2 === 0) l.push('promotor'); while (l.length < n) l.push(l.filter(x => x === 'dis').length < 2 ? 'dis' : s.en < 60 ? 'rehat' : 'riset'); return l.slice(0, n); }
      if (s.en < 40) l.push('rehat'); if (s.r < 42) l.push('rumah'); if (s.a > 55) l.push('adm'); if (s.u < 1) l.push('proyek'); if (s.s3.st === 'siapLN') l.push('bahasa'); if (s.ajarSem <= s.pk / 2) l.push('ajar'); while (l.length < n) l.push(!l.includes('riset') ? 'riset' : s.en < 58 ? 'rehat' : Math.random() < .5 ? 'riset' : ['bimbing', 'abdi', 'rumah', 'ajar'][Math.floor(Math.random() * 4)]); return l.slice(0, n); }, pil: k => k.p.map((_, i) => i).filter(i => !k.p[i].kunci && !/Terima, mulai hidup baru|rehat panjang/.test(k.p[i].label)).sort(() => Math.random() - .5)[0] ?? 0 },
  ngebut: { ag: s => I.diS3(s) ? ['dis', 'dis', 'dis', s.en < 15 ? 'rehat' : 'riset'] : [...Array(I.slotBebas(s))].map((_, i) => i ? 'riset' : 'ajar'), pil: k => k.p.findIndex(o => !o.kunci && !/Terima, mulai hidup baru|rehat panjang/.test(o.label)) },
};
const med = a => a.sort((x, y) => x - y)[Math.floor(a.length / 2)];
for (const [nm, g] of Object.entries(GAYA)) for (const kerja of ['negeri', 'swasta', 'kontrak']) {
  const h = { akhir: {}, gb: [], sakit: 0, karya: [], ker: [], lv: [[], [], [], [], []], en: 0, r: 0, n: 0, u: [], ulang: 0, kartu: 0, dompet: 0 };
  for (let i = 0; i < N; i++) {
    const s = I.baru({ nama: 'Bot', jk: i % 2 ? 'l' : 'p', tokoh: 0, kerja, kel: Object.keys(D.KELUARGA)[i % 4], seed: i * 7919 + 13 }); let j = 0, seen = new Set();
    while (s.fase !== 'tamat' && j++ < 5000) {
      if (s.fase === 'kartu') { const c = s.kini[0]; if (!c) { I.lanjut(s); continue; } if (c.k === 'kej') { h.kartu++; if (seen.has(c.id)) h.ulang++; seen.add(c.id); } if (c.id === 'dompet') h.dompet++; const k = I.kartu(s); if (/\{|undefined|NaN|null/.test([k.t, k.x, ...k.p.map(o => o.label + (o.ket || ''))].join())) throw new Error('teks ' + JSON.stringify(k)); const r = I.pilih(s, g.pil(k)); if (/\{|undefined|NaN/.test(r.teks)) throw new Error('hasil ' + c.id + r.teks); I.lanjut(s); }
      else if (s.fase === 'agenda') { I.jalani(s, g.ag(s)); h.en += s.en; h.r += s.r; h.n++; for (const q of ['en', 'u', 'r', 'p', 'sm', 'a']) if (!Number.isFinite(s[q])) throw new Error(q); if (!s.kini.length) I.lanjut(s); }
      else if (s.fase === 'cermin') { I.sesudahCermin(s); if (s.fase === 'naik') h.lv[s.lv].push(s.sem); }
      else if (s.fase === 'naik') I.semesterBaru(s); else if (s.fase === 'puncak') { h.gb.push(s.sem); I.tamat(s, I.akhirKarier(s)); }
    }
    if (s.fase !== 'tamat') throw new Error('macet ' + s.fase + s.sem); h.akhir[s.akhir] = (h.akhir[s.akhir] || 0) + 1; h.sakit += s.sakit; h.karya.push(s.karya); h.ker.push(s.giliran); h.u.push(s.u);
  }
  console.log(nm.padEnd(7), kerja.padEnd(8), 'GB', (h.gb.length / N * 100).toFixed(0) + '%', 'sem', med(h.gb), '| naik', h.lv.slice(1).map(l => med(l)).join('/'), '| giliran', med(h.ker), 'sakit', (h.sakit / N).toFixed(1), 'dompet', (h.dompet / N).toFixed(1), 'en', (h.en / h.n).toFixed(0), 'r', (h.r / h.n).toFixed(0), 'uang', med(h.u).toFixed(0), 'ulang', (h.ulang / h.kartu * 100).toFixed(0) + '%', JSON.stringify(h.akhir));
}
