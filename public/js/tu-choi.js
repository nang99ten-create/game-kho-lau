// Tự chơi và quay video. Thao tác chậm rãi cho người xem kịp nhìn.
import * as M from './man1.js'; import * as V from './ve.js'; import * as A from './am.js';
const NGHI = .7, KEO = 1.25, F = 30, DICH = { noi: [655, 1400], nap: [660, 1180], bac: [585, 830], meo: [170, 1440], bep: [660, 1780], cai: [170, 1030] };
export const CACH = [
  { ten: 'Thắng, có làm sai một lần cho vui', ds: [['nap', 'nap'], ['rau', 'noi'], ['dao', 'cai'], ['cai', 'bac'], ['ca', 'meo'], ['radio', 'bac']] },
  { ten: 'Thắng nhanh, làm đúng hết', ds: [['rau', 'noi'], ['dao', 'cai'], ['cai', 'bac'], ['ca', 'meo'], ['radio', 'bac']] },
  { ten: 'Thua, làm sai hết', ds: [['ot', 'noi'], ['quat', 'bep'], ['radio', 'bac']] },
];
export function tuChoi(cach) {
  const s = M.moi(); M.batDau(s, 'mo'); let i = 0, q = 0; const o = {
    s, giu: null, tay: null, buoc(dt) {
      M.buoc(s, dt); if (s.viec || s.ket) { q = 0; o.giu = o.tay = null; return; } const v = cach.ds[i]; if (!v) return; q += dt; if (q < NGHI) return;
      const [k, d] = v, m = M.MON[k], [x1, y1] = DICH[d], u = Math.min(1, (q - NGHI) / KEO), p = V.em((u - .16) / .84), x = m.x + (x1 - m.x) * p, y = m.y + (y1 - m.y) * p - Math.sin(p * Math.PI) * 90;
      if (!o.giu) o.cam = 1; o.giu = { k, x, y }; o.tay = { x, y, u }; if (u >= 1) { o.giu = o.tay = null; o.tha = 1; q = 0; i++; M.tha(s, k, x1, y1); }
    },
  }; return o;
}
export function daiCach(cach) { const t = tuChoi(cach); let n = 0; while (!t.s.xong && n < 120 * F) { t.buoc(1 / F); n++; } return n / F + .4; }
export function veTuChoi(g, t) {
  V.ve(g, t.s, { giu: t.giu, sach: 1 }); if (!t.tay) return; const { x, y, u } = t.tay, r = 40 + 26 * Math.max(0, 1 - u * 7); g.save(); g.globalAlpha = Math.min(1, u * 12); g.fillStyle = 'rgba(255,255,255,.35)'; g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 7; g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 14; g.beginPath(); g.arc(x + 30, y + 26, r, 0, 7); g.fill(); g.stroke(); g.restore();
}
// xuất MP4 1080x1920 ngay trong trình duyệt; hien là canvas để người dùng xem trong lúc chờ
export async function quay(cach, hien, bao, dung) {
  const MB = await import('../lib/mediabunny.min.mjs'), dai = daiCach(cach), n = Math.round(dai * F); bao(0, 'Đang trộn tiếng');
  let codec = null; for (const x of ['avc', 'vp9', 'av1']) if (await MB.canEncodeVideo(x, { width: V.W, height: V.H, bitrate: 1e7 })) { codec = x; break; } if (!codec) throw Error('Trình duyệt này không xuất được video. Hãy dùng Chrome, Edge hoặc Cốc Cốc bản mới trên máy tính.');
  const am = await A.tronVideo(tuChoi(cach), n / F, F), c = new OffscreenCanvas(V.W, V.H), g = c.getContext('2d', { alpha: false }); if (!await MB.canEncodeAudio('aac', { numberOfChannels: 2, sampleRate: 48000, bitrate: 192000 })) (await import('../lib/aac.mjs')).registerAacEncoder();
  const ra = new MB.Output({ format: new MB.Mp4OutputFormat({ fastStart: 'in-memory' }), target: new MB.BufferTarget() }), hs = new MB.CanvasSource(c, { codec, bitrate: 1e7, keyFrameInterval: 2 }), as = new MB.AudioBufferSource({ codec: 'aac', bitrate: 192000 });
  ra.addVideoTrack(hs, { frameRate: F }); ra.addAudioTrack(as); await ra.start(); const pa = as.add(am).then(() => as.close()), t = tuChoi(cach);
  for (let i = 0; i < n; i++) {
    if (dung()) { await ra.cancel(); return null; } veTuChoi(g, t); const mo = Math.max(0, (i - (n - 10)) / 10); if (mo) { g.fillStyle = `rgba(0,0,0,${mo})`; g.fillRect(0, 0, V.W, V.H); }
    await hs.add(i / F, 1 / F); t.buoc(1 / F); if (i % 6 === 0) { hien.drawImage(c, 0, 0); bao(i / n, `Đang quay ${Math.round(i / n * 100)}%`); await new Promise((r) => setTimeout(r)); }
  }
  bao(1, 'Đang đóng gói'); await pa; await ra.finalize(); return { blob: new Blob([ra.target.buffer], { type: 'video/mp4' }), dai: n / F };
}
