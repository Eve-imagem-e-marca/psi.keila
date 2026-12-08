// Abre o conteúdo criptografado da marca (marca.dados). O código nunca fica no site.
(function(){
var LK="marca-chave";
function b64(s){return Uint8Array.from(atob(s),function(c){return c.charCodeAt(0)})}
function para64(a){return btoa(String.fromCharCode.apply(null,new Uint8Array(a)))}
function abrirCom(raw,pac){return crypto.subtle.importKey("raw",raw,"AES-GCM",false,["decrypt"]).then(function(k){return crypto.subtle.decrypt({name:"AES-GCM",iv:b64(pac.i)},k,b64(pac.d))}).then(function(t){return JSON.parse(new TextDecoder().decode(t))})}
function derivar(cod,salt){return crypto.subtle.importKey("raw",new TextEncoder().encode(cod),"PBKDF2",false,["deriveBits"]).then(function(k){return crypto.subtle.deriveBits({name:"PBKDF2",salt:b64(salt),iterations:600000,hash:"SHA-256"},k,256)})}
window.Marca={
 abrir:function(box,pronto){
  function aviso(t){box.textContent=t}
  if(!(window.crypto&&crypto.subtle)){aviso("Abra este endereço no Safari ou no Chrome.");return}
  fetch("marca.dados").then(function(r){return r.json()}).then(function(pac){
   function pedir(){
    box.innerHTML='<h2>Código da marca</h2><p>Digite o código que a Eve te enviou. É uma vez só neste celular.</p><input id="mc" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="xxxx-xxxx-xxxx-xxxx"><button class="btn" id="mb" type="button">Abrir minha marca</button><p id="me" role="alert"></p>';
    document.getElementById("mb").onclick=function(){
     var cod=document.getElementById("mc").value.toLowerCase().replace(/[^a-z0-9]/g,""),b=this,e=document.getElementById("me");
     e.textContent="Abrindo...";b.disabled=true;
     derivar(cod,pac.s).then(function(raw){return abrirCom(raw,pac).then(function(d){try{localStorage.setItem(LK,JSON.stringify({s:pac.s,k:para64(raw)}))}catch(x){}box.textContent="";pronto(d)})}).catch(function(){e.textContent="Código não confere.";b.disabled=false});
    };
   }
   var g=null;try{g=JSON.parse(localStorage.getItem(LK))}catch(x){}
   if(g&&g.s===pac.s)abrirCom(b64(g.k),pac).then(function(d){box.textContent="";pronto(d)}).catch(pedir);else pedir();
  }).catch(function(){aviso("Não consegui carregar. Confira a internet e tente de novo.")});
 },
 esquecer:function(){try{localStorage.removeItem(LK)}catch(x){}location.reload()},
 el:function(tag,txt,cls){var e=document.createElement(tag);if(txt!=null)e.textContent=txt;if(cls)e.className=cls;return e},
 copiar:function(texto,botao){var antes=botao.textContent;(navigator.clipboard?navigator.clipboard.writeText(texto):Promise.reject()).then(function(){botao.textContent="Copiado!";setTimeout(function(){botao.textContent=antes},1500)},function(){prompt("Copie o texto:",texto)})}
};
})();
