import os
import re
import urllib.request
from urllib.parse import urlparse
from concurrent.futures import ThreadPoolExecutor

CLONE_DIR = r"C:\Users\Gabriel\seed-clone"
HEADERS = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
}

with open(os.path.join(CLONE_DIR, 'index_raw.html'), 'r', encoding='utf-8') as f:
    html = f.read()

raw_urls = set()
for m in re.finditer(r'https?://[a-zA-Z0-9\.\-_/%,~+=:@?&#]+', html):
    u = m.group(0).rstrip('),;\"\'')
    u = re.split(r'[);\"\']', u)[0]
    if any(ext in u.lower() for ext in ['.png', '.jpg', '.jpeg', '.webp', '.svg', '.mp4', '.woff', '.woff2']) or 'cloudinary' in u or 'mux.com' in u or 'shopify.com' in u:
        raw_urls.add(u)

def safe_filename(url):
    parsed = urlparse(url)
    domain = re.sub(r'[^a-zA-Z0-9\._-]', '_', parsed.netloc)
    path = parsed.path.lstrip('/')
    clean_parts = []
    for part in path.split('/'):
        clean = re.sub(r'[^a-zA-Z0-9\._-]', '_', part)
        if clean:
            clean_parts.append(clean)
    if not clean_parts:
        clean_parts = ["asset_" + str(abs(hash(url)))[:8]]
    rel = os.path.join('assets_external', domain, *clean_parts)
    return rel.replace(chr(92), '/')

def download_one(url):
    try:
        rel = safe_filename(url)
        target = os.path.join(CLONE_DIR, *rel.split('/'))
        os.makedirs(os.path.dirname(target), exist_ok=True)
        if os.path.exists(target) and os.path.getsize(target) > 0:
            return url, rel, True
        req = urllib.request.Request(url, headers=HEADERS)
        with urllib.request.urlopen(req, timeout=20) as resp:
            content = resp.read()
            with open(target, 'wb') as f:
                f.write(content)
        return url, rel, True
    except Exception as e:
        return url, '', False

print(f"Sanitized URLs: {len(raw_urls)} media assets...")
mapping = {}
with ThreadPoolExecutor(max_workers=20) as pool:
    results = pool.map(download_one, raw_urls)
    for u, rel, ok in results:
        if ok and rel:
            mapping[u] = rel

print(f"Downloaded {len(mapping)} assets successfully!")

with open(os.path.join(CLONE_DIR, 'index.html'), 'r', encoding='utf-8') as f:
    cur_html = f.read()

for orig, rel in sorted(mapping.items(), key=lambda x: len(x[0]), reverse=True):
    cur_html = cur_html.replace(orig, rel)

with open(os.path.join(CLONE_DIR, 'index.html'), 'w', encoding='utf-8') as f:
    f.write(cur_html)

print("Updated index.html with all local asset references!")
