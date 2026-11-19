import asyncio, json, subprocess, time, urllib.request, sys
import websockets

CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
PORT = 9355
URL = 'http://localhost:3001'

JS = r"""
(() => {
  const ps = [...document.querySelectorAll('p')].filter(p => p.textContent.includes('Pushing the boundaries'));
  if (!ps.length) return JSON.stringify({found:false});
  const p = ps[0]; const card = p.parentElement;
  const r = card.getBoundingClientRect(); const pr = p.getBoundingClientRect();
  return JSON.stringify({
    found:true,
    cardW:Math.round(r.width), cardH:Math.round(r.height),
    pW:Math.round(pr.width), pH:Math.round(pr.height),
    pScrollH:p.scrollHeight, pClientH:p.clientHeight,
    cardScrollH:card.scrollHeight, cardClientH:card.clientHeight,
    cardScrollW:card.scrollWidth, cardClientW:card.clientWidth,
    overflow:getComputedStyle(card).overflow,
    fontSize:getComputedStyle(p).fontSize,
    text:p.textContent
  });
})()
"""

async def main():
    proc = subprocess.Popen([CHROME,'--headless=new','--disable-gpu',
        f'--remote-debugging-port={PORT}','--window-size=1440,900',
        '--user-data-dir=C:/Users/Gabriel/AppData/Local/Temp/cdp-quote', URL],
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        ws_url = None
        for _ in range(40):
            try:
                tabs = json.load(urllib.request.urlopen(f'http://127.0.0.1:{PORT}/json'))
                for t in tabs:
                    if t.get('type')=='page' and 'localhost' in t.get('url',''):
                        ws_url = t['webSocketDebuggerUrl']; break
                if ws_url: break
            except Exception: pass
            time.sleep(0.5)
        if not ws_url:
            print('NO TAB'); return
        async with websockets.connect(ws_url, max_size=None) as ws:
            await asyncio.sleep(5)
            await ws.send(json.dumps({'id':1,'method':'Runtime.evaluate',
                'params':{'expression':JS,'returnByValue':True,'awaitPromise':True}}))
            while True:
                msg = json.loads(await ws.recv())
                if msg.get('id')==1:
                    print(msg['result']['result']['value']); break
    finally:
        proc.terminate()

asyncio.run(main())
