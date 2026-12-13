/* ScaleItUp v8: 3D entrances, glow borders, card tilt. Content stays visible if this never runs. */
(function(){var d=document,R=d.documentElement;if(!('IntersectionObserver'in window))return;
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;R.classList.add('fxon');
d.querySelectorAll('.stat').forEach(function(s){var g=d.createElement('span');g.className='fxg';s.appendChild(g)});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}})},{threshold:.15,rootMargin:'0px 0px -6% 0px'});
d.querySelectorAll('.fx3').forEach(function(el){io.observe(el)});
setTimeout(function(){d.querySelectorAll('.fx3:not(.on)').forEach(function(el){var r=el.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)el.classList.add('on')})},2500);
if(reduce||!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
d.querySelectorAll('.stat,.pc.card,.pcd.card,.inc-i').forEach(function(c){c.classList.add('fx-t');var raf=0;
 c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;cancelAnimationFrame(raf);raf=requestAnimationFrame(function(){c.classList.add('fx-on');var a=Math.min(7,Math.hypot(x,y)*14);c.style.rotate=(-y).toFixed(3)+' '+x.toFixed(3)+' 0 '+a.toFixed(2)+'deg';c.style.translate='0 -2px';c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')})});
 c.addEventListener('pointerleave',function(){cancelAnimationFrame(raf);c.classList.remove('fx-on');c.style.rotate='';c.style.translate=''})});
})();
