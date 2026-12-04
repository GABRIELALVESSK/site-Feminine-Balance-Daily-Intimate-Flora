import http.server
import socketserver
import os
import json
import urllib.parse
import re

PORT = 3001

# Global in-memory cart state: starts empty
active_cart = {}
active_discount = None

_catalog_cache = None

def get_catalog():
    global _catalog_cache
    if _catalog_cache is not None:
        return _catalog_cache
    by_sku = {}
    by_variant_id = {}
    try:
        with open('daily-synbiotic.html', 'r', encoding='utf-8') as f:
            html_content = f.read()
        m = re.search(r'<script id="__NEXT_DATA__" type="application/json">(.*?)</script>', html_content, flags=re.DOTALL)
        if m:
            nd = json.loads(m.group(1))
            sp = nd.get('props', {}).get('pageProps', {}).get('shopifyProducts', {})
            for key, val in sp.items():
                if not isinstance(val, dict):
                    continue
                vid = val.get('id')
                sku = val.get('sku') or key
                if not vid:
                    continue
                price_str = (val.get('price') or {}).get('amount', '49.99')
                try:
                    price = float(price_str)
                except Exception:
                    price = 49.99
                img = val.get('featuredImage') or val.get('image') or {}
                img_url = img.get('url') or '/sustain_refill_pouch.jpg'
                sp_edges = ((val.get('sellingPlanAllocations') or {}).get('edges') or [])
                selling_plan_id = None
                if sp_edges:
                    selling_plan_id = ((sp_edges[0].get('node') or {}).get('sellingPlan') or {}).get('id')
                entry = {
                    'variantId': vid,
                    'productId': val.get('productID') or '',
                    'title': val.get('productTitle') or val.get('title') or sku,
                    'price': price,
                    'sku': sku,
                    'image': img_url,
                    'sellingPlanId': selling_plan_id,
                }
                by_sku[sku] = entry
                by_variant_id[vid] = entry
    except Exception as e:
        print('Error loading catalog:', e)
    _catalog_cache = (by_sku, by_variant_id)
    return _catalog_cache


def resolve_sku(merch_id='', line_id=''):
    by_sku, by_variant_id = get_catalog()
    if merch_id and merch_id in by_variant_id:
        return by_variant_id[merch_id]['sku']
    if merch_id and merch_id.startswith('gid://shopify/ProductVariant/'):
        raw_v = merch_id.replace('gid://shopify/ProductVariant/', '', 1)
        if raw_v in by_sku:
            return raw_v
    if line_id and line_id.startswith('gid://shopify/CartLine/'):
        raw_l = line_id.replace('gid://shopify/CartLine/', '', 1)
        if raw_l in by_sku or raw_l:
            return raw_l
    if line_id and line_id.startswith('optimistic-'):
        m = re.match(r'^optimistic-(?:gift-)?(.+)-\d+$', line_id)
        if m:
            return m.group(1)
    if merch_id and merch_id in by_sku:
        return merch_id
    return None


def get_srp_discount_pct(sku):
    if sku in ('syn-wk-3mo', 'syn-rf-3mo'):
        return 10
    if sku in ('syn-wk-6mo', 'syn-rf-6mo'):
        return 15
    return 0


def get_discount_pct(code):
    if not code:
        return 0
    c = code.upper()
    if '10' in c or '3MO' in c:
        return 10
    if '15' in c or '6MO' in c:
        return 15
    if '20' in c:
        return 20
    if '25' in c:
        return 25
    if '30' in c:
        return 30
    return 10


def build_full_shopify_cart(items):
    by_sku, _ = get_catalog()
    lines_nodes = []
    total_qty = 0
    subtotal = 0.0
    lines_total = 0.0

    for sku, qty in items.items():
        if qty <= 0:
            continue
        if sku == "travel-vial" or "52451570155809" in str(sku):
            continue
        p = by_sku.get(sku, {
            "variantId": f"gid://shopify/ProductVariant/{sku}",
            "productId": f"gid://shopify/Product/{sku}",
            "title": "Feminine Balance® Daily Intimate Flora" if "syn" in sku else sku,
            "price": 149.97 if "3mo" in sku else (299.94 if "6mo" in sku else 49.99),
            "sku": sku,
            "image": "/sustain_refill_pouch.jpg",
            "sellingPlanId": None
        })
        item_price = p.get("price", 49.99)
        line_subtotal = round(item_price * qty, 2)
        srp_pct = get_srp_discount_pct(sku)
        srp_disc = round(line_subtotal * (srp_pct / 100.0), 2) if srp_pct > 0 else 0.0
        line_total = max(0.0, round(line_subtotal - srp_disc, 2))
        total_qty += qty
        subtotal += line_subtotal
        lines_total += line_total

        line_disc_allocs = []
        if srp_disc > 0:
            line_disc_allocs.append({
                "__typename": "CartAutomaticDiscountAllocation",
                "title": f"{srp_pct}% OFF SRP",
                "discountedAmount": {"amount": f"{srp_disc:.2f}", "currencyCode": "USD"},
                "discountApplication": {"value": {"percentage": srp_pct}}
            })

        node = {
            "id": f"gid://shopify/CartLine/{sku}",
            "quantity": qty,
            "attributes": [],
            "merchandise": {
                "id": p["variantId"],
                "sku": sku,
                "title": p["title"],
                "compareAtPrice": {"amount": f"{item_price:.2f}", "currencyCode": "USD"} if srp_disc > 0 else None,
                "image": {
                    "altText": p["title"],
                    "url": p["image"],
                    "largeUrl": p["image"],
                    "mediumUrl": p["image"],
                    "thumbnailUrl": p["image"]
                },
                "product": {
                    "title": p["title"]
                }
            },
            "estimatedCost": {
                "subtotalAmount": {"amount": f"{line_subtotal:.2f}", "currencyCode": "USD"},
                "totalAmount": {"amount": f"{line_total:.2f}", "currencyCode": "USD"}
            },
            "discountAllocations": line_disc_allocs
        }
        if p.get("sellingPlanId"):
            node["sellingPlan"] = {"id": p["sellingPlanId"]}
        lines_nodes.append(node)

    discount_pct = get_discount_pct(active_discount) if total_qty > 0 else 0
    discount_amount = round(lines_total * (discount_pct / 100.0), 2)
    total = max(0.0, round(lines_total - discount_amount, 2))

    discount_allocs = []
    discount_codes = []
    if active_discount and total_qty > 0:
        discount_codes = [{"code": active_discount, "applicable": True}]
        if discount_amount > 0:
            discount_allocs = [{
                "discountedAmount": {"amount": f"{discount_amount:.2f}", "currencyCode": "USD"},
                "discountApplication": {"value": {"percentage": discount_pct}}
            }]

    cart_id = "gid://shopify/Cart/c1-auravie-cart-123"
    full_cart = {
        "id": cart_id,
        "checkoutUrl": f"http://localhost:{PORT}/checkout",
        "totalQuantity": total_qty,
        "cost": {
            "subtotalAmount": {"amount": f"{subtotal:.2f}", "currencyCode": "USD"},
            "totalAmount": {"amount": f"{total:.2f}", "currencyCode": "USD"},
            "totalTaxAmount": {"amount": "0.00", "currencyCode": "USD"},
            "totalDutyAmount": None
        },
        "lines": {
            "nodes": lines_nodes
        },
        "discountAllocations": discount_allocs,
        "discountCodes": discount_codes,
        "attributes": []
    }

    cart_map = {sku: qty for sku, qty in items.items() if qty > 0}
    return {
        "cart": cart_map,
        "fullShopifyCart": full_cart
    }


def render_checkout_page(items):
    cart_data = build_full_shopify_cart(items)
    fc = cart_data["fullShopifyCart"]
    nodes = fc["lines"]["nodes"]
    subtotal = fc["cost"]["subtotalAmount"]["amount"]
    total = fc["cost"]["totalAmount"]["amount"]

    items_html = ""
    shopify_permalink_parts = []
    for node in nodes:
        title = node["merchandise"]["title"]
        sku = node["merchandise"]["sku"]
        qty = node["quantity"]
        amt = node["estimatedCost"]["totalAmount"]["amount"]
        img = node["merchandise"]["image"]["url"]
        vid = node["merchandise"]["id"].split("/")[-1]
        shopify_permalink_parts.append(f"{vid}:{qty}")
        items_html += f'''
        <div style="display:flex;align-items:center;gap:16px;padding:16px 0;border-bottom:1px solid #e5e5e0;">
          <img src="{img}" alt="{title}" style="width:64px;height:64px;object-fit:cover;border-radius:8px;border:1px solid #e5e5e0;" />
          <div style="flex:1;">
            <div style="font-weight:600;color:#162e25;">{title}</div>
            <div style="font-size:13px;color:#555;">SKU: {sku} &middot; Qty: {qty}</div>
          </div>
          <div style="font-weight:600;color:#162e25;">${amt}</div>
        </div>
        '''

    if not items_html:
        items_html = '<p style="color:#666;padding:24px 0;">Your cart is empty.</p>'

    permalink = "/cart/" + ",".join(shopify_permalink_parts) if shopify_permalink_parts else "/daily-synbiotic"

    return f'''<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Checkout — AURAVIE Feminine Balance</title>
</head>
<body style="margin:0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;background:#faf9f6;color:#162e25;">
  <div style="max-width:640px;margin:48px auto;background:#fff;border-radius:16px;padding:32px;box-shadow:0 4px 24px rgba(0,0,0,0.06);">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:24px;">
      <h1 style="margin:0;font-size:24px;">Checkout Summary</h1>
      <a href="/daily-synbiotic" style="color:#162e25;text-decoration:underline;font-size:14px;">&larr; Back to Product</a>
    </div>
    <div>{items_html}</div>
    <div style="margin-top:24px;padding-top:16px;border-top:2px solid #162e25;">
      <div style="display:flex;justify-content:space-between;margin-bottom:8px;font-size:14px;color:#555;">
        <span>Subtotal</span><span>${subtotal}</span>
      </div>
      <div style="display:flex;justify-content:space-between;font-size:20px;font-weight:700;">
        <span>Total</span><span>${total} USD</span>
      </div>
    </div>
    <div style="margin-top:18px;display:flex;flex-direction:column;gap:10px;font-size:14px;color:#162e25;">
      <div style="display:flex;align-items:center;gap:10px;">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v10"/><path d="M14.5 9.5a2.5 2.5 0 0 0-5 0c0 1.5 2.5 2 2.5 2s2.5.5 2.5 2a2.5 2.5 0 0 1-5 0"/></svg>
        <span>30-day money-back guarantee</span>
      </div>
      <div style="display:flex;align-items:center;gap:10px;">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M10 14l4 4m0-4l-4 4"/></svg>
        <span>Cancel anytime, no strings attached</span>
      </div>
      <div style="display:flex;align-items:center;gap:10px;">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>
        <span>Free US shipping included on every order</span>
      </div>
    </div>
    <div style="margin-top:20px;padding:12px 16px;background:#f2f5f3;border-radius:8px;font-size:13px;color:#2c4a3e;">
      <strong>Shopify Permalink:</strong> <code>{permalink}</code>
    </div>
    <div style="margin-top:24px;">
      <a href="/daily-synbiotic" style="display:block;text-align:center;background:#162e25;color:#fff;padding:14px 24px;border-radius:999px;text-decoration:none;font-weight:600;">Continue Shopping</a>
    </div>
  </div>
</body>
</html>'''


class NoCacheHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', '0')
        super().end_headers()

    def send_json(self, data, status=200):
        body = json.dumps(data).encode('utf-8')
        self.send_response(status)
        self.send_header('Content-Type', 'application/json')
        self.send_header('Content-Length', str(len(body)))
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type, Authorization, Accept')
        self.end_headers()
        self.wfile.write(body)

    def send_html(self, html_str, status=200):
        body = html_str.encode('utf-8')
        self.send_response(status)
        self.send_header('Content-Type', 'text/html; charset=utf-8')
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type, Authorization, Accept')
        self.end_headers()

    def translate_path(self, path):
        clean = path.split('?', 1)[0].split('#', 1)[0].rstrip('/')
        if clean in ('/daily-synbiotic', 'daily-synbiotic'):
            path = '/daily-synbiotic.html'
        elif clean in ('/cart', 'cart'):
            path = '/daily-synbiotic.html'
        elif clean in ('/science', 'science', '/approach', 'approach'):
            path = '/science.html'
        elif clean in ('/products', 'products', '/shop', 'shop'):
            path = '/products.html'
        return super().translate_path(path)

    def do_GET(self):
        url_parts = urllib.parse.urlparse(self.path)
        path = url_parts.path
        qs = urllib.parse.parse_qs(url_parts.query)

        if path == '/checkout':
            try:
                with open('checkout.html', 'r', encoding='utf-8') as f:
                    self.send_html(f.read())
                return
            except Exception:
                self.send_html(render_checkout_page(active_cart))
                return

        if path in ('/api/cart', '/api/cart/getCart'):
            cart_resp = build_full_shopify_cart(active_cart)
            self.send_json(cart_resp)
            return

        if path == '/api/cart/discountCode':
            code = (qs.get('discountCode') or ['WELCOME10'])[0]
            pct = get_discount_pct(code)
            self.send_json({
                "response": {
                    "code": code.upper(),
                    "value": {"percentage": pct},
                    "recurringCycleLimit": None
                }
            })
            return

        if path == '/api/products/localization':
            self.send_json({"country": "US", "currency": "USD"})
            return

        if path == '/api/auth/check-authentication':
            self.send_json({"authenticated": False, "user": None})
            return

        if path == '/api/auth/location':
            self.send_json({"country": "US", "region": "CA"})
            return

        if path == '/cart':
            query = url_parts.query
            redirect_url = f"/daily-synbiotic?{query}" if query else "/daily-synbiotic?cart=syn-wk"
            self.send_response(302)
            self.send_header('Location', redirect_url)
            self.end_headers()
            return

        if path == '/api/products/allVariantInfo':
            try:
                with open('daily-synbiotic.html', 'r', encoding='utf-8') as f:
                    html_content = f.read()
                m = re.search(r'<script id="__NEXT_DATA__" type="application/json">(.*?)</script>', html_content, flags=re.DOTALL)
                if m:
                    nd = json.loads(m.group(1))
                    sp = nd.get('props', {}).get('pageProps', {}).get('shopifyProducts', {})
                    self.send_json({"results": sp, "refillVariants": {}})
                    return
            except Exception:
                pass
            self.send_json({"results": {}, "refillVariants": {}})
            return

        if path.startswith('/api/'):
            self.send_json({})
            return

        super().do_GET()

    def do_POST(self):
        global active_cart, active_discount
        url_parts = urllib.parse.urlparse(self.path)
        path = url_parts.path

        content_length = int(self.headers.get('Content-Length', 0))
        body = self.rfile.read(content_length) if content_length > 0 else b'{}'
        try:
            req_data = json.loads(body.decode('utf-8'))
        except Exception:
            req_data = {}

        if path == '/api/cart/createCart':
            active_cart = {}
            discount_codes = req_data.get('discountCodes') or []
            if isinstance(discount_codes, list) and discount_codes:
                active_discount = discount_codes[0]
            lines = req_data.get('lines', [])
            for line in lines:
                attrs = line.get('attributes') or []
                if any(isinstance(a, dict) and a.get('key') == '_isGiftWithPurchase' for a in attrs):
                    continue
                sku = resolve_sku(line.get('merchandiseId', ''), line.get('id', ''))
                if not sku or sku == 'travel-vial':
                    continue
                qty = int(line.get('quantity', 1))
                if qty > 0:
                    active_cart[sku] = qty
            cart_resp = build_full_shopify_cart(active_cart)
            self.send_json(cart_resp)
            return

        if path == '/api/cart/addCartLines':
            lines = req_data.get('lines', [])
            for line in lines:
                attrs = line.get('attributes') or []
                if any(isinstance(a, dict) and a.get('key') == '_isGiftWithPurchase' for a in attrs):
                    continue
                sku = resolve_sku(line.get('merchandiseId', ''), line.get('id', ''))
                if not sku or sku == 'travel-vial':
                    continue
                qty = int(line.get('quantity', 1))
                if qty > 0:
                    active_cart[sku] = qty
            cart_resp = build_full_shopify_cart(active_cart)
            self.send_json(cart_resp)
            return

        if path == '/api/cart/updateCart':
            lines = req_data.get('lines', [])
            syn_family = {'syn-wk', 'syn-wk-3mo', 'syn-wk-6mo', 'syn-wk-otp', 'syn-wk-onetime'}
            for line in lines:
                attrs = line.get('attributes') or []
                if any(isinstance(a, dict) and a.get('key') == '_isGiftWithPurchase' for a in attrs):
                    continue
                old_sku = resolve_sku('', line.get('id', ''))
                new_sku = resolve_sku(line.get('merchandiseId', ''), '')
                target_sku = new_sku or old_sku
                if not target_sku:
                    continue
                if old_sku and new_sku and old_sku != new_sku:
                    active_cart.pop(old_sku, None)
                qty = int(line.get('quantity', 0))
                if target_sku in syn_family and qty > 0:
                    for s in list(active_cart.keys()):
                        if s in syn_family and s != target_sku:
                            active_cart.pop(s, None)
                if qty <= 0:
                    active_cart.pop(target_sku, None)
                else:
                    active_cart[target_sku] = qty
            cart_resp = build_full_shopify_cart(active_cart)
            self.send_json(cart_resp)
            return

        if path == '/api/cart/addCartDiscount':
            code = req_data.get('discountCode', '')
            active_discount = code if code else None
            cart_resp = build_full_shopify_cart(active_cart)
            self.send_json(cart_resp)
            return

        if path in ('/api/cart/updateCartAttributes', '/api/cart/updateBuyerIdentity'):
            cart_resp = build_full_shopify_cart(active_cart)
            self.send_json(cart_resp)
            return

        self.send_json({"error": "Endpoint not found"}, status=404)


class ThreadingServer(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True
    allow_reuse_address = True


if __name__ == '__main__':
    os.chdir('C:/Users/Gabriel/seed-clone')
    httpd = ThreadingServer(('0.0.0.0', PORT), NoCacheHTTPRequestHandler)
    print(f'Threaded server running without cache on port {PORT}', flush=True)
    httpd.serve_forever()
