// Memastikan semua tipe dosen bisa muncul dengan seimbang. Jalankan: node tools/uji_tipe.mjs
import * as I from '../js/inti.js'; import { TIPE, hitungTipe, kursi } from '../js/jejak.js'; import { KELUARGA, KERJA } from '../js/data.js'; import { GAYA, main1 } from './sim.mjs';
const N = +process.argv[2] || 900, R = l => l[Math.floor(Math.random() * l.length)], T = {}, k = {}, t = {}, K = {}; let nk = 0, nt = 0; const TG = ['tolong', 'ambisi', 'rumah', 'diri', 'jujur', 'tolak', 'uang', 'ajar', 'tunda'], AG = ['ajar', 'riset', 'bimbing', 'abdi', 'adm', 'proyek', 'rumah', 'rehat'];
for (let i = 0; i < N; i++) {
  // pemain dengan kecenderungan berbeda-beda: suka satu jenis pilihan dan satu jenis kegiatan
  const st = R(TG), sa = R(AG), kuat = .15 + Math.random() * .5, s = I.baru({ nama: 'B', jk: 'l', kerja: Object.keys(KERJA)[i % 3], kel: Object.keys(KELUARGA)[i % 5], latar: '', seed: i * 37 + 1 });
  const selesai = {}; try { main1(s, q => GAYA.sedang(q).map(x => Math.random() < kuat * .6 && I.agendaAda(q).includes(sa) ? sa : x), (kk, ok, q, c) => { const src = c.k === 'kej' ? I.cari[c.id]?.p : c.k === 'chat' ? I.cariChat[c.id]?.p : null, su = src ? ok.find(j => src[j] && src[j][3] === st) : undefined; return su !== undefined && Math.random() < kuat ? su : ok.length ? R(ok) : 0; }, (q, c) => { if (!c && q.sem === 2) { for (const x in q.keg) { k[x] = (k[x] || 0) + q.keg[x]; nk += q.keg[x]; } for (const x in q.tag) { t[x] = (t[x] || 0) + q.tag[x]; nt += q.tag[x]; } T[q.tipe] = (T[q.tipe] || 0) + 1; selesai.x = 1; if (i % 6) throw new Error('cukup'); } }); } catch (e) { if (e.message !== 'cukup') throw e; }
  if (s.fase === 'tamat') { const u = kursi(s, z => I.orang(s, z)?.nama); K[u.isi + '/' + u.total] = (K[u.isi + '/' + u.total] || 0) + 1; hitungTipe(s); }
}
const p = (o, n) => Object.fromEntries(Object.entries(o).sort((a, b) => b[1] - a[1]).map(([a, b]) => [a, +(b / n).toFixed(3)]));
console.log('kegiatan', p(k, nk)); console.log('pilihan', p(t, nt)); console.log('tipe', p(T, N)); console.log('kursi', JSON.stringify(K)); const tak = Object.keys(TIPE).filter(x => !T[x]); console.log('belum muncul:', tak.join() || 'tidak ada');
