# Build the live (root URL) version of preview v8 into deploy/<date>/ plus a manifest with sha256.
import os, re, shutil, hashlib, json, sys
R = os.path.join(os.path.dirname(__file__), '..')
SRC = os.path.join(R, 'assets', 'preview-v8'); IMG = os.path.join(R, 'assets', 'preview-v6', 'img')
OUT = os.path.join(R, 'deploy', sys.argv[1] if len(sys.argv) > 1 else '2026-12-13')
if os.path.isdir(OUT): shutil.rmtree(OUT)
PAGES = ['services', 'work', 'use-cases', 'process', 'pricing', 'about', 'faq', 'contact', 'privacy', 'terms']
def fix(s, is404=False):
    for a in ['fx.css', 'fx.js', 'lead.js', 'fav/']: s = s.replace('/assets/preview-v8/' + a, '/assets/v8/' + a)
    s = s.replace('/assets/preview-v6/img/', '/assets/v8/img/')
    s = s.replace('/assets/preview-v8/', '/')
    if not is404: s = re.sub(r'<meta name="robots" content="noindex">\n?', '', s)
    s = s.replace('src="/track.js"', 'src="/track.js?v=20"')
    assert 'preview-v' not in s, re.findall(r'.{40}preview-v.{40}', s)[:3]
    return s
def w(rel, data):
    p = os.path.join(OUT, rel); os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, 'wb').write(data if isinstance(data, bytes) else data.encode('utf-8'))
w('index.html', fix(open(os.path.join(SRC, 'index.html'), encoding='utf-8').read()))
for pg in PAGES: w(pg + '/index.html', fix(open(os.path.join(SRC, pg, 'index.html'), encoding='utf-8').read()))
w('404.html', fix(open(os.path.join(SRC, '404', 'index.html'), encoding='utf-8').read(), True))
for f in ['fx.css', 'fx.js', 'lead.js']: w('assets/v8/' + f, open(os.path.join(SRC, f), 'rb').read())
for f in os.listdir(os.path.join(SRC, 'fav')): w('assets/v8/fav/' + f, open(os.path.join(SRC, 'fav', f), 'rb').read())
for f in os.listdir(IMG):
    if f.startswith('w-'): w('assets/v8/img/' + f, open(os.path.join(IMG, f), 'rb').read())
for f in ['og.png', 'og.jpg']: w(f, open(os.path.join(R, 'tools', 'og', f), 'rb').read())
w('favicon.ico', open(os.path.join(SRC, 'fav', 'favicon.ico'), 'rb').read())
w('favicon-48.png', open(os.path.join(SRC, 'fav', 'icon-48.png'), 'rb').read())
urls = [('', '1.0', 'weekly')] + [(p + '/', '0.8' if p in ('services', 'work', 'pricing') else '0.6', 'monthly') for p in PAGES]
w('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ''.join(
    f'  <url>\n    <loc>https://scaleitupbd.com/{u}</loc>\n    <lastmod>2026-12-13</lastmod>\n    <changefreq>{c}</changefreq>\n    <priority>{pr}</priority>\n  </url>\n' for u, pr, c in urls) + '</urlset>\n')
man = {}
for d, _, fs in os.walk(OUT):
    for f in fs:
        p = os.path.join(d, f); rel = os.path.relpath(p, OUT)
        if rel == 'manifest.json': continue
        man[rel] = hashlib.sha256(open(p, 'rb').read()).hexdigest()
json.dump(man, open(os.path.join(OUT, 'manifest.json'), 'w'), indent=0, sort_keys=True)
print(len(man), 'files')
