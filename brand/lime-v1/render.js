const { chromium } = require('playwright');
const fs = require('fs');
const logo = fs.readFileSync('/home/user/work/logo.svg','utf8').replace('<svg ','<svg class="logo" ');
const mark = fs.readFileSync('mark.svg','utf8').replace('<svg ','<svg class="mark" ');
const markB = fs.readFileSync('mark-black.svg','utf8').replace('<svg ','<svg class="mark" ');
const qr = fs.readFileSync('qr.svg','utf8').replace(/width="[^"]+" height="[^"]+"/,'class="qr"');
const L='#C7F304';
const head=`<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Montserrat:wght@500;600;700&display=swap" rel="stylesheet"><style>*{margin:0;box-sizing:border-box}html,body{background:#000;color:#fff;font-family:Inter,sans-serif;overflow:hidden}
.bg{position:absolute;inset:0;background:radial-gradient(60% 70% at 50% 0%,rgba(199,243,4,.16),transparent 70%),#000}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.05) 1px,transparent 1px);background-size:64px 64px;-webkit-mask-image:radial-gradient(70% 80% at 50% 20%,#000 30%,transparent 80%)}
.c{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
h1{font-family:Montserrat;font-weight:700;letter-spacing:-.02em;line-height:1.08}
.sub{font-family:Montserrat;font-weight:600;color:${L}}
.logo{display:block;height:auto}
</style>`;
const pages = {
 og:[1200,630,`<div class="bg"></div><div class="grid"></div><div class="c">${logo.replace('class="logo"','class="logo" style="width:330px"')}<h1 style="font-size:64px;margin-top:40px">Less Busywork.<br>More Business.</h1><p class="sub" style="font-size:24px;margin-top:22px">AI agents, automations and websites for growing businesses.</p><p style="margin-top:34px;font-size:18px;color:#9a9a9a;font-weight:500">Free working demo in 24 hours &nbsp;·&nbsp; <span style="color:#fff">scaleitupbd.com</span></p></div>`],
 'fb-cover-1640x624':[1640,624,`<div class="bg"></div><div class="grid"></div><div class="c" style="padding:0 470px">${logo.replace('class="logo"','class="logo" style="width:420px"')}<h1 style="font-size:66px;margin-top:34px;white-space:nowrap">Less Busywork. More Business.</h1><p class="sub" style="font-size:26px;margin-top:18px;white-space:nowrap">AI agents, automations and websites for growing businesses.</p></div>`],
 'linkedin-company-1128x191':[1128,191,`<div class="bg"></div><div class="grid" style="background-size:40px 40px"></div><div class="c" style="flex-direction:row;gap:36px;padding-left:120px">${logo.replace('class="logo"','class="logo" style="width:220px"')}<div style="text-align:left;border-left:1px solid #333;padding-left:36px"><h1 style="font-size:30px">Less Busywork. More Business.</h1><p class="sub" style="font-size:15px;margin-top:8px">AI agents, automations and websites for growing businesses.</p></div></div>`],
 'linkedin-personal-1584x396':[1584,396,`<div class="bg"></div><div class="grid"></div><div class="c" style="padding-left:360px">${logo.replace('class="logo"','class="logo" style="width:330px"')}<h1 style="font-size:50px;margin-top:26px">Less Busywork. More Business.</h1><p class="sub" style="font-size:21px;margin-top:14px">AI agents, automations and websites for growing businesses.</p></div>`],
};
function card(name,title,phone,email){return [2100,1200,`<style>.L{position:absolute;left:0;top:0;width:1320px;height:1200px;background:#000;padding:236px 0 0 124px}.R{position:absolute;right:0;top:0;width:780px;height:1200px;background:${L};display:flex;align-items:center;justify-content:center}.R .mark{width:470px;height:auto}
.n{font-family:Montserrat;font-weight:700;font-size:92px;letter-spacing:.01em;line-height:1}.t{font-family:Montserrat;font-weight:600;font-size:34px;letter-spacing:.22em;color:${L};margin-top:26px}
.hr{width:1086px;height:3px;background:#3a3a3a;margin:58px 0 72px}.row{display:flex;align-items:center;gap:40px;font-size:38px;font-weight:500;margin-bottom:50px;color:#fff}.row svg{width:40px;height:40px;flex:none;color:${L}}
.qrw{position:absolute;left:930px;top:612px;width:276px;height:276px;background:#fff;border-radius:18px;padding:14px}.qr{width:100%;height:100%;display:block}.qrl{position:absolute;left:868px;top:906px;width:400px;white-space:nowrap;text-align:center;font-size:24px;color:#8a8a8a;letter-spacing:.08em}</style>
<div class="L"><div class="n">${name}</div><div class="t">${title}</div><div class="hr"></div>
<div class="row"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg>${phone}</div>
<div class="row"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M2 5.5A1.5 1.5 0 0 1 3.5 4h17A1.5 1.5 0 0 1 22 5.5v.3l-10 6.3L2 5.8zm0 2.6V18.5A1.5 1.5 0 0 0 3.5 20h17a1.5 1.5 0 0 0 1.5-1.5V8.1l-10 6.3z"/></svg>${email}</div>
<div class="row"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/></svg>scaleitupbd.com</div>
<div class="row"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>Narayanganj, Bangladesh</div></div>
<div class="qrw">${qr}</div><div class="qrl">SCAN FOR A FREE DEMO</div>
<div class="R">${markB}</div>`];}
pages['card-back-faisal']=card('Faisal Biswas','FOUNDER','+880 1601-227435','faisal@scaleitupbd.com');
pages['card-back-mahir']=card('Mahir Daiyan Malid','CO-FOUNDER','+880 1616-290765','contact@scaleitupbd.com');
pages['card-front']=[2100,1200,`<div class="c">${logo.replace('class="logo"','class="logo" style="width:1420px"')}</div>`];
const icon=(s,pad,r)=>[s,s,`<div style="position:absolute;inset:0;background:#000;border-radius:${r}px;display:flex;align-items:center;justify-content:center">${mark.replace('class="mark"',`class="mark" style="width:${s-2*pad}px;height:${s-2*pad}px"`)}</div>`];
pages['icon-512']=icon(512,96,0); pages['icon-192']=icon(192,36,0); pages['ico-48']=icon(48,7,0); pages['ico-32']=icon(32,4,0); pages['ico-16']=icon(16,1,0);
(async()=>{const b=await chromium.launch();for(const [k,[w,h,body]] of Object.entries(pages)){const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1});await p.setContent(head+`<body style="width:${w}px;height:${h}px;position:relative">${body}</body>`,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
const ext=k.startsWith('og')?'jpg':'png';await p.screenshot({path:`out/${k}.${ext}`,type:ext==='jpg'?'jpeg':'png',quality:ext==='jpg'?88:undefined});await p.close();console.log(k)}await b.close()})();
