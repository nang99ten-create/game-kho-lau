// Màn 4: Đừng cho họ vào thang máy. Nhìn gương tròn: khách có bóng thì bấm MỞ, không có bóng thì bấm ĐÓNG. Lượt cuối gõ liên tục nút ĐÓNG.
import { taoMan } from './may.js'; import { VE, hu, mat, het, xem, noiT, lac, CHU, vongSang } from './do-nghe.js';
const S = Math.sin, em = (p) => { p = Math.min(1, Math.max(0, p)); return p * p * (3 - 2 * p); };
const CUA = [178, 439, 571, 1016], GX = 240, GY = 242, GR = 178, MO = [285, 1712], DONG = [795, 1712], R = 128;
// khách từng tầng: vai, hình trong gương (null là gương trống), số tầng, có được vô không, câu xin vô
const KHACH = [
  { v: 'ba', g: 'c0', tang: 3, mo: 1, xin: ['ba', 'Cho bà đi ké với con.'] }, { v: 'vest', g: null, tang: 5, xin: ['vest', 'Cho anh vô với, anh nhẹ hều à!'] },
  { v: 'co', g: 'c3', tang: 7, xin: ['ti', 'Cổ quay lưng... sao trong gương cổ nhìn mình?'] }, { v: 'gia', g: null, tang: 9, xin: ['tigia', 'Ê, đơn này của tui mà!'] }];
const luot = (s) => ['x_v1', 'x_v2', 'x_v3', 'x_v4'].filter((k) => s.co[k]).length, cua = (s) => { const c = s.cua || [0, 0, 0, 1]; return c[0] + (c[1] - c[0]) * em((s.t - c[2]) / c[3]); };
const day = (s, den, d = .8) => { s.cua = [cua(s), den, s.t, d]; }, BAY = ['vao', 'chop', 'vao'], NGOAI = { x: 463, y: 1432, k: .8 };
export const m4 = taoMan({
  so: 4, dem: 54, ten: 'Đừng cho họ vào thang máy', thanh: 'Thang sắp quá tải', chinh: 'ti', tren: [390, 0], hoi: 'Lần sau đi thang máy một mình, nhớ nhìn gương trước.', tde: ['Quá tải', 'Chật chút cho ấm'], ket: [['ket', 'Quá tải'], ['hu', 'Chật chút cho ấm']],
  hinh: ['nen', 'hu', 'ket', 'b0', 'b1', 'b2', 'b3', 'b4', 'b5', 'c0', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8'], mau: { ba: ['#dff0ea', '#17332c', '#17332c'], vest: ['#1d1a1c', '#e8dfe0', '#6d2a25'], tigia: ['#1d1a1c', '#ffd9b0', '#8a4a12'] }, tiengNen: { nen_u: .3 }, den: () => null,
  vai: { ba: { s: 'c0', ...NGOAI, k: .74, z: 1.5, mo: 0, dau: .97 }, vest: { s: 'c1', ...NGOAI, z: 1.5, mo: 0, dau: .97 }, co: { s: 'c2', ...NGOAI, z: 1.5, mo: 0, dau: .97 }, gia: { s: 'b5', ...NGOAI, k: .76, z: 1.5, mo: 0, dau: .97 }, ti: { s: 'b0', x: 890, y: 1600, k: .8, z: 7, bong: 1, dau: .97 } },
  noi: {}, mon: {}, cauThem: [...KHACH.map((k) => k.xin), ['ti', 'Đóng! Đóng! Đóng giùm cái!']],
  tro: {
    xet: {
      moi(s) { const i = luot(s), K = KHACH[i]; for (const k of KHACH) if (!(k.v === 'ba' && s.co.x_v1)) s.vai[k.v].mo = 0; const v = s.vai[K.v]; Object.assign(v, { ...NGOAI, k: v.s === 'c1' || v.s === 'c2' ? .8 : .75, mo: 1, tw: {}, s: K.v === 'co' ? 'c2' : v.s, z: 1.5 }); s.tang = K.tang; s.khach = i; day(s, 1, .9); s.ra.push({ sfx: 's_tin' }, { sfx: 's_lan' }); Object.assign(s.vai.ti, { s: 'b1', td: s.t }); return { i, xin: 0 }; },
      buoc(s, q, dt, tay) {
        if (!q.xin && q.t > .8) { q.xin = 1; noiT(s, KHACH[q.i].xin); } if (q.t > 16) return BAY[s.sai % 3]; if (!tay.nhan || q.t < .7) return null;
        const a = Math.hypot(tay.x - MO[0], tay.y - MO[1]) < 165, b = Math.hypot(tay.x - DONG[0], tay.y - DONG[1]) < 165; if (!a && !b) return null; s.fx[a ? 'nutMo' : 'nutDong'] = s.t; s.ra.push({ sfx: 's_cong_tac' }); return a === !!KHACH[q.i].mo ? true : a ? 'vao' : 'duoi';
      },
      tu(s, q, sai) { const mo = !!KHACH[q.i].mo !== !!sai, p = mo ? MO : DONG; return { x: p[0], y: p[1], xuong: q.t > 1.3 && s.t > s.noiXong + .1 }; },
      ve(g, s, A, api, q) { nut(g, s, A, api, 1); if (q.t < 3.4 || s.t - s.nhacT < 4) vongSang(g, s, GX, GY, GR + 22 + 5 * S(s.t * 7)); },
    },
    go: { // gõ liên tục nút ĐÓNG
      moi(s) { for (const k of KHACH) if (k.v !== 'ba') s.vai[k.v].mo = 0; s.tang = 13; s.khach = -1; day(s, .42, .7); s.tay4 = 1; s.ra.push({ sfx: 's_cot_ket' }, { sfx: 's_ren' }); Object.assign(s.vai.ti, { s: 'b3', lat: -1, td: s.t }); return { n: 0 }; },
      buoc(s, q, dt, tay) { if (!q.xin && q.t > .7) { q.xin = 1; noiT(s, ['ti', 'Đóng! Đóng! Đóng giùm cái!']); } if (tay.nhan && Math.hypot(tay.x - DONG[0], tay.y - DONG[1]) < 175) { q.n++; s.fx.nutDong = s.t; s.rung = .35; s.ra.push({ sfx: q.n % 2 ? 's_cong_tac' : 's_go1' }); } q.n = Math.max(0, q.n - dt * .9); s.cua = [0, .42 * (1 - Math.min(1, q.n / 12)), s.t - 9, 1]; return q.n >= 12 ? true : q.t > 11 ? 'vao' : null; },
      tu: (s, q, sai) => (sai ? null : { x: DONG[0], y: DONG[1], xuong: q.t > .6 && q.t % .24 < .13 }), ve(g, s, A, api) { nut(g, s, A, api, 0); },
    },
  },
  buoc: [
    { tro: 'xet', viec: 'v1', dung: 1, goi: 'Nhìn lên cái gương tròn. Có bóng thì cho vô.', nhan: 'NHÌN GƯƠNG: có bóng MỞ, không bóng ĐÓNG' }, { tro: 'xet', viec: 'v2', dung: 1, can: 'v1', goi: 'Gương trống trơn kìa! Đóng cửa lẹ!', nhan: 'NHÌN GƯƠNG: có bóng MỞ, không bóng ĐÓNG' },
    { tro: 'xet', viec: 'v3', dung: 1, can: 'v2', goi: 'Trong gương với ngoài đời không giống nhau. Đóng!', nhan: 'Ngoài với trong gương có GIỐNG nhau không?' }, { tro: 'xet', viec: 'v4', dung: 1, can: 'v3', goi: 'Mình đứng đây rồi. Vậy ai đứng ngoài đó? Đóng!', nhan: 'NHÌN GƯƠNG: có bóng MỞ, không bóng ĐÓNG' },
    { tro: 'go', viec: 'v5', dung: 1, can: 'v4', goi: 'Gõ nút đỏ liên tục đi!', nhan: 'GÕ LIÊN TỤC nút ĐÓNG' }, { tro: 'xet', viec: 'duoi' }, { tro: 'xet', viec: 'vao' }, { tro: 'xet', viec: 'chop' },
  ], bayQuay: 0,
  ranh: [['ti', 'Gương nói thiệt, mắt mình mới hay nói xạo.'], ['ti', 'Chung cư gì mà nửa đêm đông khách quá.'], ['ti', 'Pizza nguội hết rồi trời ơi.']],
  viec: {
    mo: { dai: 5.8, moc: [[0, { toi: [1, .01], cam: [800, 1200, 1.7, .01] }], [.2, { toi: [0, .8], sfx: 's_lan' }], [.7, { noi: ['ti', 'Giao xong đơn này là về ngủ. Tự nhiên thang dừng hoài vậy?'] }], [3.9, { cho: 1, cam: [330, 420, 1.7, .6], v: { ti: { s: 'b1' } } }], [5.1, { cam: [540, 960, 1, .6] }]] },
    v1: { dai: 3.8, moc: [[0, { sfx: 's_lan', v: (s) => { s.khach = 0; return { ba: { x: 140, y: 1600, k: .8, z: 6, trong: 1.3 } }; } }], [.5, { sfx: 's_guoc' }], [1.1, { noi: ['ba', 'Cảm ơn con. Thang này hay rước nhầm người lắm.'] }], [1.4, { v: (s) => { s.khach = -1; day(s, 0); return {}; }, sfx: 's_lan' }], [3.6, { cho: 1, nguy: -10, v: { ti: { s: 'b0' } } }]] },
    v2: { dai: 3, moc: [[0, { v: (s) => { day(s, 0, .7); return { ti: { s: 'b4' } }; }, sfx: ['s_lan', 's_dong_dinh'] }], [.5, { noi: ['ti', 'Dạ nhẹ quá em sợ!'] }], [2, { cho: 1, nguy: -10 }]] },
    v3: { dai: 3.4, moc: [[0, { im: 1, cam: [463, 900, 1.6, .7], v: (s) => { day(s, 0, 1.5); return {}; }, sfx: 's_lan' }], [.35, { v: { co: { s: 'c3' } }, sfx: 's_lanh' }], [1.8, { cam: VE, v: { ti: { s: 'b2' } }, noi: ['ti', 'Cổ xoay cái đầu không hà!'] }], [3.2, { cho: 1, nguy: -10 }]] },
    v4: { dai: 3, moc: [[0, { v: (s) => { day(s, 0, .7); return { ti: { s: 'b3', lat: -1 } }; }, sfx: 's_lan' }], [.4, { noi: ['ti', 'Vậy ông giao giùm luôn đi!'] }], [2.4, { cho: 1, nguy: -10, v: { ti: { lat: 1 } } }]] },
    v5: { dai: 4.2, moc: [[0, { v: (s) => { s.tay4 = 0; day(s, 0, .1); return { ti: { s: 'b4', lat: 1 } }; }, sfx: 's_dong_dinh', rung: 1 }], ...hu(.9, 'hu', { nguy: -8 }, { im: 1.1, dai: 1.05, k1: 1.25 }), [3.9, { cam: VE }]] },
    duoi: { dai: 3.6, moc: [[0, { v: (s) => { day(s, .3, .4); return {}; }, sfx: 's_lan' }], [.5, { noi: ['ba', 'Đóng cửa với người già hả con?'], ...mat({ sfx: 's_chom' }), v: { ti: { s: 'b2' } } }], [3, { cho: 1 }]] },
    vao: { dai: 4, moc: [[0, { v: (s) => { const K = KHACH[s.khach > 0 ? s.khach : 1]; s.tay4 = 0; return { [K.v]: { x: 520, y: 1700, k: 1.25, z: 8, mo: 1, trong: .5 }, ti: { s: 'b4' } }; }, sfx: 's_guoc', toi: [.5, .3] }], [.8, { ...mat(), fx: 'chop' }], [2, { toi: [1, .1] }], [2.4, { v: (s) => { for (const k of KHACH) if (k.v !== 'ba') s.vai[k.v].mo = 0; day(s, 0, .01); return { ti: { s: 'b2' } }; }, toi: [0, .5], noi: ['ti', 'Nó vô thiệt kìa! Đèn đừng tắt nha!'] }], [3.8, { cho: 1 }]] },
    chop: { dai: 3.4, moc: [[0, { fx: 'chop', sfx: 's_cong_tac', v: { ti: { s: 'b4' } } }], [.7, { ...mat({ sfx: 's_chom' }), noi: ['ti', 'Bấm lộn rồi! Đèn chớp hoài kìa!'] }], [3, { cho: 1 }]] },
    thang: { dai: 11.4, moc: [[0, { co: ['im', 'chuong'], cam: [600, 1000, 1.25, 1], v: (s) => { s.tang = 1; return { ti: { s: 'b1' } }; }, sfx: 's_reo_bit' }], [1, { sfx: 's_reo_bit' }], [1.6, { noi: ['ti', 'Có hai bà cháu mà quá tải cái gì?'] }], [4, { cho: 1, im: 1, co: '-chuong', toi: [1, .15], sfx: 's_ngung' }], [4.6, { ...xem(0, 'ket', [540, 1120, 2.1], [540, 760, 1.02], 4)[1], sfx: 's_lanh' }], [6.2, { noi: ['ba', 'Bà nói rồi. Rước nhầm người.', [420, 1290]] }], [8.8, { cho: 1, im: 1 }], ...het(9, 'Quá tải')] },
    thua: { dai: 11, moc: [[0, { co: 'im', sfx: 's_ngung', toi: [1, .4] }], [1, { v: (s) => { day(s, 0, .01); s.khach = -1; return { vest: { x: 480, y: 1640, k: .95, z: 6.6, mo: 1, trong: .01 }, co: { s: 'c3', x: 700, y: 1600, k: .9, z: 6.5, mo: 1, trong: .01 }, gia: { x: 180, y: 1650, k: .9, z: 6.8, mo: 1, trong: .01 }, ba: { x: 330, y: 1560, k: .84, z: 6.2, mo: 1, trong: .01 }, ti: { s: 'b4', x: 860, y: 1640, trong: .01 } }; } }], [1.6, { toi: [0, 1.2], sfx: 's_lan' }], [3, { noi: ['vest', 'Chật chút cho ấm nghen em.'] }], [5.4, { cho: 1, hu: ['hu', 1, 1, 1.3], sfx: 's_hu', rung: 2, toi: [1, .01] }], ...het(7, 'Tầng mười ba')] },
  },
  lop: [
    [2.5, (g, s, A) => { // hai cánh cửa trượt
      const o = cua(s), [x, y, w, h] = CUA, r = w / 2 + 2; g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); const d = lac(s, 'nutDong', 6); g.drawImage(A.c5, x - o * r + d, y, r, h); g.translate(2 * x + w, 0); g.scale(-1, 1); g.drawImage(A.c5, x - o * r - d, y, r, h); g.restore(); if (o < .02) { g.fillStyle = '#0a0d10'; g.fillRect(x + w / 2 - 2, y, 4, h); }
      if (s.tay4) { const im = A.c4, t = s.t; g.fillStyle = '#040808'; g.fillRect(x + w / 2 - o * r, y, o * r * 2, h); for (const [yy, l, k, b] of [[760, 1, .5, 0], [1010, -1, .46, 2]]) { g.save(); g.translate(x + w / 2 + 14 * S(t * 7 + b), yy + 8 * S(t * 5 + b)); g.scale(l * k, k); g.drawImage(im, -20, -im.height / 2); g.restore(); } const tq = g.createLinearGradient(x + w / 2 - 120, 0, x + w / 2 + 120, 0); tq.addColorStop(0, 'rgba(4,8,8,0)'); tq.addColorStop(.35, 'rgba(4,8,8,.96)'); tq.addColorStop(.65, 'rgba(4,8,8,.96)'); tq.addColorStop(1, 'rgba(4,8,8,0)'); g.fillStyle = tq; g.fillRect(x + w / 2 - 120, y, 240, h); } }],
    [2.6, (g, s, A) => { // gương tròn: hành lang nhỏ, Tí, và khách nếu khách có bóng
      g.save(); g.beginPath(); g.arc(GX, GY, GR, 0, 7); g.clip(); const q = g.createRadialGradient(GX, GY - 20, 20, GX, GY, GR); q.addColorStop(0, '#9cc4b4'); q.addColorStop(.6, '#5f8579'); q.addColorStop(1, '#26393a'); g.globalAlpha = .93; g.fillStyle = q; g.fillRect(GX - GR, GY - GR, GR * 2, GR * 2); g.globalAlpha = 1; const o = cua(s), ve = (im, x, y, k, a = 1) => { g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(-k, k); g.drawImage(im, -im.width / 2, -im.height); g.restore(); };
      g.fillStyle = '#17302a'; g.fillRect(GX - 82, GY - 142, 164, 300); g.fillStyle = '#a9b6b8'; g.fillRect(GX - 82, GY - 142, 82 * (1 - o), 300); g.fillRect(GX + 82 * o, GY - 142, 82 * (1 - o), 300); const K = KHACH[s.khach]; if (K?.g && o > .2) ve(A[K.g], GX, GY + 168, .29, em((o - .2) * 2)); if (s.co.x_v1 && !s.co.x_ma) ve(A.c0, GX - 112, GY + 176, .22); ve(A.b1, GX + 116, GY + 180, .24);
      const v = g.createLinearGradient(GX - GR, GY - GR, GX + GR * .4, GY + GR * .4); v.addColorStop(0, 'rgba(255,255,255,.34)'); v.addColorStop(.35, 'rgba(255,255,255,.03)'); v.addColorStop(1, 'rgba(0,0,0,.22)'); g.fillStyle = v; g.fillRect(GX - GR, GY - GR, GR * 2, GR * 2); g.restore(); }],
    [2.7, (g, s, A, api) => { const t = s.tang ?? 1; g.save(); g.shadowColor = '#ff2a1a'; g.shadowBlur = 24; api.chu(g, s.co.chuong ? (s.t % .5 < .3 ? 'QUÁ TẢI' : '') : String(t), 604, 306, s.co.chuong ? 34 : 60, '#ff4b35', '#000', 0, CHU); g.restore(); if (s.co.chuong) api.vat(g, A.c8, 890, 560, .42, .08 * S(s.t * 60)); }],
  ],
});
// hai nút lớn dưới đáy
function nut(g, s, A, api, hai) { for (const [im, [x, y], t, k] of [[A.c6, MO, 'MỞ', 'nutMo'], [A.c7, DONG, 'ĐÓNG', 'nutDong']]) { if (!hai && im === A.c6) continue; const n = s.t - (s.fx[k] ?? -9) < .14 ? .92 : 1; api.vat(g, im, x, y, R * 2 / im.width * n); api.chu(g, t, x, y + 4, 62, '#fff', '#14100f', 12, CHU); } }
