(function(){
var NOVO='https://corageprodutosdigitais.com.br/apps/psi.keila/';
var p=location.pathname.split('/psi.keila/')[1]||'';
var mapa={'agendar.html':1,'ancora.html':1,'area.html':1,'cadastro.html':1,'compartilhar.html':1,'contatos.html':1,'conteudo.html':1,'desafio.html':1,'diario.html':1,'dicas.html':1,'estudio.html':1,'iasmin.html':1,'midia.html':1,'prontuario.html':1,'quiz.html':1,'respirar.html':1,'roda.html':1,'sobre-mim/':1,'sobre-mim/index.html':1};
var destino=NOVO+(mapa[p]?p:'');
var privada=/^(area|contatos|diario|estudio|prontuario)\.html$/.test(p);
var dados=false;
try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(/keila/i.test(k)&&!/vol|mudo|gate/i.test(k))dados=true}}catch(e){}
if(!privada&&!dados){location.replace(destino+location.search+location.hash);return}
document.addEventListener('DOMContentLoaded',function(){
var d=document.createElement('div');
d.setAttribute('style','background:#3A1600;color:#fff;padding:14px 16px;text-align:center;font:500 15px/1.5 system-ui,sans-serif;position:relative;z-index:9999');
d.innerHTML='O app mudou de endereço. <a href="'+destino+'" style="color:#FFC796;font-weight:700">Abrir o app novo</a><br><small>O que você salvou aqui continua só neste endereço.</small>';
document.body.insertBefore(d,document.body.firstChild);
});
})();
