import asyncio, json, subprocess, time, urllib.request, sys
import websockets

CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
PORT = 9333
URL = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:3001'
WIDTH = int(sys.argv[2]) if len(sys.argv) > 2 else 390
HEIGHT = int(sys.argv[3]) if len(sys.argv) > 3 else 844

JS = r"""
(() => {
  const win = window.innerWidth;
  const docW = document.documentElement.scrollWidth;
  const bodyW = document.body.scrollWidth;
  const over = [];
  document.querySelectorAll('body *').forEach(el => {
    const r = el.getBoundingClientRect();
    if (r.width > win + 4 || r.right > win + 4) {
      const cs = getComputedStyle(el);
      over.push({
        tag: el.tagName,
        cls: (el.className || '').toString().slice(0, 70),
        id: el.id || '',
        w: Math.round(r.width),
        left: Math.round(r.left),
        right: Math.round(r.right),
        pos: cs.position,
        minW: cs.minWidth,
        overflowX: cs.overflowX,
        text: (el.innerText || '').replace(/\s+/g,' ').slice(0, 40)
      });
    }
  });
  return JSON.stringify({
    win, docW, bodyW,
    htmlOverflowX: getComputedStyle(document.documentElement).overflowX,
    bodyOverflowX: getComputedStyle(document.body).overflowX,
    count: over.length,
    items: over.slice(0, 25)
  }, null, 1);
})()
"""

async def main():
    proc = subprocess.Popen([CHROME, '--headless=new', '--disable-gpu',
                             f'--remote-debugging-port={PORT}',
                             '--user-data-dir=C:/Users/Gabriel/AppData/Local/Temp/chrome-cdp-measure',
                             'about:blank'])
    try:
        for _ in range(40):
            time.sleep(0.25)
            try:
                tabs = json.loads(urllib.request.urlopen(f'http://127.0.0.1:{PORT}/json').read().decode())
                page = [t for t in tabs if t.get('type') == 'page']
                if page:
                    break
            except Exception:
                continue
        ws_url = page[0]['webSocketDebuggerUrl']
        async with websockets.connect(ws_url, max_size=None) as ws:
            mid = 0
            async def send(method, params=None):
                nonlocal mid
                mid += 1
                await ws.send(json.dumps({'id': mid, 'method': method, 'params': params or {}}))
                while True:
                    msg = json.loads(await ws.recv())
                    if msg.get('id') == mid:
                        return msg

            await send('Page.enable')
            await send('Emulation.setDeviceMetricsOverride', {
                'width': WIDTH, 'height': HEIGHT,
                'deviceScaleFactor': 2, 'mobile': True
            })
            await send('Emulation.setUserAgentOverride', {
                'userAgent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'
            })
            await send('Page.navigate', {'url': URL})
            await asyncio.sleep(4)
            res = await send('Runtime.evaluate', {'expression': JS, 'returnByValue': True})
            print(res['result']['result'].get('value', res))
    finally:
        proc.terminate()

asyncio.run(main())
