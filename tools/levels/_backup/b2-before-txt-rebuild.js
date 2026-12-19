'use strict';
/* المستوى B2 — المتوسط المتقدم (Upper Intermediate) */
const { S, E, V, P, G, M, DLG, L, X } = require('../helpers');

module.exports = {
  code: 'B2', ar: 'مستوى الثقة', en: 'Upper Intermediate', color: '#ca8a04', order: 5,
  desc: 'مستوى الثقة: البنى المتقدمة للتعبير بثقة — الأزمنة الممتدة والمستقبلية، والشرط الثالث والمختلط، والمبني للمجهول، والكلام المنقول، والمشاركات، والأساليب المتقدمة في النقاش والعرض الأكاديمي.',
  tracks: [
    /* ================= b2-t1: الدورة الأولى — القصص 1–5 ================= */
    {
      id: 'b2-t1', slug: 'b2-cycle-1-perfect-future-conditionals', icon: 'clock', color: '#ca8a04',
      ar: 'الدورة الأولى: الأزمنة الممتدة والمستقبل والشرط', en: 'Cycle 1: Perfect Continuous, Future & Conditionals',
      desc: 'القصص 1–5 من الفيديو: الرحلة الليلية، عشرون مليوناً، السباق الذي خسره، اللعبة التي لم يردها أحد، الشيفرة قرب القلب — مع الماضي التام المستمر، والمستقبل المستمر والتام، والشرط الثالث والمختلط، و unless / as long as / provided that.',
      lessons: [
        L('الرحلة الليلية: الماضي التام المستمر', 'The Night Ride: Past Perfect Continuous', {
          story: { n: 1, t: 252892, titleEn: 'The Night Ride', titleAr: 'الرحلة الليلية', book: 'Blue Ocean Strategy', rule: 'Past Perfect Continuous' },
          objectives: [
            'تكوين الماضي التام المستمر: had been + الفعل + -ing لجميع الفاعلين.',
            'استخدامه لفعل استمر قبل حدث ماضٍ آخر مع التركيز على المدة أو النتيجة.',
            'التمييز بين الماضي التام المستمر والماضي التام البسيط.',
            'استخدام for و since مع الماضي التام المستمر وتجنبه مع أفعال الحالة.'
          ],
          sections: [
            S('الماضي التام المستمر: كان مستمراً قبل أن...', [
              'نستخدم الماضي التام المستمر (Past Perfect Continuous) للتعبير عن فعل بدأ واستمر قبل حدث ماضٍ آخر، ونركّز على المدة أو على النتيجة الظاهرة: She had been waiting for an hour when the bus arrived. = كانت تنتظر ساعة عندما وصلت الحافلة. / He had been driving all night, so his eyes were red. = كان يقود طوال الليل، لذلك كانت عيناه محمرّتين.',
              'التكوين: had been + الفعل + -ing لجميع الفاعلين (I, you, he, she, it, we, they): They had been losing passengers for months. / Had he been working there long? / She had not been sleeping well.',
              'الفرق عن الماضي التام البسيط: البسيط يركز على اكتمال الفعل ونتيجته: She had finished the report. أما المستمر فيركز على الاستمرار والمدة: She had been writing the report all evening. وكثيراً ما نرى النتيجة بعد المدة: He had been running, so he was out of breath.',
              'أفعال الحالة (know, want, believe, own, like) لا تأخذ -ing، فنستخدم معها الماضي التام البسيط: He had known her for years. ولا نستخدم المستمر لعدد المرات: (خطأ) He had been visiting her three times → He had visited her three times. والتصريف: had been + -ing دائماً: (خطأ) had being waiting → had been waiting.'
            ]),
            S('قصة قصيرة: الرحلة الليلية', [
              'Musa had been working on the river ferry for thirty years. Every morning, he had been crossing the river with farmers, students and workers, and for years the ferry had been full. But then a new bridge was built, and fewer people came. For months, the ferry had been losing passengers, and Musa had been thinking about closing the business. One evening, he watched a group of tourists. They had been walking on the beach all day, and their faces were tired but happy. \"We only want to sit somewhere and watch the sunset,\" one woman said. Musa looked at his old boat and had an idea. He had not been competing with the bridge; he had been copying its job: moving people from one side to the other. That week, he painted the boat, added soft lights and small tables, and offered tea. He called it the Sunset Ride. Soon, people had been waiting in long lines every evening. His daughter, Salma, laughed: \"You had been losing passengers for years, Dad, and now your boat is full again!\" Musa smiled. \"I had been asking the wrong question. Instead of moving people faster, I gave them a moment they wanted.\"',
              'كان موسى يعمل على عبّارة النهر منذ ثلاثين عاماً. كل صباح، كان يعبر النهر مع المزارعين والطلاب والعمال، ولسنوات كانت العبّارة مزدحمة. لكن بعد ذلك بُني جسر جديد، وتوقف الناس عن المجيء. لأشهر، كانت العبّارة تخسر الركاب، وكان موسى يفكر في إغلاق المشروع. في مساء أحد الأيام، شاهد مجموعة من السياح. كانوا قد مشوا على الشاطئ طوال اليوم، وكانت وجوههم متعبة لكن سعيدة. قالت امرأة: «نريد فقط أن نجلس مكاناً ونشاهد غروب الشمس». نظر موسى إلى قاربه القديم ومرّت بذهنه فكرة. لم يكن ينافس الجسر؛ كان يقلد وظيفته: نقل الناس من ضفة إلى ضفة. في ذلك الأسبوع، طلى القارب، وأضاف أضواءً ناعمة وطاولات صغيرة، وقدّم الشاي. سمّاه رحلة الغروب. قريباً، أصبح الناس ينتظرون في صفوف طويلة كل مساء. ضحكت ابنته سلمى: «كنت تخسر الركاب سنوات يا أبي، والآن قاربك ممتلئ مرة أخرى!» ابتسم موسى: «كنت أسأل السؤال الخاطئ. بدلاً من نقل الناس أسرع، منحتهم لحظة أرادوها».',
              'لاحظ: had been working / had been crossing / had been losing / had been thinking / had been walking / had been waiting / had been competing / had been copying / had been asking (had been + -ing)، ثم was built / came / watched / said / looked / painted / added / offered / laughed / smiled (ماضٍ بسيط للأحداث اللاحقة).',
            ])
          ],
          examples: [
            E('She had been waiting for an hour when the bus arrived.', 'كانت تنتظر ساعة عندما وصلت الحافلة.', 'حدث مستمر قبل حدث ماضٍ آخر'),
            E('He had been driving all night, so his eyes were red.', 'كان يقود طوال الليل، لذلك كانت عيناه محمرّتين.', 'المدة ونتيجتها الظاهرة'),
            E('The ferry had been losing passengers for months.', 'كانت العبّارة تخسر الركاب منذ أشهر.', 'for + المدة'),
            E('They had been walking on the beach all day, and they were tired.', 'كانوا يمشون على الشاطئ طوال اليوم، وكانوا متعبين.', 'النتيجة بعد الحدث المستمر'),
            E('He had known the river for years.', 'كان يعرف النهر منذ سنوات.', 'فعل حالة → ماضٍ تام بسيط لا مستمر')
          ],
          pron: [
            P('ferry', '/ˈferi/', 'فِ-ري', 'النبر على الأول'),
            P('passenger', '/ˈpæsɪndʒər/', 'پا-سِن-جَر', 'النبر على الأول'),
            P('sunset', '/ˈsʌnset/', 'سَن-سِت', 'النبر على الأول'),
            P('bridge', '/brɪdʒ/', 'برِج', 'النهاية /dʒ/'),
            P('boat', '/boʊt/', 'بووت', 'الحركة /oʊ/'),
            P('tourist', '/ˈtʊrɪst/', 'تو-رِست', 'النبر على الأول')
          ],
          vocab: [
            V('ferry', 'عبّارة', 'اسم', '/ˈferi/', 'Musa had been working on the river ferry for thirty years.', 'كان موسى يعمل على عبّارة النهر منذ ثلاثين عاماً.'),
            V('passenger', 'راكب / مسافر', 'اسم', '/ˈpæsɪndʒər/', 'The ferry had been losing passengers for months.', 'كانت العبّارة تخسر الركاب منذ أشهر.'),
            V('sunset', 'غروب الشمس', 'اسم', '/ˈsʌnset/', 'Tourists wanted to sit and watch the sunset.', 'أراد السياح الجلوس ومشاهدة غروب الشمس.'),
            V('bridge', 'جسر', 'اسم', '/brɪdʒ/', 'A new bridge was built across the river.', 'بُني جسر جديد فوق النهر.'),
            V('boat', 'قارب', 'اسم', '/boʊt/', 'Musa painted his old boat and added lights.', 'طلى موسى قاربه القديم وأضاف أضواء.'),
            V('tourist', 'سائح', 'اسم', '/ˈtʊrɪst/', 'A group of tourists had been walking all day.', 'كانت مجموعة من السياح تمشي طوال اليوم.'),
            V('route', 'مسار / خط سير', 'اسم', '/ruːt/', 'The ferry route was the same for thirty years.', 'كان مسار العبّارة هو نفسه ثلاثين عاماً.'),
            V('experience', 'تجربة', 'اسم', '/ɪkˈspɪriəns/', 'Musa gave people an experience, not just transport.', 'منح موسى الناس تجربة، لا مجرد نقل.')
          ],
          grammar: [
            G('الماضي التام المستمر', 'Past Perfect Continuous', [
              'التكوين: had been + الفعل + -ing لجميع الفاعلين: had been waiting / had been losing / had been working. النفي: had not been + -ing. السؤال: Had + فاعل + been + -ing؟',
              'الاستخدام: فعل بدأ واستمر قبل حدث ماضٍ آخر، مع التركيز على المدة أو النتيجة: She had been waiting for an hour when the bus arrived. / He had been driving all night, so his eyes were red.',
              'الفرق عن الماضي التام البسيط: البسيط يركز على اكتمال الفعل ونتيجته (had finished)، والمستمر على الاستمرار والمدة (had been writing all evening). وأفعال الحالة (know, want, believe) لا تأخذ -ing: He had known her for years.'
            ], [
              E('They had been playing football for two hours before it started to rain.', 'كانوا يلعبون كرة القدم ساعتين قبل أن يبدأ المطر.', 'المدة قبل حدث ماضٍ آخر'),
              E('I had not been sleeping well, so I was tired at work.', 'لم أكن أنام جيداً، لذلك كنت متعباً في العمل.', 'نفي + نتيجة')
            ])
          ],
          mistakes: [
            M('She had been wait for an hour when the bus arrived.', 'She had been waiting for an hour when the bus arrived.', 'بعد had been نضع الفعل + -ing دائماً.'),
            M('He had been know the river for years.', 'He had known the river for years.', 'أفعال الحالة لا تأخذ -ing، فنستخدم الماضي التام البسيط.'),
            M('When I arrived, he was working for six hours.', 'When I arrived, he had been working for six hours.', 'حدث مستمر قبل حدث ماضٍ آخر → had been + -ing.'),
            M('He had been visiting her three times.', 'He had visited her three times.', 'عدد المرات لا يُستخدم مع المستمر.')
          ],
          dialogues: [
            DLG('موسى وسلمى', 'على القارب في أول ليلة من رحلة الغروب.', [
              ['سلمى', 'Dad, you had been losing passengers for months. What changed your mind?', 'أبي، كنت تخسر الركاب منذ أشهر. ما الذي غيّر رأيك؟'],
              ['موسى', 'I had been thinking about closing the ferry, but then I watched the tourists on the beach.', 'كنت أفكر في إغلاق العبّارة، لكنني بعد ذلك شاهدت السياح على الشاطئ.'],
              ['سلمى', 'What had they been doing all day?', 'ماذا كانوا يفعلون طوال اليوم؟'],
              ['موسى', 'They had been walking for hours, and they only wanted to sit and watch the sunset.', 'كانوا يمشون لساعات، وكانوا يريدون فقط الجلوس ومشاهدة الغروب.'],
              ['سلمى', 'So you stopped competing with the bridge?', 'إذن توقفت عن منافسة الجسر؟'],
              ['موسى', 'Yes. I had been copying the bridge\'s job. Now I offer an experience: tea, soft lights, and a slow ride under the sunset.', 'نعم. كنت أقلد وظيفة الجسر. الآن أقدّم تجربة: شاي وأضواء ناعمة ورحلة بطيئة تحت الغروب.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: The ferry ____ passengers for months before Musa changed the route.', ['had been losing', 'had lost', 'was losing', 'has been losing'], 0, 'حدث مستمر قبل حدث ماضٍ آخر → had been + -ing.'),
            X.mcq('vocabulary', 'ما معنى «passenger»؟', ['راكب / مسافر', 'قبطان', 'جسر', 'غروب'], 0, 'passenger = شخص يسافر في وسيلة نقل.'),
            X.fill('grammar', 'أكمل بالفعل (cross) بالشكل الصحيح:', 'By the time the bridge was built, Musa ____ the river for thirty years.', 'had been crossing', 'had been + -ing للمدة قبل حدث ماضٍ.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['She', 'had', 'been', 'waiting', 'for', 'an', 'hour', 'when', 'the', 'bus', 'arrived.'], 'had been + -ing + when + ماضٍ بسيط.'),
            X.translate('ترجم إلى الإنجليزية: «كانت العبّارة تخسر الركاب منذ أشهر.»', 'The ferry had been losing passengers for months.', 'had been + -ing + for + المدة.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Musa had been losing passengers for months, so he had been thinking about closing the ferry, but then he watched the tourists on the beach.', ['كانت العبّارة تخسر الركاب منذ أشهر، لذلك كان موسى يفكر في إغلاقها، لكنه بعد ذلك شاهد السياح على الشاطئ', 'كان موسى يفكر في شراء جسر جديد لأن العبّارة كانت مزدحمة بالركاب', 'السياح كانوا ينتظرون العبّارة منذ أشهر لأنها كانت مغلقة', 'موسى أغلق العبّارة بعد أن شاهد السياح على الشاطئ'], 0, 'had been losing / had been thinking = ماضٍ تام مستمر، watched = ماضٍ بسيط للحدث اللاحق.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'He had been know the river for years.', 'He had known the river for years.', 'أفعال الحالة لا تأخذ -ing.'),
            X.writing('اكتب ثلاث جمل عن نشاط استمر قبل حدث ماضٍ آخر (دراسة، تدريب، انتظار) مستخدماً الماضي التام المستمر.', 12, ['had', 'been'], 'I had been studying for two hours when my friend called me. We had been planning a project together, and I had been waiting for his ideas. After our call, I finished the project in one hour.', 'had been + -ing للمدة، ثم ماضٍ بسيط للحدث الثاني.'),
            X.speaking('انطق الجملة موضحاً المدة والنتيجة:', 'He had been driving all night, so his eyes were red, and she had been waiting for an hour when the bus arrived.', 'أبرز had been driving و had been waiting.')
          ],
          homework: 'اكتب خمس جمل عن أنشطة استمرت قبل حدث ماضٍ آخر مستخدماً الماضي التام المستمر. ثم شاهد القصة الأولى في B2 عند 70:14:52.'
        }),

        L('عشرون مليوناً: المستقبل المستمر والتام', '20 Million: Future Continuous & Future Perfect', {
          story: { n: 2, t: 254459, titleEn: '20 Million', titleAr: 'عشرون مليوناً', book: 'Measure What Matters', rule: 'Future Continuous & Future Perfect' },
          objectives: [
            'تكوين المستقبل المستمر: will be + الفعل + -ing للتعبير عن فعل سيكون جارياً في وقت مستقبلي.',
            'تكوين المستقبل التام: will have + التصريف الثالث للتعبير عن فعل سيكتمل قبل وقت مستقبلي.',
            'التمييز بين الصيغتين واختيار الصيغة المناسبة حسب المعنى.',
            'استخدام النفي والسؤال: will not be / will not have / Will you be...? / Will you have...?'
          ],
          sections: [
            S('سأكون أفعل أم سأكون قد فعلت؟', [
              'المستقبل المستمر (Future Continuous): will be + الفعل + -ing، ويصف فعلاً سيكون جارياً في لحظة معينة في المستقبل: At this time next year, we will be serving students in ten countries. = في هذا الوقت من العام القادم، سنكون نخدم الطلاب في عشر دول. / At 8 tonight, I will be studying. (= سأكون في وسط الدراسة)',
              'المستقبل التام (Future Perfect): will have + التصريف الثالث، ويصف فعلاً سيكتمل قبل وقت معين في المستقبل، وغالباً مع by: By December, we will have reached twenty million users. = بحلول ديسمبر، سنكون قد وصلنا إلى عشرين مليون مستخدم. / By June, we will have doubled our daily lessons.',
              'النفي والسؤال: will not be + -ing / will not have + p.p. / Will you be working at 9? / Will you have finished the report by Friday? ويُستخدم المستقبل المستمر أيضاً للسؤال المهذب: Will you be joining us for dinner?',
              'لا نستخدم by مع المستقبل المستمر عادة، بل at this time / this time next week. ولا نجمع will مع have + -ing: (خطأ) will have serving → will be serving. (خطأ) will be finished → will have finished. (خطأ) will have finish → will have finished.'
            ]),
            S('قصة قصيرة: عشرون مليوناً', [
              'Salma was the founder of a small learning app. Her team worked hard, but nobody knew what success meant. \"We want to grow,\" she said. \"Grow how much? By when?\" asked her mentor, Karim. He taught her to write clear goals: an objective in words, and key results in numbers. Salma wrote three sentences on the whiteboard. \"At the end of this year, we will have reached twenty million users. By June, we will have doubled our daily lessons. And at this time next year, we will be serving students in ten countries.\" Her team looked at the board quietly. \"These are not wishes,\" Salma said. \"These are promises with dates.\" Every Friday, they measured the numbers. In March, they were far from the goal, so they changed the product. In June, they had doubled the lessons, as planned. By December, they had reached nineteen million users, not twenty. Salma did not hide the result. \"Next year,\" she said, \"we will have learned from this number, and we will have reached twenty-five million.\" Her mentor smiled. \"A good goal does exactly that: it shows you the truth while you are still moving.\"',
              'كانت سلمى مؤسِّسة تطبيق تعلم صغير. كان فريقها يعمل بجد، لكن لم يكن أحد يعرف معنى النجاح. قالت: «نريد أن ننمو». سأل مرشدها كريم: «ننمو كم؟ وبحلول متى؟» علّمها كتابة أهداف واضحة: هدف بالكلمات، ونتائج رئيسية بالأرقام. كتبت سلمى ثلاث جمل على السبورة. «في نهاية هذا العام، سنكون قد وصلنا إلى عشرين مليون مستخدم. بحلول يونيو، سنكون قد ضاعفنا دروسنا اليومية. وفي هذا الوقت من العام القادم، سنكون نخدم الطلاب في عشر دول». نظر فريقها إلى السبورة بصمت. قالت سلمى: «هذه ليست أمنيات. هذه وعود لها مواعيد». كل جمعة، كانوا يقيسون الأرقام. في مارس، كانوا بعيدين عن الهدف، فغيّروا المنتج. في يونيو، كانوا قد ضاعفوا الدروس كما هو مخطط. بحلول ديسمبر، كانوا قد وصلوا إلى تسعة عشر مليون مستخدم، لا عشرين. لم تخفِ سلمى النتيجة. قالت: «العام القادم، سنكون قد تعلمنا من هذا الرقم، وسنكون قد وصلنا إلى خمسة وعشرين مليوناً». ابتسم مرشدها: «الهدف الجيد يفعل ذلك بالضبط: يُريك الحقيقة وأنت ما زلت تتحرك».',
              'لاحظ: will have reached / will have doubled / will have learned (will have + التصريف الثالث = المستقبل التام)، will be serving (will be + -ing = المستقبل المستمر)، had doubled / had reached (الماضي التام في القصة)، measured / changed / wrote / taught / smiled (ماضٍ بسيط).',
            ])
          ],
          examples: [
            E('By December, we will have reached twenty million users.', 'بحلول ديسمبر، سنكون قد وصلنا إلى عشرين مليون مستخدم.', 'will have + التصريف الثالث + by'),
            E('At this time next year, we will be serving students in ten countries.', 'في هذا الوقت من العام القادم، سنكون نخدم الطلاب في عشر دول.', 'will be + -ing = فعل جارٍ في وقت مستقبلي'),
            E('Will you have finished the report before Friday?', 'هل ستكون قد أنهيت التقرير قبل الجمعة؟', 'سؤال المستقبل التام'),
            E('I will not be sleeping at midnight; I will be studying.', 'لن أكون نائماً في منتصف الليل؛ سأكون أدرس.', 'النفي + المستقبل المستمر'),
            E('She will have doubled the lessons by June.', 'ستكون قد ضاعفت الدروس بحلول يونيو.', 'المستقبل التام مع by')
          ],
          pron: [
            P('founder', '/ˈfaʊndər/', 'فاون-دَر', 'النبر على الأول'),
            P('goal', '/ɡoʊl/', 'گوول', 'الحركة /oʊ/'),
            P('measure', '/ˈmeʒər/', 'مِ-ژَر', 'النبر على الأول'),
            P('double', '/ˈdʌbl/', 'دَ-بِل', 'حرف b خفيف'),
            P('quarter', '/ˈkwɔːrtər/', 'كور-تَر', 'النبر على الأول'),
            P('achieve', '/əˈtʃiːv/', 'أَ-تشيڤ', 'النبر على الثاني')
          ],
          vocab: [
            V('founder', 'مؤسِّس', 'اسم', '/ˈfaʊndər/', 'Salma was the founder of a small learning app.', 'كانت سلمى مؤسِّسة تطبيق تعلم صغير.'),
            V('goal', 'هدف', 'اسم', '/ɡoʊl/', 'A good goal is a promise with a date.', 'الهدف الجيد وعد له موعد.'),
            V('measure', 'يقيس / مقياس', 'فعل / اسم', '/ˈmeʒər/', 'Every Friday, they measured the numbers.', 'كل جمعة، كانوا يقيسون الأرقام.'),
            V('double', 'يضاعف', 'فعل', '/ˈdʌbl/', 'By June, we will have doubled our daily lessons.', 'بحلول يونيو، سنكون قد ضاعفنا دروسنا اليومية.'),
            V('achieve', 'يحقق / ينجز', 'فعل', '/əˈtʃiːv/', 'The team did not achieve the first goal, but it learned a lot.', 'لم يحقق الفريق الهدف الأول، لكنه تعلّم كثيراً.'),
            V('user', 'مستخدم', 'اسم', '/ˈjuːzər/', 'They reached nineteen million users by December.', 'وصلوا إلى تسعة عشر مليون مستخدم بحلول ديسمبر.'),
            V('result', 'نتيجة', 'اسم', '/rɪˈzʌlt/', 'Salma did not hide the result.', 'لم تخفِ سلمى النتيجة.'),
            V('plan', 'خطة / يخطط', 'اسم / فعل', '/plæn/', 'In June, they had doubled the lessons, as planned.', 'في يونيو، كانوا قد ضاعفوا الدروس كما هو مخطط.')
          ],
          grammar: [
            G('المستقبل المستمر والمستقبل التام', 'Future Continuous & Future Perfect', [
              'المستقبل المستمر: will be + -ing = فعل سيكون جارياً في وقت مستقبلي: At this time next year, we will be serving students in ten countries. / At 8 tonight, I will be studying.',
              'المستقبل التام: will have + التصريف الثالث = فعل سيكتمل قبل وقت مستقبلي (غالباً مع by): By December, we will have reached twenty million users. / By June, we will have doubled our lessons.',
              'النفي والسؤال: will not be + -ing / will not have + p.p. / Will you be working at 9? / Will you have finished by Friday? ولا نجمع الصيغتين: (خطأ) will have serving → will be serving. / (خطأ) will be finished → will have finished.'
            ], [
              E('By the end of the week, I will have read three chapters.', 'بحلول نهاية الأسبوع، سأكون قد قرأت ثلاثة فصول.', 'will have + التصريف الثالث'),
              E('At 7 tomorrow, I will be having breakfast.', 'في السابعة غداً، سأكون أتناول الفطور.', 'will be + -ing')
            ])
          ],
          mistakes: [
            M('By June, we will have double our lessons.', 'By June, we will have doubled our lessons.', 'will have + التصريف الثالث doubled.'),
            M('At this time next year, we will have serving students.', 'At this time next year, we will be serving students.', 'فعل جارٍ في المستقبل → will be + -ing.'),
            M('I will have finish the report by Friday.', 'I will have finished the report by Friday.', 'will have + التصريف الثالث finished.'),
            M('Will you be finished the report by Friday?', 'Will you have finished the report by Friday?', 'الاكتمال قبل وقت مستقبلي → will have finished.')
          ],
          dialogues: [
            DLG('سلمى وكريم', 'أمام السبورة في مكتب الشركة.', [
              ['كريم', 'Salma, what does your team want to achieve this year?', 'سلمى، ماذا يريد فريقك أن يحقق هذا العام؟'],
              ['سلمى', 'We want to grow, but nobody knows what success means.', 'نريد أن ننمو، لكن لا أحد يعرف معنى النجاح.'],
              ['كريم', 'Then write it in numbers. By December, what will you have reached?', 'إذن اكتبيه بالأرقام. بحلول ديسمبر، إلى ماذا ستكونون قد وصلتم؟'],
              ['سلمى', 'By December, we will have reached twenty million users, and by June we will have doubled our lessons.', 'بحلول ديسمبر، سنكون قد وصلنا إلى عشرين مليون مستخدم، وبحلول يونيو سنكون قد ضاعفنا الدروس.'],
              ['كريم', 'Good. And what will you be doing every Friday?', 'جيد. وماذا ستكونون تفعلون كل جمعة؟'],
              ['سلمى', 'We will be measuring the numbers and changing the plan when we are far from the goal. These are not wishes; they are promises with dates.', 'سنكون نقيس الأرقام ونغيّر الخطة عندما نكون بعيدين عن الهدف. هذه ليست أمنيات؛ إنها وعود لها مواعيد.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: By June, we ____ our daily lessons.', ['will have doubled', 'will be doubling', 'will double', 'have doubled'], 0, 'الاكتمال قبل وقت مستقبلي → will have + التصريف الثالث.'),
            X.mcq('vocabulary', 'ما معنى «achieve»؟', ['يحقق / ينجز', 'يقيس', 'يخسر', 'يخفي'], 0, 'achieve = يصل إلى هدف أو نتيجة.'),
            X.fill('grammar', 'أكمل بالفعل (serve) بالشكل الصحيح:', 'At this time next year, we ____ students in ten countries.', 'will be serving', 'فعل جارٍ في المستقبل → will be + -ing.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['By', 'December,', 'we', 'will', 'have', 'reached', 'twenty', 'million', 'users.'], 'will have + التصريف الثالث + by.'),
            X.translate('ترجم إلى الإنجليزية: «بحلول يونيو، سنكون قد ضاعفنا الدروس.»', 'By June, we will have doubled the lessons.', 'المستقبل التام: will have + التصريف الثالث.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'At this time next year, we will be serving students in ten countries, and by December we will have reached twenty million users.', ['في هذا الوقت من العام القادم سنكون نخدم الطلاب في عشر دول، وبحلول ديسمبر سنكون قد وصلنا إلى عشرين مليون مستخدم', 'في هذا الوقت من العام القادم سنكون قد أغلقنا التطبيق بعد أن فقدنا المستخدمين', 'بحلول ديسمبر سنكون نخدم عشر دول فقط، وفي يونيو سنصل إلى عشرين مليوناً', 'نحن نخدم الآن عشرين مليون مستخدم في عشر دول دون خطة'], 0, 'will be serving = جارٍ في المستقبل، will have reached = مكتمل بحلول وقت.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'I will have finish the report by Friday.', 'I will have finished the report by Friday.', 'will have + التصريف الثالث.'),
            X.writing('اكتب ثلاث جمل عن أهدافك للعام القادم مستخدماً المستقبل التام والمستقبل المستمر.', 14, ['will', 'have'], 'By next June, I will have finished my English course. At this time next year, I will be studying at a new school. By December, I will have read twenty books in English.', 'will have + التصريف الثالث، will be + -ing.'),
            X.speaking('انطق الجملة موضحاً الفرق بين الصيغتين:', 'By December, we will have reached twenty million users, and at this time next year, we will be serving ten countries.', 'أبرز will have reached ثم will be serving.')
          ],
          homework: 'اكتب خمس جمل عن أهدافك بعد سنة وبعد عشر سنوات مستخدماً المستقبل التام والمستقبل المستمر. ثم شاهد القصة الثانية في B2 عند 70:40:59.'
        }),

        L('السباق الذي خسره: الشرط الثالث', 'The Race He Lost: Third Conditional', {
          story: { n: 3, t: 255912, titleEn: 'The Race He Lost', titleAr: 'السباق الذي خسره', book: 'Zero to One', rule: 'Third Conditional' },
          objectives: [
            'تكوين الشرط الثالث: If + had + التصريف الثالث، would have + التصريف الثالث.',
            'استخدامه للتعبير عن موقف خيالي في الماضي أو الندم.',
            'استخدام could have و might have في جملة النتيجة.',
            'استخدام الصيغة المقلوبة: Had + فاعل + التصريف الثالث... وتجنب would have بعد if.'
          ],
          sections: [
            S('الشرط الثالث: لو أنني فعلت ذلك حينها', [
              'نستخدم الشرط الثالث (Third Conditional) لموقف خيالي في الماضي لا يمكن تغييره، أو للتعبير عن الندم: If you had trained like yourself, you would have run a better race. = لو كنت تدربت مثل نفسك، لكنت ركضت سباقاً أفضل (لكنك لم تفعل). / If I had studied harder, I would have passed the exam.',
              'التكوين: If + had + التصريف الثالث، would have + التصريف الثالث. ويمكن أن تأتي النتيجة أولاً: I would have won if I had trained harder. / We would have been late if we had taken the bus.',
              'البدائل في النتيجة: could have + p.p. (كان يمكن أن) و might have + p.p. (ربما كان قد): If I had not copied him, I could have found my own way. / If we had left earlier, we might not have missed the train. و can يصبح could، وmay يصبح might.',
              'الصيغة المقلوبة الرسمية: Had I known the answer, I would have raised my hand. = لو كنت عرفت الجواب... (بلا if). ولا نستخدم would have داخل جملة الشرط: (خطأ) If I would have trained → If I had trained. ولا ننسى have في النتيجة: (خطأ) would won → would have won.'
            ]),
            S('قصة قصيرة: السباق الذي خسره', [
              'Youssef trained for a year to win the city race. His hero was Rami, the champion. Youssef copied everything: the same shoes, the same food, and the same five-hour training. \"If I train like Rami, I will run like Rami,\" he thought. But on the day of the race, Youssef finished sixth. Rami finished first. Youssef sat on the grass and wanted to cry. \"What went wrong?\" he asked his coach. The coach sat beside him. \"If you had trained like yourself, you would have run a better race. You copied Rami\'s style, but your legs are different.\" Youssef looked up. \"If I had not copied him, I could have found my own way.\" \"Exactly,\" the coach said. \"Competition makes you copy. Learning makes you create.\" The next year, Youssef studied his own body. He trained with short, fast runs, which suited his small size. He did not wear Rami\'s shoes. On the day of the next race, he was not the same runner. He finished second, and Rami came to shake his hand. \"If you had asked me for advice last year,\" Rami laughed, \"I would have told you: do not run like me.\"',
              'تدرّب يوسف عاماً كاملاً ليفوز بسباق المدينة. كان بطله رامي، البطل الحالي. قلّد يوسف كل شيء: الحذاء نفسه، والطعام نفسه، والتدريب نفسه خمس ساعات. كان يظن: «إذا تدرّبت مثل رامي، سأركض مثل رامي». لكن في يوم السباق، حلّ يوسف سادساً. وفاز رامي أولاً. جلس يوسف على العشب وكاد يبكي. سأل مدرّبه: «ما الذي حدث خطأ؟» جلس المدرّب بجانبه. قال: «لو كنت تدرّبت مثل نفسك، لكنت ركضت سباقاً أفضل. أنت قلّدت أسلوب رامي، لكن ساقيك مختلفتان». رفع يوسف رأسه: «لو لم أقلّده، لكنت وجدت طريقتي». قال المدرّب: «بالضبط. المنافسة تجعلك تقلّد. والتعلم يجعلك تبتكر». في العام التالي، درس يوسف جسده نفسه. تدرّب بركضات قصيرة وسريعة، وكانت مناسبة لحجمه الصغير. لم يرتدِ حذاء رامي. في يوم السباق التالي، لم يكن العدّاء نفسه. حلّ ثانياً، وجاء رامي ليصافحه. ضحك رامي: «لو سألتني النصيحة العام الماضي، لكنت قلت لك: لا تركض مثلي».',
              'لاحظ: If you had trained..., you would have run... / If I had not copied him, I could have found... / If you had asked me..., I would have told you... (if + had + التصريف الثالث، would/could have + التصريف الثالث)، thought / finished / sat / asked / copied / looked / studied / trained / wore / came (ماضٍ بسيط في السرد).',
            ])
          ],
          examples: [
            E('If you had trained like yourself, you would have run a better race.', 'لو كنت تدرّبت مثل نفسك، لكنت ركضت سباقاً أفضل.', 'If + had + p.p., would have + p.p.'),
            E('If I had not copied him, I could have found my own way.', 'لو لم أقلّده، لكنت وجدت طريقتي.', 'could have في النتيجة'),
            E('If she had known the answer, she would have raised her hand.', 'لو كانت عرفت الجواب، لرفعت يدها.', 'موقف خيالي في الماضي'),
            E('Had I seen the sign, I would have turned left.', 'لو كنت رأيت اللافتة، لتحوّلت يساراً.', 'الصيغة المقلوبة بلا if'),
            E('If we had left earlier, we might not have missed the train.', 'لو غادرنا أبكر، ربما لم نفوت القطار.', 'might have + p.p.')
          ],
          pron: [
            P('race', '/reɪs/', 'رَيس', 'الحركة /eɪ/'),
            P('champion', '/ˈtʃæmpiən/', 'تشام-پي-أَن', 'النبر على الأول'),
            P('coach', '/koʊtʃ/', 'كوتش', 'النهاية /oʊtʃ/'),
            P('copy', '/ˈkɑːpi/', 'كا-پي', 'النبر على الأول'),
            P('competition', '/ˌkɑːmpəˈtɪʃn/', 'كام-پِ-تِ-شِن', 'النبر على الثالث'),
            P('discover', '/dɪˈskʌvər/', 'دِ-سكَ-ڤَر', 'النبر على الثاني')
          ],
          vocab: [
            V('race', 'سباق', 'اسم', '/reɪs/', 'Youssef trained for a year to win the city race.', 'تدرّب يوسف عاماً ليفوز بسباق المدينة.'),
            V('champion', 'بطل / حامل اللقب', 'اسم', '/ˈtʃæmpiən/', 'His hero was Rami, the champion.', 'كان بطله رامي، حامل اللقب.'),
            V('coach', 'مدرّب', 'اسم', '/koʊtʃ/', 'The coach told him not to copy Rami\'s style.', 'قال له المدرّب ألا يقلّد أسلوب رامي.'),
            V('copy', 'يقلّد / ينسخ', 'فعل', '/ˈkɑːpi/', 'Youssef copied everything from his hero.', 'قلّد يوسف كل شيء عن بطله.'),
            V('competition', 'منافسة', 'اسم', '/ˌkɑːmpəˈtɪʃn/', 'Competition makes you copy, but learning makes you create.', 'المنافسة تجعلك تقلّد، لكن التعلم يجعلك تبتكر.'),
            V('discover', 'يكتشف', 'فعل', '/dɪˈskʌvər/', 'He discovered that short, fast runs suited him.', 'اكتشف أن الركضات القصيرة السريعة تناسبه.'),
            V('suit', 'يناسب', 'فعل', '/suːt/', 'Short runs suited his small size.', 'كانت الركضات القصيرة تناسب حجمه الصغير.'),
            V('style', 'أسلوب', 'اسم', '/staɪl/', 'You copied Rami\'s style, but your legs are different.', 'قلّدت أسلوب رامي، لكن ساقيك مختلفتان.')
          ],
          grammar: [
            G('الشرط الثالث', 'Third Conditional', [
              'التكوين: If + had + التصريف الثالث، would have + التصريف الثالث: If you had trained like yourself, you would have run a better race. / If I had studied harder, I would have passed.',
              'الاستخدام: موقف خيالي أو مستحيل في الماضي، والندم: If I had not copied him, I could have found my own way. / Had I known, I would have raised my hand.',
              'بدائل النتيجة: could have / might have + p.p.: If we had left earlier, we might not have missed the train. ولا نستخدم would have بعد if: (خطأ) If I would have trained → If I had trained.'
            ], [
              E('If he had listened to the coach, he would have won.', 'لو استمع إلى المدرّب، لفاز.', 'موقف خيالي في الماضي'),
              E('If I had seen you, I would have said hello.', 'لو رأيتك، لسلّمت عليك.', 'النتيجة المتخيلة')
            ])
          ],
          mistakes: [
            M('If I would have trained like myself, I would have run faster.', 'If I had trained like myself, I would have run faster.', 'لا نستخدم would have بعد if.'),
            M('If I had not copied him, I had found my way.', 'If I had not copied him, I could have found my way.', 'النتيجة: would/could/might have + التصريف الثالث.'),
            M('If she would studied, she would passed.', 'If she had studied, she would have passed.', 'if + had + p.p.، والنتيجة would have + p.p.'),
            M('I would have won if I trained harder.', 'I would have won if I had trained harder.', 'الشرط في الماضي: had + التصريف الثالث.')
          ],
          dialogues: [
            DLG('يوسف ومدرّبه', 'بعد السباق على العشب.', [
              ['يوسف', 'I copied everything from Rami: his shoes, his food, his training. Why did I finish sixth?', 'قلّدت كل شيء من رامي: حذاءه وطعامه وتدريبه. لماذا حللت سادساً؟'],
              ['المدرّب', 'If you had trained like yourself, you would have run a better race.', 'لو تدرّبت مثل نفسك، لركضت سباقاً أفضل.'],
              ['يوسف', 'So copying him was a mistake?', 'إذن تقليده كان خطأ؟'],
              ['المدرّب', 'Not a mistake, a lesson. If you had not copied him, you could have found your own way earlier.', 'ليس خطأً، بل درساً. لو لم تقلّده، لكنت وجدت طريقتك أبكر.'],
              ['يوسف', 'What would you have done in my place?', 'ماذا كنت ستفعل لو كنت مكاني؟'],
              ['المدرّب', 'I would have studied my own body first. Competition makes you copy. Learning makes you create. Remember that next year.', 'لكنت درست جسدي أنا أولاً. المنافسة تجعلك تقلّد. والتعلم يجعلك تبتكر. تذكّر ذلك العام القادم.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: If I had trained harder, I ____ the race.', ['would have won', 'would win', 'had won', 'will win'], 0, 'الشرط الثالث: would have + التصريف الثالث.'),
            X.mcq('vocabulary', 'ما معنى «champion»؟', ['بطل / حامل اللقب', 'مدرّب', 'مشاهد', 'حكم'],
            0, 'champion = الفائز الأول في مسابقة.'),
            X.fill('grammar', 'أكمل بالفعل (know) في الشرط الثالث:', 'If she ____ the answer, she would have raised her hand.', 'had known', 'had + التصريف الثالث في جملة الشرط.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['If', 'you', 'had', 'asked', 'me,', 'I', 'would', 'have', 'told', 'you.'],
              'If + had + p.p., would have + p.p.'),
            X.translate('ترجم إلى الإنجليزية: «لو لم أقلّده، لكنت وجدت طريقتي.»', 'If I had not copied him, I could have found my own way.', 'if + had not + p.p.، could have + التصريف الثالث.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'If you had trained like yourself, you would have run a better race, because competition makes you copy but learning makes you create.', ['لو تدرّبت مثل نفسك لركضت سباقاً أفضل، لأن المنافسة تجعلك تقلّد لكن التعلم يجعلك تبتكر', 'إذا تدرّبت مثل رامي في العام القادم فستفوز بالسباق', 'خسرت السباق لأنك لم تقلّد رامي بشكل كافٍ', 'المنافسة تجعلك تبتكر والتعلم يجعلك تقلّد'], 0, 'would have run = النتيجة المتخيلة، competition makes you copy = السبب.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'If she would studied, she would passed.', 'If she had studied, she would have passed.', 'if + had + p.p.، والنتيجة would have + p.p.'),
            X.writing('اكتب ثلاث جمل عن قرارات في ماضيك تتمنى تغييرها مستخدماً الشرط الثالث.', 14, ['if', 'would'], 'If I had started learning English earlier, I would have read more books. If I had slept before the exam, I would have remembered more answers. If I had not copied my friend\'s study plan, I might have found my own way.', 'if + had + p.p.، would/could/might have + p.p.'),
            X.speaking('انطق الجملة موضحاً الندم:', 'If I had not copied him, I could have found my own way, and if I had listened to my coach, I would have won.', 'أبرز had not copied و could have found، ثم had listened و would have won.')
          ],
          homework: 'اكتب خمس جمل عن أخطاء تعلمت منها مستخدماً الشرط الثالث. ثم شاهد القصة الثالثة في B2 عند 71:05:12.'
        }),

        L('اللعبة التي لم يردها أحد: الشرط المختلط', 'The Toy Nobody Wanted: Mixed Conditionals', {
          story: { n: 4, t: 257500, titleEn: 'The Toy Nobody Wanted', titleAr: 'اللعبة التي لم يردها أحد', book: 'The Innovator\'s Dilemma', rule: 'Mixed Conditionals' },
          objectives: [
            'تكوين الشرط المختلط: إذا كان الشرط في الماضي والنتيجة في الحاضر.',
            'تكوين الشرط المختلط: إذا كان الشرط في الحاضر والنتيجة في الماضي.',
            'تحديد زمن الشرط وزمن النتيجة في كل جملة.',
            'التعبير عن الندم وتحليل قرارات ماضية بنتائجها الحالية.'
          ],
          sections: [
            S('الشرط المختلط: شرط من زمن ونتيجة من زمن آخر', [
              'الشرط المختلط (Mixed Conditional) يجمع زمنين: شرطاً في الماضي ونتيجة في الحاضر (أو العكس). النوع الأول: If + had + التصريف الثالث (الماضي)، would + مصدر (الحاضر): If we had invested in the new technology, we would be the leaders now. = لو استثمرنا في التقنية الجديدة، لكنا القادة الآن.',
              'النوع الثاني: If + الماضي البسيط (الحاضر)، would have + التصريف الثالث (الماضي): If she were here, she would have solved the problem. = لو كانت هنا، لكانت حلّت المشكلة (لكنها لم تكن هنا ذلك الوقت). / If I were you, I would have said no.',
              'كيف تختار؟ اسأل نفسك: هل الشرط شيء حدث (أو لم يحدث) في الماضي؟ أم شيء صحيح في الحاضر؟ ثم حدد زمن النتيجة من المعنى: now, today → الحاضر؛ yesterday, last year → الماضي.',
              'أخطاء شائعة: (خطأ) If we had invested, we would have be leaders now → we would be leaders now. (خطأ) If I were you, I would said no → I would have said no. (خطأ) If she had known, she would be came → she would have come.'
            ]),
            S('قصة قصيرة: اللعبة التي لم يردها أحد', [
              'Tamer owned a small toy company. For thirty years, his wooden train had been a favorite of children and parents. One day, a young engineer named Dina came to his office. She held a small electronic toy that could talk and light up. \"Children will love it,\" she said. Tamer asked his best customers. \"We want the wooden train,\" they all said. So he said no to Dina and gave her no budget. Ten years passed. Electronic toys dominated the market, and Tamer\'s wooden trains sat on shelves. The company was struggling. One evening, Dina visited him again. She still worked in electronics. \"If we had listened to you ten years ago, we would be the leaders now,\" Tamer said slowly. \"And if I had not been so attached to the train, I would have tried your toy.\" Dina nodded. \"The customers told you what they loved, not what they would love. If you are still open, we can start now.\" Tamer looked at his old train and at her small toy. \"If I were ten years younger, I would have said yes immediately. But I am not, so I will say yes slowly.\" They began with one small electronic train that could also be wooden.',
              'كان طامر يملك شركة ألعاب صغيرة. ثلاثين عاماً، كان قطاره الخشبي مفضلاً عند الأطفال والآباء. في أحد الأيام، جاءت مهندسة شابة اسمها دينا إلى مكتبه. كانت تحمل لعبة إلكترونية صغيرة تستطيع الكلام والإضاءة. قالت: «سيحبها الأطفال». سأل طامر أفضل زبائنه. قال الجميع: «نريد القطار الخشبي». فقال لدينا لا، ولم يمنحها ميزانية. مرّت عشر سنوات. هيمنت الألعاب الإلكترونية على السوق، وبقيت قطارات طامر الخشبية على الأرفف. كانت الشركة تعاني. في مساء أحد الأيام، زارته دينا مرة أخرى. كانت ما زالت تعمل في الإلكترونيات. قال طامر ببطء: «لو استمعنا إليك قبل عشر سنوات، لكنا القادة الآن. ولو لم أكن متعلقاً بالقطار بهذا الشكل، لكنت جرّبت لعبتك». أومات دينا برأسها: «أخبرك الزبائن بما أحبوه، لا بما سيحبونه. إن كنت ما زلت منفتحاً، يمكننا البدء الآن». نظر طامر إلى قطاره القديم وإلى لعبتها الصغيرة. قال: «لو كنت أصغر بعشر سنوات، لكنت قلت نعم فوراً. لكنني لست كذلك، لذلك سأقول نعم ببطء». بدآ بقطار إلكتروني صغير يمكن أن يكون خشبياً أيضاً.',
              'لاحظ: If we had listened..., we would be the leaders now (شرط في الماضي → نتيجة في الحاضر)، If I had not been so attached..., I would have tried (ماضٍ → ماضٍ)، If you are still open, we can start now (شرط حاضر → نتيجة حاضرة)، If I were ten years younger, I would have said yes immediately (شرط حاضر → نتيجة ماضية).',
            ])
          ],
          examples: [
            E('If we had invested in the new technology, we would be the leaders now.', 'لو استثمرنا في التقنية الجديدة، لكنا القادة الآن.', 'شرط ماضٍ → نتيجة حاضرة'),
            E('If she were here, she would have solved the problem.', 'لو كانت هنا، لكانت حلّت المشكلة.', 'شرط حاضر → نتيجة ماضية'),
            E('If I were you, I would have said no.', 'لو كنت مكانك، لكنت قلت لا.', 'شرط حاضر → نتيجة ماضية'),
            E('If he had not been so attached to the train, he would have tried the new toy.', 'لو لم يكن متعلقاً بالقطار، لجرّب اللعبة الجديدة.', 'شرط ماضٍ → نتيجة ماضية'),
            E('If you are still open, we can start now.', 'إن كنت ما زلت منفتحاً، يمكننا البدء الآن.', 'شرط حاضر → نتيجة حاضرة')
          ],
          pron: [
            P('customer', '/ˈkʌstəmər/', 'كَستَ-مَر', 'النبر على الأول'),
            P('engineer', '/ˌendʒɪˈnɪr/', 'إن-جِ-نير', 'النبر على الأخير'),
            P('wooden', '/ˈwʊdn/', 'وودِن', 'النبر على الأول'),
            P('electronic', '/ɪˌlekˈtrɑːnɪk/', 'إ-لِك-ترا-نِك', 'النبر على الثالث'),
            P('dominate', '/ˈdɑːmɪneɪt/', 'دا-مِ-نَيت', 'النبر على الأول'),
            P('attached', '/əˈtætʃt/', 'أَ-تاتشت', 'النبر على الثاني')
          ],
          vocab: [
            V('customer', 'زبون', 'اسم', '/ˈkʌstəmər/', 'Tamer asked his best customers about the new toy.', 'سأل طامر أفضل زبائنه عن اللعبة الجديدة.'),
            V('engineer', 'مهندس / مهندسة', 'اسم', '/ˌendʒɪˈnɪr/', 'A young engineer named Dina came to his office.', 'جاءت مهندسة شابة اسمها دينا إلى مكتبه.'),
            V('wooden', 'خشبي', 'صفة', '/ˈwʊdn/', 'For thirty years, his wooden train had been a favorite.', 'ثلاثين عاماً، كان قطاره الخشبي مفضلاً.'),
            V('electronic', 'إلكتروني', 'صفة', '/ɪˌlekˈtrɑːnɪk/', 'Dina held a small electronic toy that could talk.', 'كانت دينا تحمل لعبة إلكترونية صغيرة تستطيع الكلام.'),
            V('dominate', 'يهيمن على', 'فعل', '/ˈdɑːmɪneɪt/', 'Electronic toys dominated the market ten years later.', 'هيمنت الألعاب الإلكترونية على السوق بعد عشر سنوات.'),
            V('struggle', 'يعاني / يناضل', 'فعل', '/ˈstrʌɡl/', 'The company was struggling to sell its old trains.', 'كانت الشركة تعاني لبيع قطاراتها القديمة.'),
            V('propose', 'يقترح', 'فعل', '/prəˈpoʊz/', 'Dina proposed a toy that could talk and light up.', 'اقترحت دينا لعبة تستطيع الكلام والإضاءة.'),
            V('invest', 'يستثمر', 'فعل', '/ɪnˈvest/', 'If we had invested in electronics, we would be leaders now.', 'لو استثمرنا في الإلكترونيات، لكنا القادة الآن.')
          ],
          grammar: [
            G('الشرط المختلط', 'Mixed Conditionals', [
              'شرط في الماضي → نتيجة في الحاضر: If + had + p.p.، would + مصدر: If we had invested ten years ago, we would be the leaders now. / If I had slept well, I would not be tired today.',
              'شرط في الحاضر → نتيجة في الماضي: If + ماضٍ بسيط، would have + p.p.: If she were here, she would have solved the problem. / If I were you, I would have said no.',
              'حدد زمن كل جزء: now / today = حاضر، yesterday / ten years ago = ماضٍ. ولا تخلط الصيغ: (خطأ) If I were you, I would said no → I would have said no.'
            ], [
              E('If I had known you were sick, I would be with you now.', 'لو عرفت أنك مريض، لكنت معك الآن.', 'ماضٍ → حاضر'),
              E('If he spoke English, he would have got the job.', 'لو كان يتحدث الإنجليزية، لحصل على الوظيفة.', 'حاضر → ماضٍ')
            ])
          ],
          mistakes: [
            M('If we had invested, we would have be leaders now.', 'If we had invested, we would be leaders now.', 'النتيجة في الحاضر: would + مصدر.'),
            M('If I were you, I would said no.', 'If I were you, I would have said no.', 'النتيجة في الماضي: would have + التصريف الثالث.'),
            M('If she had known, she would be came.', 'If she had known, she would have come.', 'النتيجة الماضية: would have + التصريف الثالث.'),
            M('If he speaks English, he would have got the job.', 'If he spoke English, he would have got the job.', 'الشرط الحاضر: الماضي البسيط spoke.')
          ],
          dialogues: [
            DLG('طامر ودينا', 'بعد عشر سنوات من رفض اللعبة الإلكترونية.', [
              ['طامر', 'If we had listened to you ten years ago, we would be the leaders now.', 'لو استمعنا إليك قبل عشر سنوات، لكنا القادة الآن.'],
              ['دينا', 'The customers told you what they loved, not what they would love. It happens to every company.', 'أخبرك الزبائن بما أحبوه، لا بما سيحبونه. يحدث هذا لكل شركة.'],
              ['طامر', 'And if I had not been so attached to the wooden train, I would have tried your toy.', 'ولو لم أكن متعلقاً بالقطار الخشبي، لجرّبت لعبتك.'],
              ['دينا', 'Would you really?', 'هل كنت ستفعل حقاً؟'],
              ['طامر', 'If I were ten years younger, I would have said yes immediately. But I am not, so let us say yes slowly now.', 'لو كنت أصغر بعشر سنوات، لكنت قلت نعم فوراً. لكنني لست كذلك، فلنقل نعم ببطء الآن.'],
              ['دينا', 'That is enough for me. We will start with one small electronic train that can also be wooden.', 'هذا يكفيني. سنبدأ بقطار إلكتروني صغير يمكن أن يكون خشبياً أيضاً.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: If we had invested ten years ago, we ____ the leaders now.', ['would be', 'would have been', 'will be', 'were'], 0, 'شرط ماضٍ → نتيجة حاضرة: would + مصدر.'),
            X.mcq('vocabulary', 'ما معنى «dominate»؟', ['يهيمن على', 'يخسر', 'ينسحب من', 'يصنع يدوياً'], 0, 'dominate = يسيطر على أو يتفوق في.'),
            X.fill('grammar', 'أكمل بالفعل (be) في الشرط الحاضر:', 'If she ____ here, she would have solved the problem.', 'were', 'شرط حاضر بـ were، والنتيجة في الماضي.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['If', 'I', 'were', 'you,', 'I', 'would', 'have', 'said', 'no.'], 'شرط حاضر → نتيجة ماضية.'),
            X.translate('ترجم إلى الإنجليزية: «لو استمعنا إليه قبل عشر سنوات، لكنا القادة الآن.»', 'If we had listened to him ten years ago, we would be the leaders now.', 'شرط ماضٍ → نتيجة حاضرة.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'If the company had invested in electronics ten years ago, it would be the leader now, but the customers had asked for the old wooden train.', ['لو استثمرت الشركة في الإلكترونيات قبل عشر سنوات لهيمنت الآن، لكن الزبائن كانوا قد طلبوا القطار الخشبي القديم', 'الشركة استثمرت في الإلكترونيات لذلك هي القائدة الآن لأن الزبائن طلبوا اللعبة الجديدة', 'لو هيمنت الشركة الآن لاستثمرت في الإلكترونيات قبل عشر سنوات دون أن يسأل أحد الزبائن', 'الزبائن طلبوا اللعبة الإلكترونية لكن الشركة صنعت القطار الخشبي وربحت'], 0, 'had invested → would be = شرط ماضٍ ونتيجة حاضرة.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'If I were you, I would said no.', 'If I were you, I would have said no.', 'النتيجة في الماضي: would have + التصريف الثالث.'),
            X.writing('اكتب ثلاث جمل عن قرارات ماضية وأثرها الآن مستخدماً الشرط المختلط.', 14, ['if', 'would'], 'If I had practised English every day last year, I would be more confident now. If I were less shy, I would have joined the school club. If my family had moved to the city, I would have a different life today.', 'شرط ماضٍ → حاضر، أو شرط حاضر → ماضٍ.'),
            X.speaking('انطق الجملة موضحاً زمني الشرط والنتيجة:', 'If we had listened to her ten years ago, we would be the leaders now, and if I were younger, I would have tried it immediately.', 'أبرز had listened ثم would be، و were ثم would have tried.')
          ],
          homework: 'اكتب خمس جمل عن قرارات في الماضي ونتائجها الآن مستخدماً الشرط المختلط. ثم شاهد القصة الرابعة في B2 عند 71:31:40.'
        }),

        L('الشيفرة قرب القلب: unless / as long as / provided that', 'The Code Next to the Heart: unless / as long as / provided that', {
          story: { n: 5, t: 259087, titleEn: 'The Code Next to the Heart', titleAr: 'الشيفرة قرب القلب', book: 'Atomic Habits', rule: 'unless, as long as, provided that' },
          objectives: [
            'استخدام unless بمعنى «إذا لم» وتجنب النفي المزدوج معها.',
            'استخدام as long as و provided that بمعنى «بشرط أن / طالما».',
            'التمييز بين إذا لم (unless) و if not في السياق الصحيح.',
            'صياغة قواعد وشروط شخصية واضحة لعادات جديدة.'
          ],
          sections: [
            S('unless / as long as / provided that: بشرط أن', [
              'unless = if not «إلا إذا / إذا لم»: You cannot build a habit unless you make it easy. = لا يمكنك بناء عادة إن لم تجعلها سهلة. / Unless it rains, we will run outside. = إلا إذا أمطرت، سنركض في الخارج. وتأتي بعدها جملة مثبتة دائماً.',
              'as long as = «طالما / بشرط أن»، وهي شائعة في الكلام اليومي: You will improve as long as you practise every day. = ستتحسن طالما تتدرب كل يوم. / I will help you as long as you ask.',
              'provided that = «بشرط أن»، وهي أكثر رسمية من as long as (ومثلها providing): You can take a rest day provided that you never rest twice in a row. = يمكنك أخذ يوم راحة بشرط ألا ترتاح يومين متتاليين. / The plan works provided that everyone follows it.',
              'لا نستخدم not بعد unless لأنها تحمل النفي: (خطأ) unless you don\'t practise → unless you practise. ولا نستخدم will بعد as long as / provided that في الشرط: (خطأ) as long as you will practise → as long as you practise. (خطأ) unless it will rain → unless it rains.'
            ]),
            S('قصة قصيرة: الشيفرة قرب القلب', [
              'Farah wanted to become a runner, but she stopped after two weeks every year. \"You cannot build a habit unless you make it easy,\" her coach said. So Farah put her running shoes next to the door, near her keys. \"You will keep it as long as you start with ten minutes,\" the coach added. \"Ten minutes is not a race; it is a door.\" Farah also made two simple rules. She could take a rest day provided that she never rested twice in a row. And she could skip a day unless it was Monday, her first day. At first, she ran for ten minutes and felt silly. But after a month, she ran for twenty. After six months, she ran for an hour. One morning, her friend asked, \"How do you keep running unless you have a race to run for?\" Farah laughed. \"I do not need a race. I run as long as my shoes are by the door.\" A year later, she finished her first half marathon. \"I did not need perfect motivation,\" she said. \"I needed simple rules, and they worked provided that I never broke two in a row.\"',
              'أرادت فرح أن تصبح عدّاءة، لكنها كانت تتوقف بعد أسبوعين كل عام. قال مدرّبها: «لا يمكنك بناء عادة إن لم تجعلها سهلة». فوضعت فرح حذاء الركض قرب الباب، بجانب مفاتيحها. أضاف المدرّب: «ستستمرين طالما تبدأين بعشر دقائق. العشر دقائق ليست سباقاً؛ إنها باب». وضعت فرح أيضاً قاعدتين بسيطتين. كان بإمكانها أخذ يوم راحة بشرط ألا ترتاح يومين متتاليين. وكان بإمكانها تفويت يوم إلا إذا كان الاثنين، أول أيامها. في البداية، ركضت عشر دقائق وشعرت بالغرابة. لكن بعد شهر، ركضت عشرين دقيقة. بعد ستة أشهر، ركضت ساعة. في صباح أحد الأيام، سألها صديقها: «كيف تستمرين في الركض إن لم يكن لديك سباق تركضين من أجله؟» ضحكت فرح: «لست بحاجة إلى سباق. أركض طالما حذائي قرب الباب». بعد عام، أنهت أول نصف ماراثون لها. قالت: «لم أحتج إلى دافع مثالي. احتجت إلى قواعد بسيطة، وقد نجحت بشرط ألا أكسر قاعدتين متتاليتين».',
              'لاحظ: unless you make it easy (إلا إذا)، as long as you start (طالما)، provided that she never rested twice (بشرط أن)، unless it was Monday (إلا إذا)، as long as my shoes are by the door، provided that I never broke two in a row — كلها شروط بلا will وبلا not بعد unless.',
            ])
          ],
          examples: [
            E('You cannot build a habit unless you make it easy.', 'لا يمكنك بناء عادة إن لم تجعلها سهلة.', 'unless = if not'),
            E('You will improve as long as you practise every day.', 'ستتحسن طالما تتدرب كل يوم.', 'as long as = بشرط أن / طالما'),
            E('You can rest provided that you never rest twice in a row.', 'يمكنك أن ترتاح بشرط ألا ترتاح يومين متتاليين.', 'provided that = بشرط أن'),
            E('Unless it rains, we will run outside.', 'إلا إذا أمطرت، سنركض في الخارج.', 'unless + مضارع، والنتيجة will'),
            E('I will help you as long as you ask.', 'سأساعدك طالما تسأل.', 'as long as في الكلام اليومي')
          ],
          pron: [
            P('habit', '/ˈhæbɪt/', 'ها-بِت', 'النبر على الأول'),
            P('motivation', '/ˌmoʊtɪˈveɪʃn/', 'مو-تِ-ڤَيْ-شِن', 'النبر على الثالث'),
            P('unless', '/ənˈles/', 'أَن-لِس', 'النبر على الثاني'),
            P('provided', '/prəˈvaɪdɪd/', 'پرَ-ڤاي-دِد', 'النبر على الثاني'),
            P('marathon', '/ˈmærəθɑːn/', 'ما-رَ-ثان', 'النبر على الأول'),
            P('rule', '/ruːl/', 'رول', 'الحركة /uː/ طويلة')
          ],
          vocab: [
            V('habit', 'عادة', 'اسم', '/ˈhæbɪt/', 'You cannot build a habit unless you make it easy.', 'لا يمكنك بناء عادة إن لم تجعلها سهلة.'),
            V('motivation', 'دافع / حافز', 'اسم', '/ˌmoʊtɪˈveɪʃn/', 'I did not need perfect motivation; I needed simple rules.', 'لم أحتج إلى دافع مثالي؛ احتجت إلى قواعد بسيطة.'),
            V('marathon', 'ماراثون', 'اسم', '/ˈmærəθɑːn/', 'A year later, she finished her first half marathon.', 'بعد عام، أنهت أول نصف ماراثون لها.'),
            V('rule', 'قاعدة', 'اسم', '/ruːl/', 'She made two simple rules for running.', 'وضعت قاعدتين بسيطتين للركض.'),
            V('rest', 'يرتاح / راحة', 'فعل / اسم', '/rest/', 'She could take a rest day every week.', 'كان بإمكانها أخذ يوم راحة كل أسبوع.'),
            V('practise', 'يتدرب', 'فعل', '/ˈpræktɪs/', 'You will improve as long as you practise every day.', 'ستتحسن طالما تتدرب كل يوم.'),
            V('improve', 'يتحسن', 'فعل', '/ɪmˈpruːv/', 'Her running improved quickly.', 'تحسّن ركضها بسرعة.'),
            V('condition', 'شرط', 'اسم', '/kənˈdɪʃn/', 'The plan works on one condition: never break two rules in a row.', 'تنجح الخطة بشرط واحد: ألا تكسر قاعدتين متتاليتين.')
          ],
          grammar: [
            G('unless / as long as / provided that', 'unless / as long as / provided that', [
              'unless = if not «إلا إذا / إذا لم»: You cannot build a habit unless you make it easy. / Unless it rains, we will run outside.',
              'as long as = «طالما / بشرط أن»: You will improve as long as you practise every day. / I will help you as long as you ask.',
              'provided that / providing = «بشرط أن» (أكثر رسمية): You can rest provided that you never rest twice in a row. ولا نستخدم not بعد unless ولا will في جملة الشرط: (خطأ) unless you don\'t practise → unless you practise. / (خطأ) unless it will rain → unless it rains.'
            ], [
              E('You can join the club provided that you come every Friday.', 'يمكنك الانضمام إلى النادي بشرط أن تأتي كل جمعة.', 'provided that + مضارع'),
              E('I will not go unless you come with me.', 'لن أذهب إلا إذا أتيت معي.', 'unless = if not')
            ])
          ],
          mistakes: [
            M('Unless you don\'t practise, you will not improve.', 'Unless you practise, you will not improve.', 'unless نافية بذاتها فلا نضيف don\'t.'),
            M('You will improve as long as you will practise.', 'You will improve as long as you practise.', 'لا نستخدم will بعد as long as.'),
            M('You can come provided that you will follow the rules.', 'You can come provided that you follow the rules.', 'provided that + مضارع بلا will.'),
            M('Unless it will rain, we will run outside.', 'Unless it rains, we will run outside.', 'بعد unless نستخدم المضارع البسيط.')
          ],
          dialogues: [
            DLG('فرح ومدرّبها', 'بعد أول شهر من الركض اليومي.', [
              ['المدرّب', 'Farah, you have run for a month. What is your secret?', 'فرح، لقد ركضت شهراً كاملاً. ما سرّك؟'],
              ['فرح', 'I put my shoes by the door. You cannot build a habit unless you make it easy.', 'وضعت حذائي قرب الباب. لا يمكنك بناء عادة إن لم تجعلها سهلة.'],
              ['المدرّب', 'And what is your rule for rest days?', 'وما قاعدتك في أيام الراحة؟'],
              ['فرح', 'I can take a rest day provided that I never rest twice in a row.', 'أستطيع أخذ يوم راحة بشرط ألا أرتاح يومين متتاليين.'],
              ['المدرّب', 'Good. Will you keep running next year?', 'جيد. هل ستستمرين في الركض العام القادم؟'],
              ['فرح', 'I will keep running as long as my shoes are by the door. Simple rules work provided that I respect them.', 'سأستمر طالما حذائي قرب الباب. القواعد البسيطة تنجح بشرط أن أحترمها.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: You cannot build a habit ____ you make it easy.', ['unless', 'if', 'provided', 'as long'], 0, 'unless = إذا لم / إلا إذا.'),
            X.mcq('vocabulary', 'ما معنى «motivation»؟', ['دافع / حافز', 'ماراثون', 'قاعدة', 'راحة'], 0, 'motivation = الرغبة التي تدفعك للفعل.'),
            X.fill('grammar', 'أكمل بالحرف المناسب:', 'You can rest provided ____ you never rest twice in a row.', 'that', 'provided that = بشرط أن.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['You', 'will', 'improve', 'as', 'long', 'as', 'you', 'practise.'], 'as long as + مضارع.'),
            X.translate('ترجم إلى الإنجليزية: «سأساعدك طالما تسأل.»', 'I will help you as long as you ask.', 'as long as + مضارع بلا will.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'You will keep the habit as long as you start with ten minutes, provided that you never break two rules in a row, and you cannot improve unless you practise.', ['ستستمر في العادة طالما تبدأ بعشر دقائق، بشرط ألا تكسر قاعدتين متتاليتين، ولا يمكنك التحسن إن لم تتدرب', 'لن تستمر في العادة إن بدأت بعشر دقائق، لكن يمكنك التحسن دون تدريب', 'يمكنك كسر قاعدتين متتاليتين إن تدربت عشر دقائق فقط', 'العادة تنجح إذا بدأت بماراثون كامل ونسيت القواعد'], 0, 'as long as = طالما، provided that = بشرط أن، unless = إذا لم.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'Unless you don\'t practise, you will not improve.', 'Unless you practise, you will not improve.', 'unless نافية بذاتها.'),
            X.writing('اكتب ثلاث قواعد شخصية لعادة تريد بناءها مستخدماً unless و as long as و provided that.', 14, ['unless', 'provided'], 'I will study English for twenty minutes every day. I can skip a day provided that I study twice the next day. I will not improve unless I speak out loud, and I will keep going as long as I review my words.', 'unless = إذا لم، as long as = طالما، provided that = بشرط أن.'),
            X.speaking('انطق الجملة موضحاً الشروط:', 'I will keep running as long as my shoes are by the door, provided that I never rest twice in a row, and I will not improve unless I practise.', 'أبرز as long as ثم provided that ثم unless.')
          ],
          homework: 'اكتب خمس قواعد لعادة تريد تعلمها مستخدماً unless و as long as و provided that. ثم شاهد القصة الخامسة في B2 عند 71:58:07.'
        })
      ]
    },
    /* ================= b2-t2: الدورة الثانية — القصص 6–10 ================= */
    {
      id: 'b2-t2', slug: 'b2-cycle-2-wishes-regrets-deduction-passive', icon: 'rotate', color: '#B45309',
      ar: 'الدورة الثانية: الأمنيات والافتراضات والمجهول', en: 'Cycle 2: Wishes, Regrets, Assumptions & the Passive',
      desc: 'القصص 6–10 من الفيديو: متجر الدراجات، المتجر الذي كان مخطئاً، النجمة في المرآة، العالم الذي راقب، الغلاية القديمة — مع wish / if only، و should have / could have / might have، و must have / can\'t have، والمبني للمجهول المستمر والتام، والمبني للمجهول غير الشخصي.',
      lessons: [
        L('متجر الدراجات: wish / if only', 'The Bicycle Shop: wish / if only', {
          story: { n: 6, t: 261873, titleEn: 'The Bicycle Shop', titleAr: 'متجر الدراجات', book: 'The Everything Store', rule: 'wish / if only' },
          objectives: [
            'استخدام wish + الماضي البسيط للتعبير عن التمني أو الندم على وضع في الحاضر.',
            'استخدام wish + had + التصريف الثالث للندم على الماضي.',
            'استخدام if only للتأكيد بدل wish.',
            'استخدام wish + could و wish + were، وتجنب المضارع و will بعد wish.'
          ],
          sections: [
            S('wish / if only: أتمنى لو...', [
              'wish + الماضي البسيط تعبّر عن أمنية في الحاضر ليس كما نريد: I wish I had more customers. = أتمنى لو كان لديّ زبائن أكثر (وليس لديّ). / I wish I knew how to sell online. / She wishes she were patient.',
              'wish + had + التصريف الثالث تعبّر عن الندم على الماضي: I wish I had started ten years earlier. = أتمنى لو كنت بدأت قبل عشر سنوات (لكنني لم أبدأ). / He wishes he had listened to his daughter.',
              'if only = wish لكنها أقوى وأكثر عاطفة: If only I could sell bicycles to other cities! = ليتني أستطيع بيع الدراجات لمدن أخرى! / If only I had asked for help earlier. وتأتي في بداية الجملة غالباً.',
              'wish + could + مصدر (للأمنية في القدرة): I wish I could use a computer. ومع be نستخدم were رسمياً: I wish I were young again. ولا نستخدم المضارع أو will أو can: (خطأ) I wish I have more customers → I wish I had more customers. (خطأ) I wish I can sell → I wish I could sell. (خطأ) I wish I will start now → I wish I had started now.'
            ]),
            S('قصة قصيرة: متجر الدراجات', [
              'For twenty years, Yousef sold bicycles in the same small shop. In winter, few people came. \"I wish I had more customers,\" he said every evening. \"If only I could sell bicycles to people in other cities.\" His daughter, Huda, worked at an online company. One day she said, \"You can. Many people buy bicycles on the internet.\" Yousef laughed. \"I wish I were young and knew computers.\" Huda put a laptop on the counter. \"You do not need to be young. You need to be patient.\" They took photos of every bicycle and wrote honest descriptions. At first, nobody ordered anything. Yousef wished he had started ten years earlier. \"If only I had listened to my daughter in 2010,\" he said. But Huda smiled: \"If you had started ten years ago, you would not have the shop you love today. Start now.\" Slowly, orders arrived. A teacher in another city bought a red bicycle. A father ordered a small bike for his son. A year later, half of Yousef\'s sales were online. \"I still wish I had more time,\" he said, \"but I no longer wish for customers. They find me now.\"',
              'عشرين عاماً، كان يوسف يبيع الدراجات في المتجر الصغير نفسه. في الشتاء، كان قليلون يأتون. كان يقول كل مساء: «أتمنى لو كان لديّ زبائن أكثر. ليتني أستطيع بيع الدراجات لأناس في مدن أخرى». كانت ابنته هدى تعمل في شركة إنترنت. قالت في أحد الأيام: «يمكنك ذلك. كثير من الناس يشترون الدراجات عبر الإنترنت». ضحك يوسف: «أتمنى لو كنت شاباً وأعرف الحواسيب». وضعت هدى حاسوباً محمولاً على المنضدة: «لا تحتاج أن تكون شاباً. تحتاج أن تكون صبوراً». التقطوا صوراً لكل دراجة وكتبوا أوصافاً صادقة. في البداية، لم يطلب أحد شيئاً. تمنى يوسف لو أنه بدأ قبل عشر سنوات. قال: «ليتني استمعت إلى ابنتي في 2010». لكن هدى ابتسمت: «لو بدأت قبل عشر سنوات، لما كان لديك المتجر الذي تحبه اليوم. ابدأ الآن». ببطء، وصلت الطلبات. اشترت معلمة في مدينة أخرى دراجة حمراء. وطلب أب دراجة صغيرة لابنه. بعد عام، كان نصف مبيعات يوسف عبر الإنترنت. قال: «ما زلت أتمنى لو كان لديّ وقت أكثر، لكنني لم أعد أتمنى زبائن. إنهم يجدونني الآن».',
              'لاحظ: I wish I had more customers / wish I knew / wish I were young / wish I had more time (wish + ماضٍ بسيط)، If only I could sell (if only + could)، wished he had started / If only I had listened (wish + had + التصريف الثالث = ندم على الماضي)، no longer wish for customers.',
            ])
          ],
          examples: [
            E('I wish I had more customers.', 'أتمنى لو كان لديّ زبائن أكثر.', 'wish + ماضٍ بسيط'),
            E('If only I could sell bicycles to other cities.', 'ليتني أستطيع بيع الدراجات لمدن أخرى.', 'if only + could'),
            E('I wish I were young and knew computers.', 'أتمنى لو كنت شاباً وأعرف الحواسيب.', 'wish + were'),
            E('I wish I had started ten years earlier.', 'أتمنى لو كنت بدأت قبل عشر سنوات.', 'ندم على الماضي: wish + had + p.p.'),
            E('If only I had asked for help earlier.', 'ليتني طلبت المساعدة أبكر.', 'if only + had + p.p.')
          ],
          pron: [
            P('bicycle', '/ˈbaɪsɪkl/', 'باي-سِ-كِل', 'النبر على الأول'),
            P('customer', '/ˈkʌstəmər/', 'كَستَ-مَر', 'النبر على الأول'),
            P('online', '/ˌɑːnˈlaɪn/', 'آن-لاين', 'النبر على الثاني'),
            P('patient', '/ˈpeɪʃnt/', 'پَيْ-شِنت', 'النبر على الأول'),
            P('order', '/ˈɔːrdər/', 'أور-دَر', 'النبر على الأول'),
            P('description', '/dɪˈskrɪpʃn/', 'دِ-سكرِپ-شِن', 'النبر على الثاني')
          ],
          vocab: [
            V('bicycle', 'دراجة هوائية', 'اسم', '/ˈbaɪsɪkl/', 'Yousef sold bicycles in a small shop for twenty years.', 'باع يوسف الدراجات في متجر صغير عشرين عاماً.'),
            V('customer', 'زبون', 'اسم', '/ˈkʌstəmər/', 'I wish I had more customers in winter.', 'أتمنى لو كان لديّ زبائن أكثر في الشتاء.'),
            V('online', 'عبر الإنترنت', 'صفة / ظرف', '/ˌɑːnˈlaɪn/', 'A year later, half of his sales were online.', 'بعد عام، كان نصف مبيعاته عبر الإنترنت.'),
            V('patient', 'صبور', 'صفة', '/ˈpeɪʃnt/', 'You do not need to be young; you need to be patient.', 'لا تحتاج أن تكون شاباً؛ تحتاج أن تكون صبوراً.'),
            V('order', 'يطلب / طلب', 'فعل / اسم', '/ˈɔːrdər/', 'A father ordered a small bike for his son.', 'طلب أب دراجة صغيرة لابنه.'),
            V('description', 'وصف', 'اسم', '/dɪˈskrɪpʃn/', 'They wrote honest descriptions of every bicycle.', 'كتبوا أوصافاً صادقة لكل دراجة.'),
            V('sales', 'مبيعات', 'اسم (جمع)', '/seɪlz/', 'Half of his sales were online.', 'كان نصف مبيعاته عبر الإنترنت.'),
            V('shop', 'متجر', 'اسم', '/ʃɑːp/', 'He kept the shop he loved.', 'احتفظ بالمتجر الذي أحبه.')
          ],
          grammar: [
            G('wish / if only', 'wish / if only', [
              'التمني في الحاضر: wish + الماضي البسيط: I wish I had more customers. / I wish I knew how to sell online. / I wish I were patient. (مع be نستخدم were رسمياً).',
              'الندم على الماضي: wish + had + التصريف الثالث: I wish I had started ten years earlier. / He wishes he had listened to her.',
              'if only = wish لكن أقوى: If only I could sell to other cities! / If only I had asked for help earlier. و wish + could للقدرة. ولا نستخدم المضارع أو will أو can بعد wish: (خطأ) I wish I have more time → I wish I had more time.'
            ], [
              E('I wish I spoke French.', 'أتمنى لو كنت أتحدث الفرنسية.', 'wish + ماضٍ بسيط'),
              E('If only we had left earlier!', 'ليتنا غادرنا أبكر!', 'if only + had + p.p.')
            ])
          ],
          mistakes: [
            M('I wish I have more customers.', 'I wish I had more customers.', 'بعد wish نستخدم الماضي البسيط للتمني في الحاضر.'),
            M('I wish I can sell online.', 'I wish I could sell online.', 'بعد wish نستخدم could لا can.'),
            M('If only I listened to her ten years ago.', 'If only I had listened to her ten years ago.', 'الندم على الماضي: had + التصريف الثالث.'),
            M('I wish I had more time yesterday.', 'I wish I had had more time yesterday.', 'الندم على الماضي يحتاج had + had (التصريف الثالث من have).')
          ],
          dialogues: [
            DLG('يوسف وهدى', 'في المتجر أمام الحاسوب المحمول.', [
              ['يوسف', 'I wish I had more customers, Huda. In winter, nobody comes.', 'أتمنى لو كان لديّ زبائن أكثر يا هدى. في الشتاء لا يأتي أحد.'],
              ['هدى', 'You can reach people in other cities, Dad. Many people buy bicycles online.', 'يمكنك الوصول إلى الناس في مدن أخرى يا أبي. كثيرون يشترون الدراجات عبر الإنترنت.'],
              ['يوسف', 'I wish I were young and knew computers.', 'أتمنى لو كنت شاباً وأعرف الحواسيب.'],
              ['هدى', 'You do not need to be young. You need to be patient. Let us take photos and write honest descriptions.', 'لا تحتاج أن تكون شاباً. تحتاج أن تكون صبوراً. لنلتقط الصور ونكتب أوصافاً صادقة.'],
              ['يوسف', 'If only I had started ten years ago!', 'ليتني بدأت قبل عشر سنوات!'],
              ['هدى', 'If you had started ten years ago, you would not have this shop. Start now, and they will find you.', 'لو بدأت قبل عشر سنوات، لما كان لديك هذا المتجر. ابدأ الآن، وسيجدونك.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: I wish I ____ more customers in winter.', ['had', 'have', 'will have', 'am having'], 0, 'wish + ماضٍ بسيط للتمني في الحاضر.'),
            X.mcq('vocabulary', 'ما معنى «customer»؟', ['زبون', 'دراجة', 'متجر', 'وصف'], 0, 'customer = شخص يشتري من متجر أو خدمة.'),
            X.fill('grammar', 'أكمل بالفعل (can) بالشكل الصحيح بعد wish:', 'I wish I ____ sell bicycles to other cities.', 'could', 'بعد wish نستخدم could لا can.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['I', 'wish', 'I', 'had', 'started', 'earlier.'], 'wish + had + التصريف الثالث.'),
            X.translate('ترجم إلى الإنجليزية: «أتمنى لو كان لديّ وقت أكثر.»', 'I wish I had more time.', 'wish + ماضٍ بسيط.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Yousef wished he had more customers, but after his daughter showed him online selling, half of his sales were online a year later.', ['تمنى يوسف لو كان لديه زبائن أكثر، لكن بعد أن أرته ابنته البيع عبر الإنترنت، أصبح نصف مبيعاته عبر الإنترنت بعد عام', 'كان يوسف يبيع دراجات عبر الإنترنت فعلاً، لكنه تمنى لو كان لديه متجر حقيقي', 'ابنة يوسف نصحت أباه بإغلاق المتجر لأنه لم يكن هناك زبائن أبداً', 'يوسف أغلق متجره وبدأ يعمل في شركة إنترنت مع ابنته'], 0, 'wished he had = تمنٍّ في الماضي، were online = بعد التغيير.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'I wish I can sell online.', 'I wish I could sell online.', 'بعد wish نستخدم could.'),
            X.writing('اكتب ثلاث جمل عن أشياء تتمناها الآن مستخدماً wish و if only.', 12, ['wish', 'only'], 'I wish I had a bigger room. If only I could travel every year! I wish I were taller, but I am happy with my height.', 'wish + ماضٍ بسيط، if only + could.'),
            X.speaking('انطق الجملة موضحاً التمني:', 'I wish I had more customers, and if only I had started ten years earlier!', 'أبرز had في الأولى و had started في الثانية.')
          ],
          homework: 'اكتب خمس جمل عن أمنياتك وندمك مستخدماً wish و if only مع الماضي البسيط والماضي التام. ثم شاهد القصة السادسة في B2 عند 72:44:33.'
        }),

        L('المتجر الذي كان مخطئاً: should have / could have / might have', 'The Store That Was Wrong: should have, could have, might have', {
          story: { n: 7, t: 263360, titleEn: 'The Store That Was Wrong', titleAr: 'المتجر الذي كان مخطئاً', book: 'Steve Jobs', rule: 'should have, could have, might have' },
          objectives: [
            'استخدام should have + التصريف الثالث للنقد والندم على فعل لم يُفعل أو فُعل خطأً.',
            'استخدام could have + التصريف الثالث للاحتمال الذي كان ممكناً في الماضي ولم يحدث.',
            'استخدام might have + التصريف الثالث للاحتمال الضعيف في الماضي.',
            'التمييز بين هذه الصيغ وبين should / could / might في الحاضر.'
          ],
          sections: [
            S('كان ينبغي / كان يمكن / ربما كان: أفعال ناقصة + have', [
              'should have + التصريف الثالث = كان ينبغي أن (نقد أو ندم على ما لم يُفعل): We should have listened to Sami. = كان ينبغي أن نستمع إلى سامي. / I should have asked more questions. والنفي shouldn\'t have + p.p. = ما كان ينبغي أن (نقد على فعل وقع): I shouldn\'t have laughed at your idea.',
              'could have + التصريف الثالث = كان يمكن أن (فرصة كانت ممكنة ولم تُستغل): We could have been the first shop with the new phones. = كان يمكن أن نكون أول متجر بالهواتف الجديدة. / You could have asked me. و might have + التصريف الثالث = ربما كان قد (احتمال أقل تأكيداً): We might have lost some money at the beginning, but now we are losing everything.',
              'الفرق: should have = نقد أو نصيحة لاحقة؛ could have = إمكانية كانت موجودة؛ might have = احتمال غير مؤكد. وكلها للماضي: لا نقول (خطأ) could be the first (منظور الماضي). بل could have been.',
              'لا نستخدم have + ماضٍ بسيط بعدها: (خطأ) should listened → should have listened. (خطأ) might lost → might have lost. (خطأ) shouldn\'t have laugh → shouldn\'t have laughed.'
            ]),
            S('قصة قصيرة: المتجر الذي كان مخطئاً', [
              'In 2006, a phone shop owner named Lina was happy with her business. Most phones had small screens and many buttons, and customers loved them. A young employee, Sami, showed her a new phone with one big screen and no buttons. \"This is the future,\" he said. Lina laughed: \"People want buttons. They can type faster.\" She did not buy a single phone from Sami\'s company. Two years later, people were standing in long lines for touchscreen phones. Lina\'s shop was almost empty. \"We should have listened to Sami,\" she said. \"We could have been the first shop in the city with the new phones. We might have lost some money at the beginning, but now we are losing everything.\" She called Sami. \"You were right. I shouldn\'t have laughed at your idea.\" Sami was kind. \"You couldn\'t have known for sure. But now you can start.\" Lina opened a small corner with new touchscreen phones, and slowly her shop filled again. \"The lesson,\" she said, \"is not that I was wrong. It is that I should have stayed curious.\"',
              'في عام 2006، كانت مالكة متجر هاتف اسمها لينا سعيدة بعملها. كان معظم الهواتف بشاشات صغيرة وأزرار كثيرة، وكان الزبائن يحبونها. عرض عليها موظف شاب اسمه سامي هاتفاً جديداً بشاشة كبيرة واحدة بلا أزرار. قال: «هذا هو المستقبل». ضحكت لينا: «الناس يريدون أزراراً. يستطيعون الكتابة أسرع». لم تشترِ هاتفاً واحداً من شركة سامي. بعد سنتين، كان الناس يقفون في صفوف طويلة لهواتف اللمس. كان متجر لينا شبه فارغ. قالت: «كان ينبغي أن نستمع إلى سامي. كان يمكن أن نكون أول متجر في المدينة بالهواتف الجديدة. ربما خسرنا بعض المال في البداية، لكننا الآن نخسر كل شيء». اتصلت بسامي: «كنت محقاً. ما كان ينبغي أن أضحك من فكرتك». كان سامي لطيفاً: «لم يكن يمكنك أن تعرفي بالتأكيد. لكن الآن يمكنك أن تبدأي». فتحت لينا زاوية صغيرة بهواتف لمس جديدة، وامتلأ متجرها ببطء مرة أخرى. قالت: «الدرس ليس أنني كنت مخطئة. الدرس أنني كان ينبغي أن أبقى فضولية».',
              'لاحظ: should have listened / shouldn\'t have laughed / should have stayed (نقد وندم)، could have been (إمكانية كانت موجودة)، might have lost (احتمال)، couldn\'t have known (استحالة معرفة)، ثم was / loved / showed / laughed / did not buy / were standing / was losing / called / opened / filled (ماضٍ بسيط في السرد).',
            ])
          ],
          examples: [
            E('We should have listened to Sami.', 'كان ينبغي أن نستمع إلى سامي.', 'should have + p.p. = نقد وندم'),
            E('We could have been the first shop with the new phones.', 'كان يمكن أن نكون أول متجر بالهواتف الجديدة.', 'could have + p.p. = إمكانية لم تُستغل'),
            E('We might have lost some money at the beginning.', 'ربما خسرنا بعض المال في البداية.', 'might have + p.p. = احتمال'),
            E('I shouldn\'t have laughed at your idea.', 'ما كان ينبغي أن أضحك من فكرتك.', 'نفي should have'),
            E('You couldn\'t have known for sure.', 'لم يكن يمكنك أن تعرفي بالتأكيد.', 'couldn\'t have = استحالة في الماضي')
          ],
          pron: [
            P('touchscreen', '/ˈtʌtʃskriːn/', 'تَتش-سكرين', 'النبر على الأول'),
            P('button', '/ˈbʌtn/', 'بَ-تِن', 'النبر على الأول'),
            P('employee', '/ɪmˈplɔɪiː/', 'إم-پلوي-إي', 'النبر على الثاني'),
            P('curious', '/ˈkjʊriəs/', 'كيو-ري-أَس', 'النبر على الأول'),
            P('decide', '/dɪˈsaɪd/', 'دِ-سايد', 'النبر على الثاني'),
            P('line', '/laɪn/', 'لاين', 'الحركة /aɪ/')
          ],
          vocab: [
            V('button', 'زر', 'اسم', '/ˈbʌtn/', 'Customers said they could type faster with buttons.', 'قال الزبائن إنهم يستطيعون الكتابة أسرع بالأزرار.'),
            V('touchscreen', 'شاشة لمس', 'اسم', '/ˈtʌtʃskriːn/', 'People stood in long lines for touchscreen phones.', 'وقف الناس في صفوف طويلة لهواتف اللمس.'),
            V('employee', 'موظف', 'اسم', '/ɪmˈplɔɪiː/', 'A young employee named Sami showed her the new phone.', 'عرض عليها موظف شاب اسمه سامي الهاتف الجديد.'),
            V('customer', 'زبون', 'اسم', '/ˈkʌstəmər/', 'Customers loved the phones with many buttons.', 'أحب الزبائن الهواتف ذات الأزرار الكثيرة.'),
            V('curious', 'فضولي / متشوق للمعرفة', 'صفة', '/ˈkjʊriəs/', 'I should have stayed curious.', 'كان ينبغي أن أبقى فضولية.'),
            V('decide', 'يقرر', 'فعل', '/dɪˈsaɪd/', 'She decided not to buy a single phone.', 'قررت ألا تشتري هاتفاً واحداً.'),
            V('lose', 'يخسر', 'فعل', '/luːz/', 'We might have lost money, but now we are losing everything.', 'ربما خسرنا مالاً، لكننا الآن نخسر كل شيء.'),
            V('future', 'مستقبل', 'اسم', '/ˈfjuːtʃər/', 'Sami said the new phone was the future.', 'قال سامي إن الهاتف الجديد هو المستقبل.')
          ],
          grammar: [
            G('الافتراض والندم في الماضي', 'should have, could have, might have', [
              'should have + التصريف الثالث = كان ينبغي (نقد / ندم): We should have listened. / I should have asked more questions. والنفي: I shouldn\'t have laughed.',
              'could have + التصريف الثالث = كان يمكن (إمكانية كانت موجودة): We could have been the first. / You could have asked me. والاستحالة: You couldn\'t have known.',
              'might have + التصريف الثالث = ربما كان قد (احتمال): We might have lost money. وكلها للماضي، فبعدها have + p.p. دائماً: (خطأ) should listened → should have listened. / (خطأ) might lost → might have lost.'
            ], [
              E('I should have studied harder for the test.', 'كان ينبغي أن أدرس أكثر للاختبار.', 'ندم على ما لم يُفعل'),
              E('She might have missed the bus.', 'ربما فاتتها الحافلة.', 'احتمال في الماضي')
            ])
          ],
          mistakes: [
            M('We should listened to Sami.', 'We should have listened to Sami.', 'should have + التصريف الثالث.'),
            M('We could be the first shop.', 'We could have been the first shop.', 'للماضي: could have + التصريف الثالث.'),
            M('I shouldn\'t have laugh at your idea.', 'I shouldn\'t have laughed at your idea.', 'have + التصريف الثالث laughed.'),
            M('We might lost money.', 'We might have lost money.', 'might have + التصريف الثالث.')
          ],
          dialogues: [
            DLG('لينا وسامي', 'بعد سنتين، في المتجر شبه الفارغ.', [
              ['لينا', 'Sami, you were right about the touchscreen phone. We should have listened to you.', 'سامي، كنت محقاً بشأن هاتف اللمس. كان ينبغي أن نستمع إليك.'],
              ['سامي', 'You couldn\'t have known for sure. Two years ago, customers wanted buttons.', 'لم يكن يمكنك أن تعرفي بالتأكيد. قبل سنتين، كان الزبائن يريدون أزراراً.'],
              ['لينا', 'We could have been the first shop in the city with the new phones. We might have lost some money, but now we are losing everything.', 'كان يمكن أن نكون أول متجر في المدينة بالهواتف الجديدة. ربما خسرنا بعض المال، لكننا الآن نخسر كل شيء.'],
              ['سامي', 'I shouldn\'t have stopped when you said no. I could have explained more.', 'ما كان ينبغي أن أتوقف عندما قلتِ لا. كان يمكن أن أشرح أكثر.'],
              ['لينا', 'No, it was my mistake. I shouldn\'t have laughed at your idea.', 'لا، كان خطئي. ما كان ينبغي أن أضحك من فكرتك.'],
              ['سامي', 'Then let us start now. The lesson is not that you were wrong; it is that you should have stayed curious.', 'إذن لنبدأ الآن. الدرس ليس أنك كنت مخطئة؛ بل أنك كان ينبغي أن تبقى فضولية.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: We ____ listened to Sami two years ago.', ['should have', 'should', 'must', 'would'], 0, 'نقد على الماضي: should have + التصريف الثالث.'),
            X.mcq('vocabulary', 'ما معنى «touchscreen»؟', ['شاشة لمس', 'زر كبير', 'هاتف قديم', 'خط طويل'], 0, 'touchscreen = شاشة تعمل باللمس.'),
            X.fill('grammar', 'أكمل بالشكل الصحيح (be) بعد could have:', 'We ____ the first shop in the city with the new phones.', 'could have been', 'could have + التصريف الثالث been.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['I', 'shouldn\'t', 'have', 'laughed', 'at', 'your', 'idea.'], 'shouldn\'t have + التصريف الثالث.'),
            X.translate('ترجم إلى الإنجليزية: «ربما خسرنا بعض المال في البداية.»', 'We might have lost some money at the beginning.', 'might have + التصريف الثالث.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'We should have listened to Sami, we could have been the first shop with the new phones, and we might have lost less money.', ['كان ينبغي أن نستمع إلى سامي، وكان يمكن أن نكون أول متجر بالهواتف الجديدة، وربما كنا خسرنا مالاً أقل', 'يجب أن نستمع إلى سامي الآن ونشتري الهواتف الجديدة، لأننا سنخسر مالاً', 'لم نكن نستطيع أن نكون أول متجر لأننا كنا قد اشترينا الهواتف الجديدة', 'سامي كان مخطئاً بشأن الهواتف لأننا خسرنا كل شيء'], 0, 'should have listened / could have been / might have lost = نقد وإمكانية واحتمال في الماضي.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'We should listened to Sami.', 'We should have listened to Sami.', 'should have + التصريف الثالث.'),
            X.writing('اكتب ثلاث جمل عن قرارات تتمنى تغييرها مستخدماً should have و could have و might have.', 14, ['should', 'could'], 'I should have asked my teacher for help earlier. I could have joined the school team, but I was afraid. I might have learned English faster if I had practised every day.', 'should/could/might + have + التصريف الثالث.'),
            X.speaking('انطق الجملة موضحاً الندم:', 'We should have listened to Sami, we could have been the first shop, and we might have lost less money.', 'أبرز should have ثم could have ثم might have.')
          ],
          homework: 'اكتب خمس جمل عن قرارات ماضية مستخدماً should have / could have / might have. ثم شاهد القصة السابعة في B2 عند 73:09:20.'
        }),

        L('النجمة في المرآة: must have / can\'t have', 'The Star in the Mirror: must have, can\'t have', {
          story: { n: 8, t: 264850, titleEn: 'The Star in the Mirror', titleAr: 'النجمة في المرآة', book: 'How We Learn', rule: 'must have, can\'t have' },
          objectives: [
            'استخدام must have + التصريف الثالث للاستنتاج القوي في الماضي.',
            'استخدام can\'t have + التصريف الثالث لاستنتاج الاستحالة في الماضي.',
            'استخدام might have / could have / may have للاحتمال في الماضي.',
            'التمييز بين must have للاستنتاج و mustn\'t have (خطأ شائع) و should have.'
          ],
          sections: [
            S('must have / can\'t have: ماذا حدث في الماضي؟', [
              'must have + التصريف الثالث = لا بد أنه فعل (استنتاج قوي من دليل): You must have read the page too quickly. = لا بد أنك قرأت الصفحة بسرعة كبيرة. / She must have tested herself to remember eight words.',
              'can\'t have + التصريف الثالث = لا يمكن أنه فعل (استنتاج بالاستحالة): You can\'t have learned it by reading only. = لا يمكن أنك تعلمتها بالقراءة فقط. / He can\'t have slept, his eyes are open.',
              'might have / may have / could have + التصريف الثالث = ربما (احتمال): She might have remembered it because she tested herself. / They may have forgotten the meeting. / It could have been a mistake.',
              'تنبيه مهم: mustn\'t have غير صحيحة للاستنتاج السلبي؛ الصحيح can\'t have: (خطأ) He mustn\'t have slept → He can\'t have slept. ولا نخلط must have بالحاضر: (خطأ) He must read it yesterday → He must have read it yesterday. و should have تعني «كان ينبغي» لا «لا بد أنه»: He should have read it = كان ينبغي أن يقرأه.'
            ]),
            S('قصة قصيرة: النجمة في المرآة', [
              'Yara studied French words for an hour. She read the same page five times. Then she closed the book and could not remember one word. \"I must have read it too quickly,\" she thought. She tried again, but this time she covered the words and tested herself. She remembered eight words. Her teacher explained: \"When you only read, you can\'t have known if you really learned it. The test shows the truth.\" Yara was surprised. She had thought that reading was learning. \"But reading is like looking in a mirror,\" her teacher said. \"You see the words, but you don\'t see your memory.\" That night, Yara wrote the words on small cards and tested herself in front of the mirror. At first, she remembered only three. \"I might have wasted my first hour,\" she laughed, \"but this hour is different.\" After one week, she knew forty words. Her friend asked, \"How did you do it? You must have a great memory!\" Yara shook her head. \"I don\'t have a great memory. I just stopped looking in the mirror and started checking what was behind it.\"',
              'درست يارا كلمات فرنسية ساعة كاملة. قرأت الصفحة نفسها خمس مرات. ثم أغلقت الكتاب ولم تتذكر كلمة واحدة. فكرت: «لا بد أنني قرأت بسرعة كبيرة». حاولت مرة أخرى، لكن هذه المرة غطّت الكلمات واختبرت نفسها. تذكرت ثماني كلمات. شرحت لها المعلمة: «عندما تقرأين فقط، لا يمكن أن تعرفي هل تعلمتِ حقاً. الاختبار يُظهر الحقيقة». فوجئت يارا. كانت تظن أن القراءة هي التعلم. قالت المعلمة: «لكن القراءة مثل النظر في المرآة. ترين الكلمات، لكنك لا ترين ذاكرتك». في تلك الليلة، كتبت يارا الكلمات على بطاقات صغيرة واختبرت نفسها أمام المرآة. في البداية، تذكرت ثلاثاً فقط. ضحكت: «ربما أضعت ساعتي الأولى، لكن هذه الساعة مختلفة». بعد أسبوع، كانت تعرف أربعين كلمة. سألها صديقها: «كيف فعلتِها؟ لا بد أن لديك ذاكرة عظيمة!» هزّت يارا رأسها: «ليست لديّ ذاكرة عظيمة. توقفت فقط عن النظر في المرآة وبدأت أتحقق مما وراءها».',
              'لاحظ: must have read (استنتاج قوي)، can\'t have known (استحالة)، might have wasted (احتمال)، must have a great memory (must في الحاضر مع الفعل have).',
            ])
          ],
          examples: [
            E('You must have read the page too quickly.', 'لا بد أنك قرأت الصفحة بسرعة كبيرة.', 'must have + p.p. = استنتاج قوي'),
            E('You can\'t have learned it by reading only.', 'لا يمكن أنك تعلمتها بالقراءة فقط.', 'can\'t have + p.p. = استحالة'),
            E('She might have remembered it because she tested herself.', 'ربما تذكرتها لأنها اختبرت نفسها.', 'might have + p.p. = احتمال'),
            E('He must have gone home; the lights are off.', 'لا بد أنه ذهب إلى البيت؛ الأضواء منطفئة.', 'استنتاج من دليل'),
            E('They can\'t have finished the project so fast.', 'لا يمكن أنهم أنهوا المشروع بهذه السرعة.', 'استحالة'),
            E('It could have been a mistake.', 'قد يكون كان خطأً.', 'could have = احتمال')
          ],
          pron: [
            P('mirror', '/ˈmɪrər/', 'مِ-رَر', 'النبر على الأول'),
            P('remember', '/rɪˈmembər/', 'رِ-مِم-بَر', 'النبر على الثاني'),
            P('quickly', '/ˈkwɪkli/', 'كوِك-لي', 'النبر على الأول'),
            P('test', '/test/', 'تِست', 'الحركة /e/'),
            P('mistake', '/mɪˈsteɪk/', 'مِ-ستَيك', 'النبر على الثاني'),
            P('experiment', '/ɪkˈsperɪmənt/', 'إك-سپِ-رِ-مِنت', 'النبر على الثاني')
          ],
          vocab: [
            V('mirror', 'مرآة', 'اسم', '/ˈmɪrər/', 'She tested herself in front of the mirror.', 'اختبرت نفسها أمام المرآة.'),
            V('remember', 'يتذكر', 'فعل', '/rɪˈmembər/', 'She remembered eight words after testing herself.', 'تذكرت ثماني كلمات بعد أن اختبرت نفسها.'),
            V('quickly', 'بسرعة', 'ظرف', '/ˈkwɪkli/', 'You must have read the page too quickly.', 'لا بد أنك قرأت الصفحة بسرعة كبيرة.'),
            V('test', 'يختبر / اختبار', 'فعل / اسم', '/test/', 'The test shows if you really learned the words.', 'الاختبار يُظهر هل تعلمت الكلمات حقاً.'),
            V('mistake', 'خطأ', 'اسم', '/mɪˈsteɪk/', 'Reading only was a mistake, she said.', 'كانت القراءة فقط خطأً، كما قالت.'),
            V('memory', 'ذاكرة', 'اسم', '/ˈmeməri/', 'You must have a great memory!', 'لا بد أن لديك ذاكرة عظيمة!'),
            V('waste', 'يهدر / يضيع', 'فعل', '/weɪst/', 'I might have wasted my first hour.', 'ربما أهدرت ساعتي الأولى.'),
            V('page', 'صفحة', 'اسم', '/peɪdʒ/', 'She read the same page five times.', 'قرأت الصفحة نفسها خمس مرات.')
          ],
          grammar: [
            G('must have / can\'t have', 'must have, can\'t have', [
              'must have + التصريف الثالث = لا بد أنه (استنتاج قوي): You must have read it too quickly. / He must have gone home.',
              'can\'t have + التصريف الثالث = لا يمكن أنه (استحالة): You can\'t have learned it by reading only. / They can\'t have finished so fast.',
              'might / may / could have + التصريف الثالث = احتمال: She might have remembered it because she tested herself. ولا نستخدم mustn\'t have للاستنتاج: (خطأ) He mustn\'t have slept → He can\'t have slept.'
            ], [
              E('She must have forgotten her keys; the door is open.', 'لا بد أنها نسيت مفاتيحها؛ الباب مفتوح.', 'استنتاج من دليل'),
              E('He can\'t have eaten; his plate is full.', 'لا يمكن أنه أكل؛ طبقه ممتلئ.', 'استحالة')
            ])
          ],
          mistakes: [
            M('You must read it too quickly yesterday.', 'You must have read it too quickly yesterday.', 'الاستنتاج في الماضي: must have + p.p.'),
            M('He mustn\'t have slept last night.', 'He can\'t have slept last night.', 'الاستنتاج السلبي: can\'t have لا mustn\'t have.'),
            M('She might remembered the words.', 'She might have remembered the words.', 'might have + التصريف الثالث.'),
            M('He must have went home.', 'He must have gone home.', 'have + التصريف الثالث gone.')
          ],
          dialogues: [
            DLG('يارا ومعلمتها', 'بعد أن أغلقت يارا الكتاب ولم تتذكر شيئاً.', [
              ['يارا', 'I read the page five times, but I can\'t remember one word. I must have read it too quickly.', 'قرأت الصفحة خمس مرات، لكنني لا أتذكر كلمة واحدة. لا بد أنني قرأت بسرعة كبيرة.'],
              ['المعلمة', 'Maybe. But when you only read, you can\'t have known if you really learned it. Did you test yourself?', 'ربما. لكنك عندما تقرأين فقط، لا يمكن أن تعرفي هل تعلمتِ حقاً. هل اختبرتِ نفسك؟'],
              ['يارا', 'No, I only read. Reading feels like learning.', 'لا، قرأت فقط. القراءة تبدو مثل التعلم.'],
              ['المعلمة', 'Reading is like looking in a mirror. You see the words, but you don\'t see your memory. The test shows the truth.', 'القراءة مثل النظر في المرآة. ترين الكلمات، لكنك لا ترين ذاكرتك. الاختبار يُظهر الحقيقة.'],
              ['يارا', 'So I might have wasted my first hour?', 'إذن ربما أهدرت ساعتي الأولى؟'],
              ['المعلمة', 'Perhaps. But now you know what to do: cover the words, test yourself, and check what is behind the mirror.', 'ربما. لكنك الآن تعرفين ما تفعلين: غطي الكلمات، اختبري نفسك، وتحققّي مما وراء المرآة.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: You ____ read the page too quickly; you remember nothing.', ['must have', 'must', 'should have', 'can'], 0, 'استنتاج قوي في الماضي: must have + p.p.'),
            X.mcq('vocabulary', 'ما معنى «mirror»؟', ['مرآة', 'ذاكرة', 'صفحة', 'خطأ'], 0, 'mirror = سطح عاكس ترى فيه نفسك.'),
            X.fill('grammar', 'أكمل بالشكل الصحيح للاستحالة:', 'They ____ finished the project so fast. It takes weeks.', 'can\'t have', 'استحالة في الماضي: can\'t have + p.p.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['She', 'might', 'have', 'remembered', 'it', 'because', 'she', 'tested', 'herself.'], 'might have + التصريف الثالث.'),
            X.translate('ترجم إلى الإنجليزية: «لا بد أنك قرأت الصفحة بسرعة كبيرة.»', 'You must have read the page too quickly.', 'must have + التصريف الثالث.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'You must have read the page too quickly, and you can\'t have learned the words by reading only, but you might have remembered them if you had tested yourself.', ['لا بد أنك قرأت الصفحة بسرعة كبيرة، ولا يمكن أنك تعلمت الكلمات بالقراءة فقط، لكن ربما تذكرتها لو اختبرت نفسك', 'لا يمكن أنك قرأت الصفحة، ولا بد أنك تعلمت الكلمات بالقراءة فقط', 'يجب أن تقرأ الصفحة بسرعة أكبر لتتذكر الكلمات دون اختبار', 'ربما نسيت الكلمات لأنك اختبرت نفسك كثيراً'], 0, 'must have read / can\'t have learned / might have remembered.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'He mustn\'t have slept last night.', 'He can\'t have slept last night.', 'الاستنتاج السلبي: can\'t have.'),
            X.writing('اكتب ثلاث جمل استنتاج عن أشخاص أو أحداث في الماضي مستخدماً must have و can\'t have و might have.', 14, ['must', 'can'], 'My brother looks tired, so he must have stayed up late. He can\'t have finished his homework so quickly. He might have forgotten to eat dinner.', 'must have / can\'t have / might have + p.p.'),
            X.speaking('انطق الجملة موضحاً درجة التأكد:', 'You must have read it too quickly, you can\'t have learned it by reading only, and you might have remembered it if you had tested yourself.', 'أبرز must have ثم can\'t have ثم might have.')
          ],
          homework: 'اكتب خمس جمل استنتاج عن أحداث في الماضي مستخدماً must have / can\'t have / might have. ثم شاهد القصة الثامنة في B2 عند 73:34:10.'
        }),

        L('العالم الذي راقب: المبني للمجهول المستمر والتام', 'The Scientist Who Watched: Passive Continuous & Perfect', {
          story: { n: 9, t: 266350, titleEn: 'The Scientist Who Watched', titleAr: 'العالم الذي راقب', book: 'Talk Like TED', rule: 'Passive Continuous & Perfect' },
          objectives: [
            'تكوين المبني للمجهول المستمر: is/was being + التصريف الثالث.',
            'تكوين المبني للمجهول التام: has/have been و had been + التصريف الثالث.',
            'التمييز بين being و been في المجهول.',
            'وصف العمليات العلمية والتجارب بأسلوب مجهول دقيق.'
          ],
          sections: [
            S('المجهول مع being و been: مستمر أم تام؟', [
              'المضارع المستمر المجهول: is / are being + التصريف الثالث = يجري الآن: A new talk is being recorded in the studio. = يُسجَّل حديث جديد في الاستوديو الآن. / The data is being checked. والماضي المستمر المجهول: was / were being + التصريف الثالث = كان يجري حينها: The experiment was being prepared when the lights went out.',
              'المضارع التام المجهول: has / have been + التصريف الثالث = تم حتى الآن: Hundreds of talks have been analyzed by her team. / The room has been cleaned for tomorrow\'s lecture. والماضي التام المجهول: had been + التصريف الثالث = كان قد تم قبل حدث آخر: The data had been checked before the results were announced.',
              'الفرق: being تدل على فعل جارٍ في لحظة معينة (is being recorded الآن)، و been تدل على فعل مكتمل (has been recorded). ولا نخلط بينهما: (خطأ) is been recorded → has been recorded أو is being recorded حسب المعنى. (خطأ) was being checked already → had been checked already.',
              'المستقبل المجهول: will be + التصريف الثالث: The results will be announced tomorrow. ولا نستخدم will being: (خطأ) will being recorded → will be recorded.'
            ]),
            S('قصة قصيرة: العالم الذي راقب', [
              'Dr. Rana has been studying how people listen to talks for ten years. Hundreds of talks have been analyzed by her team, and every speaker has been recorded in the same studio. Last year, a new experiment was being prepared in her lab while the old data was being checked. Twelve speakers had been filmed for three months before the results were announced. The films were watched by Rana herself, night after night. She noticed something simple: the best speakers were not the ones with the most slides. They were the ones who told stories and looked at the audience. When the results were published, many companies asked for her help. A workshop is being planned for next month, and the first invitations have already been sent. \"For years, speakers have been told to use more data,\" Rana says. \"But people have been listening to stories for thousands of years.\"',
              'كانت د. رنا تدرس كيف يستمع الناس إلى الأحاديث منذ عشر سنوات. حلّل فريقها مئات الأحاديث، وسُجّل كل متحدث في الاستوديو نفسه. في العام الماضي، كانت تجربة جديدة تُعدّ في مختبرها بينما كانت البيانات القديمة تُفحص. صُوّر اثنا عشر متحدثاً ثلاثة أشهر قبل أن تُعلن النتائج. شاهدت رنا الأفلام بنفسها ليلة بعد ليلة. لاحظت شيئاً بسيطاً: أفضل المتحدثين لم يكونوا أصحاب أكثر الشرائح. بل كانوا من يروون القصص وينظرون إلى الجمهور. عندما نُشرت النتائج، طلبت شركات كثيرة مساعدتها. تُخطَّط ورشة عمل للشهر القادم، وقد أُرسلت الدعوات الأولى بالفعل. تقول رنا: «لسنوات، قيل للمتحدثين أن يستخدموا بيانات أكثر. لكن الناس يستمعون إلى القصص منذ آلاف السنين».',
              'لاحظ: has been studied / have been analyzed / has been recorded / was being prepared / was being checked / had been filmed / were announced / were watched / were published / is being planned / have already been sent (مجهول مستمر وتام)، have been told / have been listening (مضارع تام).',
            ])
          ],
          examples: [
            E('A new talk is being recorded in the studio.', 'يُسجَّل حديث جديد في الاستوديو الآن.', 'مضارع مستمر مجهول: is being + p.p.'),
            E('The experiment was being prepared when the lights went out.', 'كانت التجربة تُعدّ حين انطفأت الأضواء.', 'ماضٍ مستمر مجهول: was being + p.p.'),
            E('Hundreds of talks have been analyzed by her team.', 'حلّل فريقها مئات الأحاديث.', 'مضارع تام مجهول: have been + p.p.'),
            E('The data had been checked before the results were announced.', 'كانت البيانات قد فُحصت قبل أن تُعلن النتائج.', 'ماضٍ تام مجهول: had been + p.p.'),
            E('The results will be announced tomorrow.', 'ستُعلن النتائج غداً.', 'مستقبل مجهول: will be + p.p.')
          ],
          pron: [
            P('experiment', '/ɪkˈsperɪmənt/', 'إك-سپِ-رِ-مِنت', 'النبر على الثاني'),
            P('analyze', '/ˈænəlaɪz/', 'أَ-نَ-لايز', 'النبر على الأول'),
            P('record', '/rɪˈkɔːrd/', 'رِ-كورد', 'فعل: النبر على الثاني'),
            P('announce', '/əˈnaʊns/', 'أَ-ناونْس', 'النبر على الثاني'),
            P('prepare', '/prɪˈper/', 'پرِ-پير', 'النبر على الثاني'),
            P('data', '/ˈdeɪtə/', 'دَيْ-تَ', 'النبر على الأول')
          ],
          vocab: [
            V('experiment', 'تجربة علمية', 'اسم', '/ɪkˈsperɪmənt/', 'A new experiment was being prepared in her lab.', 'كانت تجربة جديدة تُعدّ في مختبرها.'),
            V('analyze', 'يحلل', 'فعل', '/ˈænəlaɪz/', 'Hundreds of talks have been analyzed by her team.', 'حلّل فريقها مئات الأحاديث.'),
            V('record', 'يسجل / يسجّل', 'فعل', '/rɪˈkɔːrd/', 'Every speaker has been recorded in the same studio.', 'سُجّل كل متحدث في الاستوديو نفسه.'),
            V('announce', 'يعلن', 'فعل', '/əˈnaʊns/', 'The results were announced last year.', 'أُعلنت النتائج العام الماضي.'),
            V('prepare', 'يعدّ / يجهز', 'فعل', '/prɪˈper/', 'The workshop is being prepared for next month.', 'تُعدّ ورشة العمل للشهر القادم.'),
            V('data', 'بيانات', 'اسم (جمع)', '/ˈdeɪtə/', 'The old data was being checked.', 'كانت البيانات القديمة تُفحص.'),
            V('speaker', 'متحدث', 'اسم', '/ˈspiːkər/', 'Twelve speakers had been filmed for three months.', 'صُوّر اثنا عشر متحدثاً ثلاثة أشهر.'),
            V('result', 'نتيجة', 'اسم', '/rɪˈzʌlt/', 'The results were published after the study.', 'نُشرت النتائج بعد الدراسة.')
          ],
          grammar: [
            G('المبني للمجهول المستمر والتام', 'Passive Continuous & Perfect', [
              'مستمر مجهول: is / are being + التصريف الثالث (الآن)، was / were being + التصريف الثالث (كان حينها): A talk is being recorded. / The experiment was being prepared.',
              'تام مجهول: has / have been + التصريف الثالث (حتى الآن)، had been + التصريف الثالث (قبل حدث آخر): Hundreds of talks have been analyzed. / The data had been checked before the results were announced.',
              'being للفعل الجاري و been للمكتمل. ولا نخلط: (خطأ) is been recorded → has been recorded / is being recorded. (خطأ) will being recorded → will be recorded.'
            ], [
              E('The road is being repaired this week.', 'يُصلَح الطريق هذا الأسبوع.', 'is being + p.p.'),
              E('The book has been translated into ten languages.', 'تُرجم الكتاب إلى عشر لغات.', 'has been + p.p.')
            ])
          ],
          mistakes: [
            M('The experiment was preparing when the lights went out.', 'The experiment was being prepared when the lights went out.', 'ماضٍ مستمر مجهول: was being + p.p.'),
            M('Hundreds of talks have analyzed by her team.', 'Hundreds of talks have been analyzed by her team.', 'مضارع تام مجهول: have been + p.p.'),
            M('The data had checked before the results were announced.', 'The data had been checked before the results were announced.', 'ماضٍ تام مجهول: had been + p.p.'),
            M('The room is being clean for tomorrow.', 'The room is being cleaned for tomorrow.', 'is being + التصريف الثالث cleaned.')
          ],
          dialogues: [
            DLG('د. رنا ومساعدها', 'في المختبر أثناء تحليل التسجيلات.', [
              ['المساعد', 'Dr. Rana, the new experiment is being prepared, but the old data is still being checked.', 'د. رنا، تُعدّ التجربة الجديدة الآن، لكن البيانات القديمة ما زالت تُفحص.'],
              ['رنا', 'Good. How many talks have been analyzed so far?', 'جيد. كم حديثاً حُلّل حتى الآن؟'],
              ['المساعد', 'Hundreds. Every speaker has been recorded in the same studio, and twelve new films had been made before the results were announced.', 'المئات. سُجّل كل متحدث في الاستوديو نفسه، وصُنعت اثنا عشر فيلماً جديداً قبل أن تُعلن النتائج.'],
              ['رنا', 'And what did the films show?', 'وماذا أظهرت الأفلام؟'],
              ['المساعد', 'The best speakers were the ones who told stories, not the ones with the most slides. The results will be published next month.', 'أفضل المتحدثين كانوا من يروون القصص، لا أصحاب أكثر الشرائح. ستُنشر النتائج الشهر القادم.'],
              ['رنا', 'Perfect. A workshop is being planned, and the invitations have already been sent.', 'ممتاز. تُخطَّط ورشة عمل الآن، وقد أُرسلت الدعوات بالفعل.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: A new talk ____ in the studio now.', ['is being recorded', 'has been recorded', 'is recorded', 'was being recorded'], 0, 'يجري الآن → is being + التصريف الثالث.'),
            X.mcq('vocabulary', 'ما معنى «announce»؟', ['يعلن', 'يحلل', 'يسجل', 'يعدّ'], 0, 'announce = يعلن خبراً أو نتيجة.'),
            X.fill('grammar', 'أكمل بالمبني للمجهول التام للفعل (analyze):', 'Hundreds of talks ____ by her team.', 'have been analyzed', 'have been + التصريف الثالث.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['The', 'data', 'had', 'been', 'checked', 'before', 'the', 'results', 'were', 'announced.'], 'had been + p.p. قبل حدث آخر.'),
            X.translate('ترجم إلى الإنجليزية: «يُصلَح الطريق هذا الأسبوع.»', 'The road is being repaired this week.', 'is being + التصريف الثالث.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'The old data was being checked while a new experiment was being prepared, and twelve speakers had been filmed before the results were announced.', ['كانت البيانات القديمة تُفحص بينما كانت تجربة جديدة تُعدّ، وكان اثنا عشر متحدثاً قد صُوّروا قبل أن تُعلن النتائج', 'كانت البيانات القديمة قد فُحصت بعد أن أُعلنت النتائج، ثم بدأت تجربة جديدة', 'صُوّر اثنا عشر متحدثاً بعد إعلان النتائج وكانت التجربة قد انتهت', 'لم تُفحص البيانات أبداً لأن التجربة الجديدة كانت تُعدّ في الوقت نفسه'], 0, 'was being checked / was being prepared = مستمر مجهول، had been filmed = تام مجهول.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'The data had checked before the results were announced.', 'The data had been checked before the results were announced.', 'المجهول التام: had been + التصريف الثالث.'),
            X.writing('اكتب ثلاث جمل عن أعمال تتم أو تمت في مدرستك مستخدماً المبني للمجهول المستمر والتام.', 14, ['being', 'been'], 'The school garden is being planted by students this month. A new library has been built near the gate. Last year, the old classrooms had been painted before the exams started.', 'being للجارٍ، been للمكتمل.'),
            X.speaking('انطق الجملة موضحاً being و been:', 'The experiment is being prepared, the data has been checked, and the results will be announced tomorrow.', 'أبرز is being ثم has been ثم will be.')
          ],
          homework: 'اكتب خمس جمل عن عمليات علمية أو إدارية مستخدماً المبني للمجهول المستمر والتام. ثم شاهد القصة التاسعة في B2 عند 73:59:10.'
        }),

        L('الغلاية القديمة: المبني للمجهول غير الشخصي', 'The Old Kettle: Impersonal Passive', {
          story: { n: 10, t: 268063, titleEn: 'The Old Kettle', titleAr: 'الغلاية القديمة', book: 'Think and Grow Rich', rule: 'Impersonal Passive' },
          objectives: [
            'استخدام It is said / believed / reported / known that + جملة كاملة.',
            'تحويل People say that he is rich إلى He is said to be rich.',
            'التمييز بين It is said that... و He is said to...',
            'استخدام الصيغة في الماضي: It was said that... / He was said to...'
          ],
          sections: [
            S('قيل إن / يُقال إن: المبني للمجهول غير الشخصي', [
              'المبني للمجهول غير الشخصي (Impersonal Passive) يُستخدم لنقل كلام عام أو اعتقاد أو خبر دون نسبة الفاعل: It is said that the kettle belonged to a rich merchant. = يُقال إن الغلاية كانت تخص تاجراً غنياً. / It was believed that anyone who drank tea from it would become rich. = كان يُعتقد أن من يشرب الشاي منها سيصبح غنياً.',
              'أفعال شائعة: say (يُقال)، believe (يُعتقد)، think (يُظن)، know (يُعرف)، report (يُذكر)، expect (يُتوقع)، claim (يُزعم): It is known that most rich people work hard. / It was reported that the shop opened last week.',
              'هناك صيغتان: (1) It is said that + جملة كاملة. (2) الفاعل + is said to + مصدر: People say that he is rich → It is said that he is rich / He is said to be rich. وللحدث الماضي: People say that he worked hard → He is said to have worked hard.',
              'التحويل حسب الزمن: is said to be (الآن)، is said to have + p.p. (في الماضي). ومثلها believed / known / reported: He is believed to be honest. / The kettle is known to be very old. ولا نخلط الصيغتين: (خطأ) He is said that he is rich → It is said that he is rich / He is said to be rich.'
            ]),
            S('قصة قصيرة: الغلاية القديمة', [
              'In a small village, there was an old copper kettle. It was said that the kettle belonged to a rich merchant, and it was believed that anyone who drank tea from it would become rich. People told many stories about it. One day, a young man named Fadi bought the kettle from an old woman. He paid all his money, and he waited for the magic to work. He drank tea from it every morning, but nothing happened. \"You were told that the kettle brings luck,\" the old woman said, laughing. \"But nobody told you that the merchant worked from morning to night.\" Fadi was angry at first. Then he understood. It is often said that rich people are lucky, but it is also known that most of them work hard and learn. He opened a small shop to sell tea, and he learned how to run it better every month. Ten years later, he was a rich man. The kettle was still on his desk, and it is said that it still brings luck. But Fadi knows the truth: luck is said to come to people who work.',
              'في قرية صغيرة، كانت هناك غلاية نحاسية قديمة. كان يُقال إن الغلاية كانت تخص تاجراً غنياً، وكان يُعتقد أن من يشرب الشاي منها سيصبح غنياً. حكى الناس قصصاً كثيرة عنها. في أحد الأيام، اشترى شاب اسمه فادي الغلاية من امرأة عجوز. دفع كل ماله، وانتظر أن يعمل السحر. شرب الشاي منها كل صباح، لكن لم يحدث شيء. قالت العجوز ضاحكة: «قيل لك إن الغلاية تجلب الحظ. لكن لم يخبرك أحد أن التاجر كان يعمل من الصباح إلى الليل». غضب فادي في البداية. ثم فهم. يُقال كثيراً إن الأغنياء محظوظون، لكن من المعروف أيضاً أن معظمهم يعملون بجد ويتعلمون. افتتح متجراً صغيراً لبيع الشاي، وتعلم كيف يديره بشكل أفضل كل شهر. بعد عشر سنوات، كان رجلاً غنياً. كانت الغلاية ما زالت على مكتبه، ويُقال إنها ما زالت تجلب الحظ. لكن فادي يعرف الحقيقة: يُقال إن الحظ يأتي لمن يعملون.',
              'لاحظ: It was said that / it was believed that / It is often said that / it is also known that / it is said that (It + be + p.p. + that)، you were told (ماضٍ بسيط مجهول)، luck is said to come (فاعل + is said to + مصدر).',
            ])
          ],
          examples: [
            E('It is said that the kettle belonged to a rich merchant.', 'يُقال إن الغلاية كانت تخص تاجراً غنياً.', 'It is said that + جملة'),
            E('It was believed that anyone who drank from it would become rich.', 'كان يُعتقد أن من يشرب منها سيصبح غنياً.', 'It was believed that + جملة'),
            E('He is said to be the luckiest man in the village.', 'يُقال إنه أسعد رجل في القرية.', 'الفاعل + is said to + مصدر'),
            E('It is known that most rich people work hard.', 'من المعروف أن معظم الأغنياء يعملون بجد.', 'It is known that + جملة'),
            E('Luck is said to come to people who work.', 'يُقال إن الحظ يأتي لمن يعملون.', 'is said to + مصدر')
          ],
          pron: [
            P('kettle', '/ˈketl/', 'كِ-تِل', 'النبر على الأول'),
            P('copper', '/ˈkɑːpər/', 'كا-پَر', 'النبر على الأول'),
            P('merchant', '/ˈmɜːrtʃənt/', 'مِر-تشانت', 'النبر على الأول'),
            P('believe', '/bɪˈliːv/', 'بِ-ليڤ', 'النبر على الثاني'),
            P('luck', '/lʌk/', 'لاك', 'الحركة /ʌ/'),
            P('village', '/ˈvɪlɪdʒ/', 'ڤِ-لِج', 'النبر على الأول')
          ],
          vocab: [
            V('kettle', 'غلاية', 'اسم', '/ˈketl/', 'There was an old copper kettle in the village.', 'كانت هناك غلاية نحاسية قديمة في القرية.'),
            V('copper', 'نحاس', 'اسم', '/ˈkɑːpər/', 'The kettle was made of old copper.', 'كانت الغلاية مصنوعة من نحاس قديم.'),
            V('merchant', 'تاجر', 'اسم', '/ˈmɜːrtʃənt/', 'It was said that the kettle belonged to a rich merchant.', 'كان يُقال إن الغلاية كانت تخص تاجراً غنياً.'),
            V('belief', 'اعتقاد', 'اسم', '/bɪˈliːf/', 'The old belief was that the kettle brought luck.', 'كان الاعتقاد القديم أنها تجلب الحظ.'),
            V('luck', 'حظ', 'اسم', '/lʌk/', 'It was believed that the kettle brought luck.', 'كان يُعتقد أن الغلاية تجلب الحظ.'),
            V('magical', 'سحري', 'صفة', '/ˈmædʒɪkl/', 'Fadi waited for the magical kettle to work.', 'انتظر فادي أن تعمل الغلاية السحرية.'),
            V('wealth', 'ثروة', 'اسم', '/welθ/', 'He learned that wealth comes from work, not magic.', 'تعلم أن الثروة تأتي من العمل لا من السحر.'),
            V('habit', 'عادة', 'اسم', '/ˈhæbɪt/', 'The merchant had a habit of working from morning to night.', 'كان للتاجر عادة العمل من الصباح إلى الليل.')
          ],
          grammar: [
            G('المبني للمجهول غير الشخصي', 'Impersonal Passive', [
              'It is said / believed / known / reported / thought / expected that + جملة كاملة: It is said that the kettle belonged to a merchant. / It is known that most rich people work hard.',
              'الفاعل + is said / believed / known + to + مصدر: He is said to be rich. / The kettle is known to be very old. وللحدث الماضي: He is said to have worked hard.',
              'في الماضي: It was said that... / He was said to be... ولا نخلط الصيغتين: (خطأ) He is said that he is rich → He is said to be rich / It is said that he is rich.'
            ], [
              E('It is said that the old house is haunted.', 'يُقال إن البيت القديم مسكون.', 'It is said that + جملة'),
              E('She is believed to have written the letter.', 'يُعتقد أنها كتبت الرسالة.', 'is believed to have + p.p.')
            ])
          ],
          mistakes: [
            M('It is say that the kettle was magic.', 'It is said that the kettle was magic.', 'is + التصريف الثالث said.'),
            M('He is said that he is rich.', 'He is said to be rich.', 'الفاعل + is said to + مصدر.'),
            M('It said that the shop opened last week.', 'It was said that the shop opened last week.', 'الماضي: It was said that.'),
            M('The kettle is believed to belonging to a merchant.', 'The kettle is believed to have belonged to a merchant.', 'الحدث الماضي: to have + التصريف الثالث.')
          ],
          dialogues: [
            DLG('فادي والعجوز', 'بعد أسبوع من شرب الشاي من الغلاية دون نتيجة.', [
              ['فادي', 'It is said that this kettle brings luck, but nothing has happened.', 'يُقال إن هذه الغلاية تجلب الحظ، لكن لم يحدث شيء.'],
              ['العجوز', 'It was believed that anyone who drank from it would become rich. But nobody told you the whole story.', 'كان يُعتقد أن من يشرب منها سيصبح غنياً. لكن لم يخبرك أحد القصة كاملة.'],
              ['فادي', 'What do you mean?', 'ماذا تقصدين؟'],
              ['العجوز', 'It is said that the kettle belonged to a rich merchant, but it is also known that he worked from morning to night.', 'يُقال إن الغلاية كانت تخص تاجراً غنياً، لكن من المعروف أيضاً أنه كان يعمل من الصباح إلى الليل.'],
              ['فادي', 'So the luck was his work?', 'إذن الحظ كان عمله؟'],
              ['العجوز', 'Exactly. Luck is said to come to people who work. Keep the kettle, and keep working.', 'بالضبط. يُقال إن الحظ يأتي لمن يعملون. احتفظ بالغلاية، واستمر في العمل.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: It ____ that the kettle belonged to a rich merchant.', ['is said', 'says', 'is saying', 'said'], 0, 'It is said that + جملة.'),
            X.mcq('vocabulary', 'ما معنى «merchant»؟', ['تاجر', 'غلاية', 'قرية', 'حظ'], 0, 'merchant = شخص يعمل في التجارة.'),
            X.fill('grammar', 'أكمل بالفاعل غير الشخصي:', '____ is believed that the old house is haunted.', 'It', 'المبني للمجهول غير الشخصي يبدأ بـ It.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['Luck', 'is', 'said', 'to', 'come', 'to', 'people', 'who', 'work.'], 'فاعل + is said to + مصدر.'),
            X.translate('ترجم إلى الإنجليزية: «من المعروف أن معظم الأغنياء يعملون بجد.»', 'It is known that most rich people work hard.', 'It is known that + جملة.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'It was believed that the kettle brought luck, but it is known that the merchant worked hard from morning to night.', ['كان يُعتقد أن الغلاية تجلب الحظ، لكن من المعروف أن التاجر كان يعمل بجد من الصباح إلى الليل', 'كان من المعروف أن الغلاية سحرية، لكن الناس اعتقدوا أن التاجر كان كسولاً', 'يُقال إن الغلاية كانت للتاجر، لكن لا أحد يعرف إن كان قد عمل', 'كان يُعتقد أن الحظ يأتي للتاجر دون عمل، وهذا ما حدث فعلاً'], 0, 'It was believed that / it is known that = صيغتان غير شخصيتين.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'He is said that he is rich.', 'He is said to be rich.', 'الفاعل + is said to + مصدر.'),
            X.writing('اكتب ثلاث جمل عن أشياء يُقال أو يُعتقد أنها صحيحة في مدينتك مستخدماً It is said that و sb is believed to.', 14, ['said', 'believed'], 'It is said that the old bridge is more than five hundred years old. The small café near it is believed to make the best tea in town. It is known that the market opens early on Fridays.', 'It is said that + جملة، is believed to + مصدر.'),
            X.speaking('انطق الجملة موضحاً الصيغتين:', 'It is said that the kettle belonged to a merchant, and luck is said to come to people who work.', 'أبرز is said that ثم is said to.')
          ],
          homework: 'اكتب خمس جمل عن أشياء يُقال أو يُعتقد أنها صحيحة في عائلتك أو مدينتك مستخدماً It is said that و sb is said to. ثم شاهد القصة العاشرة في B2 عند 74:27:43.'
        })
      ]
    },
    /* ================= b2-t3: الدورة الثالثة — القصص 11–15 ================= */
    {
      id: 'b2-t3', slug: 'b2-cycle-3-causative-reporting-participles-relatives', icon: 'layers', color: '#92400E',
      ar: 'الدورة الثالثة: التسبيب والنقل والمشاركات والجمل الموصولة', en: 'Cycle 3: Causatives, Reporting, Participles & Relatives',
      desc: 'القصص 11–15 من الفيديو: بائعو الكباب، المخرج النظيف، الابتسامة في رينو، سؤال البرغر، الأسماء التي نسيها — مع get something done / get someone to، وأفعال النقل، وجمل المشاركة، والجمل الموصولة المختصرة وحروف الجر، والأفعال التي يتغير معناها.',
      lessons: [
        L('بائعو الكباب: get something done / get someone to', 'The Kebab Sellers: get something done / get someone to', {
          story: { n: 11, t: 269472, titleEn: 'The Kebab Sellers', titleAr: 'بائعو الكباب', book: 'The Power of Habit', rule: 'get something done, get someone to' },
          objectives: [
            'تكوين get + الشيء + التصريف الثالث للتعبير عن خدمة ينجزها شخص آخر.',
            'تكوين get + شخص + to + مصدر للتعبير عن إقناع شخص بفعل شيء.',
            'التمييز بين have something done و get something done (رسمي / غير رسمي).',
            'استخدام التركيبين في الأزمنة المختلفة لوصف تغييرات في مكان أو عمل.'
          ],
          sections: [
            S('get something done / get someone to do: أنجز لي شيئاً / أقنعته أن يفعل', [
              'get + المفعل + التصريف الثالث = جعل الشيء يُفعل، غالباً بواسطة شخص آخر (خدمة أو إصلاح): I got the sign repainted. = جعلت اللافتة تُعاد طلاؤها. / We got new lights installed. / He got the window cleaned. وهي مثل have something done لكنها أكثر غير رسمية في الكلام.',
              'get + شخص + to + مصدر = أقنع شخصاً أو حفّزه على فعل شيء: I got my son to open the window. = أقنعت ابني أن يفتح النافذة. / She got him to explain the habit. / Can you get the chef to cook here?',
              'الأزمنة: gets / got / has got / will get + المفعول + التصريف الثالث، و gets / got / will get + شخص + to + مصدر: He got the grill moved. / He will get a famous chef to cook here. / He has got the menu changed.',
              'أخطاء شائعة: (خطأ) got the sign repaint → got the sign repainted (التصريف الثالث). (خطأ) got my son open → got my son to open (to قبل المصدر). (خطأ) got installed new lights → got new lights installed (الترتيب: شيء ثم التصريف الثالث). (خطأ) have my son to help → have my son help (have + شخص + مصدر بلا to، بخلاف get).'
            ]),
            S('قصة قصيرة: بائعو الكباب', [
              'Hassan had sold kebabs on the same street for fifteen years. The shop was famous, but lately fewer people came. \"Get the sign repainted,\" his daughter Layla said. So he got the old sign repainted in bright yellow. Then he got the windows cleaned and got new lights installed. Business improved a little, but not enough. \"You should get people to smell the food before they see it,\" Layla said. Hassan laughed, but he got his son to open the window every evening and got the grill moved closer to the door. The smell of hot bread and grilled meat reached the street. He also got a small speaker fixed so music played outside. \"It is like a habit,\" Layla explained. \"The smell is the cue, the music is the routine, and the warm bread is the reward.\" A month later, there was a line outside the shop. An old customer asked, \"What happened? Did you get a famous chef to cook here?\" Hassan smiled: \"No, I got the small things done, and I got my family to help me.\"',
              'باع حسن الكباب في الشارع نفسه خمسة عشر عاماً. كان المتجر مشهوراً، لكن في الآونة الأخيرة كان قليلون يأتون. قالت ابنته ليلى: «اجعل اللافتة تُعاد طلاؤها». فجعل اللافتة القديمة تُعاد طلاؤها بالأصفر اللامع. ثم جعل النوافذ تُنظَّف والأضواء الجديدة تُركَّب. تحسّن العمل قليلاً، لكن ليس بما يكفي. قالت ليلى: «عليك أن تجعل الناس يشمّون الطعام قبل أن يروه». ضحك حسن، لكنه أقنع ابنه أن يفتح النافذة كل مساء وجعل المشواة تُنقل أقرب إلى الباب. وصلت رائحة الخبز الساخن واللحم المشوي إلى الشارع. كما جعل مكبر صوت صغيراً يُصلَح حتى تُعزف الموسيقى في الخارج. شرحت ليلى: «إنها مثل العادة. الرائحة هي المثير، والموسيقى هي الروتين، والخبز الدافئ هو المكافأة». بعد شهر، كان هناك صف خارج المتجر. سأل زبون قديم: «ماذا حدث؟ هل جعلت شيفاً مشهوراً يطبخ هنا؟» ابتسم حسن: «لا، جعلت الأشياء الصغيرة تُنجز، وأقنعت أسرتي بمساعدتي».',
              'لاحظ: got the sign repainted / got the windows cleaned / got new lights installed / got the grill moved / got a small speaker fixed / got the small things done (get + شيء + التصريف الثالث)، got his son to open / got people to smell / got a famous chef to cook / got my family to help (get + شخص + to + مصدر).',
            ])
          ],
          examples: [
            E('I got the sign repainted in bright yellow.', 'جعلت اللافتة تُعاد طلاؤها بالأصفر اللامع.', 'get + شيء + التصريف الثالث'),
            E('I got my son to open the window every evening.', 'أقنعت ابني أن يفتح النافذة كل مساء.', 'get + شخص + to + مصدر'),
            E('Did you get a famous chef to cook here?', 'هل جعلت شيفاً مشهوراً يطبخ هنا؟', 'get + شخص + to + مصدر (سؤال)'),
            E('They got new lights installed in the shop.', 'جعلوا أضواء جديدة تُركَّب في المتجر.', 'خدمة ينجزها آخرون'),
            E('She got him to explain the habit.', 'أقنعته أن يشرح العادة.', 'get + him + to + مصدر')
          ],
          pron: [
            P('kebab', '/kɪˈbɑːb/', 'كِ-باب', 'النبر على الثاني'),
            P('grill', '/ɡrɪl/', 'گرِل', 'الحركة /ɪ/ قصيرة'),
            P('repaint', '/ˌriːˈpeɪnt/', 'ري-پَينت', 'النبر على الثاني'),
            P('install', '/ɪnˈstɔːl/', 'إن-ستول', 'النبر على الثاني'),
            P('chef', '/ʃef/', 'شِف', 'الحركة /e/'),
            P('window', '/ˈwɪndoʊ/', 'وِن-دو', 'النبر على الأول')
          ],
          vocab: [
            V('kebab', 'كباب', 'اسم', '/kɪˈbɑːb/', 'Hassan sold kebabs on the same street for fifteen years.', 'باع حسن الكباب في الشارع نفسه خمسة عشر عاماً.'),
            V('grill', 'مشواة / يشوي', 'اسم / فعل', '/ɡrɪl/', 'He got the grill moved closer to the door.', 'جعل المشواة تُنقل أقرب إلى الباب.'),
            V('repaint', 'يعيد الطلاء', 'فعل', '/ˌriːˈpeɪnt/', 'He got the old sign repainted.', 'جعل اللافتة القديمة تُعاد طلاؤها.'),
            V('install', 'يركّب / يثبّت', 'فعل', '/ɪnˈstɔːl/', 'They got new lights installed.', 'جعلوا أضواء جديدة تُركَّب.'),
            V('smell', 'رائحة / يشم', 'اسم / فعل', '/smel/', 'The smell of hot bread reached the street.', 'وصلت رائحة الخبز الساخن إلى الشارع.'),
            V('cue', 'مثير / إشارة', 'اسم', '/kjuː/', 'The smell is the cue, the music is the routine.', 'الرائحة هي المثير، والموسيقى هي الروتين.'),
            V('reward', 'مكافأة', 'اسم', '/rɪˈwɔːrd/', 'The warm bread is the reward.', 'الخبز الدافئ هو المكافأة.'),
            V('chef', 'شيف / طاهٍ محترف', 'اسم', '/ʃef/', 'Did you get a famous chef to cook here?', 'هل جعلت شيفاً مشهوراً يطبخ هنا؟')
          ],
          grammar: [
            G('get something done / get someone to', 'get something done / get someone to', [
              'get + شيء + التصريف الثالث = جعل الشيء يُفعل (خدمة): I got the sign repainted. / They got new lights installed. (مثل have something done لكن أغير رسمية).',
              'get + شخص + to + مصدر = أقنع شخصاً بفعل شيء: I got my son to open the window. / She got him to explain.',
              'الأزمنة: got / gets / will get / has got + المفعول + p.p. أو + شخص + to + مصدر. ولا نخلط مع have: have + شخص + مصدر بلا to (have my son help)، بينما get تأخذ to (got my son to help).'
            ], [
              E('I got my hair cut last week.', 'قصّرت شعري الأسبوع الماضي (عند مصفف).', 'get + شيء + p.p.'),
              E('She got her brother to carry the bags.', 'أقنعت أخاها بحمل الأكياس.', 'get + شخص + to + مصدر')
            ])
          ],
          mistakes: [
            M('I got the sign repaint.', 'I got the sign repainted.', 'get + شيء + التصريف الثالث.'),
            M('I got my son open the window.', 'I got my son to open the window.', 'get + شخص + to + مصدر.'),
            M('I got installed new lights.', 'I got new lights installed.', 'الترتيب: الشيء أولاً ثم التصريف الثالث.'),
            M('I have my son to help me.', 'I have my son help me.', 'have + شخص + مصدر بلا to (بخلاف get).')
          ],
          dialogues: [
            DLG('حسن وليلى', 'في المتجر بعد شهر من التغييرات.', [
              ['حسن', 'Layla, I got the sign repainted and the windows cleaned, but still few people come.', 'ليلى، جعلت اللافتة تُعاد طلاؤها والنوافذ تُنظَّف، لكن ما زال قليلاً من الناس يأتون.'],
              ['ليلى', 'You should get people to smell the food before they see it. Get the grill moved closer to the door.', 'عليك أن تجعل الناس يشمّون الطعام قبل أن يروه. اجعل المشواة تُنقل أقرب إلى الباب.'],
              ['حسن', 'And the music?', 'والموسيقى؟'],
              ['ليلى', 'Get a small speaker fixed outside. The smell is the cue, the music is the routine, the warm bread is the reward.', 'اجعل مكبر صوت صغيراً يُصلَح في الخارج. الرائحة هي المثير، والموسيقى هي الروتين، والخبز الدافئ هو المكافأة.'],
              ['حسن', 'So I got the small things done, and now there is a line outside!', 'إذن جعلت الأشياء الصغيرة تُنجز، والآن هناك صف خارج المتجر!'],
              ['ليلى', 'Exactly. Did anyone ask if you got a famous chef to cook here?', 'بالضبط. هل سأل أحد إن كنت جعلت شيفاً مشهوراً يطبخ هنا؟'],
              ['حسن', 'Yes! And I said: no, I got my family to help me.', 'نعم! وقلت: لا، أقنعت أسرتي بمساعدتي.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: I got the sign ____ in bright yellow.', ['repainted', 'repaint', 'repainting', 'to repaint'], 0, 'get + شيء + التصريف الثالث.'),
            X.mcq('vocabulary', 'ما معنى «cue» في العادات؟', ['مثير / إشارة تبدأ السلوك', 'مكافأة', 'عقاب', 'راحة'], 0, 'cue = الإشارة التي تدفعك لبدء الروتين.'),
            X.fill('grammar', 'أكمل بالشكل الصحيح بعد get + شخص:', 'She got him ____ the habit. (explain)', 'to explain', 'get + شخص + to + مصدر.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['I', 'got', 'new', 'lights', 'installed', 'in', 'the', 'shop.'], 'get + شيء + التصريف الثالث.'),
            X.translate('ترجم إلى الإنجليزية: «أقنعت ابني أن يفتح النافذة.»', 'I got my son to open the window.', 'get + شخص + to + مصدر.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Hassan got the sign repainted and the grill moved, and he got his son to open the window so people could smell the food.', ['جعل حسن اللافتة تُعاد طلاؤها والمشواة تُنقل، وأقنع ابنه أن يفتح النافذة حتى يشمّ الناس الطعام', 'أصلح حسن اللافتة والمشواة بنفسه وطلب من ابنه إغلاق النافذة', 'أقنع حسن ابنه أن يبيع الكباب في الشارع بدلاً منه', 'جعل حسن شيفاً مشهوراً يطبخ في المتجر بعد أن نقل المشواة'], 0, 'got ... repainted / moved = خدمة، got his son to open = إقناع.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'I got installed new lights.', 'I got new lights installed.', 'الترتيب: الشيء ثم التصريف الثالث.'),
            X.writing('اكتب ثلاث جمل عن أشياء أصلحتها أو رتّبتها في بيتك مستخدماً get something done و get someone to.', 14, ['got', 'get'], 'Last week, I got my desk repaired by a carpenter. I also got my brother to paint the wall with me. Next month, we will get the old door fixed, and I will get my sister to help me choose a color.', 'get + شيء + p.p.، get + شخص + to + مصدر.'),
            X.speaking('انطق الجملة موضحاً من فعل ماذا:', 'I got the sign repainted, and I got my son to open the window.', 'أبرز repainted (خدمة) ثم to open (إقناع).')
          ],
          homework: 'اكتب خمس جمل عن خدمات وإصلاحات وأشخاص أقنعتهم بمساعدتك مستخدماً get something done و get someone to. ثم شاهد القصة الحادية عشرة في B2 عند 74:51:12.'
        }),

        L('المخرج النظيف: أفعال النقل', 'The Clean Way Out: Reporting Verbs', {
          story: { n: 12, t: 270973, titleEn: 'The Clean Way Out', titleAr: 'المخرج النظيف', book: 'How the Mighty Fall', rule: 'Reporting Verbs' },
          objectives: [
            'استخدام أفعال النقل مع that + جملة: admit, deny, explain, insist, promise.',
            'استخدام أفعال النقل مع -ing: admit, deny, suggest.',
            'استخدام أفعال النقل مع to + مصدر: refuse, offer, agree, promise.',
            'استخدام أفعال النقل مع شخص: warn / advise / ask + person + to.',
            'التمييز بين أنماط أفعال النقل وتجنب الصيغة الخاطئة.'
          ],
          sections: [
            S('أفعال النقل وأنماطها: من قال ماذا؟', [
              'أفعال + that + جملة: admit that (يعترف بأن)، deny that (ينكر أن)، explain that (يشرح أن)، insist that (يصرّ على أن)، complain that (يشكو من أن)، promise that: She explained that one product contained a dangerous chemical. / He admitted that he had made a mistake. / He insisted that the product was safe.',
              'أفعال + -ing: admit + -ing (يعترف بفعل)، deny + -ing (ينكر)، suggest + -ing (يقترح)، recommend + -ing: He denied making a mistake. / He admitted making a mistake. / He suggested stopping the product. (وليس (خطأ) suggested to stop).',
              'أفعال + to + مصدر: refuse to (يرفض)، offer to (يعرض)، agree to (يوافق)، promise to (يعد): Salim refused to listen. / Some managers offered to hide the bottles. / He promised to write to every customer. / He agreed to pay for the checks.',
              'أفعال + شخص + to: warn sb to (يحذر)، advise sb to (ينصح)، ask sb to (يطلب)، tell sb to: Mona warned him to check the records. / Mona advised him to speak honestly. / She asked him to act quickly.'
            ]),
            S('قصة قصيرة: المخرج النظيف', [
              'Salim ran a family company that sold cleaning products. For years, it was successful. One Friday, a young chemist named Mona asked to speak with him. She explained that one product contained a dangerous chemical. Salim refused to listen. \"We have sold it for ten years,\" he said. \"Nobody complained.\" Mona warned him to check the records. The next week, a customer complained that her son had become sick. Salim denied the problem at first. He insisted that the product was safe. But the records showed the truth. On Monday, he called a meeting. \"I admit that I made a mistake,\" he said quietly. \"I suggest that we stop the product today.\" Some managers offered to hide the bottles, but Salim refused to do it. He promised to write to every customer, and he agreed to pay for the medical checks. Mona advised him to speak honestly on the news. It was hard, but the company survived. Two years later, a reporter asked Salim what had happened. \"I learned that hiding is expensive,\" he said. \"The clean way out is the truth.\"',
              'كان سالم يدير شركة عائلية تبيع منتجات تنظيف. لسنوات، كانت ناجحة. في يوم جمعة، طلبت كيميائية شابة اسمها منى الحديث معه. شرحت أن أحد المنتجات يحتوي مادة كيميائية خطرة. رفض سالم الاستماع. قال: «نبيعه منذ عشر سنوات. لم يشكُ أحد». حذّرته منى أن يفحص السجلات. في الأسبوع التالي، اشتكت زبونة أن ابنها مرض. أنكر سالم المشكلة في البداية. أصرّ على أن المنتج آمن. لكن السجلات أظهرت الحقيقة. في يوم الاثنين، دعا إلى اجتماع. قال بهدوء: «أعترف بأنني ارتكبت خطأً. أقترح أن نوقف المنتج اليوم». عرض بعض المديرين إخفاء الزجاجات، لكن سالم رفض ذلك. وعد بمراسلة كل زبون، ووافق على دفع تكاليف الفحوص الطبية. نصحت منى أن يتحدث بصدق في الأخبار. كان صعباً، لكن الشركة نجت. بعد سنتين، سأله مراسل عما حدث. قال: «تعلمت أن الإخفاء مكلف. المخرج النظيف هو الحقيقة».',
              'لاحظ: explained that / complained that / insisted that / admitted that / suggested that (فعل + that)، denied the problem / refused to listen / offered to hide / promised to write / agreed to pay / advised him to speak (رفض/عرض/وعد/وافق/نصح + أنماطها)، warned him to check (warn + شخص + to).',
            ])
          ],
          examples: [
            E('She explained that one product contained a dangerous chemical.', 'شرحت أن أحد المنتجات يحتوي مادة كيميائية خطرة.', 'explain + that'),
            E('Salim refused to listen.', 'رفض سالم الاستماع.', 'refuse + to + مصدر'),
            E('Mona warned him to check the records.', 'حذّرته منى أن يفحص السجلات.', 'warn + شخص + to'),
            E('He admitted that he had made a mistake.', 'اعترف بأنه ارتكب خطأً.', 'admit + that'),
            E('He suggested stopping the product.', 'اقترح إيقاف المنتج.', 'suggest + -ing')
          ],
          pron: [
            P('chemist', '/ˈkemɪst/', 'كِ-مِست', 'النبر على الأول'),
            P('complain', '/kəmˈpleɪn/', 'كَم-پلَين', 'النبر على الثاني'),
            P('deny', '/dɪˈnaɪ/', 'دِ-ناي', 'النبر على الثاني'),
            P('admit', '/ədˈmɪt/', 'أَد-مِت', 'النبر على الثاني'),
            P('suggest', '/səˈdʒest/', 'سَ-جِست', 'النبر على الثاني'),
            P('survive', '/sərˈvaɪv/', 'سَر-ڤايف', 'النبر على الثاني')
          ],
          vocab: [
            V('chemist', 'كيميائي', 'اسم', '/ˈkemɪst/', 'A young chemist named Mona asked to speak with him.', 'طلبت كيميائية شابة اسمها منى الحديث معه.'),
            V('complain', 'يشكو', 'فعل', '/kəmˈpleɪn/', 'A customer complained that her son had become sick.', 'اشتكت زبونة أن ابنها مرض.'),
            V('deny', 'ينكر', 'فعل', '/dɪˈnaɪ/', 'Salim denied the problem at first.', 'أنكر سالم المشكلة في البداية.'),
            V('admit', 'يعترف', 'فعل', '/ədˈmɪt/', 'I admit that I made a mistake.', 'أعترف بأنني ارتكبت خطأً.'),
            V('suggest', 'يقترح', 'فعل', '/səˈdʒest/', 'He suggested stopping the product.', 'اقترح إيقاف المنتج.'),
            V('warn', 'يحذّر', 'فعل', '/wɔːrn/', 'Mona warned him to check the records.', 'حذّرته منى أن يفحص السجلات.'),
            V('survive', 'ينجو / يستمر', 'فعل', '/sərˈvaɪv/', 'The company survived after the truth was told.', 'نجت الشركة بعد أن قيلت الحقيقة.'),
            V('product', 'منتج', 'اسم', '/ˈprɑːdʌkt/', 'One product contained a dangerous chemical.', 'كان أحد المنتجات يحتوي مادة خطرة.')
          ],
          grammar: [
            G('أفعال النقل', 'Reporting Verbs', [
              'مع that: admit / deny / explain / insist / complain / promise + that + جملة: He admitted that he had made a mistake. / She explained that the product was dangerous.',
              'مع -ing: admit / deny / suggest / recommend + -ing: He denied making a mistake. / He suggested stopping the product. (لا: suggested to stop).',
              'مع to: refuse / offer / agree / promise + to + مصدر: He refused to listen. / He agreed to pay. / ومع شخص: warn / advise / ask + sb + to: She warned him to check the records.'
            ], [
              E('He denied stealing the money.', 'أنكر أنه سرق المال.', 'deny + -ing'),
              E('She advised me to see a doctor.', 'نصحتني أن أرى طبيباً.', 'advise + شخص + to')
            ])
          ],
          mistakes: [
            M('He denied to make a mistake.', 'He denied making a mistake.', 'deny + -ing.'),
            M('He suggested to stop the product.', 'He suggested stopping the product.', 'suggest + -ing.'),
            M('She warned him checking the records.', 'She warned him to check the records.', 'warn + شخص + to + مصدر.'),
            M('He explained that the product contains a chemical.', 'He explained that the product contained a chemical.', 'تراجع الزمن في الكلام المنقول: contains → contained.')
          ],
          dialogues: [
            DLG('سالم ومنى', 'في اجتماع يوم الاثنين.', [
              ['منى', 'Salim, the records show that one product contained a dangerous chemical.', 'سالم، تُظهر السجلات أن أحد المنتجات كان يحتوي مادة كيميائية خطرة.'],
              ['سالم', 'I admit that I made a mistake. I refused to listen last week.', 'أعترف بأنني ارتكبت خطأً. رفضت الاستماع الأسبوع الماضي.'],
              ['منى', 'What do you suggest now?', 'ماذا تقترح الآن؟'],
              ['سالم', 'I suggest stopping the product today. Some managers offered to hide the bottles, but I refused.', 'أقترح إيقاف المنتج اليوم. عرض بعض المديرين إخفاء الزجاجات، لكنني رفضت.'],
              ['منى', 'You also promised to write to every customer, right?', 'ووعدت أيضاً بمراسلة كل زبون، صحيح؟'],
              ['سالم', 'Yes, and I agreed to pay for the medical checks. The clean way out is the truth.', 'نعم، ووافقت على دفع تكاليف الفحوص الطبية. المخرج النظيف هو الحقيقة.'],
              ['منى', 'Then I advise you to speak honestly on the news tonight.', 'إذن أنصحك أن تتحدث بصدق في الأخبار الليلة.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: He ____ making a mistake.', ['denied', 'denied to', 'refused', 'suggested to'], 0, 'deny + -ing.'),
            X.mcq('vocabulary', 'ما معنى «admit»؟', ['يعترف', 'ينكر', 'يقترح', 'يحذّر'], 0, 'admit = يعترف بأن شيئاً صحيح أو أنه فعله.'),
            X.fill('grammar', 'أكمل بالفعل (check) بعد warn + شخص:', 'Mona warned him ____ the records.', 'to check', 'warn + شخص + to + مصدر.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['He', 'suggested', 'stopping', 'the', 'product', 'today.'], 'suggest + -ing.'),
            X.translate('ترجم إلى الإنجليزية: «رفض سالم الاستماع.»', 'Salim refused to listen.', 'refuse + to + مصدر.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Salim denied the problem at first, but later he admitted that he had made a mistake and suggested stopping the product.', ['أنكر سالم المشكلة في البداية، لكنه اعترف لاحقاً بأنه ارتكب خطأً واقترح إيقاف المنتج', 'اعترف سالم بالمشكلة فوراً واقترح الاستمرار في بيع المنتج', 'أنكر سالم المشكلة نهائياً ولم يغيّر رأيه', 'اقترح سالم إخفاء الزجاجات لكن المديرين رفضوا'], 0, 'denied = أنكر، admitted that = اعترف، suggested stopping = اقترح الإيقاف.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'He suggested to stop the product.', 'He suggested stopping the product.', 'suggest + -ing.'),
            X.writing('اكتب ثلاث جمل تنقل فيها ما قاله أشخاص مستخدماً أفعال نقل مختلفة (admit, suggest, warn).', 14, ['admitted', 'suggested'], 'My friend admitted that he had forgotten my book. He suggested meeting after school to return it. My teacher warned us to check our answers before the exam.', 'admit + that، suggest + -ing، warn + شخص + to.'),
            X.speaking('انطق الجملة موضحاً النقل:', 'Mona explained that the product was dangerous, warned him to check the records, and advised him to speak honestly.', 'أبرز explained that ثم warned him to ثم advised him to.')
          ],
          homework: 'اكتب خمس جمل تنقل فيها كلاماً حقيقياً استخدمت فيه أفعال نقل مختلفة مع أنماطها الصحيحة. ثم شاهد القصة الثانية عشرة في B2 عند 75:16:13.'
        }),

        L('الابتسامة في رينو: جمل المشاركة', 'The Smile in Reno: Participle Clauses', {
          story: { n: 13, t: 272490, titleEn: 'The Smile in Reno', titleAr: 'الابتسامة في رينو', book: 'The Obstacle Is the Way', rule: 'Participle Clauses' },
          objectives: [
            'استخدام جمل المشاركة الحاضرة (-ing) للتعبير عن فعل يحدث في الوقت نفسه أو سبباً.',
            'استخدام جمل المشاركة الماضية (-ed) للتعبير عن المبني للمجهول.',
            'استخدام جمل المشاركة التامة (having + p.p.) لفعل اكتمل قبل الفعل الرئيسي.',
            'تجنب المشاركة المعلّقة (dangling participle) وضمان تطابق الفاعل.'
          ],
          sections: [
            S('جمل المشاركة: اختصار الجملة الموصولة أو الظرفية', [
              'المشاركة الحاضرة (-ing) تعبّر عن فعل نشط يقوم به فاعل الجملة الرئيسي: Walking into the casino, he felt nervous. = وهو يدخل الكازينو، شعر بالتوتر (هو من دخل وشعر). / Seeing his last chip disappear, he smiled. / Holding two good cards, he felt sure of winning.',
              'المشاركة الماضية (-ed) تعبّر عن المبني للمجهول: Surprised by his own smile, he realized something. = وقد فوجئ بابتسامته، أدرك شيئاً (هو من فُوجئ). / Given your smile, I think you are right. / Faced with a problem, he stayed calm.',
              'المشاركة التامة (having + p.p.) تعبّر عن فعل اكتمل قبل الفعل الرئيسي: Having studied their faces for an hour, he decided to wait. = بعد أن درس وجوههم ساعة، قرر أن ينتظر. / Having lost the game, he knew more about himself.',
              'المشاركة المعلّقة خطأ شائع: يجب أن يكون فاعل المشاركة هو فاعل الجملة الرئيسية: (خطأ) Walking into the casino, the lights were bright → Walking into the casino, he saw the bright lights. (لأن الأضواء لا تمشي). ولا نخلط -ing بـ -ed حسب الفاعل: (خطأ) Surprised his own smile → Surprised by his own smile.'
            ]),
            S('قصة قصيرة: الابتسامة في رينو', [
              'Walking into a small casino in Reno, Tariq felt nervous. He had saved for months to play in one big game. Sitting at the table, he watched the other players quietly. Losing the first games, he learned something important: the players who won were not the loudest ones. They were the calmest. Having studied their faces for an hour, he decided to wait. Then the big hand came. Holding two good cards, he felt sure of winning. But the last card fell, and he lost. Seeing his last chip disappear, he smiled. Surprised by his own smile, he realized something: the loss was not the end. Having lost the game, he now knew more about himself than the winners. He walked out of the casino, bought a small notebook, and wrote three pages about his mistakes. Facing his father that night, he said, \"I lost the game, but I won a lesson.\" His father laughed. \"Given your smile, I think you are right.\"',
              'وهو يدخل كازينو صغيراً في رينو، شعر طارق بالتوتر. كان قد ادخر أشهراً ليلعب في مباراة كبيرة واحدة. وهو جالس على الطاولة، راقب اللاعبين الآخرين بهدوء. وهو يخسر المباريات الأولى، تعلم شيئاً مهماً: اللاعبون الذين فازوا لم يكونوا الأعلى صوتاً. كانوا الأهدأ. بعد أن درس وجوههم ساعة، قرر أن ينتظر. ثم جاءت الجولة الكبيرة. وهو يحمل ورقتين جيدتين، شعر بالتأكد من الفوز. لكن الورقة الأخيرة سقطت، وخسر. وهو يرى آخر شريحة له تختفي، ابتسم. وقد فوجئ بابتسامته، أدرك شيئاً: الخسارة ليست النهاية. بعد أن خسر المباراة، عرف الآن عن نفسه أكثر من الفائزين. خرج من الكازينو، واشترى دفتراً صغيراً، وكتب ثلاث صفحات عن أخطائه. وهو يواجه والده تلك الليلة، قال: «خسرت المباراة، لكنني كسبت درساً». ضحك والده: «بالنظر إلى ابتسامتك، أظنك محق».',
              'لاحظ: Walking into..., Sitting at..., Losing the first games، Holding two good cards، Seeing his last chip، Facing his father (مشاركة حاضرة -ing لفعل نشط)، Having studied، Having lost (مشاركة تامة = بعد أن)، Surprised by his own smile، Given your smile، Faced with a problem (مشاركة ماضية -ed للمجهول).',
            ])
          ],
          examples: [
            E('Walking into the casino, he felt nervous.', 'وهو يدخل الكازينو، شعر بالتوتر.', 'مشاركة حاضرة -ing'),
            E('Having studied their faces, he decided to wait.', 'بعد أن درس وجوههم، قرر أن ينتظر.', 'مشاركة تامة having + p.p.'),
            E('Surprised by his own smile, he realized something.', 'وقد فوجئ بابتسامته، أدرك شيئاً.', 'مشاركة ماضية -ed (مجهول)'),
            E('Holding two good cards, he felt sure of winning.', 'وهو يحمل ورقتين جيدتين، شعر بالتأكد من الفوز.', 'فعلان لنفس الفاعل'),
            E('Given your smile, I think you are right.', 'بالنظر إلى ابتسامتك، أظنك محق.', 'مشاركة ماضية مع فاعل الجملة الرئيسي')
          ],
          pron: [
            P('casino', '/kəˈsiːnoʊ/', 'كَ-سي-نو', 'النبر على الثاني'),
            P('nervous', '/ˈnɜːrvəs/', 'نِر-ڤَس', 'النبر على الأول'),
            P('chip', '/tʃɪp/', 'تشِپ', 'الحركة /ɪ/ قصيرة'),
            P('calm', '/kɑːm/', 'كام', 'حرف l صامت'),
            P('realize', '/ˈriːəlaɪz/', 'ري-أَ-لايز', 'النبر على الأول'),
            P('smile', '/smaɪl/', 'سمايل', 'الحركة /aɪ/')
          ],
          vocab: [
            V('casino', 'كازينو', 'اسم', '/kəˈsiːnoʊ/', 'He walked into a small casino in Reno.', 'دخل كازينو صغيراً في رينو.'),
            V('chip', 'شريحة / رقاقة', 'اسم', '/tʃɪp/', 'Seeing his last chip disappear, he smiled.', 'وهو يرى آخر شريحة له تختفي، ابتسم.'),
            V('calm', 'هادئ', 'صفة', '/kɑːm/', 'The players who won were the calmest ones.', 'اللاعبون الذين فازوا كانوا الأهدأ.'),
            V('realize', 'يدرك / يدرك', 'فعل', '/ˈriːəlaɪz/', 'He realized that the loss was not the end.', 'أدرك أن الخسارة ليست النهاية.'),
            V('loss', 'خسارة', 'اسم', '/lɔːs/', 'The loss was not the end.', 'لم تكن الخسارة النهاية.'),
            V('smile', 'ابتسامة / يبتسم', 'اسم / فعل', '/smaɪl/', 'Surprised by his own smile, he laughed.', 'فوجئ بابتسامته فضحك.'),
            V('notebook', 'دفتر', 'اسم', '/ˈnoʊtbʊk/', 'He bought a small notebook and wrote about his mistakes.', 'اشترى دفتراً صغيراً وكتب عن أخطائه.'),
            V('mistake', 'خطأ', 'اسم', '/mɪˈsteɪk/', 'He wrote three pages about his mistakes.', 'كتب ثلاث صفحات عن أخطائه.')
          ],
          grammar: [
            G('جمل المشاركة', 'Participle Clauses', [
              '-ing = فعل نشط يقوم به فاعل الجملة الرئيسي: Walking into the casino, he felt nervous. / Holding two cards, he felt sure. (الفاعل واحد).',
              '-ed = مبني للمجهول: Surprised by his smile, he realized... / Given your smile, I think... / Faced with a problem, he stayed calm.',
              'having + p.p. = فعل اكتمل قبل الفعل الرئيسي: Having studied their faces, he decided to wait. / Having lost the game, he knew more about himself. وتجنب المشاركة المعلّقة: (خطأ) Walking into the casino, the lights were bright → Walking into the casino, he saw the bright lights.'
            ], [
              E('Opening the door, she found a letter.', 'وهي تفتح الباب، وجدت رسالة.', 'مشاركة -ing'),
              E('Tired after the trip, they went to bed early.', 'وقد تعبوا بعد الرحلة، ناموا مبكراً.', 'مشاركة -ed')
            ])
          ],
          mistakes: [
            M('Walking into the casino, the lights were bright.', 'Walking into the casino, he saw the bright lights.', 'فاعل المشاركة يجب أن يكون فاعل الجملة الرئيسية.'),
            M('Surprised his own smile, he laughed.', 'Surprised by his own smile, he laughed.', 'نحتاج by مع المشاركة الماضية هنا.'),
            M('Walked into the casino, he felt nervous.', 'Walking into the casino, he felt nervous.', 'الفعل النشط يحتاج -ing.'),
            M('Having lose the game, he knew more about himself.', 'Having lost the game, he knew more about himself.', 'having + التصريف الثالث.')
          ],
          dialogues: [
            DLG('طارق ووالده', 'في البيت بعد عودته من رينو.', [
              ['الوالد', 'So you lost the game in Reno. How do you feel?', 'إذن خسرت المباراة في رينو. كيف تشعر؟'],
              ['طارق', 'Seeing my last chip disappear, I smiled. Surprised by my own smile, I realized something.', 'وأنا أرى آخر شريحة تختفي، ابتسمت. وقد فوجئت بابتسامتي، أدركت شيئاً.'],
              ['الوالد', 'What did you realize?', 'ماذا أدركت؟'],
              ['طارق', 'Having studied the other players, I knew that the calmest ones win. Having lost, I now know more about myself.', 'بعد أن درست اللاعبين الآخرين، عرفت أن الأهدأ هم من يفوزون. وبعد أن خسرت، أعرف الآن عن نفسي أكثر.'],
              ['الوالد', 'And what will you do now?', 'وماذا ستفعل الآن؟'],
              ['طارق', 'I bought a notebook and wrote about my mistakes. Given your smile now, I think you understand.', 'اشتريت دفتراً وكتبت عن أخطائي. بالنظر إلى ابتسامتك الآن، أظن أنك تفهم.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: ____ into the casino, he felt nervous.', ['Walking', 'Walked', 'To walk', 'Walk'], 0, 'فعل نشط مع فاعل الجملة → مشاركة حاضرة -ing.'),
            X.mcq('vocabulary', 'ما معنى «calm»؟', ['هادئ', 'غاضب', 'خائف', 'سريع'], 0, 'calm = هادئ أو مطمئن.'),
            X.fill('grammar', 'أكمل بالمشاركة التامة للفعل (lose):', '____ the game, he knew more about himself.', 'Having lost', 'having + التصريف الثالث = فعل اكتمل قبل الفعل الرئيسي.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['Surprised', 'by', 'his', 'own', 'smile,', 'he', 'realized', 'something.'], 'مشاركة -ed + جملة رئيسية.'),
            X.translate('ترجم إلى الإنجليزية: «بعد أن درس وجوههم، قرر أن ينتظر.»', 'Having studied their faces, he decided to wait.', 'مشاركة تامة having + p.p.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Having studied their faces for an hour, he decided to wait; but seeing his last chip disappear, he smiled.', ['بعد أن درس وجوههم ساعة، قرر أن ينتظر؛ لكن وهو يرى آخر شريحة تختفي، ابتسم', 'بعد أن خسر كل شرائحه، غادر الكازينو دون أن ينظر إلى اللاعبين', 'قرر أن يلعب فوراً لأنه لم يدرس وجوههم، ثم ابتسم للفوز', 'ابتسم لأنه فاز بكل الشرائح بعد ساعة من الانتظار'], 0, 'Having studied = بعد الدراسة، seeing = وهو يرى.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'Walking into the casino, the lights were bright.', 'Walking into the casino, he saw the bright lights.', 'فاعل المشاركة يجب أن يكون فاعل الجملة الرئيسية.'),
            X.writing('اكتب ثلاث جمل عن يوم في حياتك مستخدماً جمل المشاركة (-ing و -ed و having + p.p.).', 14, ['walking', 'having'], 'Walking home yesterday, I saw an old friend. Surprised by his new look, I stopped to talk. Having finished our conversation, I ran home because it was late.', '-ing للفعل النشط، -ed للمجهول، having + p.p. للأسبق.'),
            X.speaking('انطق الجملة موضحاً تسلسل الأفعال:', 'Having studied their faces, he decided to wait; holding two good cards, he felt sure; but seeing his last chip disappear, he smiled.', 'خذ نفساً قصيراً بعد كل مشاركة.')
          ],
          homework: 'اكتب خمس جمل عن أحداث في يومك مستخدماً جمل المشاركة الثلاث (-ing، -ed، having + p.p.). ثم شاهد القصة الثالثة عشرة في B2 عند 75:41:30.'
        }),

        L('سؤال البرغر: الجمل الموصولة المختصرة وحروف الجر', 'The Hamburger Question: Reduced & Prepositional Relatives', {
          story: { n: 14, t: 275210, titleEn: 'The Hamburger Question', titleAr: 'سؤال البرغر', book: 'Rich Dad Poor Dad', rule: 'Reduced & Prepositional Relatives' },
          objectives: [
            'اختصار الجملة الموصولة: who/which + be + participle → المشاركة فقط.',
            'استخدام الجمل الموصولة بحرف جر: from which, in which, to whom, for whom.',
            'التمييز بين الأسلوب الرسمي (preposition + which/whom) وغير الرسمي (which ... from).',
            'استخدام that بعد حذف حرف الجر بشكل خاطئ وتصحيحه.'
          ],
          sections: [
            S('اختصار الجملة الموصولة وحروف الجر', [
              'الجملة الموصولة المحدِّدة can be reduced: who / which + be + participle → نحذف who/which + be: The menu which was written on the wall → the menu written on the wall. / The man who was standing near the fridge → the man standing near the fridge. / The money which was saved for college → the money saved for college.',
              'إذا كان الفعل غير be: who + فعل نشط → -ing: The customers who were waiting → the customers waiting. وإذا كان مجهولاً: -ed: The question which was asked → the question asked.',
              'الجمل الموصولة بحرف جر: في الأسلوب الرسمي يأتي حرف الجر قبل which / whom: the stand from which he sold lemonade. / the kitchen in which his father worked. / the friend from whom I learned. / the teacher to whom I spoke.',
              'في الأسلوب غير الرسمي يأتي حرف الجر في نهاية الجملة: the stand which he sold lemonade from. ولا نستخدم that بعد حرف الجر: (خطأ) the stand from that he sold → the stand from which he sold. ولا ننسى حرف الجر: (خطأ) the stand he sold lemonade → the stand from which he sold lemonade.'
            ]),
            S('قصة قصيرة: سؤال البرغر', [
              'One evening, a boy named Adam asked his father a strange question: \"How many hamburgers can you make in one hour?\" His father, who was working in a small restaurant, laughed. \"Why do you ask?\" Adam explained that he wanted to earn money. His father, who had worked for thirty years in the same kitchen, said, \"You are asking the wrong question. Ask how much money one hamburger can make.\" He showed Adam the menu written on the wall. \"The man standing near the fridge owns the restaurant. He does not cook hamburgers himself. He owns the business.\" Adam was silent for a minute. Then he asked, \"So the money saved for college should be used to open something?\" His father smiled. \"Now you are thinking like an owner.\" The next summer, Adam opened a small stand from which he sold lemonade. The customers waiting in line taught him more than any book. Years later, he told students about the lesson: \"The question that changed my life was not about hamburgers. It was about where money goes.\"',
              'في مساء أحد الأيام، سأل صبي اسمه آدم والده سؤالاً غريباً: «كم برغراً تستطيع أن تصنع في ساعة؟» ضحك والده، الذي كان يعمل في مطعم صغير. «لماذا تسأل؟» شرح آدم أنه يريد كسب المال. قال والده، الذي عمل ثلاثين عاماً في المطبخ نفسه: «أنت تسأل السؤال الخاطئ. اسأل كم مالاً يستطيع برغر واحد أن يصنع». أراه القائمة المكتوبة على الحائط. «الرجل الواقف قرب الثلاجة يملك المطعم. إنه لا يطبخ البرغر بنفسه. إنه يملك العمل». صمت آدم دقيقة. ثم سأل: «إذن المال المدخر للجامعة يجب أن يُستخدم لفتح شيء؟» ابتسم والده: «الآن تفكر كصاحب عمل». في الصيف التالي، فتح آدم كشكاً صغيراً يبيع منه الليمونادة. الزبائن المنتظرون في الصف علّموه أكثر من أي كتاب. بعد سنوات، أخبر الطلاب عن الدرس: «السؤال الذي غيّر حياتي لم يكن عن البرغر. كان عن أين يذهب المال».',
              'لاحظ: his father, who was working (جملة موصولة محدِّدة بفاعل)، the menu written on the wall = the menu which was written (مختصرة بـ -ed)، the man standing near the fridge = who was standing (مختصرة بـ -ing)، the money saved for college = which was saved، the stand from which he sold lemonade (حرف جر + which)، the customers waiting in line (مختصرة).',
            ])
          ],
          examples: [
            E('The menu written on the wall showed the prices.', 'القائمة المكتوبة على الحائط أظهرت الأسعار.', 'which was written → written'),
            E('The man standing near the fridge owns the restaurant.', 'الرجل الواقف قرب الثلاجة يملك المطعم.', 'who was standing → standing'),
            E('The money saved for college was used to open a stand.', 'المال المدخر للجامعة استُخدم لفتح كشك.', 'which was saved → saved'),
            E('He sold lemonade from a small stand from which he learned a lot.', 'باع الليمونادة من كشك صغير تعلم منه كثيراً.', 'preposition + which'),
            E('The customers waiting in line taught him more than a book.', 'الزبائن المنتظرون في الصف علّموه أكثر من كتاب.', 'who were waiting → waiting')
          ],
          pron: [
            P('hamburger', '/ˈhæmbɜːrɡər/', 'هام-بِر-گَر', 'النبر على الأول'),
            P('menu', '/ˈmenjuː/', 'مِ-نيو', 'النبر على الأول'),
            P('owner', '/ˈoʊnər/', 'أو-نَر', 'النبر على الأول'),
            P('lemonade', '/ˌleməˈneɪd/', 'لِ-مَ-نَيد', 'النبر على الأخير'),
            P('customer', '/ˈkʌstəmər/', 'كَستَ-مَر', 'النبر على الأول'),
            P('college', '/ˈkɑːlɪdʒ/', 'كا-لِج', 'النبر على الأول')
          ],
          vocab: [
            V('hamburger', 'برغر', 'اسم', '/ˈhæmbɜːrɡər/', 'How many hamburgers can you make in one hour?', 'كم برغراً تستطيع أن تصنع في ساعة؟'),
            V('menu', 'قائمة الطعام', 'اسم', '/ˈmenjuː/', 'He showed Adam the menu written on the wall.', 'أراه القائمة المكتوبة على الحائط.'),
            V('owner', 'صاحب / مالك', 'اسم', '/ˈoʊnər/', 'The man standing near the fridge owns the restaurant.', 'الرجل الواقف قرب الثلاجة يملك المطعم.'),
            V('college', 'جامعة / كلية', 'اسم', '/ˈkɑːlɪdʒ/', 'The money saved for college was used to open a stand.', 'استُخدم المال المدخر للجامعة لفتح كشك.'),
            V('lemonade', 'ليمونادة', 'اسم', '/ˌleməˈneɪd/', 'He sold lemonade from a small stand.', 'باع الليمونادة من كشك صغير.'),
            V('customer', 'زبون', 'اسم', '/ˈkʌstəmər/', 'The customers waiting in line taught him a lot.', 'علّم الزبائن المنتظرون في الصف آدم كثيراً.'),
            V('business', 'عمل / مشروع تجاري', 'اسم', '/ˈbɪznəs/', 'The owner does not cook; he owns the business.', 'المالك لا يطبخ؛ إنه يملك المشروع.'),
            V('earn', 'يكسب (مالاً)', 'فعل', '/ɜːrn/', 'Adam explained that he wanted to earn money.', 'شرح آدم أنه يريد كسب المال.')
          ],
          grammar: [
            G('الجمل الموصولة المختصرة وحروف الجر', 'Reduced & Prepositional Relatives', [
              'اختصار who/which + be: the menu which was written → the menu written. / the man who was standing → the man standing. / the money which was saved → the money saved.',
              'اختصار الفعل النشط بـ -ing: the customers who were waiting → the customers waiting. والمجهول بـ -ed: the question which was asked → the question asked.',
              'حرف جر + which/whom في الأسلوب الرسمي: the stand from which he sold lemonade. / the kitchen in which he worked. / the teacher to whom I spoke. وغير رسمي: the stand which he sold lemonade from. ولا نستخدم that بعد حرف الجر: (خطأ) the stand from that he sold.'
            ], [
              E('The book written by my teacher is very useful.', 'الكتاب المكتوب من معلمي مفيد جداً.', 'which was written → written'),
              E('The city in which I was born is small.', 'المدينة التي وُلدت فيها صغيرة.', 'in which'),
              E('The friend to whom I wrote lives in Cairo.', 'الصديق الذي كتبت إليه يعيش في القاهرة.', 'to whom')
            ])
          ],
          mistakes: [
            M('The menu writing on the wall is beautiful.', 'The menu written on the wall is beautiful.', 'مجهول → -ed: written لا writing.'),
            M('The man who standing near the fridge owns the shop.', 'The man standing near the fridge owns the shop.', 'احذف who + be أو أبقِ who was: who was standing.'),
            M('The stand from that he sold lemonade was small.', 'The stand from which he sold lemonade was small.', 'لا نستخدم that بعد حرف الجر.'),
            M('The money saving for college was used.', 'The money saved for college was used.', 'مجهول → saved.')
          ],
          dialogues: [
            DLG('آدم ووالده', 'في المطعم الصغير مساءً.', [
              ['آدم', 'Dad, how many hamburgers can you make in one hour?', 'أبي، كم برغراً تستطيع أن تصنع في ساعة؟'],
              ['الوالد', 'You are asking the wrong question. The man standing near the fridge owns this restaurant.', 'أنت تسأل السؤال الخاطئ. الرجل الواقف قرب الثلاجة يملك هذا المطعم.'],
              ['آدم', 'So he does not cook hamburgers himself?', 'إذن هو لا يطبخ البرغر بنفسه؟'],
              ['الوالد', 'No. Ask how much money one hamburger can make. The menu written on the wall shows it.', 'لا. اسأل كم مالاً يمكن أن يصنع برغر واحد. القائمة المكتوبة على الحائط تُظهر ذلك.'],
              ['آدم', 'And the money saved for college? Should it be used to open something?', 'والمال المدخر للجامعة؟ هل يجب أن يُستخدم لفتح شيء؟'],
              ['الوالد', 'Now you are thinking like an owner. The stand from which you will sell lemonade next summer will teach you more than any book.', 'الآن تفكر كصاحب عمل. الكشك الذي ستبيع منه الليمونادة الصيف القادم سيعلمك أكثر من أي كتاب.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: The man ____ near the fridge owns the restaurant.', ['standing', 'who standing', 'stood', 'stand'], 0, 'who was standing → standing (اختصار).'),
            X.mcq('vocabulary', 'ما معنى «owner»؟', ['صاحب / مالك', 'زبون', 'عامل', 'طاهٍ'], 0, 'owner = الشخص الذي يملك المشروع.'),
            X.fill('grammar', 'أكمل بحرف الجر المناسب:', 'The stand ____ which he sold lemonade was small.', 'from', 'sold lemonade FROM a stand → from which.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['The', 'money', 'saved', 'for', 'college', 'was', 'used', 'to', 'open', 'a', 'stand.'], 'مختصرة: saved = which was saved.'),
            X.translate('ترجم إلى الإنجليزية: «المدينة التي وُلدت فيها صغيرة.»', 'The city in which I was born is small.', 'حرف الجر + which في الأسلوب الرسمي.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'The man standing near the fridge owns the restaurant; the menu written on the wall is his, and the money saved for college can be used to open a business.', ['الرجل الواقف قرب الثلاجة يملك المطعم؛ والقائمة المكتوبة على الحائط له، والمال المدخر للجامعة يمكن استخدامه لفتح مشروع', 'الرجل الواقف قرب الثلاجة طبخ البرغر بنفسه، والقائمة المكتوبة على الحائط ليست له', 'المال المدخر للجامعة يجب أن يُنفق على شراء البرغر لا لفتح مشروع', 'الكشك الصغير الذي يبيع الليمونادة هو مطعم والده القديم'], 0, 'standing / written / saved = جمل موصولة مختصرة.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'The menu writing on the wall is beautiful.', 'The menu written on the wall is beautiful.', 'المبني للمجهول: which was written → written.'),
            X.writing('اكتب ثلاث جمل عن أشخاص وأشياء في حياتك مستخدماً الجمل الموصولة المختصرة وحرف جر + which.', 14, ['which', 'standing'], 'The teacher standing at the door is my English teacher. The book written by my uncle is about our town. The room in which I study has a big window.', 'standing / written = مختصرة، in which = حرف جر + which.'),
            X.speaking('انطق الجملة موضحاً الاختصار:', 'The man standing near the fridge owns the restaurant, and the menu written on the wall is his.', 'أبرز standing بدل who was standing، و written بدل which was written.')
          ],
          homework: 'اكتب خمس جمل عن أشخاص وأماكن تعرفها مستخدماً الجمل الموصولة المختصرة وحرف جر + which/whom. ثم شاهد القصة الرابعة عشرة في B2 عند 76:26:50.'
        }),

        L('الأسماء التي نسيها: الأفعال التي يتغير معناها', 'The Names He Forgot: Verbs That Change Meaning', {
          story: { n: 15, t: 276620, titleEn: 'The Names He Forgot', titleAr: 'الأسماء التي نسيها', book: 'Give and Take', rule: 'Verbs That Change Meaning' },
          objectives: [
            'التمييز بين remember / forget + -ing (+) و + to + مصدر.',
            'التمييز بين stop + -ing (يتوقف عن) و stop + to (يتوقف لكي).',
            'التمييز بين try + -ing (يجرّب طريقة) و try + to (يحاول بجهد).',
            'التمييز بين mean + -ing (يستلزم) و mean + to (ينوي)، واستخدام need + -ing.'
          ],
          sections: [
            S('فعل واحد... معنيان: -ing أم to؟', [
              'remember + -ing = يتذكر أنه فعل شيئاً في الماضي: I remember meeting you in the market. = أتذكر أنني قابلتك في السوق. remember + to = يتذكر أن يفعل مهمة: I forgot to ask your name. / Remember to lock the door. (للمستقبل).',
              'forget + -ing = ينسى أنه فعل شيئاً: I forgot locking the door? (حقيقة نسيتُها) / forget + to = ينسى أن يفعل شيئاً: He forgot to lock his door three times. = نسي أن يقفل بابه ثلاث مرات (لم يقفل).',
              'stop + -ing = يتوقف عن فعل: He stopped remembering a name. = توقف عن تذكّر اسم. stop + to = يتوقف لكي يفعل: He stopped to write a name. = توقف ليكتب اسماً. try + -ing = يجرّب طريقة: Try writing names down. try + to = يحاول بجهد: He tried to joke. mean + -ing = يستلزم: That means starting again. mean + to = ينوي: I meant to call you.',
              'need + -ing = يحتاج أن يُفعل (سلبي): The door needs locking = الباب يحتاج إلى إقفال. need + to = يحتاج أن يفعل: I need to write this name. ولا نخلط: (خطأ) I forgot locking the door yesterday (لم أقفل) → I forgot to lock the door.',
              'فعلين شائعين: like + -ing (يستمتع) / like + to (يفضّل طريقة)، prefer + -ing / prefer + to، begin/start + الاثنين بلا فرق كبير.'
            ]),
            S('قصة قصيرة: الأسماء التي نسيها', [
              'Old Nabil was famous for remembering every name in his village. But after his seventieth birthday, something changed. He forgot to lock his door three times in one week. Once, he stopped remembering a name in the middle of a sentence and laughed. \"I remember meeting you in the market,\" he told a visitor, \"but I forgot to ask your name!\" His granddaughter, Yara, gave him a small notebook. \"Try writing names down,\" she said. At first he tried to joke: \"I tried remembering for seventy years, and it worked!\" But slowly he started to write. One morning, he stopped to write a name in the street, and a young man stopped walking to help him. The young man was the visitor from the market. \"You remembered me!\" he said. Nabil laughed: \"I remembered to write, and that is enough.\" The giver of a notebook had given him more than paper. She had given him a way to keep his kindness.',
              'كان نابيل العجوز مشهوراً بأنه يتذكر كل اسم في قريته. لكن بعد عيد ميلاده السبعين، تغيّر شيء. نسي أن يقفل بابه ثلاث مرات في أسبوع واحد. وفي مرة، توقف عن تذكّر اسم في منتصف جملة وضحك. قال لزائر: «أتذكر أنني قابلتك في السوق، لكنني نسيت أن أسأل عن اسمك!» أعطته حفيدته يارا دفتراً صغيراً. قالت: «جرّب كتابة الأسماء». حاول في البداية أن يمزح: «جرّبت التذكر سبعين عاماً، وقد نجح!» لكنه بدأ ببطء يكتب. في صباح أحد الأيام، توقف ليكتب اسماً في الشارع، وتوقف شاب عن المشي ليساعده. كان الشاب هو الزائر من السوق. قال: «لقد تذكرتني!» ضحك نابيل: «تذكرت أن أكتب، وهذا يكفي». إن من أعطى الدفتر أعطاه أكثر من ورق. أعطته طريقة للحفاظ على لطفه.',
              'لاحظ: forgot to lock (نسي أن يفعل)، stopped remembering (توقف عن)، remember meeting (يتذكر فِعلاً ماضياً)، forgot to ask (نسي أن يسأل)، tried to joke (حاول)، tried remembering (جرّب طريقة)، started to write / started to help (begin/start + to)، stopped to write / stopped walking (توقف لكي / توقف عن المشي)، remembered to write (تذكر أن يفعل).',
            ])
          ],
          examples: [
            E('He forgot to lock his door.', 'نسي أن يقفل بابه.', 'forget + to = مهمة لم تُفعل'),
            E('I remember meeting you in the market.', 'أتذكر أنني قابلتك في السوق.', 'remember + -ing = حدث ماضٍ'),
            E('He stopped remembering a name and laughed.', 'توقف عن تذكّر اسم وضحك.', 'stop + -ing = توقف عن'),
            E('He stopped to write a name in the street.', 'توقف ليكتب اسماً في الشارع.', 'stop + to = توقف لكي'),
            E('Try writing names down.', 'جرّب كتابة الأسماء.', 'try + -ing = جرّب طريقة')
          ],
          pron: [
            P('remember', '/rɪˈmembər/', 'رِ-مِم-بَر', 'النبر على الثاني'),
            P('forget', '/fərˈɡet/', 'فَر-گِت', 'النبر على الثاني'),
            P('notebook', '/ˈnoʊtbʊk/', 'نوت-بوك', 'النبر على الأول'),
            P('village', '/ˈvɪlɪdʒ/', 'ڤِ-لِج', 'النبر على الأول'),
            P('birthday', '/ˈbɜːrθdeɪ/', 'بِرث-دَيْ', 'النبر على الأول'),
            P('kindness', '/ˈkaɪndnəs/', 'كايند-نِس', 'النبر على الأول')
          ],
          vocab: [
            V('remember', 'يتذكر', 'فعل', '/rɪˈmembər/', 'I remember meeting you in the market.', 'أتذكر أنني قابلتك في السوق.'),
            V('forget', 'ينسى', 'فعل', '/fərˈɡet/', 'He forgot to lock his door three times.', 'نسي أن يقفل بابه ثلاث مرات.'),
            V('stop', 'يتوقف', 'فعل', '/stɑːp/', 'He stopped writing and laughed.', 'توقف عن الكتابة وضحك.'),
            V('try', 'يحاول / يجرّب', 'فعل', '/traɪ/', 'Try writing names down.', 'جرّب كتابة الأسماء.'),
            V('lock', 'يقفل', 'فعل', '/lɑːk/', 'He forgot to lock the door.', 'نسي أن يقفل الباب.'),
            V('notebook', 'دفتر', 'اسم', '/ˈnoʊtbʊk/', 'Yara gave him a small notebook.', 'أعطته يارا دفتراً صغيراً.'),
            V('kindness', 'لطف', 'اسم', '/ˈkaɪndnəs/', 'Writing kept his kindness.', 'كانت الكتابة تحفظ لطفه.'),
            V('giver', 'معطٍ / شخص كريم', 'اسم', '/ˈɡɪvər/', 'The giver of the notebook gave him a way to keep his kindness.', 'من أعطى الدفتر أعطاه طريقة للحفاظ على لطفه.')
          ],
          grammar: [
            G('الأفعال التي يتغير معناها', 'Verbs That Change Meaning', [
              'remember / forget + -ing = حدث ماضٍ: I remember meeting you. / I forgot locking it (نسيت أنني قفلته). remember / forget + to = مهمة: Remember to lock the door. / He forgot to lock it (لم يقفله).',
              'stop + -ing = توقف عن: He stopped remembering. / stop + to = توقف لكي: He stopped to write.',
              'try + -ing = جرّب طريقة: Try writing. / try + to = حاول بجهد: He tried to joke. mean + -ing = يستلزم: That means starting again. / mean + to = ينوي: I meant to call. need + -ing = يحتاج أن يُفعل: The door needs locking.',
              'ملاحظة: like / love / hate + -ing أو to بفارق بسيط، و begin / start تقبل الاثنين بلا فرق كبير: He started to write = He started writing.'
            ], [
              E('I stopped smoking last year.', 'توقفت عن التدخين العام الماضي.', 'stop + -ing = توقف عن'),
              E('I stopped to drink water.', 'توقفت لأشرب ماء.', 'stop + to = توقف لكي'),
              E('I remember locking the door.', 'أتذكر أنني قفلت الباب.', 'remember + -ing = حدث ماضٍ')
            ])
          ],
          mistakes: [
            M('I forgot locking the door yesterday, so it was open.', 'I forgot to lock the door yesterday, so it was open.', 'لم يقفلها → forget + to.'),
            M('I remember to meet you in the market.', 'I remember meeting you in the market.', 'حدث ماضٍ → remember + -ing.'),
            M('He stopped to remember a name in the middle of a sentence.', 'He stopped remembering a name in the middle of a sentence.', 'توقف عن التذكر → stop + -ing.'),
            M('Try to write names down; it usually works.', 'Try writing names down; it usually works.', 'تجربة طريقة → try + -ing.')
          ],
          dialogues: [
            DLG('نابيل ويارا', 'في البيت بعد أسبوع صعب من النسيان.', [
              ['نابيل', 'Yara, I forgot to lock my door again today. And yesterday I forgot meeting the old doctor!', 'يارا، نسيت أن أقفل بابي اليوم مرة أخرى. وأمس نسيت أنني قابلت الطبيب العجوز!'],
              ['يارا', 'That is the difference, Grandpa: you forgot to lock (you did not lock), but you forgot meeting him (you met him and forgot).', 'هذا هو الفرق يا جدي: نسيت أن تقفل (لم تقفل)، لكنك نسيت أنك قابلته (قابلته ونسيت).'],
              ['نابيل', 'I stopped remembering names in the middle of a sentence and laughed.', 'توقفت عن تذكر الأسماء في منتصف جملة وضحكت.'],
              ['يارا', 'Try writing them down. A notebook can remember for you.', 'جرّب كتابتها. يمكن للدفتر أن يتذكر عنك.'],
              ['نابيل', 'At my age, I try to joke about it.', 'في سني، أحاول المزاح بشأن ذلك.'],
              ['يارا', 'Then keep joking, and keep writing. You stopped to write one name yesterday, and the young man helped you, right?', 'إذن استمر في المزاح، واستمر في الكتابة. توقفت لتكتب اسماً أمس، وساعدك الشاب، صحيح؟'],
              ['نابيل', 'Yes! I remembered to write, and that was enough.', 'نعم! تذكرت أن أكتب، وهذا يكفي.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: I remember ____ you in the market last year.', ['meeting', 'to meet', 'meet', 'met'], 0, 'حدث ماضٍ → remember + -ing.'),
            X.mcq('vocabulary', 'ما معنى «kindness»؟', ['لطف', 'دفتر', 'قفل', 'قرية'], 0, 'kindness = طيبة أو لطف في التعامل.'),
            X.fill('grammar', 'أكمل بالفعل (lock) بالشكل الصحيح:', 'He forgot ____ the door, so it was open.', 'to lock', 'لم يقفل → forget + to + مصدر.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['He', 'stopped', 'to', 'write', 'a', 'name', 'in', 'the', 'street.'], 'stop + to = توقف لكي.'),
            X.translate('ترجم إلى الإنجليزية: «جرّب كتابة الأسماء.»', 'Try writing the names down.', 'try + -ing = جرّب طريقة.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'He forgot to lock the door, but he remembered meeting the visitor; he stopped to write a name, and a young man stopped walking to help him.', ['نسي أن يقفل الباب، لكنه تذكر أنه قابل الزائر؛ توقف ليكتب اسماً، وتوقف شاب عن المشي ليساعده', 'تذكر أن يقفل الباب، لكنه نسي الزائر؛ توقف عن الكتابة، ومشى الشاب مسرعاً', 'نسي الزائر تماماً، ولم يتوقف في الشارع، ولم يساعده أحد', 'كان الشاب هو من نسي الاسم، فتوقف نابيل ليعطيه الدفتر'], 0, 'forgot to lock (مهمة) / remembered meeting (حدث)، stopped to write (لكي) / stopped walking (عن).'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'I remember to meet you in the market.', 'I remember meeting you in the market.', 'حدث ماضٍ → remember + -ing.'),
            X.writing('اكتب ثلاث جمل توضح الفرق بين -ing و to بعد الأفعال نفسها (remember / stop / try).', 14, ['remember', 'stopped'], 'I remember visiting my grandmother every summer. Yesterday I remembered to call her. I stopped playing football at night, but I stopped to drink water during the game.', 'remember + -ing (حدث) مقابل remember + to (مهمة)، stop + -ing (عن) مقابل stop + to (لكي).'),
            X.speaking('انطق الجملة موضحاً الفرق:', 'I forgot to lock the door, but I remember meeting the visitor; I stopped to write his name, and stopped worrying about my memory.', 'أبرز to lock ثم meeting ثم to write ثم worrying.')
          ],
          homework: 'اكتب خمس أزواج من الجمل توضح الفرق بين -ing و to بعد remember / forget / stop / try. ثم شاهد القصة الخامسة عشرة في B2 عند 76:50:20.'
        })
      ]
    },
    /* ================= b2-t4: الدورة الرابعة — القصص 16–20 ================= */
    {
      id: 'b2-t4', slug: 'b2-cycle-4-preferences-expectations-contrast-clauses', icon: 'target', color: '#78350F',
      ar: 'الدورة الرابعة: التفضيل والتوقعات والتناقض والجمل الاسمية', en: 'Cycle 4: Preferences, Expectations, Contrast & Noun Clauses',
      desc: 'القصص 16–20 من الفيديو: الخط في الرمل، رشفة واحدة، الحلقة غير العادلة، الجزء الذي يستحق الحفظ، الميزة التي لم يحتجها أحد — مع would rather / had better، و be supposed to / be expected to، و despite / in spite of / whereas، و so ... that / such ... that، والجمل الاسمية (Noun Clauses).',
      lessons: [
        L('الخط في الرمل: would rather / had better', 'The Line in the Sand: would rather, had better', {
          story: { n: 16, t: 278022, titleEn: 'The Line in the Sand', titleAr: 'الخط في الرمل', book: 'Good to Great', rule: 'would rather, had better' },
          objectives: [
            'استخدام would rather + مصدر للتعبير عن التفضيل.',
            'استخدام would rather ... than ... للمقارنة بين خيارين.',
            'استخدام had better + مصدر للنصيحة القوية أو التحذير.',
            'استخدام would rather + شخص + ماضٍ بسيط للتعبير عن رغبة في فعل شخص آخر.'
          ],
          sections: [
            S('would rather / had better: أفضّل أم من الأفضل؟', [
              'would rather + مصدر (بلا to) تعبّر عن التفضيل: I would rather keep every book than choose. = أفضّل الاحتفاظ بكل كتاب على أن أختار. / Would you rather sell fewer books or keep them all? ومع than نقارن بين خيارين: I would rather walk than wait. (وليس: rather to walk).',
              'would rather + شخص + الماضي البسيط تعبّر عن رغبتك في ما يفعله شخص آخر (نستخدم الماضي رغم أن المعنى حاضر): I would rather you told me the truth. = أفضّل أن تخبرني الحقيقة. / I would rather you did not close the shop.',
              'had better + مصدر تعبّر عن نصيحة قوية أو تحذير، وغالباً فيها شيء سيحدث إن لم تفعل: We had better decide which books we sell. = من الأفضل أن نقرر أي الكتب نبيع. / You had better start today, or you will lose customers. والنفي: had better not + مصدر: You had better not close the coffee corner yet.',
              'had better تخص الحاضر أو المستقبل لا الماضي، ولا تأتي بـ to: (خطأ) You had better to go → You had better go. (خطأ) I would rather to stay → I would rather stay. (خطأ) I would rather you tell me → I would rather you told me.'
            ]),
            S('قصة قصيرة: الخط في الرمل', [
              'Salma ran a small bookshop. One morning, her partner, Bassam, drew a line in the sand on a piece of paper. \"Everything on the left is good,\" he said. \"Everything on the right is great. We had better decide which books we sell.\" Salma would rather keep every book than choose. \"I would rather close the coffee corner than lose the books,\" she said. Bassam answered, \"We had better not close the coffee corner yet. It brings people in.\" They studied the numbers for a week. Some books sold only once a year; other books disappeared every week. \"I would rather you told me the truth,\" Salma finally said to her partner. \"Which plan do you really want?\" He smiled. \"I would rather sell fewer books, but better ones,\" he said. \"And we had better start today.\" They moved the slow books to a small shelf and filled the shop with the books people loved. The shop survived and grew.',
              'كانت سلمى تدير مكتبة صغيرة. في صباح أحد الأيام، رسم شريكها بسام خطاً في الرمل على ورقة. قال: «كل ما على اليسار جيد، وكل ما على اليمين عظيم. من الأفضل أن نقرر أي الكتب نبيع». كانت سلمى تفضّل الاحتفاظ بكل كتاب على أن تختار. قالت: «أفضّل إغلاق زاوية القهوة على أن أخسر الكتب». أجاب بسام: «من الأفضل ألا نغلق زاوية القهوة بعد. إنها تجلب الناس». درسوا الأرقام أسبوعاً. بعض الكتب كانت تُباع مرة واحدة في السنة؛ وكتب أخرى كانت تختفي كل أسبوع. قالت سلمى أخيراً لشريكها: «أفضّل أن تخبرني الحقيقة. أي خطة تريد حقاً؟» ابتسم: «أفضّل أن نبيع كتباً أقل، لكن أفضل. ومن الأفضل أن نبدأ اليوم». نقلوا الكتب البطيئة إلى رف صغير وملؤوا المكتبة بالكتب التي أحبها الناس. نجت المكتبة ونمت.',
              'لاحظ: would rather keep... than choose / would rather close... than lose / would rather sell (would rather + مصدر)، I would rather you told me (would rather + شخص + ماضٍ)، We had better decide / had better not close / had better start (had better + مصدر / had better not).',
            ])
          ],
          examples: [
            E('I would rather keep every book than choose.', 'أفضّل الاحتفاظ بكل كتاب على أن أختار.', 'would rather + مصدر + than'),
            E('I would rather you told me the truth.', 'أفضّل أن تخبرني الحقيقة.', 'would rather + شخص + ماضٍ بسيط'),
            E('We had better decide which books we sell.', 'من الأفضل أن نقرر أي الكتب نبيع.', 'had better + مصدر'),
            E('You had better not close the coffee corner yet.', 'من الأفضل ألا تغلق زاوية القهوة بعد.', 'had better not + مصدر'),
            E('Would you rather sell fewer books or keep them all?', 'هل تفضّل بيع كتب أقل أم الاحتفاظ بها كلها؟', 'سؤال بـ would rather')
          ],
          pron: [
            P('rather', '/ˈræðər/', 'را-ذَر', 'th مجهورة /ð/'),
            P('decide', '/dɪˈsaɪd/', 'دِ-سايد', 'النبر على الثاني'),
            P('prefer', '/prɪˈfɜːr/', 'پرِ-فِر', 'النبر على الثاني'),
            P('truth', '/truːθ/', 'تروث', 'th غير مجهورة /θ/'),
            P('shelf', '/ʃelf/', 'شِلف', 'الجمع shelves'),
            P('survive', '/sərˈvaɪv/', 'سَر-ڤايف', 'النبر على الثاني')
          ],
          vocab: [
            V('rather', 'بدلاً / أفضّل', 'ظرف', '/ˈræðər/', 'I would rather sell fewer books.', 'أفضّل بيع كتب أقل.'),
            V('decide', 'يقرر', 'فعل', '/dɪˈsaɪd/', 'We had better decide which books we sell.', 'من الأفضل أن نقرر أي الكتب نبيع.'),
            V('prefer', 'يفضّل', 'فعل', '/prɪˈfɜːr/', 'Salma prefers the books to the coffee corner.', 'تفضّل سلمى الكتب على زاوية القهوة.'),
            V('truth', 'الحقيقة', 'اسم', '/truːθ/', 'I would rather you told me the truth.', 'أفضّل أن تخبرني الحقيقة.'),
            V('shelf', 'رفّ', 'اسم', '/ʃelf/', 'They moved the slow books to a small shelf.', 'نقلوا الكتب البطيئة إلى رف صغير.'),
            V('survive', 'ينجو / يستمر', 'فعل', '/sərˈvaɪv/', 'The shop survived and grew.', 'نجت المكتبة ونمت.'),
            V('partner', 'شريك', 'اسم', '/ˈpɑːrtnər/', 'Her partner drew a line on a piece of paper.', 'رسم شريكها خطاً على ورقة.'),
            V('choose', 'يختار', 'فعل', '/tʃuːz/', 'She did not want to choose between books.', 'لم ترد أن تختار بين الكتب.')
          ],
          grammar: [
            G('would rather / had better', 'would rather, had better', [
              'would rather + مصدر (بلا to) = أفضّل: I would rather stay. / would rather ... than ...: I would rather walk than wait. / Would you rather sell or keep?',
              'would rather + شخص + ماضٍ بسيط = أفضّل أن يفعل شخص آخر: I would rather you told me the truth. / I would rather you did not close the shop.',
              'had better + مصدر = من الأفضل (نصيحة قوية / تحذير) للحاضر والمستقبل: We had better start today. / النفي: had better not + مصدر: You had better not close it yet. ولا to بعدها: (خطأ) had better to go → had better go.'
            ], [
              E('You had better see a doctor soon.', 'من الأفضل أن ترى طبيباً قريباً.', 'had better + مصدر'),
              E('I would rather stay home tonight.', 'أفضّل البقاء في البيت الليلة.', 'would rather + مصدر')
            ])
          ],
          mistakes: [
            M('I would rather to stay here.', 'I would rather stay here.', 'would rather + مصدر بلا to.'),
            M('You had better to go now.', 'You had better go now.', 'had better + مصدر بلا to.'),
            M('I would rather you tell me the truth.', 'I would rather you told me the truth.', 'would rather + شخص + ماضٍ بسيط.'),
            M('You had better not to close the shop.', 'You had better not close the shop.', 'had better not + مصدر.')
          ],
          dialogues: [
            DLG('سلمى وبسام', 'في المكتبة أمام ورقة الخط', [
              ['بسام', 'Salma, we had better decide which books we sell. Look at the numbers.', 'سلمى، من الأفضل أن نقرر أي الكتب نبيع. انظري إلى الأرقام.'],
              ['سلمى', 'I would rather keep every book than choose. I would rather close the coffee corner than lose the books.', 'أفضّل الاحتفاظ بكل كتاب على أن أختار. أفضّل إغلاق زاوية القهوة على أن أخسر الكتب.'],
              ['بسام', 'We had better not close the coffee corner yet. It brings people in.', 'من الأفضل ألا نغلق زاوية القهوة بعد. إنها تجلب الناس.'],
              ['سلمى', 'I would rather you told me the truth. Which plan do you really want?', 'أفضّل أن تخبرني الحقيقة. أي خطة تريد حقاً؟'],
              ['بسام', 'I would rather sell fewer books, but better ones.', 'أفضّل أن نبيع كتباً أقل، لكن أفضل.'],
              ['سلمى', 'Then we had better start today.', 'إذن من الأفضل أن نبدأ اليوم.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: I ____ keep every book than choose.', ['would rather', 'would prefer to', 'had better', 'would rather to'], 0, 'would rather + مصدر + than.'),
            X.mcq('vocabulary', 'ما معنى «survive»؟', ['ينجو / يستمر', 'ينمو بسرعة', 'يغلق', 'يبيع'], 0, 'survive = يبقى موجوداً بعد صعوبة.'),
            X.fill('grammar', 'أكمل بالفعل (go) بعد had better:', 'You had better ____ now, or you will miss the bus.', 'go', 'had better + مصدر بلا to.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['I', 'would', 'rather', 'you', 'told', 'me', 'the', 'truth.'], 'would rather + شخص + ماضٍ بسيط.'),
            X.translate('ترجم إلى الإنجليزية: «من الأفضل أن نبدأ اليوم.»', 'We had better start today.', 'had better + مصدر.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Salma would rather keep every book than choose, but Bassam said they had better decide which books they sell.', ['تفضّل سلمى الاحتفاظ بكل كتاب على أن تختار، لكن بسام قال إنه من الأفضل أن يقرروا أي الكتب يبيعون', 'أرادت سلمى التخلص من الكتب فوراً، وأيدها بسام في ذلك', 'قال بسام إنه من الأفضل الاحتفاظ بكل كتاب وعدم النظر إلى الأرقام', 'قررت سلمى بيع جميع الكتب وفتح مقهى كبير بدلاً منها'], 0, 'would rather keep = تفضيل، had better decide = نصيحة قوية.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'I would rather you tell me the truth.', 'I would rather you told me the truth.', 'would rather + شخص + ماضٍ بسيط.'),
            X.writing('اكتب ثلاث جمل عن تفضيلاتك ونصائحك مستخدماً would rather و had better.', 12, ['rather', 'better'], 'I would rather study in the morning than at night. For my exams, I had better sleep early. I would rather you called me before you visit, and we had better plan our week together.', 'would rather (+ than)، had better + مصدر.'),
            X.speaking('انطق الجملة موضحاً التفضيل والنصيحة:', 'I would rather keep the books, but we had better decide today.', 'أبرز rather ثم better.')
          ],
          homework: 'اكتب خمس جمل عن تفضيلاتك وما عليك فعله مستخدماً would rather و had better. ثم شاهد القصة السادسة عشرة في B2 عند 77:13:42.'
        }),

        L('رشفة واحدة: be supposed to / be expected to', 'One Sip: be supposed to, be expected to', {
          story: { n: 17, t: 279476, titleEn: 'One Sip', titleAr: 'رشفة واحدة', book: 'Blink', rule: 'be supposed to, be expected to' },
          objectives: [
            'استخدام be supposed to + مصدر بمعنى «يُفترض أن / من المفترض أن».',
            'استخدام be expected to + مصدر بمعنى «من المتوقع أن».',
            'التمييز بين was supposed to (كان المفترض ولم يحدث) و is supposed to (قاعدة أو توقع).',
            'استخدام not supposed to للتحريم أو ما هو غير لائق.'
          ],
          sections: [
            S('be supposed to / be expected to: ما يُفترض وما يُتوقع', [
              'be supposed to + مصدر = يُفترض أن، وفقاً لقاعدة أو اتفاق أو توقع: You are supposed to judge by taste, not by the price. = يُفترض أنك تحكم بالطعم لا بالسعر. / I am supposed to be fooled by a label? (في المجهول: يُفترض أنني...) / We are supposed to be fair.',
              'be expected to + مصدر = من المتوقع أن، وتعبّر عن توقع أقوى أو أكثر رسمية (غالباً من الآخرين أو من الخبراء): The famous chef was expected to choose the better cup. / Students are expected to arrive on time. / We are expected to trust our senses.',
              'was / were supposed to = كان المفترض أن (وغالباً لم يحدث): I was supposed to call you, but I forgot. أما is supposed to فتعبّر عن قاعدة أو توقع حاضر: You are supposed to wear a seatbelt.',
              'not supposed to = لا يُسمح أو غير لائق (أقوى من مجرد لا يُفترض): You are not supposed to smoke here. ولا نستخدم -ing أو التصريف بعد to: (خطأ) not supposed to smoking → to smoke. (خطأ) was supposed to called → to call. (خطأ) are suppose to → are supposed to.'
            ]),
            S('قصة قصيرة: رشفة واحدة', [
              'At a food fair, visitors were invited to taste two cups of tea. \"You are supposed to judge by taste, not by the price,\" the host said. A famous chef was expected to choose the better cup. He took one sip from the cup with the golden label and said, \"This one is clearly better.\" Then he tasted the plain cup. \"This is weaker,\" he said. The audience clapped, but the host smiled. \"You were supposed to taste blind,\" she said. \"The golden cup has the cheaper tea. The plain cup is the expensive one.\" The chef laughed, but he was surprised. \"I am not supposed to be fooled by a label,\" he said. \"But it seems I was.\" A scientist in the audience explained, \"We are expected to trust our senses, but our minds use every clue, even a golden label.\" The chef asked for the two cups again. This time, he closed his eyes, took one sip, and said, \"Now I am supposed to tell you the truth: they are almost the same. And the plain one is a little better.\" Everyone laughed.',
              'في مهرجان طعام، دُعي الزوار لتذوق كوبين من الشاي. قال المضيف: «يُفترض أن تحكموا بالطعم لا بالسعر». كان من المتوقع أن يختار شيف مشهور الكوب الأفضل. أخذ رشفة من الكوب ذي الملصق الذهبي وقال: «هذا أفضل بوضوح». ثم تذوق الكوب العادي: «هذا أضعف»، قال. صفّق الجمهور، لكن المضيف ابتسم: «كان المفترض أن تتذوق دون أن تعرف. الكوب الذهبي فيه الشاي الأرخص، والكوب العادي هو الغالي». ضحك الشيف لكنه فوجئ. قال: «يُفترض ألا يُخدع شخص مثلي بملصق. لكن يبدو أنني خُدعت». شرحت عالمة في الجمهور: «من المتوقع أن نثق بحواسنا، لكن عقولنا تستخدم كل إشارة، حتى الملصق الذهبي». طلب الشيف الكوبين مرة أخرى. هذه المرة أغلق عينيه، وأخذ رشفة، وقال: «الآن يُفترض أن أخبركم الحقيقة: هما تقريباً متساويان. والعادي أفضل قليلاً». ضحك الجميع.',
              'لاحظ: are supposed to judge / were supposed to taste / are supposed to be fair, not supposed to be fooled, was expected to choose, are expected to trust, is supposed to tell (be supposed to / be expected to + مصدر).',
            ])
          ],
          examples: [
            E('You are supposed to judge by taste, not by the price.', 'يُفترض أن تحكم بالطعم لا بالسعر.', 'be supposed to + مصدر = قاعدة'),
            E('The chef was expected to choose the better cup.', 'كان من المتوقع أن يختار الشيف الكوب الأفضل.', 'be expected to = توقع'),
            E('I am not supposed to be fooled by a label.', 'يُفترض ألا أُخدع بملصق.', 'not supposed to'),
            E('We are expected to trust our senses.', 'من المتوقع أن نثق بحواسنا.', 'be expected to'),
            E('I was supposed to call you, but I forgot.', 'كان المفترض أن أتصل بك، لكنني نسيت.', 'was supposed to = لم يحدث'),
          ],
          pron: [
            P('supposed', '/səˈpoʊzd/', 'سَ-پووزد', 'النبر على الثاني'),
            P('expected', '/ɪkˈspektɪd/', 'إك-سپِك-تِد', 'النبر على الثاني'),
            P('taste', '/teɪst/', 'تَيست', 'الحركة /eɪ/'),
            P('label', '/ˈleɪbl/', 'لَيْ-بِل', 'النبر على الأول'),
            P('scientist', '/ˈsaɪəntɪst/', 'ساي-ن-تِست', 'النبر على الأول'),
            P('sense', '/sens/', 'سِنس', 'الحركة /e/')
          ],
          vocab: [
            V('supposed', 'يُفترض', 'صفة (من to suppose)', '/səˈpoʊzd/', 'You are supposed to judge by taste.', 'يُفترض أن تحكم بالطعم.'),
            V('expected', 'متوقع', 'صفة (من to expect)', '/ɪkˈspektɪd/', 'The chef was expected to choose the better cup.', 'كان من المتوقع أن يختار الشيف الكوب الأفضل.'),
            V('taste', 'طعم / يتذوق', 'اسم / فعل', '/teɪst/', 'He took one sip and tasted the tea.', 'أخذ رشفة وتذوق الشاي.'),
            V('label', 'ملصق', 'اسم', '/ˈleɪbl/', 'The golden label changed his choice.', 'غيّر الملصق الذهبي اختياره.'),
            V('sense', 'حاسة / حس', 'اسم', '/sens/', 'We are expected to trust our senses.', 'من المتوقع أن نثق بحواسنا.'),
            V('judge', 'يحكم على', 'فعل', '/dʒʌdʒ/', 'You are supposed to judge by taste.', 'يُفترض أن تحكم بالطعم.'),
            V('audience', 'جمهور', 'اسم', '/ˈɔːdiəns/', 'The audience clapped after his choice.', 'صفّق الجمهور بعد اختياره.'),
            V('clue', 'إشارة / خيط', 'اسم', '/kluː/', 'Our minds use every clue, even a golden label.', 'تستخدم عقولنا كل إشارة، حتى الملصق الذهبي.')
          ],
          grammar: [
            G('be supposed to / be expected to', 'be supposed to, be expected to', [
              'be supposed to + مصدر = يُفترض أن (قاعدة أو اتفاق أو توقع): You are supposed to judge by taste. / We are supposed to be fair. / النفي: You are not supposed to smoke here.',
              'be expected to + مصدر = من المتوقع أن (توقع أقوى / رسمي): The chef was expected to choose. / Students are expected to arrive on time.',
              'was / were supposed to = كان المفترض (وغالباً لم يحدث): I was supposed to call you, but I forgot. وبعد to يأتي المصدر: (خطأ) supposed to smoking → supposed to smoke. (خطأ) was supposed to called → to call.'
            ], [
              E('You are supposed to wear a seatbelt.', 'يُفترض أن ترتدي حزام الأمان.', 'قاعدة'),
              E('The team is expected to win the match.', 'من المتوقع أن يفوز الفريق بالمباراة.', 'توقع'),
              E('I was supposed to study, but I watched TV.', 'كان المفترض أن أدرس، لكنني شاهدت التلفاز.', 'لم يحدث'),
            ])
          ],
          mistakes: [
            M('You are suppose to judge by taste.', 'You are supposed to judge by taste.', 'be supposed to (بـ d في النهاية).'),
            M('I was supposed to called you.', 'I was supposed to call you.', 'بعد to نستخدم المصدر call.'),
            M('You are not supposed to smoking here.', 'You are not supposed to smoke here.', 'بعد to نستخدم المصدر smoke.'),
            M('He was expected to chose the better cup.', 'He was expected to choose the better cup.', 'بعد to نستخدم المصدر choose.')
          ],
          dialogues: [
            DLG('الشيف والمضيف', 'في مهرجان الطعام بعد التذوق الأول', [
              ['المضيف', 'Chef, you are supposed to judge by taste, not by the price.', 'أيها الشيف، يُفترض أن تحكم بالطعم لا بالسعر.'],
              ['الشيف', 'Of course. I took one sip and I knew: the golden cup is better.', 'بالطبع. أخذت رشفة وعرفت: الكوب الذهبي أفضل.'],
              ['المضيف', 'But you were supposed to taste blind! The golden cup has the cheaper tea.', 'لكن كان المفترض أن تتذوق دون أن تعرف! الكوب الذهبي فيه الشاي الأرخص.'],
              ['الشيف', 'I am not supposed to be fooled by a label, but it seems I was.', 'يُفترض ألا أُخدع بملصق، لكن يبدو أنني خُدعت.'],
              ['المضيف', 'We are expected to trust our senses, yet the mind uses every clue.', 'من المتوقع أن نثق بحواسنا، لكن العقل يستخدم كل إشارة.'],
              ['الشيف', 'Then let me try again. Now I am supposed to tell you the truth: they are almost the same.', 'إذن دعني أحاول مرة أخرى. الآن يُفترض أن أخبركم الحقيقة: هما تقريباً متساويان.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: You ____ judge by taste, not by the price.', ['are supposed to', 'supposed to', 'are suppose to', 'are expecting'], 0, 'be supposed to + مصدر.'),
            X.mcq('vocabulary', 'ما معنى «label»؟', ['ملصق', 'طعم', 'حاسة', 'جمهور'], 0, 'label = ورقة معلومات على المنتج.'),
            X.fill('grammar', 'أكمل بالفعل (call) بعد to:', 'I was supposed ____ you, but I forgot.', 'to call', 'be supposed to + مصدر.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['The', 'chef', 'was', 'expected', 'to', 'choose', 'the', 'better', 'cup.'], 'be expected to + مصدر.'),
            X.translate('ترجم إلى الإنجليزية: «من المتوقع أن نثق بحواسنا.»', 'We are expected to trust our senses.', 'be expected to + مصدر.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'You are supposed to judge by taste, not by the price, but the chef was fooled by the golden label.', ['يُفترض أن تحكموا بالطعم لا بالسعر، لكن الشيف خُدع بالملصق الذهبي', 'يُفترض أن تحكموا بالسعر لا بالطعم، لذلك اختار الشيف الكوب الأرخص', 'الشيف لم يُخدع بالملصق أبداً واختار الكوب الصحيح', 'الملصق الذهبي كان على الشاي الغالي والكوب العادي فيه الشاي الأرخص'], 0, 'are supposed to judge = قاعدة، was fooled = خُدع.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'You are not supposed to smoking here.', 'You are not supposed to smoke here.', 'بعد to نستخدم المصدر.'),
            X.writing('اكتب ثلاث جمل عن قواعد وتوقعات في مدرستك أو بيتك مستخدماً be supposed to و be expected to.', 12, ['supposed', 'expected'], 'Students are supposed to arrive before eight. We are expected to finish our homework every day. I was supposed to clean my room yesterday, but I forgot.', 'be supposed to + مصدر، be expected to + مصدر.'),
            X.speaking('انطق الجملة موضحاً التوقع والقاعدة:', 'You are supposed to judge by taste, but you are expected to know that a label can fool you.', 'أبرز supposed to ثم expected to.')
          ],
          homework: 'اكتب خمس جمل عن قواعد وتوقعات في حياتك مستخدماً be supposed to و be expected to. ثم شاهد القصة السابعة عشرة في B2 عند 77:37:56.'
        }),

        L('الحلقة غير العادلة: despite / in spite of / whereas', 'The Unfair Ring: despite, in spite of, whereas', {
          story: { n: 18, t: 280946, titleEn: 'The Unfair Ring', titleAr: 'الحلقة غير العادلة', book: 'The Art of Learning', rule: 'despite, in spite of, whereas' },
          objectives: [
            'استخدام despite و in spite of + اسم أو -ing أو the fact that + جملة.',
            'استخدام whereas للمقارنة بين شيئين متضادين في جملتين كاملتين.',
            'التمييز بين despite / in spite of (حرف جر) و although / whereas (روابط جمل).',
            'تجنب of بعد despite وإضافة but بعد whereas.'
          ],
          sections: [
            S('despite / in spite of / whereas: رغم وبينما', [
              'despite + اسم أو ضمير أو -ing = على الرغم من: Despite having no coach, Yassin improved. = على الرغم من عدم وجود مدرب، تحسّن ياسين. / Despite the noise, he stayed calm. / Despite being smaller, he won.',
              'in spite of = نفس المعنى وأكثر كلمات: In spite of his slow progress, he never stopped. / In spite of the fact that Rami had more experience, the game was close. (the fact that + جملة كاملة).',
              'whereas = بينما، تُقارن بين شيئين متضادين في جملتين كاملتين: Rami played hundreds of fast games, whereas Yassin played ten slow ones. = لعب رامي مئات المباريات السريعة، بينما لعب ياسين عشراً بطيئة.',
              'الفرق: although + جملة كاملة تعبّر عن تناقض، whereas تقارن بين طرفين، despite / in spite of يتبعهما اسم أو -ing لا جملة. أخطاء: (خطأ) Despite he had no coach → Despite having no coach / Although he had no coach. (خطأ) Despite of the noise → Despite the noise. (خطأ) Whereas Rami had a coach, but Yassin did not → Whereas Rami had a coach, Yassin did not.'
            ]),
            S('قصة قصيرة: الحلقة غير العادلة', [
              'Two boys practised chess in the same club. Rami had a private coach and a new computer. Yassin had only an old book and a wooden board. Whereas Rami played hundreds of fast games, Yassin played ten slow ones. Despite having no coach, Yassin wrote down every game and studied his mistakes. In spite of his slow progress, he never stopped. Before the final match, Rami said, \"You are wasting your time with that old book.\" Yassin smiled and said nothing. The final was long. Rami moved quickly, whereas Yassin thought for a full minute before every move. Despite the noise of the crowd, Yassin stayed calm. In spite of the fact that Rami had more experience, the game was close. At the last move, Rami made a small mistake. Yassin saw it and won. Afterwards, Rami asked, \"How did you learn without a coach?\" Yassin opened his book. \"I learn slower, whereas you learn faster. But slow learning stays longer.\"',
              'تدرّب صبيان على الشطرنج في النادي نفسه. كان رامي يملك مدرباً خاصاً وحاسوباً جديداً. وكان ياسين يملك كتاباً قديماً ورقعـة خشبية فقط. بينما لعب رامي مئات المباريات السريعة، لعب ياسين عشراً بطيئة. على الرغم من عدم وجود مدرب، كتب ياسين كل مباراة ودرس أخطاءه. على الرغم من تقدمه البطيء، لم يتوقف قط. قبل المباراة النهائية، قال رامي: «أنت تضيع وقتك بهذا الكتاب القديم». ابتسم ياسين ولم يقل شيئاً. كانت النهائي طويلاً. تحرّك رامي بسرعة، بينما فكّر ياسين دقيقة كاملة قبل كل نقلة. على الرغم من ضجيج الجمهور، بقي ياسين هادئاً. على الرغم من أن رامي كان أكثر خبرة، كانت المباراة متقاربة. في النقلة الأخيرة، ارتكب رامي خطأً صغيراً. رآه ياسين وفاز. بعد ذلك، سأل رامي: «كيف تعلمت دون مدرب؟» فتح ياسين كتابه: «أتعلم أبطأ، بينما تتعلم أنت أسرع. لكن التعلم البطيء يبقى أطول».',
              'لاحظ: Despite having no coach / In spite of his slow progress / Despite the noise / In spite of the fact that (حرف جر + اسم / -ing / the fact that)، Whereas Rami played... Yassin played / whereas Yassin thought / whereas you learn (مقارنة بين جملتين).',
            ])
          ],
          examples: [
            E('Despite having no coach, Yassin improved.', 'على الرغم من عدم وجود مدرب، تحسّن ياسين.', 'despite + -ing'),
            E('In spite of his slow progress, he never stopped.', 'على الرغم من تقدمه البطيء، لم يتوقف.', 'in spite of + اسم'),
            E('Whereas Rami played hundreds of fast games, Yassin played ten slow ones.', 'بينما لعب رامي مئات المباريات السريعة، لعب ياسين عشراً بطيئة.', 'whereas للمقارنة'),
            E('Despite the noise of the crowd, Yassin stayed calm.', 'على الرغم من ضجيج الجمهور، بقي ياسين هادئاً.', 'despite + اسم'),
            E('In spite of the fact that Rami had more experience, the game was close.', 'على الرغم من أن رامي كان أكثر خبرة، كانت المباراة متقاربة.', 'in spite of the fact that + جملة')
          ],
          pron: [
            P('chess', '/tʃes/', 'تشِس', 'النهاية /es/'),
            P('despite', '/dɪˈspaɪt/', 'دِ-سپايت', 'النبر على الثاني'),
            P('whereas', '/ˌwerˈæz/', 'وير-إز', 'النبر على الثاني'),
            P('experience', '/ɪkˈspɪriəns/', 'إك-سپِي-ري-أَنس', 'النبر على الثاني'),
            P('progress', 'اسم: /ˈprɑːɡres/', 'پرا-گرِس', 'اسم: النبر على الأول'),
            P('crowd', '/kraʊd/', 'كراونْد', 'الحركة /aʊ/')
          ],
          vocab: [
            V('chess', 'شطرنج', 'اسم', '/tʃes/', 'Two boys practised chess in the same club.', 'تدرّب صبيان على الشطرنج في النادي نفسه.'),
            V('despite', 'على الرغم من', 'حرف جر', '/dɪˈspaɪt/', 'Despite having no coach, he improved.', 'على الرغم من عدم وجود مدرب، تحسّن.'),
            V('whereas', 'بينما', 'رابط', '/ˌwerˈæz/', 'Whereas Rami played fast games, Yassin played slow ones.', 'بينما لعب رامي مباريات سريعة، لعب ياسين مباريات بطيئة.'),
            V('experience', 'خبرة', 'اسم', '/ɪkˈspɪriəns/', 'Rami had more experience, but the game was close.', 'كان رامي أكثر خبرة، لكن المباراة كانت متقاربة.'),
            V('progress', 'تقدم', 'اسم / فعل', '/ˈprɑːɡres/', 'In spite of his slow progress, he never stopped.', 'على الرغم من تقدمه البطيء، لم يتوقف.'),
            V('crowd', 'جمهور / حشد', 'اسم', '/kraʊd/', 'Despite the noise of the crowd, he stayed calm.', 'على الرغم من ضجيج الجمهور، بقي هادئاً.'),
            V('coach', 'مدرب', 'اسم', '/koʊtʃ/', 'Rami had a private coach.', 'كان لدى رامي مدرب خاص.'),
            V('mistake', 'خطأ', 'اسم', '/mɪˈsteɪk/', 'He studied every mistake and wrote it down.', 'درس كل خطأ وكتبه.')
          ],
          grammar: [
            G('despite / in spite of / whereas', 'despite, in spite of, whereas', [
              'despite / in spite of + اسم أو -ing = على الرغم من: Despite having no coach, he improved. / In spite of his slow progress, he continued. / Despite the noise, he stayed calm.',
              'despite / in spite of + the fact that + جملة كاملة: In spite of the fact that Rami had more experience, the game was close.',
              'whereas = بينما (مقارنة بين جملتين كاملتين): Rami played hundreds of fast games, whereas Yassin played ten slow ones. ولا but بعد whereas، ولا جملة بعد despite: (خطأ) Despite he was tired → Despite being tired / Although he was tired.'
            ], [
              E('Despite the rain, the match continued.', 'على الرغم من المطر، استمرت المباراة.', 'despite + اسم'),
              E('He is quiet, whereas his brother is loud.', 'هو هادئ، بينما أخوه صاخب.', 'whereas للمقارنة')
            ])
          ],
          mistakes: [
            M('Despite he had no coach, he improved.', 'Despite having no coach, he improved.', 'despite + اسم / -ing لا جملة (أو Although he had no coach).'),
            M('Despite of the noise, he stayed calm.', 'Despite the noise, he stayed calm.', 'despite لا تأخذ of.'),
            M('Whereas Rami had a coach, but Yassin did not.', 'Whereas Rami had a coach, Yassin did not.', 'لا نستخدم but مع whereas.'),
            M('In spite of he was tired, he played well.', 'In spite of being tired, he played well.', 'in spite of + -ing لا جملة (أو though he was tired).')
          ],
          dialogues: [
            DLG('رامي وياسين', 'بعد المباراة النهائية للشطرنج', [
              ['رامي', 'You won, Yassin. How did you learn without a coach?', 'فزت يا ياسين. كيف تعلمت دون مدرب؟'],
              ['ياسين', 'Despite having no coach, I wrote down every game. In spite of my slow progress, I never stopped.', 'على الرغم من عدم وجود مدرب، كتبت كل مباراة. وعلى الرغم من تقدمي البطيء، لم أتوقف.'],
              ['رامي', 'I had a computer, whereas you had an old book. And you still won.', 'كان لديّ حاسوب، بينما كان لديك كتاب قديم. ومع ذلك فزت.'],
              ['ياسين', 'You learn faster, whereas I learn slower. But slow learning stays longer.', 'أنت تتعلم أسرع، بينما أتعلم أبطأ. لكن التعلم البطيء يبقى أطول.'],
              ['رامي', 'Despite the difference, we can practise together.', 'على الرغم من الاختلاف، يمكننا التدرب معاً.'],
              ['ياسين', 'I would like that. In spite of everything, chess is more fun with a friend.', 'أود ذلك. على الرغم من كل شيء، الشطرنج أمتع مع صديق.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: ____ having no coach, Yassin improved.', ['Despite', 'Although', 'Whereas', 'Because'], 0, 'despite + -ing.'),
            X.mcq('vocabulary', 'ما معنى «progress»؟', ['تقدم', 'خبرة', 'ضجيج', 'خطأ'], 0, 'progress = تقدم أو تحسن.'),
            X.fill('grammar', 'أكمل بالكلمة المناسبة قبل الاسم:', 'In spite ____ his slow progress, he never stopped.', 'of', 'in spite of + اسم.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['Whereas', 'Rami', 'played', 'fast', 'games,', 'Yassin', 'played', 'slow', 'ones.'], 'whereas + جملة + فاصلة + جملة.'),
            X.translate('ترجم إلى الإنجليزية: «على الرغم من الضجيج، بقي هادئاً.»', 'Despite the noise, he stayed calm.', 'despite + اسم.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Whereas Rami had a coach and a computer, Yassin had only a book, but despite his slow progress, he won the final.', ['بينما كان رامي يملك مدرباً وحاسوباً، كان ياسين يملك كتاباً فقط، لكن على الرغم من تقدمه البطيء، فاز بالنهائي', 'لأن رامي كان يملك مدرباً وحاسوباً، فاز هو بالنهائي بسهولة', 'كان ياسين يملك حاسوباً ومدرباً، بينما كان رامي يملك كتاباً قديماً', 'على الرغم من فوز رامي، توقف ياسين عن التدرب'], 0, 'whereas = بينما، despite + اسم = رغم.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'Despite of the noise, he stayed calm.', 'Despite the noise, he stayed calm.', 'despite لا تأخذ of.'),
            X.writing('اكتب ثلاث جمل تقارن فيها بين شخصين أو شيئين مستخدماً whereas و despite.', 12, ['whereas', 'despite'], 'My brother likes football, whereas I prefer chess. Despite having less time, he practises every day. Whereas he learns fast, I learn slowly but deeply.', 'whereas للمقارنة، despite + اسم / -ing.'),
            X.speaking('انطق الجملة موضحاً التناقض والمقارنة:', 'Despite having no coach, he improved, whereas his friend with a coach stopped practising.', 'أبرز despite ثم whereas.')
          ],
          homework: 'اكتب خمس جمل تقارن فيها بين أشخاص أو أشياء مستخدماً despite / in spite of / whereas. ثم شاهد القصة الثامنة عشرة في B2 عند 78:02:26.'
        }),

        L('الجزء الذي يستحق الحفظ: so ... that / such ... that', 'The Part Worth Saving: so ... that, such ... that', {
          story: { n: 19, t: 282602, titleEn: 'The Part Worth Saving', titleAr: 'الجزء الذي يستحق الحفظ', book: 'The Hard Thing About Hard Things', rule: 'so ... that, such ... that' },
          objectives: [
            'استخدام so + صفة / ظرف + that للتعبير عن النتيجة.',
            'استخدام such + (a/an) + صفة + اسم + that للتعبير عن النتيجة.',
            'استخدام so much / many / few / little + اسم + that.',
            'التمييز بين so و such واختيار التركيب المناسب حسب ما يليهما.'
          ],
          sections: [
            S('so ... that / such ... that: إلى درجة أن', [
              'so + صفة أو ظرف + that = إلى درجة أن: It was so heavy that moving it took ten workers. = كان ثقيلاً جداً لدرجة أن نقله احتاج عشرة عمال. / The ring was so important that it made the whole machine work. / He spoke so quietly that nobody heard him.',
              'such + (a/an) + صفة + اسم + that = إلى درجة أن (مع اسم): It was such a heavy machine that ten workers moved it. / It was such a special part that collectors offered a high price. / They were such old machines that nobody used them. (مع الجمع نستخدم such بلا a).',
              'so much / many / few / little + اسم + that: The company had lost so much money that the director called a meeting. / There were so many problems that nobody slept. / So few people bought it that they stopped the product.',
              'الفرق: so يتبعها صفة أو ظرف فقط (so heavy)، و such يتبعها اسم (such a heavy machine). أخطاء: (خطأ) It was so heavy machine → such a heavy machine. (خطأ) It was such heavy that → so heavy. (خطأ) so much problems → so many problems. (خطأ) such a important part → such an important part.'
            ]),
            S('قصة قصيرة: الجزء الذي يستحق الحفظ', [
              'The company was in trouble. It had lost so much money that the director called an emergency meeting. \"We have such a big problem that we must sell something,\" she said. The factory had an old machine that nobody used. It was so heavy that moving it took ten workers. One engineer, Wael, looked inside it. There was one small part, a rare metal ring. It was such a special part that collectors had offered a high price for it years ago. \"We can sell the ring and save the company,\" Wael said. But the director asked, \"Is it the part worth saving?\" They studied the machine again. The ring was so important to the machine that it made the whole machine work. \"If we sell it, the machine is useless,\" Wael said. \"It is such an important part that we should keep it.\" In the end, they sold the old building instead, and they repaired the machine with the ring. A year later, the machine was so productive that it saved more money than the ring was worth.',
              'كانت الشركة في مأزق. خسرت مالاً كثيراً لدرجة أن المديرة دعت إلى اجتماع طارئ. قالت: «لدينا مشكلة كبيرة لدرجة أن علينا بيع شيء». كان في المصنع آلة قديمة لا يستخدمها أحد. كانت ثقيلة لدرجة أن نقلها احتاج عشرة عمال. نظر مهندس اسمه وائل في داخلها. كان هناك جزء صغير: حلقة معدنية نادرة. كان جزءاً خاصاً لدرجة أن جامعي التحف عرضوا ثمناً عالياً لها قبل سنوات. قال وائل: «يمكننا بيع الحلقة وإنقاذ الشركة». لكن المديرة سألت: «هل هي الجزء الذي يستحق الحفظ؟» درسوا الآلة مرة أخرى. كانت الحلقة مهمة للآلة لدرجة أنها جعلت الآلة كلها تعمل. قال وائل: «إذا بعناها، تصبح الآلة بلا فائدة. إنها جزء مهم لدرجة أن علينا الاحتفاظ به». في النهاية، باعوا المبنى القديم بدلاً منها، وأصلحوا الآلة بالحلقة. بعد عام، كانت الآلة منتجة لدرجة أنها وفّرت مالاً أكثر مما كانت الحلقة تستحق.',
              'لاحظ: so much money that / such a big problem that / so heavy that / such a special part that / so important that / such an important part that / so productive that (so + صفة / such + اسم).',
            ])
          ],
          examples: [
            E('The company had lost so much money that the director called a meeting.', 'خسرت الشركة مالاً كثيراً لدرجة أن المديرة دعت إلى اجتماع.', 'so much + اسم + that'),
            E('It was such a heavy machine that ten workers moved it.', 'كانت آلة ثقيلة لدرجة أن عشرة عمال نقلوها.', 'such + a + صفة + اسم + that'),
            E('It was such a special part that collectors offered a high price.', 'كان جزءاً خاصاً لدرجة أن الجامعين عرضوا ثمناً عالياً.', 'such + a + صفة + اسم'),
            E('The ring was so important that it made the whole machine work.', 'كانت الحلقة مهمة لدرجة أنها جعلت الآلة كلها تعمل.', 'so + صفة + that'),
            E('The machine was so productive that it saved more money than the ring was worth.', 'كانت الآلة منتجة لدرجة أنها وفّرت مالاً أكثر مما كانت الحلقة تستحق.', 'so + صفة + that')
          ],
          pron: [
            P('machine', '/məˈʃiːn/', 'مَ-شين', 'النبر على الثاني'),
            P('heavy', '/ˈhevi/', 'هِ-ڤي', 'النبر على الأول'),
            P('collector', '/kəˈlektər/', 'كِ-لِك-تَر', 'النبر على الثاني'),
            P('productive', '/prəˈdʌktɪv/', 'پرَ-دَك-تِڤ', 'النبر على الثاني'),
            P('emergency', '/ɪˈmɜːrdʒənsi/', 'إ-مِر-جِن-سي', 'النبر على الثاني'),
            P('director', '/dəˈrektər/', 'دِ-رِك-تَر', 'النبر على الثاني')
          ],
          vocab: [
            V('machine', 'آلة', 'اسم', '/məˈʃiːn/', 'The factory had an old machine that nobody used.', 'كان في المصنع آلة قديمة لا يستخدمها أحد.'),
            V('heavy', 'ثقيل', 'صفة', '/ˈhevi/', 'It was so heavy that moving it took ten workers.', 'كانت ثقيلة لدرجة أن نقلها احتاج عشرة عمال.'),
            V('collector', 'جامع تحف', 'اسم', '/kəˈlektər/', 'Collectors had offered a high price for the ring.', 'عرض جامعو التحف ثمناً عالياً للحلقة.'),
            V('productive', 'منتج / مثمر', 'صفة', '/prəˈdʌktɪv/', 'A year later, the machine was very productive.', 'بعد عام، كانت الآلة منتجة جداً.'),
            V('emergency', 'طارئ / حالة طوارئ', 'اسم', '/ɪˈmɜːrdʒənsi/', 'The director called an emergency meeting.', 'دعت المديرة إلى اجتماع طارئ.'),
            V('worth', 'يستحق / بقيمة', 'صفة', '/wɜːrθ/', 'Is it the part worth saving?', 'هل هو الجزء الذي يستحق الحفظ؟'),
            V('rare', 'نادر', 'صفة', '/rer/', 'There was one small rare metal ring inside.', 'كان في الداخل جزء صغير: حلقة معدنية نادرة.'),
            V('useless', 'بلا فائدة', 'صفة', '/ˈjuːsləs/', 'If we sell it, the machine is useless.', 'إذا بعناها، تصبح الآلة بلا فائدة.')
          ],
          grammar: [
            G('so ... that / such ... that', 'so ... that, such ... that', [
              'so + صفة / ظرف + that: It was so heavy that ten workers moved it. / He spoke so quietly that nobody heard him.',
              'such + (a/an) + صفة + اسم + that: It was such a heavy machine that ten workers moved it. / It was such an important part that they kept it. / They were such old machines that nobody used them.',
              'so much / many / few / little + اسم + that: It lost so much money that the director called a meeting. / There were so many problems that nobody slept. والفرق: so + صفة، such + اسم: (خطأ) so heavy machine → such a heavy machine. (خطأ) such heavy that → so heavy.'
            ], [
              E('It was so hot that we stayed inside.', 'كان الجو حاراً لدرجة أننا بقينا في الداخل.', 'so + صفة + that'),
              E('It was such a good film that I watched it twice.', 'كان فيلماً جيداً لدرجة أنني شاهدته مرتين.', 'such + a + صفة + اسم + that')
            ])
          ],
          mistakes: [
            M('It was so heavy machine that nobody moved it.', 'It was such a heavy machine that nobody moved it.', 'قبل الاسم نستخدم such a + صفة + اسم.'),
            M('It was such heavy that nobody moved it.', 'It was so heavy that nobody moved it.', 'قبل الصفة وحدها نستخدم so.'),
            M('There were so much problems that nobody slept.', 'There were so many problems that nobody slept.', 'problems جمع معدود → so many.'),
            M('It was such a important part that we kept it.', 'It was such an important part that we kept it.', 'important تبدأ بحرف متحرك → an.')
          ],
          dialogues: [
            DLG('وائل والمديرة', 'في الاجتماع الطارئ أمام الآلة القديمة', [
              ['المديرة', 'The company has lost so much money that we must sell something. What can we sell?', 'خسرت الشركة مالاً كثيراً لدرجة أن علينا بيع شيء. ماذا يمكننا أن نبيع؟'],
              ['وائل', 'There is a rare metal ring inside this old machine. Collectors offered a high price for it.', 'في هذه الآلة القديمة حلقة معدنية نادرة. عرض جامعو التحف ثمناً عالياً لها.'],
              ['المديرة', 'Is it the part worth saving?', 'هل هي الجزء الذي يستحق الحفظ؟'],
              ['وائل', 'It is such an important part that the whole machine depends on it. If we sell it, the machine is useless.', 'إنها جزء مهم لدرجة أن الآلة كلها تعتمد عليها. إذا بعناها، تصبح الآلة بلا فائدة.'],
              ['المديرة', 'But the machine is so old that nobody uses it!', 'لكن الآلة قديمة لدرجة أن لا أحد يستخدمها!'],
              ['وائل', 'We can repair it. It was so productive ten years ago that it earned more than the ring is worth.', 'يمكننا إصلاحها. كانت منتجة قبل عشر سنوات لدرجة أنها كسبت أكثر مما تستحقه الحلقة.'],
              ['المديرة', 'Then we had better sell the old building instead, and keep the ring.', 'إذن من الأفضل أن نبيع المبنى القديم بدلاً منها، ونحتفظ بالحلقة.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: It was ____ heavy machine that ten workers moved it.', ['such a', 'so', 'such', 'so a'], 0, 'قبل الاسم: such a + صفة + اسم.'),
            X.mcq('vocabulary', 'ما معنى «rare»؟', ['نادر', 'ثقيل', 'قديم', 'غالٍ'], 0, 'rare = غير شائع أو قليل الوجود.'),
            X.fill('grammar', 'أكمل بالكلمة المناسبة قبل الصفة:', 'It was ____ heavy that moving it took ten workers.', 'so', 'so + صفة + that.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['The', 'ring', 'was', 'so', 'important', 'that', 'the', 'machine', 'worked.'], 'so + صفة + that + نتيجة.'),
            X.translate('ترجم إلى الإنجليزية: «كان جزءاً خاصاً لدرجة أن الجامعين عرضوا ثمناً عالياً.»', 'It was such a special part that collectors offered a high price.', 'such a + صفة + اسم + that.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'The machine was so heavy that ten workers moved it, and it had such a rare ring that collectors offered a high price.', ['كانت الآلة ثقيلة لدرجة أن عشرة عمال نقلوها، وكان فيها حلقة نادرة لدرجة أن الجامعين عرضوا ثمناً عالياً', 'كانت الآلة خفيفة فنقلها عامل واحد، والحلقة كانت عادية جداً', 'عشرة جامعي تحف اشتروا الآلة الثقيلة بسبب حلقة عادية', 'كانت الحلقة ثقيلة لدرجة أن العمال لم يستطيعوا نقلها'],
              0, 'so heavy that / such a rare ring that.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'There were so much problems that nobody slept.', 'There were so many problems that nobody slept.', 'جمع معدود → so many.'),
            X.writing('اكتب ثلاث جمل عن مواقف أو أشياء أثرت فيك مستخدماً so ... that و such ... that.', 14, ['so', 'such'], 'The exam was so difficult that I could not sleep. It was such an important day that my whole family came. I was so tired that I forgot my bag at school.', 'so + صفة + that، such + a + صفة + اسم + that.'),
            X.speaking('انطق الجملة موضحاً النتيجة:', 'It was such a heavy machine that ten workers moved it, and the ring was so important that the machine depended on it.', 'أبرز such a heavy ثم so important.')
          ],
          homework: 'اكتب خمس جمل عن أشياء ومواقف مستخدماً so ... that و such ... that. ثم شاهد القصة التاسعة عشرة في B2 عند 78:30:02.'
        }),

        L('الميزة التي لم يحتجها أحد: الجمل الاسمية', 'The Feature Nobody Needed: Noun Clauses', {
          story: { n: 20, t: 284121, titleEn: 'The Feature Nobody Needed', titleAr: 'الميزة التي لم يحتجها أحد', book: 'The Lean Startup', rule: 'Noun Clauses' },
          objectives: [
            'استخدام that + جملة بعد أفعال مثل believe, think, know, show, say.',
            'استخدام whether / if لنقل الأسئلة المغلقة كجمل اسمية.',
            'استخدام أدوات الاستفهام + جملة بترتيب خبري (embedded questions) بعد what / why / how.',
            'استخدام what بمعنى «الشيء الذي» كفاعل أو مفعول.'
          ],
          sections: [
            S('الجملة الاسمية: جملة تعمل كاسم', [
              'الجملة الاسمية (Noun Clause) جملة كاملة تعمل مكان الاسم (فاعل أو مفعول). تبدأ بـ that أو whether / if أو أداة استفهام أو what: The data showed that only two people used it. = أظهرت البيانات أن شخصين فقط استخدماها. / We did not know whether users needed it. / What customers wanted was simple. = ما أراده الزبائن كان بسيطاً.',
              'بعد أفعال الفكر والقول (think, believe, know, say, show, explain, realize): that + جملة: They believed that the feature would help. / Rana realized that the team had solved a problem that nobody had.',
              'الأسئلة المنقولة داخل الجملة لا تأخذ ترتيب السؤال: نستخدم الفاعل قبل الفعل ولا do / does / did: They asked what users wanted. (وليس (خطأ) what did users want). / A user explained why they ignored it. / They wanted to know how many people used it.',
              'whether أو if للأسئلة المغلقة (نعم / لا): They asked whether users liked it. whether أكثر رسمية وتصلح مع or not: whether it was useful or not. وتذكّر: that يمكن حذفها بعد أفعال كثيرة: They believed (that) it would help. لكن لا يمكن حذف أداة الاستفهام.',
            ]),
            S('قصة قصيرة: الميزة التي لم يحتجها أحد', [
              'In a small startup, the team was proud of a new feature. They believed that it would help users. \"What we do not know,\" said the product manager, Rana, \"is whether users actually need it.\" The engineers explained how they had built it. They had worked for three months. But Rana asked a hard question: \"What if nobody uses it?\" They decided to test it with fifty people. The results were surprising. The data showed that only two people used the feature, and one of them was an engineer. \"Why did they ignore it?\" Rana asked. A user explained that the feature was hidden, and that it was too complicated. Rana realized that the team had solved a problem that nobody had. They removed the feature and asked users what they really wanted. The answers were simple: faster search and a clearer screen. Three weeks later, they built both, and customers loved them. \"The lesson,\" Rana said, \"is that what we believe is not always what is true.\"',
              'في شركة ناشئة صغيرة، كان الفريق فخوراً بميزة جديدة. كانوا يعتقدون أنها ستساعد المستخدمين. قالت مديرة المنتج رنا: «ما لا نعرفه هو هل يحتاجها المستخدمون فعلاً». شرح المهندسون كيف بنوها. كانوا قد عملوا ثلاثة أشهر. لكن رنا طرحت سؤالاً صعباً: «ماذا لو لم يستخدمها أحد؟» قرروا اختبارها مع خمسين شخصاً. كانت النتائج مدهشة. أظهرت البيانات أن شخصين فقط استخدماها، وأحدهما مهندس. سألت رنا: «لماذا تجاهلوها؟» شرح مستخدم أنها كانت مخفية، وأنها معقدة جداً. أدركت رنا أن الفريق حلّ مشكلة لم تكن موجودة. أزالوا الميزة وسألوا المستخدمين عما يريدونه حقاً. كانت الإجابات بسيطة: بحث أسرع وشاشة أوضح. بعد ثلاثة أسابيع، بنوا الاثنين، وأحبها الزبائن. قالت رنا: «الدرس هو أن ما نعتقده ليس دائماً ما هو صحيح».',
              'لاحظ: believed that it would help / explained how they had built it / what we do not know / whether users actually need it / the data showed that only two people used it / asked why they ignored it / explained that the feature was hidden / realized that the team had solved / asked what they really wanted (جمل اسمية بعد أفعال الفكر والقول).',
            ])
          ],
          examples: [
            E('They believed that it would help users.', 'كانوا يعتقدون أنها ستساعد المستخدمين.', 'that + جملة بعد believe'),
            E('What we do not know is whether users need it.', 'ما لا نعرفه هو هل يحتاجها المستخدمون.', 'what + جملة كفاعل، whether + جملة'),
            E('The data showed that only two people used it.', 'أظهرت البيانات أن شخصين فقط استخدماها.', 'that + جملة بعد show'),
            E('A user explained why they ignored it.', 'شرح مستخدم لماذا تجاهلوها.', 'أداة استفهام + جملة بترتيب خبري'),
            E('We asked what they really wanted.', 'سألنا عما أرادوه حقاً.', 'what = الشيء الذي')
          ],
          pron: [
            P('feature', '/ˈfiːtʃər/', 'في-تشَر', 'النبر على الأول'),
            P('whether', '/ˈweðər/', 'وِ-ذَر', 'th مجهورة /ð/'),
            P('customer', '/ˈkʌstəmər/', 'كَستَ-مَر', 'النبر على الأول'),
            P('complicated', '/ˈkɑːmplɪkeɪtɪd/', 'كام-پلِ-كَيْ-تِد', 'النبر على الأول'),
            P('data', '/ˈdeɪtə/', 'دَيْ-تَ', 'النبر على الأول'),
            P('believe', '/bɪˈliːv/', 'بِ-ليڤ', 'النبر على الثاني')
          ],
          vocab: [
            V('feature', 'ميزة (في منتج)', 'اسم', '/ˈfiːtʃər/', 'The team was proud of a new feature.', 'كان الفريق فخوراً بميزة جديدة.'),
            V('whether', 'هل (سؤال مغلق)', 'رابط', '/ˈweðər/', 'We did not know whether users needed it.', 'لم نكن نعرف هل يحتاجها المستخدمون.'),
            V('customer', 'زبون', 'اسم', '/ˈkʌstəmər/', 'Customers loved the new search.', 'أحب الزبائن البحث الجديد.'),
            V('complicated', 'معقد', 'صفة', '/ˈkɑːmplɪkeɪtɪd/', 'A user said the feature was too complicated.', 'قال مستخدم إن الميزة معقدة جداً.'),
            V('data', 'بيانات', 'اسم (جمع)', '/ˈdeɪtə/', 'The data showed that only two people used it.', 'أظهرت البيانات أن شخصين فقط استخدماها.'),
            V('believe', 'يعتقد', 'فعل', '/bɪˈliːv/', 'They believed that it would help users.', 'كانوا يعتقدون أنها ستساعد المستخدمين.'),
            V('ignore', 'يتجاهل', 'فعل', '/ɪɡˈnɔːr/', 'Why did users ignore the feature?', 'لماذا تجاهل المستخدمون الميزة؟'),
            V('search', 'بحث', 'اسم / فعل', '/sɜːrtʃ/', 'The answers were faster search and a clearer screen.', 'كانت الإجابات: بحث أسرع وشاشة أوضح.')
          ],
          grammar: [
            G('الجمل الاسمية', 'Noun Clauses', [
              'that + جملة بعد أفعال الفكر والقول: They believed that it would help. / The data showed that only two people used it. / (that can be deleted after many verbs).',
              'whether / if + جملة للأسئلة المغلقة: We did not know whether users needed it. / They asked if it was useful.',
              'أداة استفهام + جملة بترتيب خبري: what they wanted / why they ignored it / how they built it. ولا نستخدم ترتيب السؤال: (خطأ) what did they want → what they wanted. و what = الشيء الذي: What customers wanted was simple.'
            ], [
              E('I know that you are busy.', 'أعرف أنك مشغول.', 'that + جملة'),
              E('Tell me where you live.', 'قل لي أين تعيش.', 'أداة استفهام + جملة خبرية')
            ])
          ],
          mistakes: [
            M('We did not know what did users want.', 'We did not know what users wanted.', 'الجملة الاسمية بترتيب خبري بلا did.'),
            M('They believed that it will help.', 'They believed that it would help.', 'تراجع الزمن بعد فعل ماضٍ: will → would.'),
            M('The data showed that only two people uses it.', 'The data showed that only two people used it.', 'الجملة الاسمية تحافظ على قواعد الفاعل: people used.'),
            M('The feature was hidden, and it was too complicated, what the user explained.', 'A user explained that the feature was hidden and too complicated.', 'نستخدم that بعد explain لا what في مثل هذا الموضع.')
          ],
          dialogues: [
            DLG('رنا والفريق', 'في اجتماع بعد نتائج اختبار الميزة', [
              ['رنا', 'We believed that the feature would help, but what do the data show?', 'اعتقدنا أن الميزة ستساعد، لكن ماذا تُظهر البيانات؟'],
              ['المهندس', 'The data showed that only two people used it.', 'أظهرت البيانات أن شخصين فقط استخدماها.'],
              ['رنا', 'And why did they ignore it? Did anyone ask?', 'ولماذا تجاهلوها؟ هل سأل أحد؟'],
              ['المهندس', 'A user explained that it was hidden and too complicated.', 'شرح مستخدم أنها كانت مخفية ومعقدة جداً.'],
              ['رنا', 'So we solved a problem that nobody had. What do users really want?', 'إذن حللنا مشكلة لم تكن موجودة. ماذا يريد المستخدمون حقاً؟'],
              ['المهندس', 'Faster search and a clearer screen.', 'بحث أسرع وشاشة أوضح.'],
              ['رنا', 'Then let us build what they asked for. The lesson is that what we believe is not always what is true.', 'إذن لنبنِ ما طلبوه. الدرس هو أن ما نعتقده ليس دائماً ما هو صحيح.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: We did not know ____ users needed it.', ['whether', 'that', 'what', 'if did'], 0, 'whether + جملة خبرية للأسئلة المغلقة.'),
            X.mcq('vocabulary', 'ما معنى «feature» في منتج؟', ['ميزة', 'سعر', 'شاشة', 'زبون'], 0, 'feature = خاصية أو ميزة في المنتج.'),
            X.fill('grammar', 'أكمل بالفعل (use) بالشكل الصحيح:', 'The data showed that only two people ____ it.', 'used', 'الجملة الاسمية بترتيب خبري وتحافظ على القواعد.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['What', 'customers', 'wanted', 'was', 'simple.'], 'what + جملة كفاعل.'),
            X.translate('ترجم إلى الإنجليزية: «أظهرت البيانات أن شخصين فقط استخدماها.»', 'The data showed that only two people used it.', 'that + جملة بعد show.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'The team believed that the feature would help, but the data showed that only two people used it, so they asked users what they really wanted.', ['كان الفريق يعتقد أن الميزة ستساعد، لكن البيانات أظهرت أن شخصين فقط استخدماها، لذلك سألوا المستخدمين عما يريدونه حقاً', 'أظهرت البيانات أن الجميع استخدم الميزة، لذلك أضاف الفريق ميزة أخرى', 'اعتقد الفريق أن الميزة لن تساعد، فحذفوها قبل اختبارها', 'سأل المستخدمون الفريق عما إذا كانت البيانات صحيحة، فقال الفريق إنها معقدة'], 0, 'believed that / showed that / what they really wanted = جمل اسمية بترتيب خبري.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'We did not know what did users want.', 'We did not know what users wanted.', 'الجملة الاسمية بترتيب خبري بلا did.'),
            X.writing('اكتب ثلاث جمل فيها جمل اسمية مستخدماً that و whether و what.', 14, ['that', 'what'], 'I think that learning grammar takes time. I am not sure whether I will finish today. What I need is a quiet place and a good book.', 'that + جملة، whether + جملة، what + جملة.'),
            X.speaking('انطق الجملة موضحاً الجمل الاسمية:', 'We believed that it would help, but the data showed that only two people used it, so we asked what they really wanted.', 'أبرز that it would help ثم that only two people used it ثم what they really wanted.')
          ],
          homework: 'اكتب خمس جمل فيها جمل اسمية بعد أفعال الفكر والقول مستخدماً that / whether / أدوات الاستفهام. ثم شاهد القصة العشرين في B2 عند 78:55:21.'
        })
      ]
    },
    /* ================= b2-t5: الدورة الخامسة — القصص 21–25 ================= */
    {
      id: 'b2-t5', slug: 'b2-cycle-5-whatever-phrasal-quantifiers-collocations-comparatives', icon: 'list', color: '#854D0E',
      ar: 'الدورة الخامسة: كلمات -ever والأفعال المركبة والكميات والتراكيب', en: 'Cycle 5: -ever Words, Phrasal Verbs, Quantifiers & Collocations',
      desc: 'القصص 21–25 من الفيديو: مدح أم صراخ، عندما يأتي الضغط، خمسة أسطر على ورقة، كل صوت كان «لا»، آخر راديو سيارة — مع whenever / whatever / however، والأفعال المركبة الثلاثية، و each / every / all / whole، وتراكيب make / do / take / have، و the more ... the more ...',
      lessons: [
        L('مدح أم صراخ: كلمات -ever', 'Praise or Shout: -ever Words', {
          story: { n: 21, t: 285600, titleEn: 'Praise or Shout', titleAr: 'مدح أم صراخ', book: 'Thinking, Fast and Slow', rule: '-ever words (whenever, whatever, however)' },
          objectives: [
            'استخدام whenever و wherever للتعبير عن «كلما / أينما / في أي وقت».',
            'استخدام whatever و whoever و whichever بمعنى «أي شيء / أي شخص / أيهما».',
            'استخدام however + صفة / ظرف بمعنى «مهما كان»، و however كظرف بمعنى «لكن مع ذلك».',
            'التمييز بين -ever words واستخدامها الصحيح في الجملة.'
          ],
          sections: [
            S('كلمات -ever: أيّاً كان', [
              'كلمات -ever تعني «أيّاً كان / مهما كان» وتربط جملة بجملة: whenever = كلما / في أي وقت: Whenever he shouted, nobody remembered the lesson. / whatever = أي شيء / مهما كان: Whatever happened in the exam? / wherever = أينما: Wherever a mistake appeared, he wrote it on the board. / whoever = أي شخص: Whoever found the answer explained it.',
              'however + صفة أو ظرف = مهما كان: However hard the problem was, they tried. = مهما كانت المسألة صعبة، حاولوا. / However slowly you explain, the lesson stays. و however وحدها (بفاصلة) = لكن مع ذلك: It was hard. However, we tried.',
              'whichever = أيهما: Take whichever book you like. و whatever يمكن أن تعمل كاسم: I will do whatever you ask. و whoever كفاعل: Whoever comes first wins.',
              'التمييز: whatever للأشياء، whoever للأشخاص: (خطأ) Whatever comes first wins → Whoever comes first wins. ولا نضيف but بعد however بمعنى «مهما»: (خطأ) However hard he tried, but he failed → However hard he tried, he failed.'
            ]),
            S('قصة قصيرة: مدح أم صراخ', [
              'Mr. Samir was a teacher in a small school. Whenever a student made a mistake, he shouted. Whenever he shouted, everyone stopped for a minute, but nobody remembered the lesson. One evening, his own son came home with a low grade. Samir was about to shout, but he stopped. \"Whatever happened in the exam?\" he asked slowly. His son explained that he had been afraid of the last question. Instead of shouting, Samir praised the parts that his son had done well. The boy looked up. The next week, Samir changed his habit. Wherever a mistake appeared, he wrote it on the board and asked the class to solve it together. However hard the problem was, they tried. Whoever found the answer explained it to the others. \"Whatever you shout, you cannot teach a lesson,\" Samir said. \"But however slowly you explain, the lesson stays.\"',
              'كان السيد سمير معلماً في مدرسة صغيرة. كلما أخطأ طالب، كان يصرخ. وكلما صرخ، توقف الجميع دقيقة، لكن لم يتذكر أحد الدرس. في مساء أحد الأيام، عاد ابنه بدرجة منخفضة. كان سمير على وشك الصراخ، لكنه توقف. سأل ببطء: «ماذا حدث في الامتحان؟» شرح ابنه أنه كان خائفاً من السؤال الأخير. بدلاً من الصراخ، مدح سمير الأجزاء التي أحسن فيها ابنه. رفع الصبي رأسه. في الأسبوع التالي، غيّر سمير عادته. أينما ظهر خطأ، كتبه على السبورة وطلب من الصف حله معاً. مهما كانت المسألة صعبة، حاولوا. وأي شخص وجد الجواب شرحه للآخرين. قال سمير: «مهما صرخت، لا تستطيع تعليم درس. لكن مهما شرحت ببطء، يبقى الدرس».',
              'لاحظ: Whenever a student made..., Whenever he shouted، Whatever happened، Wherever a mistake appeared، However hard the problem was، Whoever found the answer، Whatever you shout، however slowly you explain (كلمات -ever تربط جملتين وتعني أيّاً كان).',
            ])
          ],
          examples: [
            E('Whenever he shouted, nobody remembered the lesson.', 'كلما صرخ، لم يتذكر أحد الدرس.', 'whenever = كلما'),
            E('Whatever happened in the exam?', 'ماذا حدث في الامتحان؟ (أياً كان)', 'whatever للأشياء'),
            E('Wherever a mistake appeared, he wrote it on the board.', 'أينما ظهر خطأ، كتبه على السبورة.', 'wherever = أينما'),
            E('However hard the problem was, they tried.', 'مهما كانت المسألة صعبة، حاولوا.', 'however + صفة'),
            E('Whoever found the answer explained it to the others.', 'أي شخص وجد الجواب شرحه للآخرين.', 'whoever للأشخاص')
          ],
          pron: [
            P('whenever', '/wenˈevər/', 'وِن-إ-ڤَر', 'النبر على الثاني'),
            P('whatever', '/wətˈevər/', 'وَت-إ-ڤَر', 'النبر على الثاني'),
            P('however', '/haʊˈevər/', 'هاو-إ-ڤَر', 'النبر على الثاني'),
            P('whoever', '/huːˈevər/', 'هو-إ-ڤَر', 'النبر على الثاني'),
            P('wherever', '/werˈevər/', 'وير-إ-ڤَر', 'النبر على الثاني'),
            P('mistake', '/mɪˈsteɪk/', 'مِ-ستَيك', 'النبر على الثاني')
          ],
          vocab: [
            V('whenever', 'كلما / في أي وقت', 'رابط', '/wenˈevər/', 'Whenever he shouted, nobody remembered.', 'كلما صرخ، لم يتذكر أحد.'),
            V('whatever', 'أي شيء / مهما كان', 'رابط / ضمير', '/wətˈevər/', 'Whatever happened in the exam?', 'ماذا حدث في الامتحان؟'),
            V('however', 'مهما كان / لكن مع ذلك', 'رابط / ظرف', '/haʊˈevər/', 'However hard the problem was, they tried.', 'مهما كانت المسألة صعبة، حاولوا.'),
            V('whoever', 'أي شخص', 'ضمير', '/huːˈevər/', 'Whoever found the answer explained it.', 'أي شخص وجد الجواب شرحه.'),
            V('wherever', 'أينما', 'رابط', '/werˈevər/', 'Wherever a mistake appeared, he wrote it.', 'أينما ظهر خطأ، كتبه.'),
            V('mistake', 'خطأ', 'اسم', '/mɪˈsteɪk/', 'Whenever a student made a mistake, he shouted.', 'كلما أخطأ طالب، صرخ.'),
            V('praise', 'مدح / يمدح', 'اسم / فعل', '/preɪz/', 'He praised the parts that his son had done well.', 'مدح الأجزاء التي أحسن فيها ابنه.'),
            V('grade', 'درجة', 'اسم', '/ɡreɪd/', 'His son came home with a low grade.', 'عاد ابنه بدرجة منخفضة.')
          ],
          grammar: [
            G('كلمات -ever', '-ever words', [
              'المعنى «أيّاً كان»: whatever (أي شيء)، whoever (أي شخص)، whichever (أيهما)، whenever (كلما / أي وقت)، wherever (أينما)، however + صفة / ظرف (مهما كان).',
              'تصل جملتين: Whenever he shouted, everyone stopped. / Whoever comes first wins. / However hard it was, they tried. و whatever / whoever تعمل كاسم أيضاً: I will do whatever you ask.',
              'however وحدها بفاصلة = لكن مع ذلك: It was hard. However, we tried. ولا but بعد however بمعنى «مهما»: (خطأ) However hard he tried, but he failed → However hard he tried, he failed.'
            ], [
              E('Whatever you choose, I will support you.', 'أيّاً ما تختار، سأدعمك.', 'whatever للأشياء'),
              E('Whenever I visit my grandmother, she makes tea.', 'كلما زرت جدتي، تصنع الشاي.', 'whenever = كلما')
            ])
          ],
          mistakes: [
            M('Whatever comes first wins the race.', 'Whoever comes first wins the race.', 'للأشخاص نستخدم whoever.'),
            M('However hard he tried, but he failed.', 'However hard he tried, he failed.', 'لا نستخدم but مع however.'),
            M('Whatever you are tired, keep going.', 'However tired you are, keep going.', 'مهما كان + صفة → however + صفة.'),
            M('Whenever he shouts, nobody remembered the lesson.', 'Whenever he shouted, nobody remembered the lesson.', 'اتساق الزمن في القصة الماضية: shouted / remembered.')
          ],
          dialogues: [
            DLG('سمير وابنه', 'في البيت بعد الامتحان', [
              ['سمير', 'Whatever happened in the exam? You look sad.', 'ماذا حدث في الامتحان؟ تبدو حزيناً.'],
              ['الابن', 'I was afraid of the last question, Dad. Whenever I see a hard question, my mind stops.', 'كنت خائفاً من السؤال الأخير يا أبي. كلما رأيت سؤالاً صعباً، يتوقف ذهني.'],
              ['سمير', 'However hard it is, you can try. And I will not shout at you.', 'مهما كان صعباً، يمكنك المحاولة. ولن أصرخ في وجهك.'],
              ['الابن', 'Why not? You always shout.', 'لماذا لا؟ أنت دائماً تصرخ.'],
              ['سمير', 'Because whenever I shouted, nobody remembered. I am the one who must change.', 'لأنه كلما صرخت، لم يتذكر أحد. أنا من يجب أن يتغير.'],
              ['الابن', 'So whatever I do, you will help me?', 'إذن أيّاً كان ما أفعله، ستساعدني؟'],
              ['سمير', 'Whoever needs help will get it. And however slowly we go, we will learn.', 'أي شخص يحتاج المساعدة سيجدها. ومهما كان تقدمنا بطيئاً، سنتعلم.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: ____ a mistake appeared, he wrote it on the board.', ['Wherever', 'Whatever', 'Whoever', 'However'], 0, 'مكان → wherever.'),
            X.mcq('vocabulary', 'ما معنى «praise»؟', ['مدح', 'إهمال', 'صراخ', 'خطأ'], 0, 'praise = يمدح أو يثني.'),
            X.fill('grammar', 'أكمل بالكلمة المناسبة (however + صفة):', '____ tired you are, keep going.', 'However', 'مهما كان + صفة → however + صفة.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['Whoever', 'found', 'the', 'answer', 'explained', 'it', 'to', 'the', 'others.'], 'whoever = أي شخص.'),
            X.translate('ترجم إلى الإنجليزية: «مهما كانت المسألة صعبة، حاولوا.»', 'However hard the problem was, they tried.', 'however + صفة + جملة.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Whenever he shouted, nobody remembered, but wherever he explained slowly, the students solved the problems together.', ['كلما صرخ، لم يتذكر أحد، لكن أينما شرح ببطء، حل الطلاب المسائل معاً', 'كلما صرخ، تذكر الجميع الدرس، لكن أينما شرحت ببطء، لم يفهم أحد', 'أينما ذهب، صرخ الطلاب في وجهه، لذلك لم يحل أحد المسائل', 'مهما كانت المسألة صعبة، توقف سمير عن الشرح وطلب من الطلاب الصراخ'], 0, 'whenever = كلما، wherever = أينما.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'Whatever comes first wins the race.', 'Whoever comes first wins the race.', 'للأشخاص نستخدم whoever.'),
            X.writing('اكتب ثلاث جمل عن عاداتك أو نصائح لعادات دراسة مستخدماً whenever و however و whoever.', 12, ['whenever', 'however'], 'Whenever I feel tired, I take a short break. However hard the lesson is, I try one small part. Whoever helps me is a good friend.', 'whenever = كلما، however + صفة = مهما.'),
            X.speaking('انطق الجملة موضحاً الربط:', 'Whenever he shouted, nobody remembered, but however slowly he explained, the lesson stayed.', 'أبرز whenever ثم however.')
          ],
          homework: 'اكتب خمس جمل عن عاداتك مستخدماً كلمات -ever الأربع على الأقل. ثم شاهد القصة الحادية والعشرين في B2 عند 79:20:00.'
        }),

        L('عندما يأتي الضغط: الأفعال المركبة الثلاثية', 'When the Pressure Comes: Three-part Phrasal Verbs', {
          story: { n: 22, t: 287180, titleEn: 'When the Pressure Comes', titleAr: 'عندما يأتي الضغط', book: 'The Power of Habit', rule: 'Three-part Phrasal Verbs' },
          objectives: [
            'التعرف على الأفعال المركبة الثلاثية الشائعة واستخدامها.',
            'معرفة أن المفعول يأتي بعد الفعل المركب كاملاً وأنه غير قابل للفصل.',
            'استخدام -ing بعد حرف الجر في هذه الأفعال.',
            'وصف الضغط وحل المشكلات بأفعال مركبة دقيقة.'
          ],
          sections: [
            S('الأفعال المركبة الثلاثية: فعل + حرف + حرف جر', [
              'الأفعال المركبة الثلاثية (Three-part Phrasal Verbs) تتكون من فعل + ظرف + حرف جر، مثل: put up with (يتحمل)، look forward to (يتطلع إلى)، run out of (ينفد من)، come up with (يبتكر / يجد)، keep up with (يواكب)، look up to (يحترم / يقدّر)، catch up with (يلحق بـ)، get out of (يتخلص من)، take care of (يعتني بـ)، face up to (يواجه).',
              'المفعول يأتي بعد الفعل كامله ولا يمكن فصله: We put up with the noise. (وليس (خطأ) put up it with / put the noise up with). / We ran out of time. / She came up with a plan.',
              'بعد حرف الجر الأخير يأتي اسم أو -ing: I am looking forward to seeing you. / He got out of doing the extra work. / They kept up with working late.',
              'أخطاء شائعة: (خطأ) looking forward to see you → to seeing you. (خطأ) ran out time → ran out of time. (خطأ) came with up a plan → came up with a plan. (خطأ) put up the noise with → put up with the noise.'
            ]),
            S('قصة قصيرة: عندما يأتي الضغط', [
              'When the pressure comes, habits decide what we do. At a busy factory, a team had to keep up with a new machine. The manager, Sami, looked forward to a quiet weekend, but the machine broke on Friday. The workers ran out of time and patience. Some wanted to get out of the extra work. Sami asked them to put up with one more day. \"We can\'t put up with this alone,\" said one worker. \"We need to come up with a better plan.\" Sami looked up to that worker, a quiet woman named Huda. She suggested taking care of the small problems first. The team came up with a checklist and caught up with the work by Monday. \"Pressure does not change people,\" Sami said later. \"It shows the habits they already have.\"',
              'عندما يأتي الضغط، تحدد العادات ما نفعله. في مصنع مزدحم، كان على فريق أن يواكب آلة جديدة. كان المدير سامي يتطلع إلى نهاية أسبوع هادئة، لكن الآلة تعطلت يوم الجمعة. نفد الوقت والصبر من العمال. أراد بعضهم التخلص من العمل الإضافي. طلب سامي منهم التحمل يوماً آخر. قال عامل: «لا نستطيع التحمل وحدنا. نحتاج إلى ابتكار خطة أفضل». كان سامي يحترم ذلك العامل، امرأة هادئة اسمها هدى. اقترحت الاعتناء بالمشكلات الصغيرة أولاً. ابتكر الفريق قائمة تحقق ولحق بالعمل بحلول الاثنين. قال سامي لاحقاً: «الضغط لا يغيّر الناس. إنه يُظهر العادات التي لديهم بالفعل».',
              'لاحظ: keep up with، looked forward to، ran out of، get out of، put up with، come up with، looked up to، taking care of، caught up with (فعل + حرفان، والمفعول بعدها كاملاً).',
            ])
          ],
          examples: [
            E('We had to keep up with the new machine.', 'كان علينا مواكبة الآلة الجديدة.', 'keep up with = يواكب'),
            E('I am looking forward to a quiet weekend.', 'أتطلع إلى نهاية أسبوع هادئة.', 'look forward to + اسم / -ing'),
            E('We ran out of time and patience.', 'نفد منا الوقت والصبر.', 'run out of = ينفد من'),
            E('She came up with a checklist.', 'ابتكرت قائمة تحقق.', 'come up with = يبتكر'),
            E('We can\'t put up with this alone.', 'لا نستطيع التحمل وحدنا.', 'put up with = يتحمل')
          ],
          pron: [
            P('pressure', '/ˈpreʃər/', 'پرِ-شَر', 'النبر على الأول'),
            P('phrasal', '/ˈfreɪzl/', 'فرَيْ-زِل', 'النبر على الأول'),
            P('patience', '/ˈpeɪʃns/', 'پَيْ-شِنس', 'النبر على الأول'),
            P('checklist', '/ˈtʃeklɪst/', 'تشِك-لِست', 'النبر على الأول'),
            P('forward', '/ˈfɔːrwərd/', 'فور-وَرْد', 'النبر على الأول'),
            P('alone', '/əˈloʊn/', 'أَ-لوون', 'النبر على الثاني')
          ],
          vocab: [
            V('put up with', 'يتحمل / يتعايش مع', 'فعل مركب', '/pʊt ʌp wɪð/', 'The workers put up with the pressure for one more day.', 'تحمل العمال الضغط يوماً آخر.'),
            V('look forward to', 'يتطلع إلى', 'فعل مركب', '/lʊk ˈfɔːrwərd tuː/', 'Sami looked forward to a quiet weekend.', 'كان سامي يتطلع إلى نهاية أسبوع هادئة.'),
            V('run out of', 'ينفد من', 'فعل مركب', '/rʌn aʊt əv/', 'They ran out of time and patience.', 'نفد منهم الوقت والصبر.'),
            V('come up with', 'يبتكر / يجد (فكرة)', 'فعل مركب', '/kʌm ʌp wɪð/', 'The team came up with a checklist.', 'ابتكر الفريق قائمة تحقق.'),
            V('keep up with', 'يواكب / يلحق بـ', 'فعل مركب', '/kiːp ʌp wɪð/', 'The team had to keep up with the machine.', 'كان على الفريق مواكبة الآلة.'),
            V('look up to', 'يحترم / يقدّر', 'فعل مركب', '/lʊk ʌp tuː/', 'Sami looked up to Huda for her calm ideas.', 'كان سامي يحترم هدى لأفكارها الهادئة.'),
            V('get out of', 'يتخلص من / يتجنب', 'فعل مركب', '/ɡet aʊt əv/', 'Some workers wanted to get out of the extra work.', 'أراد بعض العمال التخلص من العمل الإضافي.'),
            V('take care of', 'يعتني بـ', 'فعل مركب', '/teɪk ker əv/', 'Huda suggested taking care of the small problems first.', 'اقترحت هدى الاعتناء بالمشكلات الصغيرة أولاً.')
          ],
          grammar: [
            G('الأفعال المركبة الثلاثية', 'Three-part Phrasal Verbs', [
              'فعل + ظرف + حرف جر: put up with / look forward to / run out of / come up with / keep up with / look up to / catch up with / get out of / take care of / face up to.',
              'المفعول بعد الفعل كاملاً وغير قابل للفصل: We put up with the noise. / We ran out of time. / She came up with a plan. (خطأ) put up the noise with.',
              'بعد حرف الجر نستخدم اسم أو -ing: I am looking forward to seeing you. / He got out of doing the work. / They caught up with working late.'
            ], [
              E('I cannot put up with the noise anymore.', 'لم أعد أتحمل الضجيج.', 'put up with + مفعول'),
              E('We are looking forward to meeting you.', 'نتطلع إلى لقائك.', 'look forward to + -ing')
            ])
          ],
          mistakes: [
            M('I am looking forward to see you.', 'I am looking forward to seeing you.', 'بعد to في هذا الفعل نستخدم -ing.'),
            M('I cannot put up it with.', 'I cannot put up with it.', 'المفعول بعد الفعل كاملاً.'),
            M('We ran out time.', 'We ran out of time.', 'run out of (بحرف of).'),
            M('He came with up a plan.', 'He came up with a plan.', 'الترتيب: come up with.')
          ],
          dialogues: [
            DLG('سامي وهدى', 'في المصنع يوم الجمعة بعد تعطل الآلة', [
              ['سامي', 'The machine broke, and the workers are tired. We have to keep up with the orders.', 'تعطلت الآلة والعمال متعبون. علينا مواكبة الطلبات.'],
              ['هدى', 'I know. We ran out of time and patience, but we can put up with one more day.', 'أعرف. نفد منا الوقت والصبر، لكننا نستطيع التحمل يوماً آخر.'],
              ['سامي', 'Some of them want to get out of the extra work. I understand them.', 'بعضهم يريد التخلص من العمل الإضافي. أنا أفهمهم.'],
              ['هدى', 'Let us come up with a better plan instead. I suggest taking care of the small problems first.', 'لنبتكر خطة أفضل بدلاً من ذلك. أقترح الاعتناء بالمشكلات الصغيرة أولاً.'],
              ['سامي', 'You are right. I look up to your calm ideas, Huda.', 'أنت محقة. أنا أحترم أفكارك الهادئة يا هدى.'],
              ['هدى', 'Thank you. And after this, I am looking forward to a real weekend!', 'شكراً. وبعد هذا، أتطلع إلى نهاية أسبوع حقيقية!']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: We had to keep ____ with the new machine.', ['up', 'out', 'of', 'to'], 0, 'keep up with = يواكب.'),
            X.mcq('vocabulary', 'ما معنى «come up with»؟', ['يبتكر / يجد فكرة', 'ينفد من', 'يتحمل', 'يحترم'], 0, 'come up with = يبتكر حلولاً أو أفكاراً.'),
            X.fill('grammar', 'أكمل بالحرف الناقص:', 'We ran ____ of time and patience.', 'out', 'run out of = ينفد من.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['I', 'am', 'looking', 'forward', 'to', 'seeing', 'you.'], 'look forward to + -ing.'),
            X.translate('ترجم إلى الإنجليزية: «لا نستطيع التحمل وحدنا.»', 'We cannot put up with this alone.', 'put up with + المفعول كاملاً.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'The workers had to keep up with the machine, ran out of time, and came up with a checklist to catch up with the work.', ['كان على العمال مواكبة الآلة، فنفد وقتهم، فابتكروا قائمة تحقق للحاق بالعمل', 'تخلص العمال من الآلة الجديدة لأنهم لم يحتاجوا إلى قائمة تحقق', 'احترم العمال الآلة الجديدة ولم يواجهوا أي ضغط أو نقص في الوقت', 'نفد صبر المدير فدفع للعمال أجرة إضافية ليتوقفوا عن العمل'], 0, 'keep up with / ran out of / came up with / catch up with.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'I cannot put up it with.', 'I cannot put up with it.', 'المفعول بعد الفعل المركب الثلاثي كاملاً.'),
            X.writing('اكتب ثلاث جمل عن مواقف ضغط في دراستك مستخدماً ثلاثة أفعال مركبة ثلاثية على الأقل.', 14, ['up', 'out'], 'Last week, I ran out of time before my exam. I had to keep up with three subjects at once. My friend helped me come up with a study plan, and I caught up with the work by Friday.', 'keep up with / run out of / come up with / catch up with + مفعول.'),
            X.speaking('انطق الجملة موضحاً الأفعال المركبة:', 'We ran out of time, but we came up with a plan and kept up with the work.', 'أبرز ran out of ثم came up with ثم kept up with.')
          ],
          homework: 'اكتب خمس جمل عن مواقف ضغط واجهتها مستخدماً أفعالاً مركبة ثلاثية متنوعة. ثم شاهد القصة الثانية والعشرين في B2 عند 79:46:20.'
        }),

        L('خمسة أسطر على ورقة: each / every / all / whole', 'Five Lines on Paper: each, every, all, whole', {
          story: { n: 23, t: 289714, titleEn: 'Five Lines on Paper', titleAr: 'خمسة أسطر على ورقة', book: 'The Checklist Manifesto', rule: 'each, every, all, whole' },
          objectives: [
            'استخدام each و every مع الاسم المفرد والفرق بينهما في المعنى.',
            'استخدام all مع الجمع وغير المعدود، و whole مع الاسم المفرد.',
            'استخدام each of / all of + اسم معرفة أو ضمير مع توافق الفعل.',
            'وصف فريق أو مجموعة بأدوات الكمية الصحيحة.'
          ],
          sections: [
            S('each / every / all / whole: كل، جميع، كامل', [
              'each + اسم مفرد = كل فرد على حدة: Each doctor must read one line. / Each operation is different. و every + اسم مفرد = جميع الأفراد عموماً (كلمجموعة): Every patient needs a check. / Every member of the team must agree. و every + عدد = كل (كم مرة): every two hours. فقط each و every يأخذان الاسم المفرد: (خطأ) every patients → every patient.',
              'all + جمع أو غير معدود = جميع: All the nurses love lists. / All the work was finished. و whole + اسم مفرد = كامل: the whole team = الفريق كله. / the whole room = الغرفة كلها. ونقول the whole team (بـ the قبلها) والفرق: All the members of the team agreed = The whole team agreed.',
              'each of / every one of / all of + ال / ضمير الجمع: Each of us is an expert. (فعل مفرد) / All of us are experts. (فعل جمع) / Each of the doctors has a list. / All of the doctors have lists.',
              'أخطاء: (خطأ) Each doctors has a list → Each doctor has a list. (خطأ) Every patients need a check → Every patient needs a check. (خطأ) All the team agreed → The whole team agreed (أو All the team members agreed). (خطأ) The whole books are on the shelf → All the books are on the shelf.'
            ]),
            S('قصة قصيرة: خمسة أسطر على ورقة', [
              'At a big hospital, five lines on paper saved a life. Dr. Yara was a famous surgeon. She did not like lists. \"I know each operation by heart,\" she said. But a young nurse, Layla, showed her a checklist: five simple lines. \"Every patient needs a check before the operation,\" Layla explained. \"Each doctor must read one line out loud, and the whole team must agree.\" Dr. Yara was not convinced. \"All the nurses love lists,\" she said. \"But each operation is different.\" That week, during a difficult surgery, the team used the checklist. The fifth line asked: \"Is the patient the right one?\" The whole room stopped. All the members looked at the file. It was the wrong patient. Nothing had happened yet. Dr. Yara was silent for a long time. \"Each of us is an expert,\" she said finally, \"but all of us together can forget. The whole team needs the list.\" From that day, every operation began with five lines on paper.',
              'في مستشفى كبير، أنقذت خمسة أسطر على ورقة حياة إنسان. كانت د. يارا جرّاحة مشهورة. لم تحب القوائم. قالت: «أعرف كل عملية عن ظهر قلب». لكن ممرضة شابة اسمها ليلى أرتها قائمة تحقق: خمسة أسطر بسيطة. شرحت ليلى: «كل مريض يحتاج إلى فحص قبل العملية. على كل طبيب أن يقرأ سطراً بصوت عالٍ، وعلى الفريق كله أن يوافق». لم تقتنع د. يارا. قالت: «كل الممرضات يحببن القوائم. لكن كل عملية مختلفة». في ذلك الأسبوع، أثناء جراحة صعبة، استخدم الفريق القائمة. سأل السطر الخامس: «هل المريض هو الصحيح؟» توقفت الغرفة كلها. نظر كل الأعضاء إلى الملف. كان المريض خاطئاً. لم يحدث شيء بعد. صمتت د. يارا طويلاً. قالت أخيراً: «كل واحد منا خبير، لكننا جميعاً معاً يمكن أن ننسى. الفريق كله يحتاج القائمة». من ذلك اليوم، بدأت كل عملية بخمسة أسطر على ورقة.',
              'لاحظ: each operation / each doctor / each of us is (مفرد)، every patient / every member / every operation (مفرد)، all the nurses / all the members / all of us are (جمع)، the whole team / the whole room (كامل).',
            ])
          ],
          examples: [
            E('Each doctor must read one line out loud.', 'على كل طبيب أن يقرأ سطراً بصوت عالٍ.', 'each = كل فرد على حدة'),
            E('Every patient needs a check before the operation.', 'كل مريض يحتاج فحصاً قبل العملية.', 'every = جميعهم عموماً'),
            E('All the nurses love lists.', 'كل الممرضات يحببن القوائم.', 'all + جمع'),
            E('The whole team must agree.', 'على الفريق كله أن يوافق.', 'whole + مفرد'),
            E('Each of us is an expert.', 'كل واحد منا خبير.', 'each of + ضمير + فعل مفرد')
          ],
          pron: [
            P('surgery', '/ˈsɜːrdʒəri/', 'سِر-جَ-ري', 'النبر على الأول'),
            P('surgeon', '/ˈsɜːrdʒən/', 'سِر-جِن', 'النبر على الأول'),
            P('patient', '/ˈpeɪʃnt/', 'پَيْ-شِنت', 'النبر على الأول'),
            P('checklist', '/ˈtʃeklɪst/', 'تشِك-لِست', 'النبر على الأول'),
            P('whole', '/hoʊl/', 'هوول', 'حرف w صامت'),
            P('nurse', '/nɜːrs/', 'نِرس', 'الحركة /ɜːr/')
          ],
          vocab: [
            V('each', 'كل (فرد على حدة)', 'محدِّد', '/iːtʃ/', 'Each doctor must read one line.', 'على كل طبيب أن يقرأ سطراً.'),
            V('every', 'كل (جميعهم)', 'محدِّد', '/ˈevri/', 'Every patient needs a check.', 'كل مريض يحتاج فحصاً.'),
            V('all', 'جميع', 'محدِّد', '/ɔːl/', 'All the nurses love lists.', 'كل الممرضات يحببن القوائم.'),
            V('whole', 'كامل / كله', 'صفة', '/hoʊl/', 'The whole team must agree.', 'على الفريق كله أن يوافق.'),
            V('surgery', 'جراحة', 'اسم', '/ˈsɜːrdʒəri/', 'During a difficult surgery, they used the checklist.', 'أثناء جراحة صعبة، استخدموا القائمة.'),
            V('patient', 'مريض', 'اسم', '/ˈpeɪʃnt/', 'The whole room looked at the patient\'s file.', 'نظرت الغرفة كلها إلى ملف المريض.'),
            V('checklist', 'قائمة تحقق', 'اسم', '/ˈtʃeklɪst/', 'Five lines on paper saved a life.', 'أنقذت خمسة أسطر على ورقة حياة إنسان.'),
            V('nurse', 'ممرضة', 'اسم', '/nɜːrs/', 'A young nurse showed her the checklist.', 'أرتها ممرضة شابة القائمة.')
          ],
          grammar: [
            G('each / every / all / whole', 'each, every, all, whole', [
              'each + مفرد = كل فرد على حدة: Each doctor reads one line. / every + مفرد = جميعهم عموماً: Every patient needs a check. / every two hours = كل ساعتين.',
              'all + جمع أو غير معدود: All the nurses love lists. / All the work was done. / whole + مفرد (مع the): the whole team / the whole room.',
              'each of / all of + ال أو ضمير: Each of us is an expert. (مفرد) / All of us are experts. (جمع). وأخطاء: (خطأ) every patients → every patient. (خطأ) all the team → the whole team.'
            ], [
              E('Each student has a book.', 'كل طالب لديه كتاب (على حدة).', 'each + مفرد'),
              E('Every student passed the exam.', 'كل الطلاب نجحوا في الامتحان.', 'every + مفرد (الجميع)'),
              E('All the students passed.', 'كل الطلاب نجحوا.', 'all + جمع'),
              E('The whole class passed.', 'الصف كله نجح.', 'whole + مفرد')
            ])
          ],
          mistakes: [
            M('Each doctors has a list.', 'Each doctor has a list.', 'each + اسم مفرد + فعل مفرد.'),
            M('Every patients need a check.', 'Every patient needs a check.', 'every + مفرد + فعل مفرد.'),
            M('All the team agreed.', 'The whole team agreed.', 'للمجموعة ككل: the whole team (أو all the team members).'),
            M('The whole books are on the shelf.', 'All the books are on the shelf.', 'مع الجمع نستخدم all لا whole.')
          ],
          dialogues: [
            DLG('د. يارا وليلى', 'في غرفة العمليات قبل الجراحة', [
              ['ليلى', 'Dr. Yara, every patient needs a check before the operation.', 'د. يارا، كل مريض يحتاج فحصاً قبل العملية.'],
              ['يارا', 'I know each operation by heart. I do not need a list.', 'أعرف كل عملية عن ظهر قلب. لا أحتاج إلى قائمة.'],
              ['ليلى', 'Each doctor reads one line, and the whole team agrees. It takes one minute.', 'يقرأ كل طبيب سطراً، ويوافق الفريق كله. يستغرق ذلك دقيقة واحدة.'],
              ['يارا', 'All the nurses love lists, but each operation is different.', 'كل الممرضات يحببن القوائم، لكن كل عملية مختلفة.'],
              ['ليلى', 'Exactly. And all of us together can forget one small thing.', 'بالضبط. وكلنا معاً يمكن أن ننسى شيئاً صغيراً.'],
              ['يارا', 'Fine. Let us use your five lines.', 'حسناً. لنستخدم أسطرك الخمسة.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: ____ patient needs a check before the operation.', ['Every', 'All', 'Whole', 'Each of'], 0, 'every + اسم مفرد + فعل مفرد.'),
            X.mcq('vocabulary', 'ما معنى «surgeon»؟', ['جرّاح', 'ممرضة', 'مريض', 'مدير'], 0, 'surgeon = طبيب متخصص في الجراحة.'),
            X.fill('grammar', 'أكمل بالكلمة المناسبة (whole / all):', 'The ____ team agreed on the checklist.', 'whole', 'the whole + اسم مفرد = المجموعة كاملة.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['Each', 'of', 'us', 'is', 'an', 'expert.'], 'each of + ضمير + فعل مفرد.'),
            X.translate('ترجم إلى الإنجليزية: «على الفريق كله أن يوافق.»', 'The whole team must agree.', 'the whole + مفرد + فعل.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Each doctor must read one line, every patient needs a check, and the whole team must agree before the surgery.', ['على كل طبيب قراءة سطر، وكل مريض يحتاج فحصاً، وعلى الفريق كله الموافقة قبل الجراحة', 'على كل ممرضة قراءة كل الأسطر، ولا يحتاج المريض إلى فحص قبل الجراحة', 'كل الفريق يقرأ خمسة أسطر في وقت واحد، ثم يُفحص المريض بعد الجراحة', 'لا يحتاج الطبيب إلى قراءة أي سطر، لأن كل عملية معروفة عن ظهر قلب'], 0, 'each + مفرد / every + مفرد / the whole team.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'Every patients need a check.', 'Every patient needs a check.', 'every + اسم مفرد + فعل مفرد.'),
            X.writing('اكتب ثلاث جمل عن صفك أو عائلتك مستخدماً each و every و all و whole.', 14, ['each', 'whole'], 'Each student in my class has a notebook. Every student must bring a pencil. All the teachers check our work every week, and the whole class passed the first test.', 'each / every + مفرد، all + جمع، whole + مفرد.'),
            X.speaking('انطق الجملة موضحاً أدوات الكمية:', 'Each doctor read one line, every patient was checked, and the whole team agreed.', 'أبرز each ثم every ثم the whole.')
          ],
          homework: 'اكتب خمس جمل عن مدرستك أو عائلتك مستخدماً each و every و all و whole. ثم شاهد القصة الثالثة والعشرين في B2 عند 80:28:34.'
        }),

        L('كل صوت كان «لا»: تراكيب make / do / take / have', 'Every Vote Was No: make, do, take, have collocations', {
          story: { n: 24, t: 291235, titleEn: 'Every Vote Was No', titleAr: 'كل صوت كان «لا»', book: 'The Hard Thing About Hard Things', rule: 'make, do, take, have collocations' },
          objectives: [
            'حفظ تراكيب make الشائعة: make a decision, a mistake, a plan, a difference.',
            'حفظ تراكيب do الشائعة: do homework, do research, do business, do your best.',
            'حفظ تراكيب take الشائعة: take a risk, take time, take responsibility, take a break.',
            'حفظ تراكيب have الشائعة: have a meeting, a problem, an idea، وتجنب تراكيبها الخاطئة.'
          ],
          sections: [
            S('make / do / take / have: أي فعل مع أي اسم؟', [
              'make + اسم: make a decision (يتخذ قراراً)، make a mistake (يرتكب خطأً)، make a plan (يضع خطة)، make a choice (يختار)، make money (يجني مالاً)، make progress (يحرز تقدماً)، make an effort (يبذل جهداً)، make a difference (يُحدث فرقاً): He made a plan and took a risk. / I have an idea that can make a difference.',
              'do + اسم: do homework (ينجز الواجب)، do work (يقوم بالعمل)، do business (يتعامل تجارياً)، do a favour (يصنع معروفاً)، do your best (أبذل قصارك)، do research (يجري بحثاً)، do damage (يتلف): Do your homework before you decide. / She did months of research.',
              'take + اسم: take a risk (يجازف)، take time (يستغرق وقتاً)، take care (يهتم)، take a photo (يصوّر)، take responsibility (يتحمل المسؤولية)، take a break (يستريح)، take a decision (اتخاذ قرار — شائع في البريطانية): He took the responsibility. / We took a break after two hours.',
              'have + اسم: have a meeting (يعقد اجتماعاً)، have a problem (تواجهه مشكلة)، have an idea (تخطر له فكرة)، have a look (يلقي نظرة)، have a discussion (يتناقش): They had a meeting on Monday. / We have a problem with the machine. وأخطاء شائعة: (خطأ) do a decision → make a decision. (خطأ) make homework → do homework. (خطأ) take a mistake → make a mistake. (خطأ) have a decision → make a decision.'
            ]),
            S('قصة قصيرة: كل صوت كان «لا»', [
              'Khalid was the founder of a small software company. On Monday, he had a meeting with his board. He had to make a decision: should they stop their old product? He made a plan and took a risk: he wanted to build something new. The board listened. When the vote came, every vote was no. \"You are making a mistake,\" one member said. \"Do your homework before you decide.\" Khalid took a deep breath. He had done months of research, and he had taken photos of customers using the product. He had even done a favour for the biggest customer. \"I have an idea that can make a difference,\" he said. \"But I need time to do it well.\" The board gave him three months. He took the responsibility and worked day and night. Three months later, the new product had its first hundred customers. The board had a second meeting. This time, every vote was yes. \"It is easy to make a decision when everyone agrees,\" Khalid said. \"The hard thing is to take responsibility when nobody does.\"',
              'كان خالد مؤسِّس شركة برمجيات صغيرة. في يوم الاثنين، عقد اجتماعاً مع مجلس الإدارة. كان عليه اتخاذ قرار: هل يوقفون منتجهم القديم؟ وضع خطة وجازف: أراد بناء شيء جديد. استمع المجلس. عندما جاء التصويت، كان كل صوت «لا». قال عضو: «أنت ترتكب خطأً. أنجز واجبك قبل أن تقرر». أخذ خالد نفساً عميقاً. كان قد أجرى بحثاً لأشهر، والتقط صوراً لزبائن يستخدمون المنتج. بل صنع معروفاً لأكبر زبون. قال: «لديّ فكرة يمكن أن تُحدث فرقاً. لكنني أحتاج وقتاً لإنجازها جيداً». منحه المجلس ثلاثة أشهر. تحمّل المسؤولية وعمل ليلاً ونهاراً. بعد ثلاثة أشهر، كان للمنتج الجديد أول مئة زبون. عقد المجلس اجتماعاً ثانياً. هذه المرة، كان كل صوت «نعم». قال خالد: «من السهل اتخاذ قرار عندما يوافق الجميع. الصعب هو تحمّل المسؤولية عندما لا يفعل أحد».',
              'لاحظ: had a meeting / had a problem? / have an idea (have + اسم)، make a decision / made a plan / making a mistake / make a difference (make + اسم)، took a risk / took a deep breath / taken photos / took the responsibility (take + اسم)، had done months of research / done a favour / do it well / do your homework (do + اسم)، كلها تراكيب ثابتة.',
            ])
          ],
          examples: [
            E('He had to make a decision about the old product.', 'كان عليه اتخاذ قرار بشأن المنتج القديم.', 'make a decision'),
            E('He made a plan and took a risk.', 'وضع خطة وجازف.', 'make a plan / take a risk'),
            E('Do your homework before you decide.', 'أنجز واجبك قبل أن تقرر.', 'do homework'),
            E('I have an idea that can make a difference.', 'لديّ فكرة يمكن أن تُحدث فرقاً.', 'have an idea / make a difference'),
            E('He took the responsibility for the product.', 'تحمّل مسؤولية المنتج.', 'take responsibility')
          ],
          pron: [
            P('decision', '/dɪˈsɪʒn/', 'دِ-سِ-ژِن', 'النبر على الثاني'),
            P('responsibility', '/rɪˌspɑːnsəˈbɪləti/', 'رِ-سپان-سَ-بِ-لَ-تي', 'النبر على الرابع'),
            P('mistake', '/mɪˈsteɪk/', 'مِ-ستَيك', 'النبر على الثاني'),
            P('research', 'اسم: /ˈriːsɜːrtʃ/', 'ري-سِرتش', 'اسم: النبر على الأول'),
            P('difference', '/ˈdɪfrəns/', 'دِف-رَنس', 'النبر على الأول'),
            P('board', '/bɔːrd/', 'بورد', 'الحركة /ɔːr/')
          ],
          vocab: [
            V('decision', 'قرار', 'اسم', '/dɪˈsɪʒn/', 'He had to make a decision on Monday.', 'كان عليه اتخاذ قرار يوم الاثنين.'),
            V('responsibility', 'مسؤولية', 'اسم', '/rɪˌspɑːnsəˈbɪləti/', 'He took the responsibility and worked day and night.', 'تحمّل المسؤولية وعمل ليلاً ونهاراً.'),
            V('mistake', 'خطأ', 'اسم', '/mɪˈsteɪk/', 'You are making a mistake, one member said.', 'قال عضو: أنت ترتكب خطأً.'),
            V('research', 'بحث', 'اسم / فعل', '/ˈriːsɜːrtʃ/', 'He had done months of research.', 'كان قد أجرى بحثاً لأشهر.'),
            V('difference', 'فرق', 'اسم', '/ˈdɪfrəns/', 'I have an idea that can make a difference.', 'لديّ فكرة يمكن أن تُحدث فرقاً.'),
            V('board', 'مجلس إدارة', 'اسم', '/bɔːrd/', 'The board voted on the plan.', 'صوّت مجلس الإدارة على الخطة.'),
            V('risk', 'خطر / مخاطرة', 'اسم', '/rɪsk/', 'He took a risk and built something new.', 'جازف وبنى شيئاً جديداً.'),
            V('meeting', 'اجتماع', 'اسم', '/ˈmiːtɪŋ/', 'He had a meeting with his board.', 'عقد اجتماعاً مع مجلس إدارته.')
          ],
          grammar: [
            G('تراكيب make / do / take / have', 'make, do, take, have collocations', [
              'make: make a decision, make a mistake, make a plan, make a choice, make money, make progress, make an effort, make a difference: He made a decision. / You are making a mistake.',
              'do: do homework, do research, do business, do a favour, do your best, do damage: Do your homework. / He did months of research.',
              'take: take a risk, take time, take care, take a photo, take responsibility, take a break: He took a risk. / He took responsibility. / have: have a meeting, have a problem, have an idea, have a look, have a discussion: We had a meeting.',
              'لا نخلط: (خطأ) do a decision → make a decision. / (خطأ) make homework → do homework. / (خطأ) take a mistake → make a mistake.'
            ], [
              E('I need to make a decision tomorrow.', 'أحتاج أن أتخذ قراراً غداً.', 'make + decision'),
              E('She did her best in the exam.', 'بذلت قصارها في الامتحان.', 'do + your best'),
              E('Let us take a break and have a look at the plan.', 'لنسترح ونلقي نظرة على الخطة.', 'take a break / have a look')
            ])
          ],
          mistakes: [
            M('I did a decision yesterday.', 'I made a decision yesterday.', 'make a decision.'),
            M('I made my homework before dinner.', 'I did my homework before dinner.', 'do homework.'),
            M('He took a mistake in the report.', 'He made a mistake in the report.', 'make a mistake.'),
            M('We have a decision to do.', 'We have a decision to make.', 'have + اسم + to make (القرار يُتخذ).')
          ],
          dialogues: [
            DLG('خالد ومجلس الإدارة', 'في الاجتماع الثاني بعد ثلاثة أشهر', [
              ['العضو', 'Khalid, you made a decision alone. We took a risk with you, but every vote was no.', 'خالد، اتخذت قراراً وحدك. جازفنا معك، لكن كل صوت كان «لا».'],
              ['خالد', 'I know. I took responsibility for it. And I did months of research before I started.', 'أعرف. تحملت المسؤولية عنه. وأجريت بحثاً لأشهر قبل أن أبدأ.'],
              ['العضو', 'Now the product has a hundred customers. You made a difference.', 'الآن للمنتج مئة زبون. لقد أحدثت فرقاً.'],
              ['خالد', 'We made a difference together. I had an idea, but the team did the work.', 'أحدثنا فرقاً معاً. كانت لديّ فكرة، لكن الفريق أنجز العمل.'],
              ['العضو', 'What did you learn?', 'ماذا تعلمت؟'],
              ['خالد', 'It is easy to make a decision when everyone agrees. The hard thing is to take responsibility when nobody does.', 'من السهل اتخاذ قرار عندما يوافق الجميع. الصعب هو تحمّل المسؤولية عندما لا يفعل أحد.'],
              ['العضو', 'Then this time, let us make the decision together. All in favour? Every vote was yes.', 'إذن هذه المرة، لنتخذ القرار معاً. من يوافق؟ كان كل صوت «نعم».']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: He had to ____ a decision about the product.', ['make', 'do', 'take', 'have'], 0, 'make a decision.'),
            X.mcq('vocabulary', 'ما معنى «responsibility»؟', ['مسؤولية', 'خطر', 'قرار', 'بحث'], 0, 'responsibility = ما أنت مسؤول عنه.'),
            X.fill('grammar', 'أكمل بالفعل المناسب:', 'I need to ____ my homework before dinner.', 'do', 'do homework.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['He', 'took', 'a', 'risk', 'and', 'built', 'something', 'new.'], 'take a risk.'),
            X.translate('ترجم إلى الإنجليزية: «بذلت قصارى جهدي في الامتحان.»', 'I did my best in the exam.', 'do your best.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Khalid made a plan and took a risk, and although every vote was no, the team did the work and made a difference.', ['وضع خالد خطة وجازف، ورغم أن كل صوت كان لا، أنجز الفريق العمل وأحدث فرقاً', 'لم يضع خالد خطة ولم يجازف، لكن كل الأصوات كانت نعم فنجح بسهولة', 'ارتكب خالد خطأً في البحث فرفض الفريق العمل معه', 'خالد أخذ استراحة طويلة وعقد اجتماعاً واحداً فقط'], 0, 'made a plan / took a risk / did the work / made a difference.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'I did a decision yesterday.', 'I made a decision yesterday.', 'make a decision.'),
            X.writing('اكتب ثلاث جمل عن قرارات ومسؤوليات في حياتك مستخدماً four collocations مختلفة على الأقل.', 14, ['made', 'took'], 'Last year, I made a decision to study English every day. I took a risk and spoke in front of my class. I did my homework carefully, and it made a difference to my confidence.', 'made a decision / took a risk / did my homework / made a difference.'),
            X.speaking('انطق الجملة موضحاً التراكيب:', 'He made a plan, took a risk, and took responsibility for the decision.', 'أبرز made a plan ثم took a risk ثم took responsibility.')
          ],
          homework: 'اكتب خمس جمل عن قرارات ومسؤوليات مستخدماً تراكيب make / do / take / have الصحيحة. ثم شاهد القصة الرابعة والعشرين في B2 عند 80:53:55.'
        }),

        L('آخر راديو سيارة: the more ... the more ...', 'The Last Car Radio: the more ... the more ...', {
          story: { n: 25, t: 292690, titleEn: 'The Last Car Radio', titleAr: 'آخر راديو سيارة', book: 'How the Mighty Fall', rule: 'the more ..., the more ...' },
          objectives: [
            'تكوين تراكيب the more ... the more ... للتعبير عن تغيير متزامن.',
            'استخدام the less ... the less / the more في المقارنة بين جملتين.',
            'استخدام الصيغة المختصرة: The more, the better.',
            'وصف سبب ونتيجة متغيرة في قصة شركة أو تجربة.'
          ],
          sections: [
            S('the more ... the more ...: كلما زاد... زاد...', [
              'التركيب: the + مقارنة + جملة، the + مقارنة + جملة. ويعني أن شيئاً يزداد أو ينقص مع شيء آخر: The more phones improved, the less people needed a radio. = كلما تحسنت الهواتف، قلّ احتياج الناس إلى الراديو. / The more you practise, the better you become. / The more honest we are, the faster we can change.',
              'يمكن استخدام the less: The less people listened, the less they bought. / The less you fear mistakes, the more you try. ويمكن استخدام صفات أخرى: The sooner you start, the easier it gets. / The older I get, the more patient I become.',
              'الترتيب: تبدأ كل جملة بـ the + المقارنة، ثم فاعل + فعل. في الجملة القصيرة يمكن حذف الفعل: The more, the better. = كلما زاد، كان أفضل. / The sooner, the better. = كلما أسرع، كان أفضل.',
              'أخطاء: (خطأ) The more he worked, he earned more → The more he worked, the more he earned. (خطأ) More he learned, more he understood → The more ... the more ... (خطأ) The more you practise, the best you become → the better you become. وتأكد من اتساق المعنى: The less people listened, the more they bought (خطأ منطقي إن لم يوجد سبب).',
            ]),
            S('قصة قصيرة: آخر راديو سيارة', [
              'In the 1990s, car radios were in every car. A company named Sound Star made millions of them. But every year, the more phones improved, the less people needed a radio. The company did not see it. The more it produced, the more money it lost. \"The more we make, the more we sell,\" the director said. He was wrong. The less people listened to radio, the less they bought. One young engineer, Nadia, suggested a new product: a radio that also played music from a phone. \"The more we try to be everything, the less we are anything,\" she warned. But the director refused to change. Five years later, the company was almost dead. A new director came. She said, \"The more honest we are with ourselves, the faster we can change.\" They stopped making old radios and focused on car speakers, which people still wanted. The more they focused, the stronger they became. \"The more you learn from failure,\" she said, \"the less you fear it.\"',
              'في التسعينيات، كان راديو السيارة في كل سيارة. شركة اسمها ساوند ستار صنعت الملايين منها. لكن كل عام، كلما تحسنت الهواتف، قلّ احتياج الناس إلى الراديو. لم ترَ الشركة ذلك. كلما زادت الإنتاج، زادت الخسارة. قال المدير: «كلما صنعنا أكثر، بعنا أكثر». كان مخطئاً. كلما قلّ استماع الناس إلى الراديو، قلّ شراؤهم. اقترحت مهندسة شابة اسمها نادية منتجاً جديداً: راديو يشغّل أيضاً الموسيقى من الهاتف. حذّرت: «كلما حاولنا أن نكون كل شيء، صرنا شيئاً أقل». لكن المدير رفض التغيير. بعد خمس سنوات، كانت الشركة شبه ميتة. جاء مدير جديد. قالت: «كلما كنا أكثر صدقاً مع أنفسنا، تغيّرنا أسرع». توقفوا عن صنع الراديو القديم وركزوا على مكبرات صوت السيارة، التي ما زال الناس يريدونها. كلما ركزوا، زادوا قوة. قالت: «كلما تعلمت من الفشل أكثر، خفته أقل».',
              'لاحظ: the more phones improved, the less people needed، the more it produced, the more money it lost، the more we make, the more we sell، the less people listened, the less they bought، the more we try..., the less we are، The more honest we are, the faster we can change، The more they focused, the stronger they became، The more you learn..., the less you fear (the + مقارنة + جملة، the + مقارنة + جملة).',
            ])
          ],
          examples: [
            E('The more phones improved, the less people needed a radio.', 'كلما تحسنت الهواتف، قلّ احتياج الناس إلى الراديو.', 'تغيير متزامن: أكثر / أقل'),
            E('The more it produced, the more money it lost.', 'كلما زادت الإنتاج، زادت الخسارة.', 'the more ... the more ...'),
            E('The more we try to be everything, the less we are anything.', 'كلما حاولنا أن نكون كل شيء، صرنا شيئاً أقل.', 'مقارنة بين جملتين'),
            E('The more honest we are with ourselves, the faster we can change.', 'كلما كنا أكثر صدقاً مع أنفسنا، تغيّرنا أسرع.', 'صفات مختلفة: more honest / faster'),
            E('The more you learn from failure, the less you fear it.', 'كلما تعلمت من الفشل أكثر، خفته أقل.', 'the more / the less')
          ],
          pron: [
            P('radio', '/ˈreɪdioʊ/', 'رَيْ-دي-و', 'النبر على الأول'),
            P('profit', '/ˈprɑːfɪt/', 'پرا-فِت', 'النبر على الأول'),
            P('improve', '/ɪmˈpruːv/', 'إم-پروڤ', 'النبر على الثاني'),
            P('focus', '/ˈfoʊkəs/', 'فو-كِس', 'النبر على الأول'),
            P('failure', '/ˈfeɪljər/', 'فَيْ-ليَر', 'النبر على الأول'),
            P('honest', '/ˈɑːnɪst/', 'آ-نِست', 'حرف h يُنطق')
          ],
          vocab: [
            V('radio', 'راديو', 'اسم', '/ˈreɪdioʊ/', 'Car radios were in every car in the 1990s.', 'كان راديو السيارة في كل سيارة في التسعينيات.'),
            V('improve', 'يتحسن / يحسّن', 'فعل', '/ɪmˈpruːv/', 'The more phones improved, the less people needed a radio.', 'كلما تحسنت الهواتف، قلّ احتياج الناس إلى الراديو.'),
            V('focus', 'يركز / تركيز', 'فعل / اسم', '/ˈfoʊkəs/', 'They focused on car speakers.', 'ركّزوا على مكبرات صوت السيارة.'),
            V('failure', 'فشل', 'اسم', '/ˈfeɪljər/', 'The more you learn from failure, the less you fear it.', 'كلما تعلمت من الفشل أكثر، خفته أقل.'),
            V('honest', 'صادق', 'صفة', '/ˈɑːnɪst/', 'The more honest we are, the faster we change.', 'كلما كنا أكثر صدقاً، تغيّرنا أسرع.'),
            V('produce', 'ينتج', 'فعل', '/prəˈduːs/', 'The more it produced, the more money it lost.', 'كلما زادت الإنتاج، زادت الخسارة.'),
            V('lose', 'يخسر', 'فعل', '/luːz/', 'The company lost money every year.', 'خسرت الشركة مالاً كل عام.'),
            V('sell', 'يبيع', 'فعل', '/sel/', 'The more we make, the more we sell, the director said.', 'قال المدير: كلما صنعنا أكثر، بعنا أكثر.')
          ],
          grammar: [
            G('the more ... the more ...', 'the more ..., the more ...', [
              'التكوين: the + مقارنة + جملة، the + مقارنة + جملة: The more you practise, the better you become. / The more phones improved, the less people needed a radio.',
              'يمكن استخدام the less وأي مقارنة: The less people listened, the less they bought. / The sooner you start, the easier it gets. / The older I get, the more patient I become.',
              'الصيغة المختصرة: The more, the better. / The sooner, the better. ولا تنسَ the في الجزأين: (خطأ) More he learned, more he understood → The more he learned, the more he understood.'
            ], [
              E('The more you read, the better you write.', 'كلما قرأت أكثر، كتبت أفضل.', 'the + مقارنة + جملة، the + مقارنة + جملة'),
              E('The sooner we leave, the sooner we arrive.', 'كلما غادرنا أسرع، وصلنا أسرع.', 'the sooner ... the sooner ...')
            ])
          ],
          mistakes: [
            M('The more he worked, he earned more.', 'The more he worked, the more he earned.', 'يجب the في الجزء الثاني أيضاً.'),
            M('More he learned, more he understood.', 'The more he learned, the more he understood.', 'نبدأ كل جزء بـ the + المقارنة.'),
            M('The more you practise, the best you become.', 'The more you practise, the better you become.', 'نستخدم المقارنة better لا التفضيل best.'),
            M('The less people listened, the more they bought.', 'The less people listened, the less they bought.', 'حافظ على اتساق المعنى: أقل استماعاً → أقل شراءً.')
          ],
          dialogues: [
            DLG('نادية والمدير الجديد', 'في مصنع ساوند ستار بعد سنوات من الخسارة', [
              ['المدير', 'Nadia, why did we lose so much money?', 'نادية، لماذا خسرنا مالاً كثيراً؟'],
              ['نادية', 'The more phones improved, the less people needed a radio. And the more we produced, the more money we lost.', 'كلما تحسنت الهواتف، قلّ احتياج الناس إلى الراديو. وكلما زاد إنتاجنا، زادت خسارتنا.'],
              ['المدير', 'So the more we made, the less people wanted it?', 'إذن كلما صنعنا أكثر، أراد الناس أقل؟'],
              ['نادية', 'Exactly. The less people listened to radio, the less they bought.', 'بالضبط. كلما قلّ استماع الناس إلى الراديو، قلّ شراؤهم.'],
              ['المدير', 'Then the more honest we are with ourselves, the faster we can change. What do people still want?', 'إذن كلما كنا أكثر صدقاً مع أنفسنا، تغيّرنا أسرع. ماذا ما زال الناس يريدون؟'],
              ['نادية', 'Car speakers. The more we focus on them, the stronger we will become.', 'مكبرات صوت السيارة. كلما ركزنا عليها، زادت قوتنا.'],
              ['المدير', 'And the more we learn from failure, the less we fear it.', 'وكلما تعلمنا من الفشل أكثر، خفناه أقل.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: The more you practise, ____ you become.', ['the better', 'better', 'the best', 'more better'], 0, 'the + مقارنة في الجزء الثاني.'),
            X.mcq('vocabulary', 'ما معنى «failure»؟', ['فشل', 'نجاح', 'تركيز', 'صدق'], 0, 'failure = عدم النجاح أو الخسارة.'),
            X.fill('grammar', 'أكمل بالكلمة المناسبة:', 'The ____ people listened to the radio, the less they bought.', 'less', 'تغيير متزامن: أقل → أقل.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['The', 'more', 'you', 'read,', 'the', 'better', 'you', 'write.'], 'the + مقارنة + جملة، the + مقارنة + جملة.'),
            X.translate('ترجم إلى الإنجليزية: «كلما تعلمت من الفشل أكثر، خفته أقل.»', 'The more you learn from failure, the less you fear it.', 'the more ... the less ...'),
            X.listen('استمع وحدد المعنى الصحيح:', 'The more phones improved, the less people needed a radio, so the more the company produced, the more money it lost.', ['كلما تحسنت الهواتف، قلّ احتياج الناس إلى الراديو، لذلك كلما زادت الشركة الإنتاج، زادت الخسارة', 'كلما تحسنت الهواتف، زاد احتياج الناس إلى الراديو، لذلك ربحت الشركة أكثر', 'كلما زاد الإنتاج، قلّت الخسارة لأن الناس اشتروا أكثر', 'الهواتف لم تتغير، والشركة لم تخسر شيئاً'], 0, 'the more improved, the less needed / the more produced, the more lost.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'More he learned, more he understood.', 'The more he learned, the more he understood.', 'the + المقارنة في كل جزء.'),
            X.writing('اكتب ثلاث جمل عن عادات أو تجارب تستخدم فيها the more ... the more ... أو the less.', 14, ['more', 'less'], 'The more I speak English, the more confident I feel. The less I sleep, the more tired I am in class. The more I read, the better my writing becomes.', 'the + مقارنة + جملة، the + مقارنة + جملة.'),
            X.speaking('انطق الجملة موضحاً العلاقة:', 'The more honest we are with ourselves, the faster we can change, and the more we learn from failure, the less we fear it.', 'أبرز the more honest ثم the faster، و the more we learn ثم the less.')
          ],
          homework: 'اكتب خمس جمل مستخدماً the more ... the more ... أو the less في وصف تجاربك. ثم شاهد القصة الخامسة والعشرين في B2 عند 81:18:10.'
        })
      ]
    },
    /* ================= b2-t6: الدورة السادسة — القصص 26–30 ================= */
    {
      id: 'b2-t6', slug: 'b2-cycle-6-future-causative-reporting-expectations', icon: 'zap', color: '#713F12',
      ar: 'الدورة السادسة: المستقبل والتسبيب والنقل والتوقعات', en: 'Cycle 6: Future, Causatives, Reporting & Expectations',
      desc: 'القصص 26–30 من الفيديو: القطار المستحيل، الضابط الذي كان يسمع «لا» دائماً، العام الذي توقف فيه، الاستهجان في بوسطن، عشرون عاماً أو أكثر — مع المستقبل المستمر والتام، و get something done / get someone to، وأفعال النقل، والأفعال التي تتغير معانيها، و be supposed to / be expected to.',
      lessons: [
        L('القطار المستحيل: المستقبل المستمر والتام', 'The Impossible Train: Future Continuous & Future Perfect', {
          story: { n: 26, t: 294190, titleEn: 'The Impossible Train', titleAr: 'القطار المستحيل', book: 'Smarter Faster Better', rule: 'Future Continuous & Future Perfect' },
          objectives: [
            'مراجعة المستقبل التام: will have + التصريف الثالث للحدث المكتمل قبل وقت مستقبلي.',
            'مراجعة المستقبل المستمر: will be + -ing للحدث الجاري في وقت مستقبلي.',
            'استخدام المستقبل التام المستمر: will have been + -ing للمدة قبل وقت مستقبلي.',
            'وصف خطط طويلة الأمد بأهداف قابلة للقياس والتواريخ.'
          ],
          sections: [
            S('ثلاث صيغ للمستقبل: مستمر، تام، وتام مستمر', [
              'المستقبل المستمر: will be + -ing = سيكون جارياً في لحظة مستقبلية: At this time next year, we will be testing the first train. = في هذا الوقت من العام القادم، سنكون نختبر أول قطار. / Tomorrow at nine, I will be working.',
              'المستقبل التام: will have + التصريف الثالث = سيكتمل بحلول وقت مستقبلي (غالباً with by): By next summer, we will have finished the first tunnel. = بحلول الصيف القادم، سنكون قد أنهينا النفق الأول. / By 2030, the train will have carried one million people.',
              'المستقبل التام المستمر: will have been + -ing = سيستمر لفترة حتى وقت مستقبلي، مع التركيز على المدة: By 2030, they will have been working on the railway for twelve years. = بحلول 2030، سيكونون قد عملوا على السكة اثني عشر عاماً.',
              'الفرق: in progress at that moment (مستمر: will be testing) / completed before that moment (تام: will have finished) / duration before that moment (تام مستمر: will have been working). ولا نجمع will مع forms خاطئة: (خطأ) will have finish → will have finished. (خطأ) will be test → will be testing. (خطأ) will have been work → will have been working.'
            ]),
            S('قصة قصيرة: القطار المستحيل', [
              'People said that the mountain train was impossible. The engineer, Mariam, did not agree. She wrote three sentences on the wall of the office. \"By next summer, we will have finished the first tunnel. At this time next year, we will be testing the first train. By 2030, the train will have carried one million people.\" Her team laughed. \"One million? We have no train yet!\" \"Exactly,\" Mariam said. \"So we will have to work hard.\" Every month, they checked the plan. In winter, a storm stopped the work for three weeks. \"We will not have finished the tunnel by summer,\" an engineer said. \"Then we will be working every weekend,\" Mariam answered. They repaired the tunnel and tested the first train in autumn. On the first day, an old man bought a ticket. He said, \"I have waited fifty years for this train.\" Mariam smiled. \"And by 2030, one million people will have waited for it too.\"',
              'قال الناس إن قطار الجبل مستحيل. لم توافق المهندسة مريم. كتبت ثلاث جمل على جدار المكتب: «بحلول الصيف القادم، سنكون قد أنهينا النفق الأول. في هذا الوقت من العام القادم، سنكون نختبر أول قطار. بحلول 2030، سيكون القطار قد نقل مليون شخص». ضحك فريقها: «مليون؟ ليس لدينا قطار بعد!» قالت مريم: «بالضبط. لذلك سيكون علينا العمل بجد». كل شهر، كانوا يتحققون من الخطة. في الشتاء، أوقفت عاصفة العمل ثلاثة أسابيع. قال مهندس: «لن نكون قد أنهينا النفق بحلول الصيف». أجابت مريم: «إذن سنكون نعمل كل عطلة أسبوع». أصلحوا النفق واختبروا أول قطار في الخريف. في اليوم الأول، اشترى رجل عجوز تذكرة. قال: «انتظرت هذا القطار خمسين عاماً». ابتسمت مريم: «وبحلول 2030، سيكون مليون شخص قد انتظروه أيضاً».',
              'لاحظ: will have finished (تام)، will be testing (مستمر)، will have carried (تام)، will not have finished (نفي التام)، will be working (مستمر)، will have waited (تام)، have waited (مضارع تام).',
            ])
          ],
          examples: [
            E('By next summer, we will have finished the first tunnel.', 'بحلول الصيف القادم، سنكون قد أنهينا النفق الأول.', 'will have + p.p. + by'),
            E('At this time next year, we will be testing the first train.', 'في هذا الوقت من العام القادم، سنكون نختبر أول قطار.', 'will be + -ing'),
            E('By 2030, the train will have carried one million people.', 'بحلول 2030، سيكون القطار قد نقل مليون شخص.', 'المستقبل التام'),
            E('We will not have finished the tunnel by summer.', 'لن نكون قد أنهينا النفق بحلول الصيف.', 'نفي المستقبل التام'),
            E('We will be working every weekend.', 'سنكون نعمل كل عطلة أسبوع.', 'المستقبل المستمر')
          ],
          pron: [
            P('tunnel', '/ˈtʌnl/', 'تَ-نِل', 'النبر على الأول'),
            P('engineer', '/ˌendʒɪˈnɪr/', 'إن-جِ-نير', 'النبر على الأخير'),
            P('impossible', '/ɪmˈpɑːsəbl/', 'إم-پا-سَ-بِل', 'النبر على الثاني'),
            P('test', '/test/', 'تِست', 'الحركة /e/'),
            P('carry', '/ˈkæri/', 'كا-ري', 'النبر على الأول'),
            P('mountain', '/ˈmaʊntn/', 'ماونْ-تِن', 'النبر على الأول')
          ],
          vocab: [
            V('tunnel', 'نفق', 'اسم', '/ˈtʌnl/', 'We will have finished the first tunnel by summer.', 'سنكون قد أنهينا النفق الأول بحلول الصيف.'),
            V('engineer', 'مهندس / مهندسة', 'اسم', '/ˌendʒɪˈnɪr/', 'The engineer, Mariam, wrote three sentences on the wall.', 'كتبت المهندسة مريم ثلاث جمل على الجدار.'),
            V('impossible', 'مستحيل', 'صفة', '/ɪmˈpɑːsəbl/', 'People said that the mountain train was impossible.', 'قال الناس إن قطار الجبل مستحيل.'),
            V('test', 'يختبر', 'فعل', '/test/', 'At this time next year, we will be testing the first train.', 'في هذا الوقت من العام القادم، سنكون نختبر أول قطار.'),
            V('carry', 'ينقل / يحمل', 'فعل', '/ˈkæri/', 'By 2030, the train will have carried one million people.', 'بحلول 2030، سيكون القطار قد نقل مليون شخص.'),
            V('mountain', 'جبل', 'اسم', '/ˈmaʊntn/', 'The train crosses the mountain.', 'يعبر القطار الجبل.'),
            V('plan', 'خطة / يخطط', 'اسم / فعل', '/plæn/', 'Every month, they checked the plan.', 'كل شهر، كانوا يتحققون من الخطة.'),
            V('storm', 'عاصفة', 'اسم', '/stɔːrm/', 'A storm stopped the work for three weeks.', 'أوقفت عاصفة العمل ثلاثة أسابيع.')
          ],
          grammar: [
            G('المستقبل المستمر والتام والتام المستمر', 'Future Continuous & Future Perfect', [
              'will be + -ing = فعل جارٍ في لحظة مستقبلية: At this time next year, we will be testing the first train. / I will be working tomorrow at nine.',
              'will have + التصريف الثالث = فعل مكتمل قبل وقت مستقبلي (غالباً by): By next summer, we will have finished the tunnel. / By 2030, the train will have carried one million people.',
              'will have been + -ing = مدة مستمرة حتى وقت مستقبلي: By 2030, they will have been working for twelve years. ولا تجمع الصيغ خطأً: (خطأ) will have finish → will have finished. (خطأ) will be test → will be testing.'
            ], [
              E('By Sunday, I will have finished this book.', 'بحلول الأحد، سأكون قد أنهيت هذا الكتاب.', 'اكتمال قبل وقت مستقبلي'),
              E('At ten tomorrow, I will be studying.', 'في العاشرة غداً، سأكون أدرس.', 'جارٍ في لحظة مستقبلية')
            ])
          ],
          mistakes: [
            M('By next year, we will finish the tunnel.', 'By next year, we will have finished the tunnel.', 'مع by (الاكتمال قبل وقت) نستخدم will have + p.p.'),
            M('At this time next year, we will test the train.', 'At this time next year, we will be testing the train.', 'الفعل الجاري في لحظة مستقبلية → will be + -ing.'),
            M('We will not have finish by summer.', 'We will not have finished by summer.', 'will have + التصريف الثالث.'),
            M('By 2030, the train will carried one million people.', 'By 2030, the train will have carried one million people.', 'لا يكفي will + ماضٍ؛ نستخدم will have + p.p.')
          ],
          dialogues: [
            DLG('مريم والفريق', 'في المكتب أمام جدار الخطط', [
              ['مريم', 'By next summer, we will have finished the first tunnel. At this time next year, we will be testing the first train.', 'بحلول الصيف القادم، سنكون قد أنهينا النفق الأول. وفي هذا الوقت من العام القادم، سنكون نختبر أول قطار.'],
              ['المهندس', 'One million people by 2030? We have no train yet!', 'مليون شخص بحلول 2030؟ ليس لدينا قطار بعد!'],
              ['مريم', 'Exactly. So we will have to work hard. The storm cost us three weeks.', 'بالضبط. لذلك سيكون علينا العمل بجد. كلفتنا العاصفة ثلاثة أسابيع.'],
              ['المهندس', 'We will not have finished the tunnel by summer at this speed.', 'بهذه السرعة، لن نكون قد أنهينا النفق بحلول الصيف.'],
              ['مريم', 'Then we will be working every weekend. And by 2030, we will have been working on this railway for twelve years.', 'إذن سنكون نعمل كل عطلة أسبوع. وبحلول 2030، سنكون قد عملنا على هذه السكة اثني عشر عاماً.'],
              ['المهندس', 'And what will we say to the old man who waited fifty years?', 'وماذا سنقول للرجل العجوز الذي انتظر خمسين عاماً؟'],
              ['مريم', 'We will say: you were right to wait. The train is here.', 'سنقول: كنت محقاً في الانتظار. القطار هنا.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: By next summer, we ____ the first tunnel.', ['will have finished', 'will be finishing', 'will finish', 'have finished'], 0, 'اكتمال قبل وقت مستقبلي → will have + p.p.'),
            X.mcq('vocabulary', 'ما معنى «impossible»؟', ['مستحيل', 'سهل', 'بطيء', 'غريب'], 0, 'impossible = لا يمكن حدوثه.'),
            X.fill('grammar', 'أكمل بالفعل (test) بالشكل الصحيح:', 'At this time next year, we ____ the first train.', 'will be testing', 'فعل جارٍ في المستقبل → will be + -ing.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['By', '2030,', 'the', 'train', 'will', 'have', 'carried', 'one', 'million', 'people.'], 'will have + p.p. + by.'),
            X.translate('ترجم إلى الإنجليزية: «بحلول 2030، سيكون القطار قد نقل مليون شخص.»', 'By 2030, the train will have carried one million people.', 'المستقبل التام.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'By next summer, they will have finished the tunnel; at this time next year, they will be testing the train; and by 2030, it will have carried one million people.', ['بحلول الصيف القادم سيكونون قد أنهوا النفق؛ وفي هذا الوقت من العام القادم سيكونون يختبرون القطار؛ وبحلول 2030 سيكون قد نقل مليون شخص', 'في الصيف القادم سيبدأون النفق؛ وفي العام القادم سيشترون القطار؛ وبحلول 2030 سيغلقون السكة', 'بحلول 2030 سيكونون قد بدأوا العمل فقط، لأن العاصفة أوقفتهم عشر سنوات', 'القطار نقل مليون شخص بالفعل قبل بناء النفق'], 0, 'will have finished / will be testing / will have carried.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'We will not have finish by summer.', 'We will not have finished by summer.', 'will have + التصريف الثالث.'),
            X.writing('اكتب ثلاث جمل عن أهدافك في الدراسات والعمل مستخدماً المستقبل التام والمستمر.', 14, ['will', 'have'], 'By next year, I will have finished school. At this time next summer, I will be preparing for university. By the age of thirty, I will have travelled to three new countries.', 'will have + p.p. / will be + -ing.'),
            X.speaking('انطق الجملة موضحاً الصيغ الثلاث:', 'By next summer, we will have finished the tunnel; at this time next year, we will be testing the train; and by 2030, we will have been working for twelve years.', 'أبرز will have finished ثم will be testing ثم will have been working.')
          ],
          homework: 'اكتب خمس جمل عن أهدافك في السنوات القادمة مستخدماً المستقبل التام والمستمر. ثم شاهد القصة السادسة والعشرين في B2 عند 81:43:10.'
        }),

        L('الضابط الذي كان يسمع «لا» دائماً: get something done / get someone to', 'The Officer Who Kept Hearing No: get something done / get someone to', {
          story: { n: 27, t: 295916, titleEn: 'The Officer Who Kept Hearing No', titleAr: 'الضابط الذي كان يسمع «لا» دائماً', book: 'Supercommunicators', rule: 'get something done, get someone to' },
          objectives: [
            'مراجعة get + الشيء + التصريف الثالث لخدمة ينجزها آخرون.',
            'مراجعة get + شخص + to + مصدر لإقناع شخص بفعل شيء.',
            'استخدام get + صفة (get ready, get angry) بمعنى التغيّر.',
            'التمييز بين get something done و get someone to do something في السياق.'
          ],
          sections: [
            S('get: أُنجز الشيء / أقنعته / صار', [
              'get + شيء + التصريف الثالث = جعل الشيء يُفعل (خدمة أو إصلاح): She got the old land cleaned by a local company. = جعلت الأرض القديمة تُنظَّف من شركة محلية. / She got the lights installed. / He got a report written about the street.',
              'get + شخص + to + مصدر = أقنع شخصاً أو حفّزه ليفعل: She got her neighbors to write letters. = أقنعت جيرانها بكتابة رسائل. / She got a famous engineer to visit the place. / How did you get him to agree?',
              'get + صفة = يصبح أو يتغير (غير رسمي): get ready (يستعد)، get angry (يغضب)، get tired (يتعب)، get better (يتحسن): The officer got tired, but she did not get angry. / The street got safer after the park.',
              'الترتيب المهم: الشيء قبل التصريف الثالث (got the lights installed)، والشخص قبل to (got him to agree). وأخطاء: (خطأ) got the lights install → installed. (خطأ) got him agree → got him to agree. (خطأ) got written a report → got a report written. (خطأ) got him to cleaned → to clean.'
            ]),
            S('قصة قصيرة: الضابط الذي كان يسمع «لا» دائماً', [
              'Officer Nour wanted to build a small park in her crowded neighborhood. She got the old land cleaned by a local company. Then she got the lights installed, and she got the broken wall repaired. But the budget office said no. \"We have no money for parks,\" an officer told her. Nour did not get angry. She got her neighbors to write letters, and she got a famous engineer to visit the place. \"The street is dark and unsafe,\" the engineer said. He got a report written about the accidents, and Nour got it sent to the city office. Finally, the city agreed. On opening day, children ran to the swings. \"How did you do it?\" a journalist asked. \"I got the small things done first,\" Nour said, \"and I got people to believe in the idea.\" The journalist laughed. \"So you got the impossible done?\" \"No,\" Nour answered. \"I got people to do it together.\"',
              'أرادت الضابطة نور أن تبني حديقة صغيرة في حيّها المزدحم. جعلت الأرض القديمة تُنظَّف من شركة محلية. ثم جعلت الأضواء تُركَّب، والجدار المكسور يُصلَح. لكن مكتب الميزانية قال لا. أخبرها ضابط: «ليس لدينا مال للحدائق». لم تغضب نور. أقنعت جيرانها بكتابة رسائل، وأقنعت مهندساً مشهوراً بزيارة المكان. قال المهندس: «الشارع مظلم وغير آمن». جعل تقريراً يُكتب عن الحوادث، وجعلت نور إرساله إلى مكتب المدينة. أخيراً، وافقت المدينة. في يوم الافتتاح، ركض الأطفال إلى الأراجيح. سأل صحفي: «كيف فعلتها؟» قالت نور: «جعلت الأشياء الصغيرة تُنجز أولاً، وأقنعت الناس بالإيمان بالفكرة». ضحك الصحفي: «إذن جعلت المستحيل يُنجز؟» أجابت نور: «لا. أقنعت الناس بإنجازه معاً».',
              'لاحظ: got the old land cleaned / got the lights installed / got the broken wall repaired / got a report written / got it sent (get + شيء + p.p.)، got her neighbors to write / got a famous engineer to visit / got people to believe / got people to do (get + شخص + to + مصدر)، got tired / got angry (get + صفة).',
            ])
          ],
          examples: [
            E('She got the old land cleaned by a local company.', 'جعلت الأرض القديمة تُنظَّف من شركة محلية.', 'get + شيء + التصريف الثالث'),
            E('She got the lights installed.', 'جعلت الأضواء تُركَّب.', 'خدمة ينجزها آخرون'),
            E('She got her neighbors to write letters.', 'أقنعت جيرانها بكتابة رسائل.', 'get + شخص + to + مصدر'),
            E('She got a famous engineer to visit the place.', 'أقنعت مهندساً مشهوراً بزيارة المكان.', 'إقناع'),
            E('The street got safer after the park.', 'أصبح الشارع أكثر أمناً بعد الحديقة.', 'get + صفة = أصبح')
          ],
          pron: [
            P('officer', '/ˈɔːfɪsər/', 'أو-فِ-سَر', 'النبر على الأول'),
            P('neighborhood', '/ˈneɪbərhʊd/', 'نَيْ-بَر-هود', 'النبر على الأول'),
            P('budget', '/ˈbʌdʒɪt/', 'بَ-جِت', 'النبر على الأول'),
            P('install', '/ɪnˈstɔːl/', 'إن-ستول', 'النبر على الثاني'),
            P('swing', '/swɪŋ/', 'سوينگ', 'الحركة /ɪ/'),
            P('journalist', '/ˈdʒɜːrnəlɪst/', 'جِر-نَ-لِست', 'النبر على الأول')
          ],
          vocab: [
            V('officer', 'ضابط / مسؤول', 'اسم', '/ˈɔːfɪsər/', 'Officer Nour wanted to build a small park.', 'أرادت الضابطة نور بناء حديقة صغيرة.'),
            V('neighborhood', 'حيّ', 'اسم', '/ˈneɪbərhʊd/', 'She worked in a crowded neighborhood.', 'كانت تعمل في حيّ مزدحم.'),
            V('budget', 'ميزانية', 'اسم', '/ˈbʌdʒɪt/', 'The budget office said no.', 'قال مكتب الميزانية لا.'),
            V('install', 'يركّب', 'فعل', '/ɪnˈstɔːl/', 'She got the lights installed.', 'جعلت الأضواء تُركَّب.'),
            V('engineer', 'مهندس', 'اسم', '/ˌendʒɪˈnɪr/', 'She got a famous engineer to visit the place.', 'أقنعت مهندساً مشهوراً بزيارة المكان.'),
            V('report', 'تقرير', 'اسم', '/rɪˈpɔːrt/', 'The engineer got a report written about the accidents.', 'جعل المهندس تقريراً يُكتب عن الحوادث.'),
            V('swing', 'أرجوحة', 'اسم', '/swɪŋ/', 'Children ran to the swings on opening day.', 'ركض الأطفال إلى الأراجيح يوم الافتتاح.'),
            V('journalist', 'صحفي', 'اسم', '/ˈdʒɜːrnəlɪst/', 'A journalist asked how she had done it.', 'سأل صحفي كيف فعلتها.')
          ],
          grammar: [
            G('get something done / get someone to', 'get something done / get someone to', [
              'get + شيء + التصريف الثالث = جعل الشيء يُفعل: She got the lights installed. / He got a report written. (الترتيب: الشيء ثم p.p.).',
              'get + شخص + to + مصدر = أقنعه بفعل: She got her neighbors to write letters. / I got him to agree.',
              'get + صفة = أصبح: The street got safer. / She got tired. ولا تخلط: (خطأ) got him agree → got him to agree. / (خطأ) got the lights install → got the lights installed.'
            ], [
              E('I got my car repaired yesterday.', 'جعلت سيارتي تُصلَح بالأمس.', 'get + شيء + p.p.'),
              E('She got me to help her with the project.', 'أقنعتني بمساعدتها في المشروع.', 'get + شخص + to + مصدر')
            ])
          ],
          mistakes: [
            M('She got the lights install.', 'She got the lights installed.', 'get + شيء + التصريف الثالث.'),
            M('She got her neighbors write letters.', 'She got her neighbors to write letters.', 'get + شخص + to + مصدر.'),
            M('He got written a report.', 'He got a report written.', 'الترتيب: الشيء ثم التصريف الثالث.'),
            M('I got him to cleaned the wall.', 'I got him to clean the wall.', 'بعد to نستخدم المصدر clean.')
          ],
          dialogues: [
            DLG('نور والصحفي', 'في يوم افتتاح الحديقة', [
              ['الصحفي', 'Officer Nour, the budget office said no. How did you get the money?', 'الضابطة نور، قال مكتب الميزانية لا. كيف حصلتِ على المال؟'],
              ['نور', 'I got the land cleaned and the lights installed first. Small work, low cost.', 'جعلت الأرض تُنظَّف والأضواء تُركَّب أولاً. عمل صغير وتكلفة منخفضة.'],
              ['الصحفي', 'And the wall?', 'والجدار؟'],
              ['نور', 'I got it repaired by a local worker, and I got my neighbors to help.', 'جعلته يُصلَح على يد عامل محلي، وأقنعت جيراني بالمساعدة.'],
              ['الصحفي', 'But how did the city agree to the park?', 'لكن كيف وافقت المدينة على الحديقة؟'],
              ['نور', 'I got a famous engineer to visit the street. He got a report written about the accidents, and I got it sent to the office.', 'أقنعت مهندساً مشهوراً بزيارة الشارع. جعل تقريراً يُكتب عن الحوادث، وجعلته يُرسل إلى المكتب.'],
              ['الصحفي', 'So you got the impossible done?', 'إذن جعلتِ المستحيل يُنجز؟'],
              ['نور', 'No. I got people to do it together.', 'لا. أقنعت الناس بإنجازه معاً.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: She got the lights ____ by a local worker.', ['installed', 'install', 'installing', 'to install'], 0, 'get + شيء + التصريف الثالث.'),
            X.mcq('vocabulary', 'ما معنى «budget»؟', ['ميزانية', 'حيّ', 'تقرير', 'أرجوحة'], 0, 'budget = المال المخصص لمشروع.'),
            X.fill('grammar', 'أكمل بالمصدر المناسب (write):', 'She got her neighbors ____ letters.', 'to write', 'get + شخص + to + مصدر.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['He', 'got', 'a', 'report', 'written', 'about', 'the', 'accidents.'], 'get + شيء + التصريف الثالث.'),
            X.translate('ترجم إلى الإنجليزية: «أقنعت مهندساً مشهوراً بزيارة المكان.»', 'I got a famous engineer to visit the place.', 'get + شخص + to + مصدر.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Nour got the land cleaned and the lights installed, and she got her neighbors to write letters before the city agreed.', ['جعلت نور الأرض تُنظَّف والأضواء تُركَّب، وأقنعت جيرانها بكتابة رسائل قبل أن توافق المدينة', 'نظّفت نور الأرض بنفسها ورفضت مساعدة الجيران، فرفضت المدينة الحديقة', 'وافقت المدينة فوراً ثم كتب الجيران رسائل ضد الحديقة', 'جعلت نور جيرانها يركّبون الأضواء بدلاً من الشركة'], 0, 'got ... cleaned / installed = خدمة، got neighbors to write = إقناع.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'She got her neighbors write letters.', 'She got her neighbors to write letters.', 'get + شخص + to + مصدر.'),
            X.writing('اكتب ثلاث جمل عن أشياء أنجزتها في مدرستك أو مدينتك مستخدماً get something done و get someone to.', 14, ['got', 'get'], 'Last month, I got my old bike repaired. I got my brother to help me paint the wall, and we got the garden cleaned before the party. Next week, I will get my room painted blue.', 'get + شيء + p.p. / get + شخص + to + مصدر.'),
            X.speaking('انطق الجملة موضحاً من فعل ماذا:', 'I got the lights installed, and I got the engineer to write a report.', 'أبرز installed (خدمة) ثم to write (إقناع).')
          ],
          homework: 'اكتب خمس جمل عن أعمال أنجزتها أو ستنجزها مستخدماً get something done و get someone to. ثم شاهد القصة السابعة والعشرين في B2 عند 82:11:56.'
        }),

        L('العام الذي توقف فيه: أفعال النقل', 'The Year He Stopped: Reporting Verbs', {
          story: { n: 28, t: 297447, titleEn: 'The Year He Stopped', titleAr: 'العام الذي توقف فيه', book: 'The Snowball', rule: 'Reporting Verbs' },
          objectives: [
            'استخدام أفعال النقل مع to: persuade, encourage, remind, warn + شخص + to.',
            'استخدام admit / explain / insist + that و admit / deny + -ing.',
            'استخدام refuse + to و persuade + شخص + to.',
            'التمييز بين أنماط أفعال النقل وتراجع الزمن عند الحاجة.'
          ],
          sections: [
            S('أفعال النقل: أنماط متقدمة', [
              'أفعال + شخص + to: persuade sb to (يقنع)، encourage sb to (يشجع)، remind sb to (يذكّر)، warn sb to (يحذّر)، convince sb to، advise sb to: My friend persuaded him to buy the machine. / He warned me not to trust it. / He encouraged me to save slowly.',
              'أفعال + that: admit that (يعترف)، explain that (يشرح)، insist that (يصرّ)، complain that، announce that: He admitted that he had made a mistake. / He explained that the machine was cheap.',
              'أفعال + -ing: admit + -ing، deny + -ing، suggest + -ing، recommend + -ing: He admitted making a mistake. / He denied wanting quick money.',
              'أفعال + to: refuse to (يرفض)، agree to، offer to، promise to، decide to: He refused to listen. / He decided to save slowly. وأخطاء: (خطأ) persuaded me buy → persuaded me to buy. (خطأ) warned me to not trust → warned me not to trust. (خطأ) admitted to make → admitted making / admitted that he had made.'
            ]),
            S('قصة قصيرة: العام الذي توقف فيه', [
              'My grandfather was a farmer who saved money for forty years. One day, I asked him how he became rich. He laughed. \"I am not rich. I just did not stop.\" He told me about the year he stopped. In 1980, he had a small shop. A friend persuaded him to buy a machine that would \"make money fast\". His wife warned him not to trust it. He refused to listen. The machine broke after two months. He admitted that he had made a mistake. Then he did something simple: he stopped chasing fast money and started saving slowly. He encouraged me to do the same. \"Remember,\" he said, \"saving is boring, and boring is why it works.\" Years later, I understood what he had told me. My friends kept asking me to join quick plans, and I kept refusing. I reminded myself of the old machine. Slow money is quiet, but it stays.',
              'كان جدي مزارعاً ادخر المال أربعين عاماً. في أحد الأيام سألته كيف أصبح غنياً. ضحك: «لست غنياً. أنا فقط لم أتوقف». أخبرني عن العام الذي توقف فيه. في عام 1980، كان له متجر صغير. أقنعه صديق بشراء آلة «تصنع المال بسرعة». حذّرته زوجته ألا يثق بها. رفض الاستماع. تعطلت الآلة بعد شهرين. اعترف بأنه ارتكب خطأً. ثم فعل شيئاً بسيطاً: توقف عن مطاردة المال السريع وبدأ يدخر ببطء. شجعني على فعل الشيء نفسه. قال: «تذكّر، الادخار ممل، وملله هو سبب نجاحه». بعد سنوات، فهمت ما كان قد أخبرني به. ظل أصدقائي يطلبون مني الانضمام إلى خطط سريعة، وظللت أرفض. ذكّرت نفسي بالآلة القديمة. المال البطيء هادئ، لكنه يبقى.',
              'لاحظ: persuaded him to buy / warned him not to trust / encouraged me to do / reminded myself of (أفعال + شخص + to)، admitted that he had made / explained...، refused to listen، kept asking / kept refusing (keep + -ing).',
            ])
          ],
          examples: [
            E('He warned me not to trust the machine.', 'حذّرني ألا أثق بالآلة.', 'warn + شخص + not to + مصدر'),
            E('He admitted that he had made a mistake.', 'اعترف بأنه ارتكب خطأً.', 'admit + that'),
            E('He encouraged me to save slowly.', 'شجعني على الادخار ببطء.', 'encourage + شخص + to'),
            E('A friend persuaded him to buy the machine.', 'أقنعه صديق بشراء الآلة.', 'persuade + شخص + to'),
            E('He refused to join quick plans.', 'رفض الانضمام إلى الخطط السريعة.', 'refuse + to')
          ],
          pron: [
            P('persuade', '/pərˈsweɪd/', 'پَر-سويد', 'النبر على الثاني'),
            P('admit', '/ədˈmɪt/', 'أَد-مِت', 'النبر على الثاني'),
            P('encourage', '/ɪnˈkɜːrɪdʒ/', 'إن-كِر-ج', 'النبر على الثاني'),
            P('refuse', '/rɪˈfjuːz/', 'رِ-فيوز', 'النبر على الثاني'),
            P('trust', '/trʌst/', 'تراست', 'الحركة /ʌ/'),
            P('mistake', '/mɪˈsteɪk/', 'مِ-ستَيك', 'النبر على الثاني')
          ],
          vocab: [
            V('persuade', 'يقنع', 'فعل', '/pərˈsweɪd/', 'A friend persuaded him to buy the machine.', 'أقنعه صديق بشراء الآلة.'),
            V('admit', 'يعترف', 'فعل', '/ədˈmɪt/', 'He admitted that he had made a mistake.', 'اعترف بأنه ارتكب خطأً.'),
            V('encourage', 'يشجع', 'فعل', '/ɪnˈkɜːrɪdʒ/', 'He encouraged me to save slowly.', 'شجعني على الادخار ببطء.'),
            V('refuse', 'يرفض', 'فعل', '/rɪˈfjuːz/', 'He refused to listen to his wife.', 'رفض الاستماع إلى زوجته.'),
            V('warn', 'يحذّر', 'فعل', '/wɔːrn/', 'His wife warned him not to trust it.', 'حذّرته زوجته ألا يثق بها.'),
            V('trust', 'يثق بـ', 'فعل', '/trʌst/', 'Do not trust machines that make money fast.', 'لا تثق بآلات تصنع المال بسرعة.'),
            V('mistake', 'خطأ', 'اسم', '/mɪˈsteɪk/', 'He admitted his mistake and changed.', 'اعترف بخطئه وتغيّر.'),
            V('save', 'يدخر / يوفر', 'فعل', '/seɪv/', 'He saved money for forty years.', 'ادخر المال أربعين عاماً.')
          ],
          grammar: [
            G('أفعال النقل', 'Reporting Verbs', [
              'verb + sb + to: persuade / encourage / remind / warn / convince + person + to (+ not to): He persuaded me to buy. / He warned me not to trust it. / He encouraged me to save.',
              'verb + that: admit / explain / insist / announce / complain + that + جملة: He admitted that he had made a mistake. / verb + -ing: admit / deny / suggest / recommend + -ing: He denied wanting quick money.',
              'verb + to: refuse / agree / offer / promise / decide + to + مصدر: He refused to listen. / He decided to save slowly.'
            ], [
              E('She reminded me to bring my book.', 'ذكّرتي بأن أحضر كتابي.', 'remind + شخص + to'),
              E('He suggested saving a little every month.', 'اقترح الادخار قليلاً كل شهر.', 'suggest + -ing')
            ])
          ],
          mistakes: [
            M('He persuaded me buy the machine.', 'He persuaded me to buy the machine.', 'persuade + شخص + to + مصدر.'),
            M('He warned me to not trust it.', 'He warned me not to trust it.', 'الترتيب الصحيح: not to + مصدر.'),
            M('He admitted to make a mistake.', 'He admitted making a mistake.', 'admit + -ing (أو admitted that he had made).'),
            M('He encouraged me saving.', 'He encouraged me to save.', 'encourage + شخص + to + مصدر.')
          ],
          dialogues: [
            DLG('الجد وحفيده', 'تحت شجرة الزيتون', [
              ['الحفيد', 'Grandpa, how did you become rich?', 'جدي، كيف أصبحت غنياً؟'],
              ['الجد', 'I am not rich. I just did not stop. But I almost did, in 1980.', 'لست غنياً. أنا فقط لم أتوقف. لكنني كدت أتوقف في 1980.'],
              ['الحفيد', 'What happened?', 'ماذا حدث؟'],
              ['الجد', 'A friend persuaded me to buy a machine that would make money fast. My wife warned me not to trust it. I refused to listen, and the machine broke.', 'أقنعني صديق بشراء آلة تصنع المال بسرعة. حذّرتي زوجتي ألا أثق بها. رفضت الاستماع، فتعطلت الآلة.'],
              ['الحفيد', 'Did you admit it?', 'هل اعترفت بذلك؟'],
              ['الجد', 'Yes. I admitted that I had made a mistake, and I encouraged myself to save slowly. Saving is boring, and boring is why it works.', 'نعم. اعترفت بأنني ارتكبت خطأً، وشجعت نفسي على الادخار ببطء. الادخار ممل، وملله هو سبب نجاحه.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: He warned me ____ trust the machine.', ['not to', 'to not', 'do not', 'not'], 0, 'warn + شخص + not to + مصدر.'),
            X.mcq('vocabulary', 'ما معنى «persuade»؟', ['يقنع', 'يحذّر', 'يعترف', 'يرفض'], 0, 'persuade = يقنع شخصاً بفعل شيء.'),
            X.fill('grammar', 'أكمل بالفعل (save) بعد encourage + شخص:', 'He encouraged me ____ slowly.', 'to save', 'encourage + شخص + to + مصدر.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['He', 'admitted', 'that', 'he', 'had', 'made', 'a', 'mistake.'], 'admit + that + جملة (بالماضي التام).'),
            X.translate('ترجم إلى الإنجليزية: «رفض الاستماع إلى زوجته.»', 'He refused to listen to his wife.', 'refuse + to + مصدر.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'His friend persuaded him to buy the machine, his wife warned him not to trust it, and later he admitted that he had made a mistake.', ['أقنعه صديقه بشراء الآلة، وحذّرته زوجته ألا يثق بها، ثم اعترف لاحقاً بأنه ارتكب خطأً', 'حذّره صديقه من الآلة، لكن زوجته أقنعته بشرائها، ولم يعترف بخطئه أبداً', 'زوجته اشترت الآلة سراً، وصديقه حذّره من المال السريع', 'اعترف الجميع بخطأ الآلة، فقرروا شراء آلة ثانية'], 0, 'persuaded ... to buy / warned ... not to trust / admitted that.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'He persuaded me buy the machine.', 'He persuaded me to buy the machine.', 'persuade + شخص + to + مصدر.'),
            X.writing('اكتب ثلاث جمل تنقل فيها نصائح سمعتها مستخدماً persuade / warn / encourage مع to.', 14, ['persuaded', 'warned'], 'My teacher persuaded me to join the reading club. My father warned me not to spend all my money at once. My sister encouraged me to try again after my first test.', 'persuade / warn / encourage + شخص + to.'),
            X.speaking('انطق الجملة موضحاً أنماط النقل:', 'He persuaded me to buy it, he warned me not to trust it, and he admitted that he had made a mistake.', 'أبرز to buy ثم not to trust ثم admitted that.')
          ],
          homework: 'اكتب خمس جمل تنقل فيها نصائح وكلاماً حقيقياً مستخدماً أفعال نقل متنوعة بأنماطها. ثم شاهد القصة الثامنة والعشرين في B2 عند 82:37:27.'
        }),

        L('الاستهجان في بوسطن: الأفعال التي تتغير معانيها', 'The Boos in Boston: Verbs That Change Meaning', {
          story: { n: 29, t: 298905, titleEn: 'The Boos in Boston', titleAr: 'الاستهجان في بوسطن', book: 'Steve Jobs', rule: 'Verbs That Change Meaning' },
          objectives: [
            'التمييز بين stop + -ing و stop + to.',
            'التمييز بين remember / forget / regret + -ing أو to.',
            'التمييز بين try + -ing و try + to، و mean + -ing و mean + to.',
            'التمييز بين go on + -ing (يستمر) و go on + to (ينتقل إلى فعل آخر).'
          ],
          sections: [
            S('الفعل نفسه، المعنى مختلف: -ing أم to؟', [
              'stop + -ing = يتوقف عن: He stopped talking. = توقف عن الكلام. / stop + to = يتوقف لكي: He stopped to write the words. = توقف ليكتب الكلمات. / regret + -ing = يأسف على فعل ماضٍ: I regret saying so much. = أأسف لأنني قلت كثيراً. / regret + to = يأسف لإخبار شيء الآن: I regret to say that the plan failed.',
              'remember + -ing = يتذكر حدثاً ماضياً: I remember meeting them. / remember + to = يتذكر مهمة: Remember to send the email. / forget + -ing = ينسى أنه فعل: I forgot locking it (نسيت أنني قفلته). / forget + to = ينسى فعل شيء: I forgot to lock it (لم أقفله).',
              'try + -ing = يجرّب طريقة: Let me try listening instead. / try + to = يحاول بجهد: I tried to explain, but nobody listened. / mean + -ing = يستلزم: That means starting again. / mean + to = ينوي: I meant to change the presentation.',
              'go on + -ing = يستمر في نفس الفعل: He went on talking for an hour. / go on + to = ينتقل إلى فعل آخر: He went on to show a simple feature. وأخطاء: (خطأ) I regret to say so much → saying. (خطأ) He stopped to talk = يختلف عن stopped talking حسب المعنى، فانتبه.)',
            ]),
            S('قصة قصيرة: الاستهجان في بوسطن', [
              'In 2007, a young designer named Omar stood on a stage in Boston. He was presenting a new phone to a big audience. After five minutes, people began to boo. Omar wanted to explain every feature, but the crowd wanted to ask questions. He stopped talking and looked at them. \"I regret saying so much,\" he said. \"Let me try listening instead.\" He meant to change the presentation, and he did. He asked the audience what they needed. One man said, \"A phone that works simply.\" Omar stopped to write the words on the board. Then he showed one simple feature, and people clapped. Later, a journalist asked him what he had learned. \"I stopped trying to impress people,\" Omar said, \"and I started to understand them. I regret not doing it five minutes earlier. But I don\'t regret the boos: they made me listen.\"',
              'في عام 2007، وقف مصمم شاب اسمه عمر على مسرح في بوسطن. كان يعرض هاتفاً جديداً على جمهور كبير. بعد خمس دقائق، بدأ الناس يستهجنون. أراد عمر شرح كل ميزة، لكن الجمهور أراد طرح الأسئلة. توقف عن الكلام ونظر إليهم. قال: «أأسف لأنني تكلمت كثيراً. دعني أجرّب الاستماع بدلاً من ذلك». كان ينوي تغيير العرض، وقد فعل. سأل الجمهور عما يحتاجون. قال رجل: «هاتف يعمل ببساطة». توقف عمر ليكتب الكلمات على اللوح. ثم عرض ميزة واحدة بسيطة، فصفّق الناس. لاحقاً، سأله صحفي ماذا تعلم. قال عمر: «توقفت عن محاولة إبهار الناس، وبدأت أفهمهم. أأسف لأنني لم أفعل ذلك قبل خمس دقائق. لكنني لا أأسف على الاستهجان: لقد جعلني أستمع».',
              'لاحظ: stopped talking (توقف عن)، stopped to write (توقف لكي)، I regret saying / regret not doing (أسف على ماضٍ)، meant to change (نوى)، try listening (جرّب)، started to understand (بدأ يفهم).',
            ])
          ],
          examples: [
            E('He stopped talking and listened.', 'توقف عن الكلام واستمع.', 'stop + -ing = توقف عن'),
            E('He stopped to write the words on the board.', 'توقف ليكتب الكلمات على اللوح.', 'stop + to = توقف لكي'),
            E('I regret saying so much.', 'أأسف لأنني قلت كثيراً.', 'regret + -ing = أسف على الماضي'),
            E('I meant to change the presentation.', 'كنت أنوي تغيير العرض.', 'mean + to = ينوي'),
            E('I don\'t regret the boos.', 'لا أأسف على الاستهجان.', 'regret + اسم')
          ],
          pron: [
            P('boo', '/buː/', 'بو', 'الحركة /uː/ طويلة'),
            P('regret', '/rɪˈɡret/', 'رِ-گرِت', 'النبر على الثاني'),
            P('audience', '/ˈɔːdiəns/', 'أو-دي-أَنس', 'النبر على الأول'),
            P('feature', '/ˈfiːtʃər/', 'في-تشَر', 'النبر على الأول'),
            P('impress', '/ɪmˈpres/', 'إم-پرِس', 'النبر على الثاني'),
            P('presentation', '/ˌprezənˈteɪʃn/', 'پرِ-زَن-تَيْ-شِن', 'النبر على الثالث')
          ],
          vocab: [
            V('boo', 'استهجان / يصيح استهجاناً', 'اسم / فعل', '/buː/', 'People began to boo after five minutes.', 'بدأ الناس يستهجنون بعد خمس دقائق.'),
            V('regret', 'يأسف / أسف', 'فعل / اسم', '/rɪˈɡret/', 'I regret saying so much.', 'أأسف لأنني قلت كثيراً.'),
            V('audience', 'جمهور', 'اسم', '/ˈɔːdiəns/', 'He presented the phone to a big audience.', 'عرض الهاتف على جمهور كبير.'),
            V('feature', 'ميزة', 'اسم', '/ˈfiːtʃər/', 'He wanted to explain every feature.', 'أراد شرح كل ميزة.'),
            V('impress', 'يُبهر / يترك انطباعاً', 'فعل', '/ɪmˈpres/', 'I stopped trying to impress people.', 'توقفت عن محاولة إبهار الناس.'),
            V('presentation', 'عرض تقديمي', 'اسم', '/ˌprezənˈteɪʃn/', 'He meant to change the presentation.', 'كان ينوي تغيير العرض.'),
            V('mean', 'ينوي / يعني', 'فعل', '/miːn/', 'I meant to change it.', 'كنت أنوي تغييره.'),
            V('listen', 'يستمع', 'فعل', '/ˈlɪsn/', 'Let me try listening instead.', 'دعني أجرّب الاستماع بدلاً من ذلك.')
          ],
          grammar: [
            G('الأفعال التي تتغير معانيها', 'Verbs That Change Meaning', [
              'stop + -ing = توقف عن (He stopped talking) / stop + to = توقف لكي (He stopped to write). regret + -ing = أسف على ماضٍ (I regret saying) / regret + to = أسف لإخبار (I regret to say).',
              'remember / forget + -ing = حدث ماضٍ (I remember meeting / I forgot locking it) / + to = مهمة (Remember to call / I forgot to lock it). try + -ing = جرّب طريقة / try + to = حاول بجهد.',
              'mean + -ing = يستلزم (That means starting again) / mean + to = ينوي (I meant to change). go on + -ing = يستمر / go on + to = ينتقل إلى فعل آخر.'
            ], [
              E('He went on talking for an hour.', 'استمر يتكلم ساعة.', 'go on + -ing'),
              E('He went on to show a simple feature.', 'ثم انتقل لعرض ميزة بسيطة.', 'go on + to')
            ])
          ],
          mistakes: [
            M('I regret to say so much in the presentation.', 'I regret saying so much in the presentation.', 'أسف على فعل ماضٍ → regret + -ing.'),
            M('I remember to see the boos in Boston.', 'I remember seeing the boos in Boston.', 'حدث ماضٍ → remember + -ing.'),
            M('He meant changing the presentation.', 'He meant to change the presentation.', 'نية → mean + to.'),
            M('He went on to talk for an hour without stopping.', 'He went on talking for an hour without stopping.', 'استمرار في نفس الفعل → go on + -ing.')
          ],
          dialogues: [
            DLG('عمر والصحفي', 'بعد العرض في بوسطن', [
              ['الصحفي', 'Omar, the audience booed you. What did you do?', 'عمر، استهجن الجمهور عرضك. ماذا فعلت؟'],
              ['عمر', 'I stopped talking and looked at them. I regret saying so much.', 'توقفت عن الكلام ونظرت إليهم. أأسف لأنني قلت كثيراً.'],
              ['الصحفي', 'And then?', 'ثم ماذا؟'],
              ['عمر', 'I meant to change the presentation, so I tried listening instead. I stopped to write their words on the board.', 'كنت أنوي تغيير العرض، فجرّبت الاستماع بدلاً من ذلك. توقفت لأكتب كلماتهم على اللوح.'],
              ['الصحفي', 'Do you regret the boos?', 'هل تأسف على الاستهجان؟'],
              ['عمر', 'No. I don\'t regret them. They made me listen. I only regret not doing it five minutes earlier.', 'لا. لا أأسف عليها. لقد جعلتني أستمع. أأسف فقط لأنني لم أفعل ذلك قبل خمس دقائق.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: He stopped ____ and looked at the audience.', ['talking', 'to talk', 'talk', 'talked'], 0, 'توقف عن الكلام → stop + -ing.'),
            X.mcq('vocabulary', 'ما معنى «impress»؟', ['يُبهر / يترك انطباعاً', 'يستهجن', 'يستمع', 'ينوي'], 0, 'impress = يترك انطباعاً قوياً.'),
            X.fill('grammar', 'أكمل بالفعل (write) بعد stop + to:', 'He stopped ____ the words on the board.', 'to write', 'stop + to = توقف لكي يفعل.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['I', 'regret', 'saying', 'so', 'much', 'in', 'the', 'presentation.'], 'regret + -ing.'),
            X.translate('ترجم إلى الإنجليزية: «كنت أنوي تغيير العرض.»', 'I meant to change the presentation.', 'mean + to = ينوي.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'He stopped talking, regretted saying so much, and meant to change the presentation, so he tried listening to the audience.', ['توقف عن الكلام، وأسف لأنه قال كثيراً، وكان ينوي تغيير العرض، فجرّب الاستماع إلى الجمهور', 'استمر في الكلام رغم الاستهجان، ثم نسي الجمهور وذهب إلى بيته', 'جرّب التحدث أكثر، لأن الجمهور أراد شرح كل ميزة', 'اعتذر عن العرض ثم قرر عدم تغييره لأنه كان مثالياً'], 0, 'stopped talking / regret saying / meant to change / tried listening.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'I regret to say so much in the presentation.', 'I regret saying so much in the presentation.', 'أسف على فعل ماضٍ → regret + -ing.'),
            X.writing('اكتب ثلاث جمل توضح الفرق بين -ing و to بعد stop و mean و try.', 14, ['stopped', 'meant'], 'I stopped using my phone before bed. I stopped to answer a short call. I meant to study for two hours, and that meant staying focused.', 'stop + -ing (عن) / stop + to (لكي) / mean + to (ينوي) / mean + -ing (يستلزم).'),
            X.speaking('انطق الجملة موضحاً الفرق:', 'I stopped trying to impress them and started to understand them, and I meant to listen, not to talk.', 'أبرز stopped trying ثم started to understand ثم meant to listen.')
          ],
          homework: 'اكتب خمس أزواج من الجمل توضح الفرق بين -ing و to بعد stop / remember / try / mean / go on. ثم شاهد القصة التاسعة والعشرين في B2 عند 83:01:45.'
        }),

        L('عشرون عاماً أو أكثر: be supposed to / be expected to', '20 Years or More: be supposed to, be expected to', {
          story: { n: 30, t: 300375, titleEn: '20 Years or More', titleAr: 'عشرون عاماً أو أكثر', book: 'Think and Grow Rich', rule: 'be supposed to, be expected to' },
          objectives: [
            'مراجعة be supposed to + مصدر بمعنى «يُفترض أن / من المفترض أن».',
            'مراجعة be expected to + مصدر بمعنى «من المتوقع أن».',
            'استخدام was / were supposed to للاتفاق الذي لم يحدث، و not supposed to للتحريم.',
            'التعبير عن القواعد والتوقعات في العادات والنجاح طويل الأمد.'
          ],
          sections: [
            S('ما يُفترض وما يُتوقع في النجاح الطويل', [
              'be supposed to + مصدر = يُفترض أن / من المفترض أن (قاعدة أو اتفاق أو توقع): You are supposed to plant a tree first. = من المفترض أن تزرع شجرة أولاً. / You are not supposed to pull the tree up to check its roots. = ليس من المفترض أن تقتلع الشجرة لتفحص جذورها.',
              'be expected to + مصدر = من المتوقع أن (توقع أعم أو رسمي، غالباً من المجتمع أو الخبراء): You are expected to wait twenty years or more. = من المتوقع أن تنتظر عشرين عاماً أو أكثر. / You are expected to fail sometimes. / Students are expected to arrive on time.',
              'was / were supposed to = كان المفترض أن (وغالباً لم يحدث): It was supposed to be easy, but it was not. / I was supposed to call you, but I forgot. و not supposed to يمكن أن تعني «ممنوع»: You are not supposed to smoke here.',
              'الفرق العملي: supposed to أقرب إلى «الاتفاق أو القاعدة»، expected to أقرب إلى «التوقع الطبيعي». ولا نضع -ing أو التصريف بعد to: (خطأ) supposed to waiting → supposed to wait. (خطأ) expected to failed → expected to fail.'
            ]),
            S('قصة قصيرة: عشرون عاماً أو أكثر', [
              'When Fares was eighteen, he asked his uncle, \"How can I become successful in one year?\" His uncle, who grew olive trees, smiled. \"You are supposed to plant a tree first. You are expected to wait twenty years or more.\" Fares laughed. \"Twenty years? I will be old!\" His uncle showed him a small olive tree. \"You are not supposed to pull the tree up to check its roots. That is what impatient people do. You are supposed to water it, and you are expected to leave it alone.\" Fares did not like the answer, but he remembered it. He studied, made mistakes, and tried again. Ten years later, he opened his first company. It failed. Five years later, he opened another. This time, it grew. When he was forty, he sat under a big olive tree with his uncle. \"You were right,\" Fares said. \"I was supposed to wait.\" His uncle laughed. \"No. You were supposed to keep working while you waited.\"',
              'عندما كان فارس في الثامنة عشرة، سأل عمه: «كيف أصبح ناجحاً في عام واحد؟» ابتسم عمه، الذي كان يزرع شجر الزيتون: «من المفترض أن تزرع شجرة أولاً. من المتوقع أن تنتظر عشرين عاماً أو أكثر». ضحك فارس: «عشرون عاماً؟ سأكون عجوزاً!» أراه عمه شجرة زيتون صغيرة. «ليس من المفترض أن تقتلع الشجرة لتفحص جذورها. هذا ما يفعله غير الصابرين. من المفترض أن تسقيها، ومن المتوقع أن تتركها وحدها». لم يعجب فارس الجواب، لكنه تذكره. درس، وأخطأ، وحاول مرة أخرى. بعد عشر سنوات، افتتح أول شركة له. فشلت. بعد خمس سنوات، افتتح أخرى. هذه المرة، نمت. عندما كان في الأربعين، جلس تحت شجرة زيتون كبيرة مع عمه. قال فارس: «كنت محقاً. كان المفترض أن أنتظر». ضحك عمه: «لا. كان المفترض أن تستمر في العمل بينما تنتظر».',
              'لاحظ: you are supposed to plant / you are expected to wait / you are not supposed to pull / you are supposed to water / you are expected to leave / I was supposed to wait / you were supposed to keep working (be supposed to / be expected to + مصدر).',
            ])
          ],
          examples: [
            E('You are supposed to plant a tree first.', 'من المفترض أن تزرع شجرة أولاً.', 'be supposed to + مصدر'),
            E('You are expected to wait twenty years or more.', 'من المتوقع أن تنتظر عشرين عاماً أو أكثر.', 'be expected to + مصدر'),
            E('You are not supposed to pull the tree up.', 'ليس من المفترض أن تقتلع الشجرة.', 'not supposed to'),
            E('It was supposed to be easy, but it was not.', 'كان المفترض أن يكون سهلاً، لكنه لم يكن.', 'was supposed to = لم يحدث'),
            E('You are expected to fail sometimes.', 'من المتوقع أن تفشل أحياناً.', 'توقع طبيعي')
          ],
          pron: [
            P('olive', '/ˈɑːlɪv/', 'آ-لِڤ', 'النبر على الأول'),
            P('expected', '/ɪkˈspektɪd/', 'إك-سپِك-تِد', 'النبر على الثاني'),
            P('supposed', '/səˈpoʊzd/', 'سَ-پووزد', 'النبر على الثاني'),
            P('impatient', '/ɪmˈpeɪʃnt/', 'إم-پَيْ-شِنت', 'النبر على الثاني'),
            P('success', '/səkˈses/', 'سَك-سِس', 'النبر على الثاني'),
            P('tree', '/triː/', 'تري', 'الحركة /iː/')
          ],
          vocab: [
            V('olive', 'زيتون', 'اسم / صفة', '/ˈɑːlɪv/', 'His uncle grew olive trees.', 'كان عمه يزرع شجر الزيتون.'),
            V('expected', 'متوقع', 'صفة', '/ɪkˈspektɪd/', 'You are expected to wait twenty years.', 'من المتوقع أن تنتظر عشرين عاماً.'),
            V('supposed', 'يُفترض', 'صفة', '/səˈpoʊzd/', 'You are supposed to plant a tree first.', 'من المفترض أن تزرع شجرة أولاً.'),
            V('impatient', 'غير صبور', 'صفة', '/ɪmˈpeɪʃnt/', 'Impatient people pull the tree up.', 'غير الصابرين يقتلعون الشجرة.'),
            V('success', 'نجاح', 'اسم', '/səkˈses/', 'How can I become successful in one year?', 'كيف أصبح ناجحاً في عام واحد؟'),
            V('tree', 'شجرة', 'اسم', '/triː/', 'He showed him a small olive tree.', 'أراه شجرة زيتون صغيرة.'),
            V('wait', 'ينتظر', 'فعل', '/weɪt/', 'You are expected to wait.', 'من المتوقع أن تنتظر.'),
            V('fail', 'يفشل', 'فعل', '/feɪl/', 'You are expected to fail sometimes.', 'من المتوقع أن تفشل أحياناً.')
          ],
          grammar: [
            G('be supposed to / be expected to', 'be supposed to, be expected to', [
              'be supposed to + مصدر = يُفترض أن (قاعدة / اتفاق): You are supposed to plant a tree first. / You are not supposed to pull it up. / I was supposed to call you.',
              'be expected to + مصدر = من المتوقع أن: You are expected to wait. / You are expected to fail sometimes. / Students are expected to arrive on time.',
              'was / were supposed to = كان المفترض (وغالباً لم يحدث): It was supposed to be easy. ولا نضع -ing أو التصريف بعد to: (خطأ) supposed to waiting → supposed to wait.'
            ], [
              E('You are supposed to wear a helmet here.', 'يُفترض أن ترتدي خوذة هنا.', 'قاعدة'),
              E('We are expected to finish the project by June.', 'من المتوقع أن ننهي المشروع بحلول يونيو.', 'توقع')
            ])
          ],
          mistakes: [
            M('You are suppose to wait.', 'You are supposed to wait.', 'be supposed to (بـ d).'),
            M('You are not supposed to pulling the tree.', 'You are not supposed to pull the tree.', 'بعد to نستخدم المصدر.'),
            M('You are expected to waited.', 'You are expected to wait.', 'be expected to + مصدر.'),
            M('I was supposed to became successful in one year.', 'I was supposed to become successful in one year.', 'بعد to نستخدم المصدر become.')
          ],
          dialogues: [
            DLG('فارس وعمه', 'تحت شجرة الزيتون الكبيرة', [
              ['فارس', 'Uncle, how can I become successful in one year?', 'عمي، كيف أصبح ناجحاً في عام واحد؟'],
              ['العم', 'You are supposed to plant a tree first. You are expected to wait twenty years or more.', 'من المفترض أن تزرع شجرة أولاً. ومن المتوقع أن تنتظر عشرين عاماً أو أكثر.'],
              ['فارس', 'Twenty years? I will be old!', 'عشرون عاماً؟ سأكون عجوزاً!'],
              ['العم', 'You are not supposed to pull the tree up to check its roots. You are supposed to water it and leave it alone.', 'ليس من المفترض أن تقتلع الشجرة لتفحص جذورها. من المفترض أن تسقيها وتتركها وحدها.'],
              ['فارس', 'It was supposed to be easy, but it was not.', 'كان المفترض أن يكون سهلاً، لكنه لم يكن.'],
              ['العم', 'You were supposed to keep working while you waited. That is the secret.', 'كان المفترض أن تستمر في العمل بينما تنتظر. هذا هو السر.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: You are ____ to wait twenty years or more.', ['expected', 'supposing', 'expect', 'supposedly'], 0, 'be expected to + مصدر = من المتوقع أن.'),
            X.mcq('vocabulary', 'ما معنى «impatient»؟', ['غير صبور', 'ناجح', 'هادئ', 'متوقع'], 0, 'impatient = لا يصبر.'),
            X.fill('grammar', 'أكمل بالفعل (plant) بعد to:', 'You are supposed ____ a tree first.', 'to plant', 'be supposed to + مصدر.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['It', 'was', 'supposed', 'to', 'be', 'easy,', 'but', 'it', 'was', 'not.'], 'was supposed to = كان المفترض.'),
            X.translate('ترجم إلى الإنجليزية: «من المتوقع أن تفشل أحياناً.»', 'You are expected to fail sometimes.', 'be expected to + مصدر.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'You are supposed to plant the tree, and you are expected to wait twenty years, but you are not supposed to pull it up to check its roots.', ['من المفترض أن تزرع الشجرة، ومن المتوقع أن تنتظر عشرين عاماً، لكن ليس من المفترض أن تقتلعها لتفحص جذورها', 'من المفترض أن تقتلع الشجرة كل عام لتفحص جذورها، ومن المتوقع أن تنمو في شهر', 'ليس من المفترض أن تزرع الشجرة، لأن النجاح يأتي دون انتظار', 'من المتوقع أن تبيع الشجرة بعد عشرين عاماً، وهذا ما يفعله الصابرون'], 0, 'supposed to plant / expected to wait / not supposed to pull.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'You are not supposed to pulling the tree.', 'You are not supposed to pull the tree.', 'بعد to نستخدم المصدر pull.'),
            X.writing('اكتب ثلاث جمل عن توقعات في الدراسة والنجاح مستخدماً be supposed to و be expected to.', 14, ['supposed', 'expected'], 'Students are supposed to do their homework every day. We are expected to make mistakes while learning. I was supposed to finish my project yesterday, but I will finish it today.', 'be supposed to + مصدر / be expected to + مصدر.'),
            X.speaking('انطق الجملة موضحاً التوقع والاتفاق:', 'You are supposed to plant it, you are expected to wait, but you are not supposed to pull it up.', 'أبرز supposed to ثم expected to ثم not supposed to.')
          ],
          homework: 'اكتب خمس جمل عن قواعد وتوقعات في حياتك مستخدماً be supposed to و be expected to. ثم شاهد القصة الثلاثين في B2 عند 83:26:15.'
        })
      ]
    },
    /* ================= b2-t7: الدورة السابعة — القصص 31–35 ================= */
    {
      id: 'b2-t7', slug: 'b2-cycle-7-review-contrast-clauses-quantifiers-collocations', icon: 'award', color: '#A16207',
      ar: 'الدورة السابعة: مراجعة شاملة — التناقض والجمل والكميات والتراكيب', en: 'Cycle 7: Review — Contrast, Clauses, Quantifiers & Collocations',
      desc: 'القصص 31–35 من الفيديو: عقلان على الغداء، خلف، اجعل نفسك بلا عمل، ثلاثة أسئلة، أكبر طالب — مراجعة نهائية لـ despite / in spite of / whereas، والجمل الاسمية، وكلمات -ever، و each / every / all، وتراكيب make / do / take / have.',
      lessons: [
        L('عقلان على الغداء: despite / in spite of / whereas', 'Two Minds at Lunch: despite, in spite of, whereas', {
          story: { n: 31, t: 302233, titleEn: 'Two Minds at Lunch', titleAr: 'عقلان على الغداء', book: 'Thinking, Fast and Slow', rule: 'despite, in spite of, whereas' },
          objectives: [
            'مراجعة despite و in spite of قبل الاسم و -ing و the fact that.',
            'مراجعة whereas للمقارنة بين جملتين كاملتين.',
            'التمييز بين although + جملة و despite + اسم.',
            'وصف شخصين مختلفين باستخدام أدوات التناقض والمقارنة بدقة.'
          ],
          sections: [
            S('despite / in spite of / whereas: مراجعة', [
              'despite / in spite of + اسم أو -ing = على الرغم من: Despite the fancy photos, the prices are normal. / In spite of being slow, he chose well. / Despite having little time, she read the menu carefully.',
              'despite / in spite of + the fact that + جملة كاملة: In spite of the fact that he was slow, he chose well.',
              'whereas = بينما، تقارن بين جملتين كاملتين: Maya decided quickly, whereas Omar read the menu slowly. / Whereas Maya ordered in one minute, Omar took ten.',
              'although + جملة كاملة (تناقض لا مقارنة): Although Maya was fast, she chose badly. ولا نخلط: (خطأ) Despite the photos were fancy → Despite the fancy photos / Although the photos were fancy. (خطأ) Whereas Maya was fast, but Omar was slow → Whereas Maya was fast, Omar was slow. (خطأ) Despite of the price → Despite the price.'
            ]),
            S('قصة قصيرة: عقلان على الغداء', [
              'At lunch, two colleagues discussed a new restaurant. Maya looked at the menu for ten seconds. \"This place is expensive,\" she said. \"The photos look fancy.\" Omar read the menu slowly. He noticed that the prices were low, whereas the photos were just well taken. \"Despite the fancy photos, the prices are normal,\" he said. Maya laughed. \"In spite of my quick judgment, you may be right.\" The waiter came. He explained that the restaurant was new, and that the owner had worked in a famous place. Maya decided quickly: \"I will order the fish.\" Omar asked two questions first. Whereas Maya ordered in one minute, Omar took ten. When the food arrived, Maya\'s fish was cold, but Omar\'s soup was perfect. \"Despite being fast, I chose badly,\" Maya said. \"And in spite of being slow, you chose well.\" Omar smiled. \"Two minds are better than one, even at lunch.\"',
              'على الغداء، تناقش زميلان حول مطعم جديد. نظرت مايا إلى القائمة عشر ثوانٍ. قالت: «هذا المكان غالٍ. الصور تبدو فاخرة». قرأ عمر القائمة ببطء. لاحظ أن الأسعار منخفضة، بينما الصور كانت فقط جيدة التصوير. قال: «على الرغم من الصور الفاخرة، الأسعار عادية». ضحكت مايا: «على الرغم من حكمي السريع، قد تكون محقاً». جاء النادل. شرح أن المطعم جديد، وأن المالك عمل في مكان مشهور. قررت مايا بسرعة: «سأطلب السمك». سأل عمر سؤالين أولاً. بينما طلبت مايا في دقيقة، أخذ عمر عشراً. عندما وصل الطعام، كانت سمكة مايا باردة، لكن شوربة عمر كانت مثالية. قالت مايا: «على الرغم من أنني سريعة، اخترت بشكل سيئ. وعلى الرغم من أنك بطيء، اخترت جيداً». ابتسم عمر: «عقلان أفضل من عقل واحد، حتى على الغداء».',
              'لاحظ: whereas the photos were well taken، Despite the fancy photos، In spite of my quick judgment، Whereas Maya ordered..., Omar took، Despite being fast، in spite of being slow (despite / in spite of + اسم / -ing، whereas + جملتان).',
            ])
          ],
          examples: [
            E('Despite the fancy photos, the prices are normal.', 'على الرغم من الصور الفاخرة، الأسعار عادية.', 'despite + اسم'),
            E('In spite of my quick judgment, you may be right.', 'على الرغم من حكمي السريع، قد تكون محقاً.', 'in spite of + اسم'),
            E('Maya decided quickly, whereas Omar read the menu slowly.', 'قررت مايا بسرعة، بينما قرأ عمر القائمة ببطء.', 'whereas بين جملتين'),
            E('Despite being fast, she chose badly.', 'على الرغم من أنها سريعة، اختارت بشكل سيئ.', 'despite + -ing'),
            E('In spite of the fact that he was slow, he chose well.', 'على الرغم من أنه كان بطيئاً، اختار جيداً.', 'in spite of the fact that + جملة')
          ],
          pron: [
            P('menu', '/ˈmenjuː/', 'مِ-نيو', 'النبر على الأول'),
            P('fancy', '/ˈfænsi/', 'فان-سي', 'النبر على الأول'),
            P('judgment', '/ˈdʒʌdʒmənt/', 'جَ-ج-مِنت', 'النبر على الأول'),
            P('waiter', '/ˈweɪtər/', 'وَيْ-تَر', 'النبر على الأول'),
            P('order', '/ˈɔːrdər/', 'أور-دَر', 'النبر على الأول'),
            P('soup', '/suːp/', 'سوپ', 'الحركة /uː/ طويلة')
          ],
          vocab: [
            V('menu', 'قائمة الطعام', 'اسم', '/ˈmenjuː/', 'Maya looked at the menu for ten seconds.', 'نظرت مايا إلى القائمة عشر ثوانٍ.'),
            V('fancy', 'فاخر / أنيق', 'صفة', '/ˈfænsi/', 'The photos look fancy.', 'تبدو الصور فاخرة.'),
            V('judgment', 'حكم / تقدير', 'اسم', '/ˈdʒʌdʒmənt/', 'In spite of my quick judgment, you may be right.', 'على الرغم من حكمي السريع، قد تكون محقاً.'),
            V('order', 'يطلب / طلب', 'فعل / اسم', '/ˈɔːrdər/', 'Maya ordered the fish in one minute.', 'طلبت مايا السمك في دقيقة.'),
            V('soup', 'شوربة / حساء', 'اسم', '/suːp/', 'Omar\'s soup was perfect.', 'كانت شوربة عمر مثالية.'),
            V('slow', 'بطيء', 'صفة', '/sloʊ/', 'Omar read the menu slowly.', 'قرأ عمر القائمة ببطء.'),
            V('fast', 'سريع', 'صفة', '/fæst/', 'Maya was fast but chose badly.', 'كانت مايا سريعة لكنها اختارت بشكل سيئ.'),
            V('price', 'سعر', 'اسم', '/praɪs/', 'He noticed that the prices were low.', 'لاحظ أن الأسعار منخفضة.')
          ],
          grammar: [
            G('despite / in spite of / whereas', 'despite, in spite of, whereas', [
              'despite / in spite of + اسم أو -ing أو the fact that: Despite the photos, the prices are normal. / In spite of being slow, he chose well. / In spite of the fact that he was slow, he chose well.',
              'whereas + جملتان كاملتان للمقارنة: Maya was fast, whereas Omar was slow. / Whereas Maya ordered quickly, Omar took ten minutes.',
              'although + جملة كاملة (تناقض): Although Maya was fast, she chose badly. ولا نضع جملة بعد despite: (خطأ) Despite she was fast → Despite being fast / Although she was fast.'
            ], [
              E('Despite the cold, they went out.', 'على الرغم من البرد، خرجوا.', 'despite + اسم'),
              E('He likes tea, whereas his brother prefers coffee.', 'يحب الشاي، بينما أخوه يفضّل القهوة.', 'whereas للمقارنة')
            ])
          ],
          mistakes: [
            M('Despite the photos were fancy, the prices were low.', 'Despite the fancy photos, the prices were low.', 'despite + اسم لا جملة (أو Although the photos were fancy).'),
            M('Whereas Maya ordered fast, but Omar was slow.', 'Whereas Maya ordered fast, Omar was slow.', 'لا نستخدم but مع whereas.'),
            M('In spite of being slow, but he chose well.', 'In spite of being slow, he chose well.', 'لا نستخدم but بعد in spite of.'),
            M('Despite of the price, we ate there.', 'Despite the price, we ate there.', 'despite لا تأخذ of.')
          ],
          dialogues: [
            DLG('مايا وعمر', 'على طاولة المطعم الجديد', [
              ['مايا', 'This place is expensive. The photos look fancy.', 'هذا المكان غالٍ. الصور تبدو فاخرة.'],
              ['عمر', 'Despite the fancy photos, the prices are normal. I read the menu slowly.', 'على الرغم من الصور الفاخرة، الأسعار عادية. قرأت القائمة ببطء.'],
              ['مايا', 'In spite of my quick judgment, you may be right. I will order the fish.', 'على الرغم من حكمي السريع، قد تكون محقاً. سأطلب السمك.'],
              ['عمر', 'Whereas you ordered in one minute, I asked two questions. I will take the soup.', 'بينما طلبتِ في دقيقة، سألت سؤالين. سآخذ الشوربة.'],
              ['مايا', 'My fish is cold! Despite being fast, I chose badly.', 'سمكتي باردة! على الرغم من أنني سريعة، اخترت بشكل سيئ.'],
              ['عمر', 'And in spite of being slow, I chose well. Two minds are better than one.', 'وعلى الرغم من أنني بطيء، اخترت جيداً. عقلان أفضل من عقل واحد.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: ____ the fancy photos, the prices are normal.', ['Despite', 'Although', 'Whereas', 'Because'], 0, 'despite + اسم.'),
            X.mcq('vocabulary', 'ما معنى «judgment»؟', ['حكم / تقدير', 'قائمة طعام', 'نادل', 'سعر'], 0, 'judgment = حكم أو رأي مبني على التقدير.'),
            X.fill('grammar', 'أكمل بالكلمة المناسبة:', 'Maya ordered quickly, ____ Omar took ten minutes.', 'whereas', 'whereas للمقارنة بين جملتين.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['In', 'spite', 'of', 'having', 'little', 'time,', 'she', 'read', 'the', 'menu.'], 'in spite of + -ing.'),
            X.translate('ترجم إلى الإنجليزية: «على الرغم من أنه كان بطيئاً، اختار جيداً.»', 'In spite of being slow, he chose well.', 'in spite of + -ing.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Despite the fancy photos, the prices were normal, whereas Maya thought it was expensive; in spite of her quick judgment, she ordered the fish.', ['على الرغم من الصور الفاخرة، كانت الأسعار عادية، بينما ظنت مايا أنه غالٍ؛ وعلى الرغم من حكمها السريع، طلبت السمك', 'لأن الصور كانت فاخرة، كانت الأسعار عالية، وطلبت مايا الشوربة بسرعة', 'بينما كانت الأسعار عادية، رفض عمر القائمة، وعلى الرغم من ذلك طلبت مايا السمك', 'الصور لم تكن فاخرة، والأسعار كانت عالية جداً، لذلك لم يطلب أحد'], 0, 'despite + اسم = رغم، whereas = بينما، in spite of + اسم = رغم.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'Despite of the price, we ate there.', 'Despite the price, we ate there.', 'despite لا تأخذ of.'),
            X.writing('اكتب ثلاث جمل تقارن بين شخصين مستخدماً despite و whereas.', 12, ['despite', 'whereas'], 'My friend learns fast, whereas I need more time. Despite my slower speed, I remember the lessons longer. Whereas he likes to study in the morning, I prefer the evening.', 'whereas للمقارنة، despite + اسم.'),
            X.speaking('انطق الجملة موضحاً المقارنة والتناقض:', 'Despite being fast, she chose badly, whereas he, in spite of being slow, chose well.', 'أبرز Despite ثم whereas ثم in spite of.')
          ],
          homework: 'اكتب خمس جمل تقارن فيها بين شخصين مستخدماً despite / in spite of / whereas. ثم شاهد القصة الحادية والثلاثين في B2 عند 83:57:13.'
        }),

        L('خلف: الجمل الاسمية', 'Behind: Noun Clauses', {
          story: { n: 32, t: 303718, titleEn: 'Behind', titleAr: 'خلف', book: 'The 7 Habits of Highly Effective People', rule: 'Noun Clauses' },
          objectives: [
            'مراجعة الجمل الاسمية بـ that بعد أفعال الفكر والقول.',
            'مراجعة whether / if للأسئلة المغلقة داخل جملة.',
            'مراجعة what / why / how / who + جملة بترتيب خبري.',
            'استخدام الجملة الاسمية كفاعل ومفعول واسم خبر.'
          ],
          sections: [
            S('الجمل الاسمية: مراجعة وتوسيع', [
              'الجملة الاسمية تعمل كاسم في الجملة. كفاعل: What she said surprised us. = ما قالته أدهشنا. / Whether we like it or not matters. كخبر بعد be: The question is whether they agree. كمفعول بعد الفعل: She realized that the team needed to be heard. / I asked what they thought.',
              'After think / believe / know / say / explain / realize: that + جملة: I believed that I knew what my team wanted. / She explained why the old plan had failed. / I realized that what I believed was wrong.',
              'الأسئلة المنقولة بترتيب خبري: what they thought (لا: (خطأ) what did they think)، how they felt، whether she was serious. و if = whether في الكلام غير الرسمي: I did not know if she was serious.',
              'what تعني «الشيء الذي»: What matters is how we feel. وتأخذ فعلها مفرداً عندما تكون فاعلاً: What matters is... (لا: (خطأ) What matters are...). وأخطاء: (خطأ) She asked what did the team think → what the team thought. (خطأ) I do not know if was she serious → whether she was serious.'
            ]),
            S('قصة قصيرة: خلف', [
              'Hala was a manager who was sure she knew what her team wanted. Every Monday, she told them what to do. One day, her best engineer, Sami, said quietly, \"You never ask whether we agree.\" Hala was surprised. \"What do you mean?\" \"I mean that what matters is not only the plan. It is how we feel about it.\" That week, Hala tried something new. Instead of telling, she asked: \"What do you think we should do?\" and \"Do you agree with this plan?\" At first, the team said nothing. They did not know whether she was serious. But she kept asking, and slowly they spoke. One engineer explained why the old plan had failed. Another suggested a different way. Hala realized that what she had believed was wrong: the team did not need more orders; they needed to be heard. Six months later, the project was a success. Hala told her director, \"I learned that whether we like it or not, people follow the plan they helped to build.\"',
              'كانت هالة مديرة متأكدة أنها تعرف ما يريده فريقها. كل اثنين، كانت تخبرهم بما يفعلون. في أحد الأيام قال مهندسها الأفضل سامي بهدوء: «أنت لا تسألين أبداً هل نوافق». فوجئت هالة: «ماذا تقصد؟» قال: «أقصد أن المهم ليس الخطة فقط. بل شعورنا تجاهها». في ذلك الأسبوع، جرّبت هالة شيئاً جديداً. بدلاً من الإخبار، سألت: «ما رأيكم بما يجب أن نفعله؟» و«هل توافقون على هذه الخطة؟» في البداية لم يقل الفريق شيئاً. لم يعرفوا هل كانت جادة. لكنها ظلت تسأل، وتحدثوا ببطء. شرح مهندس لماذا فشلت الخطة القديمة. واقترح آخر طريقة مختلفة. أدركت هالة أن ما كانت تعتقده كان خطأً: لم يكن الفريق يحتاج مزيداً من الأوامر؛ بل يحتاج إلى من يسمعه. بعد ستة أشهر، نجح المشروع. قالت هالة لمديرها: «تعلمت أنه سواء أحببنا ذلك أم لا، يتبع الناس الخطة التي ساعدوا في بنائها».',
              'لاحظ: sure she knew what her team wanted، ask whether we agree، what matters is، how we feel، what you mean، whether she was serious، why the old plan had failed، what she had believed، whether we like it or not (جمل اسمية بترتيب خبري).',
            ])
          ],
          examples: [
            E('She was sure she knew what her team wanted.', 'كانت متأكدة أنها تعرف ما يريده فريقها.', 'what + جملة كمفعول'),
            E('They did not know whether she was serious.', 'لم يعرفوا هل كانت جادة.', 'whether + جملة'),
            E('What matters is how we feel about the plan.', 'المهم هو شعورنا تجاه الخطة.', 'what كفاعل + how كخبر'),
            E('One engineer explained why the old plan had failed.', 'شرح مهندس لماذا فشلت الخطة القديمة.', 'why + جملة بترتيب خبري'),
            E('People follow the plan they helped to build.', 'يتبع الناس الخطة التي ساعدوا في بنائها.', 'جملة موصولة داخل جملة اسمية'),
            E('I asked what they thought.', 'سألت ما رأيهم.', 'بلا ترتيب السؤال')
          ],
          pron: [
            P('whether', '/ˈweðər/', 'وِ-ذَر', 'th مجهورة /ð/'),
            P('realize', '/ˈriːəlaɪz/', 'ري-أَ-لايز', 'النبر على الأول'),
            P('engineer', '/ˌendʒɪˈnɪr/', 'إن-جِ-نير', 'النبر على الأخير'),
            P('matter', '/ˈmætər/', 'ما-تَر', 'النبر على الأول'),
            P('agree', '/əˈɡriː/', 'أَ-گري', 'النبر على الثاني'),
            P('director', '/dəˈrektər/', 'دِ-رِك-تَر', 'النبر على الثاني')
          ],
          vocab: [
            V('whether', 'هل (سؤال مغلق)', 'رابط', '/ˈweðər/', 'They did not know whether she was serious.', 'لم يعرفوا هل كانت جادة.'),
            V('realize', 'يدرك', 'فعل', '/ˈriːəlaɪz/', 'Hala realized that what she believed was wrong.', 'أدركت هالة أن ما كانت تعتقده كان خطأً.'),
            V('matter', 'يهم / أهمية', 'فعل', '/ˈmætər/', 'What matters is how we feel about the plan.', 'المهم هو شعورنا تجاه الخطة.'),
            V('agree', 'يوافق', 'فعل', '/əˈɡriː/', 'She asked whether the team agreed.', 'سألت هل يوافق الفريق.'),
            V('director', 'مدير (إداري)', 'اسم', '/dəˈrektər/', 'Hala told her director the lesson.', 'أخبرت هالة مديرها بالدرس.'),
            V('order', 'أمر / طلب', 'اسم', '/ˈɔːrdər/', 'The team did not need more orders.', 'لم يكن الفريق يحتاج مزيداً من الأوامر.'),
            V('suggest', 'يقترح', 'فعل', '/səˈdʒest/', 'Another suggested a different way.', 'اقترح آخر طريقة مختلفة.'),
            V('hear', 'يسمع', 'فعل', '/hɪr/', 'They needed to be heard.', 'كانوا يحتاجون إلى من يسمعهم.')
          ],
          grammar: [
            G('الجمل الاسمية', 'Noun Clauses', [
              'that + جملة بعد أفعال الفكر والقول: I realized that what I believed was wrong. / She explained why the plan had failed.',
              'whether / if + جملة (سؤال مغلق): They did not know whether she was serious. / I did not know if she agreed.',
              'what / why / how / who + جملة بترتيب خبري: what her team wanted / how we feel / why the plan had failed. و what كفاعل تأخذ فعلاً مفرداً: What matters is how we feel. ولا ترتيب سؤال: (خطأ) what did they think → what they thought.'
            ], [
              E('I know that you are right.', 'أعرف أنك محق.', 'that + جملة'),
              E('She asked me where I lived.', 'سألتني أين أسكن.', 'where + جملة خبرية')
            ])
          ],
          mistakes: [
            M('She asked what did the team think.', 'She asked what the team thought.', 'الجملة الاسمية بترتيب خبري بلا did.'),
            M('I did not know if was she serious.', 'I did not know whether she was serious.', 'whether + فاعل + فعل.'),
            M('What matters are how we feel.', 'What matters is how we feel.', 'what كفاعل تأخذ فعلاً مفرداً.'),
            M('He suggested to change the plan.', 'He suggested changing the plan.', 'suggest + -ing.')
          ],
          dialogues: [
            DLG('هالة وسامي', 'في مكتبها بعد الاجتماع', [
              ['هالة', 'Sami, you said I never ask whether you agree. What did you mean?', 'سامي، قلت إنني لا أسأل أبداً هل توافقون. ماذا تقصد؟'],
              ['سامي', 'I mean that what matters is not only the plan. It is how we feel about it.', 'أقصد أن المهم ليس الخطة فقط. بل شعورنا تجاهها.'],
              ['هالة', 'I believed that I knew what the team wanted. Was I wrong?', 'كنت أعتقد أنني أعرف ما يريده الفريق. هل كنت مخطئة؟'],
              ['سامي', 'You never asked. We did not know whether you were serious or just polite.', 'لم تسألي أبداً. لم نعرف هل كنتِ جادة أم مجرد مهذبة.'],
              ['هالة', 'Then from now on, I will ask what you think before I decide.', 'إذن من الآن، سأسأل ما رأيكم قبل أن أقرر.'],
              ['سامي', 'That is why the team will follow you: whether we like it or not, people follow the plan they helped to build.', 'لهذا سيتبعك الفريق: سواء أحببنا ذلك أم لا، يتبع الناس الخطة التي ساعدوا في بنائها.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: What matters ____ how we feel about the plan.', ['is', 'are', 'be', 'were'], 0, 'what كفاعل + فعل مفرد.'),
            X.mcq('vocabulary', 'ما معنى «realize»؟', ['يدرك', 'يوافق', 'يقترح', 'يسمع'], 0, 'realize = يفهم أو يدرك حقيقة.'),
            X.fill('grammar', 'أكمل بترتيب خبري (think):', 'She asked what the team ____.', 'thought', 'بلا did وبترتيب خبري.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['They', 'did', 'not', 'know', 'whether', 'she', 'was', 'serious.'], 'whether + فاعل + فعل.'),
            X.translate('ترجم إلى الإنجليزية: «المهم هو شعورنا تجاه الخطة.»', 'What matters is how we feel about the plan.', 'what + جملة كفاعل.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'The team did not know whether Hala was serious, so she kept asking what they thought, and she realized that what she believed was wrong.', ['لم يعرف الفريق هل كانت هالة جادة، فظلت تسأل عما رأوه، وأدركت أن ما كانت تعتقده كان خطأً', 'عرف الفريق أن هالة جادة فلم يقولوا شيئاً، وظنت هي أن خطتها صحيحة', 'هالة سألت الفريق سؤالاً واحداً ثم ألغت المشروع لأنه لم يجب أحد', 'الفريق اقترح خطة جديدة فوراً، ولم تحتج هالة إلى السؤال'], 0, 'whether she was serious / what they thought / what she believed was wrong.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'She asked what did the team think.', 'She asked what the team thought.', 'الجملة الاسمية بترتيب خبري بلا did.'),
            X.writing('اكتب ثلاث جمل فيها جمل اسمية مستخدماً that و whether و what.', 14, ['that', 'whether'], 'I believe that practice is the key. I am not sure whether I will finish today. What I need is a quiet hour and a clear plan.', 'that + جملة، whether + جملة، what + جملة.'),
            X.speaking('انطق الجملة موضحاً الجمل الاسمية:', 'I realized that what matters is how we feel, and I asked whether they agreed.', 'أبرز that what matters ثم whether they agreed.')
          ],
          homework: 'اكتب خمس جمل فيها جمل اسمية بعد أفعال الفكر والقول مستخدماً that / whether / what. ثم شاهد القصة الثانية والثلاثين في B2 عند 84:21:58.'
        }),

        L('اجعل نفسك بلا عمل: كلمات -ever', 'Put Yourself Out of Work: -ever Words', {
          story: { n: 33, t: 305188, titleEn: 'Put Yourself Out of Work', titleAr: 'اجعل نفسك بلا عمل', book: 'The Everything Store', rule: '-ever words' },
          objectives: [
            'مراجعة whatever / whoever / whenever / wherever / however / whichever.',
            'استخدام -ever words كضمائر (whatever, whoever, whichever) وكروابط.',
            'استخدام however + صفة / ظرف بمعنى «مهما كان».',
            'التعبير عن التلقائية والمرونة في العمل والحياة.'
          ],
          sections: [
            S('-ever words: مراجعة نهائية', [
              'whatever = أي شيء / مهما كان: Whatever you automate, teach someone to use it. whoever = أي شخص: Whoever wants to grow must put himself out of work. whichever = أيهما: Whichever task they chose, he helped them learn it.',
              'whenever = كلما / أي وقت: Whenever a number was repeated, his tool filled it in. wherever = أينما: Wherever a driver called, the tool sent the address.',
              'however + صفة / ظرف = مهما كان: However hard the work was, Karim wrote notes. however وحدها بفاصلة = لكن مع ذلك: The work was hard. However, he continued.',
              'التمييز: whatever للأشياء، whoever للأشخاص، whichever للاختيار بين محدود: (خطأ) Whatever comes first wins (في مسابقة أشخاص) → Whoever comes first wins. ولا but بعد however بمعنى «مهما»: (خطأ) However hard it was, but he continued → However hard it was, he continued.'
            ]),
            S('قصة قصيرة: اجعل نفسك بلا عمل', [
              'Karim worked in a busy warehouse. Every day, he did the same tasks: counting boxes, writing numbers, calling drivers. \"Whatever you do, do it well,\" his father had told him. Karim did it so well that he started writing small tools. Whenever a number was repeated, his tool filled it in. Wherever a driver called for the address, the tool sent it automatically. However hard the work was, Karim wrote notes about every step. His manager was worried. \"Whatever you automate, you may lose your job,\" he said. Karim smiled. \"Whoever wants to grow must put himself out of work,\" he answered. He taught three colleagues to use his tools. Whichever task they chose, he helped them learn it. A year later, the warehouse was faster, and Karim was promoted to lead a small team. \"I did not lose my job,\" he said. \"I lost my old tasks.\"',
              'كان كريم يعمل في مخزن مزدحم. كل يوم، كان يؤدي المهام نفسها: عدّ الصناديق، وكتابة الأرقام، والاتصال بالسائقين. قال له أبوه: «أيّاً كان ما تفعله، افعله جيداً». فعل كريم ذلك بجودة عالية لدرجة أنه بدأ يكتب أدوات صغيرة. كلما تكرر رقم، كانت أداته تملؤه. وأينما اتصل سائق طالباً العنوان، كانت الأداة ترسله تلقائياً. مهما كان العمل صعباً، كان كريم يكتب ملاحظات عن كل خطوة. كان مديره قلقاً. قال: «أيّاً كان ما تؤتمته، فقد تفقد وظيفتك». ابتسم كريم: «أي شخص يريد أن ينمو عليه أن يجعل نفسه بلا عمل». علّم ثلاثة زملاء استخدام أدواته. أي مهمة اختاروها، ساعدهم على تعلمها. بعد عام، كان المخزن أسرع، وترقّى كريم ليقود فريقاً صغيراً. قال: «لم أفقد وظيفتي. فقدت مهامي القديمة».',
              'لاحظ: Whatever you do / Whatever you automate، Whenever a number was repeated، Wherever a driver called، However hard the work was، Whoever wants to grow، Whichever task they chose (كلمات -ever = أيّاً كان).',
            ])
          ],
          examples: [
            E('Whatever you automate, teach someone to use it.', 'أيّاً كان ما تؤتمته، علّم شخصاً استخدامه.', 'whatever للأشياء'),
            E('Whenever a number was repeated, his tool filled it in.', 'كلما تكرر رقم، ملأته أداته.', 'whenever = كلما'),
            E('Wherever a driver called, the tool sent the address.', 'أينما اتصل سائق، أرسلت الأداة العنوان.', 'wherever = أينما'),
            E('However hard the work was, he wrote notes.', 'مهما كان العمل صعباً، كتب الملاحظات.', 'however + صفة'),
            E('Whoever wants to grow must put himself out of work.', 'أي شخص يريد النمو عليه أن يجعل نفسه بلا عمل.', 'whoever للأشخاص')
          ],
          pron: [
            P('warehouse', '/ˈwerhaʊs/', 'وير-هاوس', 'النبر على الأول'),
            P('automate', '/ˈɔːtəmeɪt/', 'أو-تَ-مَيت', 'النبر على الأول'),
            P('promote', '/prəˈmoʊt/', 'پرَ-موت', 'النبر على الثاني'),
            P('address', 'اسم: /ˈædres/', 'أَد-رِس', 'اسم: النبر على الأول'),
            P('colleague', '/ˈkɑːliːɡ/', 'كا-ليگ', 'النبر على الأول'),
            P('task', '/tæsk/', 'تاسك', 'الحركة /æ/')
          ],
          vocab: [
            V('warehouse', 'مخزن', 'اسم', '/ˈwerhaʊs/', 'Karim worked in a busy warehouse.', 'كان كريم يعمل في مخزن مزدحم.'),
            V('automate', 'يؤتمت', 'فعل', '/ˈɔːtəmeɪt/', 'Whatever you automate, teach someone to use it.', 'أيّاً كان ما تؤتمته، علّم شخصاً استخدامه.'),
            V('promote', 'يرقّي', 'فعل', '/prəˈmoʊt/', 'Karim was promoted to lead a small team.', 'تُرقّى كريم ليقود فريقاً صغيراً.'),
            V('address', 'عنوان', 'اسم', '/ˈædres/', 'Wherever a driver called, the tool sent the address.', 'أينما اتصل سائق، أرسلت الأداة العنوان.'),
            V('colleague', 'زميل', 'اسم', '/ˈkɑːliːɡ/', 'He taught three colleagues to use his tools.', 'علّم ثلاثة زملاء استخدام أدواته.'),
            V('task', 'مهمة', 'اسم', '/tæsk/', 'He did the same tasks every day.', 'كان يؤدي المهام نفسها كل يوم.'),
            V('tool', 'أداة', 'اسم', '/tuːl/', 'He wrote small tools to help his work.', 'كتب أدوات صغيرة تساعد عمله.'),
            V('grow', 'ينمو / يتطور', 'فعل', '/ɡroʊ/', 'Whoever wants to grow must put himself out of work.', 'أي شخص يريد النمو عليه أن يجعل نفسه بلا عمل.')
          ],
          grammar: [
            G('كلمات -ever', '-ever words', [
              'ضمائر: whatever (أي شيء)، whoever (أي شخص)، whichever (أيهما): Whatever you automate, teach it. / Whoever wants to grow must learn. / Whichever task they chose, he helped.',
              'روابط للزمان والمكان: whenever (كلما / أي وقت)، wherever (أينما): Whenever a number repeated, the tool filled it. / Wherever a driver called, it sent the address.',
              'however + صفة / ظرف = مهما كان: However hard the work was, he wrote notes. و however وحدها بفاصلة = لكن مع ذلك. ولا but بعدها بمعنى «مهما»: (خطأ) However hard it was, but he continued → However hard it was, he continued.'
            ], [
              E('Whatever you choose, I will support you.', 'أيّاً ما تختار، سأدعمك.', 'whatever للأشياء'),
              E('Whoever arrives first gets a seat.', 'أي شخص يصل أولاً يحصل على مقعد.', 'whoever للأشخاص')
            ])
          ],
          mistakes: [
            M('Whatever comes first wins the prize.', 'Whoever comes first wins the prize.', 'للأشخاص: whoever.'),
            M('However hard it was, but he continued.', 'However hard it was, he continued.', 'لا but بعد however بمعنى «مهما».'),
            M('Whatever you are tired, keep going.', 'However tired you are, keep going.', 'مهما كان + صفة → however + صفة.'),
            M('Whoever wants to grow must to put himself out of work.', 'Whoever wants to grow must put himself out of work.', 'بعد must مصدر بلا to.')
          ],
          dialogues: [
            DLG('كريم ومديره', 'في المخزن بعد تركيب الأدوات', [
              ['المدير', 'Karim, whatever you automate, you may lose your job. Are you not worried?', 'كريم، أيّاً كان ما تؤتمته، فقد تفقد وظيفتك. ألا تقلق؟'],
              ['كريم', 'Whoever wants to grow must put himself out of work. If my tools do the old tasks, I can do new ones.', 'أي شخص يريد النمو عليه أن يجعل نفسه بلا عمل. إذا كانت أدواتي تؤدي المهام القديمة، أستطيع أن أفعل مهاماً جديدة.'],
              ['المدير', 'And your colleagues? Whenever they need help, you are there.', 'وزملاؤك؟ كلما احتاجوا مساعدة، تكون موجوداً.'],
              ['كريم', 'Whichever task they choose, I teach them. However hard it is, they learn it.', 'أي مهمة يختارونها، أعلّمهم إياها. ومهما كانت صعبة، يتعلمونها.'],
              ['المدير', 'So the warehouse is faster and your team is stronger.', 'إذن المخزن أسرع وفريقك أقوى.'],
              ['كريم', 'Exactly. I did not lose my job. I lost my old tasks.', 'بالضبط. لم أفقد وظيفتي. فقدت مهامي القديمة.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: ____ a number was repeated, his tool filled it in.', ['Whenever', 'Whatever', 'Whoever', 'Whichever'], 0, 'زمن متكرر → whenever.'),
            X.mcq('vocabulary', 'ما معنى «warehouse»؟', ['مخزن', 'مصنع', 'متجر', 'مكتب'], 0, 'warehouse = مكان تخزين البضائع.'),
            X.fill('grammar', 'أكمل بالكلمة المناسبة (شخص):', '____ wants to grow must put himself out of work.', 'Whoever', 'للأشخاص: whoever.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['However', 'hard', 'the', 'work', 'was,', 'he', 'wrote', 'notes.'], 'however + صفة + جملة.'),
            X.translate('ترجم إلى الإنجليزية: «أينما اتصل سائق، أرسلت الأداة العنوان.»', 'Wherever a driver called, the tool sent the address.', 'wherever = أينما.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Whenever a number was repeated, the tool filled it in, and wherever a driver called, it sent the address, however hard the work was.', ['كلما تكرر رقم، ملأته الأداة، وأينما اتصل سائق، أرسلت العنوان، مهما كان العمل صعباً', 'أي أداة اخترت، كانت ترسل العنوان فقط عندما يتصل المدير', 'مهما كان الرقم متكرراً، رفض كريم استخدام الأداة وأعاد المهام يدوياً', 'حين اتصل السائقون، لم تجد الأداة العنوان لأن العمل كان سهلاً'], 0, 'whenever / wherever / however = أيّاً كان (زمان، مكان، درجة).'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'Whatever you are tired, keep going.', 'However tired you are, keep going.', 'مهما كان + صفة → however + صفة.'),
            X.writing('اكتب ثلاث نصائح قصيرة مستخدماً whoever / whatever / whenever أو however.', 12, ['whatever', 'whenever'], 'Whatever you learn, teach it to a friend. Whenever you feel lost, write down your next small step. However tired you are, keep your promise.', 'whatever / whenever / however + جملة.'),
            X.speaking('انطق الجملة موضحاً المرونة:', 'Whatever you automate, teach someone, and whoever wants to grow must put himself out of work.', 'أبرز Whatever ثم whoever.')
          ],
          homework: 'اكتب خمس جمل بنصائح مستخدماً كلمات -ever الأربع على الأقل. ثم شاهد القصة الثالثة والثلاثين في B2 عند 84:46:28.'
        }),

        L('ثلاثة أسئلة: each / every / all', 'Three Questions: each, every, all', {
          story: { n: 34, t: 306673, titleEn: 'Three Questions', titleAr: 'ثلاثة أسئلة', book: 'Blink', rule: 'each, every, all' },
          objectives: [
            'مراجعة each و every مع الاسم المفرد.',
            'مراجعة all مع الجمع وغير المعدود، و whole مع المفرد.',
            'مراجعة each of / all of + اسم معرفة أو ضمير مع توافق الفعل.',
            'وصف مجموعة أشخاص وآرائهم بأدوات كمية دقيقة.'
          ],
          sections: [
            S('each / every / all / whole: مراجعة نهائية', [
              'each + مفرد = كل فرد على حدة: She asked each person three questions. / each reader could understand it. و every + مفرد = جميعهم عموماً: Every person mentioned the same thing. / every answer. و each of the + جمع + فعل مفرد: Each of the answers was different.',
              'all + جمع أو غير معدود = جميع: All the patients said it made them afraid. / All of them could feel it. (فعل جمع) و whole + مفرد = كامل: The whole building was the same. / the whole truth = الحقيقة كلها.',
              'الفرق بين all و whole: All the students (جمع) = The whole class (مفرد). / All the books = The whole library. ونقول the whole of the day أيضاً.',
              'أخطاء: (خطأ) Each persons mentioned it → Each person mentioned it. (خطأ) Every patients said it → Every patient said it. (خطأ) All the building was the same → The whole building was the same. (خطأ) Each of the answer was different → Each of the answers was different.'
            ]),
            S('قصة قصيرة: ثلاثة أسئلة', [
              'Lina was a young journalist. For her first big story, she interviewed people in a hospital. She asked each person three questions: What did you notice first? How did you feel? What changed your mind? Every person mentioned the same thing: the smell of the hospital. All the patients said it made them afraid, whereas all the doctors said it made them feel at home. The whole building was the same, but each person felt something different. Lina looked at every answer again. One nurse told her, \"The smell is the first message we send. Every patient reads it before they see a face.\" Lina wrote her story about that. Each reader could understand it, and all of them could feel it. Years later, she said, \"The whole truth was in one small detail. Each interview gave me a piece, and all the pieces together showed the picture.\"',
              'كانت لينا صحفية شابة. لأول خبر كبير لها، قابلت الناس في مستشفى. سألت كل شخص ثلاثة أسئلة: ما أول ما لاحظته؟ كيف شعرت؟ ما الذي غيّر رأيك؟ ذكر كل شخص الشيء نفسه: رائحة المستشفى. قال كل المرضى إنها جعلتهم خائفين، بينما قال كل الأطباء إنها جعلتهم يشعرون كأنهم في بيتهم. كان المبنى كله نفسه، لكن كل شخص شعر بشيء مختلف. نظرت لينا إلى كل إجابة مرة أخرى. أخبرتها ممرضة: «الرائحة هي أول رسالة نرسلها. كل مريض يقرأها قبل أن يرى وجهاً». كتبت لينا خبرها عن ذلك. استطاع كل قارئ فهمه، واستطاع الجميع الإحساس به. بعد سنوات، قالت: «كانت الحقيقة كلها في تفصيل صغير. أعطتني كل مقابلة قطعة، وكل القطع معاً أظهرت الصورة».',
              'لاحظ: each person / every person / all the patients / all the doctors / the whole building / each reader / all of them / every answer / each interview / all the pieces (each + مفرد، every + مفرد، all + جمع، whole + مفرد).',
            ])
          ],
          examples: [
            E('She asked each person three questions.', 'سألت كل شخص ثلاثة أسئلة.', 'each + مفرد = كل فرد'),
            E('Every person mentioned the same thing.', 'ذكر كل شخص الشيء نفسه.', 'every + مفرد = جميعهم'),
            E('All the patients said it made them afraid.', 'قال كل المرضى إنها جعلتهم خائفين.', 'all + جمع'),
            E('The whole building was the same.', 'كان المبنى كله نفسه.', 'whole + مفرد'),
            E('Each of the answers was different.', 'كانت كل إجابة مختلفة.', 'each of + جمع + فعل مفرد')
          ],
          pron: [
            P('interview', '/ˈɪntərvjuː/', 'إن-تَر-ڤيو', 'النبر على الأول'),
            P('patient', '/ˈpeɪʃnt/', 'پَيْ-شِنت', 'النبر على الأول'),
            P('smell', '/smel/', 'سمِل', 'الحركة /e/'),
            P('journalist', '/ˈdʒɜːrnəlɪst/', 'جِر-نَ-لِست', 'النبر على الأول'),
            P('detail', '/ˈdiːteɪl/', 'دي-تَيل', 'النبر على الأول'),
            P('whole', '/hoʊl/', 'هوول', 'حرف w صامت')
          ],
          vocab: [
            V('interview', 'مقابلة / يقابل', 'اسم / فعل', '/ˈɪntərvjuː/', 'She interviewed people in a hospital.', 'قابلت الناس في مستشفى.'),
            V('patient', 'مريض', 'اسم', '/ˈpeɪʃnt/', 'All the patients said the smell made them afraid.', 'قال كل المرضى إن الرائحة جعلتهم خائفين.'),
            V('smell', 'رائحة / يشم', 'اسم / فعل', '/smel/', 'Every person mentioned the smell.', 'ذكر كل شخص الرائحة.'),
            V('journalist', 'صحفي', 'اسم', '/ˈdʒɜːrnəlɪst/', 'Lina was a young journalist.', 'كانت لينا صحفية شابة.'),
            V('detail', 'تفصيل', 'اسم', '/ˈdiːteɪl/', 'The whole truth was in one small detail.', 'كانت الحقيقة كلها في تفصيل صغير.'),
            V('whole', 'كامل / كله', 'صفة', '/hoʊl/', 'The whole building was the same.', 'كان المبنى كله نفسه.'),
            V('mention', 'يذكر', 'فعل', '/ˈmenʃn/', 'Every person mentioned the same thing.', 'ذكر كل شخص الشيء نفسه.'),
            V('piece', 'قطعة', 'اسم', '/piːs/', 'Each interview gave me a piece.', 'أعطتني كل مقابلة قطعة.')
          ],
          grammar: [
            G('each / every / all / whole', 'each, every, all, whole', [
              'each + مفرد (فرداً فرداً): Each person was asked. / every + مفرد (الجميع): Every person mentioned it. / each of the + جمع + فعل مفرد: Each of them was different.',
              'all + جمع / غير معدود: All the patients agreed. / All of them felt it. (فعل جمع). / whole + مفرد: The whole building, the whole truth.',
              'الفرق: All the students = The whole class. ولا نستخدم whole مع الجمع: (خطأ) the whole books → all the books.'
            ], [
              E('Each student has a book.', 'كل طالب لديه كتاب (على حدة).', 'each + مفرد'),
              E('The whole class passed.', 'الصف كله نجح.', 'whole + مفرد')
            ])
          ],
          mistakes: [
            M('Each persons mentioned the smell.', 'Each person mentioned the smell.', 'each + مفرد.'),
            M('Every patients said it made them afraid.', 'Every patient said it made them afraid.', 'every + مفرد + فعل مفرد.'),
            M('All the building was the same.', 'The whole building was the same.', 'للمجموعة ككل: the whole + مفرد.'),
            M('Each of the answer was different.', 'Each of the answers was different.', 'each of the + جمع.'),
            M('The whole books are on the shelf.', 'All the books are on the shelf.', 'مع الجمع نستخدم all.')
          ],
          dialogues: [
            DLG('لينا والممرضة', 'في المستشفى أثناء المقابلات', [
              ['لينا', 'I asked each person three questions, but every person mentioned the same thing: the smell.', 'سألت كل شخص ثلاثة أسئلة، لكن كل شخص ذكر الشيء نفسه: الرائحة.'],
              ['الممرضة', 'The smell is the first message we send. Every patient reads it before they see a face.', 'الرائحة هي أول رسالة نرسلها. كل مريض يقرأها قبل أن يرى وجهاً.'],
              ['لينا', 'All the patients said it made them afraid, whereas all the doctors said it felt like home.', 'قال كل المرضى إنها جعلتهم خائفين، بينما قال كل الأطباء إنها تشبه البيت.'],
              ['الممرضة', 'The whole building is the same, but each person feels something different.', 'المبنى كله نفسه، لكن كل شخص يشعر بشيء مختلف.'],
              ['لينا', 'So the whole truth is in one small detail. Each interview gives a piece.', 'إذن الحقيقة كلها في تفصيل صغير. كل مقابلة تعطيني قطعة.'],
              ['الممرضة', 'Exactly. And all the pieces together show the picture.', 'بالضبط. وكل القطع معاً تُظهر الصورة.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: ____ patient reads the smell before seeing a face.', ['Every', 'All', 'Whole', 'Each of'], 0, 'every + اسم مفرد + فعل مفرد.'),
            X.mcq('vocabulary', 'ما معنى «mention»؟', ['يذكر', 'يقيس', 'يشم', 'يكتب'], 0, 'mention = يذكر شيئاً في الكلام.'),
            X.fill('grammar', 'أكمل بالكلمة المناسبة:', '____ the patients agreed, and the whole building was quiet.', 'All', 'all + جمع = جميع المرضى.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['Each', 'of', 'the', 'answers', 'was', 'different.'], 'each of + جمع + فعل مفرد.'),
            X.translate('ترجم إلى الإنجليزية: «كان المبنى كله نفسه.»', 'The whole building was the same.', 'the whole + مفرد.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Every person mentioned the smell: all the patients were afraid of it, whereas all the doctors felt at home, and the whole building was the same.', ['ذكر كل شخص الرائحة: كل المرضى خافوا منها، بينما شعر كل الأطباء كأنهم في بيتهم، والمبنى كله كان نفسه', 'لم يذكر أحد الرائحة، لأن المرضى والأطباء كانوا في مبنى مختلف', 'كل المرضى والأطباء أحبوا الرائحة، والمبنى كان مختلفاً لكل شخص', 'الأطباء فقط لاحظوا الرائحة، والمرضى لم يلاحظوا شيئاً'], 0, 'every person / all the patients / all the doctors / the whole building.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'Every patients said it made them afraid.', 'Every patient said it made them afraid.', 'every + مفرد.'),
            X.writing('اكتب ثلاث جمل عن صفك أو مدينة صغيرة مستخدماً each و every و all و whole.', 14, ['each', 'whole'], 'Each student in my class has a different hobby. Every student agreed to clean the garden. All the teachers helped, and the whole school looked new.'),
            X.speaking('انطق الجملة موضحاً أدوات الكمية:', 'Each person felt something, all the patients agreed, and the whole building was the same.', 'أبرز each ثم all ثم the whole.')
          ],
          homework: 'اكتب خمس جمل عن مجموعة أشخاص (صفك أو عائلتك) مستخدماً each و every و all و whole. ثم شاهد القصة الرابعة والثلاثين في B2 عند 85:11:13.'
        }),

        L('أكبر طالب: make / do / take / have', 'The Oldest Student: make, do, take, have', {
          story: { n: 35, t: 308474, titleEn: 'The Oldest Student', titleAr: 'أكبر طالب', book: 'Ego Is the Enemy', rule: 'make, do, take, have collocations' },
          objectives: [
            'مراجعة تراكيب make: a decision, a mistake, progress, a difference.',
            'مراجعة تراكيب do: your best, work, a favor, research.',
            'مراجعة تراكيب take: a risk, time, responsibility, a degree.',
            'مراجعة تراكيب have: a meeting, a problem, a discussion، وتجنب الخلط بينها.'
          ],
          sections: [
            S('make / do / take / have: مراجعة نهائية', [
              'make: make a decision (يتخذ قراراً)، make a mistake (يخطئ)، make progress (يتقدم)، make a difference (يُحدث فرقاً)، make a plan: Ahmed made a decision to go to university. / He made progress every year.',
              'do: do your best (يبذل قصارى جهده)، do work (يعمل)، do research (يبحث)، do a favour (يصنع معروفاً): He did his best in every class. / She did months of research.',
              'take: take a risk (يجازف)، take time (يستغرق وقتاً)، take responsibility (يتحمل المسؤولية)، take a degree (يحصل على شهادة)، take a break: Ahmed took a risk. / He took his degree four years later.',
              'have: have a meeting (يعقد اجتماعاً)، have a problem (تواجهه مشكلة)، have a discussion (يتناقش)، have energy (لديه طاقة): They had a meeting with the professor. / He had discussions with students. وأخطاء: (خطأ) did a decision → made؛ (خطأ) made his best → did؛ (خطأ) took a mistake → made؛ (خطأ) had a risk → took.'
            ]),
            S('قصة قصيرة: أكبر طالب', [
              'Ahmed was seventy years old when he made a decision: he would go to university. His friends laughed. \"You will have a problem,\" they said. \"You will forget everything.\" Ahmed took a risk anyway. On the first day, he had a meeting with his young professor, who asked, \"Why are you here?\" Ahmed answered, \"I want to learn, not to look smart.\" He did his best in every class. Some exams were hard, and he made mistakes, but he made progress. He took time to read slowly, and he had discussions with students half his age. One student asked him, \"Is it strange to study with young people?\" Ahmed laughed. \"It is easier than you think. You have energy, and I have patience. We can make a good team.\" Four years later, he took his degree. The professor said, \"You took responsibility for your dream, and you did the work. That is what makes a success.\" Ahmed smiled: \"My ego wanted me to stay home. I made the decision to ignore it.\"',
              'كان أحمد في السبعين عندما اتخذ قراراً: سيدخل الجامعة. ضحك أصدقاؤه. قالوا: «ستواجه مشكلة. ستنسى كل شيء». جازف أحمد رغم ذلك. في اليوم الأول، عقد اجتماعاً مع أستاذه الشاب، الذي سأل: «لماذا أنت هنا؟» أجاب أحمد: «أريد أن أتعلم، لا أن أبدو ذكياً». بذل قصارى جهده في كل حصة. كانت بعض الامتحانات صعبة، وارتكب أخطاءً، لكنه أحرز تقدماً. كان يستغرق وقتاً ليقرأ ببطء، وكان يتناقش مع طلاب في نصف عمره. سأله طالب: «أليس غريباً أن تدرس مع الشباب؟» ضحك أحمد: «أسهل مما تظن. لديكم طاقة، ولديّ صبر. يمكننا تكوين فريق جيد». بعد أربع سنوات، حصل على شهادته. قال الأستاذ: «تحملت المسؤولية عن حلمك، وأنجزت العمل. هذا ما يصنع النجاح». ابتسم أحمد: «أراد غروري أن أبقى في البيت. اتخذت قرار تجاهله».',
              'لاحظ: made a decision / made mistakes / made progress / make a good team، did his best / did the work، took a risk / took time / took his degree / took responsibility، had a meeting / had discussions / have energy / have patience (تراكيب فعل + اسم ثابتة).',
            ])
          ],
          examples: [
            E('He made a decision to go to university.', 'اتخذ قراراً بدخول الجامعة.', 'make a decision'),
            E('He took a risk anyway.', 'جازف رغم ذلك.', 'take a risk'),
            E('He did his best in every class.', 'بذل قصارى جهده في كل حصة.', 'do your best'),
            E('He had discussions with students half his age.', 'تناقش مع طلاب في نصف عمره.', 'have discussions'),
            E('He made progress every year.', 'أحرز تقدماً كل عام.', 'make progress')
          ],
          pron: [
            P('decision', '/dɪˈsɪʒn/', 'دِ-سِ-ژِن', 'النبر على الثاني'),
            P('university', '/ˌjuːnɪˈvɜːrsəti/', 'يو-نِ-ڤِر-سَ-تي', 'النبر على الثالث'),
            P('professor', '/prəˈfesər/', 'پرَ-فِ-سَر', 'النبر على الثاني'),
            P('degree', '/dɪˈɡriː/', 'دِ-گري', 'النبر على الثاني'),
            P('ego', '/ˈiːɡoʊ/', 'إي-گو', 'النبر على الأول'),
            P('progress', 'اسم: /ˈprɑːɡres/', 'پرا-گرِس', 'اسم: النبر على الأول')
          ],
          vocab: [
            V('decision', 'قرار', 'اسم', '/dɪˈsɪʒn/', 'He made a decision at seventy.', 'اتخذ قراراً في السبعين.'),
            V('risk', 'مخاطرة', 'اسم', '/rɪsk/', 'He took a risk and went to university.', 'جازف ودخل الجامعة.'),
            V('progress', 'تقدم', 'اسم', '/ˈprɑːɡres/', 'He made progress every year.', 'أحرز تقدماً كل عام.'),
            V('degree', 'شهادة جامعية', 'اسم', '/dɪˈɡriː/', 'He took his degree after four years.', 'حصل على شهادته بعد أربع سنوات.'),
            V('ego', 'أنا العليا / الغرور', 'اسم', '/ˈiːɡoʊ/', 'His ego wanted him to stay home.', 'أراده غروره أن يبقى في البيت.'),
            V('discussion', 'نقاش', 'اسم', '/dɪˈskʌʃn/', 'He had discussions with young students.', 'تناقش مع طلاب شباب.'),
            V('mistake', 'خطأ', 'اسم', '/mɪˈsteɪk/', 'He made mistakes, but he improved.', 'ارتكب أخطاءً، لكنه تحسّن.'),
            V('energy', 'طاقة', 'اسم', '/ˈenərdʒi/', 'You have energy, and I have patience.', 'لديكم طاقة، ولديّ صبر.')
          ],
          grammar: [
            G('تراكيب make / do / take / have', 'make, do, take, have collocations', [
              'make: a decision, a mistake, progress, a difference, a plan, an effort: He made a decision. / He made progress.',
              'do: your best, work, research, a favour, business: He did his best. / She did research.',
              'take: a risk, time, responsibility, a degree, a break: He took a risk. / He took responsibility. / have: a meeting, a problem, a discussion, energy, patience: They had a meeting.',
              'لا تخلط: (خطأ) did a decision → made a decision. / (خطأ) made his best → did his best. / (خطأ) took a mistake → made a mistake. / (خطأ) had a risk → took a risk.'
            ], [
              E('We made a decision and took responsibility for it.', 'اتخذنا قراراً وتحملنا مسؤوليته.', 'make + decision / take + responsibility'),
              E('She did her best and had a good discussion with the team.', 'بذلت قصاراها وأجرت نقاشاً جيداً مع الفريق.', 'do + your best / have + discussion')
            ])
          ],
          mistakes: [
            M('He did a decision to go to university.', 'He made a decision to go to university.', 'make a decision.'),
            M('He took a mistake in the exam.', 'He made a mistake in the exam.', 'make a mistake.'),
            M('He made his best in every class.', 'He did his best in every class.', 'do your best.'),
            M('He had a risk and went to university.', 'He took a risk and went to university.', 'take a risk.')
          ],
          dialogues: [
            DLG('أحمد وأستاذه', 'في الجامعة بعد أربع سنوات', [
              ['الأستاذ', 'Ahmed, why did you come to university at seventy?', 'أحمد، لماذا جئت إلى الجامعة في السبعين؟'],
              ['أحمد', 'I made a decision to learn, not to look smart. My ego told me to stay home, but I ignored it.', 'اتخذت قراراً أن أتعلم، لا أن أبدو ذكياً. قال لي غروري أن أبقى في البيت، لكنني تجاهلته.'],
              ['الأستاذ', 'You took a risk. Many people would have stopped.', 'لقد جازفت. كثير من الناس كانوا سيتوقفون.'],
              ['أحمد', 'I had a problem with my memory, but I took time to read slowly and had discussions with young students.', 'واجهت مشكلة في ذاكرتي، لكنني استغرقت وقتاً أقرأ ببطء وتناقشت مع طلاب شباب.'],
              ['الأستاذ', 'And today you took your degree. What did you learn?', 'واليوم حصلت على شهادتك. ماذا تعلمت؟'],
              ['أحمد', 'I did my best, I made mistakes, and I made progress. You have energy, I have patience. That is enough.', 'بذلت قصارى جهدي، وارتكبت أخطاءً، وأحرزت تقدماً. لديكم طاقة، ولديّ صبر. هذا يكفي.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: He ____ a decision to go to university.', ['made', 'did', 'took', 'had'], 0, 'make a decision.'),
            X.mcq('vocabulary', 'ما معنى «ego»؟', ['أنا العليا / الغرور', 'طاقة', 'شهادة', 'قرار'], 0, 'ego = إحساس الإنسان بنفسه وتعظيمه لها.'),
            X.fill('grammar', 'أكمل بالفعل المناسب:', 'He ____ a risk and went to university.', 'took', 'take a risk.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['He', 'did', 'his', 'best', 'in', 'every', 'class.'], 'do your best.'),
            X.translate('ترجم إلى الإنجليزية: «أحرز تقدماً كل عام.»', 'He made progress every year.', 'make progress.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Ahmed made a decision, took a risk, did his best, and made progress, even though he had a problem with his memory.', ['اتخذ أحمد قراراً، وجازف، وبذل قصارى جهده، وأحرز تقدماً، رغم أنه واجه مشكلة في ذاكرته', 'اتخذ أحمد قراراً بالبقاء في البيت، فلم يجازف ولم يتقدم', 'أخذ أحمد استراحة طويلة، ولم يحضر دروسه، ومع ذلك حصل على الشهادة', 'واجه أحمد مشكلة في الذاكرة، فترك الجامعة وعاد إلى بيته'], 0, 'made a decision / took a risk / did his best / made progress / had a problem.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'He made his best in every class.', 'He did his best in every class.', 'do your best.'),
            X.writing('اكتب ثلاث جمل عن قرارات وإنجازات في حياتك مستخدماً أربعة تراكيب مختلفة على الأقل.', 14, ['made', 'took'], 'Last year, I made a decision to improve my English. I took a risk and joined a speaking club. I did my best, had many discussions, and made real progress.', 'made a decision / took a risk / did my best / had discussions / made progress.'),
            X.speaking('انطق الجملة موضحاً التراكيب:', 'I made a decision, took a risk, did my best, and made progress.', 'أبرز made / took / did / made الواحد تلو الآخر.')
          ],
          homework: 'اكتب خمس جمل عن قرارات وإنجازات في حياتك مستخدماً تراكيب make / do / take / have الصحيحة. ثم شاهد القصة الخامسة والثلاثين في B2 عند 85:41:14.'
        })
      ]
    }
  ]
};
