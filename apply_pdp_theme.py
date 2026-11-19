import re, json

def apply_pdp_visuals(file_path):
    with open(file_path, 'r', encoding='utf-8') as f:
        h = f.read()

    # 1. Update __NEXT_DATA__
    m = re.search(r'id="__NEXT_DATA__"[^>]*>(.*?)</script>', h)
    if m:
        data = json.loads(m.group(1))
        # Ensure exactly 5 media nodes
        data['props']['pageProps']['productInfo']['media']['nodes'] = [
            {
                'mediaContentType': 'IMAGE',
                'previewImage': {
                    'url': '/auravie_pdp_pouch_rotates.gif',
                    'largeUrl': '/auravie_pdp_pouch_rotates.gif',
                    'mediumUrl': '/auravie_pdp_pouch_rotates.gif',
                    'thumbnailUrl': '/auravie_pdp_pouch_rotates.gif',
                    'altText': 'AURAVIE Feminine Balance Gummies Pouch'
                }
            },
            {
                'mediaContentType': 'IMAGE',
                'previewImage': {
                    'url': '/bundle_highlight_hero.jpg',
                    'largeUrl': '/bundle_highlight_hero.jpg',
                    'mediumUrl': '/bundle_highlight_hero.jpg',
                    'thumbnailUrl': '/bundle_highlight_hero.jpg',
                    'altText': 'AURAVIE Feminine Balance Pouch and Bottle Duo'
                }
            },
            {
                'mediaContentType': 'IMAGE',
                'previewImage': {
                    'url': '/bundle_highlight_hand.jpg',
                    'largeUrl': '/bundle_highlight_hand.jpg',
                    'mediumUrl': '/bundle_highlight_hand.jpg',
                    'thumbnailUrl': '/bundle_highlight_hand.jpg',
                    'altText': 'Taking Feminine Balance gummy from bottle'
                }
            },
            {
                'mediaContentType': 'IMAGE',
                'previewImage': {
                    'url': '/bundle_highlight_unboxing.jpg',
                    'largeUrl': '/bundle_highlight_unboxing.jpg',
                    'mediumUrl': '/bundle_highlight_unboxing.jpg',
                    'thumbnailUrl': '/bundle_highlight_unboxing.jpg',
                    'altText': 'AURAVIE Feminine Balance Welcome Routine Kit Unboxing'
                }
            },
            {
                'mediaContentType': 'IMAGE',
                'previewImage': {
                    'url': '/bundle_highlight_shelf.jpg',
                    'largeUrl': '/bundle_highlight_shelf.jpg',
                    'mediumUrl': '/bundle_highlight_shelf.jpg',
                    'thumbnailUrl': '/bundle_highlight_shelf.jpg',
                    'altText': 'AURAVIE Feminine Balance on wooden shelf'
                }
            }
        ]

        new_json = json.dumps(data, ensure_ascii=False)
        h = h[:m.start(1)] + new_json + h[m.end(1):]

    # 2. Update Gallery HTML
    gallery_pattern = r'<div class="media-gallery__MediaGrid-sc-6f04d1f7-0 gtovJd">.*?</div>(?=<div class="product-page-information)'
    new_gallery = '''<div class="media-gallery__MediaGrid-sc-6f04d1f7-0 gtovJd">
  <button aria-label="View larger image: AURAVIE Feminine Balance Gummies Pouch" class="media-gallery__LightboxButton-sc-6f04d1f7-1 jUmbnP">
    <img src="/auravie_pdp_pouch_rotates.gif" alt="AURAVIE Feminine Balance Gummies Pouch" class="lazy-media-item__Image-sc-274db5c5-1 cUBQxa" />
  </button>
  <button aria-label="View larger image: AURAVIE Feminine Balance Pouch and Bottle Duo" class="media-gallery__LightboxButton-sc-6f04d1f7-1 jUmbnP">
    <img src="/bundle_highlight_hero.jpg" alt="AURAVIE Feminine Balance Pouch and Bottle Duo" class="lazy-media-item__Image-sc-274db5c5-1 cUBQxa" />
  </button>
  <button aria-label="View larger image: Taking Feminine Balance gummy from bottle" class="media-gallery__LightboxButton-sc-6f04d1f7-1 jUmbnP">
    <img src="/bundle_highlight_hand.jpg" alt="Taking Feminine Balance gummy from bottle" class="lazy-media-item__Image-sc-274db5c5-1 cUBQxa" />
  </button>
  <button aria-label="View larger image: AURAVIE Feminine Balance Welcome Routine Kit Unboxing" class="media-gallery__LightboxButton-sc-6f04d1f7-1 jUmbnP">
    <img src="/bundle_highlight_unboxing.jpg" alt="AURAVIE Feminine Balance Welcome Routine Kit Unboxing" class="lazy-media-item__Image-sc-274db5c5-1 cUBQxa" />
  </button>
  <button aria-label="View larger image: AURAVIE Feminine Balance on wooden shelf" class="media-gallery__LightboxButton-sc-6f04d1f7-1 jUmbnP">
    <img src="/bundle_highlight_shelf.jpg" alt="AURAVIE Feminine Balance on wooden shelf" class="lazy-media-item__Image-sc-274db5c5-1 cUBQxa" />
  </button>
</div>'''

    h, count = re.subn(gallery_pattern, new_gallery, h, flags=re.DOTALL)
    print(f'Gallery replaced in {file_path}: count = {count}')

    # 3. Inject Professional Theme CSS (Clean Dark & Forest Green from Label)
    theme_style = '''<style id="auravie-pdp-theme">
  :root {
    --color-primary-seed-green: #162E25 !important;
    --color-primary-seed-green-70: #2C433B !important;
    --color-primary-seed-green-50: #556B64 !important;
    --text-primary: #162E25 !important;
    --text-secondary: #3D4A45 !important;
    --fill-brand: #162E25 !important;
    --actions-primary: #162E25 !important;
  }

  /* Replace Seed Logo with AURAVIE */
  .seed-logo {
    font-size: 0 !important;
    line-height: 1 !important;
    display: inline-flex !important;
    align-items: center !important;
    text-decoration: none !important;
  }
  .seed-logo::before {
    content: "Auravie" !important;
    font-family: 'Seed Sans', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important;
    letter-spacing: -0.02em !important;
    display: inline-block !important;
  }
  .seed-logo::after {
    content: "" !important;
    border-radius: 50% !important;
    display: inline-block !important;
    margin-left: 5px !important;
    margin-bottom: 2px !important;
  }

  /* Header Navbar Logo: exact size match to Seed, white on dark floating pill */
  .top-navigation-styled__NavContainer-sc-5e9dea1-1 .seed-logo::before,
  nav[aria-label="Main"] .seed-logo::before {
    font-size: 16px !important;
    font-weight: 400 !important;
    color: #FFFFFF !important;
  }
  .top-navigation-styled__NavContainer-sc-5e9dea1-1 .seed-logo::after,
  nav[aria-label="Main"] .seed-logo::after {
    width: 5px !important;
    height: 5px !important;
    background-color: #FFFFFF !important;
    margin-left: 4px !important;
    margin-bottom: 2px !important;
  }

  /* Footer Logo: 32px height, white on dark green footer */
  .footer-styled__FooterContent-sc-a27a28ac-4 .seed-logo::before,
  footer .seed-logo::before {
    font-size: 32px !important;
    font-weight: 350 !important;
    color: #FFFFFF !important;
  }
  .footer-styled__FooterContent-sc-a27a28ac-4 .seed-logo::after,
  footer .seed-logo::after {
    width: 8px !important;
    height: 8px !important;
    background-color: #FFFFFF !important;
    margin-left: 6px !important;
    margin-bottom: 3px !important;
  }

  /* Fix Footer Parallax / White Gap at Page Bottom */
  .footer-styled__FooterWrapper-sc-a27a28ac-1,
  .eBfhWb {
    margin-bottom: 0 !important;
  }
  .footer-styled__FooterFixedBottom-sc-a27a28ac-12,
  .cTsyep,
  #footer-fixed-bg {
    display: none !important;
  }
  footer,
  [role="contentinfo"] {
    background-color: #162E25 !important;
    margin-bottom: 0 !important;
    padding-bottom: 2rem !important;
  }
  .futLyW,
  #footer-content {
    background-color: #162E25 !important;
    margin-bottom: 0 !important;
  }

  /* Headings & Typography */
  h1, h2, h3, h4,
  .Typography__TypeHeadingPrimary-sc-6c831aba-1,
  .Typography__TypeHeadingSecondary-sc-6c831aba-2,
  .Typography__TypeHeadingTertiary-sc-6c831aba-3 {
    color: #162E25 !important;
    letter-spacing: -0.02em !important;
  }
  
  /* Body text readability */
  p,
  .Typography__TypeBody-sc-6c831aba-9,
  .Typography__TypeBodyLarge-sc-6c831aba-7 {
    color: #2D3330 !important;
  }

  /* Product Tag (FEMININE BALANCE®) */
  .product-page-information__PillWrapper-sc-c3625fe9-3,
  [class*="PillWrapper"] {
    background-color: #F6EAF0 !important;
    color: #B24A72 !important;
    border: 1px solid rgba(178, 74, 114, 0.25) !important;
    font-weight: 500 !important;
    letter-spacing: 0.05em !important;
  }

  /* Price tag & Bestseller badge */
  .product-page-information__Price-sc-c3625fe9-4 {
    color: #162E25 !important;
    font-weight: 500 !important;
  }
  .product-badge__StyledBadge-sc-bebf332d-0 {
    background-color: #F6EAF0 !important;
    color: #B24A72 !important;
    border: 1px solid rgba(178, 74, 114, 0.2) !important;
  }

  /* Primary CTA Button (Start Now / Add to Cart) */
  .cmPDFX, .styles__LinkWrapper-sc-a309a1f4-2.cmPDFX {
    background-color: #162E25 !important;
    color: #FFFFFF !important;
    font-weight: 450 !important;
    box-shadow: 0 4px 14px rgba(22, 46, 37, 0.25) !important;
    transition: all 0.25s ease-in-out !important;
  }
  .cmPDFX:hover, .styles__LinkWrapper-sc-a309a1f4-2.cmPDFX:hover {
    background-color: #B24A72 !important;
    transform: translateY(-1px) !important;
    box-shadow: 0 6px 18px rgba(178, 74, 114, 0.35) !important;
  }

  /* Main Hero Media Gallery Container */
  .gtovJd > .jUmbnP:first-of-type {
    background: radial-gradient(circle at 50% 50%, #FCF5F8 0%, #F5E5EC 100%) !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    border-radius: 2rem !important;
    overflow: hidden !important;
    border: 1px solid rgba(178, 74, 114, 0.15) !important;
    box-shadow: 0 10px 30px rgba(22, 46, 37, 0.05) !important;
    height: 40.5rem !important;
    max-height: 40.5rem !important;
  }

  /* Main GIF Image: Full framing, object-fit contain, no aggressive crop */
  .gtovJd > .jUmbnP:first-of-type img {
    object-fit: contain !important;
    width: 90% !important;
    height: 90% !important;
    margin: auto !important;
    max-height: 38rem !important;
    border-radius: 1.25rem !important;
    filter: drop-shadow(0 18px 28px rgba(22, 46, 37, 0.12)) !important;
  }

  /* Secondary Thumbnails */
  .gtovJd > .jUmbnP:not(:first-of-type) {
    border-radius: 1.25rem !important;
    border: 1px solid rgba(0, 0, 0, 0.08) !important;
    overflow: hidden !important;
    background-color: #F9F7F5 !important;
  }
  .gtovJd > .jUmbnP:not(:first-of-type) img {
    object-fit: cover !important;
    width: 100% !important;
    height: 100% !important;
    filter: none !important;
    transition: transform 0.3s ease !important;
  }
  .gtovJd > .jUmbnP:not(:first-of-type):hover img {
    transform: scale(1.03) !important;
  }

  /* -------------------------------------------------------------------------
     Comparison Chart Section (Custom Background & Alignment)
  ------------------------------------------------------------------------- */
  .product-compare__CompareWrapper-sc-ed2ca2f5-0,
  .gwoPhk {
    position: relative !important;
    background-color: #12241d !important;
    background-image: linear-gradient(
      to right,
      rgba(15, 33, 25, 0.75) 0%,
      rgba(15, 33, 25, 0.45) 45%,
      rgba(15, 33, 25, 0.80) 100%
    ), url('/compare_chart_bg.jpg') !important;
    background-size: cover !important;
    background-position: center !important;
    overflow: hidden !important;
  }

  .product-compare__CompareWrapper-sc-ed2ca2f5-0 .parallax-background__ParallaxWrapper-sc-36d9f0a8-0,
  .gwoPhk .bAsdHu {
    display: block !important;
    position: absolute !important;
    inset: 0 !important;
    z-index: 0 !important;
  }

  .gwoPhk .kfiMbO,
  .parallax-background__ParallaxImage-sc-36d9f0a8-1 {
    display: block !important;
    position: absolute !important;
    inset: 0 !important;
    width: 100% !important;
    height: 100% !important;
    object-fit: cover !important;
    object-position: center !important;
    filter: none !important;
    transform: scale(1.05) !important;
    opacity: 0.9 !important;
  }

  /* Vignette / contrast overlay so the white text and table remain perfectly legible */
  .gwoPhk .bAsdHu::after {
    content: '' !important;
    display: block !important;
    position: absolute !important;
    inset: 0 !important;
    background: linear-gradient(
      to right,
      rgba(15, 33, 25, 0.75) 0%,
      rgba(15, 33, 25, 0.45) 45%,
      rgba(15, 33, 25, 0.80) 100%
    ) !important;
    z-index: 1 !important;
    pointer-events: none !important;
  }

  .product-compare__CompareContents-sc-ed2ca2f5-1,
  .cRaHiZ {
    position: relative !important;
    z-index: 2 !important;
  }

  /* Left Heading: crisp white readability */
  .product-compare__CompareTitle-sc-ed2ca2f5-6,
  .kgQMkG,
  .gwoPhk h2,
  .product-compare__CompareWrapper-sc-ed2ca2f5-0 h2 {
    color: #FFFFFF !important;
    font-weight: 350 !important;
    letter-spacing: -0.03em !important;
    text-shadow: 0 1px 3px rgba(0, 0, 0, 0.25) !important;
  }

  /* Glassmorphism Table Container */
  .product-compare__CompareChart-sc-ed2ca2f5-2,
  .cIvXHb {
    background: rgba(255, 255, 255, 0.08) !important;
    border: 1px solid rgba(255, 255, 255, 0.16) !important;
    backdrop-filter: blur(24px) !important;
    -webkit-backdrop-filter: blur(24px) !important;
  }

  /* Row feature labels (left column) */
  .product-compare__CompareChartTitle-sc-ed2ca2f5-7,
  .jFvWrZ {
    color: #FFFFFF !important;
    font-size: 14.5px !important;
    font-weight: 350 !important;
    letter-spacing: -0.01em !important;
  }

  /* Right column competitor header ("Standard Probiotics") */
  .product-compare__CompareChartColumnTitle-sc-ed2ca2f5-4:not(.product-compare__CompareChartColumnTitleHighlighted-sc-ed2ca2f5-5),
  .ezDDGQ:not(.iiaLRD) {
    color: rgba(255, 255, 255, 0.85) !important;
    font-size: 15px !important;
    font-weight: 400 !important;
    text-align: center !important;
  }

  /* Right column competitor items ("Generic gut-only strains", etc.) */
  .product-compare__ChartItemText-sc-ed2ca2f5-9,
  .eATrZU {
    color: rgba(255, 255, 255, 0.75) !important;
    font-size: 13.5px !important;
    line-height: 1.35 !important;
    text-align: center !important;
  }

  /* Middle Column Header: Pill Badge (Right Arrow Fix) */
  .product-compare__CompareChartColumnTitleHighlighted-sc-ed2ca2f5-5,
  .iiaLRD {
    width: 10.5rem !important;
    min-width: 10.5rem !important;
    padding: 0 0.5rem !important;
    text-align: center !important;
    position: relative !important;
  }

  .product-compare__CompareChartColumnTitleHighlighted-sc-ed2ca2f5-5 span,
  .iiaLRD span {
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    white-space: nowrap !important;
    padding: 8px 16px !important;
    border-radius: 9999px !important;
    border: 1.5px solid rgba(255, 255, 255, 0.75) !important;
    background: rgba(255, 255, 255, 0.12) !important;
    backdrop-filter: blur(8px) !important;
    -webkit-backdrop-filter: blur(8px) !important;
    color: #FFFFFF !important;
    font-size: 13.5px !important;
    font-weight: 450 !important;
    letter-spacing: 0.01em !important;
    line-height: 1 !important;
    box-sizing: border-box !important;
  }

  /* Column Highlight Background */
  .product-compare__CompareChartColumnTitleHighlighted-sc-ed2ca2f5-5::before,
  .iiaLRD::before {
    content: '' !important;
    display: block !important;
    position: absolute !important;
    top: 1rem !important;
    bottom: 1rem !important;
    left: 50% !important;
    transform: translateX(-50%) !important;
    width: 10.5rem !important;
    min-width: 10.5rem !important;
    border-radius: 1.25rem !important;
    background-color: rgba(255, 255, 255, 0.08) !important;
    border: 1px solid rgba(255, 255, 255, 0.12) !important;
    z-index: -1 !important;
    opacity: 1 !important;
  }
  @media (min-width: 60em) {
    .product-compare__CompareChartColumnTitleHighlighted-sc-ed2ca2f5-5::before,
    .iiaLRD::before {
      width: 10.5rem !important;
      left: 50% !important;
      transform: translateX(-50%) !important;
    }
  }

  /* Comparison Checkmark Dots: Bright White Glow */
  .product-compare__CompareChartDot-sc-ed2ca2f5-8.checked::before,
  .jmqIEW.checked::before {
    background-color: #FFFFFF !important;
    border-color: #FFFFFF !important;
    box-shadow: 0 0 10px rgba(255, 255, 255, 0.6) !important;
  }
</style>'''

    if '<style id="auravie-pdp-theme">' in h:
        h = re.sub(r'<style id="auravie-pdp-theme">.*?</style>', theme_style, h, flags=re.DOTALL)
    else:
        h = h.replace('</head>', f'{theme_style}\n</head>')

    with open(file_path, 'w', encoding='utf-8') as f:
        f.write(h)
    print(f'Saved updated {file_path}')

if __name__ == '__main__':
    apply_pdp_visuals('C:/Users/Gabriel/seed-clone/daily-synbiotic.html')
    apply_pdp_visuals('C:/Users/Gabriel/seed-clone-auravie/daily-synbiotic.html')
