// All artwork: the balloon, the landscape, everything you pass on the way up.
{
const $=s=>document.querySelector(s);
let seed=7;const R=(a=1,b=0)=>{seed=(seed*16807)%2147483647;return b+(a-b)*(seed/2147483647)};

window.balloonArt=(id='b')=>`<svg viewBox="0 0 240 330">
<defs><radialGradient id="${id}o" cx=".34" cy=".28" r=".85"><stop class="o1" offset="0" stop-color="#6fd0f2"/><stop class="o2" offset=".55" stop-color="#2694da"/><stop class="o3" offset="1" stop-color="#125a9f"/></radialGradient><clipPath id="${id}c"><circle cx="120" cy="108" r="100"/></clipPath></defs>
<g stroke="#6b4423" stroke-width="2.500"><path d="M76 197L96 262M164 197L144 262M104 210l4 52M136 210l-4 52"/></g>
<path class="flame" d="M120 214c11 13 9 25 0 29-9-4-11-16 0-29z" fill="#ffc93c"/><path class="flame" d="M120 226c5 7 4 13 0 16-4-3-5-9 0-16z" fill="#fff6cf"/>
<rect x="111" y="242" width="18" height="6" rx="2" fill="#4a5568"/>
<circle cx="120" cy="108" r="100" fill="url(#${id}o)"/>
<g clip-path="url(#${id}c)"><path transform="translate(20 8)" d="${GLOBE}" fill="#f9e3a2"/><path transform="translate(20 8)" d="${GLOBE}" fill="none" stroke="#d9a94a" stroke-width="1.500"/>
<g fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="1.500"><ellipse cx="120" cy="108" rx="34" ry="100"/><ellipse cx="120" cy="108" rx="72" ry="100"/><path d="M120 8v200"/></g>
<path d="M176 0c40 70 20 170-80 210h140V0z" fill="#0a2f63" opacity=".2"/>
<path d="M34 170q86 40 172 0v50H34z" fill="#d93a1a"/><path d="M34 170q86 40 172 0" fill="none" stroke="#ffc93c" stroke-width="6"/><path d="M150 189q30-6 56-19v50h-70z" fill="#a52509" opacity=".55"/>
<ellipse cx="74" cy="50" rx="30" ry="14" transform="rotate(-38 74 50)" fill="#fff" opacity=".42"/></g>
<path d="M84 200q36 11 72 0l-9 15q-27 7-54 0z" fill="#ffc93c"/>
<g><path d="M103 250l-5-24 15 9zM137 250l5-24-15 9z" fill="#e8762b"/><path d="M101.500 233l2 9 5-4zM138.500 233l-2 9-5-4z" fill="#4a2a17"/>
<path d="M98 249c0-13 10-17 22-17s22 4 22 17c0 12-13 21-22 21s-22-9-22-21z" fill="#f08a3c"/><path d="M99 254c8-1 14 3 21 11 7-8 13-12 21-11-2 10-13 17-21 17s-19-7-21-17z" fill="#fff4e0"/>
<g class="eyes"><circle cx="111" cy="250" r="3" fill="#22160f"/><circle cx="129" cy="250" r="3" fill="#22160f"/></g><ellipse cx="120" cy="262" rx="3.600" ry="2.600" fill="#22160f"/>
<path d="M99 243q21-11 42 0l-1-7q-20-10-40 0z" fill="#7a4a24"/><circle cx="112" cy="238" r="5" fill="#bfe8f7" stroke="#ffc93c" stroke-width="2"/><circle cx="128" cy="238" r="5" fill="#bfe8f7" stroke="#ffc93c" stroke-width="2"/></g>
<path d="M138 268q22-2 30 8-14 6-30 2z" fill="#d93a1a"/>
<path d="M90 268h60l-6 45q-1 7-8 7h-32q-7 0-8-7z" fill="#c98a45"/><path d="M130 268h20l-6 45q-1 7-8 7h-10z" fill="#8f5a26" opacity=".5"/>
<g stroke="#8f5a26" stroke-width="2" opacity=".7"><path d="M93 283h54M95 296h50M97 309h46M106 270l3 50M120 270v50M134 270l-3 50"/></g>
<rect x="85" y="263" width="70" height="10" rx="5" fill="#7a4a24"/><path d="M88 266q32-3 60 0" stroke="#b77d43" stroke-width="2" fill="none"/>
<path d="M90 274q15 13 30 0 15 13 30 0" fill="none" stroke="#fff" stroke-width="1.500"/><g><path d="M95 278l8 2-5 8z" fill="#ffc93c"/><path d="M107 279l8-2-2 9z" fill="#fff"/><path d="M125 277l8 2-6 7z" fill="#5cc3e8"/><path d="M138 280l8-3-3 9z" fill="#d93a1a"/></g>
<ellipse cx="88" cy="297" rx="7" ry="11" fill="#e9d6a8" stroke="#8f5a26" stroke-width="1.500"/><ellipse cx="152" cy="297" rx="7" ry="11" fill="#d6bd84" stroke="#8f5a26" stroke-width="1.500"/></svg>`;

const cloud=(w,c='#fff',s='#cfe9f5')=>`<svg viewBox="0 0 200 80" width="${w}"><path d="M20 78a24 24 0 0 1 6-46 36 36 0 0 1 64-12 32 32 0 0 1 56 12 24 24 0 0 1 34 46z" fill="${c}"/><path d="M12 72a20 20 0 0 0 8 6h160a22 22 0 0 0 12-14c-30 10-60-4-86 2S50 76 12 72z" fill="${s}"/></svg>`;
const put=(html,x,b,cls='',st='')=>`<div class="${cls}" style="position:absolute;left:${x};bottom:${b}vh;${st}">${html}</div>`;

/* landmarks, each drawn standing on y=0 */
const L={
eiffel:`<path d="M-34 0Q-10-50-7-150h14Q10-50 34 0H20Q14-26 0-26T-20 0z" fill="#8a5a3c"/><path d="M0-26Q14-26 20 0h14Q10-50 7-150H0z" fill="#643c26"/><path d="M-20-44h40v7h-40zM-13-86h26v6h-26z" fill="#4b2b1a"/><path d="M-2-172h4v24h-4z" fill="#4b2b1a"/><path d="M-13-74l16-26M13-74l-16-26M-17-46l25-28M17-46l-25-28" stroke="#4b2b1a" stroke-width="1.500"/>`,
pyramids:`<path d="M20 0L78-64 136 0z" fill="#e9b65c"/><path d="M78-64L136 0H92z" fill="#b97f2e"/><path d="M-86 0L0-96 86 0z" fill="#f6cd76"/><path d="M0-96L86 0H22z" fill="#c98f39"/><path d="M-13-81L0-96l13 15-5 5-8-4-8 5z" fill="#fff0c9"/><g stroke="#d3a04a" stroke-width="1.500"><path d="M-58-31H7M-37-55H4M-74-14H14"/></g><g transform="translate(-112 0)"><path d="M-8 0v-14q0-7 8-7 6-14 12 0 10-2 11 7V0h-5v-9H0V0z" fill="#8f5f2a"/><path d="M-8-13l-8-11h-6v-5h10l8 10z" fill="#8f5f2a"/></g>`,
torii:`<path d="M-46-74q46 9 92 0l5-13q-51 9-102 0z" fill="#22304d"/><path d="M-44-72h88v9h-88zM-36-50h72v8h-72z" fill="#d93a1a"/><path d="M-32-64h11L-23 0h-12zM21-64h11L35 0H23z" fill="#d93a1a"/><path d="M-24-64h3L-23 0h-5zM29-64h3L35 0h-5z" fill="#a52509"/><path d="M-6-63H6v14H-6z" fill="#ffc93c"/><path d="M-38-6h18v6h-18zM20-6h18v6H20z" fill="#22304d"/>`,
taj:`<path d="M-66-12H66V0H-66z" fill="#e2d9c6"/><path d="M-38-54h76v42h-76z" fill="#fffaf0"/><path d="M14-54h24v42H14z" fill="#ddd2bf"/><path d="M-19-56c-14-24 6-34 19-52 13 18 33 28 19 52z" fill="#fffaf0"/><path d="M0-108c13 18 33 28 19 52H6c10-18 4-34-6-52z" fill="#ddd2bf"/><path d="M-1.500-120h3v14h-3z" fill="#c9962f"/><path d="M-11-12v-22q0-9 11-15 11 6 11 15v22z" fill="#8c9bb0"/><g fill="#8c9bb0"><path d="M-32-14v-13q0-4 5-7 5 3 5 7v13zM22-14v-13q0-4 5-7 5 3 5 7v13z"/></g><g id="mn"><path d="M-61-84h8l2 74h-12z" fill="#fffaf0"/><path d="M-63-86q6-15 12 0z" fill="#ddd2bf"/><path d="M-64-60h14v3h-14zM-64-34h14v3h-14z" fill="#cbbfa8"/></g><use href="#mn" x="114"/><path d="M-34-56q6-15 13 0zM21-56q6-15 13 0z" fill="#ddd2bf"/>`,
mill:`<path d="M-17-62h34L25 0h-50z" fill="#fff5e2"/><path d="M4-62h13L25 0H8z" fill="#dcc9a7"/><path d="M-20-61Q0-92 20-61z" fill="#b3471f"/><path d="M-7 0v-18q7-8 14 0V0z" fill="#1668b8"/><path d="M-4-44h8v9h-8z" fill="#1668b8"/><g transform="translate(0 -68)"><g class="spin"><circle r="54" fill="none"/>${[0,90,180,270].map(a=>`<g transform="rotate(${a})"><path d="M-1.500 0h3v-52h-3z" fill="#5a3a20"/><path d="M2-14h12v-37H2z" fill="#fffdf6" stroke="#8a5a3c" stroke-width="1.200"/><path d="M2-26h12M2-39h12M8-14v-37" stroke="#8a5a3c"/></g>`).join('')}</g><circle r="4" fill="#5a3a20"/></g>`,
ben:`<path d="M-13-112h26V0h-26z" fill="#dcb068"/><path d="M4-112h9V0H4z" fill="#a97b35"/><path d="M-16-136h32v26h-32z" fill="#eac684"/><circle cy="-123" r="10" fill="#fff" stroke="#22304d" stroke-width="2"/><path d="M0-123v-7M0-123l5 3" stroke="#22304d" stroke-width="1.800"/><path d="M-16-136L0-176l16 40z" fill="#3b4f6e"/><path d="M0-176l16 40H4z" fill="#22304d"/><path d="M-7-100v94M0-100v94M7-100v94" stroke="#a97b35" stroke-width="1.500"/>`,
pisa:`<g transform="rotate(6)">${[0,1,2,3,4,5].map(i=>`<path d="M-17 ${-i*17}h34v-15h-34z" fill="#fff8ea"/><path d="M5 ${-i*17}h12v-15H5z" fill="#d9ccb3"/><path d="M-19 ${-15-i*17}h38v-3h-38z" fill="#c4b594"/><path d="M-12 ${-i*17}v-9q3-4 6 0v9zM-3 ${-i*17}v-9q3-4 6 0v9zM7 ${-i*17}v-9q3-4 6 0v9z" fill="#8c8064"/>`).join('')}<path d="M-12-102h24v-14h-24z" fill="#fff8ea"/><path d="M-13-116h26v-3h-26z" fill="#c4b594"/></g>`,
opera:`<path d="M-78-10H78V0H-78z" fill="#c9a27c"/>${[[-52,1],[-22,1.3],[14,1.150],[46,.85]].map(([x,s])=>`<g transform="translate(${x} -10) scale(${s})"><path d="M-22 0Q-20-44 18-56 20-20 14 0z" fill="#fffdf6"/><path d="M18-56Q20-20 14 0H2Q12-24 18-56z" fill="#c9d3df"/></g>`).join('')}`,
moai:`<path d="M-14 0v-22q-8-8-6-30l3-22q14-10 30 0l5 16-4 4 7 14-8 3 1 8-5 7 1 22z" fill="#8d95a0"/><path d="M3-78q8 1 10 4l5 16-4 4 7 14-8 3 1 8-5 7 1 22H-2q8-40 5-78z" fill="#656d79"/><path d="M-14-60h22v5h-22z" fill="#4d5561"/><path d="M-20-76q17-14 34 0l1-10q-18-10-36 0z" fill="#b3471f"/>`,
kremlin:`<path d="M-40-34h80V0h-80z" fill="#c8452a"/>${[[-30,.8,'#1f8f7c'],[0,1.250,'#ffc93c'],[30,.8,'#1668b8']].map(([x,s,c])=>`<g transform="translate(${x} -34) scale(${s})"><path d="M-9 4v-34H9V4z" fill="#fff1dc"/><path d="M2 4v-34h7V4z" fill="#d9bf9c"/><path d="M-11-30c-6-18 6-22 11-36 5 14 17 18 11 36z" fill="${c}"/><path d="M-8-30c0-14 5-20 8-36 3 16 8 22 8 36" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/><path d="M-1-76h2v12h-2zM-4-72h8v2h-8z" fill="#c9962f"/></g>`).join('')}<path d="M-8 0v-14q8-9 16 0V0z" fill="#6e1f10"/>`,
liberty:`<path d="M-17-40h34V0h-34z" fill="#d8c5a0"/><path d="M4-40h13V0H4z" fill="#ac9468"/><path d="M-11-40q3-50 6-62H6q4 20 7 62z" fill="#5fae9a"/><path d="M1-102h5q4 20 7 62H3z" fill="#3b8472"/><path d="M4-98l13-34 5 2L11-88z" fill="#5fae9a"/><path d="M15-132h10l-2-6h-6z" fill="#c9962f"/><path d="M20-152q7 9 0 14-7-5 0-14z" fill="#ffc93c"/><circle cy="-109" r="7" fill="#5fae9a"/><path d="M-10-113l-3-8M-5-116l-3-10M0-117v-10M5-116l3-9" stroke="#5fae9a" stroke-width="2.500"/><path d="M-14-86h9v14h-9z" fill="#3b8472"/>`,
palm:`<path d="M-2 0q-3-28 5-46l4 2Q2-24 4 0z" fill="#8f5a26"/><path d="M5-46q-18-16-28 2 14-8 28-2zM5-46q-10-22-26-18 16 4 26 18zM5-46q2-20 20-20-12 6-20 20zM5-46q18-10 26 6-12-8-26-6zM5-46q14 4 14 20-6-14-14-20z" fill="#2d8b4e"/>`,
pine:`<path d="M-2 0h4v-9h-4z" fill="#6b4423"/><path d="M-13-7L0-32 13-7zM-10-22L0-44l10 22z" fill="#22764a"/><path d="M0-32L13-7H3zM0-44l10 22H3z" fill="#155636"/>`
};
const at=(k,x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${L[k]}</g>`;

$('#ground').innerHTML=`<svg viewBox="0 0 1600 600" preserveAspectRatio="xMidYMax slice"><defs>
<linearGradient id="sea" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#7ed3e6"/><stop offset="1" stop-color="#2a93cf"/></linearGradient>
<linearGradient id="g1" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#8fcf6d"/><stop offset="1" stop-color="#4ba35a"/></linearGradient>
<linearGradient id="g2" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#53b065"/><stop offset="1" stop-color="#1c6b4a"/></linearGradient></defs>
<path d="M0 285h1600v315H0z" fill="url(#sea)"/>
<g stroke="#fff" stroke-width="2.500" stroke-linecap="round" opacity=".7"><path d="M60 306h50M330 300h36M690 298h44M890 302h30M1120 300h60M1490 304h50"/></g>
<path d="M-10 330Q90 268 230 292T470 300q70 4 110 30z" fill="#b9e08a"/><path d="M1010 330q90-54 220-36t380-6v60z" fill="#b9e08a"/>
${at('moai',90,292,.62)}${at('moai',128,290,.5)}${at('kremlin',300,300,.8)}${at('opera',430,309,.62)}${at('taj',1150,306,.82)}${at('liberty',1330,298,.8)}${at('pisa',1450,298,.85)}
<g transform="translate(800 306)"><path d="M-26 0h52l-8 12h-36z" fill="#d93a1a"/><path d="M-1-2v-38l24 34zM-4-2v-32l-18 28z" fill="#fff"/></g>
<path d="M0 372Q170 296 380 330t330 20q100-6 180-10 230-46 390-16t320 0v300H0z" fill="url(#g1)"/>
<path d="M600 352q200-26 390-14 40 30-30 60-190 22-330 0-70-26-30-46z" fill="#f4d58b"/>
${at('pyramids',905,372,.66)}${at('palm',818,374,.7)}${at('palm',800,378,.5)}${at('ben',582,352,.74)}${at('eiffel',655,362,.98)}${at('torii',1006,346,.74)}${at('mill',235,336,.95)}
${[30,62,350,384,416,1210,1246,1390,1430,1540].map((x,i)=>at('pine',x,340+(i%3)*9,.8+(i%2)*.2)).join('')}
<path d="M0 430q200-60 420-26t420-8q220-34 420-2t340-6v220H0z" fill="url(#g2)"/>
<path d="M560 600q40-90 150-120t120-84q30 50-40 92t-70 112z" fill="#f4d58b" opacity=".85"/>
${[590,1010,470,1120].map((x,i)=>at('pine',x,428+(i%2)*12,1.050)).join('')}
<g>${Array.from({length:34},()=>{const x=R(1600),y=R(585,455);return `<circle cx="${x|0}" cy="${y|0}" r="3" fill="${['#fff','#ffc93c','#ff8d6b'][R(3)|0]}"/>`}).join('')}</g></svg>`;

$('#peaks').innerHTML=`<svg viewBox="0 0 1600 600" preserveAspectRatio="xMidYMax slice"><path d="M0 600V420l150-120 90 70 160-190 130 150 90-70 140 130 160-240 150 200 110-90 170 150 120-110 130 90v210z" fill="#8fc3dc"/>
<path d="M400 180l130 150-60 30-40-60-20 40zM920 150l150 200-80 10-40-80-26 50zM150 300l90 70-60 10zM1180 260l170 150-110-10-30-50z" fill="#6aa7c8"/>
<path d="M400 180l46 53-20 12-22-12-18 22-22-14zM920 150l52 70-24 12-26-18-18 26-26-12zM150 300l30 24-20 8-16-8-22 8zM1180 260l38 34-24 6-20-10-18 6z" fill="#fff"/></svg>`;

const bird=`<svg viewBox="0 0 90 40" width="90" fill="none" stroke="#17365f" stroke-width="3" stroke-linecap="round"><path d="M4 16q9-9 14 0 6-9 14 0M36 8q8-8 12 0 5-8 12 0M38 30q8-8 12 0 5-8 12 0M68 20q8-8 11 0 5-8 9 0"/></svg>`;
const plane=`<svg viewBox="0 0 260 70" width="240"><path d="M0 38h112" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-dasharray="26 9" opacity=".7"/><path d="M130 34l-14-24h13l18 21h64q26 2 34 11-8 9-34 9h-62q-22-2-31-12z" fill="#fff"/><path d="M134 44q50 6 109 0-10 7-32 7h-62q-10-1-15-7z" fill="#c3d6e6"/><path d="M168 42h24l-32 26h-11z" fill="#d93a1a"/><path d="M174 31h20l-17-19h-9z" fill="#a52509"/><path d="M116 10h13l10 12h-16z" fill="#d93a1a"/><g fill="#1668b8"><circle cx="160" cy="38" r="2.500"/><circle cx="170" cy="38" r="2.500"/><circle cx="196" cy="38" r="2.500"/><circle cx="206" cy="38" r="2.500"/><path d="M222 34h10l6 5h-16z"/></g></svg>`;
const sat=`<svg viewBox="0 0 200 90" width="150"><g fill="#2c6fd1" stroke="#a9c9f5" stroke-width="2"><path d="M4 28h56v34H4zM140 28h56v34h-56zM23 28v34M42 28v34M159 28v34M178 28v34M4 45h56M140 45h56"/></g><path d="M60 42h80v6H60z" fill="#8b98ad"/><path d="M80 22h40v46H80z" fill="#e6ebf2"/><path d="M104 22h16v46h-16z" fill="#a4b0c3"/><path d="M84 68h32l-16 17z" fill="#ffc93c"/><path d="M99 8h2v14h-2z" fill="#e6ebf2"/><circle class="tw" cx="100" cy="7" r="4" fill="#ff5a3c"/></svg>`;
const wx=`<svg viewBox="0 0 60 130" width="46"><path d="M30 4c20 0 26 18 24 32-2 16-14 24-20 30h-8C20 60 8 52 6 36 4 22 10 4 30 4z" fill="#f5f7fa"/><path d="M36 5c15 4 20 18 18 31-2 16-14 24-20 30h-3c10-16 16-38 5-61z" fill="#b9c6d6"/><path d="M30 66v44" stroke="#dfe7f0" stroke-width="1.500"/><path d="M21 108h18v16H21z" fill="#d93a1a"/></svg>`;
const kite=`<svg viewBox="0 0 80 150" width="58"><path d="M40 4l30 38-30 48L10 42z" fill="#ffc93c"/><path d="M40 4l30 38-30 48z" fill="#d93a1a"/><path d="M10 42h60M40 4v86" stroke="#fff" stroke-width="2"/><path d="M40 90q-22 16 0 30t-6 28" fill="none" stroke="#17365f" stroke-width="2"/><path d="M27 102l-9-5v11zM27 102l9-5v11zM46 124l-9-5v11zM46 124l9-5v11z" fill="#fff"/></svg>`;
let a='';
[[4,54,150,40],[70,60,120,52],[-12,78,190,60],[62,106,210,48],[12,118,130,44],[80,128,150,56],[-6,148,230,62],[52,168,170,50],[24,196,120,46],[76,214,200,58]].forEach(([x,b,w,d],i)=>a+=put(cloud(w,i>6?'#eef7ff':'#fff',i>6?'#a9cdec':'#cfe9f5'),x+'%',b,'drift',`animation-duration:${d/2}s;animation-delay:-${i*5}s;opacity:${i>7?.8:1}`));
a+=put(bird,'16%',68,'drift','animation-duration:17s')+put(kite,'83%',70,'drift','animation-duration:9s;scale:.9');
a+=put(plane,0,140,'cross','animation-duration:26s;animation-delay:-9s')+put(wx,'14%',268,'drift','animation-duration:22s');
a+=put(bird,'70%',106,'drift','animation-duration:21s;animation-delay:-4s')+put(sat,0,452,'cross','animation-duration:44s;animation-delay:-14s');
a+=put(`<svg viewBox="0 0 400 220" preserveAspectRatio="none" style="width:100vw;height:75vh;opacity:.65"><defs><linearGradient id="au" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#38e0b0" stop-opacity="0"/><stop offset=".55" stop-color="#4cf0b4" stop-opacity=".5"/><stop offset="1" stop-color="#4cf0b4" stop-opacity="0"/></linearGradient></defs><path d="M0 60Q60 10 130 50T260 40 400 20V120Q330 170 260 130T120 160 0 140z" fill="url(#au)"/><path d="M0 110Q90 70 170 110T330 80l70 20v70Q320 210 240 170T90 200 0 190z" fill="url(#au)" opacity=".6"/></svg>`,0,352);
for(const [x,y,l] of [[74,372,90],[22,398,70],[86,418,110]])a+=put(`<svg viewBox="0 0 100 60" width="${l}"><defs><linearGradient id="me"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><path d="M4 54L98 2 8 58z" fill="url(#me)"/><circle cx="7" cy="55" r="4" fill="#fff"/></svg>`,x+'%',y);
/* milestones sit level with the balloon at their true altitude */
window.toP=km=>Math.pow(Math.min(km,105)/105,.7);
[[.83,'Burj Khalifa, 828 m'],[8.850,'Top of Everest, 8.8 km'],[18,'Concorde cruised here, 18 km'],[25,'Ozone layer, about 25 km'],[39,'Felix Baumgartner jumped, 39 km'],[60,'Meteors start to burn out, about 60 km'],[80,'Highest clouds, about 80 km'],[100,'Edge of space, 100 km']].forEach(([k,t])=>a+=`<div class="mark" style="bottom:${toP(k)*500+66}vh"><span>${t}</span></div>`);
$('#air').innerHTML=a;
let s='';for(let i=0;i<150;i++){const z=R(3.200,1);s+=`<i class="star${i%6?'':' tw'}" style="left:${R(100).toFixed(1)}%;bottom:${(600-Math.pow(R(),1.500)*270).toFixed(1)}vh;width:${z.toFixed(1)}px;height:${z.toFixed(1)}px;animation-delay:-${R(3).toFixed(1)}s"></i>`}
$('#stars').innerHTML=s;
$('#space').innerHTML=put(`<svg viewBox="0 0 120 120" width="118"><circle cx="60" cy="60" r="54" fill="#f4efdc"/><path d="M78 9a54 54 0 0 1 0 102 70 70 0 0 0 0-102z" fill="#c4bda6"/><g fill="#d8d1ba"><circle cx="42" cy="42" r="11"/><circle cx="66" cy="74" r="14"/><circle cx="34" cy="80" r="6"/><circle cx="68" cy="30" r="5"/></g></svg>`,'7%',76)
+put(`<svg viewBox="0 0 160 90" width="120"><ellipse cx="80" cy="45" rx="76" ry="15" fill="none" stroke="#ffe3a8" stroke-width="7" transform="rotate(-14 80 45)"/><circle cx="80" cy="45" r="30" fill="#ee9a4d"/><path d="M92 18a30 30 0 0 1-8 57 44 44 0 0 0 8-57z" fill="#b8622a"/><path d="M52 38q28 8 57 0M51 51q28 8 58 0" stroke="#ffd08a" stroke-width="4" fill="none"/><path d="M7 63Q60 66 153 26" fill="none" stroke="#ffe3a8" stroke-width="7"/></svg>`,'66%',82)
;
$('#earth').innerHTML=`<svg viewBox="0 0 1600 500" preserveAspectRatio="xMidYMax slice" style="bottom:-6vh;left:50%;transform:translateX(-50%);width:max(100vw,130vh);height:44vh"><defs><radialGradient id="eg" cx=".5" cy=".1" r=".6"><stop offset="0" stop-color="#46b3ea"/><stop offset="1" stop-color="#0f4b91"/></radialGradient><clipPath id="ec"><circle cx="800" cy="1010" r="900"/></clipPath></defs><circle cx="800" cy="1010" r="930" fill="#5cc3e8" opacity=".22"/><circle cx="800" cy="1010" r="912" fill="#8fdcf5" opacity=".4"/><circle cx="800" cy="1010" r="900" fill="url(#eg)"/><g clip-path="url(#ec)"><path transform="translate(-100 110) scale(9)" d="${GLOBE_AM}" fill="#7cc27a"/><g fill="none" stroke="#fff" stroke-width="22" stroke-linecap="round" opacity=".65"><path d="M330 330q120-50 260-20M620 210q150 30 300-10M1000 300q140 40 280 0M760 390q90 30 190 6"/></g></g></svg>`;
$('#balloon').innerHTML=balloonArt();
window.topicArt={mix:`<svg viewBox="0 0 400 100" preserveAspectRatio="xMidYMax slice"><path d="M0 0h400v100H0z" fill="#4db4e6"/><path d="M0 100V70q100-30 200-6t200-8v44z" fill="#4ba35a"/>${at('eiffel',70,84,.45)}${at('pyramids',210,86,.5)}${at('torii',310,84,.6)}</svg>`,
countries:`<svg viewBox="380 60 260 130" preserveAspectRatio="xMidYMid slice"><path d="M300 0h500v300H300z" fill="#1668b8"/>${SHAPES.map((s,i)=>`<path d="${s[1]}" fill="${['#ffc93c','#fffdf6','#ff8d6b','#8fcf6d'][i%4]}"/>`).join('')}</svg>`,
cities:`<svg viewBox="0 0 200 100" preserveAspectRatio="xMidYMax slice"><path d="M0 0h200v100H0z" fill="#ffd9a0"/><g fill="#f08a5c"><path d="M0 100V60h22v40zM60 100V48h26v52zM140 100V56h30v44z"/></g>${at('ben',48,100,.5)}${at('kremlin',112,100,.75)}${at('pisa',176,100,.6)}</svg>`,
nature:`<svg viewBox="0 0 200 100" preserveAspectRatio="xMidYMax slice"><path d="M0 0h200v100H0z" fill="#a5dcea"/><path d="M10 100L80 18l70 82z" fill="#5b93b8"/><path d="M80 18l70 82H100z" fill="#3d739a"/><path d="M80 18l20 24-10 6-10-6-9 7-9-9z" fill="#fff"/><path d="M0 100V84q100-22 200 0v16z" fill="#2d8b4e"/>${at('pine',150,90,.9)}${at('pine',172,94,.7)}${at('pine',22,92,.8)}</svg>`,
places:`<svg viewBox="0 0 200 100" preserveAspectRatio="xMidYMax slice"><path d="M0 0h200v100H0z" fill="#7ed3e6"/><path d="M0 82h200v18H0z" fill="#2a93cf"/><path d="M50 92q50-28 104 0z" fill="#f4d58b"/>${at('palm',90,84,1.200)}${at('palm',112,85,.9)}${at('moai',136,88,.5)}</svg>`};
}
