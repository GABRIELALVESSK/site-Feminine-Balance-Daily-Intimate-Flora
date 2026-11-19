import re
with open('C:/Users/Gabriel/seed-clone/index.html', encoding='utf-8') as f:
    t = f.read()

scripts = re.findall(r'<script[^>]*>[\s\S]*?</script>', t)
print("Total script tags:", len(scripts))
for i, s in enumerate(scripts):
    if '/_next/' not in s and '__NEXT_DATA__' not in s:
        print(f"[{i}] {s[:160]}...")
