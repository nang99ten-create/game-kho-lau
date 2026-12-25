// Đồ nghề vẽ và dựng cảnh dùng chung cho các màn
const S = Math.sin, PI = Math.PI;
export const VE = [540, 960, 1, .8]; // máy quay về chỗ cũ
// cú hù chính: im bặt, tối đen, một giây sau hình bật ra. t: lúc bắt đầu im, sau: việc làm ngay khi đang che kín màn hình
export const hu = (t, hinh, sau = {}, o = {}) => [[t, { cho: 1, im: 1, co: 'im', sfx: 's_ngung', toi: [1, o.nhanh || .12] }], [t + (o.im || 1.3), { hu: [hinh, o.dai || .95, o.k0 || 1, o.k1 || 1.35], sfx: 's_hu', rung: 2, cam: VE, ...sau }], [t + (o.im || 1.3) + (o.dai || .95), { toi: [0, .6], co: '-im' }]];
// mất một tim
export const mat = (o = {}) => ({ tim: -1, nguy: 14, rung: 1.5, sfx: ['s_chom', 's_gao'], ...o });
export const tiep = (t, chu = 'Còn tiếp') => [[t, { canh: null, toi: [1, .01], bien: chu, sfx: 's_boom', co: 'tat' }], [t + 3.2, {}]];
// một điểm trên người nhân vật: fx, fy từ 0 tới 1 tính trên khung hình (0,0 là góc trên trái)
export function diem(api, s, A, id, fx, fy) { const v = api.lay(s, id), im = A[v.s]; return [v.x + (fx - .5) * im.width * v.k * v.lat, v.y - (1 - fy) * im.height * v.k, v]; }
export function dan(g, api, s, A, id, hinh, fx, fy, rong, xoay = 0) { const [x, y, v] = diem(api, s, A, id, fx, fy); if (v.mo < .5 || !A[hinh]) return; api.vat(g, A[hinh], x, y, rong * v.k / A[hinh].width, xoay, v.lat); }
export function tia(g, x0, y0, x, y, r = 150, m = '255,244,205') { const a = Math.atan2(y - y0, x - x0), q = g.createLinearGradient(x0, y0, x, y); q.addColorStop(0, `rgba(${m},.6)`); q.addColorStop(1, `rgba(${m},.18)`); g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = q; g.beginPath(); g.moveTo(x0 - S(a) * 14, y0 + Math.cos(a) * 14); g.lineTo(x - S(a) * r, y + Math.cos(a) * r); g.arc(x, y, r, a + PI / 2, a - PI / 2, true); g.lineTo(x0 + S(a) * 14, y0 - Math.cos(a) * 14); g.fill(); g.restore(); }
export function mat2(g, x, y, r, mau = '#fff', t = 0) { g.save(); g.fillStyle = mau; g.shadowColor = mau; g.shadowBlur = r * 1.4; const h = t % 3.1 < .1 ? .1 : 1; for (const i of [-1, 1]) { g.beginPath(); g.ellipse(x + i * r * 1.7, y, r, r * .72 * h, i * .12, 0, 7); g.fill(); } g.fillStyle = '#000'; g.shadowBlur = 0; for (const i of [-1, 1]) { g.beginPath(); g.arc(x + i * r * 1.7, y, r * .3 * h, 0, 7); g.fill(); } g.restore(); }
export function mua(g, t, r, n = 26, mo = .45, xien = .05) { g.save(); g.beginPath(); g.rect(...r); g.clip(); g.strokeStyle = `rgba(175,210,250,${mo})`; g.lineWidth = 3; g.beginPath(); for (let i = 0; i < n; i++) { const h = r[3] + 80, y = r[1] - 60 + ((t * (850 + i * 137 % 400) + i * 211) % h), x = r[0] + (i * 97.3 % (r[2] + h * xien)) - (y - r[1]) * xien, d = 34 + i * 53 % 40; g.moveTo(x, y); g.lineTo(x - d * xien, y + d); } g.stroke(); g.restore(); }
export function khoi(g, t, x, y, mau = '230,240,245', n = 5) { g.save(); for (let i = 0; i < n; i++) { const p = (t * .35 + i / n) % 1; const cx = x + S(p * 6 + i) * 26, cy = y - p * 220, r = 40 + p * 80, q = g.createRadialGradient(cx, cy, 0, cx, cy, r); q.addColorStop(0, `rgba(${mau},${.3 * S(p * PI)})`); q.addColorStop(1, `rgba(${mau},0)`); g.fillStyle = q; g.fillRect(cx - r, cy - r, r * 2, r * 2); } g.restore(); }
export function sang(g, m = .3) { g.save(); g.globalCompositeOperation = 'soft-light'; g.fillStyle = `rgba(255,226,170,${m * 2})`; g.fillRect(0, 0, 1080, 1920); g.globalCompositeOperation = 'screen'; g.fillStyle = `rgba(90,70,40,${m})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
// trong lúc đang làm việc k, đã qua bao nhiêu giây (chưa làm thì -1)
export const luc = (s, k) => s.viec?.k === k ? s.t - s.viec.t0 : -1;
