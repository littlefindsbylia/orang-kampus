// Menguji simpanan dan kode cadangan di sepanjang satu perjalanan. Jalankan: node tools/uji_simpan.mjs
globalThis.localStorage = { getItem() { return null; }, setItem() { } };
const P = await import('../js/simpan.js'), I = await import('../js/inti.js');
for (const [seed, kel, kerja] of [[3, 'anak', 'negeri'], [8, 'lajang', 'kontrak'], [21, 'ibu', 'swasta'], [40, 'pasangan', 'negeri']]) {
  const s = I.baru({ nama: 'Tes', jk: 'l', tokoh: 0, kerja, kel, seed }); P.S.main = s; let n = 0, z = 0;
  while (s.fase !== 'tamat' && n++ < 1200) {
    if (!P.sah(JSON.parse(JSON.stringify(s)))) throw new Error('tidak sah ' + s.fase + JSON.stringify(s.kini));
    if (n % 20 === 0) { const k = P.buatKode(); z = Math.max(z, k.length); if (JSON.stringify(P.bacaKode(k).main) !== JSON.stringify(P.bersih(s))) throw new Error('beda'); }
    if (s.fase === 'kartu') { I.pilih(s, (n + seed) % I.kartu(s).p.length); I.lanjut(s); }
    else if (s.fase === 'agenda') { const pola = I.diS3(s) ? ['dis', 'dis', 'rehat', 'rumah'] : ['riset', 'rehat', 'rumah', 'ajar']; I.jalani(s, pola.slice(0, I.slotBebas(s))); if (!s.kini.length) I.lanjut(s); }
    else if (s.fase === 'cermin') I.sesudahCermin(s); else I.semesterBaru(s);
  }
  console.log(kel, kerja, 'selesai semester', s.sem, s.akhir, 'S3', s.s3.st, s.s3.jalur, 'panjang kode', z);
}
try { P.bacaKode('OK1.abc.def'); throw 1; } catch (e) { console.log(e.message); }
