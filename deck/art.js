/* ---------- the journey, drawn: one small model per step, one camera, one light ---------- */
const Art=(()=>{
const U=30,C=.866,OX=280,OY=196;
const f=n=>Math.round(n*10)/10,f3=n=>Math.round(n*1000)/1000;
const P=(x,y,z=0)=>[OX+(x-y)*U*C,OY+(x+y)*U/2-z*U];
const S=(x,y,z)=>P(x,y,z).map(f).join(',');
let defs='',n=0,made={};

/* colours as [top, left face, right face] */
const K={
 white:['#ffffff','#eef3f0','#d6e2dc'],porc:['#fbfdfc','#dcebe3','#c6dcd1'],
 sage:['#cfe6da','#a9cdbb','#8bb7a1'],jade:['#4a9775','#2f7355','#215840'],deep:['#246a5a','#0f4d42','#093830'],
 coral:['#f59a6c','#dd6b31','#b9521f'],sand:['#f8ecd8','#ead3b0','#d4b68c'],gold:['#fce7ab','#efc766','#cf9f3d'],
 ink:['#404b45','#262f2a','#141b18'],land:['#eef7f1','#d5e8dd','#c0dacd']};

const stops=a=>a.map(([o,c,al])=>`<stop offset="${o}" stop-color="${c}"${al==null?'':` stop-opacity="${al}"`}/>`).join('');
function paint(a,x1,y1,x2,y2,user){
 const key=[a.join(),x1,y1,x2,y2,user].join('|');if(made[key])return made[key];
 const id='jg'+(n++);defs+=`<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"${user?' gradientUnits="userSpaceOnUse"':''}>${stops(a)}</linearGradient>`;
 return made[key]=`url(#${id})`}

/* a soft-cornered block: the only solid everything else is built from */
function block(x,y,z,w,d,h,c,r=.14){
 r=Math.max(.001,Math.min(r,w/2,d/2));
 const arc=(cx,cy,a0,a1)=>{const o=[],k=r>.04?7:1;for(let i=0;i<=k;i++){const a=(a0+(a1-a0)*i/k)*Math.PI/180;o.push([cx+r*Math.cos(a),cy+r*Math.sin(a)])}return o};
 const front=[...arc(x+w-r,y+r,-45,0),...arc(x+w-r,y+d-r,0,90),...arc(x+r,y+d-r,90,135)];
 const top=[...arc(x+r,y+r,180,270),...arc(x+w-r,y+r,270,360),...arc(x+w-r,y+d-r,0,90),...arc(x+r,y+d-r,90,180)];
 const xs=front.map(p=>P(p[0],p[1])[0]),lo=Math.min(...xs),hi=Math.max(...xs),at=(px,py)=>f3((P(px,py)[0]-lo)/(hi-lo||1));
 const side=paint([[0,c[1]],[at(x+w-r,y+d),c[1]],[at(x+w,y+d-r),c[2]],[1,c[2]]],f(lo),0,f(hi),0,true);
 return`<path d="M${front.map(p=>S(p[0],p[1],z+h)).join('L')}L${[...front].reverse().map(p=>S(p[0],p[1],z)).join('L')}Z" fill="${side}"/><path d="M${top.map(p=>S(p[0],p[1],z+h)).join('L')}Z" fill="${c[0]}"/>`}
const poly=(a,fill,extra='')=>`<path d="M${a.map(p=>S(...p)).join('L')}Z" fill="${fill}"${extra}/>`;
const line=(a,col,wd,extra='')=>`<path d="M${a.map(p=>S(...p)).join('L')}" fill="none" stroke="${col}" stroke-width="${wd}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;

/* flat drawing laid onto a face; inside, 30 units = one block of the model */
const face=(a,b,c,d,pt,inner)=>`<g transform="matrix(${a},${b},${c},${d},${f(pt[0])},${f(pt[1])})">${inner}</g>`;
const onL=(x,y,z,inner)=>face(C,.5,0,1,P(x,y,z),inner);   /* wall that looks down-left: y fixed */
const onR=(x,y,z,inner)=>face(C,-.5,0,1,P(x,y,z),inner);  /* wall that looks down-right: x fixed, y is its far-left end */
const onT=(x,y,z,inner)=>face(C,.5,-C,.5,P(x,y,z),inner);  /* lying flat */
const rect=(u,v,w,h,fill,rx=2,extra='')=>`<rect x="${u}" y="${v}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${extra}/>`;
const text=(u,v,t,size=11,fill='#141a17',weight=400,anchor='start')=>`<text x="${u}" y="${v}" font-size="${size}" fill="${fill}" font-weight="${weight}" text-anchor="${anchor}">${t}</text>`;

const shadow=(x,y,w,d,o=1,z=0)=>{const[a,b]=P(x+w/2+.25,y+d/2,z),r=(w+d)*U*.5;return`<ellipse cx="${f(a)}" cy="${f(b)}" rx="${f(r*C*1.08)}" ry="${f(r*.55)}" fill="url(#jsh)" opacity="${o}"/>`};
const at=(x,y,z,inner,s=1)=>{const[a,b]=P(x,y,z);return`<g transform="translate(${f(a)},${f(b)})${s!==1?` scale(${s})`:''}">${inner}</g>`};
/* every piece says how it arrives (k) and when (t, ms); motion.js plays it. At rest nothing is moved or hidden,
   except the passing touches (a tick, a sent report, a floating heart) that exist only while they play */
const step=(dx,dy,dz=0)=>`${f((dx-dy)*U*C)},${f((dx+dy)*U/2-dz*U)}`;
const fx=(k,t,inner,o={})=>`<g data-k="${k}" data-t="${t}"${o.from?` data-f="${step(...o.from)}"`:''}${o.by?` data-f="${o.by}"`:''}${o.d?` data-d="${o.d}"`:''}${o.snd?` data-s="${o.snd}"`:''}${o.buzz?` data-v="${o.buzz}"`:''}${o.cls?` class="${o.cls}"`:''}${o.attr||''}>${inner}</g>`;
const it=(k,t,inner,o={})=>fx(k,t,inner,{...o,cls:'it'+(o.cls?' '+o.cls:'')});
const passing=(k,t,inner,o={})=>fx(k,t,inner,{...o,attr:' opacity="0"'+(o.attr||'')});
const tick=(t,x,y,z)=>passing('ping',t,at(x,y,z,'<circle r="14" fill="#2f7355" stroke="#fff" stroke-width="3"/><path d="M-6,0l4,4.5l8-9" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'),{d:1300,snd:'tick'});

/* ---- things ---- */
function person(x,y,o={}){
 const{shirt='#2f7355',legs='#33423b',hair='#2a211d',skin='#c98f6b',s=1,z=0,sit=false,arm=false}=o;
 const leg=sit?`<path d="M-4,-13 L9,-12 L9,0 M3,-12 L14,-10 L14,2" stroke="${legs}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
  :`<path class="leg a" style="transform-origin:-4px -20px" d="M-4,-20V-2" stroke="${legs}" stroke-width="6.4" stroke-linecap="round"/><path class="leg b" style="transform-origin:4px -20px" d="M4,-20V-2" stroke="${legs}" stroke-width="6.4" stroke-linecap="round"/>`;
 const body=`<g class="gait"><g transform="translate(0,${sit?6:0})"><path d="M-10,-19 C-11,-37 -7,-43 0,-43 C7,-43 11,-37 10,-19 Q0,-15 -10,-19Z" fill="${shirt}"/><path d="M1,-43 C7,-42 11,-37 10,-19 Q6,-17 1,-17Z" fill="#000" opacity=".1"/>${arm?`<path d="M7,-34 L17,-32 L19,-39" stroke="${shirt}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`:''}
  <circle cy="-52" r="8.6" fill="${skin}"/><path d="M-8.8,-52 C-10,-64 10,-64 8.8,-52 C6,-57 -2,-59 -8.8,-52Z" fill="${hair}"/></g></g>`;
 return at(x,y,z,`<ellipse cx="4" cy="1" rx="15" ry="6" fill="url(#jsh)"/>${leg}${body}`,s)}
const father=(x,y,o={})=>person(x,y,{shirt:'#dfe9e4',legs:'#66756d',hair:'#c9cdca',skin:'#b97e5c',...o});
const daughter=(x,y,o={})=>person(x,y,{shirt:'#2f7355',legs:'#27352f',hair:'#2a1c16',skin:'#c98f6b',...o});

function palm(x,y,h,t=0){
 const[a,b]=P(x,y,0),[c,d]=P(x,y,h),tx=c+7,ty=d,pivot=` style="transform-origin:${f(tx)}px ${f(ty)}px"`;
 const leaf=([dx,dy],col)=>`<path d="M${f(tx)},${f(ty)}q${dx*.5},${dy*.5-18} ${dx},${dy}q${-dx*.62},${-dy*.3-5} ${-dx},${-dy}Z" fill="${col}"/>`;
 return fx('rise',t,shadow(x-.6,y-.6,1.2,1.2,.8)+`<path d="M${f(a)},${f(b)}Q${f(a+12)},${f((b+d)/2)} ${f(tx)},${f(ty)}" fill="none" stroke="#c0a179" stroke-width="5.5" stroke-linecap="round"/>`)
  +fx('grow',t+420,`<g class="sway"${pivot}>${[[-42,8],[-30,-14],[2,-27],[32,-14],[44,10]].map((p,i)=>leaf(p,i%2?'#3f8d6c':'#2f7355')).join('')}${[[-18,18],[22,20]].map(p=>leaf(p,'#57a382')).join('')}</g>`,{attr:pivot})}
function tree(x,y,s=1){
 return at(x,y,0,`<ellipse cx="5" cy="1" rx="17" ry="7" fill="url(#jsh)"/><path d="M0,0V-14" stroke="#b7976d" stroke-width="4" stroke-linecap="round"/><circle cy="-30" r="17" fill="url(#jleaf)"/>`,s)}
function car(x,y){
 const wheel=u=>onL(x,y+1.25,.32,`<circle cx="${u}" cy="0" r="8.5" fill="#222b27"/><circle cx="${u}" cy="0" r="3.4" fill="#cfd8d3"/>`);
 return shadow(x,y,2.5,1.25)+block(x,y,.22,2.5,1.25,.55,K.white,.3)+block(x+.5,y+.07,.77,1.35,1.11,.55,K.white,.32)
  +onL(x+.62,y+1.19,1.24,rect(0,0,14,11,'#9ccbd5',3)+rect(17,0,14,11,'#9ccbd5',3))+onR(x+1.86,y+1.07,1.24,rect(2,0,24,11,'#b9dde3',3))
  +onL(x,y+1.26,.62,rect(2,0,71,5,'#2f7355',2))+onR(x+2.51,y+1.1,.66,rect(1,0,7,5,'#f6c85c',2)+rect(23,0,7,5,'#f6c85c',2))+wheel(13)+wheel(59)}
function hospital(x,y,w,h,sel,t=0){
 const rows=Math.max(2,Math.round(h*1.15)),win=(u0,v,cols,col)=>Array.from({length:cols},(_,i)=>rect(u0+i*(w*30-16)/cols,v,(w*30-16)/cols-5,9,col,2)).join('');
 let o=shadow(x,y,w,w)+block(x,y,0,w,w,h,sel?K.porc:K.white,.22);
 for(let r=0;r<rows;r++){const v=8+r*(h*30-36)/(rows-.4);
  o+=fx('light',t+620+(rows-r)*110,onL(x,y+w,h,win(8,v,3,sel?'#5aa486':'#a9d2da'))+onR(x+w,y+w,h,win(8,v,3,sel?'#3f8d6c':'#8bc0cc')))}
 o+=onL(x+w/2-.45,y+w,.75,rect(0,0,27,23,'#2f4a40',3)+rect(2,3,11,20,'#bfe0e6',1)+rect(14,3,11,20,'#bfe0e6',1))+block(x+w/2-.65,y+w,.8,1.3,.42,.12,K.jade,.06);
 o+=block(x+.18,y+.18,h,w-.36,w-.36,.16,sel?K.sage:K.porc,.16);
 o+=onT(x+w/2,y+w/2,h+.17,rect(-4.5,-14,9,28,sel?'#dd6b31':'#2f7355',2)+rect(-14,-4.5,28,9,sel?'#dd6b31':'#2f7355',2));
 return o}

/* camera-facing cards: price tags, signs, speech */
function tag(x,y,z,head,big,on){
 return at(x,y,z,`<path d="M-7,-9 L0,0 L7,-9Z" fill="${on?'#d5652c':'#fff'}"/><rect x="-50" y="-57" width="100" height="49" rx="14" fill="${on?'#d5652c':'#fff'}" filter="url(#jdrop)"/>`
  +text(0,-39,head,12,on?'#ffe9dc':'#636b66',500,'middle')+text(0,-18,big,20,on?'#fff':'#141a17',500,'middle'))}
function bubble(x,y,z,t,w,on){
 return at(x,y,z,`<g class="bob"><path d="M${-w/2+12},-8 L${-w/2+8},4 L${-w/2+26},-8Z" fill="${on?'#d5652c':'#fff'}"/><rect x="${-w/2}" y="-36" width="${w}" height="29" rx="14.5" fill="${on?'#d5652c':'#fff'}" filter="url(#jdrop)"/>${text(0,-17,t,12,on?'#fff':'#141a17',500,'middle')}</g>`)}

/* ---- the ground every model stands on ---- */
function ground(kind){
 const[a,b]=P(5,5,-.7);
 let o=`<circle cx="280" cy="268" r="262" fill="url(#jhalo)"/><ellipse cx="${a}" cy="${b+112}" rx="250" ry="44" fill="url(#jsh)" opacity=".8"/>`;
 o+=block(0,0,-.62,10,10,.62,kind==='road'?K.porc:K.land,1);
 if(kind==='island'){
  o+=`<g clip-path="url(#jtop)">${poly([[-1,7.5,0],[3.2,7.9,0],[6,7.3,0],[11,8,0],[11,11,0],[-1,11,0]],'#f4e7cd')}${poly([[-1,7.85,0],[3.2,8.25,0],[6,7.65,0],[11,8.35,0],[11,11,0],[-1,11,0]],'url(#jsea)')}`
   +[[1.4,9],[4.6,8.7],[7.6,9.3],[3,9.55],[8.6,8.9]].map(([x,y])=>`<g class="wave">${line([[x,y,0],[x+.45,y,0]],'#fff',2)}</g>`).join('')+`</g>`}
 if(kind==='road'){
  o+=`<g clip-path="url(#jtop)">${poly([[-1,6.5,0],[11,6.5,0],[11,8.7,0],[-1,8.7,0]],'#c9d6d0')}${[0,1,2,3,4,5,6,7,8].map(i=>line([[.35+i*1.15,7.6,0],[.95+i*1.15,7.6,0]],'#fff',2.6)).join('')}</g>`}
 return o}

/* the home island, used to leave from and to come back to */
function islandHome(t0=0){
 const peak=(x,y,w,h,c1,c2)=>poly([[x,y+w,0],[x+w*.42,y+w*.4,h],[x+w,y+w,0]],c1)+poly([[x+w,y+w,0],[x+w*.42,y+w*.4,h],[x+w,y,0]],c2);
 let o=it('rise',t0,peak(1.1,.1,3.3,5,'#9ecab4','#73a98f'),{d:900})+it('rise',t0+160,peak(.4,1.6,2.4,3,'#b4d6c5','#8fbda7'),{d:800});
 let h=shadow(3.7,2.5,3,2.7)+block(3.7,2.5,0,3,2.7,1.9,K.white,.08);
 const x0=3.45,x1=6.95,y0=2.3,y1=5.45,ym=3.87,e=1.85,t=3.15;
 h+=poly([[x0,y0,e],[x1,y0,e],[x1,ym,t],[x0,ym,t]],'#2b6a50')+poly([[x1,y0,e],[x1,y1,e],[x1,ym,t]],'#d6e2dc')+poly([[x0,y1,e],[x1,y1,e],[x1,ym,t],[x0,ym,t]],paint([[0,'#4a9775'],[1,'#2f7355']],0,0,0,1));
 h+=onL(4.05,5.2,1.38,rect(0,0,20,41,'#d4b68c',3)+`<circle cx="15" cy="23" r="1.8" fill="#6d5636"/>`)
  +onL(5.2,5.2,1.35,rect(0,0,34,22,'#f6c85c',3,' class="lit"')+`<path d="M17,0V22M0,11H34" stroke="#fff" stroke-width="2"/>`)
  +onR(6.7,4.6,1.35,rect(0,0,30,22,'#a9d2da',3)+`<path d="M15,0V22" stroke="#fff" stroke-width="2"/>`);
 h+=block(3.5,5.2,0,3.5,1.35,.14,K.sand,.1);
 o+=it('drop',t0+320,h);
 return o}

/* ---- the seven moments ---- */
const SPOTS=[[2.4,9.4],[6.7,6.7],[9.45,2.45]]; /* where Élodie stands to look at each hospital */
const SCENE=[
/* 1 the message: home assembles, she steps out, the phone rises from her hand, the reports leave for India */
()=>{const dots=(t,x,y)=>passing('ping',t,`<g transform="translate(${x},${y})"><rect x="-19" y="-10" width="38" height="20" rx="10" fill="#dfe8e3"/>${[-8,0,8].map((u,i)=>`<circle class="typing" style="animation-delay:${i*.15}s" cx="${u}" r="2.6" fill="#2f7355"/>`).join('')}</g>`,{d:520});
 const phone=`<g class="bob"><rect x="-40" y="-126" width="86" height="146" rx="17" fill="#141b18" filter="url(#jdrop)"/><rect x="-36" y="-122" width="78" height="138" rx="13.5" fill="#fbfdfc"/><rect x="-10" y="-117" width="26" height="6" rx="3" fill="#141b18"/>`
  +fx('say',2250,`<rect x="-30" y="-100" width="50" height="30" rx="10" fill="#d5652c"/><path d="M-23,-90h34M-23,-81h24" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,{cls:'from-left',snd:'bubble'})
  +fx('say',2650,`<rect x="-30" y="-64" width="50" height="34" rx="10" fill="#fbeadf"/><rect x="-24" y="-58" width="16" height="22" rx="3" fill="#fff"/><path d="M-21,-52h10M-21,-47h10M-21,-42h6" stroke="#d5652c" stroke-width="1.8" stroke-linecap="round"/><path d="M-3,-51h17M-3,-43h11" stroke="#b9521f" stroke-width="2.4" stroke-linecap="round"/>`,{cls:'from-left',snd:'bubble'})
  +dots(3050,22,-8)+fx('say',3550,`<rect x="-8" y="-20" width="44" height="24" rx="10" fill="#e3efe8"/><path d="M0,-12h27M0,-5h18" stroke="#2f7355" stroke-width="3" stroke-linecap="round"/>`,{cls:'from-right',snd:'bubble'})+`</g>`;
 const report=`<rect x="-11" y="-14" width="22" height="28" rx="4" fill="#fff" filter="url(#jdrop)"/><path d="M-6,-6h12M-6,0h12M-6,6h7" stroke="#d5652c" stroke-width="2.2" stroke-linecap="round"/>`;
 return{label:'Élodie at home in Port Louis, sending her father’s reports from her phone',ground:'island',body:
  islandHome(0)+it('fade',0,'',{snd:'rise'})
  +palm(1.3,5.6,3.1,450)+palm(8.7,2.1,2.6,600)+it('pop',800,tree(8.9,5.4,.85))
  +it('drop',750,block(4.15,5.55,.14,.8,.65,.45,K.sand,.1)+block(4.15,5.55,.59,.18,.65,.85,K.sand,.08)+father(4.6,5.9,{z:.14,sit:true}))
  +it('walk',800,daughter(6.8,6.5,{arm:true}),{from:[2.2,0],d:1000,snd:'steps'})
  +it('wipe',2350,line([[6.9,6.2,1.4],[7.4,5.2,2.3],[7.9,4.2,2.6]],'#d5652c',2,' class="dash" stroke-dasharray="1 8"'),{d:600})
  +it('summon',1800,at(8.1,3.7,2.7,phone),{by:'-88,66',snd:'pop'})
  +it('wipe',3500,`<path class="dash" d="M438,168C462,104 494,76 540,66" fill="none" stroke="#d5652c" stroke-width="2.2" stroke-dasharray="1 8" stroke-linecap="round"/>`,{d:900})
  +`<g transform="translate(434,176)">${passing('send',3500,report,{by:'108,-112',d:1700,snd:'send'})}</g>`}},

/* 2 three quotes: the buildings rise, their windows light, the prices land, she walks to the one chosen */
(st)=>{const spec=[[.75,6.55,2.4,2.9,'Hospital A','$6,200'],[3.8,3.8,2.4,2.35,'Hospital B','$5,600'],[6.85,.75,2.4,3.65,'Hospital C','$7,100']],when=[150,420,690];
 const one=([x,y,w,h,name,price],k)=>{const on=k===st.pick;
  return`<g class="it pick${on?' on':''}" data-h="${k}">${on?fx('fade',2300,poly([[x-.4,y-.4,.01],[x+w+.4,y-.4,.01],[x+w+.4,y+w+.4,.01],[x-.4,y+w+.4,.01]],'#d5652c1c',' stroke="#d5652c" stroke-width="2" stroke-dasharray="3 6" class="march"')):''}`
   +fx('rise',when[k],hospital(x,y,w,h,on,when[k]),{d:850,snd:'thud'})+fx('pop',1250+k*230,tag(x+w*.3,y+w*.3,h+.75,name,price,on),{attr:' data-tag',snd:'pop'})+`</g>`};
 const[px,py]=SPOTS[st.pick];
 return{label:`Three hospitals with their written quotes. Hospital ${'ABC'[st.pick]} is chosen`,ground:'land',body:
  it('wipe',0,line([[5,5,.01],[5,7.2,.01],[6.6,8.8,.01],[9.6,9.6,.01]],'#ffffff',15),{d:600})+it('pop',300,tree(.9,3.7,.8))+one(spec[2],2)+one(spec[1],1)+one(spec[0],0)
  +it('pop',850,tree(8.2,4.9,.75))+it('pop',980,tree(4.9,8.3,.75))+it('walk',1900,daughter(px,py),{from:[9.7-px,9.7-py],d:1100,cls:'girl',snd:'steps'})}},

/* 3 booking: each thing on the list flies in and is ticked, in the same order as the list beside it */
()=>{const paper=(x,y,w,d,col)=>shadow(x,y,w,d,.5)+block(x,y,0,w,d,.1,col,.18);
 let cal=shadow(.7,.8,4,3.3)+block(.7,.8,0,4,3.3,.34,K.white,.22)+onT(.7,.8,.35,rect(8,8,104,19,'#2f7355',6)+text(16,21,'Day 1 lands',10.5,'#fff',500)
  +Array.from({length:15},(_,i)=>i===8?fx('slam',1100,rect(10+(i%5)*20.5,35+Math.floor(i/5)*19.5,15,14,'#d5652c',4),{cls:'mid',snd:'pop'}):fx('light',260+i*45,rect(10+(i%5)*20.5,35+Math.floor(i/5)*19.5,15,14,'#e4efe9',4))).join(''));
 let pass=(x,y)=>shadow(x,y,1.55,2.1,.6)+block(x,y,0,1.55,2.1,.2,K.deep,.16)+onT(x,y,.21,`<circle cx="23" cy="26" r="9" fill="none" stroke="#f0c96a" stroke-width="2"/><path d="M14,26h18M23,17c-6,5-6,13 0,18c6-5 6-13 0-18" fill="none" stroke="#f0c96a" stroke-width="1.4"/><path d="M13,47h20" stroke="#f0c96a" stroke-width="2.6" stroke-linecap="round"/>`);
 let ticket=paper(8,2.4,1.55,3.3,K.white)+onT(8,2.4,.11,rect(6,8,34,9,'#d5652c',3)+`<path d="M8,30h30M8,40h22M8,50h30" stroke="#c5d3cc" stroke-width="3" stroke-linecap="round"/><path d="M6,68h34" stroke="#c5d3cc" stroke-dasharray="3 3"/>`+[8,11,15,17,22,25,29,31,36].map(u=>rect(u,75,u%3?2:1.2,16,'#26302b',0)).join(''));
 let bed=shadow(.8,5.3,3,2)+block(.8,5.3,0,.28,2,1.15,K.sand,.1)+block(1.08,5.35,0,2.7,1.9,.38,K.sand,.12)+block(1.12,5.4,.38,2.62,1.8,.24,K.white,.14)+block(1.2,5.55,.62,.7,1.5,.18,K.porc,.2)+block(2.3,5.38,.4,1.48,1.84,.26,K.sage,.14);
 let meal=shadow(4.5,4.9,2.2,2,.7)+block(4.5,4.9,0,2.2,2,.12,K.sand,.25)+block(4.75,5.3,.12,1.15,1.15,.36,K.white,.575)+[[5.1,5.75,'#3f8d6c',9],[5.5,5.65,'#8bc34a',7],[5.3,6.05,'#2f7355',7],[5.55,6,'#e9a13b',6]].map(([x,y,c,r])=>at(x,y,.55,`<circle r="${r}" fill="${c}"/>`)).join('')+block(6.05,5.15,.12,.48,.48,.62,['#e7f6f8','#cbe6ea','#aed3da'],.24);
 let bill=paper(4.1,8.15,2.2,1.6,K.white)+onT(4.1,8.15,.11,`<path d="M9,12h44M9,23h34M9,34h40" stroke="#c5d3cc" stroke-width="3" stroke-linecap="round"/>`)+fx('pop',3350,at(5.75,9.1,.45,`<circle r="12" fill="#2f7355" stroke="#fff" stroke-width="2.5"/><path pathLength="1" data-k="draw" data-t="3650" d="M-5.5,0l3.8,4.2l7.2-8.4" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`),{cls:'mid'});
 const steam=[0,1,2].map(i=>`<path class="steam" style="animation-delay:${i*.7}s" d="M${-8+i*8},0q-5,-7 0,-13t0,-13" fill="none" stroke="#9fbcb0" stroke-width="2.2" stroke-linecap="round"/>`).join('');
 return{label:'Everything booked before they fly: dates, visas, tickets, room, meals, pickup, interpreter and the bill check',ground:'land',body:
  it('drop',80,cal,{snd:'thud'})
  +it('move',500,pass(5.7,1)+pass(6.15,1.55),{from:[1,-2,3.4],d:750,snd:'swish'})+tick(1150,6.9,2.3,1.5)
  +it('move',820,ticket,{from:[2,-1,3],d:750,snd:'swish'})
  +it('move',1050,bed,{from:[-2,1,3.4],d:750,snd:'swish'})+tick(1700,2.2,6.2,2)
  +it('move',1600,meal+fx('fade',2400,at(5.35,5.85,1.1,steam)),{from:[0,0,4],d:750,snd:'swish'})+tick(2250,5.6,5.8,1.9)
  +it('move',2150,car(6.8,7.15),{from:[-3,0],d:950,snd:'toot'})+tick(2950,8,7.75,2.3)
  +it('pop',2650,bubble(1.1,6.2,2.2,'Bonjour',84,true),{snd:'bubble'})+it('pop',2900,bubble(7.3,1.9,1.5,'Hello',66,false),{snd:'bubble'})
  +it('move',3000,bill,{from:[1,1,3],d:650,snd:'swish'})}},

/* 4 arrival: the plane comes down, they roll out, the name goes up, the car pulls in */
()=>{let term=shadow(.5,.6,5.6,2.3)+block(.5,.6,0,5.6,2.3,1.7,K.white,.2)
   +onL(.8,2.9,1.45,rect(0,0,150,37,'#a9d2da',4)+Array.from({length:9},(_,i)=>`<path d="M${15+i*15},0V37" stroke="#fff" stroke-width="2"/>`).join(''))
   +onR(6.1,2.6,1.4,rect(0,0,60,14,'#8bc0cc',3))+block(.3,.4,1.7,6,2.7,.2,K.jade,.24);
 const board=block(1.7,2.5,1.9,3.3,.16,.68,K.deep,.05)+onL(1.7,2.66,2.58,text(49.5,15,'ARRIVALS',13,'#fff',500,'middle'));
 let tower=shadow(7.5,.1,.9,.9)+block(7.7,.3,0,.5,.5,3,K.white,.25)+block(7.4,0,3,1.1,1.1,.6,['#cfe6da','#9ccbd5','#7fb4c0'],.55)+block(7.3,-.1,3.6,1.3,1.3,.14,K.jade,.65)+at(7.95,.55,3.9,'<circle class="beacon" r="3.6" fill="#f59a6c"/>');
 const body=(x1,x2,y,z,wd,col)=>line([[x1,y,z],[x2,y,z]],col,wd);
 let plane=shadow(6.4,2.1,3.4,1.2,.9)+poly([[7.9,2.7,.95],[7.2,0.75,.95],[7.75,0.75,.95],[8.9,2.7,.95]],'#cddbd4')+body(6.6,9.5,2.7,.95,25,'#e3ece7')+body(6.6,9.5,2.7,1.05,19,'#fff')
  +poly([[6.55,2.7,1.15],[6.35,2.7,2.45],[6.95,2.7,2.45],[7.55,2.7,1.15]],'#2f7355')+poly([[7.9,2.7,.9],[7.3,4.7,.9],[7.85,4.7,.9],[8.9,2.7,.9]],'#eef3f0')
  +[0,1,2,3,4].map(i=>at(7.55+i*.34,2.7,1.14,`<circle r="2.3" fill="#8bc0cc"/>`)).join('')+[[7.3,2.7],[8.9,2.7]].map(([x,y])=>at(x,y,.22,`<path d="M0,-12V0" stroke="#9aa8a1" stroke-width="2.5"/><circle r="4.5" fill="#222b27"/>`)).join('');
 let chair=father(3.7,5.3,{sit:true,z:.12})+at(3.7,5.3,.12,`<path d="M-9,-30 L-9,-8 L10,-8" stroke="#222b27" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="-4" cy="0" r="10.5" fill="none" stroke="#222b27" stroke-width="3"/><circle cx="-4" cy="0" r="2.5" fill="#222b27"/><circle cx="13" cy="6" r="4" fill="#222b27"/>`);
 let bag=(x,y,col)=>shadow(x,y,.5,.4,.7)+block(x,y,.1,.55,.38,.68,col,.14)+line([[x+.15,y+.19,.78],[x+.15,y+.19,1.05],[x+.4,y+.19,1.05],[x+.4,y+.19,.78]],'#66756d',2);
 const sign=at(7.2,5.5,0,`<g class="bob"><rect x="-41" y="-106" width="82" height="28" rx="7" fill="#d5652c" filter="url(#jdrop)"/>${text(0,-87,'Jean-Marc',13,'#fff',500,'middle')}<path d="M-14,-78L-7,-36M14,-78L7,-36" stroke="#b9521f" stroke-width="3" stroke-linecap="round"/></g>`);
 return{label:'Arriving in India: father in a wheelchair, daughter with bags, and a coordinator holding his name',ground:'road',body:
  it('rise',0,term,{d:800,snd:'rise'})+it('drop',650,board)+it('rise',250,tower,{d:900})+it('land',500,plane,{by:'215,-175',d:2100,snd:'plane'})
  +it('move',1900,chair,{from:[0,-2],d:1100,snd:'steps'})+it('move',2050,bag(5.1,4.7,K.coral),{from:[0,-2],d:1100})+it('walk',2100,daughter(4.9,5.6),{from:[0,-2],d:1100})+it('move',2200,bag(5.6,5.2,K.deep),{from:[0,-2],d:1100})
  +it('walk',1700,daughter(7.2,5.5,{s:1.02,shirt:'#0f4d42',hair:'#17110d'}),{from:[2.2,.6],d:1200})+it('raise',2950,sign,{d:600,snd:'pop'})
  +it('move',2500,car(2.1,6.75),{from:[-3.6,0],d:1500,snd:'toot'})+palm(.9,4.4,2.4,300)}},

/* 5 the operation: the walls go up, the bed is wheeled in, the monitor finds his heartbeat */
(st)=>{const wall=['#f4f9f6','#e6f0ea','#d3e3da'];
 let room=block(-.34,-.34,0,.34,9.2,4.3,wall,.06)+block(0,-.34,0,9.2,.34,4.3,wall,.06)
  +poly([[0,0,.01],[9.2,0,.01],[9.2,9.2,.01],[0,9.2,.01]],'#ffffff59')+[2.3,4.6,6.9].map(v=>line([[v,0,.02],[v,9.2,.02]],'#2f735514',1)+line([[0,v,.02],[9.2,v,.02]],'#2f735514',1)).join('');
 const city=(sky,sun,town,cy)=>rect(0,0,104,70,'#fff',8)+rect(5,5,94,60,sky,5)+`<circle cx="76" cy="${cy}" r="9" fill="${sun}"/><path d="M5,65V48h12v-10h10v17h11V32h12v23h10V44h13v11h12V40h10v25Z" fill="${town}" opacity=".75"/><path d="M52,5v60" stroke="#fff" stroke-width="3"/>`;
 let win=onL(4.6,0,3.55,city('url(#jsky)','#fce7ab','#7fb4a6',22)+(st.slow?fx('fade',0,city('url(#jdusk)','#f59a6c','#3f6d63',40),{d:900,attr:' data-again'}):''));
 let cal=onR(0,7.9,3.35,rect(0,0,52,56,'#fff',7)+rect(0,0,52,15,st.slow?'#d5652c':'#2f7355',7)+text(26,11,'Day',9,'#fff',500,'middle')+fx('flip',900,text(26,44,st.slow?'4+2':'4',st.slow?21:28,'#141a17',300,'middle'),{cls:'mid',attr:' data-again',d:600}));
 let mon=block(.95,1.05,0,.16,.16,1.9,K.white,.08)+block(.5,.85,1.75,1.85,.3,1.25,K.ink,.12)
  +fx('light',2100,onL(.62,1.16,2.88,rect(0,0,48,29,'#0e1512',3)+`<path class="pulse-line" pathLength="1" d="M3,17H12L16,17L19,8L23,23L26,14L29,17H45" fill="none" stroke="#f59a6c" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><circle class="beat" cx="42" cy="7" r="2.6" fill="#6fd0a2"/>`),{snd:'beeps'});
 const rings=[0,1].map(i=>`<ellipse class="ripple" style="animation-delay:${i*1.1}s" rx="20" ry="12" fill="none" stroke="#f59a6c" stroke-width="1.6"/>`).join('');
 let iv=line([[3.1,1.1,0],[3.1,1.1,3]],'#aebdb6',2.5)+at(3.1,1.1,3,`<rect x="-8" y="-2" width="16" height="24" rx="6" fill="#dff1f3" stroke="#8bc0cc"/><path d="M0,22C0,44 10,48 20,62" fill="none" stroke="#8bc0cc" stroke-width="1.4"/><circle class="drip" cy="12" r="2.4" fill="#5fa8ba"/>`);
 let bed=shadow(1,2.4,5.6,2.9)+block(.75,2.35,0,.3,2.9,1.75,K.sand,.12)+block(1.05,2.45,.3,4.9,2.7,.42,K.sand,.14)+[[1.2,2.6],[1.2,4.75],[5.6,2.6],[5.6,4.75]].map(([x,y])=>block(x,y,0,.18,.18,.3,K.ink,.08)).join('')
  +block(1.1,2.5,.72,4.8,2.6,.34,K.white,.22)+block(1.25,2.95,1.06,1.15,1.7,.26,K.porc,.36)+at(1.95,3.8,1.6,`<circle r="12" fill="#b97e5c"/><path d="M-12,-1C-14,-17 14,-17 12,-1C7,-9-4,-10-12,-1Z" fill="#c9cdca"/><path d="M-4,2q2,2 4,0M5,2q2,2 4,0" stroke="#5f3f2e" stroke-width="1.4" fill="none" stroke-linecap="round"/>`)
  +`<g class="breathe">${block(2.7,2.52,.8,3.22,2.58,.55,K.sage,.34)+block(2.7,2.52,1.35,.6,2.58,.07,K.white,.1)}</g>`;
 let chairD=block(4.6,6.15,0,.95,.85,.55,K.jade,.14)+block(4.6,6.85,.55,.95,.2,.85,K.jade,.09)+daughter(5.05,6.55,{sit:true,z:.5});
 let table=shadow(.6,6.2,1,1,.7)+block(.6,6.2,0,1,1,.9,K.white,.16)+block(.95,6.55,.9,.3,.3,.45,K.porc,.15)+fx('pop',1700,at(1.1,6.7,1.75,`<circle cx="-5" cy="0" r="6" fill="#f59a6c"/><circle cx="5" cy="-4" r="6" fill="#fce7ab"/><circle cx="3" cy="6" r="5" fill="#f59a6c"/>`));
 const more=st.slow?it('slam',350,at(3.6,3.8,3.35,`<g class="bob"><rect x="-44" y="-22" width="88" height="34" rx="17" fill="#d5652c" filter="url(#jdrop)"/>${text(0,0,'+2 days',14,'#fff',600,'middle')}</g>`),{cls:'mid',attr:' data-again',snd:'flag',buzz:'alert'}):'';
 return{label:st.slow?'Recovering in intensive care, two days longer than planned, with his daughter beside him':'Recovering in intensive care, with his daughter beside him',ground:'land',body:
  it('rise',0,room,{d:800,snd:'rise'})+it('pop',700,win)+it('drop',820,cal)+it('move',850,bed,{from:[3.4,0],d:1300,snd:'swish'})+it('drop',550,mon)+it('drop',700,iv)+it('drop',1400,table)
  +it('drop',1900,chairD)+passing('ping',2500,at(1.4,1,2.4,rings),{d:2400})+more}},

/* 6 the bill: it prints, each line is checked, the extras are flagged, then the coins go down */
(st,x)=>{const rows=[['Surgery and theatre',x.parts[0]],['Ward and ICU',x.parts[1]],['Tests and medicines',x.parts[2]],...x.extras];
 const W=192,H=52+rows.length*26+40,top=H/30+.4,y=3.35,money=v=>'$'+v.toLocaleString('en-US'),line0=1150,gap=300,end=line0+rows.length*gap;
 let base=shadow(1.1,y-.5,6.8,1.2)+block(.8,y-.35,0,7,.8,.34,K.sand,.2);
 let inner=fx('fade',900,text(14,27,x.name,16,'#141a17',600)+text(W-14,27,'the bill',12,'#636b66',400,'end')+`<path d="M14,37H${W-14}" stroke="#dfe8e3"/>`);
 rows.forEach(([name,v],i)=>{const extra=i>2,v0=59+i*26,t=line0+i*gap;
  let row=(extra?fx('sweep',t,rect(8,v0-17,W-16,24,'#fbe3d6',7,' class="glow"')):'')
   +text(15,v0,name,11.5,extra?'#a8432a':'#3d4641',extra?600:400)+text(W-(extra?15:28),v0,money(v),12.5,extra?'#a8432a':'#141a17',500,'end');
  if(!extra)row+=`<path pathLength="1" data-k="draw" data-t="${t+220}" data-d="320" d="M${W-22},${v0-5}l3,3.5l6-7" stroke="#2f7355" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  inner+=fx('li',t,row,{snd:extra?'flag':'row'})});
 const tv=52+rows.length*26+18;
 inner+=fx('say',end+100,`<path d="M14,${tv-23}H${W-14}" stroke="#141a17" stroke-width="1.4"/>`+text(15,tv,'Billed',14,'#141a17',600)+text(W-15,tv,money(x.bill),21,'#141a17',600,'end'));
 const sheet=block(1.05,y,.34,W/30,.16,top-.34,K.white,.04)+onL(1.05,y+.17,top,inner);
 const over=x.extras.reduce((a,e)=>a+e[1],0),[nx,ny]=P(1.05+W/30,y+.17,top-(x.extras.length?59+3*26-6:50)/30);
 const word=over?`+${money(over)}`:'matches',wide=over?92:96;
 const note=`<g transform="translate(${f(nx+10)},${f(ny)})">${fx('slam',end+600,`<g class="bob"><path d="M0,0L12,-8V8Z" fill="${over?'#d5652c':'#2f7355'}"/><rect x="11" y="-18" width="${wide}" height="36" rx="18" fill="${over?'#d5652c':'#2f7355'}" filter="url(#jdrop)"/>${text(11+wide/2,6,word,17,'#fff',600,'middle')}</g>`,{cls:'mid',snd:'thud',buzz:over?'alert':''})}</g>`;
 const coins=(cx,cy,k,t)=>fx('fade',t,shadow(cx-.4,cy-.4,.9,.9,.7))+Array.from({length:k},(_,i)=>fx('drop',t+i*120,block(cx-.42,cy-.42,i*.17,.84,.84,.14,K.gold,.42),{d:460,snd:'coin'})).join('')+fx('pop',t+k*120+160,onT(cx,cy,k*.17,`<text x="0" y="4.5" text-anchor="middle" font-size="13" font-weight="600" fill="#a87b23">$</text>`));
 return{label:over?`The hospital bill checked line by line, ${money(over)} of it left out of the quote`:'The hospital bill checked line by line, matching the quote',ground:'land',body:
  it('rise',100,hospital(7.5,.5,1.8,1.7,false,100),{d:800})+it('pop',350,tree(.8,1,.8))+it('drop',150,base)+it('print',420,sheet,{cls:'receipt',d:900,snd:'print'})
  +`<g class="it">${coins(7.9,5.4,6,end+500)}</g><g class="it">${coins(8.8,6.4,3,end+800)}</g><g class="it">${coins(7.7,7,2,end+1050)}</g>`
  +it('walk',500,daughter(3.4,7.5,{arm:true}),{from:[0,2.2],d:1100})+it('walk',350,father(2,7.4),{from:[0,2.2],d:1200})+it('fade',end+600,note)}},

/* 7 home: the sun comes up and he walks to his own door */
(st)=>{const clinic=shadow(7.4,2.6,2,1.8)+block(7.4,2.6,0,2,1.8,1.3,K.white,.14)+block(7.3,2.5,1.3,2.2,2,.18,K.jade,.18)+onL(7.65,4.4,.95,rect(0,0,17,29,'#2f4a40',2)+rect(24,3,22,15,'#a9d2da',2))+onT(8.4,3.5,1.49,rect(-3,-10,6,20,'#fff',1)+rect(-10,-3,20,6,'#fff',1));
 const records=daughter(5.9,6.7,{arm:true})+at(5.9,6.7,0,`<g class="gait"><g transform="translate(12,-48)"><rect width="20" height="25" rx="3" fill="#d5652c" filter="url(#jdrop)"/><path d="M5,7h10M5,12h10M5,17h6" stroke="#fff" stroke-width="2" stroke-linecap="round"/></g></g>`);
 const bag=shadow(8,6.4,.6,.4,.7)+block(8,6.4,.08,.62,.4,.72,K.coral,.14)+line([[8.17,6.6,.8],[8.17,6.6,1.08],[8.45,6.6,1.08],[8.45,6.6,.8]],'#66756d',2);
 const heart='M0,10C-18,-2-14,-18-5,-14Q-1,-12 0,-8Q1,-12 5,-14C14,-18 18,-2 0,10Z';
 const little=[[-34,-62,0,.55],[8,-78,260,.45],[40,-54,520,.6]].map(([dx,dy,t,sc])=>passing('float',3000+t,`<path transform="scale(${sc})" d="${heart}" fill="#d5652c"/>`,{by:`${dx},${dy}`,d:1900})).join('');
 return{label:'Home in Port Louis: father on his feet, daughter holding his records',ground:'island',body:
  it('move',0,`<circle cx="190" cy="84" r="46" fill="url(#jsun)"/><circle class="halo-pulse" cx="190" cy="84" r="30" fill="url(#jsun)"/>`,{by:'0,120',d:2200})+islandHome(120)+palm(1.3,5.6,3.1,550)+it('rise',700,clinic,{d:700})
  +it('walk',1100,father(4.9,6.8,{s:1.08}),{from:[3.4,.5],d:1900,snd:'steps'})+it('walk',1250,records,{from:[3.4,.5],d:1900})+it('move',1400,bag,{from:[3,.3],d:1800})+it('pop',900,tree(9,5.6,.8))
  +it('move',300,`<g class="drift"><path d="M352,96C404,58 452,40 500,44" fill="none" stroke="#2f7355" stroke-width="1.8" stroke-dasharray="1 8" stroke-linecap="round"/><g transform="translate(506,44) rotate(8)"><path d="M16,0L-6,-3L-15,-14L-20,-14L-15,-3L-24,-2L-29,-8L-33,-8L-30,0L-33,8L-29,8L-24,2L-15,3L-20,14L-15,14L-6,3Z" fill="#2f7355"/></g></g>`,{by:'-170,72',d:2600})
  +`<g transform="translate(${P(5,7.4,3.5).map(f)})">${little}</g>`+it('slam',3000,at(5,7.4,3.5,`<g class="beat-slow"><path d="${heart}" fill="#d5652c"/></g>`),{cls:'mid',snd:'chime',buzz:'heart'})}}];

/* shared paint, defined once */
const base=`<radialGradient id="jsh"><stop offset="0" stop-color="#173428" stop-opacity=".2"/><stop offset=".65" stop-color="#173428" stop-opacity=".08"/><stop offset="1" stop-color="#173428" stop-opacity="0"/></radialGradient>
<radialGradient id="jhalo"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<radialGradient id="jleaf" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#8cc7a7"/><stop offset="1" stop-color="#2f7355"/></radialGradient>
<radialGradient id="jsun"><stop offset="0" stop-color="#ffd59a"/><stop offset=".6" stop-color="#ffd9a8" stop-opacity=".55"/><stop offset="1" stop-color="#ffe4c2" stop-opacity="0"/></radialGradient>
<linearGradient id="jdusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fb4d6"/><stop offset="1" stop-color="#f8d2ae"/></linearGradient>
<linearGradient id="jsea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe6e2"/><stop offset="1" stop-color="#86c8cc"/></linearGradient>
<linearGradient id="jsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfeaf1"/><stop offset="1" stop-color="#f6f2e2"/></linearGradient>
<filter id="jdrop" x="-40%" y="-40%" width="180%" height="200%"><feDropShadow dx="0" dy="7" stdDeviation="7" flood-color="#173428" flood-opacity=".22"/></filter>
<clipPath id="jtop"><path d="TOP"/></clipPath>`;
/* the top face of the plinth, so sea and road stop at its rounded edge */
const topPath=()=>{const r=1,o=[];[[r,r,180],[10-r,r,270],[10-r,10-r,0],[r,10-r,90]].forEach(([cx,cy,a0])=>{for(let i=0;i<=8;i++){const a=(a0+90*i/8)*Math.PI/180;o.push(S(cx+r*Math.cos(a),cy+r*Math.sin(a),0))}});return'M'+o.join('L')+'Z'};

function draw(i,state,sum){
 defs='';made={};
 const s=SCENE[i](state,sum),g=ground(s.ground);
 return`<svg class="art-svg" viewBox="8 14 544 518" role="${i===1?'group':'img'}" aria-label="${s.label}"><defs>${base.replace('TOP',topPath())}${defs}</defs><g class="plinth">${g}</g>${s.body}</svg>`}
return{draw,spot:k=>P(...SPOTS[k])}})();
