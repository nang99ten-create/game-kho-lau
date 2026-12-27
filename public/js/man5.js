// Màn 5: Dấu tay phía trong. Chà màn hình để lau lớp mờ trên kính, thấy mắt sáng thì nhấc tay. Sau đó vuốt dán băng keo, rồi kéo màn.
import { taoMan } from './may.js'; import { VE, hu, mat, het, xem, noiT, lac, vongSang, thanhNgang, anh } from './do-nghe.js';
const S = Math.sin, C = Math.cos, O = 40, COT = 27, HANG = 26; // lưới 40 điểm ảnh để đo đã lau được bao nhiêu
const KINH = [[262, 118], [400, 78], [550, 62], [700, 78], [822, 118], [856, 300], [918, 440], [968, 520], [972, 1014], [126, 1014], [130, 520], [180, 440], [238, 300]];
const VUNG = [[330, 640, 176], [555, 400, 190], [735, 700, 190]], NUT = [[742, 330], [600, 470], [668, 610], [492, 742], [560, 860], [430, 965]];
const lay = (s) => (s.luoi ??= new Uint8Array(COT * HANG)), xong = (s, [x, y, r]) => { const l = lay(s); let c = 0, n = 0; for (let j = 0; j < HANG; j++) for (let i = 0; i < COT; i++) if (Math.hypot(i * O + 20 - x, j * O + 20 - y) < r) { n++; c += l[j * COT + i]; } return c / n; };
function chui(s, x, y, r = 84) { const l = lay(s), d = (s.net ??= []), e = d.at(-1); if (e && Math.hypot(e[0] - x, e[1] - y) < 14) return; d.push([x, y, r]); for (let j = 0; j < HANG; j++) for (let i = 0; i < COT; i++) if (Math.hypot(i * O + 20 - x, j * O + 20 - y) < r) l[j * COT + i] = 1; }
const lauSach = (s, v) => { for (let a = 0; a < 5; a++) for (let b = 0; b < 7; b++) chui(s, v[0] + v[2] * .8 * C(a * 1.26 + b) * b / 7, v[1] + v[2] * .8 * S(a * 1.26 + b) * b / 7, 90); };
const doan = (p) => { const k = Math.min(NUT.length - 1.001, p * (NUT.length - 1)), i = Math.floor(k), f = k - i; return [NUT[i][0] + (NUT[i + 1][0] - NUT[i][0]) * f, NUT[i][1] + (NUT[i + 1][1] - NUT[i][1]) * f]; };
const BAY = ['dap', 'ha', 'dap'], cat = (g) => { g.beginPath(); KINH.forEach((p, i) => (i ? g.lineTo(...p) : g.moveTo(...p))); g.closePath(); g.clip(); }, kho = new WeakMap();
const NHAN = 'CHÀ NGÓN TAY lên chỗ khoanh tròn để lau kính';
export const m5 = taoMan({
  so: 5, dem: 55, ten: 'Dấu tay phía trong', thanh: 'Kính sắp nứt', chinh: 'men', hoi: 'Bạn đang nhìn vô hồ, hay có ai đang nhìn bạn qua màn hình?', tde: ['Nuôi trong hồ', 'Đổi ca trực'], ket: [['ket', 'Nuôi trong hồ'], ['hu', 'Đổi ca trực']],
  hinh: ['nen', 'hu', 'ket', 'b0', 'b1', 'b2', 'b3', 'b4', 'b5', 'c0', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8'], mau: { nang: ['#0f3a38', '#d6fff2', '#5fd0b8'], be: ['#fff3cf', '#4a2f10', '#4a2f10'] }, tiengNen: { nen_u: .25, nen_song: .3 }, den: () => null,
  vai: { ca: { s: 'c3', x: 330, y: 760, k: .4, z: 1.4, nhip: 'bay' }, nang: { s: 'c0', x: 700, y: 900, k: .72, z: 1.5, mo: 0, nhip: 'bay', dau: .95, mieng: 110 }, xo: { s: 'c7', x: 175, y: 1770, k: .36, z: 6, bong: 1, nhip: 'im' }, men: { s: 'b0', x: 820, y: 1800, k: .86, z: 7, bong: 1, dau: .97 } },
  noi: {}, mon: {}, cauThem: [['nang', 'Cô ơi, lau cho em nhìn cô với.']],
  tro: {
    lau: {
      moi(s) { const i = ['x_ca', 'x_tay'].filter((k) => s.co[k]).length; if (i === 2) Object.assign(s.vai.nang, { mo: 1, s: 'c0', x: 700, y: 960, k: .74, tw: {} }); Object.assign(s.vai.men, { s: 'b1', td: s.t }); return { i, pha: 0, het: 1.7 }; },
      buoc(s, q, dt, tay) {
        const V = VUNG[q.i], trong = tay.xuong && Math.hypot(tay.x - V[0], tay.y - V[1]) < V[2] + 60;
        if (q.i === 2) { // nàng cá nhìn thì phải nhấc tay
          if (!q.xin && q.t > .6) { q.xin = 1; noiT(s, ['nang', 'Cô ơi, lau cho em nhìn cô với.']); } q.het -= dt; if (q.het <= 0) { q.pha = (q.pha + 1) % 3; q.het = [1.7, .5, 1.1][q.pha]; const v = s.vai.nang; if (q.pha === 1) s.ra.push({ sfx: 's_lanh' }); if (q.pha === 2) Object.assign(v, { s: 'c1', td: s.t, x: 735, y: 930, k: .62 }); if (!q.pha) Object.assign(v, { s: 'c0', td: s.t, x: 700, y: 960, k: .74 }); }
          if (q.pha === 2 && tay.xuong) return BAY[s.sai % 3];
        }
        if (q.i < 2 && tay.nhan && !trong && tay.y < 1040 && (q.go = (q.go || 0) + 1) > 2) return 'dap'; // gõ bậy lên kính thì nó giật mình
        if (tay.xuong) { chui(s, tay.x, tay.y); if (trong && (q.am = (q.am || 0) - dt) <= 0) { q.am = .34; s.ra.push({ sfx: s.t % 1 < .5 ? 's_ket_nho' : 's_vai' }); } } q.p = xong(s, V); return q.p > .74 && (q.i < 2 || s.t >= s.noiXong) ? (lauSach(s, V), true) : q.t > 16 ? 'ha' : null;
      },
      tu(s, q, sai) { const V = VUNG[q.i]; if (sai && q.i < 2) return { x: 800, y: 860, xuong: q.t > .9 && q.t % .45 < .18 }; const nghi = q.i === 2 && (q.pha === 2 || q.pha === 1 && q.het < .25), y = (s.t * .5) % 2; return { x: V[0] + V[2] * .82 * S(s.t * 9), y: V[1] + V[2] * .8 * ((y < 1 ? y : 2 - y) * 2 - 1), xuong: q.t > .6 && !nghi && !(sai && q.pha !== 2) }; },
      ve(g, s, A, api, q) { const V = VUNG[q.i]; vongSang(g, s, V[0], V[1], V[2] + 12, q.pha ? '#ff5a3c' : '#ffe08a'); thanhNgang(g, api, 540, 1066, 460, (q.p || 0) / .74); if (q.pha) api.chu(g, q.pha === 2 ? 'NHẤC TAY RA!' : 'Nó sắp nhìn...', 540, 1190, q.pha === 2 ? 84 + 6 * S(s.t * 18) : 62, '#ff6a4c', '#14100f', 16, '700 {}px "Be Vietnam Pro",sans-serif'); },
    },
    dan: { // vuốt theo vết nứt
      moi(s) { Object.assign(s.vai.men, { s: 'b4', td: s.t }); s.bang ??= 0; s.bang = 0; return { p: 0 }; },
      buoc(s, q, dt, tay) { const [x, y] = doan(Math.min(1, q.p + .04)); if (tay.xuong && Math.hypot(tay.x - x, tay.y - y) < 125) { q.p += dt * .75; if ((q.am = (q.am || 0) - dt) <= 0) { q.am = .4; s.ra.push({ sfx: 's_bang' }); } } s.bang = Math.min(1, q.p); return q.p >= 1 ? true : q.t > 12 ? 'dap' : null; },
      tu(s, q, sai) { if (sai) return null; const [x, y] = doan(Math.min(1, q.p + .04)); return { x, y, xuong: q.t > .6 }; },
      ve(g, s, A, api, q) { const [x, y] = doan(q.p); api.vat(g, A.c6, x + 20, y + 10, .2, q.p * 9); vongSang(g, s, x, y, 92); },
    },
    keo: { // kéo màn xuống
      moi: () => ({ d: 0 }), buoc(s, q, dt, tay) { if (tay.xuong) q.d = Math.max(q.d, Math.min(760, tay.y - tay.y0)); if (q.d > 60 && (q.am = (q.am || 0) - dt) <= 0 && tay.xuong) { q.am = .5; s.ra.push({ sfx: 's_vai' }); } s.man5 = q.d / 760; return q.d >= 600 ? true : q.t > 12 ? 'dap' : null; },
      tu: (s, q, sai) => { if (sai) return null; const p = (q.t % 2.2 - .5) / 1.1; return { x: 540, y: 200 + 700 * Math.min(1, Math.max(0, p)), xuong: p > 0 && p < 1.15 }; }, ve(g, s, A, api, q) { if (q.d < 30) for (let i = 0; i < 3; i++) api.chu(g, '▼', 540, 330 + i * 110 + 26 * S(s.t * 6 - i), 80, '#ffe08a', '#14100f', 12, '700 {}px sans-serif'); },
    },
  },
  buoc: [
    { tro: 'lau', viec: 'ca', dung: 1, goi: 'Chà cái ô bên trái trước đi, dơ thấy sợ.', nhan: NHAN }, { tro: 'lau', viec: 'tay', dung: 1, can: 'ca', goi: 'Tới ô ở giữa. Lau cho sạch bong!', nhan: NHAN }, { tro: 'lau', viec: 'nang', dung: 1, can: 'tay', goi: 'Lúc nó nhìn mình thì rút tay ra liền!', nhan: 'CHÀ khi nó ngoảnh đi, nó nhìn thì NHẤC TAY' },
    { tro: 'dan', viec: 'keo', dung: 1, can: 'nang', goi: 'Kính nứt rồi! Dán băng keo dọc theo đường nứt!', nhan: 'VUỐT theo vết nứt để dán băng keo' }, { tro: 'keo', viec: 'che', dung: 1, can: 'keo', goi: 'Che nó lại! Kéo màn xuống!', nhan: 'VUỐT TỪ TRÊN XUỐNG để kéo màn' }, ...BAY.map((viec) => ({ tro: 'lau', viec })),
  ], bayQuay: 0,
  ranh: [['men', 'Lương có mấy đồng mà lau nguyên cái biển.'], ['men', 'Nước trong này sao lạnh dữ vậy ta?'], ['men', 'Nãy giờ có con cá nào chớp mắt đâu.']],
  viec: {
    mo: { dai: 5.4, moc: [[0, { toi: [1, .01], cam: [540, 560, 1.3, .01] }], [.2, { toi: [0, .9], cam: [800, 1300, 1.6, 1.2] }], [1, { noi: ['men', 'Khách coi cá mà bôi tay như bôi mỡ vậy trời!'] }], [4, { cho: 1, cam: VE }]] },
    ca: { dai: 3.4, moc: [[0, { cam: [360, 680, 1.8, .5], sfx: 's_dung', v: { ca: { k: .5, trong: .3 }, men: { s: 'b2', x: 760 } } }], [.4, { noi: ['men', 'Nhìn gì? Tui có thiếu nợ mày đâu!', [560, 1180]] }], [2.4, { cho: 1, cam: VE, v: { ca: { k: .4, x: -160, trong: 1.6 } }, sfx: 's_tom', nguy: -10 }]] },
    tay: { dai: 4, moc: [[0, { co: 'dau', cam: [555, 470, 1.8, .6], sfx: 's_lanh', v: { men: { s: 'b2', x: 760 } } }], [.8, { noi: ['men', 'Ủa? Dấu tay này... nằm ở mặt trong?', [600, 1240]] }], [3.4, { cho: 1, cam: VE, nguy: -10 }]] },
    nang: { dai: 4.6, moc: [[0, { im: 1, v: { nang: { s: 'c2', x: 700, y: 960, k: .74, trong: .15 }, men: { s: 'b3', x: 800 } }, sfx: ['s_go3', 's_do_vo'], rung: 1.6, co: 'nut', fx: 'dam' }], [.9, { noi: ['men', 'Trời đất! Nứt kính rồi!'] }], [2.6, { cho: 1, v: { nang: { s: 'c1', x: 760, y: 900, k: .56, trong: .5 } }, nguy: -8 }]] },
    keo: { dai: 2.8, moc: [[0, { co: 'dan', sfx: 's_bang', v: { men: { s: 'b0' } } }], [.2, { noi: ['men', 'Băng keo trong, trị bá bệnh!'] }], [2.2, { cho: 1, nguy: -10 }]] },
    che: { dai: 6.4, moc: [[0, { co: 'man', v: { men: { s: 'b0' } }, sfx: 's_vai' }], [.4, { noi: ['men', 'Hết giờ tham quan nghen cưng!'] }], ...hu(2.6, 'hu', { v: { men: { s: 'b3' } } }, { im: 1.2, dai: 1.05, k1: 1.2 }), [5.4, { cam: VE }]] },
    dap: { dai: 3.4, moc: [[0, { im: 1, v: { nang: { s: 'c2', x: 560, y: 1020, k: 1.08, mo: 1, z: 2.3, trong: .1 }, men: { s: 'b3' } }, ...mat({ sfx: ['s_go3', 's_gao'] }), fx: 'dam' }], [1, { noi: ['men', 'Nó đập kính! Nó thấy tui rồi!'] }], [2.8, { cho: 1, v: (s) => ({ nang: { mo: s.co.x_tay ? 1 : 0, z: 1.5, trong: .4 } }) }]] },
    ha: { dai: 3.4, moc: [[0, { sfx: 's_tho', v: (s) => { s.net = []; s.luoi = null; for (const [k, i] of [['x_ca', 0], ['x_tay', 1]]) if (s.co[k]) lauSach(s, VUNG[i]); return { men: { s: 'b3' } }; } }], [.5, { noi: ['men', 'Ai hà hơi vô kính, mờ lại hết trơn!'], ...mat({ sfx: 's_chom' }) }], [3, { cho: 1 }]] },
    thang: { dai: 12.4, moc: [[0, { toi: [1, .4], co: 'im' }], [1, { sfx: 's_cong_tac' }], [1.3, { ...xem(0, 'ket', [560, 560, 2.2], [540, 900, 1.02], 4.6)[1], sfx: 's_tach' }], [2.4, { sfx: 's_tach' }], [3, { noi: ['be', 'Mẹ ơi, con này biết lau kính nè!', [850, 1010]] }], [5.4, { cho: 1, noi: ['men', 'Ủa... ai nhốt tui?', [560, 330]], sfx: 's_tach' }], [8, { cho: 1 }], ...het(8.8, 'Nuôi trong hồ')] },
    thua: { dai: 11, moc: [[0, { co: 'im', sfx: 's_ngung', toi: [1, .4] }], [1.2, { co: 'trong_ho', v: { men: { s: 'b5', x: 540, y: 1000, k: .74, z: 1.6, nhip: 'bay', trong: .01, mo: 1 }, nang: { s: 'c1', x: 540, y: 1960, k: 1.05, z: 8, mo: 1, trong: .01 }, ca: { mo: 0, trong: .01 } }, toi: [0, 1.4], sfx: 's_tom' }], [3, { noi: ['nang', 'Giờ tới phiên cô đứng cho em coi.'] }], [5.6, { cho: 1, hu: ['hu', 1, 1, 1.25], sfx: 's_hu', rung: 2, toi: [1, .01] }], ...het(7.2, 'Đổi ca trực')] },
  },
  lop: [
    [1.3, (g, s, A) => { g.save(); cat(g); for (let i = 0; i < 2; i++) { const x = (s.t * (38 + i * 20) + i * 700) % 1500 - 260; anh(g, A.c4, x, 330 + i * 420, 210 - i * 50, 0, 1); } g.restore(); }],
    [1.45, (g, s, A) => { if (s.co.dau && !s.co.trong_ho) { g.save(); g.globalAlpha = .9; anh(g, A.c5, 555, 440, 210, .1); g.restore(); } }],
    [2, (g, s, A) => { // lớp mờ, chỗ nào chà rồi thì trong
      if (s.co.trong_ho) return; let k = kho.get(s); if (!k) { const c = document.createElement('canvas'); c.width = 270; c.height = 270; k = { c, g: c.getContext('2d'), i: -1 }; kho.set(s, k); } const n = s.net || []; if (k.i < 0 || n.length < k.i) { const q = k.g; q.globalCompositeOperation = 'source-over'; const m = q.createLinearGradient(0, 0, 0, 270); m.addColorStop(0, 'rgba(190,222,220,.95)'); m.addColorStop(1, 'rgba(128,168,168,.95)'); q.clearRect(0, 0, 270, 270); q.fillStyle = m; q.fillRect(0, 0, 270, 270); q.strokeStyle = 'rgba(80,120,122,.5)'; q.lineWidth = 1.4; for (let i = 0; i < 46; i++) { const x = i * 61 % 270, y = i * 97 % 270; q.beginPath(); q.moveTo(x, y); q.lineTo(x + S(i) * 3, y + 14 + i % 5 * 7); q.stroke(); } q.globalCompositeOperation = 'destination-out'; k.i = 0; }
      for (; k.i < n.length; k.i++) { const [x, y, r] = n[k.i], q = k.g.createRadialGradient(x / 4, y / 4, r / 7, x / 4, y / 4, r / 3.4); q.addColorStop(0, 'rgba(0,0,0,1)'); q.addColorStop(1, 'rgba(0,0,0,0)'); k.g.fillStyle = q; k.g.beginPath(); k.g.arc(x / 4, y / 4, r / 3.4, 0, 7); k.g.fill(); }
      g.save(); cat(g); g.globalAlpha = .9; g.drawImage(k.c, 0, 0, 1080, 1080); g.restore(); }],
    [2.2, (g, s) => { // vết nứt và băng keo
      if (!s.co.nut || s.co.trong_ho) return; const d = lac(s, 'dam', 12), ve = (n) => { g.beginPath(); for (let i = 0; i <= n * 40; i++) { const [x, y] = doan(i / 40); i ? g.lineTo(x + d, y) : g.moveTo(x + d, y); } g.stroke(); }; g.save(); g.lineJoin = g.lineCap = 'round'; g.strokeStyle = 'rgba(0,20,24,.75)'; g.lineWidth = 11; ve(1); g.strokeStyle = '#eafffb'; g.lineWidth = 5; ve(1); g.lineWidth = 3; NUT.forEach(([x, y], i) => { for (const k of [-1, 1]) { g.beginPath(); g.moveTo(x + d, y); g.lineTo(x + k * (56 + i * 13 % 40), y + (i % 2 ? 1 : -1) * k * 44); g.stroke(); } }); const p = s.co.dan ? 1 : s.bang || 0; if (p) { g.strokeStyle = 'rgba(235,240,225,.5)'; g.lineWidth = 78; g.lineCap = 'butt'; ve(p); g.strokeStyle = 'rgba(255,255,255,.45)'; g.lineWidth = 8; g.setLineDash([40, 60]); ve(p); } g.restore(); }],
    [2.5, (g, s, A) => { const p = s.co.man ? 1 : Math.min(1, s.man5 || 0); if (!p || s.co.trong_ho) return; const h = 80 + 960 * p; g.save(); g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 30; g.drawImage(A.c8, 0, 60, 628, 806, 96 + lac(s, 'dam', 8), 40, 890, h); g.restore(); }],
  ],
});
