// Bộ máy chung cho màn 2 trở đi. Mỗi màn chỉ là dữ liệu (xem man2.js...), hàm taoMan biến dữ liệu thành luật (M) và hình (V).
//  vai   : nhân vật. s là tên hình ('a0' = tờ a, dáng 0), x là tâm, y là chỗ chân, k là cỡ, z là lớp (từ 100 thì vẽ đè lên bóng tối)
//  viec  : một đoạn diễn, gồm các mốc [giây, việc]. Việc có: v (đổi nhân vật), noi, sfx, am, nguy, tim, rung, co, them, bot, toi, cam, fx
//  buoc  : kéo món nào vào đâu thì ra việc gì. can = phải làm việc nào trước, chua = câu nói khi chưa tới lúc
import { ghiCau } from './noi.js';
export const W = 1080, H = 1920; const S = Math.sin, PI = Math.PI, MUC = '#2a2438', kep = (v, a, b) => Math.min(b, Math.max(a, v)), em = (p) => { p = kep(p, 0, 1); return p * p * (3 - 2 * p); };
export function taoMan(D) {
  const TO = D.toNhac ?? (D.nhac === 'nhac_dem' ? .42 : .28), MON = D.mon, VIEC = D.viec, SO = ['x', 'y', 'k', 'mo', 'xoay']; let A = {};
  // ---------- luật ----------
  function moi() {
    const vai = {}; for (const [id, v] of Object.entries(D.vai)) vai[id] = { lat: 1, z: 5, mo: 1, xoay: 0, td: -9, tw: {}, ...v };
    return { so: D.so, t: 0, noiXong: 0, nguy: 15, nguyVe: 15, tim: 3, co: {}, con: Object.fromEntries(Object.entries(MON).map(([k, m]) => [k, !m.an])), vai, viec: null, noi: null, fx: {}, ket: null, xong: false, cho: 0, ra: [], sai: 0, rung: 0, toi: [0, 0, 0, 1], cam: null, giong: D.giong, nhacNen: D.nhac, toNhac: TO };
  }
  function batDau(s, k) { s.viec = { k, t0: s.t, i: 0 }; if (s.t < s.noiXong) { s.noiXong = 0; s.ra.push({ im: 1 }); } if (k === 'thang' || k === 'thua') { s.ket = k; s.noi = null; } else if (k !== 'mo') s.co[k] = true; }
  const cau = (s, n) => ghiCau(s, D.so, n, 1.35 + n[1].length * .05);
  const gt = (s, v, q) => { const w = v.tw[q]; return w ? w[0] + (w[1] - w[0]) * em((s.t - w[2]) / w[3]) : v[q]; };
  // nhân vật đang ở đâu lúc này (theo là vị trí ăn theo thanh nguy hiểm)
  function lay(s, id) { const v = s.vai[id], o = { ...v }; for (const q of SO) o[q] = gt(s, v, q); if (D.theo?.[id] && !v.tu) Object.assign(o, D.theo[id](s.nguyVe, s)); return o; }
  function doi(s, id, e) { const v = s.vai[id], { trong = .35, ...r } = e, nay = lay(s, id); for (const q in r) if (SO.includes(q)) { if (D.theo?.[id] && !v.tu) for (const p of SO) v[p] = nay[p]; v.tw[q] = [nay[q], r[q], s.t, Math.max(.001, trong)]; v[q] = r[q]; } else { if (q === 's' && v.s !== r.s) v.td = s.t; v[q] = r[q]; } if ('x' in r || 'y' in r) v.tu = 1; if (r.tu === 0) { v.tu = 0; v.tw = {}; } }
  function hop(s, z) { // khung chữ nhật của một nơi thả: toạ độ cố định, 'v:tên' là nhân vật, 'm:tên' là món đồ
    const [l, k] = z.split(':'); if (l === 'v') { const v = lay(s, k), i = A[v.s], w = (i?.width || 300) * v.k, h = (i?.height || 400) * v.k; return v.mo < .3 ? null : [v.x - w / 2, v.y - h, w, h]; }
    if (l === 'm') { if (!s.con[k]) return null; const m = MON[k]; return [m.x - 100, m.y - 100, 200, 200]; } return D.noi[z];
  }
  const trong = (s, z, x, y) => { const h = hop(s, z); return !!h && x > h[0] - 12 && x < h[0] + h[2] + 12 && y > h[1] - 12 && y < h[1] + h[3] + 12; };
  const tam = (s, z) => { const h = hop(s, z); return [h[0] + h[2] / 2, h[1] + h[3] * (z[0] === 'v' ? .42 : .5)]; };
  const dich = (x, y, s, k) => D.buoc.find((b) => b.k === k && b.den && trong(s, b.den, x, y))?.den || Object.keys(D.nham || {}).map((q) => q.split('>')).find(([m, z]) => m === k && trong(s, z, x, y))?.[1] || null;
  function tha(s, k, x, y) {
    if (s.viec || s.ket || !s.con[k]) return false; const z = MON[k].cham ? null : dich(x, y, s, k), b = D.buoc.find((q) => q.k === k && (MON[k].cham ? !q.den : q.den === z)); s.cho = 0;
    if (b) { if (b.can && !s.co[b.can]) { cau(s, b.chua); return false; } if (!b.dung) s.sai++; if (!b.giu) s.con[k] = false; batDau(s, b.viec); return true; }
    const n = z && D.nham?.[`${k}>${z}`]; if (n) cau(s, n); return false;
  }
  const dung = D.buoc.filter((b) => b.dung), goiY = (s) => { const b = dung.find((q) => !s.co[q.viec]) || dung.at(-1); return [b.k, b.goi]; };
  function nhac(s) { if (s.viec || s.ket) return; const [k, c] = goiY(s); s.nhac = { k, t0: s.t }; cau(s, [D.chinh, c]); }
  function boQua(s) { if (s.viec?.k !== 'mo') return; for (const [, e] of VIEC.mo.moc.slice(s.viec.i)) for (const id in e.v || {}) doi(s, id, e.v[id]); s.viec = null; s.noi = null; s.noiXong = 0; s.ra.push({ im: 1 }); }
  function buoc(s, dt) {
    s.t += dt; s.rung = Math.max(0, s.rung - dt * 2.2); const v = s.viec;
    if (v) {
      const d = VIEC[v.k]; let q = s.t - v.t0;
      while (v.i < d.moc.length && d.moc[v.i][0] <= q) {
        const e = d.moc[v.i][1]; if (e.noi && s.t < s.noiXong) { q = d.moc[v.i][0]; v.t0 = s.t - q; break; } /* câu trước chưa nói xong thì cả cảnh đứng chờ */ v.i++; for (const id in e.v || {}) doi(s, id, e.v[id]);
        if (e.nguy) s.nguy = kep(s.nguy + e.nguy, 0, 100); if (e.tim) s.tim += e.tim; if (e.rung) s.rung = e.rung; if (e.co) s.co[e.co] = true; for (const k of e.them || []) s.con[k] = true; for (const k of e.bot || []) s.con[k] = false;
        if (e.toi) s.toi = [toiNay(s), e.toi[0], s.t, e.toi[1]]; if (e.cam) { const c = camNay(s); s.cam = { tu: c, den: e.cam.slice(0, 3), t0: s.t, d: e.cam[3] ?? 1 }; } if (e.fx) for (const f of [].concat(e.fx)) s.fx[f] = s.t;
        if (e.im) { s.noi = null; s.noiXong = 0; s.ra.push({ im: 1 }); } if (e.noi) cau(s, e.noi); for (const f of [].concat(e.sfx || [])) s.ra.push({ sfx: f }); if ('am' in e) s.ra.push({ am: e.am });
      }
      if (q >= d.dai && s.t >= s.noiXong) { if (s.ket) { s.xong = true; return; } s.viec = null; if (s.tim <= 0 || s.nguy >= 100) batDau(s, 'thua'); else if (dung.every((b) => s.co[b.viec])) batDau(s, 'thang'); }
    } else if (!s.ket) {
      s.nguy = Math.min(100, s.nguy + dt * 1.1); s.cho += dt; if (s.nguy >= 100) batDau(s, 'thua'); else if (s.cho > 12) { s.cho = 0; cau(s, D.ranh[Math.floor(s.t) % D.ranh.length]); }
    }
    if (s.noi && s.t - s.noi.t0 > s.noi.dai) s.noi = null; s.nguyVe += (s.nguy - s.nguyVe) * Math.min(1, dt * 4);
  }
  const toiNay = (s) => { const [a, b, t0, d] = s.toi; return a + (b - a) * em((s.t - t0) / d); }, GOC = [540, 960, 1];
  const camNay = (s) => { const c = s.cam; if (!c) return GOC; const p = em((s.t - c.t0) / c.d); return c.tu.map((a, i) => a + (c.den[i] - a) * p); };
  // ---------- hình ----------
  const api = { S, PI, em, kep, W, H, MUC, lay, vat, vien, chu };
  function vat(g, im, x, y, k, xoay = 0, lat = 1) { if (!im) return; g.save(); g.translate(x, y); g.rotate(xoay); g.scale(k * lat, k); g.drawImage(im, -im.width / 2, -im.height / 2); g.restore(); }
  function vien(g, x, y, w, h, r = 40) { g.beginPath(); g.roundRect(x, y, w, h, r); }
  function chu(g, t, x, y, co, mau, vienMau = MUC, day = 12, font = '400 {}px Bungee,sans-serif') { g.font = font.replace('{}', co); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; if (day) { g.lineWidth = day; g.strokeStyle = vienMau; g.strokeText(t, x, y); } g.fillStyle = mau; g.fillText(t, x, y); }
  function veVai(g, s, id) {
    const v = lay(s, id), im = A[v.s]; if (!im || v.mo <= .01) return; const t = s.t, nay = Math.max(0, 1 - (t - v.td) * 5), tho = (v.nhip === 'im' ? 0 : .008 * S(t * 2.6 + v.x)) + (s.noi?.ai === id && t < s.noiXong ? .022 * Math.abs(S((t - s.noi.t0) * 11)) : 0), dx = v.nhip === 'run' ? S(t * 46) * 2.6 : 0, dy = v.nhip === 'bay' ? S(t * 2) * 9 : v.nhip === 'nhay' ? -Math.abs(S(t * 8)) * 34 : 0;
    g.save(); g.globalAlpha = v.mo; if (v.cat) { g.beginPath(); g.rect(...v.cat); g.clip(); } if (v.bong) { g.fillStyle = 'rgba(12,8,20,.34)'; g.beginPath(); g.ellipse(v.x, v.y - 4, im.width * v.k * .36, 15 * v.k, 0, 0, 7); g.fill(); }
    g.translate(v.x + dx, v.y + dy); g.rotate(v.xoay); g.scale(v.k * v.lat * (1 + .05 * nay * S(nay * 9)) * (2 - 1 - tho), v.k * (1 + tho - .05 * nay * S(nay * 9))); g.drawImage(im, -im.width / 2, -im.height); g.restore();
  }
  const hinhMon = (s, k) => A[D.hinhMon?.(s, k) || MON[k].s];
  function thoai(g, s) {
    const n = s.noi; if (!n) return; const [cx, cy, z] = camNay(s), X = (x) => (x - cx) * z + 540, Y = (y) => (y - cy) * z + 960; let hx, hy; if (s.vai[n.ai]) { const v = lay(s, n.ai), im = A[v.s]; hx = v.x + (v.mieng || 0); hy = v.y - im.height * v.k * (v.dau ?? 1); } else [hx, hy] = D.cho?.[n.ai] || [540, 700]; hx = X(hx); hy = Y(hy);
    g.font = '700 46px "Be Vietnam Pro",sans-serif'; const d = []; let l = ''; for (const w of n.chu.split(' ')) { if (g.measureText(l + ' ' + w).width > 640 && l) { d.push(l); l = w; } else l = l ? l + ' ' + w : w; } d.push(l);
    const w = Math.max(...d.map((a) => g.measureText(a).width)) + 84, h = d.length * 60 + 52, y = Math.min(1700, Math.max(230 + h / 2, hy - 62 - h / 2)), x = kep(hx, w / 2 + 26, W - w / 2 - 26), gx = kep(hx, x - w / 2 + 80, x + w / 2 - 80), ty = Math.max(y + h / 2 + 30, Math.min(hy - 8, y + h / 2 + 150)), k = em((s.t - n.t0) * 7), mau = D.mau?.[n.ai] || '#fff6dc';
    g.save(); g.translate(x, y); g.scale(.8 + .2 * k, .8 + .2 * k); g.globalAlpha = k; g.translate(-x, -y); const tx = kep(hx, 20, 1060), duoi = () => { g.beginPath(); g.moveTo(gx - 30, y + h / 2 - 10); g.lineTo(tx, ty); g.lineTo(gx + 30, y + h / 2 - 10); g.closePath(); };
    g.lineWidth = 14; g.lineJoin = 'round'; g.strokeStyle = MUC; duoi(); g.stroke(); vien(g, x - w / 2, y - h / 2, w, h, 44); g.stroke(); g.fillStyle = mau; g.fill(); duoi(); g.fill(); g.fillStyle = MUC; g.textAlign = 'center'; g.textBaseline = 'middle'; d.forEach((a, i) => g.fillText(a, x, y + (i - (d.length - 1) / 2) * 60 + 3)); g.restore();
  }
  function ve(g, s, o = {}) {
    const t = s.t, [cx, cy, z] = camNay(s), hw = 540 / z, hh = 960 / z, x0 = kep(cx, hw, W - hw), y0 = kep(cy, hh, H - hh); g.save(); if (s.rung > 0 && !o.em) g.translate(S(t * 70) * 10 * s.rung, S(t * 91) * 7 * s.rung); g.translate(540, 960); g.scale(z, z); g.translate(-x0, -y0);
    g.save(); if (s.co.lat_nen) { g.translate(W, 0); g.scale(-1, 1); } g.drawImage(A.nen, 0, 0, W, H); g.restore(); D.sau?.(g, s, A, api);
    const ds = Object.keys(s.vai).map((id) => [s.vai[id].z, () => veVai(g, s, id)]); for (const [zz, f] of D.lop || []) ds.push([zz, () => f(g, s, A, api)]);
    if (!s.ket) for (const k in MON) if (s.con[k] && !(o.giu?.k === k && !MON[k].cham)) ds.push([MON[k].z ?? 50, () => { const m = MON[k], nh = s.nhac?.k === k && t - s.nhac.t0 < 4; if (nh) { g.fillStyle = `rgba(255,224,110,${.4 + .2 * S(t * 8)})`; g.beginPath(); g.arc(m.x, m.y, 110, 0, 7); g.fill(); } vat(g, hinhMon(s, k), m.x, m.y, m.k, (m.xoay || 0) + (nh ? .1 * S(t * 14) : m.rungNhe ? .07 * S(t * 40) : 0)); }]);
    ds.push([99, () => { const m = toiNay(s); if (m > .005) { g.fillStyle = m > 1 ? `rgba(255,255,255,${m - 1})` : `rgba(6,7,18,${m})`; g.fillRect(-40, -40, W + 80, H + 80); } const c = t - (s.fx.chop ?? -9); if (c < .7 && !o.em) { g.fillStyle = `rgba(6,7,18,${[.85, .1, .8, .2, .75, .3, 0][Math.floor(c * 10)] ?? 0})`; g.fillRect(-40, -40, W + 80, H + 80); } const l = t - (s.fx.loe ?? -9); if (l < .5) { g.fillStyle = `rgba(255,255,255,${.9 * (1 - l / .5)})`; g.fillRect(-40, -40, W + 80, H + 80); } }]);
    ds.sort((a, b) => a[0] - b[0]).forEach((q) => q[1]());
    if (o.giu) { const d = o.giu; if (d.vung && !o.sach) { const b = hop(s, d.vung); if (b) { g.setLineDash([26, 18]); g.lineDashOffset = -t * 60; g.lineWidth = 9; g.strokeStyle = '#fff6dc'; vien(g, ...b); g.stroke(); g.setLineDash([]); } } const im = hinhMon(s, d.k); vat(g, im, d.x, d.y - 40, 215 / Math.max(im.width, im.height), .06 * S(t * 6)); }
    g.restore(); if (o.nen) return;
    if (!s.ket) { const n = s.nguyVe; if (n > 70) { const q = g.createRadialGradient(540, 960, 600, 540, 960, 1150); q.addColorStop(0, 'rgba(230,50,20,0)'); q.addColorStop(1, `rgba(230,50,20,${(n - 70) / 30 * (.38 + .12 * S(t * 5))})`); g.fillStyle = q; g.fillRect(0, 0, W, H); } tren(g, s, n); }
    thoai(g, s);
  }
  function tren(g, s, n) { // tim và thanh nguy hiểm
    for (let i = 0; i < 3; i++) { const c = s.tim > i, k = c && s.tim === 1 ? 1 + .1 * S(s.t * 9) : 1; g.save(); g.translate(76 + i * 78, 86); g.scale(k, k); g.beginPath(); g.moveTo(0, 30); g.bezierCurveTo(-52, -4, -30, -44, 0, -20); g.bezierCurveTo(30, -44, 52, -4, 0, 30); g.lineWidth = 13; g.lineJoin = 'round'; g.strokeStyle = MUC; g.stroke(); g.fillStyle = c ? '#e8443a' : '#5c6472'; g.fill(); g.restore(); }
    g.fillStyle = MUC; vien(g, 36, 138, 236, 30, 15); g.fill(); g.fillStyle = n > 70 ? '#ff4b2e' : n > 45 ? '#ff9d2e' : '#59c3e6'; vien(g, 41, 143, Math.max(20, 226 * n / 100), 20, 10); g.fill();
  }
  return { so: D.so, chinhThuc: 1, M: { TEN: D.ten, MON, moi, batDau, tha, dich, goiY, nhac, boQua, buoc, tam }, V: { W, H, em, ve, dungHinh: (a) => { A = a; } }, D, cach: cachChoi(D), nhac: { [D.nhac]: TO, nhac_nong: 0 } };
}
// ba cách tự chơi, tự suy ra từ các bước của màn
function cachChoi(D) { const d = D.buoc.filter((b) => b.dung).map((b) => [b.k, b.den]), b = D.buoc.filter((q) => !q.dung).map((q) => [q.k, q.den]); return [{ ten: 'Thắng, có làm sai một lần cho vui', ds: [b[D.bayQuay ?? 0], ...d] }, { ten: 'Thắng nhanh, làm đúng hết', ds: d }, { ten: 'Thua, làm sai hết', ds: b }]; }
// nạp hình của một màn trong public/hinh/m<số>
export async function napHinhMan(so, bao = () => { }) {
  const ds = ['nen', ...['a', 'b'].flatMap((c) => [0, 1, 2, 3, 4, 5].map((i) => c + i)), ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => 'c' + i), ...(so === 5 ? ['d0', 'd1'] : [])], mot = (t) => new Promise((k, h) => { const i = new Image(); i.onload = () => k(i); i.onerror = () => h(Error(t)); i.src = `hinh/m${so}/${t}.webp`; }); let n = 0;
  return Object.fromEntries(await Promise.all(ds.map(async (t) => { const i = await mot(t).catch(() => mot(t)); bao(++n / ds.length); return [t, i]; })));
}
