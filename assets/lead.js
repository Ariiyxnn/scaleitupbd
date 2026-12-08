/* ScaleItUp BD: demo-request popup + small UI polish. Loaded on every main page. */
(function () {
  var WA = 'https://wa.me/8801601227435?text=' + encodeURIComponent("Hi ScaleItUp, I'd like a free demo");
  var css = `
  .su-ov{position:fixed;inset:0;z-index:1000;background:rgba(0,0,0,.62);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:16px;opacity:0;pointer-events:none;transition:opacity .25s ease}
  .su-ov.on{opacity:1;pointer-events:auto}
  .su-m{position:relative;width:100%;max-width:520px;max-height:calc(100vh - 32px);overflow:auto;background:#fff;color:#111628;border-radius:22px;box-shadow:0 30px 80px rgba(0,0,0,.35);transform:translateY(24px) scale(.97);transition:transform .32s cubic-bezier(.2,.9,.3,1.2);font-family:Inter,system-ui,sans-serif}
  .su-ov.on .su-m{transform:none}
  .su-hd{background:#111628;color:#fff;padding:26px 28px 22px;border-radius:22px 22px 0 0;position:relative;overflow:hidden}
  .su-hd:after{content:"";position:absolute;right:-40px;top:-60px;width:180px;height:180px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.10),transparent 70%)}
  .su-hd b{display:block;font-family:'Plus Jakarta Sans',Inter,sans-serif;font-size:23px;font-weight:800;letter-spacing:-.02em}
  .su-hd p{margin:6px 0 0;color:#BDBDBD;font-size:14.5px;line-height:1.5}
  .su-x{position:absolute;right:14px;top:14px;z-index:2;width:36px;height:36px;border-radius:50%;border:0;background:rgba(255,255,255,.14);color:#fff;font-size:22px;line-height:1;cursor:pointer}
  .su-x:hover{background:rgba(255,255,255,.26)}
  .su-f{padding:22px 28px 26px;display:grid;gap:14px}
  .su-f label{display:grid;gap:6px;font-size:13.5px;font-weight:600;color:#2A3045}
  .su-f input,.su-f select,.su-f textarea{width:100%;box-sizing:border-box;border:1.5px solid #E5E5E5;border-radius:12px;padding:12px 14px;font:15px Inter,system-ui,sans-serif;color:#111628;background:#FAFAFA;transition:border-color .15s,box-shadow .15s}
  .su-f input:focus,.su-f select:focus,.su-f textarea:focus{outline:0;border-color:#3A6BFF;box-shadow:0 0 0 4px rgba(58,107,255,.18);background:#fff}
  .su-2{display:grid;grid-template-columns:1fr 1fr;gap:14px}
  .su-hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}
  .su-go{border:0;border-radius:12px;padding:15px;font:700 16px Inter,system-ui,sans-serif;color:#fff;background:#3A6BFF;cursor:pointer;box-shadow:0 10px 24px rgba(0,0,0,.35);transition:transform .15s,box-shadow .15s}
  .su-go:hover{transform:translateY(-2px);box-shadow:0 14px 30px rgba(0,0,0,.45)}
  .su-go[disabled]{opacity:.65;cursor:wait;transform:none}
  .su-or{display:flex;align-items:center;justify-content:center;gap:8px;font-size:14px;color:#5C5C5C;text-decoration:none;font-weight:600}
  .su-or:hover{color:#16a34a}
  .su-err{color:#B91C1C;font-size:13.5px;min-height:1px}
  .su-tr{display:flex;gap:14px;flex-wrap:wrap;font-size:12.5px;color:#5C5C5C}
  .su-tr span:before{content:"✓ ";color:#111628;font-weight:700}
  .su-ok{padding:34px 28px 30px;text-align:center}
  .su-ok .ic{width:64px;height:64px;margin:0 auto 14px;border-radius:50%;background:#ECFDF3;color:#16a34a;display:grid;place-items:center;font-size:32px;animation:supop .5s cubic-bezier(.2,.9,.3,1.4)}
  .su-ok b{display:block;font-family:'Plus Jakarta Sans',Inter,sans-serif;font-size:22px;margin-bottom:8px}
  .su-ok p{color:#525252;margin:0 0 20px;line-height:1.55}
  @keyframes supop{from{transform:scale(.4);opacity:0}to{transform:none;opacity:1}}
  @media(max-width:520px){.su-2{grid-template-columns:1fr}.su-hd{padding:22px 22px 18px}.su-f{padding:18px 22px 22px}.su-m{border-radius:20px}}
  /* polish: buttons lift on hover, smooth scrolling */
  html{scroll-behavior:smooth}
  a[data-su]{transition:transform .18s ease,box-shadow .18s ease,filter .18s ease}
  a[data-su]:hover{transform:translateY(-2px);filter:brightness(1.06)}
  @media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}.su-ov,.su-m,a[data-su]{transition:none}.su-ok .ic{animation:none}}
  `;
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var ov = document.createElement('div');
  ov.className = 'su-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-labelledby', 'su-t');
  ov.innerHTML =
    '<div class="su-m">' +
      '<div class="su-hd"><button class="su-x" type="button" aria-label="Close">×</button>' +
        '<b id="su-t">Get your free demo</b>' +
        '<p>Tell us about your business. We build a working demo in 24 hours, and you only pay if you want it.</p></div>' +
      '<form class="su-f" novalidate>' +
        '<div class="su-2"><label>Your name<input name="name" autocomplete="name" required placeholder="Your name"></label>' +
        '<label>Email or WhatsApp<input name="phone" type="text" autocomplete="email" required placeholder="you@company.com or +880…"></label></div>' +
        '<div class="su-2"><label>Business name<input name="business" placeholder="Business name"></label>' +
        '<label>Business type<select name="type"><option value="">Choose one</option><option>Restaurant / café</option><option>Clinic / dental</option><option>Beauty parlour / salon</option><option>Gym / fitness</option><option>Coaching / school</option><option>Online shop / e-commerce</option><option>Agency / service business</option><option>Startup / SaaS</option><option>Other</option></select></label></div>' +
        '<label>What should it do? <span style="font-weight:400;color:#8A8A8A">(optional)</span><textarea name="message" rows="3" placeholder="e.g. take orders online, book appointments, send reminders"></textarea></label>' +
        '<div class="su-hp" aria-hidden="true"><label>Website<input name="website" tabindex="-1" autocomplete="off"></label></div>' +
        '<div class="su-err" aria-live="polite"></div>' +
        '<button class="su-go" type="submit">Request my free demo</button>' +
        '<div class="su-tr"><span>Free demo in 24 hours</span><span>Pay only if you like it</span><span>30 days of free fixes</span></div>' +
        '<a class="su-or" href="' + WA + '" target="_blank" rel="noopener">Prefer WhatsApp? Chat with us →</a>' +
      '</form>' +
      '<div class="su-ok" hidden><div class="ic">✓</div><b>Request received!</b><p>Thank you. We\'ll reply within 24 hours by email or WhatsApp to talk about your demo.</p>' +
        '<a class="su-go" style="display:inline-block;text-decoration:none" href="' + WA + '" target="_blank" rel="noopener">Message us on WhatsApp</a></div>' +
    '</div>';
  document.body.appendChild(ov);

  var form = ov.querySelector('form'), ok = ov.querySelector('.su-ok'), err = ov.querySelector('.su-err'), go = ov.querySelector('.su-go'), last = null;
  function open(e) {
    if (e) e.preventDefault();
    last = document.activeElement;
    form.hidden = false; ok.hidden = true; err.textContent = '';
    ov.classList.add('on'); document.documentElement.style.overflow = 'hidden';
    setTimeout(function () { var f = form.querySelector('input[name=name]'); if (f) f.focus(); }, 250);
  }
  function close() { ov.classList.remove('on'); document.documentElement.style.overflow = ''; if (last && last.focus) last.focus(); }
  window.suOpenLead = open;
  ov.querySelector('.su-x').addEventListener('click', close);
  ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && ov.classList.contains('on')) close(); });

  // Every "demo / contact" button opens the popup instead of jumping to the contact section.
  var links = document.querySelectorAll('a[href="#contact"],a[href="/#contact"],a[href$="scaleitupbd.com/#contact"]');
  links.forEach(function (a) { a.setAttribute('data-su', ''); a.addEventListener('click', open); });
  if (location.hash === '#demo-request') open();

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var d = {}; new FormData(form).forEach(function (v, k) { d[k] = String(v).trim(); });
    if (!d.name) { err.textContent = 'Please add your name.'; return; }
    var pv = d.phone || ''; if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(pv) && pv.replace(/\D/g, '').length < 8) { err.textContent = 'Please add an email, or a phone number with country code.'; return; }
    d.page = location.pathname;
    go.disabled = true; go.textContent = 'Sending…'; err.textContent = '';
    fetch('/api/lead.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) })
      .then(function (r) { return r.json().catch(function () { return { ok: false }; }); })
      .then(function (r) {
        go.disabled = false; go.textContent = 'Request my free demo';
        if (r && r.ok) { form.reset(); form.hidden = true; ok.hidden = false; }
        else { err.textContent = (r && r.error) || 'Something went wrong. Please message us on WhatsApp.'; }
      })
      .catch(function () { go.disabled = false; go.textContent = 'Request my free demo'; err.textContent = 'No connection. Please message us on WhatsApp.'; });
  });
})();
