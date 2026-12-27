// Bộ máy chung của mọi màn. Mỗi màn chỉ là dữ liệu (xem man1.js), hàm taoMan biến dữ liệu thành luật (M) và hình (V).
//  vai   : nhân vật và đồ to. s là tên hình, x là tâm, y là chỗ chân, k là cỡ, z là lớp (dưới 40 nằm trong bóng đêm, từ 40 thì sáng rõ)
//  viec  : một đoạn diễn, gồm các mốc [giây, việc]. Việc có: v (đổi nhân vật, hoặc hàm (s) => ...), noi [ai, câu, chỗ?], cho (đợi nói xong), sfx, nguy, tim,
//          rung, co, them, bot, toi [độ tối, mấy giây], cam [x, y, cỡ, mấy giây], fx, hu [hình, mấy giây, cỡ đầu, cỡ cuối] (hù cả màn hình),
//          canh [hình, [x, y, cỡ], [x, y, cỡ], mấy giây] (tranh cả màn hình), bien (chữ to), tin [ai, nội dung] (tin nhắn điện thoại)
//  buoc  : kéo món nào vào đâu thì ra việc gì. can = phải làm việc nào trước, chua = câu nói khi chưa tới lúc
//  theo  : nhân vật tự đổi chỗ, đổi dáng theo thanh nguy hiểm. Làm xong việc nào thì có cờ co.x_<việc>
//  tro   : cách chơi khác kéo thả. Bước nào có tro: 'tên' thì chơi D.tro[tên] = { moi(s, b) trạng thái đầu, buoc(s, q, dt, tay, b) trả về true là qua, tên bẫy là sai,
//          tu(s, q, sai) ngón tay tự chơi (cũng dùng làm mẫu cho người chơi), ve(g, s, A, api, q) }. tay = { x, y, x0, y0, xuong, nhan, tha }. nhan của bước là câu chỉ cách chơi ở đáy màn hình
//  dong  : trong v của một mốc, ví dụ { s: 'c0', dong: [['d0', 'd1', 'd2', 'd3'], 10, 1] } là chạy bốn khung liền nhau. Đổi s thì tự ngừng
//  la    : tên khác của nhân vật khi nói, ví dụ { nghi: 'vy' } là Vy nghĩ thầm
//  den   : ánh sáng (màu nền đêm và các đốm sáng). am: tiếng nền muốn có lúc này. nhip: chạy mỗi khung hình
import { ghiCau } from './noi.js';
export const W = 1080, H = 1920; export const CAI = { nhe: false }; // nhe: người chơi tắt hù doạ
const S = Math.sin, PI = Math.PI, MUC = '#14100f', kep = (v, a, b) => Math.min(b, Math.max(a, v)), em = (p) => { p = kep(p, 0, 1); return p * p * (3 - 2 * p); };
const NEN = [168, 172, 190]; // hình nền màn 2 trở đi đã được làm sáng sẵn đúng bằng số này, nhân bóng đêm vào là về như tranh gốc
const MAU = {
  chinh: 'vy', nenAm: ['nhac_tu', 'nhac_cang', 'tim_cham', 'tim_nhanh', 'ru'], tiengNen: {}, gan: {}, lop: [],
  // đêm: sáng = đốm sáng cố định, nhân vật có 'sang' thì được rọi thêm
  den(s, api) {
    if (s.co.sang) return null; const d = [...(s.nen ? [] : this.sang || [])]; for (const id in s.vai) { const v = s.vai[id]; if (v.sang && v.mo > .5) { const l = api.lay(s, id); d.push([l.x, l.y - api.cao(l) * .62, v.sang === 1 ? 400 : v.sang, 74, 68, 60]); } } return { nen: s.co.toi_den ? [70, 74, 92] : NEN, d };
  },
  am(s) {
    const c = s.co, n = s.nguyVe, im = c.im || s.ket, o = { nhac_tu: im ? 0 : c.ru ? .35 : .8, nhac_cang: im ? 0 : Math.max(0, (n - 45) / 55) * .8, tim_cham: c.im && !s.ket ? .8 : im ? 0 : n < 55 ? .1 + n / 55 * .25 : 0, tim_nhanh: !im && n >= 55 ? .35 + (n - 55) / 45 * .6 : c.tim_to ? .9 : 0, ru: c.ru && !c.im ? .8 : 0 };
    for (const k in this.tiengNen) o[k] = c.tat ? 0 : (c['to_' + k] || this.tiengNen[k]) * (c.im ? .15 : 1); return o;
  },
};
export function taoMan(D0) {
  const D = { ...MAU, ...D0 }; D.nenAm = [...new Set([...D.nenAm, ...Object.keys(D.tiengNen)])]; D.dem ??= 20 + D.so;
  const MON = D.mon, VIEC = D.viec, SO = ['x', 'y', 'k', 'mo', 'xoay']; let A = {}, LM, lg;
  // ---------- luật ----------
  function moi() {
    const vai = {}; for (const [id, v] of Object.entries(D.vai)) vai[id] = { lat: 1, z: 5, mo: 1, xoay: 0, td: -9, tw: {}, ...v };
    return { so: D.so, t: 0, noiXong: 0, nguy: 15, nguyVe: 15, tim: 3, co: {}, con: Object.fromEntries(Object.entries(MON).map(([k, m]) => [k, !m.an])), vai, viec: null, noi: null, fx: {}, ket: null, xong: false, cho: 0, ra: [], sai: 0, rung: 0, toi: [0, 0, 0, 1], cam: null, giong: D.giong, D, tro: null, tay: null, nhacT: -9 };
  }
  function batDau(s, k) { s.viec = { k, t0: s.t, i: 0 }; if (s.t < s.noiXong) { s.noiXong = 0; s.ra.push({ im: 1 }); } if (k === 'thang' || k === 'thua') { s.ket = k; s.noi = null; s.nhac = null; } else if (k !== 'mo') s.co[k] = true; }
  const cau = (s, n) => ghiCau(s, D.so, n, 1.5 + n[1].length * .055);
  const gt = (s, v, q) => { const w = v.tw[q]; return w ? w[0] + (w[1] - w[0]) * em((s.t - w[2]) / w[3]) : v[q]; };
  // nhân vật đang ở đâu lúc này (theo là vị trí ăn theo thanh nguy hiểm)
  function lay0(s, id) { const v = s.vai[id], o = { ...v }; for (const q of SO) o[q] = gt(s, v, q); if (D.theo?.[id] && !v.tu) { const d = D.theo[id](s.nguyVe, s), q = v.ve0 && s.t - v.veT < .8 ? em((s.t - v.veT) / .8) : 1; Object.assign(o, d); if (q < 1) for (const p of ['x', 'y', 'k']) o[p] = v.ve0[p] + (d[p] - v.ve0[p]) * q; } const n = D.gan?.[id]; if (n && !s.ket && !v.yen) { const p = s.nguyVe / 100; o.x += n[0] * p; o.y += n[1] * p; o.k *= 1 + (n[2] || 0) * p; } return o; }
  // dong: { k: [các khung hình], f: khung mỗi giây, lap: 1 chạy vòng / 0 dừng ở khung cuối, t0 }. Khung cử động vẽ khác cỡ dáng đứng nên nhân thêm D.kd
  function lay(s, id) { const o = lay0(s, id), d = s.vai[id].dong; if (d) { const n = d.k.length, i = Math.floor(Math.max(0, s.t - d.t0) * d.f); o.s = d.k[d.lap ? i % n : Math.min(i, n - 1)]; } if (D.kd && o.s?.[0] === 'd') o.k *= D.kd; return o; }
  function doi(s, id, e) {
    const v = s.vai[id], { trong = .35, ...r } = e, nay = lay0(s, id); if (D.theo?.[id] && !v.tu && ['x', 'y', 's', 'lat', 'k'].some((q) => q in r)) { Object.assign(v, { x: nay.x, y: nay.y, k: nay.k, s: nay.s, lat: nay.lat, z: nay.z, mo: nay.mo, xoay: nay.xoay, tu: 1, tw: {} }); }
    for (const q in r) if (SO.includes(q)) { v.tw[q] = [nay[q], r[q], s.t, Math.max(.001, trong)]; v[q] = r[q]; } else if (q === 'dong') v.dong = r.dong && { k: r.dong[0], f: r.dong[1] || 9, lap: r.dong[2] ?? 1, t0: s.t }; else { if (q === 's') { if (v.s !== r.s) v.td = s.t; if (!r.dong) v.dong = null; } v[q] = r[q]; }
  }
  // diễn xong một việc: nhân vật có 'theo' lướt về chỗ mới
  function xongViec(s, k) { s.co['x_' + k] = true; for (const id in D.theo || {}) { const v = s.vai[id]; if (v.tu) { v.ve0 = lay0(s, id); v.veT = s.t; v.tu = 0; const mo = v.mo; v.tw = {}; v.mo = mo; } } }
  function hop(s, z) { // khung chữ nhật của một nơi thả: toạ độ cố định, 'v:tên' là nhân vật, 'm:tên' là món đồ
    const [l, k] = z.split(':'); if (l === 'v') { const v = lay(s, k), i = A[v.s], w = (i?.width || 300) * v.k, h = (i?.height || 400) * v.k; return v.mo < .3 ? null : [v.x - w / 2, v.y - h, w, h]; }
    if (l === 'm') { if (!s.con[k]) return null; const m = MON[k]; return [m.x - 100, m.y - 100, 200, 200]; } return D.noi[z];
  }
  const trong = (s, z, x, y) => { const h = hop(s, z); return !!h && x > h[0] - 12 && x < h[0] + h[2] + 12 && y > h[1] - 12 && y < h[1] + h[3] + 12; };
  const tam = (s, z) => { const h = hop(s, z); return [h[0] + h[2] / 2, h[1] + h[3] * (z[0] === 'v' ? .42 : .5)]; };
  const dich = (x, y, s, k) => D.buoc.find((b) => (b.k === k || b.k === '*') && b.den && trong(s, b.den, x, y))?.den || Object.keys(D.nham || {}).map((q) => q.split('>')).find(([m, z]) => m === k && trong(s, z, x, y))?.[1] || null;
  function tha(s, k, x, y) {
    if (s.viec || s.ket || !s.con[k]) return false; const z = MON[k].cham ? null : dich(x, y, s, k), b = D.buoc.find((q) => q.k === k && (MON[k].cham ? !q.den : q.den === z)) || z && D.buoc.find((q) => q.k === '*' && q.den === z); s.cho = 0;
    if (b) { if (b.can && !s.co[b.can]) { cau(s, (typeof b.chua === 'function' ? b.chua(s) : b.chua) || [D.chinh, goiY(s)[1]]); return false; } if (!b.dung) s.sai++; if (!b.giu) s.con[k] = false; batDau(s, b.viec); return true; }
    const n = z && D.nham?.[`${k}>${z}`]; if (n) cau(s, n); return false;
  }
  // ---- cách chơi khác kéo thả
  const nhap = (s, x, y, xuong) => { const a = s.tay; if (!s.tro) return; if (xuong && !a?.xuong) s.tay = { x, y, x0: x, y0: y, xuong: 1, nhan: 1, tha: 0 }; else if (a) { if (xuong) { a.x = x; a.y = y; } else if (a.xuong) { a.xuong = 0; a.tha = 1; } } };
  function chayTro(s, dt) {
    const b = dung.find((q) => !s.co[q.viec]); if (!b?.tro) { s.tro = null; return; } const T = D.tro[b.tro]; if (s.tro?.b !== b) { s.tro = { b, t: 0, ...T.moi(s, b) }; s.tay = null; }
    const q = s.tro; q.t += dt; if (s.tay) { q.cham = 1; if (s.tay.xuong) s.cho = 0; } const kq = T.buoc(s, q, dt, s.tay || {}, b); if (s.tay) s.tay.nhan = s.tay.tha = 0;
    if (kq) { s.tro = null; s.tay = null; s.nhacT = -9; if (kq !== true) s.sai++; batDau(s, kq === true ? b.viec : kq); }
  }
  const dung = D.buoc.filter((b) => b.dung), goiY = (s) => { const b = dung.find((q) => !s.co[q.viec]) || dung.at(-1); return [b.k, b.goi]; };
  function nhac(s) { if (s.viec || s.ket) return; s.nhacT = s.t; const [k, c] = goiY(s); s.nhac = { k, t0: s.t }; cau(s, [D.chinh, c]); }
  function boQua(s) { if (s.viec?.k !== 'mo') return; for (const [, e] of VIEC.mo.moc.slice(s.viec.i)) { const v = typeof e.v === 'function' ? e.v(s) : e.v; for (const id in v || {}) doi(s, id, { ...v[id], trong: .01 }); if (D.so > 20) for (const c of [].concat(e.co || [])) c[0] === '-' ? delete s.co[c.slice(1)] : s.co[c] = true; } s.toi = [0, 0, 0, 1]; s.cam = { tu: camNay(s), den: GOC, t0: s.t, d: .5 }; xongViec(s, 'mo'); s.viec = null; s.noi = null; s.noiXong = 0; s.ra.push({ im: 1 }); }
  function buoc(s, dt) {
    s.t += dt; s.rung = Math.max(0, s.rung - dt * 2.2); D.nhip?.(s, dt); const v = s.viec;
    if (v) {
      const d = VIEC[v.k]; let q = s.t - v.t0;
      while (v.i < d.moc.length && d.moc[v.i][0] <= q) {
        const e = d.moc[v.i][1]; if ((e.noi || e.cho) && s.t < s.noiXong) { q = d.moc[v.i][0]; v.t0 = s.t - q; break; } /* câu trước chưa nói xong thì cả cảnh đứng chờ */ v.i++; const ev = typeof e.v === 'function' ? e.v(s) : e.v; for (const id in ev || {}) doi(s, id, ev[id]);
        if (e.nguy) s.nguy = kep(s.nguy + e.nguy, 0, 100); if (e.tim) s.tim += e.tim; if (e.rung) s.rung = e.rung; for (const c of [].concat(e.co || [])) c[0] === '-' ? delete s.co[c.slice(1)] : s.co[c] = true; if ('nen' in e) s.nen = e.nen; if (e.an) for (const id in s.vai) if (!ev?.[id]) doi(s, id, { mo: 0, trong: .01 }); if (e.hu) { s.hu = { a: e.hu, t0: s.t }; s.noi = null; } if ('canh' in e) s.canh = e.canh && { a: e.canh, t0: s.t }; if ('bien' in e) s.bien = e.bien && { chu: e.bien, t0: s.t }; if ('tin' in e) { s.tin = e.tin && { a: e.tin, t0: s.t }; s.noi = null; } for (const k of e.them || []) s.con[k] = true; for (const k of e.bot || []) s.con[k] = false;
        if (e.toi) s.toi = [toiNay(s), e.toi[0], s.t, e.toi[1]]; if (e.cam) { const c = camNay(s); s.cam = { tu: c, den: e.cam.slice(0, 3), t0: s.t, d: e.cam[3] ?? 1 }; } if (e.rm) s.ra.push({ rm: e.rm }); if (e.fx) for (const f of [].concat(e.fx)) s.fx[f] = s.t;
        if (e.im) { s.noi = null; s.noiXong = 0; s.ra.push({ im: 1 }); } if (e.noi) cau(s, e.noi); for (const f of [].concat(e.sfx || [])) s.ra.push({ sfx: f });
      }
      if (q >= d.dai && s.t >= s.noiXong) { if (s.ket) { s.xong = true; return; } xongViec(s, v.k); s.viec = null; if (s.tim <= 0 || s.nguy >= 100) batDau(s, 'thua'); else if (dung.every((b) => s.co[b.viec])) batDau(s, 'thang'); }
    } else if (!s.ket) {
      s.nguy = Math.min(100, s.nguy + dt * 1.1); s.cho += dt; if (D.tro) chayTro(s, dt); if (s.viec) return; if (s.nguy >= 100) batDau(s, 'thua'); else if (s.cho > 12) { s.cho = 0; cau(s, D.ranh[Math.floor(s.t) % D.ranh.length]); }
    }
    if (s.noi && s.t - s.noi.t0 > s.noi.dai) s.noi = null; s.nguyVe += (s.nguy - s.nguyVe) * Math.min(1, dt * 4);
  }
  function tua(s, k) { batDau(s, k); let n = 0; while (s.viec?.k === k && !s.ket && n++ < 3000) buoc(s, 1 / 30); s.con[D.buoc.find((b) => b.viec === k)?.k] = false; }
  const toiNay = (s) => { const [a, b, t0, d] = s.toi; return a + (b - a) * em((s.t - t0) / d); }, GOC = [540, 960, 1];
  const camNay = (s) => { const c = s.cam; if (!c) return GOC; const p = em((s.t - c.t0) / c.d); return c.tu.map((a, i) => a + (c.den[i] - a) * p); };
  // ---------- hình ----------
  const cao = (v) => (A[v.s]?.height || 0) * v.k, api = { S, PI, em, kep, W, H, MUC, lay, vat, vien, chu, cao };
  function vat(g, im, x, y, k, xoay = 0, lat = 1) { if (!im) return; g.save(); g.translate(x, y); g.rotate(xoay); g.scale(k * lat, k); g.drawImage(im, -im.width / 2, -im.height / 2); g.restore(); }
  function vien(g, x, y, w, h, r = 40) { g.beginPath(); g.roundRect(x, y, w, h, r); }
  function chu(g, t, x, y, co, mau, vienMau = MUC, day = 12, font = '400 {}px Bungee,sans-serif') { g.font = font.replace('{}', co); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; if (day) { g.lineWidth = day; g.strokeStyle = vienMau; g.strokeText(t, x, y); } g.fillStyle = mau; g.fillText(t, x, y); }
  function veVai(g, s, id) {
    const v = lay(s, id), im = A[v.s]; if (!im || v.mo <= .01) return; const t = s.t, nay = Math.max(0, 1 - (t - v.td) * 5), tho = (v.nhip === 'im' ? 0 : .006 * S(t * 2.2 + (id.charCodeAt(0) % 7))) + (s.noi?.ai === id && t < s.noiXong ? .022 * Math.abs(S((t - s.noi.t0) * 11)) : 0), dx = v.nhip === 'run' ? S(t * 46) * 2.4 : v.nhip === 'lac' ? S(t * 62) * 8 : 0, dy = v.nhip === 'bay' ? S(t * 2) * 9 : v.nhip === 'nhay' ? -Math.abs(S(t * 8)) * 34 : 0;
    g.save(); g.globalAlpha = v.mo; if (v.cat) { g.beginPath(); g.rect(...v.cat); g.clip(); } if (v.bong) { g.fillStyle = 'rgba(4,4,10,.5)'; g.beginPath(); g.ellipse(v.x, v.y - 4, im.width * v.k * .36, 15 * v.k, 0, 0, 7); g.fill(); }
    g.translate(v.x + dx, v.y + dy); g.rotate(v.xoay); g.scale(v.k * v.lat * (1 + .05 * nay * S(nay * 9)) * (2 - 1 - tho), v.k * (1 + tho - .05 * nay * S(nay * 9))); g.drawImage(im, -im.width / 2, -im.height); g.restore();
  }
  const hinhMon = (s, k) => A[D.hinhMon?.(s, k) || MON[k].s];
  function thoai(g, s) {
    const n = s.noi; if (!n || D.khongBong?.includes(n.ai)) return; const [cx, cy, z] = gocNhin(s), X = (x) => (x - cx) * z + 540, Y = (y) => (y - cy) * z + 960; let hx, hy; if (n.cho) [hx, hy] = [cx + (n.cho[0] - 540) / z, cy + (n.cho[1] - 960) / z]; else if (s.vai[D.la?.[n.ai] || n.ai]) { const v = lay(s, D.la?.[n.ai] || n.ai), im = A[v.s]; hx = v.x + (v.mieng || 0); hy = v.y - im.height * v.k * (v.dau ?? 1); } else [hx, hy] = D.cho?.[n.ai] || [540, 700]; hx = X(hx); hy = Y(hy);
    g.font = '700 46px "Be Vietnam Pro",sans-serif'; const d = []; let l = ''; for (const w of n.chu.split(' ')) { if (g.measureText(l + ' ' + w).width > 640 && l) { d.push(l); l = w; } else l = l ? l + ' ' + w : w; } d.push(l);
    const w = Math.max(...d.map((a) => g.measureText(a).width)) + 84, h = d.length * 60 + 52, y = Math.min(1700, Math.max(230 + h / 2, hy - 62 - h / 2)), x = kep(hx, w / 2 + 26, W - w / 2 - 26), gx = kep(hx, x - w / 2 + 80, x + w / 2 - 80), ty = Math.max(y + h / 2 + 30, Math.min(hy - 8, y + h / 2 + 150)), k = em((s.t - n.t0) * 7), [mau, mauChu, mauVien] = D.mau?.[n.ai] || (n.ai === 'nghi' ? ['#d5dde2', '#22303a', '#22303a'] : null) || ['#f3e6c4', '#1c1614', '#14100f'];
    g.save(); g.translate(x, y); g.scale(.8 + .2 * k, .8 + .2 * k); g.globalAlpha = k; g.translate(-x, -y); const tx = kep(hx, 20, 1060), tham = n.ai === 'nghi', duoi = () => { g.beginPath(); if (tham) { for (const [p, r] of [[.25, 17], [.75, 10]]) { const ax = gx + (tx - gx) * p, ay = y + h / 2 + 14 + (ty - y - h / 2) * p; g.moveTo(ax + r, ay); g.arc(ax, ay, r, 0, 7); } return; } g.moveTo(gx - 30, y + h / 2 - 10); g.lineTo(tx, ty); g.lineTo(gx + 30, y + h / 2 - 10); g.closePath(); };
    g.lineWidth = 12; g.lineJoin = 'round'; g.strokeStyle = mauVien; duoi(); g.stroke(); vien(g, x - w / 2, y - h / 2, w, h, tham ? Math.min(70, h / 2) : 26); g.stroke(); g.fillStyle = mau; g.fill(); duoi(); g.fill(); g.fillStyle = mauChu; g.textAlign = 'center'; g.textBaseline = 'middle'; d.forEach((a, i) => g.fillText(a, x, y + (i - (d.length - 1) / 2) * 60 + 3)); g.restore();
  }
  const gocNhin = (s) => { const [cx, cy, z] = s.canh ? GOC : camNay(s), hw = 540 / z, hh = 960 / z; return [kep(cx, hw, W - hw), kep(cy, hh, H - hh), z]; };
  // bóng đêm: vẽ màu nền và các đốm sáng vào một tấm nhỏ rồi nhân lên hình. Sấm chớp thì sáng bừng lên.
  const chop = (s) => { const q = s.t - (s.fx.set ?? -9); return q < 0 || q > .5 ? 0 : q < .07 ? 1 : Math.max(0, 1 - (q - .07) / .43) ** 2; };
  function dem(g, s) {
    const d = D.den(s, api); if (!d) return; if (!LM) { LM = document.createElement('canvas'); LM.width = 135; LM.height = 240; lg = LM.getContext('2d'); }
    const c = chop(s) * (CAI.nhe ? .4 : .9); lg.globalCompositeOperation = 'source-over'; lg.fillStyle = `rgb(${d.nen.join()})`; lg.fillRect(0, 0, 135, 240); lg.globalCompositeOperation = 'lighter';
    for (const [x, y, r, a, b, m] of d.d) { const q = lg.createRadialGradient(x / 8, y / 8, 0, x / 8, y / 8, r / 8); q.addColorStop(0, `rgb(${a},${b},${m})`); q.addColorStop(.5, `rgba(${a},${b},${m},.42)`); q.addColorStop(1, `rgba(${a},${b},${m},0)`); lg.fillStyle = q; lg.fillRect(0, 0, 135, 240); }
    if (c) { lg.fillStyle = `rgba(200,215,255,${c})`; lg.fillRect(0, 0, 135, 240); } g.save(); g.globalCompositeOperation = 'multiply'; g.imageSmoothingEnabled = true; g.drawImage(LM, -4, -4, W + 8, H + 8); g.restore();
  }
  function hatNhieu(g, s) { // viền tối bốn góc
    const q = g.createRadialGradient(540, 960, 560, 540, 960, 1180); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(1, 'rgba(0,0,0,.62)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
  }
  function ve(g, s, o = {}) {
    const t = s.t, [x0, y0, z] = gocNhin(s); g.save(); if (s.rung > 0 && !o.em) g.translate(S(t * 70) * 10 * s.rung, S(t * 91) * 7 * s.rung);
    if (s.canh) { const [a, tu, den, d = 5] = s.canh.a, p = em((t - s.canh.t0) / d), [x, y, k] = tu.map((q, i) => q + (den[i] - q) * p), hw = 540 / k, hh = 960 / k, im = A[a]; g.save(); g.translate(540, 960); g.scale(k, k); g.translate(-kep(x, hw, W - hw), -kep(y, hh, H - hh)); g.drawImage(im, 0, 0, W, H); g.restore(); }
    else {
      g.translate(540, 960); g.scale(z, z); g.translate(-x0, -y0); (D.veNen && !s.nen ? D.veNen(g, s, A, api) : g.drawImage(A[s.nen || 'nen'], 0, 0, W, H));
      const ds = Object.keys(s.vai).map((id) => [lay(s, id).z, () => veVai(g, s, id)]); for (const [zz, f, luon] of D.lop || []) if (zz < 100 && (!s.nen || luon)) ds.push([zz, () => f(g, s, A, api)]); ds.push([40, () => dem(g, s)], [45, () => { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); hatNhieu(g, s); g.restore(); }]);
      if (!s.ket) for (const k in MON) if (s.con[k] && !(o.giu?.k === k && !MON[k].cham)) ds.push([MON[k].z ?? 50, () => veMon(g, s, k)]);
      ds.sort((a, b) => a[0] - b[0]).forEach((q) => q[1]());
      if (o.giu) { const d = o.giu; if (d.vung && !o.sach) { const b = hop(s, d.vung); if (b) { g.setLineDash([26, 18]); g.lineDashOffset = -t * 60; g.lineWidth = 8; g.strokeStyle = '#e0a826'; vien(g, ...b, 26); g.stroke(); g.setLineDash([]); } } const im = hinhMon(s, d.k); vat(g, im, d.x, d.y - 40, 225 / Math.max(im.width, im.height), .06 * S(t * 6)); }
    }
    g.restore(); if (s.canh) hatNhieu(g, s);
    const m = toiNay(s); if (m > .005) { g.fillStyle = `rgba(3,3,6,${Math.min(1, m)})`; g.fillRect(0, 0, W, H); } const c = t - (s.fx.chop ?? -9); if (c < .7 && !o.em) { g.fillStyle = `rgba(3,3,6,${[.9, .1, .85, .2, .8, .3, 0][Math.floor(c * 10)] ?? 0})`; g.fillRect(0, 0, W, H); }
    if (!s.canh) for (const [zz, f, luon] of D.lop || []) if (zz >= 100 && (!s.nen || luon)) f(g, s, A, api); // lớp từ 100: vẽ đè lên cả bóng tối
    if (s.tro && !s.viec) veTro(g, s, A, o);
    if (s.hu) { const [a, d, k0 = 1, k1 = 1.4] = s.hu.a, q = (t - s.hu.t0) / d; if (q >= 0 && q < 1) { const im = A[a], r = Math.max(W / im.width, H / im.height) * (CAI.nhe ? 1 : k0 + (k1 - k0) * Math.min(1, q * 3.2 + .1 * q)), l = CAI.nhe || o.em ? 0 : 1 - q * .5; g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.save(); g.globalAlpha = CAI.nhe ? .45 * S(q * PI) : 1; g.translate(540 + S(t * 83) * 26 * l, 960 + S(t * 71) * 26 * l); g.rotate(S(t * 57) * .03 * l); g.scale(r, r); g.drawImage(im, -im.width / 2, -im.height / 2); g.restore(); } }
    if (s.bien) { const q = em((t - s.bien.t0) / 1.6); g.globalAlpha = q; chu(g, s.bien.chu, 540, 930, Math.min(150, 1900 / s.bien.chu.length), '#e9dcc0', '#000', 0, '700 {}px "Tủ",sans-serif'); g.globalAlpha = 1; }
    if (o.nen) return;
    if (!s.ket) { const n = s.nguyVe; if (n > 62) { const q = g.createRadialGradient(540, 960, 520, 540, 960, 1120), k = (n - 62) / 38 * (.4 + .2 * Math.max(0, S(t * 7))); q.addColorStop(0, 'rgba(120,8,6,0)'); q.addColorStop(1, `rgba(120,8,6,${k})`); g.fillStyle = q; g.fillRect(0, 0, W, H); } const an = kep(1 - (z - 1.04) / .14, 0, 1); if (an > .02 && toiNay(s) < .9 && s.viec?.k !== 'mo' && !(s.hu && t - s.hu.t0 < s.hu.a[1])) { g.globalAlpha = an; tren(g, s, n); g.globalAlpha = 1; } }
    if (s.tin) tinNhan(g, s); thoai(g, s);
  }
  function veTro(g, s, A, o) { // lớp của cách chơi mới: hình riêng, ngón tay mờ làm mẫu, câu chỉ cách chơi
    const q = s.tro, T = D.tro[q.b.tro], t = s.t; g.save(); T.ve?.(g, s, A, api, q); g.restore(); if (o.nen) return;
    if (!o.sach && (!q.cham && q.t > .5 || t - s.nhacT < 5) && !s.tay?.xuong) { const p = T.tu(s, q); if (p) { g.save(); g.globalAlpha = p.xuong ? .85 : .35; g.fillStyle = 'rgba(255,255,255,.35)'; g.strokeStyle = '#fff'; g.lineWidth = 7; g.shadowColor = 'rgba(0,0,0,.7)'; g.shadowBlur = 14; g.beginPath(); g.arc(p.x, p.y, p.xuong ? 44 + 5 * S(t * 7) : 60, 0, 7); g.fill(); g.stroke(); g.restore(); } }
    const c = q.b.nhan; if (c) { g.save(); let co = 42; do g.font = `700 ${co}px "Be Vietnam Pro",sans-serif`; while (g.measureText(c).width > 960 && --co > 28); const w = g.measureText(c).width + 80; g.globalAlpha = .92; g.fillStyle = 'rgba(12,12,16,.82)'; vien(g, 540 - w / 2, 1792, w, 86, 43); g.fill(); g.lineWidth = 4; g.strokeStyle = '#e0a826'; g.stroke(); g.fillStyle = '#f3e6c4'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(c, 540, 1837); g.restore(); }
  }
  function veMon(g, s, k) { const t = s.t, m = MON[k], nh = s.nhac?.k === k && t - s.nhac.t0 < 4, r = m.r ? m.r * .82 : 118; if (nh) { const q = g.createRadialGradient(m.x, m.y, r * .3, m.x, m.y, r * 1.15); q.addColorStop(0, `rgba(255,206,96,${.62 + .25 * S(t * 8)})`); q.addColorStop(1, 'rgba(255,206,96,0)'); g.fillStyle = q; g.beginPath(); g.arc(m.x, m.y, r * 1.15, 0, 7); g.fill(); } const im = m.s && hinhMon(s, k); if (im && !nh) { const q = g.createRadialGradient(m.x, m.y, 10, m.x, m.y, 125), a = m.ro ? .5 : .2; q.addColorStop(0, `rgba(255,236,196,${a})`); q.addColorStop(1, 'rgba(255,236,196,0)'); g.fillStyle = q; g.fillRect(m.x - 125, m.y - 125, 250, 250); } if (im) vat(g, im, m.x, m.y, (m.k || (m.to || 180) / Math.max(im.width, im.height)) * (nh ? 1.08 : 1), (m.xoay || 0) + (nh ? .1 * S(t * 14) : 0)); }
  function tinNhan(g, s) { // tin nhắn hiện như trên điện thoại
    const [ai, nd] = s.tin.a, q = em((s.t - s.tin.t0) * 4); g.save(); g.font = '700 47px "Be Vietnam Pro",sans-serif'; const d = []; let l = ''; for (const w of nd.split(' ')) { if (g.measureText(l + ' ' + w).width > 860 && l) { d.push(l); l = w; } else l = l ? l + ' ' + w : w; } d.push(l);
    const h = 150 + d.length * 62, y = 270 - (1 - q) * 120; g.globalAlpha = q; g.fillStyle = 'rgba(0,0,0,.5)'; vien(g, 58, y + 12, 964, h, 44); g.fill(); g.fillStyle = '#eef3f4'; vien(g, 58, y, 964, h, 44); g.fill(); g.fillStyle = '#2f9e62'; vien(g, 92, y + 32, 62, 62, 18); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(123, y + 60, 19, 15, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(112, y + 68); g.lineTo(110, y + 84); g.lineTo(126, y + 72); g.fill();
    g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#14100f'; g.fillText(ai, 180, y + 65); g.fillStyle = '#6b777b'; g.textAlign = 'right'; g.font = '700 36px "Be Vietnam Pro",sans-serif'; g.fillText('bây giờ', 986, y + 65); g.textAlign = 'left'; g.font = '700 47px "Be Vietnam Pro",sans-serif'; g.fillStyle = '#26302f'; d.forEach((a, i) => g.fillText(a, 96, y + 144 + i * 62)); g.restore();
  }
  function tren(g, s, n) { // tim và thanh nguy hiểm. D.tren = [dx, dy] dời đi khi nó che chỗ quan trọng
    g.save(); g.translate(...(D.tren || [0, 0]));
    for (let i = 0; i < 3; i++) { const c = s.tim > i, nh = Math.max(0, S(s.t * (3 + n / 14))) ** 6, k = c ? 1 + (s.tim === 1 ? .16 : .07) * nh : 1; g.save(); g.translate(76 + i * 78, 88); g.scale(k, k); g.beginPath(); g.moveTo(0, 30); g.bezierCurveTo(-52, -4, -30, -44, 0, -20); g.bezierCurveTo(30, -44, 52, -4, 0, 30); g.lineWidth = 11; g.lineJoin = 'round'; g.strokeStyle = MUC; g.stroke(); g.fillStyle = c ? '#b3221c' : '#2c2f33'; g.fill(); g.restore(); }
    g.fillStyle = MUC; vien(g, 36, 140, 300, 30, 9); g.fill(); g.fillStyle = n > 70 ? '#c4271c' : n > 45 ? '#d9822b' : '#8fa3a0'; vien(g, 41, 145, Math.max(12, 290 * n / 100), 20, 5); g.fill(); g.font = '700 31px "Be Vietnam Pro",sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 9; g.strokeStyle = MUC; g.strokeText(D.thanh, 40, 196); g.fillStyle = '#e9dcc0'; g.fillText(D.thanh, 40, 196); g.restore();
  }
  return { so: D.so, M: { TEN: D.ten, MON, moi, batDau, tha, nhap, dich, goiY, nhac, boQua, buoc, tam, tua }, V: { W, H, em, ve, dungHinh: (a) => { A = a; } }, D, cach: cachChoi(D), nhac: Object.fromEntries(D.nenAm.map((k) => [k, 0])) };
}
// ba cách tự chơi, tự suy ra từ các bước của màn
function cachChoi(D) { const d = D.buoc.filter((b) => b.dung).map((b) => b.tro ? { tro: 1 } : [b.k, b.den]), b = D.buoc.filter((q) => !q.dung).map((q) => q.tro ? { tro: 1, sai: 1 } : [q.k === '*' ? d.at(-1)[0] : q.k, q.den]); return [{ ten: 'Thắng, có làm sai một lần cho vui', ds: [b[D.bayQuay ?? 0], ...d] }, { ten: 'Thắng nhanh, làm đúng hết', ds: d }, { ten: 'Thua, làm sai hết', ds: b }]; }
// nạp hình của một màn trong public/hinh/m<số>
export async function napHinhMan(m, bao = () => { }) {
  const ds = m.D.hinh, mot = (t) => new Promise((k, h) => { const i = new Image(); i.onload = () => k(i); i.onerror = () => h(Error(t)); i.src = `hinh/${t.includes('/') ? t : /^[VXYZWU]\d/.test(t) ? 'chung/' + t : `m${m.so}/${t}`}.webp`; }); let n = 0;
  return Object.fromEntries(await Promise.all(ds.map(async (t) => { const i = await mot(t).catch(() => mot(t)); bao(++n / ds.length); return [t, i]; })));
}
