// Vẽ trạng thái màn 1 lên canvas 1080x1920
import { MON, VUNG, VIEC } from './man1.js';
export const W = 1080, H = 1920; const S = Math.sin, PI = Math.PI, MUC = '#2a2438', _em = (p) => { p = Math.min(1, Math.max(0, p)); return p * p * (3 - 2 * p); };
export const em = _em; let A, vien; export const dungHinh = (h) => { A = h; };
// vẽ hình với điểm neo ở đáy: x là tâm thân (o.neo, phần bề ngang), y là chỗ chân chạm
function anh(g, im, x, y, k, o = {}) { g.save(); g.translate(x, y); g.rotate(o.xoay || 0); g.scale(k * (o.lat || 1) * (o.nx || 1), k * (o.ny || 1)); g.drawImage(im, -im.width * (o.neo ?? .5), -im.height); g.restore(); }
function vat(g, im, x, y, k, xoay = 0) { g.save(); g.translate(x, y); g.rotate(xoay); g.scale(k, k); g.drawImage(im, -im.width / 2, -im.height / 2); g.restore(); }
// tâm thân của từng dáng Khô Lâu và cỡ khi ngồi trong nồi
const NEO = [.42, .5, .42, .41, .42, .42, .5, .36, .5, .55, .42, .5], CO = [1.08, .98, 1.02, .95, 1.06, 1.02, .92, 1.02, 1, 1, .91, .97];
function lua(g, t, to) { [388, 466, 556, 648, 740, 832, 920].forEach((x, i) => { const h = (50 + 13 * S(t * 9 + i * 2.1) + 8 * S(t * 17 + i)) * to; for (const [m, k] of [['#5a1f14', 1.14], ['#ee6a26', 1], ['#ffb84a', .58]]) { const r = 30 * k; g.fillStyle = m; g.beginPath(); g.moveTo(x - r, 1750); g.quadraticCurveTo(x - r * .8, 1750 - h * .5 * k, x + 5 * S(t * 7 + i), 1750 - h * k); g.quadraticCurveTo(x + r * .8, 1750 - h * .45 * k, x + r, 1750); g.fill(); } }); }
function noi(g, s) { // nước, bong bóng, đá, hơi
  const t = s.t, n = s.nongVe / 100, daT = t - (s.fx.da ?? -99); g.save(); g.beginPath(); g.roundRect(369, 1287, 579, 372, 24); g.clip(); const mn = (x) => 1396 + S(x / 60 + t * 2.4) * (3 + 7 * n);
  g.fillStyle = `rgba(${165 + 60 * n | 0},${108 - 34 * n | 0},40,.4)`; g.beginPath(); g.moveTo(360, 1665); for (let x = 360; x <= 960; x += 20) g.lineTo(x, mn(x)); g.lineTo(960, 1665); g.fill(); g.strokeStyle = 'rgba(255,222,140,.85)'; g.lineWidth = 5; g.beginPath(); for (let x = 360; x <= 960; x += 20) g.lineTo(x, mn(x)); g.stroke();
  g.strokeStyle = 'rgba(255,236,180,.8)'; g.lineWidth = 3.5; for (let i = 0; i < 6 + n * 26; i++) { const u = (t * (.3 + n * .6) + i * .377) % 1, x = 390 + (i * 137) % 540 + S(t * 3 + i) * 6; g.globalAlpha = 1 - u * .6; g.beginPath(); g.arc(x, 1650 - u * 245, 5 + (i % 4) * 3, 0, 7); g.stroke(); } g.globalAlpha = 1;
  if (daT < 9) { g.globalAlpha = Math.min(1, (9 - daT) / 3); const roi = 240 * (1 - em(daT * 3)); for (const [x, d, k, a] of [[470, 0, .62, .1], [850, 2, .58, -.12]]) vat(g, A.do.danoi, x, 1408 + S(t * 2 + d) * 6 - roi, k, a); g.globalAlpha = 1; } g.restore();
  for (let i = 0; i < 6; i++) { const u = (t * (.18 + n * .2) + i / 6) % 1; g.fillStyle = `rgba(255,255,255,${.15 * n * (1 - u)})`; g.beginPath(); g.arc(420 + i * 96 + S(t + i) * 24, 1210 - u * 300, 34 + u * 70, 0, 7); g.fill(); }
  g.fillStyle = '#2a1712'; g.beginPath(); g.roundRect(440, 1671, 440, 26, 13); g.fill(); const w = 432 * n; g.fillStyle = n > .75 ? '#ff4b2e' : n > .5 ? '#ff9d2e' : '#59c3e6'; if (w > 10) { g.beginPath(); g.roundRect(444, 1675, Math.max(18, w), 18, 9); g.fill(); }
}
function not(g, x, y, u) { g.save(); g.globalAlpha = 1 - u; g.translate(x, y); g.rotate(.2 * S(u * 9)); g.lineWidth = 9; g.strokeStyle = MUC; g.fillStyle = '#ffd84a'; g.beginPath(); g.moveTo(14, 0); g.lineTo(14, -56); g.lineTo(40, -44); g.stroke(); g.beginPath(); g.ellipse(0, 2, 17, 13, -.3, 0, 7); g.lineWidth = 6; g.stroke(); g.fill(); g.restore(); }
function bong(g, s) {
  const n = s.noi; if (!n) return; const quan = s.canh === 'quan', bac = n.ai === 'bac', [cx, cy, tx, ty] = bac ? (quan ? [250, 870, 590, 1040] : [570, 300, 575, 500]) : quan ? [430, 1105, 500, 1190] : s.dang.k === 7 ? [270, 860, 560, 1000] : s.viec?.k === 'nap' ? [640, 850, 655, 960] : [660, 1080, 655, 1290], hep = (bac && quan) || s.dang.k === 7 ? 370 : 660;
  g.font = '700 46px "Be Vietnam Pro",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; const d = [], tu = n.chu.split(' '); let l = ''; for (const w of tu) { if (g.measureText(l + ' ' + w).width > hep && l) { d.push(l); l = w; } else l = l ? l + ' ' + w : w; } d.push(l);
  const w = Math.max(...d.map((a) => g.measureText(a).width)) + 84, h = d.length * 60 + 52, k = em((s.t - n.t0) * 7), x = Math.min(W - w / 2 - 26, Math.max(w / 2 + 26, cx)), gx = Math.min(x + w / 2 - 80, Math.max(x - w / 2 + 80, tx)); g.save(); g.translate(x, cy); g.scale(.8 + .2 * k, .8 + .2 * k); g.globalAlpha = k; g.translate(-x, -cy);
  g.beginPath(); g.moveTo(gx - 30, cy + h / 2 - 10); g.lineTo(tx, Math.max(cy + h / 2 + 34, ty)); g.lineTo(gx + 30, cy + h / 2 - 10); g.closePath(); g.lineWidth = 14; g.strokeStyle = MUC; g.lineJoin = 'round'; g.stroke(); g.beginPath(); g.roundRect(x - w / 2, cy - h / 2, w, h, 44); g.stroke(); g.fillStyle = bac ? '#fff6dc' : '#e2fbf6'; g.fill(); g.beginPath(); g.moveTo(gx - 30, cy + h / 2 - 10); g.lineTo(tx, Math.max(cy + h / 2 + 34, ty)); g.lineTo(gx + 30, cy + h / 2 - 10); g.fill();
  g.fillStyle = MUC; d.forEach((a, i) => g.fillText(a, x, cy + (i - (d.length - 1) / 2) * 60 + 3)); g.restore();
}
function bep(g, s, o) {
  const t = s.t, v = s.viec, q = v ? t - v.t0 : 0; g.drawImage(A.bep, 0, 0, W, H);
  const b = s.dang.b ?? (s.co.co_cai ? 7 : (t % 9 < 5 ? 0 : 3)), im = A.bac[b], bx = 585 + (b === 1 ? 20 : b === 4 ? 10 : 0) + (v ? 0 : S(t * .7) * 10), dangNoi = (ai) => (s.noi?.ai === ai && t < s.noiXong ? Math.abs(S((t - s.noi.t0) * 11)) : 0), tho = 1 + .008 * S(t * (b === 10 ? 1.6 : 2.6)) + .016 * dangNoi('bac');
  g.save(); g.beginPath(); g.rect(0, 0, W, 1104); if (b === 4) g.rect(690, 1100, 300, 140); g.clip(); anh(g, im, bx, 1214 + (b === 4 ? 72 : 0), 1.42, { ny: tho, nx: 2 - tho, xoay: b === 6 ? .035 * S(t * 11) : b === 8 ? .012 * S(t * 40) : 0 }); g.restore();
  lua(g, t, .8 + s.nongVe / 200 + (t - (s.fx.lua ?? -9) < 3 ? 1.5 * (1 - (t - s.fx.lua) / 3) : 0));
  const hinh = (k) => A.do[k === 'cai' && s.co.got ? 'caixuong' : k];
  for (const k in MON) if (s.con[k] && o.giu?.k !== k) { const m = MON[k], nh = s.nhac?.k === k && t - s.nhac.t0 < 4; if (nh) { g.fillStyle = `rgba(255,224,110,${.4 + .2 * S(t * 8)})`; g.beginPath(); g.arc(m.x, m.y, 125, 0, 7); g.fill(); } vat(g, hinh(k), m.x, m.y, k === 'cai' && s.co.got ? .64 : m.k, nh ? .1 * S(t * 14) : 0); if (k === 'cai' && v?.k === 'got' && q < .9) vat(g, A.do.dao, m.x + 40 + 30 * S(q * 21), m.y - 60, .7, -.3); }
  const mm = s.dang.m ?? (s.co.meo_no ? 2 : t % 7 < 4.4 ? 0 : 1); anh(g, A.meo[mm], mm === 1 ? 178 : 166, 1596, [.88, .78, .7, .7, .7, .7][mm], { ny: 1 + .012 * S(t * 3), xoay: mm === 1 ? .03 * S(t * 16) : 0 });
  const k = s.dang.k ?? (s.co.rau ? 3 : s.nong > 72 ? 1 : 0), run = k === 0 || k === 5 ? 3 : k === 1 ? 2 : 0, ngoi = k === 7 || k === 11; let ky = 1650; if (k === 7) ky -= 330 * em((t - s.fx.leo) * 1.1); if (k === 11) ky -= Math.abs(S(t * 7)) * 40;
  g.save(); g.beginPath(); g.roundRect(369, 1287, 579, 372, 24); if (ngoi) g.rect(330, 860, 660, 385); g.clip(); anh(g, A.kho[k], 650 + S(t * 47) * run, ky + S(t * 2) * 2 - 9 * dangNoi('kho'), CO[k], { neo: NEO[k] }); g.restore(); noi(g, s);
  if (v?.k === 'nap') { const y = q < 2.8 ? 1262 - 300 * (1 - em(q * 5)) + S(t * 30) * 3 : 1262 - 1500 * (q - 2.8); anh(g, A.do.nap, 663, y, 2.56, { ny: .52, xoay: q > 2.8 ? (q - 2.8) * 1.2 : 0 }); }
  const fp = t - (s.fx.phun ?? -9); if (fp < 1) for (let i = 0; i < 26; i++) { const a = -PI / 2 + (i / 25 - .5) * 1.7, r = fp * (800 + (i * 97) % 500); g.fillStyle = '#e9c26a'; g.globalAlpha = 1 - fp; g.beginPath(); g.arc(660 + Math.cos(a) * r, 1220 + S(a) * r + fp * fp * 700, 15 - i % 8, 0, 7); g.fill(); g.globalAlpha = 1; }
  const fn = t - (s.fx.nhac ?? -99); if (fn < 5) for (let i = 0; i < 6; i++) { const u = (fn * .5 + i / 6) % 1; not(g, 215 + u * 240 + i * 12, 330 - u * 150 + 34 * S(i * 2), u); }
  if (b === 10) for (let i = 0; i < 3; i++) { const u = (t * .4 + i / 3) % 1; g.globalAlpha = 1 - u; g.font = `400 ${50 + u * 60}px Bungee,sans-serif`; g.lineWidth = 12; g.strokeStyle = MUC; g.fillStyle = '#cfe9ff'; g.strokeText('Z', 740 + u * 90, 720 - u * 190); g.fillText('Z', 740 + u * 90, 720 - u * 190); g.globalAlpha = 1; }
  if (o.giu) { const d = o.giu; if (d.vung && !o.sach && VUNG[d.vung]) { const [x, y, w, h] = VUNG[d.vung]; g.setLineDash([26, 18]); g.lineDashOffset = -t * 60; g.lineWidth = 9; g.strokeStyle = '#fff6dc'; g.beginPath(); g.roundRect(x, y, w, h, 40); g.stroke(); g.setLineDash([]); } vat(g, hinh(d.k), d.x, d.y - 40, 1.02, .06 * S(t * 6)); }
}
function quan(g, s) {
  const t = s.t; g.drawImage(A.quan, 0, 0, W, H); const u = t - (s.fx.bien ?? 1e9), lat = u < 0 ? 0 : Math.min(1, u / .7), goc = Math.max(.04, Math.abs(Math.cos(lat * PI * 3)));
  if (s.dang.b === 11) { const p = em((t - s.fx.to) * 2.5); g.save(); g.beginPath(); g.rect(485, 785, 510, 342); g.clip(); anh(g, A.bac[11], 740, 1168 + 400 * (1 - p), .74); g.restore(); }
  g.save(); g.translate(748, 655); g.rotate(.022 * S(t * 2.2)); g.lineCap = 'round'; for (const [m, l] of [['#3a2114', 13], ['#c79a5e', 7]]) { g.strokeStyle = m; g.lineWidth = l; for (const d of [-1, 1]) { g.beginPath(); g.moveTo(66 * d, 0); g.lineTo(100 * d * goc, 44); g.stroke(); } } g.scale(goc, 1); g.drawImage(A.do.bien, 0, 104, 392, 189, -152, 30, 304, 147);
  if (lat > .5) { g.font = '400 47px Bungee,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.fillStyle = '#fff3d6'; g.strokeStyle = '#4a2413'; g.lineWidth = 11; g.strokeText('PHỞ CHAY', 0, 106); g.fillText('PHỞ CHAY', 0, 106); } g.restore();
  const f = t - (s.fx.tha ?? 1e9), k = s.dang.k, di = k === 8, i = di ? (Math.floor(t * 4) % 2 ? 9 : 8) : k, x = 235 + 270 * em((t - s.tCanh) / 2), nhay = k === 11 ? Math.abs(S(t * 8)) * 60 : 0, X = x + (k === 11 ? Math.max(0, f - .8) * 210 : 0);
  g.fillStyle = 'rgba(20,10,20,.35)'; g.beginPath(); g.ellipse(X, 1652, 120, 17, 0, 0, 7); g.fill(); anh(g, A.kho[i], X, 1652 - nhay, 1.12, { neo: NEO[i], ny: 1 + .008 * S(t * 3) });
  if (f > 0) anh(g, A.meo[Math.floor(t * 8) % 2 ? 4 : 3], -230 + f * 640, 1850 - Math.abs(S(t * 12)) * 22, .98);
  if (!vien) { vien = g.createRadialGradient(540, 960, 560, 540, 960, 1120); vien.addColorStop(0, 'rgba(16,18,40,0)'); vien.addColorStop(1, 'rgba(16,18,40,.8)'); } g.fillStyle = vien; g.fillRect(0, 0, W, H);
  const m = 1 - em((t - s.tCanh) * 2.5); if (m > 0) { g.fillStyle = `rgba(18,16,30,${m})`; g.fillRect(0, 0, W, H); }
}
function dau(g, s) { // tim và tên màn
  g.fillStyle = 'rgba(20,18,34,.0)'; for (let i = 0; i < 3; i++) { const c = s.tim > i; g.save(); g.translate(76 + i * 78, 92); const k = c && s.tim === 1 ? 1 + .1 * S(s.t * 9) : 1; g.scale(k, k); g.beginPath(); g.moveTo(0, 30); g.bezierCurveTo(-52, -4, -30, -44, 0, -20); g.bezierCurveTo(30, -44, 52, -4, 0, 30); g.lineWidth = 13; g.lineJoin = 'round'; g.strokeStyle = MUC; g.stroke(); g.fillStyle = c ? '#e8443a' : '#5c6472'; g.fill(); g.restore(); }
}
export function ve(g, s, o = {}) {
  g.save(); if (s.rung > 0 && !o.em) g.translate(S(s.t * 70) * 10 * s.rung, S(s.t * 91) * 7 * s.rung); if (s.canh === 'quan') quan(g, s); else bep(g, s, o); g.restore();
  if (!o.nen) { if (!s.ket) dau(g, s); if (s.ket === 'thua' || !s.ket) { const n = s.nongVe; if (n > 75) { const q = g.createRadialGradient(540, 960, 600, 540, 960, 1150); q.addColorStop(0, 'rgba(230,50,20,0)'); q.addColorStop(1, `rgba(230,50,20,${(n - 75) / 25 * (.35 + .12 * S(s.t * 5))})`); g.fillStyle = q; g.fillRect(0, 0, W, H); } } }
  bong(g, s);
}
