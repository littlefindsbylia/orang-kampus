# Orang Kampus

Simulator kehidupan kampus untuk HP, tablet, dan laptop. Mulai sebagai dosen baru, hadapi dilema dari pekan ke pekan, dan coba sampai guru besar.
Gratis, dimainkan di peramban. created by [@littlefindsbylia](https://www.instagram.com/littlefindsbylia/)

Semua tokoh, kampus, dan kejadian adalah rekaan.

## Menerbitkan
1. Settings → Pages → Deploy from a branch → `main` / `(root)` → Save.
2. Tambahkan catatan DNS CNAME `kampus` ke `littlefindsbylia.github.io`, lalu isi Custom domain `kampus.littlefindsbylia.my.id`.
3. ID Google Analytics 4 sudah terisi di `CONFIG.gaId` (`js/data.js`). Uji lokal dan alamat dengan `?debug` tidak dicatat.

## Susunan berkas
- `js/cerita.js`: kejadian, chat, dan masa S3. **Dilema baru cukup ditambah di sini.**
- `js/harian.js`: Kasus Hari Ini (tambahkan kasus di akhir daftar; menambah kasus mengubah urutan tanggal).
- `js/data.js`: angka, jenjang, jabatan, akhir kisah, lencana, dan tautan.
- `js/inti.js`: aturan main, tanpa gambar dan suara.
- `js/gambar.js`, `js/logo.js`: semua gambar, digambar dengan kode.
- `js/main.js`: layar dan alur. `js/kartu.js`: kartu bagikan. `js/simpan.js`: simpanan dan kode cadangan.
- `js/audio.js`, `audio/`: musik dan bunyi, dibuat `tools/buat_suara.py`.

## Menguji
- `node tools/sim.mjs 200`: keseimbangan dengan tiga gaya bermain.
- `node tools/uji_simpan.mjs`: simpanan dan kode cadangan.
- Ikon dan gambar pratinjau: `python3 -m http.server 8130`, lalu `python3 tools/buat_ikon.py`.

Naik versi: ubah `VERSION` di `js/data.js` dan `CACHE` di `sw.js`.

## Lisensi aset
Gambar, musik, dan bunyi dibuat dengan kode untuk gim ini. Huruf Lilita One dan Baloo 2 berlisensi SIL Open Font License (lihat `fonts/`).

## Rilis 1.1

- `js/orang.js` angkatan mahasiswa, alumni, rahasia, dan bantuan (Buku Orang)
- `js/pekan.js` kabar pekan, urutan kegiatan, janji, fokus semester, latar belakang
- `js/momen.js` Momen Besar tiga ronde
- `js/tambahan.js` cerita laci Bu Ratih, dua anak, latar belakang, cuplikan semester depan
- `node tools/uji_orang.mjs 300` memastikan mahasiswa yang lulus tidak kembali sebagai mahasiswa dan cuplikan selalu terjadi

## Rilis 1.2

- Dosen dihitung per tahun mengabdi, mahasiswa per semester. Enam babak per semester ada di `BABAK` (`js/data.js`).
- `js/jejak.js`: tipe dosen, dukungan orang kampus, dan kursi di ruang orasi.
- Kesulitan diatur lewat `SEM_AKHIR`, `BENTROK`, `ABAI`, `TULIS`, dan syarat `JENJANG` di `js/data.js`. Cek dengan `node tools/sim.mjs 90`.
- `node tools/uji_tipe.mjs`: semua tipe dosen muncul dengan seimbang.
