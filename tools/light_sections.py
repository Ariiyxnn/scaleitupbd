"""Turn hero, live-demo and contact sections from midnight to light. Header, founding card, 'our work' card and footer stay midnight."""
import re,sys
MID='#181C2A'
def flip(seg):
    seg=re.sub(r'radial-gradient\(circle, rgba\(255,255,255,[.0-9]+\), rgba\(255,255,255,0\) 70%\)','radial-gradient(circle, rgba(120,132,170,.16), rgba(120,132,170,0) 70%)',seg)
    seg=seg.replace('background: #E5E5E5','background: @MID@').replace('background: #20253A','background: @WHITE@')
    for a,b in [('#BDBDBD','#4B5163'),('#D4D4D4','#3A4052'),('#E5E5E5','#2A3045'),('#A3A3A3','#6B7183')]:
        seg=seg.replace(a,b)
    seg=seg.replace('#FFFFFF','@MID@').replace(MID,'@WHITE@').replace('@MID@',MID).replace('@WHITE@','#FFFFFF')
    seg=seg.replace('rgba(255,255,255,','rgba(24,28,42,').replace('rgba(0,0,0,.6)','rgba(24,28,42,.16)').replace('rgba(0,0,0,.7)','rgba(24,28,42,.25)')
    return seg
def patch(s,start,end):
    i=s.index(start);j=s.index(end,i)
    return s[:i]+flip(s[i:j])+s[j:]
p=sys.argv[1];s=open(p).read()
s=patch(s,'<section class="hero-x"','</section>')
s=patch(s,'<section id="demo"','<div class="rv" style="flex: 1 1 340px')
s=s.replace('box-shadow: 0 50px 100px -30px rgba(0,0,0,.7), 0 0 0 1px rgba(255,255,255,.12)','box-shadow: 0 50px 100px -40px rgba(24,28,42,.35), 0 0 0 1px rgba(24,28,42,.08)')
s=patch(s,'<section id="contact"','<div class="rv" style="flex: 1 1 420px')
s=s.replace('box-shadow: 0 40px 80px -30px rgba(0,0,0,.5)">\n<div id="thanks"','border: 1px solid #E6E8EE; box-shadow: 0 40px 80px -40px rgba(24,28,42,.25)">\n<div id="thanks"')
# hero canvas lines
s=s.replace("rgba(255,255,255,'+(.22*","rgba(24,28,42,'+(.16*").replace('rgba(255,255,255,.7)','rgba(24,28,42,.45)')
CSS='''<style>/* light sections v1 */
.hero-x,#demo,#contact{background:#FFFFFF !important}
#demo{border-top:1px solid #E6E8EE;border-bottom:1px solid #E6E8EE}
.hero-x{background:linear-gradient(180deg,#F4F6FA 0%,#FFFFFF 70%) !important;border-bottom:1px solid #E6E8EE !important}
#contact{background:linear-gradient(180deg,#FFFFFF 0%,#F4F6FA 100%) !important}
.shine{background:linear-gradient(100deg,#8E95A8 0%,#5A6178 20%,#181C2A 40%,#8E95A8 60%,#5A6178 80%,#8E95A8 100%) !important;background-size:250% 100% !important;-webkit-background-clip:text !important;background-clip:text !important;color:transparent !important}
.hero-x::after,#demo::after,#contact::after{opacity:.025 !important;mix-blend-mode:multiply !important}
#hero-fx{opacity:.55 !important}
.hero-x a:focus-visible,#contact a:focus-visible{outline-color:#181C2A !important}
.hero-x [style*="background: #FFFFFF; border: 1px solid rgba(24,28,42,.08); border-radius: 14px"]{box-shadow:0 1px 2px rgba(24,28,42,.05)}
.hero-x .rise.d3>div[style*="border-radius: 20px"]{background:#FFFFFF !important;box-shadow:0 40px 80px -40px rgba(24,28,42,.28),0 0 0 1px rgba(24,28,42,.06) !important}
a[href="#demo"][style*="border: 1px solid rgba(24,28,42,.22)"]:hover{background:rgba(24,28,42,.05);border-color:rgba(24,28,42,.4) !important;color:#181C2A}
@keyframes glow{0%,100%{box-shadow:0 0 0 0 rgba(22,163,74,.45)}50%{box-shadow:0 0 0 8px rgba(22,163,74,0)}}
.hero-x .glow{background:#16A34A !important}
</style>
</head>'''
s=s.replace('</head>',CSS,1)
open(p,'w').write(s)
print('ok')
