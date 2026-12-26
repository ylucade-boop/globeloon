// The celebration for each answer tier: a colour wash, a title and particles, bigger as answers get rarer.
{
const cv=document.createElement('canvas');cv.id='fx';const wash=document.createElement('div');wash.id='wash';const rays=document.createElement('div');rays.id='rays';const bang=document.createElement('div');bang.id='bang';
for(const e of [wash,rays,cv,bang])e.setAttribute('aria-hidden','true');
document.querySelector('#scene').after(wash,rays);document.querySelector('#balloon').after(cv,bang);
const c=cv.getContext('2d'),R=(a,b)=>a+Math.random()*(b-a),TAU=Math.PI*2,pick=a=>a[Math.random()*a.length|0];
let ps=[],raf=0,last=0,W=0,H=0,timers=[];
const size=()=>{const d=Math.min(2,window.devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;c.setTransform(d,0,0,d,0,0)};
const poly=p=>{c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill()};
/* each shape is drawn around 0,0 at size s */
const D={
 photo(p,s){c.fillStyle='#fff';c.fillRect(-s,-s*1.15,s*2,s*2.4);c.fillStyle=p.col;c.fillRect(-s*.82,-s*.97,s*1.64,s*1.5);c.fillStyle='#fff3c4';c.beginPath();c.arc(s*.38,-s*.5,s*.22,0,TAU);c.fill();c.fillStyle='rgba(18,35,63,.75)';poly([[-s*.82,s*.53],[-s*.25,-s*.35],[s*.15,s*.2],[s*.4,-s*.05],[s*.82,s*.53]])},
 foot(p,s){c.fillStyle=p.col;c.beginPath();c.ellipse(0,-s*.35,s*.42,s*.62,0,0,TAU);c.fill();c.beginPath();c.ellipse(0,s*.62,s*.32,s*.36,0,0,TAU);c.fill()},
 leaf(p,s){c.fillStyle=p.col;c.beginPath();c.moveTo(0,-s);c.quadraticCurveTo(s*.9,-s*.1,0,s);c.quadraticCurveTo(-s*.9,-s*.1,0,-s);c.fill();c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=1.2;c.beginPath();c.moveTo(0,-s*.8);c.lineTo(0,s*1.2);c.stroke()},
 gem(p,s){c.fillStyle=p.col;poly([[-s,-s*.3],[-s*.55,-s*.8],[s*.55,-s*.8],[s,-s*.3],[0,s]]);c.fillStyle='rgba(255,255,255,.55)';poly([[-s*.55,-s*.8],[s*.1,-s*.8],[-s*.35,-s*.3],[-s,-s*.3]]);c.fillStyle='rgba(60,20,0,.22)';poly([[s*.35,-s*.3],[s,-s*.3],[0,s]])},
 spark(p,s){c.fillStyle=p.col;poly([[0,-s],[s*.2,-s*.2],[s,0],[s*.2,s*.2],[0,s],[-s*.2,s*.2],[-s,0],[-s*.2,-s*.2]])},
 dot(p,s){c.fillStyle=p.col;c.beginPath();c.arc(0,0,s,0,TAU);c.fill()},
 strip(p,s){c.fillStyle=p.col;c.scale(1,Math.cos(p.age*9+p.x));c.fillRect(-s*.5,-s,s,s*2)},
 ring(p,s){const r=s*(1-(1-p.age/p.life)**3);c.strokeStyle=p.col;c.lineWidth=p.lw*(1-p.age/p.life)+.5;c.beginPath();c.arc(0,0,r,0,TAU);c.stroke()},
 warp(p,s){const v=Math.hypot(p.vx,p.vy)||1,l=s*(.4+p.age*3);c.strokeStyle=p.col;c.lineWidth=p.lw;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(-p.vx/v*l,-p.vy/v*l);c.stroke()},
 /* a compass rose that draws itself */
 rose(p,s){const k=Math.min(1,p.age/.9),e=1-(1-k)**3;c.strokeStyle=p.col;c.lineWidth=2.5;for(const q of [1,.86]){c.beginPath();c.arc(0,0,s*q,-1.57,-1.57+TAU*e);c.stroke()}
  c.lineWidth=1.5;for(let i=0;i<72*e;i++){const a=i/72*TAU;c.beginPath();c.moveTo(Math.cos(a)*s*.86,Math.sin(a)*s*.86);c.lineTo(Math.cos(a)*s*(i%6?.91:.98),Math.sin(a)*s*(i%6?.91:.98));c.stroke()}
  for(let i=0;i<8;i++){c.save();c.rotate(i*TAU/8);const l=s*(i%2?.76:.84)*e,w=s*.08,q=s*.6*e;c.fillStyle='#ffe58a';poly([[0,-l],[w,-q],[0,-q*.93]]);c.fillStyle='#ff8a3c';poly([[0,-l],[-w,-q],[0,-q*.93]]);c.restore()}}
};
function step(t){
  const dt=Math.min(.04,(t-last)/1000||.016);last=t;c.clearRect(0,0,W,H);
  ps=ps.filter(p=>p.age<p.life);
  for(const p of ps){
    p.age+=dt;if(p.age<0)continue;
    p.vy+=(p.g||0)*dt;if(p.drag){const k=Math.exp(-p.drag*dt);p.vx*=k;p.vy*=k}
    p.x+=p.vx*dt+(p.sway?Math.sin(p.age*4+p.ph)*p.sway*dt:0);p.y+=p.vy*dt;p.r+=(p.vr||0)*dt;
    const left=p.life-p.age;c.save();c.globalAlpha=Math.max(0,Math.min(1,p.age/(p.in||.08),left/(p.out||.5)))*(p.a||1);c.translate(p.x,p.y);c.rotate(p.r);D[p.k](p,p.s);c.restore();
  }
  if(ps.length)raf=requestAnimationFrame(step);else{raf=0;c.clearRect(0,0,W,H)}
}
const add=(k,o)=>ps.push({k,x:0,y:0,vx:0,vy:0,r:0,age:0,life:2,s:8,ph:Math.random()*6,col:'#fff',lw:2,...o});
const burst=(n,x,y,v,f)=>{for(let i=0;i<n;i++){const a=Math.random()*TAU,u=v*Math.sqrt(R(.08,1));add(...f(i,{x,y,vx:Math.cos(a)*u,vy:Math.sin(a)*u}))}};
const later=(ms,f)=>timers.push(setTimeout(f,ms));
const NEON=['#ff4d8d','#ffd23f','#3df5d0','#7aa8ff','#ff8a3c','#ffffff'];
const firework=(x,y)=>{const col=pick(NEON);add('ring',{x,y,s:R(50,95),life:.8,lw:5,col});burst(38,x,y,R(210,330),(i,o)=>[i%4?'dot':'spark',{...o,s:i%4?R(1.8,3.4):R(6,10),col:i%3?col:'#fff',g:170,drag:1.7,life:R(1,1.8),out:.7}])};
const SHOW={
 /* Tourist trap: camera flashes and holiday snaps */
 1(x,y){for(let i=0;i<7;i++)add('photo',{x:x+R(-W*.42,W*.42),y:y+R(-60,110),vx:R(-20,20),vy:R(20,60),g:60,s:R(17,25),r:R(-.5,.5),vr:R(-.6,.6),col:pick(['#5cc3e8','#ff9f6b','#8fcf6d','#9fb0c4']),age:-i*.09,life:1.7})},
 /* Well trodden: footprints march across the sky */
 2(x,y){const n=16;for(let i=0;i<n;i++){const k=i/(n-1);add('foot',{x:W*(-.02+1.04*k),y:y+H*.13-Math.sin(k*3.1)*H*.17+(i%2?15:-15),r:1.57-Math.cos(k*3.1)*.5,s:15,col:i%2?'#fff':'#bfe0ff',age:-i*.075,life:1.5,out:.6})}burst(26,x,y,260,(i,o)=>['dot',{...o,s:R(2,5),col:pick(['#fff','#7cc0ff']),drag:2,life:R(.7,1.2)}])},
 /* Scenic route: a spiral of leaves and petals */
 3(x,y){add('ring',{x,y,s:210,life:1,lw:12,col:'#a6f5d6'});for(let i=0;i<64;i++){const a=i*.42,u=130+i*4.6;add('leaf',{x:x+Math.cos(a)*22,y:y+Math.sin(a)*22,vx:Math.cos(a)*u,vy:Math.sin(a)*u-50,g:75,drag:1,sway:70,s:R(8,15),r:R(0,6),vr:R(-4,4),col:pick(['#2fae7a','#8fdc6d','#ffd23f','#ff9fb8','#d7ffe9']),age:-i*.013,life:R(2,3)})}},
 /* Hidden gem: a chest-load of jewels in golden light */
 4(x,y){for(let i=0;i<3;i++)add('ring',{x,y,s:170+i*75,life:1.1,lw:13,col:['#fff4c2','#ffc93c','#ff9f1c'][i],age:-i*.16});
  for(let w=0;w<2;w++)burst(26,x,y,460,(i,o)=>['gem',{...o,vy:o.vy-210,g:560,s:R(9,19),r:R(-.6,.6),vr:R(-5,5),col:pick(['#ffc93c','#3ddbc0','#ff5d7a','#6fa8ff','#b58cff']),age:-w*.45,life:R(2,2.8)}]);
  for(let i=0;i<40;i++)add('spark',{x:R(0,W),y:R(0,H*.6),s:R(5,14),vr:2,col:pick(['#fff','#ffe58a']),age:-R(0,1.8),life:R(.5,.9),out:.4})},
 /* Uncharted: the sky goes dark, a compass draws itself, stars rush past, then fireworks */
 5(x,y){const m=Math.min(W,H);
  add('rose',{x,y,s:Math.min(m*.47,280),vr:.5,col:'#ffe58a',life:4.4,a:.85,out:.8});
  for(let i=0;i<150;i++){const a=R(0,TAU),u=R(260,820);add('warp',{x:x+Math.cos(a)*40,y:y+Math.sin(a)*40,vx:Math.cos(a)*u,vy:Math.sin(a)*u,s:R(20,60),lw:R(1,3),col:pick(NEON),age:-R(0,2.3),life:R(.7,1.3)})}
  for(let i=0;i<5;i++)add('ring',{x,y,s:m*(.55+i*.17),life:1.5,lw:18,col:NEON[i],age:-.95-i*.14});
  later(950,()=>{burst(70,x,y,620,(i,o)=>['spark',{...o,s:R(6,17),vr:R(-6,6),drag:1.3,g:110,col:pick(NEON),life:R(1.3,2.3)}]);document.body.classList.add('quake');later(520,()=>document.body.classList.remove('quake'))});
  for(let i=0;i<9;i++)later(1350+i*300,()=>firework(R(W*.1,W*.9),R(H*.08,H*.5)));
  later(1900,()=>{for(let i=0;i<90;i++)add('strip',{x:R(0,W),y:R(-H*.5,-10),vy:R(130,260),sway:60,s:R(5,9),r:R(0,6),vr:R(-3,3),col:pick(NEON),life:R(3,4.6)})})}
};
const HOLD=[0,.95,1.2,1.5,2.1,4.3];
/* Plays tier t and returns how many seconds the result card should wait */
window.tierFx=(t,name,still)=>{
  fxOff();if(!t)return 0;document.body.dataset.tier=t;if(still)return 0;
  size();const b=()=>[W/2,document.body.dataset.screen==='menu'?H*.36:H*.26];
  bang.innerHTML=[...name].map((ch,i)=>ch===' '?'&nbsp;':`<i style="--i:${i}">${ch}</i>`).join('');void bang.offsetWidth;bang.classList.add('on');bang.style.setProperty('--hold',HOLD[t]+'s');
  document.body.classList.add('show');SHOW[t](...b());last=performance.now();if(!raf)raf=requestAnimationFrame(step);
  later(HOLD[t]*1000,()=>document.body.classList.remove('show'));return HOLD[t];
};
/* Cut the show short but keep the tier's colours */
window.fxSkip=()=>{timers.forEach(clearTimeout);timers=[];bang.classList.remove('on');document.body.classList.remove('show','quake')};
window.fxOff=()=>{fxSkip();ps=[];delete document.body.dataset.tier};
addEventListener('resize',()=>raf&&size());
}
