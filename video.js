// Vídeo com frase e legenda, feito no próprio celular. Não tem conteúdo da marca aqui.
window.VideoMarca=function(area,D,ajuda){
var el=Marca.el,btn=ajuda.btn,passo=1,S=window.__video||(window.__video={tema:0,frase:"",legenda:"",tempos:null,arq:null,url:"",saida:null});
var LIB="https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1/dist/transformers.min.js",MODELO="Xenova/whisper-tiny",W=720,H=1280,TIT='"Cormorant Garamond",Georgia,serif',TXT="Montserrat,system-ui,sans-serif";
function falas(r){return r.cenas.filter(function(c){return c[0]!=="Imagem"}).map(function(c){return c[1].replace(/\s*\([^)]*\)/g,"")}).join("\n")}
function pedacos(t){var out=[];t.split("\n").forEach(function(l){var p=l.trim().split(/\s+/).filter(Boolean);if(!p.length)return;var n=Math.ceil(p.length/6),q=Math.ceil(p.length/n);for(var i=0;i<p.length;i+=q)out.push(p.slice(i,i+q).join(" "))});return out}
function linhaNoTempo(t,dur){var ps=pedacos(S.legenda);if(!ps.length)return"";
 if(S.tempos&&S.tempos.texto===S.legenda){var s=S.tempos.lista.filter(function(x){return t>=x.ini&&t<x.fim})[0];return s?s.txt:""}
 var tot=ps.join("").length,a=0;for(var i=0;i<ps.length;i++){a+=ps[i].length/tot*dur;if(t<a)return ps[i]}return ps[ps.length-1]}
function caixa(x,cx,cy,larg,alt,cor,alfa){var r=24,l=cx-larg/2;x.save();x.globalAlpha=alfa;x.fillStyle=cor;x.beginPath();x.moveTo(l+r,cy);x.arcTo(l+larg,cy,l+larg,cy+alt,r);x.arcTo(l+larg,cy+alt,l,cy+alt,r);x.arcTo(l,cy+alt,l,cy,r);x.arcTo(l,cy,l+larg,cy,r);x.fill();x.restore()}
function bloco(x,texto,y,fonte,tam,alfa){if(!texto)return;var T=D.temas[S.tema];x.font=fonte.replace("#",tam);var L=ajuda.quebra(x,texto,W-150),lh=tam*1.25,m=0;L.forEach(function(l){m=Math.max(m,x.measureText(l).width)});
 caixa(x,W/2,y,m+60,L.length*lh+30,T.bg,alfa);x.fillStyle=T.fg;x.textAlign="center";x.textBaseline="top";L.forEach(function(l,i){x.fillText(l,W/2,y+17+i*lh)})}
function quadro(cv,v){var x=cv.getContext("2d");cv.width===W||(cv.width=W,cv.height=H);var T=D.temas[S.tema];x.fillStyle=T.bg;x.fillRect(0,0,W,H);
 if(v&&v.videoWidth){var k=Math.max(W/v.videoWidth,H/v.videoHeight),w=v.videoWidth*k,h=v.videoHeight*k;x.drawImage(v,(W-w)/2,(H-h)/2,w,h)}
 bloco(x,S.frase,150,"600 #px "+TIT,58,.9);
 bloco(x,linhaNoTempo(v?v.currentTime:0,v&&isFinite(v.duration)&&v.duration||30),H-390,"500 #px "+TXT,36,.72);
 x.font="600 26px "+TXT;x.textAlign="center";x.textBaseline="alphabetic";x.shadowColor="rgba(0,0,0,.6)";x.shadowBlur=8;x.fillStyle="#fff";x.fillText(D.handle,W/2,H-150);x.shadowBlur=0}
function novoVideo(){var v=document.createElement("video");v.src=S.url;v.playsInline=true;v.setAttribute("playsinline","");v.preload="auto";return v}
function ouvir(status,pronto){status.textContent="Ouvindo o vídeo... a primeira vez demora.";
 var AC=window.AudioContext||window.webkitAudioContext,ac=new AC();
 S.arq.arrayBuffer().then(function(b){return new Promise(function(ok,no){ac.decodeAudioData(b,ok,no)})}).then(function(dec){ac.close();
  var o=new OfflineAudioContext(1,Math.ceil(dec.duration*16000),16000),s=o.createBufferSource();s.buffer=dec;s.connect(o.destination);s.start();return o.startRendering()}).then(function(buf){
  return import(LIB).then(function(m){m.env.allowLocalModels=false;try{m.env.backends.onnx.wasm.numThreads=1}catch(e){}return m.pipeline("automatic-speech-recognition",MODELO,{device:"wasm",dtype:"q8"})}).then(function(p){return p(buf.getChannelData(0),{language:"portuguese",task:"transcribe",return_timestamps:true,chunk_length_s:30,stride_length_s:5})})
 }).then(function(r){var lista=[];(r.chunks||[]).forEach(function(c){var ps=pedacos(c.text),ini=c.timestamp[0]||0,fim=c.timestamp[1]||ini+3,tot=ps.join("").length;ps.forEach(function(t){var d=(fim-ini)*t.length/tot;lista.push({ini:ini,fim:ini+d,txt:t});ini+=d})});
  if(!lista.length)throw 0;var texto=lista.map(function(x){return x.txt}).join("\n");S.legenda=texto;S.tempos={texto:texto,lista:lista};pronto()}).catch(function(){status.textContent="Não consegui ouvir neste celular. Use o texto do roteiro, que já está na caixa."})}
function criar(status,pronto,erro){
 var tipo=["video/mp4;codecs=avc1.42E01E,mp4a.40.2","video/mp4","video/webm;codecs=vp9,opus","video/webm"].filter(function(m){return window.MediaRecorder&&MediaRecorder.isTypeSupported(m)})[0];
 var cv=document.createElement("canvas");cv.width=W;cv.height=H;
 if(!tipo||!cv.captureStream){erro("Este celular não cria o vídeo aqui. Abra no Safari ou no Chrome atualizado.");return}
 var v=novoVideo(),AC=window.AudioContext||window.webkitAudioContext,ac=AC?new AC():null,stream=cv.captureStream(30),pedacosV=[],rec,fim=false;
 try{ac.resume();var dest=ac.createMediaStreamDestination();ac.createMediaElementSource(v).connect(dest);dest.stream.getAudioTracks().forEach(function(t){stream.addTrack(t)})}catch(e){}
 function acabar(){if(fim)return;fim=true;v.pause();rec.stop()}
 v.onerror=function(){erro("Não consegui ler esse vídeo. Tente outro.")};
 v.play().then(function(){rec=new MediaRecorder(stream,{mimeType:tipo,videoBitsPerSecond:6e6});rec.ondataavailable=function(e){if(e.data.size)pedacosV.push(e.data)};
  rec.onstop=function(){if(ac)ac.close();var t=tipo.split(";")[0];S.saida=new File([new Blob(pedacosV,{type:t})],"video-marca."+(t==="video/mp4"?"mp4":"webm"),{type:t});pronto()};
  rec.start(500);v.onended=acabar;
  (function laco(){if(fim)return;quadro(cv,v);var d=isFinite(v.duration)?v.duration:0;status.textContent="Criando... "+(d?Math.min(99,Math.round(v.currentTime/d*100))+"%":"")+" Deixe a tela aberta.";if(v.currentTime>=90)acabar();else requestAnimationFrame(laco)})()
 }).catch(function(){erro("Não consegui tocar esse vídeo. Tente outro.")})}
function salvar(){var f=[S.saida];if(navigator.canShare&&navigator.canShare({files:f}))navigator.share({files:f}).catch(function(){});else{var a=el("a");a.href=URL.createObjectURL(S.saida);a.download=S.saida.name;document.body.appendChild(a);a.click();a.remove()}}
function rotulo(t){area.appendChild(el("h3",t))}
function nav(avancar){var n=el("div",null,"tabs");n.style.marginTop="14px";if(passo>1)n.appendChild(btn("← Voltar",function(){passo--;tela()},"btn sec"));else n.appendChild(el("span"));if(avancar)n.appendChild(btn("Próximo →",avancar,"btn"));area.appendChild(n)}
function tela(){area.textContent="";area.appendChild(el("h2",["Roteiro e vídeo","Frase e legenda","Cor e vídeo pronto"][passo-1]+" · "+passo+" de 3"));
 var status=el("p");status.setAttribute("role","status");
 if(passo===1){var sel=el("select");sel.setAttribute("aria-label","Roteiro");D.roteiros.forEach(function(r){var o=el("option",r.nome);o.value=r.id;sel.appendChild(o)});sel.value=S.roteiro||D.roteiros[0].id;
  var det=el("details"),corpo=el("div");det.appendChild(el("summary","Ler o roteiro"));det.appendChild(corpo);
  function escolher(){var r=D.roteiros.filter(function(r){return r.id===sel.value})[0];if(S.roteiro!==r.id){S.roteiro=r.id;S.frase=r.nome;S.legenda=falas(r);S.tempos=null}corpo.textContent="";r.cenas.forEach(function(c){corpo.appendChild(el("h3",c[0]));corpo.appendChild(el("p",c[1]))})}
  sel.onchange=escolher;escolher();
  var inp=el("input");inp.type="file";inp.accept="video/*";inp.setAttribute("aria-label","Seu vídeo");
  inp.onchange=function(){if(!inp.files[0])return;S.arq=inp.files[0];if(S.url)URL.revokeObjectURL(S.url);S.url=URL.createObjectURL(S.arq);S.saida=null;S.tempos=null;status.textContent="Vídeo escolhido."};
  rotulo("Escolha o roteiro");area.appendChild(sel);area.appendChild(det);rotulo("Grave ou escolha o vídeo (até 90 segundos)");area.appendChild(inp);if(S.arq)status.textContent="Vídeo escolhido.";area.appendChild(status);
  nav(function(){if(S.arq){passo=2;tela()}else status.textContent="Primeiro escolha o vídeo."})}
 else if(passo===2){var f=el("input");f.value=S.frase;f.setAttribute("aria-label","Frase do topo");f.oninput=function(){S.frase=f.value};
  var t=el("textarea");t.rows=7;t.value=S.legenda;t.setAttribute("aria-label","Legenda");t.oninput=function(){S.legenda=t.value};
  rotulo("Frase do topo");area.appendChild(f);rotulo("Legenda (nas faixas transparentes)");area.appendChild(t);
  area.appendChild(btn("Criar legenda com a minha fala",function(b){b.disabled=true;ouvir(status,function(){t.value=S.legenda;b.disabled=false;status.textContent="Pronto. Confira as palavras."})},"btn sec"));area.appendChild(status);
  nav(function(){passo=3;tela()})}
 else{var cores=el("div",null,"temas"),cv=el("canvas",null,"previa"),v=novoVideo();v.muted=true;
  D.temas.forEach(function(T,i){var b=btn("",function(){S.tema=i;S.saida=null;Array.prototype.forEach.call(cores.children,function(e,k){e.className=k===i?"on":""});quadro(cv,v);sv.hidden=true},i===S.tema?"on":" ");b.style.background=T.bg;b.setAttribute("aria-label","Cor "+T.n);cores.appendChild(b)});
  v.onloadeddata=function(){v.currentTime=.1};v.onseeked=function(){quadro(cv,v)};quadro(cv);v.load();
  var sv=btn("Salvar o vídeo",salvar);sv.hidden=!S.saida;
  var cr=btn("Criar o vídeo",function(b){b.disabled=true;sv.hidden=true;criar(status,function(){b.disabled=false;sv.hidden=false;status.textContent="Vídeo pronto!"},function(m){b.disabled=false;status.textContent=m})},"btn sec");
  [cores,cv,cr,status,sv].forEach(function(n){area.appendChild(n)});nav()}}
tela();
};
