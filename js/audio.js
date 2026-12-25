// ============================================================
//  ORANG KAMPUS — SUARA
//  Semua bunyi sudah jadi sebelum bermain, bunyi bersamaan dibatasi, dan berhenti saat aplikasi ditinggalkan.
//  Saat tokoh kelelahan, musik diredam lewat penyaring.
// ============================================================
import { LAMA } from './suara-peta.js';
const EFEK = ['klik', 'pilih', 'batal', 'chat', 'kirim', 'stempel', 'ketik', 'kertas', 'naik', 'turun', 'koin', 'sukses', 'gagal', 'jantung', 'jam'], MAKS = 8;
export const A = {
  ctx: null, vol: { musik: .6, efek: .9 }, buf: {}, mbuf: {}, kini: null, mau: null, aktif: 0, akhir: {}, redam: false,
  mulai() {
    if (this.ctx) return this.lanjut(); const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    try { this.ctx = new AC({ latencyHint: 'interactive' }); } catch (e) { return; }
    const c = this.ctx, lim = c.createDynamicsCompressor(); lim.threshold.value = -9; lim.ratio.value = 12; lim.attack.value = .003; lim.release.value = .15; lim.connect(c.destination);
    this.gE = c.createGain(); this.gE.connect(lim); this.gM = c.createGain(); this.gM.connect(lim); this.saring = c.createBiquadFilter(); this.saring.type = 'lowpass'; this.saring.frequency.value = this.redam ? 620 : 18000; this.saring.connect(this.gM);
    this.terapkan(); this.lanjut(); EFEK.forEach(n => this.ambil(`audio/${n}.wav`).then(b => { this.buf[n] = b; }).catch(() => { })); if (this.mau) this.musik(this.mau);
  },
  async ambil(u) { const r = await fetch(u); if (!r.ok) throw 0; const a = await r.arrayBuffer(); return new Promise((ok, no) => { const p = this.ctx.decodeAudioData(a, ok, no); if (p && p.then) p.then(ok, no); }); },
  terapkan() { if (!this.ctx) return; const t = this.ctx.currentTime; this.gE.gain.setTargetAtTime(this.vol.efek * .8, t, .03); this.gM.gain.setTargetAtTime(this.vol.musik * .75, t, .06); },
  main(n, o = {}) {
    const b = this.buf[n], c = this.ctx; if (!b || !c || c.state !== 'running' || !this.vol.efek || this.aktif >= MAKS) return; const t = c.currentTime; if (t - (this.akhir[n] || -9) < .05) return; this.akhir[n] = t;
    const s = c.createBufferSource(), g = c.createGain(); s.buffer = b; s.playbackRate.value = o.laju || 1; g.gain.value = o.v ?? 1; s.connect(g); g.connect(this.gE); this.aktif++; s.onended = () => { this.aktif--; g.disconnect(); }; s.start(t + (o.tunda || 0));
  },
  async musik(n) {
    this.mau = n; if (!this.ctx || (this.kini && this.kini.n === n)) return;
    if (!this.mbuf[n]) { try { this.mbuf[n] = await this.ambil(`audio/m-${n}.mp3`); } catch (e) { return; } if (this.mau !== n || (this.kini && this.kini.n === n)) return; }
    const c = this.ctx, t = c.currentTime; if (this.kini) { const k = this.kini; k.g.gain.setTargetAtTime(0, t, .25); k.s.stop(t + 1.6); }
    const s = c.createBufferSource(), g = c.createGain(); s.buffer = this.mbuf[n]; s.loop = true; s.loopStart = .1; s.loopEnd = .1 + LAMA[n]; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + .7); s.connect(g); g.connect(this.saring); s.start(t + .03, .14); this.kini = { n, s, g };
  },
  suasana(lelah) { this.redam = lelah; if (this.ctx) this.saring.frequency.setTargetAtTime(lelah ? 620 : 18000, this.ctx.currentTime, .5); },
  jeda() { if (this.ctx && this.ctx.state === 'running') this.ctx.suspend().catch(() => { }); }, lanjut() { if (this.ctx && this.ctx.state !== 'running') { const p = this.ctx.resume(); if (p) p.catch(() => { }); } },
};
