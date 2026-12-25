// Màn 3: Mẹ về rồi nè. Màn 4: Bảy cái áo.
import { taoMan } from './may.js'; import { VE, hu, mat, tiep, diem, dan, tia, mua, khoi, sang, luc } from './do-nghe.js';
const S = Math.sin, PI = Math.PI;
const BIN = ['#e9f0f2', '#1a2226', '#1a2226'], BA = ['#1d1214', '#f1dcc3', '#6d2a25'], VYG = ['#2a2412', '#ffe08a', '#7a5d1c'];

export const m3 = taoMan({
  so: 3, ten: 'Mẹ về rồi nè', thanh: 'Nó sắp có giọng của Vy', hoi: 'Nó học xong giọng của Vy rồi. Từ giờ ai gọi tên cũng đừng dạ.', tde: ['Dạ, con ra liền', 'Mất giọng'], ket: [['b0', 'Dạ, con ra liền'], ['hu', 'Mất giọng']],
  hinh: ['nen', 'V0', 'V1', 'V2', 'V3', 'V4', 'V6', 'b0', 'b1', 'b2', 'b3', 'b4', 'b5', 'c0', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8', 'hu', 'hu2', 'm1/c6', 'm1/c5', 'm4/nen'],
  mau: { gia: ['#141b2e', '#dfe6f5', '#33415f'], nvy: VYG }, khongBong: [], tiengNen: { nen_u: .3, nen_mua: .12 }, sang: [[690, 860, 420, 60, 74, 84], [390, 1000, 330, 24, 28, 34], [540, 1650, 700, 54, 58, 58]],
  cho: { me: [540, 720] },
  vai: { gia: { s: 'b0', x: 383, y: 1248, k: .72, z: 3, sang: 260, dau: .97 }, vy: { s: 'V0', x: 800, y: 1660, k: .72, z: 7, bong: 1, sang: 1, dau: .97 } },
  gan: { gia: [40, 40, .12] }, noi: { nguong: [225, 1160, 320, 190], noi: [575, 690, 240, 190], cuasau: [850, 440, 230, 790] },
  mon: { keo: { s: 'c0', x: 118, y: 1806 }, dt: { s: 'm1/c6', x: 324, y: 1800 }, muoi: { s: 'c2', x: 540, y: 1796 }, da: { s: 'c4', x: 112, y: 690, to: 165 }, chia: { s: 'c5', x: 700, y: 1000, to: 150, an: 1 }, den: { s: 'm1/c5', x: 760, y: 1812 }, nuoc: { s: 'c6', x: 966, y: 1794 }, gio: { x: 385, y: 985, cham: 1, r: 95 } },
  buoc: [
    { k: 'keo', den: 'v:vy', viec: 'keo', dung: 1, goi: 'Mẹ kêu là mình dạ liền. Phải bịt cái miệng lại!' }, { k: 'dt', den: 'v:gia', viec: 'dt', dung: 1, can: 'keo', goi: 'Hai mẹ lận hả? Cho nó nghe điện thoại thử coi!' }, { k: 'muoi', den: 'nguong', viec: 'muoi', dung: 1, can: 'dt', goi: 'Ngoại dặn rắc muối là nó khỏi bước qua.' },
    { k: 'da', den: 'noi', viec: 'da', dung: 1, can: 'muoi', goi: 'Chìa khoá nằm trong cục đá. Làm nó tan ra!' }, { k: 'chia', den: 'cuasau', viec: 'chia', dung: 1, can: 'da', goi: 'Có chìa khoá rồi, ra cửa sau!' },
    { k: 'den', den: 'v:gia', viec: 'den' }, { k: 'nuoc', den: 'v:vy', viec: 'nuoc' }, { k: 'gio', viec: 'gio' },
  ], bayQuay: 1,
  nham: { 'muoi>noi': ['vy', 'Giờ này còn nêm canh cho ai ăn?'], 'keo>v:gia': ['vy', 'Lỡ mẹ thật thì mình ăn đòn!'], 'da>v:vy': ['vy', 'Lạnh buốt răng luôn!'], 'muoi>v:gia': ['vy', 'Rắc dưới chân nó kìa, trước ngưỡng cửa!'] },
  ranh: [['gia', 'Vy ơi. Sao con không ra?'], ['vy', 'Trời đang mưa mà áo mưa mẹ khô queo.'], ['gia', 'Mẹ đứng đây chờ nãy giờ nè.']],
  viec: {
    mo: { dai: 13, moc: [[0, { toi: [1, .01], cam: [390, 1000, 1.6, .01] }], [.3, { toi: [0, 1.6] }], [1.4, { noi: ['gia', 'Vy ơi, mẹ về rồi nè. Ra xách đồ phụ mẹ.'] }], [4.4, { cho: 1, sfx: ['s_tin', 's_rung'], tin: ['Mẹ', 'Đang gọi...'], cam: [780, 1350, 1.4, .7], v: { vy: { s: 'V2' } } }], [6, { noi: ['vy', 'Vậy... ai đang đứng đó?'] }], [7.6, { cho: 1, tin: null, cam: [390, 850, 2.1, 1.6], sfx: 's_lanh' }], [10.6, { cam: VE, v: { vy: { s: 'V1', lat: -1 } } }]] },
    keo: { dai: 4.4, moc: [[0, { v: { vy: { s: 'V0', lat: 1 } }, sfx: 's_bang', cam: [800, 1240, 1.7, .5] }], [1, { noi: ['vy', 'Ưm ưm! (Hết dạ nổi luôn!)'] }], [3, { cho: 1, cam: VE, nguy: -16 }]] },
    dt: { dai: 10, moc: [[0, { v: { gia: { s: 'b1' } }, sfx: 's_bip', cam: [420, 1000, 1.5, .6] }], [1, { noi: ['me', 'Vy, con ngủ chưa?', [760, 760]] }], [2.6, { noi: ['gia', '...con... ngủ... chưa...'] }], [5.6, { cho: 1, sfx: 's_lanh', cam: [400, 820, 2, 1.4] }], [8.4, { v: (s) => ({ gia: { s: s.co.do ? 'b2' : 'b0' } }), cam: VE, nguy: -12 }]] },
    muoi: { dai: 7, moc: [[0, { sfx: 's_muoi', cam: [385, 1180, 1.7, .5] }], [1.2, { v: { gia: { s: 'b2', y: 1262, trong: .8 } }, sfx: 's_san1' }], [2.4, { sfx: 's_san3', rung: .4 }], [3, { noi: ['gia', 'Sao con rắc muối vô chân mẹ?'] }], [5.4, { cho: 1, cam: VE, nguy: -20 }]] },
    da: {
      dai: 11.6, moc: [[0, { co: 'tu_mo', sfx: 's_mo_cs', cam: [420, 900, 1.2, .5] }], [1, { sfx: 's_soi', cam: [690, 820, 1.7, .6] }], [1.6, { noi: ['vy', 'Ưm! (Nóng! Mà tan rồi!)'] }], [3.4, { cho: 1, cam: [160, 860, 1.8, .7] }], [4.6, { co: ['-tu_mo', 'mat_giay'], sfx: 's_sap' }],
        ...hu(5, 'hu', { v: { gia: { s: 'b3', x: 480, y: 1262, k: .72 } } }), [7.6, { noi: ['gia', 'Sao con không trả lời mẹ?'] }], [9.6, { cho: 1, them: ['chia'] }]],
    },
    chia: { dai: 5, moc: [[0, { sfx: 's_chia', cam: [900, 1050, 1.4, .5], co: 'mo_khoa' }], [1, { sfx: 's_cot_ket', co: 'gio_lua' }], [1.4, { v: { vy: { s: 'V6', x: 900, y: 1500, trong: .8 } } }], [1.6, { noi: ['vy', 'Ưm ưm ưm! (Chạy!)'] }], [3.2, { cho: 1, toi: [1, .6], sfx: 's_sap' }]] },
    den: { dai: 6, moc: [[0, { co: 'roi', sfx: 's_cong_tac', toi: [.35, .3], cam: [400, 1000, 1.4, .6] }], [1.4, { v: { gia: { s: 'b4' } }, sfx: 's_lanh', cam: [390, 760, 2.2, 1.2] }], [3, { hu: ['hu2', .95, 1, 1.5], sfx: 's_hu', rung: 2, tim: -1, nguy: 14, cam: VE, co: '-roi', toi: [0, .4] }], [4.6, { v: (s) => ({ gia: { s: s.co.da ? 'b3' : s.co.muoi || s.co.do ? 'b2' : 'b0' } }) }]] },
    nuoc: { dai: 5.4, moc: [[0, { sfx: 's_nho', cam: [800, 1240, 1.6, .5], v: { vy: { s: 'V0', lat: 1 } }, co: '-keo' }], [.9, { noi: ['gia', 'Vy ơi!'] }], [1.6, { v: { vy: { s: 'V2' } }, noi: ['vy', 'Dạ!'] }], [2.6, { cho: 1, sfx: ['s_chom', 's_lanh'], rung: 1.2, tim: -1, nguy: 14, cam: [390, 850, 2, .3] }], [3.4, { noi: ['nvy', 'Dạ...', [540, 700]] }], [4.6, { cam: VE, co: 'keo', v: { vy: { s: 'V0' } }, sfx: 's_bang' }]] },
    gio: { dai: 5, moc: [[0, { co: 'do', v: (s) => (s.co.da ? {} : { gia: { s: 'b2' } }), sfx: ['s_xe', 's_do_vo'], cam: [420, 1220, 1.6, .5] }], [1.8, { sfx: 's_lanh', noi: ['gia', 'Mấy đứa kia cũng không chịu dạ.'] }], [3.6, { cho: 1, cam: VE, ...mat(), v: { gia: { s: 'b4', trong: .1 } } }], [4.7, { v: (s) => ({ gia: { s: s.co.da ? 'b3' : s.co.muoi || s.co.do ? 'b2' : 'b0' } }) }]] },
    thang: {
      dai: 22, moc: [[0, { an: 1, nen: 'm4/nen', co: 'im', toi: [1, .01] }], [.4, { v: { vy: { s: 'V6', x: 200, y: 1660, k: .8, mo: 1, lat: 1, trong: .01 } } }], [.5, { toi: [0, .8], cam: [400, 1300, 1.5, .01] }], [.7, { v: { vy: { x: 760, trong: 3 } }, sfx: 's_san1' }], [2.2, { sfx: 's_san2' }], [3.6, { v: { vy: { s: 'V3', trong: .1 } }, cam: [740, 1260, 1.6, .6] }], [4.4, { noi: ['me', 'Mẹ đang ở ngoại mà. Ai ở nhà với con vậy?', [560, 620]] }],
        [7, { cho: 1, v: { vy: { s: 'V2', trong: .1 } }, sfx: 's_tim1' }], [8.4, { toi: [1, .3] }], [9, { nen: null, an: 1, cam: [390, 900, 1.3, .01] }], [9.4, { toi: [0, 1.2], cam: [390, 900, 2, 6] }], [12, { sfx: 's_lanh' }], [12.8, { noi: ['nvy', 'Dạ, con ra liền.', [540, 760]] }], [15, { cho: 1, toi: [1, .08], sfx: 's_boom' }], ...tiep(16.4)],
    },
    thua: { dai: 21, moc: [[0, { co: 'im', sfx: 's_ngung', v: { vy: { s: 'V4', lat: 1 } }, cam: [800, 1200, 1.7, .8] }], [2.4, { sfx: 's_u_tai' }], [4, { toi: [1, .2] }], [4.6, { v: { gia: { s: 'b0', x: 380, y: 1560, k: .86, z: 6, trong: .01 } }, cam: [420, 1000, 1.4, .01] }], [4.9, { toi: [0, .8], sfx: 's_san2' }], [6.2, { sfx: 's_bip' }], [6.8, { noi: ['nvy', 'Mẹ ơi, con sợ quá. Cho con qua ngoại ngủ nha.', [440, 560]] }], [10, { cho: 1, noi: ['me', 'Ừ, qua đi con. Mẹ chờ cửa.', [720, 600]] }], [13, { cho: 1, hu: ['hu', .9, 1, 1.4], sfx: 's_hu', rung: 2, toi: [1, .01] }], ...tiep(14.2, 'Mất giọng')] },
  },
  lop: [
    [1.5, (g, s, A) => { if (s.co.tu_mo) g.drawImage(A.b5, -4, 566, 372, 700); }], [1.4, (g, s) => { if (!s.ket) khoi(g, s.t, 690, 730, '200,225,230', s.co.da ? 9 : 4); }],
    [1.6, (g, s, A) => { if (s.co.gio_lua) { g.fillStyle = '#05080f'; g.fillRect(888, 470, 192, 740); mua(g, s.t, [888, 470, 192, 740], 20, .5, .2); } else if (s.co.mo_khoa) g.drawImage(A.c8, 895, 800, 62, 88); }],
    [2.6, (g, s, A) => { if (s.co.muoi) g.drawImage(A.c3, 205, 1218, 360, 96); }],
    [2.7, (g, s, A, api) => { if (s.co.do) api.vat(g, A.c7, 250, 1390, .52); }],
    [7.1, (g, s, A, api) => { if (s.co.keo && !s.nen && ['V0', 'V1', 'V6'].includes(s.vai.vy.s)) { const f = { V0: [.5, .158], V1: [.86, .19], V6: [.8, .185] }[s.vai.vy.s]; dan(g, api, s, A, 'vy', 'c1', ...f, 116, .28); } }],
    [41, (g, s, A, api) => { if (s.co.roi) { const [x, y] = diem(api, s, A, 'gia', .5, .16); tia(g, 760, 1500, x, y, 120); } }],
  ],
});

export const m4 = taoMan({
  so: 4, ten: 'Bảy cái áo', thanh: 'Nó tới gần', hoi: 'Vy đạp xe một mình. Vậy ai đang ôm eo Vy?', tde: ['Xe nặng quá', 'Cái thứ tám'], ket: [['m5/b1', 'Xe nặng quá'], ['hu', 'Cái thứ tám']],
  hinh: ['nen', 'V0', 'V1', 'V2', 'V6', 'V8', 'b0', 'b1', 'b2', 'b3', 'b4', 'b5', 'c0', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8', 'hu', 'hu2', 'm1/c5', 'm5/nen', 'm5/b0', 'm5/b1'],
  mau: { hx: ['#dfe8d8', '#1c2a1c', '#1c2a1c'] }, tiengNen: { nen_gio: .5, nen_de: .25 }, sang: [[560, 1500, 700, 58, 64, 72], [900, 950, 360, 50, 60, 70]],
  vai: { men: { s: 'b0', x: 560, y: 1075, k: .64, z: 4, nhip: 'im', dau: .8 }, ao1: { s: 'b4', x: 262, y: 768, k: .42, z: 3, nhip: 'im' }, ao2: { s: 'b4', x: 836, y: 770, k: .4, z: 3, lat: -1, nhip: 'im' }, cho: { s: 'c8', x: 965, y: 1610, k: .46, z: 5, bong: 1, sang: 240 }, vy: { s: 'V1', x: 215, y: 1665, k: .74, z: 7, bong: 1, sang: 1, dau: .97 } },
  gan: { men: [-60, 330, .42] }, noi: { day: [70, 470, 940, 170], xe: [660, 830, 370, 300] },
  mon: { pin: { s: 'c0', x: 108, y: 1806, to: 150 }, dend: { s: 'm1/c5', x: 300, y: 1806 }, kep: { s: 'c2', x: 500, y: 1806 }, sao: { s: 'c3', x: 700, y: 1790, to: 220 }, chia: { s: 'c4', x: 900, y: 1810, to: 140 }, keo: { s: 'c5', x: 640, y: 1590, to: 165 }, non: { s: 'c6', x: 470, y: 1620, to: 180 }, xuong: { s: 'c7', x: 805, y: 1590, to: 165 }, dens: { s: 'c1', x: 300, y: 1806, an: 1 } },
  buoc: [
    { k: 'pin', den: 'm:dend', viec: 'pin', dung: 1, goi: 'Đèn hết pin. Kiếm cục pin!' }, { k: 'dens', den: 'v:men', viec: 'roi', dung: 1, can: 'pin', goi: 'Cái nào có chân thì rọi cái đó!' }, { k: 'kep', den: 'v:men', viec: 'kep', dung: 1, can: 'roi', goi: 'Gói nó lại, lẹ!' },
    { k: 'sao', den: 'day', viec: 'sao', dung: 1, can: 'kep', goi: 'Vướng dây quá. Chống nó lên!' }, { k: 'chia', den: 'xe', viec: 'chia', dung: 1, can: 'sao', goi: 'Mở khoá xe đạp!' },
    { k: 'keo', den: 'day', viec: 'keo' }, { k: 'non', den: 'v:vy', viec: 'non' }, { k: 'xuong', den: 'v:cho', viec: 'xuong' },
  ], bayQuay: 1,
  nham: { 'kep>v:vy': ['vy', 'Á! Trúng mũi rồi!'], 'dens>v:vy': ['vy', 'Rọi mặt mình chi, chói!'], 'sao>v:men': ['vy', 'Chọc nó, nó giận đó!'], 'dend>v:men': ['vy', 'Đèn hết pin rồi, rọi gì được!'] },
  ranh: [['vy', 'Gió vậy mà tấm mền đứng yên ru.'], ['vy', 'Năm, sáu, bảy. Sao lại bảy?'], ['vy', 'Nó mới nhích lên phải không?']],
  viec: {
    mo: { dai: 12, moc: [[0, { toi: [1, .01], cam: [560, 700, 1.4, .01] }], [.3, { toi: [0, 1.5], cam: [260, 640, 1.8, 2] }], [2, { noi: ['vy', 'Hồi chiều mình phơi sáu cái mà...', [420, 1300]] }], [2.6, { cam: [840, 640, 1.8, 2] }], [5, { cho: 1, cam: [560, 800, 1.7, 1.2] }], [6.6, { cam: [560, 1040, 2.4, 1.6], sfx: 's_lanh' }], [8.6, { sfx: 's_tim1' }], [9.6, { cam: VE }]] },
    pin: { dai: 3.6, moc: [[0, { sfx: 's_cong_tac', them: ['dens'], bot: ['dend'] }], [.3, { sfx: 's_chop' }], [1, { sfx: 's_cong_tac', noi: ['vy', 'Sáng rồi! Cảm ơn trời đất!'] }], [2.8, { cho: 1, nguy: -8 }]] },
    roi: { dai: 8, moc: [[0, { co: 'chieu', sfx: 's_cong_tac', v: { men: { s: 'b1' }, vy: { s: 'V8' } }, cam: [520, 1100, 1.25, .6] }], [1.6, { sfx: 's_lanh', cam: [560, 850, 1.7, 2] }], [2.8, { v: { men: { s: 'b2' } }, rung: .5, sfx: 's_ren' }], [4.6, { noi: ['vy', 'Đứng yên đó nha. Giỏi.'], cam: [400, 1150, 1.2, .6] }], [6.6, { cho: 1, cam: VE, nguy: -18, co: '-chieu', v: { vy: { s: 'V1' } } }]] },
    kep: { dai: 5, moc: [[0, { v: { men: { s: 'b3', nhip: 'lac', k: .62 } }, sfx: ['s_vai', 's_xe'], rung: 1, cam: [560, 900, 1.4, .5] }], [1, { sfx: 's_vai' }], [1.4, { noi: ['vy', 'Phơi luôn cho khô!'] }], [3, { cho: 1, v: { men: { nhip: 'run' } }, cam: VE, nguy: -24 }]] },
    sao: { dai: 9.6, moc: [[0, { co: 'nang', sfx: 's_vut', v: { men: { y: 905, k: .56, trong: .7 }, ao1: { y: 640, trong: .7 }, ao2: { y: 640, trong: .7 } } }], [1, { noi: ['vy', 'Qua được rồi!'] }], ...hu(2.6, 'hu', { fx: 'set' }, { im: 1.6 }), [5.2, { fx: 'set', sfx: 's_set' }], [5.6, { v: { vy: { s: 'V2' } } }], [7.6, { cam: VE, v: { vy: { s: 'V1' } } }]] },
    chia: { dai: 5.4, moc: [[0, { sfx: 's_chia', cam: [760, 1150, 1.3, .5], v: { vy: { s: 'V6', x: 640, y: 1420, trong: .8 } } }], [1.2, { sfx: 's_xich', noi: ['vy', 'Đi! Đi! Đi!'] }], [2.8, { cho: 1, toi: [1, .6] }]] },
    keo: { dai: 5, moc: [[0, { sfx: 's_vut', cam: [500, 900, 1.2, .3] }], [.5, { co: 'phu', sfx: 's_vai' }], [1.6, { co: 'im', sfx: 's_ngung' }], [2.6, { hu: ['hu2', 1.1, 1, 1.35], sfx: 's_hu', rung: 2, tim: -1, nguy: 14, co: ['-phu', '-im'], cam: VE }]] },
    non: { dai: 4.8, moc: [[0, { co: 'doi_non', sfx: 's_vai' }], [.6, { toi: [1, .3] }], [1.8, { co: '-doi_non', v: { men: { x: 540, y: 1820, k: 1.6, trong: .01, s: 'b2', nhip: 'im', z: 20 }, vy: { s: 'V2' } } }], [2.1, { toi: [0, .06], ...mat() }], [3.8, { toi: [1, .1] }], [4.1, { v: (s) => ({ vy: { s: 'V1' }, men: { z: 4, trong: .01, ...(s.co.sao ? { s: 'b3', x: 560, y: 905, k: .56 } : s.co.kep ? { s: 'b3', x: 560, y: 1075, k: .62 } : { s: s.co.roi ? 'b2' : 'b0', x: 560, y: 1075, k: .64 }) } }), toi: [0, .4] }]] },
    xuong: { dai: 4.8, moc: [[0, { sfx: 's_cho', cam: [800, 1400, 1.5, .5] }], [1.4, { v: { cho: { nhip: 'run' } }, sfx: 's_lanh' }], [2.2, { v: { cho: { x: 1300, trong: .7 } }, sfx: 's_cho' }], [2.8, { cam: VE, ...mat(), v: { vy: { s: 'V2' } } }], [4, { v: { vy: { s: 'V1' } } }]] },
    thang: {
      dai: 20, moc: [[0, { an: 1, nen: 'm5/nen', co: 'im', toi: [1, .01], cam: [540, 1200, 1.2, .01] }], [.3, { v: { men: { s: 'm5/b0', x: 420, y: 1640, k: .78, mo: 1, lat: 1, nhip: '', z: 7, dau: 1, trong: .01 } } }], [.5, { toi: [0, 1.2] }], [.6, { v: { men: { x: 560, trong: 7 } }, sfx: 's_xich' }], [3, { sfx: 's_xich' }], [4.2, { noi: ['vy', 'Ủa... sao xe nặng dữ vậy ta?', [600, 860]] }], [6.8, { cho: 1, cam: [470, 1400, 1.9, 1.6], sfx: 's_tim1' }],
        [9, { v: { men: { s: 'm5/b1' } }, sfx: 's_lanh' }], [12, { cam: [430, 1300, 3, 1.4] }], [13.6, { toi: [1, .08], sfx: 's_boom' }], ...tiep(14.8)],
    },
    thua: { dai: 17, moc: [[0, { co: 'im', sfx: 's_ngung', v: { men: { x: 540, y: 1860, k: 1.7, z: 20, trong: 1.4, s: 'b2' } } }], [1.8, { hu: ['hu2', 1, 1, 1.5], sfx: 's_hu', rung: 2, toi: [1, .01] }], [3.4, { an: 1, co: ['sang', 'tam'], v: { men: { s: 'b0', x: 560, y: 1075, k: .64, mo: 1, z: 4, nhip: 'im', trong: .01 }, ao1: { mo: 1, trong: .01 }, ao2: { mo: 1, trong: .01 } }, cam: [540, 960, 1, .01] }], [3.8, { toi: [0, 1.4], sfx: 's_chim' }], [5.4, { noi: ['hx', 'Bữa nay nhà này phơi tám cái lận.', [300, 1300]] }], [8, { cho: 1, cam: [560, 960, 2.2, 3] }], [11.4, { toi: [1, .1], sfx: 's_boom' }], ...tiep(12.4, 'Cái thứ tám')] },
  },
  lop: [
    [2.5, (g, s) => { g.strokeStyle = '#8a6b45'; g.lineWidth = 9; const y = s.co.nang ? 505 : 528; g.beginPath(); g.moveTo(62, 508); g.quadraticCurveTo(545, s.co.nang ? 330 : 560, 1016, 508); g.stroke(); }],
    [3.9, (g, s, A) => { if (s.co.roi || s.co.kep || s.nen) return; const v = s.vai.men, im = A.b1; if (s.co.tam) { const q = A.V0, k = .7; g.save(); g.beginPath(); g.rect(300, 1050, 520, 200); g.clip(); g.translate(560 + 14 * S(s.t * 2), 1180); g.rotate(.03 * S(s.t * 2)); g.scale(k, k); g.drawImage(q, -q.width / 2, -q.height); g.restore(); return; } if (v.s !== 'b0') return; const p = s.nguyVe / 100, k = v.k * (1 + .42 * p), x = v.x - 60 * p, y = v.y + 330 * p, h = im.height * k; g.save(); g.beginPath(); g.rect(x - 400, y - 14, 800, 200); g.clip(); g.drawImage(im, x - im.width * k / 2, y + 30 * k * 2 - h + 10, im.width * k, h); g.restore(); }],
    [4.2, (g, s, A, api) => { if (s.co.nang) api.vat(g, A.c3, 770, 900, 1.35, -.62); }],
    [7.2, (g, s, A, api) => { if (s.co.doi_non) dan(g, api, s, A, 'vy', 'c6', .82, .08, 420, .1); }],
    [41, (g, s, A, api) => { if (s.co.chieu) { const [x, y] = diem(api, s, A, 'men', .5, .5), [x0, y0] = diem(api, s, A, 'vy', .99, .2); tia(g, x0 + 40, y0 - 10, x, y, 190); api.vat(g, A.c1, x0 + 14, y0, .24, 2.75); } if (s.co.sang) sang(g, .5); }],
    [60, (g, s, A) => { if (!s.co.phu) return; const q = Math.min(1, luc(s, 'keo') * 2.2 - .9), h = 1920 * Math.max(0, q); g.fillStyle = '#56647a'; g.fillRect(-10, 0, 1100, h); g.strokeStyle = 'rgba(20,28,44,.45)'; g.lineWidth = 26; for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(i * 140, 0); g.quadraticCurveTo(i * 130 + 50 * S(s.t * 3 + i), h / 2, i * 145 - 30, h); g.stroke(); } }],
  ],
});
