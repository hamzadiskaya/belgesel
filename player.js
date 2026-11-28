// Ortak oynatıcı arayüzü: dokununca kontroller, ileri sarma çubuğu, durdur, tam ekran.
// Sayfa önce window.PL = {dur, t(), seek(t), play(), pause(), paused(), key} tanımlar.
(function(){
const PL=window.PL;
const css=`
html,body{margin:0!important;padding:0!important;height:100%;background:#000!important;overflow:hidden;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}
#stage{position:fixed!important;inset:0!important;margin:auto!important;width:min(100vw,calc(100dvh*16/9))!important;height:min(100dvh,calc(100vw*9/16))!important;aspect-ratio:auto!important;max-width:none!important;border:0!important;border-radius:0!important;background:#000}
#stage>svg,#stage svg:first-child{display:block;width:100%;height:100%}
#stage.paused *{animation-play-state:paused!important}
#pc{position:fixed;inset:0;z-index:50;font-family:'Baloo 2',system-ui,sans-serif;color:#fff}
#pc .sh{position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,.65),rgba(0,0,0,0) 40%,rgba(0,0,0,0) 75%,rgba(0,0,0,.45));opacity:0;transition:opacity .25s;pointer-events:none}
#pc .c{opacity:0;pointer-events:none;transition:opacity .25s}
#pc.show .sh,#pc.show .c{opacity:1;pointer-events:auto}
#pc button,#pc a{font:inherit;color:#fff;background:none;border:0;cursor:pointer;display:grid;place-items:center;text-decoration:none}
#pc .big{position:absolute;left:50%;top:50%;width:92px;height:92px;margin:-46px 0 0 -46px;border-radius:50%;background:rgba(0,0,0,.55)}
#pc .big svg{width:46px;height:46px}
#pc .back{position:absolute;top:max(12px,env(safe-area-inset-top));left:max(12px,env(safe-area-inset-left));height:44px;padding:0 16px;border-radius:22px;background:rgba(0,0,0,.55);font-weight:800;font-size:18px}
#pc .bar{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:center;gap:12px;padding:10px max(16px,env(safe-area-inset-right)) max(12px,env(safe-area-inset-bottom)) max(16px,env(safe-area-inset-left))}
#pc .tm{font-size:16px;font-weight:700;font-variant-numeric:tabular-nums;white-space:nowrap;min-width:92px}
#pc input{flex:1;height:44px;accent-color:#ffd34d;margin:0}
#pc .fs{width:44px;height:44px}#pc .fs svg,#pc .pp svg{width:30px;height:30px}#pc .pp{width:44px;height:44px}
#pc .toast{position:absolute;left:50%;top:22%;transform:translateX(-50%);background:rgba(0,0,0,.75);padding:10px 18px;border-radius:14px;font-size:18px;font-weight:700;opacity:0;transition:opacity .3s;pointer-events:none;text-align:center}
#pc .toast.on{opacity:1}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const I={play:'<svg viewBox="0 0 24 24"><path d="M7 4l14 8-14 8z" fill="#fff"/></svg>',pause:'<svg viewBox="0 0 24 24"><rect x="5" y="4" width="5" height="16" rx="1" fill="#fff"/><rect x="14" y="4" width="5" height="16" rx="1" fill="#fff"/></svg>',
 fs:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
 ex:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>'};
const pc=document.createElement('div');pc.id='pc';pc.className='show';
pc.innerHTML=`<div class="sh"></div><a class="back c" href="${PL.home||'../'}">← Belgeseller</a><button class="big c" aria-label="Oynat">${I.play}</button>
<div class="bar c"><button class="pp" aria-label="Oynat">${I.play}</button><input type="range" min="0" max="1000" value="0" aria-label="Zaman"><span class="tm">0:00 / 0:00</span><button class="fs" aria-label="Tam ekran">${I.fs}</button></div><div class="toast"></div>`;
document.body.appendChild(pc);
const big=pc.querySelector('.big'),pp=pc.querySelector('.pp'),sk=pc.querySelector('input'),tm=pc.querySelector('.tm'),fs=pc.querySelector('.fs'),toast=pc.querySelector('.toast'),stage=document.getElementById('stage');
const f=s=>{s=Math.max(0,s|0);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
let hideT=null,drag=false;
function show(){pc.classList.add('show');clearTimeout(hideT);if(!PL.paused())hideT=setTimeout(()=>pc.classList.remove('show'),3000)}
function sync(){const p=PL.paused();big.innerHTML=pp.innerHTML=p?I.play:I.pause;stage&&stage.classList.toggle('paused',p);if(p){pc.classList.add('show');clearTimeout(hideT)}}
function toggle(){if(PL.paused()){if(PL.t()>=PL.dur-0.5)PL.seek(0);PL.play()}else PL.pause();sync();show()}
pc.addEventListener('click',e=>{if(e.target.closest('button,a,input'))return;if(pc.classList.contains('show')&&!PL.paused()){pc.classList.remove('show');clearTimeout(hideT)}else show()});
big.onclick=toggle;pp.onclick=toggle;
sk.addEventListener('input',()=>{drag=true;const t=sk.value/1000*PL.dur;tm.textContent=f(t)+' / '+f(PL.dur);show()});
sk.addEventListener('change',()=>{PL.seek(sk.value/1000*PL.dur);drag=false;show()});
const fsEl=document.documentElement,canFS=!!(fsEl.requestFullscreen||fsEl.webkitRequestFullscreen);
const isFS=()=>!!(document.fullscreenElement||document.webkitFullscreenElement);
function say(m){toast.textContent=m;toast.classList.add('on');setTimeout(()=>toast.classList.remove('on'),2600)}
fs.onclick=()=>{
 if(canFS){if(isFS())(document.exitFullscreen||document.webkitExitFullscreen).call(document);
  else{const r=(fsEl.requestFullscreen||fsEl.webkitRequestFullscreen).call(fsEl);if(r&&r.then)r.then(()=>{try{screen.orientation.lock('landscape').catch(()=>{})}catch(e){}}).catch(()=>say('Telefonu yan çevir 📱↻'))}}
 else say('Telefonu yan çevir, video ekranı kaplar 📱↻');show()};
document.addEventListener('fullscreenchange',()=>fs.innerHTML=isFS()?I.ex:I.fs);document.addEventListener('webkitfullscreenchange',()=>fs.innerHTML=isFS()?I.ex:I.fs);
document.addEventListener('keydown',e=>{if(e.key===' '){e.preventDefault();toggle()}if(e.key==='ArrowRight')PL.seek(Math.min(PL.dur,PL.t()+10));if(e.key==='ArrowLeft')PL.seek(Math.max(0,PL.t()-10))});
const K='pos-'+(PL.key||location.pathname);
try{const v=parseFloat(localStorage.getItem(K));if(v>2&&v<PL.dur-3)PL.seek(v)}catch(e){}
setInterval(()=>{try{localStorage.setItem(K,PL.t())}catch(e){}},2000);
let wasP=true;
(function loop(){const t=PL.t();if(!drag){sk.value=Math.round(t/PL.dur*1000);tm.textContent=f(t)+' / '+f(PL.dur)}const p=PL.paused();if(p!==wasP){wasP=p;sync()}requestAnimationFrame(loop)})();
sync();
})();
