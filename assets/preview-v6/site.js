/* ScaleItUp v6: header, menu, reveal, region prices, lead form. */
(function () {
  var d = document, de = d.documentElement;
  var WA_NUM = '8801601227435';
  var tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
  var R = /^Asia\/(Dhaka|Dacca)$/.test(tz) ? 'bd' : /^Asia\/(Kolkata|Calcutta)$/.test(tz) ? 'in' : 'us';
  var m = location.search.match(/[?&]region=(bd|in|intl)\b/); if (m) R = m[1] === 'intl' ? 'us' : m[1];
  var ENDED = Date.now() >= Date.parse('2027-01-01T00:00:00+06:00');
  var P = {
    automate: { f: { bd: 3499, us: 179, in: 5499 }, r: { bd: 4999, us: 249, in: 7999 } },
    launch: { f: { bd: 5499, us: 279, in: 9999 }, r: { bd: 7999, us: 399, in: 14999 } },
    bookings: { f: { bd: 8499, us: 419, in: 14999 }, r: { bd: 11999, us: 599, in: 21999 } },
    full: { f: { bd: 12499, us: 629, in: 22999 }, r: { bd: 17999, us: 899, in: 32999 } },
    aiplan: { f: { bd: 2499, us: 99, in: 3999 }, r: { bd: 2499, us: 99, in: 3999 } }
  };
  function cur(n) { return R === 'bd' ? '৳' + n.toLocaleString('en-US') : R === 'in' ? '₹' + n.toLocaleString('en-IN') : '$' + n.toLocaleString('en-US'); }
  d.querySelectorAll('[data-p]').forEach(function (el) { var p = P[el.getAttribute('data-p')]; if (p) el.textContent = cur((ENDED ? p.r : p.f)[R]); });
  d.querySelectorAll('[data-founding]').forEach(function (el) { if (ENDED) el.hidden = true; });
  d.querySelectorAll('[data-bd]').forEach(function (el) { if (R !== 'bd') el.hidden = true; });
  d.querySelectorAll('[data-bkash]').forEach(function (el) { if (R !== 'bd') el.textContent = 'Online shops'; });

  /* Header + mobile bar */
  var hdr = d.querySelector('.hdr'), mbar = d.querySelector('.mbar'), heroCta = d.querySelector('.hero .ctas'), contact = d.getElementById('contact');
  function onScroll() {
    hdr.classList.toggle('sc', scrollY > 8);
    if (mbar && heroCta) {
      var past = heroCta.getBoundingClientRect().bottom < 0, r = contact.getBoundingClientRect();
      mbar.classList.toggle('on', past && !(r.top < innerHeight * .8 && r.bottom > 0));
    }
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* Menu */
  var mb = d.getElementById('menu-btn'), nav = d.getElementById('nav');
  function closeNav() { nav.classList.remove('open'); mb.setAttribute('aria-expanded', 'false'); de.style.overflow = ''; }
  mb.addEventListener('click', function () { var o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', String(o)); de.style.overflow = o ? 'hidden' : ''; });
  nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeNav); });

  /* Reveal on scroll */
  var els = d.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (el, i) { if (el.closest('.hero')) { setTimeout(function () { el.classList.add('in'); }, 80 + i * 110); } else io.observe(el); });
  } else els.forEach(function (el) { el.classList.add('in'); });

  /* Lead form: save to /api/lead.php, WhatsApp fallback */
  function validContact(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || v.replace(/\D/g, '').length >= 8; }
  function track(ev) { try { if (window.fbq) fbq('track', 'Lead'); if (window.gtag) gtag('event', 'generate_lead', { method: ev }); } catch (e) {} }
  var form = d.getElementById('demo-form');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = new FormData(form), name = (f.get('name') || '').trim(), ct = (f.get('contact') || '').trim(), biz = (f.get('business') || '').trim();
    var err = d.getElementById('form-error'), btn = form.querySelector('button[type=submit]');
    if (!name || !ct) { err.textContent = 'Please add your name and an email or WhatsApp number.'; err.hidden = false; return; }
    if (!validContact(ct)) { err.textContent = 'Please add an email, or a phone number with country code.'; err.hidden = false; return; }
    err.hidden = true;
    var lines = ["Hi ScaleItUp, I'd like a free demo.", '', 'Name: ' + name]; if (biz) lines.push('Business: ' + biz); lines.push('Contact: ' + ct, 'Interested in: ' + f.get('service'));
    var wa = function () { window.open('https://wa.me/' + WA_NUM + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener'); };
    var done = function () { form.hidden = true; d.getElementById('thanks').hidden = false; track('form'); };
    btn.disabled = true; btn.textContent = 'Sending…';
    fetch('/api/lead.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: name, phone: ct, business: biz, type: f.get('service'), message: '', page: location.pathname + '#contact' }) })
      .then(function (r) { return r.json().catch(function () { return {}; }); })
      .then(function (r) { if (!(r && r.ok)) wa(); done(); }, function () { wa(); done(); })
      .then(function () { btn.disabled = false; btn.textContent = 'Request my free demo'; });
  });
})();
