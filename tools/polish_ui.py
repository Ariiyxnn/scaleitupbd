"""UI polish pass on the black-and-white site. Idempotent: skips if marker present."""
import sys, re
MARK = '/* ui-polish v1 */'
CSS = MARK + r'''
html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;text-rendering:optimizeLegibility}
body>div{font-feature-settings:"cv11","ss01","ss03"}
h1,h2,h3{text-wrap:balance}p{text-wrap:pretty}
::selection{background:#0A0A0A;color:#FFFFFF}
/* eyebrow labels */
.rv[style*="font-size: 14px; font-weight: 600; color: #0A0A0A"],.rv[style*="font-size: 14px; font-weight: 600; color: #A3A3A3"],.rv[style*="font-size:14px;font-weight:600;color:#A3A3A3"]{display:inline-flex;align-items:center;gap:10px;font-size:12px !important;letter-spacing:.16em;text-transform:uppercase}
.rv[style*="font-size: 14px; font-weight: 600; color: #0A0A0A"]::before,.rv[style*="font-size: 14px; font-weight: 600; color: #A3A3A3"]::before,.rv[style*="font-size:14px;font-weight:600;color:#A3A3A3"]::before{content:"";width:22px;height:1px;background:currentColor;opacity:.6}
/* big headings: optical tightening */
h2{letter-spacing:-0.035em}
/* buttons */
.btn{transition:transform .25s cubic-bezier(.2,.7,.2,1),box-shadow .25s ease,background-color .25s ease}
.btn:hover{transform:translateY(-2px)}
.btn:active{transform:translateY(0) scale(.98)}
.btn[style*="background: #FFFFFF; color: #0A0A0A"]{box-shadow:0 0 0 1px rgba(255,255,255,.9),0 10px 30px -12px rgba(255,255,255,.35)}
.btn[style*="background: #FFFFFF; color: #0A0A0A"]:hover{box-shadow:0 0 0 1px #fff,0 16px 40px -12px rgba(255,255,255,.45)}
.btn[style*="background: #0A0A0A; color: #FFFFFF"]{box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 8px 20px -10px rgba(0,0,0,.5)}
.btn[style*="background: #0A0A0A; color: #FFFFFF"]:hover{background:#262626 !important;box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 16px 32px -12px rgba(0,0,0,.55)}
a[href="#demo"][style*="border: 1px solid rgba(255,255,255,.22)"]{transition:background .25s ease,border-color .25s ease}
a[href="#demo"][style*="border: 1px solid rgba(255,255,255,.22)"]:hover{background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.4) !important;color:#fff}
a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:2px solid #0A0A0A;outline-offset:3px}
#contact a:focus-visible,header a:focus-visible,.hero-x a:focus-visible{outline-color:#FFFFFF}
/* nav underline */
.lnk{position:relative}
@media (min-width:861px){.lnk::after{content:"";position:absolute;left:0;right:0;bottom:-6px;height:1px;background:#fff;transform:scaleX(0);transform-origin:right;transition:transform .35s cubic-bezier(.2,.7,.2,1)}.lnk:hover::after{transform:scaleX(1);transform-origin:left}}
/* cards: crisper rest state, calmer lift */
.card{box-shadow:0 1px 2px rgba(10,10,10,.04),0 2px 8px -2px rgba(10,10,10,.04);transition:transform .45s cubic-bezier(.2,.7,.2,1),box-shadow .45s ease,border-color .3s ease}
.card:hover{transform:translateY(-4px);box-shadow:0 1px 2px rgba(10,10,10,.04),0 28px 56px -28px rgba(10,10,10,.28);border-color:#CFCFCF !important}
/* film grain on dark sections */
.hero-x::after,#demo::after,#contact::after{content:"";position:absolute;inset:0;pointer-events:none;opacity:.06;mix-blend-mode:overlay;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
#demo>*,#contact>*{position:relative;z-index:1}
/* hero fade into the page */
.hero-x{border-bottom:1px solid rgba(255,255,255,.06)}
/* marquee: fade edges */
.marq{color:#A3A3A3 !important}
div:has(>.marq){-webkit-mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent);mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)}
.marq span{transition:color .3s}.marq span:hover{color:#0A0A0A}
/* form inputs */
#contact input,#contact select,#contact textarea{transition:border-color .2s ease,box-shadow .2s ease}
#contact input:focus,#contact select:focus,#contact textarea:focus{border-color:#0A0A0A !important;box-shadow:0 0 0 4px rgba(10,10,10,.08);outline:none}
/* FAQ */
.faq-q,[data-faq]{transition:background .2s ease}
/* WhatsApp float: softer, pulse ring */
a[aria-label="Chat with ScaleItUp on WhatsApp"]{box-shadow:0 14px 30px -10px rgba(22,163,74,.55),0 0 0 0 rgba(22,163,74,.45) !important;animation:wa 2.8s ease-out 2s infinite}
@keyframes wa{0%{box-shadow:0 14px 30px -10px rgba(22,163,74,.55),0 0 0 0 rgba(22,163,74,.45)}70%,100%{box-shadow:0 14px 30px -10px rgba(22,163,74,.55),0 0 0 14px rgba(22,163,74,0)}}
/* footer */
footer .flnk{display:inline-block;transition:color .2s ease,transform .2s ease}footer .flnk:hover{transform:translateX(2px)}
/* mobile */
@media (max-width:860px){
  .hero-x .rise.d3[style*="display: flex; flex-wrap: wrap; gap: 14px"]{display:grid !important;grid-template-columns:1fr;gap:10px !important}
  .hero-x .rise.d3[style*="display: flex; flex-wrap: wrap; gap: 14px"]>a{text-align:center;padding:16px 20px !important}
  .hero-x .rise.d4{gap:10px 18px !important;margin-top:32px !important}
  h2{font-size:clamp(30px,8.4vw,40px) !important;line-height:1.08 !important}
  #founding [style*="minmax(min(170px, 100%), 1fr)"]{grid-template-columns:repeat(2,minmax(0,1fr)) !important;gap:10px !important}
  #founding [style*="minmax(min(170px, 100%), 1fr)"]>div{padding:16px !important}
  #founding .btn{display:block !important;text-align:center}
  #chat{height:340px !important}
}
@media (max-width:520px){
  [style*="minmax(min(240px, 100%), 1fr)); gap: 0"]{grid-template-columns:repeat(2,minmax(0,1fr)) !important}
  [style*="minmax(min(240px, 100%), 1fr)); gap: 0"]>div{padding:20px 16px !important;border-right:0 !important;border-bottom:1px solid #EBEBEB}
  [style*="minmax(min(240px, 100%), 1fr)); gap: 0"]>div:nth-child(odd){border-right:1px solid #EBEBEB !important}
  [style*="minmax(min(240px, 100%), 1fr)); gap: 0"]>div:nth-child(n+3){border-bottom:0}
  [style*="minmax(min(240px, 100%), 1fr)); gap: 0"]>div>div{font-size:17px !important}
  [style*="minmax(min(240px, 100%), 1fr)); gap: 0"]>div>p{font-size:13.5px !important}
  footer [style*="gap: 64px"]{display:grid !important;grid-template-columns:1fr 1fr;gap:32px 24px !important}
}
@media (prefers-reduced-motion: reduce){a[aria-label="Chat with ScaleItUp on WhatsApp"]{animation:none}}
'''

def patch(path, home):
    s = open(path, encoding='utf-8').read()
    if MARK in s:
        print('already patched', path); return
    n0 = len(s)
    # hero network colour: cyan leftover -> white
    s = s.replace("rgba(103,232,249,'+(.35*", "rgba(255,255,255,'+(.22*").replace('rgba(103,232,249,.85)', 'rgba(255,255,255,.7)')
    s = s.replace('#16244A', '#262626')
    # footer: merge duplicate "Get in touch" columns into Contact + Follow
    s = re.sub(r'(<span style="color: #FFFFFF; font-weight: 600">)Get in touch(</span>\s*<a [^>]*>WhatsApp: \+880 1601-227435</a>\s*<a [^>]*>contact@scaleitupbd.com</a>\s*)(<a [^>]*>Facebook: ScaleItUp BD</a>)',
               lambda m: m.group(1)+'Follow'+'</span>\n'+m.group(3).replace('Facebook: ScaleItUp BD','Facebook'), s)
    s = re.sub(r'(<a href="https://www.instagram.com/scaleitupbd/"[^>]*class="flnk"[^>]*>)Instagram: @scaleitupbd(</a>)(\s*</div>\s*<div style="display: flex; flex-direction: column; gap: 12px; font-size: 14px">\s*<span style="color: #FFFFFF; font-weight: 600">Follow</span>)',
               lambda m: m.group(3)+'\n'+m.group(1)+'Instagram'+m.group(2), s)
    if home:
        s = s.replace('#9AA1B2', '#A3A3A3')
        # founding: invisible CTA + dead glow + cyan pill border
        s = s.replace('margin-top: 28px; background: #0A0A0A; color: #FFFFFF; text-decoration: none; font-weight: 600; padding: 15px 24px',
                      'margin-top: 28px; background: #FFFFFF; color: #0A0A0A; text-decoration: none; font-weight: 600; padding: 15px 24px')
        s = s.replace('background: radial-gradient(circle, rgba(10,10,10,.35), rgba(10,10,10,0) 70%)', 'background: radial-gradient(circle, rgba(255,255,255,.14), rgba(255,255,255,0) 70%)')
        s = s.replace('border: 1px solid rgba(103,232,249,.35)', 'border: 1px solid rgba(255,255,255,.25)')
        s = s.replace('class="btn" style="align-self: flex-start; background: #0A0A0A; color: #FFFFFF;', 'class="btn" style="align-self: flex-start; background: #FFFFFF; color: #0A0A0A;')
        # contact form submit: white on white -> black
        s = s.replace('<button type="submit" class="btn" style="border: 0; cursor: pointer; background: #FFFFFF; color: #0A0A0A;',
                      '<button type="submit" class="btn" style="border: 0; cursor: pointer; background: #0A0A0A; color: #FFFFFF;')
    s = s.replace('</head>', '<style>' + CSS + '</style>\n</head>', 1)
    open(path, 'w', encoding='utf-8').write(s)
    print('patched', path, n0, '->', len(s))

patch(sys.argv[1], True)
patch(sys.argv[2], False)
