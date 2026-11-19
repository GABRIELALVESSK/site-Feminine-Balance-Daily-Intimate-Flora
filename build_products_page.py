import re, os

# Source HTML
SRC = 'C:/Users/Gabriel/seed-clone/index.html'
with open(SRC, 'r', encoding='utf-8') as f:
    h = f.read()

# Extract head and clean scripts
head = re.search(r'<head>([\s\S]*?)</head>', h).group(1)
head = re.sub(r'<script[^>]*src="/_next/[^"]*"[^>]*></script>', '', head)
head = re.sub(r'<link[^>]*rel="preload"[^>]*>', '', head)
head = re.sub(r'<script[^>]*>[\s\S]*?</script>', '', head)
head = re.sub(r'<meta[^>]*data-next-head[^>]*>', '', head)
head = re.sub(r'<title[^>]*>[\s\S]*?</title>', '', head)

footer = re.search(r'<footer[\s\S]*?</footer>', h).group(0)

# Cropped product pouch image (zero transparent dead-space)
prod_img = '/pouch_trimmed.png' if os.path.exists('C:/Users/Gabriel/seed-clone/pouch_trimmed.png') else '/bundle_upsell_pouch.png'

PAGE_CSS = """
<style id="products-exact-clone">
  /* Reset and base */
  * { box-sizing: border-box; }
  html, body {
    margin: 0;
    padding: 0;
    overflow-x: hidden;
    background: #FCFCF7;
    font-family: 'Seed Sans', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    -webkit-font-smoothing: antialiased;
    opacity: 1 !important;
  }
  body.ready {
    opacity: 1 !important;
  }

  /* -------------------------------------------------------------
     1. TOP ANNOUNCEMENT BAR (100% width, #c5f37d)
  ------------------------------------------------------------- */
  #top-banner-bar {
    background-color: #c5f37d !important;
    color: #153322 !important;
    text-align: center !important;
    padding: 11px 16px !important;
    font-size: 14px !important;
    font-weight: 400 !important;
    letter-spacing: 0.01em !important;
    display: block !important;
    width: 100% !important;
    line-height: 1.35 !important;
    z-index: 100;
    position: relative;
  }
  #top-banner-bar a {
    color: #153322 !important;
    text-decoration: none !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 6px !important;
  }
  #top-banner-bar a:hover {
    text-decoration: underline !important;
  }

  /* -------------------------------------------------------------
     2. TOP DARK GREEN BACKDROP + MEADOW HERO WITH ROUNDED BOTTOM
  ------------------------------------------------------------- */
  .seed-top-green-shell {
    background-color: #1d3924;
    width: 100%;
  }

  .seed-hero-viewport {
    position: relative;
    background-image: url('/products_hero_meadow.jpg');
    background-size: cover;
    background-position: center 28%;
    width: 100%;
    min-height: 326px;
    border-radius: 0 0 28px 28px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .seed-hero-viewport::before {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0.05) 35%, rgba(0,0,0,0.18) 75%, rgba(20,45,28,0.45) 100%);
    pointer-events: none;
    z-index: 1;
  }

  /* Shared 74% container alignment matching Seed 1:1 */
  .seed-top-nav,
  .seed-headline-container,
  .seed-cards-wrapper,
  .pp-list,
  .pp-note {
    width: 74%;
    max-width: 1420px;
    margin-left: auto;
    margin-right: auto;
  }

  /* Transparent Nav inside Hero */
  .seed-top-nav {
    position: relative;
    z-index: 20;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 18px 0;
  }
  .seed-nav-left {
    display: flex;
    align-items: center;
    gap: 34px;
  }
  .seed-logo-brand {
    font-size: 26px;
    font-weight: 500;
    letter-spacing: -0.02em;
    color: #ffffff !important;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 5px;
  }
  .seed-logo-brand::after {
    content: "";
    width: 8px;
    height: 8px;
    background-color: #ffffff;
    border-radius: 50%;
    display: inline-block;
  }
  .seed-nav-menu {
    display: flex;
    align-items: center;
    gap: 28px;
  }
  .seed-nav-menu a {
    color: #ffffff !important;
    text-decoration: none;
    font-size: 15px;
    font-weight: 400;
    opacity: 0.95;
    transition: opacity 0.2s;
  }
  .seed-nav-menu a:hover,
  .seed-nav-menu a.active {
    opacity: 1;
    font-weight: 500;
  }
  .seed-nav-right {
    display: flex;
    align-items: center;
    gap: 24px;
  }
  .seed-nav-signin {
    color: #ffffff !important;
    text-decoration: none;
    font-size: 15px;
    font-weight: 400;
    opacity: 0.95;
  }
  .seed-nav-cart-btn {
    background-color: #ffffff !important;
    color: #153322 !important;
    padding: 8px 24px !important;
    border-radius: 9999px !important;
    font-size: 15px !important;
    font-weight: 500 !important;
    text-decoration: none !important;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 2px 8px rgba(0,0,0,0.15);
  }

  /* Hero Headline */
  .seed-headline-container {
    position: relative;
    z-index: 10;
    padding: 36px 0 40px;
  }
  .seed-headline-text {
    font-size: clamp(34px, 2.45vw, 46px);
    font-weight: 400;
    line-height: 1.12;
    letter-spacing: -0.022em;
    color: #ffffff;
    margin: 0;
    text-shadow: 0 2px 14px rgba(0,0,0,0.35);
    max-width: 720px;
  }

  /* -------------------------------------------------------------
     3. DARK GREEN SECTION CONTAINING THE 2 CARDS
  ------------------------------------------------------------- */
  .seed-cards-section {
    background-color: #1d3924;
    width: 100%;
    padding: 26px 0 56px;
  }
  .seed-cards-wrapper {
    display: grid;
    grid-template-columns: 2.79fr 1fr;
    gap: 20px;
    align-items: stretch;
    min-height: 442px;
  }

  /* Left Product Card (Sage Green #38553a) */
  .seed-card-product {
    background-color: #38553a;
    border-radius: 26px;
    padding: 24px 44px 36px 24px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    position: relative;
    min-height: 442px;
  }
  .seed-card-badge {
    background-color: #c5f37d;
    color: #153322;
    font-size: 13.5px;
    font-weight: 500;
    letter-spacing: 0.01em;
    padding: 5px 16px;
    border-radius: 9999px;
    display: inline-block;
    align-self: flex-start;
    margin-bottom: 4px;
  }
  .seed-card-body-row {
    display: flex;
    align-items: center;
    gap: 48px;
    flex: 1;
    padding-left: 38px;
  }
  .seed-prod-visual {
    flex: 0 0 245px;
    width: 245px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .seed-prod-visual img {
    width: 100%;
    height: auto;
    max-height: 300px;
    object-fit: contain;
    filter: drop-shadow(0 18px 28px rgba(0,0,0,0.42));
  }
  .seed-prod-text {
    flex: 1;
  }
  .seed-sku-pill {
    display: inline-block;
    border: 1px solid rgba(255,255,255,0.65);
    border-radius: 999px;
    padding: 3px 15px;
    font-size: 14.5px;
    font-weight: 400;
    color: #ffffff;
    letter-spacing: 0.03em;
    margin-bottom: 12px;
  }
  .seed-prod-title {
    font-size: clamp(26px, 1.8vw, 34px);
    font-weight: 400;
    color: #ffffff;
    margin: 0 0 14px 0;
    line-height: 1.18;
    letter-spacing: -0.015em;
  }
  .seed-prod-desc {
    font-size: 15.5px;
    color: rgba(255,255,255,0.92);
    line-height: 1.46;
    margin: 0 0 22px 0;
    max-width: 560px;
  }
  .seed-prod-price {
    font-size: 21px;
    font-weight: 500;
    color: #ffffff;
    margin-bottom: 26px;
  }
  .seed-actions-row {
    display: flex;
    align-items: center;
    gap: 24px;
  }
  .seed-btn-learn {
    background-color: #ffffff;
    color: #153322;
    min-width: 196px;
    height: 50px;
    padding: 0 36px;
    border-radius: 9999px;
    font-size: 15.5px;
    font-weight: 500;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    transition: transform 0.15s, background-color 0.2s;
    box-shadow: 0 2px 6px rgba(0,0,0,0.12);
  }
  .seed-btn-learn:hover {
    background-color: #f0f7f2;
    transform: translateY(-1px);
  }
  .seed-btn-cart-link {
    color: #ffffff;
    font-size: 15.5px;
    font-weight: 500;
    text-decoration: underline;
    text-underline-offset: 6px;
    display: inline-flex;
    align-items: center;
    cursor: pointer;
  }
  .seed-btn-cart-link:hover {
    color: #c5f37d;
  }

  /* Right Quiz Card */
  .seed-card-quiz {
    background-image: url('/products_quiz_hand.jpg');
    background-size: cover;
    background-position: center 38%;
    border-radius: 26px;
    position: relative;
    overflow: hidden;
    min-height: 442px;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    padding: 18px;
  }
  .seed-quiz-glass {
    background: rgba(82, 102, 72, 0.78);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border-radius: 16px;
    padding: 18px 22px;
  }
  .seed-quiz-glass p {
    color: #ffffff;
    font-size: 15.5px;
    line-height: 1.4;
    margin: 0 0 4px 0;
  }
  .seed-quiz-glass a {
    color: #ffffff;
    font-size: 15.5px;
    font-weight: 500;
    text-decoration: underline;
    text-underline-offset: 4px;
  }

  /* -------------------------------------------------------------
     4. LOWER CATALOG LIST (2-Column Grid matching Seed bottom)
  ------------------------------------------------------------- */
  .pp-catalog-wrap {
    background-color: #FCFCF7;
    padding: 36px 0 96px;
  }
  .pp-list {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
    padding: 0;
  }
  .pp-card {
    display: grid;
    grid-template-columns: 200px 1fr;
    gap: 24px;
    align-items: center;
    background: #F5F5EE;
    border-radius: 24px;
    padding: 24px;
  }
  .pp-media { background: #ECECE2; border-radius: 16px; aspect-ratio: 1/1; display: flex; align-items: center; justify-content: center; overflow: hidden; }
  .pp-media img { width: 84%; height: 84%; object-fit: contain; }
  .pp-badge { display: inline-block; font: 500 12px/1 'Seed Sans',sans-serif; padding: 5px 13px; border-radius: 999px; margin-bottom: 12px; }
  .pp-badge.is-live { background: #6b7b63; color: #ffffff; }
  .pp-badge.is-soon { background: #6b7b63; color: #ffffff; }
  .pp-name { margin: 0 0 8px; font-size: 24px; line-height: 1.2; color: #162E25; font-weight: 400; }
  .pp-desc { margin: 0 0 14px; color: #4A5A52; font-size: 14px; line-height: 1.55; max-width: 440px; }
  .pp-price { margin: 0 0 16px; font-size: 18px; color: #162E25; }
  .pp-price small { font-size: 12.5px; color: #7A8A81; margin-left: 8px; }
  .pp-actions { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; }
  .pp-btn { display: inline-flex; align-items: center; justify-content: center; min-height: 42px; padding: 0 24px; border-radius: 999px; font-size: 13.5px; font-weight: 500; text-decoration: none; border: 1px solid transparent; transition: background .2s ease,color .2s ease; }
  .pp-btn-primary { background: #162E25; color: #ffffff; }
  .pp-btn-primary:hover { background: #23473A; }
  .pp-btn-ghost { background: transparent; color: #162E25; border-color: #C9D3CC; }
  .pp-btn-ghost:hover { background: #E2EAE5; }
  .pp-btn[aria-disabled="true"] { background: #E2EAE5; color: #5A6B62; cursor: default; }
  .pp-note { margin: 36px auto 0; padding: 0; color: #44544B; font-size: 12px; line-height: 1.7; }

  footer, footer * { max-width: 100% !important; box-sizing: border-box !important; }

  @media (max-width: 1100px) {
    .seed-top-nav,
    .seed-headline-container,
    .seed-cards-wrapper,
    .pp-list,
    .pp-note {
      width: 90%;
    }
    .seed-cards-wrapper { grid-template-columns: 1fr; }
    .seed-card-body-row { padding-left: 0; gap: 24px; }
    .pp-list { grid-template-columns: 1fr; }
  }
</style>
"""

# Catalog cards list for lower section
CARDS = [
    dict(img='/lineup_product_2.png', badge='Coming Soon', live=False,
         name='Daily Multivitamin',
         desc='Next in the lineup. Full product details, ingredients and pricing will be published on launch day.',
         price=None, priceNote=None,
         primary=('Coming Soon', None), ghost=None),
    dict(img='/lineup_product_3.png', badge='Coming Soon', live=False,
         name='Energy + Focus',
         desc='Next in the lineup. Full product details, ingredients and pricing will be published on launch day.',
         price=None, priceNote=None,
         primary=('Coming Soon', None), ghost=None),
    dict(img='/lineup_product_4.png', badge='Coming Soon', live=False,
         name='Sleep + Restore',
         desc='Next in the lineup. Full product details, ingredients and pricing will be published on launch day.',
         price=None, priceNote=None,
         primary=('Coming Soon', None), ghost=None),
    dict(img=prod_img, badge='Bestseller', live=True,
         name='Daily Feminine Balance',
         desc='60 gummies &middot; 30 servings &middot; Hawaiian pineapple. Bacillus coagulans Unique IS-2 (1 billion CFU), Hawaiian pineapple fruit powder, vitamin C and a pectin matrix.',
         price='$49.99', priceNote='30 servings',
         primary=('Shop Now', '/daily-synbiotic'), ghost=('Learn More', '/daily-synbiotic')),
]

def card(c):
    b = 'is-live' if c['live'] else 'is-soon'
    price = f'<p class="pp-price">{c["price"]}<small>{c["priceNote"]}</small></p>' if c['price'] else ''
    acts = ''
    if c['primary'][1]:
        acts += f'<a class="pp-btn pp-btn-primary" href="{c["primary"][1]}">{c["primary"][0]}</a>'
    else:
        acts += f'<span class="pp-btn" aria-disabled="true">{c["primary"][0]}</span>'
    if c['ghost']:
        acts += f'<a class="pp-btn pp-btn-ghost" href="{c["ghost"][1]}">{c["ghost"][0]}</a>'
    return f'''<article class="pp-card">
      <div class="pp-media"><img src="{c['img']}" alt="{c['name']}" loading="lazy" /></div>
      <div>
        <span class="pp-badge {b}">{c['badge']}</span>
        <h2 class="pp-name">{c['name']}</h2>
        <p class="pp-desc">{c['desc']}</p>
        {price}
        <div class="pp-actions">{acts}</div>
      </div>
    </article>'''

cards_html = '\n'.join(card(c) for c in CARDS)

# Full Page Layout
PAGE_HTML = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Auravie • Shop All Products</title>
  {head}
  {PAGE_CSS}
</head>
<body class="ready">

  <!-- 1. Top Announcement Bar -->
  <div id="top-banner-bar">
    <a href="/daily-synbiotic">
      25% off. Find the right products for you. &rarr;
    </a>
  </div>

  <!-- 2 & 3. Top Dark Green Shell wrapping Meadow Hero + 2 Cards -->
  <div class="seed-top-green-shell">
    <section class="seed-hero-viewport">
      <nav class="seed-top-nav">
        <div class="seed-nav-left">
          <a href="/" class="seed-logo-brand">Auravie</a>
          <div class="seed-nav-menu">
            <a href="/products" class="active">Shop</a>
            <a href="/science">Science</a>
            <a href="/daily-synbiotic">Learn</a>
          </div>
        </div>
        <div class="seed-nav-right">
          <a href="/daily-synbiotic" class="seed-nav-signin">Sign In</a>
          <a href="/daily-synbiotic" class="seed-nav-cart-btn">Cart</a>
        </div>
      </nav>

      <div class="seed-headline-container">
        <h1 class="seed-headline-text">
          Whole Body Health, Made<br />
          Possible by Your Microbiome
        </h1>
      </div>
    </section>

    <section class="seed-cards-section">
      <div class="seed-cards-wrapper">
        
        <!-- Left Card: Product -->
        <div class="seed-card-product">
          <span class="seed-card-badge">Bestseller</span>

          <div class="seed-card-body-row">
            <div class="seed-prod-visual">
              <img src="{prod_img}" alt="Daily Feminine Balance" />
            </div>

            <div class="seed-prod-text">
              <span class="seed-sku-pill">FB-01</span>
              <h2 class="seed-prod-title">Daily Feminine Balance</h2>
              <p class="seed-prod-desc">
                Supports vaginal flora balance, digestive comfort, and urinary tract health with targeted probiotic strains + prebiotic cranberry.*
              </p>
              <div class="seed-prod-price">$49.99</div>
              <div class="seed-actions-row">
                <a href="/daily-synbiotic" class="seed-btn-learn">Learn More</a>
                <a href="/daily-synbiotic" class="seed-btn-cart-link">Add To Cart</a>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Card: Quiz -->
        <div class="seed-card-quiz">
          <div class="seed-quiz-glass">
            <p>Is FB-01™ the right probiotic for you?</p>
            <a href="/is-ds01-right-for-you">Take the Quiz</a>
          </div>
        </div>

      </div>
    </section>
  </div>

  <!-- 4. Lower Catalog Section -->
  <section class="pp-catalog-wrap">
    <div class="pp-list">
      {cards_html}
    </div>
    <p class="pp-note">*These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease.</p>
  </section>

  {footer}
</body>
</html>
"""

for d in ['C:/Users/Gabriel/seed-clone', 'C:/Users/Gabriel/seed-clone-auravie']:
    p = os.path.join(d, 'products.html')
    with open(p, 'w', encoding='utf-8') as out:
        out.write(PAGE_HTML)
    print("Successfully built exact products page in:", p)
