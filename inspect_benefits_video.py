import re
import struct

html_path = r"C:\Users\Gabriel\seed-clone\daily-synbiotic.html"
with open(html_path, "r", encoding="utf-8") as f:
    html = f.read()

# Find data-styled tags related to product-benefits or timeline
matches = re.findall(r'data-styled\.g(\d+)\[id="([^"]*benefits[^"]*)"\]\{content:"([^"]*)"\}', html, re.IGNORECASE)
print("Styled IDs matching benefits:", matches)

# Also extract the CSS rules around those class names
for gid, sid, classes in matches:
    cls_list = [c for c in classes.split(",") if c]
    print(f"\n--- {sid} (g{gid}): {cls_list} ---")
    for cls in cls_list:
        for m in re.finditer(r'\.' + re.escape(cls) + r'\{[^}]+\}', html):
            print("  ", m.group(0))
        # Also check media queries or nested rules mentioning the class
        for m in re.finditer(r'@media[^{]+\{[^}]*\.' + re.escape(cls) + r'[^}]*\}', html):
            print("  MEDIA:", m.group(0)[:300])

# Also search for any class containing Video or Media in product-benefits
idx = html.find('product-benefits__')
if idx != -1:
    snippet = html[max(0, idx-200):idx+3000]
    all_pb = re.findall(r'data-styled\.g\d+\[id="product-benefits[^"]+"\]\{content:"[^"]+"\}', html)
    print("\nAll product-benefits data-styled:", all_pb)
    for item in all_pb:
        cls_m = re.search(r'content:"([^"]+)"', item)
        if cls_m:
            for c in cls_m.group(1).split(","):
                if c:
                    rules = re.findall(r'[^{};]*\.' + re.escape(c) + r'[^{]*\{[^}]+\}', html)
                    for r in rules:
                        print("  RULE:", r)

# Check MP4 dimensions by scanning tkhd/stsd or moov
mp4_path = r"C:\Users\Gabriel\seed-clone\benefits_feminine_balance.mp4"
with open(mp4_path, "rb") as f:
    data = f.read()

# Find 'tkhd' atom
pos = 0
while True:
    idx = data.find(b"tkhd", pos)
    if idx == -1:
        break
    # tkhd: version(1) + flags(3)
    ver = data[idx + 4]
    if ver == 0 and idx + 84 <= len(data):
        w_raw, h_raw = struct.unpack(">II", data[idx + 76:idx + 84])
        w, h = w_raw / 65536.0, h_raw / 65536.0
        if w > 0 and h > 0:
            print(f"\ntkhd v0 dimensions: {w} x {h}")
    elif ver == 1 and idx + 96 <= len(data):
        w_raw, h_raw = struct.unpack(">II", data[idx + 88:idx + 96])
        w, h = w_raw / 65536.0, h_raw / 65536.0
        if w > 0 and h > 0:
            print(f"\ntkhd v1 dimensions: {w} x {h}")
    pos = idx + 4
