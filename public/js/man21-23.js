// Màn 21: Ai cầm đèn vậy? (rê ngón tay rọi đèn). Màn 22: Ai gõ cửa? (gạt trái phải). Màn 23: Bào xong chưa? (giữ để đi, buông để đứng).
import { taoMan } from './may.js'; import { ghiCau } from './noi.js'; import { VE, hu, mat, tiep, luc, anh, kep, vong, chuTo, mepTu } from './do-nghe.js';
const S = Math.sin, PI = Math.PI, VY = ['#f3e6c4', '#1c1614', '#14100f'];
export const MOC = ['#3a2a1c', '#f0dcb8', '#8a6a42'], NHA = { me: ['#e2e6f5', '#1d2238', '#1d2238'], ngoai: ['#efe2d0', '#3a2418', '#3a2418'], bin: ['#e3efdc', '#1d2a1a', '#1d2a1a'], moc: MOC, vy: VY };

// ---------- màn 21
const TIM21 = [{ x: 235, y: 1212, r: 110 }, { x: 390, y: 726, r: 110 }, { x: 872, y: 760, r: 110 }, { x: 395, y: 545, r: 120 }, { x: 1000, y: 930, r: 130 }], CHO21 = [null, [850, 1235, .74, 'W1'], [455, 1200, .62, 'W1'], [850, 1235, .74, 'W0'], null], BAY21 = ['guong', 'thay', 'choi'];
export const m21 = taoMan({
  so: 21, ten: 'Ai cầm đèn vậy?', thanh: 'Pin yếu dần', hoi: 'Nhà có bốn người. Vậy kêu bạn là Năm nha.', tde: ['Kêu bạn là Năm nha', 'Đo cho vừa'], ket: [['b4', 'Kêu bạn là Năm nha'], ['hu', 'Đo cho vừa']],
  hinh: ['nen', 'U0', 'U1', 'U5', 'U6', 'V2', 'W0', 'W1', 'W6', 'b0', 'b1', 'b2', 'b3', 'b4', 'b5', 'hu', 'cu/m18-c1', 'chung/tu8'], mau: NHA, tiengNen: { nen_de: .3 }, sang: [],
  den(s) { if (s.co.sangden) return { nen: [96, 92, 90], d: [[560, 1500, 900, 110, 80, 36]] }; if (s.viec && !s.co.tat) return { nen: [150, 156, 176], d: [[510, 520, 500, 60, 50, 30]] }; const t = s.tro && s.tay?.xuong ? s.tay : s.co.rung_den ? { x: 560 + 60 * S(s.t * 2), y: 1380 } : null; return { nen: [12, 13, 20], d: t ? [[t.x, t.y, 390, 240, 230, 190]] : [] }; },
  vai: { moc: { s: 'W1', x: 850, y: 1235, k: .74, z: 3, mo: 0, dau: .97 }, vy: { s: 'U0', x: 560, y: 1790, k: .62, z: 7, bong: 1, dau: .97 } }, noi: {}, mon: {}, cho: { moc: [540, 760] },
  tro: { roi: {
    moi: (s) => { const i = ['x_quet', 'x_nen', 'x_cau', 'x_hinh'].filter((k) => s.co[k]).length, c = CHO21[i]; Object.assign(s.vai.moc, c ? { x: c[0], y: c[1], k: c[2], s: c[3], mo: 1, tw: {} } : { mo: 0, tw: {} }); return { i, p: 0, moc: 0, guong: 0, mat: 0, tk: 0 }; },
    buoc(s, q, dt, tay) {
      const T = TIM21[q.i], c = CHO21[q.i], d = (x, y) => tay.xuong ? Math.hypot(tay.x - x, tay.y - y) : 9999, g = d(T.x, T.y); q.gan = kep(1 - g / 700, 0, 1); q.trung = g < T.r; q.p = q.trung ? q.p + dt / 1.1 : Math.max(0, q.p - dt);
      if (tay.xuong && (q.tk -= dt * (.6 + q.gan * 2.2)) <= 0) { q.tk = 1; s.ra.push({ sfx: 's_tich' }); }
      q.moc = c && d(c[0], c[1] - 500 * c[2]) < 170 ? q.moc + dt : 0; q.guong = d(686, 900) < 85 ? q.guong + dt : 0; q.mat = d(560, 1370) < 80 ? q.mat + dt : 0;
      if (q.p >= 1) return true; return q.moc > 1 ? 'thay' : q.guong > .9 ? 'guong' : q.mat > .9 ? 'choi' : null;
    },
    tu(s, q, sai) { const T = sai ? { x: 686, y: 900 } : TIM21[q.i], p = kep((q.t - .4) / 1.3, 0, 1), e = p * p * (3 - 2 * p); return q.t < .4 ? null : { x: 560 + (T.x - 560) * e, y: 1600 + (T.y - 1600) * e, xuong: 1 }; },
    ve(g, s, A, api, q) { const t = s.tay; if (!t?.xuong) { chuTo(g, api, 'Chạm vô để rọi đèn', 540, 960, 58); return; } const T = TIM21[q.i]; g.strokeStyle = `rgba(255,214,120,${.25 + .6 * q.gan * Math.abs(S(s.t * (3 + 9 * q.gan)))})`; g.lineWidth = 9; g.beginPath(); g.arc(t.x, t.y, 210, 0, 7); g.stroke(); if (q.p > .02) { g.strokeStyle = '#ffd05a'; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath(); g.arc(T.x, T.y, T.r, -PI / 2, -PI / 2 + 2 * PI * q.p); g.stroke(); } if (q.moc > .15) chuTo(g, api, '!', t.x, t.y - 290, 150, '#ff5a3c'); },
  } },
  buoc: [
    { tro: 'roi', viec: 'quet', dung: 1, goi: 'Kiếm cái gì có lửa trước đi! Trên bàn á.', nhan: 'RÊ ngón tay để rọi, tìm hộp quẹt' }, { tro: 'roi', viec: 'nen', dung: 1, can: 'quet', goi: 'Có lửa rồi, giờ thắp cái gì ta? Coi trên kệ!', nhan: 'Rọi cây đèn cầy trên kệ' }, { tro: 'roi', viec: 'cau', dung: 1, can: 'nen', goi: 'Coi thử cầu dao có sập không!', nhan: 'Rọi cầu dao điện' },
    { tro: 'roi', viec: 'hinh', dung: 1, can: 'cau', goi: 'Trên tường có gì khác khác kìa.', nhan: 'Rọi khung hình gia đình' }, { tro: 'roi', viec: 'cua', dung: 1, can: 'hinh', goi: 'Ra cửa, lẹ!', nhan: 'Rọi cửa ra vào' }, ...BAY21.map((viec) => ({ tro: 'roi', viec })),
  ], bayQuay: 0, ranh: [['vy', 'Giữ đèn yên đó nha.'], ['vy', 'Trong góc hình như có người...'], ['vy', 'Tủ trống rồi mà. Ai gõ nữa?']],
  viec: {
    mo: { dai: 12, moc: [[0, { toi: [1, .01], cam: [560, 1400, 1.4, .01] }], [.3, { toi: [0, 1.2] }], [1.4, { sfx: 's_go3' }], [3, { noi: ['vy', 'Tủ trống rồi mà. Ai gõ nữa?'], v: { vy: { s: 'U5' } } }], [5, { cho: 1, co: 'tat', sfx: ['s_cong_tac', 's_ngung'] }], [6, { noi: ['vy', 'Cúp điện hả?'] }], [7.6, { cho: 1, co: 'rung_den', sfx: 's_cong_tac', v: { vy: { s: 'U0' } } }], [8.4, { noi: ['vy', 'Ủa, ai cầm đèn vậy?'] }], [10.6, { cho: 1, cam: VE }], [11.8, { co: ['-tat', '-rung_den'] }]] },
    quet: { dai: 4, moc: [[0, { co: 'laq', sfx: 's_dung', cam: [320, 1200, 1.6, .5], v: { vy: { s: 'U5' } } }], [.8, { noi: ['vy', 'Thấy rồi! Giữ yên đó nha.'] }], [3.4, { cho: 1, cam: VE, nguy: -10 }]] },
    nen: { dai: 4.6, moc: [[0, { co: 'lan', sfx: 's_dung', cam: [420, 860, 1.6, .5], v: { moc: { mo: 0, trong: .01 } } }], [.8, { noi: ['vy', 'Có đèn cầy. Mà... ai đứng trong góc vậy ta?'] }], [4.2, { cho: 1, cam: VE, nguy: -10 }]] },
    cau: { dai: 4.6, moc: [[0, { sfx: 's_cong_tac', cam: [840, 800, 1.8, .5], v: { moc: { mo: 0, trong: .01 } } }], [.8, { noi: ['vy', 'Cầu dao còn nguyên. Đâu có cúp điện. Có người tắt.', [560, 1200]] }], [4.2, { cho: 1, cam: VE, nguy: -10 }]] },
    hinh: { dai: 12, moc: [[0, { cam: [395, 560, 2.8, .7], v: { moc: { mo: 0, trong: .01 } } }], [1.2, { co: 'them_nguoi', sfx: 's_lanh' }], [2.4, { noi: ['vy', 'Nhà có bốn người mà. Người thứ năm này... là người đang cầm đèn hả?', [560, 1300]] }], [6, { cho: 1, co: 'tat' }], ...hu(6.2, 'hu', {}, { im: 1.4, dai: 1.3, k1: 1.2 }), [9.2, { sfx: 's_go3', rm: [60, 180, 60, 180, 60] }], [10, { co: '-tat', noi: ['moc', 'Trong này rỗng không?'] }], [12, { cho: 1 }]] },
    cua: { dai: 4, moc: [[0, { sfx: 's_san2', v: { vy: { x: 900, y: 1500, k: .56, trong: 1.2 } }, cam: [900, 1000, 1.4, .8] }], [1.4, { sfx: 's_mo_cs' }], [1.8, { noi: ['vy', 'Không có ai hết. Đóng cửa lại đã.'] }], [3.8, { cho: 1 }]] },
    guong: { dai: 5.4, moc: [[0, { co: 'tat', sfx: 's_lanh', v: { moc: { mo: 0, trong: .01 } } }], [.8, { hu: ['hu', 1, 1, 1.35], sfx: 's_hu', rung: 2, tim: -1, nguy: 14 }], [2, { co: '-tat', noi: ['vy', 'Đừng rọi vô gương! Nó thấy bạn đó!'] }], [5, { cho: 1 }]] },
    thay: { dai: 5, moc: [[0, { v: { moc: { s: 'W0', trong: .1 } }, sfx: 's_cot_ket', cam: [800, 900, 1.6, .4] }], [1, { noi: ['moc', 'Đèn sáng ghê. Ai cầm vậy cà?'] }], [3, { cho: 1, ...mat({ sfx: 's_chom' }), cam: VE, v: { moc: { mo: 0, trong: .2 } } }]] },
    choi: { dai: 4.4, moc: [[0, { v: { vy: { s: 'U0', nhip: 'lac' } }, sfx: ['s_ram'], rung: 1.2, co: 'nga' }], [.4, { v: { vy: { nhip: '' } }, noi: ['vy', 'Chói quá! Té cái ghế rồi!'], ...mat({ sfx: 's_chom' }) }], [3.8, { cho: 1 }]] },
    thang: { dai: 18, moc: [[0, { toi: [1, .3], co: 'im' }], [1, { co: 'sangden', v: { vy: { s: 'U1', x: 540, y: 1700, k: .86 }, moc: { mo: 0 } }, cam: [540, 1250, 1.5, .01] }], [1.4, { toi: [0, 1.4], sfx: 's_lua' }], [3, { noi: ['vy', 'Cảm ơn nha. Mà bạn là ai?'] }], [5.2, { cho: 1, sfx: 's_tim1' }], [7, { noi: ['vy', 'Nhà có bốn người. Vậy kêu bạn là Năm nha.'] }], [10, { cho: 1, sfx: 's_go3', cam: [560, 1200, 1.7, 1] }], [12, { noi: ['moc', 'Một.', [900, 760]] }], ...tiep(13.4, 'Một.')] },
    thua: { dai: 13, moc: [[0, { co: ['im', 'tat'], sfx: 's_cong_tac' }], [1.4, { sfx: 's_cuon' }], [2.4, { noi: ['moc', 'Cao chừng này. Ngang chừng này.'] }], [5, { cho: 1, sfx: 's_cuon' }], [6, { noi: ['moc', 'Vừa khít.'] }], [7.4, { cho: 1, hu: ['hu', 1, 1, 1.4], sfx: 's_hu', rung: 2, toi: [1, .01] }], ...tiep(8.8, 'Đo cho vừa')] },
  },
  lop: [
    [1.4, (g, s, A) => { if (!s.co.laq) anh(g, A['cu/m18-c1'], 235, 1212, 82); if (!s.co.lan) anh(g, A.b0, 390, 712, 92); anh(g, A.b2, 872, 760, 96); anh(g, A[s.co.them_nguoi ? 'b4' : 'b3'], 395, 545, 160); if (s.co.nga) anh(g, A.b5, 230, 1640, 190); }], mepTu(21),
  ],
});

// ---------- màn 22
const KHACH = [{ s: 'b0', that: 1, noi: ['me', 'Mưa gì mà mưa dữ! Mở cửa cho mẹ coi!'] }, { s: 'b1', noi: ['ngoai', 'Mở cho Ngoại, ướt hết trơn rồi nè.'] }, { s: 'b2', that: 1, noi: ['bin', 'Chị Vy ơi, mở cho em với!'] }, { s: 'b3', noi: ['gia', 'Đừng tin con ở trong! Tui mới là Vy!'] }, { s: null, noi: null }];
const BAY22 = ['chom', 'la', 'gio'], KH = ['x_me', 'x_ngoai', 'x_bin', 'x_gia'], RONG = 400;
export const m22 = taoMan({
  so: 22, cauThem: KHACH.map((k) => k.noi).filter(Boolean), ten: 'Ai gõ cửa?', thanh: 'Cửa sắp bung', hoi: 'Vy nói chuyện với Năm. Mà Mẹ hỏi: Năm nào?', tde: ['Năm nào?', 'Vạch trên cửa'], ket: [['b0', 'Năm nào?'], ['b4', 'Vạch trên cửa']],
  hinh: ['nen', 'cua', 'b0', 'b1', 'b2', 'b3', 'b4', 'b5', 'U5', 'U6', 'hu', 'm21/hu', 'cu/m11-b0', 'cu/m11-b6', 'chung/tu8'], mau: { ...NHA, gia: ['#2a2412', '#ffe08a', '#7a5d1c'] }, tiengNen: { nen_mua: .6 }, sang: [], cho: { me: [540, 500], ngoai: [540, 500], bin: [540, 500], gia: [540, 500], moc: [540, 760], vy: [250, 1560] },
  den: (s) => s.co.trongnha ? { nen: [150, 140, 128], d: [] } : { nen: [214, 210, 206], d: [] }, veNen: (g, s, A) => g.drawImage(A.cua, 0, 0, 1080, 1920), vai: { vy: { s: 'U5', x: 180, y: 2030, k: .74, z: 8, dau: .97 } }, noi: {}, mon: {},
  tro: { gat: {
    moi: (s) => { const i = KH.filter((k) => s.co[k]).length; s.ra.push({ sfx: 's_go3' }); s.khach = i; return { i, dx: 0, noi: 0, het: 10 }; },
    buoc(s, q, dt, tay) {
      const K = KHACH[q.i]; q.het -= dt; if (!q.noi && q.t > .9 && K.noi) { q.noi = 1; ghiCau(s, 22, K.noi, 1.5 + K.noi[1].length * .055); } if (!K.s && Math.floor(q.t / 2.6) > (q.go || 0)) { q.go = Math.floor(q.t / 2.6); s.ra.push({ sfx: 's_go3' }); }
      if (tay.xuong) q.dx = tay.x - tay.x0; else if (tay.tha || q.dx) { if (Math.abs(q.dx) > 190) { const mo = q.dx > 0; q.dx = 0; if (mo === !!K.that) return true; return mo ? K.s ? 'chom' : 'gio' : 'la'; } q.dx *= .8; if (Math.abs(q.dx) < 2) q.dx = 0; } s.dxCua = q.dx; return q.het <= 0 ? 'la' : null;
    },
    tu(s, q, sai) { const K = KHACH[q.i], p = kep((q.t - 4.3) / .7, 0, 1), h = (K.that ? 1 : -1) * (sai ? -1 : 1); return q.t < 4.1 || q.t > 5.2 ? null : { x: 540 + h * 300 * p, y: 1100, xuong: p < 1 }; },
    ve(g, s, A, api, q) { const d = q.dx; for (const [t, x, m, k] of [['ĐUỔI', 190, '#ff6a50', d < 0 ? -d : 0], ['MỞ', 890, '#7be08a', d > 0 ? d : 0]]) { g.save(); g.globalAlpha = .55 + .45 * kep(k / 190, 0, 1); chuTo(g, api, t, x, 1480, 74 + 34 * kep(k / 190, 0, 1), m); g.restore(); } g.fillStyle = 'rgba(10,10,14,.8)'; api.vien(g, 240, 1700, 600, 26, 13); g.fill(); g.fillStyle = q.het < 3 ? '#e0452f' : '#ffd05a'; api.vien(g, 243, 1703, Math.max(20, 594 * q.het / 10), 20, 10); g.fill(); },
  } },
  buoc: [
    { tro: 'gat', viec: 'me', dung: 1, goi: 'Trời mưa thì người ta phải làm sao?', nhan: 'GẠT PHẢI để mở, GẠT TRÁI để đuổi' }, { tro: 'gat', viec: 'ngoai', dung: 1, can: 'me', goi: 'Coi lại đồ của Ngoại coi. Ướt chỗ nào đâu?', nhan: 'Mưa thì phải ướt' }, { tro: 'gat', viec: 'bin', dung: 1, can: 'ngoai', goi: 'Mặt tái chưa chắc là ma. Ướt không?', nhan: 'Nhìn cho kỹ rồi hãy gạt' },
    { tro: 'gat', viec: 'gia', dung: 1, can: 'bin', goi: 'Người nhà không ai cầm thước hết!', nhan: 'Người nhà không ai cầm thước' }, { tro: 'gat', viec: 'trong', dung: 1, can: 'gia', goi: 'Không thấy ai thì mở cho ai?', nhan: 'Có ai không?' }, ...BAY22.map((viec) => ({ tro: 'gat', viec })),
  ], bayQuay: 0, ranh: [['vy', 'Năm nhìn giùm tui. Mắt Năm tinh hơn.'], ['vy', 'Nhìn cho kỹ nha.']],
  viec: {
    mo: { dai: 9, moc: [[0, { toi: [1, .01], cam: [540, 1200, 1.4, .01], sfx: 's_set_xa' }], [.4, { toi: [0, 1.2] }], [1.4, { sfx: 's_go3' }], [2.8, { noi: ['vy', 'Năm nhìn giùm tui. Mắt Năm tinh hơn.'] }], [5, { cho: 1, cam: [280, 960, 1.8, .7], noi: ['vy', 'Nhớ nha: mưa thì phải ướt. Người nhà không ai cầm thước.', [540, 1500]] }], [8.4, { cho: 1, cam: VE }]] },
    me: { dai: 4.4, moc: [[0, { co: 'mocua', sfx: 's_mo_cs' }], [.8, { noi: ['me', 'Lấy cho mẹ cái khăn coi.'] }], [2.8, { cho: 1, noi: ['vy', 'Mẹ thiệt rồi!'] }], [4, { cho: 1, co: '-mocua', nguy: -12 }]] },
    ngoai: { dai: 5, moc: [[0, { sfx: 's_khoa_xe', noi: ['vy', 'Ngoại nói ướt mà khô queo vậy?'] }], [2.4, { cho: 1, co: 'nut_mat', sfx: 's_cot_ket' }], [4.4, { co: '-nut_mat', nguy: -12 }]] },
    bin: { dai: 5, moc: [[0, { co: 'mocua', sfx: 's_mo_cs' }], [.8, { noi: ['bin', 'Nãy giờ em thấy có ai nhìn mình hoài.'] }], [4, { cho: 1, co: '-mocua', nguy: -12 }]] },
    gia: { dai: 5, moc: [[0, { sfx: 's_khoa_xe', noi: ['vy', 'Trong túi có cây thước kìa! Không mở!'] }], [2.6, { cho: 1, co: 'lo_mat', sfx: 's_cot_ket' }], [4.4, { co: '-lo_mat', nguy: -12 }]] },
    trong: { dai: 8.6, moc: [[0, { noi: ['vy', 'Không có ai mà sao vẫn gõ...'] }], [2, { cho: 1, cam: [540, 960, 1.5, 1] }], ...hu(3, 'hu', {}, { im: 1.4, dai: 1.4, k1: 1.25 }), [6.4, { noi: ['moc', 'Có người ở trong. Tốt.'] }], [8.4, { cho: 1 }]] },
    chom: { dai: 5, moc: [[0, { sfx: 's_mo_cs', co: 'im' }], [1, { hu: ['m21/hu', 1, 1, 1.4], sfx: 's_hu', rung: 2, tim: -1, nguy: 14, co: '-im' }], [2.2, { noi: ['ngoai', 'Cửa này gỗ tốt ghê.'] }], [4.6, { cho: 1 }]] },
    la: { dai: 4.4, moc: [[0, { sfx: 's_ram', rung: .8, noi: ['vy', 'Trời ơi, người nhà mình mà! Nhìn lại đi!'], ...mat({ sfx: 's_chom' }) }], [4, { cho: 1 }]] },
    gio: { dai: 4.6, moc: [[0, { sfx: ['s_mo_cs', 's_lanh'], co: 'mocua' }], [1, { noi: ['vy', 'Có dấu chân mạt cưa... chỉ có vô, không có ra.'], ...mat({ sfx: 's_chom' }) }], [4.2, { cho: 1, co: '-mocua' }]] },
    thang: { dai: 17, moc: [[0, { toi: [1, .3] }], [.8, { co: ['trongnha', 'im'], toi: [0, 1.2], v: { vy: { s: 'U5', x: 880, y: 1760, k: .8 } }, cam: [540, 1240, 1.4, .01] }], [2.2, { noi: ['me', 'Nãy con nói chuyện với ai vậy?', [330, 880]] }], [4.4, { noi: ['vy', 'Dạ, với Năm.', [860, 1080]] }], [6.2, { cho: 1, noi: ['me', 'Năm nào? Dì Năm bán cá hả?', [330, 880]] }], [8.8, { cho: 1, sfx: 's_go3' }], [10.4, { noi: ['moc', 'Hai.', [540, 620]] }], ...tiep(11.8, 'Hai.')] },
    thua: { dai: 13, moc: [[0, { co: 'im', sfx: 's_sap', toi: [1, .1] }], [1.6, { co: 'vach', v: { vy: { mo: 0, trong: .01 } }, toi: [0, 1.4], sfx: 's_chim' }], [3.4, { cam: [760, 900, 1.8, 1.4], sfx: 's_viet' }], [5, { noi: ['moc', 'Chừng này. Mai đóng.', [560, 1300]] }], [7.6, { cho: 1, toi: [1, .1], sfx: 's_boom' }], ...tiep(8.8, 'Vạch trên cửa')] },
  },
  lop: [
    [2, (g, s, A) => { // lỗ nhòm lớn: thấy thềm nhà và khách
      if (s.co.trongnha) { g.fillStyle = '#2b2320'; g.fillRect(0, 0, 1080, 1920); const q = g.createRadialGradient(540, 700, 40, 540, 900, 900); q.addColorStop(0, '#8a6a42'); q.addColorStop(1, '#241a14'); g.fillStyle = q; g.fillRect(0, 0, 1080, 1920); for (const [t, x, k] of [['cu/m11-b0', 330, .8], ['cu/m11-b6', 620, .72]]) { const im = A[t]; g.drawImage(im, x - im.width * k / 2, 1560 - im.height * k, im.width * k, im.height * k); } g.fillStyle = '#5a3d26'; g.fillRect(0, 1430, 1080, 490); g.fillStyle = '#6d4b30'; g.fillRect(0, 1430, 1080, 40); return; }
      if (s.co.vach) { g.strokeStyle = 'rgba(240,235,220,.9)'; g.lineWidth = 9; g.lineCap = 'round'; for (const [y, w] of [[1240, 90], [1120, 90], [820, 190]]) { g.beginPath(); g.moveTo(640, y); g.lineTo(640 + w, y - 6); g.stroke(); } return; }
      const X = 540 + (s.dxCua || 0) * .5, Y = 900, r = RONG, i = s.khach ?? 0, K = s.viec?.k === 'mo' ? null : KHACH[i]; g.save(); g.fillStyle = '#0a0a0c'; g.beginPath(); g.arc(X, Y, r + 34, 0, 7); g.fill(); g.strokeStyle = '#8a6a2c'; g.lineWidth = 26; g.beginPath(); g.arc(X, Y, r + 18, 0, 7); g.stroke(); g.strokeStyle = '#d9b25a'; g.lineWidth = 6; g.beginPath(); g.arc(X, Y, r + 28, 0, 7); g.stroke(); g.beginPath(); g.arc(X, Y, r, 0, 7); g.clip(); g.drawImage(A.nen, X - 560, Y - 960, 1120, 1991);
      if (K?.s && !(s.viec && s.co['x_' + s.viec.k])) { let t = K.s; if (s.co.nut_mat) t = 'b4'; if (s.co.lo_mat) t = 'b5'; const im = A[t], k = .76; g.fillStyle = 'rgba(0,0,0,.4)'; g.beginPath(); g.ellipse(X, Y + 365, 130, 18, 0, 0, 7); g.fill(); g.drawImage(im, X - im.width * k / 2, Y + 370 - im.height * k * (1 + .006 * S(s.t * 2.2)), im.width * k, im.height * k); }
      g.strokeStyle = 'rgba(180,210,235,.5)'; g.lineWidth = 3; g.beginPath(); for (let j = 0; j < 40; j++) { const y = Y - 460 + ((s.t * (900 + j * 31 % 400) + j * 211) % 920), x = X - 440 + j * 97 % 900 - (y - Y) * .18; g.moveTo(x, y); g.lineTo(x - 8, y + 44); } g.stroke(); if (s.co.mocua) { g.fillStyle = 'rgba(255,235,190,.35)'; g.fillRect(X - r, Y - r, r * 2, r * 2); } const v = g.createRadialGradient(X, Y, r * .55, X, Y, r); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.75)'); g.fillStyle = v; g.fillRect(X - r, Y - r, r * 2, r * 2); g.restore();
    }], mepTu(22),
  ],
});

// ---------- màn 23. bao: ông bào mấy giây, nhin: quay lại mấy giây, gia: ngừng giả
const DUONG23 = [[80, 1770, 1000], [1000, 1715, 80], [80, 1665, 1000], [1000, 1620, 80], [80, 1590, 800]], LUOT23 = [{ bao: 2.4, nhin: 1.3, di: 3.4 }, { bao: 2.2, nhin: 1.2, di: 3.2, gia: 1 }, { bao: 1.5, nhin: 1.1, di: 3 }, { bao: 3, nhin: 1.2, di: 3.4, lau: 1.7 }, { bao: 1.9, nhin: 3, di: 3 }], BAY23 = ['toi', 'van', 'hatxi'];
export const m23 = taoMan({
  so: 23, ten: 'Bào xong chưa?', thanh: 'Ông Mộc nghi ngờ', hoi: 'Trong sổ ghi ba cái tủ. Cái thứ ba nằm ở đâu?', tde: ['Cỡ: vừa người đóng', 'Hàng trưng bày'], ket: [['b1', 'Cỡ: vừa người đóng'], ['b4', 'Hàng trưng bày']],
  hinh: ['nen', 'U2', 'U3', 'U5', 'V2', 'W0', 'W1', 'W2', 'W3', 'W6', 'b0', 'b1', 'b2', 'b3', 'b4', 'hu', 'chung/tu8'], mau: { ...NHA, khach: ['#e6e2d6', '#2b2a22', '#2b2a22'] }, tiengNen: { nen_de: .2 }, sang: [[540, 800, 620, 96, 80, 44], [540, 1550, 700, 60, 56, 48]],
  vai: { moc: { s: 'W2', x: 540, y: 1470, k: .74, z: 4, bong: 1, dau: .97 }, vy: { s: 'U3', x: 80, y: 1770, k: .72, z: 7, bong: 1, dau: .97 } }, noi: {}, mon: {},
  tro: { di: {
    moi: (s) => { const i = ['x_c1', 'x_c2', 'x_c3', 'x_c4'].filter((k) => s.co[k]).length; return { i, p: 0, pha: 'bao', het: LUOT23[i].bao, lau: 0, lo: 0, n: 0, tk: 0 }; },
    buoc(s, q, dt, tay) {
      const L = LUOT23[q.i], D = DUONG23[q.i], di = tay.xuong, m = s.vai.moc; q.het -= dt; if (q.pha === 'bao' && (q.tk -= dt) <= 0) { q.tk = .55; s.ra.push({ sfx: 's_bao' }); }
      if (q.het <= 0) { if (q.pha === 'bao') { q.pha = 'ngung'; q.het = .75; m.s = 'W3'; } else if (q.pha === 'ngung') { const gia = L.gia && q.n++ % 2 === 0; q.pha = gia ? 'bao' : 'nhin'; q.het = gia ? L.bao : L.nhin; m.s = gia ? 'W2' : 'W0'; if (!gia) s.ra.push({ sfx: 's_cot_ket' }); } else { q.pha = 'bao'; q.het = L.bao; m.s = 'W2'; q.tk = 0; } m.td = s.t; }
      if (di) { q.p += dt / L.di; q.lau += dt; if ((q.bt = (q.bt || 0) - dt) <= 0) { q.bt = .4; s.ra.push({ sfx: 's_dat' }); } } else q.lau = 0; const v = s.vai.vy; Object.assign(v, { x: D[0] + (D[2] - D[0]) * Math.min(1, q.p), y: D[1] - (di ? Math.abs(S(s.t * 10)) * 10 : 0), k: .72 - q.i * .03, lat: D[2] > D[0] ? 1 : -1, s: di ? 'U2' : 'U3', tw: {} });
      q.lo = di && q.pha === 'nhin' ? q.lo + dt : 0; if (q.p >= 1) { m.s = 'W2'; return true; } if (q.lo > .22) { return 'toi'; } if (L.lau && q.lau > L.lau) return 'hatxi'; return null;
    },
    tu(s, q, sai) { const L = LUOT23[q.i], o = { x: 540, y: 1560, xuong: 0 }; if (sai) return { ...o, xuong: 1 }; o.xuong = q.pha === 'bao' && q.het > .1 && !(L.lau && q.lau > L.lau - .3) && !(L.lau && q.nghi > s.t) ? 1 : 0; if (L.lau && q.lau > L.lau - .3) q.nghi = s.t + .4; return o; },
    ve(g, s, A, api, q) { const n = q.pha; chuTo(g, api, n === 'bao' ? 'rột... rột...' : n === 'ngung' ? '...' : '!', 540, 560, n === 'nhin' ? 200 : 84, n === 'bao' ? '#ffe08a' : n === 'ngung' ? '#ffb060' : '#ff5a3c'); if (LUOT23[q.i].lau) { const v = s.vai.vy; g.fillStyle = 'rgba(10,10,14,.8)'; api.vien(g, v.x - 90, v.y - 660, 180, 22, 11); g.fill(); g.fillStyle = '#e8c890'; api.vien(g, v.x - 88, v.y - 658, Math.max(16, 176 * Math.min(1, q.lau / 1.7)), 18, 9); g.fill(); } },
  } },
  buoc: [
    { tro: 'di', viec: 'c1', dung: 1, goi: 'Giữ tay cho tui đi, buông tay cho tui đứng!', nhan: 'GIỮ để đi, ông ngừng bào thì BUÔNG' }, { tro: 'di', viec: 'c2', dung: 1, can: 'c1', goi: 'Ổng giả bộ ngừng đó. Khoan, đừng đi vội!', nhan: 'Coi chừng ông ngừng giả' }, { tro: 'di', viec: 'c3', dung: 1, can: 'c2', goi: 'Bước cùng lúc với tiếng bào.', nhan: 'Còn tiếng bào mới đi' },
    { tro: 'di', viec: 'c4', dung: 1, can: 'c3', goi: 'Bụi quá, nhảy mũi bây giờ! Đi ít ít thôi.', nhan: 'Bụi quá! Đi từng khúc ngắn' }, { tro: 'di', viec: 'so', dung: 1, can: 'c4', goi: 'Cuốn sổ kìa! Ổng nhìn lâu lắm, đứng im luôn nha.', nhan: 'Tới lấy cuốn sổ' }, ...BAY23.map((viec) => ({ tro: 'di', viec })),
  ], bayQuay: 0, ranh: [['vy', 'Ổng ngừng tay thì cản tui lại nha.']],
  viec: {
    mo: { dai: 9.4, moc: [[0, { toi: [1, .01], cam: [540, 1000, 1.5, .01] }], [.3, { toi: [0, 1.2], sfx: 's_bao' }], [1.2, { sfx: 's_bao' }], [2, { sfx: 's_bao', cam: [160, 1500, 1.7, .8] }], [2.6, { noi: ['vy', 'Ổng kìa. Năm coi giùm, ổng ngừng tay thì cản tui lại nha.'] }], [6.4, { cho: 1, cam: [560, 900, 1.6, .8], sfx: 's_lanh' }], [8.6, { cam: VE }]] },
    c1: { dai: 2, moc: [[0, { sfx: 's_dung' }], [.2, { noi: ['vy', 'Qua được một đoạn rồi.'] }], [1.8, { cho: 1, nguy: -8 }]] }, c2: { dai: 2, moc: [[0, { sfx: 's_dung' }], [.2, { noi: ['vy', 'Ổng khôn dữ.'] }], [1.6, { cho: 1, nguy: -8 }]] }, c3: { dai: 2, moc: [[0, { sfx: 's_dung' }], [.2, { noi: ['vy', 'Bụi... bụi quá...'] }], [1.6, { cho: 1, nguy: -8 }]] }, c4: { dai: 2, moc: [[0, { sfx: 's_dung' }], [.2, { noi: ['vy', 'Xém nhảy mũi.'] }], [1.6, { cho: 1, nguy: -8 }]] },
    so: { dai: 12, moc: [[0, { v: { vy: { s: 'U3', x: 850, y: 1560 } }, cam: [760, 1200, 1.6, .6], co: 'lay' }], [1, { v: { moc: { s: 'W1' } }, sfx: 's_ngung', co: 'im', cam: [540, 1050, 1.6, .8] }], ...hu(2.6, 'hu', { sfx: ['s_hu', 's_cot_ket'] }, { im: 1.6, dai: 1.3, k1: 1.2 }), [6, { noi: ['moc', 'Ai đó?'] }], [7.6, { cho: 1, v: { moc: { s: 'W2' } }, sfx: 's_bao' }], [8.6, { noi: ['vy', 'Phù...'], cam: VE }], [10, { cho: 1 }]] },
    toi: { dai: 5, moc: [[0, { toi: [1, .05], sfx: 's_chop', co: 'im' }], [1, { hu: ['hu', 1, 1, 1.35], sfx: 's_hu', rung: 2, tim: -1, nguy: 14, co: '-im', toi: [0, .1] }], [2.2, { noi: ['moc', 'Đứng yên, tui đo chút.'], v: { moc: { s: 'W6' } } }], [4.6, { cho: 1, v: { moc: { s: 'W2' } } }]] },
    van: { dai: 4.4, moc: [[0, { sfx: 's_cot_ket', co: 'van' }], [1, { v: { moc: { s: 'W0' } }, noi: ['moc', 'Ván kêu là có người đứng lên.'], ...mat({ sfx: 's_chom' }) }], [4, { cho: 1, co: '-van', v: { moc: { s: 'W2' } } }]] },
    hatxi: { dai: 4.4, moc: [[0, { v: { vy: { s: 'V2', k: .6 } }, noi: ['vy', 'Hắt... xì!'], sfx: 's_nhay_mui' }], [1.2, { v: { moc: { s: 'W0' } }, ...mat({ sfx: 's_chom' }) }], [2, { noi: ['moc', 'Sống lâu.'] }], [3.8, { cho: 1, v: { moc: { s: 'W2' }, vy: { s: 'U3', k: .66 } } }]] },
    thang: { dai: 20, moc: [[0, { toi: [1, .3], co: 'im' }], [.8, { co: 'doc', toi: [.4, .8] }], [1.4, { noi: ['vy', 'Cái thứ nhất: thằng Út. Cái thứ hai: má thằng Út.', [540, 480]] }], [4.6, { noi: ['vy', 'Cái thứ ba: chưa có tên. Cỡ: vừa người đóng.', [540, 480]] }], [8, { noi: ['vy', 'Hai cái tủ nhà mình là của ổng. Vậy cái thứ ba nằm ở đâu?', [540, 480]] }], [11.6, { cho: 1, toi: [1, .1] }], [12.6, { noi: ['moc', 'Ba.', [540, 900]] }], ...tiep(13.8, 'Ba.')] },
    thua: { dai: 13, moc: [[0, { co: 'im', sfx: 's_ngung', toi: [1, .4] }], [1.4, { co: ['bup', 'sang'], v: { vy: { mo: 0, trong: .01 }, moc: { mo: 0, trong: .01 } }, toi: [0, 1.4], sfx: 's_chim', cam: [540, 1150, 1.5, .01] }], [3.4, { noi: ['khach', 'Khéo ghê, nhìn y như đang nín thở.', [540, 640]] }], [6, { cho: 1, cam: [540, 960, 2.6, 1.4], sfx: 's_tho' }], [8, { toi: [1, .1], sfx: 's_boom' }], ...tiep(9, 'Hàng trưng bày')] },
  },
  lop: [
    [1.5, (g, s, A) => { // bóng ông Mộc trên vách đang nhìn ra, dù ông quay lưng
      if (!s.co.bup) { const im = A.W0, k = .86; g.save(); g.globalAlpha = .34; g.filter = 'brightness(0)'; g.drawImage(im, 660, 1080 - im.height * k, im.width * k, im.height * k); g.restore(); g.fillStyle = 'rgba(230,220,190,.5)'; for (const d of [-15, 15]) { g.beginPath(); g.arc(660 + im.width * k / 2 + d, 1080 - im.height * k * .925, 5, 0, 7); g.fill(); } } if (!s.co.lay) anh(g, A.b0, 850, 1080, 130); }],
    [4.5, (g, s, A) => { if (s.vai.moc.s === 'W2' && s.vai.moc.mo > .5) { g.save(); for (let i = 0; i < 9; i++) { const p = (s.t * 1.6 + i / 9) % 1; g.strokeStyle = `rgba(236,206,150,${1 - p})`; g.lineWidth = 7; g.beginPath(); g.arc(690 + p * 150 + i * 7, 1120 - S(p * PI) * 90 + p * 170, 11, p * 9, p * 9 + 4); g.stroke(); } g.restore(); } if (s.co.van) anh(g, A.b3, s.vai.vy.x, 1760, 300); if (s.co.bup) { const im = A.b4, k = 1.05; g.drawImage(im, 540 - im.width * k / 2, 1600 - im.height * k, im.width * k, im.height * k); } anh(g, A.b2, 250, 1500, 210); }],
    [101, (g, s, A, api) => { if (!s.co.doc || s.bien) return; anh(g, A.b1, 540, 1000, 1000); g.save(); g.fillStyle = '#3a2a1c'; g.font = '400 46px "Tủ",serif'; g.textAlign = 'center'; [['1. Thằng Út', 330, 900], ['2. Má thằng Út', 330, 1000], ['3. (chưa có tên)', 755, 900], ['Cỡ: vừa', 755, 990], ['người đóng', 755, 1060]].forEach(([t, x, y]) => g.fillText(t, x, y)); g.restore(); }], mepTu(23),
  ],
});
