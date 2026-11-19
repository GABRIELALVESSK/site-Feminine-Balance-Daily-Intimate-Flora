import re
with open('C:/Users/Gabriel/seed-clone/index.html', encoding='utf-8') as f:
    t = f.read()

print("Length:", len(t))
for m in re.finditer(r'<(section|footer|main)[^>]*>', t):
    tag = m.group(1)
    cls = re.search(r'class="([^"]*)"', m.group(0))
    cls_str = cls.group(1) if cls else ''
    print(f"{m.start():7d} <{tag} class='{cls_str[:60]}'>")
