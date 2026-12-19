'use strict';
/* المستوى C1 — الاحتراف (Advanced) */
const { S, E, V, P, G, M, DLG, L, X } = require('../helpers');

module.exports = {
  code: 'C1', ar: 'مستوى الاحتراف', en: 'Advanced', color: '#dc2626', order: 6,
  desc: 'مستوى الاحتراف: البنى الراقية للخطاب الأكاديمي والإقناع — التقديم والتوكيد، والجمل المشقوقة، والشرط بلا if، والمشاركات المتقدمة، والتحفّظ (Hedging)، والصيغة الشرطية (Subjunctive)، والاسمية (Nominalization).',
  tracks: [
    /* ================= c1-t1: الدورة الأولى — القصص 1–5 ================= */
    {
      id: 'c1-t1', slug: 'c1-cycle-1-inversion-clefts-conditionals-participles-hedging', icon: 'quote', color: '#dc2626',
      ar: 'الدورة الأولى: التقديم والتوكيد والشرط والمشاركات والتحفّظ', en: 'Cycle 1: Inversion, Clefts, Conditionals, Participles & Hedging',
      desc: 'القصص 1–5 من الفيديو: الجروح والخطابات، البلدة التي عاشت معاً، فوق مستواها، المقال القصير، السيارة النظيفة — مع التقديم بعد الظروف المنفية، والجمل المشقوقة، والشرط بلا if، والمشاركات المتقدمة، والتحفّظ في الكلام العلمي.',
      lessons: [
        L('الجروح والخطابات: التقديم بعد الظروف المنفية', 'The Scars and the Speeches: Inversion after negative adverbials', {
          story: { n: 1, t: 309901, titleEn: 'The Scars and the Speeches', titleAr: 'الجروح والخطابات', book: 'The 48 Laws of Power', rule: 'Inversion after negative adverbials' },
          objectives: [
            'تكوين التقديم (Inversion) بعد الظروف المنفية: never, rarely, seldom, hardly, no sooner.',
            'استخدام not only ... but also و little did ... مع التقديم الصحيح.',
            'استخدام under no circumstances / on no account / only then + التقديم.',
            'التعرف على الفرق بين الترتيب العادي والتقديم المؤكد.'
          ],
          sections: [
            S('التقديم بعد الظروف المنفية: عكس الفاعل والفعل المساعد', [
              'عندما نبدأ الجملة بظرف منفي أو محدود (never, rarely, seldom, hardly, scarcely, no sooner, little, not only, only then, under no circumstances, on no account, not until)، نقدّم الفعل المساعد على الفاعل (Inversion): Never have I seen such a thing. = لم أرَ قط شيئاً كهذا. / Rarely does he speak in public. / Little did she know the truth.',
              'مع hardly / scarcely / no sooner نستخدم when / than: Hardly had I opened the door when the phone rang. / No sooner had we arrived than it started raining. ولاحظ الماضي التام after hardly/no sooner.',
              'not only ... but also: Not only did she win, but she also helped others. و only then: Only then did I understand. و under no circumstances: Under no circumstances should you open this door. / On no account must the patient be left alone.',
              'القاعدة: نحرك الفعل المساعد فقط (have / had / did / does / is / was / should / must / can) قبل الفاعل، ويبقى الفعل الرئيسي في مكانه: (خطأ) Never I have seen → Never have I seen. (خطأ) Not only she won → Not only did she win. (خطأ) Hardly had I opened the door than → when.'
            ]),
            S('قصة قصيرة: الجروح والخطابات', [
              'Never had Dr. Fadel spoken about his scars. For thirty years, he had taught history and given perfect speeches. Not only did he speak without notes, but he also never smiled at the wrong moment. Rarely did anyone see him nervous. No sooner had he entered a room than people became quiet. Hardly had he begun to speak when everyone listened. Little did his students know that he had a long scar on his face from a fire when he was a child. One day, a student asked, \"Professor, why do you never talk about your face?\" The room was silent. Under no circumstances did Fadel want to seem weak, but he answered slowly: \"Not until today did I think it mattered.\" Only then did he tell the story of the fire and of the neighbors who had saved him. No sooner had he finished than the students stood up. Never had he received such applause. Afterwards, he said: \"Seldom do we show the scars that made us. But they are the most honest part of the speech.\"',
              'لم يتحدث د. فاضل قط عن جروحه. ثلاثين عاماً، درّس التاريخ وألقى خطابات مثالية. لم يتحدث فقط بلا ملاحظات، بل لم يبتسم أيضاً في اللحظة الخاطئة. نادراً ما رآه أحد متوتراً. ما إن دخل غرفة حتى صمت الناس. وبمجرد أن بدأ الكلام، استمع الجميع. لم يعرف طلابه أنه كان على وجهه جرح طويل من حريق أصابه طفلاً. في أحد الأيام سأل طالب: «أستاذ، لماذا لا تتحدث أبداً عن وجهك؟» سادت الغرفة. لم يكن فاضل يريد بأي حال أن يبدو ضعيفاً، لكنه أجاب ببطء: «لم أفكر حتى اليوم أن ذلك مهم». عندها فقط أخبر قصة الحريق والجيران الذين أنقذوه. وما إن انتهى حتى وقف الطلاب. لم ينل قط تصفيقاً كهذا. بعدها قال: «نادراً ما نُظهر الجروح التي صنعتنا. لكنها أصدق جزء في الخطاب».',
              'لاحظ: Never had he spoken / Not only did he speak / Rarely did anyone see / No sooner had he entered... than / Hardly had he begun... when / Little did his students know / Under no circumstances did he want / Not until today did I think / Only then did he tell / No sooner had he finished... than / Never had he received / Seldom do we show (تقديم بعد ظرف منفي أو محدود).',
            ])
          ],
          examples: [
            E('Never had he spoken about his scars.', 'لم يتحدث قط عن جروحه.', 'never + had + فاعل + p.p.'),
            E('Not only did she win, but she also helped others.', 'لم تفز فقط، بل ساعدت الآخرين أيضاً.', 'not only + did + فاعل + مصدر'),
            E('Hardly had I opened the door when the phone rang.', 'ما إن فتحت الباب حتى رنّ الهاتف.', 'hardly ... when + ماضٍ تام'),
            E('Under no circumstances should you open this door.', 'لا تفتح هذا الباب تحت أي ظرف.', 'under no circumstances + should + فاعل'),
            E('Only then did I understand.', 'عندها فقط فهمت.', 'only then + did + فاعل + مصدر')
          ],
          pron: [
            P('scar', '/skɑːr/', 'سكار', 'النهاية /ɑːr/'),
            P('speech', '/spiːtʃ/', 'سبيتش', 'الحركة /iː/'),
            P('applause', '/əˈplɔːz/', 'أَ-پلوز', 'النبر على الثاني'),
            P('nervous', '/ˈnɜːrvəs/', 'نِر-ڤَس', 'النبر على الأول'),
            P('circumstances', '/ˈsɜːrkəmstænsɪz/', 'سِر-كَم-ستَنسِز', 'النبر على الأول'),
            P('seldom', '/ˈseldəm/', 'سِل-دَم', 'النبر على الأول')
          ],
          vocab: [
            V('scar', 'جرح / أثر جرح', 'اسم', '/skɑːr/', 'He had a long scar on his face.', 'كان على وجهه جرح طويل.'),
            V('speech', 'خطاب', 'اسم', '/spiːtʃ/', 'He gave perfect speeches for thirty years.', 'ألقى خطابات مثالية ثلاثين عاماً.'),
            V('applause', 'تصفيق', 'اسم', '/əˈplɔːz/', 'Never had he received such applause.', 'لم ينل قط تصفيقاً كهذا.'),
            V('nervous', 'متوتر', 'صفة', '/ˈnɜːrvəs/', 'Rarely did anyone see him nervous.', 'نادراً ما رآه أحد متوتراً.'),
            V('circumstances', 'ظروف', 'اسم (جمع)', '/ˈsɜːrkəmstænsɪz/', 'Under no circumstances did he want to seem weak.', 'لم يكن يريد بأي حال أن يبدو ضعيفاً.'),
            V('seldom', 'نادراً', 'ظرف', '/ˈseldəm/', 'Seldom do we show the scars that made us.', 'نادراً ما نُظهر الجروح التي صنعتنا.'),
            V('silent', 'صامت', 'صفة', '/ˈsaɪlənt/', 'The room was silent after the question.', 'سادت الغرفة بعد السؤال.'),
            V('honest', 'صادق', 'صفة', '/ˈɑːnɪst/', 'The scars are the most honest part of the speech.', 'الجروح أصدق جزء في الخطاب.')
          ],
          grammar: [
            G('التقديم بعد الظروف المنفية', 'Inversion after negative adverbials', [
              'بعد الظروف المنفية أو المحدودة في بداية الجملة، نقدّم الفعل المساعد على الفاعل: Never have I seen... / Rarely does he speak... / Little did she know... / Under no circumstances should you...',
              'مع hardly / scarcely / no sooner نستخدم when / than وغالباً الماضي التام: Hardly had I opened the door when the phone rang. / No sooner had we arrived than it started raining.',
              'not only ... but also: Not only did she win, but she also helped. / only then: Only then did I understand. ونقل الفعل المساعد فقط: (خطأ) Never I have seen → Never have I seen.'
            ], [
              E('Seldom have I read such a good book.', 'نادراً ما قرأت كتاباً بهذه الجودة.', 'seldom + have + I + p.p.'),
              E('Not until midnight did he finish.', 'لم ينتهِ حتى منتصف الليل.', 'not until + ظرف + did + فاعل + مصدر')
            ])
          ],
          mistakes: [
            M('Never I have seen such a speech.', 'Never have I seen such a speech.', 'نقدّم الفعل المساعد: have I.'),
            M('Not only she won, but she also helped.', 'Not only did she win, but she also helped.', 'بعد not only نستخدم did + فاعل + مصدر.'),
            M('Hardly had I opened the door than the phone rang.', 'Hardly had I opened the door when the phone rang.', 'الصيغة: hardly ... when لا than.'),
            M('Under no circumstances you should open this door.', 'Under no circumstances should you open this door.', 'نقدّم should على الفاعل.')
          ],
          dialogues: [
            DLG('د. فاضل وطالبه', 'بعد المحاضرة أمام القاعة', [
              ['الطالب', 'Professor, never have I heard you talk about your face. Why?', 'أستاذ، لم أسمعك قط تتحدث عن وجهك. لماذا؟'],
              ['فاضل', 'Rarely does anyone ask. Little did you know that I have a scar from a fire.', 'نادراً ما يسأل أحد. لم تكن تعرف أن لديّ جرحاً من حريق.'],
              ['الطالب', 'Does it bother you to speak about it?', 'هل يزعجك الحديث عنه؟'],
              ['فاضل', 'Under no circumstances do I want to seem weak. But not until today did I think it mattered.', 'لا أريد بأي حال أن أبدو ضعيفاً. لكن لم أفكر حتى اليوم أن ذلك مهم.'],
              ['الطالب', 'What changed your mind?', 'ما الذي غيّر رأيك؟'],
              ['فاضل', 'You asked. Only then did I understand that silence is a choice too.', 'أنت سألت. عندها فقط فهمت أن الصمت خيار أيضاً.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: Never ____ such a speech before.', ['have I heard', 'I have heard', 'did I heard', 'I heard'], 0, 'بعد never نقدّم الفعل المساعد: have I.'),
            X.mcq('vocabulary', 'ما معنى «applause»؟', ['تصفيق', 'صمت', 'جرح', 'خطاب'], 0, 'applause = التصفيق.'),
            X.fill('grammar', 'أكمل بالشكل الصحيح بعد hardly:', 'Hardly ____ I opened the door when the phone rang.', 'had', 'hardly + had + فاعل + p.p. ... when.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['Not', 'only', 'did', 'she', 'win,', 'but', 'she', 'also', 'helped', 'others.'], 'not only + did + فاعل + مصدر.'),
            X.translate('ترجم إلى الإنجليزية: «عندها فقط فهمت.»', 'Only then did I understand.', 'only then + did + فاعل + مصدر.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Never had he spoken about his scars, but not until a student asked did he tell the story; seldom do we show the scars that made us.', ['لم يتحدث قط عن جروحه، لكن لم يروِ القصة إلا عندما سأله طالب؛ نادراً ما نُظهر الجروح التي صنعتنا', 'كان يتحدث دائماً عن جروحه، خاصة عندما سأله طالب', 'لم يسأله أحد قط، ولم يتحدث أبداً عن جروحه أو عن الحريق', 'الطالب أخفى جروحه، لأن فاضل لم يرد سماع القصة'], 0, 'never had he spoken / not until ... did he tell / seldom do we show.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'Not only she won, but she also helped.', 'Not only did she win, but she also helped.', 'بعد not only نستخدم did + فاعل + مصدر.'),
            X.writing('اكتب ثلاث جمل مؤكدة مستخدماً التقديم بعد ظروف منفية (never / rarely / not only).', 14, ['never', 'not'], 'Never have I seen such a beautiful sunset. Rarely does my brother speak in public. Not only did my team win, but we also made new friends.', 'ظرف منفي + مساعد + فاعل + فعل.'),
            X.speaking('انطق الجملة موضحاً التوكيد:', 'Never had he spoken about his scars, and only then did the audience understand.', 'أبرز had he و did the audience.')
          ],
          homework: 'اكتب خمس جمل بتقديم مؤكد بعد ظروف منفية مختلفة. ثم شاهد القصة الأولى في C1 عند 86:05:01.'
        }),

        L('البلدة التي عاشت معاً: الجمل المشقوقة', 'The Town That Lived Together: Cleft sentences', {
          story: { n: 2, t: 311366, titleEn: 'The Town That Lived Together', titleAr: 'البلدة التي عاشت معاً', book: 'Outliers', rule: 'Cleft sentences' },
          objectives: [
            'استخدام It + be + العنصر المؤكد + that / who لتقسيم الجملة وتوكيد جزء منها.',
            'استخدام What + جملة + be + العنصر المؤكد.',
            'استخدام All + جملة + be ... لتوكيد الشيء الوحيد.',
            'التمييز بين which للأشياء و who للأشخاص في الجمل المشقوقة.'
          ],
          sections: [
            S('الجمل المشقوقة: تقسيم الجملة لتوكيد جزء', [
              'الجملة المشقوقة (Cleft sentence) تقسم جملة واحدة إلى جزأين لتوكيد معلومة: It was the neighbors who cooked together. = الجيران هم من طبخوا معاً. التكوين: It + be + العنصر المؤكد + that / who + بقية الجملة. نستخدم who للأشخاص و that للأشياء أو الأماكن أو الزمن: It was the long table that brought everyone together.',
              'النوع الثاني: What + جملة + be + العنصر المؤكد: What they found was something simpler. = ما وجدوه كان شيئاً أبسط. / What keeps these people alive is trust. وتوكّد هذه الصيغة الفاعل أو المفعول أو الحدث.',
              'النوع الثالث: All + جملة + be: All that the visitors wanted to know was why this town was different. = كل ما أراد الزوار معرفته هو سبب اختلاف هذه البلدة. / All I need is one hour.',
              'الفرق عن الجملة العادية: People cooked together (معلومة عادية)، It was the neighbors who cooked together (توكيد أنهم الجيران لا غيرهم). وأخطاء: (خطأ) It was the food what surprised them → that. (خطأ) It is the neighbors which cooked → who. (خطأ) What surprised the doctors it was the food → What surprised the doctors was the food.'
            ]),
            S('قصة قصيرة: البلدة التي عاشت معاً', [
              'In a small town in the mountains, people lived unusually long lives. Doctors came to study them. It was not the food that surprised the doctors. What they found was something simpler: nobody in the town was alone. It was the neighbors who cooked together, and it was the long table at the church that brought everyone together. One researcher, Dr. Vera, wrote: \"What keeps these people alive is not one thing. It is trust.\" Not only the old people but also the young ones visited each other daily. All that the visitors wanted to know was why this town was different. The answer was in the evenings: it was the shared meal that made the difference, and it was the shared stories that made the meal long. What the doctors learned changed how they thought about health. It is people, not only medicine, that keep us alive.',
              'في بلدة صغيرة في الجبال، عاش الناس أعماراً طويلة بشكل غير عادي. جاء الأطباء لدراستهم. لم يكن الطعام ما أدهش الأطباء. ما وجدوه كان شيئاً أبسط: لم يكن أحد في البلدة وحيداً. كان الجيران هم من طبخوا معاً، وكانت المائدة الطويلة في الكنيسة هي ما جمع الجميع. كتبت إحدى الباحثات، د. ڤيرا: «ما يبقي هؤلاء الناس أحياءً ليس شيئاً واحداً. إنها الثقة». لم يزُر كبار السن فقط بعضهم يومياً، بل الشبان أيضاً. كل ما أراده الزوار معرفته هو سبب اختلاف هذه البلدة. كان الجواب في الأمسيات: الطعام المشترك هو ما أُحدث الفرق، والقصص المشتركة هي ما جعلت الطعام يطول. ما تعلمه الأطباء غيّر تفكيرهم في الصحة. إن الناس، لا الدواء وحده، هم ما يبقينا أحياءً.',
              'لاحظ: It was not the food that surprised / What they found was / It was the neighbors who cooked / it was the long table at the church that brought / What keeps these people alive is / All that the visitors wanted to know was / it was the shared meal that made / it was the shared stories that made / It is people, not only medicine, that keep us alive (جمل مشقوقة: It + be + مؤكد + that/who، What + جملة + be، All + جملة + be).',
            ])
          ],
          examples: [
            E('It was not the food that surprised the doctors.', 'لم يكن الطعام ما أدهش الأطباء.', 'It + be + مؤكد + that'),
            E('What they found was something simpler.', 'ما وجدوه كان شيئاً أبسط.', 'What + جملة + be + مؤكد'),
            E('It was the neighbors who cooked together.', 'الجيران هم من طبخوا معاً.', 'who للأشخاص'),
            E('All that the visitors wanted to know was why this town was different.', 'كل ما أراده الزوار معرفته هو سبب اختلاف البلدة.', 'All + جملة + be'),
            E('It is people, not only medicine, that keep us alive.', 'الناس، لا الدواء وحده، هم ما يبقينا أحياءً.', 'توكيد الفاعل')
          ],
          pron: [
            P('neighbor', '/ˈneɪbər/', 'نَيْ-بَر', 'النبر على الأول'),
            P('community', '/kəˈmjuːnəti/', 'كَم-يو-نَ-تي', 'النبر على الثاني'),
            P('researcher', '/rɪˈsɜːrtʃər/', 'رِ-سِر-تشَر', 'النبر على الثاني'),
            P('medicine', '/ˈmedɪsn/', 'مِ-دِ-سِن', 'النبر على الأول'),
            P('trust', '/trʌst/', 'تراست', 'الحركة /ʌ/'),
            P('alone', '/əˈloʊn/', 'أَ-لوون', 'النبر على الثاني')
          ],
          vocab: [
            V('neighbor', 'جار', 'اسم', '/ˈneɪbər/', 'The neighbors cooked together every evening.', 'كان الجيران يطبخون معاً كل مساء.'),
            V('community', 'مجتمع محلي', 'اسم', '/kəˈmjuːnəti/', 'The town had a strong community.', 'كان للبلدة مجتمع محلي قوي.'),
            V('researcher', 'باحث', 'اسم', '/rɪˈsɜːrtʃər/', 'One researcher wrote about trust.', 'كتبت إحدى الباحثات عن الثقة.'),
            V('trust', 'ثقة', 'اسم', '/trʌst/', 'What keeps these people alive is trust.', 'ما يبقي هؤلاء الناس أحياءً هو الثقة.'),
            V('medicine', 'دواء / طب', 'اسم', '/ˈmedɪsn/', 'It is people, not only medicine, that keep us alive.', 'الناس، لا الدواء وحده، هم ما يبقينا أحياءً.'),
            V('alone', 'وحيد', 'صفة', '/əˈloʊn/', 'Nobody in the town was alone.', 'لم يكن أحد في البلدة وحيداً.'),
            V('difference', 'فرق', 'اسم', '/ˈdɪfrəns/', 'The shared meal made the difference.', 'الطعام المشترك أحدث الفرق.'),
            V('shared', 'مشترك', 'صفة', '/ʃerd/', 'Shared stories made the meal long.', 'القصص المشتركة جعلت الطعام يطول.')
          ],
          grammar: [
            G('الجمل المشقوقة', 'Cleft sentences', [
              'It + be + العنصر المؤكد + that / who: It was the neighbors who cooked together. / It was the long table that brought everyone together. (who للأشخاص، that للأشياء والأماكن والزمن).',
              'What + جملة + be + العنصر المؤكد: What they found was something simpler. / What keeps people alive is trust. / All I need is time.',
              'الغرض التوكيد: الجملة العادية تعطي معلومة، والجملة المشقوقة توكّد جزءاً منها: People cooked together → It was the neighbors who cooked together. وأخطاء: (خطأ) It was the food what surprised → that. (خطأ) the neighbors which cooked → who.'
            ], [
              E('It was in 2016 that the town changed.', 'كان ذلك في 2016 أن البلدة تغيرت.', 'It + be + ظرف زمن + that'),
              E('What I need is a quiet place.', 'ما أحتاجه هو مكان هادئ.', 'What + جملة + be')
            ])
          ],
          mistakes: [
            M('It was the food what surprised the doctors.', 'It was the food that surprised the doctors.', 'نستخدم that لا what في النوع الأول.'),
            M('It is the neighbors which cooked together.', 'It is the neighbors who cooked together.', 'للأشخاص who.'),
            M('What surprised the doctors it was the food.', 'What surprised the doctors was the food.', 'What + جملة + be مباشرة، بلا it.'),
            M('All what the visitors wanted was why the town was different.', 'All that the visitors wanted was why the town was different.', 'All that لا All what.')
          ],
          dialogues: [
            DLG('د. ڤيرا والصحفي', 'في البلدة بعد أسابيع من الدراسة', [
              ['الصحفي', 'So it is the food that makes these people live so long?', 'إذن الطعام هو ما يجعل هؤلاء الناس يعيشون طويلاً؟'],
              ['ڤيرا', 'No. It was not the food that surprised us. What we found was something simpler.', 'لا. لم يكن الطعام ما أدهشنا. ما وجدناه كان شيئاً أبسط.'],
              ['الصحفي', 'What was it?', 'ما هو؟'],
              ['ڤيرا', 'It was the neighbors who cooked together, and it was the long table that brought everyone together.', 'الجيران هم من طبخوا معاً، والمائدة الطويلة هي ما جمع الجميع.'],
              ['الصحفي', 'So community is the medicine?', 'إذن المجتمع المحلي هو الدواء؟'],
              ['ڤيرا', 'All that we can say is that trust matters. It is people, not only medicine, that keep us alive.', 'كل ما يمكننا قوله إن الثقة مهمة. الناس، لا الدواء وحده، هم ما يبقينا أحياءً.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: It was the neighbors ____ cooked together.', ['who', 'which', 'what', 'that who'], 0, 'who للأشخاص في الجملة المشقوقة.'),
            X.mcq('vocabulary', 'ما معنى «community»؟', ['مجتمع محلي', 'دواء', 'باحث', 'ثقة'], 0, 'community = مجموعة الناس الذين يعيشون في مكان واحد.'),
            X.fill('grammar', 'أكمل بالكلمة الصحيحة (that / who):', 'It was the long table ____ brought everyone together.', 'that', 'للأشياء والأماكن نستخدم that.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['What', 'keeps', 'people', 'alive', 'is', 'trust.'], 'What + جملة + be + مؤكد.'),
            X.translate('ترجم إلى الإنجليزية: «ما أحتاجه هو وقت.»', 'What I need is time.', 'What + جملة + be.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'It was not the food that surprised the doctors; what they found was that the neighbors cooked together, and it was trust that kept the town alive.', ['لم يكن الطعام ما أدهش الأطباء؛ ما وجدوه هو أن الجيران طبخوا معاً، وكانت الثقة هي ما أبقت البلدة حية', 'كان الطعام هو ما أدهش الأطباء، وكان الجيران يعيشون وحدهم', 'لم يجد الأطباء شيئاً مهماً، لأن الثقة لا تؤثر في الصحة', 'كان الدواء هو السبب الوحيد لطول عمر أهل البلدة'], 0, 'It was not ... that / what they found was ... / it was trust that.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'It is the neighbors which cooked together.', 'It is the neighbors who cooked together.', 'للأشخاص who.'),
            X.writing('اكتب ثلاث جمل مشقوقة تؤكد فيها الفاعل أو الزمن أو الشيء.', 14, ['was', 'that'], 'It was my teacher who helped me believe in myself. What I remember most is her patience. It was in 2024 that I started reading English books.', 'It + be + مؤكد + that/who، What + جملة + be.'),
            X.speaking('انطق الجملة موضحاً التوكيد:', 'It was the neighbors who cooked together, and it was trust that kept them alive.', 'أبرز who ثم that في الجملتين.')
          ],
          homework: 'اكتب خمس جمل مشقوقة تؤكد فيها أشخاصاً وأشياء وأزمنة في حياتك. ثم شاهد القصة الثانية في C1 عند 86:29:26.'
        }),

        L('فوق مستواها: الشرط بلا if', 'Above Her Level: Conditionals without if', {
          story: { n: 3, t: 312804, titleEn: 'Above Her Level', titleAr: 'فوق مستواها', book: 'The Checklist Manifesto', rule: 'Conditionals without if' },
          objectives: [
            'استخدام التقديم الشرطي: Were I..., Had I..., Should you...',
            'استخدام unless / provided that / as long as / on condition that.',
            'استخدام suppose / supposing و but for / otherwise.',
            'التمييز بين هذه الصيغ والشرط العادي بـ if.'
          ],
          sections: [
            S('الشرط بلا if: أشكال متقدمة', [
              'التقديم بدلاً من if: Were I you, I would speak. (= If I were you) / Had she not checked the file, she would have missed the number. (= If she had not checked) / Should you need help, call me. (= If you should need help). ولاحظ أن had/were/should تنتقل قبل الفاعل بلا do.',
              'unless = if not: Unless we check the blood again, I cannot start. = إن لم نفحص الدم مرة أخرى، لا أستطيع البدء. provided that / as long as / on condition that = بشرط أن: Provided that the patient is first, everyone must be heard. / You can go as long as you call me.',
              'suppose / supposing = افترض: Suppose a nurse sees a danger: is it her right to speak? but for + اسم = لو لا: But for her quick check, the patient would have been in danger. otherwise = وإلا: Write it down; otherwise you will forget it.',
              'لا نجمع البناءين خطأً: (خطأ) If I would be you → Were I you / If I were you. (خطأ) Had she not checked, she would missed → would have missed. (خطأ) Unless we don\'t check → Unless we check (unless نافية بذاتها).'
            ]),
            S('قصة قصيرة: فوق مستواها', [
              'Were you the nurse, would you speak? Huda was a young nurse in a big hospital, and on her first night she had to work with a famous surgeon. The surgeon was quick and confident. Had she not checked the patient\'s file twice, she would have missed one small number: the blood was wrong. Should she stay silent, the patient could die. But should she speak, the surgeon might get angry. Huda took a breath. \"Doctor, excuse me. Unless we check the blood again, I cannot start.\" The surgeon stopped. For a second, nobody moved. Then he looked at the file. \"You are right,\" he said. Had he followed his first plan, he would have made a serious mistake. Suppose a nurse sees a danger: is it her right to speak? \"It is not a right,\" Huda said later. \"It is part of the job. Provided that the patient is first, everyone must be heard.\"',
              'لو كنتِ الممرضة، هل كنتِ ستتكلمين؟ كانت هدى ممرضة شابة في مستشفى كبير، وفي ليلتها الأولى عملت مع جرّاح مشهور. كان الجرّاح سريعاً وواثقاً. لو لم تفحص ملف المريض مرتين، لفاتها رقم صغير: كان الدم خاطئاً. إن بقيت صامتة، قد يموت المريض. لكن إن تكلمت، قد يغضب الجرّاح. أخذت هدى نفساً. قالت: «دكتور، عن إذنك. إن لم نفحص الدم مرة أخرى، لا أستطيع البدء». توقف الجرّاح. لثانية، لم يتحرك أحد. ثم نظر إلى الملف. قال: «أنت محقة». لو اتبع خطته الأولى، لارتكب خطأً خطيراً. افترض أن ممرضة رأت خطراً: هل من حقها الكلام؟ قالت هدى لاحقاً: «ليس حقاً فقط. إنه جزء من العمل. بشرط أن يكون المريض أولاً، يجب أن يُسمع الجميع».',
              'لاحظ: Were you the nurse، Had she not checked... she would have missed، Should she stay silent، should she speak، Had he followed... he would have made، Unless we check، Provided that the patient is first (شرط بلا if، unless، provided that، suppose).',
            ])
          ],
          examples: [
            E('Were I the nurse, I would speak.', 'لو كنت الممرضة، لتكلمت.', 'Were + فاعل بدل If I were'),
            E('Had she not checked the file, she would have missed the number.', 'لو لم تفحص الملف، لفاتها الرقم.', 'Had + فاعل + p.p. بدل If she had not checked'),
            E('Should she stay silent, the patient could die.', 'إن بقيت صامتة، قد يموت المريض.', 'Should + فاعل + مصدر'),
            E('Unless we check the blood again, I cannot start.', 'إن لم نفحص الدم مرة أخرى، لا أستطيع البدء.', 'unless = if not'),
            E('Provided that the patient is first, everyone must be heard.', 'بشرط أن يكون المريض أولاً، يجب أن يُسمع الجميع.', 'provided that = بشرط أن')
          ],
          pron: [
            P('surgeon', '/ˈsɜːrdʒən/', 'سِر-جِن', 'النبر على الأول'),
            P('nurse', '/nɜːrs/', 'نِرس', 'الحركة /ɜːr/'),
            P('blood', '/blʌd/', 'بلاد', 'الحركة /ʌ/'),
            P('silence', '/ˈsaɪləns/', 'ساي-لَنس', 'النبر على الأول'),
            P('excuse', 'فعل: /ɪkˈskjuːz/', 'إك-سكيوز', 'فعل: النبر على الثاني'),
            P('provided', '/prəˈvaɪdɪd/', 'پرَ-ڤاي-دِد', 'النبر على الثاني')
          ],
          vocab: [
            V('surgeon', 'جرّاح', 'اسم', '/ˈsɜːrdʒən/', 'The surgeon was quick and confident.', 'كان الجرّاح سريعاً وواثقاً.'),
            V('nurse', 'ممرضة', 'اسم', '/nɜːrs/', 'Huda was a young nurse in a big hospital.', 'كانت هدى ممرضة شابة في مستشفى كبير.'),
            V('blood', 'دم', 'اسم', '/blʌd/', 'The blood was wrong in the file.', 'كان الدم خاطئاً في الملف.'),
            V('silence', 'صمت', 'اسم', '/ˈsaɪləns/', 'Should she stay silent, the patient could die.', 'إن بقيت صامتة، قد يموت المريض.'),
            V('excuse', 'يعذر / إذن', 'فعل', '/ɪkˈskjuːz/', 'Excuse me, doctor.', 'عن إذنك يا دكتور.'),
            V('check', 'يفحص', 'فعل', '/tʃek/', 'She had checked the file twice.', 'كانت قد فحصت الملف مرتين.'),
            V('refuse', 'يرفض', 'فعل', '/rɪˈfjuːz/', 'She did not refuse to speak.', 'لم ترفض الكلام.'),
            V('danger', 'خطر', 'اسم', '/ˈdeɪndʒər/', 'But for her check, the patient would have been in danger.', 'لو لا فحصها، لكان المريض في خطر.')
          ],
          grammar: [
            G('الشرط بلا if', 'Conditionals without if', [
              'التقديم بدل if: Were I you, I would speak. / Had she not checked, she would have missed. / Should you need help, call me. (had / were / should قبل الفاعل).',
              'unless = if not: Unless we check, I cannot start. / provided that / as long as / on condition that = بشرط أن: Provided that the patient is first, everyone must be heard.',
              'suppose / supposing = افترض، but for + اسم = لو لا، otherwise = وإلا: But for her check, the patient would have been in danger. ولا نجمع الصيغ خطأً: (خطأ) If I would be you → Were I you.'
            ], [
              E('Had I known, I would have called.', 'لو كنت علمت، لاتصلت.', 'Had + فاعل + p.p.'),
              E('Should it rain, we will stay home.', 'إن أمطرت، سنبقى في البيت.', 'Should + فاعل + مصدر')
            ])
          ],
          mistakes: [
            M('If I would be you, I would speak.', 'Were I you, I would speak.', 'نستخدم Were I بدل If I would be.'),
            M('Had she not checked, she would missed the number.', 'Had she not checked, she would have missed the number.', 'النتيجة الماضية: would have + p.p.'),
            M('Unless we don\'t check the blood, I cannot start.', 'Unless we check the blood, I cannot start.', 'unless نافية بذاتها.'),
            M('Provided that the patient first, everyone must be heard.', 'Provided that the patient comes first, everyone must be heard.', 'بعد provided that نحتاج جملة كاملة بفعل.')
          ],
          dialogues: [
            DLG('هدى والجرّاح', 'في غرفة العمليات في الليلة الأولى', [
              ['هدى', 'Doctor, excuse me. Unless we check the blood again, I cannot start.', 'دكتور، عن إذنك. إن لم نفحص الدم مرة أخرى، لا أستطيع البدء.'],
              ['الجرّاح', 'Why? We have the file. Should we waste more time?', 'لماذا؟ لدينا الملف. هل يجب أن نضيع وقتاً أكثر؟'],
              ['هدى', 'Had you looked at the number twice, you would have seen it. The blood is wrong.', 'لو نظرت إلى الرقم مرتين، لكنت رأيته. الدم خاطئ.'],
              ['الجرّاح', 'Were I a young nurse, I might stay silent now.', 'لو كنت ممرضة شابة، ربما صمت الآن.'],
              ['هدى', 'But you are not. Should anything happen to the patient, we would both be responsible.', 'لكنك لست كذلك. إن حدث أي شيء للمريض، سنكون مسؤولين كلانا.'],
              ['الجرّاح', 'You are right. Had I followed my first plan, I would have made a serious mistake. Thank you.', 'أنت محقة. لو اتبعت خطتي الأولى، لارتكبت خطأً خطيراً. شكراً.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: ____ I you, I would speak.', ['Were', 'If', 'Had', 'Should'], 0, 'Were I you = لو كنت مكانك.'),
            X.mcq('vocabulary', 'ما معنى «surgeon»؟', ['جرّاح', 'ممرضة', 'مريض', 'مدير'], 0, 'surgeon = طبيب جرّاح.'),
            X.fill('grammar', 'أكمل بالشكل الصحيح (not check):', 'Had she ____ the file, she would have missed the number.', 'not checked', 'Had + فاعل + not + p.p.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['Should', 'you', 'need', 'help,', 'call', 'me.'], 'Should + فاعل + مصدر.'),
            X.translate('ترجم إلى الإنجليزية: «إن لم نفحص الدم، لا أستطيع البدء.»', 'Unless we check the blood, I cannot start.', 'unless = if not.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Had she not checked the file, she would have missed the wrong blood; should she stay silent, the patient could die.', ['لو لم تفحص الملف، لفاتها الدم الخاطئ؛ وإن بقيت صامتة، قد يموت المريض', 'فحصت الملف فوجدت الدم صحيحاً، لذلك لم تكن هناك مشكلة', 'لو تحدثت، لكان المريض في خطر أكبر، لذلك صمتت', 'الجرّاح طلب منها أن تصمت، وقد فعلت'],
              0, 'Had she not checked = شرط ماضٍ، should she stay silent = شرط حاضر مقلوب.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'Unless we don\'t check, I cannot start.', 'Unless we check, I cannot start.', 'unless نافية بذاتها.'),
            X.writing('اكتب ثلاث جمل شرطية بلا if مستخدماً Were / Had / Should.', 14, ['were', 'had'], 'Were I the manager, I would listen to every nurse. Had I known the answer, I would have raised my hand. Should you need my help, call me at any time.', 'Were/Had/Should + فاعل + بقية الجملة.'),
            X.speaking('انطق الجملة موضحاً الشرط المقلوب:', 'Had she not checked the file, she would have missed it; unless we check again, I cannot start.', 'أبرز Had she not checked ثم Unless we check.')
          ],
          homework: 'اكتب خمس جمل شرطية بلا if مستخدماً Were / Had / Should / unless / provided that. ثم شاهد القصة الثالثة في C1 عند 86:53:24.'
        }),

        L('المقال القصير: المشاركات المتقدمة', 'The Small Essay: Advanced participle clauses', {
          story: { n: 4, t: 314200, titleEn: 'The Small Essay', titleAr: 'المقال القصير', book: 'Influence', rule: 'Advanced participle clauses' },
          objectives: [
            'استخدام المشاركة التامة للمجهول: having been + التصريف الثالث.',
            'استخدام المشاركة المنفية: not knowing / not having read.',
            'استخدام being + صفة لبيان الحال.',
            'استخدام المشاركة بعد الاسم بدل جملة موصولة مختصرة.'
          ],
          sections: [
            S('المشاركات المتقدمة: أشكال أكثر دقة', [
              'المشاركة التامة للمجهول: having been + التصريف الثالث = بعد أن فُعل به/بها: Having been warned, she checked the file again. = بعد أن حُذّرت، فحصت الملف مرة أخرى. / Having been praised for truth, she wrote a second essay.',
              'المشاركة المنفية: not + -ing أو not having + p.p.: Not knowing what to say, she told one true story. / Not having read the book, I cannot judge it. / Not having been praised for length, she learned something better.',
              'being + صفة / اسم = لأنها كانت / وهو: Being a quiet student, she rarely spoke. / Being tired, they went to bed early. ويمكن المشاركة بعد الاسم (بدل which/who + be): The essay, written in one night, was short but clear. / Students laughing about the short essay became quiet.',
              'قاعدة الفاعل واحد: فاعل المشاركة هو فاعل الجملة الرئيسية: (خطأ) Having written two pages, the essay was short → Having written two pages, she knew the essay was short. ولا نخلط -ing بـ -ed: (خطأ) Have written two pages → Having written. (خطأ) The essay writing in one night → written.'
            ]),
            S('قصة قصيرة: المقال القصير', [
              'Having written only two pages, Salma was worried about her essay. The task was to write ten pages, but she had spent the night reading instead of writing. Not knowing what to say, she decided to tell one true story: how a small lie in her old school had changed a class. Being a quiet student, she rarely spoke, but her three paragraphs were honest. The essay, written in one night, was short but clear. Having finished it, she read it twice and went to bed. The next day, the teacher read the essay to the class. Surprised by the silence, Salma looked up. The students who had been laughing about the short essay were now quiet. Having heard the story, one boy said, \"That lie happened in our class too.\" Encouraged by the reaction, Salma wrote a second essay, and this time she needed only three days and ten pages. Not having been praised for length, but for truth, she had learned something better.',
              'بعد أن كتبت صفحتين فقط، كانت سلمى قلقة على مقالها. كانت المهمة كتابة عشر صفحات، لكنها قضت الليل في القراءة بدل الكتابة. ولأنها لم تعرف ماذا تقول، قررت أن تحكي قصة صادقة واحدة: كيف غيّرت كذبة صغيرة في مدرستها القديمة صفاً كاملاً. ولأنها كانت طالبة هادئة، نادراً ما تحدثت، لكن فقراتها الثلاث كانت صادقة. كان المقال، المكتوب في ليلة واحدة، قصيراً لكنه واضح. بعد أن انتهت منه، قرأته مرتين ونامت. في اليوم التالي، قرأ المعلم المقال على الصف. وقد فوجئت بالصمت، رفعت سلمى رأسها. الطلاب الذين كانوا يضحكون على قصر المقال أصبحوا صامتين الآن. بعد أن سمعوا القصة، قال صبي: «تلك الكذبة حدثت في صفنا أيضاً». تشجعت بذلك التفاعل، فكتبت سلمى مقالاً ثانياً، وهذه المرة احتاجت ثلاثة أيام وعشر صفحات فقط. لم تُمدح على الطول، بل على الصدق، فتعلمت شيئاً أفضل.',
              'لاحظ: Having written only two pages، Not knowing what to say، Being a quiet student، The essay, written in one night، Having finished it، Surprised by the silence، The students who had been laughing (جملة موصولة غير مختصرة)، Having heard the story، Encouraged by the reaction، Not having been praised (مشاركات حاضرة وتامة وماضية ومنفية).',
            ])
          ],
          examples: [
            E('Having written only two pages, she was worried.', 'بعد أن كتبت صفحتين فقط، كانت قلقة.', 'having + p.p. = أسبق'),
            E('Not knowing what to say, she told one true story.', 'ولأنها لم تعرف ماذا تقول، حكت قصة صادقة.', 'not + -ing'),
            E('Being a quiet student, she rarely spoke.', 'ولأنها طالبة هادئة، نادراً ما تحدثت.', 'being + صفة = الحال'),
            E('The essay, written in one night, was short but clear.', 'المقال، المكتوب في ليلة، كان قصيراً لكنه واضح.', 'مشاركة ماضية بعد الاسم'),
            E('Not having been praised for length, she had learned something better.', 'لم تُمدح على الطول، فتعلمت شيئاً أفضل.', 'not having been + p.p.')
          ],
          pron: [
            P('essay', '/ˈeseɪ/', 'إ-سَيْ', 'النبر على الأول'),
            P('paragraph', '/ˈpærəɡræf/', 'پا-رَ-گراف', 'النبر على الأول'),
            P('silence', '/ˈsaɪləns/', 'ساي-لَنس', 'النبر على الأول'),
            P('praise', '/preɪz/', 'پرَيز', 'الحركة /eɪ/'),
            P('length', '/leŋθ/', 'لِنگث', 'النهاية /θ/'),
            P('honest', '/ˈɑːnɪst/', 'آ-نِست', 'حرف h يُنطق'),
            P('reaction', '/riˈækʃn/', 'ري-أك-شِن', 'النبر على الثاني')
          ],
          vocab: [
            V('essay', 'مقال', 'اسم', '/ˈeseɪ/', 'She was worried about her essay.', 'كانت قلقة على مقالها.'),
            V('paragraph', 'فقرة', 'اسم', '/ˈpærəɡræf/', 'Her three paragraphs were honest.', 'كانت فقراتها الثلاث صادقة.'),
            V('silence', 'صمت', 'اسم', '/ˈsaɪləns/', 'Surprised by the silence, she looked up.', 'فوجئت بالصمت فرفعت رأسها.'),
            V('praise', 'مدح / يمدح', 'اسم / فعل', '/preɪz/', 'She was praised for truth, not length.', 'مُدحت على الصدق لا على الطول.'),
            V('length', 'طول', 'اسم', '/leŋθ/', 'The essay was short in length.', 'كان المقال قصيراً في الطول.'),
            V('honest', 'صادق', 'صفة', '/ˈɑːnɪst/', 'Her paragraphs were honest.', 'كانت فقراتها صادقة.'),
            V('reaction', 'ردّ فعل', 'اسم', '/riˈækʃn/', 'Encouraged by the reaction, she wrote again.', 'تشجعت بردّ الفعل فكتبت مرة أخرى.'),
            V('worried', 'قلق', 'صفة', '/ˈwɜːrid/', 'Having written only two pages, she was worried.', 'بعد أن كتبت صفحتين فقط، كانت قلقة.')
          ],
          grammar: [
            G('المشاركات المتقدمة', 'Advanced participle clauses', [
              'having + p.p. = فعل اكتمل قبل الفعل الرئيسي: Having written two pages, she went to bed. / having been + p.p. للمجهول: Having been warned, she checked again.',
              'not + -ing / not having + p.p. = النفي: Not knowing what to say, she told a story. / Not having read the book, I cannot judge it. / being + صفة = الحال: Being a quiet student, she rarely spoke.',
              'المشاركة بعد الاسم: The essay, written in one night, was short. / Students laughing about it became quiet. وفاعل المشاركة = فاعل الجملة: (خطأ) Walking into the room, the lights were bright → Walking into the room, he saw the lights.'
            ], [
              E('Having finished the exam, she left the room.', 'بعد أن أنهت الامتحان، غادرت القاعة.', 'having + p.p.'),
              E('Written quickly, the letter had many mistakes.', 'الرسالة، المكتوبة بسرعة، فيها أخطاء كثيرة.', 'مشاركة ماضية بعد الاسم')
            ])
          ],
          mistakes: [
            M('Have written two pages, she went to bed.', 'Having written two pages, she went to bed.', 'having + p.p. لا have.'),
            M('Not know what to say, she said nothing.', 'Not knowing what to say, she said nothing.', 'النفي: not + -ing.'),
            M('The essay writing in one night was short.', 'The essay written in one night was short.', 'المجهول: -ed (written).'),
            M('Having finished the essay, it was read twice.', 'Having finished the essay, she read it twice.', 'فاعل المشاركة يجب أن يكون فاعل الجملة.')
          ],
          dialogues: [
            DLG('سلمى ومعلمها', 'بعد قراءة المقال في الصف', [
              ['المعلم', 'Having written only two pages, were you worried?', 'بعد أن كتبتِ صفحتين فقط، هل كنتِ قلقة؟'],
              ['سلمى', 'Yes. Not knowing what to say, I decided to tell one true story.', 'نعم. ولأنني لم أعرف ماذا أقول، قررت أن أحكي قصة صادقة واحدة.'],
              ['المعلم', 'Being a quiet student, you rarely spoke. But your paragraphs were honest.', 'ولأنك طالبة هادئة، نادراً ما تحدثتِ. لكن فقراتك كانت صادقة.'],
              ['سلمى', 'Surprised by the silence, I looked up. I did not expect people to listen.', 'فوجئت بالصمت فرفعت رأسي. لم أتوقع أن يستمع الناس.'],
              ['المعلم', 'Having heard the story, one boy said it happened in his class too. What did you learn?', 'بعد أن سمعوا القصة، قال صبي إنها حدثت في صفه أيضاً. ماذا تعلمتِ؟'],
              ['سلمى', 'Not having been praised for length, but for truth, I learned that a short honest essay is enough.', 'لم أُمدح على الطول بل على الصدق، فتعلمت أن المقال القصير الصادق يكفي.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: ____ finished the essay, she went to bed.', ['Having', 'Have', 'Had', 'Being'], 0, 'having + p.p. للفعل الأسبق.'),
            X.mcq('vocabulary', 'ما معنى «paragraph»؟', ['فقرة', 'مقال', 'صمت', 'ردّ فعل'], 0, 'paragraph = جزء من النص بين سطرين أو فكرة.'),
            X.fill('grammar', 'أكمل بالشكل الصحيح (read) في النفي:', '____ the book, I cannot judge it.', 'Not having read', 'not having + p.p. = لم أفعل شيئاً قبل ذلك.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['The', 'essay,', 'written', 'in', 'one', 'night,', 'was', 'short.'], 'مشاركة ماضية بعد الاسم.'),
            X.translate('ترجم إلى الإنجليزية: «ولأنها لم تعرف ماذا تقول، حكت قصة صادقة.»', 'Not knowing what to say, she told a true story.', 'not + -ing.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Having written only two pages, she told one honest story; surprised by the silence, she looked up, and not having been praised for length, she still learned a lot.', ['بعد أن كتبت صفحتين فقط، حكت قصة صادقة؛ وقد فوجئت بالصمت، رفعت رأسها، ولم تُمدح على الطول، لكنها تعلمت كثيراً', 'بعد أن كتبت عشر صفحات، حكت قصة صادقة؛ وضحك الصف عليها، فتمنت لو لم تكتب', 'لأنها لم تكتب شيئاً، لم تحكِ قصة؛ وقد مُدحت على الطول، وتعلمت القليل', 'كتبت مقالاً طويلاً، فصفّق الجميع، ولم تتعلم شيئاً جديداً'], 0, 'Having written / Surprised by / Not having been praised.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'The essay writing in one night was short.', 'The essay written in one night was short.', 'المجهول: -ed (written).'),
            X.writing('اكتب ثلاث جمل مستخدماً مشاركات متقدمة (-ing، -ed، having + p.p.).', 14, ['having', 'written'], 'Having studied all night, I was tired in the morning. Surprised by my grade, I called my teacher. The book written by my friend is now in our library.', 'having + p.p. / -ed بعد الاسم / -ed للمجهول.'),
            X.speaking('انطق الجملة موضحاً المشاركات:', 'Having written two pages, she was worried; surprised by the silence, she looked up; and not having been praised for length, she learned something better.', 'أبرز Having written ثم Surprised ثم Not having been praised.')
          ],
          homework: 'اكتب خمس جمل بمشاركات متقدمة (-ing، -ed، having + p.p.) تصف أحداثاً في يومك. ثم شاهد القصة الرابعة في C1 عند 87:16:40.'
        }),

        L('السيارة النظيفة: التحفّظ (Hedging)', 'The Clean Car: Hedging', {
          story: { n: 5, t: 315944, titleEn: 'The Clean Car', titleAr: 'السيارة النظيفة', book: 'The Tipping Point', rule: 'Hedging' },
          objectives: [
            'استخدام may / might / could للتعبير عن الاحتمال بدل التأكيد المطلق.',
            'استخدام it seems that / it would appear that / there is some evidence that.',
            'استخدام tend to / in most cases / probably / likely / approximately.',
            'التمييز بين الادعاء العلمي المتحفظ والادعاء المتطرف.'
          ],
          sections: [
            S('التحفّظ: أن تقول ما تعرفه بحذر', [
              'التحفّظ (Hedging) استخدام كلمات تقلل من قوة الادعاء عندما لا تكون متأكداً تماماً: may / might / could (قد)، perhaps / possibly / probably (ربما)، it seems that (يبدو أن)، it would appear that (يظهر أن)، there is some evidence that (هناك بعض الأدلة على أن): There is some evidence that broken windows matter.',
              'أفعال وعبارات متحفظة: suggest (تُشير البيانات)، tend to (يميل إلى)، appear to (يبدو أن)، indicate (يدل على): The data suggest that small changes matter. / People tend to follow the example around them. / In most cases, people clean a street that looks cared for.',
              'كميات تقريبية: approximately / roughly / about + رقم: Approximately sixty percent of the streets stayed clean. ولا نقول exactly unless we know.',
              'لماذا نستخدمها؟ لأنها صادقة: (مبالغة) One broken window causes crime. → (متحفظ) Broken windows may contribute to crime. ولا نجعلها ضعفاً: (خطأ) I think maybe it could possibly be perhaps true? → It may be true. والبيانات جمع تأخذ suggest (لا suggests) في الأسلوب الرسمي: The data suggest...',
            ]),
            S('قصة قصيرة: السيارة النظيفة', [
              'Dr. Amin was studying why some streets stay clean and others do not. \"The data suggest that small changes matter,\" he said. \"It would appear that a clean wall invites people to keep it clean.\" A journalist wanted a stronger sentence: \"So one broken window causes crime?\" Amin shook his head. \"That may be too simple. There is some evidence that broken windows matter, but they are probably not the only reason.\" The journalist was disappointed. \"Can you give me a clear answer?\" \"I can give you an honest one,\" Amin said. \"In most cases, people tend to follow the example around them. If a street looks cared for, it is more likely to stay clean.\" A month later, the city repaired the windows and painted two buildings. The change was small, but the street looked different. Amin wrote in his report: \"We should not claim more than we know. It seems that care spreads, and that is enough to start.\"',
              'كان د. أمين يدرس لماذا تبقى بعض الشوارع نظيفة وأخرى لا. قال: «تشير البيانات إلى أن التغييرات الصغيرة مهمة. يبدو أن الجدار النظيف يدعو الناس إلى إبقائه نظيفاً». أراد صحفي جملة أقوى: «إذن نافذة مكسورة واحدة تسبب الجريمة؟» هزّ أمين رأسه: «قد يكون هذا مبسّطاً جداً. هناك بعض الأدلة على أن النوافذ المكسورة مهمة، لكنها على الأرجح ليست السبب الوحيد». خاب أمل الصحفي: «هل تعطيني إجابة واضحة؟» قال أمين: «أعطيك إجابة صادقة. في معظم الحالات، يميل الناس إلى تقليد المثال حولهم. إذا بدا الشارع معتنىً به، فالأرجح أن يبقى نظيفاً». بعد شهر، أصلحت المدينة النوافذ وطلت مبنيين. كان التغيير صغيراً، لكن الشارع بدا مختلفاً. كتب أمين في تقريره: «لا ينبغي أن ندّعي أكثر مما نعرف. يبدو أن الاهتمام ينتشر، وهذا يكفي للبدء».',
              'لاحظ: The data suggest that، It would appear that، may be too simple، There is some evidence that، probably not the only reason، In most cases، people tend to، it is more likely to، It seems that (تحفّظ علمي في المبالغة والاحتمال).',
            ])
          ],
          examples: [
            E('The data suggest that small changes matter.', 'تشير البيانات إلى أن التغييرات الصغيرة مهمة.', 'suggest + that (تحفّظ)'),
            E('It would appear that a clean wall invites care.', 'يبدو أن الجدار النظيف يدعو إلى العناية.', 'it would appear that'),
            E('That may be too simple.', 'قد يكون هذا مبسّطاً جداً.', 'may = احتمال'),
            E('There is some evidence that broken windows matter.', 'هناك بعض الأدلة على أن النوافذ المكسورة مهمة.', 'there is some evidence that'),
            E('In most cases, people tend to follow the example around them.', 'في معظم الحالات، يميل الناس إلى تقليد المثال حولهم.', 'in most cases / tend to')
          ],
          pron: [
            P('evidence', '/ˈevɪdəns/', 'إ-ڤِ-دَنس', 'النبر على الأول'),
            P('suggest', '/səˈdʒest/', 'سَ-جِست', 'النبر على الثاني'),
            P('appear', '/əˈpɪr/', 'أَ-پير', 'النبر على الثاني'),
            P('probably', '/ˈprɑːbəbli/', 'پرا-بَ-بلي', 'النبر على الأول'),
            P('likely', '/ˈlaɪkli/', 'لايك-لي', 'النبر على الأول'),
            P('claim', '/kleɪm/', 'كلَيم', 'الحركة /eɪ/')
          ],
          vocab: [
            V('evidence', 'دليل / أدلة', 'اسم', '/ˈevɪdəns/', 'There is some evidence that windows matter.', 'هناك بعض الأدلة على أن النوافذ مهمة.'),
            V('suggest', 'يشير إلى / يقترح', 'فعل', '/səˈdʒest/', 'The data suggest that small changes matter.', 'تشير البيانات إلى أن التغييرات الصغيرة مهمة.'),
            V('appear', 'يظهر / يبدو', 'فعل', '/əˈpɪr/', 'It would appear that a clean wall invites care.', 'يبدو أن الجدار النظيف يدعو إلى العناية.'),
            V('probably', 'على الأرجح', 'ظرف', '/ˈprɑːbəbli/', 'They are probably not the only reason.', 'على الأرجح ليست السبب الوحيد.'),
            V('likely', 'محتمل / مرجح', 'صفة', '/ˈlaɪkli/', 'A cared-for street is more likely to stay clean.', 'الشارع المعتنى به أكثر احتمالاً أن يبقى نظيفاً.'),
            V('claim', 'يدّعي / ادعاء', 'فعل / اسم', '/kleɪm/', 'We should not claim more than we know.', 'لا ينبغي أن ندّعي أكثر مما نعرف.'),
            V('data', 'بيانات', 'اسم (جمع)', '/ˈdeɪtə/', 'The data suggest a small effect.', 'تشير البيانات إلى أثر صغير.'),
            V('spread', 'ينتشر', 'فعل', '/spred/', 'It seems that care spreads.', 'يبدو أن الاهتمام ينتشر.')
          ],
          grammar: [
            G('التحفّظ', 'Hedging', [
              'أفعال ناقصة للاحتمال: may / might / could: That may be too simple. / It might help. / This could be the reason.',
              'عبارات متحفظة: it seems that / it would appear that / there is some evidence that / the data suggest that / people tend to / in most cases / probably / likely / approximately: The data suggest that small changes matter.',
              'الغرض: الصدق العلمي لا الضعف. ولا نبالغ: (خطأ) One window causes crime → One window may contribute to crime. والبيانات جمع: The data suggest (لا suggests).'
            ], [
              E('It seems that the plan is working.', 'يبدو أن الخطة تعمل.', 'it seems that'),
              E('The results might be different in winter.', 'قد تكون النتائج مختلفة في الشتاء.', 'might = احتمال')
            ])
          ],
          mistakes: [
            M('The data proves that one window causes crime.', 'The data suggest that broken windows may contribute to crime.', 'تحفّظ: suggest / may contribute بدل prove / cause.'),
            M('It is clear that people always follow others.', 'People tend to follow others in most cases.', 'تجنب always واليقين المطلق: tend to / in most cases.'),
            M('There are some evidence that it matters.', 'There is some evidence that it matters.', 'evidence غير معدود → There is.'),
            M('I think maybe it could possibly be true perhaps.', 'It may be true.', 'التحفّظ المفرط يصبح غامضاً؛ استخدم صيغة واحدة واضحة.')
          ],
          dialogues: [
            DLG('د. أمين والصحفي', 'في الشارع بعد إصلاح النوافذ', [
              ['الصحفي', 'So one broken window causes crime. Is that right?', 'إذن نافذة مكسورة واحدة تسبب الجريمة. هل هذا صحيح؟'],
              ['أمين', 'That may be too simple. The data suggest that broken windows matter, but they are probably not the only reason.', 'قد يكون هذا مبسّطاً جداً. تشير البيانات إلى أن النوافذ المكسورة مهمة، لكنها على الأرجح ليست السبب الوحيد.'],
              ['الصحفي', 'Give me a clear sentence I can print.', 'أعطني جملة واضحة أستطيع طباعتها.'],
              ['أمين', 'Here is an honest one: in most cases, people tend to follow the example around them.', 'هذه صادقة: في معظم الحالات، يميل الناس إلى تقليد المثال حولهم.'],
              ['الصحفي', 'That is weaker than what I hoped.', 'هذا أضعف مما أملت.'],
              ['أمين', 'It is weaker, but it is truer. It would appear that care spreads, and that is enough to start.', 'إنها أضعف، لكنها أصدق. يبدو أن الاهتمام ينتشر، وهذا يكفي للبدء.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل بأكثر صيغة تحفظاً: They ____ not be the only reason.', ['probably', 'always', 'certainly', 'never'], 0, 'probably = على الأرجح (تحفّظ).'),
            X.mcq('vocabulary', 'ما معنى «evidence»؟', ['دليل / أدلة', 'ادعاء', 'احتمال', 'مبالغة'], 0, 'evidence = ما يدعم الاعتقاد أو الفكرة.'),
            X.fill('grammar', 'أكمل بالكلمة المناسبة (data):', 'The ____ suggest that the effect is small.', 'data', 'البيانات جمع → The data suggest.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['There', 'is', 'some', 'evidence', 'that', 'care', 'spreads.'], 'there is some evidence that + جملة.'),
            X.translate('ترجم إلى الإنجليزية: «قد يكون هذا مبسّطاً جداً.»', 'That may be too simple.', 'may = احتمال (تحفّظ).'),
            X.listen('استمع وحدد المعنى الصحيح:', 'The data suggest that broken windows matter, but they may not be the only reason; in most cases, people tend to follow the example around them.', ['تشير البيانات إلى أن النوافذ المكسورة مهمة، لكنها قد لا تكون السبب الوحيد؛ في معظم الحالات يميل الناس إلى تقليد المثال حولهم', 'تثبت البيانات أن النوافذ المكسورة هي السبب الوحيد للجريمة، وأن الناس لا يقلّدون أحداً', 'لا يوجد أي دليل على أن النوافذ تؤثر، ولذلك سيتوقف البحث', 'الناس في كل الحالات يخالفون المثال حولهم، حتى في الشوارع النظيفة'], 0, 'suggest / may not be / in most cases / tend to = تحفّظ.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'There are some evidence that it matters.', 'There is some evidence that it matters.', 'evidence غير معدود → There is.'),
            X.writing('اكتب ثلاث جمل بتقديرات متحفظة عن مدرستك أو مدينتك مستخدماً may / tend to / there is some evidence that.', 14, ['may', 'tend'], 'Students may feel tired in the last hour. In my school, they tend to study better in the morning. There is some evidence that short breaks help, but we need more data.', 'may / tend to / there is some evidence that + جملة.'),
            X.speaking('انطق الجملة موضحاً درجة التأكد:', 'The data suggest that small changes matter, though they may not be the only reason.', 'أبرز suggest ثم may not.')
          ],
          homework: 'اكتب خمس جمل متحفظة عن موضوع تعرفه (صحة، تعلم، مدينة) مستخدماً صيغ التحفّظ. ثم شاهد القصة الخامسة في C1 عند 87:45:44.'
        })
      ]
    },
    /* ================= c1-t2: الدورة الثانية — القصص 6–10 ================= */
    {
      id: 'c1-t2', slug: 'c1-cycle-2-speculation-infinitives-subjunctive-nominalization-discourse', icon: 'layers', color: '#B91C1C',
      ar: 'الدورة الثانية: الاحتمال والمصادر والصيغة الشرطية والاسمية وروابط الخطاب', en: 'Cycle 2: Speculation, Infinitives, Subjunctive, Nominalization & Discourse',
      desc: 'القصص 6–10 من الفيديو: كبير بحجم الحاسوب، مدرسة الذعر، الرجل ذو المعطف الرمادي، اللعبة الطويلة، سؤال ليندا — مع أفعال الاحتمال، والمصادر التامة والمستمرة، والصيغة الشرطية (Subjunctive)، والاسمية (Nominalization)، وروابط الخطاب الرسمية.',
      lessons: [
        L('كبير بحجم الحاسوب: أفعال الاحتمال', 'As Big as the PC: Modals of speculation', {
          story: { n: 6, t: 317368, titleEn: 'As Big as the PC', titleAr: 'كبير بحجم الحاسوب', book: 'Originals', rule: 'Modals of speculation' },
          objectives: [
            'استخدام must be / can\'t be للاستنتاج القوي والاستحالة في الحاضر.',
            'استخدام may / might / could be للاحتمال في الحاضر.',
            'استخدام must have / might have / can\'t have + التصريف الثالث للاحتمال في الماضي.',
            'استخدام should be للتوقع المنطقي.'
          ],
          sections: [
            S('الاحتمال: كم أنا متأكد؟', [
              'في الحاضر: must be = لا بد أن (دليل قوي): A computer must be as big as a desk. can\'t be = لا يمكن أن (استحالة): This can\'t be a real computer. might / may / could be = قد يكون (احتمال): It might be small, but it works. / It could be the future. should be = من المفروض أن (توقع): The train should be here by now.',
              'في الماضي: must have + التصريف الثالث = لا بد أنه فعل: She must have felt disappointed. might / may / could have + p.p. = ربما فعل: The manager might have been right for his time. can\'t have + p.p. = لا يمكن أنه فعل: He can\'t have understood the machine.',
              'الفرق بين must (يجب) و must be (لا بد أن): You must read this book (واجب). / He must be tired (استنتاج). والفرق بين mustn\'t (ممنوع) و can\'t (استحالة): You mustn\'t touch it. / It can\'t be true.',
              'أخطاء: (خطأ) It must be not real → It can\'t be real. (خطأ) He must have feel disappointed → felt. (خطأ) It may is small → may be small. (خطأ) She can be right, I think → She could / might be right.'
            ]),
            S('قصة قصيرة: كبير بحجم الحاسوب', [
              'In 1980, a young engineer named Hana built a small computer in her garage. She carried it to a big company in a wooden box. The manager looked at it. \"This can\'t be a real computer,\" he said. \"A computer must be as big as a desk.\" Hana smiled. \"It might be small, but it works. It could be the future.\" The manager shook his head. \"It may be clever, but people want big machines.\" Hana left the office. She must have felt disappointed, but she did not stop. She showed the computer to a small school. The teacher said, \"It must be a wonderful teaching machine!\" Years later, small computers were everywhere. A journalist asked Hana about that day. \"The manager might have been right for his time,\" she said. \"But he couldn\'t see the future. Nobody can be sure what a small thing will become.\"',
              'في عام 1980، بنت مهندسة شابة اسمها هناء حاسوباً صغيراً في مرآبها. حملته إلى شركة كبيرة في صندوق خشبي. نظر إليه المدير. قال: «لا يمكن أن يكون هذا حاسوباً حقيقياً. لا بد أن يكون الحاسوب كبيراً بحجم مكتب». ابتسمت هناء: «قد يكون صغيراً، لكنه يعمل. قد يكون المستقبل». هزّ المدير رأسه: «قد يكون ذكياً، لكن الناس يريدون آلات كبيرة». غادرت هناء المكتب. لا بد أنها شعرت بخيبة الأمل، لكنها لم تتوقف. عرضت الحاسوب على مدرسة صغيرة. قال المعلم: «لا بد أن تكون آلة تعليمية رائعة!» بعد سنوات، كانت الحواسيب الصغيرة في كل مكان. سأل صحفي هناء عن ذلك اليوم. قالت: «ربما كان المدير محقاً لوقته. لكنه لم يستطع رؤية المستقبل. لا يمكن لأحد أن يكون متأكداً مما سيصبح عليه شيء صغير».',
              'لاحظ: can\'t be a real computer / must be as big as / might be small / could be the future / may be clever (احتمال في الحاضر)، must have felt / might have been right / couldn\'t see / can be sure (احتمال واستنتاج في الماضي والحاضر).',
            ])
          ],
          examples: [
            E('This can\'t be a real computer.', 'لا يمكن أن يكون هذا حاسوباً حقيقياً.', 'can\'t be = استحالة'),
            E('It might be small, but it works.', 'قد يكون صغيراً، لكنه يعمل.', 'might be = احتمال'),
            E('It could be the future.', 'قد يكون المستقبل.', 'could be = احتمال'),
            E('She must have felt disappointed.', 'لا بد أنها شعرت بخيبة الأمل.', 'must have + p.p. للماضي'),
            E('The manager might have been right for his time.', 'ربما كان المدير محقاً لوقته.', 'might have + p.p.')
          ],
          pron: [
            P('computer', '/kəmˈpjuːtər/', 'كَم-پيو-تَر', 'النبر على الثاني'),
            P('engineer', '/ˌendʒɪˈnɪr/', 'إن-جِ-نير', 'النبر على الأخير'),
            P('garage', '/ɡəˈrɑːʒ/', 'گَ-راژ', 'النبر على الثاني'),
            P('machine', '/məˈʃiːn/', 'مَ-شين', 'النبر على الثاني'),
            P('future', '/ˈfjuːtʃər/', 'فيو-تشَر', 'النبر على الأول'),
            P('sure', '/ʃʊr/', 'شور', 'النهاية /ʊr/')
          ],
          vocab: [
            V('computer', 'حاسوب', 'اسم', '/kəmˈpjuːtər/', 'She built a small computer in her garage.', 'بنت حاسوباً صغيراً في مرآبها.'),
            V('engineer', 'مهندس', 'اسم', '/ˌendʒɪˈnɪr/', 'A young engineer named Hana built it.', 'بناه مهندسة شابة اسمها هناء.'),
            V('garage', 'مرآب', 'اسم', '/ɡəˈrɑːʒ/', 'The garage became her first office.', 'أصبح المرآب مكتبها الأول.'),
            V('machine', 'آلة', 'اسم', '/məˈʃiːn/', 'People want big machines, the manager said.', 'قال المدير إن الناس يريدون آلات كبيرة.'),
            V('future', 'مستقبل', 'اسم', '/ˈfjuːtʃər/', 'It could be the future, she said.', 'قالت إنه قد يكون المستقبل.'),
            V('sure', 'متأكد', 'صفة', '/ʃʊr/', 'Nobody can be sure what will happen.', 'لا يمكن لأحد أن يكون متأكداً مما سيحدث.'),
            V('clever', 'ذكي', 'صفة', '/ˈklevər/', 'It may be clever, but people want big machines.', 'قد يكون ذكياً، لكن الناس يريدون آلات كبيرة.'),
            V('disappointed', 'محبَط / خائب الأمل', 'صفة', '/ˌdɪsəˈpɔɪntɪd/', 'She must have felt disappointed.', 'لا بد أنها شعرت بخيبة الأمل.')
          ],
          grammar: [
            G('أفعال الاحتمال', 'Modals of speculation', [
              'الحاضر: must be (لا بد أن)، can\'t be (لا يمكن)، might / may / could be (قد يكون)، should be (من المفترض): It must be expensive. / It can\'t be real. / It might be true.',
              'الماضي: must have + p.p. (لا بد أنه)، might / may / could have + p.p. (ربما)، can\'t have + p.p. (لا يمكن أنه): She must have felt disappointed. / He might have been right. / He can\'t have understood.',
              'الفرق: must = واجب / must be = استنتاج. mustn\'t = ممنوع / can\'t = استحالة. ولا نستخدم مصدراً بعد have: (خطأ) must have feel → must have felt.'
            ], [
              E('He must be tired; he worked all day.', 'لا بد أنه متعب؛ عمل طوال اليوم.', 'must be = استنتاج'),
              E('She can\'t have finished already.', 'لا يمكن أنها أنهت بالفعل.', 'can\'t have + p.p.')
            ])
          ],
          mistakes: [
            M('It must be not real.', 'It can\'t be real.', 'الاستنتاج السلبي: can\'t be لا must be not.'),
            M('She must have feel disappointed.', 'She must have felt disappointed.', 'have + التصريف الثالث.'),
            M('It may is small.', 'It may be small.', 'بعد may نستخدم be لا is.'),
            M('He can be right, I think.', 'He might be right, I think.', 'للاحتمال نستخدم might / could.')
          ],
          dialogues: [
            DLG('هناء والمدير', 'في مكتب الشركة الكبيرة', [
              ['هناء', 'Sir, this is a computer. I built it myself.', 'سيدي، هذا حاسوب. بنيته بنفسي.'],
              ['المدير', 'This can\'t be a real computer. A computer must be as big as a desk.', 'لا يمكن أن يكون هذا حاسوباً حقيقياً. لا بد أن يكون الحاسوب كبيراً بحجم مكتب.'],
              ['هناء', 'It might be small, but it works. It could be the future.', 'قد يكون صغيراً، لكنه يعمل. قد يكون المستقبل.'],
              ['المدير', 'It may be clever, but people want big machines.', 'قد يكون ذكياً، لكن الناس يريدون آلات كبيرة.'],
              ['هناء', 'Then I will show it to people who want to teach.', 'إذن سأعرضه على من يريدون التعليم.'],
              ['المدير', 'You must have felt disappointed. I am sorry, but I can\'t buy it.', 'لا بد أنك شعرت بخيبة الأمل. أنا آسف، لكنني لا أستطيع شراءه.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: This ____ be a real computer; it is too small.', ['can\'t', 'must', 'should', 'may not'], 0, 'استحالة → can\'t be.'),
            X.mcq('vocabulary', 'ما معنى «clever»؟', ['ذكي', 'كبير', 'غالٍ', 'محبَط'], 0, 'clever = ذكي وسريع الفهم.'),
            X.fill('grammar', 'أكمل بالشكل الصحيح (feel) في الماضي:', 'She must have ____ disappointed.', 'felt', 'must have + التصريف الثالث.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['It', 'might', 'be', 'small,', 'but', 'it', 'works.'], 'might be = احتمال.'),
            X.translate('ترجم إلى الإنجليزية: «قد يكون المستقبل.»', 'It could be the future.', 'could be = احتمال.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'The manager said it can\'t be a real computer, but Hana answered that it might be small and could be the future; he must have been wrong.', ['قال المدير إنه لا يمكن أن يكون حاسوباً حقيقياً، لكن هناء أجابت أنه قد يكون صغيراً وقد يكون المستقبل؛ لا بد أنه كان مخطئاً', 'وافق المدير على أن الحاسوب الصغير هو المستقبل فاشتراه فوراً', 'قالت هناء إن الحاسوب لا يعمل وإنها لم تبنه بنفسها', 'المدير كان متأكداً من نجاح الحاسوب الصغير، لكن هناء شكّت فيه'], 0, 'can\'t be / might be / could be / must have been = استنتاج واحتمال.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'She must have feel disappointed.', 'She must have felt disappointed.', 'have + التصريف الثالث.'),
            X.writing('اكتب ثلاث جمل استنتاج أو احتمال عن موقف رأيته مستخدماً must have / might have / can\'t have.', 14, ['must', 'might'], 'My friend looks happy: he must have passed his exam. He might have received good news. He can\'t have failed, because he is smiling.', 'must / might / can\'t + have + p.p.'),
            X.speaking('انطق الجملة موضحاً درجة التأكد:', 'It can\'t be real, it might be a toy, and she must have felt disappointed.', 'أبرز can\'t ثم might ثم must have.')
          ],
          homework: 'اكتب خمس جمل استنتاج واحتمال عن أشخاص أو أشياء في الحاضر والماضي. ثم شاهد القصة السادسة في C1 عند 88:09:28.'
        }),

        L('مدرسة الذعر: المصادر التامة والمستمرة', 'The School of Panic: Perfect & continuous infinitives', {
          story: { n: 7, t: 318915, titleEn: 'The School of Panic', titleAr: 'مدرسة الذعر', book: 'The Obstacle Is the Way', rule: 'Perfect & continuous infinitives' },
          objectives: [
            'استخدام to have + التصريف الثالث بعد seem / appear / pretend / be likely للتعبير عن فعل أسبق.',
            'استخدام to be + -ing للتعبير عن فعل مستمر في وقت معين.',
            'استخدام to have been + -ing للتعبير عن مدة استمرت حتى وقت معين.',
            'التمييز بين المصدر البسيط والمصدر التام والمستمر.'
          ],
          sections: [
            S('المصدر التام والمستمر: بعد seem و appear وغيرها', [
              'المصدر التام: to have + التصريف الثالث، ويشير إلى فعل حدث قبل الفعل الرئيسي: She seemed to have forgotten every word. = بدت وكأنها نسيت كل كلمة. / He appears to have left. / She is likely to have finished. / I would like to have seen him. ويُستخدم بعد seem، appear، pretend، happen، be likely، be sure، would like، regret.',
              'المصدر المستمر: to be + -ing، لفعل جارٍ في لحظة: The paper appeared to be waiting for her. / He seems to be sleeping. / She happened to be singing.',
              'المصدر التام المستمر: to have been + -ing، لمدة استمرت: She seems to have been studying all night. = يبدو أنها كانت تدرس طوال الليل. / He is likely to have been waiting for hours.',
              'قاعدة: after to نستخدم الصيغة الصحيحة: (خطأ) seems to forgot → seems to have forgotten. (خطأ) is likely to finishing → is likely to finish. (خطأ) pretended being calm → pretended to be calm. (خطأ) would like to see him yesterday → would like to have seen him.'
            ]),
            S('قصة قصيرة: مدرسة الذعر', [
              'Nour sat in the exam hall, and her hands were cold. She seemed to have forgotten every word. The paper appeared to be waiting for her, white and silent. Outside, a bird happened to be singing, and she wished she could be outside. \"You are likely to feel panic,\" her teacher had said. \"Everyone is. But panic is a school, not a prison.\" Nour pretended to be calm. She read the first question twice. She tried to have read every line before answering, but the time was short. She decided to answer one question at a time. By the end, she had written six pages. She was surprised: she seemed to have finished almost everything. \"I must have been more ready than I thought,\" she said. Her friend, who was waiting outside, appeared to be more nervous than Nour. \"How did you stay calm?\" she asked. \"I pretended to be calm,\" Nour laughed, \"and then I forgot to stop pretending.\"',
              'جلست نور في قاعة الامتحان، وكانت يداها باردتين. بدت وكأنها نسيت كل كلمة. بدت الورقة كأنها تنتظرها، بيضاء وصامتة. في الخارج، صادف أن كان طائر يغرّد، وتمنت لو تستطيع الخروج. كانت معلمتها قد قالت: «من المرجح أن تشعري بالذعر. الجميع يشعر بذلك. لكن الذعر مدرسة لا سجن». تظاهرت نور بالهدوء. قرأت السؤال الأول مرتين. حاولت أن تكون قد قرأت كل سطر قبل الإجابة، لكن الوقت كان قصيراً. قررت أن تجيب سؤالاً واحداً في كل مرة. في النهاية، كانت قد كتبت ست صفحات. فوجئت: بدت وكأنها أنهت كل شيء تقريباً. قالت: «لا بد أنني كنت أكثر استعداداً مما ظننت». صديقتها، التي كانت تنتظر في الخارج، بدت أكثر توتراً من نور. سألتها: «كيف بقيتِ هادئة؟» ضحكت نور: «تظاهرت بالهدوء، ثم نسيت أن أتوقف عن التظاهر».',
              'لاحظ: seemed to have forgotten / appeared to be waiting / happened to be singing / are likely to feel / pretended to be calm / tried to have read / seemed to have finished / must have been / appeared to be more nervous (المصادر البسيطة والمستمرة والتامة).',
            ])
          ],
          examples: [
            E('She seemed to have forgotten every word.', 'بدت وكأنها نسيت كل كلمة.', 'seem + to have + p.p.'),
            E('The paper appeared to be waiting for her.', 'بدت الورقة كأنها تنتظرها.', 'appear + to be + -ing'),
            E('You are likely to feel panic.', 'من المرجح أن تشعري بالذعر.', 'be likely to + مصدر'),
            E('She pretended to be calm.', 'تظاهرت بالهدوء.', 'pretend + to be'),
            E('She seemed to have finished almost everything.', 'بدت وكأنها أنهت كل شيء تقريباً.', 'to have + p.p. = فعل أسبق')
          ],
          pron: [
            P('exam', '/ɪɡˈzæm/', 'إگ-زام', 'النبر على الثاني'),
            P('panic', '/ˈpænɪk/', 'پا-نِك', 'النبر على الأول'),
            P('pretend', '/prɪˈtend/', 'پرِ-تِند', 'النبر على الثاني'),
            P('likely', '/ˈlaɪkli/', 'لايك-لي', 'النبر على الأول'),
            P('appear', '/əˈpɪr/', 'أَ-پير', 'النبر على الثاني'),
            P('prison', '/ˈprɪzn/', 'پرِ-زِن', 'النبر على الأول')
          ],
          vocab: [
            V('exam', 'امتحان', 'اسم', '/ɪɡˈzæm/', 'She sat in the exam hall.', 'جلست في قاعة الامتحان.'),
            V('panic', 'ذعر / هلع', 'اسم / فعل', '/ˈpænɪk/', 'Panic is a school, not a prison.', 'الذعر مدرسة لا سجن.'),
            V('pretend', 'يتظاهر', 'فعل', '/prɪˈtend/', 'She pretended to be calm.', 'تظاهرت بالهدوء.'),
            V('likely', 'مرجح / محتمل', 'صفة', '/ˈlaɪkli/', 'You are likely to feel panic.', 'من المرجح أن تشعري بالذعر.'),
            V('appear', 'يبدو / يظهر', 'فعل', '/əˈpɪr/', 'The paper appeared to be waiting.', 'بدت الورقة كأنها تنتظر.'),
            V('prison', 'سجن', 'اسم', '/ˈprɪzn/', 'Panic is not a prison.', 'الذعر ليس سجناً.'),
            V('calm', 'هادئ', 'صفة', '/kɑːm/', 'She pretended to be calm.', 'تظاهرت بالهدوء.'),
            V('nervous', 'متوتر', 'صفة', '/ˈnɜːrvəs/', 'Her friend appeared more nervous than she was.', 'بدت صديقتها أكثر توتراً منها.')
          ],
          grammar: [
            G('المصادر التامة والمستمرة', 'Perfect & continuous infinitives', [
              'to have + p.p. = فعل أسبق (بعد seem / appear / pretend / be likely / would like): She seems to have forgotten. / He is likely to have finished. / I would like to have seen him.',
              'to be + -ing = فعل مستمر في لحظة: The paper appeared to be waiting. / He seems to be sleeping. و to have been + -ing = مدة مستمرة: She seems to have been studying all night.',
              'بعد to نستخدم الصيغة الصحيحة ولا نضع الماضي أو -ing خطأً: (خطأ) seems to forgot → seems to have forgotten. (خطأ) likely to finishing → likely to finish. (خطأ) pretended being calm → pretended to be calm.'
            ], [
              E('He seems to have left already.', 'يبدو أنه غادر بالفعل.', 'to have + p.p.'),
              E('She appears to be crying.', 'يبدو أنها تبكي.', 'to be + -ing')
            ])
          ],
          mistakes: [
            M('She seems to forgot every word.', 'She seems to have forgotten every word.', 'to have + التصريف الثالث.'),
            M('He is likely to finishing late.', 'He is likely to finish late.', 'be likely to + مصدر.'),
            M('She pretended being calm.', 'She pretended to be calm.', 'pretend + to be.'),
            M('I would like to see him yesterday.', 'I would like to have seen him yesterday.', 'فعل ماضٍ → would like to have + p.p.')
          ],
          dialogues: [
            DLG('نور وصديقتها', 'في الخارج بعد الامتحان', [
              ['الصديقة', 'Nour, you seemed to have finished everything! How?', 'نور، بدأت وكأنك أنهيتِ كل شيء! كيف؟'],
              ['نور', 'I pretended to be calm. I tried to have read every line before answering.', 'تظاهرت بالهدوء. حاولت أن أكون قد قرأت كل سطر قبل الإجابة.'],
              ['الصديقة', 'You appeared to be so quiet in the hall. I was likely to cry!', 'بدوتِ هادئة جداً في القاعة. كنت على وشك البكاء!'],
              ['نور', 'Panic is a school, not a prison. I must have been more ready than I thought.', 'الذعر مدرسة لا سجن. لا بد أنني كنت أكثر استعداداً مما ظننت.'],
              ['الصديقة', 'How did you stay calm for two hours?', 'كيف بقيتِ هادئة ساعتين؟'],
              ['نور', 'I forgot to stop pretending! And you? You seem to have been waiting for hours.', 'نسيت أن أتوقف عن التظاهر! وأنتِ؟ يبدو أنك تنتظرين منذ ساعات.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: She seems ____ every word.', ['to have forgotten', 'to forgot', 'forgetting', 'have forgotten'], 0, 'فعل أسبق → to have + p.p.'),
            X.mcq('vocabulary', 'ما معنى «panic»؟', ['ذعر / هلع', 'هدوء', 'امتحان', 'سجن'], 0, 'panic = خوف شديد مفاجئ.'),
            X.fill('grammar', 'أكمل بالشكل الصحيح (wait):', 'The paper appeared ____ for her.', 'to be waiting', 'appear + to be + -ing.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['She', 'pretended', 'to', 'be', 'calm', 'in', 'the', 'exam.'], 'pretend + to be + صفة.'),
            X.translate('ترجم إلى الإنجليزية: «من المرجح أن تشعري بالذعر.»', 'You are likely to feel panic.', 'be likely to + مصدر.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'She seemed to have forgotten everything, but she pretended to be calm and appeared to be more ready than she thought.', ['بدت وكأنها نسيت كل شيء، لكنها تظاهرت بالهدوء وبدت أكثر استعداداً مما ظنت', 'نسيت كل شيء فعلاً ولم تتظاهر بالهدوء، ففشلت في الامتحان', 'تظاهرت بالذعر لأنها كانت أكثر استعداداً مما ظنت', 'كانت تنتظر في الخارج لأنها أنهت الامتحان باكراً'], 0, 'seemed to have forgotten / pretended to be / appeared to be.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'She pretended being calm.', 'She pretended to be calm.', 'pretend + to be.'),
            X.writing('اكتب ثلاث جمل عن أشياء بدت وكأنها حدثت أو كانت تحدث مستخدماً seem / appear + المصدر التام أو المستمر.', 14, ['seems', 'appeared'], 'My brother seems to have lost his keys again. The sky appeared to be getting darker. She is likely to have finished her work by now.', 'seem/appear/likely + to have / to be -ing.'),
            X.speaking('انطق الجملة موضحاً الفعل الأسبق:', 'She seemed to have forgotten everything, but she pretended to be calm.', 'أبرز to have forgotten ثم to be calm.')
          ],
          homework: 'اكتب خمس جمل مستخدماً المصدر التام أو المستمر بعد seem / appear / pretend / be likely. ثم شاهد القصة السابعة في C1 عند 88:35:15.'
        }),

        L('الرجل ذو المعطف الرمادي: الصيغة الشرطية (Subjunctive)', 'The Man in the Gray Coat: The subjunctive', {
          story: { n: 8, t: 320413, titleEn: 'The Man in the Gray Coat', titleAr: 'الرجل ذو المعطف الرمادي', book: 'Influence', rule: 'The subjunctive' },
          objectives: [
            'استخدام الصيغة الشرطية بعد suggest / recommend / insist / demand / require / ask that.',
            'استخدام It is essential / important / necessary that + المصدر المجرّد.',
            'معرفة أن الفعل لا يتغير مع الفاعل في الصيغة الشرطية.',
            'استخدام were في الشرط الرسمي (If I were) و wish / as if.',
          ],
          sections: [
            S('الصيغة الشرطية: الفعل المجرد بعد أفعال الطلب والاقتراح', [
              'بعد أفعال الاقتراح والطلب والإصرار (suggest, recommend, insist, demand, require, request, ask, propose) نستخدم that + المصدر المجرّد (base form) لجميع الفاعلين: I suggest that you try this machine. / He insisted that she be respected. / They demanded that the company send the same man. / The doctor recommended that he rest.',
              'بعد It is + صفة (essential, important, necessary, vital, crucial) + that نستخدم أيضاً المصدر المجرد: It is essential that a salesman be honest. / It is necessary that she feel respected. ولاحظ: be لا is، وchoose لا chooses.',
              'ملاحظة: في الأسلوب البريطاني قد نرى should + مصدر: I suggest that he should try it. وكلاهما صحيح، لكن المصدر المجرد أكثر رسمية وأكثر شيوعاً في الأمريكية. were في الشرط الرسمي: If I were you... / He behaves as if he were the owner. / I wish I were taller. (ومع wish نستخدم الماضي أو were لا المضارع).',
              'أخطاء: (خطأ) I suggest that he studies more → study. (خطأ) It is essential that she is here → be here. (خطأ) I recommend you to try it → I recommend that you try it / I recommend trying it.'
            ]),
            S('قصة قصيرة: الرجل ذو المعطف الرمادي', [
              'A man in a gray coat knocked at the door. \"Good morning, madam. I suggest that you try this vacuum cleaner for one minute.\" The woman laughed. \"It is essential that a salesman be honest,\" she said. \"Do you really sell for a little company?\" \"I insist that you see it yourself,\" the man answered. He did not push. He asked her to hold the machine, and he let her try it. \"It is important that the customer choose freely,\" he said. The woman tried the machine, and it worked well. But she did not buy it that day. A week later, she called the little company. \"I demand that you send the same man,\" she said. Why? Because he had not pushed her. It was necessary that she feel respected, and she did. The man in the gray coat sold three machines to her neighbors that month. \"My coat is gray,\" he said, \"but my advice must be honest.\"',
              'طرق رجل يرتدي معطفاً رمادياً الباب. قال: «صباح الخير سيدتي. أقترح أن تجرّبي هذه المكنسة دقيقة واحدة». ضحكت المرأة: «من الضروري أن يكون مندوب المبيعات صادقاً. هل تبيع حقاً لشركة صغيرة؟» أجاب الرجل: «أصرّ على أن تريه بنفسك». لم يضغط عليها. طلب منها أن تحمل المكنسة، وتركها تجربها. قال: «من المهم أن يختار الزبون بحرية». جرّبت المرأة المكنسة، وكانت تعمل جيداً. لكنها لم تشترها ذلك اليوم. بعد أسبوع، اتصلت بالشركة الصغيرة. قالت: «أطلب أن ترسلوا الرجل نفسه». لماذا؟ لأنه لم يضغط عليها. كان من الضروري أن تشعر بالاحترام، وقد شعرت. باع الرجل ذو المعطف الرمادي ثلاث مكنسات لجيرانها ذلك الشهر. قال: «معطفي رمادي، لكن نصيحتي يجب أن تكون صادقة».',
              'لاحظ: I suggest that you try / It is essential that a salesman be honest / I insist that you see / It is important that the customer choose / I demand that you send / It was necessary that she feel (الصيغة الشرطية: مصدر مجرّد بعد that).',
            ])
          ],
          examples: [
            E('I suggest that you try this machine.', 'أقترح أن تجرّبي هذه المكنسة.', 'suggest that + مصدر مجرد'),
            E('It is essential that a salesman be honest.', 'من الضروري أن يكون المندوب صادقاً.', 'It is essential that + be'),
            E('I insist that you see it yourself.', 'أصرّ على أن تريه بنفسك.', 'insist that + مصدر'),
            E('It is important that the customer choose freely.', 'من المهم أن يختار الزبون بحرية.', 'choose لا chooses'),
            E('I demand that you send the same man.', 'أطلب أن ترسلوا الرجل نفسه.', 'demand that + مصدر')
          ],
          pron: [
            P('suggest', '/səˈdʒest/', 'سَ-جِست', 'النبر على الثاني'),
            P('essential', '/ɪˈsenʃl/', 'إ-سِن-شِل', 'النبر على الثاني'),
            P('demand', '/dɪˈmænd/', 'دِ-ماند', 'النبر على الثاني'),
            P('customer', '/ˈkʌstəmər/', 'كَستَ-مَر', 'النبر على الأول'),
            P('honest', '/ˈɑːnɪst/', 'آ-نِست', 'حرف h يُنطق'),
            P('vacuum', '/ˈvækjuːm/', 'ڤاك-يوم', 'النبر على الأول')
          ],
          vocab: [
            V('suggest', 'يقترح', 'فعل', '/səˈdʒest/', 'I suggest that you try this machine.', 'أقترح أن تجرّبي هذه المكنسة.'),
            V('essential', 'ضروري / أساسي', 'صفة', '/ɪˈsenʃl/', 'It is essential that a salesman be honest.', 'من الضروري أن يكون المندوب صادقاً.'),
            V('demand', 'يطلب / يطالب', 'فعل', '/dɪˈmænd/', 'I demand that you send the same man.', 'أطلب أن ترسلوا الرجل نفسه.'),
            V('customer', 'زبون', 'اسم', '/ˈkʌstəmər/', 'It is important that the customer choose freely.', 'من المهم أن يختار الزبون بحرية.'),
            V('honest', 'صادق', 'صفة', '/ˈɑːnɪst/', 'My advice must be honest.', 'نصيحتي يجب أن تكون صادقة.'),
            V('vacuum', 'مكنسة كهربائية / فراغ', 'اسم', '/ˈvækjuːm/', 'He sold vacuum cleaners.', 'كان يبيع المكانس الكهربائية.'),
            V('insist', 'يصرّ', 'فعل', '/ɪnˈsɪst/', 'I insist that you see it yourself.', 'أصرّ على أن تريه بنفسك.'),
            V('respect', 'احترام / يحترم', 'اسم / فعل', '/rɪˈspekt/', 'It was necessary that she feel respected.', 'كان من الضروري أن تشعر بالاحترام.')
          ],
          grammar: [
            G('الصيغة الشرطية', 'The subjunctive', [
              'بعد suggest / recommend / insist / demand / require / request / propose + that: مصدر مجرّد لجميع الفاعلين: I suggest that he study. / They demanded that she leave. / It is essential that he be here.',
              'بعد It is important / necessary / essential / vital + that: It is important that the customer choose freely. (choose لا chooses، be لا is).',
              'were الرسمية: If I were you... / He behaves as if he were the owner. / I wish I were taller. وفي البريطانية: I suggest that he should try it. وأخطاء: (خطأ) that he studies → that he study. (خطأ) that she is here → that she be here.'
            ], [
              E('The doctor recommended that she rest for a week.', 'أوصى الطبيب أن ترتاح أسبوعاً.', 'recommend that + مصدر'),
              E('If I were you, I would apologize.', 'لو كنت مكانك، لاعتذرت.', 'were في الشرط الرسمي')
            ])
          ],
          mistakes: [
            M('I suggest that he studies more.', 'I suggest that he study more.', 'الصيغة الشرطية: مصدر مجرد بلا s.'),
            M('It is essential that she is here.', 'It is essential that she be here.', 'الصيغة الشرطية: be لا is.'),
            M('I demand that he leaves now.', 'I demand that he leave now.', 'leave لا leaves.'),
            M('I recommend you to try it.', 'I recommend that you try it.', 'recommend + that + جملة (أو recommend trying it).')
          ],
          dialogues: [
            DLG('الرجل ذو المعطف الرمادي والزبونة', 'على باب البيت', [
              ['الرجل', 'Good morning. I suggest that you try this vacuum for one minute.', 'صباح الخير. أقترح أن تجربي هذه المكنسة دقيقة واحدة.'],
              ['الزبونة', 'It is essential that a salesman be honest. Do you really sell for a little company?', 'من الضروري أن يكون مندوب المبيعات صادقاً. هل تبيع حقاً لشركة صغيرة؟'],
              ['الرجل', 'I insist that you see it yourself. Hold it, please.', 'أصرّ على أن تريه بنفسك. أمسكيه، من فضلك.'],
              ['الزبونة', 'Why are you not pushing me to buy?', 'لماذا لا تضغط عليّ للشراء؟'],
              ['الرجل', 'It is important that the customer choose freely. A quick sale is not worth a broken trust.', 'من المهم أن يختار الزبون بحرية. البيع السريع لا يستحق ثقة مكسورة.'],
              ['الزبونة', 'Then I demand that you come back next week. I want to think.', 'إذن أطلب أن تعود الأسبوع القادم. أريد التفكير.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: I suggest that he ____ more before the test.', ['study', 'studies', 'studied', 'studying'], 0, 'الصيغة الشرطية: مصدر مجرد study.'),
            X.mcq('vocabulary', 'ما معنى «essential»؟', ['ضروري / أساسي', 'صادق', 'زبون', 'احترام'], 0, 'essential = ضروري جداً.'),
            X.fill('grammar', 'أكمل بالشكل الصحيح (be):', 'It is essential that she ____ here on time.', 'be', 'الصيغة الشرطية: be لجميع الفاعلين.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['I', 'demand', 'that', 'you', 'send', 'the', 'same', 'man.'], 'demand that + مصدر مجرد.'),
            X.translate('ترجم إلى الإنجليزية: «من المهم أن يختار الزبون بحرية.»', 'It is important that the customer choose freely.', 'important that + مصدر مجرد.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'It is essential that a salesman be honest, so I insist that you see the machine yourself and choose freely.', ['من الضروري أن يكون المندوب صادقاً، لذلك أصرّ على أن تري المكنسة بنفسك وتختاري بحرية', 'من الضروري أن يبيع المندوب بسرعة، لذلك يضغط على الزبونة لتشترى فوراً', 'المندوب يطلب أن تدفع الزبونة قبل أن ترى المكنسة', 'المندوب ليس صادقاً، لذلك ترفض الزبونة أن تسمع نصيحته'], 0, 'essential that he be / insist that you see / choose freely = صيغة شرطية.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'I suggest that he studies more.', 'I suggest that he study more.', 'الصيغة الشرطية: مصدر مجرد بلا s.'),
            X.writing('اكتب ثلاث جمل فيها اقتراحات أو طلبات مستخدماً الصيغة الشرطية.', 14, ['suggest', 'essential'], 'I suggest that you read the question twice. It is essential that every student be present. My teacher demanded that we hand in the work today.', 'suggest / essential / demand + that + مصدر مجرد.'),
            X.speaking('انطق الجملة موضحاً الصيغة الشرطية:', 'I suggest that he study more, and it is essential that he be honest.', 'أبرز study و be (بلا s ولا is).')
          ],
          homework: 'اكتب خمس جمل فيها اقتراحات وطلبات مستخدماً الصيغة الشرطية. ثم شاهد القصة الثامنة في C1 عند 89:00:13.'
        }),

        L('اللعبة الطويلة: الاسمية (Nominalization)', 'The Long Game: Nominalization', {
          story: { n: 9, t: 322122, titleEn: 'The Long Game', titleAr: 'اللعبة الطويلة', book: 'Good to Great', rule: 'Nominalization' },
          objectives: [
            'تحويل الأفعال والصفات إلى أسماء لجعل الأسلوب أكثر رسمية وأكاديمية.',
            'استخدام تركيب the + اسم + of + اسم.',
            'التمييز بين الأسلوب الفعلي (فعل) والاسمي (اسم).',
            'تجنب الإفراط في الاسمية الذي يجعل الجملة غامضة وطويلة.'
          ],
          sections: [
            S('الاسمية: تحويل الفعل إلى اسم', [
              'الاسمية (Nominalization) تحويل الفعل أو الصفة إلى اسم: decide → decision، improve → improvement، analyze → analysis، grow → growth، choose → choice، develop → development، perform → performance، fail → failure، react → reaction، invest → investment، believe → belief.',
              'الغرض: جعل الأسلوب رسمياً وأكاديمياً وأكثر تركيزاً على الفكرة لا على الفاعل: They decided to change the plan → Their decision to change the plan was difficult. / The data improved → The improvement of the data was clear. / She analyzed the business → Her analysis of the business was deep.',
              'التركيب الشائع: the + اسم + of + اسم / the + اسم + possessive: the growth of the company = the company\'s growth / the analysis of the data / the development of a new product / the choice of a leader.',
              'الإفراط: الاسمية الزائدة تجعل الجملة ثقيلة وغامضة: (أفضل) We made an improvement of the performance → We improved the performance. (أفضل) He gave an explanation → He explained. فاستخدم الاسمية عندما تحمل الجملة معنى إضافياً، لا لمجرد الطول.'
            ]),
            S('قصة قصيرة: اللعبة الطويلة', [
              'For years, the company\'s performance was average. Then a new director, Nadia, began a deep analysis of the business. Her conclusion was simple: the company had too many products and too little focus. Her decision was not popular. \"We must make a choice,\" she said. \"The growth of the company depends on one thing we do well.\" Some managers disagreed. But the data showed a clear improvement after the change. Within five years, the company\'s development was remarkable. A journalist asked Nadia about her success. \"There was no magic,\" she said. \"There was an honest analysis, a hard decision, and years of patient work.\" Her advice to young leaders: \"Do not describe your plan with big words. Describe it with clear decisions.\"',
              'لسنوات، كان أداء الشركة متوسطاً. ثم بدأت مديرة جديدة، نادية، تحليلاً عميقاً للعمل. كان استنتاجها بسيطاً: كان لدى الشركة منتجات كثيرة جداً وتركيز قليل جداً. لم يكن قرارها شائعاً. قالت: «علينا أن نختار. يعتمد نمو الشركة على شيء واحد نُحسنه». اختلف بعض المديرين. لكن البيانات أظهرت تحسناً واضحاً بعد التغيير. خلال خمس سنوات، كان تطوير الشركة لافتاً. سأل صحفي نادية عن نجاحها. قالت: «لم يكن هناك سحر. كان هناك تحليل صادق، وقرار صعب، وسنوات من العمل الصبور». نصيحتها للقادة الشباب: «لا تصفوا خطتكم بكلمات كبيرة. صفوها بقرارات واضحة».',
              'لاحظ: the company\'s performance، a deep analysis of the business، her conclusion، her decision was not popular، make a choice، the growth of the company، a clear improvement، the company\'s development، her advice، clear decisions (اسمية من perform / analyze / conclude / decide / choose / grow / improve / develop / advise).',
            ])
          ],
          examples: [
            E('Her decision was not popular.', 'لم يكن قرارها شائعاً.', 'decide → decision'),
            E('The analysis of the data showed a clear improvement.', 'أظهر تحليل البيانات تحسناً واضحاً.', 'analyze → analysis / improve → improvement'),
            E('The growth of the company depends on focus.', 'يعتمد نمو الشركة على التركيز.', 'grow → growth'),
            E('Within five years, the company\'s development was remarkable.', 'خلال خمس سنوات، كان تطوير الشركة لافتاً.', 'develop → development'),
            E('We must make a choice.', 'علينا أن نختار.', 'choose → choice')
          ],
          pron: [
            P('decision', '/dɪˈsɪʒn/', 'دِ-سِ-ژِن', 'النبر على الثاني'),
            P('analysis', '/əˈnæləsɪs/', 'أَ-نا-لَ-سِس', 'النبر على الثاني'),
            P('improvement', '/ɪmˈpruːvmənt/', 'إم-پروڤ-مِنت', 'النبر على الثاني'),
            P('development', '/dɪˈveləpmənt/', 'دِ-ڤِ-لَپ-مِنت', 'النبر على الثاني'),
            P('choice', '/tʃɔɪs/', 'تشويس', 'الحركة /ɔɪ/'),
            P('remarkable', '/rɪˈmɑːrkəbl/', 'رِ-مار-كَ-بِل', 'النبر على الثاني')
          ],
          vocab: [
            V('decision', 'قرار', 'اسم', '/dɪˈsɪʒn/', 'Her decision was not popular.', 'لم يكن قرارها شائعاً.'),
            V('analysis', 'تحليل', 'اسم', '/əˈnæləsɪs/', 'She began a deep analysis of the business.', 'بدأت تحليلاً عميقاً للعمل.'),
            V('improvement', 'تحسّن', 'اسم', '/ɪmˈpruːvmənt/', 'The data showed a clear improvement.', 'أظهرت البيانات تحسناً واضحاً.'),
            V('development', 'تطوير', 'اسم', '/dɪˈveləpmənt/', 'The company\'s development was remarkable.', 'كان تطوير الشركة لافتاً.'),
            V('choice', 'خيار', 'اسم', '/tʃɔɪs/', 'We must make a choice.', 'علينا أن نختار.'),
            V('growth', 'نمو', 'اسم', '/ɡroʊθ/', 'The growth of the company depends on focus.', 'يعتمد نمو الشركة على التركيز.'),
            V('performance', 'أداء', 'اسم', '/pərˈfɔːrməns/', 'The company\'s performance was average.', 'كان أداء الشركة متوسطاً.'),
            V('focus', 'تركيز', 'اسم / فعل', '/ˈfoʊkəs/', 'Too many products and too little focus.', 'منتجات كثيرة جداً وتركيز قليل جداً.')
          ],
          grammar: [
            G('الاسمية', 'Nominalization', [
              'تحويل الفعل / الصفة إلى اسم: decide → decision، choose → choice، grow → growth، improve → improvement، analyze → analysis، develop → development، perform → performance، fail → failure، react → reaction، invest → investment.',
              'الاستخدام الرسمي: They decided to change → Their decision to change... / The data improved → The improvement of the data... / the + اسم + of + اسم: the growth of the company.',
              'لا تفرط: (ثقيل) We made an improvement of the performance → We improved the performance. والاسمية الجيدة تحمل معنى إضافياً لا مجرد طول.'
            ], [
              E('His failure taught him more than his success.', 'علّمه فشله أكثر من نجاحه.', 'fail → failure'),
              E('The investment in new machines was a wise decision.', 'كان الاستثمار في آلات جديدة قراراً حكيماً.', 'invest → investment / decide → decision')
            ])
          ],
          mistakes: [
            M('Her analyze of the data was deep.', 'Her analysis of the data was deep.', 'analyze (فعل) → analysis (اسم).'),
            M('The company grow was fast.', 'The company\'s growth was fast.', 'grow → growth، ونستخدم صيغة الملكية.'),
            M('The decision was make last year.', 'The decision was made last year.', 'اسم decision + فعل made.'),
            M('We made an improvement of the performance.', 'We improved the performance.', 'تجنب الاسمية الزائدة عندما يكفي الفعل.')
          ],
          dialogues: [
            DLG('نادية والصحفي', 'بعد خمس سنوات من التغيير', [
              ['الصحفي', 'Nadia, your decision was not popular. Why did you change the company?', 'نادية، لم يكن قرارك شائعاً. لماذا غيّرتِ الشركة؟'],
              ['نادية', 'My analysis of the business was simple: too many products, too little focus. The growth of the company depended on a choice.', 'كان تحليلي للعمل بسيطاً: منتجات كثيرة جداً وتركيز قليل جداً. كان نمو الشركة يعتمد على اختيار.'],
              ['الصحفي', 'And the managers disagreed?', 'وهل اختلف المديرون؟'],
              ['نادية', 'Yes, but the data showed an improvement after the change. Their disagreement was honest, and I respected it.', 'نعم، لكن البيانات أظهرت تحسناً بعد التغيير. كان اختلافهم صادقاً، وقد احترمته.'],
              ['الصحفي', 'What advice do you give to young leaders?', 'ما نصيحتك للقادة الشباب؟'],
              ['نادية', 'Do not describe your plan with big words. Describe it with clear decisions. The development of a company starts with one choice.', 'لا تصفوا خطتكم بكلمات كبيرة. صفوها بقرارات واضحة. تطوير الشركة يبدأ بخيار واحد.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل بالاسم الصحيح: Her ____ of the data was deep.', ['analysis', 'analyze', 'analyzed', 'analysing'], 0, 'analyze → analysis (اسم).'),
            X.mcq('vocabulary', 'ما معنى «performance»؟', ['أداء', 'نمو', 'قرار', 'خيار'], 0, 'performance = مستوى العمل أو الإنجاز.'),
            X.fill('grammar', 'أكمل بالاسم المشتق من (choose):', 'We must make a ____ about our products.', 'choice', 'choose → choice.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['The', 'growth', 'of', 'the', 'company', 'depends', 'on', 'focus.'], 'the + اسم + of + اسم.'),
            X.translate('ترجم إلى الإنجليزية: «كان تحليلها للعمل عميقاً.»', 'Her analysis of the business was deep.', 'analysis of + اسم.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Her decision was not popular, but her analysis of the data showed a clear improvement and strong growth.', ['لم يكن قرارها شائعاً، لكن تحليلها للبيانات أظهر تحسناً واضحاً ونمواً قوياً', 'كان قرارها شائعاً لأن تحليلها للبيانات أظهر خسارة ونمواً ضعيفاً', 'لم تحلل البيانات ولا اتخذت قراراً، لكن الشركة نمت وحدها', 'المديرون اتخذوا القرار بدلاً منها، وأظهرت البيانات تحسناً بعد رحيلها'], 0, 'decision / analysis / improvement / growth = أسماء مشتقة.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'The company grow was fast.', 'The company\'s growth was fast.', 'grow → growth، ونستخدم صيغة الملكية.'),
            X.writing('اكتب ثلاث جمل بأسلوب اسمي رسمي عن موضوع تعرفه مستخدماً أسماء مشتقة من أفعال.', 14, ['decision', 'analysis'], 'My decision to study every day improved my speaking. A careful analysis of my mistakes showed the same problem twice. The development of good habits takes patience, and the improvement is slow but real.', 'decide → decision، analyze → analysis، improve → improvement، develop → development.'),
            X.speaking('انطق الجملة موضحاً الأسماء المشتقة:', 'Her decision followed a deep analysis, and the improvement led to growth.', 'أبرز decision ثم analysis ثم improvement ثم growth.')
          ],
          homework: 'اكتب خمس جمل بأسلوب اسمي رسمي عن قصة شركة أو مشروع تعرفه. ثم شاهد القصة التاسعة في C1 عند 89:28:42.'
        }),

        L('سؤال ليندا: روابط الخطاب الرسمية', 'The Linda Question: Formal discourse markers', {
          story: { n: 10, t: 323540, titleEn: 'The Linda Question', titleAr: 'سؤال ليندا', book: 'Thinking, Fast and Slow', rule: 'Formal discourse markers' },
          objectives: [
            'استخدام روابط الإضافة: moreover, in addition, furthermore.',
            'استخدام روابط التناقض: however, nevertheless, on the other hand, in contrast.',
            'استخدام روابط النتيجة: therefore, consequently, thus, hence, as a result.',
            'استخدام روابط التوضيح والتلخيص: in other words, namely, to sum up، وضبط الترقيم.'
          ],
          sections: [
            S('روابط الخطاب الرسمية: ترتيب الأفكار', [
              'الإضافة: moreover (وعلاوة على ذلك)، furthermore (وبالإضافة إلى ذلك)، in addition (بالإضافة): Moreover, it sounds more complete. / Furthermore, the second answer fits the description.',
              'التناقض: however (لكن / مع ذلك)، nevertheless (ومع ذلك)، on the other hand (من ناحية أخرى)، in contrast (في المقابل): However, a combination cannot be more probable than one of its parts. / Nevertheless, (b) feels more true. / On the other hand, (a) is logically stronger.',
              'النتيجة: therefore (لذلك)، consequently (وبالتالي)، thus (وبذلك)، hence (ومن ثم)، as a result (ونتيجة لذلك): Therefore, (a) must be more probable. / Consequently, we confuse what fits with what is probable. / Thus, a good answer needs logic.',
              'التوضيح والتلخيص: in other words (بعبارة أخرى)، namely (أي)، to sum up (خلاصة): In other words, (b) is a smaller event inside (a). / To sum up: our minds love stories, but probability loves logic.',
              'الترقيم: however وtherefore وmoreover تأتي غالباً بعد نقطة أو فاصلة منقوطة ثم فاصلة: It fits. However, it is less probable. / It fits; however, it is less probable. ولا نضعها كـ but داخل الجملة بلا ترقيم: (خطأ) However it sounds complete but it is less probable → However, it sounds complete, but it is less probable.'
            ]),
            S('قصة قصيرة: سؤال ليندا', [
              'In a university class, the professor told the Linda story. Linda is thirty-one, single, outspoken, and bright. She studied philosophy and cares about justice. Which is more probable: (a) Linda is a bank teller, or (b) Linda is a bank teller and a feminist? Most students chose (b). The professor smiled. \"Indeed, the description fits the second answer. Moreover, it sounds more complete. However, there is a rule of logic: a combination cannot be more probable than one of its parts. In other words, (b) is a smaller event inside (a). Therefore, (a) must be more probable.\" A student raised his hand. \"Nevertheless, (b) feels more true, because of the story about Linda.\" \"Exactly,\" the professor said. \"Consequently, we confuse what fits with what is probable. Thus, a good answer needs logic, not only feelings. To sum up: our minds love stories, but probability loves logic.\"',
              'في صف جامعي، روى الأستاذ قصة ليندا. ليندا في الحادية والثلاثين، عزباء، صريحة وذكية. درست الفلسفة وتهتم بالعدالة. أيّ الاحتمالين أكبر: (أ) ليندا موظفة في بنك، أم (ب) ليندا موظفة في بنك ونسوية؟ اختار معظم الطلاب (ب). ابتسم الأستاذ: «في الواقع، يلائم الوصفُ الإجابةَ الثانية. علاوة على ذلك، تبدو أكثر اكتمالاً. ومع ذلك، هناك قاعدة منطقية: لا يمكن أن يكون اجتماع أمرين أكثر احتمالاً من أحد أجزائه. بعبارة أخرى، (ب) حدث أصغر داخل (أ). لذلك، (أ) لا بد أن يكون أكثر احتمالاً». رفع طالب يده: «مع ذلك، تبدو (ب) أصدق بسبب قصة ليندا». قال الأستاذ: «بالضبط. وبالتالي، نخلط بين ما يلائم وما هو محتمل. وهكذا، تحتاج الإجابة الجيدة إلى منطق لا مشاعر فقط. خلاصة: عقولنا تحب القصص، لكن الاحتمال يحب المنطق».',
              'لاحظ: Moreover، However، In other words، Therefore، Nevertheless، Consequently، Thus، To sum up (روابط خطاب رسمية تنظم الحجة: إضافة وتناقض ونتيجة وتوضيح وتلخيص).',
            ])
          ],
          examples: [
            E('Indeed, the description fits the second answer.', 'في الواقع، يلائم الوصف الإجابة الثانية.', 'indeed = تأكيد'),
            E('Moreover, it sounds more complete.', 'علاوة على ذلك، تبدو أكثر اكتمالاً.', 'moreover = إضافة'),
            E('However, a combination cannot be more probable than one of its parts.', 'ومع ذلك، لا يمكن أن يكون الاجتماع أكثر احتمالاً من أحد أجزائه.', 'however = تناقض'),
            E('In other words, (b) is a smaller event inside (a).', 'بعبارة أخرى، (ب) حدث أصغر داخل (أ).', 'in other words = توضيح'),
            E('Therefore, (a) must be more probable.', 'لذلك، (أ) لا بد أن يكون أكثر احتمالاً.', 'therefore = نتيجة')
          ],
          pron: [
            P('probability', '/ˌprɑːbəˈbɪləti/', 'پرا-بَ-بِ-لَ-تي', 'النبر على الرابع'),
            P('feminist', '/ˈfemənɪst/', 'فِ-مَ-نِست', 'النبر على الأول'),
            P('combination', '/ˌkɑːmbɪˈneɪʃn/', 'كام-بِ-نَيْ-شِن', 'النبر على الثالث'),
            P('logic', '/ˈlɑːdʒɪk/', 'لا-جِك', 'النبر على الأول'),
            P('description', '/dɪˈskrɪpʃn/', 'دِ-سكرِپ-شِن', 'النبر على الثاني'),
            P('consequently', '/ˈkɑːnsəkwentli/', 'كان-سَ-كوِنت-لي', 'النبر على الأول')
          ],
          vocab: [
            V('however', 'لكن / مع ذلك', 'رابط', '/haʊˈevər/', 'However, there is a rule of logic.', 'ومع ذلك، هناك قاعدة منطقية.'),
            V('therefore', 'لذلك', 'رابط', '/ˈðerfɔːr/', 'Therefore, (a) must be more probable.', 'لذلك، (أ) لا بد أن يكون أكثر احتمالاً.'),
            V('moreover', 'علاوة على ذلك', 'رابط', '/mɔːrˈoʊvər/', 'Moreover, it sounds more complete.', 'علاوة على ذلك، تبدو أكثر اكتمالاً.'),
            V('nevertheless', 'ومع ذلك', 'رابط', '/ˌnevərðəˈles/', 'Nevertheless, (b) feels more true.', 'ومع ذلك، تبدو (ب) أصدق.'),
            V('consequently', 'وبالتالي', 'رابط', '/ˈkɑːnsəkwentli/', 'Consequently, we confuse what fits with what is probable.', 'وبالتالي، نخلط بين ما يلائم وما هو محتمل.'),
            V('indeed', 'في الواقع / حقاً', 'ظرف', '/ɪnˈdiːd/', 'Indeed, the description fits.', 'في الواقع، يلائم الوصف.'),
            V('probable', 'محتمل / مرجح', 'صفة', '/ˈprɑːbəbl/', 'Which answer is more probable?', 'أي إجابة أكثر احتمالاً؟'),
            V('logic', 'منطق', 'اسم', '/ˈlɑːdʒɪk/', 'Probability loves logic.', 'الاحتمال يحب المنطق.')
          ],
          grammar: [
            G('روابط الخطاب الرسمية', 'Formal discourse markers', [
              'الإضافة: moreover / furthermore / in addition. التناقض: however / nevertheless / on the other hand / in contrast. النتيجة: therefore / consequently / thus / hence / as a result.',
              'التوضيح: in other words / namely. التلخيص: to sum up / finally / in conclusion. التأكيد: indeed / arguably.',
              'الترقيم: بعد النقطة أو الفاصلة المنقوطة + فاصلة: It fits. However, it is less probable. / It fits; however, it is less probable. ولا but معها: (خطأ) However, it fits, but it is less probable → However, it fits, it is less probable (أو However, it fits. Nevertheless, ...).'
            ], [
              E('The plan was expensive; nevertheless, we accepted it.', 'كانت الخطة مكلفة؛ ومع ذلك، قبلناها.', 'nevertheless = تناقض'),
              E('He did not study; consequently, he failed.', 'لم يدرس؛ وبالتالي، فشل.', 'consequently = نتيجة')
            ])
          ],
          mistakes: [
            M('However it sounds complete but it is less probable.', 'However, it sounds complete, but it is less probable.', 'نحتاج فاصلة بعد however، ولا نكرر لكن مرتين بلا داعٍ.'),
            M('Moreover, but the second answer fits.', 'Moreover, the second answer fits.', 'لا but مع moreover.'),
            M('Therefore we can conclude that...?', 'Therefore, we can conclude that...', 'في الكتابة الرسمية نضع فاصلة بعد therefore في البداية.'),
            M('In other words, (b) is more smaller event.', 'In other words, (b) is a smaller event.', 'لا نضع more مع smaller.')
          ],
          dialogues: [
            DLG('الأستاذ والطالب', 'في الصف بعد سؤال ليندا', [
              ['الأستاذ', 'Which is more probable: Linda is a bank teller, or a bank teller and a feminist?', 'أيّهما أكثر احتمالاً: ليندا موظفة بنك، أم موظفة بنك ونسوية؟'],
              ['الطالب', 'The second one, of course. Moreover, the description fits her perfectly.', 'الثانية بالطبع. علاوة على ذلك، يلائمها الوصف تماماً.'],
              ['الأستاذ', 'Indeed, it fits. However, a combination cannot be more probable than one of its parts.', 'في الواقع، يلائمها. ومع ذلك، لا يمكن أن يكون الاجتماع أكثر احتمالاً من أحد أجزائه.'],
              ['الطالب', 'Nevertheless, it feels more true.', 'ومع ذلك، تبدو أصدق.'],
              ['الأستاذ', 'Consequently, you confuse what fits with what is probable. In other words, feelings are not logic.', 'وبالتالي، تخلط بين ما يلائم وما هو محتمل. بعبارة أخرى، المشاعر ليست منطقاً.'],
              ['الطالب', 'Therefore, the first answer is the logical one. To sum up: stories beat logic in our minds.', 'لذلك، الإجابة الأولى هي المنطقية. خلاصة: القصص تغلب المنطق في عقولنا.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل بالرابط المناسب للنتيجة: The road was closed; ____, we arrived late.', ['therefore', 'moreover', 'however', 'indeed'], 0, 'therefore = نتيجة.'),
            X.mcq('vocabulary', 'ما معنى «nevertheless»؟', ['ومع ذلك', 'علاوة على ذلك', 'لذلك', 'بعبارة أخرى'], 0, 'nevertheless = تناقض بمعنى ومع ذلك.'),
            X.fill('grammar', 'أكمل بالرابط المناسب للإضافة:', 'The answer fits; ____, it sounds complete.', 'moreover', 'moreover = علاوة على ذلك.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['Therefore,', 'the', 'first', 'answer', 'must', 'be', 'more', 'probable.'], 'therefore = نتيجة.'),
            X.translate('ترجم إلى الإنجليزية: «بعبارة أخرى، الإجابة الثانية حدث أصغر.»', 'In other words, the second answer is a smaller event.', 'in other words = توضيح.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'However, a combination cannot be more probable than one of its parts; therefore, the first answer must be more probable, even though the second feels truer.', ['ومع ذلك، لا يمكن أن يكون الاجتماع أكثر احتمالاً من أحد أجزائه؛ لذلك لا بد أن الإجابة الأولى أكثر احتمالاً، رغم أن الثانية تبدو أصدق', 'لأن الاجتماع أكثر احتمالاً من أجزائه، فالإجابة الثانية هي الصحيحة منطقياً', 'الإجابتان متساويتان، لذلك لا يمكن اختيار واحدة', 'الشعور بأن الثانية أصدق يثبت أنها الأكثر احتمالاً'], 0, 'however = تناقض، therefore = نتيجة، even though = رغم أن.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'Moreover, but the second answer fits.', 'Moreover, the second answer fits.', 'لا نستخدم but مع moreover.'),
            X.writing('اكتب فقرة قصيرة (ثلاث جمل على الأقل) عن موضوع تعرفه مستخدماً moreover و however و therefore.', 14, ['moreover', 'however'], 'Learning a language takes time. Moreover, it requires daily practice. However, many people stop after a few weeks. Therefore, a small daily habit is better than a long lesson once a month.', 'moreover للإضافة، however للتناقض، therefore للنتيجة.'),
            X.speaking('انطق الفقرة موضحاً الروابط:', 'Indeed, the second answer fits. However, a combination cannot be more probable than its parts. Therefore, the first answer is more probable.', 'توقف توقفاً قصيراً بعد كل رابط مع الفاصلة.')
          ],
          homework: 'اكتب فقرة من خمس جمل عن موضوع تعرفه مستخدماً ثلاثة روابط رسمية على الأقل. ثم شاهد القصة العاشرة في C1 عند 89:52:20.'
        })
      ]
    },
    /* ================= c1-t3: الدورة الثالثة — القصص 11–15 ================= */
    {
      id: 'c1-t3', slug: 'c1-cycle-3-emphasis-relatives-concession-unreal-past', icon: 'chat', color: '#991B1B',
      ar: 'الدورة الثالثة: التوكيد والجمل الموصولة والتنازل والماضي غير الواقعي', en: 'Cycle 3: Emphasis, Relatives, Concession & the Unreal Past',
      desc: 'القصص 11–15 من الفيديو: الخريطة في الصفحة الأخيرة، الكرسي الثاني، الباب المجاور، النرد المحمّل، الحلاقة في الغابة — مع do التوكيدية، وتقديم العناصر للتوكيد، والجمل الموصولة مع أدوات الكمية، وجمل التنازل، والماضي غير الواقعي.',
      lessons: [
        L('الخريطة في الصفحة الأخيرة: do التوكيدية', 'The Map on the Last Page: Emphatic do', {
          story: { n: 11, t: 325025, titleEn: 'The Map on the Last Page', titleAr: 'الخريطة في الصفحة الأخيرة', book: 'The Tipping Point', rule: 'Emphatic do' },
          objectives: [
            'استخدام do / does / did + المصدر لتوكيد الجملة المثبتة.',
            'استخدام do التوكيدية في الأمر (Do sit down) ومع الفعل المصدري.',
            'التعبير عن التناقض والتوكيد (I don\'t like tea, but I do like coffee).',
            'تجنب do التوكيدية مع be والأفعال الناقصة.'
          ],
          sections: [
            S('do التوكيدية: أؤكد أني أفعل', [
              'نضيف do / does / did + المصدر إلى الجملة المثبتة لتوكيد الفعل: I do care. = أنا فعلاً أهتم. / She does believe it. / He did try, even if he failed. وتُستخدم souvent للرد على نفي أو شك: \"You don\'t care.\" \"I do care.\"',
              'في الأمر: Do sit down. = اجلس، أرجوك. Do be careful. = كن حذراً فعلاً. وهي أكثر رسمية وتأكيداً من الأمر العادي.',
              'في التناقض: I don\'t like tea, but I do like coffee. / He said nobody read it, but she did read it.',
              'لا نستخدمها مع be ولا مع الأفعال الناقصة: (خطأ) I do am tired → I am tired. (خطأ) She does can swim → She can swim. (خطأ) He did not improved → He did not improve (بعد did مصدر).'
            ]),
            S('قصة قصيرة: الخريطة في الصفحة الأخيرة', [
              '\"Nobody cares about our street,\" a student said. \"I do care,\" the teacher answered. Her name was Nadia, and she did believe that small things can change a place. In a report about the city, she found a map on the last page. Nobody had read it, but she did read it. The map showed an old plan: one small park, one clean wall, one meeting place. \"It does look like a good plan,\" she said. Some neighbors said, \"We don\'t have money.\" But Nadia did have an idea. She asked each family for one hour on Saturday. On the first Saturday, only three people came. She did not stop. She painted one wall and planted ten flowers. A month later, the wall looked nice, and the flowers did grow. More people came. By summer, the small park was real. The student who had said nobody cares came back. \"You did care,\" he said. \"And now I do too.\" Nadia smiled. \"That is the tip: one person does something, then another does it too.\"',
              'قال طالب: «لا يهتم أحد بشارعنا». أجابت المعلمة: «أنا أهتم فعلاً». كان اسمها نادية، وكانت تؤمن فعلاً أن الأشياء الصغيرة تستطيع تغيير مكان. في تقرير عن المدينة، وجدت خريطة في الصفحة الأخيرة. لم يقرأها أحد، لكنها قرأتها فعلاً. أظهرت الخريطة خطة قديمة: حديقة صغيرة، جدار نظيف، مكان للاجتماع. قالت: «تبدو فعلاً خطة جيدة». قال بعض الجيران: «ليس لدينا مال». لكن نادية كانت لديها فكرة فعلاً. طلبت من كل أسرة ساعة يوم السبت. في السبت الأول، جاء ثلاثة فقط. لم تتوقف. طلت جداراً وزرعت عشر زهور. بعد شهر، بدا الجدار جميلاً، ونمت الزهور فعلاً. جاء الناس أكثر. بحلول الصيف، أصبحت الحديقة الصغيرة حقيقية. عاد الطالب الذي قال إن لا أحد يهتم. قال: «أنتِ اهتممتِ فعلاً. والآن أنا أيضاً أهتم». ابتسمت نادية: «هذه هي النقطة: شخص يفعل شيئاً، ثم يفعل آخر الشيء نفسه».',
              'لاحظ: I do care / she did believe / she did read / It does look / Nadia did have / did grow / it did not stop / You did care / now I do too (do/does/did + مصدر للتوكيد، والنفي بـ did not + مصدر).',
            ])
          ],
          examples: [
            E('I do care about our street.', 'أنا فعلاً أهتم بشارعنا.', 'do + مصدر للتوكيد'),
            E('She did believe that small things can change a place.', 'كانت تؤمن فعلاً أن الأشياء الصغيرة تستطيع تغيير مكان.', 'did + مصدر في الماضي'),
            E('Nobody had read the map, but she did read it.', 'لم يقرأ أحد الخريطة، لكنها قرأتها فعلاً.', 'did للتناقض مع النفي'),
            E('It does look like a good plan.', 'تبدو فعلاً خطة جيدة.', 'does + مصدر'),
            E('Do sit down and tell me more.', 'اجلس، أرجوك، وأخبرني المزيد.', 'do في الأمر')
          ],
          pron: [
            P('believe', '/bɪˈliːv/', 'بِ-ليڤ', 'النبر على الثاني'),
            P('care', '/ker/', 'كير', 'النهاية /er/'),
            P('tip', '/tɪp/', 'تِپ', 'الحركة /ɪ/ قصيرة'),
            P('neighbor', '/ˈneɪbər/', 'نَيْ-بَر', 'النبر على الأول'),
            P('plan', '/plæn/', 'پلان', 'الحركة /æ/'),
            P('change', '/tʃeɪndʒ/', 'تشينج', 'الحركة /eɪ/')
          ],
          vocab: [
            V('care', 'يهتم', 'فعل', '/ker/', 'I do care about our street.', 'أنا فعلاً أهتم بشارعنا.'),
            V('believe', 'يؤمن / يعتقد', 'فعل', '/bɪˈliːv/', 'She did believe that small things matter.', 'كانت تؤمن فعلاً أن الأشياء الصغيرة مهمة.'),
            V('tip', 'نقطة تحوّل / نصيحة', 'اسم', '/tɪp/', 'That is the tip: one person does something.', 'هذه هي النقطة: شخص يفعل شيئاً.'),
            V('neighbor', 'جار', 'اسم', '/ˈneɪbər/', 'Some neighbors said they had no money.', 'قال بعض الجيران إنه ليس لديهم مال.'),
            V('plan', 'خطة', 'اسم', '/plæn/', 'The map showed an old plan.', 'أظهرت الخريطة خطة قديمة.'),
            V('change', 'يغيّر / تغيير', 'فعل / اسم', '/tʃeɪndʒ/', 'Small things can change a place.', 'الأشياء الصغيرة تستطيع تغيير مكان.'),
            V('grow', 'ينمو', 'فعل', '/ɡroʊ/', 'The flowers did grow.', 'الزهور نمت فعلاً.'),
            V('real', 'حقيقي', 'صفة', '/ˈriːəl/', 'By summer, the park was real.', 'بحلول الصيف، أصبحت الحديقة حقيقية.')
          ],
          grammar: [
            G('do التوكيدية', 'Emphatic do', [
              'do / does / did + مصدر في الجملة المثبتة للتوكيد: I do care. / She does believe it. / He did try.',
              'في الأمر: Do sit down. / Do be careful. وفي التناقض: I don\'t like tea, but I do like coffee.',
              'لا تُستخدم مع be أو الأفعال الناقصة: (خطأ) I do am tired → I am tired. / (خطأ) She does can swim → She can swim. وبعد did النافية نستخدم المصدر: He did not improve.'
            ], [
              E('I do want to help you.', 'أريد فعلاً مساعدتك.', 'do + مصدر'),
              E('She did finish the work, even if it was late.', 'أنهت العمل فعلاً، حتى لو كان متأخراً.', 'did + مصدر')
            ])
          ],
          mistakes: [
            M('I do am tired today.', 'I am tired today.', 'لا نستخدم do مع be.'),
            M('She does can swim very well.', 'She can swim very well.', 'لا نستخدم do مع الأفعال الناقصة.'),
            M('He did not improved the plan.', 'He did not improve the plan.', 'بعد did النافية مصدر improve.'),
            M('Do you be careful with the wall.', 'Do be careful with the wall.', 'في الأمر التوكيدي: Do be careful (بلا you).')
          ],
          dialogues: [
            DLG('نادية والطالب', 'بعد أشهر من العمل في الشارع', [
              ['الطالب', 'Nobody cares about our street. Why are you still working?', 'لا يهتم أحد بشارعنا. لماذا ما زلت تعملين؟'],
              ['نادية', 'I do care. And I did believe that small things can change a place.', 'أنا أهتم فعلاً. وكنت أؤمن فعلاً أن الأشياء الصغيرة تغيّر مكاناً.'],
              ['الطالب', 'But nobody read that old map.', 'لكن أحداً لم يقرأ تلك الخريطة القديمة.'],
              ['نادية', 'Nobody had read it, but I did read it. It does look like a good plan.', 'لم يقرأها أحد، لكنني قرأتها فعلاً. تبدو فعلاً خطة جيدة.'],
              ['الطالب', 'And the flowers? They looked dead.', 'والزهور؟ بدت ميتة.'],
              ['نادية', 'They did grow. Look at them now. Do come on Saturday and help us.', 'لقد نمت فعلاً. انظر إليها الآن. تعال يوم السبت وساعدنا.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل للرد على النفي: \"You don\'t care.\" \"I ____ care!\"', ['do', 'am', 'does', 'did'], 0, 'do التوكيدية مع I في المضارع.'),
            X.mcq('vocabulary', 'ما معنى «neighbor»؟', ['جار', 'طالب', 'خريطة', 'زهرة'], 0, 'neighbor = شخص يسكن قريباً منك.'),
            X.fill('grammar', 'أكمل بـ do التوكيدية في الماضي:', 'He ____ try, even if he failed.', 'did', 'في الماضي: did + مصدر.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['It', 'does', 'look', 'like', 'a', 'good', 'plan.'], 'does + مصدر للتوكيد.'),
            X.translate('ترجم إلى الإنجليزية: «اجلس، أرجوك، وأخبرني المزيد.»', 'Do sit down and tell me more.', 'Do + الأمر للتوكيد.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Nobody had read the map, but Nadia did read it, and the flowers did grow after a month.', ['لم يقرأ أحد الخريطة، لكن نادية قرأتها فعلاً، ونمت الزهور فعلاً بعد شهر', 'قرأ الجميع الخريطة، لكن الزهور لم تنمُ أبداً', 'لم تقرأ نادية الخريطة لأنها كانت في الصفحة الأخيرة', 'الزهور نمت فوراً لأن الجميع ساعدوا في الزراعة'], 0, 'did read / did grow = توكيد الفعل الماضي.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'She does can swim very well.', 'She can swim very well.', 'لا نستخدم do مع الأفعال الناقصة.'),
            X.writing('اكتب ثلاث جمل تؤكد فيها أفعالاً في المضارع والماضي مستخدماً do التوكيدية.', 12, ['do', 'did'], 'I do enjoy learning English. She did help me last week, even though she was busy. They do not have much money, but they do care about their street.', 'do / does / did + مصدر للتوكيد.'),
            X.speaking('انطق الجملة موضحاً التوكيد:', 'I do care, and I did read the old map. The flowers did grow!', 'أبرز do و did و did في الأفعال.')
          ],
          homework: 'اكتب خمس جمل تؤكد فيها أفعالاً مختلفة مستخدماً do التوكيدية. ثم شاهد القصة الحادية عشرة في C1 عند 90:17:05.'
        }),

        L('الكرسي الثاني: تقديم العناصر للتوكيد', 'The Second Chair: Fronting for emphasis', {
          story: { n: 12, t: 326413, titleEn: 'The Second Chair', titleAr: 'الكرسي الثاني', book: 'Ego Is the Enemy', rule: 'Fronting for emphasis' },
          objectives: [
            'تقديم المفعول به إلى بداية الجملة للتوكيد.',
            'تقديم الصفة مع though / as (Tired though he was...).',
            'تقديم الظرف والمكان للتوكيد.',
            'تجنب تكرار الضمير بعد تقديم المفعول.'
          ],
          sections: [
            S('التقديم: ضع المهم في البداية', [
              'تقديم المفعول به: Her solos I remember. = سولوها أنا أتذكر. (بدل I remember her solos). / The second chair, the music needed. / This book, everyone should read. ولا نكرر الضمير: (خطأ) Her solos I remembered them → Her solos I remembered.',
              'تقديم الصفة مع though / as: Tired though he was, he continued. = رغم تعبه، استمر. / Beautiful as it was, nobody bought it. و as / though هنا بمعنى «رغم أن».',
              'تقديم الظرف: After the concert, the conductor told her. / In the jungle, night comes quickly. / Never have I seen... (مع تقديم ظرف منفي يحدث قلب).',
              'الغرض: التوكيد والتناقض والإيقاع الأدبي. ونستخدمه أكثر في الكتابة الرسمية والأدبية لا في المحادثة اليومية: (عادي) I remember her solos. → (مؤكد) Her solos I remember.'
            ]),
            S('قصة قصيرة: الكرسي الثاني', [
              'The second chair of the orchestra, nobody wanted it? That is not true: many players wanted it, but only one could sit there. Mariam was the second violinist. The first chair, everyone saw, but the second chair, the music needed. \"Her solos I remember,\" the conductor said, \"but her listening I admire more.\" The first violinist was famous, yet often late. The second one was quiet and always prepared. One evening, the first violinist became sick. The concert must go on. Mariam took the first chair. Beautiful it was not at first: her hands were shaking. But after ten minutes, the music was perfect. After the concert, the conductor told her, \"Tonight, you were first. But tomorrow, you will be second again.\" \"I know,\" she smiled. \"The second chair, I will keep in my heart. It taught me how to listen.\"',
              'الكرسي الثاني في الأوركسترا، لم يرده أحد؟ هذا غير صحيح: كثير من العازفين أرادوه، لكن واحداً فقط يستطيع الجلوس هناك. كانت مريم عازفة الكمان الثانية. الكرسي الأول، رآه الجميع، لكن الكرسي الثاني، كانت الموسيقى تحتاجه. قال قائد الأوركسترا: «سولوها أنا أتذكره، لكن استماعها أنا أعجب به أكثر». كانت عازفة الكمان الأولى مشهورة، لكنها غالباً متأخرة. أما الثانية فكانت هادئة ومستعدة دائماً. في مساء أحد الأيام، مرضت الأولى. يجب أن يستمر الحفل. جلست مريم على الكرسي الأول. جميلاً لم يكن في البداية: كانت يداها ترتجفان. لكن بعد عشر دقائق، كانت الموسيقى مثالية. بعد الحفل، قال لها قائد الأوركسترا: «الليلة كنتِ الأولى. لكن غداً ستعودين الثانية». ابتسمت: «أعرف. الكرسي الثاني، سأبقيه في قلبي. لقد علّمني كيف أستمع».',
              'لاحظ: The second chair, nobody wanted it? / The first chair, everyone saw / the second chair, the music needed / Her solos I remember / her listening I admire more / Beautiful it was not at first / The second chair, I will keep (تقديم المفعول أو الصفة للتوكيد، دون تكرار الضمير).',
            ])
          ],
          examples: [
            E('The second chair, the music needed.', 'الكرسي الثاني، كانت الموسيقى تحتاجه.', 'تقديم المفعول'),
            E('Her solos I remember.', 'سولوها أنا أتذكره.', 'تقديم المفعول بلا تكرار الضمير'),
            E('Beautiful it was not at first.', 'جميلاً لم يكن في البداية.', 'تقديم الصفة'),
            E('Tired though he was, he continued.', 'رغم تعبه، استمر.', 'صفة + though + جملة'),
            E('After the concert, the conductor told her.', 'بعد الحفل، أخبرها قائد الأوركسترا.', 'تقديم الظرف')
          ],
          pron: [
            P('orchestra', '/ˈɔːrkɪstrə/', 'أور-كِس-ترَ', 'النبر على الأول'),
            P('violinist', '/ˌvaɪəˈlɪnɪst/', 'ڤاي-أَ-لِ-نِست', 'النبر على الثالث'),
            P('conductor', '/kənˈdʌktər/', 'كَن-دَك-تَر', 'النبر على الثاني'),
            P('solo', '/ˈsoʊloʊ/', 'سو-لو', 'النبر على الأول'),
            P('humility', '/hjuːˈmɪləti/', 'هيو-مِ-لَ-تي', 'النبر على الثاني'),
            P('concert', '/ˈkɑːnsərt/', 'كان-سِرت', 'النبر على الأول')
          ],
          vocab: [
            V('orchestra', 'أوركسترا', 'اسم', '/ˈɔːrkɪstrə/', 'She played in a small orchestra.', 'عزفت في أوركسترا صغيرة.'),
            V('violinist', 'عازف كمان', 'اسم', '/ˌvaɪəˈlɪnɪst/', 'Mariam was the second violinist.', 'كانت مريم عازفة الكمان الثانية.'),
            V('conductor', 'قائد أوركسترا', 'اسم', '/kənˈdʌktər/', 'The conductor admired her listening.', 'أعجب قائد الأوركسترا باستماعها.'),
            V('solo', 'عزف منفرد', 'اسم', '/ˈsoʊloʊ/', 'Her solos I remember.', 'سولوها أنا أتذكره.'),
            V('humility', 'تواضع', 'اسم', '/hjuːˈmɪləti/', 'Her humility was part of the music.', 'كان تواضعها جزءاً من الموسيقى.'),
            V('concert', 'حفل موسيقي', 'اسم', '/ˈkɑːnsərt/', 'After the concert, they talked.', 'بعد الحفل، تحدثوا.'),
            V('chair', 'كرسي / مقعد', 'اسم', '/tʃer/', 'The second chair was important too.', 'كان المقعد الثاني مهماً أيضاً.'),
            V('admire', 'يُعجب بـ', 'فعل', '/ədˈmaɪər/', 'Her listening I admire more.', 'استماعها أنا أعجب به أكثر.')
          ],
          grammar: [
            G('تقديم العناصر للتوكيد', 'Fronting for emphasis', [
              'تقديم المفعول به: Her solos I remember. / This book everyone should read. ولا نكرر الضمير: (خطأ) Her solos I remember them → Her solos I remember.',
              'تقديم الصفة مع though / as = رغم أن: Tired though he was, he continued. / Beautiful as it was, nobody bought it.',
              'تقديم الظرف: After the concert, the conductor told her. / In the jungle, night comes quickly. ومع الظرف المنفي يحدث قلب: Never have I seen such a thing.'
            ], [
              E('That song I will never forget.', 'تلك الأغنية لن أنساها أبداً.', 'تقديم المفعول'),
              E('Happy though she was, she felt tired.', 'رغم سعادتها، شعرت بالتعب.', 'صفة + though')
            ])
          ],
          mistakes: [
            M('The second chair nobody wanted it.', 'The second chair nobody wanted.', 'تقديم المفعول: لا نكرر الضمير.'),
            M('Tired although he was, he continued.', 'Tired though he was, he continued.', 'التقديم مع الصفة يستخدم though / as.'),
            M('Her solos I remembered them.', 'Her solos I remembered.', 'لا ضمير بعد المفعول المقدّم.'),
            M('This book everyone should read it.', 'This book everyone should read.', 'لا نكرر الضمير it.')
          ],
          dialogues: [
            DLG('مريم وقائد الأوركسترا', 'بعد الحفل', [
              ['القائد', 'Mariam, the first chair was yours tonight. You were wonderful.', 'مريم، كان الكرسي الأول لك الليلة. كنتِ رائعة.'],
              ['مريم', 'Beautiful it was not at first. My hands were shaking.', 'جميلاً لم يكن في البداية. كانت يداي ترتجفان.'],
              ['القائد', 'Her solos I remember, but your listening I admire more. The second chair is the heart of the orchestra.', 'سولوها أتذكرها، لكن استماعك أنا أعجب به أكثر. الكرسي الثاني هو قلب الأوركسترا.'],
              ['مريم', 'The second chair, I will keep in my heart. It taught me how to listen.', 'الكرسي الثاني، سأبقيه في قلبي. علّمني كيف أستمع.'],
              ['القائد', 'Tired though you are, you should rest now. Tomorrow you are second again.', 'رغم تعبك، عليك أن ترتاحي الآن. غداً تعودين ثانية.'],
              ['مريم', 'I know. And happy though I am, I miss the quiet seat already.', 'أعرف. ورغم سعادتي، أشتاق إلى المقعد الهادئ بالفعل.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل بالتقديم الصحيح: Her solos ____.', ['I remember', 'I remember them', 'I them remember', 'remember I'], 0, 'تقديم المفعول بلا تكرار الضمير.'),
            X.mcq('vocabulary', 'ما معنى «humility»؟', ['تواضع', 'شهرة', 'حفل', 'سولو'], 0, 'humility = التواضع وعدم التعالي.'),
            X.fill('grammar', 'أكمل بالكلمة المناسبة بعد الصفة المقدمة:', 'Tired ____ he was, he continued.', 'though', 'Tired though he was = رغم تعبه.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['This', 'book', 'everyone', 'should', 'read.'], 'تقديم المفعول This book.'),
            X.translate('ترجم إلى الإنجليزية: «تلك الأغنية لن أنساها أبداً.»', 'That song I will never forget.', 'تقديم المفعول للتوكيد.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Her solos I remember, but her listening I admire more; tired though she was, she played beautifully.', ['سولوها أتذكرها، لكن استماعها أعجب به أكثر؛ رغم تعبها، عزفت بجمال', 'نسيت سولوها لأنها كانت متعبة، لكن الجمهور صفق', 'لم تعزف الليلة لأنها كانت متعبة جداً، فجاءت الثانية', 'الكرسي الأول لم يكن لها، لذلك لم تسمع الأوركسترا سولوها'], 0, 'Her solos I remember / tired though she was = تقديم للتوكيد.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'The second chair nobody wanted it.', 'The second chair nobody wanted.', 'لا نكرر الضمير بعد المفعول المقدّم.'),
            X.writing('اكتب ثلاث جمل بتقديم المفعول أو الصفة للتوكيد.', 12, ['this', 'though'], 'This lesson I will never forget. The old song, I still love. Tired though I was, I finished the book.', 'تقديم المفعول / الصفة + though.'),
            X.speaking('انطق الجملة موضحاً التقديم:', 'Her solos I remember, and tired though she was, she played beautifully.', 'توقف وقفة قصيرة بعد العنصر المقدّم.')
          ],
          homework: 'اكتب خمس جمل بتقديم عناصر مختلفة للتوكيد (مفعول، صفة، ظرف). ثم شاهد القصة الثانية عشرة في C1 عند 90:40:13.'
        }),

        L('الباب المجاور: الجمل الموصولة مع أدوات الكمية', 'The Next Door: Relatives with quantifiers', {
          story: { n: 13, t: 328141, titleEn: 'The Next Door', titleAr: 'الباب المجاور', book: 'Emotional Intelligence', rule: 'Relatives with quantifiers' },
          objectives: [
            'استخدام some / many / most / all / none / half + of whom للأشخاص.',
            'استخدام الكمية + of which للأشياء.',
            'استخدام whose للملكية بعد أداة الكمية (none of whose songs).',
            'التمييز بين whom و which بعد حرف الجر أو أداة الكمية.'
          ],
          sections: [
            S('الموصول مع أدوات الكمية: many of whom، most of which', [
              'نستخدم الكمية + of whom في الجملة الموصولة غير المحدِّدة للأشخاص: Twenty families lived in one building, many of whom never spoke. = عشرون أسرة سكنت مبنى واحداً، كثير منها لم يتكلم قط. / Ten families came, three of whom had never met. / The students, all of whom passed, celebrated.',
              'نستخدم الكمية + of which للأشياء والأماكن: An old woman brought soup, the smell of which filled the roof. = أحضرت امرأة عجوز شوربة، ملأ عطرها السطح. / He told two stories, both of which were true. / She has many books, most of which are in English.',
              'whose للملكية، ويمكن أن تأتي بعد الكمية: A young man played the guitar, none of whose songs they knew. = عزف شاب على الغيتار، لم يعرفوا أي أغنية من أغانيه. / The team, several of whose players were sick, still won.',
              'قاعدة: after of نستخدم whom (للأشخاص) و which (للأشياء) و whose (للملكية)، لا who/that: (خطأ) three of who were injured → three of whom were injured. (خطأ) the smell of that filled the roof → the smell of which filled the roof. (خطأ) none of songs they knew → none of whose songs they knew.'
            ]),
            S('قصة قصيرة: الباب المجاور', [
              'Twenty families lived in one building, many of whom never spoke. A boy named Adam noticed that. \"The next door, most of which we never open, hides a whole life,\" he said. His mother laughed, but she helped him put a small table on the roof. They invited every neighbor, some of whom were surprised. On Friday, ten families came, three of whom had never met before. An old woman brought soup, the smell of which filled the roof. A young man played the guitar, none of whose songs they knew. People talked until midnight, all of whom forgot their phones. The next month, twenty families came, half of whom had been strangers. Adam smiled: \"The building has many doors, none of which is really closed.\"',
              'سكن عشرون أسرة في مبنى واحد، كثير منها لم يتكلم قط. لاحظ ذلك صبي اسمه آدم. قال: «الباب المجاور، الذي لا نفتح معظمه أبداً، يخفي حياة كاملة». ضحكت أمه، لكنها ساعدته على وضع طاولة صغيرة على السطح. دعوا كل جار، بعضهم فوجئ. في يوم الجمعة، جاءت عشر أسر، ثلاث منها لم تلتقِ من قبل. أحضرت امرأة عجوز شوربة، ملأ عطرها السطح. عزف شاب على الغيتار، لم يعرفوا أي أغنية من أغانيه. تحدث الناس حتى منتصف الليل، كلهم نسوا هواتفهم. في الشهر التالي، جاءت عشرون أسرة، نصفها كان غريباً. ابتسم آدم: «للمبنى أبواب كثيرة، لا يوجد أي منها مغلق حقاً».',
              'لاحظ: many of whom never spoke / three of whom had never met / some of whom were surprised / all of whom forgot / half of whom had been strangers (كمية + of whom)، most of which we never open / the smell of which filled / none of which is really closed (كمية + of which)، none of whose songs (كمية + of whose).',
            ])
          ],
          examples: [
            E('Twenty families lived in one building, many of whom never spoke.', 'عشرون أسرة سكنت مبنى واحداً، كثير منها لم يتكلم.', 'many of whom = كثير منهم'),
            E('Ten families came, three of whom had never met before.', 'جاءت عشر أسر، ثلاث منها لم تلتقِ من قبل.', 'three of whom'),
            E('The next door, most of which we never open, hides a whole life.', 'الباب المجاور، الذي لا نفتح معظمه، يخفي حياة كاملة.', 'most of which'),
            E('An old woman brought soup, the smell of which filled the roof.', 'أحضرت عجوز شوربة، ملأ عطرها السطح.', 'the smell of which'),
            E('A young man played the guitar, none of whose songs they knew.', 'عزف شاب على الغيتار، لم يعرفوا أي أغنية من أغانيه.', 'none of whose')
          ],
          pron: [
            P('families', '/ˈfæməliz/', 'فا-مِ-ليز', 'النبر على الأول'),
            P('stranger', '/ˈstreɪndʒər/', 'سترَين-جَر', 'النبر على الأول'),
            P('neighbor', '/ˈneɪbər/', 'نَيْ-بَر', 'النبر على الأول'),
            P('guitar', '/ɡɪˈtɑːr/', 'گِ-تار', 'النبر على الثاني'),
            P('roof', '/ruːf/', 'روف', 'الحركة /uː/'),
            P('building', '/ˈbɪldɪŋ/', 'بِلد-ينگ', 'النبر على الأول')
          ],
          vocab: [
            V('neighbor', 'جار', 'اسم', '/ˈneɪbər/', 'They invited every neighbor to the roof.', 'دعوا كل جار إلى السطح.'),
            V('stranger', 'غريب', 'اسم', '/ˈstreɪndʒər/', 'Half of the families had been strangers.', 'كان نصف الأسر غرباء.'),
            V('roof', 'سطح', 'اسم', '/ruːf/', 'They put a small table on the roof.', 'وضعوا طاولة صغيرة على السطح.'),
            V('building', 'مبنى', 'اسم', '/ˈbɪldɪŋ/', 'Twenty families lived in one building.', 'سكنت عشرون أسرة في مبنى واحد.'),
            V('guitar', 'غيتار', 'اسم', '/ɡɪˈtɑːr/', 'A young man played the guitar.', 'عزف شاب على الغيتار.'),
            V('soup', 'شوربة', 'اسم', '/suːp/', 'An old woman brought soup.', 'أحضرت امرأة عجوز شوربة.'),
            V('invite', 'يدعو', 'فعل', '/ɪnˈvaɪt/', 'They invited every neighbor.', 'دعوا كل جار.'),
            V('meet', 'يلتقي', 'فعل', '/miːt/', 'Three families had never met before.', 'ثلاث أسر لم تلتقِ من قبل.')
          ],
          grammar: [
            G('الجمل الموصولة مع أدوات الكمية', 'Relatives with quantifiers', [
              'كمية + of whom للأشخاص: Ten families came, three of whom had never met. / The students, all of whom passed, celebrated. (whom بعد of).',
              'كمية + of which للأشياء: He told two stories, both of which were true. / The soup, the smell of which filled the roof.',
              'كمية + of whose للملكية: The man, none of whose songs they knew, played the guitar. ولا نستخدم who / that بعد of: (خطأ) three of who → three of whom.'
            ], [
              E('She has many books, most of which are in English.', 'لديها كتب كثيرة، معظمها بالإنجليزية.', 'most of which'),
              E('The players, none of whom were tired, continued.', 'اللاعبون، لم يكن أي منهم متعباً، استمروا.', 'none of whom')
            ])
          ],
          mistakes: [
            M('Ten families came, three of who had never met.', 'Ten families came, three of whom had never met.', 'بعد of نستخدم whom للأشخاص.'),
            M('The soup, the smell of that filled the roof.', 'The soup, the smell of which filled the roof.', 'بعد of نستخدم which للأشياء.'),
            M('None of songs they knew.', 'None of whose songs they knew.', 'الملكية: none of whose.'),
            M('Many of them never spoke, who lived in the building.', 'Many of them never spoke, most of whom lived in the building.', 'نربط بالكمية + of whom في الجملة الموصولة.')
          ],
          dialogues: [
            DLG('آدم وأمه', 'على السطح قبل العشاء الأول', [
              ['آدم', 'Twenty families live here, many of whom never speak. Why?', 'عشرون أسرة تسكن هنا، كثير منها لا يتكلم. لماذا؟'],
              ['الأم', 'People are busy, or shy. Some of whom we meet in the stairs only say hello.', 'الناس مشغولون أو خجولون. بعض من نلتقي في الدرج يقولون فقط مرحباً.'],
              ['آدم', 'Let us invite them all. The roof, most of which we never use, can hold a table.', 'لندعُهم جميعاً. السطح، الذي لا نستخدم معظمه أبداً، يتسع لطاولة.'],
              ['الأم', 'Fine. But some of whom we invite may not come.', 'حسناً. لكن بعض من ندعوهم قد لا يأتون.'],
              ['آدم', 'Ten families came last time, three of whom had never met. That was a start!', 'جاءت عشر أسر آخر مرة، ثلاث منها لم تلتقِ من قبل. كانت تلك بداية!'],
              ['الأم', 'You are right. And the soup, the smell of which filled the roof, made everyone talk.', 'أنت محق. والشوربة، التي ملأ عطرها السطح، جعلت الجميع يتحدثون.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: Ten families came, three ____ whom had never met.', ['of', 'from', 'with', 'in'], 0, 'three of whom = ثلاثة منهم.'),
            X.mcq('vocabulary', 'ما معنى «stranger»؟', ['غريب', 'جار', 'سطح', 'شوربة'], 0, 'stranger = شخص لا تعرفه.'),
            X.fill('grammar', 'أكمل بالضمير الموصول المناسب:', 'He told two stories, both of ____ were true.', 'which', 'للأشياء بعد of: which.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['An', 'old', 'woman', 'brought', 'soup,', 'the', 'smell', 'of', 'which', 'filled', 'the', 'roof.'], 'the smell of which = جملة موصولة.'),
            X.translate('ترجم إلى الإنجليزية: «عشر أسر جاءت، ثلاث منها لم تلتقِ من قبل.»', 'Ten families came, three of whom had never met before.', 'كمية + of whom.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Twenty families lived in the building, many of whom never spoke, but after the roof dinner, half of whom became friends.', ['عشرون أسرة سكنت المبنى، كثير منها لم يتكلم، لكن بعد عشاء السطح، أصبح نصفها أصدقاء', 'عشرون أسرة كانت تتكلم دائماً، وبعد العشاء افترق نصفها', 'نصف الأسر غادرت المبنى بعد أن تحدثوا جميعاً على السطح', 'لم يشارك أحد في العشاء، لأن معظمهم لم يعرف بعضهم أبداً'], 0, 'many of whom / half of whom = كمية من مجموعة الأشخاص.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'Ten families came, three of who had never met.', 'Ten families came, three of whom had never met.', 'بعد of نستخدم whom للأشخاص.'),
            X.writing('اكتب ثلاث جمل فيها جمل موصولة مع أدوات الكمية عن صفك أو مدينتك.', 14, ['whom', 'which'], 'I have many classmates, most of whom are kind. Our school has a big library, some of which is in English. We met ten new students, three of whom came from another city.', 'كمية + of whom / of which.'),
            X.speaking('انطق الجملة موضحاً الموصول:', 'Ten families came, three of whom had never met, and the soup, the smell of which filled the roof, made everyone talk.', 'أبرز whom ثم which بعد of.')
          ],
          homework: 'اكتب خمس جمل موصولة مع أدوات الكمية (of whom / of which / of whose). ثم شاهد القصة الثالثة عشرة في C1 عند 91:09:01.'
        }),

        L('النرد المحمّل: جمل التنازل', 'Loaded Dice: Concessive clauses', {
          story: { n: 14, t: 329540, titleEn: 'Loaded Dice', titleAr: 'النرد المحمّل', book: 'Thinking, Fast and Slow', rule: 'Concessive clauses' },
          objectives: [
            'مراجعة although / though / even though + جملة.',
            'مراجعة despite / in spite of + اسم.',
            'استخدام however + صفة و no matter how + صفة.',
            'استخدام الصفة + as / though + فاعل + فعل، و even if، و granted that.'
          ],
          sections: [
            S('جمل التنازل: رغم ذلك', [
              'although / though / even though + جملة كاملة: Although the dice looked normal, Omar won every game. / Even though you are winning, I think the dice are loaded. / Though it was late, they continued. ولا but بعدها: (خطأ) Although it was late, but they continued → Although it was late, they continued.',
              'despite / in spite of + اسم أو -ing أو the fact that: Despite their careful look, they could not see anything wrong. / In spite of the noise, he concentrated. / In spite of the fact that he had no proof, he changed the dice.',
              'however + صفة / ظرف = مهما كان: However strange it seemed, the owner explained it. / no matter how + صفة: No matter how lucky you are, you must play well. و however وحدها بفاصلة = لكن مع ذلك: The dice were new. However, Omar won.',
              'الصفة + as / though + فاعل + فعل = رغم: Tired as he was, Fadi tried one more game. / Lucky though he seemed, he practised every day. و even if = حتى لو (بغض النظر عن): Even if you are lucky, you must play well. / granted that = بافتراض أن: Granted that luck exists, skill still matters.'
            ]),
            S('قصة قصيرة: النرد المحمّل', [
              'Two friends played dice in a café. Although the dice looked normal, Omar won every game. \"Even though you are winning, I think the dice are loaded,\" said Fadi. Omar laughed: \"Although I am winning, I do not trust them either.\" They looked at the dice under a light. Despite their careful look, they could not see anything wrong. While Omar wanted to continue, Fadi wanted to stop. However strange it seemed, the owner of the café explained: the dice were new and balanced, but Omar had a habit: he threw them slowly, and they landed flat. Tired as he was, Fadi tried one more game, and he won. \"So it was not luck!\" he said. \"Granted that luck exists,\" Omar answered, \"a good throw still matters. Even if you are lucky, you must play well.\"',
              'لعب صديقان النرد في مقهى. على الرغم من أن النرد بدا عادياً، فاز عمر في كل جولة. قال فادي: «رغم أنك تفوز، أظن النرد محمّلاً». ضحك عمر: «رغم أنني أفوز، لا أثق به أيضاً». نظرا إلى النرد تحت الضوء. على الرغم من نظرهما الدقيق، لم يستطيعا رؤية أي خلل. بينما أراد عمر الاستمرار، أراد فادي التوقف. مهما بدا غريباً، شرح صاحب المقهى: كان النرد جديداً ومتوازناً، لكن عمر كانت له عادة: يرميه ببطء، فيهبط مسطحاً. رغم تعبه، جرّب فادي جولة أخرى، وفاز. قال: «إذن لم يكن حظاً!» أجاب عمر: «بافتراض أن الحظ موجود، فإن الرمية الجيدة مهمة أيضاً. حتى لو كنت محظوظاً، يجب أن تلعب جيداً».',
              'لاحظ: Although the dice looked normal، Even though you are winning، Although I am winning، Despite their careful look، While Omar wanted... Fadi wanted، However strange it seemed، Tired as he was، Granted that luck exists، Even if you are lucky (جمل تنازل وشرط متعددة الأشكال).',
            ])
          ],
          examples: [
            E('Although the dice looked normal, Omar won every game.', 'على الرغم من أن النرد بدا عادياً، فاز عمر في كل جولة.', 'although + جملة'),
            E('Even though you are winning, I think the dice are loaded.', 'رغم أنك تفوز، أظن النرد محمّلاً.', 'even though = أقوى من although'),
            E('Despite their careful look, they could not see anything wrong.', 'على الرغم من نظرهما الدقيق، لم يريا أي خلل.', 'despite + اسم'),
            E('However strange it seemed, the owner explained it.', 'مهما بدا غريباً، شرحه صاحب المقهى.', 'however + صفة'),
            E('Tired as he was, Fadi tried one more game.', 'رغم تعبه، جرّب فادي جولة أخرى.', 'صفة + as + فاعل + فعل')
          ],
          pron: [
            P('dice', '/daɪs/', 'دايس', 'جمع die'),
            P('load', '/loʊd/', 'لوود', 'الحركة /oʊ/'),
            P('chance', '/tʃæns/', 'تشانس', 'الحركة /æ/'),
            P('luck', '/lʌk/', 'لاك', 'الحركة /ʌ/'),
            P('balanced', '/ˈbælənst/', 'با-لَنسْت', 'النبر على الأول'),
            P('skill', '/skɪl/', 'سكِل', 'الحركة /ɪ/')
          ],
          vocab: [
            V('dice', 'نرد', 'اسم (جمع)', '/daɪs/', 'They played dice in a café.', 'لعبوا النرد في مقهى.'),
            V('load', 'يحمّل / عبء', 'فعل', '/loʊd/', 'I think the dice are loaded.', 'أظن النرد محمّل.'),
            V('chance', 'فرصة / صدفة', 'اسم', '/tʃæns/', 'Luck is chance, but skill is practice.', 'الحظ صدفة، لكن المهارة تدريب.'),
            V('luck', 'حظ', 'اسم', '/lʌk/', 'So it was not luck!', 'إذن لم يكن حظاً!'),
            V('balanced', 'متوازن', 'صفة', '/ˈbælənst/', 'The dice were new and balanced.', 'كان النرد جديداً ومتوازناً.'),
            V('skill', 'مهارة', 'اسم', '/skɪl/', 'Skill still matters.', 'المهارة ما زالت مهمة.'),
            V('throw', 'يرمي', 'فعل / اسم', '/θroʊ/', 'He threw them slowly.', 'كان يرميها ببطء.'),
            V('trust', 'يثق بـ', 'فعل', '/trʌst/', 'I do not trust them either.', 'لا أثق بها أنا أيضاً.')
          ],
          grammar: [
            G('جمل التنازل', 'Concessive clauses', [
              'although / though / even though + جملة: Although it was late, they continued. / Even though he was winning, he did not trust the dice.',
              'despite / in spite of + اسم / -ing / the fact that: Despite the noise, he concentrated. / In spite of having no proof, he stopped.',
              'however + صفة / no matter how + صفة: However strange it seemed, it was true. وصفة + as / though: Tired as he was, he tried. و even if = حتى لو، granted that = بافتراض أن. ولا but بعد although: (خطأ) Although it was late, but... → Although it was late, ...'
            ], [
              E('Despite the rain, they played outside.', 'على الرغم من المطر، لعبوا في الخارج.', 'despite + اسم'),
              E('Even if I fail, I will try again.', 'حتى لو فشلت، سأحاول مرة أخرى.', 'even if')
            ])
          ],
          mistakes: [
            M('Although the dice looked normal, but Omar won.', 'Although the dice looked normal, Omar won.', 'لا but بعد although.'),
            M('Even though he had no proof, but he changed the dice.', 'Even though he had no proof, he changed the dice.', 'لا but بعد even though.'),
            M('However strange it was, but the owner explained.', 'However strange it was, the owner explained.', 'لا but بعد however بمعنى «مهما».'),
            M('Tired although he was, he tried.', 'Tired as he was, he tried.', 'مع الصفة المقدّمة نستخدم as / though.')
          ],
          dialogues: [
            DLG('عمر وفادي', 'على طاولة النرد في المقهى', [
              ['فادي', 'Although you are winning, I think the dice are loaded.', 'رغم أنك تفوز، أظن النرد محمّلاً.'],
              ['عمر', 'Even though I am winning, I do not trust them either. Let us check them.', 'رغم أنني أفوز، لا أثق بها أنا أيضاً. لنفحصها.'],
              ['فادي', 'Despite our careful look, I cannot see anything wrong.', 'على الرغم من نظرنا الدقيق، لا أرى أي خلل.'],
              ['عمر', 'However strange it seems, the owner says they are new and balanced.', 'مهما بدا غريباً، يقول صاحب المقهى إنها جديدة ومتوازنة.'],
              ['فادي', 'Tired as I am, I want one more game.', 'رغم تعبي، أريد جولة أخرى.'],
              ['عمر', 'Granted that luck exists, your good throw matters more. Even if you are lucky, you must play well.', 'بافتراض أن الحظ موجود، رميتك الجيدة تهم أكثر. حتى لو كنت محظوظاً، عليك أن تلعب جيداً.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: ____ the dice looked normal, Omar won every game.', ['Although', 'Despite', 'However', 'In spite of'], 0, 'قبل جملة كاملة نستخدم although.'),
            X.mcq('vocabulary', 'ما معنى «skill»؟', ['مهارة', 'حظ', 'نرد', 'صدفة'], 0, 'skill = قدرة مكتسبة بالتدريب.'),
            X.fill('grammar', 'أكمل بالكلمة المناسبة قبل الاسم:', '____ their careful look, they saw nothing wrong.', 'Despite', 'despite + اسم.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['Tired', 'as', 'he', 'was,', 'he', 'tried', 'one', 'more', 'game.'], 'صفة + as + فاعل + فعل.'),
            X.translate('ترجم إلى الإنجليزية: «حتى لو كنت محظوظاً، يجب أن تلعب جيداً.»', 'Even if you are lucky, you must play well.', 'even if = حتى لو.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Although the dice looked normal, the players checked them carefully; despite finding nothing wrong, they learned that skill matters more than luck.', ['على الرغم من أن النرد بدا عادياً، فحصه اللاعبون بعناية؛ وعلى الرغم من عدم إيجاد خلل، تعلموا أن المهارة أهم من الحظ', 'لأن النرد كان محمّلاً، توقف اللاعبون عن اللعب واتهموا المقهى', 'النرد كان جديداً ومتوازناً، لذلك لم يفحصه أحد وتوقفوا فوراً', 'الحظ هو كل شيء في اللعبة، والمهارة لا تؤثر أبداً'], 0, 'Although + جملة، Despite + اسم = رغم.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'Tired although he was, he tried.', 'Tired as he was, he tried.', 'مع الصفة المقدّمة نستخدم as / though.'),
            X.writing('اكتب ثلاث جمل تنازلية مستخدماً although و despite و however + صفة.', 14, ['although', 'despite'], 'Although I was tired, I finished my homework. Despite the noise, I concentrated. However difficult the exercise was, I did not stop.', 'although + جملة، despite + اسم، however + صفة.'),
            X.speaking('انطق الجملة موضحاً التنازل:', 'Although the dice looked normal, they were suspicious; despite the luck, skill matters.', 'أبرز Although ثم Despite.')
          ],
          homework: 'اكتب خمس جمل تنازلية عن مواقف في حياتك مستخدماً although / despite / however / even if. ثم شاهد القصة الرابعة عشرة في C1 عند 91:32:20.'
        }),

        L('الحلاقة في الغابة: الماضي غير الواقعي', 'Shaving in the Jungle: Unreal past', {
          story: { n: 15, t: 330920, titleEn: 'Shaving in the Jungle', titleAr: 'الحلاقة في الغابة', book: 'Willpower', rule: 'Unreal past' },
          objectives: [
            'استخدام wish + الماضي البسيط / الماضي التام للتعبير عن التمني والندم.',
            'استخدام if only + الماضي للتعبير عن أمنية قوية.',
            'استخدام as if / as though + الماضي للافتراض غير الواقعي.',
            'استخدام it\'s (high) time + الماضي، و suppose / supposing + الماضي، و would rather + الماضي.'
          ],
          sections: [
            S('الماضي غير الواقعي: ليس حقيقة بل أمنية أو افتراض', [
              'wish + الماضي البسيط = تمنٍّ في الحاضر: He wished the nights were shorter. / I wish I were home. و wish + الماضي التام = ندم على الماضي: He wished he had brought more water. / if only + الماضي: If only I had stayed in the city!',
              'as if / as though + الماضي = كأن (غير حقيقي): It was as if the trees had no end. / He talks as if he were the boss. (were رسمياً مع جميع الفاعلين).',
              'it\'s (high) time + الماضي = حان الوقت: It\'s high time we rested. / It was time they moved. (وليس It\'s high time we rest). و suppose / supposing + الماضي = افترض: Supposing you had stayed, would you be happier? و would rather + الماضي (لشخص آخر): I would rather my family were safe.',
              'لا نستخدم المضارع أو would بعد wish / if only: (خطأ) I wish I am home → I wish I were home. (خطأ) If I would have known → If I had known. ونستخدم had + p.p. للندم: I wish I had trained more.'
            ]),
            S('قصة قصيرة: الحلاقة في الغابة', [
              'In 1943, a young soldier named Fadel was sent to a jungle. If he had known how hot it would be, he would have trained more. He wished he had brought more water. He wished the nights were shorter. It was as if the trees had no end. One morning, he tried to shave in a small river. \"It\'s high time we rested,\" his friend said. But they could not rest. It was time they moved. Fadel laughed: \"If only I had stayed in the city!\" His friend answered: \"Supposing you had stayed, would you be happier? Maybe not.\" Fadel thought about it. He wished he were home, but he was not. He would rather his family were safe than himself comfortable. In the jungle, he learned something: \"If I had everything I wanted, I would learn nothing.\"',
              'في عام 1943، أُرسل جندي شاب اسمه فاضل إلى غابة. لو كان يعرف كم سيكون الجو حاراً، لتدرب أكثر. تمنى لو أحضر ماءً أكثر. تمنى لو كانت الليالي أقصر. كان الأمر كأن الأشجار لا نهاية لها. في صباح أحد الأيام، حاول الحلاقة في نهر صغير. قال صديقه: «حان الوقت لنرتاح». لكنهم لم يستريحوا. حان وقت التحرك. ضحك فاضل: «ليتني بقيت في المدينة!» أجاب صديقه: «افترض أنك بقيت، هل كنت ستكون أسعد؟ ربما لا». فكر فاضل في الأمر. تمنى لو كان في البيت، لكنه لم يكن. كان يفضّل أن تكون أسرته آمنة على أن يكون هو مرتاحاً. في الغابة تعلم شيئاً: «لو حصلت على كل ما أردت، لما تعلمت شيئاً».',
              'لاحظ: If he had known... he would have trained، wished he had brought، wished the nights were، as if the trees had no end، It\'s high time we rested، It was time they moved، If only I had stayed، Supposing you had stayed، would you be، wished he were، would rather his family were (الماضي غير الواقعي في الأمنيات والافتراضات).',
            ])
          ],
          examples: [
            E('If he had known how hot it would be, he would have trained more.', 'لو كان يعرف كم سيكون الجو حاراً، لتدرب أكثر.', 'الشرط الثالث: had + p.p., would have + p.p.'),
            E('He wished he had brought more water.', 'تمنى لو أحضر ماءً أكثر.', 'wish + past perfect = ندم'),
            E('It\'s high time we rested.', 'حان الوقت لنرتاح.', 'it\'s high time + الماضي'),
            E('It was as if the trees had no end.', 'كان الأمر كأن الأشجار لا نهاية لها.', 'as if + الماضي'),
            E('Supposing you had stayed, would you be happier?', 'افترض أنك بقيت، هل كنت ستكون أسعد؟', 'supposing + الماضي'),
            E('I would rather my family were safe.', 'أفضّل أن تكون أسرتي آمنة.', 'would rather + الماضي للآخرين')
          ],
          pron: [
            P('jungle', '/ˈdʒʌŋɡl/', 'جَنگ-ل', 'النبر على الأول'),
            P('soldier', '/ˈsoʊldʒər/', 'سوول-جَر', 'حرف d خفيف'),
            P('shave', '/ʃeɪv/', 'شَيف', 'الحركة /eɪ/'),
            P('supposing', '/səˈpoʊzɪŋ/', 'سَ-پووز-ينگ', 'النبر على الثاني'),
            P('comfortable', '/ˈkʌmftəbl/', 'كَمف-تَ-بِل', 'النبر على الأول'),
            P('rest', '/rest/', 'رِست', 'الحركة /e/')
          ],
          vocab: [
            V('jungle', 'غابة استوائية', 'اسم', '/ˈdʒʌŋɡl/', 'He was sent to a jungle in 1943.', 'أُرسل إلى غابة في 1943.'),
            V('soldier', 'جندي', 'اسم', '/ˈsoʊldʒər/', 'A young soldier named Fadel shaved in the river.', 'جندي شاب اسمه فاضل حلق في النهر.'),
            V('shave', 'يحلق', 'فعل', '/ʃeɪv/', 'He tried to shave in a small river.', 'حاول الحلاقة في نهر صغير.'),
            V('supposing', 'بافتراض', 'رابط', '/səˈpoʊzɪŋ/', 'Supposing you had stayed, would you be happier?', 'افترض أنك بقيت، هل كنت ستكون أسعد؟'),
            V('comfortable', 'مرتاح', 'صفة', '/ˈkʌmftəbl/', 'He would rather his family were safe than himself comfortable.', 'كان يفضّل أمان أسرته على راحته.'),
            V('rest', 'يرتاح / راحة', 'فعل / اسم', '/rest/', 'It\'s high time we rested.', 'حان الوقت لنرتاح.'),
            V('mistake', 'خطأ', 'اسم', '/mɪˈsteɪk/', 'He wished he had not made that mistake.', 'تمنى لو لم يرتكب ذلك الخطأ.'),
            V('wish', 'يتمنى / أمنية', 'فعل / اسم', '/wɪʃ/', 'He wished he were home.', 'تمنى لو كان في البيت.')
          ],
          grammar: [
            G('الماضي غير الواقعي', 'Unreal past', [
              'wish / if only + الماضي البسيط = تمنٍّ في الحاضر: I wish I were home. / If only I had more time! و + الماضي التام = ندم: I wish I had studied more.',
              'as if / as though + الماضي = كأن: It was as if the trees had no end. / He acts as if he were the owner.',
              'it\'s (high) time + الماضي: It\'s high time we left. / suppose / supposing + الماضي: Supposing you had stayed... / would rather + الماضي (لشخص آخر): I would rather you told me.'
            ], [
              E('I wish I spoke English fluently.', 'أتمنى لو كنت أتحدث الإنجليزية بطلاقة.', 'wish + الماضي البسيط'),
              E('It\'s time we went home.', 'حان وقت عودتنا إلى البيت.', 'it\'s time + الماضي')
            ])
          ],
          mistakes: [
            M('I wish I am home now.', 'I wish I were home now.', 'بعد wish نستخدم الماضي (were).'),
            M('It\'s high time we go.', 'It\'s high time we went.', 'it\'s high time + الماضي البسيط.'),
            M('He talks as if he is the boss.', 'He talks as if he were the boss.', 'as if + الماضي للافتراض غير الواقعي.'),
            M('If I would have known, I would have trained.', 'If I had known, I would have trained.', 'لا would have بعد if.')
          ],
          dialogues: [
            DLG('فاضل وصديقه', 'في الغابة عند نهر صغير', [
              ['فاضل', 'If I had known how hot it would be, I would have trained more.', 'لو كنت أعرف كم سيكون حاراً، لتدربت أكثر.'],
              ['الصديق', 'And you wish you had brought more water?', 'وأنت تتمنى لو أحضرت ماءً أكثر؟'],
              ['فاضل', 'Yes. I wish the nights were shorter. It is as if the trees had no end.', 'نعم. أتمنى لو كانت الليالي أقصر. الأمر كأن الأشجار لا نهاية لها.'],
              ['الصديق', 'It\'s high time we rested, but it was time we moved.', 'حان الوقت لنرتاح، لكن حان وقت التحرك.'],
              ['فاضل', 'If only I had stayed in the city!', 'ليتني بقيت في المدينة!'],
              ['الصديق', 'Supposing you had stayed, would you be happier? Maybe not. And I would rather we were both safe than comfortable.', 'افترض أنك بقيت، هل كنت ستكون أسعد؟ ربما لا. وأنا أفضّل أن نكون آمنين على أن نكون مرتاحين.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: I wish I ____ home now.', ['were', 'am', 'will be', 'have been'], 0, 'بعد wish نستخدم الماضي were.'),
            X.mcq('vocabulary', 'ما معنى «jungle»؟', ['غابة استوائية', 'نهر', 'مدينة', 'جندي'], 0, 'jungle = غابة كثيفة حارة.'),
            X.fill('grammar', 'أكمل بالشكل الصحيح (bring):', 'He wished he ____ more water.', 'had brought', 'wish + past perfect للندم.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['It', 'is', 'high', 'time', 'we', 'rested.'], 'it\'s high time + الماضي.'),
            X.translate('ترجم إلى الإنجليزية: «حان الوقت لنرتاح.»', 'It\'s high time we rested.', 'الماضي غير الواقعي بعد high time.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'He wished he had brought more water, and it was as if the jungle had no end, but it was time they moved.', ['تمنى لو أحضر ماءً أكثر، وكان الأمر كأن الغابة لا نهاية لها، لكن حان وقت التحرك', 'حضر الماء الكافي، وكانت الغابة صغيرة، فتوقفوا للراحة طويلاً', 'لم يتمنَّ شيئاً، لأن الغابة كانت سهلة وكان لديهم ماء كثير', 'قرروا العودة إلى المدينة لأن الوقت كان مبكراً'], 0, 'wished he had brought = ندم، as if = كأن، time they moved = حان وقت التحرك.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'It\'s high time we go.', 'It\'s high time we went.', 'it\'s high time + الماضي البسيط.'),
            X.writing('اكتب ثلاث جمل بأمنيات وافتراضات غير واقعية مستخدماً wish و as if و it\'s time.', 14, ['wish', 'time'], 'I wish I spoke Spanish, but as if I had time to learn it! It\'s time I practised English more. I wish I had started earlier, but it is never too late.', 'wish + الماضي / الماضي التام، as if + الماضي، it\'s time + الماضي.'),
            X.speaking('انطق الجملة موضحاً الافتراض:', 'I wish I had brought more water, and it was as if the trees had no end; it\'s high time we moved.', 'أبرز had brought ثم as if ثم went.')
          ],
          homework: 'اكتب خمس جمل بأمنيات وافتراضات غير واقعية مستخدماً wish / if only / as if / it\'s time. ثم شاهد القصة الخامسة عشرة في C1 عند 91:55:20.'
        })
      ]
    },
    /* ================= c1-t4: الدورة الرابعة — القصص 16–20 ================= */
    {
      id: 'c1-t4', slug: 'c1-cycle-4-future-in-past-reporting-ellipsis-intensifiers-noun-phrases', icon: 'target', color: '#7F1D1D',
      ar: 'الدورة الرابعة: المستقبل في الماضي والنقل والحذف والمكثفات والعبارات الاسمية', en: 'Cycle 4: Future in the Past, Reporting, Ellipsis, Intensifiers & Noun Phrases',
      desc: 'القصص 16–20 من الفيديو: النجوم الميديسية، السؤال في غرفة المحلّفين، صفر إضافي، الوجه في الزاوية، الحرية الأخيرة — مع المستقبل في الماضي، وأفعال النقل المتقدمة، والحذف والاستبدال، والمكثفات وتراكيبها، والعبارات الاسمية المركبة.',
      lessons: [
        L('النجوم الميديسية: المستقبل في الماضي', 'The Medicean Stars: Future in the Past', {
          story: { n: 16, t: 332368, titleEn: 'The Medicean Stars', titleAr: 'النجوم الميديسية', book: 'The 48 Laws of Power', rule: 'Future in the past' },
          objectives: [
            'استخدام was/were going to + مصدر للنية أو الخطة التي كانت في الماضي.',
            'استخدام was/were to + مصدر للأحداث المقررة أو المكتوبة في الماضي.',
            'استخدام was about to و was on the point of + -ing للحدث الذي كان وشيكاً.',
            'استخدام would و was destined to و would have + p.p. للنتائج المتوقعة أو التي لم تتحقق.'
          ],
          sections: [
            S('المستقبل في الماضي: ما كان سيحدث', [
              'was/were going to + مصدر = كان ينوي أو يخطط: He was going to call them simply the moons of Jupiter. = كان ينوي أن يسميها ببساطة أقمار المشتري. / He was going to name them after the Medici.',
              'was/were to + مصدر = كان مقرراً أو مكتوباً أن: Galileo was to receive their support. = كان مقرراً أن يتلقى دعمهم. / This discovery was to change his life. / He was to regret it soon. (وتُستخدم كثيراً في السيرة والحكاية التاريخية).',
              'was about to + مصدر / was on the point of + -ing = كان على وشك: He was about to face the Church. / He was on the point of publishing a dangerous book. و would + مصدر = النتيجة المتوقعة آنذاك: He would soon learn a hard lesson. و was destined to = كان مقدّراً له: The stars were destined to bring him fame.',
              'would have + التصريف الثالث = نتيجة كانت ستحدث لكنها لم تحدث: He would have stayed silent if he had wanted a quiet life. = لو أراد حياة هادئة، لكان بقي صامتاً (لكنه لم يبقَ). ولا نخلط: (خطأ) He was about to publishing → to publish. (خطأ) He was to became famous → to become.'
            ]),
            S('قصة قصيرة: النجوم الميديسية', [
              'In 1610, Galileo discovered four moons around Jupiter. He was going to call them simply \"the moons of Jupiter\", but then he thought about power. The Medici family ruled Florence, and Galileo was to receive their support. So he was going to name the moons the \"Medicean Stars\". The plan was to please the duke, and it worked. Galileo was soon to become the court mathematician, and the stars were destined to bring him money and fame. But he would soon learn a hard lesson: the same discovery that made him famous was to bring him enemies. Years later, he was on the point of publishing a dangerous book. He was about to face the Church. He would have stayed silent if he had wanted a quiet life, but he did not. The Medicean stars had opened a door that was never to close.',
              'في عام 1610، اكتشف جاليليو أربعة أقمار حول المشتري. كان ينوي أن يسميها ببساطة «أقمار المشتري»، لكنه فكر بعد ذلك في السلطة. كانت أسرة ميديشي تحكم فلورنسا، وكان مقدراً لجاليليو أن يتلقى دعمهم. لذلك كان ينوي أن يسمي الأقمار «النجوم الميديسية». كانت الخطة أن يُرضي الدوق، وقد نجحت. كان جاليليو سيصبح قريباً رياضياً في البلاط، وكان مقدراً لهذه النجوم أن تجلب له المال والشهرة. لكنه سيتعلم قريباً درساً قاسياً: الاكتشاف نفسه الذي جعله مشهوراً سيجلب له أعداء. بعد سنوات، كان على وشك نشر كتاب خطير. كان على وشك مواجهة الكنيسة. لو أراد حياة هادئة، لكان بقي صامتاً، لكنه لم يفعل. كانت النجوم الميديسية قد فتحت باباً لم يُقدر له أن يُغلق أبداً.',
              'لاحظ: was going to call / was going to name (نية)، was to receive / was to become / was to bring / was to change / was never to close (مقرر أو مقدّر)، was destined to bring (مقدّر)، would soon learn (نتيجة متوقعة)، was on the point of publishing (وشيك)، was about to face (وشيك)، would have stayed (نتيجة لم تتحقق).',
            ])
          ],
          examples: [
            E('He was going to call them the moons of Jupiter.', 'كان ينوي أن يسميها أقمار المشتري.', 'was going to + مصدر = نية'),
            E('Galileo was to receive their support.', 'كان مقرراً أن يتلقى دعمهم.', 'was to + مصدر'),
            E('The stars were destined to bring him money and fame.', 'كان مقدراً للنجوم أن تجلب له المال والشهرة.', 'was destined to + مصدر'),
            E('He was about to face the Church.', 'كان على وشك مواجهة الكنيسة.', 'was about to + مصدر'),
            E('He would have stayed silent if he had wanted a quiet life.', 'لو أراد حياة هادئة، لكان بقي صامتاً.', 'would have + p.p. = نتيجة لم تتحقق')
          ],
          pron: [
            P('Jupiter', '/ˈdʒuːpɪtər/', 'جو-پِ-تَر', 'النبر على الأول'),
            P('duke', '/duːk/', 'دوك', 'الحركة /uː/'),
            P('destined', '/ˈdestɪnd/', 'دِس-تِند', 'النبر على الأول'),
            P('publish', '/ˈpʌblɪʃ/', 'پَ-بلِش', 'النبر على الأول'),
            P('court', '/kɔːrt/', 'كورت', 'النهاية /ɔːrt/'),
            P('support', '/səˈpɔːrt/', 'سَ-پورت', 'النبر على الثاني')
          ],
          vocab: [
            V('destined', 'مقدَّر / محكوم عليه', 'صفة', '/ˈdestɪnd/', 'The stars were destined to bring him fame.', 'كان مقدراً للنجوم أن تجلب له الشهرة.'),
            V('support', 'دعم / يدعم', 'اسم / فعل', '/səˈpɔːrt/', 'Galileo was to receive their support.', 'كان مقرراً أن يتلقى دعمهم.'),
            V('fame', 'شهرة', 'اسم', '/feɪm/', 'The stars brought him money and fame.', 'جلبت له النجوم المال والشهرة.'),
            V('publish', 'ينشر', 'فعل', '/ˈpʌblɪʃ/', 'He was on the point of publishing a dangerous book.', 'كان على وشك نشر كتاب خطير.'),
            V('duke', 'دوق', 'اسم', '/duːk/', 'The plan was to please the duke.', 'كانت الخطة إرضاء الدوق.'),
            V('court', 'بلاط / محكمة', 'اسم', '/kɔːrt/', 'He became the court mathematician.', 'أصبح رياضياً في البلاط.'),
            V('face', 'يواجه', 'فعل', '/feɪs/', 'He was about to face the Church.', 'كان على وشك مواجهة الكنيسة.'),
            V('silent', 'صامت', 'صفة', '/ˈsaɪlənt/', 'He would have stayed silent if he had wanted a quiet life.', 'لو أراد حياة هادئة، لبقَ صامتاً.')
          ],
          grammar: [
            G('المستقبل في الماضي', 'Future in the past', [
              'was/were going to + مصدر = نية أو خطة: He was going to name them after the Medici. / was/were to + مصدر = مقرر أو مكتوب: He was to receive their support. / The door was never to close.',
              'was about to + مصدر / was on the point of + -ing = وشيك: He was about to face the Church. / He was on the point of publishing a book.',
              'would + مصدر = نتيجة متوقعة: He would soon learn. / was destined to = مقدّر: They were destined to bring fame. / would have + p.p. = نتيجة لم تتحقق: He would have stayed silent.'
            ], [
              E('I was going to call you, but I forgot.', 'كنت أنوي الاتصال بك، لكنني نسيت.', 'was going to = نية لم تكتمل'),
              E('She was to become a famous doctor.', 'كان مقدراً لها أن تصبح طبيبة مشهورة.', 'was to + مصدر')
            ])
          ],
          mistakes: [
            M('He was going to names them after the Medici.', 'He was going to name them after the Medici.', 'بعد going to نستخدم المصدر name.')
            ,
            M('He was to became famous.', 'He was to become famous.', 'was to + مصدر.')
            ,
            M('He was about to publishing a book.', 'He was about to publish a book.', 'about to + مصدر (أو on the point of + -ing).')
            ,
            M('He would stayed silent.', 'He would have stayed silent.', 'نتيجة لم تتحقق: would have + p.p. (أو would stay للنمط البسيط).')
          ],
          dialogues: [
            DLG('البروفيسور والطالب', 'في محاضرة عن تاريخ العلوم', [
              ['الطالب', 'What happened after Galileo discovered the moons of Jupiter?', 'ماذا حدث بعد أن اكتشف جاليليو أقمار المشتري؟'],
              ['البروفيسور', 'He was going to call them simply the moons of Jupiter, but he thought about power.', 'كان ينوي أن يسميها ببساطة أقمار المشتري، لكنه فكر في السلطة.'],
              ['الطالب', 'So he named them after the Medici family?', 'فسمّاها على اسم أسرة ميديشي؟'],
              ['البروفيسور', 'Yes. He was to receive their support, and the stars were destined to bring him fame.', 'نعم. كان مقرراً أن يتلقى دعمهم، وكان مقدراً للنجوم أن تجلب له الشهرة.'],
              ['الطالب', 'But fame brought him enemies too, right?', 'لكن الشهرة جلبت له أعداء أيضاً، صحيح؟'],
              ['البروفيسور', 'Exactly. He would have stayed silent if he had wanted a quiet life, but he was about to face the Church instead.', 'بالضبط. لو أراد حياة هادئة، لبقَ صامتاً، لكنه كان على وشك مواجهة الكنيسة بدلاً من ذلك.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: He ____ call them simply the moons of Jupiter, but he changed the name.', ['was going to', 'is going to', 'will be going to', 'would going to'], 0, 'نية في الماضي → was going to.'),
            X.mcq('vocabulary', 'ما معنى «fame»؟', ['شهرة', 'دعم', 'دوق', 'نشر'], 0, 'fame = الشهرة الواسعة.'),
            X.fill('grammar', 'أكمل بالفعل (publish) بالشكل الصحيح:', 'He was on the point of ____ a dangerous book.', 'publishing', 'on the point of + -ing.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['The', 'stars', 'were', 'destined', 'to', 'bring', 'him', 'fame.'], 'was destined to + مصدر.'),
            X.translate('ترجم إلى الإنجليزية: «كان على وشك مواجهة الكنيسة.»', 'He was about to face the Church.', 'was about to + مصدر.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'He was going to name the moons after the Medici, and the stars were destined to bring him fame, but he would soon learn a hard lesson.', ['كان ينوي تسمية الأقمار باسم ميديشي، وكان مقدراً للنجوم أن تجلب له الشهرة، لكنه سيتعلم قريباً درساً قاسياً', 'سمّى الأقمار باسم المشتري، ولم تجلب له النجوم إلا الفقر', 'كان مقدراً له أن يفشل، فلم ينشر شيئاً ولم يلتقِ الكنيسة', 'النجوم الميديسية جلبت له السلام فقط، وعاش حياة هادئة'], 0, 'was going to name / were destined to bring / would soon learn.')
            ,
            X.correct('صحّح الخطأ في الجملة التالية:', 'He was about to publishing a book.', 'He was about to publish a book.', 'about to + مصدر.')
            ,
            X.writing('اكتب ثلاث جمل عن أحداث في ماضيك القريب (نية، حدث مقرر، وشيك) مستخدماً صيغ المستقبل في الماضي.', 14, ['was', 'would'], 'I was going to visit my uncle, but I studied instead. We were about to leave when it started to rain. I thought the day would be boring, but it was wonderful.', 'was going to / was about to / would.')
            ,
            X.speaking('انطق الجملة موضحاً التسلسل:', 'He was going to name them after the Medici, he was to receive their support, and he was about to face the Church later.', 'أبرز going to ثم was to ثم about to.')
          ],
          homework: 'اكتب خمس جمل بأحداث في الماضي مستخدماً صيغ المستقبل في الماضي (was going to / was to / would / was about to). ثم شاهد القصة السادسة عشرة في C1 عند 92:19:28.'
        }),

        L('السؤال في غرفة المحلّفين: أفعال النقل المتقدمة', 'The Question in the Jury Room: Advanced reporting verbs', {
          story: { n: 17, t: 334085, titleEn: 'The Question in the Jury Room', titleAr: 'السؤال في غرفة المحلّفين', book: 'Supercommunicators', rule: 'Advanced reporting verbs' },
          objectives: [
            'استخدام أفعال نقل متقدمة: acknowledge, concede, point out, maintain, imply, urge, speculate.',
            'معرفة نمط كل فعل: that + جملة، شخص + to، -ing، اسم مباشر.',
            'التمييز بين argue و claim و maintain و concede في درجة التأكيد.',
            'نقل نقاش حقيقي بدقة ودون تحريف.'
          ],
          sections: [
            S('أفعال النقل المتقدمة: أنماط ومعانٍ دقيقة', [
              'أفعال + that + جملة: acknowledge (يعترف)، concede (يسلّم بـ)، point out (يشير إلى)، maintain (يؤكد/يصرّ على)، imply (يفهم ضمناً)، speculate (يتكهن)، conclude (يستنتج)، argue (يجادل بأن): She conceded that the story was strange. / One man maintained that the witness had lied. / They speculated that the man had been confused.',
              'أفعال + شخص + to: urge sb to (يحث)، remind sb to (يذكّر)، persuade sb to، convince sb to، warn sb to، ask sb to: She urged them to check the time. / The judge reminded them to consider every possibility. / He warned them not to decide too fast.',
              'أفعال + -ing: acknowledge + -ing، concede + -ing، deny + -ing، suggest + -ing: He denied lying. / She suggested checking the evidence again. وأفعال + اسم مباشر: point out a detail، stress a fact، sum up the decision: The foreman summed up the discussion.',
              'الفروق الدقيقة: argue = يقدم حجة، claim = يدّعي (قد تكون غير مؤكدة)، maintain = يصرّ على رأيه، concede = يعترف بصحة نقطة الخصم، imply = يوحي دون أن يقول. وأخطاء: (خطأ) urged them check → urged them to check. (خطأ) pointed that a detail → pointed out a detail. (خطأ) maintained to be innocent → maintained that he was innocent.'
            ]),
            S('قصة قصيرة: السؤال في غرفة المحلّفين', [
              'In the jury room, twelve people sat around a table. The foreman asked each one to speak. An old woman argued that the man was innocent. Another juror pointed out a detail: the man had been at work at nine. A third conceded that the story was strange, but urged them to check the time. \"You are speculating,\" the foreman warned. \"We must focus on the evidence.\" One man maintained that the witness had lied, while a young woman implied that he had been confused, not dishonest. They argued for two hours. Then a quiet juror reminded them: \"The judge told us to consider every possibility.\" They concluded that there was reasonable doubt, and they agreed on one answer. The foreman summed up: \"We agreed not because we liked the man, but because the facts were not clear enough.\"',
              'في غرفة المحلّفين، جلس اثنا عشر شخصاً حول طاولة. طلب رئيس الهيئة من كل واحد أن يتكلم. جادلت امرأة عجوز بأن الرجل بريء. وأشار محلّف آخر إلى تفصيل: كان الرجل في العمل في التاسعة. وسلّم ثالث بأن القصة غريبة، لكنه حثّهم على التحقق من الوقت. حذّر رئيس الهيئة: «أنتم تتكهنون. علينا التركيز على الأدلة». أصرّ رجل على أن الشاهد كذب، بينما أوحت شابة بأنه كان مرتبكاً لا كاذباً. جادلوا ساعتين. ثم ذكّرهم محلّف هادئ: «قالت لنا القاضية إن نأخذ كل الاحتمالات بعين الاعتبار». استنتجوا أن هناك شكاً معقولاً، واتفقوا على إجابة واحدة. لخص الرئيس: «اتفقنا لا لأننا أحببنا الرجل، بل لأن الوقائع لم تكن واضحة بما يكفي».',
              'لاحظ: argued that، pointed out a detail، conceded that، urged them to check، warned (them)، maintained that، implied that، reminded them، concluded that، summed up (أفعال نقل متنوعة الأنماط).',
            ])
          ],
          examples: [
            E('She urged them to check the time.', 'حثّتهم على التحقق من الوقت.', 'urge + شخص + to'),
            E('Another juror pointed out a detail.', 'أشار محلّف آخر إلى تفصيل.', 'point out + اسم'),
            E('He conceded that the story was strange.', 'سلّم بأن القصة غريبة.', 'concede + that'),
            E('One man maintained that the witness had lied.', 'أصرّ رجل على أن الشاهد كذب.', 'maintain + that'),
            E('They concluded that there was reasonable doubt.', 'استنتجوا أن هناك شكاً معقولاً.', 'conclude + that')
          ],
          pron: [
            P('jury', '/ˈdʒʊri/', 'جو-ري', 'النبر على الأول'),
            P('evidence', '/ˈevɪdəns/', 'إ-ڤِ-دَنس', 'النبر على الأول'),
            P('witness', '/ˈwɪtnəs/', 'وِت-نِس', 'النبر على الأول'),
            P('speculate', '/ˈspekjuleɪt/', 'سپِك-يو-لَيت', 'النبر على الأول'),
            P('conclude', '/kənˈkluːd/', 'كَن-كلود', 'النبر على الثاني'),
            P('doubt', '/daʊt/', 'داوت', 'حرف b صامت')
          ],
          vocab: [
            V('jury', 'هيئة المحلّفين', 'اسم', '/ˈdʒʊri/', 'Twelve people sat in the jury room.', 'جلس اثنا عشر شخصاً في غرفة المحلّفين.'),
            V('evidence', 'دليل / أدلة', 'اسم', '/ˈevɪdəns/', 'We must focus on the evidence.', 'علينا التركيز على الأدلة.'),
            V('witness', 'شاهد', 'اسم', '/ˈwɪtnəs/', 'One man said the witness had lied.', 'قال رجل إن الشاهد كذب.'),
            V('speculate', 'يتكهن', 'فعل', '/ˈspekjuleɪt/', 'You are speculating, the foreman warned.', 'حذّر رئيس الهيئة: أنتم تتكهنون.'),
            V('conclude', 'يستنتج', 'فعل', '/kənˈkluːd/', 'They concluded that there was reasonable doubt.', 'استنتجوا أن هناك شكاً معقولاً.'),
            V('doubt', 'شك', 'اسم', '/daʊt/', 'There was reasonable doubt.', 'كان هناك شك معقول.'),
            V('urge', 'يحث', 'فعل', '/ɜːrdʒ/', 'She urged them to check the time.', 'حثّتهم على التحقق من الوقت.'),
            V('concede', 'يسلّم بـ / يعترف', 'فعل', '/kənˈsiːd/', 'He conceded that the story was strange.', 'سلّم بأن القصة غريبة.')
          ],
          grammar: [
            G('أفعال النقل المتقدمة', 'Advanced reporting verbs', [
              'verb + that: argue / claim / maintain / concede / point out / imply / speculate / conclude + that: He maintained that the witness had lied. / They concluded that there was doubt.',
              'verb + sb + to: urge / remind / persuade / convince / warn / ask + person + to: She urged them to check the time. / He warned them not to decide too fast.',
              'verb + -ing: deny / suggest / acknowledge / concede + -ing: He denied lying. / She suggested checking the evidence. وأفعال + اسم: point out a detail / stress a fact / sum up the decision.'
            ], [
              E('The lawyer argued that the man was at work.', 'جادل المحامي بأن الرجل كان في العمل.', 'argue + that'),
              E('She suggested reading the report again.', 'اقترحت قراءة التقرير مرة أخرى.', 'suggest + -ing')
            ])
          ],
          mistakes: [
            M('She urged them check the time.', 'She urged them to check the time.', 'urge + شخص + to + مصدر.'),
            M('He pointed that a detail.', 'He pointed out that detail.', 'point out + اسم / that.'),
            M('He maintained to be innocent.', 'He maintained that he was innocent.', 'maintain + that + جملة.'),
            M('She implied us that he was confused.', 'She implied that he was confused.', 'imply + that بلا مفعول شخص.')
          ],
          dialogues: [
            DLG('رئيس الهيئة والمحلّفون', 'في غرفة المحلّفين', [
              ['الرئيس', 'Before we vote, each of you should speak. What is your view?', 'قبل التصويت، على كل واحد منكم أن يتكلم. ما رأيكم؟'],
              ['العجوز', 'I argue that the man is innocent. He was at work at nine.', 'أنا أجادل بأن الرجل بريء. كان في العمل في التاسعة.'],
              ['الشابة', 'I concede that the story is strange, but I urge you to check the time again.', 'أسلّم بأن القصة غريبة، لكنني أحثكم على التحقق من الوقت مرة أخرى.'],
              ['الرجل', 'I maintain that the witness lied. He changed his words twice.', 'أصرّ على أن الشاهد كذب. غيّر كلماته مرتين.'],
              ['الرئيس', 'You are speculating. We must focus on the evidence.', 'أنتم تتكهنون. علينا التركيز على الأدلة.'],
              ['محلّف هادئ', 'May I remind you that the judge told us to consider every possibility?', 'هل لي أن أذكّركم بأن القاضية قالت إن نأخذ كل الاحتمالات بعين الاعتبار؟'],
              ['الرئيس', 'Then let us conclude: there is reasonable doubt. We agree on one answer.', 'إذن لنستنتج: هناك شك معقول. نتفق على إجابة واحدة.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: She urged them ____ the time.', ['to check', 'check', 'checking', 'checked'], 0, 'urge + شخص + to + مصدر.'),
            X.mcq('vocabulary', 'ما معنى «witness»؟', ['شاهد', 'قاضٍ', 'محلّف', 'دليل'], 0, 'witness = من يشهد على حدث.'),
            X.fill('grammar', 'أكمل بالحرف الناقص:', 'He pointed ____ a detail about the time.', 'out', 'point out = يشير إلى.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['They', 'concluded', 'that', 'there', 'was', 'reasonable', 'doubt.'], 'conclude + that + جملة.'),
            X.translate('ترجم إلى الإنجليزية: «أصرّ على أن الشاهد كذب.»', 'He maintained that the witness had lied.', 'maintain + that + ماضٍ تام.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'She conceded that the story was strange, but she urged them to check the time; they concluded that there was reasonable doubt.', ['سلّمت بأن القصة غريبة، لكنها حثّتهم على التحقق من الوقت؛ فاستنتجوا أن هناك شكاً معقولاً', 'أنكرت أن القصة غريبة وطالبتهم بالتصويت فوراً دون فحص الوقت', 'اتفق الجميع أن الشاهد صادق، فحكموا بالإدانة سريعاً', 'رفض المحلّفون الاستماع إليها، لأن الوقت لم يكن مهماً'], 0, 'conceded that / urged them to check / concluded that.')
            ,
            X.correct('صحّح الخطأ في الجملة التالية:', 'She urged them check the time.', 'She urged them to check the time.', 'urge + شخص + to + مصدر.')
            ,
            X.writing('اكتب ثلاث جمل تنقل فيها نقاشاً حقيقياً مستخدماً ثلاثة أفعال نقل متقدمة على الأقل.', 14, ['argued', 'concluded'], 'My friend argued that we should start the project early. I conceded that he was right about the time, but I pointed out that we had no plan. In the end, we concluded that a small plan was better than no plan.', 'argue / concede / point out / conclude + that.')
            ,
            X.speaking('انطق الجملة موضحاً النقل:', 'She conceded the story was strange, urged them to check the time, and they concluded there was doubt.', 'أبرز conceded ثم urged ثم concluded.')
          ],
          homework: 'اكتب خمس جمل تنقل فيها آراء سمعتها مستخدماً أفعال نقل متقدمة متنوعة. ثم شاهد القصة السابعة عشرة في C1 عند 92:48:05.'
        }),

        L('صفر إضافي: الحذف والاستبدال', 'One More Zero: Ellipsis and substitution', {
          story: { n: 18, t: 335546, titleEn: 'One More Zero', titleAr: 'صفر إضافي', book: 'The Psychology of Money', rule: 'Ellipsis and substitution' },
          objectives: [
            'حذف الفعل المكرر بعد الفعل المساعد (Ellipsis).',
            'استخدام do / does / did بديلاً عن الفعل المكرر.',
            'استخدام so / not بديلاً عن الجملة (I think so / I hope not).',
            'استخدام one / ones و neither / nor و the ones لتجنب التكرار.'
          ],
          sections: [
            S('الحذف والاستبدال: لا تكرر ما تعرفه', [
              'الحذف (Ellipsis): نحذف ما فهمناه من السياق: He can play the piano, and she can too. (= she can play) / He didn\'t come, but I did. (= I came) / I could have helped, but I didn\'t. / Some people want more money, others don\'t.',
              'الاستبدال بـ do / does / did: She said yes, and I did too. / He saves money, and his brother does too. / I like this one more than that one. (one = اسم بديل). ones للجمع: I like the red ones.',
              'الاستبدال بـ so / not: \"Will you come?\" \"I think so.\" / \"Will it rain?\" \"I hope not.\" / \"He is rich.\" \"So he is.\" و neither / nor: \"I don\'t want more.\" \"Neither do I.\" / She didn\'t stop, and nor did he.',
              'أخطاء: (خطأ) I think yes → I think so. (خطأ) I hope no → I hope not. (خطأ) He didn\'t come, but I came → but I did. (خطأ) I like the red one (لجمع) → I like the red ones.'
            ]),
            S('قصة قصيرة: صفر إضافي', [
              'A young man asked his grandfather, \"Do you want more money?\" The old man laughed. \"Most people say yes, and I do too. But I wanted one more zero for years, and it never made me happier.\" \"Did it make you richer?\" \"It did. But richer is not the same as free.\" The grandfather had saved for forty years. Some friends had spent everything, and others had saved a little. \"Some people need more, and some don\'t,\" he said. \"The ones who need more often have less.\" The young man thought about it. \"So should I stop saving?\" \"No, you shouldn\'t. You should save, but not only for one more zero. Save for freedom.\" Years later, the young man had a good job and some savings. A friend asked, \"Are you rich?\" He smiled. \"I don\'t know. But I can choose my work, and my grandfather couldn\'t. That\'s the difference.\"',
              'سأل شاب جده: «هل تريد مالاً أكثر؟» ضحك العجوز: «معظم الناس يقولون نعم، وأنا كذلك. لكنني أردت صفراً إضافياً لسنوات، ولم يجعلني أسعد أبداً». «هل جعلك أغنى؟» «نعم. لكن الأغنى ليس نفسه الحر». كان الجد قد ادخر أربعين عاماً. بعض الأصدقاء أنفقوا كل شيء، وآخرون ادخروا قليلاً. قال: «بعض الناس يحتاجون أكثر، وبعضهم لا. الذين يحتاجون أكثر غالباً لديهم أقل». فكر الشاب: «إذن هل أتوقف عن الادخار؟» «لا، لا يجب. ينبغي أن تدخر، لكن ليس من أجل صفر إضافي فقط. ادخر من أجل الحرية». بعد سنوات، كان للشاب عمل جيد وبعض المدخرات. سأله صديق: «هل أنت غني؟» ابتسم: «لا أعرف. لكنني أستطيع اختيار عملي، وجدي لم يستطع. ذلك هو الفرق».',
              'لاحظ: Most people say yes, and I do too (بديل do) / Did it make you richer? It did (بديل) / Some friends had spent everything, and others had saved a little (حذف) / Some people need more, and some don\'t (حذف) / The ones who need more (بديل ones) / No, you shouldn\'t (حذف بعد المساعد) / my grandfather couldn\'t (حذف).',
            ])
          ],
          examples: [
            E('Most people say yes, and I do too.', 'معظم الناس يقولون نعم، وأنا كذلك.', 'do بديلاً عن الفعل'),
            E('Some friends had spent everything, and others had saved a little.', 'أنفق بعض الأصدقاء كل شيء، وادخر آخرون قليلاً.', 'حذف بعد had'),
            E('The ones who need more often have less.', 'الذين يحتاجون أكثر غالباً لديهم أقل.', 'ones بديلاً عن الناس'),
            E('No, you shouldn\'t.', 'لا، لا يجب.', 'حذف الفعل بعد المساعد'),
            E('I can choose my work, and my grandfather couldn\'t.', 'أستطيع اختيار عملي، وجدي لم يستطع.', 'حذف بعد couldn\'t')
          ],
          pron: [
            P('savings', '/ˈseɪvɪŋz/', 'سَيْ-ڤينگز', 'النبر على الأول'),
            P('freedom', '/ˈfriːdəm/', 'فري-دَم', 'النبر على الأول'),
            P('richer', '/ˈrɪtʃər/', 'رِ-تشَر', 'النبر على الأول'),
            P('grandfather', '/ˈɡrænfɑːðər/', 'گران-فا-ذَر', 'النبر على الأول'),
            P('zero', '/ˈzɪroʊ/', 'زِ-رو', 'النبر على الأول'),
            P('choose', '/tʃuːz/', 'تشوز', 'الحركة /uː/')
          ],
          vocab: [
            V('savings', 'مدخرات', 'اسم (جمع)', '/ˈseɪvɪŋz/', 'He had some savings after years of work.', 'كان لديه بعض المدخرات بعد سنوات من العمل.'),
            V('freedom', 'حرية', 'اسم', '/ˈfriːdəm/', 'Richer is not the same as free, but freedom matters.', 'الأغنى ليس نفسه الحر، لكن الحرية مهمة.'),
            V('rich', 'غني', 'صفة', '/rɪtʃ/', 'Are you rich? He did not know.', 'هل أنت غني؟ لم يكن يعرف.'),
            V('zero', 'صفر', 'اسم', '/ˈzɪroʊ/', 'One more zero on a bank account.', 'صفر إضافي في الحساب البنكي.'),
            V('choose', 'يختار', 'فعل', '/tʃuːz/', 'I can choose my work.', 'أستطيع اختيار عملي.'),
            V('spend', 'ينفق', 'فعل', '/spend/', 'Some friends had spent everything.', 'أنفق بعض الأصدقاء كل شيء.'),
            V('save', 'يدخر', 'فعل', '/seɪv/', 'The grandfather had saved for forty years.', 'كان الجد قد ادخر أربعين عاماً.'),
            V('need', 'يحتاج', 'فعل', '/niːd/', 'Some people need more, and some don\'t.', 'بعض الناس يحتاجون أكثر، وبعضهم لا.')
          ],
          grammar: [
            G('الحذف والاستبدال', 'Ellipsis and substitution', [
              'الحذف بعد المساعد: He can play, and she can too. / He didn\'t come, but I did. / I could have helped, but I didn\'t. / No, you shouldn\'t.',
              'الاستبدال بـ do / does / did: She said yes, and I did too. / one / ones: I like the red one. / the red ones. / so / not: I think so. / I hope not.',
              'neither / nor: \"I don\'t want more.\" \"Neither do I.\" / She didn\'t stop, and nor did he. وأخطاء: (خطأ) I think yes → I think so. / (خطأ) I hope no → I hope not.'
            ], [
              E('He has finished, and I have too.', 'أنهى، وأنا أيضاً.', 'حذف الفعل المكرر بعد have'),
              E('She did not come, and neither did he.', 'لم تأتِ، ولم يأتِ هو أيضاً.', 'neither + مساعد + فاعل')
            ])
          ],
          mistakes: [
            M('He didn\'t come, but I came.', 'He didn\'t come, but I did.', 'نستخدم did بدلاً من تكرار الفعل.'),
            M('I think yes.', 'I think so.', 'الاستبدال: so لا yes.')
            ,
            M('I hope no.', 'I hope not.', 'الاستبدال: not لا no.')
            ,
            M('She has finished, and he has finished too.', 'She has finished, and he has too.', 'نحذف الفعل المكرر بعد المساعد.')
          ],
          dialogues: [
            DLG('الشاب وجده', 'على شرفة البيت', [
              ['الشاب', 'Grandfather, do you want more money?', 'جدي، هل تريد مالاً أكثر؟'],
              ['الجد', 'Most people say yes, and I do too. But one more zero never made me happier.', 'معظم الناس يقولون نعم، وأنا كذلك. لكن صفر إضافي لم يجعلني أسعد.'],
              ['الشاب', 'Did it make you richer?', 'هل جعلك أغنى؟'],
              ['الجد', 'It did. But richer is not the same as free.', 'نعم. لكن الأغنى ليس نفسه الحر.'],
              ['الشاب', 'So should I stop saving?', 'إذن هل أتوقف عن الادخار؟'],
              ['الجد', 'No, you shouldn\'t. Save for freedom, not for one more zero.', 'لا، لا يجب. ادخر من أجل الحرية، لا من أجل صفر إضافي.'],
              ['الشاب', 'I hope so. And I will, like you did.', 'آمل ذلك. وسأفعل، كما فعلت أنت.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: He didn\'t come, but I ____.', ['did', 'came', 'do', 'am'], 0, 'بديل الفعل الماضي: did.'),
            X.mcq('vocabulary', 'ما معنى «savings»؟', ['مدخرات', 'دخل', 'قرض', 'إنفاق'], 0, 'savings = المال المدخر.'),
            X.fill('grammar', 'أكمل ببديل النفي:', '"Will it rain?" "I hope ____."', 'not', 'نستخدم not بدلاً من no.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['He', 'can', 'play,', 'and', 'she', 'can', 'too.'], 'حذف الفعل بعد can.'),
            X.translate('ترجم إلى الإنجليزية: «أنا أستطيع اختيار عملي، وجدي لم يستطع.»', 'I can choose my work, and my grandfather couldn\'t.', 'حذف بعد couldn\'t.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Most people want one more zero, and I did too, but it did not make me happier; some need more, and some don\'t.', ['معظم الناس يريدون صفراً إضافياً، وأنا أيضاً، لكنه لم يجعلني أسعد؛ بعضهم يحتاج أكثر، وبعضهم لا', 'معظم الناس لا يريدون مالاً، وأنا كذلك، لأن المال لا يفيد', 'زاد صفري واحد فقط، لكن سعادتي زادت كثيراً', 'كل الناس يحتاجون المزيد دائماً، ولا أحد راضٍ بما لديه'], 0, 'and I did too / some don\'t = حذف واستبدال.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'I hope no.', 'I hope not.', 'الاستبدال: not لا no.'),
            X.writing('اكتب ثلاث جمل عن المال والحرية مستخدماً الحذف أو الاستبدال (do / so / not / ones).', 14, ['do', 'not'], 'I want freedom more than money, and my father does too. He thought money would make him free, but it did not. Now I save for choices, not for one more zero.', 'do too / did not / ones = حذف واستبدال.'),
            X.speaking('انطق الحوار موضحاً الاستبدال:', 'Do you want more money? Most people say yes, and I do too. But I hope not for one more zero only.', 'أبرز do too ثم not.')
          ],
          homework: 'اكتب خمس جمل عن المال والحرية مستخدماً الحذف والاستبدال (do / so / not / ones / neither). ثم شاهد القصة الثامنة عشرة في C1 عند 93:12:26.'
        }),

        L('الوجه في الزاوية: المكثفات وتراكيبها', 'The Face in the Corner: Intensifiers and collocations', {
          story: { n: 19, t: 336930, titleEn: 'The Face in the Corner', titleAr: 'الوجه في الزاوية', book: 'Give and Take', rule: 'Intensifiers and collocations' },
          objectives: [
            'استخدام absolutely / completely / totally مع الصفات المطلقة (exhausted, amazed, silent).',
            'استخدام highly / deeply / strongly مع الصفات والأفعال المناسبة.',
            'التمييز بين very والصفات التي لا تحتاج مكثفات (impossible, excellent).',
            'وصف المشاعر والانفعالات بتراكيب طبيعية ودقيقة.'
          ],
          sections: [
            S('المكثفات: أي كلمة مع أي صفة؟', [
              'absolutely / completely / totally + صفات مطلقة (لا تدرّج لها): absolutely amazed، absolutely exhausted، completely silent، totally different، utterly ridiculous: She was absolutely amazed. / The room was completely silent.',
              'highly + (likely, successful, educated, skilled, unusual, recommended): The photo is highly valuable. / It is highly likely that she will come. و deeply + (moved, worried, religious, asleep, honest): Salma was deeply moved. / I am deeply grateful.',
              'strongly + (believe, recommend, agree, oppose): The owner strongly agreed. و utterly + (beautiful, exhausted, ridiculous, silent): It is utterly beautiful.',
              'لا نستخدم very مع الصفات المطلقة: (خطأ) very amazed → absolutely amazed. (خطأ) very impossible → impossible. (خطأ) very excellent → excellent. (خطأ) deeply likely → highly likely. (خطأ) absolutely tired → absolutely exhausted (أفضل).',
            ]),
            S('قصة قصيرة: الوجه في الزاوية', [
              'In a small gallery, a woman named Salma stood in front of an old photograph. She was absolutely amazed. In the corner of the picture, there was a face she knew: her grandmother. The photograph was completely silent, like an old memory. Salma was deeply moved. Her grandmother had been a giver: she had shared her food with the whole street. The gallery owner was highly excited: \"This photo is extremely rare!\" Salma smiled. \"It is utterly beautiful, but for me it is something more. It is a family story.\" She bought the photo and showed it to her mother. Her mother was absolutely sure: \"That is her dress!\" They laughed. Later, Salma wrote a short text under the photo: \"A giver is never forgotten.\" The gallery owner strongly agreed, and the photograph was soon in a book about the city.',
              'في معرض صغير، وقفت امرأة اسمها سلمى أمام صورة قديمة. كانت مذهولة تماماً. في زاوية الصورة، كان هناك وجه تعرفه: جدتها. كانت الصورة صامتة تماماً، كذكرى قديمة. تأثرت سلمى بعمق. كانت جدتها معطاءة: شاركت طعامها مع الشارع كله. كان صاحب المعرض شديد الحماس: «هذه الصورة نادرة جداً!» ابتسمت سلمى: «إنها جميلة للغاية، لكنها بالنسبة لي شيء أكثر. إنها قصة عائلة». اشترت الصورة وأرتتها لأمها. كانت أمها متأكدة تماماً: «هذا فستانها!» ضحكا. لاحقاً، كتبت سلمى نصاً قصيراً تحت الصورة: «المعطي لا يُنسى أبداً». وافق صاحب المعرض بشدة، وسرعان ما دخلت الصورة كتاباً عن المدينة.',
              'لاحظ: absolutely amazed، completely silent، deeply moved، highly excited، utterly beautiful، absolutely sure، strongly agreed (مكثفات مع صفاتها الصحيحة).',
            ])
          ],
          examples: [
            E('She was absolutely amazed.', 'كانت مذهولة تماماً.', 'absolutely + صفة مطلقة'),
            E('The photograph was completely silent.', 'كانت الصورة صامتة تماماً.', 'completely + صفة مطلقة'),
            E('Salma was deeply moved.', 'تأثرت سلمى بعمق.', 'deeply + moved'),
            E('The photo is utterly beautiful.', 'الصورة جميلة للغاية.', 'utterly + صفة'),
            E('Her mother was absolutely sure.', 'كانت أمها متأكدة تماماً.', 'absolutely + sure'),
            E('The gallery owner strongly agreed.', 'وافق صاحب المعرض بشدة.', 'strongly + agree')
          ],
          pron: [
            P('amazed', '/əˈmeɪzd/', 'أَ-مَيزد', 'النبر على الثاني'),
            P('exhausted', '/ɪɡˈzɔːstɪd/', 'إگ-زوس-تِد', 'النبر على الثاني'),
            P('absolutely', '/ˈæbsəluːtli/', 'أَب-سَ-لوت-لي', 'النبر على الأول'),
            P('deeply', '/ˈdiːpli/', 'ديپ-لي', 'النبر على الأول'),
            P('utterly', '/ˈʌtərli/', 'أَ-تَر-لي', 'النبر على الأول'),
            P('gallery', '/ˈɡæləri/', 'گا-لَ-ري', 'النبر على الأول')
          ],
          vocab: [
            V('amazed', 'مذهول', 'صفة', '/əˈmeɪzd/', 'She was absolutely amazed by the photo.', 'كانت مذهولة تماماً بالصورة.'),
            V('exhausted', 'منهك', 'صفة', '/ɪɡˈzɔːstɪd/', 'After the trip, they were absolutely exhausted.', 'بعد الرحلة، كانوا منهكين تماماً.'),
            V('absolutely', 'تماماً / قطعاً', 'ظرف', '/ˈæbsəluːtli/', 'Her mother was absolutely sure.', 'كانت أمها متأكدة تماماً.'),
            V('deeply', 'بعمق', 'ظرف', '/ˈdiːpli/', 'Salma was deeply moved.', 'تأثرت سلمى بعمق.'),
            V('utterly', 'تماماً', 'ظرف', '/ˈʌtərli/', 'It is utterly beautiful.', 'إنها جميلة للغاية.'),
            V('gallery', 'معرض فني', 'اسم', '/ˈɡæləri/', 'They met in a small gallery.', 'التقوا في معرض صغير.'),
            V('giver', 'معطاء / شخص كريم', 'اسم', '/ˈɡɪvər/', 'Her grandmother was a giver.', 'كانت جدتها معطاءة.'),
            V('rare', 'نادر', 'صفة', '/rer/', 'This photo is extremely rare.', 'هذه الصورة نادرة جداً.')
          ],
          grammar: [
            G('المكثفات وتراكيبها', 'Intensifiers and collocations', [
              'absolutely / completely / totally / utterly + صفات مطلقة: absolutely amazed، completely silent، totally different، utterly beautiful.',
              'highly + likely / successful / skilled: highly likely. / deeply + moved / worried / grateful: deeply moved. / strongly + believe / agree / recommend: strongly agreed.',
              'لا very مع الصفات المطلقة: (خطأ) very amazed → absolutely amazed. (خطأ) very impossible → impossible. (خطأ) very excellent → excellent.'
            ], [
              E('I am absolutely sure about it.', 'أنا متأكد تماماً من ذلك.', 'absolutely + sure'),
              E('She was deeply grateful for the help.', 'كانت ممتنة بعمق للمساعدة.', 'deeply + grateful')
            ])
          ],
          mistakes: [
            M('She was very amazed by the photo.', 'She was absolutely amazed by the photo.', 'الصفة المطلقة amazed تأخذ absolutely لا very.'),
            M('It is very impossible to forget.', 'It is impossible to forget.', 'impossible مطلقة لا تحتاج مكثفاً.'),
            M('It is deeply likely that she will come.', 'It is highly likely that she will come.', 'likely تأخذ highly.'),
            M('The owner very agreed with me.', 'The owner strongly agreed with me.', 'agree تأخذ strongly.')
          ],
          dialogues: [
            DLG('سلمى وصاحب المعرض', 'في المعرض أمام الصورة القديمة', [
              ['سلمى', 'This face in the corner... it is my grandmother! I am absolutely amazed.', 'هذا الوجه في الزاوية... إنها جدتي! أنا مذهولة تماماً.'],
              ['المالك', 'You are right! This photo is utterly beautiful and highly rare.', 'أنت محقة! هذه الصورة جميلة للغاية ونادرة جداً.'],
              ['سلمى', 'I am deeply moved. She shared her food with the whole street.', 'أنا متأثرة بعمق. كانت تشارك طعامها مع الشارع كله.'],
              ['المالك', 'A giver, then. People like her are completely unforgettable.', 'معطاءة إذن. الناس مثلها لا يُنسون أبداً.'],
              ['سلمى', 'My mother will be absolutely sure when she sees the dress.', 'ستكون أمي متأكدة تماماً عندما ترى الفستان.'],
              ['المالك', 'I strongly agree. Let us write her story under the photo.', 'أوافق بشدة. لنكتب قصتها تحت الصورة.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل بالكلمة المناسبة مع amazed: She was ____ amazed by the photo.', ['absolutely', 'highly', 'strongly', 'utterly likely'], 0, 'absolutely amazed = مكثف مع صفة مطلقة.'),
            X.mcq('vocabulary', 'ما معنى «giver»؟', ['معطاء / شخص كريم', 'نادر', 'معرض', 'مذهول'], 0, 'giver = شخص يحب العطاء.'),
            X.fill('grammar', 'أكمل بالمكثف المناسب:', 'It is ____ likely that she will come.', 'highly', 'highly likely = محتمل جداً.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['She', 'was', 'deeply', 'moved', 'by', 'the', 'old', 'photo.'], 'deeply + moved.'),
            X.translate('ترجم إلى الإنجليزية: «كانت الصورة صامتة تماماً.»', 'The photograph was completely silent.', 'completely + صفة مطلقة.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'She was absolutely amazed and deeply moved by the photo, and the owner strongly agreed that it was utterly beautiful.', ['كانت مذهولة تماماً ومتأثرة بعمق بالصورة، ووافق المالك بشدة على أنها جميلة للغاية', 'كانت غاضبة جداً من الصورة، ورفض المالك عرضها عليها', 'لم تتأثر بالصورة أبداً، ووافق المالك على أنها عادية جداً', 'أرادت شراء المعرض كله، فوافق المالك على مضض'], 0, 'absolutely amazed / deeply moved / strongly agreed / utterly beautiful = مكثفات مع صفاتها.')
            ,
            X.correct('صحّح الخطأ في الجملة التالية:', 'It is deeply likely that she will come.', 'It is highly likely that she will come.', 'likely تأخذ highly.')
            ,
            X.writing('اكتب ثلاث جمل تصف مشاعر بتراكيب مكثفات مختلفة (absolutely / deeply / highly / strongly).', 14, ['absolutely', 'deeply'], 'I was absolutely exhausted after the long walk. My mother was deeply worried when I came home late. It is highly likely that we will visit my grandmother next week.', 'absolutely + صفة مطلقة، deeply + moved/worried، highly + likely.')
            ,
            X.speaking('انطق الجملة موضحاً قوة المكثف:', 'I was absolutely amazed, deeply moved, and completely silent.', 'أبرز absolutely ثم deeply ثم completely.')
          ],
          homework: 'اكتب خمس جمل تصف مشاعر بتراكيب مكثفات صحيحة (absolutely / deeply / highly / strongly / utterly). ثم شاهد القصة التاسعة عشرة في C1 عند 93:35:30.'
        }),

        L('الحرية الأخيرة: العبارات الاسمية المركبة', 'The Last Freedom: Complex noun phrases', {
          story: { n: 20, t: 338379, titleEn: 'The Last Freedom', titleAr: 'الحرية الأخيرة', book: 'The 7 Habits of Highly Effective People', rule: 'Complex noun phrases' },
          objectives: [
            'تكوين عبارات اسمية طويلة بمعدِّلات قبل الاسم (Premodification).',
            'استخدام التوابع بعد الاسم (Postmodification): to + مصدر، that، who / which، حرف جر + اسم، -ing، worth + -ing.',
            'ترتيب الصفات قبل الاسم بشكل صحيح.',
            'وصف الفكرة والحرية والعادات بعبارات اسمية دقيقة ومتكاملة.'
          ],
          sections: [
            S('العبارات الاسمية المركبة: قلب الاسم وتوابعه', [
              'العبارة الاسمية (Noun Phrase) = (محدِّد) + (معدِّلات قبل الاسم) + الاسم + (توابع بعده). مثال: the freedom to choose your attitude = الحرية في اختيار موقفك. the (محدِّد) freedom (الاسم) to choose your attitude (تابع).',
              'التوابع بعد الاسم: to + مصدر (القدرة / الفرصة / الحرية: the chance to learn، the freedom to decide)، that + جملة (الفكرة: the idea that he was only a prisoner)، who / which (the man who survived)، حرف جر + اسم (the face in the corner، the power of habit)، -ing (a learning machine)، worth + -ing (a book worth reading).',
              'المعدِّلات قبل الاسم تأتي بترتيب: الرأي ← الحجم ← العمر ← الشكل ← اللون ← الأصل ← المادة ← الغرض: a beautiful small old round wooden box. an unbreakable inner freedom (رأي + صفة).',
              'أخطاء: (خطأ) the freedom to chose → to choose. (خطأ) the idea what he was a prisoner → the idea that he was a prisoner. (خطأ) a book worth to read → worth reading. (خطأ) the power of small choose → the power of small choices.'
            ]),
            S('قصة قصيرة: الحرية الأخيرة', [
              'Adel sat on the cold floor of a small room. He had lost his job, his money, and almost his hope. But the old teacher in the corner told him a story about the last freedom: the freedom to choose your attitude. \"You cannot choose the room,\" she said, \"but you can choose what the room means to you.\" Adel thought about it for many nights. He had a chance to learn, a book worth reading, and a mind that could still work. Slowly, the idea that he was only a prisoner began to change. He made a small decision: he would teach other people to read. Years later, Adel wrote a book about the power of small choices. In the first page, he wrote: \"The last freedom is the freedom to decide what kind of person you will be.\"',
              'جلس عادل على أرضية باردة في غرفة صغيرة. كان قد فقد عمله وماله وكاد يفقد أمله. لكن المعلمة العجوز في الزاوية حكت له قصة عن الحرية الأخيرة: حرية اختيار موقفك. قالت: «لا تستطيع اختيار الغرفة، لكنك تستطيع اختيار معناها لك». فكر عادل في الأمر ليالٍ كثيرة. كانت لديه فرصة للتعلم، وكتاب يستحق القراءة، وعقل ما زال يستطيع العمل. شيئاً فشيئاً، بدأت الفكرة بأنه مجرد سجين تتغير. اتخذ قراراً صغيراً: سيعلم آخرين القراءة. بعد سنوات، كتب عادل كتاباً عن قوة الخيارات الصغيرة. في الصفحة الأولى كتب: «الحرية الأخيرة هي حرية أن تقرر أي نوع من الأشخاص ستكون».',
              'لاحظ: the cold floor of a small room / the old teacher in the corner / the freedom to choose your attitude / the idea that he was only a prisoner / a book worth reading / a mind that could still work / the power of small choices / the freedom to decide what kind of person you will be (عبارات اسمية بمعدِّلات وتوابع).',
            ])
          ],
          examples: [
            E('He had lost his job, his money, and almost his hope.', 'كان قد فقد عمله وماله وكاد يفقد أمله.', 'عبارات اسمية متتابعة'),
            E('The freedom to choose your attitude.', 'الحرية في اختيار موقفك.', 'اسم + to + مصدر'),
            E('A book worth reading.', 'كتاب يستحق القراءة.', 'اسم + worth + -ing'),
            E('The idea that he was only a prisoner began to change.', 'بدأت فكرة أنه مجرد سجين تتغير.', 'اسم + that + جملة'),
            E('The power of small choices.', 'قوة الخيارات الصغيرة.', 'اسم + of + اسم'),
            E('The freedom to decide what kind of person you will be.', 'الحرية في أن تقرر أي نوع من الأشخاص ستكون.', 'اسم + to + مصدر طويل')
          ],
          pron: [
            P('freedom', '/ˈfriːdəm/', 'فري-دَم', 'النبر على الأول'),
            P('attitude', '/ˈætɪtuːd/', 'أَتِ-تود', 'النبر على الأول'),
            P('prisoner', '/ˈprɪzənər/', 'پرِ-زَ-نَر', 'النبر على الأول'),
            P('survive', '/sərˈvaɪv/', 'سَر-ڤايف', 'النبر على الثاني'),
            P('choice', '/tʃɔɪs/', 'تشويس', 'الحركة /ɔɪ/'),
            P('inner', '/ˈɪnər/', 'إ-نَر', 'النبر على الأول')
          ],
          vocab: [
            V('freedom', 'حرية', 'اسم', '/ˈfriːdəm/', 'The last freedom is the freedom to choose.', 'الحرية الأخيرة هي حرية الاختيار.'),
            V('attitude', 'موقف / سلوك', 'اسم', '/ˈætɪtuːd/', 'You can choose your attitude.', 'تستطيع اختيار موقفك.'),
            V('prisoner', 'سجين', 'اسم', '/ˈprɪzənər/', 'The idea that he was only a prisoner began to change.', 'بدأت فكرة أنه مجرد سجين تتغير.'),
            V('choice', 'خيار', 'اسم', '/tʃɔɪs/', 'He wrote about the power of small choices.', 'كتب عن قوة الخيارات الصغيرة.'),
            V('mind', 'عقل / ذهن', 'اسم', '/maɪnd/', 'A mind that could still work.', 'عقل ما زال يستطيع العمل.'),
            V('hope', 'أمل', 'اسم', '/hoʊp/', 'He had almost lost his hope.', 'كاد يفقد أمله.'),
            V('decide', 'يقرر', 'فعل', '/dɪˈsaɪd/', 'He decided to teach others to read.', 'قرر تعليم آخرين القراءة.'),
            V('power', 'قوة', 'اسم', '/ˈpaʊər/', 'The power of small choices.', 'قوة الخيارات الصغيرة.')
          ],
          grammar: [
            G('العبارات الاسمية المركبة', 'Complex noun phrases', [
              'قبل الاسم (Premodification): an unbreakable inner freedom / a beautiful small old wooden box. ترتيب الصفات: رأي، حجم، عمر، شكل، لون، أصل، مادة، غرض.',
              'بعد الاسم (Postmodification): to + مصدر (the freedom to choose)، that + جملة (the idea that he was a prisoner)، who / which (the man who survived)، حرف جر + اسم (the face in the corner)، -ing (a learning machine)، worth + -ing (a book worth reading).',
              'أمثلة مركبة: the power of small choices / a chance to learn / the freedom to decide what kind of person you will be. وأخطاء: (خطأ) the freedom to chose → to choose. / (خطأ) a book worth to read → worth reading. / (خطأ) the idea what → the idea that.'
            ], [
              E('The ability to stay calm is a real strength.', 'القدرة على البقاء هادئاً قوة حقيقية.', 'اسم + to + مصدر'),
              E('The story that changed my life was simple.', 'القصة التي غيّرت حياتي كانت بسيطة.', 'اسم + that + جملة')
            ])
          ],
          mistakes: [
            M('The freedom to chose his attitude was important.', 'The freedom to choose his attitude was important.', 'بعد to نستخدم المصدر choose.')
            ,
            M('The idea what he was a prisoner began to change.', 'The idea that he was a prisoner began to change.', 'نستخدم that لا what في الجملة الاسمية بعد idea.')
            ,
            M('It was a book worth to read.', 'It was a book worth reading.', 'worth + -ing.')
            ,
            M('He wrote about the power of small choose.', 'He wrote about the power of small choices.', 'الاسم choice (جمع choices) لا الفعل.')
          ],
          dialogues: [
            DLG('عادل والمعلمة العجوز', 'في الغرفة الصغيرة', [
              ['عادل', 'I have lost my job and my money. What is left?', 'فقدت عملي ومالي. ماذا بقي؟'],
              ['المعلمة', 'The last freedom: the freedom to choose your attitude.', 'الحرية الأخيرة: حرية اختيار موقفك.'],
              ['عادل', 'The idea that I am only a prisoner feels true.', 'فكرة أنني مجرد سجين تبدو صحيحة.'],
              ['المعلمة', 'It feels true, but you can choose what the room means to you.', 'تبدو صحيحة، لكنك تستطيع اختيار معنى الغرفة لك.'],
              ['عادل', 'I have a chance to learn, and a book worth reading.', 'لديّ فرصة للتعلم، وكتاب يستحق القراءة.'],
              ['المعلمة', 'Then make a small choice. The power of small choices is bigger than you think.', 'إذن اتخذ خياراً صغيراً. قوة الخيارات الصغيرة أكبر مما تظن.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل بالشكل الصحيح: The freedom ____ your attitude is the last freedom.', ['to choose', 'choosing to', 'choose', 'to chose'], 0, 'اسم + to + مصدر: to choose.'),
            X.mcq('vocabulary', 'ما معنى «prisoner»؟', ['سجين', 'حر', 'معلم', 'كاتب'], 0, 'prisoner = شخص مسجون أو مقيّد.'),
            X.fill('grammar', 'أكمل بالكلمة الصحيحة بعد idea:', 'The idea ____ he was only a prisoner began to change.', 'that', 'اسم + that + جملة.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['The', 'power', 'of', 'small', 'choices', 'is', 'big.'], 'اسم + of + اسم.'),
            X.translate('ترجم إلى الإنجليزية: «كتاب يستحق القراءة.»', 'A book worth reading.', 'اسم + worth + -ing.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'The idea that he was only a prisoner began to change, and he found the freedom to choose his attitude.', ['بدأت فكرة أنه مجرد سجين تتغير، فوجد الحرية في اختيار موقفه', 'بقي مقتنعاً أنه مجرد سجين، ولم يجد أي حرية', 'الغرفة الصغيرة أعطته الحرية الكاملة في الخروج متى شاء', 'المعلمة العجوز أخبرته أن الحرية مستحيلة في السجن'], 0, 'the idea that + جملة / the freedom to choose = عبارات اسمية مركبة.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'It was a book worth to read.', 'It was a book worth reading.', 'worth + -ing.'),
            X.writing('اكتب ثلاث عبارات اسمية طويلة (اسم + تابع) داخل جمل كاملة عن التعلم أو الحرية.', 14, ['freedom', 'idea'], 'The freedom to make mistakes helps us learn. I like the idea that effort matters more than talent. A book worth reading can change a quiet evening.', 'اسم + to + مصدر / that + جملة / worth + -ing.'),
            X.speaking('انطق العبارة الاسمية ببطء وبوضوح:', 'The last freedom is the freedom to decide what kind of person you will be.', 'قف قليلاً بين freedom و to decide.')
          ],
          homework: 'اكتب خمس جمل فيها عبارات اسمية طويلة (اسم + تابع) عن التعلم والحرية. ثم شاهد القصة العشرين في C1 عند 93:59:39.'
        })
      ]
    },
    /* ================= c1-t5: الدورة الخامسة — القصص 21–25 ================= */
    {
      id: 'c1-t5', slug: 'c1-cycle-5-passives-infinitives-wishes-adverbs-narrative', icon: 'rotate', color: '#450A0A',
      ar: 'الدورة الخامسة: المبني للمجهول والمصادر والأمنيات والظروف والسرد', en: 'Cycle 5: Passives, Infinitives, Wishes, Adverbs & Narrative',
      desc: 'القصص 21–25 من الفيديو: مولود في يناير، أفضل مصدر، يوم العطلة، الكومة المختلطة، الثالثة صباحاً — مع المبني للمجهول المتقدم، والمصادر بعد التفضيل والترتيب، و wish / if only + would، وظروف التعليق، وأزمنة السرد لتأثير أدبي.',
      lessons: [
        L('مولود في يناير: المبني للمجهول المتقدم', 'Born in January: Advanced passives', {
          story: { n: 21, t: 340215, titleEn: 'Born in January', titleAr: 'مولود في يناير', book: 'Outliers', rule: 'Advanced passives' },
          objectives: [
            'استخدام المبني للمجهول مع الأفعال الناقصة: can be seen / must be done.',
            'استخدام المبني للمجهول التام والمستمر: has been given / was being trained.',
            'استخدام المجهول مع الأفعال ذات المفعولين: He was given a chance.',
            'استخدام المبني للمجهول غير الشخصي: It is believed that / He is said to.'
          ],
          sections: [
            S('المبني للمجهول المتقدم: أشكال أكثر', [
              'مع الأفعال الناقصة: modal + be + التصريف الثالث: This can be explained easily. / More training should be given to every child. / The list must have been made by the assistant. (must have been + p.p. للاستنتاج الماضي).',
              'التام والمستمر: has / have been + p.p. (مضارع تام مجهول): More training has been given to him. / had been + p.p. (ماضٍ تام): The system had been creating stars from birth dates. / is / was being + p.p. (مستمر): The team was being trained for years.',
              'الأفعال ذات المفعولين: He was given a strange list. (= Someone gave him a list) / A strange list was given to him. / She was told the truth. / The children are taught two languages.',
              'المجهول غير الشخصي: It is believed that... / It was noticed that... / He is said to be talented. (= People say he is talented). و get + p.p. (غير رسمي): He got chosen for the team. وأخطاء: (خطأ) was gave → was given. (خطأ) has gave → has been given. (خطأ) He is believed that he is good → It is believed that he is good / He is believed to be good.'
            ]),
            S('قصة قصيرة: مولود في يناير', [
              'One day, a hockey coach named Rami was given a strange list. It had been made by a young assistant, and it showed the birthdays of the best players. Rami was surprised: many of them had been born in January. \"This can\'t be a coincidence,\" he said. The reason was simple. In youth teams, children are grouped by the calendar year. A boy born in January can be almost a year older than a child born in December. He is bigger, faster, and he is chosen for the better team. More training is given to him, and more praise is heard by his parents. By the age of sixteen, he has been trained for years more than the others. The system had been creating \"talented\" players from birth dates. Rami changed the club: groups were made by age in months, not years. Ten years later, the club was known for finding players everywhere. \"Talent is not only born,\" Rami said. \"It is also built, and sometimes it is built by mistake.\"',
              'في أحد الأيام، أُعطي مدرب هوكي اسمه رامي قائمة غريبة. كانت قد أُعدّت من مساعد شاب، وكانت تُظهر أعياد ميلاد أفضل اللاعبين. فوجئ رامي: كثير منهم كانوا قد وُلدوا في يناير. قال: «لا يمكن أن تكون هذه صدفة». كان السبب بسيطاً. في فرق الناشئين، يُجمع الأطفال حسب السنة الميلادية. الصبي المولود في يناير قد يكون أكبر بسنة تقريباً من طفل وُلد في ديسمبر. إنه أكبر وأسرع، فيُختار للفريق الأفضل. يُمنح تدريباً أكثر، ويسمع والداه مدحاً أكثر. في سن السادسة عشرة، يكون قد تدرّب سنوات أكثر من الآخرين. كان النظام يخلق لاعبين «موهوبين» من تواريخ الميلاد. غيّر رامي النادي: أصبحت المجموعات حسب العمر بالأشهر لا بالسنوات. بعد عشر سنوات، عُرف النادي بأنه يجد لاعبين في كل مكان. قال رامي: «الموهبة لا تُولد فقط. إنها تُبنى أيضاً، وأحياناً تُبنى بالخطأ».',
              'لاحظ: was given (مجهول مع مفعولين)، had been made، had been born، is given، is chosen، is heard، has been trained، had been creating (تام ومستمر ومضارع مجهول)، were made، was known (ماضٍ مجهول).',
            ])
          ],
          examples: [
            E('A coach was given a strange list.', 'أُعطي مدرب قائمة غريبة.', 'مجهول من give + مفعولين'),
            E('Many of the best players had been born in January.', 'كثير من أفضل اللاعبين كانوا قد وُلدوا في يناير.', 'had been + p.p.'),
            E('More training is given to the bigger child.', 'يُمنح الطفل الأكبر تدريباً أكثر.', 'مضارع مجهول'),
            E('Groups were made by age in months.', 'صُنعت المجموعات حسب العمر بالأشهر.', 'were + p.p.'),
            E('The club is known for finding players everywhere.', 'عُرف النادي بأنه يجد لاعبين في كل مكان.', 'is known = يُعرف')
          ],
          pron: [
            P('coach', '/koʊtʃ/', 'كوتش', 'النهاية /oʊtʃ/'),
            P('birthday', '/ˈbɜːrθdeɪ/', 'بِرث-دَيْ', 'النبر على الأول'),
            P('youth', '/juːθ/', 'يوث', 'النهاية /θ/'),
            P('talent', '/ˈtælənt/', 'تا-لِنت', 'النبر على الأول'),
            P('coincidence', '/koʊˈɪnsɪdəns/', 'كو-إن-سِ-دَنس', 'النبر على الثاني'),
            P('group', '/ɡruːp/', 'گروب', 'الحركة /uː/')
          ],
          vocab: [
            V('coach', 'مدرب', 'اسم', '/koʊtʃ/', 'A hockey coach named Rami read the list.', 'قرأ مدرب هوكي اسمه رامي القائمة.'),
            V('birthday', 'عيد ميلاد', 'اسم', '/ˈbɜːrθdeɪ/', 'The list showed the birthdays of the players.', 'أظهرت القائمة أعياد ميلاد اللاعبين.'),
            V('youth', 'ناشئين / شباب', 'اسم', '/juːθ/', 'In youth teams, children are grouped by year.', 'في فرق الناشئين، يُجمع الأطفال حسب السنة.'),
            V('talent', 'موهبة', 'اسم', '/ˈtælənt/', 'Talent is not only born; it is built.', 'الموهبة لا تُولد فقط؛ إنها تُبنى.'),
            V('coincidence', 'صدفة', 'اسم', '/koʊˈɪnsɪdəns/', 'This can\'t be a coincidence, he said.', 'قال إن هذه لا يمكن أن تكون صدفة.'),
            V('group', 'مجموعة / يجمع', 'اسم / فعل', '/ɡruːp/', 'Children are grouped by the calendar year.', 'يُجمع الأطفال حسب السنة الميلادية.'),
            V('train', 'يدرّب', 'فعل', '/treɪn/', 'He has been trained for years.', 'تدرّب سنوات.'),
            V('praise', 'مدح', 'اسم / فعل', '/preɪz/', 'More praise is heard by his parents.', 'يسمع والداه مدحاً أكثر.')
          ],
          grammar: [
            G('المبني للمجهول المتقدم', 'Advanced passives', [
              'مع النواقص: modal + be + p.p.: It can be explained. / It must have been made by the assistant. / More training should be given.',
              'التام والمستمر: has been given / had been born / was being trained: More training has been given to him. / The team was being trained.',
              'مفعولان: He was given a list. = A list was given to him. / She was told the truth. وغير شخصي: It is believed that... / He is said to be talented. وأخطاء: (خطأ) was gave → was given.'
            ], [
              E('The letter was sent yesterday.', 'أُرسلت الرسالة بالأمس.', 'ماضٍ بسيط مجهول'),
              E('He is said to be the best player.', 'يُقال إنه أفضل لاعب.', 'مجهول غير شخصي')
            ])
          ],
          mistakes: [
            M('Rami was gave a strange list.', 'Rami was given a strange list.', 'التصريف الثالث given.')
            ,
            M('More training has gave to him.', 'More training has been given to him.', 'has been + p.p.')
            ,
            M('He is believed that he is talented.', 'It is believed that he is talented.', 'الصيغة غير الشخصية: It is believed that (أو He is believed to be talented).')
            ,
            M('The children born in January are choosing more.', 'The children born in January are chosen more.', 'are + التصريف الثالث chosen.')
          ],
          dialogues: [
            DLG('رامي والمساعد', 'في غرفة الملابس بعد المباراة', [
              ['رامي', 'Where was this list made? Many of the best players were born in January.', 'أين أُعدّت هذه القائمة؟ كثير من أفضل اللاعبين وُلدوا في يناير.'],
              ['المساعد', 'It was made by me. I was given the birthdays, and I noticed the pattern.', 'أعدّتها أنا. أُعطيت أعياد الميلاد، ولاحظت النمط.'],
              ['رامي', 'So the bigger children are chosen for the better team?', 'إذن يُختار الأطفال الأكبر للفريق الأفضل؟'],
              ['المساعد', 'Yes. More training is given to them, and more praise is heard by their parents.', 'نعم. يُمنحون تدريباً أكثر، ويسمع والداهم مدحاً أكثر.'],
              ['رامي', 'Then the system has been creating talent from birth dates.', 'إذن النظام كان يخلق الموهبة من تواريخ الميلاد.'],
              ['المساعد', 'What should be done?', 'ماذا ينبغي أن يُفعل؟'],
              ['رامي', 'Groups must be made by age in months, not years.', 'يجب أن تُصنع المجموعات حسب العمر بالأشهر لا بالسنوات.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: Rami ____ a strange list.', ['was given', 'gave', 'was gave', 'has gave'], 0, 'مجهول: was + التصريف الثالث given.'),
            X.mcq('vocabulary', 'ما معنى «coincidence»؟', ['صدفة', 'موهبة', 'مدرب', 'قائمة'], 0, 'coincidence = مصادفة غير مقصودة.'),
            X.fill('grammar', 'أكمل بالشكل الصحيح (give):', 'More training ____ to the bigger child.', 'is given', 'مضارع مجهول: is + التصريف الثالث given.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['Many', 'players', 'had', 'been', 'born', 'in', 'January.'], 'had been + التصريف الثالث born.'),
            X.translate('ترجم إلى الإنجليزية: «يُقال إنه أفضل لاعب.»', 'He is said to be the best player.', 'المجهول غير الشخصي: is said to.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'The list had been made by the assistant, and it showed that many players had been born in January, so the system was giving more training to the bigger children.', ['كانت القائمة قد أُعدّت من المساعد، وأظهرت أن كثيراً من اللاعبين وُلدوا في يناير، فكان النظام يمنح الأطفال الأكبر تدريباً أكثر', 'أعدّ رامي القائمة بنفسه، وأظهرت أن اللاعبين الأصغر هم الأفضل دائماً', 'القائمة أُهملت لأن أعياد الميلاد لا علاقة لها بالرياضة', 'النظام كان يمنح التدريب الأقل للأطفال الأكبر، فاشتكى الآباء'], 0, 'had been made / had been born / was giving = مجهول ومعلوم متتابعان.')
            ,
            X.correct('صحّح الخطأ في الجملة التالية:', 'Rami was gave a strange list.', 'Rami was given a strange list.', 'was + التصريف الثالث given.')
            ,
            X.writing('اكتب ثلاث جمل بأخبار أو حقائق مستخدماً المبني للمجهول المتقدم (تام أو مع ناقص).', 14, ['been', 'was'], 'A new library has been opened in our town. The old school was being repaired last summer. It is believed that the new park will help children.'),
            X.speaking('انطق الجملة موضحاً المجهول:', 'The list had been made by the assistant, and more training is given to the bigger children.', 'أبرز had been made ثم is given.')
          ],
          homework: 'اكتب خمس جمل بالمبني للمجهول المتقدم (تام، مستمر، مع ناقص). ثم شاهد القصة الحادية والعشرين في C1 عند 94:30:15.'
        }),

        L('أفضل مصدر: المصادر بعد التفضيل والترتيب', 'The Best Source: Infinitives after superlatives and ordinals', {
          story: { n: 22, t: 341624, titleEn: 'The Best Source', titleAr: 'أفضل مصدر', book: 'The Airbnb Story', rule: 'Infinitives after superlatives and ordinals' },
          objectives: [
            'استخدام to + مصدر بعد الأسماء الموصولة بالتفضيل والترتيب (the first, the best, the only, the hardest).',
            'تكوين تراكيب مثل the first to arrive و the best way to learn.',
            'التمييز بين the first to do و the first who did.',
            'استخدام المصدر بعد superlative + noun (the most important thing to remember).'
          ],
          sections: [
            S('المصدر بعد التفضيل والترتيب: أول من، أفضل ما', [
              'بعد the first / the last / the only / the next + اسم (أو ضمير) نستخدم to + مصدر: She was the first to try the app. = كانت أول من جرّب التطبيق. / He was the last to leave. / She was the only one to answer. / The next person to speak was the founder.',
              'بعد التفضيل (the best / the worst / the hardest / the most important) + اسم نستخدم to + مصدر: The best source of ideas was the first customer. / The best way to improve is to listen. / The hardest thing to learn is patience. / It is the most important lesson to remember.',
              'يمكن أيضاً استخدام الجملة الموصولة: She was the first person who answered. لكن to + مصدر أكثر إيجازاً وطبيعية بعد first / only / best.',
              'أخطاء: (خطأ) the first who rented → the first to rent (أفضل) / (خطأ) the best way to improving → the best way to improve. / (خطأ) the hardest thing learning → the hardest thing to learn. / (خطأ) the only to answer → the only one to answer (نحتاج one).'
            ]),
            S('قصة قصيرة: أفضل مصدر', [
              'In the early days of a small company, the founders were the first to try their own product. They had no office and little money. The best source of ideas, they learned, was the first customer. One woman was the only one to answer their email, and she was also the last to leave the meeting. \"The best way to improve,\" she said, \"is to listen to the people who already use it.\" She was the first to rent a room through the app, and the most patient to explain her problems. The team changed the design. Later, a journalist asked the founder: \"What was the hardest thing to learn?\" He answered: \"The hardest thing to learn is that your idea is not the most important. The first user is the best teacher to have.\"',
              'في الأيام الأولى لشركة صغيرة، كان المؤسسون أول من جرّب منتجهم. لم يكن لديهم مكتب ولا مال كثير. تعلموا أن أفضل مصدر للأفكار هو أول زبون. امرأة واحدة كانت الوحيدة التي أجابت بريدهم الإلكتروني، وكانت أيضاً آخر من غادر الاجتماع. قالت: «أفضل طريقة للتحسين هي الاستماع إلى من يستخدمه بالفعل». كانت أول من استأجر غرفة عبر التطبيق، وأكثر من صبر لشرح مشكلاتها. غيّر الفريق التصميم. لاحقاً سأل صحفي المؤسس: «ما أصعب شيء تعلمته؟» أجاب: «أصعب شيء أن تتعلم أن فكرتك ليست الأهم. أول مستخدم هو أفضل معلم يمكن أن تملكه».',
              'لاحظ: the first to try / the only one to answer / the last to leave / the first to rent / the most patient to explain / the hardest thing to learn / the best teacher to have (مصدر بعد الترتيب والتفضيل).',
            ])
          ],
          examples: [
            E('The founders were the first to try their own product.', 'كان المؤسسون أول من جرّب منتجهم.', 'the first + to + مصدر'),
            E('The best source of ideas was the first customer.', 'أفضل مصدر للأفكار كان أول زبون.', 'the best + اسم + to...'),
            E('She was the only one to answer their email.', 'كانت الوحيدة التي أجابت بريدهم.', 'the only one + to + مصدر'),
            E('She was the last to leave the meeting.', 'كانت آخر من غادر الاجتماع.', 'the last + to + مصدر'),
            E('The hardest thing to learn is patience.', 'أصعب شيء يمكن تعلمه هو الصبر.', 'the hardest thing + to + مصدر'),
            E('The best way to improve is to listen.', 'أفضل طريقة للتحسين هي الاستماع.', 'the best way + to + مصدر')
          ],
          pron: [
            P('founder', '/ˈfaʊndər/', 'فاون-دَر', 'النبر على الأول'),
            P('customer', '/ˈkʌstəmər/', 'كَستَ-مَر', 'النبر على الأول'),
            P('source', '/sɔːrs/', 'سورس', 'النهاية /ɔːrs/'),
            P('improve', '/ɪmˈpruːv/', 'إم-پروڤ', 'النبر على الثاني'),
            P('design', '/dɪˈzaɪn/', 'دِ-زاين', 'النبر على الثاني'),
            P('hardest', '/ˈhɑːrdɪst/', 'هار-دِست', 'النبر على الأول')
          ],
          vocab: [
            V('founder', 'مؤسِّس', 'اسم', '/ˈfaʊndər/', 'The founders were the first to try the product.', 'كان المؤسسون أول من جرّب المنتج.'),
            V('customer', 'زبون', 'اسم', '/ˈkʌstəmər/', 'The best source was the first customer.', 'كان أفضل مصدر هو أول زبون.'),
            V('source', 'مصدر', 'اسم', '/sɔːrs/', 'The best source of ideas was the user.', 'أفضل مصدر للأفكار كان المستخدم.'),
            V('improve', 'يحسّن', 'فعل', '/ɪmˈpruːv/', 'The best way to improve is to listen.', 'أفضل طريقة للتحسين هي الاستماع.'),
            V('design', 'تصميم / يصمم', 'اسم / فعل', '/dɪˈzaɪn/', 'The team changed the design.', 'غيّر الفريق التصميم.'),
            V('hardest', 'الأصعب', 'صفة (تفضيل)', '/ˈhɑːrdɪst/', 'What was the hardest thing to learn?', 'ما أصعب شيء تعلمته؟'),
            V('patient', 'صبور', 'صفة', '/ˈpeɪʃnt/', 'She was the most patient to explain.', 'كانت أكثر من صبر لشرح المشكلات.'),
            V('rent', 'يستأجر', 'فعل', '/rent/', 'She was the first to rent a room through the app.', 'كانت أول من استأجر غرفة عبر التطبيق.')
          ],
          grammar: [
            G('المصادر بعد التفضيل والترتيب', 'Infinitives after superlatives and ordinals', [
              'the first / the last / the only / the next + (one) + to + مصدر: She was the first to rent. / He was the last to leave. / She was the only one to answer.',
              'the best / the hardest / the most important + اسم + to + مصدر: The best way to learn is to teach. / The hardest thing to do is to wait. / It is the most important lesson to remember.',
              'بديل: جملة موصولة (the first person who rented)، لكن to + مصدر أكثر إيجازاً بعد first / only / best. وأخطاء: (خطأ) the best way to improving → to improve. / (خطأ) the hardest thing learning → to learn.'
            ], [
              E('She was the first to answer the question.', 'كانت أول من أجاب عن السؤال.', 'the first + to + مصدر'),
              E('This is the best book to read about it.', 'هذا أفضل كتاب لقراءته عن الموضوع.', 'the best + اسم + to + مصدر')
            ])
          ],
          mistakes: [
            M('She was the first who rented a room.', 'She was the first to rent a room.', 'بعد first نستخدم to + مصدر (وإن صحت who، لكن to أكثر إيجازاً).')
            ,
            M('The best way to improving is to listen.', 'The best way to improve is to listen.', 'the best way + to + مصدر.')
            ,
            M('He was the only to answer.', 'He was the only one to answer.', 'نحتاج one بعد the only.')
            ,
            M('The hardest thing learning is patience.', 'The hardest thing to learn is patience.', 'the hardest thing + to + مصدر.')
          ],
          dialogues: [
            DLG('المؤسس والصحفي', 'بعد نجاح التطبيق', [
              ['الصحفي', 'Who was the first to use your app?', 'من كان أول من استخدم تطبيقكم؟'],
              ['المؤسس', 'A woman was the first to rent a room through it. She was also the only one to answer our first email.', 'امرأة كانت أول من استأجرت غرفة عبره. وكانت أيضاً الوحيدة التي أجابت بريدنا الأول.'],
              ['الصحفي', 'And what was the hardest thing to learn?', 'وما كان أصعب شيء تعلمته؟'],
              ['المؤسس', 'The hardest thing to learn was that our idea was not the most important. The first user was the best teacher to have.', 'أصعب شيء تعلمته أن فكرتنا لم تكن الأهم. أول مستخدم كان أفضل معلم يمكن أن نملكه.'],
              ['الصحفي', 'What is the best way to improve, in your opinion?', 'ما أفضل طريقة للتحسين في رأيك؟'],
              ['المؤسس', 'The best way to improve is to listen. It is the most important lesson to remember.', 'أفضل طريقة للتحسين هي الاستماع. إنه أهم درس يمكن تذكره.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: She was the first ____ a room through the app.', ['to rent', 'renting', 'who rent', 'rented'], 0, 'the first + to + مصدر.'),
            X.mcq('vocabulary', 'ما معنى «source»؟', ['مصدر', 'زبون', 'تصميم', 'مؤسس'], 0, 'source = المكان الذي يأتي منه الشيء.'),
            X.fill('grammar', 'أكمل بالفعل (learn) بعد التفضيل:', 'The hardest thing ____ is patience.', 'to learn', 'the hardest thing + to + مصدر.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['The', 'best', 'way', 'to', 'improve', 'is', 'to', 'listen.'], 'the best way + to + مصدر.'),
            X.translate('ترجم إلى الإنجليزية: «كانت آخر من غادر الاجتماع.»', 'She was the last to leave the meeting.', 'the last + to + مصدر.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'The first customer was the best source of ideas, and she was the only one to answer the email, so the team listened to her.', ['كان أول زبون أفضل مصدر للأفكار، وكانت الوحيدة التي أجابت البريد، فاستمع الفريق إليها', 'كان المؤسسون أفضل مصدر للأفكار، ولم يجب أحد على بريدهم', 'أول زبون رفض التطبيق، لذلك توقف الفريق عن العمل', 'الزبونة الوحيدة التي أجابت كانت آخر من غادر، ولم يستمع إليها أحد'], 0, 'the best source / the only one to answer = مصدر بعد التفضيل والترتيب.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'The best way to improving is to listen.', 'The best way to improve is to listen.', 'the best way + to + مصدر.')
            ,
            X.writing('اكتب ثلاث جمل عن أشخاص أو أشياء في حياتك مستخدماً the first / the best / the most important + to + مصدر.', 14, ['first', 'best'], 'My mother was the first to believe in me. The best way to learn a language is to practise every day. The most important thing to remember is to be patient.', 'الترتيب/التفضيل + to + مصدر.')
            ,
            X.speaking('انطق الجملة موضحاً المصادر:', 'She was the first to try it, the only one to answer, and the best source to have.', 'أبرز to try ثم to answer ثم to have.')
          ],
          homework: 'اكتب خمس جمل مستخدماً المصادر بعد التفضيل والترتيب (the first to / the best way to / the hardest thing to). ثم شاهد القصة الثانية والعشرين في C1 عند 94:53:44.'
        }),

        L('يوم العطلة: wish / if only + would', 'The Day Off: Wish / if only + would', {
          story: { n: 23, t: 343092, titleEn: 'The Day Off', titleAr: 'يوم العطلة', book: 'Deep Work', rule: 'Wish / if only + would' },
          objectives: [
            'استخدام wish + would + مصدر للتعبير عن الرغبة في تغيّر شيء أو توقف سلوك مزعج.',
            'استخدام if only + would للتأكيد العاطفي.',
            'معرفة أن wish + would لا تُستخدم عن النفس (بل wish + الماضي).',
            'استخدام wish + could و wish + had + التصريف الثالث في سياق واحد.'
          ],
          sections: [
            S('wish / if only + would: أتمنى لو يتغير هذا', [
              'wish + would + مصدر = أتمنى أن يتغير شيء أو يتوقف شيء أو يفعل شخص آخر شيئاً. نستخدمها غالباً عن سلوك متكرر مزعج أو عن أشياء لا نسيطر عليها: I wish the phone would stop. = أتمنى لو يتوقف الهاتف. / I wish people would not interrupt me. / If only the noise would end!',
              'لا نستخدم wish + would عن أنفسنا: (خطأ) I wish I would study more → I wish I studied more (or I wish I could study more). لكن يمكن: I wish I would stop worrying (نادر..). القاعدة العملية: about yourself → past simple / could / had.',
              'wish + could = أمنية في القدرة: I wish I could help. wish + had + التصريف الثالث = ندم على الماضي: I wish I had protected my attention earlier. wish + الماضي البسيط = تمنٍّ في الحاضر: I wish I had more time.',
              'الفرق بين hope و wish: hope + مضارع/مستقبل للأشياء الممكنة: I hope the noise stops. wish + would لتغيير شيء مزعج: I wish the noise would stop. ولا نستخدم wish + will: (خطأ) I wish the phone will stop → would stop.'
            ]),
            S('قصة قصيرة: يوم العطلة', [
              'Nabil worked in a busy office, and he could not focus. His phone rang every minute. \"I wish the phone would stop,\" he said. \"I wish people would not interrupt me.\" His manager smiled: \"I wish I could help, but today is a special day. You have a day off tomorrow.\" Nabil was surprised. On his day off, he turned off his phone and went to a quiet library. He read for six hours without stopping. \"I wish I had done this years ago,\" he said. He finished a big project in one day. On Monday, he told his manager: \"I wish you would give me one quiet hour every morning.\" The manager agreed. Nabil stopped answering every message, and his work improved. \"I used to wish for more time,\" he said. \"Now I wish I had protected my attention earlier.\"',
              'كان نبيل يعمل في مكتب مزدحم، ولم يكن يستطيع التركيز. كان هاتفه يرن كل دقيقة. قال: «أتمنى لو يتوقف الهاتف. أتمنى لو لا يقاطعني الناس». ابتسم مديره: «أتمنى لو أستطيع المساعدة، لكن اليوم يوم خاص. لديك عطلة غداً». فوجئ نبيل. في يوم عطلته، أطفأ هاتفه وذهب إلى مكتبة هادئة. قرأ ست ساعات دون توقف. قال: «أتمنى لو فعلت هذا قبل سنوات». أنهى مشروعاً كبيراً في يوم واحد. في يوم الاثنين، قال لمديره: «أتمنى لو تعطيني ساعة هادئة كل صباح». وافق المدير. توقف نبيل عن الرد على كل رسالة، وتحسن عمله. قال: «كنت أتمنى وقتاً أكثر. الآن أتمنى لو كنت حميت انتباهي أبكر».',
              'لاحظ: I wish the phone would stop / I wish people would not interrupt (wish + would لتغيير سلوك مزعج)، I wish I could help (could)، I wish I had done this years ago / I wish I had protected my attention (ندم على الماضي)، I wish you would give me one quiet hour (wish + would لشخص آخر).',
            ])
          ],
          examples: [
            E('I wish the phone would stop.', 'أتمنى لو يتوقف الهاتف.', 'wish + would لتغيير شيء مزعج'),
            E('I wish people would not interrupt me.', 'أتمنى لو لا يقاطعني الناس.', 'wish + would not'),
            E('I wish I could help.', 'أتمنى لو أستطيع المساعدة.', 'wish + could'),
            E('I wish you would give me one quiet hour.', 'أتمنى لو تعطيني ساعة هادئة.', 'wish + would لشخص آخر'),
            E('I wish I had protected my attention earlier.', 'أتمنى لو كنت حميت انتباهي أبكر.', 'wish + had + p.p. = ندم')
          ],
          pron: [
            P('interrupt', '/ˌɪntəˈrʌpt/', 'إن-تَ-رَپت', 'النبر على الثالث'),
            P('focus', '/ˈfoʊkəs/', 'فو-كِس', 'النبر على الأول'),
            P('quiet', '/ˈkwaɪət/', 'كواي-أَت', 'النبر على الأول'),
            P('attention', '/əˈtenʃn/', 'أَ-تِن-شِن', 'النبر على الثاني'),
            P('project', 'اسم: /ˈprɑːdʒekt/', 'پرا-جِكت', 'اسم: النبر على الأول'),
            P('library', '/ˈlaɪbreri/', 'لاي-برِ-ري', 'النبر على الأول')
          ],
          vocab: [
            V('interrupt', 'يقاطع', 'فعل', '/ˌɪntəˈrʌpt/', 'I wish people would not interrupt me.', 'أتمنى لو لا يقاطعني الناس.'),
            V('focus', 'يركّز / تركيز', 'فعل / اسم', '/ˈfoʊkəs/', 'He could not focus in the busy office.', 'لم يستطع التركيز في المكتب المزدحم.'),
            V('quiet', 'هادئ', 'صفة', '/ˈkwaɪət/', 'He went to a quiet library.', 'ذهب إلى مكتبة هادئة.'),
            V('attention', 'انتباه', 'اسم', '/əˈtenʃn/', 'I wish I had protected my attention earlier.', 'أتمنى لو كنت حميت انتباهي أبكر.'),
            V('project', 'مشروع', 'اسم', '/ˈprɑːdʒekt/', 'He finished a big project in one day.', 'أنهى مشروعاً كبيراً في يوم واحد.'),
            V('library', 'مكتبة', 'اسم', '/ˈlaɪbreri/', 'The library was quiet.', 'كانت المكتبة هادئة.'),
            V('protect', 'يحمي', 'فعل', '/prəˈtekt/', 'He learned to protect his time.', 'تعلم حماية وقته.'),
            V('ring', 'يرن', 'فعل', '/rɪŋ/', 'His phone rang every minute.', 'كان هاتفه يرن كل دقيقة.')
          ],
          grammar: [
            G('wish / if only + would', 'Wish / if only + would', [
              'wish + would + مصدر = أتمنى أن يتغير شيء أو يتوقف سلوك مزعج: I wish the phone would stop. / I wish people would not interrupt me. / If only the noise would end!',
              'لا تُستخدم عن النفس: (خطأ) I wish I would study more → I wish I studied more / I wish I could study more. وعن الأشياء المزعجة أو الأشخاص الآخرين: I wish you would give me one hour.',
              'الفرق: hope + مضارع/مستقبل للممكن (I hope it stops)، wish + الماضي للحاضر (I wish I had time)، wish + had + p.p. للندم (I wish I had done it). ولا will بعد wish: (خطأ) I wish it will stop → I wish it would stop.'
            ], [
              E('I wish it would stop raining.', 'أتمنى لو يتوقف المطر.', 'wish + would للطقس المزعج'),
              E('If only I had more time!', 'ليت لديّ وقتاً أكثر!', 'if only + الماضي البسيط')
            ])
          ],
          mistakes: [
            M('I wish I would study more.', 'I wish I studied more.', 'لا wish + would عن أنفسنا؛ نستخدم الماضي البسيط.')
            ,
            M('I wish the phone will stop.', 'I wish the phone would stop.', 'لا will بعد wish.')
            ,
            M('I wish I can concentrate.', 'I wish I could concentrate.', 'can → could.')
            ,
            M('I wish people stop talking.', 'I wish people would stop talking.', 'لتغيير سلوك الآخرين: wish + would + مصدر.')
          ],
          dialogues: [
            DLG('نبيل ومديره', 'في المكتب', [
              ['نبيل', 'I wish the phone would stop. I wish people would not interrupt me.', 'أتمنى لو يتوقف الهاتف. أتمنى لو لا يقاطعني الناس.'],
              ['المدير', 'I can see it. I wish I could help right now, but you have a day off tomorrow.', 'أرى ذلك. أتمنى لو أستطيع المساعدة الآن، لكن لديك عطلة غداً.'],
              ['نبيل', 'Really? I wish I had taken one earlier.', 'حقاً؟ أتمنى لو أخذت واحدة أبكر.'],
              ['المدير', 'Take the day off. If only everyone would protect their quiet hours!', 'خذ اليوم. ليت الجميع يحمون ساعاتهم الهادئة!'],
              ['نبيل', 'I will turn off my phone. I wish I had done this years ago.', 'سأطفئ هاتفي. أتمنى لو فعلت هذا قبل سنوات.'],
              ['المدير', 'And on Monday, tell me what changed.', 'وفي يوم الاثنين، أخبرني ما الذي تغيّر.'],
              ['نبيل', 'I wish you would give me one quiet hour every morning!', 'أتمنى لو تعطيني ساعة هادئة كل صباح!']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: I wish the phone ____ stop ringing.', ['would', 'will', 'can', 'did'], 0, 'لتغيير شيء مزعج: wish + would.')
            ,
            X.mcq('vocabulary', 'ما معنى «interrupt»؟', ['يقاطع', 'يركّز', 'يحمي', 'يرن'], 0, 'interrupt = يقطع كلام شخص أو عمله.'),
            X.fill('grammar', 'أكمل بالشكل الصحيح (can):', 'I wish I ____ help you now.', 'could', 'can → could بعد wish.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['I', 'wish', 'people', 'would', 'not', 'interrupt', 'me.'], 'wish + would not + مصدر.'),
            X.translate('ترجم إلى الإنجليزية: «أتمنى لو كنت حميت انتباهي أبكر.»', 'I wish I had protected my attention earlier.', 'wish + had + p.p. للندم.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'I wish the phone would stop, and I wish I had protected my attention earlier, because I could not focus.', ['أتمنى لو يتوقف الهاتف، وأتمنى لو كنت حميت انتباهي أبكر، لأنني لم أستطع التركيز', 'أتمنى لو يرن الهاتف أكثر، لأنني أحب المقاطعات', 'حميت انتباهي منذ البداية، لذلك لم أرغب في أي تغيير', 'توقفت عن العمل نهائياً لأنني لا أستطيع التركيز أبداً'], 0, 'wish + would / wish + had + p.p. / could not focus.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'I wish I can concentrate.', 'I wish I could concentrate.', 'can → could بعد wish.'),
            X.writing('اكتب ثلاث جمل عن أشياء تتمنى تغييرها في بيتك أو مدرستك مستخدماً wish / if only + would.', 14, ['wish', 'only'], 'I wish my classroom would be quieter in the afternoon. If only the school would open the library earlier! I wish my brother would stop playing loud music at night.', 'wish + would + مصدر.'),
            X.speaking('انطق الجملة موضحاً التمني:', 'I wish the phone would stop, and I wish I had protected my attention earlier.', 'أبرز would stop ثم had protected.')
          ],
          homework: 'اكتب خمس جمل بأمنيات مستخدماً wish / if only + would و could و had + p.p. ثم شاهد القصة الثالثة والعشرين في C1 عند 95:18:12.'
        }),

        L('الكومة المختلطة: ظروف التعليق', 'The Mixed Pile: Comment adverbs', {
          story: { n: 24, t: 344589, titleEn: 'The Mixed Pile', titleAr: 'الكومة المختلطة', book: 'How We Learn', rule: 'Comment adverbs' },
          objectives: [
            'استخدام ظروف التعليق (Comment adverbs) للتعبير عن رأي المتحدث في الجملة كلها.',
            'التمييز بين ظرف التعليق (Obviously) وظرف الطريقة (clearly).',
            'استخدام fortunately / surprisingly / honestly / hopefully / apparently بشكل صحيح.',
            'ضبط موضع ظرف التعليق والترقيم بعده.'
          ],
          sections: [
            S('ظروف التعليق: رأي المتحدث في الجملة كلها', [
              'ظرف التعليق (Comment adverb) يعلّق على الجملة كلها لا على الفعل: Fortunately, the exam was easy. = لحسن الحظ، كان الامتحان سهلاً. / Surprisingly, nobody noticed. / Honestly, I do not know. / Obviously, he was tired. / Apparently, the brain likes variety. ويوضع غالباً في البداية مع فاصلة، أو في الوسط بين فاصلتين.',
              'الفرق عن ظرف الطريقة: He explained clearly = شرح بطريقة واضحة (يصف الفعل). Clearly, he was tired = من الواضح أنه كان متعباً (يعلّق على الجملة). / She sang beautifully (طريقة) / Surprisingly, she sang (تعليق على الحدث).',
              'أمثلة شائعة: fortunately / unfortunately (لحسن الحظ / للأسف)، luckily (بالحظ)، surprisingly (بشكل مفاجئ)، obviously (بشكل واضح)، honestly (بصراحة)، hopefully (آمل أن)، apparently (على ما يبدو)، interestingly (من المثير)، sadly (بأسف)، personally (شخصياً).',
              'أخطاء: (خطأ) Obviously he was tired (في الكتابة الرسمية بلا فاصلة) → Obviously, he was tired. (خطأ) He explained the problem obviously → clearly. (خطأ) Luckily, I didn\'t studied → Luckily, I didn\'t study.'
            ]),
            S('قصة قصيرة: الكومة المختلطة', [
              'Huda was preparing for her exam with a pile of mixed cards. Each card had one idea, and the ideas were from many subjects. \"Obviously, it is better to study one subject at a time,\" she thought. But her teacher said: \"Interestingly, the mixed pile often works better.\" Huda tried it. Surprisingly, she remembered more after the mixed study than after hours of one subject. \"Apparently, the brain likes variety,\" her teacher explained. \"Fortunately, you don\'t need to organize everything perfectly.\" Honestly, Huda was happy. Personally, she still liked lists, but now she mixed her cards every day. Sadly, one card was missing: her friend had borrowed it. Luckily, she remembered the idea anyway. Hopefully, she told herself, the missing card will return before the exam.',
              'كانت هدى تستعد لامتحانها بكومة بطاقات مختلطة. كل بطاقة تحمل فكرة واحدة، والأفكار من مواد كثيرة. فكرت: «من الواضح أنه أفضل أن أدرس مادة واحدة في وقت واحد». لكن معلمتها قالت: «من المثير للاهتمام أن الكومة المختلطة غالباً تعمل أفضل». جرّبت هدى ذلك. بشكل مفاجئ، تذكرت أكثر بعد الدراسة المختلطة مما بعد ساعات من مادة واحدة. شرحت معلمتها: «على ما يبدو، الدماغ يحب التنويع». «لحسن الحظ، لا تحتاجين إلى تنظيم كل شيء بشكل مثالي». بصراحة، كانت هدى سعيدة. شخصياً، ما زالت تحب القوائم، لكنها الآن تخلط بطاقاتها كل يوم. بأسف، كانت هناك بطاقة مفقودة: صديقتها استعارتها. لحسن الحظ، تذكرت الفكرة رغم ذلك. آملت، كما قالت لنفسها، أن تعود البطاقة قبل الامتحان.',
              'لاحظ: Obviously، Interestingly، Surprisingly، Apparently، Fortunately، Honestly، Personally، Sadly، Luckily، Hopefully (ظروف تعليق في بداية الجمل مع فاصلة).',
            ])
          ],
          examples: [
            E('Obviously, it is better to study one subject at a time.', 'من الواضح أنه أفضل أن تدرس مادة واحدة في وقت واحد.', 'تعليق على الجملة كلها'),
            E('Interestingly, the mixed pile often works better.', 'من المثير للاهتمام أن الكومة المختلطة غالباً تعمل أفضل.', 'تعليق على الحدث'),
            E('Surprisingly, she remembered more.', 'بشكل مفاجئ، تذكرت أكثر.', 'تعليق'),
            E('Fortunately, you don\'t need to organize everything perfectly.', 'لحسن الحظ، لا تحتاج إلى تنظيم كل شيء بشكل مثالي.', 'تعليق'),
            E('Honestly, Huda was happy.', 'بصراحة، كانت هدى سعيدة.', 'تعليق'),
            E('Hopefully, the missing card will return before the exam.', 'آمل أن تعود البطاقة المفقودة قبل الامتحان.', 'تعليق على المستقبل')
          ],
          pron: [
            P('obviously', '/ˈɑːbviəsli/', 'آب-ڤي-أَس-لي', 'النبر على الأول'),
            P('surprisingly', '/sərˈpraɪzɪŋli/', 'سَر-پراي-زينگ-لي', 'النبر على الثاني'),
            P('fortunately', '/ˈfɔːrtʃənətli/', 'فور-تشَ-نَت-لي', 'النبر على الأول'),
            P('honestly', '/ˈɑːnɪstli/', 'آ-نِست-لي', 'النبر على الأول'),
            P('hopefully', '/ˈhoʊpfəli/', 'هوپ-فَ-لي', 'النبر على الأول'),
            P('apparently', '/əˈpærəntli/', 'أَ-پا-رَنت-لي', 'النبر على الثاني')
          ],
          vocab: [
            V('obviously', 'من الواضح', 'ظرف تعليق', '/ˈɑːbviəsli/', 'Obviously, one subject at a time seems easier.', 'من الواضح أن مادة واحدة في الوقت الواحد تبدو أسهل.'),
            V('surprisingly', 'بشكل مفاجئ', 'ظرف تعليق', '/sərˈpraɪzɪŋli/', 'Surprisingly, she remembered more.', 'بشكل مفاجئ، تذكرت أكثر.'),
            V('fortunately', 'لحسن الحظ', 'ظرف تعليق', '/ˈfɔːrtʃənətli/', 'Fortunately, you don\'t need perfect organization.', 'لحسن الحظ، لا تحتاج إلى تنظيم مثالي.'),
            V('honestly', 'بصراحة', 'ظرف تعليق', '/ˈɑːnɪstli/', 'Honestly, Huda was happy.', 'بصراحة، كانت هدى سعيدة.'),
            V('hopefully', 'آمل أن', 'ظرف تعليق', '/ˈhoʊpfəli/', 'Hopefully, the card will return.', 'آمل أن تعود البطاقة.'),
            V('apparently', 'على ما يبدو', 'ظرف تعليق', '/əˈpærəntli/', 'Apparently, the brain likes variety.', 'على ما يبدو، الدماغ يحب التنويع.'),
            V('variety', 'تنويع / تنوع', 'اسم', '/vəˈraɪəti/', 'The brain likes variety.', 'الدماغ يحب التنويع.'),
            V('remember', 'يتذكر', 'فعل', '/rɪˈmembər/', 'She remembered more with mixed cards.', 'تذكرت أكثر بالبطاقات المختلطة.')
          ],
          grammar: [
            G('ظروف التعليق', 'Comment adverbs', [
              'تعلّق على الجملة كلها لا على الفعل: Fortunately, the exam was easy. / Obviously, he was tired. / Honestly, I do not know. / Hopefully, it will return.',
              'الموضع: غالباً أول الجملة + فاصلة، أو بين فاصلتين في الوسط: He was, surprisingly, the last to leave.',
              'الفرق عن ظرف الطريقة: He explained clearly (طريقة) / Clearly, he was tired (تعليق). وأخطاء: (خطأ) Obviously he was tired → Obviously, he was tired. / (خطأ) He explained the problem obviously → clearly.'
            ], [
              E('Unfortunately, it started to rain.', 'للأسف، بدأ المطر.', 'تعليق على الجملة'),
              E('She answered the question correctly.', 'أجابت عن السؤال بشكل صحيح.', 'ظرف طريقة')
            ])
          ],
          mistakes: [
            M('Obviously he was tired, so he stopped.', 'Obviously, he was tired, so he stopped.', 'فاصلة بعد ظرف التعليق في البداية.')
            ,
            M('He explained the problem obviously.', 'He explained the problem clearly.', 'هذا ظرف طريقة لا تعليق.')
            ,
            M('Luckily, I didn\'t studied.', 'Luckily, I didn\'t study.', 'بعد didn\'t مصدر.')
            ,
            M('Surprisingly, she remembers more.', 'Surprisingly, she remembered more.', 'اتساق الزمن في القصة الماضية.')
          ],
          dialogues: [
            DLG('هدى ومعلمتها', 'بعد أسبوع من الدراسة المختلطة', [
              ['هدى', 'Obviously, one subject at a time is easier. Why do mixed cards work better?', 'من الواضح أن مادة واحدة أسهل. لماذا تعمل البطاقات المختلطة أفضل؟'],
              ['المعلمة', 'Interestingly, the brain likes variety. Surprisingly, mixing helps memory.', 'من المثير أن الدماغ يحب التنويع. وبشكل مفاجئ، الخلط يساعد الذاكرة.'],
              ['هدى', 'Honestly, I did not believe it at first.', 'بصراحة، لم أصدق ذلك في البداية.'],
              ['المعلمة', 'Fortunately, you tried it. Apparently, your results improved.', 'لحسن الحظ، جرّبتِه. وعلى ما يبدو، تحسنت نتائجك.'],
              ['هدى', 'Personally, I still like lists. But luckily, I can use both.', 'شخصياً، ما زلت أحب القوائم. لكن لحسن الحظ، أستطيع استخدام الاثنين.'],
              ['المعلمة', 'Hopefully, you will remember this before the exam.', 'آمل أن تتذكري هذا قبل الامتحان.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل بظرف تعليق مناسب: ____, it is better to mix the subjects.', ['Interestingly', 'Interested', 'Interest', 'Interesting'], 0, 'ظرف التعليق: Interestingly، مع فاصلة.'),
            X.mcq('vocabulary', 'ما معنى «apparently»؟', ['على ما يبدو', 'بشكل مفاجئ', 'لحسن الحظ', 'بصراحة'], 0, 'apparently = كما يظهر أو كما يبدو.'),
            X.fill('grammar', 'أكمل بالظرف المناسب (حظ):', '____, she remembered the idea anyway.', 'Luckily', 'لحسن الحظ: Luckily، مع فاصلة.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['Surprisingly,', 'she', 'remembered', 'more', 'after', 'the', 'mixed', 'study.'], 'ظرف تعليق + جملة كاملة.'),
            X.translate('ترجم إلى الإنجليزية: «بصراحة، لم أصدق ذلك في البداية.»', 'Honestly, I did not believe it at first.', 'ظرف تعليق + فاصلة.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Obviously, one subject seems easier; interestingly, mixed cards work better; and fortunately, the brain likes variety.', ['من الواضح أن مادة واحدة تبدو أسهل؛ من المثير أن البطاقات المختلطة تعمل أفضل؛ ولحسن الحظ، الدماغ يحب التنويع', 'من الواضح أن البطاقات المختلطة سيئة؛ من المثير أن الدماغ لا يحب التنويع؛ ولحسن الحظ، توقفنا عن الدراسة', 'لحسن الحظ، مادة واحدة تعمل أفضل دائماً؛ والدماغ لا يحب التنويع أبداً', 'بصراحة، لم نتعلم شيئاً؛ البطاقات المختلطة لم تغيّر شيئاً'], 0, 'Obviously / Interestingly / Fortunately = ظروف تعليق.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'Luckily, I didn\'t studied.', 'Luckily, I didn\'t study.', 'بعد didn\'t مصدر.')
            ,
            X.writing('اكتب ثلاث جمل تصف تجربة دراسية مستخدماً ظروف تعليق مختلفة.', 12, ['obviously', 'surprisingly'], 'Obviously, I was tired after school. Surprisingly, I remembered more after a short nap. Fortunately, my friend helped me with the hard part.', 'ظرف تعليق + فاصلة + جملة.'),
            X.speaking('انطق الجملة موضحاً التعليق:', 'Interestingly, the mixed pile works better, and fortunately, the brain likes variety.', 'توقف توقفاً قصيراً بعد كل ظرف تعليق.')
          ],
          homework: 'اكتب خمس جمل عن تجارب دراسية مستخدماً ظروف تعليق متنوعة. ثم شاهد القصة الرابعة والعشرين في C1 عند 95:43:09.'
        }),

        L('الثالثة صباحاً: أزمنة السرد لتأثير أدبي', 'Three in the Morning: Narrative tenses for effect', {
          story: { n: 25, t: 346279, titleEn: 'Three in the Morning', titleAr: 'الثالثة صباحاً', book: 'Why We Sleep', rule: 'Narrative tenses for effect' },
          objectives: [
            'الجمع بين الماضي البسيط والماضي المستمر لبناء الخلفية والحدث.',
            'استخدام الماضي التام والماضي التام المستمر لشرح ما سبق.',
            'استخدام الجمل القصيرة لبناء التوتر.',
            'إدراك أن قلة النوم تُضخّم الخوف وتشوّه الحكم.'
          ],
          sections: [
            S('أزمنة السرد: الخلفية، الأسبق، والحدث', [
              'الماضي المستمر (was/were + -ing) للخلفية والجو: The city was sleeping. / His heart was beating fast. / Omar was staring at the screen.',
              'الماضي التام (had + p.p.) لما سبق الحدث: He had not slept for two nights. / He thought he had imagined it. والماضي التام المستمر (had been + -ing) للمدة قبل ذلك: Omar had been working for hours.',
              'الماضي البسيط (opened, heard, stopped, laughed) للأحداث الرئيسية المتتابعة: He stopped. He listened. Nothing. He opened the door.',
              'التأثير: الجمل القصيرة تخلق توتراً، والجمل الطويلة بالمستمر تخلق جواً هادئاً. والتناوب بينهما مهم. وتذكّر: بعد when + حدث ماضٍ بسيط يمكن أن يأتي المستمر للخلفية: He was staring when he heard a sound. وأخطاء: (خطأ) He was stare → was staring. (خطأ) He had not sleep → had not slept.'
            ]),
            S('قصة قصيرة: الثالثة صباحاً', [
              'At three in the morning, the city was sleeping. Omar had been working for hours, and his eyes had begun to close. He had not slept for two nights. He was staring at the screen when he heard a small sound. He stopped. He listened. Nothing. He thought he had imagined it. Then the sound came again, from the kitchen. He stood up slowly. His heart was beating fast. He had never been afraid in his own home before. He opened the door. His cat was sitting on the table, looking at him. She had knocked a cup to the floor. Omar laughed. He had been fearing a thief, but the thief was a small animal with soft feet. He gave the cat some food, turned off the computer, and went to bed. The lesson was simple: at three in the morning, the tired mind creates monsters.',
              'في الثالثة صباحاً، كانت المدينة نائمة. كان عمر قد عمل لساعات، وبدأت عيناه تنغلقان. لم يكن قد نام لليلتين. كان يحدّق في الشاشة عندما سمع صوتاً صغيراً. توقف. استمع. لا شيء. ظن أنه تخيّله. ثم جاء الصوت مرة أخرى، من المطبخ. وقف ببطء. كان قلبه ينبض بسرعة. لم يكن قد خاف قط في بيته من قبل. فتح الباب. كانت قطته تجلس على الطاولة تنظر إليه. كانت قد أسقطت كوباً على الأرض. ضحك عمر. كان يخاف من لصّ، لكن اللص كان حيواناً صغيراً بأقدام ناعمة. أعطى القطة طعاماً، وأطفأ الحاسوب، وذهب إلى النوم. كان الدرس بسيطاً: في الثالثة صباحاً، يخلق العقل المتعب وحوشاً.',
              'لاحظ: was sleeping (خلفية)، had been working / had begun / had not slept / had imagined / had knocked / had been fearing / had never been (أسبق)، was staring / was beating / was sitting (خلفية مستمرة)، heard / stopped / listened / stood / opened / laughed / gave / turned / went (أحداث رئيسية).',
            ])
          ],
          examples: [
            E('The city was sleeping.', 'كانت المدينة نائمة.', 'خلفية بالماضي المستمر'),
            E('Omar had been working for hours.', 'كان عمر قد عمل لساعات.', 'مدة قبل ذلك: had been + -ing'),
            E('He had not slept for two nights.', 'لم يكن قد نام لليلتين.', 'حالة أسبق: had not + p.p.'),
            E('He was staring at the screen when he heard a sound.', 'كان يحدّق في الشاشة عندما سمع صوتاً.', 'حدث قطع الخلفية'),
            E('He thought he had imagined it.', 'ظن أنه تخيّله.', 'ماضٍ بسيط + ماضٍ تام'),
            E('His heart was beating fast.', 'كان قلبه ينبض بسرعة.', 'جو وتوتر')
          ],
          pron: [
            P('imagine', '/ɪˈmædʒɪn/', 'إ-ما-جِن', 'النبر على الثاني'),
            P('thief', '/θiːf/', 'ثيف', 'th غير مجهورة /θ/'),
            P('beat', '/biːt/', 'بيت', 'الحركة /iː/'),
            P('monster', '/ˈmɑːnstər/', 'مان-ستَر', 'النبر على الأول'),
            P('tired', '/ˈtaɪərd/', 'تاي-أَرد', 'النبر على الأول'),
            P('kitchen', '/ˈkɪtʃɪn/', 'كِ-تشِن', 'النبر على الأول')
          ],
          vocab: [
            V('imagine', 'يتخيل', 'فعل', '/ɪˈmædʒɪn/', 'He thought he had imagined it.', 'ظن أنه تخيّله.'),
            V('thief', 'لص', 'اسم', '/θiːf/', 'He had been fearing a thief.', 'كان يخاف من لصّ.'),
            V('beat', 'ينبض / يدق', 'فعل', '/biːt/', 'His heart was beating fast.', 'كان قلبه ينبض بسرعة.'),
            V('monster', 'وحش', 'اسم', '/ˈmɑːnstər/', 'The tired mind creates monsters.', 'العقل المتعب يخلق وحوشاً.'),
            V('tired', 'متعب', 'صفة', '/ˈtaɪərd/', 'His tired mind imagined a thief.', 'تخيّل عقله المتعب لصاً.'),
            V('kitchen', 'مطبخ', 'اسم', '/ˈkɪtʃɪn/', 'The sound came from the kitchen.', 'جاء الصوت من المطبخ.'),
            V('screen', 'شاشة', 'اسم', '/skriːn/', 'He was staring at the screen.', 'كان يحدّق في الشاشة.'),
            V('fear', 'خوف / يخاف', 'اسم / فعل', '/fɪr/', 'He had never felt fear at home.', 'لم يشعر بالخوف في بيته قط.')
          ],
          grammar: [
            G('أزمنة السرد لتأثير أدبي', 'Narrative tenses for effect', [
              'الخلفية: was/were + -ing: The city was sleeping. / His heart was beating fast. والأسبق: had + p.p. / had been + -ing: He had not slept. / He had been working for hours.',
              'الأحداث الرئيسية: الماضي البسيط: He stopped. He listened. He opened the door. والحدث الذي يقطع الخلفية: He was staring when he heard a sound.',
              'التأثير: جمل قصيرة للتوتر، وجمل طويلة للجو. وأخطاء: (خطأ) He was stare → was staring. / (خطأ) He had not sleep → had not slept.'
            ], [
              E('She was cooking when the phone rang.', 'كانت تطبخ عندما رنّ الهاتف.', 'خلفية + حدث'),
              E('He had finished before she arrived.', 'كان قد أنهى قبل أن تصل.', 'أسبق + لاحق')
            ])
          ],
          mistakes: [
            M('He was stare at the screen when he heard a sound.', 'He was staring at the screen when he heard a sound.', 'الماضي المستمر: was + -ing.')
            ,
            M('He had not sleep for two nights.', 'He had not slept for two nights.', 'had + التصريف الثالث slept.')
            ,
            M('He had been fear a thief.', 'He had feared a thief.', 'فعل fear لا يأتي في المستمر عادة بهذا المعنى؛ نستخدم had feared.')
            ,
            M('The city slept at three in the morning.', 'The city was sleeping at three in the morning.', 'للخلفية الجوية نستخدم الماضي المستمر.')
          ],
          dialogues: [
            DLG('عمر وصديقه', 'في اليوم التالي', [
              ['الصديق', 'You look tired. What happened last night?', 'تبدو متعباً. ماذا حدث الليلة الماضية؟'],
              ['عمر', 'I had been working for hours, and I had not slept for two nights. At three, I was staring at the screen when I heard a sound.', 'كنت قد عملت لساعات، ولم أنم لليلتين. في الثالثة، كنت أحدّق في الشاشة عندما سمعت صوتاً.'],
              ['الصديق', 'A thief?', 'لصّ؟'],
              ['عمر', 'That is what I had imagined. My heart was beating fast. But it was my cat. She had knocked a cup to the floor.', 'هذا ما تخيلته. كان قلبي ينبض بسرعة. لكنها كانت قطتي. كانت قد أسقطت كوباً على الأرض.'],
              ['الصديق', 'So you had been fearing a monster with soft feet!', 'إذن كنت تخاف من وحش بأقدام ناعمة!'],
              ['عمر', 'Exactly. At three in the morning, the tired mind creates monsters.', 'بالضبط. في الثالثة صباحاً، يخلق العقل المتعب وحوشاً.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: He ____ at the screen when he heard a sound.', ['was staring', 'stared', 'had stared', 'was stare'], 0, 'الخلفية: was + -ing.'),
            X.mcq('vocabulary', 'ما معنى «thief»؟', ['لص', 'قطة', 'وحش', 'كوب'], 0, 'thief = من يسرق أشياء الآخرين.'),
            X.fill('grammar', 'أكمل بالشكل الصحيح (sleep):', 'He had not ____ for two nights.', 'slept', 'had + التصريف الثالث slept.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['He', 'had', 'been', 'working', 'for', 'hours', 'before', 'midnight.'], 'had been + -ing للمدة.'),
            X.translate('ترجم إلى الإنجليزية: «كان قلبه ينبض بسرعة.»', 'His heart was beating fast.', 'خلفية: was + -ing.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'He had not slept for two nights and had been working for hours, so when he heard a sound, his heart was beating fast.', ['لم يكن قد نام لليلتين وكان قد عمل لساعات، لذلك عندما سمع صوتاً كان قلبه ينبض بسرعة', 'كان قد نام جيداً لليلتين، لذلك لم يسمع أي صوت', 'كان يعمل في المطبخ عندما سمع قلبه يدق، فذهب للنوم فوراً', 'كان يخاف من قطته لأنه لم يعمل أبداً ولم يتعب'], 0, 'had not slept / had been working / was beating = خلفية وأسبق.')
            ,
            X.correct('صحّح الخطأ في الجملة التالية:', 'He was stare at the screen.', 'He was staring at the screen.', 'الماضي المستمر: was + -ing.')
            ,
            X.writing('اكتب ثلاث جمل تصف موقفاً مثيراً في يومك مستخدماً الماضي البسيط والمستمر والتام.', 14, ['was', 'had'], 'I was walking home when I heard a noise. I had never seen such a big dog before. I stopped, and the dog just wagged its tail.')
            ,
            X.speaking('انطق الجملة موضحاً التوتر:', 'He stopped. He listened. Nothing. He had imagined it... but his heart was beating fast.', 'أبرز الجمل القصيرة ثم الجملة الطويلة للخلفية.')
          ],
          homework: 'اكتب خمس جمل تصف مشهداً من يومك مستخدماً أزمنة السرد (ماضٍ بسيط، مستمر، تام). ثم شاهد القصة الخامسة والعشرين في C1 عند 96:11:19.'
        })
      ]
    },
    /* ================= c1-t6: الدورة السادسة — القصص 26–30 ================= */
    {
      id: 'c1-t6', slug: 'c1-cycle-6-inversion-participles-hedging-subjunctive-nominalization', icon: 'quote', color: '#7A0A0A',
      ar: 'الدورة السادسة: التقديم والمشاركات والتحفّظ والصيغة الشرطية والاسمية', en: 'Cycle 6: Inversion, Participles, Hedging, Subjunctive & Nominalization',
      desc: 'القصص 26–30 من الفيديو: المقال الذي مزّقه، المال في الوسط، الأزرار على المكتب، من يقول لهم، المذكرة التي تسرّبت — مع التقديم بعد الظروف المنفية، والمشاركات المتقدمة، والتحفّظ، والصيغة الشرطية، والاسمية.',
      lessons: [
        L('المقال الذي مزّقه: التقديم بعد الظروف المنفية', 'The Essay He Destroyed: Inversion after negative adverbials', {
          story: { n: 26, t: 347776, titleEn: 'The Essay He Destroyed', titleAr: 'المقال الذي مزّقه', book: 'Discipline Is Destiny', rule: 'Inversion after negative adverbials' },
          objectives: [
            'مراجعة التقديم بعد never / rarely / seldom / little.',
            'استخدام not only ... but also و no sooner ... than و hardly ... when.',
            'استخدام under no circumstances و only after / not until + التقديم.',
            'وصف قرار صعب بأسلوب مؤكد ودقيق.'
          ],
          sections: [
            S('التقديم: مراجعة وتطبيق', [
              'بعد الظروف المنفية أو المحدودة نقدّم الفعل المساعد: Never had Ziad deleted a whole essay. = لم يحذف زياد مقالاً كاملاً قط. / Rarely had he felt so disappointed. / Little did he know that this night would change his writing.',
              'التراكيب المزدوجة: Not only was the essay long, but it was also empty. / No sooner had he finished a paragraph than he hated it. / Hardly had he read the first line when he decided to destroy the file.',
              'الظروف الطويلة: Under no circumstances would he send weak work. / Only then did he understand. / Not until morning did he finish the new essay. / Only after destroying the old one did I find the new one.',
              'القاعدة: نحرك الفعل المساعد فقط، لا الفعل الرئيسي: (خطأ) Never he had seen → Never had he seen. (خطأ) No sooner he finished than → No sooner had he finished than. (خطأ) Under no circumstances he would send → would he send.'
            ]),
            S('قصة قصيرة: المقال الذي مزّقه', [
              'Never had Ziad deleted a whole essay. But that night, he did. Not only was the essay long, but it was also empty. Rarely had he felt so disappointed. Little did he know that this night would change his writing. He had written for six hours, and nothing was good. No sooner had he finished a paragraph than he hated it. Hardly had he read the first line when he decided to destroy the file. Under no circumstances would he send weak work to his teacher. Only then did he understand: writing is not typing; it is choosing. He opened a new page. Not until morning did he finish the new essay, and it was half the length of the old one. His teacher read it twice. \"Seldom do I receive something so clear,\" she said. Ziad smiled. \"Only after destroying the old one did I find the new one.\"',
              'لم يحذف زياد مقالاً كاملاً قط. لكنه فعل ذلك تلك الليلة. لم يكن المقال طويلاً فقط، بل كان فارغاً أيضاً. نادراً ما شعر بخيبة أمل كهذه. لم يكن يعرف أن هذه الليلة ستغيّر كتابته. كتب ست ساعات، ولم يكن شيء جيداً. ما إن أنهى فقرة حتى كرهها. وبمجرد أن قرأ السطر الأول حتى قرر تدمير الملف. لن يرسل بأي حال عملاً ضعيفاً إلى معلمه. عندها فقط فهم: الكتابة ليست طباعة؛ إنها اختيار. فتح صفحة جديدة. ولم ينتهِ من المقال الجديد إلا في الصباح، وكان نصف طول القديم. قرأه معلمه مرتين. قال: «نادراً ما أتلقى شيئاً بهذا الوضوح». ابتسم زياد: «فقط بعد تدمير القديم وجدت الجديد».',
              'لاحظ: Never had he deleted / Rarely had he felt / Little did he know / Not only was the essay long, but it was also empty / No sooner had he finished... than / Hardly had he read... when / Under no circumstances would he send / Only then did he understand / Not until morning did he finish / Seldom do I receive / Only after destroying... did I find (تقديم بعد ظرف منفي أو محدود).',
            ])
          ],
          examples: [
            E('Never had Ziad deleted a whole essay.', 'لم يحذف زياد مقالاً كاملاً قط.', 'never + had + فاعل + p.p.'),
            E('Not only was the essay long, but it was also empty.', 'لم يكن المقال طويلاً فقط، بل كان فارغاً أيضاً.', 'not only + was + فاعل'),
            E('No sooner had he finished a paragraph than he hated it.', 'ما إن أنهى فقرة حتى كرهها.', 'no sooner ... than'),
            E('Under no circumstances would he send weak work.', 'لن يرسل بأي حال عملاً ضعيفاً.', 'under no circumstances + would + فاعل'),
            E('Not until morning did he finish the new essay.', 'لم ينتهِ من المقال الجديد إلا في الصباح.', 'not until + ظرف + did + فاعل')
          ],
          pron: [
            P('paragraph', '/ˈpærəɡræf/', 'پا-رَ-گراف', 'النبر على الأول'),
            P('delete', '/dɪˈliːt/', 'دِ-ليت', 'النبر على الثاني'),
            P('disappointed', '/ˌdɪsəˈpɔɪntɪd/', 'دِس-أَ-پوين-تِد', 'النبر على الثالث'),
            P('destroy', '/dɪˈstrɔɪ/', 'دِ-ستروي', 'النبر على الثاني'),
            P('receive', '/rɪˈsiːv/', 'رِ-سيڤ', 'النبر على الثاني'),
            P('clear', '/klɪr/', 'كلير', 'النهاية /ɪr/')
          ],
          vocab: [
            V('delete', 'يحذف', 'فعل', '/dɪˈliːt/', 'He deleted the whole essay.', 'حذف المقال كله.'),
            V('paragraph', 'فقرة', 'اسم', '/ˈpærəɡræf/', 'He hated every paragraph he wrote.', 'كره كل فقرة كتبها.'),
            V('disappointed', 'خائب الأمل / محبَط', 'صفة', '/ˌdɪsəˈpɔɪntɪd/', 'Rarely had he felt so disappointed.', 'نادراً ما شعر بخيبة أمل كهذه.'),
            V('destroy', 'يدمّر / يمزّق', 'فعل', '/dɪˈstrɔɪ/', 'He decided to destroy the file.', 'قرر تدمير الملف.'),
            V('receive', 'يتلقى', 'فعل', '/rɪˈsiːv/', 'Seldom do I receive something so clear.', 'نادراً ما أتلقى شيئاً بهذا الوضوح.'),
            V('clear', 'واضح', 'صفة', '/klɪr/', 'The new essay was clear and short.', 'كان المقال الجديد واضحاً وقصيراً.'),
            V('choose', 'يختار', 'فعل', '/tʃuːz/', 'Writing is choosing.', 'الكتابة اختيار.'),
            V('weak', 'ضعيف', 'صفة', '/wiːk/', 'He would not send weak work.', 'لم يكن ليرسل عملاً ضعيفاً.')
          ],
          grammar: [
            G('التقديم بعد الظروف المنفية', 'Inversion after negative adverbials', [
              'بعد never / rarely / seldom / little / hardly / scarcely / no sooner / not only / only then / not until / under no circumstances / on no account نقدّم الفعل المساعد: Never had he seen. / Little did she know. / No sooner had he left than it rained.',
              'hardly / scarcely ... when، و no sooner ... than (مع الماضي التام): Hardly had he read it when he decided. / No sooner had he finished than he hated it.',
              'not only ... but also: Not only was it long, but it was also empty. / only after / not until + التقديم: Not until morning did he finish. ولا نحرك الفعل الرئيسي: (خطأ) Never he had seen → Never had he seen.'
            ], [
              E('Rarely have I seen such a clear essay.', 'نادراً ما رأيت مقالاً بهذا الوضوح.', 'rarely + have + I + p.p.'),
              E('Only then did she understand the lesson.', 'عندها فقط فهمت الدرس.', 'only then + did + فاعل + مصدر')
            ])
          ],
          mistakes: [
            M('Never he had seen such a night.', 'Never had he seen such a night.', 'نقدّم الفعل المساعد had.'),
            M('No sooner he finished than he hated it.', 'No sooner had he finished than he hated it.', 'no sooner + had + فاعل + p.p. ... than.'),
            M('Under no circumstances he would send it.', 'Under no circumstances would he send it.', 'نقدّم would على الفاعل.'),
            M('Only after destroying it I found the new one.', 'Only after destroying it did I find the new one.', 'only after + did + فاعل + مصدر.')
          ],
          dialogues: [
            DLG('زياد ومعلمه', 'بعد تسليم المقال الجديد', [
              ['المعلم', 'Ziad, this is half the length of your old essay. Never have I read something so clear.', 'زياد، هذا نصف طول مقالك القديم. لم أقرأ قط شيئاً بهذا الوضوح.'],
              ['زياد', 'Thank you. Not only was the old one long, but it was also empty.', 'شكراً. لم يكن القديم طويلاً فقط، بل كان فارغاً أيضاً.'],
              ['المعلم', 'What did you do with it?', 'وماذا فعلت به؟'],
              ['زياد', 'I destroyed it. Hardly had I read the first line when I decided. Under no circumstances would I send weak work.', 'مزّقته. بمجرد أن قرأت السطر الأول حتى قررت. لن أرسل بأي حال عملاً ضعيفاً.'],
              ['المعلم', 'That takes discipline. Only then do we really learn to write, I think.', 'هذا يحتاج انضباطاً. عندها فقط نتعلم الكتابة حقاً، كما أظن.'],
              ['زياد', 'Yes. Not until morning did I finish the new one, but it was worth it.', 'نعم. لم أنتهِ من الجديد إلا في الصباح، لكنه كان يستحق.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: Never ____ such a clear essay.', ['had he written', 'he had written', 'did he wrote', 'he wrote'], 0, 'never + had + فاعل + p.p.'),
            X.mcq('vocabulary', 'ما معنى «destroy»؟', ['يدمّر', 'يحذف', 'يكتب', 'يقرأ'], 0, 'destroy = يدمّر أو ينهي الشيء تماماً.'),
            X.fill('grammar', 'أكمل بالمساعد الصحيح:', 'No sooner ____ he finished than he hated it.', 'had', 'no sooner + had + فاعل + p.p.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['Under', 'no', 'circumstances', 'would', 'he', 'send', 'weak', 'work.'], 'under no circumstances + would + فاعل.'),
            X.translate('ترجم إلى الإنجليزية: «لم ينتهِ إلا في الصباح (Not until...).»', 'Not until morning did he finish.', 'not until + ظرف + did + فاعل + مصدر.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Never had he deleted a whole essay, but that night he did: not only was it long, it was empty, so under no circumstances would he send it.', ['لم يحذف مقالاً كاملاً قط، لكنه فعل ذلك تلك الليلة: لم يكن طويلاً فقط بل فارغاً، لذلك لن يرسله بأي حال', 'كان يحذف مقالاته كل ليلة، لأن مقالاته كانت قصيرة جداً وممتازة', 'حذف المقال لأنه كان قصيراً، وقرر إرساله على أي حال', 'لم يحذف شيئاً، وأرسل المقال القديم لأنه كان واضحاً'], 0, 'never had he deleted / not only was it long / under no circumstances would he send.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'No sooner he finished than he hated it.', 'No sooner had he finished than he hated it.', 'no sooner + had + فاعل + p.p.')
            ,
            X.writing('اكتب ثلاث جمل بتقديم مؤكد بعد ظروف منفية مختلفة (never / not only / only after).', 14, ['never', 'only'], 'Never have I been so proud of a small decision. Not only did I delete the essay, but I also wrote a better one. Only after I slept did I understand my mistake.', 'ظرف منفي + مساعد + فاعل + فعل.'),
            X.speaking('انطق الجملة موضحاً التوكيد:', 'Never had he deleted an essay, but not only did he delete it, he also started again.', 'أبرز had he ثم did he.')
          ],
          homework: 'اكتب خمس جمل بتقديم مؤكد بعد ظروف منفية. ثم شاهد القصة السادسة والعشرين في C1 عند 96:36:16.'
        }),

        L('المال في الوسط: المشاركات المتقدمة', 'The Money in the Middle: Advanced participle clauses', {
          story: { n: 27, t: 349191, titleEn: 'The Money in the Middle', titleAr: 'المال في الوسط', book: 'Alibaba', rule: 'Advanced participle clauses' },
          objectives: [
            'استخدام المشاركة التامة للمجهول: having been + التصريف الثالث.',
            'استخدام المشاركة المنفية: not having + التصريف الثالث / not + -ing.',
            'استخدام being + صفة / اسم لبيان الحال والسبب.',
            'استخدام تركيب with + اسم + مشاركة / تابع (Absolute construction).'
          ],
          sections: [
            S('أشكال المشاركة المتقدمة: having، being، with', [
              'having + p.p. = بعد أن (أسبق): Having collected about 50,000 dollars, they thought it was a fortune. / Having heard the plan, one investor laughed. having been + p.p. = بعد أن فُعل به: Having been asked to explain, he opened his notebook.',
              'not having + p.p. / not + -ing = النفي: Not having enough money, they worked from the flat. / Not knowing the city, they walked for hours. / Not having been invited, she did not go.',
              'being + صفة / اسم = لأنه كان / وهو: Being young, they were not afraid. / Being the leader, he spoke first.',
              'with + اسم + تابع = تركيب مطلق (Absolute construction): With the money in the middle of the table, they began to plan. / With the company growing, they needed more people. / With the door open, the room was cold. ولا نضع فعلاً كاملاً بعده: (خطأ) With the money was in the middle → With the money in the middle.'
            ]),
            S('قصة قصيرة: المال في الوسط', [
              'In 1999, eighteen friends met in a small flat in Hangzhou. With the money in the middle of the table, they began to plan a new company. Having collected about 50,000 dollars, they thought it was a fortune. Not having enough money for an office, they worked from the flat day and night. Being young, they were not afraid of long hours. The idea was simple: help small Chinese companies sell online. At first, few people understood it. Having heard the plan, one investor laughed. But the team did not stop. Driven by one clear goal, they kept building. Five years later, the company was famous across China. Asked later what made the difference, the founder said: \"Having a small team and a big dream is better than having a big team and no dream.\"',
              'في عام 1999، التقى ثمانية عشر صديقاً في شقة صغيرة في هانغتشو. وبينما كان المال في وسط الطاولة، بدأوا التخطيط لشركة جديدة. بعد أن جمعوا نحو خمسين ألف دولار، ظنوا أنها ثروة. ولأنهم لم يملكوا مالاً كافياً لمكتب، عملوا من الشقة ليلاً ونهاراً. ولأنهم كانوا شباباً، لم يخافوا من الساعات الطويلة. كانت الفكرة بسيطة: مساعدة الشركات الصينية الصغيرة على البيع عبر الإنترنت. في البداية، فهم قليلون الفكرة. بعد أن سمع المستثمر الخطة، ضحك. لكن الفريق لم يتوقف. مدفوعين بهدف واحد واضح، واصلوا البناء. بعد خمس سنوات، كانت الشركة مشهورة في أنحاء الصين. وعندما سُئل المؤسس لاحقاً عما أحدث الفرق، قال: «أن يكون لديك فريق صغير وحلم كبير أفضل من فريق كبير بلا حلم».',
              'لاحظ: With the money in the middle (تركيب مطلق)، Having collected... (أسبق)، Not having enough money... (نفي)، Being young... (سبب/حال)، Having heard... (أسبق)، Driven by one goal (مشاركة ماضية)، Asked later... (مشاركة ماضية)، Having a small team... (مشاركة حاضرة كفاعل).',
            ])
          ],
          examples: [
            E('With the money in the middle of the table, they began to plan.', 'وبينما كان المال في وسط الطاولة، بدأوا التخطيط.', 'with + اسم + تابع'),
            E('Having collected 50,000 dollars, they thought it was a fortune.', 'بعد أن جمعوا 50 ألف دولار، ظنوا أنها ثروة.', 'having + p.p.'),
            E('Not having enough money, they worked from the flat.', 'ولأنهم لم يملكوا مالاً كافياً، عملوا من الشقة.', 'not having + p.p.'),
            E('Being young, they were not afraid.', 'ولأنهم كانوا شباباً، لم يخافوا.', 'being + صفة'),
            E('Driven by one clear goal, they kept building.', 'مدفوعين بهدف واضح، واصلوا البناء.', 'مشاركة ماضية للمجهول'),
            E('Asked later what made the difference, the founder smiled.', 'وعندما سُئل لاحقاً عما أحدث الفرق، ابتسم المؤسس.', 'مشاركة ماضية في بداية الجملة')
          ],
          pron: [
            P('fortune', '/ˈfɔːrtʃən/', 'فور-تشِن', 'النبر على الأول'),
            P('investor', '/ɪnˈvestər/', 'إن-ڤِس-تَر', 'النبر على الثاني'),
            P('founder', '/ˈfaʊndər/', 'فاون-دَر', 'النبر على الأول'),
            P('driven', '/ˈdrɪvn/', 'درِ-ڤِن', 'النبر على الأول'),
            P('collect', '/kəˈlekt/', 'كِ-لِكت', 'النبر على الثاني'),
            P('flat', '/flæt/', 'فلات', 'الحركة /æ/')
          ],
          vocab: [
            V('fortune', 'ثروة', 'اسم', '/ˈfɔːrtʃən/', 'They thought 50,000 dollars was a fortune.', 'ظنوا أن خمسين ألف دولار ثروة.'),
            V('investor', 'مستثمر', 'اسم', '/ɪnˈvestər/', 'One investor laughed at the plan.', 'ضحك مستثمر على الخطة.'),
            V('founder', 'مؤسِّس', 'اسم', '/ˈfaʊndər/', 'The founder said a big dream mattered.', 'قال المؤسس إن الحلم الكبير مهم.'),
            V('collect', 'يجمع', 'فعل', '/kəˈlekt/', 'They had collected about 50,000 dollars.', 'كانوا قد جمعوا نحو خمسين ألف دولار.'),
            V('flat', 'شقة', 'اسم', '/flæt/', 'They worked from a small flat.', 'عملوا من شقة صغيرة.'),
            V('goal', 'هدف', 'اسم', '/ɡoʊl/', 'They were driven by one clear goal.', 'كانوا مدفوعين بهدف واحد واضح.'),
            V('team', 'فريق', 'اسم', '/tiːm/', 'A small team with a big dream.', 'فريق صغير بحلم كبير.'),
            V('difference', 'فرق', 'اسم', '/ˈdɪfrəns/', 'What made the difference?', 'ما الذي أحدث الفرق؟')
          ],
          grammar: [
            G('المشاركات المتقدمة', 'Advanced participle clauses', [
              'having + p.p. = أسبق: Having collected the money, they started. / having been + p.p. للمجهول: Having been asked, he answered.',
              'not having + p.p. / not + -ing = النفي: Not having money, they worked from home. / Not knowing the city, they walked. / being + صفة = السبب أو الحال: Being young, they were not afraid.',
              'with + اسم + تابع = تركيب مطلق: With the money in the middle, they planned. / With the company growing, they needed people. ولا نضع فعلاً كاملاً: (خطأ) With the money was in the middle → With the money in the middle.'
            ], [
              E('Having finished the meeting, she went home.', 'بعد أن أنهت الاجتماع، ذهبت إلى البيت.', 'having + p.p.'),
              E('With the door open, the room was cold.', 'وبينما كان الباب مفتوحاً، كانت الغرفة باردة.', 'with + اسم + تابع')
            ])
          ],
          mistakes: [
            M('Have collected the money, they started.', 'Having collected the money, they started.', 'having + p.p.')
            ,
            M('Not have enough money, they worked at home.', 'Not having enough money, they worked at home.', 'not + -ing.')
            ,
            M('With the money was in the middle, they planned.', 'With the money in the middle, they planned.', 'with + اسم + تابع بلا فعل.')
            ,
            M('Driving by one goal, they kept building.', 'Driven by one goal, they kept building.', 'المجهول: driven.')
          ],
          dialogues: [
            DLG('المؤسس وزميله', 'في الشقة الأولى للشركة', [
              ['الزميل', 'How much money do we have?', 'كم مالاً لدينا؟'],
              ['المؤسس', 'With the money in the middle of the table, let us count it. Having collected about 50,000 dollars, we can start.', 'وبينما المال في وسط الطاولة، لنعده. بعد أن جمعنا نحو خمسين ألف دولار، يمكننا البدء.'],
              ['الزميل', 'But not having enough for an office, where will we work?', 'لكن بما أنه ليس لدينا ما يكفي لمكتب، أين سنعمل؟'],
              ['المؤسس', 'Here, in this flat. Being young, we should not be afraid of long hours.', 'هنا، في هذه الشقة. ولأننا شباب، علينا ألا نخاف من الساعات الطويلة.'],
              ['الزميل', 'One investor laughed at us yesterday.', 'ضحك مستثمر علينا أمس.'],
              ['المؤسس', 'Having heard the plan, he laughed. But driven by one clear goal, we will keep building.', 'بعد أن سمع الخطة، ضحك. لكن مدفوعين بهدف واحد واضح، سنواصل البناء.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: ____ enough money, they worked from the flat.', ['Not having', 'Have', 'Had', 'Driven'], 0, 'not having + p.p. = النفي في المشاركة.'),
            X.mcq('vocabulary', 'ما معنى «fortune»؟', ['ثروة', 'شقة', 'مستثمر', 'هدف'], 0, 'fortune = ثروة كبيرة من المال.'),
            X.fill('grammar', 'أكمل بالشكل الصحيح (hear):', '____ the plan, one investor laughed.', 'Having heard', 'having + p.p. = أسبق.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['With', 'the', 'money', 'in', 'the', 'middle,', 'they', 'began', 'to', 'plan.'], 'with + اسم + تابع.'),
            X.translate('ترجم إلى الإنجليزية: «مدفوعين بهدف واحد، واصلوا البناء.»', 'Driven by one goal, they kept building.', 'مشاركة ماضية للمجهول.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Having collected 50,000 dollars with the money in the middle of the table, they started, even though not having enough for an office made them work from a flat.', ['بعد أن جمعوا خمسين ألف دولار والمال في وسط الطاولة، بدأوا، رغم أن عدم امتلاكهم ما يكفي لمكتب جعلهم يعملون من شقة', 'جمعوا مليون دولار وبدأوا فوراً في مكتب كبير في وسط المدينة', 'لم يجمعوا شيئاً، لذلك استأجروا مكتباً وانتظروا المستثمرين', 'المستثمر الذي ضحك عليهم أعطاهم مكتباً مجاناً بعد أن سمع الخطة'], 0, 'Having collected / with the money in the middle / not having enough = مشاركات وتركيب مطلق.')
            ,
            X.correct('صحّح الخطأ في الجملة التالية:', 'Not have enough money, they worked at home.', 'Not having enough money, they worked at home.', 'not + -ing.')
            ,
            X.writing('اكتب ثلاث جمل بمشاركات متقدمة (having / not having / being / with) عن مشروع أو تجربة في حياتك.', 14, ['having', 'with'], 'Having finished my homework, I helped my sister. Not having a car, we walked to the market. With the sun setting, we sat and talked.', 'having + p.p. / not having + p.p. / with + اسم + تابع.')
            ,
            X.speaking('انطق الجملة موضحاً المشاركات:', 'With the money in the middle, and having collected 50,000 dollars, they started; not having enough for an office, they worked from a flat.', 'أبرز With ثم Having collected ثم Not having.')
          ],
          homework: 'اكتب خمس جمل بمشاركات متقدمة (having / having been / not having / being / with) عن أحداث في حياتك. ثم شاهد القصة السابعة والعشرين في C1 عند 96:59:51.'
        }),

        L('الأزرار على المكتب: التحفّظ', 'The Buttons on the Desk: Hedging', {
          story: { n: 28, t: 350624, titleEn: 'The Buttons on the Desk', titleAr: 'الأزرار على المكتب', book: 'Think and Grow Rich', rule: 'Hedging' },
          objectives: [
            'استخدام appear / seem / tend to للتعبير عن الاحتمال.',
            'استخدام may / might / could و perhaps / probably / arguably.',
            'استخدام in most cases / generally speaking / to some extent / more or less.',
            'ضبط درجة التأكيد في موقف يتطلب قراراً.',
          ],
          sections: [
            S('التحفّظ: أولاً انظر، ثم اضغط', [
              'أفعال الاحتمال: it would appear that (يظهر أن)، it seems that (يبدو أن)، people tend to (يميل الناس إلى): It would appear that the third button is the right choice. / It seems that the power is off.',
              'الأفعال الناقصة: may / might / could + مصدر: I may be wrong. / Perhaps the machine is being repaired. / It could be a small problem. و perhaps / probably / arguably (يمكن القول إن): Arguably, we should call the engineer.',
              'الكميات والتردد: in most cases (في معظم الحالات)، generally speaking (بشكل عام)، to some extent (إلى حد ما)، more or less (تقريباً): In most cases, the night team arrives at seven.',
              'ولا تبالغ: (خطأ) The power is certainly off forever → There is some evidence that the power is off. (خطأ) There are some evidence → There is some evidence. (خطأ) People always arrive at seven → People usually arrive at seven / In most cases, they arrive at seven.'
            ]),
            S('قصة قصيرة: الأزرار على المكتب', [
              'A manager named Salim sat at a desk with many buttons. Each button controlled one part of the factory. \"Which one should we press?\" asked his assistant. \"It would appear that the third one is the right choice,\" Salim said slowly. \"But I may be wrong.\" He pressed it, and nothing happened. \"Perhaps the machine is being repaired,\" the assistant suggested. \"There is some evidence that the power is off,\" Salim said, pointing to a dark light. They waited. In most cases, the night team arrives at seven, so they probably had time. \"Arguably, we should call the engineer,\" the assistant said. Salim nodded. \"Generally speaking, I prefer to ask before I press.\" The engineer came, fixed the power, and the button worked. \"You see,\" Salim said, \"a button is certain. A person should be more careful than a button.\"',
              'جلس مدير اسمه سليم إلى مكتب فيه أزرار كثيرة. كل زر يتحكم في جزء من المصنع. سأل مساعده: «أي زر نضغط؟» قال سليم ببطء: «يبدو أن الزر الثالث هو الخيار الصحيح. لكن قد أكون مخطئاً». ضغطه، ولم يحدث شيء. اقترح المساعد: «ربما الآلة تُصلَح الآن». قال سليم مشيراً إلى ضوء منطفئ: «هناك بعض الأدلة على انقطاع الكهرباء». انتظروا. في معظم الحالات يصل فريق الليل في السابعة، لذلك كان لديهم على الأرجح وقت. قال المساعد: «يمكن القول إننا يجب أن نتصل بالمهندس». أومأ سليم: «بشكل عام، أفضّل أن أسأل قبل أن أضغط». جاء المهندس، وأصلح الكهرباء، فعمل الزر. قال سليم: «كما ترى، الزر مؤكد. أما الإنسان فعليه أن يكون أكثر حذراً من الزر».',
              'لاحظ: it would appear that، may be wrong، Perhaps، is being repaired، There is some evidence that، In most cases، probably، Arguably، Generally speaking (تحفّظ بدرجات مختلفة).',
            ])
          ],
          examples: [
            E('It would appear that the third one is the right choice.', 'يبدو أن الزر الثالث هو الخيار الصحيح.', 'it would appear that = تحفّظ'),
            E('I may be wrong.', 'قد أكون مخطئاً.', 'may = احتمال'),
            E('Perhaps the machine is being repaired.', 'ربما الآلة تُصلَح الآن.', 'perhaps + جملة'),
            E('There is some evidence that the power is off.', 'هناك بعض الأدلة على انقطاع الكهرباء.', 'there is evidence that'),
            E('In most cases, the night team arrives at seven.', 'في معظم الحالات، يصل فريق الليل في السابعة.', 'in most cases'),
            E('Arguably, we should call the engineer.', 'يمكن القول إننا يجب أن نتصل بالمهندس.', 'arguably')
          ],
          pron: [
            P('button', '/ˈbʌtn/', 'بَ-تِن', 'النبر على الأول'),
            P('engineer', '/ˌendʒɪˈnɪr/', 'إن-جِ-نير', 'النبر على الأخير'),
            P('evidence', '/ˈevɪdəns/', 'إ-ڤِ-دَنس', 'النبر على الأول'),
            P('appear', '/əˈpɪr/', 'أَ-پير', 'النبر على الثاني'),
            P('perhaps', '/pərˈhæps/', 'پَر-هاپس', 'النبر على الثاني'),
            P('choice', '/tʃɔɪs/', 'تشويس', 'الحركة /ɔɪ/')
          ],
          vocab: [
            V('button', 'زر', 'اسم', '/ˈbʌtn/', 'The desk had many buttons.', 'كان على المكتب أزرار كثيرة.'),
            V('engineer', 'مهندس', 'اسم', '/ˌendʒɪˈnɪr/', 'They called the engineer.', 'اتصلوا بالمهندس.'),
            V('evidence', 'دليل / أدلة', 'اسم', '/ˈevɪdəns/', 'There is some evidence that the power is off.', 'هناك بعض الأدلة على انقطاع الكهرباء.'),
            V('appear', 'يبدو / يظهر', 'فعل', '/əˈpɪr/', 'It would appear that the third button is right.', 'يبدو أن الزر الثالث صحيح.'),
            V('perhaps', 'ربما', 'ظرف', '/pərˈhæps/', 'Perhaps the machine is being repaired.', 'ربما الآلة تُصلَح.'),
            V('choice', 'خيار', 'اسم', '/tʃɔɪs/', 'Which button is the right choice?', 'أي زر هو الخيار الصحيح؟'),
            V('power', 'كهرباء / طاقة', 'اسم', '/ˈpaʊər/', 'The power was off.', 'كانت الكهرباء منقطعة.'),
            V('machine', 'آلة', 'اسم', '/məˈʃiːn/', 'Each button controlled one machine.', 'كل زر كان يتحكم بآلة واحدة.')
          ],
          grammar: [
            G('التحفّظ', 'Hedging', [
              'أفعال وعبارات: it would appear that / it seems that / people tend to: It would appear that he is right. / People tend to arrive early.',
              'أفعال ناقصة وظروف: may / might / could + مصدر: I may be wrong. / perhaps / probably / arguably: Arguably, we should wait.',
              'كميات وتردد: in most cases / generally speaking / to some extent / more or less: In most cases, it works. ولا تبالغ: (خطأ) It is certainly off forever → There is some evidence that it is off.'
            ], [
              E('It seems that the plan is working.', 'يبدو أن الخطة تعمل.', 'it seems that'),
              E('The results might be different next time.', 'قد تكون النتائج مختلفة في المرة القادمة.', 'might = احتمال')
            ])
          ],
          mistakes: [
            M('It is clear that the third button is right.', 'It would appear that the third button is right.', 'تحفّظ: appear بدل التوكيد المطلق.')
            ,
            M('There are some evidence that the power is off.', 'There is some evidence that the power is off.', 'evidence غير معدود: There is.')
            ,
            M('The night team always arrives at seven.', 'In most cases, the night team arrives at seven.', 'تجنّب always: in most cases.')
            ,
            M('Perhaps the machine repairs.', 'Perhaps the machine is being repaired.', 'المعنى: تُصلَح الآن → is being repaired.')
          ],
          dialogues: [
            DLG('سليم والمساعد', 'أمام المكتب المليء بالأزرار', [
              ['المساعد', 'Which button should we press?', 'أي زر نضغط؟'],
              ['سليم', 'It would appear that the third one is right, but I may be wrong.', 'يبدو أن الثالث صحيح، لكن قد أكون مخطئاً.'],
              ['المساعد', 'Nothing happened. Perhaps the machine is being repaired.', 'لم يحدث شيء. ربما الآلة تُصلَح.'],
              ['سليم', 'There is some evidence that the power is off. Look at the dark light.', 'هناك بعض الأدلة على انقطاع الكهرباء. انظر إلى الضوء المنطفئ.'],
              ['المساعد', 'Arguably, we should call the engineer now.', 'يمكن القول إننا يجب أن نتصل بالمهندس الآن.'],
              ['سليم', 'Generally speaking, I prefer to ask before I press.', 'بشكل عام، أفضّل أن أسأل قبل أن أضغط.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل بأكثر صيغة تحفظاً: The machine ____ be broken.', ['may', 'is certainly', 'always is', 'must be forever'], 0, 'may = احتمال متحفظ.'),
            X.mcq('vocabulary', 'ما معنى «evidence»؟', ['دليل / أدلة', 'زر', 'كهرباء', 'خيار'], 0, 'evidence = ما يدعم الاعتقاد.'),
            X.fill('grammar', 'أكمل بالكلمة المناسبة:', 'There ____ some evidence that the power is off.', 'is', 'evidence غير معدود → is.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['In', 'most', 'cases,', 'the', 'night', 'team', 'arrives', 'at', 'seven.'], 'in most cases = تحفّظ على التكرار.'),
            X.translate('ترجم إلى الإنجليزية: «قد أكون مخطئاً.»', 'I may be wrong.', 'may = احتمال.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'It would appear that the third button is the right choice, but there is some evidence that the power is off, so arguably we should call the engineer.', ['يبدو أن الزر الثالث هو الخيار الصحيح، لكن هناك بعض الأدلة على انقطاع الكهرباء، لذا يمكن القول إننا يجب أن نتصل بالمهندس', 'الزر الثالث مؤكد أنه صحيح، والكهرباء تعمل، لذلك لا داعي للمهندس', 'لا توجد أدلة على أي مشكلة، والزر الثالث انكسر فوراً', 'الزر الثالث زرّ جميل، والكهرباء منقطعة لأن المهندس أطفأها'], 0, 'would appear / some evidence / arguably = تحفّظ.')
            ,
            X.correct('صحّح الخطأ في الجملة التالية:', 'There are some evidence that the power is off.', 'There is some evidence that the power is off.', 'evidence غير معدود.')
            ,
            X.writing('اكتب ثلاث جمل متحفظة عن مشكلة في مدرستك أو بيتك مستخدماً appear / may / in most cases.', 12, ['appear', 'may'], 'It would appear that the old computer needs repair. The problem may come from the screen. In most cases, a short break helps, but this time it did not.', 'it would appear / may / in most cases.')
            ,
            X.speaking('انطق الجملة موضحاً درجة التأكد:', 'It would appear that the third button is right, but I may be wrong, and arguably we should ask first.', 'أبرز would appear ثم may ثم arguably.')
          ],
          homework: 'اكتب خمس جمل متحفظة عن قرار أو مشكلة مستخدماً صيغ التحفّظ المختلفة. ثم شاهد القصة الثامنة والعشرين في C1 عند 97:23:44.'
        }),

        L('من يقول لهم: الصيغة الشرطية', 'Who Tells Them: The subjunctive', {
          story: { n: 29, t: 352023, titleEn: 'Who Tells Them', titleAr: 'من يقول لهم', book: 'The Hard Thing About Hard Things', rule: 'The subjunctive' },
          objectives: [
            'مراجعة الصيغة الشرطية بعد recommend / insist / demand / suggest / require.',
            'استخدام It is essential / important / vital / crucial that + المصدر المجرّد.',
            'استخدام were في الشرط الرسمي والافتراض (Were I in your place).',
            'التعرف على صيغ ثابتة (Lest we forget / Be that as it may).',
          ],
          sections: [
            S('الصيغة الشرطية: مراجعة وتوسيع', [
              'بعد أفعال الاقتراح والطلب (recommend, suggest, insist, demand, require, request, propose, ask) + that: المصدر المجرّد لجميع الفاعلين: I recommend that we stop the old product. / The chairman insisted that she be present. / One member demanded that they fire half the team.',
              'بعد It is + صفة (essential, important, vital, crucial, necessary) + that: It is essential that you hear the truth. / It is vital that nobody panic. / It is important that we not hide the numbers. (النفي: not + المصدر المجرّد).',
              'were: If I were you / Were I in your place / as if he were / wish he were / Suppose she were here. وصيغ ثابتة: Lest we forget (لكي لا ننسى)، Be that as it may (مهما كان الأمر)، Long live the king، God bless you.',
              'أخطاء: (خطأ) I recommend that we stops → stop. (خطأ) It is essential that you are honest → be honest. (خطأ) The chairman insisted that she is present → be present. (خطأ) Were I in your place, I will wait → would wait.'
            ]),
            S('قصة قصيرة: من يقول لهم', [
              'Nadia was the CEO of a small software company. One morning, she called the board. \"I recommend that we stop the old product,\" she said. \"It is essential that you hear the truth, even if it is hard.\" The chairman insisted that she be present at every meeting. \"It is vital that nobody panic,\" he said. \"But it is also important that we not hide the numbers.\" Nadia showed the data. Sales had fallen for eight months. One board member demanded that they fire half the team. Nadia objected: \"I suggest that we change the product, not the people.\" The discussion was long. Finally, the board agreed. \"Were I in your place,\" the chairman told her, \"I would have waited. But I think your plan is better.\" Nadia smiled. \"Lest we forget,\" she said, \"a company is people before it is numbers.\"',
              'كانت نادية مديرة تنفيذية لشركة برمجيات صغيرة. في صباح أحد الأيام، دعت مجلس الإدارة. قالت: «أوصي بأن نوقف المنتج القديم. من الضروري أن تسمعوا الحقيقة، حتى لو كانت صعبة». أصرّ رئيس المجلس على أن تكون حاضرة في كل اجتماع. قال: «من الحيوي ألا يذعر أحد. لكن من المهم أيضاً ألا نخفي الأرقام». عرضت نادية البيانات. كانت المبيعات قد انخفضت ثمانية أشهر. طالب عضو في المجلس بأن يطردوا نصف الفريق. اعترضت نادية: «أقترح أن نغيّر المنتج، لا الناس». كان النقاش طويلاً. أخيراً، وافق المجلس. قال رئيس المجلس لها: «لو كنت مكانك، لكنت انتظرت. لكنني أظن خطتك أفضل». ابتسمت نادية: «لكي لا ننسى، الشركة بشر قبل أن تكون أرقاماً».',
              'لاحظ: I recommend that we stop / It is essential that you hear / insisted that she be present / It is vital that nobody panic / important that we not hide / demanded that they fire / suggest that we change / Were I in your place / Lest we forget (المصدر المجرّد بعد that، و were، وصيغ ثابتة).',
            ])
          ],
          examples: [
            E('I recommend that we stop the old product.', 'أوصي بأن نوقف المنتج القديم.', 'recommend that + مصدر مجرد'),
            E('It is essential that you hear the truth.', 'من الضروري أن تسمعوا الحقيقة.', 'essential that + مصدر'),
            E('The chairman insisted that she be present.', 'أصرّ رئيس المجلس على أن تكون حاضرة.', 'insist that + be'),
            E('It is important that we not hide the numbers.', 'من المهم ألا نخفي الأرقام.', 'نفي الصيغة الشرطية: not + مصدر'),
            E('Were I in your place, I would have waited.', 'لو كنت مكانك، لكنت انتظرت.', 'were في الشرط الرسمي')
          ],
          pron: [
            P('recommend', '/ˌrekəˈmend/', 'رِك-أَ-مِند', 'النبر على الثالث'),
            P('essential', '/ɪˈsenʃl/', 'إ-سِن-شِل', 'النبر على الثاني'),
            P('insist', '/ɪnˈsɪst/', 'إن-سِست', 'النبر على الثاني'),
            P('vital', '/ˈvaɪtl/', 'ڤاي-تِل', 'النبر على الأول'),
            P('panic', '/ˈpænɪk/', 'پا-نِك', 'النبر على الأول'),
            P('board', '/bɔːrd/', 'بورد', 'النهاية /ɔːrd/')
          ],
          vocab: [
            V('recommend', 'يوصي', 'فعل', '/ˌrekəˈmend/', 'I recommend that we stop the old product.', 'أوصي بأن نوقف المنتج القديم.'),
            V('essential', 'ضروري', 'صفة', '/ɪˈsenʃl/', 'It is essential that you hear the truth.', 'من الضروري أن تسمعوا الحقيقة.'),
            V('insist', 'يصرّ', 'فعل', '/ɪnˈsɪst/', 'The chairman insisted that she be present.', 'أصرّ رئيس المجلس على حضورها.'),
            V('vital', 'حيوي', 'صفة', '/ˈvaɪtl/', 'It is vital that nobody panic.', 'من الحيوي ألا يذعر أحد.'),
            V('panic', 'ذعر / يذعر', 'اسم / فعل', '/ˈpænɪk/', 'Nobody should panic.', 'لا ينبغي أن يذعر أحد.'),
            V('board', 'مجلس إدارة', 'اسم', '/bɔːrd/', 'She called the board to a meeting.', 'دعت مجلس الإدارة إلى اجتماع.'),
            V('demand', 'يطالب', 'فعل', '/dɪˈmænd/', 'One member demanded that they fire half the team.', 'طالب عضو بطرد نصف الفريق.'),
            V('object', 'يعترض', 'فعل', '/əbˈdʒekt/', 'Nadia objected to the idea.', 'اعترضت نادية على الفكرة.')
          ],
          grammar: [
            G('الصيغة الشرطية', 'The subjunctive', [
              'بعد recommend / suggest / insist / demand / require / propose / ask + that: مصدر مجرد لجميع الفاعلين: I recommend that we stop. / The chairman insisted that she be present. / They demanded that he leave.',
              'بعد It is important / essential / vital / crucial / necessary + that: It is essential that you be honest. / It is vital that nobody panic. / النفي: It is important that we not hide the numbers.',
              'were الرسمية: Were I in your place, I would have waited. / If I were you... / as if he were... وصيغ ثابتة: Lest we forget. / Be that as it may. وأخطاء: (خطأ) that she is present → that she be present.'
            ], [
              E('It is important that every student be on time.', 'من المهم أن يكون كل طالب في الوقت المحدد.', 'be لا is'),
              E('I suggest that he try again.', 'أقترح أن يحاول مرة أخرى.', 'try لا tries')
            ])
          ],
          mistakes: [
            M('I recommend that we stops the product.', 'I recommend that we stop the product.', 'مصدر مجرد بلا s.')
            ,
            M('It is essential that you are honest.', 'It is essential that you be honest.', 'الصيغة الشرطية: be لا are.')
            ,
            M('The chairman insisted that she is present.', 'The chairman insisted that she be present.', 'be لا is.')
            ,
            M('Were I in your place, I will wait.', 'Were I in your place, I would wait.', 'النتيجة المتخيلة: would + مصدر.')
          ],
          dialogues: [
            DLG('نادية ومجلس الإدارة', 'في اجتماع طارئ', [
              ['نادية', 'I recommend that we stop the old product. It is essential that you hear the truth.', 'أوصي بأن نوقف المنتج القديم. من الضروري أن تسمعوا الحقيقة.'],
              ['الرئيس', 'It is vital that nobody panic. And it is important that we not hide the numbers.', 'من الحيوي ألا يذعر أحد. ومن المهم ألا نخفي الأرقام.'],
              ['عضو', 'I demand that we fire half the team. That is faster.', 'أطالب بأن نطرد نصف الفريق. هذا أسرع.'],
              ['نادية', 'I object. I suggest that we change the product, not the people.', 'أعترض. أقترح أن نغيّر المنتج، لا الناس.'],
              ['الرئيس', 'Were I in your place, Nadia, I would have waited. But your plan may be better.', 'لو كنت مكانك يا نادية، لكنت انتظرت. لكن خطتك قد تكون أفضل.'],
              ['نادية', 'Thank you. Lest we forget, a company is people before it is numbers.', 'شكراً. لكي لا ننسى، الشركة بشر قبل أن تكون أرقاماً.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: It is essential that you ____ the truth.', ['hear', 'hears', 'heard', 'are hearing'], 0, 'الصيغة الشرطية: مصدر مجرد hear.'),
            X.mcq('vocabulary', 'ما معنى «vital»؟', ['حيوي / ضروري جداً', 'اختياري', 'مؤلم', 'غامض'], 0, 'vital = ضروري جداً للحياة أو النجاح.'),
            X.fill('grammar', 'أكمل بالشكل الصحيح (be):', 'The chairman insisted that she ____ present.', 'be', 'الصيغة الشرطية: be لجميع الفاعلين.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['It', 'is', 'important', 'that', 'we', 'not', 'hide', 'the', 'numbers.'], 'important that + not + مصدر.'),
            X.translate('ترجم إلى الإنجليزية: «لو كنت مكانك، لانتظرت.»', 'Were I in your place, I would have waited.', 'Were + فاعل + ... would have.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'I recommend that we stop the product, it is essential that you hear the truth, and it is vital that nobody panic.', ['أوصي بأن نوقف المنتج، من الضروري أن تسمعوا الحقيقة، ومن الحيوي ألا يذعر أحد', 'أوصي بأن نبيع المنتج أكثر، ولا داعي لإخبار أحد بالحقيقة', 'من الضروري أن يذعر الجميع، لأن المنتج ناجح جداً', 'أطلب منكم ألا تتخذوا أي قرار وألا تسمعوا أحداً'], 0, 'recommend that / essential that / vital that + مصدر مجرد.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'It is essential that you are honest.', 'It is essential that you be honest.', 'الصيغة الشرطية: be لا are.')
            ,
            X.writing('اكتب ثلاث جمل فيها توصيات أو طلبات مستخدماً الصيغة الشرطية.', 14, ['recommend', 'important'], 'I recommend that you read the question twice. It is important that every student be ready. The teacher suggested that we not panic before the exam.', 'recommend / important + that + مصدر مجرد.'),
            X.speaking('انطق الجملة موضحاً الصيغة:', 'I recommend that we stop, it is essential that you hear the truth, and it is vital that nobody panic.', 'أبرز stop و hear و panic (كلها مصدر مجرد).')
          ],
          homework: 'اكتب خمس جمل فيها توصيات وطلبات مستخدماً الصيغة الشرطية. ثم شاهد القصة التاسعة والعشرين في C1 عند 97:47:03.'
        }),

        L('المذكرة التي تسرّبت: الاسمية', 'The Memo That Leaked: Nominalization', {
          story: { n: 30, t: 353677, titleEn: 'The Memo That Leaked', titleAr: 'المذكرة التي تسرّبت', book: 'Onward', rule: 'Nominalization' },
          objectives: [
            'تحويل الأفعال إلى أسماء في السياق الأكاديمي والإعلامي.',
            'استخدام الأسماء المشتقة من الصفات (strength, difficulty, honesty).',
            'تكوين تراكيب the + اسم + of + اسم و its + اسم.',
            'تجنب الإفراط في الاسمية عندما يكون الفعل أوضح.'
          ],
          sections: [
            S('الاسمية: أسماء من أفعال وصفات', [
              'من الأفعال: publish → publication، fail → failure، react → reaction، lose → loss، refuse → refusal، arrive → arrival، survive → survival، discover → discovery، criticize → criticism، decide → decision، invest → investment، compete → competition.',
              'من الصفات: strong → strength، difficult → difficulty، honest → honesty، important → importance، patient → patience، different → difference.',
              'التراكيب: the publication of the memo = نشر المذكرة، its publication = نشرها، the failure of the plan = فشل الخطة، the reaction of the employees = ردّ فعل الموظفين، the decision to investigate = قرار التحقيق، the loss of trust = فقدان الثقة، the strength of a company = قوة الشركة.',
              'الإفراط: الاسمية تجعل الأسلوب رسمياً أحياناً، لكنها تُثقل الجملة إذا زادت: (ثقيل) The making of a decision about the improvement of the product was done by the team → The team decided to improve the product. فاستخدم الاسمية عندما تحمل معنى إضافياً.'
            ]),
            S('قصة قصيرة: المذكرة التي تسرّبت', [
              'The memo was written in one hour and changed the company for a year. It was a short note about the failure of the new product, and its publication in a newspaper started a crisis. The reaction of the employees was strong: some felt anger, others felt relief. The decision to investigate was difficult, but the CEO, Rina, refused to hide. She called a meeting and spoke about the loss of trust and the importance of honesty. \"The leak was a mistake,\" she said, \"but the silence would have been a bigger one.\" Her response surprised the journalists. Instead of denial, she offered an explanation. The criticism continued, but the trust began to return. A year later, the company published a report about the real difficulty: fast growth and slow learning. Rina summed it up in one sentence: \"The strength of a company is its honesty, not its perfection.\"',
              'كُتبت المذكرة في ساعة واحدة وغيّرت الشركة عاماً كاملاً. كانت ملاحظة قصيرة عن فشل المنتج الجديد، وبدأ نشرها في صحيفة أزمة. كان ردّ فعل الموظفين قوياً: شعر بعضهم بالغضب، وآخرون بالارتياح. كان قرار التحقيق صعباً، لكن المديرة التنفيذية رينا رفضت الإخفاء. دعت إلى اجتماع وتحدثت عن فقدان الثقة وأهمية الصدق. قالت: «كان التسريب خطأً، لكن الصمت كان سيكون خطأً أكبر». فاجأ ردّها الصحفيين. بدلاً من الإنكار، قدّمت تفسيراً. استمر النقد، لكن الثقة بدأت تعود. بعد عام، نشرت الشركة تقريراً عن الصعوبة الحقيقية: نمو سريع وتعلم بطيء. لخّصت رينا الأمر في جملة: «قوة الشركة في صدقها، لا في كمالها».',
              'لاحظ: the failure of the new product / its publication / the reaction of the employees / The decision to investigate / the loss of trust / the importance of honesty / Her response / the criticism / the real difficulty / The strength of a company / its honesty / its perfection (اسمية من fail / publish / react / decide / lose / important / respond / criticize / difficult / strong / honest / perfect).',
            ])
          ],
          examples: [
            E('The publication of the memo caused a crisis.', 'تسبب نشر المذكرة في أزمة.', 'publish → publication'),
            E('The failure of the new product was the subject.', 'كان موضوع المذكرة فشل المنتج الجديد.', 'fail → failure'),
            E('The reaction of the employees was strong.', 'كان ردّ فعل الموظفين قوياً.', 'react → reaction'),
            E('The decision to investigate was difficult.', 'كان قرار التحقيق صعباً.', 'decide → decision'),
            E('The loss of trust was dangerous.', 'كان فقدان الثقة خطراً.', 'lose → loss'),
            E('The strength of a company is its honesty.', 'قوة الشركة في صدقها.', 'strong → strength / honest → honesty')
          ],
          pron: [
            P('memo', '/ˈmemoʊ/', 'مِ-مو', 'النبر على الأول'),
            P('crisis', '/ˈkraɪsɪs/', 'كراي-سِس', 'النبر على الأول'),
            P('publication', '/ˌpʌblɪˈkeɪʃn/', 'پَب-لِ-كَيْ-شِن', 'النبر على الثالث'),
            P('failure', '/ˈfeɪljər/', 'فَيْ-ليَر', 'النبر على الأول'),
            P('criticism', '/ˈkrɪtɪsɪzəm/', 'كرِ-تِ-سِ-زَم', 'النبر على الأول'),
            P('honesty', '/ˈɑːnəsti/', 'آ-نَس-تي', 'النبر على الأول')
          ],
          vocab: [
            V('memo', 'مذكرة', 'اسم', '/ˈmemoʊ/', 'The memo was written in one hour.', 'كُتبت المذكرة في ساعة واحدة.'),
            V('crisis', 'أزمة', 'اسم', '/ˈkraɪsɪs/', 'The publication started a crisis.', 'بدأ النشر أزمة.'),
            V('publication', 'نشر', 'اسم', '/ˌpʌblɪˈkeɪʃn/', 'Its publication in a newspaper surprised everyone.', 'أدهش نشره في صحيفة الجميع.'),
            V('failure', 'فشل', 'اسم', '/ˈfeɪljər/', 'The memo was about the failure of the product.', 'كانت المذكرة عن فشل المنتج.'),
            V('criticism', 'نقد', 'اسم', '/ˈkrɪtɪsɪzəm/', 'The criticism continued for weeks.', 'استمر النقد أسابيع.'),
            V('honesty', 'صدق', 'اسم', '/ˈɑːnəsti/', 'The strength of a company is its honesty.', 'قوة الشركة في صدقها.'),
            V('trust', 'ثقة', 'اسم', '/trʌst/', 'The loss of trust was dangerous.', 'كان فقدان الثقة خطراً.'),
            V('reaction', 'ردّ فعل', 'اسم', '/riˈækʃn/', 'The reaction of the employees was strong.', 'كان ردّ فعل الموظفين قوياً.')
          ],
          grammar: [
            G('الاسمية', 'Nominalization', [
              'فعل → اسم: publish → publication، fail → failure، react → reaction، lose → loss، refuse → refusal، arrive → arrival، survive → survival، discover → discovery، criticize → criticism، decide → decision.',
              'صفة → اسم: strong → strength، difficult → difficulty، honest → honesty، important → importance، patient → patience. والتراكيب: the + اسم + of + اسم / its + اسم: the publication of the memo / its publication / the strength of a company.',
              'الاستخدام: أسلوب رسمي وأكاديمي وإعلامي. ولا تفرط: (ثقيل) They made an improvement of the performance → They improved the performance.'
            ], [
              E('His refusal to answer surprised us.', 'فاجأنا رفضه الإجابة.', 'refuse → refusal'),
              E('The arrival of the train was delayed.', 'تأخر وصول القطار.', 'arrive → arrival')
            ])
          ],
          mistakes: [
            M('The memo publish caused a crisis.', 'The publication of the memo caused a crisis.', 'publish → publication (اسم).')
            ,
            M('The failing of the product was clear.', 'The failure of the product was clear.', 'fail → failure.')
            ,
            M('The employees reacted strong.', 'The reaction of the employees was strong.', 'نستخدم الاسم reaction + صفة.')
            ,
            M('The company grew fast, and the difficult was real.', 'The company grew fast, and the difficulty was real.', 'difficult → difficulty (اسم).')
          ],
          dialogues: [
            DLG('رينا والصحفي', 'بعد تسريب المذكرة', [
              ['الصحفي', 'The publication of the memo caused a crisis. What is your reaction?', 'تسبب نشر المذكرة في أزمة. ما ردّ فعلك؟'],
              ['رينا', 'The memo was about the failure of the product. Its publication was a mistake, but the silence would have been a bigger one.', 'كانت المذكرة عن فشل المنتج. كان نشرها خطأً، لكن الصمت كان سيكون أكبر.'],
              ['الصحفي', 'The criticism of the employees is strong. Will you deny it?', 'نقد الموظفين قوي. هل ستنكرينه؟'],
              ['رينا', 'No. I accept the criticism. The loss of trust is dangerous, and honesty is more important than perfection.', 'لا. أقبل النقد. فقدان الثقة خطر، والصدق أهم من الكمال.'],
              ['الصحفي', 'What is the real difficulty, in your opinion?', 'ما الصعوبة الحقيقية في رأيك؟'],
              ['رينا', 'Fast growth and slow learning. The strength of a company is its honesty, not its perfection.', 'نمو سريع وتعلم بطيء. قوة الشركة في صدقها، لا في كمالها.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل بالاسم الصحيح: The ____ of the memo caused a crisis.', ['publication', 'publish', 'published', 'publishing'], 0, 'publish → publication.'),
            X.mcq('vocabulary', 'ما معنى «trust»؟', ['ثقة', 'نقد', 'أزمة', 'فشل'], 0, 'trust = الثقة بين الأشخاص.'),
            X.fill('grammar', 'أكمل بالاسم المشتق من (fail):', 'The ____ of the product was the subject of the memo.', 'failure', 'fail → failure.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['The', 'strength', 'of', 'a', 'company', 'is', 'its', 'honesty.'], 'the + اسم + of + اسم.'),
            X.translate('ترجم إلى الإنجليزية: «كان ردّ فعل الموظفين قوياً.»', 'The reaction of the employees was strong.', 'react → reaction.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'The publication of the memo started a crisis, but the reaction of the employees was honest, and the loss of trust began to heal.', ['بدأ نشر المذكرة أزمة، لكن ردّ فعل الموظفين كان صادقاً، وبدأ فقدان الثقة يشفى', 'لم تُنشر المذكرة، ولم يحدث أي ردّ فعل أو فقدان ثقة', 'نشر الموظفون المذكرة فبدأت الأزمة، لكن الثقة زادت فوراً', 'كانت المذكرة عن نجاح المنتج، لذلك لم تكن هناك أزمة'], 0, 'publication / reaction / loss of trust = أسماء مشتقة.')
            ,
            X.correct('صحّح الخطأ في الجملة التالية:', 'The failing of the product was clear.', 'The failure of the product was clear.', 'fail → failure.')
            ,
            X.writing('اكتب ثلاث جمل بأسلوب اسمي رسمي عن حدث في مدرستك أو مدينتك.', 14, ['decision', 'reaction'], 'The decision to open a new library was made after a long discussion. The reaction of the students was positive. The improvement in reading was clear after one year.', 'decide → decision، react → reaction، improve → improvement.')
            ,
            X.speaking('انطق الجملة موضحاً الأسماء المشتقة:', 'The publication of the memo caused a crisis, but the reaction of the team and the strength of its honesty saved the trust.', 'أبرز publication ثم reaction ثم strength ثم honesty.')
          ],
          homework: 'اكتب خمس جمل بأسلوب اسمي رسمي عن قصة شركة أو مشروع تعرفه. ثم شاهد القصة الثلاثين في C1 عند 98:14:37.'
        })
      ]
    },
    /* ================= c1-t7: الدورة السابعة — القصص 31–35 ================= */
    {
      id: 'c1-t7', slug: 'c1-cycle-7-review-emphasis-unreal-past-future-ellipsis', icon: 'award', color: '#3F0707',
      ar: 'الدورة السابعة: مراجعة شاملة — التوكيد والماضي غير الواقعي والمستقبل في الماضي والحذف', en: 'Cycle 7: Review — Emphasis, Unreal Past, Future in the Past & Ellipsis',
      desc: 'القصص 31–35 من الفيديو: لا يصدأ، اللمسة الأخيرة، آلة الموهبة، القليل الحيوي، الكلمة الناقصة — مراجعة نهائية لـ do/did التوكيدية، وتقديم العناصر، والماضي غير الواقعي، والمستقبل في الماضي، والحذف والاستبدال.',
      lessons: [
        L('لا يصدأ: do / did التوكيدية', 'Stainless: Emphatic do / did', {
          story: { n: 31, t: 355081, titleEn: 'Stainless', titleAr: 'لا يصدأ', book: 'Ego Is the Enemy', rule: 'Emphatic do / did' },
          objectives: [
            'مراجعة do / does / did + المصدر لتوكيد الجملة المثبتة.',
            'استخدام do التوكيدية للرد على النقد أو الشك.',
            'استخدام did للتوكيد في الماضي والتناقض مع النفي.',
            'تجنب do مع be والنواقص وبعد did النافية.'
          ],
          sections: [
            S('do / did التوكيدية: مراجعة', [
              'المضارع: do / does + مصدر: I do care about this kitchen. / He does admit his mistakes. الماضي: did + مصدر: I did work hard for twenty years. / She did change the menu.',
              'للرد على نقد أو شك: \"You do not listen.\" \"I do listen.\" / \"You never changed.\" \"I did change.\" وفي التناقض: He did not argue; he did listen.',
              'الأمر المؤكد: Do sit down. Do be careful. وتُستخدم أيضاً مع فعل الحقيقة بعد Not only? لا؛ ذلك تقديم. هنا فقط للتوكيد.',
              'أخطاء: (خطأ) I did worked hard → did work. (خطأ) He does not argued → did not argue. (خطأ) I do am proud → I am proud. (خطأ) She do changed → She did change.'
            ]),
            S('قصة قصيرة: لا يصدأ', [
              'Chef Yusuf owned a famous restaurant. When a critic wrote that his food had become boring, Yusuf did not argue. He did something harder: he listened. \"I do care about this kitchen,\" he said. \"I did work hard for twenty years. But hard work does not always mean good work.\" His friends told him to ignore the critic. Yusuf did not. He closed the restaurant for a week and cooked every dish again. Some dishes were excellent, and some were not. He admitted it. When he reopened, the critic returned. \"You did change,\" she said. \"Not everything, but enough.\" Yusuf smiled. \"Praise does not clean you, and criticism does not break you. I do believe that now.\"',
              'كان الشيف يوسف يملك مطعماً مشهوراً. وعندما كتب ناقد أن طعامه أصبح مملاً، لم يجادل يوسف. فعل شيئاً أصعب: استمع. قال: «أنا أهتم فعلاً بهذا المطبخ. عملت بجد عشرين عاماً. لكن العمل الجاد لا يعني دائماً عملاً جيداً». قال له أصدقاؤه أن يتجاهل الناقد. لم يفعل يوسف. أغلق المطعم أسبوعاً وطهى كل طبق من جديد. بعض الأطباق كانت ممتازة، وبعضها لم يكن. اعترف بذلك. وعندما أعاد الفتح، عاد الناقد. قالت: «لقد تغيّرت فعلاً. ليس كل شيء، لكن بما يكفي». ابتسم يوسف: «المدح لا ينظفك، والنقد لا يكسرك. أنا أؤمن بذلك الآن فعلاً».',
              'لاحظ: did not argue / did something harder / do care / did work / does not always mean / did not (ignore) / did change / do believe (do / did + مصدر للتوكيد أو للرد).',
            ])
          ],
          examples: [
            E('I do care about this kitchen.', 'أنا أهتم فعلاً بهذا المطبخ.', 'do + مصدر في المضارع'),
            E('I did work hard for twenty years.', 'عملت بجد فعلاً عشرين عاماً.', 'did + مصدر في الماضي'),
            E('Hard work does not always mean good work.', 'العمل الجاد لا يعني دائماً عملاً جيداً.', 'does not + مصدر'),
            E('He did not argue; he did listen.', 'لم يجادل؛ بل استمع فعلاً.', 'did للتوكيد بعد النفي')
            ,
            E('You did change.', 'لقد تغيّرت فعلاً.', 'did + مصدر في الماضي')
          ],
          pron: [
            P('critic', '/ˈkrɪtɪk/', 'كرِ-تِك', 'النبر على الأول'),
            P('argue', '/ˈɑːrɡjuː/', 'أر-گيو', 'النبر على الأول'),
            P('admit', '/ədˈmɪt/', 'أَد-مِت', 'النبر على الثاني'),
            P('praise', '/preɪz/', 'پرَيز', 'الحركة /eɪ/'),
            P('criticism', '/ˈkrɪtɪsɪzəm/', 'كرِ-تِ-سِ-زَم', 'النبر على الأول'),
            P('excellent', '/ˈeksələnt/', 'إك-سَ-لِنت', 'النبر على الأول')
          ],
          vocab: [
            V('critic', 'ناقد', 'اسم', '/ˈkrɪtɪk/', 'A critic wrote that his food had become boring.', 'كتب ناقد أن طعامه أصبح مملاً.'),
            V('argue', 'يجادل', 'فعل', '/ˈɑːrɡjuː/', 'Yusuf did not argue with the critic.', 'لم يجادل يوسف الناقد.'),
            V('admit', 'يعترف', 'فعل', '/ədˈmɪt/', 'He admitted that some dishes were not good.', 'اعترف أن بعض الأطباق لم تكن جيدة.'),
            V('praise', 'مدح', 'اسم / فعل', '/preɪz/', 'Praise does not clean you.', 'المدح لا ينظفك.'),
            V('criticism', 'نقد', 'اسم', '/ˈkrɪtɪsɪzəm/', 'Criticism does not break you.', 'النقد لا يكسرك.'),
            V('excellent', 'ممتاز', 'صفة', '/ˈeksələnt/', 'Some dishes were excellent.', 'كانت بعض الأطباق ممتازة.'),
            V('kitchen', 'مطبخ', 'اسم', '/ˈkɪtʃɪn/', 'I do care about this kitchen.', 'أنا أهتم فعلاً بهذا المطبخ.'),
            V('ignore', 'يتجاهل', 'فعل', '/ɪɡˈnɔːr/', 'His friends told him to ignore the critic.', 'قال أصدقاؤه إن يتجاهل الناقد.')
          ],
          grammar: [
            G('do / did التوكيدية', 'Emphatic do / did', [
              'do / does / did + مصدر للتوكيد: I do care. / He did work hard. / She does admit it. وتُستخدم للرد على الشك: I do listen!',
              'التوكيد بعد النفي: He did not argue; he did listen. وفي الأمر: Do sit down. / Do be careful.',
              'لا تُستخدم مع be أو النواقص: (خطأ) I do am proud → I am proud. / (خطأ) She does can swim → She can swim. وبعد did النافية مصدر: He did not argue.'
            ], [
              E('I do believe you.', 'أنا أصدقك فعلاً.', 'do + مصدر'),
              E('She did finish the work, even if late.', 'أنهت العمل فعلاً، وإن كان متأخراً.', 'did + مصدر')
            ])
          ],
          mistakes: [
            M('I did worked hard for twenty years.', 'I did work hard for twenty years.', 'بعد did مصدر.'),
            M('He does not argued with the critic.', 'He did not argue with the critic.', 'بعد did not مصدر.'),
            M('I do am proud of this kitchen.', 'I am proud of this kitchen.', 'لا نستخدم do مع be.'),
            M('She do changed everything.', 'She did change everything.', 'الماضي: did + مصدر.')
          ],
          dialogues: [
            DLG('يوسف وصديقه', 'في المطبخ بعد مقال الناقد', [
              ['الصديق', 'The critic says your food is boring. Ignore her!', 'الناقدة تقول إن طعامك ممل. تجاهلها!'],
              ['يوسف', 'I do care about this kitchen, so I will not ignore her.', 'أنا أهتم فعلاً بهذا المطبخ، لذلك لن أتجاهلها.'],
              ['الصديق', 'You did work hard for twenty years. Why listen now?', 'لقد عملت بجد فعلاً عشرين عاماً. لماذا تستمع الآن؟'],
              ['يوسف', 'Because hard work does not always mean good work. I did something harder: I cooked every dish again.', 'لأن العمل الجاد لا يعني دائماً عملاً جيداً. فعلت شيئاً أصعب: طهوت كل طبق من جديد.'],
              ['الصديق', 'And did you admit the bad ones?', 'وهل اعترفت بالسيئة منها؟'],
              ['يوسف', 'I did. Praise does not clean you, and criticism does not break you.', 'فعلت. المدح لا ينظفك، والنقد لا يكسرك.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل للرد على الشك: \"You never listen!\" \"I ____ listen.\"', ['do', 'am', 'did', 'does'], 0, 'الرد في المضارع مع I: do + مصدر.'),
            X.mcq('vocabulary', 'ما معنى «praise»؟', ['مدح', 'نقد', 'اعتراف', 'مطبخ'], 0, 'praise = مدح أو إطراء.'),
            X.fill('grammar', 'أكمل بالشكل الصحيح بعد did:', 'She ____ (change) everything.', 'did change', 'did + مصدر للتوكيد.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['He', 'did', 'not', 'argue;', 'he', 'did', 'listen.'], 'did not + مصدر، ثم did + مصدر للتوكيد.'),
            X.translate('ترجم إلى الإنجليزية: «أنا أؤمن بذلك الآن فعلاً.»', 'I do believe that now.', 'do + مصدر للتوكيد.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'The friends told him to ignore the critic, but he did listen, and he did change the menu; praise does not clean you, and criticism does not break you.', ['قال له الأصدقاء إن يتجاهل الناقد، لكنه استمع فعلاً وغيّر القائمة فعلاً؛ المدح لا ينظفك والنقد لا يكسرك', 'تجاهل الناقد ولم يغيّر شيئاً، لأن المدح يكفيه', 'غيّر القائمة لأن الناقد مدح طعامه بشدة', 'الأصدقاء هم الذين غيّروا القائمة بعد أن تجاهل الناقد'],
              0, 'did listen / did change = توكيد، does not clean / does not break = نفي.'),             X.correct('صحّح الخطأ في الجملة التالية:', 'I do am proud of this kitchen.', 'I am proud of this kitchen.', 'لا نستخدم do مع be.'),
            X.writing('اكتب ثلاث جمل تؤكد فيها أفعالاً مختلفة مستخدماً do / did.', 12, ['do', 'did'], 'I do enjoy this book. She did help me yesterday. They do not have much money, but they do care.', 'do / does / did + مصدر للتوكيد.'),
            X.speaking('انطق الجملة موضحاً التوكيد:', 'I do care, and I did change. Praise does not clean you, and criticism does not break you.', 'أبرز do ثم did ثم does not في الجملتين.')
          ],
          homework: 'اكتب خمس جمل تؤكد فيها أفعالاً في المضارع والماضي مستخدماً do / did. ثم شاهد القصة الحادية والثلاثين في C1 عند 98:38:01.'
        }),

        L('اللمسة الأخيرة: تقديم العناصر للتوكيد', 'The Finishing Touch: Fronting for emphasis', {
          story: { n: 32, t: 356557, titleEn: 'The Finishing Touch', titleAr: 'اللمسة الأخيرة', book: 'The Power of Habit', rule: 'Fronting for emphasis' },
          objectives: [
            'مراجعة تقديم المفعول به للتوكيد دون تكرار الضمير.',
            'مراجعة تقديم الصفة مع though / as بمعنى «رغم أن».',
            'تقديم الظرف والزمن للتوكيد أو لبناء قصة.',
            'وصف عادة صغيرة تكرر يومياً بأسلوب أدبي.',
          ],
          sections: [
            S('التقديم: ضع ما تريد إبرازه أولاً', [
              'تقديم المفعول: The finishing touch, he never forgot. (بدل He never forgot the finishing touch). / A table, he could build in a day. / The drawer, he opened and closed ten times. ولا نكرر الضمير: (خطأ) The drawer, he opened it ten times → he opened ten times.',
              'تقديم الصفة مع though / as: Tired though he was, he sanded every corner. / Annoying as it was, I watched him. / Boring as it is, it works.',
              'تقديم الظرف: After dinner, he returned to the workshop. / Slowly, he closed the drawer. / In the end, the small habit was the most important.',
              'لماذا؟ للتوكيد والتناقض والإيقاع الأدبي. وهو أكثر شيوعاً في الكتابة الرسمية والأدبية. لا تبالغ فيه في المحادثة اليومية: (عادي) I read the last sentence three times. → (مؤكد) The last sentence, I read three times.'
            ]),
            S('قصة قصيرة: اللمسة الأخيرة', [
              'My father was a carpenter, and the last touch, he never forgot. A table, he could build in a day. But the finishing touch, he took two hours for. \"This part nobody sees,\" I said. \"Exactly,\" he answered. \"That is why I do it.\" Tired though he was, he sanded every corner. The drawer, he opened and closed ten times. Annoying as it was, I watched him. Years later, I understood. The finishing touch is a habit: small, invisible, repeated. Now, when I write, the last sentence, I read it three times. Boring as it is, it works.',
              'كان أبي نجاراً، واللمسة الأخيرة، لم ينسها قط. الطاولة، كان يستطيع بناؤها في يوم. لكن اللمسة الأخيرة، كان يستغرق فيها ساعتين. قلت: «هذا الجزء لا يراه أحد». أجاب: «بالضبط. لهذا أفعله». رغم تعبه، كان يصنفر كل زاوية. الدرج، كان يفتحه ويغلقه عشر مرات. رغم إزعاج ذلك، كنت أشاهده. بعد سنوات، فهمت. اللمسة الأخيرة عادة: صغيرة، غير مرئية، متكررة. الآن، عندما أكتب، الجملة الأخيرة، أقرأها ثلاث مرات. رغم ملل ذلك، إنه ينفع.',
              'لاحظ: the last touch, he never forgot / A table, he could build / The drawer, he opened and closed (تقديم المفعول بلا ضمير)، Tired though he was / Annoying as it was / Boring as it is (صفة مقدّمة + though/as)، Now, when I write، Slowly (ظرف مقدّم).',
            ])
          ],
          examples: [
            E('The finishing touch, he never forgot.', 'اللمسة الأخيرة، لم ينسها قط.', 'تقديم المفعول بلا تكرار الضمير'),
            E('A table, he could build in a day.', 'الطاولة، كان يستطيع بناؤها في يوم.', 'تقديم المفعول'),
            E('Tired though he was, he sanded every corner.', 'رغم تعبه، صنفر كل زاوية.', 'صفة + though'),
            E('The drawer, he opened and closed ten times.', 'الدرج، فتحه وأغلقه عشر مرات.', 'تقديم المفعول'),
            E('Boring as it is, it works.', 'رغم ملله، إنه ينفع.', 'صفة + as')
          ],
          pron: [
            P('carpenter', '/ˈkɑːrpəntər/', 'كار-پِن-تَر', 'النبر على الأول'),
            P('finish', '/ˈfɪnɪʃ/', 'فِ-نِش', 'النبر على الأول'),
            P('sand', '/sænd/', 'ساند', 'الحركة /æ/'),
            P('drawer', '/drɔːr/', 'درور', 'حرف w صامت'),
            P('boring', '/ˈbɔːrɪŋ/', 'بور-ينگ', 'النبر على الأول'),
            P('corner', '/ˈkɔːrnər/', 'كور-نَر', 'النبر على الأول')
          ],
          vocab: [
            V('carpenter', 'نجار', 'اسم', '/ˈkɑːrpəntər/', 'My father was a carpenter.', 'كان أبي نجاراً.'),
            V('finish', 'لمسة نهائية / ينهي', 'اسم / فعل', '/ˈfɪnɪʃ/', 'The finishing touch took two hours.', 'استغرقت اللمسة الأخيرة ساعتين.'),
            V('sand', 'يصنفر', 'فعل', '/sænd/', 'He sanded every corner.', 'صنفر كل زاوية.'),
            V('drawer', 'درج', 'اسم', '/drɔːr/', 'He opened and closed the drawer ten times.', 'فتح الدرج وأغلقه عشر مرات.'),
            V('boring', 'ممل', 'صفة', '/ˈbɔːrɪŋ/', 'Boring as it is, it works.', 'رغم ملله، إنه ينفع.'),
            V('corner', 'زاوية', 'اسم', '/ˈkɔːrnər/', 'He sanded every corner of the table.', 'صنفر كل زاوية في الطاولة.'),
            V('repeat', 'يكرر', 'فعل', '/rɪˈpiːt/', 'The habit is small and repeated.', 'العادة صغيرة ومتكررة.'),
            V('invisible', 'غير مرئي', 'صفة', '/ɪnˈvɪzəbl/', 'The finishing touch is invisible.', 'اللمسة الأخيرة غير مرئية.')
          ],
          grammar: [
            G('تقديم العناصر للتوكيد', 'Fronting for emphasis', [
              'تقديم المفعول: The drawer, he opened ten times. (بلا ضمير) / A table, he could build in a day.',
              'تقديم الصفة مع though / as = رغم أن: Tired though he was, he continued. / Boring as it is, it works.',
              'تقديم الظرف: Slowly, he closed the drawer. / In the end, the habit mattered most. وللتوكيد في الكتابة أكثر من الكلام اليومي.'
            ], [
              E('That mistake, I will never repeat.', 'ذلك الخطأ، لن أكرره أبداً.', 'تقديم المفعول'),
              E('Hard though it was, she finished.', 'رغم صعوبته، أنهت.', 'صفة + though')
            ])
          ],
          mistakes: [
            M('The drawer, he opened it ten times.', 'The drawer, he opened ten times.', 'لا نكرر الضمير بعد المفعول المقدّم.'),
            M('Tired although he was, he continued.', 'Tired though he was, he continued.', 'الصفة المقدّمة تأخذ though / as.'),
            M('Boring although it is, it works.', 'Boring as it is, it works.', 'as / though مع الصفة المقدّمة.'),
            M('The last touch, he never forgot it.', 'The last touch, he never forgot.', 'لا ضمير بعد المفعول المقدّم.')
          ],
          dialogues: [
            DLG('الأب والابن', 'في ورشة النجارة', [
              ['الابن', 'Dad, the table is ready. Why are you still working?', 'أبي، الطاولة جاهزة. لماذا ما زلت تعمل؟'],
              ['الأب', 'The finishing touch, I never forget. Tired though I am, I sand every corner.', 'اللمسة الأخيرة، لا أنساها أبداً. رغم تعبي، أصنفر كل زاوية.'],
              ['الابن', 'But nobody sees this part!', 'لكن لا أحد يرى هذا الجزء!'],
              ['الأب', 'Exactly. That is why I do it. The drawer, I open and close ten times.', 'بالضبط. لهذا أفعله. الدرج، أفتحه وأغلقه عشر مرات.'],
              ['الابن', 'Annoying as it is, I watch you. Why ten times?', 'رغم إزعاج ذلك، أشاهدك. لماذا عشر مرات؟'],
              ['الأب', 'Because a habit is repeated, or it is nothing. Boring as it is, it works.', 'لأن العادة تتكرر، أو لا تكون شيئاً. رغم مللها، إنها تنفع.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل بالتقديم الصحيح: The drawer, he ____ ten times.', ['opened', 'opened it', 'it opened', 'opens it'], 0, 'بلا تكرار الضمير بعد المفعول المقدّم.'),
            X.mcq('vocabulary', 'ما معنى «carpenter»؟', ['نجار', 'حداد', 'خبّاز', 'مزارع'], 0, 'carpenter = من يعمل بالخشب.'),
            X.fill('grammar', 'أكمل بالكلمة المناسبة بعد الصفة المقدّمة:', 'Tired ____ he was, he continued.', 'though', 'Tired though he was = رغم تعبه.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['A', 'table,', 'he', 'could', 'build', 'in', 'a', 'day.'], 'تقديم المفعول A table.'),
            X.translate('ترجم إلى الإنجليزية: «رغم ملله، إنه ينفع.»', 'Boring as it is, it works.', 'صفة + as + جملة.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'The finishing touch, he never forgot: tired though he was, he sanded every corner, and the drawer, he opened ten times.', ['اللمسة الأخيرة، لم ينسها: رغم تعبه صنفر كل زاوية، والدرج فتحه عشر مرات', 'نسي اللمسة الأخيرة، لأنه كان متعباً، فترك الدرج مفتوحاً', 'الدرج، فتحه مرة واحدة، لأن التصنيفر كان سهلاً', 'الطاولة، لم يستطع بناؤها في يوم، فطلب المساعدة'],
              0, 'تقديم المفعول + though + جملة.')
            ,
            X.correct('صحّح الخطأ في الجملة التالية:', 'Tired although he was, he continued.', 'Tired though he was, he continued.', 'الصفة المقدّمة تأخذ though / as.'),
            X.writing('اكتب ثلاث جمل بتقديم المفعول أو الصفة للتوكيد.', 12, ['this', 'though'], 'This song, I will never forget. Tired though I was, I finished my homework. The old book, my father gave me.'),
            X.speaking('انطق الجملة موضحاً التقديم:', 'The finishing touch, he never forgot, and tired though he was, he kept working.', 'قف وقفة قصيرة بعد العنصر المقدّم.')
          ],
          homework: 'اكتب خمس جمل بتقديم عناصر للتوكيد (مفعول، صفة، ظرف). ثم شاهد القصة الثانية والثلاثين في C1 عند 99:02:37.'
        }),

        L('آلة الموهبة: الماضي غير الواقعي', 'The Talent Machine: Unreal past', {
          story: { n: 33, t: 357941, titleEn: 'The Talent Machine', titleAr: 'آلة الموهبة', book: 'Mindset', rule: 'Unreal past' },
          objectives: [
            'مراجعة wish / if only + الماضي البسيط والماضي التام.',
            'مراجعة it\'s (high) time + الماضي البسيط.',
            'مراجعة suppose / supposing + الماضي و would rather + مصدر.',
            'استخدام as if / as though + الماضي للافتراض غير الواقعي.',
          ],
          sections: [
            S('الماضي غير الواقعي: مراجعة', [
              'wish / if only + الماضي البسيط = تمنٍّ في الحاضر: She wished she were naturally good at math. / If only I had more time. wish / if only + الماضي التام = ندم على الماضي: If only I had started earlier!',
              'it\'s (high) time + الماضي البسيط = حان الوقت: It\'s time you stopped waiting for talent. / It\'s high time we left. suppose / supposing + الماضي = افتراض: Suppose you practised one hour a day. What would happen? / Supposing I had started at six, I would be great now.',
              'would rather + مصدر = أفضل: I would rather sleep than study. (بلا to). as if / as though + الماضي = كأن: It was as if the numbers were a foreign language. (were رسمية).',
              'أخطاء: (خطأ) If only I started earlier! → I had started earlier (ندم على الماضي). (خطأ) It\'s time you stop. → stopped. (خطأ) Suppose you practise. → practised (افتراض). (خطأ) I would rather to sleep. → rather sleep.'
            ]),
            S('قصة قصيرة: آلة الموهبة', [
              'Maya wished she were naturally good at math. If only I had started earlier, she thought. Her teacher, Ms. Rania, listened and said: \"It\'s time you stopped waiting for talent. Suppose you practised one hour a day for a month. What would happen?\" Maya laughed. \"I would still be bad.\" \"Would you? Or would you be better?\" Maya tried. Some days it was as if the numbers were a foreign language. She would rather sleep than study, but she kept one hour. A month later, her test was better. \"I wish I had known this earlier,\" she said. \"But it\'s high time I stopped saying that. Supposing I had started at six, I would be great now. But I am not six, and I can still improve.\" Ms. Rania smiled. \"Talent is not a door you find. It is a machine you build.\"',
              'تمنت مايا لو كانت جيدة في الرياضيات بطبيعتها. فكرت: ليتني بدأت أبكر. استمعت معلمتها السيدة رانيا وقالت: «حان الوقت لتتوقفي عن انتظار الموهبة. افترضي أنك تدربت ساعة يومياً لشهر. ماذا سيحدث؟» ضحكت مايا: «سأبقى سيئة». «هل أنت متأكدة؟ أم ستكونين أفضل؟» جرّبت مايا. في بعض الأيام كان الأمر كأن الأرقام لغة أجنبية. كانت تفضّل النوم على الدراسة، لكنها حافظت على ساعة. بعد شهر، كانت نتيجتها في الاختبار أفضل. قالت: «أتمنى لو عرفت هذا أبكر». «لكن حان الوقت لأن أتوقف عن قول ذلك. لو بدأت في السادسة، لكنت رائعة الآن. لكنني لست في السادسة، وما زلت أستطيع التحسن». ابتسمت السيدة رانيا: «الموهبة ليست باباً تجده. إنها آلة تبنيها».',
              'لاحظ: wished she were / If only I had started / It\'s time you stopped / Suppose you practised / it was as if the numbers were / I would rather sleep than study / I wish I had known / it\'s high time I stopped / Supposing I had started... I would be / can still improve (أمنيات وافتراضات غير واقعية).',
            ])
          ],
          examples: [
            E('She wished she were naturally good at math.', 'تمنت لو كانت جيدة في الرياضيات بطبيعتها.', 'wish + were'),
            E('If only I had started earlier!', 'ليتني بدأت أبكر!', 'if only + past perfect'),
            E('It\'s time you stopped waiting for talent.', 'حان الوقت لتتوقفي عن انتظار الموهبة.', 'it\'s time + الماضي'),
            E('Suppose you practised one hour a day.', 'افترض أنك تدربت ساعة يومياً.', 'suppose + الماضي'),
            E('I would rather sleep than study.', 'أفضّل النوم على الدراسة.', 'would rather + مصدر'),
            E('It was as if the numbers were a foreign language.', 'كان الأمر كأن الأرقام لغة أجنبية.', 'as if + الماضي')
          ],
          pron: [
            P('talent', '/ˈtælənt/', 'تا-لِنت', 'النبر على الأول'),
            P('naturally', '/ˈnætʃrəli/', 'نات-شَرَ-لي', 'النبر على الأول'),
            P('suppose', '/səˈpoʊz/', 'سَ-پووز', 'النبر على الثاني'),
            P('practise', '/ˈpræktɪs/', 'پراك-تِس', 'النبر على الأول'),
            P('improve', '/ɪmˈpruːv/', 'إم-پروڤ', 'النبر على الثاني'),
            P('machine', '/məˈʃiːn/', 'مَ-شين', 'النبر على الثاني')
          ],
          vocab: [
            V('talent', 'موهبة', 'اسم', '/ˈtælənt/', 'It\'s time you stopped waiting for talent.', 'حان الوقت لتتوقفي عن انتظار الموهبة.'),
            V('naturally', 'بطبيعة الحال / طبيعياً', 'ظرف', '/ˈnætʃrəli/', 'She wished she were naturally good at math.', 'تمنت لو كانت جيدة في الرياضيات بطبيعتها.'),
            V('suppose', 'افترض', 'فعل', '/səˈpoʊz/', 'Suppose you practised one hour a day.', 'افترض أنك تدربت ساعة يومياً.'),
            V('practise', 'يتدرب', 'فعل', '/ˈpræktɪs/', 'She practised every day for a month.', 'تدربت كل يوم شهراً.'),
            V('improve', 'يتحسن', 'فعل', '/ɪmˈpruːv/', 'I can still improve.', 'ما زلت أستطيع التحسن.'),
            V('machine', 'آلة', 'اسم', '/məˈʃiːn/', 'Talent is a machine you build.', 'الموهبة آلة تبنيها.'),
            V('wish', 'يتمنى', 'فعل', '/wɪʃ/', 'Maya wished she were good at math.', 'تمنت مايا لو كانت جيدة في الرياضيات.'),
            V('rather', 'بدلاً / أفضّل', 'ظرف', '/ˈræðər/', 'I would rather sleep than study.', 'أفضّل النوم على الدراسة.')
          ],
          grammar: [
            G('الماضي غير الواقعي', 'Unreal past', [
              'wish / if only + الماضي البسيط (الحاضر) أو الماضي التام (الماضي): I wish I were taller. / If only I had started earlier!',
              'it\'s (high) time + الماضي: It\'s time you stopped. / It\'s high time we left. / suppose / supposing + الماضي: Suppose you practised. / Supposing I had started at six, I would be great.',
              'would rather + مصدر (بلا to): I would rather sleep. و as if / as though + الماضي: It was as if the numbers were a foreign language.'
            ], [
              E('I wish I had more time.', 'أتمنى لو كان لديّ وقت أكثر.', 'wish + الماضي البسيط'),
              E('It\'s time we went home.', 'حان وقت عودتنا.', 'it\'s time + الماضي')
            ])
          ],
          mistakes: [
            M('If only I started earlier!', 'If only I had started earlier!', 'ندم على الماضي → had + p.p.'),
            M('It\'s time you stop waiting.', 'It\'s time you stopped waiting.', 'it\'s time + الماضي البسيط.'),
            M('Suppose you practise one hour a day.', 'Suppose you practised one hour a day.', 'افتراض غير واقعي → الماضي.'),
            M('I would rather to sleep than study.', 'I would rather sleep than study.', 'would rather + مصدر بلا to.')
          ],
          dialogues: [
            DLG('مايا ومعلمتها', 'بعد نتيجة الاختبار', [
              ['مايا', 'I wished I were naturally good at math, but I am not.', 'تمنيت لو كنت جيدة في الرياضيات بطبيعتي، لكنني لست كذلك.'],
              ['المعلمة', 'Suppose you practised one hour a day. What would happen?', 'افترضي أنك تدربت ساعة يومياً. ماذا سيحدث؟'],
              ['مايا', 'I would still be bad… or maybe better? It\'s time I stopped waiting for talent.', 'سأبقى سيئة… أو ربما أفضل؟ حان الوقت لأتوقف عن انتظار الموهبة.'],
              ['المعلمة', 'I would rather you tried than you worried. It was as if the numbers were a foreign language, right?', 'أفضّل أن تجرّبي بدلاً من أن تقلقي. كان الأمر كأن الأرقام لغة أجنبية، صحيح؟'],
              ['مايا', 'Exactly. If only I had started earlier!', 'بالضبط. ليتني بدأت أبكر!'],
              ['المعلمة', 'Supposing you had started at six, you would be great now. But talent is a machine you build, not a door you find.', 'لو بدأتِ في السادسة، لكنتِ رائعة الآن. لكن الموهبة آلة تبنيها، لا باب تجده.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: It\'s time you ____ waiting for talent.', ['stopped', 'stop', 'will stop', 'have stopped'], 0, 'it\'s time + الماضي البسيط.'),
            X.mcq('vocabulary', 'ما معنى «improve»؟', ['يتحسن', 'ينتظر', 'يفترض', 'يتباهى'], 0, 'improve = يصبح أفضل.'),
            X.fill('grammar', 'أكمل بالشكل الصحيح (start):', 'If only I ____ earlier!', 'had started', 'ندم على الماضي: had + p.p.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['I', 'would', 'rather', 'sleep', 'than', 'study.'], 'would rather + مصدر + than.'),
            X.translate('ترجم إلى الإنجليزية: «كان الأمر كأن الأرقام لغة أجنبية.»', 'It was as if the numbers were a foreign language.', 'as if + الماضي.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Suppose you practised one hour a day; it\'s time you stopped waiting for talent, and if only you had started earlier, you would be great now.', ['افترض أنك تدربت ساعة يومياً؛ حان الوقت لتتوقف عن انتظار الموهبة، وليتك بدأت أبكر لكنت رائعاً الآن', 'افترض أنك نمت ساعة إضافية؛ الموهبة تأتي وحدها، ولا داعي للتدريب', 'لأنك بدأت أبكر، أنت رائع الآن، ولا تحتاج إلى التدريب', 'الموهبة باب تجده، وليس آلة تبنيها، لذلك لا يمكن التحسن'],
              0, 'Suppose + الماضي / it\'s time + الماضي / if only + had done.')
            ,
            X.correct('صحّح الخطأ في الجملة التالية:', 'I would rather to sleep than study.', 'I would rather sleep than study.', 'would rather + مصدر بلا to.'),
            X.writing('اكتب ثلاث جمل بأمنيات وافتراضات مستخدماً wish / if only / suppose / it\'s time.', 14, ['wish', 'time'], 'I wish I spoke three languages. If only I had started earlier! Suppose I studied an hour a day, I would improve. It\'s time I stopped waiting.'),
            X.speaking('انطق الجملة موضحاً الافتراض:', 'I wish I had started earlier, suppose I practised daily, and it\'s time I stopped waiting.', 'أبرز had started ثم practised ثم stopped.')
          ],
          homework: 'اكتب خمس جمل بأمنيات وافتراضات غير واقعية مستخدماً wish / if only / suppose / it\'s time / would rather. ثم شاهد القصة الثالثة والثلاثين في C1 عند 99:25:41.'
        }),

        L('القليل الحيوي: المستقبل في الماضي', 'The Vital Few: Future in the past', {
          story: { n: 34, t: 359637, titleEn: 'The Vital Few', titleAr: 'القليل الحيوي', book: 'The 80/20 Principle', rule: 'Future in the past' },
          objectives: [
            'مراجعة was/were going to + مصدر للخطة في الماضي.',
            'مراجعة was/were about to + مصدر للحدث الوشيك.',
            'مراجعة was/were to + مصدر للأحداث المقررة أو المكتوبة.',
            'مراجعة would + مصدر للنتيجة المتوقعة آنذاك.',
          ],
          sections: [
            S('المستقبل في الماضي: مراجعة', [
              'was/were going to + مصدر = خطة أو نية: He was going to check every machine. / They were going to buy ten new machines.',
              'was/were about to + مصدر = كان على وشك: He was about to give up when he found the pattern. / They were about to spend a lot of money.',
              'was/were to + مصدر = مكتوب أو مقرر: He was to remember that chart for years. / The manager was to ignore it at first. و would + مصدر = نتيجة متوقعة: He would find the answer.',
              'الفرق: going to (نية)، about to (وشيك جداً)، was to (مقرر/تاريخي)، would (نتيجة). ولا نخلط: (خطأ) was about to gave → to give. (خطأ) was going to checks → check. (خطأ) was to remembered → to remember.'
            ]),
            S('قصة قصيرة: القليل الحيوي', [
              'Samir was going to check every machine in the factory, one by one. He had planned to spend a month on it. But after five days, he was about to give up: most machines seemed fine. Then he drew a simple chart. Twenty machines caused eighty problems! He was to remember that chart for years. The factory manager was going to ignore it, but Samir showed him the numbers. \"Most of our time, we were fixing the wrong machines,\" Samir said. They were about to buy ten new machines, but instead they repaired the vital few. A year later, the factory was twice as productive. \"The next time,\" Samir said, \"I will not start with everything. I will start with the 20%.\"',
              'كان سمير ينوي فحص كل آلة في المصنع، واحدة تلو الأخرى. كان قد خطط لقضاء شهر على ذلك. لكن بعد خمسة أيام، كان على وشك الاستسلام: بدت معظم الآلات سليمة. ثم رسم مخططاً بسيطاً. عشرون آلة سببت ثمانين مشكلة! كان مقدراً له أن يتذكر ذلك المخطط سنوات. كان مدير المصنع ينوي تجاهله، لكن سمير أراه الأرقام. قال سمير: «معظم وقتنا، كنا نصلح الآلات الخاطئة». كانوا على وشك شراء عشر آلات جديدة، لكنهم أصلحوا القليل الحيوي بدلاً منها. بعد عام، كان المصنع مضاعف الإنتاجية. قال سمير: «في المرة القادمة، لن أبدأ بكل شيء. سأبدأ بالـ 20%».',
              'لاحظ: was going to check / was going to ignore (نية)، was about to give up / were about to buy (وشيك)، was to remember (مقرر/تاريخي)، would find (نتيجة متوقعة).',
            ])
          ],
          examples: [
            E('He was going to check every machine.', 'كان ينوي فحص كل آلة.', 'was going to = خطة'),
            E('He was about to give up when he found the pattern.', 'كان على وشك الاستسلام عندما وجد النمط.', 'was about to = وشيك'),
            E('He was to remember that chart for years.', 'كان مقدراً له أن يتذكر ذلك المخطط سنوات.', 'was to = مقرر/تاريخي'),
            E('They were about to buy ten new machines.', 'كانوا على وشك شراء عشر آلات جديدة.', 'about to + مصدر'),
            E('I will not start with everything.', 'لن أبدأ بكل شيء.', 'مستقبل بسيط في الحاضر')
          ],
          pron: [
            P('machine', '/məˈʃiːn/', 'مَ-شين', 'النبر على الثاني'),
            P('chart', '/tʃɑːrt/', 'تشارت', 'النهاية /ɑːrt/'),
            P('pattern', '/ˈpætərn/', 'پا-تَرن', 'النبر على الأول'),
            P('vital', '/ˈvaɪtl/', 'ڤاي-تِل', 'النبر على الأول'),
            P('productive', '/prəˈdʌktɪv/', 'پرَ-دَك-تِڤ', 'النبر على الثاني'),
            P('ignore', '/ɪɡˈnɔːr/', 'إگ-نور', 'النبر على الثاني')
          ],
          vocab: [
            V('machine', 'آلة', 'اسم', '/məˈʃiːn/', 'He was going to check every machine.', 'كان ينوي فحص كل آلة.'),
            V('chart', 'مخطط بياني', 'اسم', '/tʃɑːrt/', 'He drew a simple chart.', 'رسم مخططاً بسيطاً.'),
            V('pattern', 'نمط', 'اسم', '/ˈpætərn/', 'He found a clear pattern.', 'وجد نمطاً واضحاً.'),
            V('vital', 'حيوي / أساسي', 'صفة', '/ˈvaɪtl/', 'They repaired the vital few.', 'أصلحوا القليل الحيوي.'),
            V('productive', 'منتج / مثمر', 'صفة', '/prəˈdʌktɪv/', 'The factory was twice as productive.', 'كان المصنع مضاعف الإنتاجية.'),
            V('ignore', 'يتجاهل', 'فعل', '/ɪɡˈnɔːr/', 'The manager was going to ignore it.', 'كان المدير ينوي تجاهله.'),
            V('problem', 'مشكلة', 'اسم', '/ˈprɑːbləm/', 'Twenty machines caused eighty problems.', 'عشرون آلة سببت ثمانين مشكلة.'),
            V('factory', 'مصنع', 'اسم', '/ˈfæktri/', 'He worked in a big factory.', 'كان يعمل في مصنع كبير.')
          ],
          grammar: [
            G('المستقبل في الماضي', 'Future in the past', [
              'was/were going to + مصدر = نية أو خطة: He was going to check every machine.',
              'was/were about to + مصدر = وشيك: He was about to give up.',
              'was/were to + مصدر = مقرر أو مكتوب: He was to remember that chart. / would + مصدر = نتيجة متوقعة: He would find it.'
            ], [
              E('She was about to leave when he called.', 'كانت على وشك المغادرة عندما اتصل.', 'was about to + مصدر'),
              E('We were to meet at six, but nobody came.', 'كان مقرراً أن نلتقي في السادسة، لكن لم يأتِ أحد.', 'was to + مصدر')
            ])
          ],
          mistakes: [
            M('He was going to checks every machine.', 'He was going to check every machine.', 'بعد going to مصدر.'),
            M('He was about to gave up.', 'He was about to give up.', 'about to + مصدر.'),
            M('He was to remembered it.', 'He was to remember it.', 'was to + مصدر.'),
            M('They were about buying machines.', 'They were about to buy machines.', 'about to + مصدر.')
          ],
          dialogues: [
            DLG('سمير والمدير', 'في مكتب المصنع', [
              ['المدير', 'You were going to check every machine, Samir. Why did you stop after five days?', 'كنت تنوي فحص كل آلة يا سمير. لماذا توقفت بعد خمسة أيام؟'],
              ['سمير', 'I was about to give up, but then I drew a chart: twenty machines caused eighty problems!', 'كنت على وشك الاستسلام، لكنني رسمت مخططاً: عشرون آلة سببت ثمانين مشكلة!'],
              ['المدير', 'You were to remember that, I hope.', 'كنت لتتذكر ذلك، كما آمل.'],
              ['سمير', 'I will never forget it. We were about to buy ten new machines, but the vital few needed repair.', 'لن أنساه أبداً. كنا على وشك شراء عشر آلات جديدة، لكن القليل الحيوي كان يحتاج إصلاحاً.'],
              ['المدير', 'And I was going to ignore your chart. I am glad I did not.', 'وكنت أنوي تجاهل مخططك. أنا سعيد لأنني لم أفعل.'],
              ['سمير', 'Next time, I will start with the 20%.', 'في المرة القادمة، سأبدأ بالـ 20%.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: He ____ give up when he found the pattern.', ['was about to', 'was going', 'is about to', 'were about to'], 0, 'was about to + مصدر = كان على وشك.'),
            X.mcq('vocabulary', 'ما معنى «vital»؟', ['حيوي / أساسي', 'كبير', 'قديم', 'بطيء'], 0, 'vital = ضروري أو أساسي.'),
            X.fill('grammar', 'أكمل بالفعل (remember) بالشكل الصحيح:', 'He was to ____ that chart for years.', 'remember', 'was to + مصدر.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['They', 'were', 'about', 'to', 'buy', 'ten', 'new', 'machines.'], 'about to + مصدر.'),
            X.translate('ترجم إلى الإنجليزية: «كان ينوي فحص كل آلة.»', 'He was going to check every machine.', 'was going to = نية.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'He was about to give up, but he drew a chart: twenty machines caused eighty problems, so they repaired the vital few instead of buying new machines.', ['كان على وشك الاستسلام، لكنه رسم مخططاً: عشرون آلة سببت ثمانين مشكلة، فأصلحوا القليل الحيوي بدلاً من شراء آلات جديدة', 'اشتروا عشر آلات جديدة لأن عشرين آلة كانت سليمة تماماً', 'لم يرسم أي مخطط وتوقف عن العمل بعد خمسة أيام', 'المدير أصلح عشرين آلة ثم اشترى آلات جديدة'],
              0, 'was about to give up / was to / were about to buy = نية ووشيك في الماضي.')
            ,
            X.correct('صحّح الخطأ في الجملة التالية:', 'He was about to gave up.', 'He was about to give up.', 'about to + مصدر.')
            ,
            X.writing('اكتب ثلاث جمل عن خطط ونيات كانت لك في الماضي مستخدماً was/were going to و was/were about to.', 14, ['was', 'were'], 'I was going to visit my friend, but I got sick. We were about to leave when the bus arrived. I was to meet him at six, but he was late.'),
            X.speaking('انطق الجملة موضحاً النية والوشيك:', 'He was going to check everything, he was about to give up, and he was to remember the chart.', 'أبرز going to ثم about to ثم was to.')
          ],
          homework: 'اكتب خمس جمل بأحداث وخطوات في الماضي مستخدماً صيغ المستقبل في الماضي. ثم شاهد القصة الرابعة والثلاثين في C1 عند 99:53:57.'
        }),

        L('الكلمة الناقصة: الحذف والاستبدال', 'The Missing Word: Ellipsis and substitution', {
          story: { n: 35, t: 361029, titleEn: 'The Missing Word', titleAr: 'الكلمة الناقصة', book: 'Outliers', rule: 'Ellipsis and substitution' },
          objectives: [
            'مراجعة الحذف بعد الفعل المساعد (and I do too / but I didn\'t).',
            'مراجعة الاستبدال بـ so / not (I think so / I hope not).',
            'مراجعة do / does / did و neither / nor كبدائل.',
            'استخدام one / ones لتجنب تكرار الاسم.',
          ],
          sections: [
            S('الحذف والاستبدال: مراجعة نهائية', [
              'الحذف بعد المساعد: She can sing, and he can too. / They could have added it, but they didn\'t. / Some readers needed it, and now they have it.',
              'الاستبدال بـ do / so / not: So do I. / I think so. / I hope not. / The old translators didn\'t think so. و neither / nor: Neither did the printers. / She didn\'t stop, and nor did he.',
              'الاستبدال بالاسم: one / ones: I like the red one. / The old ones knew it, but the young ones don\'t. / the ones who need more.',
              'أخطاء: (خطأ) I think yes → I think so. (خطأ) I hope no → I hope not. (خطأ) Neither the printers did → Neither did the printers. (خطأ) They could have added it, but they didn\'t add. → but they didn\'t.'
            ]),
            S('قصة قصيرة: الكلمة الناقصة', [
              'Lina read the old manuscript twice. One word was missing, and she knew which one. \"I think the missing word is \'together\',\" she said. \"So do I,\" said the professor. \"But the old translators didn\'t think so, and neither did the printers.\" Lina smiled. \"They could have added it, but they didn\'t.\" \"And the readers?\" \"They might have guessed, and some probably did.\" The professor nodded. \"Most people read alone, and the old ones knew it. But the young ones don\'t, and that is why the word matters.\" Lina added \"together\" in a small note. A year later, the new edition came out, and readers loved it. \"I only added one word,\" she said. \"Yes,\" said the professor, \"but some readers needed it, and now they have it.\"',
              'قرأت لينا المخطوطة القديمة مرتين. كانت كلمة واحدة ناقصة، وكانت تعرف أيها. قالت: «أظن أن الكلمة الناقصة هي \'معاً\'». قال البروفيسور: «وأنا أيضاً أظن ذلك. لكن المترجمين القدامى لم يظنوا ذلك، ولا الطابعون». ابتسمت لينا: «كان يمكنهم إضافتها، لكنهم لم يفعلوا». «والقراء؟» «ربما خمّنوا، وبعضهم على الأرجح فعل». أومأ البروفيسور: «معظم الناس يقرأون وحدهم، وقد عرف القدامى ذلك. أما الشباب فلا يعرفون، ولهذا تكون الكلمة مهمة». أضافت لينا «معاً» في حاشية صغيرة. بعد عام، صدرت الطبعة الجديدة، وأحبها القراء. قالت: «أضفت كلمة واحدة فقط». قال البروفيسور: «نعم، لكن بعض القراء احتاجوها، والآن لديهم إياها».',
              'لاحظ: So do I / didn\'t think so / neither did the printers / could have added it, but they didn\'t / some probably did / the old ones / the young ones don\'t / now they have it (حذف واستبدال).',
            ])
          ],
          examples: [
            E('I think the missing word is together. So do I.', 'أظن أن الكلمة الناقصة هي «معاً». وأنا أيضاً.', 'so do I = استبدال'),
            E('The old translators didn\'t think so, and neither did the printers.', 'لم يظن المترجمون القدامى ذلك، ولا الطابعون.', 'neither + مساعد + فاعل'),
            E('They could have added it, but they didn\'t.', 'كان يمكنهم إضافتها، لكنهم لم يفعلوا.', 'حذف الفعل المكرر'),
            E('Some probably did (guess).', 'بعضهم على الأرجح فعل.', 'did بديلاً'),
            E('Some readers needed it, and now they have it.', 'بعض القراء احتاجوها، والآن لديهم إياها.', 'حذف أو إبقاء المفعول')
          ],
          pron: [
            P('manuscript', '/ˈmænjuskrɪpt/', 'ما-نيو-سكرِپت', 'النبر على الأول'),
            P('missing', '/ˈmɪsɪŋ/', 'مِ-سينگ', 'النبر على الأول'),
            P('together', '/təˈɡeðər/', 'تَ-گِ-ذَر', 'النبر على الثاني'),
            P('edition', '/ɪˈdɪʃn/', 'إ-دِ-شِن', 'النبر على الثاني'),
            P('probably', '/ˈprɑːbəbli/', 'پرا-بَ-بلي', 'النبر على الأول'),
            P('guess', '/ɡes/', 'گِس', 'الحركة /e/')
          ],
          vocab: [
            V('manuscript', 'مخطوطة', 'اسم', '/ˈmænjuskrɪpt/', 'Lina read the old manuscript twice.', 'قرأت لينا المخطوطة القديمة مرتين.'),
            V('missing', 'ناقص / مفقود', 'صفة', '/ˈmɪsɪŋ/', 'One word was missing.', 'كانت كلمة واحدة ناقصة.'),
            V('together', 'معاً', 'ظرف', '/təˈɡeðər/', 'The missing word was together.', 'كانت الكلمة الناقصة «معاً».'),
            V('edition', 'طبعة', 'اسم', '/ɪˈdɪʃn/', 'The new edition came out a year later.', 'صدرت الطبعة الجديدة بعد عام.'),
            V('probably', 'على الأرجح', 'ظرف', '/ˈprɑːbəbli/', 'Some probably did.', 'بعضهم على الأرجح فعل.'),
            V('guess', 'يخمّن', 'فعل', '/ɡes/', 'They might have guessed.', 'ربما خمّنوا.'),
            V('printer', 'طابع / آلة طباعة', 'اسم', '/ˈprɪntər/', 'Neither did the printers.', 'ولا الطابعون.'),
            V('reader', 'قارئ', 'اسم', '/ˈriːdər/', 'Some readers needed it.', 'بعض القراء احتاجوها.')
          ],
          grammar: [
            G('الحذف والاستبدال', 'Ellipsis and substitution', [
              'حذف بعد المساعد: She can sing, and he can too. / They could have added it, but they didn\'t. / Some needed it, and now they have it.',
              'استبدال: do / does / did (So do I. / Some did.)، so / not (I think so. / I hope not.)، neither / nor + مساعد + فاعل (Neither did the printers.)، one / ones (the old ones / the young ones).',
              'أخطاء: (خطأ) I think yes → I think so. / (خطأ) I hope no → I hope not. / (خطأ) Neither the printers did → Neither did the printers.'
            ], [
              E('He didn\'t come, but I did.', 'لم يأتِ، لكنني أتيت.', 'did بديلاً'),
              E('She has finished, and he has too.', 'أنهت، وهو أيضاً.', 'حذف بعد has')
            ])
          ],
          mistakes: [
            M('I think yes.', 'I think so.', 'الاستبدال: so لا yes.'),
            M('I hope no.', 'I hope not.', 'الاستبدال: not لا no.'),
            M('Neither the printers did.', 'Neither did the printers.', 'الترتيب: neither + مساعد + فاعل.'),
            M('They could have added it, but they didn\'t add.', 'They could have added it, but they didn\'t.', 'نحذف الفعل المكرر بعد didn\'t.')
          ],
          dialogues: [
            DLG('لينا والبروفيسور', 'في مكتبة المخطوطات', [
              ['لينا', 'I think the missing word is \'together\'. So do I?', 'أظن أن الكلمة الناقصة «معاً». وأنا أيضاً؟'],
              ['البروفيسور', 'So do I. But the old translators didn\'t think so, and neither did the printers.', 'وأنا أيضاً. لكن المترجمين القدامى لم يظنوا ذلك، ولا الطابعون.'],
              ['لينا', 'They could have added it, but they didn\'t.', 'كان يمكنهم إضافتها، لكنهم لم يفعلوا.'],
              ['البروفيسور', 'What about the readers? Did they notice?', 'وماذا عن القراء؟ هل لاحظوا؟'],
              ['لينا', 'They might have guessed, and some probably did. The old ones knew it, but the young ones don\'t.', 'ربما خمّنوا، وبعضهم على الأرجح فعل. القدامى عرفوها، أما الشباب فلا.'],
              ['البروفيسور', 'Then add it for the young ones. Some readers needed it, and now they have it.', 'إذن أضفها للشباب. بعض القراء احتاجوها، والآن لديهم إياها.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: She has finished, and he ____.', ['has too', 'has finished too', 'does too', 'is too'], 0, 'حذف بعد المساعد: has too.'),
            X.mcq('vocabulary', 'ما معنى «edition»؟', ['طبعة', 'مخطوطة', 'كلمة', 'قارئ'], 0, 'edition = نسخة منشورة من كتاب.'),
            X.fill('grammar', 'أكمل بالاستبدال الصحيح:', '"Will it rain?" "I hope ____."', 'not', 'نستخدم not بدلاً من no.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['Neither', 'did', 'the', 'printers', 'think', 'so.'], 'neither + مساعد + فاعل.'),
            X.translate('ترجم إلى الإنجليزية: «كان يمكنهم إضافتها، لكنهم لم يفعلوا.»', 'They could have added it, but they didn\'t.', 'حذف بعد didn\'t.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'They could have added the word, but they didn\'t, and neither did the printers; some readers probably guessed it, and now they have it.', ['كان يمكنهم إضافة الكلمة، لكنهم لم يفعلوا، ولا الطابعون؛ ربما خمّن بعض القراء، والآن لديهم إياها', 'أضافوا الكلمة والطابعون كذلك؛ لم يحتجها أحد من القراء', 'لم يخمّن أي قارئ الكلمة، لأن الطابعين أضافوها فوراً', 'القراء رفضوا الكلمة، فحذفها الطابعون مرة أخرى'], 0, 'could have added / didn\'t / neither did / probably guessed / have it = حذف واستبدال.')
            ,
            X.correct('صحّح الخطأ في الجملة التالية:', 'Neither the printers did.', 'Neither did the printers.', 'الترتيب: neither + مساعد + فاعل.'),
            X.writing('اكتب ثلاث جمل عن كتب أو أفلام مستخدماً الحذف والاستبدال (do / so / not / ones).', 14, ['do', 'ones'], 'I liked the old edition, and my friend did too. He thinks the new one is better, but I don\'t think so. The young ones need it, and now they have it.', 'do too / don\'t think so / the new one / the young ones = حذف واستبدال.'),
            X.speaking('انطق الحوار موضحاً الاستبدال:', 'I think so. So do I. But they didn\'t, and neither did the printers. Now they have it.', 'أبرز so ثم do ثم didn\'t ثم neither.')
          ],
          homework: 'اكتب خمس جمل مستخدماً الحذف والاستبدال (do / so / not / neither / ones). ثم شاهد القصة الخامسة والثلاثين في C1 عند 100:17:09.'
        })
      ]
    }
  ]
};
