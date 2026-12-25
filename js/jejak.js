// ============================================================
//  ORANG KAMPUS — JEJAK: tipe dosen, dukungan orang, dan kursi di ruang orasi
//  Semuanya dihitung dari pilihan pemain sendiri, tidak ada yang diacak.
// ============================================================
import { dekat, uraiMhs } from './orang.js';
// k = kegiatan yang mencirikan, t = kecenderungan pilihan yang mencirikan, d = pembanding (rata-rata pemain) supaya semua tipe sama mudah muncul
export const TIPE = {
  pintu: { nama: 'Si Pintu Selalu Terbuka', ikon: 'orang', warna: '#148a7c', ket: 'Mahasiswa datang tanpa janji, dan tetap ditemui. Kursi tamu Anda lebih cepat aus daripada kursi Anda sendiri.', kata: '“Tenang, kalau beliau pasti dibaca.”', kuat: 'Dipercaya', lemah: 'Lupa makan siang', k: ['bimbing'], t: ['tolong'] },
  revisi: { nama: 'Si Revisi Tengah Malam', ikon: 'pena', warna: '#5a3fc0', ket: 'Ide terbaik datang jam sebelas malam, dan langsung dikirim jam sebelas lewat lima.', kata: '“Beliau tidur jam berapa, sih?”', kuat: 'Naskahnya jadi', lemah: 'Matanya merah', k: ['riset'], t: ['ambisi'] },
  pulang: { nama: 'Si Pulang Tepat Waktu', ikon: 'bulan', warna: '#c2477a', ket: 'Jam lima lampu ruangan padam. Anehnya, semua pekerjaan tetap selesai.', kata: '“Jangan chat malam. Balasnya besok, tapi lengkap.”', kuat: 'Rumahnya hangat', lemah: 'Sering dikira santai', k: ['rumah', 'rehat'], t: ['rumah', 'diri'] },
  jujur: { nama: 'Si Kata Apa Adanya', ikon: 'obrol', warna: '#d9573a', ket: 'Tidak ada basa-basi. Anehnya, orang justru antre mendengar pendapat Anda.', kata: '“Siapkan hati. Tapi beliau benar.”', kuat: 'Didengar', lemah: 'Rapat jadi lama', k: [], t: ['jujur'] },
  tidak: { nama: 'Si Berani Bilang Tidak', ikon: 'silang', warna: '#3a3f52', ket: 'Agenda Anda masih punya ruang kosong. Rekan sejawat menganggapnya ilmu hitam.', kata: '“Kalau beliau bilang iya, berarti serius.”', kuat: 'Waktunya utuh', lemah: 'Jarang diajak', k: [], t: ['tolak'] },
  nanti: { nama: 'Si Nanti Saya Kabari', ikon: 'jam', warna: '#9a6413', ket: 'Semua akan dikerjakan. Tepat sebelum tenggat, dengan hasil yang entah kenapa bagus.', kata: '“Tunggu saja. Pasti dibalas. Mungkin Jumat.”', kuat: 'Tenang di bawah tekanan', lemah: 'Orang lain yang panik', k: [], t: ['tunda'] },
  proyek: { nama: 'Si Tiga Grup Proyek', ikon: 'koper', warna: '#0f7a55', ket: 'Laptop di tangan kiri, helm proyek di tangan kanan, undangan rapat di mana-mana.', kata: '“Kelasnya seru, contohnya selalu nyata.”', kuat: 'Dompetnya aman', lemah: 'Sinyalnya hilang', k: ['proyek'], t: ['uang'] },
  lumpur: { nama: 'Si Sepatu Berlumpur', ikon: 'tangan', warna: '#a8562a', ket: 'Lebih sering ditemukan di desa daripada di ruang rapat. Ada lumpur di sepatu dan data di buku catatan.', kata: '“Bawa sandal kalau ikut beliau.”', kuat: 'Dicari warga', lemah: 'Dicari bagian administrasi', k: ['abdi'], t: [] },
  papan: { nama: 'Si Kelas Paling Ramai', ikon: 'papan', warna: '#2b62c4', ket: 'Kursi kelas Anda habis sebelum pendaftaran dibuka. Mahasiswa jurusan lain pura-pura salah ruangan.', kata: '“Tidak pernah berasa dua jam.”', kuat: 'Kelasnya hidup', lemah: 'Suaranya habis', k: ['ajar'], t: ['ajar'] },
};
export const DASAR = { k: { bimbing: .06, riset: .357, rumah: .08, rehat: .224, proyek: .077, abdi: .043, ajar: .098 }, t: { tolong: .138, ambisi: .176, rumah: .062, diri: .161, jujur: .165, tolak: .072, tunda: .072, uang: .023, ajar: .131 } };
// penyeimbang: tipe yang hanya dibaca dari satu kecenderungan langka tidak boleh terlalu mudah muncul (dicek tools/uji_tipe.mjs)
const SEIMBANG = { tidak: .85, nanti: .88, jujur: 1.04, pulang: 1.2, revisi: 1.05, pintu: 1, papan: 1, proyek: .95, lumpur: .92 };
export function hitungTipe(s) {
  const kg = s.keg || {}, tg = s.tag || {}, nk = Object.values(kg).reduce((a, b) => a + b, 0), nt = Object.values(tg).reduce((a, b) => a + b, 0); let pilih = 'jujur', maks = -1;
  // pembulatan ke rata-rata supaya satu pilihan kebetulan tidak langsung menentukan
  const nisbah = (jml, tot, l, D) => { if (!l.length) return null; const d = l.reduce((a, x) => a + D[x], 0); return (l.reduce((a, x) => a + (jml[x] || 0), 0) + d * 8) / ((tot + 8) * d); };
  for (const [id, t] of Object.entries(TIPE)) { const a = nisbah(kg, nk, t.k, DASAR.k), b = nisbah(tg, nt, t.t, DASAR.t), v = (a === null ? b : b === null ? a : a * .55 + b * .45) * SEIMBANG[id]; if (v > maks) { maks = v; pilih = id; } }
  return pilih;
}
const RUMAH = ['pas', 'anak', 'adik', 'ibu'];
// orang kampus yang benar-benar mengenal pemain (kedekatan 45 ke atas)
export const pendukung = s => Object.keys(s.dekat).filter(k => !RUMAH.includes(k) && dekat(s, k) >= 45);
// kursi di ruang orasi: terisi oleh yang dekat, kosong untuk yang terlupakan
export function kursi(s, nama) {
  const ada = k => (k !== 'pas' || s.kel.pas) && (k !== 'anak' || s.kel.anak > 0) && (k !== 'adik' || s.kel.anak2 > 0) && (k !== 'ibu' || s.kel.ibu) && (k !== 'dina' || s.pernah.includes('dosenBaru')) && !!nama(k);
  const l = Object.keys(s.dekat).filter(ada).map(k => { const batas = RUMAH.includes(k) ? 45 : uraiMhs(k) ? 22 : 36, v = dekat(s, k), kn = (s.kenang[k] || []).slice(-1)[0] || null; return { k, v, isi: v >= batas, kn, rumah: RUMAH.includes(k) }; });
  const isi = l.filter(x => x.isi).sort((a, b) => b.rumah - a.rumah || b.v - a.v), kosong = l.filter(x => !x.isi && (x.kn || !uraiMhs(x.k))).sort((a, b) => b.rumah - a.rumah || (b.kn ? 1 : 0) - (a.kn ? 1 : 0) || a.v - b.v);
  const semua = isi.length + kosong.length, n = Math.min(12, semua), ni = semua ? Math.min(isi.length, Math.max(isi.length ? 1 : 0, Math.round(n * isi.length / semua))) : 0, o = [...isi.slice(0, ni), ...kosong.slice(0, n - ni)];
  return { l: o, isi: ni, total: o.length, hadir: isi.length };
}
