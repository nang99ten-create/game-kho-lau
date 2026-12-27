// Màn 10: Gắp trúng ai? Kéo ngang để lái càng gắp, thả tay là càng hạ xuống. Gắp con nào cũng được, trừ con búp bê.
import { taoMan } from './may.js'; import { VE, hu, mat, het, xem, noiT, lac, thanhNgang, vongSang, anh, CHU } from './do-nghe.js';
const S = Math.sin, RAY = 292, SAN = 838, TRAI = 235, PHAI = 850, H = { gau: ['c3', 190], vit: ['c4', 185], ech: ['c5', 180], bup: ['c0', 205] }, BAY = ['bup', 'leo', 'bup'], kep = (v, a, b) => Math.min(b, Math.max(a, v));
const XEP = [{ gau: 540, vit: 290, ech: 790, bup: 415 }, { vit: 700, ech: 830, bup: 330 }, { ech: 300, bup: 560 }], DICH = ['gau', 'vit', 'ech'], CHO3 = [[300, 700], [780, 420], [500, 800], [820, 300]];
const cao = (A, k) => H[k][1] * A[H[k][0]].height / A[H[k][0]].width;
export const m10 = taoMan({
  so: 10, dem: 60, ten: 'Gắp trúng ai?', thanh: 'Búp bê leo lên', chinh: 'khoai', hoi: 'Lần sau bỏ xu vô máy gắp thú, nhớ ngó lên trần nhà một cái.', tde: ['Con đeo kính', 'Bạn mới của em'], ket: [['ket', 'Con đeo kính'], ['hu', 'Bạn mới của em']],
  hinh: ['nen', 'hu', 'ket', 'b0', 'b1', 'b2', 'b3', 'b4', 'b5', 'c0', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8'], mau: { bup: ['#22303f', '#ffe9b0', '#7d97b0'], vit: ['#fff0a8', '#5a4308', '#8a6a12'], be10: ['#fff3e0', '#4a2f10', '#4a2f10'] }, tiengNen: { nen_u: .28 }, den: () => null, cho: { bup: [540, 560], vit: [700, 640] },
  vai: { khoai: { s: 'b0', x: 180, y: 1850, k: .86, z: 6, bong: 1, dau: .97 }, bm: { s: 'c2', x: 540, y: 1000, k: .5, z: 2, mo: 0, dau: .9 } },
  noi: {}, mon: {}, cauThem: [['vit', 'Lẹ lên anh ơi, nó dậy rồi!'], ['khoai', 'Ủa, hồi nãy nó ngồi bên kia mà?'], ['bup', 'Anh gắp em đi. Em nhẹ lắm.']],
  tro: {
    gap: {
      moi(s) { const i = ['x_gau', 'x_vit'].filter((k) => s.co[k]).length; s.thu = { ...XEP[i] }; s.cang = { x: 540, y: 0, dong: 0, om: null }; Object.assign(s.vai.khoai, { s: 'b1', td: s.t }); return { i, pha: 'lai', x: 540, d: 0, doi: 1.7, n: 0 }; },
      buoc(s, q, dt, tay) {
        const c = s.cang; if (!q.xin && q.t > .4 && q.i) { q.xin = 1; noiT(s, q.i === 1 ? ['vit', 'Lẹ lên anh ơi, nó dậy rồi!'] : ['khoai', 'Ủa, hồi nãy nó ngồi bên kia mà?']); }
        if (q.i === 2 && q.pha === 'lai') { q.doi -= dt; if (q.doi <= 0) { q.doi = 1.9; const k = CHO3[q.n++ % 4]; [s.thu.ech, s.thu.bup] = k; s.fx.tat10 = s.t; s.ra.push({ sfx: 's_cong_tac' }); } }
        if (q.pha === 'lai') { if (tay.xuong) { q.keo = 1; const x = kep(tay.x, TRAI, PHAI); q.x += kep(x - q.x, -900 * dt, 900 * dt); if ((q.am = (q.am || 0) - dt) <= 0 && Math.abs(x - q.x) > 8) { q.am = .3; s.ra.push({ sfx: 's_lan' }); } } else if (q.keo) { q.pha = 'xuong'; s.ra.push({ sfx: 's_tin' }, { sfx: 's_truot' }); } c.x = q.x; return q.t > 16 ? 'leo' : null; }
        if (q.pha === 'xuong') { c.y = Math.min(1, c.y + dt * 1.7); if (c.y >= 1) { q.pha = 'len'; c.dong = 1; s.ra.push({ sfx: 's_khop' }); const g = Object.entries(s.thu).map(([k, x]) => [Math.abs(x - q.x), k]).sort((a, b) => a[0] - b[0])[0]; if (g && g[0] < 88) { c.om = g[1]; delete s.thu[g[1]]; } } return null; }
        c.y = Math.max(0, c.y - dt * (c.om ? 1.2 : 1.8)); if (c.om === 'bup' && c.y < .6) { c.om = null; return 'bup'; } if (c.y <= .28 && c.om) return true; if (c.y <= 0) { q.pha = 'lai'; q.keo = 0; c.dong = 0; } return null;
      },
      tu(s, q, sai) { if (q.pha !== 'lai') return { x: 0, y: 0, xuong: 0 }; const k = sai ? 'bup' : q.i === 0 ? 'gau' : DICH[q.i], d = s.thu[k] ?? 540; if (q.t < .7) return null; const toi = Math.abs(q.x - d) < 14 && q.t > 1.5 && (q.i < 2 || q.n > 0 && q.doi > .9); return { x: d, y: 1010, xuong: !toi }; },
      ve(g, s, A, api, q) { if (q.pha !== 'lai') return; const c = s.cang; g.save(); g.setLineDash([16, 16]); g.strokeStyle = 'rgba(255,224,138,.7)'; g.lineWidth = 6; g.beginPath(); g.moveTo(c.x, RAY + 200); g.lineTo(c.x, SAN - 10); g.stroke(); g.restore(); if (!q.keo) { const x = 540 + 170 * S(s.t * 3); api.chu(g, '◀', 300, 1010, 74, '#ffe08a', '#14100f', 12, '700 {}px sans-serif'); api.chu(g, '▶', 800, 1010, 74, '#ffe08a', '#14100f', 12, '700 {}px sans-serif'); vongSang(g, s, x, 1010, 60); } },
    },
    lac: { // lắc càng cho búp bê rớt
      moi(s) { s.thu = { gau: 300 }; s.cang = { x: 540, y: .55, dong: 1, om: null }; Object.assign(s.vai.khoai, { s: 'b3', td: s.t }); s.leo = 0; s.co.leo = true; s.ra.push({ sfx: 's_lanh' }); return { n: 0, h: 0, x: 540 }; },
      buoc(s, q, dt, tay) { if (!q.xin && q.t > .3) { q.xin = 1; noiT(s, ['bup', 'Anh gắp em đi. Em nhẹ lắm.']); } if (tay.xuong) { const x = kep(tay.x, TRAI, PHAI), d = x - q.x, h = Math.abs(d) > 12 ? Math.sign(d) : q.h; if (h && h !== q.h && Math.abs(x - (q.goc ?? 540)) > 90) { q.h = h; q.goc = x; q.n++; s.ra.push({ sfx: 's_vut' }); } q.x += kep(d, -2600 * dt, 2600 * dt); s.cang.x = q.x; } s.leo = Math.max(0, q.t * .1 - q.n * .035); return q.n >= 9 ? true : s.leo > .8 ? 'leo' : null; },
      tu: (s, q, sai) => (sai ? null : { x: 540 + 260 * S(q.t * 9), y: 1010, xuong: q.t > .6 }), ve(g, s, A, api, q) { thanhNgang(g, api, 540, 1100, 460, q.n / 9); },
    },
    rut: { // giật phích điện
      moi(s) { Object.assign(s.vai.khoai, { s: 'b4', td: s.t, x: 400, y: 1860 }); return { d: 0 }; }, buoc(s, q, dt, tay) { if (tay.xuong && Math.hypot(tay.x0 - 800, tay.y0 - 1380) < 330) q.d = Math.max(q.d, Math.min(330, tay.y - tay.y0)); if ((q.am = (q.am || .5) - dt) <= 0) { q.am = .6; s.fx.dap10 = s.t; s.ra.push({ sfx: 's_go3' }); } return q.d >= 290 ? true : q.t > 12 ? 'leo' : null; },
      tu: (s, q, sai) => { if (sai) return null; const p = (q.t % 1.9 - .5) / .6; return { x: 800, y: 1360 + 330 * kep(p, 0, 1), xuong: p > 0 && p < 1.25 }; },
      ve(g, s, A, api, q) { g.save(); g.strokeStyle = '#17171a'; g.lineWidth = 20; g.lineCap = 'round'; g.beginPath(); g.moveTo(930, 1230); g.bezierCurveTo(990, 1290, 900, 1330, 800, 1370 + q.d * .4); g.stroke(); g.restore(); api.vat(g, A.c8, 800, 1420 + q.d, .5, 2.4); if (q.d < 30) for (let i = 0; i < 3; i++) api.chu(g, '▼', 980, 1380 + i * 90 + 20 * S(s.t * 6 - i), 70, '#ffe08a', '#14100f', 12, '700 {}px sans-serif'); },
    },
  },
  buoc: [
    { tro: 'gap', viec: 'gau', dung: 1, goi: 'Kéo cần cho càng nằm ngay trên con gấu, rồi thả tay.', nhan: 'KÉO NGANG để canh càng, THẢ TAY để gắp' }, { tro: 'gap', viec: 'vit', dung: 1, can: 'gau', goi: 'Gắp con vịt đi! Đừng đụng con búp bê!', nhan: 'Gắp con nào cũng được, TRỪ BÚP BÊ' }, { tro: 'gap', viec: 'ech', dung: 1, can: 'vit', goi: 'Đèn chớp là nó đổi chỗ. Canh kỹ rồi hãy thả!', nhan: 'Đèn chớp là nó ĐỔI CHỖ, canh rồi mới THẢ' },
    { tro: 'lac', viec: 'rot', dung: 1, can: 'ech', goi: 'Nó đang leo lên! Lắc qua lắc lại cho nó rớt!', nhan: 'LẮC QUA LẠI thật nhanh cho nó rớt' }, { tro: 'rut', viec: 'dien', dung: 1, can: 'rot', goi: 'Rút phích điện ra lẹ!', nhan: 'KÉO XUỐNG để rút phích điện' }, ...BAY.map((viec) => ({ tro: 'gap', viec })),
  ], bayQuay: 0,
  ranh: [['khoai', 'Mấy con kia nhìn mình kiểu cầu cứu vậy.'], ['khoai', 'Con búp bê đó... hồi nãy đâu có cười.'], ['khoai', 'Tiền ăn sáng nguyên tuần của tui đó.']],
  viec: {
    mo: { dai: 6, moc: [[0, { toi: [1, .01], cam: [540, 560, 1.5, .01], v: (s) => { s.thu = { ...XEP[0] }; s.cang = { x: 540, y: 0, dong: 0, om: null }; return {}; } }], [.2, { toi: [0, .8] }], [.9, { cam: [240, 1400, 1.7, 1] }], [1.4, { noi: ['khoai', 'Còn một xu cuối. Máy mà lừa nữa là tui dỗi!'] }], [4.4, { cho: 1, cam: [415, 780, 2.2, .6], sfx: 's_lanh' }], [5.5, { cam: VE }]] },
    gau: { dai: 3.4, moc: [[0, { sfx: 's_ren', v: { khoai: { s: 'b0' } } }], [.5, { v: (s) => { s.cang.om = null; s.cang.dong = 0; s.roi = { k: 'gau', x: s.cang.x, t: s.t, y: .28 }; return { khoai: { s: 'b2' } }; }, sfx: 's_vo' }], [.8, { noi: ['khoai', 'Biết ngay mà! Máy lừa đảo!'] }], [3, { cho: 1, nguy: -10 }]] },
    vit: { dai: 3.2, moc: [[0, { im: 1, sfx: 's_xinh', v: { khoai: { s: 'b0' } } }], [.2, { noi: ['khoai', 'Trúng rồi! Ủa, vịt biết nói hả?'] }], [2.8, { cho: 1, nguy: -10, v: (s) => { s.cang.om = null; return {}; } }]] },
    ech: { dai: 2.6, moc: [[0, { im: 1, sfx: 's_xinh', v: { khoai: { s: 'b0' } } }], [.2, { noi: ['khoai', 'Hên quá, không trúng nó!'] }], [2.2, { cho: 1, nguy: -10, v: (s) => { s.cang.om = null; return {}; } }]] },
    rot: { dai: 2.8, moc: [[0, { im: 1, co: ['-leo', 'nga'], fx: 'nga', sfx: 's_vo', rung: .8, v: { khoai: { s: 'b2' } } }], [.2, { noi: ['khoai', 'Tui đâu có bỏ xu cho cô!'] }], [2.4, { cho: 1, nguy: -8 }]] },
    dien: { dai: 6, moc: [[0, { co: 'tat_dien', sfx: ['s_cat', 's_cong_tac'], v: { khoai: { s: 'b0', x: 200, y: 1850 } } }], [.4, { noi: ['khoai', 'Nghỉ chơi! Rút điện!'] }], ...hu(2.2, 'hu', { v: { khoai: { s: 'b3' } } }, { im: 1.4, dai: 1.05, k1: 1.2 }), [5.2, { cam: VE }]] },
    bup: { dai: 3.6, moc: [[0, { im: 1, cam: [540, 640, 1.5, .3], v: (s) => { s.cang = { x: 540, y: 0, dong: 0, om: null }; s.thu = { ...s.thu, bup: undefined }; return { bm: { s: 'c1', mo: 1, x: 540, y: 900, k: .62, trong: .1 }, khoai: { s: 'b3' } }; }, ...mat() }], [.8, { noi: ['bup', 'Anh chọn em thiệt hả?', [540, 420]] }], [2.8, { cho: 1, cam: VE, v: { bm: { mo: 0, trong: .3 } } }]] },
    leo: { dai: 3.6, moc: [[0, { im: 1, co: '-leo', cam: [540, 560, 1.6, .3], v: (s) => { s.cang = { x: 540, y: 0, dong: 0, om: null }; return { bm: { s: 'c2', mo: 1, x: 540, y: 820, k: .56, trong: .1 }, khoai: { s: 'b3' } }; }, ...mat() }], [.8, { noi: ['khoai', 'Nó leo lên tới nơi rồi kìa!'] }], [3, { cho: 1, cam: VE, v: { bm: { mo: 0, trong: .3 } } }]] },
    thang: { dai: 12.6, moc: [[0, { toi: [1, .4], co: 'im' }], [1.2, { sfx: 's_cong_tac' }], [1.4, { ...xem(0, 'ket', [600, 1180, 2.1], [540, 940, 1.02], 5)[1], sfx: 's_truot' }], [3.4, { sfx: 's_cuoi_be' }], [3.9, { noi: ['be10', 'Mẹ ơi, con muốn con đeo kính kìa!', [600, 460]] }], [6.4, { cho: 1, noi: ['khoai', 'Khoan! Máy này lừa đảo đó em ơi!', [560, 830]] }], [9, { cho: 1 }], ...het(9.6, 'Con đeo kính')] },
    thua: { dai: 11, moc: [[0, { co: 'im', sfx: 's_ngung', toi: [1, .4] }], [1, { co: ['-tat_dien', '-leo'], v: (s) => { s.thu = { gau: 260, bup: 470, vit: 830 }; s.cang = { x: 640, y: 0, dong: 0, om: null }; return { khoai: { s: 'b5', x: 640, y: 852, k: .3, z: 2, trong: .01 }, bm: { mo: 0, trong: .01 } }; }, cam: [540, 700, 1.4, .01], toi: [0, 1.2] }], [2.6, { noi: ['bup', 'Vậy là em có bạn mới rồi.'] }], [5.4, { cho: 1, hu: ['hu', 1, 1, 1.25], sfx: 's_hu', rung: 2, toi: [1, .01] }], ...het(7, 'Bạn mới của em')] },
  },
  lop: [
    [1.5, (g, s, A, api) => { // thú bông trong lồng và càng gắp
      const c = s.cang || { x: 540, y: 0 }, bup = s.thu || {}, d = lac(s, 'dap10', 7); if (s.co.nga && !s.ket && !s.co.tat_dien) { const f = Math.min(1, (s.t - (s.fx.nga ?? -9)) / .5); anh(g, A.c0, 560 + d, 560 + (SAN - 135 - 560) * f * f, 205, f < 1 ? f * 6 : .5); }
      for (const k in bup) if (bup[k] !== undefined && H[k]) { const w = H[k][1], run = k !== 'bup' ? 2.5 * S(s.t * 38 + bup[k]) : 0; anh(g, A[H[k][0]], bup[k] + run + d, SAN - cao(A, k) / 2, w); }
      if (s.roi) { const f = Math.min(1, (s.t - s.roi.t) / .4), y0 = 560; anh(g, A[H[s.roi.k][0]], s.roi.x, y0 + (SAN - cao(A, s.roi.k) / 2 - y0) * f * f, H[s.roi.k][1], f < 1 ? f : .25); if (s.co.x_gau) s.roi = null; }
      const y = RAY + 60 + c.y * 300, im = A[c.dong ? 'c7' : 'c6'], k = .36; g.save(); g.strokeStyle = '#22262b'; g.lineWidth = 14; g.beginPath(); g.moveTo(c.x, RAY - 6); g.lineTo(c.x, y + 6); g.stroke(); g.strokeStyle = '#8b949c'; g.lineWidth = 6; g.stroke(); g.fillStyle = '#4b5258'; api.vien(g, c.x - 52, RAY - 26, 104, 40, 10); g.fill(); g.restore();
      if (c.om) anh(g, A[H[c.om][0]], c.x + 6 * S(s.t * 5), y + 190 + cao(A, c.om) * .3, H[c.om][1], .06 * S(s.t * 5)); g.drawImage(im, c.x - im.width * k / 2, y, im.width * k, im.height * k);
      if (s.co.leo) { const b = A.c2, kb = .33; g.save(); g.translate(c.x, y + 190 - 150 * (s.leo || 0)); g.rotate(.22 * S(s.t * 11)); g.drawImage(b, -b.width * kb / 2, 0, b.width * kb, b.height * kb); g.restore(); } }],
    [2.2, (g, s) => { // mặt kính, đèn chớp
      const t = s.t - (s.fx.tat10 ?? -9); if (t < .3 && !s.ket) { g.fillStyle = `rgba(2,4,8,${.95 * (1 - Math.max(0, t - .16) / .14)})`; g.fillRect(156, 200, 774, 668); } g.save(); g.globalAlpha = .1; g.fillStyle = '#dff'; g.beginPath(); g.moveTo(230, 205); g.lineTo(380, 205); g.lineTo(230, 860); g.lineTo(160, 860); g.closePath(); g.fill(); g.beginPath(); g.moveTo(720, 205); g.lineTo(770, 205); g.lineTo(610, 860); g.lineTo(560, 860); g.closePath(); g.fill(); g.restore(); }],
    [42, (g, s) => { if (s.co.tat_dien && !s.ket) { g.fillStyle = 'rgba(2,4,9,.8)'; g.fillRect(0, 0, 1080, 1920); } }],
  ],
});
