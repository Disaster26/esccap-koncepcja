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
var f=d.getElementById('f');
f.addEventListener('submit',function(e){e.preventDefault();f.querySelector('.ok').style.display='block'});
})();
