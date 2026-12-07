// usage: node post.js crop.png out.jpg cropTop "label" "line1" "line2" "footer"
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const [crop,out,top,label,l1,l2,foot]=process.argv.slice(2);
const b64=fs.readFileSync(crop).toString('base64');
const html=`<html><head><link href="https://fonts.googleapis.com/css2?family=Manrope:wght@500;600;700;800&display=swap" rel="stylesheet"><style>
*{box-sizing:border-box}body{margin:0;width:1080px;height:1350px;background:rgb(239,241,247);font-family:Manrope;color:#0B1020;position:relative;overflow:hidden}
.crop{position:absolute;left:0;top:${top}px;width:1080px}
.logo{position:absolute;left:88px;top:76px;display:flex;align-items:center;gap:14px;font-weight:800;font-size:34px;letter-spacing:-.045em}
.logo b{color:#3A6BFF}
.lab{position:absolute;right:88px;top:92px;font-size:20px;font-weight:700;letter-spacing:.16em;color:#3A6BFF}
h1{position:absolute;left:88px;top:190px;width:920px;margin:0;font-size:76px;line-height:1.02;letter-spacing:-.045em;font-weight:800}
h1 span{color:#3A6BFF;display:block}
.f{position:absolute;left:88px;bottom:74px;font-size:26px;font-weight:600;color:#5B6378}
.cta{position:absolute;right:88px;bottom:56px;background:#3A6BFF;color:#fff;padding:20px 34px;border-radius:999px;font-weight:800;font-size:28px;letter-spacing:-.01em;box-shadow:0 10px 24px rgba(58,107,255,.28)}
</style></head><body>
<img class="crop" src="data:image/png;base64,${b64}">
<div class="logo"><svg width="52" height="52" viewBox="0 0 64 64"><rect width="64" height="64" rx="17" fill="#3A6BFF"/><rect x="15" y="35" width="14" height="14" rx="3.5" fill="#fff"/><path d="M31 33 47 17M34 17h13v13" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg><span>scaleit<b>up</b></span></div>
<div class="lab">${label}</div>
<h1>${l1}<span>${l2}</span></h1>
<div class="f">${foot}</div><div class="cta">Free demo →</div>
</body></html>`;
(async()=>{const br=await chromium.launch();const p=await br.newPage({viewport:{width:1080,height:1350},deviceScaleFactor:1});
await p.setContent(html,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
const ok=await p.evaluate(()=>document.fonts.check('800 40px Manrope'));console.log('manrope',ok);
await p.screenshot({path:out,type:'jpeg',quality:93});await br.close();})();
