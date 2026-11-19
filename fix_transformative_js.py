import os

old_url = "https://assets.embeddables.com/leftcontent41_7513800312465626.png"
new_url = "/transformative_gummy_circle.jpg"

roots = [
    r"C:\Users\Gabriel\seed-clone",
    r"C:\Users\Gabriel\seed-clone-auravie",
]

for root in roots:
    js_path = os.path.join(root, "_next", "static", "chunks", "1n0rllqblbp5s.js")
    with open(js_path, "r", encoding="utf-8") as f:
        js = f.read()
    count = js.count(old_url)
    print(f"{js_path}: found {count} occurrences")
    if count > 0:
        js = js.replace(old_url, new_url)
        with open(js_path, "w", encoding="utf-8") as f:
            f.write(js)
        print(f"Updated {js_path}")

    # Also check if any other chunk has leftcontent41
    chunks_dir = os.path.join(root, "_next", "static", "chunks")
    for r_dir, _, files in os.walk(chunks_dir):
        for fn in files:
            if fn.endswith(".js"):
                p = os.path.join(r_dir, fn)
                with open(p, "r", encoding="utf-8", errors="ignore") as f:
                    c = f.read()
                if old_url in c:
                    print(f"WARNING: still found in {p}")
