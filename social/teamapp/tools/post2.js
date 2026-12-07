// node post2.js config.json  -> renders each item
const {chromium}=require('playwright');const fs=require('fs');
const items=JSON.parse(fs.readFileSync(process.argv[2]));
const logo=`<svg width="52" height="52" viewBox="0 0 64 64"><rect width="64" height="64" rx="17" fill="#3A6BFF"/><rect x="15" y="35" width="14" height="14" rx="3.5" fill="#fff"/><path d="M31 33 47 17M34 17h13v13" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
function html(it){const b64=fs.readFileSync(it.crop).toString('base64');
const foot=it.swipe?`<div class="f">${it.swipe}</div><div class="sw">Swipe →</div>`:`<div class="f">${it.foot}</div><div class="cta">Free demo →</div>`;
return `<html><head><link href="https://fonts.googleapis.com/css2?family=Manrope:wght@500;600;700;800&display=swap" rel="stylesheet"><style>
*{box-sizing:border-box}body{margin:0;width:1080px;height:1350px;background:rgb(239,241,247);font-family:Manrope;color:#0B1020;position:relative;overflow:hidden}
.crop{position:absolute;left:50%;transform-origin:top center}
.logo{position:absolute;left:88px;top:76px;display:flex;align-items:center;gap:14px;font-weight:800;font-size:34px;letter-spacing:-.045em}
.logo b{color:#3A6BFF}
.lab{position:absolute;right:88px;top:92px;font-size:20px;font-weight:700;letter-spacing:.16em;color:#3A6BFF}
#t{position:absolute;left:88px;top:${it.num?176:190}px;width:910px}
.num{font-size:26px;font-weight:800;color:#3A6BFF;letter-spacing:.04em;margin-bottom:14px}
h1{margin:0;font-size:${it.size||76}px;line-height:1.02;letter-spacing:-.045em;font-weight:800}
h1 span{color:#3A6BFF;display:block}
.body{margin-top:26px;font-size:28px;line-height:1.42;font-weight:500;color:#4A5268;max-width:880px}
.f{position:absolute;left:88px;bottom:${it.swipe?84:74}px;font-size:26px;font-weight:600;color:#5B6378}
.sw{position:absolute;right:88px;bottom:84px;font-size:26px;font-weight:700;color:#3A6BFF}
.cta{position:absolute;right:88px;bottom:56px;background:#3A6BFF;color:#fff;padding:20px 34px;border-radius:999px;font-weight:800;font-size:28px;letter-spacing:-.01em;box-shadow:0 10px 24px rgba(58,107,255,.28)}
</style></head><body>
<img id="c" class="crop" src="data:image/png;base64,${b64}">
<div class="logo">${logo}<span>scaleit<b>up</b></span></div><div class="lab">${it.label}</div>
<div id="t">${it.num?`<div class="num">${it.num}</div>`:''}<h1>${it.l1}<span>${it.l2}</span></h1>${it.body?`<div class="body">${it.body}</div>`:''}</div>
${foot}</body></html>`}
(async()=>{const br=await chromium.launch();const p=await br.newPage({viewport:{width:1080,height:1350}});
for(const it of items){await p.setContent(html(it),{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
 const r=await p.evaluate((pad)=>{const t=document.getElementById('t').getBoundingClientRect();const c=document.getElementById('c');
  const t0=t.bottom+40; const avail=1350-150-t0; const h=c.naturalHeight; let s=Math.min(1,avail/h); if(s>0.97) s=1; const top=t0+Math.max(0,(avail-h*s)/2)-pad*s*0.5;
  c.style.top=top+'px'; c.style.transform=`translateX(-50%) scale(${s})`; return {top,s};},it.pad);
 console.log(it.out,JSON.stringify(r));await p.screenshot({path:it.out,type:'jpeg',quality:93});}
await br.close();})();
