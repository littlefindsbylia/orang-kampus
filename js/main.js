// ============================================================
//  ORANG KAMPUS — TAMPILAN & ALUR
// ============================================================
import * as D from './data.js'; import * as I from './inti.js'; import * as G from './gambar.js';
import { S, muat, simpan, hapus, buatKode, bacaKode } from './simpan.js';
import { A } from './audio.js'; import { mulaiCatat, catat, catatKeluar } from './analytics.js';
import { kasusTanggal, tanggalWita, GAYA } from './harian.js'; import { buatKartu, salin } from './kartu.js';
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
const pemainKini = () => G.PEMAIN[g.jk][g.tokoh] || G.PEMAIN[g.jk][0];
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
  <button class="tb" id="bMain">${m ? 'Lanjutkan' : 'Mulai'}<small>${m ? `${aman(m.nama)} · ${D.JENJANG[m.lv].pendek} · Semester ${m.sem}` : 'Dari dosen baru sampai guru besar'}</small></button>
  <button class="tb ungu" id="bKasus">Kasus Hari Ini<small>${sudah ? 'Sudah diputuskan. Lihat hasilnya' : 'Satu dilema baru setiap hari'}</small></button>
  <div class="baris4">${[['bagi', 'Bagikan'], ['koleksi', 'Koleksi'], ['tanya', 'Cara Main'], ['atur', 'Pengaturan']].map(([i, n]) => `<button class="menuIkon" data-m="${i}"><span class="bulat">${G.ikon(i)}</span>${n}</button>`).join('')}</div>
  <div class="plat">${P.map(([i, n, u, w]) => `<a href="${u}" target="_blank" rel="noopener" aria-label="${n}" data-p="${n}" style="background:${w}">${G.ikon(i)}</a>`).join('')}</div>
  <div class="oleh">created by @littlefindsbylia</div></div></div>`);
  bilaKlik($('#bMain'), () => { bunyi('pilih'); if (m) { g = m; mainkan(); } else pilihMode(); }); bilaKlik($('#bKasus'), () => { bunyi('pilih'); harian(tgl); });
  semua('[data-m]', e => { bunyi('klik'); ({ bagi: bagikanGame, koleksi, tanya: caraMain, atur: () => pengaturan(beranda) })[e.dataset.m](); }); semua('[data-p]', e => catat('platform_click', { platform: e.dataset.p }));
}

// ---------- memulai ----------
const langkah = n => `<div class="langkah" aria-hidden="true">${[1, 2, 3, 4].map(i => `<i class="${i <= n ? 'ya' : ''}"></i>`).join('')}</div>`;
function pilihMode() {
  buatBaru = { nama: S.nama || '', jk: 'l', tokoh: 0 };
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
  const w = { lajang: [G.PEMAIN.l[1]], pasangan: [G.PEMAIN.l[0], G.PASANGAN.l], anak: [G.PEMAIN.l[0], G.PASANGAN.l, I.TOKOH.anak.w], ibu: [G.PEMAIN.l[0], I.TOKOH.ibu.w] };
  ganti('keluarga', `<div class="layar"><div class="isi">${kepala('Siapa di rumah?')}${langkah(3)}${Object.entries(D.KELUARGA).map(([k, v]) => `<button class="kartuPilih" data-k="${k}"><span class="gbr"><svg viewBox="0 0 100 100">${w[k].map((x, i) => `<g transform="translate(${50 + (i - (w[k].length - 1) / 2) * 32} ${x.anak ? 70 : 56}) scale(${x.anak ? .13 : w[k].length > 1 ? .18 : .25})">${G.wajah(x, 'senang')}</g>`).join('')}</svg></span><span><h3>${v.nama}</h3><p>${v.ket}</p></span></button>`).join('')}</div></div>`);
  kembaliKe(pilihKerja); semua('[data-k]', e => { bunyi('pilih'); buatBaru.kel = e.dataset.k; pilihTokoh(); });
}
function pilihTokoh() {
  const l = [...G.PEMAIN.l.map((w, i) => ['l', i, w]), ...G.PEMAIN.p.map((w, i) => ['p', i, w])];
  ganti('tokoh', `<div class="layar"><div class="isi">${kepala('Kenalkan diri')}${langkah(4)}<div class="tokohPilih" role="group" aria-label="Pilih tokoh">${l.map(([j, i, w]) => `<button data-j="${j}" data-i="${i}" aria-label="Tokoh ${j === 'l' ? 'laki-laki' : 'perempuan'} ${i + 1}">${G.potretSvg(w, 'biasa')}</button>`).join('')}</div>
  <form id="fN" style="margin-top:18px"><label class="lb" for="nm">Nama panggilan</label><input class="isian" id="nm" maxlength="12" autocomplete="off" placeholder="Contoh: Damar" value="${aman(buatBaru.nama)}"><button class="tb" style="margin-top:18px">Masuk hari pertama</button></form></div></div>`);
  const tandai = () => app.querySelectorAll('.tokohPilih button').forEach(b => { const y = b.dataset.j === buatBaru.jk && +b.dataset.i === buatBaru.tokoh; b.classList.toggle('ya', y); b.setAttribute('aria-pressed', y); }); tandai();
  kembaliKe(pilihKeluarga); semua('.tokohPilih button', e => { bunyi('klik'); buatBaru.jk = e.dataset.j; buatBaru.tokoh = +e.dataset.i; tandai(); });
  $('#fN').addEventListener('submit', e => { e.preventDefault(); const n = $('#nm').value.replace(/[^\p{L}\p{M} .'-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 12) || 'Damar'; bunyi('stempel'); S.nama = n; g = I.baru({ ...buatBaru, nama: n, seed: (Date.now() ^ (Math.random() * 1e9)) | 0 }); catat('game_start', { kerja: g.kerja, keluarga: g.kel.jenis, jk: g.jk }); simpanMain(); mainkan(); });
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
  $('.atas').innerHTML = `<button class="bulat" id="bJeda" aria-label="Jeda">${G.ikon('jeda')}</button><div class="wkt">${s3 ? 'Studi S3' : 'Semester ' + g.sem} · Pekan ${I.pekanKini(g)}<small>${s3 ? `Semester ke-${g.s3.sem} studi, ${g.s3.jalur === 'ln' ? 'luar negeri' : 'dalam negeri'}` : D.KAMPUS}</small></div><button class="jenjang" id="bJ" aria-label="Lihat syarat kenaikan">${s3 ? 'Disertasi ' + Math.round(g.s3.dis) + '%' : D.JENJANG[g.lv].pendek}<i><b style="width:${Math.round(isi * 100)}%"></b></i></button>`;
  $('.ukur').innerHTML = UK.map(([k, nm, ik, w]) => { const v = g[k], b = k === 'u' ? Math.max(3, Math.min(100, v * 3.2)) : v; return `<div class="uk ${k !== 'u' && v < 22 || k === 'u' && v < 0 ? 'rendah' : ''}" title="${nm}"><div class="l"><span style="color:${w}">${G.ikon(ik)}</span><span class="nama">${nm}</span></div><div class="br"><i><b style="width:${b}%;background:${w}"></b></i><span>${k === 'u' ? rp(v) : Math.round(v)}</span></div>${d && Math.abs(d[k] || 0) >= (k === 'u' ? .1 : .6) ? `<span class="dl ${d[k] > 0 ? 'pos' : 'neg'}">${d[k] > 0 ? '+' : ''}${k === 'u' ? rp(d[k]).replace(' jt', '') : Math.round(d[k])}</span>` : ''}</div>`; }).join('');
  bilaKlik($('#bJeda'), jeda); bilaKlik($('#bJ'), () => { bunyi('klik'); perjalanan(); });
}
const setPentas = h => { const p = $('.pentas'); if (p) p.innerHTML = h; };
const gambarMeja = () => setPentas(G.meja({ a: g.a, kel: g.kel, pemain: pemainKini(), ek: ekspresi(), waktu: waktuKini(), karya: g.karya, lv: g.lv, gb: false, s3: I.diS3(g), salju: I.diS3(g) && g.s3.jalur === 'ln', pekan: I.pekanKini(g), sem: g.sem, kuota: g.flag.kuota }));
const WARNA = { ajar: '#ffd98a', riset: '#cdbff5', bimbing: '#bfe9dd', abdi: '#ffc9b0', adm: '#e3dccd', proyek: '#bfe0c9', rumah: '#ffc7dc', rehat: '#c6d7f7', bahasa: '#ffe08a', dis: '#cdbff5', promotor: '#bfe9dd', kerja: '#bfe0c9', teman: '#ffc9b0' };
function agenda() {
  g.fase = 'agenda'; musikMain(''); gambarMeja(); const bebas = I.slotBebas(g), ada = I.agendaAda(g); pilihan = pilihan.slice(0, bebas); const P = $('#papan');
  const lihat = () => {
    const jml = {}; pilihan.forEach(k => { jml[k] = (jml[k] || 0) + 1; }); const n = g.naskah, tg = g.kirim.length;
    P.innerHTML = `${!S.tahu.agenda ? `<div class="tuntun">Setiap pekan ada ${bebas} ruang di agenda. Ketuk kegiatan untuk mengisinya. Tenaga terbatas, jadi sisakan ruang untuk istirahat.</div>` : ''}
    <div class="slot"><b>${pilihan.length === bebas ? 'Siap dijalani' : `Pilih ${bebas - pilihan.length} kegiatan`}</b>${I.diS3(g) ? '' : g.jab.map(j => `<span class="s tt" title="${D.JABATAN[j.id].nama}" aria-label="Terisi: ${D.JABATAN[j.id].nama}">${G.ikon('topi')}</span>`).join('')}${[...Array(bebas)].map((_, i) => pilihan[i] ? `<button class="is" data-x="${i}" aria-label="Hapus ${I.infoAgenda(g, pilihan[i]).nama}">${G.ikon(I.infoAgenda(g, pilihan[i]).ikon)}</button>` : '<span class="s"></span>').join('')}</div>
    ${n || tg ? `<div class="nskh">${n ? `${G.ikon('pena')}<span>Naskah ${Math.round(n.prog)}%</span><i><b style="width:${n.prog}%"></b></i>` : ''}${tg ? `<span>${tg} naskah menunggu kabar</span>` : ''}</div>` : ''}
    <div class="ags">${ada.map(k => { const a = I.infoAgenda(g, k); return `<button class="ag" data-a="${k}"><span class="kt" style="background:${WARNA[k]}">${G.ikon(a.ikon)}</span><span><strong>${a.nama}</strong><small>${k === 'bahasa' ? `Siap ${Math.round(g.s3.bhs)}%` : k === 'adm' ? `Tumpukan ${Math.round(g.a)}%` : a.ket}</small></span>${jml[k] ? `<em>${jml[k]}</em>` : ''}</button>`; }).join('')}</div>
    <div class="jln">${g.agendaLalu && g.agendaLalu.length >= 1 && g.agendaLalu.every(k => ada.includes(k)) ? `<button class="bulat" id="bUlang" aria-label="Pakai agenda pekan lalu" title="Pakai agenda pekan lalu">${G.ikon('ulang')}</button>` : ''}<button class="tb" id="bJalan" ${pilihan.length === bebas ? '' : 'disabled'}>Jalani pekan ini</button></div>`;
    semua('[data-a]', e => { if (pilihan.length >= bebas) { bunyi('batal'); pesan('Agenda sudah penuh. Ketuk ikon di atas untuk mengganti.'); return; } bunyi('klik', { laju: 1 + pilihan.length * .08 }); pilihan.push(e.dataset.a); const y = P.scrollTop; lihat(); P.scrollTop = y; }, P);
    semua('[data-x]', e => { bunyi('batal'); pilihan.splice(+e.dataset.x, 1); const y = P.scrollTop; lihat(); P.scrollTop = y; }, P);
    bilaKlik($('#bUlang'), () => { bunyi('kertas'); pilihan = g.agendaLalu.slice(0, bebas); while (pilihan.length < bebas) pilihan.push('rehat'); lihat(); }); bilaKlik($('#bJalan'), jalani);
  }; lihat();
}
async function jalani() {
  if (sibuk) return; sibuk = true; S.tahu.agenda = 1; const ini = pilihan.slice(); pilihan = []; bunyi('kertas');
  const h = I.jalani(g, ini); simpanMain(); const P = $('#papan'); P.innerHTML = `<h2 class="tgh">Pekan berjalan…</h2><div class="jalanPekan">${ini.map(k => `<div>${G.ikon(I.infoAgenda(g, k).ikon)}</div>`).join('')}</div>`;
  const bn = { riset: 'ketik', dis: 'ketik', adm: 'stempel', proyek: 'koin', kerja: 'koin', bimbing: 'chat', promotor: 'chat' }; let i = 0;
  for (const e of P.querySelectorAll('.jalanPekan div')) { if (layar !== 'main') return; e.classList.add('ya'); bunyi(bn[ini[i++]] || 'pilih', { v: .8 }); await tunggu(270); }
  await tunggu(260); sibuk = false; if (layar !== 'main') return; segarAtas(h.d); if (g.en < 22) { bunyi('jantung'); getar([40, 90, 40]); } catat('week', { semester: g.sem, jenjang: g.lv }); if (g.kini.length) tampilKartu(true); else maju();
}
const npcGambar = id => { const t = I.TOKOH[id]; return t.w === 'pas' ? G.PASANGAN[g.jk] : t.w; };
function tampilKartu(baru) {
  const k = I.kartu(g); if (!k) { maju(); return; } musikMain(k.tmp); const P = $('#papan'), kb = g.kabar.length && baru ? `<div class="kabar">${g.kabar.map(aman).join(' ')}</div>` : '';
  if (k.k === 'chat') {
    bunyi('chat'); getar(30); gambarMeja(); const t = I.TOKOH[k.dari];
    P.innerHTML = `${kb}<div class="hp masuk"><div class="kpl"><span class="ft">${G.potretSvg(npcGambar(k.dari), 'biasa')}</span><span>${I.isi(g, t.nama)}<small>${t.ket}</small></span></div><div class="gb">${aman(k.x)}</div></div>${k.p.map((o, i) => `<button class="pil" data-i="${i}" ${o.kunci ? 'disabled' : ''}><span>${aman(o.label)}${o.kunci ? '<small>Terlalu lelah untuk ini</small>' : ''}</span></button>`).join('')}`;
  } else {
    bunyi(k.rayakan ? 'sukses' : k.id === 'sakit' ? 'jantung' : 'kertas'); if (k.rayakan) tirai(); const w = k.npc ? npcGambar(k.npc) : null;
    const pj = G.adegan(k.tmp, w, k.rayakan ? 'senang' : 'biasa', { waktu: waktuKini(), pemain: pemainKini(), ek: k.rayakan ? 'senang' : k.id === 'sakit' ? 'tidur' : ekspresi() });
    setPentas(pj + (k.npc ? `<div class="nm">${I.isi(g, I.TOKOH[k.npc].nama)}<small>${I.TOKOH[k.npc].ket}</small></div>` : ''));
    P.innerHTML = `${kb}<h2 class="masuk">${aman(k.t)}</h2><p class="crt masuk">${aman(k.x)}</p>${k.p.map((o, i) => `<button class="pil" data-i="${i}" ${o.kunci ? 'disabled' : ''}><span class="hr">${'ABCD'[i]}</span><span>${aman(o.label)}${o.kunci ? '<small>Terlalu lelah untuk ini</small>' : o.ket ? `<small>${aman(o.ket)}</small>` : ''}</span></button>`).join('')}`;
  }
  P.scrollTop = 0; semua('.pil', e => putuskan(+e.dataset.i, k), P);
}
const NAMA_D = { en: 'Energi', u: 'Uang', r: 'Relasi', p: 'Reputasi', sm: 'Semangat', a: 'Tumpukan', n: 'Naskah', k: 'Karya', d: 'Disertasi' };
function putuskan(i, k) {
  if (sibuk) return; const h = I.pilih(g, i); simpanMain(); const P = $('#papan'); catat('choice', { id: k.id, pilihan: i });
  const dl = Object.entries(h.d).filter(([q, v]) => Math.abs(v) >= (q === 'u' ? .1 : .6)).map(([q, v]) => { const baik = q === 'a' ? v < 0 : v > 0; return `<span class="${baik ? '' : 'neg'}">${NAMA_D[q]} ${v > 0 ? '+' : '-'}${q === 'u' ? rp(Math.abs(v)) : Math.max(1, Math.round(Math.abs(v))) + (q === 'n' || q === 'd' ? '%' : '')}</span>`; }).join('');
  segarAtas(h.d); const jml = ['en', 'r', 'p', 'sm'].reduce((a, q) => a + (h.d[q] || 0), 0); getar(18);
  if (h.chat) { bunyi('kirim'); $('.hp').insertAdjacentHTML('beforeend', `<div class="gb aku">${aman(k.p[i].label)}</div>`); setTimeout(() => { const e = $('.hp'); if (e) { e.insertAdjacentHTML('beforeend', `<div class="gb">${aman(h.teks)}</div>`); bunyi('chat', { laju: 1.08 }); P.scrollTop = 9e3; } }, S.atur.ringan ? 0 : 520); }
  else { bunyi(h.gagal ? 'gagal' : jml >= 0 ? 'naik' : 'turun'); }
  P.querySelectorAll('.pil,.crt,.kabar').forEach(e => e.remove());
  P.insertAdjacentHTML('beforeend', `${h.chat ? '' : `<div class="hasil masuk ${h.gagal ? 'gg' : ''}">${aman(h.teks)}</div>`}<div class="dls">${dl}</div><button class="tb" id="bLanjut">Lanjut</button>`); P.scrollTop = 0;
  const baruL = (g.lencanaBaru || []).splice(0); if (baruL.length) setTimeout(() => { pesan('Lencana: ' + D.LENCANA[baruL[0]][0], 2600); bunyi('koin'); }, 500);
  bilaKlik($('#bLanjut'), () => { bunyi('klik'); maju(); });
}
function maju() { const f = I.lanjut(g); simpanMain(); if (f === 'kartu') { tampilKartu(); return; } if (f === 'agenda') { if (layar !== 'main') layarMain(); else { segarAtas(); agenda(); $('#papan').scrollTop = 0; } return; } mainkan(); }

function perjalanan() {
  const n = I.syaratNaik(g), s3 = I.diS3(g);
  buka(`<h2>${D.JENJANG[g.lv].nama}</h2>${s3 ? `<p class="tgh">Anda sedang menempuh S3. Kenaikan jenjang berlanjut sesudah lulus.</p><div class="syr"><div>Disertasi ${Math.round(g.s3.dis)}%<i><b style="width:${g.s3.dis}%"></b></i></div></div>` : n ? `<p class="tgh">Menuju <b>${n.j.nama}</b></p><div class="syr">${n.l.map(x => `<div class="${x.ok ? 'ok' : ''}">${x.ok ? '✓ ' : ''}${x.t}<i><b style="width:${Math.round(Math.min(1, x.isi) * 100)}%"></b></i></div>`).join('')}</div><p class="tgh" style="font-size:14.5px">Kenaikan diperiksa di akhir semester.</p>` : '<p class="tgh">Anda sudah sampai di jenjang tertinggi.</p>'}
  ${g.jab.length && !s3 ? `<div class="kabar">${g.jab.map(j => `${D.JABATAN[j.id].nama}: sisa ${j.sisa} semester`).join('<br>')}</div>` : ''}<p style="font-size:14.5px">Penghasilan ${rp(I.gaji(g))}, pengeluaran ${rp(I.biaya(g))} per giliran. Karya terbit: ${g.terbit.length}.</p><button class="tb kecil ungu" id="bT">Tutup</button>`); bilaKlik($('#bT'), () => { bunyi('klik'); tutup(); });
}
function jeda() { if (layar !== 'main' && !['cermin', 'naik', 'puncak'].includes(layar)) return beranda(); bunyi('klik'); tanya('Jeda', 'Progres tersimpan otomatis.', [['Lanjut main', '', null], ['Pengaturan', 'putih', () => pengaturan(mainkan)], ['Ke beranda', 'ungu', () => { simpanMain(); beranda(); }]]); }

// ---------- akhir semester ----------
function cermin() {
  const L = g.laporan; aksiKembali = jeda; A.suasana(false); A.musik(I.diS3(g) ? 'salju' : 'malam'); bunyi('kertas'); const t = L.tag.slice(0, 3), d = (k) => Math.round(L.akhir[k] - L.awal[k]);
  ganti('cermin', `<div class="layar cermin"><div class="isi"><h1>Cermin Semester</h1><p class="tgh">${L.s3 ? 'Masa studi S3' : 'Semester ' + L.sem}</p><div class="lembar" style="margin-top:12px"><div style="width:130px;margin:0 auto 6px">${G.potretSvg(pemainKini(), ekspresi())}</div><p class="kutip">${aman(L.kata)}</p>
  <div class="angka3"><div><b>${L.terbit}</b>karya terbit</div><div><b>${d('r') > 0 ? '+' : ''}${d('r')}</b>relasi</div><div><b>${d('p') > 0 ? '+' : ''}${d('p')}</b>reputasi</div></div></div>
  <div class="lembar">${t.length ? `<h3 style="font-size:20px;margin-bottom:8px">Yang paling sering Anda pilih</h3>${t.map(([k, n]) => `<p style="font-weight:700">${n}× ${D.TAG[k] || k}</p>`).join('')}` : '<p>Semester yang tenang.</p>'}${L.naskah && L.naskah.nyata > L.naskah.kira ? `<p style="margin-top:10px">Naskah: Anda kira ${L.naskah.kira} pekan kerja, kenyataannya ${L.naskah.nyata}.</p>` : ''}${!L.s3 && L.ajar < 2 ? '<p style="margin-top:10px">Kelas jarang disiapkan semester ini. Mahasiswa menyadarinya, reputasi sedikit turun.</p>' : ''}</div>
  <div class="dua"><button class="tb teal" id="bBagi">Bagikan</button><button class="tb" id="bLan">Lanjut</button></div></div></div>`);
  bilaKlik($('#bLan'), () => { bunyi('pilih'); I.sesudahCermin(g); simpanMain(); mainkan(); }); bilaKlik($('#bBagi'), () => bagikan({ sub: `Cermin Semester ${L.sem} · ${g.nama}`, judul: D.JENJANG[g.lv].nama, kata: L.kata, tmp: 'malam', eks: ekspresi(), angka: t.length ? t.map(([k, n]) => [({ tolong: 'menolong', diri: 'jaga diri', rumah: 'keluarga', ambisi: 'kejar target', jujur: 'terus terang', tolak: 'berkata tidak', uang: 'cari uang', ajar: 'mahasiswa', tunda: 'menunda' })[k], n + '×']) : null, ajakan: 'Bagaimana semestermu?' }, 'cermin', `Cermin semesterku di Orang Kampus: “${L.kata}”`));
}
function naik() {
  const j = D.JENJANG[g.lv]; aksiKembali = jeda; A.suasana(false); A.musik('rayakan'); bunyi('sukses'); getar([40, 60, 120]); tirai(); catat('promotion', { jenjang: g.lv, semester: g.sem });
  const K = ['', 'SK itu tipis, tetapi Anda membacanya sambil berdiri. Pak Jaya sudah mengganti papan nama di pintu sebelum Anda sempat meminta.', 'Raka menaruh gorengan di meja Anda dengan lilin menancap di tahu isi. “Lektor,” katanya, “tetap harus bayar kas.”', 'Bu Laksmi mengirim pesan satu kalimat: “Sekarang giliranmu menjaga yang muda.”', 'Nama Anda dibacakan pelan, lengkap, di ruangan yang penuh. Di pintu, seseorang masih memegang kunci tanpa gantungan.'][g.lv];
  ganti('naik', `<div class="layar"><div class="isi"><div class="panggung pg">${G.adegan('wisuda', null, '', { pemain: pemainKini(), ek: 'senang', toga: g.lv === 4 })}</div><p class="tgh" style="font-weight:700">Naik jenjang</p><h1 class="tgh" style="font-size:42px;color:var(--ungu);margin-bottom:12px">${j.nama}</h1><div class="lembar"><p style="font-size:18px">${K}</p></div><div class="dua"><button class="tb teal" id="bBagi">Bagikan</button><button class="tb" id="bLan">Lanjut</button></div></div></div>`);
  bilaKlik($('#bLan'), () => { bunyi('pilih'); I.semesterBaru(g); simpanMain(); mainkan(); }); bilaKlik($('#bBagi'), () => bagikan({ sub: `Naik jenjang · Semester ${g.sem}`, judul: `${g.nama}, ${j.nama}`, kata: K, tmp: 'wisuda', toga: g.lv === 4, angka: [['semester', g.sem], ['karya', g.karya], ['relasi', Math.round(g.r)]], ajakan: 'Bisa lebih cepat dariku?' }, 'naik', `Aku naik jadi ${j.nama} di Orang Kampus, semester ${g.sem}. Kamu sampai mana?`));
}
function puncak() {
  aksiKembali = jeda; A.musik('rayakan'); ganti('puncak', `<div class="layar"><div class="isi"><div class="panggung pg">${G.adegan('sidang', npcGambar('raka'), 'senang', { pemain: pemainKini(), ek: 'senang', toga: true })}</div><h1 class="tgh" style="font-size:32px;margin-bottom:10px">Sampai di puncak</h1><div class="lembar"><p style="font-size:18px">Anda guru besar sekarang. Orasi pengukuhan tinggal satu halaman lagi. Mau menutup kisah di sini, atau masih ada kelas yang ingin Anda ajar?</p></div><div style="display:grid;gap:14px"><button class="tb" id="bA">Tutup dengan orasi</button><button class="tb ungu" id="bB">Terus mengabdi<small>Sampai masa purnatugas</small></button></div></div></div>`);
  bilaKlik($('#bA'), () => { I.tamat(g, I.akhirKarier(g)); akhir(); }); bilaKlik($('#bB'), () => { bunyi('pilih'); I.semesterBaru(g); simpanMain(); mainkan(); });
}
function akhir() {
  const a = D.AKHIR[g.akhir], baru = !S.akhir[g.akhir]; S.akhir[g.akhir] = 1; aksiKembali = beranda; A.suasana(false); A.musik(g.lv === 4 ? 'rayakan' : 'malam'); bunyi('sukses'); if (g.lv === 4) tirai(); catat('ending', { akhir: g.akhir, semester: g.sem, jenjang: g.lv }); simpanMain();
  const t = Object.entries(g.tag).sort((x, y) => y[1] - x[1])[0];
  ganti('akhir', `<div class="layar"><div class="isi"><div class="panggung pg">${G.adegan(g.akhir === 'jalanBaru' ? 'kafe' : g.akhir === 'rehat' ? 'luar' : g.lv === 4 ? 'wisuda' : 'koridor', null, '', { pemain: pemainKini(), ek: 'senang', toga: g.lv === 4, waktu: 'sore' })}</div><p class="tgh" style="font-weight:700">Akhir kisah ${baru ? '<span class="cap">Baru</span>' : ''}</p><h1 class="tgh" style="font-size:32px;color:var(--ungu);margin:4px 0 12px">${a.nama}</h1><div class="lembar"><p style="font-size:18px">${a.ket}</p><div class="angka3"><div><b>${g.sem}</b>semester</div><div><b>${g.karya}</b>karya</div><div><b>${Math.round(g.r)}</b>relasi</div></div>${t ? `<p class="tgh" style="margin-top:12px;font-weight:700">${t[1]} kali Anda ${D.TAG[t[0]].replace('berkata', 'memilih berkata')}.</p>` : ''}</div>
  <div style="display:grid;gap:14px"><button class="tb teal" id="bBagi">Bagikan akhir kisahku</button><button class="tb" id="bU">Mulai kisah baru<small>${Object.keys(S.akhir).length} dari ${Object.keys(D.AKHIR).length} akhir ditemukan</small></button><button class="tb putih" id="bH">Ke beranda</button></div></div></div>`);
  bilaKlik($('#bU'), () => { bunyi('pilih'); pilihMode(); }); bilaKlik($('#bH'), () => { bunyi('klik'); beranda(); });
  bilaKlik($('#bBagi'), () => bagikan({ sub: `Akhir kisah ${g.nama}`, judul: a.nama, kata: a.ket, tmp: g.lv === 4 ? 'wisuda' : 'koridor', toga: g.lv === 4, angka: [['semester', g.sem], ['karya', g.karya], ['relasi', Math.round(g.r)]], ajakan: 'Akhir kisahmu apa?' }, 'akhir', `Akhir kisahku di Orang Kampus: ${a.nama}. Kamu?`));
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
  try { bl = await buatKartu({ pemain: g ? pemainKini() : G.PEMAIN.l[0], ...d }); } catch (e) { /* tetap bisa membagikan tautan */ }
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
  ganti('koleksi', `<div class="layar"><div class="isi">${kepala('Koleksi')}<h2 class="jdl" style="margin-top:4px">Akhir kisah ${Object.keys(S.akhir).length}/${a.length}</h2><div class="kol">${a.map(([k, v]) => S.akhir[k] ? `<div>${G.ikon('buku')}${v.nama}</div>` : `<div class="blm">${G.ikon('kunci')}Belum ditemukan</div>`).join('')}</div><h2 class="jdl">Lencana ${S.lencana.length}/${l.length}</h2><div class="kol">${l.map(([k, v]) => `<div class="${S.lencana.includes(k) ? '' : 'blm'}">${G.ikon(S.lencana.includes(k) ? 'bintang' : 'kunci')}${v[0]}<small>${v[1]}</small></div>`).join('')}</div></div></div>`); kembaliKe(beranda);
}
function caraMain() {
  const b = [['petir', 'Isi agenda pekanan', 'Empat ruang setiap pekan. Mengajar, meneliti, mengurus berkas, pulang, atau beristirahat. Semuanya penting, tidak semuanya muat.'], ['obrol', 'Hadapi dilema', 'Tidak ada jawaban yang benar sendiri. Sebagian akibatnya baru datang bertahun-tahun kemudian.'], ['bulan', 'Jaga tenaga', 'Saat kelelahan, dunia terasa lebih berat, hasil kerja menurun, dan beberapa pilihan tertutup.'], ['pena', 'Selesaikan naskah', 'Kirim ke jurnal, tunggu kabar, perbaiki. Karya membuka jalan ke jenjang berikutnya.'], ['topi', 'Naik jenjang', 'Asisten ahli, lektor, lektor kepala, lalu guru besar. Jalan ke puncak melewati S3. Ketuk nama jenjang untuk melihat syaratnya.']];
  ganti('cara', `<div class="layar"><div class="isi">${kepala('Cara Main')}${b.map(([i, j, t]) => `<div class="lembar" style="display:flex;gap:14px;align-items:flex-start"><span class="bulat" style="background:var(--kuning)">${G.ikon(i)}</span><span><h3 style="font-size:20px;margin-bottom:3px">${j}</h3><p>${t}</p></span></div>`).join('')}<p class="tgh" style="font-size:14.5px">Semua tokoh, kampus, dan kejadian dalam gim ini adalah rekaan.</p></div></div>`); kembaliKe(beranda);
}
function pengaturan(balik) {
  const a = S.atur; ganti('atur', `<div class="layar"><div class="isi">${kepala('Pengaturan')}<div class="lembar atr"><label><span>Musik</span><input type="range" min="0" max="100" value="${a.musik * 100}" data-v="musik"></label><label><span>Bunyi</span><input type="range" min="0" max="100" value="${a.efek * 100}" data-v="efek"></label><label><span>Getar</span><input type="checkbox" data-c="getar" ${a.getar ? 'checked' : ''}></label><label><span>Mode ringan (tanpa gerak)</span><input type="checkbox" data-c="ringan" ${a.ringan ? 'checked' : ''}></label></div>
  <div class="lembar" style="display:grid;gap:12px"><h3 style="font-size:20px">Cadangan progres</h3><p>Pindahkan permainan ke HP atau peramban lain dengan kode.</p><button class="tb kecil teal" id="cB">Salin kode cadangan</button><textarea class="isian" id="cT" aria-label="Tempel kode cadangan" placeholder="Tempel kode di sini"></textarea><button class="tb kecil putih" id="cP">Pakai kode ini</button></div>
  ${S.main ? '<button class="tb kecil putih" id="cU">Mulai kisah baru</button><div style="height:14px"></div>' : ''}<button class="tb kecil putih" id="cH">Hapus semua data</button><p class="tgh" style="margin-top:16px;font-size:14px">Orang Kampus ${D.VERSION} · created by @littlefindsbylia</p></div></div>`);
  kembaliKe(balik); app.querySelectorAll('[data-v]').forEach(e => e.addEventListener('input', () => { a[e.dataset.v] = e.value / 100; A.vol = { musik: a.musik, efek: a.efek }; A.terapkan(); simpan(); })); app.querySelectorAll('[data-v="efek"]').forEach(e => e.addEventListener('change', () => bunyi('pilih')));
  app.querySelectorAll('[data-c]').forEach(e => e.addEventListener('change', () => { a[e.dataset.c] = e.checked; document.documentElement.classList.toggle('ringan', a.ringan); simpan(); bunyi('klik'); }));
  bilaKlik($('#cB'), async () => { const k = buatKode(), ok = await salin(k); $('#cT').value = k; pesan(ok ? 'Kode disalin. Simpan di catatan Anda.' : 'Salin kode dari kotak di bawah.'); });
  bilaKlik($('#cP'), () => { try { const j = bacaKode($('#cT').value); tanya('Pakai kode ini?', `Progres di HP ini akan diganti${j.main ? ` dengan ${aman(j.main.nama)}, semester ${j.main.sem}` : ''}.`, [['Batal', 'putih', null], ['Pakai', '', () => { Object.assign(S, j); g = S.main; simpan(); pesan('Progres dipulihkan.'); beranda(); }]]); } catch (e) { bunyi('gagal'); pesan(e.message, 4000); } });
  bilaKlik($('#cU'), () => tanya('Mulai kisah baru?', 'Kisah yang sedang berjalan akan diganti. Koleksi tetap aman.', [['Batal', 'putih', null], ['Mulai baru', '', pilihMode]]));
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
  if ('serviceWorker' in navigator && location.protocol === 'https:') { navigator.serviceWorker.register('sw.js').catch(() => { }); }
  if (/^(localhost|127\.)/.test(location.hostname)) window.__ok = { S, I, D, get g() { return g; }, set g(v) { g = v; }, mainkan, harian, beranda, buatKartu, G };
}
awal();
