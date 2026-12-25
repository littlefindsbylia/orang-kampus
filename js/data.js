// ============================================================
//  ORANG KAMPUS — SETELAN & ANGKA
//  Semua angka keseimbangan dan tautan ada di sini.
// ============================================================
export const VERSION = '1.2.0';
export const CONFIG = {
  gaId: 'G-2PKSNW6HZV',                                   // isi dengan ID Google Analytics 4 (G-XXXXXXX)
  alamat: 'https://kampus.littlefindsbylia.my.id/',
  youtube: 'https://www.youtube.com/@kostanggaltua',
  instagram: 'https://www.instagram.com/littlefindsbylia/',
  tiktok: 'https://www.tiktok.com/@littlefindsbyliaa',
  facebook: 'https://www.facebook.com/ceritapakrt',
  toko: 'https://lynk.id/kap29',
};
export const KAMPUS = 'Kampus Wanamerta';
export const PEKAN = [1, 4, 7, 10, 13, 16], PEKAN_S3 = [2, 6, 11, 16];
export const SLOT = 4;
export const SEM_AKHIR = 36;          // 18 tahun mengabdi
export const BENTROK = .5;           // peluang babak bentrok bila babak sebelumnya tidak bentrok (hasilnya sekitar sepertiga)
export const ABAI = 1.2, TULIS = 9.2;  // beratnya akibat kabar yang terlewat, laju menulis
export const BABAK = [['Awal Kuliah', '1–3'], ['Mulai Sibuk', '4–6'], ['Musim UTS', '7–9'], ['Paruh Kedua', '10–12'], ['Kejar Tayang', '13–15'], ['Musim UAS', '16']].map(([nama, pekan]) => ({ nama, pekan }));
export const BABAK_S3 = [['Awal Semester', '1–4'], ['Bab demi Bab', '5–8'], ['Coretan Merah', '9–12'], ['Akhir Semester', '13–16']].map(([nama, pekan]) => ({ nama, pekan }));

export const JENJANG = [
  { nama: 'Tenaga Pengajar', pendek: 'Tenaga Pengajar', gaji: 1 },
  { nama: 'Asisten Ahli', pendek: 'Asisten Ahli', gaji: 1.2, sem: 2, karya: 2, rep: 33 },
  { nama: 'Lektor', pendek: 'Lektor', gaji: 1.55, sem: 4, karya: 10, rep: 44 },
  { nama: 'Lektor Kepala', pendek: 'Lektor Kepala', gaji: 2.1, sem: 5, karya: 22, rep: 56, dukung: 2 },
  { nama: 'Guru Besar', pendek: 'Guru Besar', gaji: 3.4, sem: 6, karya: 46, rep: 76, s3: 1, top: 1, dukung: 4 },
];
export const KERJA = {
  negeri:  { nama: 'Kampus negeri', gaji: 4.6, adm: 11, ket: 'Penghasilan stabil. Banyak kepanitiaan, senioritas terasa.', tanda: 'Disarankan' },
  swasta:  { nama: 'Kampus swasta', gaji: 4.0, adm: 8, ket: 'Gesit dan akrab. Semua orang merangkap, ikut mencari mahasiswa baru.', tanda: 'Menantang' },
  kontrak: { nama: 'Dosen kontrak', gaji: 3.1, adm: 7, ket: 'Mulai dari yang paling tipis. Misi pertama: menjadi dosen tetap.', tanda: 'Paling berat' },
};
export const KELUARGA = {
  lajang: { nama: 'Lajang', ket: 'Waktu longgar, tapi gampang dititipi tugas.', biaya: 2.9, turun: 3.0 },
  pasangan: { nama: 'Menikah', ket: 'Ada teman berbagi, dan dua karier yang harus diatur.', biaya: 3.3, turun: 3.5 },
  anak: { nama: 'Menikah, satu anak', ket: 'Semangat terbesar. Waktu dan uang ketat.', biaya: 4.2, turun: 4.0 },
  anak2: { nama: 'Menikah, dua anak', ket: 'Rumah paling ramai. Semangat berlipat, waktu dan uang paling ketat.', biaya: 5, turun: 5.3 },
  ibu: { nama: 'Merawat orang tua', ket: 'Hangat dan penuh nasihat. Sulit pergi jauh.', biaya: 3.6, turun: 3.6 },
};
export const JURNAL = {
  aman: { nama: 'Jurnal kampus', ket: 'Jawaban cepat, karya +1', minta: 30, karya: 1, lama: [1, 2], rep: 1, ongkos: .2 },
  tengah: { nama: 'Jurnal nasional', ket: 'Biaya Rp1 juta, karya +2', minta: 46, karya: 2, lama: [2, 4], rep: 3, ongkos: 1 },
  tinggi: { nama: 'Jurnal internasional', ket: 'Biaya Rp2,5 juta, lama, karya +4', minta: 64, karya: 4, lama: [3, 6], rep: 6, ongkos: 2.5 },
};
export const JABATAN = {
  kaprodi: { nama: 'Ketua Program Studi', pendek: 'Kaprodi', lv: 2, rep: 44, gaji: 1.2, lama: 5, adm: 6, p: .5 },
  pusat: { nama: 'Kepala Pusat Riset', pendek: 'Pusat Riset', lv: 2, rep: 46, karya: 11, gaji: .9, lama: 5, adm: 4, p: .5 },
  asosiasi: { nama: 'Pengurus Asosiasi', pendek: 'Asosiasi', lv: 2, rep: 50, gaji: .2, lama: 5, adm: 2, p: .9 },
  dekan: { nama: 'Dekan', pendek: 'Dekan', lv: 3, rep: 60, gaji: 2.6, lama: 7, adm: 9, p: .8, pernah: 'kaprodi' },
  komisaris: { nama: 'Komisaris Perusahaan Daerah', pendek: 'Komisaris', lv: 3, rep: 60, gaji: 4.5, lama: 6, adm: 3, p: .2 },
};
// agenda pekanan
export const AGENDA = {
  ajar: { nama: 'Siapkan kelas', ikon: 'papan', ket: 'Kelas hidup, nama baik naik' },
  riset: { nama: 'Riset & menulis', ikon: 'pena', ket: 'Naskah maju' },
  bimbing: { nama: 'Bimbingan', ikon: 'obrol', ket: 'Mahasiswa terbantu' },
  abdi: { nama: 'Pengabdian', ikon: 'tangan', ket: 'Turun ke masyarakat' },
  adm: { nama: 'Administrasi', ikon: 'map', ket: 'Tumpukan berkas turun' },
  proyek: { nama: 'Proyek luar', ikon: 'koper', ket: 'Uang masuk, tenaga keluar' },
  rumah: { nama: 'Orang terdekat', ikon: 'hati', ket: 'Relasi dan semangat' },
  rehat: { nama: 'Istirahat', ikon: 'bulan', ket: 'Energi pulih' },
  bahasa: { nama: 'Latihan bahasa', ikon: 'bahasa', ket: 'Untuk tes S3 luar negeri' },
};
export const AGENDA_S3 = {
  dis: { nama: 'Tulis disertasi', ikon: 'pena', ket: 'Bab demi bab' },
  promotor: { nama: 'Temui promotor', ikon: 'obrol', ket: 'Tulisan berikutnya lebih terarah' },
  riset: { nama: 'Artikel', ikon: 'papan', ket: 'Naskah jurnal maju' },
  kerja: { nama: 'Kerja paruh waktu', ikon: 'koper', ket: 'Tambahan uang' },
  rumah: { nama: 'Kabari rumah', ikon: 'hati', ket: 'Relasi terjaga' },
  teman: { nama: 'Bersama teman', ikon: 'tangan', ket: 'Semangat pulih' },
  rehat: { nama: 'Istirahat', ikon: 'bulan', ket: 'Energi pulih' },
};
export const TAG = {
  tolong: 'menolong orang lain', diri: 'menjaga diri sendiri', rumah: 'mendahulukan orang terdekat', ambisi: 'mengejar target',
  jujur: 'berkata terus terang', tolak: 'berkata tidak', uang: 'mendahulukan penghasilan', ajar: 'memilih mahasiswa', tunda: 'menunda',
};
export const AKHIR = {
  dirindukan: { nama: 'Guru Besar yang Dirindukan', ket: 'Ruang orasi penuh, sampai ke tangga. Yang datang bukan hanya kolega, tapi orang-orang yang dulu pernah Anda tunggu.' },
  peneliti: { nama: 'Guru Besar, Sang Peneliti', ket: 'Karya Anda dibaca di tempat yang belum pernah Anda kunjungi. Di mejanya masih ada berkas bernama “final_fix_banget_3”.' },
  kursi: { nama: 'Guru Besar dan Kursi Kosong', ket: 'Toga itu akhirnya Anda pakai. Di baris depan ada beberapa kursi yang tidak terisi, dan Anda tahu persis untuk siapa.' },
  pemimpin: { nama: 'Guru Besar, Sang Pemimpin', ket: 'Banyak pintu di kampus ini terbuka karena Anda pernah menahannya untuk orang lain.' },
  seimbang: { nama: 'Guru Besar yang Pulang Jam Lima', ket: 'Tidak paling cepat, tidak paling terkenal. Tapi lampu ruangan Anda padam saat lampu rumah menyala.' },
  favorit: { nama: 'Dosen Favorit Sepanjang Masa', ket: 'Gelar guru besar tidak pernah datang. Yang datang ratusan surat. Anda membaca semuanya.' },
  lektor: { nama: 'Purnatugas dengan Tenang', ket: 'Bingkai terakhir di dinding itu masih kosong. Anda menutup pintu ruangan, dan mengembalikan kunci dengan gantungan yang baru.' },
  jalanBaru: { nama: 'Pintu Lain', ket: 'Hidup baru, meja baru. Kadang, saat hujan, Anda masih mendengar suara koridor yang ramai.' },
  rehat: { nama: 'Rehat Panjang', ket: 'Anda memilih berhenti sejenak sebelum hal yang Anda cintai berubah menjadi hal yang Anda takuti. Kampus akan tetap di sana.' },
};
export const LENCANA = {
  mulai: ['Hari Pertama', 'Memulai perjalanan'], terbit1: ['Terbit!', 'Karya pertama terbit'], tolak3: ['Kulit Badak', 'Ditolak tiga kali, tetap mengirim'],
  inter: ['Menembus Batas', 'Terbit di jurnal internasional'], aa: ['Asisten Ahli', 'Naik jenjang pertama'], lektor: ['Lektor', 'Naik ke Lektor'], lk: ['Lektor Kepala', 'Naik ke Lektor Kepala'], gb: ['Guru Besar', 'Sampai di puncak'],
  doktor: ['Doktor', 'Menyelesaikan S3'], rantau: ['Perantau', 'Kuliah S3 di luar negeri'], fikri: ['Tiga Bulan Menunggu', 'Mendampingi Fikri sampai lulus'], kuota: ['Teman Kuota', 'Memberi nama kucing kampus'],
  hibah: ['Dana Turun', 'Memenangkan hibah'], jabat: ['Kursi Baru', 'Memegang jabatan pertama'], tetap: ['Akhirnya Tetap', 'Dari kontrak menjadi dosen tetap'], nikah: ['Halaman Pertama', 'Menikah'],
  surat: ['Dari Laci Paling Bawah', 'Membaca lagi surat hari pertama'], penuh: ['Tidak Ada Kursi Kosong', 'Sembilan orang datang di hari terakhir'],
  waras: ['Tetap Waras', 'Satu semester penuh tanpa kelelahan'], sahabat: ['Rahasia Dibagi', 'Menjadi sangat dekat dengan seseorang'], janji10: ['Orang yang Menepati', 'Sepuluh janji ditepati'], fokus5: ['Mata Tertuju', 'Lima fokus semester tercapai'], panggung: ['Seisi Ruangan Diam', 'Momen Besar yang luar biasa'], ratih: ['Untuk yang Betah', 'Membuka laci terkunci'], saudara: ['Tambah Satu Kursi', 'Anak kedua lahir'], bingkai: ['Bingkai Terisi', 'Foto Anda di dinding depan'],
  kasus7: ['Tujuh Kasus', 'Menyelesaikan tujuh Kasus Hari Ini'],
};
