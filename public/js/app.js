// Trang chủ, chọn màn, điều khiển màn chơi, màn hình kết
import * as M from './man1.js'; import { napHinh } from './hinh.js'; import * as V from './ve.js'; import * as A from './am.js';
const $ = (i) => document.getElementById(i), c = $('c'), g = c.getContext('2d'), H = await napHinh((p) => { $('nap').firstElementChild.style.width = p * 100 + '%'; }); V.dungHinh(H);
const it = matchMedia('(prefers-reduced-motion:reduce)').matches;
let trang = 'chu', s = null, giu = null, chon = null, dung = false, luu = { sao: 0, ket: {} }, daXem = false, nut = 0;
try { luu = Object.assign(luu, JSON.parse(localStorage.getItem('luu_1') || '{}')); } catch { } const cat = () => { try { localStorage.setItem('luu_1', JSON.stringify(luu)); } catch { } };
const KET = [['thang', 'Thoát thân', H.bac[11]], ['thua', 'Cắn trúng xương', H.bac[8]]], sao = (n, l = 's') => [0, 1, 2].map((i) => `<span class="s${i < n ? '' : ' tat'}">★</span>`).join('');
const cot = (im, w, h, x, y, k) => { const q = document.createElement('canvas'); q.width = w; q.height = h; q.getContext('2d').drawImage(im, x, y, w / k, h / k, 0, 0, w, h); return q.toDataURL('image/png'); };
const hinhKet = Object.fromEntries(KET.map(([k, , im]) => [k, cot(im, 340, 250, 10, 15, 1)]));
// ảnh nhỏ của màn 1: chụp từ cảnh thật
const nho = (() => { const q = document.createElement('canvas'); q.width = 1080; q.height = 1920; const t = M.moi(); t.t = 1; t.nongVe = 60; V.ve(q.getContext('2d'), t, { nen: 1 }); return cot(q, 480, 300, 290, 1240, .64); })();
const KHOA = '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
function veChon() {
  const n = Object.keys(luu.ket).length; $('man').innerHTML = `<button data-di="choi"><img src="${nho}" alt=""><b>1. ${M.TEN}</b><small>${sao(luu.sao)}</small></button><button class="khoa" disabled><i>${KHOA}</i><b>2. Trả chân cho tui!</b><small>Sắp có</small></button>` + [3, 4, 5, 6].map((i) => `<button class="khoa" disabled><i>${KHOA}</i><b>${i}. ???</b><small>Sắp có</small></button>`).join('');
  $('tongket').textContent = n === 2 ? 'Màn 1: đã xem đủ 2 cái kết.' : `Màn 1: đã xem ${n} trong 2 cái kết.`;
}
const nen = M.moi(); nen.nong = nen.nongVe = 45;
function di(t) {
  A.tieng('s_nut'); if (t === 'choi') s = M.moi(), M.batDau(s, 'mo'), giu = chon = null, daXem = false; if (t === 'chon') veChon(); trang = t; dung = false;
  for (const k of ['chu', 'chon', 'choi', 'ket', 'nghi']) $(k).hidden = k !== t; $('loa').hidden = t !== 'chu'; A.nhac(t === 'choi' ? { nhac_man: .9, nhac_nong: 0, s_soi: .06 } : { nhac_chu: .8 });
}
function ket() {
  const w = s.ket === 'thang', moi = !luu.ket[s.ket]; luu.ket[s.ket] = 1; const n = w ? Math.max(1, s.tim) : 0; luu.sao = Math.max(luu.sao, n); cat(); trang = 'ket'; $('ket').hidden = false; $('choi').hidden = true;
  $('sao').innerHTML = w ? sao(n) : ''; $('sao').hidden = !w; $('kt').textContent = w ? 'Thoát rồi!' : 'Bị cắn rồi!'; const con = Object.keys(luu.ket).length < 2;
  $('kl').textContent = w ? (con ? 'Còn một cái kết nữa. Thử làm sai xem sao!' : 'Bạn đã xem đủ 2 cái kết.') : 'Mách nhỏ: ' + M.goiY(s)[1]; $('bo').innerHTML = KET.map(([k, t]) => `<figure class="${luu.ket[k] ? '' : 'an'}"><img src="${hinhKet[k]}" alt="">${luu.ket[k] ? t : 'Chưa mở'}</figure>`).join(''); $('k1').textContent = w ? 'Chơi lại' : 'Thử lại';
  if (w) { A.tieng('s_vo_tay'); for (let i = 0; i < n; i++) setTimeout(() => A.tieng('s_sao'), 250 + i * 350); }
  setTimeout(() => trang === 'ket' && A.nhac({ nhac_chu: .5 }), w ? 5200 : 4600); $('k1').focus({ preventScroll: true });
}
// ---- kéo thả: giữ rồi kéo, hoặc chạm món rồi chạm chỗ muốn đặt
const vt = (e) => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 1080, (e.clientY - r.top) / r.height * 1920]; };
const trung = (x, y) => Object.keys(M.MON).filter((k) => s.con[k]).map((k) => [Math.hypot(x - M.MON[k].x, y - M.MON[k].y), k]).sort((a, b) => a[0] - b[0]).filter((a) => a[0] < 115)[0]?.[1];
function tha(x, y) { const k = giu.k; giu = null; A.tieng('s_tha', .6); M.tha(s, k, x, y); }
c.addEventListener('pointerdown', (e) => {
  A.mo(); if (trang !== 'choi' || dung || !s) return; if (s.viec?.k === 'mo') return M.boQua(s); if (s.viec || s.ket) return; const [x, y] = vt(e), k = trung(x, y);
  if (giu && chon && k !== giu.k) { if (!k || (k === 'cai' && giu.k === 'dao') || (k === 'dao' && giu.k === 'cai')) { chon = null; tha(x, y); return; } }
  if (k) { giu = { k, x, y, x0: x, y0: y, id: e.pointerId }; chon = null; c.setPointerCapture(e.pointerId); A.tieng('s_cam'); }
});
c.addEventListener('pointermove', (e) => { if (!giu || chon) return; const [x, y] = vt(e); giu.x = x; giu.y = y; giu.vung = M.dich(x, y); });
const buong = (e) => { if (!giu || chon) return; const [x, y] = vt(e); if (Math.hypot(x - giu.x0, y - giu.y0) < 26) { chon = giu.k; giu.vung = null; } else tha(x, y); };
c.addEventListener('pointerup', buong); c.addEventListener('pointercancel', () => { giu = chon = null; });
// ---- nút
document.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; A.mo(); if (b.dataset.di) di(b.dataset.di); });
$('goi').onclick = () => { M.nhac(s); }; $('k1').onclick = () => di('choi'); $('lai').onclick = () => di('choi'); $('qua').onclick = () => { s.xong = true; };
const tam = (o) => { dung = true; $('nghi').hidden = false; $('nt').textContent = o ? 'Tạm dừng' : 'Âm thanh'; $('tiep').textContent = o ? 'Chơi tiếp' : 'Xong'; $('nh').hidden = !o; $('vn').value = A.chinh.nhac; $('vt').value = A.chinh.tieng; A.tieng('s_nut'); };
$('dung').onclick = () => tam(1); $('loa').onclick = () => tam(0); $('tiep').onclick = () => { dung = false; $('nghi').hidden = true; A.tieng('s_nut'); };
$('vn').oninput = (e) => A.dat('nhac', +e.target.value); $('vt').oninput = (e) => A.dat('tieng', +e.target.value); $('vt').onchange = () => A.tieng('s_dung');
addEventListener('visibilitychange', () => { if (document.hidden && trang === 'choi' && !dung) tam(1); });
// ---- vòng lặp
function nghe() {
  for (const e of s.ra.splice(0)) { if (e.sfx) A.tieng(e.sfx, e.sfx === 's_sai' || e.sfx === 's_dung' ? .7 : 1); if (e.noi) A.lap(...e.noi); if ('am' in e) { if (e.am === 'radio_ru') A.nhac({ radio_ru: 1, s_soi: .04 }); else if (e.am === 'radio_karaoke') { A.to('nhac_man', .05); A.to('nhac_nong', 0); A.tieng(e.am, .9); } else A.nhac({}); } }
  if (s.ket === 'thua' && !s.amKet) { s.amKet = 1; A.nhac({ nhac_nong: .5 }); } if (s.canh === 'quan' && !s.quanAm) s.quanAm = 1;
  if (!s.ket && s.viec?.k !== 'hat') { A.to('nhac_man', .9); A.to('s_soi', .05 + s.nong / 100 * .13); A.to('nhac_nong', Math.max(0, (s.nong - 45) / 55) * .8 + (s.viec?.k.startsWith('soi') ? .4 : 0)); }
}
let truoc = 0;
function khung(t) {
  const dt = Math.min(.05, (t - truoc) / 1000 || 0); truoc = t; requestAnimationFrame(khung);
  if (trang === 'chon') return;
  if (trang === 'chu') { nen.t += dt; nen.dang = { b: [0, 3, 1][Math.floor(nen.t / 4) % 3], k: 0, m: nen.t % 6 < 4 ? 0 : 1 }; V.ve(g, nen, { nen: 1, em: it }); return; }
  if (!s) return; if (trang === 'choi' && !dung) { M.buoc(s, dt); nghe(); $('qua').hidden = !s.ket; $('goi').hidden = !!s.ket || !!s.viec; if (s.viec) giu = chon = null; if (s.xong) { s.noi = null; A.nhac({}); A.tieng(s.ket === 'thang' ? 'ket_thang' : 'ket_thua'); ket(); } }
  V.ve(g, s, { giu, em: it });
}
document.fonts.ready.then(() => Promise.all(['700 46px "Be Vietnam Pro"', '400 58px Bungee'].map((f) => document.fonts.load(f, 'ẾỐươ')))).finally(() => { $('nap').hidden = true; $('chu').hidden = false; $('loa').hidden = false; requestAnimationFrame(khung); });
if (location.hash === '#thu') globalThis.THU = { get s() { return s; }, M, V, A, di, ve: (o) => V.ve(g, s, { giu, ...o }) };
