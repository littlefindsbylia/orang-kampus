// ============================================================
//  ORANG KAMPUS — ORANG-ORANG: angkatan mahasiswa, kedekatan, rahasia, bantuan
//  Setiap peran mahasiswa diisi bergiliran. Yang sudah lulus menjadi alumni dan tidak kembali sebagai mahasiswa.
// ============================================================
const L = (nama, rambut, kulit, baju, x = {}) => ({ nama, w: { jk: 'l', rambut, kulit, baju, muda: 1, ...x } }), P = (nama, rambut, kulit, baju, x = {}) => ({ nama, w: { jk: 'p', rambut, kulit, baju, muda: 1, ...x } });
export const ANGKATAN = {
  mira: [P('Mira', 'lurus', 1, '#e85d8a'), P('Anggi', 'kuncir', 0, '#17a290', { warna: 'cokelat' }), P('Rere', 'bob', 2, '#f2b01e'), P('Nindya', 'segiempat', 1, '#ecd9b4', { kain: '#d9527f' }), P('Vania', 'gelombang', 0, '#5a3fc0', { warna: 'anggur' }), P('Cici', 'cepol', 1, '#d9573a'), P('Lulu', 'serigala', 2, '#2f6fd6'), P('Sasti', 'pashmina', 0, '#17a290', { kain: '#f2b01e' })],
  tegar: [L('Tegar', 'undercut', 2, '#f2b01e'), L('Galih', 'acak', 1, '#2f6fd6'), L('Rangga', 'ikal', 2, '#d9573a'), L('Dimas', 'belah', 1, '#17a290', { kaca: 'kotak' }), L('Reno', 'tekstur', 0, '#5a3fc0'), L('Ilham', 'cepak', 1, '#d9527f'), L('Yoga', 'koma', 2, '#3a3f52'), L('Aldi', 'gondrong', 1, '#ecd9b4')],
  nabila: [P('Nabila', 'segiempat', 0, '#f6f1ff', { kain: '#5bb7c9', kaca: 'bulat' }), P('Hana', 'pixie', 1, '#d9573a'), P('Safira', 'instan', 1, '#ecd9b4', { kain: '#5a3fc0' }), P('Kemala', 'poniPanjang', 2, '#17a290', { kaca: 'tipis' }), P('Tiara', 'kuncir', 0, '#2f6fd6'), P('Alya', 'pashmina', 2, '#f6f1ff', { kain: '#d9573a' }), P('Intan', 'bob', 1, '#f2b01e', { kaca: 'kotak' }), P('Gita', 'gelombang', 1, '#d9527f')],
  fikri: [L('Fikri', 'acak', 1, '#ff7a3d'), L('Gilang', 'koma', 0, '#17a290'), L('Panji', 'tekstur', 2, '#5a3fc0', { kaca: 'bulat' }), L('Bagas', 'undercut', 1, '#d9527f'), L('Rizal', 'ikal', 1, '#2f6fd6'), L('Haikal', 'belah', 2, '#f2b01e'), L('Arya', 'klimis', 0, '#3a3f52'), L('Surya Muda', 'cepak', 1, '#d9573a')],
};
ANGKATAN.fikri[7].nama = 'Damai';
export const PERAN = Object.keys(ANGKATAN);
export const KET_PERAN = { mira: 'mahasiswa, ceria dan serba mepet', tegar: 'mahasiswa sambil bekerja', nabila: 'mahasiswa, kritis dan teliti', fikri: 'mahasiswa bimbingan skripsi' };
export const KERJA_ALUMNI = ['mengelola koperasi desa', 'mengajar di kampung halaman', 'membuka kedai dekat terminal', 'bekerja di perusahaan logistik', 'menulis naskah untuk radio', 'memimpin tim kecil di kota lain', 'melanjutkan S2', 'mengurus kebun kopi', 'meneruskan usaha keluarga', 'membuat aplikasi untuk pasar', 'bekerja di perpustakaan kota', 'mendampingi usaha kecil'];
export const UMUR_MAKS = 14;
export const kunciMhs = (p, i) => i ? p + i : p;
export const uraiMhs = k => { const m = /^(mira|tegar|nabila|fikri)(\d*)$/.exec(k || ''); return m ? { p: m[1], i: +(m[2] || 0) } : null; };

// rahasia terbuka di kedekatan 45 dan 75
export const RAHASIA = {
  raka: ['Raka menyimpan email penolakan artikel pertamanya. Judul foldernya: “Bahan Bakar”.', 'Di hari pertama bekerja, Raka hampir pulang lagi. Ia masuk karena melihat Anda juga gemetar di depan pintu.'],
  laksmi: ['Bu Laksmi pernah menolak beasiswa luar negeri demi merawat ayahnya. Ia tidak pernah menyebutnya pengorbanan.', 'Coretan “Jangan lupa pulang” di bukunya ditulis pada malam anaknya ulang tahun, saat ia masih di kampus.'],
  harun: ['Pak Harun membuat stiker kucing sendiri. Modelnya kucing cucunya.', 'Ia selalu membawa gorengan karena dosennya dulu begitu. “Orang lebih jujur kalau mulutnya penuh.”'],
  wening: ['Mbak Wening hafal ulang tahun semua dosen, dan tidak ada yang hafal ulang tahunnya. Tanggalnya 3 Juli.', 'Ia sedang kuliah malam. Skripsinya tentang antrean tanda tangan.'],
  jaya: ['Pak Jaya menyalakan lampu ruangan Anda setiap pagi sebelum Anda datang, supaya tidak terasa kosong.', 'Ia pernah diterima kuliah di kampus ini, tetapi tidak jadi masuk. Ia memilih bekerja di gedung yang sama.'],
  dina: ['Dina menulis setiap nasihat Anda di buku kecil bersampul hijau. Halamannya hampir habis.', 'Dulu ia duduk di kelas Anda satu kali, sebagai mahasiswa jurusan lain yang salah ruangan.'],
  mitra: ['Pak Surya tidak pernah menyelesaikan kuliahnya. Itu sebabnya ia sering mampir ke kampus.', 'Ia membiayai lima mahasiswa tanpa nama. Salah satunya pernah Anda bimbing.'],
  pas: ['{pas} menyimpan tiket parkir dari pertemuan pertama kalian. Rp2.000, sudah pudar.', '{pas} pernah membaca naskah Anda sampai habis, tidak mengerti separuhnya, dan tetap menangis di halaman ucapan terima kasih.'],
  anak: ['{anak} bercerita di sekolah bahwa orang tuanya “dokter tulisan”, karena kerjanya mencoret supaya sembuh.', '{anak} menyimpan kertas ujian yang dulu ia coret. Katanya itu kerja sama pertama kalian.'],
  adik: ['{adik} percaya laptop Anda adalah hewan peliharaan, karena harus diberi makan listrik.', '{adik} menggambar keluarga kalian. Kali ini Anda yang paling besar.'],
  ibu: ['Ibu menyimpan semua buletin kampus yang memuat nama Anda, termasuk yang salah ketik.', 'Setiap Anda pulang malam, lampu teras yang menyala itu bukan karena lupa dimatikan.'],
  promotor: ['Prof. Hedda menulis coretan merah karena pena birunya habis di tahun 2009, lalu telanjur jadi kebiasaan.', 'Disertasinya sendiri pernah ditolak dua kali. Ia memasang suratnya di balik pintu kantor.'],
  teman: ['Ines bisa membuat latte berbentuk apa saja, asal bentuknya awan.', 'Ines menulis nama Anda di ucapan terima kasih disertasinya sebelum menulis nama promotornya.'],
  mhs: ['{orang} masih menyimpan lembar tugas pertama yang Anda beri catatan panjang.', '{orang} pernah hampir berhenti kuliah. Yang membuatnya bertahan adalah satu kalimat Anda, dan Anda tidak ingat pernah mengucapkannya.'],
};
// bantuan aktif di kedekatan 60
export const BANTUAN = {
  raka: 'Menggantikan kelas saat Anda tumbang', laksmi: 'Membaca naskah sebelum dikirim, mutunya naik', harun: 'Memberi dukungan di seleksi dan pemilihan', wening: 'Tumpukan berkas tumbuh lebih lambat',
  jaya: 'Menjaga ruangan tetap tenang, istirahat lebih pulih', dina: 'Riset bersama, naskah lebih cepat', mitra: 'Proyek luar lebih bernilai', pas: 'Semangat turun lebih lambat', ibu: 'Kiriman makanan, energi pulih sedikit setiap babak', promotor: 'Disertasi lebih terarah', teman: 'Saling jaga saat S3, semangat terjaga',
};
export const dekat = (s, k) => (s.dekat && s.dekat[k]) || 0;
export const bantu = (s, k) => dekat(s, k) >= 60;
