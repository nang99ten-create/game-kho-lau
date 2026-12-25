// Soát xem màn nào dùng hình mà quên ghi trong 'hinh', hoặc ghi mà file chưa có. Chạy: node cong-cu/soat-hinh.mjs
import { readFileSync, existsSync, readdirSync } from 'fs'; const P = new URL('../public/', import.meta.url).pathname;
for (const f of readdirSync(P + 'js').filter((f) => /^man\d/.test(f))) {
  const src = readFileSync(P + 'js/' + f, 'utf8'), M = await import(P + 'js/' + f), vt = [...src.matchAll(/export const (m\d+) = /g)];
  vt.forEach((v, i) => {
    const t = src.slice(v.index, vt[i + 1]?.index ?? src.length), D = M[v[1]].D, co = new Set(D.hinh), dung = new Set(), viec = new Set(D.buoc.map((b) => b.viec)); let m;
    for (const re of [/\bs: '([^']+)'/g, /\bs: s\.co\.\w+ \? '([^']+)'/g, /\bA\.(\w+)/g, /A\['([^']+)'\]/g, /\bhu: \['([^']+)'/g, /hu\([\d.]+, '([^']+)'/g, /canh: \['([^']+)'/g, /nen: '([^']+)'/g, /dan\(g, api, s, A, '\w+', '([^']+)'/g]) while (m = re.exec(t)) dung.add(m[1]);
    dung.add('nen'); const thieu = [...dung].filter((k) => !co.has(k)), thua = D.hinh.filter((k) => !dung.has(k) && !t.includes(`'${k}'`)), file = D.hinh.filter((k) => !existsSync(`${P}hinh/${k.includes('/') ? k : k[0] === 'V' ? 'chung/' + k : `m${D.so}/${k}`}.webp`));
    for (const b of D.buoc) if (!D.viec[b.viec]) console.log('  không có việc', b.viec); for (const b of D.buoc) if (b.den && !/^[vm]:/.test(b.den) && !D.noi[b.den]) console.log('  không có chỗ', b.den);
    for (const [k, w] of Object.entries(D.viec)) { let c = -1; for (const [q] of w.moc) { if (q < c) console.log('  mốc giờ lộn', k, q); c = q; } if (w.dai < c) console.log('  dài hơn', k, c, w.dai); for (const [, e] of w.moc) for (const id in typeof e.v === 'object' ? e.v : {}) if (!D.vai[id]) console.log('  không có vai', id); }
    console.log(D.so, 'quên ghi:', thieu.join(' ') || '-', '| chưa có file:', file.join(' ') || '-');
  });
}
