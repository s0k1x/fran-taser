(()=>{
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const stage=$('#stage');
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function fit(){const s=Math.min(innerWidth/1280,innerHeight/720);stage.style.transform=`translate(-50%,-50%) scale(${s})`}
addEventListener('resize',fit);fit();
/* sin selección ni zoom */
['selectstart','dragstart','contextmenu'].forEach(t=>document.addEventListener(t,e=>{if(!e.target.closest('input'))e.preventDefault()}));
addEventListener('wheel',e=>{if(e.ctrlKey||e.metaKey)e.preventDefault()},{passive:false});
addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&['+','-','=','0','_'].includes(e.key))e.preventDefault()});
['gesturestart','gesturechange','gestureend'].forEach(t=>document.addEventListener(t,e=>e.preventDefault(),{passive:false}));
document.addEventListener('touchmove',e=>{if(e.touches.length>1)e.preventDefault()},{passive:false});
let lastTouch=0;document.addEventListener('touchend',e=>{const n=Date.now();if(n-lastTouch<300&&!e.target.closest('button,input,[role=button],.click'))e.preventDefault();lastTouch=n},{passive:false});
if(matchMedia('(orientation:portrait) and (max-width:820px)').matches)$('#rotate').classList.add('need');
const rnd=a=>a[Math.random()*a.length|0];
const INK='#15181c',DK='#2a2e33',GR='#9aa09a';

/* ================= sonido ================= */
let AC=null,sfxOn=true;
function ac(){if(!AC){AC=new (window.AudioContext||window.webkitAudioContext)()}if(AC.state==='suspended')AC.resume();return AC}
function tone(f,d=.12,type='sine',v=.15,slide=0){if(!sfxOn)return;const c=ac(),o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.value=f;if(slide)o.frequency.exponentialRampToValueAtTime(slide,c.currentTime+d);g.gain.setValueAtTime(v,c.currentTime);g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+d);o.connect(g).connect(c.destination);o.start();o.stop(c.currentTime+d+.02)}
function noise(d=.3,v=.25){if(!sfxOn)return;const c=ac(),b=c.createBuffer(1,c.sampleRate*d,c.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*(1-i/x.length);const s=c.createBufferSource(),g=c.createGain();g.gain.value=v;s.buffer=b;s.connect(g).connect(c.destination);s.start()}
const sfx={click:()=>tone(1400,.04,'square',.05),on:()=>tone(660,.08,'triangle',.12,990),off:()=>tone(500,.08,'triangle',.1,300),
  pop:()=>{noise(.35,.35);tone(180,.25,'sawtooth',.12,60)},zap:()=>{noise(.5,.3);tone(1200,.4,'sawtooth',.08,80)},
  ok:()=>{tone(660,.1,'triangle',.14);setTimeout(()=>tone(990,.18,'triangle',.14),90)},bad:()=>tone(160,.3,'square',.08,110),
  tada:()=>[523,659,784,1047].forEach((f,i)=>setTimeout(()=>tone(f,.3,'triangle',.13),i*110)),boing:()=>tone(300,.25,'sine',.15,900)};
let beepNode=null;
function beep(on){if(on){if(!sfxOn||beepNode)return;const c=ac(),o=c.createOscillator(),g=c.createGain();o.type='square';o.frequency.value=2600;g.gain.value=.05;o.connect(g).connect(c.destination);o.start();beepNode=o}else if(beepNode){beepNode.stop();beepNode=null}}

/* ================= iconos ================= */
const IC={
  check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',warn:'<path d="M12 3.5 2.5 20h19z"/><path d="M12 10v4.5M12 17.2v.3"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',again:'<path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5"/>'};
const ic=(n,st='')=>`<svg class="ic" viewBox="0 0 24 24" style="${st}">${IC[n]}</svg>`;
const SYM={
  spark:`<path d="M24 3l4.5 12.5L41 11l-6 11.5L46 28l-12.5 2.5L36 44l-10.5-8L18 46l-1-13L4 34l9-9.5L5 13l13 2z" fill="#ffb300" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="24" cy="25" r="5" fill="#fff4c2"/>`,
  plug:`<path d="M18 5v10M30 5v10" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><path d="M11 15h26v7a13 13 0 0 1-26 0z" fill="#b6bdc4" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><path d="M24 35v9" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><path d="M33 44 45 32M38 31.5h7.5V39" fill="none" stroke="#e0362c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
  flame:`<path d="M24 3c3 9 14 13 14 26a14 14 0 0 1-28 0c0-7 3-11 6-14 0 5 2 8 5 8-3-8 0-15 3-20z" fill="#ef6a00" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><path d="M24 25c2 4 7 6 7 12a7 7 0 0 1-14 0c0-3 2-5 3-6 0 2 1 3 2 3z" fill="#ffd23a"/>`,
  bolt:`<path d="M28 3 9 27h12l-3 18 21-26H27z" fill="#f2c200" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`};
const sym=(k,w=30)=>`<svg viewBox="0 0 48 48" width="${w}" height="${w}">${SYM[k]}</svg>`;

/* ================= Chispa ================= */
/* Chispa: chico de pelo rizado, sudadera negra y cargo (diseño de referencia del usuario) */
const CHISPA_SVG="<svg viewBox=\"72 -54 256 646\" aria-hidden=\"true\">  <defs> <style> .c-o{stroke:#141012;stroke-width:3;stroke-linecap:round;stroke-linejoin:round} .c-sk{fill:#dc9e72}.c-skd{fill:#c4855b} .c-hd{fill:#232022}.c-hdd{fill:#171516} .c-pt{fill:#1f1c1e}.c-ptd{fill:#151314} .c-hr{fill:#2f2119}.c-hrd{fill:#1f1510} .c-f{fill:none;stroke:#0b0a0b;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round} .c-h1{fill:none;stroke:#5a3e2e;stroke-width:2.2;stroke-linecap:round} .c-h2{fill:none;stroke:#140d0a;stroke-width:2;stroke-linecap:round} </style> </defs><g class=\"body\" style=\"transform-origin:200px 560px\"> <path class=\"c-o c-pt\" d=\"M128 300 L199 302 L199 344 L190 534 L116 534 Q112 470 118 400 Q120 340 128 300Z\"/> <path class=\"c-o c-pt\" d=\"M201 302 L272 300 Q280 340 282 400 Q288 470 282 546 L204 546 L201 344Z\"/> <path class=\"c-ptd\" d=\"M199 346 L190 534 L176 534 Q184 450 191 346Z\"/> <path class=\"c-ptd\" d=\"M201 346 L210 534 L224 534 Q216 450 209 346Z\"/> <path class=\"c-f\" d=\"M199 306 L199 340 M190 306 Q188 326 197 338\"/> <path class=\"c-o c-pt\" d=\"M115 392 L140 390 L142 452 L117 455 Q113 420 115 392Z\"/> <path class=\"c-o c-pt\" d=\"M114 388 L141 386 L141 402 L114 405Z\"/> <path class=\"c-o c-pt\" d=\"M285 392 L260 390 L258 452 L283 455 Q287 420 285 392Z\"/> <path class=\"c-o c-pt\" d=\"M286 388 L259 386 L259 402 L286 405Z\"/> <path class=\"c-f\" d=\"M150 470 Q160 476 168 470 M134 500 Q146 508 160 502 M150 528 Q164 534 176 528 M126 516 Q140 522 152 518\"/> <path class=\"c-f\" d=\"M250 470 Q240 476 232 470 M266 500 Q254 508 240 502 M250 528 Q236 534 224 528 M274 516 Q260 522 248 518\"/> <path class=\"c-f\" d=\"M160 360 Q166 400 160 440 M240 360 Q234 400 240 440\"/> <path class=\"c-o\" fill=\"#f4f3f0\" d=\"M96 574 Q92 548 121 536 Q155 528 188 536 Q198 552 195 574Z\"/> <path class=\"c-o\" fill=\"#dfddd9\" d=\"M93 572 L196 572 L195 586 Q145 590 95 586Z\"/> <path d=\"M104 566 Q150 560 198 566\" fill=\"none\" stroke=\"#c7c5c1\" stroke-width=\"2\"/> <path d=\"M138 544 Q148 540 156 548 M150 540 Q160 536 168 543 M162 538 Q172 535 178 541\" fill=\"none\" stroke=\"#a3a19d\" stroke-width=\"2\" stroke-linecap=\"round\"/> <path d=\"M112 552 Q118 546 126 548\" fill=\"none\" stroke=\"#c7c5c1\" stroke-width=\"2\" stroke-linecap=\"round\"/> <path class=\"c-o\" fill=\"#f4f3f0\" d=\"M205 574 Q202 552 212 536 Q245 528 279 536 Q308 548 304 574Z\"/> <path class=\"c-o\" fill=\"#dfddd9\" d=\"M204 572 L307 572 L305 586 Q255 590 205 586Z\"/> <path d=\"M202 566 Q250 560 296 566\" fill=\"none\" stroke=\"#c7c5c1\" stroke-width=\"2\"/> <path d=\"M262 544 Q252 540 244 548 M250 540 Q240 536 232 543 M238 538 Q228 535 222 541\" fill=\"none\" stroke=\"#a3a19d\" stroke-width=\"2\" stroke-linecap=\"round\"/> <path d=\"M288 552 Q282 546 274 548\" fill=\"none\" stroke=\"#c7c5c1\" stroke-width=\"2\" stroke-linecap=\"round\"/> <path class=\"c-o c-pt\" d=\"M117 524 Q154 534 191 526 L191 538 Q154 546 117 536Z\"/> <path class=\"c-o c-pt\" d=\"M209 526 Q246 534 284 524 L285 536 Q246 546 210 538Z\"/> <g class=\"armL\" style=\"transform-origin:146px 140px\"><path class=\"c-o c-sk\" d=\"M118 296 Q116 316 130 320 Q146 320 148 306 L146 296Z\"/><path d=\"M146 300 Q152 304 148 312\" fill=\"none\" stroke=\"#a96c45\" stroke-width=\"2\" stroke-linecap=\"round\"/><path class=\"c-o c-hd\" d=\"M158 136 Q126 136 120 166 L112 280 Q112 292 124 296 L144 296 Q154 292 152 280 L158 180Z\"/><path class=\"c-hdd\" d=\"M152 190 L148 282 Q148 292 140 294 L146 296 Q154 292 152 280 L158 184Z\"/><path class=\"c-o c-hd\" d=\"M113 278 Q132 286 152 278 L152 294 Q132 300 114 294Z\"/><path class=\"c-f\" d=\"M120 214 Q130 220 142 216 M118 236 Q128 240 140 236\"/></g> <path class=\"c-o\" fill=\"#f1efea\" d=\"M132 292 Q200 302 268 292 L270 310 Q200 318 130 310Z\"/> <path class=\"c-o c-hd\" d=\"M166 126 Q138 130 132 150 L136 292 Q200 304 264 292 L268 150 Q262 130 234 126 Q200 146 166 126Z\"/> <path class=\"c-o c-hd\" d=\"M136 280 Q200 292 264 280 L264 296 Q200 306 136 296Z\"/> <path class=\"c-o c-hd\" d=\"M156 222 L244 222 L256 272 Q200 280 144 272Z\"/> <path class=\"c-hdd\" d=\"M156 222 L144 272 L152 272 L162 222Z M244 222 L256 272 L248 272 L238 222Z\"/> <path class=\"c-f\" d=\"M168 232 Q200 236 232 232\"/> <path class=\"c-f\" d=\"M150 180 Q156 200 152 216 M250 180 Q244 200 248 216 M196 150 Q194 168 198 186\"/> <path class=\"c-o c-sk\" d=\"M188 98 L188 128 Q200 136 212 128 L212 98Z\"/> <path class=\"c-skd\" d=\"M188 104 Q200 116 212 104 L212 112 Q200 122 188 112Z\"/> <path class=\"c-o\" fill=\"#f1efea\" d=\"M182 128 Q200 142 218 128 L222 136 Q200 152 178 136Z\"/> <path class=\"c-o c-hd\" d=\"M160 134 Q160 112 178 110 Q186 110 186 124 Q190 146 200 150 Q210 146 214 124 Q214 110 222 110 Q240 112 240 134 Q238 150 222 156 Q210 162 200 162 Q190 162 178 156 Q162 150 160 134Z\"/> <path class=\"c-hdd\" d=\"M166 132 Q170 118 180 116 Q182 132 192 150 Q176 148 166 132Z M234 132 Q230 118 220 116 Q218 132 208 150 Q224 148 234 132Z\"/> <path d=\"M193 156 Q192 180 194 204 M207 156 Q208 180 206 204\" fill=\"none\" stroke=\"#0b0a0b\" stroke-width=\"2.6\" stroke-linecap=\"round\"/> <rect x=\"191.5\" y=\"202\" width=\"5\" height=\"9\" rx=\"1.5\" fill=\"#0b0a0b\"/> <rect x=\"203.5\" y=\"202\" width=\"5\" height=\"9\" rx=\"1.5\" fill=\"#0b0a0b\"/> <g class=\"head\" style=\"transform-origin:200px 112px\"><g class=\"hb\" style=\"transform-origin:200px 112px\"><g transform=\"translate(200 110) scale(1.5) translate(-200 -110)\"> <g class=\"hair\" style=\"transform-origin:200px 70px\">   <path class=\"c-o c-hr\" d=\"M171 82 Q160 80 159 70 Q147 68 152 58 Q141 52 151 44 Q143 33 157 29 L152 20 Q163 22 168 18 Q168 8 182 12 L184 2 Q192 10 199 8 Q207 0 216 8 L225 3 Q226 12 232 14 Q246 14 246 27 L255 27 Q250 35 250 40 Q261 48 250 56 Q257 66 243 70 Q242 80 229 82Z\"/> </g>   <path class=\"c-o c-sk\" d=\"M174 72 Q164 66 165 78 Q167 92 177 90Z\"/> <path class=\"c-o c-sk\" d=\"M226 72 Q236 66 235 78 Q233 92 223 90Z\"/> <path d=\"M170 75 Q168 81 172 86 M230 75 Q232 81 228 86\" fill=\"none\" stroke=\"#a96c45\" stroke-width=\"1.8\" stroke-linecap=\"round\"/> <path class=\"c-o c-sk\" d=\"M174 58 Q176 40 200 39 Q224 40 226 58 L225 82 Q222 96 210 104 Q204 108 200 108 Q196 108 190 104 Q178 96 175 82Z\"/> <path class=\"c-skd\" d=\"M176 60 Q200 66 224 60 L224 64 Q200 70 176 64Z\" opacity=\".6\"/> <g class=\"brows\">   <path d=\"M180 67 Q187 64 195 68\" stroke=\"#1d130e\" stroke-width=\"4.2\" fill=\"none\" stroke-linecap=\"round\"/> <path d=\"M205 68 Q213 64 220 67\" stroke=\"#1d130e\" stroke-width=\"4.2\" fill=\"none\" stroke-linecap=\"round\"/> </g><g class=\"eyes\" style=\"transform-origin:200px 77px\">  <path d=\"M181 75 Q188 72 195 75 L194 80 Q188 82 182 80Z\" fill=\"#f6f1ea\"/> <path d=\"M205 75 Q212 72 219 75 L218 80 Q212 82 206 80Z\" fill=\"#f6f1ea\"/><g class=\"pup\">  <ellipse cx=\"189\" cy=\"77.5\" rx=\"4.3\" ry=\"4.4\" fill=\"#1e140e\"/> <ellipse cx=\"211\" cy=\"77.5\" rx=\"4.3\" ry=\"4.4\" fill=\"#1e140e\"/> <circle cx=\"190.3\" cy=\"76\" r=\".9\" fill=\"#fff\" opacity=\".8\"/><circle cx=\"212.3\" cy=\"76\" r=\".9\" fill=\"#fff\" opacity=\".8\"/></g>   <path d=\"M179.5 75 Q188 70.5 196 74.5\" fill=\"none\" stroke=\"#120d0b\" stroke-width=\"2.8\" stroke-linecap=\"round\"/> <path d=\"M204 74.5 Q212 70.5 220.5 75\" fill=\"none\" stroke=\"#120d0b\" stroke-width=\"2.8\" stroke-linecap=\"round\"/> <path d=\"M182.5 81 Q188 82.5 193.5 81 M206.5 81 Q212 82.5 217.5 81\" fill=\"none\" stroke=\"#9a5f3e\" stroke-width=\"1.2\" stroke-linecap=\"round\"/> </g><path d=\"M199 84 Q197 89 198.5 91\" fill=\"none\" stroke=\"#9a5f3e\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><path class=\"m-smile\" d=\"M194.5 97.6 Q200 100.2 205.5 97.6\" fill=\"none\" stroke=\"#3a231c\" stroke-width=\"2\" stroke-linecap=\"round\"/> <g class=\"m-open\" style=\"display:none\"><ellipse class=\"mo\" cx=\"200\" cy=\"98.6\" rx=\"4\" ry=\"2\" fill=\"#5a1a1a\" stroke=\"#141012\" stroke-width=\"1.4\"/><ellipse class=\"mt\" cx=\"200\" cy=\"99.6\" rx=\"2.2\" ry=\"1\" fill=\"#ff7a7a\"/></g> <ellipse class=\"m-o\" cx=\"200\" cy=\"99\" rx=\"3.4\" ry=\"4.4\" fill=\"#5a1a1a\" stroke=\"#141012\" stroke-width=\"1.4\"/><g class=\"hair\" style=\"transform-origin:200px 70px\">   <path class=\"c-o c-hr\" d=\"M171 66 Q164 54 172 45 Q171 32 186 31 Q195 21 208 29 Q223 25 229 38 Q237 48 229 65 Q227 57 222 56 Q222 63 217 68 Q215 59 210 58 Q209 64 205 67 Q203 59 198 59 Q197 66 194 71 Q192 61 187 60 Q186 65 182 67 Q181 59 177 58 Q176 63 171 66Z\"/> <path class=\"c-h2\" d=\"M158 46 Q164 42 168 48 M156 30 Q164 26 168 32 M178 20 Q184 14 190 20 M206 14 Q214 10 220 16 M232 26 Q240 26 242 34 M244 50 Q250 54 248 60 M160 62 Q158 68 164 72\"/> <path class=\"c-h1\" d=\"M166 36 Q172 32 176 38 M194 16 Q200 12 206 18 M224 20 Q230 20 232 26 M240 42 Q244 46 242 52 M152 52 Q152 58 156 60\"/> <path class=\"c-h2\" d=\"M180 40 Q186 36 190 42 Q186 46 182 44 M200 36 Q206 32 212 38 Q208 42 204 40 M218 42 Q224 40 226 46 M186 52 Q190 48 196 54 M206 50 Q212 48 216 54 M178 56 L180 62 M198 54 L198 62 M214 56 L216 62\"/> <path class=\"c-h1\" d=\"M192 44 Q196 40 200 44 M174 48 Q178 46 180 50 M222 50 Q226 48 228 52\"/> </g></g></g></g> <g class=\"armR\" style=\"transform-origin:254px 140px\"><path class=\"c-o c-sk\" d=\"M282 296 Q284 316 270 320 Q254 320 252 306 L254 296Z\"/><path d=\"M254 300 Q248 304 252 312\" fill=\"none\" stroke=\"#a96c45\" stroke-width=\"2\" stroke-linecap=\"round\"/><path class=\"c-o c-hd\" d=\"M242 136 Q274 136 280 166 L288 280 Q288 292 276 296 L256 296 Q246 292 248 280 L242 180Z\"/><path class=\"c-hdd\" d=\"M248 190 L252 282 Q252 292 260 294 L254 296 Q246 292 248 280 L242 184Z\"/><path class=\"c-o c-hd\" d=\"M287 278 Q268 286 248 278 L248 294 Q268 300 286 294Z\"/><path class=\"c-f\" d=\"M280 214 Q270 220 258 216 M282 236 Q272 240 260 236\"/></g> </g><g class=\"zap\" fill=\"none\" stroke=\"#f2c200\" stroke-width=\"6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><polyline points=\"100,10 118,34 104,40 124,70\"/><polyline points=\"300,0 282,28 298,34 274,66\"/><polyline points=\"84,200 106,212 92,224 114,240\"/><polyline points=\"318,200 296,214 310,224 288,242\"/></g></svg>";
function chispaSVG(){return CHISPA_SVG}
const ch=$('#chispa');ch.innerHTML=chispaSVG();
const mSmile=$('.m-smile',ch),mOpenG=$('.m-open',ch),mOpen=$('.mo',ch),mTongue=$('.mt',ch),brows=$('.brows',ch),hb=$('.hb',ch),pup=$('.pup',ch);
const quipEl=$('#quip');
const POSECLS=['point','open','up1','think','wave','cheer','scared','zapped'];
const CHS={base:'wave',tmp:null,gest:'point',tT:null,qT:null};
function setCls(list){POSECLS.forEach(c=>ch.classList.remove(c));list.forEach(c=>c&&ch.classList.add(c))}
function applyBase(){setCls([CHS.base==='explain'?CHS.gest:CHS.base])}
function basePose(p){CHS.base=p;if(!CHS.tmp)applyBase()}
function quip(t,ms=1900){quipEl.textContent=t;quipEl.classList.add('show');clearTimeout(CHS.qT);CHS.qT=setTimeout(()=>quipEl.classList.remove('show'),ms)}
function react(kind,text,ms=1400){CHS.tmp=kind;setCls([kind]);if(text)quip(text);clearTimeout(CHS.tT);CHS.tT=setTimeout(()=>{CHS.tmp=null;applyBase()},ms)}
const OKQ=['¡Toma ya!','¡Crack!','¡Eso es!','¡Bien visto!','¡Chispeante!','¡Máquina!'];
const BADQ=['¡Auch!','¡Ups!','¡Casi!','¡Calambrazo!','¡Uy, uy, uy!'];
const POKE=['¡Eh, que hago cosquillas!','¡Bzzzt!','¡No me toques los voltios!','Cargado al 100 %','¿Me desenchufas o qué?','¡Que me fundo!'];
let pokes=0;
$('svg',ch).addEventListener('click',e=>{e.stopPropagation();pokes++;sfx.zap();react('zapped',rnd(POKE),900);if(pokes>=5)unlock('chispa')});

/* ================= efectos ================= */
const flashL=$('#flashL');
function flash(){flashL.className='';void flashL.offsetWidth;flashL.className='go'}
function blackout(){flashL.className='';void flashL.offsetWidth;flashL.className='dark go'}
function shake(el){el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake');setTimeout(()=>el.classList.remove('shake'),400)}
function stageXY(cx,cy){const r=stage.getBoundingClientRect(),k=r.width/1280;return {x:(cx-r.left)/k,y:(cy-r.top)/k}}
function posOf(el){const r=el.getBoundingClientRect();return stageXY(r.left+r.width/2,r.top+r.height/2)}
function burst(x,y,cols,n=12,rad=80){if(RM)return;for(let i=0;i<n;i++){const d=document.createElement('div');d.className='pt';const a=Math.random()*6.28,k=rad*(.4+Math.random()*.6);d.style.left=x+'px';d.style.top=y+'px';d.style.background=rnd(cols||['#f2c200','#ef8400','#15181c']);d.style.setProperty('--dx',Math.cos(a)*k+'px');d.style.setProperty('--dy',Math.sin(a)*k+'px');stage.appendChild(d);setTimeout(()=>d.remove(),650)}}
function plus(t,x,y){const d=document.createElement('div');d.className='plus';d.textContent=t;d.style.left=x+'px';d.style.top=y+'px';stage.appendChild(d);setTimeout(()=>d.remove(),950)}
function toast(el,msg,kind){el.innerHTML=ic(kind==='ok'?'check':kind==='bad'?'x':'warn')+`<span>${msg}</span>`;el.classList.remove('ok','bad');if(kind)el.classList.add(kind);el.classList.add('show');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('show'),2800)}

/* ================= puntos y logros ================= */
const SC={ink:INK,con:'#f2c200',cir:'#14904c',pro:'#e0362c',play:'#2160d4',fun:'#ef8400'};
const ACH={start:['ink','¡Enchufado!','Empieza la presentación'],explorer:['ink','Explorador','Visita todas las diapositivas'],polos:['con','Coleccionista','Prueba las 6 configuraciones'],
  quemado:['con','Pirómano','Quema un interruptor'],conmutada:['cir','Pasillo','Usa los dos conmutadores'],fusible:['pro','Cortocircuito','Funde un fusible'],
  calibre:['pro','Recambio exacto','Elige el calibre correcto'],termo:['pro','Salvaplanchas','Haz saltar el térmico'],varistor:['pro','Escudo','El varistor salva el equipo'],
  kaboom:['pro','¡Kaboom!','Quema el equipo sin varistor'],pm:['pro','Ojo clínico','4/4 con el polímetro'],juego:['play','Salvavidas','100 puntos en el minijuego'],
  racha:['play','En racha','5 aciertos seguidos en el test'],pleno:['play','Pleno','12/12 en el test'],chispa:['fun','Cosquillas','Toca 5 veces a Chispa']};
const mdIn=(col,lock)=>`<path d="M11 2h6l2 10h-6zM25 2h-6l-2 10h6z" fill="${lock?'#cfd3cc':'#2160d4'}" stroke="${lock?'none':INK}" stroke-width="1.5" stroke-linejoin="round"/><circle cx="18" cy="22" r="11" fill="${lock?'#e4e7e1':col}" stroke="${lock?'#cfd3cc':INK}" stroke-width="2.5"/><path d="M18 15.5l2 4 4.4.6-3.2 3.1.8 4.4-4-2.1-4 2.1.8-4.4-3.2-3.1 4.4-.6z" fill="${lock?'#cfd3cc':'#fff'}" stroke="${lock?'none':INK}" stroke-width="1.2" stroke-linejoin="round"/>`;
const got=new Set();let PTS=0;const achQ=[];let achBusy=false;
$('#achT').textContent=Object.keys(ACH).length;
function bump(el){el.classList.remove('bump');void el.offsetWidth;el.classList.add('bump')}
function addPts(n,x,y){PTS=Math.max(0,PTS+n);$('#pts').textContent=PTS;bump($('#hudPts'));if(x!=null)plus((n>0?'+':'')+n,x,y)}
function unlock(id){if(got.has(id)||!ACH[id])return;got.add(id);$('#achN').textContent=got.size;bump($('#hudAch'));addPts(50);achQ.push(id);nextAch();renderAch($('#achList'))}
function nextAch(){if(achBusy||!achQ.length)return;achBusy=true;const id=achQ.shift(),[s,t]=ACH[id],el=$('#achToast');$('#achToastMd').innerHTML=mdIn(SC[s]);$('b',el).textContent=t;el.classList.add('show');sfx.tada();setTimeout(()=>{el.classList.remove('show');setTimeout(()=>{achBusy=false;nextAch()},420)},2400)}
function renderAch(box){box.innerHTML=Object.entries(ACH).map(([k,[s,t,d]])=>{const l=!got.has(k);return `<div class="ach ${l?'lock':''}"><svg class="md" viewBox="0 0 36 36">${mdIn(SC[s],l)}</svg><span>${t}<small>${d}</small></span></div>`}).join('')}
renderAch($('#achList'));
$('#hudAch').onclick=e=>{e.stopPropagation();renderAch($('#achList'));$('#achPanel').classList.toggle('show');sfx.click()};
$('#hudPts').onclick=e=>{e.stopPropagation();quip(`¡Llevas ${PTS} puntos!`);sfx.boing()};
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#achPanel,#hudAch'))$('#achPanel').classList.remove('show')});

/* ================= narración ================= */
const TEXTS={};GUION.forEach((g,i)=>TEXTS['v'+String(i).padStart(2,'0')]=g.text);
const audio=new Audio();audio.preload='auto';
let speed=1,ccOn=true,analyser=null,abuf=null;
function setupAnalyser(){try{const c=ac();const src=c.createMediaElementSource(audio);analyser=c.createAnalyser();analyser.fftSize=256;abuf=new Uint8Array(analyser.frequencyBinCount);src.connect(analyser);analyser.connect(c.destination)}catch(e){analyser=null}}
const cap=$('#caption'),playBtn=$('#play'),playIc=$('#playIc');
const PLAY='<path d="M8 5.5v13l10.5-6.5z"/>',PAUSE='<rect x="6.5" y="5" width="4" height="14" rx="1.2"/><rect x="13.5" y="5" width="4" height="14" rx="1.2"/>';
let words=[],sents=[],sentIdx=-1;
function setCaption(text){sents=[];sentIdx=-1;const parts=text.split(/(?<=[.!?:])\s+(?=[¡¿A-ZÁÉÍÓÚ0-9])/);const total=text.length||1;let acc=0;
  parts.forEach(t=>{sents.push({t,a:acc/total,b:(acc+t.length)/total});acc+=t.length+1});showSent(0)}
function showSent(i){if(i===sentIdx||!sents[i])return;sentIdx=i;cap.innerHTML='<span class="t"></span>';const t=$('.t',cap);words=sents[i].t.split(' ').map(w=>{const s=document.createElement('span');s.textContent=w+' ';t.appendChild(s);return s})}
let ml=0,lookX=2,lookY=0,glT=0;
function loop(){
  const t=performance.now()/1000,talking=!audio.paused&&audio.duration;let lvl=0;
  if(talking){
    const p=Math.min(.999,audio.currentTime/audio.duration*1.02);let si=sents.findIndex(s=>p<s.b);if(si<0)si=sents.length-1;showSent(si);
    rvTick(p);const s=sents[si];if(s){const q=(p-s.a)/(s.b-s.a),n=Math.floor(q*words.length);words.forEach((w,i)=>w.classList.toggle('said',i<=n))}
    if(analyser){analyser.getByteFrequencyData(abuf);let s=0;for(let i=2;i<40;i++)s+=abuf[i];lvl=Math.min(1,s/(38*120));}
    else lvl=.12+.62*Math.abs(Math.sin(t*10.7))*(.55+.45*Math.sin(t*2.9+1));
  }
  ml+=(lvl-ml)*.45;
  const open=ml>.1;
  mSmile.style.display=open?'none':'';mOpenG.style.display=open?'':'none';
  if(open){mOpen.setAttribute('ry',(1.4+ml*4.2).toFixed(2));mOpen.setAttribute('rx',(3.6+ml*1.8).toFixed(2));mTongue.setAttribute('cy',(99.2+ml*2.6).toFixed(2));mTongue.setAttribute('ry',(.5+ml*1.2).toFixed(2))}
  brows.setAttribute('transform',`translate(0 ${(-ml*2).toFixed(2)})`);
  hb.style.transform=talking?`rotate(${(Math.sin(t*1.9)*3.5).toFixed(2)}deg) translateY(${(Math.sin(t*3.8)*1.6).toFixed(2)}px)`:`rotate(${(Math.sin(t*.7)*1.2).toFixed(2)}deg)`;
  if(t>glT){glT=t+1.4+Math.random()*2.6;const th=ch.classList.contains('think');lookX=th?1:rnd([2,3,2,0,-2]);lookY=th?-4:rnd([0,0,1,-1])}
  pup.setAttribute('transform',`translate(${(lookX*.45).toFixed(2)} ${(lookY*.4).toFixed(2)})`);
  requestAnimationFrame(loop)}
requestAnimationFrame(loop);
setInterval(()=>{if(CHS.base!=='explain'||CHS.tmp)return;const talking=!audio.paused;CHS.gest=rnd(talking?['point','open','up1','point','open','']:['','','point','']);applyBase()},2400);
audio.addEventListener('play',()=>{playIc.innerHTML=PAUSE});
audio.addEventListener('pause',()=>{playIc.innerHTML=PLAY});
audio.addEventListener('ended',()=>{rvAll();showSent(sents.length-1);words.forEach(w=>w.classList.add('said'));playIc.innerHTML=PLAY;
  if(cur===0)startReady();else if(cur<N-1)$('#next').classList.add('ready')});
function speak(id){if(!started)return;audio.src=`assets/${id}.mp3`;audio.playbackRate=speed;audio.play().catch(()=>{})}
playBtn.onclick=()=>{if(!started){start();return}if(audio.paused){if(audio.ended)audio.currentTime=0;audio.play().catch(()=>{})}else audio.pause()};
$('#cc').onclick=e=>{ccOn=!ccOn;e.currentTarget.classList.toggle('off',!ccOn);e.currentTarget.setAttribute('aria-pressed',ccOn);cap.classList.toggle('hide',!ccOn)};
$('#speed').onclick=e=>{speed=speed===1?1.15:speed===1.15?1.3:speed===1.3?.9:1;audio.playbackRate=speed;e.currentTarget.textContent=(speed+'×').replace('.',',')};
const SPK='<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/>';
const muteIc=$('#muteIc');const setMute=()=>{muteIc.innerHTML=SPK+(sfxOn?'<path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>':'<path d="M16 9.5l5 5M21 9.5l-5 5"/>');$('#mute').classList.toggle('off',!sfxOn);$('#mute').setAttribute('aria-pressed',!sfxOn)};setMute();
$('#mute').onclick=()=>{sfxOn=!sfxOn;setMute();beep(false)};
/* ---- música de fondo: ambiente tranquilo generado con Web Audio, muy bajito ---- */
const BGM={on:true,bus:null,timer:null,next:0,step:0,
  CH:[[48,55,64,71],[45,52,60,67],[41,48,57,64],[43,50,59,62]],/* Cmaj7 · Am7 · Fmaj7 · G6 */
  PENT:[72,74,76,79,81,84],BAR:8};
const mtof=m=>440*Math.pow(2,(m-69)/12);
function bgmLevel(){return audio.paused?.055:.03}/* baja cuando habla Chispa */
function bgmInit(){if(BGM.bus)return;const c=ac(),bus=c.createGain(),lp=c.createBiquadFilter(),dl=c.createDelay(),fb=c.createGain(),wet=c.createGain();
  bus.gain.value=0;lp.type='lowpass';lp.frequency.value=1400;dl.delayTime.value=.42;fb.gain.value=.35;wet.gain.value=.3;
  lp.connect(bus);lp.connect(dl);dl.connect(fb).connect(dl);dl.connect(wet).connect(bus);bus.connect(c.destination);BGM.bus=bus;BGM.in=lp}
function bgmPad(m,t,d){const c=AC;[-4,4].forEach(det=>{const o=c.createOscillator(),g=c.createGain();o.type='triangle';o.frequency.value=mtof(m);o.detune.value=det;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.05,t+2.5);g.gain.setValueAtTime(.05,t+d-1);g.gain.linearRampToValueAtTime(0,t+d+1.5);
  o.connect(g).connect(BGM.in);o.start(t);o.stop(t+d+1.6)})}
function bgmBell(m,t){const c=AC,o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=mtof(m);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.06,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+2.8);o.connect(g).connect(BGM.in);o.start(t);o.stop(t+3)}
function bgmTick(){const c=AC;while(BGM.next<c.currentTime+1.5){const t=BGM.next,ch=BGM.CH[BGM.step%4];
    ch.forEach(m=>bgmPad(m,t,BGM.BAR));for(let b=0;b<BGM.BAR;b+=2){if(Math.random()<.55)bgmBell(rnd(BGM.PENT),t+b+Math.random()*.6)}
    BGM.step++;BGM.next+=BGM.BAR}
  BGM.bus.gain.setTargetAtTime(BGM.on?bgmLevel():0,c.currentTime,.8)}
function bgmStart(){if(!BGM.on||BGM.timer)return;bgmInit();BGM.next=Math.max(BGM.next,AC.currentTime+.1);bgmTick();BGM.timer=setInterval(bgmTick,500)}
function bgmStop(){if(!BGM.timer)return;BGM.bus.gain.setTargetAtTime(0,AC.currentTime,.4);setTimeout(()=>{if(!BGM.on){clearInterval(BGM.timer);BGM.timer=null}},1500)}
const musicIc=$('#musicIc');const setMusic=()=>{musicIc.innerHTML='<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>'+(BGM.on?'':'<path d="M3 3l18 18"/>');$('#music').classList.toggle('off',!BGM.on);$('#music').setAttribute('aria-pressed',BGM.on)};setMusic();
$('#music').onclick=()=>{BGM.on=!BGM.on;setMusic();if(BGM.on){if(started)bgmStart()}else bgmStop()};
$('#fs').onclick=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()};

/* ================= aparición sincronizada con la voz ================= */
const NOREVEAL=new Set(['s-intro','s-quiz']);
const heard=new Set();
const RV={units:[],at:[],k:0,fb:null,id:null};
function rvUnits(s){const out=[];$$('.content>*',s).forEach(el=>{if(el.matches('h1,h2,.unit,.toast'))return;
  if(el.matches('.row,.route,.chips,.extra,.map,.grid4,#gBtns'))[...el.children].forEach(c=>out.push(c));else out.push(el)});return out}
function rvClear(){clearTimeout(RV.fb);RV.units.forEach(el=>el.classList.remove('rv-hide','rv-in'));RV.units=[];RV.at=[];RV.k=0;RV.id=null}
function rvSetup(s){rvClear();if(!started||NOREVEAL.has(s.id)||heard.has(s.id))return;
  RV.id=s.id;RV.units=rvUnits(s);const n=RV.units.length;if(n<2){RV.units=[];return}
  RV.at=RV.units.map((_,i)=>i===0?0:Math.min(.86,.06+(i/(n-1))*.8));
  if(sents.length>=3)RV.at=RV.at.map((p,i)=>{if(i===0)return 0;let best=p,d=1;sents.forEach(se=>{const dd=Math.abs(se.a-p);if(dd<d&&dd<.09){d=dd;best=se.a}});return best});
  for(let i=1;i<n;i++)if(RV.at[i]<RV.at[i-1]+.03)RV.at[i]=RV.at[i-1]+.03;
  RV.units.forEach(el=>{el.classList.remove('rv-in');el.classList.add('rv-hide')});
  rvShow(0,false);
  RV.fb=setTimeout(()=>{if(RV.id===s.id&&(audio.paused||!audio.duration)&&audio.currentTime<.2)rvAll()},2600)}
function rvShow(i,fx){const el=RV.units[i];if(!el)return;el.classList.remove('rv-hide');void el.offsetWidth;el.classList.add('rv-in');RV.k=Math.max(RV.k,i+1);
  if(fx&&!CHS.tmp){react(rnd(['point','open','point']),null,620);tone(740+Math.random()*120,.05,'sine',.05)}}
function rvTick(p){while(RV.k<RV.units.length&&p>=RV.at[RV.k])rvShow(RV.k,true)}
function rvAll(){if(RV.id)heard.add(RV.id);for(let i=RV.k;i<RV.units.length;i++)rvShow(i,false)}
stage.addEventListener('pointerdown',e=>{if(RV.k<RV.units.length&&e.target.closest('.slide.on'))rvAll()},true);

/* ================= navegación + cable de progreso ================= */
const slides=$$('.slide');let cur=0,started=false;
const N=slides.length,GAP=40,TX0=40,TW=TX0+GAP*(N-1)+16;
const track=$('#track');
track.innerHTML=`<svg viewBox="0 0 ${TW} 56" width="${TW}" height="56" aria-hidden="false"><rect x="2" y="24" width="12" height="12" rx="2" fill="${INK}"/><g id="trSt"></g><path id="trO" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path id="trW" fill="none" stroke-width="5" stroke-linecap="round"/><circle id="trE" r="5" fill="${INK}"/></svg>`;
const trSt=$('#trSt'),trO=$('#trO'),trW=$('#trW'),trE=$('#trE');
const TITLES=['Portada','Índice','Pulsador o interruptor','Montaje y tipos','Polos y vías','Tensión y corriente de corte','Circuitos básicos','Lámpara conmutada','Motores','Fusible','Fusible térmico','Varistor','Polímetro','Minijuego','Test final','Final'];
slides.forEach((s,i)=>{const x=TX0+i*GAP;const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','st');g.setAttribute('role','button');g.setAttribute('aria-label',`Ir a: ${TITLES[i]}`);
  g.innerHTML=`<title>${i+1} · ${TITLES[i]}</title><rect x="${x-17}" y="10" width="34" height="40" fill="transparent" style="fill:transparent"/><rect x="${x-6}" y="24" width="12" height="12" rx="2"/>`;g.onclick=()=>{if(!started)start();sfx.click();go(i)};trSt.appendChild(g)});
let wireLen=0;
function drawWire(i,col){const x=TX0+i*GAP;const d=`M8 30 C8 16 14 12 24 12 H${x-16} C${x-6} 12 ${x} 16 ${x} 30`;
  trO.setAttribute('d',d);trW.setAttribute('d',d);trW.setAttribute('stroke',col);trE.setAttribute('cx',x);trE.setAttribute('cy',30);
  const len=trW.getTotalLength();const from=Math.max(0,len-wireLen);
  [trO,trW].forEach(p=>{p.style.strokeDasharray=`${len} ${len}`;p.getAnimations().forEach(a=>a.cancel());
    if(!RM&&from>0)p.animate([{strokeDashoffset:from},{strokeDashoffset:0}],{duration:500,easing:'cubic-bezier(.77,0,.175,1)'});p.style.strokeDashoffset=0});
  wireLen=len}
const POSEMAP={explica:'explain',piensa:'think',celebra:'cheer',wave:'wave'};
const seen=new Set([0]);
const hooks={};
function go(i){
  i=Math.max(0,Math.min(N-1,i));if(i===cur&&slides[i].classList.contains('on')&&started){}
  const prevS=slides[cur];hooks[prevS.id]?.leave?.();if(RV.id&&RV.k>=RV.units.length)heard.add(RV.id);rvClear();
  prevS.classList.remove('on');cur=i;const s=slides[i];s.classList.add('on');
  drawWire(i,SC[s.dataset.sec]||INK);
  $('#counter').textContent=`${i+1}/${N}`;
  document.body.classList.toggle('intro',i===0&&!started);
  basePose(POSEMAP[s.dataset.pose]||'explain');
  seen.add(i);if(seen.size===N)unlock('explorer');
  setCaption(TEXTS[s.dataset.audio]||'');
  hooks[s.id]?.enter?.();
  rvSetup(s);
  speak(s.dataset.audio);
  $('#nextTx').textContent=i===N-1?'Fin':'Siguiente';$('#next').classList.remove('ready');
  const SN={con:'Parada 1 · Conmutación',cir:'Parada 2 · Circuitos',pro:'Parada 3 · Protecciones',play:'Repaso'};
  $('#brandT').textContent=i===0?'Conmutación y protecciones':TITLES[i];
  $('#brandS').textContent=SN[s.dataset.sec]||(i===N-1?'Resumen final':'Unidad 4 · con Chispa');
}
$('#prev').onclick=()=>{sfx.click();go(cur-1)};
$('#next').onclick=()=>{sfx.click();if(!started)start();else go(cur+1)};
$$('[data-go]').forEach(b=>b.onclick=()=>{sfx.click();if(!started)start();go(slides.findIndex(s=>s.id===b.dataset.go))});
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;
  if(slides[cur].id==='s-juego'&&'123'.includes(e.key)&&e.key.length===1){gameKey(+e.key-1);return}
  if(e.key==='ArrowRight'||e.key==='PageDown'){e.preventDefault();started?go(cur+1):start()}
  else if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();go(cur-1)}
  else if(e.key===' '&&!(e.target.closest&&e.target.closest('button'))){e.preventDefault();playBtn.click()}});
const sBtn=$('#startBtn');
function startWait(){sBtn.classList.add('wait');sBtn.classList.remove('ready');$('#startIc').innerHTML='<path d="M8 5.5v13l10.5-6.5z"/>';$('#startTx').textContent='Empezar la clase';$('#startSub').textContent='Escucha a Chispa o pulsa ya para ir al índice'}
function startReady(){sBtn.classList.remove('wait');sBtn.classList.add('ready');$('#startTx').textContent='Empezar la clase';$('#startSub').textContent='¡Ahora! Pulsa para ver el índice'}
function start(){if(started)return;started=true;document.body.classList.add('started');document.body.classList.remove('intro');startWait();ac();if(location.protocol!=='file:')setupAnalyser();speak('v00');setCaption(TEXTS.v00);bgmStart();setTimeout(()=>unlock('start'),600);quip('¡Vamos allá!')}
hooks['s-intro']={enter:()=>{if(started)startWait()}};
sBtn.onclick=()=>{if(!started)start();else{sfx.click();go(1)}};

/* ================= piezas SVG ================= */
const bulb=(x,y,id,r=22,on=false)=>`<g class="bulb ${on?'on':''}" id="${id}" transform="translate(${x} ${y})"><circle class="h" r="${r*2}"/><circle class="g" r="${r}"/><path class="f" d="M${-r*.45} ${-r*.1} l${r*.3} ${r*.4} l${r*.3} ${-r*.4} l${r*.3} ${r*.4}" stroke-width="2.5" fill="none"/><rect x="${-r*.5}" y="${r*.9}" width="${r}" height="${r*.55}" rx="3" fill="#5d646c"/></g>`;
const battery=(x,y)=>`<g transform="translate(${x} ${y})"><rect x="-22" y="-40" width="44" height="80" rx="8" fill="#ef8400" stroke="${INK}" stroke-width="3"/><path d="M-22 -6 V-32 a8 8 0 0 1 8 -8 H14 a8 8 0 0 1 8 8 V-6z" fill="${DK}"/><rect x="-8" y="-48" width="16" height="8" rx="2" fill="#b9beb6" stroke="${INK}" stroke-width="2"/><text x="0" y="24" text-anchor="middle" style="fill:${INK};font-size:22px;font-weight:800">+</text></g>`;
function motor(x,y,id){return `<g transform="translate(${x} ${y})"><rect x="-46" y="-34" width="92" height="68" rx="16" fill="#d6d9d3" stroke="${INK}" stroke-width="3"/><rect x="46" y="-6" width="24" height="12" rx="3" fill="#b9beb6" stroke="${INK}" stroke-width="2"/><circle r="27" fill="${DK}"/><g class="rotor" id="${id}"><path d="M0 -22 L6 0 L0 22 L-6 0Z" fill="#f2c200"/><path d="M-22 0 L0 6 L22 0 L0 -6Z" fill="#fff1a8"/></g><circle r="5" fill="${INK}"/><text x="0" y="56" text-anchor="middle" style="font-size:15px">M</text></g>`}
const lbl=(x,y,t,sz=14,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" style="font-size:${sz}px">${t}</text>`;

/* ---------- 2 · pulsador / interruptor ---------- */
(function(){
  const base=(id,sw)=>`<g transform="translate(0 70)">${battery(50,100)}<path class="w" id="${id}a" d="M50 52 V24 H170"/>${sw}<path class="w" id="${id}b" d="M250 24 H340 V70"/>${bulb(340,100,id+'L')}<path class="w" id="${id}c" d="M340 128 V176 H50 V148"/></g>`;
  $('#pulsSvg').innerHTML=base('pu',`<g id="puSw" class="click"><circle cx="170" cy="24" r="7" fill="${DK}"/><circle cx="250" cy="24" r="7" fill="${DK}"/><g id="puBar" style="transition:transform .12s cubic-bezier(.23,1,.32,1)"><rect x="164" y="-14" width="92" height="8" rx="4" fill="${DK}"/><rect x="202" y="-44" width="16" height="32" fill="#7d848b"/><rect x="184" y="-64" width="52" height="24" rx="11" fill="var(--red)" stroke="${INK}" stroke-width="3"/></g><rect x="160" y="-72" width="100" height="104" fill="transparent"/></g>`);
  $('#intSvg').innerHTML=base('in',`<g id="inSw" class="click"><circle cx="170" cy="24" r="7" fill="${DK}"/><circle cx="250" cy="24" r="7" fill="${DK}"/><line id="inArm" x1="170" y1="24" x2="244" y2="-14" stroke="${DK}" stroke-width="8" stroke-linecap="round" style="transition:all .16s cubic-bezier(.23,1,.32,1)"/><rect x="160" y="-40" width="100" height="80" fill="transparent"/></g>`);
  const set=(p,on)=>{['a','b','c'].forEach(k=>$('#'+p+k).classList.toggle('on',on));$('#'+p+'L').classList.toggle('on',on)};
  const pu=$('#puSw');let down=false;
  const press=v=>{if(down===v)return;down=v;$('#puBar').style.transform=v?'translateY(38px)':'';set('pu',v);v?sfx.on():sfx.off()};
  pu.addEventListener('pointerdown',e=>{e.preventDefault();pu.setPointerCapture(e.pointerId);press(true)});
  ['pointerup','pointercancel','pointerleave'].forEach(t=>pu.addEventListener(t,()=>press(false)));
  let io=false;$('#inSw').onclick=()=>{io=!io;const a=$('#inArm');a.setAttribute('y2',io?24:-14);a.setAttribute('x2',io?250:244);set('in',io);io?sfx.on():sfx.off()};
  $$('#chips .cbtn').forEach((c,i)=>c.onclick=()=>{$$('#chips .cbtn').forEach(x=>x.classList.remove('lit'));c.classList.add('lit');tone([330,523,440][i],.15,'triangle',.12)});
})();

/* ---------- 3 · tipos ---------- */
(function(){
  let door=false;
  $('#microSvg').innerHTML=`<rect x="10" y="10" width="200" height="100" rx="10" fill="#dfe2dc" stroke="${INK}" stroke-width="3"/><rect x="22" y="22" width="130" height="76" rx="6" fill="${DK}" id="mwWin" style="transition:fill .2s"/><g id="mwDoor" style="transition:transform .35s cubic-bezier(.23,1,.32,1);transform-origin:22px 60px" class="click"><rect x="22" y="22" width="130" height="76" rx="6" fill="rgba(33,96,212,.12)" stroke="${INK}" stroke-width="3"/><rect x="136" y="44" width="8" height="32" rx="3" fill="${DK}"/></g><rect x="160" y="22" width="40" height="76" rx="4" fill="#c9cdc6"/><text x="180" y="50" text-anchor="middle" id="mwT" style="fill:${INK};font-size:14px;font-weight:800">--</text><g transform="translate(236 40)"><rect x="0" y="0" width="46" height="26" rx="4" fill="${DK}"/><line id="mwLever" x1="6" y1="0" x2="38" y2="-16" stroke="#7d848b" stroke-width="4" stroke-linecap="round" style="transition:all .2s"/>${lbl(23,46,'final de',12)}${lbl(23,60,'carrera',12)}</g>`;
  let t=null,secs=30;
  const upd=()=>{$('#mwDoor').style.transform=door?'':'perspective(400px) rotateY(-70deg)';$('#mwLever').setAttribute('y2',door?-2:-16);$('#mwWin').setAttribute('fill',door?'#ffcf5a':DK);
    clearInterval(t);if(door){secs=30;$('#mwT').textContent='0:30';t=setInterval(()=>{secs--;$('#mwT').textContent='0:'+String(Math.max(0,secs)).padStart(2,'0');if(secs<=0){clearInterval(t);tone(880,.3,'sine',.12)}},250);sfx.on()}else{$('#mwT').textContent='STOP';sfx.off()}};
  $('#mwDoor').onclick=()=>{door=!door;upd()};upd();$('#mwT').textContent='--';
  hooks['s-tipos']={leave:()=>clearInterval(t)};
  const T=[['Deslizante',s=>`<rect x="10" y="22" width="100" height="26" rx="13" fill="${DK}"/><rect x="${s?62:14}" y="16" width="44" height="38" rx="8" fill="#f2c200" stroke="${INK}" stroke-width="3" style="transition:x .2s cubic-bezier(.23,1,.32,1)"/>`],
    ['De palanca',s=>`<rect x="35" y="40" width="50" height="26" rx="6" fill="#e0362c" stroke="${INK}" stroke-width="3"/><line x1="60" y1="40" x2="${s?84:36}" y2="4" stroke="${DK}" stroke-width="8" stroke-linecap="round"/><circle cx="60" cy="40" r="9" fill="#b9beb6" stroke="${INK}" stroke-width="3"/>`],
    ['Basculante',s=>`<rect x="25" y="10" width="70" height="52" rx="8" fill="${DK}"/><g transform="rotate(${s?-10:10} 60 36)"><rect x="32" y="16" width="56" height="40" rx="6" fill="${s?'#e0362c':'#8f1d16'}"/><text x="${s?48:72}" y="42" text-anchor="middle" style="fill:#fff;font-size:15px">${s?'I':'O'}</text></g>`],
    ['Rotativo',s=>`<circle cx="60" cy="36" r="30" fill="${DK}"/><g transform="rotate(${s*60-60} 60 36)"><rect x="54" y="4" width="12" height="36" rx="5" fill="#f2c200"/></g>${[0,1,2].map(k=>`<circle cx="${60+38*Math.sin((k*60-60)*Math.PI/180)}" cy="${36-38*Math.cos((k*60-60)*Math.PI/180)}" r="4.5" fill="${k===s?'#ef8400':'#b9beb6'}"/>`).join('')}`]];
  const wrap=$('#swTypes');
  T.forEach(([n,f],i)=>{const d=document.createElement('button');d.className='sw';let s=0;const r=()=>d.innerHTML=`<svg viewBox="0 0 120 70">${f(s)}</svg><b>${n}</b>`;r();d.onclick=()=>{s=i===3?(s+1)%3:1-s;r();sfx.click()};wrap.appendChild(d)});
})();

/* ---------- conmutador genérico (P polos, T vías) ---------- */
function switchDiagram(svg,P,T,state,onTap,opts={}){
  const H=opts.rowH||Math.max(90,T*44+30),top=opts.top||20,X0=60,XC=150,XT=270,XL=430,XN=520;
  let g='';const rows=[];
  for(let p=0;p<P;p++){const y0=top+p*H,yc=y0+H/2;const ys=T===1?[yc]:Array.from({length:T},(_,t)=>y0+20+t*((H-40)/(T-1||1)));rows.push({yc,ys})}
  const pos=state.pos,live=pos>=0;
  g+=`<text x="${X0}" y="${top-4}" text-anchor="middle" style="fill:var(--red);font-size:20px;font-weight:800">+</text><text x="${XN}" y="${top-4}" text-anchor="middle" style="fill:var(--blue);font-size:20px;font-weight:800">−</text>`;
  g+=`<path class="w ${live?'on':''}" d="M${X0} ${top} V${rows[P-1].yc}"/><path class="w ${live?'on':''}" d="M${XN} ${top} V${top+P*H-10}"/>`;
  rows.forEach((r,p)=>{
    g+=`<path class="w ${live?'on':''}" d="M${X0} ${r.yc} H${XC}"/>`;
    r.ys.forEach((y,t)=>{const on=pos===t;
      g+=`<path class="w ${on?'on':''}" d="M${XT} ${y} H${XL-24}"/>${bulb(XL,y,`b${p}${t}`,16,on)}<path class="w ${on?'on':''}" d="M${XL+18} ${y} H${XN}"/>`;
      g+=`<circle cx="${XT}" cy="${y}" r="6.5" fill="${on?'#ef8400':GR}" stroke="${INK}" stroke-width="2"/>`;
      if(T>1)g+=lbl(XT,y-12,t+1,13)});
    const ty=live?r.ys[pos]:r.yc-40,tx=live?XT:XT-14;
    g+=`<line x1="${XC}" y1="${r.yc}" x2="${tx}" y2="${ty}" stroke="${DK}" stroke-width="8" stroke-linecap="round" style="transition:all .2s cubic-bezier(.23,1,.32,1)"/><circle cx="${XC}" cy="${r.yc}" r="8" fill="${DK}"/>`;
    g+=lbl(XC,r.yc+28,'común',13)});
  if(P>1){const mx=(XC+(live?XT:XT-14))/2;const yA=(rows[0].yc+(live?rows[0].ys[pos]:rows[0].yc-40))/2,yB=(rows[P-1].yc+(live?rows[P-1].ys[pos]:rows[P-1].yc-40))/2;g+=`<line x1="${mx}" y1="${yA}" x2="${mx}" y2="${yB}" stroke="${DK}" stroke-width="3" stroke-dasharray="7 6"/>`}
  g+=`<rect x="${XC-20}" y="${top-10}" width="${XT-XC+40}" height="${P*H+10}" fill="transparent" class="click tapZone"/>`;
  svg.innerHTML=g;svg.querySelector('.tapZone').onclick=onTap;
}

/* ---------- 4 · polos y vías ---------- */
(function(){
  const C={SPST:[1,1,'Un polo, una vía (single pole, single throw): el interruptor de toda la vida.'],SPDT:[1,2,'Un polo, dos vías: un camino u otro.'],DPST:[2,1,'Doble polo, una vía: conecta dos circuitos a la vez.'],DPDT:[2,2,'Doble polo, dos vías: dos circuitos que cambian juntos de camino.'],SP3T:[1,3,'Un polo, tres vías: elige uno de tres circuitos.'],DP3T:[2,3,'Doble polo, tres vías.']};
  let k='SPST',st={pos:-1};const tried=new Set();const svg=$('#polSvg');
  const draw=()=>{const [P,T]=C[k];switchDiagram(svg,P,T,st,tap,{top:30,rowH:P===2?140:Math.max(120,T*60+20)})};
  function tap(){const [,T]=C[k];st.pos=T===1?(st.pos===0?-1:0):(st.pos+1)%T;sfx.click();draw()}
  const sel=key=>{k=key;tried.add(key);if(tried.size===6)unlock('polos');const [P,T]=C[k];st.pos=T===1?-1:0;
    $$('#cfgBtns button').forEach(b=>b.classList.toggle('on',b.textContent===k));
    $('#decode').innerHTML=`<span class="p">${k.slice(0,2)}</span><span class="t">${k.slice(2)}</span>`;
    $('#cfgTxt').innerHTML=`<b style="color:var(--blue)">${P} polo${P>1?'s':''}</b> · <b style="color:var(--green)">${T} vía${T>1?'s':''}</b>. ${C[k][2]}`;draw()};
  Object.keys(C).forEach(key=>{const b=document.createElement('button');b.textContent=key;b.onclick=()=>{sfx.click();sel(key)};$('#cfgBtns').appendChild(b)});
  sel('SPST');tried.clear();tried.add('SPST');
})();

/* ---------- 5 · características ---------- */
(function(){
  let n=1,burnt=false;const svg=$('#carSvg'),card=$('#carCard');
  function draw(){
    const I=n*1.5,over=I>6,on=!burnt;const W=`class="w ${on?'on':''}"`;
    let g=`${battery(50,130)}<path ${W} d="M50 82 V40 H120"/><g id="carSw"><rect x="120" y="22" width="70" height="36" rx="8" fill="${burnt?'#15181c':over?'#e0362c':DK}"/><text x="155" y="45" text-anchor="middle" style="fill:#fff;font-size:13px">${burnt?'QUEMADO':'6 A'}</text></g><path ${W} d="M190 40 H${130+n*70+40}"/><path ${W} d="M50 178 V210 H${130+n*70+40}"/>`;
    for(let i=0;i<n;i++){const x=200+i*70;g+=`<path ${W} d="M${x} 40 V100"/>${bulb(x,125,'cl'+i,18,on)}<path ${W} d="M${x} 146 V210"/>`}
    svg.innerHTML=g;
    $('#carFill').style.width=Math.min(100,I/9*100)+'%';
    $('#carI').textContent=`Corriente: ${String(burnt?0:I).replace('.',',')} A`;$('#carI').style.color=over&&!burnt?'var(--red)':'';
    $$('.smoke',card).forEach(s=>s.remove());
    if(over&&!burnt){for(let i=0;i<3;i++){const s=document.createElement('div');s.className='smoke';s.style.left=(130+i*14)+'px';s.style.top='40px';s.style.animationDelay=i*.4+'s';card.appendChild(s)}}
  }
  let timer=null;
  function check(){clearTimeout(timer);if(n*1.5>6&&!burnt){toast($('#carToast'),'¡Superamos la corriente de corte!');timer=setTimeout(()=>{burnt=true;sfx.pop();unlock('quemado');react('zapped','¡Huele a chamusquina!');shake(card);toast($('#carToast'),'Contactos destruidos: el interruptor se ha quemado','bad');$('#carReset').style.display='';draw()},2200)}}
  $('#carPlus').onclick=()=>{if(burnt||n>=5)return;n++;sfx.on();draw();check()};
  $('#carMinus').onclick=()=>{if(burnt||n<=1)return;n--;sfx.off();draw();check()};
  $('#carReset').onclick=()=>{burnt=false;n=1;$('#carReset').style.display='none';sfx.ok();draw()};
  hooks['s-caract']={leave:()=>clearTimeout(timer)};
  draw();
})();

/* ---------- 6 · circuitos básicos ---------- */
(function(){
  let T=1,st={pos:-1};const svg=$('#cirSvg'),knob=$('#knob');
  const txt={1:'Interruptor SPST: la lámpara se enciende cuando el contacto se cierra.',2:'Conmutador SPDT: enciende L1 o L2, nunca las dos. El terminal común es el central.',3:'Conmutador SP3T: un polo y tres vías para elegir entre tres circuitos.'};
  function draw(){switchDiagram(svg,1,T,st,tap,{top:30,rowH:T===1?200:240});
    const n=T===1?2:T;const ang=T===1?(st.pos===0?30:-30):(-45+st.pos*(90/(T-1)));
    let k=`<circle cx="80" cy="80" r="62" fill="#e4e7e1" stroke="${INK}" stroke-width="3"/>`;
    for(let i=0;i<n;i++){const a=(T===1?[-30,30][i]:(-45+i*(90/(T-1))))*Math.PI/180;const lit=T===1?(i===1&&st.pos===0):i===st.pos;k+=`<text x="${80+76*Math.sin(a)}" y="${80-76*Math.cos(a)+5}" text-anchor="middle" style="font-size:15px;font-weight:800;fill:${lit?'#ef8400':'#5c636a'}">${T===1?['0','I'][i]:'L'+(i+1)}</text>`}
    k+=`<g style="transition:transform .25s cubic-bezier(.23,1,.32,1);transform:rotate(${ang}deg);transform-origin:80px 80px"><circle cx="80" cy="80" r="44" fill="${DK}"/><rect x="74" y="34" width="12" height="40" rx="5" fill="#f2c200"/></g>`;
    knob.innerHTML=k;$('#cirTxt').textContent=txt[T]}
  function tap(){st.pos=T===1?(st.pos===0?-1:0):(st.pos+1)%T;sfx.click();draw()}
  knob.onclick=tap;
  $$('#cirTabs button').forEach(b=>b.onclick=()=>{$$('#cirTabs button').forEach(x=>x.classList.remove('on'));b.classList.add('on');T=+b.dataset.t;st.pos=T===1?-1:0;sfx.click();draw()});
  draw();
})();

/* ---------- 7 · lámpara conmutada ---------- */
(function(){
  let a=0,b=0,used=0;const svg=$('#conSvg');
  function draw(){
    const on=a===b;
    const sw=(x,s,id,label,flip)=>{const c=flip?x+40:x-40,t=flip?x-40:x+40;return `<g class="click" id="${id}"><rect x="${x-60}" y="70" width="120" height="150" rx="16" fill="transparent"/><circle cx="${t}" cy="110" r="7" fill="${GR}" stroke="${INK}" stroke-width="2"/><circle cx="${t}" cy="190" r="7" fill="${GR}" stroke="${INK}" stroke-width="2"/><line x1="${c}" y1="150" x2="${t}" y2="${s?190:110}" stroke="${DK}" stroke-width="8" stroke-linecap="round" style="transition:all .2s cubic-bezier(.23,1,.32,1)"/><circle cx="${c}" cy="150" r="8" fill="${DK}"/><text x="${x}" y="246" text-anchor="middle" style="font-size:17px;font-weight:700;fill:${INK}">${label}</text>${lbl(x,266,'SPDT',13)}</g>`};
    let g=`${battery(60,150)}<path class="w ${on?'on':''}" d="M60 102 V60 H160 V150 H200"/>`;
    g+=`<path class="w ${on&&a===0?'on':''}" d="M280 110 H520"/><path class="w ${on&&a===1?'on':''}" d="M280 190 H520"/>`;
    g+=lbl(400,98,'hilos de puente (viajeros)',13);
    g+=sw(240,a,'cs1','Entrada',false)+sw(560,b,'cs2','Dormitorio',true);
    g+=`<path class="w ${on?'on':''}" d="M600 150 H690 V105"/>${bulb(690,80,'cbL',24,on)}<path class="w ${on?'on':''}" d="M712 80 H790 V290 H60 V198"/>`;
    g+=`<text x="690" y="34" text-anchor="middle" style="font-size:16px;font-weight:800;fill:${on?'#c26a00':'#5c636a'}">${on?'ENCENDIDA':'APAGADA'}</text>`;
    svg.innerHTML=g;
    $('#cs1').onclick=()=>{a=1-a;used|=1;if(used===3)unlock('conmutada');draw();(a===b?sfx.on:sfx.off)()};
    $('#cs2').onclick=()=>{b=1-b;used|=2;if(used===3)unlock('conmutada');draw();(a===b?sfx.on:sfx.off)()};
  }
  draw();
})();

/* ---------- 8 · motores ---------- */
(function(){
  let m=0,push=false,lid=false,dir=1;const svg=$('#motSvg');
  const info=[['Motor con pulsador','El motor gira solo mientras mantienes el pulsador. Como un taladro, un destornillador eléctrico o una batidora.',null],
    ['Final de carrera y pulsador','Están en serie: si la tapa de la picadora no está puesta, el final de carrera no se acciona y el motor no gira aunque pulses.',1],
    ['Inversión de giro (DPDT)','El pulsador activa el motor y el conmutador DPDT invierte la polaridad de sus bornes, y con ella el sentido de giro.',1]];
  const pbtn=(x,y,w)=>`<circle cx="${x}" cy="${y}" r="6.5" fill="${DK}"/><circle cx="${x+w}" cy="${y}" r="6.5" fill="${DK}"/><rect x="${x-6}" y="${push?y-10:y-32}" width="${w+12}" height="8" rx="4" fill="${DK}" style="transition:y .1s"/><rect x="${x+w/2-14}" y="${push?y-36:y-58}" width="28" height="22" rx="9" fill="var(--red)" stroke="${INK}" stroke-width="2.5" style="transition:y .1s"/>`;
  function draw(){
    const run=push&&(m!==1||lid);
    let g=battery(60,150);const W=c=>`class="w ${c?'on':''}"`;
    if(m===0){
      g+=`<path ${W(run)} d="M60 102 V50 H220"/>${pbtn(220,50,80)}${lbl(260,88,'Pulsador SPST')}<path ${W(run)} d="M300 50 H460 V100"/>${motor(460,150,'rot')}<path ${W(run)} d="M460 184 V250 H60 V198"/>`;
    }else if(m===1){
      g+=`<path ${W(run)} d="M60 102 V50 H150"/><g><rect x="150" y="34" width="60" height="32" rx="5" fill="${DK}"/><line x1="160" y1="34" x2="200" y2="${lid?32:14}" stroke="#7d848b" stroke-width="4" stroke-linecap="round" style="transition:all .2s"/>${lbl(180,88,'Final de carrera')}</g><path ${W(run)} d="M210 50 H260"/>${pbtn(260,50,70)}${lbl(295,88,'Pulsador')}<path ${W(run)} d="M330 50 H470 V100"/>${motor(470,150,'rot')}<path ${W(run)} d="M470 184 V250 H60 V198"/>`;
      g+=`<g transform="translate(570 120)"><rect x="-30" y="0" width="60" height="80" rx="10" fill="rgba(33,96,212,.08)" stroke="${INK}" stroke-width="3"/><rect x="-34" y="${lid?-10:-46}" width="68" height="14" rx="6" fill="${DK}" style="transition:y .3s cubic-bezier(.23,1,.32,1)"/>${lbl(0,104,'picadora',13)}</g>`;
    }else{
      g+=`<path ${W(run)} d="M60 102 V40 H160"/>${pbtn(160,40,70)}${lbl(195,74,'Pulsador',13)}<path ${W(run)} d="M230 40 H300 V110"/>`;
      g+=`<g><rect x="270" y="100" width="130" height="120" rx="12" fill="#eef0ec" stroke="${INK}" stroke-width="2.5"/>${lbl(335,240,'Conmutador DPDT',13)}
        <circle cx="300" cy="125" r="6" fill="${DK}"/><circle cx="300" cy="195" r="6" fill="${DK}"/>
        <line x1="300" y1="125" x2="370" y2="${dir>0?115:140}" stroke="${DK}" stroke-width="6" stroke-linecap="round"/><line x1="300" y1="195" x2="370" y2="${dir>0?180:205}" stroke="${DK}" stroke-width="6" stroke-linecap="round"/>
        <line x1="335" y1="${dir>0?120:132}" x2="335" y2="${dir>0?187:200}" stroke="${DK}" stroke-width="2" stroke-dasharray="5 4"/></g>`;
      g+=`<path ${W(run)} d="M300 195 V270 H60 V198"/>`;
      g+=`<path ${W(run&&dir>0)} d="M370 115 H480 V122"/><path ${W(run&&dir>0)} d="M370 180 H440 V190 H480 V184"/>`;
      g+=`<path ${W(run&&dir<0)} d="M370 140 H420 V196 H500 V184"/><path ${W(run&&dir<0)} d="M370 205 H410 V96 H500 V116"/>`;
      g+=`${motor(490,150,'rot')}<text x="532" y="112" style="font-size:22px;font-weight:800;fill:${dir>0?'var(--red)':'var(--blue)'}">${dir>0?'+':'−'}</text><text x="532" y="200" style="font-size:22px;font-weight:800;fill:${dir>0?'var(--blue)':'var(--red)'}">${dir>0?'−':'+'}</text>`;
      g+=`<g transform="translate(590 54)" fill="none" stroke="${run?'#ef8400':'#b9beb6'}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="${dir>0?'M-16 4 A16 16 0 1 1 0 16':'M16 4 A16 16 0 1 0 0 16'}"/><path d="${dir>0?'M-22 -4 L-16 4 L-8 -2':'M22 -4 L16 4 L8 -2'}"/></g>${lbl(590,94,dir>0?'horario':'antihorario',13)}`;
    }
    svg.innerHTML=g;
    const r=$('#rot');if(run)r.classList.add(m===2&&dir<0?'ccw':'cw');
    $('#motTitle').textContent=info[m][0];$('#motTxt').textContent=info[m][1];
    const aux=$('#motAux');aux.style.display=info[m][2]?'':'none';
    if(m===1)aux.textContent=lid?'Quitar la tapa':'Poner la tapa';
    if(m===2)aux.textContent=dir>0?'Invertir el giro (DPDT)':'Volver al giro normal';
  }
  let hum=null;
  function setPush(v){if(push===v)return;push=v;draw();const run=push&&(m!==1||lid);
    if(run&&sfxOn){const c=ac();hum=c.createOscillator();const g=c.createGain();hum.type='sawtooth';hum.frequency.value=90;g.gain.value=.03;hum.connect(g).connect(c.destination);hum.start()}else if(hum){hum.stop();hum=null}
    if(push&&m===1&&!lid)toast($('#motToast'),'Sin tapa, el final de carrera bloquea el motor','bad')}
  const pb=$('#motPush');
  pb.addEventListener('pointerdown',e=>{e.preventDefault();pb.setPointerCapture(e.pointerId);setPush(true)});
  ['pointerup','pointercancel','pointerleave'].forEach(t=>pb.addEventListener(t,()=>setPush(false)));
  $('#motAux').onclick=()=>{if(m===1)lid=!lid;if(m===2)dir=-dir;sfx.click();draw()};
  $$('#motTabs button').forEach(b=>b.onclick=()=>{$$('#motTabs button').forEach(x=>x.classList.remove('on'));b.classList.add('on');m=+b.dataset.m;setPush(false);sfx.click();draw()});
  hooks['s-motores']={leave:()=>setPush(false)};
  draw();
})();

/* ---------- 9 · fusible ---------- */
(function(){
  const CAL=2;let I=.5,blown=false;const svg=$('#fusSvg');
  function draw(){
    const on=!blown&&I>0,hot=I>CAL*.8;
    svg.innerHTML=`${battery(50,120)}<path class="w ${on?'on':''}" d="M50 72 V40 H150"/>
    <g transform="translate(150 22)"><rect x="0" y="0" width="140" height="36" rx="18" fill="rgba(33,96,212,.07)" stroke="${INK}" stroke-width="3"/><rect x="-6" y="-2" width="22" height="40" rx="5" fill="#b9beb6" stroke="${INK}" stroke-width="2.5"/><rect x="124" y="-2" width="22" height="40" rx="5" fill="#b9beb6" stroke="${INK}" stroke-width="2.5"/>
    ${blown?`<path d="M16 18 Q40 8 58 16" stroke="#474e56" stroke-width="3" fill="none"/><path d="M82 20 Q100 28 124 18" stroke="#474e56" stroke-width="3" fill="none"/><circle cx="70" cy="18" r="9" fill="#3a2a20" opacity=".6"/>`:`<path d="M16 18 Q70 ${hot?4:10} 124 18" stroke="${hot?'#ef6a00':'#474e56'}" stroke-width="3" fill="none"/>`}
    ${lbl(70,62,'Fusible '+CAL+' A')}</g>
    <path class="w ${on?'on':''}" d="M290 40 H430 V80"/>${bulb(430,110,'fuL',22,on)}<path class="w ${on?'on':''}" d="M430 138 V200 H50 V168"/>`;
    $('#fusIv').textContent=String(I.toFixed(1)).replace('.',',')+' A';
  }
  const blow=why=>{blown=true;sfx.pop();unlock('fusible');react('zapped','¡Bzzzt!');toast($('#fusToast'),why,'bad');draw();showRepl()};
  function showRepl(){const box=$('#fusRepl');box.style.display='';const o=$('#fusOpts');o.innerHTML='';
    [[.5,'500 mA'],[2,'2 A'],[10,'10 A']].sort(()=>Math.random()-.5).forEach(([v,l])=>{const b=document.createElement('button');b.className='btn';b.style.flex='1';b.textContent=l;b.onclick=()=>{if(v===CAL){blown=false;unlock('calibre');react('cheer','¡Mismo calibre!');I=.5;$('#fusRange').value=5;box.style.display='none';sfx.ok();toast($('#fusToast'),'¡Bien! Mismo calibre que el original','ok');draw()}else{sfx.bad();react('scared','¡Así no!');shake(b);toast($('#fusToast'),v>CAL?'Más calibre: el equipo queda desprotegido':'Con menos calibre se fundirá enseguida','bad')}};o.appendChild(b)})}
  $('#fusRange').oninput=e=>{if(blown){e.target.value=I*10;return}I=e.target.value/10;draw();if(I>CAL)blow('Sobrecarga: se ha superado el calibre de 2 A')};
  $('#fusShort').onclick=()=>{if(blown)return;I=4;draw();blackout();blow('¡Cortocircuito! El hilo se funde al instante')};
  draw();
})();

/* ================= aparatos con cara (varistor y minijuego) ================= */
function face(cx,cy,mood){
  const S=`stroke="${INK}" stroke-width="4.5" stroke-linecap="round" fill="none"`;let e='',m='',b='';
  if(mood==='dead'){e=`<path ${S} d="M${cx-24} ${cy-6}l10 10m0-10-10 10M${cx+14} ${cy-6}l10 10m0-10-10 10"/>`;m=`<path ${S} d="M${cx-14} ${cy+22} l7-5 7 5 7-5 7 5"/>`}
  else if(mood==='happy'){e=`<path ${S} d="M${cx-25} ${cy+2}q6-9 12 0M${cx+13} ${cy+2}q6-9 12 0"/>`;m=`<path d="M${cx-16} ${cy+14}q16 18 32 0z" fill="${INK}"/>`}
  else if(mood==='scared'){e=`<circle cx="${cx-18}" cy="${cy}" r="8" fill="#fff" stroke="${INK}" stroke-width="3.5"/><circle cx="${cx+18}" cy="${cy}" r="8" fill="#fff" stroke="${INK}" stroke-width="3.5"/><circle cx="${cx-18}" cy="${cy+1}" r="3" fill="${INK}"/><circle cx="${cx+18}" cy="${cy+1}" r="3" fill="${INK}"/>`;b=`<path ${S} d="M${cx-28} ${cy-12}l12-6M${cx+28} ${cy-12}l-12-6"/>`;m=`<ellipse cx="${cx}" cy="${cy+24}" rx="7" ry="9" fill="${INK}"/>`}
  else if(mood==='worried'){e=`<circle cx="${cx-18}" cy="${cy}" r="5" fill="${INK}"/><circle cx="${cx+18}" cy="${cy}" r="5" fill="${INK}"/>`;b=`<path ${S} d="M${cx-26} ${cy-10}l12-5M${cx+26} ${cy-10}l-12-5"/>`;m=`<path ${S} d="M${cx-12} ${cy+22}q6-6 12 0t12 0"/>`}
  else{e=`<circle cx="${cx-18}" cy="${cy}" r="5" fill="${INK}"/><circle cx="${cx+18}" cy="${cy}" r="5" fill="${INK}"/>`;m=`<path ${S} d="M${cx-12} ${cy+16}q12 10 24 0"/>`}
  return b+e+m;
}
const DEV={
  tv:{n:'la tele',d:mood=>`<path d="M80 40 60 12M140 40l20-28" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M62 160l-10 20M158 160l10 20" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><rect x="20" y="40" width="180" height="122" rx="20" fill="#dfe3dd" stroke="${INK}" stroke-width="5"/><rect x="36" y="54" width="148" height="94" rx="12" fill="${mood==='dead'?'#4a4f55':'#bfe3f5'}" stroke="${INK}" stroke-width="4"/>${face(110,96,mood)}`},
  plancha:{n:'la plancha',d:mood=>`<path d="M78 82 Q86 40 150 48 Q170 52 166 82" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M78 82 Q86 40 150 48 Q170 52 166 82" fill="none" stroke="#2160d4" stroke-width="5" stroke-linecap="round"/><path d="M24 152 Q26 92 80 80 L176 80 Q198 96 200 152Z" fill="#f4f5f2" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M20 152 H204 V166 H24 Z" fill="${mood==='dead'?'#4a4f55':'#c9cdc6'}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>${face(124,112,mood)}`},
  hervidor:{n:'el hervidor',d:mood=>`<path d="M62 100 32 80 36 104 64 122" fill="#e8ecef" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M158 82 Q206 96 164 146" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M52 168 64 66 Q110 52 156 66 L168 168Z" fill="#e8ecef" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><ellipse cx="110" cy="62" rx="40" ry="9" fill="${DK}"/><rect x="44" y="164" width="132" height="14" rx="5" fill="${mood==='dead'?'#4a4f55':DK}"/>${face(110,116,mood)}`},
  radio:{n:'la radio',d:mood=>`<path d="M150 62 176 14" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><circle cx="176" cy="14" r="5" fill="${INK}"/><rect x="18" y="60" width="184" height="108" rx="18" fill="#f6d65c" stroke="${INK}" stroke-width="5"/><circle cx="66" cy="114" r="32" fill="${mood==='dead'?'#4a4f55':'#fff7d6'}" stroke="${INK}" stroke-width="4"/>${[0,1,2,3,4,5].map(i=>`<circle cx="${66+18*Math.cos(i*1.047)}" cy="${114+18*Math.sin(i*1.047)}" r="3" fill="${INK}"/>`).join('')}<circle cx="66" cy="114" r="3" fill="${INK}"/>${face(150,108,mood)}`}};
const devSVG=(k,mood)=>DEV[k].d(mood);

/* más aparatos con cara (fusible térmico y minijuego) */
Object.assign(DEV,{
  secador:{n:'el secador',d:mood=>`<path d="M98 128 L84 182 Q82 188 90 188 L112 188 Q118 188 118 180 L122 128Z" fill="${DK}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M146 62 L204 50 Q210 50 210 58 L210 112 Q210 120 204 120 L146 108Z" fill="#cfd3cc" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><circle cx="100" cy="86" r="56" fill="${mood==='dead'?'#4a4f55':'#e56b8a'}" stroke="${INK}" stroke-width="5"/>${face(100,84,mood)}`},
  tostadora:{n:'la tostadora',d:mood=>`<rect x="66" y="40" width="34" height="46" rx="8" fill="#e8b46a" stroke="${INK}" stroke-width="4"/><rect x="120" y="40" width="34" height="46" rx="8" fill="#e8b46a" stroke="${INK}" stroke-width="4"/><rect x="26" y="66" width="168" height="104" rx="26" fill="${mood==='dead'?'#4a4f55':'#dfe3dd'}" stroke="${INK}" stroke-width="5"/><rect x="192" y="96" width="16" height="10" rx="3" fill="${DK}"/><rect x="40" y="166" width="140" height="12" rx="5" fill="${DK}"/>${face(110,116,mood)}`},
  cafetera:{n:'la cafetera',d:mood=>`<path d="M40 26 H180 Q188 26 188 34 V176 H40 Z" fill="${mood==='dead'?'#4a4f55':DK}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><rect x="40" y="26" width="148" height="66" rx="10" fill="${mood==='dead'?'#4a4f55':'#f2c200'}" stroke="${INK}" stroke-width="5"/><path d="M70 104 H150 L144 166 Q110 174 76 166Z" fill="#cfe8f3" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M76 136 H144 L142 164 Q110 171 78 164Z" fill="#6b3b1f"/><path d="M150 112 Q170 120 150 146" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><rect x="32" y="172" width="164" height="12" rx="5" fill="${INK}"/>${face(114,60,mood)}`}
});

/* ---------- 10 · fusible térmico ---------- */
(function(){
  const TD={plancha:{n:'Plancha',set:200,fuse:240},cafetera:{n:'Cafetera',set:150,fuse:184},secador:{n:'Secador de pelo',set:100,fuse:130},tostadora:{n:'Tostadora',set:180,fuse:216},hervidor:{n:'Hervidor',set:105,fuse:152}};
  const KIND={uso:'De un solo uso: se funde y hay que cambiarlo por otro idéntico.',auto:'Rearme automático: vuelve a conectar solo cuando se enfría.',man:'Rearme manual: hay que pulsar su botón cuando se ha enfriado.'};
  let dev='plancha',on=false,broken=false,temp=20,fuse='ok',kind='uso',heat=false,t=null;const svg=$('#temSvg');
  const D=()=>TD[dev],TMAX=()=>D().fuse+40,pct=v=>Math.max(0,Math.min(1,(v-20)/(TMAX()-20)));
  const dv=$('#temDev');
  Object.entries(TD).forEach(([k,v])=>{const b=document.createElement('button');b.textContent=v.n;b.dataset.d=k;if(k===dev)b.classList.add('on');b.onclick=()=>{if(k===dev)return;dev=k;on=false;broken=false;temp=20;fuse='ok';heat=false;$$('button',dv).forEach(x=>x.classList.toggle('on',x===b));sfx.click();draw()};dv.appendChild(b)});
  function mood(){if(fuse==='open')return 'happy';if(temp>D().set+12)return 'scared';if(on&&temp>D().set-25)return 'worried';return 'ok'}
  function draw(){
    const d=D(),cur=on&&fuse==='ok'&&heat,W=`class="w ${cur?'on':''}"`,hot=pct(temp);
    const waves=cur?[0,1,2].map(i=>`<path d="M${182+i*20} 86 q-6 -8 0 -16 t0 -16" fill="none" stroke="#ef8400" stroke-width="3" stroke-linecap="round" opacity="${.35+hot*.6}"/>`).join(''):'';
    svg.innerHTML=`<text x="14" y="45" style="font-size:16px;font-weight:800;fill:${INK}">L</text><text x="14" y="176" style="font-size:16px;font-weight:800;fill:${INK}">N</text>${lbl(40,28,'230 V',13,'start')}
      <path ${W} d="M30 40 H86"/>
      <g transform="translate(86 22)"><rect width="78" height="36" rx="8" fill="${broken?'#e0362c':DK}"/><text x="39" y="23" text-anchor="middle" style="fill:#fff;font-size:12px">${broken?'AVERIADO':'termostato'}</text>${lbl(39,52,`corta a ${d.set} °C`,12)}</g>
      <path ${W} d="M164 40 H200"/>
      <g transform="translate(200 24)"><rect width="78" height="32" rx="16" fill="${fuse==='ok'?'#d6d9d3':'#f6c9c5'}" stroke="${INK}" stroke-width="2.5"/><text x="39" y="21" text-anchor="middle" style="fill:${fuse==='ok'?INK:'#8f1d16'};font-size:12px;font-weight:800">${fuse==='ok'?d.fuse+' °C':'ABIERTO'}</text>${lbl(39,50,'fusible térmico',12)}</g>
      <path ${W} d="M278 40 H350 V150 H300"/>
      <path ${W} d="M150 170 H30"/>
      <ellipse cx="225" cy="226" rx="${60+hot*20}" ry="9" fill="#ef8400" opacity="${hot*.55}"/>
      <g transform="translate(150 95) scale(.68)">${devSVG(dev,mood())}</g>${waves}`;
    $('#temFill').style.height=`calc(${pct(temp)*100}% - ${pct(temp)*12}px)`;
    $('#temMkF').style.bottom=`calc(6px + ${pct(d.fuse)*100}% - ${pct(d.fuse)*12}px)`;$('#temMkFt').textContent=d.fuse+' °C';
    $('#temMkS').style.bottom=`calc(6px + ${pct(d.set)*100}% - ${pct(d.set)*12}px)`;$('#temMkSt').textContent=d.set+' °C';
    $('#temVal').textContent=Math.round(temp)+' °C';
    $('#temTitle').textContent=d.n;
    $('#temOn').textContent=on?'Apagar':'Encender';$('#temOn').classList.toggle('main',!on);
    $('#temBreak').textContent=broken?'Reparar termostato':'Averiar termostato';
    $('#temKind').textContent=KIND[kind];
    $('#temData').innerHTML=`Este fusible térmico: <b>${d.fuse} °C · 250 V · 10 A</b>. El termostato normal corta antes, a ${d.set} °C.`;
    const rb=$('#temReset');
    if(fuse==='open'){rb.style.visibility='visible';rb.disabled=kind==='auto';rb.textContent=kind==='uso'?'Cambiar por uno idéntico':kind==='man'?'Pulsar el botón de rearme':'Esperando a que se enfríe…'}
    else rb.style.visibility='hidden';
  }
  function step(){
    const d=D();
    if(on&&fuse==='ok'){if(!broken){if(temp>=d.set)heat=false;else if(temp<=d.set-15)heat=true}else heat=true}else heat=false;
    temp+=heat?(d.fuse-20)/40:-(temp-20)*.04;
    if(fuse==='ok'&&temp>=d.fuse){fuse='open';heat=false;sfx.pop();unlock('termo');react('cheer',`¡${d.n} salvada!`.replace('Secador de pelo salvada','Secador salvado').replace('Hervidor salvada','Hervidor salvado'));toast($('#temToast'),`¡El fusible térmico ha cortado a ${d.fuse} °C!`,'ok')}
    if(fuse==='open'&&kind==='auto'&&temp<d.set-40){fuse='ok';sfx.ok();toast($('#temToast'),'Rearme automático: ya se ha enfriado','ok')}
    draw()}
  hooks['s-temperatura']={enter:()=>{clearInterval(t);t=setInterval(step,120)},leave:()=>clearInterval(t)};
  $('#temOn').onclick=()=>{on=!on;sfx.click();draw()};
  $('#temBreak').onclick=()=>{broken=!broken;sfx.click();if(broken)toast($('#temToast'),'El termostato ya no corta: vigila la temperatura');draw()};
  $('#temReset').onclick=()=>{if(kind==='auto')return;if(kind==='man'&&temp>D().set-40){sfx.bad();toast($('#temToast'),'Espera a que baje la temperatura para rearmar');return}fuse='ok';if(kind==='uso')broken=false;sfx.ok();toast($('#temToast'),kind==='uso'?'Fusible nuevo, idéntico al original':'Rearmado','ok');draw()};
  $$('#temType button').forEach(b=>b.onclick=()=>{$$('#temType button').forEach(x=>x.classList.remove('on'));b.classList.add('on');kind=b.dataset.k;sfx.click();draw()});
  draw();
})();


/* ---------- 11 · varistor ---------- */
(function(){
  let hasVar=true,fuseOk=true,varOk=true,dead=false,busy=false;const svg=$('#varSvg'),wave=$('#varWave');
  function draw(spike=false){
    const on=fuseOk&&!dead;
    let g=`<text x="18" y="56" style="font-size:19px;font-weight:800;fill:${INK}">L</text><text x="18" y="216" style="font-size:19px;font-weight:800;fill:${INK}">N</text>
      <path class="w ${on?'on':''}" d="M40 50 H120"/><g transform="translate(120 34)"><rect width="100" height="32" rx="16" fill="rgba(33,96,212,.07)" stroke="${fuseOk?INK:'#e0362c'}" stroke-width="3"/>${fuseOk?`<line x1="10" y1="16" x2="90" y2="16" stroke="#474e56" stroke-width="2.5"/>`:`<line x1="10" y1="16" x2="38" y2="16" stroke="#474e56" stroke-width="2.5"/><line x1="62" y1="16" x2="90" y2="16" stroke="#474e56" stroke-width="2.5"/>`}${lbl(50,-8,'Fusible',13)}</g>
      <path class="w ${on?'on':''}" d="M220 50 H470"/><path class="w ${on?'on':''}" d="M40 210 H470"/>`;
    if(hasVar)g+=`<path class="w ${spike?'on':''}" d="M290 50 V90"/><g transform="translate(270 90)"><rect width="40" height="80" rx="4" fill="${spike?'#ffe46e':varOk?'#fff':'#f6c9c5'}" stroke="#2160d4" stroke-width="3"/><line x1="-12" y1="92" x2="52" y2="-12" stroke="#2160d4" stroke-width="3"/><line x1="52" y1="-12" x2="52" y2="4" stroke="#2160d4" stroke-width="3"/><text x="62" y="46" style="font-size:17px;font-weight:800;fill:#2160d4">U</text>${lbl(-14,46,'Varistor',13,'end')}</g><path class="w ${spike?'on':''}" d="M290 170 V210"/><circle cx="290" cy="50" r="5" fill="${INK}"/><circle cx="290" cy="210" r="5" fill="${INK}"/>`;
    g+=`<g transform="translate(470 54) scale(.6)">${devSVG('tv',dead?'dead':spike?'scared':on?'ok':'worried')}</g><text x="536" y="186" text-anchor="middle" style="font-size:13px;font-weight:700;fill:${dead?'var(--red)':on?'var(--green)':'#5c636a'}">${dead?'¡QUEMADO!':on?'funcionando':'sin tensión'}</text>`;
    svg.innerHTML=g;$('#varToggle').textContent=hasVar?'Quitar el varistor':'Poner el varistor';
  }
  function drawWave(sp){let d='M0 35';for(let x=0;x<=240;x+=4){const s=sp&&x>110&&x<140?-30*Math.sin((x-110)/30*Math.PI):0;d+=` L${x} ${35+Math.sin(x/12)*12+s}`}wave.innerHTML=`<line x1="0" y1="35" x2="240" y2="35" stroke="#dcdfd8" stroke-width="2"/><path d="${d}" fill="none" stroke="${sp?'var(--red)':'#ef8400'}" stroke-width="2.5"/>${lbl(4,12,'tensión de red',12,'start')}`}
  $('#varSpike').onclick=()=>{if(busy||dead||!fuseOk){toast($('#varToast'),'Primero repara y reinicia');return}busy=true;drawWave(true);sfx.zap();
    if(hasVar){draw(true);setTimeout(()=>{fuseOk=false;varOk=false;sfx.pop();draw();unlock('varistor');react('cheer','¡Escudo activado!');toast($('#varToast'),'El varistor se cortocircuitó y el fusible cortó: equipo a salvo','ok');busy=false},700)}
    else{setTimeout(()=>{dead=true;sfx.pop();unlock('kaboom');react('zapped','¡KABOOM!');flash();shake(svg);draw();toast($('#varToast'),'Sin varistor, el pico llegó al equipo','bad');busy=false},500)}};
  $('#varToggle').onclick=()=>{hasVar=!hasVar;sfx.click();draw()};
  $('#varReset').onclick=()=>{fuseOk=true;varOk=true;dead=false;drawWave(false);sfx.ok();draw()};
  draw();drawWave(false);
})();

/* ---------- 12 · polímetro ---------- */
(function(){
  const comps=[{n:'Fusible A',t:'fus',good:true},{n:'Fusible B',t:'fus',good:false},{n:'Varistor C',t:'var',good:true},{n:'Varistor D',t:'var',good:false}].sort(()=>Math.random()-.5);
  let sel=-1,done={},score=0;const svg=$('#pmSvg');
  function meter(read){return `<rect x="10" y="0" width="200" height="290" rx="26" fill="#f2c200" stroke="${INK}" stroke-width="4"/><rect x="30" y="20" width="160" height="80" rx="8" fill="#c3d1a2" stroke="${INK}" stroke-width="3"/><text x="110" y="78" text-anchor="middle" class="lcd">${read}</text><text x="176" y="40" style="fill:#1e2a10;font-size:15px">Ω</text>
    <circle cx="110" cy="170" r="48" fill="#eef0ec" stroke="${INK}" stroke-width="3"/><rect x="104" y="124" width="12" height="46" rx="5" fill="${DK}" transform="rotate(35 110 170)"/><text x="110" y="240" text-anchor="middle" style="fill:${INK};font-size:13px">continuidad</text><circle cx="70" cy="266" r="9" fill="${INK}"/><circle cx="150" cy="266" r="9" fill="#e0362c" stroke="${INK}" stroke-width="2"/>`}
  svg.innerHTML=meter('');
  function render(){const w=$('#pmComps');w.innerHTML='';comps.forEach((c,i)=>{const b=document.createElement('button');b.className='comp'+(i===sel?' sel':'')+(done[i]!=null?(done[i]?' done-ok':' done-bad'):'');
    b.innerHTML=`<svg viewBox="0 0 90 40" width="90" height="40">${c.t==='fus'?`<rect x="10" y="10" width="70" height="20" rx="10" fill="rgba(33,96,212,.07)" stroke="${INK}" stroke-width="2"/><line x1="16" y1="20" x2="74" y2="20" stroke="#474e56" stroke-width="1.5"/><rect x="4" y="9" width="12" height="22" rx="3" fill="#b9beb6" stroke="${INK}" stroke-width="2"/><rect x="74" y="9" width="12" height="22" rx="3" fill="#b9beb6" stroke="${INK}" stroke-width="2"/>`:`<line x1="38" y1="28" x2="34" y2="40" stroke="#7d848b" stroke-width="2.5"/><line x1="52" y1="28" x2="56" y2="40" stroke="#7d848b" stroke-width="2.5"/><circle cx="45" cy="16" r="15" fill="#2160d4" stroke="${INK}" stroke-width="2"/>`}</svg><b>${c.n}</b><small>${done[i]!=null?(c.good?'estaba bien':'estaba mal'):'sin medir'}</small>`;
    b.onclick=()=>pick(i);w.appendChild(b)});
    const nd=Object.keys(done).length;$('#pmScore').textContent=nd?`Aciertos: ${score} de ${nd}`+(nd===4?(score===4?' · ¡Perfecto!':' · Repasa la regla del pitido'):''):''}
  function pick(i){if(done[i]!=null)return;sel=i;const c=comps[i];const cont=c.t==='fus'?c.good:!c.good;
    svg.innerHTML=meter(cont?'000':'1.');beep(false);if(cont){beep(true);setTimeout(()=>beep(false),900)}
    $('#pmTxt').innerHTML=`Midiendo <b>${c.n}</b>: ${cont?'<b style="color:#c26a00">¡pita! Hay continuidad.</b>':'<b>silencio, marca 1. No hay continuidad.</b>'}`;
    $('#pmOk').disabled=$('#pmBad').disabled=false;render()}
  function answer(saysGood){if(sel<0)return;const c=comps[sel];const right=saysGood===c.good;done[sel]=right;if(right){score++;const p=posOf($('#pmOk'));addPts(20,p.x,p.y-30)}
    (right?sfx.ok:sfx.bad)();toast($('#pmToast'),right?'¡Correcto!':`No: ${c.t==='fus'?'en un fusible, pitar es buena señal':'en un varistor, pitar significa que está estropeado'}`,right?'ok':'bad');
    sel=-1;$('#pmOk').disabled=$('#pmBad').disabled=true;svg.innerHTML=meter('');$('#pmTxt').textContent='Elige otro componente.';render();react(right?'cheer':'scared',right?rnd(OKQ):'¡Ojo con el pitido!');if(Object.keys(done).length===4&&score===4)unlock('pm')}
  $('#pmOk').innerHTML=ic('check')+'Está bien';$('#pmBad').innerHTML=ic('x')+'Está estropeado';
  $('#pmOk').onclick=()=>answer(true);$('#pmBad').onclick=()=>answer(false);
  hooks['s-polimetro']={leave:()=>beep(false)};
  render();
})();

/* ---------- 13 · minijuego: Salva el aparato ---------- */
let gameKey=()=>{};
(function(){
  const over=$('#gOver'),devW=$('#gDevW'),bub=$('#gBub'),msg=$('#gMsg'),bar=$('#gTime i');
  const TH=[{n:'¡Cortocircuito!',s:'spark',k:0},{n:'¡Sobrecarga!',s:'plug',k:0},{n:'¡Se calienta!',s:'flame',k:1},{n:'¡Pico de tensión!',s:'bolt',k:2}];
  const PR=[{n:'Fusible',s:['spark','plug'],why:'El fusible corta las sobrecorrientes: cortocircuitos y sobrecargas.',
      art:`<rect x="8" y="12" width="42" height="16" rx="8" fill="rgba(33,96,212,.08)" stroke="${INK}" stroke-width="2.5"/><line x1="12" y1="20" x2="46" y2="20" stroke="#474e56" stroke-width="2"/><rect x="2" y="10" width="10" height="20" rx="3" fill="#b9beb6" stroke="${INK}" stroke-width="2.5"/><rect x="46" y="10" width="10" height="20" rx="3" fill="#b9beb6" stroke="${INK}" stroke-width="2.5"/>`},
    {n:'Fusible térmico',s:['flame'],why:'El fusible térmico corta cuando hay exceso de temperatura.',
      art:`<line x1="2" y1="20" x2="56" y2="20" stroke="#7d848b" stroke-width="3"/><rect x="15" y="11" width="28" height="18" rx="9" fill="#d6d9d3" stroke="${INK}" stroke-width="2.5"/><text x="29" y="24" text-anchor="middle" style="font-size:10px;font-weight:800;fill:${INK}">T°</text>`},
    {n:'Varistor',s:['bolt'],why:'El varistor se cortocircuita con los picos de tensión y hace saltar el fusible.',
      art:`<line x1="22" y1="26" x2="18" y2="40" stroke="#7d848b" stroke-width="3"/><line x1="36" y1="26" x2="40" y2="40" stroke="#7d848b" stroke-width="3"/><circle cx="29" cy="17" r="15" fill="#2160d4" stroke="${INK}" stroke-width="2.5"/>`}];
  const box=$('#gBtns');
  PR.forEach((p,i)=>{const b=document.createElement('button');b.className='prot';b.dataset.k=i;b.setAttribute('aria-label',`${p.n} (tecla ${i+1})`);
    b.innerHTML=`<kbd>${i+1}</kbd><svg class="art" viewBox="0 0 58 40">${p.art}</svg><span><b>${p.n}</b><span class="sym">${p.s.map(s=>sym(s)).join('')}</span></span>`;b.onclick=()=>act(i);box.appendChild(b)});
  const btns=$$('.prot',box);
  let run=false,lives=3,score=0,lvl=1,combo=0,saves=0,n=0,best=0,curT=null,dev='tv',lock=false,t0=0,limit=9,raf=0,tmo=[];
  try{best=+localStorage.getItem('chispaBest2')||0}catch(e){}
  const heart=f=>`<svg viewBox="0 0 24 24"><path d="M12 20.5s-8-4.8-8-11A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5c0 6.2-8 11-8 11z" fill="${f?'#e0362c':'none'}" stroke="${f?INK:'#b9beb6'}" stroke-width="2" stroke-linejoin="round"/></svg>`;
  const hud=()=>{$('#gLives').innerHTML=[0,1,2].map(i=>heart(i<lives)).join('');$('#gScore').textContent=score;$('#gLvl').textContent=lvl;$('#gBest').textContent=best;$('#gCombo').textContent=combo>=3?`Combo ×${combo>=6?3:2}`:''};
  const later=(f,ms)=>tmo.push(setTimeout(f,ms));
  const clearT=()=>{tmo.forEach(clearTimeout);tmo=[];cancelAnimationFrame(raf)};
  const drawDev=mood=>{devW.innerHTML=`<svg viewBox="0 0 220 190">${devSVG(dev,mood)}</svg>`};
  const legend=`<div style="display:grid;grid-template-columns:repeat(3,auto);gap:10px 26px;align-items:center;font:700 16px var(--font);margin:4px 0 6px">${PR.map(p=>`<span style="display:flex;align-items:center;gap:6px">${p.s.map(s=>sym(s,34)).join('')}<span style="margin-left:4px">→ ${p.n}</span></span>`).join('')}</div>`;
  function screen(title,txt,btn){over.innerHTML=`<h3>${title}</h3><p>${txt}</p>${legend}<button class="btn main" id="gGo" style="height:54px;font-size:19px;padding:0 28px">${btn}</button>`;over.classList.add('show');$('#gGo').onclick=e=>{e.stopPropagation();startG()}}
  function setMsg(h){if(!h){msg.classList.remove('show');return}msg.innerHTML=h;msg.classList.add('show')}
  function startG(){clearT();lives=3;score=0;lvl=1;combo=0;saves=0;n=0;run=true;over.classList.remove('show');hud();sfx.on();quip('¡A salvar aparatos!');later(next,350)}
  function next(){if(!run)return;lock=false;n++;const practice=n<=3;
    dev=rnd(Object.keys(DEV).filter(k=>k!==dev));
    curT=practice?TH[[2,3,0][n-1]]:rnd(TH);
    limit=practice?9:Math.max(1.7,5.2-(lvl-1)*.55);
    drawDev('worried');devW.classList.remove('saved','boom');
    bub.innerHTML=`${sym(curT.s,46)}<span>${curT.n}<small>${practice?'Busca el botón con este dibujo':'¿Qué protección lo salva?'}</small></span>`;
    bub.classList.remove('show');void bub.offsetWidth;bub.classList.add('show');
    btns.forEach(b=>b.classList.remove('hint','wrong'));
    if(practice){btns[curT.k].classList.add('hint');setMsg(`<b>Práctica ${n} de 3.</b> ¡${DEV[dev].n[0].toUpperCase()+DEV[dev].n.slice(1)} tiene un problema! Pulsa el botón con ${sym(curT.s)}`)}
    else setMsg(n===4?'<b>¡Ahora va en serio!</b> Cada vez más rápido.':'');
    if(n===4)later(()=>setMsg(''),1800);
    tone(520,.08,'triangle',.1,780);
    t0=performance.now();cancelAnimationFrame(raf);bar.style.transform='scaleX(1)';bar.style.backgroundColor='#14904c';if(!practice)raf=requestAnimationFrame(tick)}
  function tick(now){if(!run||lock)return;const el=(now-t0)/1000,rem=Math.max(0,limit-el),f=rem/limit;
    bar.style.transform=`scaleX(${f})`;bar.style.backgroundColor=f>.55?'#14904c':f>.28?'#f2c200':'#e0362c';
    const amp=RM?0:(1-f)*5;const sv=$('svg',devW);if(sv)sv.style.transform=`translate(${(Math.random()-.5)*amp}px,${(Math.random()-.5)*amp}px)`;
    if(f<.4&&!devW._sc){devW._sc=1;drawDev('scared')}else if(f>=.4)devW._sc=0;
    if(rem<=0){fail(null);return}
    raf=requestAnimationFrame(tick)}
  function act(k){if(!run||lock||!curT)return;const practice=n<=3;
    if(curT.k===k){lock=true;cancelAnimationFrame(raf);const b=btns[k];b.classList.remove('hint');
      const a=posOf($('.art',b)),d=posOf(devW);const fly=document.createElement('div');fly.className='flyP';fly.innerHTML=`<svg viewBox="0 0 58 40" width="58" height="40">${PR[k].art}</svg>`;fly.style.left=(a.x-29)+'px';fly.style.top=(a.y-20)+'px';stage.appendChild(fly);
      requestAnimationFrame(()=>requestAnimationFrame(()=>{fly.style.transform=`translate(${d.x-a.x}px,${d.y-a.y}px) scale(1.3)`;fly.style.opacity='0'}));
      later(()=>{fly.remove();devW._sc=0;drawDev('happy');devW.classList.remove('saved');void devW.offsetWidth;devW.classList.add('saved');bar.style.transform='scaleX(1)';
        combo++;saves++;const mult=combo>=6?3:combo>=3?2:1;const rem=practice?limit/2:Math.max(0,limit-(performance.now()-t0)/1000);const gain=Math.round((10+rem*2)*mult);score+=gain;
        addPts(gain,d.x,d.y-90);burst(d.x,d.y-20,['#14904c','#f2c200','#2160d4'],14,90);sfx.ok();
        setMsg(practice?`<b>¡Salvado!</b> ${PR[k].why}`:'');
        if(!practice&&saves>3&&(saves-3)%5===0){lvl++;quip(`¡Nivel ${lvl}! Más rápido`,1300)}else if(combo===3||combo===6)quip(`¡Combo ×${combo>=6?3:2}!`,1100);
        if(score>=100)unlock('juego');hud();later(next,practice?1500:750)},340)}
    else if(practice){const b=btns[k];b.classList.remove('wrong');void b.offsetWidth;b.classList.add('wrong');sfx.bad();quip('¡Ese no! Busca el mismo dibujo',1300)}
    else fail(k)}
  function fail(k){lock=true;cancelAnimationFrame(raf);devW._sc=0;drawDev('dead');devW.classList.remove('boom');void devW.offsetWidth;devW.classList.add('boom');
    if(k!=null){const b=btns[k];b.classList.add('wrong')}
    flash();sfx.pop();lives--;combo=0;const p=PR[curT.k];react('zapped',k==null?'¡Demasiado lento!':rnd(BADQ),1100);
    const d=posOf(devW);burst(d.x,d.y,['#15181c','#5c636a','#ef8400'],16,100);
    setMsg(`<b>${k==null?'¡Se acabó el tiempo!':'¡Esa no era!'}</b> Para ${sym(curT.s)} hacía falta el <b>${p.n.toLowerCase()}</b>.`);
    bar.style.transform='scaleX(0)';hud();
    later(()=>{btns.forEach(b=>b.classList.remove('wrong'));lives>0?next():end()},1700)}
  function end(){run=false;clearT();setMsg('');bub.classList.remove('show');const rec=score>best&&score>0;best=Math.max(best,score);try{localStorage.setItem('chispaBest2',best)}catch(e){}hud();
    screen(rec?'¡Nuevo récord!':'¡Se acabaron las vidas!',`Has salvado <b>${saves}</b> aparato${saves===1?'':'s'} y conseguido <b>${score} puntos</b>. Recuerda la regla:`,'Jugar otra vez');
    react(score>=100?'cheer':'think',score>=100?'¡Brutal!':'¡Otra, otra!',1600);if(rec)burst(640,300,null,24,140)}
  gameKey=act;
  hooks['s-juego']={leave:()=>{if(run){run=false;clearT();setMsg('');bub.classList.remove('show');screen('Pausado','Vuelve cuando quieras.','Empezar de nuevo')}}};
  drawDev('ok');bar.style.transform='scaleX(1)';
  screen('¿Preparado?','Un aparato tiene un problema y te muestra un dibujo. Pulsa la protección que tiene <b>ese mismo dibujo</b> antes de que se acabe el tiempo. Empiezas con 3 rondas de práctica sin prisa.','Jugar');hud();
})();

/* ---------- 14 · quiz ---------- */
const QS=[
 ['Un final de carrera:',['Funciona como un interruptor.','Es un elemento que se acciona manualmente.','Es un elemento que lo acciona el propio equipo.','No puede funcionar como un pulsador.'],2,'Se monta en partes móviles y lo acciona el propio equipo, como la puerta del microondas.'],
 ['Un pulsador DPST tiene:',['Un polo, doble vía.','Un polo, una vía.','Dos polos, dos vías.','Doble polo, una vía.'],3,'D = double (doble) polo · S = single (una) vía.'],
 ['En un conmutador SP4T hay:',['Cuatro polos, una vía.','Un polo, cuatro vías.','Cuatro polos, dos vías.','Dos polos, cuatro vías.'],1,'SP = un polo; 4T = cuatro vías.'],
 ['La corriente de corte de un elemento de conmutación define:',['El número de polos y vías que tiene.','El tipo de accionamiento.','La intensidad máxima con la que puede trabajar.','La tensión máxima con la que puede trabajar.'],2,'Es la corriente máxima que pueden soportar sus contactos sin destruirse.'],
 ['La protección contra sobrecorrientes en un equipo:',['Evita que se estropee por una tensión elevada.','Evita que el equipo se averíe por una intensidad elevada.','Se realiza con un varistor.','Se realiza con un fusible térmico.'],1,'Sobrecorriente = intensidad elevada. Se protege con fusibles.'],
 ['El fusible se utiliza para proteger al equipo contra:',['Sobrecorrientes.','Un exceso de temperatura.','Incendios.','Sobretensiones.'],0,'Protege contra cortocircuitos y sobrecargas.'],
 ['Para proteger un equipo contra un exceso de temperatura se utiliza:',['Un ventilador.','Un fusible.','Un fusible térmico.','Un varistor.'],2,'El termofusible se dispara al superar su temperatura.'],
 ['Un cortocircuito produce:',['Una sobretensión.','Una sobrecorriente.','Un exceso de temperatura.','Un enfriamiento excesivo del equipo.'],1,'La unión directa de dos conductores provoca una corriente enorme.'],
 ['El calibre de un fusible es:',['El valor en voltios.','El diámetro del cartucho.','El valor en amperios que es capaz de soportar antes de fundirse.','La sección del hilo interno.'],2,'Se indica en A o mA y va impreso en el cartucho.'],
 ['¿Qué componente recibe el nombre de VCR?',['Un fusible térmico.','Un varistor.','Un termostato de seguridad.','Un fusible de cristal.'],1,'VCR: resistencia dependiente de la tensión, es decir, el varistor.'],
 ['¿Qué es más habitual que falle en un circuito eléctrico?',['Fusible.','Varistor.','Resistencia.','Varistor térmico.'],0,'Es poco habitual que el varistor sea la causa; el fusible es lo primero que se funde.'],
 ['¿Cómo se comprueba si un varistor tiene que ser sustituido?',['Midiendo su valor óhmico.','Midiendo su continuidad: si emite sonido, está estropeado.','Midiendo su continuidad: si emite sonido, está bien.','Midiendo su voltaje.'],1,'Al revés que el fusible: si el varistor pita, está mal.']];
const QTIME=20;
let qi=-1,qres=[],qPts=0,streak=0,bestStreak=0,qT=null,qLeft=0;
function qReset(){qi=-1;qres=[];qPts=0;streak=0;bestStreak=0;clearInterval(qT)}
function qRender(){
  clearInterval(qT);
  $('#qbar').innerHTML=QS.map((_,i)=>`<i class="${qres[i]===true?'ok':qres[i]===false?'bad':i===qi?'cur':''}"></i>`).join('');
  const w=$('#qWrap');
  if(qi<0){w.innerHTML=`<div style="margin:auto 0;display:flex;flex-direction:column;align-items:flex-start;gap:16px"><h2>Test final</h2><p class="lead" style="margin:0;font-size:21px">12 preguntas, <b>${QTIME} segundos</b> cada una. Cuanto más rápido respondas, más puntos. Con 3 aciertos seguidos, los puntos valen el doble.</p><button class="btn main" id="qGo" style="height:56px;font-size:20px;padding:0 30px">Empezar el test</button></div>`;
    $('#qGo').onclick=()=>{qi=0;sfx.on();qRender()};return}
  if(qi>=QS.length){const s=qres.filter(Boolean).length;
    w.innerHTML=`<div style="display:flex;flex-direction:column;align-items:flex-start;gap:10px;margin-top:16px"><div class="score">${s}/12</div><p class="lead" style="font-size:21px;margin:0"><b>${qPts}</b> puntos en el test · mejor racha: <b>${bestStreak}</b></p><p class="lead" style="font-size:21px;margin:0 0 10px">${s===12?'¡Pleno! Eres un crack de las protecciones.':s>=9?'¡Muy bien! Dominas la unidad.':s>=6?'¡Aprobado! Repasa las que fallaste.':'Toca repasar un poco. ¡Tú puedes!'}</p><div style="display:flex;gap:10px"><button class="btn" id="qAgain">${ic('again')}Repetir el test</button><button class="btn main" id="qEnd">Terminar${ic('arrow')}</button></div></div>`;
    $('#qAgain').onclick=()=>{qReset();qRender()};$('#qEnd').onclick=()=>go(cur+1);
    if(s===12)unlock('pleno');if(s>=9){confetti();react('cheer','¡Qué nivel!',2000)}else react('think','¡A repasar!',1600);return}
  const [q,o,a,e]=QS[qi];
  w.innerHTML=`<div class="qmeta"><span>Pregunta ${qi+1} de 12</span><span class="st">${streak>=2?'Racha ×'+streak:''}</span><span class="pp" id="qPp">${qPts} pts</span></div><div class="qtime"><i id="qTi"></i></div><div class="q">${q}</div><div class="opts">${o.map((t,i)=>`<button class="opt" data-i="${i}"><span class="l">${'abcd'[i]}</span><span>${t}</span></button>`).join('')}</div><div class="expl" id="qExpl"></div><div style="margin-top:auto;display:flex;justify-content:flex-end"><button class="btn main" id="qNext" style="visibility:hidden">${qi===11?'Ver resultado':'Siguiente pregunta'}${ic('arrow')}</button></div>`;
  let answered=false;
  function answer(i,btn){if(answered)return;answered=true;clearInterval(qT);const ok=i===a;qres[qi]=ok;
    $$('.opt',w).forEach(x=>{x.disabled=true;if(+x.dataset.i===a)x.classList.add('ok')});if(btn&&!ok)btn.classList.add('bad');
    const ex=$('#qExpl');ex.className='expl show'+(ok?'':' bad');
    if(ok){streak++;bestStreak=Math.max(bestStreak,streak);const mult=streak>=3?2:1,gain=Math.round(50+qLeft*5)*mult;qPts+=gain;$('#qPp').textContent=`${qPts} pts`;const p=posOf(btn);addPts(gain,p.x,p.y-20);sfx.ok();
      react('cheer',streak>=3?`¡Racha ×${streak}! Puntos dobles`:rnd(OKQ),1100);if(streak===5)unlock('racha');
      ex.innerHTML=`<b>¡Correcto! +${gain}</b>${mult>1?' (×2 por racha)':''} · ${e}`}
    else{streak=0;sfx.bad();react('scared',i<0?'¡Tiempo!':rnd(BADQ),1100);ex.innerHTML=(i<0?'<b>¡Se acabó el tiempo!</b> ':'<b>Casi…</b> ')+e}
    $('#qNext').style.visibility='visible';$('#qbar').children[qi].className=ok?'ok':'bad'}
  $$('.opt',w).forEach(b=>b.onclick=()=>answer(+b.dataset.i,b));
  $('#qNext').onclick=()=>{qi++;sfx.click();qRender()};
  qLeft=QTIME;const ti=$('#qTi');let lastSec=QTIME;
  qT=setInterval(()=>{qLeft=Math.max(0,qLeft-.1);ti.style.transform=`scaleX(${qLeft/QTIME})`;if(qLeft<=5){ti.classList.add('low');const sec=Math.ceil(qLeft);if(sec<lastSec){lastSec=sec;tone(1200,.04,'square',.05)}}if(qLeft<=0)answer(-1,null)},100);
}
hooks['s-quiz']={enter:()=>{if(qi>=QS.length)qReset();qRender()},leave:()=>clearInterval(qT)};
qRender();

/* ---------- 15 · final ---------- */
const RANKS=[[0,'Aprendiz de chispas'],[400,'Técnico en prácticas'],[900,'Electricista pro'],[1500,'Maestro del voltio']];
hooks['s-final']={enter:()=>{const s=qres.filter(Boolean).length;const rank=RANKS.filter(r=>PTS>=r[0]).pop()[1];
  $('#finScore').innerHTML=`${qi>=QS.length?`<span>Test: <b>${s}/12</b></span>·`:''}<span>Puntos: <b>${PTS}</b></span>·<span>Logros: <b>${got.size}/${Object.keys(ACH).length}</b></span><span class="rank">${rank}</span>`;
  renderAch($('#finAch'));setTimeout(confetti,400)}};
$('#again').onclick=()=>{qReset();go(0)};

/* ---------- confeti ---------- */
function confetti(){if(RM)return;const c=$('#confetti'),x=c.getContext('2d');const P=Array.from({length:140},()=>({x:640+(Math.random()-.5)*300,y:360,vx:(Math.random()-.5)*16,vy:-Math.random()*16-4,r:Math.random()*6+4,c:['#f2c200','#e0362c','#14904c','#2160d4','#15181c'][Math.random()*5|0],a:Math.random()*6}));let f=0;
  (function fr(){x.clearRect(0,0,1280,720);P.forEach(p=>{p.vy+=.45;p.x+=p.vx;p.y+=p.vy;p.a+=.2;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=p.c;x.fillRect(-p.r/2,-p.r/4,p.r,p.r/2);x.restore()});if(++f<150)requestAnimationFrame(fr);else x.clearRect(0,0,1280,720)})();sfx.ok()}

/* ---------- arranque ---------- */
setCaption(TEXTS.v00);
$('#counter').textContent=`1/${N}`;
requestAnimationFrame(()=>drawWire(0,INK));
})();
