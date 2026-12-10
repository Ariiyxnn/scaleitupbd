"""Swap the site to the final Canva brand: step-S mark, ScaleItUp wordmark, new favicon/icons/og."""
import re, sys
MARK = "M60 63 L203 0 L203 78.5 L60 141.5 Z M0 188 L171 112 L171 190 L0 266 Z"
def mark_svg(h):
    w = round(h * 203 / 266, 1)
    return (f'<svg width="{w}" height="{h}" viewBox="0 0 203 266" aria-hidden="true" class="brand-mark">'
            f'<path d="{MARK}" fill="#3A6BFF"/></svg>')
old_svg = re.compile(r'<svg width="(\d+)" height="\d+" viewBox="0 0 64 64" aria-hidden="true" class="brand-mark">.*?</svg>', re.S)
old_word = re.compile(r'(<span class="brand-word"[^>]*?)letter-spacing: -0\.045em; color: #FFFFFF">scaleit<span style="color: #8CAEFF">up</span></span>')
for f in sys.argv[1:]:
    s = open(f).read()
    s, n1 = old_svg.subn(lambda m: mark_svg(int(m.group(1)) - 2), s)
    s, n2 = old_word.subn(r'\1letter-spacing: -0.035em; color: #FFFFFF">ScaleItUp</span>', s)
    open(f, 'w').write(s); print(f, n1, n2)
