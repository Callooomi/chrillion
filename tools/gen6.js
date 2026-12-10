// Round 6 generator (10 Dec). Rebuilds prompts.js from the round 4 lists (clean popularity order)
// + edits5 adds + edits6 {common, mid, rare}, gives every answer a position score 0..1, then
// re-tiers by score: <.25 = 1 pt, <.5 = 2, <.7 = 3, <.85 = 4, rest = 5, p6 = the one Chrillion.
// Usage: node tools/gen6.js <round4 prompts.js> tools/edits5.js tools/edits6.js
const fs=require('fs'), path=require('path'); const ROOT=path.join(__dirname,'..');
global.window={}; require(path.resolve(process.argv[2])); const base=window.CHRILLION_PROMPTS;
const E5=require(path.resolve(process.argv[3])), E6=require(path.resolve(process.argv[4]));
const norm=s=>{let w=String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/\([^)]*\)/g,' ').replace(/&/g,' and ').replace(/\bx-?mas\b/g,' christmas ').replace(/['’`.!?]/g,'').replace(/[^a-z0-9]+/g,' ').trim().split(' ').filter(Boolean);while(w.length>1&&['the','a','an','some','my'].includes(w[0]))w.shift();w=w.map(x=>x.length<=3?x:x.replace(/ies$/,'y').replace(/(ch|sh|ss|x)es$/,'$1').replace(/([^s])s$/,'$1'));return w.join('')};
const core=s=>norm(String(s).replace(/\b(christmas|xmas|special)\b/gi,' '));
const FIX={"Christmas (Baby Please Come Home)|Baby Please Come Home":"Baby Please Come Home|Christmas Baby Please Come Home"};
const CUT=[.25,.50,.70,.85]; const out=[]; // CUT = score cut-offs for p1..p4, rest p5
for(const P of base){
  const raw=[1,2,3,4,5].flatMap(t=>P['p'+t]||[]).map(e=>FIX[e]||e);
  let entries=raw.map((e,i)=>({al:e.split('|'),s:i/raw.length}));
  if(P.q.startsWith('Name something you hang')&&!entries.some(e=>e.al.some(a=>norm(a)==='pickle'))) entries.push({al:['Pickle','Christmas pickle','Gherkin'],s:.6});
  const find=k=>entries.find(e=>e.al.some(a=>norm(a)===k));
  const addOne=(txt,s,pull)=>{ if(!txt||/=>\s*$/.test(txt))return; const [t,target]=txt.split('=>'); const al=t.split('|').map(x=>x.trim()).filter(Boolean);
    let ex=target?find(norm(target)):null; if(!ex) ex=find(norm(al[0]));
    if(!ex){const c=core(al[0]); if(c&&c!==norm(al[0])) ex=entries.find(e=>e.al.some(a=>core(a)===c));}
    if(ex){ex.al.push(...al); if(pull) ex.s=Math.min(ex.s,s); return;}
    entries.push({al,s}); };
  const a5=(E5[P.q]?.add)||[]; a5.forEach((x,i)=>addOne(x,.30+.70*i/Math.max(1,a5.length),false));
  const e6=E6[P.q]; if(!e6) console.log('no edits6 for',P.q);
  const band=(arr,lo,hi,pull)=>(arr||[]).forEach((x,i)=>addOne(x,lo+(hi-lo)*i/Math.max(1,arr.length),pull));
  band(e6?.common,0,.22,true); band(e6?.mid,.30,.70,false); band(e6?.rare,.80,1.0,false);
  entries.sort((a,b)=>a.s-b.s);
  const chrAl=P.p6[0].split('|'); const chrK=new Set(chrAl.map(norm)); const seen=new Set(chrK); const list=[]; list.S=[];
  for(const e of entries){ if(chrK.has(norm(e.al[0])))continue; const keep=e.al.filter(a=>{const k=norm(a);if(!k||seen.has(k))return false;seen.add(k);return true}); if(keep.length){ list.push(keep.join('|')); list.S.push(e.s);} }
  const N=list.length; const Q={q:P.q}; for(let t=1;t<=5;t++)Q['p'+t]=[];
  list.forEach((x,i)=>{const s=list.S[i]; let t=CUT.findIndex(c=>s<c); Q['p'+(t<0?5:t+1)].push(x)}); Q.p6=[chrAl.join('|')];
  out.push(Q); console.log(P.q.padEnd(58),[1,2,3,4,5,6].map(t=>Q['p'+t].length).join('/'),'=',N+1);
}
const fmt=a=>'[\n      '+a.map(x=>JSON.stringify(x)).reduce((acc,x)=>{const last=acc[acc.length-1];if(last&&(last+', '+x).length<110)acc[acc.length-1]=last+', '+x;else acc.push(x);return acc},[]).join(',\n      ')+'\n    ]';
const head=fs.readFileSync(path.join(ROOT,'prompts.js'),'utf8').split('window.CHRILLION_PROMPTS = [')[0];
fs.writeFileSync(path.join(ROOT,'prompts.js'), head+'window.CHRILLION_PROMPTS = [\n'+out.map(P=>`  {\n    q: ${JSON.stringify(P.q)},\n`+[1,2,3,4,5,6].map(t=>`    p${t}: ${fmt(P['p'+t])}`).join(',\n')+'\n  }').join(',\n')+'\n];\n');
