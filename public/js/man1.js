// Màn 1: Nồi phở thiếu xương. Chỉ có luật, lời thoại và mốc thời gian, không vẽ gì ở đây.
import { ghiCau } from './noi.js';
export const TEN = 'Nồi phở thiếu xương';
// chỗ để từng món và nơi thả được
export const MON = { // x, y là tâm; k là cỡ
  radio: { ten: 'Radio', x: 155, y: 373, k: .68 }, ot: { ten: 'Ớt bột', x: 300, y: 398, k: .5 }, rau: { ten: 'Rổ rau', x: 490, y: 372, k: .74 },
  quat: { ten: 'Quạt nan', x: 938, y: 660, k: .82 }, nap: { ten: 'Nắp nồi', x: 940, y: 915, k: .76 },
  cai: { ten: 'Củ cải', x: 150, y: 1040, k: .8 }, dao: { ten: 'Dao', x: 330, y: 1092, k: .56 }, ca: { ten: 'Cá khô', x: 934, y: 1095, k: .76 },
  da: { ten: 'Xô đá', x: 151, y: 1798, k: .82 },
};
export const VUNG = { noi: [310, 1165, 706, 538], bep: [300, 1704, 724, 150], bac: [330, 500, 510, 600], meo: [30, 1300, 270, 300] };
const KHO = 'kho', BAC = 'bac';
// b, k, m: dáng của bác, Khô Lâu, mèo. noi: lời thoại. nong, tim: cộng trừ. fx: hiệu ứng. am: nhạc trong cảnh
export const VIEC = {
  mo: { dai: 5.5, moc: [[0, { b: 3, k: 0, noi: [BAC, 'Nồi này còn thiếu một thứ. Trắng trắng, giòn giòn!'] }], [2.9, { k: 10, sfx: 's_xuong', noi: [KHO, 'Trắng trắng, giòn giòn... Ủa, tả TUI hả?!'] }]] },
  da: { dung: 1, dai: 3.3, moc: [[0, { sfx: 's_da' }], [.2, { sfx: 's_nuoc', fx: 'da', nong: -45, k: 2 }], [.45, { sfx: 's_bang', noi: [KHO, 'Đã quá! Từ nước lèo thành trà đá!'] }], [.7, { sfx: 's_dung' }]] },
  rau: { dung: 1, dai: 3, moc: [[0, { sfx: 's_rau', dat: 'rau', k: 3 }], [.4, { sfx: 's_dung', noi: [KHO, 'Tui là rau. Tui là rau.'] }]] },
  got: { dung: 1, dai: 3.2, moc: [[0, { sfx: 's_got' }], [.3, { sfx: 's_got' }], [.6, { sfx: 's_got' }], [.9, { dat: 'got', sfx: 's_dung' }], [1.1, { noi: [KHO, 'Giống tui ghê. Đẹp trai quá trời!'] }]] },
  cai: { dung: 1, dai: 4.1, moc: [[0, { dat: 'co_cai', b: 7, sfx: 's_dung', noi: [BAC, 'Trời ơi, đúng thứ tui cần!'] }], [2.2, { noi: [KHO, 'Hả? Dễ vậy luôn?'] }]] },
  ca: { dung: 1, dai: 3.2, moc: [[0, { dat: 'meo_no', m: 2, sfx: 's_nuot' }], [.4, { sfx: 's_dung', noi: [KHO, 'Ăn cá đi, xương tui dở lắm!'] }]] },
  quat: { dai: 3.6, moc: [[0, { sfx: 's_xoay', fx: 'lua' }], [.3, { sfx: 's_lua', nong: 30, k: 1 }], [.6, { sfx: 's_sai', tim: -1, rung: 1, noi: [KHO, 'Trời ơi, quạt là lửa lớn thêm chớ!'] }]] },
  ot: { dai: 5, moc: [[0, { sfx: 's_rau', k: 4 }], [.3, { sfx: 's_hat_xi' }], [.9, { sfx: 's_nuoc', fx: 'phun', b: 5, rung: 1, tim: -1 }], [1.2, { sfx: 's_sai', noi: [KHO, 'Hắt... xì! Cay tới tủy!'] }], [3.1, { noi: [BAC, 'Ủa, mưa ở đâu vậy ta?'] }]] },
  nap: { dai: 3.9, moc: [[0, { sfx: 's_muoi', fx: 'nap', k: 5 }], [.5, { nong: 30, noi: [KHO, 'Tui trốn chớ có xin làm bánh bao đâu!'] }], [2.8, { sfx: 's_nap', tim: -1, rung: 1 }], [3, { sfx: 's_sai' }]] },
  hat: { dai: 5, moc: [[0, { sfx: 's_cong_tac' }], [.2, { am: 'radio_karaoke', fx: 'nhac', b: 6, noi: [BAC, 'Bài tủ của tui! Hai, ba, dzô!'] }], [2.5, { k: 6, sfx: 's_muoi', tim: -1, nong: 8, rung: 1, noi: [KHO, 'Ca dở mà còn gõ đầu tui!'] }], [2.9, { sfx: 's_sai' }]] },
  soi_an: { dai: 4.5, moc: [[0, { b: 1, k: 3, sfx: 's_tim', noi: [BAC, 'Để coi nồi nước tới đâu rồi...'] }], [2.1, { noi: [BAC, 'Ủa, rau bữa nay biết chớp mắt?'] }], [4.1, { sfx: 's_dung' }]] },
  soi_lo: { dai: 5, moc: [[0, { b: 1, k: 0, sfx: 's_tim', noi: [BAC, 'Để coi nồi nước tới đâu rồi...'] }], [2.4, { k: 10, sfx: 's_xuong', tim: -1, rung: 1, noi: [KHO, 'Dạ... con là cục đường phèn!'] }], [2.7, { sfx: 's_sai' }]] },
  thang: { dai: 14.3, ket: 1, moc: [[0, { sfx: 's_cong_tac' }], [.2, { am: 'radio_ru', fx: 'nhac', b: 9, noi: [BAC, 'Bài này... hay... khò khò.'] }], [2, { b: 10, sfx: 's_ngay' }], [2.6, { k: 7, fx: 'leo', noi: [KHO, 'Nhẹ thôi. Rón rén, rón rén.'] }], [4.7, { canh: 'quan', k: 8, sfx: 's_ron' }], [6.7, { sfx: 's_xoay', fx: 'bien' }], [7.2, { am: '', k: 10, sfx: 's_bat_ngo', rung: .6, noi: [KHO, 'Phở... CHAY?!'] }], [8.7, { b: 11, fx: 'to', am: 'nhac_chu', noi: [BAC, 'Ngâm nồi cả buổi rồi, ăn tô phở chay hẵng về con!'] }], [11.6, { m: 3, k: 11, fx: 'tha', sfx: 's_meo' }], [11.9, { sfx: 's_xuong', noi: [KHO, 'Khoan! Chân của tui!'] }]] },
  thua: { dai: 7.6, ket: 1, moc: [[0, { b: 4, k: 0, sfx: 's_nuoc', noi: [BAC, 'Có cái gì cưng cứng dưới này!'] }], [2.1, { b: 8, k: 11, sfx: 's_cop', rung: 1 }], [2.6, { noi: [BAC, 'Củ cải gì cứng như xương vậy?!'] }], [5, { sfx: 's_xuong', noi: [KHO, 'Thì... XƯƠNG mà bác!'] }]] },
};
// thả nhầm chỗ mà không mất tim: chỉ nói một câu
const CAU = {
  'da>bac': [BAC, 'Mát tay quá. Mà bỏ vô đâu ta?'], 'rau>bac': [BAC, 'Rau để lát ăn, con ơi!'], 'dao>bac': [BAC, 'Dao này gọt củ cải bén lắm.'], 'cai>bac': [BAC, 'Củ này chưa gọt vỏ mà con?'], 'cai>noi': [KHO, 'Chật lắm, đừng nhét thêm củ cải!'], 'dao>noi': [KHO, 'Ê ê! Dao để gọt củ cải, đâu phải gọt tui!'],
  'ca>bac': [BAC, 'Cá này của con Mướp.'], 'ca>noi': [KHO, 'Đừng! Con mèo nhào vô bây giờ!'], 'radio>noi': [KHO, 'Đừng thả radio vô nước, giật chết!'], 'quat>bac': [BAC, 'Mát quá con ơi!'], 'ot>bac': [BAC, 'Phở của tui không cần cay.'], 'nap>bac': [BAC, 'Nắp này của nồi mà?'],
  'rau>meo': [KHO, 'Mèo đâu có ăn rau!'], 'radio>meo': [KHO, 'Mèo nghe cải lương hả trời?'], 'da>meo': [KHO, 'Tội nó, lạnh!'],
};
export function moi() { return { so: 1, t: 0, noiXong: 0, nong: 40, nongVe: 40, tim: 3, dem: 0, co: {}, con: Object.fromEntries(Object.keys(MON).map((k) => [k, true])), viec: null, noi: null, fx: {}, canh: 'bep', ket: null, xong: false, cho: 0, soi: false, dang: {}, ra: [], sai: 0, rung: 0 }; }
export function batDau(s, k) { s.viec = { k, t0: s.t, i: 0 }; if (s.t < s.noiXong) { s.noiXong = 0; s.ra.push({ im: 1 }); } s.dang = {}; if (VIEC[k].ket) { s.ket = k; s.noi = null; } }
const cau = (s, n) => ghiCau(s, 1, n, 1.3 + n[1].length * .05);
export const dich = (x, y) => Object.keys(VUNG).find((k) => { const [a, b, c, d] = VUNG[k]; return x > a && x < a + c && y > b && y < b + d; });
// thả món k tại (x, y). Trả về true nếu món đó được dùng
export function tha(s, k, x, y) {
  if (s.viec || s.ket || !s.con[k]) return false; const c = MON.cai, d = MON.dao, v = dich(x, y), dung = (viec, mat = true) => { if (mat) s.con[k] = false; if (!VIEC[viec].dung) s.sai++; s.dem++; s.cho = 0; batDau(s, viec); return true; };
  if (!s.co.got && ((k === 'dao' && s.con.cai && Math.hypot(x - c.x, y - c.y) < 150) || (k === 'cai' && s.con.dao && Math.hypot(x - d.x, y - d.y) < 130))) { s.con.dao = false; dung('got', false); return true; }
  if (v === 'noi' && ['da', 'rau', 'ot', 'nap'].includes(k)) return dung(k);
  if (k === 'quat' && (v === 'bep' || v === 'noi')) return dung('quat');
  if (k === 'cai' && v === 'bac' && s.co.got) return dung('cai');
  if (k === 'ca' && v === 'meo') return dung('ca');
  if (k === 'radio' && v === 'bac') { if (s.co.rau && s.co.co_cai && s.co.meo_no) { s.con.radio = false; batDau(s, 'thang'); return true; } return dung('hat', false); }
  const n = CAU[k + '>' + v]; if (n) { s.cho = 0; cau(s, n); } return false;
}
// món nên làm tiếp và câu nhắc
export function goiY(s) {
  if (s.nong > 72 && s.con.da) return ['da', 'Nóng quá! Có gì lạnh lạnh bỏ vô nồi không?'];
  if (!s.co.rau) return ['rau', 'Kiếm gì che cái đầu tui với!'];
  if (!s.co.got) return ['dao', 'Bác thích đồ trắng trắng. Gọt củ cải thử coi!'];
  if (!s.co.co_cai) return ['cai', 'Đưa củ cải cho bác đi!'];
  if (!s.co.meo_no) return ['ca', 'Con mèo cào nồi hoài. Cho nó ăn gì đi!'];
  return ['radio', 'Giờ mở nhạc cho bác ngủ là đẹp!'];
}
export function nhac(s) { if (s.viec || s.ket) return; const [k, c] = goiY(s); s.nhac = { k, t0: s.t }; cau(s, [KHO, c]); }
export function boQua(s) { if (s.viec?.k === 'mo') { s.viec = null; s.noi = null; s.dang = {}; s.noiXong = 0; s.ra.push({ im: 1 }); } }
export function buoc(s, dt) {
  s.t += dt; s.rung = Math.max(0, s.rung - dt * 2.2); const v = s.viec;
  if (v) {
    const D = VIEC[v.k]; let q = s.t - v.t0;
    while (v.i < D.moc.length && D.moc[v.i][0] <= q) {
      const e = D.moc[v.i][1]; if (e.noi && s.t < s.noiXong) { q = D.moc[v.i][0]; v.t0 = s.t - q; break; } v.i++; for (const a of 'bkm') if (a in e) s.dang[a] = e[a];
      if (e.dat) s.co[e.dat] = true; if (e.fx) s.fx[e.fx] = s.t; if (e.nong) s.nong = Math.min(100, Math.max(5, s.nong + e.nong)); if (e.tim) s.tim += e.tim; if (e.rung) s.rung = e.rung; if (e.canh) { s.canh = e.canh; s.tCanh = s.t; }
      if (e.noi) cau(s, e.noi); if (e.sfx) s.ra.push({ sfx: e.sfx }); if ('am' in e) s.ra.push({ am: e.am });
    }
    if (q >= D.dai && s.t >= s.noiXong) {
      if (D.ket) { s.xong = true; return; } s.viec = null; s.dang = {};
      if (s.tim <= 0 || s.nong >= 100) batDau(s, 'thua'); else if (s.dem >= 3 && !s.soi && v.k !== 'mo') { s.soi = true; batDau(s, s.co.rau ? 'soi_an' : 'soi_lo'); }
    }
  } else if (!s.ket) {
    s.nong = Math.min(100, s.nong + dt); s.cho += dt; if (s.nong >= 100) { s.lyDo = 'nong'; batDau(s, 'thua'); }
    else if (s.cho > 11) { s.cho = 0; cau(s, s.nong > 75 ? [KHO, 'Nóng! Xương tui sắp mềm rồi!'] : s.co.co_cai ? [BAC, 'Củ này mà hầm là ngọt nước lắm!'] : [BAC, 'Trắng trắng... giòn giòn... để đâu ta?']); }
  }
  if (s.noi && s.t - s.noi.t0 > s.noi.dai) s.noi = null; s.nongVe += (s.nong - s.nongVe) * Math.min(1, dt * 4);
}
