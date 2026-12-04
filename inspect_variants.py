import json, re

txt = open(r'C:\Users\Gabriel\seed-clone\daily-synbiotic.html', encoding='utf-8', errors='ignore').read()
m = re.search(r'<script id="__NEXT_DATA__"[^>]*>(.*?)</script>', txt, re.S)
if m:
    data = json.loads(m.group(1))
    sp = data.get('props', {}).get('pageProps', {}).get('shopifyProducts', {})
    print("shopifyProducts keys:", list(sp.keys())[:20])
    for k, v in sp.items():
        if 'syn' in k.lower() or '5245157' in json.dumps(v):
            print(k, "->", json.dumps(v)[:300])
