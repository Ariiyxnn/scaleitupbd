const {chromium}=require('playwright');
const BG='rgb(238,240,246)';
const logo=s=>`<svg width="${s}" height="${s}" viewBox="0 0 64 64"><rect width="64" height="64" rx="17" fill="#3A6BFF"/><rect x="15" y="35" width="14" height="14" rx="3.5" fill="#fff"/><path d="M31 33 47 17M34 17h13v13" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const head=`<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@500;600;700;800&display=swap" rel="stylesheet"><style>*{box-sizing:border-box}body{margin:0;background:${BG};font-family:Manrope;color:#0B1020;overflow:hidden}.w{display:flex;align-items:center;gap:14px;font-weight:800;letter-spacing:-.045em}.w b{color:#3A6BFF}</style>`;
const end=(l1,l2)=>`<html><head>${head}<style>body{width:1080px;height:1920px;position:relative}
.w{position:absolute;left:96px;top:640px;font-size:44px}
.k{position:absolute;left:96px;top:760px;font-size:24px;font-weight:700;letter-spacing:.16em;color:#3A6BFF}
h1{position:absolute;left:96px;top:810px;width:900px;margin:0;font-size:92px;line-height:1.02;letter-spacing:-.045em;font-weight:800}h1 span{display:block;color:#3A6BFF}
.c{display:inline-block;margin-top:56px;background:#3A6BFF;color:#fff;padding:26px 44px;border-radius:999px;font-size:36px;font-weight:800;letter-spacing:-.01em;box-shadow:0 12px 28px rgba(58,107,255,.3)}
.m{margin-top:34px;font-size:28px;font-weight:600;color:#5B6378;letter-spacing:0}
</style></head><body><div class="w">${logo(68)}<span>scaleit<b>up</b></span></div><div class="k">FREE DEMO IN 24 HOURS</div>
<h1>${l1}<span>${l2}</span><div class="c">Message us “DEMO” →</div><div class="m">WhatsApp 01601-227435 · scaleitupbd.com</div></h1></body></html>`;
(async()=>{const br=await chromium.launch();const p=await br.newPage({viewport:{width:1080,height:1920}});
await p.setContent(end('No more notebooks and spreadsheets.','A system built for you.'),{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:'end_dashboard.png'});
await p.setContent(end('Smart tools for your team.','Built around your business.'),{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:'end_advisor.png'});
await p.setViewportSize({width:1080,height:90});
await p.setContent(`<html><head>${head}<style>body{width:1080px;height:90px;display:flex;justify-content:center;align-items:center}.w{font-size:34px}</style></head><body><div class="w">${logo(46)}<span>scaleit<b>up</b></span></div></body></html>`,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:'logo_patch.png'});
await br.close();})();
