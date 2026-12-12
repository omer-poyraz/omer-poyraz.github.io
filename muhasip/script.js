(function(){
var v=document.querySelector('.vid');if(v){var go=function(){var i=document.createElement('iframe');i.src='https://www.youtube-nocookie.com/embed/'+v.getAttribute('data-id')+'?autoplay=1&rel=0';i.title='Muhasip tanıtım videosu';i.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';i.allowFullscreen=true;v.innerHTML='';v.appendChild(i);v.removeAttribute('role');v.removeAttribute('tabindex')};v.addEventListener('click',go);v.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}});}
var sel=document.getElementById('paket');
document.querySelectorAll('[data-paket]').forEach(function(a){
a.addEventListener('click',function(){if(sel)sel.value=a.getAttribute('data-paket')});});
var f=document.getElementById('iletisim-form');if(!f)return;
f.addEventListener('submit',function(e){
e.preventDefault();
var d={};new FormData(f).forEach(function(v,k){d[k]=v});var p=Object.assign({_subject:'Muhasip teklif talebi: '+d.buro,_template:'table',_captcha:'false'},d);
var m=document.getElementById('form-msg');
var ep=f.getAttribute('data-endpoint');
function mail(){
var b=['Ad Soyad: '+d.ad,'Büro: '+d.buro,'Telefon: '+d.telefon,'E-posta: '+d.eposta,'Paket: '+(d.paket||'-'),'Mükellef sayısı: '+d.mukellef].join('\n');
location.href='mailto:omerr.poyrazz@gmail.com?subject='+encodeURIComponent('Muhasip teklif talebi')+'&body='+encodeURIComponent(b);
m.textContent='E-posta uygulamanız açılıyor; göndermeyi unutmayın.';}
if(ep){fetch(ep,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(p)})
.then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(){m.textContent='Teşekkürler, en kısa sürede dönüş yapacağız.';f.reset()}).catch(mail);}
else mail();
});
})();
