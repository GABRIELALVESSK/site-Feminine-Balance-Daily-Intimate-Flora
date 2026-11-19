FILES = [
    'C:/Users/Gabriel/seed-clone/daily-synbiotic.html',
    'C:/Users/Gabriel/seed-clone-auravie/daily-synbiotic.html',
]

BLOCK = """
<script id="footer-dedupe">
  /* The PDP hydrates a second <footer role="contentinfo"> into the body,
     duplicating the whole footer (same #footer-content). Keep exactly one. */
  (function () {
    function dedupe() {
      var list = document.querySelectorAll('footer[role="contentinfo"]');
      if (list.length < 2) return;
      var keep = list[list.length - 1];
      for (var i = 0; i < list.length - 1; i++) {
        if (list[i] !== keep && list[i].parentNode) list[i].parentNode.removeChild(list[i]);
      }
    }
    dedupe();
    document.addEventListener('DOMContentLoaded', dedupe);
    window.addEventListener('load', dedupe);
    [300, 800, 1500, 3000].forEach(function (t) { setTimeout(dedupe, t); });
    try {
      new MutationObserver(dedupe).observe(document.documentElement, { childList: true, subtree: true });
    } catch (e) {}
  })();
</script>
"""

for path in FILES:
    with open(path, encoding='utf-8') as f:
        h = f.read()
    if 'id="footer-dedupe"' in h:
        print('already present:', path); continue
    if '</body>' not in h:
        print('NO </body>:', path); continue
    h = h.replace('</body>', BLOCK + '</body>', 1)
    with open(path, 'w', encoding='utf-8') as f:
        f.write(h)
    print('injected:', path)
