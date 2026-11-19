import re

style_tag = """<style id="transformative-bg-blend">
  [class*="product-transformative__TransformativeIllustrationFrame"] img {
    mix-blend-mode: multiply !important;
    filter: brightness(1.03) contrast(1.03) !important;
    -webkit-mask-image: radial-gradient(circle closest-side at center, #000 72%, transparent 96%) !important;
    mask-image: radial-gradient(circle closest-side at center, #000 72%, transparent 96%) !important;
  }
</style>"""

paths = [
    r"C:\Users\Gabriel\seed-clone\daily-synbiotic.html",
    r"C:\Users\Gabriel\seed-clone-auravie\daily-synbiotic.html",
]

for p in paths:
    with open(p, "r", encoding="utf-8") as f:
        html = f.read()

    html = re.sub(r'<style id="transformative-bg-blend">.*?</style>', '', html, flags=re.DOTALL)
    assert "</head>" in html, f"</head> not found in {p}"
    html = html.replace("</head>", style_tag + "\n</head>", 1)

    with open(p, "w", encoding="utf-8") as f:
        f.write(html)
    print(f"Updated: {p}")

for p in paths:
    with open(p, "r", encoding="utf-8") as f:
        html = f.read()
    assert 'id="transformative-bg-blend"' in html
    assert 'mix-blend-mode: multiply !important;' in html
    print(f"Verified OK: {p}")
