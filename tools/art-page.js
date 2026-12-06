// Builds a standalone page with the penguin helpers from index.html + poses.js
const fs=require('fs'), path=require('path');
const root=path.join(__dirname,'..'), html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const sym=html.match(/<symbol id="hat"[\s\S]*?<\/symbol>/)[0];
const helpers=html.slice(html.indexOf('const LOOK = {'), html.indexOf('function pipSVG('));
const out=process.argv[2]||'/tmp/art/page.html';
fs.writeFileSync(out,`<!DOCTYPE html><html><head><meta charset="utf-8"><style>html,body{margin:0;background:transparent}</style></head><body>
<svg width="0" height="0" style="position:absolute"><defs>${sym}</defs></svg><div id="x"></div>
<script>${helpers}<\/script><script>${fs.readFileSync(path.join(__dirname,'poses.js'),'utf8')}<\/script></body></html>`);
console.log('wrote',out);
