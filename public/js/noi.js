// Giọng nói của nhân vật: thu sẵn, mỗi màn một file am/noi/m<số>.mp3, bảng NOI ghi câu nào nằm ở giây nào. Làm lại bằng cong-cu/thu-giong.
import { NOI } from './noi-bang.js';
export const layCau = (so, ai, chu) => NOI[so]?.[ai + '|' + chu] || null;
// câu này nói bao lâu (0 là không có giọng). Luật chơi dùng số này để câu sau chờ câu trước nói xong.
export const daiCau = (so, ai, chu) => layCau(so, ai, chu)?.[1] || 0;
export function ghiCau(s, so, n, dai) { const g = daiCau(so, ...n); s.noi = { ai: n[0], chu: n[1], cho: n[2], t0: s.t, dai: Math.max(dai, g + .3) }; s.noiXong = s.t + g + (g ? .12 : 0); s.ra.push({ noi: n }); }
