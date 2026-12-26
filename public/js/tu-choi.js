// Tự chơi và quay video, dùng cho mọi màn. Thao tác chậm rãi cho người xem kịp nhìn.
import * as A from './am.js';
const NGHI = .7, KEO = 1.25, CHAM = .95, F = 30, em = (p) => { p = Math.min(1, Math.max(0, p)); return p * p * (3 - 2 * p); };
export function tuChoi(man, cach) {
  const { M } = man, s = M.moi(); M.batDau(s, 'mo'); let i = 0, q = 0; const o = {
    s, giu: null, tay: null, buoc(dt) {
      const coTro = s.tro; M.buoc(s, dt); if (coTro && s.viec) i++; if (s.viec || s.ket) { q = 0; o.giu = o.tay = null; return; } const v = cach.ds[i]; if (!v) { s.nguy = Math.min(100, s.nguy + dt * 30); return; } q += dt; if (v.tro && s.tro) { const p = man.D.tro[s.tro.b.tro].tu(s, s.tro, v.sai); M.nhap(s, p?.x ?? 0, p?.y ?? 0, !!p?.xuong); o.tay = p?.xuong ? { x: p.x - 30, y: p.y - 26, u: 1, nhan: 1 } : null; return; } if (q < NGHI) return;
      if (v.tro) return; const [k, d] = v, m = M.MON[k];
      if (m.cham) { const u = Math.min(1, (q - NGHI) / CHAM), p = em(u * 1.5), x = m.x + 150 * (1 - p) * (m.x > 700 ? -1 : 1), y = m.y + 260 * (1 - p); o.tay = { x: x - 20, y: y - 16, u, nhan: u > .72 }; if (u >= 1) { o.tay = null; q = 0; i++; M.tha(s, k); } return; }
      const [x1, y1] = M.tam(s, d), u = Math.min(1, (q - NGHI) / KEO), p = em((u - .16) / .84), x = m.x + (x1 - m.x) * p, y = m.y + (y1 - m.y) * p - Math.sin(p * Math.PI) * 90;
      if (!o.giu) o.cam = 1; o.giu = { k, x, y }; o.tay = { x, y, u }; if (u >= 1) { o.giu = o.tay = null; o.tha = 1; q = 0; i++; M.tha(s, k, x1, y1); }
    },
  }; return o;
}
export function daiCach(man, cach) { const t = tuChoi(man, cach); let n = 0; while (!t.s.xong && n < 240 * F) { t.buoc(1 / F); n++; } return n / F + .4; }
export function veTuChoi(man, g, t, khongChu) {
  man.V.ve(g, t.s, { giu: t.giu, sach: 1, khongChu }); if (!t.tay) return; const { x, y, u, nhan } = t.tay, r = t.giu ? 40 + 26 * Math.max(0, 1 - u * 7) : nhan ? 34 : 50; g.save(); g.globalAlpha = Math.min(1, u * 12); g.fillStyle = nhan ? 'rgba(255,255,255,.65)' : 'rgba(255,255,255,.35)'; g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 7; g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 14; g.beginPath(); g.arc(x + 30, y + 26, r, 0, 7); g.fill(); g.stroke(); g.restore();
}
// xuất MP4 1080x1920 ngay trong trình duyệt; hien là canvas để người dùng xem trong lúc chờ
// sach: không bong bóng thoại, không tim và thanh nguy hiểm, không giọng nói. Dùng khi đưa sang Xưởng Short lồng tiếng.
export async function quay(man, cach, hien, bao, dung, sach) {
  const { W, H } = man.V, MB = await import('../lib/mediabunny.min.mjs'), dai = daiCach(man, cach), n = Math.round(dai * F); bao(0, 'Đang trộn tiếng');
  let codec = null; for (const x of ['avc', 'vp9', 'av1']) if (await MB.canEncodeVideo(x, { width: W, height: H, bitrate: 1e7 })) { codec = x; break; } if (!codec) throw Error('Trình duyệt này không xuất được video. Hãy dùng Chrome, Edge hoặc Cốc Cốc bản mới trên máy tính.');
  const am = await A.tronVideo(tuChoi(man, cach), n / F, F, man.nhac, sach), c = new OffscreenCanvas(W, H), g = c.getContext('2d', { alpha: false }); if (!await MB.canEncodeAudio('aac', { numberOfChannels: 2, sampleRate: 48000, bitrate: 192000 })) (await import('../lib/aac.mjs')).registerAacEncoder();
  const ra = new MB.Output({ format: new MB.Mp4OutputFormat({ fastStart: 'in-memory' }), target: new MB.BufferTarget() }), hs = new MB.CanvasSource(c, { codec, bitrate: 1e7, keyFrameInterval: 2 }), as = new MB.AudioBufferSource({ codec: 'aac', bitrate: 192000 });
  ra.addVideoTrack(hs, { frameRate: F }); ra.addAudioTrack(as); await ra.start(); const pa = as.add(am).then(() => as.close()), t = tuChoi(man, cach);
  for (let i = 0; i < n; i++) {
    if (dung()) { await ra.cancel(); return null; } veTuChoi(man, g, t, sach); const mo = Math.max(0, (i - (n - 10)) / 10); if (mo) { g.fillStyle = `rgba(0,0,0,${mo})`; g.fillRect(0, 0, W, H); }
    await hs.add(i / F, 1 / F); t.buoc(1 / F); if (i % 6 === 0) { hien.drawImage(c, 0, 0); bao(i / n, `Đang quay ${Math.round(i / n * 100)}%`); await new Promise((r) => setTimeout(r)); }
  }
  bao(1, 'Đang đóng gói'); await pa; await ra.finalize(); return { blob: new Blob([ra.target.buffer], { type: 'video/mp4' }), dai: n / F };
}
