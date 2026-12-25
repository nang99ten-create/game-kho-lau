// Màn 1: Bà Nghe trong tủ. Bà không có mắt, bà chỉ nghe.
import { taoMan } from './may.js';
const S = Math.sin, PI = Math.PI, em = (p) => { p = Math.min(1, Math.max(0, p)); return p * p * (3 - 2 * p); };
const KINH = [[723, 338, 98, 373], [863, 338, 96, 373]]; // hai ô kính cửa sổ
const TIN = 'Bin ngủ với mẹ bên ngoại rồi. Con ở nhà một mình, nhớ khoá cửa nha.';
// Bà Nghe đứng đâu lúc rảnh: x_... là việc đã làm xong, n là thanh "Bà nghe thấy" (0 tới 100). Càng cao bà càng bò tới gần.
function baO(n, s) {
  const c = s.co, p = n / 100;
  if (c.x_hop) return n < 62 ? { s: 'd5', x: 214, y: 1352, k: .66, lat: 1, z: 2 } : { s: 'd0', x: 232 + p * 40, y: 1392 + p * 30, k: .86, lat: 1, z: 6 };
  if (c.x_vo) return n < 52 ? { s: 'd2', x: 812 - p * 40, y: 1650, k: .86, lat: 1, z: 6 } : { s: 'd2', x: 850 - p * 90, y: 1660 + p * 20, k: .9 + p * .1, lat: -1, z: 6 };
  if (c.x_mua) return n < 48 ? { s: 'd4', x: 268, y: 1540, k: .98, lat: 1, z: 6 } : { s: 'd0', x: 262 + p * 70, y: 1546, k: 1, lat: 1, z: 6 };
  if (c.x_goi) return n < 62 ? { s: 'd0', x: 262 + p * 60, y: 1540, k: 1, lat: 1, z: 6 } : { s: 'd2', x: 330 + p * 100, y: 1610 + p * 30, k: .88 + p * .1, lat: 1, z: 6 };
  return { s: 'd0', x: 214 + p * 100, y: 1382 + p * 110, k: .8 + p * .16, lat: 1, z: 6 };
}
// chỗ bà chồm ra khi nghe tiếng động
const CHOM = (s) => ({ s: 'd3', lat: 1, z: 8, trong: .16, ...(s.co.x_hop ? { x: 330, y: 1640, k: 1.18 } : s.co.x_vo ? { x: 700, y: 1700, k: 1.2 } : s.co.x_goi ? { x: 430, y: 1660, k: 1.22 } : { x: 330, y: 1600, k: 1.14 }) });
export const m1 = taoMan({
  so: 1, dem: 21, ten: 'Bà Nghe trong tủ', chinh: 'vy', thanh: 'Bà nghe thấy', toNhac: 0,
  hinh: ['nen', 'truoc', 'a1', 'a3', 'a4', 'a5', 'v0', 'b0', 'b4', 'n0', 'n1', 'd0', 'd1', 'd2', 'd3', 'd4', 'd5', 'c0', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8', 't0', 't1', 't2', 'w0', 'w1', 'thang', 'thua', 'hu_ba', 'hu_bin'],
  hoi: 'Mẹ nói Bin đang ở nhà ngoại. Vậy ai đang ngồi cạnh Vy?', tde: ['Một nhịp tim', 'Nghe thấy rồi'], ket: [['thang', 'Một nhịp tim'], ['thua', 'Nghe thấy rồi']],
  mau: { ba: ['#1d1214', '#f1dcc3', '#6d2a25'], gau: ['#3a2417', '#ffd9a0', '#7a4c2c'], bin: ['#e9f0f2', '#1a2226', '#1a2226'] }, khongBong: ['me'],
  giong: { vy: [520, 'triangle', .085], bin: [430, 'triangle', .11], ba: [150, 'sawtooth', .15], gau: [620, 'triangle', .1], me: [420, 'triangle', .09] },
  vai: {
    cs: { s: 'w0', x: 840, y: 778, k: .525, z: 1, nhip: 'im' }, tu: { s: 't0', x: 214, y: 1430, k: .831, z: 1.2, nhip: 'im' },
    ba: { s: 'd0', x: 214, y: 1382, k: .8, z: 2, mo: 0, bong: 0, dau: .93, mieng: 60 },
    vy: { s: 'v0', x: 671.9, y: 1531, k: .625, z: 2.4, dau: .86, mieng: -60 }, bin: { s: 'n0', x: 909.4, y: 1542.5, k: .625, z: 2.6, dau: .93, mieng: -30 },
    dh: { s: 'c0', x: 464, y: 1012, k: .42, z: 3.4, nhip: 'run' },
  },
  noi: { tu: [0, 560, 436, 870], dh: [370, 820, 190, 210] },
  theo: { ba: baO },
  mon: {
    cuaso: { x: 840, y: 540, k: 1, cham: 1, r: 250 },
    gau: { s: 'c7', x: 118, y: 352, k: .4 }, bi: { s: 'c8', x: 292, y: 354, k: .41 }, hop: { s: 'c3', x: 462, y: 358, k: .43 },
    goi: { s: 'c1', x: 860, y: 965, k: .52 },
    den: { s: 'c5', x: 146, y: 1800, k: .52 }, dt: { s: 'c6', x: 402, y: 1796, k: .46 }, du: { s: 'c4', x: 664, y: 1792, k: .5, ro: 1 }, vo: { s: 'c2', x: 930, y: 1794, k: .5 },
  },
  buoc: [
    { k: 'goi', den: 'dh', viec: 'goi', dung: 1, goi: 'Đồng hồ sắp reo kìa! Bịt nó lại!' },
    { k: 'cuaso', viec: 'mua', dung: 1, can: 'goi', chua: ['vy', 'Khoan, đồng hồ sắp reo!'], goi: 'Phòng im quá. Cần tiếng gì đó che bước chân.' },
    { k: 'vo', den: 'v:vy', viec: 'vo', dung: 1, can: 'mua', chua: ['vy', 'Im quá, bà nghe cả tiếng thở!'], goi: 'Chân trần là sàn kêu cót két liền.' },
    { k: 'hop', den: 'tu', viec: 'hop', dung: 1, can: 'vo', chua: ['vy', 'Chân trần sao ra đó được!'], goi: 'Bà mê tiếng nhạc. Dụ bà về chỗ cũ!' },
    { k: 'du', den: 'tu', viec: 'du', dung: 1, can: 'hop', chua: (s) => ['vy', s.co.x_goi ? 'Bà còn ở ngoài, khoá tủ làm gì?' : 'Bà thò đầu ra rồi, đóng không được!'], goi: 'Mau lên, chặn cửa lại!' },
    { k: 'den', den: 'v:ba', viec: 'den' }, { k: 'dt', den: 'v:vy', viec: 'dt' }, { k: 'gau', den: 'v:bin', viec: 'gau' }, { k: 'bi', den: 'v:ba', viec: 'bi' }, { k: 'bi', den: 'tu', viec: 'bi' }, { k: 'den', den: 'tu', viec: 'den' },
  ],
  bayQuay: 1,
  nham: {
    'vo>v:bin': ['bin', 'Em không cần. Em đi đâu có tiếng.'], 'den>v:bin': ['vy', 'Ủa... bóng của em đâu rồi, Bin?'], 'hop>v:vy': ['vy', 'Đừng mở ở đây, bà tới liền!'],
    'du>v:ba': ['vy', 'Đánh bà là bà biết mình ở đâu!'], 'goi>v:vy': ['vy', 'Giờ này mà ngủ gì nữa!'], 'dt>v:bin': ['bin', 'Em gọi rồi. Không ai bắt máy hết.'],
  },
  ranh: [['vy', 'Thở nhẹ thôi Bin.'], ['bin', 'Chị ơi, sao bà không nghe thấy em?'], ['vy', 'Tay em lạnh ngắt vậy Bin?'], ['bin', 'Bà nghe thấy tim chị đó.']],
  viec: {
    mo: {
      dai: 12.6, moc: [
        [0, { cam: [560, 1230, 1.5, .01], toi: [1, .01] }], [.2, { toi: [0, 1.4] }],
        [.9, { cam: [330, 1010, 1.55, 1.6] }], [1.5, { v: { tu: { nhip: 'lac' } }, sfx: 's_go3' }], [2.75, { v: { tu: { nhip: 'im' } } }],
        [3, { cam: [800, 1360, 1.75, .7] }], [3.4, { noi: ['bin', 'Chị ơi, trong tủ có người.'] }],
        [5.4, { cam: [300, 1000, 1.6, .8] }], [6.1, { v: { tu: { s: 't1' }, ba: { mo: 1, trong: 1.5 } }, sfx: ['s_cot_ket', 's_lanh'] }], [6.3, { fx: 'set' }], [6.45, { fx: 'set', sfx: 's_set' }],
        [8.3, { cam: [690, 1330, 1.6, .7], v: { vy: { s: 'a1', x: 768, y: 1540, k: .55, dau: .9, mieng: -180, trong: .01 } } }], [8.6, { noi: ['vy', 'Suỵt! Bà Nghe không có mắt. Bà chỉ nghe thôi!'] }],
        [11.6, { cam: [540, 960, 1, .9], v: { vy: { s: 'v0', x: 671.9, y: 1531, k: .625, dau: .86, mieng: -60, trong: .01 }, ba: { z: 6 } } }],
      ],
    },
    // ---- năm bước đúng
    goi: {
      dai: 4.6, moc: [
        [0, { v: { dh: { nhip: 'im' } }, sfx: ['s_goi', 's_reo_bit'], cam: [470, 960, 1.5, .5] }], [1.1, { noi: ['vy', 'Chút xíu nữa là xong đời.'] }],
        [2.6, { cam: [420, 1140, 1.18, .9], v: { ba: { x: 262, y: 1540, k: 1, trong: 1.7, z: 6 } }, sfx: 's_san1' }], [3.5, { sfx: 's_san2', rung: .25 }], [4.3, { cam: [540, 960, 1, .8], nguy: -10 }],
      ],
    },
    mua: {
      dai: 4.8, moc: [
        [0, { v: { cs: { s: 'w1' } }, sfx: 's_mo_cs', cam: [760, 760, 1.25, .5] }], [.35, { fx: 'set' }], [.5, { fx: 'set', sfx: 's_set', rung: .5 }], [.8, { noi: ['vy', 'Mưa nữa đi! To nữa lên!'] }],
        [2.4, { cam: [300, 1150, 1.4, .7], v: { ba: { s: 'd4', x: 268, y: 1540, k: .98, trong: .3 } }, sfx: 's_ren' }], [3.6, { fx: 'set', nguy: -26 }], [4.2, { cam: [540, 960, 1, .8] }],
      ],
    },
    vo: { // chỉ còn tiếng tim. Bà bò ngang, Vy lách qua phía trước
      dai: 6.6, moc: [
        [0, { co: 'im_het', sfx: 's_vai', cam: [560, 1400, 1.4, .8] }], [.5, { v: { vy: { mo: 0, trong: .2 } } }], [.75, { v: { vy: { s: 'a3', x: 640, y: 1710, k: .62, z: 9, dau: .9, mieng: -110, bong: 1, trong: .01 } } }], [.8, { v: { vy: { mo: 1, trong: .25 }, ba: { s: 'd2', y: 1620, x: 300, k: .86, trong: .3 } }, sfx: 's_san1' }],
        [1.3, { v: { ba: { x: 812, y: 1650, trong: 4.4 } } }], [1.9, { v: { vy: { x: 452, y: 1716, trong: 3.2 } } }], [2.4, { sfx: 's_san3' }], [3.5, { noi: ['bin', 'Chị ơi, bà đi ngang em kìa!'], cam: [700, 1420, 1.55, .8] }], [4.6, { sfx: 's_tho' }],
        [6, { cam: [540, 960, 1, .9], nguy: -8, co: 'het_im' }],
      ],
    },
    hop: {
      dai: 8, moc: [
        [0, { sfx: 's_nap', cam: [300, 1200, 1.35, .6], co: 'ru' }], [1.2, { cam: [640, 1400, 1.4, .8], v: { ba: { lat: -1, trong: .01 } } }], [1.5, { noi: ['ba', 'À... ơi...'] }], [1.9, { v: { ba: { x: 640, y: 1690, k: .92, trong: 2 }, vy: { nhip: 'run' } }, sfx: 's_san2' }],
        [4.1, { sfx: 's_tho', cam: [540, 1400, 1.7, 1], rung: .2 }], [5.4, { cam: [340, 1230, 1.3, 1.2], v: { ba: { x: 260, y: 1500, k: .78, trong: 1.7 }, vy: { nhip: '' } }, sfx: 's_san3' }],
        [7.2, { v: { ba: { s: 'd5', lat: 1, x: 214, y: 1352, k: .66, z: 2, trong: .01 } }, co: 'om_hop', nguy: -30 }], [7.6, { cam: [540, 960, 1, .8] }],
      ],
    },
    du: {
      dai: 4.6, moc: [
        [0, { v: { tu: { s: 't2' }, ba: { mo: 0, trong: .01 } }, co: 'khoa', sfx: 's_sap', rung: 1, cam: [250, 1010, 1.45, .3] }], [1.1, { v: { tu: { nhip: 'lac' } }, sfx: 's_ram', rung: 1.2 }], [1.35, { v: { tu: { nhip: 'im' } } }],
        [1.9, { v: { tu: { nhip: 'lac' } }, sfx: 's_ram', rung: 1.4 }], [2.15, { v: { tu: { nhip: 'im' } } }], [2.7, { v: { tu: { nhip: 'lac' } }, sfx: 's_ram', rung: 1.8 }], [3, { v: { tu: { nhip: 'im' } }, co: 'het_ram' }], [3.7, { noi: ['vy', 'Nhốt được rồi!'], cam: [470, 1240, 1.3, .8] }],
      ],
    },
    // ---- bốn cái bẫy
    den: {
      dai: 5.6, moc: [
        [0, { co: 'roi', sfx: 's_cong_tac', toi: [.45, .4], v: { ba: { s: 'd1', trong: .3 } } }], [.9, { noi: ['vy', 'Bà... không có mắt thiệt!'] }], [2.7, { sfx: 's_chop', fx: 'chop' }],
        [3.3, { toi: [1, .08], co: 'roi_tat' }], [4, { hu: ['hu_ba', .95, 1.02, 1.5], sfx: 's_hu', rung: 2, tim: -1, nguy: 14 }], [4.95, { toi: [0, .5] }],
      ],
    },
    dt: {
      dai: 3.6, moc: [
        [0, { sfx: 's_tin', tin: ['Mẹ', '1 tin nhắn mới'], co: 'dt_sang' }], [.7, { sfx: 's_rung' }], [.9, { noi: ['vy', 'Tắt! Tắt lẹ!'] }], [1.7, { tin: null }], [1.9, { v: (s) => ({ ba: CHOM(s) }), sfx: ['s_chom', 's_gao'], rung: 1.5, tim: -1, nguy: 14 }], [3.2, { co: 'dt_tat' }],
      ],
    },
    gau: {
      dai: 6.6, moc: [
        [0, { co: 'gau_o', sfx: 's_vai', cam: [840, 1400, 1.45, .6] }], [.7, { noi: ['gau', 'Chơi với tớ nha!', [700, 1180]] }], [2.6, { noi: ['bin', 'Gấu này của ai vậy chị?'] }],
        [4.4, { cam: [540, 960, 1, .2], v: (s) => ({ ba: { ...CHOM(s), x: 690, y: 1690 } }), sfx: ['s_chom', 's_gao'], rung: 1.5, tim: -1, nguy: 14 }], [5.1, { co: 'gau_mat', sfx: 's_xe' }],
      ],
    },
    bi: {
      dai: 4.4, moc: [
        [0, { co: 'bi_vo', sfx: ['s_vo', 's_lan'], rung: .8 }], [.25, { v: { ba: { s: 'd4', trong: .2 } } }], [.9, { noi: ['vy', 'Trời ơi, ồn quá!'] }], [2.2, { v: (s) => ({ ba: CHOM(s) }), sfx: ['s_chom', 's_gao'], rung: 1.6, tim: -1, nguy: 16 }],
      ],
    },
    // ---- hai cái kết
    thang: {
      dai: 27, moc: [
        [0, { co: 'im_het', nguy: -100, sfx: 's_ngung', cam: [400, 1370, 1.45, 1.6] }], [.5, { v: { vy: { mo: 0, trong: .3 }, bin: { mo: 0, trong: .3 } } }], [1, { v: { vy: { s: 'a4', x: 380, y: 1690, k: .6, z: 8, dau: .92, mieng: -30, bong: 1, nhip: '', trong: .01 }, bin: { s: 'b0', x: 590, y: 1694, k: .54, z: 9, bong: 1, trong: .01, nhip: 'im' } } }], [1.1, { v: { vy: { mo: 1, trong: .3 }, bin: { mo: 1, trong: .3 } } }],
        [2, { noi: ['vy', 'Xong rồi. Có chị đây.'] }], [4.4, { sfx: 's_tin', v: { vy: { s: 'a5', x: 360 } } }], [5, { tin: ['Mẹ', TIN] }], [5.2, { noi: ['me', TIN] }],
        [5.4, { cho: 1, tin: null, canh: ['thang', [345, 700, 2.1], [345, 730, 2.35], 7] }], [6.6, { sfx: 's_tim1', rung: .5 }], [8.4, { noi: ['ba', 'Cháu ơi... bà chỉ nghe có một nhịp tim.', [540, 330]] }], [8.7, { noi: ['ba', 'Cháu đang ôm ai vậy?', [540, 330]] }],
        [9.6, { cho: 1, canh: ['thang', [345, 730, 2.35], [672, 800, 2.5], 3.4] }], [13.6, { noi: ['bin', 'Chị nhốt bà lại rồi hả? Hay quá.', [600, 560]] }], [14.2, { cho: 1, toi: [1, .07], sfx: 's_ngung' }],
        [16.2, { hu: ['hu_bin', .85, 1, 1.45], sfx: 's_hu', rung: 2 }], [17.05, { canh: null, bien: 'Còn tiếp', sfx: 's_boom' }], [20.2, {}],
      ],
    },
    thua: {
      dai: 14.5, moc: [
        [0, { co: 'im_het', sfx: 's_ngung', toi: [1, .25] }], [1.6, { canh: ['thua', [540, 960, 1], [500, 860, 1.18], 5], toi: [0, 1.4], sfx: 's_lanh' }], [2.2, { sfx: 's_san2' }], [3.4, { noi: ['ba', 'Nghe... thấy... rồi.', [470, 640]] }],
        [5.6, { cho: 1, hu: ['hu_ba', 1, 1, 1.8], sfx: ['s_hu', 's_gao'], rung: 2.4, toi: [1, .01] }], [6.7, { canh: null, co: 'sang', v: { ba: { mo: 0, trong: .01 }, vy: { mo: 0, trong: .01 }, tu: { s: 't0' }, cs: { s: 'w0' }, dh: { mo: 1 }, bin: { s: 'b4', x: 790, y: 1452, k: .56, z: 7, bong: 0, trong: .01 } }, cam: [540, 960, 1, .01] }],
        [8.4, { toi: [0, 1.4], sfx: 's_chim' }], [8.6, { cam: [760, 1150, 1.45, 5] }], [10.4, { noi: ['bin', 'Lần sau chị nhớ đi vớ nha.'] }],
      ],
    },
  },
  // ánh sáng: màu nền của đêm và các đốm sáng [x, y, bán kính, r, g, b]
  den(s, api) {
    if (s.co.sang) return null; const mo = s.co.mua, c = s.co, ba = s.vai.ba, d = [[826, 520, 620, 74, 104, 140], [690, 1400, 470, 118, 104, 92], [905, 1420, 300, 60, 62, 66], [214, 1000, 470, 58, 52, 54], [540, 1800, 720, 44, 44, 54], [300, 340, 420, 66, 62, 62]];
    if (mo) d.push([700, 1500, 560, 26, 44, 66]); if (c.dt_sang && !c.dt_tat) d.push([620, 1380, 330, 70, 130, 150]); if (s.ket === 'thang') d.push([430, 1450, 520, 70, 64, 60]);
    if (ba.mo > .5 && !s.ket) { const b = api.lay(s, 'ba'); d.push([b.x + 60 * b.lat, b.y - api.cao(b) * .8, 330, 66, 58, 56]); }
    return { nen: [62, 74, 104], d };
  },
  // tiếng nền: tên file và âm lượng muốn có lúc này
  am(s) {
    const c = s.co, n = s.nguyVe, im = c.im_het && !c.het_im || s.ket, mo = c.mua;
    if (s.ket) return { tim_cham: s.ket === 'thua' && !c.sang ? .5 : 0 };
    return { nen_mua: im ? .05 : mo ? .85 : .3, nhac_tu: im ? 0 : c.ru ? .35 : .8, nhac_cang: im ? 0 : Math.max(0, (n - 45) / 55) * .8, tim_cham: im ? 1 : n < 55 ? .1 + n / 55 * .25 : 0, tim_nhanh: !im && n >= 55 ? .35 + (n - 55) / 45 * .6 : 0, ru: c.khoa ? (c.het_ram ? .16 : .3) : c.ru ? .85 : 0 };
  },
  nenAm: ['nen_mua', 'nhac_tu', 'nhac_cang', 'tim_cham', 'tim_nhanh', 'ru'],
  // sấm chớp thỉnh thoảng khi đang chơi
  nhip(s) { if (s.ket || s.viec?.k === 'mo' || s.co.im_het && !s.co.het_im) return; const k = Math.floor(s.t / 13), q = s.t - k * 13 - 9; if (q > 0 && s.setCu !== k) { s.setCu = k; s.fx.set = s.t; s.ra.push({ sfx: 's_set_xa' }); } if (q > .16 && s.setCu2 !== k) { s.setCu2 = k; s.fx.set = s.t; } },
  lop: [
    [1.1, (g, s, A, api) => mua(g, s)], [1.15, (g, s) => { if (!s.co.sang) return; g.fillStyle = '#ffe9b8'; for (const r of KINH) g.fillRect(...r); }],
    [1.9, (g, s, A, api) => { if (s.co.ru && !s.co.om_hop) { api.vat(g, A.c3, 214, 1290, .45); not(g, s.t, 214, 1180); } }],
    [2.1, (g, s) => { if (s.co.om_hop && !s.co.khoa) not(g, s.t, 214, 900); }],
    [3, (g, s, A, api) => g.drawImage(A.truoc, 0, 0, 1080, 1920)],
    [3.5, (g, s, A, api) => { if (s.co.goi) { const r = s.viec?.k === 'goi' && s.t - s.viec.t0 > .25 && s.t - s.viec.t0 < 1.6 ? S(s.t * 60) * 3 : 0; api.vat(g, A.c1, 462 + r, 935, .5, -.12); } else if (!s.ket) reng(g, s.t); }],
    [2.7, (g, s, A, api) => { if (s.co.gau_o && !s.co.gau_mat) api.vat(g, A.c7, 775, 1462, .37, S(s.t * 9) * .07); }],
    [7, (g, s) => { if (s.co.bi_vo) lanBi(g, s); }],
    [12, (g, s, A, api) => { if (s.co.roi && !s.co.roi_tat && !s.ket) { const b = api.lay(s, 'ba'), y = b.y - A[b.s].height * b.k * .86, x = b.x + 20; api.vat(g, A.c5, 640, 1730, .5, Math.atan2(y - 1730, x - 640) + 2.55); } }],
    [41, (g, s, A, api) => { // những thứ tự phát sáng thì vẽ sau bóng tối
      if (s.co.roi && !s.co.roi_tat && !s.ket) { const b = api.lay(s, 'ba'), y = b.y - A[b.s].height * b.k * .86, x = b.x + 20, q = g.createLinearGradient(640, 1730, x, y); q.addColorStop(0, 'rgba(255,244,205,.55)'); q.addColorStop(1, 'rgba(255,244,205,.16)'); g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = q; g.beginPath(); g.moveTo(620, 1720); g.lineTo(x - 150, y - 40); g.arc(x, y, 160, PI, 0); g.lineTo(660, 1735); g.fill(); g.restore(); }
    }],
  ],
});
function mua(g, s) { // mưa động trong khung cửa sổ
  if (s.co.sang || s.ket && s.co.im_het) return; const mo = s.co.mua, k = mo ? [[743, 332, 202, 360]] : KINH; g.save(); g.beginPath(); for (const r of k) g.rect(...r); g.clip(); g.strokeStyle = mo ? 'rgba(190,220,255,.75)' : 'rgba(170,205,245,.5)'; g.lineWidth = 3; g.beginPath(); const n = mo ? 34 : 24;
  for (let i = 0; i < n; i++) { const v = 900 + (i * 137 % 400), y = 300 + ((s.t * v + i * 211) % 520), x = 700 + (i * 97 % 260) - (y - 300) * (mo ? .16 : .04), d = 34 + i * 53 % 40; g.moveTo(x, y); g.lineTo(x - d * (mo ? .16 : .04), y + d); } g.stroke(); g.restore();
}
function reng(g, t) { g.save(); g.strokeStyle = `rgba(255,214,110,${.5 + .4 * S(t * 9)})`; g.lineWidth = 8; g.lineCap = 'round'; for (const m of [-1, 1]) for (const r of [98, 124]) { g.beginPath(); m > 0 ? g.arc(464, 925, r, -.75, -.1) : g.arc(464, 925, r, PI + .1, PI + .75); g.stroke(); } g.restore(); }
function not(g, t, x, y) { g.save(); g.font = '700 58px "Be Vietnam Pro",sans-serif'; g.textAlign = 'center'; for (let i = 0; i < 3; i++) { const p = (t * .45 + i / 3) % 1; g.globalAlpha = .8 * S(p * PI); g.fillStyle = '#f0d9a0'; g.fillText(i % 2 ? '♪' : '♫', x + S(p * 5 + i * 2) * 60 + i * 20 - 20, y - p * 170); } g.restore(); }
const MAUBI = ['#e8a33b', '#3f7fd0', '#d2452f', '#4fa45a', '#7a5bd0', '#e8d14a'];
function lanBi(g, s) { const v = s.viec; if (v?.k !== 'bi' || s.t - v.t0 > 4.2) return; const q = s.t - v.t0, mo = Math.min(1, (4.2 - q) * 2), x0 = s.biX ??= Math.min(860, Math.max(220, s.vai.ba.x || 300)); g.save(); g.globalAlpha = mo; for (let i = 0; i < 26; i++) { const h = i * 2.399, vx = Math.cos(h) * (90 + i * 53 % 330), d = (1 - Math.exp(-q * 1.5)) / 1.5, x = x0 + vx * d * 1.6, y = 1620 + (i * 71 % 230) * Math.min(1, q * 1.6) - Math.abs(S(q * 9 + i)) * 90 * Math.exp(-q * 2.6); g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(x + 4, y + 14, 15, 6, 0, 0, 7); g.fill(); g.fillStyle = MAUBI[i % 6]; g.strokeStyle = '#1a1418'; g.lineWidth = 4; g.beginPath(); g.arc(x, y, 15, 0, 7); g.fill(); g.stroke(); g.fillStyle = 'rgba(255,255,255,.75)'; g.beginPath(); g.arc(x - 5, y - 6, 4, 0, 7); g.fill(); } g.restore(); }
