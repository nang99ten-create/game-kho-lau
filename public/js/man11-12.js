// Màn 11: Người thứ tư (kéo thả). Màn 12: Cái bóng đi chợ (giữ để đi, buông để đứng, né nắng).
import { taoMan } from './may.js'; import { VE, hu, mat, tiep, dan, khoi, luc, khac } from './do-nghe.js';
const S = Math.sin, PI = Math.PI;
const NG = ['#efe2d0', '#3a2418', '#3a2418'], ME = ['#e2e6f5', '#1d2238', '#1d2238'], BI = ['#e3efdc', '#1d2a1a', '#1d2a1a'], BA = ['#1d1214', '#f1dcc3', '#6d2a25'], VYG = ['#2a2412', '#ffe08a', '#7a5d1c'];
const cuoi = (s) => ({ me: { s: 'b0' }, ngoai: { s: 'b3' }, bin: { s: 'b6' } }), lanh = { me: { s: 'b2' }, ngoai: { s: 'b5' }, bin: { s: 'b8' } };

export const m11 = taoMan({
  so: 11, ten: 'Người thứ tư', chinh: 'nghi', la: { nghi: 'vy' }, thanh: 'Cả nhà để ý', hoi: 'Tim của Vy đang tự xách giỏ đi chợ. Trước nửa đêm phải lấy lại.', tde: ['Con mới đi rồi mà', 'Dư một cái chén'], ket: [['c8', 'Con mới đi rồi mà'], ['hu2', 'Dư một cái chén']],
  hinh: ['nen', 'truoc', 'X0', 'X1', 'X8', 'V2', 'Z0', 'Z1', 'b0', 'b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'b8', 'c0', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8', 'hu', 'hu2', 'cu/m9-c2'],
  mau: { me: ME, ngoai: NG, bin: BI, ba: BA, gia: VYG }, tiengNen: { nen_de: .12 }, den: (s) => s.co.toi_den ? { nen: [70, 74, 92], d: [] } : null,
  vai: {
    bin: { s: 'b6', x: 334, y: 1236, k: .47, z: 2, dau: .97 }, ngoai: { s: 'b3', x: 540, y: 1238, k: .5, z: 2, dau: .97 }, me: { s: 'b0', x: 735, y: 1238, k: .5, z: 2.1, dau: .97 },
    vy: { s: 'X0', x: 150, y: 1650, k: .76, z: 7, bong: 1, dau: .97 }, kia: { s: 'Z0', x: 130, y: 1120, k: .3, z: 1.5, mo: 0, lat: -1, cat: [92, 600, 160, 560] },
  },
  noi: { tu: [800, 610, 270, 560], chen: [560, 1060, 150, 130] },
  mon: { ong: { s: 'cu/m9-c2', x: 112, y: 1806, to: 175, ro: 1 }, hanh: { s: 'c0', x: 312, y: 1808, to: 165 }, chao: { s: 'c1', x: 520, y: 1796, to: 180 }, ly: { s: 'c3', x: 730, y: 1802, to: 165 }, dua: { s: 'c4', x: 945, y: 1800, to: 170 }, tom: { s: 'c6', x: 960, y: 1600, to: 180 }, khan: { s: 'c7', x: 745, y: 1612, to: 160 }, ong2: { s: 'cu/m9-c2', x: 112, y: 1806, to: 175, ro: 1, an: 1 } },
  buoc: [
    { k: 'ong', den: 'v:bin', viec: 'bin', dung: 1, goi: 'Giả bộ chơi bác sĩ với Bin đi.' }, { k: 'hanh', den: 'v:me', viec: 'me', dung: 1, can: 'bin', goi: 'Nó đâu biết chảy nước mắt. Có gì cay cay không?' }, { k: 'chao', den: 'v:ngoai', viec: 'ngoai', dung: 1, can: 'me', goi: 'Còn hơi thở là còn người. Cho Ngoại thổi cái gì nóng!' },
    { k: 'ong2', den: 'v:vy', viec: 'minh', dung: 1, can: 'ngoai', chua: ['nghi', 'Đếm người ta trước đã.'], goi: 'Đếm đủ ba người rồi. Còn ai chưa đếm?' }, { k: 'ly', den: 'tu', viec: 'tu', dung: 1, can: 'minh', goi: 'Cái tủ gõ hoài kìa. Kiếm gì áp vô nghe thử!' },
    { k: 'dua', den: 'chen', viec: 'dua' }, { k: 'tom', den: 'v:vy', viec: 'tom' }, { k: 'khan', den: 'v:vy', viec: 'khan' },
  ], bayQuay: 0,
  nham: { 'hanh>v:bin': ['bin', 'Em hổng ăn hành đâu!'], 'ong2>chen': ['nghi', 'Cháo chín rồi, khỏi khám.'], 'ly>v:vy': ['nghi', 'Khát thiệt, mà nuốt không nổi.'], 'ong>v:vy': ['nghi', 'Khám người ta trước đã.'] },
  ranh: [['nghi', 'Ai cũng cười y như nhau.'], ['nghi', 'Muốn ngừng cười mà ngừng không được.'], ['me', 'Ăn đi con. Ngồi chi đó hoài?']],
  viec: {
    mo: { dai: 11, moc: [[0, { toi: [1, .01], cam: [540, 1060, 1.7, .01] }], [.3, { toi: [0, 1.2], sfx: 's_chim' }], [1.6, { noi: ['nghi', 'Bốn người, ba nhịp tim. Có một người không phải người nhà mình.', [540, 760]] }], [3, { cho: 1, cam: [160, 1180, 1.8, .8] }], [4, { noi: ['nghi', 'Miệng mình... sao cũng đang cười?'] }], [6, { cho: 1, cam: [930, 860, 1.7, .6], sfx: 's_go3' }], [7.8, { cam: VE }]] },
    bin: { dai: 5, moc: [[0, { v: { bin: { s: 'b7' } }, sfx: 's_tim1', co: 'khamBin', cam: [340, 1060, 1.9, .5] }], [1, { noi: ['bin', 'Nhột em! Chị chơi bác sĩ hả?'] }], [3, { noi: ['nghi', 'Một.', [300, 1300]] }], [4, { cho: 1, co: '-khamBin', them: ['ong2'], v: { bin: { s: 'b6' } }, cam: VE, nguy: -14 }]] },
    me: { dai: 5.4, moc: [[0, { v: { me: { s: 'b1' } }, sfx: 's_cat', cam: [720, 1060, 1.9, .5] }], [1, { noi: ['me', 'Hành gì mà cay dữ thần!'] }], [2.6, { noi: ['nghi', 'Khóc thiệt. Hai.', [300, 1300]] }], [4.2, { cho: 1, v: { me: { s: 'b0' } }, cam: VE, nguy: -14 }]] },
    ngoai: { dai: 5.4, moc: [[0, { v: { ngoai: { s: 'b4' } }, sfx: 's_tho', cam: [540, 1040, 1.9, .5] }], [1, { noi: ['ngoai', 'Ủa, ai tắt đèn vậy bây?'] }], [2.6, { noi: ['nghi', 'Còn hơi thở. Ba.', [300, 1300]] }], [4.2, { cho: 1, v: { ngoai: { s: 'b3' } }, cam: VE, nguy: -14 }]] },
    minh: { dai: 11, moc: [[0, { v: { vy: { s: 'X1' } }, sfx: 's_dung', cam: [170, 1230, 1.8, .6] }], [1.4, { sfx: 's_go1' }], [2.2, { sfx: 's_go1', co: 'im' }], [3.4, { noi: ['nghi', 'Người không có tim... là mình?'] }], ...hu(5.6, 'hu', { v: { vy: { s: 'V2', k: .66 } } }), [8.4, { noi: ['gia', 'Chị kiếm gì vậy?', [560, 760]] }], [10, { cho: 1, cam: VE, v: { vy: { s: 'X8', k: .76 } } }]] },
    tu: { dai: 12, moc: [[0, { v: { vy: { mo: 0, trong: .2 } }, sfx: 's_san1', co: 'uply', cam: [900, 940, 1.8, .7] }], [1.2, { sfx: 's_tim1' }], [2.6, { sfx: 's_tim1' }], [3.2, { noi: ['nghi', 'Không phải ai gõ. Là tiếng tim đập!', [640, 700]] }], [5, { cho: 1, co: ['mo_tu', '-uply'], sfx: 's_cot_ket', rung: .4 }], [6.4, { sfx: 's_dung', cam: [930, 960, 2.4, 1] }], [7.4, { noi: ['ba', 'Tim của cháu đó. Nó gõ trong này nãy giờ.', [560, 1500]] }], [10, { cho: 1, co: 'khac', sfx: 's_viet' }], [11.6, {}]] },
    dua: { dai: 6, moc: [[0, { co: 'cam_dua', sfx: 's_go1', cam: [620, 1100, 2.2, .5] }], [1.2, { v: lanh, co: 'im', sfx: 's_ngung', cam: [560, 1060, 1.4, .5] }], [2.6, { hu: ['hu2', 1, 1, 1.35], sfx: 's_hu', rung: 2, tim: -1, nguy: 14, cam: VE }], [3.4, { noi: ['me', 'Con cúng ai vậy Vy?'] }], [5.2, { cho: 1, co: ['-im', '-cam_dua'], v: cuoi() }]] },
    tom: { dai: 5, moc: [[0, { sfx: 's_nhai', cam: [160, 1180, 1.7, .5] }], [1.2, { sfx: 's_nhai' }], [1.6, { cam: [700, 1060, 1.7, .5], v: { me: { s: 'b2' } } }], [2, { noi: ['me', 'Con Vy nhà này ăn tôm được hồi nào?'], ...mat({ sfx: 's_chom' }) }], [4.4, { cho: 1, v: { me: { s: 'b0' } }, cam: VE }]] },
    khan: { dai: 4.6, moc: [[0, { sfx: 's_vai', cam: [160, 1130, 2.1, .5], v: { vy: { nhip: 'run' } } }], [1.2, { noi: ['nghi', 'Lau hoài không ra! Nó dính luôn rồi!'], ...mat({ sfx: 's_chom' }) }], [3.8, { cho: 1, v: { vy: { nhip: '' } }, cam: VE }]] },
    thang: { dai: 21, moc: [[0, { noi: ['nghi', 'Tim em... Nó nói tim này của nó hả?', [560, 1500]] }], [2, { cho: 1, noi: ['ba', 'Trước nửa đêm không lấy lại được tim, cháu vô đây ở với bà luôn.', [560, 1500]] }], [4, { cho: 1, cam: [640, 1060, 1.5, .8], v: { vy: { s: 'X8', x: 250, y: 1660, mo: 1, trong: .3 } } }], [5, { noi: ['me', 'Ủa, con mới xách giỏ đi chợ mà?'] }], [7, { cho: 1, v: { kia: { mo: 1, s: 'Z0', trong: .1 } }, cam: [170, 900, 2.4, 1] }], [8.2, { v: { kia: { s: 'Z1', lat: 1 } }, sfx: 's_lanh' }], [10, { noi: ['gia', 'Em đi nha!', [540, 560]] }], [12, { cho: 1, toi: [1, .1], sfx: 's_boom' }], ...tiep(13.2, 'Vy mất: nhịp tim')] },
    thua: { dai: 14, moc: [[0, { co: 'im', sfx: 's_ngung', toi: [1, .4] }], [1.4, { v: { vy: { mo: 0, trong: .01 }, me: { s: 'b2' }, bin: { s: 'b8' }, ngoai: { s: 'b5' } }, cam: [560, 1060, 1.5, .01] }], [1.6, { toi: [0, 1.2], sfx: 's_chim' }], [3.4, { noi: ['me', 'Nhà có ba người, ai dọn chi bốn cái chén vậy?'] }], [6, { cho: 1, cam: [250, 1160, 2, 1.4] }], [7, { noi: ['nghi', 'Con đây mà! Mẹ ơi!', [300, 800]] }], [9, { cho: 1, toi: [1, .1], sfx: 's_boom' }], ...tiep(10, 'Dư một cái chén')] },
  },
  lop: [
    [1.2, (g, s, A) => { if (!s.co.mo_tu) return; const im = A.c8, w = 470; g.drawImage(im, 925 - w / 2, 1172 - w * im.height / im.width, w, w * im.height / im.width); }],
    [1.3, (g, s) => { if (s.co.khac) khac(g, 'TIM EM', 926, 762, 62, s.viec?.k === 'tu' ? (luc(s, 'tu') - 10) / 1.2 : 1); }],
    [3, (g, s, A) => g.drawImage(A.truoc, 0, 0, 1080, 1920)],
    [3.2, (g, s, A) => { const ve = (t, x, w = 92) => { const im = A[t], h = w * im.height / im.width; g.drawImage(im, x - w / 2, 1172 - h, w, h); }; const l = s.viec?.k === 'ngoai'; ve('c2', 350); khoi(g, s.t, 350, 1120, '255,255,255', 3); if (!l) { ve('c2', 535); khoi(g, s.t + 2, 535, 1120, '255,255,255', 3); } if (s.viec?.k !== 'me') { ve('c2', 750); khoi(g, s.t + 4, 750, 1120, '255,255,255', 3); } s.co.cam_dua ? ve('c5', 636, 100) : ve('c2', 636, 100); }], // chén của Vy không bốc khói
    [6.5, (g, s, A, api) => { if (s.co.khamBin) dan(g, api, s, A, 'bin', 'cu/m9-c2', .5, .55, 240, .2); if (s.co.uply) { const im = A.c3; api.vat(g, im, 860, 900, .32, PI / 2); } }],
  ],
});

// ---------- màn 12
const DUONG = [[130, 1690], [905, 1530], [215, 1350], [835, 1200], [345, 1060], [480, 968]], CO = (y) => .26 + (y - 930) / 760 * .5; // các chỗ râm, từ gần tới cuối chợ
const CHANG = [{ nang: 1.5, may: 3, di: 2.1 }, { nang: 1.4, may: 2.6, di: 2 }, { nang: 1.5, may: 2.2, di: 3.4, giua: 1 }, { nang: 1.7, may: 2, di: 1.8 }, { nang: 1.3, may: 1.9, di: 1.7 }]; // giua: có thêm một chỗ râm ở giữa đường
const BAY12 = ['mang', 'be', 'can'], dat = (s, x, y, lat) => Object.assign(s.vai.vy, { x, y, k: CO(y), lat, tw: {} });
const giua = (i, p) => { const [a, b] = [DUONG[i], DUONG[i + 1]]; return [a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p]; };
const ram = (c, p) => p < .05 || p > .97 || c.giua && Math.abs(p - .5) < .1;
export const m12 = taoMan({
  so: 12, ten: 'Cái bóng đi chợ', thanh: 'Người ta để ý', hoi: 'Trong giỏ có tờ biên nhận của tiệm chụp hình, mới viết sáng nay.', tde: ['Đi chợ mà cũng thua', 'Hàng mới về'], ket: [['c7', 'Đi chợ mà cũng thua'], ['b8', 'Hàng mới về']],
  hinh: ['nen', 'V1', 'V2', 'V6', 'X2', 'X8', 'Z0', 'b0', 'b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'b8', 'c0', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8', 'hu', 'hu2'],
  mau: { di: ['#efe2d0', '#3a2418', '#3a2418'], be: ['#f7e3dc', '#4a1f1a', '#4a1f1a'], ban: ['#e6e2d6', '#2b2a22', '#2b2a22'], gia: VYG }, tiengNen: { nen_cho: .5 }, den: () => null,
  vai: {
    khach: { s: 'b2', x: 935, y: 1085, k: .36, z: 2, bong: 1, dau: .97 }, di: { s: 'b0', x: 150, y: 1130, k: .38, z: 2.2, bong: 1, dau: .97 }, meo: { s: 'b5', x: 640, y: 1235, k: .26, z: 2.4, bong: 1, lat: -1 },
    kia: { s: 'Z0', x: 622, y: 948, k: .25, z: 1.8, lat: 1 }, be: { s: 'b4', x: 960, y: 1330, k: .4, z: 3, bong: 1, mo: 0, dau: .97 }, vy: { s: 'V1', x: DUONG[0][0], y: DUONG[0][1], k: CO(DUONG[0][1]), z: 7, dau: .97 },
  },
  noi: {}, mon: {},
  tro: {
    di: {
      moi: (s) => { const i = ['x_non', 'x_bat', 'x_meo', 'x_di'].filter((k) => s.co[k]).length; dat(s, ...DUONG[i], DUONG[i + 1][0] > DUONG[i][0] ? 1 : -1); return { i, p: 0, may: 0, het: CHANG[i].nang * .7, lo: 0, buoc: 0 }; },
      buoc(s, q, dt, tay) {
        const c = CHANG[q.i]; q.het -= dt; if (q.het <= 0) { q.may = 1 - q.may; q.het = q.may ? c.may : c.nang; s.ra.push({ sfx: q.may ? 's_vut' : 's_bip' }); }
        const di = tay.xuong; if (di) { q.p += dt / c.di; q.buoc += dt; if (q.buoc > .42) { q.buoc = 0; s.ra.push({ sfx: 's_dat' }); } } const [x, y] = giua(q.i, Math.min(1, q.p)); dat(s, x, y - (di ? Math.abs(S(s.t * 11)) * 12 * CO(y) : 0), s.vai.vy.lat);
        if (q.p >= 1) return true; q.lo = !q.may && !ram(c, q.p) ? q.lo + dt : 0; return q.lo > .32 ? BAY12[s.sai % 3] : null;
      },
      tu(s, q, sai) { const c = CHANG[q.i], y = giua(q.i, q.p), o = { x: 540, y: 1650, xuong: 0 }; if (sai) return { ...o, xuong: q.p < .4 }; const con = (c.giua && q.p < .5 ? .5 : 1) - q.p; o.xuong = c.giua && ram(c, q.p) && q.p > .4 && !q.may ? 0 : q.may && q.het > con * c.di + .1 || !ram(c, q.p); return o; },
    },
  },
  buoc: [
    { tro: 'di', viec: 'non', dung: 1, goi: 'Mây che thì đi, nắng lên thì đứng trong bóng râm!', nhan: 'GIỮ để đi, BUÔNG để đứng' }, { tro: 'di', viec: 'bat', dung: 1, can: 'non', goi: 'Chờ mây che đã!', nhan: 'Trời râm hãy đi' }, { tro: 'di', viec: 'meo', dung: 1, can: 'bat', goi: 'Đường này dài. Dừng dưới tấm bạt chờ mây nữa.', nhan: 'Dừng dưới tấm bạt' },
    { tro: 'di', viec: 'di', dung: 1, can: 'meo', goi: 'Tới chỗ dì Năm hỏi thăm coi!', nhan: 'Tới chỗ dì Năm' }, { tro: 'di', viec: 'bong', dung: 1, can: 'di', goi: 'Nó có tới hai cái bóng. Một cái là của mình!', nhan: 'Đuổi theo nó' }, ...BAY12.map((viec) => ({ tro: 'di', viec })),
  ], bayQuay: 0,
  ranh: [['vy', 'Ai cũng có bóng, riêng mình không có.'], ['vy', 'Đi lẹ mà đừng đi ẩu.'], ['di', 'Cá tươi đây! Mua mở hàng đi con!']],
  viec: {
    mo: { dai: 9.6, moc: [[0, { toi: [1, .01], cam: [200, 1420, 1.6, .01] }], [.3, { toi: [0, 1] }], [1.2, { noi: ['vy', 'Ai mà thấy mình không có bóng là tiêu.'] }], [2.6, { cam: [170, 1560, 2, 1] }], [4, { cho: 1, cam: [610, 860, 2.6, 1.2] }], [5.4, { noi: ['vy', 'Con nhỏ kia... có tới hai cái bóng!', [540, 620]] }], [8, { cho: 1, cam: VE }]] },
    non: { dai: 3.8, moc: [[0, { v: { vy: { s: 'X2' } }, sfx: 's_vai', cam: [860, 1330, 1.7, .5] }], [.8, { noi: ['vy', 'Có bóng cái nón. Đỡ hơn không.'] }], [3.2, { cho: 1, cam: VE, nguy: -12 }]] },
    bat: { dai: 4, moc: [[0, { sfx: 's_vut', cam: [540, 900, 1.3, .5] }], [.6, { co: 'bat', sfx: 's_vai' }], [1.2, { noi: ['vy', 'Con che giùm bà con nha!'] }], [3.2, { cho: 1, cam: VE, nguy: -12 }]] },
    meo: { dai: 5, moc: [[0, { sfx: 's_vut', cam: [720, 1140, 2, .5] }], [.8, { v: { meo: { s: 'b6', lat: 1 } }, sfx: 's_nhai' }], [1.6, { noi: ['vy', 'Biết rồi. Chị cũng thấy chị kỳ kỳ.'] }], [4.2, { cho: 1, cam: VE, nguy: -12 }]] },
    di: { dai: 13.6, moc: [[0, { cam: [260, 1000, 2, .6] }], [.6, { noi: ['di', 'Con nhỏ giống con hả? Đi cuối chợ kìa. Dễ thương hơn con, gặp ai cũng chào.'] }], [4, { cho: 1, sfx: 's_vut', co: 'bay_non' }], [4.3, { v: { vy: { s: 'V1' }, di: { s: 'b1' }, khach: { s: 'b3' }, meo: { s: 'b5', lat: -1 } }, co: 'tat_cho' }], ...hu(5.2, 'hu', {}, { dai: 1.2, k1: 1.2 }), [8, { noi: ['di', 'Con đâu có bóng.'] }], [10, { cho: 1, v: { vy: { s: 'X2' } }, sfx: 's_vai', noi: ['vy', 'Dạ tại con ốm quá dì ơi!'] }], [12.6, { cho: 1, co: ['-tat_cho', '-bay_non'], v: { di: { s: 'b0' }, khach: { s: 'b2' } }, cam: VE, nguy: -20 }]] },
    bong: { dai: 9, moc: [[0, { cam: [570, 830, 2.8, .7] }], [.8, { v: { kia: { lat: -1 } }, sfx: 's_lanh' }], [1.8, { co: 'up', sfx: 's_go1', rung: .8 }], [2.4, { sfx: 's_dung' }], [3, { noi: ['vy', 'Ê! Trả đây!'] }], [4.4, { cho: 1, v: { kia: { x: 1200, lat: 1, trong: 1 } }, sfx: 's_san2', co: 'gio' }], [6, { co: 'thoat', sfx: 's_vut', rung: .6 }], [7, { noi: ['gia', 'Bóng này em xin luôn nha!', [860, 560]] }], [8.6, { cho: 1 }]] },
    mang: { dai: 5.4, moc: [[0, { sfx: 's_vut', cam: [540, 860, 1.6, .5] }], [.8, { co: 'im', sfx: 's_ngung', toi: [.5, .4] }], [2, { hu: ['hu2', 1, 1, 1.4], sfx: 's_hu', rung: 2, tim: -1, nguy: 14, cam: VE, toi: [0, .2] }], [3.1, { co: '-im', noi: ['vy', 'Trong sạp đó treo toàn... bóng người!'] }], [5, { cho: 1 }]] },
    be: { dai: 4.8, moc: [[0, { v: { be: { mo: 1, trong: .15 } }, cam: [860, 1150, 1.6, .4], sfx: 's_cuoi_be' }], [.6, { noi: ['be', 'Mẹ ơi, cô này hổng có bóng!'] }], [2.4, { cho: 1, v: { khach: { s: 'b3' } }, ...mat({ sfx: 's_chom' }), cam: VE }], [4.2, { v: { be: { mo: 0, trong: .3 }, khach: { s: 'b2' } } }]] },
    can: { dai: 5, moc: [[0, { co: 'can', sfx: 's_go1' }], [1.2, { noi: ['ban', 'Cân tui mới sửa hôm qua mà ta? Sao đứng số không?', [540, 640]] }], [3.6, { cho: 1, ...mat({ sfx: 's_chom' }) }], [4.6, { co: '-can' }]] },
    thang: { dai: 15, moc: [[0, { toi: [1, .3] }], [.7, { co: ['trong_gio', 'im'], cam: VE, toi: [.55, .4] }], [1.4, { noi: ['vy', 'Đi chợ mà nó cũng giỏi hơn mình.', [540, 520]] }], [3.4, { cho: 1, co: 'giay', sfx: 's_viet' }], [5.4, { noi: ['vy', 'Biết rồi, có tim rồi. Khoe hoài.', [540, 460]] }], [8, { cho: 1, toi: [1, .1], sfx: 's_boom' }], ...tiep(9.2, 'Vy mất: cái bóng')] },
    thua: { dai: 13, moc: [[0, { co: ['im', 'tat_cho'], sfx: 's_ngung', toi: [1, .4], v: { vy: { mo: 0, trong: .01 } } }], [1.4, { co: 'treo', toi: [.35, 1] }], [3, { noi: ['ban', 'Cái này mới về hồi sáng, còn mới tinh.', [540, 560]] }], [5.6, { cho: 1, v: { kia: { mo: 0 } }, co: 'dap', sfx: 's_ram', rung: .8 }], [7.4, { sfx: 's_ram', rung: 1 }], [8.6, { toi: [1, .1], sfx: 's_boom' }], ...tiep(9.6, 'Hàng mới về')] },
  },
  lop: [
    [1, (g, s, A) => { // chỗ râm trên đất, tấm bạt, hai cái bóng của "Vy" kia
      if (s.ket) return; g.save(); const oval = (x, y, r, a) => { g.fillStyle = `rgba(28,30,62,${a})`; g.beginPath(); g.ellipse(x, y, r, r * .26, 0, 0, 7); g.fill(); };
      const i = s.tro?.i; DUONG.forEach(([x, y], j) => { const k = CO(y); oval(x, y - 6, 215 * k + 25, .5); if (j === i + 1 && !s.viec) { g.strokeStyle = `rgba(255,214,110,${.5 + .4 * S(s.t * 6)})`; g.lineWidth = 7; g.beginPath(); g.ellipse(x, y - 6, 215 * k + 34, (215 * k + 34) * .26, 0, 0, 7); g.stroke(); } });
      if (s.co.bat) { oval(...giua(2, .5), 190, .5); const im = A.c1, p = s.viec?.k === 'bat' ? Math.min(1, luc(s, 'bat') * 1.6) : 1, w = 700; g.drawImage(im, 540 - w / 2, 560, w, w * im.height / im.width * p); }
      if (!s.co.up && s.vai.kia.mo > .5) { const v = s.vai.kia; for (const d of [-1, 1]) { g.save(); g.translate(v.x, v.y - 3); g.transform(1, 0, d * 1.6, .32, 0, 0); g.globalAlpha = .55; g.drawImage(A.b8, -46, -150, 92, 150); g.restore(); } } g.restore();
    }],
    [2.6, (g, s, A) => { if (s.co.up && !s.co.thoat && !s.ket) { const im = A.c4, w = 130 + 8 * S(s.t * 30); g.drawImage(im, 590 - w / 2, 890, w, w * im.height / im.width); } if (s.co.gio && !s.ket) { const im = A.c7, w = 90; g.drawImage(im, 655, 890, w, w * im.height / im.width); } }],
    [99, (g, s, A) => { if (!s.co.treo || s.bien) return; const im = A.b8, r = s.co.dap ? S(s.t * 34) * 12 : S(s.t * 2) * 5, w = 430, h = w * im.height / im.width; g.fillStyle = 'rgba(12,10,14,.86)'; g.fillRect(0, 0, 1080, 1920); const q = g.createRadialGradient(540, 1100, 60, 540, 1100, 620); q.addColorStop(0, '#f2e2bd'); q.addColorStop(1, '#8a7450'); g.fillStyle = q; g.fillRect(150, 700, 780, 930); g.fillStyle = '#3a2a1c'; g.fillRect(120, 680, 840, 26); g.save(); g.translate(540 + r, 790); g.drawImage(im, -w / 2, 0, w, h); g.restore(); const b = A.b7; g.globalAlpha = .7; g.drawImage(b, 160, 706, 270, 270 * b.height / b.width); g.drawImage(b, 660, 706, 270, 270 * b.height / b.width); g.globalAlpha = 1; }],
    [8, (g, s, A) => { if (s.co.bay_non) { const p = Math.min(2, luc(s, 'di') - 4); if (p > 0) { g.save(); const im = A.c4; g.translate(395 - p * 260, 830 - p * 160); g.rotate(-p * 4); g.fillStyle = '#d9b878'; g.strokeStyle = '#1a1210'; g.lineWidth = 5; g.beginPath(); g.moveTo(-62, 16); g.lineTo(0, -34); g.lineTo(62, 16); g.quadraticCurveTo(0, 34, -62, 16); g.fill(); g.stroke(); g.restore(); } } if (s.co.can) { const im = A.c5, w = 470; g.fillStyle = 'rgba(6,6,10,.6)'; g.fillRect(0, 0, 1080, 1920); g.drawImage(im, 540 - w / 2, 780, w, w * im.height / im.width); } }],
    [41, (g, s) => { // mây che: cả chợ dịu xuống. Sắp nắng lại thì rìa màn hình sáng dần báo trước.
      const q = s.tro; s.maySang ??= 0; const m = q && !s.viec ? q.may : 0; s.maySang += (m - s.maySang) * .12; if (s.maySang > .01) { g.save(); g.globalCompositeOperation = 'multiply'; g.globalAlpha = s.maySang; g.fillStyle = 'rgb(118,132,168)'; g.fillRect(0, 0, 1080, 1920); g.restore(); }
      if (q?.may && q.het < .8 && !s.viec) { const a = .5 * (1 - q.het / .8), r = g.createLinearGradient(0, 0, 0, 900); r.addColorStop(0, `rgba(255,232,150,${a})`); r.addColorStop(1, 'rgba(255,232,150,0)'); g.fillStyle = r; g.fillRect(0, 0, 1080, 900); }
    }],
    [101, (g, s, A) => { if (!s.co.trong_gio || s.bien) return; const im = A.c7, w = 620; if (!s.co.giay) g.drawImage(im, 540 - w / 2, 640, w, w * im.height / im.width); else { const c = A.c8, w2 = 700, p = Math.min(1, luc(s, 'thang') < 0 ? 1 : 1); g.drawImage(c, 540 - w2 / 2, 560, w2, w2 * c.height / c.width); khac(g, 'TIM EM', 540, 960, 130, Math.min(1, (s.t - (s.giayT ??= s.t)) / 1.4), '#7a2018', 'rgba(122,32,24,.25)', -.08); } }],
  ],
});
