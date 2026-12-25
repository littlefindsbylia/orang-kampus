// Memastikan waktu berjalan masuk akal: mahasiswa yang lulus tidak kembali sebagai mahasiswa, masa studi wajar, cuplikan selalu terjadi. Jalankan: node tools/uji_orang.mjs 300
import * as I from '../js/inti.js'; import { KELUARGA, KERJA } from '../js/data.js'; import { uraiMhs, UMUR_MAKS, PERAN } from '../js/orang.js'; import { LATAR } from '../js/pekan.js'; import { CUPLIK } from '../js/tambahan.js'; import { GAYA, main1 } from './sim.mjs';
const N = +process.argv[2] || 200, R = l => l[Math.floor(Math.random() * l.length)]; let kembali = 0, lama = 0, cup = 0, cupKena = 0, purna = 0, umurMaks = 0, gen = 0; const momen = {}, muncul = new Set(), contoh = [], hilang = [];
for (let i = 0; i < N; i++) {
  const lulus = {}, awal = {}; let tunggu = null; const s = I.baru({ nama: 'Bot', jk: i % 2 ? 'l' : 'p', kerja: Object.keys(KERJA)[i % 3], latar: ['', ...Object.keys(LATAR)][i % 7], kel: Object.keys(KELUARGA)[i % 5], seed: i * 131 + 3 });
  main1(s, i % 3 ? GAYA.cermat : GAYA.asal, (k, ok) => ok.length ? R(ok) : 0, (q, c, k) => {
    if (!c) { if (tunggu) hilang.push([tunggu, q.sem]); if (q.laporan.cuplik) { cup++; tunggu = q.cuplik; } return; }
    if (c.k === 'momen') momen[c.id] = (momen[c.id] || 0) + 1; if (c.k === 'kej') muncul.add(c.id);
    if (tunggu && c.k === 'kej' && c.id === tunggu) { cupKena++; tunggu = null; }
    const def = c.k === 'kej' ? I.cari[c.id] : null, o = k.orang; if (o && /^(laksmi|jaya)$/.test(o.key) && q.flag[o.key + 'Purna']) { purna++; contoh.push('purna ' + c.id); }
    const m = o && uraiMhs(o.key); if (!m) return; const sbgAlumni = c.id === 'wisuda' || o.alumni || (def && def.orang && def.orang[1] === 'alumni');
    if (sbgAlumni) { if (c.id !== 'wisuda') lulus[o.key] ??= q.sem; else lulus[o.key] = q.sem; } else { if (lulus[o.key]) { kembali++; contoh.push(`${o.nama} ${c.id} sem ${q.sem}`); } awal[o.key] ??= q.sem; const u = q.sem - q.mhs[m.p].masuk + 1; umurMaks = Math.max(umurMaks, u); if (u > UMUR_MAKS || q.mhs[m.p].i !== m.i) { lama++; contoh.push(`umur ${u} ${o.nama} ${c.id}`); } }
  }); if (tunggu && s.sem <= 44 && s.akhir && s.lv < 4) contoh.push('cuplikan ' + tunggu + ' sem ' + s.sem); gen += s.alumni.length;
}
console.log({ permainan: N, kembaliSetelahLulus: kembali, masaStudiKelewat: lama, semesterTertua: umurMaks, purnatugasMuncul: purna, cuplikan: cup, terjadi: cupKena, alumniPerPermainan: +(gen / N).toFixed(1) }); console.log('momen', momen);
console.log('belum pernah muncul:', [...I.KEJADIAN, ...I.KEJADIAN_S3].map(k => k.id).filter(k => !muncul.has(k)).join(', ') || 'tidak ada'); console.log('cuplikan tanpa kejadian:', Object.keys(CUPLIK).filter(k => !I.cari[k]).join() || 'tidak ada'); console.log('cuplikan hilang padahal main terus:', hilang.length, hilang.slice(0, 6).join(' ')); if (contoh.length) console.log(contoh.slice(0, 12));
if (kembali || lama || purna || hilang.length) process.exit(1);
