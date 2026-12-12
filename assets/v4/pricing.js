/* ScaleItUp pricing page v4: renders packages and single services. Prices match assets/v3/site.js (Dec 2026). */
(function () {
  var d = document;
  var tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
  var R = /^Asia\/(Dhaka|Dacca)$/.test(tz) ? 'bd' : /^Asia\/(Kolkata|Calcutta)$/.test(tz) ? 'in' : 'us';
  var m = location.search.match(/[?&]region=(bd|in|intl)\b/);
  if (m) R = m[1] === 'intl' ? 'us' : m[1];
  var ENDED = Date.now() >= Date.parse('2027-01-01T00:00:00+06:00');
  var PACKS = [
    { id: 'automate', name: 'AI Agent for Your Inbox', after: 2, f: { bd: 3499, us: 179, in: 5499 }, r: { bd: 4999, us: 249, in: 7999 },
      best: 'Busy inboxes, any business', tag: 'Every message answered, day and night.',
      why: 'Customers who wait hours for a reply often buy somewhere else. This answers in seconds, in any language.',
      items: ['AI agent on WhatsApp, Messenger, Instagram or your site', 'Trained on your prices, services and policies', 'Hot leads sent to you, every enquiry saved to a sheet', 'First month of AI plan included'] },
    { id: 'launch', name: 'Launch Your Website', f: { bd: 5499, us: 279, in: 9999 }, r: { bd: 7999, us: 399, in: 14999 },
      best: 'Startups and new brands', tag: 'A professional home for your brand, live in days.',
      why: 'Look credible from day one and turn visitors into enquiries, without months of back-and-forth.',
      items: ['Custom website up to 5 pages, on your own domain', 'Google Maps, WhatsApp and contact form connected', 'Basic SEO and fast loading on phones', '2 automations, such as enquiries to WhatsApp and a sheet', '12 months of hosting and first month of Care'] },
    { id: 'bookings', name: 'Take Bookings Online', f: { bd: 8499, us: 419, in: 14999 }, r: { bd: 11999, us: 599, in: 21999 },
      best: 'Clinics, salons, gyms, restaurants, studios', tag: 'Your website books appointments and takes orders for you.',
      why: 'Bookings come in while you sleep, with no back-and-forth in your inbox and no commission to a third-party app.',
      items: ['Website with online booking, ordering or appointments', 'Staff dashboard, and a QR menu if you need one', '3 automations: confirmations, reminders and daily reports', 'First 2 months of Care included'] },
    { id: 'full', name: 'Run Everything Online', hl: true, after: 4, f: { bd: 12499, us: 629, in: 22999 }, r: { bd: 17999, us: 899, in: 32999 },
      best: 'Growing businesses that want one connected system', tag: 'Website, bookings or store, AI agent and automations, all connected.',
      why: 'One connected system instead of five tools that do not talk to each other. Built, tested and looked after by the same people.',
      items: ['Booking website or online store with your first 50 products, your choice', 'AI agent on every channel, taking bookings or orders', '5 automations built around how you work', 'First 3 months of AI plan included', 'Priority support from the people who built it'] },
    { id: 'grow', name: 'Grow Every Month', per: 'per month', f: { bd: 10499, us: 449, in: 17499 }, r: { bd: 14999, us: 649, in: 24999 },
      best: 'Any business ready for more customers', tag: 'New people finding you, every month.',
      why: 'A great website does nothing if nobody sees it. This puts your brand in front of new customers every week.',
      items: ['Facebook and Instagram ads, run and tested every week', '8 short videos a month, 2 a week, scripted and edited', 'Monthly report: what you spent and what it brought in', 'Ad spend paid separately, directly to Meta'] }
  ];
  var ONCE = [
    { name: 'Single automation', p: { bd: 1499, us: 79, in: 2499 }, unit: 'per workflow', note: 'One automated task, such as leads to a sheet, reminders or reports' },
    { name: 'AI agent', p: { bd: 2999, us: 179, in: 4999 }, unit: 'setup', plus: true, note: 'Answers customers on WhatsApp, Messenger, Instagram or your site' },
    { name: 'Website, build only', p: { bd: 5999, us: 299, in: 9999 }, unit: 'one-time', note: 'Up to 5 pages on your domain, hosting for 12 months' },
    { name: 'Booking website, build only', p: { bd: 6999, us: 349, in: 11999 }, unit: 'one-time', note: 'Online booking or ordering, hosting for 12 months' },
    { name: 'Online store, build only', p: { bd: 9999, us: 499, in: 17999 }, unit: 'one-time', note: '{PAY} and cash on delivery, hosting for 12 months. You add the products' }
  ];
  var MONTHLY = [
    { name: 'Care', p: { bd: 699, us: 39, in: 1199 }, note: 'Updates, fixes and WhatsApp support after launch' },
    { name: 'AI plan', p: { bd: 2499, us: 99, in: 3999 }, note: 'Keeps your AI agent running and improving. Needed with an AI agent' },
    { name: 'Facebook and Instagram ads', p: { bd: 5999, us: 299, in: 9999 }, note: 'We plan, run, test and report on your ads every week. Ad spend paid separately, directly to Meta' },
    { name: 'Short-form videos', p: { bd: 11999, us: 499, in: 19999 }, note: '8 videos a month, scripted, filmed and edited. {FILM}' }
  ];
  function cur(n) { return R === 'bd' ? '৳' + n.toLocaleString('en-US') : R === 'in' ? '₹' + n.toLocaleString('en-IN') : '$' + n.toLocaleString('en-US'); }
  function now(p) { return cur((ENDED ? p.r : p.f)[R]); }
  function fill(t) { return t.replace('{PAY}', R === 'bd' ? 'bKash' : 'Card payments').replace('{FILM}', R === 'bd' ? 'Filmed at your business in Narayanganj or Dhaka' : 'You film, we script and edit'); }
  var packs = d.getElementById('packs');
  if (packs) packs.innerHTML = PACKS.map(function (p) {
    return '<div class="pk card' + (p.hl ? ' hl' : '') + (p.per ? ' wide' : '') + '">' +
      (p.hl ? '<div class="pk-b">Most complete</div>' : p.per ? '<div class="pk-b mo">Monthly</div>' : '') +
      '<h3>' + p.name + '</h3><p class="pk-t">' + p.tag + '</p><div class="pk-best">Best for: ' + p.best + '</div>' +
      '<div class="pk-p"><span class="now">' + now(p) + '</span><span class="per">' + (p.per || 'one-time') + '</span></div>' +
      (p.after ? '<div class="pk-after">Then AI plan ' + cur(MONTHLY[1].p[R]) + '/month from month ' + p.after + '</div>' : '') +
      (ENDED ? '' : '<div class="pk-fp">Founding rate until 31 December' + (p.per ? ', for your first 3 months' : ', locked for 12 months') + '</div>') +
      '<p class="pk-w">' + p.why + '</p>' +
      '<ul class="ck">' + p.items.map(function (t) { return '<li>' + fill(t) + '</li>'; }).join('') + '</ul>' +
      '<a class="btn ' + (p.hl ? 'btn-p' : 'btn-g') + '" href="/?plan=' + p.id + '#contact" data-lead>Get a free demo</a></div>';
  }).join('');
  var singles = d.getElementById('singles');
  if (singles) singles.innerHTML = '<div class="gh">One-time</div>' + ONCE.map(function (s) {
      return '<div class="row"><div><b>' + s.name + '</b><span>' + fill(s.note) + '</span></div><div class="rp">' + cur(s.p[R]) + ' <i>' + s.unit + '</i>' + (s.plus ? '<small>plus AI plan ' + cur(MONTHLY[1].p[R]) + '/month</small>' : '') + '</div></div>';
    }).join('') + '<div class="gh">Monthly</div>' + MONTHLY.map(function (s) {
      return '<div class="row"><div><b>' + s.name + '</b><span>' + fill(s.note) + '</span></div><div class="rp">' + cur(s.p[R]) + '<i>/month</i></div></div>';
    }).join('');
  var note = d.getElementById('intl-note');
  if (note) {
    if (R === 'us') { note.hidden = false; note.textContent = 'Outside Bangladesh? We work remotely across time zones. Prices are in US dollars and confirmed in writing after your free demo. No hourly billing.'; }
    if (R === 'in') { note.hidden = false; note.textContent = 'In India? We work remotely, on WhatsApp and video calls. Prices are in Indian rupees and confirmed in writing after your free demo. No hourly billing.'; }
  }
  var pay = d.getElementById('pay-a');
  if (pay) pay.textContent = R === 'bd' ? 'bKash, bank transfer or cash. Half to start, the rest at launch.' : R === 'in' ? 'Clients in India pay by bank transfer or card, in Indian rupees. Half to start, the rest at launch.' : 'International clients pay by bank transfer or card, in US dollars. Half to start, the rest at launch.';
})();
