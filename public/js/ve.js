// Vẽ trạng thái màn 1 lên canvas 1080x1920
import { MON, VUNG, VIEC } from './man1.js';
export const W = 1080, H = 1920; const S = Math.sin, PI = Math.PI, MUC = '#2a2438', em = (p) => { p = Math.min(1, Math.max(0, p)); return p * p * (3 - 2 * p); };
let A; export const dungHinh = (h) => { A = h; };
function anh(g, im, x, y, k, o = {}) { g.save(); g.translate(x + im.width * k / 2, y + im.height * k); g.rotate(o.xoay || 0); g.scale(k * (o.lat || 1) * (o.nx || 1), k * (o.ny || 1)); g.drawImage(im, -im.width / 2, -im.height); g.restore(); }
function lua(g, t, to) { for (let i = 0; i < 12; i++) { const x = 345 + i * 59, h = (58 + 22 * S(t * 9 + i * 2.1) + 12 * S(t * 17 + i)) * to; for (const [m, k] of [['#e4572e', 1], ['#ffb02e', .62], ['#fff0b0', .3]]) { g.fillStyle = m; g.beginPath(); g.moveTo(x - 27 * k, 1714); g.quadraticCurveTo(x - 30 * k, 1714 - h * .5 * k, x + 7 * S(t * 7 + i), 1714 - h * k); g.quadraticCurveTo(x + 30 * k, 1714 - h * .45 * k, x + 27 * k, 1714); g.fill(); } } }
function noi(g, s) { // nước, bong bóng, đá, hơi
  const t = s.t, n = s.nongVe / 100, daT = t - (s.fx.da ?? -99); g.save(); g.beginPath(); g.roundRect(364, 1264, 612, 372, 26); g.clip();
  g.fillStyle = `rgba(${200 + 50 * n | 0},${150 - 50 * n | 0},45,.42)`; g.beginPath(); g.moveTo(360, 1640); for (let x = 360; x <= 980; x += 20) g.lineTo(x, 1384 + S(x / 60 + t * 2.4) * (4 + 7 * n)); g.lineTo(980, 1640); g.fill();
  g.strokeStyle = 'rgba(255,240,190,.75)'; g.lineWidth = 3; for (let i = 0; i < 8 + n * 26; i++) { const u = (t * (.3 + n * .6) + i * .377) % 1, x = 385 + (i * 137) % 570 + S(t * 3 + i) * 6; g.globalAlpha = 1 - u * .6; g.beginPath(); g.arc(x, 1625 - u * 235, 5 + (i % 4) * 3, 0, 7); g.stroke(); } g.globalAlpha = 1;
  if (daT < 9) { g.globalAlpha = Math.min(1, (9 - daT) / 3); anh(g, A.do.danoi, 420, 1262 + S(t * 2) * 6 - 200 * (1 - em(daT * 3)), .8); anh(g, A.do.danoi, 690, 1268 + S(t * 2 + 2) * 6 - 200 * (1 - em(daT * 3)), .7, { lat: -1 }); g.globalAlpha = 1; } g.restore();
  for (let i = 0; i < 6; i++) { const u = (t * (.18 + n * .2) + i / 6) % 1; g.fillStyle = `rgba(255,255,255,${.2 * n * (1 - u)})`; g.beginPath(); g.arc(420 + i * 100 + S(t + i) * 24, 1215 - u * 300, 34 + u * 70, 0, 7); g.fill(); }
  g.fillStyle = MUC; g.beginPath(); g.roundRect(392, 1645, 556, 28, 14); g.fill(); const w = 548 * n; g.fillStyle = n > .75 ? '#ff4b2e' : n > .5 ? '#ff9d2e' : '#59c3e6'; if (w > 10) { g.beginPath(); g.roundRect(396, 1649, Math.max(20, w), 20, 10); g.fill(); }
}
function not(g, x, y, u) { g.save(); g.globalAlpha = 1 - u; g.translate(x, y); g.rotate(.2 * S(u * 9)); g.lineWidth = 9; g.strokeStyle = MUC; g.fillStyle = '#ffd84a'; g.beginPath(); g.moveTo(14, 0); g.lineTo(14, -56); g.lineTo(40, -44); g.stroke(); g.beginPath(); g.ellipse(0, 2, 17, 13, -.3, 0, 7); g.lineWidth = 6; g.stroke(); g.fill(); g.restore(); }
function bong(g, s) {
  const n = s.noi; if (!n) return; const quan = s.canh === 'quan', bac = n.ai === 'bac', [cx, cy, tx, ty] = bac ? (quan ? [250, 900, 575, 1010] : [570, 330, 600, 560]) : quan ? [430, 1130, 500, 1250] : [660, 1085, 670, 1255];
  g.font = '700 46px "Be Vietnam Pro",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; const d = [], tu = n.chu.split(' '); let l = ''; for (const w of tu) { if (g.measureText(l + ' ' + w).width > (bac && quan ? 370 : 660) && l) { d.push(l); l = w; } else l = l ? l + ' ' + w : w; } d.push(l);
  const w = Math.max(...d.map((a) => g.measureText(a).width)) + 84, h = d.length * 60 + 52, k = em((s.t - n.t0) * 7), x = Math.min(W - w / 2 - 26, Math.max(w / 2 + 26, cx)); g.save(); g.translate(x, cy); g.scale(.8 + .2 * k, .8 + .2 * k); g.globalAlpha = k; g.translate(-x, -cy);
  g.beginPath(); g.moveTo(cx - 26, cy + h / 2 - 10); g.lineTo(tx, Math.max(cy + h / 2 + 34, ty)); g.lineTo(cx + 34, cy + h / 2 - 10); g.closePath(); g.lineWidth = 14; g.strokeStyle = MUC; g.lineJoin = 'round'; g.stroke(); g.beginPath(); g.roundRect(x - w / 2, cy - h / 2, w, h, 44); g.stroke(); g.fillStyle = bac ? '#fff6dc' : '#e2fbf6'; g.fill(); g.beginPath(); g.moveTo(cx - 26, cy + h / 2 - 10); g.lineTo(tx, Math.max(cy + h / 2 + 34, ty)); g.lineTo(cx + 34, cy + h / 2 - 10); g.fill();
  g.fillStyle = MUC; d.forEach((a, i) => g.fillText(a, x, cy + (i - (d.length - 1) / 2) * 60 + 3)); g.restore();
}
function bep(g, s, o) {
  const t = s.t, v = s.viec, q = v ? t - v.t0 : 0; g.drawImage(A.bep, 0, 0);
  const b = s.dang.b ?? (s.co.co_cai ? 7 : (t % 9 < 5 ? 0 : 3)), bx = 350 + (b === 1 ? 70 : b === 4 ? 110 : 0) + (v ? 0 : S(t * .7) * 14), by = 430 + (b === 1 ? 60 : b === 4 ? 40 : 0), tho = 1 + .012 * S(t * (b === 10 ? 1.6 : 2.6));
  g.save(); g.beginPath(); g.rect(0, 0, W, 1122); g.clip(); anh(g, A.bac[b], bx, by, 1.02, { ny: tho, nx: 2 - tho, xoay: b === 6 ? .06 * S(t * 11) : b === 8 ? .02 * S(t * 40) : 0 }); g.restore();
  lua(g, t, (s.canh === 'bep' ? .75 + s.nongVe / 160 : 1) + (t - (s.fx.lua ?? -9) < 3 ? .8 * (1 - (t - s.fx.lua) / 3) : 0));
  for (const k in MON) if (s.con[k] && o.giu?.k !== k) { const m = MON[k], im = A.do[k === 'cai' && s.co.got ? 'caixuong' : k], nh = s.nhac?.k === k && t - s.nhac.t0 < 4; if (nh) { g.fillStyle = `rgba(255,224,110,${.35 + .2 * S(t * 8)})`; g.beginPath(); g.arc(m.x, m.y, 105, 0, 7); g.fill(); } anh(g, im, m.x - 150 * m.k, m.y - 150 * m.k, m.k, { xoay: nh ? .1 * S(t * 14) : 0 }); if (k === 'cai' && v?.k === 'got' && q < .9) anh(g, A.do.dao, m.x - 90 + 26 * S(q * 21), m.y - 150, .68, { xoay: .3 }); }
  const mm = s.dang.m ?? (s.co.meo_no ? 2 : t % 7 < 4.4 ? 0 : 1); anh(g, A.meo[mm], 30, 1282, .66, { ny: 1 + .015 * S(t * 3), xoay: mm === 1 ? .04 * S(t * 16) : 0 });
  const k = s.dang.k ?? (s.co.rau ? 3 : s.nong > 72 ? 1 : 0), run = k === 0 || k === 5 ? 4 : k === 1 ? 2 : 0; let ky = 1218; if (k === 7) ky -= 90 * em((q - 3.4) * 1.5); g.save(); g.beginPath(); g.rect(362, k === 7 || k === 11 ? 1000 : 1262, 616, 640 - (k === 7 || k === 11 ? 0 : 262)); g.clip(); anh(g, A.kho[k], 458 + S(t * 47) * run, ky + S(t * 2) * 4 - (k === 11 ? Math.abs(S(t * 7)) * 34 : 0), .84); g.restore(); noi(g, s);
  if (v?.k === 'nap') { const y = q < 2.8 ? 470 + 200 * em(q * 5) + S(t * 30) * 3 : 670 - 1100 * (q - 2.8), im = A.do.nap; anh(g, im, 328, y, 2.28, { ny: .55, xoay: q > 2.8 ? (q - 2.8) * 2 : 0 }); }
  const fp = t - (s.fx.phun ?? -9); if (fp < 1) for (let i = 0; i < 26; i++) { const a = -PI / 2 + (i / 25 - .5) * 1.7, r = fp * 1000; g.fillStyle = '#8fd8f0'; g.globalAlpha = 1 - fp; g.beginPath(); g.arc(670 + Math.cos(a) * r, 1230 + S(a) * r + fp * fp * 700, 14 - i % 7, 0, 7); g.fill(); g.globalAlpha = 1; }
  const fn = t - (s.fx.nhac ?? -99); if (fn < 5) for (let i = 0; i < 6; i++) { const u = (fn * .5 + i / 6) % 1; not(g, 210 + u * 260 + i * 12, 520 - u * 170 + 40 * S(i * 2), u); }
  if (b === 10) for (let i = 0; i < 3; i++) { const u = (t * .4 + i / 3) % 1; g.globalAlpha = 1 - u; g.font = `900 ${50 + u * 60}px Bungee,sans-serif`; g.lineWidth = 12; g.strokeStyle = MUC; g.fillStyle = '#cfe9ff'; g.strokeText('Z', 700 + u * 110, 700 - u * 190); g.fillText('Z', 700 + u * 110, 700 - u * 190); g.globalAlpha = 1; }
  if (o.giu) { const d = o.giu; if (d.vung && VUNG[d.vung]) { const [x, y, w, h] = VUNG[d.vung]; g.setLineDash([26, 18]); g.lineDashOffset = -t * 60; g.lineWidth = 9; g.strokeStyle = '#fff6dc'; g.beginPath(); g.roundRect(x, y, w, h, 40); g.stroke(); g.setLineDash([]); } const im = A.do[d.k === 'cai' && s.co.got ? 'caixuong' : d.k]; anh(g, im, d.x - 165, d.y - 200, 1.1, { xoay: .06 * S(t * 6) }); }
}
function quan(g, s) {
  const t = s.t, q = t - s.viec.t0; g.drawImage(A.quan, 0, 0); const u = t - (s.fx.bien ?? 1e9), lat = u < 0 ? 0 : Math.min(1, u / .7), goc = Math.cos(lat * PI * 3), dua = .03 * S(t * 2.2);
  g.save(); g.translate(750, 632); g.rotate(dua); g.strokeStyle = '#8a6430'; g.lineWidth = 7; for (const d of [-1, 1]) { g.beginPath(); g.moveTo(70 * d, 8); g.lineTo(150 * d * Math.abs(goc) || 1, 34); g.stroke(); } g.scale(Math.max(.04, Math.abs(goc)), 1); g.beginPath(); g.roundRect(-205, 30, 410, 126, 14); g.fillStyle = '#a8743e'; g.fill(); g.lineWidth = 9; g.strokeStyle = MUC; g.stroke(); if (lat > .5) { g.font = '400 58px Bungee,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff6dc'; g.lineWidth = 12; g.strokeText('PHỞ CHAY', 0, 97); g.fillText('PHỞ CHAY', 0, 97); } g.restore();
  if (s.dang.b === 11) { const p = em((q - 11.8) * 2.5); g.save(); g.beginPath(); g.rect(478, 800, 544, 362); g.clip(); anh(g, A.bac[11], 510, 800 + 430 * (1 - p), .96); g.restore(); }
  const f = t - (s.fx.tha ?? 1e9), k = s.dang.k, di = k === 8, x = -40 + 280 * em((q - 6.2) / 2.8), nhay = k === 11 ? Math.abs(S(t * 8)) * 60 : 0; anh(g, A.kho[di ? (Math.floor(t * 4) % 2 ? 9 : 8) : k], x + (k === 11 ? Math.max(0, f - .8) * 190 : 0), 1190 - nhay + S(t * 3) * 3, 1.0);
  if (f > 0) anh(g, A.meo[Math.floor(t * 8) % 2 ? 4 : 3], -420 + f * 620, 1480 - Math.abs(S(t * 12)) * 26, .9);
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
