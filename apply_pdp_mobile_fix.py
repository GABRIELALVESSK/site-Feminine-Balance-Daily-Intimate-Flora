import re

FILES = [
    'C:/Users/Gabriel/seed-clone/daily-synbiotic.html',
    'C:/Users/Gabriel/seed-clone-auravie/daily-synbiotic.html',
]

BLOCK = """
<style id="mobile-pdp-gallery-fix">
  /* ===================================================================
     MOBILE PDP GALLERY (MATCHING SEED EXACT MOBILE EXPERIENCE)
     - Width: 84vw per card (next card peeks ~14vw on the right edge)
     - Height: 68vw / max 280px (matches Seed 16.5625rem proportions)
     - Smooth touch-swipe with scroll-snap
     - Visible progress indicator with left/right navigation arrows
     =================================================================== */

  @media (max-width: 59.9375em) {
    /* 1. Carousel Container */
    .media-gallery__MediaGrid-sc-6f04d1f7-0,
    .gtovJd {
      display: flex !important;
      flex-direction: row !important;
      flex-wrap: nowrap !important;
      width: 100% !important;
      max-width: 100% !important;
      overflow-x: auto !important;
      overflow-y: hidden !important;
      scroll-snap-type: x mandatory !important;
      -webkit-overflow-scrolling: touch !important;
      touch-action: pan-x !important;
      gap: 12px !important;
      column-gap: 12px !important;
      padding: 0 0 6px 0 !important;
      margin: 0 0 2px 0 !important;
      scrollbar-width: none !important;
      -ms-overflow-style: none !important;
    }
    .media-gallery__MediaGrid-sc-6f04d1f7-0::-webkit-scrollbar,
    .gtovJd::-webkit-scrollbar {
      display: none !important;
    }

    /* 2. All Cards in Gallery */
    .media-gallery__MediaGrid-sc-6f04d1f7-0 > *,
    .media-gallery__LightboxButton-sc-6f04d1f7-1,
    .gtovJd > .jUmbnP {
      flex: 0 0 84vw !important;
      width: 84vw !important;
      min-width: 84vw !important;
      max-width: 84vw !important;
      height: 68vw !important;
      max-height: 290px !important;
      min-height: 220px !important;
      scroll-snap-align: start !important;
      scroll-snap-stop: normal !important;
      border-radius: 1.25rem !important;
      overflow: hidden !important;
      box-sizing: border-box !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      margin: 0 !important;
      padding: 0 !important;
      position: relative !important;
      cursor: pointer !important;
    }

    /* First card: soft pink radial gradient with contained image */
    .gtovJd > .jUmbnP:first-of-type,
    .media-gallery__MediaGrid-sc-6f04d1f7-0 > button:first-of-type,
    .media-gallery__MediaGrid-sc-6f04d1f7-0 > *:first-child {
      background: radial-gradient(circle at 50% 50%, #FCF5F8 0%, #F5E5EC 100%) !important;
      border: 1px solid rgba(178, 74, 114, 0.15) !important;
      box-shadow: 0 8px 24px rgba(22, 46, 37, 0.06) !important;
      height: 68vw !important;
      max-height: 290px !important;
      min-height: 220px !important;
      border-radius: 1.25rem !important;
    }
    .gtovJd > .jUmbnP:first-of-type img,
    .media-gallery__MediaGrid-sc-6f04d1f7-0 > button:first-of-type img,
    .media-gallery__MediaGrid-sc-6f04d1f7-0 > *:first-child img {
      object-fit: contain !important;
      width: 92% !important;
      height: 92% !important;
      max-height: 92% !important;
      margin: auto !important;
      border-radius: 1rem !important;
      filter: drop-shadow(0 10px 20px rgba(22, 46, 37, 0.10)) !important;
    }

    /* Subsequent cards: clean cream background with covered or contained image */
    .gtovJd > .jUmbnP:not(:first-of-type),
    .media-gallery__MediaGrid-sc-6f04d1f7-0 > button:not(:first-of-type) {
      background-color: #F9F7F5 !important;
      border: 1px solid rgba(0, 0, 0, 0.08) !important;
      box-shadow: 0 8px 24px rgba(22, 46, 37, 0.04) !important;
      height: 68vw !important;
      max-height: 290px !important;
      min-height: 220px !important;
      border-radius: 1.25rem !important;
    }
    .gtovJd > .jUmbnP:not(:first-of-type) img,
    .media-gallery__MediaGrid-sc-6f04d1f7-0 > button:not(:first-of-type) img {
      object-fit: cover !important;
      width: 100% !important;
      height: 100% !important;
      border-radius: 1.25rem !important;
    }

    /* Keep the whole PDP inside the viewport */
    .buybox__SrpHero-sc-215435d0-3,
    .buybox__Srp0Container-sc-215435d0-0 {
      max-width: 100% !important;
      overflow-x: hidden !important;
    }

    /* 3. Mobile Gallery Navigation Slider Controls (Matching Seed Attachment 1) */
    .pdp-mobile-gallery-controls {
      display: flex !important;
      align-items: center !important;
      justify-content: space-between !important;
      width: 84vw !important;
      max-width: 84vw !important;
      margin: 8px 0 16px 0 !important;
      padding: 0 2px !important;
      user-select: none !important;
      box-sizing: border-box !important;
    }
    .pdp-gallery-arrow {
      background: transparent !important;
      border: none !important;
      padding: 4px 6px !important;
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
      cursor: pointer !important;
      color: #71717A !important;
      transition: color 0.15s ease, opacity 0.15s ease !important;
      line-height: 1 !important;
    }
    .pdp-gallery-arrow:active {
      color: #18181B !important;
      transform: scale(0.92) !important;
    }
    .pdp-gallery-arrow:disabled {
      opacity: 0.25 !important;
      cursor: default !important;
    }
    .pdp-gallery-track {
      flex: 1 !important;
      margin: 0 10px !important;
      height: 4px !important;
      background: rgba(22, 46, 37, 0.12) !important;
      border-radius: 9999px !important;
      position: relative !important;
      overflow: hidden !important;
    }
    .pdp-gallery-thumb {
      position: absolute !important;
      top: 0 !important;
      bottom: 0 !important;
      left: 0 !important;
      width: 25% !important;
      background: #71717A !important;
      border-radius: 9999px !important;
      transition: transform 0.1s linear, width 0.1s linear !important;
      will-change: transform;
    }
  }

  @media (min-width: 60em) {
    .pdp-mobile-gallery-controls {
      display: none !important;
    }
  }
</style>

<script id="mobile-pdp-gallery-script">
(function() {
  function initGallery() {
    const grid = document.querySelector('.media-gallery__MediaGrid-sc-6f04d1f7-0') || document.querySelector('.gtovJd');
    if (!grid) return;

    let controls = document.getElementById('pdp-gallery-controls');
    if (!controls) {
      controls = document.createElement('div');
      controls.id = 'pdp-gallery-controls';
      controls.className = 'pdp-mobile-gallery-controls';
      controls.innerHTML = `
        <button type="button" class="pdp-gallery-arrow" id="pdp-gallery-prev" aria-label="Previous photo">
          <svg width="7" height="10" viewBox="0 0 7 10" fill="none"><path d="M6 1L1.5 5L6 9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
        <div class="pdp-gallery-track">
          <div class="pdp-gallery-thumb" id="pdp-gallery-thumb"></div>
        </div>
        <button type="button" class="pdp-gallery-arrow" id="pdp-gallery-next" aria-label="Next photo">
          <svg width="7" height="10" viewBox="0 0 7 10" fill="none"><path d="M1 1L5.5 5L1 9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
      `;
      if (grid.nextSibling) {
        grid.parentNode.insertBefore(controls, grid.nextSibling);
      } else {
        grid.parentNode.appendChild(controls);
      }
    }

    const prevBtn = document.getElementById('pdp-gallery-prev');
    const nextBtn = document.getElementById('pdp-gallery-next');
    const thumb = document.getElementById('pdp-gallery-thumb');

    function updateControls() {
      if (!grid || !thumb) return;
      const count = grid.children.length;
      if (count <= 1) {
        if (controls) controls.style.display = 'none';
        return;
      }
      if (controls && window.innerWidth <= 959) {
        controls.style.display = 'flex';
      }
      
      const thumbPct = Math.max(15, Math.min(60, (1 / count) * 100));
      thumb.style.width = thumbPct + '%';

      const maxScroll = grid.scrollWidth - grid.clientWidth;
      if (maxScroll > 0) {
        const progress = Math.max(0, Math.min(1, grid.scrollLeft / maxScroll));
        const maxTranslate = (100 - thumbPct);
        thumb.style.transform = `translateX(${(progress * maxTranslate * (100 / thumbPct))}%)`;
      } else {
        thumb.style.transform = 'translateX(0%)';
      }

      if (prevBtn) prevBtn.disabled = grid.scrollLeft <= 5;
      if (nextBtn) nextBtn.disabled = maxScroll > 0 && (grid.scrollLeft >= maxScroll - 5);
    }

    grid.addEventListener('scroll', updateControls, { passive: true });
    window.addEventListener('resize', updateControls);

    function getStep() {
      const firstBtn = grid.querySelector('button') || grid.firstElementChild;
      return (firstBtn ? firstBtn.offsetWidth : grid.clientWidth * 0.84) + 12;
    }

    if (prevBtn) {
      prevBtn.onclick = function(e) {
        e.preventDefault();
        grid.scrollBy({ left: -getStep(), behavior: 'smooth' });
      };
    }
    if (nextBtn) {
      nextBtn.onclick = function(e) {
        e.preventDefault();
        grid.scrollBy({ left: getStep(), behavior: 'smooth' });
      };
    }

    // Touch & Mouse drag support
    let isDown = false;
    let startX = 0;
    let scrollStart = 0;
    grid.addEventListener('mousedown', (e) => {
      isDown = true;
      startX = e.pageX - grid.offsetLeft;
      scrollStart = grid.scrollLeft;
    });
    window.addEventListener('mouseup', () => { isDown = false; });
    grid.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - grid.offsetLeft;
      const walk = (x - startX) * 1.4;
      grid.scrollLeft = scrollStart - walk;
    });

    updateControls();
    setTimeout(updateControls, 150);
    setTimeout(updateControls, 600);
    setTimeout(updateControls, 1500);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGallery);
  } else {
    initGallery();
  }
  window.addEventListener('load', initGallery);
})();
</script>
"""

for path in FILES:
    with open(path, encoding='utf-8') as f:
        h = f.read()
    if 'id="mobile-pdp-gallery-fix"' in h:
        pattern = r'<style id="mobile-pdp-gallery-fix">.*?</style>(?:\s*<script id="mobile-pdp-gallery-script">.*?</script>)?'
        h = re.sub(pattern, BLOCK, h, flags=re.DOTALL)
        print('updated:', path)
    elif '</head>' in h:
        h = h.replace('</head>', BLOCK + '</head>', 1)
        print('injected:', path)
    with open(path, 'w', encoding='utf-8') as f:
        f.write(h)

print('apply_pdp_mobile_fix.py updated successfully')
