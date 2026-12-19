'use strict';
/* ============================================================
   اختبار دخان (Smoke Test) للتطبيق في متصفح Chrome الحقيقي
   يشغّل خادماً محلياً + Chrome بلا واجهة (headless) ويتحقق من:
   الرئيسية، المستويات، المسار، الدرس، الفيديو المرجعي، التمارين،
   المراجعة، اختبار تحديد المستوى، والإعدادات.
   الاستخدام:  node tools/smoke-test.js
   ============================================================ */
const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const net = require('net');
const { spawn } = require('child_process');

const ROOT = path.join(__dirname, '..');
const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
].filter(Boolean);
const CHROME = CHROME_CANDIDATES.find((p) => fs.existsSync(p));
if (!CHROME) { console.error('Chrome/Edge not found. Set CHROME_PATH.'); process.exit(1); }

const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.webmanifest': 'application/manifest+json; charset=utf-8', '.png': 'image/png', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const results = [];
let failures = 0;
function check(name, cond, extra) {
  results.push({ name, ok: !!cond, extra: extra || '' });
  if (!cond) failures++;
  console.log((cond ? '  [PASS] ' : '  [FAIL] ') + name + (cond || extra === undefined ? '' : ' — ' + String(extra).slice(0, 300)));
}
function freePort() {
  return new Promise((resolve) => { const s = net.createServer(); s.listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => resolve(p)); }); });
}

function startStaticServer() {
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

async function getJSON(url) {
  const r = await fetch(url); return r.json();
}

async function main() {
  console.log('== English Master Academy — Smoke Test ==');
  const { srv, port } = await startStaticServer();
  const base = 'http://127.0.0.1:' + port + '/index.html';
  const dbgPort = await freePort();
  const userDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ema-smoke-'));
  const chrome = spawn(CHROME, [
    '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check', '--disable-extensions',
    '--mute-audio', '--hide-scrollbars', '--window-size=1366,900', '--remote-debugging-port=' + dbgPort,
    '--remote-allow-origins=*', '--user-data-dir=' + userDir, 'about:blank'
  ], { stdio: 'ignore' });

  let targets = null;
  for (let i = 0; i < 80; i++) {
    try { targets = await getJSON('http://127.0.0.1:' + dbgPort + '/json/list'); if (targets && targets.length) break; } catch (e) { /* retry */ }
    await sleep(150);
  }
  if (!targets) throw new Error('Chrome debugging endpoint did not start');
  let target = targets.find((t) => t.type === 'page');
  if (!target) throw new Error('No page target');
  /* افتح التطبيق */
  let created = null;
  try { created = await (await fetch('http://127.0.0.1:' + dbgPort + '/json/new?url=' + encodeURIComponent(base), { method: 'PUT' })).json(); } catch (e) { created = null; }
  if (created && created.webSocketDebuggerUrl) target = created;

  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.addEventListener('open', res); ws.addEventListener('error', rej); });
  let msgId = 0; const pending = new Map(); const pageErrors = [];
  ws.addEventListener('message', (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); if (m.error) p.rej(new Error(JSON.stringify(m.error))); else p.res(m.result); return; }
    if (m.method === 'Runtime.exceptionThrown') {
      const d = m.params.exceptionDetails; pageErrors.push('exception: ' + (d.exception && d.exception.description || d.text));
    }
    if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') {
      pageErrors.push('console.error: ' + m.params.args.map((a) => a.value || a.description || '').join(' ').slice(0, 200));
    }
  });
  const send = (method, params) => new Promise((res, rej) => { const id = ++msgId; pending.set(id, { res, rej }); ws.send(JSON.stringify({ id, method, params: params || {} })); });
  await send('Runtime.enable'); await send('Page.enable'); await send('Log.enable');
  /* ننتقل دائماً إلى التطبيق بعد ربط الجلسة لضمان تحميل الصفحة الصحيحة */
  await send('Page.navigate', { url: base });

  const ev = async (expr) => {
    const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails) throw new Error('eval failed: ' + (r.exceptionDetails.exception && r.exceptionDetails.exception.description || r.exceptionDetails.text) + ' :: ' + expr.slice(0, 120));
    return r.result.value;
  };
  const waitFor = async (expr, timeout, label) => {
    const t0 = Date.now();
    while (Date.now() - t0 < (timeout || 6000)) { try { if (await ev(expr)) return true; } catch (e) { /* keep polling */ } await sleep(80); }
    throw new Error('waitFor timeout: ' + (label || expr));
  };
  const go = async (hash, readyExpr) => {
    await ev('location.hash = ' + JSON.stringify(hash));
    await waitFor(readyExpr || '!!document.querySelector("#app .view")', 6000, hash);
    await sleep(60);
  };
  const click = (sel) => ev('(function(){var e=document.querySelector(' + JSON.stringify(sel) + '); if(!e) return false; e.click(); return true;})()');
  const typeInto = (sel, val) => ev('(function(){var e=document.querySelector(' + JSON.stringify(sel) + '); if(!e) return false; e.value=' + JSON.stringify(val) + '; e.dispatchEvent(new Event("input",{bubbles:true})); return true;})()');
  /* انتظر اكتمال تحميل الصفحة بعد الانتقال */
  for (let i = 0; i < 100; i++) { try { if (await ev('document.readyState') === 'complete') break; } catch (e) { /* keep waiting */ } await sleep(100); }

  try {
    /* ---------- 1) الرئيسية ---------- */
    console.log('\n[1] Home');
    await waitFor('!!document.querySelector("#app .shell")', 8000, 'app shell');
    check('app shell renders', true);
    check('hero brand', await ev('document.querySelector(".hero .kicker").textContent.indexOf("English Master Academy") >= 0'));
    check('source card present', await ev('!!document.querySelector(".source-card")'));
    check('source title truthful', await ev('document.querySelector(".source-card .sc-tx b").textContent.indexOf("اعطيني 100 ساعة") >= 0'));
    check('6 chapter links on home', await ev('document.querySelectorAll(".source-card .sc-ch").length') === 6);
    const chInfo = await ev('JSON.stringify(Array.from(document.querySelectorAll(".source-card .sc-ch")).map(function(a){return a.getAttribute("href")+"|"+a.querySelector(".sc-ch-t").textContent;}))');
    check('chapter timestamps match video', chInfo === JSON.stringify(['#/level/A0|5:00', '#/level/A1|19:02:16', '#/level/A2|36:57:00', '#/level/B1|53:13:17', '#/level/B2|70:13:26', '#/level/C1|86:03:46']), chInfo);
    check('6 level cards', await ev('document.querySelectorAll(".view .track-card").length') === 6);
    check('stat row renders 4 stats', await ev('document.querySelectorAll(".view .stat").length') === 4);

    /* ---------- 2) المستويات والمسار ---------- */
    console.log('\n[2] Levels / Level / Track');
    await go('#/levels'); check('levels list: 6 course rows', await ev('document.querySelectorAll(".view .course-row").length') === 6, await ev('document.querySelectorAll(".view .course-row").length'));
    const a1Tracks = await ev('window.EMA_DATA.levels.find(function(l){return l.code==="A1";}).tracks.length');
    await go('#/level/A1'); check('A1 level page shows all ' + a1Tracks + ' tracks', await ev('document.querySelectorAll(".view .course-row").length') === a1Tracks, await ev('document.querySelectorAll(".view .course-row").length'));
    const a1t1Lessons = await ev('window.EMA_DATA.levels.find(function(l){return l.code==="A1";}).tracks[0].lessons.length');
    await go('#/track/a1-t1'); check('a1-t1 track page shows all ' + a1t1Lessons + ' lessons', await ev('document.querySelectorAll(".view .lesson-item").length') === a1t1Lessons, await ev('document.querySelectorAll(".view .lesson-item").length'));

    /* ---------- 3) الدرس + الفيديو ---------- */
    console.log('\n[3] Lesson page + video embedding');
    await go('#/lesson/a1-t1-l1', '!!document.querySelector(".lesson-header h1")');
    const lessonMeta = await ev('JSON.stringify({h1:document.querySelector(".lesson-header h1").textContent, vp:!!document.querySelector(".video-player.vp-main"), yt:(document.querySelector(".video-player")||{dataset:{}}).dataset.yt, vt:(document.querySelector(".video-player")||{dataset:{}}).dataset.vt, ext:((document.querySelector(".vp-ext")||{}).getAttribute?document.querySelector(".vp-ext").getAttribute("href"):""), vocab:document.querySelectorAll(".vocab-card").length, ex:document.querySelectorAll("#sec-examples .ex-item").length, dlg:document.querySelectorAll(".dlg-line").length, src:!!document.querySelector(".src-list"), tabs:document.querySelectorAll(".tab-chip").length, pron:document.querySelectorAll(".pron-table tbody tr").length})');
    const LM = JSON.parse(lessonMeta);
    check('lesson renders (h1 non-empty)', LM.h1.length > 3);
    check('main video player attached', LM.vp === true);
    check('video id = nSrjNHK6slw', LM.yt === 'nSrjNHK6slw', LM.yt);
    const expectedT = await ev('(function(){var r=null;window.EMA_DATA.levels.forEach(function(lv){lv.tracks.forEach(function(t){t.lessons.forEach(function(l){if(l.id==="a1-t1-l1")r=l;});});});return String(r.sections[0].video.t);})()');
    check('video starts at the lesson story timestamp', LM.vt === expectedT, LM.vt + ' vs ' + expectedT);
    check('external link uses the same start time', LM.ext === 'https://www.youtube.com/watch?v=nSrjNHK6slw&t=' + expectedT + 's', LM.ext);
    check('vocab cards >= 8', LM.vocab >= 8, LM.vocab);
    check('example items = 5', LM.ex === 5, LM.ex);
    check('pron table rows >= 4', LM.pron >= 4, LM.pron);
    check('dialogue lines >= 5', LM.dlg >= 5, LM.dlg);
    check('lesson sources block present', LM.src === true);
    check('lesson tabs >= 7', LM.tabs >= 7, LM.tabs);
    /* C1 lesson check */
    await go('#/lesson/c1-t1-l1', '!!document.querySelector(".lesson-header h1")');
    const c1T = await ev('(function(){var r=null;window.EMA_DATA.levels.forEach(function(lv){lv.tracks.forEach(function(t){t.lessons.forEach(function(l){if(l.id==="c1-t1-l1")r=l;});});});return String(r.sections[0].video.t);})()');
    check('C1 lesson video starts at its timestamp', await ev('document.querySelector(".video-player").dataset.vt') === c1T, await ev('document.querySelector(".video-player").dataset.vt') + ' vs ' + c1T);

    /* ---------- 4) حل تمارين a1-t1-l1 بالكامل ---------- */
    console.log('\n[4] Exercise engine (solve a1-t1-l1 end-to-end)');
    await go('#/ex/a1-t1-l1', '!!document.querySelector(".quiz-card")');
    const exLen = await ev('(function(){var r=null;window.EMA_DATA.levels.forEach(function(lv){lv.tracks.forEach(function(t){t.lessons.forEach(function(l){if(l.id==="a1-t1-l1")r=l;});});});return r.exercises.length;})()');
    check('exercises loaded from data', exLen === 9, exLen);
    for (let qi = 0; qi < exLen; qi++) {
      const info = await ev('(function(){var r=null;window.EMA_DATA.levels.forEach(function(lv){lv.tracks.forEach(function(t){t.lessons.forEach(function(l){if(l.id==="a1-t1-l1")r=l;});});});return JSON.stringify({t:r.exercises[' + qi + '].t, a:r.exercises[' + qi + '].a, ans:r.exercises[' + qi + '].ans, words:r.exercises[' + qi + '].words, sample:r.exercises[' + qi + '].sample});})()');
      const q = JSON.parse(info);
      const counter = await ev('document.querySelector(".quiz-top .qnum").textContent.trim()');
      if (counter.indexOf((qi + 1) + ' /') !== 0) { check('question counter ' + (qi + 1), false, counter); break; }
      if (q.t === 'mcq' || q.t === 'listen') {
        await ev('document.querySelectorAll(".quiz-card .opt")[' + q.a + '].click()');
        await click('#qConfirm'); await sleep(40);
        check('Q' + (qi + 1) + ' ' + q.t + ' accepted correct option', await ev('!!document.querySelector(".quiz-feedback.good")'));
        await click('#qNext'); await sleep(40);
      } else if (q.t === 'fill' || q.t === 'translate' || q.t === 'correct') {
        await typeInto('#exInput', q.ans);
        await click('#qConfirm'); await sleep(40);
        check('Q' + (qi + 1) + ' ' + q.t + ' accepted model answer', await ev('!!document.querySelector(".quiz-feedback.good")'));
        await click('#qNext'); await sleep(40);
      } else if (q.t === 'order') {
        for (const w of q.words) {
          const ok = await ev('(function(){var w=' + JSON.stringify(w) + ';var bs=Array.from(document.querySelectorAll(".word-bank .word-chip"));var b=bs.find(function(x){return x.textContent===w;}); if(!b) return false; b.click(); return true;})()');
          if (!ok) { check('order chip found: ' + w, false); break; }
          await sleep(15);
        }
        await click('#qConfirm'); await sleep(40);
        check('Q' + (qi + 1) + ' order accepted', await ev('!!document.querySelector(".quiz-feedback.good")'));
        await click('#qNext'); await sleep(40);
      } else if (q.t === 'writing') {
        await typeInto('#exInput', q.sample);
        await click('#qConfirm'); await sleep(40);
        check('Q' + (qi + 1) + ' writing shows sample + feedback', await ev('!!document.querySelector(".sample-box") && !!document.querySelector(".quiz-feedback")'));
        await click('#exSelfGood'); await sleep(60);
      } else if (q.t === 'speaking') {
        await click('#qConfirm'); await sleep(40);
        check('Q' + (qi + 1) + ' speaking shows target sentence', await ev('!!document.querySelector(".big-en")'));
        await click('#exSelfGood'); await sleep(60);
      }
    }
    await waitFor('!!document.querySelector(".result-card")', 5000, 'result card');
    const resultText = await ev('document.querySelector(".result-card").textContent');
    check('result card shows 100%', resultText.indexOf('100%') >= 0, resultText.slice(0, 120));
    const saved = JSON.parse(await ev('localStorage.getItem("ema.static.v1") || "{}"'));
    check('progress saved in localStorage (ema.static.v1)', !!(saved.done && saved.done['a1-t1-l1'] && saved.done['a1-t1-l1'].s === 100), JSON.stringify(saved.done || {}).slice(0, 120));
    const expectedReview = Object.keys(saved.review || {}).filter((k) => k.indexOf('a1-t1-l1#') === 0).length;
    check('review cards created (>= 8)', expectedReview >= 8, expectedReview);
    check('XP awarded', (saved.xp || 0) > 0, saved.xp);

    /* ---------- 5) المراجعة ---------- */
    console.log('\n[5] Review (Leitner)');
    await go('#/review', '!!document.querySelector(".review-card, .result-card")');
    check('review card appears', await ev('!!document.querySelector(".review-card")'));
    let guard = 0; let reviewed = 0;
    while (guard++ < 20) {
      const hasCard = await ev('!!document.querySelector(".review-card")');
      if (!hasCard) break;
      await click('#rvReveal'); await sleep(30);
      if (!(await ev('!!document.querySelector("#rvGood")'))) break;
      await click('#rvGood'); await sleep(40); reviewed++;
      if (reviewed >= 12) break;
    }
    check('reviewed all cards', reviewed === expectedReview, reviewed + ' vs ' + expectedReview);
    check('review session finished', await ev('!!document.querySelector(".result-card")'));

    /* ---------- 6) اختبار تحديد المستوى ---------- */
    console.log('\n[6] Placement test');
    await go('#/placement', '!!document.querySelector(".quiz-card .opt")');
    /* نفس خوارزمية buildPlacementBank في app.js */
    const bank = JSON.parse(await ev('(function(){var bank=[]; window.EMA_DATA.levels.forEach(function(lv){var taken=0; lv.tracks.forEach(function(t){t.lessons.forEach(function(l){l.exercises.forEach(function(ex){ if(taken>=2) return; if((ex.t==="mcq"||ex.t==="listen") && ex.opts && ex.opts.length>=3 && typeof ex.a==="number"){ bank.push(ex.a); taken++; } }); }); }); }); return JSON.stringify(bank);})()'));
    check('placement bank has 12 questions', bank.length === 12, bank.length);
    let plDone = false;
    for (let i = 0; i < bank.length; i++) {
      await ev('document.querySelectorAll(".quiz-card .opt")[' + bank[i] + '].click()'); await sleep(25);
      await click('#qConfirm'); await sleep(40);
      if (i === 0) check('placement shows correct highlight after confirm', await ev('!!document.querySelector(".opt.right") && Array.from(document.querySelectorAll(".quiz-card .opt")).every(function(b){return b.disabled;})'));
      await click('#qNext'); await sleep(60);
    }
    await waitFor('!!document.querySelector(".result-card")', 5000, 'placement result');
    const plText = await ev('document.querySelector(".result-card").textContent');
    check('placement suggests C1 for perfect score', plText.indexOf('C1') >= 0, plText.slice(0, 150));
    const saved2 = JSON.parse(await ev('localStorage.getItem("ema.static.v1") || "{}"'));
    check('placement saved to state', !!(saved2.placement && saved2.placement.score === 12), JSON.stringify(saved2.placement || {}));

    /* ---------- 7) الإعدادات ---------- */
    console.log('\n[7] Settings');
    await go('#/settings', '!!document.querySelector(".set-group")');
    check('source row in settings points to video', await ev('(function(){var t=document.body.textContent;return t.indexOf("الفيديو المرجعي")>=0 && !!document.querySelector(\'a[href="https://www.youtube.com/watch?v=nSrjNHK6slw"]\');})()'));
    await click('#setDark'); await sleep(60);
    check('dark theme toggles on', await ev('document.documentElement.classList.contains("dark")'));
    await click('#setDark'); await sleep(60);
    check('dark theme toggles off', !(await ev('document.documentElement.classList.contains("dark")')));
    const appText = await ev('document.querySelector(".view").textContent');
    const realLessons = await ev('window.EMA_DATA.levels.reduce(function(a,lv){return a+lv.tracks.reduce(function(b,t){return b+t.lessons.length;},0);},0)');
    check('settings about shows real totals', appText.indexOf(realLessons + ' درسًا') >= 0 && appText.indexOf('أكاديمية إتقان الإنجليزية') >= 0, 'lessons=' + realLessons + ' :: ' + appText.slice(appText.indexOf('عن التطبيق'), appText.indexOf('عن التطبيق') + 160));

    /* ---------- 8) الرئيسية بعد التقدم ---------- */
    console.log('\n[8] Home reflects progress');
    await go('#/', '!!document.querySelector(".hero")');
    const homeAfter = await ev('document.querySelector(".view").textContent');
    check('home shows continue card', await ev('!!document.querySelector(".continue-card")'));
    check('home stats show 1 completed lesson', await ev('document.querySelectorAll(".view .stat b")[0].textContent') === '1', await ev('document.querySelectorAll(".view .stat b")[0].textContent'));
    check('no "حدث خطأ" error banner', homeAfter.indexOf('حدث خطأ') < 0);

    /* ---------- 9) ملفات PWA والأصول ---------- */
    console.log('\n[9] Assets / PWA files');
    const mf = await (await fetch('http://127.0.0.1:' + port + '/manifest.webmanifest')).json();
    check('manifest name/start_url', !!mf.name && mf.start_url === './index.html' && mf.display === 'standalone', JSON.stringify({ name: mf.name, start: mf.start_url, display: mf.display }));
    const swRes = await fetch('http://127.0.0.1:' + port + '/sw.js');
    const swTxt = await swRes.text();
    check('sw.js served and cache name is v2', swRes.status === 200 && swTxt.indexOf('ema-static-v2') >= 0);
    /* تحقق من وجود كل الملفات المذكورة في sw.js */
    const assetsMatch = swTxt.match(/const ASSETS = \[([\s\S]*?)\];/);
    const assetList = assetsMatch ? Array.from(assetsMatch[1].matchAll(/'\.\/([^']*)'/g)).map((m) => m[1]) : [];
    const missingAssets = assetList.filter((a) => a && !fs.existsSync(path.join(ROOT, a)));
    check('all ' + assetList.length + ' SW assets exist on disk', missingAssets.length === 0, missingAssets.join(', '));

    /* ---------- 10) العرض الاحترافي ---------- */
    console.log('\n[10] Presentation deck');
    await send('Page.navigate', { url: 'http://127.0.0.1:' + port + '/presentation.html' });
    await waitFor('!!document.querySelector("#deck .slide.active")', 8000, 'presentation deck');
    await sleep(300);
    const slideTitle = () => ev('document.querySelector(".slide.active").getAttribute("data-title")');
    check('presentation has 10 slides', await ev('document.querySelectorAll("#deck .slide").length') === 10, await ev('document.querySelectorAll("#deck .slide").length'));
    check('presentation builds 10 dots and starts on cover', await ev('document.querySelectorAll("#deckDots button").length === 10') && (await slideTitle()) === 'الغلاف');
    await click('#deckNext'); await sleep(140);
    check('next button moves to slide 2 and updates counter', (await slideTitle()) === 'الرؤية' && (await ev('document.getElementById("deckCount").textContent')) === '02 / 10', await ev('document.getElementById("deckCount").textContent'));
    check('progress bar advances on slide 2', Math.abs(parseFloat(await ev('document.getElementById("deckProgress").style.width')) - 20) < 0.01, await ev('document.getElementById("deckProgress").style.width'));
    await ev('document.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowLeft", bubbles: true })); true'); await sleep(140);
    check('RTL keyboard: ArrowLeft advances slide', (await slideTitle()) === 'المنهج', await slideTitle());
    await ev('document.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true })); true'); await sleep(140);
    check('RTL keyboard: ArrowRight returns to previous', (await slideTitle()) === 'الرؤية', await slideTitle());
    await click('#deckDots button:nth-child(5)'); await sleep(140);
    check('dot navigation jumps to slide 5', (await slideTitle()) === 'تشريح الدرس', await slideTitle());
    check('presentation links back to app and video', await ev('!!document.querySelector("#deck a.deck-open[href=\\"index.html\\"]") && !!document.querySelector(".closing a.p-btn[href=\\"index.html\\"]") && !!document.querySelector("#deck a.p-btn[href*=\\"youtube.com/watch?v=nSrjNHK6slw\\"]")'));

    /* ---------- 11) أخطاء الصفحة ---------- */
    console.log('\n[11] Console / runtime errors');
    check('no uncaught page errors', pageErrors.length === 0, pageErrors.join(' || ').slice(0, 500));

    console.log('\n==== ' + (failures ? 'FAILED: ' + failures + ' check(s)' : 'ALL ' + results.length + ' CHECKS PASSED') + ' ====');
  } catch (e) {
    console.error('\n[FATAL] ' + e.message);
    failures++;
    console.log('\nPage errors so far: ' + pageErrors.join(' || ').slice(0, 800));
  } finally {
    try { ws.close(); } catch (e) {}
    try { chrome.kill(); } catch (e) {}
    try { srv.close(); } catch (e) {}
    try { await sleep(300); fs.rmSync(userDir, { recursive: true, force: true }); } catch (e) {}
  }
  process.exit(failures ? 1 : 0);
}

main();
