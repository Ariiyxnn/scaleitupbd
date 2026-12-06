/* "Start here" guide card shown on every ScaleItUp BD demo. Config: window.TOUR={name,color,steps:[[title,hint,hash]]} */
(function(){
 var T=window.TOUR;if(!T)return;var K='tour_'+location.pathname;
 var css='.tour{position:fixed;left:16px;bottom:16px;z-index:80;width:330px;max-width:calc(100vw - 32px);background:#fff;color:#111;border-radius:18px;box-shadow:0 20px 60px rgba(0,0,0,.45);font:14px/1.4 Inter,system-ui,-apple-system,"Segoe UI",sans-serif;overflow:hidden}'
 +'.tour .th{background:'+T.color+';color:#fff;padding:12px 14px;display:flex;justify-content:space-between;align-items:center;font-weight:800}'
 +'.tour .th button{background:rgba(255,255,255,.25);border:0;color:#fff;border-radius:99px;width:26px;height:26px;font-size:15px;cursor:pointer}'
 +'.tour .tb{padding:10px 12px 12px}.tour p{margin:0 0 8px;color:#555;font-size:13px}'
 +'.tour a.st{display:flex;gap:10px;align-items:flex-start;padding:9px 8px;border-radius:12px;text-decoration:none;color:#111}.tour a.st:hover{background:#f3f4f6}'
 +'.tour a.st b{display:block;font-size:14px}.tour a.st small{color:#666;font-size:12.5px}'
 +'.tour p.why{background:#f6f7f9;border-left:3px solid '+T.color+';padding:8px 10px;border-radius:8px;color:#333}.tour .tb{max-height:70vh;overflow:auto}'+'.tour .n{flex:none;width:24px;height:24px;border-radius:50%;background:'+T.color+';color:#fff;display:grid;place-items:center;font-weight:800;font-size:12px;margin-top:1px}'
 +'.tour a.st.done .n{background:#16a34a}.tour .ft{font-size:12px;color:#777;padding:0 12px 12px}'
 +'.tourpill{animation:tp 2s ease-in-out infinite;position:fixed;left:16px;bottom:16px;z-index:80;background:'+T.color+';color:#fff;border:0;border-radius:99px;padding:11px 16px;font:800 14px Inter,system-ui,sans-serif;box-shadow:0 12px 30px rgba(0,0,0,.4);cursor:pointer}';
 css+='@keyframes tp{0%,100%{box-shadow:0 12px 30px rgba(0,0,0,.4),0 0 0 0 '+T.color+'99}50%{box-shadow:0 12px 30px rgba(0,0,0,.4),0 0 0 10px '+T.color+'00}}';var s=document.createElement('style');s.textContent=css;document.head.appendChild(s);
 function done(){try{return JSON.parse(localStorage.getItem(K+'_d')||'[]')}catch(e){return[]}}
 function mark(i){var d=done();if(d.indexOf(i)<0)d.push(i);try{localStorage.setItem(K+'_d',JSON.stringify(d))}catch(e){}}
 function open(){try{localStorage.setItem(K,'open')}catch(e){}draw()}
 function close(){try{localStorage.setItem(K,'min')}catch(e){}draw()}
 window.__tourMark=mark;
 function draw(){var o=document.getElementById('tourbox');if(o)o.remove();var st;try{st=localStorage.getItem(K)}catch(e){}
  var small=innerWidth<700;if(!st)st='min';
  var el=document.createElement('div');el.id='tourbox';
  if(st==='min'){el.innerHTML='<button class="tourpill">👋 Built for '+T.name+': start here</button>';el.firstChild.onclick=open}
  else{var d=done();el.className='tour';el.innerHTML='<div class="th"><span>👋 Built for '+T.name+'</span><button aria-label="Close">×</button></div><div class="tb">'+(T.why?'<p class="why">💡 '+T.why+'</p>':'')+'<p>A working demo you can try right now. Tap through these:</p>'
   +T.steps.map(function(x,i){return '<a class="st'+(d.indexOf(i)>=0?' done':'')+'" href="'+x[2]+'" data-i="'+i+'"><span class="n">'+(d.indexOf(i)>=0?'✓':i+1)+'</span><span><b>'+x[0]+'</b><small>'+x[1]+'</small></span></a>'}).join('')
   +'</div><div class="ft">Made by ScaleItUp BD · 01601-227435</div>';
   el.querySelector('.th button').onclick=close;
   [].forEach.call(el.querySelectorAll('a.st'),function(a){a.onclick=function(){mark(+a.dataset.i);if(innerWidth<700)setTimeout(close,50);else setTimeout(draw,50)}})}
  document.body.appendChild(el)}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',draw);else draw();
 addEventListener('resize',function(){clearTimeout(window.__tr);window.__tr=setTimeout(draw,200)});
})();
