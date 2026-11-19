import os, re

FILES = [
    'C:/Users/Gabriel/seed-clone/index.html',
    'C:/Users/Gabriel/seed-clone-auravie/index.html',
]

BLOCK = """
<style id="mobile-hero-fix">
  /* ------------------------------------------------------------------
     MOBILE FIX: hero must be full-bleed. The cloned Swiper container
     keeps a desktop-ish cap (~477px) and leaves a white gutter on the
     right at widths between 480px and 960px, plus a horizontal scroll.
     ------------------------------------------------------------------ */
  @media (max-width: 59.9375em) {
    section[class*="HeroSwiperContainer"] {
      width: 100% !important;
      max-width: 100% !important;
      margin-left: 0 !important;
      margin-right: 0 !important;
    }
    section[class*="HeroSwiperContainer"] > .swiper,
    section[class*="HeroSwiperContainer"] .swiper-wrapper,
    section[class*="HeroSwiperContainer"] .swiper-slide,
    section[class*="HeroSwiperContainer"] [class*="SlideContent"] {
      width: 100% !important;
      max-width: 100% !important;
    }
    section[class*="HeroSwiperContainer"] [class*="SlideImage"] {
      width: 100% !important;
      height: 100% !important;
      object-fit: cover !important;
      object-position: center bottom !important;
    }

    /* Quiz pill: readable and tappable on small screens */
    [class*="HeroPill"] [class*="BadgeWrapper"],
    [class*="HeroPill"] [class*="TrademarkText"] {
      font-size: 12px !important;
      line-height: 1.25 !important;
      letter-spacing: 0 !important;
    }
    [class*="HeroPill"] > span {
      min-height: 32px !important;
      padding: 6px 12px !important;
      display: inline-flex !important;
      align-items: center !important;
    }

    /* Never allow a stray horizontal scrollbar */
    html, body {
      max-width: 100% !important;
      overflow-x: hidden !important;
    }
  }
</style>
"""

for path in FILES:
    with open(path, encoding='utf-8') as f:
        h = f.read()
    if 'id="mobile-hero-fix"' in h:
        print('already present:', path)
        continue
    if '</head>' not in h:
        print('NO </head>:', path)
        continue
    h = h.replace('</head>', BLOCK + '</head>', 1)
    with open(path, 'w', encoding='utf-8') as f:
        f.write(h)
    print('injected:', path)
