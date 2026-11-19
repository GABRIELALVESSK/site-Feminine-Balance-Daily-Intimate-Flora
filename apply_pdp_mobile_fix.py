import re

FILES = [
    'C:/Users/Gabriel/seed-clone/daily-synbiotic.html',
    'C:/Users/Gabriel/seed-clone-auravie/daily-synbiotic.html',
]

BLOCK = """
<style id="mobile-pdp-gallery-fix">
  /* -------------------------------------------------------------------
     MOBILE FIX (PDP): the cloned media gallery renders as a desktop
     flex strip (350px cards) so on narrow screens the hero keeps a big
     white gutter and the following cards are clipped. Turn it into a
     swipeable 1-up carousel below the desktop breakpoint.
     ------------------------------------------------------------------- */
  @media (max-width: 59.9375em) {
    .media-gallery__MediaGrid-sc-6f04d1f7-0 {
      display: flex !important;
      flex-wrap: nowrap !important;
      width: 100% !important;
      max-width: 100% !important;
      overflow-x: auto !important;
      overflow-y: hidden !important;
      scroll-snap-type: x mandatory;
      -webkit-overflow-scrolling: touch;
      gap: 10px !important;
      padding: 0 !important;
      scrollbar-width: none;
    }
    .media-gallery__MediaGrid-sc-6f04d1f7-0::-webkit-scrollbar { display: none; }

    .media-gallery__MediaGrid-sc-6f04d1f7-0 > *,
    .media-gallery__LightboxButton-sc-6f04d1f7-1 {
      flex: 0 0 100% !important;
      width: 100% !important;
      max-width: 100% !important;
      scroll-snap-align: center;
    }

    .media-gallery__LightboxButton-sc-6f04d1f7-1 img,
    .media-gallery__MediaGrid-sc-6f04d1f7-0 img {
      width: 100% !important;
      height: auto !important;
      max-height: 70vh !important;
      object-fit: contain !important;
      border-radius: 18px !important;
    }

    /* keep the whole PDP inside the viewport */
    .buybox__SrpHero-sc-215435d0-3,
    .buybox__Srp0Container-sc-215435d0-0 {
      max-width: 100% !important;
      overflow-x: hidden !important;
    }
  }
</style>
"""

for path in FILES:
    with open(path, encoding='utf-8') as f:
        h = f.read()
    if 'id="mobile-pdp-gallery-fix"' in h:
        print('already present:', path)
        continue
    if '</head>' not in h:
        print('NO </head>:', path); continue
    h = h.replace('</head>', BLOCK + '</head>', 1)
    with open(path, 'w', encoding='utf-8') as f:
        f.write(h)
    print('injected:', path)
