import re

files = [
    'C:/Users/Gabriel/seed-clone/index.html',
    'C:/Users/Gabriel/seed-clone-auravie/index.html'
]

for p in files:
    with open(p, 'r', encoding='utf-8') as f:
        t = f.read()

    # 1. Remove Next.js / Turbopack hydration scripts that re-render duplicate sections below the footer
    t = re.sub(r'<script[^>]*src="/_next/[^"]*"[^>]*></script>', '', t)
    t = re.sub(r'<script>\(globalThis\["TURBOPACK"\][\s\S]*?</script>', '', t)
    t = re.sub(r'<script id="__NEXT_DATA__"[^>]*>[\s\S]*?</script>', '', t)

    # 2. Ensure body is immediately visible without Next.js hydration
    t = t.replace('<body data-homepage-test="cf_homepage_benefits_nov2026:variant_1" data-mini-sale="bfcm2026:off" style="opacity:0">',
                  '<body class="ready" data-homepage-test="cf_homepage_benefits_nov2026:variant_1" data-mini-sale="bfcm2026:off" style="opacity:1">')
    t = re.sub(r'(<head>)', r'\1<style>body{opacity:1!important;}</style>', t, count=1)

    with open(p, 'w', encoding='utf-8') as f:
        f.write(t)
    print(f"Removed Next.js hydration duplication in {p} (new length: {len(t)})")
