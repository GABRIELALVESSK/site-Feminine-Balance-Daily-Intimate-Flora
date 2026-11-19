import json
import re

html_path = r"C:\Users\Gabriel\seed-clone\daily-synbiotic.html"
with open(html_path, "r", encoding="utf-8") as f:
    html = f.read()

m = re.search(r'<script id="__NEXT_DATA__" type="application/json">(.*?)</script>', html, re.DOTALL)
data = json.loads(m.group(1))

def find_benefits(obj, path=""):
    if isinstance(obj, dict):
        if "videoCaptionsUrl" in obj and "images" in obj:
            print("FOUND at", path)
            print(json.dumps(obj, indent=2)[:2000])
        for k, v in obj.items():
            find_benefits(v, f"{path}.{k}")
    elif isinstance(obj, list):
        for i, v in enumerate(obj):
            find_benefits(v, f"{path}[{i}]")

find_benefits(data)
