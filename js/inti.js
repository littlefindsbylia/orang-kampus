// ============================================================
//  ORANG KAMPUS — ATURAN MAIN (tanpa gambar dan suara, bisa diuji di Node)
//  Keadaan permainan berupa JSON dengan angka acak ber-seed, jadi memuat ulang tidak mengubah nasib.
// ============================================================
import * as D from './data.js';
import { KEJADIAN, KEJADIAN_S3, CHAT, CHAT_S3, TOKOH } from './cerita.js';

const cari = {}; for (const k of [...KEJADIAN, ...KEJADIAN_S3]) cari[k.id] = k; const cariChat = {}; for (const c of [...CHAT, ...CHAT_S3]) cariChat[c.id] = c;
const jepit = (v, a = 0, b = 100) => Math.max(a, Math.min(b, v));
export function acak(s) { s.rng = (s.rng + 0x6D2B79F5) | 0; let t = Math.imul(s.rng ^ (s.rng >>> 15), 1 | s.rng); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
const antara = (s, a, b) => a + Math.floor(acak(s) * (b - a + 1));
const ambil = (s, l) => l[Math.floor(acak(s) * l.length)];

export function baru({ nama, jk, tokoh, kerja, kel, seed }) {
  const s = {
    v: 1, nama: (nama || 'Bima').trim().slice(0, 16), jk, tokoh, kerja, tetap: kerja !== 'kontrak', rng: seed | 0, giliran: 0, sem: 1, pk: 0,
    en: 78, u: 6, r: 58, p: 24, sm: 62, a: 12, lv: 0, lvSem: 0, karya: 0, top: 0, naskah: null, rak: [], kirim: [], terbit: [], tolakan: 0, hibah: null,
    kel: { jenis: kel, pas: kel === 'pasangan' || kel === 'anak', anak: kel === 'anak' ? 6 : 0, ibu: kel === 'ibu' },
    s3: { st: 'belum', jalur: '', bhs: 0, dis: 0, sem: 0, ikut: false, coba: 0, arah: 0 }, jab: [], pernahJab: [], flag: {}, antre: [], pernah: [], pernahChat: [],
    tag: {}, tagSem: {}, sem0: null, lelah: 0, minEn: 100, sakit: 0, ajarSem: 0, ajar: 0, abdi: 0, agendaLalu: null, fase: 'kartu', kini: [], kabar: [], riwayat: [], lencana: [], akhir: null, tamatGB: false, laporan: null,
  };
  s.kini = [{ k: 'kej', id: 'awal' }]; s.sem0 = potret(s); beri(s, 'mulai'); return s;
}
const potret = s => ({ en: s.en, u: s.u, r: s.r, p: s.p, karya: s.karya });
export function beri(s, id) { if (!s.lencana.includes(id)) { s.lencana.push(id); (s.lencanaBaru = s.lencanaBaru || []).push(id); } }
export const diS3 = s => s.s3.st === 'jalan';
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
  l.push({ t: `Pengalaman ${Math.min(s.lvSem, j.sem)}/${j.sem} semester`, ok: s.lvSem >= j.sem, isi: s.lvSem / j.sem });
  l.push({ t: `Karya ${Math.min(s.karya, j.karya)}/${j.karya}`, ok: s.karya >= j.karya, isi: s.karya / j.karya });
  l.push({ t: `Reputasi ${Math.min(Math.round(s.p), j.rep)}/${j.rep}`, ok: s.p >= j.rep, isi: s.p / j.rep });
  if (j.s3) l.push({ t: 'Lulus S3', ok: s.s3.st === 'lulus', isi: s.s3.st === 'lulus' ? 1 : diS3(s) ? s.s3.dis / 100 : 0 });
  if (j.top) l.push({ t: 'Terbit di jurnal internasional', ok: s.top > 0, isi: s.top ? 1 : 0 });
  return { j, l, ok: l.every(x => x.ok) };
}
export function gaji(s) {
  if (diS3(s)) return s.s3.jalur === 'ln' ? 8.4 : D.KERJA[s.kerja].gaji * D.JENJANG[s.lv].gaji * .85 + 1.2;
  return D.KERJA[s.tetap && s.kerja === 'kontrak' ? 'swasta' : s.kerja].gaji * D.JENJANG[s.lv].gaji + (s.s3.st === 'lulus' ? .8 : 0) + (s.kel.pas ? 1.1 : 0) + s.jab.reduce((n, j) => n + D.JABATAN[j.id].gaji, 0);
}
export function biaya(s) { const k = s.kel; const g0 = D.KERJA[s.tetap && s.kerja === 'kontrak' ? 'swasta' : s.kerja].gaji; let b = 3.7 + (k.pas ? 1.3 : 0) + (k.anak ? 1.1 : 0) + (k.ibu ? .8 : 0) + g0 * (D.JENJANG[s.lv].gaji - 1) * .72 + (s.flag.rumah ? .8 : 0) + Math.max(0, s.u - 25) * .035; if (diS3(s) && s.s3.jalur === 'ln') b = 6.4 + (s.s3.ikut ? 1.7 : k.pas || k.ibu ? .8 : 0); return b; }

// ---------- teks ----------
export function isi(s, t) {
  const L = s.jk === 'l', pas = L ? 'Kirana' : 'Arga';
  return String(t).replace(/\{Pak\}/g, L ? 'Pak' : 'Bu').replace(/\{nama\}/g, s.nama).replace(/\{pas\}/g, pas).replace(/\{anak\}/g, 'Banyu');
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
  if (ef.k) { s.karya += ef.k; d.k = ef.k; s.terbit.push({ judul: ef.k > 1 ? 'Buku ajar' : 'Karya bersama', j: 'buku', sem: s.sem }); beri(s, 'terbit1'); }
  if (ef.d) { s.s3.dis = jepit(s.s3.dis + ef.d); d.d = ef.d; }
  return d;
}
const catatTag = (s, t) => { if (t) { s.tag[t] = (s.tag[t] || 0) + 1; s.tagSem[t] = (s.tagSem[t] || 0) + 1; } };
function mulaiNaskah(s) { if (s.rak.length) { s.naskah = s.rak.shift(); return; } s.naskah = { judul: judulBaru(s), prog: 0, mutu: 0, mulai: s.giliran, kira: antara(s, 2, 3), revisi: 0 }; }

// ---------- kartu sistem ----------
const SIS = {
  naskahSiap: s => ({ t: 'Naskah selesai', tmp: 'malam', x: `“${s.naskah.judul}” akhirnya selesai. ${s.giliran - s.naskah.mulai > s.naskah.kira ? `Dulu Anda kira cukup ${s.naskah.kira} pekan kerja, kenyataannya ${s.giliran - s.naskah.mulai}.` : 'Kali ini perkiraan Anda tepat. Peristiwa langka.'} Kirim ke mana?`,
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
  tetap: s => ({ t: 'Seleksi dosen tetap', tmp: 'rapat', npc: 'wening', x: 'Mbak Wening berlari ke ruangan Anda. “{Pak}! Seleksi dosen tetap dibuka. Tenggatnya pekan ini!”',
    p: [['Ikut, bersiap habis-habisan', 'Nama Anda di urutan kedua dari dua kursi. Mbak Wening menangis lebih dulu daripada Anda.', { e: -9, s: 16, p: 4 }, 'ambisi', { khusus: 'tetap', coba: [Math.min(.9, .3 + s.p / 160 + s.karya * .05 + (s.flag.pernahSeleksi ? .22 : 0)), 'Selisih nilainya setengah angka. Pak Harun berkata, “Tahun depan kursinya milik Anda.”', { e: -9, s: -6, p: 2 }] }], ['Tahun depan saja, belum siap', 'Anda menandai kalender. Mbak Wening mencatat tanggalnya juga, untuk jaga-jaga.', { e: 2 }, 'tunda']] }),
  tawaranS3: s => ({ t: 'Lanjut S3?', tmp: 'kafe', npc: 'laksmi', x: `“Kapan kamu sekolah lagi?” tanya Bu Laksmi. Jalan menuju guru besar melewati S3. Ada dua pintu: dalam negeri yang dekat, atau luar negeri yang jauh.${s.kel.ibu ? ' Anda teringat Ibu di rumah.' : s.kel.pas ? ' Anda teringat {pas}.' : ''}`,
    p: [['Dalam negeri', 'Diterima. Promotor Anda, Prof. Hedda, sedang mengajar di sini beberapa tahun. Kampus tetap akan memanggil, dan rumah tetap dekat.', { s: 6 }, 'rumah', { khusus: 's3dn' }], ['Luar negeri', 'Langkah pertama: tes bahasa. Buku latihannya setebal bantal. Agenda baru terbuka: Latihan bahasa.', { u: -.6, s: 5 }, 'ambisi', { khusus: 's3ln' }], ['Belum sekarang', '“Jangan terlalu lama,” kata beliau. “Pintunya tetap ada, lututnya yang berubah.”', {}, 'tunda']] }),
  tesBahasa: (s, d) => d.ok ? ({ t: 'Skor bahasa: ' + d.skor.toFixed(1).replace('.', ','), tmp: 'ruang', rayakan: 1, x: `Skor yang diminta 6,5. Anda mendapat ${d.skor.toFixed(1).replace('.', ',')}. Lalu datang dua surat: beasiswa diterima, dan Prof. Hedda bersedia menjadi promotor. Berangkatnya dua bulan lagi.`,
    p: s.kel.pas ? [['Berangkat bersama keluarga', 'Empat koper, satu rice cooker, dan orang-orang yang membuat tempat mana pun terasa seperti rumah.', { u: -5, r: 9, s: 9 }, 'rumah', { khusus: 'berangkat', ikut: 1 }], ['Berangkat sendiri dulu', 'Di bandara, pelukan itu lebih lama dari antrean pemeriksaannya.', { u: -2, r: -7, s: 3 }, 'ambisi', { khusus: 'berangkat' }], ['Batalkan, pilih dalam negeri', 'Anda memilih dekat. Bu Laksmi mengangguk. “Itu juga keputusan besar.”', { r: 9, s: 3 }, 'rumah', { khusus: 's3dn' }]]
      : [['Berangkat', s.kel.ibu ? 'Ibu memasukkan sambal ke koper tiga kali, dan Anda mengeluarkannya dua kali. Saudara Anda berjanji menjaga beliau.' : 'Raka mengantar sampai bandara. “Jangan pulang tanpa gelar. Eh, pulang saja, gelarnya menyusul.”', { u: -2, s: 9, r: s.kel.ibu ? -6 : 0 }, 'ambisi', { khusus: 'berangkat' }], ['Batalkan, pilih dalam negeri', 'Anda memilih dekat. Tidak ada yang perlu dijelaskan kepada siapa pun.', { r: 6, s: 3 }, 'rumah', { khusus: 's3dn' }]] })
    : ({ t: 'Skor bahasa: ' + d.skor.toFixed(1).replace('.', ','), tmp: 'malam', x: `Skor yang diminta 6,5. Anda mendapat ${d.skor.toFixed(1).replace('.', ',')}. Bagian menulisnya paling rendah, padahal itu pekerjaan Anda.`,
      p: [['Latihan lagi, tes semester depan', 'Anda mulai bermimpi dalam bahasa asing. Tata bahasanya tetap salah.', { s: 1, u: -.5 }, 'ambisi'], ['Belok ke S3 dalam negeri', 'Kadang jalan yang lebih dekat bukan jalan yang lebih mudah, hanya lebih pas.', { s: 4 }, 'diri', { khusus: 's3dn' }]] }),
  sidangS3: () => ({ t: 'Sidang disertasi', tmp: 'sidang', npc: 'promotor', rayakan: 1, x: 'Lima penguji, dua jam, dan satu gelas air yang tidak berani Anda sentuh. Pertanyaan terakhir dari Prof. Hedda: “Apa yang berubah dari dirimu selama ini?”',
    p: [['“Saya jadi lebih nyaman tidak tahu.”', 'Ruangan hening, lalu ia tersenyum. “Selamat, Doktor.”', { s: 18, p: 8, r: 5 }, 'jujur', { khusus: 'lulusS3' }], ['“Saya belajar meminta tolong.”', 'Ines bertepuk tangan dari belakang, terlalu cepat dan terlalu keras. “Selamat, Doktor.”', { s: 18, p: 6, r: 10 }, 'jujur', { khusus: 'lulusS3' }]] }),
  jabatan: (s, d) => { const j = D.JABATAN[d.id]; const T = { kaprodi: ['Kursi ketua program studi', 'harun', 'Pak Harun merapikan mejanya. “Masa tugas saya selesai. Rekan-rekan menyebut nama {Pak} {nama}.” Kursinya empuk, tumpukan mapnya tinggi.'], pusat: ['Memimpin pusat riset', 'laksmi', '“Pusat riset butuh orang yang mau menyiram, bukan cuma memetik,” kata Bu Laksmi. Ruangannya kecil, idenya besar.'], asosiasi: ['Panggilan dari asosiasi', 'raka', 'Musyawarah asosiasi dosen mencari pengurus baru. Raka sudah menulis nama Anda di papan sebelum Anda sempat menunduk.'], dekan: ['Pemilihan dekan', 'laksmi', 'Tiga nama calon dekan. Salah satunya Anda. Satu fakultas, ribuan mahasiswa, dan ratusan rapat.'], komisaris: ['Seleksi komisaris', 'mitra', 'Perusahaan daerah membuka seleksi terbuka untuk komisaris dari kalangan akademisi. Pak Surya mendorong Anda mendaftar. Honornya besar, begitu juga tanggung jawabnya.'] }[d.id];
    return { t: T[0], tmp: 'rapat', npc: T[1], x: T[2] + ` Tugas ini memakai satu agenda setiap pekan selama ${j.lama} semester.`, p: [[d.id === 'dekan' || d.id === 'komisaris' ? 'Maju' : 'Terima', d.id === 'komisaris' ? 'Lolos seleksi. Di rapat pertama Anda bertanya hal sederhana yang ternyata belum pernah ditanyakan.' : 'Tepuk tangan, jabat tangan, dan 14 grup percakapan baru dalam satu jam.', { p: 4, e: -4, s: 4 }, 'ambisi', { khusus: 'jabat', id: d.id, coba: d.id === 'dekan' || d.id === 'komisaris' ? [Math.min(.9, .35 + s.p / 170), 'Yang terpilih orang lain, dan ia memang baik. Ia meminta Anda tetap memberi masukan.', { p: 1, s: -2 }] : undefined }], ['Belum, ada yang lebih penting sekarang', 'Mereka mengerti. Anda pulang dengan agenda yang tetap milik sendiri.', { e: 3, s: 3 }, 'tolak']] }; },
  jabSelesai: (s, d) => ({ t: 'Masa jabatan selesai', tmp: 'rapat', x: `Masa tugas Anda sebagai ${D.JABATAN[d.id].nama} selesai. Di laci terakhir ada catatan dari penerus Anda: “Terima kasih sudah meninggalkan tempat ini lebih rapi.”`, p: [['Serahkan semua dengan rapi', 'Tiga map, satu daftar nomor penting, dan satu pesan: jangan lupa makan siang.', { p: 4, r: 4, s: 5, e: 4 }, 'tolong'], ['Pulang dan tidur sepuluh jam', 'Bangun-bangun, tidak ada satu pun rapat. Aneh. Indah.', { e: 18, s: 6 }, 'diri']] }),
  sakit: s => ({ t: 'Badan mengambil alih', tmp: 'rumah', npc: s.kel.pas ? 'pas' : s.kel.ibu ? 'ibu' : 'raka', x: `Anda tidak bisa bangun dari tempat tidur. Bukan malas, badan Anda memang berhenti. Dokter berkata: istirahat penuh. ${s.kel.pas ? '{pas}' : s.kel.ibu ? 'Ibu' : 'Raka'} sudah mematikan HP Anda.`,
    p: [['Istirahat sungguhan', 'Hari pertama gelisah. Hari ketiga Anda mendengar burung di pohon depan. Ternyata selama ini ada burung.', { e: 52, s: 12, p: -3, a: 12 }, 'diri'], ['Tetap kerja sedikit dari tempat tidur', 'Balasan Anda penuh salah ketik. Pulihnya dua kali lebih lama.', { e: 30, s: -4, a: 2, p: -1 }, 'ambisi'], ...(s.sakit >= 2 ? [['Ambil rehat panjang dari semuanya', 'Anda menulis surat dengan tangan. Tangannya gemetar, lalu tenang.', { e: 60 }, 'diri', { khusus: 'rehat', ket: 'Mengakhiri perjalanan ini' }]] : [])] }),
  dompet: () => ({ t: 'Akhir bulan yang panjang', tmp: 'malam', x: 'Saldo Anda minus. Di dompet tinggal struk, kartu nama, dan sebungkus permen dari ibu kantin.', p: [['Pinjam ke koperasi kampus', 'Bu Koperasi mencatat dengan pensil. “Pelan-pelan saja, {Pak}.”', { u: 6, s: -2, a: 4 }, 'jujur'], ['Ambil kerja tambahan bulan ini', 'Mengajar privat, menyunting naskah, menjadi juri lomba. Badan remuk, dompet bernapas.', { u: 8, e: -16 }, 'uang'], ['Cerita ke orang terdekat', '“Kenapa baru bilang?” Kalian menyusun ulang pengeluaran di atas selembar kertas.', { u: 5, r: 3, s: 3 }, 'jujur']] }),
};
export function peluang(s, k, mutu = s.naskah ? mutuNaskah(s) : 40) { return jepit(.42 + (mutu - D.JURNAL[k].minta) / 58, .06, .95); }
const peluangTeks = (s, k) => { const p = peluang(s, k); return p > .75 ? 'tinggi' : p > .5 ? 'lumayan' : p > .28 ? 'kecil' : 'tipis sekali'; };
function mutuNaskah(s) { return 32 + s.lv * 7 + (s.s3.st === 'lulus' ? 14 : diS3(s) ? 8 : 0) + (s.sm - 50) * .12 + Math.min(10, s.terbit.length * 1.1) + s.naskah.mutu + (s.hibah === 'jalan' ? 5 : 0); }

// kartu yang sedang tampil, siap digambar
export function kartu(s) {
  const c = s.kini[0]; if (!c) return null;
  if (c.k === 'chat') { const q = cariChat[c.id], L = lelahkah(s); return { k: 'chat', id: c.id, dari: q.d, x: isi(s, L ? q.l : q.x), lelah: L, p: q.p.map(o => ({ label: isi(s, o[0]), kunci: !!o[4] && s.en < 22 })) }; }
  const q = c.k === 'sis' ? SIS[c.id](s, c.d || {}) : cari[c.id], L = lelahkah(s);
  return { k: 'kej', id: c.id, sis: c.k === 'sis', t: isi(s, q.t), tmp: q.tmp, npc: q.npc, rayakan: q.rayakan, lelah: L && !!q.l, x: isi(s, L && q.l ? q.l : q.x), p: q.p.map(o => ({ label: isi(s, o[0]), ket: o[4] && o[4].ket ? isi(s, o[4].ket) : '', kunci: !!(o[4] && o[4].sabar) && s.en < 22 })) };
}
export function pilih(s, i) {
  const c = s.kini.shift(); let o, L = lelahkah(s);
  if (c.k === 'chat') { const q = cariChat[c.id].p[i]; o = [q[0], q[1], q[2], q[3], {}]; }
  else o = (c.k === 'sis' ? SIS[c.id](s, c.d || {}) : cari[c.id]).p[i];
  const x = o[4] || {}; let teks = o[1], ef = o[2], gagal = false;
  if (x.coba && acak(s) > x.coba[0]) { gagal = true; teks = x.coba[1]; ef = x.coba[2]; }
  if (c.id === 'tetap') s.flag.pernahSeleksi = 1;
  const d = terap(s, ef); catatTag(s, o[3]);
  if (!gagal && x.set) { s.flag[x.set] = 1; if (x.set === 'fikriLulus') beri(s, 'fikri'); if (x.set === 'kuota') beri(s, 'kuota'); }
  if (x.antre) s.antre.push({ id: x.antre[0], sem: s.sem + x.antre[1] });
  if (x.khusus && !gagal) { const t = KHUSUS[x.khusus](s, x, d); if (t) teks = t; }
  return { teks: isi(s, teks || ''), d, gagal, chat: c.k === 'chat', dari: c.k === 'chat' ? cariChat[c.id].d : null, lelah: L };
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
  lulusS3(s) { s.s3.st = 'lulus'; beri(s, 'doktor'); s.karya += 2; s.jab = []; },
  jabat(s, x) { s.jab.push({ id: x.id, sisa: D.JABATAN[x.id].lama }); s.pernahJab.push(x.id); beri(s, 'jabat'); },
  nikah(s) { s.kel.pas = true; beri(s, 'nikah'); }, anak(s) { s.kel.anak = .5; },
  jalanBaru(s) { tamat(s, 'jalanBaru'); }, rehat(s) { tamat(s, 'rehat'); },
};
export function tamat(s, id) { s.akhir = id; s.fase = 'tamat'; s.kini = []; }

// ---------- memilih kejadian ----------
function ambilKejadian(s) {
  const s3 = diS3(s), due = s.antre.findIndex(a => a.sem <= s.sem && !s3);
  if (due >= 0) { const a = s.antre.splice(due, 1)[0], k = cari[a.id]; if (!k.syarat || k.syarat(s)) { s.pernah.push(a.id); return { k: 'kej', id: a.id }; } }
  const sumber = s3 ? KEJADIAN_S3 : KEJADIAN;
  const boleh = l => l.filter(k => !k.antreSaja && !k.jadwal && (k.sem || 0) <= s.sem && (!k.syarat || k.syarat(s)));
  let l = boleh(sumber).filter(k => !s.pernah.includes(k.id));
  if (!l.length) { const lama = s.pernah.slice(0, Math.floor(s.pernah.length * .5)); l = boleh(sumber).filter(k => lama.includes(k.id) && !k.p.some(o => o[4] && (o[4].antre || o[4].khusus || o[4].set))); }
  if (!l.length) return ambilChat(s);
  const tot = l.reduce((n, k) => n + (k.bobot || 1), 0); let r = acak(s) * tot; for (const k of l) { r -= k.bobot || 1; if (r <= 0) { s.pernah = s.pernah.filter(x => x !== k.id); s.pernah.push(k.id); return { k: 'kej', id: k.id }; } }
  return ambilChat(s);
}
function ambilChat(s) {
  const s3 = diS3(s), sumber = s3 ? CHAT_S3 : CHAT; let l = sumber.filter(c => (!c.syarat || c.syarat(s)) && !s.pernahChat.includes(c.id) && !(c.d === 'fikri' && s.flag.fikriLulus) && !(c.d === 'pas' && !s.kel.pas));
  if (!l.length) { const buang = Math.ceil(s.pernahChat.length * .6); s.pernahChat = s.pernahChat.slice(buang); l = sumber.filter(c => (!c.syarat || c.syarat(s)) && !s.pernahChat.includes(c.id) && !(c.d === 'fikri' && s.flag.fikriLulus)); }
  if (!l.length) return null; const c = ambil(s, l); s.pernahChat.push(c.id); return { k: 'chat', id: c.id };
}
function calonJabatan(s) { return Object.entries(D.JABATAN).filter(([k, j]) => s.lv >= j.lv && s.lv < 5 && s.p >= j.rep && s.karya >= (j.karya || 0) && !s.pernahJab.includes(k) && (!j.pernah || s.pernahJab.includes(j.pernah))).map(x => x[0]); }

// ---------- menjalani satu pekan ----------
export function jalani(s, pilihan) {
  const kabar = [], sblm = { en: s.en, u: s.u, r: s.r, p: s.p }, jml = {}; s.giliran++; s.agendaLalu = pilihan.slice();
  const m = batin(s) === 'bugar' ? 1.12 : batin(s) === 'biasa' ? 1 : batin(s) === 'lelah' ? .72 : .5;   // tenaga menentukan hasil
  let naskah0 = s.naskah ? s.naskah.prog : 0;
  for (const k of pilihan) {
    jml[k] = (jml[k] || 0) + 1; const u = jml[k] === 1 ? 1 : jml[k] === 2 ? .85 : .6;
    switch (k) {
      case 'ajar': terap(s, { e: -7, p: 1.1 * u * m, s: 1.5 * u }); s.ajar++; s.ajarSem++; break;
      case 'riset': { if (!s.naskah) mulaiNaskah(s); const l = (11 + s.lv * 1.2 + (s.s3.st === 'lulus' ? 3 : 0) + (s.hibah ? 3 : 0)) * u * m; s.naskah.prog = jepit(s.naskah.prog + l); terap(s, { e: -8.5, u: -.15 }); break; }
      case 'bimbing': terap(s, { e: -6, r: 2 * u, p: .7 * u * m, s: 1.5 * u }); break;
      case 'abdi': terap(s, { e: -7, p: 1.5 * u * m, s: 2 * u }); s.abdi++; break;
      case 'adm': terap(s, { e: -5, a: -21 * u }); break;
      case 'proyek': terap(s, { e: -9.5, u: (2.3 + s.lv * .9 + (s.flag.mitra ? .5 : 0)) * u }); break;
      case 'rumah': terap(s, { e: 2.5, r: 6.5 * u, s: 3.5 * u }); break;
      case 'rehat': terap(s, { e: 16 * u, s: 2.5 * u }); break;
      case 'bahasa': terap(s, { e: -5.5 }); s.s3.bhs = jepit(s.s3.bhs + 11 * u * m); break;
      case 'dis': terap(s, { e: -8 }); s.s3.dis = jepit(s.s3.dis + (2.7 + (s.s3.arah > 0 ? 1.3 : 0)) * u * m); break;
      case 'promotor': terap(s, { e: -4.5 }); s.s3.dis = jepit(s.s3.dis + 1); s.s3.arah = 3; break;
      case 'kerja': terap(s, { e: -8.5, u: 2.6 * u }); break;
      case 'teman': terap(s, { e: 1, s: 7 * u, r: 2 * u }); break;
    }
  }
  if (s.s3.arah > 0) s.s3.arah--;
  // arus pekanan
  const g = gaji(s), b = biaya(s); s.u += g - b;
  const K = s.kel, turun = (K.anak ? 4.7 : K.pas ? 4.3 : K.ibu ? 4.4 : 3.8) + (s.jab.length ? .5 : 0) - (diS3(s) && s.s3.ikut ? .8 : 0) + (diS3(s) && s.s3.jalur === 'ln' && !s.s3.ikut && (K.pas || K.ibu) ? 1.6 : 0);
  s.r = jepit(s.r - turun);
  if (!diS3(s)) { s.a = jepit(s.a + D.KERJA[s.kerja].adm * .85 + s.jab.reduce((n, j) => n + D.JABATAN[j.id].adm, 0)); s.jab.forEach(j => { terap(s, { e: -3.5, p: D.JABATAN[j.id].p }); }); s.p = jepit(s.p - .35 - Math.max(0, s.p - 60) * .012); }
  if (s.a > 70) { terap(s, { e: -4, p: -1.2, s: -1.5 }); kabar.push('Tumpukan berkas mulai mengganggu tidur.'); }
  s.en = jepit(s.en + 5.5 - (s.r < 25 ? 3 : 0)); s.sm = jepit(s.sm + (55 - s.sm) * .06 - (s.r < 25 ? 2 : 0) - (s.en < 20 ? 2.5 : 0));
  s.minEn = Math.min(s.minEn, s.en); if (lelahkah(s)) s.lelah++;
  if (K.anak) K.anak += diS3(s) ? .125 : 1 / 12;
  if (s.naskah && s.naskah.prog > naskah0) kabar.push(`Naskah: ${Math.round(s.naskah.prog)} persen.`);
  // ---- kartu pekan ini ----
  const q = [];
  for (const n of s.kirim) n.sisa--;
  const siap = s.kirim.find(n => n.sisa <= 0);
  if (siap) {
    s.kirim.splice(s.kirim.indexOf(siap), 1); const pr = peluang(s, siap.j, siap.mutu), r = acak(s);
    if (r < pr * (siap.revisi ? 1.12 : .62)) { const j = D.JURNAL[siap.j]; s.karya += j.karya; if (siap.j === 'tinggi') { s.top++; beri(s, 'inter'); } s.terbit.push({ judul: siap.judul, j: siap.j, sem: s.sem }); terap(s, { p: j.rep, s: 4 }); beri(s, 'terbit1'); if (s.tolakan >= 3) beri(s, 'tolak3'); q.push({ k: 'sis', id: 'terbit', d: { judul: siap.judul, j: siap.j } }); }
    else { s.revisiData = { judul: siap.judul, revisi: siap.revisi, tambah: Math.min(30, siap.revisi * 12) }; if (!siap.revisi && r < pr + .18) q.push({ k: 'sis', id: 'revisi', d: { judul: siap.judul } }); else { s.tolakan++; q.push({ k: 'sis', id: 'ditolak', d: { judul: siap.judul } }); } }
  }
  if (s.naskah && s.naskah.prog >= 100 && !q.some(x => x.id === 'revisi' || x.id === 'ditolak')) q.push({ k: 'sis', id: 'naskahSiap' });
  if (s.en <= 3) { s.sakit++; q.unshift({ k: 'sis', id: 'sakit' }); }
  if (s.u < -1) q.push({ k: 'sis', id: 'dompet' });
  if (diS3(s)) {
    if (s.s3.dis >= 100 && s.s3.sem >= 4) q.push({ k: 'sis', id: 'sidangS3' });
    else { const c = s.pk % 2 === 0 ? ambilKejadian(s) : ambilChat(s); if (c && q.length < 2) q.push(c); }
  } else {
    if (s.pk === 1) {
      if (s.hibahAju && s.hibahAju.sem <= s.sem) { const h = s.hibahAju; s.hibahAju = null; const ok = acak(s) < (h.besar ? .2 : .45) + s.p / 260 + s.karya * .008 + (s.flag.hibahBelajar ? .15 : 0); if (ok) { s.hibah = 'jalan'; s.hibahSisa = 2; beri(s, 'hibah'); } q.push({ k: 'sis', id: 'hibahHasil', d: { ok, besar: h.besar } }); }
      else if (!s.tetap && s.sem % 2 === 0) q.push({ k: 'sis', id: 'tetap' });
      else if (s.lv >= 1 && s.s3.st === 'belum' && s.sem >= 5 && s.sem % 2 === 1 && s.tetap) q.push({ k: 'sis', id: 'tawaranS3' });
      else if (s.sem % 2 === 1 && s.sem > 1 && !s.hibah && s.tetap) q.push({ k: 'sis', id: 'hibahBuka' });
      else if (s.jab.length < 2 && s.s3.st !== 'siap' && s.s3.st !== 'siapLN') { const l = calonJabatan(s); if (l.length) q.push({ k: 'sis', id: 'jabatan', d: { id: ambil(s, l) } }); }
    }
    if (s.pk === 4 && s.s3.st === 'siapLN') { const skor = Math.round((5 + s.s3.bhs / 48 + acak(s) * .7) * 2) / 2; s.s3.coba++; q.push({ k: 'sis', id: 'tesBahasa', d: { ok: skor >= 6.5, skor } }); }
    const slotCerita = s.pk % 2 === 0; if (q.length < 2) { const c = slotCerita ? ambilKejadian(s) : (q.length ? null : ambilChat(s)); if (c) q.push(c); }
  }
  s.kini = q; s.kabar = kabar; s.fase = 'kartu';
  return { kabar, d: { en: s.en - sblm.en, u: s.u - sblm.u, r: s.r - sblm.r, p: s.p - sblm.p }, gaji: g, biaya: b };
}
// dipanggil sesudah semua kartu pekan ini habis
export function lanjut(s) {
  if (s.fase === 'tamat') return s.fase; if (s.kini.length) { s.fase = 'kartu'; return s.fase; }
  if (s.giliran === 0) { s.fase = 'agenda'; return s.fase; }
  if (s.s3.st === 'lulus' && s.s3.baruPulang === undefined) { s.s3.baruPulang = true; return akhirSemester(s); }
  s.pk++; if (s.pk >= pekanDaftar(s).length) return akhirSemester(s);
  s.fase = 'agenda'; return s.fase;
}
function akhirSemester(s) {
  const s3 = diS3(s); if (!s3) { if (s.ajarSem < 2) { terap(s, { p: -2.5 }); } else if (s.ajarSem >= 5) terap(s, { p: 1.5 }); }
  if (s.minEn >= 40) beri(s, 'waras');
  const urut = Object.entries(s.tagSem).sort((a, b) => b[1] - a[1]);
  s.laporan = { sem: s.sem, s3, tag: urut, awal: s.sem0, akhir: potret(s), lelah: s.lelah, minEn: s.minEn, naskah: s.laporanNaskah || null, ajar: s.ajarSem, kata: kataCermin(s, urut), terbit: s.terbit.filter(t => t.sem === s.sem).length };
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
// sesudah cermin: kenaikan jenjang, lalu semester baru
export function sesudahCermin(s) {
  if (!diS3(s)) { const n = syaratNaik(s); s.lvSem++; const m = syaratNaik(s); if (m && m.ok) { s.lv++; s.lvSem = 0; beri(s, ['', 'aa', 'lektor', 'lk', 'gb'][s.lv]); terap(s, { s: 14, p: 2, u: 1.5 }); s.fase = 'naik'; return s.fase; } }
  return semesterBaru(s);
}
export function semesterBaru(s) {
  if (s.lv === 4 && !s.tamatGB) { s.tamatGB = true; s.fase = 'puncak'; return s.fase; }
  s.sem++; s.pk = 0; s.tagSem = {}; s.lelah = 0; s.minEn = 100; s.ajarSem = 0; s.laporanNaskah = null; s.kini = [];
  if (s.sem > D.SEM_AKHIR) { tamat(s, akhirKarier(s)); return s.fase; }
  s.en = jepit(s.en + 13); s.sm = jepit(s.sm + 3); s.a = jepit(s.a - 10);            // jeda antarsemester
  if (s.hibah && --s.hibahSisa <= 0) s.hibah = null;
  if (diS3(s)) s.s3.sem++;
  if (s.s3.st === 'siap') { s.s3.st = 'jalan'; s.s3.sem = 1; s.jab = []; s.a = 0; }
  const q = []; for (const j of s.jab.slice()) { if (--j.sisa <= 0) { s.jab.splice(s.jab.indexOf(j), 1); q.push({ k: 'sis', id: 'jabSelesai', d: { id: j.id } }); } }
  s.sem0 = potret(s); s.kini = q; s.fase = q.length ? 'kartu' : 'agenda'; if (q.length) s.pk = -1; return s.fase;
}
export function akhirKarier(s) {
  if (s.lv < 4) return s.ajar + (s.tag.ajar || 0) * 3 + (s.tag.tolong || 0) * 2 > 130 && s.r > 40 ? 'favorit' : 'lektor';
  if (s.r < 32) return 'kursi'; const tot = Object.values(s.tag).reduce((a, b) => a + b, 0) || 1; if (((s.tag.tolong || 0) + (s.tag.ajar || 0)) / tot >= .3 && s.r >= 40) return 'dirindukan'; if (s.pernahJab.length >= 3) return 'pemimpin';
  if (s.top >= 5 || s.karya >= 46) return 'peneliti'; return 'seimbang';
}
export { cari, cariChat, TOKOH };
