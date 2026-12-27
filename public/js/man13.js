// Màn 13: Mướp đi đâu giờ này? Vẽ đường bằng ngón tay cho mèo chạy theo, né mắt chó bóng, giữ lấy đà để nhảy, rồi cào cửa sổ.
import { taoMan } from './may.js'; import { VE, hu, mat, het, xem, noiT, anh, chay, dang, D1, D2, no, thanhNgang, thuoc, mat2 } from './do-nghe.js';
const S = Math.sin, PI = Math.PI, kep = (v, a, b) => Math.min(b, Math.max(a, v)), BAY = ['xu', 'xu2', 'xu'];
// mỗi chặng: chỗ mèo đứng, đích, các vòng nguy hiểm [x, y, r], đường mẫu
const CHANG = [
  { k: (y) => .5 + (y - 1000) * .00034, tu: [190, 1730], den: [700, 1010], ne: [[430, 1580, 110, 'e5'], [800, 1480, 120, 'e5'], [430, 1200, 0]], mau: [[190, 1730], [560, 1730], [620, 1420], [560, 1240], [700, 1010]] },
  { k: (y) => .5 + (y - 1000) * .00034, tu: [170, 1740], den: [880, 1010], ne: [], cho: [540, 1400], mau: [[170, 1740], [540, 1765], [900, 1700], [950, 1350], [880, 1010]] },
  { k: (y) => .2 + (y - 600) * .00036, tu: [540, 1750], den: [745, 560], ne: [[800, 1430, 120, 'e3'], [360, 1330, 100, 'e3'], [770, 960, 85, 'e3']], ca: [300, 1560], mau: [[540, 1750], [310, 1560], [560, 1400], [560, 1130], [590, 900], [600, 700], [745, 560]] },
];
const PHA = 2.5, quay = (t) => (Math.floor(t / PHA) % 2 ? 1 : -1); // chó quay trái (-1) rồi phải (1)
const doc = (m, d) => { for (let i = 1; i < m.length; i++) { const l = Math.hypot(m[i][0] - m[i - 1][0], m[i][1] - m[i - 1][1]); if (d <= l) return [m[i - 1][0] + (m[i][0] - m[i - 1][0]) * d / l, m[i - 1][1] + (m[i][1] - m[i - 1][1]) * d / l]; d -= l; } return m.at(-1); };
export const m13 = taoMan({
  so: 13, dem: 63, kd: 1.03, ten: 'Mướp đi đâu giờ này?', thanh: 'Sắp tới nửa đêm', chinh: 'muop', hoi: 'Mèo nhà bạn có hay nhìn chằm chằm góc phòng không?', tde: ['Ca trực đêm', 'Trễ giờ canh'], ket: [['ket', 'Ca trực đêm'], ['hu', 'Trễ giờ canh']],
  hinh: ['nen', 'nen2', 'can', 'hu', 'ket', 'c0', 'c1', 'c2', 'c3', 'c4', 'c5', ...D1, ...D2, 'e0', 'e1', 'e2', 'e3', 'e4', 'e5', 'e6', 'e7', 'e8'], mau: { muop: ['#fff1cf', '#4a2c10', '#a86a2a'], chobong: ['#17151d', '#ffd23a', '#5a4a10'] }, tiengNen: { nen_gio: .3 }, den: () => null,
  vai: { cho: { s: 'e0', x: 540, y: 1400, k: .62, z: 4, mo: 0, dau: .98 }, muop: { s: 'c0', x: 560, y: 1090, k: .55, z: 7, bong: 1, dau: 1 } },
  noi: {}, mon: {}, cauThem: [['muop', 'Rớt con cá, tội gì hông lượm!'], ['muop', 'Một, hai... mập quá, thêm miếng đà!']],
  tro: {
    ve: { // vẽ đường
      moi(s, b) { const i = b.i, C = CHANG[i]; dang(s, 'muop', 'c1', { x: C.tu[0], y: C.tu[1], k: C.k(C.tu[1]), lat: 1, xoay: 0, tw: {}, mo: 1 }); s.ve13 = { i, d: [], ca: 0 }; if (C.cho) Object.assign(s.vai.cho, { mo: 1, x: C.cho[0], y: C.cho[1], k: .62, tw: {} }); return { i, chay: 0 }; },
      buoc(s, q, dt, tay) {
        const C = CHANG[q.i], v = s.vai.muop, D = s.ve13, cuoi = D.d.at(-1) || [v.x, v.y];
        if (tay.nhan) q.ve = Math.hypot(tay.x - v.x, tay.y - v.y + 60) < 230 || Math.hypot(tay.x - cuoi[0], tay.y - cuoi[1]) < 160; if (!tay.xuong) q.ve = 0;
        if (q.ve) { const l = Math.hypot(tay.x - cuoi[0], tay.y - cuoi[1]); if (l > 26) { const n = Math.ceil(l / 40); for (let j = 1; j <= n; j++) D.d.push([cuoi[0] + (tay.x - cuoi[0]) * j / n, cuoi[1] + (tay.y - cuoi[1]) * j / n]); } }
        let con = 760 * (.55 + v.k) * dt * (q.i === 2 ? 1.05 : 1); while (con > 0 && D.d.length) { const [a, b] = D.d[0], l = Math.hypot(a - v.x, b - v.y); if (Math.abs(a - v.x) > 4) v.lat = a > v.x ? 1 : -1; if (l <= con) { v.x = a; v.y = b; D.d.shift(); con -= l; } else { v.x += (a - v.x) * con / l; v.y += (b - v.y) * con / l; con = 0; } q.chay = s.t; }
        v.k = C.k(v.y); if (s.t - q.chay < .12) { chay(s, 'muop', D1, 13); if ((q.am = (q.am || 0) - dt) <= 0) { q.am = .3; s.ra.push({ sfx: 's_nho' }); } } else if (v.dong) dang(s, 'muop', 'c2');
        for (const [x, y, r] of C.ne) if (r && Math.hypot(v.x - x, v.y - y) < r) { D.d = []; return BAY[s.sai % 3]; }
        if (C.cho) { const h = quay(q.t); if (h !== q.h) { q.h = h; s.ra.push({ sfx: 's_uc' }); } s.vai.cho.s = h < 0 ? 'e0' : 'e1'; const p = q.t % PHA; if (p > .25 && (v.x - 540) * h > 40 && v.y < 1680 && v.y > 1040) { D.d = []; return BAY[s.sai % 3]; } }
        if (C.ca && !D.ca && Math.hypot(v.x - C.ca[0], v.y - C.ca[1]) < 110) { D.ca = 1; s.nguy = Math.max(0, s.nguy - 12); s.fx.ca = s.t; s.ra.push({ sfx: 's_nhai' }); noiT(s, ['muop', 'Rớt con cá, tội gì hông lượm!']); }
        return Math.hypot(v.x - C.den[0], v.y - C.den[1]) < 80 && s.t >= s.noiXong ? true : null;
      },
      tu(s, q, sai) { const C = CHANG[q.i]; if (sai) { const n = C.ne.find((a) => a[2]) || [380, 1500], p = kep((q.t - .5) / 1, 0, 1); return { x: C.tu[0] + (n[0] - C.tu[0]) * p, y: C.tu[1] + (n[1] - C.tu[1]) * p, xuong: q.t > .5 }; } if (q.bd === undefined) { if (q.t > .55 && (!C.cho || quay(q.t) > 0 && q.t % PHA > 2.05)) q.bd = s.t; return { x: C.tu[0], y: C.tu[1] - 40, xuong: 0 }; } const d = (s.t - q.bd) * 1150, m = C.mau, [x, y] = doc(m, d); return { x, y, xuong: 1 }; },
      ve(g, s, A, api, q) {},
    },
    da: { // giữ lấy đà
      moi(s) { s.ve13 = null; dang(s, 'muop', 'c2', { x: 250, y: 1660, k: .62, lat: 1, tw: {} }); s.vai.cho.mo = 0; s.vai.cho.tw = {}; return { p: 0 }; },
      buoc(s, q, dt, tay) { if (!q.xin && q.t > .3) { q.xin = 1; noiT(s, ['muop', 'Một, hai... mập quá, thêm miếng đà!']); } const v = s.vai.muop; if (tay.xuong) { q.p += dt * .42; q.g = 1; v.xoay = .05 * S(s.t * 30) * (q.p + .4); if ((q.am = (q.am || 0) - dt) <= 0) { q.am = .22; s.ra.push({ sfx: 's_tich' }); } if (q.p > 1.02) { v.xoay = 0; return 'hut'; } return null; } if (q.g) { v.xoay = 0; return q.p > .62 && q.p < .84 ? true : 'hut'; } return null; },
      tu(s, q, sai) { return { x: 250, y: 1560, xuong: q.t > .6 && q.p < (sai ? .3 : .72) }; },
      ve(g, s, A, api, q) { thuoc(g, api, 960, 700, 640, q.p, .62, .84); g.save(); g.setLineDash([8, 26]); g.lineCap = 'round'; g.lineWidth = 12; g.strokeStyle = 'rgba(255,224,138,.8)'; g.beginPath(); g.moveTo(330, 1540); g.quadraticCurveTo(560, 1130 - 260 * q.p, 330 + 560 * Math.min(1.25, q.p / .73), 1180 + (q.p < .55 ? 260 : 0)); g.stroke(); g.restore(); },
    },
    cao: { // cào cửa
      moi(s) { dang(s, 'muop', 'c4', { x: 300, y: 1790, k: 1.05, lat: 1, tw: {}, xoay: 0 }); s.cua13 = { p: 0, v: [] }; return { p: 0 }; },
      buoc(s, q, dt, tay) { if (tay.xuong) { if (q.y !== undefined) { const d = Math.abs(tay.y - q.y); q.p += d / 3300; if (d > 6) { s.cua13.r = s.t; const h = Math.sign(tay.y - q.y); if (h !== q.h) { q.h = h; s.ra.push({ sfx: 's_soi' }); s.cua13.v.push([tay.x, tay.y, S(s.cua13.v.length * 2.4) * .3]); s.vai.muop.td = s.t; } } } q.y = tay.y; } else q.y = undefined; const v = s.vai.muop; v.y = 1790 + (q.y ? 34 * S(s.t * 22) : 0); s.cua13.p = Math.min(1, q.p); return q.p >= 1 ? true : q.t > 13 ? 'xu' : null; },
      tu(s, q, sai) { return sai ? null : { x: 560 + 20 * S(q.t * 3), y: 960 + 250 * S(q.t * 13), xuong: q.t > .6 }; }, ve(g, s, A, api, q) { thanhNgang(g, api, 540, 330, 560, q.p); },
    },
  },
  buoc: [
    { tro: 've', i: 0, viec: 'mai', dung: 1, goi: 'Kéo ngón tay vẽ đường cho tui chạy, né mấy chậu kiểng nghen.', nhan: 'KÉO NGÓN TAY vẽ đường tới dấu chân, né chậu' }, { tro: 've', i: 1, viec: 'cho', dung: 1, can: 'mai', goi: 'Nó quay bên nào thì mình đi bên kia!', nhan: 'Vẽ đường vòng SAU LƯNG nó, đừng vô mắt sáng' }, { tro: 'da', viec: 'nhay', dung: 1, can: 'cho', goi: 'Giữ cho tui lấy đà, tới vạch vàng thì buông!', nhan: 'GIỮ TAY lấy đà, tới VẠCH VÀNG thì BUÔNG' },
    { tro: 've', i: 2, viec: 'hem', dung: 1, can: 'nhay', goi: 'Né mấy cái tay đen ra! Ghé lượm con cá luôn.', nhan: 'Vẽ đường né TAY BÓNG, nhớ lượm cá khô' }, { tro: 'cao', viec: 'cua', dung: 1, can: 'hem', goi: 'Cào cửa! Lên xuống cho lẹ!', nhan: 'VUỐT LÊN XUỐNG liên tục để cào cửa' }, ...BAY.map((viec, i) => ({ tro: 've', i: [0, 1, 2][i], viec })),
  ], bayQuay: 0,
  ranh: [['muop', 'Đứng đây chi, gió lạnh cái bụng.'], ['muop', 'Tui mà trễ là có chuyện đó nghen.'], ['muop', 'Đói bụng quá, mới ăn có bốn chén.']],
  viec: {
    mo: { dai: 5.4, moc: [[0, { toi: [1, .01], cam: [560, 960, 2, .01] }], [.2, { toi: [0, .8] }], [1, { sfx: 's_chuong_xe' }], [1.7, { sfx: 's_chuong_xe', v: { muop: { s: 'c1' } } }], [2, { noi: ['muop', 'Chết cha, gần nửa đêm rồi!'] }], [4, { cho: 1, cam: [540, 960, 1, .9], v: { muop: { x: 190, y: 1730, k: .75, lat: -1, dong: [D2, 6, 0], trong: .7 } }, sfx: 's_nhay_mui' }], [4.8, { v: { muop: { s: 'c1', lat: 1, trong: .01 } } }]] },
    mai: { dai: 3.2, moc: [[0, { v: (s) => { s.ve13 = null; return { muop: { s: 'c2' } }; }, sfx: 's_xinh', fx: 'dich' }], [.2, { noi: ['muop', 'Nhón nhón... êm như ru.'] }], [2.2, { cho: 1, nguy: -8, v: { cho: { mo: 1, trong: .8 } }, sfx: ['s_uc', 's_lanh'], cam: [540, 1150, 1.5, .5] }], [2.8, { noi: ['chobong', 'Tao nghe mùi cá khô.', [560, 560]] }], [3, { cho: 1, cam: VE }]] },
    cho: { dai: 2.7, moc: [[0, { v: (s) => { s.ve13 = null; return { muop: { s: 'c3', lat: -1 } }; }, sfx: 's_xinh', fx: 'dich' }], [.2, { noi: ['muop', 'Mới tắm hôm Tết mà!'] }], [2.2, { cho: 1, nguy: -8, v: { cho: { mo: 0, trong: .4 } } }]] },
    nhay: { dai: 4.5, moc: [[0, { sfx: ['s_vut', 's_nhay_mui'], v: { muop: { dong: [D2, 5.5, 0], x: 560, y: 1010, trong: .36 } } }], [.36, { v: { muop: { x: 890, y: 1160, k: .55, trong: .3 } } }], [.68, { sfx: 's_bang', rung: .5, nguy: -8 }], [1, { v: { muop: { s: 'c5' } } }], [1.4, { im: 1, canh: ['can', [800, 500, 1.6], [540, 1200, 1.25], 2.4], sfx: 's_lanh' }], [2.6, { sfx: 's_uc' }], [3.7, { canh: null, nen: 'nen2', cam: VE, toi: [1, .01], v: { muop: { s: 'c1', x: 540, y: 1750, k: .61, trong: .01 } } }], [3.8, { toi: [0, .5] }]] },
    hem: { dai: 2, moc: [[0, { v: (s) => { s.ve13 = null; return { muop: { s: 'c4' } }; }, sfx: 's_xinh', fx: 'dich' }], [.5, { cam: [740, 480, 2.6, .8] }], [1.2, { toi: [1, .15] }], [1.4, { v: (s) => { s.cua13 = { p: 0, v: [] }; return { muop: { s: 'c4', x: 300, y: 1790, k: 1.05, lat: 1, trong: .01 } }; }, cam: [540, 960, 1, .01] }], [1.5, { toi: [0, .3], noi: ['muop', 'Mở cửa! Trễ giờ của tui rồi!', [620, 1000]] }], [1.8, { cho: 1 }]] },
    cua: { dai: 4, moc: [[0, { sfx: 's_mo_cs', rung: 1, v: { muop: { s: 'c1', y: 1790 } } }], ...hu(.3, 'hu', {}, { im: 1, dai: 1.05, k1: 1.2 }), [2.6, { sfx: 's_vut' }]] },
    xu: { dai: 3, moc: [[0, { v: { muop: { s: 'c3', nhip: 'run' } }, ...mat({ sfx: ['s_uc', 's_chom'] }) }], [.6, { noi: ['muop', 'Méo! Hết hồn hết vía!'] }], [2.6, { cho: 1, v: { muop: { nhip: null, s: 'c1' } } }]] },
    xu2: { dai: 3.2, moc: [[0, { im: 1, v: { muop: { s: 'c3', nhip: 'run' }, cho: { mo: 1, s: 'e2', trong: .15 } }, ...mat({ sfx: ['s_uc', 's_chom'] }) }], [.6, { noi: ['chobong', 'Cục mỡ biết đi kìa.', [540, 560]] }], [2.8, { cho: 1, v: { muop: { nhip: null, s: 'c1' }, cho: { s: 'e0' } } }]] },
    hut: { dai: 3, moc: [[0, { v: { muop: { dong: [D2, 7, 0], x: 520, y: 1480, trong: .4 } }, sfx: 's_vut' }], [.4, { v: { muop: { s: 'c0' } }, ...mat({ sfx: 's_bang' }) }], [.9, { noi: ['muop', 'Méo! Hết hồn hết vía!'] }], [2.7, { cho: 1 }]] },
    thang: { dai: 11.8, moc: [[0, { co: 'im', toi: [1, .4] }], [1, { ...xem(0, 'ket', [420, 900, 1.7], [560, 1000, 1.3], 3.2)[1] }], [2, { noi: ['cochu', 'Mướp đi chơi về hả...', [360, 1000]] }], [4, { cho: 1, canh: ['ket', [560, 1000, 1.3], [760, 520, 2.1], 3.4], sfx: 's_lanh', noi: ['muop', 'Đi làm chớ chơi gì. Đêm nào cũng phải canh.', [500, 1240]] }], [7.4, { cho: 1, im: 1 }], [8, {}], ...het(8.4, 'Ca trực đêm')] },
    thua: { dai: 10.4, moc: [[0, { co: 'im', sfx: 's_ngung', toi: [1, .4] }], [1, { nen: null, v: (s) => { s.ve13 = s.cua13 = null; return { cho: { mo: 1, s: 'e2', x: 540, y: 1560, k: 1.25, trong: .01 }, muop: { s: 'c3', x: 560, y: 1790, k: .6, nhip: 'run', trong: .01 } }; }, cam: [540, 1050, 1.1, .01], toi: [0, 1] }], [2.2, { noi: ['chobong', 'Trễ rồi, đêm nay hết ai canh.', [540, 480]] }], [5, { cho: 1, hu: ['hu', 1, 1, 1.25], sfx: 's_hu', rung: 2, toi: [1, .01] }], ...het(6.6, 'Trễ giờ canh')] },
  },
  lop: [
    [3, (g, s, A) => { // chậu kiểng, tay bóng, vùng mắt chó, dấu chân và con đường đã vẽ
      const D = s.ve13; if (!D) return; const C = CHANG[D.i], t = s.t; if (C.cho && s.tro?.b.tro === 've') { const h = quay(s.tro.t), p = s.tro.t % PHA, x = 540 + h * 40, y = 1010; g.save(); if (PHA - p > .45 || Math.floor(t * 14) % 2) { const l = g.createRadialGradient(x, y, 20, x, y, 640); l.addColorStop(0, 'rgba(255,220,60,.75)'); l.addColorStop(1, 'rgba(255,190,30,.12)'); g.fillStyle = l; g.beginPath(); g.moveTo(x, y); const a = PI / 2 - h * PI / 4.2; g.arc(x, y, 690, a - .5, a + .5); g.closePath(); g.fill(); } g.restore(); }
      const [x, y] = C.den, k = C.k(y) * .5; g.save(); g.shadowColor = '#ffd84a'; g.shadowBlur = 40; anh(g, A.e7, x, y - 20 + 10 * S(t * 5), 640 * k * (1 + .08 * S(t * 6))); g.restore();
      if (D.d.length) { g.save(); g.setLineDash([4, 26]); g.lineCap = 'round'; g.lineWidth = 15; g.strokeStyle = 'rgba(255,226,120,.95)'; g.shadowColor = '#7a4a00'; g.shadowBlur = 10; g.beginPath(); g.moveTo(s.vai.muop.x, s.vai.muop.y); for (const p of D.d) g.lineTo(...p); g.stroke(); g.restore(); }
      if (C.ca && !D.ca) { g.save(); g.shadowColor = '#fff0a0'; g.shadowBlur = 40; anh(g, A.e4, C.ca[0], C.ca[1] + 8 * S(t * 4), 190, .1 * S(t * 3)); g.restore(); } }, 1],
    [6, (g, s, A) => { const D = s.ve13; if (!D) return; for (const [x, y, r, h] of CHANG[D.i].ne) if (h) { const im = A[h], w = r * (h === 'e3' ? 1.9 : 1.7), cao = w * im.height / im.width; g.save(); g.translate(x, y + r * .45); if (h === 'e3') { g.fillStyle = 'rgba(0,0,0,.75)'; g.beginPath(); g.ellipse(0, -6, w * .52, w * .17, 0, 0, 7); g.fill(); g.transform(1, 0, .16 * S(s.t * 2.6 + x), .8 + .2 * S(s.t * 2 + y), 0, 0); } else g.rotate(.012 * S(s.t * 2 + x)); if (h === 'e3') { g.shadowColor = '#b48aff'; g.shadowBlur = 34; } g.drawImage(im, -w / 2, -cao, w, cao); g.restore(); } }, 1],
    [5, (g, s, A) => { const c = s.cua13; if (!c) return; g.fillStyle = 'rgba(4,8,14,.6)'; g.fillRect(-60, -60, 1200, 2040); const r = s.t - (c.r ?? -9) < .12 ? 7 * S(s.t * 60) : 0, w = 800, h = w * A.e8.height / A.e8.width; g.save(); g.shadowColor = '#000'; g.shadowBlur = 50; g.drawImage(A.e8, 570 - w / 2 + r, 900 - h / 2, w, h); g.restore(); g.save(); g.lineCap = 'round'; for (const [x, y, a] of c.v) for (const i of [-1, 0, 1]) for (const [d, m] of [[13, '#0d2113'], [6, '#c9d9a8']]) { g.strokeStyle = m; g.lineWidth = d; g.beginPath(); g.moveTo(x + i * 38 - 90 * a, y - 90); g.lineTo(x + i * 38 + 90 * a, y + 90); g.stroke(); } g.restore(); if (c.p > .5) mat2(g, 570 + r, 890, 9, '#ffd23a', s.t); }, 1],
    [20, (g, s) => { const v = s.vai.muop; no(g, s.t - (s.fx.dich ?? -9), v.x, v.y - 90); no(g, s.t - (s.fx.ca ?? -9), v.x, v.y - 90, 6, '#fff'); }, 1],
  ],
});
