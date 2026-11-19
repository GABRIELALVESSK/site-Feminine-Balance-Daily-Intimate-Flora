import asyncio, json, subprocess, time, urllib.request, sys
import websockets

CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
PORT = 9335
URL = sys.argv[1]

JS = r"""
(() => {
  const win = window.innerWidth;
  const docW = document.documentElement.scrollWidth;
  const over = [];
  document.querySelectorAll('body *').forEach(el => {
    const r = el.getBoundingClientRect();
    if (r.right > win + 8 && r.width > 40) {
      const cs = getComputedStyle(el);
      // skip if ancestor is a scroll container (carousel)
      let p = el.parentElement, scrollAncestor = false;
      while (p) {
        const pcs = getComputedStyle(p);
        if (pcs.overflowX === 'auto' || pcs.overflowX === 'scroll' || pcs.overflowX === 'hidden' && p.className && /[Ss]croller|[Ss]wiper|[Cc]arousel/.test(p.className)) { scrollAncestor = true; break; }
        p = p.parentElement;
      }
      if (scrollAncestor) return;
      over.push({tag: el.tagName, cls: (el.className||'').toString().slice(0,60), w: Math.round(r.width), right: Math.round(r.right), minW: cs.minWidth, pos: cs.position});
    }
  });
  return JSON.stringify({win, docW, count: over.length, items: over.slice(0,8)});
})()
"""

async def probe(ws, w, h, mobile):
    mid = [0]
    async def send(method, params=None):
        mid[0] += 1
        await ws.send(json.dumps({'id': mid[0], 'method': method, 'params': params or {}}))
        while True:
            msg = json.loads(await ws.recv())
            if msg.get('id') == mid[0]:
                return msg
    await send('Emulation.setDeviceMetricsOverride', {'width': w, 'height': h, 'deviceScaleFactor': 1, 'mobile': mobile})
    if mobile:
        await send('Emulation.setUserAgentOverride', {'userAgent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'})
    else:
        await send('Emulation.setUserAgentOverride', {'userAgent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36'})
    await send('Page.navigate', {'url': URL})
    await asyncio.sleep(3)
    r = await send('Runtime.evaluate', {'expression': JS, 'returnByValue': True})
    return r['result']['result'].get('value')

async def main():
    proc = subprocess.Popen([CHROME, '--headless=new', '--disable-gpu', f'--remote-debugging-port={PORT}',
                             '--user-data-dir=C:/Users/Gabriel/AppData/Local/Temp/chrome-cdp-probe', 'about:blank'])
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
            await ws.send(json.dumps({'id': 999, 'method': 'Page.enable'}))
            for (w, h, mobile) in [(320,700,True),(360,780,True),(375,812,True),(390,844,True),(412,915,True),(430,932,True),(600,900,False),(768,1024,False),(900,800,False)]:
                out = await probe(ws, w, h, mobile)
                d = json.loads(out)
                print(f"--- win={d['win']} docW={d['docW']} mobile={mobile} over={d['count']}")
                for it in d['items']:
                    print('   ', it)
    finally:
        proc.terminate()

asyncio.run(main())
