// Đếm lượt chơi và số người vào game. Chỉ lưu một mã ngẫu nhiên cho mỗi trình duyệt, không lưu tên, IP hay gì khác.
import { DurableObject } from 'cloudflare:workers';
const MA = '5cf5c8a9cb4e0479a81e0ef6013ee951ae2a0dbee205ff0796bb9184e4d4fa77'; // SHA-256 của mật khẩu dev, giống trong app.js
const bam = async (t) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('khoau|' + t)))].map((b) => b.toString(16).padStart(2, '0')).join('');
const ngay = (t = Date.now()) => new Date(t + 7 * 3600e3).toISOString().slice(0, 10); // ngày theo giờ Việt Nam
const LOAI = ['vao', 'choi', 'thang', 'thua'];

export class Dem extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env); this.q = (s, ...a) => ctx.storage.sql.exec(s, ...a).toArray();
    this.q('CREATE TABLE IF NOT EXISTS nguoi (id TEXT PRIMARY KEY, dau TEXT, cuoi INTEGER)');
    this.q('CREATE TABLE IF NOT EXISTS dem (ngay TEXT, loai TEXT, man INTEGER, n INTEGER, PRIMARY KEY (ngay, loai, man))');
    this.q('CREATE TABLE IF NOT EXISTS gap (ngay TEXT, id TEXT, PRIMARY KEY (ngay, id))');
    this.q('CREATE TABLE IF NOT EXISTS ve (ma TEXT PRIMARY KEY, het INTEGER)'); this.sai = [];
  }
  ghi(id, loai, man) {
    const t = Date.now(), h = ngay(t), cu = this.q('SELECT cuoi FROM nguoi WHERE id = ?', id)[0]; if (cu && t - cu.cuoi < 700) return; // bấm dồn dập thì chỉ tính một
    this.q('INSERT INTO nguoi VALUES (?, ?, ?) ON CONFLICT (id) DO UPDATE SET cuoi = excluded.cuoi', id, h, t); this.q('INSERT OR IGNORE INTO gap VALUES (?, ?)', h, id);
    this.q('INSERT INTO dem VALUES (?, ?, ?, 1) ON CONFLICT (ngay, loai, man) DO UPDATE SET n = n + 1', h, loai, man);
  }
  async dangNhap(mk) {
    const t = Date.now(); this.sai = this.sai.filter((x) => t - x < 600e3); if (this.sai.length >= 20) return { loi: 'Sai quá nhiều lần, đợi 10 phút.' };
    if (await bam(mk) !== MA) { this.sai.push(t); return { loi: 'Sai mật khẩu.' }; } const ma = crypto.randomUUID(); this.q('DELETE FROM ve WHERE het < ?', t); this.q('INSERT INTO ve VALUES (?, ?)', ma, t + 90 * 864e5); return { ve: ma };
  }
  xem(ve) {
    if (!this.q('SELECT 1 FROM ve WHERE ma = ? AND het > ?', ve, Date.now()).length) return null; const h = ngay(), so = (s, ...a) => this.q(s, ...a)[0].n || 0;
    return { nguoi: so('SELECT COUNT(*) n FROM nguoi'), vao: so("SELECT SUM(n) n FROM dem WHERE loai = 'vao'"), choi: so("SELECT SUM(n) n FROM dem WHERE loai = 'choi'"),
      nay: { nguoi: so('SELECT COUNT(*) n FROM gap WHERE ngay = ?', h), moi: so('SELECT COUNT(*) n FROM nguoi WHERE dau = ?', h), vao: so("SELECT SUM(n) n FROM dem WHERE loai = 'vao' AND ngay = ?", h), choi: so("SELECT SUM(n) n FROM dem WHERE loai = 'choi' AND ngay = ?", h) },
      man: this.q("SELECT man, SUM(CASE WHEN loai = 'choi' THEN n ELSE 0 END) choi, SUM(CASE WHEN loai = 'thang' THEN n ELSE 0 END) thang, SUM(CASE WHEN loai = 'thua' THEN n ELSE 0 END) thua FROM dem WHERE man > 0 GROUP BY man ORDER BY man") };
  }
}

const tra = (o, ma = 200) => Response.json(o, { status: ma, headers: { 'Cache-Control': 'no-store' } });
export default {
  async fetch(r, env) {
    const u = new URL(r.url); if (!u.pathname.startsWith('/api/')) return env.TINH.fetch(r);
    const kho = env.DEM.get(env.DEM.idFromName('chung'));
    if (u.pathname === '/api/so' && r.method === 'GET') { const k = await kho.xem((r.headers.get('Authorization') || '').slice(7)); return k ? tra(k) : tra({ loi: 'Cần nhập lại mật khẩu dev.' }, 401); }
    if (r.method !== 'POST' || r.headers.get('Origin') !== u.origin) return tra({ loi: 'Không nhận.' }, 403);
    const chu = await r.text(); let b; try { b = chu.length < 400 ? JSON.parse(chu) : null; } catch { b = null; } if (!b || typeof b !== 'object') return tra({ loi: 'Sai mẫu.' }, 400);
    if (u.pathname === '/api/dem') { const man = Number.isInteger(b.man) && b.man > 0 && b.man <= 99 ? b.man : 0; if (!/^[a-z0-9-]{16,40}$/.test(b.id) || !LOAI.includes(b.loai) || (b.loai !== 'vao') !== man > 0) return tra({ loi: 'Sai mẫu.' }, 400); await kho.ghi(b.id, b.loai, man); return tra({ ok: 1 }); }
    if (u.pathname === '/api/dev') { const k = await kho.dangNhap(String(b.mk || '').slice(0, 100)); return tra(k, k.ve ? 200 : 401); }
    return tra({ loi: 'Không có.' }, 404);
  },
};
