(function(){
'use strict';
var BOOK='https://voetenvreugd.bjootify.com/';
var WA='https://api.whatsapp.com/send?phone=31652505214';
var RM=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var $=function(s,c){return (c||document).querySelector(s)};
var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var eur=function(n){return '€ '+n.toFixed(2).replace('.',',')};
document.documentElement.classList.add('js');

/* header + menu */
var hdr=$('header.site'),burger=$('#burger'),nav=$('#nav');
function setMenu(on){nav.classList.toggle('open',on);burger.setAttribute('aria-expanded',on)}
burger.addEventListener('click',function(){setMenu(!nav.classList.contains('open'))});
nav.addEventListener('click',function(e){if(e.target.tagName==='A')setMenu(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){setMenu(false);closeCart();closeChat()}});

/* reveal */
var rvSel='.rv,.pcard,.cgrid article,.prod,blockquote';
if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  window.__observe=function(root){$$(rvSel,root).forEach(function(el){io.observe(el)})};
}else{window.__observe=function(root){$$(rvSel,root).forEach(function(el){el.classList.add('in')})}}

/* picker */
var COMPLAINTS=[
 {k:'eelt',l:'Eelt en harde huid',t:'Volledige pedicure',p:42.5,u:'',why:'Eelt en likdoorns worden vakkundig verwijderd, de nagels verzorgd, en je sluit af met een verzorgende crème en een korte massage.',a:'#pedicure'},
 {k:'likdoorn',l:'Pijnlijke likdoorn',t:'Likdoorn behandeling',p:25,u:'per likdoorn',why:'De likdoorn wordt gericht verwijderd, inclusief de kern, met nazorg en advies. Meestal voel je direct verlichting.',a:'#likdoorn'},
 {k:'kloven',l:'Kloven in de hielen',t:'Kloven behandeling',p:25,u:'per kloof',why:'Inspectie, gerichte behandeling van de kloof en nazorg zodat je hiel weer soepel kan worden. Bij droge huid is Dadi\'Oil of een luxe pedicure met paraffine een fijne aanvulling.',a:'#likdoorn'},
 {k:'ingegroeid',l:'Ingegroeide nagel',t:'Volledige pedicure',p:42.5,u:'inclusief ingegroeide nagels',why:'Een ingegroeide nagel wordt zorgvuldig meebehandeld in de volledige pedicure.',a:'#pedicure'},
 {k:'schimmel',l:'Schimmelnagel',t:'Mycosebehandeling',p:35,u:'',why:'De nagel wordt gedesinfecteerd en dunner gemaakt, een antischimmelmiddel wordt aangebracht en je krijgt een plan voor thuis. De Curame kalknagelspray uit de webshop past daar goed bij.',a:'#mycose'},
 {k:'hamerteen',l:'Hamerteen of drukplekken',t:'Orthese op maat',p:25,u:'vanaf, 1 teen · 2 tenen € 35 · uitgebreid € 55',why:'Een zachte siliconen orthese, direct op je voet aangemeten, neemt druk weg bij hamertenen, klauwtenen, hallux valgus en tussen de tenen.',a:'#orthese'},
 {k:'moe',l:'Droge, vermoeide voeten',t:'Luxe pedicure',p:62.5,u:'voetenbad + scrub + massage, of paraffinpakking',why:'Een uur verwennerij met diepe hydratatie. Kies voor paraffine? Boek dan ruim op tijd, want die wordt uren van tevoren verwarmd.',a:'#luxe'}
];
var chips=$('#chips'),out=$('#pickOut');
COMPLAINTS.forEach(function(c){
  var b=document.createElement('button');b.type='button';b.className='chip';b.setAttribute('role','radio');b.setAttribute('aria-checked','false');b.dataset.k=c.k;b.textContent=c.l;chips.appendChild(b);
});
function pick(k,focus){
  var c=COMPLAINTS.filter(function(x){return x.k===k})[0];if(!c)return;
  $$('.chip',chips).forEach(function(b){b.setAttribute('aria-checked',b.dataset.k===k)});
  out.innerHTML='<div class="pick-res in"><p class="over" style="margin:0">Aanbevolen bij: '+c.l.toLowerCase()+'</p><h3>'+c.t+'</h3><p class="why">'+c.why+'</p><p class="pp">'+eur(c.p)+(c.u?' <small>'+c.u+'</small>':'')+'</p><div class="acts"><a class="btn btn-gold" href="'+BOOK+'" target="_blank" rel="noopener">Boek '+c.t.toLowerCase()+'</a><a class="t" href="'+c.a+'">Bekijk in de prijslijst</a></div></div>';
  if(focus)out.focus({preventScroll:true});
}
chips.addEventListener('click',function(e){var b=e.target.closest('.chip');if(b)pick(b.dataset.k)});
chips.addEventListener('keydown',function(e){
  if(['ArrowRight','ArrowDown','ArrowLeft','ArrowUp'].indexOf(e.key)<0)return;
  var bs=$$('.chip',chips),i=bs.indexOf(document.activeElement);if(i<0)return;
  e.preventDefault();var n=bs[(i+(/Right|Down/.test(e.key)?1:bs.length-1))%bs.length];n.focus();pick(n.dataset.k);
});
$$('[data-pick]').forEach(function(a){a.addEventListener('click',function(){pick(a.dataset.pick)})});

/* shop + cart */
var BOTTLE='<svg viewBox="0 0 64 96" aria-hidden="true"><path d="M26 6h12v10h-4v6c8 4 14 12 14 24v36a8 8 0 0 1-8 8H24a8 8 0 0 1-8-8V46c0-12 6-20 14-24v-6h-4V6Z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="M20 52h24M20 66h24" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" opacity=".5"/></svg>';
var PRODUCTS=[
 {n:"Dadi'Oil nagelriemolie",m:'3,75 ml',p:5.95},
 {n:'Curame Solution kalknagelspray',m:'Bij schimmelnagels',p:12.95,img:'prod-curame.webp',alt:'Curame kalknagelspray'},
 {n:"Dadi'Oil",m:'14,3 ml',p:19.95},
 {n:"Famous Names Dadi'Oil",m:'14,3 ml',p:39.95},
 {n:'Luxury Dadi hand- en bodylotion',m:'94 gr',p:17.95,img:'prod-lotion.webp',alt:'Luxury Dadi lotion tube'},
 {n:'Luxury Dadi lotion',m:'236 ml',p:24.95},
 {n:'Dadi Lip Balm',m:'Voor droge lippen',p:9.95,img:'prod-lipbalm.webp',alt:'Dadi Lip Balm'},
 {n:'Famous Relief Finish',m:'124 ml',p:19.95},
 {n:'Dadi Scrub',m:'94 ml',p:12.95},
 {n:'Famous Releaf AU Drench',m:'91 gr',p:29.95},
 {n:'Famous Releaf Dadi Scrub Gold',m:'311 gr',p:19.95},
 {n:'Famous Releaf Cuti-Cal',m:'124 ml',p:19.95}
];
var pg=$('#pgrid');
PRODUCTS.forEach(function(p,i){
  p.id=i;var d=document.createElement('article');d.className='prod';
  d.innerHTML='<div class="ph'+(p.img?'':' ph-t')+'">'+(p.img?'<img src="img/'+p.img+'" alt="'+p.alt+'" loading="lazy" width="200" height="260">':BOTTLE)+'</div><div class="pb"><h3>'+p.n+'</h3><span class="pm">'+p.m+(p.img?'':' · productfoto volgt')+'</span><div class="pr2"><b>'+eur(p.p)+'</b><button class="add" type="button" data-i="'+i+'" aria-label="Voeg '+p.n+' toe aan winkelmand">In mand</button></div></div>';
  pg.appendChild(d);
});
var cart={};
var drawer=$('#drawer'),scrim=$('#scrim');
function lastFocus(){return lastFocus.el}
function openCart(){lastFocus.el=document.activeElement;drawer.classList.add('open');drawer.setAttribute('aria-hidden','false');scrim.hidden=false;$('#cartClose').focus()}
function closeCart(){if(!drawer.classList.contains('open'))return;drawer.classList.remove('open');drawer.setAttribute('aria-hidden','true');scrim.hidden=true;if(lastFocus.el)lastFocus.el.focus()}
$('#cartOpen').addEventListener('click',function(){if(!Object.keys(cart).length){var shop=document.getElementById('webshop');if(shop)shop.scrollIntoView({behavior:'smooth'});return}openCart()});$('#cartClose').addEventListener('click',closeCart);scrim.addEventListener('click',closeCart);
function renderCart(){
  var ul=$('#cartList');ul.innerHTML='';var n=0,t=0,lines=[];
  Object.keys(cart).forEach(function(id){var p=PRODUCTS[id],q=cart[id];n+=q;t+=p.p*q;lines.push(q+'x '+p.n);
    var li=document.createElement('li');li.innerHTML='<span>'+q+' × '+p.n+'</span><b>'+eur(p.p*q)+'</b><button type="button" data-rm="'+id+'">Verwijderen</button>';ul.appendChild(li)});
  $('#cartEmpty').hidden=n>0;$('#cartTotal').textContent=eur(t);
  var cc=$('#cartCount');cc.hidden=!n;cc.textContent=n;
  var wa=$('#cartWa');wa.setAttribute('aria-disabled',n?'false':'true');
  wa.href=n?WA+'&text='+encodeURIComponent('Hallo, ik wil graag bestellen: '+lines.join(', ')):'#';
}
pg.addEventListener('click',function(e){var b=e.target.closest('.add');if(!b)return;var i=b.dataset.i;cart[i]=(cart[i]||0)+1;renderCart();b.classList.add('ok');b.textContent='Toegevoegd';setTimeout(function(){b.classList.remove('ok');b.textContent='In mand'},1200)});
$('#cartList').addEventListener('click',function(e){var b=e.target.closest('[data-rm]');if(!b)return;delete cart[b.dataset.rm];renderCart()});
renderCart();

/* chat (praatwolk) */
var chat=$('#chat'),fab=$('#chatFab'),log=$('#chatLog'),chipsEl=$('#chatChips'),bub=$('#chatBub');
var QA=[
 {q:'Welke behandeling past bij mij?',a:'Kies op de pagina je klacht, dan zie je meteen de juiste behandeling en prijs. <a href="#kiezen">Naar de keuzehulp</a>',go:'#kiezen'},
 {q:'Wat kost het?',a:'Een volledige pedicure kost € 42,50, een luxe pedicure € 62,50. <a href="#prijzen">Bekijk de prijslijst</a>'},
 {q:'Hoe maak ik een afspraak?',a:'Boek online via <a href="'+BOOK+'" target="_blank" rel="noopener">de agenda</a>, bel 06 52 50 52 14 of stuur een <a href="'+WA+'" target="_blank" rel="noopener">WhatsApp-bericht</a>.'},
 {q:'Is de praktijk rolstoeltoegankelijk?',a:'Ja, de praktijk is rolstoelvriendelijk. Ettenlaan 2, Rolde.'}
];
function say(t,w){var d=document.createElement('div');d.className='msg '+w;d.innerHTML=t;log.appendChild(d);log.scrollTop=log.scrollHeight}
QA.forEach(function(x){var b=document.createElement('button');b.type='button';b.textContent=x.q;b.addEventListener('click',function(){say(x.q,'me');setTimeout(function(){say(x.a,'bot')},350)});chipsEl.appendChild(b)});
function openChat(){chat.hidden=false;fab.setAttribute('aria-expanded','true');bub.classList.remove('show');if(!log.children.length)say('Hoi! Waar kan ik je mee helpen?','bot');$('#chatChips button').focus()}
function closeChat(){if(chat.hidden)return;chat.hidden=true;fab.setAttribute('aria-expanded','false');fab.focus()}
fab.addEventListener('click',function(){chat.hidden?openChat():closeChat()});$('#chatClose').addEventListener('click',closeChat);
chat.addEventListener('click',function(e){if(e.target.closest('a[href^="#"]'))closeChat()});
setTimeout(function(){if(chat.hidden)bub.classList.add('show');setTimeout(function(){bub.classList.remove('show')},6000)},6000);

/* sticky story */
var track=$('#storyTrack'),steps=$$('#steps li'),figs=$$('.story-media figure'),tag=$('#stockTag');
var story=$('#bezoek');
if(RM){story.classList.add('story-noanim');figs.forEach(function(f){f.style.opacity=1;f.style.position='relative';f.style.inset='auto';f.style.height='300px'});}
function setStep(i){steps.forEach(function(s,j){s.classList.toggle('on',i===j)});figs.forEach(function(f,j){f.classList.toggle('sm-on',i===j)});tag.hidden=i!==2}

/* scroll effects */
var heroImg=$('.hero-img'),pars=$$('[data-par]'),ticking=false;
function frame(){
  ticking=false;var y=window.scrollY,vh=window.innerHeight;
  hdr.classList.toggle('solid',y>vh*.6);
  if(RM)return;
  if(y<vh*1.2){var p=y/vh;heroImg.style.transform='translateY('+(y*.18)+'px) scale('+(1+p*.12)+')'}
  pars.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<-200||r.top>vh+200)return;var c=r.top+r.height/2-vh/2;el.style.transform='translateY('+(c*parseFloat(el.dataset.par)*-1)+'px)'});
  var r=track.getBoundingClientRect(),span=r.height-vh;if(span>0){var pr=Math.min(1,Math.max(0,-r.top/span));setStep(Math.min(2,Math.floor(pr*3)))}
}
function onScroll(){if(!ticking){ticking=true;requestAnimationFrame(frame)}}
window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onScroll);
frame();window.__observe(document);
})();
