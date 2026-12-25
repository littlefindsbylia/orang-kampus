// ============================================================
//  ORANG KAMPUS — PEKAN: kabar pekan ini, janji, urutan, fokus semester, latar belakang
// ============================================================
// kabar pekan: g = kegiatan yang hasilnya berlipat, b = akibat bila diabaikan (kosong = tidak ada)
const K = (id, t, x, g, b, o = {}) => ({ id, t, x, g, b, ...o });
const anak = s => s.kel.anak >= 5, dua = s => s.kel.anak2 >= 3;
export const SITUASI = [
  K('uts', 'Musim UTS', 'Mahasiswa butuh kisi-kisi yang jelas.', 'ajar', { p: -3 }, { pk: 2, pasti: 1 }),
  K('uas', 'Musim UAS', 'Lembar jawaban menggunung di meja.', 'ajar', { p: -3.500, a: 8 }, { pk: 5, pasti: 1 }),
  K('awalSem', 'Pekan pertama kuliah', 'Kesan pertama menentukan satu semester.', 'ajar', { p: -2.500 }, { pk: 0 }),
  K('visitasi', 'Berkas diperiksa Jumat', 'Mbak Wening mengirim daftar yang kurang.', 'adm', { p: -3, a: 10 }),
  K('sistem', 'Sistem akhirnya normal', 'Langka. Mengurus berkas hari ini cepat sekali.', 'adm', null),
  K('ide', 'Kepala penuh ide', 'Sejak subuh kalimat berdatangan sendiri.', 'riset', null),
  K('hening', 'Kampus sepi', 'Libur nasional. Tidak ada yang mengetuk pintu.', 'riset', null),
  K('tenggatJurnal', 'Panggilan artikel ditutup', 'Naskah yang maju pekan ini punya peluang.', 'riset', { s: -4 }, { syarat: s => s.naskah && s.naskah.prog > 30 }),
  K('antreBimbing', 'Antrean di depan pintu', 'Tujuh mahasiswa menunggu tanda tangan dan arah.', 'bimbing', { r: -4, p: -1.500 }),
  K('sidangDekat', 'Pendaftaran sidang ditutup', 'Mahasiswa bimbingan mengirim bab terakhir bersamaan.', 'bimbing', { r: -5 }),
  K('undanganDesa', 'Undangan dari desa', 'Warga menyiapkan tikar dan daftar pertanyaan.', 'abdi', { p: -2, s: -2 }),
  K('banjir', 'Kampung sebelah kebanjiran', 'Mahasiswa bergerak dan menunggu ada dosen yang ikut.', 'abdi', { r: -3, p: -2 }),
  K('mitraDatang', 'Mitra butuh jawaban cepat', 'Honor dua kali lipat untuk yang bisa pekan ini.', 'proyek', null),
  K('tagihan', 'Tagihan datang bersamaan', 'Listrik, servis, dan iuran yang terlupa.', 'proyek', { u: -1.400 }),
  K('pegal', 'Badan mulai protes', 'Mata berat, leher kaku.', 'rehat', { e: -8 }, { syarat: s => s.en < 58, bobot: 3 }),
  K('musimFlu', 'Musim flu di kampus', 'Satu lorong bersin bergantian.', 'rehat', { e: -9 }),
  K('hujanSore', 'Hujan sepanjang pekan', 'Bunyi hujan membuat tidur lebih dalam.', 'rehat', null),
  K('kangen', 'Ada yang kangen', 'Pesannya cuma: “Kapan bisa ngobrol?”', 'rumah', { r: -5 }),
  K('ultah', 'Ulang tahun orang terdekat', 'Tanggalnya sudah Anda lingkari merah.', 'rumah', { r: -8, s: -3 }),
  K('liburAnak', '{anak} libur sekolah', '“Hari ini kita ke mana?” Matanya tidak bisa ditawar.', 'rumah', { r: -7, s: -2 }, { syarat: anak, bobot: 2 }),
  K('rapor', 'Hari ambil rapor', 'Bangkunya kecil, tapi {anak} ingin Anda yang duduk di sana.', 'rumah', { r: -8 }, { syarat: anak }),
  K('berebut', 'Kakak dan adik berebut Anda', 'Yang satu menarik tangan kanan, yang lain tangan kiri.', 'rumah', { r: -8, s: -3 }, { syarat: dua, bobot: 3 }),
  K('ibuSepi', 'Ibu sendirian di rumah', 'Televisinya menyala keras supaya ramai.', 'rumah', { r: -7 }, { syarat: s => s.kel.ibu, bobot: 2 }),
  K('mertua', 'Keluarga besar berkumpul', '{pas} berharap Anda datang tidak terlambat.', 'rumah', { r: -6 }, { syarat: s => s.kel.pas }),
  K('seminarKelas', 'Kelas tamu', 'Mahasiswa jurusan lain ikut duduk. Kursinya kurang.', 'ajar', { p: -2 }),
];
export const SITUASI_S3 = [
  K('promotorLuang', 'Promotor punya waktu luang', 'Pekan depan beliau bepergian sebulan.', 'promotor', { d: -1 }), K('mengalir', 'Kalimat mengalir', 'Kopi ketiga, bab dua, dan tidak ada gangguan.', 'dis', null), K('tenggatBab', 'Tenggat bab', 'Panitia menunggu satu bab utuh.', 'dis', { s: -5 }),
  K('rinduRumah', 'Rindu rumah', 'Lagu di toko tadi sama dengan lagu di dapur Anda.', 'rumah', { r: -6, s: -4 }), K('temanSedih', 'Ines butuh teman', 'Ia bilang baik-baik saja dengan nada yang tidak baik-baik saja.', 'teman', { r: -3, s: -3 }), K('sewaNaik', 'Sewa naik', 'Pemilik kamar tersenyum sebelum menyebut angkanya.', 'kerja', { u: -1.500 }),
  K('begadang', 'Tiga malam begadang', 'Anda menyapa rak buku.', 'rehat', { e: -9 }), K('konferensi', 'Batas kirim makalah', 'Konferensi yang selama ini Anda incar.', 'riset', null),
];
export const cariSituasi = id => SITUASI.find(x => x.id === id) || SITUASI_S3.find(x => x.id === id);

// urutan kegiatan yang saling menguatkan atau melelahkan
export const BERAT = ['ajar', 'riset', 'proyek', 'abdi', 'dis', 'kerja'];
export function urutan(l) {
  const o = [], n = l.length, tulis = k => k === 'riset' || k === 'dis';
  for (let i = 1; i < n; i++) {
    if (l[i - 1] === 'rehat' && tulis(l[i])) o.push({ i, j: 'segar', t: 'Istirahat lalu menulis: tulisan lebih tajam', baik: 1 });
    if (l[i - 1] === 'ajar' && l[i] === 'bimbing') o.push({ i, j: 'hangat', t: 'Kelas lalu bimbingan: mahasiswa masih hangat', baik: 1 });
    if (l[i - 1] === 'abdi' && l[i] === 'riset') o.push({ i, j: 'lapangan', t: 'Pengabdian lalu riset: bahan segar dari lapangan', baik: 1 });
    if (l[i - 1] === 'promotor' && l[i] === 'dis') o.push({ i, j: 'terarah', t: 'Promotor lalu menulis: arahnya jelas', baik: 1 });
  }
  if (l[0] === 'adm') o.push({ i: 0, j: 'pagi', t: 'Berkas dikerjakan paling awal: cepat selesai', baik: 1 });
  if (n > 1 && (l[n - 1] === 'rumah' || l[n - 1] === 'teman')) o.push({ i: n - 1, j: 'pulang', t: 'Ditutup bersama orang terdekat', baik: 1 });
  for (let i = 2; i < n; i++) if ([l[i], l[i - 1], l[i - 2]].every(k => BERAT.includes(k))) { o.push({ i, j: 'beruntun', t: 'Tiga kegiatan berat beruntun: bisa tumbang', baik: 0 }); break; }
  return o;
}

// janji yang lahir dari pilihan cerita: 'kejadian:pilihan' -> [kalimat, kegiatan, berapa kali, tenggat (pekan), kepada]
export const JANJI = {
  'fikri1:0': ['Membaca draf Fikri', 'bimbing', 1, 2, 'fikri'], 'fikri2:0': ['Menemani Fikri mulai lagi', 'bimbing', 1, 3, 'fikri'], 'fikri3:0': ['Rabu untuk Fikri', 'bimbing', 2, 4, 'fikri'], 'nilaiMepet:0': ['Tugas perbaikan untuk semua', 'bimbing', 1, 2, '@tegar'],
  'raka1:0': ['Bab pertama bersama Raka', 'riset', 2, 3, 'raka'], 'nabila2:0': ['Riset bersama Nabila', 'riset', 2, 4, 'nabila'], 'kolaborasi:0': ['Naskah bersama Dina', 'riset', 2, 3, 'dina'], 'bukuAjar:0': ['Bab buku untuk penerbit', 'riset', 2, 4, null],
  'pas1:0': ['Membagi urusan rumah', 'rumah', 2, 3, 'pas'], 'pas3:1': ['Rabu malam untuk {pas}', 'rumah', 2, 4, 'pas'], 'anak2:0': ['Main dengan {anak} tanpa laptop', 'rumah', 1, 2, 'anak'], 'ibu1:1': ['Menelepon Ibu', 'rumah', 1, 1, 'ibu'], 'ibu3:0': ['Belajar resep Ibu lagi', 'rumah', 1, 2, 'ibu'],
  'desa:2': ['Datang ke desa', 'abdi', 1, 5, 'mitra'], 'panitia:0': ['Rapat kecil panitia', 'adm', 2, 4, 'harun'], 'moduls:1': ['Menyegarkan bahan ajar', 'ajar', 2, 4, null], 'mhsProtes:0': ['Kelas dengan tenggat baru', 'ajar', 1, 2, '@nabila'],
  's3f:1': ['Surat bergambar tiap pekan', 'rumah', 2, 3, 'anak'], 's3g:0': ['Jam tetap dengan {pas}', 'rumah', 2, 3, 'pas'], 's3p:0': ['Membaca draf Ines', 'teman', 1, 2, 'teman'], 'c10:0': ['Membaca bab empat', 'bimbing', 1, 2, '@tegar'], 'c22:1': ['Menyusun rencana', 'bimbing', 1, 2, '@tegar'], 'c13:0': ['Mendampingi kelompok', 'bimbing', 1, 2, '@nabila'],
  'kd2:0': ['Satu hari hanya untuk {anak}', 'rumah', 1, 2, 'anak'], 'kd3:2': ['Les bergantian, Anda pengajarnya', 'rumah', 2, 4, 'adik'], 'laci2:0': ['Menemani Pak Jaya mencari kunci', 'adm', 1, 3, 'jaya'],
};
// fokus semester: cek(s) dibaca di akhir semester, catatan semester ada di s.cs
export const FOKUS = {
  terbit: { t: 'Terbit satu karya', x: 'Satu naskah harus lahir semester ini.', cek: s => s.cs.terbit >= 1, isi: s => s.cs.terbit },
  pulang: { t: 'Pulang tepat waktu', x: 'Lima kali untuk orang terdekat.', cek: s => (s.cs.keg.rumah || 0) >= 5, isi: s => (s.cs.keg.rumah || 0) / 5 },
  kelas: { t: 'Kelas yang hidup', x: 'Siapkan kelas empat kali.', cek: s => (s.cs.keg.ajar || 0) >= 4, isi: s => (s.cs.keg.ajar || 0) / 4 },
  waras: { t: 'Tetap waras', x: 'Energi tidak pernah di bawah 35.', cek: s => s.minEn >= 35, isi: s => s.minEn >= 35 ? Math.max(0, s.pk) / 6 : 0 },
  tabung: { t: 'Menabung', x: 'Tabungan bertambah Rp5 juta.', cek: s => s.u - s.sem0.u >= 5, isi: s => (s.u - s.sem0.u) / 5 },
  turun: { t: 'Turun ke lapangan', x: 'Tiga kali pengabdian.', cek: s => (s.cs.keg.abdi || 0) >= 3, isi: s => (s.cs.keg.abdi || 0) / 3 },
  dampingi: { t: 'Mendampingi mahasiswa', x: 'Empat kali bimbingan.', cek: s => (s.cs.keg.bimbing || 0) >= 4, isi: s => (s.cs.keg.bimbing || 0) / 4 },
  rapi: { t: 'Meja bersih', x: 'Akhiri semester dengan tumpukan di bawah 25%.', cek: s => s.a < 25, isi: s => s.a < 25 ? 1 : .3 },
  peka: { t: 'Peka keadaan', x: 'Penuhi enam kabar yang datang.', cek: s => s.cs.jawab >= 6, isi: s => s.cs.jawab / 6 },
};
export const LATAR = {
  lulusan: { nama: 'Lulusan terbaik', plus: 'Riset lebih cepat', minus: 'Penolakan terasa lebih berat', ket: 'Nilai Anda sempurna. Sekarang tidak ada lagi yang memberi nilai.' },
  kantor: { nama: 'Mantan pegawai kantor', plus: 'Tabungan lebih, berkas cepat beres', minus: 'Riset lebih lambat', ket: 'Lima tahun mengejar target. Anda masih suka datang jam delapan kurang.' },
  desa: { nama: 'Anak desa', plus: 'Pengabdian kuat, mudah dekat dengan orang', minus: 'Mengirim uang ke kampung', ket: 'Orang pertama di kampung yang mengajar di kampus.' },
  aktivis: { nama: 'Mantan aktivis kampus', plus: 'Bimbingan lebih mengena', minus: 'Berkas tumbuh lebih cepat', ket: 'Dulu Anda yang memegang pengeras suara. Sekarang Anda yang diprotes.', buka: 1 },
  guru: { nama: 'Mantan guru sekolah', plus: 'Kelas lebih hidup', minus: 'Reputasi riset mulai dari bawah', ket: 'Anda bisa menenangkan 40 anak dengan satu tepukan.', buka: 2 },
  penulis: { nama: 'Penulis lepas', plus: 'Mutu naskah lebih tinggi', minus: 'Tabungan tipis', ket: 'Terbiasa ditolak redaksi sejak umur sembilan belas.', buka: 3 },
};
