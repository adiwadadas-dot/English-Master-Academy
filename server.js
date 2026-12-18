/**
 * خادم محلي لتشغيل «أكاديمية إتقان الإنجليزية» على الجهاز والشبكة المحلية
 * English Master Academy — Local & Hotspot Web Server (V1.0)
 * لا يحتاج أي تثبيت — يكفي وجود Node.js:  node server.js
 */
const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const dns = require('dns');
const https = require('https');
const { exec } = require('child_process');

const APP_DIR = __dirname;
const DEFAULT_PORT = 3000;
const isSilent = process.argv.includes('--silent');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif',
  '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.webp': 'image/webp',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.otf': 'font/otf',
  '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.txt': 'text/plain; charset=utf-8', '.pdf': 'application/pdf'
};

function getNetworkAddresses() {
  const interfaces = os.networkInterfaces();
  const addresses = [];
  const virtualRegex = /(virtual|vbox|vmware|vethernet|hyper-v|wsl|loopback)/i;
  for (const name of Object.keys(interfaces)) {
    if (virtualRegex.test(name)) continue;
    for (const netInfo of interfaces[name]) {
      if (netInfo.family === 'IPv4' && !netInfo.internal) addresses.push({ iface: name, ip: netInfo.address });
    }
  }
  if (addresses.length === 0) {
    for (const name of Object.keys(interfaces)) {
      for (const netInfo of interfaces[name]) {
        if (netInfo.family === 'IPv4' && !netInfo.internal) addresses.push({ iface: name, ip: netInfo.address });
      }
    }
  }
  return addresses;
}

/* إحصائيات المحتوى تُقرأ مباشرة من js/data.js حتى تبقى أرقام الشعار مطابقة دائماً */
function loadDataStats() {
  const fallback = { levels: 6, tracks: 25, lessons: 50, exercises: 0, vocab: 0, videoId: 'nSrjNHK6slw' };
  try {
    const raw = fs.readFileSync(path.join(APP_DIR, 'js', 'data.js'), 'utf8');
    const m = raw.match(/window\.EMA_DATA\s*=\s*(\{[\s\S]*\})\s*;?\s*$/);
    if (!m) return fallback;
    const D = JSON.parse(m[1]);
    const st = Object.assign({}, fallback, { levels: (D.levels || []).length, tracks: 0, lessons: 0, exercises: 0, vocab: 0 });
    (D.levels || []).forEach((lv) => (lv.tracks || []).forEach((t) => {
      st.tracks++;
      (t.lessons || []).forEach((l) => { st.lessons++; st.exercises += (l.exercises || []).length; st.vocab += (l.vocab || []).length; });
    }));
    if (D.source && D.source.videoId) st.videoId = D.source.videoId;
    return st;
  } catch (e) { return fallback; }
}

function openBrowser(url) {
  const startCmd = process.platform === 'win32' ? `start "" "${url}"` :
                   process.platform === 'darwin' ? `open "${url}"` : `xdg-open "${url}"`;
  exec(startCmd, (err) => {
    if (err && !isSilent) console.log(`[!] تعذر فتح المتصفح تلقائياً: ${err.message}`);
  });
}

function createServer(port) {
  const server = http.createServer((req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, HEAD, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Range, Content-Type');
    res.setHeader('X-Content-Type-Options', 'nosniff');

    if (req.method === 'OPTIONS') { res.writeHead(204); res.end(); return; }

    let decodedUrl;
    try { decodedUrl = decodeURIComponent(req.url.split('?')[0]); }
    catch { decodedUrl = req.url.split('?')[0]; }

    let filePath = path.join(APP_DIR, decodedUrl === '/' ? 'index.html' : decodedUrl);
    if (!filePath.startsWith(APP_DIR)) {
      res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('ممنوع الوصول');
      return;
    }

    
    // فحص الاتصال بالإنترنت عبر الخادم
    if (decodedUrl === '/api/online-status') {
      dns.lookup('youtube.com', (err) => {
        const isOnline = !err;
        res.writeHead(200, {
          'Content-Type': 'application/json; charset=utf-8',
          'Access-Control-Allow-Origin': '*',
          'Cache-Control': 'no-cache'
        });
        res.end(JSON.stringify({ online: isOnline, timestamp: new Date().toISOString() }));
      });
      return;
    }
    fs.stat(filePath, (err, stats) => {
      if (err) {
        // SPA fallback
        if (!path.extname(decodedUrl) || decodedUrl.startsWith('/#')) {
          fs.readFile(path.join(APP_DIR, 'index.html'), (err2, data) => {
            if (err2) { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); res.end('الملف غير موجود'); return; }
            res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
            res.end(data);
          });
          return;
        }
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('الملف غير موجود: ' + decodedUrl);
        return;
      }
      if (stats.isDirectory()) filePath = path.join(filePath, 'index.html');

      const ext = path.extname(filePath).toLowerCase();
      const contentType = MIME_TYPES[ext] || 'application/octet-stream';
      const range = req.headers.range;

      if (range) {
        const parts = range.replace(/bytes=/, '').split('-');
        const start = parseInt(parts[0], 10);
        const end = parts[1] ? parseInt(parts[1], 10) : stats.size - 1;
        if (start >= stats.size) { res.writeHead(416, { 'Content-Range': `bytes */${stats.size}` }); res.end(); return; }
        const chunksize = (end - start) + 1;
        fs.createReadStream(filePath, { start, end }).pipe(res.writeHead(206, {
          'Content-Range': `bytes ${start}-${end}/${stats.size}`,
          'Accept-Ranges': 'bytes', 'Content-Length': chunksize, 'Content-Type': contentType,
        }));
      } else {
        res.writeHead(200, {
          'Content-Length': stats.size, 'Content-Type': contentType, 'Accept-Ranges': 'bytes',
          'Cache-Control': ['.html', '.js', '.webmanifest'].includes(ext) ? 'no-cache' : 'public, max-age=31536000'
        });
        fs.createReadStream(filePath).pipe(res);
      }
    });
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      if (!isSilent) console.log(`[!] المنفذ ${port} مشغول، جاري تجربة المنفذ ${port + 1}...`);
      createServer(port + 1);
    } else if (!isSilent) console.error('[!] خطأ في السيرفر:', err);
  });

  server.listen(port, '0.0.0.0', () => {
    const localUrl = `http://localhost:${port}`;
    const netAddrs = getNetworkAddresses();
    
    // فحص الاتصال بالإنترنت
    dns.lookup('google.com', (dnsErr) => {
      const isOnline = !dnsErr;
      if (!isSilent) {
        const st = loadDataStats();
        console.log('\n' + '='.repeat(68));
        console.log('   🚀  أكاديمية إتقان الإنجليزية — English Master Academy (Host Server)');
        console.log('='.repeat(68));
        console.log('   📌 المحتوى: ' + st.levels + ' مستويات (A0→C1) · ' + st.tracks + ' مساراً · ' + st.lessons + ' درساً · فيديو مرجعي موثّق (youtu.be/' + st.videoId + ')');
        console.log('   📝 ' + st.exercises + ' تمرينًا تفاعليًا · ' + st.vocab + ' مفردة وبطاقة تعليمية مع مراجعة ذكية');
        console.log('-'.repeat(68));
        if (isOnline) {
          console.log('   🌐 [✓] حالة الاتصال بالإنترنت: مُتصل بنجاح');
          console.log('       فيديوهات يوتيوب والمشغلات التفاعلية جاهزة للتشغيل المباشر.');
        } else {
          console.log('   ⚠️  [!] حالة الاتصال بالإنترنت: غير متصل (Offline Mode)');
          console.log('       التطبيق يعمل محلياً بالكامل؛ الفيديوهات تتطلب اتصالاً بالإنترنت.');
        }
        console.log('-'.repeat(68));
        console.log(`   💻 [1] رابط التشغيل المحلي على هذا الجهاز:\n       👉  ${localUrl}\n`);
        if (netAddrs.length > 0) {
          console.log('   📱 [2] رابط الهوت سبوت / الواي فاي (للهواتف والأجهزة المتصلة بنفس الشبكة):');
          for (const item of netAddrs) {
            console.log(`       👉  http://${item.ip}:${port}   [${item.iface}]`);
          }
          console.log('\n   💡 يمكنك فتح هذا الرابط من أي هاتف متصل بنفس شبكة الواي فاي أو الهوت سبوت!');
        }
        console.log('\n   اضغط [Ctrl + C] لإيقاف السيرفر في أي وقت.');
        console.log('='.repeat(68) + '\n');
      }
      openBrowser(localUrl);
    });
  });
}

createServer(DEFAULT_PORT);
