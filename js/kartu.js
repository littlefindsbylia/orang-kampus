// ============================================================
//  ORANG KAMPUS — KARTU BAGIKAN (gambar 1080 x 1920 untuk story) & tautan
// ============================================================
import { wajah, toga, latar, sinar, O } from './gambar.js';
import { CONFIG } from './data.js';
const W = 1080, H = 1920, HOST = CONFIG.alamat.replace(/^https?:\/\/|\/$/g, '');
const svgGambar = (isi, w, h, vb) => new Promise((ok, no) => { const im = new Image(); im.onload = () => ok(im); im.onerror = no; im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${vb}">${isi}</svg>`); });
function kotak(c, x, y, w, h, r, f, g = 9) { c.beginPath(); c.roundRect ? c.roundRect(x, y, w, h, r) : c.rect(x, y, w, h); c.fillStyle = f; c.fill(); if (g) { c.lineWidth = g; c.strokeStyle = O; c.stroke(); } }
export function baris(c, t, w) { const o = []; let b = ''; for (const k of String(t).split(/\s+/)) { const u = b ? b + ' ' + k : k; if (c.measureText(u).width > w && b) { o.push(b); b = k; } else b = u; } if (b) o.push(b); return o; }
function tulis(c, t, x, y, w, z, tinggi, f, font, maks = 9, rata = 'center') { let u = z, l; do { c.font = `${font === 'Baloo' ? 700 : 400} ${u}px ${font}`; l = baris(c, t, w); u -= 2; } while (l.length > maks && u > 22); c.fillStyle = f; c.textAlign = rata; const s = (u + 2) / z * tinggi; l.forEach((b, i) => c.fillText(b, x, y + i * s)); return y + l.length * s; }
function logo(c, x, y, k) { c.save(); c.translate(x, y); c.rotate(-.05); c.scale(k, k); c.textAlign = 'center'; c.lineJoin = 'round'; for (const [t, dy, z, f, dx] of [['ORANG', 0, 168, '#ff7a3d', -40], ['KAMPUS', 158, 206, '#5a3fc0', 10]]) { c.font = `${z}px Lilita`; try { c.letterSpacing = '3px'; } catch (e) { /* lama */ } c.strokeStyle = O; c.fillStyle = O; c.lineWidth = 52; c.strokeText(t, dx, dy + 14); c.strokeStyle = '#fff'; c.lineWidth = 28; c.strokeText(t, dx, dy); c.fillStyle = f; c.fillText(t, dx, dy); } c.restore(); }
// d: { judul, sub, kata, pemain, eks, toga, tmp, angka: [[label, nilai]], ajakan, warna }
export async function buatKartu(d) {
  await Promise.all([document.fonts.load('60px Lilita', 'ORANG'), document.fonts.load('700 40px Baloo', 'ORANG')]).catch(() => { });
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d');
  c.drawImage(await svgGambar(`<rect width="540" height="1920" fill="#1fb8a6"/><rect x="540" width="540" height="1920" fill="#ffc62e"/>${sinar(540, 760)}`, W, H, '0 0 1080 1920'), 0, 0); logo(c, 540, 190, .62);
  kotak(c, 70, 372, 940, 1330, 54, '#fff6e3', 12);
  c.save(); c.beginPath(); c.roundRect ? c.roundRect(76, 378, 928, 470, [48, 48, 0, 0]) : c.rect(76, 378, 928, 470); c.clip();
  if (d.bingkai) c.drawImage(await svgGambar(`<rect width="400" height="203" fill="#efd9b0"/><path d="M130 -10 L270 -10 L330 210 H70Z" fill="#fff6c9"/><rect x="136" y="8" width="128" height="160" rx="8" fill="#d99a2b" stroke="${O}" stroke-width="5"/><rect x="146" y="18" width="108" height="140" rx="4" fill="#8fd3c6" stroke="${O}" stroke-width="3"/><clipPath id="kb"><rect x="147" y="19" width="106" height="138"/></clipPath><g clip-path="url(#kb)"><g transform="translate(200 100) scale(.3)">${wajah(d.pemain, d.eks)}${toga}</g></g><path d="M0 184 H400 V210 H0Z" fill="#b98a5b" stroke="${O}" stroke-width="4"/>`, 928, 470, '0 0 400 202.6'), 76, 378, 928, 470);
  else c.drawImage(await svgGambar(latar(d.tmp || 'ruang') + (d.pemain ? `<g transform="translate(200 122) scale(.42)">${wajah(d.pemain, d.eks || 'senang')}${d.toga ? toga : ''}</g>` : ''), 928, 470, '0 0 400 202.6'), 76, 378, 928, 470); c.restore();
  c.fillStyle = O; c.fillRect(70, 845, 940, 11);
  let y = 938; if (d.sub) { tulis(c, d.sub, 540, y, 840, 38, 46, '#8a5a2b', 'Baloo', 1); y += 74; } y = tulis(c, d.judul, 540, y + 10, 860, 74, 80, O, 'Lilita', 3) + 12;
  y = tulis(c, d.kata, 540, y, 850, d.pilihan ? 38 : 42, d.pilihan ? 47 : 54, '#4a3a5e', 'Baloo', d.pilihan ? 4 : d.angka ? 5 : 9) + 18;
  if (d.angka) { const n = d.angka.length, w = (860 - (n - 1) * 20) / n, ay = Math.max(y, 1360); d.angka.forEach(([l, v], i) => { const x = 110 + i * (w + 20); kotak(c, x, ay, w, 156, 28, '#fff', 8); tulis(c, String(v), x + w / 2, ay + 82, w - 20, 62, 60, d.warna || '#5a3fc0', 'Lilita', 1); tulis(c, l, x + w / 2, ay + 130, w - 16, 29, 30, O, 'Baloo', 1); }); }
  if (d.pilihan) d.pilihan.forEach(([t, ya], i) => { const py = Math.min(Math.max(y - 24, 1240), 1284) + i * 88; kotak(c, 120, py, 840, 76, 28, ya ? '#ffc62e' : '#fff', ya ? 8 : 5); c.font = '700 34px Baloo'; tulis(c, 'ABC'[i], 168, py + 51, 60, 40, 40, O, 'Lilita', 1); tulis(c, t, 214, py + 49, 720, 33, 34, O, 'Baloo', 1, 'left'); });
  kotak(c, 130, 1562, 820, 104, 52, d.warna || '#5a3fc0', 9); tulis(c, d.ajakan || 'Berani jadi orang kampus?', 540, 1629, 760, 45, 48, '#fff', 'Lilita', 1);
  tulis(c, HOST, 540, 1782, 1000, 44, 50, O, 'Lilita', 1); tulis(c, 'created by @littlefindsbylia', 540, 1842, 1000, 34, 40, O, 'Baloo', 1);
  return new Promise(ok => cv.toBlob(ok, 'image/png'));
}
export async function salin(t) { try { await navigator.clipboard.writeText(t); return true; } catch (e) { const a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(a); a.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (x) { /* gagal */ } a.remove(); return ok; } }
