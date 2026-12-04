import asyncio, json, subprocess, time, urllib.request, sys, base64
import websockets

CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
PORT = 9334
URL = sys.argv[1]
WIDTH = int(sys.argv[2])
HEIGHT = int(sys.argv[3])
OUT = sys.argv[4]
MOBILE = (sys.argv[5] == 'mobile') if len(sys.argv) > 5 else True

async def main():
    proc = subprocess.Popen([CHROME, '--headless=new', '--disable-gpu', '--hide-scrollbars',
                             f'--remote-debugging-port={PORT}',
                             '--user-data-dir=C:/Users/Gabriel/AppData/Local/Temp/chrome-cdp-shot',
                             'about:blank'])
    try:
        page = None
        for _ in range(40):
            time.sleep(0.25)
            try:
                tabs = json.loads(urllib.request.urlopen(f'http://127.0.0.1:{PORT}/json').read().decode())
                p = [t for t in tabs if t.get('type') == 'page']
                if p:
                    page = p; break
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
            await send('Runtime.enable')
            await send('Emulation.setDeviceMetricsOverride', {
                'width': WIDTH, 'height': HEIGHT,
                'deviceScaleFactor': 1, 'mobile': MOBILE
            })
            if MOBILE:
                await send('Emulation.setUserAgentOverride', {
                    'userAgent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'
                })
            await send('Page.navigate', {'url': URL})
            await asyncio.sleep(4)
            for y in range(0, 9000, 800):
                await send('Runtime.evaluate', {'expression': f'window.scrollTo(0, {y})'})
                await asyncio.sleep(0.12)
            await send('Runtime.evaluate', {'expression': 'window.scrollTo(0, 0)'})
            await asyncio.sleep(0.8)
            shot = await send('Page.captureScreenshot', {'format': 'png', 'captureBeyondViewport': True})
            data = shot['result']['data']
            with open(OUT, 'wb') as f:
                f.write(base64.b64decode(data))
            print('Saved', OUT)
    finally:
        proc.terminate()

asyncio.run(main())
