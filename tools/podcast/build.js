'use strict';
/* ============================================================
   بناء مسارات بودكاست «10 ساعات لتعلم الإنجليزية من الصفر» (الدفعة الأولى)
   يقرأ: tools/podcast/episodes.json + lexicon.js + meta.js
   يُستخدم من tools/build-data.js لإلحاق مسارات kind:'podcast' بالمستويات
   ============================================================ */
const fs = require('fs');
const path = require('path');
const { PODCAST, DISTRIBUTION, META, MISTAKE_FIX } = require('./meta');
const { WORD_IPA, TERM_IPA, POS, CUSTOM_EX, PRON } = require('./lexicon');

const EPISODES = JSON.parse(fs.readFileSync(path.join(__dirname, 'episodes.json'), 'utf8'));
const EP = {};
EPISODES.forEach((e) => { EP[e.n] = e; });

const ARABIC_RE = /[\u0600-\u06FF]/;

/* ---------- أدوات ---------- */
function fmtTs(sec) {
  sec = parseInt(sec, 10) || 0;
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
  return h ? (h + ':' + String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0')) : (m + ':' + String(s).padStart(2, '0'));
}
function norm(s) {
  return String(s || '').toLowerCase().replace(/[^a-z0-9' -]+/g, ' ').replace(/\s+/g, ' ').trim();
}
function escapeRegex(s) { return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
function slugify(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''); }
function rng(seed) {
  let s = (seed * 9301 + 49297) % 233280;
  return function () { s = (s * 9301 + 49297) % 233280; return s / 233280; };
}
function shuffle(arr, rand) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; }
  return a;
}
function sentencePairs(en, ar) {
  const es = (String(en).match(/[^.!?]+[.!?]+["')\]]*/g) || [String(en)]).map((x) => x.trim()).filter(Boolean);
  const as = (String(ar).match(/[^.!?؟]+[.!?؟]+/g) || [String(ar)]).map((x) => x.trim()).filter(Boolean);
  if (es.length > 1 && es.length === as.length) return es.map((x, i) => ({ en: x, ar: as[i] }));
  return [{ en: String(en).trim(), ar: String(ar).trim() }];
}
function termIpa(term) {
  if (TERM_IPA[term]) return TERM_IPA[term];
  const parts = String(term).trim().split(/\s+/);
  const ipas = parts.map((p) => {
    const key = p.toLowerCase().replace(/[^a-z'-]/g, '');
    if (!WORD_IPA[key]) throw new Error('IPA مفقود للكلمة "' + p + '" داخل المفردة "' + term + '"');
    return WORD_IPA[key].replace(/^\/|\/$/g, '');
  });
  return '/' + ipas.join(' ') + '/';
}

/* ---------- المفردات ---------- */
function findVocabExample(v, e) {
  const alts = v.en.split(/\s*\/\s*/).map(norm).filter(Boolean);
  const hit = (text) => { const n = ' ' + norm(text) + ' '; return alts.some((a) => n.indexOf(' ' + a + ' ') >= 0); };
  for (const x of e.examples) {
    if (hit(x.en) && !ARABIC_RE.test(x.en)) return { en: x.en, ar: x.ar };
  }
  for (let i = 0; i < e.enLines.length; i++) {
    const ar = (e.arLines[i] || {}).ar || '';
    if (!ar) continue;
    const pairs = sentencePairs(e.enLines[i].en, ar);
    const p = pairs.find((x) => hit(x.en));
    if (p) return { en: p.en, ar: p.ar };
  }
  if (CUSTOM_EX[v.en]) return CUSTOM_EX[v.en];
  throw new Error('لا يوجد مثال للمفردة "' + v.en + '" في الحلقة ' + e.n);
}

function buildVocab(e) {
  const posArr = POS[e.n];
  if (!Array.isArray(posArr) || posArr.length !== e.vocab.length) {
    throw new Error('POS للحلقة ' + e.n + ' يجب أن يطابق عدد المفردات (' + e.vocab.length + ')');
  }
  return e.vocab.map((v, i) => {
    const ex = findVocabExample(v, e);
    if (!ex || !ex.en || !ex.ar || !ARABIC_RE.test(ex.ar)) throw new Error('مثال غير صالح للمفردة ' + v.en + ' في الحلقة ' + e.n);
    return { en: v.en, ar: v.ar, pos: posArr[i], approx: v.approx, ipa: termIpa(v.en), exEn: ex.en, exAr: ex.ar };
  });
}

function buildPron(e) {
  const rows = PRON[e.n];
  if (!Array.isArray(rows) || rows.length < 4) throw new Error('جدول النطق للحلقة ' + e.n + ' أقل من 4 صفوف');
  return rows.map((r) => {
    const v = e.vocab.find((x) => x.en === r.w);
    if (!v) throw new Error('كلمة النطق "' + r.w + '" غير موجودة في مفردات الحلقة ' + e.n);
    return { w: r.w, ipa: termIpa(r.w), approx: v.approx, note: r.note };
  });
}

/* ---------- القواعد ---------- */
function buildGrammar(e) {
  const m = String(e.rule).match(/^(.*)\s\(([^()]+)\)\s*$/);
  const tAr = m ? m[1].trim() : String(e.rule).trim();
  const tEn = m ? m[2].trim() : 'Episode grammar';
  const body = (e.grammarLines || []).map((x) => String(x).replace(/^-\s*/, '').trim()).filter(Boolean);
  if (body.length < 2) throw new Error('قواعد الحلقة ' + e.n + ' أقل من فقرتين');
  const ex = (e.examples || []).slice(0, 3).map((x) => ({ en: x.en, ar: x.ar, note: x.approx ? 'نطق تقريبي: ' + x.approx : '' }));
  if (ex.length < 2) throw new Error('أمثلة القاعدة للحلقة ' + e.n + ' أقل من مثالين');
  return [{ tAr, tEn, body, ex }];
}

/* ---------- الأخطاء الشائعة ---------- */
function buildMistakes(e) {
  return (e.mistakes || []).map((raw, i) => {
    const key = e.n + ':' + i;
    if (MISTAKE_FIX[key]) {
      const f = MISTAKE_FIX[key];
      return { wrong: f.wrong, right: f.right, why: f.why };
    }
    const parts = String(raw).split(/—\s*الصواب(?: الأفضل| الأكثر دقة)?:\s*/);
    if (parts.length !== 2) throw new Error('تعذّر تحليل الخطأ الشائع ' + key + ': ' + raw);
    const wrong = parts[0].replace(/^خطأ:\s*/, '').trim();
    const rest = parts[1].trim();
    const m = rest.match(/^(.*?)\s*\(([^()]*[\u0600-\u06FF][^()]*)\)\.?$/s);
    const right = m ? m[1].trim() : rest;
    const why = m ? m[2].trim() : '';
    if (!why || !wrong || !right) throw new Error('ينقص الخطأ الشائع ' + key + ' حقل (wrong/right/why) — أضف تصحيحاً في MISTAKE_FIX');
    return { wrong, right, why };
  });
}

/* ---------- الحوارات ---------- */
function buildDialogues(e) {
  const meta = META[e.n];
  if (!meta) throw new Error('META مفقودة للحلقة ' + e.n);
  if (e.enLines.length !== e.arLines.length) throw new Error('عدم تطابق أسطر الحوار EN/AR في الحلقة ' + e.n);
  const full = e.enLines.map((l, i) => {
    const ar = (e.arLines[i] || {}).ar || '';
    if (!ar || !ARABIC_RE.test(ar)) throw new Error('ترجمة ناقصة للسطر ' + (i + 1) + ' في الحلقة ' + e.n);
    return { who: l.who, en: l.en, ar };
  });
  if (!Array.isArray(meta.appliedAr) || meta.appliedAr.length !== e.dlgLines.length) {
    throw new Error('ترجمة الحوار التطبيقي للحلقة ' + e.n + ' يجب أن تطابق ' + e.dlgLines.length + ' أسطر');
  }
  const applied = e.dlgLines.map((l, i) => ({
    who: l.who.replace(/^Speaker\s+([A-Z])$/, 'المتحدث $1'),
    en: l.en,
    ar: meta.appliedAr[i]
  }));
  return [
    { title: 'الحوار الكامل — ' + e.titleAr, ctx: 'الحوار الكامل للحلقة كما ورد في الفيديو، بالإنجليزية مع الترجمة العربية.', lines: full },
    { title: e.dlgTitle.replace(/[:：]\s*$/, '').trim(), ctx: meta.appliedCtx, lines: applied }
  ];
}

/* ---------- الأقسام والأمثلة والواجب ---------- */
function buildSections(e) {
  const intro = (e.explainParas && e.explainParas.length)
    ? e.explainParas.join(' ')
    : ('تشرح هذه الحلقة «' + e.titleAr + '» بأسلوب مبسط مع أمثلة ونطق وحوارات تطبيقية.');
  const p1 = [intro].concat(e.explainBullets || []).filter(Boolean);
  if (p1.length < 2) throw new Error('أقسام الحلقة ' + e.n + ' أقل من فقرتين');
  const p2 = [
    'الحلقة ' + e.n + ' من بودكاست «10 ساعات لتعلم الإنجليزية من الصفر» على قناة «دليلك للانجليزي» — بعنوان «' + e.titleAr + ' / ' + e.titleEn + '». تمتد من ' + fmtTs(e.tStart) + ' إلى ' + fmtTs(e.tEnd) + ' داخل فيديو البودكاست المرجعي.',
    'القاعدة المحورية في الحلقة: ' + e.rule + '. ومن أهدافها: ' + e.objectives.join(' ')
  ];
  return [
    { h: 'شرح الدرس', p: p1 },
    { h: 'عن الحلقة والمصدر', p: p2 }
  ];
}
function buildExamples(e) {
  return (e.examples || []).map((x) => ({ en: x.en, ar: x.ar, note: x.approx ? 'نطق تقريبي: ' + x.approx : '' }));
}
function buildHomework(e) {
  const parts = (e.hw || []).map((x) => String(x).replace(/\s+/g, ' ').trim()).filter(Boolean);
  if (!parts.length) throw new Error('واجب الحلقة ' + e.n + ' مفقود');
  return parts.join(' • ');
}

/* ---------- التمارين (10 لكل درس: كل الأنواع الثمانية) ---------- */
function makeVocabMcq(e, vocab) {
  const v = vocab[0];
  const distract = [];
  vocab.concat(vocab).forEach((o) => {
    if (o.ar !== v.ar && !distract.includes(o.ar) && distract.length < 3) distract.push(o.ar);
  });
  if (distract.length < 3 || !ARABIC_RE.test(v.ar)) throw new Error('تعذّر بناء mcq المفردات للحلقة ' + e.n);
  const opts = shuffle([v.ar].concat(distract), rng(e.n * 31 + 7));
  return {
    t: 'mcq', skill: 'vocabulary',
    q: 'ما معنى «' + v.en + '»؟',
    opts: opts, a: opts.indexOf(v.ar),
    why: '«' + v.en + '» تعني: ' + v.ar + '.'
  };
}
function makeAutoFill(e, vocab) {
  const sources = [];
  e.examples.forEach((x) => sources.push({ en: x.en, ar: x.ar }));
  for (let i = 0; i < e.enLines.length; i++) {
    const ar = (e.arLines[i] || {}).ar || '';
    if (ar) sentencePairs(e.enLines[i].en, ar).forEach((p) => sources.push(p));
  }
  for (const v of vocab) {
    if (v.en.indexOf('/') >= 0) continue;
    if (v.en.length < 3) continue;
    if (/[^A-Za-z' -]/.test(v.en)) continue;
    const re = new RegExp('(^|[^A-Za-z])(' + escapeRegex(v.en) + ')(?=$|[^A-Za-z])', 'i');
    for (const src of sources) {
      if (!ARABIC_RE.test(src.ar)) continue;
      const m = src.en.match(re);
      if (!m) continue;
      const matched = m[2];
      const blanked = src.en.replace(re, function (all, pre) { return pre + '____'; });
      if (blanked.indexOf('____') < 0 || blanked.replace(/____/, '').trim() === '') continue;
      if (ARABIC_RE.test(blanked)) continue;
      return {
        t: 'fill', skill: 'vocabulary',
        q: 'أكمل الفراغ بالكلمة الصحيحة (' + v.ar + '):',
        en: blanked, ans: matched,
        why: '«' + v.en + '» تعني: ' + v.ar + ' — الجملة: ' + src.en
      };
    }
  }
  throw new Error('تعذّر توليد تمرين الفراغ التلقائي للحلقة ' + e.n);
}
function makeOrder(e, dialogues) {
  const pick = (lines, maxW, single) => lines.find((l) => {
    const s = String(l.en).trim();
    const w = s.split(/\s+/);
    if (w.length < 5 || w.length > maxW) return false;
    if (!/[.!?]$/.test(s)) return false;
    if (single && /[.!?]/.test(s.slice(0, -1))) return false;
    if (ARABIC_RE.test(s) || !ARABIC_RE.test(l.ar || '')) return false;
    if (/\s{2,}/.test(s)) return false;
    return true;
  });
  const line = pick(dialogues[1].lines, 9, true) || pick(dialogues[1].lines, 11, false) || pick(dialogues[0].lines, 9, true) || pick(dialogues[0].lines, 11, false);
  if (!line) throw new Error('تعذّر اختيار جملة لتمرين الترتيب في الحلقة ' + e.n);
  const words = line.en.trim().split(/\s+/);
  const ans = words.join(' ');
  return {
    t: 'order', skill: 'grammar',
    q: 'رتّب الكلمات لتكوين جملة صحيحة:',
    words: words, ans: ans,
    why: 'الجملة الصحيحة: «' + ans + '» — ' + line.ar
  };
}
function makeTranslate(e, examples) {
  const isSingle = (s) => !/[.!?]/.test(String(s).slice(0, -1));
  const ex = examples.find((x) => {
    const s = String(x.en).trim();
    const n = s.split(/\s+/).length;
    return n >= 4 && n <= 12 && /[.!?]$/.test(s) && isSingle(s) && ARABIC_RE.test(x.ar) && !ARABIC_RE.test(s);
  }) || examples.find((x) => ARABIC_RE.test(x.ar) && !ARABIC_RE.test(String(x.en)));
  if (!ex) throw new Error('تعذّر اختيار مثال لتمرين الترجمة في الحلقة ' + e.n);
  return {
    t: 'translate', skill: 'writing',
    q: 'ترجم إلى الإنجليزية: «' + ex.ar + '»',
    ans: ex.en,
    why: 'الجملة الصحيحة: ' + ex.en + '.'
  };
}
function makeListen(e, examples) {
  const pool = examples.filter((x) => ARABIC_RE.test(x.ar));
  if (pool.length < 4) throw new Error('أمثلة الحلقة ' + e.n + ' أقل من 4 لبناء تمرين الاستماع');
  const ex = pool.find((x) => { const n = String(x.en).trim().split(/\s+/).length; return n >= 4 && n <= 14; }) || pool[0];
  const distract = [];
  pool.forEach((x) => { if (x.ar !== ex.ar && !distract.includes(x.ar) && distract.length < 3) distract.push(x.ar); });
  if (distract.length < 3) throw new Error('تعذّر جمع خيارات الاستماع للحلقة ' + e.n);
  const opts = shuffle([ex.ar].concat(distract), rng(e.n * 53 + 11));
  return {
    t: 'listen', skill: 'listening',
    q: 'استمع وحدد المعنى الصحيح:',
    audio: ex.en,
    opts: opts, a: opts.indexOf(ex.ar),
    why: 'المعنى الصحيح: «' + ex.ar + '» — ' + ex.en
  };
}
function makeWriting(e, meta) {
  const sample = String(meta.writing.sample || '').trim();
  if (!sample) throw new Error('نموذج الكتابة مفقود للحلقة ' + e.n);
  const sw = sample.split(/\s+/);
  const stop = new Set(['that', 'this', 'with', 'from', 'have', 'will', 'your', 'what', 'they', 'them', 'then', 'than', 'when', 'where', 'which', 'there', 'their', 'about', 'would', 'could', 'should', 'into', 'over', 'also', 'just', 'some', 'more', 'very', 'much', 'many', 'make', 'like', 'been', 'never', 'almost', 'because']);
  /* كلمات مفتاحية ألفبائية فقط (بعد إزالة الترقيم) حتى يطابقها فحص المشروع */
  const kwNorm = (s) => String(s || '').toLowerCase().replace(/[.,!?;:«»"'()]/g, '').trim();
  const kw = [];
  for (const raw of sw) {
    const k = kwNorm(raw);
    if (/^[a-z]{4,}$/.test(k) && !stop.has(k) && !kw.includes(k)) { kw.push(k); if (kw.length === 4) break; }
  }
  if (!kw.length) throw new Error('تعذّر اختيار كلمات مفتاحية للكتابة في الحلقة ' + e.n);
  const min = Math.max(8, Math.min(20, Math.round(sw.length * 0.5)));
  return {
    t: 'writing', skill: 'writing',
    q: meta.writing.q,
    min: min, kw: kw, sample: sample,
    why: meta.writing.why
  };
}
function buildExercises(e, vocab, examples, dialogues) {
  const meta = META[e.n];
  const ex = [];
  ex.push(makeVocabMcq(e, vocab));
  ex.push({ t: 'mcq', skill: 'grammar', q: meta.mcq.q, opts: meta.mcq.opts.slice(), a: meta.mcq.a, why: meta.mcq.why });
  ex.push(makeAutoFill(e, vocab));
  ex.push({ t: 'fill', skill: 'grammar', q: meta.fill.q, en: meta.fill.en, ans: meta.fill.ans, why: meta.fill.why });
  ex.push(makeOrder(e, dialogues));
  ex.push(makeTranslate(e, examples));
  ex.push(makeListen(e, examples));
  ex.push({ t: 'correct', skill: 'grammar', q: 'صحّح الخطأ في الجملة التالية:', en: meta.correct.en, ans: meta.correct.ans, why: meta.correct.why });
  ex.push(makeWriting(e, meta));
  ex.push({ t: 'speaking', skill: 'pronunciation', q: meta.speaking.q, target: meta.speaking.target, why: meta.speaking.why });
  return ex;
}

/* ---------- بناء درس البودكاست ---------- */
function buildLesson(e, levelCode, trackId) {
  const meta = META[e.n];
  if (!meta) throw new Error('META مفقودة للحلقة ' + e.n);
  const objectives = (e.objectives || []).slice();
  if (objectives.length < 3) throw new Error('أهداف الحلقة ' + e.n + ' أقل من 3');
  const sections = buildSections(e);
  const examples = buildExamples(e);
  const pron = buildPron(e);
  const vocab = buildVocab(e);
  const grammar = buildGrammar(e);
  const mistakes = buildMistakes(e);
  const dialogues = buildDialogues(e);
  const exercises = buildExercises(e, vocab, examples, dialogues);

  const video = {
    id: PODCAST.videoId,
    title: PODCAST.title + ' — الحلقة ' + e.n + ': ' + e.titleAr,
    channel: PODCAST.channel,
    why: 'الحلقة ' + e.n + ' تبدأ عند ' + fmtTs(e.tStart) + ' في فيديو البودكاست وتنتهي عند ' + fmtTs(e.tEnd) + '؛ يتضمن الدرس شرح الحلقة وحوارها الكامل مع الترجمة.',
    dur: PODCAST.durMin,
    lang: 'ar',
    main: true,
    t: e.tStart
  };
  sections[0].video = video;

  const sources = [{
    title: PODCAST.title + ' — الحلقة ' + e.n + ': ' + e.titleAr,
    channel: PODCAST.channel,
    why: 'الحلقة ' + e.n + ' تمتد من ' + fmtTs(e.tStart) + ' إلى ' + fmtTs(e.tEnd) + ' ضمن فيديو البودكاست الكامل (' + PODCAST.durationLabel + ').',
    videoId: PODCAST.videoId,
    main: true,
    cat: 'main',
    level: levelCode
  }];

  return {
    id: trackId + '-l1',
    ar: e.titleAr,
    en: e.titleEn,
    story: null,
    objectives: objectives,
    sections: sections,
    examples: examples,
    pron: pron,
    vocab: vocab,
    grammar: grammar,
    mistakes: mistakes,
    dialogues: dialogues,
    exercises: exercises,
    homework: buildHomework(e),
    sources: sources
  };
}

/* ---------- واجهة البناء ---------- */
function ensureDistribution() {
  const seen = {};
  DISTRIBUTION.forEach((d) => d.episodes.forEach((n) => {
    if (!EP[n]) throw new Error('الحلقة ' + n + ' غير موجودة في episodes.json');
    if (seen[n]) throw new Error('الحلقة ' + n + ' موزعة أكثر من مرة');
    seen[n] = true;
  }));
  EPISODES.forEach((e) => { if (!seen[e.n]) throw new Error('الحلقة ' + e.n + ' غير موزعة على أي مستوى'); });
}

function tracksForLevel(levelCode, color) {
  ensureDistribution();
  const dist = DISTRIBUTION.find((d) => d.level === levelCode);
  if (!dist) return [];
  return dist.episodes.map((n, i) => {
    const e = EP[n];
    const meta = META[n];
    const trackId = levelCode.toLowerCase() + '-t' + (8 + i);
    const lesson = buildLesson(e, levelCode, trackId);
    return {
      id: trackId,
      slug: 'podcast-ep' + String(e.n).padStart(2, '0') + '-' + slugify(e.titleEn),
      icon: 'headphones',
      color: color,
      ar: 'بودكاست — الحلقة ' + e.n + ': ' + e.titleAr,
      en: 'Podcast Ep ' + e.n + ': ' + e.titleEn,
      desc: meta.desc,
      kind: 'podcast',
      episode: e.n,
      videoId: PODCAST.videoId,
      tStart: e.tStart,
      tEnd: e.tEnd,
      tLabel: fmtTs(e.tStart) + ' – ' + fmtTs(e.tEnd),
      lessons: [lesson]
    };
  });
}

function buildAll() {
  /* يبني كل المسارات دفعة واحدة (لاستخدامه في الاختبارات أو الفحص المستقل) */
  ensureDistribution();
  const levels = {};
  DISTRIBUTION.forEach((d) => { levels[d.level] = tracksForLevel(d.level, '#0D9488'); });
  return levels;
}

module.exports = { tracksForLevel, buildAll, fmtTs };

/* عند التشغيل المباشر: فحص سريع للمحتوى */
if (require.main === module) {
  const all = buildAll();
  Object.keys(all).forEach((lv) => {
    all[lv].forEach((t) => {
      const l = t.lessons[0];
      console.log(lv + ' ' + t.id + ' EP' + t.episode + ' lessons=1 vocab=' + l.vocab.length + ' pron=' + l.pron.length + ' examples=' + l.examples.length +
        ' grammar=' + l.grammar.length + ' mistakes=' + l.mistakes.length + ' dialogues=' + l.dialogues.map((d) => d.lines.length).join('+') + ' exercises=' + l.exercises.length);
    });
  });
}
