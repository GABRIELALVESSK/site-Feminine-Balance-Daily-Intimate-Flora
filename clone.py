import os
import re
import json
import urllib.request
from urllib.parse import urljoin, urlparse, unquote
from concurrent.futures import ThreadPoolExecutor

CLONE_DIR = r"C:\Users\Gabriel\seed-clone"
BASE_URL = "https://seed.com/"
HEADERS = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Accept': '*/*'
}

def safe_filename(url):
    parsed = urlparse(url)
    path = parsed.path
    if not path or path == '/':
        return 'index.html'
    
    # Check if external domain
    if parsed.netloc and 'seed.com' not in parsed.netloc:
        domain = parsed.netloc.replace(':', '_')
        clean_path = path.lstrip('/')
        # keep file name clean
        rel = os.path.join('assets_external', domain, clean_path)
    else:
        rel = path.lstrip('/')
        
    # Remove leading slash or fix extension
    rel = rel.replace('\\', '/')
    return rel

def download_file(url, target_path):
    try:
        os.makedirs(os.path.dirname(target_path), exist_ok=True)
        if os.path.exists(target_path) and os.path.getsize(target_path) > 0:
            return True, target_path
        
        req = urllib.request.Request(url, headers=HEADERS)
        with urllib.request.urlopen(req, timeout=20) as resp:
            content = resp.read()
            with open(target_path, 'wb') as f:
                f.write(content)
        return True, target_path
    except Exception as e:
        # print(f"Error downloading {url}: {e}")
        return False, str(e)

def main():
    os.makedirs(CLONE_DIR, exist_ok=True)
    
    print("Fetching https://seed.com/ ...")
    req = urllib.request.Request(BASE_URL, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=20) as resp:
        html = resp.read().decode('utf-8', errors='ignore')
        
    with open(os.path.join(CLONE_DIR, "index_raw.html"), "w", encoding="utf-8") as f:
        f.write(html)
        
    urls_to_download = {} # url -> local_rel_path
    
    # 1. Scripts
    for m in re.finditer(r'<script[^>]+src=[\"\']([^\"\']+)[\"\']', html):
        src = m.group(1)
        full_url = urljoin(BASE_URL, src)
        urls_to_download[full_url] = safe_filename(full_url)

    # 2. Link tags
    for m in re.finditer(r'<link[^>]+href=[\"\']([^\"\']+)[\"\']', html):
        href = m.group(1)
        if href.startswith('#') or href.startswith('mailto:') or href.startswith('tel:'):
            continue
        full_url = urljoin(BASE_URL, href)
        urls_to_download[full_url] = safe_filename(full_url)

    # 3. Img tags (src & srcset)
    for m in re.finditer(r'<img[^>]+src=[\"\']([^\"\']+)[\"\']', html):
        src = m.group(1)
        full_url = urljoin(BASE_URL, src)
        urls_to_download[full_url] = safe_filename(full_url)
        
    for m in re.finditer(r'srcset=[\"\']([^\"\']+)[\"\']', html):
        for entry in m.group(1).split(','):
            u = entry.strip().split(' ')[0]
            if u:
                full_url = urljoin(BASE_URL, u)
                urls_to_download[full_url] = safe_filename(full_url)

    # 4. Next.js manifests & chunks
    m_next = re.search(r'<script id=\"__NEXT_DATA__\" type=\"application/json\">(.*?)</script>', html)
    if m_next:
        data = json.loads(m_next.group(1))
        build_id = data.get('buildId')
        if build_id:
            for manifest in ['_buildManifest.js', '_ssgManifest.js', '_clientMiddlewareManifest.js']:
                u = urljoin(BASE_URL, f"/_next/static/{build_id}/{manifest}")
                urls_to_download[u] = safe_filename(u)

    print(f"Discovered {len(urls_to_download)} assets to download...")
    
    # Parallel download
    downloaded = 0
    with ThreadPoolExecutor(max_workers=16) as pool:
        futures = []
        for u, rel in urls_to_download.items():
            local_full = os.path.join(CLONE_DIR, rel)
            futures.append(pool.submit(download_file, u, local_full))
            
        for f in futures:
            ok, res = f.result()
            if ok:
                downloaded += 1
                
    print(f"Downloaded {downloaded}/{len(urls_to_download)} primary assets.")
    
    # 5. Parse downloaded CSS for url(...) and download sub-assets
    css_assets = {}
    for root, dirs, files in os.walk(CLONE_DIR):
        for file in files:
            if file.endswith('.css'):
                css_path = os.path.join(root, file)
                try:
                    with open(css_path, 'r', encoding='utf-8', errors='ignore') as f:
                        css_text = f.read()
                    for m in re.finditer(r'url\([\"\']?([^\"\'\)]+)[\"\']?\)', css_text):
                        raw_u = m.group(1).strip()
                        if raw_u.startswith('data:') or raw_u.startswith('#'):
                            continue
                        full_u = urljoin(BASE_URL, raw_u)
                        css_assets[full_u] = safe_filename(full_u)
                except Exception as e:
                    pass

    if css_assets:
        print(f"Found {len(css_assets)} additional assets in CSS. Downloading...")
        with ThreadPoolExecutor(max_workers=16) as pool:
            futures = [pool.submit(download_file, u, os.path.join(CLONE_DIR, rel)) for u, rel in css_assets.items()]
            for f in futures:
                f.result()
                
    # 6. Rewrite HTML to local references
    rewritten_html = html
    all_mapped = {**urls_to_download, **css_assets}
    
    # Sort by length descending to avoid partial replacements
    for orig_url, rel_path in sorted(all_mapped.items(), key=lambda x: len(x[0]), reverse=True):
        parsed = urlparse(orig_url)
        # replace absolute full url
        rewritten_html = rewritten_html.replace(orig_url, rel_path.replace('\\', '/'))
        # replace root-relative path if matching seed.com
        if not parsed.netloc or 'seed.com' in parsed.netloc:
            rewritten_html = rewritten_html.replace(parsed.path, rel_path.replace('\\', '/'))

    with open(os.path.join(CLONE_DIR, "index.html"), "w", encoding="utf-8") as f:
        f.write(rewritten_html)
        
    print(f"Site cloned successfully to {CLONE_DIR}!")

if __name__ == '__main__':
    main()
