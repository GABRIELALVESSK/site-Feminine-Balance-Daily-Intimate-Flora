import asyncio, json, subprocess, time, urllib.request, sys
import websockets

CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
PORT = 9337
URL = sys.argv[1]
W = int(sys.argv[2]) if len(sys.argv) > 2 else 527
MOBILE = (sys.argv[3] == 'mobile') if len(sys.argv) > 3 else False

JS = r"""
(() => {
  const hero = document.querySelector('[class*="HeroSwiperContainer"]');
  if (!hero) return JSON.stringify({error:'hero not found'});
  const chain = [];
  let el = hero;
  while (el && el !== document.documentElement) {
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    chain.push({
      tag: el.tagName,
      cls: (el.className||'').toString().slice(0,60),
      w: Math.round(r.width),
      cw: cs.width, maxW: cs.maxWidth, minW: cs.minWidth,
      display: cs.display, flex: cs.flex, gridCols: cs.gridTemplateColumns,
      padding: cs.padding, margin: cs.margin, overflow: cs.overflowX
    });
    el = el.parentElement;
  }
  // also inner slide
  const inner = hero.firstElementChild;
  const innerInfo = inner ? (()=>{const r=inner.getBoundingClientRect();const cs=getComputedStyle(inner);return {tag:inner.tagName, cls:(inner.className||'').toString().slice(0,60), w:Math.round(r.width), cw:cs.width, maxW:cs.maxWidth};})() : null;
  return JSON.stringify({win: window.innerWidth, chain, innerInfo}, null, 1);
})()
"""

async def main():
    proc = subprocess.Popen([CHROME, '--headless=new', '--disable-gpu', f'--remote-debugging-port={PORT}',
                             '--user-data-dir=C:/Users/Gabriel/AppData/Local/Temp/chrome-cdp-chain', 'about:blank'])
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
            if MOBILE:
                await send('Emulation.setUserAgentOverride', {'userAgent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'})
            else:
                await send('Emulation.setUserAgentOverride', {'userAgent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36'})
            await send('Page.navigate', {'url': URL})
            await asyncio.sleep(3)
            r = await send('Runtime.evaluate', {'expression': JS, 'returnByValue': True})
            print(r['result']['result'].get('value'))
    finally:
        proc.terminate()

asyncio.run(main())
