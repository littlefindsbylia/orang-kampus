// ============================================================
//  ORANG KAMPUS — TAMPILAN & ALUR
// ============================================================
import * as D from './data.js'; import * as I from './inti.js'; import * as G from './gambar.js';
import { S, muat, simpan, hapus, buatKode, bacaKode } from './simpan.js';
import { A } from './audio.js'; import { mulaiCatat, catat, catatKeluar } from './analytics.js';
import { kasusTanggal, tanggalWita, GAYA } from './harian.js'; import { buatKartu, salin } from './kartu.js';
import { LATAR, cariSituasi, urutan, FOKUS } from './pekan.js'; import { RAHASIA, BANTUAN, uraiMhs, dekat } from './orang.js'; import { TIPE, hitungTipe, kursi } from './jejak.js';
const app = document.getElementById('app'), lapis = document.getElementById('lapis'), pesanEl = document.getElementById('pesan');
const $ = (q, r = document) => r.querySelector(q), aman = t => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const rp = u => { const t = Math.abs(u) < 10 ? Math.abs(u).toFixed(1).replace('.', ',').replace(',0', '') : Math.round(Math.abs(u)).toLocaleString('id-ID'); return (u < -.05 ? '-' : '') + t + ' jt'; };
let g = null, layar = '', sibuk = false, pilihan = [], buatBaru = null, teman = null;
const bunyi = (n, o) => A.main(n, o), getar = p => { if (S.atur.getar && navigator.vibrate) try { navigator.vibrate(p); } catch (e) { /* abaikan */ } };
let tp; function pesan(t, l = 2800) { pesanEl.textContent = t; pesanEl.classList.add('ya'); clearTimeout(tp); tp = setTimeout(() => pesanEl.classList.remove('ya'), l); }
const tunggu = ms => new Promise(r => setTimeout(r, S.atur.ringan ? Math.min(ms, 60) : ms));
function ganti(id, html, kls = '') { layar = id; app.innerHTML = html; app.className = kls; const l = app.firstElementChild; if (l && id !== 'main') l.classList.add('masuk'); }
const bilaKlik = (el, f) => { if (el) el.addEventListener('click', e => { f(e, el); }); };
const semua = (q, f, r = app) => r.querySelectorAll(q).forEach((e, i) => e.addEventListener('click', () => f(e, i)));
function tirai() { if (S.atur.ringan) return; const t = document.createElement('div'); t.className = 'tirai'; const W = ['#ff7a3d', '#5a3fc0', '#1fb8a6', '#ffc62e', '#e85d8a']; t.innerHTML = [...Array(44)].map((_, i) => `<i style="left:${Math.random() * 100}%;background:${W[i % 5]};animation-delay:${Math.random() * .9}s"></i>`).join(''); document.body.appendChild(t); setTimeout(() => t.remove(), 4200); }
const pemainKini = () => g.av ? G.dariAv(g.jk, g.av) : G.PEMAIN[g.jk][g.tokoh] || G.PEMAIN[g.jk][0];
const thn = m => 'Tahun ke-' + I.tahun(m), thnParuh = m => `${thn(m)} · ${I.paruh(m)}`;
const wujud = o => o.w === 'pas' ? G.PASANGAN[g.jk] : o.w;
const simpanMain = () => { S.main = g && g.fase !== 'tamat' ? g : null; if (g) { for (const l of g.lencana) if (!S.lencana.includes(l)) S.lencana.push(l); } if (!simpan() && !S.tahu.gagal) { S.tahu.gagal = 1; pesan('Progres tidak bisa disimpan di peramban ini.', 4500); } };
const kepala = (t, i = 'kiri') => `<div class="kepala"><button class="bulat" data-kembali aria-label="Kembali">${G.ikon(i)}</button><h1>${t}</h1></div>`;

// ---------- riwayat tombol kembali ----------
let aksiKembali = null; history.replaceState({ ok: 1 }, ''); history.pushState({ ok: 2 }, '');
addEventListener('popstate', () => { history.pushState({ ok: 2 }, ''); if (!lapis.hidden) { tutup(); return; } if (aksiKembali) aksiKembali(); else if (layar === 'beranda') tanya('Keluar dari Orang Kampus?', 'Progres Anda sudah tersimpan.', [['Batal', 'putih', null], ['Keluar', 'ungu', () => history.go(-2)]]); });
const kembaliKe = f => { aksiKembali = f; bilaKlik($('[data-kembali]', app), () => { bunyi('batal'); f(); }); };
function buka(html) { lapis.innerHTML = `<div class="kotak" role="dialog" aria-modal="true">${html}</div>`; lapis.hidden = false; const b = $('button', lapis); if (b) b.focus({ preventScroll: true }); }
function tutup() { lapis.hidden = true; lapis.innerHTML = ''; }
lapis.addEventListener('click', e => { if (e.target === lapis) tutup(); });
function tanya(j, t, tb) { buka(`<h2>${j}</h2>${t ? `<p class="tgh">${t}</p>` : ''}<div class="${tb.length === 2 ? 'dua' : ''}" style="${tb.length === 2 ? '' : 'display:grid;gap:12px'}">${tb.map(b => `<button class="tb kecil ${b[1]}">${b[0]}</button>`).join('')}</div>`); lapis.querySelectorAll('.kotak .tb').forEach((e, i) => e.addEventListener('click', () => { bunyi('klik'); tutup(); if (tb[i][2]) tb[i][2](); })); }

// ---------- beranda ----------
function beranda() {
  aksiKembali = null; A.suasana(false); A.musik('beranda'); const m = S.main, tgl = tanggalWita(), sudah = S.harian[tgl] !== undefined;
  const P = [['yt', 'YouTube', D.CONFIG.youtube, '#e02020'], ['ig', 'Instagram', D.CONFIG.instagram, '#c92c7c'], ['tt', 'TikTok', D.CONFIG.tiktok, '#1b1b22'], ['fb', 'Facebook', D.CONFIG.facebook, '#2c67d8'], ['toko', 'Toko', D.CONFIG.toko, '#148a7c']];
  ganti('beranda', `<div class="layar" id="beranda"><div class="seni">${G.gambarBeranda()}</div><div class="menu">
  <button class="tb" id="bMain">${m ? 'Lanjutkan' : 'Mulai'}<small>${m ? `${aman(m.nama)} · ${D.JENJANG[m.lv].pendek} · ${thn(m)}` : 'Dari dosen baru sampai guru besar'}</small></button>
  <button class="tb ungu" id="bKasus">Kasus Hari Ini<small>${sudah ? 'Sudah diputuskan. Lihat hasilnya' : 'Satu dilema baru setiap hari'}</small></button>
  <div class="baris4">${[['bagi', 'Bagikan'], ['koleksi', 'Koleksi'], ['tanya', 'Cara Main'], ['atur', 'Pengaturan']].map(([i, n]) => `<button class="menuIkon" data-m="${i}"><span class="bulat">${G.ikon(i)}</span>${n}</button>`).join('')}</div>
  <div class="plat">${P.map(([i, n, u, w]) => `<a href="${u}" target="_blank" rel="noopener" aria-label="${n}" data-p="${n}" style="background:${w}">${G.ikon(i)}</a>`).join('')}</div>
  <div class="oleh">created by @littlefindsbylia</div></div></div>`);
  bilaKlik($('#bMain'), () => { bunyi('pilih'); if (m) { g = m; mainkan(); } else pilihMode(); }); bilaKlik($('#bKasus'), () => { bunyi('pilih'); harian(tgl); });
  semua('[data-m]', e => { bunyi('klik'); ({ bagi: bagikanGame, koleksi, tanya: caraMain, atur: () => pengaturan(beranda) })[e.dataset.m](); }); semua('[data-p]', e => catat('platform_click', { platform: e.dataset.p }));
}

// ---------- memulai ----------
const langkah = n => `<div class="langkah" aria-hidden="true">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= n ? 'ya' : ''}"></i>`).join('')}</div>`;
function pilihMode() {
  buatBaru = { nama: S.nama || '', jk: 'l', ...(S.av ? { jk: S.av.jk } : {}) }; buatBaru.av = S.av ? (({ jk, ...a }) => a)(S.av) : { ...G.AV_BAWAAN[buatBaru.jk] };
  ganti('mode', `<div class="layar"><div class="isi">${kepala('Mau jadi siapa?')}${langkah(1)}
  <button class="kartuPilih" id="mD"><span class="gbr">${G.potretSvg(G.PEMAIN.l[0], 'biasa')}</span><span><h3>Dosen</h3><p>Mulai sebagai tenaga pengajar lulusan S2. Mengajar, meneliti, pulang ke rumah, dan mencoba sampai guru besar.</p></span></button>
  <button class="kartuPilih kunci" id="mM"><span class="gbr">${G.potretSvg(I.TOKOH.fikri.w, 'biasa')}</span><span><h3>Mahasiswa <span class="cap">Segera hadir</span></h3><p>Kejadian yang sama, dilihat dari kursi seberang. Kenapa Fikri menghilang tiga bulan?</p></span></button></div></div>`);
  kembaliKe(beranda); bilaKlik($('#mD'), () => { bunyi('pilih'); pilihKerja(); }); bilaKlik($('#mM'), () => { bunyi('batal'); catat('mode_locked'); pesan('Mode mahasiswa segera hadir. Fikri masih menyusun revisinya.'); });
}
function pilihKerja() {
  const gb = { negeri: 'sidang', swasta: 'koridor', kontrak: 'kelas' };
  ganti('kerja', `<div class="layar"><div class="isi">${kepala('Mengajar di mana?')}${langkah(2)}${Object.entries(D.KERJA).map(([k, v]) => `<button class="kartuPilih" data-k="${k}"><span class="gbr"><svg viewBox="100 0 200 200">${G.latar(gb[k])}</svg></span><span><h3>${v.nama} <span class="cap">${v.tanda}</span></h3><p>${v.ket}</p></span></button>`).join('')}</div></div>`);
  kembaliKe(pilihMode); semua('[data-k]', e => { bunyi('pilih'); buatBaru.kerja = e.dataset.k; pilihKeluarga(); });
}
function pilihKeluarga() {
  const w = { lajang: [G.PEMAIN.l[1]], pasangan: [G.PEMAIN.l[0], G.PASANGAN.l], anak: [G.PEMAIN.l[0], G.PASANGAN.l, G.ANAK[0]], anak2: [G.PEMAIN.l[0], G.PASANGAN.l, G.ANAK[0], G.ANAK[1]], ibu: [G.PEMAIN.l[0], I.TOKOH.ibu.w] };
  ganti('keluarga', `<div class="layar"><div class="isi">${kepala('Siapa di rumah?')}${langkah(3)}${Object.entries(D.KELUARGA).map(([k, v]) => `<button class="kartuPilih" data-k="${k}"><span class="gbr"><svg viewBox="0 0 100 100">${w[k].map((x, i) => `<g transform="translate(${k === 'anak2' ? [30, 70, 32, 68][i] : 50 + (i - (w[k].length - 1) / 2) * 32} ${x.anak ? 74 : k === 'anak2' ? 42 : 56}) scale(${x.anak ? .13 : w[k].length > 1 ? .18 : .25})">${G.wajah(x, 'senang')}</g>`).join('')}</svg></span><span><h3>${v.nama}</h3><p>${v.ket}</p></span></button>`).join('')}</div></div>`);
  kembaliKe(pilihKerja); semua('[data-k]', e => { bunyi('pilih'); buatBaru.kel = e.dataset.k; pilihLatar(); });
}
function pilihLatar() {
  const n = Object.keys(S.akhir).length, gb = { lulusan: 'sidang', kantor: 'rapat', desa: 'luar', aktivis: 'koridor', guru: 'kelas', penulis: 'malam' };
  ganti('latar', `<div class="layar"><div class="isi">${kepala('Dulu Anda siapa?')}${langkah(4)}${Object.entries(LATAR).map(([k, v]) => { const kunci = (v.buka || 0) > n; return `<button class="kartuPilih ${kunci ? 'kunci' : ''}" data-k="${k}"><span class="gbr"><svg viewBox="100 0 200 200">${G.latar(gb[k])}</svg></span><span><h3>${v.nama}</h3>${kunci ? `<p>Terbuka setelah menemukan ${v.buka} akhir kisah.</p>` : `<p>${v.ket}</p><p class="pm"><b class="pl">+ ${v.plus}</b><b class="mn">− ${v.minus}</b></p>`}</span></button>`; }).join('')}</div></div>`);
  kembaliKe(pilihKeluarga); semua('[data-k]', e => { if (e.classList.contains('kunci')) { bunyi('batal'); pesan('Selesaikan satu kisah dulu untuk membuka yang ini.'); return; } bunyi('pilih'); buatBaru.latar = e.dataset.k; racik(); });
}
let tabR = 'rambut';
function racik() {
  const B = buatBaru, T = [['rambut', 'Rambut'], ['warna', 'Warna'], ['kulit', 'Kulit'], ['kaca', 'Kacamata'], ['gaya', 'Pakaian'], ['baju', 'Warna baju']];
  ganti('tokoh', `<div class="layar"><div class="isi">${kepala('Racik tokoh Anda')}${langkah(5)}<div class="racik"><div class="cermina" id="lihat"></div><div class="rk"><div class="dua" role="group" aria-label="Tokoh"><button class="tb kecil putih" data-j="l">Laki-laki</button><button class="tb kecil putih" data-j="p">Perempuan</button></div><button class="tb kecil teal" id="bAcak"><span class="ik">${G.ikon('dadu')}</span>Acak</button></div></div>
  <div class="tabR" role="tablist">${T.map(([k, n]) => `<button role="tab" data-t="${k}">${n}</button>`).join('')}</div><div id="opsi"></div>
  <form id="fN"><label class="lb" for="nm">Nama panggilan</label><input class="isian" id="nm" maxlength="12" autocomplete="off" placeholder="Contoh: Damar" value="${aman(B.nama)}"><button class="tb" style="margin-top:16px">Masuk hari pertama</button></form></div></div>`);
  const ev = () => G.dariAv(B.jk, B.av), hj = () => G.HIJAB.includes(B.av.rambut);
  const lihat = e => { $('#lihat').innerHTML = G.potretSvg(ev(), e || 'biasa', 'hidup'); app.querySelectorAll('[data-j]').forEach(b => { b.classList.toggle('ya', b.dataset.j === B.jk); b.setAttribute('aria-pressed', b.dataset.j === B.jk); }); };
  const opsi = () => {
    app.querySelectorAll('[data-t]').forEach(b => { b.classList.toggle('ya', b.dataset.t === tabR); b.setAttribute('aria-selected', b.dataset.t === tabR); }); const bola = (l, k, w, nm) => `<div class="bolas">${l.map(x => `<button data-v="${x}" aria-label="${nm} ${x}" class="${String(B.av[k]) === String(x) ? 'ya' : ''}" style="background:${w(x)}"></button>`).join('')}</div>`;
    const mini = (l, k) => `<div class="minis">${l.map(([x, n]) => `<button data-v="${x}" class="${B.av[k] === x ? 'ya' : ''}">${G.potretSvg(G.dariAv(B.jk, { ...B.av, [k]: x }), 'biasa')}<span>${n}</span></button>`).join('')}</div>`; let k = tabR, h;
    if (k === 'rambut') h = mini(G.PILIHAN[B.jk].rambut, k); else if (k === 'kaca') h = mini(G.PILIHAN.kaca, k); else if (k === 'gaya') h = mini(G.PILIHAN.baju, k);
    else if (k === 'warna') { if (hj()) { k = 'kain'; if (!B.av.kain) B.av.kain = 'ungu'; h = bola(Object.keys(G.WARNA_BAJU), k, x => G.WARNA_BAJU[x], 'Warna kain'); } else h = bola(Object.keys(G.WARNA_RAMBUT).filter(x => x !== 'uban'), k, x => G.WARNA_RAMBUT[x][0], 'Warna rambut'); }
    else if (k === 'kulit') h = bola(G.PILIHAN.kulit, k, x => ['#fad3b0', '#eeb68a', '#c98d62', '#935c3b'][x], 'Warna kulit'); else h = bola(Object.keys(G.WARNA_BAJU), k, x => G.WARNA_BAJU[x], 'Warna baju');
    const O = $('#opsi'); O.innerHTML = h; semua('[data-v]', e => { bunyi('klik'); B.av[k] = k === 'kulit' ? +e.dataset.v : e.dataset.v; lihat('senang'); const y = $('.minis', O)?.scrollLeft || 0; opsi(); const m = $('.minis', O); if (m) m.scrollLeft = y; clearTimeout(racik.t); racik.t = setTimeout(() => { if (layar === 'tokoh') lihat(); }, 900); }, O);
  }; lihat(); opsi();
  kembaliKe(pilihLatar); semua('[data-t]', e => { bunyi('klik'); tabR = e.dataset.t; opsi(); }); semua('[data-j]', e => { if (e.dataset.j === B.jk) return; bunyi('klik'); B.jk = e.dataset.j; B.av = { ...G.AV_BAWAAN[B.jk], kulit: B.av.kulit, kaca: B.av.kaca }; lihat(); opsi(); });
  bilaKlik($('#bAcak'), () => { bunyi('kertas'); B.av = G.avAcak(B.jk); lihat('senang'); opsi(); clearTimeout(racik.t); racik.t = setTimeout(() => { if (layar === 'tokoh') lihat(); }, 900); });
  $('#fN').addEventListener('submit', e => { e.preventDefault(); const n = $('#nm').value.replace(/[^\p{L}\p{M} .'-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 12) || (B.jk === 'l' ? 'Damar' : 'Kinanti'); bunyi('stempel'); S.nama = n; S.av = { jk: B.jk, ...B.av }; g = I.baru({ ...B, av: { ...B.av }, nama: n, seed: (Date.now() ^ (Math.random() * 1e9)) | 0 }); catat('game_start', { kerja: g.kerja, keluarga: g.kel.jenis, jk: g.jk, latar: g.latar, rambut: g.av.rambut }); simpanMain(); bukaBingkai(); });
}
// adegan pembuka: tujuan permainan
function bukaBingkai() {
  const lagi = S.tahu.bingkai; S.tahu.bingkai = 1; simpan(); aksiKembali = beranda; A.suasana(false); A.musik('malam');
  ganti('bingkai', `<div class="layar"><div class="isi"><div class="panggung pg tinggi">${G.dinding(I.TOKOH.harun.w)}</div>${lagi ? `<p class="crtB">Bingkai terakhir di dinding itu masih kosong. Kali ini, siapa yang akan mengisinya?</p>` : `<p class="crtB">Pak Harun mengantar Anda melewati dinding foto para guru besar. Bingkai terakhir kosong.</p><p class="crtB d2">“Sudah lama tidak ada yang mengisi,” katanya. “Kebanyakan berhenti di tengah jalan. Sebagian sampai, tapi pulang ke rumah yang sepi.”</p>`}
  <div class="target ${lagi ? '' : 'd3'}"><b>Targetmu: isi bingkai itu.</b><span>Tantangannya: jangan kehilangan dirimu di jalan.</span></div><button class="tb ${lagi ? '' : 'd3'}" id="bB">Bingkai itu milikku</button></div></div>`);
  bilaKlik($('#bB'), () => { bunyi('stempel'); getar(40); catat('goal_accept'); tulisSurat(); });
}
// surat untuk diri sendiri: hanya tersimpan di perangkat pemain
function tulisSurat() {
  const saran = ['Supaya ada yang tidak menyerah', 'Karena dulu ada satu dosen yang percaya', 'Saya belum tahu, dan itu tidak apa-apa'];
  ganti('surat', `<div class="layar"><div class="isi"><h1 class="tgh" style="font-size:27px;margin:6px 0 10px">Surat untuk diri sendiri</h1><p style="font-size:17px;margin-bottom:12px">Malam sebelum hari pertama. Umur Anda ${g.umur0}. Di atas meja ada selembar kertas dan satu pertanyaan.</p><form id="fS" class="krtS"><label for="tS">Kenapa Anda ingin menjadi dosen?</label><textarea id="tS" maxlength="120" rows="4" placeholder="Tulis satu kalimat"></textarea><small id="hS">0/120</small></form><div class="srn">${saran.map(t => `<button data-s="${t}">${t}</button>`).join('')}</div><p class="tgh" style="font-size:14px;margin:10px 0 14px">Surat ini akan kembali kepada Anda suatu hari nanti. Isinya hanya tersimpan di perangkat ini.</p><button class="tb" id="bS" disabled>Simpan di laci paling bawah</button><button class="tb kecil putih" id="bL" style="margin-top:13px">Lewati</button></div></div>`); aksiKembali = beranda;
  const t = $('#tS'), ubah = () => { $('#hS').textContent = t.value.length + '/120'; $('#bS').disabled = !t.value.trim(); }; t.addEventListener('input', ubah); semua('[data-s]', e => { bunyi('klik'); t.value = e.dataset.s; ubah(); });
  const mulai = () => { simpanMain(); mainkan(); }; $('#fS').addEventListener('submit', e => e.preventDefault()); bilaKlik($('#bS'), () => { bunyi('stempel'); g.surat = t.value.replace(/[<>`{}]/g, '').replace(/["“”]/g, '').replace(/\s+/g, ' ').trim().slice(0, 120); catat('letter', { isi: 1 }); mulai(); }); bilaKlik($('#bL'), () => { bunyi('batal'); catat('letter', { isi: 0 }); mulai(); });
}

// ---------- layar main ----------
function mainkan() {
  aksiKembali = jeda; pilihan = []; sibuk = false;
  const f = { kartu: layarMain, agenda: layarMain, cermin, naik, puncak, tamat: akhir }[g.fase]; f();
}
const waktuKini = () => I.diS3(g) && g.s3.jalur === 'ln' ? 'salju' : g.pk >= 4 ? 'sore' : g.sem % 2 === 0 && g.pk % 3 === 1 ? 'hujan' : g.pk <= 1 ? 'pagi' : 'siang';
const ekspresi = () => I.lelahkah(g) ? 'lelah' : 'biasa';
function musikMain(tmp) { const L = I.lelahkah(g); A.suasana(L); A.musik(tmp === 'sidang' ? 'tegang' : tmp === 'wisuda' ? 'rayakan' : I.diS3(g) ? 'salju' : tmp === 'malam' ? 'malam' : 'kerja'); }
const UK = [['en', 'Energi', 'petir', '#ff7a3d'], ['u', 'Uang', 'uang', '#148a7c'], ['r', 'Relasi', 'hati', '#e85d8a'], ['p', 'Reputasi', 'bintang', '#5a3fc0']];
function layarMain() {
  ganti('main', `<div id="main"><div class="atas"></div><div class="ukur"></div><div class="pentas"></div><div class="papan" id="papan"></div></div>`);
  segarAtas(); g.fase === 'agenda' ? agenda() : tampilKartu();
}
function segarAtas(d) {
  const n = I.syaratNaik(g), s3 = I.diS3(g), isi = s3 ? g.s3.dis / 100 : n ? n.l.reduce((a, x) => a + Math.min(1, x.isi), 0) / n.l.length : 1, m = $('#main'); if (!m) return; m.classList.toggle('capek', I.lelahkah(g));
  $('.atas').innerHTML = `<button class="bulat" id="bJeda" aria-label="Jeda">${G.ikon('jeda')}</button><div class="wkt">${s3 ? `S3 · Semester ${g.s3.sem}` : thnParuh(g)}<small>${I.babak(g).nama} · umur ${I.umur(g)}</small><span class="ttk" role="img" aria-label="Babak ${Math.max(0, g.pk) + 1} dari ${I.babakDaftar(g).length}">${I.babakDaftar(g).map((_, i) => `<i class="${i < g.pk ? 'lwt' : i === Math.max(0, g.pk) ? 'ini' : ''}"></i>`).join('')}</span></div><button class="jenjang" id="bJ" aria-label="Lihat syarat kenaikan">${s3 ? 'Disertasi ' + Math.round(g.s3.dis) + '%' : D.JENJANG[g.lv].pendek}<i><b style="width:${Math.round(isi * 100)}%"></b></i></button>`;
  $('.ukur').innerHTML = UK.map(([k, nm, ik, w]) => { const v = g[k], b = k === 'u' ? Math.max(3, Math.min(100, v * 3.2)) : v; return `<div class="uk ${k !== 'u' && v < 22 || k === 'u' && v < 0 ? 'rendah' : ''}" title="${nm}"><div class="l"><span style="color:${w}">${G.ikon(ik)}</span><span class="nama">${nm}</span></div><div class="br"><i><b style="width:${b}%;background:${w}"></b></i><span>${k === 'u' ? rp(v) : Math.round(v)}</span></div><span class="tk" data-k="${k}"></span>${d && Math.abs(d[k] || 0) >= (k === 'u' ? .1 : .6) ? `<span class="dl ${d[k] > 0 ? 'pos' : 'neg'}">${d[k] > 0 ? '+' : ''}${k === 'u' ? rp(d[k]).replace(' jt', '') : Math.round(d[k])}</span>` : ''}</div>`; }).join('');
  bilaKlik($('#bJeda'), jeda); bilaKlik($('#bJ'), () => { bunyi('klik'); perjalanan(); });
}
const setPentas = h => { const p = $('.pentas'); if (!p) return; p.innerHTML = h; bilaKlik($('#bOrang'), () => { bunyi('kertas'); bukuOrang(mainkan); }); };
const gambarMeja = () => setPentas(G.meja({ a: g.a, kel: g.kel, pemain: pemainKini(), ek: ekspresi(), waktu: waktuKini(), karya: g.karya, lv: g.lv, gb: g.lv === 4 && !!g.flag.orasi, s3: I.diS3(g), salju: I.diS3(g) && g.s3.jalur === 'ln', pekan: I.babak(g).pekan, sem: g.sem, kuota: g.flag.kuota, rekan: I.TOKOH.raka.w }) + tombolOrang());
const tombolOrang = () => `<button class="bulat bOrang ${g.rahasiaBaru ? 'baru' : ''}" id="bOrang" aria-label="Buku Orang">${G.ikon('orang')}</button>`;
const WARNA = { ajar: '#ffd98a', riset: '#cdbff5', bimbing: '#bfe9dd', abdi: '#ffc9b0', adm: '#e3dccd', proyek: '#bfe0c9', rumah: '#ffc7dc', rehat: '#c6d7f7', bahasa: '#ffe08a', dis: '#cdbff5', promotor: '#bfe9dd', kerja: '#bfe0c9', teman: '#ffc9b0' };
function agenda() {
  g.fase = 'agenda'; musikMain(''); gambarMeja(); const bebas = I.slotBebas(g), ada = I.agendaAda(g); pilihan = pilihan.filter(k => ada.includes(k)).slice(0, bebas); const P = $('#papan'), sit = g.situasi.map(cariSituasi).filter(Boolean);
  const lihat = () => {
    const jml = {}; pilihan.forEach(k => { jml[k] = (jml[k] || 0) + 1; }); const n = g.naskah, tg = g.kirim.length, penuh = pilihan.length === bebas, ur = urutan(pilihan), t = pilihan.length ? I.taksir(g, pilihan, penuh) : null;
    app.querySelectorAll('.tk').forEach(e => { const k = e.dataset.k, v = t ? t[k] : 0, b = k === 'u' ? [.3, 2.5] : [1, 7], a = Math.abs(v); e.className = 'tk ' + (a < b[0] ? '' : v > 0 ? 'naik' : 'turun'); e.textContent = a < b[0] ? '' : (v > 0 ? '▲' : '▼').repeat(a >= b[1] ? 2 : 1); });
    const awam = I.pemula(g), bentrok = g.bentrok && sit.length > 1;
    P.classList.add('agd'); P.innerHTML = `${pilihan.length && S.tahu.agenda2 ? '' : !S.tahu.agenda2 ? `<div class="tuntun">Isi ${bebas} kegiatan untuk babak ini. Lihat kabarnya, perhatikan urutannya, dan panah di atas menunjukkan perkiraan akibatnya.</div>` : !awam && !S.tahu.lepas && !I.diS3(g) ? '<div class="tuntun">Mulai tahun kedua, penunjuknya dilepas. Baca kabarnya, lalu tentukan sendiri kegiatan yang menjawabnya.</div>' : ''}
    ${bentrok ? '<div class="btk">Semua datang bersamaan. Siapa yang menunggu?</div>' : ''}
    ${sit.map(q => { const kena = awam && pilihan.includes(q.g), n = I.butuhnya(g, q.id); return `<div class="sit ${!awam ? 'polos' : q.b ? 'awas' : 'untung'} ${kena ? 'kena' : ''}"><span class="kt" ${awam ? `style="background:${WARNA[q.g]}"` : ''}>${G.ikon(awam ? I.infoAgenda(g, q.g).ikon : 'kabar')}</span><span><b>${aman(I.isi(g, q.t))}</b> ${aman(I.isi(g, q.x))}</span>${awam ? `<em>${kena ? '✓' : q.b ? 'jangan terlewat' : 'peluang'}</em>` : n > 1 ? `<em>butuh ${n}×</em>` : ''}</div>`; }).join('')}
    ${g.janji.length || g.fokus || tg ? `<div class="ikat">${g.janji.map(q => `<span class="jj ${g.giliran + 1 >= q.batas ? 'mepet' : ''}">${G.ikon('janji')}${aman(q.t)} ${q.butuh > 1 ? `${q.ada}/${q.butuh}` : ''} · ${G.ikon(I.infoAgenda(g, q.g)?.ikon || 'obrol')}${q.batas - g.giliran <= 1 ? 'babak ini' : 's.d. ' + I.tenggat(g, q)}</span>`).join('')}${g.fokus && !I.diS3(g) ? `<span class="fk">${G.ikon('bendera')}${FOKUS[g.fokus].t} ${Math.round(Math.max(0, Math.min(1, FOKUS[g.fokus].isi(g))) * 100)}%</span>` : ''}${tg ? `<span class="tgk">${G.ikon('pena')}${tg} naskah menunggu kabar</span>` : ''}</div>` : ''}
    <div class="ags ${awam ? '' : 'padat'}">${ada.map(k => { const a = I.infoAgenda(g, k), pt = (awam && sit.some(q => q.g === k)) || g.janji.some(q => q.g === k); return `<button class="ag ${pt ? 'penting' : ''}" data-a="${k}"><span class="kt" style="background:${WARNA[k]}">${G.ikon(a.ikon)}</span><span><strong>${a.nama}</strong><small>${k === 'bahasa' ? `Siap ${Math.round(g.s3.bhs)}%` : k === 'adm' ? `Tumpukan ${Math.round(g.a)}%` : k === 'riset' && n ? `Naskah ${Math.round(n.prog)}%` : awam || I.diS3(g) ? a.ket : ''}</small></span>${jml[k] ? `<em>${jml[k]}</em>` : ''}</button>`; }).join('')}</div>
    <div class="kakiA"><div class="slot"><b class="${ur.length ? (ur[ur.length - 1].baik ? 'ya' : 'tdk') : ''}">${ur.length ? ur[ur.length - 1].t : penuh ? 'Siap dijalani' : `Pilih ${bebas - pilihan.length} kegiatan`}</b>${I.diS3(g) ? '' : g.jab.map(j => `<span class="s tt" title="${D.JABATAN[j.id].nama}" aria-label="Terisi: ${D.JABATAN[j.id].nama}">${G.ikon('topi')}</span>`).join('')}${[...Array(bebas)].map((_, i) => pilihan[i] ? `<button class="is ${ur.some(q => q.i === i && q.baik) ? 'kuat' : ur.some(q => q.i === i) ? 'berat' : ''}" data-x="${i}" aria-label="Hapus ${I.infoAgenda(g, pilihan[i]).nama}">${G.ikon(I.infoAgenda(g, pilihan[i]).ikon)}</button>` : '<span class="s"></span>').join('')}</div><div class="jln">${pilihan.length ? `<button class="bulat" id="bUlang" aria-label="Kosongkan agenda" title="Kosongkan agenda">${G.ikon('ulang')}</button>` : ''}<button class="tb" id="bJalan" ${penuh ? '' : 'disabled'}>Jalani babak ini</button></div></div>`;
    semua('[data-a]', e => { if (pilihan.length >= bebas) { bunyi('batal'); pesan('Agenda sudah penuh. Ketuk ikon di atas untuk mengganti.'); return; } pilihan.push(e.dataset.a); const kuat = urutan(pilihan).filter(q => q.i === pilihan.length - 1); bunyi(kuat.some(q => q.baik) ? 'naik' : kuat.length ? 'turun' : 'klik', { laju: 1 + pilihan.length * .08, v: .8 }); const y = P.scrollTop; lihat(); P.scrollTop = y; }, P);
    semua('[data-x]', e => { bunyi('batal'); pilihan.splice(+e.dataset.x, 1); const y = P.scrollTop; lihat(); P.scrollTop = y; }, P);
    bilaKlik($('#bUlang'), () => { bunyi('kertas'); pilihan = []; lihat(); }); bilaKlik($('#bJalan'), jalani);
  }; lihat();
}
async function jalani() {
  if (sibuk) return; sibuk = true; S.tahu.agenda2 = 1; if (!I.pemula(g) && !I.diS3(g)) S.tahu.lepas = 1; const ini = pilihan.slice(); pilihan = []; bunyi('kertas');
  const h = I.jalani(g, ini); simpanMain(); const P = $('#papan'); P.innerHTML = `<h2 class="tgh">${I.babak(g).nama}…</h2><div class="jalanPekan">${ini.map(k => `<div>${G.ikon(I.infoAgenda(g, k).ikon)}</div>`).join('')}</div>`;
  const bn = { riset: 'ketik', dis: 'ketik', adm: 'stempel', proyek: 'koin', kerja: 'koin', bimbing: 'chat', promotor: 'chat' }; let i = 0;
  for (const e of P.querySelectorAll('.jalanPekan div')) { if (layar !== 'main') return; e.classList.add('ya'); bunyi(bn[ini[i++]] || 'pilih', { v: .8 }); await tunggu(270); }
  await tunggu(260); sibuk = false; if (layar !== 'main') return; segarAtas(h.d); if (g.en < 22) { bunyi('jantung'); getar([40, 90, 40]); } catat('week', { semester: g.sem, jenjang: g.lv, jawab: g.cs.jawab }); if (g.kini.length) tampilKartu(true); else maju();
}
let kartuKini = null;
const gambarAdegan = (k, reaksi) => { const w = k.orang ? wujud(k.orang) : null; setPentas(G.adegan(k.tmp, w, reaksi || (k.rayakan ? 'senang' : 'biasa'), { waktu: waktuKini(), pemain: pemainKini(), ek: reaksi === 'senang' || k.rayakan ? 'senang' : k.id === 'sakit' ? 'tidur' : ekspresi() }) + (k.orang ? `<div class="nm">${aman(k.orang.nama)}<small>${aman(k.orang.ket)}</small></div>` : '')); };
function tampilKartu(baru) {
  const k = I.kartu(g); if (!k) { maju(); return; } kartuKini = k; musikMain(k.k === 'momen' ? 'sidang' : k.tmp); $('#papan').classList.remove('agd'); const P = $('#papan'), kb = g.kabar.length && baru ? `<div class="kabar">${g.kabar.map(x => `<p>${aman(x)}</p>`).join('')}</div>` : '';
  const pil = (abjad) => k.p.map((o, i) => `<button class="pil" data-i="${i}" ${o.kunci ? 'disabled' : ''}>${abjad ? `<span class="hr">${'ABCD'[i]}</span>` : ''}<span>${aman(o.label)}${o.kunci ? '<small>Terlalu lelah untuk ini</small>' : o.ket ? `<small>${aman(o.ket)}</small>` : ''}</span></button>`).join('');
  if (k.k === 'chat') {
    bunyi('chat'); getar(30); gambarMeja();
    P.innerHTML = `${kb}<div class="hp masuk"><div class="kpl"><span class="ft">${G.potretSvg(wujud(k.orang), 'biasa')}</span><span>${aman(k.orang.nama)}<small>${aman(k.orang.ket)}</small></span></div><div class="gb">${aman(k.x)}</div></div>${pil()}`;
  } else if (k.k === 'momen') {
    if (k.ronde === 1) { bunyi('stempel'); getar([30, 50, 90]); catat('big_moment', { id: k.id }); } else bunyi('jam'); gambarAdegan(k);
    P.innerHTML = `${kb}<div class="momen"><div class="mk"><span class="cap">Momen Besar</span><span class="rd">${[1, 2, 3].map(i => `<i class="${i < k.ronde ? 'lwt' : i === k.ronde ? 'ini' : ''}"></i>`).join('')}</span></div><h2>${aman(k.t)}</h2>${meter(k.rayu, k.skor)}</div><p class="crt masuk">${aman(k.x)}</p>${pil(1)}`;
  } else {
    bunyi(k.rayakan ? 'sukses' : k.id === 'sakit' ? 'jantung' : k.hasilMomen === 'kurang' ? 'gagal' : 'kertas'); if (k.rayakan) tirai(); gambarAdegan(k, k.hasilMomen === 'kurang' ? 'sedih' : null);
    P.innerHTML = `${kb}<h2 class="masuk">${aman(k.t)}</h2><p class="crt masuk">${aman(k.x)}</p>${k.momen ? '<button class="tb" data-i="0" id="bAkhirM">Lanjut</button>' : pil(k.id !== 'fokus')}`; bilaKlik($('#bAkhirM'), () => putuskan(0, k));
  }
  P.scrollTop = 0; semua('.pil', e => putuskan(+e.dataset.i, k), P);
}
const meter = (n, v) => `<div class="mtr"><span>${n}</span><i><b style="width:${Math.round(Math.max(.04, v) * 100)}%"></b></i></div>`;
const NAMA_D = { en: 'Energi', u: 'Uang', r: 'Relasi', p: 'Reputasi', sm: 'Semangat', a: 'Tumpukan', n: 'Naskah', k: 'Karya', d: 'Disertasi' };
const rincian = d => Object.entries(NAMA_D).filter(([q]) => Math.abs(d[q] || 0) >= (q === 'u' ? .1 : .6)).map(([q]) => { const v = d[q], baik = q === 'a' ? v < 0 : v > 0; return `<span class="${baik ? '' : 'neg'}">${NAMA_D[q]} ${v > 0 ? '+' : '-'}${q === 'u' ? rp(Math.abs(v)) : Math.max(1, Math.round(Math.abs(v))) + (q === 'n' || q === 'd' ? '%' : '')}</span>`; }).join('') + (Math.abs(d.dekat || 0) >= 2 ? `<span class="${d.dekat > 0 ? 'hati' : 'neg'}">${d.dekat > 0 ? '♥' : '♡'} ${aman(d.dekatNama)}</span>` : '');
function putuskan(i, k) {
  if (sibuk) return; const h = I.pilih(g, i); simpanMain(); const P = $('#papan'); catat('choice', { id: k.id, pilihan: i }); segarAtas(h.d); getar(18);
  const baruL = (g.lencanaBaru || []).splice(0); if (baruL.length) setTimeout(() => { pesan('Lencana: ' + D.LENCANA[baruL[0]][0], 2600); bunyi('koin'); }, 500);
  if (!h.teks) { bunyi('pilih'); maju(); return; }
  const jml = ['en', 'r', 'p', 'sm'].reduce((a, q) => a + (h.d[q] || 0), 0);
  if (h.chat) { bunyi('kirim'); $('.hp').insertAdjacentHTML('beforeend', `<div class="gb aku">${aman(k.p[i].label)}</div>`); setTimeout(() => { const e = $('.hp'); if (e && layar === 'main') { e.insertAdjacentHTML('beforeend', `<div class="gb">${aman(h.teks)}</div>`); bunyi('chat', { laju: 1.08 }); P.scrollTop = 9e3; } }, S.atur.ringan ? 0 : 520); }
  else if (h.momen) { bunyi(h.momen.nilai >= 2 ? 'naik' : h.momen.nilai > 0 ? 'pilih' : 'turun'); gambarAdegan(k, h.momen.nilai >= 2 ? 'senang' : h.momen.nilai > 0 ? null : 'kaget'); $('.mtr b').style.width = Math.max(4, h.momen.skor * 100) + '%'; if (h.momen.nilai >= 3) getar([20, 40, 60]); }
  else { bunyi(h.gagal ? 'gagal' : jml >= 0 ? 'naik' : 'turun'); if (k.orang) gambarAdegan(k, h.gagal ? 'kaget' : (h.d.dekat || 0) >= 2 ? 'senang' : (h.d.dekat || 0) < 0 ? 'sedih' : null); }
  P.querySelectorAll('.pil,.crt,.kabar').forEach(e => e.remove());
  P.insertAdjacentHTML('beforeend', `${h.chat ? '' : `<div class="hasil masuk ${h.gagal ? 'gg' : ''}">${aman(h.teks)}</div>`}${h.janji ? `<div class="janjiB masuk">${G.ikon('janji')}<span><b>Anda berjanji: ${aman(h.janji.t)}.</b> ${h.janji.butuh > 1 ? h.janji.butuh + ' kali ' : ''}${I.infoAgenda(g, h.janji.g).nama.toLowerCase()}, paling lambat ${I.tenggat(g, h.janji)}.</span></div>` : ''}<div class="dls">${rincian(h.d)}</div><button class="tb" id="bLanjut">${h.momen && h.momen.ronde < 3 ? 'Ronde berikutnya' : 'Lanjut'}</button>`); P.scrollTop = 0;
  bilaKlik($('#bLanjut'), () => { bunyi('klik'); maju(); });
}
// jeda antarbabak: kalender dibalik, bisa diketuk untuk dilewati
function lompat(kecil, besar, tanggal, lama = 1250, ket = '') {
  document.querySelectorAll('.lompat').forEach(e => e.remove()); if (S.atur.ringan) return; const e = document.createElement('div'); e.className = 'lompat'; e.innerHTML = `<div class="kld" aria-hidden="true"><i></i><b>${tanggal}</b></div><p>${kecil}</p><h2>${besar}</h2>${ket ? `<p class="kt2">${ket}</p>` : ''}`; app.appendChild(e); bunyi('kertas', { v: .7 });
  const hapus1 = () => { if (!e.isConnected || e.classList.contains('usai')) return; e.classList.add('usai'); setTimeout(() => e.remove(), 220); }; e.addEventListener('click', hapus1); setTimeout(hapus1, lama);
}
// berpindah semester, dengan pengingat umur setiap tahun baru
function gantiSemester(f) {
  const a = g.sem; f(); simpanMain(); mainkan(); if (g.sem === a || !['kartu', 'agenda'].includes(g.fase)) return; const K = g.kel, u = [[K.anak, 'Banyu'], [K.anak2, 'Laras']].filter(x => x[0] >= 1).map(x => `${x[1]} ${Math.floor(x[0])} tahun`);
  if (I.diS3(g)) lompat('Studi S3', 'Semester ' + g.s3.sem, '1', 1500, `Umur ${I.umur(g)}`); else if (g.sem % 2) lompat('Satu tahun lagi lewat', thn(g), I.umur(g), 2100, `Umur Anda ${I.umur(g)}${u.length ? ', ' + u.join(', ') : ''}`); else lompat(thn(g), 'Semester Genap', '1', 1300);
}
function maju() { const f = I.lanjut(g); if (f === 'agenda') g.kabar = []; simpanMain(); if (f === 'kartu') { tampilKartu(); return; } if (f === 'agenda') { if (layar !== 'main') layarMain(); else { segarAtas(); agenda(); $('#papan').scrollTop = 0; } if (g.pk > 0) lompat(I.diS3(g) ? 'Sebulan kemudian' : 'Tiga pekan kemudian', I.babak(g).nama, I.babak(g).pekan); return; } mainkan(); }

function perjalanan() {
  const n = I.syaratNaik(g), s3 = I.diS3(g);
  buka(`${G.bingkai(G.isiBingkai(pemainKini(), 'biasa', g.lv === 4), 'kecil samar' + g.lv)}<h2>${D.JENJANG[g.lv].nama}</h2>${s3 ? `<p class="tgh">Anda sedang menempuh S3. Kenaikan jenjang berlanjut sesudah lulus.</p><div class="syr"><div>Disertasi ${Math.round(g.s3.dis)}%<i><b style="width:${g.s3.dis}%"></b></i></div></div>` : n ? `<p class="tgh">Menuju <b>${n.j.nama}</b></p><div class="syr">${n.l.map(x => `<div class="${x.ok ? 'ok' : ''}">${x.ok ? '✓ ' : ''}${x.t}<i><b style="width:${Math.round(Math.min(1, x.isi) * 100)}%"></b></i></div>`).join('')}</div><p class="tgh" style="font-size:14.5px">Kenaikan diperiksa di akhir semester.${g.lama ? '' : ` Bingkai itu menunggu sampai tahun ke-${I.tahun(g.batas)}.`}</p>` : '<p class="tgh">Anda sudah sampai di jenjang tertinggi.</p>'}
  ${g.jab.length && !s3 ? `<div class="kabar">${g.jab.map(j => `${D.JABATAN[j.id].nama}: sisa ${I.lamaTahun(j.sisa)} tahun`).join('<br>')}</div>` : ''}<p style="font-size:14.5px">Penghasilan ${rp(I.gaji(g))}, pengeluaran ${rp(I.biaya(g))} per babak. Karya terbit: ${g.terbit.length}.</p><div class="dua"><button class="tb kecil ungu" id="bT">Tutup</button><button class="tb kecil putih" id="bO">Buku Orang</button></div>`); bilaKlik($('#bT'), () => { bunyi('klik'); tutup(); }); bilaKlik($('#bO'), () => { bunyi('kertas'); tutup(); bukuOrang(mainkan); });
}
function jeda() { if (layar !== 'main' && !['cermin', 'naik', 'puncak'].includes(layar)) return beranda(); bunyi('klik'); tanya('Jeda', 'Progres tersimpan otomatis.', [['Lanjut main', '', null], ['Buku Orang', 'teal', () => bukuOrang(mainkan)], ['Pengaturan', 'putih', () => pengaturan(mainkan)], ['Mulai kisah baru', 'putih', ulangKisah], ['Ke beranda', 'ungu', () => { simpanMain(); beranda(); }]]); }
function ulangKisah() {
  const m = S.main || g; tanya('Mulai kisah baru?', `Kisah ${aman(m.nama)}, ${D.JENJANG[m.lv].pendek}, tahun ke-${I.tahun(m)}, akan berakhir. Koleksi tetap tersimpan.`, [['Batal', '', null], ['Pakai tokoh yang sama', 'teal', () => { pilihMode(); buatBaru.jk = m.jk; buatBaru.nama = m.nama; buatBaru.av = m.av ? { ...m.av } : { ...G.AV_LAMA[m.jk][m.tokoh || 0] }; pilihKerja(); }], ['Racik tokoh baru', 'putih', () => { pilihMode(); buatBaru.av = G.avAcak(buatBaru.jk); buatBaru.nama = ''; pilihKerja(); }]]);
}

// ---------- Buku Orang ----------
function bukuOrang(balik) {
  g.rahasiaBaru = 0; simpanMain(); const K = { ...g.dekat }, rumah = ['pas', 'anak', 'adik', 'ibu'].filter(k => K[k] !== undefined && (k !== 'pas' || g.kel.pas || g.flag.kenal)), mhs = Object.entries(g.mhs).map(([p, m]) => m.i ? p + m.i : p).filter(k => k !== 'fikri' || g.pernah.includes('fikri1')), al = g.alumni.map(a => a.k).filter(k => k !== 'nabila' || !g.pernah.includes('nabila3')).reverse(), kampus = ['raka', 'laksmi', 'harun', 'wening', 'jaya', 'dina', 'mitra', 'promotor', 'teman', ...(g.pernah.includes('nabila3') ? ['nabila'] : [])].filter(k => K[k] !== undefined && (k !== 'dina' || g.pernah.includes('dosenBaru')));
  const kartu = k => { const o = I.orang(g, k), v = dekat(g, k); return `<button class="or" data-o="${k}"><span class="ft">${G.potretSvg(wujud(o), v >= 60 ? 'senang' : 'biasa')}</span><span><b>${aman(o.nama)}</b><small>${aman(o.ket)}</small><i class="hb"><b style="width:${Math.max(3, v)}%"></b></i></span></button>`; };
  const bag = (t, l) => l.length ? `<h2 class="jdl">${t}</h2><div class="ors">${l.map(kartu).join('')}</div>` : '';
  ganti('orang', `<div class="layar"><div class="isi">${kepala('Buku Orang')}<p>Kedekatan tumbuh dari pilihan Anda. Di tingkat 45 dan 75 ada rahasia yang terbuka, dan di tingkat 60 mereka mulai membantu.</p>${bag('Di rumah', rumah)}${bag('Di kampus', kampus)}${bag('Mahasiswa sekarang', mhs)}${bag(`Alumni (${al.length})`, al)}</div></div>`); kembaliKe(balik);
  semua('[data-o]', e => { bunyi('klik'); const k = e.dataset.o, o = I.orang(g, k), v = dekat(g, k), m = uraiMhs(k), R = RAHASIA[m ? 'mhs' : k] || [], kn = (g.kenang[k] || []).slice().reverse(), T = t => aman(I.isi(g, t, { key: k }));
    buka(`<div class="wj">${G.potretSvg(wujud(o), v >= 60 ? 'senang' : 'biasa', 'hidup')}</div><h2>${aman(o.nama)}</h2><p class="tgh">${aman(o.ket)}${m && !o.alumni ? `, semester ${I.umurMhs(g, m.p)}` : ''}</p><i class="hb bsr"><b style="width:${Math.max(3, v)}%"></b></i>${BANTUAN[k] ? `<p class="bt ${v >= 60 ? 'ya' : ''}">${v >= 60 ? '✓ ' : ''}${BANTUAN[k]}${v >= 60 ? '' : ' (kedekatan 60)'}</p>` : ''}${R.map((t, i) => v >= [45, 75][i] ? `<p class="rhs">${T(t)}</p>` : `<p class="rhs kc">${G.ikon('kunci')} Rahasia di kedekatan ${[45, 75][i]}</p>`).join('')}${kn.length ? `<h3>Kenangan</h3>${kn.map(([sm, j, l]) => `<p class="kn"><b>${thn(sm)}, ${aman(j)}.</b> ${aman(l)}</p>`).join('')}` : ''}<button class="tb kecil ungu" id="bT">Tutup</button>`); bilaKlik($('#bT'), () => { bunyi('klik'); tutup(); }); });
}

// ---------- akhir semester ----------
function cermin() {
  const L = g.laporan; aksiKembali = jeda; A.suasana(false); A.musik(I.diS3(g) ? 'salju' : 'malam'); bunyi('kertas'); const t = L.tag.slice(0, 3), d = (k) => Math.round(L.akhir[k] - L.awal[k]);
  ganti('cermin', `<div class="layar cermin"><div class="isi"><h1>Cermin Semester</h1><p class="tgh">${L.s3 ? 'Masa studi S3' : `${thn(L.sem)} · ${L.sem % 2 ? 'Ganjil' : 'Genap'}`} · umur ${I.umur(g, L.sem)}</p><div class="lembar" style="margin-top:12px"><div style="width:130px;margin:0 auto 6px">${G.potretSvg(pemainKini(), ekspresi())}</div><p class="kutip">${aman(L.kata)}</p>
  <div class="angka3"><div><b>${L.terbit}</b>karya terbit</div><div><b>${d('r') > 0 ? '+' : ''}${d('r')}</b>relasi</div><div><b>${d('p') > 0 ? '+' : ''}${d('p')}</b>reputasi</div></div></div>
  <div class="lembar">${t.length ? `<h3 style="font-size:20px;margin-bottom:8px">Yang paling sering Anda pilih</h3>${t.map(([k, n]) => `<p style="font-weight:700">${n}× ${D.TAG[k] || k}</p>`).join('')}` : '<p>Semester yang tenang.</p>'}${L.naskah && L.naskah.nyata > L.naskah.kira ? `<p style="margin-top:10px">Naskah: Anda kira ${L.naskah.kira * 3} pekan, kenyataannya ${L.naskah.nyata * 3}.</p>` : ''}${L.fokus ? `<p class="fkh ${L.fokus.ok ? 'ya' : ''}">${L.fokus.ok ? '✓ Fokus tercapai' : 'Fokus belum tercapai'}: ${L.fokus.t}</p>` : ''}${!L.s3 && L.ajar < 2 ? '<p style="margin-top:10px">Kelas jarang disiapkan semester ini. Mahasiswa menyadarinya, reputasi sedikit turun.</p>' : ''}</div>
  ${L.cuplik ? `<div class="cuplik"><small>Semester depan</small><p>${aman(L.cuplik)}</p></div>` : ''}<div class="dua"><button class="tb teal" id="bBagi">Bagikan</button><button class="tb" id="bLan">Lanjut</button></div></div></div>`);
  bilaKlik($('#bLan'), () => { bunyi('pilih'); const t2 = () => gantiSemester(() => I.sesudahCermin(g)); L.tipe && !g.flag.tipeLihat ? tipeDosen(() => { g.flag.tipeLihat = 1; t2(); }) : t2(); }); bilaKlik($('#bBagi'), () => bagikan({ sub: `Cermin semester · ${g.nama}, tahun ke-${I.tahun(L.sem)}`, judul: D.JENJANG[g.lv].nama, kata: L.kata, tmp: 'malam', eks: ekspresi(), angka: t.length ? t.map(([k, n]) => [({ tolong: 'menolong', diri: 'jaga diri', rumah: 'keluarga', ambisi: 'kejar target', jujur: 'terus terang', tolak: 'berkata tidak', uang: 'cari uang', ajar: 'mahasiswa', tunda: 'menunda' })[k], n + '×']) : null, ajakan: 'Bagaimana semestermu?' }, 'cermin', `Cermin semesterku di Orang Kampus: “${L.kata}”`));
}
function naik() {
  const j = D.JENJANG[g.lv]; aksiKembali = jeda; A.suasana(false); A.musik('rayakan'); bunyi('sukses'); getar([40, 60, 120]); tirai(); catat('promotion', { jenjang: g.lv, semester: g.sem });
  const K = ['', 'SK itu tipis, tetapi Anda membacanya sambil berdiri. Pak Jaya sudah mengganti papan nama di pintu sebelum Anda sempat meminta.', 'Raka menaruh gorengan di meja Anda dengan lilin menancap di tahu isi. “Lektor,” katanya, “tetap harus bayar kas.”', 'Bu Laksmi mengirim pesan satu kalimat: “Sekarang giliranmu menjaga yang muda.”', 'Nama Anda dibacakan pelan, lengkap, di ruangan yang penuh. Di pintu, seseorang masih memegang kunci tanpa gantungan.'][g.lv];
  ganti('naik', `<div class="layar"><div class="isi"><div class="panggung pg">${G.adegan('wisuda', null, '', { pemain: pemainKini(), ek: 'senang', toga: g.lv === 4 })}</div><p class="tgh" style="font-weight:700">Naik jenjang · tahun ke-${I.tahun(g)}, umur ${I.umur(g)}</p><h1 class="tgh" style="font-size:42px;color:var(--ungu);margin-bottom:12px">${j.nama}</h1><div class="bkB">${G.bingkai(G.isiBingkai(pemainKini(), 'biasa', g.lv === 4), 'samar' + g.lv + ' jelas')}<p>${['', 'Bayangan di bingkai itu mulai berbentuk.', 'Garis wajahnya mulai kelihatan.', 'Hampir jelas. Tinggal satu langkah lagi.', 'Wajah di bingkai itu milik Anda.'][g.lv]}</p></div><div class="lembar"><p style="font-size:18px">${K}</p></div><div class="dua"><button class="tb teal" id="bBagi">Bagikan</button><button class="tb" id="bLan">Lanjut</button></div></div></div>`);
  bilaKlik($('#bLan'), () => { bunyi('pilih'); gantiSemester(() => I.semesterBaru(g)); }); bilaKlik($('#bBagi'), () => bagikan({ sub: `Naik jenjang · Tahun ke-${I.tahun(g)}`, judul: `${g.nama}, ${j.nama}`, kata: K, tmp: 'wisuda', toga: g.lv === 4, angka: [['tahun', I.tahun(g)], ['karya', g.karya], ['relasi', Math.round(g.r)]], ajakan: 'Bisa lebih cepat dariku?' }, 'naik', `Aku naik jadi ${j.nama} di Orang Kampus, tahun ke-${I.tahun(g)}. Kamu sampai mana?`));
}
// ---------- tipe dosen: hasil pertama yang bisa dibagikan, di akhir tahun pertama ----------
function tipeDosen(lanjut) {
  const id = g.tipe, T = TIPE[id], baru = !S.tipe[id]; S.tipe[id] = 1; simpan(); catat('type_result', { tipe: id }); A.musik('rayakan'); bunyi('sukses'); tirai(); aksiKembali = jeda;
  ganti('tipe', `<div class="layar"><div class="isi"><p class="tgh" style="font-weight:700">Setahun sudah lewat. Kata orang kampus, Anda…</p><h1 class="tgh tpj" style="color:${T.warna}">${T.nama}</h1><div class="tpg" style="background:${T.warna}">${G.potretSvg(pemainKini(), 'senang', 'hidup')}<span class="bulat">${G.ikon(T.ikon)}</span></div><div class="lembar"><p style="font-size:18px">${T.ket}</p><p class="kutip" style="margin-top:12px">${T.kata}</p><p class="tgh" style="font-size:14px">di grup mahasiswa</p><div class="kl"><div><small>Kekuatan</small><b>${T.kuat}</b></div><div><small>Kelemahan</small><b>${T.lemah}</b></div></div></div><div style="display:grid;gap:14px"><button class="tb teal" id="bBagi">Bagikan tipeku<small>${baru ? `${Object.keys(S.tipe).length} dari ${Object.keys(TIPE).length} tipe ditemukan` : 'Kamu tipe dosen apa?'}</small></button><button class="tb" id="bLan">Lanjut ke tahun kedua</button></div></div></div>`);
  bilaKlik($('#bLan'), () => { bunyi('pilih'); lanjut(); }); bilaKlik($('#bBagi'), () => bagikan({ sub: 'Kata orang kampus, aku…', judul: T.nama, kata: `${T.ket} ${T.kata}`, tmp: 'koridor', eks: 'senang', warna: T.warna, angka: [['kekuatan', T.kuat], ['kelemahan', T.lemah]], ajakan: 'Kamu tipe dosen apa?' }, 'tipe', `Di Orang Kampus aku ${T.nama}. Kamu tipe dosen apa?`));
}
// ---------- ruang orasi: kursi terisi oleh orang yang pernah dirawat ----------
function ruangOrasi(lanjut) {
  const gb = g.lv === 4 && !g.purna, K = kursi(g, k => { const o = I.orang(g, k); return o && o.nama; }), hadirin = K.l.map((x, i) => ({ ...x, i })); aksiKembali = null; A.suasana(false); A.musik('malam');
  // yang datang dan yang kosong dicampur, supaya kursi kosongnya terasa di antara orang
  const urut = hadirin.slice().sort((a, b) => ((a.i * 7) % 12) - ((b.i * 7) % 12)), pn = K.isi >= 9 ? 'Ruangan ini hampir tidak cukup.' : K.isi >= 6 ? 'Lebih banyak yang datang daripada yang Anda kira.' : K.isi >= 3 ? 'Tidak semua kursi terisi. Anda tahu persis kenapa.' : 'Ruangannya luas sekali.'; if (K.isi >= 9 && !S.lencana.includes('penuh')) { S.lencana.push('penuh'); g.lencana.push('penuh'); }
  ganti('ruang', `<div class="layar rg"><div class="isi"><h1 class="tgh">${gb ? 'Sesudah orasi' : 'Hari terakhir'}</h1><p class="tgh">${gb ? 'Anda turun dari mimbar, lalu menatap deretan kursi di depan Anda.' : 'Mbak Wening menyiapkan ruang kelas terbesar. Anda melihat siapa saja yang datang.'}</p><div class="krs">${urut.map((x, n) => { const o = I.orang(g, x.k); return `<button class="kr ${x.isi ? 'isi1' : 'ksg'}" data-n="${n}" style="--t:${n * (S.atur.ringan ? 0 : 260)}ms"><span class="sd"></span>${x.isi ? `<span class="org">${G.potretSvg(wujud(o), 'senang')}</span>` : ''}<b>${aman(o.nama)}</b></button>`; }).join('')}</div><div class="lembar" id="krt"><p class="tgh" style="font-size:18px"><b>${K.isi} dari ${K.total} kursi terisi.</b> ${pn}</p><p class="tgh" style="font-size:14.5px">Ketuk kursi untuk mengingat ceritanya.</p></div><div class="dua"><button class="tb teal" id="bBagi">Bagikan</button><button class="tb" id="bLan">Lanjut</button></div></div></div>`);
  if (!S.atur.ringan) urut.forEach((x, n) => { if (x.isi) setTimeout(() => { if (layar === 'ruang') bunyi('pilih', { v: .5, laju: .9 + n * .03 }); }, 300 + n * 260); }); catat('hall', { terisi: K.isi, total: K.total });
  semua('.kr', (e, n) => { bunyi('klik'); const x = urut[n], o = I.orang(g, x.k), kn = x.kn; app.querySelectorAll('.kr').forEach(b => b.classList.toggle('pl', b === e)); $('#krt').innerHTML = `<p style="font-size:17px"><b>${x.isi ? aman(o.nama) : `Kursi ${aman(o.nama)}`}</b>, ${aman(o.ket)}. ${x.isi ? '' : 'Undangannya sampai. Kursinya tetap kosong.'}</p>${kn ? `<p style="font-size:16px;margin-top:6px">${thn(kn[0])}, ${aman(String(kn[1]).replace(/[“”]/g, ''))}. Waktu itu Anda memilih: “${aman(String(kn[2]).replace(/[“”]/g, ''))}”</p>` : `<p style="font-size:16px;margin-top:6px">${x.isi ? 'Tidak ada satu peristiwa besar. Hanya bertahun-tahun yang ramah.' : 'Anda mencoba mengingat percakapan terakhir kalian, dan tidak menemukannya.'}</p>`}`; });
  bilaKlik($('#bLan'), () => { bunyi('pilih'); lanjut(); }); bilaKlik($('#bBagi'), () => bagikan({ sub: gb ? 'Hari pengukuhanku' : 'Hari terakhirku mengajar', judul: `${K.isi} dari ${K.total} kursi terisi`, kata: `${pn} Yang datang adalah orang-orang yang dulu pernah kutunggu.`, tmp: 'wisuda', toga: g.lv === 4, eks: K.isi >= 6 ? 'senang' : 'sedih', angka: [['datang', K.isi], ['kosong', K.total - K.isi]], ajakan: 'Siapa yang datang untukmu?' }, 'kursi', `${K.isi} dari ${K.total} kursi terisi di hari terbesarku di Orang Kampus. Siapa yang datang untukmu?`));
}
const EKS_AKHIR = { kursi: 'sedih', dirindukan: 'senang', seimbang: 'senang' };
function puncak() {
  if (!g.flag.ruang) { ruangOrasi(() => { g.flag.ruang = 1; simpanMain(); puncak(); }); return; }
  aksiKembali = jeda; A.suasana(false); A.musik('rayakan'); const e = EKS_AKHIR[I.akhirKarier(g)] || 'biasa'; ganti('puncak', `<div class="layar"><div class="isi"><h1 class="tgh" style="font-size:32px;margin:6px 0 14px">Bingkai itu terisi</h1>${G.bingkai(G.isiBingkai(pemainKini(), e, true), 'besar samar4')}<div class="lembar" style="margin-top:16px"><p style="font-size:18px">Tahun ke-${I.tahun(g)}, umur ${I.umur(g)}. Pak Harun meluruskan bingkainya sedikit, lalu mundur dua langkah. Mau menutup kisah di sini, atau masih ada kelas yang ingin Anda ajar?</p></div>${g.surat ? `<div class="srt"><small>Ditulis umur ${g.umur0}, di hari pertama</small><p>“${aman(g.surat)}”</p></div>` : ''}<div style="display:grid;gap:14px"><button class="tb" id="bA">Tutup kisah ini</button><button class="tb teal" id="bC">Tantang teman<small>“Aku mengisi bingkainya di tahun ke-${I.tahun(g)}. Kamu?”</small></button><button class="tb ungu" id="bB">Terus mengabdi<small>Sampai masa purnatugas</small></button></div></div></div>`);
  bilaKlik($('#bA'), () => { I.tamat(g, I.akhirKarier(g)); akhir(); }); bilaKlik($('#bB'), () => { bunyi('pilih'); gantiSemester(() => I.mengabdiTerus(g)); });
  bilaKlik($('#bC'), () => bagikan({ bingkai: 1, eks: e, toga: true, sub: 'Bingkai kosong itu akhirnya terisi', judul: `${g.nama}, tahun ke-${I.tahun(g)}`, kata: 'Dari kunci tanpa gantungan sampai dinding para guru besar.', angka: [['tahun', I.tahun(g)], ['karya', g.karya], ['relasi', Math.round(g.r)]], ajakan: `Aku tahun ke-${I.tahun(g)}. Kamu?` }, 'bingkai', `Aku mengisi bingkai guru besar di Orang Kampus pada tahun ke-${I.tahun(g)}. Kamu bisa lebih cepat?`));
}
function akhir() {
  if (!g.flag.ruang && !['rehat', 'jalanBaru'].includes(g.akhir)) { ruangOrasi(() => { g.flag.ruang = 1; akhir(); }); return; }
  const a = D.AKHIR[g.akhir], baru = !S.akhir[g.akhir]; S.akhir[g.akhir] = 1; aksiKembali = beranda; A.suasana(false); A.musik(g.lv === 4 ? 'rayakan' : 'malam'); bunyi('sukses'); if (g.lv === 4) tirai(); catat('ending', { akhir: g.akhir, semester: g.sem, jenjang: g.lv }); simpanMain();
  const t = Object.entries(g.tag).sort((x, y) => y[1] - x[1])[0];
  ganti('akhir', `<div class="layar"><div class="isi"><div class="panggung pg">${G.adegan(g.akhir === 'jalanBaru' ? 'kafe' : g.akhir === 'rehat' ? 'luar' : g.lv === 4 ? 'wisuda' : 'koridor', null, '', { pemain: pemainKini(), ek: 'senang', toga: g.lv === 4, waktu: 'sore' })}</div><p class="tgh" style="font-weight:700">${g.purna ? 'Bertahun-tahun kemudian, umur 65' : `Akhir kisah, umur ${I.umur(g)}`} ${baru ? '<span class="cap">Baru</span>' : ''}</p><h1 class="tgh" style="font-size:32px;color:var(--ungu);margin:4px 0 12px">${a.nama}</h1><div class="lembar"><p style="font-size:18px">${a.ket}</p><div class="angka3"><div><b>${I.tahun(g)}</b>tahun</div><div><b>${g.karya}</b>karya</div><div><b>${Math.round(g.r)}</b>relasi</div></div>${t ? `<p class="tgh" style="margin-top:12px;font-weight:700">${t[1]} kali Anda ${D.TAG[t[0]].replace('berkata', 'memilih berkata')}.</p>` : ''}</div>
  ${g.tipe ? (t2 => `<div class="lembar tpk" style="border-color:var(--o)"><span class="bulat" style="background:${TIPE[t2].warna};color:#fff">${G.ikon(TIPE[t2].ikon)}</span><span><small>Dikenang sebagai</small><h3>${TIPE[t2].nama}</h3>${t2 !== g.tipe ? `<p>Di tahun pertama: ${TIPE[g.tipe].nama}</p>` : '<p>Sama seperti di tahun pertama.</p>'}</span></div>`)(hitungTipe(g)) : ''}${g.surat ? `<div class="srt"><small>Ditulis umur ${g.umur0}, di hari pertama</small><p>“${aman(g.surat)}”</p></div>` : ''}
  <div style="display:grid;gap:14px"><button class="tb teal" id="bBagi">Bagikan akhir kisahku</button><button class="tb" id="bU">Mulai kisah baru<small>${Object.keys(S.akhir).length} dari ${Object.keys(D.AKHIR).length} akhir ditemukan</small></button><button class="tb putih" id="bH">Ke beranda</button></div></div></div>`);
  bilaKlik($('#bU'), () => { bunyi('pilih'); pilihMode(); }); bilaKlik($('#bH'), () => { bunyi('klik'); beranda(); });
  bilaKlik($('#bBagi'), () => bagikan({ sub: `Akhir kisah ${g.nama}`, judul: a.nama, kata: a.ket, tmp: g.lv === 4 ? 'wisuda' : 'koridor', toga: g.lv === 4, angka: [['tahun', I.tahun(g)], ['karya', g.karya], ['relasi', Math.round(g.r)]], ajakan: 'Akhir kisahmu apa?' }, 'akhir', `Akhir kisahku di Orang Kampus: ${a.nama}. Kamu?`));
}

// ---------- Kasus Hari Ini ----------
const HURUF = 'ABC';
function harian(tgl) {
  A.suasana(false); A.musik('kerja'); const k = kasusTanggal(tgl), pil = S.harian[tgl], tm = ['luar', 'ruang', 'kelas', 'koridor', 'kafe', 'rapat', 'malam'][k.no % 7], tantang = teman && teman.tgl === tgl ? teman : null;
  ganti('harian', `<div class="layar"><div class="isi">${kepala('Kasus Hari Ini')}<div class="panggung pg">${G.adegan(tm, G.PEMAIN[k.no % 2 ? 'l' : 'p'][k.no % 3], 'biasa')}</div>${tantang && pil === undefined ? `<div class="tuntun" style="margin-bottom:12px">${aman(tantang.dari)} sudah memutuskan. Sekarang giliran Anda, lalu bandingkan.</div>` : ''}<p style="font-weight:700">Kasus nomor ${k.no}</p><h2 style="font-size:27px;margin-bottom:8px">${k.t}</h2><p style="font-size:18px;margin-bottom:16px">${aman(k.x)}</p><div id="kk" style="display:grid;gap:11px"></div></div></div>`);
  kembaliKe(beranda); const K = $('#kk');
  const hasil = i => {
    const [l, a, b, gy] = k.p[i], G1 = GAYA[gy], sel = Object.keys(S.harian).length, hit = {}; for (const [t, p] of Object.entries(S.harian)) { const q = kasusTanggal(t).p[p][3]; hit[q] = (hit[q] || 0) + 1; } const sering = Object.entries(hit).sort((x, y) => y[1] - x[1])[0];
    K.innerHTML = `<div class="lembar masuk" style="margin:0"><p style="font-weight:700">Pilihan Anda: ${l}</p><p style="font-size:17px;margin-top:8px"><b>Hari itu.</b> ${a}</p><p style="font-size:17px;margin-top:8px"><b>Setahun kemudian.</b> ${b}</p></div><div class="lembar" style="margin:0;background:${G1.warna};color:#fff;text-align:center"><p style="font-weight:700">Hari ini Anda</p><h2 style="font-size:30px;text-shadow:0 2px 0 rgba(42,26,62,.4)">${G1.nama}</h2><p style="font-weight:700">${G1.ket}</p></div>
    ${tantang ? `<div class="lembar" style="margin:0"><p style="font-size:17px"><b>${aman(tantang.dari)}</b> memilih ${HURUF[tantang.p]}: ${k.p[tantang.p][0]}. ${tantang.p === i ? 'Kalian sepikiran!' : `Beda jalan: ${GAYA[k.p[tantang.p][3]].nama} dan ${G1.nama}.`}</p></div>` : ''}<p class="tgh" style="font-weight:700">${sel} kasus diputuskan${sel >= 3 ? ` · paling sering ${GAYA[sering[0]].nama}` : ''}</p>
    <button class="tb teal" id="bBagi">Bagikan & tantang teman</button><button class="tb putih kecil" id="bH">${S.main ? 'Kembali ke beranda' : 'Coba mode kisah'}</button><p class="tgh" style="font-size:14.5px">Kasus baru setiap pukul 00.00 WITA.</p>`;
    bilaKlik($('#bBagi'), () => { const u = `${D.CONFIG.alamat}?kasus=${tgl}&p=${i}&dari=${encodeURIComponent(S.nama || 'Temanmu')}`; bagikan({ sub: `Kasus Hari Ini nomor ${k.no}`, judul: k.t, kata: k.x, pilihan: k.p.map((o, n) => [o[0], n === i]), tmp: tm, pemain: G.PEMAIN[k.no % 2 ? 'l' : 'p'][k.no % 3], eks: 'biasa', warna: G1.warna, ajakan: `Aku ${G1.nama}. Kamu?` }, 'harian', `Kasus Hari Ini di Orang Kampus: ${k.t}. Aku ${G1.nama}. Kamu pilih apa?`, u); });
    bilaKlik($('#bH'), () => { bunyi('klik'); S.main ? beranda() : pilihMode(); });
  };
  if (pil !== undefined) { hasil(pil); return; }
  K.innerHTML = k.p.map((o, i) => `<button class="pil" data-i="${i}"><span class="hr">${HURUF[i]}</span><span>${o[0]}</span></button>`).join('');
  semua('.pil', e => { const i = +e.dataset.i; bunyi('stempel'); getar(30); S.harian[tgl] = i; if (Object.keys(S.harian).length >= 7 && !S.lencana.includes('kasus7')) { S.lencana.push('kasus7'); pesan('Lencana: Tujuh Kasus'); } simpan(); catat('daily_case', { nomor: k.no, pilihan: i }); hasil(i); }, K);
}

// ---------- bagikan ----------
async function bagikan(d, jenis, teks, tautan = D.CONFIG.alamat) {
  bunyi('klik'); buka('<h2>Menyiapkan kartu…</h2>'); let bl = null;
  try { bl = await buatKartu({ pemain: g ? pemainKini() : S.av ? G.dariAv(S.av.jk, S.av) : G.PEMAIN.l[0], ...d }); } catch (e) { /* tetap bisa membagikan tautan */ }
  if (lapis.hidden) return; const nama = `Orang-Kampus-${jenis}.png`, file = bl && window.File ? new File([bl], nama, { type: 'image/png' }) : null, bisa = file && navigator.canShare && navigator.canShare({ files: [file] }), url = bl ? URL.createObjectURL(bl) : '';
  buka(`<h2>Bagikan</h2>${url ? `<img src="${url}" alt="Kartu Orang Kampus">` : ''}${bisa || navigator.share ? '<button class="tb teal" id="s1">Bagikan</button>' : ''}<div class="dua">${url ? '<button class="tb kecil ungu" id="s2">Simpan gambar</button>' : ''}<button class="tb kecil putih" id="s3">Salin tautan</button></div><button class="tb kecil putih" id="s4">Tutup</button>`); catat('share_open', { jenis });
  bilaKlik($('#s1'), async () => { try { await navigator.share(bisa ? { files: [file], text: `${teks} ${tautan}` } : { title: 'Orang Kampus', text: teks, url: tautan }); catat('share_done', { jenis }); } catch (e) { if (e && e.name !== 'AbortError') pesan('Belum bisa membagikan. Coba simpan gambarnya.'); } });
  bilaKlik($('#s2'), () => { const a = document.createElement('a'); a.href = url; a.download = nama; document.body.appendChild(a); a.click(); a.remove(); pesan('Gambar disimpan.'); catat('share_save', { jenis }); });
  bilaKlik($('#s3'), async () => { pesan(await salin(`${teks} ${tautan}`) ? 'Tautan disalin.' : tautan, 3500); }); bilaKlik($('#s4'), tutup);
}
const bagikanGame = () => bagikan({ sub: 'Simulator kehidupan kampus', judul: 'Coba jadi dosenmu', kata: 'Revisi, rapat, chat jam sebelas malam, dan orang rumah yang menunggu. Yakin masih mau marah chat-mu nggak dibalas?', tmp: 'malam', eks: 'lelah', ajakan: 'Main gratis di HP' }, 'game', 'Coba jadi dosenmu di Orang Kampus. Yakin masih mau marah chat-mu nggak dibalas?');

// ---------- koleksi, cara main, pengaturan ----------
function koleksi() {
  const a = Object.entries(D.AKHIR), l = Object.entries(D.LENCANA);
  ganti('koleksi', `<div class="layar"><div class="isi">${kepala('Koleksi')}<h2 class="jdl" style="margin-top:4px">Akhir kisah ${Object.keys(S.akhir).length}/${a.length}</h2><div class="kol">${a.map(([k, v]) => S.akhir[k] ? `<div>${G.ikon('buku')}${v.nama}</div>` : `<div class="blm">${G.ikon('kunci')}Belum ditemukan</div>`).join('')}</div><h2 class="jdl">Tipe dosen ${Object.keys(S.tipe).length}/${Object.keys(TIPE).length}</h2><div class="kol">${Object.entries(TIPE).map(([k, v]) => S.tipe[k] ? `<div>${G.ikon(v.ikon)}${v.nama}</div>` : `<div class="blm">${G.ikon('kunci')}Belum ditemukan</div>`).join('')}</div><h2 class="jdl">Lencana ${S.lencana.length}/${l.length}</h2><div class="kol">${l.map(([k, v]) => `<div class="${S.lencana.includes(k) ? '' : 'blm'}">${G.ikon(S.lencana.includes(k) ? 'bintang' : 'kunci')}${v[0]}<small>${v[1]}</small></div>`).join('')}</div></div></div>`); kembaliKe(beranda);
}
function caraMain() {
  const b = [['bendera', 'Isi bingkai kosong', 'Mulai sebagai tenaga pengajar, sampai menjadi guru besar. Ketuk nama jenjang di kanan atas untuk melihat syaratnya. Jalan ke puncak melewati S3, dan tim penilai akan bertanya tentang pilihan-pilihan Anda.'], ['petir', 'Baca kabar, susun agenda', 'Satu semester dibagi menjadi enam babak. Kabar yang dijawab hasilnya berlipat, yang terlewat ada akibatnya. Kadang semuanya datang bersamaan, dan Anda harus memilih. Urutan juga berpengaruh: istirahat sebelum menulis membuat tulisan lebih tajam.'], ['janji', 'Tepati janji', 'Sebagian pilihan menjadi janji dengan tenggat. Ditepati, orang makin percaya. Dilanggar, mereka mengingatnya.'], ['orang', 'Kenali orang-orangnya', 'Buku Orang mencatat kedekatan, kenangan, dan rahasia. Mahasiswa datang, lulus, lalu kembali sebagai alumni.'], ['bulan', 'Jaga tenaga', 'Saat kelelahan, dunia terasa lebih berat, hasil kerja menurun, dan beberapa pilihan tertutup.'], ['pena', 'Selesaikan naskah', 'Kirim ke jurnal, tunggu kabar, perbaiki. Karya membuka jalan ke jenjang berikutnya.']];
  ganti('cara', `<div class="layar"><div class="isi">${kepala('Cara Main')}${b.map(([i, j, t]) => `<div class="lembar" style="display:flex;gap:14px;align-items:flex-start"><span class="bulat" style="background:var(--kuning)">${G.ikon(i)}</span><span><h3 style="font-size:20px;margin-bottom:3px">${j}</h3><p>${t}</p></span></div>`).join('')}<p class="tgh" style="font-size:14.5px">Semua tokoh, kampus, dan kejadian dalam gim ini adalah rekaan.</p></div></div>`); kembaliKe(beranda);
}
function pengaturan(balik) {
  const a = S.atur; ganti('atur', `<div class="layar"><div class="isi">${kepala('Pengaturan')}<div class="lembar atr"><label><span>Musik</span><input type="range" min="0" max="100" value="${a.musik * 100}" data-v="musik"></label><label><span>Bunyi</span><input type="range" min="0" max="100" value="${a.efek * 100}" data-v="efek"></label><label><span>Getar</span><input type="checkbox" data-c="getar" ${a.getar ? 'checked' : ''}></label><label><span>Mode ringan (tanpa gerak)</span><input type="checkbox" data-c="ringan" ${a.ringan ? 'checked' : ''}></label></div>
  <div class="lembar" style="display:grid;gap:12px"><h3 style="font-size:20px">Cadangan progres</h3><p>Pindahkan permainan ke HP atau peramban lain dengan kode.</p><button class="tb kecil teal" id="cB">Salin kode cadangan</button><textarea class="isian" id="cT" aria-label="Tempel kode cadangan" placeholder="Tempel kode di sini"></textarea><button class="tb kecil putih" id="cP">Pakai kode ini</button></div>
  ${S.main ? '<button class="tb kecil putih" id="cU">Mulai kisah baru</button><div style="height:14px"></div>' : ''}<button class="tb kecil putih" id="cH">Hapus semua data</button><p class="tgh" style="margin-top:16px;font-size:14px">Orang Kampus ${D.VERSION} · created by @littlefindsbylia</p></div></div>`);
  kembaliKe(balik); app.querySelectorAll('[data-v]').forEach(e => e.addEventListener('input', () => { a[e.dataset.v] = e.value / 100; A.vol = { musik: a.musik, efek: a.efek }; A.terapkan(); simpan(); })); app.querySelectorAll('[data-v="efek"]').forEach(e => e.addEventListener('change', () => bunyi('pilih')));
  app.querySelectorAll('[data-c]').forEach(e => e.addEventListener('change', () => { a[e.dataset.c] = e.checked; document.documentElement.classList.toggle('ringan', a.ringan); simpan(); bunyi('klik'); }));
  bilaKlik($('#cB'), async () => { const k = buatKode(), ok = await salin(k); $('#cT').value = k; pesan(ok ? 'Kode disalin. Simpan di catatan Anda.' : 'Salin kode dari kotak di bawah.'); });
  bilaKlik($('#cP'), () => { try { const j = bacaKode($('#cT').value); tanya('Pakai kode ini?', `Progres di HP ini akan diganti${j.main ? ` dengan ${aman(j.main.nama)}, tahun ke-${I.tahun(j.main)}` : ''}.`, [['Batal', 'putih', null], ['Pakai', '', () => { Object.assign(S, j); g = S.main; simpan(); pesan('Progres dipulihkan.'); beranda(); }]]); } catch (e) { bunyi('gagal'); pesan(e.message, 4000); } });
  bilaKlik($('#cU'), ulangKisah);
  bilaKlik($('#cH'), () => tanya('Hapus semua data?', 'Kisah, koleksi, dan riwayat kasus akan hilang dan tidak bisa dikembalikan.', [['Batal', 'putih', null], ['Hapus', 'ungu', () => { hapus(); g = null; beranda(); pesan('Data dihapus.'); }]]));
}

// ---------- mulai ----------
function awal() {
  muat(); A.vol = { musik: S.atur.musik, efek: S.atur.efek }; document.documentElement.classList.toggle('ringan', S.atur.ringan); mulaiCatat(); const t = tanggalWita(); if (S.hariTerakhir && S.hariTerakhir !== t) catat('return_day'); S.hariTerakhir = t; S.buka++; simpan();
  const q = new URLSearchParams(location.search), k = q.get('kasus'), p = +q.get('p');
  if (/^\d{4}-\d\d-\d\d$/.test(k || '') && !isNaN(Date.parse(k)) && k <= t && k >= '2026-12-25') { teman = { tgl: k, p: [0, 1, 2].includes(p) ? p : 0, dari: (q.get('dari') || 'Temanmu').replace(/[^\p{L}\p{M}\d .'-]/gu, '').slice(0, 16) || 'Temanmu' }; history.replaceState({ ok: 2 }, '', location.pathname); catat('challenge_open'); harian(k); } else beranda();
  const nyala = () => A.mulai(); addEventListener('pointerdown', nyala, { passive: true }); addEventListener('keydown', nyala);
  addEventListener('keydown', e => { if (e.key === 'Escape') { if (!lapis.hidden) tutup(); else if (aksiKembali) aksiKembali(); } if (/^[1-4]$/.test(e.key) && layar === 'main' && lapis.hidden && e.target.tagName !== 'INPUT') { const b = app.querySelectorAll('.pil:not([disabled])')[+e.key - 1]; if (b) b.click(); } });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { A.jeda(); if (g) catatKeluar({ layar, semester: g.sem, jenjang: g.lv }); } else A.lanjut(); }); addEventListener('pagehide', () => A.jeda()); addEventListener('pageshow', () => { if (A.ctx) A.lanjut(); });
  if (S.baruNaik) { delete S.baruNaik; simpan(); setTimeout(() => pesan('Versi baru! Kisah Anda tetap aman dan bisa dilanjutkan.', 4500), 900); }
  if ('serviceWorker' in navigator && location.protocol === 'https:') { navigator.serviceWorker.register('sw.js').catch(() => { }); }
  if (/^(localhost|127\.)/.test(location.hostname)) window.__ok = { S, I, D, get g() { return g; }, set g(v) { g = v; }, mainkan, harian, beranda, buatKartu, G };
}
awal();
