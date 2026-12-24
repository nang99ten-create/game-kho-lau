import { taoMan } from './may.js';
// ===== Màn 8 =====
const tram = (s) => s.ket === 'thua' ? 'TRẠM CUỐI: CÔNG TY' : s.ket ? 'KHU CÔNG NGHIỆP' : `CÒN ${Math.max(1, 9 - Math.floor(s.nguyVe / 11))} TRẠM`;
export const m8 = taoMan({
  so: 8, ten: 'Chuyến xe buýt cuối', chinh: 'vy', nhac: 'nhac_khuya', hoi: 'Ma với tăng ca, cái nào đáng sợ hơn?', tde: ['Hú hồn... khoan đã!', 'Chào nhân viên mới!'], ket: [['b5', 'Bác tài'], ['a4', 'Tối nay tăng ca']],
  giong: { vy: [270, 'sawtooth', .09], chi: [190, 'sawtooth', .16], anh: [130, 'sawtooth', .15], tai: [92, 'triangle', .19] }, mau: { chi: '#e3e6ea', anh: '#e3e6ea', tai: '#cfd8d6' },
  vai: { tai: { s: 'b4', x: 285, y: 1240, k: .84, z: 2 }, anh: { s: 'b3', x: 660, y: 1330, k: .86, z: 4, bong: 1 }, chi: { s: 'b0', x: 905, y: 1600, k: 1.32, z: 6, bong: 1 }, vy: { s: 'a0', x: 330, y: 1640, k: 1.5, z: 8, bong: 1 } },
  noi: { may: [715, 880, 130, 180] },
  mon: { chuong: { s: 'c5', x: 190, y: 820, k: .5, cham: 1, z: 3 }, phan: { s: 'c0', x: 95, y: 1805, k: .56 }, ve: { s: 'c1', x: 270, y: 1825, k: .55 }, tai: { s: 'c3', x: 440, y: 1815, k: .55 }, toi: { s: 'c6', x: 600, y: 1815, k: .54 }, anh: { s: 'c7', x: 775, y: 1825, k: .55, cham: 1 }, snack: { s: 'c8', x: 965, y: 1805, k: .56 }, dt: { s: 'c4', x: 560, y: 1600, k: .55, an: 1, rungNhe: 1 } },
  buoc: [
    { k: 'phan', den: 'v:vy', viec: 'danh', dung: 1, goi: 'Mặt ai cũng trắng bệch. Mình cũng phải trắng!' },
    { k: 've', den: 'may', viec: 'soat', dung: 1, can: 'danh', chua: ['vy', 'Mặt hồng hào vầy lên đó là lộ liền!'], goi: 'Phải soát vé như người ta!' },
    { k: 'tai', den: 'm:dt', viec: 'cam', dung: 1, can: 'soat', chua: ['vy', 'Có gì đâu mà nghe.'], goi: 'Điện thoại reo! Cắm tai nghe lẹ!' },
    { k: 'chuong', viec: 'xuong', dung: 1, giu: 1, can: 'cam', chua: ['vy', 'Chưa được, cả xe đang nhìn kìa!'], goi: 'Bấm chuông xuống xe thôi!' },
    { k: 'toi', den: 'v:anh', viec: 'nhai' }, { k: 'anh', viec: 'chup', giu: 1 }, { k: 'snack', den: 'v:vy', viec: 'an' },
  ],
  nham: { 've>v:chi': ['chi', 'Vé ai... nấy giữ...'], 'phan>v:chi': ['chi', 'Chị trắng... sẵn rồi...'], 'toi>v:chi': ['chi', 'Chị... ăn chay...'], 'toi>v:vy': ['vy', 'Tui đâu phải ma!'], 'snack>v:chi': ['chi', 'Chị... không đói...'], 'phan>v:anh': ['anh', 'Anh là... con trai mà...'] },
  ranh: [['vy', 'Sao kính xe... mờ hơi có mình mình?'], ['tai', 'Sắp... tới... rồi...']],
  bayQuay: 1,
  viec: {
    mo: { dai: 5.4, moc: [[0, { sfx: 's_gam_nhe', noi: ['vy', 'Khò... Hả? Tới đâu rồi?'] }], [2.4, { v: { vy: { s: 'a1', nhip: 'run' } }, noi: ['vy', 'Sao... không ai thở hết vậy?'], sfx: 's_ron_ren' }]] },
    danh: { dai: 4, moc: [[0, { v: { vy: { s: 'a1', nhip: '' } }, sfx: 's_viet' }], [1.4, { v: { vy: { s: 'a2' } }, noi: ['vy', 'Tui... cũng... vậy...'], sfx: 's_dung' }]] },
    soat: { dai: 4.6, moc: [[0, { sfx: 's_bip' }], [.6, { noi: ['tai', 'Ngồi... yên...'], sfx: 's_dung' }], [2.9, { them: ['dt'], sfx: 's_dien_thoai', v: { vy: { nhip: 'run' } } }], [3.2, { noi: ['vy', 'Chết rồi! Mẹ gọi!'] }]] },
    cam: { dai: 3.8, moc: [[0, { bot: ['dt'], v: { vy: { s: 'a3', nhip: '' } }, sfx: 's_cop' }], [.5, { noi: ['vy', 'Mẹ ơi... đừng gọi lúc này!'], sfx: 's_dung' }]] },
    xuong: { dai: 3.8, moc: [[0, { v: { vy: { s: 'a4', x: 300, k: 1.4 } }, sfx: 's_chuong' }], [.4, { noi: ['vy', 'Cho... cho con xuống!'] }], [1.3, { sfx: 's_phanh', rung: 1.4 }], [2.3, { toi: [.96, .1], sfx: 's_tut', am: '' }]] },
    nhai: { dai: 3.9, moc: [[0, { sfx: 's_cop' }], [.4, { v: { anh: { x: 640, k: 1, trong: .3 } }, noi: ['anh', 'Có bánh mì... không em?'], sfx: 's_nuot' }], [1.9, { nguy: 25, tim: -1, rung: .6, sfx: 's_sai' }], [3.6, { v: { anh: { x: 660, k: .86 } } }]] },
    chup: { dai: 4.2, moc: [[0, { sfx: 's_chup', fx: 'loe' }], [.4, { v: { chi: { s: 'b1' } }, sfx: 's_giat_minh', nguy: 25, tim: -1, rung: .7 }], [.9, { noi: ['chi', 'Chụp lại đi, chị nhắm mắt.'] }], [1.6, { sfx: 's_sai' }], [3.9, { v: { chi: { s: 'b0' } } }]] },
    an: { dai: 3.9, moc: [[0, { sfx: 's_da' }], [.4, { v: { vy: { nhip: 'run' }, anh: { x: 590, trong: .6 }, chi: { x: 830, trong: .6 } }, sfx: 's_nuot' }], [1, { noi: ['vy', 'Mời... mời mọi người?'], nguy: 25, tim: -1 }], [1.7, { sfx: 's_sai' }], [3.4, { v: { vy: { nhip: '' }, anh: { x: 660 }, chi: { x: 905 } } }]] },
    thang: { dai: 13.4, moc: [[0, { toi: [0, .5], sfx: 's_cong_tac', am: 'nhac_chu', v: { chi: { s: 'b2' }, vy: { s: 'a4', x: 330 } } }], [.7, { noi: ['chi', 'Ma cỏ gì em. Tụi chị tăng ca ba ngày thôi.'] }], [4.2, { v: { vy: { s: 'a5', k: 1.45, x: 430 } }, noi: ['vy', 'Trời ơi, hết hồn! Con cảm ơn bác tài!'] }], [7.2, { am: '', v: { vy: { lat: -1 } } }], [7.6, { cam: [330, 1080, 2, 1.2], sfx: 's_ron_ren' }], [8.6, { v: { tai: { s: 'b5', z: 7 }, vy: { x: 640 } }, sfx: 's_giat_minh', rung: .8 }], [9.4, { noi: ['tai', 'Ừ. Chỉ có tui... là không phải thôi.'] }]] },
    thua: { dai: 7.4, moc: [[0, { am: '', v: { vy: { s: 'a0' } }, toi: [1, 1], sfx: 's_ngay' }], [1.8, { toi: [1.6, .05], sfx: 's_ting' }], [1.9, { toi: [0, .8], am: 'nhac_chu', v: { chi: { s: 'b1', x: 830, trong: .01 }, anh: { x: 600, k: 1, trong: .01 }, vy: { s: 'a1', x: 320, trong: .01 } } }], [2.6, { noi: ['chi', 'Nhân viên mới hả? Tối nay tăng ca nha!'] }], [5.2, { v: { vy: { s: 'a4', k: 1.5 } }, noi: ['vy', 'THÀ GẶP MA CÒN HƠN!'], rung: 1, sfx: 's_giat_minh' }]] },
  },
  sau: (g, s, A, { chu, S }) => { const c = tram(s); g.save(); g.beginPath(); g.rect(290, 474, 495, 90); g.clip(); chu(g, c, 538, 522, c.length > 15 ? 36 : 46, '#ffae3b', '#000', 0); g.restore(); if (!s.ket) { g.save(); g.translate(0, S(s.t * 9) * 1.2); g.restore(); } },
});
// ===== Màn 9 =====
const KIEU = '400 {}px Bungee,sans-serif', CHU9 = ['TRẢ', 'CHỖ', 'CHO', 'TÔI'];
export const m9 = taoMan({
  so: 9, ten: 'Người trong gương', chinh: 'my', nhac: 'nhac_lanh', hoi: 'Bạn có thấy cái đồng hồ chạy ngược không?', tde: ['Ai mới là cái bóng?', 'Đổi chỗ rồi nha!'], ket: [['b5', 'Vậy tui là ai?'], ['a5', 'Bị nhốt trong gương']],
  giong: { my: [255, 'sawtooth', .095], bong: [235, 'triangle', .13], that: [255, 'sawtooth', .095] }, mau: { bong: '#d6e2f2', that: '#fff6dc' }, cho: { toi: [540, 1080] },
  vai: { bong: { s: 'b0', x: 800, y: 1500, k: 1.55, lat: -1, z: 3, cat: [543, 397, 490, 1105] }, that: { s: 'b5', x: 760, y: 1660, k: 1.5, mo: 0, z: 9, bong: 1, lat: -1 }, my: { s: 'a0', x: 330, y: 1690, k: 1.52, z: 9, bong: 1 } },
  noi: { guong: [510, 370, 550, 1160] },
  mon: { son: { s: 'c0', x: 90, y: 1805, k: .56 }, soi: { s: 'c1', x: 250, y: 1800, k: .52 }, keo: { s: 'c2', x: 420, y: 1820, k: .56 }, khan: { s: 'c3', x: 600, y: 1800, k: .56 }, bua: { s: 'c4', x: 785, y: 1805, k: .56 }, nen: { s: 'c5', x: 965, y: 1795, k: .55 } },
  buoc: [
    { k: 'son', den: 'guong', viec: 'viet', dung: 1, goi: 'Viết lên gương hỏi nó muốn gì!' },
    { k: 'soi', den: 'guong', viec: 'doc', dung: 1, can: 'viet', chua: ['my', 'Gương mà soi gương chi trời?'], goi: 'Chữ bị ngược. Lấy gương nhỏ soi lại!' },
    { k: 'keo', den: 'guong', viec: 'dan', dung: 1, can: 'doc', chua: ['my', 'Khoan, phải biết nó muốn gì đã.'], goi: 'Vết nứt dài ra kìa, dán lại lẹ!' },
    { k: 'khan', den: 'guong', viec: 'phu', dung: 1, can: 'dan', chua: ['my', 'Nó đang đẩy mạnh quá, phủ không nổi!'], goi: 'Phủ kín gương lại là xong!' },
    { k: 'bua', den: 'guong', viec: 'dap' }, { k: 'nen', den: 'guong', viec: 'chieu' },
  ],
  nham: { 'son>v:my': ['my', 'Giờ này còn điệu gì nữa!'], 'khan>v:my': ['my', 'Trùm mình thì nó vẫn đứng đó.'], 'bua>v:my': ['my', 'Đập ai? Đập tui hả?'], 'nen>v:my': ['my', 'Nóng! Nóng!'] },
  ranh: [['bong', 'Cô... mệt chưa?'], ['my', 'Nó chớp mắt... trước mình!']],
  viec: {
    mo: { dai: 5.4, moc: [[0, { noi: ['my', 'Mình đâu có cười... sao nó cười?'] }], [2.8, { sfx: ['s_go_cua', 's_ron_ren'], rung: .4 }], [3.1, { noi: ['bong', 'Cho tôi ra...'] }]] },
    viet: { dai: 4.6, moc: [[0, { v: { my: { s: 'a1' } }, sfx: 's_viet' }], [1, { v: { bong: { s: 'b1', lat: 1 } }, fx: 'chu', sfx: 's_viet' }], [2.3, { noi: ['my', 'Nó... viết trả lời kìa!'], sfx: 's_dung' }], [4.3, { v: { my: { s: 'a0' } } }]] },
    doc: { dai: 4.6, moc: [[0, { v: { my: { s: 'a2' } }, fx: 'soi', sfx: 's_ting' }], [1.1, { noi: ['my', 'TRẢ... CHỖ... CHO... TÔI?'], sfx: 's_ken_tram' }], [2, { sfx: 's_dung' }], [4.2, { v: { my: { s: 'a0' } } }]] },
    dan: { dai: 4.2, moc: [[0, { v: { my: { s: 'a3' } }, sfx: 's_bang_keo' }], [.6, { fx: 'keo', nguy: -30, sfx: 's_dung', v: { bong: { s: 'b3', lat: 1, nhip: 'run' } } }], [1.1, { noi: ['bong', 'Đừng! Cô không hiểu đâu!'], sfx: 's_go_cua', rung: .6 }], [3.8, { v: { my: { s: 'a0' }, bong: { s: 'b2', lat: 1 } } }]] },
    phu: { dai: 3.6, moc: [[0, { v: { my: { s: 'a4' } }, sfx: 's_rau' }], [.7, { fx: 'khan', sfx: 's_tha' }], [1.3, { v: { my: { s: 'a0' } }, sfx: 's_dung', am: '' }], [1.6, { noi: ['my', 'Xong! Nó hết ra được rồi.'] }]] },
    dap: { dai: 4.2, moc: [[0, { sfx: 's_nut_kinh', nguy: 34, rung: 1.2, tim: -1 }], [.5, { v: { bong: { s: 'b0', x: 720, k: 1.75, trong: .4 } }, sfx: 's_giat_minh' }], [.9, { noi: ['my', 'Lộn rồi! Đập là mở cửa cho nó!'], sfx: 's_sai' }], [3.8, { v: { bong: { x: 800, k: 1.55 } } }]] },
    chieu: { dai: 4.2, moc: [[0, { sfx: 's_lua', fx: 'nen' }], [.7, { sfx: 's_cuoi_ma' }], [1.1, { noi: ['my', 'Sao đông dữ vậy?!'], nguy: 34, tim: -1, rung: .8 }], [2, { sfx: 's_sai' }]] },
    thang: { dai: 13.6, moc: [[0, { sfx: 's_chop', fx: 'chop' }], [.9, { toi: [.93, 2.6], sfx: 's_tut', v: { my: { s: 'a5', nhip: 'run' } } }], [1.4, { noi: ['my', 'Ủa... sao bên mình tối dần vậy?'] }], [4.6, { toi: [1, .1], v: { my: { mo: 0, trong: .05 } } }], [5, { co: 'lat_nen', v: { bong: { mo: 0, trong: .01 }, that: { mo: 1, trong: .01 } } }], [5.1, { toi: [0, .6], sfx: 's_cong_tac', am: 'nhac_chu' }], [5.9, { sfx: 's_khoa', noi: ['that', 'Yên rồi. Nó hết ra được rồi.'] }], [8.8, { toi: [1, .8], am: '' }], [10, { noi: ['toi', 'Khoan... vậy tui... là BÓNG hả?'], sfx: 's_ken_tram' }]] },
    thua: { dai: 8, moc: [[0, { am: '', sfx: 's_nut_kinh', rung: 1.4, v: { bong: { s: 'b4', lat: 1, x: 660, cat: null, z: 10, trong: .3 } } }], [.6, { toi: [1.8, .15], sfx: 's_boom' }], [.9, { toi: [0, .6], fx: 'lanh', v: { my: { s: 'a5', x: 800, y: 1500, k: 1.5, z: 3, cat: [543, 397, 490, 1105], bong: 0, trong: .01 }, bong: { s: 'b0', lat: 1, x: 320, y: 1690, k: 1.52, bong: 1, trong: .01 } } }], [1.8, { noi: ['bong', 'Sáu giờ sáng đánh răng nha.'] }], [4, { v: { bong: { s: 'b5', lat: 1 } }, noi: ['bong', 'Tôi làm gì, cô làm y vậy đó!'], sfx: 's_ron_ren' }], [6, { v: { my: { s: 'a1', lat: -1 } }, sfx: 's_ren' }]] },
  },
  sau: (g, s, A, { S, PI, vat, em }) => {
    const lat = s.co.lat_nen, t = s.t, cx = lat ? 1080 - 410 : 410; g.save(); g.translate(cx, 548); g.lineCap = 'round'; const q = (lat ? 1 : -1) * t * 2.4; for (const [a, l, w] of [[q / 12 - .9, 34, 9], [q, 50, 6]]) { g.save(); g.rotate(a); g.strokeStyle = '#3a2418'; g.lineWidth = w; g.beginPath(); g.moveTo(0, 6); g.lineTo(0, -l); g.stroke(); g.restore(); } g.fillStyle = '#3a2418'; g.beginPath(); g.arc(0, 0, 7, 0, 7); g.fill(); g.restore();
    const f = t - (s.fx.nen ?? -9); if (f < 3.6) { g.save(); g.beginPath(); g.rect(543, 397, 490, 1105); g.clip(); for (let i = 7; i > 0; i--) { g.globalAlpha = em(f * 2 - i * .1) * em((3.6 - f) * 3) * (.75 - i * .07); vat(g, A.b0, 790 + (i % 2 ? 1 : -1) * i * 34, 1130 - i * 42, 1.35 - i * .13, .12 * S(t * 1.5), -1); } g.restore(); }
  },
  lop: [[4, (g, s, A, { S, chu, em }) => { // mặt gương: ánh xanh, chữ viết ngược, vết nứt, băng keo, khăn phủ
    const t = s.t, lat = s.co.lat_nen; g.save(); if (lat) { g.translate(1080, 0); g.scale(-1, 1); } g.save(); g.beginPath(); g.rect(543, 397, 490, 1105); g.clip(); g.fillStyle = 'rgba(120,150,200,.2)'; g.fillRect(543, 397, 490, 1105);
    const f = t - (s.fx.chu ?? 1e9); if (f > 0 && !s.ket) CHU9.forEach((c, i) => { const p = em((f - i * .28) * 4); if (p <= 0) return; g.save(); g.globalAlpha = p; g.translate(870 - (i % 2) * 175, 520 + (i >> 1) * 120); g.rotate(-.06); g.scale(-1, 1); chu(g, c, 0, 0, 74, '#d3283a', '#5c0f1c', 5, KIEU); g.restore(); });
    const n = s.fx.lanh ? 0 : Math.max(0, s.nguyVe) / 100, nhanh = [[1000, 410, -1, 1.25], [1015, 520, -1.15, .75], [900, 470, .2, 1.5], [860, 640, -.7, .9]]; g.lineCap = g.lineJoin = 'round'; for (const [m, w] of [['rgba(20,24,40,.75)', 6], ['rgba(235,245,255,.85)', 2.4]]) { g.strokeStyle = m; g.lineWidth = w; nhanh.forEach(([x, y, dx, dy], j) => { g.beginPath(); g.moveTo(x, y); const c = Math.floor(n * 13) - j * 2; for (let i = 1; i <= c; i++) g.lineTo(x + dx * i * 44 + S(i * 2.7 + j) * 24, y + dy * i * 50 + S(i * 1.9 + j * 3) * 18); g.stroke(); }); }
    if (s.fx.keo && s.ket !== 'thua') for (const [x, y, a, l] of [[940, 500, .8, 250], [880, 640, -.5, 230], [800, 800, .3, 210]]) { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = 'rgba(86,132,190,.92)'; g.strokeStyle = '#2a3550'; g.lineWidth = 4; g.fillRect(-l / 2, -24, l, 48); g.strokeRect(-l / 2, -24, l, 48); g.restore(); } g.restore();
    const k = t - (s.fx.khan ?? 1e9); if (k > 0) { const p = em(k * 2), im = A.c3; g.drawImage(im, 480, 340 - 1200 * (1 - p), 615, 1215); } g.restore(); }],
    [70, (g, s, A, { em, MUC, chu, vat }) => { const f = s.t - (s.fx.soi ?? 1e9); if (f < 0 || f > 4.2) return; const p = em(f * 4) * em((4.2 - f) * 5); g.save(); g.translate(770, 900); g.scale(p, p); vat(g, A.c1, 0, 110, 2.5); CHU9.forEach((c, i) => chu(g, c, (i % 2 ? 1 : -1) * 74, -78 + (i >> 1) * 82, 54, '#d3283a', '#fff', 9, KIEU)); g.restore(); }]],
});
// ===== Màn 10 =====
const O = (n) => { const i = n - 1, c = i % 3, h = i / 3 | 0; return [[100, 402, 703][c], [415, 665, 912, 1158][h], 276, 236]; };
export const m10 = taoMan({
  so: 10, ten: 'Ca đêm ở nhà xác', chinh: 'chu', nhac: 'nhac_lanh', hoi: 'Bạn phát hiện chú Năm là ma từ lúc nào?', tde: ['Hết ca rồi!', 'Có mặt!'], ket: [['b2', 'Cỡ hai mươi tám'], ['a5', 'Điểm danh']],
  giong: { chu: [112, 'sawtooth', .115], tu: [420, 'triangle', .13], ca: [300, 'triangle', .1], kho: [560, 'triangle', .088] }, mau: { tu: '#d8eef2', ca: '#d8eef2', kho: '#e2fbf6' }, cho: { tu: [240, 1190], ca: [540, 640] },
  vai: { trong: { s: 'b0', x: 238, y: 1392, k: .62, mo: 0, z: 3, cat: O(10), nhip: 'run' }, tay: { s: 'b3', x: 250, y: 1392, k: .7, mo: 0, z: 4, cat: O(10) }, men: { s: 'b4', x: 238, y: 1392, k: .62, mo: 0, z: 4, cat: O(10) }, kho: { s: 'b1', x: 250, y: 1700, k: 1.3, mo: 0, z: 8, bong: 1 }, chu: { s: 'a0', x: 810, y: 1730, k: 1.52, z: 9 } },
  noi: { tu: [84, 1140, 310, 270] },
  mon: { lanh: { s: 'c7', x: 1025, y: 610, k: .32, cham: 1, z: 1 }, khoa: { s: 'c5', x: 318, y: 1330, k: .27, z: 2, cham: 1 }, so: { s: 'c0', x: 95, y: 1805, k: .56 }, ong: { s: 'c2', x: 265, y: 1800, k: .56 }, men: { s: 'c3', x: 440, y: 1815, k: .56 }, chia: { s: 'c4', x: 610, y: 1810, k: .56 }, goi: { s: 'c8', x: 790, y: 1840, k: .5 }, nhang: { s: 'c6', x: 985, y: 1795, k: .55 } },
  buoc: [
    { k: 'so', den: 'v:chu', viec: 'lat', dung: 1, goi: 'Coi sổ trực, tủ số 10 có ai không.' },
    { k: 'ong', den: 'tu', viec: 'nghe', dung: 1, can: 'lat', chua: ['chu', 'Coi sổ trước cho đúng quy trình.'], goi: 'Lấy ống nghe áp vô tủ thử.' },
    { k: 'men', den: 'tu', viec: 'dua', dung: 1, can: 'nghe', chua: ['chu', 'Chưa biết ai trong đó mà đưa mền.'], goi: 'Nó kêu lạnh. Đưa cái mền đi.' },
    { k: 'chia', den: 'tu', viec: 'mo_tu', dung: 1, can: 'dua', chua: ['chu', 'Chưa biết ai trong đó, mở sao được.'], goi: 'Mở tủ cho nó ra.' },
    { k: 'nhang', den: 'tu', viec: 'dot' }, { k: 'lanh', viec: 'tuyet', giu: 1 },
  ],
  nham: { 'men>v:chu': ['chu', 'Tui đâu có biết lạnh.'], 'goi>tu': ['tu', 'Cho xin cái mền trước...'], 'goi>v:chu': ['chu', 'Chưa tới giờ ngủ.'], 'ong>v:chu': ['chu', 'Tim tui... thôi khỏi nghe.'], 'nhang>v:chu': ['chu', 'Thơm đó. Mà để lát.'], 'chia>v:chu': ['chu', 'Tui đâu có khoá.'] },
  ranh: [['tu', 'Có ai... ngoài đó không?'], ['chu', 'Ba mươi năm trực, tủ này chưa gõ bao giờ.']],
  viec: {
    mo: { dai: 5.2, moc: [[0, { sfx: 's_go_tu', fx: 'go' }], [1.2, { noi: ['chu', 'Tủ số 10... hôm nay để trống mà?'] }], [3.9, { sfx: 's_go_tu', fx: 'go' }]] },
    lat: { dai: 4, moc: [[0, { v: { chu: { s: 'a1' } }, sfx: 's_giay' }], [.6, { noi: ['chu', 'Trống trơn. Vậy ai gõ?'], sfx: 's_dung' }], [2.3, { sfx: 's_go_tu', fx: 'go' }], [3.7, { v: { chu: { s: 'a0' } } }]] },
    nghe: { dai: 4.4, moc: [[0, { v: { chu: { s: 'a2', lat: -1, x: 590, trong: .6 } }, sfx: 's_tim', cam: [400, 1300, 1.5, .8] }], [1.4, { noi: ['tu', 'Lạnh... lạnh quá...'], sfx: 's_ron_ren' }], [2, { sfx: 's_dung' }], [3.8, { cam: [540, 960, 1, .5], v: { chu: { s: 'a0', lat: 1, x: 810 } } }]] },
    dua: { dai: 4.2, moc: [[0, { v: { chu: { s: 'a3', lat: -1, x: 610 } }, sfx: 's_rau' }], [.7, { fx: 'he', v: { men: { mo: 1, trong: .1 } }, sfx: 's_tha' }], [1.5, { v: { men: { y: 1640, trong: .3 } }, sfx: 's_dung' }], [1.8, { fx: 'dong', noi: ['tu', 'Có gối không chú?'] }], [3.8, { v: { chu: { s: 'a0', lat: 1, x: 810 } } }]] },
    mo_tu: { dai: 4, moc: [[0, { v: { chu: { s: 'a4', lat: -1, x: 580 } }, bot: ['khoa'], sfx: 's_khoa' }], [.9, { fx: 'mo10', sfx: ['s_cua', 's_gio'] }], [1.3, { noi: ['chu', 'Ra đi. Tui đợi nãy giờ.'] }], [2, { v: { trong: { mo: 1, trong: 1 } }, sfx: 's_ken_tram', am: '' }]] },
    dot: { dai: 4.8, moc: [[0, { sfx: 's_lua', fx: 'khoi' }], [1, { sfx: 's_hat_xi', fx: 'gohet', rung: 1, nguy: 34, tim: -1 }], [1.3, { noi: ['ca', 'HẮT XÌ!'] }], [2.8, { noi: ['chu', 'Cơm muối!'], sfx: 's_sai' }]] },
    tuyet: { dai: 4.2, moc: [[0, { sfx: ['s_bip', 's_gio'], fx: 'tuyet' }], [.9, { noi: ['tu', 'Đã nói LẠNH mà!'], fx: 'go' }], [1.3, { nguy: 34, tim: -1, rung: .8, sfx: ['s_sai', 's_go_tu'] }]] },
    thang: { dai: 15.2, moc: [[0, { v: { trong: { mo: 0, trong: .2 }, kho: { mo: 1, trong: .3 }, chu: { s: 'a0', lat: 1, x: 810 } }, sfx: 's_xuong', am: 'nhac_chu' }], [.6, { noi: ['kho', 'Chú ơi, có cái chân nào dư, cỡ hai mươi tám không?'] }], [4.4, { noi: ['chu', 'Bên trái hay bên phải?'] }], [6.6, { v: { kho: { s: 'b2', x: 290 } }, cam: [500, 1330, 1.45, .8] }], [7.1, { noi: ['kho', 'Ủa, tủ 11 ghi tên chú nè?'], am: '', sfx: 's_ron_ren' }], [9.6, { cam: [543, 1230, 2.8, 1], sfx: 's_ken_tram' }], [11.2, { cam: [700, 1250, 1.35, .7], v: { chu: { mo: .55, trong: 1.4 } } }], [11.7, { noi: ['chu', 'Ừ. Chú ngủ ở đó.'], sfx: 's_giat_minh' }]] },
    thua: { dai: 7, moc: [[0, { am: '', sfx: 's_boom', rung: 1.4, fx: 'mohet' }], [.5, { sfx: 's_giat_minh' }], [1, { noi: ['ca', 'Chú Năm ơi! Điểm danh!'] }], [3.3, { v: { chu: { s: 'a5', x: 760, k: 1.6 } }, sfx: 's_rau', am: 'nhac_chu' }], [3.9, { noi: ['chu', 'Rồi rồi... có mặt.'] }]] },
  },
  sau: (g, s, A, { S, chu, em, vat }) => {
    const t = s.t, go = t - (s.fx.go ?? -9), het = t - (s.fx.gohet ?? -9), mo10 = s.fx.mo10 ? em((t - s.fx.mo10) * 1.6) : 0, mohet = s.fx.mohet ? em((t - s.fx.mohet) * 2.2) : 0, he = s.fx.he && !s.fx.dong ? em((t - s.fx.he) * 6) : s.fx.dong ? 1 - em((t - s.fx.dong) * 5) : 0, im = A.nen, r = im.width / 1080;
    for (let n = 1; n <= 12; n++) {
      const [x, y, w, h] = O(n), lac = (n === 10 && go < .75) || het < .9 ? S(t * 62 + n) * 5 : 0, p = n === 10 ? Math.max(mo10, mohet, he) : (n === 11 && !s.ket) ? 0 : [2, 4, 6, 9, 11, 12].includes(n) ? mohet : 0; if (lac) g.drawImage(im, x * r, y * r, w * r, h * r, x + lac, y - Math.abs(lac) * .4, w, h);
      if (p > 0) { g.fillStyle = '#0d0f16'; g.fillRect(x, y, w, h); const q = g.createLinearGradient(0, y, 0, y + h); q.addColorStop(0, 'rgba(120,180,190,0)'); q.addColorStop(1, 'rgba(150,205,215,.35)'); g.fillStyle = q; g.fillRect(x, y, w, h); if (mohet && n !== 10) { g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); vat(g, A.b5, x + w / 2, y + h - 95 * p + 20, .72, .16 * S(t * 7 + n)); g.restore(); } if (p < 1) { const d = w * (1 - p * .92); g.drawImage(im, x * r, y * r, w * r, h * r, x + w - d, y, d, h); } }
      if (p < .5) chu(g, n === 11 ? (s.ket === 'thang' && t - s.viec.t0 > 6.5 ? 'CHÚ NĂM' : '11') : String(n), x + 140 + lac, y + (n < 4 ? 53 : n < 7 ? 48 : 49), n === 11 && s.ket === 'thang' && t - s.viec.t0 > 6.5 ? 19 : 32, '#3a2a22', '#000', 0);
    }
    if (mohet) { g.save(); g.beginPath(); g.rect(...O(10)); g.clip(); vat(g, A.b5, 238, 1320, .72, .16 * S(t * 7)); g.restore(); }
  },
  lop: [[60, (g, s, A, { S, em }) => { const t = s.t, f = t - (s.fx.tuyet ?? -9); if (f < 4) { g.fillStyle = '#fff'; for (let i = 0; i < 90; i++) { g.globalAlpha = em(f * 2) * em((4 - f)); g.beginPath(); g.arc((i * 137 + S(t + i) * 30) % 1080, (i * 211 + t * (240 + i % 5 * 40)) % 1920, 4 + i % 4 * 2, 0, 7); g.fill(); } g.globalAlpha = 1; }
    const k = t - (s.fx.khoi ?? -9); if (k < 2.4) for (let i = 0; i < 9; i++) { const u = (k * .5 + i / 9) % 1; g.fillStyle = `rgba(225,225,235,${.28 * (1 - u) * em((2.4 - k) * 2)})`; g.beginPath(); g.arc(240 + S(i * 2 + t) * 60 * u, 1330 - u * 520, 26 + u * 80, 0, 7); g.fill(); } }],
    [2.5, (g, s, A, { S }) => { if (!s.fx.mo10 || s.ket === 'thua') return; for (let i = 0; i < 7; i++) { const u = (s.t * .28 + i / 7) % 1; g.fillStyle = `rgba(205,228,232,${.24 * (1 - u)})`; g.beginPath(); g.arc(240 + (i - 3) * 40 * (1 + u * 2), 1400 + u * 200, 40 + u * 70, 0, 7); g.fill(); } }]],
});
