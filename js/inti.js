// ============================================================
//  ORANG KAMPUS — ATURAN MAIN (tanpa gambar dan suara, bisa diuji di Node)
//  Keadaan permainan berupa JSON dengan angka acak ber-seed, jadi memuat ulang tidak mengubah nasib.
// ============================================================
import * as D from './data.js';
import { KEJADIAN as K0, KEJADIAN_S3 as K1, CHAT, CHAT_S3, TOKOH, WISUDA } from './cerita.js';
import { TAMBAHAN, TAMBAHAN_S3, CUPLIK } from './tambahan.js';
import { ANGKATAN, PERAN, KET_PERAN, KERJA_ALUMNI, UMUR_MAKS, kunciMhs, uraiMhs, bantu, dekat } from './orang.js';
import { SITUASI, SITUASI_S3, cariSituasi, urutan, JANJI, FOKUS } from './pekan.js';
import { MOMEN } from './momen.js';
import { hitungTipe, pendukung } from './jejak.js';

const KEJADIAN = [...K0, ...TAMBAHAN], KEJADIAN_S3 = [...K1, ...TAMBAHAN_S3];
const cari = {}; for (const k of [...KEJADIAN, ...KEJADIAN_S3]) cari[k.id] = k; const cariChat = {}; for (const c of [...CHAT, ...CHAT_S3]) cariChat[c.id] = c;
const jepit = (v, a = 0, b = 100) => Math.max(a, Math.min(b, v));
export function acak(s) { s.rng = (s.rng + 0x6D2B79F5) | 0; let t = Math.imul(s.rng ^ (s.rng >>> 15), 1 | s.rng); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
const antara = (s, a, b) => a + Math.floor(acak(s) * (b - a + 1));
const ambil = (s, l) => l[Math.floor(acak(s) * l.length)];

export function baru({ nama, jk, tokoh = 0, av = null, latar = '', kerja, kel, seed }) {
  const s = {
    v: 1, nama: (nama || 'Bima').trim().slice(0, 16), jk, tokoh, kerja, tetap: kerja !== 'kontrak', rng: seed | 0, giliran: 0, sem: 1, pk: 0,
    en: 78, u: 6, r: 58, p: 24, sm: 62, a: 12, lv: 0, lvSem: 0, karya: 0, top: 0, naskah: null, rak: [], kirim: [], terbit: [], tolakan: 0, hibah: null,
    kel: { jenis: kel, pas: ['pasangan', 'anak', 'anak2'].includes(kel), anak: kel === 'anak' ? 6 : kel === 'anak2' ? 7 : 0, anak2: kel === 'anak2' ? 3 : 0, ibu: kel === 'ibu' }, av, latar,
    s3: { st: 'belum', jalur: '', bhs: 0, dis: 0, sem: 0, ikut: false, coba: 0, arah: 0 }, jab: [], pernahJab: [], flag: {}, antre: [], pernah: [], pernahChat: [],
    tag: {}, tagSem: {}, sem0: null, lelah: 0, minEn: 100, sakit: 0, ajarSem: 0, ajar: 0, abdi: 0, agendaLalu: null, fase: 'kartu', kini: [], kabar: [], riwayat: [], lencana: [], akhir: null, tamatGB: false, laporan: null,
    batas: D.SEM_AKHIR, umur0: umurMulai(kel, latar), keg: {}, butuh: {}, tipe: null, surat: '',
  };
  if (latar === 'lulusan') s.r -= 6; if (latar === 'kantor') s.u += 10; if (latar === 'desa') { s.u -= 3; s.r += 6; } if (latar === 'guru') s.p -= 4; if (latar === 'penulis') s.u -= 4;
  bidang(s); s.mhs = { mira: isiPeran(s, 0, -1), tegar: isiPeran(s, 0, -2), nabila: isiPeran(s, 0, 1), fikri: isiPeran(s, 0, -5) }; s.mhs.nabila.lulus = 11; s.mhs.tegar.lulus = 9 + antara(s, 0, 2); s.mhs.fikri.lulus = 9;
  s.kini = [{ k: 'kej', id: 'awal' }]; s.sem0 = potret(s); beri(s, 'mulai'); return s;
}
// bagian keadaan yang ditambahkan di versi 1.1
function bidang(s) { const b = { dekat: { raka: 22, laksmi: 12, harun: 15, wening: 20, jaya: 20, ...(s.kel.pas ? { pas: 50 } : {}), ...(s.kel.anak ? { anak: 50 } : {}), ...(s.kel.anak2 ? { adik: 50 } : {}), ...(s.kel.ibu ? { ibu: 50 } : {}) }, kenang: {}, alumni: [], wisuda: [], janji: [], janjiOk: 0, janjiPutus: 0, situasi: [], sitLalu: [], fokus: null, fokusOk: 0, cs: csBaru(), cuplik: null, rahasiaBaru: 0 }; for (const k in b) if (s[k] === undefined) s[k] = b[k]; }
const csBaru = () => ({ keg: {}, terbit: 0, jawab: 0, janji: 0 });
const isiPeran = (s, i, masuk) => ({ i, masuk, lulus: masuk + antara(s, 8, 12) });
// simpanan versi 1.0 dilengkapi supaya bisa dilanjutkan tanpa mengulang
export function naikkan(s) {
  if (!s || typeof s !== 'object') return s;
  if (s.batas === undefined) Object.assign(s, { batas: 44, umur0: umurMulai(s.kel && s.kel.jenis, s.latar), keg: {}, butuh: {}, tipe: null, surat: '', lama: 1 });       // simpanan 1.1 ke bawah
  if (s.mhs) return s; const k = s.kel; if (k.anak2 === undefined) k.anak2 = 0; if (s.latar === undefined) s.latar = ''; if (s.av === undefined) s.av = null; bidang(s);
  s.mhs = {}; for (const p of PERAN) { const lama = s.sem > 6, tunggu = s.antre.some(a => a.id.startsWith(p) && !cari[a.id]?.orang?.includes('alumni')); if (!lama || tunggu) { s.mhs[p] = isiPeran(s, 0, Math.min(s.sem - 5, -1)); s.mhs[p].lulus = s.sem + (tunggu ? 5 : 3); s.mhs[p].masuk = s.mhs[p].lulus - 10; } else { s.alumni.push({ k: p, sem: s.sem - 1, kerja: antara(s, 0, KERJA_ALUMNI.length - 1) }); s.mhs[p] = isiPeran(s, 1, s.sem - antara(s, 0, 3)); } }
  if (s.flag.fikriLulus && s.mhs.fikri.i === 0) { s.alumni.push({ k: 'fikri', sem: s.sem, kerja: 0 }); s.mhs.fikri = isiPeran(s, 1, s.sem - 1); }
  s.kini = s.kini.map(c => c.id === 'sidangS3' ? momenBaru(s, 'disertasi') : c).filter(c => c.k === 'chat' ? c.id === 'wisuda' || cariChat[c.id] : c.k === 'kej' ? cari[c.id] : true); s.antre = s.antre.filter(q => cari[q.id]); if (s.fase === 'agenda') pilihSituasi(s); return s;
}
export const umurMhs = (s, p) => s.sem - s.mhs[p].masuk + 1;
// siapa sebenarnya di balik kode tokoh: 'raka', '@mira' (pengisi peran sekarang), 'mira3', '@alumni'
export function orang(s, id, d) {
  let k = id; if (id === '@alumni') k = d && d.key; else if (id && id[0] === '@') k = kunciMhs(id.slice(1), s.mhs[id.slice(1)].i); const m = uraiMhs(k);
  if (m) { const o = ANGKATAN[m.p][m.i % ANGKATAN[m.p].length], al = s.alumni.find(a => a.k === k), rekan = k === 'nabila' && s.pernah.includes('nabila3'); return { key: k, nama: o.nama, ket: rekan ? 'dosen, dulu mahasiswa Anda' : al ? 'alumni, ' + KERJA_ALUMNI[al.kerja] : KET_PERAN[m.p], w: rekan ? { ...o.w, muda: 0, gaya: 'blazer' } : o.w, mhs: !al, alumni: !!al, kerja: al ? KERJA_ALUMNI[al.kerja] : '' }; }
  const t = TOKOH[k]; if (!t) return null; let ket = t.ket; if (k === 'harun' && (s.pernahJab || []).includes('kaprodi')) ket = 'dosen senior'; if (s.flag[k + 'Purna']) ket += ', purnatugas'; if (k === 'dina' && s.sem > 14) ket = 'rekan dosen'; return { key: k, nama: isi(s, t.nama), ket, w: t.w };
}
const potret = s => ({ en: s.en, u: s.u, r: s.r, p: s.p, karya: s.karya });
export function beri(s, id) { if (!s.lencana.includes(id)) { s.lencana.push(id); (s.lencanaBaru = s.lencanaBaru || []).push(id); } }
export const diS3 = s => s.s3.st === 'jalan';
// ---------- waktu: dosen dihitung per tahun mengabdi, mahasiswa per semester ----------
export const tahun = s => Math.ceil((typeof s === 'number' ? s : s.sem) / 2);
export const paruh = s => s.sem % 2 ? 'Ganjil' : 'Genap';
export const umurMulai = (kel, latar) => Math.max(27, latar === 'kantor' || latar === 'guru' ? 30 : 27, kel === 'anak' ? 31 : kel === 'anak2' ? 32 : 27);
export const umur = (s, sem = s.sem) => (s.umur0 || 27) + tahun(sem) - 1;
export const babakDaftar = s => diS3(s) ? D.BABAK_S3 : D.BABAK;
export const babak = (s, i = s.pk) => { const l = babakDaftar(s); return l[Math.max(0, Math.min(i, l.length - 1))]; };
export const lamaTahun = n => { const t = n / 2; return (Number.isInteger(t) ? String(t) : t.toFixed(1).replace('.', ',')); };
// babak terakhir untuk menepati janji
export function tenggat(s, j) { const kini = s.fase === 'agenda' ? s.pk : s.giliran === 0 ? 0 : s.pk + 1, i = kini + j.batas - s.giliran - 1, l = babakDaftar(s); return i < l.length ? l[Math.max(0, i)].nama : l[Math.min(i - l.length, l.length - 1)].nama + ' semester depan'; }
export const pekanDaftar = s => diS3(s) ? D.PEKAN_S3 : D.PEKAN;
export const pekanKini = s => pekanDaftar(s)[Math.max(0, Math.min(s.pk, pekanDaftar(s).length - 1))];
export function batin(s) { const n = s.en * .7 + s.sm * .3; return n >= 62 ? 'bugar' : n >= 40 ? 'biasa' : n >= 24 ? 'lelah' : 'kewalahan'; }
export const lelahkah = s => { const b = batin(s); return b === 'lelah' || b === 'kewalahan'; };
export function agendaAda(s) { if (diS3(s)) return Object.keys(D.AGENDA_S3); const k = Object.keys(D.AGENDA).filter(x => x !== 'bahasa'); return s.s3.st === 'siapLN' ? ['bahasa', ...k] : k; }
export const infoAgenda = (s, k) => (diS3(s) ? D.AGENDA_S3 : D.AGENDA)[k];
export const slotBebas = s => D.SLOT - (diS3(s) ? 0 : s.jab.length);
export function syaratNaik(s) {
  const j = D.JENJANG[s.lv + 1]; if (!j) return null; const l = [];
  if (!s.tetap) l.push({ t: 'Menjadi dosen tetap', ok: false, isi: 0 });
  l.push({ t: `Masa kerja ${lamaTahun(Math.min(s.lvSem, j.sem))} dari ${lamaTahun(j.sem)} tahun`, ok: s.lvSem >= j.sem, isi: s.lvSem / j.sem });
  l.push({ t: `Karya ${Math.min(s.karya, j.karya)}/${j.karya}`, ok: s.karya >= j.karya, isi: s.karya / j.karya });
  l.push({ t: `Reputasi ${Math.min(Math.round(s.p), j.rep)}/${j.rep}`, ok: s.p >= j.rep, isi: s.p / j.rep });
  if (j.s3) l.push({ t: 'Lulus S3', ok: s.s3.st === 'lulus', isi: s.s3.st === 'lulus' ? 1 : diS3(s) ? s.s3.dis / 100 : 0 });
  if (j.top) l.push({ t: 'Terbit di jurnal internasional', ok: s.top > 0, isi: s.top ? 1 : 0 });
  if (j.dukung && !s.lama) { const n = pendukung(s).length; l.push({ t: `Orang kampus yang dekat dengan Anda ${Math.min(n, j.dukung)}/${j.dukung}`, ok: n >= j.dukung, isi: n / j.dukung }); }
  return { j, l, ok: l.every(x => x.ok) };
}
export function gaji(s) {
  if (diS3(s)) return s.s3.jalur === 'ln' ? 8.4 : D.KERJA[s.kerja].gaji * D.JENJANG[s.lv].gaji * .85 + 1.2;
  return D.KERJA[s.tetap && s.kerja === 'kontrak' ? 'swasta' : s.kerja].gaji * D.JENJANG[s.lv].gaji + (s.s3.st === 'lulus' ? .8 : 0) + (s.kel.pas ? 1.1 : 0) + s.jab.reduce((n, j) => n + D.JABATAN[j.id].gaji, 0);
}
export function biaya(s) { const k = s.kel; const g0 = D.KERJA[s.tetap && s.kerja === 'kontrak' ? 'swasta' : s.kerja].gaji; let b = 3.7 + (k.pas ? 1.3 : 0) + (k.anak ? 1.1 : 0) + (k.anak2 ? .9 : 0) + (s.latar === 'desa' ? .5 : 0) + (k.ibu ? .8 : 0) + g0 * (D.JENJANG[s.lv].gaji - 1) * .72 + (s.flag.rumah ? .8 : 0) + Math.max(0, s.u - 25) * .035; if (diS3(s) && s.s3.jalur === 'ln') b = 6.4 + (s.s3.ikut ? 1.7 : k.pas || k.ibu ? .8 : 0); return b; }

// ---------- teks ----------
export function isi(s, t, d) {
  const L = s.jk === 'l', pas = L ? 'Kirana' : 'Arga';
  return String(t).replace(/\{Pak\}/g, L ? 'Pak' : 'Bu').replace(/\{nama\}/g, s.nama).replace(/\{pas\}/g, pas).replace(/\{anak\}/g, 'Banyu').replace(/\{adik\}/g, 'Laras').replace(/\{Ayah\}/g, L ? 'Ayah' : 'Ibu')
    .replace(/\{(mira|tegar|nabila|fikri)\}/g, (_, p) => orang(s, '@' + p).nama).replace(/\{(alumni|orang)\}/g, () => d && d.key ? orang(s, d.key).nama : 'seorang alumni').replace(/\{kerja\}/g, () => (d && d.key && orang(s, d.key).kerja) || 'bekerja di kota lain');
}
const JUDUL_A = ['Harga Cabai', 'Antrean Kantin', 'Warung Kecil', 'Angkutan Kota', 'Pasar Malam', 'Kebiasaan Menabung', 'Grup Keluarga', 'Petani Muda', 'Toko Daring', 'Koperasi Desa', 'Sampah Plastik', 'Bahasa Ibu', 'Perantau Muda', 'Kebun Kota', 'Uang Saku'];
const JUDUL_B = ['dan Cara Orang Mengambil Keputusan', 'di Mata Generasi Baru', 'dan Rasa Percaya', 'Sebelum dan Sesudah Hujan', 'sebagai Ruang Belajar', 'dan Ketahanan Keluarga', 'di Kota yang Tumbuh', 'dan Kejujuran Sehari-hari'];
export const judulBaru = s => ambil(s, JUDUL_A) + ' ' + ambil(s, JUDUL_B);

// ---------- akibat ----------
export function terap(s, ef = {}) {
  const d = {}; const ub = (k, v, a = 0, b = 100) => { if (!v) return; const l = s[k]; s[k] = jepit(l + v, a, b); d[k] = (d[k] || 0) + (s[k] - l); };
  const pd = v => v > 0 ? v * (1 - Math.max(0, s.p - 40) / 105) : v;                    // makin tinggi reputasi, makin sulit naik
  const rd = v => v > 0 ? v * (1 - Math.max(0, s.r - 40) / 78) : v;
  ub('en', ef.e); ub('u', ef.u, -50, 9999); ub('r', rd(ef.r || 0)); ub('p', pd(ef.p || 0)); ub('sm', ef.s); ub('a', ef.a, 0, 100);
  if (ef.n) { if (!s.naskah && ef.n > 0) mulaiNaskah(s); if (s.naskah) { s.naskah.prog = jepit(s.naskah.prog + ef.n); d.n = ef.n; } }
  if (ef.k) { s.karya += ef.k; if (s.cs) s.cs.terbit++; d.k = ef.k; s.terbit.push({ judul: ef.k > 1 ? 'Buku ajar' : 'Karya bersama', j: 'buku', sem: s.sem }); beri(s, 'terbit1'); }
  if (ef.d) { s.s3.dis = jepit(s.s3.dis + ef.d); d.d = ef.d; }
  return d;
}
const catatTag = (s, t) => { if (t) { s.tag[t] = (s.tag[t] || 0) + 1; s.tagSem[t] = (s.tagSem[t] || 0) + 1; } };
function mulaiNaskah(s) { if (s.rak.length) { s.naskah = s.rak.shift(); return; } s.naskah = { judul: judulBaru(s), prog: 0, mutu: 0, mulai: s.giliran, kira: antara(s, 2, 3), revisi: 0 }; }

// ---------- kartu sistem ----------
const SIS = {
  naskahSiap: s => ({ t: 'Naskah selesai', tmp: 'malam', x: `“${s.naskah.judul}” akhirnya selesai. ${s.giliran - s.naskah.mulai > s.naskah.kira ? `Dulu Anda kira cukup ${s.naskah.kira * 3} pekan, kenyataannya ${(s.giliran - s.naskah.mulai) * 3}.` : 'Kali ini perkiraan Anda tepat. Peristiwa langka.'} Kirim ke mana?`,
    p: Object.entries(D.JURNAL).map(([k, j]) => [j.nama, null, {}, k === 'tinggi' ? 'ambisi' : '', { khusus: 'kirim', j: k, ket: `${j.ket}. Peluang ${peluangTeks(s, k)}` }]) }),
  terbit: (s, d) => ({ t: 'Terbit!', tmp: 'ruang', rayakan: 1, x: `“${d.judul}” diterima di ${D.JURNAL[d.j].nama.toLowerCase()}. Anda membaca emailnya empat kali untuk memastikan itu bukan mimpi. Karya bertambah ${D.JURNAL[d.j].karya}.`,
    p: [['Rayakan dengan orang terdekat', 'Es teh terasa seperti sampanye.', { r: 6, s: 8, u: -.2 }, 'rumah'], ['Langsung mulai naskah berikutnya', 'Semangatnya masih panas. Halaman pertama selesai malam itu.', { n: 14, s: 3 }, 'ambisi']] }),
  revisi: (s, d) => ({ t: 'Terima dengan perbaikan', tmp: 'malam', x: `Penelaah “${d.judul}” mengirim 27 catatan. Penelaah pertama minta diperpendek, penelaah kedua minta diperpanjang.`,
    p: [['Perbaiki dengan teliti', 'Anda membuat tabel berisi 27 jawaban. Naskah kembali ke meja, hampir selesai.', { e: -4 }, 'ambisi', { khusus: 'revisi', mutu: 24, prog: 66 }], ['Perbaiki seperlunya', 'Dua puluh dijawab, tujuh dijelaskan kenapa tidak.', {}, 'diri', { khusus: 'revisi', mutu: 13, prog: 84 }]] }),
  ditolak: (s, d) => ({ t: 'Belum rezeki', tmp: 'malam', x: `“${d.judul}” ditolak. “Terima kasih atas minat Anda.” ${s.tolakan >= 3 ? 'Ini penolakan ke-' + s.tolakan + '. Kulit Anda menebal, hati Anda masih sama.' : 'Kalimat paling sopan yang pernah membuat Anda diam sepuluh menit.'}`,
    p: [['Perbaiki, kirim ke tempat lain', 'Masukan mereka ternyata berguna, kalau dibaca di hari ketiga.', { s: -2 }, 'ambisi', { khusus: 'revisi', mutu: 9, prog: 74 }], ['Lepaskan, mulai yang baru', 'Berat melepaskan yang sudah lama dikerjakan. Tapi halaman kosong ini terasa lapang.', { s: 3 }, 'diri', { khusus: 'lepasNaskah' }], ['Ceritakan ke seseorang malam ini', '“Yang ditolak naskahnya, bukan kamu.” Besoknya Anda mulai memperbaiki.', { r: 4, s: 4 }, 'jujur', { khusus: 'revisi', mutu: 5, prog: 68 }]] }),
  hibahBuka: () => ({ t: 'Panggilan hibah', tmp: 'ruang', npc: 'raka', x: 'Pendanaan riset dibuka. Raka mengirim tautannya dengan tiga tanda seru. Proposal besar peluangnya kecil, proposal kecil peluangnya besar.',
    p: [['Ajukan yang besar', 'Tiga malam, dua puluh halaman, satu tabel anggaran yang akhirnya seimbang. Hasilnya semester depan.', { e: -10 }, 'ambisi', { khusus: 'hibah', besar: 1 }], ['Ajukan yang kecil', 'Ringkas dan masuk akal. Hasilnya semester depan.', { e: -5 }, 'diri', { khusus: 'hibah', besar: 0 }], ['Lewati tahun ini', 'Anda mencatat tanggalnya untuk tahun depan.', { e: 2 }, 'tolak']] }),
  hibahHasil: (s, d) => d.ok ? ({ t: 'Nama Anda ada di daftar', tmp: 'ruang', rayakan: 1, x: `Pengumuman hibah keluar tengah malam. Anda menggulir daftar pelan-pelan, dan menemukan nama sendiri di nomor 47. Riset Anda didanai.`, p: [['Ajak mahasiswa jadi tim', 'Tiga mahasiswa belajar meneliti sungguhan. Laporannya memang banyak, tapi ada yang membantu.', { u: d.besar ? 5 : 2, r: 4, p: 3, a: 10, s: 5 }, 'tolong'], ['Kerjakan dengan tim kecil', 'Cepat dan rapi. Kuitansi parkir pun Anda simpan.', { u: d.besar ? 7 : 3, p: 3, a: 14, s: 4, n: 12 }, 'ambisi']] })
    : ({ t: 'Nomor 47 bukan Anda', tmp: 'malam', x: 'Pengumuman hibah keluar tengah malam. Anda menggulir daftar sampai akhir, lalu sekali lagi dari awal. Tidak ada.', p: [['Minta catatan penilai', '“Ide kuat, anggaran kurang jelas.” Sekarang Anda tahu persis apa yang harus diperbaiki.', { s: 2, p: 1 }, 'jujur', { set: 'hibahBelajar' }], ['Tidur', 'Keputusan terbaik yang bisa diambil pada jam segini.', { e: 6 }, 'diri']] }),
  fokus: (s, d) => ({ t: 'Fokus semester ini', tmp: 'ruang', x: 'Satu semester, satu hal yang benar-benar Anda jaga. Kalau tercapai, Anda memulai semester berikutnya dengan tenaga dan nama baik yang lebih kuat.', p: d.l.map(f => [FOKUS[f].t, '', {}, '', { khusus: 'fokus', f, ket: FOKUS[f].x }]) }),
  surat: s => ({ t: `Surat dari umur ${s.umur0}`, tmp: 'malam', x: `Saat mencari map lama, Anda menemukan amplop di laci paling bawah. Tulisan tangan Anda sendiri, dari hari pertama. “${s.surat}”`,
    p: [['Masih sama. Persis.', 'Anda menempelkannya di balik pintu, supaya terbaca setiap kali mau pulang.', { s: 14, e: 6 }, 'jujur'], ['Sudah berubah, dan tidak apa-apa', 'Anda menulis satu kalimat baru di bawahnya, dengan tanggal hari ini.', { s: 10, p: 2, e: 4 }, 'diri'], ['Saya hampir lupa', 'Anda duduk lama sekali. Besoknya Anda datang lebih pagi, tanpa tahu persis kenapa.', { s: 12, r: 3 }, 'jujur']] }),
  tetap: s => ({ t: 'Seleksi dosen tetap', tmp: 'rapat', npc: 'wening', x: 'Mbak Wening berlari ke ruangan Anda. “{Pak}! Seleksi dosen tetap dibuka. Tenggatnya pekan ini!”',
    p: [['Ikut, masuk ke ruang uji', '', { e: -5 }, 'ambisi', { khusus: 'momen', m: 'mengajar' }], ['Tahun depan saja, belum siap', 'Anda menandai kalender. Mbak Wening mencatat tanggalnya juga, untuk jaga-jaga.', { e: 2 }, 'tunda']] }),
  tawaranS3: s => ({ t: 'Lanjut S3?', tmp: 'kafe', npc: s.flag.laksmiPurna ? 'harun' : 'laksmi', x: `“Kapan sekolah lagi?” tanya ${s.flag.laksmiPurna ? 'Pak Harun' : 'Bu Laksmi'}. Jalan menuju guru besar melewati S3. Ada dua pintu: dalam negeri yang dekat, atau luar negeri yang jauh.${s.kel.ibu ? ' Anda teringat Ibu di rumah.' : s.kel.pas ? ' Anda teringat {pas}.' : ''}`,
    p: [['Dalam negeri', 'Diterima. Promotor Anda, Prof. Hedda, sedang mengajar di sini beberapa tahun. Kampus tetap akan memanggil, dan rumah tetap dekat.', { s: 6 }, 'rumah', { khusus: 's3dn' }], ['Luar negeri', 'Langkah pertama: tes bahasa. Buku latihannya setebal bantal. Agenda baru terbuka: Latihan bahasa.', { u: -.6, s: 5 }, 'ambisi', { khusus: 's3ln' }], ['Belum sekarang', '“Jangan terlalu lama. Pintunya tetap ada, lututnya yang berubah.”', {}, 'tunda']] }),
  tesBahasa: (s, d) => d.ok ? ({ t: 'Skor bahasa: ' + d.skor.toFixed(1).replace('.', ','), tmp: 'ruang', rayakan: 1, x: `Skor yang diminta 6,5. Anda mendapat ${d.skor.toFixed(1).replace('.', ',')}. Tinggal satu pintu lagi: wawancara beasiswa, dengan Prof. Hedda di antara pewawancaranya.`, p: [['Masuk ke wawancara', '', {}, 'ambisi', { khusus: 'momen', m: 'beasiswa' }], ['Batalkan, pilih dalam negeri', 'Anda memilih dekat. Tidak ada yang perlu dijelaskan kepada siapa pun.', { r: 6, s: 3 }, 'rumah', { khusus: 's3dn' }]] })
    : SIS.tesGagal(s, d),
  berangkat: s => ({ t: 'Dua bulan lagi', tmp: 'rumah', npc: s.kel.pas ? 'pas' : s.kel.ibu ? 'ibu' : 'raka', x: s.kel.anak2 ? 'Tiketnya sudah ada di meja. {anak} mencari negaranya di peta. {adik} bertanya apakah ikannya boleh ikut.' : 'Tiketnya sudah ada di meja. Kopernya sudah terbuka. Yang belum diputuskan hanya satu hal, dan itu yang paling penting.',
    p: s.kel.pas ? [[s.kel.anak2 ? 'Berangkat berempat' : s.kel.anak ? 'Berangkat bertiga' : 'Berangkat berdua', 'Empat koper, satu rice cooker, dan orang-orang yang membuat tempat mana pun terasa seperti rumah.', { u: -5, r: 9, s: 9 }, 'rumah', { khusus: 'berangkat', ikut: 1 }], ['Berangkat sendiri dulu', 'Di bandara, pelukan itu lebih lama dari antrean pemeriksaannya.', { u: -2, r: -7, s: 3 }, 'ambisi', { khusus: 'berangkat' }], ['Batalkan, pilih dalam negeri', 'Anda memilih dekat. Raka mengangguk. “Itu juga keputusan besar.”', { r: 9, s: 3 }, 'rumah', { khusus: 's3dn' }]]
      : [['Berangkat', s.kel.ibu ? 'Ibu memasukkan sambal ke koper tiga kali, dan Anda mengeluarkannya dua kali. Saudara Anda berjanji menjaga beliau.' : 'Raka mengantar sampai bandara. “Jangan pulang tanpa gelar. Eh, pulang saja, gelarnya menyusul.”', { u: -2, s: 9, r: s.kel.ibu ? -6 : 0 }, 'ambisi', { khusus: 'berangkat' }], ['Batalkan, pilih dalam negeri', 'Anda memilih dekat. Tidak ada yang perlu dijelaskan kepada siapa pun.', { r: 6, s: 3 }, 'rumah', { khusus: 's3dn' }]] }),
  tesGagal: (s, d) => ({ t: 'Skor bahasa: ' + d.skor.toFixed(1).replace('.', ','), tmp: 'malam', x: `Skor yang diminta 6,5. Anda mendapat ${d.skor.toFixed(1).replace('.', ',')}. Bagian menulisnya paling rendah, padahal itu pekerjaan Anda.`,
      p: [['Latihan lagi, tes semester depan', 'Anda mulai bermimpi dalam bahasa asing. Tata bahasanya tetap salah.', { s: 1, u: -.5 }, 'ambisi'], ['Belok ke S3 dalam negeri', 'Kadang jalan yang lebih dekat bukan jalan yang lebih mudah, hanya lebih pas.', { s: 4 }, 'diri', { khusus: 's3dn' }]] }),
  jabatan: (s, d) => { const j = D.JABATAN[d.id]; const T = { kaprodi: ['Kursi ketua program studi', 'harun', 'Pak Harun merapikan mejanya. “Masa tugas saya selesai. Rekan-rekan menyebut nama {Pak} {nama}.” Kursinya empuk, tumpukan mapnya tinggi.'], pusat: ['Memimpin pusat riset', 'raka', '“Pusat riset butuh orang yang mau menyiram, bukan cuma memetik,” kata Raka. Ruangannya kecil, idenya besar.'], asosiasi: ['Panggilan dari asosiasi', 'raka', 'Musyawarah asosiasi dosen mencari pengurus baru. Raka sudah menulis nama Anda di papan sebelum Anda sempat menunduk.'], dekan: ['Pemilihan dekan', 'harun', 'Tiga nama calon dekan. Salah satunya Anda. Satu fakultas, ribuan mahasiswa, dan ratusan rapat.'], komisaris: ['Seleksi komisaris', 'mitra', 'Perusahaan daerah membuka seleksi terbuka untuk komisaris dari kalangan akademisi. Pak Surya mendorong Anda mendaftar. Honornya besar, begitu juga tanggung jawabnya.'] }[d.id];
    return { t: T[0], tmp: 'rapat', npc: T[1], x: T[2] + ` Tugas ini memakai satu agenda di setiap babak, selama ${lamaTahun(j.lama)} tahun.`, p: [d.id === 'dekan' ? ['Maju, masuk ke debat calon', '', {}, 'ambisi', { khusus: 'momen', m: 'dekan' }] : [d.id === 'komisaris' ? 'Maju' : 'Terima', d.id === 'komisaris' ? 'Lolos seleksi. Di rapat pertama Anda bertanya hal sederhana yang ternyata belum pernah ditanyakan.' : 'Tepuk tangan, jabat tangan, dan 14 grup percakapan baru dalam satu jam.', { p: 4, e: -4, s: 4 }, 'ambisi', { khusus: 'jabat', id: d.id, coba: d.id === 'komisaris' ? [Math.min(.9, .35 + s.p / 170), 'Yang terpilih orang lain, dan ia memang baik. Ia meminta Anda tetap memberi masukan.', { p: 1, s: -2 }] : undefined }], ['Belum, ada yang lebih penting sekarang', 'Mereka mengerti. Anda pulang dengan agenda yang tetap milik sendiri.', { e: 3, s: 3 }, 'tolak']] }; },
  jabSelesai: (s, d) => ({ t: 'Masa jabatan selesai', tmp: 'rapat', x: `Masa tugas Anda sebagai ${D.JABATAN[d.id].nama} selesai. Di laci terakhir ada catatan dari penerus Anda: “Terima kasih sudah meninggalkan tempat ini lebih rapi.”`, p: [['Serahkan semua dengan rapi', 'Tiga map, satu daftar nomor penting, dan satu pesan: jangan lupa makan siang.', { p: 4, r: 4, s: 5, e: 4 }, 'tolong'], ['Pulang dan tidur sepuluh jam', 'Bangun-bangun, tidak ada satu pun rapat. Aneh. Indah.', { e: 18, s: 6 }, 'diri']] }),
  sakit: s => ({ t: 'Badan mengambil alih', tmp: 'rumah', npc: s.kel.pas ? 'pas' : s.kel.ibu ? 'ibu' : 'raka', x: `Anda tidak bisa bangun dari tempat tidur. Bukan malas, badan Anda memang berhenti. Dokter berkata: istirahat penuh. ${s.kel.pas ? '{pas}' : s.kel.ibu ? 'Ibu' : 'Raka'} sudah mematikan HP Anda.`,
    p: [['Istirahat sungguhan', 'Hari pertama gelisah. Hari ketiga Anda mendengar burung di pohon depan. Ternyata selama ini ada burung.', { e: 52, s: 12, p: -3, a: 12 }, 'diri'], ['Tetap kerja sedikit dari tempat tidur', 'Balasan Anda penuh salah ketik. Pulihnya dua kali lebih lama.', { e: 30, s: -4, a: 2, p: -1 }, 'ambisi'], ...(s.sakit >= 2 ? [['Ambil rehat panjang dari semuanya', 'Anda menulis surat dengan tangan. Tangannya gemetar, lalu tenang.', { e: 60 }, 'diri', { khusus: 'rehat', ket: 'Mengakhiri perjalanan ini' }]] : [])] }),
  dompet: () => ({ t: 'Akhir bulan yang panjang', tmp: 'malam', x: 'Saldo Anda minus. Di dompet tinggal struk, kartu nama, dan sebungkus permen dari ibu kantin.', p: [['Pinjam ke koperasi kampus', 'Bu Koperasi mencatat dengan pensil. “Pelan-pelan saja, {Pak}.”', { u: 6, s: -2, a: 4 }, 'jujur'], ['Ambil kerja tambahan bulan ini', 'Mengajar privat, menyunting naskah, menjadi juri lomba. Badan remuk, dompet bernapas.', { u: 8, e: -16 }, 'uang'], ['Cerita ke orang terdekat', '“Kenapa baru bilang?” Kalian menyusun ulang pengeluaran di atas selembar kertas.', { u: 5, r: 3, s: 3 }, 'jujur']] }),
};
export function peluang(s, k, mutu = s.naskah ? mutuNaskah(s) : 40) { return jepit(.42 + (mutu - D.JURNAL[k].minta) / 58, .06, .95); }
const peluangTeks = (s, k) => { const p = peluang(s, k); return p > .75 ? 'tinggi' : p > .5 ? 'lumayan' : p > .28 ? 'kecil' : 'tipis sekali'; };
function mutuNaskah(s) { return 32 + s.lv * 7 + (s.s3.st === 'lulus' ? 14 : diS3(s) ? 8 : 0) + (s.sm - 50) * .12 + Math.min(10, s.terbit.length * 1.1) + s.naskah.mutu + (s.hibah === 'jalan' ? 5 : 0) + (bantu(s, 'laksmi') ? 6 : 0) + (s.latar === 'penulis' ? 7 : 0); }

// kartu yang sedang tampil, siap digambar
const chatDari = c => c.id === 'wisuda' ? { d: '@alumni', x: WISUDA[c.v][0], l: WISUDA[c.v][0], p: WISUDA[c.v][1] } : cariChat[c.id];
const isiMomen = (s, v, g) => typeof v === 'function' ? v(s, g) : typeof v === 'object' ? v[g] ?? Object.values(v)[0] : v;
export function kartu(s) {
  const c = s.kini[0]; if (!c) return null; const T = t => isi(s, t, c.d);
  if (c.k === 'chat') { const q = chatDari(c), L = lelahkah(s); return { k: 'chat', id: c.id, orang: orang(s, q.d, c.d), x: T(L ? q.l : q.x), lelah: L, p: q.p.map(o => ({ label: T(o[0]), kunci: !!o[4] && s.en < 22 })) }; }
  if (c.k === 'momen') { const m = MOMEN[c.id], r = m.ronde[c.d.r]; return { k: 'momen', id: c.id, t: T(m.t), tmp: m.tmp, orang: orang(s, s.flag[m.npc + 'Purna'] ? 'harun' : m.npc), x: T(isiMomen(s, r.x, c.d.g)), ronde: c.d.r + 1, rayu: m.rayu, skor: c.d.n / 9, lelah: false, p: r.p.map(o => ({ label: T(o[0]), ket: '', kunci: false })) }; }
  if (c.k === 'momenAkhir') { const m = MOMEN[c.id], h = m.akhir[c.d.h]; return { k: 'kej', id: c.id + 'Akhir', momen: c.id, hasilMomen: c.d.h, t: { baik: 'Luar biasa', cukup: 'Berhasil', kurang: 'Tidak seperti yang dibayangkan' }[c.d.h], tmp: m.tmp, orang: orang(s, s.flag[m.npc + 'Purna'] ? 'harun' : m.npc), rayakan: c.d.h !== 'kurang' || c.id === 'disertasi' || c.id === 'orasi', x: T(h[0]), p: [{ label: 'Lanjut', ket: '', kunci: false }] }; }
  const q = c.k === 'sis' ? SIS[c.id](s, c.d || {}) : cari[c.id], L = lelahkah(s);
  return { k: 'kej', id: c.id, sis: c.k === 'sis', t: T(q.t), tmp: q.tmp, orang: q.npc ? orang(s, q.npc, c.d) : null, rayakan: q.rayakan, lelah: L && !!q.l, x: T(L && q.l ? q.l : q.x), p: q.p.map(o => ({ label: T(o[0]), ket: o[4] && o[4].ket ? T(o[4].ket) : '', kunci: !!(o[4] && o[4].sabar) && s.en < 22 })) };
}
// kedekatan dan kenangan
function dekati(s, id, d, n, judul, label) {
  const o = orang(s, id, d); if (!o) return 0; const k = o.key, l = dekat(s, k) || (uraiMhs(k) ? 8 : 12), v = jepit(l + n * (s.latar === 'desa' && n > 0 ? 1.2 : 1)); s.dekat[k] = Math.round(v * 10) / 10;
  if ((l < 45 && v >= 45) || (l < 75 && v >= 75)) { s.rahasiaBaru = 1; s.kabarOrang = `Kedekatan dengan ${o.nama} bertambah. Ada yang baru di Buku Orang.`; if (v >= 75) beri(s, 'sahabat'); }
  if (judul) { const m = s.kenang[k] = s.kenang[k] || []; m.push([s.sem, judul, label]); if (m.length > 4) m.shift(); } return v - l;
}
function buatJanji(s, kunci) { const j = JANJI[kunci]; if (!j || s.janji.length >= 3 || !agendaAda(s).includes(j[1])) return null; const o = j[4] ? orang(s, j[4]) : null, n = { t: isi(s, j[0]), g: j[1], butuh: j[2], ada: 0, batas: s.giliran + j[3], k: o ? o.key : null }; s.janji.push(n); return n; }
export function pilih(s, i) {
  const c = s.kini.shift(), T = t => isi(s, t, c.d); let o, L = lelahkah(s);
  if (c.k === 'momen') {
    const m = MOMEN[c.id], q = m.ronde[c.d.r].p[i], n = isiMomen(s, q[3], c.d.g), d = c.d; d.n = Math.max(0, d.n + n); d.g = q[2]; d.r++;
    if (d.r < 3) s.kini.unshift(c); else { const tot = d.n + (d.bonus || 0); s.kini.unshift({ k: 'momenAkhir', id: c.id, d: { h: tot >= (m.ambang || [7, 4])[0] ? 'baik' : tot >= (m.ambang || [7, 4])[1] ? 'cukup' : 'kurang' } }); }
    return { teks: T(isiMomen(s, q[1], c.d.g)), d: {}, momen: { nilai: n, skor: Math.min(1, d.n / 9), ronde: d.r }, lelah: L };
  }
  if (c.k === 'momenAkhir') {
    const h = MOMEN[c.id].akhir[c.d.h], d = terap(s, h[1]); if (c.d.h === 'baik') beri(s, 'panggung'); dekati(s, MOMEN[c.id].npc, null, c.d.h === 'baik' ? 10 : 6, MOMEN[c.id].t, { baik: 'luar biasa', cukup: 'berhasil', kurang: 'nyaris' }[c.d.h]);
    if (h[2] === 'tetap') KHUSUS.tetap(s); if (h[2] === 'jabat') KHUSUS.jabat(s, { id: 'dekan' }); if (c.id === 'disertasi') KHUSUS.lulusS3(s); if (c.id === 'beasiswa') { Object.assign(s.s3, { st: 'siapLN' }); s.kini.unshift({ k: 'sis', id: 'berangkat' }); } if (c.id === 'mengajar') s.flag.pernahSeleksi = 1; if (c.id === 'penilai') { if (c.d.h === 'kurang') { s.flag.penilaiGagal = (s.flag.penilaiGagal || 0) + 1; s.flag.penilai = 2; } else s.flag.penilai = 1; }
    return { teks: '', d, lelah: L, hasilMomen: c.d.h };
  }
  const src = c.k === 'chat' ? chatDari(c) : c.k === 'sis' ? SIS[c.id](s, c.d || {}) : cari[c.id];
  if (c.k === 'chat') { const q = src.p[i]; o = [q[0], q[1], q[2], q[3], {}]; } else o = src.p[i];
  const x = o[4] || {}; let teks = o[1], ef = o[2], gagal = false;
  if (x.coba && acak(s) > x.coba[0]) { gagal = true; teks = x.coba[1]; ef = x.coba[2]; }
  const siapa = c.k === 'chat' ? src.d : src.npc, judul = c.k === 'chat' ? (c.id === 'wisuda' ? 'Kabar kelulusan' : null) : T(src.t);
  const d = terap(s, ef); catatTag(s, o[3]);
  if (siapa) { const v = ef.r || 0; d.dekat = dekati(s, siapa, c.d, v > 0 ? Math.min(12, 2.5 + v * 1.1) : v < 0 ? v * 1.6 : 1.5, judul, T(o[0])); d.dekatNama = orang(s, siapa, c.d).nama; if (siapa === 'anak' && s.kel.anak2) dekati(s, 'adik', null, v * .4); if (siapa === 'adik') dekati(s, 'anak', null, v * .4); }
  teks = T(teks || '');
  if (!gagal && x.set) { s.flag[x.set] = 1; if (x.set === 'fikriLulus') beri(s, 'fikri'); if (x.set === 'kuota') beri(s, 'kuota'); if (x.set === 'ratih') beri(s, 'ratih'); }
  if (x.luluskan) s.mhs[x.luluskan].lulus = s.sem + 1;
  if (x.antre) s.antre.push({ id: x.antre[0], sem: s.sem + x.antre[1] });
  const janji = gagal ? null : buatJanji(s, c.id + ':' + i);
  if (x.khusus && !gagal) { const t = KHUSUS[x.khusus](s, x, d); if (t) teks = isi(s, t); }
  return { teks, d, gagal, janji, chat: c.k === 'chat', lelah: L };
}
const KHUSUS = {
  kirim(s, x) { const j = D.JURNAL[x.j], n = s.naskah; s.u -= j.ongkos; s.kirim.push({ judul: n.judul, j: x.j, mutu: mutuNaskah(s), sisa: antara(s, ...j.lama), revisi: n.revisi }); s.laporanNaskah = { kira: n.kira, nyata: Math.max(1, s.giliran - n.mulai) }; s.naskah = null; return `Terkirim ke ${j.nama.toLowerCase()}. Sekarang bagian tersulit: tidak membuka email setiap lima menit.`; },
  revisi(s, x) { const d = s.revisiData; if (s.naskah) s.rak.push(s.naskah); s.naskah = { judul: d.judul, prog: x.prog, mutu: (d.tambah || 0) + x.mutu, mulai: s.giliran, kira: 1, revisi: d.revisi + 1 }; },
  lepasNaskah() { },
  hibah(s, x) { s.hibahAju = { besar: x.besar, sem: s.sem + 1 }; },
  tetap(s) { s.tetap = true; beri(s, 'tetap'); },
  s3dn(s) { Object.assign(s.s3, { st: 'siap', jalur: 'dn', ikut: false }); },
  s3ln(s) { Object.assign(s.s3, { st: 'siapLN', jalur: 'ln' }); },
  berangkat(s, x) { Object.assign(s.s3, { st: 'siap', jalur: 'ln', ikut: !!x.ikut }); beri(s, 'rantau'); },
  lulusS3(s) { s.s3.st = 'lulus'; beri(s, 'doktor'); s.karya += 2; s.jab = []; s.janji = []; },
  momen(s, x) { s.kini.unshift({ k: 'momen', id: x.m, d: { r: 0, g: null, n: 0, bonus: (bantu(s, 'harun') && ['mengajar', 'dekan'].includes(x.m) ? 1 : 0) + (x.m === 'mengajar' && s.flag.pernahSeleksi ? 1 : 0) - (lelahkah(s) ? 1 : 0) } }); },
  fokus(s, x) { s.fokus = x.f; s.fokusLalu = x.f; },
  jabat(s, x) { s.jab.push({ id: x.id, sisa: D.JABATAN[x.id].lama }); s.pernahJab.push(x.id); beri(s, 'jabat'); },
  nikah(s) { s.kel.pas = true; s.dekat.pas = Math.max(60, dekat(s, 'pas')); beri(s, 'nikah'); }, anak(s) { s.kel.anak = .5; s.dekat.anak = 50; }, adik(s) { s.kel.anak2 = .5; s.dekat.adik = 50; beri(s, 'saudara'); },
  jalanBaru(s) { tamat(s, 'jalanBaru'); }, rehat(s) { tamat(s, 'rehat'); },
};
export function tamat(s, id) { s.akhir = id; s.fase = 'tamat'; s.kini = []; }

// ---------- memilih kejadian ----------
const SEM1 = { 0: 'laci1', 2: 'fikri1', 4: 'menang1' };
const PERINTAH_HARUN = ['kelasTambahan', 'panitia', 'akreditasi', 'lajang1', 'c5'];
// cocok dengan orangnya: 'ya', 'nanti' (belum waktunya), 'tidak' (sudah lewat)
function cocokOrang(s, k) {
  if (k.orang) { const [p, st, maks] = k.orang, m = s.mhs[p]; if (st === 'mhs') { if (m.i > 0) return 'tidak'; if (maks && umurMhs(s, p) > maks) return 'tidak'; } else if (m.i === 0) return 'nanti'; }
  if (k.umur && umurMhs(s, k.umur[0]) < k.umur[1]) return 'nanti'; if (k.perlu && !k.perlu(s)) return 'nanti';
  const n = k.npc || k.d; if (n && s.flag[n + 'Purna']) return 'tidak'; if (s.pernahJab.includes('kaprodi') && PERINTAH_HARUN.includes(k.id)) return 'tidak'; return 'ya';
}
const layak = (s, k) => !k.antreSaja && !k.jadwal && (k.sem || 0) <= s.sem && cocokOrang(s, k) === 'ya' && (!k.syarat || k.syarat(s));
const pakai = (s, id) => { s.pernah = s.pernah.filter(x => x !== id); s.pernah.push(id); return { k: 'kej', id }; };
const berulang = k => !k.p.some(o => o[4] && (o[4].antre || o[4].khusus || o[4].set));
function pilihBobot(s, l) { const tot = l.reduce((n, k) => n + (k.bobot || 1), 0); let r = acak(s) * tot; for (const k of l) { r -= k.bobot || 1; if (r <= 0) return k; } return l[l.length - 1]; }
function ambilAntre(s, sem) {
  for (let i = 0; i < s.antre.length; i++) { const a = s.antre[i]; if (a.sem > sem) continue; const k = cari[a.id], c = cocokOrang(s, k); if (c === 'nanti') continue; s.antre.splice(i, 1); if (c === 'tidak' || (k.syarat && !k.syarat(s))) { i--; continue; } return a.id; } return null;
}
function ambilKejadian(s) {
  if (s.sem === 1 && !diS3(s) && SEM1[s.pk] && !s.pernah.includes(SEM1[s.pk])) return pakai(s, SEM1[s.pk]);
  if (!diS3(s)) { const a = ambilAntre(s, s.sem); if (a) return pakai(s, a); }
  const sumber = diS3(s) ? KEJADIAN_S3 : KEJADIAN; let l = sumber.filter(k => layak(s, k) && !s.pernah.includes(k.id));
  if (!l.length) { const lama = s.pernah.slice(0, Math.floor(s.pernah.length * .5)); l = sumber.filter(k => lama.includes(k.id) && berulang(k) && layak(s, k)); }
  return l.length ? pakai(s, pilihBobot(s, l).id) : ambilChat(s);
}
// kejadian yang dijanjikan di layar cermin, dan pasti muncul di pekan pertama semester berikutnya
function siapkanCuplik(s) {
  s.cuplik = null; if (s.sem + 1 > s.batas) return null; const s3 = s.s3.st === 'siap' || diS3(s); let id = null;
  if (!s3) { const sisa = p => s.mhs[p].lulus > s.sem + 1; const due = s.antre.find(a => a.sem <= s.sem + 1 && CUPLIK[a.id] && cocokOrang(s, cari[a.id]) === 'ya' && (!cari[a.id].syarat || cari[a.id].syarat(s)) && !(cari[a.id].orang && cari[a.id].orang[1] === 'mhs' && !sisa(cari[a.id].orang[0]))); if (due) { id = due.id; s.antre.splice(s.antre.indexOf(due), 1); } }
  if (!id) { const l = (s3 ? KEJADIAN_S3 : KEJADIAN).filter(k => CUPLIK[k.id] && !s.pernah.includes(k.id) && !k.umur && !k.orang && layak(s, k)); if (l.length) id = pilihBobot(s, l).id; }
  if (!id) return null; s.cuplik = id; return isi(s, CUPLIK[id]);
}
function ambilChat(s) {
  if (!diS3(s) && s.wisuda.length) { const w = s.wisuda.shift(); return { k: 'chat', id: 'wisuda', v: w.v, d: { key: w.key } }; }
  const sumber = diS3(s) ? CHAT_S3 : CHAT, ok = c => cocokOrang(s, c) === 'ya' && (!c.syarat || c.syarat(s)) && !(c.d === 'pas' && !s.kel.pas); let l = sumber.filter(c => ok(c) && !s.pernahChat.includes(c.id));
  if (!l.length) { s.pernahChat = s.pernahChat.slice(Math.ceil(s.pernahChat.length * .6)); l = sumber.filter(c => ok(c) && !s.pernahChat.includes(c.id)); }
  if (!l.length) return null; const c = ambil(s, l); s.pernahChat.push(c.id); const x = { k: 'chat', id: c.id }; if (c.d === '@alumni' || c.id === 'c32') x.d = { key: ambil(s, s.alumni).k }; return x;
}
function calonJabatan(s) { return Object.entries(D.JABATAN).filter(([k, j]) => s.lv >= j.lv && s.lv < 5 && s.p >= j.rep && s.karya >= (j.karya || 0) && !s.pernahJab.includes(k) && (!j.pernah || s.pernahJab.includes(j.pernah))).map(x => x[0]); }

// ---------- kabar pekan ----------
export const pemula = s => s.sem <= 2;         // tahun pertama: kabar masih diberi penunjuk
export const butuhnya = (s, id) => (s.butuh && s.butuh[id]) || 1;
function pilihSituasi(s) {
  const s3 = diS3(s), sumber = s3 ? SITUASI_S3 : SITUASI, bebas = slotBebas(s); s.sitLalu = (s.sitLalu || []).concat(s.situasi || []).slice(-5); s.butuh = {};
  let l = sumber.filter(k => k.pk === undefined && !s.sitLalu.includes(k.id) && (!k.syarat || k.syarat(s))); const h = s3 ? [] : sumber.filter(k => k.pk === s.pk && (k.pasti || acak(s) < .6));
  if (s.giliran === 0) { s.situasi = ['awalSem']; return; }
  // babak bentrok: permintaannya sengaja lebih banyak dari waktu yang ada
  const bentrok = !pemula(s) && !s.bentrok && acak(s) < D.BENTROK; s.bentrok = bentrok ? 1 : 0;
  if (bentrok) l = l.filter(k => k.b); if (h.length) l = l.filter(k => !h.some(x => x.g === k.g));
  const n = bentrok ? (bebas <= 2 ? 2 : 3) : bebas <= 2 ? 1 : acak(s) < .55 ? 2 : 1; while (h.length < n && l.length) { const k = pilihBobot(s, l); h.push(k); l = l.filter(x => x.g !== k.g && x !== k); }
  s.situasi = h.slice(0, bentrok ? 3 : 2).map(k => k.id); if (bentrok) s.situasi.slice(0, bebas <= 3 ? 1 : 2).forEach(id => { s.butuh[id] = 2; });
}
function keAgenda(s) { s.fase = 'agenda'; pilihSituasi(s); return s.fase; }

// ---------- menjalani satu pekan ----------
// akibat langsung dari agenda, dipakai juga untuk perkiraan sebelum pemain memutuskan
function hitungAgenda(s, pilihan) {
  const sebab = [], jml = {}, m = batin(s) === 'bugar' ? 1.12 : batin(s) === 'biasa' ? 1 : batin(s) === 'lelah' ? .72 : .5, ur = urutan(pilihan), sit = s.situasi.map(cariSituasi).filter(Boolean), lt = s.latar;
  pilihan.forEach((k, i) => {
    jml[k] = (jml[k] || 0) + 1; let u = jml[k] === 1 ? 1 : jml[k] === 2 ? .85 : .6; const cocok = sit.find(q => q.g === k && jml[k] <= butuhnya(s, q.id)); if (cocok) { u *= jml[k] > 1 ? 1.4 : 1.65; if (jml[k] === butuhnya(s, cocok.id)) sebab.push(`${isi(s, cocok.t)}: hasilnya berlipat.`); }
    for (const q of ur) if (q.i === i) { u *= { segar: 1.35, hangat: 1.5, lapangan: 1.2, terarah: 1.15, pagi: 1.3 }[q.j] || 1; if (q.j === 'pulang') terap(s, { s: 3.5, r: 1.5 }); if (q.j === 'beruntun') terap(s, { e: -8, s: -2 }); }
    switch (k) {
      case 'ajar': terap(s, { e: -7, p: 1 * u * m * (lt === 'guru' ? 1.35 : 1), s: 1.5 * u }); s.ajar++; s.ajarSem++; break;
      case 'riset': { if (!s.naskah) mulaiNaskah(s); const l = (D.TULIS + s.lv * 1.2 + (s.s3.st === 'lulus' ? 3 : 0) + (s.hibah ? 3 : 0)) * u * m * (lt === 'lulusan' ? 1.12 : lt === 'kantor' ? .9 : 1) * (bantu(s, 'dina') ? 1.08 : 1); s.naskah.prog = jepit(s.naskah.prog + l); terap(s, { e: -8.5, u: -.15 }); break; }
      case 'bimbing': terap(s, { e: -6, r: 2 * u, p: .7 * u * m * (lt === 'aktivis' ? 1.5 : 1), s: 1.5 * u }); break;
      case 'abdi': terap(s, { e: -7, p: 1.4 * u * m * (lt === 'desa' ? 1.45 : 1), s: 2 * u }); s.abdi++; break;
      case 'adm': terap(s, { e: -5, a: -21 * u * (lt === 'kantor' ? 1.25 : 1) }); break;
      case 'proyek': terap(s, { e: -9.5, u: (2.3 + s.lv * .9 + (s.flag.mitra ? .5 : 0)) * u * (bantu(s, 'mitra') ? 1.25 : 1) }); break;
      case 'rumah': terap(s, { e: 2.5, r: 6.5 * u, s: (3.5 + (s.kel.anak2 ? 1.5 : 0)) * u }); break;
      case 'rehat': terap(s, { e: 16 * u * (bantu(s, 'jaya') ? 1.12 : 1), s: 2.5 * u }); break;
      case 'bahasa': terap(s, { e: -5.5 }); s.s3.bhs = jepit(s.s3.bhs + 11 * u * m); break;
      case 'dis': terap(s, { e: -8 }); s.s3.dis = jepit(s.s3.dis + (2.6 + (s.s3.arah > 0 ? 1.3 : 0)) * u * m * (bantu(s, 'promotor') ? 1.12 : 1)); break;
      case 'promotor': terap(s, { e: -4.5 }); s.s3.dis = jepit(s.s3.dis + 1 * u); s.s3.arah = 3; break;
      case 'kerja': terap(s, { e: -8.5, u: 2.6 * u }); break;
      case 'teman': terap(s, { e: 1, s: 7 * u, r: 2 * u }); break;
    }
  });
  for (const q of ur) sebab.push(q.t + '.');
  for (const q of sit) if (q.b) { const n = butuhnya(s, q.id), ada = jml[q.g] || 0; if (ada >= n) continue; const kali = (ada ? .5 : 1) * (pemula(s) ? 1 : D.ABAI), b = {}; for (const z in q.b) b[z] = q.b[z] * kali; terap(s, b); if (!ada && !pemula(s) && q.g === 'rumah') for (const z of ['pas', 'anak', 'adik', 'ibu']) if (s.dekat[z]) dekati(s, z, null, -3); sebab.push(`${isi(s, q.t)}: ${ada ? 'setengah jalan, masih ada yang kecewa.' : 'terlewat, ada akibatnya.'}`); }
  if (s.s3.arah > 0) s.s3.arah--; return { sebab, sit };
}
function arus(s) {
  const g = gaji(s), b = biaya(s); s.u += g - b; const K = s.kel, turun = (K.anak ? 4.7 : K.pas ? 4.3 : K.ibu ? 4.4 : 3.8) + (K.anak2 ? .6 : 0) + (s.jab.length ? .5 : 0) - (diS3(s) && s.s3.ikut ? .8 : 0) + (diS3(s) && s.s3.jalur === 'ln' && !s.s3.ikut && (K.pas || K.ibu) ? 1.6 : 0);
  s.r = jepit(s.r - turun);
  if (!diS3(s)) { s.a = jepit(s.a + D.KERJA[s.kerja].adm * .85 * (bantu(s, 'wening') ? .8 : 1) * (s.latar === 'aktivis' ? 1.15 : 1) + s.jab.reduce((n, j) => n + D.JABATAN[j.id].adm, 0)); s.jab.forEach(j => { terap(s, { e: -3.5, p: D.JABATAN[j.id].p }); }); s.p = jepit(s.p - .35 - Math.max(0, s.p - 60) * .012); }
  if (s.a > 70) terap(s, { e: -4, p: -1.2, s: -1.5 });
  s.en = jepit(s.en + 5.5 + (bantu(s, 'ibu') ? 1.5 : 0) - (s.r < 25 ? 3 : 0)); s.sm = jepit(s.sm + (55 - s.sm) * .06 + (bantu(s, 'pas') ? .8 : 0) + (diS3(s) && bantu(s, 'teman') ? 1 : 0) - (s.r < 25 ? 2 : 0) - (s.en < 20 ? 2.5 : 0)); return { g, b };
}
// perkiraan arah perubahan bila agenda ini dijalani
export function taksir(s, pilihan, penuh = true) { const t = JSON.parse(JSON.stringify(s)); if (!pemula(t)) t.situasi = []; else if (!penuh) t.situasi = t.situasi.filter(q => pilihan.includes(cariSituasi(q).g)); hitungAgenda(t, pilihan); if (penuh) arus(t); const o = {}; for (const k of ['en', 'u', 'r', 'p']) o[k] = t[k] - s[k]; o.n = (t.naskah ? t.naskah.prog : 0) - (s.naskah ? s.naskah.prog : 0); return o; }

export function jalani(s, pilihan) {
  const kabar = [], sblm = { en: s.en, u: s.u, r: s.r, p: s.p }; s.giliran++; s.agendaLalu = pilihan.slice(); const naskah0 = s.naskah ? s.naskah.prog : 0;
  const { sebab, sit } = hitungAgenda(s, pilihan); for (const k of pilihan) { s.cs.keg[k] = (s.cs.keg[k] || 0) + 1; s.keg[k] = (s.keg[k] || 0) + 1; } s.cs.jawab += sit.filter(q => pilihan.filter(k => k === q.g).length >= butuhnya(s, q.id)).length;
  if (pilihan.includes('rumah')) for (const k of ['pas', 'anak', 'adik', 'ibu']) if (s.dekat[k]) dekati(s, k, null, 1.2); if (pilihan.includes('teman')) dekati(s, 'teman', null, 2); if (pilihan.includes('promotor')) dekati(s, 'promotor', null, 2); if (pilihan.includes('bimbing')) dekati(s, '@fikri', null, 1.5);
  // janji
  for (const j of s.janji.slice()) {
    j.ada += pilihan.filter(k => k === j.g).length;
    if (j.ada >= j.butuh) { s.janji.splice(s.janji.indexOf(j), 1); s.janjiOk++; s.cs.janji++; terap(s, { r: 3.5, s: 5, p: 1 }); if (j.k) dekati(s, j.k, null, 12); sebab.unshift(`Janji ditepati: ${j.t}.`); if (s.janjiOk >= 10) beri(s, 'janji10'); }
    else if (s.giliran >= j.batas) { s.janji.splice(s.janji.indexOf(j), 1); s.janjiPutus++; terap(s, { r: -5, s: -3, p: -1 }); if (j.k) dekati(s, j.k, null, -13); sebab.unshift(`Janji terlewat: ${j.t}. Mereka mengingatnya.`); }
  }
  const { g, b } = arus(s); if (s.a > 70) kabar.push('Tumpukan berkas mulai mengganggu tidur.');
  s.minEn = Math.min(s.minEn, s.en); if (lelahkah(s)) s.lelah++;
  const w = diS3(s) ? .125 : 1 / 12; if (s.kel.anak) s.kel.anak += w; if (s.kel.anak2) s.kel.anak2 += w;
  if (s.naskah && s.naskah.prog > naskah0) kabar.push(`Naskah: ${Math.round(s.naskah.prog)} persen.`);
  // ---- kartu pekan ini ----
  const q = [];
  for (const n of s.kirim) n.sisa--;
  const siap = s.kirim.find(n => n.sisa <= 0);
  if (siap) {
    s.kirim.splice(s.kirim.indexOf(siap), 1); const pr = peluang(s, siap.j, siap.mutu), r = acak(s);
    if (r < pr * (siap.revisi ? 1.12 : .62)) { const j = D.JURNAL[siap.j]; s.karya += j.karya; s.cs.terbit++; if (siap.j === 'tinggi') { s.top++; beri(s, 'inter'); } s.terbit.push({ judul: siap.judul, j: siap.j, sem: s.sem }); terap(s, { p: j.rep, s: 4 }); beri(s, 'terbit1'); if (s.tolakan >= 3) beri(s, 'tolak3'); q.push({ k: 'sis', id: 'terbit', d: { judul: siap.judul, j: siap.j } }); }
    else { s.revisiData = { judul: siap.judul, revisi: siap.revisi, tambah: Math.min(30, siap.revisi * 12) }; if (!siap.revisi && r < pr + .18) q.push({ k: 'sis', id: 'revisi', d: { judul: siap.judul } }); else { s.tolakan++; if (s.latar === 'lulusan') terap(s, { s: -5 }); q.push({ k: 'sis', id: 'ditolak', d: { judul: siap.judul } }); } }
  }
  if (s.naskah && s.naskah.prog >= 100 && !q.some(x => x.id === 'revisi' || x.id === 'ditolak')) q.push({ k: 'sis', id: 'naskahSiap' });
  if (s.en <= 3) { s.sakit++; if (bantu(s, 'raka')) { terap(s, { p: 3 }); kabar.push('Raka menggantikan kelas Anda.'); } q.unshift({ k: 'sis', id: 'sakit' }); }
  if (s.u < -1) q.push({ k: 'sis', id: 'dompet' });
  const cuplik = s.cuplik ? pakai(s, s.cuplik) : null; s.cuplik = null; if (cuplik) q.push(cuplik);
  if (diS3(s)) {
    if (s.s3.dis >= 100 && s.s3.sem >= 4) q.push(momenBaru(s, 'disertasi'));
    else if (!cuplik) { const c = s.pk % 2 === 0 ? ambilKejadian(s) : ambilChat(s); if (c && q.length < 2) q.push(c); }
  } else {
    if (s.pk === 1) {
      if (s.hibahAju && s.hibahAju.sem <= s.sem) { const h = s.hibahAju; s.hibahAju = null; const ok = acak(s) < (h.besar ? .2 : .45) + s.p / 260 + s.karya * .008 + (s.flag.hibahBelajar ? .15 : 0); if (ok) { s.hibah = 'jalan'; s.hibahSisa = 2; beri(s, 'hibah'); } q.push({ k: 'sis', id: 'hibahHasil', d: { ok, besar: h.besar } }); }
      else if (!s.tetap && s.sem % 2 === 0) q.push({ k: 'sis', id: 'tetap' });
      else if (s.lv >= 1 && s.s3.st === 'belum' && s.sem >= 5 && s.sem % 2 === 1 && s.tetap) q.push({ k: 'sis', id: 'tawaranS3' });
      else if (s.sem % 2 === 1 && s.sem > 1 && !s.hibah && s.tetap) q.push({ k: 'sis', id: 'hibahBuka' });
      else if (s.jab.length < 2 && s.s3.st !== 'siap' && s.s3.st !== 'siapLN') { const l = calonJabatan(s); if (l.length) q.push({ k: 'sis', id: 'jabatan', d: { id: ambil(s, l) } }); }
    }
    if (s.pk === 3 && !s.flag.presentasi && s.terbit.some(t => t.j !== 'buku') && !q.length) { s.flag.presentasi = 1; q.push(momenBaru(s, 'presentasi')); }
    if (s.pk === 4 && s.s3.st === 'siapLN') { const skor = Math.round((5 + s.s3.bhs / 48 + acak(s) * .7) * 2) / 2; s.s3.coba++; q.push({ k: 'sis', id: 'tesBahasa', d: { ok: skor >= 6.5, skor } }); }
    if (!cuplik && (q.length < 2 || (s.sem === 1 && SEM1[s.pk]))) { const c = s.pk % 2 === 0 ? ambilKejadian(s) : (q.length ? null : ambilChat(s)); if (c) q.push(c); }
  }
  if (s.kabarOrang) { kabar.push(s.kabarOrang); s.kabarOrang = null; }
  s.situasi = []; s.butuh = {}; s.kini = q; s.kabar = [...sebab.slice(0, 4), ...kabar]; s.fase = 'kartu';
  return { kabar: s.kabar, d: { en: s.en - sblm.en, u: s.u - sblm.u, r: s.r - sblm.r, p: s.p - sblm.p }, gaji: g, biaya: b };
}
const momenBaru = (s, id) => ({ k: 'momen', id, d: { r: 0, g: null, n: 0, bonus: lelahkah(s) ? -1 : 0 } });
// dipanggil sesudah semua kartu pekan ini habis
export function lanjut(s) {
  if (s.fase === 'tamat') return s.fase; if (s.kini.length) { s.fase = 'kartu'; return s.fase; }
  if (s.flag.orasi === 1) { s.flag.orasi = 2; s.fase = 'puncak'; return s.fase; }
  if (s.flag.penilai) { const lolos = s.flag.penilai === 1; delete s.flag.penilai; if (lolos) return naikJenjang(s); return semesterBaru(s); }
  if (s.giliran === 0) return keAgenda(s);
  if (s.s3.st === 'lulus' && s.s3.baruPulang === undefined) { s.s3.baruPulang = true; return akhirSemester(s); }
  s.pk++; if (s.pk >= pekanDaftar(s).length) return akhirSemester(s);
  return keAgenda(s);
}
function akhirSemester(s) {
  const s3 = diS3(s); if (!s3) { if (s.ajarSem < 2) { terap(s, { p: -2.5 }); } else if (s.ajarSem >= 5) terap(s, { p: 1.5 }); }
  if (s.minEn >= 40) beri(s, 'waras'); let fokus = null; if (s.fokus && FOKUS[s.fokus]) { const ok = !!FOKUS[s.fokus].cek(s); fokus = { t: FOKUS[s.fokus].t, ok }; if (ok) { s.fokusOk++; terap(s, { e: 9, s: 9, p: 2.5, r: 2 }); if (s.fokusOk >= 5) beri(s, 'fokus5'); } } s.fokus = null;
  const urut = Object.entries(s.tagSem).sort((a, b) => b[1] - a[1]), cuplik = siapkanCuplik(s);
  s.laporan = { sem: s.sem, s3, tag: urut, awal: s.sem0, akhir: potret(s), lelah: s.lelah, minEn: s.minEn, naskah: s.laporanNaskah || null, ajar: s.ajarSem, kata: kataCermin(s, urut), terbit: s.cs.terbit, fokus, cuplik };
  if (!s.tipe && s.sem >= 2) { s.tipe = hitungTipe(s); s.laporan.tipe = s.tipe; }
  s.riwayat.push({ sem: s.sem, lv: s.lv, en: Math.round(s.en), r: Math.round(s.r), p: Math.round(s.p) });
  s.fase = 'cermin'; return s.fase;
}
function kataCermin(s, u) {
  const t = Object.fromEntries(u), n = k => t[k] || 0;
  if (s.minEn < 12) return 'Anda berlari sampai tangki hampir kosong. Mobil saja punya lampu peringatan.';
  if (s.r < 28) return 'Banyak yang selesai semester ini. Beberapa orang masih menunggu kabar dari Anda.';
  if (n('tolong') >= 4 && n('diri') === 0) return `Anda ${n('tolong')} kali menolong orang lain, dan belum sekali pun menolong diri sendiri.`;
  if (n('tunda') >= 3) return 'Beberapa hal Anda simpan untuk nanti. Nanti biasanya datang di hari Jumat sore.';
  if (n('ambisi') >= 4) return 'Anda mengejar banyak hal. Pastikan masih ingat kenapa mulai mengejarnya.';
  if (n('jujur') >= 3) return 'Anda berkali-kali memilih kalimat yang sulit. Orang-orang mempercayai Anda karena itu.';
  if (n('rumah') >= 3) return 'Ada orang-orang yang semester ini merasa dipilih. Mereka akan mengingatnya.';
  if (n('tolak') >= 3) return 'Anda berkata tidak pada beberapa hal, supaya bisa berkata ya dengan utuh pada yang lain.';
  if (n('diri') >= 3) return 'Anda merawat diri dengan baik. Itu bukan kemalasan, itu perawatan alat kerja utama.';
  if (n('ajar') >= 3) return 'Di beberapa kelas, seseorang pulang dengan kepala yang sedikit lebih terang.';
  return 'Tidak semua semester harus luar biasa. Yang ini Anda jalani sampai selesai.';
}
function naikJenjang(s) { s.lv++; s.lvSem = 0; beri(s, ['', 'aa', 'lektor', 'lk', 'gb'][s.lv]); terap(s, { s: 14, p: 2, u: 1.5 }); s.fase = 'naik'; return s.fase; }
// sesudah cermin: kenaikan jenjang, lalu semester baru
export function sesudahCermin(s) {
  if (!diS3(s)) { const n = syaratNaik(s); s.lvSem++; const m = syaratNaik(s); if (m && m.ok) { if (s.lv < 3) return naikJenjang(s); s.kini = [momenBaru(s, 'penilai')]; s.kini[0].d.bonus += Math.min(2, s.flag.penilaiGagal || 0); s.fase = 'kartu'; return s.fase; } }
  return semesterBaru(s);
}
export function semesterBaru(s) {
  if (s.lv === 4 && !s.tamatGB) { s.tamatGB = true; s.flag.orasi = 1; s.kini = [momenBaru(s, 'orasi')]; s.fase = 'kartu'; beri(s, 'bingkai'); return s.fase; }
  s.sem++; s.pk = 0; s.tagSem = {}; s.lelah = 0; s.minEn = 100; s.ajarSem = 0; s.laporanNaskah = null; s.kini = []; s.cs = csBaru(); s.situasi = [];
  if (s.sem > s.batas) { s.sem--; s.purna = 1; tamat(s, akhirKarier(s)); return s.fase; }
  s.en = jepit(s.en + 13); s.sm = jepit(s.sm + 3); s.a = jepit(s.a - 10);            // jeda antarsemester
  if (s.hibah && --s.hibahSisa <= 0) s.hibah = null;
  if (diS3(s)) s.s3.sem++;
  if (s.s3.st === 'siap') { s.s3.st = 'jalan'; s.s3.sem = 1; s.jab = []; s.a = 0; s.janji = []; s.dekat.teman = s.dekat.teman || 15; s.dekat.promotor = s.dekat.promotor || 15; }
  // angkatan: yang waktunya habis lulus menjadi alumni, lalu peran diisi mahasiswa baru
  for (const p of PERAN) { const m = s.mhs[p]; if (s.sem >= m.lulus || s.sem - m.masuk >= UMUR_MAKS) { const key = kunciMhs(p, m.i); s.alumni.push({ k: key, sem: s.sem - 1, kerja: antara(s, 0, KERJA_ALUMNI.length - 1) }); if (!diS3(s) && !(p === 'fikri' && m.i === 0)) s.wisuda.push({ key, v: antara(s, 0, WISUDA.length - 1) }); s.mhs[p] = isiPeran(s, m.i + 1, s.sem - antara(s, 0, 2)); } }
  if (diS3(s)) s.wisuda = [];
  const q = []; for (const j of s.jab.slice()) { if (--j.sisa <= 0) { s.jab.splice(s.jab.indexOf(j), 1); q.push({ k: 'sis', id: 'jabSelesai', d: { id: j.id } }); } }
  if (!diS3(s)) { const l = Object.keys(FOKUS).filter(f => f !== s.fokusLalu && !(f === 'rapi' && s.a > 80)), o = []; while (o.length < 3) o.push(l.splice(Math.floor(acak(s) * l.length), 1)[0]); q.push({ k: 'sis', id: 'fokus', d: { l: o } }); }
  if (s.surat && !s.flag.suratBalik && s.sem >= 19 && !diS3(s)) { s.flag.suratBalik = 1; beri(s, 'surat'); q.push({ k: 'sis', id: 'surat' }); }
  if (s.sem === s.batas - 3 && s.lv < 4 && !s.lama) s.kabar = ['Pak Harun menunjuk dinding foto. “Sebentar lagi saya pulang. Saya ingin melihat bingkai itu terisi dulu.” Waktunya tinggal dua tahun.'];
  s.sem0 = potret(s); s.kini = q; if (q.length) { s.pk = -1; s.fase = 'kartu'; return s.fase; } return keAgenda(s);
}
export function mengabdiTerus(s) { s.batas = Math.max(s.batas, s.sem + 8); return semesterBaru(s); }
export function akhirKarier(s) {
  if (s.lv < 4) return s.ajar + (s.tag.ajar || 0) * 3 + (s.tag.tolong || 0) * 2 > 130 && s.r > 40 ? 'favorit' : 'lektor';
  if (s.r < 32) return 'kursi'; const tot = Object.values(s.tag).reduce((a, b) => a + b, 0) || 1; if (((s.tag.tolong || 0) + (s.tag.ajar || 0)) / tot >= .3 && s.r >= 40) return 'dirindukan'; if (s.pernahJab.length >= 3) return 'pemimpin';
  if (s.top >= 6 || s.karya >= 53) return 'peneliti'; return 'seimbang';
}
export { cari, cariChat, TOKOH, KEJADIAN, KEJADIAN_S3, CHAT, FOKUS, cariSituasi, urutan, MOMEN };
