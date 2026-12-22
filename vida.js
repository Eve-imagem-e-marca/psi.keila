/* movimento e resposta ao toque */
(function(){
var calmo=matchMedia("(prefers-reduced-motion:reduce)").matches;
var css=".btn,.opt,.chip,.hm button,.gt button,.sw,summary{position:relative;overflow:hidden;-webkit-tap-highlight-color:transparent;transition:transform .18s,box-shadow .25s,background-color .25s,border-color .25s}"
+".btn:active,.opt:active,.chip:active,.hm button:active,.gt button:active,.sw:active{transform:scale(.95)}"
+".onda{position:absolute;border-radius:50%;background:rgba(184,151,90,.45);transform:scale(0);animation:onda .6s ease-out forwards;pointer-events:none}"
+"@keyframes onda{to{transform:scale(1);opacity:0}}"
+"@media (hover:hover){.btn:hover,.opt:hover,.hm button:hover{transform:translateY(-2px);box-shadow:0 8px 18px rgba(122,74,31,.14)}}"
+"details[open]>:not(summary){animation:abre .4s ease both}@keyframes abre{from{opacity:0;transform:translateY(-8px)}}"
+"#hres>*{animation:abre .5s ease both}"
+"@media (prefers-reduced-motion:no-preference){"
+""
+".capa::before{background-size:220% 220%!important;animation:mare 9s ease-in-out infinite alternate}@keyframes mare{to{background-position:100% 100%}}"
+".capa .btn.dourado,a.btn:not(.sec):not(.ghost):not(.dourado){background-image:linear-gradient(110deg,transparent 38%,rgba(255,255,255,.35) 50%,transparent 62%);background-size:260% 100%;animation:luz 5s ease-in-out infinite}@keyframes luz{0%{background-position:130% 0}60%,100%{background-position:-60% 0}}"
+"#iasm i{animation:pulsa 2.6s ease-in-out infinite}@keyframes pulsa{50%{transform:scale(1.09)}}"
+".passo{opacity:0;transform:translateY(16px)}.passo.visto{opacity:1;transform:none;transition:opacity .6s,transform .6s}}";
var s=document.createElement("style");s.textContent=css;document.head.appendChild(s);
document.addEventListener("pointerdown",function(e){var b=e.target.closest(".btn,.opt,.chip,.hm button,.gt button,.sw,summary");if(!b)return;
if(navigator.vibrate)try{navigator.vibrate(12)}catch(x){}
if(calmo)return;var r=b.getBoundingClientRect(),d=Math.max(r.width,r.height)*2,o=document.createElement("span");o.className="onda";o.style.cssText="width:"+d+"px;height:"+d+"px;left:"+(e.clientX-r.left-d/2)+"px;top:"+(e.clientY-r.top-d/2)+"px";b.appendChild(o);setTimeout(function(){o.remove()},650)},{passive:true});
if(!calmo&&"IntersectionObserver"in window){var els=document.querySelectorAll(".temas>details,.grade>.serv,.faixa .btn,.hm button");
var io=new IntersectionObserver(function(es){var n=0;es.forEach(function(e){if(!e.isIntersecting)return;var t=e.target;io.unobserve(t);setTimeout(function(){t.classList.add("visto");setTimeout(function(){t.classList.remove("passo","visto")},700)},n++*80)})});
els.forEach(function(x){x.classList.add("passo");io.observe(x)})}
var h=document.getElementById("hres"),hu=document.getElementById("humor");
if(hu)hu.addEventListener("click",function(e){if(!e.target.closest("button"))return;setTimeout(function(){h.scrollIntoView({behavior:calmo?"auto":"smooth",block:"nearest"})},60)});
})();

/* barulhinho nos botões + silenciar */
(function(){
var K="keila_mudo",mudo=false,AC;
try{mudo=localStorage.getItem(K)==="1"}catch(e){}
function toque(){try{mudo=localStorage.getItem(K)==="1"}catch(e){}if(mudo)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();AC.resume();var t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type="sine";o.frequency.setValueAtTime(880,t);o.frequency.exponentialRampToValueAtTime(520,t+.09);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.12,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+.12);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+.13)}catch(e){}}
var b=document.createElement("button");b.type="button";b.id="mudo";
var alvo=document.querySelector("header.topo");
b.style.cssText=(alvo?"position:absolute;top:10px;right:12px;":"position:fixed;top:10px;right:10px;")+"z-index:9001;width:44px;height:44px;padding:0;border-radius:50%;border:1px solid #B8975A;background:#fff;color:#7A4A1F;cursor:pointer;display:flex;align-items:center;justify-content:center";
function pinta(){b.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/>'+(mudo?'<path d="M16 9.5l5 5M21 9.5l-5 5"/>':'<path d="M15.5 9a4.5 4.5 0 010 6M18.5 6.5a8 8 0 010 11"/>')+'</svg>';b.setAttribute("aria-label",mudo?"Ligar o som":"Silenciar");b.setAttribute("aria-pressed",mudo)}
b.onclick=function(){mudo=!mudo;try{localStorage.setItem(K,mudo?"1":"0")}catch(e){}pinta();if(mudo){window.dispatchEvent(new Event("calar"));var s=document.querySelector('#sons [data-s="off"]');if(s)s.click()}else toque()};
pinta();(alvo||document.body).appendChild(b);
document.addEventListener("click",function(e){var x=e.target.closest("a,button,summary");if(x&&x!==b)toque()},true);
})();
