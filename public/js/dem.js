// Báo lượt vào, lượt chơi về máy chủ của game và lấy số liệu cho chế độ dev. Hỏng mạng thì bỏ qua, không ảnh hưởng game.
const lay = (k) => { try { return localStorage.getItem(k); } catch { return null; } }, luu = (k, v) => { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); } catch { } };
let id = lay('ma_may'); if (!id) luu('ma_may', id = crypto.randomUUID());
const gui = (duong, o) => fetch('/api/' + duong, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(o), keepalive: true });
export const dem = (loai, man) => { gui('dem', { id, loai, man }).catch(() => { }); };
export async function vaoDev(mk) { try { const r = await (await gui('dev', { mk })).json(); if (r.ve) luu('ve_dev', r.ve); } catch { } }
export const raDev = () => luu('ve_dev', null);
const so = (n) => (n || 0).toLocaleString('vi-VN');
export async function veSo(o, ten) {
  if (!lay('ve_dev')) { o.textContent = 'Muốn xem số người chơi: thoát chế độ dev rồi nhập lại mật khẩu một lần.'; return; }
  try {
    const r = await fetch('/api/so', { headers: { Authorization: 'Bearer ' + lay('ve_dev') } }), k = await r.json(); if (r.status === 401) { raDev(); o.textContent = k.loi; return; }
    const dong = (a, b, t = 'td') => { const h = document.createElement('tr'); for (const x of [a, ...b]) { const c = document.createElement(t); c.textContent = typeof x === 'number' ? so(x) : x; h.append(c); } return h; }, bang = (...h) => { const t = document.createElement('table'); t.append(...h); return t; };
    o.replaceChildren(bang(dong('', ['Hôm nay', 'Tất cả'], 'th'), dong('Số người vào', [k.nay.nguoi, k.nguoi]), dong('Lượt mở game', [k.nay.vao, k.vao]), dong('Lượt chơi', [k.nay.choi, k.choi])), bang(dong('Màn', ['Chơi', 'Thắng', 'Thua'], 'th'), ...k.man.filter((m) => ten(m.man)).map((m) => dong(ten(m.man), [m.choi, m.thang, m.thua]))));
    if (!k.man.some((m) => ten(m.man))) o.lastChild.replaceWith('Chưa có ai chơi.');
  } catch { o.textContent = 'Chưa lấy được số liệu. Kiểm tra mạng rồi mở lại trang này.'; }
}
