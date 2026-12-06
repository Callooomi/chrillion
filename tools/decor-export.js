// node decor-export.js <outdir> : slide backgrounds + transparent decorations matching the game
const puppeteer=require('puppeteer-core'), {execFileSync}=require('child_process');
const out=process.argv[2];
const BG='radial-gradient(120% 90% at 50% 0%,#a3162f 0%,#7d0f23 45%,#4a0614 100%)';
const NIGHT='linear-gradient(#060b24,#13234f 60%,#1d3566)';
let seed=7; const R=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const snow=(W,H,n,op=.8)=>{seed=7;let s='';for(let i=0;i<n;i++)s+=`<circle cx="${(R()*W)|0}" cy="${(R()*H)|0}" r="${(1.5+R()*4).toFixed(1)}" fill="rgba(255,248,241,${op})"/>`;return `<svg width="${W}" height="${H}" style="position:absolute;inset:0">${s}</svg>`};
const garland=(W,on=0)=>{const step=110,n=Math.ceil(W/step)+1,cols=['#ff3046','#f6c445','#43c06b','#5aa0ff','#fff8f1'];let wire='M0 9',b='';for(let i=0;i<n;i++){const x0=i*step,xm=x0+step/2,x1=x0+step;wire+=` Q${xm} 50 ${x1} 9`;const lit=(i+on)%3!==0;b+=`<g transform="translate(${xm} 30)"><rect x="-4.5" y="0" width="9" height="9" rx="1.5" fill="#2b2b2b"/>${lit?`<ellipse cx="0" cy="21" rx="16" ry="20" fill="${cols[i%5]}" opacity=".35"/>`:''}<ellipse cx="0" cy="21" rx="9" ry="13.5" fill="${cols[i%5]}" opacity="${lit?1:.45}"/><ellipse cx="-3" cy="15" rx="2.5" ry="4" fill="#fff" opacity=".6"/></g><circle cx="${x0}" cy="9" r="7.5" fill="#1d6b49"/>`}return `<svg width="${W}" height="80" viewBox="0 0 ${W} 80" style="position:absolute;left:0;top:0"><path d="${wire}" stroke="#134a33" stroke-width="4.5" fill="none"/>${b}</svg>`};
const HOLLY='<path d="M10 70 Q30 30 60 50 Q40 60 50 78Z M60 50 Q90 20 112 56 Q92 52 88 74Z" fill="#1d6b49"/><path d="M30 58 Q46 44 58 52 M70 50 Q90 40 104 56" stroke="#134a33" stroke-width="2" fill="none"/><circle cx="58" cy="46" r="8" fill="#e1213b"/><circle cx="70" cy="44" r="7" fill="#c4142f"/><circle cx="63" cy="35" r="6" fill="#e1213b"/>';
const holly=(w,side,css='')=>`<svg viewBox="0 0 120 80" width="${w}" style="position:absolute;bottom:-8px;${side}:-8px;${side==='right'?'transform:scaleX(-1);':''}${css}">${HOLLY}</svg>`;
const aurora=W=>`<svg width="${W}" height="520" viewBox="0 0 100 50" preserveAspectRatio="none" style="position:absolute;left:0;top:0;mix-blend-mode:screen;opacity:.85"><defs><linearGradient id="a1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#43f0a0" stop-opacity="0"/><stop offset=".6" stop-color="#43f0a0" stop-opacity=".55"/><stop offset="1" stop-color="#43f0a0" stop-opacity="0"/></linearGradient><linearGradient id="a2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a070ff" stop-opacity="0"/><stop offset=".6" stop-color="#a070ff" stop-opacity=".45"/><stop offset="1" stop-color="#a070ff" stop-opacity="0"/></linearGradient></defs><path d="M0 18 Q20 6 40 16 T80 12 T100 18 V40 Q80 30 60 36 T20 32 T0 38Z" fill="url(#a1)"/><path d="M0 10 Q25 22 50 10 T100 8 V26 Q75 36 50 24 T0 28Z" fill="url(#a2)"/></svg>`;
const stars=(W,H,n)=>{seed=3;let s='';for(let i=0;i<n;i++)s+=`<circle cx="${(R()*W)|0}" cy="${(R()*H*.7)|0}" r="${(1+R()*2).toFixed(1)}" fill="#fff" opacity="${(.4+R()*.6).toFixed(2)}"/>`;return `<svg width="${W}" height="${H}" style="position:absolute;inset:0">${s}</svg>`};
const hills=W=>`<svg width="${W}" height="260" viewBox="0 0 1920 260" preserveAspectRatio="none" style="position:absolute;left:0;bottom:0"><path d="M0 120 Q300 30 640 110 T1300 90 T1920 100 V260 H0Z" fill="#dfe8f5"/><path d="M0 170 Q420 110 860 160 T1920 150 V260 H0Z" fill="#fff8f1"/></svg>`;
const panel=(css)=>`<div style="position:absolute;${css};background:#fff8f1;border-radius:48px;box-shadow:0 18px 0 #0002"></div>`;
const ITEMS = {
  // full 16:9 slides (1920x1080)
  'slide-background': {w:1920,h:1080,bg:BG,html:snow(1920,1080,160)+garland(1920)+holly(220,'left')+holly(220,'right')},
  'slide-background-plain': {w:1920,h:1080,bg:BG,html:snow(1920,1080,160)},
  'slide-background-with-card': {w:1920,h:1080,bg:BG,html:snow(1920,1080,160)+garland(1920)+panel('left:200px;top:170px;width:1520px;height:760px')+holly(220,'left')+holly(220,'right')},
  'slide-background-snowy-hills': {w:1920,h:1080,bg:BG,html:snow(1920,1080,160)+garland(1920)+hills(1920)+holly(220,'left')+holly(220,'right')},
  'slide-background-night-finale': {w:1920,h:1080,bg:NIGHT,html:stars(1920,1080,220)+aurora(1920)+snow(1920,1080,90,.55)+hills(1920)+garland(1920)},
  // transparent overlays
  'fairy-lights': {w:1920,h:80,html:garland(1920),clear:1},
  'holly-left': {w:600,h:400,html:`<svg viewBox="0 0 120 80" width="600">${HOLLY}</svg>`,clear:1},
  'holly-right': {w:600,h:400,html:`<svg viewBox="0 0 120 80" width="600" style="transform:scaleX(-1)">${HOLLY}</svg>`,clear:1},
  'snow-overlay': {w:1920,h:1080,html:snow(1920,1080,160),clear:1},
  'snowy-hills': {w:1920,h:260,html:hills(1920),clear:1},
};
(async()=>{
 const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox']});
 const p=await b.newPage();
 const shot=async(name,it)=>{await p.setViewport({width:it.w,height:it.h,deviceScaleFactor:1});
  await p.setContent(`<html><body style="margin:0;background:${it.clear?'transparent':it.bg}"><div id="r" style="position:relative;width:${it.w}px;height:${it.h}px;overflow:hidden;background:${it.clear?'transparent':it.bg}">${it.html}</div></body></html>`);
  await (await p.$('#r')).screenshot({path:`${out}/${name}.png`,omitBackground:!!it.clear});};
 for (const [n,it] of Object.entries(ITEMS)) await shot(n,it);
 // twinkling fairy-lights GIF
 const frames=[]; for(let i=0;i<3;i++){const f=`/tmp/art/fl${i}.png`;await shot('__',{w:1920,h:80,html:garland(1920,i),clear:1});execFileSync('mv',[`${out}/__.png`,f]);frames.push(f);}
 execFileSync('convert',['-dispose','Background','-delay','50','-loop','0',...frames,'-channel','A','-threshold','45%','+channel',`${out}/fairy-lights-twinkle.gif`]);
 await b.close();
})();
