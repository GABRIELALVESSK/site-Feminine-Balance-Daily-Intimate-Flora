import re

white_css = """<style id="essentials-white-text">
  [class*="product-essentials__EssentialsBanner"] h2,
  [class*="product-essentials__EssentialsBanner"] p,
  [class*="product-essentials-cards__PropositionTitle"],
  [class*="product-essentials-cards__PropositionContent"],
  .fBiEpM,
  .LgXbY,
  .cmTghQ,
  .igcAZD {
    color: #ffffff !important;
    text-shadow: 0 1px 10px rgba(0, 0, 0, 0.35) !important;
  }

  [class*="essentials-nutrients-delivery__NutrientDelivery"],
  [class*="essentials-nutrients-delivery__NutrientDelivery"] h2,
  [class*="essentials-nutrients-delivery__NutrientDelivery"] h3,
  [class*="essentials-nutrients-delivery__NutrientDelivery"] p,
  [class*="essentials-nutrients-delivery__NutrientDelivery"] span,
  [class*="essentials-nutrients-delivery__NutrientDeliveryTitle"],
  [class*="essentials-nutrients-delivery__NutrientDeliveryContent"],
  [class*="essentials-nutrients-delivery__PillTitle"],
  [class*="essentials-nutrients-delivery__PillContent"] {
    color: #ffffff !important;
  }
</style>"""

for p in ['C:/Users/Gabriel/seed-clone/daily-synbiotic.html', 'C:/Users/Gabriel/seed-clone-auravie/daily-synbiotic.html']:
    t = open(p, encoding='utf-8').read()
    t = re.sub(r'<style id="essentials-white-text">[\s\S]*?</style>', '', t)
    t = t.replace('</head>', white_css + '</head>', 1)
    with open(p, 'w', encoding='utf-8') as f:
        f.write(t)
    print("Updated white text in:", p)
