css_rule = """
  /* Hide ViaCapSection (the section with the two nested gummies) */
  section.via-cap-styled__ViaCapSection-sc-d417921c-0,
  .gPKEMX {
    display: none !important;
  }
"""

for path in ['C:/Users/Gabriel/seed-clone/index.html', 'C:/Users/Gabriel/seed-clone-auravie/index.html']:
    t = open(path, encoding='utf-8').read()
    if css_rule in t:
        t = t.replace(css_rule, '', 1)
        with open(path, 'w', encoding='utf-8') as f:
            f.write(t)
        print("Undid hide_viacap in:", path)
