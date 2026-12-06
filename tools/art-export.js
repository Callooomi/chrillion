// node art-export.js <page.html> <outdir> : PNG stills (2x, trimmed) + animated GIFs for every character x pose
const puppeteer=require('puppeteer-core'), fs=require('fs'), {execFileSync}=require('child_process');
const [page, out] = [process.argv[2], process.argv[3]];
const CHARS = {
  host:{b:7,h:7,s:-1,f:0,l:0},          // plain black host penguin
  pip:{b:0,h:0,s:0,f:0,l:0},            // Pip: santa hat, green scarf
  'blue-bobble':{b:1,h:1,s:1,f:0,l:0},
  'pink-elf':{b:3,h:2,s:2,f:1,l:0},
};
const STILL = {idle:.3,wave:.25,celebrate:.5,sad:.3,thinking:.3,'quiz-card':.3,speaking:.1,listening:.3,'headphones-dance':.25,clapperboard:.8,popcorn:.8,singing:.12,shocked:.1,laughing:.1,trophy:.25,presenting:.25,stopwatch:.3,drumroll:.1,clapping:.25,sleepy:.3};
const ANIM = {idle:[30,6],sleepy:[30,8],drumroll:[16,4],shocked:[16,5],sad:[30,6]}; // [frames, delay cs]
(async()=>{
 const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--allow-file-access-from-files']});
 const p=await b.newPage(); await p.goto('file://'+page);
 const poses = await p.evaluate(()=>POSE_NAMES);
 const tmp='/tmp/art/frames'; 
 for (const [cn,look] of Object.entries(CHARS)) {
  fs.mkdirSync(`${out}/png/${cn}`,{recursive:true}); fs.mkdirSync(`${out}/gif/${cn}`,{recursive:true});
  for (const pose of poses) {
   await p.setViewport({width:480,height:360,deviceScaleFactor:2});
   await p.evaluate((l,n,t)=>{document.getElementById('x').innerHTML=poseSVG(l,n,t)},look,pose,STILL[pose]??.3);
   const still=`${out}/png/${cn}/${cn}-${pose}.png`;
   await (await p.$('#x svg')).screenshot({path:still,omitBackground:true});
   execFileSync('convert',[still,'-trim','-bordercolor','none','-border','12','+repage',still]);
   const [n,delay]=ANIM[pose]||[24,5];
   fs.rmSync(tmp,{recursive:true,force:true}); fs.mkdirSync(tmp,{recursive:true});
   await p.setViewport({width:480,height:360,deviceScaleFactor:1});
   for (let i=0;i<n;i++){
    await p.evaluate((l,n,t)=>{document.getElementById('x').innerHTML=poseSVG(l,n,t)},look,pose,i/n);
    await (await p.$('#x svg')).screenshot({path:`${tmp}/f${String(i).padStart(3,'0')}.png`,omitBackground:true});
   }
   const frames=fs.readdirSync(tmp).sort().map(f=>`${tmp}/${f}`);
   execFileSync('convert',['-dispose','Background','-delay',String(delay),'-loop','0',...frames,'-channel','A','-threshold','45%','+channel','-layers','Optimize',`${out}/gif/${cn}/${cn}-${pose}.gif`]);
   process.stdout.write('.');
  }
  console.log(cn);
 }
 await b.close();
})();
