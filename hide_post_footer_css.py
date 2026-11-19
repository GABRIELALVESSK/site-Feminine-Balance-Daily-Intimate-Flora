css_rule = """
  /* Hide any duplicate sections rendered after the footer without touching Next.js scripts */
  footer[role="contentinfo"] ~ * {
    display: none !important;
  }
"""

for path in ['C:/Users/Gabriel/seed-clone/index.html', 'C:/Users/Gabriel/seed-clone-auravie/index.html']:
    t = open(path, encoding='utf-8').read()
    if 'footer[role="contentinfo"] ~ *' not in t:
        t = t.replace('</style>', css_rule + '</style>', 1)
        with open(path, 'w', encoding='utf-8') as f:
            f.write(t)
        print("Added CSS-only post-footer hide rule in:", path)
