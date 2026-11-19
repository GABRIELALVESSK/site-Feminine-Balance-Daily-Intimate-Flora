import asyncio, json, subprocess, time, urllib.request, sys
import websockets

CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
PORT = 9341
URL = sys.argv[1]
W = int(sys.argv[2]) if len(sys.argv) > 2 else 527
MOBILE = (sys.argv[3] == 'mobile') if len(sys.argv) > 3 else False

JS = r"""
(() => {
  const out = {win: window.innerWidth, docW: document.documentElement.scrollWidth, sections: []};
  const main = document.querySelector('main.site-content') || document.body;
  const kids = main.querySelectorAll(':scope > div > section, :scope > section, :scope > div > div > section');
  kids.forEach(s => {
    const r = s.getBoundingClientRect();
    out.sections.push({cls: (s.className||'').toString().slice(0,55), w: Math.round(r.width), left: Math.round(r.left)});
  });
  out.sections = out.sections.slice(0, 20);
  return JSON.stringify(out, null, 1);
})()
"""

async def main():
    proc = subprocess.Popen([CHROME, '--headless=new', '--disable-gpu', f'--remote-debugging-port={PORT}',
                             '--user-data-dir=C:/Users/Gabriel/AppData/Local/Temp/chrome-cdp-sections', 'about:blank'])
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
            await asyncio.sleep(4)
            r = await send('Runtime.evaluate', {'expression': JS, 'returnByValue': True})
            print(r['result']['result'].get('value'))
    finally:
        proc.terminate()

asyncio.run(main())
