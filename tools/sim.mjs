// Bot penguji keseimbangan. Jalankan: node tools/sim.mjs 200
// asal = memilih sembarangan, pola = agenda sama terus, cermat = membaca kabar pekan, janji, dan urutan
import * as I from '../js/inti.js'; import * as D from '../js/data.js'; import { LATAR } from '../js/pekan.js';
const N = +process.argv[2] || 100, R = l => l[Math.floor(Math.random() * l.length)];
const isiAgenda = (s, l, isi) => { const n = I.slotBebas(s); while (l.length < n) l.push(isi(l)); return l.slice(0, n); };
export const GAYA = {
  asal: s => [...Array(I.slotBebas(s))].map(() => R(I.agendaAda(s))),
  pola: s => { if (I.diS3(s)) return ['promotor', 'dis', 'rehat', 'rumah']; const l = s.jab.length ? ['riset', 'rehat', 'rumah'] : ['riset', 'ajar', 'rehat', 'rumah']; if (s.a > 60) l[1] = 'adm'; if (s.u < 0) l[1] = 'proyek'; if (s.s3.st === 'siapLN') l[1] = 'bahasa'; return l.slice(0, I.slotBebas(s)); },
  cermat: s => {
    const n = I.slotBebas(s), ada = I.agendaAda(s), l = [], s3 = I.diS3(s), T = s3 ? 'dis' : 'riset'; const tambah = k => { if (l.length < n && ada.includes(k)) l.push(k); };
    if (s.en < 34) tambah('rehat'); for (const q of s.situasi.map(I.cariSituasi)) if (q && !l.includes(q.g)) tambah(q.g); for (const j of s.janji) if (!l.includes(j.g)) tambah(j.g); if (s.r < 40 && !l.includes('rumah')) tambah('rumah'); if (s.a > 58 && !s3) tambah('adm'); if (s.u < 1) tambah(s3 ? 'kerja' : 'proyek'); if (s.s3.st === 'siapLN') tambah('bahasa'); if (!l.includes(T)) tambah(T); if (s.en < 62 && !l.includes('rehat')) tambah('rehat');
    isiAgenda(s, l, x => x.filter(k => k === T).length < 2 ? T : 'rehat'); const o = ['adm', 'promotor', 'bahasa', 'proyek', 'kerja', 'ajar', 'bimbing', 'abdi', 'rehat', 'riset', 'dis', 'teman', 'rumah']; return l.slice(0, n).sort((a, b) => o.indexOf(a) - o.indexOf(b));
  },
};
const med = a => a.length ? a.sort((x, y) => x - y)[Math.floor(a.length / 2)] : '-';
export function main1(s, ag, pil, tiap) { let j = 0; while (s.fase !== 'tamat' && j++ < 6000) {
  if (s.fase === 'kartu') { const c = s.kini[0], k = I.kartu(s); if (/\{|undefined|NaN|null|object/.test([k.t || '', k.x, ...k.p.map(o => o.label + (o.ket || ''))].join())) throw new Error('teks ' + c.id + JSON.stringify(k).slice(0, 400)); if (tiap) tiap(s, c, k); const ok = k.p.map((_, q) => q).filter(q => !k.p[q].kunci && !/mulai hidup baru|rehat panjang/.test(k.p[q].label)); const r = I.pilih(s, pil(k, ok, s, c)); if (/\{|undefined|NaN|object/.test(r.teks)) throw new Error('hasil ' + c.id + r.teks); I.lanjut(s); }
  else if (s.fase === 'agenda') { const a = ag(s); if (a.length !== I.slotBebas(s) || a.some(x => !I.agendaAda(s).includes(x))) throw new Error('agenda ' + a); I.jalani(s, a); if (!s.kini.length) I.lanjut(s); }
  else if (s.fase === 'cermin') { if (tiap) tiap(s, null, null); I.sesudahCermin(s); } else if (s.fase === 'naik') I.semesterBaru(s); else I.tamat(s, I.akhirKarier(s)); } if (s.fase !== 'tamat') throw new Error('macet ' + s.fase); return s; }
if (process.argv[1].endsWith('sim.mjs')) for (const [nm, ag] of Object.entries(GAYA)) for (const kerja of ['negeri', 'swasta', 'kontrak']) {
  const h = { gb: [], sakit: 0, lv: {}, n: [], ok: 0, putus: 0, en: 0, r: 0, g: 0, akhir: {}, fokus: 0, u: [] };
  for (let i = 0; i < N; i++) { const s = I.baru({ nama: 'Bot', jk: i % 2 ? 'l' : 'p', kerja, latar: ['', ...Object.keys(LATAR)][i % 7], kel: Object.keys(D.KELUARGA)[i % 5], seed: i * 7919 + 13 }); let lv = 0;
    main1(s, q => { h.en += q.en; h.r += q.r; h.g++; return ag(q); }, (k, ok) => ok.length ? R(ok) : 0, q => { if (q.lv > lv) { lv = q.lv; (h.lv[lv] = h.lv[lv] || []).push(q.sem - 1); } }); if (s.lv === 4) h.gb.push(s.sem); h.sakit += s.sakit; h.n.push(s.giliran); h.ok += s.janjiOk; h.putus += s.janjiPutus; h.fokus += s.fokusOk; h.akhir[s.akhir] = (h.akhir[s.akhir] || 0) + 1; h.u.push(s.u); }
  console.log(nm.padEnd(7), kerja.padEnd(8), 'GB', (h.gb.length / N * 100).toFixed(0).padStart(3) + '%', 'sem', med(h.gb), '| naik', [1, 2, 3, 4].map(l => med(h.lv[l] || [])).join('/'), '| giliran', med(h.n), 'sakit', (h.sakit / N).toFixed(1), 'janji', (h.ok / N).toFixed(0) + '/' + (h.putus / N).toFixed(0), 'fokus', (h.fokus / N).toFixed(1), 'en', (h.en / h.g).toFixed(0), 'r', (h.r / h.g).toFixed(0), 'uang', med(h.u).toFixed(0), JSON.stringify(h.akhir));
}
