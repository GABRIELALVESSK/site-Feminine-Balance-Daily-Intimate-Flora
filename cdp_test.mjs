import { spawn } from 'child_process';
import fs from 'fs';

const userDataDir = 'C:/Users/Gabriel/seed-clone/_cdp_tmp';
fs.mkdirSync(userDataDir, { recursive: true });

const chrome = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', [
  '--headless=new',
  '--disable-gpu',
  '--no-sandbox',
  '--remote-debugging-port=9229',
  `--user-data-dir=${userDataDir}`,
  'http://localhost:3001/daily-synbiotic'
], { stdio: 'ignore' });

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function run() {
  let targets;
  for (let i = 0; i < 20; i++) {
    try {
      const res = await fetch('http://127.0.0.1:9229/json');
      targets = await res.json();
      if (targets.length) break;
    } catch {}
    await sleep(300);
  }
  const page = targets.find(t => t.type === 'page');
  if (!page) throw new Error('No page target');

  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise(r => ws.addEventListener('open', r));

  let id = 1;
  const pending = new Map();
  ws.addEventListener('message', ev => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      pending.get(msg.id)(msg);
      pending.delete(msg.id);
    } else if (msg.method === 'Runtime.exceptionThrown') {
      console.log('EXCEPTION:', JSON.stringify(msg.params.exceptionDetails, null, 2));
    } else if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') {
      console.log('CONSOLE ERROR:', msg.params.args.map(a => a.value || a.description).join(' '));
    }
  });

  const call = (method, params = {}) => new Promise(resolve => {
    const cid = id++;
    pending.set(cid, resolve);
    ws.send(JSON.stringify({ id: cid, method, params }));
  });

  await call('Runtime.enable');
  await sleep(3000);

  const evalJs = async expr => {
    const r = await call('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
    return r?.result?.result?.value;
  };

  console.log('Page title:', await evalJs('document.title'));
  console.log('Clicking Start Now...');
  await evalJs(`document.querySelector('.fSuNCj a')?.click()`);
  await sleep(2000);
  console.log('Cart items in DOM:', await evalJs(`Array.from(document.querySelectorAll('[data-testid^="cart-item-title-"]')).map(e => e.textContent)`));
  console.log('Body has error?', await evalJs(`document.body.innerText.includes('Application error')`));

  console.log('Clicking + ...');
  await evalJs(`document.querySelector('[data-testid^="cart-quantity-increment-"]')?.click()`);
  await sleep(1500);
  console.log('Body has error after +?', await evalJs(`document.body.innerText.includes('Application error')`));

  console.log('Clicking - ...');
  await evalJs(`document.querySelector('[data-testid^="cart-quantity-decrement-"]')?.click()`);
  await sleep(1500);
  console.log('Body has error after -?', await evalJs(`document.body.innerText.includes('Application error')`));

  console.log('Clicking 3 Month ...');
  await evalJs(`document.querySelector('[data-testid="srp-slider-option-syn-wk-3mo"]')?.click()`);
  await sleep(1500);
  console.log('Body has error after 3mo?', await evalJs(`document.body.innerText.includes('Application error')`));

  ws.close();
  chrome.kill();
  fs.rmSync(userDataDir, { recursive: true, force: true });
}

run().catch(e => { console.error(e); chrome.kill(); process.exit(1); });
