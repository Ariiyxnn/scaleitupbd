/* ScaleItUp: premium motion layer. Masked heading reveals, intro curtain,
   smart header, live-scroll work previews, cursor pill. Respects reduced motion. */
(function () {
  var d = document, w = window;
  if (w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var fine = w.matchMedia && w.matchMedia('(hover: hover) and (pointer: fine)').matches;

  var css = `
  .mx-l{display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.08em;margin-bottom:-.08em}
  .mx-w{display:inline-block;transform:translateY(105%);transition:transform 1s cubic-bezier(.16,1,.3,1)}
  .mx-in .mx-w{transform:none}
  h2.mx-h{opacity:1!important;transform:none!important;animation:none!important}
  .mx-cur{position:fixed;inset:0;z-index:2147483000;background:#0B1020;display:flex;align-items:center;justify-content:center;transition:transform .9s cubic-bezier(.76,0,.24,1) .25s}
  .mx-cur svg{width:34px;height:44px;opacity:0;transform:translateY(10px);animation:mxlogo .55s cubic-bezier(.16,1,.3,1) forwards}
  .mx-cur.go{transform:translateY(-101%)}
  @keyframes mxlogo{to{opacity:1;transform:none}}
  header.mx-hd{transition:transform .45s cubic-bezier(.16,1,.3,1)}
  header.mx-hide{transform:translateY(-100%)}
  .wk-card .wk-frame img{transition:transform .6s cubic-bezier(.2,.7,.2,1),object-position 4.5s cubic-bezier(.45,0,.55,1)!important}
  .wk-card:hover .wk-frame img{object-position:bottom left}
  .mx-pill{position:fixed;left:0;top:0;z-index:60;pointer-events:none;padding:10px 16px;border-radius:999px;background:#fff;color:#0B1020;font:700 13px Inter,sans-serif;letter-spacing:.01em;box-shadow:0 10px 30px rgba(11,16,32,.25);transform:translate(-50%,-50%) scale(.4);opacity:0;transition:opacity .25s,transform .35s cubic-bezier(.16,1,.3,1)}
  .mx-pill.on{opacity:1;transform:translate(-50%,-50%) scale(1)}
  a.mx-ul{background-image:linear-gradient(currentColor,currentColor);background-size:0 1px;background-repeat:no-repeat;background-position:0 100%;transition:background-size .35s cubic-bezier(.16,1,.3,1)}
  a.mx-ul:hover{background-size:100% 1px}
  `;
  var st = d.createElement('style'); st.textContent = css; d.head.appendChild(st);

  // 1. Intro curtain: first page view of a session only.
  try {
    if (!sessionStorage.getItem('mx-seen')) {
      sessionStorage.setItem('mx-seen', '1');
      var c = d.createElement('div'); c.className = 'mx-cur'; c.setAttribute('aria-hidden', 'true');
      c.innerHTML = '<svg viewBox="0 0 203 266"><path d="M60 63 L203 0 L203 78.5 L60 141.5 Z M0 188 L171 112 L171 190 L0 266 Z" fill="#fff"/></svg>';
      d.body.appendChild(c);
      var go = function () { c.classList.add('go'); setTimeout(function () { c.remove(); }, 1300); };
      if (d.readyState === 'complete') setTimeout(go, 350); else w.addEventListener('load', function () { setTimeout(go, 200); });
      setTimeout(go, 2200); // never block longer than this
    }
  } catch (e) {}

  // 2. Masked line reveal for section headings.
  var hs = d.querySelectorAll('main h2, section h2');
  hs.forEach(function (h) {
    if (h.closest('.su-ov')) return;
    h.classList.add('mx-h');
    var i = 0;
    (function wrap(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var parts = n.textContent.split(/(\s+)/), f = d.createDocumentFragment();
          parts.forEach(function (p) {
            if (!p) return;
            if (/^\s+$/.test(p)) { f.appendChild(d.createTextNode(p)); return; }
            var l = d.createElement('span'); l.className = 'mx-l';
            var s = d.createElement('span'); s.className = 'mx-w'; s.textContent = p;
            s.style.transitionDelay = (i++ * 45) + 'ms';
            l.appendChild(s); f.appendChild(l);
          });
          n.parentNode.replaceChild(f, n);
        } else if (n.nodeType === 1 && n.tagName !== 'BR') wrap(n);
      });
    })(h);
  });
  if ('IntersectionObserver' in w) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('mx-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -12% 0px' });
    hs.forEach(function (h) { io.observe(h); });
  } else hs.forEach(function (h) { h.classList.add('mx-in'); });

  // 3. Header hides on scroll down, returns on scroll up.
  var hd = d.querySelector('header');
  if (hd) {
    hd.classList.add('mx-hd');
    var last = w.scrollY, tick = false;
    w.addEventListener('scroll', function () {
      if (tick) return; tick = true;
      requestAnimationFrame(function () {
        var y = w.scrollY;
        if (y > 400 && y > last + 4) hd.classList.add('mx-hide');
        else if (y < last - 4 || y < 400) hd.classList.remove('mx-hide');
        last = y; tick = false;
      });
    }, { passive: true });
  }

  // 4. Cursor pill on work cards (desktop only).
  if (fine) {
    var pill = d.createElement('div'); pill.className = 'mx-pill'; pill.textContent = 'Open demo ↗';
    d.body.appendChild(pill);
    var px = 0, py = 0, tx = 0, ty = 0, raf = 0;
    function loop() { px += (tx - px) * .2; py += (ty - py) * .2; pill.style.left = px + 'px'; pill.style.top = py + 'px'; raf = requestAnimationFrame(loop); }
    d.querySelectorAll('.wk-card, a[href*="/demo/"]').forEach(function (a) {
      if (!a.querySelector('img')) return;
      a.addEventListener('mouseenter', function (e) { tx = px = e.clientX; ty = py = e.clientY; pill.classList.add('on'); if (!raf) loop(); });
      a.addEventListener('mousemove', function (e) { tx = e.clientX; ty = e.clientY; });
      a.addEventListener('mouseleave', function () { pill.classList.remove('on'); cancelAnimationFrame(raf); raf = 0; });
    });
  }

  // 5. Underline sweep on plain text links in the footer and contact list.
  d.querySelectorAll('footer a, #contact a[href^="mailto"], #contact a[href*="wa.me"]').forEach(function (a) {
    if (!a.querySelector('svg,img')) a.classList.add('mx-ul');
  });
})();
