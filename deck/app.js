/* ---------- chapters ---------- */
const ORDER=['open','problem','product','stay','story','market','edge','model','first','numbers','risks','plan','ask'];
const NEXT={open:'What goes wrong for a family today?',problem:'So what do we give them?',product:'And where do they stay, and what do they eat?',stay:'Walk through one family’s journey',story:'Is there a market for it?',market:'Why would anyone pick us?',edge:'How do we make money?',model:'How do we find the first patients?',first:'What does it add up to?',numbers:'What could kill it?',risks:'What happens next, and who does it?',plan:'What are you asking me for?',ask:'Watch it again from the start'};
const NAMES={open:'Opening',problem:'The problem',product:'The product',stay:'The stay',story:'The journey',market:'The market',edge:'Our edge',model:'Business model',first:'First patients',numbers:'The numbers',risks:'Risks',plan:'Roadmap and team',ask:'The ask'};
const state={slide:'open',scn:'Base',bill:6000,comm:15,pace:1,team:190000,rules:true,heatBill:6000,heatComm:15,q:0,risk:0,stage:'before',hosp:1,fam:0,step:0,pick:1,slow:false,seen:{}};
const all=s=>document.querySelectorAll(s);
const usd=n=>'$'+n.toLocaleString('en-US');
function money(v){const s=v<0?'−':'',a=Math.abs(v);
 if(a>=1e7)return s+'₹'+(a/1e7).toFixed(2)+' cr';
 if(a>=1e5)return s+'₹'+(a/1e5).toFixed(a<1e6?2:1)+' lakh';
 return s+'₹'+Math.round(a).toLocaleString('en-IN')}

/* ---------- opening ---------- */
let counting=0;
function countUp(){
 if(calm)return;const id=++counting,t0=performance.now()+1100;
 const els=[...all('[data-count]')];
 const run=now=>{if(id!==counting)return;const k=ease((now-t0)/1300);
  els.forEach(e=>{const d=+(e.dataset.dp||0);e.textContent=(e.dataset.pre||'')+(+e.dataset.count*k).toFixed(d)+(e.dataset.post||'')});
  if(k<1)requestAnimationFrame(run)};
 requestAnimationFrame(run)}

/* ---------- problem: six worries ---------- */
const WORRIES=[
 'We would arrange a second written opinion, and show where the two differ. We give no medical advice ourselves.',
 'A written quote says what is in and what is not. Afterwards we check the final bill against it.',
 'One named coordinator, and the hospital’s complaint route in writing before anyone travels.',
 'Nobody flies without a doctor’s fitness note. Visa letter, stay and pickup are arranged first.',
 'Records go to a doctor at home, with follow-up calls on set days.',
 'Yes: us. The commission the hospital pays us is printed on the comparison.'];
function pickWorry(i){state.q=i;all('.q').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.q===i));$('q-answer').textContent=WORRIES[i];layoutWorry()}
function layoutWorry(){
 const box=$('scene'),w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;
 const s=Math.max(w/720,h/1068),iw=720*s,ih=1068*s;
 const top=Math.max(h-ih,Math.min(0,h-18-835*s)),left=(w-iw)/2,img=box.querySelector('img');
 Object.assign(img.style,{left:left+'px',top:top+'px',width:iw+'px',height:ih+'px'});
 const chairTop=top+600*s,ax=left+350*s,ay=top+690*s;
 /* each worry is a route, drawn like the ones into India */
 const svg=$('q-lines'),worries=[...all('.q')];
 if(!svg.firstChild)svg.innerHTML=worries.map(()=>'<path pathLength="1"/>').join('')+'<circle class="pulse" r="7"><animate attributeName="r" values="7;24" dur="4s" repeatCount="indefinite"/><animate attributeName="opacity" values=".7;0" dur="4s" repeatCount="indefinite"/></circle><circle class="dot" r="6"/>';
 const lines=svg.querySelectorAll('path');
 worries.forEach((b,i)=>{const t=Math.round(Math.max(8,+b.dataset.f*(chairTop-44))),x=b.offsetLeft+b.offsetWidth/2,y=t+b.offsetHeight;b.style.top=t+'px';
  lines[i].setAttribute('d',`M${x} ${y}Q${(x+ax)/2+(x-ax)*.16} ${(y+ay)/2-(ay-y)*.12} ${ax} ${ay}`);lines[i].classList.toggle('on',+b.dataset.q===state.q)});
 svg.querySelectorAll('circle').forEach(c=>{c.setAttribute('cx',ax);c.setAttribute('cy',ay)});
 svg.querySelector('.pulse').style.display=calm?'none':''}
all('.q').forEach(b=>b.onclick=()=>{pickWorry(+b.dataset.q);Motion.worry()});

/* ---------- product: sample comparison ---------- */
const HOSP=[{n:'Hospital A',parts:[4100,1400,700],not:'Extra ICU days',over:2},{n:'Hospital B',parts:[3700,1300,600],not:'Blood, extra ICU days',over:20},{n:'Hospital C',parts:[4600,1600,900],not:'Extra room nights',over:0}];
function quotes(){
 const after=state.stage==='after',sum=h=>h.parts.reduce((a,b)=>a+b,0);
 const cell=(i,html,cls='')=>`<div class="${cls} ${i===state.hosp?'on':''}">${html}</div>`;
 const row=(lab,f,cls='')=>`<div class="lab ${cls}">${lab}</div>`+HOSP.map((h,i)=>cell(i,f(h),cls)).join('');
 $('quotes').innerHTML=`<div class="lab"></div>`+HOSP.map((h,i)=>`<button class="hd ${i===state.hosp?'on':''}" data-h="${i}" aria-pressed="${i===state.hosp}">${h.n}</button>`).join('')
  +row('Surgery and theatre',h=>usd(h.parts[0]))+row('Ward and ICU',h=>usd(h.parts[1]))+row('Tests and medicines',h=>usd(h.parts[2]))
  +row('Quoted total',h=>usd(sum(h)),'tot')+row('Not in the quote',h=>h.not)
  +row(after?'Past bills ran over by':'Past bills against quotes',h=>after?`<b style="color:${h.over>5?'#a8432a':'#1d6b4a'}">${h.over?'+'+h.over+'%':'nothing'}</b>`:'<span style="color:#8b928d">not yet known</span>','past')
  +row('Our commission',h=>`15%, ${usd(sum(h)*.15)}`,'we');
 const v=$('verdict');v.classList.toggle('good',after);
 v.textContent=after?'Add the usual overrun and Hospital B costs about $6,720, more than Hospital A at $6,324. The cheapest quote was not the cheapest bill.':'Hospital B looks cheapest, by $600. Its quote also leaves the most out. Past bills would settle it, and on day one we have none.';
 all('#quotes .hd').forEach(b=>b.onclick=()=>{state.hosp=+b.dataset.h;quotes();Motion.hospital();$('quotes').querySelector(`[data-h="${state.hosp}"]`).focus()})}
all('[data-stage]').forEach(b=>b.onclick=()=>{state.stage=b.dataset.stage;all('[data-stage]').forEach(x=>x.setAttribute('aria-pressed',x===b));quotes();Motion.stage()});

/* ---------- the stay: three sample families, every price invented ---------- */
const FAM=[
 {op:'Heart bypass',who:'Father, 68, with his daughter',days:[1,2,4,11,16],people:2,room:35,meal:8,rides:90,
  stay:'Ground floor, 8 minutes away, a bed for his daughter',food:'Vegetarian, mild, low salt after surgery',lang:'French interpreter at key consultations',ride:'Wheelchair pickup at the airport',home:'A voice note to Mauritius each evening'},
 {op:'Knee replacement',who:'Woman, 58, with her husband',days:[1,2,3,7,14],people:2,room:60,meal:15,rides:180,
  stay:'Flat with a lift, walk-in shower, fast wifi for his work',food:'Gluten-free, not spicy, filtered water',lang:'English, so no interpreter needed',ride:'A car to physiotherapy each morning',home:'Calls timed for Houston evenings'},
 {op:'Hip replacement',who:'Woman, 64, travelling alone',days:[1,2,3,7,14],people:1,room:40,meal:10,rides:110,
  stay:'Guest house with a caretaker on site',food:'Vegan, small meals, early dinner',lang:'English, so no interpreter needed',ride:'Someone beside her on every hospital visit',home:'A daily note to her son, if she agrees'}];
const CARE=149;
function family(i){
 state.fam=i;const f=FAM[i],nights=f.days[4]-1,room=nights*f.room,meals=nights*f.people*f.meal;
 all('[data-fam]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.fam===i));
 [['op',f.op],['who',f.who],['stay',f.stay],['food',f.food],['lang',f.lang],['ride',f.ride],['home',f.home]].forEach(([k,v])=>$('fam-'+k).textContent=v);
 $('nights').innerHTML=['Lands, met','Sees surgeon','Surgery','Leaves hospital','Flies home'].map((n,k)=>`<li class="${k===2?'op':''}"><b>${n}</b>Day ${f.days[k]}</li>`).join('');
 $('fam-total').textContent=`about ${usd(Math.round((room+meals+f.rides+CARE)/10)*10)}`;
 $('fam-cost').innerHTML=[[`Room, ${nights} nights`,room],[`Meals, ${f.people===1?'one person':'two people'}`,meals],['Airport and hospital rides',f.rides],['Our care plan',CARE]].map(([k,v])=>`<dt>${k}</dt><dd>${usd(v)}</dd>`).join('');
 layoutStay()}
/* each arrangement is a route into the patient, like the routes into India */
function layoutStay(){
 const box=$('orbit'),hub=box.querySelector('.hub');if(!box.clientWidth||!hub.offsetWidth)return;
 /* offsets ignore the entrance animations, so the lines land where things will rest */
 const cx=hub.offsetLeft+hub.offsetWidth/2,cy=hub.offsetTop+hub.offsetHeight/2,R=hub.offsetWidth/2,svg=$('o-lines'),marks=box.querySelectorAll('.spoke>i');
 if(!svg.firstChild)svg.innerHTML='<circle class="halo"/>'+[...marks].map(()=>'<path pathLength="1"/>').join('')+[...marks].map(()=>'<circle class="end" r="3.5"/>').join('');
 const halo=svg.querySelector('.halo'),lines=svg.querySelectorAll('path'),ends=svg.querySelectorAll('.end');
 halo.setAttribute('cx',cx);halo.setAttribute('cy',cy);halo.setAttribute('r',R+13);
 marks.forEach((el,i)=>{const s=el.parentNode,x=s.offsetLeft+el.offsetLeft+el.offsetWidth/2,y=s.offsetTop+el.offsetTop+el.offsetHeight/2,a=Math.atan2(y-cy,x-cx),ex=cx+(R+13)*Math.cos(a),ey=cy+(R+13)*Math.sin(a);
  lines[i].setAttribute('d',`M${x} ${y}Q${(x+ex)/2} ${(y+ey)/2-(Math.abs(x-ex)>20?14:0)} ${ex} ${ey}`);ends[i].setAttribute('cx',ex);ends[i].setAttribute('cy',ey)})}
function sensitivity(){
 $('sens').innerHTML=[0,10000,20000].map(x=>{const r=run(true,{scn:'Base',bill:6000,comm:15,pace:1,team:190000,direct:30000+x});
  return`<tr><th scope="row">${money(x)}</th><td>${money(r.keep)}</td><td class="${r.end<0?'neg':''}">${money(r.end)}</td></tr>`}).join('')}
all('[data-fam]').forEach(b=>b.onclick=()=>{const before=+$('fam-total').textContent.replace(/\D/g,'');family(+b.dataset.fam);Motion.family(before)});

/* ---------- the journey, start to finish: invented people, hospitals and prices ---------- */
const BLOOD=200,ICU=450,NIGHT=150;
const STEPS=[
 {k:'Message',when:()=>'4 weeks before',h:'Élodie sends one message',p:'Her father needs a heart bypass. She sends his reports from home.',rule:()=>'Nothing is shared without her yes. We reply within 24 hours.'},
 {k:'Quotes',when:()=>'3 days later',h:'Three written quotes',p:'Same operation, three prices. Pick one for them.',rule:()=>'We would earn most from C, so every quote prints our commission.'},
 {k:'Booking',when:()=>'2 weeks before',h:'Everything is booked',p:'They take the $149 care plan. All of this is agreed before they fly.',rule:()=>'They see what it costs before they fly.'},
 {k:'Arrival',when:()=>'Days 1 and 2',h:'Met at the airport',p:'A coordinator takes them to the room, then to the surgeon.',rule:()=>'One named person stays beside them.'},
 {k:'Surgery',when:()=>'Day 4',h:'The operation',p:'The hospital operates. We stay with Élodie and keep home informed.',rule:()=>'We pass on what the hospital says. We give no medical advice.'},
 {k:'The bill',when:s=>s?'Day 13':'Day 11',h:'The bill, line by line',p:'We check it against the quote before they pay the balance.',rule:()=>'They pay the hospital. We never hold their money.'},
 {k:'Home',when:s=>s?'Day 18':'Day 16',h:'Home, with his records',p:'A doctor in Port Louis gets the records. On day 30 we ask for one introduction.',rule:s=>`The hospital pays us about two months later. The plan assumes a $6,000 bill; the $149 fee${s?' and the two extra days of support are':' is'} not counted here.`}];
/* what one choice of hospital and one recovery add up to */
function sums(pick,slow){
 const h=HOSP[pick],quote=sum(h.parts),f=FAM[0],days=f.days[4]+(slow?2:0),nights=days-1;
 const extras=[];
 if(/Blood/.test(h.not))extras.push(['Blood',BLOOD]);
 if(slow){if(/ICU/.test(h.not))extras.push(['One more ICU day',ICU]);if(/room/.test(h.not))extras.push(['One more room night',NIGHT])}
 const extra=sum(extras.map(e=>e[1])),stay=nights*f.room+nights*f.people*f.meal+f.rides;
 return{h,name:h.n,parts:h.parts,quote,extras,extra,bill:quote+extra,stay,days,commission:quote*.15}}
const about=n=>'about '+usd(Math.round(n/10)*10);
function propFor(i){
 const x=sums(state.pick,state.slow),f=FAM[0];
 if(i===0)return`<div class="chat"><p class="them" data-k="say" data-t="350"><small>Élodie</small>My father needs a heart bypass. His reports are attached.</p><p class="us" data-k="say" data-t="3500"><small>medtour</small>May we share them with three hospitals in India?</p></div>`;
 if(i===1)return`<div class="picks" role="group" aria-label="Choose a hospital">${HOSP.map((h,k)=>`<button data-k="li" data-t="${250+k*270}" data-pick="${k}" aria-pressed="${k===state.pick}"><i></i><b>${h.n}</b><em>${usd(sum(h.parts))}</em><span>Leaves out ${h.not.toLowerCase().replace('icu','ICU')}</span><small>we earn ${usd(sum(h.parts)*.15)}</small></button>`).join('')}</div>`;
 if(i===2)return`<ul class="booked">${[['{{i:file-text}}','e-Medical visas'],['{{i:bed-double}}','Ground-floor room, 8 minutes away'],['{{i:utensils}}','Vegetarian, low-salt meals'],['{{i:car-front}}',f.ride],['{{i:languages}}','French interpreter'],['{{i:check}}','Bill checked before they leave']].map(([ic,t],n)=>`<li data-k="li" data-t="${200+n*80}"><b data-k="pop" data-t="${[1150,1700,2250,2950,3000,3600][n]}">${ic}</b><span>${t}</span></li>`).join('')}</ul>`;
 if(i===3)return`<ol class="daylist"><li data-k="li" data-t="350"><b>Day 1</b><span>Wheelchair pickup, the room, the first meal.</span></li><li data-k="li" data-t="700"><b>Day 2</b><span>The surgeon, with the interpreter.</span></li><li data-k="li" data-t="1050"><b>Evening</b><span>A voice note to the family in Mauritius.</span></li></ol>`;
 if(i===4){const add=x.extra-(/Blood/.test(x.h.not)?BLOOD:0);
  return`<div class="voice" data-k="say" data-t="1900"><i>{{i:message-circle}}</i><p><small>To the family, day 4</small>The surgeon says the operation is done. He is in intensive care, and Élodie can see him tonight.</p></div>${state.slow?`<div class="voice late" data-k="say" data-t="250"><i>{{i:message-circle}}</i><p><small>Day 5</small>The hospital is keeping him a day longer in intensive care, then in the ward. This adds ${usd(add)}.</p></div>`:''}`}
 if(i===5){const over=x.bill-x.quote,end=1250+(3+x.extras.length)*300;
  return`<div class="compare"><p data-k="say" data-t="350"><span>Quoted</span><b id="c-quote">${usd(x.quote)}</b></p>{{i:arrow-right}}<p class="${over?'over':''}" data-k="say" data-t="${end}"><span>Billed</span><b id="c-bill">${usd(x.bill)}</b></p></div><p class="note ${over?'warn':''}" data-k="say" data-t="${end+600}">${over?`${usd(over)} over, all of it on the “left out” list. We take no commission on it.`:'Billed exactly as quoted.'}</p>`}
 const commission=x.commission*90,keep=commission-30000;
 return`<dl class="earn"><dt data-k="li" data-t="500">Commission, 15% of the ${usd(x.quote)} quote</dt><dd data-k="li" data-t="600">${money(commission)}</dd><dt data-k="li" data-t="1000">Our cost to serve them</dt><dd data-k="li" data-t="1100">−${money(30000)}</dd></dl><p class="kept" data-k="say" data-t="1900"><span>We keep</span><b id="kept">${money(keep)}</b></p>`}
function tally(){
 const i=state.step,x=sums(state.pick,state.slow),y=sums(state.pick,state.slow&&i>=4),lines=[];
 if(i>=1)lines.push([i<5?'hospital quote':'hospital bill',i<5?x.quote:x.bill]);
 if(i>=2)lines.push([`stay, ${y.days} days`,y.stay],['care plan',CARE]);
 const total=sum(lines.map(l=>l[1]));
 $('t-total').textContent=i<1?'$0':i<2?usd(total):about(total);
 $('t-lines').innerHTML=lines.length?lines.map(([k,v])=>`<div><dt>${k}</dt><dd>${usd(v)}</dd></div>`).join(''):'<div><dt>Comparing is free.</dt></div>';
 const us=[];
 if(i>=2)us.push(['care plan',usd(CARE)]);
 if(i>=1)us.push(['commission',i<6?'after treatment':money(x.commission*90)]);
 $('t-get').textContent=i<2?'Nothing yet':i<6?usd(CARE):`${money(x.commission*90)} + ${usd(CARE)}`;
 $('t-us').innerHTML=(us.length?us:[['Nothing until they choose.','']]).map(([k,v])=>`<div><dt>${k}</dt>${v?`<dd>${v}</dd>`:''}</div>`).join('')}
/* the model for this moment; choosing a hospital on the drawing is the same as choosing it in the list */
let sceneStep=-1;
function scene(){
 const box=$('art'),old=box.querySelector('.art-svg:not(.leaving)');
 box.querySelectorAll('.leaving').forEach(e=>e.remove());
 box.insertAdjacentHTML('afterbegin',Art.draw(state.step,state,sums(state.pick,state.slow)));
 const now=box.firstElementChild;
 if(old){if(sceneStep!==state.step)Motion.leave(old);else old.remove()}
 sceneStep=state.step;
 now.querySelectorAll('.pick').forEach(g=>g.onclick=()=>choose(+g.dataset.h))}
function choose(k){
 stopPlay();if(k===state.pick)return;const was=Art.spot(state.pick),now=Art.spot(k);state.pick=k;
 all('#prop [data-pick]').forEach(o=>o.setAttribute('aria-pressed',+o.dataset.pick===k));scene();tally();Motion.pick(was[0]-now[0],was[1]-now[1])}
/* the model leans a little towards the pointer */
$('art').addEventListener('pointermove',e=>{const svg=$('art').querySelector('.art-svg:not(.leaving)');if(!svg||e.pointerType!=='mouse'||Motion.still())return;
 const r=$('art').getBoundingClientRect();svg.style.transform=`perspective(1100px) rotateX(${(.5-(e.clientY-r.top)/r.height)*6}deg) rotateY(${((e.clientX-r.left)/r.width-.5)*9}deg)`});
$('art').addEventListener('pointerleave',()=>all('#art .art-svg').forEach(s=>s.style.transform=''));
/* a headline arrives word by word */
const words=t=>t.split(' ').map((w,n)=>`<span class="w" data-k="word" data-t="${n*90}">${w}</span>`).join(' ');
let playing=0;const PACE=5800;
function stopPlay(){clearTimeout(playing);playing=0;playMark(false);$('play-bar').getAnimations().forEach(a=>a.cancel());const b=$('step-play');b.setAttribute('aria-pressed','false');b.querySelector('span').textContent='Play it for me'}
function step(i,quiet){
 state.step=i;const s=STEPS[i],last=i===STEPS.length-1,before=Number($('t-total').textContent.replace(/\D/g,''));
 all('#stops button').forEach((b,k)=>{b.classList.toggle('done',k<i);k===i?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current')});
 $('journey').style.setProperty('--at',i);
 $('tale-text').innerHTML=`<p class="when">${s.when(state.slow)}</p><h2>${words(s.h)}</h2><p class="say">${s.p}</p>`;
 $('tale-rule').textContent=s.rule(state.slow);
 $('prop').innerHTML=propFor(i);
 $('slow').hidden=i!==4;
 $('step-next').querySelector('span').textContent=last?'Start again':`Next: ${STEPS[i+1].k.toLowerCase()}`;$('step-next').classList.toggle('quiet',last);
 all('#prop [data-pick]').forEach(b=>b.onclick=()=>choose(+b.dataset.pick));
 scene();tally();
 if(state.slide==='story')bar();
 if(quiet)return;
 Sound.play('turn');
 if(phone.matches)$('story').scrollTo({top:0,behavior:Motion.still()?'auto':'smooth'});
 Motion.step();
 /* only figures the deck works out count up; quoted prices and the bill just arrive */
 if(i>=2)Motion.money('t-total',before,200);
 if(i===6)Motion.money('kept',0,1900)}
$('stops').innerHTML=STEPS.map((s,i)=>`<li><button data-step="${i}"><i></i><b>${s.k}</b></button></li>`).join('');
all('#stops button').forEach(b=>b.onclick=()=>{stopPlay();step(+b.dataset.step)});
$('step-next').onclick=()=>{stopPlay();step((state.step+1)%STEPS.length)};
$('step-play').onclick=()=>{
 if(playing){stopPlay();return}
 if(state.step===STEPS.length-1)step(0);
 const b=$('step-play');b.setAttribute('aria-pressed','true');b.querySelector('span').textContent='Pause';playMark(true);
 const on=()=>{$('play-bar').animate([{scale:'0 1'},{scale:'1 1'}],{duration:PACE});playing=setTimeout(()=>{if(state.slide!=='story'){stopPlay();return}step(state.step+1);state.step<STEPS.length-1?on():stopPlay()},PACE)};on()};
all('[data-slow]').forEach(b=>b.onclick=()=>{stopPlay();state.slow=b.dataset.slow==='1';all('[data-slow]').forEach(o=>o.setAttribute('aria-pressed',o===b));step(state.step,true);Motion.again()});

/* ---------- market: one in four thousand ---------- */
let dotsAt=0;
function dotField(now){
 const c=$('dotfield'),w=c.clientWidth,h=c.clientHeight;if(!w||!h)return;
 const d=Math.min(2,devicePixelRatio||1);if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d)}
 const x=c.getContext('2d');x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);
 /* 4,000 dots on a porcelain disc, one of them ours */
 const N=4000,GA=Math.PI*(3-Math.sqrt(5)),R=Math.min(w,h)/2-14,cx=w/2,cy=h/2-3;if(R<40)return;
 const age=calm?9:(now-dotsAt)/1000,shown=Math.floor(N*ease(age/1.8));
 const g=x.createRadialGradient(cx-R*.28,cy-R*.4,R*.05,cx,cy,R);
 [[0,'#fff'],[.5,'#f5f9f6'],[.84,'#e4eee9'],[1,'#cddcd5']].forEach(([o,col])=>g.addColorStop(o,col));
 x.save();x.shadowColor='rgba(47,115,85,.26)';x.shadowBlur=30*d;x.shadowOffsetY=14*d;x.fillStyle=g;x.beginPath();x.arc(cx,cy,R,0,7);x.fill();x.restore();
 const r=Math.max(.75,R*Math.sqrt(Math.PI/N)*.27),me=1369,at=i=>{const k=R*.93*Math.sqrt((i+.5)/N),a=i*GA;return[cx+k*Math.cos(a),cy+k*Math.sin(a)]};
 x.fillStyle='#3f7563';
 for(let ring=0;ring<4;ring++){x.globalAlpha=.78-ring*.14;x.beginPath();
  for(let i=N*ring/4;i<Math.min(shown,N*(ring+1)/4);i++){if(i===me)continue;const[px,py]=at(i);x.moveTo(px+r,py);x.arc(px,py,r,0,7)}
  x.fill()}
 x.globalAlpha=1;
 if(age>1.2){const[px,py]=at(me),k=calm?.35:(age/4)%1;
  x.fillStyle='#fff';x.beginPath();x.arc(px,py,Math.max(7,r*5),0,7);x.fill();
  x.strokeStyle='#dd7a43';x.globalAlpha=1-k;x.lineWidth=1.4;x.beginPath();x.arc(px,py,7+k*24,0,7);x.stroke();x.globalAlpha=1;
  x.fillStyle='#d5652c';x.beginPath();x.arc(px,py,Math.max(4.5,r*3),0,7);x.fill()}}

/* ---------- business model ---------- */
const BILLS=[4500,6000,7500,9000],COMMS=[10,12,15,20],kept=(b,c)=>b*90*c/100-30000;
function model1(){
 const bill=state.heatBill,comm=state.heatComm,gross=bill*90*comm/100,cost=30000,keep=gross-cost;
 $('m-keep').textContent=`about ${money(keep)}.`;
 const cols=all('#falls .fc'),set=(i,bottom,height,text,sub)=>{const bar=cols[i].querySelector('i');bar.style.bottom=bottom+'%';bar.style.height=height+'%';cols[i].querySelector('b').textContent=text;if(sub!==undefined)cols[i].querySelector('small').textContent=sub};
 set(0,0,100,money(bill*90),`${usd(bill)}, paid to the hospital`);
 cols[0].querySelector('i').style.background=`linear-gradient(to bottom,#4f8a72 0 ${comm}%,#e4eeea ${comm}% 100%)`;
 set(1,0,100,money(gross),`the ${comm}% slice, zoomed in`);
 set(2,keep/gross*100,cost/gross*100,'−'+money(cost));
 set(3,0,keep/gross*100,money(keep));
 $('m-be').innerHTML=`<b>${Math.ceil(190000*12/keep)} patients a year</b> cover a full-time team costing ₹1.9 lakh a month.`;
 let out='<span></span>'+BILLS.map(b=>`<span>$${b/1000}k bill</span>`).join('');
 for(const c of COMMS){out+=`<span>${c}%</span>`+BILLS.map(b=>{const k=kept(b,c),a=Math.min(1,k/135000),on=b===bill&&c===comm;
  return`<button data-b="${b}" data-c="${c}" aria-pressed="${on}" aria-label="${usd(b)} bill at ${c} per cent: keep ${money(k)}" style="--a:${(.04+a*.3).toFixed(2)}">${k>=1e5?(k/1e5).toFixed(2)+'L':Math.round(k/1000)+'k'}</button>`}).join('')}
 $('heat').innerHTML=out;
 all('#heat button').forEach(el=>el.onclick=()=>{state.heatBill=+el.dataset.b;state.heatComm=+el.dataset.c;model1();Motion.heat();$('heat').querySelector('[aria-pressed="true"]').focus()})}

/* ---------- cash model, same rules as the written plan ---------- */
const z=n=>Array(n).fill(0),seq=(...a)=>a;
const CASES={
 Weak:{bill:4500,comm:10,direct:40000,p:[...z(10),1,1,...Array(6).fill(1),...Array(6).fill(2),...Array(6).fill(2),...Array(6).fill(3)]},
 Base:{bill:6000,comm:15,direct:30000,p:[...z(8),1,1,1,2,...seq(2,2,3,3,3,3,4,4,4,4,5,5),...seq(6,6,6,7,7,8,8,8,9,9,10,10)]},
 Strong:{bill:7500,comm:20,direct:22000,p:[...z(6),1,1,2,2,2,3,...seq(3,4,4,5,5,6,6,7,7,8,9,10),...seq(10,11,12,12,13,14,15,16,17,18,19,20)]}};
const sum=a=>a.reduce((x,y)=>x+y,0);
/* stop rules: no 12% offer at day 90, under 3 treated in 2027, under 2 a month in Sep 2028 */
function run(rules,o=state){
 const c=CASES[o.scn],direct=o.direct??c.direct,gross=o.bill*90*o.comm/100;let p=c.p.map(n=>Math.round(n*o.pace)),stop=null;
 if(rules){
  if(o.comm<12){stop=-1;p=z(36)}
  else{if(sum(p.slice(0,12))<3)stop=11;else if(p[20]<2)stop=20;
   if(stop!==null)p=p.map((n,i)=>i>stop?0:n)}}
 let bal=0,low=0,ft=null;const cash=[];
 for(let i=0;i<36;i++){
  if(stop===null&&ft===null&&i>=3&&p.slice(i-3,i).every(n=>n>=4))ft=i;
  let cost=p[i]*direct;
  if(stop===-1)cost=0;
  else if(ft!==null)cost+=o.team+40000*Math.max(0,Math.floor((p[i]-1)/8));
  else if(i>=6&&(stop===null||i<=stop))cost+=30000+(i===6?75000:0);
  bal+=(i>=2?p[i-2]*gross:0)-cost;low=Math.min(low,bal);cash.push(bal)}
 return{cash,p,ft,low,stop,end:bal,gross,keep:gross-direct,direct}}
const MON='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
const when=i=>MON[i%12]+' '+(2027+Math.floor(i/12));
let M,N,geo,drawn=false;
function chart(animate){
 const box=$('plot'),w=box.clientWidth,h=box.clientHeight;if(!w||!h||!M)return;
 const ghost=state.rules&&N.cash.some((v,i)=>v!==M.cash[i]);
 const values=ghost?M.cash.concat(N.cash):M.cash;
 const lo=Math.min(0,...values),hi=Math.max(0,...values),span=(hi-lo)||4e5;
 const raw=span/4,mag=Math.pow(10,Math.floor(Math.log10(raw))),step=[1,2,2.5,5,10].map(k=>k*mag).find(k=>k>=raw);
 const y0=Math.floor(lo/step)*step,y1=Math.ceil(hi/step)*step||step,L=68,Rr=8,Tp=14,B=22;
 const X=i=>L+(w-L-Rr)*i/35,Y=v=>Tp+(h-Tp-B)*(y1-v)/(y1-y0),zero=Y(0),path=a=>a.map((v,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+Y(v).toFixed(1)).join('');
 let s='';
 for(let v=y0;v<=y1+step/2;v+=step){const yy=Y(v);s+=`<line x1="${L}" x2="${w-Rr}" y1="${yy}" y2="${yy}" stroke="${Math.abs(v)<1?'#141a1755':'#141a170f'}"/><text x="${L-9}" y="${yy+4}" text-anchor="end">${Math.abs(v)<1?'₹0':money(v).replace('.00 ',' ').replace('.0 ',' ')}</text>`}
 [0,12,24].filter(i=>X(35)-X(i)>124).forEach(i=>s+=`<text x="${X(i)}" y="${h-4}">${when(i)}</text>`);s+=`<text x="${X(35)}" y="${h-4}" text-anchor="end">Dec 2029</text>`;
 if(ghost)s+=`<path d="${path(N.cash)}" fill="none" stroke="#9aa19c" stroke-width="1.6" stroke-dasharray="4 4"/>`;
 const line=path(M.cash),area=line+`L${X(35)} ${zero}L${X(0)} ${zero}Z`;
 s+=`<defs><clipPath id="up"><rect x="0" y="0" width="${w}" height="${zero+1}"/></clipPath><clipPath id="dn"><rect x="0" y="${zero+1}" width="${w}" height="${Math.max(0,h-zero)}"/></clipPath></defs>`;
 for(const[id,col]of[['up','#2f7355'],['dn','#d5652c']])s+=`<g clip-path="url(#${id})"><path d="${area}" fill="${col}" fill-opacity=".09"/><path class="ln" d="${line}" fill="none" stroke="${col}" stroke-width="2.2" stroke-linejoin="round" pathLength="100"/></g>`;
 const mark=M.stop===-1?0:M.stop!==null?M.stop:M.ft;
 if(mark!==null){const x=X(mark),lab=M.stop===-1?'Stops at day 90, nothing spent':M.stop!==null?'Stops, '+when(M.stop):'Full-time, '+when(M.ft),right=x<w*.5;
  s+=`<line x1="${x}" x2="${x}" y1="${Tp}" y2="${h-B}" stroke="#8d958f" stroke-dasharray="2 4"/><text x="${x+(right?7:-7)}" y="${Tp+8}" text-anchor="${right?'start':'end'}" class="k">${lab}</text>`}
 else s+=`<text x="${w-Rr}" y="${Tp+8}" text-anchor="end" class="k">Never reaches full-time</text>`;
 const low=M.cash.indexOf(M.low);
 if(M.low<0)s+=`<circle cx="${X(low)}" cy="${Y(M.low)}" r="4.5" fill="#d5652c" stroke="#fff" stroke-width="2"/>`;
 s+=`<circle cx="${X(35)}" cy="${Y(M.end)}" r="5" fill="${M.end<0?'#d5652c':'#2f7355'}" stroke="#fff" stroke-width="2"/><line id="hair" y1="${Tp}" y2="${h-B}" stroke="#141a17" opacity="0"/>`;
 box.querySelector('svg')?.remove();
 box.insertAdjacentHTML('afterbegin',`<svg width="${w}" height="${h}" role="img" aria-label="Cash in hand by month, ending at ${money(M.end)} in December 2029">${s}</svg>`);
 if(animate&&!calm)box.querySelectorAll('.ln').forEach(p=>p.animate([{strokeDasharray:'100 100',strokeDashoffset:100},{strokeDasharray:'100 100',strokeDashoffset:0}],{duration:1400,easing:'cubic-bezier(.2,.75,.2,1)'}));
 geo={X,w,L,Rr};
 document.querySelector('.key').style.visibility=ghost?'visible':'hidden'}
function hover(e){if(!geo)return;const r=$('plot').getBoundingClientRect(),i=Math.max(0,Math.min(35,Math.round((e.clientX-r.left-geo.L)/(geo.w-geo.L-geo.Rr)*35))),x=geo.X(i),tip=$('tip'),hair=$('hair');
 hair.setAttribute('x1',x);hair.setAttribute('x2',x);hair.setAttribute('opacity','.3');
 tip.innerHTML=`<b>${money(M.cash[i])}</b><br>${when(i)}, ${M.p[i]} patient${M.p[i]===1?'':'s'}`;tip.style.opacity=1;
 tip.style.left=Math.max(0,x+12+tip.offsetWidth>geo.w?x-12-tip.offsetWidth:x+12)+'px'}
$('plot').addEventListener('pointermove',hover);$('plot').addEventListener('pointerdown',hover);
$('plot').addEventListener('pointerleave',()=>{$('tip').style.opacity=0;$('hair')?.setAttribute('opacity',0)});
function headline(){
 if(M.stop===-1)return'<span>The plan stops at day 90.</span> No offer of 12%, so nothing is spent.';
 if(M.stop!==null)return`<span>The plan stops in ${when(M.stop)},</span> ${M.low<0?money(-M.low)+' down at worst.':'without going into the red.'}`;
 if(M.keep<=0)return'<span>At these numbers,</span> every patient loses money.';
 if(M.ft===null)return`<span>It never reaches full-time,</span> and ends 2029 at ${money(M.end)}.`;
 return`<span>${M.low<0?'At worst, cash is '+money(-M.low)+' down.':'Cash never goes below zero.'}</span> Full-time starts ${when(M.ft)}.`}
function update(animate){
 M=run(state.rules);N=run(false);
 $('o-bill').textContent=usd(state.bill);$('o-comm').textContent=state.comm+'%';$('o-pace').textContent=state.pace+'×';$('o-team').textContent=money(state.team);
 ['bill','comm','pace','team'].forEach(k=>$(k).value=state[k]);$('rules').checked=state.rules;
 all('[data-case]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.case===state.scn));
 const be=M.keep>0?state.team/M.keep:null;
 $('h-numbers').innerHTML=headline();Motion.punch($('h-numbers'));
 $('s-keep').textContent=money(M.keep);
 $('s-be').textContent=be===null||be>100?'Never':be.toFixed(1)+' a month';
 $('s-low').textContent=money(Math.abs(M.low));$('s-end').textContent=money(M.end);
 $('o-note').textContent=`${state.scn} case: ${money(M.direct)} to serve each patient.`;
 $('years').innerHTML=[0,1,2].map(y=>{const n=sum(M.p.slice(y*12,y*12+12));return`<div><b>${n} patient${n===1?'':'s'}, ${money(n*M.gross)}</b>${2027+y} commission</div>`}).join('');
 chart(animate)}
all('[data-case]').forEach(b=>b.onclick=()=>{const c=CASES[b.dataset.case];Object.assign(state,{scn:b.dataset.case,bill:c.bill,comm:c.comm,pace:1,team:190000});update(true);Motion.cash()});
['bill','comm','pace','team'].forEach(k=>$(k).addEventListener('input',e=>{state[k]=+e.target.value;update()}));
$('rules').addEventListener('change',e=>{state.rules=e.target.checked;update(true);Motion.cash()});

/* ---------- risks ---------- */
/* likelihood and damage are our judgement: 0 low to 2 high */
const RISKS=[
 {n:'Hospitals pay late, or too little',x:2,y:1,a:'Ask for written terms before spending anything, and work with at least three hospitals.',t:'Watch: no written offer of 12% by day 90 ends the plan.'},
 {n:'Too few families come from our contacts',x:2.0,y:2,a:'Count real cases during the free 90-day test, before any money is committed.',t:'Watch: under 10 cases by day 90 ends the plan.'},
 {n:'Families go straight to the hospital',x:2,y:0,a:'Earn the fee with coordination, bill checking and follow-up that a hospital desk does not give.',t:'Watch: share of compared cases that book through us.'},
 {n:'A complication, death or complaint',x:0,y:2,a:'Clear written limits, legal advice and an insurance quote before the first patient. Medical responsibility stays with the hospital.',t:'Watch: any serious event pauses new cases until reviewed.'},
 {n:'Visas, flights or diplomacy break a route',x:1,y:1,a:'Keep fixed costs low and add a second country once the first one works.',t:'Watch: arrivals already fell 21% in 2025.'},
 {n:'A part-time founder replies too slowly',x:1,y:0,a:'Set reply hours, and bring in a coordinator early.',t:'Watch: reply within 24 hours, comparison within 72.'},
 {n:'A bad room or meal breaks trust',x:1,y:1,a:'Visit every place before offering it, keep two of each, and let a family switch the same day.',t:'Watch: any complaint about stay or food, answered within a day.'}];
const LEVEL=['Moderate','High','Severe'],CHANCE=['Unlikely','Possible','Likely'];
function buildRisks(){
 const spot=(r,i)=>{const same=RISKS.filter((o,j)=>j<i&&o.x===r.x&&o.y===r.y).length;return[16.67+r.x*33.33+same*11,83.33-r.y*33.33]};
 RISKS.forEach((r,i)=>{const b=document.createElement('button'),[x,y]=spot(r,i);b.className='bubble pop';b.textContent=i+1;b.style.cssText=`left:${x}%;top:${y}%;--s:${34+r.y*10}px`;b.setAttribute('aria-label',r.n);b.onclick=()=>{pickRisk(i);Motion.risk()};$('matrix').appendChild(b)})}
function pickRisk(i){state.risk=i;const r=RISKS[i];all('.bubble').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
 $('risk-tag').textContent=`${i+1} of ${RISKS.length}. ${CHANCE[r.x]}, ${LEVEL[r.y].toLowerCase()} damage`;$('risk-name').textContent=r.n;[['m-chance',r.x],['m-damage',r.y]].forEach(([id,v])=>[...$(id).children].forEach((u,k)=>u.classList.toggle('on',k<=v)));$('risk-answer').textContent=r.a;$('risk-trigger').textContent=r.t}

/* ---------- the ask ---------- */
const boxes=[...all('.checks input')];
function release(){
 const n=boxes.filter(b=>b.checked).length,go=n===boxes.length;
 $('deal').classList.toggle('go',go);
 $('release').innerHTML=go?'<b>₹3.5 lakh is released, April 2027.</b> All five delivered.':`<b>Locked.</b> ${n} of 5 delivered. None of your money moves.`;
 document.querySelector('.release .lock').innerHTML=go?'{{i:check}}':'{{i:lock}}'}
boxes.forEach(b=>b.onchange=()=>{release();Motion.release(boxes.every(x=>x.checked))});

/* ---------- navigation ---------- */
const idx=()=>ORDER.indexOf(state.slide);
let dotsRun=0;
function runDots(){const id=++dotsRun;dotsAt=performance.now();const f=now=>{if(id!==dotsRun||state.slide!=='market')return;dotField(now);if(!calm)requestAnimationFrame(f)};requestAnimationFrame(f)}
function enter(id){
 if(id==='open'){const s=$('open');s.classList.remove('intro');void s.offsetWidth;s.classList.add('intro');Globe.layout();Globe.enter();countUp()}
 else{counting++}
 if(id==='problem')layoutWorry();
 if(id==='stay')layoutStay();
 if(id==='market')runDots();
 if(id==='numbers')update(true);
 Motion.enter(id)}
const phone=matchMedia('(max-width:860px)');
function playMark(on){const b=$('play-m');b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',on?'Pause the story':'Play the story')}
function bar(){
 const id=state.slide,tale=id==='story'&&phone.matches,last=state.step===STEPS.length-1;
 $('next-q').textContent=tale&&!last?`Next: ${STEPS[state.step+1].k.toLowerCase()}`:NEXT[id];
 $('back').hidden=idx()===0;$('back').setAttribute('aria-label',tale&&state.step?'Previous step':'Previous chapter');
 $('pager').classList.toggle('tale-bar',tale);$('pager').classList.toggle('last',last);$('pager').classList.toggle('quiet',id==='story'&&!tale&&!last)}
phone.addEventListener('change',bar);
let shown=null;
function show(id,focus){
 const old=shown;shown=id;Sound.hush();if(old&&old!==id)Sound.play('page');state.slide=id;state.seen[id]=1;const i=idx();
 ORDER.forEach(s=>{$(s).classList.remove('leaving');$(s).classList.toggle('on',s===id)});
 if(old&&old!==id)Motion.turn($(old),$(id),i>ORDER.indexOf(old)?1:-1);
 $(id).scrollTop=0;
 all('#chapters [data-go]').forEach(b=>{b.dataset.go===id?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current');b.classList.toggle('seen',!!state.seen[b.dataset.go])});
 $('menu-label').textContent=`${i+1}. ${NAMES[id]}`;
 $('progress').style.width=(i+1)/ORDER.length*100+'%';
 $('count').textContent=`${i+1} of ${ORDER.length}`;
 bar();
 $('pager').classList.toggle('on-open',id==='open');
 if(id!=='story')stopPlay();
 enter(id);
 if(focus){$('main').focus({preventScroll:true})}}
function go(id,focus){if(!ORDER.includes(id))return;closeMenu();try{history.replaceState(null,'','#'+id)}catch(e){}show(id,focus)}
function closeMenu(){$('chapters').classList.remove('open');$('menu').setAttribute('aria-expanded','false')}
$('menu').onclick=e=>{e.stopPropagation();const o=$('chapters').classList.toggle('open');$('menu').setAttribute('aria-expanded',o)};
addEventListener('click',e=>{if(!e.target.closest('#chapters'))closeMenu()});
all('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));
/* on a phone the two thumb buttons walk through the story's steps before they change chapter */
const inTale=()=>state.slide==='story'&&phone.matches;
$('next').onclick=()=>{if(inTale()&&state.step<STEPS.length-1){stopPlay();step(state.step+1)}else go(ORDER[(idx()+1)%ORDER.length])};
$('back').onclick=()=>{if(inTale()&&state.step>0){stopPlay();step(state.step-1)}else go(ORDER[idx()-1])};
$('play-m').onclick=()=>$('step-play').onclick();
/* turning sound on replays the scene in front of you, so it can be heard at once */
Sound.init($('sound'),()=>{if(state.slide==='story')Motion.step()});
addEventListener('click',e=>{if(e.target.closest('button,.checks label')&&!e.target.closest('#sound'))Sound.play('tap');
 /* only moving through the deck and choosing a hospital are felt */
 if(e.target.closest('#pager button,#stops button,[data-pick],#art .pick,#chapters [data-go]'))Sound.buzz('tap')},true);
/* and a sideways swipe does what those buttons do */
let touch=null;
$('main').addEventListener('touchstart',e=>{const t=e.touches[0];touch=e.touches.length===1&&t.clientX>24&&t.clientX<innerWidth-24&&!e.target.closest('input,#stage,#plot,.pager')?{x:t.clientX,y:t.clientY,at:e.timeStamp}:null},{passive:true});
$('main').addEventListener('touchend',e=>{if(!touch)return;const t=e.changedTouches[0],dx=t.clientX-touch.x,dy=t.clientY-touch.y,ms=e.timeStamp-touch.at;touch=null;
 if(ms>600||Math.abs(dx)<60||Math.abs(dx)<Math.abs(dy)*1.8)return;
 if(dx>0){if(!$('back').hidden)$('back').click()}
 else if(idx()<ORDER.length-1||(inTale()&&state.step<STEPS.length-1))$('next').click()},{passive:true});
addEventListener('keydown',e=>{
 if(e.key==='Escape'){closeMenu();return}
 if(e.target.closest?.('input')||e.altKey||e.ctrlKey||e.metaKey)return;
 const i=idx(),k=e.key;
 if((k==='ArrowRight'||k==='PageDown')&&ORDER[i+1]){e.preventDefault();go(ORDER[i+1])}
 if((k==='ArrowLeft'||k==='PageUp')&&ORDER[i-1]){e.preventDefault();go(ORDER[i-1])}
 if(k==='Home')go(ORDER[0]);if(k==='End')go(ORDER[ORDER.length-1])});
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(ORDER.includes(h)&&h!==state.slide)show(h)});

/* ---------- start ---------- */
let last=0;
function tick(ms){const dt=Math.min(.05,(ms-last)/1000);last=ms;if(state.slide==='open')Globe.step(dt);requestAnimationFrame(tick)}
new ResizeObserver(()=>{if(state.slide==='open')Globe.layout()}).observe($('stage'));
new ResizeObserver(()=>{if(state.slide==='problem')layoutWorry()}).observe($('scene'));
new ResizeObserver(()=>{if(state.slide==='numbers')chart()}).observe($('plot'));
new ResizeObserver(()=>{if(state.slide==='stay')layoutStay()}).observe($('orbit'));
new ResizeObserver(()=>{if(state.slide==='market')dotField(performance.now())}).observe($('dotfield'));
function start(saved){
 Object.assign(state,saved||{});const h=location.hash.slice(1);if(ORDER.includes(h))state.slide=h;if(!ORDER.includes(state.slide))state.slide='open';
 Motion.init(()=>{if(state.slide==='open')Globe.layout();enter(state.slide)});
 $('ask-hills').src=$('hills').src;
 buildRisks();pickRisk(state.risk);pickWorry(state.q);quotes();family(state.fam);all('[data-slow]').forEach(o=>o.setAttribute('aria-pressed',(o.dataset.slow==='1')===state.slow));step(state.step,true);sensitivity();model1();release();update();
 show(state.slide);
 document.fonts?.ready.then(()=>{if(state.slide==='stay')layoutStay();if(state.slide==='open'){Globe.layout()}if(state.slide==='problem')layoutWorry();if(state.slide==='numbers')chart()});
 requestAnimationFrame(tick)}
window.claude?.hot?.snapshot(()=>state);
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data);
