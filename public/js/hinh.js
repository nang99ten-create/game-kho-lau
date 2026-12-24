// Nạp hình đã cắt trong public/hinh (tạo bằng cong-cu/cat-anh.py)
const mot = (t) => new Promise((k, h) => { const i = new Image(); i.onload = () => k(i); i.onerror = () => h(Error(t)); i.src = `hinh/${t}.webp`; });
export async function napHinh(bao = () => { }) {
  const ds = ['bep', 'quan', ...[['kho', 12], ['bac', 12], ['meo', 6], ['do', 9], ['phu', 4]].flatMap(([t, n]) => Array.from({ length: n }, (_, i) => t + i))]; let n = 0;
  const im = Object.fromEntries(await Promise.all(ds.map(async (t) => { const i = await mot(t).catch(() => mot(t)); bao(++n / ds.length); return [t, i]; }))), day = (t, n) => Array.from({ length: n }, (_, i) => im[t + i]);
  const DO = {}; ['da', 'rau', 'dao', 'cai', 'ca', 'radio', 'quat', 'ot', 'nap'].forEach((k, i) => { DO[k] = im['do' + i]; }); ['caixuong', 'bien', 'chan', 'danoi'].forEach((k, i) => { DO[k] = im['phu' + i]; });
  return { bep: im.bep, quan: im.quan, kho: day('kho', 12), bac: day('bac', 12), meo: day('meo', 6), do: DO };
}
