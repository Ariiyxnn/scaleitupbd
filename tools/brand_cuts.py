"""Swap the site to the Cut S mark (heavy italic chamfered S). Usage: python3 tools/brand_cuts.py
Writes the inline mark into the HTML, favicon/logo SVGs, and render pages for the PNG assets."""
import re, glob, os
W, H = 129.92, 120.0
MARK = ("M58.12 0 L22.89 28.2 L11.47 74 L79.47 74 L77.92 80.2 L63.18 92 L6.98 92 L0 120 L67.8 120 "
        "L103.03 91.8 L114.45 46 L46.45 46 L48 39.8 L62.74 28 L122.94 28 L129.92 0 Z")
AZ, NAVY = "#5B4FF5", "#0A0B1F"
VB = f"0 0 {W} {H}"
def inline(h):
    return (f'<svg width="{round(h*W/H,1)}" height="{h}" viewBox="{VB}" aria-hidden="true" class="brand-mark">'
            f'<path d="{MARK}" fill="{AZ}"/></svg>')
old = re.compile(r'<svg width="[\d.]+" height="(\d+)" viewBox="0 0 203 266" aria-hidden="true" class="brand-mark">.*?</svg>', re.S)
for f in glob.glob("**/*.html", recursive=True):
    s = open(f).read(); o = s
    s = old.sub(lambda m: inline(int(m.group(1)) - 4), s)
    s = re.sub(r'(favicon\.svg|favicon-48\.png|icon-180\.png)\?v=8', r'\1?v=9', s)
    s = s.replace("og.jpg?v=4", "og.jpg?v=5")
    if s != o: open(f, "w").write(s); print("updated", f)
def tile(size, bg, pad, color=AZ, radius=0):
    s = (size - 2*pad) / max(W, H); x = (size - W*s)/2; y = (size - H*s)/2
    r = f'<rect width="{size}" height="{size}" rx="{radius}" fill="{bg}"/>' if bg else ""
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {size} {size}">{r}'
            f'<path transform="translate({x:.2f} {y:.2f}) scale({s:.4f})" d="{MARK}" fill="{color}"/></svg>')
open("assets/favicon.svg", "w").write(tile(64, None, 2))
open("assets/logo.svg", "w").write(tile(64, NAVY, 14, radius=14))
open("/tmp/ls/mark.txt", "w").write(MARK)
