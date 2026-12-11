const {chromium}=require('playwright');
const M="M58.12 0 L22.89 28.2 L11.47 74 L79.47 74 L77.92 80.2 L63.18 92 L6.98 92 L0 120 L67.8 120 L103.03 91.8 L114.45 46 L46.45 46 L48 39.8 L62.74 28 L122.94 28 L129.92 0 Z";
const mark=(h,c)=>`<svg height="${h}" width="${(h*129.92/120).toFixed(1)}" viewBox="0 0 129.92 120"><path d="${M}" fill="${c}"/></svg>`;
const head=`<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@500;600;700;800&display=swap" rel="stylesheet"><style>*{box-sizing:border-box}body{margin:0;font-family:Manrope;overflow:hidden}.w{display:flex;align-items:center;gap:14px;font-weight:800;letter-spacing:-.035em}</style>`;
const end=`<html><head>${head}<style>body{width:1080px;height:1920px;position:relative;background:#0A0B1F;color:#fff}
.glow{position:absolute;left:-200px;top:300px;width:1400px;height:1100px;background:radial-gradient(closest-side,rgba(79,70,229,.32),rgba(79,70,229,0));}
.w{position:absolute;left:96px;top:620px;font-size:48px}
.k{position:absolute;left:96px;top:760px;font-size:24px;font-weight:700;letter-spacing:.16em;color:#A5B4FC}
h1{position:absolute;left:96px;top:810px;width:900px;margin:0;font-size:92px;line-height:1.02;letter-spacing:-.045em;font-weight:800}h1 span{display:block;color:#A5B4FC}
.c{display:inline-block;margin-top:60px;background:#4F46E5;color:#fff;padding:28px 46px;border-radius:999px;font-size:36px;font-weight:800;letter-spacing:-.01em;box-shadow:0 14px 34px rgba(79,70,229,.45)}
.m{margin-top:36px;font-size:28px;font-weight:600;color:#9AA0C3;letter-spacing:0}
.s{position:absolute;left:96px;bottom:150px;font-size:30px;font-weight:700;color:#fff;opacity:.55;letter-spacing:-.01em}
</style></head><body><div class="glow"></div><div class="w">${mark(52,'#5B4FF5')}<span>ScaleItUp</span></div><div class="k">FREE DEMO IN 24 HOURS</div>
<h1>Smart tools for your team.<span>Built around your business.</span><div class="c">Message us “DEMO” →</div><div class="m">WhatsApp 01601-227435 · scaleitupbd.com</div></h1>
<div class="s">Less busywork. More business.</div></body></html>`;
(async()=>{const br=await chromium.launch();const p=await br.newPage({viewport:{width:1080,height:1920}});
await p.setContent(end,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:'end_advisor.png'});
await p.setViewportSize({width:1080,height:90});
await p.setContent(`<html><head>${head}<style>body{width:1080px;height:90px;background:rgb(235,238,245);display:flex;justify-content:center;align-items:center;color:#0A0B1F}.w{font-size:34px;gap:12px}</style></head><body><div class="w">${mark(34,'#4F46E5')}<span>ScaleItUp</span></div></body></html>`,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:'logo_patch.png'});
await br.close();})();
