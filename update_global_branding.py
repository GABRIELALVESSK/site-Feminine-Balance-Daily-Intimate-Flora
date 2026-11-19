import os, re

def update_home_and_all():
    files = [
        'C:/Users/Gabriel/seed-clone/index.html',
        'C:/Users/Gabriel/seed-clone-auravie/index.html'
    ]

    style_block = '''<style id="auravie-global-branding">
  /* Global Brand Logo (Header & Footer) */
  .seed-logo {
    font-family: 'Seed Sans', -apple-system, BlinkMacSystemFont, sans-serif !important;
    font-size: 0 !important;
    line-height: 1 !important;
    letter-spacing: -0.03em !important;
    display: inline-flex !important;
    align-items: center !important;
    text-decoration: none !important;
  }
  .seed-logo::before {
    content: "AURAVIE" !important;
    font-size: 24px !important;
    font-weight: 450 !important;
    letter-spacing: -0.03em !important;
  }
  .seed-logo::after {
    content: "" !important;
    width: 7px !important;
    height: 7px !important;
    background-color: #B24A72 !important;
    border-radius: 50% !important;
    display: inline-block !important;
    margin-left: 5px !important;
    margin-bottom: 2px !important;
  }
  .top-navigation-styled__NavContainer-sc-5e9dea1-1 .seed-logo::before {
    color: #162E25 !important;
  }
  .footer-styled__FooterContent-sc-a27a28ac-4 .seed-logo::before {
    color: #FFFFFF !important;
  }

  /* Footer Subhead: High Contrast White & Crisp Typography */
  .footer-styled__FooterSubhead-sc-a27a28ac-6,
  p[class*="FooterSubhead"] {
    color: #FFFFFF !important;
    font-feature-settings: normal !important;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important;
    font-weight: 350 !important;
    font-size: 22px !important;
    line-height: 1.4 !important;
    letter-spacing: -0.01em !important;
    text-shadow: none !important;
    -webkit-text-stroke: 0 !important;
    opacity: 0.95 !important;
  }
  .footer-styled__FooterSubhead-sc-a27a28ac-6 svg,
  p[class*="FooterSubhead"] svg {
    display: none !important;
  }
</style>'''

    for p in files:
        if not os.path.exists(p):
            continue
        with open(p, 'r', encoding='utf-8') as f:
            h = f.read()

        if '<style id="auravie-global-branding">' in h:
            h = re.sub(r'<style id="auravie-global-branding">.*?</style>', style_block, h, flags=re.DOTALL)
        else:
            h = h.replace('</head>', f'{style_block}\n</head>')

        with open(p, 'w', encoding='utf-8') as f:
            f.write(h)
        print("Updated global branding in:", p)

    # Also update React chunk 2e_sqwxykiy09.js so hydration doesn't output Seed
    chunks = [
        'C:/Users/Gabriel/seed-clone/_next/static/chunks/2e_sqwxykiy09.js',
        'C:/Users/Gabriel/seed-clone-auravie/_next/static/chunks/2e_sqwxykiy09.js'
    ]
    for cpath in chunks:
        if not os.path.exists(cpath):
            continue
        with open(cpath, 'r', encoding='utf-8', errors='ignore') as f:
            c = f.read()

        c = c.replace('children:["[logo]"', 'children:["AURAVIE"')
        with open(cpath, 'w', encoding='utf-8') as f:
            f.write(c)
        print("Updated chunk logo in:", cpath)

if __name__ == '__main__':
    update_home_and_all()
