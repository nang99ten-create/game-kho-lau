// Màn 2: Trốn tìm với Bin. Lừa nó để thả Bà Nghe ra khỏi tủ.
import { taoMan } from './may.js'; import { VE, hu, mat, tiep, diem, dan, tia, mua, khoi, sang, luc } from './do-nghe.js';
const S = Math.sin, PI = Math.PI;
const BIN = ['#e9f0f2', '#1a2226', '#1a2226'], BA = ['#1d1214', '#f1dcc3', '#6d2a25'], VYG = ['#2a2412', '#ffe08a', '#7a5d1c'];

export const m2 = taoMan({
  so: 2, ten: 'Trốn tìm với Bin', thanh: 'Bin nghi ngờ', hoi: 'Nó đã đi tìm Bin thật ở nhà ngoại. Vy phải tới đó trước nó.', tde: ['Cái áo còn cài nút', 'Tới lượt chị'], ket: [['c5', 'Cái áo còn cài nút'], ['hu', 'Tới lượt chị']],
  hinh: ['nen', 'V0', 'V2', 'V3', 'V6', 'V7', 'b0', 'b1', 'b2', 'b3', 'b4', 'b5', 'c0', 'c1', 'c2', 'c3', 'c4', 'c5', 'hu', 'm1/c7', 'm1/c6', 'm1/c4', 'm1/d1', 'm1/d3', 'm1/hu_bin'],
  mau: { bin: BIN, ba: BA }, tiengNen: { nen_mua: .22 }, sang: [[560, 1500, 620, 70, 66, 62], [120, 640, 380, 40, 60, 90], [900, 850, 300, 40, 44, 52]],
  vai: { bin: { s: 'b0', x: 590, y: 1590, k: .56, z: 6, bong: 1, sang: 1, dau: .97 }, vy: { s: 'V0', x: 880, y: 1625, k: .66, z: 7, bong: 1, sang: 360, dau: .97 }, ba: { s: 'm1/d3', x: 600, y: 1300, k: .8, z: 5, mo: 0 } },
  gan: { bin: [110, 40, .16] }, noi: { goi: [190, 830, 200, 280], cua: [405, 440, 360, 770], san: [90, 1240, 900, 560], tv: [770, 730, 290, 250] },
  mon: { sua: { s: 'c0', x: 110, y: 1800 }, khan: { s: 'c1', x: 322, y: 1806 }, ao: { s: 'c2', x: 540, y: 1804 }, khoa: { s: 'c3', x: 758, y: 1800 }, rm: { s: 'c4', x: 968, y: 1800, to: 190 }, gau: { s: 'm1/c7', x: 92, y: 1040, to: 165 }, dt: { s: 'm1/c6', x: 110, y: 1400, to: 165 }, du: { s: 'm1/c4', x: 600, y: 860, to: 230, an: 1, xoay: .75 } },
  buoc: [
    { k: 'sua', den: 'v:bin', viec: 'sua', dung: 1, goi: 'Nó nhìn mình chằm chằm kìa. Cho nó uống gì đi!' }, { k: 'khan', den: 'v:bin', viec: 'khan', dung: 1, can: 'sua', goi: 'Phải che mắt nó lại đã!' },
    { k: 'ao', den: 'goi', viec: 'ao', dung: 1, can: 'khan', goi: 'Cần một chị Vy khác cho nó bắt.' }, { k: 'khoa', den: 'cua', viec: 'khoa', dung: 1, can: 'ao', goi: 'Bà Nghe còn bị nhốt trong phòng ngủ.' }, { k: 'du', den: 'san', viec: 'du', dung: 1, can: 'khoa', goi: 'Rút cây dù ra! Bà không hại mình đâu!' },
    { k: 'rm', den: 'tv', viec: 'rm' }, { k: 'gau', den: 'v:bin', viec: 'gau' }, { k: 'dt', den: 'v:vy', viec: 'dt' },
  ], bayQuay: 1,
  nham: { 'khan>v:vy': ['vy', 'Bịt mắt mình thì chết sớm!'], 'sua>v:vy': ['vy', 'Giờ này ai mà nuốt nổi!'], 'ao>v:bin': ['bin', 'Áo chị rộng lắm.'], 'rm>v:bin': ['bin', 'Em không coi phim. Em coi chị.'] },
  ranh: [['bin', 'Chị sợ em hả?'], ['vy', 'Cười lên. Cười tự nhiên lên.'], ['bin', 'Sao tay chị run vậy?']],
  viec: {
    mo: { dai: 10, moc: [[0, { toi: [1, .01], cam: [590, 1330, 1.7, .01] }], [.3, { toi: [0, 1.6] }], [1.6, { noi: ['bin', 'Chơi trốn tìm đi chị. Em tìm được thì chị ở với em luôn nha.'] }], [3, { cam: [590, 1360, 2, 3] }], [5.6, { cho: 1, cam: [850, 1260, 1.6, .7] }], [6, { noi: ['vy', 'Cười lên. Đừng để nó biết mình đã biết.'] }], [9, { cho: 1, cam: VE }]] },
    sua: { dai: 7.4, moc: [[0, { v: { bin: { s: 'b1' } }, sfx: 's_uc', cam: [600, 1400, 1.6, .6] }], [1.3, { sfx: 's_uc' }], [2.6, { v: { bin: { s: 'b0' } }, co: 'ly', noi: ['bin', 'Ngon ghê.'] }], [3.5, { cho: 1, cam: [745, 1500, 2.4, .7], sfx: 's_lanh' }], [5, { cam: [850, 1280, 1.5, .5], noi: ['vy', 'Ờ... uống giỏi quá ha.'] }], [6.8, { cho: 1, cam: VE, nguy: -14 }]] },
    khan: { dai: 5.4, moc: [[0, { v: { bin: { s: 'b2' } }, sfx: 's_vai', cam: [600, 1400, 1.5, .6] }], [1, { noi: ['bin', 'Một... hai... ba...'] }], [2.4, { cam: [850, 1300, 1.3, .8], v: { vy: { s: 'V2' } } }], [4.4, { cho: 1, cam: VE, nguy: -18 }]] },
    ao: {
      dai: 12.4, moc: [[0, { sfx: 's_vai', cam: [300, 1000, 1.5, .6] }], [1, { v: { bin: { x: 372, y: 1330, k: .54, trong: 1.6 } }, sfx: 's_san1' }], [2.8, { noi: ['bin', 'Bắt được chị rồi!'], cam: [340, 1050, 1.9, .7] }], [4.4, { cho: 1, sfx: 's_tim1' }], [5.8, { noi: ['bin', 'Chị này... không có tim.'] }],
        ...hu(7.6, 'hu', { v: { bin: { s: 'b3', x: 330, y: 1420, k: .62 } } }), [10.6, { sfx: 's_san2', cam: VE }]],
    },
    khoa: { dai: 6, moc: [[0, { cam: [600, 860, 1.5, .5], sfx: 's_chia' }], [.5, { noi: ['vy', 'Lẹ lên, lẹ lên, lẹ lên!'] }], [2, { cho: 1, co: 'mo_cua', sfx: 's_cot_ket' }], [3.2, { sfx: 's_go3' }], [5, { cam: VE, them: ['du'], v: { vy: { x: 900, trong: .5 } } }]] },
    du: { dai: 5, moc: [[0, { co: 'rut', sfx: ['s_vut', 's_cot_ket'], cam: [560, 1100, 1.3, .5] }], [1.2, { im: 1, co: 'im', toi: [.5, .3] }], [2, { v: { ba: { mo: 1, trong: .05 } }, sfx: ['s_chom', 's_gao'], rung: 2, toi: [0, .1] }], [2.15, { v: { ba: { x: 420, y: 1620, k: 1.2, trong: .3 }, bin: { x: 300, y: 1480, trong: .2 } } }], [2.7, { noi: ['ba', 'Bắt được mày rồi.'], cam: [420, 1150, 1.5, .5] }], [4.4, { cho: 1 }]] },
    rm: { dai: 5.6, moc: [[0, { co: 'tv', sfx: 's_tv', cam: [900, 860, 2.1, .7] }], [1.8, { sfx: 's_tim1' }], [2.6, { cam: [590, 1360, 2, .4], v: { bin: { s: 'b0' } }, noi: ['bin', 'Chị thấy rồi hả?'] }], [4, { cho: 1, hu: ['m1/hu_bin', .9, 1, 1.5], sfx: 's_hu', rung: 2, tim: -1, nguy: 14, cam: VE }], [4.9, { co: '-tv' }]] },
    gau: { dai: 5.4, moc: [[0, { sfx: 's_xe', cam: [600, 1400, 1.6, .5], v: (s) => ({ bin: { x: s.co.ao ? 330 : 590 } }) }], [.8, { noi: ['bin', 'Em cũng làm được vậy nè.'] }], [2.6, { cho: 1, v: (s) => ({ bin: { s: 'b4', y: s.co.ao ? 1420 : 1600 } }), sfx: ['s_rac', 's_chom'], rung: 1.4, tim: -1, nguy: 14 }], [4.2, { v: (s) => ({ bin: { s: s.co.ao ? 'b3' : s.co.khan ? 'b2' : 'b0', y: s.co.ao ? 1420 : 1590 } }), cam: VE }]] },
    dt: { dai: 5.2, moc: [[0, { v: { vy: { s: 'V3' } }, sfx: 's_bip', cam: [860, 1250, 1.5, .5] }], [1.6, { toi: [1, .08], sfx: 's_san2' }], [2.2, { v: { bin: { s: 'b4', x: 690, y: 1640, k: .62, trong: .01 } }, toi: [0, .1], ...mat() }], [2.5, { noi: ['bin', 'Chị gọi ai? Em ở đây mà.'] }], [4.4, { cho: 1, toi: [1, .1] }], [4.7, { v: (s) => ({ vy: { s: s.co.khan ? 'V2' : 'V0' }, bin: s.co.ao ? { s: 'b3', x: 330, y: 1420, k: .62, trong: .01 } : { s: s.co.khan ? 'b2' : 'b0', x: 590, y: 1590, k: .56, trong: .01 } }), toi: [0, .4], cam: VE }]] },
    thang: {
      dai: 22, moc: [[0, { toi: [1, .3], sfx: 's_ram' }], [1.6, { an: 1, v: { ba: { s: 'm1/d1', x: 585, y: 1290, k: .74, mo: 1, z: 5, trong: .01 }, vy: { s: 'V7', x: 880, y: 1625, k: .66, trong: .01 } }, co: 'ao_xep', cam: [560, 1500, 1.9, .01] }], [1.8, { toi: [0, 1.6] }], [4.2, { cam: [580, 1050, 1.5, 1.4], sfx: 's_san1' }], [5.6, { noi: ['ba', 'Nó là Kẻ Nhại. Nó giả ai cũng giống, mà lúc nào cũng sai một chỗ.'] }],
        [10, { cho: 1, sfx: 's_tin', cam: [780, 1420, 1.4, .8] }], [11, { sfx: 's_bip' }], [11.6, { noi: ['bin', 'Em qua nhà ngoại tìm Bin thật nha. Chị ở nhà ngoan.', [700, 900]] }], [14.6, { cho: 1, v: { vy: { s: 'V2', trong: .1 } }, cam: [880, 1300, 1.8, .6] }], [16, { toi: [1, .5] }], ...tiep(17)],
    },
    thua: { dai: 15, moc: [[0, { co: 'im', sfx: 's_ngung', cam: [590, 1330, 1.6, 2] }], [1.2, { v: { bin: { s: 'b2', x: 590, y: 1590, k: .6, trong: .01 } }, noi: ['bin', 'Chín... mười!'] }], [2.2, { v: { bin: { y: 1760, k: 1.5, trong: 2.2 } } }], [3, { noi: ['bin', 'Thấy chị rồi.', [540, 420]] }], [4.6, { cho: 1, hu: ['hu', .9, 1.05, 1.6], sfx: 's_hu', rung: 2, toi: [1, .01] }], [5.6, { co: 'khan_do', toi: [0, .01] }], [6.6, { noi: ['vyg', 'Một... hai... ba...', [540, 900]] }], [9.4, { cho: 1, co: '-khan_do', toi: [1, .01] }], ...tiep(10, 'Tới lượt chị')] },
  },
  lop: [
    [1, (g, s) => { mua(g, s.t, [92, 420, 160, 400], 14, .3); }],
    [1.5, (g, s, A) => { if (!s.co.mo_cua) return; g.drawImage(A.b5, 340, 448, 428, 752); if (s.co.rut) { g.fillStyle = '#07080c'; g.fillRect(470, 545, 250, 610); } }],
    [2, (g, s, A, api) => { if (s.co.ao && !s.ket) api.vat(g, A.c2, 296, 985, .38, -.16); }],
    [2.1, (g, s, A) => { if (!s.co.tv) return; const f = .8 + .2 * S(s.t * 37); g.save(); g.beginPath(); g.roundRect(797, 772, 178, 165, 18); g.clip(); g.fillStyle = `rgba(120,170,190,${.7 * f})`; g.fillRect(790, 760, 200, 190); g.globalAlpha = .75; const im = A.V0; g.drawImage(im, 850, 790, 72, 72 * im.height / im.width); g.globalAlpha = .25; g.fillStyle = '#e8ffff'; for (let i = 0; i < 9; i++) g.fillRect(790, 770 + (i * 20 + s.t * 60) % 180, 200, 5); g.restore(); }],
    [6.5, (g, s, A) => { if (!s.co.ly) return; /* uống ừng ực mà ly vẫn đầy nguyên */ const im = A.c0, h = 138, w = h * im.width / im.height; g.fillStyle = 'rgba(4,4,10,.45)'; g.beginPath(); g.ellipse(750, 1612, 48, 12, 0, 0, 7); g.fill(); g.drawImage(im, 750 - w / 2, 1614 - h, w, h); }],
    [5.6, (g, s, A, api) => { if (s.co.ao_xep) api.vat(g, A.c5, 560, 1560, .62, .3); }],
    [98, (g, s) => { if (s.co.khan_do) { g.fillStyle = '#4a0d10'; g.fillRect(0, 0, 1080, 1920); g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 30; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(i * 160 - 60, 0); g.quadraticCurveTo(i * 150 + 60 + 20 * S(s.t + i), 960, i * 170 - 80, 1920); g.stroke(); } } }, 1],
  ],
});
