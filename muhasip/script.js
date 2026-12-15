(function(){
var vp=document.getElementById('vp');document.querySelectorAll('.vtabs button').forEach(function(b){b.addEventListener('click',function(){document.querySelectorAll('.vtabs button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');var n=b.getAttribute('data-v');vp.poster='img/'+n+'.jpg';vp.src='video/'+n+'.mp4';vp.load();})});var v=document.querySelector('.vid');if(v){var go=function(){var i=document.createElement('iframe');i.src='https://www.youtube-nocookie.com/embed/'+v.getAttribute('data-id')+'?autoplay=1&rel=0';i.title='Muhasip tanıtım videosu';i.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';i.allowFullscreen=true;v.innerHTML='';v.appendChild(i);v.removeAttribute('role');v.removeAttribute('tabindex')};v.addEventListener('click',go);v.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}});}
var mt=document.querySelector('meta[name=muhasip-app]');var APP=mt?mt.content.replace(/\/$/,''):'';
document.querySelectorAll('[data-app]').forEach(function(a){if(APP)a.href=APP+a.getAttribute('data-app')});
var sel=document.getElementById('paket');
document.querySelectorAll('[data-paket]').forEach(function(a){
a.addEventListener('click',function(){if(sel)sel.value=a.getAttribute('data-paket')});});
var f=document.getElementById('iletisim-form');if(!f)return;
f.addEventListener('submit',function(e){
e.preventDefault();
var d={};new FormData(f).forEach(function(v,k){d[k]=v});
var m=document.getElementById('form-msg');
var ep=f.getAttribute('data-endpoint');
function mail(){
var b=['Ad Soyad: '+d.ad,'Büro: '+d.buro,'Telefon: '+d.telefon,'E-posta: '+d.eposta,'Paket: '+(d.paket||'-'),'Mükellef sayısı: '+d.mukellef].join('\n');
location.href='mailto:omerr.poyrazz@gmail.com?subject='+encodeURIComponent('Muhasip teklif talebi')+'&body='+encodeURIComponent(b);
m.textContent='E-posta uygulamanız açılıyor; göndermeyi unutmayın.';}
function lead(){return fetch(APP+'/api/public/leads',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:d.ad,email:d.eposta,phone:d.telefon,message:'Büro: '+d.buro+' | Paket: '+(d.paket||'-')+' | Mükellef: '+d.mukellef,source:'site',website:d.website||''})}).then(function(r){if(!r.ok)throw 0})}
if(APP){lead().then(function(){m.textContent='Teşekkürler, en kısa sürede dönüş yapacağız.';f.reset()}).catch(function(){if(ep)return fetch(ep,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)}).then(function(r){if(!r.ok)throw 0;m.textContent='Teşekkürler, en kısa sürede dönüş yapacağız.';f.reset()}).catch(mail);mail()});}
else if(ep){fetch(ep,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)})
.then(function(r){if(!r.ok)throw 0;m.textContent='Teşekkürler, en kısa sürede dönüş yapacağız.';f.reset()}).catch(mail);}
else mail();
});
})();
