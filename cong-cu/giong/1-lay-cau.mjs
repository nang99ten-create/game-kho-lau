// Gom mọi câu thoại của các màn ra /tmp/gg/cau.json. Chạy: node cong-cu/giong/1-lay-cau.mjs
import { writeFileSync, mkdirSync } from 'fs'; import { MAN } from '../../public/js/cac-man.js';
const ra = [], co = new Set(), them = (so, n, o) => { if (!n[0]) return; const k = so + '|' + n[0] + '|' + n[1]; if (!co.has(k)) { co.add(k); ra.push({ so, ai: n[0], chu: n[1], o }); } };
for (const { D } of MAN) {
  for (const [k, v] of Object.entries(D.viec)) for (const [, e] of v.moc) if (e.noi) them(D.so, e.noi, k);
  for (const b of D.buoc) { if (b.chua) for (const c of typeof b.chua === 'function' ? [b.chua({ co: {} }), b.chua({ co: { x_goi: 1 } })] : [b.chua]) them(D.so, c, 'chua'); if (b.dung) them(D.so, [D.chinh, b.goi], 'goi'); }
  for (const n of Object.values(D.nham || {})) them(D.so, n, 'nham'); for (const n of D.ranh) them(D.so, n, 'ranh'); for (const n of D.cauThem || []) them(D.so, n, 'tro');
}
mkdirSync('/tmp/gg/wav', { recursive: true }); writeFileSync('/tmp/gg/cau.json', JSON.stringify(ra)); for (const c of ra) console.log(`${c.so} ${c.ai}/${c.o}: ${c.chu}`); console.log(ra.length);
