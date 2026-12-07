"""Mobile performance + local SEO pass (Dec 2026).

Run from the repo root:  python3 tools/perf_seo_v1.py
Idempotent: every change is guarded by a marker so running twice does nothing.

What it does
- Fonts: Google Fonts CSS no longer blocks first paint (preload + swap), preconnect to gstatic.
- Mobile / touch / low-end phones: no blur filters in reveal + headline animations,
  no backdrop blur on the sticky header, hero glow + canvas network stopped,
  no permanent will-change on every section (was creating dozens of GPU layers).
- Removes duplicated JS from older builds (second progress bar, second count-up).
- Hero screenshot: responsive WebP via <picture> (phones download ~25 KB instead of ~98 KB).
- Contrast fixes flagged by Lighthouse.
- SEO: canonical, better titles/descriptions aimed at Narayanganj + Dhaka, ProfessionalService
  (LocalBusiness) + WebSite JSON-LD, og:locale, correct og:url on /systems/.
"""
import json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MARK = "<!-- perf-seo-v1 -->"

FONT_HREF = ("https://fonts.googleapis.com/css2?family=Manrope:wght@500;600;700;800"
             "&amp;family=Inter:wght@400;500;600&amp;display=swap")
FONT_OLD = ('<link rel="preconnect" href="https://fonts.googleapis.com">\n'
            f'<link href="{FONT_HREF}" rel="stylesheet">')
FONT_NEW = ('<link rel="preconnect" href="https://fonts.googleapis.com">\n'
            '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n'
            f'<link rel="preload" as="style" href="{FONT_HREF}">\n'
            f'<link href="{FONT_HREF}" rel="stylesheet" media="print" onload="this.media=\'all\'">\n'
            f'<noscript><link href="{FONT_HREF}" rel="stylesheet"></noscript>')

PERF_CSS = """<style>/* perf-seo-v1: lighter motion on phones and low-end devices */
.rv{will-change:auto}
[role="tab"][aria-selected="true"]{background:#2F5DF0!important}
.marq{color:#737373!important}
section div.rv[style*="font-size: 14px; font-weight: 600; color: #111628"]{color:#2F5DF0!important}
/* pulsing rings: box-shadow animations repaint every frame (measured ~420 ms/s of main thread on a
   throttled phone). Same look, done with a transform/opacity pseudo-element the GPU handles. */
a[aria-label="Chat with ScaleItUp on WhatsApp"],.hx-pill i{animation:none!important}
a[aria-label="Chat with ScaleItUp on WhatsApp"]::after{content:"";position:absolute;inset:0;border-radius:inherit;background:rgba(22,163,74,.5);z-index:-1;pointer-events:none;animation:siuRing 2.8s ease-out 2s infinite}
.hx-pill i{position:relative}
.hx-pill i::after{content:"";position:absolute;inset:-4px;border-radius:50%;background:rgba(74,222,128,.35);pointer-events:none;animation:siuRing 2.4s ease-out infinite}
@keyframes siuRing{0%{transform:scale(1);opacity:.7}70%,100%{transform:scale(1.45);opacity:0}}
@media (prefers-reduced-motion:reduce){a[aria-label="Chat with ScaleItUp on WhatsApp"]::after,.hx-pill i::after{animation:none!important;opacity:0}}
@media (hover:none),(pointer:coarse),(max-width:860px){
  header{backdrop-filter:none!important;-webkit-backdrop-filter:none!important;background:#111628!important}
  .hx-glow{animation:none!important}
  .hx #hero-fx,#hero-fx{display:none!important}
  .hx h1 .hw{filter:none!important}
  @keyframes hxWord{to{opacity:1;transform:none}}
  @keyframes azRise{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:none}}
  .hx-s2,.hx-s3{animation:none!important}
  .shine{animation:none!important}
}
</style>"""


def ld_json():
    biz = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "ProfessionalService",
                "@id": "https://scaleitupbd.com/#business",
                "name": "ScaleItUp BD",
                "url": "https://scaleitupbd.com/",
                "logo": "https://scaleitupbd.com/assets/icon-512.png",
                "image": "https://scaleitupbd.com/og.jpg",
                "description": ("Websites, AI chatbots and business automation for shops, restaurants, "
                                "clinics, gyms, salons and coaching centres in Narayanganj and Dhaka. "
                                "Free working demo within 24 hours."),
                "telephone": "+8801601227435",
                "email": "contact@scaleitupbd.com",
                "priceRange": "৳৳",
                "currenciesAccepted": "BDT",
                "address": {
                    "@type": "PostalAddress",
                    "addressLocality": "Narayanganj",
                    "addressRegion": "Dhaka Division",
                    "addressCountry": "BD"
                },
                "areaServed": [
                    {"@type": "City", "name": "Narayanganj"},
                    {"@type": "City", "name": "Dhaka"},
                    {"@type": "Country", "name": "Bangladesh"}
                ],
                "knowsAbout": ["Website design", "AI chatbots", "WhatsApp automation",
                               "Facebook Messenger chatbots", "Online ordering systems",
                               "Booking systems", "Business automation"],
                "sameAs": ["https://www.facebook.com/scaleitup.bd",
                           "https://www.instagram.com/scaleitupbd/"],
                "contactPoint": {
                    "@type": "ContactPoint",
                    "telephone": "+8801601227435",
                    "contactType": "sales",
                    "areaServed": "BD",
                    "availableLanguage": ["English", "Bengali"]
                },
                "hasOfferCatalog": {
                    "@type": "OfferCatalog",
                    "name": "Services",
                    "itemListElement": [
                        {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "Business website design"}},
                        {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "AI chatbot for Facebook, WhatsApp and website"}},
                        {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "Order, booking and admin automation"}}
                    ]
                }
            },
            {
                "@type": "WebSite",
                "@id": "https://scaleitupbd.com/#website",
                "url": "https://scaleitupbd.com/",
                "name": "ScaleItUp BD",
                "publisher": {"@id": "https://scaleitupbd.com/#business"},
                "inLanguage": "en"
            }
        ]
    }
    return ('<script type="application/ld+json">' +
            json.dumps(biz, ensure_ascii=False, separators=(",", ":")) + "</script>")


PAGES = {
    "index.html": {
        "canonical": "https://scaleitupbd.com/",
        "title": "ScaleItUp BD | Websites, AI Chatbots &amp; Automation in Narayanganj &amp; Dhaka",
        "desc": ("Websites, AI chatbots and automation for shops, restaurants, clinics, gyms and salons "
                 "in Narayanganj and Dhaka. See a free working demo of your own system within 24 hours."),
        "schema": True,
    },
    "systems/index.html": {
        "canonical": "https://scaleitupbd.com/systems/",
        "title": "Our Work: Websites &amp; Systems We Built | ScaleItUp BD, Narayanganj",
        "desc": ("Live websites, ordering systems, booking tools and chatbots ScaleItUp BD built for "
                 "restaurants, clinics, gyms, salons and coaching centres in Narayanganj and Dhaka."),
        "schema": False,
    },
}


def sub1(pat, rep, s, flags=0):
    new, n = re.subn(pat, rep, s, count=1, flags=flags)
    if n == 0:
        print("  ! pattern not found:", pat[:70])
    return new


def patch(rel, cfg):
    path = os.path.join(ROOT, rel)
    s = open(path, encoding="utf-8").read()
    if MARK in s:
        s2 = re.sub(r"<style>/\* perf-seo-v1: .*?</style>", lambda m: PERF_CSS, s, count=1, flags=re.S)
        if s2 != s:
            open(path, "w", encoding="utf-8").write(s2)
            print(rel, "refreshed perf CSS")
        else:
            print(rel, "already patched")
        return
    print("patching", rel)

    # --- head: titles, meta, canonical, schema ---
    s = sub1(r"<title>.*?</title>", f"<title>{cfg['title']}</title>", s)
    s = sub1(r'<meta name="description" content="[^"]*">',
             f'<meta name="description" content="{cfg["desc"]}">', s)
    s = sub1(r'<meta property="og:url" content="[^"]*">',
             f'<meta property="og:url" content="{cfg["canonical"]}">', s)
    s = sub1(r'<meta property="og:title" content="[^"]*">',
             f'<meta property="og:title" content="{cfg["title"]}">', s)
    head_extra = [MARK, f'<link rel="canonical" href="{cfg["canonical"]}">',
                  '<meta property="og:site_name" content="ScaleItUp BD">',
                  '<meta property="og:locale" content="en_BD">',
                  '<meta name="geo.region" content="BD-C">',
                  '<meta name="geo.placename" content="Narayanganj">']
    if cfg["schema"]:
        head_extra.append(ld_json())
    s = s.replace('<meta name="theme-color"', "\n".join(head_extra) + '\n<meta name="theme-color"', 1)

    # --- fonts: non-blocking ---
    if FONT_OLD in s:
        s = s.replace(FONT_OLD, FONT_NEW, 1)
    else:
        print("  ! font block not found")

    # --- mobile motion CSS, after the last </style> in head ---
    i = s.index("</head>")
    s = s[:i] + PERF_CSS + "\n" + s[i:]

    # --- old duplicate JS: second progress bar + second count-up ---
    old_prog = ("var pg=d.createElement('div');pg.id='prog';d.body.appendChild(pg);var hd=d.querySelector('header');\n"
                "  addEventListener('scroll',function(){var h=d.documentElement.scrollHeight-innerHeight;"
                "pg.style.transform='scaleX('+(h>0?scrollY/h:0)+')';if(hd)hd.classList.toggle('scrolled',scrollY>10);},{passive:true});")
    has_new_bar = "scroll-bar" in s
    if old_prog in s and has_new_bar:
        s = s.replace(old_prog,
                      "var hd=d.querySelector('header'),sc=false;\n"
                      "  addEventListener('scroll',function(){var v=scrollY>10;if(v!==sc){sc=v;if(hd)hd.classList.toggle('scrolled',v);}},{passive:true});", 1)
    old_count = "d.querySelectorAll('[data-count]').forEach(function(el){co.observe(el);});"
    if old_count in s and "/* count-up */" in s:
        s = s.replace(old_count, "/* count-up handled by azure motion below */", 1)

    # --- hero canvas: never start the loop on touch / small screens / reduced data ---
    old_cv = "var cv=d.getElementById('hero-fx');if(!cv)return;"
    new_cv = ("var cv=d.getElementById('hero-fx');if(!cv||matchMedia('(hover:none),(pointer:coarse),(max-width:860px)').matches"
              "||(navigator.connection&&navigator.connection.saveData))return;")
    if old_cv in s:
        s = s.replace(old_cv, new_cv, 1)

    # --- local wording ---
    s = s.replace("Made in Dhaka, Bangladesh", "Based in Narayanganj · Serving Dhaka &amp; all of Bangladesh")
    s = s.replace('color: #3A4052">Dhaka, Bangladesh</span>',
                  'color: #3A4052">Narayanganj &amp; Dhaka, Bangladesh</span>')

    # --- hero screenshot: responsive WebP ---
    hero_img = ('<img src="/work/demo-restaurant.jpg" alt="Dining Lounge live order board" '
                'width="1280" height="800" fetchpriority="high">')
    if hero_img in s:
        s = s.replace(hero_img,
                      '<picture><source type="image/webp" '
                      'srcset="/work/demo-restaurant-640.webp 640w, /work/demo-restaurant-1280.webp 1280w" '
                      'sizes="(max-width:1060px) 88vw, 600px">' + hero_img + '</picture>', 1)

    open(path, "w", encoding="utf-8").write(s)


def images():
    try:
        from PIL import Image
    except ImportError:
        print("Pillow missing: skipping WebP"); return
    work = os.path.join(ROOT, "work")
    for name in sorted(os.listdir(work)):
        if not name.endswith(".jpg"):
            continue
        base = name[:-4]
        im = Image.open(os.path.join(work, name)).convert("RGB")
        for w in (640, 1280):
            out = os.path.join(work, f"{base}-{w}.webp")
            if os.path.exists(out) or im.width < w * 0.9:
                continue
            h = round(im.height * w / im.width)
            im.resize((w, h), Image.LANCZOS).save(out, "WEBP", quality=78, method=6)


def demo_noindex():
    demo = os.path.join(ROOT, "demo")
    for d in sorted(os.listdir(demo)):
        p = os.path.join(demo, d, "index.html") if os.path.isdir(os.path.join(demo, d)) else None
        if d == "index.html":
            p = os.path.join(demo, d)
        if not p or not os.path.exists(p):
            continue
        s = open(p, encoding="utf-8").read()
        if 'name="robots"' in s:
            continue
        s2 = re.sub(r"(<meta charset=[^>]*>)", r'\1\n<meta name="robots" content="noindex">', s, count=1, flags=re.I)
        if s2 != s:
            open(p, "w", encoding="utf-8").write(s2)
            print("noindex ->", os.path.relpath(p, ROOT))


def pictures(rel):
    """Wrap every remaining /work/*.jpg <img> that has WebP versions in a <picture>."""
    path = os.path.join(ROOT, rel)
    s = open(path, encoding="utf-8").read()
    def rep(m):
        name = m.group(1)
        if not os.path.exists(os.path.join(ROOT, "work", f"{name}-640.webp")):
            return m.group(0)
        big = os.path.exists(os.path.join(ROOT, "work", f"{name}-1280.webp"))
        srcset = f"/work/{name}-640.webp 640w" + (f", /work/{name}-1280.webp 1280w" if big else "")
        return (f'<picture><source type="image/webp" srcset="{srcset}" '
                f'sizes="(max-width:860px) 92vw, 640px">{m.group(0)}</picture>')
    s2 = re.sub(r'(?<!</source>)(?<!sizes="\(max-width:1060px\) 88vw, 600px">)<img src="/work/([a-z0-9-]+)\.jpg"[^>]*>', rep, s)
    if s2 != s:
        open(path, "w", encoding="utf-8").write(s2)
        print("pictures ->", rel, s2.count("<picture>"))


if __name__ == "__main__":
    images()
    for rel, cfg in PAGES.items():
        patch(rel, cfg)
        if "<picture><source type=\"image/webp\" srcset=\"/work/od-" not in open(os.path.join(ROOT, rel), encoding="utf-8").read():
            pictures(rel)
    demo_noindex()
