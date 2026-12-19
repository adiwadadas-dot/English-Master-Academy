'use strict';
/* ============================================================
   يلتقط لقطات شاشة حقيقية من التطبيق (Chrome headless + CDP)
   ويحفظها في docs/shots/ لاستخدامها في صفحة العرض الاحترافي.
   التشغيل:  node tools/make-screenshots.js
   ============================================================ */
const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const net = require('net');
const { spawn } = require('child_process');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'docs', 'shots');
fs.mkdirSync(OUT, { recursive: true });

const CHROME = [
  process.env.CHROME_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
].filter(Boolean).find((p) => fs.existsSync(p));
if (!CHROME) { console.error('Chrome/Edge not found. Set CHROME_PATH.'); process.exit(1); }

const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.ico': 'image/x-icon'
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
function freePort() {
  return new Promise((resolve) => { const s = net.createServer(); s.listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => resolve(p)); }); });
}
function startServer() {
  return new Promise((resolve) => {
    const srv = http.createServer((req, res) => {
      let u = decodeURIComponent((req.url || '/').split('?')[0]);
      if (u === '/') u = '/index.html';
      const f = path.join(ROOT, u);
      if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end('not found'); return; }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(f).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store' });
      fs.createReadStream(f).pipe(res);
    });
    srv.listen(0, '127.0.0.1', () => resolve({ srv, port: srv.address().port }));
  });
}

function seedState() {
  const done = {};
  const review = {};
  const today = new Date().toISOString().slice(0, 10);
  const yday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  /* A0: أول 3 دروس مكتملة + A1: أول درسين — شكل تقدّم واقعي */
  ['a0-t1-l1', 'a0-t1-l2', 'a0-t1-l3', 'a1-t1-l1'].forEach((id, i) => { done[id] = { s: [100, 90, 89, 100][i], d: today }; });
  for (const id of Object.keys(done)) {
    review[id + '#0'] = { b: 2, d: today };
    review[id + '#1'] = { b: 1, d: today };
  }
  return {
    done, last: { lessonId: 'a1-t1-l1' }, theme: 'light', free: true,
    xp: 486, streak: { count: 6, last: today }, review, level: 'A1', placement: null, rate: 0.95
  };
}

async function main() {
  const { srv, port } = await startServer();
  const base = 'http://127.0.0.1:' + port + '/index.html';
  const dbgPort = await freePort();
  const userDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ema-shots-'));
  const chrome = spawn(CHROME, [
    '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check', '--disable-extensions',
    '--mute-audio', '--hide-scrollbars', '--force-device-scale-factor=1', '--window-size=1440,1000',
    '--remote-debugging-port=' + dbgPort, '--remote-allow-origins=*', '--user-data-dir=' + userDir, 'about:blank'
  ], { stdio: 'ignore' });

  try {
    let targets = null;
    for (let i = 0; i < 100; i++) {
      try { targets = await (await fetch('http://127.0.0.1:' + dbgPort + '/json/list')).json(); if (targets && targets.length) break; } catch (e) {}
      await sleep(150);
    }
    if (!targets) throw new Error('Chrome debugging endpoint did not start');
    let target = targets.find((t) => t.type === 'page') || targets[0];
    const created = await (await fetch('http://127.0.0.1:' + dbgPort + '/json/new?url=' + encodeURIComponent('about:blank'), { method: 'PUT' })).json().catch(() => null);
    if (created && created.webSocketDebuggerUrl) target = created;

    const ws = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((res, rej) => { ws.addEventListener('open', res); ws.addEventListener('error', rej); });
    let msgId = 0; const pending = new Map();
    ws.addEventListener('message', (ev) => {
      const m = JSON.parse(ev.data);
      if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); if (m.error) p.rej(new Error(JSON.stringify(m.error))); else p.res(m.result); }
    });
    const send = (method, params) => new Promise((res, rej) => { const id = ++msgId; pending.set(id, { res, rej }); ws.send(JSON.stringify({ id, method, params: params || {} })); });
    await send('Page.enable'); await send('Runtime.enable');

    const ev = async (expr) => {
      const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
      if (r.exceptionDetails) throw new Error('eval failed: ' + (r.exceptionDetails.exception && r.exceptionDetails.exception.description || r.exceptionDetails.text));
      return r.result.value;
    };
    const waitFor = async (expr, timeout, label) => {
      const t0 = Date.now();
      while (Date.now() - t0 < (timeout || 8000)) { try { if (await ev(expr)) return true; } catch (e) {} await sleep(100); }
      throw new Error('timeout: ' + (label || expr));
    };
    const goto = async (url, ready) => {
      await send('Page.navigate', { url });
      await sleep(200);
      await waitFor(ready || '!!document.querySelector("#app .shell")', 10000, url);
      await ev('document.fonts && document.fonts.ready ? document.fonts.ready.then(() => true) : true');
      await sleep(450);
    };

    /* تهيئة الحالة */
    await goto(base);
    await ev('localStorage.setItem("ema.static.v1", ' + JSON.stringify(JSON.stringify(seedState())) + '); true');

    const shoot = async (name, opts) => {
      opts = opts || {};
      const w = opts.w || 390, h = opts.h || 844, dpr = opts.dpr || 2;
      await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: dpr, mobile: !!opts.mobile });
      await ev('localStorage.setItem("ema.static.v1", JSON.stringify(Object.assign(JSON.parse(localStorage.getItem("ema.static.v1") || "{}"), { theme: ' + JSON.stringify(opts.dark ? 'dark' : 'light') + ', last: { lessonId: ' + JSON.stringify(opts.last || 'a1-t1-l1') + ' } }))); true');
      await goto(base + '?shot=' + Date.now() + (opts.hash || ''));
      if (opts.scrollY) { await ev('window.scrollTo(0,' + opts.scrollY + ')'); await sleep(350); }
      if (opts.before) { await ev('document.documentElement.style.scrollBehavior="auto"; true'); await ev(opts.before); await sleep(450); }
      const r = await send('Page.captureScreenshot', { format: 'png', fromSurface: true, captureBeyondViewport: false });
      const buf = Buffer.from(r.data, 'base64');
      fs.writeFileSync(path.join(OUT, name), buf);
      console.log('✓', name, w + '×' + h + ' @' + dpr + 'x', Math.round(buf.length / 1024) + ' KB');
    };

    await shoot('home-desktop.png', { hash: '#/', w: 1440, h: 1000, dpr: 1, mobile: false });
    await shoot('home-mobile.png', { hash: '#/', w: 390, h: 844, dpr: 2, mobile: true });
    await shoot('levels-desktop.png', { hash: '#/levels', w: 1440, h: 1000, dpr: 1, mobile: false });
    await shoot('level-a1-desktop.png', { hash: '#/level/A1', w: 1440, h: 1000, dpr: 1, mobile: false });
    await shoot('lesson-desktop.png', { hash: '#/lesson/a1-t1-l1', w: 1440, h: 1000, dpr: 1, mobile: false });
    await shoot('lesson-mobile.png', { hash: '#/lesson/a1-t1-l1', w: 390, h: 844, dpr: 2, mobile: true });
    await shoot('vocab-mobile.png', { hash: '#/lesson/a1-t1-l1', w: 390, h: 844, dpr: 2, mobile: true, before: '(function(){var e=document.getElementById("sec-vocab"); if(e){ window.scrollTo(0, e.getBoundingClientRect().top + window.scrollY - 106); } return true; })()' });
    await shoot('quiz-mobile.png', { hash: '#/ex/a1-t1-l1', w: 390, h: 844, dpr: 2, mobile: true });
    await shoot('review-mobile.png', { hash: '#/review', w: 390, h: 844, dpr: 2, mobile: true });
    await shoot('home-dark-mobile.png', { hash: '#/', w: 390, h: 844, dpr: 2, mobile: true, dark: true });

    ws.close();
  } finally {
    try { chrome.kill(); } catch (e) {}
    srv.close();
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
