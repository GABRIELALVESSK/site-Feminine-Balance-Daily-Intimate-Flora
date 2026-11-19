import asyncio, json, subprocess, time, urllib.request
import websockets

CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
PORT = 9342
URL = 'http://127.0.0.1:3001/'

JS = r"""
(() => {
  const hero = document.querySelector('[class*="HeroSwiperContainer"]');
  const r = hero.getBoundingClientRect();
  return JSON.stringify({
    win: window.innerWidth,
    docW: document.documentElement.scrollWidth,
    heroW: Math.round(r.width),
    heroLeft: Math.round(r.left),
    heroRight: Math.round(r.right),
    scrollable: document.documentElement.scrollWidth > window.innerWidth
  });
})()
"""

async def main():
    proc = subprocess.Popen([CHROME, '--headless=new', '--disable-gpu', f'--remote-debugging-port={PORT}',
                             '--user-data-dir=C:/Users/Gabriel/AppData/Local/Temp/chrome-cdp-verify', 'about:blank'])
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
            for w, mobile in [(320,True),(360,True),(390,True),(430,True),(480,False),(527,False),(600,False),(768,False),(900,False),(1200,False),(1440,False)]:
                await send('Emulation.setDeviceMetricsOverride', {'width': w, 'height': 900, 'deviceScaleFactor': 1, 'mobile': mobile})
                await send('Emulation.setUserAgentOverride', {'userAgent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36'})
                await send('Page.navigate', {'url': URL})
                await asyncio.sleep(2.5)
                r = await send('Runtime.evaluate', {'expression': JS, 'returnByValue': True})
                v = json.loads(r['result']['result']['value'])
                ok = 'OK ' if abs(v['heroW'] - min(v['docW'], v['win'])) <= 2 else 'BAD'
                print(f"{ok} win={v['win']:>5} docW={v['docW']:>5} hero={v['heroW']:>5} right={v['heroRight']:>5} hscroll={v['scrollable']}")
    finally:
        proc.terminate()

asyncio.run(main())
