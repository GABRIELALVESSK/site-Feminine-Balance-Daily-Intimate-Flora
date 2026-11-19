import re

for path in ['C:/Users/Gabriel/seed-clone/index.html', 'C:/Users/Gabriel/seed-clone-auravie/index.html']:
    t = open(path, encoding='utf-8').read()
    t = re.sub(r'<script id="remove-post-footer-dups">[\s\S]*?</script>', '', t)
    with open(path, 'w', encoding='utf-8') as f:
        f.write(t)
    print("Removed #remove-post-footer-dups from:", path)
