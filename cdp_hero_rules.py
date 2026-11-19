import asyncio, json, subprocess, time, urllib.request, sys
import websockets

CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
PORT = 9338
URL = sys.argv[1]
W = int(sys.argv[2]) if len(sys.argv) > 2 else 527
MOBILE = (sys.argv[3] == 'mobile') if len(sys.argv) > 3 else False

JS = r"""
(() => {
  const hero = document.querySelector('[class*="HeroSwiperContainer"]');
  const out = {inline: hero.getAttribute('style'), rules: [], swiperInline: null, cssVars: {}};
  const inner = hero.firstElementChild;
  out.swiperInline = inner ? (inner.getAttribute('style') || '') : null;

  // collect all CSS rules whose selector mentions the hero class
  for (const sheet of document.styleSheets) {
    let rules;
    try { rules = sheet.cssRules; } catch(e) { continue; }
    if (!rules) continue;
    const walk = (rs, media) => {
      for (const r of rs) {
        if (r.cssRules) { walk(r.cssRules, (r.conditionText || media || '')); continue; }
        if (!r.selectorText) continue;
        if (/HeroSwiperContainer/.test(r.selectorText)) {
          const decls = {};
          for (const p of r.style) { if (/width|max-|min-|padding|margin|grid/.test(p)) decls[p] = r.style.getPropertyValue(p); }
          if (Object.keys(decls).length) out.rules.push({sel: r.selectorText.slice(0,120), media, decls});
        }
      }
    };
    walk(rules, '');
  }
  // computed css custom properties on hero
  const cs = getComputedStyle(hero);
  for (const name of ['--grid-col-width','--grid-gutter','--page-padding','--container-width']) {
    out.cssVars[name] = cs.getPropertyValue(name);
  }
  out.heroW = Math.round(hero.getBoundingClientRect().width);
  out.win = window.innerWidth;
  return JSON.stringify(out, null, 1);
})()
"""

async def main():
    proc = subprocess.Popen([CHROME, '--headless=new', '--disable-gpu', f'--remote-debugging-port={PORT}',
                             '--user-data-dir=C:/Users/Gabriel/AppData/Local/Temp/chrome-cdp-rules', 'about:blank'])
    try:
        page = None
        for _ in range(40):
            time.sleep(0.25)
            try:
                tabs = json.loads(urllib.request.urlopen(f'http://127.0.0.1:{PORT}/json').read().decode())
                p = [t for t in tabs if t.get('type') == 'page']
                if p: page = p; break
            except Exception: continue
        async with websockets.connect(page[0]['webSocketDebuggerUrl'], max_size=None) as ws:
            mid = [0]
            async def send(method, params=None):
                mid[0] += 1
                await ws.send(json.dumps({'id': mid[0], 'method': method, 'params': params or {}}))
                while True:
                    msg = json.loads(await ws.recv())
                    if msg.get('id') == mid[0]: return msg
            await send('Page.enable')
            await send('Emulation.setDeviceMetricsOverride', {'width': W, 'height': 900, 'deviceScaleFactor': 1, 'mobile': MOBILE})
            await send('Emulation.setUserAgentOverride', {'userAgent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36'})
            await send('Page.navigate', {'url': URL})
            await asyncio.sleep(3)
            r = await send('Runtime.evaluate', {'expression': JS, 'returnByValue': True})
            print(r['result']['result'].get('value'))
    finally:
        proc.terminate()

asyncio.run(main())
