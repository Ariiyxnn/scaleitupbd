/* ScaleItUp home v4 (13 Dec 2026). Prices, region, menu, chat demo, use cases, lead forms. */
(function () {
  var d = document, de = d.documentElement;
  de.classList.remove('no-js');
  var WA_NUM = '8801601227435';
  var WA = 'https://wa.me/' + WA_NUM + '?text=' + encodeURIComponent("Hi ScaleItUp, I'd like a free demo");

  /* Region: BD (taka), IN (rupee), everyone else (US dollars) */
  var tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
  var R = /^Asia\/(Dhaka|Dacca)$/.test(tz) ? 'bd' : /^Asia\/(Kolkata|Calcutta)$/.test(tz) ? 'in' : 'us';
  var q = location.search, m = q.match(/[?&]region=(bd|in|intl)\b/);
  if (m) R = m[1] === 'intl' ? 'us' : m[1];
  de.setAttribute('data-region', R === 'us' ? 'intl' : R);
  var ENDED = Date.now() >= Date.parse('2027-01-01T00:00:00+06:00');

  /* Prices: same as /pricing/ (assets/v3/site.js). f = founding, r = regular */
  var PACKS = [
    { id: 'automate', name: 'AI Agent for Your Inbox', form: 'AI agent', f: { bd: 3499, us: 179, in: 5499 }, r: { bd: 4999, us: 249, in: 7999 }, short: 'Every message answered, day and night' },
    { id: 'launch', name: 'Launch Your Website', form: 'Website or landing page', f: { bd: 5499, us: 279, in: 9999 }, r: { bd: 7999, us: 399, in: 14999 }, short: 'A professional home for your brand' },
    { id: 'bookings', name: 'Take Bookings Online', form: 'Website or landing page', f: { bd: 8499, us: 419, in: 14999 }, r: { bd: 11999, us: 599, in: 21999 }, short: 'Your website takes bookings and orders for you' },
    { id: 'full', name: 'Run Everything Online', form: 'AI agent', f: { bd: 12499, us: 629, in: 22999 }, r: { bd: 17999, us: 899, in: 32999 }, short: 'Website, AI agent and automations, connected' },
    { id: 'grow', name: 'Grow Every Month', form: 'Ads and marketing', per: true, f: { bd: 10499, us: 449, in: 17499 }, r: { bd: 14999, us: 649, in: 24999 }, short: 'Ads and short videos, every month' }
  ];
  var AIPLAN = { bd: 2499, us: 99, in: 3999 };
  function cur(n) { return R === 'bd' ? '৳' + n.toLocaleString('en-US') : R === 'in' ? '₹' + n.toLocaleString('en-IN') : '$' + n.toLocaleString('en-US'); }
  function now(p) { return cur((ENDED ? p.r : p.f)[R]); }
  function esc(s) { var x = d.createElement('div'); x.textContent = s; return x.innerHTML; }
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Header, menu, progress bar, mobile action bar */
  var hdr = d.querySelector('.hdr'), mb = d.getElementById('menu-btn'), nav = d.getElementById('nav');
  function closeNav() { nav.classList.remove('open'); mb.setAttribute('aria-expanded', 'false'); de.style.overflow = ''; }
  if (mb && nav) {
    mb.addEventListener('click', function () { var o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', String(o)); de.style.overflow = o ? 'hidden' : ''; });
    nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeNav); });
  }
  var bar = d.createElement('div'); bar.className = 'scroll-bar'; d.body.appendChild(bar);
  var mbar = d.querySelector('.mbar'), heroEnd = d.querySelector('.hero .ctas'), contact = d.getElementById('contact');
  function onScroll() {
    var y = scrollY; if (hdr) hdr.classList.toggle('sc', y > 8);
    bar.style.transform = 'scaleX(' + (y / ((de.scrollHeight - de.clientHeight) || 1)) + ')';
    if (mbar && heroEnd) {
      var past = heroEnd.getBoundingClientRect().bottom < 0;
      var atForm = contact && contact.getBoundingClientRect().top < innerHeight * .6 && contact.getBoundingClientRect().bottom > 0;
      mbar.classList.toggle('on', past && !atForm);
    }
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* Count-up (numbers are already correct in the HTML) */
  if (!reduce && 'IntersectionObserver' in window) {
    var co = new IntersectionObserver(function (es) { es.forEach(function (e) {
      if (!e.isIntersecting) return; co.unobserve(e.target);
      var el = e.target, to = +el.dataset.count, suf = el.dataset.suffix || '', t0 = performance.now();
      (function step(t) { var k = Math.min(1, (t - t0) / 1200), v = Math.round(to * (1 - Math.pow(1 - k, 4))); el.textContent = v + suf; if (k < 1) requestAnimationFrame(step); })(t0);
    }); }, { threshold: .6 });
    d.querySelectorAll('[data-count]').forEach(function (n) { co.observe(n); });
  }

  /* Live chat demo */
  var chat = d.getElementById('chat');
  if (chat) {
    var script = [
      { w: 'c', t: 'Hi! Is the black hoodie available in size L?' },
      { w: 'b', t: 'Hi! Yes, the black hoodie is in stock in L. Want me to reserve one for you?' },
      { w: 'c', t: 'Great. How fast is delivery?' },
      { w: 'b', t: 'Usually 1–2 days. Shall I place the order for you?' },
      { w: 'c', t: 'Yes, please!' },
      { w: 'b', t: 'Done! Just share your name, phone number and address, and we’ll confirm shortly.' },
      { w: 's', t: '✓ Order #1042 saved to Google Sheets' }
    ];
    var i = 0, running = false;
    var bub = function (m) { var b = d.createElement('div'); b.className = 'bub ' + m.w; b.textContent = m.t; chat.appendChild(b); while (chat.children.length > 8) chat.removeChild(chat.firstChild); };
    var add = function () {
      if (i >= script.length) { setTimeout(function () { chat.innerHTML = ''; i = 0; add(); }, 3800); return; }
      var m = script[i];
      var put = function () { bub(m); i++; setTimeout(add, m.w === 'c' ? 900 : 1500); };
      if (m.w === 'b') { var ty = d.createElement('div'); ty.className = 'typing'; ty.innerHTML = '<i></i><i></i><i></i>'; chat.appendChild(ty); setTimeout(function () { ty.remove(); put(); }, 1100); }
      else put();
    };
    /* Show the first two messages straight away so the phone is never empty */
    bub(script[0]); bub(script[1]); i = 2;
    if (reduce) { script.slice(2).forEach(bub); }
    else if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { if (es[0].isIntersecting && !running) { running = true; setTimeout(add, 1200); } }).observe(chat);
  }

  /* Use-case tabs */
  var rows = d.getElementById('rows');
  if (rows) {
    var inds = [
      [['Answering the same price and size questions all day', 'Questions answered and orders taken around the clock'], ['Copying orders into a notebook or spreadsheet', 'Every order saved to your sheet automatically'], ['Losing customers who message late at night', 'Customers get an instant reply and confirmation']],
      [['Menu and price questions flood your inbox', 'Your AI agent shares the menu and takes bookings'], ['Table bookings taken over the phone', 'Reservations confirmed automatically'], ['Paying high commission on every app order', 'Regulars order direct from your own link']],
      [['Reception tied up on the phone all day', 'Clients book online or through chat'], ['Clients forget their appointments', 'Automatic reminders before every visit'], ['Bookings written on paper', 'Every booking in one simple dashboard']],
      [['Admission questions answered one by one', 'Questions answered and sign-ups collected instantly'], ['Fees and attendance tracked by hand', 'Fees, attendance and SMS to parents in one place'], ['Social pages go quiet for weeks', 'Fresh short videos every week']],
      [['Leads scattered across calls, messages and comments', 'Every enquiry captured in one place'], ['Every quote written from scratch', 'Professional quotes sent in one click'], ['Follow-ups slip through the cracks', 'Follow-ups sent automatically']]
    ];
    var pick = function (n) {
      d.querySelectorAll('[data-tab]').forEach(function (b) { b.setAttribute('aria-selected', String(+b.dataset.tab === n)); });
      rows.innerHTML = inds[n].map(function (r, k) { return '<div class="cmp-r" style="animation-delay:' + (k * .07) + 's"><div>' + esc(r[0]) + '</div><div>' + esc(r[1]) + '</div></div>'; }).join('');
    };
    d.querySelectorAll('[data-tab]').forEach(function (b) { b.addEventListener('click', function () { pick(+b.dataset.tab); b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduce ? 'auto' : 'smooth' }); }); });
    pick(0);
  }

  /* Pricing teaser */
  var tease = d.getElementById('pt-list');
  if (tease) {
    tease.innerHTML = ['automate', 'launch', 'bookings', 'full'].map(function (id) {
      var p = PACKS.filter(function (x) { return x.id === id; })[0];
      return '<a class="pt-i" href="/pricing/"><div><b>' + p.name + '</b><span>' + p.short + '</span></div><strong>' + now(p) + (ENDED ? '' : '<small>Founding price</small>') + '</strong></a>';
    }).join('') + '<p class="pt-f">One-time prices. The AI agent includes its first month of AI plan, then ' + cur(AIPLAN[R]) + '/month. Everything else is on the pricing page.</p>';
  }
  d.querySelectorAll('[data-founding]').forEach(function (el) { if (ENDED) el.hidden = true; });
  d.querySelectorAll('[data-bd]').forEach(function (el) { if (R !== 'bd') el.hidden = true; });
  d.querySelectorAll('[data-bkash]').forEach(function (el) { if (R !== 'bd') el.textContent = el.textContent.replace(' with bKash', ''); });

  /* Lead capture */
  function send(data) {
    return fetch('/api/lead.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      .then(function (r) { return r.json().catch(function () { return { ok: false }; }); });
  }
  function validContact(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || v.replace(/\D/g, '').length >= 8; }
  function waWith(lines) { window.open('https://wa.me/' + WA_NUM + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener'); }
  function track(ev) { try { if (window.fbq) fbq('track', 'Lead'); if (window.gtag) gtag('event', 'generate_lead', { method: ev }); } catch (e) {} }

  var form = d.getElementById('demo-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = new FormData(form), name = (f.get('name') || '').trim(), ct = (f.get('contact') || '').trim();
      var err = d.getElementById('form-error'), btn = form.querySelector('button[type=submit]');
      if (!name || !ct) { err.textContent = 'Please add your name and an email or WhatsApp number.'; err.hidden = false; return; }
      if (!validContact(ct)) { err.textContent = 'Please add an email, or a phone number with country code.'; err.hidden = false; return; }
      err.hidden = true;
      var biz = (f.get('business') || '').trim(), link = (f.get('link') || '').trim();
      var lines = ["Hi ScaleItUp, I'd like a free demo.", '', 'Name: ' + name];
      if (biz) lines.push('Business: ' + biz);
      lines.push('Contact: ' + ct);
      if (link) lines.push('Page/website: ' + link);
      lines.push('Interested in: ' + f.get('service'));
      var done = function () { form.hidden = true; d.getElementById('thanks').hidden = false; track('form'); };
      btn.disabled = true; btn.textContent = 'Sending…';
      send({ name: name, phone: ct, business: biz, type: f.get('service'), message: link ? 'Page/website: ' + link : '', page: location.pathname + '#contact' })
        .then(function (r) { if (!(r && r.ok)) waWith(lines); done(); })
        .catch(function () { waWith(lines); done(); })
        .then(function () { btn.disabled = false; btn.textContent = 'Request my free demo'; });
    });
    var pm = q.match(/[?&]plan=([a-z-]+)/);
    if (pm) { var pp = PACKS.filter(function (x) { return x.id === pm[1]; })[0], sel = form.querySelector('select[name=service]'); if (pp && sel) sel.value = pp.form; }
  }

  /* Popup: every [data-lead] button opens it */
  var ov = d.createElement('div');
  ov.className = 'su-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-labelledby', 'su-t');
  ov.innerHTML = '<div class="su-m"><div class="su-hd"><button class="su-x" type="button" aria-label="Close">×</button>' +
    '<b id="su-t">Get your free demo</b><p>Tell us about your business. We build a working demo in 24 hours, and you only pay if you want it.</p>' +
    (ENDED ? '' : '<span class="su-fo">Founding prices until 31 December</span>') + '</div>' +
    '<form class="su-f" novalidate>' +
    '<div class="su-2"><label>Your name<input name="name" autocomplete="name" required placeholder="Your name"></label>' +
    '<label>Email or WhatsApp<input name="phone" type="text" inputmode="email" autocomplete="email" required placeholder="you@company.com or +880…"></label></div>' +
    '<div class="su-2"><label>Business name<input name="business" placeholder="Business name"></label>' +
    '<label>Business type<select name="type"><option value="">Choose one</option><option>Restaurant / café</option><option>Clinic / dental</option><option>Beauty parlour / salon</option><option>Gym / fitness</option><option>Coaching / school</option><option>Online shop / e-commerce</option><option>Agency / service business</option><option>Startup / SaaS</option><option>Other</option></select></label></div>' +
    '<label>Package<select name="package"><option value="">Not sure yet, help me choose</option>' + PACKS.map(function (p) { return '<option value="' + p.name + '" data-id="' + p.id + '">' + p.name + ' · ' + now(p) + (p.per ? '/month' : '') + '</option>'; }).join('') + '</select></label>' +
    '<label>What should it do? <span style="font-weight:400;color:#8A8A8A">(optional)</span><textarea name="message" rows="3" placeholder="e.g. take orders online, book appointments, send reminders"></textarea></label>' +
    '<div class="su-hp" aria-hidden="true"><label>Website<input name="website" tabindex="-1" autocomplete="off"></label></div>' +
    '<div class="su-err" aria-live="polite"></div>' +
    '<button class="su-go" type="submit">Request my free demo</button>' +
    '<div class="su-tr"><span>Free demo in 24 hours</span><span>Nothing to pay before you approve</span><span>90 days of free fixes</span></div>' +
    '<a class="su-or" href="' + WA + '" target="_blank" rel="noopener">Prefer WhatsApp? Chat with us →</a></form>' +
    '<div class="su-ok" hidden><div class="ok">✓</div><b>Request received!</b><p>Thank you. We usually reply within an hour, always within 24 hours, by email or WhatsApp.</p>' +
    '<a class="btn btn-p" href="' + WA + '" target="_blank" rel="noopener">Message us on WhatsApp</a></div></div>';
  d.body.appendChild(ov);
  var pf = ov.querySelector('form'), ok = ov.querySelector('.su-ok'), perr = ov.querySelector('.su-err'), go = ov.querySelector('.su-go'), last = null, pkSel = pf.querySelector('select[name=package]');
  function open(e) {
    if (e) e.preventDefault();
    if (nav && nav.classList.contains('open')) closeNav();
    last = d.activeElement; pf.hidden = false; ok.hidden = true; perr.textContent = '';
    var a = e && e.currentTarget, mm = a && a.getAttribute && (a.getAttribute('href') || '').match(/[?&]plan=([a-z-]+)/);
    if (mm) Array.prototype.forEach.call(pkSel.options, function (o) { if (o.getAttribute('data-id') === mm[1]) pkSel.value = o.value; });
    ov.classList.add('on'); de.style.overflow = 'hidden';
    if (matchMedia('(pointer:fine)').matches) setTimeout(function () { var f = pf.querySelector('input[name=name]'); if (f) f.focus(); }, 250);
  }
  function close() { ov.classList.remove('on'); de.style.overflow = ''; if (last && last.focus) last.focus(); }
  window.suOpenLead = open;
  ov.querySelector('.su-x').addEventListener('click', close);
  ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && ov.classList.contains('on')) close(); });
  d.querySelectorAll('[data-lead]').forEach(function (a) { a.addEventListener('click', open); });
  if (location.hash === '#demo-request') open();
  pf.addEventListener('submit', function (e) {
    e.preventDefault();
    var o = {}; new FormData(pf).forEach(function (v, k) { o[k] = String(v).trim(); });
    if (!o.name) { perr.textContent = 'Please add your name.'; return; }
    if (!validContact(o.phone || '')) { perr.textContent = 'Please add an email, or a phone number with country code.'; return; }
    if (o.package) { var po = pkSel.options[pkSel.selectedIndex]; o.message = 'Package: ' + (po ? po.textContent : o.package) + (o.message ? '\n' + o.message : ''); }
    delete o.package; o.page = location.pathname;
    var lines = ["Hi ScaleItUp, I'd like a free demo.", '', 'Name: ' + o.name, 'Contact: ' + o.phone];
    if (o.business) lines.push('Business: ' + o.business);
    if (o.type) lines.push('Type: ' + o.type);
    if (o.message) lines.push(o.message);
    var finish = function () { pf.reset(); pf.hidden = true; ok.hidden = false; track('popup'); };
    go.disabled = true; go.textContent = 'Sending…'; perr.textContent = '';
    send(o).then(function (r) { if (!(r && r.ok)) waWith(lines); finish(); })
      .catch(function () { waWith(lines); finish(); })
      .then(function () { go.disabled = false; go.textContent = 'Request my free demo'; });
  });
})();
