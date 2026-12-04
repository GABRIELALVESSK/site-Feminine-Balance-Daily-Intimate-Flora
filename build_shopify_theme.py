# -*- coding: utf-8 -*-
"""
Builds a complete, upload-ready Shopify Theme (.zip < 50 MB) in:
  C:/Users/Gabriel/seed-clone/shopify-theme/
  C:/Users/Gabriel/seed-clone/auravie-shopify-theme.zip

Maps Next.js _next/static assets + media into flat Shopify assets/,
bridges /api/cart/* to Shopify's native AJAX Cart API (/cart.js, /cart/add.js, /cart/change.js),
and configures Theme Settings for Variant IDs and Selling Plan IDs.
"""
import os
import re
import glob
import json
import shutil
import subprocess
import zipfile

ROOT = r'C:\Users\Gabriel\seed-clone'
THEME_DIR = os.path.join(ROOT, 'shopify-theme')
ZIP_PATH = os.path.join(ROOT, 'auravie-shopify-theme.zip')
FFMPEG = (
    shutil.which('ffmpeg')
    or r'C:\Users\Gabriel\AppData\Local\Microsoft\WinGet\Packages\yt-dlp.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\ffmpeg-N-127043-g5a54fcf75e-win64-gpl\bin\ffmpeg.exe'
    or r'C:\Users\Gabriel\AppData\Local\Microsoft\WinGet\Packages\yt-dlp.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\ffmpeg-8.1-full_build\bin\ffmpeg.exe'
)

if os.path.exists(THEME_DIR):
    shutil.rmtree(THEME_DIR)

for sub in ('config', 'layout', 'locales', 'templates', 'sections', 'snippets', 'assets'):
    os.makedirs(os.path.join(THEME_DIR, sub), exist_ok=True)

# ---------------------------------------------------------------------------
# 1. config/settings_schema.json & config/settings_data.json & locales
# ---------------------------------------------------------------------------
settings_schema = [
    {
        "name": "theme_info",
        "theme_name": "Auravie Feminine",
        "theme_version": "1.0.0",
        "theme_author": "Auravie",
        "theme_documentation_url": "https://help.shopify.com",
        "theme_support_url": "https://help.shopify.com"
    },
    {
        "name": "Feminine Balance — Shopify Mapping",
        "settings": [
            {
                "type": "header",
                "content": "Product Variant IDs (from Shopify Admin > Products)"
            },
            {
                "type": "text",
                "id": "variant_id_1mo",
                "label": "1 Month Variant ID (syn-wk)",
                "info": "Numeric Shopify Variant ID for the 1-month supply (60 gummies)."
            },
            {
                "type": "text",
                "id": "variant_id_3mo",
                "label": "3 Months Variant ID (syn-wk-3mo)",
                "info": "Numeric Shopify Variant ID for the 3-month supply (180 gummies)."
            },
            {
                "type": "text",
                "id": "variant_id_6mo",
                "label": "6 Months Variant ID (syn-wk-6mo)",
                "info": "Numeric Shopify Variant ID for the 6-month supply (360 gummies)."
            },
            {
                "type": "text",
                "id": "variant_id_onetime",
                "label": "One-Time Purchase Variant ID (syn-wk-onetime)",
                "info": "Optional separate Variant ID for one-time purchase (defaults to 1 Month Variant ID if blank)."
            },
            {
                "type": "text",
                "id": "selling_plan_id",
                "label": "Monthly Subscription Selling Plan ID",
                "info": "Numeric Selling Plan ID for recurring monthly delivery (leave blank if using one-time checkout)."
            }
        ]
    }
]

with open(os.path.join(THEME_DIR, 'config', 'settings_schema.json'), 'w', encoding='utf-8') as f:
    json.dump(settings_schema, f, indent=2)

with open(os.path.join(THEME_DIR, 'config', 'settings_data.json'), 'w', encoding='utf-8') as f:
    json.dump({
        "current": {
            "variant_id_1mo": "",
            "variant_id_3mo": "",
            "variant_id_6mo": "",
            "variant_id_onetime": "",
            "selling_plan_id": ""
        }
    }, f, indent=2)

with open(os.path.join(THEME_DIR, 'locales', 'en.default.json'), 'w', encoding='utf-8') as f:
    json.dump({"general": {"accessibility": {"skip_to_content": "Skip to content"}}}, f, indent=2)

# ---------------------------------------------------------------------------
# 2. Collect & copy assets (flat into shopify-theme/assets/)
# ---------------------------------------------------------------------------
assets_dir = os.path.join(THEME_DIR, 'assets')
pages = ['index.html', 'daily-synbiotic.html', 'products.html', 'science.html']
corpus = ''
for p in pages:
    fp = os.path.join(ROOT, p)
    if os.path.exists(fp):
        corpus += open(fp, 'r', encoding='utf-8', errors='ignore').read() + '\n'

for jf in glob.glob(os.path.join(ROOT, '_next', 'static', 'chunks', '*.js')) + glob.glob(os.path.join(ROOT, '_next', 'static', 'chunks', '*.css')):
    corpus += open(jf, 'r', encoding='utf-8', errors='ignore').read() + '\n'

# Copy all _next/static/chunks/* and _next/static/F2jTqcCekhChgmlUwZC8_/*
for src_glob in [
    os.path.join(ROOT, '_next', 'static', 'chunks', '*'),
    os.path.join(ROOT, '_next', 'static', 'F2jTqcCekhChgmlUwZC8_', '*'),
]:
    for fp in glob.glob(src_glob):
        if os.path.isfile(fp):
            shutil.copy2(fp, os.path.join(assets_dir, os.path.basename(fp)))

# Copy fonts
for fp in glob.glob(os.path.join(ROOT, 'fonts', '*')):
    if os.path.isfile(fp):
        shutil.copy2(fp, os.path.join(assets_dir, os.path.basename(fp)))

# Copy referenced root media (compress large mp4s with ffmpeg so zip < 50MB)
media_exts = ('.jpg', '.jpeg', '.png', '.webp', '.gif', '.mp4', '.woff2', '.svg')
large_videos = {'benefits_feminine_balance.mp4', 'gummy_delivery_video.mp4', 'benefits_helix_video.mp4', 'social_orange_gummy_video.mp4', 'mini_banner_gummies.mp4'}

for fp in glob.glob(os.path.join(ROOT, '*')):
    if not os.path.isfile(fp):
        continue
    bn = os.path.basename(fp)
    if not bn.lower().endswith(media_exts):
        continue
    if bn not in corpus:
        continue
    dst = os.path.join(assets_dir, bn)
    cached_fp = os.path.join(ROOT, '_compressed_assets_cache', bn)
    if os.path.exists(cached_fp) and os.path.getsize(cached_fp) < os.path.getsize(fp):
        shutil.copy2(cached_fp, dst)
    elif bn in large_videos and os.path.exists(FFMPEG):
        # Compress video cleanly for web (H.264 CRF 32, max width 720, AAC audio preserved)
        cmd = [
            FFMPEG, '-y', '-i', fp,
            '-vcodec', 'libx264', '-crf', '32', '-preset', 'fast',
            '-vf', 'scale=min(720\\,iw):-2',
            '-c:a', 'aac', '-b:a', '96k', '-movflags', '+faststart',
            dst
        ]
        res = subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        if res.returncode != 0 or not os.path.exists(dst) or os.path.getsize(dst) > os.path.getsize(fp):
            shutil.copy2(fp, dst)
        else:
            os.makedirs(os.path.dirname(cached_fp), exist_ok=True)
            shutil.copy2(dst, cached_fp)
    elif bn.lower().endswith(('.jpg', '.jpeg')) and os.path.getsize(fp) > 900 * 1024 and os.path.exists(FFMPEG):
        cmd = [
            FFMPEG, '-y', '-i', fp,
            '-vf', 'scale=min(1440\\,iw):-2',
            '-q:v', '4',
            dst
        ]
        res = subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        if res.returncode != 0 or not os.path.exists(dst) or os.path.getsize(dst) > os.path.getsize(fp):
            shutil.copy2(fp, dst)
    else:
        shutil.copy2(fp, dst)

# Rewrite /fonts/ and /<media> paths in CSS assets to relative filename (Shopify assets/ is flat)
def rewrite_media_breakpoints(css_text):
    # Lower the desktop breakpoint from 60em (960px) / 64em (1024px) / 80em (1280px) to 45em (720px) / 46.25em (740px) / 47.5em (760px)
    # so the Desktop layout renders inside Shopify Theme Editor's Desktop preview canvas (~750-930px) and on all laptops.
    css_text = css_text.replace('59.9375em', '44.9375em')
    css_text = re.sub(r'min-width:\s*60em', 'min-width: 45em', css_text)
    css_text = re.sub(r'min-width:\s*64em', 'min-width: 46.25em', css_text)
    css_text = re.sub(r'min-width:\s*80em', 'min-width: 47.5em', css_text)
    return css_text

for css_fp in glob.glob(os.path.join(assets_dir, '*.css')):
    cs = open(css_fp, 'r', encoding='utf-8', errors='ignore').read()
    cs_new = rewrite_media_breakpoints(cs.replace('/fonts/', ''))
    for fn in os.listdir(assets_dir):
        if fn.lower().endswith(('.jpg', '.jpeg', '.png', '.webp', '.gif', '.svg', '.woff2')):
            cs_new = cs_new.replace('/' + fn, fn)
    if cs_new != cs:
        open(css_fp, 'w', encoding='utf-8').write(cs_new)

# Flatten static/chunks/ inside _buildManifest.js and other JS chunks in shopify-theme/assets/
# so Turbopack loads directly from TURBOPACK_CHUNK_BASE_PATH (= assetBase) + "<filename>"
for js_fp in glob.glob(os.path.join(assets_dir, '*.js')):
    js = open(js_fp, 'r', encoding='utf-8', errors='ignore').read()
    js_new = js
    if 'static/chunks/' in js_new or '/_next/static/chunks/' in js_new:
        js_new = js_new.replace('/_next/static/chunks/', '').replace('static/chunks/', '')
    if '.f)(960)' in js_new:
        js_new = js_new.replace('.f)(960)', '.f)(720)')
    if os.path.basename(js_fp) == '1gvphpoo-a30o.js':
        # Lower JS breakpoint map so React useMediaQuery & styled-components match the 720px (45em) desktop threshold
        js_new = js_new.replace(
            'let t={xs:376,s:480,m:600,tb:720,tb2:768,l:960,sxl:1024,xl:1280,xxl:1440}',
            'let t={xs:376,s:480,m:600,tb:680,tb2:700,l:720,sxl:740,xl:760,xxl:1200}'
        )
    if os.path.basename(js_fp) == 'turbopack-3yv6cmuran_d1.js':
        # Normalize chunk registry keys to bare filenames so Shopify CDN's protocol-relative URLs
        # and per-file ?v=<hash> query parameters match preloaded <script>/<link> tags 100% of the time.
        js_new = js_new.replace(
            'function J(e){let t=z.get(e);',
            'function J(e){e=String(e||"").replace(/[?#].*$/,"").split("/").pop();let t=z.get(e);'
        ).replace(
            'function Z(e,t,r,n,o){',
            'function Z(e,t,r,n,o){t=String(t||"").replace(/[?#].*$/,"").split("/").pop();'
        )
    if os.path.basename(js_fp) == '3dusj49nulf6y.js':
        # Allow .mp4 URLs with Shopify CDN ?v=<hash> query string to match as <video>
        js_new = js_new.replace('e?.mediumUrl?.endsWith(".mp4")', '/\\.mp4(\\?|$)/i.test(e?.mediumUrl||"")')
        # Keep 3D gummy video and callouts in DeliveryPillParts always visible
        js_new = js_new.replace(
            '{triggerOnce:!1,threshold:.1,onChange:(e,i)=>{i.target.style.opacity=+!!e}}',
            '{triggerOnce:!0,initialInView:!0,threshold:0,onChange:(e,i)=>{i.target.style.opacity=1}}'
        )
    if os.path.basename(js_fp) == '1yykrvbljjd6e.js':
        # Always show Cart button even on root "/" URL, suppress the DS-01 quiz top banner on root "/",
        # and resolve /fonts/ inside styled-components @font-face template literals to Shopify assets CDN
        js_new = js_new.replace(
            'let ic=(e,t)=>{let i="/"===t.split(/[?#]/)[0];return{showCart:"loggedOutNonEmptyCart"===e||"loggedInNonEmptyCart"===e||"loggedOutEmptyCart"===e&&!i}}',
            'let ic=(e,t)=>({showCart:!0})'
        ).replace(
            '"variant_1"===h?null:(0,i.jsx)(tp,{message:(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(i5,{children:"25% off DS-01',
            '!0?null:(0,i.jsx)(tp,{message:(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(i5,{children:"25% off DS-01'
        ).replace(
            '/fonts/SeedSans',
            '${window.TURBOPACK_CHUNK_BASE_PATH||"/"}SeedSans'
        )
    if os.path.basename(js_fp) == '2e_sqwxykiy09.js':
        # Always force variant_1 on Home Page so the old Seed dark-green control carousel never renders
        js_new = js_new.replace(
            'return i&&"/"===new URL(i.name).pathname?"control":"variant_1"',
            'return"variant_1"'
        ).replace(
            'return u.includes(e)?e:"control"',
            'return"variant_1"'
        )
    if os.path.basename(js_fp) == '3vw_sdzwtneh-.js':
        js_new = js_new.replace(
            'default:return{code:"DS-01",name:"Daily Synbiotic",trademark:"registered"}',
            'default:return{code:"FEMININE BALANCE",name:"Daily Feminine Balance",trademark:"registered"}'
        )
    if os.path.basename(js_fp) == '0ye-emzjd0i_y.js':
        js_new = (
            js_new.replace('primaryButton:{label:"Take the Quiz",url:"/is-ds01-right-for-you",color:"snowwhite"},secondaryButton:{label:"Shop Now",url:"/daily-synbiotic",hideArrow:!1}', 'primaryButton:{label:"Shop Feminine Balance®",url:"/daily-synbiotic",color:"snowwhite"},secondaryButton:null')
                  .replace('secondaryButton:{...e.secondaryButton,label:"Shop DS-01®"}', 'secondaryButton:null')
                  .replace('label:"Shop DS-01®"', 'label:"Shop Feminine Balance®"')
                  .replace('"Take the quiz for 25% off DS-01®"', '"Clinically Studied Intimate Flora Gummies"')
                  .replace('"DS-01® is a clinically validated 24-strain probiotic for digestive and whole-body health."', '"Clinically studied spore probiotics and pure Hawaiian pineapple enzymes for vaginal pH, odor defense, and digestive balance.*"')
                  .replace('Feeds Good Gut Microbes', 'Hawaiian Pineapple')
                  .replace('"Seed【 "', '"Auravie【 "')
                  .replace('loading:"lazy"', 'loading:"eager"')
                  .replace('decoding:"async"', 'decoding:"sync"')
                  .replace('deferUntilNearView:!0', 'deferUntilNearView:!1')
                  .replace(
                      'e.cover&&(0,i.jsx)(ei.default,{src:e.cover.src,width:e.cover.width,height:e.cover.height,alt:e.cover.alt},a)',
                      'e.cover&&(0,i.jsx)("img",{src:e.cover.src,width:e.cover.width,height:e.cover.height,alt:e.cover.alt,style:{width:"100%",height:"100%",objectFit:"cover"}},a)'
                  )
                  .replace('url:"/daily-synbiotic"', 'url:"/products/premium-feminine-balance-gummies"')
                  .replace('url:"/is-ds01-right-for-you"', 'url:"/products/premium-feminine-balance-gummies"')
                  .replace('N={label:"Shop Feminine Balance®",url:"#"}', 'N={label:"Shop Feminine Balance®",url:"/products/premium-feminine-balance-gummies"}')
                  .replace('primaryButton:{label:"Shop Feminine Balance Routine",url:"#"}', 'primaryButton:{label:"Shop Feminine Balance Routine",url:"/products/premium-feminine-balance-gummies"}')
                  .replace('tF={label:"Shop Routine",url:"#"}', 'tF={label:"Shop Routine",url:"/collections/all"}')
                  .replace('primaryButton:{label:"Learn More",url:"/science"}', 'primaryButton:{label:"Learn More",url:"/pages/science"}')
        )
    if os.path.basename(js_fp) == '1p0gi1g1rt_te.js':
        js_new = (
            js_new.replace('Free shipping, duties & taxes', 'Free worldwide shipping')
                  .replace("You're getting free shipping", "You're getting free worldwide shipping")
        )
    if os.path.basename(js_fp) == '1yykrvbljjd6e.js':
        js_new = js_new.replace(
            'Free shipping, duties & taxes on your first order',
            'Free worldwide shipping'
        )
    if js_new != js:
        open(js_fp, 'w', encoding='utf-8').write(js_new)

# ---------------------------------------------------------------------------
# 3. Create assets/shopify-cart-bridge.js
# ---------------------------------------------------------------------------
bridge_js = r"""(function () {
  var cfg = window.__SHOPIFY_THEME_CONFIG__ || {};
  var assetBase = cfg.assetBase || "";
  if (assetBase.indexOf("//") === 0) {
    assetBase = window.location.protocol + assetBase;
  }

  function resolveAssetUrl(url) {
    if (!url || typeof url !== "string") return url;
    var cleanUrl = url;
    if (cleanUrl.indexOf(window.location.origin) === 0) {
      cleanUrl = cleanUrl.slice(window.location.origin.length);
    }
    var scIdx = cleanUrl.indexOf("static/chunks/");
    if (scIdx !== -1) {
      return assetBase + cleanUrl.slice(scIdx + "static/chunks/".length);
    }
    if (cleanUrl.indexOf("/_next/image") === 0 && cleanUrl.indexOf("url=") !== -1) {
      try {
        var uParam = new URLSearchParams(cleanUrl.split("?")[1] || "").get("url");
        if (uParam) return resolveAssetUrl(decodeURIComponent(uParam));
      } catch (e) {}
    }
    if (cleanUrl === "/daily-synbiotic" || cleanUrl === "/is-ds01-right-for-you" || cleanUrl === "/daily-essentials-duo") {
      return "/products/premium-feminine-balance-gummies";
    }
    if (cleanUrl === "/products") return "/collections/all";
    if (cleanUrl === "/science" || cleanUrl === "/approach") return "/pages/science";
    if (cleanUrl.indexOf("/_next/static/F2jTqcCekhChgmlUwZC8_/") === 0) {
      return assetBase + cleanUrl.slice("/_next/static/F2jTqcCekhChgmlUwZC8_/".length);
    }
    if (cleanUrl.indexOf("/_next/") === 0) {
      var nextBn = cleanUrl.split("?")[0].split("/").pop();
      if (nextBn && window.__SHOPIFY_ASSET_FILES__ && window.__SHOPIFY_ASSET_FILES__[nextBn]) {
        return assetBase + nextBn;
      }
    }
    if (cleanUrl.indexOf("/fonts/") === 0) {
      return assetBase + cleanUrl.slice("/fonts/".length);
    }
    if (cleanUrl.charAt(0) === "/" && cleanUrl.charAt(1) !== "/" && /\.(jpg|jpeg|png|webp|gif|mp4|woff2|svg|css|js)(\?|$)/i.test(cleanUrl)) {
      var clean = cleanUrl.slice(1).split("?")[0];
      if (window.__SHOPIFY_ASSET_FILES__ && window.__SHOPIFY_ASSET_FILES__[clean]) {
        return assetBase + clean;
      }
    }
    return url;
  }

  function resolveSrcset(val) {
    if (!val || typeof val !== "string") return val;
    return val.split(",").map(function (part) {
      var trimmed = part.trim();
      if (!trimmed) return part;
      var sp = trimmed.split(/\s+/);
      sp[0] = resolveAssetUrl(sp[0]);
      return sp.join(" ");
    }).join(", ");
  }

  function resolveStyleValue(val) {
    if (!val || typeof val !== "string" || val.indexOf("url(") === -1) return val;
    return val.replace(/url\(\s*(['"]?)(\/[^'")]+)\1\s*\)/gi, function (full, q, p) {
      return "url(" + q + resolveAssetUrl(p) + q + ")";
    });
  }

  window.TURBOPACK_CHUNK_BASE_PATH = assetBase;

  // Patch script/link/img/video/source src, href, srcset, poster & style attributes to resolve to Shopify assets CDN
  var origSetAttr = Element.prototype.setAttribute;
  Element.prototype.setAttribute = function (name, value) {
    if (typeof value === "string") {
      var low = (name || "").toLowerCase();
      if (low === "src" || low === "href" || low === "poster") {
        value = resolveAssetUrl(value);
      } else if (low === "srcset" || low === "imagesrcset") {
        value = resolveSrcset(value);
      } else if (low === "style") {
        value = resolveStyleValue(value);
      }
    }
    return origSetAttr.call(this, name, value);
  };

  function patchProp(proto, prop, resolver) {
    var desc = Object.getOwnPropertyDescriptor(proto, prop);
    if (!desc || !desc.set) return;
    var fn = resolver || resolveAssetUrl;
    Object.defineProperty(proto, prop, {
      configurable: true,
      enumerable: desc.enumerable,
      get: desc.get,
      set: function (val) {
        return desc.set.call(this, fn(val));
      }
    });
  }
  try {
    patchProp(HTMLScriptElement.prototype, "src", resolveAssetUrl);
    patchProp(HTMLLinkElement.prototype, "href", resolveAssetUrl);
    patchProp(HTMLImageElement.prototype, "src", resolveAssetUrl);
    patchProp(HTMLImageElement.prototype, "srcset", resolveSrcset);
    patchProp(HTMLSourceElement.prototype, "src", resolveAssetUrl);
    patchProp(HTMLSourceElement.prototype, "srcset", resolveSrcset);
    patchProp(HTMLVideoElement.prototype, "src", resolveAssetUrl);
    patchProp(HTMLVideoElement.prototype, "poster", resolveAssetUrl);
  } catch (e) {}

  function fixElementAssets(el) {
    if (!el || el.nodeType !== 1) return;
    ["src", "poster"].forEach(function (attr) {
      if (el.hasAttribute && el.hasAttribute(attr)) {
        var v = el.getAttribute(attr);
        var nv = resolveAssetUrl(v);
        if (nv !== v) origSetAttr.call(el, attr, nv);
      }
    });
    ["srcset", "imagesrcset"].forEach(function (attr) {
      if (el.hasAttribute && el.hasAttribute(attr)) {
        var v = el.getAttribute(attr);
        var nv = resolveSrcset(v);
        if (nv !== v) origSetAttr.call(el, attr, nv);
      }
    });
    if (el.hasAttribute && el.hasAttribute("style")) {
      var st = el.getAttribute("style");
      var nst = resolveStyleValue(st);
      if (nst !== st) origSetAttr.call(el, "style", nst);
    }
  }

  try {
    new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var m = muts[i];
        if (m.type === "attributes") {
          fixElementAssets(m.target);
        } else if (m.addedNodes) {
          for (var j = 0; j < m.addedNodes.length; j++) {
            var n = m.addedNodes[j];
            if (n && n.nodeType === 1) {
              fixElementAssets(n);
              if (n.querySelectorAll) {
                var kids = n.querySelectorAll("[src],[srcset],[poster],[style]");
                for (var k = 0; k < kids.length; k++) fixElementAssets(kids[k]);
              }
            }
          }
        }
      }
    }).observe(document.documentElement, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["src", "srcset", "poster", "style"]
    });
  } catch (e) {}

  // Live Shopify Store Currency, Country & Product/Variant Sync
  var STORE_CURRENCY = "USD";
  var STORE_COUNTRY = cfg.country || "US";
  var variants = cfg.variants || {};
  var liveProduct = cfg.product || null;
  var liveVariants = (liveProduct && Array.isArray(liveProduct.variants)) ? liveProduct.variants : [];

  function pickLiveVariant(sku) {
    // 1. Respect explicit Theme Setting Variant ID if user configured one
    var configuredId = String(variants[sku] || "").trim();
    if (configuredId && /^\d+$/.test(configuredId)) {
      for (var i = 0; i < liveVariants.length; i++) {
        if (String(liveVariants[i].id) === configuredId) {
          return { variant: liveVariants[i], qtyMult: 1, explicitId: configuredId };
        }
      }
      return { variant: liveVariants[0] || null, qtyMult: 1, explicitId: configuredId };
    }
    if (liveVariants.length === 0) return { variant: null, qtyMult: 1, explicitId: "" };

    // 2. Match by variant title/sku automatically from Shopify Catalog
    var lower = function (v) { return ((v.title || "") + " " + (v.sku || "")).toLowerCase(); };
    var hasSixTier = liveVariants.some(function (v) { return /\b6\b|6\s*mo|6\s*pouch|6\s*pack|6\s*mes|180/i.test(lower(v)); });
    if (sku === "syn-wk-3mo") {
      for (var j = 0; j < liveVariants.length; j++) {
        if (/\b2\b|2\s*pouch|2\s*pack|60[\s-]*day/i.test(lower(liveVariants[j]))) {
          return { variant: liveVariants[j], qtyMult: 1, explicitId: String(liveVariants[j].id) };
        }
      }
      if (hasSixTier) {
        for (var j2 = 0; j2 < liveVariants.length; j2++) {
          if (/\b3\b|3\s*mo|3\s*pouch|3\s*pack|3\s*mes|90[\s-]*day/i.test(lower(liveVariants[j2]))) {
            return { variant: liveVariants[j2], qtyMult: 1, explicitId: String(liveVariants[j2].id) };
          }
        }
      }
      if (liveVariants.length >= 2) {
        return { variant: liveVariants[1], qtyMult: 1, explicitId: String(liveVariants[1].id) };
      }
      return { variant: liveVariants[0], qtyMult: 3, explicitId: String(liveVariants[0].id) };
    }
    if (sku === "syn-wk-6mo") {
      for (var k = 0; k < liveVariants.length; k++) {
        if (/\b6\b|6\s*mo|6\s*pouch|6\s*pack|6\s*mes|180/i.test(lower(liveVariants[k]))) {
          return { variant: liveVariants[k], qtyMult: 1, explicitId: String(liveVariants[k].id) };
        }
      }
      if (liveVariants.length >= 3) {
        return { variant: liveVariants[2], qtyMult: 1, explicitId: String(liveVariants[2].id) };
      }
      return { variant: liveVariants[0], qtyMult: 6, explicitId: String(liveVariants[0].id) };
    }
    if (sku === "syn-wk-otp" || sku === "syn-wk-onetime") {
      for (var m = 0; m < liveVariants.length; m++) {
        if (/one[\s-]*time|avulso|unico/i.test(lower(liveVariants[m]))) {
          return { variant: liveVariants[m], qtyMult: 1, explicitId: String(liveVariants[m].id) };
        }
      }
      return { variant: liveVariants[0], qtyMult: 1, explicitId: String(liveVariants[0].id) };
    }
    // Default 1-month (syn-wk)
    return { variant: liveVariants[0], qtyMult: 1, explicitId: String(liveVariants[0].id) };
  }

  function makeCatalogEntry(sku, fallbackVariantId, fallbackProductId, fallbackPrice, fallbackSrpPct, fallbackSellingPlan) {
    var picked = pickLiveVariant(sku);
    var v = picked.variant;
    var baseUnitPrice = (liveVariants[0] && typeof liveVariants[0].price === "number")
      ? Number((liveVariants[0].price / 100).toFixed(2))
      : 69.99;
    var realPrice = v && typeof v.price === "number" ? Number(((v.price / 100) * picked.qtyMult).toFixed(2)) : fallbackPrice;
    var realCompare = v && typeof v.compare_at_price === "number" && v.compare_at_price > v.price
      ? Number(((v.compare_at_price / 100) * picked.qtyMult).toFixed(2))
      : null;
    if (!realCompare && v) {
      var tierMult = sku === "syn-wk-3mo" ? 2 : (sku === "syn-wk-6mo" ? 3 : 1);
      if (tierMult > 1 && baseUnitPrice * tierMult > realPrice) {
        realCompare = Number((baseUnitPrice * tierMult).toFixed(2));
      }
    }
    return {
      variantId: fallbackVariantId,
      shopifyVariantId: picked.explicitId || (v ? String(v.id) : ""),
      qtyMult: picked.qtyMult || 1,
      productId: liveProduct ? ("gid://shopify/Product/" + liveProduct.id) : fallbackProductId,
      title: (liveProduct && liveProduct.title) || "Feminine Balance® Daily Intimate Flora",
      variantTitle: (v && v.title && v.title !== "Default Title") ? v.title : null,
      price: realPrice,
      compareAtPrice: realCompare,
      srpPct: v ? 0 : fallbackSrpPct,
      sellingPlanId: cfg.sellingPlanId ? ("gid://shopify/SellingPlan/" + cfg.sellingPlanId) : (v ? null : fallbackSellingPlan)
    };
  }

  var CATALOG_PRODUCTS = {
    "syn-wk": makeCatalogEntry("syn-wk", "gid://shopify/ProductVariant/52451570811169", "gid://shopify/Product/10286167556385", 49.99, 0, "gid://shopify/SellingPlan/691159040289"),
    "syn-wk-3mo": makeCatalogEntry("syn-wk-3mo", "gid://shopify/ProductVariant/52451571073313", "gid://shopify/Product/10286167785761", 149.97, 10, "gid://shopify/SellingPlan/691158810913"),
    "syn-wk-6mo": makeCatalogEntry("syn-wk-6mo", "gid://shopify/ProductVariant/52451570614561", "gid://shopify/Product/10286167327009", 299.94, 15, "gid://shopify/SellingPlan/691158941985"),
    "syn-wk-otp": makeCatalogEntry("syn-wk-otp", "gid://shopify/ProductVariant/53518122287393", "gid://shopify/Product/10550119334177", 59.99, 0, null),
    "syn-wk-onetime": makeCatalogEntry("syn-wk-onetime", "gid://shopify/ProductVariant/53518122287393", "gid://shopify/Product/10550119334177", 59.99, 0, null)
  };
  var SYN_FAMILY = { "syn-wk": true, "syn-wk-3mo": true, "syn-wk-6mo": true, "syn-wk-otp": true, "syn-wk-onetime": true };

  // Patch __NEXT_DATA__ synchronously as soon as it appears so React hydrates with the exact Shopify product price & currency
  var __nextDataPatched = false;
  function patchNextDataWithShopifyProduct() {
    if (__nextDataPatched || !liveProduct) return;
    var ndEl = document.getElementById("__NEXT_DATA__");
    if (!ndEl || !ndEl.textContent) return;
    try {
      var nd = JSON.parse(ndEl.textContent);
      var pp = nd && nd.props && nd.props.pageProps;
      if (!pp) return;
      var baseEntry = CATALOG_PRODUCTS["syn-wk"];
      var basePriceStr = baseEntry.price.toFixed(2);
      var baseCompareStr = (baseEntry.compareAtPrice || baseEntry.price).toFixed(2);

      // Update shopifyProducts map
      var sp = pp.shopifyProducts || {};
      Object.keys(sp).forEach(function (key) {
        var entry = CATALOG_PRODUCTS[key];
        if (!entry) {
          if (key.indexOf("syn-rf-3mo") === 0) entry = CATALOG_PRODUCTS["syn-wk-3mo"];
          else if (key.indexOf("syn-rf-6mo") === 0) entry = CATALOG_PRODUCTS["syn-wk-6mo"];
          else if (key.indexOf("syn-rf") === 0) entry = CATALOG_PRODUCTS["syn-wk"];
        }
        if (entry && sp[key] && typeof sp[key] === "object") {
          var pStr = entry.price.toFixed(2);
          var cStr = (entry.compareAtPrice || entry.price).toFixed(2);
          sp[key].price = { amount: pStr, currencyCode: STORE_CURRENCY };
          sp[key].compareAtPrice = { amount: cStr, currencyCode: STORE_CURRENCY };
          sp[key].productTitle = entry.title;
        }
      });

      // Update products array
      if (Array.isArray(pp.products)) {
        pp.products.forEach(function (prod) {
          if (!prod || !prod.productSku) return;
          var entry = CATALOG_PRODUCTS[prod.productSku] || (prod.productSku.indexOf("syn-") === 0 ? baseEntry : null);
          if (entry) {
            prod.price = entry.price.toFixed(2);
            prod.fullPrice = (entry.compareAtPrice || entry.price).toFixed(2);
            prod.internationalPrice = entry.price.toFixed(2);
            prod.currency = STORE_CURRENCY;
          }
        });
      }

      // Update productInfo priceRange
      if (pp.productInfo) {
        pp.productInfo.priceRange = {
          minVariantPrice: { amount: basePriceStr, currencyCode: STORE_CURRENCY },
          maxVariantPrice: { amount: basePriceStr, currencyCode: STORE_CURRENCY }
        };
        pp.productInfo.compareAtPriceRange = {
          minVariantPrice: { amount: baseCompareStr, currencyCode: STORE_CURRENCY },
          maxVariantPrice: { amount: baseCompareStr, currencyCode: STORE_CURRENCY }
        };
      }

      // Update ds01SalePrice if present
      if (pp.ds01SalePrice != null) {
        pp.ds01SalePrice = basePriceStr;
      }

      ndEl.textContent = JSON.stringify(nd);
      __nextDataPatched = true;
    } catch (e) {}
  }

  try {
    new MutationObserver(function () {
      if (!__nextDataPatched) patchNextDataWithShopifyProduct();
    }).observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}
  document.addEventListener("DOMContentLoaded", patchNextDataWithShopifyProduct);
  patchNextDataWithShopifyProduct();

  function getSeedVariantMap() {
    var map = {
      "52451570811169": "syn-wk",
      "52451571073313": "syn-wk-3mo",
      "52451570614561": "syn-wk-6mo",
      "53518122287393": "syn-wk-otp",
      "68456750907643": "syn-wk",
      "68466948505851": "syn-wk-3mo",
      "68466948538619": "syn-wk-3mo"
    };
    try {
      var ndEl = document.getElementById("__NEXT_DATA__");
      var sp = JSON.parse(ndEl.textContent).props.pageProps.shopifyProducts || {};
      Object.keys(sp).forEach(function (skuKey) {
        var prod = sp[skuKey];
        if (!prod || typeof prod !== "object") return;
        var s = prod.sku || skuKey;
        var vid = prod.variantID || prod.variantId || prod.id || "";
        if (typeof vid === "string" && vid.indexOf("ProductVariant/") !== -1) {
          vid = vid.split("ProductVariant/")[1];
        }
        if (/^\d+$/.test(String(vid))) map[String(vid)] = s;
        if (Array.isArray(prod.variants)) {
          prod.variants.forEach(function (v) {
            var vId = (v && (v.id || v.variantId || v.variantID)) || "";
            if (typeof vId === "string" && vId.indexOf("ProductVariant/") !== -1) {
              vId = vId.split("ProductVariant/")[1];
            }
            if (/^\d+$/.test(String(vId))) map[String(vId)] = (v && v.sku) || s;
          });
        }
      });
    } catch (e) {}
    return map;
  }

  function resolveSku(merchId, lineId) {
    var seedMap = getSeedVariantMap();
    if (merchId) {
      var mStr = String(merchId);
      if (mStr.indexOf("ProductVariant/") !== -1) {
        var rawV = mStr.split("ProductVariant/")[1];
        if (seedMap[rawV]) return seedMap[rawV];
        if (CATALOG_PRODUCTS[rawV]) return rawV;
      }
      if (seedMap[mStr]) return seedMap[mStr];
      if (CATALOG_PRODUCTS[mStr]) return mStr;
    }
    if (lineId) {
      var lStr = String(lineId);
      if (lStr.indexOf("gid://shopify/CartLine/") === 0) {
        var rawL = lStr.slice("gid://shopify/CartLine/".length);
        if (CATALOG_PRODUCTS[rawL] || rawL.indexOf("syn-") === 0) return rawL;
      }
      if (lStr.indexOf("optimistic-") === 0) {
        var m = lStr.match(/^optimistic-(?:gift-)?(.+)-\d+$/);
        if (m && m[1]) return m[1];
      }
    }
    return null;
  }

  function getShadowState() {
    try {
      var raw = localStorage.getItem("_auravie_shadow_cart_v2");
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed.items === "object") return parsed;
      }
    } catch (e) {}
    try {
      var seedItems = JSON.parse(localStorage.getItem("seed_shopify_cart_items") || "{}");
      var clean = {};
      Object.keys(seedItems || {}).forEach(function (k) {
        if (k && k !== "travel-vial" && Number(seedItems[k]) > 0) clean[k] = Number(seedItems[k]);
      });
      return { items: clean, discountCode: null };
    } catch (e) {}
    return { items: {}, discountCode: null };
  }

  function saveShadowState(st) {
    try {
      localStorage.setItem("_auravie_shadow_cart_v2", JSON.stringify(st));
    } catch (e) {}
  }

  function getDiscountPct(code) {
    if (!code) return 0;
    var c = String(code).toUpperCase();
    if (c.indexOf("10") !== -1 || c.indexOf("3MO") !== -1) return 10;
    if (c.indexOf("15") !== -1 || c.indexOf("6MO") !== -1) return 15;
    if (c.indexOf("20") !== -1) return 20;
    if (c.indexOf("25") !== -1) return 25;
    if (c.indexOf("30") !== -1) return 30;
    return 10;
  }

  function getVariantInfoForSku(sku) {
    var entry = CATALOG_PRODUCTS[sku] || CATALOG_PRODUCTS["syn-wk"];
    var vid = entry && entry.shopifyVariantId ? entry.shopifyVariantId : "";
    var qtyMult = (entry && entry.qtyMult) || 1;
    return { id: vid, qtyMult: qtyMult };
  }

  function buildFullCartFromShadow(st) {
    var items = (st && st.items) || {};
    var discountCode = (st && st.discountCode) || null;
    var cartMap = {};
    var nodes = [];
    var totalQty = 0;
    var subtotal = 0;
    var linesTotal = 0;
    var img = (liveProduct && liveProduct.featuredImage) || resolveAssetUrl("/sustain_refill_pouch.jpg");

    Object.keys(items).forEach(function (sku) {
      var qty = Number(items[sku] || 0);
      if (qty <= 0 || sku === "travel-vial" || sku.indexOf("52451570155809") !== -1) return;
      cartMap[sku] = qty;
      var p = CATALOG_PRODUCTS[sku] || CATALOG_PRODUCTS["syn-wk"];
      var unitPrice = p.price;
      var lineSub = Number((unitPrice * qty).toFixed(2));
      var srpDisc = p.srpPct > 0 ? Number((lineSub * (p.srpPct / 100)).toFixed(2)) : 0;
      var lineTot = Math.max(0, Number((lineSub - srpDisc).toFixed(2)));
      totalQty += qty;
      subtotal = Number((subtotal + lineSub).toFixed(2));
      linesTotal = Number((linesTotal + lineTot).toFixed(2));

      var lineDiscAllocs = [];
      if (srpDisc > 0) {
        lineDiscAllocs.push({
          __typename: "CartAutomaticDiscountAllocation",
          title: p.srpPct + "% OFF SRP",
          discountedAmount: { amount: srpDisc.toFixed(2), currencyCode: STORE_CURRENCY },
          discountApplication: { value: { percentage: p.srpPct } }
        });
      }

      var node = {
        id: "gid://shopify/CartLine/" + sku,
        quantity: qty,
        attributes: [],
        merchandise: {
          id: p.variantId,
          sku: sku,
          title: p.variantTitle || p.title,
          compareAtPrice: (p.compareAtPrice && p.compareAtPrice > unitPrice)
            ? { amount: p.compareAtPrice.toFixed(2), currencyCode: STORE_CURRENCY }
            : (srpDisc > 0 ? { amount: unitPrice.toFixed(2), currencyCode: STORE_CURRENCY } : null),
          image: { altText: p.title, url: img, largeUrl: img, mediumUrl: img, thumbnailUrl: img },
          product: { title: p.title }
        },
        estimatedCost: {
          subtotalAmount: { amount: lineSub.toFixed(2), currencyCode: STORE_CURRENCY },
          totalAmount: { amount: lineTot.toFixed(2), currencyCode: STORE_CURRENCY }
        },
        discountAllocations: lineDiscAllocs
      };
      if (p.sellingPlanId) {
        node.sellingPlan = { id: p.sellingPlanId };
      }
      nodes.push(node);
    });

    var codePct = (discountCode && totalQty > 0) ? getDiscountPct(discountCode) : 0;
    var codeDiscAmt = codePct > 0 ? Number((linesTotal * (codePct / 100)).toFixed(2)) : 0;
    var finalTotal = Math.max(0, Number((linesTotal - codeDiscAmt).toFixed(2)));
    var cartDiscAllocs = [];
    var cartDiscCodes = [];
    if (discountCode && totalQty > 0) {
      cartDiscCodes.push({ code: discountCode, applicable: true });
      if (codeDiscAmt > 0) {
        cartDiscAllocs.push({
          __typename: "CartCodeDiscountAllocation",
          discountedAmount: { amount: codeDiscAmt.toFixed(2), currencyCode: STORE_CURRENCY },
          discountApplication: { value: { percentage: codePct } }
        });
      }
    }

    var badge = document.getElementById("auravie-cart-count");
    if (badge) {
      badge.textContent = String(totalQty);
      badge.style.display = totalQty > 0 ? "inline-flex" : "none";
    }

    var discQs = (discountCode && totalQty > 0) ? ("?discount=" + encodeURIComponent(discountCode)) : "";
    var directCheckoutUrl = window.location.origin + "/checkout" + discQs;

    return {
      cart: cartMap,
      fullShopifyCart: {
        id: "gid://shopify/Cart/c1-auravie-cart-123",
        checkoutUrl: directCheckoutUrl,
        totalQuantity: totalQty,
        cost: {
          subtotalAmount: { amount: subtotal.toFixed(2), currencyCode: STORE_CURRENCY },
          totalAmount: { amount: finalTotal.toFixed(2), currencyCode: STORE_CURRENCY },
          totalTaxAmount: { amount: "0.00", currencyCode: STORE_CURRENCY },
          totalDutyAmount: null
        },
        lines: { nodes: nodes },
        discountAllocations: cartDiscAllocs,
        discountCodes: cartDiscCodes,
        attributes: []
      }
    };
  }

  var _syncQueue = Promise.resolve();
  function syncShadowToShopifyAjax(st) {
    _syncQueue = _syncQueue.then(async function () {
      try {
        var items = (st && st.items) || {};
        var addItems = [];
        var addItemsNoPlan = [];
        Object.keys(items).forEach(function (sku) {
          var qty = Number(items[sku] || 0);
          if (qty <= 0 || sku === "travel-vial") return;
          var info = getVariantInfoForSku(sku);
          if (info.id) {
            var basePayload = {
              id: Number(info.id),
              quantity: qty * (info.qtyMult || 1),
              properties: { _auravie_sku: sku }
            };
            addItemsNoPlan.push(basePayload);
            var planPayload = {
              id: basePayload.id,
              quantity: basePayload.quantity,
              properties: basePayload.properties
            };
            if (cfg.sellingPlanId && /^\d+$/.test(String(cfg.sellingPlanId)) && sku !== "syn-wk-otp" && sku !== "syn-wk-onetime") {
              planPayload.selling_plan = Number(cfg.sellingPlanId);
            }
            addItems.push(planPayload);
          }
        });
        await origFetch("/cart/clear.js", { method: "POST", credentials: "same-origin" });
        if (addItems.length > 0) {
          var addRes = await origFetch("/cart/add.js", {
            method: "POST",
            credentials: "same-origin",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ items: addItems })
          });
          if (!addRes.ok) {
            await origFetch("/cart/add.js", {
              method: "POST",
              credentials: "same-origin",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ items: addItemsNoPlan })
            });
          }
        }
      } catch (e) {}
    });
    return _syncQueue;
  }

  // Route Cart Drawer Checkout button directly to Shopify's native /checkout (single checkout, no double-entry)
  document.addEventListener("click", async function (e) {
    var link = e.target && e.target.closest ? e.target.closest('a[href*="/checkout"], [class*="CheckoutButton"]') : null;
    if (!link) return;
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
    var st = getShadowState();
    saveShadowState(st);
    var disc = (st && st.discountCode) ? ("?discount=" + encodeURIComponent(st.discountCode)) : "";
    try {
      await syncShadowToShopifyAjax(st);
      var cartRes = await origFetch("/cart.js", { credentials: "same-origin" });
      var cartData = cartRes.ok ? await cartRes.json() : { item_count: 0 };
      if (!cartData || cartData.item_count === 0) {
        // Fallback: fetch live /products.json for premium-feminine-balance-gummies
        var pRes = await origFetch("/products.json?limit=20", { credentials: "same-origin" });
        if (pRes.ok) {
          var pData = await pRes.json();
          var prods = pData.products || [];
          var prod = prods.find(function (x) { return x && x.handle === "premium-feminine-balance-gummies"; }) || prods[0];
          if (prod && prod.variants && prod.variants.length > 0) {
            var skus = Object.keys((st && st.items) || {}).filter(function (k) { return Number(st.items[k]) > 0 && k !== "travel-vial"; });
            var firstSku = skus[0] || "syn-wk";
            var qty = Number((st && st.items && st.items[firstSku]) || 1);
            var idx = firstSku === "syn-wk-6mo" ? 2 : (firstSku === "syn-wk-3mo" ? 1 : 0);
            var chosen = prod.variants[idx] || prod.variants[0];
            if (!chosen.available) {
              alert("A variante \"" + chosen.title + "\" está marcada como ESGOTADA (available: false) no painel da Shopify. Desative 'Estoque rastreado' nessa variante para liberar o checkout.");
              return;
            }
            await origFetch("/cart/add.js", {
              method: "POST",
              credentials: "same-origin",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ items: [{ id: Number(chosen.id), quantity: qty }] })
            });
          }
        }
      }
    } catch (err) {}
    var targetCheckout = window.location.origin + "/checkout" + disc;
    var isEditor = !!(window.Shopify && window.Shopify.designMode) || (window.self !== window.top);
    if (isEditor) {
      window.open(targetCheckout, "_blank", "noopener");
    } else {
      window.location.href = targetCheckout;
    }
  }, true);

  function jsonResp(obj) {
    return new Response(JSON.stringify(obj), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  }

  var origFetch = window.fetch;
  window.fetch = async function (input, init) {
    var url = typeof input === "string" ? input : (input && input.url) || "";
    if (url.indexOf("/_next/data/") !== -1) {
      patchNextDataWithShopifyProduct();
      var ndElData = document.getElementById("__NEXT_DATA__");
      var pp = {};
      try { pp = (JSON.parse(ndElData.textContent).props || {}).pageProps || {}; } catch (e) {}
      return jsonResp({ pageProps: pp, __N_SSG: true });
    }
    if (!url.startsWith("/api/")) {
      return origFetch.apply(this, arguments);
    }

    if (url.startsWith("/api/products/localization")) {
      return jsonResp({ country: STORE_COUNTRY, currency: STORE_CURRENCY });
    }
    if (url.startsWith("/api/auth/check-authentication")) {
      return jsonResp({ authenticated: false, user: null });
    }
    if (url.startsWith("/api/auth/location")) {
      return jsonResp({ country: STORE_COUNTRY, region: "" });
    }
    if (url.startsWith("/api/products/allVariantInfo")) {
      patchNextDataWithShopifyProduct();
      var ndEl = document.getElementById("__NEXT_DATA__");
      var sp = {};
      try { sp = JSON.parse(ndEl.textContent).props.pageProps.shopifyProducts || {}; } catch (e) {}
      return jsonResp({ results: sp, refillVariants: {} });
    }
    if (url.startsWith("/api/cart/discountCode")) {
      var qCode = "WELCOME10";
      try { qCode = new URL(url, window.location.origin).searchParams.get("discountCode") || "WELCOME10"; } catch (e) {}
      var pct = getDiscountPct(qCode);
      return jsonResp({
        response: {
          code: qCode.toUpperCase(),
          value: { percentage: pct },
          recurringCycleLimit: null
        }
      });
    }
    if (url.startsWith("/api/cart/getCart") || url === "/api/cart" || url.startsWith("/api/cart?")) {
      var stGet = getShadowState();
      return jsonResp(buildFullCartFromShadow(stGet));
    }
    if (url.startsWith("/api/cart/createCart") || url.startsWith("/api/cart/addCartLines")) {
      var body = {};
      try { body = JSON.parse((init && init.body) || "{}"); } catch (e) {}
      var stAdd = url.startsWith("/api/cart/createCart") ? { items: {}, discountCode: null } : getShadowState();
      if (Array.isArray(body.discountCodes) && body.discountCodes.length > 0) {
        stAdd.discountCode = body.discountCodes[0];
      }
      var lines = body.lines || [];
      for (var i = 0; i < lines.length; i++) {
        var ln = lines[i];
        var attrs = ln.attributes || [];
        var isGift = attrs.some(function (a) { return a && a.key === "_isGiftWithPurchase"; });
        if (isGift) continue;
        var sku = resolveSku(ln.merchandiseId, ln.id) || "syn-wk";
        if (sku === "travel-vial" || sku.indexOf("52451570155809") !== -1) continue;
        var qty = Number(ln.quantity || 1);
        if (qty > 0) {
          if (SYN_FAMILY[sku]) {
            Object.keys(stAdd.items).forEach(function (k) {
              if (SYN_FAMILY[k] && k !== sku) delete stAdd.items[k];
            });
          }
          stAdd.items[sku] = qty;
        }
      }
      saveShadowState(stAdd);
      syncShadowToShopifyAjax(stAdd);
      return jsonResp(buildFullCartFromShadow(stAdd));
    }
    if (url.startsWith("/api/cart/updateCart")) {
      var bodyU = {};
      try { bodyU = JSON.parse((init && init.body) || "{}"); } catch (e) {}
      var stUpd = getShadowState();
      (bodyU.lines || []).forEach(function (ln) {
        var attrs = ln.attributes || [];
        var isGift = attrs.some(function (a) { return a && a.key === "_isGiftWithPurchase"; });
        if (isGift) return;
        var oldSku = resolveSku("", ln.id);
        var newSku = resolveSku(ln.merchandiseId, "");
        var targetSku = newSku || oldSku;
        if (!targetSku || targetSku === "travel-vial" || targetSku.indexOf("52451570155809") !== -1) return;
        if (oldSku && newSku && oldSku !== newSku) {
          delete stUpd.items[oldSku];
        }
        var qty = Number(ln.quantity != null ? ln.quantity : 1);
        if (SYN_FAMILY[targetSku] && qty > 0) {
          Object.keys(stUpd.items).forEach(function (k) {
            if (SYN_FAMILY[k] && k !== targetSku) delete stUpd.items[k];
          });
        }
        if (qty <= 0) {
          delete stUpd.items[targetSku];
        } else {
          stUpd.items[targetSku] = qty;
        }
      });
      saveShadowState(stUpd);
      syncShadowToShopifyAjax(stUpd);
      return jsonResp(buildFullCartFromShadow(stUpd));
    }
    if (url.startsWith("/api/cart/addCartDiscount")) {
      var bodyD = {};
      try { bodyD = JSON.parse((init && init.body) || "{}"); } catch (e) {}
      var stDisc = getShadowState();
      stDisc.discountCode = bodyD.discountCode || null;
      saveShadowState(stDisc);
      return jsonResp(buildFullCartFromShadow(stDisc));
    }
    if (url.startsWith("/api/cart/updateCartAttributes") || url.startsWith("/api/cart/updateBuyerIdentity")) {
      var stAttr = getShadowState();
      return jsonResp(buildFullCartFromShadow(stAttr));
    }
    return jsonResp({});
  };

  // -------------------------------------------------------------------------
  // Native Shopify UI Fallback & Full Interactive Experience
  // Ensures Shop/Science/Learn, Cart Drawer, Plan Selector, Lightbox,
  // Accordions & Clinical Trials Sidebar work 100% natively on Shopify.
  // -------------------------------------------------------------------------
  async function resolveAnyVariantId(sku) {
    var vid = getVariantIdForSku(sku || "syn-wk");
    if (vid && /^\d+$/.test(String(vid))) return Number(vid);
    try {
      var res = await origFetch("/products.json?limit=5", { credentials: "same-origin" });
      if (res.ok) {
        var data = await res.json();
        var prods = data.products || [];
        for (var i = 0; i < prods.length; i++) {
          var vars = prods[i].variants || [];
          if (vars.length > 0 && vars[0].id) return Number(vars[0].id);
        }
      }
    } catch (e) {}
    return null;
  }

  async function fetchCart() {
    var r = await origFetch("/cart.js", { credentials: "same-origin" });
    return r.ok ? r.json() : { items: [], item_count: 0, total_price: 0 };
  }

  async function updateCartBadge() {
    try {
      var st = getShadowState();
      var cnt = 0;
      Object.keys((st && st.items) || {}).forEach(function (k) {
        if (k !== "travel-vial" && Number(st.items[k]) > 0) cnt += Number(st.items[k]);
      });
      var badge = document.getElementById("auravie-cart-count");
      if (badge) {
        badge.textContent = String(cnt);
        badge.style.display = cnt > 0 ? "inline-flex" : "none";
      }
    } catch (e) {}
  }

  function formatMoney(cents) {
    return "$" + ((cents || 0) / 100).toFixed(2);
  }

  function openNativeProjectCartDrawer() {
    var nativeCartBtn = document.querySelector('[class*="right-nav__CartButton"]');
    if (nativeCartBtn) {
      nativeCartBtn.click();
    } else {
      window.location.href = "/cart";
    }
  }

  var ACCORDION_FALLBACK_CONTENT = {
    "Ingredients": "<ul><li><strong>Bacillus coagulans (Unique IS-2)</strong> — 2 Billion AFU clinically studied spore probiotic for vaginal &amp; digestive balance.</li><li><strong>Pure Hawaiian Pineapple Bromelain</strong> — Gentle proteolytic enzyme complex to ease bloating and support healthy flora.</li><li><strong>Clean Base</strong> — Organic tapioca, pectin, natural pineapple flavor. Zero synthetic dyes, no preservatives, vegan &amp; gluten-free.</li></ul>",
    "Digestive Health Probiotic Blend": "<p>Formulated with spore-forming <em>Bacillus coagulans</em> that survives stomach acid without refrigeration, easing daily bloating, gas, and irregularity.*</p>",
    "Dermatological Health Probiotic Blend": "<p>Supports the gut-skin and microbiome axis with targeted probiotic metabolites for balanced, resilient skin.*</p>",
    "Cardiovascular Health Probiotic Blend": "<p>Clinically studied strains supporting healthy lipid metabolism and systemic inflammatory balance.*</p>",
    "Micronutrient Synthesis Probiotic Blend": "<p>Promotes natural synthesis of key B-vitamins and short-chain fatty acids in the lower GI tract.*</p>"
  };

  function initShopifyNavAndFallback() {
    // 1. Only inject right-side Sign in + Cart actions if native right-nav is not already in the header
    var hasNativeRightNav = document.querySelector('[class*="right-nav__CartButton"], [class*="SiteHeaderCtas"]');
    var navContainer = document.querySelector('[class*="top-navigation-styled__NavContainer"]');
    if (navContainer && !hasNativeRightNav && !document.getElementById("auravie-shopify-nav-actions")) {
      var actions = document.createElement("div");
      actions.id = "auravie-shopify-nav-actions";
      actions.style.cssText = "margin-left:auto;display:flex;align-items:center;gap:18px;z-index:20;";
      actions.innerHTML =
        '<a href="/account/login" style="color:#162E25;text-decoration:none;font-size:14px;font-weight:400;white-space:nowrap;">Sign in</a>' +
        '<button type="button" id="auravie-open-cart-btn" aria-label="Cart" style="position:relative;display:inline-flex;align-items:center;gap:6px;color:#FFFFFF;border:none;cursor:pointer;font-size:14px;font-weight:500;padding:10px 22px;border-radius:999px;background:#162E25;white-space:nowrap;">' +
        '<span>Cart</span>' +
        '<span id="auravie-cart-count" style="display:none;align-items:center;justify-content:center;min-width:18px;height:18px;padding:0 5px;border-radius:999px;background:#ffffff;color:#162e25;font-size:11px;font-weight:700;">0</span>' +
        '</button>';
      navContainer.appendChild(actions);
    }
    updateCartBadge();

    // 2. Floating dropdown menu for Shop / Learn buttons
    var dropdown = document.getElementById("auravie-nav-dropdown");
    if (!dropdown) {
      dropdown = document.createElement("div");
      dropdown.id = "auravie-nav-dropdown";
      dropdown.style.cssText =
        "display:none;position:fixed;top:68px;left:24px;z-index:99997;min-width:260px;" +
        "background:#162e25;color:#fcfcf7;border:1px solid rgba(255,255,255,0.16);border-radius:16px;" +
        "padding:12px;box-shadow:0 18px 42px rgba(0,0,0,0.35);font-family:'Seed Sans',-apple-system,BlinkMacSystemFont,sans-serif;";
      document.body.appendChild(dropdown);
    }

    function openMenu(kind, anchorEl) {
      var items = [];
      if (kind === "shop") {
        var fmtPrice = "";
        try {
          var liveP = CATALOG_PRODUCTS["syn-wk"].price;
          fmtPrice = new Intl.NumberFormat(undefined, { style: "currency", currency: STORE_CURRENCY }).format(liveP);
        } catch (e) { fmtPrice = (cfg.currencySymbol || "$") + CATALOG_PRODUCTS["syn-wk"].price.toFixed(2); }
        items = [
          { label: CATALOG_PRODUCTS["syn-wk"].title, sub: "Daily Intimate Flora — " + fmtPrice, href: (liveProduct && liveProduct.handle) ? ("/products/" + liveProduct.handle) : "/products/premium-feminine-balance-gummies" },
          { label: "Shop All Products", sub: "Explore full Auravie lineup", href: "/collections/all" },
          { label: "Open Cart Drawer", sub: "Select 1, 3 or 6 month supply", href: "#open-cart" }
        ];
      } else if (kind === "learn") {
        items = [
          { label: "Science & Clinical Trials", sub: "Research & spore technology", href: "/pages/science" },
          { label: "Customer Reviews", sub: "4.8/5 from 15,871+ reviews", href: "#reviews-section" },
          { label: "Your Cart Page", sub: "Full cart summary", href: "/cart" }
        ];
      }
      if (dropdown.getAttribute("data-open") === kind && dropdown.style.display === "block") {
        dropdown.style.display = "none";
        dropdown.removeAttribute("data-open");
        return;
      }
      var rect = anchorEl.getBoundingClientRect();
      dropdown.style.left = Math.max(12, Math.min(rect.left, window.innerWidth - 280)) + "px";
      dropdown.style.top = (rect.bottom + 10) + "px";
      dropdown.innerHTML = items.map(function (it) {
        return '<a href="' + it.href + '" style="display:block;padding:10px 12px;border-radius:10px;text-decoration:none;color:#fcfcf7;" onmouseover="this.style.background=\'rgba(255,255,255,0.1)\'" onmouseout="this.style.background=\'transparent\'">' +
          '<div style="font-size:14px;font-weight:600;">' + it.label + '</div>' +
          '<div style="font-size:12px;opacity:0.75;margin-top:2px;">' + it.sub + '</div>' +
          '</a>';
      }).join("");
      dropdown.querySelectorAll('a[href="#open-cart"]').forEach(function (a) {
        a.addEventListener("click", function (ev) {
          ev.preventDefault();
          dropdown.style.display = "none";
          openNativeProjectCartDrawer();
        });
      });
      dropdown.style.display = "block";
      dropdown.setAttribute("data-open", kind);
    }

    // Use document-level event delegation so interactions survive React re-renders
    document.addEventListener("click", function (e) {
      var t = e.target;
      if (!t || !t.closest) return;

      var shopBtn = t.closest("#tab-shop");
      if (shopBtn) {
        e.preventDefault();
        e.stopPropagation();
        openMenu("shop", shopBtn);
        return;
      }
      var sciBtn = t.closest("#tab-science");
      if (sciBtn) {
        e.preventDefault();
        window.location.href = "/pages/science";
        return;
      }
      var learnBtn = t.closest("#tab-learn");
      if (learnBtn) {
        e.preventDefault();
        e.stopPropagation();
        openMenu("learn", learnBtn);
        return;
      }
      var cartBtn = t.closest('#auravie-open-cart-btn');
      if (cartBtn) {
        e.preventDefault();
        e.stopPropagation();
        openNativeProjectCartDrawer();
        return;
      }
      var loginBtn = t.closest('[class*="right-nav__LoginButton"]');
      if (loginBtn) {
        e.preventDefault();
        window.location.href = "/account/login";
        return;
      }
      if (dropdown && !dropdown.contains(t)) {
        dropdown.style.display = "none";
        dropdown.removeAttribute("data-open");
      }
    }, true);

    // 3b. Wire up inline buybox plan selector buttons
    document.querySelectorAll(".auravie-inline-plan").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll(".auravie-inline-plan").forEach(function (b) { b.classList.remove("is-selected"); });
        btn.classList.add("is-selected");
        var sku = btn.getAttribute("data-sku") || "syn-wk";
        var price = btn.getAttribute("data-price") || "$49.99";
        var priceEl = document.querySelector('[data-testid="hero-price"]');
        if (priceEl) priceEl.textContent = price;
        var cta = document.querySelector('[class*="AddToCartWrapper"] a');
        if (cta) {
          cta.setAttribute("href", "/cart?cart=" + encodeURIComponent(sku));
          cta.textContent = "Start Now — " + price;
        }
      });
    });

    // 4. Interactive Accordions (Benefits, Ingredients, Blends, FAQ)
    document.querySelectorAll('[class*="accordion__AccordionItemContainer"]').forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        if (e.target && e.target.closest && e.target.closest('[class*="accordion__OpenSidebarButton"]')) return;
        var isOpen = btn.getAttribute("data-is-open") === "true";
        var panel = btn.querySelector(":scope > div:not([class*='AccordionTitleContainer'])");
        if (!panel) {
          var titleText = (btn.textContent || "").trim();
          for (var k in ACCORDION_FALLBACK_CONTENT) {
            if (titleText.indexOf(k) !== -1) {
              panel = document.createElement("div");
              panel.style.cssText = "padding:8px 0 4px;font-size:14px;line-height:1.55;text-align:left;";
              panel.innerHTML = ACCORDION_FALLBACK_CONTENT[k];
              btn.appendChild(panel);
              break;
            }
          }
        }
        var nextOpen = !isOpen;
        btn.setAttribute("data-is-open", nextOpen ? "true" : "false");
        if (panel) panel.style.display = nextOpen ? "block" : "none";
      });
    });

    // 5. Image Gallery Lightbox
    var galleryButtons = Array.prototype.slice.call(document.querySelectorAll('[class*="media-gallery__LightboxButton"]'));
    if (galleryButtons.length > 0) {
      var imgs = galleryButtons.map(function (b) {
        var im = b.querySelector("img");
        return im ? { src: im.src, alt: im.alt || "" } : null;
      }).filter(Boolean);
      var curIdx = 0;
      var lb = document.createElement("div");
      lb.id = "auravie-lightbox";
      lb.style.cssText = "display:none;position:fixed;inset:0;background:rgba(10,23,19,0.88);z-index:99999;align-items:center;justify-content:center;padding:24px;";
      lb.innerHTML =
        '<button type="button" id="auravie-lb-close" style="position:absolute;top:20px;right:24px;background:#fff;color:#162e25;border:none;border-radius:999px;width:40px;height:40px;font-size:22px;cursor:pointer;">&times;</button>' +
        '<button type="button" id="auravie-lb-prev" style="position:absolute;left:20px;background:rgba(255,255,255,0.9);color:#162e25;border:none;border-radius:999px;width:42px;height:42px;font-size:20px;cursor:pointer;">&#8249;</button>' +
        '<img id="auravie-lb-img" src="" alt="" style="max-width:90vw;max-height:85vh;border-radius:16px;object-fit:contain;box-shadow:0 20px 60px rgba(0,0,0,0.4);" />' +
        '<button type="button" id="auravie-lb-next" style="position:absolute;right:20px;background:rgba(255,255,255,0.9);color:#162e25;border:none;border-radius:999px;width:42px;height:42px;font-size:20px;cursor:pointer;">&#8250;</button>';
      document.body.appendChild(lb);
      function showLb(idx) {
        curIdx = (idx + imgs.length) % imgs.length;
        var imEl = document.getElementById("auravie-lb-img");
        imEl.src = imgs[curIdx].src;
        imEl.alt = imgs[curIdx].alt;
        lb.style.display = "flex";
      }
      galleryButtons.forEach(function (b, idx) {
        b.addEventListener("click", function (ev) {
          ev.preventDefault();
          showLb(idx);
        });
      });
      document.getElementById("auravie-lb-close").addEventListener("click", function () { lb.style.display = "none"; });
      document.getElementById("auravie-lb-prev").addEventListener("click", function () { showLb(curIdx - 1); });
      document.getElementById("auravie-lb-next").addEventListener("click", function () { showLb(curIdx + 1); });
      lb.addEventListener("click", function (ev) { if (ev.target === lb) lb.style.display = "none"; });
    }

    // 6. Clinical Trials / Learn More Sidebar
    document.querySelectorAll('[class*="OpenTrialsButton"], [class*="OpenSidebarButton"]').forEach(function (btn) {
      btn.addEventListener("click", function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        var sb = document.querySelector('[class*="clinical-trials__Sidebar"]');
        if (!sb) return;
        sb.removeAttribute("inert");
        sb.style.cssText = "position:fixed;top:0;right:0;height:100vh;width:min(460px,100vw);background:#faf9f6;color:#162e25;z-index:99999;padding:24px;overflow-y:auto;box-shadow:-12px 0 40px rgba(0,0,0,0.25);display:block !important;transform:none !important;visibility:visible !important;";
        if (!sb.querySelector(".auravie-trials-body")) {
          var body = document.createElement("div");
          body.className = "auravie-trials-body";
          body.style.cssText = "margin-top:20px;font-size:14px;line-height:1.6;";
          body.innerHTML =
            "<h3 style='margin-top:0;'>Clinical Research — Feminine Balance®</h3>" +
            "<p>Formulated with <strong>Bacillus coagulans</strong> spore probiotics and <strong>Pure Hawaiian Pineapple Bromelain</strong>, tested for vaginal pH balance, odor defense, and digestive comfort.*</p>" +
            "<ul><li><strong>7 Days:</strong> Rapid freshness &amp; odor relief</li><li><strong>2 Weeks:</strong> Optimizes vaginal pH balance</li><li><strong>4 Weeks:</strong> Reinforces healthy vaginal flora</li><li><strong>3 Months:</strong> Long-term intimate immunity</li></ul>";
          sb.appendChild(body);
        }
        var closeBtn = sb.querySelector('[class*="SidebarCloseButton"]');
        if (closeBtn) {
          closeBtn.onclick = function () {
            sb.setAttribute("inert", "");
            sb.style.display = "none";
          };
        }
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initShopifyNavAndFallback);
  } else {
    initShopifyNavAndFallback();
  }
})();
"""

with open(os.path.join(assets_dir, 'shopify-cart-bridge.js'), 'w', encoding='utf-8') as f:
    f.write(bridge_js)

asset_files = sorted(os.listdir(assets_dir))
asset_map_json = json.dumps({fn: True for fn in asset_files})

# ---------------------------------------------------------------------------
# 4. Helper to convert an HTML page into a Liquid template
# ---------------------------------------------------------------------------
def rewrite_html_paths(fragment):
    # Rewrite /_next/static/chunks/foo and /_next/static/F2jTqcCekhChgmlUwZC8_/foo -> {{ 'foo' | asset_url }}
    def repl_next(m):
        fn = m.group(1)
        if fn in asset_files:
            return "{{ '" + fn + "' | asset_url }}"
        return m.group(0)
    fragment = re.sub(r'/_next/static/(?:chunks|F2jTqcCekhChgmlUwZC8_)/([A-Za-z0-9_.\-]+)', repl_next, fragment)
    fragment = re.sub(r'/fonts/([A-Za-z0-9_.\-]+)', repl_next, fragment)
    for fn in asset_files:
        if fn.lower().endswith(('.jpg', '.jpeg', '.png', '.webp', '.gif', '.mp4', '.svg', '.woff2')):
            fragment = fragment.replace('"/' + fn + '"', '"{{ \'' + fn + '\' | asset_url }}"')
            fragment = fragment.replace("'/" + fn + "'", "'{{ \"" + fn + "\" | asset_url }}'")
            fragment = fragment.replace('&quot;/' + fn + '&quot;', '&quot;{{ \'' + fn + '\' | asset_url }}&quot;')
            fragment = fragment.replace('url(/' + fn + ')', 'url({{ "' + fn + '" | asset_url }})')
    # Rewrite internal navigation links to Shopify routes
    fragment = fragment.replace('href="/daily-synbiotic"', 'href="/products/premium-feminine-balance-gummies"')
    fragment = fragment.replace('href="/products"', 'href="/collections/all"')
    fragment = fragment.replace('href="/science"', 'href="/pages/science"')
    fragment = fragment.replace('href="/approach"', 'href="/pages/science"')
    fragment = fragment.replace('href="/is-ds01-right-for-you"', 'href="/products/premium-feminine-balance-gummies"')
    # Strip static/chunks/ inside inline TURBOPACK push scripts
    fragment = fragment.replace('"static/chunks/', '"')
    # Rewrite srcSet / srcset attributes with leading slash media filenames
    def repl_srcset(m):
        attr = m.group(1)
        val = m.group(2)
        for fn in asset_files:
            if fn.lower().endswith(('.jpg', '.jpeg', '.png', '.webp', '.gif', '.svg')):
                val = re.sub(r'(?<![A-Za-z0-9_.\-/])/' + re.escape(fn) + r'(?=[\s,"\'&]|$)', "{{ '" + fn + "' | asset_url }}", val)
        return f'{attr}="{val}"'
    fragment = re.sub(r'\b(imageSrcSet|srcSet|srcset)="([^"]+)"', repl_srcset, fragment)
    return fragment

def rewrite_head_paths(fragment):
    def repl_next(m):
        fn = m.group(1)
        if fn in asset_files:
            return "{{ '" + fn + "' | asset_url }}"
        return m.group(0)
    fragment = re.sub(r'/_next/static/(?:chunks|F2jTqcCekhChgmlUwZC8_)/([A-Za-z0-9_.\-]+)', repl_next, fragment)
    fragment = re.sub(r'/fonts/([A-Za-z0-9_.\-]+)', repl_next, fragment)
    for fn in asset_files:
        if fn.lower().endswith(('.jpg', '.jpeg', '.png', '.webp', '.gif', '.mp4', '.svg', '.woff2')):
            fragment = fragment.replace('"/' + fn + '"', '"{{ \'' + fn + '\' | asset_url }}"')
            fragment = fragment.replace("'/" + fn + "'", "'{{ \"" + fn + "\" | asset_url }}'")
            fragment = fragment.replace('&quot;/' + fn + '&quot;', '&quot;{{ \'' + fn + '\' | asset_url }}&quot;')
            fragment = fragment.replace('url(/' + fn + ')', 'url({{ "' + fn + '" | asset_url }})')
    fragment = fragment.replace('"static/chunks/', '"')
    def repl_srcset(m):
        attr = m.group(1)
        val = m.group(2)
        for fn in asset_files:
            if fn.lower().endswith(('.jpg', '.jpeg', '.png', '.webp', '.gif', '.svg')):
                val = re.sub(r'(?<![A-Za-z0-9_.\-/])/' + re.escape(fn) + r'(?=[\s,"\'&]|$)', "{{ '" + fn + "' | asset_url }}", val)
        return f'{attr}="{val}"'
    fragment = re.sub(r'\b(imageSrcSet|srcSet|srcset)="([^"]+)"', repl_srcset, fragment)
    return rewrite_media_breakpoints(fragment)

def extract_head_and_body(html_file):
    raw = open(os.path.join(ROOT, html_file), 'r', encoding='utf-8', errors='ignore').read()
    hm = re.search(r'<head[^>]*>(.*?)</head>', raw, re.S)
    bm = re.search(r'<body[^>]*>(.*?)</body>', raw, re.S)
    head = hm.group(1) if hm else ''
    body = bm.group(1) if bm else raw

    # Replace unhydrated #__next DOM and incomplete <style data-styled> with full hydrated Chrome DOM + CSSOM
    hydrated_map = {
        'daily-synbiotic.html': '_hydrated_pdp.json',
        'index.html': '_hydrated_home.json',
    }
    hyd_fn = hydrated_map.get(html_file)
    if hyd_fn and os.path.exists(os.path.join(ROOT, hyd_fn)):
        hyd = json.load(open(os.path.join(ROOT, hyd_fn), 'r', encoding='utf-8'))
        if hyd.get('styledCss'):
            head = re.sub(
                r'<style data-styled[^>]*>.*?</style>',
                lambda _: '<style data-styled="active">' + rewrite_media_breakpoints(hyd['styledCss']) + '</style>',
                head,
                count=1,
                flags=re.S
            )
        if hyd.get('nextHtml'):
            next_html = hyd['nextHtml'].replace(
                'class="essentials-nutrients-delivery__DeliveryPillParts-sc-b605b180-3 dEGkvL" style="opacity: 0;"',
                'class="essentials-nutrients-delivery__DeliveryPillParts-sc-b605b180-3 dEGkvL visible" style="opacity: 1;"'
            )
            next_html = re.sub(r'<button[^>]*id="tab-(?:science|learn)"[^>]*>.*?</button>', '', next_html)
            if next_html != hyd['nextHtml']:
                hyd['nextHtml'] = next_html
                json.dump(hyd, open(os.path.join(ROOT, hyd_fn), 'w', encoding='utf-8'))
            if '<script id="__NEXT_DATA__"' in body and '<div id="__next">' in body:
                n_start = body.index('<div id="__next">')
                nd_start = body.index('<script id="__NEXT_DATA__"')
                body = body[:n_start] + next_html + body[nd_start:]
            elif '<div id="__next">' in body:
                n_start = body.index('<div id="__next">')
                body = body[:n_start] + next_html
    body = re.sub(r'<button[^>]*id="tab-(?:science|learn)"[^>]*>.*?</button>', '', body)

    # Strip charset/viewport/title from head since theme.liquid provides them + content_for_header
    head = re.sub(r'<meta[^>]+charset[^>]*>', '', head, flags=re.I)
    head = re.sub(r'<meta[^>]+viewport[^>]*>', '', head, flags=re.I)
    head = re.sub(r'<title[^>]*>.*?</title>', '', head, flags=re.S | re.I)
    return rewrite_head_paths(head), rewrite_html_paths(body)

# ---------------------------------------------------------------------------
# 5. Build layout/theme.liquid (renders page head snippet inside <head>)
# ---------------------------------------------------------------------------
theme_liquid = f"""<!DOCTYPE html>
<html lang="{{{{ request.locale.iso_code }}}}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Auravie • Feminine Balance® Daily Intimate Flora</title>
  <link rel="icon" type="image/svg+xml" href="{{{{ 'auravie-favicon.svg' | asset_url }}}}" />
  <link rel="shortcut icon" href="{{{{ 'auravie-favicon.svg' | asset_url }}}}" />
  <link rel="apple-touch-icon" href="{{{{ 'auravie-favicon.svg' | asset_url }}}}" />
  {{{{ content_for_header }}}}
  {{%- assign active_product = product -%}}
  {{%- if active_product == blank -%}}
    {{%- assign active_product = all_products['premium-feminine-balance-gummies'] -%}}
  {{%- endif -%}}
  {{%- if active_product == blank -%}}
    {{%- assign active_product = collections.all.products.first -%}}
  {{%- endif -%}}
  <script>
    window.__SHOPIFY_ASSET_FILES__ = {asset_map_json};
    window.__SHOPIFY_THEME_CONFIG__ = {{
      shopDomain: {{{{ shop.permanent_domain | json }}}},
      assetBase: "{{{{ '0oud8amkle5q_.css' | asset_url }}}}".split("0oud8amkle5q_.css")[0],
      currency: {{{{ cart.currency.iso_code | default: shop.currency | json }}}},
      currencySymbol: {{{{ cart.currency.symbol | default: '$' | json }}}},
      country: {{{{ localization.country.iso_code | default: 'US' | json }}}},
      sellingPlanId: {{{{ settings.selling_plan_id | json }}}},
      variants: {{
        "syn-wk": {{{{ settings.variant_id_1mo | json }}}},
        "syn-wk-3mo": {{{{ settings.variant_id_3mo | json }}}},
        "syn-wk-6mo": {{{{ settings.variant_id_6mo | json }}}},
        "syn-wk-onetime": {{{{ settings.variant_id_onetime | json }}}}
      }},
      product: {{%- if active_product != blank -%}}{{
        id: {{{{ active_product.id | json }}}},
        title: {{{{ active_product.title | json }}}},
        handle: {{{{ active_product.handle | json }}}},
        price: {{{{ active_product.price | json }}}},
        compareAtPrice: {{{{ active_product.compare_at_price | json }}}},
        featuredImage: {{{{ active_product.featured_image | image_url: width: 800 | json }}}},
        variants: [
          {{%- for v in active_product.variants -%}}
          {{
            id: {{{{ v.id | json }}}},
            title: {{{{ v.title | json }}}},
            price: {{{{ v.price | json }}}},
            compare_at_price: {{{{ v.compare_at_price | json }}}},
            sku: {{{{ v.sku | json }}}},
            available: {{{{ v.available | json }}}}
          }}{{%- unless forloop.last -%}},{{%- endunless -%}}
          {{%- endfor -%}}
        ]
      }}{{%- else -%}}null{{%- endif -%}}
    }};
  </script>
  <script src="{{{{ 'shopify-cart-bridge.js' | asset_url }}}}"></script>
  {{%- if template.name == 'index' or template.suffix == 'home' -%}}
    {{%- render 'head-home' -%}}
    <link rel="stylesheet" href="{{{{ 'ssr-product.css' | asset_url }}}}" />
  {{%- elsif template.name == 'product' -%}}
    {{%- render 'head-product' -%}}
    <link rel="stylesheet" href="{{{{ 'ssr-home.css' | asset_url }}}}" />
  {{%- elsif template.name == 'collection' or template.name == 'list-collections' or template.suffix == 'products' -%}}
    {{%- render 'head-products' -%}}
  {{%- elsif template.suffix == 'science' -%}}
    {{%- render 'head-science' -%}}
  {{%- elsif template.name == '404' -%}}
    {{%- render 'head-404' -%}}
  {{%- elsif template.name == 'cart' -%}}
    <!-- Custom Seed-styled Auravie Checkout renders its own isolated styles -->
  {{%- else -%}}
    {{%- render 'head-product' -%}}
    <link rel="stylesheet" href="{{{{ 'ssr-home.css' | asset_url }}}}" />
  {{%- endif -%}}
  <style id="shopify-layout-fixes">
    html, body {{
      overflow-x: hidden !important;
      max-width: 100vw !important;
    }}
    /* Compact top-left navbar pill & reduce unnecessary top space */
    .top-navigation-styled__SiteHeaderNav-sc-5e9dea1-19,
    .ivAivl {{
      width: auto !important;
      max-width: fit-content !important;
    }}
    .top-navigation-styled__NavContainer-sc-5e9dea1-1,
    .jnfzCS {{
      width: auto !important;
      min-height: 40px !important;
      padding-inline: 18px !important;
      gap: 12px !important;
    }}
    .top-navigation-styled__TopNav-sc-5e9dea1-17,
    .hwJYiy {{
      min-height: 40px !important;
    }}
    .site-header__Header-sc-a3c75cb6-0,
    .gJlHig {{
      padding-top: 8px !important;
      padding-bottom: 8px !important;
    }}
    /* Always hide the old Seed dark-green control variant and show Auravie variant_1 */
    [data-homepage-variant="control"],
    #homepage-product-carousel-control,
    #homepage-product-highlight-control,
    #homepage-ds01-hero {{
      display: none !important;
    }}
    [data-homepage-variant="variant_1"] {{
      display: block !important;
    }}
    @media (min-width: 45em) {{
      .highlight-styled__HighlightWrapper-sc-763dec93-5[variant="left"],
      .khDFDb {{
        grid-column: 1 / span 6 !important;
        grid-row: 1 !important;
      }}
      .highlight-styled__HighlightHeadline-sc-763dec93-4[variant="left"],
      .ecpKkf {{
        grid-column: 7 / span 6 !important;
        grid-row: 1 !important;
      }}
    }}
    .highlight-styled__HighlightFrame-sc-763dec93-3 img,
    .hksWOQ img {{
      width: 100% !important;
      height: 100% !important;
      object-fit: cover !important;
      display: block !important;
    }}
    #slide-text-container,
    [class*="SlideTextContainer"],
    [class*="SlideText"] {{
      opacity: 1 !important;
      visibility: visible !important;
      margin-top: 0 !important;
    }}
    /* Always keep 3D Gummy Delivery video & callouts visible in Bio-Shield section */
    [class*="DeliveryPillParts"], .dEGkvL,
    [class*="DeliveryPillParts"] div, .dEGkvL div,
    [class*="DeliveryPillParts"] div::before, .dEGkvL div::before,
    [class*="DeliveryPillParts"] div::after, .dEGkvL div::after {{
      opacity: 1 !important;
    }}
    /* Responsive fluid scaling for Desktop layout between 720px and 1199px (e.g. Shopify Theme Editor Desktop preview & laptops) */
    @media (min-width: 45em) and (max-width: 74.9375em) {{
      .fnCvhD, [class*="buybox__Srp0Text"] {{
        width: clamp(18.5rem, 36vw, 27rem) !important;
      }}
      .gtovJd, [class*="media-gallery__MediaGrid"] {{
        flex: 1 1 0% !important;
        min-width: 0 !important;
        margin-right: 1.25rem !important;
      }}
      .coZHe, [class*="product-essentials__EssentialsGrid"] {{
        grid-template-columns: minmax(14rem, 19rem) 1fr !important;
      }}
      .cIvXHb, [class*="comparison-table__TableWrapper"] {{
        min-width: min(44rem, 55vw) !important;
      }}
      .pBOhH, [class*="product-transformative__TransformativeWrapper"] {{
        padding: 3rem 1.5rem !important;
        gap: 1.5rem !important;
      }}
      .gmGpLD, .ibbdoK, [class*="ds-product-benefit-images__Images"] {{
        --small-image: clamp(8.5rem, 14vw, 13.25rem) !important;
      }}
      .dEGkvL, [class*="DeliveryPillParts"] {{
        left: 70% !important;
        transform: scale(0.75) !important;
        transform-origin: center center !important;
      }}
    }}
  </style>
</head>
<body data-homepage-test="cf_homepage_benefits_nov2026:variant_1" data-mini-sale="bfcm2026:off">
  {{{{ content_for_layout }}}}
</body>
</html>
"""
with open(os.path.join(THEME_DIR, 'layout', 'theme.liquid'), 'w', encoding='utf-8') as f:
    f.write(theme_liquid)

# ---------------------------------------------------------------------------
# 6. Build head snippets, sections/, and Online Store 2.0 JSON templates/
# ---------------------------------------------------------------------------
page_sources = {
    'home': 'index.html',
    'product': 'daily-synbiotic.html',
    'products': 'products.html',
    'science': 'science.html',
    '404': 'daily-synbiotic.html',
}

section_titles = {
    'home': 'Auravie Home',
    'product': 'Auravie Product',
    'products': 'Auravie Products',
    'science': 'Auravie Science',
    '404': 'Auravie 404',
}

for key, src_html in page_sources.items():
    head_frag, body_frag = extract_head_and_body(src_html)

    # Extract <style data-styled>...</style> into assets/ssr-<key>.css to keep Liquid < 256KB
    m_styled = re.search(r'<style data-styled[^>]*>(.*?)</style>', head_frag, re.S)
    if m_styled:
        css_name = f'ssr-{key}.css'
        css_body = m_styled.group(1).replace('/fonts/', '')
        for fn in asset_files:
            if fn.lower().endswith(('.jpg', '.jpeg', '.png', '.webp', '.gif', '.svg', '.woff2')):
                css_body = css_body.replace('/' + fn, fn)
        with open(os.path.join(assets_dir, css_name), 'w', encoding='utf-8') as cf:
            cf.write(css_body)
        head_frag = head_frag[:m_styled.start()] + f'<link rel="stylesheet" href="{{{{ \'{css_name}\' | asset_url }}}}" />' + head_frag[m_styled.end():]

    # Extract __NEXT_DATA__ into snippet if present
    m_nd = re.search(r'(<script id="__NEXT_DATA__"[^>]*>.*?</script>)', body_frag, re.S)
    if m_nd:
        nd_name = f'next-data-{key}'
        with open(os.path.join(THEME_DIR, 'snippets', f'{nd_name}.liquid'), 'w', encoding='utf-8') as nf:
            nf.write(m_nd.group(1))
        body_frag = body_frag[:m_nd.start()] + f"{{% render '{nd_name}' %}}" + body_frag[m_nd.end():]

    # Write head snippet (rendered in layout/theme.liquid <head>)
    with open(os.path.join(THEME_DIR, 'snippets', f'head-{key}.liquid'), 'w', encoding='utf-8') as hf:
        hf.write(head_frag)

    # Keep section liquid under 220KB by splitting body into snippets if needed
    section_body = body_frag
    if len(section_body.encode('utf-8')) > 220 * 1024:
        mid = len(body_frag) // 2
        split_at = body_frag.find('>', mid) + 1
        b1, b2 = body_frag[:split_at], body_frag[split_at:]
        with open(os.path.join(THEME_DIR, 'snippets', f'body-{key}-1.liquid'), 'w', encoding='utf-8') as bf1:
            bf1.write(b1)
        with open(os.path.join(THEME_DIR, 'snippets', f'body-{key}-2.liquid'), 'w', encoding='utf-8') as bf2:
            bf2.write(b2)
        section_body = f"{{% render 'body-{key}-1' %}}\n{{% render 'body-{key}-2' %}}"

    schema_json = json.dumps({
        "name": section_titles[key],
        "settings": [
            {
                "type": "paragraph",
                "content": "Configure product Variant IDs and Subscription Selling Plan ID in Theme Settings > Feminine Balance — Shopify Mapping."
            }
        ],
        "presets": [
            {
                "name": section_titles[key]
            }
        ]
    }, indent=2)

    section_liquid = f"{section_body}\n\n{{% schema %}}\n{schema_json}\n{{% endschema %}}\n"
    with open(os.path.join(THEME_DIR, 'sections', f'auravie-{key}.liquid'), 'w', encoding='utf-8') as sf:
        sf.write(section_liquid)

# Clean Auravie Cart Summary Section (at /cart) -> Proceed directly to Shopify Checkout
cart_section = """<div style="min-height:80vh;background:#fcfcf7;color:#162e25;padding:100px 20px 80px;font-family:'Seed Sans',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <div style="max-width:680px;margin:0 auto;background:#f4f3eb;border:1px solid #e3e3da;border-radius:16px;padding:32px;">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:24px;border-bottom:1px solid #e3e3da;padding-bottom:16px;">
      <h1 style="margin:0;font-size:26px;font-weight:500;">Your Cart</h1>
      <a href="/products/premium-feminine-balance-gummies" style="color:#162e25;text-decoration:underline;font-size:14px;">&larr; Continue Shopping</a>
    </div>

    {% if cart.item_count > 0 %}
      <form action="/cart" method="post" novalidate>
        {% for item in cart.items %}
          <div style="display:flex;align-items:center;gap:16px;padding:16px 0;border-bottom:1px solid #e3e3da;">
            {% if item.image %}
              <img src="{{ item.image | image_url: width: 160 }}" alt="{{ item.title | escape }}" style="width:72px;height:72px;object-fit:cover;border-radius:8px;border:1px solid #e3e3da;background:#fff;" />
            {% endif %}
            <div style="flex:1;">
              <div style="font-weight:600;font-size:16px;">{{ item.product.title }}</div>
              {% unless item.product.has_only_default_variant %}
                <div style="font-size:13px;color:#555;margin-top:2px;">{{ item.variant.title }}</div>
              {% endunless %}
              <div style="margin-top:8px;display:flex;align-items:center;gap:10px;">
                <input type="number" name="updates[]" value="{{ item.quantity }}" min="0" aria-label="Quantity" style="width:64px;padding:6px 8px;border:1px solid #ccc;border-radius:6px;text-align:center;background:#fff;" />
                <a href="/cart/change?line={{ forloop.index }}&quantity=0" style="font-size:12px;color:#666;text-decoration:underline;">Remove</a>
              </div>
            </div>
            <div style="font-weight:600;font-size:16px;">{{ item.final_line_price | money }}</div>
          </div>
        {% endfor %}

        <div style="margin-top:24px;display:flex;justify-content:space-between;align-items:center;font-size:20px;font-weight:600;">
          <span>Total</span>
          <span>{{ cart.total_price | money }}</span>
        </div>

        <div style="margin-top:24px;display:flex;gap:12px;flex-wrap:wrap;">
          <button type="submit" name="update" style="flex:1;min-width:150px;padding:14px 20px;border-radius:999px;border:1px solid #162e25;background:#fff;color:#162e25;font-weight:600;cursor:pointer;">Update Cart</button>
          <a href="/checkout" style="flex:2;min-width:220px;padding:14px 24px;border-radius:999px;border:none;background:#162e25;color:#fff;font-weight:600;text-align:center;text-decoration:none;display:inline-block;">Proceed to Checkout</a>
        </div>
      </form>
    {% else %}
      <div style="text-align:center;padding:48px 16px;">
        <p style="font-size:16px;color:#555;margin-bottom:24px;">Your cart is currently empty.</p>
        <a href="/products/premium-feminine-balance-gummies" style="display:inline-block;background:#162e25;color:#fff;padding:14px 28px;border-radius:999px;text-decoration:none;font-weight:600;">Shop Feminine Balance®</a>
      </div>
    {% endif %}
  </div>
</div>

{% schema %}
{
  "name": "Auravie Cart",
  "settings": []
}
{% endschema %}
"""
with open(os.path.join(THEME_DIR, 'sections', 'auravie-cart.liquid'), 'w', encoding='utf-8') as f:
    f.write(cart_section)

# Generic Shopify Page Section
page_section = """<div style="min-height:70vh;background:#faf9f6;color:#162e25;padding:110px 20px 80px;font-family:'Seed Sans',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <div style="max-width:860px;margin:0 auto;">
    <a href="/" style="color:#162e25;text-decoration:underline;font-size:14px;">&larr; Back to Home</a>
    <h1 style="font-size:36px;font-weight:500;margin:16px 0 24px;">{{ page.title }}</h1>
    <div style="font-size:16px;line-height:1.6;color:#3d4a45;">{{ page.content }}</div>
  </div>
</div>

{% schema %}
{
  "name": "Auravie Page Content",
  "settings": []
}
{% endschema %}
"""
with open(os.path.join(THEME_DIR, 'sections', 'auravie-page.liquid'), 'w', encoding='utf-8') as f:
    f.write(page_section)

# Map Online Store 2.0 JSON templates -> sections
json_templates = {
    'index.json': 'auravie-home',
    'product.json': 'auravie-product',
    'collection.json': 'auravie-products',
    'list-collections.json': 'auravie-products',
    'page.home.json': 'auravie-home',
    'page.products.json': 'auravie-products',
    'page.science.json': 'auravie-science',
    'page.json': 'auravie-page',
    'cart.json': 'auravie-cart',
    'search.json': 'auravie-products',
    '404.json': 'auravie-product',
}

for tpl_fn, sec_id in json_templates.items():
    tpl_data = {
        "sections": {
            "main": {
                "type": sec_id,
                "settings": {}
            }
        },
        "order": ["main"]
    }
    with open(os.path.join(THEME_DIR, 'templates', tpl_fn), 'w', encoding='utf-8') as tf:
        json.dump(tpl_data, tf, indent=2)

# ---------------------------------------------------------------------------
# 7. Package into auravie-shopify-theme.zip
# ---------------------------------------------------------------------------
if os.path.exists(ZIP_PATH):
    os.remove(ZIP_PATH)

with zipfile.ZipFile(ZIP_PATH, 'w', zipfile.ZIP_DEFLATED) as zf:
    for folder, _, files in os.walk(THEME_DIR):
        for fn in files:
            full = os.path.join(folder, fn)
            rel = os.path.relpath(full, THEME_DIR).replace('\\', '/')
            zf.write(full, rel)

zip_mb = os.path.getsize(ZIP_PATH) / (1024 * 1024)
print(f'Built {ZIP_PATH} ({zip_mb:.2f} MB), assets count: {len(asset_files)}')
