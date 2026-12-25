// Memastikan semua akhir kisah bisa dicapai oleh pemain dengan kecenderungan berbeda. Jalankan: node tools/uji_akhir.mjs
import * as I from '../js/inti.js'; import { AKHIR, KELUARGA } from '../js/data.js'; import { cari, cariChat } from '../js/inti.js';
const kena = {}; const GAYA = { penolong: ['tolong', 'ajar'], ambisius: ['ambisi', 'uang'], keluarga: ['rumah', 'diri'], pengajar: ['ajar', 'jujur'], lelah: ['ambisi'], pindah: ['uang'] };
for (const [nm, suka] of Object.entries(GAYA)) { const h = {}; for (let i = 0; i < 120; i++) {
  const s = I.baru({ nama: 'Bot', jk: 'p', tokoh: 0, kerja: 'negeri', kel: Object.keys(KELUARGA)[i % 4], seed: i * 31 + 7 }); let n = 0;
  while (s.fase !== 'tamat' && n++ < 4000) {
    if (s.fase === 'kartu') { const c = s.kini[0], k = I.kartu(s), src = c.k === 'chat' ? cariChat[c.id].p.map(o => o[3]) : c.k === 'kej' ? cari[c.id].p.map(o => o[3]) : [], ok = k.p.map((_, q) => q).filter(q => !k.p[q].kunci && (nm === 'pindah' || !/mulai hidup baru/.test(k.p[q].label)) && (nm === 'lelah' || !/rehat panjang/.test(k.p[q].label))); let p = ok.find(q => suka.includes(src[q])); if (nm === 'lelah') p = ok.find(q => /rehat panjang/.test(k.p[q].label)) ?? p; I.pilih(s, p ?? ok[Math.floor(Math.random() * ok.length)] ?? 0); I.lanjut(s); }
    else if (s.fase === 'agenda') { const m = I.slotBebas(s), d = I.diS3(s); let a = nm === 'lelah' ? Array(m).fill('riset') : d ? ['dis', s.en < 45 ? 'rehat' : 'dis', s.r < 42 && nm !== 'ambisius' ? 'rumah' : 'promotor', 'rehat'] : nm === 'pengajar' ? ['ajar', 'bimbing', 'rehat', 'rumah'] : nm === 'ambisius' ? ['riset', 'riset', 'rehat', 'adm'] : ['riset', s.r < 45 ? 'rumah' : 'ajar', s.en < 55 ? 'rehat' : 'riset', s.a > 50 ? 'adm' : 'rehat']; I.jalani(s, a.slice(0, m)); if (!s.kini.length) I.lanjut(s); }
    else if (s.fase === 'cermin') I.sesudahCermin(s); else if (s.fase === 'naik') I.semesterBaru(s); else I.tamat(s, I.akhirKarier(s));
  } h[s.akhir] = (h[s.akhir] || 0) + 1; kena[s.akhir] = 1; } console.log(nm.padEnd(9), JSON.stringify(h)); }
console.log('belum tercapai:', Object.keys(AKHIR).filter(k => !kena[k]).join(', ') || 'tidak ada');
