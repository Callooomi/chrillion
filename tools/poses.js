/* Chrillion penguin poses for the PowerPoint art pack.
   Needs LOOK, cleanLook, hatSVG, faceSVG and the #hat symbol from index.html.
   poseSVG(look, pose, t): t runs 0..1 and loops seamlessly. look.s = -1 means no scarf. */
(function(){
const TAU = Math.PI*2, S = t => Math.sin(TAU*t), C = t => Math.cos(TAU*t), fr = x => x - Math.floor(x);
const BEAK = '#f59a2a', INK = '#23283a', RED = '#c4142f', GOLD = '#f6c445', SNOW = '#fff8f1', PINE = '#1d6b49';
const FONT = `font-family="Inter, 'DejaVu Sans', sans-serif" font-weight="900"`;
const rnd = i => { const x = Math.sin(i*127.1+311.7)*43758.5453; return x - Math.floor(x); };

function note(x,y,c,s=1,op=1){return `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}" opacity="${op}"><ellipse rx="10" ry="7.5" transform="rotate(-20)"/><rect x="6.5" y="-36" width="4" height="36"/><path d="M10.5 -36 Q28 -27 23 -11 Q21 -22 10.5 -24Z"/></g>`}
function spark(x,y,r,c=GOLD,op=1){const q=r*.2;return `<path opacity="${op}" transform="translate(${x} ${y})" d="M0 ${-r} Q${q} ${-q} ${r} 0 Q${q} ${q} 0 ${r} Q${-q} ${q} ${-r} 0 Q${-q} ${-q} 0 ${-r}Z" fill="${c}"/>`}
const tip = (side, a, len=86) => [ (side<0?126:254) + side*len*Math.sin(a*Math.PI/180), 140 + len*Math.cos(a*Math.PI/180) ];
function wing(side, a, col){
  const tr = side<0 ? `translate(126 140) rotate(${a})` : `translate(254 140) scale(-1 1) rotate(${a})`;
  return `<path transform="${tr}" d="M-2 -12 C-28 0 -32 52 -10 94 C8 76 18 40 14 -4 Z" fill="${col}"/>`;
}
function eyes(o){
  const e = o.eyes||'open', dx=o.dx||0, dy=o.dy||0;
  const arcs = (l,r) => `<g fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round">${l?'<path d="M162 108 Q172 94 182 108"/>':''}${r?'<path d="M198 108 Q208 94 218 108"/>':''}</g>`;
  const dot = (cx, ry=8) => `<ellipse cx="${cx+dx}" cy="${104+dy}" rx="8" ry="${ry}" fill="${INK}"/>${ry>3?`<circle cx="${cx+dx+3}" cy="${101+dy}" r="3" fill="#fff"/>`:''}`;
  const blink = Math.max(1, 8*(1-(o.blink||0)));
  switch(e){
    case 'happy': return arcs(1,1);
    case 'wink': return dot(172)+arcs(0,1);
    case 'sleep': return `<g fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"><path d="M162 104 Q172 112 182 104"/><path d="M198 104 Q208 112 218 104"/></g>`;
    case 'wide': return `<circle cx="172" cy="102" r="14" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="208" cy="102" r="14" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="${172+dx}" cy="${102+dy}" r="6" fill="${INK}"/><circle cx="${208+dx}" cy="${102+dy}" r="6" fill="${INK}"/><g stroke="${INK}" stroke-width="4" stroke-linecap="round" fill="none"><path d="M158 80 Q170 72 182 78"/><path d="M198 78 Q210 72 222 80"/></g>`;
    case 'sad': return dot(172)+dot(208)+`<g stroke="${INK}" stroke-width="4" stroke-linecap="round"><path d="M158 92 L180 84"/><path d="M222 92 L200 84"/></g>`;
    default: return dot(172,blink)+dot(208,blink);
  }
}
function beak(open=0){
  if (open<=0.05) return `<path d="M180 116 L200 116 L190 130Z" fill="${BEAK}"/>`;
  const g = open*13;
  return `<path d="M182 118 L198 118 L190 ${128+g}Z" fill="#7a1d2b"/><path d="M179 113 L201 113 L190 125Z" fill="${BEAK}"/><path d="M183 ${122+g} L197 ${122+g} L190 ${131+g}Z" fill="${BEAK}"/>`;
}
const PROPS = {
  card:(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-34" y="-74" width="68" height="88" rx="9" fill="#fff" stroke="${RED}" stroke-width="5"/><rect x="-26" y="-66" width="52" height="72" rx="5" fill="none" stroke="${GOLD}" stroke-width="2" stroke-dasharray="5 4"/><text x="0" y="-12" text-anchor="middle" font-size="50" fill="${RED}" ${FONT}>?</text></g>`,
  clapper:(x,y,open)=>`<g transform="translate(${x} ${y})"><rect x="-44" y="-56" width="88" height="62" rx="5" fill="#1b1b22"/><g stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".85"><path d="M-36 -40 H36M-36 -24 H36M-36 -8 H36M0 -40 V-24"/></g><text x="-30" y="-44" font-size="10" fill="#fff" ${FONT}>SCENE</text><text x="8" y="-44" font-size="10" fill="#fff" ${FONT}>TAKE 1</text><text x="-30" y="-12" font-size="10" fill="${GOLD}" ${FONT}>CHRILLION</text>
     <g transform="translate(-44 -56) rotate(${-open})"><rect x="0" y="-14" width="88" height="14" rx="3" fill="#1b1b22"/><g fill="#fff"><path d="M8 -14 L20 -14 L12 0 L0 0Z"/><path d="M32 -14 L44 -14 L36 0 L24 0Z"/><path d="M56 -14 L68 -14 L60 0 L48 0Z"/><path d="M80 -14 L88 -14 L84 0 L72 0Z"/></g></g><circle cx="-44" cy="-56" r="3" fill="#999"/></g>`,
  mic:(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-6" y="-8" width="12" height="44" rx="5" fill="#2a2a33"/><rect x="-8" y="-12" width="16" height="8" rx="2" fill="${RED}"/><circle cx="0" cy="-24" r="15" fill="#c9ccd6"/><g stroke="#8d92a0" stroke-width="2"><path d="M-12 -28 H12M-14 -22 H14M-10 -34 H10M-6 -16 H6"/></g></g>`,
  trophy:(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-30 -70 H30 Q30 -30 0 -22 Q-30 -30 -30 -70Z" fill="${GOLD}" stroke="#b8861a" stroke-width="3"/><path d="M-30 -62 Q-50 -62 -46 -46 Q-42 -36 -24 -36M30 -62 Q50 -62 46 -46 Q42 -36 24 -36" fill="none" stroke="#b8861a" stroke-width="5"/><rect x="-6" y="-24" width="12" height="16" fill="#b8861a"/><rect x="-20" y="-10" width="40" height="12" rx="3" fill="#7a4e2d"/><path d="M-14 -62 Q-10 -40 -2 -32" stroke="#fff" stroke-width="4" opacity=".5" fill="none"/><text x="0" y="-44" text-anchor="middle" font-size="20" fill="${RED}" ${FONT}>1</text></g>`,
  watch:(x,y,h)=>`<g transform="translate(${x} ${y})"><rect x="-6" y="-46" width="12" height="10" rx="2" fill="#8d92a0"/><rect x="-10" y="-52" width="20" height="8" rx="3" fill="${RED}"/><circle r="32" fill="${RED}"/><circle r="25" fill="#fff"/><g stroke="${INK}" stroke-width="2">${[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>{const a=i*30*Math.PI/180;return `<line x1="${Math.sin(a)*19}" y1="${-Math.cos(a)*19}" x2="${Math.sin(a)*23}" y2="${-Math.cos(a)*23}"/>`}).join('')}</g><line x1="0" y1="0" x2="${Math.sin(h)*18}" y2="${-Math.cos(h)*18}" stroke="${RED}" stroke-width="3.5" stroke-linecap="round"/><circle r="3.5" fill="${INK}"/></g>`,
  bucket:(x,y)=>`<g transform="translate(${x} ${y})"><g fill="${SNOW}" stroke="#e8d9a8" stroke-width="2">${[-30,-16,-2,12,26,-22,-8,6,20].map((dx,i)=>`<circle cx="${dx}" cy="${i<5?-4:-14}" r="10"/>`).join('')}</g><path d="M-38 0 H38 L28 64 H-28Z" fill="#fff"/><g fill="${RED}"><path d="M-30 0 H-18 L-16 64 H-26Z"/><path d="M-6 0 H6 L5 64 H-5Z"/><path d="M18 0 H30 L26 64 H16Z"/></g><rect x="-40" y="-2" width="80" height="8" rx="3" fill="${RED}"/></g>`,
  drum:(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-60 0 V44 Q0 64 60 44 V0" fill="${RED}"/><g stroke="${GOLD}" stroke-width="3" fill="none"><path d="M-60 6 L-36 48 L-12 8 L12 50 L36 8 L60 46"/></g><path d="M-60 44 Q0 64 60 44" stroke="${GOLD}" stroke-width="6" fill="none"/><ellipse cx="0" cy="0" rx="60" ry="16" fill="#f4ead8" stroke="${GOLD}" stroke-width="5"/></g>`,
  stick:(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-3" y="-44" width="6" height="52" rx="3" fill="#a0673a"/><circle cy="-46" r="6" fill="#f4ead8"/></g>`,
  headphones:()=>`<path d="M126 116 Q122 30 190 28 Q258 30 254 116" fill="none" stroke="#2a2a33" stroke-width="11" stroke-linecap="round"/><rect x="108" y="92" width="28" height="44" rx="12" fill="${RED}"/><rect x="244" y="92" width="28" height="44" rx="12" fill="${RED}"/><rect x="104" y="100" width="10" height="28" rx="5" fill="#2a2a33"/><rect x="266" y="100" width="10" height="28" rx="5" fill="#2a2a33"/>`,
};
function speech(x,y,inner,w=150,h=84){return `<g transform="translate(${x} ${y})"><path d="M0 ${h/2} Q0 0 ${w/2} 0 Q${w} 0 ${w} ${h/2} Q${w} ${h} ${w/2} ${h} L${w*.3} ${h} L${-w*.12} ${h+34} L${w*.16} ${h-4} Q0 ${h} 0 ${h/2}Z" fill="#fff" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>${inner}</g>`}
function thought(x,y,inner,s=1){return `<g transform="translate(${x} ${y}) scale(${s})"><g fill="#fff" stroke="${INK}" stroke-width="4"><circle cx="-62" cy="96" r="7"/><circle cx="-40" cy="74" r="11"/><path d="M10 64 Q-24 66 -20 40 Q-38 18 -14 2 Q-10 -24 20 -20 Q36 -42 62 -24 Q92 -34 98 -6 Q124 6 110 32 Q120 60 88 64 Q70 82 46 66 Q30 78 10 64Z"/></g>${inner}</g>`}
function confetti(t, n=26){let o='';const cols=[RED,GOLD,PINE,'#2f5d9e','#e0679a',SNOW];for(let i=0;i<n;i++){const x=-30+rnd(i)*460, y=fr(rnd(i+50)+t)*400-80, r=(rnd(i+9)*360+t*360*(rnd(i+3)>.5?1:-1)*2)|0, sx=Math.abs(C(t*2+rnd(i)));o+=`<rect x="-5" y="-3" width="10" height="6" fill="${cols[i%cols.length]}" transform="translate(${(x+12*S(t+rnd(i))).toFixed(1)} ${y.toFixed(1)}) rotate(${r}) scale(${sx.toFixed(2)} 1)"/>`}return o}
function floatNotes(t, xs, cols, rise=140, y0=120){return xs.map((x,i)=>{const p=fr(t+i/xs.length);return note(x+14*S(p+i*.3), y0-p*rise, cols[i%cols.length], .9, Math.min(1,p*5,(1-p)*3))}).join('')}

/* each pose: (t) => {dy,dx,rot,sy,wl,wr,face:{eyes,dx,dy,blink},open,back,under,held,front} */
const POSES = {
  idle: t => ({dy:2*S(t), wl:14+3*S(t), wr:14+3*S(t), face:{blink: t>.84&&t<.96 ? Math.sin((t-.84)/.12*Math.PI) : 0}}),
  wave: t => ({rot:3*S(t), wl:14, wr:140+24*S(2*t), face:{eyes:'happy'}, open:.4, front: spark(330,30,10,GOLD,.5+.5*S(2*t))}),
  celebrate: t => {const j=Math.sin(Math.PI*t);return {dy:-44*j, sy:1-.06*(1-j)*(1-j), wl:150+14*S(2*t), wr:150-14*S(2*t), face:{eyes:'happy'}, open:.8, front: confetti(t) + spark(60,40,14,GOLD,.5+.5*S(t)) + spark(330,20,12,GOLD,.5-.5*S(t))}},
  sad: t => {const p=fr(t*1.5);return {dy:3, rot:-4, wl:4, wr:4, face:{eyes:'sad', dy:3}, back:`<g transform="translate(190 -20)"><g fill="#8d92a0"><circle cx="-34" cy="0" r="24"/><circle cx="0" cy="-14" r="32"/><circle cx="36" cy="0" r="24"/><rect x="-58" y="0" width="118" height="22" rx="11"/></g>${[-36,-12,12,36].map((x,i)=>{const q=fr(t*2+i*.27);return `<path transform="translate(${x} ${30+q*70})" d="M0 -8 Q6 2 0 6 Q-6 2 0 -8Z" fill="#5fa0e8" opacity="${1-q}"/>`}).join('')}</g>`, held: p<.8 ? `<path transform="translate(166 ${114+p*70})" d="M0 -9 Q8 3 0 8 Q-8 3 0 -9Z" fill="#5fa0e8" opacity="${1-p/.8}"/>` : ''}},
  thinking: t => ({rot:2*S(t), wl:-72+4*S(3*t), wr:12, face:{dx:3, dy:-4}, front: thought(300,-50,`<text x="44" y="38" text-anchor="middle" font-size="${54+6*S(t)}" fill="${RED}" ${FONT}>?</text>`)}),
  'quiz-card': t => {const [x,y]=tip(1,128);return {rot:2*S(t), wl:20+10*S(t), wr:128, face:{dx:3,dy:-3}, open:.3, held: PROPS.card(x+6,y+12,10*S(t))}},
  speaking: t => {const o=Math.max(0,S(3*t))*.9;return {rot:2*S(t), wl:30+26*Math.max(0,S(t)), wr:14, open:o, front: speech(262,-60,[0,1,2].map(i=>`<circle cx="${45+i*30}" cy="${42-8*Math.max(0,S(t-i/6))}" r="9" fill="${INK}"/>`).join(''))}},
  listening: t => ({rot:-5, wl:166+4*S(2*t), wr:14, face:{dx:-4}, front: [0,1,2].map(i=>{const p=fr(t+i/3);return `<path d="M${84-p*40} ${70-p*24} Q${66-p*52} ${100} ${84-p*40} ${130+p*24}" fill="none" stroke="${RED}" stroke-width="6" stroke-linecap="round" opacity="${(1-p)*Math.min(1,p*4)}"/>`}).join('') + floatNotes(t,[-10,30],[PINE,'#2f5d9e'],100,90)}),
  'headphones-dance': t => ({rot:8*S(t), dy:-8*Math.abs(S(2*t)), wl:34+30*S(t), wr:34-30*S(t), face:{eyes:'happy'}, open:.25, hat2: PROPS.headphones(), front: floatNotes(t,[40,320,10,350],[RED,PINE,GOLD,'#2f5d9e'])}),
  clapperboard: t => {const [x,y]=tip(1,112); const open = t<.7 ? 34*Math.sin(t/.7*Math.PI/2) : t<.76 ? 34*(1-(t-.7)/.06) : 0; const snap = t>=.76&&t<.9; return {dy:snap?2:0, wl:14, wr:112, face:{eyes: snap?'wide':'open', dx:4}, open: snap?.7:0, held: PROPS.clapper(x+18,y+34,open), front: snap ? `<text x="340" y="0" text-anchor="middle" font-size="34" fill="${RED}" ${FONT} transform="rotate(-8 340 0)">ACTION!</text>` + spark(276,30,9,GOLD) + spark(398,22,7,GOLD) : ''}},
  popcorn: t => {const e = t<.5 ? Math.sin(t/.5*Math.PI) : 0; const chew = t>.4 ? Math.max(0,S(4*t)) * .5 : 0; return {rot:1.5*S(t), wl:-52, wr:18-96*e, open: e>.85 ? .7 : chew, face:{eyes: t>.5?'happy':'open', dy:2}, under: PROPS.bucket(194,186), held: e>.1 ? `<circle cx="${tip(1,18-96*e)[0]}" cy="${tip(1,18-96*e)[1]-4}" r="9" fill="${SNOW}" stroke="#e8d9a8" stroke-width="2"/>` : '', front: [0,1,2,3].map(i=>{const p=fr(t*2+i/4), sx=(rnd(i)-.5)*120;return `<circle cx="${194+sx*p}" cy="${180-150*p+170*p*p}" r="8" fill="${SNOW}" stroke="#e8d9a8" stroke-width="2" opacity="${p<.85?1:(1-p)/.15}"/>`}).join('')}},
  singing: t => {const [x,y]=tip(1,-80);return {rot:4*S(t), wl:70+30*S(t), wr:-80, face:{eyes:'happy'}, open:.55+.4*S(2*t), held: PROPS.mic(x+18,y-6,-24), front: floatNotes(t,[300,340,270],[RED,PINE,GOLD],150,90)}},
  shocked: t => ({dx:3*S(4*t), wl:122+5*S(4*t), wr:122-5*S(4*t), face:{eyes:'wide'}, open:1, front:`<g opacity="${.6+.4*S(2*t)}"><text x="300" y="20" font-size="80" fill="${RED}" ${FONT} transform="rotate(12 300 20)">!</text><text x="62" y="20" font-size="64" fill="${GOLD}" ${FONT} transform="rotate(-12 62 20)">!</text></g>`}),
  laughing: t => ({dy:-5*Math.abs(S(3*t)), rot:3*S(t), wl:-30, wr:60+30*S(3*t), face:{eyes:'happy'}, open:.5+.5*Math.abs(S(3*t)), front:[0,1].map(i=>{const p=fr(t+i/2);return `<text x="${i?310:30}" y="${40-p*70}" font-size="${30+p*10}" fill="${i?RED:PINE}" opacity="${Math.min(1,p*4,(1-p)*3)}" ${FONT} transform="rotate(${i?10:-10} 0 0)">HA!</text>`}).join('')}),
  trophy: t => {const [x,y]=tip(1,150);return {dy:-6*Math.abs(S(t)), wl:140+14*S(2*t), wr:150, face:{eyes:'happy'}, open:.7, held: PROPS.trophy(x+4,y+6,6*S(t)), front: spark(x-30,y-90,12,GOLD,.5+.5*S(t)) + spark(x+44,y-70,9,GOLD,.5-.5*S(t)) + spark(x+20,y-112,7,'#fff',.5+.5*S(2*t))}},
  presenting: t => {const [x,y]=tip(1,96+4*S(t),92);return {dy:2*S(t), wl:-32, wr:96+4*S(t), face:{eyes:'wink'}, open:.35, front: spark(x+34,y-4,12,GOLD,.4+.6*Math.abs(S(t)))}},
  stopwatch: t => {const [x,y]=tip(1,112);return {dx:1.5*S(8*t), wl:14, wr:112, face:{dx:5,dy:-2}, held: PROPS.watch(x+16,y-14,t*TAU) + `<path transform="translate(240 70)" d="M0 -10 Q8 2 0 8 Q-8 2 0 -10Z" fill="#5fa0e8" opacity="${.5+.5*S(t)}"/>`}},
  drumroll: t => {const a = -34+12*S(4*t), b = -34-12*S(4*t), [lx,ly]=tip(-1,a), [rx,ry]=tip(1,b);return {dx:1.5*S(4*t), wl:a, wr:b, face:{dy:4}, under: PROPS.drum(190,214), held: PROPS.stick(lx,ly,30+20*S(4*t))+PROPS.stick(rx,ry,-30+20*S(4*t)), front:`<text x="306" y="170" font-size="28" fill="${RED}" ${FONT} opacity="${.5+.5*Math.abs(S(4*t))}">drrrr</text>`}},
  clapping: t => {const a = -48 + 40*(.5+.5*C(2*t)); const hit = a < -42; return {dy:-3*Math.abs(S(2*t)), wl:a, wr:a, face:{eyes:'happy'}, open:.5, front: hit ? `<g stroke="${GOLD}" stroke-width="5" stroke-linecap="round"><path d="M190 168 V150M168 176 L156 164M212 176 L224 164"/></g>` : ''}},
  sleepy: t => ({sy:1+.02*S(t), wl:8, wr:8, face:{eyes:'sleep'}, front: [0,1,2].map(i=>{const p=fr(t+i/3);return `<text x="${250+p*60+10*S(p)}" y="${60-p*110}" font-size="${20+p*26}" fill="#2f5d9e" opacity="${Math.min(1,p*4,(1-p)*3)}" ${FONT}>z</text>`}).join('')}),
};
window.POSE_NAMES = Object.keys(POSES);
window.poseSVG = function(look, pose, t=0){
  const scarfOn = !(look && look.s < 0), L = cleanLook(look), body = LOOK.b[L.b], scarf = LOOK.s[L.s];
  const belly = L.b===7 ? '#f2ece6' : SNOW;
  const P = POSES[pose](t), f = P.face||{};
  const jump = Math.max(0, -(P.dy||0));
  const g = `translate(${P.dx||0} ${P.dy||0}) rotate(${P.rot||0} 190 262) translate(190 262) scale(1 ${P.sy||1}) translate(-190 -262)`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-40 -80 480 360" width="480" height="360">
<ellipse cx="190" cy="268" rx="${80-jump*.6}" ry="${10-jump*.08}" fill="#0002"/>${P.back||''}
<g transform="${g}">
<ellipse cx="164" cy="262" rx="24" ry="10" fill="${BEAK}"/><ellipse cx="216" cy="262" rx="24" ry="10" fill="${BEAK}"/>
<path d="M190 46 C242 46 262 102 262 168 C262 232 234 262 190 262 C146 262 118 232 118 168 C118 102 138 46 190 46Z" fill="${body}"/>
<ellipse cx="190" cy="172" rx="54" ry="86" fill="${belly}"/>
${eyes(f)}<ellipse cx="158" cy="126" rx="9" ry="6" fill="#ff9aa9"/><ellipse cx="222" cy="126" rx="9" ry="6" fill="#ff9aa9"/>${beak(P.open||0)}
${scarfOn?`<path d="M126 150 Q190 174 254 150 L256 168 Q190 194 124 168Z" fill="${scarf}" stroke="#0002" stroke-width="2"/><rect x="214" y="172" width="18" height="42" rx="7" fill="${scarf}" stroke="#0002" stroke-width="2" transform="rotate(${-6+4*S(t)} 222 172)"/>`:''}
${faceSVG(L.f)}${hatSVG(L.h)}${P.hat2||''}${P.under||''}
${wing(-1,P.wl,body)}${wing(1,P.wr,body)}${P.held||''}
</g>${P.front||''}</svg>`;
};
})();
