/* ScaleItUp pricing section v12 (2026-12-11). Lower, market-checked prices for a new agency (Dec 2026 BD research:
   AI chatbot SaaS ৳999–1,999/mo, done-for-you ৳2,500 setup; basic sites ৳7–15k; cheapest e-com ~৳12k), standard professional headings.
   v11: v10 with clearer, more professional headings and taglines.
   v10: Premium copy: calm names, no discount maths shown, each system leads with the work AI can't do for you.
   (Packages are still checked to cost less than their parts, but that is not displayed.)
   Based on v9: v8 plus outcome packages on top (cheapest first, each cheaper than its parts);
   single services become a compact list. Online shop now ৳7,999.
   Based on v8: Loaded by /track.js on the home page only.
   Simple price list, cheapest first: one-time services, then monthly services. No bundles.
   One taka price per service for everyone. Visitors in Bangladesh (time zone Asia/Dhaka) see taka;
   visitors elsewhere see the same services with a fixed USD quote after the free demo and no prices.
   Founding clients get perks, not a lower price. Also: "Pricing" nav link, "We also do" strip,
   new services in the contact form, plan buttons preselect the service, 30 -> 90 days of free fixes.
   checkPrices() runs on every load (window.siuPriceCheck). */
(function () {
  if (window.__siuPricing) return; window.__siuPricing = true;

  var CHECK = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

  var BD = false;
  try { BD = /^Asia\/(Dhaka|Dacca)$/.test(Intl.DateTimeFormat().resolvedOptions().timeZone); } catch (e) {}
  if (/[?&]region=bd\b/.test(location.search)) BD = true;
  if (/[?&]region=intl\b/.test(location.search)) BD = false;

  // One-time services, cheapest first. form = contact form service it preselects.
  var ONCE = [
    { key: 'automation', name: 'Automation', price: 1999, per: 'per workflow', form: 'Automation',
      tag: 'Stop doing the same task by hand',
      items: ['Orders or leads saved to a sheet automatically', 'WhatsApp alerts for new orders', 'Reminders and daily reports'] },
    { key: 'aiSetup', name: 'AI agent', price: 2499, per: 'setup', form: 'AI agent', plusPlan: true,
      tag: 'Answers customers day and night',
      items: ['On Messenger, WhatsApp, Instagram or your site', 'Trained on your prices, menu and services', 'Takes orders and bookings, in Bangla or English'] },
    { key: 'ordering', name: 'Website with ordering or booking', price: 4999, per: 'one-time', form: 'Website or landing page', popular: true,
      tag: 'Take orders and bookings yourself',
      items: ['Website with hosting, WhatsApp and Google Maps', 'Online orders, table or appointment booking, QR menu', 'Staff dashboard, no delivery-app commission'] },
    { key: 'shop', name: 'Online shop', price: 6999, per: 'one-time', form: 'Online shop',
      tag: 'Your own shop, no marketplace cut',
      items: ['Up to 50 products, with hosting', '{PAY} and cash on delivery', 'Order alerts and stock in one place'] },
    { key: 'custom', name: 'Custom tool', price: 9999, per: 'one-time', from: true, form: 'Custom tool',
      tag: 'Built around how you work',
      items: ['Trackers, dashboards, stock or staff systems', 'Replaces messy spreadsheets and paper', 'Fixed quote after a short call'] }
  ];
  // Monthly services, cheapest first.
  var MONTHLY = [
    { key: 'care', name: 'Care plan', price: 699, form: 'Not sure yet', note: 'Updates, fixes and WhatsApp support after launch' },
    { key: 'aiPlan', name: 'AI plan', price: 1499, form: 'AI agent', note: 'Keeps your AI agent running and learning. Needed with an AI agent' },
    { key: 'ads', name: 'Facebook and Instagram ads', price: 2999, form: 'Ads and marketing', note: 'We run, test and track your ads. Ad spend paid separately' },
    { key: 'reels', name: 'Short-form videos', price: 6000, form: 'Short-form content', note: '8 videos a month, filmed at your business and edited. {FILM}' }
  ];
  var ALL = ONCE.concat(MONTHLY);
  // Outcome packages, cheapest first. parts = single services inside (ai1/ai2 = months of AI plan, care1 = one month of Care).
  var PACKS = [
    { id: 'p-flow', name: 'Workflow Automation', price: 2999, form: 'Automation',
      parts: ['automation', 'auto2'],
      tag: 'Two everyday tasks that run themselves.',
      items: ['Orders or enquiries logged to one sheet automatically', 'Instant WhatsApp alerts to you or your staff', 'A daily or weekly summary report', 'Built on your current tools, no new app to learn'] },
    { id: 'p-messages', name: 'AI Concierge', price: 3999, form: 'AI agent',
      parts: ['aiSetup', 'automation', 'ai1'],
      tag: 'Automatic replies on Messenger, WhatsApp and Instagram.',
      items: ['Connected to your Messenger, WhatsApp Business and Instagram', 'Trained on your own prices, menu and policies, in Bangla and English', 'Hands hot leads to you on WhatsApp, logs every enquiry', 'Monitored and improved for the first month'] },
    { id: 'p-bookings', name: 'Booking System', price: 5999, form: 'Website or landing page', popular: true,
      parts: ['ordering', 'automation', 'care1'],
      tag: 'A website that takes bookings and orders.',
      items: ['Website with online booking or ordering, on your own domain', 'Staff dashboard and QR menu, built around how you work', 'Automatic WhatsApp confirmations and reminders', 'Google Maps listing connected, first month of Care'] },
    { id: 'p-sell', name: 'Online Store', price: 7999, form: 'Online shop',
      parts: ['shop', 'automation', 'care1'],
      tag: 'A complete online store with local payments.',
      items: ['Store with up to 50 products, set up with your photos', '{PAY} and cash on delivery, tested end to end', 'Orders logged automatically, with WhatsApp alerts', 'First month of Care'] },
    { id: 'p-auto', name: 'Complete System', price: 9999, form: 'AI agent', dark: true,
      parts: ['ordering', 'aiSetup', 'automation', 'ai2', 'care1'],
      tag: 'Website, bookings and AI replies in one system.',
      items: ['Everything in Booking System', 'AI Concierge that answers and takes orders for you', 'Two months of AI plan included', 'Priority support from the people who built it'] },
    { id: 'p-commerce', name: 'Commerce System', price: 11999, form: 'Online shop',
      parts: ['shop', 'aiSetup', 'automation', 'ai2', 'care1'],
      tag: 'Online store and AI sales assistant in one.',
      items: ['Everything in Online Store', 'AI Concierge that answers product questions and takes orders', 'Two months of AI plan included', 'Priority support from the people who built it'] }
  ];
  var GROW = { id: 'p-grow', name: 'Get customers', price: 7999, form: 'Ads and marketing', parts: ['ads', 'reels'],
    note: 'Ads managed for you, plus 8 short videos a month filmed at your business. Ad spend separate' };
  function partVal(k) { return k === 'auto2' ? priceOf('automation') : k === 'ai1' ? priceOf('aiPlan') : k === 'ai2' ? priceOf('aiPlan') * 2 : k === 'care1' ? priceOf('care') : priceOf(k); }
  function partsSum(b) { return b.parts.reduce(function (a, k) { return a + partVal(k); }, 0); }

  var WHY = [
    ['Time', 'Weeks of learning tools, prompting and fixing', 'Live in days. You keep running your business'],
    ['Setup', 'AI writes a draft. Domain, hosting, {PAYLOW}, WhatsApp API, Google Maps and forms are still on you', 'We connect everything and test it end to end'],
    ['Support', 'You search for answers at midnight', '90 days of free fixes and a real person on WhatsApp'],
    ['Growth', 'A page nobody finds', 'Google Maps, ads and videos that bring people in'],
    ['Risk', 'Tool subscriptions and your time, with no result guaranteed', 'Free working demo first. Pay only if you like it']
  ];

  function tk(n) { return '৳' + n.toLocaleString('en-US'); }
  function fill(t) {
    return t.replace('{PAY}', BD ? 'bKash' : 'Online payment')
      .replace('{PAYLOW}', BD ? 'bKash' : 'payments')
      .replace('{FILM}', BD ? 'Filming in Narayanganj and Dhaka' : 'Outside Bangladesh, you film and we plan and edit');
  }
  function priceOf(key) { for (var i = 0; i < ALL.length; i++) if (ALL[i].key === key) return ALL[i].price; }
  function tag(key, monthly) { return '<span data-svc="' + key + '" data-price="' + priceOf(key) + '">' + tk(priceOf(key)) + (monthly ? '/month' : '') + '</span>'; }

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
    '#pricing .pr-g5{grid-template-columns:repeat(5,minmax(0,1fr));gap:16px}#pricing .pr-g5 .pr-card{padding:28px 22px}#pricing .pr-g5 .pr-now{font-size:34px}#pricing .pr-g5 .pr-name{font-size:19px}#pricing .pr-g5 .pr-btn{font-size:15px;padding:13px 14px}#pricing .pr-g4{grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}#pricing .pr-g6 .pr-now{font-size:40px}#pricing .pr-g4 .pr-card{padding:28px 22px}#pricing .pr-g4 .pr-now{font-size:36px}#pricing .pr-g4 .pr-name{font-size:20px}#pricing .pr-g4 .pr-offer em{margin-left:0}' +
    '@media (max-width:1240px){#pricing .pr-g6{grid-template-columns:repeat(2,minmax(0,1fr))}#pricing .pr-g5{grid-template-columns:repeat(3,minmax(0,1fr))}#pricing .pr-g4{grid-template-columns:repeat(2,minmax(0,1fr))}}' +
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
    '@media (max-width:980px){#pricing .pr-grid,#pricing .pr-g6,#pricing .pr-g4,#pricing .pr-g5,#pricing .pr-month{grid-template-columns:1fr;max-width:560px}#pricing .pr-grid{gap:28px}#pricing .pr-kit{grid-template-columns:1fr;max-width:560px}#pricing .pr-list,#pricing .pr-why{max-width:560px}}' +
    '@media (max-width:980px){#pricing .pr-wr{grid-template-columns:1fr}#pricing .pr-wr > div{padding:10px 18px}#pricing .pr-wr > div:first-child{padding-top:16px}#pricing .pr-wr > div:nth-child(2)::before{content:"DIY with AI tools: ";font-weight:600}#pricing .pr-wr > div:nth-child(3)::before{content:"With ScaleItUp: ";font-weight:700;color:#4338CA}#pricing .pr-wh{display:none}}' +
    '@media (max-width:640px){#pricing{padding:8px 20px 72px}#pricing .pr-grid{margin-top:32px}#pricing .pr-card{padding:26px 22px}#pricing .pr-now{font-size:40px}#pricing .pr-kit{padding:24px 22px}#pricing .pr-kit .pr-btn{white-space:normal}#pricing .pr-row{padding:16px 18px}#pricing .pr-gh{padding:12px 18px}#pricing .pr-rp{font-size:16px}#pricing .pr-lead{font-size:17px}#pricing h3{margin-top:56px}}' +
    '#siu-more{margin:20px 0 0;padding:0;font-family:Inter,system-ui,sans-serif}' +
    '#siu-more .mo-box{border:1px solid #E4E8F1;background:#fff;border-radius:22px;padding:24px 28px;display:flex;flex-wrap:wrap;align-items:center;gap:12px 18px}' +
    '#siu-more b{font-family:Manrope,sans-serif;font-weight:800;font-size:17px;color:#111628;margin-right:6px}' +
    '#siu-more .mo-chip{font-size:14px;font-weight:500;color:#3730A3;background:#EEF2FF;border-radius:999px;padding:7px 14px}' +
    '#siu-more a{margin-left:auto;font-weight:600;font-size:15px;color:#4338CA;text-decoration:none;white-space:nowrap}' +
    '@media (max-width:640px){#siu-more .mo-box{padding:20px}#siu-more a{margin-left:0}}' +
    '@media (prefers-reduced-motion:reduce){#pricing .pr-card,#pricing .pr-btn{transition:none}}';

  function pack(b) {
    var sum = partsSum(b);
    var price = BD
      ? '<div class="pr-price"><span class="pr-now" data-pack="' + b.id + '">' + tk(b.price) + '</span><span class="pr-per">one-time</span></div>'
      : '<div class="pr-quote">Fixed quote in USD<small>Agreed in writing after your free demo</small></div>';
    return '<div class="pr-card' + (b.dark ? ' pr-dark' : '') + (b.popular ? ' pr-pop' : '') + '">' +
      (b.popular ? '<div class="pr-badge">Recommended</div>' : '') +
      '<div class="pr-name">' + b.name + '</div><div class="pr-tag">' + b.tag + '</div>' + price +
      '<ul>' + b.items.map(function (t) { return '<li>' + CHECK + '<span>' + fill(t) + '</span></li>'; }).join('') + '</ul>' +
      '<div class="pr-cta"><a class="pr-btn" href="#contact" data-plan="' + b.id + '">Request a free demo</a></div></div>';
  }
  function srow(x) {
    return '<div class="pr-row"><div><b data-svc-name="' + x.key + '">' + x.name + '</b><span class="pr-note">' + fill(x.items ? x.items.join('. ') : x.note) + '</span></div>' +
      (BD ? '<div class="pr-rp">' + (x.from ? '<i>from</i>' : '') + tag(x.key, !x.per) + (x.per === 'per workflow' ? '<i> /workflow</i>' : '') + (x.plusPlan ? '<i> + AI plan</i>' : '') + '</div>' : '') + '</div>';
  }
  function card(s) {
    var price = BD
      ? '<div class="pr-price">' + (s.from ? '<span class="pr-per">from</span>' : '') + '<span class="pr-now">' + tag(s.key) + '</span><span class="pr-per">' + s.per + '</span></div>' +
        (s.plusPlan ? '<div class="pr-worth">Plus AI plan ' + tag('aiPlan', true) + '</div>' : '')
      : '<div class="pr-quote">Fixed quote in USD<small>Agreed in writing after your free demo</small></div>';
    return '<div class="pr-card' + (s.popular ? ' pr-pop' : '') + '">' +
      (s.popular ? '<div class="pr-badge">Most popular</div>' : '') +
      '<div class="pr-name" data-svc-name="' + s.key + '">' + s.name + '</div><div class="pr-tag">' + s.tag + '</div>' + price +
      '<ul>' + s.items.map(function (t) { return '<li>' + CHECK + '<span>' + fill(t) + '</span></li>'; }).join('') + '</ul>' +
      '<div class="pr-cta"><a class="pr-btn" href="#contact" data-plan="' + s.key + '">Free demo →</a></div></div>';
  }
  function row(m) {
    return '<div class="pr-row"><div><b data-svc-name="' + m.key + '">' + m.name + '</b><span class="pr-note">' + fill(m.note) + '</span></div>' +
      (BD ? '<div class="pr-rp">' + tag(m.key, true) + '</div>' : '') + '</div>';
  }

  function checkPrices(root) {
    var errors = [], seen = {};
    root.querySelectorAll('[data-svc]').forEach(function (el) {
      var k = el.getAttribute('data-svc'); (seen[k] = seen[k] || {})[el.getAttribute('data-price')] = 1;
      if (String(priceOf(k)) !== el.getAttribute('data-price')) errors.push(k + ' shown at a different price');
    });
    Object.keys(seen).forEach(function (k) { if (Object.keys(seen[k]).length > 1) errors.push(k + ' has more than one price'); });
    var names = {};
    ALL.forEach(function (s) {
      if (names[s.name]) errors.push(s.name + ' defined twice'); names[s.name] = 1;
      var n = root.querySelectorAll('[data-svc-name="' + s.key + '"]').length;
      if (n !== 1) errors.push(s.name + ' listed ' + n + ' times');
    });
    [ONCE, MONTHLY].forEach(function (list) { for (var i = 1; i < list.length; i++) if (list[i].price < list[i - 1].price) errors.push(list[i].name + ' is out of price order'); });
    var text = root.textContent;
    if (BD && /\$\s?\d/.test(text)) errors.push('Dollar price shown to a Bangladesh visitor');
    if (!BD && /৳/.test(text)) errors.push('Taka price shown to a visitor outside Bangladesh');
    if (root.querySelector('s,del')) errors.push('Struck-through price found');
    PACKS.concat([GROW]).forEach(function (b) {
      if (b.parts.length < 2) errors.push(b.name + ' is just one service');
      if (b.price >= partsSum(b)) errors.push(b.name + ' is not cheaper than its parts');
    });
    for (var j = 1; j < PACKS.length; j++) if (PACKS[j].price < PACKS[j - 1].price) errors.push(PACKS[j].name + ' is out of price order');
    window.siuPriceCheck = { ok: errors.length === 0, errors: errors, region: BD ? 'bd' : 'intl' };
    if (errors.length && window.console) console.error('[pricing] check failed:', errors);
  }

  function build() {
    var founding = document.getElementById('founding');
    if (!founding || document.getElementById('pricing')) return false;
    var anchor = founding.closest('section') || founding;
    var st = document.createElement('style'); st.id = 'pricing-css'; st.textContent = CSS;
    document.head.appendChild(st);

    var s = document.createElement('section');
    s.id = 'pricing'; s.setAttribute('aria-labelledby', 'pricing-h'); s.setAttribute('data-region', BD ? 'bd' : 'intl');
    s.innerHTML =
      '<div class="pr-eye">Pricing</div>' +
      '<h2 id="pricing-h">Plans and pricing</h2>' +
      '<p class="pr-lead">Transparent, fixed prices. Every project starts with a free working demo within 24 hours, so you see the result before you pay.</p>' +
      (BD ? '' : '<p class="pr-where">Outside Bangladesh? We work remotely across time zones. You get a fixed price in US dollars, in writing, after your free demo. No hourly billing.</p>') +
      '<h3>Packages</h3><p class="pr-sub">Ready-made solutions for the most common business needs.</p>' +
      '<div class="pr-grid pr-g6">' + PACKS.map(pack).join('') + '</div>' +
      '<h3 id="pricing-all">Individual services</h3><p class="pr-sub">Each service at one fixed price, the same for every client.</p>' +
      '<div class="pr-list"><div class="pr-gh">One-time projects</div>' + ONCE.map(srow).join('') +
      '<div class="pr-gh">Monthly services</div>' + MONTHLY.map(function (m) { return srow(m); }).join('') +
      '<div class="pr-row"><div><b>Growth retainer</b><span class="pr-note">' + GROW.note + '</span></div>' +
      (BD ? '<div class="pr-rp"><span data-pack="p-grow">' + tk(GROW.price) + '/month</span></div>' : '') + '</div>' +
      '</div>' +
      '<h3>ScaleItUp vs. doing it yourself</h3>' +
      '<p class="pr-sub">What you get when a team sets it up and looks after it.</p>' +
      '<div class="pr-why"><div class="pr-wr pr-wh"><div></div><div>DIY with AI tools</div><div>With ScaleItUp</div></div>' +
      WHY.map(function (w) { return '<div class="pr-wr"><div>' + w[0] + '</div><div>' + fill(w[1]) + '</div><div>' + w[2] + '</div></div>'; }).join('') + '</div>' +
      '<p class="pr-promise"><b>Our promise:</b> if a free tool can do it for you, we’ll tell you on the free call and show you how.</p>' +
      '<p class="pr-wnote">We use AI too, it’s how we build in days instead of weeks. The difference is that a person plans it, connects it, tests it and stays responsible for it, so you get a system that works rather than a project to manage.</p>' +
      '<p class="pr-small"><b>Founding clients:</b> our first 5 clients get their price locked for a year, an extra month of Care free and priority support. ' +
      '<b>Payment:</b> half to start, the rest when you’re happy. ' + (BD ? 'bKash, bank transfer or cash. ' : 'International clients pay by bank transfer. ') +
      'Every project gets a fixed written quote before we start.</p>';
    anchor.parentNode.insertBefore(s, anchor);
    checkPrices(s);

    document.querySelectorAll('select[name="service"]').forEach(function (sel) {
      var notSure = Array.prototype.find.call(sel.options, function (o) { return o.value === 'Not sure yet'; });
      ['Online shop', 'Ads and marketing'].forEach(function (v) {
        if (Array.prototype.some.call(sel.options, function (o) { return o.value === v; })) return;
        var o = document.createElement('option'); o.value = v; o.textContent = v; sel.insertBefore(o, notSure || null);
      });
    });

    var svcSec = document.getElementById('services');
    if (svcSec && !document.getElementById('siu-more')) {
      var more = document.createElement('div'); more.id = 'siu-more';
      more.innerHTML = '<div class="mo-box"><b>We also do</b>' +
        ['Online shops' + (BD ? ' with bKash' : ''), 'Ordering and booking systems', 'Facebook and Instagram ads', 'Short-form videos'].map(function (t) { return '<span class="mo-chip">' + t + '</span>'; }).join('') +
        '<a href="#pricing-all">' + (BD ? 'See all prices →' : 'See all services →') + '</a></div>';
      svcSec.appendChild(more);
    }

    s.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[data-plan]'); if (!a) return;
      var svc = ALL.concat(PACKS, [GROW]).filter(function (x) { return x.key === a.getAttribute('data-plan') || x.id === a.getAttribute('data-plan'); })[0]; if (!svc) return;
      var sel = document.querySelector('#demo-form select[name="service"]');
      if (sel) { sel.value = svc.form; sel.dispatchEvent(new Event('change', { bubbles: true })); }
      var box = document.querySelector('#demo-form textarea') || document.querySelector('textarea[name="message"]');
      if (box && !box.value.trim()) box.value = 'I’m interested in: ' + svc.name + '.';
    });

    var nav = document.getElementById('nav');
    if (nav && !nav.querySelector('a[href="#pricing"]')) {
      var faq = nav.querySelector('a[href="#faq"]');
      var a = document.createElement('a'); a.href = '#pricing'; a.className = 'lnk'; a.textContent = 'Pricing';
      if (faq) a.setAttribute('style', faq.getAttribute('style') || '');
      a.addEventListener('click', function () {
        if (nav.classList.contains('open')) { nav.classList.remove('open'); var b = document.getElementById('menu-btn'); if (b) b.setAttribute('aria-expanded', 'false'); }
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
