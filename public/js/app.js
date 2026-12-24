// Trang chủ, chọn màn, điều khiển màn chơi, màn hình kết
import * as M from './man1.js'; import { napHinh } from './hinh.js'; import * as V from './ve.js'; import * as A from './am.js'; import * as T from './tu-choi.js';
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
// tên các màn; co: đã làm xong hay chưa
const MAN = [[M.TEN, 1], ['Trả chân cho tui!'], ['Đừng mở cửa'], ['Tầng 13'], ['Bà ngoại lạ lắm'], ['Ma-nơ-canh nhìn anh'], ['Con búp bê không chịu đi'], ['Chuyến xe buýt cuối'], ['Người trong gương'], ['Ca đêm ở nhà xác']].map(([ten, co], i) => ({ so: i + 1, ten, co: !!co }));
const qua = (n) => { if (n === 1) return !!luu.ket.thang; try { return !!JSON.parse(localStorage.getItem('luu_' + n) || '{}').ket?.thang; } catch { return false; } };
// Người chơi thường phải thắng màn trước mới mở màn sau. Dev mở hết. (Khoá này chạy trong trình duyệt nên chỉ để ngăn người chơi thường.)
let dev = false; try { dev = localStorage.getItem('dev') === '1'; } catch { } const moKhoa = (n) => dev || n === 1 || qua(n - 1);
const bam = async (t) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('khoau|' + t)))].map((b) => b.toString(16).padStart(2, '0')).join(''), MA = '5cf5c8a9cb4e0479a81e0ef6013ee951ae2a0dbee205ff0796bb9184e4d4fa77';
function datDev(o) { dev = o; try { o ? localStorage.setItem('dev', '1') : localStorage.removeItem('dev'); } catch { } veChon(); }
function veChon() {
  const n = Object.keys(luu.ket).length;
  $('man').innerHTML = MAN.map(({ so, ten, co }) => { const mo = moKhoa(so), choi = co && mo; return `<div class="o${choi ? '' : ' khoa'}"><button ${choi ? 'data-di="choi"' : 'disabled'}>${co ? `<img src="${nho}" alt="">` : `<i>${KHOA}</i>`}<b>${so}. ${mo || so < 3 ? ten : '???'}</b><small>${choi ? sao(luu.sao) : co ? 'Thắng màn trước để mở' : dev ? 'Chưa làm' : 'Sắp có'}</small></button>${dev && co ? '<button class="q" data-quay>Quay video</button>' : ''}</div>`; }).join('');
  $('tongket').textContent = n === 2 ? 'Màn 1: đã xem đủ 2 cái kết.' : `Màn 1: đã xem ${n} trong 2 cái kết.`; $('mdev').textContent = dev ? 'Thoát chế độ dev' : 'Dành cho dev'; $('dev0').className = dev ? 'bat' : '';
}
// ---- bảng dev: nhập mật khẩu, tự chơi, quay video
let tu = null, dangQuay = 0, link = null; const bang = (k) => { for (const i of ['dmk', 'dquay']) $(i).hidden = i !== k; };
$('dev0').onclick = () => { if (dev) return di('chon'); $('mdev').onclick(); };
$('mdev').onclick = () => { if (dev) return datDev(false); $('mk').value = ''; $('mkl').textContent = ''; bang('dmk'); $('mk').focus(); };
$('dmkf').onsubmit = async (e) => { e.preventDefault(); if (await bam($('mk').value) === MA) { bang(); datDev(true); if (trang !== 'chon') di('chon'); A.tieng('s_dung'); } else { $('mkl').textContent = 'Sai mật khẩu.'; A.tieng('s_sai', .7); } $('mk').value = ''; };
$('cach').innerHTML = T.CACH.map((c, i) => `<label><input type="radio" name="cach" value="${i}"${i ? '' : ' checked'}><span>${c.ten}<small>${Math.round(T.daiCach(c))} giây</small></span></label>`).join('');
const cach = () => T.CACH[+document.querySelector('[name=cach]:checked').value], nghiQuay = (o) => { $('tien').hidden = $('qxem').hidden = !o; $('bquay').hidden = $('bxem').hidden = $('cach').hidden = !!o; $('bdong').textContent = o ? 'Dừng quay' : 'Đóng'; };
function moQuay() { if (trang === 'choi') tam(1), $('nghi').hidden = true; $('tai').hidden = true; $('qtin').textContent = 'Màn sẽ tự chơi từ đầu tới cuối.'; nghiQuay(0); bang('dquay'); }
$('bxem').onclick = () => { bang(); di('choi'); tu = T.tuChoi(cach()); s = tu.s; $('choi').hidden = true; };
$('bdong').onclick = () => { if (dangQuay) { dangQuay = 0; return; } bang(); if (trang === 'choi') { dung = true; $('nghi').hidden = false; } };
$('bquay').onclick = async () => {
  dangQuay = 1; nghiQuay(1); $('tai').hidden = true; A.im(1); let giuMan = null; try { giuMan = await navigator.wakeLock?.request('screen'); } catch { }
  try { const r = await T.quay(cach(), $('qxem').getContext('2d'), (p, t) => { $('tien').firstElementChild.style.width = p * 100 + '%'; $('qtin').textContent = t + '. Đừng chuyển sang tab khác.'; }, () => !dangQuay); if (r) { if (link) URL.revokeObjectURL(link); link = URL.createObjectURL(r.blob); $('tai').href = link; $('tai').download = `man-1-noi-pho-${Date.now() % 1e5}.mp4`; $('tai').hidden = false; $('qtin').textContent = `Xong, video dài ${Math.round(r.dai)} giây.`; } else $('qtin').textContent = 'Đã dừng quay.'; } catch (e) { console.error(e); $('qtin').textContent = e.message; }
  dangQuay = 0; giuMan?.release?.(); nghiQuay(0); A.im(0);
};
const nen = M.moi(); nen.nong = nen.nongVe = 45;
function di(t) {
  A.tieng('s_nut'); if (t === 'choi') s = M.moi(), M.batDau(s, 'mo'), giu = chon = null, daXem = false; if (t === 'chon') veChon(); trang = t; dung = false; tu = null; $('nquay').hidden = !dev;
  for (const k of ['chu', 'chon', 'choi', 'ket', 'nghi']) $(k).hidden = k !== t; $('loa').hidden = t !== 'chu'; A.nhac(t === 'choi' ? A.NHAC_MAN : { nhac_chu: .8 });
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
  A.mo(); if (trang !== 'choi' || dung || !s) return; if (tu) return tam(1); if (s.viec?.k === 'mo') return M.boQua(s); if (s.viec || s.ket) return; const [x, y] = vt(e), k = trung(x, y);
  if (giu && chon && k !== giu.k) { if (!k || (k === 'cai' && giu.k === 'dao') || (k === 'dao' && giu.k === 'cai')) { chon = null; tha(x, y); return; } }
  if (k) { giu = { k, x, y, x0: x, y0: y, id: e.pointerId }; chon = null; c.setPointerCapture(e.pointerId); A.tieng('s_cam'); }
});
c.addEventListener('pointermove', (e) => { if (!giu || chon) return; const [x, y] = vt(e); giu.x = x; giu.y = y; giu.vung = M.dich(x, y); });
const buong = (e) => { if (!giu || chon) return; const [x, y] = vt(e); if (Math.hypot(x - giu.x0, y - giu.y0) < 26) { chon = giu.k; giu.vung = null; } else tha(x, y); };
c.addEventListener('pointerup', buong); c.addEventListener('pointercancel', () => { giu = chon = null; });
// ---- nút
document.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; A.mo(); if (b.dataset.di) di(b.dataset.di); if ('quay' in b.dataset) moQuay(); });
$('goi').onclick = () => { M.nhac(s); }; $('k1').onclick = () => di('choi'); $('lai').onclick = () => di('choi'); $('qua').onclick = () => { s.xong = true; };
function tam(o) { dung = true; $('nghi').hidden = false; $('nt').textContent = o ? 'Tạm dừng' : 'Âm thanh'; $('tiep').textContent = o ? 'Chơi tiếp' : 'Xong'; $('nh').hidden = !o; $('vn').value = A.chinh.nhac; $('vt').value = A.chinh.tieng; A.tieng('s_nut'); }
$('dung').onclick = () => tam(1); $('loa').onclick = $('loa2').onclick = () => tam(0); $('tiep').onclick = () => { dung = false; $('nghi').hidden = true; if (trang === 'choi') $('choi').hidden = !!tu; A.tieng('s_nut'); };
$('vn').oninput = (e) => A.dat('nhac', +e.target.value); $('vt').oninput = (e) => A.dat('tieng', +e.target.value); $('vt').onchange = () => A.tieng('s_dung');
addEventListener('visibilitychange', () => { if (document.hidden && trang === 'choi' && !dung) tam(1); });
// ---- vòng lặp
let truoc = 0;
function khung(t) {
  const dt = Math.min(.05, (t - truoc) / 1000 || 0); truoc = t; requestAnimationFrame(khung);
  if (trang === 'chon' || dangQuay) return;
  if (trang === 'chu') { nen.t += dt; nen.dang = { b: [0, 3, 1][Math.floor(nen.t / 4) % 3], k: 0, m: nen.t % 6 < 4 ? 0 : 1 }; V.ve(g, nen, { nen: 1, em: it }); return; }
  if (!s) return; if (trang === 'choi' && !dung) { if (tu) { tu.buoc(dt); if (tu.cam) A.tieng('s_cam'), tu.cam = 0; if (tu.tha) A.tieng('s_tha', .6), tu.tha = 0; } else M.buoc(s, dt); A.nghe(s, A); $('qua').hidden = !s.ket; $('goi').hidden = !!s.ket || !!s.viec; if (s.viec) giu = chon = null; if (s.xong) { s.noi = null; A.nhac({}); A.tieng(s.ket === 'thang' ? 'ket_thang' : 'ket_thua'); ket(); } }
  if (dangQuay) return; tu ? T.veTuChoi(g, tu) : V.ve(g, s, { giu, em: it });
}
document.fonts.ready.then(() => Promise.all(['700 46px "Be Vietnam Pro"', '400 58px Bungee'].map((f) => document.fonts.load(f, 'ẾỐươ')))).finally(() => { veChon(); $('nap').hidden = true; $('chu').hidden = false; $('loa').hidden = false; requestAnimationFrame(khung); });
if (location.hash === '#thu') globalThis.THU = { get s() { return s; }, M, V, A, T, di, ve: (o) => V.ve(g, s, { giu, ...o }) };
