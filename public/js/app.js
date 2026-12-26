// Trang chủ, chọn màn, điều khiển màn chơi, màn hình kết, chế độ dev
import { napHinhMan, CAI } from './may.js'; import * as A from './am.js'; import * as T from './tu-choi.js'; import { dem, vaoDev, raDev, veSo } from './dem.js'; import { MAN, SAU } from './cac-man.js'; import { napBia, veBia } from './bia.js';
const $ = (i) => document.getElementById(i), c = $('c'), g = c.getContext('2d'), it = matchMedia('(prefers-reduced-motion:reduce)').matches, TONG = MAN.length + SAU.length, cua = (n) => MAN.find((m) => m.so === n);
const tien = (p) => { $('nap').firstElementChild.style.width = p * 100 + '%'; }; await napBia(tien).catch(() => { }); const daNap = new Set();
let man = MAN[0], trang = 'chu', s = null, giu = null, chon = null, dung = false, tu = null;
// ---- lưu tiến độ trong trình duyệt: mỗi màn một ô tu_<số> = { sao, ket: { thang, thua } }
const doc = (n) => { try { const l = JSON.parse(localStorage.getItem('tu_' + n) || '{}'); return { sao: +l.sao || 0, ket: l.ket || {} }; } catch { return { sao: 0, ket: {} }; } }, ghi = (n, l) => { try { localStorage.setItem('tu_' + n, JSON.stringify(l)); } catch { } }, LUU = Object.fromEntries(MAN.map((m) => [m.so, doc(m.so)]));
// Người chơi thường phải thắng màn trước mới mở màn sau. Dev mở hết. (Khoá này chạy trong trình duyệt nên chỉ để ngăn người chơi thường.)
let dev = false; try { dev = localStorage.getItem('dev') === '1'; } catch { } const moKhoa = (n) => !!cua(n) && (dev || n === 1 || !!LUU[n - 1]?.ket.thang), choiTiep = () => MAN.find((m) => moKhoa(m.so) && !LUU[m.so].ket.thang)?.so || 1;
const bam = async (t) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('khoau|' + t)))].map((b) => b.toString(16).padStart(2, '0')).join(''), MA = '5cf5c8a9cb4e0479a81e0ef6013ee951ae2a0dbee205ff0796bb9184e4d4fa77';
function datDev(o) { dev = o; try { o ? localStorage.setItem('dev', '1') : localStorage.removeItem('dev'); } catch { } if (!o) raDev(); veChon(); xemSo(); }
// số người chơi: chỉ dev thấy, và lượt của dev không bị tính vào
function xemSo() { $('hso').hidden = !dev; if (dev) veSo($('so'), (n) => { const m = MAN.find((q) => q.D.dem === n); return m ? `${m.so}. ${m.M.TEN}` : ''; }); }
const KHOA = '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>', sao = (n) => [0, 1, 2].map((i) => `<span class="s${i < n ? '' : ' tat'}">★</span>`).join('');
function veChon() {
  const sap = MAN.map(({ so, M, D }) => { const mo = moKhoa(so); return `<div class="o${mo ? '' : ' khoa'}"><button ${mo ? `data-man="${so}"` : 'disabled'}>${mo ? `<img src="hinh/nho/${so}.webp" alt="" loading="lazy">` : `<i>${KHOA}</i>`}<b>${so}. ${mo ? LUU[so].ket.thang && D.tenThang || M.TEN : '???'}</b><small>${mo ? sao(LUU[so].sao) : `Thắng màn ${so - 1} để mở`}</small></button>${dev ? `<button class="q" data-quay="${so}">Quay video</button>` : ''}</div>`; }), sau = SAU.map((m) => `<div class="o khoa"><button disabled><i class="gio">${m.gio}</i><b>${m.so}. ${m.ten}</b><small>Sắp ra mắt</small></button></div>`); $('man').innerHTML = [...sap, ...sau].join('');
  const kets = MAN.reduce((a, m) => a + Object.keys(LUU[m.so].ket).length, 0), n = MAN.filter((m) => LUU[m.so].ket.thang).length, giua = n > 0 && n < MAN.length; $('tongket').textContent = `Đã thắng ${n} trong ${MAN.length} màn, xem ${kets} trong ${MAN.length * 2} cái kết.`; $('mdev').textContent = dev ? 'Thoát chế độ dev' : 'dev'; $('dev0').className = dev ? 'bat' : '';
  $('bchoi').textContent = giua ? `Chơi màn ${choiTiep()}` : 'Chơi'; $('bchoi').classList.toggle('dai', giua);
}
// mỗi màn nặng cả trăm MB lúc giải nén ảnh, nên chỉ giữ hình của màn đang chơi để điện thoại không bị đầy bộ nhớ
function nhaHinh(...giu) { for (const n of [...daNap]) if (!giu.includes(n)) { cua(n).V.dungHinh({}); daNap.delete(n); } }
async function nap(m) { const g = A.napNoi(m.so), cho = Promise.race([g, new Promise((r) => setTimeout(r, 3500))]); const ok = await napHinhVe(m); if (ok) await cho; return ok; }
async function napHinhVe(m) { if (daNap.has(m.so)) return true; tien(0); $('nap').hidden = false; try { m.V.dungHinh(await napHinhMan(m, tien)); daNap.add(m.so); return true; } catch { $('loi').hidden = false; setTimeout(() => { $('loi').hidden = true; }, 4000); return false; } finally { $('nap').hidden = true; } }
let tBia = 0;
function hien(t) { trang = t; dung = false; tu = null; giu = chon = null; for (const k of ['chu', 'chon', 'choi', 'ket', 'nghi']) $(k).hidden = k !== t; $('loa').hidden = t !== 'chu'; $('nquay').hidden = !dev; }
let luot = 0;
function di(t) { luot++; A.imNoi(); A.tieng('s_nut'); veChon(); if (t === 'chon') xemSo(); hien(t); A.nhac({ nhac_bia: .8 }); }
async function choi(so, cach) {
  const l = ++luot, m = cua(so); if (!moKhoa(so)) return; A.tieng('s_nut'); if (!await nap(m) || l !== luot) return; man = m; nhaHinh(so); hien('choi'); if (cach) { tu = T.tuChoi(man, cach); s = tu.s; $('choi').hidden = true; } else { s = man.M.moi(); man.M.batDau(s, 'mo'); if (!dev) dem('choi', m.D.dem); } A.nhac(man.nhac);
}
function ket() {
  const { D, so } = man, w = s.ket === 'thang', luu = LUU[so], n = w ? Math.max(1, s.tim) : 0, tuDong = !!tu; tu = null; if (!tuDong) { luu.ket[s.ket] = 1; luu.sao = Math.max(luu.sao, n); ghi(so, luu); if (!dev) dem(s.ket, D.dem); } trang = 'ket'; $('ket').hidden = false; $('choi').hidden = true; veChon();
  $('sao').innerHTML = w ? sao(n) : ''; $('sao').hidden = !w; $('kt').textContent = D.tde[w ? 0 : 1]; const sau = w && moKhoa(so + 1);
  $('kl').textContent = w ? D.hoi + (so === MAN.length && SAU.length ? ` Màn ${so + 1} sắp ra mắt.` : '') : 'Mách nhỏ: ' + man.M.goiY(s)[1]; $('bo').innerHTML = D.ket.map(([h, t], i) => { const co = luu.ket[i ? 'thua' : 'thang']; return `<figure>${co ? `<img src="hinh/${h.includes("/") ? h : `m${so}/${h}`}.webp" alt="">` : '<i>?</i>'}${co ? t : i && w ? 'Thử làm sai xem' : 'Chưa mở'}</figure>`; }).join('');
  $('k1').textContent = sau ? 'Màn sau' : w ? 'Chơi lại' : 'Thử lại'; $('k1').onclick = () => choi(sau ? so + 1 : so); $('k2').hidden = !sau; $('k3').hidden = sau;
  if (w) { for (let i = 0; i < n; i++) setTimeout(() => A.tieng('s_sao'), 250 + i * 350); } else A.tieng('s_san2'); const l = luot; setTimeout(() => trang === 'ket' && l === luot && A.nhac({ nhac_bia: .6 }), 2200); $('k1').focus({ preventScroll: true });
}
// ---- kéo thả: giữ rồi kéo, hoặc chạm món rồi chạm chỗ muốn đặt. Món có cham thì chỉ cần chạm.
const vt = (e) => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 1080, (e.clientY - r.top) / r.height * 1920]; };
const trung = (x, y) => Object.entries(man.M.MON).filter(([k]) => s.con[k]).map(([k, m]) => [Math.hypot(x - m.x, y - m.y) / (m.r || 118), k]).sort((a, b) => a[0] - b[0]).filter((a) => a[0] < 1)[0]?.[1];
function tha(x, y) { const k = giu.k; giu = chon = null; A.tieng('s_tha', .6); man.M.tha(s, k, x, y); }
c.addEventListener('pointerdown', (e) => {
  A.mo(); if (trang !== 'choi' || dung || !s) return; if (tu) return tam(1); if (s.viec?.k === 'mo') return man.M.boQua(s); if (s.viec || s.ket) return; const [x, y] = vt(e); if (s.tro) { c.setPointerCapture(e.pointerId); return man.M.nhap(s, x, y, 1); } const k = trung(x, y);
  if (giu && chon && (man.M.dich(x, y, s, giu.k) || !k) && k !== giu.k) return tha(x, y);
  if (!k) return; if (man.M.MON[k].cham) { giu = chon = null; man.M.tha(s, k); return; } giu = { k, x, y, x0: x, y0: y }; chon = null; c.setPointerCapture(e.pointerId); A.tieng('s_cam');
});
c.addEventListener('pointermove', (e) => { if (s?.tro && trang === 'choi' && !tu && !dung) { if (s.tay?.xuong) man.M.nhap(s, ...vt(e), 1); return; } if (!giu || chon) return; const [x, y] = vt(e); giu.x = x; giu.y = y; giu.vung = man.M.dich(x, y, s, giu.k); });
c.addEventListener('pointerup', (e) => { if (s?.tro && !tu) return man.M.nhap(s, ...vt(e), 0); if (!giu || chon) return; const [x, y] = vt(e); if (Math.hypot(x - giu.x0, y - giu.y0) < 26) { chon = giu.k; giu.vung = null; } else tha(x, y); }); c.addEventListener('pointercancel', () => { giu = chon = null; if (s?.tro && !tu) man.M.nhap(s, 0, 0, 0); });
// ---- nút
document.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; A.mo(); const d = b.dataset; if (d.di) di(d.di); if (d.man) choi(+d.man); if ('quay' in d) moQuay(+d.quay || man.so); });
$('bchoi').onclick = () => choi(choiTiep()); $('goi').onclick = () => man.M.nhac(s); $('lai').onclick = $('k2').onclick = () => choi(man.so); $('qua').onclick = () => { A.imNoi(); s.xong = true; };
function tam(o) { dung = true; $('nghi').hidden = false; $('nt').textContent = o ? 'Tạm dừng' : 'Âm thanh'; $('tiep').textContent = o ? 'Chơi tiếp' : 'Xong'; $('nh').hidden = !o; $('vn').value = A.chinh.nhac; $('vt').value = A.chinh.tieng; $('vg').value = A.chinh.noi; A.tieng('s_nut'); }
$('dung').onclick = () => tam(1); $('loa').onclick = $('loa2').onclick = () => tam(0); $('tiep').onclick = () => { dung = false; $('nghi').hidden = true; if (trang === 'choi') $('choi').hidden = !!tu; A.tieng('s_nut'); };
$('vn').oninput = (e) => A.dat('nhac', +e.target.value); $('vt').oninput = (e) => A.dat('tieng', +e.target.value); $('vg').oninput = (e) => A.dat('noi', +e.target.value); $('vt').onchange = () => A.tieng('s_dung'); try { CAI.nhe = localStorage.getItem('nhe_hu') === '1'; } catch { } $('nhe').checked = CAI.nhe; $('nhe').onchange = (e) => { CAI.nhe = e.target.checked; try { localStorage.setItem('nhe_hu', CAI.nhe ? '1' : '0'); } catch { } A.tieng('s_dung'); };
addEventListener('visibilitychange', () => { if (document.hidden && trang === 'choi' && !dung) tam(1); });
// ---- bảng dev: nhập mật khẩu, tự chơi, quay video
let dangQuay = 0, link = null, mq = MAN[0]; const bang = (k) => { for (const i of ['dmk', 'dquay']) $(i).hidden = i !== k; };
$('mdev').onclick = () => { if (dev) return datDev(false); $('mk').value = ''; $('mkl').textContent = ''; bang('dmk'); $('mk').focus(); }; $('dev0').onclick = () => dev ? di('chon') : $('mdev').onclick();
$('dmkf').onsubmit = async (e) => { e.preventDefault(); const mk = $('mk').value; if (await bam(mk) === MA) { await vaoDev(mk); bang(); datDev(true); if (trang !== 'chon') di('chon'); A.tieng('s_dung'); } else { $('mkl').textContent = 'Sai mật khẩu.'; A.tieng('s_sai', .7); } $('mk').value = ''; };
const cach = () => mq.cach[+document.querySelector('[name=cach]:checked').value], nghiQuay = (o) => { $('tien').hidden = $('qxem').hidden = !o; $('bquay').hidden = $('bxem').hidden = $('cach').hidden = $('qsach').parentElement.hidden = !!o; $('bdong').textContent = o ? 'Dừng quay' : 'Đóng'; };
async function moQuay(so) {
  if (trang === 'choi') tam(1), $('nghi').hidden = true; mq = cua(so); if (!await nap(mq)) return; if (trang === 'chon') { man = mq; s = null; nhaHinh(so); } $('qten').textContent = `Quay màn ${so}`; $('cach').innerHTML = mq.cach.map((k, i) => `<label><input type="radio" name="cach" value="${i}"${i ? '' : ' checked'}><span>${k.ten}<small>${Math.round(T.daiCach(mq, k))} giây</small></span></label>`).join(''); $('tai').hidden = true; $('qtin').textContent = 'Màn sẽ tự chơi từ đầu tới cuối.'; nghiQuay(0); bang('dquay');
}
$('bxem').onclick = () => { bang(); choi(mq.so, cach()); }; $('bdong').onclick = () => { if (dangQuay) { dangQuay = 0; return; } bang(); if (trang === 'choi') { dung = true; $('nghi').hidden = false; } };
$('bquay').onclick = async () => {
  dangQuay = 1; nghiQuay(1); $('tai').hidden = true; A.im(1); let giuMan = null; try { giuMan = await navigator.wakeLock?.request('screen'); } catch { }
  try { const r = await T.quay(mq, cach(), $('qxem').getContext('2d'), (p, t) => { $('tien').firstElementChild.style.width = p * 100 + '%'; $('qtin').textContent = t + '. Đừng chuyển sang tab khác.'; }, () => !dangQuay, $('qsach').checked); if (r) { if (link) URL.revokeObjectURL(link); link = URL.createObjectURL(r.blob); $('tai').href = link; $('tai').download = `man-${mq.so}-${mq.M.TEN.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'd').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}-${['co-lam-sai', 'thang', 'thua'][mq.cach.indexOf(cach())]}${$('qsach').checked ? '-sach' : ''}.mp4`; $('tai').hidden = false; $('tai').click(); $('qtin').textContent = `Xong! Video dài ${Math.round(r.dai)} giây, đang tải về máy.`; A.im(0); A.tieng('s_dung'); } else $('qtin').textContent = 'Đã dừng quay.'; } catch (e) { console.error(e); $('qtin').textContent = e.message; }
  dangQuay = 0; giuMan?.release?.(); nghiQuay(0); A.im(0);
};
// ---- vòng lặp
let truoc = 0, setCu = 0;
function khung(t) {
  const dt = Math.min(.05, (t - truoc) / 1000 || 0); truoc = t; requestAnimationFrame(khung); if (trang === 'chon' || dangQuay) return;
  if (trang === 'chu') { tBia += dt; if (veBia(g, tBia, it) && tBia - setCu > 2) { setCu = tBia; A.tieng('s_set_xa', .8); } return; }
  if (!s) return; if (trang === 'choi' && !dung) { if (tu) { tu.buoc(dt); if (tu.cam) A.tieng('s_cam'), tu.cam = 0; if (tu.tha) A.tieng('s_tha', .6), tu.tha = 0; } else man.M.buoc(s, dt); A.nghe(s, A); $('qua').hidden = !s.ket; $('goi').hidden = !!s.ket || !!s.viec; if (s.viec) giu = chon = null; if (s.xong) { s.noi = null; A.nhac({}); ket(); } }
  tu ? T.veTuChoi(man, g, tu) : man.V.ve(g, s, { giu, em: it });
}
document.fonts.ready.then(() => Promise.all(['700 46px "Be Vietnam Pro"', '400 58px "Tủ"'].map((f) => document.fonts.load(f, 'ẾỐươ')))).finally(() => { $('nap').hidden = true; di('chu'); requestAnimationFrame(khung); if (!dev) dem('vao'); });
if (location.hash === '#thu') globalThis.THU = { get s() { return s; }, get man() { return man; }, MAN, A, T, choi, nap, LUU };
