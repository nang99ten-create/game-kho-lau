// Màn 3: Mẹ về rồi nè.
import { taoMan } from './may.js'; import { VE, hu, mat, tiep, diem, dan, tia, mua, khoi, sang, luc } from './do-nghe.js';
const S = Math.sin, PI = Math.PI;
const BIN = ['#e9f0f2', '#1a2226', '#1a2226'], BA = ['#1d1214', '#f1dcc3', '#6d2a25'], VYG = ['#2a2412', '#ffe08a', '#7a5d1c'];

export const m3 = taoMan({
  so: 3, ten: 'Mẹ về rồi nè', thanh: 'Nó sắp có giọng của Vy', hoi: 'Nó học xong giọng của Vy rồi. Từ giờ ai gọi tên cũng đừng dạ.', tde: ['Dạ, con ra liền', 'Mất giọng'], ket: [['b0', 'Dạ, con ra liền'], ['hu', 'Mất giọng']],
  hinh: ['nen', 'V0', 'V1', 'V2', 'V3', 'V4', 'V6', 'b0', 'b1', 'b2', 'b3', 'b4', 'b5', 'c0', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8', 'hu', 'hu2', 'm1/c6', 'm1/c5', 'cu/m4-nen'],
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
      dai: 22, moc: [[0, { an: 1, nen: 'cu/m4-nen', co: 'im', toi: [1, .01] }], [.4, { v: { vy: { s: 'V6', x: 200, y: 1660, k: .8, mo: 1, lat: 1, trong: .01 } } }], [.5, { toi: [0, .8], cam: [400, 1300, 1.5, .01] }], [.7, { v: { vy: { x: 760, trong: 3 } }, sfx: 's_san1' }], [2.2, { sfx: 's_san2' }], [3.6, { v: { vy: { s: 'V3', trong: .1 } }, cam: [740, 1260, 1.6, .6] }], [4.4, { noi: ['me', 'Mẹ đang ở ngoại mà. Ai ở nhà với con vậy?', [560, 620]] }],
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
