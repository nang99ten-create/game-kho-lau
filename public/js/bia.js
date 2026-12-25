// Bìa động ở trang chủ: mưa ngoài cửa sổ, thỉnh thoảng sấm chớp. Lúc chớp sáng, nhìn kỹ Bin.
const mot = (t) => new Promise((k, h) => { const i = new Image(); i.onload = () => k(i); i.onerror = h; i.src = `hinh/${t}.webp`; });
let bia, chop; export const napBia = async (bao) => { bao(.2); [bia, chop] = await Promise.all([mot('bia'), mot('bia_chop')]); bao(1); };
const O = [[738, 344, 106, 432], [884, 344, 108, 432]]; // hai ô kính
export function veBia(g, t, em) {
  const k = em ? 1 : 1.02 + .012 * Math.sin(t * .35); g.save(); g.translate(540, 1000); g.scale(k, k); g.translate(-540, -1000); g.drawImage(bia, 0, 0, 1080, 1920);
  g.save(); g.beginPath(); for (const r of O) g.rect(...r); g.clip(); g.strokeStyle = 'rgba(170,205,245,.42)'; g.lineWidth = 3; g.beginPath(); for (let i = 0; i < 26; i++) { const y = 300 + ((t * (850 + i * 137 % 400) + i * 211) % 560), x = 720 + (i * 97 % 290) - (y - 300) * .04, d = 34 + i * 53 % 40; g.moveTo(x, y); g.lineTo(x - d * .04, y + d); } g.stroke(); g.restore();
  const q = t % 9 - 5.2; let c = 0; if (!em) for (const [d, m] of [[0, .85], [.16, 1]]) if (q > d) c = q - d < .05 ? m : Math.max(c * 0, m * Math.max(0, 1 - (q - d - .05) / .5) ** 2); if (c > .01) { g.globalAlpha = c; g.drawImage(chop, 0, 0, 1080, 1920); g.globalAlpha = 1; }
  g.restore(); return q > 0 && q < .02 + 1 / 30;
}
