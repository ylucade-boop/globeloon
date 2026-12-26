{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const PTS=[0,10,30,55,80,100],TIER=['Drifted','Tourist trap','Well trodden','Scenic route','Hidden gem','Uncharted'],SQ=['⬛','⬜','🟦','🟩','🟨','🟥'];
const KM=.15,ROUNDS=7,CATS={countries:'Countries',cities:'Cities',nature:'Nature',places:'Places'};
const CONT={AF:'Africa',AS:'Asia',EU:'Europe',NA:'North America',SA:'South America',OC:'Oceania'};
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const calm=matchMedia('(prefers-reduced-motion:reduce)');

/* ---------- saved progress ---------- */
const KEY='globeloon1',fresh=()=>({v:1,sound:true,buzz:true,calm:false,secs:25,flights:0,best:0,tiers:[0,0,0,0,0,0],seen:[],streak:0,lastDay:0,maxStreak:0,maxFar:0,days:{},daily:null,free:null,recent:[],met:false});
let S=fresh();
const load=d=>{if(d&&d.v===1)S={...fresh(),...d}};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
try{load(JSON.parse(localStorage.getItem(KEY)||localStorage.getItem('farflung1')))}catch{} // farflung1: the game's first name

/* ---------- answers ---------- */
const norm=s=>s.toLowerCase().replace(/ø/g,'o').replace(/ł/g,'l').replace(/æ/g,'ae').replace(/œ/g,'oe').replace(/ß/g,'ss').replace(/ð/g,'d').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/&/g,' and ').replace(/['’.]/g,'').replace(/[^a-z0-9]+/g,' ').trim().replace(/^the /,'').replace(/\bst\b/g,'saint').replace(/\bmt\b/g,'mount');
const byCode={};COUNTRIES.forEach(c=>byCode[c[0]]=c);
const ALSO={B:'MMR',S:'SWZ',C:'CIV COD CPV',T:'TLS TUR'};
const stretch=l=>{const t=l.map(x=>x.t),a=Math.min(...t),b=Math.max(...t);if(b-a>=2)l.forEach(x=>x.t=Math.round(1+(x.t-a)*4/(b-a)));return l};
const banks={};
const caps=p=>COUNTRIES.filter(c=>(p.caps==='all'||p.caps===c[4]||(p.caps==='AM'&&/NA|SA/.test(c[4])))&&(!p.letter||c[5][0]===p.letter)).map(c=>({n:c[5],t:c[3],k:[c[5],...c[9].split('|')],code:c[0],sub:c[1],flag:c[2]}));
const codesOf=p=>p.codes==='*'?COUNTRIES.map(c=>c[0]):(p.set?SETS[p.set]+' '+(p.extra||''):p.codes||'').split(' ').flatMap(c=>c[0]==='@'?SETS[c.slice(1)].split(' '):c);
const LEAD=/^(lake|loch|lough|mount|river|sea|strait|gulf|bay|isle|cape) /;
/* A prompt's answers can come from countries, capitals, its own list (a) and other prompts' lists (from), all at once */
function bank(p){
  if(banks[p.id])return banks[p.id];
  let l=[];
  if(p.codes||p.set||p.four||p.match||(p.letter&&!p.caps)){
    const re=p.match&&new RegExp(p.match);
    const cs=p.codes||p.set?codesOf(p):COUNTRIES.filter(c=>re?norm(c[1]).split(' ').some((w,i,a)=>p.match.endsWith('$')?re.test(a.join('')):re.test(w)):p.four?c[1].length===4:c[1][0]===p.letter||(ALSO[p.letter]||'').includes(c[0])).map(c=>c[0]);
    const x=[...new Set(cs)].filter(Boolean).map(c=>byCode[c]).map(c=>({n:c[1],t:c[3],k:[c[1],...c[8].split('|')],code:c[0],flag:c[2]}));
    stretch(x);
    const o=Object.fromEntries((p.tiers||'').split(' ').filter(Boolean).map(y=>y.split(':')));
    x.forEach(y=>{if(o[y.code])y.t=+o[y.code]});l.push(...x);
  }
  if(p.caps)l.push(...(p.from||p.codes?caps(p):stretch(caps(p))));
  if(p.from)p.from.split(' ').forEach(id=>l.push(...bank(P[id]).map(x=>({...x}))));
  if(p.a)l.push(...p.a.split(';').flatMap(g=>{const i=g.indexOf(':'),t=+g.slice(0,i);return g.slice(i+1).split(', ').map(x=>{const n=x.trim().split('|');return{n:n[0],t,k:n,code:p.at}})}));
  l.forEach(x=>x.k=[...new Set(x.k.map(norm).filter(Boolean))]);
  const no=new Set([...(p.not||'').split('|').map(norm),...(p.drop?bank(P[p.drop]).flatMap(x=>x.k):[])]);
  const seen=new Map();
  l=l.filter(x=>{
    if(no.has(norm(x.n)))return false;
    if(p.begins){x.k=x.k.filter(k=>k[0]===p.begins&&!LEAD.test(k));if(!x.k.length)return false;if(norm(x.n)[0]!==p.begins||LEAD.test(norm(x.n)))x.n=x.k[0].replace(/(^| )[a-z]/g,m=>m.toUpperCase())}
    const key=norm(x.n),old=seen.get(key);if(old){old.t=Math.min(old.t,x.t);old.k=[...new Set([...old.k,...x.k])];return false}
    seen.set(key,x);return true;
  });
  return banks[p.id]=l;
}
const P={};PROMPTS.forEach(p=>P[p.id]=p);
let known;
function allNames(){if(!known){known=new Map();PROMPTS.forEach(p=>bank(p).forEach(x=>x.k.forEach(k=>known.has(k)||known.set(k,x.n))));COUNTRIES.forEach(c=>[c[1],...c[8].split('|')].forEach(k=>k&&known.set(norm(k),c[1])))}return known}
function dist(a,b){ // edit distance where swapped neighbours count once
  const d=Array.from({length:a.length+1},(_,i)=>[i]);for(let j=1;j<=b.length;j++)d[0][j]=j;
  for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++){d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1)}
  return d[a.length][b.length]}
const GENERIC=/\b(river|lake|mount|mountain|mountains|desert|sea|island|islands|isle of|falls|city|strait|canal|volcano|ocean|cheese|national park)\b/g;
function check(p,raw){
  const l=bank(p),q=norm(raw);if(!q)return{};
  let hit=l.find(x=>norm(x.n)===q)||l.find(x=>x.k.includes(q));if(hit)return{hit};
  const q2=q.replace(GENERIC,'').replace(/ +/g,' ').trim(),bare=p.cat==='nature'||p.cat==='places';
  if(bare&&q2){hit=l.find(x=>x.k.some(k=>k===q2||k.replace(GENERIC,'').replace(/ +/g,' ').trim()===q2));if(hit)return{hit}}
  if(bare&&!q2)return{};
  if(allNames().has(q))return{other:known.get(q)};
  let best=9,tie=false;
  for(const x of l)for(const k of x.k){const m=k.length<5?0:k.length<8?1:2;if(Math.abs(k.length-q.length)>m)continue;const d=dist(q,k);if(d>m)continue;if(d<best){best=d;hit=x;tie=false}else if(d===best&&hit!==x)tie=true}
  return hit&&!tie?{hit}:{close:tie};
}

/* ---------- picking prompts ---------- */
const today=()=>{const d=new Date();return Math.round((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(2026,11,25))/864e5)};
const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const shuffle=(a,r)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function dailyIds(day){
  const out=[];
  Object.entries({countries:2,cities:1,nature:2,places:2}).forEach(([c,n],ci)=>{
    const ids=PROMPTS.filter(p=>!p.off&&p.cat===c).map(p=>p.id);
    for(let i=day*n,got=0;got<n;i++){const cyc=Math.floor(i/ids.length),id=shuffle(ids,rng(cyc*97+ci*13+5))[((i%ids.length)+ids.length)%ids.length];if(!out.includes(id)||i>day*n+20){out.push(id);got++}}
  });
  return shuffle(out,rng(day*31+3));
}
function freeIds(cat){
  const pool=PROMPTS.filter(p=>!p.off&&(cat==='mix'||p.cat===cat)).map(p=>p.id);
  const a=shuffle(pool,Math.random),n=a.filter(i=>!S.recent.includes(i)),o=a.filter(i=>S.recent.includes(i));
  const ids=[...n,...o].slice(0,ROUNDS);S.recent=[...ids,...S.recent].slice(0,Math.min(cat==='mix'?28:7,pool.length));return ids;
}

/* ---------- sound ---------- */
let ac;
function tone(f,t=0,d=.12,type='triangle',v=.13){if(!S.sound)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+t;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(v,s+.012);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g).connect(ac.destination);o.start(s);o.stop(s+d+.02)}catch{}}
const SFX={tap:()=>tone(520,0,.07),no:()=>{tone(190,0,.14,'square',.05);tone(150,.1,.18,'square',.05)},tick:()=>tone(880,0,.04,'sine',.09),win:t=>{if(t<5)return [392,494,587,784,988].slice(0,t+1).forEach((f,i)=>tone(f,i*.09,.26));for(let i=0;i<10;i++)tone(130*2**(i/5),i*.09,.2,'sawtooth',.035);[523,659,784,1047].forEach(f=>tone(f,.95,1.5,'triangle',.09));[784,988,1175,1568,1976,2349].forEach((f,i)=>tone(f,1.35+i*.11,.4));[523,659,784,1047,1319].forEach(f=>tone(f,2.1,1.9,'triangle',.07))},miss:()=>[330,277,220].forEach((f,i)=>tone(f,i*.14,.24,'sine'))};
const buzz=p=>{if(S.buzz)try{navigator.vibrate?.(p)}catch{}};

/* ---------- screens ---------- */
let G=null,timer=0,deadline=0,lastSec=0,live=false,altNow=0,raf=0;
const show=(name,mode=name)=>{for(const id of['menu','play','end'])$('#'+id).hidden=id!==name;document.body.dataset.screen=mode};
const setP=km=>document.documentElement.style.setProperty('--p',window.toP(km).toFixed(4));
const total=g=>g.res.reduce((s,r)=>s+PTS[r.t],0);
const fmt=km=>km.toFixed(1).replace(/\.0$/,'')+' km';
function climb(to){cancelAnimationFrame(raf);const from=altNow,t0=performance.now(),quick=S.calm||calm.matches;altNow=to;setP(to);const f=t=>{const k=quick?1:Math.min(1,(t-t0)/2200),e=1-(1-k)**3;$('#alt').textContent=fmt(from+(to-from)*e);if(k<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}
const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2200)};

function menu(){
  stop();fxOff();G=null;altNow=0;setP(0);show('menu');
  const d=today(),f=S.daily&&S.daily.day===d?S.daily:null,done=S.days[d]!==undefined,st=S.lastDay>=d-1?S.streak:0;
  $('#b-daily').innerHTML=`<b>Daily flight</b><span>${done?`You reached ${fmt(S.days[d])} today`:f&&f.res.length?`Carry on from round ${f.res.length+1}`:`No. ${d}, seven prompts`}</span>${st?`<span class="fire">${st} day${st>1?'s':''} in a row</span>`:''}`;
  const fr=S.free;$('#b-free').innerHTML=`<b>Free flight</b><span>${fr?`Carry on from round ${fr.res.length+1}`:'Any topic, as often as you like'}</span>`;
}
function start(mode,cat){
  const d=today();
  if(mode==='daily'){if(S.days[d]!==undefined&&S.daily?.day===d){G=S.daily;altNow=total(G)*KM;setP(altNow);return end(true)}
    G=S.daily&&S.daily.day===d?S.daily:S.daily={mode,day:d,ids:dailyIds(d),res:[],hint:1}}
  else G=cat?S.free={mode,cat,ids:freeIds(cat),res:[],hint:1}:S.free;
  save();altNow=total(G)*KM;setP(altNow);$('#alt').textContent=fmt(altNow);
  if(!S.met){S.met=true;save();return sheet('how',()=>round())}
  round();
}
function dots(){$('#dots').innerHTML=G.ids.map((_,i)=>{const r=G.res[i];return `<li class="${i===G.res.length?'on':''}" ${r?`style="background:var(--t${r.t});box-shadow:inset 0 0 0 2px #fff"`:''}></li>`}).join('')}
function round(){
  const i=G.res.length,p=P[G.ids[i]];
  fxOff();show('play');$('#card').hidden=true;$('#ticket').hidden=false;dots();
  $('#t-cat').textContent=CATS[p.cat];$('#t-num').textContent=`${i+1} of ${G.ids.length}`;$('#t-q').textContent=p.q;$('#t-note').textContent=p.note||'';
  say('');$('#answer').value='';$('#b-hint').disabled=!G.hint;$('#b-hint').textContent=G.hint?'Use compass hint':'Compass hint used';
  live=true;$('#ticket').classList.remove('late');$('#answer').focus({preventScroll:true});
  clearInterval(timer);const n=S.secs;$('#t-sec').textContent=n||'';$('#t-bar').style.transform='';lastSec=n;
  if(n)startClock(n*1000);
}
function startClock(ms){
  const n=S.secs;clearInterval(timer);deadline=Date.now()+ms;timer=setInterval(()=>{const left=Math.max(0,(deadline-Date.now())/1000),s=Math.ceil(left);$('#t-bar').style.transform=`scaleX(${left/n})`;if(s!==lastSec){lastSec=s;$('#t-sec').textContent=s;$('#ticket').classList.toggle('late',s<=5);if(s<=5&&s>0)SFX.tick()}if(left<=0)settle(null,'Time ran out')},100);
}
const stop=()=>{clearInterval(timer);live=false};
function say(t,hint){const m=$('#msg');m.textContent=t;m.classList.toggle('hint',!!hint)}
function guess(){
  if(!live)return;const raw=$('#answer').value.trim(),p=P[G.ids[G.res.length]];if(!raw)return;
  if(norm(raw)==='cade')return egg();
  const r=check(p,raw);if(r.hit)return settle(r.hit);
  SFX.no();buzz(60);const t=$('#ticket');t.classList.remove('shake');void t.offsetWidth;t.classList.add('shake');
  say(r.other?`${r.other} doesn’t fit this one. Try again.`:r.close?'So close. Check the spelling.':'That isn’t on our list. Try again.');$('#answer').select();
}
/* Typing Cade: the clock stops, the balloon turns into a rocket and falls into a black hole (cade.js) */
function egg(){
  const left=deadline-Date.now(),still=S.calm||calm.matches;stop();$('#answer').blur();$('#answer').value='';say('');
  if(S.sound&&!still)[[0,520,.15],[.15,780,.2],[1.1,90,1.3],[1.3,120,1.2],[1.5,170,1.1],[1.8,240,1],[3.3,300,.4],[3.6,220,.4],[3.9,150,.5],[4.3,80,.9],[5.4,392,.28],[5.7,370,.28],[6,349,.28],[6.3,330,.9]].forEach(([t,f,d])=>tone(f,t,d,t>1&&t<3?'sawtooth':'triangle',t>1&&t<3?.05:.13));
  cadeShow($('#balloon').getBoundingClientRect(),still,()=>{live=true;$('#answer').focus({preventScroll:true});if(S.secs)startClock(Math.max(5000,left))});
}
function hint(){
  if(!live||!G.hint)return;G.hint=0;save();const l=bank(P[G.ids[G.res.length]]),top=Math.max(...l.map(x=>x.t)),c=l.filter(x=>x.t===Math.min(4,top)),pool=c.length?c:l.filter(x=>x.t===top),x=pool[Math.random()*pool.length|0];
  const w=x.n.split(' ').map(w=>w[0]+' _'.repeat(Math.max(0,w.length-1))).join('   ');say(`${TIER[x.t]}: ${w}`,true);$('#b-hint').disabled=true;$('#b-hint').textContent='Compass hint used';$('#answer').focus({preventScroll:true});
}
function mapSvg(codes,zoom){
  const set=new Set(codes),c=zoom&&byCode[codes[0]];let vb='0 10 1000 470';
  if(c){const w=340,h=118;vb=`${Math.max(0,Math.min(1000-w,c[6]-w/2))} ${Math.max(0,Math.min(500-h,c[7]-h/2))} ${w} ${h}`}
  const dots=[...set].map(k=>byCode[k]).filter(c=>c&&!SHAPES.some(s=>s[0]===c[0])).map(c=>`<circle cx="${c[6]}" cy="${c[7]}" r="${zoom?4:7}" fill="#d93a1a" stroke="#fff" stroke-width="1.200"/>`).join('');
  const pin=c?`<g transform="translate(${c[6]} ${c[7]})"><path d="M0 0c-7-10-10-13-10-19a10 10 0 0 1 20 0c0 6-3 9-10 19z" fill="#ffc93c" stroke="#12233f" stroke-width="1.500"/><circle cy="-19" r="3.500" fill="#12233f"/></g>`:'';
  return `<svg class="map" viewBox="${vb}" role="img" aria-label="${c?esc(c[1])+' on the map':'World map of countries you have named'}">${SHAPES.map(s=>`<path d="${s[1]}"${set.has(s[0])?' class="hit"':''}/>`).join('')}${dots}${pin}</svg>`;
}
let skip=null;
document.addEventListener('pointerdown',()=>skip&&skip());
function settle(x,why){
  if(!live)return;stop();$('#answer').blur();
  const p=P[G.ids[G.res.length]],t=x?x.t:0,l=bank(p);
  G.res.push({n:x?x.n:'',t,f:x?.flag||''});S.tiers[t]++;
  let first=false;if(x&&x.flag&&!S.seen.includes(x.code)){S.seen.push(x.code);first=true}
  save();dots();
  const better=l.filter(y=>y.t>t&&y!==x),hi=shuffle(better,Math.random).sort((a,b)=>b.t-a.t),picks=[...hi.filter(y=>y.t===5).slice(0,2),...hi.filter(y=>y.t<5).slice(0,2)].slice(0,4);
  const last=G.res.length===G.ids.length,km=total(G)*KM;
  document.body.dataset.screen='reveal';
  const still=S.calm||calm.matches,wait=tierFx(t,TIER[t],still);
  $('#ticket').hidden=true;const c=$('#card');c.hidden=false;c.scrollTop=0;c.className='sheet-card tiered';c.style.setProperty('--c',`var(--t${t})`);c.style.setProperty('--d',(wait||.3)+'s');
  c.innerHTML=`<div class="res"><div><h2>${x?`${x.flag?x.flag+' ':''}${esc(x.n)}`:esc(why||'Skipped')}</h2><p>${x?`${x.sub?`Capital of ${esc(x.sub)}. `:''}Up ${fmt(PTS[t]*KM)}`:'You hold your altitude'}${first?', new passport entry':''}</p></div>${x?`<div class="stamp" style="--c:var(--t${t})"><b>+${PTS[t]}</b>${TIER[t]}</div>`:''}</div>
  ${x&&x.flag?mapSvg([x.code],true):''}
  ${picks.length?`<div class="picks">${x?'You could have gone higher with':'Some that would have worked'}<ul>${picks.map(y=>`<li style="--c:var(--t${y.t})">${esc(y.n)} <b>${PTS[y.t]}</b></li>`).join('')}</ul></div>`:x?'<p class="picks">Nothing on the list is rarer than that.</p>':''}
  <button class="go wide" id="b-next">${last?'See your flight':'Next prompt'}</button>`;
  climb(km);
  if(x){SFX.win(t);buzz(t>3?[30,40,60]:25);const b=$('#balloon');b.classList.add('burn');setTimeout(()=>b.classList.remove('burn'),2200);}else{SFX.miss();buzz(90)}
  const nx=$('#b-next');nx.onclick=()=>{SFX.tap();last?end():round()};
  const ready=()=>nx.isConnected&&nx.focus({preventScroll:true}),id=setTimeout(ready,wait*1000+100);
  /* a tap anywhere skips the show */
  if(wait)skip=()=>{skip=null;if(!nx.isConnected||!document.body.classList.contains('show'))return;clearTimeout(id);fxSkip();c.classList.add('now');ready()};
}
function confetti(){if(S.calm||calm.matches)return;for(let i=0;i<34;i++){const e=document.createElement('i');e.className='conf';e.style.cssText=`left:${Math.random()*100}%;--x:${Math.random()*160-80}px;background:${['#ffc93c','#d93a1a','#fff','#5cc3e8','#8fcf6d'][i%5]};animation-delay:${Math.random()*.7}s`;document.body.append(e);setTimeout(()=>e.remove(),4200)}}
function passed(km){return km>=100?'You crossed the edge of space':km>=80?'You floated above the highest clouds':km>=60?'You drifted up among the meteors':km>=39?'Higher than Felix Baumgartner’s jump':km>=25?'You reached the ozone layer':km>=18?'As high as Concorde used to fly':km>=8.85?'You cleared the top of Everest':km>=.83?'You cleared the Burj Khalifa':'Still tied to the ground'}
function end(again){
  const pts=total(G),km=pts*KM;let best=false;
  if(!again){
    S.flights++;best=km>S.best&&S.flights>1;S.best=Math.max(S.best,km);S.maxFar=Math.max(S.maxFar,G.res.filter(r=>r.t===5).length);
    if(G.mode==='daily'){S.streak=S.lastDay===G.day-1?S.streak+1:S.lastDay===G.day?S.streak:1;S.lastDay=G.day;S.maxStreak=Math.max(S.maxStreak,S.streak);S.days[G.day]=km}else S.free=null;
    save();if(km>=60)confetti();
  }
  fxOff();show('end');const daily=G.mode==='daily';
  $('#end-card').innerHTML=`<div class="kmr"><strong>${fmt(km)}</strong><p>${passed(km)}${best?'. New personal best':''}</p></div>
  <ol class="log">${G.ids.map((id,i)=>{const r=G.res[i];return `<li style="--c:var(--t${r.t})"><b>${r.n?`${r.f?r.f+' ':''}${esc(r.n)}`:'No answer'}</b><span>${esc(P[id].q)}</span><em aria-label="${PTS[r.t]} points, ${TIER[r.t]}">${PTS[r.t]}</em></li>`}).join('')}</ol>
  <button class="go wide" id="b-share">Share result</button><div class="two"><button class="alt wide" id="b-again">${daily?'Free flight':'Fly again'}</button><button class="alt wide" id="b-menu">Menu</button></div>`;
  $('#end-card').scrollTop=0;const g=G;
  $('#b-share').onclick=()=>share(`Globeloon ${daily?`No. ${g.day}`:'free flight'}: ${fmt(km)} up\n${g.res.map(r=>SQ[r.t]).join('')}\n${passed(km)}`);
  $('#b-again').onclick=()=>daily?sheet('topics'):start('free',g.cat);$('#b-menu').onclick=menu;
}
async function share(text){
  try{if(navigator.share&&matchMedia('(pointer:coarse)').matches){await navigator.share({text});return}}catch(e){if(e.name==='AbortError')return}
  try{await navigator.clipboard.writeText(text);toast('Copied, ready to paste')}catch{toast('Couldn’t copy on this device')}
}

/* ---------- sheets ---------- */
const contDone=c=>COUNTRIES.filter(x=>x[4]===c).every(x=>S.seen.includes(x[0]));
const BADGES=[['Lift-off','Finish a flight',()=>S.flights>0,2],['Everest','Reach 8.8 km',()=>S.best>=8.85,2],['Meteor dodger','Reach 60 km',()=>S.best>=60,4],['Astronaut','Reach 100 km',()=>S.best>=100,5],['Off the map','Three uncharted answers in one flight',()=>S.maxFar>=3,5],['Regular','Three days in a row',()=>S.maxStreak>=3,3],['Frequent flyer','Ten flights',()=>S.flights>=10,3],['Globetrotter','Name 50 countries',()=>S.seen.length>=50,4],['Andes to Amazon','All of South America',()=>contDone('SA'),3],['Whole world','Name all 197',()=>S.seen.length>=197,5]];
const ICON=['M50 26v40M34 42l16-16 16 16','M22 68l28-40 28 40zM41 41l9 7 9-7','M30 70l32-32M58 34l10-4-4 10zM30 50l14-14M50 70l14-14','M50 24c12 10 12 26 8 38H42c-4-12-4-28 8-38zM42 52l-10 14M58 52l10 14M50 40v2','M50 24v52M24 50h52M34 34l32 32M66 34L34 66','M30 32h40v38H30zM30 44h40M40 26v10M60 26v10','M24 54l52-24-20 46-8-18z','M50 26a24 24 0 1 0 .1 0M26 50h48M50 26c-14 16-14 32 0 48M50 26c14 16 14 32 0 48','M22 68l16-30 12 18 10-14 18 26z','M50 24l8 17 18 2-13 13 3 18-16-9-16 9 3-18-13-13 18-2z'];
const SHEETS={
topics:()=>['Free flight',`<div class="topics">${[['mix','A bit of everything','Seven prompts from all four topics','#1c6b4a'],['countries','Countries','Flags, coasts, names','#1668b8'],['cities','Cities','All over the world','#b3421c'],['nature','Nature','Rivers, peaks, seas','#0b7d6b'],['places','Places','Names, food, ruins','#125a9f']].map(t=>`<button data-topic="${t[0]}" style="--c:${t[3]}">${topicArt[t[0]]}<div><b>${t[1]}</b><span>${t[2]}</span></div></button>`).join('')}</div>`],
how:()=>['How to play',`<ol class="steps"><li>You get seven prompts, like “Name any body of water”. Every one has dozens or hundreds of answers. Type one before the time runs out.</li><li>Any correct answer lifts your balloon. Rarer answers lift it further.</li><li>A wrong answer costs nothing. Keep trying until the clock stops.</li><li>Small spelling slips are forgiven.</li><li>You have one compass hint per flight. It points to a rarer answer.</li></ol><h3>What answers are worth</h3>${G?'':'<p>Tap one to see what it looks like.</p><br>'}<ul class="tiers">${[['1','The first thing everyone says'],['2','Famous, but not the obvious one'],['3','A solid pick'],['4','Few people would think of it'],['5','As obscure as it gets']].map(([t,d])=>`<li data-t="${t}" style="--c:var(--t${t})"><em>${PTS[t]}</em><div><b>${TIER[t]}</b><span>${d}</span></div></li>`).join('')}</ul><h3>How high can you go?</h3><p>Seven uncharted answers take you to 105 km, just past the edge of space.</p><p>Rarity is our own judgement of how well known each place is, not a count of other players’ answers.</p><button class="go wide" data-close>Got it</button>`],
passport:()=>{const n=S.seen.length,mx=Math.max(1,...S.tiers);return['Passport',`${mapSvg(S.seen)}<div class="stats"><div><b>${n}/197</b><span>countries named</span></div><div><b>${fmt(S.best)}</b><span>highest flight</span></div><div><b>${S.flights}</b><span>flights flown</span></div><div><b>${S.maxStreak}</b><span>best daily streak</span></div></div>
<h3>Stamps</h3><div class="badges">${BADGES.map((b,i)=>{const g=b[2]();return `<div class="${g?'got':''}" style="--c:var(--t${b[3]})"><svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" ${g?'':'opacity=".5"'}><circle cx="50" cy="50" r="46" ${g?'':'stroke-dasharray="6 9"'}/><circle cx="50" cy="50" r="39" stroke-width="1.500"/><path d="${ICON[i]}"/></svg><b>${b[0]}</b>${b[1]}</div>`}).join('')}</div>
<h3>Your answers</h3><div class="bars">${[5,4,3,2,1].map(t=>`<div style="--c:var(--t${t})"><span>${TIER[t]}</span><i style="width:${S.tiers[t]/mx*100}%"></i><span>${S.tiers[t]}</span></div>`).join('')}</div>
<h3>Countries by continent</h3>${n?'':'<p>Name a country or its capital in any flight and its flag lands here.</p>'}${Object.entries(CONT).map(([k,v])=>{const a=COUNTRIES.filter(c=>c[4]===k),g=a.filter(c=>S.seen.includes(c[0]));return `<details><summary>${v}<span>${g.length} of ${a.length}</span></summary><div class="flags">${g.map(c=>`<span title="${esc(c[1])}" role="img" aria-label="${esc(c[1])}">${c[2]}</span>`).join('')||'<p style="font-size:16px">None yet</p>'}</div></details>`}).join('')}`]},
settings:()=>['Settings',`<label class="set">Sound<input type="checkbox" id="o-sound" ${S.sound?'checked':''}></label><label class="set">Vibration<input type="checkbox" id="o-buzz" ${S.buzz?'checked':''}></label><label class="set">Less animation<input type="checkbox" id="o-calm" ${S.calm?'checked':''}></label><label class="set">Time per prompt<select id="o-secs">${[[25,'25 seconds'],[40,'40 seconds'],[0,'No limit']].map(o=>`<option value="${o[0]}" ${S.secs===o[0]?'selected':''}>${o[1]}</option>`).join('')}</select></label>
${window.top===window&&!matchMedia('(display-mode:standalone)').matches&&!navigator.standalone?'<h3>Add to your home screen</h3><p>iPhone: open this page in Safari, tap Share, then Add to Home Screen.</p><p>Android: open it in Chrome, tap the three dots, then Add to Home screen.</p>':''}
<h3>Your progress</h3><p>Progress is saved on this device only.</p><button class="alt wide" id="o-reset">Erase my progress</button>`]};
let after=null;
function sheet(k,cb){after=cb||null;const [t,h]=SHEETS[k]();$('#s-title').textContent=t;$('#s-body').innerHTML=h;const d=$('#sheet');if(d.showModal){if(!d.open)d.showModal()}else{d.classList.add('old');d.setAttribute('open','')}$('#s-body').scrollTop=0}
const closeSheet=()=>{const d=$('#sheet');if(d.showModal)d.close();else{d.removeAttribute('open');d.dispatchEvent(new Event('close'))}};
$('#sheet').addEventListener('close',()=>{const f=after;after=null;f?f():!G&&menu()});
$('#sheet').addEventListener('click',e=>{
  if(e.target===$('#sheet'))return closeSheet();
  const t=e.target.closest('[data-topic]');if(t){const c=t.dataset.topic;after=()=>start('free',c);return closeSheet()}
  const sh=e.target.closest('[data-t]');if(sh&&!G){const n=+sh.dataset.t;after=()=>{const w=tierFx(n,TIER[n],S.calm||calm.matches);SFX.win(n);setTimeout(()=>{if(!G)fxOff()},(w||1.5)*1000+500)};return closeSheet()}
  if(e.target.closest('[data-close]'))closeSheet();
  if(e.target.id==='o-reset'){if(e.target.dataset.sure){S={...fresh(),sound:S.sound,buzz:S.buzz,calm:S.calm,secs:S.secs,met:true};save();toast('Progress erased');closeSheet()}else{e.target.dataset.sure=1;e.target.textContent='Tap again to erase everything'}}
});
$('#sheet').addEventListener('change',e=>{const t=e.target;if(t.id==='o-secs')S.secs=+t.value;else if(t.id.startsWith('o-'))S[t.id.slice(2)]=t.checked;document.body.classList.toggle('calm',S.calm);save();SFX.tap()});
$('#b-close').onclick=closeSheet;
$('#b-daily').onclick=()=>{SFX.tap();start('daily')};
$('#b-free').onclick=()=>{SFX.tap();S.free?start('free'):sheet('topics')};
$$('[data-open]').forEach(b=>b.onclick=()=>{SFX.tap();sheet(b.dataset.open)});
$('#b-quit').onclick=()=>{if(G&&G.res.length===G.ids.length)return end();menu()};
$('#ticket').addEventListener('submit',e=>{e.preventDefault();guess()});
$('#b-hint').onclick=hint;$('#b-skip').onclick=()=>settle(null,'Skipped');
$('#balloon').onclick=()=>{const b=$('#balloon');b.classList.remove('poke');void b.offsetWidth;b.classList.add('poke');setTimeout(()=>b.classList.remove('poke'),700);tone(660+Math.random()*300,0,.1)};
window.FF={check,P,bank,dailyIds,norm};
/* a flight that finished its last round but never showed its result */
const boot=d=>{if(d&&d.v===1&&!S.flights)load(d);document.body.classList.toggle('calm',S.calm);if(S.free&&(S.free.res.length>=S.free.ids.length||S.free.ids.some(i=>!P[i])))S.free=null;if(S.daily&&(S.daily.ids.some(i=>!P[i])))S.daily=null;if(S.daily&&S.daily.res.length===S.daily.ids.length&&S.days[S.daily.day]===undefined){G=S.daily;altNow=total(G)*KM;setP(altNow);end()}else menu()};
const hot=window.claude?.hot;hot?.snapshot?.(()=>S);
hot?.ready?hot.ready(boot):boot(hot?.data);
if('serviceWorker'in navigator&&window.top===window&&/^https?:$/.test(location.protocol))navigator.serviceWorker.register('sw.js').catch(()=>{});
}
