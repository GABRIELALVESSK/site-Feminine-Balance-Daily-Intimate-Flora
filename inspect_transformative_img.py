import json
import re
import os

html_path = r"C:\Users\Gabriel\seed-clone\daily-synbiotic.html"
with open(html_path, "r", encoding="utf-8") as f:
    html = f.read()

idx = html.find("TransformativeIllustrationFrame")
print("HTML around TransformativeIllustrationFrame:")
print(html[idx:idx+1200])
print("="*60)

m = re.search(r'<script id="__NEXT_DATA__" type="application/json">(.*?)</script>', html, re.DOTALL)
data = json.loads(m.group(1))

def find_transformative(obj, path=""):
    if isinstance(obj, dict):
        for k, v in obj.items():
            if "transform" in k.lower() or (isinstance(v, str) and ("transformative gut" in v.lower() or "leftcontent" in v.lower())):
                print(f"Match {path}.{k}: {str(v)[:300]}")
            find_transformative(v, f"{path}.{k}")
    elif isinstance(obj, list):
        for i, v in enumerate(obj):
            find_transformative(v, f"{path}[{i}]")

find_transformative(data)

# Also search JS chunks for TransformativeIllustrationFrame
chunks_dir = r"C:\Users\Gabriel\seed-clone\_next\static\chunks"
for root, _, files in os.walk(chunks_dir):
    for fn in files:
        if not fn.endswith(".js"):
            continue
        p = os.path.join(root, fn)
        with open(p, "r", encoding="utf-8", errors="ignore") as f:
            txt = f.read()
        if "TransformativeIllustrationFrame" in txt or "transformative gut" in txt.lower():
            print("\nJS Chunk:", p)
            for m in re.finditer(r'TransformativeIllustrationFrame|transformative gut', txt, re.IGNORECASE):
                print(txt[max(0, m.start()-200):m.end()+500])
                print("-"*40)
