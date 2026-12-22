(function(){
var p=document.getElementById("frase"),b=document.getElementById("fshare"),m=document.getElementById("fmsg");
if(!p||!b)return;
var c=document.createElement("canvas"),x=c.getContext("2d"),arq=null;c.width=1080;c.height=1920;
function txt(t,y,f,cor){x.font=f;x.fillStyle=cor;x.textAlign="center";x.fillText(t,540,y)}
function arte(){
 var g=x.createLinearGradient(0,0,1080,1920);g.addColorStop(0,"#FBF6EE");g.addColorStop(1,"#EBDCC6");x.fillStyle=g;x.fillRect(0,0,1080,1920);
 x.strokeStyle="#B8913F";x.lineWidth=5;x.strokeRect(60,60,960,1800);x.lineWidth=2;x.strokeRect(80,80,920,1760);
 txt("F R A S E   D O   D I A",470,"34px Poppins,sans-serif","#8A6A2F");
 x.fillStyle="#B8913F";x.fillRect(490,510,100,3);
 x.font="italic 76px Georgia,serif";var l=[],a="";p.textContent.split(" ").forEach(function(w){var n=a?a+" "+w:w;if(x.measureText(n).width>780&&a){l.push(a);a=w}else a=n});l.push(a);
 l.forEach(function(s,i){txt(s,960-(l.length-1)*55+i*110,"italic 76px Georgia,serif","#6B4526")});
 txt("@psi.keiladiasmagalhaes",1430,"600 46px Poppins,sans-serif","#6B4526");
 txt("Keila Dias Magalhães",1580,"52px Georgia,serif","#6B4526");
 txt("Psicóloga · CRP 06/146975",1645,"32px Poppins,sans-serif","#8A6A2F");
 txt("keiladiasmagalhaes.com.br",1750,"30px Poppins,sans-serif","#8A6A2F");
 c.toBlob(function(bl){arq=new File([bl],"frase-do-dia.png",{type:"image/png"})},"image/png")}
function dias(){try{return JSON.parse(localStorage.getItem("frases_keila")||"[]")}catch(e){return[]}}
function mostra(){var n=dias().length;if(!n)return;
 m.textContent="✨ "+n+(n>1?" dias":" dia")+" espalhando cuidado. "+(n<3?"Faltam "+(3-n)+" para florescer 🌷":n<7?"🌷 Faltam "+(7-n)+" para brilhar 🌟":"🌟 Você é luz por aí!")}
function conta(){var d=dias(),h=new Date().toDateString();if(d.indexOf(h)<0)d.push(h);try{localStorage.setItem("frases_keila",JSON.stringify(d))}catch(e){}mostra()}
b.addEventListener("click",function(){
 if(!arq)return;
 var arroba="@psi.keiladiasmagalhaes";try{navigator.clipboard.writeText(arroba).catch(function(){})}catch(e){}
 m.textContent="Copiamos "+arroba+". No story, toque em Menção e cole para marcar a Keila.";
 if(navigator.canShare&&navigator.canShare({files:[arq]})){navigator.share({files:[arq]}).then(function(){conta();m.textContent+=" Para marcar a Keila: Menção, depois cole o @."}).catch(function(){})}
 else{var a=document.createElement("a");a.href=URL.createObjectURL(arq);a.download=arq.name;a.click();conta();m.textContent="Imagem salva. O @ foi copiado: no story, toque em Menção e cole."}});
(document.fonts?document.fonts.ready:Promise.resolve()).then(arte);mostra();
})();
