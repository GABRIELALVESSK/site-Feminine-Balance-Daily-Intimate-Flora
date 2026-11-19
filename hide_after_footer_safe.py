import re

safe_script = """<script id="hide-after-footer-safe">
(function() {
  function hideAfterFooter() {
    var f = document.querySelector('footer[role="contentinfo"], footer');
    if (!f) return;
    var candidates = document.querySelectorAll('section, main, footer');
    for (var i = 0; i < candidates.length; i++) {
      var el = candidates[i];
      if (el === f || f.contains(el) || el.contains(f)) continue;
      if (f.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING) {
        el.style.setProperty('display', 'none', 'important');
      }
    }
  }
  if (document.readyState !== 'loading') hideAfterFooter();
  document.addEventListener('DOMContentLoaded', hideAfterFooter);
  window.addEventListener('load', hideAfterFooter);
  setTimeout(hideAfterFooter, 200);
  setTimeout(hideAfterFooter, 800);
  setTimeout(hideAfterFooter, 2000);
  setTimeout(hideAfterFooter, 4000);
})();
</script>"""

for path in ['C:/Users/Gabriel/seed-clone/index.html', 'C:/Users/Gabriel/seed-clone-auravie/index.html']:
    t = open(path, encoding='utf-8').read()
    t = re.sub(r'<script id="hide-after-footer-safe">[\s\S]*?</script>', '', t)
    t = t.replace('</body>', safe_script + '</body>', 1)
    with open(path, 'w', encoding='utf-8') as f:
        f.write(t)
    print("Injected #hide-after-footer-safe in:", path)
