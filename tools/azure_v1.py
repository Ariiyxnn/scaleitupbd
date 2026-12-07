"""Midnight Azure rebrand + premium motion layer.
Applies on top of craft_v1 (midnight base). Run once:
  python3 tools/azure_v1.py
Touches index.html, systems/index.html, assets/lead.js.
"""
import re

MID9 = "#0B1020"   # deepest midnight: hero, footer
MID8 = "#111628"   # ink, dark cards
AZ = "#3A6BFF"     # azure primary
AZL = "#8CAEFF"    # azure on dark
AZT = "#E9EFFF"    # azure tint
BG = "#F5F7FB"
LINE = "#E4E8F1"

MARK = ('<svg width="{s}" height="{s}" viewBox="0 0 64 64" aria-hidden="true" class="brand-mark">'
        '<rect width="64" height="64" rx="17" fill="' + AZ + '"/>'
        '<rect x="15" y="35" width="14" height="14" rx="3.5" fill="#fff"/>'
        '<path d="M31 33 47 17M34 17h13v13" fill="none" stroke="#fff" stroke-width="6" '
        'stroke-linecap="round" stroke-linejoin="round"/></svg>')

def word(size, dark=True):
    c1 = "#FFFFFF" if dark else MID8
    c2 = AZL if dark else AZ
    return (f'<span class="brand-word" style="font-family: \'Manrope\', sans-serif; font-weight: 800; '
            f'font-size: {size}px; letter-spacing: -0.045em; color: {c1}">scaleit<span style="color: {c2}">up</span></span>')

def common(h):
    h = h.replace("family=Plus+Jakarta+Sans:wght@600;700;800", "family=Manrope:wght@500;600;700;800")
    h = h.replace("'Plus Jakarta Sans'", "'Manrope'")
    h = h.replace("#12151F", MID9).replace("#181C2A", MID8)
    h = h.replace("rgba(24,28,42,", "rgba(17,22,40,")
    for a, b in (("#F5F5F5", BG), ("#E5E5E5", LINE), ("#EBEBEB", "#E9EDF5"), ("#F2F2F2", "#EEF2F9"),
                 ("#FAFAF8", "#F8FAFD"), ("#F4F6FA", BG), ("#E6E8EE", LINE)):
        h = h.replace(a, b)
    # logos: header (29x36) and footer (26x32) S marks + wordmarks
    s_mark = re.compile(r'<svg width="(\d+)" height="\d+" viewBox="0 0 110 124" aria-hidden="true">.*?</svg>', re.S)
    h = s_mark.sub(lambda m: MARK.format(s=32 if m.group(1) in ("29", "28") else 30), h)
    tm = re.compile(r'<span style="font-family: \'Manrope\', sans-serif; font-weight: 800;[^"]*?font-size: (\d+)px[^"]*">ScaleItUp<sup[^>]*>TM</sup></span>')
    h = tm.sub(lambda m: word(int(m.group(1))), h)
    # primary actions -> azure
    h = re.sub(r'(<(?:a|button)\b[^>]*?)background: ' + MID8 + r'; color: #FFFFFF',
               lambda m: m.group(1) + f'background: {AZ}; color: #FFFFFF', h)
    return h

# ---------------------------------------------------------------- homepage
p = "index.html"
h = open(p, encoding="utf-8").read()
assert "azure v1" not in h
h = common(h)

# header CTA (white button on dark bar) -> azure
h = h.replace(f'class="btn" style="background: #FFFFFF; color: {MID8}; text-decoration: none; font-weight: 600; padding: 11px 20px; border-radius: 10px">Get a free demo',
              f'class="btn btn-az" style="background: {AZ}; color: #FFFFFF; text-decoration: none; font-weight: 600; padding: 11px 20px; border-radius: 999px">Get a free demo')

# hero: rebuild
s0 = h.index('<section class="hero-x"')
s1 = h.index("</section>", s0) + len("</section>")
hero = f'''<section class="hero-x hx">
<canvas id="hero-fx" aria-hidden="true"></canvas>
<div class="hx-glow" aria-hidden="true"></div>
<div class="hx-grid" aria-hidden="true"></div>
<div id="top" class="hx-wrap">
<div class="hx-copy">
<div class="hx-pill rise"><i></i>Now taking our first 10 founding clients</div>
<h1 class="rise d1">Less busywork.<br><span class="hx-az">More business.</span></h1>
<p class="hx-lead rise d2">AI chatbots, automations and websites for growing businesses in Bangladesh. See a working demo built for your business in 24 hours, free.</p>
<div class="hx-ctas rise d3">
<a href="#contact" class="btn btn-az hx-btn">Get your free demo <span aria-hidden="true">→</span></a>
<a href="/systems/" class="hx-ghost">See our work</a>
</div>
<div class="hx-stats rise d4">
<div><b data-count="25" data-suffix="+">25+</b><span>working demos built</span></div>
<div><b data-count="24" data-suffix="h">24h</b><span>free demo turnaround</span></div>
<div><b>2–5 days</b><span>from yes to live</span></div>
</div>
</div>
<div class="hx-stage rise d2" aria-label="Screens from systems we built">
<div class="hx-par" data-depth="10"><div class="hx-shot hx-s1"><div class="hx-bar"><i></i><i></i><i></i></div><img src="/work/demo-restaurant.jpg" alt="Dining Lounge live order board" width="1280" height="800" fetchpriority="high"></div></div>
<div class="hx-par" data-depth="22"><div class="hx-shot hx-s2"><div class="hx-bar"><i></i><i></i><i></i></div><img src="/work/od-site.jpg" alt="Odbhoot restaurant website" width="1200" height="514"></div></div>
<div class="hx-par" data-depth="34"><div class="hx-shot hx-s3"><img src="/work/od-rider.jpg" alt="Odbhoot rider app" width="400" height="694"></div></div>
<div class="hx-par" data-depth="44"><div class="hx-chip"><i></i><span><b>New order · ৳1,420</b><small>via Messenger, saved to Sheets</small></span></div></div>
</div>
</div>
</section>'''
h = h[:s0] + hero + h[s1:]

# chat demo: customer bubbles in azure
h = h.replace("bg: '#111628', fg: '#FFFFFF', border: '0', radius: '16px 16px 4px 16px'", "bg: '#3A6BFF', fg: '#FFFFFF', border: '0', radius: '16px 16px 4px 16px'")
# hero canvas: azure particles on midnight
h = h.replace("strokeStyle='rgba(17,22,40,'+(.16*(1-md/26000))+')'", "strokeStyle='rgba(140,174,255,'+(.22*(1-md/26000))+')'")
h = h.replace("fillStyle=i%5===0?'rgba(17,22,40,.45)':'rgba(200,200,200,.7)'", "fillStyle=i%5===0?'rgba(140,174,255,.9)':'rgba(140,174,255,.35)'")

CSS = r'''<style>/* azure v1 */
:root{--mid9:#0B1020;--mid8:#111628;--az:#3A6BFF;--azl:#8CAEFF;--azt:#E9EFFF;--bg:#F5F7FB;--line:#E4E8F1;--ease:cubic-bezier(.16,1,.3,1)}
body{background:var(--bg)}
::selection{background:var(--az);color:#fff}
h1,h2,h3{font-family:'Manrope',sans-serif}
/* header: deep glass */
header{background:rgba(11,16,32,.94)!important;border-bottom:1px solid rgba(140,174,255,.12)!important}
header .lnk{color:#AEB6CC!important;transition:color .25s}header .lnk:hover{color:#fff!important}
.brand-mark{flex:none;transition:transform .5s var(--ease)}a:hover>.brand-mark{transform:rotate(-8deg) scale(1.06)}
/* buttons */
.btn-az,a.btn[style*="background: #3A6BFF"],button[style*="background: #3A6BFF"]{box-shadow:0 10px 30px -10px rgba(58,107,255,.7),inset 0 1px 0 rgba(255,255,255,.18)!important;transition:transform .35s var(--ease),box-shadow .35s var(--ease),background .25s!important}
.btn-az:hover,a.btn[style*="background: #3A6BFF"]:hover,button[style*="background: #3A6BFF"]:hover{background:#2F5DF0!important;transform:translateY(-2px);box-shadow:0 18px 40px -12px rgba(58,107,255,.8),inset 0 1px 0 rgba(255,255,255,.2)!important}
/* eyebrows + accents */
section div.rv[style*="font-size: 14px; font-weight: 600; color: #111628"]{color:var(--az)!important}
section div.rv[style*="font-size: 14px; font-weight: 600; color: #111628"]::before{background:var(--az)!important}
.wk-live i{background:#22C55E}
.wk-all{color:var(--az)!important;border-color:var(--az)!important}
.ab-num{color:var(--mid8)}

/* ---------- hero ---------- */
section.hero-x.hx{position:relative;overflow:hidden;background:var(--mid9)!important;color:#fff;border-bottom:0!important}
.hx #hero-fx{opacity:.9!important}
.hx-glow{position:absolute;width:1100px;height:1100px;right:-300px;top:-420px;border-radius:50%;background:radial-gradient(closest-side,rgba(58,107,255,.38),rgba(58,107,255,.10) 55%,transparent 72%);pointer-events:none;animation:hxGlow 12s ease-in-out infinite alternate}
.hx-grid{position:absolute;inset:0;background-image:linear-gradient(rgba(140,174,255,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(140,174,255,.06) 1px,transparent 1px);background-size:64px 64px;-webkit-mask-image:radial-gradient(ellipse 80% 70% at 60% 30%,#000 30%,transparent 75%);mask-image:radial-gradient(ellipse 80% 70% at 60% 30%,#000 30%,transparent 75%);pointer-events:none}
@keyframes hxGlow{to{transform:translate(-80px,60px) scale(1.08)}}
.hx-wrap{position:relative;z-index:1;max-width:1240px;margin:0 auto;padding:96px 32px 104px;display:grid;grid-template-columns:1.12fr .95fr;gap:40px;align-items:center}
.hx-pill{display:inline-flex;align-items:center;gap:10px;font-size:14px;font-weight:500;color:#C9D3EE;background:rgba(140,174,255,.08);border:1px solid rgba(140,174,255,.18);padding:8px 16px 8px 12px;border-radius:999px}
.hx-pill i{width:8px;height:8px;border-radius:50%;background:#4ADE80;box-shadow:0 0 0 4px rgba(74,222,128,.18);animation:hxPulse 2.4s ease-in-out infinite}
@keyframes hxPulse{50%{box-shadow:0 0 0 8px rgba(74,222,128,0)}}
.hx h1{font-family:'Manrope',sans-serif!important;font-weight:800;font-size:clamp(46px,5.5vw,82px)!important;line-height:.98!important;letter-spacing:-.05em!important;margin:26px 0 0;color:#fff}
.hx-az{color:var(--azl);background:linear-gradient(90deg,#8CAEFF,#C7D6FF 45%,#8CAEFF 90%);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:hxSheen 6s linear infinite}
@keyframes hxSheen{to{background-position:-200% 0}}
.hx-lead{font-size:19px!important;line-height:1.65!important;color:#AEB6CC!important;max-width:520px;margin:26px 0 0!important}
.hx-ctas{display:flex;flex-wrap:wrap;gap:12px;margin-top:36px}
.hx-btn{display:inline-flex;align-items:center;gap:10px;background:var(--az);color:#fff;text-decoration:none;font-weight:600;font-size:16px;padding:16px 26px;border-radius:999px}
.hx-btn span{transition:transform .35s var(--ease)}.hx-btn:hover span{transform:translateX(4px)}
.hx-ghost{display:inline-flex;align-items:center;color:#fff;text-decoration:none;font-weight:600;font-size:16px;padding:16px 26px;border-radius:999px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.03);transition:background .3s,border-color .3s}
.hx-ghost:hover{background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.32)}
.hx-stats{display:flex;flex-wrap:wrap;gap:40px;margin-top:52px;padding-top:28px;border-top:1px solid rgba(140,174,255,.14)}
.hx-stats b{display:block;font-family:'Manrope',sans-serif;font-weight:800;font-size:34px;letter-spacing:-.04em;color:#fff;font-variant-numeric:tabular-nums}
.hx-stats span{font-size:14px;color:#8E97B0}
.hx-stage{position:relative;height:560px}
.hx-par{position:absolute;inset:0;transition:transform .9s var(--ease);will-change:transform;pointer-events:none}
.hx-shot{position:absolute;border-radius:14px;overflow:hidden;background:#0d1222;box-shadow:0 50px 100px -30px rgba(0,0,0,.7),0 0 0 1px rgba(140,174,255,.16);pointer-events:auto}
.hx-shot img{display:block;width:100%;height:auto}
.hx-bar{height:24px;display:flex;gap:6px;align-items:center;padding:0 12px;background:#161C30;border-bottom:1px solid rgba(140,174,255,.1)}
.hx-bar i{width:8px;height:8px;border-radius:50%;background:#2C3550}
.hx-s1{width:600px;left:10px;top:30px;animation:hxFloat 9s ease-in-out infinite}
.hx-s2{width:380px;right:-60px;top:300px;animation:hxFloat 11s ease-in-out -3s infinite}
.hx-s3{width:150px;height:250px;left:-30px;top:260px;border-radius:26px;border:5px solid #1C2338;animation:hxFloat 10s ease-in-out -6s infinite}
.hx-s3 img{height:100%;object-fit:cover;object-position:top}
.hx-chip{position:absolute;left:140px;top:480px;display:flex;gap:12px;align-items:center;background:rgba(255,255,255,.96);color:var(--mid8);border-radius:16px;padding:12px 16px 12px 12px;box-shadow:0 24px 50px -20px rgba(0,0,0,.6);pointer-events:auto;animation:hxChip 6s var(--ease) 1.2s infinite}
.hx-chip i{width:34px;height:34px;border-radius:10px;background:var(--az) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 12.5l4 4 8-9'/%3E%3C/svg%3E") center/18px no-repeat;flex:none}
.hx-chip b{display:block;font-size:14px}.hx-chip small{font-size:12px;color:#5A6178}
@keyframes hxFloat{50%{transform:translateY(-10px)}}
@keyframes hxChip{0%,100%{transform:translateY(0) scale(1)}8%{transform:translateY(-6px) scale(1.03)}16%{transform:translateY(0) scale(1)}}

#top.hx-wrap{padding:96px 32px 104px!important;gap:40px!important}
#top.hx-wrap>div:last-child>div{box-shadow:none!important}
/* accents through the page */
#founding>.rv{background:radial-gradient(120% 140% at 100% 0%,#1A2550 0%,#111628 45%,#0B1020 100%)!important;box-shadow:0 40px 90px -40px rgba(11,16,32,.6)}
#founding>.rv>.drift{background:radial-gradient(circle,rgba(58,107,255,.45),rgba(58,107,255,0) 70%)!important}
span[style*="font-size: 34px; color: #D4D4D4"]{color:#BFD0FF!important}
span[style*="background: rgba(17,22,40,.2); color: #6B7183"]{background:var(--azt)!important;color:var(--az)!important}
/* tool strip on light */
.tools-strip{background:#fff!important}

/* ---------- premium motion for the rest ---------- */
.rv{will-change:opacity,transform}
@supports (animation-timeline:view()){
  .rv{animation:azRise linear both!important;animation-timeline:view()!important;animation-range:entry 0% cover 28%!important}
}
@keyframes azRise{from{opacity:0;transform:translateY(36px) scale(.985);filter:blur(6px)}to{opacity:1;transform:none;filter:blur(0)}}
.card,.wk-card,.feat-card,[class*="card"]{transition:transform .5s var(--ease),box-shadow .5s var(--ease),border-color .4s}
.card:hover{transform:translateY(-4px);box-shadow:0 30px 60px -30px rgba(17,22,40,.28)}
section h2{text-wrap:balance}
.scroll-bar{position:fixed;left:0;top:0;height:2px;width:100%;transform-origin:0 50%;transform:scaleX(0);background:linear-gradient(90deg,var(--az),var(--azl));z-index:100}
@supports (animation-timeline:scroll()){.scroll-bar{animation:azBar linear both;animation-timeline:scroll(root)}}
@keyframes azBar{to{transform:scaleX(1)}}

/* motion v2 */
.hx-az-w{color:var(--azl);-webkit-text-fill-color:var(--azl)}
.hx h1 .hw{display:inline-block;opacity:0;transform:translateY(60%) rotate(2deg);filter:blur(8px);animation:hxWord .95s var(--ease) forwards}
@keyframes hxWord{to{opacity:1;transform:none;filter:blur(0)}}
header .lnk{position:relative}header .lnk::after{content:"";position:absolute;left:0;right:0;bottom:-6px;height:2px;border-radius:2px;background:var(--azl);transform:scaleX(0);transform-origin:right;transition:transform .45s var(--ease)}
header .lnk:hover::after{transform:scaleX(1);transform-origin:left}
.mag{transition:transform .5s var(--ease)!important}
@supports (animation-timeline:view()){
  .wk-frame img{animation:azClip linear both;animation-timeline:view();animation-range:entry 0% cover 35%}
  .ab-num{animation:azPop linear both;animation-timeline:view();animation-range:entry 10% cover 30%}
}
@keyframes azClip{from{clip-path:inset(0 0 100% 0);transform:scale(1.08)}to{clip-path:inset(0 0 0 0);transform:none}}
@keyframes azPop{from{opacity:0;transform:translateY(20px);letter-spacing:.02em}to{opacity:1;transform:none}}
section svg{transition:transform .5s var(--ease)}div:hover>svg,div:hover>div>svg{transform:translateY(-2px) rotate(-6deg)}
/* responsive hero */
@media (max-width:1060px){
  #top.hx-wrap{grid-template-columns:1fr;padding:64px 28px 72px!important;gap:48px!important}
  .hx-stage{height:auto;aspect-ratio:1.25/1;max-width:640px;width:100%;margin:0 auto}
  .hx-s1{width:88%;left:6%;top:0}.hx-s2{width:58%;right:-2%;top:48%}.hx-s3{width:22%;height:auto;aspect-ratio:1/2;left:0;top:40%}
  .hx-chip{left:16%;top:82%}
}
@media (max-width:640px){
  #top.hx-wrap{padding:40px 20px 56px!important;gap:36px!important}
  .hx h1{font-size:clamp(44px,12.5vw,56px)!important}
  .hx-lead{font-size:17px!important}
  .hx-ctas a{flex:1 1 100%;justify-content:center}
  .hx-stats{display:grid;grid-template-columns:repeat(3,auto);justify-content:space-between;gap:12px;margin-top:36px}.hx-stats b{font-size:24px}.hx-stats span{font-size:12px}
  .hx-chip{padding:9px 12px 9px 9px;left:8%;top:84%}.hx-chip i{width:28px;height:28px}.hx-chip b{font-size:12px}.hx-chip small{font-size:11px}
  .hx-glow{width:700px;height:700px;right:-300px;top:-260px}
}
@media (prefers-reduced-motion:reduce){
  .hx-glow,.hx-az,.hx-shot,.hx-chip,.hx-pill i{animation:none!important}
  .hx h1 .hw{animation:none!important;opacity:1!important;transform:none!important;filter:none!important}.wk-frame img,.ab-num{animation:none!important}
  .hx-par{transition:none}.rv{animation:none!important;opacity:1!important;transform:none!important;filter:none!important}
}
</style>
'''
JS = r'''<script>/* azure v1 motion */
(function(){var d=document,rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
var bar=d.createElement('div');bar.className='scroll-bar';d.body.appendChild(bar);
if(!CSS.supports('animation-timeline','scroll()')){addEventListener('scroll',function(){var m=d.documentElement;bar.style.transform='scaleX('+(m.scrollTop/(m.scrollHeight-m.clientHeight||1))+')'},{passive:true})}
/* count-up */
var nums=[].slice.call(d.querySelectorAll('[data-count]'));
if(!rm&&'IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);var el=e.target,to=+el.dataset.count,suf=el.dataset.suffix||'',t0=performance.now();
(function step(t){var k=Math.min(1,(t-t0)/1400),v=Math.round(to*(1-Math.pow(1-k,4)));el.textContent=v+suf;if(k<1)requestAnimationFrame(step)})(t0)})},{threshold:.6});nums.forEach(function(n){io.observe(n)})}
/* hero parallax */
var st=d.querySelector('.hx-stage');if(st&&!rm&&matchMedia('(pointer:fine)').matches){var L=[].slice.call(st.querySelectorAll('.hx-par'));
d.querySelector('.hx').addEventListener('mousemove',function(e){var r=this.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
L.forEach(function(l){var k=+l.dataset.depth;l.style.transform='translate3d('+(-x*k)+'px,'+(-y*k)+'px,0)'})});
d.querySelector('.hx').addEventListener('mouseleave',function(){L.forEach(function(l){l.style.transform=''})})}
/* hero headline: word-by-word */
var h1=d.querySelector('.hx h1');if(h1&&!rm){var i=0;(function walk(n){[].slice.call(n.childNodes).forEach(function(c){if(c.nodeType===3){var f=d.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(function(t){if(!t)return;if(/^\s+$/.test(t)){f.appendChild(d.createTextNode(t));return}var s=d.createElement('span');s.className='hw';s.textContent=t;s.style.animationDelay=(.15+i++*.09)+'s';f.appendChild(s)});n.replaceChild(f,c)}else if(c.nodeType===1&&c.tagName!=='BR'){walk(c)}})})(h1);
var az=h1.querySelector('.hx-az');if(az){az.style.animation='none';az.style.background='none';az.querySelectorAll('.hw').forEach(function(w){w.classList.add('hx-az-w')})}}
/* magnetic buttons */
if(!rm&&matchMedia('(pointer:fine)').matches){d.querySelectorAll('.hx-btn,.hx-ghost,.btn-az').forEach(function(b){b.classList.add('mag');b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.18)+'px,'+((e.clientY-r.top-r.height/2)*.28)+'px)'});b.addEventListener('mouseleave',function(){b.style.transform=''})})}
/* card spotlight tilt */
if(!rm&&matchMedia('(pointer:fine)').matches){d.querySelectorAll('.wk-card').forEach(function(c){c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform='perspective(900px) rotateX('+(-y*3)+'deg) rotateY('+(x*4)+'deg) translateY(-4px)'});c.addEventListener('mouseleave',function(){c.style.transform=''})})}
})();</script>
'''
h = h.replace("</head>", CSS + "</head>", 1)
h = h.replace("</body>", JS + "</body>", 1)
open(p, "w", encoding="utf-8").write(h)

# ---------------------------------------------------------------- work page
p = "systems/index.html"
h = open(p, encoding="utf-8").read()
h = common(h)
h = h.replace(f'background: #FFFFFF; color: {MID8}; text-decoration: none; font-weight: 600; padding: 11px 20px; border-radius: 10px',
              f'background: {AZ}; color: #FFFFFF; text-decoration: none; font-weight: 600; padding: 11px 20px; border-radius: 999px')
h = h.replace("</head>", '''<style>/* azure v1 */
header{background:rgba(11,16,32,.95)!important;border-bottom:1px solid rgba(140,174,255,.12)!important}
header a[style*="color: #BDBDBD"]{color:#AEB6CC!important}
div[style*="letter-spacing"][style*="text-transform: uppercase"],div[style*="font-size: 14px; font-weight: 600; color: #111628"]{color:#3A6BFF!important}
::selection{background:#3A6BFF;color:#fff}
a[style*="background: #3A6BFF"]{box-shadow:0 10px 30px -10px rgba(58,107,255,.7);transition:transform .35s cubic-bezier(.16,1,.3,1)}
a[style*="background: #3A6BFF"]:hover{transform:translateY(-2px)}
img{transition:transform .6s cubic-bezier(.16,1,.3,1)}
</style>
</head>''', 1)
open(p, "w", encoding="utf-8").write(h)

# ---------------------------------------------------------------- lead popup
p = "assets/lead.js"
h = open(p, encoding="utf-8").read()
h = h.replace("color:#fff;background:#181C2A", "color:#fff;background:#3A6BFF")
h = h.replace("border-color:#181C2A;box-shadow:0 0 0 4px rgba(0,0,0,.14)", "border-color:#3A6BFF;box-shadow:0 0 0 4px rgba(58,107,255,.18)")
h = h.replace("#181C2A", MID8)
open(p, "w", encoding="utf-8").write(h)
for p in ("index.html", "systems/index.html"):
    t = open(p, encoding="utf-8").read().replace("/assets/lead.js?v=3", "/assets/lead.js?v=4")
    open(p, "w", encoding="utf-8").write(t)
print("ok")
