#!/bin/sh
# Rebuild v7 pages, then derive v8 (black system) from them.
set -e
cd "$(dirname "$0")/.."
python3 tools/pages_v7.py
for d in services work use-cases process pricing about faq contact privacy terms 404; do mkdir -p assets/preview-v8/$d; cp assets/preview-v7/$d/index.html assets/preview-v8/$d/index.html; done
cp assets/preview-v7/index.html assets/preview-v8/index.html; cp assets/preview-v7/lead.js assets/preview-v8/lead.js
python3 tools/v8_palette.py assets/preview-v8
python3 - <<'PY'
import glob
css='<style id="v8">::selection{background:#C7F304;color:#0A0A0A}html{background:#0A0A0A}body{-webkit-font-smoothing:antialiased}.pg-hero,.hero-x{background:radial-gradient(1200px 500px at 70% -10%,rgba(255,255,255,.05),transparent 60%),#0A0A0A !important}.pcd{background:#141414;border-color:#262626}.band{background:#0A0A0A;box-shadow:inset 0 0 0 1px #1F1F1F}.ft{background:#0A0A0A;border-top:1px solid #1F1F1F}.tl-n{background:#0A0A0A}.tl::before{background:#DCDCD8}</style>'
for p in ['assets/preview-v8/index.html']+glob.glob('assets/preview-v8/*/index.html'):
    s=open(p).read()
    if '<style id="v8">' not in s: s=s.replace('</head>',css+'\n</head>',1)
    open(p,'w').write(s)
PY
cp tools/fx/fx.css tools/fx/fx.js assets/preview-v8/
V=$(cat tools/fx/fx.css tools/fx/fx.js | md5sum | cut -c1-8)
python3 - "$V" <<'PY2'
import glob,re,sys
v=sys.argv[1]
tag='<link rel="stylesheet" href="/assets/preview-v8/fx.css?v=%s" id="fxcss"><script src="/assets/preview-v8/fx.js?v=%s" defer id="fxjs"></script>'%(v,v)
for p in ['assets/preview-v8/index.html']+glob.glob('assets/preview-v8/*/index.html'):
    s=open(p).read()
    s=re.sub(r'<link rel="stylesheet" href="/assets/preview-v8/fx\.css[^>]*><script src="/assets/preview-v8/fx\.js[^>]*></script>','',s)
    s=s.replace('</head>',tag+'\n</head>',1)
    open(p,'w').write(s)
PY2
echo v8 built
