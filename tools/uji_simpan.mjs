// Menguji simpanan dan kode cadangan di sepanjang satu perjalanan. Jalankan: node tools/uji_simpan.mjs
globalThis.localStorage = { getItem() { return null; }, setItem() { } };
const P = await import('../js/simpan.js'), I = await import('../js/inti.js');
for (const [seed, kel, kerja] of [[3, 'anak', 'negeri'], [8, 'lajang', 'kontrak'], [21, 'ibu', 'swasta'], [40, 'pasangan', 'negeri'], [52, 'anak2', 'negeri']]) {
  const s = I.baru({ nama: 'Tes', jk: 'l', av: { rambut: 'koma', warna: 'hitam', kulit: 1, kaca: '', gaya: 'blazer', baju: 'biru' }, latar: ['', 'desa', 'kantor', 'lulusan'][seed % 4], kerja, kel, seed }); s.surat = 'Supaya ada yang tidak menyerah'; P.S.main = s; let n = 0, z = 0;
  while (s.fase !== 'tamat' && n++ < 3000) {
    if (!P.sah(JSON.parse(JSON.stringify(s)))) throw new Error('tidak sah ' + s.fase + JSON.stringify(s.kini));
    if (n % 20 === 0) { const k = P.buatKode(); z = Math.max(z, k.length); if (JSON.stringify(P.bacaKode(k).main) !== JSON.stringify(P.bersih(s))) throw new Error('beda'); }
    if (s.fase === 'kartu') { I.pilih(s, (n + seed) % I.kartu(s).p.length); I.lanjut(s); }
    else if (s.fase === 'agenda') { const pola = I.diS3(s) ? ['dis', 'dis', 'rehat', 'rumah'] : ['riset', 'rehat', 'rumah', 'ajar']; I.jalani(s, pola.slice(0, I.slotBebas(s))); if (!s.kini.length) I.lanjut(s); }
    else if (s.fase === 'cermin') I.sesudahCermin(s); else I.semesterBaru(s);
  }
  console.log(kel, kerja, 'selesai semester', s.sem, s.akhir, 'S3', s.s3.st, s.s3.jalur, 'panjang kode', z);
}
try { P.bacaKode('OK1.abc.def'); throw 1; } catch (e) { console.log(e.message); }
// simpanan v1.0 (folder lama lewat argumen) harus tetap bisa dilanjutkan sampai tamat
if (process.argv[2]) {
  const L = await import(process.argv[2] + '/js/inti.js'); let uji = 0, tamat = 0; const { main1, GAYA } = await import('./sim.mjs');
  for (let i = 0; i < 60; i++) for (const batas of [3, 25, 90, 180, 300]) {
    const s = L.baru({ nama: 'Lama', jk: i % 2 ? 'l' : 'p', tokoh: i % 3, kerja: ['negeri', 'swasta', 'kontrak'][i % 3], kel: ['lajang', 'pasangan', 'anak', 'ibu'][i % 4], seed: i * 97 + batas }); let n = 0;
    while (s.fase !== 'tamat' && n++ < batas) { if (s.fase === 'kartu') { const k = L.kartu(s), ok = k.p.map((_, q) => q).filter(q => !k.p[q].kunci); L.pilih(s, ok[(n + i) % ok.length] ?? 0); if (!(n === batas && i % 2)) L.lanjut(s); } else if (s.fase === 'agenda') { const a = L.agendaAda(s); L.jalani(s, [...Array(L.slotBebas(s))].map((_, q) => ['riset', 'rehat', 'rumah', 'ajar', 'dis', 'promotor'].filter(x => a.includes(x))[(q + n) % 3])); if (!s.kini.length) L.lanjut(s); } else if (s.fase === 'cermin') L.sesudahCermin(s); else L.semesterBaru(s); }
    if (s.fase === 'tamat') continue; const t = JSON.parse(JSON.stringify(s)); const di = `${s.fase} sem ${s.sem} ${JSON.stringify(s.kini)}`;
    try { I.naikkan(t); if (!P.sah(t)) throw new Error('tidak sah'); if (t.fase === 'kartu' && !t.kini.length) I.lanjut(t); main1(t, GAYA.cermat, (k, ok) => ok[0] ?? 0); uji++; if (t.fase === 'tamat') tamat++; } catch (e) { console.log('GAGAL', i, batas, di, e.message.slice(0, 200)); process.exitCode = 1; }
  }
  console.log('simpanan lama dilanjutkan', uji, 'sampai tamat', tamat);
}
