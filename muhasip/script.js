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
(function(){
document.documentElement.classList.add('js');
var h=document.querySelector('header');
addEventListener('scroll',function(){h&&h.classList.toggle('sc',scrollY>8)},{passive:true});
var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.08}):null;
document.querySelectorAll('main > section:not(.hero):not(.stats), .card, .flow li, .shot, details').forEach(function(el){
if(!io){return}if(!el.classList.contains('rv'))el.classList.add('rv');io.observe(el)});
var tabs=document.querySelectorAll('.tabs [role=tab]');
tabs.forEach(function(t){t.addEventListener('click',function(){
tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);document.getElementById(x.getAttribute('aria-controls')).hidden=!on});});
t.addEventListener('keydown',function(e){var i=[].indexOf.call(tabs,t);if(e.key==='ArrowRight'||e.key==='ArrowLeft'){var n=tabs[(i+(e.key==='ArrowRight'?1:tabs.length-1))%tabs.length];n.focus();n.click()}});});
})();
