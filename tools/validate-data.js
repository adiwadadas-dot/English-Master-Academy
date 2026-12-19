'use strict';
/* ============================================================
   فحص شامل لقاعدة البيانات المبنية js/data.js
   الاستخدام:  node tools/validate-data.js
   ============================================================ */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const DATA_FILE = path.join(ROOT, 'js', 'data.js');
const errors = [];
const warnings = [];
const partial = process.argv.includes('--allow-partial'); /* أثناء إعادة البناء التدريجي: الاختلاف في أعداد المستويات تحذير لا خطأ */
const err = (m) => errors.push(m);
const warn = (m) => warnings.push(m);
const isStr = (x) => typeof x === 'string' && x.trim().length > 0;
const hasArabic = (s) => /[\u0600-\u06FF]/.test(String(s || ''));
const ARABIC_RE = /[\u0600-\u06FF]/;

/* نفس دالة norm المستخدمة في js/app.js */
function norm(s) {
  return String(s || '').toLowerCase().trim()
    .replace(/[.,!?;:«»"']/g, '').replace(/\s+/g, ' ')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

/* ---------- تحميل البيانات ---------- */
if (!fs.existsSync(DATA_FILE)) {
  console.error('MISSING js/data.js — run: node tools/build-data.js');
  process.exit(1);
}
const raw = fs.readFileSync(DATA_FILE, 'utf8');
const ctx = { window: {} };
vm.createContext(ctx);
try { vm.runInContext(raw, ctx); } catch (e) { console.error('data.js is not valid JS: ' + e.message); process.exit(1); }
const D = ctx.window.EMA_DATA;
if (!D) { console.error('window.EMA_DATA not found'); process.exit(1); }

/* أعداد المسارات الأصلية (تبقى كما هي) + مسارات بودكاست «10 ساعات» الموزعة حسب الصعوبة */
const EXPECT_TRACKS = { A0: 7, A1: 7, A2: 7, B1: 7, B2: 7, C1: 7 };
const EXPECT_LESSONS = { A0: 35, A1: 35, A2: 35, B1: 35, B2: 35, C1: 35 };
const EXPECT_PODCAST_TRACKS = { A0: 1, A1: 4, A2: 4, B1: 9, B2: 4, C1: 0 };
const EXPECT_PODCAST_EPISODES = { A0: [1], A1: [8, 2, 7, 4], A2: [5, 6, 10, 11], B1: [3, 9, 12, 13, 14, 15, 16, 17, 18], B2: [21, 19, 20, 22], C1: [] };
const LEVEL_ORDER = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1'];
const EX_TYPES = ['mcq', 'listen', 'fill', 'order', 'translate', 'correct', 'writing', 'speaking'];
const SKILLS = ['grammar', 'vocabulary', 'vocab', 'reading', 'listening', 'writing', 'speaking', 'pronunciation', 'culture', 'conversation', 'argumentation', 'analysis'];
const CHAPTERS_EXPECT = { A0: 300, A1: 68536, A2: 133020, B1: 191597, B2: 252806, C1: 309826 };
const VIDEO_ID = 'nSrjNHK6slw';
const PODCAST_VIDEO_ID = 'V4K5F1LW-Og';
const PODCAST_SEC = 37873; /* 10:31:13 */
const PODCAST_DUR_MIN = 631;
const PODCAST_EPISODES = 22;
const ALLOWED_VIDEO_IDS = [VIDEO_ID, PODCAST_VIDEO_ID];

function fmtTs(sec) {
  sec = parseInt(sec, 10) || 0;
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
  return h ? (h + ':' + String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0')) : (m + ':' + String(s).padStart(2, '0'));
}

/* ---------- أعلى المستوى ---------- */
if (D.app !== 'english-master-academy') err('app != english-master-academy (' + D.app + ')');
if (D.version !== 1) err('version != 1');
if (!isStr(D.generated) || isNaN(Date.parse(D.generated))) err('generated is not ISO date');
if (!D.source) err('source missing');
else {
  const S = D.source;
  if (S.videoId !== VIDEO_ID) err('source.videoId wrong');
  if (S.url !== 'https://www.youtube.com/watch?v=' + VIDEO_ID) err('source.url wrong');
  if (S.durMin !== 6042) err('source.durMin != 6042 (' + S.durMin + ')');
  if (!Array.isArray(S.chapters) || S.chapters.length < 8) err('source.chapters incomplete');
  else {
    let prev = -1;
    S.chapters.forEach((c, i) => {
      if (!isStr(c.label)) err('chapter ' + i + ' label missing');
      if (!(typeof c.t === 'number' && c.t > prev)) err('chapter ' + i + ' timestamp not increasing (' + c.t + ')');
      prev = c.t;
      if (i > 0 && c.t >= 362536) err('chapter ' + i + ' beyond video duration');
    });
    ['A0', 'A1', 'A2', 'B1', 'B2', 'C1'].forEach((code) => {
      const c = S.chapters.find((x) => x.lv === code);
      if (!c) err('chapter for ' + code + ' missing');
      else if (c.t !== CHAPTERS_EXPECT[code]) err('chapter ' + code + ' t=' + c.t + ' expected ' + CHAPTERS_EXPECT[code]);
    });
  }
}
if (!D.podcast) err('podcast meta missing');
else {
  const P = D.podcast;
  if (!isStr(P.title) || !isStr(P.channel) || !isStr(P.desc) || !isStr(P.durationLabel)) err('podcast meta missing text fields');
  if (P.videoId !== PODCAST_VIDEO_ID) err('podcast.videoId wrong (' + P.videoId + ')');
  if (P.url !== 'https://www.youtube.com/watch?v=' + PODCAST_VIDEO_ID) err('podcast.url wrong (' + P.url + ')');
  if (P.totalSec !== PODCAST_SEC) err('podcast.totalSec != ' + PODCAST_SEC + ' (' + P.totalSec + ')');
  if (P.durMin !== PODCAST_DUR_MIN) err('podcast.durMin != ' + PODCAST_DUR_MIN + ' (' + P.durMin + ')');
  if (P.episodes !== PODCAST_EPISODES) err('podcast.episodes != ' + PODCAST_EPISODES + ' (' + P.episodes + ')');
}
if (!Array.isArray(D.levels)) { err('levels missing'); finish(); }
if (D.levels.length !== 6) err('expected 6 levels, got ' + D.levels.length);

/* ---------- المستويات ---------- */
const seenLessonIds = new Set();
const seenTrackIds = new Set();
const seenVocab = {};
const seenPodcastEpisodes = new Set();
let totalTracks = 0, totalBaseTracks = 0, totalPodcastTracks = 0, totalLessons = 0, totalEx = 0, totalVocab = 0, totalDialogueLines = 0;
const exTypeCount = {};
EX_TYPES.forEach((t) => { exTypeCount[t] = 0; });

D.levels.forEach((lv, li) => {
  const p = 'level[' + lv.code + ']';
  if (lv.code !== LEVEL_ORDER[li]) err(p + ' order: expected ' + LEVEL_ORDER[li] + ', got ' + lv.code);
  if (!isStr(lv.ar) || !isStr(lv.en) || !isStr(lv.desc)) err(p + ' missing ar/en/desc');
  if (!/^#[0-9a-fA-F]{6}$/.test(lv.color || '')) err(p + ' bad color ' + lv.color);
  if (!Array.isArray(lv.tracks)) { err(p + ' tracks missing'); return; }
  const expectedTracks = EXPECT_TRACKS[lv.code] + EXPECT_PODCAST_TRACKS[lv.code];
  if (lv.tracks.length !== expectedTracks) (partial ? warn : err)(p + ' expected ' + expectedTracks + ' tracks (' + EXPECT_TRACKS[lv.code] + ' base + ' + EXPECT_PODCAST_TRACKS[lv.code] + ' podcast), got ' + lv.tracks.length);
  let lc = 0, lvBase = 0, lvPodcast = 0;
  const lvEpisodes = [];

  lv.tracks.forEach((t, ti) => {
    const tp = p + '.track[' + t.id + ']';
    const isPodcast = t.kind === 'podcast';
    totalTracks++;
    if (!/^[a-z0-9]+-t\d+$/.test(t.id || '')) err(tp + ' bad track id');
    if (seenTrackIds.has(t.id)) err(tp + ' duplicate track id');
    seenTrackIds.add(t.id);
    if (t.id && t.id.indexOf(lv.code.toLowerCase() + '-t') !== 0) err(tp + ' id prefix mismatch');
    ['slug', 'icon', 'ar', 'en', 'desc', 'color'].forEach((k) => { if (!isStr(t[k])) err(tp + ' missing ' + k); });
    if (isPodcast) {
      lvPodcast++; totalPodcastTracks++;
      if (ti < EXPECT_TRACKS[lv.code]) err(tp + ' podcast track must come after the ' + EXPECT_TRACKS[lv.code] + ' base tracks');
      const expectedPID = lv.code.toLowerCase() + '-t' + (EXPECT_TRACKS[lv.code] + lvPodcast);
      if (t.id !== expectedPID) err(tp + ' podcast track id=' + t.id + ' expected ' + expectedPID);
      if (!Number.isInteger(t.episode) || t.episode < 1 || t.episode > PODCAST_EPISODES) err(tp + ' episode invalid (' + t.episode + ')');
      else {
        if (seenPodcastEpisodes.has(t.episode)) err(tp + ' duplicate podcast episode ' + t.episode);
        seenPodcastEpisodes.add(t.episode);
        lvEpisodes.push(t.episode);
        if (isStr(t.en) && t.en.indexOf('Podcast Ep ' + t.episode + ':') !== 0) err(tp + ' podcast en title mismatch (' + t.en + ')');
      }
      if (t.videoId !== PODCAST_VIDEO_ID) err(tp + ' videoId wrong (' + t.videoId + ')');
      if (!(typeof t.tStart === 'number' && typeof t.tEnd === 'number' && t.tStart >= 0 && t.tStart < t.tEnd && t.tEnd <= PODCAST_SEC)) err(tp + ' tStart/tEnd invalid (' + t.tStart + '..' + t.tEnd + ')');
      else if (t.tLabel !== fmtTs(t.tStart) + ' – ' + fmtTs(t.tEnd)) err(tp + ' tLabel mismatch (' + t.tLabel + ')');
      if (t.icon !== 'headphones') err(tp + ' podcast icon must be headphones (' + t.icon + ')');
      if (isStr(t.ar) && t.ar.indexOf('بودكاست') < 0) err(tp + ' podcast ar title must mention بودكاست');
      if (!Array.isArray(t.lessons) || t.lessons.length !== 1) err(tp + ' podcast track must have exactly 1 lesson (' + (t.lessons || []).length + ')');
    } else {
      lvBase++; totalBaseTracks++;
      if (t.kind !== undefined) err(tp + ' unexpected track kind (' + t.kind + ')');
      if (ti >= EXPECT_TRACKS[lv.code]) err(tp + ' base track beyond the expected ' + EXPECT_TRACKS[lv.code] + ' base tracks');
    }
    if (!Array.isArray(t.lessons) || !t.lessons.length) { err(tp + ' has no lessons'); return; }

    t.lessons.forEach((l, idx) => {
      const lp = tp + '.lesson[' + (idx + 1) + ']';
      totalLessons++; lc++;
      const expectedId = t.id + '-l' + (idx + 1);
      if (l.id !== expectedId) err(lp + ' id=' + l.id + ' expected ' + expectedId);
      if (seenLessonIds.has(l.id)) err(lp + ' duplicate id');
      seenLessonIds.add(l.id);
      if (!isStr(l.ar) || !isStr(l.en)) err(lp + ' missing ar/en');
      if (!Array.isArray(l.objectives) || l.objectives.length < 3) err(lp + ' objectives < 3');
      if (!Array.isArray(l.sections) || l.sections.length < 2) err(lp + ' sections < 2');
      else l.sections.forEach((s, si) => {
        if (!isStr(s.h)) err(lp + '.sections[' + si + '] no heading');
        if (!Array.isArray(s.p) || s.p.length < 2) err(lp + '.sections[' + si + '] paragraphs < 2');
        else s.p.forEach((x, xi) => { if (!isStr(x)) err(lp + '.sections[' + si + '].p[' + xi + '] empty'); });
      });
      if (!Array.isArray(l.examples) || l.examples.length < 5) err(lp + ' examples < 5');
      else l.examples.forEach((e, ei) => { if (!isStr(e.en) || !isStr(e.ar)) err(lp + '.examples[' + ei + '] bad'); else if (!ARABIC_RE.test(e.ar)) err(lp + '.examples[' + ei + '] ar has no Arabic'); });
      if (!Array.isArray(l.pron) || l.pron.length < 4) err(lp + ' pron < 4');
      else l.pron.forEach((pr, pi) => { if (!isStr(pr.w) || !isStr(pr.ipa) || !isStr(pr.approx)) err(lp + '.pron[' + pi + '] bad'); });
      if (!Array.isArray(l.vocab) || l.vocab.length < 8) err(lp + ' vocab < 8 (' + (l.vocab || []).length + ')');
      else l.vocab.forEach((v, vi) => {
        if (!isStr(v.en) || !isStr(v.ar) || !isStr(v.pos) || !isStr(v.ipa) || !isStr(v.exEn) || !isStr(v.exAr)) err(lp + '.vocab[' + vi + '] missing fields (' + v.en + ')');
        const vk = norm(v.en);
        seenVocab[vk] = (seenVocab[vk] || 0) + 1;
      });
      if (!Array.isArray(l.grammar) || l.grammar.length < 1) err(lp + ' grammar < 1');
      else l.grammar.forEach((g, gi) => {
        if (!isStr(g.tAr) || !isStr(g.tEn)) err(lp + '.grammar[' + gi + '] missing titles');
        if (!Array.isArray(g.body) || g.body.length < 2) err(lp + '.grammar[' + gi + '] body < 2');
        if (!Array.isArray(g.ex) || g.ex.length < 2) err(lp + '.grammar[' + gi + '] ex < 2');
      });
      if (!Array.isArray(l.mistakes) || l.mistakes.length < 3) err(lp + ' mistakes < 3');
      else l.mistakes.forEach((m, mi) => { if (!isStr(m.wrong) || !isStr(m.right) || !isStr(m.why)) err(lp + '.mistakes[' + mi + '] bad'); });
      if (!Array.isArray(l.dialogues) || l.dialogues.length < 1) err(lp + ' dialogues < 1');
      else l.dialogues.forEach((d, di) => {
        if (!isStr(d.title) || !isStr(d.ctx)) err(lp + '.dialogues[' + di + '] missing title/ctx');
        if (!Array.isArray(d.lines) || d.lines.length < 5) err(lp + '.dialogues[' + di + '] lines < 5');
        else d.lines.forEach((ln, lni) => { if (!isStr(ln.who) || !isStr(ln.en) || !isStr(ln.ar)) err(lp + '.dialogues[' + di + '].lines[' + lni + '] bad'); else totalDialogueLines++; });
      });
      if (!isStr(l.homework)) err(lp + ' homework missing');

      /* الفيديو والمصادر */
      const v = l.sections && l.sections[0] && l.sections[0].video;
      if (!v) err(lp + ' sections[0].video missing');
      else {
        if (isPodcast) {
          if (l.story !== null) err(lp + ' podcast lesson story must be null');
          if (v.id !== PODCAST_VIDEO_ID) err(lp + ' podcast video.id wrong (' + v.id + ')');
          if (v.t !== t.tStart) err(lp + ' podcast video.t=' + v.t + ' expected track.tStart=' + t.tStart);
          if (v.dur !== PODCAST_DUR_MIN) err(lp + ' podcast video.dur != ' + PODCAST_DUR_MIN + ' (' + v.dur + ')');
        } else {
          if (v.id !== VIDEO_ID) err(lp + ' video.id wrong (' + v.id + ')');
          if (l.story) {
            /* درس قصة: يجب أن يفتح الفيديو عند توقيت القصة بالضبط، ضمن نطاق فصل المستوى */
            const st = l.story;
            if (!(Number.isInteger(st.n) && st.n > 0)) err(lp + ' story.n invalid');
            if (!(typeof st.t === 'number' && st.t >= CHAPTERS_EXPECT[lv.code] && st.t < 362536)) err(lp + ' story.t out of level range: ' + st.t);
            if (!isStr(st.titleEn) || !isStr(st.titleAr) || !isStr(st.book) || !isStr(st.rule)) err(lp + ' story missing title/book/rule');
            if (v.t !== st.t) err(lp + ' video.t=' + v.t + ' expected story.t=' + st.t);
          } else if (v.t !== CHAPTERS_EXPECT[lv.code]) err(lp + ' video.t=' + v.t + ' expected ' + CHAPTERS_EXPECT[lv.code]);
          if (v.dur !== 6042) err(lp + ' video.dur != 6042');
        }
        if (v.main !== true) err(lp + ' video.main not true');
        if (!isStr(v.title) || !isStr(v.channel) || !isStr(v.why)) err(lp + ' video missing title/channel/why');
        if (v.lang !== 'ar') err(lp + ' video.lang != ar');
      }
      const expectedSourceVideo = isPodcast ? PODCAST_VIDEO_ID : VIDEO_ID;
      if (!Array.isArray(l.sources) || l.sources.length < 1) err(lp + ' sources missing');
      else l.sources.forEach((s, si) => {
        if (s.videoId !== expectedSourceVideo) err(lp + '.sources[' + si + '] videoId wrong (' + s.videoId + ' expected ' + expectedSourceVideo + ')');
        if (!isStr(s.title) || !isStr(s.channel) || !isStr(s.why)) err(lp + '.sources[' + si + '] missing fields');
      });

      /* التمارين */
      if (!Array.isArray(l.exercises) || l.exercises.length < 8) { err(lp + ' exercises < 8 (' + (l.exercises || []).length + ')'); return; }
      const seenTypes = new Set();
      l.exercises.forEach((q, qi) => {
        const qp = lp + '.ex[' + (qi + 1) + ':' + q.t + ']';
        totalEx++;
        if (!EX_TYPES.includes(q.t)) { err(qp + ' unknown type'); return; }
        if (q.skill && !SKILLS.includes(q.skill)) err(qp + ' unknown skill ' + q.skill);
        if (!isStr(q.q)) warn(qp + ' empty question text');
        if (q.why !== undefined && !isStr(q.why)) warn(qp + ' empty why');
        seenTypes.add(q.t); exTypeCount[q.t]++;
        if (q.t === 'mcq' || q.t === 'listen') {
          if (!Array.isArray(q.opts) || q.opts.length !== 4) err(qp + ' opts must be 4');
          else {
            q.opts.forEach((o, oi) => { if (!isStr(String(o))) err(qp + ' empty option ' + oi); });
            const normOpts = q.opts.map((o) => String(o));
            if (new Set(normOpts).size !== 4) err(qp + ' duplicate options: ' + q.opts.join(' | '));
            if (!(Number.isInteger(q.a) && q.a >= 0 && q.a < 4)) err(qp + ' answer index invalid: ' + q.a);
            if (q.t === 'listen' && !isStr(q.audio)) err(qp + ' listen.audio missing');
            if (q.t === 'listen' && q.audio && q.opts[q.a] !== undefined) {
              /* audio is the source sentence, the correct option is usually its meaning/paraphrase */
            }
          }
        } else if (q.t === 'fill') {
          if (!isStr(q.en) || q.en.indexOf('____') < 0) err(qp + ' fill.en must contain ____');
          if (!isStr(q.ans)) err(qp + ' fill.ans missing');
          if (hasArabic(q.ans)) err(qp + ' fill.ans contains Arabic');
          if (q.alts && !Array.isArray(q.alts)) err(qp + ' fill.alts not array');
          if (q.alts && q.alts.some((x) => norm(x) === norm(q.ans))) warn(qp + ' alts duplicates ans');
        } else if (q.t === 'order') {
          if (!Array.isArray(q.words) || q.words.length < 4) err(qp + ' order.words too short');
          else {
            q.words.forEach((w, wi) => { if (!isStr(w)) err(qp + ' order word ' + wi + ' empty'); if (ARABIC_RE.test(w)) err(qp + ' order word has Arabic: ' + w); if (/^\s|\s$/.test(w)) err(qp + ' order word has edge space: "' + w + '"'); });
            if (q.words.join(' ').split(/\s+/).length !== q.words.length) err(qp + ' order words contain internal spaces');
            if (!/[.!?]$/.test(q.words[q.words.length - 1])) warn(qp + ' order sentence has no final punctuation');
            if (q.ans !== q.words.join(' ')) err(qp + ' order.ans mismatch');
          }
        } else if (q.t === 'translate' || q.t === 'correct') {
          if (!isStr(q.ans)) err(qp + ' ans missing');
          if (hasArabic(q.ans)) err(qp + ' ans contains Arabic');
          if (q.t === 'correct') {
            if (!isStr(q.en)) err(qp + ' correct.en missing');
            if (q.en && String(q.en).trim() === String(q.ans).trim()) err(qp + ' correct: en equals ans (no error fixed)');
            if (ARABIC_RE.test(q.en)) err(qp + ' correct.en contains Arabic');
          }
          if (q.alts && q.alts.some((x) => norm(x) === norm(q.ans))) warn(qp + ' alts duplicates ans');
        } else if (q.t === 'writing') {
          if (!(typeof q.min === 'number' && q.min > 0)) err(qp + ' writing.min invalid');
          if (!Array.isArray(q.kw) || q.kw.length < 1) err(qp + ' writing.kw missing');
          if (!isStr(q.sample)) err(qp + ' writing.sample missing');
          else if (Array.isArray(q.kw)) {
            const ws = q.sample.trim().split(/\s+/).map(norm);
            q.kw.forEach((k, ki) => {
              if (!isStr(k)) { err(qp + ' writing.kw[' + ki + '] empty'); return; }
              if (!ws.some((w) => w.indexOf(norm(k)) === 0)) err(qp + ' writing.kw "' + k + '" not found in sample (sample must contain all keywords)');
            });
            if (q.sample.trim().split(/\s+/).length < q.min) err(qp + ' writing.sample shorter than min (' + q.min + ')');
          }
        } else if (q.t === 'speaking') {
          if (!isStr(q.target)) err(qp + ' speaking.target missing');
          if (hasArabic(q.target)) err(qp + ' speaking.target contains Arabic');
        }
        /* فحوص عامة */
        if (q.ans !== undefined && Array.isArray(q.opts) && q.t !== 'order') {
          /* لا شيء */
        }
      });
      EX_TYPES.forEach((k) => { if (!seenTypes.has(k)) err(lp + ' missing exercise type: ' + k); });
    });
  });
  if (lvEpisodes.join(',') !== EXPECT_PODCAST_EPISODES[lv.code].join(',')) err(p + ' podcast episodes order=[' + lvEpisodes.join(',') + '] expected [' + EXPECT_PODCAST_EPISODES[lv.code].join(',') + ']');
  const expectedLessons = EXPECT_LESSONS[lv.code] + EXPECT_PODCAST_TRACKS[lv.code];
  if (lc !== expectedLessons) (partial ? warn : err)(p + ' expected ' + expectedLessons + ' lessons (' + EXPECT_LESSONS[lv.code] + ' base + ' + EXPECT_PODCAST_TRACKS[lv.code] + ' podcast), got ' + lc);
});
if (totalBaseTracks !== 42) err('expected 42 base tracks, got ' + totalBaseTracks);
if (totalPodcastTracks !== 22) err('expected 22 podcast tracks, got ' + totalPodcastTracks);
if (seenPodcastEpisodes.size !== PODCAST_EPISODES) err('expected ' + PODCAST_EPISODES + ' podcast episodes, got ' + seenPodcastEpisodes.size);
for (let ep = 1; ep <= PODCAST_EPISODES; ep++) { if (!seenPodcastEpisodes.has(ep)) err('podcast episode ' + ep + ' missing'); }

/* ---------- فحص نصي شامل ---------- */
const FORBIDDEN_KEYS = /"(tFr|exFr|exFr|fr)"\s*:/;
if (FORBIDDEN_KEYS.test(raw)) err('data contains French keys (tFr / exFr / fr)');
const frenchAccents = raw.match(/[éèêëàâçùûôîœ]/g);
/* كلمات إنجليزية من أصل فرنسي تُكتب بالحركات بشكل معياري (café, résumé, déjà vu ...) */
const LOANWORDS = ['café', 'cafés', 'résumé', 'résumés', 'cliché', 'clichés', 'déjà', 'vu', 'naïve', 'naïveté', 'fiancé', 'fiancée', 'protégé', 'protégée', 'exposé', 'exposés', 'crème', 'sauté', 'touché', 'entrée', 'première', 'décor', 'élite', 'gourmet', 'bouquet', 'chauffeur', 'entrepreneur', 'genre', 'blasé', 'soirée', 'papier-mâché'];
if (frenchAccents) {
  const accWords = raw.match(/[A-Za-zÀ-ÿ]*[éèêëàâçùûôîœ][A-Za-zÀ-ÿ]*/g) || [];
  const allowed = new Set(LOANWORDS.map((w) => w.toLowerCase()));
  const bad = [...new Set(accWords.map((w) => w.toLowerCase()))].filter((w) => !allowed.has(w));
  if (bad.length) err('data contains non-English accented words: ' + bad.join(', '));
}
['français', 'bonjour', 'merci beaucoup', "c'est", "j'ai", "qu'est", 'vous êtes', 'nous sommes'].forEach((w) => {
  if (raw.toLowerCase().includes(w)) err('data contains French text: ' + w);
});
/* كل روابط يوتيوب/معرفات الفيديو يجب أن تكون للفيديو المرجعي أو فيديو البودكاست فقط */
const ids = new Set();
const idMatches = raw.match(/"videoId":"([^"]+)"/g) || [];
idMatches.forEach((m) => ids.add(m));
const videoIdProps = raw.match(/"id":"([A-Za-z0-9_-]{11})"/g) || [];
videoIdProps.forEach((m) => ids.add(m));
const allowedVideo = (x) => ALLOWED_VIDEO_IDS.some((vid) => x.indexOf(vid) >= 0);
[...ids].forEach((x) => { if (!allowedVideo(x)) err('unexpected video id in data: ' + x); });
const urls = raw.match(/https?:\/\/[^"\\]+/g) || [];
urls.forEach((u) => { if (u.indexOf('youtube.com') >= 0 && !allowedVideo(u)) err('unexpected youtube URL: ' + u); });

/* ---------- النتيجة ---------- */
function printSummary() {
  const vocabDup = Object.entries(seenVocab).filter(([, c]) => c > 1).length;
  console.log('levels=' + (D.levels || []).length + ' tracks=' + totalTracks + ' lessons=' + totalLessons + ' exercises=' + totalEx + ' vocab=' + totalVocab + ' dialogueLines=' + totalDialogueLines);
  console.log('tracks: base=' + totalBaseTracks + ' podcast=' + totalPodcastTracks + ' (episodes=' + seenPodcastEpisodes.size + ')');
  console.log('exercise types: ' + EX_TYPES.map((t) => t + '=' + exTypeCount[t]).join(' '));
  console.log('unique vocab terms: ' + Object.keys(seenVocab).length + ' (terms repeated in >1 lesson: ' + vocabDup + ')');
  console.log('data.js size: ' + (raw.length / 1024).toFixed(1) + ' KB');
}
function finish() {
  printSummary();
  if (warnings.length) { console.log('\nWARNINGS (' + warnings.length + '):'); warnings.forEach((w) => console.log('  ! ' + w)); }
  if (errors.length) {
    console.log('\nERRORS (' + errors.length + '):');
    errors.forEach((e) => console.log('  x ' + e));
    process.exit(1);
  }
  if (totalEx) totalVocab = Object.values(seenVocab).length;
  console.log('\nVALIDATION PASSED' + (warnings.length ? ' with ' + warnings.length + ' warning(s)' : ''));
  process.exit(0);
}

/* احتساب المفردات قبل الطباعة */
totalVocab = 0;
(D.levels || []).forEach((lv) => (lv.tracks || []).forEach((t) => (t.lessons || []).forEach((l) => { totalVocab += (l.vocab || []).length; })));
finish();
