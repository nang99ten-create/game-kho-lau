// Màn 8: Ai gõ cửa ngoài vũ trụ? Nghe gõ mấy tiếng thì gõ trả đúng bấy nhiêu. Giữ chặt tay nắm đang giật, rồi xoay van khoá.
import { taoMan } from './may.js'; import { VE, hu, mat, het, xem, noiT, lac, thanhNgang, vongSang, anh, CHU } from './do-nghe.js';
const S = Math.sin, C = Math.cos, PI = Math.PI, CUA = [535, 781], LO = [535, 616], GO = [CUA[0], 1000];
// ds: giờ của từng tiếng gõ; dap: phải gõ trả mấy cái; xin: câu người ngoài cửa nói
const BAI = [{ ds: [0, .5], dap: 2 }, { ds: [0, .32, 1], dap: 3 }, { ds: [0, .42, .62, .82, 1.24], dap: 2 }], BAY = ['he', 'ap', 'he'];
const tayNam = (s, q) => [CUA[0] + 120 * S(q.t * 1.7) + 24 * S(q.t * 9), 900 + 60 * S(q.t * 2.3)];
export const m8 = taoMan({
  so: 8, dem: 58, ten: 'Ai gõ cửa ngoài vũ trụ?', thanh: 'Cửa sắp mở', chinh: 'an', hoi: 'Nửa đêm có ai gõ cửa đúng nhịp với bạn, nhớ hỏi tên nha.', tde: ['Hai An', 'Mì nguội rồi'], ket: [['ket', 'Hai An'], ['hu', 'Mì nguội rồi']],
  hinh: ['nen', 'hu', 'ket', 'b0', 'b1', 'b2', 'b3', 'b4', 'b5', 'c0', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8'], mau: { ngoai8: ['#1a1416', '#ffdcd2', '#a33a2c'], dai8: ['#fff0d6', '#5a2c08', '#b4641a'], angia: ['#1a1416', '#ffdcd2', '#a33a2c'] }, tiengNen: { nen_u: .4 }, den: () => null,
  cho: { ngoai8: [535, 560], dai8: [540, 700] },
  vai: { an: { s: 'b0', x: 270, y: 1600, k: .86, z: 6, nhip: 'bay', dau: .97 }, mi8: { s: 'c7', x: 830, y: 1660, k: .3, z: 5, nhip: 'bay' }, kia: { s: 'b5', x: 800, y: 1660, k: .84, z: 6, mo: 0, nhip: 'bay', dau: .97 } },
  noi: {}, mon: {}, cauThem: [['ngoai8', 'Giao mì đây!'], ['ngoai8', 'Mở cho em với, em là An nè.']],
  tro: {
    nhip: {
      moi(s) { const i = ['x_g1', 'x_g2'].filter((k) => s.co[k]).length; Object.assign(s.vai.an, { s: 'b1', td: s.t, lat: 1 }); return { i, pha: 0, k: 0, n: 0, tl: 0 }; },
      buoc(s, q, dt, tay) {
        const B = BAI[q.i]; q.tl += dt; const go = (m) => { s.fx.go = s.t; s.rung = m ? .3 : .7; s.ra.push({ sfx: m ? 's_go1' : 's_go3' }); };
        if (q.i === 1 && !q.xin && q.t > .3) { q.xin = 1; noiT(s, ['ngoai8', 'Giao mì đây!']); } const t0 = q.i === 1 ? 1.5 : .5;
        if (!q.pha) { while (q.k < B.ds.length && q.tl > t0 + B.ds[q.k]) { q.k++; go(0); } if (q.k >= B.ds.length && q.tl > t0 + B.ds.at(-1) + .5) { q.pha = 1; q.tl = 0; s.vai.an.s = 'b2'; s.vai.an.td = s.t; } return null; }
        if (tay.nhan) { q.n++; q.tl = 0; go(1); s.fx.tra = s.t; if (q.n > B.dap) return BAY[s.sai % 3]; } return q.n === B.dap && q.tl > .6 ? true : q.tl > (q.n ? 2.2 : 7) ? BAY[s.sai % 3] : null;
      },
      tu(s, q, sai) { const B = BAI[q.i]; if (!q.pha) return null; const nay = sai ? B.dap + 1 : B.dap; if (q.n >= nay) return null; const c = q.n ? .32 : .55; return { x: GO[0], y: GO[1], xuong: q.tl > c && q.tl < c + .16 }; },
      ve(g, s, A, api, q) {
        const B = BAI[q.i], tong = q.i === 2 ? 7 : B.ds.length, x0 = 660 - (tong - 1) * 46; for (let i = 0; i < tong; i++) { const minh = q.i === 2 ? i >= 5 : q.pha, sang = q.i === 2 ? (i < 5 ? i < q.k : i - 5 < q.n) : q.pha ? i < q.n : i < q.k; g.save(); g.lineWidth = 9; g.fillStyle = sang ? (minh ? '#7be08a' : '#ff8a5c') : 'rgba(10,12,16,.75)'; g.strokeStyle = minh ? '#ffe08a' : '#ff8a5c'; g.beginPath(); g.arc(x0 + i * 92, 1290, 35, 0, 7); g.fill(); g.stroke(); g.restore(); }
        api.chu(g, q.pha ? 'Tới phiên mình gõ!' : 'Nghe kỹ nè...', 660, 1204, 54, q.pha ? '#fff' : '#ffb08a', '#14100f', 13, CHU); if (q.pha) vongSang(g, s, GO[0], GO[1], 125);
      },
    },
    ghi: { // giữ chặt tay nắm đang giật
      moi(s) { Object.assign(s.vai.an, { s: 'b3', td: s.t, x: 250 }); return { p: 0, m: 0 }; },
      buoc(s, q, dt, tay) { if (!q.xin && q.t > .3) { q.xin = 1; noiT(s, ['ngoai8', 'Mở cho em với, em là An nè.']); } const [x, y] = q.o = tayNam(s, q), co = tay.xuong && Math.hypot(tay.x - x, tay.y - y) < 185; q.co = co; if (co) { q.p += dt / 2.4; q.m = Math.max(0, q.m - dt * .5); } else if (q.t > 1.2) q.m += dt * .22; if ((q.am = (q.am || 0) - dt) <= 0) { q.am = .5; s.ra.push({ sfx: 's_ren' }); s.rung = .4; } return q.p >= 1 ? true : q.m >= 1 ? BAY[s.sai % 3] : null; },
      tu(s, q, sai) { if (sai) return null; const [x, y] = tayNam(s, q); return { x, y, xuong: q.t > .6 }; }, ve(g, s, A, api, q) { const [x, y] = q.o || tayNam(s, q); anh(g, A.c4, x, y, 330, .16 * S(q.t * 9)); if (!q.co) vongSang(g, s, x, y - 40, 170); thanhNgang(g, api, 540, 380, 460, q.p); },
    },
    xoay: { // xoay van theo vòng tròn
      moi(s) { Object.assign(s.vai.an, { s: 'b3', td: s.t, x: 230 }); return { a: 0 }; },
      buoc(s, q, dt, tay) { if (tay.xuong) { const a = Math.atan2(tay.y - 830, tay.x - CUA[0]); if (tay.nhan || q.cu === undefined) q.cu = a; let d = a - q.cu; if (d > PI) d -= 2 * PI; if (d < -PI) d += 2 * PI; q.cu = a; if (Math.hypot(tay.x - CUA[0], tay.y - 830) > 40) { q.a = Math.max(0, q.a + Math.min(d, .6)); q.v = (q.v || 0) + Math.abs(d); if (q.v > 1.3) { q.v = 0; s.ra.push({ sfx: 's_ket_nho' }); } } } return q.a >= 3 * PI ? true : q.t > 13 ? BAY[s.sai % 3] : null; },
      tu: (s, q, sai) => (sai ? null : { x: CUA[0] + 170 * C(q.t * 5.2), y: 830 + 170 * S(q.t * 5.2), xuong: q.t > .5 }), ve(g, s, A, api, q) { anh(g, A.c5, CUA[0], 830, 470, q.a); g.save(); g.strokeStyle = '#ffe08a'; g.lineWidth = 14; g.lineCap = 'round'; const a0 = s.t * 2; g.beginPath(); g.arc(CUA[0], 830, 275, a0, a0 + 1.5); g.stroke(); g.restore(); api.chu(g, '➤', CUA[0] + 275 * C(a0 + 1.6), 830 + 275 * S(a0 + 1.6), 60, '#ffe08a', '#14100f', 8, '700 {}px sans-serif'); thanhNgang(g, api, 540, 380, 460, q.a / (3 * PI)); },
    },
  },
  buoc: [
    { tro: 'nhip', viec: 'g1', dung: 1, goi: 'Nó gõ mấy cái thì mình gõ lại bấy nhiêu cái.', nhan: 'NGHE nó gõ rồi GÕ LẠI đúng số lần' }, { tro: 'nhip', viec: 'g2', dung: 1, can: 'g1', goi: 'Đếm cho kỹ nha. Mấy tiếng gõ đó?', nhan: 'NGHE nó gõ rồi GÕ LẠI đúng số lần' }, { tro: 'nhip', viec: 'g3', dung: 1, can: 'g2', goi: 'Nhịp này ai cũng biết. Còn thiếu hai cái cuối!', nhan: 'Tèng teng teng teng teng... GÕ NỐT 2 cái' },
    { tro: 'ghi', viec: 'ghi', dung: 1, can: 'g3', goi: 'Tay nắm đang quay! Giữ chặt nó lại!', nhan: 'GIỮ CHẶT tay nắm, nó chạy đâu theo đó' }, { tro: 'xoay', viec: 'khoa', dung: 1, can: 'ghi', goi: 'Xoay cái van đỏ cho khoá cứng lại!', nhan: 'XOAY VÒNG TRÒN để khoá van' }, ...BAY.map((viec) => ({ tro: 'nhip', viec })),
  ], bayQuay: 0,
  ranh: [['an', 'Ngoài đó lạnh âm mấy trăm độ. Ai mà đứng nổi.'], ['an', 'Trạm này có mình mình thôi mà.'], ['an', 'Mì nở hết rồi trời ơi.']],
  viec: {
    mo: { dai: 5.4, moc: [[0, { toi: [1, .01], cam: [300, 1400, 1.9, .01] }], [.2, { toi: [0, .8], cam: [300, 1300, 1.6, 1.4] }], [1.3, { sfx: 's_go3', rung: .5, fx: 'go' }], [1.7, { sfx: 's_go3', rung: .5, fx: 'go', v: { an: { s: 'b1' } } }], [2.1, { noi: ['an', 'Ngoài đó làm gì có không khí. Ai gõ được trời?'] }], [2.6, { cam: [535, 800, 1.4, 1] }], [4.8, { cho: 1, cam: VE }]] },
    g1: { dai: 2.8, moc: [[0, { v: { an: { s: 'b1' } } }], [.1, { noi: ['an', 'Lịch sự ghê. Mà không mở đâu nha!'] }], [2.4, { cho: 1, co: 'ngoai', sfx: 's_lanh', nguy: -10 }]] },
    g2: { dai: 2.4, moc: [[0, { im: 1, v: { an: { s: 'b4' } } }], [.1, { noi: ['an', 'Tui đâu có đặt mì!'] }], [2, { cho: 1, nguy: -10, cam: [535, 700, 1.7, .5] }]] },
    g3: { dai: 2.8, moc: [[0, { cam: VE, v: { an: { s: 'b4' } }, sfx: 's_cuoi_be' }], [.3, { noi: ['an', 'Trời, nó biết cả bài này luôn!'] }], [2.4, { cho: 1, co: 'cuoi8', nguy: -10 }]] },
    ghi: { dai: 2.6, moc: [[0, { im: 1, sfx: 's_dong_dinh', v: { an: { s: 'b2' } } }], [.1, { noi: ['an', 'An gì mà An, tui mới là An!'] }], [2.2, { cho: 1, nguy: -10 }]] },
    khoa: { dai: 5.4, moc: [[0, { co: 'khoa8', sfx: 's_khoa_xe', v: { an: { s: 'b1' } } }], [.3, { noi: ['an', 'Khoá cứng rồi. Hết hồn hết vía!'] }], ...hu(2.4, 'hu', { v: { an: { s: 'b4' } } }, { im: 1.3, dai: 1.1, k1: 1.2 }), [5.1, { cam: VE, co: ['-ngoai', '-cuoi8'] }]] },
    he: { dai: 3.4, moc: [[0, { im: 1, co: 'do8', v: { an: { s: 'b4' } }, ...mat({ sfx: ['s_cot_ket', 's_chom'] }) }], [.6, { noi: ['an', 'Gõ sai rồi! Cửa hé ra kìa!'] }], [3, { cho: 1, co: '-do8' }]] },
    ap: { dai: 3.4, moc: [[0, { im: 1, co: ['ngoai', 'cuoi8', 'do8'], cam: [535, 640, 2.1, .3], v: { an: { s: 'b4' } }, ...mat() }], [1, { cam: VE, noi: ['an', 'Nó áp cái mặt vô kính kìa!'] }], [3, { cho: 1, co: '-do8' }]] },
    thang: { dai: 11.6, moc: [[0, { co: ['im', 'bodam'], sfx: 's_bip', cam: [330, 1250, 1.6, .8], v: { an: { s: 'b1' } } }], [.9, { noi: ['dai8', 'An ơi, em về tới Trái Đất từ hôm qua rồi mà. Ai đang ở trên đó vậy?', [560, 560]] }], [4.8, { cho: 1, im: 1, co: '-bodam', toi: [1, .3], sfx: 's_ngung' }], [5.4, { ...xem(0, 'ket', [420, 960, 1.5], [680, 700, 1.25], 4.5)[1], sfx: 's_lanh' }], [6.2, { noi: ['an', 'Ủa... vậy tui là ai?', [560, 460]] }], [8.6, { cho: 1 }], ...het(9.2, 'Hai An')] },
    thua: { dai: 11, moc: [[0, { co: 'im', sfx: 's_ngung', toi: [1, .4] }], [1, { co: 'mo8', v: { an: { s: 'b4', x: 270 }, kia: { mo: 1, trong: .01 }, mi8: { x: 640, y: 1500, trong: .01 } }, toi: [0, 1.3], sfx: 's_cot_ket' }], [2.8, { noi: ['angia', 'Mì nguội rồi. Để em ăn giùm chị.'], v: { kia: { s: 'b5' } } }], [5.6, { cho: 1, hu: ['hu', 1, 1, 1.25], sfx: 's_hu', rung: 2, toi: [1, .01] }], ...het(7.2, 'Mì nguội rồi')] },
  },
  la: { angia: 'kia' },
  lop: [
    [1.4, (g, s, A) => { // người đứng ngoài ô kính, và cửa rung khi gõ
      if (s.co.mo8) { g.save(); g.beginPath(); g.arc(CUA[0], CUA[1], 318, 0, 7); g.clip(); g.fillStyle = '#02040a'; g.fillRect(200, 440, 680, 680); for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(255,255,255,${.3 + .5 * Math.abs(S(i + s.t))})`; g.fillRect(230 + i * 137 % 610, 470 + i * 211 % 620, 4, 4); } g.restore(); return; }
      if (s.co.ngoai) { g.save(); g.beginPath(); g.arc(LO[0], LO[1], 84, 0, 7); g.clip(); g.fillStyle = '#04070f'; g.fillRect(LO[0] - 90, LO[1] - 90, 180, 180); const im = A[s.co.cuoi8 ? 'c2' : 'c0'], w = s.co.cuoi8 ? 200 : 250; g.translate(LO[0] + 5 * S(s.t * 1.3), LO[1] + (s.co.cuoi8 ? -72 : -78)); g.drawImage(im, -w / 2, 0, w, w * im.height / im.width); g.restore(); g.strokeStyle = 'rgba(0,0,0,.6)'; g.lineWidth = 6; g.beginPath(); g.arc(LO[0], LO[1], 85, 0, 7); g.stroke(); } }],
    [1.6, (g, s, A) => { const q = s.t - (s.fx.go ?? -9); if (q < .5) { g.save(); g.strokeStyle = `rgba(255,190,140,${.8 * (1 - q * 2)})`; g.lineWidth = 10; for (let i = 0; i < 2; i++) { g.beginPath(); g.arc(CUA[0], CUA[1] + 60, 90 + (q + i * .12) * 520, 0, 7); g.stroke(); } g.restore(); } if (s.co.khoa8 && !s.ket) anh(g, A.c5, CUA[0], 830, 300, 0); }],
    [6.5, (g, s, A, api) => { if (s.co.bodam) api.vat(g, A.c6, 480, 1130 + 6 * S(s.t * 3), .3, .06 * S(s.t * 30)); }],
    [42, (g, s) => { if (s.co.do8 || s.co.mo8) { g.save(); g.globalCompositeOperation = 'multiply'; const k = .5 + .5 * S(s.t * 9); g.fillStyle = `rgb(255,${120 + 60 * k | 0},${110 + 60 * k | 0})`; g.fillRect(0, 0, 1080, 1920); g.restore(); } }],
  ],
});
