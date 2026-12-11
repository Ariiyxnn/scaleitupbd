/* ScaleItUp pricing section v7 (2026-12-11). v6 made shorter: monthly plans and the full service list sit behind a "See all prices" button. Loaded by /track.js on the home page only.
   Adds the Pricing section above the Founding Client Program, a "Pricing" nav link before FAQ,
   a "We also do" strip in Services, the new services in the contact form, and changes "30 days"
   of free fixes to 90 days.

   Rules this file keeps (and checks on every load, see checkPrices):
   - ONE price per service, in taka, the same for everyone. No regular/offer pairs, no region switch.
   - Visitors in Bangladesh (time zone Asia/Dhaka) see taka prices. Visitors elsewhere see the same
     plans and services with "fixed USD quote after your free demo" and no price at all, so nobody
     ever sees two rates for the same service.
   - Every bundle is made only of single services and costs less than those services bought separately.
   - Monthly plans show the monthly saving against the separate monthly services.
   - Founding clients get perks (price locked for a year, an extra month of Care, priority support),
     not a lower price. */
(function () {
  if (window.__siuPricing) return; window.__siuPricing = true;

  var CHECK = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

  // ---------- The one price list (taka) ----------
  var P = {
    website: 4999, shop: 12999, ordering: 6999, custom: 14999,
    aiSetup: 4999, aiPlan: 1500, automation: 2999,
    ads: 3999, reels: 8000, seo: 4999, care: 999
  };
  // Names used wherever a service's price is shown. The check below makes sure each appears with one price.
  var NAME = {
    website: 'Business website', shop: 'Online shop', ordering: 'Ordering or booking system', custom: 'Custom tool',
    aiSetup: 'AI agent setup', aiPlan: 'AI plan', automation: 'Automation',
    ads: 'Facebook and Instagram ads', reels: 'Short-form videos', seo: 'Local SEO', care: 'Care plan'
  };
  var MONTHLY_KEYS = { aiPlan: 1, ads: 1, reels: 1, seo: 1, care: 1 };

  // One-time bundles. parts = single services inside (ai1/ai3 = 1 or 3 months of AI plan).
  var BUNDLES = [
    {
      id: 'sell', name: 'Sell Online', tag: 'Your own shop, no marketplace cut', price: 13999,
      parts: ['shop', 'automation', 'care'],
      blurb: 'An online shop that takes payment and tracks every order for you.',
      items: ['Online shop with up to 50 products', '{PAY} and cash on delivery', 'Every order saved to your sheet, with a WhatsApp alert', 'Stock and order status in one place', '12 months of hosting and SSL', 'First month of Care plan included'],
      fit: 'Best for clothing, beauty, food and gadget sellers on Facebook.'
    },
    {
      id: 'growth', name: 'Growth', tag: 'Take orders and bookings yourself', popular: true, price: 9999,
      parts: ['website', 'ordering', 'automation', 'care'],
      blurb: 'A website plus the system that runs your daily work.',
      items: ['Business website up to 5 pages, with hosting', 'Online ordering or table and appointment booking', 'QR menu and staff dashboard', 'Every order saved to your sheet, with a WhatsApp alert', 'Direct orders with no delivery-app commission', 'First month of Care plan included'],
      fit: 'Best for restaurants, clinics, salons and gyms.'
    },
    {
      id: 'scale', name: 'Scale', tag: 'Your business answers 24/7', dark: true, price: 17999,
      parts: ['website', 'ordering', 'automation', 'care', 'aiSetup', 'ai3'],
      blurb: 'Everything in Growth, plus an AI agent that answers and sells for you.',
      items: ['AI agent on your website and Messenger or WhatsApp', 'Answers in Bangla, English or both, day and night', 'Takes orders and bookings, qualifies leads', 'Trained on your menu, services and prices', '3 months of AI plan included', 'Monthly report and priority support'],
      fit: 'Best for busy shops, restaurants and clinics. {AIAFTER3}'
    }
  ];
  var KIT = {
    id: 'kit', name: 'AI Sales Kit', tag: 'Already have a website or Facebook page?', price: 6999,
    parts: ['aiSetup', 'automation', 'ai1'],
    items: ['AI agent on Messenger, WhatsApp, Instagram or your site', 'Orders and leads saved to your sheet automatically', 'First month of AI plan included']
  };
  // Monthly plans: each one combines 2+ monthly services (Care on its own is in the service list).
  var MONTHLY = [
    { id: 'always', name: 'Always On', price: 1999, parts: ['care', 'aiPlan'], items: ['Care plan: updates, fixes, WhatsApp support', 'AI plan: your agent stays live and keeps learning', 'Monthly chat report'] },
    { id: 'partner', name: 'Growth Partner', price: 8999, parts: ['care', 'aiPlan', 'reels'], popular: true, items: ['Everything in Always On', '8 short videos a month, planned, filmed and edited', 'Ready to post on Reels, TikTok and Shorts'] },
    { id: 'customers', name: 'Get Customers', price: 9999, parts: ['ads', 'reels'], items: ['Facebook and Instagram ads run and tracked (ad spend separate)', '8 short videos a month, filmed at your business', 'Monthly results report: spend, messages, orders'] }
  ];
  var GROUPS = [
    { title: 'Websites and systems', rows: [
      { key: 'website', note: 'Up to 5 pages, hosting, SEO, WhatsApp and Google Maps set up' },
      { key: 'shop', note: 'Up to 50 products, {pay} and cash on delivery, order alerts' },
      { key: 'ordering', note: 'QR menu, online orders or bookings, staff dashboard' },
      { key: 'custom', note: 'Trackers, dashboards, stock systems. Fixed quote after a short call', from: true }
    ] },
    { title: 'AI and automation', rows: [
      { key: 'aiSetup', note: 'Trained on your business for Messenger, WhatsApp, Instagram or your site' },
      { key: 'aiPlan', note: 'Keeps your AI agent running, updated and learning' },
      { key: 'automation', note: 'Per workflow: orders to sheet, WhatsApp alerts, reminders or reports' }
    ] },
    { title: 'Getting customers', rows: [
      { key: 'ads', note: 'Targeting, testing and tracking. Ad spend paid separately' },
      { key: 'reels', note: '8 videos a month, filmed at your business and edited. {FILM}' },
      { key: 'seo', note: 'Rank higher on Google and Maps in your area' },
      { key: 'care', note: 'Updates, fixes and support after launch' }
    ] }
  ];
  var WHY = [
    ['Time', 'Weeks of learning tools, prompting and fixing', 'Live in days. You keep running your business'],
    ['The hard part', 'AI writes a draft. Domain, hosting, {PAYLOW}, WhatsApp API, Google Maps and forms are still on you', 'We connect everything and test it end to end'],
    ['When it breaks', 'You search for answers at midnight', '90 days of free fixes and a real person on WhatsApp'],
    ['Getting customers', 'A page nobody finds', 'SEO, Google Maps, ads and videos that bring people in'],
    ['Risk', 'Tool subscriptions and your time, with no result guaranteed', 'Free working demo first. Pay only if you like it']
  ];
  // Plan button -> contact form service
  var SERVICE_FOR = {
    sell: 'Online shop', growth: 'Website or landing page', scale: 'AI agent', kit: 'AI agent',
    always: 'AI agent', partner: 'Short-form content', customers: 'Ads and marketing'
  };

  // ---------- Region ----------
  var BD = false;
  try { BD = /^Asia\/(Dhaka|Dacca)$/.test(Intl.DateTimeFormat().resolvedOptions().timeZone); } catch (e) {}
  if (/[?&]region=bd\b/.test(location.search)) BD = true;      // for checking the page from abroad
  if (/[?&]region=intl\b/.test(location.search)) BD = false;   // for checking the page from Bangladesh

  function tk(n) { return '৳' + n.toLocaleString('en-US'); }
  function partValue(k) { return k === 'ai3' ? P.aiPlan * 3 : k === 'ai1' ? P.aiPlan : P[k]; }
  function sumParts(parts) { return parts.reduce(function (a, k) { return a + partValue(k); }, 0); }
  // Every price of a single service is printed through this, tagged, so the check can find it.
  function svcPrice(k, extra) {
    return '<span data-svc="' + k + '" data-price="' + P[k] + '">' + tk(P[k]) + (MONTHLY_KEYS[k] ? '/month' : '') + '</span>' + (extra || '');
  }
  function fill(t) {
    return t
      .replace('{PAY}', BD ? 'bKash' : 'Online payment')
      .replace('{pay}', BD ? 'bKash' : 'online payment')
      .replace('{PAYLOW}', BD ? 'bKash' : 'payments')
      .replace('{FILM}', BD ? 'Filming in Narayanganj and Dhaka' : 'Outside Bangladesh, you film and we plan and edit')
      .replace('{AIAFTER3}', BD ? 'After 3 months, the AI plan is ' + svcPrice('aiPlan') + '.' : 'After 3 months, the AI plan continues monthly.');
  }

  // ---------- Styles ----------
  var CSS = '' +
    '#pricing{max-width:1200px;margin:0 auto;padding:16px 32px 104px;color:#111628;font-family:Inter,system-ui,sans-serif}' +
    '#pricing .pr-eye{display:inline-flex;align-items:center;gap:10px;font-size:12px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:#4338CA}' +
    '#pricing .pr-eye::before{content:"";width:22px;height:1px;background:currentColor;opacity:.6}' +
    '#pricing h2{font-family:Manrope,sans-serif;font-weight:800;font-size:clamp(34px,4.3vw,56px);letter-spacing:-.035em;line-height:1.05;margin:14px 0 0;max-width:760px}' +
    '#pricing h3{font-family:Manrope,sans-serif;font-weight:800;font-size:clamp(24px,2.6vw,32px);letter-spacing:-.025em;line-height:1.15;margin:72px 0 0}' +
    '#pricing .pr-sub{font-size:16px;line-height:1.6;color:#525252;margin:10px 0 0;max-width:620px}' +
    '#pricing .pr-lead{font-size:18px;line-height:1.6;color:#525252;margin:18px 0 0;max-width:640px}' +
    '#pricing .pr-where{font-size:14px;font-weight:600;color:#4338CA;margin:14px 0 0;max-width:640px;line-height:1.5}' +
    '#pricing .pr-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;margin-top:40px;align-items:stretch}' +
    '#pricing .pr-card{position:relative;display:flex;flex-direction:column;min-width:0;background:#fff;border:1px solid #E4E8F1;border-radius:22px;padding:32px 28px;box-shadow:0 1px 2px rgba(17,22,40,.04),0 2px 8px -2px rgba(17,22,40,.04);transition:transform .45s cubic-bezier(.16,1,.3,1),box-shadow .45s ease}' +
    '#pricing .pr-card:hover{transform:translateY(-4px);box-shadow:0 30px 60px -30px rgba(17,22,40,.28)}' +
    '#pricing .pr-pop{border:2px solid #4F46E5}' +
    '#pricing .pr-badge{position:absolute;top:-13px;left:28px;background:#4F46E5;color:#fff;font-size:12px;font-weight:700;letter-spacing:.04em;padding:5px 12px;border-radius:999px}' +
    '#pricing .pr-dark{background:radial-gradient(120% 140% at 100% 0%,#231C70 0%,#111628 45%,#0A0B1F 100%);border-color:transparent;color:#fff;box-shadow:0 40px 90px -40px rgba(10,11,31,.6)}' +
    '#pricing .pr-name{font-family:Manrope,sans-serif;font-weight:800;font-size:22px;letter-spacing:-.02em}' +
    '#pricing .pr-tag{font-size:14px;color:#6B7183;margin-top:4px}' +
    '#pricing .pr-dark .pr-tag{color:#AEB6CC}' +
    '#pricing .pr-price{margin-top:26px;display:flex;align-items:baseline;flex-wrap:wrap;gap:4px 10px}' +
    '#pricing .pr-now{font-family:Manrope,sans-serif;font-weight:800;font-size:46px;letter-spacing:-.04em;line-height:1}' +
    '#pricing .pr-per{font-size:14px;color:#8E95A8}' +
    '#pricing .pr-dark .pr-per{color:#AEB6CC}' +
    '#pricing .pr-quote{margin-top:22px;font-family:Manrope,sans-serif;font-weight:800;font-size:20px;letter-spacing:-.02em;line-height:1.25}' +
    '#pricing .pr-quote small{display:block;font-family:Inter,system-ui,sans-serif;font-weight:500;font-size:13px;letter-spacing:0;color:#6B7183;margin-top:4px}' +
    '#pricing .pr-dark .pr-quote small{color:#AEB6CC}' +
    '#pricing .pr-offer{display:flex;align-items:center;flex-wrap:wrap;gap:6px 10px;margin-top:16px;padding:11px 14px;border-radius:14px;background:#EEF2FF;color:#3730A3;font-size:13px;font-weight:600}' +
    '#pricing .pr-offer b{font-family:Manrope,sans-serif;font-weight:800;font-size:16px;letter-spacing:-.01em;color:#111628}' +
    '#pricing .pr-offer em{font-style:normal;margin-left:auto;background:#4F46E5;color:#fff;border-radius:999px;padding:3px 10px;font-size:12px}' +
    '#pricing .pr-dark .pr-offer{background:rgba(165,180,252,.14);color:#C7D2FE}' +
    '#pricing .pr-dark .pr-offer b{color:#fff}' +
    '#pricing .pr-worth{font-size:13px;color:#6B7183;margin-top:10px}' +
    '#pricing .pr-blurb{font-size:15px;line-height:1.55;color:#525252;margin:18px 0 0}' +
    '#pricing .pr-dark .pr-blurb{color:#CFD1F2}' +
    '#pricing ul{list-style:none;padding:0;margin:22px 0 0;display:grid;gap:12px;font-size:15px;line-height:1.45}' +
    '#pricing li{display:flex;gap:10px;align-items:flex-start}' +
    '#pricing li svg{flex:none;margin-top:1px;color:#4F46E5}' +
    '#pricing .pr-dark li svg{color:#A5B4FC}' +
    '#pricing .pr-fit{font-size:13.5px;line-height:1.5;color:#6B7183;margin:22px 0 0;padding-top:18px;border-top:1px solid #E9EDF5}' +
    '#pricing .pr-dark .pr-fit{color:#AEB6CC;border-top-color:rgba(165,180,252,.16)}' +
    '#pricing .pr-cta{margin-top:auto;padding-top:26px}' +
    '#pricing .pr-btn{display:block;text-align:center;text-decoration:none;font-weight:600;font-size:16px;padding:15px 20px;border-radius:999px;background:#111628;color:#fff;transition:transform .35s cubic-bezier(.16,1,.3,1),background .25s}' +
    '#pricing .pr-btn:hover{transform:translateY(-2px);background:#2A3045;color:#fff}' +
    '#pricing .pr-pop .pr-btn,#pricing .pr-dark .pr-btn{background:#4F46E5;box-shadow:0 10px 30px -10px rgba(79,70,229,.7)}' +
    '#pricing .pr-pop .pr-btn:hover,#pricing .pr-dark .pr-btn:hover{background:#4338CA}' +
    '#pricing .pr-kit{display:grid;grid-template-columns:1.1fr 1fr auto;gap:28px;align-items:center;margin-top:20px;background:#fff;border:1px solid #E4E8F1;border-radius:22px;padding:28px}' +
    '#pricing .pr-kit > *{min-width:0}' +
    '#pricing .pr-kit ul{margin:0}' +
    '#pricing .pr-kit .pr-price{margin-top:14px}' +
    '#pricing .pr-kit .pr-now{font-size:38px}' +
    '#pricing .pr-kit .pr-btn{white-space:nowrap;padding:15px 26px}' +
    '#pricing .pr-kit .pr-cta{padding-top:0}' +
    '#pricing .pr-month{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;margin-top:32px}' +
    '#pricing .pr-month .pr-card{padding:28px 26px}' +
    '#pricing .pr-month .pr-price{margin-top:16px}' +
    '#pricing .pr-month .pr-now{font-size:38px}' +
    '#pricing .pr-save{display:inline-block;margin-top:10px;font-size:12px;font-weight:700;color:#3730A3;background:#EEF2FF;border-radius:999px;padding:4px 10px}' +
    '#pricing .pr-list{margin-top:32px;background:#fff;border:1px solid #E4E8F1;border-radius:22px;overflow:hidden}' +
    '#pricing .pr-row{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:16px;align-items:center;padding:18px 26px;border-top:1px solid #E9EDF5}' +
    '#pricing .pr-row b{display:block;font-family:Manrope,sans-serif;font-weight:800;font-size:16px;letter-spacing:-.01em}' +
    '#pricing .pr-row span.pr-note{display:block;font-size:14px;color:#6B7183;margin-top:3px;line-height:1.45}' +
    '#pricing .pr-rp{text-align:right;white-space:nowrap;font-family:Manrope,sans-serif;font-weight:800;font-size:18px;letter-spacing:-.02em}' +
    '#pricing .pr-rp i{font-style:normal;font-family:Inter,system-ui,sans-serif;font-weight:500;font-size:13px;color:#6B7183;margin-right:4px}' +
    '#pricing .pr-gh{padding:14px 26px;background:#F6F7FB;font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#4338CA;border-top:1px solid #E9EDF5}' +
    '#pricing .pr-gh:first-child{border-top:0}' +
    '#pricing .pr-gh + .pr-row{border-top:0}' +
    '#pricing .pr-why{margin-top:32px;background:#fff;border:1px solid #E4E8F1;border-radius:22px;overflow:hidden}' +
    '#pricing .pr-wr{display:grid;grid-template-columns:170px minmax(0,1fr) minmax(0,1fr);border-top:1px solid #E9EDF5}' +
    '#pricing .pr-wr:first-child{border-top:0}' +
    '#pricing .pr-wr > div{padding:16px 22px;font-size:15px;line-height:1.5}' +
    '#pricing .pr-wr > div:first-child{font-weight:700;font-family:Manrope,sans-serif}' +
    '#pricing .pr-wr > div:nth-child(2){color:#6B7183}' +
    '#pricing .pr-wr > div:nth-child(3){background:#F5F6FF;color:#111628;font-weight:500}' +
    '#pricing .pr-wh > div{font-size:12px !important;font-weight:700 !important;letter-spacing:.12em;text-transform:uppercase;color:#6B7183 !important;padding-top:14px !important;padding-bottom:14px !important}' +
    '#pricing .pr-wh > div:nth-child(3){color:#4338CA !important}' +
    '#pricing .pr-wnote{font-size:15px;line-height:1.6;color:#525252;margin:20px 0 0;max-width:780px}' +
    '#pricing .pr-small{font-size:14px;line-height:1.6;color:#6B7183;margin:28px 0 0;max-width:780px}' +
    '#pricing .pr-small b{color:#111628}' +
    '#pricing .pr-toggle-wrap{margin-top:40px}' +
    '#pricing .pr-promise{margin:24px 0 0;padding:16px 20px;border-radius:16px;background:#EEF2FF;color:#3730A3;font-size:15px;line-height:1.55;max-width:780px}' +
    '#pricing .pr-promise b{color:#111628}' +
    '#pricing .pr-toggle{font:600 16px Inter,system-ui,sans-serif;color:#111628;background:#fff;border:1px solid #D9DEEA;border-radius:999px;padding:14px 24px;cursor:pointer;transition:border-color .2s,background .2s}' +
    '#pricing .pr-toggle:hover{border-color:#4F46E5;background:#F5F6FF}' +
    '@media (max-width:980px){#pricing .pr-grid,#pricing .pr-month{grid-template-columns:1fr;max-width:560px}#pricing .pr-grid{gap:28px}#pricing .pr-kit{grid-template-columns:1fr;max-width:560px}#pricing .pr-list,#pricing .pr-why{max-width:560px}}' +
    '@media (max-width:980px){#pricing .pr-wr{grid-template-columns:1fr}#pricing .pr-wr > div{padding:10px 18px}#pricing .pr-wr > div:first-child{padding-top:16px}#pricing .pr-wr > div:nth-child(2)::before{content:"Doing it yourself: ";font-weight:600}#pricing .pr-wr > div:nth-child(3)::before{content:"With ScaleItUp: ";font-weight:700;color:#4338CA}#pricing .pr-wh{display:none}}' +
    '@media (max-width:640px){#pricing{padding:8px 20px 72px}#pricing .pr-grid{margin-top:32px}#pricing .pr-card{padding:26px 22px}#pricing .pr-now{font-size:40px}#pricing .pr-kit{padding:24px 22px}#pricing .pr-kit .pr-btn{white-space:normal}#pricing .pr-row{padding:16px 18px}#pricing .pr-gh{padding:12px 18px}#pricing .pr-rp{font-size:16px}#pricing .pr-lead{font-size:17px}#pricing h3{margin-top:56px}}' +
    '#siu-more{margin:20px 0 0;padding:0;font-family:Inter,system-ui,sans-serif}' +
    '#siu-more .mo-box{border:1px solid #E4E8F1;background:#fff;border-radius:22px;padding:24px 28px;display:flex;flex-wrap:wrap;align-items:center;gap:12px 18px}' +
    '#siu-more b{font-family:Manrope,sans-serif;font-weight:800;font-size:17px;color:#111628;margin-right:6px}' +
    '#siu-more .mo-chip{font-size:14px;font-weight:500;color:#3730A3;background:#EEF2FF;border-radius:999px;padding:7px 14px}' +
    '#siu-more a{margin-left:auto;font-weight:600;font-size:15px;color:#4338CA;text-decoration:none;white-space:nowrap}' +
    '@media (max-width:640px){#siu-more .mo-box{padding:20px}#siu-more a{margin-left:0}}' +
    '@media (prefers-reduced-motion:reduce){#pricing .pr-card,#pricing .pr-btn{transition:none}}';

  // ---------- Markup ----------
  function list(items) {
    return '<ul>' + items.map(function (t) { return '<li>' + CHECK + '<span>' + fill(t) + '</span></li>'; }).join('') + '</ul>';
  }
  function quoteBox() {
    return '<div class="pr-quote">Fixed quote in USD<small>Agreed in writing after your free demo</small></div>';
  }
  // Bundle price + what the same services cost one by one.
  function bundlePrice(b) {
    if (!BD) return quoteBox();
    var sum = sumParts(b.parts);
    return '<div class="pr-price"><span class="pr-now" data-bundle="' + b.id + '" data-price="' + b.price + '">' + tk(b.price) + '</span><span class="pr-per">one-time</span></div>' +
      '<div class="pr-offer"><span>As single services <b>' + tk(sum) + '</b></span><em>Save ' + Math.round((1 - b.price / sum) * 100) + '%</em></div>';
  }
  function cta(label, id) {
    return '<div class="pr-cta"><a class="pr-btn" href="#contact" data-plan="' + id + '">' + label + '</a></div>';
  }
  function bundleCard(b) {
    return '<div class="pr-card' + (b.dark ? ' pr-dark' : '') + (b.popular ? ' pr-pop' : '') + '">' +
      (b.popular ? '<div class="pr-badge">Most popular</div>' : '') +
      '<div class="pr-name">' + b.name + '</div><div class="pr-tag">' + b.tag + '</div>' +
      bundlePrice(b) +
      '<p class="pr-blurb">' + b.blurb + '</p>' + list(b.items) +
      '<p class="pr-fit">' + fill(b.fit) + '</p>' +
      cta('Get your free demo →', b.id) + '</div>';
  }
  function kitCard(k) {
    var after = BD ? '<div class="pr-worth">After the first month, the AI plan is ' + svcPrice('aiPlan') + '.</div>' : '';
    return '<div class="pr-kit">' +
      '<div><div class="pr-name">' + k.name + '</div><div class="pr-tag">' + k.tag + '</div>' + bundlePrice(k) + after + '</div>' +
      list(k.items) + '<div>' + cta('Get your free demo →', k.id) + '</div></div>';
  }
  function monthlyCard(m) {
    var price = BD
      ? '<div class="pr-price"><span class="pr-now" data-bundle="' + m.id + '" data-price="' + m.price + '">' + tk(m.price) + '</span><span class="pr-per">/month</span></div>' +
        '<div><span class="pr-save">Save ' + tk(sumParts(m.parts) - m.price) + ' a month vs separate</span></div>'
      : quoteBox();
    return '<div class="pr-card' + (m.popular ? ' pr-pop' : '') + '">' +
      (m.popular ? '<div class="pr-badge">Best value</div>' : '') +
      '<div class="pr-name">' + m.name + '</div>' + price + list(m.items) +
      cta('Ask about ' + m.name + ' →', m.id) + '</div>';
  }
  function singleRow(s) {
    var right = BD ? '<div class="pr-rp">' + (s.from ? '<i>from</i>' : '') + svcPrice(s.key) + '</div>' : '';
    return '<div class="pr-row"><div><b data-svc-name="' + s.key + '">' + NAME[s.key] + '</b><span class="pr-note">' + fill(s.note) + '</span></div>' + right + '</div>';
  }
  function whyTable() {
    return '<div class="pr-wr pr-wh"><div></div><div>Doing it yourself with AI</div><div>With ScaleItUp</div></div>' +
      WHY.map(function (w) { return '<div class="pr-wr"><div>' + w[0] + '</div><div>' + fill(w[1]) + '</div><div>' + w[2] + '</div></div>'; }).join('');
  }

  // ---------- Self-check: one price per service, bundles cheaper than their parts ----------
  function checkPrices(root) {
    var errors = [], seen = {};
    root.querySelectorAll('[data-svc]').forEach(function (el) {
      var k = el.getAttribute('data-svc'), v = el.getAttribute('data-price');
      if (String(P[k]) !== v) errors.push(NAME[k] + ' shown at ' + v + ', list price ' + P[k]);
      (seen[k] = seen[k] || {})[v] = 1;
    });
    Object.keys(seen).forEach(function (k) { if (Object.keys(seen[k]).length > 1) errors.push(NAME[k] + ' has more than one price'); });
    Object.keys(P).forEach(function (k) {
      var n = root.querySelectorAll('[data-svc-name="' + k + '"]').length;
      if (n !== 1) errors.push(NAME[k] + ' is listed ' + n + ' times in the service list');
    });
    BUNDLES.concat([KIT], MONTHLY).forEach(function (b) {
      if (b.parts.length < 2) errors.push(b.name + ' is just one service');
      if (b.price >= sumParts(b.parts)) errors.push(b.name + ' is not cheaper than its parts');
    });
    var text = root.textContent;
    if (BD && /\$\s?\d/.test(text)) errors.push('Dollar price shown to a Bangladesh visitor');
    if (!BD && /৳/.test(text)) errors.push('Taka price shown to a visitor outside Bangladesh');
    if (root.querySelector('s,del')) errors.push('Struck-through price found');
    window.siuPriceCheck = { ok: errors.length === 0, errors: errors, region: BD ? 'bd' : 'intl' };
    if (errors.length && window.console) console.error('[pricing] check failed:', errors);
    return errors.length === 0;
  }

  // ---------- Build ----------
  function build() {
    var founding = document.getElementById('founding');
    if (!founding || document.getElementById('pricing')) return false;
    var anchor = founding.closest('section') || founding;

    var st = document.createElement('style'); st.id = 'pricing-css'; st.textContent = CSS;
    document.head.appendChild(st);

    var s = document.createElement('section');
    s.id = 'pricing';
    s.setAttribute('aria-labelledby', 'pricing-h');
    s.setAttribute('data-region', BD ? 'bd' : 'intl');
    s.innerHTML =
      '<div class="pr-eye">Pricing</div>' +
      '<h2 id="pricing-h">' + (BD ? 'Simple, fixed prices. One price for every service.' : 'Simple plans. One fixed price, agreed up front.') + '</h2>' +
      '<p class="pr-lead">We only take on work that saves you real hours or brings real customers: systems, AI agents, automation and growth. Every plan starts with a free working demo in 24 hours, and you pay only if you want it live.</p>' +
      (BD ? '' : '<p class="pr-where">Outside Bangladesh? We work remotely across time zones. You get a fixed price in US dollars, in writing, after your free demo. No hourly billing.</p>') +
      '<div class="pr-grid">' + BUNDLES.map(bundleCard).join('') + '</div>' +
      kitCard(KIT) +
      '<h3>Why not just do it yourself with AI?</h3>' +
      '<p class="pr-sub">You can. Here is what that really takes, and what you get with us instead.</p>' +
      '<div class="pr-why">' + whyTable() + '</div>' +
      '<p class="pr-promise"><b>Our promise:</b> if a free tool can do it for you, we’ll tell you on the free call and show you how.</p>' +
      '<p class="pr-wnote">We use AI too, that’s how we build fast and keep prices low. The difference: a person plans it, connects it, tests it and looks after it, so you get a result instead of a project.</p>' +
      '<div class="pr-toggle-wrap"><button type="button" class="pr-toggle" aria-expanded="false" aria-controls="pr-more">' + (BD ? 'See monthly plans and all prices' : 'See monthly plans and all services') + ' <span aria-hidden="true">↓</span></button></div>' +
      '<div id="pr-more" hidden>' +
      '<h3>Monthly plans</h3><p class="pr-sub">Keep everything running and bringing in customers after launch. Cancel any time.</p>' +
      '<div class="pr-month">' + MONTHLY.map(monthlyCard).join('') + '</div>' +
      '<h3 id="pricing-all">Every service, on its own</h3><p class="pr-sub">Need just one thing? Pick any service below.</p>' +
      '<div class="pr-list">' + GROUPS.map(function (g) {
        return '<div class="pr-gh">' + g.title + '</div>' + g.rows.map(singleRow).join('');
      }).join('') + '</div></div>' +
      '<p class="pr-small"><b>Founding clients:</b> our first 5 clients get their price locked for a year, an extra month of Care free and priority support. ' +
      '<b>Payment:</b> half to start, the rest when you’re happy. ' +
      (BD ? 'bKash, bank transfer or cash. ' : 'International clients pay by bank transfer. ') +
      'Every project gets a fixed written quote before we start.</p>';
    anchor.parentNode.insertBefore(s, anchor);
    checkPrices(s);
    var moreBox = s.querySelector('#pr-more'), tgl = s.querySelector('.pr-toggle');
    function openMore() { moreBox.hidden = false; tgl.setAttribute('aria-expanded', 'true'); tgl.parentNode.style.display = 'none'; }
    tgl.addEventListener('click', openMore);
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href="#pricing-all"]');
      if (a) openMore();
    });
    if (location.hash === '#pricing-all') openMore();

    // New services in the contact form's list, before "Not sure yet".
    document.querySelectorAll('select[name="service"]').forEach(function (sel) {
      var notSure = Array.prototype.find.call(sel.options, function (o) { return o.value === 'Not sure yet'; });
      ['Online shop', 'Ads and marketing', 'SEO and Google Maps'].forEach(function (v) {
        if (Array.prototype.some.call(sel.options, function (o) { return o.value === v; })) return;
        var o = document.createElement('option'); o.value = v; o.textContent = v;
        sel.insertBefore(o, notSure || null);
      });
    });

    // "We also do" strip at the end of Services.
    var svcSec = document.getElementById('services');
    if (svcSec && !document.getElementById('siu-more')) {
      var more = document.createElement('div');
      more.id = 'siu-more';
      more.innerHTML = '<div class="mo-box"><b>We also do</b>' +
        ['Online shops' + (BD ? ' with bKash' : ''), 'Ordering and booking systems', 'Facebook and Instagram ads', 'Short-form videos', 'Local SEO and Google ranking'].map(function (t) { return '<span class="mo-chip">' + t + '</span>'; }).join('') +
        '<a href="#pricing-all">' + (BD ? 'See all prices →' : 'See all services →') + '</a></div>';
      svcSec.appendChild(more);
    }

    // A plan button picks the matching service in the contact form and notes the plan in the message box.
    s.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[data-plan]');
      if (!a) return;
      var id = a.getAttribute('data-plan');
      var plan = BUNDLES.concat([KIT], MONTHLY).filter(function (b) { return b.id === id; })[0];
      var sel = document.querySelector('#demo-form select[name="service"]');
      if (sel && SERVICE_FOR[id]) {
        sel.value = SERVICE_FOR[id];
        sel.dispatchEvent(new Event('change', { bubbles: true }));
      }
      var box = document.querySelector('#demo-form textarea') || document.querySelector('textarea[name="message"]');
      if (box && !box.value.trim() && plan) box.value = 'I’m interested in the ' + plan.name + (MONTHLY.indexOf(plan) > -1 ? ' monthly plan.' : (plan === KIT ? '.' : ' bundle.'));
    });

    // Nav link before FAQ
    var nav = document.getElementById('nav');
    if (nav && !nav.querySelector('a[href="#pricing"]')) {
      var faq = nav.querySelector('a[href="#faq"]');
      var a = document.createElement('a');
      a.href = '#pricing'; a.className = 'lnk'; a.textContent = 'Pricing';
      if (faq) a.setAttribute('style', faq.getAttribute('style') || '');
      a.addEventListener('click', function () {
        if (nav.classList.contains('open')) {
          nav.classList.remove('open');
          var b = document.getElementById('menu-btn'); if (b) b.setAttribute('aria-expanded', 'false');
        }
      });
      if (faq) nav.insertBefore(a, faq); else nav.insertBefore(a, nav.querySelector('a.btn'));
    }

    if (location.hash === '#pricing' || location.hash === '#pricing-all') setTimeout(function () { var t = document.querySelector(location.hash); if (t) t.scrollIntoView(); }, 50);
    return true;
  }

  // Free fixes: 30 days -> 90 days
  function fixDays() {
    document.querySelectorAll('[data-count="30"]').forEach(function (el) {
      if (/day/i.test(el.getAttribute('data-suffix') || '') || /day/i.test(el.textContent)) el.setAttribute('data-count', '90');
    });
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n, hits = [];
    while ((n = w.nextNode())) {
      if (n.parentNode && /^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName)) continue;
      if (/\b30(\s| )days\b/.test(n.nodeValue)) hits.push(n);
    }
    hits.forEach(function (t) { t.nodeValue = t.nodeValue.replace(/\b30(\s| )days\b/g, '90$1days'); });
    w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    while ((n = w.nextNode())) {
      if (n.nodeValue.trim() !== '30') continue;
      for (var el = n.parentNode, k = 0; el && k < 3; el = el.parentNode, k++) {
        if (/^30\s*days?$/i.test(el.textContent.trim())) { n.nodeValue = n.nodeValue.replace('30', '90'); break; }
      }
    }
  }

  function run() {
    if (!build()) return;
    fixDays();
    window.addEventListener('load', function () { fixDays(); setTimeout(fixDays, 2500); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
