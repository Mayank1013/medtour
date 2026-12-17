/* ---------- motion: each chapter assembles once, then holds still; every action shows what changed ---------- */
const Motion=(()=>{
const OUT='cubic-bezier(.2,.75,.2,1)',POP='cubic-bezier(.3,1.4,.5,1)',TEMPO=.72,root=document.documentElement;
const prefersLess=matchMedia('(prefers-reduced-motion: reduce)').matches;
const q=s=>typeof s==='string'?[...document.querySelectorAll(s)]:[].concat(s).filter(Boolean);

/* an entrance starts a little off and ends exactly where the layout put it. With motion off, only a short fade stays */
function from(els,frame,{at=0,each=0,dur=560,ease:easing=OUT,pseudo}={}){
 if(calm&&pseudo)return;
 q(els).forEach((el,i)=>{const o={duration:calm?240:dur,delay:calm?Math.min(at,300)*.5+Math.min(i*each,180):(at+i*each)*TEMPO,easing:calm?'linear':easing,fill:'backwards'};
  if(pseudo)o.pseudoElement=pseudo;
  el.animate([{...(calm?{opacity:0}:frame),offset:0}],o)})}
const fade=(e,o)=>from(e,{opacity:0},o),rise=(e,o)=>from(e,{opacity:0,translate:'0 9px'},o),slide=(e,o)=>from(e,{opacity:0,translate:'-10px 0'},o);
/* a piece of the model being set down on its base */
const drop=(e,o)=>from(e,{opacity:0,translate:'0 -18px'},{dur:600,...o});
const pop=(e,o)=>from(e,{opacity:0,scale:'.55'},{ease:POP,...o});
const grow=(e,axis,o)=>{if(!calm)from(e,{scale:axis==='x'?'0 1':'1 0'},o)};
/* lists whose items are two cells each (term and value) arrive row by row */
const rows=(sel,cols,at,each)=>q(sel).forEach((el,i)=>rise(el,{at:at+Math.floor(i/cols)*each}));
function draw(els,{at=0,each=0,dur=800}={}){
 if(calm)return fade(els,{at,each});
 q(els).forEach((p,i)=>p.animate([{strokeDasharray:'1 1',strokeDashoffset:1},{strokeDasharray:'1 1',strokeDashoffset:0}],{duration:dur,delay:(at+i*each)*TEMPO,easing:OUT,fill:'backwards'}))}

/* only figures the deck works out count up (break-even, the family's total, the bill split, the forecast).
   Quoted facts and commitments just arrive, so nothing on screen is ever briefly wrong about them */
const running=new WeakMap();
function count(els,{at=0,each=0,dur=900,start=0}={}){
 if(calm)return;
 q(els).forEach((el,i)=>{
  const node=[...el.childNodes].find(n=>n.nodeType===3&&/\d/.test(n.nodeValue));if(!node)return;
  const text=running.get(node)?.text??node.nodeValue,m=text.match(/\d[\d,]*(\.\d+)?/);if(!m)return;
  const dp=m[1]?m[1].length-1:0,group=m[0].includes(','),end=+m[0].replace(/,/g,''),mine={text};
  const show=v=>text.slice(0,m.index)+(group?v.toLocaleString('en-US',{minimumFractionDigits:dp,maximumFractionDigits:dp}):v.toFixed(dp))+text.slice(m.index+m[0].length);
  running.set(node,mine);node.nodeValue=show(start);const t0=performance.now()+(at+i*each)*TEMPO;
  const step=now=>{if(running.get(node)!==mine)return;const k=ease((now-t0)/dur);
   node.nodeValue=k<1?show(start+(end-start)*k):text;
   if(k<1)requestAnimationFrame(step);else running.delete(node)};
  requestAnimationFrame(step)})}

/* headlines read as a set-up, then the point */
function punch(h){
 const lead=h?.firstElementChild;if(!lead||h.querySelector('.p'))return;
 const rest=[];for(let n=lead.nextSibling;n;n=n.nextSibling)rest.push(n);if(!rest.length)return;
 const i=document.createElement('i');i.className='p';i.append(...rest);h.append(i)}

/* ---------- the journey's choreography: each piece says how it arrives (data-k) and when (data-t, ms) ---------- */
const BOUNCE='cubic-bezier(.34,1.4,.5,1)',GLIDE='cubic-bezier(.35,.05,.3,1)';
const clip=(a,b,lift)=>[{clipPath:`inset(${a})`,translate:lift||'0 0',offset:0},{clipPath:`inset(${b})`,translate:'0 0',offset:1}];
const at=(x,y)=>`${x}px ${y}px`;
/* kind: how long, what easing, and where it starts (x,y is the distance it travels) */
const MOVES={
 drop:[640,BOUNCE,()=>[{opacity:0,translate:'0 -36px',offset:0},{opacity:1,offset:.35}]],
 rise:[780,OUT,()=>clip('100% -30% -30% -30%','-30% -30% -30% -30%','0 18px')],
 pop:[540,BOUNCE,()=>[{opacity:0,scale:'.2',offset:0},{opacity:1,offset:.3}]],
 grow:[700,BOUNCE,()=>[{opacity:0,scale:'0',offset:0},{opacity:1,offset:.25}]],
 move:[900,OUT,(x,y)=>[{opacity:0,translate:at(x,y),offset:0},{opacity:1,offset:.25}]],
 walk:[1100,GLIDE,(x,y)=>[{opacity:0,translate:at(x,y),offset:0},{opacity:1,offset:.15}]],
 land:[1900,'cubic-bezier(.22,.55,.3,1)',(x,y)=>[{opacity:0,translate:at(x,y),offset:0},{opacity:1,offset:.18},{translate:at(x*.13,y*.05),offset:.74}]],
 summon:[750,BOUNCE,(x,y)=>[{opacity:0,translate:at(x,y),scale:'.12',offset:0},{opacity:1,offset:.3}]],
 raise:[620,BOUNCE,()=>[{opacity:0,translate:'0 40px',offset:0},{opacity:1,offset:.35}]],
 slam:[540,'ease-in',()=>[{opacity:0,scale:'2.3',offset:0},{opacity:1,scale:'.9',offset:.6},{scale:'1.08',offset:.82}]],
 flip:[600,OUT,()=>[{scale:'1 0',offset:0},{scale:'1 1.18',offset:.7}]],
 sweep:[440,OUT,()=>[{scale:'0 1',offset:0}]],
 fade:[520,'ease-out',()=>[{opacity:0,offset:0}]],
 light:[540,'linear',()=>[{opacity:0,offset:0},{opacity:1,offset:.55},{opacity:.4,offset:.76}]],
 wipe:[700,OUT,()=>clip('-40% 100% -40% -10%','-40% -10% -40% -10%')],
 print:[950,OUT,()=>clip('100% -10% -10% -10%','-10% -10% -10% -10%')],
 draw:[400,OUT,()=>[{strokeDasharray:'1 1',strokeDashoffset:1,offset:0},{strokeDasharray:'1 1',strokeDashoffset:0,offset:1}]],
 li:[480,OUT,()=>[{opacity:0,translate:'-16px 0',offset:0}]],
 say:[520,BOUNCE,()=>[{opacity:0,translate:'0 14px',scale:'.92',offset:0},{opacity:1,offset:.4}]],
 word:[760,OUT,()=>[{opacity:0,translate:'0 .45em',filter:'blur(8px)',offset:0}]],
 /* passing touches: invisible at rest, so they only exist while they play */
 ping:[1300,'linear',()=>[{opacity:0,translate:'0 10px',offset:0},{opacity:1,translate:'0 0',offset:.18},{opacity:1,offset:.76},{opacity:0,translate:'0 -12px',offset:1}]],
 send:[1700,'ease-in-out',(x,y)=>[{opacity:0,translate:'0 0',offset:0},{opacity:1,offset:.14},{opacity:1,translate:at(x*.45,y*.72),offset:.55},{opacity:0,translate:at(x,y),offset:1}]],
 float:[1900,'ease-out',(x,y)=>[{opacity:0,translate:'0 0',offset:0},{opacity:.95,offset:.22},{opacity:0,translate:at(x,y),offset:1}]]};
const PASSING=['ping','send','float'];
function play(root,{base=0,only='[data-k]'}={}){
 if(!root)return;
 if(only==='[data-k]')Sound.hush();
 root.querySelectorAll(only).forEach(el=>{
  if(el.closest('.leaving'))return;
  const k=el.dataset.k,m=MOVES[k];if(!m)return;
  if(calm){if(!PASSING.includes(k)&&(el.classList.contains('it')||!el.closest('.it')))el.animate([{opacity:0,offset:0}],{duration:260,fill:'backwards'});return}
  const [dur,easing,frames]=m,[x,y]=(el.dataset.f||'0,0').split(',').map(Number),delay=base+Number(el.dataset.t||0),duration=Number(el.dataset.d)||dur;
  el.animate(frames(x,y),{duration,delay,easing,fill:PASSING.includes(k)?'none':'backwards'});
  if(el.dataset.v)Sound.feel(el.dataset.v,delay+80);
  if(el.dataset.s)Sound.cue(el.dataset.s,delay+(k==='land'||k==='walk'?0:80));
  if(k==='walk')stride(el,delay,duration)})}
/* legs swing and the body bobs for as long as someone is on the way */
function stride(el,delay,duration){
 const beat=250,steps=Math.max(2,Math.round(duration/beat)),swing=(deg)=>[0,deg,0,-deg,0].map(d=>({rotate:`${d}deg`}));
 el.querySelectorAll('.leg').forEach(l=>l.animate(swing(l.classList.contains('a')?26:-26),{duration:beat*2,delay,iterations:steps/2}));
 el.querySelectorAll('.gait').forEach(g=>g.animate([{translate:'0 0'},{translate:'0 -3.5px'},{translate:'0 0'}],{duration:beat,delay,iterations:steps}))}
/* the last scene lifts off while the next one is being set down */
function leave(svg){
 if(calm||document.hidden){svg.remove();return}
 svg.classList.add('leaving');svg.setAttribute('aria-hidden','true');svg.querySelector('.plinth')?.remove();
 svg.querySelectorAll('.it').forEach((el,i)=>el.animate([{opacity:0,translate:'0 -30px',offset:1}],{duration:230,delay:Math.min(i*14,130),easing:'ease-in',fill:'forwards'}));
 setTimeout(()=>svg.remove(),400)}

const SCENES={
 problem(){pop('.q',{at:160,each:70});draw('#q-lines path',{at:420,each:90});pop('#q-lines .dot',{at:1150});rise('.answer',{at:800});
  slide('.who .ticks li',{at:420,each:90});fade('.towers b, .towers span',{at:500,each:70})},
 product(){rows('#quotes>*',4,200,65);
  slide('.path li',{at:300,each:140});grow(q('.path li:not(:last-child)'),'y',{at:420,each:140,dur:300,pseudo:'::after'});
  slide('.nevers li',{at:800,each:100});rise('#verdict',{at:1000})},
 stay(){from('.hub',{opacity:0,scale:'.86'},{at:120,dur:700});fade('#o-lines .halo',{at:520});pop('.spoke>i',{at:320,each:100});fade('.spoke p',{at:420,each:100});
  draw('#o-lines path',{at:520,each:90,dur:650});pop('#o-lines .end',{at:1000,each:90});
  rise('.nights li',{at:850,each:130});count('#fam-total',{at:300,dur:1000});rows('#fam-cost>*',2,350,90);rows('.sens tbody tr',1,800,120)},
 story(){slide('#stops li',{at:120,each:70});fade('.where span',{at:600});pop('#walker',{at:700});from('#art .plinth',{opacity:0,translate:'0 34px',scale:'1'},{at:80,dur:850});play($('story'),{base:420});rise('#tale-text .when, #tale-text .say, .tale>.rule-line, .tale-nav',{at:250,each:90});rise('.tally>*',{at:600,each:120})},
 market(){count('.dots .huge',{at:150});slide('.bars li',{at:250,each:60});
  rows('.why>*',2,350,120);rise('.firsts>*',{at:650,each:110})},
 edge(){from('.wheelbox .core',{opacity:0,scale:'.8'},{at:100,dur:800});fade('.wheelbox .c1, .wheelbox .c2',{at:550,each:220});
  q('.wheelbox .node').forEach((n,i)=>pop(n,{at:[180,620,1100,1650][i],dur:600}));fade('.wheelbox g[fill="none"] path',{at:500,each:320});fade('.wheelbox .mark',{at:1500});
  rise('.pair .big',{at:400,each:150});rows('.today>*',2,450,100);rise('.wedge',{at:1000})},
 model(){grow('.col i','y',{at:300,each:280,dur:750});count('.fc b',{at:300,each:280,dur:750});fade('.fc span',{at:350,each:280});
  q('#heat button').forEach((c,i)=>pop(c,{at:450+(Math.floor(i/4)+i%4)*75,dur:460}));rise('.tiers>div',{at:800,each:120});rise('#m-be',{at:1400})},
 first(){q('.phase').forEach((p,k)=>{const at=180+k*430;rise(p.querySelector('h3'),{at});slide([...p.querySelectorAll('li')],{at:at+80,each:60});rise(p.querySelector('.pass'),{at:at+300})});
  grow('.range i','x',{at:700,dur:800});from('.range u',{opacity:0,translate:'0 -9px'},{at:1100,each:160});fade('.range span',{at:1350,each:120});
  pop('.chan li>span',{at:500,each:120});slide('.chan li p',{at:560,each:120})},
 numbers(){rise('.controls .ctl, .controls .switch',{at:150,each:70});count('#s-low, #s-keep, #s-be, #s-end',{at:250,each:90,dur:850});rise('.years>div',{at:700,each:110});pop('#plot circle',{at:1300,each:150})},
 risks(){from('.bubble',{opacity:0,scale:'.3',translate:'0 -16px'},{at:250,each:110,ease:POP});slide('.stops li',{at:500,each:120});
  rise('#risk-card>*',{at:350,each:60})},
 plan(){pop('.pin',{at:320,each:330});rise('.gate .money',{at:380,each:250});rise('.founder>*',{at:550,each:90});slide('.seats li',{at:750,each:100});slide('.miles li',{at:600,each:120})},
 ask(){rise('#ask .deal .huge, #ask .peach .big',{at:200,each:120});slide('.checks label',{at:350,each:90});rise('.release',{at:850});fade('.cover em',{at:450,each:150});
  rows('#ask .uses>*',2,500,80);rise('.three>div',{at:700,each:130});slide('#ask .ticks li',{at:800,each:110});rise('.close',{at:1200})}};

function enter(id){
 if(id==='open')return;
 const h=$(id).querySelector('h1');punch(h);rise(h,{dur:600});
 from(h.querySelector('.p'),{opacity:0,filter:'blur(7px)'},{at:300,dur:750});
 SCENES[id]?.()}

/* chapter to chapter: the old page lets go quickly, the new one arrives from the side you are heading to */
let leaving=null;
function turn(old,next,dir){
 leaving?.cancel();leaving=null;
 if(!old||old===next)return;
 next.animate([{opacity:0,offset:0}],{duration:calm?220:360,delay:calm?60:110,easing:'ease-out',fill:'backwards'});
 if(!calm)next.querySelector('.wrap')?.animate([{translate:`${dir*26}px 0`,offset:0}],{duration:700,delay:110,easing:OUT,fill:'backwards'});
 old.classList.add('on','leaving');
 const a=leaving=old.animate([{opacity:1},{opacity:0}],{duration:calm?90:120,fill:'forwards'});
 a.onfinish=()=>{if(old.classList.contains('leaving'))old.classList.remove('on','leaving');a.cancel()};
 rise('#next-q',{dur:420})}

/* what an action changes, moves */
const act={
 step(){play($('story'),{base:160});rise('#tale-text .when, #tale-text .say, .tale>.rule-line',{each:80,dur:460});
  if(!calm)$('walker').animate([{translate:'0 0'},{translate:'0 -12px',offset:.45},{translate:'0 0'}],{duration:720,easing:'ease-in-out'})},
 /* she walks over to the hospital just chosen, which gives a small hop */
 pick(x,y){Sound.play('steps');rise('#t-total, #t-lines, #t-get',{each:40,dur:420});if(calm)return;
  const girl=document.querySelector('#art .art-svg:not(.leaving) .girl');
  if(girl){girl.animate([{translate:`${x}px ${y}px`,offset:0}],{duration:900,easing:GLIDE,fill:'backwards'});stride(girl,0,900)}
  q('#art .art-svg:not(.leaving) .pick.on [data-k="rise"]').forEach(el=>el.animate([{translate:'0 0'},{translate:'0 -16px',offset:.4},{translate:'0 0'}],{duration:520,easing:'ease-in-out'}));
  from('#art .art-svg:not(.leaving) .pick.on [data-tag]',{opacity:0,scale:'.4'},{dur:520,ease:BOUNCE})},
 again(){play($('story'),{only:'[data-again], #prop .voice.late'});rise('#t-total, #t-lines',{each:40,dur:420})},
 money(id,start,wait=0){count($(id),{start,at:wait/TEMPO,dur:950})},
 leave,still:()=>calm,
 worry(){rise('#q-answer',{dur:420});draw('#q-lines path.on',{dur:600})},
 stage(){rise('#quotes .past, #verdict',{each:50,dur:420})},
 hospital(){if(!calm)from('#quotes .on',{backgroundColor:'rgba(255,255,255,0)'},{dur:450})},
 family(before){from('.hub',{scale:'.95',opacity:.4},{dur:450});rise('.spoke p span',{each:50,dur:420});draw('#o-lines path',{each:45,dur:550});rise('.nights li',{each:55,dur:380});
  count('#fam-total',{start:before,dur:600});rise('#fam-cost>*',{dur:380})},
 heat(){rise('#m-keep, .fc b, #m-be',{each:45,dur:420});pop('#heat [aria-pressed="true"]',{dur:420})},
 cash(){rise('#h-numbers .p, #s-low, #s-keep, #s-be, #s-end, .years>div',{each:35,dur:420})},
 risk(){rise('#risk-card>*',{each:40,dur:420})},
 release(go){pop('.release .lock',{dur:450});rise('#release',{dur:380});
  if(go&&!calm)$('deal').animate([{boxShadow:'0 0 0 0 #d5652caa'},{boxShadow:'0 0 0 22px #d5652c00'}],{duration:1100,easing:OUT})}};

/* a white pill that slides to the chosen option, and a soft bar that follows the chapter in the side menu */
function follow(box,selector,mark){
 const place=()=>{const on=box.querySelector(selector);if(!on||!on.offsetWidth)return;
  const first=!mark.style.width;if(first)mark.style.transition='none';
  Object.assign(mark.style,{width:on.offsetWidth+'px',height:on.offsetHeight+'px',translate:`${on.offsetLeft}px ${on.offsetTop}px`});
  if(first){void mark.offsetWidth;mark.style.transition=''}};
 box.prepend(mark);
 new ResizeObserver(place).observe(box);
 new MutationObserver(place).observe(box,{subtree:true,attributes:true,attributeFilter:['aria-pressed','aria-current']})}

function set(on){calm=!on;root.classList.toggle('still',calm)}
function init(replay){
 let choice=null;try{choice=localStorage.getItem('medtour-motion')}catch(e){}
 set(!prefersLess||choice==='on');
 q('.seg').forEach(seg=>follow(seg,'[aria-pressed="true"]',Object.assign(document.createElement('u'),{className:'thumb'})));
 follow($('chapters'),'[aria-current]',Object.assign(document.createElement('u'),{className:'here'}));
 const b=$('motion'),here=$('motion-here');
 if(prefersLess){b.hidden=false;
  const label=()=>{b.setAttribute('aria-pressed',!calm);b.querySelector('span').textContent=calm?'Play animations':'Stop animations';here.hidden=!calm};
  b.onclick=()=>{set(calm);try{localStorage.setItem('medtour-motion',calm?'off':'on')}catch(e){}label();replay()};here.onclick=b.onclick;label()}
 slide('#chapters li button',{at:120,each:35})}

return{init,enter,turn,punch,...act}})();
