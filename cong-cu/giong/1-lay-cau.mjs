import {readFileSync,writeFileSync} from 'fs';
const g='/home/claude/game-kho-lau/public/js/';
const {m2,m3,m4}=await import(g+'man2-4.js'),{m5,m6,m7}=await import(g+'man5-7.js'),{m8,m9,m10}=await import(g+'man8-10.js');
const ra=[],co=new Set(); const them=(so,n,o='')=>{const k=so+'|'+n[0]+'|'+n[1]; if(co.has(k))return; co.add(k); ra.push({so,ai:n[0],chu:n[1],o});};
const s1=readFileSync(g+'man1.js','utf8'); for(const m of s1.matchAll(/\[(KHO|BAC), '([^']+)'\]/g)) them(1,[m[1].toLowerCase(),m[2]]); for(const m of s1.slice(s1.indexOf('function goiY')).matchAll(/return \['\w+', '([^']+)'\]/g)) them(1,['kho',m[1]],'goi');
for(const m of [m2,m3,m4,m5,m6,m7,m8,m9,m10]){const D=m.D,so=D.so; for(const [k,v] of Object.entries(D.viec)) for(const [,e] of v.moc) if(e.noi) them(so,e.noi,k); for(const b of D.buoc){ if(b.chua) them(so,b.chua,'chua'); if(b.dung&&b.goi) them(so,[D.chinh,b.goi],'goi');} for(const n of Object.values(D.nham||{})) them(so,n,'nham'); for(const n of D.ranh) them(so,n,'ranh');}
writeFileSync('/tmp/cau.json',JSON.stringify(ra)); let l=0; const T=[,,m2,m3,m4,m5,m6,m7,m8,m9,m10]; for(const c of ra){ if(c.so!==l){l=c.so;console.log('== '+l+' '+(l>1?T[l].D.ten+' chinh '+T[l].D.chinh:''));} console.log(c.ai+'/'+c.o+': '+c.chu);} console.log(ra.length, ra.reduce((a,c)=>a+c.chu.split(' ').length,0));
