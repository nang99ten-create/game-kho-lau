// Màn 6: Ổ bánh mì biết cắn. Gõ cho bột xẹp, giữ tay canh lửa rồi buông đúng vùng vàng, chờ bánh há miệng thì nhét chả, gài chốt cửa lò.
import { taoMan } from './may.js'; import { VE, hu, mat, het, xem, noiT, lac, thuoc, thanhNgang, vongSang, anh, CHU } from './do-nghe.js';
const S = Math.sin, LO = [530, 856], BAN = 1327, CHO = [560, 1500]; // miệng lò, mép bàn, chỗ đặt bột
const VANG = [[.6, .82], [.68, .82]], BAY = ['khet', 'tap', 'khet'];
export const m6 = taoMan({
  so: 6, dem: 56, ten: 'Ổ bánh mì biết cắn', thanh: 'Bột đang nở', chinh: 'babu', hoi: 'Sáng nay bạn ăn bánh mì ở đâu vậy? Chủ quán có hơi trắng không?', tde: ['Mới ra lò', 'Kẹp chả Ba Bự'], ket: [['ket', 'Mới ra lò'], ['hu', 'Kẹp chả Ba Bự']],
  hinh: ['nen', 'hu', 'ket', 'b0', 'b1', 'b2', 'b3', 'b4', 'b5', 'c0', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8'], mau: { bot: ['#fffaf0', '#4a3a2a', '#8a6f52'], banh: ['#ffe2a8', '#5a2c08', '#8a4a12'], khach6: ['#e6f1f5', '#1d2f3a', '#1d2f3a'] }, tiengNen: { nen_gio: .16 }, den: () => null,
  vai: { babu: { s: 'b0', x: 225, y: 1690, k: 1.05, z: 3, dau: .97 }, bot: { s: 'c0', x: CHO[0], y: 1660, k: .62, z: 6, bong: 1, dau: .9 }, banh: { s: 'c3', x: CHO[0], y: 1640, k: .72, z: 6, mo: 0, bong: 1, dau: .95 } },
  noi: {}, mon: {}, cauThem: [['bot', 'Nóng quá chú ơi!'], ['banh', 'Thêm pa tê đi chú!']],
  tro: {
    dam: { // gõ cho bột xẹp
      moi(s) { Object.assign(s.vai.babu, { s: 'b1', td: s.t }); Object.assign(s.vai.bot, { s: 'c1', td: s.t, mo: 1, x: CHO[0], y: 1660 }); return { p: .55 }; },
      buoc(s, q, dt, tay) { q.p += dt * .13; if (tay.nhan && Math.hypot(tay.x - CHO[0], tay.y - 1480) < 330) { q.p -= .09; s.fx.dam = s.t; s.vai.bot.td = s.t; s.rung = .3; s.ra.push({ sfx: 's_vo' }); } const v = s.vai.bot; v.k = .5 + .62 * Math.max(0, q.p); v.tw = {}; return q.p <= 0 ? true : q.p > 1.15 ? 'tap' : null; },
      tu: (s, q, sai) => (sai ? null : { x: CHO[0] + 60 * S(Math.floor(q.t / .26) * 2), y: 1470 + 30 * S(Math.floor(q.t / .26) * 3), xuong: q.t > .5 && q.t % .26 < .14 }), ve(g, s, A, api, q) { thanhNgang(g, api, 560, 1746, 520, 1 - q.p / 1.1, '#ffd05a'); },
    },
    lo: { // giữ tay cho lửa lớn, buông trong vùng vàng
      moi(s) { const i = s.co.x_nhet ? 1 : 0; Object.assign(s.vai.babu, { s: 'b2', td: s.t }); s.vai.bot.mo = s.vai.banh.mo = 0; s.lua = 0; return { i, p: 0, da: 0 }; },
      buoc(s, q, dt, tay) {
        const [a, b] = VANG[q.i]; if (!q.xin && q.t > .5) { q.xin = 1; noiT(s, q.i ? ['banh', 'Thêm pa tê đi chú!'] : ['bot', 'Nóng quá chú ơi!']); }
        if (tay.xuong) { q.da = 1; q.p += dt * (q.i ? .62 : .48) * (.7 + q.p * .6); if ((q.am = (q.am || 0) - dt) <= 0) { q.am = .7; s.ra.push({ sfx: 's_lua' }); } } else { if (q.da && q.p >= a && q.p <= b) { s.lua = q.p; return true; } q.p = Math.max(0, q.p - dt * .22); }
        s.lua = q.p; return q.p > .98 ? 'khet' : q.t > 16 ? 'tap' : null;
      },
      tu(s, q, sai) { const [a, b] = VANG[q.i], m = (a + b) / 2 + .02; return { x: LO[0], y: LO[1] + 40, xuong: q.t > .8 && (sai || q.p < m) && !(q.p >= a && !sai && q.p >= m) }; },
      ve(g, s, A, api, q) { const [a, b] = VANG[q.i]; thuoc(g, api, 972, 560, 620, q.p, a, b, q.p > b ? '#ff3a1a' : '#ff8a2a'); if (q.p >= a && q.p <= b) api.chu(g, 'BUÔNG!', 530, 480, 120 + 8 * S(s.t * 20), '#ffe08a', '#14100f', 18, CHU); else vongSang(g, s, LO[0], LO[1], 190); },
    },
    nhet: { // bánh há miệng thì chạm
      moi(s) { Object.assign(s.vai.babu, { s: 'b4', td: s.t }); Object.assign(s.vai.banh, { s: 'c3', mo: 1, k: .72, x: CHO[0], y: 1640, td: s.t, nhip: 'nhay', tw: {} }); return { n: 0, ha: 0, het: 1.1 }; },
      buoc(s, q, dt, tay) {
        const v = s.vai.banh; q.het -= dt; if (q.het <= 0) { q.ha = 1 - q.ha; q.het = q.ha ? 1.05 : .8 + .25 * (q.n % 2); v.s = q.ha ? 'c4' : 'c3'; v.td = s.t; v.nhip = q.ha ? 'run' : 'nhay'; s.ra.push({ sfx: q.ha ? 's_ram' : 's_chop' }); }
        if (tay.nhan && Math.hypot(tay.x - CHO[0], tay.y - 1470) < 330) { if (!q.ha) return 'tap'; q.n++; q.ha = 0; q.het = .9; v.s = 'c3'; v.nhip = 'im'; v.td = s.t; s.fx.nem = s.t; s.ra.push({ sfx: 's_nhai' }); } return q.n >= 2 ? true : q.t > 16 ? 'tap' : null;
      },
      tu: (s, q, sai) => ({ x: CHO[0], y: 1470, xuong: sai ? !q.ha && q.t > .6 && q.t % .5 < .2 : q.ha && q.het < .72 && q.het > .5 }),
      ve(g, s, A, api, q) { for (let i = 0; i < 2; i++) { g.save(); g.globalAlpha = i < q.n ? .25 : 1; api.vat(g, A.c6, 480 + i * 160, 1210, .2); g.restore(); } if (q.ha) api.chu(g, 'NHÉT!', 540, 1080, 110 + 8 * S(s.t * 20), '#ffe08a', '#14100f', 18, CHU); const f = (s.t - (s.fx.nem ?? -9)) / .22; if (f < 1) api.vat(g, A.c6, 330 + 230 * f, 1330 + 140 * f - 90 * S(f * 3), .3, f * 6); },
    },
    chot: { // kéo thanh chốt ngang qua
      moi(s) { Object.assign(s.vai.babu, { s: 'b5', td: s.t, x: 225 }); s.vai.banh.mo = 0; s.co.dong = true; s.chot = 0; return { d: 0 }; },
      buoc(s, q, dt, tay) { if (tay.xuong && Math.abs(tay.y0 - 980) < 330) q.d = Math.max(q.d, Math.min(300, tay.x - tay.x0)); s.chot = q.d / 300; if ((q.am = (q.am || .4) - dt) <= 0) { q.am = .55; s.fx.cua6 = s.t; s.ra.push({ sfx: 's_go3' }); } return q.d >= 270 ? true : q.t > 12 ? 'tap' : null; },
      tu: (s, q, sai) => { if (sai) return null; const p = (q.t % 2 - .4) / .7; return { x: 390 + 300 * Math.min(1, Math.max(0, p)), y: 980, xuong: p > 0 && p < 1.2 }; }, ve(g, s, A, api, q) { if (q.d < 30) for (let i = 0; i < 3; i++) api.chu(g, '▶', 420 + i * 110 + 20 * S(s.t * 6 - i), 1100, 80, '#ffe08a', '#14100f', 12, '700 {}px sans-serif'); },
    },
  },
  buoc: [
    { tro: 'dam', viec: 'xep', dung: 1, goi: 'Nó phồng lên kìa! Đập liên tục cho nó xẹp!', nhan: 'GÕ LIÊN TỤC lên cục bột' }, { tro: 'lo', viec: 'nuong', dung: 1, can: 'xep', goi: 'Giữ cho lửa lớn, tới vạch vàng thì buông.', nhan: 'GIỮ để lửa lớn, tới vùng vàng thì BUÔNG' }, { tro: 'nhet', viec: 'nhet', dung: 1, can: 'nuong', goi: 'Đợi nó há miệng rồi nhét chả vô!', nhan: 'Chờ nó HÁ MIỆNG rồi CHẠM để nhét chả' },
    { tro: 'lo', viec: 'nuong2', dung: 1, can: 'nhet', goi: 'Lửa lần này mạnh hơn, canh kỹ nha!', nhan: 'GIỮ để lửa lớn, tới vùng vàng thì BUÔNG' }, { tro: 'chot', viec: 'chot', dung: 1, can: 'nuong2', goi: 'Nó đang tông cửa! Gài chốt ngang qua!', nhan: 'VUỐT NGANG để gài chốt' }, ...BAY.map((viec) => ({ tro: 'lo', viec })),
  ], bayQuay: 1,
  ranh: [['babu', 'Bánh mì mà cũng làm nư nữa.'], ['babu', 'Ba chục năm làm bánh, chưa thấy ổ nào khó chiều vầy.'], ['babu', 'Lò nóng muốn chảy ria mép luôn.']],
  viec: {
    mo: { dai: 6.2, moc: [[0, { toi: [1, .01], cam: [530, 900, 1.6, .01] }], [.2, { toi: [0, .8], cam: [360, 1300, 1.45, 1.6], sfx: 's_lua' }], [.8, { noi: ['babu', 'Ba giờ sáng, có tui với cục bột là còn thức.'] }], [3.8, { cho: 1, noi: ['bot', 'Dạ.'], cam: [560, 1480, 2, .4] }], [4.5, { cho: 1, v: { babu: { s: 'b3' } }, sfx: 's_lanh', cam: [300, 1200, 1.5, .4] }], [5.4, { cam: VE }]] },
    xep: { dai: 3.4, moc: [[0, { v: { bot: { s: 'c2', k: .8, y: 1620, trong: .1 }, babu: { s: 'b0' } }, sfx: 's_vo', rung: .8 }], [.3, { noi: ['bot', 'Ui da! Nhồi nhẹ tay chú ơi!'] }], [2.4, { cho: 1, v: { bot: { x: 530, y: 960, k: .2, mo: 0, z: 2, trong: .6 } }, sfx: 's_vut', nguy: -10 }]] },
    nuong: { dai: 4, moc: [[0, { im: 1, sfx: 's_tin', noi: ['babu', 'Nóng mới chín, ráng đi con!'] }], [1.8, { cho: 1, v: (s) => { s.lua = 0; Object.assign(s.vai.banh, { x: 530, y: 960, k: .2, mo: 0 }); return { banh: { x: CHO[0], y: 1640, k: .72, mo: 1, s: 'c3', trong: .6 }, babu: { s: 'b3' } }; }, sfx: 's_vut' }], [2.6, { sfx: 's_ram', v: { banh: { s: 'c4' } }, rung: .6 }], [3.6, { nguy: -10 }]] },
    nhet: { dai: 3.4, moc: [[0, { v: { banh: { s: 'c5', k: .95, nhip: '', trong: .5 }, babu: { s: 'b0' } }, sfx: 's_nhai' }], [.3, { noi: ['babu', 'Ăn đi rồi nín!'] }], [2.2, { cho: 1, v: { banh: { x: 530, y: 960, k: .2, mo: 0, trong: .6 } }, sfx: 's_vut', nguy: -10 }]] },
    nuong2: { dai: 3, moc: [[0, { im: 1, v: (s) => { s.lua = .5; return { babu: { s: 'b3' } }; }, noi: ['babu', 'Hết pa tê rồi! Nó lớn dữ vậy trời!'], rung: .6 }], [2.4, { cho: 1, v: (s) => { s.lua = .2; return {}; }, nguy: -8 }]] },
    chot: { dai: 6, moc: [[0, { co: 'cai', sfx: 's_khoa_xe', v: { babu: { s: 'b0' } } }], [.3, { noi: ['babu', 'Nghỉ bán! Mai bán xôi!'] }], ...hu(2.2, 'hu', { co: ['-dong', '-cai'], v: (s) => { s.lua = 0; return { babu: { s: 'b3' } }; } }, { im: 1.2, dai: 1.05, k1: 1.25 }), [5, { cam: VE }]] },
    khet: { dai: 3.4, moc: [[0, { im: 1, co: 'khoi', v: (s) => { s.lua = 1; return { babu: { s: 'b3' } }; }, ...mat({ sfx: ['s_lua', 's_chom'] }) }], [.6, { noi: ['babu', 'Khét rồi! Khói mù trời luôn!'] }], [3, { cho: 1, co: '-khoi', v: (s) => { s.lua = 0; return {}; } }]] },
    tap: { dai: 3.4, moc: [[0, { im: 1, v: { bot: { mo: 0, trong: .01 }, banh: { s: 'c4', x: 330, y: 1400, k: 1, mo: 1, nhip: 'run', trong: .15 }, babu: { s: 'b3' } }, ...mat() }], [.8, { noi: ['babu', 'Á! Nó táp cái nón của tui!'] }], [3, { cho: 1, v: { banh: { mo: 0, nhip: '', trong: .3 } } }]] },
    thang: { dai: 12, moc: [[0, { toi: [1, .4], co: 'im' }], [1, { sfx: 's_chim' }], [1.2, { ...xem(0, 'ket', [810, 640, 2.2], [540, 900, 1.02], 4.4)[1], sfx: 's_chuong_xe' }], [2.2, { noi: ['khach6', 'Bữa nay chú Ba trắng dữ ha!', [800, 520]] }], [4.8, { cho: 1, noi: ['bot', 'Dạ, mới ra lò.', [420, 280]] }], [7.2, { cho: 1 }], ...het(8.2, 'Mới ra lò')] },
    thua: { dai: 11, moc: [[0, { co: 'im', sfx: 's_ngung', toi: [1, .4] }], [1, { v: (s) => { s.lua = .1; return { babu: { mo: 0, trong: .01 }, bot: { mo: 0, trong: .01 }, banh: { s: 'c5', x: 540, y: 1700, k: 1.3, mo: 1, nhip: '', trong: .01 } }; }, toi: [0, 1.2] }], [2.6, { noi: ['banh', 'Dạ, bữa nay bán bánh mì kẹp chả Ba Bự.'] }], [6, { cho: 1, hu: ['hu', 1, 1, 1.3], sfx: 's_hu', rung: 2, toi: [1, .01] }], ...het(7.4, 'Kẹp chả Ba Bự')] },
  },
  lop: [
    [1.2, (g, s, A) => { // lửa lớn nhỏ theo tay
      const p = s.lua || 0, r = 190 + 520 * p + 14 * S(s.t * 13), q = g.createRadialGradient(LO[0], LO[1] + 30, 10, LO[0], LO[1], r); q.addColorStop(0, `rgba(255,${190 - 60 * p | 0},70,${.35 + .5 * p})`); q.addColorStop(1, 'rgba(255,80,20,0)'); g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = q; g.fillRect(0, 200, 1080, 1300); g.restore(); if (p > .05) { const im = A.nen, k = im.width / 1080; g.save(); g.beginPath(); g.moveTo(388, 962); g.lineTo(388, 850); g.arc(531, 850, 143, Math.PI, 0); g.lineTo(674, 962); g.clip(); g.globalCompositeOperation = 'lighten'; for (let i = 0; i < 3; i++) { const h = 190 * (1 + p * (1 + .25 * S(s.t * (9 + i * 3) + i))), x = 388 + (i - 1) * 46 + 8 * S(s.t * 7 + i); g.drawImage(im, 388 * k, 780 * k, 286 * k, 182 * k, x, 962 - h, 286, h); } g.restore(); } }],
    [2.4, (g, s, A) => { if (!s.co.dong) return; const d = lac(s, 'cua6', 16); anh(g, A.c8, 532 + d, 838, 372, d * .002); const p = s.co.cai ? 1 : s.chot || 0; anh(g, A.c7, 392 + 140 * p + d, 980, 330); }],
    [4, (g, s, A) => { const im = A.nen, k = im.width / 1080; g.drawImage(im, 0, BAN * k, im.width, im.height - BAN * k, 0, BAN, 1080, 1920 - BAN); }],
    [60, (g, s) => { if (!s.co.khoi) return; for (let i = 0; i < 9; i++) { const x = (i * 171 + s.t * 60) % 1200 - 60, y = 500 + i * 137 % 900, r = 330, q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, 'rgba(40,34,32,.6)'); q.addColorStop(1, 'rgba(40,34,32,0)'); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); } }],
  ],
});
