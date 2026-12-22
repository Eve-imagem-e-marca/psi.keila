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
if(calmo)return;var r=b.getBoundingClientRect(),d=Math.max(r.width,r.height)*2,o=document.createElement("span");o.className="onda";o.style.cssText="width:"+d+"px;height:"+d+"px;left:"+(e.clientX-r.left-d/2)+"px;top:"+(e.clientY-r.top-d/2)+"px";b.appendChild(o);setTimeout(function(){o.remove()},650)},{passive:true});
if(!calmo&&"IntersectionObserver"in window){var els=document.querySelectorAll(".temas>details,.grade>.serv,.faixa .btn,.hm button");
var io=new IntersectionObserver(function(es){var n=0;es.forEach(function(e){if(!e.isIntersecting)return;var t=e.target;io.unobserve(t);setTimeout(function(){t.classList.add("visto");setTimeout(function(){t.classList.remove("passo","visto")},700)},n++*80)})});
els.forEach(function(x){x.classList.add("passo");io.observe(x)})}
var h=document.getElementById("hres"),hu=document.getElementById("humor");
if(hu)hu.addEventListener("click",function(e){if(!e.target.closest("button"))return;setTimeout(function(){h.scrollIntoView({behavior:calmo?"auto":"smooth",block:"nearest"})},60)});
})();
