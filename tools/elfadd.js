// Appends new answers to elf-prompts.js categories, skipping ones already there (by normalised text).
// Usage: node tools/elfadd.js <adds.js>   (adds = { "category q": "comma,separated,answers" })
const fs=require('fs'),path=require('path'); const F=path.join(__dirname,'..','elf-prompts.js');
const ADD=require(path.resolve(process.argv[2])); let src=fs.readFileSync(F,'utf8');
const norm=s=>{let w=String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/\([^)]*\)/g,' ').replace(/&/g,' and ').replace(/\bx-?mas\b/g,' christmas ').replace(/['’`.!?]/g,'').replace(/[^a-z0-9]+/g,' ').trim().split(' ').filter(Boolean);while(w.length>1&&['the','a','an','some','my'].includes(w[0]))w.shift();w=w.map(x=>x.length<=3?x:x.replace(/ies$/,'y').replace(/(ch|sh|ss|x)es$/,'$1').replace(/([^s])s$/,'$1'));return w.join('')};
global.window={}; const C=new Function(src.replace(/^\s*(const|let|var)\s+ELF_CATS/m,'var ELF_CATS')+';return ELF_CATS')();
for(const [q,list] of Object.entries(ADD)){ const cat=C.find(c=>c.q===q); if(!cat){console.log('missing',q);continue;}
  const seen=new Set(cat.a.split(',').flatMap(x=>x.split('|')).map(norm)); const fresh=[];
  for(const it of list.split(',')){ if(/=>/.test(it))continue; const al=it.split('|').map(s=>s.trim()).filter(Boolean).filter(a=>!seen.has(norm(a))); if(!al.length)continue; al.forEach(a=>seen.add(norm(a))); fresh.push(al.join('|')); }
  if(!fresh.length)continue; const i=src.indexOf(cat.a); if(i<0){console.log('cannot locate list for',q);continue;}
  src=src.slice(0,i)+cat.a.replace(/,?\s*$/,'')+','+fresh.join(',')+src.slice(i+cat.a.length); cat.a+=','+fresh.join(',');
  console.log(q.padEnd(40),'+'+fresh.length,'=',cat.a.split(',').length);
}
fs.writeFileSync(F,src);
