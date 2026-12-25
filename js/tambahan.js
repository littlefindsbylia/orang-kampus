// ============================================================
//  ORANG KAMPUS — CERITA TAMBAHAN (1.1): laci terkunci, dua anak, latar belakang, cuplikan
// ============================================================
const lt = id => s => s.latar === id, dua = s => s.kel.anak2 > 0 && s.kel.anak >= 5;
export const TAMBAHAN = [
// ---------- semester pertama: misteri dan kemenangan kecil ----------
{ id: 'laci1', t: 'Laci yang terkunci', tmp: 'ruang', jadwal: 1, x: 'Meja Anda bekas orang lain. Laci paling bawah terkunci, dan kunci ruangan tidak cocok. Di bawahnya tertempel kertas kuning yang sudah pudar: “Untuk yang betah.”', p: [
  ['Tanya Pak Jaya', 'Pak Jaya menatap laci itu lama. “Itu meja Bu Ratih, {Pak}. Kuncinya… nanti saya cari.” Ia pergi agak terlalu cepat.', { r: 3, s: 3 }, 'jujur', { antre: ['laci2', 2] }],
  ['Biarkan, mungkin memang bukan untuk sekarang', 'Kertas kuning itu Anda tempelkan lagi. Setiap pagi Anda membacanya tanpa sengaja.', { s: 4 }, 'diri', { antre: ['laci2', 2] }],
  ['Coba buka dengan penggaris besi', 'Penggarisnya bengkok. Lacinya tidak. Ada yang bergeser pelan di dalamnya, bunyinya seperti kertas.', { e: -2, s: 2 }, 'ambisi', { antre: ['laci2', 2] }] ] },
{ id: 'menang1', t: 'Nama Anda di mading', tmp: 'koridor', npc: 'wening', jadwal: 1, rayakan: 1, x: 'Mbak Wening menunjuk mading sambil tersenyum lebar. Tulisan pendek Anda dimuat di buletin kampus. Ukurannya sebesar kartu nama, dan itu tidak penting.', p: [
  ['Foto, kirim ke orang rumah', 'Balasannya datang dalam sepuluh detik, dengan huruf besar semua karena terlalu senang.', { k: 1, r: 5, s: 8 }, 'rumah'],
  ['Ucapkan terima kasih ke Mbak Wening', 'Ternyata ia yang menaruhnya tepat di tengah. “Biar kelihatan dari tangga, {Pak}.”', { k: 1, r: 5, s: 7 }, 'jujur'],
  ['Langsung pikirkan tulisan berikutnya', 'Kalimat pertamanya muncul di perjalanan pulang.', { k: 1, n: 16, s: 5 }, 'ambisi'] ] },
{ id: 'laci2', t: 'Kunci yang tidak ditemukan', tmp: 'koridor', npc: 'jaya', antreSaja: 1, x: 'Pak Jaya datang dengan sekaleng kunci tua. Tidak satu pun cocok. “Bu Ratih itu dosen paling pintar di sini,” katanya pelan. “Bingkai kosong di dinding depan, sebenarnya sudah disiapkan untuk beliau.”', p: [
  ['Bantu Pak Jaya mencari sampai ketemu', 'Kalian membongkar gudang. Yang ketemu papan nama Bu Ratih, masih mengilap. Pak Jaya membungkusnya dengan sapu tangan.', { e: -4, r: 6, s: 4 }, 'tolong', { antre: ['laci3', 5] }],
  ['Tanya kenapa beliau berhenti', '“Bukan berhenti, {Pak}. Memilih.” Hanya itu. Lalu ia pura-pura sibuk dengan lampu koridor.', { r: 3, s: 3 }, 'jujur', { antre: ['laci3', 5] }] ] },
{ id: 'laci3', t: 'Foto di balik lemari', tmp: 'ruang', npc: 'laksmi', antreSaja: 1, x: 'Lemari digeser untuk pengecatan. Di belakangnya ada foto lama: Bu Laksmi muda, dan seorang perempuan yang tertawa sambil memegang kunci kecil. “Ratih,” kata Bu Laksmi. Suaranya berubah.', p: [
  ['Dengarkan ceritanya', 'Karya Bu Ratih sudah cukup, sidangnya tinggal dijadwalkan. Lalu anaknya sakit panjang, dan ia pulang. “Ia tidak pernah menyesal,” kata Bu Laksmi. “Saya yang belum selesai menyesalinya.”', { r: 7, s: 4 }, 'tolong', { antre: ['laci4', 6] }],
  ['Kembalikan fotonya ke Bu Laksmi', 'Beliau memandanginya lama, lalu menyelipkan sesuatu ke tangan Anda. Kunci kecil. “Belum sekarang. Kamu akan tahu kapan.”', { r: 6, s: 6 }, 'jujur', { antre: ['laci4', 6] }] ] },
{ id: 'laci4', t: 'Untuk yang betah', tmp: 'malam', antreSaja: 1, perlu: s => s.lv >= 2, x: 'Malam ini Anda pulang paling akhir. Kunci kecil itu ternyata pas. Di dalam laci hanya ada satu surat dan sebuah spidol yang masih hidup. “Kalau kamu membaca ini, kamu sudah bertahan cukup lama untuk bertanya: ini semua untuk apa?”', p: [
  ['Baca sampai selesai', '“Bingkai itu bagus. Tapi waktu anakku sembuh dan bertanya siapa pahlawannya, aku tidak menyebut bingkai. Isilah kalau mau. Pulanglah kalau perlu. Keduanya tidak salah. — Ratih”', { s: 16, r: 5 }, 'jujur', { set: 'ratih' }],
  ['Tulis balasan, simpan di laci yang sama', 'Suatu hari meja ini akan dipakai orang lain. Anda menempelkan lagi kertas kuning itu: “Untuk yang betah.”', { s: 13, r: 7 }, 'tolong', { set: 'ratih' }] ] },
// ---------- anak kedua ----------
{ id: 'adik1', t: '“Aku mau adik”', tmp: 'rumah', npc: 'anak', syarat: s => s.kel.pas && s.kel.anak >= 3 && s.kel.anak < 12 && !s.kel.anak2 && s.sem >= 3, bobot: 2, x: '{anak} mengumumkannya di meja makan, seperti pengumuman resmi. “Aku mau adik. Yang bisa diajak main, bukan yang bayi.” {pas} menatap Anda sambil menahan senyum.', p: [
  ['“Semua adik mulainya dari bayi, lho.”', '{anak} berpikir keras. “Ya sudah. Tapi cepat.” Tahun berikutnya {adik} lahir, dan rumah tidak pernah sepi lagi.', { r: 12, s: 14, e: -9, u: -4 }, 'rumah', { khusus: 'adik' }],
  ['Ajak bicara {pas} malam nanti', 'Kalian menghitung uang, waktu, dan tenaga. Hitungannya tidak ketemu, tetapi kalian tertawa sampai larut.', { r: 7, s: 5 }, 'jujur', { antre: ['adik1', 4] }],
  ['“Bertiga sudah pas, ya?”', '{anak} setuju dengan syarat: kucing. Kalian menawar menjadi ikan.', { r: 4, s: 4, u: -.2 }, 'diri'] ] },
{ id: 'kd1', t: 'Dua anak, satu Jumat', tmp: 'malam', npc: 'adik', syarat: dua, bobot: 4, x: '{anak} pentas pukul sembilan. Tadi malam {adik} demam. {pas} ada rapat yang tidak bisa digeser. Semua mata di rumah menunggu keputusan Anda.', p: [
  ['Jaga {adik}, minta Raka merekam pentas', 'Raka merekam sambil bersorak lebih keras dari orang tua mana pun. {anak} menonton videonya bersama Anda, dua kali.', { e: -6, r: 7, s: 5 }, 'jujur'],
  ['Datang ke pentas, titip {adik} pada neneknya', 'Demamnya turun siang itu. {anak} mencari wajah Anda dari panggung, dan menemukannya.', { e: -5, r: 8, s: 6 }, 'rumah'],
  ['Bawa {adik} ke pentas dengan selimut', 'Ia tertidur di pangkuan Anda sepanjang acara. Tepuk tangan tidak membangunkannya, dan bahu Anda mati rasa dengan bahagia.', { e: -9, r: 11, s: 8 }, 'rumah', { sabar: 1 }] ] },
{ id: 'kd2', t: '“Selalu untuk adik”', tmp: 'rumah', npc: 'anak', syarat: dua, bobot: 4, x: '{anak} tidak marah. Itu yang membuatnya berat. Ia berkata biasa saja, sambil mewarnai: “{Ayah} selalu punya waktu untuk adik. Aku kan sudah besar.”', l: '{anak} berkata biasa saja: “{Ayah} selalu punya waktu untuk adik.” Anda ingin menjelaskan betapa sedikitnya waktu yang Anda punya, untuk siapa pun.', p: [
  ['Janjikan satu hari hanya berdua', 'Ia menulisnya di kalender dengan spidol, besar sekali, menutupi rapat Anda.', { r: 9, s: 6 }, 'rumah'],
  ['“Kamu benar. Maaf, ya.”', 'Ia mewarnai lebih pelan. Lalu ia menggeser krayon ke arah Anda.', { r: 10, s: 5 }, 'jujur', { sabar: 1 }],
  ['Jelaskan bahwa adik masih kecil', 'Ia mengangguk. Ia sudah tahu itu. Bukan itu yang ia katakan.', { r: -7, s: -4 }, 'tunda'] ] },
{ id: 'kd3', t: 'Satu kursi les', tmp: 'rumah', npc: 'adik', syarat: s => dua(s) && s.kel.anak2 >= 4, bobot: 4, x: '{anak} ingin les gambar. {adik} ingin les renang. Uang bulan ini cukup untuk satu. Keduanya menulis surat permohonan, lengkap dengan tanda tangan.', p: [
  ['Bergantian setiap semester', 'Mereka mengundi dengan serius. Yang kalah mendapat hak memilih menu makan malam selama sepekan.', { u: -1.2, r: 6, s: 3 }, 'jujur'],
  ['Ambil kerja tambahan untuk dua-duanya', 'Dua anak senang, satu orang tua tertidur di kolam renang, duduk.', { u: .5, e: -12, r: 5 }, 'uang'],
  ['Ajari sendiri di rumah', 'Kelas gambar hari Sabtu, kelas renang di kolam karet. Gurunya basah kuyup.', { e: -6, r: 11, s: 9 }, 'rumah', { sabar: 1 }] ] },
{ id: 'kd4', t: 'Siapa yang mencoret?', tmp: 'rumah', npc: 'anak', syarat: dua, bobot: 4, x: 'Naskah cetak Anda penuh coretan ungu. “Aku yang coret,” kata {anak} cepat. Di belakangnya, {adik} berdiri memegang spidol ungu, dengan tangan yang juga ungu.', p: [
  ['Puji keberanian kakaknya, lalu tertawa', '“Kamu melindungi adikmu.” {anak} menahan senyum. {adik} mengangkat spidolnya, bangga, dan mencoret Anda.', { r: 11, s: 11, n: -5 }, 'rumah'],
  ['Baca coretannya', 'Di halaman tujuh, coretan itu melingkari kalimat yang memang salah. Anda menuliskan nama {adik} di ucapan terima kasih.', { n: 10, r: 6, s: 9 }, 'jujur'],
  ['Minta keduanya merapikan', 'Mereka merapikan bertiga dengan Anda. Lantainya sekarang juga ungu.', { r: 2, e: -3, a: -4 }, 'tunda'] ] },
{ id: 'kd5', t: 'Dua kakak beradik', tmp: 'rumah', npc: 'anak', syarat: s => dua(s) && s.kel.anak >= 12, bobot: 4, x: 'Tengah malam Anda melihat lampu kamar masih menyala. {anak} sedang mengajari {adik} pecahan. “Pelan-pelan saja,” katanya. “Kata {Ayah}, yang penting mengerti, bukan cepat.”', p: [
  ['Diam di balik pintu', 'Anda berdiri di sana sampai pelajarannya selesai. Itu kelas terbaik yang pernah Anda saksikan.', { r: 9, s: 16 }, 'rumah'],
  ['Masuk membawa tiga gelas susu', 'Pelajaran berubah menjadi pesta kecil. Pecahannya diterapkan pada sepotong martabak.', { r: 13, s: 11, e: 2 }, 'rumah'] ] },
// ---------- latar belakang ----------
{ id: 'lt1', t: 'Nilai yang tidak ada', tmp: 'malam', syarat: lt('lulusan'), bobot: 5, x: 'Dulu selalu ada angka di pojok kertas. Sekarang tidak ada yang memberi nilai, dan Anda tidak tahu apakah hari ini bagus atau buruk.', p: [
  ['Tulis tiga hal yang berhasil hari ini', 'Nomor tiga: “Seisi kelas tertawa.” Tidak ada kolomnya di transkrip mana pun.', { s: 9 }, 'diri'],
  ['Tanya mahasiswa apa yang kurang', 'Jawabannya jujur, dan lebih berguna daripada angka.', { p: 4, e: -3, s: 2 }, 'jujur'],
  ['Kerja lebih keras supaya yakin', 'Jam dua pagi Anda masih belum yakin, dan sekarang juga mengantuk.', { n: 16, e: -9, s: -3 }, 'ambisi'] ] },
{ id: 'lt2', t: 'Teman seangkatan', tmp: 'kafe', syarat: s => lt('lulusan')(s) && s.sem >= 5, bobot: 4, x: 'Orang yang dulu selalu meminjam catatan Anda sekarang punya perusahaan. “Kamu sih pintar,” katanya hangat. “Aku cuma nekat.”', p: [
  ['Minta ia bicara di kelas Anda', 'Ia gugup setengah mati. “Ternyata lebih susah daripada rapat investor.”', { p: 5, r: 6, s: 6 }, 'jujur'],
  ['Akui bahwa Anda kadang iri', 'Ia terdiam. “Aku juga. Kamu bisa tidur tanpa memikirkan gaji 40 orang.”', { r: 8, s: 8 }, 'jujur'] ] },
{ id: 'lt3', t: 'Kebiasaan kantor', tmp: 'rapat', npc: 'harun', syarat: lt('kantor'), bobot: 5, x: 'Anda datang rapat dengan agenda, notulen, dan pembagian tugas yang sudah dicetak. Ruangan hening. Pak Harun memegang kertas itu seperti memegang benda dari masa depan.', p: [
  ['Tawarkan memimpin rapatnya', 'Empat puluh menit, tujuh keputusan. Seseorang bertanya apakah ini sudah selesai atau baru mulai.', { p: 6, r: 3, a: -8 }, 'ambisi'],
  ['Simpan, ikuti ritme di sini dulu', 'Tiga jam kemudian Anda mengeluarkannya lagi, dan kali ini semua berebut membaca.', { r: 6, a: -5, e: -2 }, 'diri'] ] },
{ id: 'lt4', t: 'Mantan atasan menelepon', tmp: 'malam', npc: 'mitra', syarat: s => lt('kantor')(s) && s.sem >= 4, bobot: 4, x: '“Mejamu masih kosong,” kata mantan atasan Anda lewat Pak Surya. Tawarannya bagus. Di layar Anda ada 38 tugas mahasiswa yang belum dikoreksi.', p: [
  ['Koreksi satu tugas dulu, baru menjawab', 'Tugas itu ditulis dengan sungguh-sungguh. Anda membalas: “Terima kasih. Saya sudah punya meja.”', { s: 12, p: 2 }, 'ajar'],
  ['Tawarkan pelatihan untuk kantornya', 'Dua hari pelatihan, dan Anda pulang ke kampus dengan tabungan yang lebih tenang.', { u: 5, e: -6, s: 3 }, 'uang'] ] },
{ id: 'lt5', t: 'Kiriman ke kampung', tmp: 'luar', syarat: lt('desa'), bobot: 5, x: 'Atap balai desa rubuh. Tidak ada yang meminta, tetapi kabarnya sampai ke Anda lewat tiga orang berbeda. Di kampung, Anda “yang sudah jadi orang”.', p: [
  ['Kirim semampunya', 'Sebulan kemudian ada foto: atap baru, dan anak-anak yang melambaikan tangan ke kamera untuk Anda.', { u: -2.2, r: 9, s: 9 }, 'tolong'],
  ['Pulang dan ikut memasang atap', 'Tangan lecet, hati penuh. Seorang anak bertanya cara menjadi dosen.', { e: -9, r: 10, s: 12, p: 2 }, 'tolong', { sabar: 1 }],
  ['Jelaskan bahwa bulan ini belum bisa', 'Mereka mengerti, sungguh-sungguh mengerti. Anda tetap memikirkannya.', { s: -5, r: -2 }, 'jujur'] ] },
{ id: 'lt6', t: 'Anak dari kampung yang sama', tmp: 'ruang', syarat: s => lt('desa')(s) && s.sem >= 5, bobot: 4, x: 'Seorang mahasiswa baru berdiri di pintu dengan logat yang sangat Anda kenal. “Kata Ibu saya, kalau bingung, cari {Pak} {nama}.” Tasnya masih berdebu jalan.', p: [
  ['Bantu ia menemukan tempat tinggal', 'Pak Jaya mengenal ibu kos yang baik. Sore itu ia mengirim pesan: “Sudah makan, {Pak}.”', { e: -5, r: 9, s: 9 }, 'tolong'],
  ['Ceritakan hari pertama Anda dulu', 'Ia tertawa di bagian salah naik angkot. Lalu ia mengaku tadi pagi juga begitu.', { r: 7, s: 10 }, 'jujur'] ] },
{ id: 'lt7', t: 'Di sisi yang lain', tmp: 'koridor', npc: '@nabila', syarat: lt('aktivis'), bobot: 5, x: 'Mahasiswa berunjuk rasa di halaman, menuntut jam perpustakaan diperpanjang. {nabila} memegang pengeras suara. Dulu Anda yang di sana. Sekarang rekan-rekan menatap Anda.', p: [
  ['Turun, dengarkan, bawa ke rapat', 'Perpustakaan buka sampai jam sembilan. {nabila} menyerahkan pengeras suaranya kepada Anda sebagai kenang-kenangan.', { p: 5, r: 8, s: 8, e: -5 }, 'jujur', { sabar: 1 }],
  ['Bantu mereka merapikan tuntutannya', 'Tiga halaman menjadi satu. Justru yang satu halaman itu yang dibaca pimpinan.', { r: 6, p: 3, s: 5 }, 'ajar'],
  ['Amati dari jendela', 'Lagunya masih sama. Anda ikut bernyanyi, pelan, di balik kaca.', { s: -3 }, 'tunda'] ] },
{ id: 'lt8', t: 'Kawan lama di mimbar', tmp: 'rapat', syarat: s => lt('aktivis')(s) && s.sem >= 6, bobot: 4, x: 'Kawan seperjuangan dulu kini pejabat kampus lain, dan sangat berhati-hati. “Kita dulu lucu, ya,” katanya. Anda tidak yakin itu lucu.', p: [
  ['Ingatkan satu janji kalian dulu', 'Ia diam lama. Bulan berikutnya ia membuat program beasiswa kecil, dan mengirim fotonya tanpa kata-kata.', { r: 7, s: 9, p: 2 }, 'jujur'],
  ['Tertawa bersama, tanyakan kabarnya', 'Ternyata ia juga lelah. Kalian berjanji bertemu tanpa mimbar.', { r: 8, s: 5 }, 'diri'] ] },
{ id: 'lt9', t: 'Satu tepukan', tmp: 'kelas', syarat: lt('guru'), bobot: 5, x: 'Kelas ribut sekali. Refleks lama muncul: satu tepukan, dan 50 mahasiswa mendadak duduk tegak seperti anak kelas empat. Mereka saling menatap, kaget pada diri sendiri.', p: [
  ['“Bagus. Bintang satu untuk semua.”', 'Mereka tertawa, dan benar-benar meminta stikernya. Anda membelinya pekan itu juga.', { p: 5, r: 7, s: 9, u: -.1 }, 'ajar'],
  ['Jadikan pembuka pelajaran hari itu', 'Kuliah tentang kebiasaan, dengan contoh yang baru saja mereka alami.', { p: 7, s: 6 }, 'ajar'] ] },
{ id: 'lt10', t: 'Murid kelas empat', tmp: 'koridor', npc: '@tegar', syarat: s => lt('guru')(s) && s.sem >= 4, bobot: 4, x: '“{Pak} Guru?” {tegar} ternyata pernah menjadi murid Anda di sekolah dasar. “Dulu {Pak} {nama} bilang tulisan saya seperti cakar ayam yang bersemangat.”', p: [
  ['Minta ia menulis sesuatu sekarang', 'Masih cakar ayam. Masih bersemangat. Isinya membuat Anda harus melihat ke jendela sebentar.', { s: 13, r: 7 }, 'ajar'],
  ['Minta maaf soal cakar ayam', '“Jangan, {Pak}. Itu pujian pertama saya.”', { s: 9, r: 8 }, 'jujur'] ] },
{ id: 'lt11', t: 'Dua macam kalimat', tmp: 'malam', syarat: lt('penulis'), bobot: 5, x: 'Penelaah menulis: “Bahasanya terlalu indah untuk artikel ilmiah.” Anda tidak tahu harus tersinggung atau membingkainya.', p: [
  ['Bingkai, lalu perbaiki', 'Kalimatnya menjadi lurus. Satu metafora Anda sembunyikan di catatan kaki.', { n: 14, s: 7 }, 'diri'],
  ['Pertahankan dua kalimat terbaik', 'Penelaah kedua menulis: “Akhirnya, artikel yang bisa saya baca sampai habis.”', { n: 10, p: 4, s: 6 }, 'jujur'] ] },
{ id: 'lt12', t: 'Honor tulisan', tmp: 'kafe', syarat: s => lt('penulis')(s) && s.sem >= 4, bobot: 4, x: 'Redaksi lama meminta satu cerita pendek, tenggatnya besok. Honornya setara belanja dua pekan. Naskah jurnal Anda juga menunggu.', p: [
  ['Tulis ceritanya semalam', 'Selesai jam empat. Tokohnya seorang dosen yang lupa pulang. Redaksi tidak mengubah satu kata pun.', { u: 2.5, e: -8, s: 8 }, 'uang'],
  ['Tolak, selesaikan naskah jurnal', 'Paragraf penutupnya ternyata butuh keberanian yang sama.', { n: 20, s: 2 }, 'ambisi'],
  ['Ajak mahasiswa menulis bersama', 'Dimuat dengan empat nama. Mereka membeli dua belas eksemplar.', { u: 1, p: 3, r: 7, s: 7 }, 'tolong'] ] },
];
export const TAMBAHAN_S3 = [
{ id: 's3q', t: 'Berempat di satu kamar', tmp: 'salju', npc: 'adik', syarat: s => s.s3.jalur === 'ln' && s.s3.ikut && s.kel.anak2 > 0, bobot: 7, x: 'Satu kamar, empat orang, dua pasang sepatu bot kecil. {adik} bertanya kenapa hujannya putih. {anak} sudah menerjemahkan untuk {pas} di toko.', p: [
  ['Tutup laptop, buat orang-orangan salju', 'Bentuknya mirip Pak Harun. {anak} menancapkan ranting di mulutnya. “Gorengan,” katanya.', { r: 13, s: 13, d: -2 }, 'rumah'],
  ['Buat jadwal bergiliran yang ditempel di pintu', 'Setiap orang punya jam tenang, termasuk {adik}, yang memakai jamnya untuk bernyanyi.', { d: 7, r: 6, s: 4 }, 'jujur'],
  ['Pindah menulis ke perpustakaan', 'Bab tiga selesai. Orang-orangan saljunya sudah mencair waktu Anda pulang.', { d: 11, r: -6, s: -3 }, 'ambisi'] ] },
{ id: 's3r', t: 'Dua suara di telepon', tmp: 'salju', npc: 'adik', syarat: s => s.s3.jalur === 'ln' && !s.s3.ikut && s.kel.anak2 > 0, bobot: 7, x: '{anak} bercerita panjang tentang sekolah. Di belakangnya {adik} berteriak, “Itu siapa di HP?” Hening sebentar. “Itu {Ayah},” kata {anak}.', p: [
  ['Rekam suara Anda membacakan dongeng', 'Diputar setiap malam. {adik} hafal bagian Anda bersin di menit ketiga, dan ikut bersin.', { r: 13, s: 9, e: -3 }, 'rumah'],
  ['Pulang sebulan lebih awal liburan ini', '{adik} bersembunyi di balik {pas} selama sepuluh menit. Lalu tidak mau turun dari gendongan selama tiga hari.', { u: -8, r: 18, s: 15, d: -4 }, 'rumah'],
  ['Janji pada diri sendiri untuk cepat selesai', 'Anda menulis sampai jam tiga. Kalimat “itu siapa” tidak mau pergi.', { d: 10, e: -9, s: -5 }, 'ambisi'] ] },
];

// ---------- cuplikan semester depan (kejadiannya selalu benar-benar muncul) ----------
export const CUPLIK = {
  fikri2: 'Sebuah chat tidak dibalas selama tiga bulan.', fikri3: 'Seseorang mengetuk pintu Anda, dengan map yang lusuh.', fikriLulus: 'Fikri menoleh ke arah Anda di pertanyaan terakhir.', fikriJauh: 'Sebuah nama muncul di halaman 112.', fikriSurat: 'Datang paket tanpa nama pengirim.',
  laci2: 'Pak Jaya datang membawa sekaleng kunci tua.', laci3: 'Sebuah foto lama ditemukan di balik lemari.', laci4: 'Kunci kecil itu akhirnya pas.', nabila2: 'Nabila mengetuk pintu dengan sebuah tawaran.', nabila3: 'Ada wajah yang sangat Anda kenal di rapat dosen baru.', tegarBalik: 'Seorang pria berkemeja rapi memanggil nama Anda.',
  raka2: 'Grup dosen ramai membicarakan Raka.', raka3: 'Satu kursi kosong, dan dua nama yang sama-sama layak.', laksmi2: 'Bu Laksmi menunjuk rak bukunya.', desa2: 'Sebuah kardus dari desa sampai di meja Anda.', lajang3: 'Seseorang mengajukan pertanyaan di bangku taman.', pas4: '{pas} duduk di tepi tempat tidur, dan memulai kalimat dengan “Menurutmu…”', adik1: '{anak} membuat pengumuman di meja makan.',
  dataHilang: 'Laptop Anda menyala, dan layarnya kosong.', datanyaLain: 'Tiga data yang mengganggu. Tidak ada yang akan tahu kalau dihapus.', viral: 'Video tentang Anda ditonton 200 ribu orang.', proyekBesar: 'Pak Surya menyebut angka yang membuat Anda diam.', juaraLomba: 'Final nasional, tepat di pekan tenggat Anda.', akreditasi: 'Empat puluh tujuh dokumen hilang, dan tamunya datang pekan depan.',
  penulisPertama: 'Satu naskah, dua penulis, dan satu pertanyaan yang canggung.', jalanBaru: 'Gaji tiga kali lipat, dan waktu berpikir satu minggu.', lajang2: 'Dua tangan meraih buku yang sama.', pas3: 'Sebuah pertanyaan yang jawabannya terlalu lama.', mhsMenangis: 'Pintu ruangan Anda setengah terbuka, dan seseorang menangis.', kucing: 'Ada yang tidur di atas lembar ujian Anda.', salahSebut: 'Lima belas menit mengajar dengan bersemangat, di kelas yang salah.',
  anak1: '{anak} mendapat peran sebagai pohon.', anak5: '{anak} mengatakan sesuatu yang tidak Anda sangka.', kd1: 'Dua anak membutuhkan Anda di hari yang sama.', kd2: '{anak} mengatakan satu kalimat sambil mewarnai.', kd3: 'Dua surat permohonan resmi, lengkap dengan tanda tangan.', kd4: 'Naskah Anda berubah warna menjadi ungu.', kd5: 'Lampu kamar anak-anak masih menyala di tengah malam.', ibu4: 'Ada wajah yang Anda kenal di baris belakang kelas.', ibu3: 'Ibu mengajarkan sesuatu yang takarannya “sampai wangi”.',
  dosenBaru: 'Seseorang berdiri di koridor, memegang kunci tanpa gantungan.', mhsLama: 'Sebuah nama belakang terasa sangat akrab.', ruangLama: 'Pak Jaya menyerahkan sesuatu yang ia ukir sendiri.', warisan: 'Dina bertanya apa yang akan Anda lakukan berbeda.', kap1: 'Dua proposal, dan anggaran untuk satu.', kap2: 'Sebuah keluhan tentang sahabat Anda sendiri.', kom2: 'Dua peran Anda bertabrakan di satu skripsi.',
  lt2: 'Teman yang dulu meminjam catatan Anda datang lagi.', lt4: 'Mantan atasan Anda menelepon malam-malam.', lt6: 'Ada logat yang sangat Anda kenal di depan pintu.', lt8: 'Kawan seperjuangan Anda berdiri di mimbar yang lain.', lt10: 'Seorang mahasiswa memanggil Anda dengan sebutan lama.', lt12: 'Redaksi meminta satu cerita, tenggatnya besok.',
  s3a: 'Anda duduk di bangku mahasiswa lagi.', s3b: 'Draf Anda kembali, lebih merah daripada putih.', s3c: 'Anda curiga diterima karena salah kirim surat.', s3d: 'Orang lain menerbitkan topik yang sama persis.', s3e: 'Suhu minus empat, dan rindu nasi uduk.', s3f: 'Panggilan video terputus di tengah satu kata.', s3g: 'Beda waktu enam jam dengan {pas}.', s3h: 'Pak Harun menelepon. “Cuma satu kelas,” katanya.', s3l: 'Jam tiga pagi, dan pikiran untuk berhenti.', s3m: 'Orang yang bukunya Anda kutip duduk di baris depan.', s3o: 'Data Anda menolak bekerja sama.', s3p: 'Ines menatap layar tanpa mengetik.', s3q: 'Satu kamar, empat orang, dan hujan yang putih.', s3r: 'Suara kecil di telepon bertanya, “Itu siapa?”',
};
