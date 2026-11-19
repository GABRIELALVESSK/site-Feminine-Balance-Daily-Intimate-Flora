import asyncio, json, subprocess, time, urllib.request, sys
import websockets

CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
PORT = 9336
URL = sys.argv[1]
WIDTHS = [int(x) for x in sys.argv[2].split(',')]

JS = r"""
(() => {
  const win = window.innerWidth;
  const docW = document.documentElement.scrollWidth;
  const bodyW = document.body.scrollWidth;
  const over = [];
  document.querySelectorAll('body *').forEach(el => {
    const r = el.getBoundingClientRect();
    if (r.right > win + 4 && r.width > 60) {
      over.push({
        tag: el.tagName,
        cls: (el.className||'').toString().slice(0,70),
        w: Math.round(r.width),
        left: Math.round(r.left),
        right: Math.round(r.right),
        minW: getComputedStyle(el).minWidth,
        pos: getComputedStyle(el).position,
        depth: (()=>{let d=0,p=el;while(p=p.parentElement)d++;return d;})()
      });
    }
  });
  over.sort((a,b)=>a.depth-b.depth);
  // hero container diagnostics
  const hero = document.querySelector('[class*="home__Hero"], section[class*="Hero"], div[class*="HeroSection"]');
  const heroInfo = hero ? {cls: hero.className.toString().slice(0,70), w: Math.round(hero.getBoundingClientRect().width)} : null;
  return JSON.stringify({win, docW, bodyW, over: over.slice(0,12), heroInfo});
})()
"""

async def main():
    proc = subprocess.Popen([CHROME, '--headless=new', '--disable-gpu', f'--remote-debugging-port={PORT}',
                             '--user-data-dir=C:/Users/Gabriel/AppData/Local/Temp/chrome-cdp-probe2', 'about:blank'])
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
            for w in WIDTHS:
                await send('Emulation.setDeviceMetricsOverride', {'width': w, 'height': 900, 'deviceScaleFactor': 1, 'mobile': False})
                await send('Emulation.setUserAgentOverride', {'userAgent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36'})
                await send('Page.navigate', {'url': URL})
                await asyncio.sleep(3)
                r = await send('Runtime.evaluate', {'expression': JS, 'returnByValue': True})
                v = json.loads(r['result']['result']['value'])
                print(f"=== win={v['win']} docW={v['docW']} bodyW={v['bodyW']} hero={v['heroInfo']}")
                for it in v['over']:
                    print('   ', it)
    finally:
        proc.terminate()

asyncio.run(main())
