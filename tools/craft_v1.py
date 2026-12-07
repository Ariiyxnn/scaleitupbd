"""Craft pass v1: real work showcase on the homepage, stat-led About,
labelled tool strip, bigger type scale and tighter mobile rhythm.
Keeps the existing identity (midnight #181C2A, white, greys, Plus Jakarta Sans).
Run once: python3 tools/craft_v1.py index.html
"""
import re, sys

path = sys.argv[1]
# optional: ink colour of the page this runs on (#181C2A midnight, #0A0A0A black)
INK = sys.argv[2] if len(sys.argv) > 2 else "#181C2A"
html = open(path, encoding="utf-8").read()
assert "craft v1" not in html, "already applied"

# 1. Replace the text-only "Our work" banner with a visual work grid -------------
start = html.index('<section id="demos"')
end = html.index("</section>", start) + len("</section>")

def card(href, img, alt, tag, title, line, big=False, live=False):
    badge = ('<span class="wk-live"><i></i>Live client</span>' if live else
             '<span class="wk-tag">Working demo</span>')
    return f'''<a class="wk-card rv{' wk-big' if big else ''}" href="{href}">
<div class="wk-frame"><div class="wk-bar"><i></i><i></i><i></i></div>
<img src="{img}" alt="{alt}" loading="lazy" decoding="async"></div>
<div class="wk-meta"><div><div class="wk-kicker">{tag}</div><h3>{title}</h3><p>{line}</p></div>{badge}</div>
</a>'''

work = f'''<section id="demos" class="wk">
<div class="wk-head">
<div><div class="rv" style="font-size: 14px; font-weight: 600; color: #181C2A">Our work</div>
<h2 class="rv">Real systems, built end&nbsp;to&nbsp;end.</h2></div>
<div class="wk-side rv"><p>Open any one and try it. Every button works.</p>
<a href="/systems/" class="wk-all">See all work <span>→</span></a></div>
</div>
<div class="wk-grid">
{card("/demo/odbhoot/", "/work/od-site.jpg", "Odbhoot restaurant website with menu and Order now button", "Restaurant · Chashara", "Odbhoot", "Online ordering, staff desk and rider app. Orders come in without a single phone call.", big=True, live=True)}
{card("/systems/", "/work/vg-hero.jpg", "Vintage Global website homepage with an animated globe", "Studio website", "Vintage Global", "A fast, modern site for a remote creative team.", live=True)}
{card("/demo/gym71/", "/work/demo-gym.jpg", "Gym71 dashboard with members, dues and WhatsApp reminders", "Gym", "Gym71", "Members, dues and one-tap WhatsApp reminders.")}
{card("/demo/dining-lounge/", "/work/demo-restaurant.jpg", "Dining Lounge live order board", "Restaurant", "Dining Lounge", "Live order board from table QR to kitchen.")}
{card("/demo/smile-zone/", "/work/demo-clinic.jpg", "Smile Zone dental clinic booking website", "Dental clinic", "Smile Zone", "Online booking across three branches.")}
</div>
</section>'''
html = html[:start] + work + html[end:]

# 2. About: swap the four adjective cards for concrete numbers -------------------
a0 = html.index('<div style="flex: 1 1 360px; min-width: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px">')
a1 = html.index("</section>", a0)
stats = [("24h", "Free working demo, built for your business"),
         ("2–5 days", "Most projects go live"),
         ("30 days", "Of free fixes after launch"),
         ("1", "Direct line to the people building it")]
cells = "\n".join(f'<div class="ab-stat rv"><div class="ab-num">{n}</div><p>{t}</p></div>' for n, t in stats)
html = html[:a0] + f'<div class="ab-grid">\n{cells}\n</div>\n' + html[a1:]

# 3. Label the tool strip --------------------------------------------------------
m0 = html.index('<div style="background: #FFFFFF; border-bottom: 1px solid #E5E5E5; padding: 24px 0; overflow: hidden">\n<div class="marq"')
m1 = html.index('</div>\n</div>', m0) + len('</div>\n</div>')
block = html[m0:m1]
marq = block[block.index('<div class="marq"'):block.rindex('</div>')]
html = html[:m0] + ('<div class="tools-strip" style="background: #FFFFFF; border-bottom: 1px solid #E5E5E5; padding: 24px 0; overflow: hidden">\n'
    '<div class="tools-label">Works with the tools you already use</div>\n<div class="tools-track">' + marq + '</div>\n</div>') + html[m1:]

# 4. CSS layer -------------------------------------------------------------------
css = r'''<style>/* craft v1 */
/* type scale: a more confident hero and section headings */
.hero-x h1{font-size:clamp(46px,6.6vw,96px)!important;letter-spacing:-.045em!important;line-height:.98!important}
.hero-x h1+p,.hero-x h1~p{max-width:540px}
section h2[style*="clamp(32px, 3.8vw, 48px)"]{font-size:clamp(34px,4.3vw,56px)!important;letter-spacing:-.035em!important;line-height:1.05!important}
#top{padding-top:104px!important;padding-bottom:120px!important}
/* hero automation card: more depth */
#top>div:last-child>div{box-shadow:0 1px 0 rgba(24,28,42,.04),0 40px 80px -30px rgba(24,28,42,.35),0 0 0 1px rgba(24,28,42,.06)!important}

/* automation steps: filled check instead of an empty radio circle */
#top span[style*="border-radius: 50%"][style*="border: 2px solid #181C2A"]{width:22px!important;height:22px!important;margin-left:0!important;border:0!important;background:#181C2A url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 12.5l4 4 8-9'/%3E%3C/svg%3E") center/14px no-repeat!important}

/* tool strip label */
.tools-strip{display:flex;align-items:center;gap:40px}
.tools-label{flex:none;padding-left:max(32px,calc((100vw - 1200px)/2 + 32px));font-size:13px;font-weight:600;color:#6B7183;max-width:150px;line-height:1.35;position:relative;z-index:1}
.tools-track{flex:1;min-width:0;overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent);mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)}

/* work showcase */
.wk{max-width:1200px;margin:0 auto;padding:8px 32px 120px}
.wk-head{display:flex;flex-wrap:wrap;gap:24px;justify-content:space-between;align-items:flex-end;margin-bottom:40px}
.wk-head h2{font-family:'Plus Jakarta Sans',sans-serif;font-weight:800;font-size:clamp(34px,4.3vw,56px);letter-spacing:-.035em;line-height:1.05;margin:12px 0 0;max-width:640px}
.wk-side{max-width:320px}
.wk-side p{font-size:16px;line-height:1.6;color:#525252;margin:0 0 14px}
.wk-all{display:inline-flex;gap:8px;align-items:center;font-weight:700;font-size:15px;color:#181C2A;text-decoration:none;border-bottom:2px solid #181C2A;padding-bottom:3px}
.wk-all span{transition:transform .25s}.wk-all:hover span{transform:translateX(4px)}
.wk-grid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:20px}
.wk-card{grid-column:span 2;display:flex;flex-direction:column;text-decoration:none;color:#181C2A;background:#fff;border:1px solid #E5E5E5;border-radius:22px;overflow:hidden;transition:transform .35s cubic-bezier(.2,.7,.2,1),box-shadow .35s,border-color .35s}
.wk-card:nth-child(1){grid-column:span 4}
.wk-card:nth-child(2){grid-column:span 2}
.wk-card:hover{transform:translateY(-4px);border-color:#D4D4D4;box-shadow:0 30px 60px -30px rgba(24,28,42,.35)}
.wk-frame{margin:14px 14px 0;border-radius:12px;overflow:hidden;background:#181C2A;border:1px solid rgba(24,28,42,.08);aspect-ratio:16/10;position:relative}
.wk-big .wk-frame{aspect-ratio:auto;flex:1 1 auto;min-height:300px}
.wk-bar{position:absolute;top:0;left:0;right:0;height:22px;display:flex;gap:5px;align-items:center;padding:0 10px;background:rgba(255,255,255,.92);z-index:1;border-bottom:1px solid #EBEBEB}
.wk-bar i{width:7px;height:7px;border-radius:50%;background:#D4D4D4}
.wk-frame img{position:absolute;top:22px;left:0;width:100%;height:calc(100% - 22px);object-fit:cover;object-position:top left;display:block;transition:transform .6s cubic-bezier(.2,.7,.2,1)}
.wk-card:hover .wk-frame img{transform:scale(1.03)}
.wk-meta{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;padding:18px 20px 20px}
.wk-kicker{font-size:12px;font-weight:600;color:#6B7183;letter-spacing:.02em}
.wk-meta h3{font-family:'Plus Jakarta Sans',sans-serif;font-weight:800;font-size:20px;letter-spacing:-.02em;margin:4px 0 4px}
.wk-big .wk-meta h3{font-size:26px}
.wk-meta p{font-size:14px;line-height:1.55;color:#525252;margin:0}
.wk-tag,.wk-live{flex:none;font-size:12px;font-weight:600;border-radius:999px;padding:5px 10px;white-space:nowrap}
.wk-tag{background:#F2F2F2;color:#3A4052}
.wk-live{background:#181C2A;color:#fff;display:inline-flex;align-items:center;gap:6px}
.wk-live i{width:6px;height:6px;border-radius:50%;background:#22C55E;box-shadow:0 0 0 3px rgba(34,197,94,.25)}

/* about: numbers instead of adjectives */
.ab-grid{flex:1 1 380px;min-width:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));border-top:1px solid #DADADA}
.ab-stat{padding:24px 20px 24px 0;border-bottom:1px solid #DADADA}
.ab-stat:nth-child(odd){border-right:1px solid #DADADA}
.ab-stat:nth-child(even){padding-left:24px}
.ab-num{white-space:nowrap;font-family:'Plus Jakarta Sans',sans-serif;font-weight:800;font-size:clamp(30px,3vw,42px);letter-spacing:-.04em;line-height:1;color:#181C2A}
.ab-stat p{font-size:14px;line-height:1.5;color:#525252;margin:10px 0 0}

/* tablet */
@media (max-width:980px){
  .wk-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  .wk-card,.wk-card:nth-child(2){grid-column:span 1}
  .wk-card:nth-child(1){grid-column:span 2}
}
/* phone: tighter rhythm, less scrolling */
@media (max-width:640px){
  #top{padding-top:40px!important;padding-bottom:64px!important;gap:40px!important}
  .hero-x h1{font-size:clamp(42px,12.5vw,54px)!important}
  .hero-x p{font-size:17px!important;line-height:1.6!important}
  #top div[style*="font-size: 12px; color: #6B7183; margin-top: 2px"]{display:none}
  #top div[style*="padding: 12px 14px"]{padding:10px 12px!important}
  section[id]>div[style*="padding: 108px"],section[id]>div[style*="padding:108px"]{padding-top:72px!important;padding-bottom:72px!important}
  section[style*="padding: 112px 32px"],section[style*="padding: 108px 32px"]{padding-top:72px!important;padding-bottom:72px!important}
  section[style*="max-width: 1200px"]{padding-left:20px!important;padding-right:20px!important}
  .wk{padding:0 20px 80px}
  .wk-head{margin-bottom:28px}
  .wk-grid{display:grid;grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:84%;gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;margin:0 -20px;padding:0 20px 8px;scrollbar-width:none}
  .wk-grid::-webkit-scrollbar{display:none}
  .wk-card{scroll-snap-align:start}
  .wk-card,.wk-card:nth-child(1),.wk-card:nth-child(2){grid-column:span 1}
  .wk-big .wk-frame{min-height:0;aspect-ratio:16/10}
  .wk-big .wk-meta h3{font-size:22px}
  .tools-strip{flex-direction:column;align-items:stretch;gap:12px;padding:18px 0!important}
  .tools-label{padding-left:20px;max-width:none}
  .ab-num{font-size:30px}
}
</style>
'''
if INK != "#181C2A":
    css = css.replace("#181C2A", INK)
    # the black site has a dark hero: white check tiles, light sublines
    css = css.replace('[style*="border: 2px solid ' + INK + '"]{width:22px!important;height:22px!important;margin-left:0!important;border:0!important;background:' + INK,
                      '[style*="border: 2px solid #FFFFFF"]{width:22px!important;height:22px!important;margin-left:0!important;border:0!important;background:#FFFFFF')
    css = css.replace("stroke='white'", "stroke='black'")
    css = css.replace('color: #6B7183; margin-top: 2px', 'color: #A3A3A3; margin-top: 2px')
    html = html.replace('color: #181C2A">Our work', 'color: ' + INK + '">Our work')
html = html.replace("</head>", css + "</head>", 1)
open(path, "w", encoding="utf-8").write(html)
print("ok")
