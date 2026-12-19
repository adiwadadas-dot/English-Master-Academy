'use strict';
/* ============================================================
   بناء قاعدة البيانات الثابتة js/data.js من ملفات المحتوى
   الاستخدام:  node tools/build-data.js
   المصدر: tools/levels/*.js  (A0 → C1)
   ============================================================ */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const LEVEL_FILES = ['a0.js', 'a1.js', 'a2.js', 'b1.js', 'b2.js', 'c1.js'];
const podcastBuilder = require('./podcast/build');
const { PODCAST } = require('./podcast/meta');

/* ---------- بيانات الفيديو المرجعي (موثّقة من صفحة يوتيوب) ---------- */
const VIDEO_ID = 'nSrjNHK6slw';
const VIDEO_URL = 'https://www.youtube.com/watch?v=' + VIDEO_ID;
const VIDEO_TITLE = 'اعطيني 100 ساعة وبخليك تتعلم الانجليزي من الصفر للاحتراف';
const VIDEO_CHANNEL = 'دليلك للانجليزي — عبدالرحمن حجازي';
const DURATION_SEC = 362536; // 100:42:16
const DURATION_MIN = Math.round(DURATION_SEC / 60); // 6042
const DURATION_LABEL = '100 ساعة و42 دقيقة';

/* الفصول الزمنية كما وردت في وصف الفيديو */
const CHAPTERS = [
  { label: 'المقدمة', t: 0, lv: null },
  { label: 'مستوى الأبجديات', t: 300, lv: 'A0' },
  { label: 'مستوى التأسيس', t: 68536, lv: 'A1' },
  { label: 'مستوى التواصل', t: 133020, lv: 'A2' },
  { label: 'مستوى الطلاقة', t: 191597, lv: 'B1' },
  { label: 'مستوى الثقة', t: 252806, lv: 'B2' },
  { label: 'مستوى الاحتراف', t: 309826, lv: 'C1' },
  { label: 'الختام', t: 362405, lv: null }
];

const SOURCE_DESC = 'الفيديو المرجعي للكورس: 100 ساعة و42 دقيقة من الشرح العربي المتسلسل لإنجليزية من الصفر (A0) إلى الاحتراف (C1) بأسلوب القصص، من قناة «دليلك للانجليزي» للأستاذ عبدالرحمن حجازي. كل درس في التطبيق يرتبط بالفصل الزمني لمستواه في هذا الفيديو، ثم يعيد تنظيم أفكاره في مسار قصير: مفردات، نطق، قواعد، أخطاء شائعة، حوارات وتمارين تفاعلية.';

/* ---------- أدوات مساعدة ---------- */
function fmtTs(sec) {
  sec = parseInt(sec, 10) || 0;
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
  return h ? (h + ':' + String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0')) : (m + ':' + String(s).padStart(2, '0'));
}

function chapterOf(code) {
  const ch = CHAPTERS.find((c) => c.lv === code);
  if (!ch) throw new Error('لا يوجد فصل زمني للمستوى ' + code);
  return ch;
}

/* ---------- بناء الدروس ---------- */
function buildLesson(lv, track, raw, idx) {
  const id = track.id + '-l' + (idx + 1);
  const ch = chapterOf(lv.code);
  /* إن كانت القصة محددة (قصص الفيديو) نفتح الفيديو عند توقيت القصة بالضبط، وإلا عند بداية فصل المستوى */
  const story = raw.story && typeof raw.story.t === 'number' ? raw.story : null;
  const startT = story ? story.t : ch.t;
  const lesson = {
    id: id,
    ar: raw.ar,
    en: raw.en,
    story: story,
    objectives: raw.objectives || [],
    sections: (raw.sections || []).map((s) => Object.assign({ h: s.h, p: (s.p || []).slice() }, s.sub ? { sub: s.sub } : {})),
    examples: raw.examples || [],
    pron: raw.pron || [],
    vocab: raw.vocab || [],
    grammar: raw.grammar || [],
    mistakes: raw.mistakes || [],
    dialogues: raw.dialogues || [],
    exercises: raw.exercises || [],
    homework: raw.homework || '',
    supplements: raw.supplements || []
  };
  if (!lesson.sections.length) throw new Error('الدرس ' + id + ' بلا أقسام');

  /* الفيديو الأساسي: نفس الفيديو المرجعي، مفتوحاً على بداية القصة أو فصل المستوى */
  lesson.sections[0].video = {
    id: VIDEO_ID,
    title: VIDEO_TITLE + ' — ' + (story ? 'القصة ' + story.n + ': ' + story.titleAr : ch.label + ' (' + lv.code + ')'),
    channel: VIDEO_CHANNEL,
    why: story
      ? 'القصة «' + story.titleEn + '» (' + story.titleAr + ') من كتاب ' + story.book + ' تبدأ عند ' + fmtTs(story.t) + ' في الفيديو المرجعي، وقاعدتها النحوية: ' + story.rule + '.'
      : 'المصدر الأساسي لهذا المستوى: شرح عربي متسلسل في الفيديو المرجعي يبدأ عند ' + fmtTs(ch.t) + '، وهذا الدرس يعيد تنظيم أفكاره بأسلوب مبسّط مع أمثلة وتمارين.',
    dur: DURATION_MIN,
    lang: 'ar',
    main: true,
    t: startT
  };

  /* توثيق المصادر داخل الدرس */
  lesson.sources = [{
    title: VIDEO_TITLE,
    channel: VIDEO_CHANNEL,
    why: story
      ? 'المصدر الأساسي (الفيديو الكامل ' + DURATION_LABEL + ')؛ القصة «' + story.titleEn + '» من كتاب ' + story.book + ' تبدأ عند ' + fmtTs(story.t) + '.'
      : 'المصدر الأساسي (الفيديو الكامل ' + DURATION_LABEL + ')؛ فصل «' + ch.label + '» يبدأ عند ' + fmtTs(ch.t) + '.',
    videoId: VIDEO_ID,
    main: true,
    cat: 'main',
    level: lv.code
  }];

  return lesson;
}

function buildLevel(mod) {
  if (!mod || !mod.code) throw new Error('ملف مستوى غير صالح');
  const lv = {
    code: mod.code,
    ar: mod.ar,
    en: mod.en,
    desc: mod.desc,
    color: mod.color,
    order: mod.order,
    chapter: chapterOf(mod.code).label,
    start: chapterOf(mod.code).t,
    tracks: []
  };
  (mod.tracks || []).forEach((t, ti) => {
    const track = {
      id: t.id,
      slug: t.slug,
      icon: t.icon,
      color: t.color || mod.color,
      ar: t.ar,
      en: t.en,
      desc: t.desc,
      lessons: (t.lessons || []).map((raw, li) => buildLesson(lv, t, raw, li))
    };
    lv.tracks.push(track);
  });
  return lv;
}

/* ---------- التنفيذ ---------- */
function main() {
  const levels = [];
  LEVEL_FILES.forEach((file) => {
    const full = path.join(__dirname, 'levels', file);
    if (!fs.existsSync(full)) throw new Error('ملف المستوى غير موجود: tools/levels/' + file);
    const mod = require(full);
    const lv = buildLevel(mod);
    levels.push(lv);
  });
  levels.sort((a, b) => a.order - b.order);

  /* إلحاق مسارات بودكاست «10 ساعات لتعلم الإنجليزية من الصفر» (الدفعة الأولى) بعد مسارات كل مستوى */
  levels.forEach((lv) => {
    podcastBuilder.tracksForLevel(lv.code, lv.color).forEach((t) => lv.tracks.push(t));
  });

  const data = {
    app: 'english-master-academy',
    version: 1,
    generated: new Date().toISOString(),
    source: {
      videoId: VIDEO_ID,
      url: VIDEO_URL,
      title: VIDEO_TITLE,
      channel: VIDEO_CHANNEL,
      durMin: DURATION_MIN,
      durationLabel: DURATION_LABEL,
      totalSec: DURATION_SEC,
      desc: SOURCE_DESC,
      chapters: CHAPTERS
    },
    podcast: {
      title: PODCAST.title,
      channel: PODCAST.channel,
      videoId: PODCAST.videoId,
      url: PODCAST.url,
      totalSec: PODCAST.totalSec,
      durMin: PODCAST.durMin,
      durationLabel: PODCAST.durationLabel,
      episodes: PODCAST.episodes,
      desc: 'الحلقات 1–22 من بودكاست «10 ساعات لتعلم الإنجليزية من الصفر» من قناة «دليلك للانجليزي» للأستاذ عبدالرحمن حجازي، موزعة على المستويات حسب الصعوبة الفعلية لكل حلقة (A0 → B2) ومدمجة كمسارات مستقلة بعد مسارات كل مستوى. كل حلقة درس كامل: شرح وأمثلة ونطق ومفردات وقاعدة وحواران وتمارين، مع فتح الفيديو عند بداية الحلقة بالثاني الدقيق.'
    },
    levels: levels
  };

  const out = path.join(ROOT, 'js', 'data.js');
  fs.writeFileSync(out, 'window.EMA_DATA = ' + JSON.stringify(data) + ';\n', 'utf8');

  /* إحصائيات سريعة */
  let tracks = 0, lessons = 0, exercises = 0, vocab = 0, dialogues = 0;
  levels.forEach((lv) => lv.tracks.forEach((t) => {
    tracks++; lessons += t.lessons.length;
    t.lessons.forEach((l) => { exercises += l.exercises.length; vocab += l.vocab.length; dialogues += l.dialogues.length; });
  }));
  console.log('[build-data] levels=' + levels.length + ' tracks=' + tracks + ' lessons=' + lessons +
    ' exercises=' + exercises + ' vocab=' + vocab + ' dialogues=' + dialogues);
  levels.forEach((lv) => {
    const lc = lv.tracks.reduce((a, t) => a + t.lessons.length, 0);
    console.log('  ' + lv.code + ' · ' + lv.ar + ' — ' + lv.tracks.length + ' مساراً · ' + lc + ' درساً · يبدأ عند ' + fmtTs(lv.start));
  });
  console.log('[build-data] wrote ' + out + ' (' + fs.statSync(out).size + ' bytes)');
}

if (require.main === module) main();
module.exports = { CHAPTERS, VIDEO_ID, fmtTs };
