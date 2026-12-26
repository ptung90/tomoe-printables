// Sinh lại tau-ngam-doc-chu/words.js từ kho chữ D và X trong index.html (mọi chữ đúng + mọi chữ gây nhiễu).
// Chạy sau khi đổi kho chữ:  node scripts/tau-ngam/words.mjs   rồi đẩy lên, GitHub Action "Ghi âm" tự thu phần còn thiếu.
import fs from 'node:fs';
const dir=new URL('../../tau-ngam-doc-chu/',import.meta.url),s=fs.readFileSync(new URL('index.html',dir),'utf8');
const a=s.indexOf('const PK='),b=s.indexOf('const bank='),x=s.indexOf('const X={'),y=s.indexOf('\n',x);
if([a,b,x,y].some(i=>i<0))throw new Error('Không tìm thấy PK / bank / X trong index.html');
const {D,X}=new Function(s.slice(a,b)+s.slice(x,y)+';return{D,X}')();
const bare=w=>w.replace(/[^\p{L}]/gu,''),all=new Set;
for(const k of[1,2,3,4])for(const it of D.tron[k]){
  const t=it.split(':')[0],w=t.split(' ');all.add(t.toLowerCase());
  w.forEach((q,j)=>(X[bare(q).toLowerCase()]||[]).forEach(r=>all.add(w.with(j,q.toLowerCase().replace(bare(q).toLowerCase(),r)).join(' ').toLowerCase())));
}
const list=[...all].sort((p,q)=>{const m=[...p],n=[...q];for(let i=0;i<Math.min(m.length,n.length);i++){const d=m[i].codePointAt(0)-n[i].codePointAt(0);if(d)return d}return m.length-n.length});
const out='// Mọi chữ trò chơi cần đọc to: chữ đúng và cả chữ gây nhiễu (bắn sai cũng đọc). Chỉ dùng để thu âm.\n// Sinh bởi scripts/tau-ngam/words.mjs — không sửa tay. GitHub Action "Ghi âm" tự thu chữ mới.\nwindow.WORDS = [\n'+list.map(w=>'  '+JSON.stringify([w])).join(',\n')+'\n];\n';
fs.writeFileSync(new URL('words.js',dir),out);console.log(list.length,'chữ');
