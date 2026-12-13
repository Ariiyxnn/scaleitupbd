# v7 (navy) -> v8 (true black + neutral greys + lime accent). Usage: python3 tools/v8_palette.py assets/preview-v8
import os, re, sys
MAP = {
 '#0B1B33':'#0A0A0A','#0A0F1C':'#0A0A0A','#111827':'#141414','#0E1422':'#0F0F0F','#1F2A44':'#1F1F1F','#1E2A6E':'#1F1F1F',
 '#B8C2D6':'#A3A3A3','#D3DAE8':'#D4D4D4','#9AA6BD':'#8A8A8A','#7C879C':'#737373','#6B7488':'#6B6B6B','#8A93A6':'#8A8A8A',
 '#4B5468':'#525252','#3F4A5F':'#404040','#5B6478':'#5C5C5C','#C9D0DD':'#D4D4D4','#E6EAF2':'#E5E5E5','#B4B9C6':'#B3B3B3',
 '#E8EBF1':'#EDEDEB','#F3F4F7':'#F4F4F2','#E2E5EE':'#E5E5E3','#FAFBFD':'#FAFAFA',
 '#E6E4DF':'#E7E7E4','#EEECE7':'#EEEEEB','#F7F6F3':'#F5F5F3','#DAD8D2':'#DCDCD8','#FAFAF8':'#FAFAF9',
 'rgba(11,27,51':'rgba(10,10,10','rgba(10,15,28':'rgba(10,10,10','rgba(6,12,26':'rgba(5,5,5',
 'rgba(79,70,229':'rgba(255,255,255','rgba(165,180,252':'rgba(255,255,255',
}
root = sys.argv[1]
for d, _, fs in os.walk(root):
    for f in fs:
        if not f.endswith(('.html', '.js', '.svg', '.css')): continue
        p = os.path.join(d, f); s = open(p, encoding='utf-8').read(); o = s
        for a, b in MAP.items(): s = re.sub(re.escape(a), b, s, flags=re.I)
        s = s.replace('/assets/preview-v7/', '/assets/preview-v8/')
        if s != o: open(p, 'w', encoding='utf-8').write(s)
print('ok')
