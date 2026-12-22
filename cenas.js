/* cenários de natureza no círculo de respirar */
(function(){
var c=document.getElementById("c");if(!c)return;
var W=520,cv=document.createElement("canvas");cv.width=cv.height=W;cv.setAttribute("aria-hidden","true");c.insertBefore(cv,c.firstChild);
var x=cv.getContext("2d"),cena="off",base={},calmo=matchMedia("(prefers-reduced-motion:reduce)").matches;
function rnd(s){return function(){s=(s*16807)%2147483647;return s/2147483647}}
function grad(g,y0,y1,cs){var l=g.createLinearGradient(0,y0,0,y1);cs.forEach(function(k,i){l.addColorStop(i/(cs.length-1),k)});return l}
function ret(g,f,y,h){g.fillStyle=f;g.fillRect(0,y,W,h)}
function bola(g,px,py,r,cor){var l=g.createRadialGradient(px,py,0,px,py,r);l.addColorStop(0,cor);l.addColorStop(1,cor.replace(/[\d.]+\)$/,"0)"));g.fillStyle=l;g.fillRect(px-r,py-r,2*r,2*r)}
function serra(g,y,a,cor,s){var r=rnd(s),px=-20;g.beginPath();g.moveTo(-20,W);g.lineTo(-20,y);while(px<W+60){var n=px+50+r()*70,h=y-r()*a;g.quadraticCurveTo((px+n)/2,h-a*.35,n,y-r()*a*.4);px=n}g.lineTo(px,W);g.closePath();g.fillStyle=cor;g.fill()}
function copas(g,cx,cy,rx,ry,n,cores,s){var r=rnd(s);for(var i=0;i<n;i++){var a=r()*6.28,d=Math.sqrt(r());g.fillStyle=cores[Math.floor(r()*cores.length)];g.beginPath();g.ellipse(cx+Math.cos(a)*d*rx,cy+Math.sin(a)*d*ry,4+r()*11,3+r()*7,r()*3,0,6.29);g.fill()}}
function pintar(n){var o=document.createElement("canvas");o.width=o.height=W;var g=o.getContext("2d"),r=rnd(7),i;
if(n=="cachoeira"){ret(g,grad(g,0,W,["#cfe8e4","#7fae9c","#1f4a3c"]),0,W);serra(g,210,110,"#5d8a74",3);
g.fillStyle=grad(g,90,420,["#4c6b54","#22372b"]);g.beginPath();g.moveTo(0,120);g.lineTo(150,95);g.lineTo(205,130);g.lineTo(190,420);g.lineTo(0,440);g.fill();g.beginPath();g.moveTo(520,105);g.lineTo(365,90);g.lineTo(312,132);g.lineTo(335,420);g.lineTo(520,450);g.fill();
ret(g,grad(g,390,520,["#8cc7bd","#2b6d6a","#123b3d"]),390,130);
copas(g,70,120,120,55,260,["#1f4d33","#2f6b3f","#4d8a4a","#77a85a"],11);copas(g,455,110,120,60,260,["#1f4d33","#2f6b3f","#4d8a4a","#77a85a"],23);copas(g,20,400,100,60,170,["#163a29","#275a37","#3f7a43"],5);copas(g,505,410,100,65,170,["#163a29","#275a37","#3f7a43"],9)}
else if(n=="mar"){ret(g,grad(g,0,270,["#5b6fa8","#c98b9a","#ffb784","#ffe3b0"]),0,270);bola(g,260,228,150,"rgba(255,236,180,0.9)");g.fillStyle="#fff2cf";g.beginPath();g.arc(260,238,34,0,6.29);g.fill();
for(i=0;i<40;i++){g.fillStyle="rgba(255,215,190,"+(.08+r()*.22)+")";g.beginPath();g.ellipse(r()*W,40+r()*150,30+r()*80,2+r()*6,0,0,6.29);g.fill()}
ret(g,grad(g,268,420,["#d99a86","#4f7f98","#2a5f7d"]),268,160);g.fillStyle=grad(g,400,520,["#e8c59b","#b98e66"]);g.beginPath();g.moveTo(0,452);g.bezierCurveTo(150,405,330,455,520,398);g.lineTo(520,520);g.lineTo(0,520);g.fill()}
else if(n=="musica"){ret(g,grad(g,0,300,["#141d44","#3c3f78","#a56f96","#f6b48d"]),0,300);for(i=0;i<110;i++){g.fillStyle="rgba(255,255,255,"+(r()*.8)+")";g.fillRect(r()*W,r()*180,2,2)}
g.fillStyle="#fdf3d6";g.beginPath();g.arc(372,96,27,0,6.29);g.fill();bola(g,372,96,80,"rgba(253,243,214,0.35)");serra(g,268,130,"#6a5585",31);serra(g,292,80,"#40406a",13);
ret(g,grad(g,296,520,["#d9967f","#4a4a7c","#161d3d"]),296,224);serra(g,520,50,"#10172f",4)}
else{ret(g,grad(g,0,W,["#fff3cf","#cfe0a8","#4f7a45","#1f3d28"]),0,W);bola(g,260,120,230,"rgba(255,250,215,0.95)");serra(g,270,90,"rgba(122,160,104,0.75)",17);
for(i=0;i<16;i++){var px=r()*W;g.fillStyle="rgba(70,100,62,"+(.25+r()*.3)+")";g.fillRect(px,80+r()*80,5+r()*8,330)}
g.fillStyle=grad(g,330,520,["#e9d7a8","#8a7248"]);g.beginPath();g.moveTo(245,335);g.bezierCurveTo(300,390,170,440,120,520);g.lineTo(390,520);g.bezierCurveTo(330,450,330,380,268,335);g.fill();
[[38,30],[96,13],[430,15],[490,30]].forEach(function(t){g.fillStyle="#2c3f24";g.fillRect(t[0]-t[1]/2,60,t[1],420)});
copas(g,50,60,150,110,420,["#2d5a30","#4b7d38","#79a447","#a9c25c"],41);copas(g,480,55,150,115,420,["#2d5a30","#4b7d38","#79a447","#a9c25c"],43);copas(g,40,480,170,75,300,["#1e3f27","#356138","#5d8a3f"],47);copas(g,490,480,170,75,300,["#1e3f27","#356138","#5d8a3f"],53)}
return o}
var P=[],r=rnd(99);for(var i=0;i<150;i++)P.push([r(),r(),r()]);
var FOTOS={off:["Sun_getting_through_fog_in_the_New_Zealand_bush%2C_Bryant_Range.jpg","Michal Klajban"],cachoeira:["Waterfall_in_Russian_Gulch_State_Park.jpg","Frank Schulenburg"],mar:["Sunset%2C_Kuta%2C_Bali%2C_Indonesia%2C_20220825_1755_0879.jpg","Jakub Hałun"],musica:["Water_reflection_of_karst_mountains_at_golden_hour_in_Vang_Vieng_Laos_%28panoramic%29.jpg","Basile Morin"]},fotos={},cred=document.createElement("p");
cred.style.cssText="font:12px/1.4 Poppins,system-ui,sans-serif;color:#5A6076;text-align:center;margin:-16px 0 16px";c.parentNode.insertBefore(cred,c.nextSibling);
function carrega(k){if(fotos[k])return;var im=new Image();fotos[k]=im;im.onload=function(){if(k===cena){credito();quadro(performance.now())}};im.src="https://commons.wikimedia.org/wiki/Special:FilePath/"+FOTOS[k][0]+"?width=1280"}
function pronta(k){var f=fotos[k];return f&&f.complete&&f.naturalWidth>0}
function credito(){cred.innerHTML=pronta(cena)?'Foto: <a target="_blank" rel="noopener" style="color:inherit" href="https://commons.wikimedia.org/wiki/File:'+FOTOS[cena][0]+'">'+FOTOS[cena][1]+'</a> · <a target="_blank" rel="noopener" style="color:inherit" href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · recortada':""}
function quadro(t){t/=1000;
if(pronta(cena)){var f=fotos[cena],z=1.06+(calmo?0:.06*Math.sin(t/7)),e=Math.max(W/f.naturalWidth,W/f.naturalHeight)*z,w=f.naturalWidth*e,h=f.naturalHeight*e;
x.drawImage(f,(W-w)/2+(calmo?0:Math.sin(t/11)*(w-W)*.12),(W-h)/2,w,h);return}x.drawImage(base[cena]||(base[cena]=pintar(cena)),0,0);var i,p,y;
if(cena=="cachoeira"){x.fillStyle=grad(x,125,405,["rgba(235,250,250,.95)","rgba(190,230,230,.9)","rgba(255,255,255,.95)"]);x.beginPath();x.moveTo(210,128);x.lineTo(310,130);x.lineTo(338,405);x.lineTo(184,405);x.fill();
x.lineCap="round";for(i=0;i<110;i++){p=P[i];var k=(p[1]+t*(.55+p[2]*.45))%1;y=128+k*k*270;var px=260+(p[0]-.5)*(96+k*56);x.strokeStyle=i%3?"rgba(255,255,255,.9)":"rgba(120,185,195,.7)";x.lineWidth=1+p[2]*3;x.beginPath();x.moveTo(px,y);x.lineTo(px,y+8+k*26);x.stroke()}
for(i=0;i<16;i++){p=P[i+110];bola(x,190+p[0]*145+Math.sin(t*1.3+i)*9,405+Math.sin(t*2+i*2)*6,22+p[2]*22,"rgba(255,255,255,0.55)")}
x.lineWidth=2;for(i=0;i<5;i++){var f=(t*.3+i/5)%1;x.strokeStyle="rgba(220,250,245,"+(.6*(1-f))+")";x.beginPath();x.ellipse(260,420+f*30,60+f*190,8+f*26,0,0,3.14);x.stroke()}}
else if(cena=="mar"){for(i=0;i<70;i++){p=P[i];y=274+p[1]*p[1]*130;x.fillStyle="rgba(255,230,190,"+(.15+.6*Math.abs(Math.sin(t*1.4+i)))+")";var lg=6+p[2]*24;x.fillRect(260+(p[0]-.5)*(60+(y-270)*2.4)+Math.sin(t+i)*7-lg/2,y,lg,2)}
for(i=0;i<3;i++){var f=(t*.14+i/3)%1,d=f*f*46;x.strokeStyle="rgba(255,255,255,"+(Math.sin(f*3.14)*.85)+")";x.lineWidth=2+f*6;x.beginPath();for(var a=-10;a<=530;a+=20){y=394+d-(a/520)*40+Math.sin(a/38+t*1.6+i*2)*5+Math.sin(a/520*6.28)*-10;a<0?x.moveTo(a,y):x.lineTo(a,y)}x.stroke()}}
else if(cena=="musica"){for(i=0;i<50;i++){p=P[i];y=302+p[1]*170;x.fillStyle="rgba(253,235,200,"+(.1+.45*Math.abs(Math.sin(t+i)))+")";var w=8+p[2]*30;x.fillRect((i<22?372+(p[0]-.5)*50:p[0]*W)+Math.sin(t*.8+i)*6-w/2,y,w,2)}
for(i=0;i<14;i++){p=P[i+60];bola(x,p[0]*W+Math.sin(t*.6+i)*22,330+p[1]*160+Math.cos(t*.8+i)*14,7,"rgba(255,224,140,"+(.35+.6*Math.abs(Math.sin(t*1.5+i)))+")")}}
else{x.save();x.globalCompositeOperation="lighter";for(i=0;i<5;i++){x.fillStyle="rgba(255,240,180,"+(.05+.04*Math.sin(t*.7+i*2))+")";x.beginPath();x.moveTo(235+i*12,0);x.lineTo(275+i*12,0);x.lineTo(i*135-40,W);x.lineTo(i*135-120,W);x.fill()}x.restore();
for(i=0;i<22;i++){p=P[i];y=(p[1]+t*(.03+p[2]*.03))%1*W;var px=p[0]*W+Math.sin(t*(.6+p[2])+i)*26;if(i<12){x.fillStyle=i%2?"#e8c45a":"#a9c25c";x.beginPath();x.ellipse(px,y,7,3.5,t+i,0,6.29);x.fill()}else bola(x,px,W-y,6,"rgba(255,250,210,0.9)")}}
}
var vis=true;function anda(t){if(vis)quadro(t);if(!calmo)requestAnimationFrame(anda)}
if("IntersectionObserver"in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(cv);
Object.keys(FOTOS).forEach(carrega);quadro(1200);if(!calmo)requestAnimationFrame(anda);
var s=document.getElementById("sons");if(s)s.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;cena=b.getAttribute("data-s");carrega(cena);credito();quadro(performance.now());c.scrollIntoView({behavior:calmo?"auto":"smooth",block:"center"})});
})();
