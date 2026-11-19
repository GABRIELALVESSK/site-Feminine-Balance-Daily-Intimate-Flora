import re

style_tag = """<style id="benefits-mobile-video">
  [class*="ds-product-benefit-images__VideoWrapper"] {
    aspect-ratio: 9 / 16 !important;
    height: auto !important;
    width: 100% !important;
    max-width: 340px !important;
    margin-left: auto !important;
    margin-right: auto !important;
    border-radius: 2rem !important;
  }
  [class*="ds-product-benefit-images__VideoWrapper"] video {
    width: 100% !important;
    height: 100% !important;
    object-fit: cover !important;
  }
</style>"""

paths = [
    r"C:\Users\Gabriel\seed-clone\daily-synbiotic.html",
    r"C:\Users\Gabriel\seed-clone-auravie\daily-synbiotic.html",
]

for p in paths:
    with open(p, "r", encoding="utf-8") as f:
        html = f.read()

    # Remove existing benefits-mobile-video if present
    html = re.sub(r'<style id="benefits-mobile-video">.*?</style>', '', html, flags=re.DOTALL)

    assert "</head>" in html, f"</head> not found in {p}"
    html = html.replace("</head>", style_tag + "\n</head>", 1)

    with open(p, "w", encoding="utf-8") as f:
        f.write(html)
    print(f"Updated: {p}")

# Verify both files
for p in paths:
    with open(p, "r", encoding="utf-8") as f:
        html = f.read()
    assert 'id="benefits-mobile-video"' in html
    assert 'aspect-ratio: 9 / 16 !important;' in html
    assert '/benefits_feminine_balance.mp4' in html
    print(f"Verified OK: {p}")
