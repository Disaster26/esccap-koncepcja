(function(){
var d=document,b=d.body,btn=d.querySelector('.burger');
btn.addEventListener('click',function(){var o=b.classList.toggle('menu-open');btn.setAttribute('aria-expanded',o)});
d.querySelectorAll('.nav a').forEach(function(a){a.addEventListener('click',function(){b.classList.remove('menu-open');btn.setAttribute('aria-expanded','false')})});
d.querySelectorAll('.row').forEach(function(r){
 var down=false,sx=0,sl=0,moved=false;
 r.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;moved=false;sx=e.clientX;sl=r.scrollLeft});
 window.addEventListener('pointermove',function(e){if(!down)return;var dx=e.clientX-sx;if(Math.abs(dx)>5){moved=true;r.classList.add('drag')}r.scrollLeft=sl-dx});
 window.addEventListener('pointerup',function(){if(!down)return;down=false;setTimeout(function(){r.classList.remove('drag')},0)});
 r.addEventListener('click',function(e){if(moved){e.preventDefault();moved=false}},true);
 r.addEventListener('dragstart',function(e){e.preventDefault()});
});
d.querySelectorAll('.arrows').forEach(function(a){
 var r=d.getElementById(a.dataset.for),bs=a.querySelectorAll('button');
 function step(){var c=r.firstElementChild;return c?c.getBoundingClientRect().width+20:300}
 bs[0].addEventListener('click',function(){r.scrollBy({left:-step()*2,behavior:'smooth'})});
 bs[1].addEventListener('click',function(){r.scrollBy({left:step()*2,behavior:'smooth'})});
});
// filtr kategorii w bazie wiedzy
var fl=d.querySelector('.filtr');
if(fl){
 var bt=fl.querySelectorAll('button'),items=d.querySelectorAll('#lista .art');
 function ustaw(k){
  bt.forEach(function(x){x.classList.toggle('on',x.dataset.f===k)});
  items.forEach(function(it){it.hidden=!!k&&(' '+it.dataset.k+' ').indexOf(' '+k+' ')<0});
 }
 bt.forEach(function(x){x.addEventListener('click',function(){ustaw(x.dataset.f);try{history.replaceState(null,'',x.dataset.f?'?k='+x.dataset.f:location.pathname)}catch(e){}})});
 var m=location.search.match(/[?&]k=([\w-]+)/);if(m)ustaw(m[1]);
}
d.querySelectorAll('form').forEach(function(f){
 f.addEventListener('submit',function(e){e.preventDefault();f.querySelector('.ok').style.display='block'});
});
})();
