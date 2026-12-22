(function(){
var KEY="acess_tam",NIV=[1,1.15,1.3,1.5],i=0;
try{i=parseInt(localStorage.getItem(KEY)||"0",10)||0}catch(e){}
if(i<0||i>=NIV.length)i=0;
function aplica(){if(!document.querySelector("header.topo")){document.body.style.zoom=NIV[i];return}[].forEach.call(document.body.children,function(c){if(!c.matches("header.topo,script,style"))c.style.zoom=NIV[i]})}
function el(t,txt,lb,css){var b=document.createElement(t);b.type="button";b.textContent=txt;b.setAttribute("aria-label",lb);b.style.cssText="min-width:52px;min-height:52px;padding:0 14px;border-radius:99px;border:2px solid #8A5524;background:#fff;color:#8A5524;font:600 18px system-ui,sans-serif;cursor:pointer;box-shadow:0 2px 8px rgba(138,85,36,.25)"+(css||"");return b}
var box=document.createElement("div");
box.style.cssText="position:fixed;right:12px;bottom:12px;z-index:9000;display:flex;gap:8px";
var a=el("button","A+","Aumentar as letras");
a.onclick=function(){i=(i+1)%NIV.length;try{localStorage.setItem(KEY,String(i))}catch(e){}aplica()};
var o=el("button","\u266A Sons","Ligar os sons de natureza");
var AC,M,tm,on=false,vol=.4;
try{var sv=parseFloat(localStorage.getItem("acess_vol"));if(sv>=0&&sv<=1)vol=sv}catch(e){}
var barra;function ganho(){return vol*.9}
function volume(v){vol=Math.max(0,Math.min(1,Math.round(v*10)/10));try{localStorage.setItem("acess_vol",String(vol))}catch(e){}if(barra)barra.value=vol*100;if(AC&&M){M.gain.cancelScheduledValues(AC.currentTime);M.gain.setValueAtTime(ganho(),AC.currentTime)}}
function ruido(B,tipo,f,q,g,lfo){var s=AC.createBufferSource();s.buffer=B;s.loop=true;var x=AC.createBiquadFilter();x.type=tipo;x.frequency.value=f;x.Q.value=q;var v=AC.createGain();v.gain.value=g;s.connect(x);x.connect(v);v.connect(M);s.start();if(lfo){var l=AC.createOscillator(),d=AC.createGain();l.frequency.value=lfo;d.gain.value=g*.6;l.connect(d);d.connect(v.gain);l.start()}}
function passaro(){if(!on)return;var t=AC.currentTime,base=2200+Math.random()*1800,n=2+Math.floor(Math.random()*4);for(var k=0;k<n;k++){var os=AC.createOscillator(),g=AC.createGain(),ini=t+k*.16;os.frequency.setValueAtTime(base,ini);os.frequency.exponentialRampToValueAtTime(base*(1.15+Math.random()*.35),ini+.07);os.frequency.exponentialRampToValueAtTime(base*.9,ini+.12);g.gain.setValueAtTime(0,ini);g.gain.linearRampToValueAtTime(.06,ini+.02);g.gain.exponentialRampToValueAtTime(.0001,ini+.13);os.connect(g);g.connect(M);os.start(ini);os.stop(ini+.15)}tm=setTimeout(passaro,1200+Math.random()*3200)}
function liga(){try{if(navigator.audioSession)navigator.audioSession.type="playback";AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return}
AC.resume();M=AC.createGain();M.gain.value=0;M.connect(AC.destination);var B=AC.createBuffer(1,AC.sampleRate*4,AC.sampleRate),d=B.getChannelData(0);for(var k=0;k<d.length;k++)d[k]=Math.random()*2-1;
ruido(B,"lowpass",420,1,.22,.09);ruido(B,"bandpass",2400,.4,.07,.13);M.gain.linearRampToValueAtTime(ganho(),AC.currentTime+1.5);on=true;passaro();pinta()}
function parar(){on=false;clearTimeout(tm);if(AC){try{AC.close()}catch(e){}AC=null}pinta()}
function pinta(){o.textContent=on?"\u275A\u275A Pausar":"\u266A Sons";o.setAttribute("aria-label",on?"Pausar os sons de natureza":"Ligar os sons de natureza")}
o.onclick=function(){on?parar():liga()};
box.appendChild(a);box.appendChild(o);
function mini(t,lb,f){var b=el("button",t,lb);b.style.cssText+=";min-width:36px;min-height:36px;padding:0 8px;font-size:15px";b.onclick=f;return b}
function topo(h){var l=document.createElement("div");l.setAttribute("role","group");l.setAttribute("aria-label","Som e tamanho da letra");
l.style.cssText="display:flex;align-items:center;gap:10px;width:100%;max-width:620px;margin:0 auto;padding:4px 14px 12px;box-sizing:border-box";
o.style.cssText+=";min-height:36px;padding:0 10px;font-size:13px;flex:none";
barra=document.createElement("input");barra.type="range";barra.min=0;barra.max=100;barra.step=10;barra.value=vol*100;barra.setAttribute("aria-label","Volume");
barra.style.cssText="flex:1;min-width:40px;accent-color:#8A5524";barra.oninput=function(){volume(barra.value/100)};
function letra(p){i=Math.max(0,Math.min(NIV.length-1,i+p));try{localStorage.setItem(KEY,String(i))}catch(e){}aplica()}
[o,mini("\u2212","Diminuir o volume",function(){volume(vol-.1)}),barra,mini("+","Aumentar o volume",function(){volume(vol+.1)}),mini("A\u2212","Diminuir as letras",function(){letra(-1)}),mini("A+","Aumentar as letras",function(){letra(1)})].forEach(function(x){l.appendChild(x)});
h.appendChild(l);l.id="ajustes";l.style.display="none";
var k=el("button","\u266A Aa","Som e tamanho da letra");k.setAttribute("aria-expanded","false");k.setAttribute("aria-controls","ajustes");
[["position","absolute"],["top","10px"],["right","10px"],["background","transparent"],["border","0"],["box-shadow","none"],["outline","0"],["min-height","32px"],["min-width","44px"],["width","auto"],["padding","0 6px"],["margin","0"],["font-size","13px"],["font-weight","400"],["color","#8A5524"]].forEach(function(p){k.style.setProperty(p[0],p[1],"important")});
k.onclick=function(){var ab=l.style.display==="none";l.style.display=ab?"flex":"none";k.setAttribute("aria-expanded",String(ab))};h.appendChild(k)}
function ini(){var h=document.querySelector("header.topo");if(h)topo(h);else document.body.appendChild(box);aplica()}
if(document.body)ini();else document.addEventListener("DOMContentLoaded",ini);
var CC;document.addEventListener("click",function(e){
if(!vol||!e.target.closest||!e.target.closest("button,summary,a.btn,.opt,.chip,.topo nav a"))return;
try{var A=window.AudioContext||window.webkitAudioContext;if(!A)return;CC=CC||new A();CC.resume();
var t=CC.currentTime,os=CC.createOscillator(),g=CC.createGain();os.type="sine";os.frequency.setValueAtTime(660,t);os.frequency.exponentialRampToValueAtTime(520,t+.09);
g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.09*vol,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+.12);
os.connect(g);g.connect(CC.destination);os.start(t);os.stop(t+.13)}catch(x){}},true);
window.addEventListener("pagehide",parar);window.addEventListener("calar",parar);
})();
