/* ---------- globe: a pale sphere, thin routes into India, one medical mark at a time ---------- */
const $=id=>document.getElementById(id);
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const RAD=Math.PI/180;
const vec=([lon,lat])=>{const a=lon*RAD,b=lat*RAD;return[Math.cos(b)*Math.sin(a),Math.sin(b),Math.cos(b)*Math.cos(a)]};
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const ease=t=>1-Math.pow(1-clamp(t,0,1),3);

const Globe=(()=>{
const HUB=vec([77.2,28.6]),INDIA=vec([79,22]),HOME={lon:56,lat:17};
/* India is marked by colour on the dots, not by a border line */
const DOTS=LAND.map(p=>{const v=vec(p),d=Math.acos(clamp(dot(v,INDIA),-1,1))/RAD;return{v,g:Math.exp(-Math.pow(d/11,4))}});
const ROUTES=[
 {city:'London',p:[-0.1,51.5],could:true,note:'A later market'},
 {city:'Baghdad',p:[44.4,33.3],note:'30,989 came from Iraq in 2025'},
 {city:'Nairobi',p:[36.8,-1.3],note:'9,357 came from Kenya in 2025'},
 {city:'Tashkent',p:[69.3,41.3],note:'13,699 came from Uzbekistan in 2025'},
 {city:'Port Louis',p:[57.5,-20.2],could:true,note:'Mauritius: we have contacts'},
 {city:'Dhaka',p:[90.4,23.8],note:'325,127 came from Bangladesh in 2025'},
 {city:'New York',p:[-74,40.7],could:true,note:'United States: we have contacts'}];
ROUTES.forEach(r=>{const A=vec(r.p),om=Math.acos(clamp(dot(A,HUB),-1,1));
 r.A=A;r.at=t=>{const s=Math.sin((1-t)*om)/Math.sin(om),u=Math.sin(t*om)/Math.sin(om),h=1+(.02+.13*om/Math.PI)*Math.sin(Math.PI*t);return[(A[0]*s+HUB[0]*u)*h,(A[1]*s+HUB[1]*u)*h,(A[2]*s+HUB[2]*u)*h]};
 r.arc=Array.from({length:81},(_,k)=>r.at(k/80))});

/* the four kinds of case, drawn once and stamped each frame */
const svg=(body,c)=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`);
const ICONS=[
 ['#d64550','<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.500-1.500-3-3.200-3-5.500"/><path d="M3.220 13H9.500l.5-1 2 4.500 2-7 1.500 3.500h5.270"/>'],
 ['#b57f00','<path d="M17 10c.7-.7 1.690 0 2.500 0a2.500 2.500 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.500 2.500 0 1 0-5 0c0 .81.7 1.800 0 2.500l-7 7c-.7.7-1.690 0-2.500 0a2.500 2.500 0 0 0 0 5c.28 0 .5.22.5.5a2.500 2.500 0 1 0 5 0c0-.81-.7-1.800 0-2.500Z"/>'],
 ['#7a4fc0','<path d="M9.350 14.530C7.728 12.246 6 10.221 6 7a6 5 0 0 1 12 0c-.005 3.220-1.778 5.235-3.430 7.500l3.557 4.527a1 1 0 0 1-.203 1.430l-1.894 1.360a1 1 0 0 1-1.384-.215L12 18l-2.679 3.593a1 1 0 0 1-1.390.213l-1.865-1.353a1 1 0 0 1-.203-1.422z"/><path d="M9.350 14.530 14.570 8.000"/>'],
 ['#2b7fb0','<rect x="8" y="2.500" width="8" height="4" rx="1.600"/><rect x="7" y="9" width="10" height="4" rx="1.600"/><rect x="8" y="15.500" width="8" height="4" rx="1.600"/><path d="M12 21v1.500"/>']
].map(([c,body])=>{const tile=document.createElement('canvas');tile.width=tile.height=96;const x=tile.getContext('2d');
 x.shadowColor='#24463833';x.shadowBlur=14;x.shadowOffsetY=6;x.fillStyle='#fff';x.beginPath();x.arc(48,45,31,0,7);x.fill();
 const im=new Image();im.onload=()=>{x.shadowColor='transparent';x.drawImage(im,30,27,36,36);api.draw()};im.src=svg(body,c);return{c,tile}});
/* one mark travels at a time: slow on purpose */
const SEQ=[1,2,0,3,4],TRIP=8,REST=1.6,PERIOD=TRIP+REST;
function carrier(){const s=Math.max(0,T-1.6),n=Math.floor(s/PERIOD),local=s-n*PERIOD,t=clamp(local/TRIP,0,1);
 return{route:SEQ[n%SEQ.length],icon:n%ICONS.length,t,e:t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,after:clamp((local-TRIP)/REST,0,1),started:T>1.6}}

const cv=$('globe'),g=cv.getContext('2d'),stage=$('stage');
const cam={...HOME};
let W=0,H=0,R=0,cx=0,cy=0,horizon=0,drag=null,T=0,intro=3,hover=-1,pinned=-1,touched=-9,gx=0,gy=0,gr=0;

function layout(){
 W=stage.clientWidth;H=stage.clientHeight;if(!W||!H)return;
 const phone=matchMedia('(max-width:860px)').matches;
 horizon=H*(phone?.9:.875);
 const iw=Math.max(W,H*.9),k=iw/1199,left=(W-iw)/2,top=horizon-340*k;
 Object.assign($('meadow').style,{left:left+'px',top:top+'px',width:iw+'px',height:Math.max(iw*674/1199,H-top)+'px',objectFit:'cover',objectPosition:'50% 0'});
 Object.assign($('hills').style,{left:left+'px',top:Math.max(top+308*k,horizon-10)+'px',width:iw+'px',height:Math.max(366*k,H-horizon+10)+'px',objectFit:'cover',objectPosition:'50% 0'});
 if(phone){R=Math.min(W*.4,(horizon-24)/2.08);cx=W/2;cy=R+16}
 else{const hero=$('hero'),right=hero.offsetLeft+hero.offsetWidth,pad=clamp(H*.085,40,100);
  R=Math.min((horizon-pad)/2.04,(W-right)*.415);cx=right+(W-right)*.5;cy=Math.min((pad+horizon)/2,horizon-R-4)}
 const d=Math.min(2,devicePixelRatio||1);cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0);draw()}

function rot([x,y,z],lon,lat){const a=-lon*RAD,b=lat*RAD,ca=Math.cos(a),sa=Math.sin(a),x1=x*ca+z*sa,z1=-x*sa+z*ca,cb=Math.cos(b),sb=Math.sin(b);return[x1,y*cb-z1*sb,y*sb+z1*cb]}
function project(v){const q=rot(v,cam.lon,cam.lat);return{x:gx+q[0]*gr,y:gy-q[1]*gr,z:q[2],v:q[2]>0||Math.hypot(q[0],q[1])>1}}
function path(points){let pen=false;g.beginPath();for(const v of points){const p=project(v);if(!p.v){pen=false;continue}pen?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y);pen=true}g.stroke()}

function chip(p,side,dy,title,sub,a){
 g.font='600 13px Geist, sans-serif';let w=g.measureText(title).width;
 if(sub){g.font='400 11.5px Geist, sans-serif';w=Math.max(w,g.measureText(sub).width)}
 w+=24;const h=sub?42:28,x=clamp(side<0?p.x-14-w:p.x+14,8,W-w-8),y=clamp(p.y+dy-h/2,8,H-h-8);
 g.globalAlpha=a;g.shadowColor='#24463826';g.shadowBlur=18;g.shadowOffsetY=8;g.fillStyle='#fff';g.beginPath();g.roundRect(x,y,w,h,sub?13:14);g.fill();g.shadowColor='transparent';
 g.textAlign='left';g.textBaseline='alphabetic';g.fillStyle='#141a17';g.font='600 13px Geist, sans-serif';g.fillText(title,x+12,y+18);
 if(sub){g.fillStyle='#66706a';g.font='400 11.5px Geist, sans-serif';g.fillText(sub,x+12,y+33)}
 g.globalAlpha=1}

const BUCKETS=7;
function draw(){
 if(!W)return;g.clearRect(0,0,W,H);
 const up=ease(intro/1.6),A=clamp(intro/1.1,0,1);if(A<=0)return;
 gr=R*(.94+.06*up);gx=cx;gy=cy+(1-up)*40;g.globalAlpha=A;
 /* soft shadow and halo */
 g.save();g.translate(gx,gy+gr*1.02);g.scale(1,.11);let gd=g.createRadialGradient(0,0,0,0,0,gr*.85);gd.addColorStop(0,'#2e574540');gd.addColorStop(1,'#2e574500');g.fillStyle=gd;g.beginPath();g.arc(0,0,gr*.85,0,7);g.fill();g.restore();
 gd=g.createRadialGradient(gx,gy,gr*.97,gx,gy,gr*1.16);gd.addColorStop(0,'#ffffffee');gd.addColorStop(1,'#ffffff00');g.fillStyle=gd;g.beginPath();g.arc(gx,gy,gr*1.16,0,7);g.fill();
 /* porcelain sphere */
 gd=g.createRadialGradient(gx-gr*.34,gy-gr*.42,gr*.05,gx,gy,gr*1.02);gd.addColorStop(0,'#ffffff');gd.addColorStop(.5,'#f5f8f6');gd.addColorStop(.83,'#e2ece7');gd.addColorStop(1,'#c3d6cd');g.fillStyle=gd;g.beginPath();g.arc(gx,gy,gr,0,7);g.fill();
 /* land */
 const rad=Math.max(1,gr/196),sea=Array.from({length:BUCKETS},()=>new Path2D()),warm=[];
 for(const d of DOTS){const q=rot(d.v,cam.lon,cam.lat);if(q[2]<=0)continue;const x=gx+q[0]*gr,y=gy-q[1]*gr,s=rad*(.6+.45*q[2]);
  if(d.g>.12){warm.push([x,y,s,d.g,q[2]]);continue}
  const b=sea[Math.min(BUCKETS-1,(q[2]*BUCKETS)|0)];b.moveTo(x+s,y);b.arc(x,y,s,0,7)}
 g.fillStyle='#3f7563';sea.forEach((b,i)=>{g.globalAlpha=A*(.24+.6*(i+.5)/BUCKETS);g.fill(b)});
 for(const[x,y,s,w,z]of warm){g.globalAlpha=A*(.3+.7*z)*(.45+.55*w);g.fillStyle='#d5652c';g.beginPath();g.arc(x,y,s*(1.08+.2*w),0,7);g.fill()}
 g.globalAlpha=A;g.strokeStyle='#c6d6ce';g.lineWidth=1;g.beginPath();g.arc(gx,gy,gr,0,7);g.stroke();
 /* routes */
 const reach=ease((intro-.7)/1.6),c=carrier();g.lineCap='round';g.lineJoin='round';
 ROUTES.forEach((r,i)=>{const lit=i===hover||i===pinned;g.strokeStyle='#2f7355';g.globalAlpha=A*(lit?.9:.36);g.lineWidth=lit?1.8:1.1;g.setLineDash(r.could?[1.5,5]:[]);path(r.arc.slice(0,Math.round(80*reach)+1))});
 g.setLineDash([]);
 ROUTES.forEach((r,i)=>{const p=project(r.A);if(p.z<.06)return;const lit=i===hover||i===pinned;g.globalAlpha=A*reach;g.fillStyle=lit?'#2f7355':'#fff';g.strokeStyle='#2f7355';g.lineWidth=1.4;g.beginPath();g.arc(p.x,p.y,lit?4.5:3,0,7);g.fill();g.stroke()});
 /* India */
 const hub=project(HUB);
 if(hub.z>0){if(!calm){const k=(T/4)%1;g.globalAlpha=A*.45*(1-k);g.strokeStyle='#dd7a43';g.lineWidth=1.4;g.beginPath();g.arc(hub.x,hub.y,6+k*22,0,7);g.stroke()}
  g.globalAlpha=A;g.fillStyle='#fff';g.beginPath();g.arc(hub.x,hub.y,8,0,7);g.fill();g.fillStyle='#dd7a43';g.beginPath();g.arc(hub.x,hub.y,5,0,7);g.fill()}
 /* the one travelling mark */
 if(c.started){const r=ROUTES[c.route],col=ICONS[c.icon].c;
  if(c.t<1){const fade=Math.min(1,c.t/.08,(1-c.t)/.1),p=project(r.at(c.e));
   g.strokeStyle=col;g.lineWidth=2.2;for(let k=0;k<12;k++){const a=c.e-.2+k*.2/12,b=a+.2/12;if(a<0)continue;g.globalAlpha=A*fade*.8*(k+1)/12;path([r.at(a),r.at(b)])}
   if(p.v){const s=clamp(gr*.21,42,62);g.globalAlpha=A*fade;g.drawImage(ICONS[c.icon].tile,p.x-s/2,p.y-s/2,s,s)}}
  else if(hub.z>0){g.globalAlpha=A*.6*(1-c.after);g.strokeStyle=col;g.lineWidth=2;g.beginPath();g.arc(hub.x,hub.y,9+c.after*26,0,7);g.stroke()}}
 g.globalAlpha=1;
 const label=clamp((intro-1.8)/.5,0,1);
 if(label>0&&hub.z>.15)chip(hub,1,-30,'India','',label);
 const i=hover>=0?hover:pinned;
 if(i>=0){const p=project(ROUTES[i].A);if(p.z>.06)chip(p,p.x<hub.x?-1:1,-24,ROUTES[i].city,ROUTES[i].note,1)}
 g.globalAlpha=1}

function step(dt){
 if(intro<3)intro+=dt;T+=dt;
 /* a very slow sway keeps India in view; after a drag it waits, then drifts home */
 if(!drag&&T-touched>5){const lon=HOME.lon+(calm?0:Math.sin(T*Math.PI/18)*7),d=((lon-cam.lon+540)%360)-180,k=1-Math.pow(.25,dt);cam.lon+=d*k;cam.lat+=(HOME.lat-cam.lat)*k}
 draw()}
function near(e){const b=cv.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;let best=-1,d=22;
 ROUTES.forEach((r,i)=>{const p=project(r.A);if(p.z>.06){const h=Math.hypot(p.x-x,p.y-y);if(h<d){d=h;best=i}}});return best}

cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,moved:0};cv.classList.add('drag');cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{
 if(!drag){if(e.pointerType==='mouse'){hover=near(e);cv.style.cursor=hover>=0?'pointer':''}return}
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.moved+=Math.abs(dx)+Math.abs(dy);cam.lon-=dx*.3;cam.lat=clamp(cam.lat+dy*.25,-55,65);drag.x=e.clientX;drag.y=e.clientY;touched=T;draw()});
cv.addEventListener('pointerup',e=>{if(drag&&drag.moved<6){pinned=near(e);if(pinned>=0)touched=T}drag=null;cv.classList.remove('drag');draw()});
cv.addEventListener('pointercancel',()=>{drag=null;cv.classList.remove('drag')});
cv.addEventListener('pointerleave',()=>{hover=-1});

const api={ROUTES,layout,draw,step,
 enter(){T=0;touched=-9;hover=pinned=-1;intro=calm?3:0;Object.assign(cam,HOME);if(!calm)cam.lon-=26},
 info(){const c=carrier(),p=project(ROUTES[c.route].at(c.e));return{cx,cy,R,horizon,W,H,T,cam:{...cam},pinned,carrier:{route:c.route,t:+c.t.toFixed(3),x:p.x,y:p.y},
  cities:ROUTES.map(r=>{const q=project(r.A);return{city:r.city,x:q.x,y:q.y,z:q.z}})}}};
return api})();
