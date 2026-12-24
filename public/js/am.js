// Âm thanh: nhạc lặp, tiếng động, và giọng "lắp bắp" riêng cho từng nhân vật
let C, buN = {}, tin, gN, gT, dangChay = {}, sanSang; export const chinh = { nhac: .6, tieng: .9 };
try { Object.assign(chinh, JSON.parse(localStorage.getItem('am_luong') || '{}')); } catch { }
export function dat(k, v) { chinh[k] = v; try { localStorage.setItem('am_luong', JSON.stringify(chinh)); } catch { } if (C) (k === 'nhac' ? gN : gT).gain.setTargetAtTime(v, C.currentTime, .05); }
async function lay(t) { return buN[t] ??= fetch(`am/${t}.mp3`).then((r) => { if (!r.ok) throw Error(t); return r.arrayBuffer(); }).then((b) => C.decodeAudioData(b)).catch(() => null); }
// gọi trong lần chạm đầu tiên vì trình duyệt không cho tự phát tiếng
export function mo() {
  if (C) { if (C.state !== 'running') C.resume(); return sanSang; } C = new (window.AudioContext || window.webkitAudioContext)(); const nen = C.createDynamicsCompressor(); nen.connect(C.destination); gN = C.createGain(); gT = C.createGain(); gN.gain.value = chinh.nhac; gT.gain.value = chinh.tieng; gN.connect(nen); gT.connect(nen); C.resume();
  document.addEventListener('visibilitychange', () => document.hidden ? C.suspend() : C.resume()); return sanSang = fetch('am/am.json').then((r) => r.json()).then((d) => { tin = d; Object.keys(d).forEach(lay); }).catch(() => { tin = {}; });
}
export async function tieng(t, to = 1) { if (!C) return; const b = await lay(t); if (!b) return; const n = C.createBufferSource(), g = C.createGain(); n.buffer = b; g.gain.value = to; n.connect(g).connect(gT); n.start(); return n; }
// ds: { tên: âm lượng }. Bài nào không có trong ds thì nhỏ dần rồi tắt; bài mới thì lớn dần. Hai lớp cùng bắt đầu một lúc nên luôn khớp nhịp.
let lan = 0;
export async function nhac(ds) {
  if (!C) return; const l = ++lan; await sanSang; const ten = Object.keys(ds), bs = await Promise.all(ten.map(lay)); if (l !== lan) return; const t = C.currentTime;
  for (const k in dangChay) if (!(k in ds)) { const { n, g } = dangChay[k]; g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(0, t, .18); n.stop(t + 1.2); delete dangChay[k]; }
  ten.forEach((k, i) => { if (dangChay[k] || !bs[i]) return; const n = C.createBufferSource(), g = C.createGain(); n.buffer = bs[i]; const L = tin[k]?.lap; if (L) { n.loop = true; n.loopStart = .15; n.loopEnd = .15 + L; } g.gain.value = 0; g.gain.setTargetAtTime(ds[k], t, .12); n.connect(g).connect(k.startsWith('s_') ? gT : gN); n.start(t + .05, L ? .25 : 0); dangChay[k] = { n, g }; });
}
export function to(k, v) { const d = dangChay[k]; if (d) d.g.gain.setTargetAtTime(v, C.currentTime, .35); }
// Khô Lâu lách cách cao và nhanh, bác Ba Tô ồm ồm chậm
export function lap(ai, chu) {
  if (!C) return; const n = Math.min(16, chu.split(' ').length * 1.6 | 0), bac = ai === 'bac', b = bac ? .125 : .088; for (let i = 0; i < n; i++) { const t = C.currentTime + .05 + i * b, o = C.createOscillator(), f = C.createBiquadFilter(), g = C.createGain(), h = (chu.charCodeAt(i * 2 % chu.length) % 7) / 7, c = /[?!]$/.test(chu) ? i / n * .25 : -i / n * .12, p = (bac ? 105 : 560) * (1 + h * .35 + c); o.type = bac ? 'sawtooth' : 'triangle'; o.frequency.setValueAtTime(p * 1.12, t); o.frequency.exponentialRampToValueAtTime(p, t + b * .7); f.type = bac ? 'bandpass' : 'lowpass'; f.Q.value = bac ? 2.2 : 1; f.frequency.setValueAtTime(bac ? 420 + h * 700 : 2600, t); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(bac ? .5 : .2, t + .012); g.gain.exponentialRampToValueAtTime(.001, t + b * .92); o.connect(f).connect(g).connect(gT); o.start(t); o.stop(t + b); }
}
export const ngu = () => C;
