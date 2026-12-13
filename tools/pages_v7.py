# Builds the multi-page v7 preview from assets/preview-v7/index.html (the homepage).
# Usage: python3 tools/pages_v7.py [base]   base defaults to /assets/preview-v7/
import re, sys, os, html
BASE = sys.argv[1] if len(sys.argv) > 1 else '/assets/preview-v7/'
ROOT = os.path.join(os.path.dirname(__file__), '..', 'assets', 'preview-v7')
HOME = os.path.join(ROOT, 'index.html')
s = open(HOME, encoding='utf-8').read()
WA = 'https://wa.me/8801863615267?text=Hi%20ScaleItUp%2C%20I%27d%20like%20a%20free%20demo'
LI = 'https://www.linkedin.com/company/scaleitupbd/'
L = lambda p: BASE + p  # link helper
LIME = '<span style="color:#C7F304">.</span>'


def ico(name, size=18):
    P = {
     'wa': '<path d="M3.5 20.5l1.2-4.1A8.5 8.5 0 1 1 8 19.6z"/><path d="M9 8.6c.2-.5.5-.6.8-.6h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .5-.1.6l-.5.6c-.1.1-.1.3 0 .5.6 1.1 1.5 2 2.6 2.6.2.1.4.1.5 0l.6-.6c.2-.2.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3-.2.6-.6.8-.7.4-1.6.5-2.5.2-2.3-.8-4.3-2.8-5.1-5.1-.3-.9-.2-1.8.4-2.6z" fill="currentColor" stroke="none"/>',
     'mail': '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/>',
     'ig': '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>',
     'fb': '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
     'li': '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
     'phone': '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
     'pin': '<path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>'}
    return f'<svg class="ic" width="{size}" height="{size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{P[name]}</svg>'

# ---------- shared nav ----------
NAV_ITEMS = [('services/', 'Services'), ('work/', 'Work'), ('use-cases/', 'Use cases'), ('process/', 'Process'),
             ('pricing/', 'Pricing'), ('about/', 'About'), ('faq/', 'FAQ')]
def nav(active=''):
    a = ''.join(f'<a href="{L(p)}" class="lnk{" on" if p == active else ""}" style="color: #B8C2D6; text-decoration: none">{t}</a>\n' for p, t in NAV_ITEMS)
    return ('<!--NAV--><nav id="nav" aria-label="Main" style="display: flex; flex-wrap: wrap; gap: 28px; align-items: center; font-size: 15px">\n' + a +
            f'<a href="{L("contact/")}" class="btn" style="background: transparent; color: #FFFFFF; box-shadow: inset 0 0 0 1px rgba(255,255,255,.28); text-decoration: none; font-weight: 600; padding: 11px 20px; border-radius: 10px">Get a free demo</a>\n</nav><!--/NAV-->')
def footer():
    col = lambda h, items: '<div class="fcol"><span>' + h + '</span>' + ''.join(
        f'<a href="{u}" class="flnk"{" target=_blank rel=noopener" if u.startswith("http") else ""}>{t}</a>' for t, u in items) + '</div>'
    return ('<!--FOOT--><footer class="ft"><div class="wrap ft-in"><div class="ft-top"><div class="ft-brand">'
            f'<a href="{BASE}"><img src="/assets/v3/scaleitup-logo.svg?v=4" alt="ScaleItUp" width="122" height="32" loading="lazy"></a>'
            '<p>Less Busywork. More Business. We build what your business runs on.</p>'
            f'<a class="btnl sm" href="{L("contact/")}">Get a free demo <span class="arr">→</span></a></div><div class="ft-cols">'
            + col('Services', [('AI agents', L('services/#ai')), ('Automation', L('services/#automation')), ('Websites', L('services/#websites')), ('Custom tools', L('services/#tools')), ('Short-form content', L('services/#content'))])
            + col('Company', [('About', L('about/')), ('Our work', L('work/')), ('Use cases', L('use-cases/')), ('Process', L('process/')), ('Pricing', L('pricing/')), ('FAQ', L('faq/'))])
            + '<div class="fcol"><span>Get in touch</span>'
            + f'<a href="{WA}" class="flnk fi" target=_blank rel=noopener>{ico("wa")}+880 1863-615267</a>'
            + f'<a href="tel:+8801863615267" class="flnk fi">{ico("phone")}Call us</a>'
            + f'<a href="mailto:contact@scaleitupbd.com" class="flnk fi">{ico("mail")}contact@scaleitupbd.com</a>'
            + '<div class="soc">' + ''.join(f'<a href="{u}" target=_blank rel=noopener aria-label="{t}" title="{t}">{ico(i)}</a>' for i, t, u in [('wa', 'WhatsApp', WA), ('ig', 'Instagram', 'https://www.instagram.com/scaleitupbd/'), ('fb', 'Facebook', 'https://www.facebook.com/scaleitup.bd'), ('li', 'LinkedIn', LI)]) + '</div></div>'
            + '</div></div><div class="ft-bot"><span>© 2026 ScaleItUp. All rights reserved.</span><span>'
            f'<a href="{L("privacy/")}" class="flnk">Privacy</a> · <a href="{L("terms/")}" class="flnk">Terms</a> · Narayanganj, Bangladesh · Clients worldwide</span></div></div></footer><!--/FOOT-->')

# install markers in the homepage once
if '<!--NAV-->' not in s:
    a = s.index('<nav id="nav"'); b = s.index('</nav>', a) + 6; s = s[:a] + '<!--NAV--><!--/NAV-->' + s[b:]
if '<!--FOOT-->' not in s:
    a = s.index('<footer'); b = s.index('</footer>', a) + 9; s = s[:a] + '<!--FOOT--><!--/FOOT-->' + s[b:]
def put(doc, tag, val):
    a = doc.index(f'<!--{tag}-->'); b = doc.index(f'<!--/{tag}-->') + len(f'<!--/{tag}-->'); return doc[:a] + val + doc[b:]
s = put(s, 'NAV', nav()); s = put(s, 'FOOT', footer())
s = s.replace('<a href="#top" aria-label="ScaleItUp home"', f'<a href="{BASE}" aria-label="ScaleItUp home"')

# ---------- shared CSS for inner pages ----------
CSS = '''<style id="pg-css">
.wrap{max-width:1200px;margin:0 auto;padding-left:32px;padding-right:32px}
.sec{padding-top:104px;padding-bottom:104px}.sec.tight{padding-top:72px;padding-bottom:72px}
.bg-w{background:#fff;border-top:1px solid #E6E4DF;border-bottom:1px solid #E6E4DF}.bg-d{background:#0A0F1C;color:#fff}
.eyb{font-size:14px;font-weight:600;color:#0B1B33}.bg-d .eyb{color:#C7F304}
.h2{font-family:'Plus Jakarta Sans',sans-serif;font-weight:800;font-size:clamp(30px,3.6vw,46px);letter-spacing:-.03em;line-height:1.1;margin:12px 0 0}
.h3{font-family:'Plus Jakarta Sans',sans-serif;font-weight:700;font-size:22px;letter-spacing:-.01em;margin:0}
.lead{font-size:18px;line-height:1.7;color:#4B5468;max-width:640px;margin:18px 0 0}.bg-d .lead{color:#B8C2D6}
.p{font-size:16px;line-height:1.7;color:#4B5468;margin:12px 0 0}.bg-d .p{color:#B8C2D6}
.g2,.g3,.g4{display:grid;gap:20px;margin-top:48px}.g2{grid-template-columns:repeat(auto-fit,minmax(min(440px,100%),1fr))}.g3{grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr))}.g4{grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr))}
.pc{background:#fff;border:1px solid #E6E4DF;border-radius:20px;padding:30px;position:relative}.bg-w .pc{background:#F7F6F3}
.pcd{background:#111827;border:1px solid rgba(255,255,255,.08);border-radius:20px;padding:30px;position:relative;color:#fff}
.chk{list-style:none;padding:0;margin:18px 0 0;display:flex;flex-direction:column;gap:10px}.chk li{position:relative;padding-left:28px;font-size:15px;line-height:1.55;color:#3F4A5F}.bg-d .chk li,.pcd .chk li{color:#D3DAE8}
.chk li::before{content:"";position:absolute;left:0;top:3px;width:18px;height:18px;border-radius:50%;background:#0A0F1C url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='3.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 12.5l4 4 8-9'/%3E%3C/svg%3E") center/11px no-repeat}
.bg-d .chk li::before,.pcd .chk li::before{background-color:rgba(255,255,255,.14)}
.tag{display:inline-block;font-size:12px;font-weight:600;color:#0B1B33;background:#E8EBF1;border-radius:999px;padding:5px 11px}.bg-d .tag,.pcd .tag{background:rgba(255,255,255,.1);color:#D3DAE8}
.btnl{display:inline-flex;align-items:center;gap:8px;background:#C7F304;color:#0B1B33;text-decoration:none;font-weight:600;font-size:16px;padding:15px 24px;border-radius:12px;transition:transform .25s ease}.btnl:hover{transform:translateY(-2px)}.btnl.sm{font-size:14px;padding:11px 18px;margin-top:20px}
.btno{display:inline-flex;align-items:center;gap:8px;color:#0B1B33;text-decoration:none;font-weight:600;font-size:16px;padding:15px 24px;border-radius:12px;box-shadow:inset 0 0 0 1px #C9D0DD;transition:all .25s ease}.btno:hover{box-shadow:inset 0 0 0 1px #0B1B33}
.bg-d .btno,.pg-hero .btno{color:#fff;box-shadow:inset 0 0 0 1px rgba(255,255,255,.25)}
.btnl .arr,.btno .arr{transition:transform .3s cubic-bezier(.2,.7,.2,1)}.btnl:hover .arr,.btno:hover .arr{transform:translateX(4px)}
.pg-hero{position:relative;background:#0A0F1C;color:#fff;overflow:hidden}
.pg-in{position:relative;padding-top:120px;padding-bottom:132px;max-width:1200px;margin:0 auto;padding-left:32px;padding-right:32px}
.pg-in h1{font-family:'Plus Jakarta Sans',sans-serif;font-weight:800;font-size:clamp(42px,5.4vw,72px);line-height:1.04;letter-spacing:-.04em;margin:18px 0 0;max-width:900px}
.pg-in .sub{font-size:19px;line-height:1.65;color:#B8C2D6;max-width:620px;margin:24px 0 0}
.crumb{font-size:13px;color:#7C879C}.crumb a{color:#9AA6BD;text-decoration:none}.crumb a:hover{color:#fff}
.ctas{display:flex;flex-wrap:wrap;gap:14px;margin-top:36px}
.split{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(460px,100%),1fr));gap:56px;align-items:center}
.split+.split{margin-top:110px}
.shot{border-radius:18px;overflow:hidden;border:1px solid #E6E4DF;background:#fff;box-shadow:0 40px 80px -45px rgba(11,27,51,.45)}.shot img{display:block;width:100%;height:auto}
.num{font-family:'Plus Jakarta Sans',sans-serif;font-weight:800;font-size:15px;color:#9AA6BD}
.price{font-family:'Plus Jakarta Sans',sans-serif;font-weight:800;font-size:40px;letter-spacing:-.03em;margin:18px 0 0}.price small{font-size:15px;font-weight:600;color:#7C879C;letter-spacing:0}
.pcd .price small{color:#9AA6BD}.pcd .p{color:#B8C2D6}
.rec{position:absolute;top:-12px;left:30px;font-size:12px;font-weight:700;color:#0B1B33;background:#C7F304;border-radius:999px;padding:5px 10px}
.tl{position:relative;margin-top:56px;display:flex;flex-direction:column;gap:20px}.tl::before{content:"";position:absolute;left:27px;top:10px;bottom:10px;width:1px;background:#D3DAE8}
.tl-i{position:relative;display:grid;grid-template-columns:56px 1fr;gap:24px}.tl-n{width:56px;height:56px;border-radius:16px;background:#0A0F1C;color:#fff;display:flex;align-items:center;justify-content:center;font-family:'Plus Jakarta Sans',sans-serif;font-weight:800;position:relative;z-index:1}
.tl-c{background:#fff;border:1px solid #E6E4DF;border-radius:20px;padding:28px}.tl-c .cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr));gap:20px;margin-top:16px}
.lbl{font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#7C879C;font-weight:600}
.band{background:#0A0F1C;color:#fff;border-radius:28px;padding:64px 56px;display:flex;flex-wrap:wrap;gap:32px;align-items:center;justify-content:space-between;position:relative;overflow:hidden}
.band h2{font-family:'Plus Jakarta Sans',sans-serif;font-weight:800;font-size:clamp(28px,3.2vw,42px);letter-spacing:-.03em;line-height:1.1;margin:0;max-width:640px}
.band p{color:#B8C2D6;font-size:17px;margin:14px 0 0;max-width:560px;line-height:1.6}
.demo-card{display:flex;flex-direction:column;background:#fff;border:1px solid #E6E4DF;border-radius:20px;overflow:hidden;text-decoration:none;color:#0B1B33}
.demo-card .im{aspect-ratio:16/10;overflow:hidden;background:#0A0F1C}.demo-card .im img{width:100%;height:100%;object-fit:cover;object-position:top;display:block;transition:transform .8s cubic-bezier(.2,.7,.2,1)}
.demo-card:hover .im img{transform:scale(1.04)}.demo-card .bd{padding:26px}
.links{display:flex;flex-wrap:wrap;gap:8px;margin-top:18px}.links a{font-size:13px;font-weight:600;color:#0B1B33;text-decoration:none;padding:8px 12px;border-radius:999px;box-shadow:inset 0 0 0 1px #D3DAE8;transition:all .2s ease}.links a:hover{background:#0A0F1C;color:#fff;box-shadow:none}
.team{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr));gap:20px;margin-top:48px}
.av{width:64px;height:64px;border-radius:18px;background:#0A0F1C;color:#fff;display:flex;align-items:center;justify-content:center;font-family:'Plus Jakarta Sans',sans-serif;font-weight:800;font-size:22px;letter-spacing:-.02em}
.prose{max-width:760px}.prose h2{font-family:'Plus Jakarta Sans',sans-serif;font-size:22px;margin:40px 0 0}.prose p,.prose li{font-size:16px;line-height:1.75;color:#3F4A5F}
.faq-cat{margin-top:64px}.faq-cat:first-child{margin-top:0}
.ft{background:#0E1422;color:#9AA6BD}.ft-in{padding-top:72px;padding-bottom:28px}.ft-top{display:flex;flex-wrap:wrap;gap:48px;justify-content:space-between}
.ft-brand{max-width:340px}.ft-brand img{display:block;height:32px;width:auto}.ft-brand p{font-size:14px;line-height:1.65;margin:16px 0 0}
.ft-cols{display:flex;flex-wrap:wrap;gap:64px}.fcol{display:flex;flex-direction:column;gap:12px;font-size:14px}.fcol span{color:#fff;font-weight:600}.fcol a,.ft-bot a{color:#9AA6BD;text-decoration:none}.fcol a:hover,.ft-bot a:hover{color:#fff}
.ft-bot{margin-top:56px;padding-top:22px;border-top:1px solid rgba(255,255,255,.08);display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;font-size:13px}
.fi{display:inline-flex;align-items:center;gap:10px}.fi .ic{color:#7C879C;transition:color .25s ease}.fi:hover .ic{color:#C7F304}
.soc{display:flex;gap:10px;margin-top:8px}.soc a{width:40px;height:40px;border-radius:12px;display:flex;align-items:center;justify-content:center;color:#D3DAE8;background:rgba(255,255,255,.06);box-shadow:inset 0 0 0 1px rgba(255,255,255,.1);transition:all .25s ease}.soc a:hover{color:#0B1B33;background:#C7F304;box-shadow:none;transform:translateY(-2px)}
.ck-l{display:inline-flex;align-items:center;gap:8px}.ck-l .ic{color:#9AA6BD}a.ck:hover .ck-l .ic{color:#C7F304}
.pnote{font-size:13px;color:#737373;margin-top:6px;min-height:18px}.pcd .pnote{color:#A3A3A3}
.grow{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(380px,100%),1fr));gap:24px 48px;align-items:center;margin-top:20px}
.plist{margin-top:40px;border-top:1px solid #E7E7E4}.gh{font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#737373;font-weight:700;padding:28px 0 8px}
.prow{display:flex;flex-wrap:wrap;gap:12px 32px;justify-content:space-between;align-items:center;padding:20px 0;border-bottom:1px solid #E7E7E4}.prow b{display:block;font-size:17px;color:#0B1B33}.prow span{display:block;font-size:14px;color:#525252;margin-top:4px;max-width:560px}.prow .rp{text-align:right;font-family:'Plus Jakarta Sans',sans-serif;font-weight:800;font-size:22px;color:#0B1B33}.prow .rp i{font-style:normal;font-family:Inter,sans-serif;font-weight:500;font-size:13px;color:#737373}.prow .rp small{display:block;font-family:Inter,sans-serif;font-weight:500;font-size:12px;color:#737373;margin-top:2px}
h1,h2,h3,.h2,.band h2{text-wrap:balance}p,.p,.lead,li{text-wrap:pretty}
a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:2px solid #C7F304;outline-offset:3px;border-radius:8px}
.lbl{color:#636363}.bg-d .lbl,.pcd .lbl{color:#8F8F8F}.ck-l{color:#8F8F8F !important}
.pg-hero.sm .pg-in{padding-top:72px;padding-bottom:24px}.pg-hero.sm .pg-in h1{font-size:clamp(34px,4vw,52px)}
.prow .rp{white-space:nowrap}.price{font-variant-numeric:tabular-nums}
.lnk.on{color:#fff !important}.lnk.on::after{transform:scaleX(1) !important}
@media (max-width:860px){.sec{padding-top:72px;padding-bottom:72px}.pg-in{padding-top:72px;padding-bottom:84px}.band{padding:40px 26px}.split{gap:32px}.split+.split{margin-top:72px}.wrap,.pg-in{padding-left:20px;padding-right:20px}.ft-cols{gap:36px}}
</style>'''
if '<style id="pg-css">' in s:
    a = s.index('<style id="pg-css">'); b = s.index('</style>', a) + 8; s = s[:a] + CSS + s[b:]
else:
    s = s.replace('</head>', CSS + '\n</head>', 1)

for lab, ic in [('WhatsApp / Call', 'wa'), ('Email', 'mail'), ('Instagram', 'ig'), ('Facebook', 'fb'), ('LinkedIn', 'li'), ('Studio', 'pin')]:
    s = re.sub(r'<span class="ck-l">(?:<svg class="ic"(?:(?!</svg>|<span).)*</svg>)?' + re.escape(lab) + '</span>', lambda m: '<span class="ck-l">' + ico(ic, 14) + lab + '</span>', s, flags=re.S)
# homepage: deep links into the new pages
s = s.replace('href="/systems/"', f'href="{L("work/")}"')
open(HOME, 'w', encoding='utf-8').write(s)

HEAD = s[:s.index('<body>')]
TOP = s[s.index('<body>'):s.index('<!--/NAV-->') + 11]
TOP = TOP[:TOP.index('<!--NAV-->')]  # nav inserted per page
AFTER_NAV = s[s.index('<!--/NAV-->') + 11:s.index('</header>') + 9]
BOTTOM = s[s.index('<!--FOOT-->'):]
BOTTOM = BOTTOM.replace(BOTTOM[BOTTOM.index('<!--FOOT-->'):BOTTOM.index('<!--/FOOT-->') + 12], footer())

def page(slug, title, desc, hero, body):
    h = HEAD
    h = re.sub(r'<title>.*?</title>', f'<title>{html.escape(title)} | ScaleItUp</title>', h, count=1)
    h = re.sub(r'(<meta name="description" content=")[^"]*', lambda m: m.group(1) + html.escape(desc), h, count=1)
    h = re.sub(r'(<meta property="og:title" content=")[^"]*', lambda m: m.group(1) + html.escape(title + ' | ScaleItUp'), h, count=1)
    h = re.sub(r'(<meta property="og:url" content=")[^"]*', lambda m: m.group(1) + 'https://scaleitupbd.com/' + slug, h, count=1)
    h = re.sub(r'(<meta property="og:description" content=")[^"]*', lambda m: m.group(1) + html.escape(desc), h, count=1)
    h = re.sub(r'<link rel="canonical"[^>]*>\n?', '', h)
    h = h.replace('</title>', '</title>\n<link rel="canonical" href="https://scaleitupbd.com/' + slug + '">', 1)
    doc = h + TOP + nav(slug) + AFTER_NAV + '\n<main>' + hero + body + '</main>\n' + BOTTOM
    path = os.path.join(ROOT, slug) if slug.endswith('/') else os.path.join(ROOT, slug)
    if slug.endswith('/'):
        os.makedirs(path, exist_ok=True); path = os.path.join(path, 'index.html')
    open(path, 'w', encoding='utf-8').write(doc)

def hero(crumb, eyebrow, l1, l2, sub, ctas=True, sm=False):
    c = (f'<div class="ctas rise d3"><a class="btnl" href="{L("contact/")}">Get your free demo <span class="arr">→</span></a>'
         f'<a class="btno" href="{WA}" target="_blank" rel="noopener">WhatsApp us <span class="arr">→</span></a></div>') if ctas else ''
    return (f'<section class="hero-x pg-hero{" sm" if sm else ""}"><canvas id="hero-fx" aria-hidden="true"></canvas><div class="pg-in">'
            f'<div class="crumb rise"><a href="{BASE}">Home</a> / {crumb}</div>'
            f'<h1 class="h1x"><span class="ln"><span>{l1}</span></span>' + (f'<span class="ln"><span>{l2}{LIME}</span></span>' if l2 else '') + '</h1>' +
            (f'<p class="sub rise d2">{sub}</p>' if sub else '') + f'{c}</div></section>')

def band(t='See it working before you pay anything.', p='Tell us what slows your business down. Your free demo is ready within 24 hours.'):
    return (f'<section class="wrap sec tight"><div class="band rv"><div><h2>{t}</h2><p>{p}</p></div>'
            f'<div class="ctas" style="margin:0"><a class="btnl" href="{L("contact/")}">Get your free demo <span class="arr">→</span></a></div></div></section>')
def chk(items): return '<ul class="chk">' + ''.join(f'<li>{i}</li>' for i in items) + '</ul>'
def head2(eyb, h, lead='', extra=''):
    return f'<div class="rv"><div class="eyb">{eyb}</div><h2 class="h2">{h}</h2>' + (f'<p class="lead">{lead}</p>' if lead else '') + extra + '</div>'
IMG = '/assets/preview-v6/img/'
def shot(img, alt): return f'<div class="shot rv"><img src="{IMG}{img}-1200.webp" srcset="{IMG}{img}-1200.webp 1200w, {IMG}{img}.webp 2400w" sizes="(max-width:900px) 100vw, 560px" alt="{alt}" loading="lazy"></div>'

FAQ_N = [0]
def faq_items(items):
    out = ''
    for q, a in items:
        i = 100 + FAQ_N[0]; FAQ_N[0] += 1
        out += (f'<div style="background: #F7F6F3; border: 1px solid #E6E4DF; border-radius: 16px"><button type="button" aria-expanded="false" data-faq="{i}" style="width: 100%; display: flex; justify-content: space-between; align-items: center; gap: 16px; background: none; border: 0; cursor: pointer; font: inherit; text-align: left; padding: 22px 24px; color: #0B1B33">'
                f'<span style="font-weight: 600; font-size: 17px">{q}</span><span style="flex: none; width: 30px; height: 30px; border-radius: 50%; background: #FFFFFF; border: 1px solid #E6E4DF; color: #0B1B33; display: flex; align-items: center; justify-content: center; font-size: 20px; transition: transform .3s ease; transform: rotate(0deg)">+</span></button>'
                f'<p class="pop faq-a" data-faq-a="{i}" hidden style="margin: 0; padding: 0 24px 22px; font-size: 16px; line-height: 1.65; color: #4B5468">{a}</p></div>')
    return '<div style="display:flex;flex-direction:column;gap:12px;margin-top:28px">' + out + '</div>'

exec(open(os.path.join(os.path.dirname(__file__), 'pages_v7_content.py'), encoding='utf-8').read())
print('built')
