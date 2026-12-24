import { taoMan } from './may.js';
// ===== Màn 2 =====
export const m2 = taoMan({
  so: 2, ten: 'Trả chân cho tui!', chinh: 'kho', nhac: 'nhac_dem', hoi: 'Bạn có cho chó con mượn chân không?', tde: ['Cho mượn luôn!', 'Thành cái gối rồi!'], ket: [['b5', 'Cho mượn chân'], ['a5', 'Cái gối có xương']],
  giong: { kho: [560, 'triangle', .088], tay: [150, 'sawtooth', .13] }, mau: { kho: '#e2fbf6', tay: '#dfe8d2' }, cho: { con: [672, 1110] },
  vai: { meo: { s: 'b0', x: 770, y: 815, k: .95, lat: -1, z: 4 }, con: { s: 'b5', x: 670, y: 1268, k: .84, mo: 0, z: 3, cat: [556, 948, 226, 322] }, cho: { s: 'b2', x: 690, y: 1440, k: 1.22, z: 6, bong: 1 }, xuong: { s: 'c7', x: 720, y: 800, k: .45, mo: 0, z: 7, nhip: 'im' }, tay: { s: 'c8', x: 100, y: 1420, k: .95, z: 2, nhip: 'im', cat: [0, 700, 300, 400] }, kho: { s: 'a0', x: 230, y: 1590, k: 1.36, z: 9, bong: 1 } },
  noi: { chuong: [440, 740, 460, 560] },
  mon: { choi: { s: 'c0', x: 100, y: 1790, k: .56 }, vo: { s: 'c1', x: 265, y: 1800, k: .52 }, den: { s: 'c4', x: 440, y: 1805, k: .55 }, lon: { s: 'c5', x: 610, y: 1800, k: .5 }, banh: { s: 'c3', x: 795, y: 1810, k: .58 }, len: { s: 'c2', x: 980, y: 1795, k: .55 } },
  buoc: [
    { k: 'choi', den: 'v:kho', viec: 'chong', dung: 1, goi: 'Kiếm gì chống thay cái chân coi!' },
    { k: 'vo', den: 'v:kho', viec: 'boc', dung: 1, can: 'chong', chua: ['kho', 'Mang vô cái chân nào bây giờ?'], goi: 'Chổi kêu lộc cộc quá, bọc lại đi!' },
    { k: 'len', den: 'v:meo', viec: 'nha', dung: 1, can: 'boc', chua: ['kho', 'Khoan! Chổi còn kêu, chó dậy bây giờ!'], goi: 'Mèo mê gì nhất? Cuộn len!' },
    { k: 'banh', den: 'v:cho', viec: 'an', dung: 1, can: 'nha', chua: ['kho', 'Mèo còn ngậm xương, chưa cần đánh thức chó!'], goi: 'Mời con chó ăn bánh cho nó tránh ra!' },
    { k: 'lon', den: 'v:meo', viec: 'keng' }, { k: 'den', den: 'v:cho', viec: 'roi' },
  ],
  nham: { 'len>v:cho': ['kho', 'Nó là chó, đâu phải mèo!'], 'banh>v:meo': ['kho', 'Nó chê. Nó mê xương tui hơn.'], 'den>v:meo': ['kho', 'Rọi nó, nó cũng không nhả đâu!'], 'choi>v:meo': ['kho', 'Với không tới! Tui có một chân à!'], 'banh>v:kho': ['kho', 'Tui ăn vô là rớt xuống liền.'] },
  ranh: [['kho', 'Đứng một chân hoài mỏi lắm nha!'], ['con', 'Hức... hức...']],
  viec: {
    mo: { dai: 4.8, moc: [[0, { noi: ['kho', 'Con mèo kia! Trả chân cho tui!'], sfx: 's_xuong' }], [2.9, { noi: ['con', 'Hức... hức...'], sfx: 's_ren' }]] },
    chong: { dai: 3.4, moc: [[0, { v: { kho: { s: 'a1' } }, sfx: 's_dung' }], [.3, { noi: ['kho', 'Có chân mới! Hơi nhiều lông.'], sfx: 's_go_cua' }]] },
    boc: { dai: 3.4, moc: [[0, { v: { kho: { s: 'a2', x: 300, nhip: 'nhay' } }, sfx: 's_rau' }], [.4, { noi: ['kho', 'Êm ru. Y chang ninja!'], sfx: 's_dung' }], [2.4, { v: { kho: { nhip: '' } } }]] },
    nha: { dai: 4, moc: [[0, { v: { meo: { s: 'b1' }, xuong: { mo: 1, trong: .01 } }, sfx: 's_meo' }], [.3, { v: { xuong: { x: 600, y: 1000, xoay: 3, trong: .5 } } }], [.8, { v: { xuong: { x: 668, y: 1200, xoay: 7, k: .36, trong: .5 } }, sfx: 's_cop' }], [1.2, { v: { xuong: { mo: 0 } }, noi: ['kho', 'Ê ê! Đừng lăn vô đó!'] }], [1.6, { sfx: 's_dung' }]] },
    an: { dai: 3.8, moc: [[0, { v: { cho: { s: 'b4' } }, sfx: 's_nuot' }], [.4, { noi: ['kho', 'Mời chị dùng. Đừng dùng em là được!'] }], [1.4, { v: { cho: { x: 800, y: 1510, trong: 1.4 } }, sfx: 's_dung' }]] },
    roi: { dai: 3.8, moc: [[0, { sfx: 's_cong_tac', fx: 'loe' }], [.3, { v: { cho: { s: 'b3', lat: -1, x: 640 }, kho: { x: 170 } }, sfx: 's_gam', nguy: 34, rung: 1, tim: -1 }], [.7, { noi: ['kho', 'Tui tắt! Tui tắt liền!'], sfx: 's_sai' }], [3, { v: { cho: { s: 'b2', lat: 1, x: 690 }, kho: { x: 230 } } }]] },
    keng: { dai: 4.2, moc: [[0, { sfx: 's_keng', nguy: 34, rung: .8, tim: -1 }], [.6, { v: { tay: { y: 1000, trong: .4 } }, sfx: 's_sai' }], [1, { noi: ['tay', 'Suỵt! Người ta đang ngủ!'] }], [3.5, { v: { tay: { y: 1420 } } }]] },
    thang: { dai: 14.2, moc: [[0, { am: '', v: { kho: { s: 'a3', x: 420, trong: 1 } }, sfx: 's_ron', cam: [600, 1240, 1.45, 1.6] }], [1.7, { v: { con: { mo: 1, trong: .8 } }, sfx: 's_ren' }], [2.6, { noi: ['kho', 'Ủa... chó con?'], am: 'nhac_chu' }], [4.6, { cam: [670, 1180, 2.3, 1] }], [5.6, { noi: ['kho', 'Nó lấy xương tui... nẹp chân hả?'] }], [8.2, { cam: [540, 960, 1, 1], v: { kho: { s: 'a4' } } }], [8.8, { noi: ['kho', 'Thôi... cho mượn đó. Thứ hai trả nha!'] }], [11.8, { v: { kho: { s: 'a2', lat: -1, x: -260, nhip: 'nhay', trong: 2.4 }, tay: { y: 1000, trong: .4 } }, sfx: 's_ron', fx: 'vay' }], [12.3, { sfx: 's_vo_tay' }]] },
    thua: { dai: 6.6, moc: [[0, { v: { cho: { s: 'b3', lat: -1, x: 470, y: 1560, trong: .5 } }, sfx: 's_gam', rung: 1 }], [.8, { v: { kho: { s: 'a5', x: 520, y: 1600, trong: .6 } }, sfx: 's_xuong' }], [1.8, { toi: [1, .3] }], [2.3, { toi: [.1, .6], v: { cho: { s: 'b2', lat: 1, x: 780, y: 1500, trong: .01 }, kho: { x: 440, y: 1640, trong: .01 }, con: { mo: 1, cat: null, x: 640, y: 1560, k: 1.05, z: 10, trong: .01 } }, cam: [580, 1330, 1.35, .6] }], [3, { noi: ['kho', 'Tui là xương... chớ có phải cái gối đâu!'], sfx: 's_ren' }]] },
  },
  lop: [[2, (g, s, A, { S, vat }) => { const f = s.t - (s.fx.vay ?? 1e9); if (f > 0) for (const [x, y, d] of [[200, 910, 1], [1010, 700, 2], [1040, 1100, 3]]) { const p = Math.min(1, f * 3); g.save(); g.beginPath(); g.rect(x - 90, y - 330, 180, 330); g.clip(); vat(g, A.c8, x, y - 110 * p + 90, .75, .2 * S(s.t * 12 + d)); g.restore(); } }]],
});
// ===== Màn 3 =====
export const m3 = taoMan({
  so: 3, ten: 'Đừng mở cửa', chinh: 'linh', nhac: 'nhac_khuya', hoi: 'Nghe gõ cửa lúc 2 giờ sáng, bạn mở hay không?', tde: ['Chạy kịp rồi!', 'Ngủ ngon nha...'], ket: [['b2', 'Người thuê trước'], ['b3', 'Khoá kỹ chưa em?']],
  giong: { linh: [250, 'sawtooth', .095], co: [185, 'triangle', .19], gam: [82, 'sawtooth', .17] }, mau: { co: '#dfe6f2', gam: '#d5c8ea' }, cho: { gam: [930, 1290], phong: [900, 1200] },
  vai: { co: { s: 'b0', x: 165, y: 1420, k: 1.2, z: 2, nhip: 'bay', cat: [0, 0, 292, 1920] }, mat: { s: 'b3', x: 930, y: 1365, k: .55, mo: .35, z: 3, nhip: 'im', cat: [790, 1272, 290, 100] }, tay: { s: 'b4', x: 960, y: 1390, k: .5, z: 8 }, chop: { s: 'b5', x: 1000, y: 1560, k: 1.1, lat: -1, mo: 0, z: 10 }, giay: { s: 'c3', x: 800, y: 880, k: 1, mo: 0, z: 60, nhip: 'im' }, ghe: { s: 'c6', x: 430, y: 1500, k: 1, mo: 0, z: 4, nhip: 'im' }, linh: { s: 'a0', x: 610, y: 1580, k: 1.34, z: 9, bong: 1, nhip: 'run' } },
  theo: { tay: (n) => ({ x: 965 - 2.1 * n, y: 1385 + 1.9 * n, k: .45 + .006 * n }) },
  noi: { cua: [285, 540, 150, 940], gam: [770, 1230, 310, 210] },
  mon: { mat: { s: 'c0', x: 347, y: 788, k: .3, cham: 1, z: 1 }, congtac: { s: 'c8', x: 492, y: 864, k: .3, cham: 1, z: 1 }, giayuot: { s: 'c1', x: 480, y: 1545, k: .5, an: 1 }, say: { s: 'c2', x: 110, y: 1790, k: .56 }, guong: { s: 'c4', x: 290, y: 1795, k: .55 }, chia: { s: 'c5', x: 470, y: 1800, k: .55 }, ghe: { s: 'c6', x: 690, y: 1785, k: .6 }, men: { s: 'c7', x: 930, y: 1805, k: .62 } },
  buoc: [
    { k: 'mat', viec: 'soi', dung: 1, giu: 1, goi: 'Nhìn qua mắt thần coi ai ngoài đó!' },
    { k: 'say', den: 'm:giayuot', viec: 'say', dung: 1, can: 'soi', chua: ['linh', 'Giờ này ai mà sấy tóc!'], goi: 'Giấy ướt quá, sấy khô mới đọc được!' },
    { k: 'guong', den: 'gam', viec: 'nhin', dung: 1, can: 'say', chua: ['linh', 'Soi chi? Dưới đó có gì đâu.'], goi: 'Lấy gương soi thử dưới giường...' },
    { k: 'chia', den: 'cua', viec: 'chay', dung: 1, can: 'nhin', chua: ['linh', 'Mở cho người ta vô hả? Không!'], goi: 'Mở cửa! Chạy ra ngoài mau!' },
    { k: 'men', den: 'v:linh', viec: 'trum' }, { k: 'ghe', den: 'cua', viec: 'chen' }, { k: 'congtac', viec: 'tat', giu: 1 },
  ],
  nham: { 'say>v:linh': ['linh', 'Giờ này ai làm tóc trời?'], 'guong>cua': ['linh', 'Cửa đâu cần soi gương.'], 'men>gam': ['linh', 'Chỗ đó tối om, thôi khỏi!'] },
  ranh: [['co', 'Mở... cửa... ra...'], ['linh', 'Sao nghe như có ai trong phòng...']],
  viec: {
    mo: { dai: 5.6, moc: [[0, { sfx: 's_go_cua' }], [.9, { noi: ['co', 'Mở... cửa... ra...'] }], [3.2, { sfx: 's_go_cua', noi: ['linh', 'Hai giờ sáng. Ai mà mở!'] }]] },
    soi: { dai: 4.2, moc: [[0, { v: { linh: { s: 'a1', x: 520, lat: 1 }, co: { s: 'b1', x: 175, k: .95 } }, fx: 'mat', sfx: 's_ron_ren' }], [2.2, { them: ['giayuot'], sfx: 's_giay', noi: ['linh', 'Giấy gì... ướt nhẹp vậy?'] }], [2.6, { sfx: 's_dung' }], [3.9, { v: { linh: { s: 'a0', x: 610 }, co: { s: 'b0', x: 165, k: 1.2 } } }]] },
    say: { dai: 4.4, moc: [[0, { bot: ['giayuot'], v: { linh: { s: 'a2' } }, sfx: 's_may_say' }], [1.4, { v: { giay: { mo: 1, k: 1.25 } }, sfx: 's_ken_tram' }], [1.7, { noi: ['linh', 'Cái giường? Giường... của mình?'] }], [4.1, { v: { giay: { mo: 0 }, linh: { s: 'a0' } } }]] },
    nhin: { dai: 4, moc: [[0, { v: { linh: { s: 'a3', x: 620 } }, cam: [800, 1330, 1.7, .9], sfx: 's_tim' }], [1.4, { v: { mat: { mo: 1, k: .74, trong: .15 } }, sfx: 's_giat_minh', rung: 1 }], [2, { noi: ['linh', 'Có... có mắt!'] }], [3.4, { cam: [540, 960, 1, .5] }]] },
    chay: { dai: 3.2, moc: [[0, { v: { linh: { s: 'a4', lat: -1, x: 500, trong: .5 }, chop: { mo: 1, x: 800, trong: .35 }, tay: { mo: 0 } }, sfx: ['s_khoa', 's_boom'], rung: .8 }], [.4, { noi: ['co', 'Chạy!'], v: { co: { s: 'b2' } } }], [1.2, { v: { linh: { x: 400, k: 1.2, trong: 1 }, chop: { x: 1000, mo: 0, trong: 1.4 } }, sfx: 's_cua' }], [2.5, { toi: [1, .5] }]] },
    chen: { dai: 4, moc: [[0, { v: { ghe: { mo: 1 }, linh: { x: 560 } }, sfx: 's_tha' }], [.3, { noi: ['linh', 'Chắc ăn rồi! Ủa... ai cười vậy?'], sfx: 's_cua' }], [1.5, { sfx: 's_cuoi_ma', nguy: 26, tim: -1, rung: .5 }], [2.2, { sfx: 's_sai' }], [3.6, { v: { linh: { x: 610 } } }]] },
    trum: { dai: 4.4, moc: [[0, { v: { linh: { s: 'a5' } }, sfx: 's_rau' }], [.8, { v: { tay: { x: 770, y: 1600, k: .95, trong: .8 } }, nguy: 26 }], [1.1, { noi: ['linh', 'Ấm ghê. Khoan... ai đắp cho mình?'] }], [2.8, { sfx: 's_sai', tim: -1, rung: .8 }], [3.9, { v: { linh: { s: 'a0' }, tay: { tu: 0 } } }]] },
    tat: { dai: 3.8, moc: [[0, { sfx: 's_cong_tac', toi: [.94, .05], v: { mat: { z: 101, mo: 1, trong: .05 } } }], [.5, { sfx: 's_gam_nhe', nguy: 28 }], [1.7, { sfx: 's_cong_tac', toi: [0, .05], v: { mat: { z: 3, mo: .35, trong: .05 } }, tim: -1, rung: .7 }], [1.8, { noi: ['linh', 'Bật lại! Bật lại!'], sfx: 's_sai' }]] },
    thang: { dai: 11.8, moc: [[0, { am: '', toi: [1, .05], cam: [300, 1270, 1.72, .02], v: { linh: { s: 'a0', lat: -1, x: 395, y: 1590, k: .98, nhip: 'run', z: 9, trong: .02 }, co: { s: 'b2', x: 165, y: 1560, k: .98, cat: null, trong: .02 }, tay: { mo: 0 }, mat: { mo: 0 }, chop: { mo: 0, trong: .02 } } }], [.2, { toi: [0, .6], sfx: 's_cua' }], [1, { noi: ['linh', 'Cảm ơn chị. Sao chị biết... nó ở dưới đó?'] }], [4.7, { noi: ['co', 'Phòng này... chị thuê trước em.'], v: { co: { s: 'b0' } } }], [7.6, { cam: [250, 1400, 2.05, 1.4], sfx: 's_ron_ren', v: { co: { y: 1530, trong: 1 } } }], [9.2, { sfx: 's_giat_minh', noi: ['linh', 'Chân chị... đâu có chạm đất!'] }], [11.2, { toi: [1, .5] }]] },
    thua: { dai: 7, moc: [[0, { v: { linh: { s: 'a5', x: 880, y: 1200, k: .82, trong: .6 }, tay: { mo: 0 } }, sfx: 's_khoa' }], [.9, { noi: ['linh', 'Khoá kỹ rồi. Ngủ thôi!'] }], [2.7, { sfx: 's_cong_tac', toi: [.9, .1], am: '', v: { mat: { z: 101, mo: 1, k: .74, trong: .1 } } }], [3.5, { cam: [880, 1250, 1.8, 1.6], sfx: 's_ken_tram' }], [4.2, { noi: ['gam', 'Cửa khoá kỹ chưa em?'] }]] },
  },
  lop: [[2.5, (g, s) => { if (s.vai.co.cat) return; g.fillStyle = 'rgba(10,8,20,.3)'; g.beginPath(); g.ellipse(165, 1600, 70, 9, 0, 0, 7); g.fill(); }],
    [70, (g, s, A, { em, MUC, vat }) => { const f = s.t - (s.fx.mat ?? 1e9); if (f < 0 || f > 2.3) return; const p = em(f * 4) * em((2.3 - f) * 5); g.save(); g.translate(760, 800); g.scale(p, p); g.beginPath(); g.arc(0, 0, 235, 0, 7); g.lineWidth = 34; g.strokeStyle = MUC; g.stroke(); g.save(); g.clip(); g.drawImage(A.nen, 0, 620, 290, 580, -290, -300, 580, 1160 * .52); g.fillStyle = 'rgba(16,20,48,.45)'; g.fillRect(-300, -300, 600, 600); vat(g, A.b0, 10, 70, 1.05); g.restore(); g.lineWidth = 16; g.strokeStyle = '#c79a4e'; g.beginPath(); g.arc(0, 0, 238, 0, 7); g.stroke(); g.restore(); }]],
});
// ===== Màn 4 =====
const tang = (s) => s.fx.ha ? Math.max(1, Math.round(13 - (s.t - s.fx.ha) * 6)) : s.ket === 'thua' ? 13 : Math.min(12, 1 + Math.floor(s.nguyVe / 8.4));
export const m4 = taoMan({
  so: 4, ten: 'Tầng 13', chinh: 'teo', nhac: 'nhac_khuya', hoi: 'Bạn có dám nhận đơn này không?', tde: ['Khách rất hài lòng!', 'Một sao!'], ket: [['b2', 'Đúng ý khách'], ['b5', 'Một sao']],
  giong: { teo: [170, 'sawtooth', .09], khach: [200, 'triangle', .18], loa: [300, 'square', .1] }, mau: { khach: '#d9d6e6', loa: '#ffd9c9' }, cho: { loa: [880, 900] },
  vai: { khach: { s: 'b0', x: 770, y: 1610, k: 1.52, z: 5, bong: 1 }, k2: { s: 'b5', x: 180, y: 1500, k: 1.3, mo: 0, z: 4 }, k3: { s: 'b5', x: 960, y: 1480, k: 1.25, mo: 0, z: 4 }, teo: { s: 'a0', x: 290, y: 1650, k: 1.42, z: 9, bong: 1 } },
  noi: { guong: [110, 440, 760, 600] },
  mon: { chuong: { s: 'c7', x: 965, y: 958, k: .36, cham: 1, z: 2 }, hoadon: { s: 'c0', x: 100, y: 1805, k: .55 }, tui: { s: 'c1', x: 535, y: 1600, k: .78, cham: 1, z: 8 }, ly: { s: 'c4', x: 560, y: 1760, k: .62, an: 1 }, ong: { s: 'c3', x: 270, y: 1815, k: .6 }, bua: { s: 'c6', x: 790, y: 1800, k: .52 }, quat: { s: 'c8', x: 965, y: 1795, k: .52 } },
  hinhMon: (s, k) => k === 'tui' && s.co.motui ? 'c2' : k === 'ly' && s.co.cam ? 'c5' : null,
  buoc: [
    { k: 'hoadon', den: 'v:teo', viec: 'doc', dung: 1, goi: 'Coi hoá đơn, khách tên gì vậy ta?' },
    { k: 'tui', viec: 'motui', dung: 1, giu: 1, can: 'doc', chua: ['teo', 'Khoan, coi hoá đơn cái đã.'], goi: 'Mở túi lấy ly trà sữa ra!' },
    { k: 'ong', den: 'm:ly', viec: 'cam', dung: 1, can: 'motui', chua: ['teo', 'Ly đâu mà cắm?'], goi: 'Cắm ống hút sẵn cho khách!' },
    { k: 'ly', den: 'v:khach', viec: 'dua', dung: 1, can: 'cam', chua: ['khach', 'Ống hút... đâu...'], goi: 'Đưa ly cho khách... bằng hai tay!' },
    { k: 'bua', den: 'v:khach', viec: 'dan' }, { k: 'quat', den: 'v:khach', viec: 'thoi' }, { k: 'chuong', viec: 'bam', giu: 1 },
  ],
  nham: { 'hoadon>v:khach': ['khach', 'Chuyển khoản... rồi mà...'], 'ong>v:teo': ['teo', 'Tui đâu có uống. Của khách!'], 'bua>v:teo': ['teo', 'Dán lên tui thì ai giao hàng?'], 'quat>v:teo': ['teo', 'Lạnh muốn chết, quạt gì nữa!'] },
  ranh: [['khach', 'Lạnh... quá...'], ['teo', 'Trong gương... sao có mình tui?']],
  viec: {
    mo: { dai: 5.4, moc: [[0, { noi: ['teo', 'Toà nhà này có 12 tầng thôi mà?'], sfx: 's_ting' }], [3.1, { noi: ['khach', 'Lạnh... quá...'], sfx: 's_chop', fx: 'chop' }]] },
    doc: { dai: 3.8, moc: [[0, { v: { teo: { s: 'a1' } }, sfx: 's_giay' }], [.5, { noi: ['teo', 'Khách tên... Chị Không Thở?'] }], [1.6, { sfx: 's_ken_tram' }], [2, { sfx: 's_dung' }]] },
    motui: { dai: 3.6, moc: [[0, { v: { teo: { s: 'a0' } }, sfx: 's_vali' }], [.4, { them: ['ly'], sfx: 's_bang' }], [1, { v: { khach: { s: 'b1', lat: 1 } }, sfx: 's_ron_ren', cam: [740, 1200, 1.5, .8] }], [2, { noi: ['teo', 'Bả... bả quay lại kìa!'] }], [3, { cam: [540, 960, 1, .5] }]] },
    cam: { dai: 3.4, moc: [[0, { sfx: 's_cop', rung: 1, fx: 'chop' }], [.5, { noi: ['teo', 'Dạ, em cắm sẵn cho chị luôn!'], sfx: 's_dung' }]] },
    dua: { dai: 4.4, moc: [[0, { v: { teo: { s: 'a3', x: 340 } }, bot: ['ly'], sfx: 's_tim' }], [1, { v: { khach: { s: 'b2' }, teo: { s: 'a0', x: 290 } }, sfx: 's_hut' }], [1.6, { noi: ['khach', 'Ít đường... nhiều đá. Đúng ý chị.'], sfx: 's_dung' }]] },
    dan: { dai: 3.9, moc: [[0, { v: { khach: { s: 'b3' } }, sfx: 's_giay' }], [.6, { noi: ['khach', 'Ký nhận... ở đây hả em?'], sfx: 's_viet' }], [1.8, { nguy: 26, tim: -1, rung: .8, sfx: ['s_sai', 's_ting'] }], [3.5, { v: { khach: { s: 'b0' } } }]] },
    thoi: { dai: 3.9, moc: [[0, { v: { khach: { s: 'b4' } }, sfx: 's_gio' }], [.7, { sfx: 's_giat_minh', nguy: 26, tim: -1, rung: 1 }], [1, { noi: ['teo', 'Thôi thôi, em tắt!'], sfx: 's_sai' }], [3.4, { v: { khach: { s: 'b0' } } }]] },
    bam: { dai: 3.8, moc: [[0, { sfx: 's_chuong' }], [.7, { noi: ['loa', 'Dạ, tầng 13 xin nghe!'] }], [1.8, { nguy: 26, tim: -1, rung: .8, sfx: 's_sai', fx: 'chop' }]] },
    thang: { dai: 12.6, moc: [[0, { am: '', fx: 'ha', sfx: 's_tut' }], [2, { sfx: 's_ting', toi: [1.75, .3] }], [2.4, { v: { khach: { mo: 0, trong: .02 } }, toi: [0, .8], am: 'nhac_chu', sfx: 's_bien_mat', fx: 'saunam' }], [3.6, { noi: ['teo', 'Ủa? Chỉ đâu rồi?'] }], [5.8, { v: { teo: { s: 'a4', x: 420 } }, sfx: 's_bip', cam: [440, 1330, 1.45, .8] }], [6.4, { noi: ['teo', 'Khách cho thêm năm trăm ngàn...'], sfx: 's_vo_tay' }], [8.8, { noi: ['teo', '...tiền ÂM PHỦ?!'], sfx: 's_boom', rung: .7 }], [10.6, { noi: ['teo', 'Cái này đổ xăng được không ta?'], cam: [540, 960, 1, .8] }]] },
    thua: { dai: 7.6, moc: [[0, { am: '', sfx: 's_ting', fx: 'chop' }], [.8, { toi: [1, .1] }], [1.2, { toi: [.25, .3], v: { khach: { s: 'b5', x: 560, y: 1540, trong: .01 }, k2: { mo: 1, trong: .1 }, k3: { mo: 1, trong: .1 }, teo: { s: 'a5', x: 540, y: 1830, k: 1.2, trong: .01 } }, sfx: 's_giat_minh', rung: 1 }], [2, { noi: ['khach', 'Giao trễ. MỘT SAO!'], fx: 'motsao' }], [4.6, { noi: ['teo', 'Bắt em luôn đi! Đừng một sao!'], sfx: 's_ren', am: 'nhac_chu' }]] },
  },
  sau: (g, s, A, { chu, kep, S }) => { // trong gương chỉ có mình Tèo
    g.save(); g.beginPath(); g.roundRect(120, 448, 740, 590, 14); g.clip(); const v = s.vai.teo, im = A[v.s]; g.globalAlpha = .34; g.translate(330 + (v.x - 290) * .5, 1330); g.scale(-1.05, 1.05); g.drawImage(im, -im.width / 2, -im.height); g.restore();
    const n = tang(s); chu(g, (n === 13 && S(s.t * 12) > .4 ? '' : (n < 13 && !s.fx.ha ? '▲ ' : s.fx.ha && n > 1 ? '▼ ' : '') + n), 541, 352, 62, n > 9 ? '#ff4b2e' : '#ffb347', '#000', 0);
  },
  lop: [[101, (g, s, A, { chu, em }) => { for (const [f, so, y] of [[s.fx.motsao, 1, 470], [s.fx.saunam, 5, 560]]) { const q = s.t - (f ?? 1e9); if (q < 0 || (so === 5 && q > 3.6)) continue; for (let i = 0; i < 5; i++) { const p = em((q - i * .12) * 5); if (p > 0) chu(g, '★', 260 + i * 140, y, 130 * p, i < so ? '#ffc93f' : '#59606e', '#2a2438', 20, '900 {}px sans-serif'); } } }]],
});
