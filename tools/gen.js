// Regenerates prompts.js: applies tools/edits.js to the current lists, then re-tiers each list as a pyramid.
// Usage: node tools/gen.js   (run from the chrillion folder)
const fs=require('fs'), path=require('path');
const ROOT=path.join(__dirname,'..');
global.window={}; require(path.join(ROOT,'prompts.js'));
const old=window.CHRILLION_PROMPTS, EDITS=require(process.argv[2]?path.resolve(process.argv[2]):'./edits.js');
const norm=s=>{let w=String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/\([^)]*\)/g,' ').replace(/&/g,' and ').replace(/\bx-?mas\b/g,' christmas ').replace(/['’`.!?]/g,'').replace(/[^a-z0-9]+/g,' ').trim().split(' ').filter(Boolean);while(w.length>1&&['the','a','an','some','my'].includes(w[0]))w.shift();w=w.map(x=>x.length<=3?x:x.replace(/ies$/,'y').replace(/(ch|sh|ss|x)es$/,'$1').replace(/([^s])s$/,'$1'));return w.join('')};
const core=s=>norm(String(s).replace(/\b(christmas|xmas|special)\b/gi,' '));
const FIX={"Christmas (Baby Please Come Home)|Baby Please Come Home":"Baby Please Come Home|Christmas Baby Please Come Home"};
const out=[]; const SPREAD=process.argv.includes('--spread');
for(const P of old){
  const E=EDITS[P.q]; if(!E){console.log('no edits for',P.q);}
  let entries=[1,2,3,4,5,6].flatMap(t=>P['p'+t]||[]).map(e=>FIX[e]||e).map(e=>e.split('|'));
  if(P.q.startsWith('Name something you hang')) entries.push(['Pickle','Christmas pickle','Gherkin']);
  const rm=new Set((E?.remove||[]).flatMap(r=>r.split('|')).map(norm));
  entries=entries.filter(al=>!rm.has(norm(al[0])));
  const find=k=>entries.find(al=>al.some(a=>norm(a)===k)); const fresh=[];
  for(const raw of (E?.add||[])){ if(!raw || /=>\s*$/.test(raw)) continue;
    const [txt,target]=raw.split('=>'); const al=txt.split('|');
    if(target){ const t=find(norm(target)); if(t){t.push(...al);continue;} else console.log('  alias target missing',P.q.slice(0,20),target); }
    const ex=find(norm(al[0])); if(ex){ ex.push(...al); continue; }
    const c=core(al[0]); if(c && c!==norm(al[0])){ const t=entries.find(e=>e.some(a=>core(a)===c)); if(t){t.push(...al);continue;} }
    fresh.push(al);
  }
  // spread new answers through the popularity order (adds are listed roughly most-common first)
  if (SPREAD && fresh.length){ const merged=[], n=entries.length, m=fresh.length; let j=0;
    entries.forEach((e,i)=>{ while(j<m && j/m <= i/n) merged.push(fresh[j++]); merged.push(e); }); while(j<m) merged.push(fresh[j++]); entries=merged; }
  else entries.push(...fresh);
  const chrAl=(E?.chrillion||P.p6[0]).split('|'); const chrK=new Set(chrAl.map(norm));
  const seen=new Set(chrK); const list=[];
  for(const al of entries){const keep=al.filter(a=>{const k=norm(a);if(!k||seen.has(k))return false;seen.add(k);return true}); if(keep.length && !chrK.has(norm(al[0]))) list.push(keep.join('|'));}
  const N=list.length, sz=[.40,.26,.17,.10].map(f=>Math.round(f*N)); let i=0; const Q={q:P.q};
  sz.forEach((n,t)=>{Q['p'+(t+1)]=list.slice(i,i+n);i+=n}); Q.p5=list.slice(i); Q.p6=[chrAl.join('|')];
  out.push(Q); console.log(P.q.padEnd(58),[1,2,3,4,5,6].map(t=>Q['p'+t].length).join('/'),'=',N+1);
}
const fmt=a=>'[\n      '+a.map(x=>JSON.stringify(x)).reduce((acc,x)=>{const last=acc[acc.length-1];if(last&&(last+', '+x).length<110)acc[acc.length-1]=last+', '+x;else acc.push(x);return acc},[]).join(',\n      ')+'\n    ]';
const head=fs.readFileSync(path.join(ROOT,'prompts.js'),'utf8').split('window.CHRILLION_PROMPTS = [')[0];
fs.writeFileSync(path.join(ROOT,'prompts.js'), head+'window.CHRILLION_PROMPTS = [\n'+out.map(P=>`  {\n    q: ${JSON.stringify(P.q)},\n`+[1,2,3,4,5,6].map(t=>`    p${t}: ${fmt(P['p'+t])}`).join(',\n')+'\n  }').join(',\n')+'\n];\n');
