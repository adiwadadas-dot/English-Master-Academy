'use strict';
/* مساعدات كتابة المحتوى — تُستخدم في ملفات tools/levels/*.js ثم يبنيها build-data.js */

// قسم داخل الدرس
const S = (h, p, extra) => Object.assign({ h, p: [].concat(p) }, extra || {});
// مثال مترجم
const E = (en, ar, note) => ({ en, ar, note: note || '' });
// بطاقة مفردة
const V = (en, ar, pos, ipa, exEn, exAr) => ({ en, ar, pos, ipa, exEn, exAr });
// صف نطق
const P = (w, ipa, approx, note) => ({ w, ipa, approx, note });
// قاعدة
const G = (tAr, tEn, body, ex) => ({ tAr, tEn, body: [].concat(body), ex: ex || [] });
// خطأ شائع
const M = (wrong, right, why) => ({ wrong, right, why });
// حوار: [المتحدث, الإنجليزية, العربية]
const DLG = (title, ctx, lines) => ({ title, ctx, lines: lines.map((l) => ({ who: l[0], en: l[1], ar: l[2] })) });

// درس كامل
function L(ar, en, o) {
  const lesson = {
    ar: ar,
    en: en,
    objectives: o.objectives,
    sections: o.sections,
    examples: o.examples,
    pron: o.pron || [],
    vocab: o.vocab || [],
    grammar: o.grammar || [],
    mistakes: o.mistakes || [],
    dialogues: o.dialogues || [],
    exercises: o.exercises,
    homework: o.homework || '',
    supplements: o.supplements || []
  };
  if (o.story) lesson.story = o.story; // مرجع قصة الفيديو (رقمها وتوقيتها وكتابها وقاعدتها)
  return lesson;
}

// مصنع تمارين (9 أنواع/أنماط كما يفهمها محرك التمارين في js/app.js)
const X = {
  mcq(skill, q, opts, a, why) { return { t: 'mcq', skill: skill, q: q, opts: opts, a: a, why: why }; },
  listen(q, audio, opts, a, why) { return { t: 'listen', skill: 'listening', q: q, audio: audio, opts: opts, a: a, why: why }; },
  fill(skill, q, en, ans, why, alts) {
    const e = { t: 'fill', skill: skill, q: q, en: en, ans: ans, why: why };
    if (alts && alts.length) e.alts = alts;
    return e;
  },
  order(q, words, why, skill) { return { t: 'order', skill: skill || 'grammar', q: q, words: words, ans: words.join(' '), why: why }; },
  translate(q, ans, why, alts) {
    const e = { t: 'translate', skill: 'writing', q: q, ans: ans, why: why };
    if (alts && alts.length) e.alts = alts;
    return e;
  },
  correct(q, en, ans, why, alts) {
    const e = { t: 'correct', skill: 'grammar', q: q, en: en, ans: ans, why: why };
    if (alts && alts.length) e.alts = alts;
    return e;
  },
  writing(q, min, kw, sample, why) { return { t: 'writing', skill: 'writing', q: q, min: min, kw: kw, sample: sample, why: why }; },
  speaking(q, target, why) { return { t: 'speaking', skill: 'pronunciation', q: q, target: target, why: why }; }
};

module.exports = { S, E, V, P, G, M, DLG, L, X };
