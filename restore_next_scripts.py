import re

raw = open('C:/Users/Gabriel/seed-clone/index_raw.html', encoding='utf-8').read()
step532 = open('C:/Users/Gabriel/.gemini/antigravity/brain/cbb475d7-8dd6-4608-9b9d-5741bb6d1a13/.system_generated/steps/532/output.txt', encoding='utf-8').read()

# Extract _next scripts and TURBOPACK from index_raw.html
raw_turbo = re.search(r'<script>\(globalThis\["TURBOPACK"\][\s\S]*?</script>', raw).group(0)
raw_next_scripts = ''.join(re.findall(r'<script[^>]*src="/_next/[^"]*"[^>]*></script>', raw))

# Extract __NEXT_DATA__ from step532 (which has the exact Feminine Balance updates)
m_nd = re.search(r'<script id="__NEXT_DATA__" type="application/json">[\s\S]*?</script>', step532)
if not m_nd:
    m_nd = re.search(r'<script id="__NEXT_DATA__" type="application/json">[\s\S]*?</script>', raw)
next_data = m_nd.group(0)

print("Found TURBOPACK:", len(raw_turbo))
print("Found _next scripts:", len(raw_next_scripts))
print("Found __NEXT_DATA__:", len(next_data))

for path in ['C:/Users/Gabriel/seed-clone/index.html', 'C:/Users/Gabriel/seed-clone-auravie/index.html']:
    t = open(path, encoding='utf-8').read()
    # Undo head style injection
    t = t.replace('<head><style>body{opacity:1!important;}</style>', '<head>', 1)
    # Undo body change
    t = t.replace('<body class="ready" data-homepage-test="cf_homepage_benefits_nov2026:variant_1" data-mini-sale="bfcm2026:off" style="opacity:1">',
                  '<body data-homepage-test="cf_homepage_benefits_nov2026:variant_1" data-mini-sale="bfcm2026:off" style="opacity:0">')
    # Restore TURBOPACK + _next scripts right before </head>
    if raw_turbo not in t:
        t = t.replace('</head>', raw_turbo + raw_next_scripts + '</head>', 1)
    # Restore __NEXT_DATA__ right after </footer></div>
    if '<script id="__NEXT_DATA__"' not in t:
        t = t.replace('</footer></div></body>', '</footer></div>' + next_data + '</body>', 1)

    with open(path, 'w', encoding='utf-8') as f:
        f.write(t)
    print("Restored:", path, "New length:", len(t))
