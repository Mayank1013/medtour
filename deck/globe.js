/* ---------- globe, planes and medical icons ---------- */
const $=id=>document.getElementById(id);
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const RAD=Math.PI/180;
const vec=([lon,lat])=>{const a=lon*RAD,b=lat*RAD;return[Math.cos(b)*Math.sin(a),Math.sin(b),Math.cos(b)*Math.cos(a)]};
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const ease=t=>1-Math.pow(1-clamp(t,0,1),3);

const Globe=(()=>{
const DELHI=[77.2,28.6],HUB=vec(DELHI),INDIA=vec([79,22]);
/* India is marked by a soft glow on the dots, not by a border line */
const DOTS=LAND.map(p=>{const v=vec(p),d=Math.acos(clamp(dot(v,INDIA),-1,1))/RAD;return{v,g:Math.exp(-Math.pow(d/11,4))}});
const src=(n,c)=>`${n} people came from ${c} for treatment in 2025.`;
const ROUTES=[
 {city:'Baghdad',p:[44.4,33.3],note:src('30,989','Iraq')},
 {city:'London',p:[-0.1,51.5],could:true,note:'United Kingdom: a later market. Not a top source of patients today.'},
 {city:'Dhaka',p:[90.4,23.8],note:src('325,127','Bangladesh')},
 {city:'Nairobi',p:[36.8,-1.3],note:src('9,357','Kenya')},
 {city:'New York',p:[-74,40.7],could:true,note:'United States: we have contacts there. Still untested.'},
 {city:'Tashkent',p:[69.3,41.3],note:src('13,699','Uzbekistan')},
 {city:'Sydney',p:[151.2,-33.9],could:true,note:'Australia: a later market. Not a top source of patients today.'},
 {city:'Mogadishu',p:[45.3,2],note:src('11,506','Somalia')},
 {city:'Port Louis',p:[57.5,-20.2],could:true,note:'Mauritius: we have contacts there. Still untested.'},
 {city:'Muscat',p:[58.4,23.6],note:src('9,738','Oman')},
 {city:'Ashgabat',p:[58.4,37.9],note:src('10,231','Turkmenistan')}];
ROUTES.forEach((r,i)=>{
 const A=vec(r.p),om=Math.acos(clamp(dot(A,HUB),-1,1));
 r.A=A;r.om=om;r.km=Math.round(om*6371/10)*10;r.t=(i*.37+.3)%1;
 r.at=t=>{const s=Math.sin((1-t)*om)/Math.sin(om),u=Math.sin(t*om)/Math.sin(om),h=1+(.035+.16*om/Math.PI)*Math.sin(Math.PI*t);return[(A[0]*s+HUB[0]*u)*h,(A[1]*s+HUB[1]*u)*h,(A[2]*s+HUB[2]*u)*h]};
 r.arc=Array.from({length:81},(_,k)=>r.at(k/80));
 const m=[A[0]+HUB[0],A[1]+HUB[1],A[2]+HUB[2]],len=Math.hypot(...m);
 r.cam={lon:Math.atan2(m[0],m[2])/RAD,lat:clamp(Math.asin(m[1]/len)/RAD-5,-4,32)}});

/* medical tokens: drawn once, then stamped every frame */
const svg=(body,c)=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`);
const ICONS=[
 ['#d64550','<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.500-1.500-3-3.200-3-5.500"/><path d="M3.220 13H9.500l.5-1 2 4.500 2-7 1.500 3.500h5.270"/>'],
 ['#b57f00','<path d="M17 10c.7-.7 1.690 0 2.500 0a2.500 2.500 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.500 2.500 0 1 0-5 0c0 .81.7 1.800 0 2.500l-7 7c-.7.7-1.690 0-2.500 0a2.500 2.500 0 0 0 0 5c.28 0 .5.22.5.5a2.500 2.500 0 1 0 5 0c0-.81-.7-1.800 0-2.500Z"/>'],
 ['#7a4fc0','<path d="M9.350 14.530C7.728 12.246 6 10.221 6 7a6 5 0 0 1 12 0c-.005 3.220-1.778 5.235-3.430 7.500l3.557 4.527a1 1 0 0 1-.203 1.430l-1.894 1.360a1 1 0 0 1-1.384-.215L12 18l-2.679 3.593a1 1 0 0 1-1.390.213l-1.865-1.353a1 1 0 0 1-.203-1.422z"/><path d="M9.350 14.530 14.570 8.000"/>'],
 ['#2b7fb0','<rect x="8" y="2.500" width="8" height="4" rx="1.600"/><rect x="7" y="9" width="10" height="4" rx="1.600"/><rect x="8" y="15.500" width="8" height="4" rx="1.600"/><path d="M12 21v1.500"/>']
].map(([c,body])=>{const tile=document.createElement('canvas');tile.width=tile.height=88;const x=tile.getContext('2d');
 x.shadowColor='#04201a66';x.shadowBlur=10;x.shadowOffsetY=4;x.fillStyle='#fff';x.beginPath();x.arc(44,42,30,0,7);x.fill();
 x.shadowColor='transparent';x.strokeStyle=c;x.lineWidth=3;x.stroke();
 const im=new Image();im.onload=()=>{x.drawImage(im,26,24,36,36);api.draw()};im.src=svg(body,c);return{c,tile}});
/* each token flies one route into India */
const TOKENS=[[1,0,.12],[4,1,.34],[6,2,.56],[8,3,.2],[3,1,.72],[7,2,.9]].map(([route,icon,t])=>({route,icon,t}));

const cv=$('globe'),g=cv.getContext('2d'),stage=$('stage');
const cam={lon:0,lat:20},goal={...ROUTES[0].cam};
let W=0,H=0,R=0,cx=0,cy=0,horizon=0,drag=null,T=0,intro=1,sel=0,playing=true,auto=!calm,onSelect=()=>{},keepOff={x:0,y:0};
const par={x:0,y:0,tx:0,ty:0};

function layout(){
 W=stage.clientWidth;H=stage.clientHeight;if(!W||!H)return;
 const phone=matchMedia('(max-width:860px)').matches;
 horizon=H*(phone?.84:H<700?.78:.795);
 const iw=Math.max(W,H*.9),ih=iw*674/1199,k=iw/1199,left=(W-iw)/2,top=horizon-340*k;
 Object.assign($('meadow').style,{left:left+'px',top:top+'px',width:iw+'px',height:Math.max(ih,H-top)+'px',objectFit:'cover',objectPosition:'50% 0'});
 Object.assign($('hills').style,{left:left+'px',top:Math.max(top+308*k,horizon-10)+'px',width:iw+'px',height:Math.max(366*k,H-horizon+10)+'px',objectFit:'cover',objectPosition:'50% 0'});
 if(phone){R=Math.min(W*.4,(horizon-40)/2.1);cx=W/2;cy=R*1.14+6;keepOff={x:0,y:0}}
 else{
  const hero=$('hero'),right=hero.offsetLeft+Math.min(hero.offsetWidth,W>1280?520:420),pad=H<700?50:62;
  R=Math.min((horizon+14-pad)/2.1,(W-right)*.43);
  cx=right+(W-right)*.52;cy=(pad+horizon+14)/2;
  keepOff={x:right+6,y:hero.offsetTop+hero.offsetHeight}}
 const d=Math.min(2,devicePixelRatio||1);cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0);draw()}

function rot([x,y,z],lon,lat){const a=-lon*RAD,b=lat*RAD,ca=Math.cos(a),sa=Math.sin(a),x1=x*ca+z*sa,z1=-x*sa+z*ca,cb=Math.cos(b),sb=Math.sin(b);return[x1,y*cb-z1*sb,y*sb+z1*cb]}
let gx=0,gy=0,gr=0;
function project(v){const q=rot(v,cam.lon,cam.lat);return{x:gx+q[0]*gr,y:gy-q[1]*gr,z:q[2],v:q[2]>0||Math.hypot(q[0],q[1])>1}}

const PLANE=new Path2D('M11 0Q10-1.8 6-1.9H2L-3.500-11H-6L-3-1.900L-7-1.700L-9.500-5H-11L-10 0L-11 5H-9.500L-7 1.700L-3 1.900L-6 11H-3.500L2 1.900H6Q10 1.800 11 0Z');
function drawPlane(r,on,a){
 const t=r.t,p=project(r.at(t)),q=project(r.at(Math.min(1,t+.012)));if(!p.v)return;
 const ang=Math.atan2(q.y-p.y,q.x-p.x),fade=a*Math.min(1,t/.06,(1-t)/.24),s=(on?1.45:.92)*Math.pow(gr/300,.45)*(.88+.2*Math.max(0,p.z));
 let prev=null;g.lineCap='round';
 for(let k=0;k<=14;k++){const u=t-.17+k*.17/14;if(u<0)continue;const c=project(r.at(u));if(prev&&c.v&&prev.v){g.strokeStyle=on?'#ffd783':'#ffffff';g.globalAlpha=(on?.95:.6)*Math.pow(k/14,2)*fade;g.lineWidth=on?3:1.8;g.beginPath();g.moveTo(prev.x,prev.y);g.lineTo(c.x,c.y);g.stroke()}prev=c}
 g.globalAlpha=fade;g.save();g.translate(p.x,p.y);g.rotate(ang);g.scale(s,s);
 g.shadowColor='#03140fa0';g.shadowBlur=8;g.shadowOffsetY=4;g.fillStyle=on?'#ffcf6b':'#fff';g.fill(PLANE);
 g.shadowColor='transparent';g.lineWidth=.8;g.strokeStyle='#0c2b23';g.stroke(PLANE);g.restore();g.globalAlpha=1}

function stamp(icon,x,y,size,a){if(a<=.01)return;g.globalAlpha=a;g.drawImage(ICONS[icon].tile,x-size/2,y-size/2,size,size);g.globalAlpha=1}
function drawTokens(a){
 const base=clamp(gr*.15,28,46);
 for(const k of TOKENS){
  const r=ROUTES[k.route],t=k.t;
  if(t<=1){const p=project(r.at(t));if(!p.v)continue;stamp(k.icon,p.x,p.y,base*(.7+.3*Math.max(0,p.z))*(t<.1?t*10:1),a)}
  else{ /* arrived: rise gently above India and fade */
   const u=(t-1)/.42,h=project(HUB);if(h.z<=0)continue;
   const dx=(k.icon-1.5)*gr*.085,lift=ease(u)*gr*.3;
   g.globalAlpha=a*Math.max(0,.8*(1-u*1.6));g.strokeStyle=ICONS[k.icon].c;g.lineWidth=2;g.beginPath();g.arc(h.x,h.y,4+u*34,0,7);g.stroke();g.globalAlpha=1;
   stamp(k.icon,h.x+dx*ease(u),h.y-lift,base*(1-.2*u),a*(u<.55?1:1-(u-.55)/.45))}}}

function chip(p,dx,dy,title,sub,fill,ink,a){
 g.font='600 13px Geist, sans-serif';let w=g.measureText(title).width;
 if(sub){g.font='400 11px Geist, sans-serif';w=Math.max(w,g.measureText(sub).width)}
 w+=22;const h=sub?38:26;
 let x=p.x+dx-(dx<0?w:0),y=p.y+dy-h/2;
 if(dx<0&&x<keepOff.x&&y<keepOff.y)x=p.x-dx;
 x=clamp(x,8,W-w-8);y=clamp(y,44,H-h-8);
 g.globalAlpha=a;g.strokeStyle='#ffffffd0';g.lineWidth=1;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(clamp(p.x,x+8,x+w-8),clamp(p.y,y+4,y+h-4));g.stroke();
 g.shadowColor='#03140f55';g.shadowBlur=14;g.shadowOffsetY=6;g.fillStyle=fill;g.beginPath();g.roundRect(x,y,w,h,12);g.fill();g.shadowColor='transparent';
 g.textAlign='left';g.textBaseline='alphabetic';g.fillStyle=ink;g.font='600 13px Geist, sans-serif';g.fillText(title,x+11,y+17);
 if(sub){g.globalAlpha=a*.75;g.font='400 11px Geist, sans-serif';g.fillText(sub,x+11,y+31)}
 g.globalAlpha=1}
function pin(p,r,fill){g.fillStyle='#ffffff55';g.beginPath();g.arc(p.x,p.y,r+5,0,7);g.fill();g.fillStyle=fill;g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.arc(p.x,p.y,r,0,7);g.fill();g.stroke()}

const BUCKETS=7;
function draw(){
 if(!W)return;g.clearRect(0,0,W,H);
 const up=ease(intro/1.5);gr=R*(.84+.16*up);gx=cx+par.x*10;gy=cy+(1-up)*90+par.y*6;
 const A=clamp(intro/.7,0,1);if(A<=0)return;g.globalAlpha=A;
 /* atmosphere and contact shadow */
 let gd=g.createRadialGradient(gx,gy,gr*.98,gx,gy,gr*1.22);gd.addColorStop(0,'#7fd6bd66');gd.addColorStop(.35,'#ffffff55');gd.addColorStop(1,'#ffffff00');g.fillStyle=gd;g.beginPath();g.arc(gx,gy,gr*1.22,0,7);g.fill();
 g.save();g.translate(gx,horizon+18);g.scale(1,.12);gd=g.createRadialGradient(0,0,0,0,0,gr*.95);gd.addColorStop(0,'#0a2a2066');gd.addColorStop(1,'#0a2a2000');g.fillStyle=gd;g.beginPath();g.arc(0,0,gr*.95,0,7);g.fill();g.restore();
 gd=g.createRadialGradient(gx-gr*.38,gy-gr*.46,gr*.04,gx,gy,gr);gd.addColorStop(0,'#3f9880');gd.addColorStop(.45,'#196052');gd.addColorStop(.85,'#0e3f37');gd.addColorStop(1,'#0a2f2a');g.fillStyle=gd;g.beginPath();g.arc(gx,gy,gr,0,7);g.fill();
 /* land */
 const rad=Math.max(.95,gr/205),sea=Array.from({length:BUCKETS},()=>new Path2D()),gold=[];
 for(const d of DOTS){const q=rot(d.v,cam.lon,cam.lat);if(q[2]<=0)continue;const x=gx+q[0]*gr,y=gy-q[1]*gr,s=rad*(.62+.5*q[2]);
  if(d.g>.04){gold.push([x,y,s,d.g,q[2]]);continue}
  const b=sea[Math.min(BUCKETS-1,(q[2]*BUCKETS)|0)];b.moveTo(x+s,y);b.arc(x,y,s,0,7)}
 g.fillStyle='#b4ecd5';sea.forEach((b,i)=>{g.globalAlpha=A*(.2+.66*(i+.5)/BUCKETS);g.fill(b)});
 const hub=project(HUB);
 if(hub.z>0){const c=project(INDIA);gd=g.createRadialGradient(c.x,c.y,0,c.x,c.y,gr*.34);gd.addColorStop(0,'#ffc45a80');gd.addColorStop(1,'#ffc45a00');g.globalAlpha=A*clamp(c.z*1.4,0,1);g.save();g.beginPath();g.arc(gx,gy,gr,0,7);g.clip();g.fillStyle=gd;g.fillRect(gx-gr,gy-gr,gr*2,gr*2);g.restore()}
 for(const[x,y,s,w,z]of gold){g.globalAlpha=A*(.25+.7*z);g.fillStyle=w>.5?'#ffd477':'#dfe6a8';g.beginPath();g.arc(x,y,s*(1+.25*w),0,7);g.fill()}
 /* rim light */
 g.globalAlpha=A*.55;g.strokeStyle='#bff3df';g.lineWidth=1.2;g.beginPath();g.arc(gx,gy,gr-.6,Math.PI*.85,Math.PI*1.75);g.stroke();
 /* routes draw themselves in */
 const reach=ease((intro-.8)/1.3);
 ROUTES.forEach((r,i)=>{const on=i===sel;g.strokeStyle=on?'#ffd783':'#e9fff6';g.globalAlpha=A*(on?.95:.34);g.lineWidth=on?1.8:1;g.setLineDash(r.could?[2,5]:[]);g.beginPath();let pen=false;
  const n=Math.round(80*reach);for(let k=0;k<=n;k++){const p=project(r.arc[k]);if(!p.v){pen=false;continue}pen?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y);pen=true}g.stroke()});
 g.setLineDash([]);
 ROUTES.forEach((r,i)=>{const p=project(r.A);if(p.z<.08||i===sel)return;g.globalAlpha=A*reach;g.fillStyle='#fff';g.beginPath();g.arc(p.x,p.y,2.6,0,7);g.fill()});
 g.globalAlpha=1;
 const fly=clamp((intro-1.5)/.6,0,1);
 ROUTES.forEach((r,i)=>{if(i!==sel)drawPlane(r,false,fly)});
 if(hub.z>0){for(const o of[0,.5]){const k=calm?o:(T*.45+o)%1;g.strokeStyle='#ffd783';g.globalAlpha=A*.8*(1-k);g.lineWidth=1.6;g.beginPath();g.arc(hub.x,hub.y,5+k*26,0,7);g.stroke()}g.globalAlpha=A;pin(hub,5.5,'#f2a93b');g.globalAlpha=1}
 drawTokens(fly);
 const r=ROUTES[sel],o=project(r.A),label=clamp((intro-1.9)/.4,0,1);
 drawPlane(r,true,fly);
 const small=W<600,len=small?20:34;
 if(label>0){
  if(o.z>.1&&o.y<horizon){pin(o,4.5,'#fff');chip(o,o.x<hub.x?-len:len,-26,r.city,small?'':r.could?'possible market':'patients today','#fff','#10241e',label)}
  if(hub.z>.1)chip(hub,o.x<hub.x?len:-len,34,'India','treatment','#f2a93b','#2a1b02',label)}
 g.globalAlpha=1}

function select(i,manual){
 sel=(i+ROUTES.length)%ROUTES.length;const r=ROUTES[sel];Object.assign(goal,r.cam);
 if(manual){auto=false;r.t=.05}
 if(calm&&(manual||!cam.set)){Object.assign(cam,goal);cam.set=true}
 onSelect(r,sel);draw()}

function step(dt){
 let dirty=false;
 if(intro<3){intro+=dt;dirty=true}
 if(playing){T+=dt;dirty=true;
  ROUTES.forEach((r,i)=>{r.t+=dt*.125/Math.max(.45,r.om);if(r.t>=1){r.t=0;if(i===sel&&auto){ROUTES[(i+1)%ROUTES.length].t=.05;select(i+1)}}});
  if(intro>1.5)for(const k of TOKENS){k.t+=dt*.11/Math.max(.45,ROUTES[k.route].om)*(k.t>1?1.5:1);if(k.t>1.42){k.t=0;k.route=[1,4,6,8,3,7,0,10][(k.icon*3+(T|0))%8]}}
  onSelect(ROUTES[sel],sel)}
 if(!drag&&!calm){const d=((goal.lon+(playing?Math.sin(T*.25)*5:0)-cam.lon+540)%360)-180,e=goal.lat-cam.lat;
  if(Math.abs(d)>.03||Math.abs(e)>.03){const k=1-Math.pow(.16,dt);cam.lon+=d*k;cam.lat+=e*k;dirty=true}}
 if(Math.abs(par.tx-par.x)>.002||Math.abs(par.ty-par.y)>.002){par.x+=(par.tx-par.x)*.08;par.y+=(par.ty-par.y)*.08;dirty=true;
  $('hills').style.transform=`translate(${par.x*-7}px,0)`;$('meadow').style.transform=`translate(${par.x*-3}px,0)`}
 if(dirty||drag)draw()}

cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,moved:0};cv.classList.add('drag');cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{
 if(!drag){if(!calm&&e.pointerType==='mouse'){par.tx=e.offsetX/W-.5;par.ty=e.offsetY/H-.5}return}
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.moved+=Math.abs(dx)+Math.abs(dy);cam.lon-=dx*.3;cam.lat=clamp(cam.lat+dy*.25,-55,65);Object.assign(goal,cam);drag.x=e.clientX;drag.y=e.clientY;auto=false;draw()});
cv.addEventListener('pointerup',e=>{if(drag&&drag.moved<6){const b=cv.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;let best=-1,d=24;
  ROUTES.forEach((r,i)=>{for(const v of[r.A,r.at(r.t)]){const p=project(v);if(p.z>0){const h=Math.hypot(p.x-x,p.y-y);if(h<d){d=h;best=i}}}});if(best>=0)select(best,true)}
 drag=null;cv.classList.remove('drag')});
cv.addEventListener('pointercancel',()=>{drag=null;cv.classList.remove('drag')});

const api={ROUTES,layout,draw,step,select,
 get sel(){return sel},get playing(){return playing},
 play(v){playing=v},
 enter(){intro=calm?3:0;if(calm){Object.assign(cam,goal)}else{cam.lon=goal.lon-130;cam.lat=8}},
 listen(f){onSelect=f},
 info(){return{cx,cy,R,horizon,W,H,T,tokens:TOKENS.map(k=>+k.t.toFixed(3))}}};
return api})();
