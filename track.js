/* Pricing section loader (home page only). Runs before the owner check so it shows for everyone. */
(function () {
  if (location.pathname !== '/' && location.pathname !== '/index.html') return;
  var s = document.createElement('script'); s.src = '/assets/pricing-v11.js?v=1'; s.defer = true;
  document.head.appendChild(s);
})();
/* ScaleItUp BD tracking: GA4 + Meta Pixel + lead/demo-open log to Google Sheet.
   Fill the three IDs below. Any one left empty is simply skipped.
   Your own visits: open any page once with ?owner=1 to stop logging this browser (?owner=0 to undo). */
(function () {
  var GA4_ID = 'G-VS7N0GEPS0';      // e.g. 'G-XXXXXXXXXX'  (GA4 > Admin > Data streams)
  var PIXEL_ID = '4578724345699885';    // e.g. '1234567890123456'  (Meta Events Manager)
  var SHEET_URL = 'https://script.google.com/macros/s/AKfycbzuTZaoSjbo03VswtwY1szzM-mJtEmBjsFf8WLVXwMvRrYcFxoSZM6ZFSEDz8t51A0i/exec';   // Apps Script web app URL ending in /exec

  var qs = new URLSearchParams(location.search);
  try {
    if (qs.get('owner') === '1') localStorage.setItem('siu_owner', '1');
    if (qs.get('owner') === '0') localStorage.removeItem('siu_owner');
  } catch (e) {}
  var isOwner = false;
  try { isOwner = localStorage.getItem('siu_owner') === '1'; } catch (e) {}
  if (isOwner) { window.siuTrackLead = function () {}; return; }

  // ---- GA4 ----
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;
  // Third-party scripts load after the page has painted (keeps phones fast); events queue until then.
  function later(fn) {
    if (document.readyState === 'complete') setTimeout(fn, 1);
    else window.addEventListener('load', function () { setTimeout(fn, 1); });
  }
  if (GA4_ID) {
    gtag('js', new Date()); gtag('config', GA4_ID);
    later(function () {
      var s = document.createElement('script');
      s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA4_ID;
      document.head.appendChild(s);
    });
  }

  // ---- Meta Pixel ----
  if (!/^\d{10,20}$/.test(PIXEL_ID)) PIXEL_ID = '';
  if (PIXEL_ID) {
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; later(function () { t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s) }) }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', PIXEL_ID); fbq('track', 'PageView');
  }

  function ga(name, params) { if (GA4_ID) gtag('event', name, params || {}); }
  function px(name, params, custom) { if (PIXEL_ID && window.fbq) fbq(custom ? 'trackCustom' : 'track', name, params || {}); }
  function sheet(row) {
    if (!SHEET_URL) return;
    row.page = location.pathname + location.search;
    row.referrer = document.referrer || '';
    row.device = /Mobi|Android/i.test(navigator.userAgent) ? 'mobile' : 'desktop';
    row.utm = ['utm_source', 'utm_medium', 'utm_campaign'].map(function (k) { return qs.get(k) || ''; }).join('|');
    var body = JSON.stringify(row);
    if (navigator.sendBeacon) navigator.sendBeacon(SHEET_URL, new Blob([body], { type: 'text/plain' }));
    else fetch(SHEET_URL, { method: 'POST', mode: 'no-cors', body: body });
  }

  // ---- Demo opened (the money signal: a lead is looking at their demo) ----
  var m = location.pathname.match(/^\/demo\/([^\/]+)\/?/);
  var demo = m ? m[1] : (location.pathname.indexOf('/demo') === 0 ? (qs.get('shop') || qs.get('type') || 'demo-hub') : '');
  if (demo) {
    var key = 'siu_demo_' + demo, first = true;
    try { first = !sessionStorage.getItem(key); sessionStorage.setItem(key, '1'); } catch (e) {}
    if (first) {
      ga('demo_open', { demo: demo });
      px('ViewContent', { content_name: demo, content_category: 'demo' });
      px('DemoOpen', { demo: demo }, true);   // custom event: build a 'opened their demo' audience
      sheet({ type: 'demo_open', demo: demo });
    }
  }

  // ---- WhatsApp clicks ----
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="wa.me"]');
    if (!a) return;
    var where = a.getAttribute('aria-label') || (a.textContent || '').trim().slice(0, 40);
    ga('whatsapp_click', { location: where, demo: demo || '' });
    px('Contact', { content_name: demo || 'site' });
    sheet({ type: 'whatsapp_click', demo: demo || '', note: where });
  }, true);

  // ---- Form lead: called by the site form before it opens WhatsApp ----
  window.siuTrackLead = function (d) {
    ga('generate_lead', { service: d.service || '' });
    px('Lead', { content_name: d.service || '' });
    sheet({ type: 'lead', name: d.name, business: d.business, contact: d.contact, link: d.link, service: d.service });
  };

  // ---- Popup form (assets/lead.js -> /api/lead.php): mirror successful leads ----
  if (window.fetch) {
    var _fetch = window.fetch;
    window.fetch = function (url, opts) {
      var p = _fetch.apply(this, arguments);
      try {
        if (String(url).indexOf('/api/lead.php') !== -1 && opts && opts.body) {
          var d = JSON.parse(opts.body);
          p.then(function (r) { return r.clone().json(); }).then(function (r) {
            if (r && r.ok) window.siuTrackLead({ name: d.name, business: d.business, contact: d.phone, link: d.message, service: d.type });
          }).catch(function () {});
        }
      } catch (e) {}
      return p;
    };
  }
})();
