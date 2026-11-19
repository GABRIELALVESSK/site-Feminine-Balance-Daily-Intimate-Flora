import re, json, os

OLD_BG_PREFIX = 'https://cdn.shopify.com/s/files/1/0929/7828/2785/files/ds-compare-bkgd'
NEW_BG_URL = '/compare_chart_bg.jpg'

TARGETS = [
    'C:/Users/Gabriel/seed-clone/daily-synbiotic.html',
    'C:/Users/Gabriel/seed-clone-auravie/daily-synbiotic.html',
    'C:/Users/Gabriel/seed-clone/dumped_pdp.html'
]

def update_file(path):
    if not os.path.exists(path):
        return
    with open(path, 'r', encoding='utf-8') as f:
        h = f.read()

    # 1. Update __NEXT_DATA__
    m = re.search(r'id="__NEXT_DATA__"[^>]*>(.*?)</script>', h)
    if m:
        try:
            data = json.loads(m.group(1))
            chart = data['props']['pageProps']['modules'].get('compareChartModule', {})
            chart['backgroundImage'] = {
                'alt': 'Feminine Balance Gummies',
                'kind': 'image',
                'url': NEW_BG_URL,
                'largeUrl': NEW_BG_URL,
                'mediumUrl': NEW_BG_URL,
                'thumbnailUrl': NEW_BG_URL
            }
            new_json = json.dumps(data, ensure_ascii=False)
            h = h[:m.start(1)] + new_json + h[m.end(1):]
            print(f"Updated __NEXT_DATA__ in {path}")
        except Exception as e:
            print(f"Error updating __NEXT_DATA__ in {path}: {e}")

    # 2. Update SSR HTML
    # Replace any ds-compare-bkgd URLs
    h = re.sub(r'https://cdn\.shopify\.com/s/files/1/0929/7828/2785/files/ds-compare-bkgd_[^"\'\s]+', NEW_BG_URL, h)

    # In ParallaxWrapper, make sure img has src="/compare_chart_bg.jpg"
    parallax_pattern = r'(<div class="parallax-background__ParallaxWrapper-sc-36d9f0a8-0 bAsdHu">.*?<img\s+)([^>]*?>)'
    def repl_img(match):
        prefix = match.group(1)
        attrs = match.group(2)
        if 'src=' not in attrs:
            return prefix + f'src="{NEW_BG_URL}" ' + attrs
        else:
            attrs = re.sub(r'src="[^"]*"', f'src="{NEW_BG_URL}"', attrs)
            return prefix + attrs

    h = re.sub(parallax_pattern, repl_img, h, flags=re.DOTALL)

    with open(path, 'w', encoding='utf-8') as f:
        f.write(h)
    print(f"Saved {path}")

for t in TARGETS:
    update_file(t)
