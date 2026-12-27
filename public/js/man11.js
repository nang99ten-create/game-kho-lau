// Màn 11: Cắt hoài không ngắn. Vuốt ngang để chém đứt từng lọn tóc trước khi nó chạm sàn, chừa lọn cột nơ đỏ. Sau đó vuốt theo mũi tên để thoát, rồi vén ba lớp tóc.
import { taoMan } from './may.js'; import { VE, hu, mat, het, xem, noiT, anh, muiTen, chay, dang, D1, D2, no } from './do-nghe.js';
const S = Math.sin, GOC = 905, SAN = 1590, COT = [350, 455, 560, 665, 770], BAY = ['quat', 'dungno', 'quat'];
const LUOT = [{ thu: [1, 3, 0, 4], v: 285, cach: .65 }, { thu: [2, 4, 1, 3, 0, 2], v: 300, cach: .6 }, { thu: [1, 2, 3, 0, 4], v: 280, cach: .55, no: 1 }], HUONG = ['len', 'phai', 'trai', 'len'], VEC = { len: [0, -1], phai: [1, 0], trai: [-1, 0] };
const xongNoi = (s) => s.t >= s.noiXong;
export const m11 = taoMan({
  so: 11, dem: 61, kd: 1.15, ten: 'Cắt hoài không ngắn', thanh: 'Tóc phủ kín tiệm', chinh: 'teo', hoi: 'Tóc bạn rụng trong nhà tắm sáng nay, coi lại coi còn nằm yên không.', tde: ['Tới lượt con', 'Đổi thợ'], ket: [['ket', 'Tới lượt con'], ['hu', 'Đổi thợ']],
  hinh: ['nen', 'nen2', 'can', 'hu', 'ket', 'c0', 'c1', 'c2', 'c3', 'c4', 'c5', ...D1, ...D2, 'e0', 'e1', 'e2', 'e3', 'e4', 'e5', 'e6'], mau: { khach11: ['#1c1a20', '#e9e2ee', '#5b5468'], toc: ['#26222a', '#f4eefa', '#6b6478'] }, tiengNen: { nen_u: .25 }, den: () => null,
  vai: { khach: { s: 'e1', x: 1240, y: 1520, k: .86, z: 3, bong: 1, dau: .98 }, teo: { s: 'c0', x: 230, y: 1720, k: .78, z: 7, bong: 1, dau: .97 } },
  noi: {}, mon: {}, cauThem: [['khach11', 'Anh cắt hoài mà em đâu thấy ngắn.'], ['teo', 'Nơ này của ai vậy chị?'], ['teo', 'Buông ra! Anh lấy nửa giá thôi!']],
  tro: {
    chem: { // chém tóc
      moi(s) { const i = ['x_lon1', 'x_lon2'].filter((k) => s.co[k]).length; s.toc = []; s.rot = []; dang(s, 'teo', 'c2', { x: 180, y: 1740 }); dang(s, 'khach', i === 1 ? 'e0' : 'e0'); return { i, n: 0, cho: .3 }; },
      buoc(s, q, dt, tay) {
        const L = LUOT[q.i]; if (!q.xin && q.t > .3 && q.i) { q.xin = 1; noiT(s, q.i === 1 ? ['khach11', 'Anh cắt hoài mà em đâu thấy ngắn.'] : ['teo', 'Nơ này của ai vậy chị?']); }
        if ((q.cho -= dt) <= 0 && q.n < L.thu.length) { q.cho = L.cach; const c = L.thu[q.n++]; s.toc.push({ x: COT[c], l: 0, v: L.v, no: L.no && c === 2, id: q.n }); s.ra.push({ sfx: 's_vai' }); }
        for (const o of s.toc) o.l = Math.min(o.no ? 440 : 999, o.l + o.v * dt);
        if (tay.xuong) { if (q.px !== undefined && !tay.nhan) for (const o of [...s.toc]) { const y = GOC + o.l; if (o.l > 60 && (q.px - o.x) * (tay.x - o.x) <= 0 && Math.abs(tay.x - q.px) > 2 && tay.y > GOC - 30 && tay.y < y + 50) { if (o.no) return 'dungno'; s.toc.splice(s.toc.indexOf(o), 1); s.rot.push({ x: o.x, y: tay.y, l: y - tay.y, t: s.t, h: tay.x > q.px ? 1 : -1 }); s.fx.chem = s.t; s.chemO = [o.x, tay.y]; s.ra.push({ sfx: 's_cat' }, { sfx: 's_vut' }); chay(s, 'teo', D1, 14, 0); } } q.px = tay.x; } else q.px = undefined;
        if (s.vai.teo.dong && s.t - s.fx.chem > .5) dang(s, 'teo', 'c2'); if (s.toc.some((o) => GOC + o.l > SAN)) return BAY[0]; return q.n >= L.thu.length && s.toc.every((o) => o.no) && xongNoi(s) && s.t - s.fx.chem > .35 ? true : null;
      },
      tu(s, q, sai) { if (sai) return null; if (!q.m || s.t > q.m.t0 + .62) { const o = s.toc.filter((a) => !a.no && a.l > 170).sort((a, b) => b.l - a.l)[0]; q.m = o ? { x: o.x, y: GOC + Math.max(120, o.l * .6), t0: s.t, h: (q.h = -(q.h || 1)) } : null; } if (!q.m) return null; const p = (s.t - q.m.t0 - .06) / .26; return { x: q.m.x + q.m.h * 57 * (2 * Math.min(1, Math.max(0, p)) - 1), y: q.m.y, xuong: p > 0 && p < 1.15 }; },
      ve(g, s, A, api, q) { g.save(); g.setLineDash([26, 20]); g.lineDashOffset = -s.t * 40; g.strokeStyle = '#ff6a45'; g.shadowColor = '#ff3a10'; g.shadowBlur = 18; g.lineWidth = 9; g.beginPath(); g.moveTo(250, SAN + 16); g.lineTo(880, SAN + 16); g.stroke(); g.restore(); if (q.t < 2 && !q.i) { muiTen(g, api, 700 + 40 * S(s.t * 6), 760, 'phai', 90); } },
    },
    thoat: { // vuốt theo mũi tên
      moi(s) { dang(s, 'teo', 'c4', { x: 540, y: 1560, k: .95, lat: 1 }); s.keo11 = .15; return { n: 0, k: .15 }; },
      buoc(s, q, dt, tay) {
        if (!q.xin && q.t > .2) { q.xin = 1; noiT(s, ['teo', 'Buông ra! Anh lấy nửa giá thôi!']); } q.k += dt * .1; if ((q.am = (q.am || 0) - dt) <= 0) { q.am = .55; s.ra.push({ sfx: 's_lan' }); }
        if (tay.xuong && !q.da) { const [a, b] = VEC[HUONG[q.n % 4]], d = (tay.x - tay.x0) * a + (tay.y - tay.y0) * b; if (d > 130) { q.da = 1; q.n++; q.k = Math.max(0, q.k - .16); s.fx.chem = s.t; s.chemO = [540, 1380]; s.rung = .5; s.ra.push({ sfx: 's_cat' }, { sfx: 's_vut' }); } } if (!tay.xuong) q.da = 0;
        s.keo11 = q.k; const v = s.vai.teo; v.y = 1640 - q.k * 420; v.k = .98 - q.k * .3; v.x = 540 + 14 * S(s.t * 9); return q.k > 1 ? 'quat' : q.n >= 4 && xongNoi(s) ? true : null;
      },
      tu(s, q, sai) { if (sai) return null; const p = (q.t % .72 - .28) / .26, [a, b] = VEC[HUONG[q.ntu ?? 0]]; if (p < 0) q.ntu = q.n % 4; const e = Math.min(1, Math.max(0, p)) * 260 - 60; return { x: 540 + a * e, y: 1150 + b * e, xuong: p > 0 && p < 1.3 && q.n < 4 }; },
      ve(g, s, A, api, q) { const h = HUONG[q.n % 4], p = 16 * S(s.t * 9), [a, b] = VEC[h]; muiTen(g, api, 540 + a * p, 540 + b * p, h, 190); },
    },
    ven: { // vén tóc
      moi(s) { s.ven = { n: 0, p: 0 }; return {}; }, buoc(s, q, dt, tay) { const v = s.ven; if (v.mo) { v.p = Math.min(1, v.p + dt * 3.2); if (v.p >= 1) { v.n++; v.p = 0; v.mo = 0; if (v.n >= 3) return true; } } else if (tay.xuong && Math.abs(tay.x - tay.x0) > 140 && !q.da) { q.da = 1; v.mo = 1; s.ra.push({ sfx: 's_vai' }); } if (!tay.xuong) q.da = 0; return q.t > 14 ? 'quat' : null; },
      tu(s, q, sai) { if (sai) return null; const p = (q.t % .95 - .4) / .3; return { x: 540 + 320 * Math.min(1, Math.max(0, p)), y: 1000, xuong: p > 0 && p < 1.3 }; }, ve(g, s, A, api) { if (!s.ven.mo) { muiTen(g, api, 330 - 20 * S(s.t * 7), 1000, 'trai', 130); muiTen(g, api, 750 + 20 * S(s.t * 7), 1000, 'phai', 130); } },
    },
  },
  buoc: [
    { tro: 'chem', viec: 'lon1', dung: 1, goi: 'Vuốt ngang qua lọn tóc để chém đứt nó!', nhan: 'VUỐT NGANG để chém tóc trước khi nó chạm sàn' }, { tro: 'chem', viec: 'lon2', dung: 1, can: 'lon1', goi: 'Nó mọc nhanh hơn rồi! Chém lẹ!', nhan: 'VUỐT NGANG để chém, lần này nhanh hơn' }, { tro: 'chem', viec: 'lon3', dung: 1, can: 'lon2', goi: 'Chừa cái lọn cột nơ đỏ ra nha!', nhan: 'Chém hết, CHỪA LỌN CỘT NƠ ĐỎ' },
    { tro: 'thoat', viec: 'dut', dung: 1, can: 'lon3', goi: 'Vuốt theo mũi tên để cắt cho đứt!', nhan: 'VUỐT THEO MŨI TÊN' }, { tro: 'ven', viec: 'mat', dung: 1, can: 'dut', goi: 'Vén tóc ra coi mặt mũi sao nào.', nhan: 'VUỐT SANG BÊN để vén tóc' }, ...BAY.map((viec) => ({ tro: 'chem', viec })),
  ], bayQuay: 0,
  ranh: [['teo', 'Kéo này mới mài hồi sáng mà lụt luôn rồi.'], ['teo', 'Tóc này đem bán chắc mua được cái tiệm mới.'], ['teo', 'Chỉ ngồi im re, hổng thấy thở luôn.']],
  viec: {
    mo: { dai: 7.2, moc: [[0, { toi: [1, .01], cam: [330, 1300, 1.6, .01] }], [.2, { toi: [0, .8], v: { teo: { s: 'c0' } }, sfx: 's_tho' }], [.8, { sfx: 's_chuong_xe', cam: [600, 1200, 1.25, 1], v: { khach: { x: 790, trong: 2 }, teo: { s: 'c5' } } }], [1.8, { noi: ['teo', 'Đóng cửa rồi chị... thôi, vô luôn đi!'], v: { teo: { s: 'c1' } } }], [4, { cho: 1, v: { khach: { s: 'e0', x: 560, y: 1300, k: .86, trong: .01 } }, sfx: 's_ren', cam: [560, 900, 1.5, .6] }], [4.6, { noi: ['khach11', 'Cắt ngắn giùm em.', [540, 560]] }], [6.4, { cho: 1, cam: VE, v: { teo: { s: 'c2' } } }]] },
    lon1: { dai: 2.6, moc: [[0, { v: { teo: { s: 'c2' } } }], [.1, { noi: ['teo', 'Tóc gì cứng như dây dừa!'], v: { teo: { s: 'c3' } } }], [2.2, { cho: 1, nguy: -10 }]] },
    lon2: { dai: 1.6, moc: [[0, { v: { khach: { s: 'e0' }, teo: { s: 'c5' } }, sfx: 's_lanh', cam: [560, 820, 1.4, .5] }], [1.2, { nguy: -10, cam: [540, 960, 1, .5] }]] },
    lon3: { dai: 6.2, moc: [[0, { im: 1, cam: [560, 760, 1.7, .5], v: { teo: { s: 'c5' } } }], [.3, { noi: ['khach11', 'Của anh thợ hớt trước.', [540, 480]], sfx: 's_lanh' }], [2.6, { cho: 1, canh: ['can', [420, 700, 1.25], [420, 1250, 1.45], 1.8], sfx: ['s_vut', 's_ket_nho'], rung: .8, v: (s) => { s.toc = []; return {}; } }], [4.3, { canh: null, nen: 'nen2', rung: 1.4, cam: VE, v: { khach: { mo: 0, trong: .01 }, teo: { x: 540, y: 1560, k: .95, dong: [D2, 9, 0], trong: .1 } }, sfx: ['s_truot', 's_gao'] }], [5.6, { nguy: -6 }]] },
    dut: { dai: 2.2, moc: [[0, { sfx: 's_tach', fx: 'dut', v: (s) => { s.keo11 = 0; return { teo: { s: 'c3', x: 540, y: 1640, k: .9, trong: .2 } }; } }], [1, { toi: [1, .25] }], [1.4, { nen: null, v: { khach: { mo: 1, s: 'e0', x: 560, y: 1300, k: .86, trong: .01 }, teo: { s: 'c2', x: 200, y: 1740, k: .78, trong: .01 } }, cam: [560, 760, 2.1, .01] }], [1.6, { toi: [0, .4], nguy: -8, noi: ['teo', 'Cho hỏi... mặt chị ở phía nào?', [540, 1500]] }], [2.1, { cho: 1 }]] },
    mat: { dai: 4.4, moc: [...hu(0, 'hu', { v: { teo: { s: 'c3' } } }, { im: .9, dai: 1.05, k1: 1.2 }), [2.2, { v: (s) => { s.ven = null; return {}; }, cam: VE }]] },
    quat: { dai: 3.4, moc: [[0, { v: (s) => { s.toc = []; s.nen === 'nen2' || 0; return { teo: { dong: [D2, 7, 0] } }; }, ...mat({ sfx: ['s_vut', 's_gao'] }), fx: 'roi' }], [.8, { noi: ['teo', 'Ui da! Tóc gì quất như roi!'] }], [3, { cho: 1, v: { teo: { s: 'c2' } } }]] },
    dungno: { dai: 3.8, moc: [[0, { im: 1, v: (s) => { s.toc = []; return { khach: { s: 'e2', k: 1.05, trong: .15 }, teo: { s: 'c3' } }; }, ...mat() }], [.8, { noi: ['khach11', 'Đừng đụng cái nơ của ảnh.', [540, 480]] }], [3.2, { cho: 1, v: { khach: { s: 'e0', k: .86, trong: .4 } } }]] },
    thang: { dai: 11.6, moc: [[0, { co: 'im', toi: [1, .4] }], [.8, { sfx: 's_mo_cs' }], [1, { ...xem(0, 'ket', [820, 760, 1.9], [420, 900, 1.35], 3.4)[1], sfx: 's_guoc' }], [2.6, { noi: ['toc', 'Tới lượt con chưa chú?', [330, 1230]] }], [4.6, { cho: 1, canh: ['ket', [420, 900, 1.35], [560, 900, 1.02], 1.6], noi: ['teo', 'Thôi... mai chú đổi nghề.', [820, 620]] }], [7.4, { cho: 1 }], ...het(8, 'Tới lượt con')] },
    thua: { dai: 10.6, moc: [[0, { co: 'im', sfx: 's_ngung', toi: [1, .4] }], [1, { nen: null, v: (s) => { s.toc = []; s.ven = null; return { khach: { s: 'e2', x: 560, y: 1340, k: 1.15, mo: 1, trong: .01 }, teo: { s: 'c4', x: 560, y: 1800, k: .9, trong: .01 } }; }, cam: [540, 1050, 1.15, .01], toi: [0, 1] }], [2.4, { noi: ['khach11', 'Ngồi yên, để em hớt cho anh.', [540, 480]] }], [5, { cho: 1, hu: ['hu', 1, 1, 1.25], sfx: 's_hu', rung: 2, toi: [1, .01] }], ...het(6.6, 'Đổi thợ')] },
  },
  lop: [
    [3.5, (g, s, A) => { // tóc đang bò xuống và khúc tóc đã đứt
      const im = (o) => A[o.no ? 'e4' : 'e3'], g0 = g; for (const o of s.toc || []) { const m = im(o), w = o.no ? 170 : 160, h = w * m.height / m.width * (o.no ? .8 : 1.6), y = GOC + o.l; const c = (o.c ||= Object.assign(document.createElement('canvas'), { width: 320, height: 1100 })), G = g0; g = c.getContext('2d'); g.clearRect(0, 0, 320, 1100); g.save(); g.translate(160 + 9 * S(s.t * 5 + o.id), o.l + 60 - h); g.shadowColor = o.no ? '#ff9aa0' : '#e6dcff'; g.shadowBlur = 26; g.drawImage(m, -w / 2, 0, w, h); g.shadowBlur = 10; g.drawImage(m, -w / 2, 0, w, h); g.restore(); const mo = g.createLinearGradient(0, 50, 0, 170); mo.addColorStop(0, 'rgba(0,0,0,0)'); mo.addColorStop(.45, '#000'); g.globalCompositeOperation = 'destination-in'; g.fillStyle = mo; g.fillRect(0, 0, 320, 1100); g.globalCompositeOperation = 'source-over'; g = G; g.drawImage(c, o.x - 160, GOC - 60); if (!o.no && s.tro) { const r = 30 + 6 * S(s.t * 9 + o.id), gan = y > SAN - 260; g.save(); g.lineWidth = 9; g.strokeStyle = gan ? '#ff5a3c' : '#ffe08a'; g.beginPath(); g.arc(o.x, y - 8, r, 0, 7); g.stroke(); g.restore(); } }
      s.rot = (s.rot || []).filter((r) => s.t - r.t < .9); for (const r of s.rot) { const q = s.t - r.t; g.save(); g.globalAlpha = 1 - Math.max(0, q - .5) / .4; anh(g, A.e5, r.x + r.h * q * 170, r.y + 60 + q * q * 900 - q * 160, 170, r.h * q * 5); g.restore(); } }],
    [6.5, (g, s) => { // dòng tóc níu chân Tèo ở nền hai
      if (s.nen !== 'nen2' || !(s.keo11 > 0) && s.viec?.k !== 'lon3') return; const v = s.vai.teo; g.save(); g.lineCap = 'round'; for (const [w, m] of [[58, '#0b090d'], [30, '#1d1922'], [8, '#4b4356']]) { g.strokeStyle = m; g.lineWidth = w; g.beginPath(); g.moveTo(560, 1040); g.bezierCurveTo(380 + 60 * S(s.t * 3), 1130, 760 + 60 * S(s.t * 4), v.y - 180, v.x - 40, v.y - 26); g.stroke(); } g.restore(); }, 1],
    [20, (g, s) => { const o = s.chemO; if (o) no(g, s.t - (s.fx.chem ?? -9), o[0], o[1]); }, 1],
    [30, (g, s, A) => { const v = s.ven; if (!v || s.ket) return; const w = 700, ve = (d, i) => { for (const l of [1, -1]) { g.save(); g.translate(540, 0); g.scale(l, 1); g.translate(-d + 6 * S(s.t * 2 + i + l), 0); g.drawImage(A.e6, -w + 26, 330, w, 1100); g.restore(); } }; g.save(); for (let i = 2; i >= v.n; i--) { ve(i === v.n ? v.p * 640 : 0, i); if (i > v.n) { g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(0, 0, 1080, 1920); } } g.restore(); }],
  ],
});
