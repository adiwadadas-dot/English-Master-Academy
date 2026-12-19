'use strict';
/* المستوى A1 — مستوى التأسيس (الفيديو 19:02:16 – 36:57:00) — 35 قصة من الفيديو
   يعاد بناؤه على مراحل: كل مسار = 5 قصص متتالية كما وردت في الفيديو، وكل درس يفتح الفيديو عند توقيت قصته. */
const { S, E, V, P, G, M, DLG, L, X } = require('../helpers');

module.exports = {
  code: 'A1', ar: 'مستوى التأسيس', en: 'Beginner', color: '#059669', order: 2,
  desc: 'بناء الحصيلة اللغوية على قصص الفيديو الـ35: المضارع المستمر والفرق بينه وبين البسيط، ضمائر المفعول والملكية، الماضي والأسئلة، some/any، much/many، الظروف، المقارنة، can/could، have to، should، going to و will، والشرط الأول.',
  tracks: [
    /* ================= a1-t1: الدورة الأولى — القصص 1–5 ================= */
    {
      id: 'a1-t1', slug: 'a1-cycle-1-present-possession', icon: 'clock', color: '#059669',
      ar: 'الدورة الأولى: الحاضر والملكية', en: 'Cycle 1: Present & Possession',
      desc: 'القصص 1–5 من الفيديو: الطائرة الصغيرة، كل صفحة، مليء بالأخطاء، القطار الصاخب، خمسون ألف اسم — مع المضارع المستمر، الفرق بينه وبين البسيط، ضمائر المفعول، و\'s الملكية، وضمائر الملكية.',
      lessons: [
        L('الطائرة الصغيرة: المضارع المستمر', 'The Small Plane: Present Continuous', {
          story: { n: 1, t: 68581, titleEn: 'The Small Plane', titleAr: 'الطائرة الصغيرة', book: 'Smarter Faster Better', rule: 'Present continuous' },
          objectives: [
            'تكوين المضارع المستمر: am/is/are + الفعل + ing.',
            'وصف ما يحدث الآن وفي هذه اللحظة.',
            'معرفة قواعد إملاء -ing: run → running، write → writing.',
            'تكوين النفي والسؤال في المضارع المستمر.'
          ],
          sections: [
            S('ما يحدث الآن: am / is / are + ing', [
              'المضارع المستمر (Present Continuous) يصف فعلاً جارياً الآن أو في هذه الفترة: The plane is flying. The pilots are checking the engine. I am reading a book.',
              'التكوين: am/is/are + الفعل + ing. الإملاء: نضيف ing مباشرة (read → reading)، ونحذف e الأخيرة (write → writing)، ونضاعف الحرف الأخير في الأفعال القصيرة (run → running، sit → sitting)، و lie → lying.',
              'النفي: is not / are not + ing (The plane isn\'t landing). السؤال: Is the plane flying? Are they waiting? والإجابة: Yes, it is / No, they aren\'t.'
            ]),
            S('قصة قصيرة: الطائرة الصغيرة', [
              'A big plane is flying to Singapore. The pilots are checking the engine. One light is red, so they are talking quietly. The passengers are waiting and reading. A woman is looking out of the window. The plane is not falling, and the pilots are not afraid. They are working together. Ten minutes later, the light is green, and the plane is landing safely.',
              'طائرة كبيرة تطير إلى سنغافورة. الطياران يفحصان المحرك. ضوء واحد أحمر، فيتحدثان بهدوء. المسافرون ينتظرون ويقرؤون. امرأة تنظر من النافذة. الطائرة لا تسقط، والطياران ليسا خائفين. يعملان معاً. بعد عشر دقائق، يصبح الضوء أخضر، وتهبط الطائرة بأمان.',
              'لاحظ: is flying، are checking، are waiting، is landing — كلها am/is/are + ing لأن الأحداث تجري الآن. وليس: The plane flies إلى سنغافورة (حقيقة عامة) بل The plane is flying الآن.'
            ])
          ],
          examples: [
            E('The plane is flying to Singapore.', 'الطائرة تطير إلى سنغافورة.', 'جاري الآن'),
            E('The pilots are checking the engine.', 'الطياران يفحصان المحرك.', 'جمع + are'),
            E('I am reading a book.', 'أنا أقرأ كتاباً.', 'I + am'),
            E('The plane isn\'t falling.', 'الطائرة لا تسقط.', 'نفي'),
            E('Are the passengers waiting?', 'هل المسافرون ينتظرون؟', 'سؤال')
          ],
          pron: [
            P('plane', '/pleɪn/', 'پلين', 'حركة /eɪ/ ثم n'),
            P('flying', '/ˈflaɪɪŋ/', 'فلاي-إنغ', 'النهاية /ŋ/'),
            P('checking', '/ˈtʃekɪŋ/', 'تشي-كِنغ', 'النبر على الأول'),
            P('passengers', '/ˈpæsɪndʒərz/', 'پا-سِن-جَرز', 'ثلاثة مقاطع والنهاية /z/'),
            P('landing', '/ˈlændɪŋ/', 'لان-دِنغ', 'النهاية /ŋ/')
          ],
          vocab: [
            V('plane', 'طائرة', 'اسم', '/pleɪn/', 'The plane is late today.', 'الطائرة متأخرة اليوم.'),
            V('pilot', 'طيّار', 'اسم', '/ˈpaɪlət/', 'The pilot is calm.', 'الطيار هادئ.'),
            V('engine', 'محرك', 'اسم', '/ˈendʒɪn/', 'The engine is very loud.', 'المحرك صاخب جداً.'),
            V('check', 'يفحص', 'فعل', '/tʃek/', 'They are checking the light.', 'إنهم يفحصون الضوء.'),
            V('passenger', 'مسافر', 'اسم', '/ˈpæsɪndʒər/', 'Every passenger has a ticket.', 'لكل مسافر تذكرة.'),
            V('land', 'يهبط', 'فعل', '/lænd/', 'The plane is landing now.', 'الطائرة تهبط الآن.'),
            V('fly', 'يطير', 'فعل', '/flaɪ/', 'Birds fly in the sky.', 'تطير الطيور في السماء.'),
            V('safe', 'آمن', 'صفة', '/seɪf/', 'The airport is very safe.', 'المطار آمن جداً.')
          ],
          grammar: [
            G('المضارع المستمر', 'Present Continuous', [
              'التكوين: am/is/are + الفعل + ing: I am studying. He is working. They are playing.',
              'الإملاء: write → writing، run → running، lie → lying.',
              'النفي: isn\'t/aren\'t + ing. السؤال: Is he working? Yes, he is.'
            ], [
              E('She is cooking dinner.', 'هي تطبخ العشاء.', 'she + is + ing'),
              E('We aren\'t waiting. We are leaving.', 'نحن لا ننتظر. نحن ذاهبون.', 'نفي وإثبات')
            ])
          ],
          mistakes: [
            M('The plane flying now.', 'The plane is flying now.', 'يجب وجود is قبل الفعل + ing.'),
            M('They is checking the engine.', 'They are checking the engine.', 'They جمع → are.'),
            M('He is runing.', 'He is running.', 'نضاعف n: running.')
          ],
          dialogues: [
            DLG('في قمرة القيادة: الطيار ومساعده', 'الطياران يراقبان ضوءاً أحمر في لوحة المحرك.', [
              ['الطيار', 'The red light is on. Are you checking the engine?', 'الضوء الأحمر مضاء. هل تفحص المحرك؟'],
              ['المساعد', 'Yes, I am. The pressure is falling slowly.', 'نعم. الضغط ينخفض ببطء.'],
              ['الطيار', 'Are the passengers worried?', 'هل المسافرون قلقون؟'],
              ['المساعد', 'No, they aren\'t. They are reading and sleeping.', 'لا، ليسوا قلقين. إنهم يقرؤون وينامون.'],
              ['الطيار', 'Good. We are landing in ten minutes, and everything is safe.', 'جيد. نهبط بعد عشر دقائق، وكل شيء آمن.'],
              ['المساعد', 'The light is green now. We are ready.', 'الضوء أخضر الآن. نحن مستعدون.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: The plane ____ to Singapore now.', ['flies', 'flying', 'is flying', 'fly'], 2, 'حدث جارٍ الآن → is flying.'),
            X.mcq('vocabulary', 'ما معنى «engine»؟', ['محرك', 'مطار', 'مقعد', 'حقيبة'], 0, 'engine = محرك الطائرة أو السيارة.'),
            X.fill('grammar', 'أكمل بالصيغة الصحيحة (is / are):', 'The passengers ____ waiting.', 'are', 'passengers جمع → are.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['The', 'pilots', 'are', 'checking', 'the', 'engine.'], 'الترتيب: فاعل + are + فعل + ing + مفعول.'),
            X.translate('ترجم إلى الإنجليزية: «أنا أقرأ كتاباً الآن.»', 'I am reading a book now.', 'I + am + reading للحدث الجاري.', ['I\'m reading a book now.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'The plane is not falling. It is landing safely.', ['الطائرة لا تسقط، بل تهبط بأمان', 'الطائرة تسقط', 'الطائرة أقلعت للتو', 'المسافرون يصرخون'], 0, 'is not falling = لا تسقط، و is landing = تهبط.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'The plane flying now.', 'The plane is flying now.', 'المضارع المستمر يحتاج is قبل الفعل + ing.'),
            X.writing('اكتب جملتين عما يحدث الآن حولك: استخدم المضارع المستمر.', 8, ['is', 'are'], 'My brother and sister are at home. My brother is cooking dinner, and my sister is reading a book.', 'استخدمنا are مع الاثنين معاً، و is مع كل واحد على حدة.'),
            X.speaking('انطق الجملة بوضوح مع تشديد الفعل الجاري:', 'The plane is flying, and the pilots are checking the engine.', 'أبرز flying و checking؛ النهاية /ŋ/ في كليهما.')
          ],
          homework: 'اكتب خمس جمل عمّا يحدث الآن في بيتك (شخص واحد، عدة أشخاص، وأنت). ثم شاهد القصة الأولى في A1 عند 19:03:01.'
        }),

        L('كل صفحة: البسيط مقابل المستمر', 'Every Page: Present Simple vs. Continuous', {
          story: { n: 2, t: 70315, titleEn: 'Every Page', titleAr: 'كل صفحة', book: 'The Snowball', rule: 'Present simple vs. Present continuous' },
          objectives: [
            'التمييز بين المضارع البسيط (عادة) والمضارع المستمر (الآن).',
            'اختيار الصيغة الصحيحة حسب الكلمات الدالة: now / every day / usually.',
            'أخذ أسئلة البسيط (Do you...?) وأسئلة المستمر (Are you...?) بشكل صحيح.',
            'تجنب خلط الفعل المنصرف مع ing بعد is/are.'
          ],
          sections: [
            S('عادة أم لحظة؟', [
              'البسيط يصف العادة والحقيقة والروتين: He reads every morning. Water boils at 100. والمستمر يصف الآن أو فترة مؤقتة: He is reading now. I am working from home today.',
              'الكلمات الدالة تساعدك: now, at the moment, today, this week, look!, listen! → مستمر. every day, usually, always, sometimes, never → بسيط.',
              'لا نجمع بين is/are والفعل المنصرف: is reads ✗ → is reading ✓. ولا نستخدم المستمر مع أفعال الحالة غالباً (know, like, want): I know، وليس I am knowing.'
            ]),
            S('قصة قصيرة: كل صفحة', [
              'Warren Buffett reads every page of company reports. He reads hundreds of pages every week. He is reading a report now. He does not read fast; he reads carefully. Many people are looking for a quick answer, but Buffett is looking for a full picture. He says: "Read every page, and then decide."',
              'يقرأ وارن بافيت كل صفحة من تقارير الشركات. يقرأ مئات الصفحات كل أسبوع. إنه يقرأ تقريراً الآن. لا يقرأ بسرعة، بل يقرأ بعناية. كثير من الناس يبحثون عن إجابة سريعة، أما بافيت فيبحث عن صورة كاملة. يقول: «اقرأ كل صفحة، ثم قرر».',
              'لاحظ: reads (عادة) مقابل is reading (الآن)، و reads carefully (صفة تدل على الطريقة) لا تعني الاستمرار.'
            ])
          ],
          examples: [
            E('He reads every page.', 'يقرأ كل صفحة.', 'عادة'),
            E('He is reading a report now.', 'يقرأ تقريراً الآن.', 'الآن'),
            E('She usually works at night.', 'تعمل عادة ليلاً.', 'usually + بسيط'),
            E('She is working at the moment.', 'هي تعمل في هذه اللحظة.', 'at the moment + مستمر'),
            E('Do you read every day?', 'هل تقرأ كل يوم؟', 'سؤال بسيط')
          ],
          pron: [
            P('page', '/peɪdʒ/', 'پيدج', 'حركة /eɪ/ ثم /dʒ/'),
            P('report', '/rɪˈpɔːrt/', 'رِ-بورت', 'النبر على الثاني'),
            P('careful', '/ˈkerfəl/', 'كير-فِل', 'النبر على الأول'),
            P('company', '/ˈkʌmpəni/', 'كَم-پَني', 'ثلاثة مقاطع'),
            P('decide', '/dɪˈsaɪd/', 'دِ-سايد', 'النبر على الثاني')
          ],
          vocab: [
            V('page', 'صفحة', 'اسم', '/peɪdʒ/', 'Open your book at page ten.', 'افتح كتابك على الصفحة العاشرة.'),
            V('report', 'تقرير', 'اسم', '/rɪˈpɔːrt/', 'The report is fifty pages long.', 'التقرير خمسون صفحة.'),
            V('every', 'كل', 'صفة', '/ˈevri/', 'I read every day.', 'أقرأ كل يوم.'),
            V('careful', 'حذر / دقيق', 'صفة', '/ˈkerfəl/', 'Be careful with hot water.', 'كن حذراً مع الماء الساخن.'),
            V('now', 'الآن', 'ظرف', '/naʊ/', 'I am busy now.', 'أنا مشغول الآن.'),
            V('habit', 'عادة', 'اسم', '/ˈhæbɪt/', 'Reading is a good habit.', 'القراءة عادة جيدة.'),
            V('company', 'شركة', 'اسم', '/ˈkʌmpəni/', 'The company has many workers.', 'الشركة لديها عمال كثيرون.'),
            V('decide', 'يقرر', 'فعل', '/dɪˈsaɪd/', 'You must decide now.', 'عليك أن تقرر الآن.')
          ],
          grammar: [
            G('البسيط أم المستمر؟', 'Present Simple vs. Present Continuous', [
              'البسيط: عادة أو حقيقة أو روتين (every day, usually, always, never): He reads every morning.',
              'المستمر: الآن أو مؤقت (now, at the moment, today, this week): He is reading now.',
              'الكلمات المفتاحية تساعدك: now/at the moment → مستمر. every/usually/always → بسيط.'
            ], [
              E('I work in an office.', 'أعمل في مكتب.', 'حقيقة ثابتة'),
              E('I am working from home today.', 'أعمل من البيت اليوم.', 'مؤقت اليوم')
            ])
          ],
          mistakes: [
            M('He is read every day.', 'He reads every day.', 'العادة تأخذ البسيط.'),
            M('He reads a report now.', 'He is reading a report now.', 'الآن تأخذ المستمر.'),
            M('She is reads a book.', 'She is reading a book.', 'لا نجمع is مع الفعل المنصرف reads.')
          ],
          dialogues: [
            DLG('بافيت وصديقه', 'صديق يزور بافيت أثناء قراءته تقارير الشركات.', [
              ['الصديق', 'Are you reading another report?', 'هل تقرأ تقريراً آخر؟'],
              ['بافيت', 'Yes, I am. I read every page, every week.', 'نعم. أقرأ كل صفحة، كل أسبوع.'],
              ['الصديق', 'Why do you work so slowly?', 'لماذا تعمل ببطء هكذا؟'],
              ['بافيت', 'I don\'t work slowly. I read carefully, and then I decide.', 'أنا لا أعمل ببطء. أقرأ بعناية، ثم أقرر.'],
              ['الصديق', 'Do you ever get bored?', 'هل تصاب بالملل أحياناً؟'],
              ['بافيت', 'Sometimes. But a full picture is better than a fast answer.', 'أحياناً. لكن الصورة الكاملة أفضل من إجابة سريعة.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: He usually ____ at night.', ['reads', 'is reading', 'read', 'reading'], 0, 'usually تدل على عادة → البسيط reads.'),
            X.mcq('vocabulary', 'ما معنى «careful»؟', ['حذر / دقيق', 'سريع', 'غاضب', 'نائم'], 0, 'careful = حذر ومتنبه.'),
            X.fill('grammar', 'أكمل بالصيغة الصحيحة للفعل (read):', 'Look! She ____ a report now.', 'is reading', 'now تدل على المستمر: is reading.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['He', 'reads', 'every', 'page', 'of', 'the', 'report.'], 'الترتيب: فاعل + بسيط + ظرف + مفعول.'),
            X.translate('ترجم إلى الإنجليزية: «هي تعمل الآن، لكنها عادة تعمل ليلاً.»', 'She is working now, but she usually works at night.', 'المستمر للآن والبسيط للعادة.', ['She\'s working now, but she usually works at night.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'He is reading a report now, but he reads every day.', ['يقرأ تقريراً الآن، لكنه يقرأ كل يوم', 'لا يقرأ أبداً', 'يقرأ مرة واحدة في السنة', 'ينام الآن'], 0, 'is reading (الآن) مقابل reads (كل يوم).'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'She is reads a book.', 'She is reading a book.', 'لا نجمع is مع reads؛ الصحيح is reading.'),
            X.writing('اكتب جملتين: عادة تفعلها كل يوم، وشيء تفعله الآن فقط.', 9, ['every', 'now'], 'I study English every day. I am writing a short paragraph now.', 'استخدمنا every مع العادة و now مع الحدث الجاري.'),
            X.speaking('انطق الجملة مع الفرق الواضح بين العادة واللحظة:', 'I read every day, and I am reading now.', 'read /riːd/ في الحاضر؛ أبرز every و now.')
          ],
          homework: 'اكتب خمس جمل: ثلاثاً عن عاداتك (البسيط) واثنتين عمّا تفعله الآن (المستمر). ثم شاهد القصة الثانية في A1 عند 19:31:55.'
        }),

        L('مليء بالأخطاء: ضمائر المفعول', 'Full of Mistakes: Object Pronouns', {
          story: { n: 3, t: 71950, titleEn: 'Full of Mistakes', titleAr: 'مليء بالأخطاء', book: 'How to Stop Worrying and Start Living', rule: 'Object pronouns' },
          objectives: [
            'استخدام ضمائر المفعول: me, you, him, her, it, us, them.',
            'التمييز بين ضمير الفاعل (he) وضمير المفعول (him).',
            'وضع ضمير المفعول بعد الفعل أو حرف الجر.',
            'تجنب الخطأ الشائع: between you and I.',
            'فهم درس القصة: الاستماع إلى النقد بداية التحسن.'
          ],
          sections: [
            S('الفاعل والمفعول: من يفعل؟ ومن يتلقى؟', [
              'ضمائر الفاعل: I, you, he, she, it, we, they (تقوم بالفعل). وضمائر المفعول: me, you, him, her, it, us, them (تتلقى الفعل أو تأتي بعد حرف جر).',
              'مثال: He helps me. (he فاعل، me مفعول). ولا نقول He helps I. وبعد حروف الجر نستخدم ضمير المفعول: with her، for us، to them.',
              'الخطأ الشائع: between you and I ✗ → between you and me ✓، لأن between حرف جر.'
            ]),
            S('قصة قصيرة: مليء بالأخطاء', [
              'A young writer is happy: his first book is in the shops. Then a critic writes a bad review: "This book is full of mistakes." The writer is angry. He wants to call the critic, but his friend says: "Visit him. Listen to him." The writer visits the critic, and the critic explains each mistake. It is hard, but the writer listens. A year later, his second book is much better. The critic writes: "This writer improves." The writer smiles: "He helped me, and I hated him at first."',
              'كاتب شاب سعيد: كتابه الأول في المتاجر. ثم يكتب ناقد مراجعة قاسية: «هذا الكتاب مليء بالأخطاء». يغضب الكاتب. يريد الاتصال بالناقد، لكن صديقه يقول: «زُره. استمع إليه». يزور الكاتب الناقد، ويشرح له الناقد كل خطأ. الأمر صعب، لكن الكاتب يستمع. بعد سنة، كتابه الثاني أفضل بكثير. يكتب الناقد: «هذا الكاتب يتحسن». يبتسم الكاتب: «لقد ساعدني، وقد كرهته في البداية».',
              'لاحظ: him يعود على الناقد في موقع المفعول، و me يعود على الكاتب، و it على الكتاب.'
            ])
          ],
          examples: [
            E('The critic reads the book. He reads it carefully.', 'الناقد يقرأ الكتاب. يقرؤه بعناية.', 'the book ← it'),
            E('The writer visits the critic. He listens to him.', 'الكاتب يزور الناقد. يستمع إليه.', 'the critic ← him'),
            E('Can you help me?', 'هل يمكنك مساعدتي؟', 'me بعد الفعل'),
            E('I like her, and she likes me.', 'أنا أحبها، وهي تحبني.', 'her / me'),
            E('We called them yesterday.', 'اتصلنا بهم أمس.', 'them')
          ],
          pron: [
            P('writer', '/ˈraɪtər/', 'راي-تَر', 'النبر على الأول'),
            P('critic', '/ˈkrɪtɪk/', 'كِرِ-تِك', 'النبر على الأول'),
            P('review', '/rɪˈvjuː/', 'رِ-ڤيو', 'النبر على الثاني'),
            P('angry', '/ˈæŋɡri/', 'أن-گري', 'النبر على الأول'),
            P('improve', '/ɪmˈpruːv/', 'إم-پروڤ', 'النبر على الثاني')
          ],
          vocab: [
            V('writer', 'كاتب', 'اسم', '/ˈraɪtər/', 'She is a famous writer.', 'هي كاتبة مشهورة.'),
            V('critic', 'ناقد', 'اسم', '/ˈkrɪtɪk/', 'The critic wrote a long review.', 'كتب الناقد مراجعة طويلة.'),
            V('review', 'مراجعة / نقد', 'اسم', '/rɪˈvjuː/', 'I read a good review of the film.', 'قرأت مراجعة جيدة للفيلم.'),
            V('mistake', 'خطأ', 'اسم', '/mɪˈsteɪk/', 'Everyone makes mistakes.', 'الجميع يخطئ.'),
            V('angry', 'غاضب', 'صفة', '/ˈæŋɡri/', 'He was angry at first.', 'كان غاضباً في البداية.'),
            V('listen', 'يستمع', 'فعل', '/ˈlɪsən/', 'Listen to me, please.', 'استمع إليّ من فضلك.'),
            V('improve', 'يحسّن / يتحسن', 'فعل', '/ɪmˈpruːv/', 'Your English will improve.', 'ستتحسن إنجليزيتك.'),
            V('hate', 'يكره', 'فعل', '/heɪt/', 'I hate waiting in line.', 'أكره الانتظار في الطابور.')
          ],
          grammar: [
            G('ضمائر المفعول', 'Object Pronouns', [
              'me, you, him, her, it, us, them — تأتي بعد الفعل أو حرف الجر: Help me. Listen to him. I like them.',
              'مكانها: الفاعل I/He... يتحول إلى me/him في موقع المفعول: He helps me (وليس He helps I).',
              'مع حرف الجر: with her، for us، to them.'
            ], [
              E('They invited us.', 'دعونا.', 'us بعد الفعل'),
              E('Wait for me!', 'انتظرني!', 'me بعد حرف الجر')
            ])
          ],
          mistakes: [
            M('The critic was hard on he.', 'The critic was hard on him.', 'بعد حرف الجر نستخدم him.'),
            M('Give the book to I.', 'Give the book to me.', 'بعد to نستخدم me.'),
            M('I like she.', 'I like her.', 'المفعول her وليس she.')
          ],
          dialogues: [
            DLG('الكاتب والناقد', 'الكاتب يزور الناقد الذي هاجم كتابه.', [
              ['الكاتب', 'You wrote that my book is full of mistakes.', 'كتبت أن كتابي مليء بالأخطاء.'],
              ['الناقد', 'Yes, I did. Do you want to hear them?', 'نعم. هل تريد سماعها؟'],
              ['الكاتب', 'I hated you, but I am here. Tell me.', 'كرهتك، لكنني هنا. أخبرني.'],
              ['الناقد', 'Page ten has a clear error. Read it again.', 'الصفحة العاشرة فيها خطأ واضح. اقرأها مرة أخرى.'],
              ['الكاتب', 'You are right... They are hard, but they are true.', 'معك حق... إنها صعبة، لكنها صادقة.'],
              ['الناقد', 'You listened to me. Next year, I will praise you.', 'لقد استمعت إليّ. في العام القادم سأمدحك.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: He helps ____ every day.', ['I', 'me', 'my', 'mine'], 1, 'بعد الفعل نستخدم ضمير المفعول me.'),
            X.mcq('vocabulary', 'ما معنى «critic»؟', ['ناقد', 'كاتب', 'قارئ', 'بائع'], 0, 'critic = من ينقد ويكتب رأيه في الأعمال.'),
            X.fill('grammar', 'أكمل بضمير المفعول المناسب:', 'I like Sara. I like ____ a lot.', 'her', 'Sara مؤنث في موقع المفعول → her.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['He', 'listens', 'to', 'us', 'carefully.'], 'الترتيب: فاعل + فعل + حرف جر + ضمير مفعول + ظرف.'),
            X.translate('ترجم إلى الإنجليزية: «هل يمكنك مساعدتي؟»', 'Can you help me?', 'me ضمير مفعول بعد الفعل help.', ['Could you help me?']),
            X.listen('استمع وحدد المعنى الصحيح:', 'The critic reads it, and the writer listens to him.', ['الناقد يقرؤه والكاتب يستمع إليه', 'الكاتب يقرأ للناقد', 'كلاهما يضحك', 'لا أحد يتحدث'], 0, 'it = الكتاب، him = الناقد.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'Give the book to I.', 'Give the book to me.', 'بعد حرف الجر to نستخدم me.'),
            X.writing('اكتب جملتين عن صديق: استخدم him أو her مرة، و me أو us مرة.', 9, ['him', 'me'], 'I called him yesterday, and he helped me with my work.', 'استخدمنا him للمفعول (الصديق) و me للمتكلم.'),
            X.speaking('انطق الجملة بوضوح مع تمييز me و him:', 'He helped me, and I listened to him.', 'me /miː/ في موقع المفعول، him /hɪm/ بعد to.')
          ],
          homework: 'أعد كتابة فقرة قصيرة (4 أسطر) عن يومك واستبدل كل اسم تكرر بضمير المفعول المناسب. ثم شاهد القصة الثالثة في A1 عند 19:59:10.'
        }),

        L('القطار الصاخب: \'s الملكية', 'The Noisy Train: Possessive \'s', {
          story: { n: 4, t: 74997, titleEn: 'The Noisy Train', titleAr: 'القطار الصاخب', book: 'The 7 Habits', rule: 'Possessive \'s' },
          objectives: [
            'تكوين الملكية بـ \'s مع المفرد و \' مع الجمع المنتظم.',
            'معالجة الجمع الشاذ: children\'s.',
            'استخدام of مع غير العاقل.',
            'وصف ملكية الأشياء في جمل قصيرة.'
          ],
          sections: [
            S('لمن الشيء؟', [
              'نضيف \'s للاسم المفرد: the father\'s children (أطفال الأب)، Sara\'s book.',
              'للجمع المنتظم نضيف \' فقط: the passengers\' anger (غضب المسافرين)، the boys\' room.',
              'للجمع الشاذ نضيف \'s لأن الكلمة لا تنتهي بـ s: the children\'s mother، the men\'s room. ولغير العاقل نستخدم غالباً of: the door of the train.'
            ]),
            S('قصة قصيرة: القطار الصاخب', [
              'A father is sitting on a train with his noisy children. The children are running and shouting. A passenger is angry. "Can you control them?" he asks. The father looks up slowly. "I am sorry," he says. "Their mother died this morning. We came from the hospital, and the children\'s day was very long." The passenger\'s anger becomes understanding. "I am sorry. Can I help you?" he asks.',
              'أب يجلس في قطار مع أطفاله الصاخبين. الأطفال يجرون ويصرخون. مسافر غاضب يسأله: «هل يمكنك السيطرة عليهم؟» يرفع الأب رأسه ببطء ويقول: «أنا آسف. أمهم ماتت هذا الصباح. عدنا من المستشفى، وكان يوم الأطفال طويلاً جداً». يتحول غضب المسافر إلى تفهم. يسأل: «أنا آسف. هل يمكنني مساعدتك؟»',
              'لاحظ: the father\'s children (مفرد + \'s)، the passenger\'s anger (مفرد)، the children\'s day (جمع شاذ + \'s)، the door of the train (of لغير العاقل).'
            ])
          ],
          examples: [
            E('The father\'s children are noisy.', 'أطفال الأب صاخبون.', 'مفرد + \'s'),
            E('The passengers\' anger is big.', 'غضب المسافرين كبير.', 'جمع + \''),
            E('The children\'s mother died.', 'أم الأطفال ماتت.', 'جمع شاذ + \'s'),
            E('The door of the train is open.', 'باب القطار مفتوح.', 'of لغير العاقل'),
            E('A man\'s voice is quiet.', 'صوت رجل هادئ.', 'man + \'s')
          ],
          pron: [
            P('train', '/treɪn/', 'ترين', 'حركة /eɪ/ ثم n'),
            P('father', '/ˈfɑːðər/', 'فا-ذَر', 'الصوت /ð/ بين الأسنان'),
            P('children', '/ˈtʃɪldrən/', 'تشيل-درِن', 'جمع شاذ'),
            P('noisy', '/ˈnɔɪzi/', 'نوي-زي', 'حركة /ɔɪ/'),
            P('quiet', '/ˈkwaɪət/', 'كواي-ِت', 'مقطعان تقريباً')
          ],
          vocab: [
            V('train', 'قطار', 'اسم', '/treɪn/', 'The train is late.', 'القطار متأخر.'),
            V('father', 'أب', 'اسم', '/ˈfɑːðər/', 'My father is a teacher.', 'أبي معلم.'),
            V('children', 'أطفال (جمع child)', 'اسم جمع', '/ˈtʃɪldrən/', 'The children are playing.', 'الأطفال يلعبون.'),
            V('noisy', 'صاخب', 'صفة', '/ˈnɔɪzi/', 'The street is noisy.', 'الشارع صاخب.'),
            V('quiet', 'هادئ', 'صفة', '/ˈkwaɪət/', 'The library is quiet.', 'المكتبة هادئة.'),
            V('wife', 'زوجة', 'اسم', '/waɪf/', 'His wife is a doctor.', 'زوجته طبيبة.'),
            V('sad', 'حزين', 'صفة', '/sæd/', 'She was sad after the news.', 'كانت حزينة بعد الخبر.'),
            V('understand', 'يفهم', 'فعل', '/ˌʌndərˈstænd/', 'I understand your problem.', 'أفهم مشكلتك.')
          ],
          grammar: [
            G('الملكية: \'s و of', 'Possessive \'s & of', [
              'مفرد: the father\'s children. جمع منتظم: the passengers\' anger. جمع شاذ: the children\'s mother (لأن children لا تنتهي بـ s).',
              'لغير العاقل غالباً: the door of the train / the color of the sky.',
              'عدة أشخاص يملكون شيئاً واحداً: Ali and Sara\'s house (ملك مشترك).'
            ], [
              E('Sara\'s book is new.', 'كتاب سارة جديد.', 'مفرد + \'s'),
              E('The boys\' room is big.', 'غرفة الأولاد كبيرة.', 'جمع + \'')
            ])
          ],
          mistakes: [
            M('the childrens mother', 'the children\'s mother', 'children جمع شاذ فيأخذ \'s.'),
            M('the car\'s color of red', 'the color of the car is red', 'نستخدم of مع غير العاقل غالباً.'),
            M('the father children', 'the father\'s children', 'الملكية تحتاج \'s.')
          ],
          dialogues: [
            DLG('الأب والمسافر', 'مسافر يشتكي من صخب الأطفال، ثم يفهم القصة.', [
              ['المسافر', 'Excuse me, your children are very noisy.', 'عذراً، أطفالك صاخبون جداً.'],
              ['الأب', 'I am sorry. Their mother died this morning.', 'أنا آسف. أمهم ماتت هذا الصباح.'],
              ['المسافر', 'Oh... I am so sorry. I didn\'t know.', 'أوه... أنا آسف جداً. لم أكن أعلم.'],
              ['الأب', 'We came from the hospital. The children\'s day was very long.', 'عدنا من المستشفى. كان يوم الأطفال طويلاً جداً.'],
              ['المسافر', 'Can I help you? Maybe they need something.', 'هل يمكنني مساعدتك؟ ربما يحتاجون شيئاً.'],
              ['الأب', 'Thank you. A kind word helps us.', 'شكراً. كلمة طيبة تساعدنا.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: The ____ mother died. (الأطفال)', ['children', 'children\'s', 'childrens\'', 'of children'], 1, 'children جمع شاذ، فنضيف \'s.'),
            X.mcq('vocabulary', 'ما معنى «noisy»؟', ['صاخب', 'هادئ', 'سريع', 'حزين'], 0, 'noisy = صاخب مليء بالأصوات.'),
            X.fill('grammar', 'أكمل بحرف الملكية المناسب لغير العاقل:', 'The door ____ the train is open.', 'of', 'مع غير العاقل نستخدم of.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['The', 'father\'s', 'children', 'are', 'noisy.'], 'الملكية: the father\'s children.'),
            X.translate('ترجم إلى الإنجليزية: «كتاب سارة على الطاولة.»', 'Sara\'s book is on the table.', 'نضيف \'s للاسم المفرد Sara.', ['The book of Sara is on the table.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'The children\'s mother died, so the father is quiet and sad.', ['أم الأطفال ماتت، لذا الأب هادئ وحزين', 'الأطفال يلعبون بسعادة', 'الأب غاضب من المسافر', 'الأم في العمل'], 0, 'children\'s mother = أم الأطفال، و quiet = هادئ.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'The childrens mother is sad.', 'The children\'s mother is sad.', 'children جمع شاذ، والملكية children\'s.'),
            X.writing('اكتب جملتين عن ملكية مختلفة: غرفة أخيك، وبيت جيرانك. استخدم \'s.', 9, ['brother', 'house'], 'My brother\'s room is small. Our neighbours\' house is old.', 'استخدمنا brother\'s للمفرد، و neighbours\' للجمع المنتظم.'),
            X.speaking('انطق الجملة مع الانتباه إلى children\'s:', 'The children\'s day was long, and the father\'s voice was quiet.', 'children\'s /ˈtʃɪldrənz/ — \'s تُنطق /z/ هنا.')
          ],
          homework: 'انظر حولك واكتب ثماني عبارات ملكية: أربعاً بـ \'s (أشخاص) وأربعاً بـ of (أشياء). ثم شاهد القصة الرابعة في A1 عند 20:49:57.'
        }),

        L('خمسون ألف اسم: ضمائر الملكية', '50,000 Names: Possessive Pronouns', {
          story: { n: 5, t: 76622, titleEn: '50,000 Names', titleAr: 'خمسون ألف اسم', book: 'How to Win Friends and Influence People', rule: 'Possessive pronouns' },
          objectives: [
            'استخدام ضمائر الملكية: mine, yours, his, hers, ours, theirs.',
            'التمييز بين صفة الملكية + اسم (my book) وضمير الملكية (mine).',
            'عدم إضافة اسم أو apostrophe بعد ضمير الملكية.',
            'وصف مهارة حفظ الأسماء والوجوه.'
          ],
          sections: [
            S('ملكي وحدها: mine / yours / his / hers / ours / theirs', [
              'ضمير الملكية يستبدل «صفة الملكية + الاسم»: my book = mine، your idea = yours، their house = theirs. ولا يتبعه اسم: This is mine (وليس mine book).',
              'الضمائر هي: mine, yours, his, hers, its, ours, theirs. لاحظ أن his تصلح صفةً وضميراً (his car / the car is his)، و its نادرة كضمير.',
              'ولا نضيف apostrophe: hers و yours و ours و theirs بلا \'s.'
            ]),
            S('قصة قصيرة: خمسون ألف اسم', [
              'Jim Farley meets many people in his work. He remembers their names because he repeats them. He looks at the face, says the name, and writes it on a card. Later, he reads the cards again. After many years, he knows fifty thousand names. People love him because he remembers them. "A name is the sweetest sound," he says. "It is theirs, and it matters."',
              'جيم فارلي يلتقي كثيراً من الناس في عمله. يتذكر أسماءهم لأنه يكررها. ينظر إلى الوجه، يقول الاسم، ويكتبه على بطاقة. لاحقاً يعيد قراءة البطاقات. بعد سنوات كثيرة، يعرف خمسين ألف اسم. يحبه الناس لأنه يتذكرهم. يقول: «الاسم أحلى صوت. إنه ملكهم، وهو مهم».',
              'لاحظ: theirs تعني «اسمهم» بلا تكرار name، و it يعود على الاسم، و mine في: This card is mine.'
            ])
          ],
          examples: [
            E('This card is mine.', 'هذه البطاقة لي.', 'mine بلا اسم'),
            E('That book is yours.', 'ذلك الكتاب لك.', 'yours'),
            E('Her memory is strong, and his is too.', 'ذاكرتها قوية، وذاكرته أيضاً.', 'his بدل his memory'),
            E('Our list is long, but theirs is longer.', 'قائمتنا طويلة، لكن قائمتهم أطول.', 'ours/theirs'),
            E('Is this pen mine or yours?', 'هل هذا القلم لي أم لك؟', 'سؤال')
          ],
          pron: [
            P('name', '/neɪm/', 'نيم', 'حركة /eɪ/'),
            P('face', '/feɪs/', 'فيس', 'النهاية /s/'),
            P('memory', '/ˈmeməri/', 'مي-مَري', 'النبر على الأول'),
            P('repeat', '/rɪˈpiːt/', 'رِ-بيت', 'النبر على الثاني'),
            P('remember', '/rɪˈmembər/', 'رِ-ميم-بَر', 'النبر على الثاني')
          ],
          vocab: [
            V('name', 'اسم', 'اسم', '/neɪm/', 'My name is Sami.', 'اسمي سامي.'),
            V('face', 'وجه', 'اسم', '/feɪs/', 'Her face is friendly.', 'وجهها ودود.'),
            V('card', 'بطاقة', 'اسم', '/kɑːrd/', 'Write the name on a card.', 'اكتب الاسم على بطاقة.'),
            V('memory', 'ذاكرة', 'اسم', '/ˈmeməri/', 'He has a strong memory.', 'لديه ذاكرة قوية.'),
            V('repeat', 'يكرر', 'فعل', '/rɪˈpiːt/', 'Repeat the word three times.', 'كرر الكلمة ثلاث مرات.'),
            V('meet', 'يلتقي', 'فعل', '/miːt/', 'Nice to meet you.', 'سعيد بلقائك.'),
            V('list', 'قائمة', 'اسم', '/lɪst/', 'Make a list of names.', 'اكتب قائمة أسماء.'),
            V('remember', 'يتذكر', 'فعل', '/rɪˈmembər/', 'I remember your face.', 'أتذكر وجهك.')
          ],
          grammar: [
            G('ضمائر الملكية', 'Possessive Pronouns', [
              'mine, yours, his, hers, its, ours, theirs — تحل محل صفة الملكية + الاسم: my book = mine.',
              'لا يتبعها اسم: This is mine (وليس mine book).',
              'الفرق: my + اسم (my car) / mine وحدها (The car is mine).'
            ], [
              E('That seat is hers.', 'ذلك المقعد لها.', 'hers'),
              E('The idea was ours.', 'كانت الفكرة فكرتنا.', 'ours')
            ])
          ],
          mistakes: [
            M('This is her\'s.', 'This is hers.', 'hers وليست her\'s.'),
            M('The book is my.', 'The book is mine.', 'لا نستخدم my وحدها في نهاية الجملة.'),
            M('That car is your\'s.', 'That car is yours.', 'yours بلا apostrophe.')
          ],
          dialogues: [
            DLG('فارلي وزميله', 'زميل يرى قائمة أسماء طويلة على مكتب فارلي.', [
              ['الزميل', 'Is this long list yours?', 'هل هذه القائمة الطويلة لك؟'],
              ['فارلي', 'Yes, it\'s mine. Fifty thousand names!', 'نعم، إنها لي. خمسون ألف اسم!'],
              ['الزميل', 'How do you remember all of them?', 'كيف تتذكرها كلها؟'],
              ['فارلي', 'I look at the face, repeat the name, and write it on a card.', 'أنظر إلى الوجه، أكرر الاسم، وأكتبه على بطاقة.'],
              ['الزميل', 'My memory is weak. Is that memory of yours really that good?', 'ذاكرتي ضعيفة. هل ذاكرتك حقاً بهذه القوة؟'],
              ['فارلي', 'It\'s not magic. It\'s practice. Yours can improve too.', 'ليست سحراً. إنها تدريب. وذاكرتك يمكن أن تتحسن أيضاً.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: This book is ____.', ['my', 'mine', 'me', 'I'], 1, 'في نهاية الجملة نستخدم ضمير الملكية mine.'),
            X.mcq('vocabulary', 'ما معنى «repeat»؟', ['يكرر', 'ينسى', 'يكتب', 'يجري'], 0, 'repeat = يعيد الشيء مرة أخرى.'),
            X.fill('grammar', 'أكمل بضمير الملكية (لك):', 'That seat is ____.', 'yours', 'المخاطب → yours.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['Our', 'list', 'is', 'long,', 'but', 'theirs', 'is', 'longer.'], 'الترتيب: جملة + but + جملة بضمير ملكية.'),
            X.translate('ترجم إلى الإنجليزية: «هل هذا القلم لك أم لي؟»', 'Is this pen yours or mine?', 'yours للمخاطب و mine للمتكلم.', ['Is this your pen or my pen?']),
            X.listen('استمع وحدد المعنى الصحيح:', 'Her memory is strong, and his is too.', ['ذاكرتها قوية وذاكرته أيضاً', 'ذاكرته ضعيفة', 'كلاهما ينسى', 'هي لا تتذكر شيئاً'], 0, 'his = his memory، و too = أيضاً.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'This is her\'s.', 'This is hers.', 'ضمير الملكية hers بلا apostrophe.'),
            X.writing('اكتب جملتين: واحدة بصفة الملكية + اسم، وأخرى بضمير الملكية.', 9, ['my', 'mine'], 'My card is on the table. The long list is mine.', 'استخدمنا my + card، ثم mine بدل my list.'),
            X.speaking('انطق الجملة مع تمييز mine و yours و ours:', 'This is mine, that is yours, and the idea is ours.', 'mine /maɪn/، yours /jʊrz/، ours /ˈaʊərz/.')
          ],
          homework: 'اكتب ست جمل: ثلاثاً بصفة الملكية + اسم، وثلاثاً بضمير الملكية (mine/yours/hers/theirs). ثم شاهد القصة الخامسة في A1 عند 21:17:02.'
        })
      ]
    },

    /* ================= a1-t2: الدورة الأولى — القصص 6–10 ================= */
    {
      id: 'a1-t2', slug: 'a1-cycle-1-past-questions', icon: 'rotate', color: '#047857',
      ar: 'الدورة الأولى: الماضي والأسئلة', en: 'Cycle 1: Past & Questions',
      desc: 'القصص 6–10 من الفيديو: العذر السهل، منجم الذهب، الصفحة الفارغة، طرق الباب، كلمات ورفوف — مع الماضي الشاذ وأسئلته، أدوات الاستفهام، some/any، و much/many/a lot of.',
      lessons: [
        L('العذر السهل: الماضي الشاذ', 'The Easy Excuse: Irregular Past Verbs', {
          story: { n: 6, t: 78291, titleEn: 'The Easy Excuse', titleAr: 'العذر السهل', book: 'Can\'t Hurt Me', rule: 'Past simple irregular verbs' },
          objectives: [
            'التعرف على أفعال الماضي الشاذة الشائعة: said, went, ran, became, had.',
            'التمييز بين الفعل المنتظم (-ed) والشاذ في نص واحد.',
            'نفي الماضي بـ didn\'t + المصدر مع الشاذ والمنتظم.',
            'فهم درس القصة: العذر كلمة، ويمكن تجاوزها.'
          ],
          sections: [
            S('الماضي الشاذ في الحياة اليومية', [
              'أشهر الأفعال الشاذة: be → was/were، have → had، do → did، go → went، say → said، see → saw، run → ran، become → became، get → got، make → made، take → took، give → gave، know → knew، think → thought.',
              'لا نضيف ed لهذه الأفعال: go → goed ✗. ولا نستخدم الماضي بعد didn\'t: didn\'t went ✗ → didn\'t go ✓.',
              'في القصص يمتزج الشاذ بالمنتظم: he ran (شاذ)، he studied (منتظم)، he failed (منتظم)، he became (شاذ). اقرأ الجملة كاملة لتحدد الفعل.',
            ]),
            S('قصة قصيرة: العذر السهل', [
              'David had many excuses. He was big, he was tired, and he had a hard job. "I can\'t learn," he said. But one day he stopped. He looked at his excuses and said: "They are only words." He got up early, he ran, and he studied. It was hard. He failed some tests, but he did not quit. Years later, he became a Navy SEAL. His excuses did not disappear; he went through them.',
              'كان لدى ديفيد أعذار كثيرة. كان كبير الجسد، متعباً، ولديه عمل شاق. قال: «لا أستطيع التعلم». لكنه توقف يوماً. نظر إلى أعذاره وقال: «إنها مجرد كلمات». استيقظ مبكراً، وجرى، ودرس. كان الأمر صعباً. فشل في بعض الاختبارات، لكنه لم يستسلم. بعد سنوات، أصبح من قوات النخبة البحرية. لم تختفِ أعذاره؛ بل تجاوزها.',
              'لاحظ: had و said و got و ran و failed و became و went، منها الشاذ ومنها المنتظم، وكلها تصف أحداثاً ماضية.'
            ])
          ],
          examples: [
            E('He had many excuses.', 'كانت لديه أعذار كثيرة.', 'have → had'),
            E('He said, "They are only words."', 'قال: «إنها مجرد كلمات».', 'say → said'),
            E('He ran every morning.', 'كان يجري كل صباح.', 'run → ran'),
            E('He failed some tests.', 'فشل في بعض الاختبارات.', 'fail → failed (منتظم)'),
            E('He became a Navy SEAL.', 'أصبح من قوات النخبة البحرية.', 'become → became')
          ],
          pron: [
            P('excuse', '/ɪkˈskjuːz/', 'إك-سكوز', 'النبر على الثاني'),
            P('fail', '/feɪl/', 'فيل', 'حركة /eɪ/'),
            P('quit', '/kwɪt/', 'كوِت', 'حركة قصيرة /ɪ/'),
            P('strong', '/strɔːŋ/', 'سترونغ', 'النهاية /ŋ/'),
            P('through', '/θruː/', 'ثرو', 'الـ gh صامتة والحركة طويلة')
          ],
          vocab: [
            V('excuse', 'عذر', 'اسم', '/ɪkˈskjuːz/', 'That is not a good excuse.', 'هذا ليس عذراً جيداً.'),
            V('early', 'مبكراً', 'ظرف / صفة', '/ˈɜːrli/', 'He got up early.', 'استيقظ مبكراً.'),
            V('test', 'اختبار', 'اسم', '/test/', 'The test was hard.', 'كان الاختبار صعباً.'),
            V('fail', 'يفشل', 'فعل', '/feɪl/', 'He failed the first test.', 'فشل في الاختبار الأول.'),
            V('quit', 'يستسلم / يترك', 'فعل', '/kwɪt/', 'He did not quit.', 'لم يستسلم.'),
            V('strong', 'قوي', 'صفة', '/strɔːŋ/', 'She became strong.', 'أصبحت قوية.'),
            V('job', 'عمل', 'اسم', '/dʒɑːb/', 'He had a hard job.', 'كان لديه عمل شاق.'),
            V('through', 'عبر / من خلال', 'حرف جر', '/θruː/', 'He went through hard times.', 'مرّ بأوقات صعبة.')
          ],
          grammar: [
            G('الماضي الشاذ: أساسيات', 'Irregular Past: Basics', [
              'have → had، do → did، go → went، say → said، see → saw، run → ran، become → became، get → got، make → made، take → took.',
              'النفي: didn\'t + المصدر: He didn\'t quit.',
              'السؤال: Did he quit? No, he didn\'t.'
            ], [
              E('I saw him yesterday.', 'رأيته أمس.', 'see → saw'),
              E('They took the bus.', 'أخذوا الحافلة.', 'take → took')
            ])
          ],
          mistakes: [
            M('He goed home early.', 'He went home early.', 'go فعل شاذ: went.'),
            M('He didn\'t quited.', 'He didn\'t quit.', 'بعد didn\'t المصدر quit.'),
            M('He runned every day.', 'He ran every day.', 'run فعل شاذ: ran.')
          ],
          dialogues: [
            DLG('ديفيد وصديقه', 'صديق يسأل ديفيد عن أعذاره القديمة.', [
              ['الصديق', 'Did you really fail the first test?', 'هل فشلت حقاً في الاختبار الأول؟'],
              ['ديفيد', 'Yes, I did. I failed two tests, and I was very tired.', 'نعم. فشلت في اختبارين، وكنت متعباً جداً.'],
              ['الصديق', 'So why did you not quit?', 'إذن لماذا لم تستسلم؟'],
              ['ديفيد', 'Because I saw my excuses: they were only words.', 'لأنني رأيت أعذاري: كانت مجرد كلمات.'],
              ['الصديق', 'And what did you do next?', 'وماذا فعلت بعد ذلك؟'],
              ['ديفيد', 'I got up early, I ran, and I became stronger.', 'استيقظت مبكراً، وجريت، وأصبحت أقوى.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'ما ماضي «go»؟', ['goed', 'went', 'gone', 'goes'], 1, 'go فعل شاذ: went.'),
            X.mcq('vocabulary', 'ما معنى «excuse»؟', ['عذر', 'اختبار', 'عمل', 'سبب سعيد'], 0, 'excuse = عذر يقدمه الشخص لتبرير شيء.'),
            X.fill('grammar', 'أكمل بماضي الفعل (have):', 'He ____ many excuses last year.', 'had', 'have فعل شاذ: had.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['He','ran','every','morning','and','didn\'t','quit.'], 'الترتيب: ماضٍ شاذ + مفعول + ظرف + نفي.'),
            X.translate('ترجم إلى الإنجليزية: «قال إنها مجرد كلمات».', 'He said they were only words.', 'say → said، وكانت الجملة المنقولة في الماضي were.', ['He said that they were only words.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'He failed two tests, but he did not quit.', ['فشل في اختبارين لكنه لم يستسلم', 'نجح في كل الاختبارات', 'توقف بعد أول اختبار', 'لم يحضر الاختبار'], 0, 'failed = فشل، و did not quit = لم يستسلم.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'He goed home early.', 'He went home early.', 'go فعل شاذ: went.'),
            X.writing('اكتب ثلاث جمل عن شيء حاولته وفشلت فيه ثم حاولت مرة أخرى. استخدم أفعالاً ماضية (منتظمة وشاذة).', 10, ['tried','failed','again'], 'I tried to learn swimming last year. I failed at first, but I practiced again. Finally, I learned it.', 'استخدمنا tried و failed (منتظم)، و learned (منتظم)، و again للتكرار.'),
            X.speaking('انطق الجملة بثقة، مع تشديد did not:', 'I failed some tests, but I did not quit.', 'أبرز failed و did not quit؛ النهاية t في quit واضحة.')
          ],
          homework: 'اكتب خمس جمل عن يوم أمس مستخدماً خمسة أفعال شاذة مختلفة، ثم جملة منفية بـ didn\'t. ثم شاهد القصة السادسة في A1 عند 21:44:51.'
        }),

        L('منجم الذهب: أسئلة الماضي', 'The Gold Mine: Past Simple Questions', {
          story: { n: 7, t: 79961, titleEn: 'The Gold Mine', titleAr: 'منجم الذهب', book: 'Steve Jobs', rule: 'Past simple questions' },
          objectives: [
            'تكوين أسئلة الماضي بـ Did + فاعل + مصدر؟',
            'طرح أسئلة Wh في الماضي: What did...? Why didn\'t...? Where did...?',
            'الإجابة القصيرة: Yes, he did / No, they didn\'t.',
            'استخدام أدوات الاستفهام في حوار عن زيارة علمية.'
          ],
          sections: [
            S('السؤال في الماضي: Did', [
              'السؤال في الماضي يبدأ بـ Did + فاعل + المصدر: Did you see it? Did he build it? الفعل بعد Did في المصدر دائماً: Did he saw ✗ → Did he see ✓.',
              'أسئلة Wh: أداة السؤال + did + فاعل + مصدر: What did you see? Where did they go? Why didn\'t you use it?',
              'الإجابة القصيرة: Yes, I did. / No, he didn\'t. ولا نكرر الفعل كاملاً غالباً.',
              'وللنفي: didn\'t + المصدر. وللكينونة في الماضي: Was it fast? Were they happy?'
            ]),
            S('قصة قصيرة: منجم الذهب', [
              'In 1979, Steve Jobs visited a famous lab. Scientists there had a computer with a mouse and windows. Jobs looked and asked questions: "What is this? Did you build it? Why is it so slow?" They answered, but they did not use the idea in a product. Jobs went back to his company and said: "We can do this better." The Mac had a mouse, and the world changed.',
              'في عام 1979، زار ستيف جوبز مختبراً مشهوراً. كان لدى العلماء هناك حاسوب بفأرة ونوافذ. نظر جوبز وسأل: «ما هذا؟ هل بنيتموه؟ لماذا هو بطيء جداً؟» أجابوا، لكنهم لم يستخدموا الفكرة في منتج. عاد جوبز إلى شركته وقال: «يمكننا أن نفعل هذا أفضل». كان للماك فأرة، وتغير العالم.',
              'لاحظ: Did you build it? و What is this? أسئلة بصيغة صحيحة، والفعل بعد Did في المصدر (build).'
            ])
          ],
          examples: [
            E('Did you see the mouse?', 'هل رأيت الفأرة؟', 'Did + you + مصدر'),
            E('What did he ask?', 'ماذا سأل؟', 'Wh + did + he'),
            E('Why didn\'t they use it?', 'لماذا لم يستخدموها؟', 'نفي السؤال'),
            E('Where did Jobs go?', 'أين ذهب جوبز؟', 'Where + did'),
            E('Yes, he did. / No, they didn\'t.', 'نعم. / لا.', 'إجابة قصيرة')
          ],
          pron: [
            P('scientist', '/ˈsaɪəntɪst/', 'ساي-نْتِست', 'النبر على الأول'),
            P('mouse', '/maʊs/', 'ماوس', 'حركة /aʊ/'),
            P('ask', '/æsk/', 'أسك', 'حركة /æ/ قصيرة'),
            P('answer', '/ˈænsər/', 'أن-سَر', 'الـ w صامتة'),
            P('change', '/tʃeɪndʒ/', 'تشينج', 'النهاية /dʒ/')
          ],
          vocab: [
            V('lab', 'مختبر', 'اسم', '/læb/', 'The lab is full of machines.', 'المختبر مليء بالآلات.'),
            V('scientist', 'عالم', 'اسم', '/ˈsaɪəntɪst/', 'A scientist works in a lab.', 'عالم يعمل في مختبر.'),
            V('mouse', 'فأرة (حاسوب)', 'اسم', '/maʊs/', 'Click with the mouse.', 'انقر بالفأرة.'),
            V('window', 'نافذة', 'اسم', '/ˈwɪndoʊ/', 'Open a new window.', 'افتح نافذة جديدة.'),
            V('ask', 'يسأل', 'فعل', '/æsk/', 'Ask a question, please.', 'اسأل سؤالاً من فضلك.'),
            V('answer', 'يجيب', 'فعل', '/ˈænsər/', 'Answer my question.', 'أجب عن سؤالي.'),
            V('better', 'أفضل', 'صفة', '/ˈbetər/', 'This idea is better.', 'هذه الفكرة أفضل.'),
            V('change', 'تغيير / يغير', 'اسم / فعل', '/tʃeɪndʒ/', 'The world changed.', 'تغيّر العالم.')
          ],
          grammar: [
            G('أسئلة الماضي البسيط', 'Past Simple: Questions', [
              'Did + فاعل + المصدر؟ Did you see it?',
              'Wh + did + فاعل + مصدر؟ Where did you go?',
              'الإجابة: Yes, I did / No, I didn\'t. والكينونة: Was it fast?'
            ], [
              E('Did they finish the work?', 'هل أنهوا العمل؟', 'Did + they'),
              E('Why did she leave?', 'لماذا رحلت؟', 'Why + did + she')
            ])
          ],
          mistakes: [
            M('Did he saw it?', 'Did he see it?', 'بعد Did نستخدم المصدر.'),
            M('What did he asked?', 'What did he ask?', 'بعد did المصدر ask.'),
            M('Did they used it?', 'Did they use it?', 'بعد Did المصدر use.')
          ],
          dialogues: [
            DLG('جوبز وسيانتست في المختبر', 'زيارة جوبز للمختبر وهو يرى الفأرة لأول مرة.', [
              ['جوبز', 'What is this small thing?', 'ما هذا الشيء الصغير؟'],
              ['العالم', 'It is a mouse. Did you ever use one?', 'إنها فأرة. هل استخدمت واحدة من قبل؟'],
              ['جوبز', 'No, I didn\'t. Why did you build it?', 'لا. لماذا بنيتموها؟'],
              ['العالم', 'We wanted people to use the computer easily.', 'أردنا أن يستخدم الناس الحاسوب بسهولة.'],
              ['جوبز', 'And why didn\'t your company sell it?', 'ولماذا لم تبعها شركتكم؟'],
              ['العالم', 'Good question. Maybe we didn\'t believe in it enough.', 'سؤال جيد. ربما لم نؤمن بها بما يكفي.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: ____ he see the mouse?', ['Did', 'Does', 'Was', 'Is'], 0, 'السؤال في الماضي يبدأ بـ Did.'),
            X.mcq('vocabulary', 'ما معنى «scientist»؟', ['عالم', 'طالب', 'مزارع', 'سائق'], 0, 'scientist = من يعمل في العلم.'),
            X.fill('grammar', 'أكمل بالسؤال الصحيح للفعل (build):', '____ they ____ it in 1979?', 'Did ... build', 'السؤال: Did + فاعل + المصدر build.'),
            X.order('رتّب الكلمات لتكوين سؤال صحيح:', ['Why','didn\'t','they','use','it?'], 'السؤال المنفي: Why + didn\'t + they + مصدر.'),
            X.translate('ترجم إلى الإنجليزية: «ماذا سأل ستيف؟»', 'What did Steve ask?', 'What + did + فاعل + مصدر ask.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Did they sell it? No, they didn\'t.', ['هل باعوه؟ لا', 'هل باعوه؟ نعم', 'هل اشتروه؟ نعم', 'هل صنعوه بالأمس؟'], 0, 'No, they didn\'t = لم يبيعوه.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'Did he saw it?', 'Did he see it?', 'بعد Did نستخدم المصدر see.'),
            X.writing('اكتب ثلاثة أسئلة ماضية عن يوم أمس: Did you...? What did you...? Why did you...?', 10, ['did','you'], 'Did you wake up early? What did you eat? Why did you study English?', 'كل الأسئلة تبدأ بـ Did ثم الفاعل ثم المصدر.'),
            X.speaking('اطرح الأسئلة بنبرة صاعدة طبيعية:', 'Did you see it? Why did you build it?', 'أبرز Did و why؛ النبرة تصعد في سؤال نعم/لا.')
          ],
          homework: 'اكتب حواراً من ستة أسطر بين صحفي وزائر مختبر، باستخدام أربعة أسئلة ماضية مختلفة. ثم شاهد القصة السابعة في A1 عند 22:12:41.'
        }),

        L('الصفحة الفارغة: أدوات الاستفهام', 'The Empty Page: Question Words', {
          story: { n: 8, t: 81873, titleEn: 'The Empty Page', titleAr: 'الصفحة الفارغة', book: 'Alibaba', rule: 'Question words' },
          objectives: [
            'استخدام أدوات الاستفهام: what, where, when, why, who, how.',
            'التمييز بين how many (معدود) و how much (غير معدود/سعر).',
            'ترتيب السؤال: أداة + فعل مساعد + فاعل + فعل.',
            'فهم قصة جاك ما والصفحة الفارغة كفرصة.'
          ],
          sections: [
            S('أدوات الاستفهام: الكلمة الأولى تحدد نوع الجواب', [
              'what (ماذا / ما)، where (أين)، when (متى)، why (لماذا)، who (من)، how (كيف). و how many للعدد مع المعدود، و how much للكمية مع غير المعدود أو للسعر.',
              'الترتيب: أداة السؤال + الفعل المساعد + الفاعل + الفعل الأساسي: Where did he go? What is this? How many books do you have?',
              'who غالباً يسأل عن الفاعل، فلا يحتاج did: Who came? (من جاء؟) ويمكن: Who did you see? (من رأيت؟) لأن who هنا مفعول.'
            ]),
            S('قصة قصيرة: الصفحة الفارغة', [
              'In 1995, Jack Ma visits a friend in the United States. His friend shows him the internet. Jack types a word: "beer". Many results appear. Then he types "China". The page is almost empty. "Where are the Chinese companies?" he asks. "Why is this page empty?" He understands: this empty page is an opportunity. He goes home and starts his first internet company.',
              'في عام 1995، يزور جاك ما صديقاً في الولايات المتحدة. يعرض عليه صديقه الإنترنت. يكتب جاك كلمة: «جعة». تظهر نتائج كثيرة. ثم يكتب «الصين». تكاد الصفحة تكون فارغة. يسأل: «أين الشركات الصينية؟ لماذا هذه الصفحة فارغة؟» يفهم: هذه الصفحة الفارغة فرصة. يعود إلى بلده ويبدأ أول شركة إنترنت له.',
              'لاحظ: Where are...? و Why is...? الترتيب: أداة + فعل + فاعل. و many results (معدود).'
            ])
          ],
          examples: [
            E('Where is the page?', 'أين الصفحة؟', 'where للمكان'),
            E('Why is it empty?', 'لماذا هي فارغة؟', 'why للسبب'),
            E('What did he type?', 'ماذا كتب؟', 'what للشيء'),
            E('Who visited the friend?', 'من زار الصديق؟', 'who للشخص'),
            E('How many results are there?', 'كم عدد النتائج؟', 'how many للعدد')
          ],
          pron: [
            P('internet', '/ˈɪntərnet/', 'إن-تَر-نِت', 'النبر على الأول'),
            P('empty', '/ˈempti/', 'إمپ-تي', 'النبر على الأول'),
            P('opportunity', '/ˌɑːpərˈtuːnəti/', 'أو-پَر-تو-نِتي', 'النبر على الثالث'),
            P('search', '/sɜːrtʃ/', 'سيرتش', 'النهاية /tʃ/'),
            P('type', '/taɪp/', 'تايب', 'حركة /aɪ/ ثم p')
          ],
          vocab: [
            V('internet', 'الإنترنت', 'اسم', '/ˈɪntərnet/', 'I use the internet every day.', 'أستخدم الإنترنت كل يوم.'),
            V('page', 'صفحة', 'اسم', '/peɪdʒ/', 'This page is empty.', 'هذه الصفحة فارغة.'),
            V('empty', 'فارغ', 'صفة', '/ˈempti/', 'The box is empty.', 'الصندوق فارغ.'),
            V('company', 'شركة', 'اسم', '/ˈkʌmpəni/', 'The company is new.', 'الشركة جديدة.'),
            V('opportunity', 'فرصة', 'اسم', '/ˌɑːpərˈtuːnəti/', 'This is a big opportunity.', 'هذه فرصة كبيرة.'),
            V('type', 'يكتب على لوحة المفاتيح', 'فعل', '/taɪp/', 'Type your name here.', 'اكتب اسمك هنا.'),
            V('search', 'بحث / يبحث', 'اسم / فعل', '/sɜːrtʃ/', 'Search for the word "beer".', 'ابحث عن كلمة «جعة».'),
            V('visit', 'يزور', 'فعل', '/ˈvɪzɪt/', 'We visit our uncle every week.', 'نزور عمنا كل أسبوع.')
          ],
          grammar: [
            G('أدوات الاستفهام', 'Question Words', [
              'what ماذا، where أين، when متى، why لماذا، who من، how كيف، how many كم عدد (معدود)، how much كم (غير معدود/سعر).',
              'الترتيب: أداة + فعل مساعد + فاعل + فعل: Where did he go? What is this?',
              'who يسأل عن الفاعل غالباً: Who came? (بلا did).'
            ], [
              E('When did you arrive?', 'متى وصلت؟', 'when + did'),
              E('How much water do you drink?', 'كم من الماء تشرب؟', 'how much + غير معدود')
            ])
          ],
          mistakes: [
            M('Where he is from?', 'Where is he from?', 'الفعل المساعد is قبل الفاعل.'),
            M('What means this?', 'What does this mean?', 'نستخدم does مع what في المضارع.'),
            M('Why you did it?', 'Why did you do it?', 'did قبل الفاعل.')
          ],
          dialogues: [
            DLG('جاك ما وصديقه في الولايات المتحدة', 'جاك يرى الإنترنت للمرة الأولى.', [
              ['جاك', 'What is this machine?', 'ما هذه الآلة؟'],
              ['الصديق', 'It is a computer with the internet. What do you want to search?', 'إنه حاسوب متصل بالإنترنت. ماذا تريد أن تبحث عنه؟'],
              ['جاك', 'Where can I find Chinese companies?', 'أين أجد شركات صينية؟'],
              ['الصديق', 'Type "China" and see. How many results appear?', 'اكتب «الصين» وانظر. كم نتيجة تظهر؟'],
              ['جاك', 'Very few! Why is the page so empty?', 'قليلة جداً! لماذا الصفحة فارغة هكذا؟'],
              ['الصديق', 'Maybe because nobody started yet.', 'ربما لأن لا أحد بدأ بعد.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: ____ did you go yesterday?', ['What', 'Where', 'Who', 'How many'], 1, 'السؤال عن المكان يحتاج Where.'),
            X.mcq('vocabulary', 'ما معنى «empty»؟', ['فارغ', 'ممتلئ', 'طويل', 'غالٍ'], 0, 'empty = فارغ بلا محتوى.'),
            X.fill('grammar', 'أكمل بأداة الاستفهام المناسبة:', '____ is that man? — He is my brother.', 'Who', 'السؤال عن شخص → Who.'),
            X.order('رتّب الكلمات لتكوين سؤال صحيح:', ['Why', 'is', 'the', 'page', 'empty?'], 'الترتيب: أداة + فعل + فاعل.'),
            X.translate('ترجم إلى الإنجليزية: «متى زرت صديقك؟»', 'When did you visit your friend?', 'when + did + فاعل + مصدر.', ['When did you see your friend?']),
            X.listen('استمع وحدد المعنى الصحيح:', 'Jack typed "China", but the page was almost empty.', ['كتب جاك «الصين» لكن الصفحة كانت شبه فارغة', 'كانت الصفحة مليئة بالشركات الصينية', 'لم يكتب شيئاً', 'الإنترنت لم يعمل'], 0, 'typed = كتب، و almost empty = شبه فارغة.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'Where he is from?', 'Where is he from?', 'الفعل is قبل الفاعل he.'),
            X.writing('اكتب ثلاثة أسئلة مختلفة بأدوات What/Where/Why عن قصة أو عن يومك.', 10, ['what', 'where', 'why'], 'What did you do yesterday? Where did you go? Why did you choose that place?', 'استخدمنا ثلاث أدوات استفهام، وكل سؤال بـ did + فاعل + مصدر.'),
            X.speaking('انطق الأسئلة بنبرة طبيعية:', 'Where are the companies? Why is the page empty?', 'أبرز where و why؛ النبرة تصعد في نهاية سؤال نعم/لا.')
          ],
          homework: 'اكتب ثماني أسئلة عن قصة تعرفها (مَن؟ ماذا؟ أين؟ لماذا؟ كيف؟...). ثم شاهد القصة الثامنة في A1 عند 22:44:33.'
        }),

        L('طرق الباب: some / any', 'The Knock: some / any', {
          story: { n: 9, t: 83495, titleEn: 'The Knock', titleAr: 'طرق الباب', book: 'Awaken the Giant Within', rule: 'some / any' },
          objectives: [
            'استخدام some في الإثبات والعروض والطلبات.',
            'استخدام any في النفي والأسئلة العامة.',
            'التمييز بين something/someone و anything/anyone.',
            'سرد موقف كرم بسيط.'
          ],
          sections: [
            S('some أم any؟', [
              'some في الإثبات: There is some bread. ومع الجمع وغير المعدود: some books, some water. وتأتي في العروض والطلبات المهذبة: Would you like some tea? Can I have some water?',
              'any في النفي: There isn\'t any soup. وفي الأسئلة العامة: Do you have any questions? ومع الكلمات المركبة: something/anything (شيء ما)، someone/anyone (شخص ما)، somewhere/anywhere (مكان ما).',
              'القاعدة العملية: إذا كانت الجملة مثبتة وليست عرضاً → some. وإذا كانت منفية أو سؤالاً عاماً → any.'
            ]),
            S('قصة قصيرة: طرق الباب', [
              'It is Thanksgiving night. Tony is alone in his apartment. There is not much food in the kitchen, but there is some bread and a little soup. Then someone knocks on the door. It is his neighbor, an old woman. She has a big plate of food and a warm smile. "I made too much," she says. "Would you like some?" Tony has tears in his eyes. That night he learns: when you give some of what you have, you always have something more.',
              'إنها ليلة عيد الشكر. توني وحيد في شقته. لا يوجد طعام كثير في المطبخ، لكن يوجد بعض الخبز وقليل من الحساء. ثم يطرق أحد الباب. إنها جارته، امرأة عجوز. تحمل طبقاً كبيراً من الطعام وابتسامة دافئة. تقول: «أعددت أكثر من اللازم. هل ترغب في بعضه؟» تدمع عينا توني. في تلك الليلة يتعلم: عندما تعطي بعض ما لديك، يبقى لديك دائماً شيء أكثر.',
              'لاحظ: some bread (إثبات)، not much food (نفي)، Would you like some? (عرض)، something more (مركّب).'
            ])
          ],
          examples: [
            E('There is some bread on the table.', 'يوجد بعض الخبز على الطاولة.', 'some في الإثبات'),
            E('There isn\'t any soup.', 'لا يوجد أي حساء.', 'any في النفي'),
            E('Do you have any questions?', 'هل لديك أي أسئلة؟', 'any في السؤال'),
            E('Would you like some tea?', 'هل ترغب في بعض الشاي؟', 'some في العرض'),
            E('Someone knocked on the door.', 'شخص ما طرق الباب.', 'someone في الإثبات')
          ],
          pron: [
            P('knock', '/nɑːk/', 'ناك', 'الـ k صامتة'),
            P('neighbor', '/ˈneɪbər/', 'ني-بَر', 'النبر على الأول'),
            P('plate', '/pleɪt/', 'پليت', 'حركة /eɪ/'),
            P('soup', '/suːp/', 'سوپ', 'حركة طويلة /uː/'),
            P('offer', '/ˈɔːfər/', 'أو-فَر', 'النبر على الأول')
          ],
          vocab: [
            V('knock', 'يطرق', 'فعل', '/nɑːk/', 'Knock before you enter.', 'اطرق قبل أن تدخل.'),
            V('neighbor', 'جار', 'اسم', '/ˈneɪbər/', 'Our neighbor is very kind.', 'جارنا لطيف جداً.'),
            V('plate', 'طبق', 'اسم', '/pleɪt/', 'Put the food on a plate.', 'ضع الطعام في طبق.'),
            V('soup', 'حساء', 'اسم', '/suːp/', 'The soup is hot.', 'الحساء ساخن.'),
            V('bread', 'خبز', 'اسم', '/bred/', 'We eat bread for breakfast.', 'نأكل الخبز على الفطور.'),
            V('offer', 'يعرض / عرض', 'فعل / اسم', '/ˈɔːfər/', 'She offered me a plate of food.', 'عرضت عليّ طبقاً من الطعام.'),
            V('smile', 'ابتسامة / يبتسم', 'اسم / فعل', '/smaɪl/', 'His smile was warm.', 'كانت ابتسامته دافئة.'),
            V('give', 'يعطي', 'فعل', '/ɡɪv/', 'Give a little and get a lot.', 'أعطِ قليلاً وتحصل على كثير.')
          ],
          grammar: [
            G('some / any', 'some / any', [
              'some: الإثبات والعروض والطلبات (There is some milk. Would you like some?).',
              'any: النفي والأسئلة العامة (There isn\'t any milk. Do you have any?).',
              'المركبات: something/anything، someone/anyone، somewhere/anywhere.'
            ], [
              E('I have some good news.', 'لديّ أخبار جيدة.', 'إثبات'),
              E('I don\'t have any time.', 'ليس لديّ أي وقت.', 'نفي')
            ])
          ],
          mistakes: [
            M('There isn\'t some food.', 'There isn\'t any food.', 'النفي يأخذ any.'),
            M('I have any bread.', 'I have some bread.', 'الإثبات يأخذ some.'),
            M('Would you like any tea?', 'Would you like some tea?', 'العرض المهذب يفضل some.')
          ],
          dialogues: [
            DLG('توني وجارته', 'طرق الباب في ليلة عيد الشكر.', [
              ['الجارة', 'Good evening, Tony! Are you alone tonight?', 'مساء الخير يا توني! هل أنت وحدك الليلة؟'],
              ['توني', 'Yes, I am. Is there something I can do for you?', 'نعم. هل هناك شيء أستطيع فعله لك؟'],
              ['الجارة', 'I made some food. Would you like some?', 'أعددت بعض الطعام. هل ترغب في بعضه؟'],
              ['توني', 'Really? But you don\'t have much for yourself!', 'حقاً؟ لكن ليس لديك الكثير لنفسك!'],
              ['الجارة', 'I have enough, and sharing makes it more.', 'لديّ ما يكفي، والمشاركة تجعله أكثر.'],
              ['توني', 'Then yes, please. Thank you! You are very kind.', 'إذن نعم من فضلك. شكراً لك! أنت لطيفة جداً.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: There isn\'t ____ milk.', ['some', 'any', 'many', 'much'], 1, 'النفي يأخذ any.'),
            X.mcq('vocabulary', 'ما معنى «neighbor»؟', ['جار', 'طاهٍ', 'سائق', 'تاجر'], 0, 'neighbor = الجار أو الجارة.'),
            X.fill('grammar', 'أكمل بالكلمة الصحيحة (some / any):', 'Would you like ____ tea?', 'some', 'في العرض المهذب نستخدم some.', ['any']),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['Someone', 'knocked', 'on', 'the', 'door.'], 'الترتيب: فاعل + فعل + حرف جر + اسم.'),
            X.translate('ترجم إلى الإنجليزية: «هل لديك أي أسئلة؟»', 'Do you have any questions?', 'السؤال العام يأخذ any.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'There was some bread, but there wasn\'t any soup.', ['كان هناك بعض الخبز لكن لم يكن هناك حساء', 'كان هناك حساء فقط', 'لا شيء على الطاولة', 'كان هناك خبز وحساء كثير'], 0, 'some للخبز (إثبات)، any للحساء في النفي.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'There isn\'t some food.', 'There isn\'t any food.', 'النفي يأخذ any.'),
            X.writing('اكتب جملتين عن مطبخك: استخدم some في واحدة و any في النفي أو السؤال.', 9, ['some', 'any'], 'There is some rice in the kitchen. There isn\'t any milk, so I will buy some.', 'استخدمنا some في الإثبات، و any في النفي.'),
            X.speaking('انطق الجملة بوضوح مع تمييز some و any:', 'There is some bread, and there isn\'t any soup.', 'some /sʌm/ في الإثبات، any /ˈeni/ في النفي.')
          ],
          homework: 'اكتب قائمة بما يوجد وما لا يوجد في مطبخك (خمسة أشياء بـ some/any على الأقل). ثم شاهد القصة التاسعة في A1 عند 23:11:35.'
        }),

        L('كلمات ورفوف: much / many / a lot of', 'Words and Shelves: much / many / a lot of', {
          story: { n: 10, t: 85114, titleEn: 'Words and Shelves', titleAr: 'كلمات ورفوف', book: 'The Infinite Game', rule: 'much / many / a lot of' },
          objectives: [
            'التمييز بين much مع غير المعدود و many مع المعدود الجمع.',
            'استخدام a lot of مع الاثنين في الإثبات.',
            'طرح How much / How many والإجابة عنهما.',
            'فهم قصة قرار تجاري صعب بين المال والكلمات.'
          ],
          sections: [
            S('كم؟ much أم many؟', [
              'many + اسم جمع معدود: many books, many people, many cigarettes. و much + اسم غير معدود: much money, much time, much water.',
              'a lot of تصلح للاثنين في الإثبات: a lot of books / a lot of money. أما much فتكثُر في النفي والسؤال: We don\'t have much time. How much money do you need?',
              'السؤال: How many + جمع؟ How many customers came? و How much + غير معدود؟ How much water? وأيضاً للسعر: How much is it?',
              'قليل/قليل جداً: a few + معدود (a few books)، a little + غير معدود (a little water).'
            ]),
            S('قصة قصيرة: كلمات ورفوف', [
              'CVS is a big pharmacy. On its shelves, there are many cigarettes. Cigarettes are bad for health, but they make a lot of money. The leaders look at the numbers: how much money do cigarettes bring? A lot. But their words say: "We help people live better." Then they decide: no more cigarettes. They lose money, but their words and their shelves are the same now. Many customers respect them, and the company grows in a different way.',
              'CVS صيدلية كبيرة. على رفوفها سجائر كثيرة. السجائر ضارة بالصحة، لكنها تجلب مالاً كثيراً. ينظر القادة إلى الأرقام: كم من المال تجلبه السجائر؟ كثير. لكن كلماتهم تقول: «نساعد الناس على العيش أفضل». ثم يقررون: لا مزيد من السجائر. يخسرون مالاً، لكن كلماتهم ورفوفهم متوافقة الآن. كثير من الزبائن يحترمونهم، وتنمو الشركة بطريقة مختلفة.',
              'لاحظ: many cigarettes (معدود)، a lot of money / much money (غير معدود)، و How much money...? و Many customers (معدود).'
            ])
          ],
          examples: [
            E('There are many cigarettes on the shelves.', 'توجد سجائر كثيرة على الرفوف.', 'many + جمع'),
            E('They made a lot of money.', 'جمعوا مالاً كثيراً.', 'a lot of + غير معدود'),
            E('How much money is this?', 'كم من المال هذا؟', 'how much'),
            E('How many customers came?', 'كم عدد الزبائن الذين جاءوا؟', 'how many'),
            E('We don\'t have much time.', 'ليس لدينا وقت كثير.', 'much في النفي')
          ],
          pron: [
            P('shelves', '/ʃelvz/', 'شيلڤز', 'جمع shelf والنهاية /vz/'),
            P('cigarette', '/ˌsɪɡəˈret/', 'سِ-گَ-ريت', 'النبر على الأخير'),
            P('health', '/helθ/', 'هيلث', 'النهاية /θ/'),
            P('decision', '/dɪˈsɪʒən/', 'دِ-سِژِن', 'النهاية /ʒən/'),
            P('lose', '/luːz/', 'لوز', 'حركة طويلة /uː/ ثم /z/')
          ],
          vocab: [
            V('shelf', 'رف (الجمع shelves)', 'اسم', '/ʃelf/', 'The books are on the shelf.', 'الكتب على الرف.'),
            V('cigarette', 'سيجارة', 'اسم', '/ˌsɪɡəˈret/', 'He stopped smoking cigarettes.', 'توقف عن تدخين السجائر.'),
            V('health', 'صحة', 'اسم', '/helθ/', 'Good food is good for health.', 'الطعام الجيد مفيد للصحة.'),
            V('money', 'مال', 'اسم', '/ˈmʌni/', 'He saved a lot of money.', 'ادّخر مالاً كثيراً.'),
            V('customer', 'زبون', 'اسم', '/ˈkʌstəmər/', 'The customer is waiting.', 'الزبون ينتظر.'),
            V('respect', 'احترام / يحترم', 'اسم / فعل', '/rɪˈspekt/', 'I respect your decision.', 'أحترم قرارك.'),
            V('decision', 'قرار', 'اسم', '/dɪˈsɪʒən/', 'It was a hard decision.', 'كان قراراً صعباً.'),
            V('lose', 'يخسر / يفقد', 'فعل', '/luːz/', 'Don\'t lose your keys.', 'لا تفقد مفاتيحك.')
          ],
          grammar: [
            G('much / many / a lot of', 'much / many / a lot of', [
              'many + معدود جمع: many books. much + غير معدود: much water. a lot of + الاثنان في الإثبات.',
              'much في النفي والسؤال أكثر: We don\'t have much time. How much money?',
              'How many + جمع؟ / How much + غير معدود أو سعر؟'
            ], [
              E('There are many people here.', 'يوجد أناس كثيرون هنا.', 'many + معدود'),
              E('There is a lot of water.', 'يوجد ماء كثير.', 'a lot of + غير معدود')
            ])
          ],
          mistakes: [
            M('many money', 'much money', 'money غير معدود → much (أو a lot of).'),
            M('much people', 'many people', 'people جمع → many.'),
            M('a lot of informations', 'a lot of information', 'information غير معدودة بلا s.')
          ],
          dialogues: [
            DLG('في الصيدلية: زبون وموظفة', 'زبون يلاحظ أن رف السجائر فارغ.', [
              ['الزبون', 'Excuse me, how many cigarette brands do you have?', 'عذراً، كم نوع سيجارة لديكم؟'],
              ['الموظفة', 'None now. We made a decision: no more cigarettes.', 'لا شيء الآن. اتخذنا قراراً: لا مزيد من السجائر.'],
              ['الزبون', 'Really? But you made a lot of money from them!', 'حقاً؟ لكنكم جنيتم مالاً كثيراً منها!'],
              ['الموظفة', 'Yes, a lot. But our words say we help people live better.', 'نعم، كثيراً. لكن كلماتنا تقول إننا نساعد الناس على العيش أفضل.'],
              ['الزبون', 'How much money did you lose?', 'كم من المال خسرتم؟'],
              ['الموظفة', 'Much at first. But many customers respect us now.', 'كثيراً في البداية. لكن كثيراً من الزبائن يحترموننا الآن.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: How ____ money do you have?', ['many', 'much', 'few', 'lot'], 1, 'money غير معدود → how much.'),
            X.mcq('vocabulary', 'ما معنى «decision»؟', ['قرار', 'رف', 'سيجارة', 'زبون'], 0, 'decision = قرار تختاره بعد تفكير.'),
            X.fill('grammar', 'أكمل بالكلمة الصحيحة (much / many):', 'There are ____ books on the shelf.', 'many', 'books جمع معدود → many.', ['a lot of']),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['They', 'lost', 'a', 'lot', 'of', 'money.'], 'الترتيب: فاعل + ماضٍ + a lot of + غير معدود.'),
            X.translate('ترجم إلى الإنجليزية: «كم عدد الزبائن اليوم؟»', 'How many customers are there today?', 'how many + اسم جمع معدود.', ['How many customers came today?']),
            X.listen('استمع وحدد المعنى الصحيح:', 'The company lost some money, but many people respected it.', ['خسرت الشركة بعض المال لكن كثيراً من الناس احترموها', 'ربحت الشركة مالاً كثيراً', 'لم يحترمها أحد', 'الشركة أغلقت'], 0, 'lost = خسرت، و many people respected it = احترمها كثيرون.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'There are much people here.', 'There are many people here.', 'people جمع → many.'),
            X.writing('اكتب جملتين: واحدة بـ much والأخرى بـ many عن أشياء في بيتك.', 9, ['much', 'many'], 'There are many books in my room, but there isn\'t much space on the shelf.', 'استخدمنا many مع books (جمع) و much مع space (غير معدود).'),
            X.speaking('انطق الجملة مع تمييز much و many:', 'There are many people, but there isn\'t much time.', 'many للمعدود، much لغير المعدود.')
          ],
          homework: 'صف غرفتك في خمس جمل باستخدام much / many / a lot of، واذكر شيئاً واحداً لا يوجد منه الكثير. ثم شاهد القصة العاشرة في A1 عند 23:38:34.'
        })
      ]
    },
    /* ================= a1-t3: الدورة الثانية — القصص 11–15 ================= */
    {
      id: 'a1-t3', slug: 'a1-cycle-2-adverbs-comparison', icon: 'layers', color: '#065F46',
      ar: 'الدورة الثانية: الظروف والمقارنة', en: 'Cycle 2: Adverbs & Comparison',
      desc: 'القصص 11–15 من الفيديو: الرجل الذي خرج صامتاً، الباب المغلق، هادئ جداً، عشر ثوانٍ، الاتجاه الخاطئ — مع ظروف التكرار والأسلوب، very/too، والمقارنة والتفضيل.',
      lessons: [
        L('الرجل الذي خرج صامتاً: ظروف التكرار', 'The Man Who Left Quietly: Adverbs of Frequency', {
          story: { n: 11, t: 87030, titleEn: 'The Man Who Left Quietly', titleAr: 'الرجل الذي خرج صامتاً', book: 'Good to Great', rule: 'Adverbs of frequency' },
          objectives: [
            'استخدام ظروف التكرار: always, usually, often, sometimes, rarely, never.',
            'معرفة نسبة كل ظرف وترتيبه الصحيح في الجملة.',
            'وضع الظرف قبل الفعل الأساسي وبعد فعل الكينونة be.',
            'سرد روتين شخص صامت بطريقة واضحة.'
          ],
          sections: [
            S('ظروف التكرار: كم مرة يحدث الفعل؟', [
              'ظروف التكرار تخبرنا كم مرة يحدث الفعل: always (دائماً 100%)، usually (عادةً)، often (غالباً)، sometimes (أحياناً)، rarely/seldom (نادراً)، never (أبداً).',
              'مكانها قبل الفعل الأساسي: He always listens. She often helps. They never argue. لكنها تأتي بعد فعل الكينونة be: He is always early. They are never late.',
              'مع الفعل المساعد توضع بين المساعد والفعل الأساسي: I have never seen it. She doesn\'t usually speak. وفي السؤال: Do you often read? — Yes, I do. / No, I don\'t.'
            ]),
            S('قصة قصيرة: الرجل الذي خرج صامتاً', [
              'A quiet man works in a big company. Every morning he arrives early and sits in the back of the room. In meetings he always listens and rarely speaks. He often helps new workers, but he never talks about himself. People sometimes forget he is there. One day the boss says: "We need a new plan." The quiet man puts one page on the table and leaves the room quietly. Everyone reads the page. It is the best plan they have ever seen. The boss runs after him. "Why do you never speak?" he asks. The man smiles and says: "I usually listen first."',
              'رجل هادئ يعمل في شركة كبيرة. كل صباح يصل مبكراً ويجلس في آخر الغرفة. في الاجتماعات يستمع دائماً ونادراً ما يتكلم. غالباً ما يساعد العمال الجدد، لكنه لا يتحدث عن نفسه أبداً. ينسى الناس أحياناً أنه موجود. في يوم من الأيام يقول المدير: «نحتاج خطة جديدة». يضع الرجل الهادئ صفحة واحدة على الطاولة ويخرج من الغرفة بهدوء. يقرأ الجميع الصفحة. إنها أفضل خطة رأوها في حياتهم. يجري المدير خلفه. يسأل: «لماذا لا تتكلم أبداً؟» يبتسم الرجل ويقول: «أنا عادةً أستمع أولاً».',
              'لاحظ: always listens (قبل الفعل)، is there (بعد be)، never speaks، sometimes forget، rarely speaks.'
            ])
          ],
          examples: [
            E('He always listens in meetings.', 'يستمع دائماً في الاجتماعات.', 'always قبل الفعل'),
            E('He is always early.', 'يكون دائماً مبكراً.', 'بعد فعل الكينونة'),
            E('He rarely speaks about himself.', 'نادراً ما يتحدث عن نفسه.', 'rarely = نادراً'),
            E('They sometimes forget he is there.', 'ينسون أحياناً أنه موجود.', 'sometimes قبل الفعل'),
            E('Why do you never speak?', 'لماذا لا تتكلم أبداً؟', 'never بعد المساعد do')
          ],
          pron: [
            P('always', '/ˈɔːlweɪz/', 'أول-ويز', 'النبر على الأول'),
            P('usually', '/ˈjuːʒuəli/', 'يو-ژُو-ألي', 'أربعة مقاطع والنبر على الأول'),
            P('rarely', '/ˈrerli/', 'رير-لي', 'النبر على الأول'),
            P('sometimes', '/ˈsʌmtaɪmz/', 'سَم-تايمز', 'النهاية /z/'),
            P('never', '/ˈnevər/', 'نِڤَر', 'النبر على الأول')
          ],
          vocab: [
            V('always', 'دائماً', 'ظرف تكرار', '/ˈɔːlweɪz/', 'He always arrives early.', 'يصل دائماً مبكراً.'),
            V('usually', 'عادةً', 'ظرف تكرار', '/ˈjuːʒuəli/', 'I usually drink tea.', 'عادةً أشرب الشاي.'),
            V('often', 'غالباً', 'ظرف تكرار', '/ˈɔːfən/', 'She often helps new workers.', 'غالباً تساعد العمال الجدد.'),
            V('sometimes', 'أحياناً', 'ظرف تكرار', '/ˈsʌmtaɪmz/', 'People sometimes forget him.', 'ينساه الناس أحياناً.'),
            V('rarely', 'نادراً', 'ظرف تكرار', '/ˈrerli/', 'He rarely speaks in meetings.', 'نادراً ما يتكلم في الاجتماعات.'),
            V('never', 'أبداً / لا... أبداً', 'ظرف تكرار', '/ˈnevər/', 'He never argues with people.', 'لا يجادل الناس أبداً.'),
            V('meeting', 'اجتماع', 'اسم', '/ˈmiːtɪŋ/', 'The meeting starts at nine.', 'الاجتماع يبدأ في التاسعة.'),
            V('plan', 'خطة', 'اسم', '/plæn/', 'This is a good plan.', 'هذه خطة جيدة.')
          ],
          grammar: [
            G('ظروف التكرار', 'Adverbs of Frequency', [
              'always (100%)، usually (90%)، often (70%)، sometimes (50%)، rarely/seldom (10%)، never (0%).',
              'الموضع: قبل الفعل الأساسي (He always arrives early)، وبعد be (He is always early)، وبين الفعل المساعد والفعل الأساسي (I have never seen it).',
              'السؤال: Do you often read? — Yes, I do. / No, I don\'t. ولا نضيف s للفعل بعد does: She doesn\'t usually speak.'
            ], [
              E('She usually works late.', 'هي عادةً تعمل متأخرة.', 'قبل الفعل الأساسي'),
              E('They are never late.', 'هم لا يتأخرون أبداً.', 'بعد فعل الكينونة')
            ])
          ],
          mistakes: [
            M('He always is late.', 'He is always late.', 'الظرف يأتي بعد فعل الكينونة be.'),
            M('I never have seen it.', 'I have never seen it.', 'بين الفعل المساعد have والفعل الأساسي seen.'),
            M('She doesn\'t usually speaks.', 'She doesn\'t usually speak.', 'بعد does لا نضيف s للفعل.')
          ],
          dialogues: [
            DLG('الرجل الهادئ والمدير', 'بعد الاجتماع الذي قدّم فيه الرجل الهادئ خطته.', [
              ['المدير', 'Your plan is excellent. How do you always know the answers?', 'خطتك ممتازة. كيف تعرف الإجابات دائماً؟'],
              ['الرجل', 'I do not always know. I usually listen first.', 'لا أعرف دائماً. عادةً أستمع أولاً.'],
              ['المدير', 'But you rarely speak in our meetings.', 'لكنك نادراً ما تتكلم في اجتماعاتنا.'],
              ['الرجل', 'I sometimes have ideas, but I often send them by email.', 'أحياناً تكون لديّ أفكار، لكنني غالباً أرسلها بالبريد الإلكتروني.'],
              ['المدير', 'Why do you never tell us about yourself?', 'لماذا لا تخبرنا عن نفسك أبداً؟'],
              ['الرجل', 'Because the work speaks for me.', 'لأن العمل يتحدث عني.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أي جملة صحيحة؟', ['He always is early.', 'He is always early.', 'He is early always.', 'Always he is early.'], 1, 'ظرف التكرار يأتي بعد فعل الكينونة be.'),
            X.mcq('vocabulary', 'ما معنى «rarely»؟', ['نادراً', 'دائماً', 'غالباً', 'أبداً'], 0, 'rarely = نادراً (10%).'),
            X.fill('grammar', 'أكمل بظرف التكرار المناسب (النسبة 0%):', 'He ____ talks about himself.', 'never', 'النسبة 0% → never قبل الفعل الأساسي.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['He', 'always', 'arrives', 'early', 'for', 'work.'], 'ظرف التكرار قبل الفعل الأساسي.'),
            X.translate('ترجم إلى الإنجليزية: «هي عادةً تذهب إلى العمل بالحافلة.»', 'She usually goes to work by bus.', 'usually قبل الفعل، والفعل goes مع she.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'In meetings he always listens and rarely speaks.', ['في الاجتماعات يستمع دائماً ونادراً ما يتكلم', 'في الاجتماعات يتكلم دائماً ولا يستمع', 'لا يحضر الاجتماعات أبداً', 'غالباً يترك الاجتماع مبكراً'], 0, 'always listens = يستمع دائماً، rarely speaks = نادراً ما يتكلم.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'He is never late, and he always is early.', 'He is never late, and he is always early.', 'الظرف بعد فعل الكينونة is.'),
            X.writing('اكتب ثلاث جمل عن روتينك اليومي باستخدام always و usually و never.', 12, ['always', 'usually', 'never'], 'I always wake up at six. I usually drink tea and read for ten minutes. I never go to bed late on weekdays.', 'ظرف التكرار قبل الفعل، وnever في النفي.'),
            X.speaking('انطق الجملة مع إبراز ظرف التكرار:', 'He is always early, and he never leaves before the meeting ends.', 'أبرز always و never؛ وبعد is يكون always.')
          ],
          homework: 'اكتب فقرة من ست جمل عن شخص تحبه مستخدماً خمسة من ظروف التكرار (always, usually, often, sometimes, rarely/never). ثم شاهد القصة الحادية عشرة في A1 عند 24:10:30.'
        }),

        L('الباب المغلق: ظروف الأسلوب', 'The Closed Door: Adverbs of Manner', {
          story: { n: 12, t: 88946, titleEn: 'The Closed Door', titleAr: 'الباب المغلق', book: 'Who Moved My Cheese?', rule: 'Adverbs of manner' },
          objectives: [
            'تكوين ظروف الأسلوب من الصفات بإضافة -ly: quiet → quietly.',
            'معرفة الشواذ: good → well، fast → fast، hard → hard.',
            'وضع ظرف الأسلوب بعد الفعل أو بعد المفعول.',
            'وصف طريقة حدوث الفعل بدقة في موقف منزلي.'
          ],
          sections: [
            S('كيف يحدث الفعل؟ ظروف الأسلوب', [
              'ظرف الأسلوب يصف كيفية حدوث الفعل، وغالباً نكوّنه بإضافة -ly إلى الصفة: quiet → quietly (بهدوء)، quick → quickly (بسرعة)، careful → carefully (بحذر)، slow → slowly (ببطء)، loud → loudly (بصوت عالٍ).',
              'إملاء: easy → easily (y تصبح i)، happy → happily، simple → simply. وشواذ: good → well (جيداً)، fast → fast (بسرعة)، hard → hard (بجد/بقوة)، late → late، early → early.',
              'الموضع: بعد الفعل (He walks slowly)، أو بعد الفعل + المفعول (She opens the box carefully). ولا توضع بين الفعل والمفعول: (خطأ) She opens carefully the box.'
            ]),
            S('قصة قصيرة: الباب المغلق', [
              'A little boy wants to see what is behind a closed door. He pushes it hard, and the door makes a loud noise. His mother comes quickly and says: "Open it slowly and carefully." He tries again. He turns the handle quietly, and the door opens easily. Behind it, a small puppy is sleeping peacefully. Every day the boy opens the door carefully, and the puppy runs to him happily. One day his mother asks: "Why do you walk so quietly now?" He smiles and says: "I learned the door."',
              'صبي صغير يريد أن يرى ما خلف باب مغلق. يدفعه بقوة، والباب يصدر صوتاً عالياً. تأتي أمه مسرعة وتقول: «افتحه ببطء وبحذر». يحاول مرة أخرى. يدير المقبض بهدوء، وينفتح الباب بسهولة. خلفه، جرو صغير ينام بسلام. كل يوم يفتح الصبي الباب بحذر، ويركض الجرو إليه بسعادة. في يوم ما تسأله أمه: «لماذا تمشي بهدوء هكذا الآن؟» يبتسم ويقول: «لقد تعلّمت الباب».',
              'لاحظ: pushes it hard (بقوة)، comes quickly، opens it slowly and carefully، opens easily، runs happily، walks quietly.'
            ])
          ],
          examples: [
            E('She speaks quietly.', 'تتكلم بهدوء.', 'quiet + ly'),
            E('He works hard.', 'يعمل بجد.', 'hard = بجد'),
            E('She sings well.', 'تغني جيداً.', 'good → well'),
            E('Open the door slowly.', 'افتح الباب ببطء.', 'slowly بعد الفعل'),
            E('They run fast.', 'يركضون بسرعة.', 'fast ظرف بلا ly')
          ],
          pron: [
            P('quietly', '/ˈkwaɪətli/', 'كواي-تلي', 'ثلاثة مقاطع'),
            P('carefully', '/ˈkerfəli/', 'كير-فَ-لي', 'النبر على الأول'),
            P('easily', '/ˈiːzəli/', 'إي-زَ-لي', 'النهاية /li/'),
            P('loud', '/laʊd/', 'لاود', 'الحركة /aʊ/'),
            P('hard', '/hɑːrd/', 'هارد', 'الـ r واضحة في الأمريكي')
          ],
          vocab: [
            V('door', 'باب', 'اسم', '/dɔːr/', 'The door is closed.', 'الباب مغلق.'),
            V('push', 'يدفع', 'فعل', '/pʊʃ/', 'Push the door hard.', 'ادفع الباب بقوة.'),
            V('noise', 'ضجيج / صوت مزعج', 'اسم', '/nɔɪz/', 'The door makes a loud noise.', 'الباب يصدر صوتاً عالياً.'),
            V('carefully', 'بحذر', 'ظرف', '/ˈkerfəli/', 'Open it carefully.', 'افتحه بحذر.'),
            V('slowly', 'ببطء', 'ظرف', '/ˈsloʊli/', 'He walks slowly.', 'يمشي ببطء.'),
            V('easily', 'بسهولة', 'ظرف', '/ˈiːzəli/', 'The door opens easily.', 'الباب ينفتح بسهولة.'),
            V('puppy', 'جرو', 'اسم', '/ˈpʌpi/', 'The puppy is sleeping.', 'الجرو نائم.'),
            V('quietly', 'بهدوء', 'ظرف', '/ˈkwaɪətli/', 'He closes the door quietly.', 'يغلق الباب بهدوء.')
          ],
          grammar: [
            G('ظروف الأسلوب', 'Adverbs of Manner', [
              'التكوين: صفة + ly → ظرف: quiet → quietly، quick → quickly، careful → carefully، slow → slowly.',
              'إملاء: easy → easily، happy → happily. وشواذ: good → well، fast → fast، hard → hard، late → late، early → early.',
              'الموضع: بعد الفعل أو المفعول: He walks slowly. She opened the box carefully. ولا يفصل الظرف بين الفعل والمفعول.'
            ], [
              E('He answered the question easily.', 'أجاب عن السؤال بسهولة.', 'easily بعد المفعول'),
              E('Please speak slowly.', 'تكلّم ببطء من فضلك.', 'slowly بعد الفعل')
            ])
          ],
          mistakes: [
            M('He speaks English good.', 'He speaks English well.', 'نصف الكيفية بـ well لا good.'),
            M('She opens carefully the box.', 'She opens the box carefully.', 'الظرف لا يفصل الفعل عن المفعول.'),
            M('He runs fastly.', 'He runs fast.', 'fast ظرف وصفة معاً؛ لا نقول fastly.')
          ],
          dialogues: [
            DLG('الصبي وأمه', 'أمام الباب المغلق.', [
              ['الأم', 'What are you doing near that door?', 'ماذا تفعل قرب ذلك الباب؟'],
              ['الصبي', 'I want to see the room, but the door is closed.', 'أريد رؤية الغرفة، لكن الباب مغلق.'],
              ['الأم', 'Then open it slowly and carefully.', 'إذن افتحه ببطء وبحذر.'],
              ['الصبي', 'I pushed it hard before, and it made a loud noise.', 'دفعته بقوة من قبل، وأصدر صوتاً عالياً.'],
              ['الأم', 'The puppy is sleeping behind it now.', 'الجرو نائم خلفه الآن.'],
              ['الصبي', 'Oh! I will turn the handle quietly.', 'آه! سأدير المقبض بهدوء.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'اختر الظرف الصحيح: She sings ____.', ['well', 'good', 'goodly', 'weller'], 0, 'نصف الفعل بـ well.'),
            X.mcq('vocabulary', 'ما معنى «noise»؟', ['ضجيج / صوت مزعج', 'باب', 'هدوء', 'مقبض'], 0, 'noise = صوت عالٍ مزعج.'),
            X.fill('grammar', 'أكمل بالظرف الصحيح من (careful):', 'Please drive ____ in the city.', 'carefully', 'careful + ly = carefully.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['She', 'opened', 'the', 'box', 'carefully.'], 'الظرف بعد المفعول.'),
            X.translate('ترجم إلى الإنجليزية: «تتكلم بهدوء وتعمل بجد.»', 'She speaks quietly and works hard.', 'quiet + ly و hard ظرف بلا ly.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'He pushed the door hard, so it made a loud noise.', ['دفع الباب بقوة فصدر عنه صوت عالٍ', 'فتح الباب بهدوء فلم يسمع أحد', 'ترك الباب مفتوحاً وخرج مسرعاً', 'غلق الباب بلطف ودخل الغرفة'], 0, 'hard = بقوة، loud noise = صوت عالٍ.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'He speaks English good.', 'He speaks English well.', 'نصف الفعل بـ well.'),
            X.writing('اكتب ثلاث جمل عن أسلوبك في المذاكرة، مستخدماً ظرفي أسلوب على الأقل.', 10, ['carefully', 'well'], 'I study carefully and I do my homework well. I always listen quietly in class.', 'استخدمنا carefully و well ظرفي أسلوب بعد الفعل أو المفعول.'),
            X.speaking('انطق الجملة واعتنِ بنطق -ly في الظروف:', 'She opened the door slowly and carefully, and the puppy ran to her happily.', '-ly تُنطق /li/؛ والنبر يبقى على مقطع الصفة الأصلي.')
          ],
          homework: 'اكتب حواراً قصيراً من أربعة أسطر بين أم وابنها أمام باب مغلق، مستخدماً ظرفي أسلوب على الأقل. ثم شاهد القصة الثانية عشرة في A1 عند 24:42:26.'
        }),

        L('هادئ جداً: very / too', 'Too Quiet: very / too', {
          story: { n: 13, t: 90862, titleEn: 'Too Quiet', titleAr: 'هادئ جداً', book: 'Thinking, Fast and Slow', rule: 'very / too' },
          objectives: [
            'التمييز بين very (جداً) و too (أكثر من اللازم) في المعنى.',
            'صياغة too + صفة + to + مصدر (too tired to walk).',
            'استخدام very + صفة فقط دون to + مصدر.',
            'وصف مكان أو موقف: جميل جداً أم زائد عن اللازم.'
          ],
          sections: [
            S('very أم too؟ الجيد جداً والزائد عن اللازم', [
              'very = جداً: تقوّي الصفة بلا معنى سلبي بالضرورة: It is very quiet here (هادئ جداً، شيء جميل). وتأتي مع الصفات والأحوال: very good, very slowly.',
              'too = أكثر من اللازم (ومعناها سلبي غالباً): The room is too quiet, I can\'t sleep. too + صفة + to + مصدر: It is too loud to study (صاخبة لدرجة لا تسمح بالدراسة).',
              'لا نقول very + صفة + to + مصدر: (خطأ) I am very tired to walk. الصحيح: I am too tired to walk. أما very فيمكن أن تليها جملة: It is very quiet, so I can sleep.'
            ]),
            S('قصة قصيرة: هادئ جداً', [
              'A man moves to a new house in a small village. "It is very quiet here," he says, and he smiles. He likes the trees and the long, slow mornings. But after a month, the house is too quiet. He cannot sleep. The nights are too long and too dark. He is too tired at work. One day he buys an old radio. It is a little too loud at first, so he turns it down. Now the house is very quiet, but it is not too quiet. The man sleeps well.',
              'ينتقل رجل إلى بيت جديد في قرية صغيرة. يقول: «الجو هادئ جداً هنا»، ويبتسم. تعجبه الأشجار والصباحات الطويلة الهادئة. لكن بعد شهر، يصبح البيت هادئاً أكثر من اللازم. لا يستطيع النوم. الليالي طويلة جداً ومظلمة جداً. يكون متعباً جداً في العمل. في يوم ما يشتري مذياعاً قديماً. صوته مرتفع أكثر من اللازم في البداية، فيخفضه. الآن البيت هادئ جداً، لكنه ليس هادئاً أكثر من اللازم. ينام الرجل جيداً.',
              'لاحظ: very quiet (جيد)، too quiet (مشكلة)، too long / too dark، too tired، too loud.'
            ])
          ],
          examples: [
            E('The village is very quiet.', 'القرية هادئة جداً.', 'very + صفة'),
            E('The house is too quiet.', 'البيت هادئ أكثر من اللازم.', 'too = أكثر من اللازم'),
            E('I am too tired to work.', 'أنا متعب أكثر من اللازم للعمل.', 'too + صفة + to + مصدر'),
            E('The radio is too loud.', 'المذياع صاخب أكثر من اللازم.', 'too + صفة'),
            E('The nights are very long.', 'الليالي طويلة جداً.', 'very + صفة')
          ],
          pron: [
            P('quiet', '/ˈkwaɪət/', 'كواي-ت', 'نهايتها /ət/ وليست /ti/'),
            P('village', '/ˈvɪlɪdʒ/', 'ڤي-لِج', 'النهاية /dʒ/'),
            P('dark', '/dɑːrk/', 'دارك', 'الـ r في الأمريكي'),
            P('tired', '/ˈtaɪərd/', 'تايَرْد', 'النبر على الأول'),
            P('radio', '/ˈreɪdioʊ/', 'رَيْ-دي-أو', 'ثلاثة مقاطع')
          ],
          vocab: [
            V('village', 'قرية', 'اسم', '/ˈvɪlɪdʒ/', 'He lives in a small village.', 'يعيش في قرية صغيرة.'),
            V('move', 'ينتقل / يحرّك', 'فعل', '/muːv/', 'They move to a new house.', 'ينتقلون إلى بيت جديد.'),
            V('quiet', 'هادئ', 'صفة', '/ˈkwaɪət/', 'The village is very quiet.', 'القرية هادئة جداً.'),
            V('too', 'أكثر من اللازم / جداً', 'ظرف', '/tuː/', 'The room is too loud.', 'الغرفة صاخبة أكثر من اللازم.'),
            V('sleep', 'ينام', 'فعل', '/sliːp/', 'I sleep for eight hours.', 'أنام ثماني ساعات.'),
            V('radio', 'مذياع', 'اسم', '/ˈreɪdioʊ/', 'He listens to the radio.', 'يستمع إلى المذياع.'),
            V('turn down', 'يخفض الصوت', 'فعل مركب', '/tɜːrn daʊn/', 'Turn down the radio, please.', 'اخفض صوت المذياع من فضلك.'),
            V('tired', 'متعب', 'صفة', '/ˈtaɪərd/', 'I am too tired to walk.', 'أنا متعب أكثر من اللازم للمشي.')
          ],
          grammar: [
            G('very / too', 'very / too', [
              'very + صفة/ظرف = جداً (تقوية بلا معنى سلبي): very quiet، very good، very slowly.',
              'too + صفة = أكثر من اللازم (سلبي غالباً): too quiet، too loud، too tired. و too + صفة + to + مصدر: too tired to walk.',
              'لا تُستخدم very مع to + مصدر. ونستخدم too أيضاً مع many/much: too many people، too much noise.'
            ], [
              E('This coffee is very hot.', 'هذه القهوة ساخنة جداً.', 'very: أصف الحرارة'),
              E('This coffee is too hot to drink.', 'هذه القهوة ساخنة أكثر من اللازم لشربها.', 'too + to + مصدر')
            ])
          ],
          mistakes: [
            M('I am very tired to study.', 'I am too tired to study.', 'مع to + مصدر نستخدم too.'),
            M('The room is too quiet, so I sleep well.', 'The room is very quiet, so I sleep well.', 'too معناها سلبي: أكثر من اللازم.'),
            M('I very like this song.', 'I like this song very much.', 'very لا تصف الفعل؛ نستخدم very much.')
          ],
          dialogues: [
            DLG('الرجل وصديقه عن البيت الجديد', 'بعد شهر في البيت الجديد.', [
              ['الصديق', 'How is your new house? Is it noisy?', 'كيف بيتك الجديد؟ هل هو صاخب؟'],
              ['الرجل', 'No, it is very quiet. It is near a small forest.', 'لا، إنه هادئ جداً. إنه قرب غابة صغيرة.'],
              ['الصديق', 'That sounds nice. Do you sleep well?', 'يبدو ذلك جميلاً. هل تنام جيداً؟'],
              ['الرجل', 'Actually, no. At night it is too quiet, and I cannot sleep.', 'في الحقيقة لا. في الليل يكون هادئاً أكثر من اللازم ولا أستطيع النوم.'],
              ['الصديق', 'Too quiet? Buy a radio!', 'هادئ أكثر من اللازم؟ اشترِ مذياعاً!'],
              ['الرجل', 'I did. Now it is not too quiet, and I sleep well.', 'فعلت. الآن ليس هادئاً أكثر من اللازم وأنام جيداً.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: The box is ____ heavy to carry.', ['very', 'too', 'much', 'more'], 1, 'مع to + مصدر نستخدم too.'),
            X.mcq('vocabulary', 'ما معنى «village»؟', ['قرية', 'مدينة', 'غابة', 'بيت'], 0, 'village = قرية صغيرة.'),
            X.fill('grammar', 'أكمل بالكلمة الصحيحة (very / too):', 'The soup is ____ hot. I cannot drink it.', 'too', 'المعنى: ساخنة أكثر من اللازم لأني لا أستطيع شربها.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['I', 'am', 'too', 'tired', 'to', 'study.'], 'too + صفة + to + مصدر.'),
            X.translate('ترجم إلى الإنجليزية: «القرية هادئة جداً في الصباح.»', 'The village is very quiet in the morning.', 'very + صفة: فاعل + be + very + صفة.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'The nights are too long, and the house is too quiet, so I cannot sleep.', ['الليالي طويلة أكثر من اللازم والبيت هادئ أكثر من اللازم فلا أستطيع النوم', 'الليالي قصيرة والبيت جميل فأنا أنام جيداً', 'البيت صاخب جداً في الليل', 'الرجل ينام في القرية كل ليلة'], 0, 'too long و too quiet: أكثر من اللازم.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'I am very tired to walk home.', 'I am too tired to walk home.', 'مع to + مصدر نستخدم too.'),
            X.writing('اكتب ثلاث جمل عن غرفتك مستخدماً very مرة و too مرة.', 10, ['very', 'too'], 'My room is very small, but it is too comfortable to leave. The street is very noisy; it is too noisy to sleep.', 'استخدمنا very للوصف و too للأكثر من اللازم مع to + مصدر.'),
            X.speaking('انطق الجملتين ووضّح الفرق:', 'The room is very quiet. The room is too quiet.', 'very بنبرة عادية، و too بنبرة أطول للدلالة على الزيادة عن اللازم.')
          ],
          homework: 'اكتب جملتين تصف شيئاً في بيتك بـ very (إيجابي) وشيئاً آخر بـ too (أكثر من اللازم). ثم شاهد القصة الثالثة عشرة في A1 عند 25:14:22.'
        }),

        L('عشر ثوانٍ: المقارنة', 'Ten Seconds: Comparatives', {
          story: { n: 14, t: 92778, titleEn: 'Ten Seconds', titleAr: 'عشر ثوانٍ', book: 'Blink', rule: 'Comparatives' },
          objectives: [
            'تكوين صيغة المقارنة: صفة قصيرة + er، و more + صفة طويلة.',
            'معرفة الشواذ: good → better، bad → worse، far → farther/further.',
            'استخدام than للمقارنة وتقوية المقارنة بـ much/a lot/far.',
            'كتابة مقارنات بين شخصين أو شيئين.'
          ],
          sections: [
            S('المقارنة بين اثنين', [
              'المقارنة: صفة قصيرة (مقطع واحد) + er + than: small → smaller than، fast → faster than، old → older than. صفة طويلة (مقطعان+) ← more + صفة + than: important → more important than، beautiful → more beautiful than.',
              'إملاء: big → bigger (نضاعف الحرف)، easy → easier (y → i)، hot → hotter، happy → happier. شواذ: good → better than، bad → worse than، far → farther/further than، little → less.',
              'لتقوية المقارنة: much / a lot / far + صفة مقارنة: much faster، a lot better، far cheaper. والسؤال: Which is faster, A or B?'
            ]),
            S('قصة قصيرة: عشر ثوانٍ', [
              'Two boys train for a school race. At first, Adam is faster than Ben. He runs 100 meters in sixteen seconds. Ben runs it in twenty-five seconds. But Ben trains every morning. He runs up the hill and down again. His legs get stronger, and his time gets better. On race day, the school track is longer than their street. Adam starts quickly, but Ben finishes strongly. His time is fifteen seconds. He is ten seconds faster than before. His coach says: "You are much stronger than last month. One step every day is better than one big jump a year."',
              'ولدان يتدربان لسباق مدرسي. في البداية، آدم أسرع من بن. يركض 100 متر في ست عشرة ثانية. بن يركضها في خمس وعشرين ثانية. لكن بن يتدرب كل صباح. يركض صعوداً على التل ثم نزولاً. تصبح ساقاه أقوى، ووقته يتحسن. يوم السباق، مضمار المدرسة أطول من شارعهما. ينطلق آدم بسرعة، لكن بن ينهي بقوة. وقته خمس عشرة ثانية. إنه أسرع بعشر ثوانٍ من قبل. يقول مدربه: «أنت أقوى بكثير من الشهر الماضي. خطوة كل يوم أفضل من قفزة كبيرة في السنة».',
              'لاحظ: faster than، stronger، better، longer than، ten seconds faster than before، much stronger than.'
            ])
          ],
          examples: [
            E('Adam is faster than Ben.', 'آدم أسرع من بن.', 'fast + er + than'),
            E('This question is more important than that one.', 'هذا السؤال أهم من ذاك.', 'more + صفة طويلة'),
            E('Ben\'s time is better than Adam\'s.', 'وقت بن أفضل من وقت آدم.', 'good → better'),
            E('The track is much longer than their street.', 'المضمار أطول بكثير من شارعهما.', 'much + مقارنة'),
            E('My bag is heavier than yours.', 'حقيبتي أثقل من حقيبتك.', 'heavy → heavier')
          ],
          pron: [
            P('faster', '/ˈfæstər/', 'فاس-تَر', 'النهاية /ər/'),
            P('stronger', '/ˈstrɔːŋɡər/', 'سترون-گَر', 'النون /ŋ/ ثم /g/'),
            P('better', '/ˈbetər/', 'بِ-تَر', 'شاذة من good'),
            P('track', '/træk/', 'تراك', 'الحركة /æ/'),
            P('seconds', '/ˈsekəndz/', 'سِ-كَندز', 'النهاية /dz/')
          ],
          vocab: [
            V('race', 'سباق', 'اسم', '/reɪs/', 'The school race starts at ten.', 'سباق المدرسة يبدأ في العاشرة.'),
            V('train', 'يتدرب', 'فعل', '/treɪn/', 'They train every morning.', 'يتدربان كل صباح.'),
            V('faster', 'أسرع', 'صفة مقارنة', '/ˈfæstər/', 'Adam is faster than Ben.', 'آدم أسرع من بن.'),
            V('stronger', 'أقوى', 'صفة مقارنة', '/ˈstrɔːŋɡər/', 'Ben\'s legs are stronger now.', 'ساقا بن أقوى الآن.'),
            V('track', 'مضمار', 'اسم', '/træk/', 'The track is long and clean.', 'المضمار طويل ونظيف.'),
            V('finish', 'ينهي', 'فعل', '/ˈfɪnɪʃ/', 'He finishes strongly.', 'ينهي بقوة.'),
            V('coach', 'مدرب', 'اسم', '/koʊtʃ/', 'The coach is proud of him.', 'المدرب فخور به.'),
            V('improve', 'يتحسن / يحسّن', 'فعل', '/ɪmˈpruːv/', 'His time improves every week.', 'وقته يتحسن كل أسبوع.')
          ],
          grammar: [
            G('المقارنة', 'Comparatives', [
              'صفة قصيرة + er + than: faster than، smaller than، older than. صفة طويلة: more + صفة + than: more important than.',
              'إملاء: big → bigger، hot → hotter، easy → easier، heavy → heavier. شواذ: good → better، bad → worse، far → farther/further.',
              'تقوية المقارنة: much / a lot / far + مقارنة: much stronger، a lot better. والسؤال: Which is faster, A or B?'
            ], [
              E('The blue car is cheaper than the red car.', 'السيارة الزرقاء أرخص من الحمراء.', 'cheap + er'),
              E('This book is more interesting than that one.', 'هذا الكتاب أكثر تشويقاً من ذاك.', 'more + صفة طويلة')
            ])
          ],
          mistakes: [
            M('He is more fast than me.', 'He is faster than me.', 'fast صفة قصيرة → faster.'),
            M('This is more better.', 'This is better.', 'better مقارنة جاهزة؛ لا نضيف more.'),
            M('Ben is more strong than Adam.', 'Ben is stronger than Adam.', 'strong قصيرة → stronger.')
          ],
          dialogues: [
            DLG('بن ومدربه', 'بعد السباق المدرسي.', [
              ['المدرب', 'You finished in fifteen seconds, Ben. That is great!', 'أنهيت في خمس عشرة ثانية يا بن. هذا رائع!'],
              ['بن', 'Adam was faster than me at the start.', 'كان آدم أسرع مني في البداية.'],
              ['المدرب', 'Yes, but you were stronger at the end.', 'نعم، لكنك كنت أقوى في النهاية.'],
              ['بن', 'Is my time better than before?', 'هل وقتي أفضل من قبل؟'],
              ['المدرب', 'It is ten seconds faster than before.', 'إنه أسرع بعشر ثوانٍ من قبل.'],
              ['بن', 'Then one step every day is better than one big jump.', 'إذن خطوة كل يوم أفضل من قفزة كبيرة.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: This book is ____ than that book.', ['interesting', 'more interesting', 'most interesting', 'interestinger'], 1, 'صفة طويلة → more + صفة + than.'),
            X.mcq('vocabulary', 'ما معنى «coach»؟', ['مدرب', 'ملعب', 'سباق', 'ساعة'], 0, 'coach = مدرب.'),
            X.fill('grammar', 'أكمل بصيغة المقارنة من (big):', 'An elephant is ____ than a horse.', 'bigger', 'big → bigger (نضاعف الحرف قبل er).'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['Ben', 'is', 'stronger', 'than', 'Adam', 'now.'], 'فاعل + be + مقارنة + than + الاسم.'),
            X.translate('ترجم إلى الإنجليزية: «المضمار أطول من الشارع.»', 'The track is longer than the street.', 'long + er + than.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Ben is much stronger than last month, and his time is better.', ['بن أقوى بكثير من الشهر الماضي ووقته أفضل', 'بن أضعف من الشهر الماضي ووقته أسوأ', 'بن لم يتدرب هذا الشهر', 'بن أطول من مدربه'], 0, 'much stronger = أقوى بكثير، better = أفضل.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'This question is more easy than the first one.', 'This question is easier than the first one.', 'easy → easier (y تصبح i).'),
            X.writing('اكتب ثلاث جمل تقارن فيها بين شيئين (مدينتين أو شخصين).', 10, ['than', 'more'], 'Cairo is bigger than my city, and it is more crowded. Life in my city is quieter than life in Cairo.', 'استخدمنا than للمقارنة و more مع الصفة الطويلة.'),
            X.speaking('انطق الجملتين مع وضوح نهاية المقارنة:', 'Adam is faster than Ben, but Ben is stronger. His time is much better than before.', 'أبرز er في نهاية المقارنة ووضوح than.')
          ],
          homework: 'اكتب فقرة من خمس جمل تقارن فيها بين فريقين أو شخصين تعرفهما، مستخدماً صيغتي مقارنة وشاذاً واحداً. ثم شاهد القصة الرابعة عشرة في A1 عند 25:46:18.'
        }),

        L('الاتجاه الخاطئ: التفضيل', 'The Wrong Direction: Superlatives', {
          story: { n: 15, t: 94694, titleEn: 'The Wrong Direction', titleAr: 'الاتجاه الخاطئ', book: 'Good Strategy Bad Strategy', rule: 'Superlatives' },
          objectives: [
            'تكوين صيغة التفضيل: the + صفة + est، و the most + صفة طويلة.',
            'معرفة شواذ التفضيل: good → the best، bad → the worst، far → the farthest.',
            'استخدام in/of بعد التفضيل (the best city in the country).',
            'وصف أفضل وأجمل ما في تجربة أو رحلة.'
          ],
          sections: [
            S('الأفضل والأجمل: التفضيل', [
              'التفضيل يقارن ثلاثة أشياء أو أكثر: the + صفة قصيرة + est: the fastest، the smallest، the oldest. أو the most + صفة طويلة: the most beautiful، the most important.',
              'إملاء: big → the biggest، hot → the hottest، easy → the easiest، happy → the happiest. شواذ: good → the best، bad → the worst، far → the farthest/furthest، little → the least.',
              'بعد التفضيل نستخدم in + مكان/مجموعة (the longest road in the country) أو of + الضمير/الجمع (the best of all). والسؤال: Which is the fastest? — A.'
            ]),
            S('قصة قصيرة: الاتجاه الخاطئ', [
              'It is a rainy evening, and Sam is driving to a wedding in another town. He takes the wrong exit. "This is the wrong direction!" he says angrily. The road is the longest road in the country. There are no houses and no people. But after ten minutes, he sees the most beautiful lake he has ever seen. The water is the clearest water in the region. On the shore, an old woman is sitting on the smallest bench in the world. She gives him hot tea and the kindest smile. Sam arrives late to the wedding, but his story becomes the best story of the night.',
              'إنه مساء ممطر، وسام يقود إلى حفل زفاف في بلدة أخرى. يأخذ المخرج الخاطئ. يقول بغضب: «هذا هو الاتجاه الخاطئ!» الطريق هو الأطول في البلاد. لا توجد بيوت ولا ناس. لكن بعد عشر دقائق، يرى أجمل بحيرة رآها في حياته. الماء هو الصفى في المنطقة. على الشاطئ، تجلس امرأة عجوز على أصغر مقعد في العالم. تعطيه شاياً ساخناً وألطف ابتسامة. يصل سام متأخراً إلى الزفاف، لكن قصته تصبح أفضل قصة في الليلة.',
              'لاحظ: the longest road، the wrong exit، the most beautiful lake، the clearest water، the smallest bench، the kindest smile، the best story.'
            ])
          ],
          examples: [
            E('The road is the longest road in the country.', 'الطريق هو الأطول في البلاد.', 'long + est'),
            E('He sees the most beautiful lake.', 'يرى أجمل بحيرة.', 'the most + صفة طويلة'),
            E('This is the best story of the night.', 'هذه أفضل قصة في الليلة.', 'good → the best'),
            E('The water is the clearest water in the region.', 'الماء هو الصفى في المنطقة.', 'clear → the clearest'),
            E('She gives him the kindest smile.', 'تعطيه ألطف ابتسامة.', 'kind → the kindest')
          ],
          pron: [
            P('direction', '/dəˈrekʃən/', 'دِ-رِك-شِن', 'النبر على الثاني'),
            P('lake', '/leɪk/', 'ليك', 'حركة /eɪ/'),
            P('shore', '/ʃɔːr/', 'شور', 'النهاية /r/ في الأمريكي'),
            P('clear', '/klɪr/', 'كلير', 'الصوت /ɪr/'),
            P('exit', '/ˈeksɪt/', 'إك-سِت', 'النبر على الأول')
          ],
          vocab: [
            V('direction', 'اتجاه', 'اسم', '/dəˈrekʃən/', 'We are going in the wrong direction.', 'نسير في الاتجاه الخاطئ.'),
            V('exit', 'مخرج / خروج', 'اسم', '/ˈeksɪt/', 'Take the next exit.', 'خذ المخرج التالي.'),
            V('lake', 'بحيرة', 'اسم', '/leɪk/', 'The lake is very clear.', 'البحيرة صافية جداً.'),
            V('shore', 'شاطئ', 'اسم', '/ʃɔːr/', 'They sat on the shore.', 'جلسوا على الشاطئ.'),
            V('clear', 'صافٍ / واضح', 'صفة', '/klɪr/', 'The water is clear.', 'الماء صافٍ.'),
            V('bench', 'مقعد', 'اسم', '/bentʃ/', 'She sits on a small bench.', 'تجلس على مقعد صغير.'),
            V('smile', 'ابتسامة', 'اسم', '/smaɪl/', 'She has a kind smile.', 'لديها ابتسامة لطيفة.'),
            V('wedding', 'حفل زفاف', 'اسم', '/ˈwedɪŋ/', 'The wedding starts at eight.', 'حفل الزفاف يبدأ في الثامنة.')
          ],
          grammar: [
            G('التفضيل', 'Superlatives', [
              'صفة قصيرة: the + صفة + est: the longest، the clearest، the kindest. صفة طويلة: the most + صفة: the most beautiful، the most important.',
              'إملاء: big → the biggest، easy → the easiest. شواذ: good → the best، bad → the worst، far → the farthest/furthest.',
              'بعد التفضيل: in + مكان/مجموعة (the best city in Egypt)، أو of + جمع/ضمير (the best of all).'
            ], [
              E('She is the best teacher in the school.', 'هي أفضل مدرّسة في المدرسة.', 'good → the best'),
              E('It is the most beautiful place I know.', 'إنه أجمل مكان أعرفه.', 'the most + صفة طويلة')
            ])
          ],
          mistakes: [
            M('This is the most beautifulest lake.', 'This is the most beautiful lake.', 'لا نجمع most مع est.'),
            M('He is the most tall boy.', 'He is the tallest boy.', 'tall قصيرة → التفضيل tallest.'),
            M('It is the best of the city.', 'It is the best in the city.', 'مع المكان نستخدم in.')
          ],
          dialogues: [
            DLG('سام وامرأة الشاطئ', 'على شاطئ البحيرة في الطريق الخطأ.', [
              ['المرأة', 'You look tired. Are you lost?', 'تبدو متعباً. هل أنت تائه؟'],
              ['سام', 'Yes, I took the wrong exit. This is the wrong direction.', 'نعم، أخذت المخرج الخاطئ. هذا الاتجاه الخاطئ.'],
              ['المرأة', 'Then sit here. This is the smallest bench in the world, but it is warm.', 'إذن اجلس هنا. هذا أصغر مقعد في العالم، لكنه دافئ.'],
              ['سام', 'Thank you. This is the most beautiful lake I have ever seen.', 'شكراً لك. هذه أجمل بحيرة رأيتها في حياتي.'],
              ['المرأة', 'It is the clearest water in the region.', 'إنه الصفى في المنطقة.'],
              ['سام', 'The wrong road gave me the best story of the night!', 'الطريق الخاطئ أعطاني أفضل قصة في الليلة!']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: It is the ____ lake in the country.', ['beautiful', 'more beautiful', 'most beautiful', 'beautifulest'], 2, 'صفة طويلة → the most + صفة.'),
            X.mcq('vocabulary', 'ما معنى «shore»؟', ['شاطئ', 'مقعد', 'مخرج', 'اتجاه'], 0, 'shore = شاطئ البحيرة أو البحر.'),
            X.fill('grammar', 'أكمل بصيغة التفضيل من (small):', 'This is the ____ bench in the world.', 'smallest', 'small + est مع the.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['She', 'is', 'the', 'kindest', 'woman', 'in', 'the', 'village.'], 'the + تفضيل + in + المكان.'),
            X.translate('ترجم إلى الإنجليزية: «هذا أفضل يوم في حياتي.»', 'This is the best day of my life.', 'good → the best؛ of + ضمير.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'The road is the longest in the country, but the lake is the most beautiful in the region.', ['الطريق هو الأطول في البلاد لكن البحيرة هي الأجمل في المنطقة', 'الطريق قصير والبحيرة صغيرة', 'البحيرة أسوأ مكان في المنطقة', 'الطريق أقصر من البحيرة'], 0, 'the longest = الأطول، the most beautiful = الأجمل.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'He is the most tallest boy in the team.', 'He is the tallest boy in the team.', 'لا نجمع most مع est.'),
            X.writing('اكتب ثلاث جمل تفضيل عن مدينتك: الأجمل، الأطول، والأفضل.', 10, ['the', 'most'], 'My city has the most beautiful garden in the country. It has the longest street in the south. It is the best place to live.', 'استخدمنا the most مع الصفة الطويلة و the best الشاذة.'),
            X.speaking('انطق الجملة مع إبراز the والنبر على مقطع التفضيل:', 'This is the most beautiful lake in the region, and the water is the clearest.', 'أبرز the قبل التفضيل؛ وفي beautiful يكون النبر على المقطع الأول.')
          ],
          homework: 'اكتب فقرة من خمس جمل عن أفضل رحلة لك (أو رحلة حلمك)، مستخدماً ثلاثة من صيغ التفضيل. ثم شاهد القصة الخامسة عشرة في A1 عند 26:18:14.'
        })
      ]
    },
    /* ================= a1-t4: الدورة الثالثة — القصص 16–20 ================= */
    {
      id: 'a1-t4', slug: 'a1-cycle-3-modals-and-plans', icon: 'book', color: '#15803D',
      ar: 'الدورة الثالثة: الإمكانية والالتزام والخطط', en: 'Cycle 3: Ability, Obligation & Plans',
      desc: 'القصص 16–20 من الفيديو: الطفل الذي لم يستطع القراءة، الآلة الكاتبة، قائمة التحقق، نصيحة الجدة، خطة السبورة — مع can/can\'t، could/couldn\'t، must/have to، should، وbe going to.',
      lessons: [
        L('الطفل الذي لم يستطع القراءة: can / can\'t', 'The Boy Who Couldn\'t Read: can / can\'t', {
          story: { n: 16, t: 96610, titleEn: 'The Boy Who Couldn\'t Read', titleAr: 'الطفل الذي لم يستطع القراءة', book: 'Grit', rule: 'can / can\'t' },
          objectives: [
            'استخدام can للتعبير عن القدرة في الحاضر (I can swim).',
            'استخدام can\'t للنفي والسؤال Can you...? والإجابة القصيرة.',
            'معرفة أن الفعل بعد can يأتي في المصدر بلا to.',
            'وصف قدرات شخص وتحدياته بجمل بسيطة.'
          ],
          sections: [
            S('can / can\'t: القدرة في الحاضر', [
              'can تعني «يستطيع/يمكن» للتعبير عن القدرة أو الإمكانية في الحاضر: I can ride a bike. She can read very fast. وبعد can يأتي الفعل في المصدر بلا to: He can swim (وليس to swim).',
              'النفي: can\'t (cannot): He can\'t read. ولا نستخدم do/does مع can: (خطأ) He doesn\'t can read. الصحيح: He can\'t read.',
              'السؤال: Can you swim? — Yes, I can. / No, I can\'t. وأسئلة Wh: What can you do? How fast can she run?'
            ]),
            S('قصة قصيرة: الطفل الذي لم يستطع القراءة', [
              'Young Ben can draw beautiful pictures, but he can\'t read. At school, the other children can read long books, and Ben sits quietly. "I can\'t do it," he says. His teacher smiles: "You can draw. Maybe you can learn to read the same way." Every day Ben draws one word as a picture, and slowly he can read it. After a year he can read a whole story to the class. "You could not read before," says the teacher. "Now you can, because you never stopped."',
              'بن الصغير يستطيع رسم صور جميلة، لكنه لا يستطيع القراءة. في المدرسة، يستطيع الأطفال الآخرون قراءة كتب طويلة، ويجلس بن بهدوء. يقول: «لا أستطيع فعلها». تبتسم معلمته: «أنت تستطيع الرسم. ربما تستطيع تعلم القراءة بالطريقة نفسها». كل يوم يرسم بن كلمة واحدة كصورة، ورويداً يستطيع قراءتها. بعد سنة يستطيع قراءة قصة كاملة للصف. تقول المعلمة: «لم تكن تستطيع القراءة من قبل. الآن تستطيع، لأنك لم تتوقف».',
              'لاحظ: can draw، can\'t read، can learn، Can you...? والفعل بعد can مصدر بلا to دائماً.'
            ])
          ],
          examples: [
            E('Ben can draw beautiful pictures.', 'يستطيع بن رسم صور جميلة.', 'can + مصدر'),
            E('He can\'t read long books.', 'لا يستطيع قراءة الكتب الطويلة.', 'can\'t + مصدر'),
            E('Can you swim? — Yes, I can.', 'هل تستطيع السباحة؟ — نعم أستطيع.', 'سؤال وإجابة قصيرة'),
            E('What can you do?', 'ماذا تستطيع أن تفعل؟', 'سؤال Wh بـ can'),
            E('She can\'t come today.', 'لا تستطيع المجيء اليوم.', 'نفي بلا do')
          ],
          pron: [
            P('can', '/kæn/', 'كان', 'خفيفة في الجمل العادية'),
            P('can\'t', '/kænt/', 'كانت', 'أوضح وأطول مع t'),
            P('draw', '/drɔː/', 'درو', 'الحركة /ɔː/'),
            P('picture', '/ˈpɪktʃər/', 'پيك-تشَر', 'النبر على الأول'),
            P('slowly', '/ˈsloʊli/', 'سلو-لي', 'النبر على الأول')
          ],
          vocab: [
            V('draw', 'يرسم', 'فعل', '/drɔː/', 'Ben can draw a horse.', 'يستطيع بن رسم حصان.'),
            V('picture', 'صورة', 'اسم', '/ˈpɪktʃər/', 'This picture is beautiful.', 'هذه الصورة جميلة.'),
            V('read', 'يقرأ', 'فعل', '/riːd/', 'She can read a long book.', 'تستطيع قراءة كتاب طويل.'),
            V('learn', 'يتعلم', 'فعل', '/lɜːrn/', 'You can learn to read.', 'تستطيع تعلم القراءة.'),
            V('slowly', 'ببطء', 'ظرف', '/ˈsloʊli/', 'Slowly he can read it.', 'رويداً يستطيع قراءتها.'),
            V('whole', 'كامل', 'صفة', '/hoʊl/', 'He reads a whole story.', 'يقرأ قصة كاملة.'),
            V('same', 'نفسه / المثل', 'صفة', '/seɪm/', 'Try the same way.', 'جرّب الطريقة نفسها.'),
            V('stop', 'يتوقف', 'فعل', '/stɑːp/', 'He never stops.', 'لا يتوقف أبداً.')
          ],
          grammar: [
            G('can / can\'t', 'can / can\'t', [
              'can + مصدر = يستطيع: I can swim. He can draw. She can read. (بلا to وبلا s مع he/she).',
              'can\'t + مصدر = لا يستطيع: He can\'t read. ولا نستخدم do/does: (خطأ) He doesn\'t can read.',
              'السؤال: Can + فاعل + مصدر؟ — Yes, I can. / No, I can\'t. و Wh: What can you do?'
            ], [
              E('She can play the piano.', 'تستطيع العزف على البيانو.', 'can + مصدر'),
              E('They can\'t come on Monday.', 'لا يستطيعون المجيء يوم الاثنين.', 'can\'t + مصدر')
            ])
          ],
          mistakes: [
            M('He can to swim.', 'He can swim.', 'بعد can فعل مصدر بلا to.'),
            M('She doesn\'t can read.', 'She can\'t read.', 'نفي can هو can\'t بلا do/does.'),
            M('Can you to draw?', 'Can you draw?', 'السؤال: Can + فاعل + مصدر بلا to.')
          ],
          dialogues: [
            DLG('المعلمة وبن', 'بعد الحصة الأولى لبن.', [
              ['المعلمة', 'Ben, can you read this word?', 'بن، هل تستطيع قراءة هذه الكلمة؟'],
              ['بن', 'No, I can\'t. But I can draw it!', 'لا، لا أستطيع. لكنني أستطيع رسمها!'],
              ['المعلمة', 'That is a great idea. Can you draw the word and the picture?', 'هذه فكرة رائعة. هل تستطيع رسم الكلمة والصورة معاً؟'],
              ['بن', 'Yes, I can. Look, this is a cat.', 'نعم أستطيع. انظري، هذه قطة.'],
              ['المعلمة', 'Excellent! Now can you read the word you drew?', 'ممتاز! الآن هل تستطيع قراءة الكلمة التي رسمتها؟'],
              ['بن', 'Yes! I can read it. I can learn this way.', 'نعم! أستطيع قراءتها. أستطيع التعلم بهذه الطريقة.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: She ____ play the piano.', ['can to', 'can', 'cans', 'can plays'], 1, 'can + مصدر بلا to وبلا s.'),
            X.mcq('vocabulary', 'ما معنى «picture»؟', ['صورة', 'قصة', 'دفتر', 'قلم'], 0, 'picture = صورة أو رسمة.'),
            X.fill('grammar', 'أكمل بالكلمة الصحيحة (can / can\'t) بمعنى يستطيع:', 'Ben ____ draw beautiful pictures.', 'can', 'القدرة في الإثبات: can + مصدر.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['Elephants', 'can', 'carry', 'heavy', 'things.'], 'can + فعل مصدر.'),
            X.translate('ترجم إلى الإنجليزية: «لا أستطيع السباحة.»', 'I can\'t swim.', 'النفي: can\'t + مصدر بلا to.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Ben can draw, but he can\'t read.', ['يستطيع بن الرسم لكنه لا يستطيع القراءة', 'يستطيع بن القراءة والرسم', 'لا يستطيع بن الرسم ولا القراءة', 'يستطيع بن القراءة فقط'], 0, 'can draw = يستطيع الرسم، can\'t read = لا يستطيع القراءة.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'She can to speak three languages.', 'She can speak three languages.', 'بعد can فعل مصدر بلا to.'),
            X.writing('اكتب ثلاث جمل عن قدراتك: شيئان تستطيع فعلهما وشيء واحد لا تستطيع.', 10, ['can', 'can\'t'], 'I can swim and I can cook, but I can\'t drive a car.', 'استخدمنا can + مصدر للإثبات وcan\'t + مصدر للنفي.'),
            X.speaking('انطق الجملة موضحاً can و can\'t:', 'I can draw a horse, but I can\'t draw a whole story.', 'في can تكون النبرة خفيفة، وفي can\'t تكون أوضح مع t.')
          ],
          homework: 'اكتب قائمة بخمسة أشياء تستطيع فعلها بالإنجليزية (I can...) وشيئين لا تستطيع (I can\'t...). ثم شاهد القصة السادسة عشرة في A1 عند 26:50:10.'
        }),

        L('الآلة الكاتبة: could / couldn\'t', 'The Typewriter: could / couldn\'t', {
          story: { n: 17, t: 98526, titleEn: 'The Typewriter', titleAr: 'الآلة الكاتبة', book: 'Zero to One', rule: 'could / couldn\'t' },
          objectives: [
            'استخدام could للتعبير عن القدرة في الماضي (She could type).',
            'صياغة النفي couldn\'t والسؤال Could you...?',
            'استخدام could + مصدر بلا to في الجمل الماضية.',
            'رواية قصة عن الماضي والقدرات.'
          ],
          sections: [
            S('could / couldn\'t: القدرة في الماضي', [
              'could تعني «كان يستطيع» للتعبير عن قدرة عامة في الماضي: I could run fast when I was young. She could read at five. وبعد could يأتي الفعل في المصدر بلا to: She could type (وليس to type).',
              'النفي: couldn\'t + مصدر: He couldn\'t buy a computer. والسؤال: Could you read when you were five? — Yes, I could. / No, I couldn\'t.',
              'could أيضاً في الطلب المهذب: Could you open the window, please? = هل يمكنك فتح النافذة من فضلك؟ أما الماضي القريب مع had to فنقول: I had to wait.'
            ]),
            S('قصة قصيرة: الآلة الكاتبة', [
              'A young writer has no money for a computer. All she has is an old typewriter. At night she types slowly. At first, she couldn\'t type fast, and she could make many mistakes in one page. But she could see one thing: the story was good. Every morning she could write one more page. Ten years later, people ask her: "How could you finish a book with that old machine?" She says: "I couldn\'t buy a new one, but I could use the one I had. And I could always write one more page."',
              'كاتبة شابة ليس لديها مال لحاسوب. كل ما تملكه آلة كاتبة قديمة. في الليل تطبع ببطء. في البداية لم تكن تستطيع الطباعة بسرعة، وكانت تستطيع ارتكاب أخطاء كثيرة في صفحة واحدة. لكنها كانت تستطيع رؤية شيء واحد: القصة كانت جيدة. كل صباح كانت تستطيع كتابة صفحة إضافية. بعد عشر سنوات يسألها الناس: «كيف استطعت إنهاء كتاب بتلك الآلة القديمة؟» تقول: «لم أستطع شراء واحدة جديدة، لكنني استطعت استخدام التي أملكها. وكنت أستطيع دائماً كتابة صفحة إضافية».',
              'لاحظ: couldn\'t type (نفي الماضي)، could make، could see، could write، could finish، How could you...? — كلها could + مصدر.'
            ])
          ],
          examples: [
            E('She could type ten pages a day.', 'كانت تستطيع طباعة عشر صفحات يومياً.', 'could + مصدر'),
            E('At first, she couldn\'t type fast.', 'في البداية لم تكن تستطيع الطباعة بسرعة.', 'couldn\'t + مصدر'),
            E('Could you read when you were five?', 'هل كنت تستطيع القراءة في الخامسة؟', 'سؤال للماضي'),
            E('Could you open the window, please?', 'هل يمكنك فتح النافذة من فضلك؟', 'طلب مهذب'),
            E('He couldn\'t buy a new computer.', 'لم يكن يستطيع شراء حاسوب جديد.', 'نفي في الماضي')
          ],
          pron: [
            P('typewriter', '/ˈtaɪpraɪtər/', 'تايب-راي-تَر', 'النبر على الأول'),
            P('machine', '/məˈʃiːn/', 'مَ-شين', 'النبر على الثاني'),
            P('mistake', '/mɪˈsteɪk/', 'مِس-تيك', 'النبر على الثاني'),
            P('page', '/peɪdʒ/', 'پيج', 'النهاية /dʒ/'),
            P('afford', '/əˈfɔːrd/', 'أَ-فورد', 'النبر على الثاني')
          ],
          vocab: [
            V('typewriter', 'آلة كاتبة', 'اسم', '/ˈtaɪpraɪtər/', 'She has an old typewriter.', 'لديها آلة كاتبة قديمة.'),
            V('writer', 'كاتب / كاتبة', 'اسم', '/ˈraɪtər/', 'The writer works at night.', 'الكاتبة تعمل في الليل.'),
            V('afford', 'يستطيع تحمّل التكلفة', 'فعل', '/əˈfɔːrd/', 'She couldn\'t afford a computer.', 'لم تكن تستطيع شراء حاسوب.'),
            V('machine', 'آلة', 'اسم', '/məˈʃiːn/', 'This machine is very old.', 'هذه الآلة قديمة جداً.'),
            V('mistake', 'خطأ', 'اسم', '/mɪˈsteɪk/', 'She made a mistake on the page.', 'ارتكبت خطأ في الصفحة.'),
            V('page', 'صفحة', 'اسم', '/peɪdʒ/', 'She could write one page a day.', 'كانت تستطيع كتابة صفحة يومياً.'),
            V('finish', 'ينهي', 'فعل', '/ˈfɪnɪʃ/', 'How could you finish the book?', 'كيف استطعت إنهاء الكتاب؟'),
            V('story', 'قصة', 'اسم', '/ˈstɔːri/', 'The story was good.', 'كانت القصة جيدة.')
          ],
          grammar: [
            G('could / couldn\'t', 'could / couldn\'t', [
              'could + مصدر = كان يستطيع (قدرة في الماضي): She could read at five. He could run fast.',
              'couldn\'t + مصدر = لم يكن يستطيع: He couldn\'t buy a computer. والسؤال: Could you swim at six? — Yes, I could. / No, I couldn\'t.',
              'could للطلب المهذب: Could you help me, please? ولا نستخدم could + to: (خطأ) He could to run.'
            ], [
              E('When I was young, I could climb trees.', 'عندما كنت صغيراً، كنت أستطيع تسلق الأشجار.', 'قدرة في الماضي'),
              E('She couldn\'t sleep last night.', 'لم تستطع النوم الليلة الماضية.', 'نفي في الماضي')
            ])
          ],
          mistakes: [
            M('He could to run five kilometers.', 'He could run five kilometers.', 'بعد could فعل مصدر بلا to.'),
            M('She could readed at five.', 'She could read at five.', 'بعد could لا نضيف ed للفعل.'),
            M('Did you could swim?', 'Could you swim?', 'السؤال بـ could مباشرة بلا did.')
          ],
          dialogues: [
            DLG('صحفية وكاتبة', 'بعد صدور كتاب الكاتبة الأول.', [
              ['الصحفية', 'How could you write a whole book without a computer?', 'كيف استطعت كتابة كتاب كامل بدون حاسوب؟'],
              ['الكاتبة', 'I couldn\'t afford one, so I used my old typewriter.', 'لم أكن أستطيع شراء واحد، فاستخدمت آلتي الكاتبة القديمة.'],
              ['الصحفية', 'Could you type fast at the beginning?', 'هل كنت تستطيع الطباعة بسرعة في البداية؟'],
              ['الكاتبة', 'No, I couldn\'t. I made many mistakes every night.', 'لا، لم أستطع. كنت أرتكب أخطاء كثيرة كل ليلة.'],
              ['الصحفية', 'So how could you finish it?', 'إذن كيف استطعت إنهاءه؟'],
              ['الكاتبة', 'I could write one page a day. A hundred days, a hundred pages.', 'كنت أستطيع كتابة صفحة يومياً. مئة يوم، مئة صفحة.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: When I was young, I ____ swim very well.', ['can', 'could', 'could to', 'can to'], 1, 'قدرة في الماضي → could + مصدر.'),
            X.mcq('vocabulary', 'ما معنى «afford»؟', ['يستطيع تحمّل التكلفة', 'يتعلم', 'ينسى', 'يرسم'], 0, 'afford = يقدر على دفع الثمن.'),
            X.fill('grammar', 'أكمل بالماضي المنفي (could / couldn\'t):', 'When she started, she ____ type fast.', 'couldn\'t', 'النفي في الماضي: couldn\'t + مصدر.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['She', 'could', 'write', 'a', 'page', 'every', 'night.'], 'could + مصدر + باقي الجملة.'),
            X.translate('ترجم إلى الإنجليزية: «هل كنت تستطيع القراءة في الخامسة من عمرك؟»', 'Could you read when you were five?', 'could للتعبير عن القدرة في الماضي، و when + الماضي.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'She couldn\'t type fast at first, but she could write one page every night.', ['لم تكن تستطيع الطباعة بسرعة في البداية لكنها كانت تستطيع كتابة صفحة كل ليلة', 'كانت تطبع بسرعة منذ البداية', 'لم تكن تستطيع كتابة أي صفحة', 'اشترت حاسوباً جديداً'], 0, 'couldn\'t type = لم تكن تستطيع الطباعة، could write = كانت تستطيع الكتابة.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'He could to run five kilometers.', 'He could run five kilometers.', 'بعد could فعل مصدر بلا to.'),
            X.writing('اكتب ثلاث جمل عما كنت تستطيع وما لم تكن تستطيع فعله في طفولتك.', 10, ['could', 'couldn\'t'], 'When I was a child, I could ride a bike, but I couldn\'t swim. I could also draw very well.', 'استخدمنا could للإثبات وcouldn\'t للنفي.'),
            X.speaking('انطق الجملة بوضوح مع التمييز بين could و couldn\'t:', 'I could run fast as a child, but I couldn\'t swim.', 'couldn\'t تُنطق /ˈkʊdənt/ مع ضمة واضحة في could.')
          ],
          homework: 'اكتب فقرة قصيرة عن مهارة تعلمتها في صغرك: ماذا كنت تستطيع أن تفعل وماذا لم تستطع؟ ثم شاهد القصة السابعة عشرة في A1 عند 27:22:06.'
        }),

        L('قائمة التحقق: must / have to', 'The Checklist: must / have to', {
          story: { n: 18, t: 100442, titleEn: 'The Checklist', titleAr: 'قائمة التحقق', book: 'The Checklist Manifesto', rule: 'must / have to' },
          objectives: [
            'استخدام have to / has to للتعبير عن الالتزام الخارجي.',
            'استخدام must للإلزام القوي والقواعد، و mustn\'t للمنع.',
            'التمييز بين don\'t have to (ليس ضرورياً) و mustn\'t (ممنوع).',
            'كتابة قواعد ولوائح قصيرة بجمل واضحة.'
          ],
          sections: [
            S('must / have to: شيء يجب فعله', [
              'have to / has to = يجب أن (التزام خارجي أو إجراء لابد منه): Doctors have to wash their hands. He has to wear a uniform. والنفي don\'t have to / doesn\'t have to = ليس من الضروري: You don\'t have to come early.',
              'must = يجب (إلزام قوي من المتكلم أو قاعدة مهمة): You must stop at a red light. و mustn\'t = ممنوع: You mustn\'t smoke here (وليس «لا يجب»!).',
              'السؤال: Do you have to work today? — Yes, I do. / No, I don\'t. وللماضي نستخدم had to: I had to wait. و must لا تتغير مع الفاعل: He must stop (وليس musts).'
            ]),
            S('قصة قصيرة: قائمة التحقق', [
              'A big hospital has a problem. Doctors must do many steps before a surgery, but sometimes they forget. One doctor has an idea: a checklist. "Every doctor has to read the list before the operation," he says. Some doctors don\'t like it. "We don\'t have to read a paper. We are experts!" But the hospital says they have to try it. The checklist is only five lines. Surgeons must check the patient, the tools and the medicine. Two months later, mistakes fall by half. The doctors don\'t have to remember everything alone now, but they must not skip a single line.',
              'مستشفى كبير لديه مشكلة. يجب على الأطباء القيام بخطوات كثيرة قبل الجراحة، لكنهم ينسون أحياناً. أحد الأطباء لديه فكرة: قائمة تحقق. يقول: «على كل طبيب قراءة القائمة قبل العملية». بعض الأطباء لا يحبون ذلك: «لسنا مضطرين لقراءة ورقة. نحن خبراء!» لكن المستشفى تقول إن عليهم تجربتها. القائمة خمسة أسطر فقط. على الجراحين التحقق من المريض والأدوات والدواء. بعد شهرين تنخفض الأخطاء إلى النصف. الأطباء ليسوا مضطرين لتذكر كل شيء وحدهم الآن، لكنهم لا يجوز أن يتخطوا سطراً واحداً.',
              'لاحظ: must do، has to read، have to try، must check، don\'t have to remember، must not skip.'
            ])
          ],
          examples: [
            E('Doctors have to wash their hands.', 'على الأطباء غسل أيديهم.', 'have to + مصدر'),
            E('She has to read the list first.', 'عليها قراءة القائمة أولاً.', 'has to مع she'),
            E('You must stop at a red light.', 'يجب أن تتوقف عند الضوء الأحمر.', 'must للإلزام'),
            E('You don\'t have to come early.', 'لست مضطراً للمجيء مبكراً.', 'ليس من الضروري'),
            E('You mustn\'t smoke in the hospital.', 'ممنوع التدخين في المستشفى.', 'mustn\'t = ممنوع')
          ],
          pron: [
            P('hospital', '/ˈhɑːspɪtl/', 'هاس-پِتَل', 'النبر على الأول'),
            P('surgery', '/ˈsɜːrdʒəri/', 'سير-جَ-ري', 'النبر على الأول'),
            P('checklist', '/ˈtʃeklɪst/', 'تشيك-ليست', 'النبر على الأول'),
            P('medicine', '/ˈmedɪsɪn/', 'مِ-دِ-سِن', 'النبر على الأول'),
            P('expert', '/ˈekspɜːrt/', 'إك-سپيرت', 'النبر على الأول')
          ],
          vocab: [
            V('hospital', 'مستشفى', 'اسم', '/ˈhɑːspɪtl/', 'The hospital is very big.', 'المستشفى كبير جداً.'),
            V('surgery', 'عملية جراحية', 'اسم', '/ˈsɜːrdʒəri/', 'The surgery takes two hours.', 'العملية الجراحية تستغرق ساعتين.'),
            V('checklist', 'قائمة تحقق', 'اسم', '/ˈtʃeklɪst/', 'Read the checklist before you start.', 'اقرأ قائمة التحقق قبل أن تبدأ.'),
            V('medicine', 'دواء', 'اسم', '/ˈmedɪsɪn/', 'Take your medicine after dinner.', 'خذ دواءك بعد العشاء.'),
            V('expert', 'خبير', 'اسم', '/ˈekspɜːrt/', 'She is an expert in this field.', 'هي خبيرة في هذا المجال.'),
            V('mistake', 'خطأ', 'اسم', '/mɪˈsteɪk/', 'The checklist reduces mistakes.', 'قائمة التحقق تقلل الأخطاء.'),
            V('skip', 'يتخطى', 'فعل', '/skɪp/', 'Don\'t skip a single line.', 'لا تتخطَّ سطراً واحداً.'),
            V('rule', 'قاعدة', 'اسم', '/ruːl/', 'This is an important rule.', 'هذه قاعدة مهمة.')
          ],
          grammar: [
            G('must / have to', 'must / have to', [
              'have to / has to + مصدر = يجب (التزام خارجي): I have to go. She has to read. النفي: don\'t/doesn\'t have to = ليس ضرورياً.',
              'must + مصدر = يجب (إلزام قوي/قاعدة): You must stop. و mustn\'t = ممنوع: You mustn\'t smoke.',
              'السؤال: Do you have to...? — Yes, I do. / No, I don\'t. وللماضي: had to. و must بلا s مع he/she.'
            ], [
              E('I have to finish this today.', 'عليّ إنهاء هذا اليوم.', 'التزام خارجي'),
              E('You mustn\'t park here.', 'ممنوع الوقوف هنا.', 'mustn\'t = منع')
            ])
          ],
          mistakes: [
            M('You mustn\'t come early if you are busy.', 'You don\'t have to come early if you are busy.', 'mustn\'t = ممنوع؛ و«ليس ضرورياً» = don\'t have to.'),
            M('She have to wear a uniform.', 'She has to wear a uniform.', 'مع she/he/it نستخدم has to.'),
            M('He musts stop.', 'He must stop.', 'must لا تأخذ s مع he.')
          ],
          dialogues: [
            DLG('مدير المستشفى والطبيب', 'بعد شهرين من تجربة قائمة التحقق.', [
              ['المدير', 'Doctor, do we have to use the checklist in every surgery?', 'دكتور، هل علينا استخدام قائمة التحقق في كل عملية؟'],
              ['الطبيب', 'Yes, we do. Every surgeon has to read the list before the operation.', 'نعم. على كل جراح قراءة القائمة قبل العملية.'],
              ['المدير', 'Some experts say they don\'t have to read a paper.', 'بعض الخبراء يقولون إنهم ليسوا مضطرين لقراءة ورقة.'],
              ['الطبيب', 'They don\'t have to remember everything alone, but they mustn\'t skip a line.', 'ليسوا مضطرين لتذكر كل شيء وحدهم، لكن ممنوع أن يتخطوا سطراً.'],
              ['المدير', 'And mistakes fell by half.', 'والأخطاء انخفضت إلى النصف.'],
              ['الطبيب', 'Yes. The checklist must stay. It saves lives.', 'نعم. يجب أن تبقى القائمة. إنها تنقذ الأرواح.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: In the library you ____ talk loudly.', ['don\'t have to', 'mustn\'t', 'have to', 'must'], 1, 'التحدث بصوت عالٍ ممنوع → mustn\'t.'),
            X.mcq('vocabulary', 'ما معنى «checklist»؟', ['قائمة تحقق', 'عملية جراحية', 'دواء', 'مستشفى'], 0, 'checklist = قائمة خطوات للتحقق.'),
            X.fill('grammar', 'أكمل بالكلمة المناسبة (have to / has to):', 'She ____ read the list before the surgery.', 'has to', 'she → has to + مصدر.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['Doctors', 'have', 'to', 'wash', 'their', 'hands.'], 'have to + مصدر بعد الفاعل الجمع.'),
            X.translate('ترجم إلى الإنجليزية: «لست مضطراً للمجيء مبكراً.»', 'You don\'t have to come early.', 'ليس من الضروري = don\'t have to.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'You don\'t have to remember everything, but you must not skip a line.', ['لست مضطراً لتذكر كل شيء لكن لا يجوز أن تتخطى سطراً', 'يجب أن تتذكر كل شيء ولا تتخطى سطراً', 'ممنوع أن تتذكر شيئاً', 'لست مضطراً لقراءة أي سطر'], 0, 'don\'t have to = ليس ضرورياً، must not = ممنوع.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'You mustn\'t come if you are tired.', 'You don\'t have to come if you are tired.', 'المعنى هنا «ليس ضرورياً» فنستخدم don\'t have to لا mustn\'t.'),
            X.writing('اكتب ثلاث جمل عن قواعد مدرستك أو عملك: جملة must وجملة mustn\'t وجملة don\'t have to.', 10, ['must', 'have'], 'Students must arrive before eight. They mustn\'t use phones in class, but they don\'t have to wear a uniform.', 'استخدمنا must وmustn\'t للقواعد وdon\'t have to لما ليس ضرورياً.'),
            X.speaking('انطق الجملة ووضح الفرق بين mustn\'t و don\'t have to:', 'You mustn\'t smoke here, but you don\'t have to stay outside.', 'mustn\'t نبرة حاسمة قصيرة، وdon\'t have to أخف لأن المعنى «ليس ضرورياً».')
          ],
          homework: 'اكتب خمس قواعد لبيتك أو لصفك بالإنجليزية مستخدماً must و mustn\'t و don\'t have to. ثم شاهد القصة الثامنة عشرة في A1 عند 27:54:02.'
        }),

        L('نصيحة الجدة: should / shouldn\'t', 'Grandma\'s Advice: should / shouldn\'t', {
          story: { n: 19, t: 102358, titleEn: 'Grandma\'s Advice', titleAr: 'نصيحة الجدة', book: 'Tools of Titans', rule: 'should / shouldn\'t' },
          objectives: [
            'تقديم النصيحة بـ should + مصدر (You should sleep early).',
            'صياغة النفي shouldn\'t والسؤال Should I...?',
            'التمييز بين should (نصيحة) و must (إلزام).',
            'كتابة نصائح مهذبة لصديق.'
          ],
          sections: [
            S('should / shouldn\'t: نصيحة لا أمر', [
              'should + مصدر = «من الأفضل أن / ينبغي» لتقديم النصيحة: You should see a doctor. She should drink more water. بعد should يأتي الفعل في المصدر بلا to، ولا نضيف s: He should go (وليس shoulds).',
              'النفي: shouldn\'t + مصدر: You shouldn\'t eat too much sugar. والسؤال: Should I take this medicine? — Yes, you should. / No, you shouldn\'t. و Wh: What should I do?',
              'الفرق: should نصيحة (قد يقبلها الشخص)؛ must إلزام قوي (You must stop here = قاعدة). ونستخدم should للتعبير عن رأي أو نصيحة مهذبة: You should try it!'
            ]),
            S('قصة قصيرة: نصيحة الجدة', [
              'A young man is worried about his first job interview. He visits his grandmother. "I don\'t know what to say," he says. "What should I do?" She smiles and says: "You should be yourself. You shouldn\'t talk about money in the first minute. You should ask good questions, and you shouldn\'t be late." He listens carefully. Then he asks: "Should I wear my best shirt?" "Yes, you should," she says, "but first, you should sleep early tonight." He follows her advice. The next day he smiles, asks questions, and gets the job. "My grandmother should write a book," he laughs.',
              'شاب قلق بشأن أول مقابلة عمل له. يزور جدته. يقول: «لا أعرف ماذا أقول. ماذا ينبغي أن أفعل؟» تبتسم وتقول: «ينبغي أن تكون نفسك. لا ينبغي أن تتحدث عن المال في الدقيقة الأولى. ينبغي أن تسأل أسئلة جيدة، ولا ينبغي أن تتأخر». يستمع باهتمام. ثم يسأل: «هل ينبغي أن ألبس أفضل قميصي؟» تقول: «نعم، لكن أولاً ينبغي أن تنام مبكراً الليلة». يتبع نصيحتها. في اليوم التالي يبتسم ويسأل أسئلة ويحصل على الوظيفة. يضحك: «ينبغي أن تكتب جدتي كتاباً».',
              'لاحظ: should be، shouldn\'t talk، should ask، shouldn\'t be late، Should I wear...? — كلها should + مصدر بلا to.'
            ])
          ],
          examples: [
            E('You should sleep early.', 'ينبغي أن تنام مبكراً.', 'should + مصدر'),
            E('You shouldn\'t eat too much sugar.', 'لا ينبغي أن تأكل كثيراً من السكر.', 'shouldn\'t + مصدر'),
            E('Should I take this medicine?', 'هل ينبغي أن آخذ هذا الدواء؟', 'سؤال بالنصيحة'),
            E('She should call her mother.', 'ينبغي أن تتصل بأمها.', 'should مع she بلا s'),
            E('What should I say in the interview?', 'ماذا ينبغي أن أقول في المقابلة؟', 'wh + should')
          ],
          pron: [
            P('advice', '/ədˈvaɪs/', 'أَد-ڤايس', 'النبر على الثاني'),
            P('interview', '/ˈɪntərvjuː/', 'إن-تَر-ڤيو', 'النبر على الأول'),
            P('sugar', '/ˈʃʊɡər/', 'شُ-گَر', 'الصوت /ʃ/'),
            P('worried', '/ˈwɜːrid/', 'وُ-ريد', 'النبر على الأول'),
            P('should', '/ʃʊd/', 'شُد', 'صامتة l')
          ],
          vocab: [
            V('advice', 'نصيحة', 'اسم', '/ədˈvaɪs/', 'Thank you for your advice.', 'شكراً على نصيحتك.'),
            V('interview', 'مقابلة', 'اسم', '/ˈɪntərvjuː/', 'My first interview is tomorrow.', 'مقابلتي الأولى غداً.'),
            V('worried', 'قلق', 'صفة', '/ˈwɜːrid/', 'He is worried about his interview.', 'إنه قلق بشأن مقابلته.'),
            V('sugar', 'سكر', 'اسم', '/ˈʃʊɡər/', 'Too much sugar is bad.', 'كثرة السكر سيئة.'),
            V('wear', 'يلبس / يرتدي', 'فعل', '/wer/', 'She wears a blue dress.', 'ترتدي فستاناً أزرق.'),
            V('follow', 'يتبع', 'فعل', '/ˈfɑːloʊ/', 'Follow your grandmother\'s advice.', 'اتبع نصيحة جدتك.'),
            V('smile', 'يبتسم', 'فعل', '/smaɪl/', 'Smile before you answer.', 'ابتسم قبل أن تجيب.'),
            V('job', 'وظيفة', 'اسم', '/dʒɑːb/', 'He wants a good job.', 'يريد وظيفة جيدة.')
          ],
          grammar: [
            G('should / shouldn\'t', 'should / shouldn\'t', [
              'should + مصدر = ينبغي / من الأفضل: You should sleep early. She should call him. (بلا to وبلا s مع he/she).',
              'shouldn\'t + مصدر = لا ينبغي: You shouldn\'t be late. والسؤال: Should I...? — Yes, you should. / No, you shouldn\'t.',
              'should نصيحة، أما must فإلزام قوي: You must wear a seatbelt (قاعدة). You should wear a coat (نصيحة).'
            ], [
              E('You should drink more water.', 'ينبغي أن تشرب ماءً أكثر.', 'نصيحة'),
              E('He shouldn\'t eat late at night.', 'لا ينبغي أن يأكل متأخراً في الليل.', 'نصيحة منفية')
            ])
          ],
          mistakes: [
            M('You should to sleep early.', 'You should sleep early.', 'بعد should مصدر بلا to.'),
            M('He shoulds ask questions.', 'He should ask questions.', 'should لا تأخذ s مع he.'),
            M('You shouldn\'t to be late.', 'You shouldn\'t be late.', 'بعد shouldn\'t مصدر بلا to.')
          ],
          dialogues: [
            DLG('الجدة وحفيدها', 'قبل مقابلة العمل الأولى.', [
              ['الحفيد', 'Grandma, I am worried. What should I do in the interview?', 'جدتي، أنا قلق. ماذا ينبغي أن أفعل في المقابلة؟'],
              ['الجدة', 'You should be yourself, and you shouldn\'t be late.', 'ينبغي أن تكون نفسك، ولا ينبغي أن تتأخر.'],
              ['الحفيد', 'Should I talk about money?', 'هل ينبغي أن أتحدث عن المال؟'],
              ['الجدة', 'No, you shouldn\'t. Not in the first minute.', 'لا، لا ينبغي. ليس في الدقيقة الأولى.'],
              ['الحفيد', 'Should I wear my best shirt?', 'هل ينبغي أن ألبس أفضل قميصي؟'],
              ['الجدة', 'Yes, you should. But first, you should sleep early tonight.', 'نعم ينبغي. لكن أولاً ينبغي أن تنام مبكراً الليلة.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: You look tired. You ____ take a rest.', ['should', 'mustn\'t', 'can\'t', 'don\'t have to'], 0, 'نصيحة → should + مصدر.'),
            X.mcq('vocabulary', 'ما معنى «advice»؟', ['نصيحة', 'سؤال', 'إجابة', 'مقابلة'], 0, 'advice = نصيحة.'),
            X.fill('grammar', 'أكمل بالنفي الصحيح (shouldn\'t):', 'You ____ drink coffee late at night.', 'shouldn\'t', 'نصيحة سلبية: shouldn\'t + مصدر.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['You', 'should', 'see', 'a', 'doctor.'], 'should + مصدر + باقي الجملة.'),
            X.translate('ترجم إلى الإنجليزية: «ينبغي أن تنام مبكراً الليلة.»', 'You should sleep early tonight.', 'should + مصدر.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'You should be yourself, and you shouldn\'t be late.', ['ينبغي أن تكون نفسك ولا ينبغي أن تتأخر', 'يجب أن تغيّر نفسك وتتأخر دائماً', 'ينبغي أن تصل متأخراً', 'لا ينبغي أن تتكلم'], 0, 'should be = ينبغي أن تكون، shouldn\'t be late = لا ينبغي أن تتأخر.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'You should to ask good questions.', 'You should ask good questions.', 'بعد should مصدر بلا to.'),
            X.writing('اكتب ثلاث نصائح لصديق جديد في المدرسة باستخدام should و shouldn\'t.', 10, ['should', 'shouldn\'t'], 'You should arrive on time. You shouldn\'t be afraid to ask questions. You should join a club.', 'استخدمنا should للنصيحة وshouldn\'t للنهي عنها.'),
            X.speaking('انطق الجملتين بنبرة نصيحة مهذبة:', 'You should sleep early. You shouldn\'t drink coffee at night.', 'should تُنطق /ʃʊd/ قصيرة والنبر يهدأ في النصيحة.')
          ],
          homework: 'اكتب أربع نصائح لأخيك الصغير عن الدراسة بالإنجليزية مستخدماً should و shouldn\'t. ثم شاهد القصة التاسعة عشرة في A1 عند 28:25:58.'
        }),

        L('خطة السبورة: be going to', 'The Board Plan: be going to', {
          story: { n: 20, t: 104274, titleEn: 'The Board Plan', titleAr: 'خطة السبورة', book: 'Measure What Matters', rule: 'be going to' },
          objectives: [
            'التعبير عن الخطط والنوايا بـ am/is/are + going to + مصدر.',
            'صياغة النفي isn\'t/aren\'t going to والسؤال Are you going to...?',
            'التمييز المبسط بين going to (خطة مسبقة) و will (قرار لحظي).',
            'كتابة خطة مستقبلية قصيرة بخطوات واضحة.'
          ],
          sections: [
            S('going to: خطة في الرأس', [
              'نستخدم am/is/are + going to + مصدر للتعبير عن خطة أو نية مستقبلية: I am going to start a small business. She is going to study medicine. They are going to move to a new office.',
              'النفي: I\'m not going to wait. He isn\'t going to leave. والسؤال: Are you going to apply? — Yes, I am. / No, I\'m not. و Wh: What are you going to do after school?',
              'الفرق المبسط: going to لخطة قررتها من قبل (I am going to call her tonight — خطتي). و will لقرار لحظي أو عرض (The phone is ringing — I\'ll answer it). ولا نضع to قبل going to: (خطأ) I am going to to start.'
            ]),
            S('قصة قصيرة: خطة السبورة', [
              'At a small company, everyone is worried. Sales are going down. On Monday morning, the manager stands in front of a whiteboard. "We are going to change," she says. "First, we are going to listen to our customers. Then we are going to fix the product. We aren\'t going to spend money on ads this year." She writes five steps on the board. One worker asks: "Are we going to do all of this in one month?" "No," she says. "We are going to do it step by step. But we aren\'t going to stop." Every Friday, she marks the progress on the same whiteboard until the numbers go up again.',
              'في شركة صغيرة، الجميع قلقون. المبيعات تنخفض. صباح الاثنين تقف المديرة أمام سبورة بيضاء. تقول: «سنغيّر طريقتنا. أولاً سنستمع إلى زبائننا. ثم سنصلح المنتج. لن ننفق مالاً على الإعلانات هذه السنة». تكتب خمس خطوات على السبورة. يسأل أحد العمال: «هل سنفعل كل هذا في شهر واحد؟» تقول: «لا. سنفعل ذلك خطوة بخطوة. لكننا لن نتوقف». كل جمعة تؤشر على التقدم على السبورة نفسها حتى ترتفع الأرقام من جديد.',
              'لاحظ: are going to change، are going to listen، aren\'t going to spend، Are we going to do...?، we are going to do.'
            ])
          ],
          examples: [
            E('I am going to start a small business.', 'سأبدأ عملاً تجارياً صغيراً.', 'خطة مستقبلية'),
            E('She is going to study abroad.', 'ستدرس في الخارج.', 'is going to'),
            E('They aren\'t going to move.', 'لن ينتقلوا.', 'نفي'),
            E('Are you going to come tonight?', 'هل ستحضر الليلة؟', 'سؤال'),
            E('We are going to fix the product first.', 'سنصلح المنتج أولاً.', 'خطة مرتبة')
          ],
          pron: [
            P('going to', '/ˈɡoʊɪŋ tuː/', 'گو-إينگ تو', 'في النطق السريع: gonna'),
            P('business', '/ˈbɪznəs/', 'بيز-نِس', 'النبر على الأول'),
            P('product', '/ˈprɑːdʌkt/', 'پرا-دَكت', 'النبر على الأول'),
            P('customer', '/ˈkʌstəmər/', 'كَس-تَمَر', 'النبر على الأول'),
            P('tomorrow', '/təˈmɑːroʊ/', 'تَ-مارو', 'النبر على الثاني')
          ],
          vocab: [
            V('plan', 'خطة', 'اسم', '/plæn/', 'We have a clear plan.', 'لدينا خطة واضحة.'),
            V('business', 'عمل تجاري', 'اسم', '/ˈbɪznəs/', 'I am going to start a small business.', 'سأبدأ عملاً تجارياً صغيراً.'),
            V('customer', 'زبون', 'اسم', '/ˈkʌstəmər/', 'We are going to listen to our customers.', 'سنستمع إلى زبائننا.'),
            V('product', 'منتج', 'اسم', '/ˈprɑːdʌkt/', 'The product needs a fix.', 'المنتج يحتاج إصلاحاً.'),
            V('spend', 'ينفق', 'فعل', '/spend/', 'They aren\'t going to spend much money.', 'لن ينفقوا مالاً كثيراً.'),
            V('fix', 'يصلح', 'فعل', '/fɪks/', 'We are going to fix the problem.', 'سنصلح المشكلة.'),
            V('change', 'يغيّر / تغيير', 'فعل / اسم', '/tʃeɪndʒ/', 'We are going to change the plan.', 'سنغيّر الخطة.'),
            V('tomorrow', 'غداً', 'ظرف', '/təˈmɑːroʊ/', 'We are going to start tomorrow.', 'سنبدأ غداً.')
          ],
          grammar: [
            G('be going to', 'be going to', [
              'التكوين: am/is/are + going to + مصدر: I am going to start. She is going to study. They are going to move.',
              'النفي: isn\'t/aren\'t/am not going to + مصدر: He isn\'t going to leave. والسؤال: Are you going to apply? — Yes, I am. / No, I\'m not.',
              'الاستخدام: خطة أو نية قررتها قبل الكلام. وwill لقرار لحظي أو عرض: I\'ll help you. ولا نضع to قبل going to: (خطأ) I am going to to start.'
            ], [
              E('I am going to call her tonight.', 'سأتصل بها الليلة.', 'خطة مسبقة'),
              E('What are you going to do tomorrow?', 'ماذا ستفعل غداً؟', 'سؤال بالخطة')
            ])
          ],
          mistakes: [
            M('He going to start a business.', 'He is going to start a business.', 'لا ننسى فعل be: is.'),
            M('They are going to changing the plan.', 'They are going to change the plan.', 'بعد going to فعل مصدر.'),
            M('I am going to to study.', 'I am going to study.', 'بعد going to يأتي مصدر واحد بلا to ثانية.')
          ],
          dialogues: [
            DLG('المديرة وأحد العمال', 'أمام السبورة البيضاء يوم الاثنين.', [
              ['العامل', 'Are we going to change the product?', 'هل سنغيّر المنتج؟'],
              ['المديرة', 'Yes, we are. First, we are going to listen to our customers.', 'نعم. أولاً سنستمع إلى زبائننا.'],
              ['العامل', 'Are we going to spend money on ads this year?', 'هل سننفق مالاً على الإعلانات هذه السنة؟'],
              ['المديرة', 'No, we aren\'t. We are going to fix the product first.', 'لا. سنصلح المنتج أولاً.'],
              ['العامل', 'Are we going to finish all of this in one month?', 'هل سننهي كل هذا في شهر واحد؟'],
              ['المديرة', 'We are going to do it step by step, and we aren\'t going to stop.', 'سنفعل ذلك خطوة بخطوة، ولن نتوقف.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: She ____ going to study medicine.', ['is', 'are', 'am', 'be'], 0, 'She → is going to + مصدر.'),
            X.mcq('vocabulary', 'ما معنى «customer»؟', ['زبون', 'منتج', 'مدير', 'خطة'], 0, 'customer = زبون.'),
            X.fill('grammar', 'أكمل بالفعل المساعد الصحيح (is / are):', 'They ____ going to move to a new office.', 'are', 'They جمع → are.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['We', 'are', 'going', 'to', 'fix', 'the', 'product.'], 'فاعل + be + going to + مصدر.'),
            X.translate('ترجم إلى الإنجليزية: «هل ستأتي الليلة؟»', 'Are you going to come tonight?', 'سؤال: Are + فاعل + going to + مصدر.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'We are going to listen to our customers first, and we aren\'t going to stop.', ['سنستمع إلى زبائننا أولاً ولن نتوقف', 'استمعنا إلى الزبائن وتوقفنا', 'لن نستمع إلى الزبائن أبداً', 'سنغلق الشركة غداً'], 0, 'are going to listen = خطتنا أن نستمع، aren\'t going to stop = لن نتوقف.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'He going to fix the car tomorrow.', 'He is going to fix the car tomorrow.', 'نحتاج is مع he.'),
            X.writing('اكتب ثلاث جمل عن خططك لغدٍ أو للعطلة القادمة باستخدام going to.', 10, ['going', 'to'], 'Tomorrow I am going to study English, and I am going to call my friend. I am going to be ready for the exam.', 'استخدمنا am going to + مصدر للخطط.'),
            X.speaking('انطق الجملة بوضوح:', 'I am going to start a small business, and I am not going to stop.', 'في النطق السريع تُسمع going to كـ «گَنَ» /ˈɡɔːnə/، وفي الكلام الرسمي /ˈɡoʊɪŋ tuː/.')
          ],
          homework: 'اكتب خطة من خمس خطوات لهذا الأسبوع بالإنجليزية مستخدماً I am going to. ثم شاهد القصة العشرين في A1 عند 28:57:54.'
        })
      ]
    }
  ]
};