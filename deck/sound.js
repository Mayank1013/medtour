/* music and effects, all made in the browser: nothing to download or license. Silent until someone asks for it. */
const Sound=(()=>{
/* rig: everything that needs an audio context, so it can also be rendered offline and measured */
function rig(ctx){
 const LEVEL=2.3;
 const out=ctx.createDynamicsCompressor();out.threshold.value=-14;out.ratio.value=4;out.connect(ctx.destination);
 const master=ctx.createGain();master.gain.value=LEVEL;master.connect(out);
 const len=Math.floor(ctx.sampleRate*2.2),ir=ctx.createBuffer(2,len,ctx.sampleRate);
 for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3.4)}
 const room=ctx.createConvolver(),wet=ctx.createGain();room.buffer=ir;wet.gain.value=.3;room.connect(wet);wet.connect(master);
 const bus=(level,send)=>{const g=ctx.createGain(),s=ctx.createGain();g.gain.value=level;s.gain.value=send;g.connect(master);g.connect(s);s.connect(room);return g};
 const music=bus(1.3,.8),fx=bus(1,.25);
 const hiss=ctx.createBuffer(1,ctx.sampleRate*3,ctx.sampleRate);{const d=hiss.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}

 function tone(f,t,{a=.008,d=.3,g=.1,type='sine',to,into=fx,cut}={}){
  const o=ctx.createOscillator(),v=ctx.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+a+d);
  v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(g,t+a);v.gain.exponentialRampToValueAtTime(.0001,t+a+d);
  let tail=o;if(cut){const l=ctx.createBiquadFilter();l.type='lowpass';l.frequency.value=cut;o.connect(l);tail=l}
  tail.connect(v);v.connect(into);o.start(t);o.stop(t+a+d+.05)}
 function air(t,{from=600,to=2000,d=.3,g=.08,a,q=1.2,type='bandpass'}={}){
  const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),v=ctx.createGain();s.buffer=hiss;f.type=type;f.Q.value=q;
  f.frequency.setValueAtTime(from,t);f.frequency.exponentialRampToValueAtTime(to,t+d);
  v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(g,t+(a??d*.35));v.gain.exponentialRampToValueAtTime(.0001,t+d);
  s.connect(f);f.connect(v);v.connect(fx);s.start(t,Math.random());s.stop(t+d+.05)}

 /* a slow, warm loop: four chords, a soft pulse and a marimba-like line over the top */
 const hz=n=>440*Math.pow(2,(n-69)/12),BEAT=.8,BAR=BEAT*8;
 const CHORDS=[[50,57,66,73,76],[47,54,57,62,64],[43,50,59,66,69],[45,52,59,62,66]];
 const LINES=[[[0,78],[1.5,81],[3,85],[5,83],[6,81]],[[.5,74],[2,78],[4,76],[5.5,74]],[[0,83],[1.5,81],[3,78],[4.5,74],[6,76]],[[1,76],[2.5,78],[4,81],[6.5,78]]];
 function bar(n,t){
  const c=CHORDS[n%4];
  c.forEach((note,i)=>[-4,4].forEach(cents=>tone(hz(note)*Math.pow(2,cents/1200),t,{a:1.9,d:BAR-.4,g:i?.011:.02,type:'triangle',cut:1500,into:music})));
  for(let b=0;b<8;b+=2)tone(hz(c[0]-12),t+b*BEAT,{a:.02,d:.7,g:.055,into:music});
  if(n%8<6)LINES[n%4].forEach(([b,note])=>{tone(hz(note),t+b*BEAT,{d:.9,g:.03,into:music});tone(hz(note)*4,t+b*BEAT,{d:.09,g:.006,into:music})})}

 const chime=(t,notes,g=.07,gap=.11)=>notes.forEach((n,i)=>tone(hz(n),t+i*gap,{d:.9,g}));
 const FX={
  tap:t=>tone(520,t,{to:760,d:.06,g:.06}),
  turn:t=>air(t,{from:500,to:2600,d:.34,g:.13}),
  page:t=>{air(t,{from:260,to:1500,d:.5,g:.07});tone(hz(62),t+.05,{d:.35,g:.035})},
  pop:t=>tone(430,t,{to:980,d:.09,g:.13}),
  bubble:t=>{tone(660,t,{d:.09,g:.1});tone(990,t+.07,{d:.14,g:.08})},
  send:t=>{air(t,{from:700,to:4200,d:.7,g:.07});tone(620,t,{to:1500,d:.4,g:.035})},
  thud:t=>{tone(190,t,{to:62,d:.2,g:.22});tone(340,t,{to:170,d:.08,g:.07});air(t,{from:900,to:200,d:.09,g:.05,a:.004,type:'lowpass'})},
  rise:t=>tone(196,t,{to:392,a:.12,d:.45,g:.06,type:'triangle',cut:1200}),
  swish:t=>air(t,{from:900,to:2200,d:.28,g:.1}),
  tick:t=>{tone(hz(84),t,{d:.12,g:.08});tone(hz(91),t+.07,{d:.22,g:.06})},
  steps:t=>{for(let i=0;i<4;i++)air(t+i*.25,{from:i%2?520:430,to:180,d:.07,g:.2,a:.004,type:'lowpass'})},
  plane:t=>{air(t,{from:2200,to:240,d:2.1,g:.11,a:.9,q:.7,type:'lowpass'});tone(132,t+.2,{to:82,a:.7,d:1.1,g:.03,type:'sawtooth',cut:420})},
  toot:t=>[0,.16].forEach(o=>tone(hz(70),t+o,{d:.1,g:.045,type:'triangle'})),
  beeps:t=>[0,.9,1.8].forEach(o=>tone(988,t+o,{d:.11,g:.055})),
  print:t=>{for(let i=0;i<13;i++)air(t+i*.065,{from:3200,to:2600,d:.035,g:.05,a:.003})},
  row:t=>tone(hz(81),t,{d:.07,g:.06,type:'triangle'}),
  flag:t=>{tone(hz(63),t,{d:.24,g:.13,type:'triangle'});tone(hz(58),t+.14,{d:.34,g:.11,type:'triangle'})},
  coin:t=>{tone(hz(95),t,{d:.2,g:.045});tone(hz(100),t+.035,{d:.3,g:.035})},
  chime:t=>chime(t,[74,78,81,86])};
 return{ctx,master,bar,FX,BAR,LEVEL}}

let kit=null,on=false,loop=0,at=0,n=0,cues=[],last={};
const AC=window.AudioContext||window.webkitAudioContext;
const fill=()=>{while(at<kit.ctx.currentTime+1){at=Math.max(at,kit.ctx.currentTime+.05);kit.bar(n++,at);at+=kit.BAR}};
function fade(to,secs){const g=kit.master.gain,t=kit.ctx.currentTime;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(to*kit.LEVEL,t+secs)}
/* browsers only allow sound after a tap or a key, so this is always called from one */
function wake(){
 if(!on||document.hidden)return;
 if(!kit){kit=rig(new AC());kit.master.gain.value=0;at=kit.ctx.currentTime+.1;fade(1,1.2)}
 kit.ctx.resume?.();clearInterval(loop);loop=setInterval(fill,250);fill()}
function set(v){
 on=!!v&&!!AC;try{localStorage.setItem('medtour-sound',on?'on':'off')}catch(e){}
 if(on){wake();if(kit)fade(1,.6);play('chime')}
 else if(kit){hush();clearInterval(loop);fade(0,.25);setTimeout(()=>{if(!on)kit.ctx.suspend?.()},320)}
 return on}
function play(name){
 if(!on||!kit||document.hidden)return;const t=kit.ctx.currentTime;
 if(t-(last[name]??-1)<.045)return;last[name]=t;kit.FX[name]?.(t+.01)}
/* effects that belong to a moment in a scene wait for it, and are dropped if the scene changes first */
const cue=(name,ms)=>{if(on)cues.push(setTimeout(()=>play(name),ms))};
function hush(){cues.forEach(clearTimeout);cues=[]}
function init(button,onStart){
 if(!AC){button.hidden=true;return}
 const paint=()=>{button.setAttribute('aria-pressed',on);const l=on?'Turn sound off':'Turn music and sound on';button.setAttribute('aria-label',l);button.title=l};
 let saved=null;try{saved=localStorage.getItem('medtour-sound')}catch(e){}
 on=saved==='on';paint();if(saved===null)button.classList.add('invite');
 button.addEventListener('click',()=>{button.classList.remove('invite');
  /* chosen on an earlier visit and not started yet: this tap starts it rather than switching it off */
  if(on&&!kit){wake();play('chime')}else set(!on);paint();if(on)onStart?.()});
 const first=e=>{if(!button.contains(e.target))wake()};
 addEventListener('pointerdown',first,true);addEventListener('keydown',first,true);
 document.addEventListener('visibilitychange',()=>{if(!kit)return;if(document.hidden){hush();clearInterval(loop);kit.ctx.suspend?.()}else wake()})}
/* a light touch on phones, separate from the sound switch; browsers without vibration just ignore it */
const PULSE={tap:12,alert:[20,70,20],heart:[25,110,45]},coarse=matchMedia('(pointer: coarse)');
function buzz(name){if(!coarse.matches||document.hidden||navigator.userActivation?.hasBeenActive===false)return;try{navigator.vibrate?.(PULSE[name])}catch(e){}}
const feel=(name,ms)=>cues.push(setTimeout(()=>buzz(name),ms));
return{init,play,cue,hush,buzz,feel,rig,get on(){return on},get state(){return kit?.ctx.state||'idle'}}})();
