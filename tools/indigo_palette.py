"""Premium indigo palette (numanwebs-style reference): indigo on deep navy, gradient header with centred nav.
Usage: python3 tools/indigo_palette.py  (idempotent)"""
import re
FILES = ["index.html", "systems/index.html", "assets/lead.js"]
MAP = [
    ("#3A6BFF", "#4F46E5"), ("#2F5DF0", "#4338CA"), ("#1648E0", "#4338CA"),
    ("#8CAEFF", "#A5B4FC"), ("#C7D6FF", "#C7D2FE"), ("#BFD0FF", "#C7D2FE"),
    ("#E9EFFF", "#EEF0FF"), ("#C9D3EE", "#CFD1F2"), ("#1A2550", "#231C70"),
    ("#0B1020", "#0A0B1F"),
    ("rgba(58,107,255", "rgba(79,70,229"), ("rgba(140,174,255", "rgba(165,180,252"),
    ("rgba(11,16,32", "rgba(10,11,31"),
]
CSS = """<style id="indigo-header">
header{background:linear-gradient(100deg,#0A0B1F 0%,#14123F 55%,#221C6E 100%)!important;border-bottom:1px solid rgba(165,180,252,.10)!important}
header.scrolled{box-shadow:0 12px 34px -14px rgba(10,11,31,.8)}
header .brand-mark path{fill:#5B4FF5}
@media (min-width:861px){
 header>div{padding-top:18px!important;padding-bottom:18px!important;flex-wrap:nowrap!important}
 #nav{flex:1;gap:34px!important;margin-left:40px}
 #nav>a.lnk:first-of-type{margin-left:auto}
 #nav>a.btn{margin-left:auto}
 #nav a.lnk{color:#C3C6DE!important;font-size:16px;font-weight:500}
 #nav a.lnk:hover{color:#fff!important}
 #nav a.btn{border-radius:12px!important;padding:12px 22px!important}
}
@media (max-width:860px){#nav{background:#0F0E2E!important}}
</style>"""
for f in FILES:
    s = open(f).read(); o = s
    for a, b in MAP:
        s = re.sub(re.escape(a), b, s, flags=re.I)
    if f.endswith(".html") and 'id="indigo-header"' not in s:
        s = s.replace("</head>", CSS + "\n</head>", 1)
    if s != o: open(f, "w").write(s); print("updated", f)
