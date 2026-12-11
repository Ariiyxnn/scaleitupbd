// Checks the pricing section in a real browser: both regions, desktop and phone.
// Usage: node tools/check_pricing.js [baseUrl]   (default http://localhost:8099/)
// Fails if the built-in price check fails, the page scrolls sideways, or a region sees the wrong currency.
const { chromium } = require('playwright');
const base = process.argv[2] || 'http://localhost:8099/';
(async () => {
  const b = await chromium.launch();
  let bad = 0;
  for (const [region, tz] of [['bd', 'Asia/Dhaka'], ['intl', 'Europe/London']]) {
    for (const [label, vp] of [['desktop', { width: 1366, height: 900 }], ['mobile', { width: 375, height: 812 }]]) {
      const ctx = await b.newContext({ viewport: vp, timezoneId: tz, deviceScaleFactor: 1 });
      const p = await ctx.newPage();
      const errs = []; p.on('pageerror', e => errs.push(e.message));
      await p.route(/googletagmanager|facebook|script\.google/, r => r.abort());
      await p.goto(base + '?owner=1', { waitUntil: 'load' });
      await p.waitForSelector('#pricing', { timeout: 10000 });
      await p.waitForTimeout(800);
      const r = await p.evaluate(() => ({
        check: window.siuPriceCheck,
        overflow: document.documentElement.scrollWidth - window.innerWidth,
        region: document.querySelector('#pricing').dataset.region,
        nav: !!document.querySelector('#nav a[href="#pricing"]'),
        more: !!document.getElementById('siu-more'),
        opts: [...document.querySelectorAll('#demo-form select[name="service"] option')].map(o => o.value),
        days30: /\b30\s+days\b/.test(document.body.innerText)
      }));
      // plan button -> form
      await p.evaluate(() => { const t = document.querySelector('#pricing .pr-toggle'); if (t) t.click(); document.querySelector('#pricing a[data-plan="sell"]').click(); });
      const picked = await p.evaluate(() => document.querySelector('#demo-form select[name="service"]').value);
      const ok = r.check.ok && r.overflow <= 0 && r.region === region && r.nav && r.more && picked === 'Online shop' && !r.days30 && !errs.length
        && ['Online shop', 'Ads and marketing', 'SEO and Google Maps'].every(v => r.opts.includes(v));
      if (!ok) bad++;
      console.log(`${ok ? 'PASS' : 'FAIL'} ${region} ${label}`, JSON.stringify({ errors: r.check.errors, overflow: r.overflow, picked, days30: r.days30, js: errs }));
      const el = await p.$('#pricing');
      await el.screenshot({ path: `/tmp/pricing-${region}-${label}.png` });
      await ctx.close();
    }
  }
  await b.close();
  process.exit(bad ? 1 : 0);
})();
