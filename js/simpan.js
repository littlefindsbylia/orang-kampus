// ============================================================
//  ORANG KAMPUS — SIMPANAN & KODE CADANGAN
//  Simpanan ada di peramban pemain. Kode cadangan: OK1.<isi terkompres>.<angka pemeriksa>
//  Semua yang dibaca dari kode dianggap tidak tepercaya: diperiksa dan dibersihkan dulu.
// ============================================================
import { KERJA, KELUARGA, JURNAL, JABATAN, AKHIR, LENCANA, JENJANG } from './data.js';
import { cari, cariChat, naikkan, MOMEN, FOKUS } from './inti.js';
import { avSah } from './gambar.js'; import { LATAR } from './pekan.js'; import { uraiMhs, PERAN } from './orang.js'; import { TIPE } from './jejak.js';
const KUNCI = 'orangkampus.v1', AWAL = 'OK1', BATAS = 200000;
const BAWAAN = { v: 1, main: null, nama: '', av: null, atur: { musik: .6, efek: .9, getar: true, ringan: false }, akhir: {}, tipe: {}, lencana: [], harian: {}, tahu: {}, buka: 0, hariTerakhir: '' };
export const S = JSON.parse(JSON.stringify(BAWAAN));
export function muat() { try { const j = JSON.parse(localStorage.getItem(KUNCI) || 'null'); if (j && j.v === 1) { Object.assign(S, j); S.atur = { ...BAWAAN.atur, ...j.atur }; if (S.main) { const lama = S.main.batas === undefined; try { naikkan(S.main); if (!sah(S.main)) throw 0; if (lama) S.baruNaik = 1; } catch (e) { S.mainRusak = S.main; S.main = null; } } } } catch (e) { /* mulai dari awal */ } }
export function simpan() { try { localStorage.setItem(KUNCI, JSON.stringify(S)); return true; } catch (e) { return false; } }
export function hapus() { const a = S.atur; Object.assign(S, JSON.parse(JSON.stringify(BAWAAN)), { atur: a }); simpan(); }

// ---------- kompresi LZW (lebar bit bertambah 9-16), tanpa bergantung pada kemampuan peramban ----------
export function kempis(bytes) {
  const out = []; let buf = 0, n = 0;
  const tulis = (v, w) => { buf |= v << n; n += w; while (n >= 8) { out.push(buf & 255); buf >>>= 8; n -= 8; } };
  let dict = new Map(), next = 257, w = 9, cur = -1;
  for (const b of bytes) {
    if (cur < 0) { cur = b; continue; }
    const k = cur * 256 + b, d = dict.get(k);
    if (d !== undefined) { cur = d; continue; }
    tulis(cur, w);
    dict.set(k, next++);
    if (next > (1 << w) && w < 16) w++;
    if (next >= 65535) { tulis(256, w); dict = new Map(); next = 257; w = 9; }
    cur = b;
  }
  if (cur >= 0) tulis(cur, w);
  if (n > 0) out.push(buf & 255);
  return Uint8Array.from(out);
}
export function kembang(bytes, batas = 8e6) {
  const out = []; let pos = 0, buf = 0, n = 0;
  let pre = [], suf = [], next = 257, w = 9, prev = -1;
  const baca = () => { while (n < w) { if (pos >= bytes.length) return -1; buf |= bytes[pos++] << n; n += 8; } const v = buf & ((1 << w) - 1); buf >>>= w; n -= w; return v; };
  const urai = (c) => { const st = []; while (c > 256) { st.push(suf[c]); c = pre[c]; } st.push(c); return st.reverse(); };
  for (;;) {
    const c = baca(); if (c < 0) break;
    if (c === 256) { pre = []; suf = []; next = 257; w = 9; prev = -1; continue; }
    let s;
    if (prev < 0) { if (c > 255) throw new Error('rusak'); s = [c]; }
    else {
      if (c < next) s = urai(c); else if (c === next) { s = urai(prev); s = [...s, s[0]]; } else throw new Error('rusak');
      pre[next] = prev; suf[next] = s[0]; next++;
    }
    for (const b of s) out.push(b);
    if (out.length > batas) throw new Error('terlalu besar');
    prev = c;
    if (next + 1 > (1 << w) && w < 16) w++;
  }
  return Uint8Array.from(out);
}
const ABJAD = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
function keTeks(b) { let s = ''; for (let i = 0; i < b.length; i += 3) { const v = (b[i] << 16) | ((b[i + 1] || 0) << 8) | (b[i + 2] || 0); s += ABJAD[v >> 18] + ABJAD[(v >> 12) & 63] + (i + 1 < b.length ? ABJAD[(v >> 6) & 63] : '') + (i + 2 < b.length ? ABJAD[v & 63] : ''); } return s; }
function dariTeks(t) { const o = []; let v = 0, n = 0; for (const ch of t) { const k = ABJAD.indexOf(ch); if (k < 0) throw new Error('huruf'); v = (v << 6) | k; n += 6; if (n >= 8) { n -= 8; o.push((v >> n) & 255); v &= (1 << n) - 1; } } return Uint8Array.from(o); }
export function periksaAngka(b) { let h = 2166136261; for (const x of b) { h ^= x; h = Math.imul(h, 16777619); } return (h >>> 0).toString(36).toUpperCase(); }


// ---------- pembersihan: tanda yang bisa menjadi HTML dibuang dari semua teks dan nama isian ----------
const TERLARANG = new Set(['__proto__', 'constructor', 'prototype']);
export function bersih(v, dalam = 0) {
  if (dalam > 12) return null;
  if (typeof v === 'string') return v.replace(/[<>`]/g, '').replace(/"/g, '”').slice(0, 400);
  if (typeof v === 'number') return Number.isFinite(v) ? v : 0;
  if (typeof v === 'boolean' || v === null) return v;
  if (Array.isArray(v)) return v.slice(0, 2000).map(x => bersih(x, dalam + 1));
  if (typeof v === 'object') { const o = {}; for (const k of Object.keys(v).slice(0, 3000)) { if (TERLARANG.has(k)) continue; o[k.replace(/[<>"`]/g, '').slice(0, 80)] = bersih(v[k], dalam + 1); } return o; }
  return null;
}
const obj = x => !!x && typeof x === 'object' && !Array.isArray(x), ada = (t, k) => Object.prototype.hasOwnProperty.call(t, k);
const angka = (x, a, b) => typeof x === 'number' && Number.isFinite(x) && x >= a && x <= b;
const kelMhs = k => k === null || !!uraiMhs(k) || typeof k === 'string';
const SIS = ['fokus', 'surat', 'berangkat', 'naskahSiap', 'terbit', 'revisi', 'ditolak', 'hibahBuka', 'hibahHasil', 'tetap', 'tawaranS3', 'tesBahasa', 'jabatan', 'jabSelesai', 'sakit', 'dompet'];
export function sah(s) {
  if (!(obj(s) && s.v === 1 && ['kartu', 'agenda', 'cermin', 'naik', 'puncak', 'tamat'].includes(s.fase) && ['l', 'p'].includes(s.jk) && [0, 1, 2].includes(s.tokoh) && ada(KERJA, s.kerja) && typeof s.nama === 'string'
    && ['en', 'r', 'p', 'sm', 'a'].every(k => angka(s[k], 0, 100)) && angka(s.u, -1e4, 1e6) && Number.isInteger(s.lv) && angka(s.lv, 0, JENJANG.length - 1) && Number.isInteger(s.sem) && angka(s.sem, 1, 60) && angka(s.pk, -1, 8) && angka(s.karya, 0, 9999) && angka(s.giliran, 0, 9999)
    && ['kel', 's3', 'flag', 'tag', 'tagSem'].every(k => obj(s[k])) && ['kini', 'kirim', 'rak', 'terbit', 'antre', 'pernah', 'pernahChat', 'jab', 'pernahJab', 'lencana', 'kabar', 'riwayat'].every(k => Array.isArray(s[k]))
    && ada(KELUARGA, s.kel.jenis) && angka(s.kel.anak, 0, 60) && ['belum', 'siapLN', 'siap', 'jalan', 'lulus'].includes(s.s3.st) && angka(s.s3.dis, 0, 100) && angka(s.s3.sem, 0, 60) && angka(s.s3.bhs, 0, 100))) return false;
  if (s.naskah && !(obj(s.naskah) && angka(s.naskah.prog, 0, 100) && angka(s.naskah.mutu, 0, 200))) return false;
  const naskah = n => obj(n) && ada(JURNAL, n.j) && angka(n.sisa, -9, 99) && angka(n.mutu, -200, 400);
  if (!s.kirim.every(naskah) || !s.jab.every(j => obj(j) && ada(JABATAN, j.id) && angka(j.sisa, 0, 99)) || !s.antre.every(a => obj(a) && ada(cari, a.id)) || !s.pernahJab.every(j => ada(JABATAN, j))) return false;
  if (s.fase === 'tamat' && !ada(AKHIR, s.akhir)) return false; if (s.fase === 'cermin' && !obj(s.laporan)) return false;
  if (!(obj(s.mhs) && PERAN.every(p => obj(s.mhs[p]) && Number.isInteger(s.mhs[p].i) && angka(s.mhs[p].i, 0, 30) && angka(s.mhs[p].lulus, -30, 99) && angka(s.mhs[p].masuk, -30, 99)) && ['dekat', 'kenang', 'cs'].every(k => obj(s[k])) && obj(s.cs.keg) && ['alumni', 'wisuda', 'janji', 'situasi'].every(k => Array.isArray(s[k])))) return false;
  if (!s.alumni.every(a => obj(a) && uraiMhs(a.k) && angka(a.sem, -9, 99) && angka(a.kerja, 0, 11)) || !s.wisuda.every(w => obj(w) && uraiMhs(w.key) && [0, 1, 2].includes(w.v)) || !s.janji.every(j => obj(j) && typeof j.t === 'string' && typeof j.g === 'string' && angka(j.butuh, 1, 9) && angka(j.ada, 0, 9) && angka(j.batas, 0, 9999) && kelMhs(j.k))) return false;
  if ((s.av && !avSah(s.jk, s.av)) || (s.latar && !ada(LATAR, s.latar)) || (s.fokus && !ada(FOKUS, s.fokus)) || (s.cuplik && !ada(cari, s.cuplik)) || !angka(s.kel.anak2, 0, 60)) return false;
  if (!angka(s.batas, 1, 99) || !angka(s.umur0, 18, 60) || !obj(s.keg) || !Object.values(s.keg).every(n => angka(n, 0, 9999)) || !obj(s.butuh) || typeof s.surat !== 'string' || s.surat.length > 200 || (s.tipe && !ada(TIPE, s.tipe))) return false;
  if (s.kini.some(c => ['revisi', 'ditolak'].includes(c.id)) && !obj(s.revisiData)) return false; if (s.kini.some(c => c.id === 'naskahSiap') && !s.naskah) return false;
  return s.kini.every(c => obj(c) && (c.k === 'momen' ? ada(MOMEN, c.id) && obj(c.d) && [0, 1, 2].includes(c.d.r) && angka(c.d.n, 0, 9) : c.k === 'momenAkhir' ? ada(MOMEN, c.id) && obj(c.d) && ['baik', 'cukup', 'kurang'].includes(c.d.h) : c.id === 'wisuda' ? [0, 1, 2].includes(c.v) && obj(c.d) && !!uraiMhs(c.d.key) : c.k === 'chat' ? ada(cariChat, c.id) : c.k === 'kej' ? ada(cari, c.id) : c.k === 'sis' && SIS.includes(c.id) && (!['terbit'].includes(c.id) || (c.d && ada(JURNAL, c.d.j))) && (!['jabatan', 'jabSelesai'].includes(c.id) || (c.d && ada(JABATAN, c.d.id))) && (c.id !== 'fokus' || (c.d && Array.isArray(c.d.l) && c.d.l.length === 3 && c.d.l.every(f => ada(FOKUS, f)))) && (c.id !== 'tesBahasa' || (c.d && angka(c.d.skor, 0, 9)))));
}
export function buatKode() { const b = kempis(new TextEncoder().encode(JSON.stringify({ main: S.main, nama: S.nama, av: S.av, akhir: S.akhir, tipe: S.tipe, lencana: S.lencana, harian: S.harian }))); return `${AWAL}.${keTeks(b)}.${periksaAngka(b)}`; }
export function bacaKode(t) {
  t = String(t || '').replace(/\s+/g, ''); if (t.length > BATAS) throw new Error('Kodenya terlalu panjang.');
  const [a, isi, cek] = t.split('.'); if (a !== AWAL || !isi || !cek) throw new Error('Ini bukan kode cadangan Orang Kampus.');
  let j; try { const b = dariTeks(isi); if (periksaAngka(b) !== cek) throw 0; j = bersih(JSON.parse(new TextDecoder().decode(kembang(b)))); } catch (e) { throw new Error('Kodenya tidak lengkap. Coba salin ulang dari awal sampai akhir.'); }
  try { if (obj(j) && obj(j.main)) naikkan(j.main); } catch (e) { throw new Error('Isi kodenya tidak bisa dibaca.'); }
  if (!obj(j) || (j.main && !sah(j.main))) throw new Error('Isi kodenya tidak bisa dibaca.');
  const h = {}; if (obj(j.harian)) for (const k of Object.keys(j.harian)) if (/^\d{4}-\d\d-\d\d$/.test(k) && [0, 1, 2].includes(j.harian[k])) h[k] = j.harian[k];
  const ak = {}; if (obj(j.akhir)) for (const k of Object.keys(AKHIR)) if (j.akhir[k]) ak[k] = 1;
  const tp = {}; if (obj(j.tipe)) for (const k of Object.keys(TIPE)) if (j.tipe[k]) tp[k] = 1;
  return { tipe: tp, main: j.main || null, nama: String(j.nama || '').slice(0, 16), av: obj(j.av) && ['l', 'p'].includes(j.av.jk) && avSah(j.av.jk, j.av) ? j.av : null, akhir: ak, lencana: (Array.isArray(j.lencana) ? j.lencana : []).filter(k => ada(LENCANA, k)), harian: h };
}
