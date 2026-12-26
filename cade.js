// The Cade surprise: balloon, rocket, black hole, then a porthole floating in space.
{
const R=(a,b)=>a+Math.random()*(b-a),egg=document.querySelector('#egg');
const rocket=`<svg viewBox="0 0 120 230"><g class="jet"><path d="M42 168q18 90 18 60 0 30 18-60z" fill="#ff8a1f"/><path d="M50 168q10 60 10 40 0 20 10-40z" fill="#fff2a8"/></g>
<path d="M30 105L6 160l4 22 28-18zM90 105l24 55-4 22-28-18z" fill="#d93a1a"/><path d="M90 105l24 55-4 22-28-18z" fill="#a52509"/>
<path d="M60 4c34 32 38 100 24 160H36C22 104 26 36 60 4z" fill="#fffdf6"/><path d="M60 4c34 32 38 100 24 160H66C80 104 82 44 60 4z" fill="#cfd8e6"/>
<path d="M60 4c14 13 23 31 27 50H33C37 35 46 17 60 4z" fill="#d93a1a"/><path d="M60 4c14 13 23 31 27 50H74C72 34 68 17 60 4z" fill="#a52509"/>
<circle cx="60" cy="88" r="21" fill="#ffc93c"/><circle cx="60" cy="88" r="16" fill="#2694da"/><path d="M49 80l5-9 5 6h2l5-6 5 9q3 16-11 21-14-5-11-21z" fill="#f08a3c"/><path d="M50 90q6 0 10 7 4-7 10-7-2 9-10 11-8-2-10-11z" fill="#fff4e0"/><circle cx="55" cy="86" r="2" fill="#22160f"/><circle cx="65" cy="86" r="2" fill="#22160f"/>
<path d="M38 164h44l-5 10H43z" fill="#4a5568"/><path d="M33 128h54v9H34z" fill="#1668b8"/></svg>`;
const hole=`<svg viewBox="0 0 400 400"><defs><radialGradient id="hg"><stop offset=".3" stop-color="#000"/><stop offset=".42" stop-color="#fff3c4"/><stop offset=".55" stop-color="#ff9f1c"/><stop offset=".78" stop-color="#d61f7a" stop-opacity=".55"/><stop offset="1" stop-color="#5b1fb0" stop-opacity="0"/></radialGradient></defs>
<g class="swirl"><circle cx="200" cy="200" r="198" fill="url(#hg)"/><g fill="none" stroke="#fff" stroke-linecap="round" opacity=".75">${[0,72,144,216,288].map(a=>`<path transform="rotate(${a} 200 200)" stroke-width="3" d="M200 118q75 6 84 80t-56 128"/>`).join('')}</g></g><circle cx="200" cy="200" r="66" fill="#000"/><circle cx="200" cy="200" r="68" fill="none" stroke="#fff3c4" stroke-width="4"/></svg>`;
const star=(c)=>`<svg viewBox="0 0 40 40"><path d="M20 2l5.500 12 13 1.500-9.700 8.800L31.500 37 20 30.500 8.500 37l2.700-12.700L1.500 15.500l13-1.500z" fill="${c}"/></svg>`;
window.cadeShow=(box,still,done)=>{
  const ring=Array.from({length:12},(_,i)=>{const a=i/12*Math.PI*2;return `<i style="left:${50+Math.cos(a)*62}%;top:${50+Math.sin(a)*62}%;--s:${i%2?26:40}px;--w:${-i*.25}s">${star(['#ffc93c','#fff','#ff8ac2','#7cd4ff'][i%4])}</i>`}).join('');
  egg.innerHTML=`<div class="dark"></div><div class="dots">${Array.from({length:90},()=>`<b style="left:${R(0,100)}%;top:${R(0,100)}%;--z:${R(1,3.2)}px;--w:${-R(0,3)}s"></b>`).join('')}</div>
  <div class="streaks">${Array.from({length:26},()=>`<b style="left:${R(0,100)}%;--w:${R(1.2,2.9)}s"></b>`).join('')}</div>
  <div class="hole">${hole}</div>
  <div class="morph" style="left:${box.left}px;top:${box.top}px;width:${box.width}px;height:${box.height}px;--dy:${innerHeight*.3-(box.top+box.height/2)}px"><div class="was">${balloonArt('cade')}</div><div class="puff"></div><div class="ship">${rocket}</div></div>
  <div class="flash"></div>
  <div class="finale"><div class="sign"><span>Unlucky toblerone</span></div><div class="port"><div class="orbit">${ring}</div><img src="cade.jpg" alt="Cade, looking unimpressed"></div><button class="go" id="egg-back">Back to Earth</button></div>`;
  egg.classList.toggle('still',still);egg.hidden=false;document.body.classList.add('egging');
  const b=egg.querySelector('#egg-back'),t=setTimeout(()=>b.focus({preventScroll:true}),still?50:6200);
  b.onclick=()=>{clearTimeout(t);egg.hidden=true;egg.innerHTML='';document.body.classList.remove('egging');done()};
};
}
