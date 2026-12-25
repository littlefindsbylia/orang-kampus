// ============================================================
//  ORANG KAMPUS — CERITA
//  Bentuk pilihan: [label, hasil, efek, tag, tambahan]
//  efek: e energi, u uang (juta), r relasi, p reputasi, s semangat, a tumpukan administrasi, n kemajuan naskah, k karya, d disertasi, b bahasa
//  tambahan: sabar (butuh tenaga), set (penanda), antre [id, semester], coba [peluang, hasil gagal, efek gagal], jab (jabatan), khusus
//  Semua tokoh, kampus, dan kejadian adalah rekaan.
// ============================================================
export const TOKOH = {
  raka:   { nama: 'Raka', ket: 'rekan seangkatan', w: { jk: 'l', rambut: 'belah', kulit: 1, baju: '#e8663a', kaca: 0 } },
  laksmi: { nama: 'Bu Laksmi', ket: 'dosen senior', w: { jk: 'p', rambut: 'sanggul', kulit: 0, baju: '#7a4fc4', kaca: 1, uban: 1 } },
  harun:  { nama: 'Pak Harun', ket: 'ketua program studi', w: { jk: 'l', rambut: 'tipis', kulit: 1, baju: '#2f7d6d', kaca: 1, uban: 1, kumis: 1 } },
  wening: { nama: 'Mbak Wening', ket: 'staf tata usaha', w: { jk: 'p', rambut: 'jilbab', kain: '#f0a03c', kulit: 0, baju: '#fff3d6', kaca: 0 } },
  jaya:   { nama: 'Pak Jaya', ket: 'penjaga gedung', w: { jk: 'l', rambut: 'topi', kulit: 2, baju: '#3d6fb5', kaca: 0, kumis: 1 } },
  fikri:  { nama: 'Fikri', ket: 'mahasiswa bimbingan', w: { jk: 'l', rambut: 'acak', kulit: 1, baju: '#ff7a3d', kaca: 0, muda: 1 } },
  nabila: { nama: 'Nabila', ket: 'mahasiswa', w: { jk: 'p', rambut: 'jilbab', kain: '#5bb7c9', kulit: 0, baju: '#f6f1ff', kaca: 1, muda: 1 } },
  tegar:  { nama: 'Tegar', ket: 'mahasiswa', w: { jk: 'l', rambut: 'cepak', kulit: 2, baju: '#ffc62e', kaca: 0, muda: 1 } },
  mira:   { nama: 'Mira', ket: 'mahasiswa', w: { jk: 'p', rambut: 'panjang', kulit: 1, baju: '#e85d8a', kaca: 0, muda: 1 } },
  pas:    { nama: '{pas}', ket: 'pasangan', w: 'pas' },
  anak:   { nama: '{anak}', ket: 'anak', w: { jk: 'l', rambut: 'poni', kulit: 1, baju: '#1fb8a6', muda: 1, anak: 1 } },
  adik:   { nama: '{adik}', ket: 'anak kedua', w: { jk: 'p', rambut: 'kepang', kulit: 0, baju: '#ffc62e', muda: 1, anak: 1 } },
  ibu:    { nama: 'Ibu', ket: 'orang tua', w: { jk: 'p', rambut: 'jilbab', kain: '#c98bb8', kulit: 1, baju: '#fbe6f1', kaca: 1, uban: 1 } },
  promotor: { nama: 'Prof. Hedda', ket: 'promotor', w: { jk: 'p', rambut: 'pendek', kulit: 0, baju: '#33425e', kaca: 1, uban: 1 } },
  teman:  { nama: 'Ines', ket: 'teman seperjuangan S3', w: { jk: 'p', rambut: 'keriting', kulit: 2, baju: '#ffc62e', kaca: 0 } },
  dina:   { nama: 'Dina', ket: 'dosen baru', w: { jk: 'p', rambut: 'pendek', kulit: 1, baju: '#1fb8a6', kaca: 1, muda: 1 } },
  mitra:  { nama: 'Pak Surya', ket: 'mitra usaha', w: { jk: 'l', rambut: 'belah', kulit: 0, baju: '#33425e', kaca: 0 } },
};
const pas = s => !!s.kel.pas, anak = s => s.kel.anak > 0, ibu = s => !!s.kel.ibu, lajang = s => !s.kel.pas;
const di = k => s => s.kerja === k, lv = n => s => s.lv >= n, fl = f => s => !!s.flag[f], tak = f => s => !s.flag[f];
const dan = (...f) => s => f.every(g => g(s));

export const KEJADIAN = [
// ---------- pembuka ----------
{ id: 'awal', t: 'Hari pertama', tmp: 'kelas', npc: 'harun', jadwal: 1, x: 'Pak Harun menyerahkan kunci ruangan yang gantungannya sudah copot. “Kelas jam sepuluh dosennya mendadak dinas. {Pak} {nama} bisa masuk? Materinya bebas dulu.” Sekarang jam 09.40.', p: [
  ['Masuk, mengajar apa adanya', 'Slide tidak ada, spidol kering. Anda bercerita tentang pekerjaan pertama Anda, dan 40 mahasiswa berhenti menatap HP.', { e: -6, p: 4, s: 5 }, 'ajar'],
  ['Minta 30 menit untuk bersiap', 'Kelas mulai terlambat, tapi runtut. Seorang mahasiswa mencatat sampai dua halaman. Namanya Nabila.', { e: -3, p: 2, s: 2 }, 'diri'],
  ['Jujur belum siap, tawarkan pekan depan', 'Pak Harun mengangguk, lalu mencari orang lain. Anda pulang lebih cepat, dengan perasaan agak ganjil.', { e: 2, p: -2, s: -1 }, 'tolak'] ] },
// ---------- mengajar ----------
{ id: 'proyektor', t: 'Layar biru', tmp: 'kelas', npc: 'jaya', x: 'Proyektor mati tepat di slide kedua. Pak Jaya sudah memukul-mukulnya dengan penuh kasih sayang. Enam puluh pasang mata menunggu.', p: [
  ['Mengajar dengan papan tulis', 'Tulisan Anda miring ke kanan atas. Anehnya, kuis pekan depan nilainya paling bagus semester ini.', { e: -5, p: 3, s: 3 }, 'ajar'],
  ['Ubah jadi diskusi kelompok', 'Awalnya sunyi. Lalu dua kelompok berdebat sampai lupa jam selesai.', { e: -2, p: 2, r: 2 }, 'ajar'],
  ['Pulangkan, ganti hari lain', 'Mahasiswa bersorak. Jadwal pengganti ternyata cuma ada hari Sabtu jam tujuh pagi.', { e: 2, p: -2, a: 6 }, 'tunda'] ] },
{ id: 'kelasSunyi', t: 'Ada pertanyaan?', tmp: 'kelas', x: 'Anda bertanya, “Ada yang belum jelas?” Hening. Seekor cicak menjawab duluan. Anda tahu sebagian besar belum paham.', p: [
  ['Minta mereka menulis satu hal yang membingungkan', 'Empat puluh kertas terkumpul. Tiga puluh menulis hal yang sama. Sekarang Anda tahu harus mulai dari mana.', { e: -5, p: 3, s: 4 }, 'ajar'],
  ['Lanjut, materinya masih banyak', 'Silabus selesai tepat waktu. Isi kepala mereka mungkin belum.', { e: -1, p: -1 }, 'tunda'],
  ['Ceritakan kegagalan Anda waktu kuliah', 'Mereka tertawa. Lalu satu tangan terangkat, lalu tiga.', { e: -3, r: 4, s: 3 }, 'jujur'] ] },
{ id: 'nilaiMepet', t: 'Kurang 0,4', tmp: 'ruang', npc: '@tegar', x: 'Nilai {tegar} kurang 0,4 dari batas lulus. Ia bekerja malam di minimarket dan tidak pernah bolos. “Saya tidak minta dinaikkan, {Pak}. Cuma mau tahu salahnya di mana.”', p: [
  ['Beri tugas perbaikan untuk semua yang mepet', 'Sebelas mahasiswa ikut. Koreksian Anda bertambah, tapi tidak ada yang bisa bilang pilih kasih.', { e: -7, p: 4, r: 3, a: 6 }, 'tolong', { sabar: 1 }],
  ['Bedah lembar jawabannya bersama', 'Nilainya tetap. Semester depan ia mengulang dan mendapat A. Lembar lama itu masih ia simpan.', { e: -4, p: 2, r: 3, s: 3 }, 'ajar'],
  ['Nilai adalah nilai', 'Ia mengangguk dan berterima kasih. Punggungnya terlihat capek waktu keluar.', { e: 0, p: 1, r: -3 }, 'tolak'] ] },
{ id: 'tugasKembar', t: 'Dua tugas kembar', tmp: 'ruang', x: 'Dua makalah punya kalimat yang sama, termasuk salah ketik yang sama. Keduanya mahasiswa yang biasanya rajin.', p: [
  ['Panggil berdua, dengarkan dulu', 'Ternyata satu orang meminjamkan contoh, satunya panik semalam sebelum tenggat. Keduanya menulis ulang. Kali ini terasa milik mereka.', { e: -5, p: 2, r: 3, s: 2 }, 'jujur', { sabar: 1 }],
  ['Nol untuk keduanya, sesuai kesepakatan kelas', 'Aturannya jelas sejak awal, dan tidak ada yang protes. Kelas jadi lebih hati-hati, juga lebih kaku.', { e: -1, p: 2, r: -3 }, 'jujur'],
  ['Ubah bentuk tugas semester depan', 'Nilai kali ini tetap dipotong. Tugas barunya berupa cerita dari pengalaman sendiri, dan tidak bisa disalin.', { e: -4, p: 3, a: 4 }, 'ajar'] ] },
{ id: 'kelasPagi', t: 'Jam tujuh nol nol', tmp: 'kelas', npc: '@mira', x: 'Kelas jam tujuh pagi. Dari 45 mahasiswa, baru sembilan yang datang. {mira} duduk paling depan, masih membawa helm.', p: [
  ['Mulai tepat waktu untuk yang hadir', 'Sembilan orang itu mendapat kelas terbaik minggu ini. Pekan depan yang datang tepat waktu ada tiga puluh.', { e: -3, p: 3, s: 2 }, 'ajar'],
  ['Tunggu lima belas menit', 'Kelas penuh jam 07.20. {mira} melihat jam, tidak berkata apa-apa.', { e: 0, p: -1 }, 'tunda'],
  ['Tanya kenapa pada sulit datang', 'Angkot pertama baru lewat jam 06.50. Anda usulkan geser setengah jam, dan disetujui.', { e: -3, r: 4, p: 2, a: 3 }, 'tolong'] ] },
{ id: 'evaluasi', t: 'Kolom komentar', tmp: 'ruang', x: 'Hasil evaluasi mengajar keluar. Empat puluh komentar baik. Satu berbunyi: “Dosennya membosankan.” Tebak mana yang terus teringat.', p: [
  ['Baca ulang yang empat puluh', 'Butuh usaha untuk percaya pada kabar baik. Salah satunya menulis: “Pertama kali saya suka mata kuliah ini.”', { e: 3, s: 7 }, 'diri'],
  ['Cari tahu apa yang membosankan', 'Anda merekam kelas sendiri dan menontonnya. Sakit, tapi pembukaan kelas Anda jadi jauh lebih hidup.', { e: -5, p: 4, s: 1 }, 'ajar'],
  ['Tutup, tidak usah dipikirkan', 'Anda tetap memikirkannya, tepat jam sebelas malam.', { e: -4, s: -4 }, 'tunda'] ] },
{ id: 'kelasTambahan', t: 'Kelas kosong', tmp: 'koridor', npc: 'harun', x: 'Rekan Anda cuti melahirkan. Dua kelasnya belum ada pengganti. Pak Harun bertanya sambil menawarkan gorengan, tanda ini serius.', p: [
  ['Ambil dua-duanya', 'Suara Anda habis di hari Kamis. Rekan Anda mengirim foto bayinya dengan tulisan terima kasih.', { e: -12, u: 1.5, r: 5, p: 3 }, 'tolong', { sabar: 1 }],
  ['Ambil satu, usulkan yang lain dibagi', 'Raka mengambil sisanya. Ternyata berbagi beban cuma perlu ada yang bicara duluan.', { e: -6, u: .8, r: 3, p: 2 }, 'diri'],
  ['Semester ini tidak sanggup', 'Pak Harun menghela napas, lalu mengangguk. Gorengannya tetap boleh diambil.', { e: 1, r: -3, p: -1 }, 'tolak'] ] },
{ id: 'mhsTertidur', orang: ['tegar', 'mhs', 9], t: 'Tidur di baris kedua', tmp: 'kelas', npc: 'tegar', syarat: tak('tegarBantu'), x: 'Tegar tertidur di baris kedua. Dengkurnya halus, tapi seisi kelas sudah mendengar dan menunggu reaksi Anda.', l: 'Tegar tertidur. Anda iri. Sebenarnya Anda juga ingin tidur di meja ini, sekarang, dan kelas menunggu reaksi Anda.', p: [
  ['Biarkan, ajak bicara sesudah kelas', 'Ia jaga malam empat kali seminggu untuk uang kuliah adiknya. Anda mengenalkannya pada pekerjaan paruh waktu di perpustakaan.', { e: -4, r: 5, s: 4 }, 'tolong', { sabar: 1, set: 'tegarBantu', antre: ['tegarBalik', 6] }],
  ['Bangunkan dengan bercanda', 'Kelas tertawa, Tegar ikut tertawa. Matanya masih merah.', { e: -1, r: 1 }, 'ajar'],
  ['Persilakan pulang dan istirahat', 'Ia malu, tapi menurut. Besoknya ia datang sepuluh menit lebih awal.', { e: 0, p: 1 }, 'tolak'] ] },
{ id: 'tegarBalik', orang: ['tegar', 'alumni'], t: 'Seragam baru', tmp: 'koridor', npc: 'tegar', antreSaja: 1, x: 'Seorang pria berkemeja rapi memanggil Anda di koridor. Tegar. Sekarang ia bekerja di perpustakaan daerah. “Dulu {Pak} {nama} tidak membangunkan saya. Itu pertama kalinya saya merasa dimengerti.”', p: [
  ['Ajak ia bicara di kelas Anda', 'Ruangan penuh. Mahasiswa yang tertidur di baris kedua hari itu mendadak duduk tegak.', { e: -2, p: 5, r: 5, s: 9 }, 'ajar'],
  ['Traktir kopi, dengarkan ceritanya', 'Dua jam lewat begitu saja. Anda pulang sambil lupa kenapa tadi pagi merasa lelah.', { e: 6, r: 6, s: 10 }, 'diri'] ] },
{ id: 'moduls', t: 'Bahan ajar lama', tmp: 'malam', x: 'Slide Anda masih memakai contoh dari sepuluh tahun lalu. Ada gambar telepon berkabel di dalamnya, dan Anda sadar tidak ada mahasiswa yang tertawa karena memang tidak tahu.', p: [
  ['Rombak total akhir pekan ini', 'Minggu sore, mata pedas. Senin pagi, tiga mahasiswa memotret slide Anda.', { e: -9, p: 4, s: 3 }, 'ajar', { sabar: 1 }],
  ['Perbaiki satu pertemuan setiap pekan', 'Tidak terasa berat. Di akhir semester semuanya sudah baru.', { e: -4, p: 3, s: 2 }, 'diri'],
  ['Minta mahasiswa membawa contoh terbaru', 'Contoh mereka lebih segar, dan separuhnya Anda belum pernah dengar.', { e: -2, p: 2, r: 3 }, 'ajar'] ] },
// ---------- Fikri: benang utama yang kelak dilanjutkan di mode mahasiswa ----------
{ id: 'fikri1', orang: ['fikri', 'mhs'], t: 'Bimbingan pertama', tmp: 'ruang', npc: 'fikri', jadwal: 1, x: 'Fikri datang membawa tiga ide skripsi, semuanya terlalu besar. “Yang ini saya paling suka, {Pak}. Tapi kata teman-teman, cari yang gampang saja biar cepat lulus.”', p: [
  ['Bantu mengecilkan ide yang ia suka', 'Satu jam mencoret-coret. Idenya mengecil, matanya membesar.', { e: -6, r: 4, s: 4 }, 'tolong', { sabar: 1, set: 'fikriSuka', antre: ['fikri2', 1] }],
  ['Sarankan yang gampang dulu', 'Ia mengangguk cepat, terlalu cepat. Judulnya disetujui hari itu juga.', { e: -2, p: 1 }, 'ajar', { set: 'fikriGampang', antre: ['fikri2', 1] }],
  ['Suruh membaca lima artikel lalu kembali', 'Ia kembali dua pekan kemudian dengan delapan artikel dan satu pertanyaan bagus.', { e: -3, p: 2, r: 1 }, 'ajar', { antre: ['fikri2', 1] }] ] },
{ id: 'fikri2', orang: ['fikri', 'mhs'], t: 'Fikri menghilang', tmp: 'malam', npc: 'fikri', antreSaja: 1, x: 'Sudah tiga bulan Fikri tidak muncul. Chat terakhirnya: “Siap {Pak}, segera saya revisi.” Tenggat masa studinya makin dekat.', l: 'Fikri hilang tiga bulan. Anda sudah susah payah meluangkan waktu, dan ia bahkan tidak berkabar. Tenggat masa studinya makin dekat.', p: [
  ['Chat lebih dulu: “Kabarmu bagaimana?”', 'Centang biru, lama sekali. Lalu: “Maaf {Pak}, saya malu. Belum ada kemajuan.” Percakapan itu berlangsung sampai larut.', { e: -5, r: 5, s: 2 }, 'tolong', { sabar: 1, set: 'fikriJaga', antre: ['fikri3', 1] }],
  ['Titip pesan lewat temannya', '“Oh, Fikri pulang kampung, {Pak}. Ada urusan keluarga.” Hanya itu yang temannya tahu.', { e: -2, r: 1 }, 'tolong', { antre: ['fikri3', 1] }],
  ['Tunggu, ia sudah dewasa', 'Anda benar. Tapi nama itu tetap muncul setiap kali Anda membuka daftar bimbingan.', { e: 0, r: -3, s: -3 }, 'tolak', { set: 'fikriLepas', antre: ['fikri3', 2] }] ] },
{ id: 'fikri3', orang: ['fikri', 'mhs'], t: 'Ketukan di pintu', tmp: 'ruang', npc: 'fikri', antreSaja: 1, x: 'Fikri berdiri di pintu dengan map lusuh. Lebih kurus. “Saya mau lanjut, {Pak}. Masih boleh?” Sisa waktunya satu semester.', p: [
  ['Susun jadwal mingguan bersama', 'Empat belas pekan, satu pertemuan setiap Rabu. Ia tidak pernah terlambat satu kali pun.', { e: -9, r: 6, p: 2, s: 4 }, 'tolong', { sabar: 1, antre: ['fikriLulus', 1] }],
  ['Terima, tapi ia yang mengatur ritmenya', 'Ia tersendat dua kali, lalu menemukan jalannya sendiri. Anda hanya menjaga arah.', { e: -5, r: 4, p: 1 }, 'ajar', { antre: ['fikriLulus', 1] }],
  ['Alihkan ke pembimbing yang lebih longgar', 'Ia mengerti. Bu Laksmi menerimanya. Anda merasa lega dan sedikit kalah.', { e: 2, r: -4, s: -3 }, 'tolak', { antre: ['fikriJauh', 1] }] ] },
{ id: 'fikriLulus', orang: ['fikri', 'mhs'], t: 'Sidang Fikri', tmp: 'sidang', npc: 'fikri', antreSaja: 1, x: 'Pertanyaan terakhir penguji sulit. Fikri terdiam, lalu menoleh sebentar ke arah Anda.', p: [
  ['Diam, dan mengangguk kecil', 'Ia menarik napas dan menjawab dengan kalimatnya sendiri. Penguji menutup map. “Cukup. Bagus.”', { e: -1, p: 4, r: 5, s: 12 }, 'ajar', { set: 'fikriLulus', luluskan: 'fikri', antre: ['fikriSurat', 7] }],
  ['Bantu menjelaskan maksud pertanyaannya', 'Ia tersambung lagi. Ibunya menunggu di luar dengan baju terbaiknya.', { e: -2, p: 2, r: 6, s: 9 }, 'tolong', { set: 'fikriLulus', luluskan: 'fikri', antre: ['fikriSurat', 7] }] ] },
{ id: 'fikriJauh', orang: ['fikri', 'mhs'], t: 'Nama di buku wisuda', tmp: 'wisuda', npc: 'fikri', antreSaja: 1, x: 'Di buku wisuda, nama Fikri ada di halaman 112. Pembimbingnya bukan Anda. Ia melihat Anda dari kejauhan dan tampak ragu untuk mendekat.', p: [
  ['Hampiri dan jabat tangannya', '“{Pak} {nama} tetap yang pertama percaya ide saya.” Anda tidak menyangka ia masih ingat.', { e: 2, r: 5, s: 6 }, 'jujur', { luluskan: 'fikri', antre: ['fikriSurat', 7] }],
  ['Tersenyum dari jauh', 'Ia membalas, lalu hilang di antara toga dan bunga.', { s: -1 }, 'tunda', { luluskan: 'fikri' }] ] },
{ id: 'fikriSurat', orang: ['fikri', 'alumni'], t: 'Paket tanpa nama pengirim', tmp: 'ruang', npc: 'fikri', antreSaja: 1, x: 'Sebuah buku datang lewat pos. Penulisnya: Fikri. Di halaman persembahan ada satu baris: “Untuk yang mau menunggu tiga bulan.”', p: [
  ['Pajang di rak paling depan', 'Setiap mahasiswa yang datang bertanya itu buku apa. Anda tidak pernah bosan menjawabnya.', { p: 3, r: 4, s: 14, e: 5 }, 'ajar'],
  ['Balas dengan surat tulisan tangan', 'Sudah lama tangan Anda tidak menulis sepanjang itu.', { r: 7, s: 12, e: 3 }, 'jujur'] ] },
// ---------- Nabila ----------
{ id: 'nabila1', orang: ['nabila', 'mhs', 6], t: 'Pertanyaan yang tak terjawab', tmp: 'kelas', npc: 'nabila', bobot: 2, x: 'Nabila bertanya sesuatu yang Anda sendiri tidak tahu jawabannya. Kelas mendadak sangat perhatian.', p: [
  ['“Saya tidak tahu. Kita cari bersama.”', 'Pekan depannya Nabila datang membawa jawaban, dan Anda membawa pertanyaan baru.', { p: 3, r: 4, s: 5, e: -2 }, 'jujur', { set: 'nabila', antre: ['nabila2', 2] }],
  ['Jawab sebisanya dengan percaya diri', 'Malamnya Anda sadar jawabannya keliru. Pekan depan Anda meralatnya di depan kelas.', { e: -5, p: 1, s: -2 }, 'jujur'],
  ['“Pertanyaan bagus, jadikan tugas.”', 'Seisi kelas mengerang. Nabila tidak bertanya lagi selama tiga pekan.', { p: -1, r: -3 }, 'tunda'] ] },
{ id: 'nabila2', orang: ['nabila', 'mhs'], t: 'Asisten riset', tmp: 'ruang', npc: 'nabila', antreSaja: 1, x: 'Nabila ingin membantu riset Anda. Ia cepat dan teliti, tetapi sedang memimpin organisasi dan ingin lulus tepat waktu.', p: [
  ['Terima, dengan jam kerja yang jelas', 'Ia mengerjakan bagian data dengan rapi. Namanya masuk daftar penulis, dan ia mengecek tiga kali untuk memastikan itu nyata.', { n: 22, r: 4, u: -.6 }, 'tolong', { set: 'nabilaTim', antre: ['nabila3', 6] }],
  ['Sarankan fokus lulus dulu', 'Ia kecewa sebentar, lalu lulus tepat waktu. “Terima kasih sudah menahan saya, {Pak}.”', { p: 2, r: 4, s: 3 }, 'tolong', { antre: ['nabila3', 7] }] ] },
{ id: 'nabila3', orang: ['nabila', 'alumni'], t: 'Rekan baru', tmp: 'koridor', npc: 'nabila', antreSaja: 1, x: 'Dosen baru diperkenalkan di rapat. Nabila. Ruangannya persis di sebelah ruangan Anda, dan kuncinya juga tanpa gantungan.', p: [
  ['Bagikan semua yang dulu Anda ingin tahu', 'Ia mencatat dua halaman, seperti hari pertama. Riset kalian berikutnya ditulis berdua.', { r: 7, n: 18, s: 9 }, 'tolong'],
  ['Beri gantungan kunci dan ucapan selamat', 'Sederhana. Ia menunjukkannya ke semua orang.', { r: 6, s: 7, u: -.1 }, 'diri'] ] },
// ---------- Raka: teman, pembanding ----------
{ id: 'raka1', t: 'Rekan seangkatan', tmp: 'kafe', npc: 'raka', bobot: 3, x: 'Raka mulai bekerja di hari yang sama dengan Anda. Ia mengajak menulis artikel berdua. “Kita saling dorong. Kalau sendirian, kita cuma saling menunda.”', p: [
  ['Setuju, tulis bersama', 'Kalian membuat grup berisi dua orang. Isinya 80 persen gambar lucu dan 20 persen naskah.', { n: 20, r: 5, e: -3 }, 'tolong', { set: 'rakaDuo', antre: ['raka2', 2] }],
  ['Tulis sendiri dulu, saling baca saja', 'Kalian bertukar draf setiap akhir bulan. Coretannya jujur dan kejam, dan itu berguna.', { n: 10, r: 3 }, 'ambisi', { antre: ['raka2', 2] }],
  ['Belum sekarang', 'Raka mengerti. Dua bulan kemudian artikelnya terbit bersama orang lain.', { e: 2, r: -2 }, 'tunda', { antre: ['raka2', 2] }] ] },
{ id: 'raka2', t: 'Raka lebih dulu', tmp: 'ruang', npc: 'raka', antreSaja: 1, x: 'Grup dosen ramai. Raka naik jabatan lebih dulu. Anda mengetik “Selamat!” dengan tulus, lalu menatap layar agak lama.', l: 'Raka naik jabatan lebih dulu. Semua orang memberi selamat. Anda merasa tertinggal, dan malu karena merasa begitu.', p: [
  ['Datangi dan rayakan bersamanya', 'Di sela tawa ia berbisik, “Aku hampir berhenti semester lalu.” Ternyata ia juga membandingkan diri dengan Anda.', { r: 7, s: 6, u: -.2 }, 'jujur', { set: 'rakaDekat', antre: ['raka3', 5] }],
  ['Jadikan pemicu, ambil semua tugas', 'Agenda Anda penuh sampai hari Minggu. Naskah maju. Tidur mundur.', { n: 24, e: -13, p: 2, s: -4 }, 'ambisi', { antre: ['raka3', 5] }],
  ['Matikan notifikasi grup malam ini', 'Anda memasak mi, menonton film lama, dan tidur jam sembilan. Besok terasa biasa lagi.', { e: 7, s: 3 }, 'diri', { antre: ['raka3', 5] }] ] },
{ id: 'raka3', t: 'Satu kursi, dua nama', tmp: 'rapat', npc: 'raka', antreSaja: 1, x: 'Hanya ada satu tempat untuk memimpin tim riset kampus. Dua nama yang layak: Anda dan Raka. Ia sudah tahu, dan tetap menyisakan kursi di sebelahnya untuk Anda.', p: [
  ['Maju, dan bicarakan terus terang dengannya', '“Kalau kamu yang terpilih, aku ikut timmu. Kalau aku, kamu ikut timku.” Anda terpilih. Ia menepati janjinya.', { p: 7, r: 4, e: -4 }, 'ambisi', { coba: [.55, '“Kalau kamu yang terpilih, aku ikut timmu.” Raka yang terpilih. Anda menepati janji.', { r: 6, p: 2, s: 1 }] }],
  ['Usulkan dipimpin bergantian', 'Pimpinan jarang mendengar usulan begitu. Mereka mencobanya, dan ternyata berjalan.', { p: 4, r: 7, s: 5 }, 'tolong'],
  ['Dukung Raka', 'Pidato dukungan Anda pendek. Raka diam cukup lama sesudahnya.', { r: 9, p: 1, s: 3 }, 'tolong'] ] },
// ---------- riset ----------
{ id: 'dataHilang', t: 'File tidak ditemukan', tmp: 'malam', x: 'Laptop Anda menyala dengan layar kosong. Data riset tiga bulan ada di dalamnya. Cadangannya terakhir dibuat… Anda tidak ingin mengingatnya.', p: [
  ['Bawa ke tukang servis kenalan Pak Jaya', 'Dua hari menunggu seperti di depan ruang operasi. Datanya selamat, 90 persen.', { u: -.9, n: -6, e: -4 }, 'tolong', { coba: [.75, 'Dua hari menunggu. Datanya tidak bisa diselamatkan. Pak Jaya menepuk bahu Anda tanpa bicara.', { u: -.6, n: -30, e: -7, s: -5 }] }],
  ['Ulang dari catatan tangan', 'Lebih lama, tapi kali ini Anda menemukan kesalahan yang dulu terlewat.', { n: -16, e: -9, s: 2 }, 'ambisi', { sabar: 1 }],
  ['Tutup laptop, tidur dulu', 'Pagi harinya laptop menyala normal. Tidak ada yang bisa menjelaskan, termasuk laptopnya.', { e: 6, n: -4 }, 'diri', { coba: [.4, 'Pagi harinya tetap mati. Setidaknya Anda menghadapinya dengan kepala segar.', { e: 5, n: -20, u: -.5 }] }] ] },
{ id: 'penulisPertama', t: 'Siapa nama pertama?', tmp: 'ruang', npc: 'laksmi', bobot: 2, x: 'Anda dan Bu Laksmi menulis bersama. Idenya dari beliau, sebagian besar tulisannya dari Anda. Urutan nama belum dibicarakan, dan draf sudah siap kirim.', p: [
  ['Ajak bicara terbuka soal kontribusi', 'Bu Laksmi tertawa. “Saya menunggu kamu tanya.” Nama Anda di depan, dan ada catatan kontribusi yang jelas.', { n: 14, r: 3, p: 3, s: 4 }, 'jujur', { sabar: 1, set: 'laksmi', antre: ['laksmi2', 15] }],
  ['Tulis nama beliau di depan', 'Beliau mengembalikannya dengan nama ditukar. “Lain kali jangan mengalah sebelum bicara.”', { n: 10, r: 4 }, 'tolong', { set: 'laksmi', antre: ['laksmi2', 15] }],
  ['Tunda, tunggu beliau yang menyebut', 'Dua pekan berlalu canggung, lalu selesai dalam satu kalimat. Tenggatnya hampir lewat.', { n: 2, e: -4, s: -2 }, 'tunda'] ] },
{ id: 'laksmi2', t: 'Rak buku Bu Laksmi', tmp: 'ruang', npc: 'laksmi', antreSaja: 1, x: 'Bu Laksmi purnatugas bulan depan. Beliau menunjuk rak bukunya. “Ambil yang kamu perlu. Yang penting bukan bukunya, tapi coretan di pinggirnya.”', p: [
  ['Ambil satu buku, minta ceritanya', 'Di halaman 40 ada tulisan: “Jangan lupa pulang.” Beliau pura-pura tidak ingat kapan menulisnya.', { r: 6, s: 9, n: 6 }, 'rumah', { set: 'laksmiPurna' }],
  ['Rapikan jadi pojok baca mahasiswa', 'Rak itu sekarang berdiri di koridor. Setiap hari ada saja yang jongkok membaca coretannya.', { e: -5, p: 5, r: 5, s: 6 }, 'tolong', { set: 'laksmiPurna' }] ] },
{ id: 'datanyaLain', t: 'Hasil yang tidak diharapkan', tmp: 'malam', x: 'Hasil olah data berlawanan dengan dugaan Anda. Kalau tiga data dibuang, hasilnya jadi indah. Tidak ada yang akan tahu.', p: [
  ['Laporkan apa adanya', 'Penelaah menulis: “Temuan yang jujur dan menarik.” Justru bagian itu yang paling banyak ditanyakan.', { n: 12, p: 5, s: 6 }, 'jujur'],
  ['Kumpulkan data tambahan', 'Sebulan lagi di lapangan. Polanya tetap sama, dan sekarang Anda yakin.', { n: 18, e: -9, u: -.6 }, 'ambisi', { sabar: 1 }],
  ['Simpan dulu, belum siap memutuskan', 'File itu diberi nama “nanti”. Folder “nanti” Anda sudah berisi sebelas file.', { n: -4, s: -4 }, 'tunda'] ] },
{ id: 'revisiFinal', t: 'final_fix_banget_3', tmp: 'malam', x: 'Ada tujuh berkas bernama “final”. Anda baru saja mengirim yang salah ke pengelola jurnal, lengkap dengan komentar pribadi: “bagian ini jelek sekali.”', p: [
  ['Kirim permintaan maaf dan berkas yang benar', 'Balasannya: “Kami semua pernah. Omong-omong, bagian itu tidak seburuk itu.”', { n: 4, p: 1, s: 4 }, 'jujur'],
  ['Pura-pura tidak sadar', 'Tiga hari kemudian mereka bertanya dengan sangat sopan. Rasa malunya berbunga.', { e: -5, s: -3 }, 'tunda'],
  ['Sekalian rapikan semua folder', 'Dua jam yang tidak ada di agenda, dan yang paling berguna bulan ini.', { e: -4, a: -14, n: 5 }, 'diri'] ] },
{ id: 'responden', t: 'Tiga ratus kuesioner', tmp: 'luar', npc: '@mira', x: 'Butuh 300 responden. Baru terkumpul 41, dan delapan di antaranya mengisi “asdfgh”.', p: [
  ['Turun langsung ke pasar', 'Anda pulang dengan 60 jawaban, dua kilo jeruk, dan cerita yang tidak muat di kuesioner.', { n: 20, e: -10, s: 5 }, 'ambisi', { sabar: 1 }],
  ['Bayar mahasiswa untuk membantu', '{mira} dan timnya selesai dalam sepekan. Mereka belajar mewawancarai orang sungguhan.', { n: 20, u: -1.6, r: 3 }, 'tolong'],
  ['Perkecil ruang lingkup risetnya', 'Seratus responden yang dipilih baik ternyata cukup. Anda menulis alasannya dengan jujur.', { n: 10, e: -2 }, 'diri'] ] },
{ id: 'undanganSeminar', t: 'Undangan seminar', tmp: 'ruang', x: 'Email mengundang Anda sebagai pembicara. Bahasanya sangat memuji, biayanya ditanggung sendiri, dan nama Anda salah ketik.', p: [
  ['Cek dulu penyelenggaranya', 'Alamat kantornya ternyata kebun kelapa. Anda membagikan temuan itu ke grup, dan tiga rekan urung mendaftar.', { p: 2, r: 4 }, 'tolong'],
  ['Abaikan', 'Email yang sama datang lagi, kali ini nama Anda salah dengan cara yang berbeda.', { e: 1 }, 'tolak'],
  ['Cari seminar lain yang jelas', 'Seminar kecil di kota sebelah. Pesertanya 30, pertanyaannya tajam, dan Anda pulang dengan dua ide.', { u: -1.2, n: 14, p: 3, e: -4 }, 'ambisi'] ] },
{ id: 'kolaborasi', t: 'Tawaran kolaborasi', tmp: 'kafe', npc: 'dina', syarat: s => s.pernah.includes('dosenBaru'), x: 'Dina ingin menulis bersama Anda. Idenya segar, tetapi berbeda jauh dari bidang yang selama ini Anda tekuni.', p: [
  ['Coba, belajar bidang baru', 'Dua bulan merasa bodoh lagi. Lama-lama Anda ingat bahwa itulah rasanya belajar.', { n: 16, e: -6, s: 6, r: 3 }, 'ambisi'],
  ['Kenalkan pada orang yang lebih cocok', 'Mereka langsung nyambung. Di ucapan terima kasih artikelnya ada nama Anda.', { r: 5, p: 2 }, 'tolong'],
  ['Tolak dengan jujur, agenda sudah penuh', 'Dina menghargainya. “Terima kasih sudah bilang di awal.”', { e: 2, r: 1 }, 'tolak'] ] },
{ id: 'penelaah', t: 'Menjadi penelaah', tmp: 'malam', syarat: lv(1), x: 'Anda diminta menelaah naskah orang lain. Isinya lemah, tapi terasa ditulis dengan sungguh-sungguh. Persis naskah pertama Anda.', p: [
  ['Tulis masukan rinci dan ramah', 'Tiga halaman. Penulisnya tidak akan tahu siapa Anda, tapi naskah berikutnya akan lebih baik.', { e: -6, p: 4, s: 5 }, 'tolong', { sabar: 1 }],
  ['Tolak singkat dan jelas', 'Dua kalimat, tepat waktu. Cukup, meski Anda tahu bisa lebih.', { e: -1, p: 1 }, 'tolak'],
  ['Kembalikan, bukan bidang saya', 'Pengelola berterima kasih. Menolak dengan cepat juga bentuk hormat.', { e: 1 }, 'jujur'] ] },
{ id: 'viral', t: 'Mendadak ramai', tmp: 'ruang', npc: '@mira', syarat: s => s.karya >= 3, x: '{mira} membuat video tentang riset Anda. Sudah ditonton 200 ribu orang. Judulnya sedikit berlebihan, dan komentar mulai saling serang.', p: [
  ['Buat video penjelasan bersama {mira}', 'Anda gugup dan lupa berkedip. Justru itu yang membuat orang percaya.', { p: 7, e: -5, r: 3 }, 'jujur', { sabar: 1 }],
  ['Minta judulnya diperbaiki', '{mira} memperbaikinya malam itu. Penontonnya turun, pertanyaan yang serius naik.', { p: 4, r: 1 }, 'jujur'],
  ['Nikmati saja', 'Tiga hari terkenal. Hari keempat, orang ramai membahas kucing yang bisa naik eskalator.', { p: 2, s: 3 }, 'diri'] ] },
{ id: 'bukuAjar', t: 'Tawaran menulis buku', tmp: 'kafe', syarat: lv(1), x: 'Penerbit ingin catatan kuliah Anda jadi buku. Tenggatnya empat bulan. Anda memperkirakan cukup dua bulan. Perkiraan Anda selama ini biasanya meleset tiga kali lipat.', p: [
  ['Setuju, minta enam bulan', 'Selesai di bulan keenam lewat empat hari. Hampir rekor pribadi.', { k: 2, e: -8, p: 4, u: 1 }, 'diri'],
  ['Setuju, dua bulan cukup!', 'Bulan kelima. Editor sudah berhenti bertanya dan mulai mendoakan. Bukunya tetap terbit.', { k: 2, e: -15, p: 3, s: -4 }, 'ambisi'],
  ['Ajak dua rekan berbagi bab', 'Tiga gaya menulis dalam satu buku. Pembaca menyebutnya “kaya sudut pandang”.', { k: 1, r: 6, e: -4, p: 2 }, 'tolong'] ] },
// ---------- administrasi & rekan ----------
{ id: 'tandaTangan', t: 'Kurang satu tanda tangan', tmp: 'koridor', npc: 'wening', x: 'Berkas Anda kurang satu tanda tangan. Tenggatnya jam empat sore. Sekarang jam 15.10, dan pejabatnya sedang dinas ke luar kota.', p: [
  ['Tanya Mbak Wening', 'Mbak Wening tersenyum. “Sudah saya mintakan kemarin, {Pak}. Saya hafal polanya.” Beliau layak dapat penghargaan.', { a: -16, r: 3, s: 4 }, 'tolong'],
  ['Kejar ke bandara', 'Tanda tangan dibubuhkan di atas koper. Berkas masuk 15.58. Jantung Anda menyusul jam lima.', { e: -8, a: -18, u: -.2 }, 'ambisi'],
  ['Ikhlaskan, ajukan periode depan', 'Anda pulang sebelum macet. Langit sore ternyata bagus.', { e: 5, p: -1, a: 8 }, 'diri'] ] },
{ id: 'grupMalam', t: 'Grup jam sebelas malam', tmp: 'malam', x: 'Pukul 23.07. “Mohon izin, data ini ditunggu besok jam 7 pagi. Terima kasih atas kerja samanya.” Empat puluh orang sudah membalas “Siap”.', l: 'Pukul 23.07. Grup lagi. Data lagi. Besok pagi lagi. Empat puluh “Siap” berderet seperti menunjuk ke arah Anda.', p: [
  ['Kerjakan sekarang', 'Selesai jam 01.30. Pagi harinya ada pesan baru: tenggat diundur sepekan.', { e: -9, a: -12, p: 1 }, 'ambisi'],
  ['Kerjakan besok subuh', 'Tiga puluh menit dengan kepala segar. Ternyata tidak perlu semalam suntuk.', { e: -3, a: -10 }, 'diri'],
  ['Usulkan jam tenang di rapat berikutnya', 'Ada jeda canggung, lalu tepuk tangan kecil. Sekarang grup sepi setelah jam delapan. Hampir selalu.', { r: 6, p: 3, s: 5, e: -2 }, 'jujur', { sabar: 1 }] ] },
{ id: 'panitia', t: 'Ditunjuk panitia', tmp: 'rapat', npc: 'harun', x: '“Untuk panitia dies natalis, bagaimana kalau {Pak} {nama}?” Semua kepala mengangguk dengan sangat cepat, lega karena bukan mereka.', p: [
  ['Terima, bentuk tim kecil yang jelas', 'Acaranya sederhana dan selesai tepat waktu. Peristiwa langka itu dibicarakan sampai bulan depan.', { e: -8, p: 5, r: 4, a: 8 }, 'tolong'],
  ['Terima, kerjakan sendiri biar cepat', 'Cepat, memang. Anda mengangkat kursi sendirian jam sepuluh malam.', { e: -14, p: 5, r: -2, a: 4 }, 'ambisi'],
  ['Sampaikan sudah memegang dua tugas', 'Hening. Lalu Pak Harun berkata, “Betul juga. Kita gilir.” Daftar gilirannya masih dipakai sampai sekarang.', { e: 1, p: 1, s: 4 }, 'tolak', { sabar: 1 }] ] },
{ id: 'rapatPanjang', t: 'Rapat tentang rapat', tmp: 'rapat', x: 'Rapat sudah tiga jam. Agendanya menentukan jadwal rapat berikutnya. Baterai Anda 4 persen, begitu juga laptopnya.', p: [
  ['Tawarkan rangkuman dan keputusan', 'Lima menit kemudian rapat selesai. Seseorang di belakang hampir menangis haru.', { p: 4, e: -3, r: 3 }, 'jujur'],
  ['Koreksi tugas diam-diam', 'Dua belas lembar selesai. Anda ditanya pendapat, dan menjawab, “Saya setuju.” Entah soal apa.', { a: -10, p: -1 }, 'diri'],
  ['Bertahan, ikuti sampai akhir', 'Keputusannya: akan dirapatkan lagi.', { e: -6, r: 1 }, 'tunda'] ] },
{ id: 'printer', t: 'Printer macet', tmp: 'koridor', npc: 'wening', x: 'Satu-satunya printer fakultas menelan kertas halaman terakhir. Di belakang Anda ada enam mahasiswa dengan jadwal sidang hari ini.', p: [
  ['Bongkar bersama Mbak Wening', 'Tangan hitam tinta, printer hidup lagi. Keenam mahasiswa itu memberi Anda tepuk tangan.', { e: -4, r: 6, s: 4 }, 'tolong'],
  ['Biayai mereka cetak di luar', 'Rp60 ribu untuk enam wajah lega. Pembelian terbaik bulan ini.', { u: -.1, r: 4, s: 4 }, 'tolong'],
  ['Biarkan mereka duluan, berkas saya nanti', 'Antrean Anda mundur ke sore. Tidak apa-apa.', { a: 5, r: 3 }, 'tunda'] ] },
{ id: 'oleholeh', umur: ['mira', 7], t: 'Oleh-oleh sebelum sidang', tmp: 'ruang', npc: '@mira', x: 'Orang tua {mira} datang dari jauh membawa sekardus rambutan. Tulus sekali. Sidang {mira} besok, dan Anda pengujinya.', p: [
  ['Terima kasih, minta disimpan sampai lulus', '“Nanti kita makan bersama kalau sudah selesai.” Bapaknya mengangguk hormat. Rambutannya masih segar dua hari kemudian.', { p: 4, r: 4, s: 4 }, 'jujur', { luluskan: 'mira' }],
  ['Terima, bagikan ke seluruh ruang dosen', 'Semua kebagian, penguji lain juga. {mira} tertawa malu.', { r: 3, p: -1 }, 'tolong', { luluskan: 'mira' }],
  ['Tolak dengan halus', 'Bapaknya terdiam sebentar, lalu paham. Kardus itu ia bagikan ke para satpam.', { p: 3, r: -1 }, 'tolak', { luluskan: 'mira' }] ] },
{ id: 'akreditasi', t: 'Tamu penilai datang', tmp: 'rapat', npc: 'harun', sem: 3, x: 'Tim penilai kampus datang pekan depan. Dokumen yang kurang: 47. Pak Harun menatap papan tulis seperti menatap laut.', p: [
  ['Pimpin tim dokumen', 'Empat malam, sebelas kotak martabak. Saat ketua penilai mengangguk, seluruh ruangan ikut bernapas.', { e: -14, p: 8, r: 4 }, 'tolong', { sabar: 1 }],
  ['Ambil bagian yang Anda kuasai', 'Delapan dokumen, rapi, selesai Rabu. Anda pulang makan malam di rumah.', { e: -6, p: 4, r: 1 }, 'diri'],
  ['Bantu sebisanya dari rumah', 'Kontribusi Anda berupa tiga berkas dan banyak emoji semangat.', { e: -1, p: -2, r: -2 }, 'tunda'] ] },
{ id: 'dosenBaru', t: 'Wajah baru', tmp: 'koridor', npc: 'dina', syarat: lv(1), sem: 3, bobot: 9, x: 'Dina, dosen baru, berdiri di koridor memegang kunci tanpa gantungan. “Permisi, {Pak}. Kelas jam sepuluh saya disuruh masuk, tapi materinya bebas dulu.”', p: [
  ['Temani sampai pintu kelas', '“Cerita saja tentang dirimu dulu,” kata Anda. Terdengar tawa dari dalam sepuluh menit kemudian.', { r: 6, s: 7, e: -2 }, 'tolong', { set: 'dina' }],
  ['Beri spidol yang masih hidup', 'Di kampus ini, spidol yang masih hidup adalah tanda persahabatan.', { r: 4, s: 4 }, 'tolong', { set: 'dina' }],
  ['Semangati, Anda sedang buru-buru', '“Kamu pasti bisa!” Pintu lift menutup di tengah kalimat.', { r: -1, a: -5 }, 'tunda'] ] },
{ id: 'gosip', t: 'Kabar dari pantry', tmp: 'kafe', x: 'Di pantry, seseorang bercerita bahwa Raka “katanya” akan pindah kampus karena tidak betah. Semua mata menunggu tambahan dari Anda.', p: [
  ['“Nanti saya tanya orangnya langsung.”', 'Obrolan beralih ke harga cabai. Raka ternyata cuma pindah ruangan.', { r: 5, p: 2 }, 'jujur'],
  ['Dengarkan saja sambil mengaduk kopi', 'Kopi Anda sudah dingin sejak sepuluh menit lalu.', { e: 1, r: -1 }, 'tunda'],
  ['Bela Raka terang-terangan', 'Pantry hening. Kabar itu berhenti, dan Raka mendengar siapa yang menghentikannya.', { r: 6, e: -2 }, 'tolong', { set: 'rakaDekat' }] ] },
{ id: 'salahSebut', t: 'Salah ruangan', tmp: 'kelas', x: 'Anda mengajar dengan bersemangat selama lima belas menit. Lalu seorang mahasiswa mengangkat tangan. “Maaf, {Pak}… ini kelas akuntansi.”', p: [
  ['“Kalian beruntung, ini gratis.”', 'Tepuk tangan. Tiga mahasiswa akuntansi mengambil mata kuliah Anda semester depan.', { p: 3, s: 6, e: -1 }, 'jujur'],
  ['Mundur pelan-pelan sambil tersenyum', 'Kelas Anda yang asli menunggu di ruang sebelah, dan mendengar semuanya.', { s: 2, r: 2 }, 'diri'] ] },
{ id: 'kucing', t: 'Penghuni ruang dosen', tmp: 'ruang', npc: 'jaya', x: 'Seekor kucing kampus tidur di atas tumpukan ujian yang harus dikoreksi. Pak Jaya berbisik, “Jangan dibangunkan, {Pak}. Dia habis jaga malam.”', p: [
  ['Koreksi yang tidak ditiduri dulu', 'Kerja selesai separuh, hati penuh seluruhnya.', { e: 4, s: 6, a: 4 }, 'diri'],
  ['Pindahkan dengan sangat hati-hati', 'Ia membuka satu mata, menilai Anda, lalu tidur lagi di laptop.', { a: -6, s: 3 }, 'ambisi'],
  ['Beri nama', 'Namanya sekarang Kuota. Karena selalu dicari dan selalu habis.', { s: 8, r: 2 }, 'diri', { set: 'kuota' }] ] },
{ id: 'mhsProtes', t: 'Surat dari kelas', tmp: 'ruang', npc: '@nabila', syarat: s => s.sem >= 3, x: 'Perwakilan kelas menyampaikan surat yang sopan: tugas Anda terlalu banyak. Lampirannya tabel tugas dari semua mata kuliah. Rapi sekali.', p: [
  ['Duduk bersama, atur ulang tenggat', 'Dua tugas digabung. Mutunya naik, keluhannya hilang.', { p: 4, r: 5, e: -3 }, 'jujur', { sabar: 1 }],
  ['Jelaskan alasan setiap tugas', 'Sebagian mengerti, sebagian mengangguk supaya cepat selesai.', { p: 1, r: 0, e: -3 }, 'ajar'],
  ['Dulu saya juga begitu', 'Kalimat itu keluar begitu saja. Anda ingat betul siapa yang dulu mengatakannya kepada Anda, dan bagaimana rasanya.', { r: -5, s: -3 }, 'tunda'] ] },
{ id: 'juaraLomba', t: 'Lomba tingkat nasional', tmp: 'luar', npc: '@tegar', x: 'Tim mahasiswa lolos final lomba nasional. Mereka butuh pendamping tiga hari di luar kota, tepat di pekan tenggat naskah Anda.', p: [
  ['Dampingi mereka', 'Juara tiga. Di kereta pulang mereka tertidur saling bersandar, dan Anda memotretnya.', { e: -7, p: 7, r: 7, s: 8, n: -8 }, 'tolong'],
  ['Latih daring setiap malam', 'Juara harapan. Mereka tetap mengirim foto dengan bangku kosong untuk Anda.', { e: -6, p: 4, r: 4 }, 'ajar'],
  ['Cari pendamping lain, selesaikan naskah', 'Naskah selesai. Raka yang ada di foto kemenangan mereka.', { n: 18, r: -2 }, 'ambisi'] ] },
{ id: 'desa', t: 'Desa di ujung jalan', tmp: 'luar', npc: 'mitra', x: 'Kelompok ibu-ibu perajin minta diajari menghitung harga jual. Perjalanannya empat jam. Honornya kopi, keripik, dan rasa berguna.', p: [
  ['Datang akhir pekan ini', 'Ternyata selama ini mereka menjual rugi. Bu Kepala menggenggam tangan Anda lama sekali.', { e: -8, p: 5, s: 10 }, 'tolong', { set: 'desa', antre: ['desa2', 5] }],
  ['Buat panduan sederhana bergambar', 'Panduannya difotokopi sampai ke desa sebelah. Kabarnya ada yang melaminating.', { e: -5, p: 4, s: 5 }, 'tolong', { antre: ['desa2', 5] }],
  ['Jadwalkan semester depan', 'Semester depan juga penuh. Anda menulisnya di kalender dengan pensil.', { s: -2 }, 'tunda'] ] },
{ id: 'desa2', t: 'Kiriman keripik', tmp: 'ruang', antreSaja: 1, x: 'Sebuah kardus datang. Keripik dengan kemasan baru, lengkap dengan harga yang benar. Ada catatan: “Untung bulan ini kami pakai untuk bayar sekolah anak-anak.”', p: [
  ['Jadikan contoh di kelas', 'Belum pernah pelajaran menghitung harga pokok seenak ini.', { p: 5, s: 10, r: 3 }, 'ajar'],
  ['Tulis pengalamannya jadi artikel', 'Naskah yang paling mudah Anda tulis, karena Anda ingat wajah setiap orangnya.', { n: 30, s: 7 }, 'ambisi'] ] },
{ id: 'podium', t: 'Diminta sambutan', tmp: 'wisuda', x: 'Pembawa acara tiba-tiba menyebut nama Anda untuk memberi sambutan. Anda belum menyiapkan apa pun. Mikrofonnya berdenging menyambut.', p: [
  ['Cerita singkat tentang seorang mahasiswa', 'Dua menit. Beberapa orang tua mengusap mata, termasuk satu dosen yang katanya kelilipan.', { p: 5, s: 5 }, 'jujur'],
  ['“Sebentar saja”, lalu dua puluh menit', 'Anda menjadi orang yang dulu Anda keluhkan.', { p: -2, s: -1 }, 'tunda'],
  ['Persilakan mahasiswa yang bicara', 'Mahasiswa itu gemetar, lalu bersinar. Tepuk tangannya paling panjang.', { p: 3, r: 5, s: 5 }, 'tolong'] ] },
// ---------- uang ----------
{ id: 'proyekBesar', t: 'Tawaran proyek', tmp: 'kafe', npc: 'mitra', bobot: 2, x: 'Pak Surya menawari proyek pendampingan usaha. Nilainya setara empat bulan gaji. “Kesempatan begini tidak datang dua kali, {Pak}.” Waktunya bentrok dengan jadwal mengajar.', p: [
  ['Ambil, geser jadwal kelas', 'Rekening lega. Mahasiswa Anda mulai hafal kalimat “kita ganti hari Sabtu”.', { u: 14, e: -11, p: -3, r: -2 }, 'uang'],
  ['Ambil sebagian, sesuai waktu luang', 'Honornya sepertiga, tidurnya utuh. Pak Surya ternyata tetap menghubungi lagi tahun depan.', { u: 5, e: -5 }, 'diri', { set: 'mitra' }],
  ['Libatkan mahasiswa sebagai tim', 'Empat mahasiswa mendapat pengalaman dan uang saku. Anda mendapat setengahnya, dan bahan ajar setahun.', { u: 6, e: -6, p: 4, r: 4 }, 'tolong', { set: 'mitra' }] ] },
{ id: 'motorMogok', t: 'Kendaraan mogok', tmp: 'luar', npc: 'jaya', x: 'Kendaraan Anda mogok di gerbang kampus, lima belas menit sebelum kelas. Bengkel menyebut angka yang membuat Anda ingin duduk.', p: [
  ['Perbaiki sekarang', 'Dompet menipis, mesin halus seperti baru. Untuk sementara.', { u: -2.4, s: 1 }, 'diri'],
  ['Naik angkot sampai akhir bulan', 'Di angkot Anda bertemu empat mahasiswa. Bimbingan terbaik terjadi di antara dua lampu merah.', { e: -5, r: 5, u: -.2 }, 'tolong'],
  ['Pinjam motor Pak Jaya', 'Joknya bolong, remnya jujur. Anda mengembalikannya dengan bensin penuh.', { r: 4, u: -.3 }, 'tolong'] ] },
{ id: 'pinjaman', t: 'Teman lama', tmp: 'malam', x: 'Teman lama mengirim pesan panjang. Butuh pinjaman, “cuma sebentar”. Anda ingat, dulu ia yang menemani Anda waktu paling susah.', p: [
  ['Pinjamkan sebagian yang Anda rela', 'Anda menganggapnya selesai. Tujuh bulan kemudian uang itu kembali, bersama sekotak bolu.', { u: -1.5, r: 5, s: 3 }, 'tolong'],
  ['Bantu dengan cara lain', 'Anda membantunya menyusun lamaran kerja. Ia diterima bulan berikutnya.', { e: -4, r: 5, s: 4 }, 'tolong', { sabar: 1 }],
  ['Katakan sedang tidak bisa', 'Ia berkata tidak apa-apa. Anda memikirkannya beberapa hari.', { s: -3, r: -2 }, 'tolak'] ] },
{ id: 'rumahImpian', t: 'Brosur perumahan', tmp: 'rumah', syarat: s => s.sem >= 6 && s.u > 12, x: 'Ada rumah kecil dekat kampus. Uang mukanya cukup dengan tabungan sekarang. Cicilannya akan menemani Anda sangat lama.', p: [
  ['Ambil, mulai mencicil', 'Dinding pertama yang Anda cat sendiri miring. Anda memandanginya lama-lama dengan bangga.', { u: -11, r: 7, s: 9 }, 'rumah', { set: 'rumah' }],
  ['Tunggu, sisihkan dulu', 'Brosurnya ditempel di kulkas. Setiap bulan angkanya sedikit lebih dekat.', { u: 1, s: 1 }, 'diri'] ] },
{ id: 'danaKelas', t: 'Kelas kewirausahaan', tmp: 'kelas', npc: '@mira', x: '{mira} dan timnya ingin membuka usaha minuman, tapi kurang modal Rp800 ribu. “Kalau rugi, kami ganti dari uang saku, {Pak}.”', p: [
  ['Ikut menanam modal', 'Tiga bulan kemudian modal kembali, plus es teh gratis seumur hidup, atau setidaknya sampai mereka lulus.', { u: .3, r: 5, s: 4 }, 'tolong'],
  ['Ajari mereka menawarkan ide ke orang lain', 'Ditolak empat kali, diterima yang kelima. {mira} bercerita sambil melompat.', { e: -4, p: 3, r: 4 }, 'ajar'],
  ['Minta mereka mulai lebih kecil', 'Satu termos, satu meja. Hari ketiga sudah dua termos.', { p: 2, r: 2 }, 'ajar'] ] },
// ---------- diri ----------
{ id: 'badan', t: 'Badan bicara', tmp: 'malam', bobot: 3, syarat: s => s.en < 45, x: 'Leher kaku, mata berat, dan Anda baru sadar belum minum air sejak pagi. Tapi tinggal sedikit lagi. Selalu tinggal sedikit lagi.', p: [
  ['Berhenti sekarang', 'Dunia tidak runtuh. Email-email itu tetap di sana, sama sabarnya.', { e: 16, s: 5 }, 'diri'],
  ['Selesaikan satu lagi saja', 'Satu menjadi empat. Anda tertidur di atas papan ketik dan mengirim “ggggggg” ke Pak Harun.', { a: -14, e: -8 }, 'ambisi'],
  ['Telepon seseorang', '“Kamu kedengaran capek.” Cuma satu kalimat, tapi itu yang Anda butuhkan.', { e: 7, r: 6, s: 6 }, 'jujur'] ] },
{ id: 'hobi', t: 'Gitar di pojok kamar', tmp: 'rumah', x: 'Gitar Anda berdebu. Senarnya tinggal lima. Dulu Anda memainkannya setiap malam.', p: [
  ['Beli senar baru', 'Jari-jari Anda lupa, lalu ingat. Tetangga mengetuk dinding, ternyata minta lagu lagi.', { u: -.1, e: 6, s: 10 }, 'diri'],
  ['Bawa ke acara kampus', 'Pentas dosen, suara Anda pecah di nada tinggi. Mahasiswa ikut bernyanyi sampai selesai.', { p: 3, r: 6, s: 7, e: -2 }, 'diri'],
  ['Nanti kalau sudah longgar', 'Anda mengelapnya, lalu mengembalikannya ke pojok.', { s: -3 }, 'tunda'] ] },
{ id: 'reuni', t: 'Undangan reuni', tmp: 'kafe', x: 'Reuni sekolah. Sebagian teman sudah punya usaha, sebagian punya jabatan. Pasti ada yang bertanya, “Masih mengajar?”', p: [
  ['Datang dan jawab dengan bangga', '“Masih.” Lalu seorang teman bertanya, “Anakku mau kuliah, boleh tanya-tanya?” Antreannya jadi panjang.', { r: 6, s: 7, e: -3 }, 'jujur'],
  ['Datang sebentar, pulang duluan', 'Makanannya enak. Anda membandingkan diri sepanjang jalan pulang.', { e: -3, s: -3, r: 2 }, 'tunda'],
  ['Istirahat di rumah', 'Hujan turun jam tujuh. Keputusan yang nyaman.', { e: 8 }, 'diri'] ] },
{ id: 'jalanBaru', t: 'Pintu lain', tmp: 'kafe', npc: 'mitra', bobot: 3, syarat: s => s.sem >= 9 && s.lv >= 1 && s.sm < 82, x: 'Pak Surya menawarkan jabatan tetap di perusahaannya. Gajinya tiga kali lipat. “Anda boleh berpikir seminggu.” Malam itu Anda berjalan mengelilingi kampus yang sudah sepi.', p: [
  ['Tetap di kampus', 'Lampu satu ruang kelas masih menyala. Tiga mahasiswa belajar bersama di sana. Anda pulang dengan langkah ringan.', { s: 14, r: 3 }, 'ajar'],
  ['Terima, mulai hidup baru', 'Anda menulis surat pengunduran diri, dan butuh empat kali mencoba untuk menulis kalimat pertamanya.', { u: 30 }, 'uang', { khusus: 'jalanBaru' }],
  ['Tawarkan jadi penasihat paruh waktu', 'Dua hari sebulan. Pak Surya setuju, ternyata yang ia cari memang cara berpikir Anda.', { u: 7, e: -5, p: 2, s: 5 }, 'diri', { set: 'mitra' }] ] },
{ id: 'piagam', t: 'Penghargaan kecil', tmp: 'wisuda', npc: 'harun', syarat: s => s.p > 50, x: 'Nama Anda disebut sebagai dosen teladan. Piagamnya salah menulis gelar. Anda merasa ada orang lain yang lebih pantas.', p: [
  ['Terima, dan percaya bahwa itu layak', 'Butuh latihan untuk menerima pujian tanpa kata “tapi”. Hari ini Anda berhasil.', { p: 5, s: 9 }, 'diri'],
  ['Sebut nama-nama yang membantu', 'Mbak Wening dan Pak Jaya ikut berdiri. Tepuk tangannya dua kali lebih lama.', { p: 5, r: 8, s: 6 }, 'tolong'] ] },
{ id: 'hujan', t: 'Hujan di koridor', tmp: 'koridor', npc: '@mira', x: 'Hujan deras, semua orang terjebak di koridor. {mira} dan beberapa mahasiswa duduk di lantai. Tidak ada yang bisa pulang.', p: [
  ['Ikut duduk di lantai', 'Obrolan tentang cita-cita, mi instan, dan rasa takut. Hujan berhenti dan tidak ada yang langsung berdiri.', { r: 7, s: 7, e: 2 }, 'ajar'],
  ['Kembali ke ruangan, lanjut kerja', 'Bunyi hujan, layar, dan tiga paragraf yang mengalir begitu saja.', { n: 16, e: -2 }, 'ambisi'],
  ['Terobos hujan', 'Basah kuyup, tapi sampai rumah sebelum gelap.', { e: -3, r: 2 }, 'rumah'] ] },
{ id: 'mhsMenangis', t: 'Pintu setengah terbuka', tmp: 'ruang', npc: '@mira', x: '{mira} datang untuk bertanya soal tugas, lalu tiba-tiba menangis. Ia minta maaf berkali-kali sambil mencari tisu.', p: [
  ['Tutup laptop, dengarkan', 'Anda tidak memberi nasihat, hanya tisu dan waktu. Sebelum pulang Anda memberinya kontak layanan konseling kampus.', { e: -6, r: 7, s: 5 }, 'tolong', { sabar: 1 }],
  ['Tanya siapa yang bisa menemaninya', 'Dua temannya datang sepuluh menit kemudian. {mira} tidak pulang sendirian hari itu.', { e: -3, r: 5, s: 3 }, 'tolong'],
  ['Beri ruang, tawarkan bicara besok', 'Ia mengangguk. Besoknya ia benar-benar datang, lebih tenang.', { e: -1, r: 2 }, 'tunda'] ] },
// ---------- keluarga: lajang ----------
{ id: 'lajang1', t: 'Karena kamu masih sendiri', tmp: 'rapat', npc: 'harun', syarat: lajang, x: '“Untuk tugas luar kota akhir pekan ini, {Pak} {nama} saja, ya? Kan belum ada yang menunggu di rumah.” Semua tertawa ramah.', p: [
  ['Terima kali ini', 'Kotanya indah. Kamar hotelnya sunyi. Anda memotret sarapan dan tidak tahu mau mengirim ke siapa.', { u: 1, e: -7, p: 3, s: -2 }, 'tolong'],
  ['“Ada, Pak. Saya sendiri yang menunggu.”', 'Tawa kedua terdengar berbeda. Tugas itu akhirnya digilir.', { s: 7, r: 1 }, 'tolak', { sabar: 1 }],
  ['Terima, sekalian berlibur', 'Rapat selesai Jumat, Sabtu milik Anda. Anda tersesat dengan bahagia.', { e: 3, u: -.8, s: 6, p: 2 }, 'diri'] ] },
{ id: 'lajang2', t: 'Seseorang di perpustakaan', tmp: 'kafe', npc: 'pas', syarat: s => lajang(s) && s.sem >= 3, bobot: 3, x: 'Anda dan seseorang meraih buku yang sama. Namanya {pas}. Obrolannya mengalir sampai petugas mematikan lampu.', p: [
  ['Ajak minum kopi', 'Kopi pertama berlangsung empat jam. Naskah Anda bisa menunggu.', { s: 12, r: 8, e: 2 }, 'rumah', { set: 'kenal', antre: ['lajang3', 2] }],
  ['Relakan bukunya, lupa minta kontak', 'Di halaman terakhir buku yang Anda pinjam pekan depannya, ada nomor dan gambar senyum.', { s: 8, r: 5 }, 'tunda', { set: 'kenal', antre: ['lajang3', 3] }],
  ['Tersenyum, kembali ke naskah', 'Paragraf Anda selesai. Beberapa hal memang tidak berjodoh dengan tenggat.', { n: 14, s: -2 }, 'ambisi'] ] },
{ id: 'lajang3', t: 'Pertanyaan di bangku taman', tmp: 'luar', npc: 'pas', antreSaja: 1, x: '{pas} menggenggam tangan Anda. “Kerjaanmu tidak akan pernah selesai, dan aku tidak minta kamu berhenti. Aku cuma mau tahu, aku ada di mana dalam rencanamu?”', p: [
  ['“Di halaman pertama.” Ajak menikah', 'Pesta kecil, hujan sebentar, Pak Jaya menjadi juru parkir sukarela. Hari terbaik.', { s: 16, r: 18, u: -5 }, 'rumah', { khusus: 'nikah' }],
  ['Minta waktu untuk menata diri', 'Ia mengangguk pelan. Kalian tetap berjalan bersama, dengan langkah yang lebih hati-hati.', { s: 1, r: 1 }, 'jujur', { antre: ['lajang3', 4] }],
  ['Jujur, belum siap berbagi hidup', 'Kalian berpisah baik-baik. Buku itu tetap di rak Anda.', { s: -7, r: -5 }, 'jujur'] ] },
{ id: 'lajang4', t: 'Makan malam sendiri', tmp: 'malam', syarat: lajang, x: 'Nasi bungkus untuk satu orang, untuk ketiga kalinya pekan ini. Rumah sangat rapi dan sangat sunyi.', p: [
  ['Undang rekan-rekan makan bersama', 'Raka membawa sambal, Mbak Wening membawa kerupuk. Piring kotor belum pernah semenyenangkan ini.', { r: 9, s: 7, e: -3, u: -.3 }, 'jujur'],
  ['Ikut kelas masak', 'Sayur asem Anda terlalu asam. Teman sekelas Anda bilang namanya memang begitu.', { s: 6, r: 5, u: -.4 }, 'diri'],
  ['Kerja lagi, mumpung sepi', 'Sunyi memang membantu. Sampai Anda menyadari sudah tiga hari tidak bicara dengan siapa pun di luar kampus.', { n: 16, s: -5 }, 'ambisi'] ] },
// ---------- keluarga: pasangan ----------
{ id: 'pas1', t: 'Dua karier', tmp: 'rumah', npc: 'pas', syarat: pas, bobot: 2, x: '{pas} mendapat tawaran naik posisi. Jam kerjanya bertambah. “Kalau aku ambil, urusan rumah lebih banyak di kamu. Bagaimana menurutmu?”', p: [
  ['Dukung, atur ulang pembagian tugas', 'Anda belajar memasak empat menu dan membakar dua. {pas} pulang dengan mata berbinar.', { r: 10, u: 3, e: -6, s: 4 }, 'rumah'],
  ['Minta menunggu satu semester', 'Ia setuju. Tawarannya ternyata tidak menunggu. Ia bilang tidak apa-apa, dan itu yang membuat Anda memikirkannya.', { r: -8, s: -4, e: 2 }, 'tunda'],
  ['Hitung bersama untung ruginya', 'Selembar kertas, dua kolom, dua gelas teh. Keputusannya jadi milik berdua.', { r: 7, u: 2, e: -3 }, 'jujur', { sabar: 1 }] ] },
{ id: 'pas2', t: 'Tanggal yang terlupa', tmp: 'malam', npc: 'pas', syarat: pas, x: 'Pukul 21.40 Anda baru ingat: hari ini ulang tahun pernikahan. Anda masih di kampus. Lampu rumah pasti sudah menyala sejak sore.', p: [
  ['Pulang sekarang, akui lupa', '“Aku tahu kamu lupa,” katanya sambil tertawa kecil. “Aku juga baru ingat jam delapan.” Kalian makan malam mi rebus.', { r: 8, s: 6, e: 2 }, 'jujur'],
  ['Mampir beli bunga, bilang sudah direncanakan', 'Bunga pom bensin punya bau khas. {pas} memeluk Anda sambil menahan tawa.', { r: 3, u: -.1 }, 'tunda'],
  ['Selesaikan pekerjaan, ganti akhir pekan', 'Akhir pekan ada rapat mendadak. Tanggalnya sudah lewat jauh.', { r: -10, n: 12, s: -4 }, 'ambisi'] ] },
{ id: 'pas3', t: 'Kencan di ruang tunggu', tmp: 'luar', npc: 'pas', syarat: s => pas(s) && s.r < 55, bobot: 3, x: '“Kapan terakhir kita mengobrol tanpa membahas jadwal?” tanya {pas}. Anda berpikir terlalu lama, dan itu sudah menjawab.', l: '“Kapan terakhir kita mengobrol tanpa membahas jadwal?” Di telinga Anda yang lelah, itu terdengar seperti tagihan.', p: [
  ['Matikan HP, jalan-jalan berdua', 'Kalian tersesat, makan bakso, dan pulang kemalaman. HP Anda berisi 63 pesan dan tidak satu pun genting.', { r: 13, e: 5, s: 8 }, 'rumah'],
  ['Jadwalkan malam tetap setiap pekan', 'Rabu malam sekarang keramat. Pak Harun sudah hafal dan tidak pernah lagi menelepon hari Rabu.', { r: 10, s: 5 }, 'rumah', { sabar: 1 }],
  ['Jelaskan betapa sibuknya Anda', 'Penjelasannya masuk akal semua. {pas} mengangguk dan menutup pintu dengan pelan.', { r: -7, s: -5 }, 'tunda'] ] },
{ id: 'pas4', t: 'Kabar dari {pas}', tmp: 'rumah', npc: 'pas', syarat: s => pas(s) && !anak(s) && s.sem >= 5, bobot: 3, x: '{pas} duduk di tepi tempat tidur. “Menurutmu, kita sudah siap punya anak?” Di meja Anda ada tiga tenggat. Di matanya ada harapan.', p: [
  ['“Tidak ada yang benar-benar siap. Ayo.”', 'Tahun berikutnya rumah Anda berisi satu orang kecil yang tidak peduli pada tenggat. Namanya {anak}.', { r: 14, s: 16, e: -8, u: -4 }, 'rumah', { khusus: 'anak' }],
  ['Tunggu sampai lebih mapan', 'Kalian menulis daftar syarat “mapan”. Daftarnya makin panjang setiap tahun, dan kalian menertawakannya bersama.', { r: 2, u: 1 }, 'tunda', { antre: ['pas4', 4] }],
  ['Berdua saja sudah cukup', 'Ia terdiam, lalu bersandar. “Iya. Kita juga keluarga.”', { r: 8, s: 6 }, 'jujur'] ] },
{ id: 'pas5', t: 'Bekal makan siang', tmp: 'ruang', npc: 'pas', syarat: pas, x: 'Di tas Anda ada bekal dengan catatan kecil: “Dimakan, bukan difoto.” Jam sudah menunjukkan pukul tiga sore.', p: [
  ['Makan sekarang, balas catatannya', 'Balasan Anda: “Sudah. Enak. Pulang cepat.” Dan Anda menepatinya.', { e: 6, r: 7, s: 6 }, 'rumah'],
  ['Bagi dengan Raka yang belum makan', 'Raka minta resepnya, lalu minta diangkat jadi anak.', { e: 3, r: 6, s: 5 }, 'tolong'],
  ['Makan sambil rapat', 'Ada nasi di notulen halaman dua.', { e: 2, a: -8 }, 'ambisi'] ] },
// ---------- keluarga: anak ----------
{ id: 'anak1', t: 'Pentas atau sidang', tmp: 'rumah', npc: 'anak', syarat: s => s.kel.anak >= 4, bobot: 3, x: '{anak} berperan sebagai pohon di pentas sekolah, Jumat jam sembilan. Di jam yang sama ada sidang mahasiswa yang masa studinya hampir habis.', p: [
  ['Datang ke pentas', 'Pohon itu melambaikan dahannya saat melihat Anda. Sidang diundur ke jam satu, dan mahasiswa Anda tetap lulus.', { r: 11, s: 10, p: -2 }, 'rumah'],
  ['Dampingi sidang', 'Ia lulus. Malamnya {anak} memperagakan peran pohonnya khusus untuk Anda, tanpa diminta.', { p: 4, r: -4, s: 1 }, 'ajar'],
  ['Kejar dua-duanya', 'Anda melihat sepuluh menit terakhir pentas dan lima menit terakhir sidang. Hadir di dua tempat, utuh di tak satu pun.', { e: -9, r: 3, p: 1 }, 'ambisi'] ] },
{ id: 'anak2', t: 'Gambar di kertas ujian', tmp: 'rumah', npc: 'anak', syarat: s => s.kel.anak >= 3, x: '{anak} menggambar di atas kertas ujian mahasiswa. Gambarnya keluarga. Anda digambar paling kecil, di pojok, sedang memegang laptop.', p: [
  ['Tutup laptop, ikut menggambar', 'Gambar baru selesai jam delapan. Kali ini Anda di tengah, tanpa laptop, dan entah kenapa bersayap.', { r: 12, s: 10, a: 6 }, 'rumah'],
  ['Pajang di ruang kerja', 'Setiap kali ingin lembur, Anda melihat orang kecil di pojok itu.', { r: 7, s: 6 }, 'rumah'],
  ['Selamatkan kertas ujiannya dulu', 'Nilainya selamat. {anak} sudah tidur waktu Anda selesai.', { a: -10, r: -5, s: -3 }, 'ambisi'] ] },
{ id: 'anak3', t: 'Demam jam dua pagi', tmp: 'malam', npc: 'anak', syarat: anak, x: '{anak} demam. Jam dua pagi. Besok Anda mempresentasikan hasil riset yang sudah disiapkan sebulan.', p: [
  ['Jaga sampai pagi', 'Demamnya turun menjelang subuh. Anda presentasi dengan kancing kemeja yang salah, dan tidak ada yang peduli.', { e: -11, r: 10, p: 1 }, 'rumah'],
  ['Bergantian jaga', 'Dua jam-dua jam, seperti satpam. Kerja sama terbaik tidak selalu terjadi di kantor.', { e: -6, r: 8, p: 2 }, 'rumah'],
  ['Minta presentasi diundur', '“Tentu saja,” jawab panitia dalam satu menit. Anda sempat takut meminta selama tiga jam.', { e: -5, r: 9, s: 4 }, 'jujur'] ] },
{ id: 'anak4', t: 'Cita-cita', tmp: 'rumah', npc: 'anak', syarat: s => s.kel.anak >= 5, bobot: 2, x: '“Aku tidak mau jadi dosen,” kata {anak}. “Soalnya dosen kerjanya di rumah juga, tapi tidak main.”', p: [
  ['“Kamu benar. Ayo main sekarang.”', 'Anda menjadi kuda, lalu naga, lalu kursi. Punggung Anda protes sampai Senin.', { r: 13, s: 9, e: -4 }, 'rumah'],
  ['Ajak ia ikut ke kampus sehari', 'Ia mengoreksi papan tulis dengan gambar dinosaurus. Mahasiswa memintanya mengajar lagi.', { r: 9, s: 9, p: 1 }, 'rumah'],
  ['Jelaskan bahwa ini untuk masa depannya', 'Ia mendengarkan dengan sopan, terlalu sopan untuk umurnya.', { r: -6, s: -4 }, 'tunda'] ] },
{ id: 'anak5', t: 'Kursi di sebelah', tmp: 'rumah', npc: 'anak', syarat: s => s.kel.anak >= 13, bobot: 3, x: '{anak} yang sudah remaja mengerjakan tugas di sebelah Anda. Diam-diam ia berkata, “Dulu aku kira kerjaanmu membosankan. Ternyata kamu menolong orang, ya.”', p: [
  ['Ceritakan satu kisah mahasiswa', 'Kalian mengobrol sampai lewat tengah malam. Tugas kalian berdua tidak selesai.', { r: 12, s: 14 }, 'rumah'],
  ['Diam, dan menuangkan teh untuknya', 'Beberapa hal memang cukup dirasakan.', { r: 9, s: 12, e: 5 }, 'rumah'] ] },
// ---------- keluarga: orang tua ----------
{ id: 'ibu1', t: 'Telepon di tengah rapat', tmp: 'rapat', npc: 'ibu', syarat: ibu, bobot: 2, x: 'HP bergetar. Ibu. Biasanya beliau hanya menelepon kalau penting, atau kalau lupa cara menyalakan televisi.', p: [
  ['Keluar rapat, angkat', '“Tidak apa-apa. Ibu cuma mau dengar suaramu.” Anda berdiri di koridor lebih lama dari yang perlu.', { r: 9, s: 6, p: -1 }, 'rumah'],
  ['Kirim pesan, telepon sesudah rapat', 'Anda menelepon jam lima. Televisinya sudah menyala, dibantu anak tetangga.', { r: 3 }, 'tunda'],
  ['Abaikan, rapatnya penting', 'Rapat itu membahas warna map. Anda menelepon malamnya, dan Ibu sudah tidur.', { p: 1, r: -7, s: -4 }, 'ambisi'] ] },
{ id: 'ibu2', t: 'Jadwal kontrol', tmp: 'luar', npc: 'ibu', syarat: ibu, x: 'Jadwal kontrol kesehatan Ibu bersamaan dengan pembukaan seminar yang Anda siapkan berbulan-bulan.', p: [
  ['Antar Ibu', 'Hasilnya baik. Ibu mengajak makan soto dan bercerita tentang Anda waktu kecil. Seminarnya tetap berjalan tanpa Anda.', { r: 12, s: 9, p: -2 }, 'rumah'],
  ['Minta tolong saudara', 'Saudara Anda senang diminta. Ternyata selama ini ia menunggu untuk ikut membantu.', { r: 5, p: 2, s: 3 }, 'jujur'],
  ['Geser jadwal kontrolnya', 'Dokternya baru kosong dua pekan lagi. Ibu berkata tidak apa-apa, seperti biasa.', { r: -4, p: 3, s: -3 }, 'tunda'] ] },
{ id: 'ibu3', t: 'Resep Ibu', tmp: 'rumah', npc: 'ibu', syarat: ibu, x: 'Ibu ingin mengajari Anda resep keluarga. Takarannya “secukupnya”, waktunya “sampai wangi”. Naskah Anda menunggu dengan takaran yang jauh lebih jelas.', p: [
  ['Masak bersama sampai sore', 'Rasanya belum sama. Ibu mencicipi lama, lalu berkata, “Hampir.” Itu pujian tertinggi.', { r: 11, s: 11, e: 3 }, 'rumah'],
  ['Rekam videonya', 'Videonya bergoyang dan separuhnya jari Anda. Kelak itu akan menjadi berkas paling berharga di HP Anda.', { r: 8, s: 8 }, 'rumah'],
  ['Lain kali, sedang ada tenggat', 'Ibu memasak sendiri. Aromanya masuk sampai ke ruang kerja.', { n: 14, r: -5, s: -4 }, 'ambisi'] ] },
{ id: 'ibu4', t: 'Ibu di kelas Anda', tmp: 'kelas', npc: 'ibu', syarat: s => ibu(s) && s.sem >= 5, x: 'Ibu ikut ke kampus karena ingin tahu tempat Anda bekerja. Beliau duduk di baris belakang, mencatat dengan serius.', p: [
  ['Kenalkan ke mahasiswa', 'Kelas bertepuk tangan. Ibu bercerita bahwa Anda dulu takut bicara di depan umum. Rahasia terbongkar, kelas makin sayang.', { r: 11, s: 12, p: 2 }, 'rumah'],
  ['Mengajar seperti biasa', 'Selesai kelas beliau menunjukkan catatannya. Di bagian bawah tertulis: “Anakku pintar.”', { r: 8, s: 14 }, 'ajar'] ] },
// ---------- tempat kerja ----------
{ id: 'swasta1', t: 'Target mahasiswa baru', tmp: 'rapat', npc: 'harun', syarat: di('swasta'), bobot: 2, x: 'Pendaftar tahun ini turun. Setiap dosen diminta ikut mengenalkan kampus ke sekolah-sekolah, di sela jam mengajar.', p: [
  ['Buat kelas contoh di sekolah', 'Anda mengajar 30 menit, bukan membagikan brosur. Empat siswa mendaftar karena “dosennya seru”.', { e: -7, p: 5, s: 4 }, 'ajar'],
  ['Ajak alumni bercerita', 'Cerita seorang alumni tentang jaga malam dan wisuda membuat aula hening. Pendaftar naik.', { e: -4, p: 4, r: 4 }, 'tolong'],
  ['Bagikan brosur secukupnya', 'Brosurnya dipakai sebagai kipas. Cuacanya memang panas.', { e: -3, p: -1 }, 'tunda'] ] },
{ id: 'swasta2', t: 'Rangkap tiga', tmp: 'ruang', npc: 'wening', syarat: di('swasta'), x: 'Kampus Anda kecil, jadi semua orang merangkap. Pekan ini Anda dosen, pengelola situs web, dan juru foto.', p: [
  ['Jalani, sambil belajar hal baru', 'Situs web kampus kini punya foto yang tidak buram. Anda diam-diam bangga.', { e: -8, p: 4, r: 4 }, 'tolong'],
  ['Usulkan melibatkan mahasiswa', 'Tim media mahasiswa lahir. Fotonya lebih bagus daripada foto Anda.', { e: -2, p: 4, r: 3, s: 3 }, 'ajar'],
  ['Lepaskan satu peran', 'Kamera diserahkan ke Pak Jaya. Ternyata beliau berbakat.', { e: 3, r: 2, s: 3 }, 'tolak'] ] },
{ id: 'negeri1', t: 'Kepanitiaan ketujuh', tmp: 'rapat', npc: 'laksmi', syarat: di('negeri'), bobot: 2, x: 'Surat tugas ketujuh semester ini. Nama Anda selalu ada, karena “yang muda-muda tenaganya masih banyak”.', p: [
  ['Bicarakan baik-baik dengan senior', 'Bu Laksmi menatap daftar itu, lalu mencoret tiga. “Kenapa baru bilang sekarang?”', { e: 4, r: 3, a: -12 }, 'jujur', { sabar: 1 }],
  ['Jalani semua, ini proses belajar', 'Anda hafal semua ruang rapat dan semua jenis kue kotak.', { e: -12, p: 5, r: 4 }, 'tolong'],
  ['Pilih dua yang paling berguna', 'Dua dikerjakan sungguh-sungguh. Lima sisanya ternyata berjalan tanpa Anda.', { e: -3, p: 3, r: -1 }, 'tolak'] ] },
{ id: 'negeri2', t: 'Urutan duduk', tmp: 'rapat', npc: 'laksmi', syarat: di('negeri'), x: 'Anda datang lebih awal dan duduk di depan. Lalu berbisik-bisiklah ruangan itu. Ternyata kursi tersebut “biasanya” milik seseorang.', p: [
  ['Pindah sambil tersenyum', 'Bu Laksmi menggeser tasnya. “Di sini saja, dekat saya. Kuenya lebih dekat juga.”', { r: 5, s: 2 }, 'diri'],
  ['Tetap duduk dengan sopan', 'Pemilik kursi datang, tertawa, dan mengambil kursi lain. Seluruh ruangan ikut lega.', { p: 2, s: 3 }, 'jujur'] ] },
{ id: 'kontrak1', t: 'Menunggu perpanjangan', tmp: 'koridor', npc: 'wening', syarat: s => s.kerja === 'kontrak' && !s.tetap, bobot: 3, x: 'Kontrak Anda habis akhir bulan. Belum ada kabar perpanjangan. Mbak Wening berkata, “Biasanya diperpanjang, {Pak}.” Kata “biasanya” berputar di kepala.', p: [
  ['Tanyakan langsung ke pimpinan', 'Diperpanjang setahun. Suratnya ternyata sudah jadi, hanya tertumpuk di meja.', { s: 6, p: 2, e: -2 }, 'jujur', { sabar: 1 }],
  ['Siapkan rencana cadangan', 'Anda melamar ke dua tempat. Perpanjangan datang di hari terakhir, dan Anda tetap merasa lebih kuat karena punya pilihan.', { e: -5, s: 4, u: .5 }, 'diri'],
  ['Menunggu sambil berharap', 'Dua pekan tidur tidak nyenyak. Suratnya datang jam empat sore di hari terakhir.', { e: -8, s: -4 }, 'tunda'] ] },
{ id: 'kontrak2', t: 'Seragam yang berbeda', tmp: 'wisuda', npc: 'raka', syarat: s => s.kerja === 'kontrak' && !s.tetap, x: 'Foto bersama dosen. Panitia berkata, “Yang dosen tetap di depan dulu, ya.” Anda berdiri di tepi, tidak yakin harus maju atau mundur.', p: [
  ['Berdiri di mana pun, dengan tegak', '{nabila} dan teman-temannya berlari mengajak berfoto. Di foto itu, Anda di tengah.', { s: 8, r: 5 }, 'diri'],
  ['Raka menarik Anda ke depan', '“Sini. Kita masuk di hari yang sama.” Tidak ada yang keberatan.', { r: 8, s: 7 }, 'jujur'] ] },
// ---------- jabatan ----------
{ id: 'kap1', t: 'Dua proposal, satu anggaran', tmp: 'rapat', syarat: s => s.jab.some(j => j.id === 'kaprodi' || j.id === 'dekan'), bobot: 4, x: 'Anggaran cukup untuk satu: memperbaiki laboratorium yang bocor, atau mengirim mahasiswa ke lomba nasional. Dua tim menatap Anda.', p: [
  ['Perbaiki laboratorium', 'Tidak ada yang memotret atap yang tidak bocor. Tapi 300 mahasiswa belajar dengan kering.', { p: 4, r: -2, s: 3 }, 'jujur'],
  ['Berangkatkan lomba', 'Piala perak di lemari kaca. Dan ember di lantai laboratorium.', { p: 5, r: 2, s: -1 }, 'ambisi'],
  ['Kumpulkan semua, cari jalan bersama', 'Alumni menyumbang atap, kampus membiayai lomba. Rapatnya melelahkan, hasilnya tidak.', { e: -9, p: 7, r: 6 }, 'tolong', { sabar: 1 }] ] },
{ id: 'kap2', t: 'Keluhan tentang teman', tmp: 'ruang', npc: 'raka', syarat: s => s.jab.some(j => j.id === 'kaprodi' || j.id === 'dekan'), bobot: 4, x: 'Mahasiswa mengeluhkan seorang dosen yang sering terlambat. Dosen itu Raka. Sekarang Anda pimpinannya sekaligus sahabatnya.', p: [
  ['Bicara berdua, tanyakan ada apa', 'Anaknya sakit sejak bulan lalu, dan ia tidak bercerita. Jadwalnya digeser. Keluhan selesai, persahabatan tetap.', { r: 8, p: 4, e: -4 }, 'jujur', { sabar: 1 }],
  ['Kirim teguran resmi', 'Prosedurnya benar. Raka datang tepat waktu, dan tidak lagi mampir ke ruangan Anda.', { p: 3, r: -9 }, 'tolak'],
  ['Diamkan dulu', 'Keluhan kedua datang dengan tanda tangan lebih banyak.', { p: -5, r: -1, a: 8 }, 'tunda'] ] },
{ id: 'kap3', t: 'Naskah yang ditinggalkan', tmp: 'malam', syarat: s => s.jab.length > 0 && s.lv < 4, bobot: 2, x: 'Anda membuka folder riset. Terakhir diubah: lima bulan lalu. Sejak memegang jabatan, kalimat terakhirnya masih menggantung di kata “sehingga”.', p: [
  ['Blokir Jumat pagi untuk menulis', 'Tiga orang mencoba menembus Jumat itu. Pintu bertulis “sedang bertapa” ternyata manjur.', { n: 26, s: 6, p: -1 }, 'diri', { sabar: 1 }],
  ['Serahkan ke Dina sebagai penulis pertama', 'Naskah itu hidup lagi di tangan orang lain. Nama Anda di belakang, dan itu terasa pantas.', { r: 7, k: 1, s: 3 }, 'tolong'],
  ['Selesaikan masa jabatan dulu', '“Sehingga” itu masih menunggu.', { s: -3 }, 'tunda'] ] },
{ id: 'aso1', t: 'Musyawarah asosiasi', tmp: 'rapat', syarat: s => s.jab.some(j => j.id === 'asosiasi'), bobot: 5, x: 'Anggota asosiasi terbelah: iuran dinaikkan untuk program pelatihan, atau tetap murah supaya dosen muda bisa ikut.', p: [
  ['Iuran berjenjang sesuai kemampuan', 'Rumusnya butuh tiga jam. Tidak ada yang sepenuhnya puas, dan semua bisa menerimanya.', { p: 6, e: -6, r: 4 }, 'jujur'],
  ['Tetap murah, cari mitra', 'Pak Surya bersedia mendukung. Pelatihan pertama diikuti 200 dosen muda.', { p: 5, r: 5, e: -5 }, 'tolong'],
  ['Naikkan, mutu butuh biaya', 'Pelatihannya bagus sekali. Kursi dosen muda banyak yang kosong.', { p: 3, r: -3 }, 'ambisi'] ] },
{ id: 'kom1', t: 'Rapat dan bimbingan', tmp: 'rapat', npc: 'mitra', syarat: s => s.jab.some(j => j.id === 'komisaris'), bobot: 5, x: 'Rapat komisaris dimajukan ke Selasa jam sepuluh. Itu jam bimbingan tiga mahasiswa yang sudah menunggu dua pekan.', p: [
  ['Minta rapat kembali ke jadwal semula', 'Direksi setuju. “Kami mengundang Anda karena Anda dosen,” kata Pak Surya.', { p: 3, r: 5, s: 5 }, 'ajar'],
  ['Hadiri rapat, ganti bimbingan malam', 'Bimbingan lewat layar sampai jam sepuluh malam. Semua pihak terlayani, kecuali mata Anda.', { e: -8, u: 2, r: 1 }, 'ambisi'],
  ['Izin tidak hadir rapat', 'Notulennya empat belas halaman. Satu keputusan di halaman sembilan sebenarnya butuh suara Anda.', { p: -2, r: 3, u: -1 }, 'tolak'] ] },
{ id: 'kom2', t: 'Dua topi', tmp: 'malam', syarat: s => s.jab.some(j => j.id === 'komisaris'), bobot: 5, x: 'Seorang mahasiswa ingin meneliti perusahaan tempat Anda menjadi komisaris. Hasil awalnya kurang menyenangkan bagi perusahaan.', p: [
  ['Serahkan bimbingan ke dosen lain', 'Skripsinya jujur dan tajam. Perusahaan memperbaiki dua hal karena membacanya.', { p: 7, s: 6 }, 'jujur'],
  ['Tetap membimbing, sampaikan posisi Anda terbuka', 'Di halaman depan tertulis jelas peran Anda. Penguji menanyakannya, dan semuanya terjawab.', { p: 4, e: -4 }, 'jujur', { sabar: 1 }],
  ['Sarankan topik lain', 'Ia menurut. Anda memikirkan wajahnya sampai pekan depan.', { s: -6, p: -2 }, 'tunda'] ] },
{ id: 'pusat1', t: 'Tim yang terlalu sunyi', tmp: 'ruang', npc: 'dina', syarat: s => s.jab.some(j => j.id === 'pusat'), bobot: 5, x: 'Di pusat riset yang Anda pimpin, semua orang rajin dan tidak ada yang mengobrol. Dina berbisik, “Kami takut ide kami jelek, {Pak}.”', p: [
  ['Mulai rapat dengan ide terjelek pekan ini', 'Ide terjelek Dina ternyata menjadi proyek terbaik tahun itu.', { r: 8, n: 18, s: 6 }, 'jujur'],
  ['Beri penghargaan untuk percobaan gagal', 'Pialanya dari gelas kopi. Yang memperebutkannya makin banyak.', { r: 6, p: 4, s: 5 }, 'ajar'],
  ['Buat target yang lebih jelas', 'Targetnya tercapai. Ruangannya tetap sunyi.', { p: 4, r: -2, n: 8 }, 'ambisi'] ] },
// ---------- matang ----------
{ id: 'mhsLama', t: 'Nama belakang yang sama', tmp: 'kelas', syarat: s => s.sem >= 18, x: 'Saat mengabsen, satu nama belakang terasa akrab. “Kakak saya dulu murid {Pak} {nama},” kata mahasiswa itu. “Katanya jangan duduk di belakang.”', p: [
  ['“Kakakmu dulu duduk di belakang.”', 'Tawa pecah. Kabar itu sampai ke kakaknya sebelum kelas selesai.', { s: 10, r: 6 }, 'ajar'],
  ['Hitung diam-diam umur Anda', 'Hasilnya tidak perlu diumumkan.', { s: 4, e: 1 }, 'diri'] ] },
{ id: 'ruangLama', t: 'Kunci lama', tmp: 'ruang', npc: 'jaya', syarat: s => s.sem >= 20, x: 'Pak Jaya purnatugas hari ini. Ia menyerahkan gantungan kunci dari kayu yang diukir sendiri. “Maaf telat, {Pak}. Dulu waktu {Pak} {nama} baru masuk, gantungannya copot.”', p: [
  ['Peluk beliau', 'Bertahun-tahun, satu pelukan. Tidak ada pidato yang lebih baik.', { s: 15, r: 8 }, 'jujur', { set: 'jayaPurna' }],
  ['Kumpulkan semua orang untuk melepasnya', 'Aula penuh. Rektor antre di belakang mahasiswa untuk bersalaman.', { s: 12, r: 10, p: 3, e: -4 }, 'tolong', { set: 'jayaPurna' }] ] },
{ id: 'warisan', t: 'Pertanyaan Dina', tmp: 'kafe', npc: 'dina', syarat: s => s.lv >= 3, x: '“Kalau bisa mengulang dari awal,” tanya Dina, “apa yang akan {Pak} {nama} lakukan berbeda?”', p: [
  ['“Lebih sering pulang.”', 'Dina menutup laptopnya sore itu dan pulang jam lima.', { r: 8, s: 6 }, 'rumah'],
  ['“Lebih berani bertanya.”', 'Ia mencatatnya. Di rapat berikutnya, tangannya terangkat paling pertama.', { p: 3, s: 7 }, 'jujur'],
  ['“Tidak ada. Semua revisi itu perlu.”', 'Kalian berdua tertawa, lalu diam agak lama.', { s: 10 }, 'diri'] ] },
];

// ---------- masa S3: tempo lebih cepat, suasana baru ----------
export const KEJADIAN_S3 = [
{ id: 's3a', t: 'Bangku mahasiswa lagi', tmp: 'kelas', bobot: 9, x: 'Setelah bertahun-tahun mengajar, Anda duduk di bangku mahasiswa lagi. Dosennya lebih muda dari Anda. Tugas pertamanya dikumpulkan besok.', p: [
  ['Kerjakan malam ini juga', 'Jam dua pagi Anda mengerti kenapa mahasiswa Anda dulu tertidur di kelas.', { e: -8, d: 5, s: 3 }, 'ambisi'],
  ['Minta perpanjangan', 'Diberi dua hari. Anda ingat semua mahasiswa yang dulu Anda tolak.', { d: 3, s: 2 }, 'jujur'] ] },
{ id: 's3b', t: 'Coretan merah', tmp: 'ruang', npc: 'promotor', bobot: 3, x: 'Draf bab satu kembali. Warnanya lebih merah daripada putih. Di akhir tertulis: “Good start.”', l: 'Draf bab satu kembali, merah semua. “Good start,” katanya. Rasanya seperti ejekan, padahal mungkin bukan.', p: [
  ['Tempel di dinding, kerjakan satu per satu', 'Lima puluh tiga coretan, tiga pekan. Bab satu yang baru membuat promotor Anda mengangkat alis.', { d: 9, e: -7, s: 4 }, 'ambisi', { sabar: 1 }],
  ['Ajak promotor bicara untuk menyamakan arah', 'Separuh coretan ternyata pertanyaan, bukan kritik. Anda pulang jauh lebih ringan.', { d: 7, s: 6 }, 'jujur'],
  ['Simpan di laci beberapa hari', 'Hari keempat coretan itu terlihat lebih ramah.', { e: 5, d: 2 }, 'diri'] ] },
{ id: 's3c', t: 'Merasa salah tempat', tmp: 'malam', npc: 'teman', bobot: 2, x: 'Semua orang di program ini tampak lebih pintar. Anda menunggu hari ketika seseorang menyadari bahwa Anda diterima karena salah kirim surat.', p: [
  ['Ceritakan ke Ines', '“Kukira cuma aku,” katanya. Ternyata satu angkatan merasa begitu, dan kalian menamai grupnya Salah Kirim.', { r: 8, s: 11 }, 'jujur'],
  ['Kerja lebih keras supaya pantas', 'Anda memang maju. Rasa itu tetap ikut duduk di sebelah.', { d: 8, e: -9, s: -3 }, 'ambisi'],
  ['Baca ulang surat penerimaan Anda', 'Nama Anda ejaannya benar. Alamatnya juga.', { s: 7 }, 'diri'] ] },
{ id: 's3d', t: 'Topik yang sama persis', tmp: 'malam', syarat: s => s.s3.sem >= 3, x: 'Seseorang di belahan dunia lain baru menerbitkan artikel dengan topik yang nyaris sama dengan disertasi Anda. Dua tahun kerja terasa menguap.', p: [
  ['Baca teliti, cari celahnya', 'Ia menjawab pertanyaan A. Anda ternyata menjawab pertanyaan B, dan baru menyadarinya sekarang.', { d: 6, e: -5, s: 5 }, 'ambisi', { sabar: 1 }],
  ['Kirim email ke penulisnya', 'Ia membalas dalam sehari. Kalian menulis artikel bersama tahun berikutnya.', { d: 4, n: 26, r: 5 }, 'jujur'],
  ['Ganti topik dari awal', 'Berat melepaskan dua tahun. Tapi topik baru ini membuat Anda bangun pagi dengan semangat.', { d: -9, s: 11 }, 'diri'] ] },
{ id: 's3e', t: 'Musim dingin pertama', tmp: 'salju', syarat: s => s.s3.jalur === 'ln', bobot: 3, x: 'Suhu minus empat. Matahari terbenam jam empat sore. Anda rindu nasi uduk dengan intensitas yang tidak bisa dijelaskan dalam proposal.', p: [
  ['Masak bersama teman-teman perantau', 'Dua belas orang, satu kompor. Sambalnya membuat alarm asap berbunyi.', { r: 7, s: 11, u: -.4 }, 'jujur'],
  ['Jalan kaki di salju', 'Hidung beku, kepala jernih. Kerangka bab tiga muncul di dekat danau.', { d: 5, s: 5, e: 2 }, 'diri'],
  ['Bertahan di perpustakaan', 'Hangat, terang, dan buka sampai tengah malam. Petugasnya mulai menyisakan kursi untuk Anda.', { d: 8, e: -5, s: -2 }, 'ambisi'] ] },
{ id: 's3f', t: 'Layar yang membeku', tmp: 'salju', npc: 'anak', syarat: s => s.s3.jalur === 'ln' && s.kel.anak >= 5 && !s.s3.ikut, bobot: 6, x: 'Panggilan video. {anak} menunjukkan gigi yang baru tanggal. Sinyal putus tepat saat ia berkata, “Kapan pul—”', p: [
  ['Pulang sebentar liburan ini', 'Tiketnya mahal sekali. Pelukan di pintu bandara tidak bisa dihitung.', { u: -8, r: 16, s: 14, d: -3 }, 'rumah'],
  ['Kirim surat bergambar setiap pekan', 'Tiga puluh satu surat. Semuanya disimpan di kotak sepatu di bawah tempat tidurnya.', { r: 10, s: 6, e: -3 }, 'rumah'],
  ['Kerja lebih cepat supaya cepat pulang', 'Setiap halaman terasa seperti satu kilometer lebih dekat.', { d: 9, e: -8, r: -3 }, 'ambisi'] ] },
{ id: 's3g', t: 'Jauh dari {pas}', tmp: 'salju', npc: 'pas', syarat: s => s.s3.jalur === 'ln' && pas(s) && !s.s3.ikut, bobot: 5, x: 'Beda waktu enam jam. Saat Anda bangun, {pas} sudah lelah. Saat ia lelap, Anda baru ingin bercerita.', p: [
  ['Buat jam tetap untuk berdua', 'Jam tujuh pagi Anda, jam satu siang dia. Kadang hanya diam sambil sama-sama bekerja.', { r: 11, s: 7 }, 'rumah'],
  ['Kirim pesan suara panjang', 'Ia mendengarkannya di angkot, sambil tersenyum sendiri.', { r: 8, s: 5 }, 'rumah'],
  ['Kabari kalau ada yang penting saja', 'Yang tidak penting ternyata justru yang paling dirindukan.', { r: -8, d: 4 }, 'tunda'] ] },
{ id: 's3h', t: 'Kampus tetap memanggil', tmp: 'malam', npc: 'harun', syarat: s => s.s3.jalur === 'dn', bobot: 5, x: '“Statusnya memang sedang studi,” kata Pak Harun di telepon, “tapi ini cuma satu kelas. Dan satu dokumen. Dan satu rapat.”', p: [
  ['Tolak dengan hormat, demi studi', 'Pak Harun diam, lalu tertawa. “Bagus. Saya cuma mengetes.” Entah benar atau tidak.', { d: 6, r: -1, s: 5 }, 'tolak', { sabar: 1 }],
  ['Ambil satu kelas saja', 'Kelas itu menyegarkan. Perjalanan bolak-baliknya tidak.', { d: -1, u: 1.5, e: -7, s: 3 }, 'ajar'],
  ['Bantu semuanya', 'Kampus terbantu. Bab dua Anda belum lahir juga.', { r: 6, p: 3, d: -4, e: -10 }, 'tolong'] ] },
{ id: 's3i', t: 'Meja kerja di ruang tamu', tmp: 'rumah', syarat: s => s.s3.jalur === 'dn', bobot: 3, x: 'Keuntungan kuliah di dalam negeri: dekat rumah. Kerugiannya: dekat rumah. Setiap sepuluh menit ada yang memanggil.', p: [
  ['Sepakati jam “sedang di kampus”', 'Dari jam delapan sampai dua belas Anda dianggap tidak ada. Kucing tetangga tidak ikut kesepakatan.', { d: 8, r: 3 }, 'jujur'],
  ['Pindah ke perpustakaan kota', 'Kursinya keras, sinyalnya lemah, dan justru itu yang Anda butuhkan.', { d: 7, u: -.3, e: -2 }, 'diri'],
  ['Mengalir saja', 'Disertasi tersendat, tapi Anda tidak melewatkan satu pun makan malam.', { d: 1, r: 9, s: 6 }, 'rumah'] ] },
{ id: 's3j', t: 'Ikut membeku', tmp: 'salju', npc: 'pas', syarat: s => s.s3.jalur === 'ln' && s.s3.ikut, bobot: 5, x: '{pas} sudah tiga bulan di negeri orang. Anda punya kampus, ia hanya punya apartemen dan peta. “Aku sedang belajar jadi orang baru,” katanya.', p: [
  ['Temani mencari kegiatannya sendiri', 'Ia ikut kelas bahasa, lalu mengajar kelas memasak. Sekarang justru Anda yang dikenal sebagai pasangannya.', { r: 12, s: 8, d: -2 }, 'rumah'],
  ['Kenalkan ke komunitas perantau', 'Pekan depannya apartemen Anda penuh orang dan pastel.', { r: 9, s: 7, u: -.3 }, 'jujur'],
  ['Minta bersabar sampai Anda lulus', 'Ia bersabar. Anda bisa mendengarnya bersabar.', { r: -9, d: 5 }, 'tunda'] ] },
{ id: 's3k', t: 'Kerja tambahan', tmp: 'kafe', npc: 'teman', x: 'Uang bulanan datang terlambat. Ines menawari kerja paruh waktu di kafe. “Kita jadi doktor yang bisa bikin latte.”', p: [
  ['Ambil beberapa giliran', 'Seni latte Anda berbentuk entah apa. Pelanggan menyebutnya awan.', { u: 4, e: -7, s: 4 }, 'uang'],
  ['Hemat dulu, fokus disertasi', 'Mi instan hari kesembilan. Bab empat selesai.', { d: 8, e: -5, s: -2 }, 'ambisi'],
  ['Ajukan bantuan dana darurat', 'Formulirnya pendek, prosesnya cepat. Anda hampir tidak meminta karena sungkan.', { u: 3, s: 4 }, 'jujur'] ] },
{ id: 's3l', t: 'Berhenti saja?', tmp: 'malam', npc: 'teman', syarat: s => s.s3.dis > 30, bobot: 2, x: 'Jam tiga pagi. Data belum cocok, tabungan menipis, dan pikiran itu muncul: bagaimana kalau berhenti saja?', p: [
  ['Tidur dulu. Jangan memutuskan jam tiga pagi', 'Jam sembilan pagi masalahnya masih sama, tetapi ukurannya mengecil separuh.', { e: 13, s: 8 }, 'diri'],
  ['Tulis alasan Anda memulai', 'Daftarnya pendek. Nomor satu bukan gelar. Anda menempelnya di atas meja.', { s: 13, d: 3 }, 'jujur'],
  ['Hubungi promotor besok pagi', '“Semua orang pernah di titik itu,” kata Prof. Hedda. “Saya dua kali.”', { s: 10, d: 5, r: 4 }, 'jujur', { sabar: 1 }] ] },
{ id: 's3m', t: 'Konferensi pertama', tmp: 'wisuda', syarat: s => s.s3.sem >= 3, x: 'Lima belas menit untuk menjelaskan tiga tahun kerja. Di baris depan duduk orang yang bukunya Anda kutip dua puluh kali.', p: [
  ['Bicara pelan dan sederhana', 'Orang itu mendekat sesudahnya. “Boleh saya mengutip Anda?” Anda lupa cara berkedip.', { p: 7, s: 12, d: 4 }, 'jujur'],
  ['Tampilkan semua tabel', 'Sebelas tabel dalam lima belas menit. Hadirin memotretnya untuk dibaca nanti, atau tidak.', { p: 2, d: 3 }, 'ambisi'],
  ['Latihan sampai hafal', 'Lancar tanpa cela, dan sedikit seperti robot. Tetap dapat tepuk tangan.', { p: 5, e: -6, d: 3 }, 'ajar'] ] },
{ id: 's3n', t: 'Kabar dari kampus', tmp: 'malam', npc: 'raka', x: 'Raka mengirim foto: pohon di depan ruangan Anda sudah tinggi. “Ruanganmu masih kosong. Tidak ada yang berani menempati. Kata Pak Jaya, orangnya pasti pulang.”', p: [
  ['Telepon Raka saat itu juga', 'Satu jam bergosip tentang printer yang akhirnya diganti. Rasanya seperti pulang sebentar.', { r: 9, s: 9 }, 'jujur'],
  ['Simpan fotonya, lanjut menulis', 'Foto itu menjadi latar layar Anda sampai sidang.', { d: 7, s: 5 }, 'ambisi'] ] },
{ id: 's3o', t: 'Data yang membangkang', tmp: 'ruang', npc: 'promotor', x: 'Model Anda tidak mau bekerja. Prof. Hedda menawarkan dua jalan: metode baru yang harus dipelajari dari nol, atau menyederhanakan pertanyaan riset.', p: [
  ['Pelajari metode baru', 'Dua bulan bergulat. Kelak metode ini menjadi keahlian yang membuat Anda dicari.', { d: 5, e: -9, p: 4, s: 3 }, 'ambisi', { sabar: 1 }],
  ['Sederhanakan pertanyaannya', 'Pertanyaannya mengecil, jawabannya menjadi tajam.', { d: 10, s: 4 }, 'diri'] ] },
{ id: 's3p', t: 'Giliran menolong', tmp: 'kafe', npc: 'teman', syarat: s => s.s3.sem >= 2, x: 'Ines menatap layar tanpa mengetik selama satu jam. Drafnya ditolak untuk ketiga kalinya. Tenggat Anda sendiri tinggal lima hari.', p: [
  ['Baca drafnya malam ini', 'Masalahnya cuma di urutan. Pekan depannya ia bersorak di perpustakaan dan diusir dengan sopan.', { r: 10, s: 8, e: -7 }, 'tolong', { sabar: 1 }],
  ['Ajak makan dulu', 'Dua mangkuk sup, tanpa membahas disertasi. Kadang itulah bantuannya.', { r: 7, s: 6, u: -.2 }, 'tolong'],
  ['Selesaikan tenggat sendiri dulu', 'Anda selesai tepat waktu. Kursi Ines kosong selama sepekan.', { d: 8, r: -5 }, 'ambisi'] ] },
];

// ---------- chat: [dari, pesan, pesan saat lelah, balasan[label, tanggapan, efek, tag, sabar]] ----------
const C = (id, d, x, l, p, syarat) => ({ id, d, x, l, p, syarat });
export const CHAT = [
C('c1', '@tegar', 'Selamat sore {Pak}, maaf mengganggu waktunya. Izin bertanya, besok {Pak} ada di kampus?', 'Besok di kampus {Pak}?', [['Ada, jam 10 ya', 'Siap {Pak}! Saya datang jam 9.', { r: 3, e: -2 }, 'tolong', 1], ['Lihat jadwal di pintu ruangan', 'Baik {Pak}, terima kasih.', { r: -1 }, 'tolak'], ['Balas besok pagi', 'Pesan terkirim jam 06.12. Dibalas jam 06.13.', { e: 2, r: 1 }, 'diri']]),
C('c2', '@nabila', '{Pak}, tugasnya 5 halaman itu termasuk sampul?', '{Pak}, sampul dihitung?', [['Tidak termasuk 🙂', 'Aduh. Baik {Pak} 😭', { r: 2 }, 'ajar'], ['Yang penting isinya', 'Kalau isinya 2 halaman tapi padat, {Pak}?', { r: 3, s: 2 }, 'ajar', 1]]),
C('c3', 'raka', 'Kopi? Aku butuh manusia yang bukan mahasiswa selama 15 menit.', 'Kopi?', [['Lima menit lagi aku turun', 'Kutraktir. Jangan kaget, aku lagi baik.', { e: 4, r: 4, s: 4 }, 'diri'], ['Lagi dikejar tenggat', 'Oke. Kutaruh gorengan di mejamu.', { n: 4, r: 1 }, 'ambisi']]),
C('c4', 'wening', '{Pak} {nama}, daftar nilai ditunggu sampai jam 3 sore, ya. Tinggal {Pak} dan dua orang lagi 🙏', 'Nilai ditunggu jam 3, {Pak}.', [['Saya selesaikan sekarang', 'Terima kasih, {Pak}! Saya doakan printernya sehat.', { a: -12, e: -4 }, 'tolong'], ['Boleh besok pagi, Mbak?', 'Saya usahakan bilang sistemnya lambat, {Pak}. Memang lambat, kok.', { a: 4, r: 1, e: 1 }, 'tunda']]),
C('c5', 'harun', 'Selamat malam. Mohon izin, besok bisa menggantikan saya di acara pembukaan? Cukup duduk dan tersenyum.', 'Besok gantikan saya di acara, ya.', [['Siap, Pak', 'Terima kasih. Konsumsinya enak.', { p: 2, e: -4 }, 'tolong', 1], ['Mohon maaf, besok penuh', 'Baik, tidak apa-apa. Saya minta Raka.', { e: 2, r: -1 }, 'tolak'], ['Bisa, setengah acara saja', 'Setuju. Senyumnya yang penting.', { p: 1, e: -1 }, 'diri']]),
C('c7', 'pas', 'Pulang jam berapa? Aku masak yang kamu suka.', 'Jam berapa pulang?', [['Setengah jam lagi', 'Hati-hati. Jangan mampir rapat.', { r: 6, s: 4, e: 2 }, 'rumah'], ['Makan duluan, masih ada kerjaan', 'Oke. Kusisihkan.', { r: -4, n: 8 }, 'ambisi']], pas),
C('c8', 'anak', 'aku pinjam hp. kapan pulang? aku sudah bisa salto', 'kapan pulang', [['Sekarang juga. Jangan salto dulu', 'terlanjur', { r: 7, s: 6 }, 'rumah'], ['Sebentar lagi ya', 'sebentar itu berapa jam', { r: -3, n: 6 }, 'tunda']], s => s.kel.anak >= 5),
C('c9', 'ibu', 'NAK SUDAH MAKAN. IBU TIDAK MARAH INI HURUFNYA BESAR SENDIRI', 'NAK SUDAH MAKAN', [['Sudah, Bu. Ibu sudah?', 'SUDAH. SAYUR BENING. PULANGLAH KALAU SEMPAT', { r: 6, s: 5 }, 'rumah'], ['Telepon langsung', 'Dua puluh menit bercerita tentang tetangga. Anda tersenyum terus.', { r: 9, s: 6, e: -1 }, 'rumah', 1]], ibu),
C('c10', '@tegar', '{Pak}, saya ditanya orang tua kapan wisuda. Saya jawab “segera”. Segera itu kapan ya, {Pak}?', '{Pak}, kapan saya wisuda?', [['Kirim bab empatmu malam ini', 'Siap. Saya ketik sambil deg-degan.', { r: 3, e: -3 }, 'ajar', 1], ['Segera itu kamu yang tentukan', 'Dalam sekali, {Pak}. Saya buka laptop.', { r: 2, s: 2 }, 'ajar']]),
C('c11', 'raka', 'Artikelku ditolak. Lagi. Alasannya “kurang kontribusi”. Kontribusiku ke kopi kampus padahal besar.', 'Artikelku ditolak lagi.', [['Sini, kubaca drafmu', 'Serius? Kamu sahabat terbaik yang masih bernapas.', { r: 7, e: -5 }, 'tolong', 1], ['Aku juga pernah. Kirim ke tempat lain', 'Oke. Dendam positif.', { r: 4 }, 'jujur']]),
C('c12', 'wening', '{Pak}, ada paket di TU. Bentuknya buku, baunya seperti jurnal.', 'Ada paket, {Pak}.', [['Terima kasih, saya ambil', 'Sekalian tanda tangan tiga berkas ya, {Pak} 😄', { a: -6, s: 3 }, 'diri'], ['Titip dulu, Mbak', 'Siap. Saya taruh jauh dari kopi.', { r: 1 }, 'tunda']]),
C('c13', '@nabila', '{Pak}, kelompok saya empat orang, yang kerja satu. Saya. Boleh kelompoknya saya dan saya?', '{Pak}, teman kelompok saya tidak kerja.', [['Kumpulkan mereka, saya dampingi', 'Mereka datang semua, {Pak}. Ternyata bingung, bukan malas.', { r: 5, e: -4, p: 1 }, 'tolong', 1], ['Tulis kontribusi tiap anggota', 'Wah, mendadak semuanya online.', { p: 2, r: 2 }, 'jujur']]),
C('c14', 'dina', 'Mohon izin, {Pak}. Mahasiswa saya diam semua waktu ditanya. Itu normal?', 'Mahasiswa saya diam semua, {Pak}.', [['Sangat normal. Coba beri waktu 10 detik', 'Detik kedelapan ada yang angkat tangan!!', { r: 5, s: 4 }, 'tolong'], ['Kadang saya juga bertanya ke cicak', 'Sekarang saya merasa punya teman.', { r: 5, s: 3 }, 'jujur']], s => s.pernah.includes('dosenBaru')),
C('c15', 'mitra', 'Selamat siang. Ada undangan bicara Sabtu ini, dua jam, honor menarik. Berminat?', 'Sabtu ini bisa bicara dua jam?', [['Berminat', 'Bagus. Pesertanya 80 orang dan semuanya suka bertanya.', { u: 2, e: -6, p: 1 }, 'uang'], ['Sabtu untuk keluarga dan istirahat', 'Saya hormati. Jarang ada yang menjawab begitu.', { e: 3, r: 4 }, 'diri']]),
C('c16', 'harun', 'Maaf, tadi stiker kucing itu salah kirim. Maksud saya jadwal ujian.', 'Tadi salah kirim. Ini jadwal ujian.', [['Stikernya bagus, Pak', 'Dari cucu saya. Ada 40 lagi.', { r: 5, s: 5 }, 'jujur'], ['Baik, Pak. Jadwal diterima', 'Terima kasih. Mohon stikernya dilupakan.', { a: -4 }, 'diri']]),
C('c17', '@fikri', '{Pak}, saya mau jujur. Yang saya kirim kemarin itu versi yang salah. Yang benar juga belum bagus.', '{Pak}, yang kemarin salah kirim.', [['Terima kasih sudah jujur. Kirim yang benar', 'Rasanya lega, {Pak}. Deg-degan, tapi lega.', { r: 4, s: 3 }, 'jujur'], ['Kita bahas besok saja', 'Siap {Pak}. Saya perbaiki malam ini.', { e: 2, r: 1 }, 'diri']], s => s.mhs.fikri.i > 0 || (s.pernah.includes('fikri1') && !s.pernah.includes('fikri2'))),
C('c18', 'raka', 'Taruhan. Rapat nanti selesai jam berapa? Aku pegang jam 5.', 'Rapat nanti lama, ya.', [['Jam 6', 'Jam 6.10. Kamu menang sebungkus kacang.', { r: 4, s: 4 }, 'diri'], ['Kita bantu supaya cepat', 'Berani sekali. Aku di belakangmu, secara harfiah.', { p: 2, r: 2, e: -2 }, 'jujur']]),
C('c19', '@mira', '{Pak}, boleh minta surat rekomendasi? Tenggatnya… hari ini. Maaf sekali 🙏🙏🙏', '{Pak}, minta surat rekomendasi. Hari ini.', [['Saya buatkan. Lain kali jangan mepet', 'Janji! Dan diterima, {Pak}!!', { r: 5, e: -5, s: 3 }, 'tolong', 1], ['Mohon maaf, hari ini tidak sempat', 'Baik {Pak}, saya yang salah. Terima kasih.', { r: -3, e: 1 }, 'tolak'], ['Kirim drafnya, saya sunting', 'Cepat sekali selesainya, {Pak}!', { r: 3, e: -2 }, 'ajar']]),
C('c20', 'jaya', '{Pak}, lampu ruangan masih nyala. Mau saya matikan atau orangnya masih di dalam?', 'Masih di ruangan, {Pak}?', [['Masih. Saya pulang sekarang, Pak', 'Saya tunggu di gerbang. Hati-hati.', { e: 5, r: 3 }, 'diri'], ['Sejam lagi, Pak', 'Saya antar teh, ya.', { n: 9, e: -4, r: 2 }, 'ambisi']]),
C('c21', 'pas', 'Lihat langit. Bagus banget. Itu saja.', 'Lihat langit deh.', [['Lihat. Bagus', 'Nah. Sekarang lanjut kerja.', { s: 7, r: 5 }, 'rumah'], ['Nanti ya, lagi ribet', 'Sudah gelap 🙂', { r: -3 }, 'tunda']], pas),
C('c22', '@tegar', '{Pak}, kalau IPK saya segini, saya masih punya masa depan?', '{Pak}, IPK saya jelek.', [['Masa depan tidak pernah tanya IPK dua kali', 'Saya jadikan status, {Pak}.', { r: 5, s: 4 }, 'jujur'], ['Punya. Mari kita susun rencananya', 'Besok jam 8 saya sudah di depan pintu.', { r: 5, e: -3, p: 1 }, 'tolong', 1]]),
C('c23', 'laksmi', 'Jangan lupa makan siang. Saya serius. Artikel bisa direvisi, lambung tidak.', 'Makan dulu.', [['Siap, Bu. Saya makan sekarang', 'Bagus. Foto piringnya.', { e: 5, r: 3 }, 'diri'], ['Sebentar lagi, Bu', 'Saya sudah di depan pintu ruanganmu membawa lemper.', { e: 4, r: 5, s: 3 }, 'tunda']]),
C('c24', '@nabila', 'Terima kasih kelasnya hari ini, {Pak}. Baru kali ini saya mengerti kenapa ini penting.', 'Terima kasih kelasnya, {Pak}.', [['Terima kasih kembali. Itu membuat hari saya', 'Hari saya juga, {Pak} 😊', { s: 10 }, 'jujur'], ['Pekan depan lebih seru lagi', 'Saya duduk paling depan.', { s: 6, p: 1, e: -1 }, 'ajar']]),
C('c25', 'raka', 'Ada lowongan hibah kecil. Tenggat Jumat. Kita ini nekat atau berpengalaman?', 'Ada hibah, tenggat Jumat.', [['Nekat. Ayo', 'Terkirim jam 23.58. Tradisi terjaga.', { e: -7, u: 2, r: 4, p: 1 }, 'ambisi'], ['Tahun depan, dengan persiapan', 'Dewasa sekali. Aku catat di kalender.', { e: 2, r: 1 }, 'diri']]),
C('c26', 'wening', '{Pak}, sistemnya sedang gangguan. Data kemarin perlu diisi ulang. Saya juga sedih.', 'Data harus diisi ulang, {Pak}.', [['Kita kerjakan sama-sama, Mbak', 'Selesai setengah jam. Ternyata lebih cepat berdua.', { a: -8, r: 5, e: -4 }, 'tolong', 1], ['Besok saja kalau sudah normal', 'Betul, {Pak}. Sistemnya juga butuh istirahat.', { a: 7, e: 2 }, 'diri']]),
C('c27', 'ibu', 'NAK IBU LIHAT KAMU DI TELEVISI. TERNYATA MIRIP SAJA', 'IBU LIHAT ORANG MIRIP KAMU', [['Hahaha, lebih rapi mana, Bu?', 'DIA. TAPI IBU PILIH KAMU', { s: 8, r: 6 }, 'rumah'], ['Nanti malam saya mampir, Bu', 'IBU MASAK KALAU BEGITU', { r: 9, s: 5 }, 'rumah']], ibu),
C('c28', '@fikri', '{Pak}, kalau sidang nanti saya lupa semuanya, bagaimana?', '{Pak}, saya takut sidang.', [['Napas dulu, lalu ceritakan saja risetmu', 'Kalau cerita saya bisa, {Pak}.', { r: 5, s: 4 }, 'tolong'], ['Latihan dengan saya besok', 'Saya bawa gorengan sebagai penguji ketiga.', { r: 6, e: -4, p: 1 }, 'ajar', 1]], s => s.mhs.fikri.i > 0 ? s.sem - s.mhs.fikri.masuk >= 6 : s.pernah.includes('fikri3')),
C('c29', 'dina', '{Pak}, saya ditunjuk panitia. Panitia apa, belum ada yang tahu.', 'Saya ditunjuk panitia, {Pak}.', [['Tanya dulu tugas dan tenggatnya', 'Ternyata tiga panitia. Saya ambil satu.', { r: 4, s: 2 }, 'jujur'], ['Selamat datang di dunia nyata', 'Stiker menangis.', { r: 3, s: 3 }, 'diri']], s => s.pernah.includes('dosenBaru')),
C('c30', 'anak', 'aku menang lomba lari!! juara 4', 'aku juara 4', [['Hebat! Kita rayakan pakai es krim', 'juara 4 dapat es krim 4', { r: 8, s: 8, u: -.1 }, 'rumah'], ['Juara 4 itu hebat sekali', 'aku tahu', { r: 6, s: 6 }, 'rumah']], s => s.kel.anak >= 5),
C('c31', '@mira', '{Pak}, kelas besok jadi luring atau daring? Di grup ada tiga versi.', 'Besok luring atau daring, {Pak}?', [['Luring, ruang 204, jam 10', 'Terima kasih! Langsung saya umumkan sebelum muncul versi keempat.', { r: 3, p: 1 }, 'jujur'], ['Ikut pengumuman resmi saja', 'Pengumuman resminya yang mana, {Pak}? 😭', { r: -1 }, 'tunda']]),
C('c32', 'mitra', 'Karyawan saya alumni Anda. Kerjanya bagus. Saya cuma mau bilang itu.', 'Alumni Anda kerjanya bagus.', [['Terima kasih, itu berarti sekali', 'Kapan-kapan mampir. Ia masih sering mengutip Anda.', { s: 10, p: 2 }, 'jujur'], ['Siapa namanya?', '{alumni}. Katanya dulu sering ketiduran di kelas Anda.', { s: 9, r: 3 }, 'ajar']], s => s.alumni.length > 0),
C('a1', '@alumni', '{Pak} {nama}, ini {alumni}. Saya sekarang {kerja}. Tadi ada yang bertanya siapa guru saya, saya sebut nama {Pak} {nama}.', '{Pak}, ini {alumni}. Masih ingat?', [['Tentu ingat. Bangga sekali', 'Sekarang saya yang bangga, {Pak}.', { s: 9, r: 4 }, 'ajar'], ['Kapan main ke kampus?', 'Pekan depan! Saya bawa cerita banyak.', { s: 6, r: 6 }, 'jujur']], s => s.alumni.length > 0),
C('a2', '@alumni', '{Pak}, ini {alumni}. Kerjaan saya sekarang {kerja}. Berat, tapi saya ingat kata {Pak}: kerjakan yang di depan mata dulu.', '{Pak}, ini {alumni}. Saya mau cerita.', [['Cerita saja, saya dengarkan', 'Empat puluh menit. Suaranya jauh lebih ringan di akhir.', { r: 7, s: 5, e: -3 }, 'tolong', 1], ['Kamu sudah sejauh ini. Teruskan', 'Kalimat itu saya simpan, {Pak}.', { r: 4, s: 5 }, 'ajar']], s => s.alumni.length > 1),
C('a3', '@alumni', 'Reuni kecil angkatan kami Sabtu ini, {Pak}. Semua sepakat, kurang lengkap kalau {Pak} {nama} tidak ada. Salam, {alumni}.', 'Sabtu ada reuni kecil, {Pak}. Bisa datang? {alumni}', [['Saya datang', 'Mereka berdiri semua waktu Anda masuk. Aneh, dan hangat.', { r: 8, s: 9, e: -4 }, 'ajar'], ['Titip salam, saya sedang istirahat', 'Kami kirim fotonya saja, {Pak}. Kursinya tetap kami sisakan.', { e: 4, r: 1 }, 'diri']], s => s.alumni.length > 3),
];
export const WISUDA = [
  ['{Pak}, saya lulus!! 😭😭 Ibu saya nangis. Saya juga. Kucing saya bingung.', [['Selamat, {orang}! Saya bangga', 'Boleh saya cetak chat ini, {Pak}?', { s: 9, r: 4 }, 'ajar'], ['Selamat! Salam untuk keluargamu', 'Dibalas salam, dan rendang satu kotak.', { s: 7, r: 5 }, 'tolong']]],
  ['Selesai juga, {Pak}. Toganya kebesaran, tapi senyumnya pas. Terima kasih sudah sabar.', [['Kamu yang sabar, {orang}', 'Saya baca ini sambil jalan ke panggung, {Pak}.', { s: 8, r: 5 }, 'jujur'], ['Jangan lupa main ke kampus', 'Saya tahu di mana gorengan terbaik, {Pak}. Pasti balik.', { s: 6, r: 5 }, 'ajar']]],
  ['{Pak}, hari ini nama saya dipanggil. Saya hampir lupa berdiri.', [['Selamat datang di babak berikutnya', 'Babak berikutnya ada revisi juga, {Pak}?', { s: 8, r: 3 }, 'ajar'], ['Foto bersama, ya', 'Sudah saya siapkan tempat di tengah.', { s: 7, r: 6 }, 'diri']]],
];
export const CHAT_S3 = [
C('d1', 'promotor', 'Do you have a moment? I read your chapter on the train. Twice.', 'I read your chapter.', [['Yes! Was it readable?', 'The second time, yes. We are close.', { d: 5, s: 6 }, 'jujur'], ['Tomorrow morning?', 'Good. Bring coffee and an open mind.', { e: 3, d: 3 }, 'diri']]),
C('d2', 'teman', 'Aku di perpustakaan lantai 3. Kursi sebelah kosong. Kita bisa diam bersama.', 'Kursi sebelahku kosong.', [['Aku ke sana', 'Tiga jam, empat kata. Produktif sekali.', { d: 6, r: 5, e: -3 }, 'ambisi'], ['Hari ini mau istirahat', 'Istirahatkan aku sekalian.', { e: 8, r: 1 }, 'diri']]),
C('d3', 'raka', 'Printer kampus sudah diganti. Kami adakan upacara kecil. Kamu disebut dalam doa.', 'Printer kampus sudah diganti.', [['Turut berbahagia untuk printernya', 'Dina menangis haru. Mungkin karena tinta.', { s: 8, r: 5 }, 'jujur'], ['Titip salam untuk semuanya', 'Salam balik. Pulanglah sebagai doktor.', { s: 7, r: 6 }, 'rumah']]),
C('d4', '@nabila', '{Pak}, kelas kami sekarang diajar dosen lain. Baik juga, tapi tidak pernah cerita soal cicak.', 'Kapan kembali mengajar, {Pak}?', [['Sebentar lagi. Cicaknya titip dulu', 'Cicaknya sudah beranak, {Pak}.', { s: 9 }, 'ajar'], ['Belajar yang rajin, saya juga sedang belajar', 'Semangat, sesama mahasiswa!', { s: 8, d: 2 }, 'jujur']]),
C('d5', 'pas', 'Hari ini aku capek. Tidak perlu dijawab apa-apa. Cuma mau kamu tahu.', 'Capek.', [['Aku telepon sekarang', 'Kalian tidak banyak bicara. Tidak perlu.', { r: 10, s: 4, e: -2 }, 'rumah'], ['Kirim foto secangkir teh untuknya', 'Teh virtual. Lumayan hangat.', { r: 6, s: 3 }, 'rumah']], pas),
C('d6', 'ibu', 'NAK DI SANA DINGIN TIDAK. PAKAI KAOS KAKI DUA', 'PAKAI KAOS KAKI', [['Sudah tiga lapis, Bu', 'BAGUS. IBU SUDAH PASANG JUGA BIAR SAMA', { r: 8, s: 9 }, 'rumah'], ['Video call sekarang', 'Kamera mengarah ke langit-langit. Suaranya hangat.', { r: 10, s: 8 }, 'rumah']], ibu),
C('d7', 'teman', 'Temanku mundur dari program. Aku jadi berpikir macam-macam. Kamu baik-baik saja?', 'Kamu baik-baik saja?', [['Jujur, sedang berat. Kamu?', 'Sama. Besok jalan pagi, ya. Wajib.', { r: 8, s: 9 }, 'jujur'], ['Baik kok', 'Oke. Kalau berubah, aku di lantai 3.', { r: 1, s: -1 }, 'tunda']]),
C('d8', 'promotor', 'The committee likes your revised plan. I may have smiled in the meeting.', 'The committee approved your plan.', [['Thank you, Professor!', 'Do not tell anyone about the smile.', { d: 7, s: 9 }, 'ambisi'], ['May I take the weekend off?', 'I insist.', { e: 11, s: 6 }, 'diri']]),
C('d9', 'harun', 'Kami membaca artikel Anda di rapat. Bagian yang kami mengerti bagus sekali.', 'Artikel Anda bagus.', [['Nanti saya jelaskan sisanya, Pak', 'Dengan gambar, mohon.', { s: 6, p: 2, r: 3 }, 'jujur'], ['Terima kasih, Pak Harun', 'Cepat pulang. Panitia sudah menunggu.', { s: 4, p: 1 }, 'diri']]),
C('d10', 'raka', 'Kamu tidak usah balas kalau sibuk. Aku cuma mau kirim foto bakso.', 'Foto bakso.', [['Kejam', 'Dengan sambal.', { s: 6, r: 4 }, 'diri'], ['Balas dengan foto roti tawar', 'Aku turut berduka.', { s: 8, r: 5 }, 'jujur']]),
];
