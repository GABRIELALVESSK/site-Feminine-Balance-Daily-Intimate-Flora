import asyncio, json, subprocess, time, urllib.request, sys
import websockets

CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
PORT = 9339
URL = sys.argv[1]
W = int(sys.argv[2]) if len(sys.argv) > 2 else 527
MOBILE = (sys.argv[3] == 'mobile') if len(sys.argv) > 3 else False
SEL = sys.argv[4] if len(sys.argv) > 4 else '[class*="HeroSwiperContainer"]'

async def main():
    proc = subprocess.Popen([CHROME, '--headless=new', '--disable-gpu', f'--remote-debugging-port={PORT}',
                             '--user-data-dir=C:/Users/Gabriel/AppData/Local/Temp/chrome-cdp-matched', 'about:blank'])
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
            await send('Page.enable'); await send('DOM.enable'); await send('CSS.enable')
            await send('Emulation.setDeviceMetricsOverride', {'width': W, 'height': 900, 'deviceScaleFactor': 1, 'mobile': MOBILE})
            await send('Emulation.setUserAgentOverride', {'userAgent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36'})
            await send('Page.navigate', {'url': URL})
            await asyncio.sleep(3)
            doc = await send('DOM.getDocument', {'depth': 1})
            root = doc['result']['root']['nodeId']
            q = await send('DOM.querySelector', {'nodeId': root, 'selector': SEL})
            nid = q['result']['nodeId']
            if not nid:
                print('node not found'); return
            st = await send('CSS.getMatchedStylesForNode', {'nodeId': nid})
            res = st['result']
            print('INLINE:', json.dumps(res.get('inlineStyle', {}).get('cssProperties', [])[:10], indent=1))
            for entry in res.get('matchedCSSRules', []):
                rule = entry['rule']
                sel = rule['selectorList']['text']
                if 'width' not in json.dumps(rule['style']['cssProperties']):
                    continue
                props = [(p['name'], p['value'], p.get('important', False)) for p in rule['style']['cssProperties'] if 'width' in p['name']]
                media = ''
                for m in rule.get('media', []):
                    media += m.get('text', '')
                print('RULE:', sel[:100], '| media:', media, '|', props)
    finally:
        proc.terminate()

asyncio.run(main())
