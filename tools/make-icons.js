'use strict';
/**
 * يولّد أيقونات تطبيق «أكاديمية إتقان الإنجليزية» (PNG) بدون أدوات خارجية
 * سوى حزمة @napi-rs/canvas. التشغيل:  node tools/make-icons.js
 *
 * الهوية: قوس ذهبي + مونوغرام En بخط Amiri + كتاب مفتوح
 * الخلفية: زمردي عميق متدرّج مع توهّج ذهبي علوي.
 */
const fs = require('fs');
const path = require('path');
const { createCanvas, GlobalFonts } = require('@napi-rs/canvas');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'icons');
fs.mkdirSync(OUT, { recursive: true });

/* خط Amiri لكتابة المونوغرام بلمسة كلاسيكية */
const FONT_DIR = path.join(ROOT, 'fonts');
try {
  if (fs.existsSync(path.join(FONT_DIR, 'amiri-700-latin.woff2'))) {
    GlobalFonts.registerFromPath(path.join(FONT_DIR, 'amiri-700-latin.woff2'), 'AmiriIcon');
  }
} catch (e) { /* الخط الاحتياطي Georgia */ }
const SERIF = GlobalFonts.has && GlobalFonts.has('AmiriIcon') ? 'AmiriIcon' : 'Georgia, "Times New Roman", serif';

function roundRect(ctx, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/* نجمة ثمانية الأطراف (زخرفة إسلامية مبسّطة) */
function eightStar(ctx, cx, cy, r, inner) {
  ctx.beginPath();
  for (let i = 0; i < 16; i++) {
    const ang = (Math.PI / 8) * i - Math.PI / 2;
    const rad = i % 2 === 0 ? r : inner;
    const x = cx + Math.cos(ang) * rad;
    const y = cy + Math.sin(ang) * rad;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

function drawIcon(size, opts) {
  opts = opts || {};
  const maskable = !!opts.maskable;
  const fullBleed = maskable || !!opts.square;
  const c = createCanvas(size, size);
  const ctx = c.getContext('2d');
  const S = size;

  /* ---------- الخلفية ---------- */
  ctx.save();
  if (!fullBleed) {
    roundRect(ctx, 0, 0, S, S, S * 0.225);
    ctx.clip();
  }
  const bg = ctx.createLinearGradient(0, 0, S * 0.62, S);
  bg.addColorStop(0, '#12A594');
  bg.addColorStop(0.42, '#0B7A70');
  bg.addColorStop(0.78, '#07534D');
  bg.addColorStop(1, '#052E2B');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, S, S);

  /* توهّج ذهبي علوي */
  const glow = ctx.createRadialGradient(S * 0.82, S * 0.04, 0, S * 0.82, S * 0.04, S * 0.86);
  glow.addColorStop(0, 'rgba(244,214,130,0.40)');
  glow.addColorStop(0.55, 'rgba(233,196,106,0.10)');
  glow.addColorStop(1, 'rgba(233,196,106,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, S, S);

  /* أقواس معمارية خفيفة أعلى اليمين */
  ctx.strokeStyle = 'rgba(244,214,130,0.20)';
  ctx.lineWidth = Math.max(1.5, S * 0.009);
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(S * 1.04, S * 0.01, S * (0.40 + i * 0.13), 0.16 * Math.PI, 0.5 * Math.PI);
    ctx.stroke();
  }

  /* نمط نقاط دقيق */
  ctx.fillStyle = 'rgba(255,248,235,0.05)';
  const step = S * 0.072;
  for (let y = step; y < S; y += step) {
    for (let x = step; x < S; x += step) {
      ctx.beginPath();
      ctx.arc(x, y, Math.max(0.7, S * 0.0032), 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();

  /* ---------- إطار ذهبي ---------- */
  if (!maskable) {
    ctx.save();
    roundRect(ctx, S * 0.052, S * 0.052, S * 0.896, S * 0.896, S * 0.185);
    ctx.strokeStyle = 'rgba(244,214,130,0.52)';
    ctx.lineWidth = Math.max(1.2, S * 0.0095);
    ctx.stroke();
    ctx.restore();
  }

  /* ---------- القوس الذهبي حول المونوغرام ---------- */
  const cx = S / 2;
  const cy = S * (maskable ? 0.455 : 0.455);
  const arcR = S * (maskable ? 0.245 : 0.285);
  ctx.save();
  ctx.lineCap = 'round';
  const arcGrad = ctx.createLinearGradient(cx - arcR, cy - arcR, cx + arcR, cy + arcR);
  arcGrad.addColorStop(0, 'rgba(251,240,200,0.20)');
  arcGrad.addColorStop(0.5, 'rgba(244,214,130,0.95)');
  arcGrad.addColorStop(1, 'rgba(185,138,38,0.20)');
  ctx.strokeStyle = arcGrad;
  ctx.lineWidth = Math.max(1.6, S * 0.014);
  ctx.beginPath();
  ctx.arc(cx, cy + S * 0.012, arcR, Math.PI * 1.12, Math.PI * 1.88);
  ctx.stroke();
  ctx.restore();

  /* نجمة صغيرة أعلى القوس */
  ctx.save();
  ctx.fillStyle = 'rgba(247,224,150,0.95)';
  eightStar(ctx, cx, cy - arcR - S * 0.012, S * 0.035, S * 0.016);
  ctx.fill();
  ctx.restore();

  /* ---------- المونوغرام En ---------- */
  const fs1 = S * (maskable ? 0.37 : 0.42);
  ctx.save();
  ctx.font = '700 ' + fs1 + 'px ' + SERIF;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const ty = cy + S * 0.045;
  ctx.shadowColor = 'rgba(0,0,0,0.38)';
  ctx.shadowBlur = S * 0.03;
  ctx.shadowOffsetY = S * 0.016;
  const gold = ctx.createLinearGradient(0, ty - fs1 * 0.46, 0, ty + fs1 * 0.46);
  gold.addColorStop(0, '#FFF7D6');
  gold.addColorStop(0.40, '#F2D27C');
  gold.addColorStop(0.72, '#D9AE43');
  gold.addColorStop(1, '#B0811F');
  ctx.fillStyle = gold;
  ctx.fillText('En', cx, ty);
  ctx.restore();

  /* ---------- كتاب مفتوح ---------- */
  const bookY = S * (maskable ? 0.705 : 0.705);
  const bw = S * (maskable ? 0.33 : 0.38);
  const bh = S * (maskable ? 0.075 : 0.085);
  ctx.save();
  ctx.translate(cx, bookY);
  const pageGrad = ctx.createLinearGradient(-bw / 2, -bh, bw / 2, bh);
  pageGrad.addColorStop(0, '#FFF9EA');
  pageGrad.addColorStop(1, '#EAD9AE');
  ctx.fillStyle = pageGrad;
  ctx.strokeStyle = 'rgba(120,86,20,0.35)';
  ctx.lineWidth = Math.max(0.8, S * 0.004);
  /* الصفحة اليمنى */
  ctx.beginPath();
  ctx.moveTo(0, -bh * 0.18);
  ctx.quadraticCurveTo(bw * 0.24, -bh * 0.62, bw * 0.5, -bh * 0.34);
  ctx.lineTo(bw * 0.5, bh * 0.42);
  ctx.quadraticCurveTo(bw * 0.24, bh * 0.12, 0, bh * 0.38);
  ctx.closePath();
  ctx.fill(); ctx.stroke();
  /* الصفحة اليسرى */
  ctx.beginPath();
  ctx.moveTo(0, -bh * 0.18);
  ctx.quadraticCurveTo(-bw * 0.24, -bh * 0.62, -bw * 0.5, -bh * 0.34);
  ctx.lineTo(-bw * 0.5, bh * 0.42);
  ctx.quadraticCurveTo(-bw * 0.24, bh * 0.12, 0, bh * 0.38);
  ctx.closePath();
  ctx.fill(); ctx.stroke();
  /* خط منتصف الكتاب */
  ctx.beginPath();
  ctx.moveTo(0, -bh * 0.18);
  ctx.lineTo(0, bh * 0.38);
  ctx.strokeStyle = 'rgba(120,86,20,0.45)';
  ctx.stroke();
  /* سطور الصفحات */
  ctx.strokeStyle = 'rgba(120,86,20,0.22)';
  ctx.lineWidth = Math.max(0.6, S * 0.0028);
  for (let i = 0; i < 2; i++) {
    const yy = -bh * 0.02 + i * bh * 0.22;
    ctx.beginPath();
    ctx.moveTo(bw * 0.09, yy);
    ctx.quadraticCurveTo(bw * 0.26, yy - bh * 0.10, bw * 0.42, yy - bh * 0.03);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-bw * 0.09, yy);
    ctx.quadraticCurveTo(-bw * 0.26, yy - bh * 0.10, -bw * 0.42, yy - bh * 0.03);
    ctx.stroke();
  }
  ctx.restore();

  /* خط ذهبي سفلي */
  ctx.save();
  const lw = S * 0.16;
  const ly = S * (maskable ? 0.795 : 0.80);
  const lg = ctx.createLinearGradient(cx - lw / 2, 0, cx + lw / 2, 0);
  lg.addColorStop(0, 'rgba(244,214,130,0)');
  lg.addColorStop(0.5, 'rgba(244,214,130,0.85)');
  lg.addColorStop(1, 'rgba(244,214,130,0)');
  ctx.fillStyle = lg;
  ctx.fillRect(cx - lw / 2, ly, lw, Math.max(1.2, S * 0.006));
  ctx.restore();

  return c.toBuffer('image/png');
}

/* ---------- غلاف المشاركة 1200×630 ---------- */
function drawCover(w, h) {
  const c = createCanvas(w, h);
  const ctx = c.getContext('2d');
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#0A4A44');
  bg.addColorStop(0.55, '#0B6E65');
  bg.addColorStop(1, '#062E2B');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  const glow = ctx.createRadialGradient(w * 0.84, h * 0.06, 0, w * 0.84, h * 0.06, w * 0.7);
  glow.addColorStop(0, 'rgba(244,214,130,0.30)');
  glow.addColorStop(1, 'rgba(244,214,130,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  /* زخارف أقواس */
  ctx.strokeStyle = 'rgba(244,214,130,0.16)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.arc(w * 1.02, -h * 0.04, h * (0.5 + i * 0.16), 0.55 * Math.PI, 0.95 * Math.PI);
    ctx.stroke();
  }

  /* الأيقونة */
  const iconSize = 250;
  const icon = drawIcon(iconSize, {});
  const img = c.getContext('2d');
  /* napi-rs canvas: استخدم loadImage */
  const { loadImage } = require('@napi-rs/canvas');
  return loadImage(icon).then((im) => {
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.35)';
    ctx.shadowBlur = 40;
    ctx.shadowOffsetY = 16;
    ctx.drawImage(im, 86, (h - iconSize) / 2, iconSize, iconSize);
    ctx.restore();

    ctx.direction = 'rtl';
    ctx.textAlign = 'right';
    ctx.fillStyle = '#F6E7C6';
    ctx.font = '700 66px ' + SERIF;
    ctx.fillText('أكاديمية إتقان الإنجليزية', w - 92, h / 2 - 26);

    ctx.fillStyle = 'rgba(246,231,198,0.82)';
    ctx.font = '500 30px "Segoe UI", Tahoma, sans-serif';
    ctx.fillText('من A0 إلى C1 · 210 دروس · 1890 تمريناً · دون إنترنت', w - 92, h / 2 + 34);

    ctx.fillStyle = 'rgba(244,214,130,0.95)';
    ctx.font = '600 24px "Segoe UI", Tahoma, sans-serif';
    ctx.fillText('English Master Academy', w - 92, h / 2 + 88);

    return c.toBuffer('image/png');
  });
}

const jobs = [
  ['favicon-64.png', 64, {}],
  ['favicon-32.png', 32, {}],
  ['apple-touch-icon.png', 180, { square: true }],
  ['icon-192.png', 192, {}],
  ['icon-512.png', 512, {}],
  ['maskable-512.png', 512, { maskable: true }]
];

(async () => {
  for (const [name, size, opts] of jobs) {
    fs.writeFileSync(path.join(OUT, name), drawIcon(size, opts));
    console.log('✓', name, size + 'px');
  }
  fs.writeFileSync(path.join(OUT, 'og-cover.png'), await drawCover(1200, 630));
  console.log('✓ og-cover.png 1200×630');
  /* نسخة 1024 للمتجر/العرض */
  fs.writeFileSync(path.join(OUT, 'icon-1024.png'), drawIcon(1024, {}));
  console.log('✓ icon-1024.png 1024px');
})();
