import { layCau } from './noi.js'; import { CAI } from './may.js';
// Âm thanh. "Bàn trộn" dùng chung cho lúc chơi (AudioContext) và lúc xuất video (OfflineAudioContext), nên video nghe y như khi chơi.
const kho = {}, buN = {}; let C, tin, sanSang, song; export const chinh = { nhac: .6, tieng: .9, noi: 1 };
try { Object.assign(chinh, JSON.parse(localStorage.getItem('am_luong') || '{}')); } catch { }
const lay = (t) => buN[t] ??= fetch(`am/${t}.mp3`).then((r) => { if (!r.ok) throw Error(t); return r.arrayBuffer(); }).then((b) => (C || new OfflineAudioContext(1, 1, 48000)).decodeAudioData(b)).then((b) => (kho[t] = b)).catch(() => { delete buN[t]; return null; });
export const napHet = () => sanSang ??= fetch('am/am.json').then((r) => r.json()).then((d) => { tin = d; return Promise.all(Object.keys(d).map(lay)); }).catch(() => { tin ??= {}; });
// giọng nói: mỗi màn một file, chơi tới màn nào mới tải màn đó
const giongMan = {}, nhoNoi = {};
export const napNoi = (so) => (nhoNoi[so] ??= fetch(`am/noi/m${so}.mp3`).then((r) => { if (!r.ok) throw Error(so); return r.arrayBuffer(); }).then((b) => (C || new OfflineAudioContext(1, 1, 48000)).decodeAudioData(b)).then((b) => (giongMan[so] = b)).catch(() => { delete nhoNoi[so]; return null; }));
function banTron(X, luong) {
  const nen = X.createDynamicsCompressor(), locTram = X.createBiquadFilter(), ra = X.createGain(), gN = X.createGain(), gT = X.createGain(), gV = X.createGain(), ha = X.createGain(), chay = {}; let dang = null; /* loa điện thoại không phát nổi tiếng quá trầm, cố phát thì bị rè, nên lọc bỏ. Bộ nén chỉ giữ đỉnh, rồi hạ xuống để không chạm trần. */ locTram.type = 'highpass'; locTram.frequency.value = 85; nen.threshold.value = -16; nen.knee.value = 12; nen.ratio.value = 6; nen.attack.value = .003; nen.release.value = .22; ra.gain.value = .82; nen.connect(locTram).connect(ra).connect(X.destination); gN.gain.value = luong.nhac; gT.gain.value = luong.tieng; gV.gain.value = luong.noi ?? 1; gV.connect(nen); gN.connect(ha).connect(nen); gT.connect(nen);
  return {
    gN, gT, gV,
    // nói một câu, nhạc nhỏ xuống trong lúc nói. Trả về false nếu màn này chưa tải được giọng
    noi(so, n, at) { const b = giongMan[so], c = layCau(so, ...n); if (!b || !c) return false; this.imNoi(at); const v = X.createBufferSource(), g = X.createGain(), t = at + .02; v.buffer = b; v.connect(g).connect(gV); v.start(t, c[0], c[1] + .2); dang = { v, g }; if (luong.noi !== 0) { ha.gain.cancelScheduledValues(at); ha.gain.setTargetAtTime(.5, at, .06); ha.gain.setTargetAtTime(1, t + c[1], .22); } return true; },
    imNoi(at) { if (!dang) return; const { v, g } = dang; dang = null; g.gain.setTargetAtTime(0, at, .025); try { v.stop(at + .15); } catch { } ha.gain.cancelScheduledValues(at); ha.gain.setTargetAtTime(1, at, .15); },
    tieng(t, to, at) { const b = kho[t]; if (!b) return; const n = X.createBufferSource(), g = X.createGain(); n.buffer = b; g.gain.value = to; n.connect(g).connect(gT); n.start(at); },
    // ds: { tên: âm lượng }. Bài không có trong ds thì nhỏ dần rồi tắt. Hai lớp nhạc bắt đầu cùng lúc nên luôn khớp nhịp.
    nhac(ds, t) {
      for (const k in chay) if (!(k in ds)) { const { n, g } = chay[k]; g.gain.setTargetAtTime(0, t, .18); n.stop(t + 1.2); delete chay[k]; }
      for (const k in ds) { if (chay[k]) { this.to(k, ds[k], t); continue; } if (!kho[k]) continue; const n = X.createBufferSource(), g = X.createGain(), L = tin[k]?.lap; n.buffer = kho[k]; if (L) { n.loop = true; n.loopStart = .15; n.loopEnd = .15 + L; } g.gain.setValueAtTime(0, t); g.gain.setTargetAtTime(ds[k], t, .12); n.connect(g).connect(k.startsWith('s_') ? gT : gN); n.start(t + .05, L ? .25 : 0); chay[k] = { n, g, v: ds[k] }; }
    },
    to(k, v, t) { const d = chay[k]; if (d && Math.abs(d.v - v) > .008) { d.v = v; d.g.gain.setTargetAtTime(v, t, .35); } },
    // giọng lắp bắp, chỉ dùng khi chưa tải được giọng thật
    lap(ai, chu, at, giong) { const [tan, loai, b] = giong?.[ai] || [500, 'triangle', .09], n = Math.min(16, chu.split(' ').length * 1.6 | 0), bac = loai !== 'triangle'; for (let i = 0; i < n; i++) { const t = at + .05 + i * b, o = X.createOscillator(), f = X.createBiquadFilter(), g = X.createGain(), h = (chu.charCodeAt(i * 2 % chu.length) % 7) / 7, c = /[?!]$/.test(chu) ? i / n * .25 : -i / n * .12, p = tan * (1 + h * .35 + c); o.type = loai; o.frequency.setValueAtTime(p * 1.12, t); o.frequency.exponentialRampToValueAtTime(p, t + b * .7); f.type = bac ? 'bandpass' : 'lowpass'; f.Q.value = bac ? 2.2 : 1; f.frequency.setValueAtTime(bac ? 300 + tan + h * 700 : 2600, t); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(bac ? .5 : tan < 300 ? .34 : .2, t + .012); g.gain.exponentialRampToValueAtTime(.001, t + b * .92); o.connect(f).connect(g).connect(gT); o.start(t); o.stop(t + b); } },
  };
}
// gọi trong lần chạm đầu tiên vì trình duyệt không cho tự phát tiếng
export function mo() {
  if (C) { if (C.state !== 'running') C.resume(); return; } C = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'playback' }); /* bộ đệm dài hơn, máy yếu không bị lụp bụp */ song = banTron(C, chinh); C.resume(); napHet();
  document.addEventListener('visibilitychange', () => document.hidden ? C.suspend() : C.resume());
}
export function dat(k, v) { chinh[k] = v; try { localStorage.setItem('am_luong', JSON.stringify(chinh)); } catch { } if (C) ({ nhac: song.gN, tieng: song.gT, noi: song.gV })[k].gain.setTargetAtTime(v, C.currentTime, .05); }
let lan = 0;
export async function tieng(t, to = 1) { if (!C) return; if (!kho[t]) await lay(t); song.tieng(t, to, C.currentTime); }
export async function nhac(ds) { if (!C) return; const l = ++lan; if (Object.keys(ds).some((k) => !kho[k])) { await napHet(); if (l !== lan) return; } song.nhac(ds, C.currentTime); }
export const to = (k, v) => { if (C) song.to(k, v, C.currentTime); }, lap = (ai, chu, at, giong) => { if (C) song.lap(ai, chu, C.currentTime, giong); };
export const noi = (so, n) => !!C && (chinh.noi === 0 || song.noi(so, n, C.currentTime)), imNoi = () => { if (C) song.imNoi(C.currentTime); };
export const im = (o) => { if (C) o ? C.suspend() : C.resume(); };
const TO = { s_san1: .7, s_san2: .7, s_san3: .7, s_tho: .8, s_lanh: .8, s_vai: .7, s_goi: .8 }, HU = { s_hu: .2, s_gao: .25, s_chom: .4 }; // TO: tiếng nào to quá thì hạ ở đây. HU: khi người chơi tắt hù doạ
// Đổi việc xảy ra trong màn thành tiếng. B là bàn trộn (hoặc chính module này lúc chơi), at là giây (chỉ cần khi xuất video)
export function nghe(s, B, at) {
  for (const e of s.ra.splice(0)) { if (e.sfx) B.tieng(e.sfx, (TO[e.sfx] ?? 1) * (CAI.nhe ? HU[e.sfx] ?? 1 : 1), at); if (e.im) B.imNoi(at); if (e.rm && at === undefined) try { navigator.vibrate?.(e.rm); } catch { } if (e.noi && !B.noi(s.so, e.noi, at)) B.lap(...e.noi.slice(0, 2), at, s.giong); }
  const a = s.D.am(s); for (const k of s.D.nenAm) B.to(k, a[k] || 0, at);
}
// chạy lại cả màn thật nhanh, không hình, để trộn tiếng cho video
export async function tronVideo(tc, dai, F, nen) {
  await Promise.all([napHet(), napNoi(tc.s.so)]); const X = new OfflineAudioContext(2, Math.ceil(dai * 48000), 48000), B = banTron(X, { nhac: .6, tieng: .9, noi: 1 }); B.nhac(nen, 0);
  for (let i = 0; i / F < dai; i++) { nghe(tc.s, B, i / F); if (tc.cam) { B.tieng('s_cam', 1, i / F); tc.cam = 0; } if (tc.tha) { B.tieng('s_tha', .6, i / F); tc.tha = 0; } tc.buoc(1 / F); }
  const b = await X.startRendering(), m = Math.round(.5 * 48000); for (let k = 0; k < 2; k++) { const d = b.getChannelData(k); for (let i = 0; i < m; i++) d[d.length - 1 - i] *= i / m; } return b;
}
export const ngu = () => C;
