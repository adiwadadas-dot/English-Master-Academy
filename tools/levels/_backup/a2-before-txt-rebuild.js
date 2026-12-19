'use strict';
/* ================= A2 — مستوى التواصل (Elementary) ================= */
const { S, E, V, P, G, M, DLG, L, X } = require('../helpers');

module.exports = {
  code: 'A2', ar: 'مستوى التواصل', en: 'Elementary', color: '#2563EB', order: 3,
  desc: 'مستوى التواصل: بناء الثقة في المحادثة اليومية بالماضي المستمر والمضارع التام، ورواية التجارب والخطط بجمل أوضح وأطول، مع قصص الفيديو الخمس والثلاثين كاملة وتوقيتاتها الدقيقة.',
  tracks: [
    /* ================= a2-t1: الدورة الأولى — القصص 1–5 ================= */
    {
      id: 'a2-t1', slug: 'a2-cycle-1-past-continuous-present-perfect', icon: 'clock', color: '#1D4ED8',
      ar: 'الدورة الأولى: الماضي المستمر والقصص', en: 'Cycle 1: Past Continuous & Experiences',
      desc: 'القصص 1–5 من الفيديو: الملاحظات التي كاد ينساها، سؤال القوة الخارقة، أخطاؤه أولاً، القلب الهادئ، «أم» — مع الماضي المستمر والمقارنة بالماضي البسيط، used to، والحاضر التام للتجربة و just/already/yet.',
      lessons: [
        L('الملاحظات التي كاد ينساها: الماضي المستمر', 'The Notes He Almost Forgot: Past Continuous', {
          story: { n: 1, t: 133138, titleEn: 'The Notes He Almost Forgot', titleAr: 'الملاحظات التي كاد ينساها', book: 'Crushing It!', rule: 'Past Continuous' },
          objectives: [
            'تكوين الماضي المستمر was/were + الفعل + ing لوصف حدث كان جارياً في وقت ماضٍ.',
            'اختيار was أو were بشكل صحيح مع الفاعل المفرد والجمع.',
            'صياغة النفي wasn\'t/weren\'t والسؤال Was/Were...? وأسئلة Wh.',
            'وصف مشهد في الماضي بجمل مترابطة مستخدماً الماضي المستمر.'
          ],
          sections: [
            S('الماضي المستمر: حدث كان يجري', [
              'الماضي المستمر (Past Continuous) يصف حدثاً كان جارياً في لحظة معينة في الماضي ولم يكن قد انتهى: At nine o\'clock, Leo was writing notes. استخدم was مع I/he/she/it، و were مع you/we/they.',
              'التكوين: فاعل + was/were + الفعل + ing. أمثلة: He was working. They were waiting. وإملاء الفعل + ing: نضيف ing مباشرة (work → working)، ونحذف e الصامتة (write → writing, make → making)، ونضاعف الحرف الأخير في أفعال قصيرة مثل sit → sitting و run → running.',
              'النفي: wasn\'t / weren\'t + الفعل + ing: He wasn\'t sleeping. They weren\'t listening. والسؤال: Was/Were + الفاعل + الفعل + ing؟: Was she working? — Yes, she was. / No, she wasn\'t. و Wh: What were you doing at midnight?'
            ]),
            S('قصة قصيرة: الملاحظات التي كاد ينساها', [
              'Last night, Leo was preparing for the most important meeting of his life. At nine o\'clock, he was writing notes on small cards. His phone was ringing, his sister was talking loudly, and the television was on, but he was working. At midnight, he was still sitting at his desk. He was drinking cold coffee and repeating his ideas. Then he fell asleep. At seven in the morning, his mother was calling him, and the sun was shining. Leo jumped up. "Where were my notes?" he shouted. He was looking everywhere — under the bed, behind the door, in the kitchen. While he was running to the bus stop, he was checking his bag. The notes were not there! But when he arrived at the meeting, the words were already in his heart. He spoke calmly for ten minutes, and the investors smiled.',
              'في الليلة الماضية، كان ليو يستعد لأهم اجتماع في حياته. في الساعة التاسعة، كان يكتب ملاحظات على بطاقات صغيرة. كان هاتفه يرن، وأخته تتحدث بصوت عالٍ، والتلفاز يعمل، لكنه كان يعمل. في منتصف الليل، كان لا يزال جالساً إلى مكتبه. كان يشرب قهوة باردة ويكرر أفكاره. ثم غلب عليه النوم. في السابعة صباحاً، كانت أمه تناديه، والشمس كانت تشرق. قفز ليو. صرخ: «أين كانت ملاحظاتي؟» كان يبحث في كل مكان — تحت السرير، خلف الباب، في المطبخ. وبينما كان يركض إلى موقف الحافلات، كان يفحص حقيبته. لم تكن الملاحظات هناك! لكن عندما وصل إلى الاجتماع، كانت الكلمات بالفعل في قلبه. تحدث بهدوء عشر دقائق، وابتسم المستثمرون.',
              'لاحظ: was preparing / was writing / was ringing / was talking / was sitting / was running / was checking — كلها was/were + الفعل + ing لوصف أحداث كانت جارية في الماضي.'
            ])
          ],
          examples: [
            E('At nine o\'clock, Leo was writing notes.', 'في التاسعة، كان ليو يكتب ملاحظات.', 'was + فعل + ing للمفرد'),
            E('His phone was ringing, and the TV was on.', 'كان هاتفه يرن، والتلفاز يعمل.', 'حدثان مستمران في الخلفية'),
            E('They were not listening to him.', 'لم يكونوا يستمعون إليه.', 'weren\'t + ing للجمع'),
            E('What were you doing at midnight?', 'ماذا كنت تفعل في منتصف الليل؟', 'سؤال بـ were + ing'),
            E('He was still sitting at his desk.', 'كان لا يزال جالساً إلى مكتبه.', 'still مع الماضي المستمر')
          ],
          pron: [
            P('ringing', '/ˈrɪŋɪŋ/', 'رينگ-ينگ', 'النون الأنفية /ŋ/ مرتين'),
            P('writing', '/ˈraɪtɪŋ/', 'راي-تينگ', 'w صامتة والنبر على الأول'),
            P('running', '/ˈrʌnɪŋ/', 'رَن-ينگ', 'n مضعّفة في الكتابة'),
            P('meeting', '/ˈmiːtɪŋ/', 'مي-تينگ', 'النبر على الأول'),
            P('investor', '/ɪnˈvestər/', 'إن-ڤيس-تَر', 'النبر على الثاني')
          ],
          vocab: [
            V('notes', 'ملاحظات', 'اسم جمع', '/noʊts/', 'Leo was writing notes at nine.', 'كان ليو يكتب ملاحظات في التاسعة.'),
            V('meeting', 'اجتماع', 'اسم', '/ˈmiːtɪŋ/', 'The meeting started at ten.', 'بدأ الاجتماع في العاشرة.'),
            V('midnight', 'منتصف الليل', 'اسم', '/ˈmɪdnaɪt/', 'He was still working at midnight.', 'كان لا يزال يعمل في منتصف الليل.'),
            V('ring', 'يرن', 'فعل', '/rɪŋ/', 'His phone was ringing.', 'كان هاتفه يرن.'),
            V('repeat', 'يكرر', 'فعل', '/rɪˈpiːt/', 'He was repeating his ideas.', 'كان يكرر أفكاره.'),
            V('asleep', 'نائم', 'صفة', '/əˈsliːp/', 'He fell asleep at his desk.', 'غلب عليه النوم على مكتبه.'),
            V('shout', 'يصرخ', 'فعل', '/ʃaʊt/', 'He shouted, "Where are my notes?"', 'صرخ: «أين ملاحظاتي؟».'),
            V('investor', 'مستثمر', 'اسم', '/ɪnˈvestər/', 'The investors smiled.', 'ابتسم المستثمرون.')
          ],
          grammar: [
            G('الماضي المستمر', 'Past Continuous', [
              'التكوين: فاعل + was/were + الفعل + ing: I was writing. They were waiting. (was مع I/he/she/it، و were مع you/we/they).',
              'الاستخدام: حدث كان جارياً في وقت محدد في الماضي: At nine o\'clock, he was writing notes. أو خلفية لمشهد ماضٍ مع while.',
              'النفي: wasn\'t/weren\'t + ing: She wasn\'t sleeping. والسؤال: Was/Were + الفاعل + ing؟: Were you working? — Yes, I was. / No, I wasn\'t.'
            ], [
              E('She was cooking at eight o\'clock.', 'كانت تطبخ في الساعة الثامنة.', 'حدث جارٍ في وقت محدد'),
              E('They weren\'t waiting for the bus.', 'لم يكونوا ينتظرون الحافلة.', 'نفي للجمع')
            ])
          ],
          mistakes: [
            M('I was write notes.', 'I was writing notes.', 'بعد was/were نستخدم الفعل + ing.'),
            M('They was working late.', 'They were working late.', 'مع they نستخدم were لا was.'),
            M('Was you sleeping at nine?', 'Were you sleeping at nine?', 'مع you في السؤال نستخدم Were.'),
            M('He was runing to the bus.', 'He was running to the bus.', 'run → running بمضاعفة الحرف الأخير.')
          ],
          dialogues: [
            DLG('ليو وأخته بعد الاجتماع', 'في المساء، بعد أن حصل ليو على فرصة جديدة.', [
              ['الأخت', 'You look happy! How was the meeting?', 'تبدو سعيداً! كيف كان الاجتماع؟'],
              ['ليو', 'It was great. At nine o\'clock this morning, I was speaking to ten investors.', 'كان رائعاً. في التاسعة صباحاً، كنت أتحدث إلى عشرة مستثمرين.'],
              ['الأخت', 'But where were your notes? You were looking for them all night!', 'لكن أين كانت ملاحظاتك؟ كنت تبحث عنها طوال الليل!'],
              ['ليو', 'I don\'t know! I was running to the bus stop, and I was checking my bag. They were not there.', 'لا أعرف! كنت أركض إلى موقف الحافلات، وكنت أفحص حقيبتي. لم أجدها هناك.'],
              ['الأخت', 'So what were you doing during the meeting?', 'إذن ماذا كنت تفعل أثناء الاجتماع؟'],
              ['ليو', 'I was speaking from my heart, and the words were already in my head.', 'كنت أتحدث من قلبي، والكلمات كانت بالفعل في رأسي.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: At eight o\'clock last night, I ____ for my exam.', ['studied', 'was studying', 'were studying', 'study'], 1, 'I + was + الفعل + ing لحدث كان جارياً في وقت محدد.'),
            X.mcq('vocabulary', 'ما معنى «midnight»؟', ['منتصف الليل', 'الظهيرة', 'الصباح الباكر', 'بعد الظهر'], 0, 'midnight = منتصف الليل (12:00 ليلاً).'),
            X.fill('grammar', 'أكمل بفعل الكينونة الصحيح (was / were):', 'She ____ cooking when I arrived.', 'was', 'مع she نستخدم was + الفعل + ing.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['He', 'was', 'writing', 'notes', 'at', 'midnight.'], 'فاعل + was + فعل + ing + باقي الجملة.'),
            X.translate('ترجم إلى الإنجليزية: «كانوا يلعبون كرة القدم في الخامسة.»', 'They were playing football at five.', 'were + الفعل + ing مع they.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'At nine o\'clock, Leo was writing notes, and his phone was ringing.', ['في التاسعة كان ليو يكتب ملاحظات وهاتفه يرن', 'في التاسعة أنهى ليو كتابة الملاحظات', 'كان ليو يتحدث في الهاتف في التاسعة', 'رنّ هاتف ليو بعد أن نام'], 0, 'was writing = كان يكتب، was ringing = كان يرن.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'They was listening to music at nine.', 'They were listening to music at nine.', 'مع they نستخدم were.'),
            X.writing('اكتب ثلاث جمل عمّا كنت تفعله أمس في أوقات مختلفة، مستخدماً was/were + الفعل + ing.', 10, ['was', 'were'], 'At eight o\'clock, I was doing my homework. At nine, I was drinking tea, and my brother was playing a game. We were not sleeping early.', 'استخدمنا was و were + الفعل + ing لوصف أحداث كانت جارية.'),
            X.speaking('انطق السؤال بسرعة طبيعية مع رفع النبرة في آخره:', 'What were you doing at nine o\'clock last night?', 'في السؤال ترتفع النبرة في النهاية، وتُربط were you.')
          ],
          homework: 'اكتب فقرة من خمس جمل تصف فيها مشهداً في بيتك البارحة (ماذا كان كل فرد يفعل؟) مستخدماً الماضي المستمر. ثم شاهد القصة الأولى في A2 عند 36:58:58.'
        }),

        L('سؤال القوة الخارقة: الماضي المستمر والماضي البسيط', 'The Superpower Question: Past Continuous vs. Past Simple', {
          story: { n: 2, t: 134801, titleEn: 'The Superpower Question', titleAr: 'سؤال القوة الخارقة', book: 'Indistractable', rule: 'Past Continuous vs. Past Simple' },
          objectives: [
            'التمييز بين الماضي المستمر (خلفية مستمرة) والماضي البسيط (حدث قصير مكتمل).',
            'استخدام while مع الماضي المستمر و when مع الماضي البسيط.',
            'سرد أحداث متتابعة بالماضي البسيط ووصف الخلفية بالماضي المستمر.',
            'طرح أسئلة عن الخلفية والحدث التالي بدقة.'
          ],
          sections: [
            S('الماضي المستمر أم الماضي البسيط؟', [
              'نستخدم الماضي المستمر (was/were + الفعل + ing) لوصف حدث كان جارياً في الماضي أو لرسم خلفية للموقف: Maya was studying. Her phone was lying on the desk. ونستخدم الماضي البسيط لحدث قصير اكتمل في الماضي: The phone buzzed. She picked it up.',
              'عندما يقطع حدث قصير حدثاً مستمراً، نستخدم الماضي المستمر مع while (بينما) والماضي البسيط مع when (عندما): While she was scrolling, a message appeared. She was studying when her phone buzzed. ويمكن أيضاً: When her phone buzzed, she was studying.',
              'إذا كانت الأحداث متتابعة (حدث ثم آخر) نستخدم الماضي البسيط فقط: She looked at the card and did not touch the phone. وللسؤال عن الخلفية: What were you doing when the phone rang? — I was studying. وللسؤال عمّا حدث بعدها: What did you do then?'
            ]),
            S('قصة قصيرة: سؤال القوة الخارقة', [
              'On Sunday afternoon, Maya was studying for her biology exam. Her phone was lying next to her book, and a video was playing on her laptop. Every two minutes, the phone buzzed, and she picked it up. While she was scrolling through videos, a message from her teacher appeared on the screen. It asked one question: "If you could do only one thing today, what would it be?" Maya stopped and read it again. She remembered her teacher\'s words: "When a distraction comes, ask your superpower question." Maya wrote the question on a card and put it on her desk. Two minutes later, her phone buzzed again. She looked at the card, and she did not touch the phone. The phone was still buzzing while she was finishing the last chapter. By nine o\'clock, she answered every question on the practice test correctly.',
              'في عصر يوم الأحد، كانت مايا تذاكر لامتحان الأحياء. كان هاتفها ملقىً بجوار كتابها، وكان فيديو يعمل على حاسوبها المحمول. كل دقيقتين كان الهاتف يطنّ، فتلتقطه. وبينما كانت تتصفح الفيديوهات، ظهرت على الشاشة رسالة من معلمتها. كانت تسأل سؤالاً واحداً: «لو استطعت أن تفعل شيئاً واحداً فقط اليوم، فماذا سيكون؟» توقفت مايا وأعادت قراءته. تذكرت كلمات معلمتها: «عندما يأتي شيء يشتت انتباهك، اسأل سؤال قوتك الخارقة». كتبت مايا السؤال على بطاقة ووضعتها على مكتبها. بعد دقيقتين، طنّ هاتفها مرة أخرى. نظرت إلى البطاقة ولم تلمس الهاتف. كان الهاتف لا يزال يطنّ بينما كانت تنهي الفصل الأخير. ومع حلول التاسعة، أجابت عن كل سؤال في الاختبار التجريبي إجابة صحيحة.',
              'لاحظ: was studying / was lying / was playing / was scrolling (خلفية مستمرة)، buzzed / picked / stopped / wrote / looked (أحداث قصيرة بالماضي البسيط)، While she was scrolling... appeared، When a distraction comes... ask.'
            ])
          ],
          examples: [
            E('Maya was studying when her phone buzzed.', 'كانت مايا تذاكر عندما رنّ هاتفها.', 'حدث مستمر قطعه حدث قصير'),
            E('While she was scrolling, a message appeared.', 'بينما كانت تتصفح، ظهرت رسالة.', 'while + ماضٍ مستمر + ماضٍ بسيط'),
            E('She picked up the phone and read the message.', 'رفعت الهاتف وقرأت الرسالة.', 'أحداث متتابعة بالماضي البسيط'),
            E('What were you doing when the teacher called?', 'ماذا كنت تفعل عندما اتصلت المعلمة؟', 'سؤال عن الخلفية'),
            E('What did you do then?', 'ماذا فعلت بعدها؟', 'سؤال عن الحدث القصير')
          ],
          pron: [
            P('scrolling', '/ˈskroʊlɪŋ/', 'سكرو-لينگ', 'النبر على الأول'),
            P('buzzing', '/ˈbʌzɪŋ/', 'بَز-ينگ', 'الصوت /z/ في المنتصف'),
            P('message', '/ˈmesɪdʒ/', 'مِسِج', 'النبر على الأول والنهاية /dʒ/'),
            P('distraction', '/dɪˈstrækʃən/', 'دِس-تراك-شِن', 'النبر على الثاني'),
            P('biology', '/baɪˈɑːlədʒi/', 'باي-أا-لَ-جي', 'النبر على المقطع الثاني')
          ],
          vocab: [
            V('distraction', 'تشتيت / إلهاء', 'اسم', '/dɪˈstrækʃən/', 'A phone can be a big distraction.', 'الهاتف قد يكون تشتيتاً كبيراً.'),
            V('scroll', 'يتصفح', 'فعل', '/skroʊl/', 'She was scrolling through videos.', 'كانت تتصفح الفيديوهات.'),
            V('buzz', 'يطنّ', 'فعل', '/bʌz/', 'The phone buzzed every two minutes.', 'كان الهاتف يطنّ كل دقيقتين.'),
            V('message', 'رسالة', 'اسم', '/ˈmesɪdʒ/', 'A message from her teacher appeared.', 'ظهرت رسالة من معلمتها.'),
            V('exam', 'امتحان', 'اسم', '/ɪɡˈzæm/', 'She was studying for her exam.', 'كانت تذاكر لامتحانها.'),
            V('screen', 'شاشة', 'اسم', '/skriːn/', 'The question appeared on the screen.', 'ظهر السؤال على الشاشة.'),
            V('chapter', 'فصل', 'اسم', '/ˈtʃæptər/', 'She was finishing the last chapter.', 'كانت تنهي الفصل الأخير.'),
            V('touch', 'يلمس', 'فعل', '/tʌtʃ/', 'She did not touch the phone.', 'لم تلمس الهاتف.')
          ],
          grammar: [
            G('الماضي المستمر والماضي البسيط', 'Past Continuous vs. Past Simple', [
              'الماضي المستمر = خلفية أو حدث كان جارياً: She was studying. While I was reading, the phone rang.',
              'الماضي البسيط = حدث قصير مكتمل أو أحداث متتابعة: She picked it up and read the message.',
              'while + الماضي المستمر، و when + الماضي البسيط غالباً: While she was scrolling, a message appeared. When the phone buzzed, she stopped. والسؤال: What were you doing when...? / What did you do then?'
            ], [
              E('I was walking home when it started to rain.', 'كنت أمشي إلى البيت عندما بدأ المطر.', 'خلفية + حدث قصير'),
              E('He opened the door and walked in.', 'فتح الباب ودخل.', 'حدثان متتابعان')
            ])
          ],
          mistakes: [
            M('While she was scrolling, a message was appearing.', 'While she was scrolling, a message appeared.', 'الحدث القصير الذي يقطع الخلفية يأتي بالماضي البسيط.'),
            M('When the phone buzzed, she was picking it up.', 'When the phone buzzed, she picked it up.', 'مع when الشرطية (عندما) نستخدم الماضي البسيط للحدث القصير.'),
            M('What did you doing when I called?', 'What were you doing when I called?', 'نسأل عن الحدث المستمر بـ were + ing.')
          ],
          dialogues: [
            DLG('مايا ومعلمتها', 'في اليوم التالي، في حصة الأحياء.', [
              ['المعلمة', 'Maya, you look happy today. What happened?', 'مايا، تبدين سعيدة اليوم. ماذا حدث؟'],
              ['مايا', 'Yesterday, I was scrolling through videos when your message appeared.', 'بالأمس كنت أتصفح الفيديوهات عندما ظهرت رسالتك.'],
              ['المعلمة', 'And what did you do then?', 'وماذا فعلت بعدها؟'],
              ['مايا', 'I read your superpower question, and I stopped watching videos.', 'قرأت سؤال قوتك الخارقة وتوقفت عن مشاهدة الفيديوهات.'],
              ['المعلمة', 'Did you study well after that?', 'هل ذاكرت جيداً بعد ذلك؟'],
              ['مايا', 'Yes! My phone was still buzzing, but I was finishing the last chapter.', 'نعم! كان هاتفي لا يزال يطنّ، لكنني كنت أنهي الفصل الأخير.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: I ____ dinner when the lights went out.', ['cooked', 'was cooking', 'were cooking', 'am cooking'], 1, 'حدث مستمر قطعه حدث قصير: I was cooking when the lights went out.'),
            X.mcq('vocabulary', 'ما معنى «distraction»؟', ['تشتيت / إلهاء', 'تركيز', 'مكافأة', 'رسالة'], 0, 'distraction = شيء يشوّش انتباهك.'),
            X.fill('grammar', 'أكمل بفعل الكينونة الصحيح (was / were):', 'While I ____ walking home, it started to rain.', 'was', 'I + was + الفعل + ing للخلفية المستمرة.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['She', 'was', 'studying', 'when', 'the', 'phone', 'buzzed.'], 'جملة الخلفية + when + الحدث القصير بالماضي البسيط.'),
            X.translate('ترجم إلى الإنجليزية: «بينما كنت أقرأ، رنّ الهاتف.»', 'While I was reading, the phone rang.', 'While + الماضي المستمر، ثم الماضي البسيط للحدث القصير.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'While Maya was scrolling through videos, a message from her teacher appeared.', ['بينما كانت مايا تتصفح الفيديوهات ظهرت رسالة من معلمتها', 'كتبت مايا رسالة لمعلمتها أثناء مشاهدة الفيديو', 'كانت مايا تذاكر عندما اتصلت معلمتها', 'توقفت مايا عن الفيديوهات ثم رنّ هاتفها'], 0, 'was scrolling = كانت تتصفح، appeared = ظهرت (حدث قصير).'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'When she was seeing the message, she stopped studying.', 'When she saw the message, she stopped studying.', 'مع when (عندما) نستخدم الماضي البسيط للحدث القصير.'),
            X.writing('اكتب ثلاث جمل عن حدث وقع أمس: جملة للخلفية بالماضي المستمر وجملتان لأحداث قصيرة.', 12, ['while', 'when'], 'While I was walking home, it started to rain. I ran to a shop and called my father. When he arrived, I was waiting near the door.', 'استخدمنا while مع الماضي المستمر و when مع الماضي البسيط.'),
            X.speaking('انطق الجملة موضحاً النبر على الفعل المستمر:', 'While she was scrolling through videos, her phone buzzed, and she looked at the screen.', 'أبرز مقطع النبر في scrolling و buzzed و screen.')
          ],
          homework: 'اكتب حكاية قصيرة من خمس جمل عن وقت قررت فيه ترك شيء يشتت انتباهك، مستخدماً الماضي المستمر والماضي البسيط. ثم شاهد القصة الثانية في A2 عند 37:26:41.'
        }),

        L('أخطاؤه أولاً: used to', 'His Own Mistakes First: used to', {
          story: { n: 3, t: 136383, titleEn: 'His Own Mistakes First', titleAr: 'أخطاؤه أولاً', book: 'How to Win Friends and Influence People', rule: 'used to' },
          objectives: [
            'استخدام used to + المصدر للتعبير عن عادة أو حالة في الماضي انتهت.',
            'صياغة النفي didn\'t use to والسؤال Did you use to...? بشكل صحيح.',
            'التمييز بين used to للماضي و be used to + ing للعادة الحالية.',
            'الكتابة عن تغيّر حياتك بين الماضي والحاضر.'
          ],
          sections: [
            S('used to: عادة أو حالة استمرت في الماضي', [
              'نستخدم used to + المصدر للتعبير عن عادة كان الشخص يكررها في الماضي ثم توقف عنها، أو عن حالة كانت موجودة في الماضي وانتهت: He used to argue with everyone. She used to live in Cairo. There used to be a small shop here.',
              'في النفي نقول didn\'t use to + المصدر (بلا d في use): He didn\'t use to have many friends. وفي السؤال: Did you use to play football? — Yes, I did. / No, I didn\'t. ونستخدم use بلا d مع did.',
              'لا نقول used to + ing: (خطأ) He used to playing. الصحيح used to play. ولا نضيف s مع he/she: He used to walk. وللمقارنة مع الحاضر نستخدم but now: I used to live in a village, but now I live in the city.',
              'لاحظ الفرق: used to + مصدر = عادة في الماضي (I used to drink tea). أما be used to + ing = معتاد على شيء الآن (I am used to drinking tea in the morning).'
            ]),
            S('قصة قصيرة: أخطاؤه أولاً', [
              'When Ali was young, he used to argue with everyone. He used to think that he was always right, and he used to tell people when they were wrong. People used to get angry with him, and he did not use to have many friends. One afternoon, he was walking in the park with his little dog. The dog used to run without a leash. A policeman stopped him and said, "Your dog must be on a leash." Ali used to argue with policemen, but this time he remembered his father\'s advice: remember your own mistakes first. "You are right, officer," Ali said. "I forgot the leash, and that is my mistake." The policeman smiled and did not write a ticket. From that day, Ali began to admit his mistakes first, and he started to make new friends.',
              'عندما كان علي صغيراً، كان يجادل الجميع. كان يظن أنه على حق دائماً، وكان يخبر الناس عندما يكونون مخطئين. كان الناس يغضبون منه، ولم يكن لديه أصدقاء كثيرون. في عصر يوم من الأيام، كان يمشي في الحديقة العامة مع كلبه الصغير. كان الكلب يركض دائماً بلا مقود. أوقفه شرطي وقال: «يجب أن يكون كلبك بمقود». كان علي يجادل رجال الشرطة، لكنه هذه المرة تذكر نصيحة والده: اذكر أخطاءك أنت أولاً. قال علي: «أنت على حق يا سيدي الضابط. لقد نسيت المقود، وهذا خطؤي». ابتسم الشرطي ولم يكتب مخالفة. ومنذ ذلك اليوم، بدأ علي يعترف بأخطائه أولاً، وبدأ يكوّن صداقات جديدة.',
              'لاحظ: used to argue / used to think / used to get / used to run (عادة ماضية)، did not use to have (نفي بلا d)، Ali used to argue... but this time he remembered.'
            ])
          ],
          examples: [
            E('He used to argue with everyone.', 'كان يجادل الجميع.', 'عادة ماضية توقفت'),
            E('He didn\'t use to have many friends.', 'لم يكن لديه أصدقاء كثيرون.', 'النفي: didn\'t use to + مصدر'),
            E('Did you use to play football?', 'هل كنت تلعب كرة القدم؟', 'السؤال: Did + use to'),
            E('There used to be a small shop here.', 'كان يوجد متجر صغير هنا.', 'حالة في الماضي'),
            E('She used to live in Cairo.', 'كانت تعيش في القاهرة.', 'حالة ماضية انتهت')
          ],
          pron: [
            P('argue', '/ˈɑːrɡjuː/', 'آر-گيو', 'النبر على الأول'),
            P('policeman', '/pəˈliːsmən/', 'پَ-ليس-مَن', 'النبر على الثاني'),
            P('leash', '/liːʃ/', 'ليش', 'الحركة /iː/ ثم /ʃ/'),
            P('mistake', '/mɪˈsteɪk/', 'مِس-تيك', 'النبر على الثاني'),
            P('advice', '/ədˈvaɪs/', 'أَد-ڤايس', 'النبر على الثاني')
          ],
          vocab: [
            V('argue', 'يجادل', 'فعل', '/ˈɑːrɡjuː/', 'He used to argue with everyone.', 'كان يجادل الجميع.'),
            V('habit', 'عادة', 'اسم', '/ˈhæbɪt/', 'Reading before bed is a good habit.', 'القراءة قبل النوم عادة جيدة.'),
            V('leash', 'مقود', 'اسم', '/liːʃ/', 'The dog must be on a leash.', 'يجب أن يكون الكلب بمقود.'),
            V('policeman', 'شرطي', 'اسم', '/pəˈliːsmən/', 'The policeman smiled at Ali.', 'ابتسم الشرطي لعلي.'),
            V('ticket', 'مخالفة', 'اسم', '/ˈtɪkɪt/', 'He did not write a ticket.', 'لم يكتب مخالفة.'),
            V('advice', 'نصيحة', 'اسم', '/ədˈvaɪs/', 'Ali remembered his father\'s advice.', 'تذكر علي نصيحة والده.'),
            V('admit', 'يعترف', 'فعل', '/ədˈmɪt/', 'It is brave to admit a mistake.', 'من الشجاعة الاعتراف بالخطأ.'),
            V('park', 'حديقة عامة', 'اسم', '/pɑːrk/', 'They were walking in the park.', 'كانا يمشيان في الحديقة العامة.')
          ],
          grammar: [
            G('used to', 'used to', [
              'التكوين: used to + مصدر: He used to argue. She used to live in Cairo. (لا تأخذ s مع he/she، ولا نضيف ing للفعل).',
              'الاستخدام: عادة مكررة في الماضي توقفت، أو حالة في الماضي انتهت. وللمقارنة مع الحاضر: but now...',
              'النفي: didn\'t use to + مصدر: He didn\'t use to have many friends. السؤال: Did you use to...? — Yes, I did. / No, I didn\'t. ولا نقول didn\'t used to.'
            ], [
              E('I used to play football every Friday.', 'كنت ألعب كرة القدم كل جمعة.', 'عادة ماضية'),
              E('Did she use to wear glasses?', 'هل كانت ترتدي نظارة؟', 'سؤال بـ use to')
            ])
          ],
          mistakes: [
            M('He use to live in Cairo.', 'He used to live in Cairo.', 'في الإثبات نستخدم used to.'),
            M('She didn\'t used to like coffee.', 'She didn\'t use to like coffee.', 'بعد didn\'t نستخدم use بلا d.'),
            M('Did you used to play tennis?', 'Did you use to play tennis?', 'بعد Did نستخدم use بلا d.'),
            M('He used to playing football.', 'He used to play football.', 'بعد used to يأتي الفعل في المصدر بلا ing.')
          ],
          dialogues: [
            DLG('علي وصديقه في الحديقة', 'بعد قصة الشرطي والكلب.', [
              ['الصديق', 'Ali, did you use to argue with everyone at school?', 'علي، هل كنت تجادل الجميع في المدرسة؟'],
              ['علي', 'Yes, I did. I used to think I was always right.', 'نعم. كنت أظن أنني على حق دائماً.'],
              ['الصديق', 'And what happened in the park yesterday?', 'وماذا حدث في الحديقة بالأمس؟'],
              ['علي', 'A policeman stopped me because my dog was not on a leash.', 'أوقفني شرطي لأن كلبي لم يكن بمقود.'],
              ['الصديق', 'Did you use to argue with policemen?', 'هل كنت تجادل رجال الشرطة؟'],
              ['علي', 'I used to, but this time I admitted my mistake first.', 'كنت أفعل، لكنني هذه المرة اعترفت بخطئي أولاً.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: My father ____ to work in a bank, but now he is a teacher.', ['uses', 'used', 'use', 'using'], 1, 'عادة في الماضي: used to + مصدر.'),
            X.mcq('vocabulary', 'ما معنى «admit»؟', ['يعترف', 'ينكر', 'يجادل', 'ينسى'], 0, 'admit = يعترف بالخطأ أو بالحقيقة.'),
            X.fill('grammar', 'أكمل بالنفي الصحيح (didn\'t / did not):', 'I ____ use to like coffee, but now I love it.', 'didn\'t', 'بعد didn\'t نستخدم use بلا d.', ['did not']),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['He', 'used', 'to', 'think', 'he', 'was', 'always', 'right.'], 'used to + مصدر + rest of sentence.'),
            X.translate('ترجم إلى الإنجليزية: «كانت تعيش في القاهرة قبل عشر سنوات.»', 'She used to live in Cairo ten years ago.', 'used to + مصدر للتعبير عن حالة في الماضي انتهت.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'People used to get angry with him, but now he has many friends.', ['كان الناس يغضبون منه، لكن لديه الآن أصدقاء كثيرون', 'كان لديه أصدقاء كثيرون ثم غضبوا منه', 'لم يكن للناس أي رأي فيه', 'كان الناس يساعدونه دائماً'], 0, 'used to get angry = كانوا يغضبون منه في الماضي.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'She didn\'t used to like tea.', 'She didn\'t use to like tea.', 'بعد didn\'t نستخدم use بلا d.'),
            X.writing('اكتب ثلاث جمل عمّا كنت تفعله في طفولتك وما لم تكن تفعله، مستخدماً used to و didn\'t use to.', 12, ['used', 'use'], 'I used to play football in the street every day. I didn\'t use to like vegetables, and I used to watch cartoons on Fridays.', 'used to للإثبات و didn\'t use to للنفي.'),
            X.speaking('انطق الجملة مع ربط used to بالفعل التالي:', 'He didn\'t use to have many friends, but now he has a lot.', 'تُنطق used to غالباً /ˈjuːstə/ سريعة ومتصلة، وuse to /ˈjuːstə/ أيضاً.')
          ],
          homework: 'اكتب فقرة من خمس جمل تقارن فيها بين حياتك قبل خمس سنوات والآن باستخدام used to. ثم شاهد القصة الثالثة في A2 عند 37:53:03.'
        }),

        L('القلب الهادئ: المضارع التام للتجربة', 'The Calm Heart: Present Perfect (Experience)', {
          story: { n: 4, t: 139093, titleEn: 'The Calm Heart', titleAr: 'القلب الهادئ', book: 'The Obstacle Is the Way', rule: 'Present Perfect (Experience)' },
          objectives: [
            'تكوين المضارع التام have/has + التصريف الثالث للتحدث عن تجارب الحياة.',
            'استخدام ever في السؤال و never في النفي مع المضارع التام.',
            'التمييز بين المضارع التام (خبرة دون وقت محدد) والماضي البسيط (وقت محدد).',
            'التمييز بين have been to (زرت وعدت) و have gone to (ذهبت وما زلت هناك).',
            'كتابة فقرة عن تجارب شخصية باستخدام المضارع التام.'
          ],
          sections: [
            S('المضارع التام للتجربة: ماذا عشتَ حتى الآن؟', [
              'يتكوّن المضارع التام من have/has + التصريف الثالث للفعل (past participle): I have visited. She has worked. نستخدم has مع he/she/it، و have مع I/you/we/they.',
              'نستخدمه للتحدث عن تجربة حدثت في الماضي ولا نذكر متى حدثت بالضبط، لأن المهم هو الخبرة نفسها: She has faced many difficult days. والتجربة وُلدت في الماضي وما زال أثرها حاضراً في شخصيتنا الآن.',
              'التصريف الثالث: الأفعال المنتظمة تأخذ ed (visit → visited)، والشاذة لها شكل خاص: see → seen، be → been، do → done، eat → eaten، write → written، lose → lost، feel → felt. وللتجربة نستخدم ever في السؤال و never في النفي: Have you ever felt fear? — Yes, I have. / No, I haven\'t. I have never let fear decide for me.',
              'تنبيه: لا نستخدم المضارع التام مع زمن ماضٍ محدد: (خطأ) I have seen him yesterday. الصحيح: I saw him yesterday. وللمقارنة بين been to (زرت وعدت) و gone to (ذهبت وما زلت هناك): I have been to London. She has gone to the hospital.'
            ]),
            S('قصة قصيرة: القلب الهادئ', [
              'Lina has always wanted to be a nurse. She has faced many difficult days, but she has never lost her calm heart. She has worked in a busy hospital, and she has already seen many emergencies. She has learned to breathe slowly when she feels afraid. "Have you ever felt fear?" a young student asked her one day. "Yes, I have," Lina said. "I have felt afraid many times. But I have never let fear decide for me." She has helped hundreds of patients, and she has never refused a hard case. People say she has a gift. Lina smiles and says: "A calm heart is not a heart without fear. It is a heart that has practiced peace."',
              'لطالما أرادت لينا أن تصبح ممرضة. لقد واجهت أياماً صعبة كثيرة، لكنها لم تفقد قلبها الهادئ أبداً. عملت في مستشفى مزدحم، وقد رأت بالفعل حالات طوارئ كثيرة. تعلمت أن تتنفس ببطء عندما تشعر بالخوف. في يوم من الأيام سألها طالب شاب: «هل شعرت بالخوف يوماً؟» قالت لينا: «نعم، شعرت. لقد شعرت بالخوف مرات كثيرة. لكنني لم أدع الخوف يقرر عني أبداً». لقد ساعدت مئات المرضى، ولم ترفض حالة صعبة قط. يقول الناس إن لديها موهبة. تبتسم لينا وتقول: «القلب الهادئ ليس قلباً بلا خوف، بل قلباً تدرّب على السلام».',
              'لاحظ: has always wanted / has faced / has never lost / has worked / has already seen / Have you ever felt...? / I have felt... / I have never let... — المضارع التام للتجربة.'
            ])
          ],
          examples: [
            E('She has never lost her calm heart.', 'لم تفقد قلبها الهادئ أبداً.', 'never + المضارع التام'),
            E('Have you ever felt afraid? — Yes, I have.', 'هل شعرت بالخوف يوماً؟ — نعم، شعرت.', 'سؤال التجربة والإجابة القصيرة'),
            E('He has helped hundreds of patients.', 'لقد ساعد مئات المرضى.', 'has + التصريف الثالث'),
            E('I have been to London twice.', 'زرت لندن مرتين.', 'been to = ذهبت وعدت'),
            E('She has gone to the hospital.', 'ذهبت إلى المستشفى (وما زالت هناك).', 'gone to = ذهبت وما زالت هناك')
          ],
          pron: [
            P('calm', '/kɑːm/', 'كام', 'الـ l صامتة'),
            P('heart', '/hɑːrt/', 'هارت', 'الـ r واضحة في النطق الأمريكي'),
            P('nurse', '/nɜːrs/', 'نيرس', 'الحركة /ɜːr/ طويلة'),
            P('fear', '/fɪr/', 'فير', 'النطق /fɪr/ وليس /fiːr/'),
            P('breathe', '/briːð/', 'بريذ', 'th هنا مجهورة /ð/')
          ],
          vocab: [
            V('calm', 'هادئ', 'صفة', '/kɑːm/', 'She has a calm heart.', 'لديها قلب هادئ.'),
            V('heart', 'قلب', 'اسم', '/hɑːrt/', 'He has a kind heart.', 'لديه قلب طيب.'),
            V('nurse', 'ممرضة / ممرض', 'اسم', '/nɜːrs/', 'Lina has worked as a nurse.', 'عملت لينا ممرضة.'),
            V('patient', 'مريض', 'اسم', '/ˈpeɪʃnt/', 'She has helped hundreds of patients.', 'ساعدت مئات المرضى.'),
            V('fear', 'خوف', 'اسم', '/fɪr/', 'She has never let fear decide for her.', 'لم تدع الخوف يقرر عنها أبداً.'),
            V('emergency', 'حالة طوارئ', 'اسم', '/ɪˈmɜːrdʒənsi/', 'She has seen many emergencies.', 'رأت حالات طوارئ كثيرة.'),
            V('breathe', 'يتنفس', 'فعل', '/briːð/', 'Breathe slowly when you feel afraid.', 'تنفس ببطء عندما تشعر بالخوف.'),
            V('experience', 'تجربة / خبرة', 'اسم', '/ɪkˈspɪriəns/', 'Work experience is important.', 'الخبرة العملية مهمة.')
          ],
          grammar: [
            G('المضارع التام للتجربة', 'Present Perfect (Experience)', [
              'التكوين: have/has + التصريف الثالث (past participle): I have visited، She has worked، They have seen.',
              'الاستخدام: تجربة في الحياة حتى الآن دون ذكر وقت محدد: Have you ever felt fear? — Yes, I have. / No, I haven\'t. She has never lost her calm.',
              'ever في السؤال، never في النفي. ولا نستخدمه مع زمن ماضٍ محدد: (خطأ) I have seen him yesterday → I saw him yesterday. وللتجربة عن الأماكن: have been to = زرت وعدت، have gone to = ذهبت وما زلت هناك.'
            ], [
              E('Have you ever tried sushi?', 'هل جربت السوشي يوماً؟', 'سؤال عن تجربة'),
              E('She has never refused a hard case.', 'لم ترفض حالة صعبة قط.', 'never مع المضارع التام')
            ])
          ],
          mistakes: [
            M('I have seen him yesterday.', 'I saw him yesterday.', 'مع الزمن المحدد الماضي نستخدم الماضي البسيط.'),
            M('She has never lose her calm.', 'She has never lost her calm.', 'بعد have/has نستخدم التصريف الثالث lost.'),
            M('Have you ever went to London?', 'Have you ever been to London?', 'نسأل عن التجربة بـ been to لا went.'),
            M('I have visited Cairo in 2019.', 'I visited Cairo in 2019.', 'مع التاريخ المحدد نستخدم الماضي البسيط.')
          ],
          dialogues: [
            DLG('الطالبة ولينا', 'في المستشفى، بعد سؤال الطالبة عن الخوف.', [
              ['الطالبة', 'Have you ever felt afraid at work?', 'هل شعرت بالخوف أثناء العمل يوماً؟'],
              ['لينا', 'Yes, I have. I have felt afraid many times.', 'نعم. لقد شعرت بالخوف مرات كثيرة.'],
              ['الطالبة', 'And have you ever refused a difficult case?', 'وهل رفضت حالة صعبة يوماً؟'],
              ['لينا', 'No, I haven\'t. I have never refused one.', 'لا. لم أرفض حالة قط.'],
              ['الطالبة', 'How have you stayed so calm?', 'كيف بقيتِ بهذا الهدوء؟'],
              ['لينا', 'I have learned to breathe slowly, and I have never let fear decide for me.', 'تعلمت أن أتنفس ببطء، ولم أدع الخوف يقرر عني أبداً.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: Have you ever ____ a difficult exam?', ['pass', 'passed', 'passing', 'to pass'], 1, 'بعد have في المضارع التام نستخدم التصريف الثالث passed.'),
            X.mcq('vocabulary', 'ما معنى «calm»؟', ['هادئ', 'غاضب', 'خائف', 'متعب'], 0, 'calm = هادئ ومطمئن.'),
            X.fill('grammar', 'أكمل بالتصريف الثالث للفعل (lose):', 'She has never ____ her calm heart.', 'lost', 'lose → lost التصريف الثالث.'),
            X.order('رتّب الكلمات لتكوين سؤال صحيح:', ['Have', 'you', 'ever', 'helped', 'a', 'stranger?'], 'سؤال التجربة: Have + فاعل + ever + التصريف الثالث...؟'),
            X.translate('ترجم إلى الإنجليزية: «هل سبق أن زرتَ القاهرة؟»', 'Have you ever been to Cairo?', 'سؤال التجربة: Have you ever + been to + مكان.', ['Have you ever visited Cairo?']),
            X.listen('استمع وحدد المعنى الصحيح:', 'Lina has worked in a hospital, and she has never refused a hard case.', ['عملت لينا في مستشفى ولم ترفض حالة صعبة قط', 'عملت لينا في مستشفى ورفضت حالة صعبة', 'لم تعمل لينا في مستشفى قط', 'ستعمل لينا في مستشفى قريباً'], 0, 'has worked = عملت (خبرة)، has never refused = لم ترفض أبداً.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'I have seen that film last week.', 'I saw that film last week.', 'مع الزمن المحدد (last week) نستخدم الماضي البسيط.'),
            X.writing('اكتب ثلاث جمل عن تجارب في حياتك مستخدماً المضارع التام مع ever أو never.', 10, ['have', 'ever', 'never'], 'I have visited three countries, and I have never climbed a mountain. Have you ever tried Japanese food?', 'have/has + التصريف الثالث للتجربة، و never للنفي و ever للسؤال.'),
            X.speaking('انطق الجملة بنبرة الخبرة مع إبراز never:', 'Have you ever felt afraid? Yes, I have, but I have never let fear decide for me.', 'ارفع النبرة في نهاية السؤال، وأبرز never لإظهار النفي.')
          ],
          homework: 'اكتب خمس جمل عن تجاربك (أماكن زرتها، أطعمة جربتها، مهارات تعلمتها) مستخدماً have/has + التصريف الثالث و ever/never. ثم شاهد القصة الرابعة في A2 عند 38:38:13.'
        }),

        L('«أم»: المضارع التام مع just / already / yet', 'Um: Present Perfect with just / already / yet', {
          story: { n: 5, t: 140636, titleEn: 'Um', titleAr: '«أم»', book: 'Radical Candor', rule: 'Present Perfect (just / already / yet)' },
          objectives: [
            'استخدام just للحدث الذي وقع قبل لحظات مع المضارع التام.',
            'استخدام already للحدث الذي وقع بالفعل أو قبل المتوقع.',
            'استخدام yet في النفي والسؤال بمعنى «حتى الآن» في نهاية الجملة.',
            'وضع just/already بين have/has والفعل و yet في نهاية الجملة.',
            'سرد أحداث صباحك مستخدماً just و already و yet.'
          ],
          sections: [
            S('just / already / yet: الآن، سابقاً، وحتى الآن', [
              'نستخدم just مع المضارع التام للحدث الذي وقع قبل لحظات: Sara has just joined the team. وتأتي بين have/has والتصريف الثالث: has just finished.',
              'ونستخدم already للحدث الذي وقع بالفعل أو قبل المتوقع، غالباً في الإثبات: Her team has already counted the "um"s. ومكانها أيضاً بين have/has والتصريف الثالث.',
              'ونستخدم yet في النفي والسؤال بمعنى «حتى الآن»، وتأتي في نهاية الجملة: Nobody has told her yet. Have you finished yet? — No, not yet. ولا تستخدم yet في الإثبات: (خطأ) I have finished yet.'
            ]),
            S('قصة قصيرة: «أم»', [
              'It is Monday morning, and a team is meeting in a small office. Their manager, Kim, has a problem. In every speech, she says "um" forty or fifty times. Her team has already counted the "um"s with a small counter, but nobody has told her yet. They are afraid of her reaction. Today, a new employee named Sara has just joined the team. She has already heard the manager say "um" four times in three minutes. Sara decides to be honest and kind. When Kim finishes her speech, Sara raises her hand. "You haven\'t finished your coffee yet," she says with a smile, "and you have already said \'um\' twelve times." Kim is surprised, but then she laughs. "Nobody has told me that yet," she says. "I have just learned something important." From that day, Kim asks her team for honest feedback, and the "um"s get fewer every week.',
              'إنه صباح الاثنين، وفريق يجتمع في مكتب صغير. لدى مديرتهم كيم مشكلة: في كل خطاب تقول «أم» أربعين أو خمسين مرة. لقد أحصى فريقها كلمات «أم» بالفعل بعدّاد صغير، لكن أحداً لم يخبرها بعد. إنهم يخافون ردّ فعلها. اليوم انضمّت موظفة جديدة تُدعى سارة إلى الفريق. لقد سمعت المديرة تقول «أم» أربع مرات خلال ثلاث دقائق. تقرر سارة أن تكون صادقة ولطيفة. عندما تنهي كيم خطابها، ترفع سارة يدها. تقول بابتسامة: «لم تنتهِ من قهوتك بعد، وقد قلتِ «أم» اثنتي عشرة مرة بالفعل». تتفاجأ كيم ثم تضحك. تقول: «لم يخبرني أحد بذلك بعد. لقد تعلمت للتو شيئاً مهماً». ومنذ ذلك اليوم، تطلب كيم من فريقها ملاحظات صادقة، وتقلّ كلمات «أم» كل أسبوع.',
              'لاحظ: has already counted (already بين has والفعل)، nobody has told her yet (yet في نهاية النفي)، has just joined (just بين has والفعل)، haven\'t finished... yet، Have you...?'
            ])
          ],
          examples: [
            E('Sara has just joined the team.', 'انضمّت سارة إلى الفريق للتو.', 'just بين has والفعل'),
            E('Her team has already counted the "um"s.', 'فريقها أحصى كلمات «أم» بالفعل.', 'already في الإثبات'),
            E('Nobody has told her yet.', 'لم يخبرها أحد بعد.', 'yet في نهاية النفي'),
            E('Have you finished the report yet?', 'هل أنهيت التقرير بعد؟', 'yet في السؤال'),
            E('I haven\'t had lunch yet.', 'لم أتناول الغداء بعد.', 'haven\'t + yet')
          ],
          pron: [
            P('already', '/ɔːlˈredi/', 'أول-رِدي', 'النبر على المقطع الثاني'),
            P('employee', '/ɪmˈplɔɪiː/', 'إم-پلوي-إي', 'النبر على المقطع الثاني'),
            P('honest', '/ˈɑːnɪst/', 'أا-نِست', 'الـ h صامتة'),
            P('feedback', '/ˈfiːdbæk/', 'فيد-باك', 'النبر على الأول'),
            P('surprised', '/sərˈpraɪzd/', 'سَر-پرايزد', 'النبر على الثاني')
          ],
          vocab: [
            V('manager', 'مدير / مديرة', 'اسم', '/ˈmænɪdʒər/', 'The manager has a small problem.', 'لدى المديرة مشكلة صغيرة.'),
            V('employee', 'موظف', 'اسم', '/ɪmˈplɔɪiː/', 'Sara is a new employee.', 'سارة موظفة جديدة.'),
            V('honest', 'صادق', 'صفة', '/ˈɑːnɪst/', 'Sara is honest and kind.', 'سارة صادقة ولطيفة.'),
            V('feedback', 'ملاحظات / نقد بنّاء', 'اسم', '/ˈfiːdbæk/', 'Kim asks for honest feedback.', 'تطلب كيم ملاحظات صادقة.'),
            V('just', 'للتو', 'ظرف', '/dʒʌst/', 'Sara has just joined the team.', 'انضمّت سارة للتو إلى الفريق.'),
            V('already', 'بالفعل', 'ظرف', '/ɔːlˈredi/', 'They have already counted the "um"s.', 'أحصوا كلمات «أم» بالفعل.'),
            V('yet', 'بعد / حتى الآن', 'ظرف', '/jet/', 'Nobody has told her yet.', 'لم يخبرها أحد بعد.'),
            V('surprised', 'متفاجئ', 'صفة', '/sərˈpraɪzd/', 'Kim is surprised, then she laughs.', 'تتفاجأ كيم ثم تضحك.')
          ],
          grammar: [
            G('just / already / yet', 'just / already / yet with Present Perfect', [
              'just = قبل لحظات (منذ قليل): She has just joined. already = بالفعل: She has already heard it. وكلتاهما تأتيان بين have/has والفعل: has just joined، has already counted.',
              'yet = حتى الآن، وتأتي في نهاية النفي والسؤال: She hasn\'t told him yet. Have you finished yet? — No, not yet.',
              'ولا نستخدم yet في الإثبات: (خطأ) I have finished yet → I have already finished. ولا نستخدم already في النفي: (خطأ) I haven\'t finished already.'
            ], [
              E('I have just finished my homework.', 'أنهيت واجبي للتو.', 'just بين have والفعل'),
              E('She hasn\'t called me yet.', 'لم تتصل بي بعد.', 'yet في نهاية النفي')
            ])
          ],
          mistakes: [
            M('I have finished already yet.', 'I have already finished.', 'already للإثبات ولا تجتمع مع yet.'),
            M('She has just arrived yet.', 'She has just arrived.', 'just للإثبات ولا تجتمع مع yet.'),
            M('I haven\'t finished already.', 'I haven\'t finished yet.', 'في النفي نستخدم yet في نهاية الجملة.'),
            M('Have you already finished yet?', 'Have you finished yet?', 'لا نجمع already و yet في السؤال نفسه.')
          ],
          dialogues: [
            DLG('كيم وسارة بعد الاجتماع', 'في المكتب، بعد أن رفعت سارة يدها.', [
              ['كيم', 'Sara, have you just joined our team?', 'سارة، هل انضممتِ للتو إلى فريقنا؟'],
              ['سارة', 'Yes, I have. And I have already learned something about our meetings!', 'نعم. وقد تعلمت بالفعل شيئاً عن اجتماعاتنا!'],
              ['كيم', 'You have just told me about my "um"s. Has anyone else noticed them?', 'لقد أخبرتني للتو عن كلمات «أم» التي أقولها. هل لاحظها أحد آخر؟'],
              ['سارة', 'The team has already counted them, but nobody has told you yet.', 'لقد أحصاها الفريق بالفعل، لكن أحداً لم يخبرك بعد.'],
              ['كيم', 'Why hasn\'t anyone told me yet?', 'لماذا لم يخبرني أحد بعد؟'],
              ['سارة', 'Maybe they haven\'t found the right moment yet. Now you have just heard it from me!', 'ربما لم يجدوا اللحظة المناسبة بعد. الآن سمعتِها للتو مني!']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: Don\'t worry. I ____ already finished the report.', ['have', 'has', 'am', 'did'], 0, 'مع I نستخدم have، و already تأتي بين have والفعل.'),
            X.mcq('vocabulary', 'ما معنى «honest»؟', ['صادق', 'غاضب', 'خجول', 'مشغول'], 0, 'honest = صادق، والـ h فيها صامتة.'),
            X.fill('grammar', 'أكمل بالأداة المناسبة (just / already / yet):', 'I haven\'t told my manager the news ____.', 'yet', 'في النفي نضع yet في نهاية الجملة.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['They', 'have', 'already', 'finished', 'their', 'homework.'], 'already بين have والتصريف الثالث.'),
            X.translate('ترجم إلى الإنجليزية: «لقد أنهيت واجبي للتو.»', 'I have just finished my homework.', 'just بين have والتصريف الثالث.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Sara has just joined the team, and she hasn\'t met the manager yet.', ['انضمّت سارة للتو إلى الفريق ولم تقابل المديرة بعد', 'انضمّت سارة للفريق منذ زمن وقابلت المديرة بالفعل', 'لم تنضم سارة إلى الفريق ولن تقابل المديرة', 'قابلت سارة المديرة للتو وتركت الفريق'], 0, 'has just joined = انضمّت للتو، hasn\'t met... yet = لم تقابل بعد.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'I have already not finished my lunch.', 'I haven\'t finished my lunch yet.', 'النفي: haven\'t + التصريف الثالث + yet في النهاية.', ['I have not finished my lunch yet.']),
            X.writing('اكتب ثلاث جمل عن يومك مستخدماً just و already و yet.', 12, ['just', 'already', 'yet'], 'I have just finished my breakfast, and I have already checked my messages. I haven\'t started my homework yet.', 'just و already بين have والفعل، و yet في نهاية النفي.'),
            X.speaking('انطق الجملة مع إبراز just و yet:', 'Kim has just learned something important, and she hasn\'t forgotten it yet.', 'just تُنطق سريعة قبل الفعل، و yet واضحة في نهاية الجملة.')
          ],
          homework: 'اكتب فقرة من خمس جمل عن صباح اليوم: ماذا فعلت للتو؟ وماذا فعلت بالفعل؟ وما الذي لم تفعله بعد؟ مستخدماً just و already و yet. ثم شاهد القصة الخامسة في A2 عند 39:03:56.'
        })
      ]
    },
    /* ================= a2-t2: الدورة الثانية — القصص 6–10 ================= */
    {
      id: 'a2-t2', slug: 'a2-cycle-2-tenses-plans-rules', icon: 'chat', color: '#2563EB',
      ar: 'الدورة الثانية: الأزمنة والخطط والقواعد', en: 'Cycle 2: Tenses, Plans & Rules',
      desc: 'القصص 6–10 من الفيديو: مكتب غرفة الألعاب، لماذا لم تخبرني؟، 100 دولار، خطة الغضب، هاتف المكتب — مع المضارع التام مقابل الماضي البسيط، for/since، will مقابل going to، الجملة الشرطية الأولى، و must/mustn\'t.',
      lessons: [
        L('مكتب غرفة الألعاب: المضارع التام مقابل الماضي البسيط', 'The Playroom Office: Present Perfect vs. Past Simple', {
          story: { n: 6, t: 142311, titleEn: 'The Playroom Office', titleAr: 'مكتب غرفة الألعاب', book: '$100M Offers', rule: 'Present Perfect vs. Past Simple' },
          objectives: [
            'التمييز بين المضارع التام (نتيجة أو تجربة مستمرة حتى الآن) والماضي البسيط (حدث مكتمل في زمن محدد).',
            'التعرف على الكلمات الدالة: ago / yesterday / last week للماضي البسيط، و just / already / ever / never / yet / so far للمضارع التام.',
            'استخدام الزمنين معاً في سرد تطور مشروع من البداية إلى الحاضر.',
            'تجنب الجمع الخاطئ بين المضارع التام وزمن ماضٍ محدد.'
          ],
          sections: [
            S('المضارع التام أم الماضي البسيط؟', [
              'نستخدم الماضي البسيط لحدث بدأ وانتهى في زمن محدد في الماضي: Three years ago, Omar started a small business. He made his first offer last month. He worked late every night.',
              'ونستخدم المضارع التام (have/has + التصريف الثالث) للنتيجة أو التجربة التي بدأت في الماضي وما زالت مستمرة أو لها أثر في الحاضر: His company has grown. It has helped more than five hundred families. He has written a small guide.',
              'كلمات دالة: yesterday, last week, in 2020, ago, then → الماضي البسيط. أما just, already, ever, never, yet, so far, recently → المضارع التام. ولا نجمع بينهما: (خطأ) He has started the business three years ago. الصحيح: He started the business three years ago.'
            ]),
            S('قصة قصيرة: مكتب غرفة الألعاب', [
              'Three years ago, Omar started a small business in his children\'s playroom. He had one desk, an old laptop and a big idea. He made his first offer to ten neighbors, and only two of them bought his service. He did not give up. He listened to customers, changed his prices and worked late every night. Today, his company has grown into a real office in the city center. It has helped more than five hundred families, and it has become one of the fastest-growing companies in the area. Omar has also written a small guide for new business owners. "I have learned one important lesson," he says. "A great offer is not about what you sell. It is about the problem you solve." Last week, he visited his old playroom and smiled at the little desk in the corner.',
              'قبل ثلاث سنوات، بدأ عمر عملاً تجارياً صغيراً في غرفة ألعاب أطفاله. كان لديه مكتب واحد وحاسوب محمول قديم وفكرة كبيرة. قدّم عرضه الأول إلى عشرة جيران، واشترى اثنان فقط خدمته. لم يستسلم. استمع إلى الزبائن، وغيّر أسعاره، وعمل متأخراً كل ليلة. اليوم، تحوّلت شركته إلى مكتب حقيقي في وسط المدينة. لقد ساعدت أكثر من خمسمئة أسرة، وأصبحت واحدة من أسرع الشركات نمواً في المنطقة. كتب عمر أيضاً دليلاً صغيراً لأصحاب الأعمال الجدد. يقول: «لقد تعلمت درساً مهماً واحداً: العرض العظيم لا يتعلق بما تبيعه، بل بالمشكلة التي تحلّها». الأسبوع الماضي، زار غرفة ألعاب أطفاله القديمة وابتسم للمكتب الصغير في الزاوية.',
              'لاحظ: started / made / bought / did not give up / listened / changed / worked / visited (ماضٍ بسيط بزمن محدد)، has grown / has helped / has become / has written / have learned (مضارع تام بنتيجة مستمرة حتى الآن).'
            ])
          ],
          examples: [
            E('Omar started his business three years ago.', 'بدأ عمر عمله قبل ثلاث سنوات.', 'ago مع الماضي البسيط'),
            E('Today, his company has grown into a real office.', 'اليوم، تحوّلت شركته إلى مكتب حقيقي.', 'نتيجة مستمرة حتى الآن'),
            E('He made his first offer to ten neighbors.', 'قدّم عرضه الأول إلى عشرة جيران.', 'حدث مكتمل في الماضي'),
            E('He has written a small guide for new owners.', 'لقد كتب دليلاً صغيراً لأصحاب الأعمال الجدد.', 'has + التصريف الثالث'),
            E('Last week, he visited his old playroom.', 'الأسبوع الماضي، زار غرفة ألعابه القديمة.', 'last week مع الماضي البسيط')
          ],
          pron: [
            P('offer', '/ˈɔːfər/', 'أو-فَر', 'النبر على الأول'),
            P('neighbor', '/ˈneɪbər/', 'نَيْ-بَر', 'النبر على الأول'),
            P('guide', '/ɡaɪd/', 'گايد', 'الحركة /aɪ/'),
            P('grow', '/ɡroʊ/', 'گرو', 'الماضي grew والتصريف الثالث grown'),
            P('price', '/praɪs/', 'پرايس', 'الحركة /aɪ/')
          ],
          vocab: [
            V('offer', 'عرض', 'اسم / فعل', '/ˈɔːfər/', 'He made his first offer to ten neighbors.', 'قدّم عرضه الأول إلى عشرة جيران.'),
            V('neighbor', 'جار', 'اسم', '/ˈneɪbər/', 'Two neighbors bought his service.', 'اشترى جاران خدمته.'),
            V('business', 'عمل تجاري', 'اسم', '/ˈbɪznəs/', 'He started a small business.', 'بدأ عملاً تجارياً صغيراً.'),
            V('grow', 'ينمو / يكبر', 'فعل', '/ɡroʊ/', 'His company has grown fast.', 'نمت شركته بسرعة.'),
            V('customer', 'زبون', 'اسم', '/ˈkʌstəmər/', 'He listened to his customers.', 'استمع إلى زبائنه.'),
            V('price', 'سعر', 'اسم', '/praɪs/', 'He changed his prices.', 'غيّر أسعاره.'),
            V('guide', 'دليل', 'اسم', '/ɡaɪd/', 'He has written a small guide.', 'كتب دليلاً صغيراً.'),
            V('solve', 'يحلّ', 'فعل', '/sɑːlv/', 'A good offer solves a problem.', 'العرض الجيد يحلّ مشكلة.')
          ],
          grammar: [
            G('المضارع التام مقابل الماضي البسيط', 'Present Perfect vs. Past Simple', [
              'الماضي البسيط: حدث مكتمل في زمن محدد: He started the business three years ago. He visited his playroom last week.',
              'المضارع التام: have/has + التصريف الثالث لنتيجة أو تجربة مستمرة الأثر حتى الآن دون زمن محدد: His company has grown. He has written a guide.',
              'كلمات دالة: ago / yesterday / last week / in 2020 → ماضٍ بسيط. just / already / ever / never / yet / so far → مضارع تام. ولا نقول: (خطأ) He has started it three years ago.'
            ], [
              E('I saw him yesterday.', 'رأيته بالأمس.', 'زمن محدد → ماضٍ بسيط'),
              E('I have seen him before.', 'لقد رأيته من قبل.', 'تجربة دون زمن محدد → مضارع تام')
            ])
          ],
          mistakes: [
            M('He has started the business three years ago.', 'He started the business three years ago.', 'مع ago (قبل) نستخدم الماضي البسيط.'),
            M('His company has grow.', 'His company has grown.', 'بعد has نستخدم التصريف الثالث grown.'),
            M('I have visited my playroom last week.', 'I visited my playroom last week.', 'مع last week نستخدم الماضي البسيط.'),
            M('He didn\'t gave up.', 'He didn\'t give up.', 'بعد didn\'t نستخدم المصدر give.')
          ],
          dialogues: [
            DLG('عمر وصديقه القديم', 'في المكتب الجديد للشركة.', [
              ['الصديق', 'Omar! Your company has really changed! When did you start it?', 'عمر! شركتك تغيّرت حقاً! متى بدأتها؟'],
              ['عمر', 'I started it three years ago, in my children\'s playroom.', 'بدأتها قبل ثلاث سنوات، في غرفة ألعاب أطفالي.'],
              ['الصديق', 'And how many customers have you helped so far?', 'وكم زبوناً ساعدتَ حتى الآن؟'],
              ['عمر', 'We have helped more than five hundred families.', 'ساعدنا أكثر من خمسمئة أسرة.'],
              ['الصديق', 'Have you ever thought about closing the business?', 'هل فكرت يوماً في إغلاق الشركة؟'],
              ['عمر', 'Never! I made many mistakes in the first year, but I have learned from every one of them.', 'أبداً! ارتكبت أخطاء كثيرة في السنة الأولى، لكنني تعلمت من كل خطأ منها.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: He ____ his own business three years ago.', ['has started', 'started', 'starts', 'was starting'], 1, 'ago زمن ماضٍ محدد → الماضي البسيط.'),
            X.mcq('vocabulary', 'ما معنى «customer»؟', ['زبون', 'منافس', 'موظف', 'مورّد'], 0, 'customer = زبون يشتري منك.'),
            X.fill('grammar', 'أكمل بالتصريف الثالث للفعل (write):', 'She has ____ a guide for new business owners.', 'written', 'write → wrote → written.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['His', 'company', 'has', 'grown', 'into', 'a', 'real', 'office.'], 'has + التصريف الثالث grown + into + اسم.'),
            X.translate('ترجم إلى الإنجليزية: «بدأتُ عملي قبل عامين.»', 'I started my business two years ago.', 'ago مع الماضي البسيط، والفعل في التصريف الثاني started.', ['I started my company two years ago.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'Omar started his business in a playroom, and today his company has become one of the fastest-growing companies in the area.', ['بدأ عمر عمله في غرفة ألعاب واليوم أصبحت شركته من أسرع الشركات نمواً في المنطقة', 'بدأ عمر عمله في مكتب كبير ثم عاد إلى غرفة الألعاب', 'شركة عمر لم تنمُ منذ ثلاث سنوات', 'أغلق عمر شركته وذهب إلى غرفة الألعاب'], 0, 'started = بدأ (ماضٍ بسيط)، has become = أصبحت (نتيجة حتى الآن).'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'I have seen him yesterday at the office.', 'I saw him yesterday at the office.', 'مع yesterday نستخدم الماضي البسيط.'),
            X.writing('اكتب ثلاث جمل عن مشروع أو مهارة بدأت تتعلمها: جملة بالماضي البسيط عن البداية وجملتان بالمضارع التام عن النتيجة حتى الآن.', 12, ['started', 'have'], 'I started learning English two years ago with a small notebook. Since then, I have learned hundreds of new words, and I have finished three short story books.', 'الماضي البسيط للبداية في زمن محدد، والمضارع التام للنتيجة حتى الآن.'),
            X.speaking('انطق الجملتين مع التمييز بين الزمنين:', 'I started my business three years ago, and since then I have helped more than five hundred families.', 'أبرز ago في الماضي، و has helped في المضارع التام.')
          ],
          homework: 'اكتب فقرة من خمس جمل عن تطور شيء في حياتك (مشروع، مهارة، دراسة) مستخدماً الماضي البسيط للماضي والمضارع التام للنتائج حتى الآن. ثم شاهد القصة السادسة في A2 عند 39:31:51.'
        }),

        L('لماذا لم تخبرني؟: for / since', 'Why Didn\'t You Tell Me?: for / since', {
          story: { n: 7, t: 143821, titleEn: 'Why Didn\'t You Tell Me?', titleAr: 'لماذا لم تخبرني؟', book: 'Radical Candor', rule: 'for / since' },
          objectives: [
            'استخدام for + مدة زمنية و since + نقطة بداية مع المضارع التام.',
            'التمييز بين المدة (five years) ونقطة البداية (Monday, 2019).',
            'طرح أسئلة بـ How long...? والإجابة بـ for أو since.',
            'رواية موقف بدأ في الماضي وما زال مستمراً حتى الآن.'
          ],
          sections: [
            S('for و since: كم المدة ومنذ متى؟', [
              'نستخدم for + مدة زمنية: for five years، for two months، for a week، for a long time. مثال: Rami has worked here for five years.',
              'ونستخدم since + نقطة بداية محددة في الزمن (منذ): since Monday، since 2020، since his first day، since I was a child. مثال: He has felt worried since Monday.',
              'مع الحالتين نستخدم المضارع التام لأن الحالة بدأت في الماضي وما زالت مستمرة: He has known Huda since his first day. والسؤال عن المدة: How long have you worked there? — For five years. / Since 2019.',
              'تنبيه: for تأتي مع المُدد (for three hours)، و since تأتي مع نقطة البداية (since three o\'clock, since last Friday). ولا نقول: (خطأ) since five years → for five years.'
            ]),
            S('قصة قصيرة: لماذا لم تخبرني؟', [
              'Rami has worked at a small company for five years. He has known his manager, Huda, since his first day there. For the last two months, Rami has had a problem with a big project. He has felt worried since Monday, but he has not told Huda yet. He has waited for a week for the right moment. On Thursday, Huda called him into her office. "Why didn\'t you tell me?" she asked. "I have been your manager for five years, and I have trusted you since the day we met." Rami explained the problem. Huda listened for ten minutes, and then they solved it together in one hour.',
              'يعمل رامي في شركة صغيرة منذ خمس سنوات. يعرف مديرته هدى منذ يومه الأول هناك. منذ شهرين، لدى رامي مشكلة في مشروع كبير. يشعر بالقلق منذ يوم الاثنين، لكنه لم يخبر هدى بعد. انتظر أسبوعاً للحظة المناسبة. يوم الخميس، استدعته هدى إلى مكتبها. سألته: «لماذا لم تخبرني؟» وقالت: «أنا مديرتك منذ خمس سنوات، وقد وثقت بك منذ اليوم الذي التقينا فيه». شرح رامي المشكلة. استمعت هدى لمدة عشر دقائق، ثم حلاها معاً في ساعة واحدة.',
              'لاحظ: for five years (مدة)، since his first day (نقطة بداية)، For the last two months، since Monday، since the day we met — كلها مع المضارع التام لأن الحالة ما زالت مستمرة.'
            ])
          ],
          examples: [
            E('Rami has worked at the company for five years.', 'يعمل رامي في الشركة منذ خمس سنوات.', 'for + مدة'),
            E('He has known Huda since his first day.', 'يعرف هدى منذ يومه الأول.', 'since + نقطة بداية'),
            E('He has felt worried since Monday.', 'يشعر بالقلق منذ يوم الاثنين.', 'since + يوم محدد'),
            E('How long have you worked there?', 'منذ متى تعمل هناك؟', 'سؤال عن المدة'),
            E('I have waited for a week.', 'انتظرتُ لمدة أسبوع.', 'for + مدة')
          ],
          pron: [
            P('since', '/sɪns/', 'سِنس', 'الحركة /ɪ/ قصيرة'),
            P('worried', '/ˈwɜːrid/', 'وُ-ريد', 'النبر على الأول'),
            P('project', '/ˈprɑːdʒekt/', 'پرا-جِكت', 'اسم: النبر على الأول'),
            P('trust', '/trʌst/', 'ترَست', 'الحركة /ʌ/ قصيرة'),
            P('manager', '/ˈmænɪdʒər/', 'ما-نِ-جَر', 'النبر على الأول')
          ],
          vocab: [
            V('manager', 'مدير / مديرة', 'اسم', '/ˈmænɪdʒər/', 'His manager is called Huda.', 'مديرته اسمها هدى.'),
            V('project', 'مشروع', 'اسم', '/ˈprɑːdʒekt/', 'He has had a problem with a big project.', 'لديه مشكلة في مشروع كبير.'),
            V('worried', 'قلق', 'صفة', '/ˈwɜːrid/', 'He has felt worried since Monday.', 'يشعر بالقلق منذ يوم الاثنين.'),
            V('trust', 'يثق', 'فعل', '/trʌst/', 'I have trusted you since the day we met.', 'وثقت بك منذ اليوم الذي التقينا فيه.'),
            V('moment', 'لحظة', 'اسم', '/ˈmoʊmənt/', 'He waited for the right moment.', 'انتظر اللحظة المناسبة.'),
            V('explain', 'يشرح', 'فعل', '/ɪkˈspleɪn/', 'Rami explained the problem.', 'شرح رامي المشكلة.'),
            V('solve', 'يحلّ', 'فعل', '/sɑːlv/', 'They solved the problem together.', 'حلّا المشكلة معاً.'),
            V('problem', 'مشكلة', 'اسم', '/ˈprɑːbləm/', 'Every problem has a solution.', 'لكل مشكلة حل.')
          ],
          grammar: [
            G('for و since', 'for / since', [
              'for + مدة زمنية: for five years، for two months، for a week، for a long time: He has worked here for five years.',
              'since + نقطة بداية في الزمن: since Monday، since 2020، since his first day، since morning: He has felt worried since Monday.',
              'مع الحالتين نستخدم المضارع التام للحدث الذي بدأ في الماضي وما زال مستمراً: How long have you known her? — I have known her since 2019 / for six years.'
            ], [
              E('I have lived here for ten years.', 'أعيش هنا منذ عشر سنوات.', 'for + مدة'),
              E('She has been ill since yesterday.', 'هي مريضة منذ الأمس.', 'since + نقطة بداية')
            ])
          ],
          mistakes: [
            M('He has worked here since five years.', 'He has worked here for five years.', 'المدة (five years) تأخذ for.'),
            M('I have known him for Monday.', 'I have known him since Monday.', 'نقطة البداية (Monday) تأخذ since.'),
            M('She has lived here for 2020.', 'She has lived here since 2020.', 'السنة نقطة بداية تأخذ since.'),
            M('How long you have worked here?', 'How long have you worked here?', 'في السؤال تتقدم have على الفاعل.')
          ],
          dialogues: [
            DLG('رامي ومديرته هدى', 'في مكتب هدى بعد أن اكتشفت المشكلة.', [
              ['هدى', 'Rami, why didn\'t you tell me about the project earlier?', 'رامي، لماذا لم تخبرني عن المشروع في وقت أبكر؟'],
              ['رامي', 'I have felt worried since Monday, but I didn\'t want to bother you.', 'أشعر بالقلق منذ يوم الاثنين، لكنني لم أرد إزعاجك.'],
              ['هدى', 'How long have we worked together?', 'منذ متى نعمل معاً؟'],
              ['رامي', 'I have worked here for five years, and you have been my manager since my first day.', 'أعمل هنا منذ خمس سنوات، وأنتِ مديرتي منذ يومي الأول.'],
              ['هدى', 'And have I ever refused to listen to you?', 'وهل رفضت يوماً أن أستمع إليك؟'],
              ['رامي', 'No, you haven\'t. Next time, I will tell you immediately.', 'لا، لم ترفضي. في المرة القادمة سأخبرك فوراً.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: She has lived in this city ____ 2018.', ['for', 'since', 'from', 'during'], 1, 'السنة 2018 نقطة بداية → since.'),
            X.mcq('vocabulary', 'ما معنى «trust»؟', ['يثق', 'يخاف', 'ينسى', 'يجادل'], 0, 'trust = يثق بشخص.'),
            X.fill('grammar', 'أكمل بـ for / since:', 'I have known my best friend ____ primary school.', 'since', 'primary school نقطة بداية في الماضي → since.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['He', 'has', 'worked', 'at', 'the', 'company', 'for', 'five', 'years.'], 'has + التصريف الثالث + for + المدة.'),
            X.translate('ترجم إلى الإنجليزية: «أعيش في القاهرة منذ 2019.»', 'I have lived in Cairo since 2019.', 'المضارع التام + since + نقطة بداية (2019).'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Rami has felt worried since Monday, but he has not told his manager yet.', ['يشعر رامي بالقلق منذ يوم الاثنين لكنه لم يخبر مديرته بعد', 'شعر رامي بالقلق يوم الاثنين ثم أخبر مديرته', 'يعمل رامي مع مديرته منذ يوم الاثنين فقط', 'لم يشعر رامي بالقلق منذ يوم الاثنين'], 0, 'since Monday = منذ الاثنين، has not told... yet = لم يخبر بعد.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'She has worked here since five years.', 'She has worked here for five years.', 'المدة (five years) تأخذ for لا since.'),
            X.writing('اكتب ثلاث جمل عن شيء تفعله منذ مدة (هواية، دراسة، صداقة) مستخدماً for مرة و since مرة.', 12, ['for', 'since'], 'I have played football for four years. I have known my best friend since primary school, and we have trained together since 2022.', 'for + مدة، و since + نقطة بداية، وكلاهما مع المضارع التام.'),
            X.speaking('انطق الجملة موضحاً الفرق بين for و since:', 'I have worked here for five years, and I have trusted my manager since my first day.', 'for أطول قليلاً مع المدة، و since تبدأ بصوت /s/ واضح.')
          ],
          homework: 'اكتب فقرة من خمس جمل عن مهارة أو هواية تمارسها منذ سنوات، مستخدماً for و since مع المضارع التام. ثم شاهد القصة السابعة في A2 عند 39:57:01.'
        }),

        L('100 دولار: will مقابل going to', '$100: will vs. going to', {
          story: { n: 8, t: 145397, titleEn: '$100', titleAr: '100 دولار', book: 'The Snowball', rule: 'will vs. going to' },
          objectives: [
            'استخدام will + مصدر للقرار اللحظي والعرض والتوقع.',
            'استخدام am/is/are + going to + مصدر للخطة أو النية التي قررتها مسبقاً.',
            'صياغة النفي won\'t والسؤال Will you...? / Are you going to...?.',
            'التمييز بين القرار اللحظي والخطة المسبقة في موقف مالي بسيط.'
          ],
          sections: [
            S('will أم going to؟ القرار والخطة', [
              'نستخدم will + مصدر للقرار اللحظي أو العرض أو التوقع: The phone is ringing. I will answer it. I will take you to dinner. وترافق will غالباً كلمات مثل I think، maybe، probably.',
              'ونستخدم am/is/are + going to + مصدر للخطة أو النية التي قررتها مسبقاً: I am going to buy a new bicycle. She is going to save her money. الخطة موجودة في الرأس قبل الكلام.',
              'السؤال والنفي: Will you help me? — Yes, I will. / No, I won\'t. Are you going to save it? — Yes, I am. / No, I\'m not. ولا نقول: (خطأ) I will to go. ولا (خطأ) I am going to bought.'
            ]),
            S('قصة قصيرة: 100 دولار', [
              'On his tenth birthday, Adam received a hundred dollars from his grandfather. "What will you do with the money?" his mother asked. "I am going to buy a new bicycle," Adam said. He saw the bicycle in a shop window the week before, so it was his plan. The next morning, a neighbor offered him a small old lawn mower for forty dollars. Adam did not plan to buy a mower, but he looked at the price and thought: "If I buy this, I will cut grass for the neighbors and earn more money." He bought the mower and started his small business. By the end of the summer, he made three hundred dollars. "I am going to save most of it," he told his grandfather, "and I will take you to dinner on Friday!"',
              'في عيد ميلاده العاشر، تلقى آدم مئة دولار من جده. سألته أمه: «ماذا ستفعل بالمال؟» قال آدم: «سأشتري دراجة هوائية جديدة». كان قد رأى الدراجة في واجهة متجر الأسبوع السابق، فكانت خطته. في صباح اليوم التالي، عرض عليه جار آلة جز عشب قديمة صغيرة بأربعين دولاراً. لم يكن آدم يخطط لشراء آلة جز، لكنه نظر إلى السعر وفكّر: «إذا اشتريت هذه، سأجزّ العشب للجيران وأكسب مالاً أكثر». اشترى الآلة وبدأ عمله الصغير. ومع نهاية الصيف، كان قد كسب ثلاثمئة دولار. قال لجدّه: «سأدّخر معظمه، وسآخذك إلى العشاء يوم الجمعة!»',
              'لاحظ: will you do...? (سؤال عن القرار)، I am going to buy / going to save (خطة مسبقة)، I will cut / I will take (قرار وعرض لحظي).'
            ])
          ],
          examples: [
            E('What will you do with the money?', 'ماذا ستفعل بالمال؟', 'سؤال بـ will'),
            E('I am going to buy a new bicycle.', 'سأشتري دراجة هوائية جديدة.', 'خطة قررتها مسبقاً'),
            E('I will answer the phone.', 'سأجيب عن الهاتف.', 'قرار لحظي'),
            E('She is going to save her money.', 'ستدّخر نقودها.', 'going to + مصدر'),
            E('I will take you to dinner.', 'سآخذك إلى العشاء.', 'عرض بـ will')
          ],
          pron: [
            P('hundred', '/ˈhʌndrəd/', 'هَن-درَد', 'النبر على الأول'),
            P('grandfather', '/ˈɡrænfɑːðər/', 'گران-فا-ذَر', 'الـ d في grandfather خفيفة'),
            P('bicycle', '/ˈbaɪsɪkl/', 'باي-سِ-كِل', 'النبر على الأول'),
            P('mower', '/ˈmoʊər/', 'مو-أر', 'w صامتة'),
            P('earn', '/ɜːrn/', 'إيرن', 'الحركة /ɜːr/ طويلة')
          ],
          vocab: [
            V('hundred', 'مئة', 'عدد', '/ˈhʌndrəd/', 'He received a hundred dollars.', 'تلقى مئة دولار.'),
            V('grandfather', 'جد', 'اسم', '/ˈɡrænfɑːðər/', 'His grandfather gave him the money.', 'أعطاه جده المال.'),
            V('bicycle', 'دراجة هوائية', 'اسم', '/ˈbaɪsɪkl/', 'I am going to buy a new bicycle.', 'سأشتري دراجة هوائية جديدة.'),
            V('mower', 'آلة جز العشب', 'اسم', '/ˈmoʊər/', 'A neighbor offered him a small mower.', 'عرض عليه جار آلة جز صغيرة.'),
            V('earn', 'يكسب', 'فعل', '/ɜːrn/', 'He will earn more money.', 'سيكسب مالاً أكثر.'),
            V('save', 'يدّخر', 'فعل', '/seɪv/', 'I am going to save most of it.', 'سأدّخر معظمه.'),
            V('offer', 'يعرض / عرض', 'فعل / اسم', '/ˈɔːfər/', 'A neighbor offered him a mower for forty dollars.', 'عرض عليه جار آلة جز بأربعين دولاراً.'),
            V('grass', 'عشب', 'اسم', '/ɡræs/', 'He will cut the grass for the neighbors.', 'سيجزّ العشب للجيران.')
          ],
          grammar: [
            G('will / going to', 'will vs. going to', [
              'will + مصدر: قرار لحظي، عرض أو توقع: I will help you. I think he will come. النفي won\'t: I won\'t be late.',
              'be going to + مصدر: خطة أو نية قررتها قبل الكلام: I am going to buy a bike. She is going to save her money.',
              'السؤال: Will you...? — Yes, I will. / No, I won\'t. Are you going to...? — Yes, I am. / No, I\'m not.'
            ], [
              E('The phone is ringing. I will answer it.', 'الهاتف يرن. سأجيب عنه.', 'قرار لحظي'),
              E('We are going to visit our grandfather tomorrow.', 'سنزور جدنا غداً.', 'خطة مسبقة')
            ])
          ],
          mistakes: [
            M('I will to buy a bike.', 'I will buy a bike.', 'بعد will يأتي المصدر بلا to.'),
            M('She is going to buys a mower.', 'She is going to buy a mower.', 'بعد going to يأتي المصدر بلا s.'),
            M('The phone is ringing. I am going to answer it.', 'The phone is ringing. I will answer it.', 'قرار لحظي اتخذته الآن → will.'),
            M('He will comes tomorrow.', 'He will come tomorrow.', 'بعد will لا نضيف s للفعل.')
          ],
          dialogues: [
            DLG('آدم وجده', 'في عيد ميلاد آدم العاشر.', [
              ['الجد', 'Happy birthday, Adam! Here is a hundred dollars for you.', 'عيد ميلاد سعيد يا آدم! هذه مئة دولار لك.'],
              ['آدم', 'Thank you, Grandpa! I am going to buy a new bicycle.', 'شكراً يا جدي! سأشتري دراجة هوائية جديدة.'],
              ['الجد', 'That is a good plan. What will you do with the rest?', 'هذه خطة جيدة. وماذا ستفعل بالباقي؟'],
              ['آدم', 'I don\'t know yet. Maybe I will save it.', 'لا أعرف بعد. ربما سأدّخره.'],
              ['الجد', 'Good. And if you need help, I will be here.', 'جيد. وإن احتجت مساعدة، سأكون هنا.'],
              ['آدم', 'Thanks! I think I will need your advice soon!', 'شكراً! أظن أنني سأحتاج نصيحتك قريباً!']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: I ____ my grandfather next Friday. I bought the ticket yesterday.', ['will visit', 'am going to visit', 'visit', 'visited'], 1, 'خطة مسبقة قررتها قبل الكلام → am going to visit.'),
            X.mcq('vocabulary', 'ما معنى «earn»؟', ['يكسب', 'ينفق', 'يدّخر', 'يقترض'], 0, 'earn = يكسب مالاً من العمل.'),
            X.fill('grammar', 'أكمل بـ will / going to (قرار لحظي):', 'The phone is ringing. I ____ answer it.', 'will', 'قرار لحظي اتخذته الآن → will + مصدر.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['I', 'am', 'going', 'to', 'save', 'most', 'of', 'the', 'money.'], 'be + going to + مصدر + باقي الجملة.'),
            X.translate('ترجم إلى الإنجليزية: «سأساعدك في واجبك.»', 'I will help you with your homework.', 'عرض أو قرار لحظي → will + مصدر.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'I am going to buy a new bicycle, and I will save the rest of the money.', ['سأشتري دراجة جديدة وسأدّخر باقي المال', 'اشتريت دراجة جديدة وأنفقت كل المال', 'سأدّخر المال كله لشراء دراجة لاحقاً', 'سأبيع دراجتي وأدّخر المال'], 0, 'going to buy = خطة، will save = قرار، the rest = الباقي.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'She is going to buys a new bike.', 'She is going to buy a new bike.', 'بعد going to يأتي المصدر بلا s.'),
            X.writing('اكتب ثلاث جمل عن خططك للعطلة القادمة مستخدماً going to، وجملة عرض أو قرار لحظي مستخدماً will.', 12, ['going', 'will'], 'I am going to visit my uncle on Friday, and I am going to study for my English test. I will help my mother with the shopping. I think it will be a great weekend.', 'going to للخطط المسبقة و will للعرض أو القرار اللحظي.'),
            X.speaking('انطق الجملتين بوضوح مع إبراز الفرق:', 'What will you do with the money? I am going to buy a new bicycle, and I will save the rest.', 'will سريعة وخفيفة، و going to تُنطق أوضح في الخطة.')
          ],
          homework: 'اكتب فقرة من خمس جمل عن خططك للعطلة القادمة (going to) مع عرض أو قرار لحظي واحد (will). ثم شاهد القصة الثامنة في A2 عند 40:23:17.'
        }),

        L('خطة الغضب: الجملة الشرطية الأولى', 'The Plan for Anger: First Conditional', {
          story: { n: 9, t: 146954, titleEn: 'The Plan for Anger', titleAr: 'خطة الغضب', book: 'The Power of Habit', rule: 'First Conditional' },
          objectives: [
            'تكوين الجملة الشرطية الأولى: If + مضارع بسيط، will + مصدر.',
            'استخدام الشرط الأول للحديث عن مواقف حقيقية محتملة ونتائجها.',
            'تجنب استخدام will بعد if في جملة الشرط.',
            'كتابة خطة عملية لموقف محتمل باستخدام الجملة الشرطية الأولى.'
          ],
          sections: [
            S('الجملة الشرطية الأولى: إذا حدث... فسوف...', [
              'الجملة الشرطية الأولى (First Conditional) تتحدث عن موقف حقيقي محتمل في الحاضر أو المستقبل: If you feel angry, you will make a bad decision. = إذا شعرت بالغضب، فستتخذ قراراً سيئاً.',
              'التكوين: if + المضارع البسيط (جملة الشرط) + will + مصدر (جملة النتيجة). ويمكن تقديم جملة النتيجة: I will leave the room if I feel angry. ونستخدم فاصلة إذا بدأت بـ if.',
              'قاعدة ذهبية: لا نستخدم will في جملة if: (خطأ) If I will feel angry, I will leave. الصحيح: If I feel angry, I will leave. ويمكن استبدال will بـ can أو may في النتيجة حسب المعنى: If you finish early, you can help me.',
              'للسؤال: What will you do if you get angry? — If I get angry, I will take a deep breath. وللنصيحة يمكن استخدام الأمر في النتيجة: If you feel angry, count to ten.'
            ]),
            S('قصة قصيرة: خطة الغضب', [
              'When Sam gets angry, he loses control. His therapist asks him to make an anger plan. "If you feel angry, what will you do?" she asks. "If I feel angry, I will leave the room and take five deep breaths," Sam says. "And if the feeling is still strong, I will write down what happened before I speak." He writes the plan on a card and puts it in his wallet. The next week, his brother breaks his favorite cup. Sam feels the old fire inside him. If he stays in the kitchen, he will say something he will regret. So he follows the plan: he leaves the room, breathes slowly, and writes three lines on paper. When he comes back, he is calm. "If you control the first minute," he tells his brother, "you will control the whole day."',
              'عندما يغضب سام، يفقد السيطرة على نفسه. تطلب منه معالجته النفسية أن يضع خطة للغضب. تسأله: «إذا شعرت بالغضب، ماذا ستفعل؟» يقول سام: «إذا شعرت بالغضب، سأترك الغرفة وآخذ خمسة أنفاس عميقة. وإذا كانت المشاعر لا تزال قوية، سأكتب ما حدث قبل أن أتكلم». كتب الخطة على بطاقة ووضعها في محفظته. في الأسبوع التالي، يكسر أخوه كوبه المفضل. يشعر سام بالنار القديمة تشتعل في داخله. إذا بقي في المطبخ، سيقول شيئاً سيندم عليه. لذلك يتبع الخطة: يترك الغرفة، ويتنفس ببطء، ويكتب ثلاثة أسطر على ورقة. وعندما يعود، يكون هادئاً. يقول لأخيه: «إذا تحكمت في الدقيقة الأولى، فستتحكم في اليوم كله».',
              'لاحظ: If you feel angry, what will you do? (سؤال شرطي)، If I feel angry, I will leave... (شرط + نتيجة)، If he stays..., he will say...، If you control..., you will control...'
            ])
          ],
          examples: [
            E('If you feel angry, count to ten.', 'إذا شعرت بالغضب، اعِدّ إلى عشرة.', 'if + مضارع بسيط + أمر'),
            E('If he stays in the kitchen, he will say something bad.', 'إذا بقي في المطبخ، سيقول شيئاً سيئاً.', 'الشرط بالمضارع والنتيجة بـ will'),
            E('I will leave the room if I feel angry.', 'سأترك الغرفة إذا شعرت بالغضب.', 'النتيجة أولاً بلا فاصلة'),
            E('What will you do if you lose your keys?', 'ماذا ستفعل إذا أضعت مفاتيحك؟', 'سؤال شرطي أول'),
            E('If she calls, I will tell her the news.', 'إذا اتصلت، سأخبرها بالخبر.', 'شرط أول')
          ],
          pron: [
            P('angry', '/ˈæŋɡri/', 'آنگ-ري', 'النبر على الأول'),
            P('breath', '/breθ/', 'برِث', 'th غير مجهورة /θ/'),
            P('wallet', '/ˈwɑːlɪt/', 'وا-لِت', 'النبر على الأول'),
            P('regret', '/rɪˈɡret/', 'رِ-گرِت', 'النبر على الثاني'),
            P('control', '/kənˈtroʊl/', 'كَن-ترول', 'النبر على الثاني')
          ],
          vocab: [
            V('anger', 'غضب', 'اسم', '/ˈæŋɡər/', 'He made a plan for his anger.', 'وضع خطة لغضبه.'),
            V('angry', 'غاضب', 'صفة', '/ˈæŋɡri/', 'Sam gets angry quickly.', 'يغضب سام بسرعة.'),
            V('breath', 'نَفَس', 'اسم', '/breθ/', 'Take a deep breath.', 'خذ نفساً عميقاً.'),
            V('deep', 'عميق', 'صفة', '/diːp/', 'He took five deep breaths.', 'أخذ خمسة أنفاس عميقة.'),
            V('wallet', 'محفظة', 'اسم', '/ˈwɑːlɪt/', 'He put the card in his wallet.', 'وضع البطاقة في محفظته.'),
            V('favorite', 'مفضّل', 'صفة', '/ˈfeɪvərɪt/', 'His brother broke his favorite cup.', 'كسر أخوه كوبه المفضل.'),
            V('regret', 'يندم', 'فعل', '/rɪˈɡret/', 'He will say something he will regret.', 'سيقول شيئاً سيندم عليه.'),
            V('control', 'يتحكم / تحكّم', 'فعل / اسم', '/kənˈtroʊl/', 'If you control the first minute, you will control the whole day.', 'إذا تحكمت في الدقيقة الأولى، فستتحكم في اليوم كله.')
          ],
          grammar: [
            G('الجملة الشرطية الأولى', 'First Conditional', [
              'التكوين: If + مضارع بسيط، will + مصدر: If I feel angry, I will leave the room. أو: I will leave the room if I feel angry.',
              'الاستخدام: موقف حقيقي محتمل في الحاضر أو المستقبل ونتيجته: If you finish early, we will go home. وللسؤال: What will you do if...?',
              'لا نستخدم will في جملة الشرط بعد if: (خطأ) If I will feel angry → If I feel angry. ولا نضع فاصلة إذا بدأت جملة النتيجة.'
            ], [
              E('If it rains, we will stay at home.', 'إذا أمطرت، سنبقى في البيت.', 'شرط أول'),
              E('What will you do if you miss the bus?', 'ماذا ستفعل إذا فاتتك الحافلة؟', 'سؤال شرطي')
            ])
          ],
          mistakes: [
            M('If I will feel angry, I will leave.', 'If I feel angry, I will leave.', 'لا نستخدم will بعد if في الشرط الأول.'),
            M('If he stays here, he say something bad.', 'If he stays here, he will say something bad.', 'جملة النتيجة تحتاج will + مصدر.'),
            M('If you will call me, I will answer.', 'If you call me, I will answer.', 'جملة if بالمضارع البسيط.'),
            M('If she comes, I tell her.', 'If she comes, I will tell her.', 'لا يكتمل الشرط الأول دون will أو can في النتيجة.')
          ],
          dialogues: [
            DLG('سام وأخوه', 'في المطبخ بعد أن كسر الأخ الكوب المفضل لسام.', [
              ['الأخ', 'Sam, I am so sorry! I broke your favorite cup.', 'سام، أنا آسف جداً! لقد كسرت كوبك المفضل.'],
              ['سام', 'Take a deep breath, Sam... If I stay here, I will say something bad.', 'خذ نفساً عميقاً يا سام... إذا بقيت هنا، سأقول شيئاً سيئاً.'],
              ['الأخ', 'Are you angry with me?', 'هل أنت غاضب مني؟'],
              ['سام', 'I was, but my anger plan says: if you feel angry, leave the room first.', 'كنت غاضباً، لكن خطة الغضب تقول: إذا شعرت بالغضب، اترك الغرفة أولاً.'],
              ['الأخ', 'What will you do now?', 'ماذا ستفعل الآن؟'],
              ['سام', 'I will breathe slowly and write three lines. Then we will talk calmly.', 'سأتنفس ببطء وأكتب ثلاثة أسطر. ثم سنتحدث بهدوء.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: If it ____ tomorrow, we will stay at home.', ['will rain', 'rains', 'rained', 'is raining'], 1, 'بعد if في الشرط الأول نستخدم المضارع البسيط rains.'),
            X.mcq('vocabulary', 'ما معنى «wallet»؟', ['محفظة', 'حقيبة ظهر', 'ساعة', 'مفتاح'], 0, 'wallet = محفظة نقود صغيرة.'),
            X.fill('grammar', 'أكمل بفعل المستقبل المناسب (will):', 'If you feel angry, you ____ regret it later.', 'will', 'النتيجة في الشرط الأول: will + مصدر.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['If', 'I', 'feel', 'angry,', 'I', 'will', 'leave', 'the', 'room.'], 'If + مضارع بسيط + فاصلة + will + مصدر.'),
            X.translate('ترجم إلى الإنجليزية: «إذا أنهيت واجبك، سأخرج معك.»', 'If you finish your homework, I will go out with you.', 'شرط أول: if + مضارع بسيط، will + مصدر.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'If he stays in the kitchen, he will say something bad, so he will leave the room.', ['إذا بقي في المطبخ سيقول شيئاً سيئاً، لذلك سيترك الغرفة', 'إذا ترك المطبخ سيقول شيئاً سيئاً', 'سيبقى في المطبخ ولن يقول شيئاً', 'غادر المطبخ ثم كسر الكوب'], 0, 'stays = بقي، will say = سيقول، will leave = سيترك.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'If I will see her, I will tell her the news.', 'If I see her, I will tell her the news.', 'لا نستخدم will بعد if في جملة الشرط.'),
            X.writing('اكتب ثلاث جمل عن خطة لموقف محتمل (غضب، تأخر، فقدان شيء) مستخدماً If + مضارع بسيط + will.', 12, ['if', 'will'], 'If I feel tired at night, I will stop studying and sleep early. If I miss the bus, I will call my father. If it rains tomorrow, we will stay at home.', 'جملة الشرط بعد if بالمضارع البسيط، والنتيجة بـ will + مصدر.'),
            X.speaking('انطق الجملة بوضوح مع فصل جملتي الشرط والنتيجة:', 'If I feel angry, I will leave the room and take five deep breaths.', 'خذ نفساً قصيراً عند الفاصلة، وأبرز will مع الفعل.')
          ],
          homework: 'اكتب خطتك الشخصية في أربع جمل: ماذا ستفعل إذا واجهت موقفاً صعباً في الدراسة أو البيت؟ مستخدماً الجملة الشرطية الأولى. ثم شاهد القصة التاسعة في A2 عند 40:49:14.'
        }),

        L('هاتف المكتب: must / mustn\'t', 'The Office Phone: must / mustn\'t', {
          story: { n: 10, t: 148480, titleEn: 'The Office Phone', titleAr: 'هاتف المكتب', book: 'Ego Is the Enemy', rule: 'must / mustn\'t' },
          objectives: [
            'استخدام must + مصدر للتعبير عن الإلزام والقواعد المهمة.',
            'استخدام mustn\'t + مصدر للتعبير عن المنع والتحذير.',
            'التمييز بين mustn\'t (ممنوع) و don\'t have to (ليس ضرورياً).',
            'كتابة قواعد عمل أو صف بجمل قصيرة وواضحة.'
          ],
          sections: [
            S('must / mustn\'t: القواعد والمنع', [
              'نستخدم must + مصدر للتعبير عن الإلزام أو القاعدة المهمة: Workers must answer the phone before the third ring. Everyone must follow the rules. و must لا تتغير مع الفاعل: He must wait (وليس musts).',
              'ونستخدم mustn\'t (must not) + مصدر للتعبير عن شيء ممنوع أو خطير: You mustn\'t smoke here. Managers mustn\'t think they are above the rules.',
              'فرق مهم: mustn\'t = ممنوع (لا تفعل ذلك!). أما don\'t have to = ليس ضرورياً (يمكنك أن تفعله أو لا): You don\'t have to come early, but you mustn\'t be late. ولا نستخدم to بعد must: (خطأ) You must to go → You must go.'
            ]),
            S('قصة قصيرة: هاتف المكتب', [
              'On his first day, a new manager named Ziad puts his feet on the desk and talks about his old success. He thinks rules are for small people. But there is one rule in the office: workers must answer the office phone before the third ring. Ziad does not like this rule. "I am a manager," he thinks. "I mustn\'t answer phones." So when the office phone rings, he ignores it. At the fourth ring, the company\'s biggest client hangs up. The owner comes out of her office. "In this office," she says, "everyone must answer the phone, and managers mustn\'t think they are above the rules." Ziad feels small. From that day, he answers the phone before the third ring, and he mustn\'t forget what he learned: ego must not sit at the manager\'s desk.',
              'في يومه الأول، يضع مدير جديد اسمه زياد قدميه على المكتب ويتحدث عن نجاحه القديم. يظن أن القواعد للناس الصغار. لكن هناك قاعدة واحدة في المكتب: على العمال الرد على هاتف المكتب قبل الرنة الثالثة. زياد لا يحب هذه القاعدة. يفكر: «أنا مدير. لا يجوز أن أرد على الهواتف». لذلك عندما يرن هاتف المكتب، يتجاهله. عند الرنة الرابعة، يغلق أكبر عميل للشركة الخط. تخرج صاحبة الشركة من مكتبها. تقول: «في هذا المكتب، يجب على الجميع الرد على الهاتف، ولا يجوز للمديرين أن يظنوا أنهم فوق القواعد». يشعر زياد بأنه صغير. ومنذ ذلك اليوم، يرد على الهاتف قبل الرنة الثالثة، ولا يجوز أن ينسى ما تعلمه: الغرور لا يجوز أن يجلس على مكتب المدير.',
              'لاحظ: must answer / must follow (إلزام)، must not answer / mustn\'t forget (منع)، mustn\'t think / must not sit (منع).'
            ])
          ],
          examples: [
            E('Workers must answer the phone before the third ring.', 'على العمال الرد على الهاتف قبل الرنة الثالثة.', 'must + مصدر للإلزام'),
            E('You mustn\'t be late for the meeting.', 'ممنوع أن تتأخر عن الاجتماع.', 'mustn\'t = ممنوع'),
            E('He must follow the rules like everyone.', 'يجب أن يتبع القواعد مثل الجميع.', 'must بلا s مع he'),
            E('You don\'t have to wear a tie.', 'لست مضطراً لارتداء ربطة عنق.', 'ليس ضرورياً'),
            E('We mustn\'t forget this lesson.', 'لا يجوز أن ننسى هذا الدرس.', 'mustn\'t للنفي')
          ],
          pron: [
            P('answer', '/ˈænsər/', 'آن-سَر', 'w صامتة'),
            P('rule', '/ruːl/', 'رول', 'الحركة /uː/ طويلة'),
            P('ignore', '/ɪɡˈnɔːr/', 'إگ-نور', 'النبر على الثاني'),
            P('client', '/ˈklaɪənt/', 'كلاي-أِنت', 'النبر على الأول'),
            P('owner', '/ˈoʊnər/', 'أو-نَر', 'النبر على الأول')
          ],
          vocab: [
            V('rule', 'قاعدة', 'اسم', '/ruːl/', 'Everyone must follow the rules.', 'يجب أن يتبع الجميع القواعد.'),
            V('answer', 'يجيب / يرد', 'فعل', '/ˈænsər/', 'Answer the phone, please.', 'أجب عن الهاتف من فضلك.'),
            V('ignore', 'يتجاهل', 'فعل', '/ɪɡˈnɔːr/', 'He ignored the office phone.', 'تجاهل هاتف المكتب.'),
            V('client', 'عميل', 'اسم', '/ˈklaɪənt/', 'The company lost its biggest client.', 'فقدت الشركة أكبر عميل لها.'),
            V('owner', 'مالك / صاحبة الشركة', 'اسم', '/ˈoʊnər/', 'The owner came out of her office.', 'خرجت صاحبة الشركة من مكتبها.'),
            V('ego', 'الأنا / الغرور', 'اسم', '/ˈiːɡoʊ/', 'He must not let his ego decide.', 'لا يجوز أن يدع غروره يقرر.'),
            V('desk', 'مكتب', 'اسم', '/desk/', 'He put his feet on the desk.', 'وضع قدميه على المكتب.'),
            V('ring', 'رنّة', 'اسم', '/rɪŋ/', 'Answer before the third ring.', 'أجب قبل الرنة الثالثة.')
          ],
          grammar: [
            G('must / mustn\'t', 'must / mustn\'t', [
              'must + مصدر: إلزام أو قاعدة مهمة: You must stop at a red light. He must answer the phone. (بلا to وبلا s مع he/she).',
              'mustn\'t + مصدر: ممنوع / لا يجوز: You mustn\'t smoke here. Employees mustn\'t ignore clients.',
              'الفرق عن don\'t have to: mustn\'t = ممنوع، أما don\'t have to = ليس ضرورياً: You don\'t have to stay, but you mustn\'t be late.'
            ], [
              E('Students must bring their books.', 'على الطلاب إحضار كتبهم.', 'قاعدة مهمة'),
              E('You mustn\'t park in front of the door.', 'ممنوع الوقوف أمام الباب.', 'منع')
            ])
          ],
          mistakes: [
            M('You must to answer the phone.', 'You must answer the phone.', 'بعد must يأتي الفعل في المصدر بلا to.'),
            M('He musts follow the rules.', 'He must follow the rules.', 'must لا تأخذ s مع he/she.'),
            M('You mustn\'t come early if you are busy.', 'You don\'t have to come early if you are busy.', 'المعنى «ليس ضرورياً» → don\'t have to لا mustn\'t.'),
            M('She mustn\'t to ignore the client.', 'She mustn\'t ignore the client.', 'بعد mustn\'t يأتي المصدر بلا to.')
          ],
          dialogues: [
            DLG('زياد وصاحبة الشركة', 'بعد أن أضاعت الشركة أكبر عميل لها.', [
              ['صاحبة الشركة', 'Ziad, why didn\'t you answer the office phone?', 'زياد، لماذا لم تجب عن هاتف المكتب؟'],
              ['زياد', 'I am a manager. I thought managers mustn\'t answer phones.', 'أنا مدير. ظننت أنه ممنوع على المديرين الرد على الهواتف.'],
              ['صاحبة الشركة', 'That is a big mistake. Everyone here must answer before the third ring.', 'هذا خطأ كبير. يجب على الجميع هنا الرد قبل الرنة الثالثة.'],
              ['زياد', 'But I must not waste my time on phone calls.', 'لكن لا يجوز أن أضيع وقتي في المكالمات الهاتفية.'],
              ['صاحبة الشركة', 'We lost our biggest client because of that call. You must understand your ego.', 'لقد فقدنا أكبر عميل لنا بسبب تلك المكالمة. يجب أن تفهم غرورك.'],
              ['زياد', 'You are right. From today, I must follow the rules like everyone else.', 'أنت على حق. من اليوم، يجب أن أتبع القواعد مثل أي شخص آخر.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: You ____ smoke in the hospital. It is against the rules.', ['must', 'mustn\'t', 'don\'t have to', 'have to'], 1, 'التدخين في المستشفى ممنوع → mustn\'t.'),
            X.mcq('vocabulary', 'ما معنى «client»؟', ['عميل', 'مدير', 'موظف', 'جار'], 0, 'client = عميل يتعامل مع الشركة.'),
            X.fill('grammar', 'أكمل بـ must / mustn\'t:', 'Everyone ____ answer the office phone before the third ring.', 'must', 'قاعدة إلزامية → must + مصدر.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['You', 'mustn\'t', 'forget', 'to', 'answer', 'the', 'phone.'], 'mustn\'t + مصدر + باقي الجملة.'),
            X.translate('ترجم إلى الإنجليزية: «يجب أن تتبع قواعد المكتب.»', 'You must follow the office rules.', 'must + مصدر للتعبير عن الإلزام.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Workers must answer the phone before the third ring, and managers mustn\'t ignore it.', ['على العمال الرد على الهاتف قبل الرنة الثالثة وممنوع على المديرين تجاهله', 'على المديرين الرد على الهاتف فقط', 'ممنوع على العمال الرد على الهاتف قبل الرنة الثالثة', 'يمكن للعمال تجاهل الهاتف بعد الرنة الثالثة'], 0, 'must answer = يجب الرد، mustn\'t ignore = ممنوع التجاهل.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'You must to follow the rules.', 'You must follow the rules.', 'بعد must يأتي المصدر بلا to.'),
            X.writing('اكتب ثلاث قواعد لصفك أو مكان عملك: قاعدتان بـ must وقاعدة بـ mustn\'t.', 10, ['must', 'mustn\'t'], 'Students must arrive on time. They must bring their books, and they mustn\'t use their phones in class.', 'must للإلزام و mustn\'t للمنع.'),
            X.speaking('انطق الجملة بنبرة حاسمة للقواعد:', 'Workers must answer the phone before the third ring, and they mustn\'t ignore a client.', 'أبرز must و mustn\'t بنبرة واضحة وحاسمة.')
          ],
          homework: 'اكتب خمس قواعد لمكان عملك أو صفك بالإنجليزية مستخدماً must و mustn\'t. ثم شاهد القصة العاشرة في A2 عند 41:14:40.'
        })
      ]
    },
    /* ================= a2-t3: الدورة الثالثة — القصص 11–15 ================= */
    {
      id: 'a2-t3', slug: 'a2-cycle-3-possibility-comparison', icon: 'layers', color: '#3B82F6',
      ar: 'الدورة الثالثة: الاحتمال والمقارنة والوصف', en: 'Cycle 3: Possibility, Comparison & Description',
      desc: 'القصص 11–15 من الفيديو: أربعة من خمسة، حلاقة العشر دقائق، انتهى ثم لم ينتهِ، التخمين، أحب التحدي — مع might/may، و as...as، و enough/too، و so/such، وصفات -ed/-ing.',
      lessons: [
        L('أربعة من خمسة: might / may', 'Four Out of Five: might / may', {
          story: { n: 11, t: 150084, titleEn: 'Four Out of Five', titleAr: 'أربعة من خمسة', book: 'Ultralearning', rule: 'might / may' },
          objectives: [
            'استخدام might و may + مصدر للتعبير عن احتمال في الحاضر أو المستقبل.',
            'معرفة أن might/may لا تتغيران مع الفاعل ولا يأتي بعدهما to.',
            'التمييز بين will (شبه مؤكد) و may/might (احتمال) و must (شبه مؤكد).',
            'استخدام May I...? لطلب الإذن المهذب.'
          ],
          sections: [
            S('might / may: ربما... قد...', [
              'نستخدم might و may + مصدر للتعبير عن احتمال (شيء ممكن لكنه غير مؤكد): You might fail. This may be the right path. وهما لا يتغيران مع الفاعل: He might come. She may agree. (بلا s وبلا to).',
              'الاحتمال: will = شبه مؤكد، may/might = ممكن وغير مؤكد، must = شبه مؤكد (يقين). مثال: He will come (شبه مؤكد). He may come (ربما). He must be at home (لا بد أنه في البيت).',
              'النفي: might not / may not + مصدر: She might not agree. He may not come. والسؤال: May I...? = هل يمكنني...؟ (طلب مهذب): May I ask a question? — Yes, you may. / No, you may not.',
              'تعبير بديل شائع: Maybe + فاعل + فعل = ربما: Maybe she will agree. = She may agree.'
            ]),
            S('قصة قصيرة: أربعة من خمسة', [
              'Lina wants to learn to draw in thirty days. Her friends laugh: "You might fail!" But Lina makes a plan. She asks five artists one question: "What are the four most important skills in drawing?" Four out of five artists give the same answer: shapes, light, shadow and daily practice. Lina thinks: "If four out of five experts agree, this may be the right path." She practices for one hour every morning. Some days she may feel tired, and she might want to stop, but she remembers the five answers. After thirty days, she shows her drawings at school. "You may not be a professional yet," her teacher says, "but you might become one sooner than you think." Lina smiles. Four out of five experts were right.',
              'تريد لينا أن تتعلم الرسم في ثلاثين يوماً. يضحك أصدقاؤها: «قد تفشلين!» لكن لينا تضع خطة. تسأل خمسة فنانين سؤالاً واحداً: «ما أهم أربع مهارات في الرسم؟» أربعة من كل خمسة فنانين يعطون الجواب نفسه: الأشكال، والضوء، والظل، والتمرين اليومي. تفكر لينا: «إذا اتفق أربعة من خمسة خبراء، فقد يكون هذا هو الطريق الصحيح». تتمرن ساعة كل صباح. في بعض الأيام قد تشعر بالتعب، وقد تريد التوقف، لكنها تتذكر الإجابات الخمس. بعد ثلاثين يوماً، تعرض رسوماتها في المدرسة. تقول معلمتها: «قد لا تكونين محترفة بعد، لكنك قد تصبحين كذلك أسرع مما تظنين». تبتسم لينا. كان الأربعة من الخمسة على حق.',
              'لاحظ: might fail (ربما تفشل)، may be (قد يكون)، may feel / might want (احتمال)، may not be (قد لا تكون)، might become (قد تصبح).'
            ])
          ],
          examples: [
            E('You might fail, but you can try again.', 'قد تفشل، لكنك تستطيع المحاولة مرة أخرى.', 'might + مصدر للاحتمال'),
            E('Four out of five experts agree; this may be the right path.', 'أربعة من خمسة خبراء يتفقون؛ قد يكون هذا الطريق الصحيح.', 'may + مصدر'),
            E('She may not like the idea.', 'قد لا تعجبها الفكرة.', 'النفي may not'),
            E('May I ask a question? — Yes, you may.', 'هل يمكنني طرح سؤال؟ — نعم يمكنك.', 'طلب الإذن المهذب'),
            E('He might come later, but I am not sure.', 'قد يأتي لاحقاً، لكنني لست متأكداً.', 'احتمال غير مؤكد')
          ],
          pron: [
            P('might', '/maɪt/', 'مايت', 'gh صامتة'),
            P('may', '/meɪ/', 'مَي', 'الحركة /eɪ/'),
            P('expert', '/ˈekspɜːrt/', 'إك-سپيرت', 'اسم: النبر على الأول'),
            P('fail', '/feɪl/', 'فَيل', 'الحركة /eɪ/'),
            P('professional', '/prəˈfeʃənəl/', 'پرَ-فِش-نَل', 'النبر على المقطع الثاني')
          ],
          vocab: [
            V('expert', 'خبير', 'اسم', '/ˈekspɜːrt/', 'Four out of five experts agree.', 'أربعة من خمسة خبراء يتفقون.'),
            V('fail', 'يفشل', 'فعل', '/feɪl/', 'You might fail at first.', 'قد تفشل في البداية.'),
            V('agree', 'يتفق', 'فعل', '/əˈɡriː/', 'The five artists do not all agree.', 'الفنانون الخمسة لا يتفقون جميعاً.'),
            V('path', 'طريق / مسار', 'اسم', '/pæθ/', 'This may be the right path.', 'قد يكون هذا هو المسار الصحيح.'),
            V('skill', 'مهارة', 'اسم', '/skɪl/', 'Drawing needs daily practice.', 'الرسم يحتاج تمريناً يومياً.'),
            V('daily', 'يومي', 'صفة', '/ˈdeɪli/', 'Daily practice is the secret.', 'التمرين اليومي هو السر.'),
            V('professional', 'محترف', 'صفة / اسم', '/prəˈfeʃənəl/', 'You may become a professional one day.', 'قد تصبح محترفاً يوماً ما.'),
            V('challenge', 'تحدٍّ', 'اسم', '/ˈtʃælɪndʒ/', 'Learning to draw in thirty days is a challenge.', 'تعلم الرسم في ثلاثين يوماً تحدٍّ.')
          ],
          grammar: [
            G('might / may', 'might / may', [
              'might / may + مصدر = ربما / قد: You might fail. This may be the right path. (بلا to وبلا s مع he/she/it).',
              'الاحتمال: will = شبه مؤكد، may/might = ممكن وغير مؤكد، must = شبه مؤكد. والنفي: may not / might not + مصدر: She may not agree.',
              'طلب الإذن المهذب: May I ask a question? — Yes, you may. / No, you may not. و Maybe + جملة = ربما: Maybe she will agree.'
            ], [
              E('She may join us later.', 'قد تنضم إلينا لاحقاً.', 'احتمال'),
              E('It might rain this evening.', 'قد تمطر هذا المساء.', 'احتمال غير مؤكد')
            ])
          ],
          mistakes: [
            M('He mights come later.', 'He might come later.', 'might لا تأخذ s مع he/she.'),
            M('She may to be late.', 'She may be late.', 'بعد may/might يأتي المصدر بلا to.'),
            M('You will fail, maybe.', 'You might fail.', 'عندما لا تكون متأكداً نستخدم might/may لا will.'),
            M('May I to ask a question?', 'May I ask a question?', 'بعد may في طلب الإذن يأتي الفاعل ثم المصدر.')
          ],
          dialogues: [
            DLG('لينا وصديقتها', 'قبل بدء تحدّي الرسم في ثلاثين يوماً.', [
              ['الصديقة', 'Lina, are you really going to draw every day for thirty days?', 'لينا، هل سترسمين فعلاً كل يوم لمدة ثلاثين يوماً؟'],
              ['لينا', 'Yes! I might fail, but I want to try.', 'نعم! ربما أفشل، لكنني أريد المحاولة.'],
              ['الصديقة', 'What may happen if you get tired?', 'ماذا قد يحدث إذا تعبتِ؟'],
              ['لينا', 'I may feel tired, but I will remember my plan and continue.', 'قد أشعر بالتعب، لكنني سأتذكر خطتي وأكمل.'],
              ['الصديقة', 'May I see your first drawing?', 'هل يمكنني رؤية رسمك الأول؟'],
              ['لينا', 'Of course you may. And you might even like it!', 'بالطبع يمكنك. وربما سيعجبك أيضاً!']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: Take an umbrella. It ____ rain later.', ['will', 'might', 'must', 'is'], 1, 'احتمال غير مؤكد → might + مصدر.'),
            X.mcq('vocabulary', 'ما معنى «agree»؟', ['يتفق', 'يعارض', 'ينسى', 'يخاف'], 0, 'agree = يتفق في الرأي.'),
            X.fill('grammar', 'أكمل بفعل ناقص مناسب للتعبير عن الاحتمال:', 'He ____ come later, but I am not sure.', 'might', 'الاحتمال غير المؤكد: might + مصدر.', ['may']),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['She', 'may', 'join', 'us', 'later.'], 'may + مصدر + باقي الجملة.'),
            X.translate('ترجم إلى الإنجليزية: «قد تمطر هذا المساء.»', 'It might rain this evening.', 'احتمال → might + مصدر.', ['It may rain this evening.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'You might fail at first, but practice may make you a professional sooner than you think.', ['قد تفشل في البداية لكن التمرين قد يجعلك محترفاً أسرع مما تظن', 'ستفشل حتماً ولن تصبح محترفاً أبداً', 'التمرين سيجعلك محترفاً منذ اليوم الأول', 'قد تنجح دون أي تمرين'], 0, 'might fail = قد تفشل، may make = قد يجعل.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'He mights come later.', 'He might come later.', 'might لا تأخذ s مع he/she.'),
            X.writing('اكتب ثلاث جمل عن أهدافك مستخدماً might أو may للتعبير عن الاحتمالات.', 10, ['might', 'may'], 'I might become a doctor one day, and I may study abroad. I might also write a book. My plans may change, but I will keep learning.', 'might و may + مصدر للتعبير عن الاحتمال.'),
            X.speaking('انطق الجملة موضحاً الفرق بين might و may:', 'You might fail, but four out of five experts agree: practice may make you successful.', 'might تُنطق /maɪt/ مع t واضحة، و may /meɪ/ مفتوحة.')
          ],
          homework: 'اكتب ثلاث احتمالات لمستقبلك (دراسة، عمل، سفر) مستخدماً might و may. ثم شاهد القصة الحادية عشرة في A2 عند 41:41:24.'
        }),

        L('حلاقة العشر دقائق: as ... as', 'The 10-Minute Haircut: as ... as', {
          story: { n: 12, t: 151771, titleEn: 'The 10-Minute Haircut', titleAr: 'حلاقة العشر دقائق', book: 'Blue Ocean Strategy', rule: 'as ... as' },
          objectives: [
            'تكوين المقارنة بالمساواة: as + صفة/ظرف + as.',
            'صياغة النفي not as + صفة + as بمعنى «أقل من».',
            'استخدام as ... as في وصف الخدمات والأشخاص والأشياء.',
            'تجنب وضع صيغة المقارنة (er) بعد as.'
          ],
          sections: [
            S('as ... as: بنفس الدرجة', [
              'للمقارنة بالمساواة (شيئان متساويان في صفة) نستخدم as + صفة + as: His haircut is as fast as a cup of coffee. The small shop is as busy as the large shop.',
              'وللنفي (أقل من) نستخدم not as + صفة + as: His shop is not as big as the first one. This chair is not as comfortable as that one. أي ليست بنفس الكبر أو الراحة.',
              'بين as و as نضع الصفة أو الظرف في صورته الأساسية بلا er: as fast as، as good as، as carefully as. ولا نقول: (خطأ) as faster as. والسؤال: Is this shop as good as the first one? — Yes, it is. / No, it isn\'t.'
            ]),
            S('قصة قصيرة: حلاقة العشر دقائق', [
              'Two barbers open shops in the same street. The first barber has a big shop and a fancy mirror. He takes forty minutes for one haircut and charges twenty dollars. The second barber has a small chair, a simple mirror and one rule: a haircut in ten minutes. His shop is not as big as the first one, and his chair is not as comfortable. But his price is half, and his service is just as good. Busy customers do not want to wait. "This haircut is as fast as a cup of coffee," one customer says. "And it is as neat as the expensive one." Soon the small shop is as busy as the large one, and the second barber earns more money. He smiles: "I am not as slow as they think. I am just as smart as I need to be."',
              'يفتح حلاقان متجرين في الشارع نفسه. الحلاق الأول لديه متجر كبير ومرآة فاخرة. يستغرق أربعين دقيقة للحلاقة الواحدة ويتقاضى عشرين دولاراً. الحلاق الثاني لديه كرسي صغير ومرآة بسيطة وقاعدة واحدة: حلاقة في عشر دقائق. متجره ليس كبيراً مثل متجر الأول، وكرسيه ليس مريحاً مثله. لكن سعره نصف السعر، وخدمته جيدة تماماً مثله. الزبائن المشغولون لا يريدون الانتظار. يقول أحد الزبائن: «هذه الحلاقة سريعة مثل فنجان قهوة، وهي أنيقة مثل الحلاقة الغالية». وسرعان ما يصبح المتجر الصغير مزدحماً مثل المتجر الكبير، ويكسب الحلاق الثاني مالاً أكثر. يبتسم: «أنا لست بطيئاً كما يظنون. أنا ذكي تماماً بقدر ما أحتاج».',
              'لاحظ: is not as big as، is not as comfortable، as fast as، as neat as، as busy as، as slow as، as smart as — التركيب دائماً as + صفة أساسية + as.'
            ])
          ],
          examples: [
            E('His haircut is as fast as a cup of coffee.', 'حلاقته سريعة مثل فنجان قهوة.', 'as + صفة + as للمساواة'),
            E('His shop is not as big as the first one.', 'متجره ليس كبيراً مثل المتجر الأول.', 'not as + صفة + as'),
            E('The small chair is not as comfortable as the big one.', 'الكرسي الصغير ليس مريحاً مثل الكبير.', 'نفي المقارنة بالمساواة'),
            E('Is this service as good as the expensive one?', 'هل هذه الخدمة جيدة مثل الخدمة الغالية؟', 'سؤال بـ as ... as'),
            E('The second barber works as cleverly as a businessman.', 'الحلاق الثاني يعمل بذكاء مثل رجل أعمال.', 'as + ظرف + as')
          ],
          pron: [
            P('barber', '/ˈbɑːrbər/', 'بار-بَر', 'النبر على الأول'),
            P('comfortable', '/ˈkʌmftərbəl/', 'كَمف-تَر-بَل', 'النبر على المقطع الأول'),
            P('expensive', '/ɪkˈspensɪv/', 'إك-سپين-سِڤ', 'النبر على الثاني'),
            P('neat', '/niːt/', 'نيت', 'الحركة /iː/ طويلة'),
            P('busy', '/ˈbɪzi/', 'بِ-زي', 'حرف u يُنطق /ɪ/')
          ],
          vocab: [
            V('haircut', 'حلاقة', 'اسم', '/ˈherkʌt/', 'The second barber gives a ten-minute haircut.', 'الحلاق الثاني يعطي حلاقة في عشر دقائق.'),
            V('barber', 'حلاق', 'اسم', '/ˈbɑːrbər/', 'Two barbers open shops in the same street.', 'يفتح حلاقان متجرين في الشارع نفسه.'),
            V('comfortable', 'مريح', 'صفة', '/ˈkʌmftərbəl/', 'His chair is not as comfortable.', 'كرسيه ليس مريحاً مثل الآخر.'),
            V('expensive', 'غالٍ', 'صفة', '/ɪkˈspensɪv/', 'It is as neat as the expensive one.', 'إنها أنيقة مثل الحلاقة الغالية.'),
            V('neat', 'أنيق / مرتب', 'صفة', '/niːt/', 'His haircut is always neat.', 'حلاقته أنيقة دائماً.'),
            V('busy', 'مزدحم / مشغول', 'صفة', '/ˈbɪzi/', 'Soon the small shop is as busy as the large one.', 'سرعان ما يصبح المتجر الصغير مزدحماً مثل الكبير.'),
            V('customer', 'زبون', 'اسم', '/ˈkʌstəmər/', 'Busy customers do not want to wait.', 'الزبائن المشغولون لا يريدون الانتظار.'),
            V('service', 'خدمة', 'اسم', '/ˈsɜːrvɪs/', 'His service is just as good.', 'خدمته جيدة تماماً مثل الأخرى.')
          ],
          grammar: [
            G('as ... as', 'as ... as', [
              'المساواة: as + صفة/ظرف أساسي + as: The haircut is as fast as a cup of coffee. He charges as much as the other barber.',
              'النفي: not as + صفة + as = أقل من: His shop is not as big as the first one. The chair is not as comfortable as the big one.',
              'الصفة تبقى في صورتها الأساسية بلا er: as good as (وليس as better as)، as fast as (وليس as faster as). والسؤال: Is it as good as...? — Yes, it is. / No, it isn\'t.'
            ], [
              E('This book is as interesting as that one.', 'هذا الكتاب مشوّق مثل ذاك.', 'مساواة'),
              E('My phone is not as new as yours.', 'هاتفي ليس جديداً مثل هاتفك.', 'نفي')
            ])
          ],
          mistakes: [
            M('This haircut is as faster as that one.', 'This haircut is as fast as that one.', 'بعد as نستخدم الصفة الأساسية بلا er.'),
            M('His shop is not as bigger as the first one.', 'His shop is not as big as the first one.', 'في النفي أيضاً as + صفة أساسية + as.'),
            M('My chair is as comfortable than yours.', 'My chair is as comfortable as yours.', 'مع as ... as نستخدم as الثانية لا than.'),
            M('The small shop is not so busy than the big one.', 'The small shop is not as busy as the big one.', 'النفي: not as ... as.')
          ],
          dialogues: [
            DLG('زبون والحلاق الثاني', 'في محل الحلاقة الصغير.', [
              ['الزبون', 'Excuse me, is your haircut as fast as people say?', 'عفواً، هل حلاقتك سريعة كما يقول الناس؟'],
              ['الحلاق', 'Yes! Ten minutes, and the result is as neat as any expensive salon.', 'نعم! عشر دقائق، والنتيجة أنيقة مثل أي صالون غالٍ.'],
              ['الزبون', 'But your shop is not as big as the shop across the street.', 'لكن محلك ليس كبيراً مثل المحل المقابل في الشارع.'],
              ['الحلاق', 'That is true, and my chair is not as comfortable as his. But my price is as fair as it can be.', 'هذا صحيح، وكرسيي ليس مريحاً مثل كرسيه. لكن سعري عادل قدر الإمكان.'],
              ['الزبون', 'Then I will try it. Is it as good as the expensive one?', 'إذن سأجربه. هل هو جيد مثل الحلاقة الغالية؟'],
              ['الحلاق', 'Ten minutes, and you will judge for yourself!', 'عشر دقائق، وستحكم بنفسك!']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: My bag is not ____ yours.', ['as heavy than', 'as heavy as', 'so heavy than', 'as heavier as'], 1, 'النفي: not as + صفة أساسية + as.'),
            X.mcq('vocabulary', 'ما معنى «neat»؟', ['أنيق / مرتب', 'غالٍ', 'سريع', 'مزدحم'], 0, 'neat = أنيق ومرتب.'),
            X.fill('grammar', 'أكمل بالكلمة الصحيحة (as / than):', 'This haircut is as fast ____ a cup of coffee.', 'as', 'التركيب: as + صفة + as.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['His', 'shop', 'is', 'not', 'as', 'big', 'as', 'the', 'first', 'one.'], 'not + as + صفة + as + الاسم.'),
            X.translate('ترجم إلى الإنجليزية: «محله ليس كبيراً مثل محلي.»', 'His shop is not as big as my shop.', 'النفي: is not as + صفة + as.', ['His shop isn\'t as big as my shop.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'The small shop is not as big as the first one, but its haircut is just as good.', ['المتجر الصغير ليس كبيراً مثل الأول لكن حلاقته جيدة تماماً مثله', 'المتجر الصغير أكبر من المتجر الأول وحلاقته أفضل', 'المتجر الأول أصغر وحلاقته أسوأ', 'المتجران كبيران وحلاقتهما سيئة'], 0, 'not as big as = ليس كبيراً مثل، just as good = جيدة تماماً مثل.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'This haircut is as faster as that one.', 'This haircut is as fast as that one.', 'بعد as نستخدم الصفة الأساسية بلا er.'),
            X.writing('اكتب ثلاث جمل تقارن فيها بين شيئين (هاتفين، مطعمين، مدينتين) مستخدماً as ... as و not as ... as.', 12, ['as', 'not'], 'My phone is as fast as my brother\'s phone, but it is not as expensive as his. My city is not as big as Cairo, but it is as quiet as a small village.', 'as + صفة أساسية + as للمساواة، و not as ... as للنفي.'),
            X.speaking('انطق الجملة موضحاً النفي في not as:', 'His shop is not as big as the first one, but his haircut is just as good.', 'أبرز not قبل as الأولى، وضع النبر على big و good.')
          ],
          homework: 'اكتب فقرة من خمس جمل تقارن فيها بين مطعمين أو متجرين تعرفهما مستخدماً as ... as و not as ... as. ثم شاهد القصة الثانية عشرة في A2 عند 42:09:31.'
        }),

        L('انتهى، ثم لم ينتهِ: enough / too', 'Finished, Then Not: enough / too', {
          story: { n: 13, t: 153411, titleEn: 'Finished, Then Not', titleAr: 'انتهى، ثم لم ينتهِ', book: 'Steve Jobs', rule: 'enough / too' },
          objectives: [
            'استخدام enough بعد الصفة/الظرف وقبل الاسم بمعنى «كافٍ».',
            'استخدام too قبل الصفة/الظرف بمعنى «أكثر من اللازم».',
            'صياغة too + صفة + to + مصدر و صفة + enough + to + مصدر.',
            'استخدام too much / too many مع الأسماء بشكل صحيح.'
          ],
          sections: [
            S('enough / too: كافٍ أم أكثر من اللازم؟', [
              'enough تعني «كافٍ»: تأتي بعد الصفة أو الظرف (good enough، fast enough) وقبل الاسم (enough money، enough time). مثال: It was good enough to show in a shop. We have enough time.',
              'too تعني «أكثر من اللازم» وتأتي قبل الصفة أو الظرف (too difficult، too expensive). مثال: It was too difficult to use. It was not too expensive for a family.',
              'مع المصدر: too + صفة + to + مصدر = أكثر من اللازم لـ: It was too difficult to use. أما صفة + enough + to + مصدر = كافٍ لـ: It was simple enough for a child to use.',
              'مع الأسماء: too much + اسم غير معدود (too much noise)، too many + اسم جمع (too many people)، enough + اسم (enough money). ولا نقول: (خطأ) enough fast → fast enough.'
            ]),
            S('قصة قصيرة: انتهى، ثم لم ينتهِ', [
              'In 1976, Steve Jobs and Steve Wozniak built a small computer in a garage. The Apple I was finished, and it was good enough to show in a local shop. But it was not fast enough for ordinary people, and it was too difficult to use. It had no screen and no keyboard. The friends asked: "Is this enough to change the world?" "No," said Steve. "It is good, but we can do better." They worked day and night. Two years later, the Apple II was ready. It was simple enough for a child, and it was not too expensive for a family. It had a beautiful case, a screen and a keyboard. The Apple I was a finished product, but it was not finished for Steve. He knew when "good" was not "good enough".',
              'في عام 1976، بنى ستيف جوبز وستيف وزنياك حاسوباً صغيراً في مرآب. كان جهاز آبل 1 منتهياً، وكان جيداً بما يكفي لعرضه في متجر محلي. لكنه لم يكن سريعاً بما يكفي للناس العاديين، وكان صعباً أكثر من اللازم للاستخدام. لم يكن له شاشة ولا لوحة مفاتيح. سأل الصديقان: «هل هذا كافٍ لتغيير العالم؟» قال ستيف: «لا. إنه جيد، لكننا نستطيع فعل ما هو أفضل». عملا ليلاً ونهاراً. بعد سنتين، كان جهاز آبل 2 جاهزاً. كان بسيطاً بما يكفي لطفل، ولم يكن غالياً أكثر من اللازم لأسرة. كان له هيكل جميل وشاشة ولوحة مفاتيح. كان آبل 1 منتجاً منتهياً، لكنه لم يكن منتهياً بالنسبة لستيف. كان يعرف متى لا تكون كلمة «جيد» كافية.',
              'لاحظ: good enough (كافٍ)، not fast enough (غير سريع بما يكفي)، too difficult (صعب أكثر من اللازم)، not too expensive (ليس غالياً أكثر من اللازم)، simple enough، enough to change...'
            ])
          ],
          examples: [
            E('The Apple I was good enough to show in a shop.', 'كان آبل 1 جيداً بما يكفي لعرضه في متجر.', 'صفة + enough + to + مصدر'),
            E('It was not fast enough for ordinary people.', 'لم يكن سريعاً بما يكفي للناس العاديين.', 'not + صفة + enough'),
            E('It was too difficult to use.', 'كان صعباً أكثر من اللازم للاستخدام.', 'too + صفة + to + مصدر'),
            E('It was not too expensive for a family.', 'لم يكن غالياً أكثر من اللازم لأسرة.', 'not + too + صفة'),
            E('We do not have enough time to finish today.', 'ليس لدينا وقت كافٍ للإنهاء اليوم.', 'enough قبل الاسم')
          ],
          pron: [
            P('enough', '/ɪˈnʌf/', 'إ-نَف', 'gh تُنطق /f/'),
            P('difficult', '/ˈdɪfɪkəlt/', 'دِ-فِ-كَلت', 'النبر على الأول'),
            P('ordinary', '/ˈɔːrdəneri/', 'أور-دَ-نِري', 'النبر على الأول'),
            P('garage', '/ɡəˈrɑːʒ/', 'گَ-راج', 'النبر على الثاني والنهاية /ʒ/'),
            P('keyboard', '/ˈkiːbɔːrd/', 'كي-بورد', 'النبر على الأول')
          ],
          vocab: [
            V('enough', 'كافٍ', 'ظرف / صفة', '/ɪˈnʌf/', 'It was good enough to show in a shop.', 'كان جيداً بما يكفي لعرضه في متجر.'),
            V('difficult', 'صعب', 'صفة', '/ˈdɪfɪkəlt/', 'It was too difficult to use.', 'كان صعباً أكثر من اللازم للاستخدام.'),
            V('ordinary', 'عادي', 'صفة', '/ˈɔːrdəneri/', 'It was not fast enough for ordinary people.', 'لم يكن سريعاً بما يكفي للناس العاديين.'),
            V('keyboard', 'لوحة مفاتيح', 'اسم', '/ˈkiːbɔːrd/', 'The Apple I had no keyboard.', 'لم يكن لجهاز آبل 1 لوحة مفاتيح.'),
            V('screen', 'شاشة', 'اسم', '/skriːn/', 'The Apple II had a screen.', 'كان لجهاز آبل 2 شاشة.'),
            V('garage', 'مرآب', 'اسم', '/ɡəˈrɑːʒ/', 'They built it in a garage.', 'بنوه في مرآب.'),
            V('ready', 'جاهز', 'صفة', '/ˈredi/', 'Two years later, the Apple II was ready.', 'بعد سنتين، كان آبل 2 جاهزاً.'),
            V('product', 'منتج', 'اسم', '/ˈprɑːdʌkt/', 'The Apple I was a finished product.', 'كان آبل 1 منتجاً منتهياً.')
          ],
          grammar: [
            G('enough / too', 'enough / too', [
              'enough: بعد الصفة/الظرف (good enough، fast enough) وقبل الاسم (enough money). ومع المصدر: صفة + enough + to + مصدر: simple enough for a child to use.',
              'too: قبل الصفة/الظرف (too difficult، too expensive). ومع المصدر: too + صفة + to + مصدر: too difficult to use. ومع الأسماء: too much + غير معدود، too many + جمع.',
              'النفي: not + صفة + enough = ليس كافياً: not fast enough. و not + too + صفة = ليس زائداً عن اللازم: not too expensive.'
            ], [
              E('The soup is too hot to eat.', 'الشوربة ساخنة أكثر من اللازم لأكلها.', 'too + صفة + to + مصدر'),
              E('He is old enough to drive.', 'عمره كافٍ للقيادة.', 'صفة + enough + to + مصدر')
            ])
          ],
          mistakes: [
            M('It was enough fast for a child.', 'It was fast enough for a child.', 'enough تأتي بعد الصفة.'),
            M('We have money enough to buy it.', 'We have enough money to buy it.', 'enough تأتي قبل الاسم.'),
            M('It was too much difficult to use.', 'It was too difficult to use.', 'مع الصفة نستخدم too مباشرة بلا much.'),
            M('The box is too heavy for lift.', 'The box is too heavy to lift.', 'too + صفة + to + مصدر.')
          ],
          dialogues: [
            DLG('ستيف ووزنياك في المرآب', 'بعد الانتهاء من الكمبيوتر الأول Apple I.', [
              ['وزنياك', 'Steve, look! The Apple I is finished. Is it good enough to sell?', 'ستيف، انظر! جهاز آبل 1 انتهى. هل هو جيد بما يكفي لبيعه؟'],
              ['ستيف', 'It is good enough to show in a local shop, but it is not fast enough for ordinary people.', 'إنه جيد بما يكفي لعرضه في متجر محلي، لكنه ليس سريعاً بما يكفي للناس العاديين.'],
              ['وزنياك', 'And it is too difficult to use. It has no screen and no keyboard.', 'وهو صعب أكثر من اللازم للاستخدام. ليس له شاشة ولا لوحة مفاتيح.'],
              ['ستيف', 'We can do better. We need a computer that is simple enough for a child.', 'نستطيع فعل أفضل. نحتاج حاسوباً بسيطاً بما يكفي لطفل.'],
              ['وزنياك', 'But a good screen and a keyboard will be too expensive!', 'لكن الشاشة الجيدة ولوحة المفاتيح سيكونان غاليين أكثر من اللازم!'],
              ['ستيف', 'Not too expensive for a family if we work day and night. It is good, but it is not good enough yet.', 'ليسا غاليين أكثر من اللازم لأسرة إن عملنا ليلاً ونهاراً. إنه جيد، لكنه ليس جيداً بما يكفي بعد.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: The coffee is ____ hot to drink.', ['too', 'enough', 'much', 'many'], 0, 'too + صفة + to + مصدر = أكثر من اللازم.'),
            X.mcq('vocabulary', 'ما معنى «ordinary»؟', ['عادي', 'غريب', 'غالٍ', 'سريع'], 0, 'ordinary = عادي ليس خاصاً.'),
            X.fill('grammar', 'أكمل بالكلمة الصحيحة (enough / too):', 'The soup is ____ hot. I cannot eat it.', 'too', 'المعنى أكثر من اللازم → too قبل الصفة.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['It', 'was', 'too', 'difficult', 'to', 'use.'], 'too + صفة + to + مصدر.'),
            X.translate('ترجم إلى الإنجليزية: «الكمبيوتر ليس سريعاً بما يكفي.»', 'The computer is not fast enough.', 'صفة + enough بعد النفي.', ['The computer isn\'t fast enough.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'The Apple I was good enough to show in a shop, but it was too difficult to use.', ['كان آبل 1 جيداً بما يكفي لعرضه في متجر لكنه كان صعباً أكثر من اللازم للاستخدام', 'كان آبل 1 سيئاً جداً ولم يعرضوه في أي متجر', 'كان آبل 1 سهل الاستخدام وغالياً جداً', 'كان آبل 1 جاهزاً للبيع لكل أسرة'], 0, 'good enough = جيد بما يكفي، too difficult = صعب أكثر من اللازم.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'It was enough fast for a child.', 'It was fast enough for a child.', 'enough تأتي بعد الصفة لا قبلها.'),
            X.writing('اكتب ثلاث جمل عن شيء اشتريته أو تستخدمه: متى كان كافياً ومتى كان زائداً عن اللازم، مستخدماً enough و too.', 12, ['enough', 'too'], 'My old phone was not fast enough for games, and it was too small. I saved enough money and bought a new one. Now it is quiet enough for the library and not too expensive.', 'enough بعد الصفة وقبل الاسم، و too قبل الصفة.'),
            X.speaking('انطق الجملة موضحاً النبر على enough و too:', 'The computer was not fast enough for ordinary people, and it was too difficult to use.', 'أبرز too في بداية الوصف، وضع النبر على المقطع الثاني في enough.')
          ],
          homework: 'اكتب أربع جمل تصف هاتفك أو حاسوبك مستخدماً fast enough / too slow / enough memory / too expensive. ثم شاهد القصة الثالثة عشرة في A2 عند 42:36:51.'
        }),

        L('التخمين: so / such', 'The Guess: so / such', {
          story: { n: 14, t: 155181, titleEn: 'The Guess', titleAr: 'التخمين', book: 'Tiny Habits', rule: 'so / such' },
          objectives: [
            'استخدام so + صفة/ظرف للتعبير عن درجة عالية (بدون اسم بعدها).',
            'استخدام such + (a/an) + صفة + اسم للتعبير عن درجة عالية.',
            'صياغة النتيجة بـ so ... that و such ... that.',
            'استخدام so many/so much/so few/so little مع الأسماء.'
          ],
          sections: [
            S('so / such: إلى هذه الدرجة', [
              'نستخدم so + صفة/ظرف (بلا اسم بعدها): The book is so difficult. She reads so quickly. ونستخدم such + (a/an) + صفة + اسم: It is such a difficult book. They are such small goals.',
              'التركيب مع that للنتيجة: so + صفة + that + جملة: The goal is so small that nobody can say no. و such + (a/an) + صفة + اسم + that + جملة: It is such a good idea that everyone agrees.',
              'فرق سهل: إذا جاء اسم بعد الوصف نستخدم such، وإذا لم يأت اسم نستخدم so: so tired (بلا اسم) / such a tiring day (مع اسم). ولا نقول: (خطأ) so difficult book → such a difficult book.',
              'مع many/much/few/little نستخدم so: so many books، so much noise، so few friends.'
            ]),
            S('قصة قصيرة: التخمين', [
              'On Monday, a teacher makes a guess about her class. "You are so quiet today," she says. "It must be such a difficult book." The students laugh. "No, Miss," says one girl. "The book is not so difficult. We are just so tired because we watched a match last night." The teacher thinks about a new idea from a book on habits. She asks every student to read just one page after lunch. "One page is such a small goal," she says, "that nobody can say no." The next day, the whole class reads together. It is such a quiet and happy moment that the teacher smiles. "My first guess was so wrong," she says, "but this small habit is such a good idea!"',
              'في يوم الاثنين، تطلق المعلمة تخميناً عن صفها. تقول: «أنتم هادئون جداً اليوم. لا بد أن هذا الكتاب صعب إلى هذا الحد». يضحك الطلاب. تقول إحدى الطالبات: «لا يا آنسة. الكتاب ليس صعباً إلى هذا الحد. نحن فقط متعبون جداً لأننا شاهدنا مباراة الليلة الماضية». تفكر المعلمة في فكرة جديدة من كتاب عن العادات. تطلب من كل طالب أن يقرأ صفحة واحدة فقط بعد الغداء. تقول: «صفحة واحدة هدف صغير إلى درجة أن لا أحد يستطيع أن يقول لا». في اليوم التالي، يقرأ الصف كله معاً. إنها لحظة هادئة وسعيدة إلى درجة أن المعلمة تبتسم. تقول: «كان تخميني الأول خاطئاً إلى هذا الحد، لكن هذه العادة الصغيرة فكرة جيدة إلى هذا الحد!»',
              'لاحظ: so quiet / so tired / so difficult / so wrong (so + صفة بلا اسم)، such a difficult book / such a small goal / such a good idea (such + a + صفة + اسم)، so ... that، such ... that.'
            ])
          ],
          examples: [
            E('You are so quiet today.', 'أنتم هادئون جداً اليوم.', 'so + صفة بلا اسم'),
            E('It must be such a difficult book.', 'لا بد أنه كتاب صعب إلى هذا الحد.', 'such + a + صفة + اسم'),
            E('One page is such a small goal that nobody can say no.', 'صفحة واحدة هدف صغير إلى درجة أن لا أحد يستطيع الرفض.', 'such ... that للنتيجة'),
            E('The students are so tired that they cannot focus.', 'الطلاب متعبون إلى درجة أنهم لا يستطيعون التركيز.', 'so + صفة + that'),
            E('It was such a good idea that everyone agreed.', 'كانت فكرة جيدة إلى درجة أن الجميع وافقوا.', 'such ... that')
          ],
          pron: [
            P('guess', '/ɡes/', 'گِس', 'u صامتة'),
            P('quiet', '/ˈkwaɪət/', 'كواي-ت', 'النبر على المقطع الأول'),
            P('goal', '/ɡoʊl/', 'گول', 'الحركة /oʊ/'),
            P('habit', '/ˈhæbɪt/', 'ها-بِت', 'النبر على الأول'),
            P('laugh', '/læf/', 'لاف', 'gh تُنطق /f/')
          ],
          vocab: [
            V('guess', 'تخمين / يخمن', 'اسم / فعل', '/ɡes/', 'The teacher makes a guess about her class.', 'تطلق المعلمة تخميناً عن صفها.'),
            V('quiet', 'هادئ', 'صفة', '/ˈkwaɪət/', 'The class is so quiet today.', 'الصف هادئ جداً اليوم.'),
            V('goal', 'هدف', 'اسم', '/ɡoʊl/', 'One page is such a small goal.', 'صفحة واحدة هدف صغير.'),
            V('habit', 'عادة', 'اسم', '/ˈhæbɪt/', 'This small habit is a good idea.', 'هذه العادة الصغيرة فكرة جيدة.'),
            V('moment', 'لحظة', 'اسم', '/ˈmoʊmənt/', 'It is such a happy moment.', 'إنها لحظة سعيدة.'),
            V('laugh', 'يضحك', 'فعل', '/læf/', 'The students laugh at the guess.', 'يضحك الطلاب من التخمين.'),
            V('tired', 'متعب', 'صفة', '/ˈtaɪərd/', 'We are just so tired today.', 'نحن فقط متعبون جداً اليوم.'),
            V('page', 'صفحة', 'اسم', '/peɪdʒ/', 'Read one page after lunch.', 'اقرأ صفحة واحدة بعد الغداء.')
          ],
          grammar: [
            G('so / such', 'so / such', [
              'so + صفة/ظرف (بلا اسم): The book is so difficult. She runs so fast. such + (a/an) + صفة + اسم: It is such a difficult book. He is such a kind man.',
              'النتيجة: so + صفة + that: The goal is so small that nobody can say no. و such + (a/an) + صفة + اسم + that: It is such a good idea that everyone agreed.',
              'so many + جمع، so much + غير معدود، so few/so little: so many books، so much noise. ولا نقول: (خطأ) so difficult book → such a difficult book.'
            ], [
              E('The weather is so nice that we will walk home.', 'الجو جميل إلى درجة أننا سنمشي إلى البيت.', 'so + صفة + that'),
              E('She is such a patient teacher that everyone loves her.', 'إنها معلمة صبورة إلى درجة أن الجميع يحبها.', 'such + a + صفة + اسم + that')
            ])
          ],
          mistakes: [
            M('It is so difficult book.', 'It is such a difficult book.', 'مع الاسم المفرد نستخدم such a + صفة + اسم.'),
            M('They are such tired today.', 'They are so tired today.', 'إذا لم يأت اسم بعد الوصف نستخدم so.'),
            M('It was so a good idea.', 'It was such a good idea.', 'الترتيب: such + a + صفة + اسم.'),
            M('She has so much books.', 'She has so many books.', 'books جمع معدود → so many.')
          ],
          dialogues: [
            DLG('المعلمة والطالبة', 'في بداية الحصة بعد تخمين المعلمة.', [
              ['المعلمة', 'You are all so quiet today! It must be such a difficult lesson.', 'أنتم هادئون جداً اليوم! لا بد أن هذا الدرس صعب إلى هذا الحد.'],
              ['الطالبة', 'No, Miss! The lesson is not so difficult. We are just so tired.', 'لا يا آنسة! الدرس ليس صعباً إلى هذا الحد. نحن فقط متعبون جداً.'],
              ['المعلمة', 'Why are you so tired?', 'لماذا أنتم متعبون إلى هذا الحد؟'],
              ['الطالبة', 'We watched such an exciting match last night!', 'شاهدنا مباراة مثيرة جداً الليلة الماضية!'],
              ['المعلمة', 'I see. Then let us try such a small goal that nobody can refuse: one page now.', 'فهمت. إذن لنجرب هدفاً صغيراً جداً بحيث لا يستطيع أحد رفضه: صفحة واحدة الآن.'],
              ['الطالبة', 'That is such a good idea that even I can do it!', 'هذه فكرة جيدة إلى درجة أنني أنا أيضاً أستطيع فعلها!']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: It was ____ a good book that I read it twice.', ['so', 'such', 'very', 'too'], 1, 'such + a + صفة + اسم + that.'),
            X.mcq('vocabulary', 'ما معنى «guess»؟', ['تخمين / يخمن', 'هدف', 'عادة', 'لحظة'], 0, 'guess = تخمين أو يخمن.'),
            X.fill('grammar', 'أكمل بـ so / such:', 'The goal is ____ small that nobody can refuse.', 'so', 'قبل الصفة بلا اسم → so + صفة + that.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['It', 'was', 'such', 'a', 'quiet', 'and', 'happy', 'moment.'], 'such + a + صفة + اسم.'),
            X.translate('ترجم إلى الإنجليزية: «الكتاب صعب جداً لدرجة أنني لا أستطيع قراءته.»', 'The book is so difficult that I cannot read it.', 'so + صفة + that + جملة النتيجة.', ['The book is so difficult that I can\'t read it.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'One page is such a small goal that nobody can say no.', ['صفحة واحدة هدف صغير إلى درجة أن لا أحد يستطيع الرفض', 'صفحة واحدة هدف كبير لا يستطيع أحد تحقيقه', 'الكتاب صعب لأن الصفحات كثيرة', 'المعلمة تطلب من الطلاب قراءة كتاب كامل'], 0, 'such a small goal = هدف صغير جداً، that nobody can say no = لا أحد يستطيع الرفض.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'They are such tired after the match.', 'They are so tired after the match.', 'إذا لم يأت اسم بعد الوصف نستخدم so لا such.'),
            X.writing('اكتب ثلاث جمل عن شيء تراه مدهشاً أو متعباً أو صعباً مستخدماً so و such.', 12, ['so', 'such'], 'My English class is so interesting that I never look at the clock. We have such a good teacher that everyone asks questions. Yesterday I was so tired that I slept at nine.', 'so + صفة (بلا اسم)، such + a + صفة + اسم.'),
            X.speaking('انطق الجملة مع إبراز النتيجة في that:', 'The goal is so small that nobody can say no, and it is such a good idea for a new habit.', 'أبرز so small و such a good idea، وخفف that في النتيجة.')
          ],
          homework: 'اكتب فقرة من خمس جمل عن عادة صغيرة تريد بناءها، مستخدماً so و such. ثم شاهد القصة الرابعة عشرة في A2 عند 43:06:21.'
        }),

        L('أحب التحدي: صفات -ed / -ing', 'I Love a Challenge: -ed / -ing Adjectives', {
          story: { n: 15, t: 156798, titleEn: 'I Love a Challenge', titleAr: 'أحب التحدي', book: 'Mindset', rule: '-ed / -ing Adjectives' },
          objectives: [
            'التمييز بين الصفات المنتهية بـ -ed (شعور الشخص) والمنتهية بـ -ing (سبب الشعور).',
            'استخدام أزواج شائعة: interested/interesting، bored/boring، excited/exciting، tired/tiring، surprised/surprising.',
            'وصف مشاعر الأشخاص ومواقف التعلم بدقة.',
            'التعبير عن موقفك من التحديات والأخطاء بجمل صحيحة.'
          ],
          sections: [
            S('صفات -ed و -ing: شعورك أم السبب؟', [
              'الصفة المنتهية بـ -ed تصف شعور الشخص: Nora feels disappointed. Adam is excited. I am tired. He is interested in maths.',
              'الصفة المنتهية بـ -ing تصف الشيء أو الموقف الذي يسبب الشعور: The test is disappointing. The match is exciting. Maths is boring. That is surprising news.',
              'قاعدة بسيطة: -ed = كيف أشعر (شخص)، -ing = كيف هو الشيء (سبب). ولا نقول: (خطأ) I am boring with this book → I am bored with this book. ولا: (خطأ) The book is interested → The book is interesting.',
              'أزواج مهمة: interested / interesting، bored / boring، excited / exciting، tired / tiring، surprised / surprising، disappointed / disappointing، frustrated / frustrating، embarrassed / embarrassing.'
            ]),
            S('قصة قصيرة: أحب التحدي', [
              'Two students, Nora and Adam, get the same maths test back. Nora looks at her low score and feels disappointed. "This test is so disappointing," she says. "Maths is boring, and I am tired of it." Adam looks at his score and smiles. "This test is interesting! I love a challenge." Their teacher gives the class a puzzle that looks impossible. Nora feels frustrated and wants to stop. Adam is excited. He tries one new strategy, then another. "Mistakes are not embarrassing," he says. "They are teaching me something." After three weeks, Adam solves the puzzle. Nora watches him and feels surprised. "Maybe I was wrong," she says. "Maybe my brain can change." The next test is difficult, but this time she feels excited about the challenge.',
              'يحصل طالبان، نورا وآدم، على اختبار الرياضيات نفسه. تنظر نورا إلى درجتها المنخفضة وتشعر بالإحباط. تقول: «هذا الاختبار محبِط جداً. الرياضيات مملة، وقد تعبت منها». ينظر آدم إلى درجته ويبتسم: «هذا الاختبار مشوّق! أنا أحب التحدي». تعطي المعلمة الصف لغزاً يبدو مستحيلاً. تشعر نورا بالإحباط وتريد التوقف. آدم متحمس. يجرّب استراتيجية جديدة، ثم أخرى. يقول: «الأخطاء ليست محرجة. إنها تعلّمني شيئاً». بعد ثلاثة أسابيع، يحلّ آدم اللغز. تراقبه نورا وتشعر بالمفاجأة. تقول: «ربما كنت مخطئة. ربما يستطيع عقلي أن يتغير». الاختبار التالي صعب، لكنها هذه المرة تشعر بالحماس تجاه التحدي.',
              'لاحظ: feels disappointed / feels frustrated / is excited / feels surprised (شعور الشخص بـ -ed)، is so disappointing / is boring / is interesting / are not embarrassing (سبب الشعور بـ -ing).'
            ])
          ],
          examples: [
            E('Nora feels disappointed with her score.', 'تشعر نورا بالإحباط من درجتها.', 'شعور الشخص → disappointed'),
            E('The test is so disappointing.', 'الاختبار محبِط جداً.', 'سبب الشعور → disappointing'),
            E('Adam is excited about the challenge.', 'آدم متحمس للتحدي.', 'شعور الشخص → excited'),
            E('Maths is not boring when you learn a new strategy.', 'الرياضيات ليست مملة عندما تتعلم استراتيجية جديدة.', 'سبب الشعور → boring'),
            E('Mistakes are not embarrassing.', 'الأخطاء ليست محرجة.', 'سبب الشعور → embarrassing')
          ],
          pron: [
            P('challenge', '/ˈtʃælɪndʒ/', 'تشا-لِنج', 'النبر على الأول'),
            P('disappointed', '/ˌdɪsəˈpɔɪntɪd/', 'دِس-أَ-پوين-تِد', 'النبر على المقطع الثالث'),
            P('frustrated', '/ˈfrʌstreɪtɪd/', 'فرَس-ترَي-تِد', 'النبر على الأول'),
            P('excited', '/ɪkˈsaɪtɪd/', 'إك-ساي-تِد', 'النبر على الثاني'),
            P('embarrassing', '/ɪmˈbærəsɪŋ/', 'إم-با-رَ-سينگ', 'r مكررة والنبر على الثاني')
          ],
          vocab: [
            V('challenge', 'تحدٍّ', 'اسم', '/ˈtʃælɪndʒ/', 'I love a challenge.', 'أنا أحب التحدي.'),
            V('score', 'درجة / نتيجة', 'اسم', '/skɔːr/', 'Nora looks at her low score.', 'تنظر نورا إلى درجتها المنخفضة.'),
            V('puzzle', 'لغز', 'اسم', '/ˈpʌzl/', 'The teacher gives the class a puzzle.', 'تعطي المعلمة الصف لغزاً.'),
            V('strategy', 'استراتيجية', 'اسم', '/ˈstrætədʒi/', 'He tries one new strategy.', 'يجرّب استراتيجية جديدة.'),
            V('mistake', 'خطأ', 'اسم', '/mɪˈsteɪk/', 'Mistakes are not embarrassing.', 'الأخطاء ليست محرجة.'),
            V('embarrassing', 'محرج', 'صفة', '/ɪmˈbærəsɪŋ/', 'It is embarrassing to fail in front of others.', 'من المحرج أن تفشل أمام الآخرين.'),
            V('frustrated', 'محبَط', 'صفة', '/ˈfrʌstreɪtɪd/', 'Nora feels frustrated and wants to stop.', 'تشعر نورا بالإحباط وتريد التوقف.'),
            V('excited', 'متحمس', 'صفة', '/ɪkˈsaɪtɪd/', 'Adam is excited about the puzzle.', 'آدم متحمس للغز.')
          ],
          grammar: [
            G('-ed / -ing Adjectives', '-ed / -ing Adjectives', [
              'الصفة بـ -ed تصف شعور الشخص: I am bored. She is excited. He is tired. They are interested.',
              'الصفة بـ -ing تصف الشيء أو السبب: The lesson is boring. The game is exciting. This work is tiring. Maths is interesting.',
              'لا نخلط بينهما: (خطأ) I am boring in class → I am bored in class. (خطأ) The film is interested → The film is interesting. ونتذكر: -ed للشخص، -ing للشيء.'
            ], [
              E('I am interested in science.', 'أنا مهتم بالعلوم.', 'شعور الشخص'),
              E('Science is interesting.', 'العلم مشوّق.', 'صفة الشيء')
            ])
          ],
          mistakes: [
            M('I am boring in this class.', 'I am bored in this class.', 'شعور الطالب = bored وليس boring.'),
            M('The lesson is very bored.', 'The lesson is very boring.', 'الشيء المسبب للملل = boring.'),
            M('She is very exciting about the trip.', 'She is very excited about the trip.', 'شعور الشخص = excited.'),
            M('The puzzle is very frustrated.', 'The puzzle is very frustrating.', 'الشيء الذي يسبب الإحباط = frustrating.')
          ],
          dialogues: [
            DLG('نورا وآدم بعد استلام الاختبار', 'في الصف، بعد توزيع أوراق الرياضيات.', [
              ['نورا', 'I am so disappointed. This test is really disappointing.', 'أنا محبَطة جداً. هذا الاختبار محبِط حقاً.'],
              ['آدم', 'Why? I think it is interesting! I love a challenge.', 'لماذا؟ أظن أنه مشوّق! أحب التحدي.'],
              ['نورا', 'You are excited because your score is high. Maths is boring for me.', 'أنت متحمس لأن درجتك عالية. الرياضيات مملة بالنسبة لي.'],
              ['آدم', 'It is not boring! It is only difficult, and difficult things are exciting when you learn them.', 'إنها ليست مملة! إنها صعبة فقط، والأشياء الصعبة مثيرة عندما تتعلمها.'],
              ['نورا', 'I feel frustrated when I make mistakes. It is embarrassing.', 'أشعر بالإحباط عندما أخطئ. إنه أمر محرج.'],
              ['آدم', 'Mistakes are not embarrassing; they are surprising teachers! Try one new strategy with me.', 'الأخطاء ليست محرجة؛ إنها معلمون مفاجئون! جرّبي استراتيجية جديدة معي.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: I am ____ in learning English.', ['interest', 'interesting', 'interested', 'interests'], 2, 'شعور الشخص → interested.'),
            X.mcq('vocabulary', 'ما معنى «puzzle»؟', ['لغز', 'هدف', 'اختبار', 'خطأ'], 0, 'puzzle = لغز يحتاج تفكيراً.'),
            X.fill('grammar', 'أكمل بالصفة الصحيحة من (excite):', 'The students are ____ about the new challenge.', 'excited', 'شعور الطلاب → excited.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['Mistakes', 'are', 'not', 'embarrassing;', 'they', 'are', 'teachers.'], 'صفة -ing لوصف الأخطاء (السبب) في جملة منفية.'),
            X.translate('ترجم إلى الإنجليزية: «الاختبار محبط جداً.»', 'The test is very disappointing.', 'الشيء المسبب للإحباط → disappointing.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Nora feels disappointed, but Adam is excited because he loves a challenge.', ['تشعر نورا بالإحباط بينما آدم متحمس لأنه يحب التحدي', 'نورا متحمسة وآدم محبَط لأنه يكره التحدي', 'كلاهما متحمس للاختبار', 'كلاهما يشعر بالملل من الرياضيات'], 0, 'feels disappointed = تشعر بالإحباط، is excited = متحمس.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'I am boring in this class.', 'I am bored in this class.', 'شعور الشخص = bored وليس boring.'),
            X.writing('اكتب ثلاث جمل عن مشاعرك تجاه اختبار أو تحدي: استخدم صفة -ed لشعورك وصفة -ing لوصف الموقف.', 12, ['excited', 'interesting'], 'I felt excited before the exam because it was interesting. Some questions were disappointing, but I was not bored.', '-ed لشعور الشخص، و -ing لوصف الاختبار والموقف.'),
            X.speaking('انطق الجملة موضحاً النهاية -ed في excited و -ing في embarrassing:', 'I am excited about the challenge, and I am not embarrassed by my mistakes.', 'أبرز النهاية /ɪd/ في excited، والنهاية /ɪŋ/ في embarrassing.')
          ],
          homework: 'اكتب فقرة من خمس جمل عن يوم دراسي مررت به: ماذا شعرت (صفات -ed) وما الذي سبب ذلك الشعور (صفات -ing)؟ ثم شاهد القصة الخامسة عشرة في A2 عند 43:33:18.'
        })
      ]
    },
    /* ================= a2-t4: الدورة الرابعة — القصص 16–20 ================= */
    {
      id: 'a2-t4', slug: 'a2-cycle-4-verb-patterns-clauses-passive', icon: 'zap', color: '#0EA5E9',
      ar: 'الدورة الرابعة: أنماط الأفعال والوصل والمبني للمجهول', en: 'Cycle 4: Verb Patterns, Clauses & Passive',
      desc: 'القصص 16–20 من الفيديو: ثمانية متاجر، عشرة آلاف متطوع، ستون بالمئة، جملة واحدة، العاصفة الثلجية — مع الفعل + -ing أو to + الفعل، و to + الفعل للغرض، وجمل الوصل who/which/that، والمبني للمجهول، والأفعال المركبة.',
      lessons: [
        L('ثمانية متاجر: الفعل + -ing أو to + الفعل', 'Eight Stores: Verb + -ing or to + verb', {
          story: { n: 16, t: 158331, titleEn: 'Eight Stores', titleAr: 'ثمانية متاجر', book: 'Crushing It!', rule: 'Verb + -ing or to + verb' },
          objectives: [
            'معرفة الأفعال التي يأتي بعدها الفعل بصيغة -ing مثل enjoy / keep / avoid / finish.',
            'معرفة الأفعال التي يأتي بعدها to + المصدر مثل want / decide / hope / plan / learn.',
            'التمييز بين stop + -ing (توقف عن) و stop + to + مصدر (توقف لكي).',
            'استخدام أنماط الأفعال في الحديث عن العمل والمشاريع والهوايات.'
          ],
          sections: [
            S('أي فعل يأخذ -ing وأي فعل يأخذ to؟', [
              'بعض الأفعال يأتي بعدها الفعل بصيغة -ing: enjoy (يستمتع)، keep (يواصل)، avoid (يتجنب)، finish (ينهي)، mind (يهتم)، practice (يتدرب)، suggest (يقترح)، consider (يفكر في): She enjoys talking to customers. He kept learning. They avoided spending too much money. She finished building the website.',
              'وبعض الأفعال يأتي بعدها to + المصدر: want، decide، hope، plan، learn، need، agree، offer، promise، try: She wanted to grow. She decided to open a second store. He hopes to succeed. We plan to visit eight cities.',
              'أفعال تقبل الصيغتين بلا تغيّر في المعنى: like، love، hate، start، begin، continue: She started selling online = She started to sell online. I love talking to customers = I love to talk to customers.',
              'لكن stop تتغير: stop + -ing = توقف عن الفعل: She stopped worrying about small problems. أما stop + to + مصدر = توقف لكي يفعل شيئاً: She stopped to talk to a customer. وكذلك remember: I remember meeting her (أتذكر أنني التقيتها) / Remember to lock the door (تذكّر أن تقفل الباب).'
            ]),
            S('قصة قصيرة: ثمانية متاجر', [
              'Maya started selling clothes online two years ago. At first, she worked alone and wanted to grow. She decided to open a small store in her city. She enjoyed talking to customers and listening to their ideas. She avoided spending money on expensive ads, and she kept learning from every mistake. Some days she wanted to stop, but she remembered to think about her first customer. \"I promised to give people good clothes at fair prices,\" she said. She finished building her first store and opened a second one. Then a third. Today, Maya owns eight stores. She plans to open more, but she never stops to think about why she started. \"I love selling,\" she says, \"but I love learning more.\"',
              'بدأت مايا ببيع الملابس عبر الإنترنت قبل عامين. في البداية، عملت وحدها وأرادت أن تنمو. قررت فتح متجر صغير في مدينتها. كانت تستمتع بالتحدث مع الزبائن والاستماع إلى أفكارهم. تجنبت إنفاق المال على إعلانات غالية، وواصلت التعلم من كل خطأ. في بعض الأيام أرادت التوقف، لكنها تذكّرت أن تفكر في زبونها الأول. قالت: «وعدت أن أقدّم للناس ملابس جيدة بأسعار عادلة». أنهت بناء متجرها الأول وافتتحت ثانياً. ثم ثالثاً. اليوم، تملك مايا ثمانية متاجر. تخطط لافتتاح المزيد، لكنها لا تتوقف لتفكر في سبب بدايتها. تقول: «أحب البيع، لكنني أحب التعلم أكثر».',
              'لاحظ: started selling (start + -ing)، wanted to grow / decided to open / plans to open / promised to give (to + مصدر)، enjoyed talking (enjoy + -ing)، avoided spending (avoid + -ing)، kept learning (keep + -ing)، never stops to think (stop + to + مصدر = يتوقف لكي يفعل).'
            ])
          ],
          examples: [
            E('She started selling clothes online two years ago.', 'بدأت ببيع الملابس عبر الإنترنت قبل عامين.', 'start + -ing'),
            E('She decided to open a second store.', 'قررت فتح متجر ثانٍ.', 'decide + to + مصدر'),
            E('She enjoys talking to customers.', 'تستمتع بالتحدث مع الزبائن.', 'enjoy + -ing'),
            E('She kept learning from every mistake.', 'واصلت التعلم من كل خطأ.', 'keep + -ing'),
            E('She stopped to think about why she started.', 'توقفت لتفكر في سبب بدايتها.', 'stop + to + مصدر = توقف لكي')
          ],
          pron: [
            P('store', '/stɔːr/', 'ستور', 'الحركة /ɔːr/'),
            P('customer', '/ˈkʌstəmər/', 'كَس-تَ-مَر', 'النبر على الأول'),
            P('enjoy', '/ɪnˈdʒɔɪ/', 'إن-جوي', 'النبر على الثاني'),
            P('decide', '/dɪˈsaɪd/', 'دِ-سايد', 'النبر على الثاني'),
            P('avoid', '/əˈvɔɪd/', 'أَ-ڤويد', 'النبر على الثاني')
          ],
          vocab: [
            V('store', 'متجر', 'اسم', '/stɔːr/', 'Maya opened a small store in her city.', 'افتتحت مايا متجراً صغيراً في مدينتها.'),
            V('customer', 'زبون', 'اسم', '/ˈkʌstəmər/', 'She enjoys talking to customers.', 'تستمتع بالتحدث مع الزبائن.'),
            V('online', 'عبر الإنترنت', 'ظرف', '/ˌɑːnˈlaɪn/', 'She started selling clothes online.', 'بدأت ببيع الملابس عبر الإنترنت.'),
            V('enjoy', 'يستمتع', 'فعل', '/ɪnˈdʒɔɪ/', 'She enjoys listening to their ideas.', 'تستمتع بالاستماع إلى أفكارهم.'),
            V('decide', 'يقرر', 'فعل', '/dɪˈsaɪd/', 'She decided to open a second store.', 'قررت فتح متجر ثانٍ.'),
            V('avoid', 'يتجنب', 'فعل', '/əˈvɔɪd/', 'She avoided spending too much money.', 'تجنبت إنفاق الكثير من المال.'),
            V('promise', 'يعد / يوعد', 'فعل', '/ˈprɑːmɪs/', 'I promised to give people fair prices.', 'وعدت أن أقدم للناس أسعاراً عادلة.'),
            V('grow', 'ينمو / يكبر', 'فعل', '/ɡroʊ/', 'She wanted to grow her small business.', 'أرادت أن تنمّي عملها الصغير.')
          ],
          grammar: [
            G('الفعل + -ing أو to + الفعل', 'Verb + -ing or to + verb', [
              'enjoy / keep / avoid / finish / mind / practice + -ing: She enjoys talking. He kept learning. They avoided spending.',
              'want / decide / hope / plan / learn / need / agree / offer / promise + to + مصدر: She decided to open a store. He hopes to succeed.',
              'like / love / hate / start / begin / continue تقبل الصيغتين: She started selling = She started to sell. أما stop + -ing = توقف عن، و stop + to + مصدر = توقف لكي: She stopped worrying. / She stopped to talk.'
            ], [
              E('She enjoys talking to customers.', 'تستمتع بالتحدث مع الزبائن.', 'enjoy + -ing'),
              E('She decided to open a new store.', 'قررت فتح متجر جديد.', 'decide + to + مصدر')
            ])
          ],
          mistakes: [
            M('She enjoys to talk to customers.', 'She enjoys talking to customers.', 'enjoy يأخذ -ing دائماً.'),
            M('She decided opening a new store.', 'She decided to open a new store.', 'decide يأخذ to + المصدر.'),
            M('She avoided to spend too much money.', 'She avoided spending too much money.', 'avoid يأخذ -ing.'),
            M('I want going home now.', 'I want to go home now.', 'want يأخذ to + المصدر.')
          ],
          dialogues: [
            DLG('مايا وصديقها سالم', 'في المتجر الثامن بعد افتتاحه.', [
              ['سالم', 'Maya, eight stores in two years! How did you do it?', 'مايا، ثمانية متاجر في عامين! كيف فعلتِ ذلك؟'],
              ['مايا', 'I started selling online, and I kept learning from every mistake.', 'بدأت البيع عبر الإنترنت، وواصلت التعلم من كل خطأ.'],
              ['سالم', 'Did you ever want to stop?', 'هل أردتِ التوقف يوماً؟'],
              ['مايا', 'Some days, yes. But I remembered to think about my first customer.', 'في بعض الأيام، نعم. لكنني تذكرت أن أفكر في زبوني الأول.'],
              ['سالم', 'And what do you enjoy most now?', 'وما أكثر شيء تستمتعين به الآن؟'],
              ['مايا', 'I enjoy talking to customers. I decided to open more stores, but I will never stop listening.', 'أستمتع بالتحدث مع الزبائن. قررت افتتاح المزيد من المتاجر، لكنني لن أتوقف عن الاستماع أبداً.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: She enjoys ____ to her customers every day.', ['talk', 'talking', 'to talk', 'talks'], 1, 'enjoy + -ing.'),
            X.mcq('vocabulary', 'ما معنى «avoid»؟', ['يتجنّب', 'يوافق', 'ينسى', 'يوقف'], 0, 'avoid = يتجنب شيئاً.'),
            X.fill('grammar', 'أكمل بالصيغة الصحيحة من الفعل بين القوسين:', 'She decided ____ (open) a second store.', 'to open', 'decide + to + المصدر.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['She', 'kept', 'learning', 'from', 'every', 'mistake.'], 'keep + -ing.'),
            X.translate('ترجم إلى الإنجليزية: «أرادت أن توسّع عملها.»', 'She wanted to grow her business.', 'want + to + المصدر.', ['She wanted to expand her business.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'Maya started selling online, and she kept learning from every mistake.', ['بدأت مايا البيع عبر الإنترنت وواصلت التعلم من كل خطأ', 'بدأت مايا البيع في ثمانية متاجر دفعة واحدة', 'توقفت مايا عن البيع بعد أول خطأ', 'قررت مايا إنفاق كل مالها على الإعلانات'], 0, 'started selling = بدأت البيع، kept learning = واصلت التعلم.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'She enjoys to talk to customers.', 'She enjoys talking to customers.', 'enjoy + -ing.'),
            X.writing('اكتب ثلاث جمل عن هواية أو عمل: استخدم enjoy + -ing مرة و want/decide + to مرة.', 12, ['enjoy', 'want'], 'I enjoy drawing buildings, and I want to become an architect. I decided to practice every day, and I keep learning from my mistakes.', 'enjoy + -ing، و want/decide + to + المصدر.'),
            X.speaking('انطق الجملة موضحاً الفرق بين الصيغتين:', 'She decided to open eight stores, and she enjoys talking to customers.', 'أبرز to قبل open، والنهاية -ing في talking.')
          ],
          homework: 'اكتب خمس جمل عن عمل أو هواية تحبها: استخدم فعلين مع -ing وفعلين مع to + المصدر. ثم شاهد القصة السادسة عشرة في A2 عند 43:58:51.'
        }),

        L('عشرة آلاف متطوع: to + الفعل للغرض', '10,000 Volunteers: to + verb for purpose', {
          story: { n: 17, t: 159955, titleEn: '10,000 Volunteers', titleAr: 'عشرة آلاف متطوع', book: 'Onward', rule: 'to + verb for purpose' },
          objectives: [
            'استخدام to + المصدر للتعبير عن الغرض (لماذا نفعل شيئاً).',
            'الإجابة عن سؤال Why...? بـ To + مصدر.',
            'التمييز بين to + مصدر (غرض) و for + اسم.',
            'وضع to + المصدر في بداية الجملة للتأكيد.'
          ],
          sections: [
            S('to + الفعل: لماذا؟', [
              'للتعبير عن الغرض (السبب أو الهدف) نستخدم to + المصدر: She went to the park to clean it. = ذهبت إلى الحديقة لتنظيفها. They made posters to find volunteers. = صنعوا ملصقات للعثور على متطوعين.',
              'يمكن أن تأتي جملة الغرض في البداية للتأكيد: To find helpers, she made posters. = للعثور على مساعدين، صنعت ملصقات. والسؤال عن الغرض: Why did you go there? — To help my friends. / Why do you study English? — To get a better job.',
              'فرق مهم: to + مصدر = غرض فيه فعل: I came to help. أما for + اسم = لأجل شيء: This money is for the children. ولا نقول: (خطأ) I came for help you → I came to help you. ولا: (خطأ) She went for clean the park → She went to clean the park.',
              'لنفي الغرض ننفي الجملة الأساسية وليس to: She did not go there to play; she went there to work. ويمكن استخدام in order to + مصدر للمعنى نفسه بصيغة أكثر رسمية: They worked in order to save the park.'
            ]),
            S('قصة قصيرة: عشرة آلاف متطوع', [
              'In 2018, Lina read about a park in her city. The park was dirty, and no children wanted to play there. Lina went to the mayor\'s office to ask for help. \"We have no money to fix it,\" the mayor said. So Lina called five friends to make a plan. They met at a small café to talk about the park. \"We can clean it ourselves,\" Lina said. \"But we need people to help us.\" They made posters to find volunteers. First, five neighbors came to clean the grass and paint the benches. Lina took photos to show the work online. More people came to join. A local bakery gave bread to the volunteers to say thank you. Kids painted signs to invite their families. After one year, ten thousand volunteers had helped the city. \"We did not do this to look good,\" Lina told a reporter. \"We did it to give our children a clean place to play.\"',
              'في عام 2018، قرأت لينا عن حديقة في مدينتها. كانت الحديقة قذرة، ولم يرغب أي طفل في اللعب هناك. ذهبت لينا إلى مكتب رئيس البلدية لتطلب المساعدة. قال الرئيس: «ليس لدينا مال لإصلاحها». لذلك اتصلت لينا بخمسة أصدقاء لوضع خطة. التقوا في مقهى صغير ليتحدثوا عن الحديقة. قالت لينا: «يمكننا تنظيفها بأنفسنا، لكننا نحتاج أناساً ليساعدونا». صنعوا ملصقات للعثور على متطوعين. في البداية، جاء خمسة جيران لتنظيف العشب وطلاء المقاعد. التقطت لينا صوراً لعرض العمل عبر الإنترنت. جاء مزيد من الناس للانضمام. أعطى مخبز محلي خبزاً للمتطوعين ليقول شكراً. رسم الأطفال لافتات لدعوة عائلاتهم. بعد عام واحد، كان عشرة آلاف متطوع قد ساعدوا المدينة. قالت لينا لمراسل: «لم نفعل هذا لنبدو جيدين. فعلناه لنمنح أطفالنا مكاناً نظيفاً للعب».',
              'لاحظ: went to the mayor\'s office to ask (ذهب ليطلب)، called friends to make a plan، met to talk، need people to help، made posters to find، came to clean، took photos to show، gave bread to say thank you، painted signs to invite، did it to give — كلها to + مصدر للغرض.'
            ])
          ],
          examples: [
            E('Lina went to the mayor\'s office to ask for help.', 'ذهبت لينا إلى مكتب الرئيس لتطلب المساعدة.', 'to + مصدر للغرض'),
            E('They made posters to find volunteers.', 'صنعوا ملصقات للعثور على متطوعين.', 'to + مصدر للغرض'),
            E('Five neighbors came to clean the park.', 'جاء خمسة جيران لتنظيف الحديقة.', 'to + مصدر للغرض'),
            E('Why did you call me? — To ask about the meeting.', 'لماذا اتصلت بي؟ — لأستفسر عن الاجتماع.', 'الإجابة عن Why بـ To + مصدر'),
            E('We did it to give our children a clean place to play.', 'فعلناه لنمنح أطفالنا مكاناً نظيفاً للعب.', 'to + مصدر للغرض')
          ],
          pron: [
            P('volunteer', '/ˌvɑːlənˈtɪr/', 'ڤا-لَن-تير', 'النبر على المقطع الأخير'),
            P('park', '/pɑːrk/', 'پارك', 'الحركة /ɑːr/'),
            P('dirty', '/ˈdɜːrti/', 'دير-تي', 'النبر على الأول'),
            P('poster', '/ˈpoʊstər/', 'پوس-تَر', 'النبر على الأول'),
            P('bakery', '/ˈbeɪkəri/', 'بَي-كَ-ري', 'النبر على الأول')
          ],
          vocab: [
            V('volunteer', 'متطوع', 'اسم', '/ˌvɑːlənˈtɪr/', 'Ten thousand volunteers helped the city.', 'ساعد عشرة آلاف متطوع المدينة.'),
            V('park', 'حديقة عامة', 'اسم', '/pɑːrk/', 'The park was dirty and empty.', 'كانت الحديقة قذرة وفارغة.'),
            V('dirty', 'قذر', 'صفة', '/ˈdɜːrti/', 'No children wanted to play in the dirty park.', 'لم يرغب أي طفل في اللعب في الحديقة القذرة.'),
            V('poster', 'ملصق', 'اسم', '/ˈpoʊstər/', 'They made posters to find volunteers.', 'صنعوا ملصقات للعثور على متطوعين.'),
            V('invite', 'يدعو', 'فعل', '/ɪnˈvaɪt/', 'Kids painted signs to invite their families.', 'رسم الأطفال لافتات لدعوة عائلاتهم.'),
            V('join', 'ينضم', 'فعل', '/dʒɔɪn/', 'More people came to join the project.', 'جاء مزيد من الناس للانضمام إلى المشروع.'),
            V('bakery', 'مخبز', 'اسم', '/ˈbeɪkəri/', 'A local bakery gave bread to the volunteers.', 'أعطى مخبز محلي خبزاً للمتطوعين.'),
            V('reporter', 'مراسل', 'اسم', '/rɪˈpɔːrtər/', 'Lina told a reporter about the project.', 'أخبرت لينا مراسلاً عن المشروع.')
          ],
          grammar: [
            G('to + الفعل للغرض', 'to + verb for purpose', [
              'to + المصدر للتعبير عن الغرض: She went to the park to clean it. They made posters to find volunteers.',
              'السؤال: Why did you go there? — To help my friends. ويمكن البدء بالغرض: To find helpers, she made posters.',
              'الفرق: to + مصدر (غرض فيه فعل) / for + اسم: This money is for the children. ولا نقول: I came for help you → I came to help you.'
            ], [
              E('I study English to get a better job.', 'أدرس الإنجليزية لأحصل على عمل أفضل.', 'to + مصدر للغرض'),
              E('This gift is for my mother.', 'هذه الهدية لأمي.', 'for + اسم')
            ])
          ],
          mistakes: [
            M('She went to the park for clean it.', 'She went to the park to clean it.', 'الغرض = to + مصدر لا for + مصدر.'),
            M('They made posters for find volunteers.', 'They made posters to find volunteers.', 'الغرض = to + مصدر.'),
            M('I called you for asking about the meeting.', 'I called you to ask about the meeting.', 'بعد to يأتي المصدر بلا -ing.'),
            M('Why did you go there? — For help my friends.', 'Why did you go there? — To help my friends.', 'الإجابة عن Why بالغرض: To + مصدر.')
          ],
          dialogues: [
            DLG('لينا والمراسل', 'بعد نجاح مشروع تنظيف الحديقة.', [
              ['المراسل', 'Lina, why did you start this project?', 'لينا، لماذا بدأتِ هذا المشروع؟'],
              ['لينا', 'I started it to give children a clean place to play.', 'بدأته لأمنح الأطفال مكاناً نظيفاً للعب.'],
              ['المراسل', 'How did you find so many volunteers?', 'كيف وجدتِ كل هؤلاء المتطوعين؟'],
              ['لينا', 'We made posters to invite people, and we posted photos online to show the work.', 'صنعنا ملصقات لدعوة الناس، ونشرنا صوراً عبر الإنترنت لعرض العمل.'],
              ['المراسل', 'What did the bakery do?', 'وماذا فعل المخبز؟'],
              ['لينا', 'They gave bread to the volunteers to say thank you. Small actions can bring big change.', 'أعطوا خبزاً للمتطوعين ليقولوا شكراً. الأفعال الصغيرة يمكن أن تصنع تغييراً كبيراً.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: She went to the library ____ a book.', ['for borrow', 'to borrow', 'borrow', 'borrowing'], 1, 'الغرض = to + مصدر.'),
            X.mcq('vocabulary', 'ما معنى «volunteer»؟', ['متطوع', 'مراسل', 'جار', 'زبون'], 0, 'volunteer = شخص يتطوع لمساعدة الآخرين.'),
            X.fill('grammar', 'أكمل بالغرض الصحيح باستخدام (get):', 'I study English ____ a better job.', 'to get', 'to + مصدر للغرض.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['They', 'made', 'posters', 'to', 'find', 'volunteers.'], 'to + مصدر للغرض.'),
            X.translate('ترجم إلى الإنجليزية: «ذهبت إلى المكتبة لتشتري كتاباً.»', 'She went to the library to buy a book.', 'to + مصدر للغرض.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Lina went to the mayor\'s office to ask for help, and she made posters to find volunteers.', ['ذهبت لينا إلى مكتب الرئيس لتطلب المساعدة وصنعت ملصقات للعثور على متطوعين', 'ذهبت لينا إلى المكتبة لتشتري كتاباً عن الرئيس', 'صنعت لينا ملصقات لتبيع الحديقة', 'طلب الرئيس من لينا تنظيف مكتبه'], 0, 'to ask for help = لتطلب المساعدة، to find volunteers = للعثور على متطوعين.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'She went to the park for clean it.', 'She went to the park to clean it.', 'الغرض = to + مصدر لا for + مصدر.'),
            X.writing('اكتب ثلاث جمل عن أسباب دراستك أو عملك مستخدماً to + المصدر.', 12, ['study', 'help'], 'I study English to find a better job. I read every day to learn new words, and I help my sister to improve her maths.', 'to + مصدر للتعبير عن الغرض.'),
            X.speaking('انطق الجملة موضحاً الغرض في كل جزء:', 'I study English every day to find a better job, and I help my friends to learn new words.', 'أبرز to قبل الفعل في جملتي الغرض.')
          ],
          homework: 'اكتب خمس جمل عن أهدافك وأسبابها مستخدماً to + المصدر. ثم شاهد القصة السابعة عشرة في A2 عند 44:25:55.'
        }),

        L('ستون بالمئة: جمل الوصل who / which / that', '60%: Relative Clauses (who / which / that)', {
          story: { n: 18, t: 161889, titleEn: '60%', titleAr: 'ستون بالمئة', book: 'How to Win Friends and Influence People', rule: 'Relative Clauses (who / which / that)' },
          objectives: [
            'استخدام who للحديث عن الأشخاص في جمل الوصل.',
            'استخدام which لغير العاقل و that للاثنين.',
            'وضع جملة الوصل بعد الاسم مباشرة وتجنب تكرار الضمير.',
            'وصف الأشخاص والأشياء والأماكن بجمل وصل واضحة.'
          ],
          sections: [
            S('who / which / that: من؟ وماذا؟', [
              'جملة الوصل تخبرنا أي شخص أو شيء نقصده. نستخدم who للعاقل: The woman who helped me is my manager. People who listen learn more than people who talk.',
              'ونستخدم which لغير العاقل: The book which I read was useful. The plan which we made worked. أما that فتصلح للاثنين: The worker that helped me is a hero. The idea that changed the shop was simple.',
              'جملة الوصل تأتي بعد الاسم مباشرة: (خطأ) The book I read which → The book which I read. ولا نكرر الضمير بعد who/which/that: (خطأ) The man who he called me → The man who called me. (خطأ) The book which I read it → The book which I read.',
              'إذا كان الاسم معرفة بـ the، نستخدم who/which/that للتحديد. وإذا أردنا معلومة إضافية نفصلها بفاصلة: My manager, who started here ten years ago, listens to everyone.'
            ]),
            S('قصة قصيرة: ستون بالمئة', [
              'On his first day as a shop manager, Omar was sure that his plan was perfect. He called a meeting and talked for thirty minutes. Then an old worker raised his hand. \"Even if you are 60% right,\" he said, \"40% of your plan can still fail.\" Omar did not like this. But he remembered a lesson from a book: the best leaders listen to the people who work with them. So he asked the workers who knew the customers best. A woman who had worked in the shop for ten years showed him a problem: the door which opened to the street made the shop cold in winter. The plan that Omar made did not see this problem. He changed the door, and he asked the team for ideas every week. Soon, the shop that was losing money became busy again. \"I was 60% right,\" Omar told his mentor. \"The other 40% came from the people who worked with me.\"',
              'في يومه الأول مديراً للمتجر، كان عمر متأكداً أن خطته مثالية. دعا إلى اجتماع وتحدث ثلاثين دقيقة. ثم رفع عامل قديم يده. قال: «حتى لو كنت محقاً بنسبة 60%، فإن 40% من خطتك قد تفشل». لم يعجب عمر هذا. لكنه تذكّر درساً من كتاب: أفضل القادة يستمعون إلى الناس الذين يعملون معهم. لذلك سأل العمال الذين يعرفون الزبائن أفضل. أظهرت له امرأة عملت في المتجر عشر سنوات مشكلة: الباب الذي يفتح على الشارع جعل المتجر بارداً في الشتاء. الخطة التي وضعها عمر لم ترَ هذه المشكلة. غيّر الباب، وطلب من الفريق أفكاراً كل أسبوع. وسرعان ما أصبح المتجر الذي كان يخسر مالاً مزدحماً من جديد. قال عمر لمعلمه: «كنت محقاً بنسبة 60%. أما الـ40% الأخرى فجاءت من الناس الذين عملوا معي».',
              'لاحظ: the people who work with them (who للعاقل)، the workers who knew، a woman who had worked، the door which opened (which لغير العاقل)، the plan that Omar made، the shop that was losing (that للاثنين).'
            ])
          ],
          examples: [
            E('The best leaders listen to the people who work with them.', 'أفضل القادة يستمعون إلى الناس الذين يعملون معهم.', 'who للعاقل'),
            E('A woman who had worked in the shop showed him a problem.', 'أظهرت له امرأة عملت في المتجر مشكلة.', 'who + جملة وصل'),
            E('The door which opened to the street made the shop cold.', 'الباب الذي يفتح على الشارع جعل المتجر بارداً.', 'which لغير العاقل'),
            E('The plan that Omar made did not see this problem.', 'الخطة التي وضعها عمر لم ترَ هذه المشكلة.', 'that للاثنين'),
            E('The shop that was losing money became busy again.', 'المتجر الذي كان يخسر مالاً أصبح مزدحماً من جديد.', 'that في جملة الوصل')
          ],
          pron: [
            P('manager', '/ˈmænɪdʒər/', 'ما-نِ-جَر', 'النبر على الأول'),
            P('worker', '/ˈwɜːrkər/', 'وِر-كَر', 'النبر على الأول'),
            P('advice', '/ədˈvaɪs/', 'أَد-ڤايس', 'اسم غير معدود'),
            P('opinion', '/əˈpɪnjən/', 'أَ-پِن-يَن', 'النبر على الثاني'),
            P('improve', '/ɪmˈpruːv/', 'إم-پروڤ', 'النبر على الثاني')
          ],
          vocab: [
            V('manager', 'مدير', 'اسم', '/ˈmænɪdʒər/', 'Omar became the new shop manager.', 'أصبح عمر مدير المتجر الجديد.'),
            V('worker', 'عامل / موظف', 'اسم', '/ˈwɜːrkər/', 'An old worker raised his hand.', 'رفع عامل قديم يده.'),
            V('advice', 'نصيحة', 'اسم', '/ədˈvaɪs/', 'He asked his mentor for advice.', 'طلب النصيحة من معلمه.'),
            V('opinion', 'رأي', 'اسم', '/əˈpɪnjən/', 'Every worker shared an opinion.', 'شارك كل عامل برأيه.'),
            V('argue', 'يتجادل', 'فعل', '/ˈɑːrɡjuː/', 'They argued about the new plan.', 'تجادلوا حول الخطة الجديدة.'),
            V('listen', 'يستمع', 'فعل', '/ˈlɪsən/', 'The best leaders listen to their teams.', 'أفضل القادة يستمعون إلى فرقهم.'),
            V('improve', 'يحسّن', 'فعل', '/ɪmˈpruːv/', 'The new door improved the shop.', 'حسّن الباب الجديد المتجر.'),
            V('success', 'نجاح', 'اسم', '/səkˈses/', 'Listening was the key to his success.', 'كان الاستماع مفتاح نجاحه.')
          ],
          grammar: [
            G('جمل الوصل: who / which / that', 'Relative Clauses', [
              'who للعاقل: The woman who helped me is my manager. People who listen learn more.',
              'which لغير العاقل: The book which I read was useful. The plan which we made worked.',
              'that للاثنين: The worker that helped me is a hero. The idea that changed the shop was simple. وتأتي جملة الوصل بعد الاسم مباشرة، ولا نكرر الضمير: (خطأ) The man who he called me → The man who called me.'
            ], [
              E('The teacher who taught me was kind.', 'المعلم الذي علّمني كان طيباً.', 'who للعاقل'),
              E('The book which I read changed my mind.', 'الكتاب الذي قرأته غيّر تفكيري.', 'which لغير العاقل')
            ])
          ],
          mistakes: [
            M('The man who he helped me is my manager.', 'The man who helped me is my manager.', 'who تحل محل الضمير فلا نكرره.'),
            M('The book which I read it was useful.', 'The book which I read was useful.', 'لا نضيف it بعد which.'),
            M('The woman which works here is kind.', 'The woman who works here is kind.', 'للعاقل نستخدم who.'),
            M('The plan who we made worked.', 'The plan which we made worked.', 'لغير العاقل which أو that.')
          ],
          dialogues: [
            DLG('عمر ومعلمه', 'بعد أول اجتماع في المتجر.', [
              ['المعلم', 'Omar, how was your first meeting?', 'عمر، كيف كان اجتماعك الأول؟'],
              ['عمر', 'I talked for thirty minutes and told everyone my plan.', 'تحدثت ثلاثين دقيقة وأخبرت الجميع بخطتي.'],
              ['المعلم', 'And did you listen to the workers who know the shop?', 'وهل استمعت إلى العمال الذين يعرفون المتجر؟'],
              ['عمر', 'Not at first. One worker told me I was only 60% right.', 'ليس في البداية. أخبرني عامل أنني محق بنسبة 60% فقط.'],
              ['المعلم', 'He was right. The best ideas often come from people who work closest to the problem.', 'كان على حق. أفضل الأفكار غالباً تأتي من الناس الأقرب إلى المشكلة.'],
              ['عمر', 'Now I ask the team every week, and the shop that was losing money is busy again.', 'الآن أسأل الفريق كل أسبوع، والمتجر الذي كان يخسر مالاً أصبح مزدحماً من جديد.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: The woman ____ helped me is my manager.', ['which', 'who', 'what', 'whose'], 1, 'who للعاقل.'),
            X.mcq('vocabulary', 'ما معنى «advice»؟', ['نصيحة', 'رأي', 'خلاف', 'خطأ'], 0, 'advice = نصيحة.'),
            X.fill('grammar', 'أكمل بضمير الوصل المناسب للعاقل:', 'The worker ____ showed me the problem was right.', 'who', 'للعاقل who (أو that).', ['that']),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['People', 'who', 'listen', 'learn', 'more', 'than', 'people', 'who', 'talk.'], 'who للعاقل، وجملة الوصل بعد الاسم.'),
            X.translate('ترجم إلى الإنجليزية: «الكتاب الذي قرأته كان مفيداً.»', 'The book which I read was useful.', 'which لغير العاقل.', ['The book that I read was useful.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'The worker who showed him the problem was right, and the plan which he changed made more money.', ['العامل الذي أظهر له المشكلة كان على حق والخطة التي غيّرها جعلت الأرباح أكثر', 'العامل الذي أغلق المتجر كان مخطئاً', 'الخطة التي وضعها عمر نجحت دون أي تغيير', 'الزبائن الذين تركوا المتجر عادوا بسبب الباب'], 0, 'who للعامل، which للخطة، made more money = جعلت الأرباح أكثر.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'The man who he helped me is my manager.', 'The man who helped me is my manager.', 'لا نكرر الضمير بعد who.'),
            X.writing('اكتب ثلاث جمل تصف أشخاصاً وأشياء مهمة في حياتك مستخدماً who و which.', 12, ['who', 'which'], 'The teacher who taught me English was very kind. The book which I read last month changed my mind. The friend who helped me with my homework is Ali.', 'who للعاقل، و which لغير العاقل.'),
            X.speaking('انطق الجملة موضحاً جملتي الوصل:', 'The worker who showed me the problem was right, and the plan which we made worked well.', 'خفف who و which في الكلام المتصل، وأبرز الاسم قبل كل جملة وصل.')
          ],
          homework: 'اكتب خمس جمل عن أشخاص وأشياء تعلمت منها مستخدماً who / which / that. ثم شاهد القصة الثامنة عشرة في A2 عند 44:58:09.'
        }),

        L('جملة واحدة: المبني للمجهول', 'One Sentence: Passive Voice', {
          story: { n: 19, t: 163477, titleEn: 'One Sentence', titleAr: 'جملة واحدة', book: 'Grit', rule: 'Passive Voice' },
          objectives: [
            'تكوين المبني للمجهول: be + التصريف الثالث.',
            'استخدام المبني للمجهول عندما يكون الفاعل مجهولاً أو غير مهم.',
            'التمييز بين الماضي البسيط المبني للمجهول was/were + التصريف الثالث والمضارع is/are + التصريف الثالث.',
            'استخدام المبني للمجهول مع الأفعال المساعدة must / can / will + be + التصريف الثالث.'
          ],
          sections: [
            S('المبني للمجهول: يُفعل الشيء', [
              'المبني للمجهول (Passive Voice) نستخدمه عندما نركّز على الشيء الذي حدث له الفعل، لا على من فعله. التكوين: be (am/is/are/was/were) + التصريف الثالث: English is spoken in many countries. The sentence was written on the board.',
              'في الماضي البسيط: was/were + التصريف الثالث: The sentence was written. The tests were given. وفي المضارع: am/is/are + التصريف الثالث: Mistakes are corrected every day.',
              'نضيف by + الفاعل عند الحاجة: The sentence was written by the teacher. أما إذا كان الفاعل مجهولاً أو غير مهم فنحذفه: The window was broken.',
              'مع الأفعال المساعدة: can/must/will + be + التصريف الثالث: Mistakes must be corrected. The lesson will be remembered. ولا نقول: (خطأ) The sentence was write → was written. ولا: (خطأ) English is speak → is spoken.'
            ]),
            S('قصة قصيرة: جملة واحدة', [
              'On the first day of school, one sentence was written on the blackboard by Ms. Hana: \"You are not bad at maths; you just have not learned it yet.\" The sentence was read by every student. At first, some students thought it was silly. But every morning, the sentence was repeated by the whole class. Small tests were given every Friday, and mistakes were corrected together. Slowly, the class changed. \"Maths is not impossible,\" one student said. \"It was just not learned yet.\" At the end of the year, the sentence was still on the board, but now it was believed by everyone. Ms. Hana smiled. One sentence had been written on the first day, and it had changed a whole year.',
              'في أول يوم دراسي، كُتبت جملة واحدة على السبورة بواسطة الآنسة هناء: «أنت لست سيئاً في الرياضيات؛ أنت فقط لم تتعلمها بعد». قرأ كل طالب الجملة. في البداية، ظن بعض الطلاب أنها سخيفة. لكن كل صباح، كان الصف كله يكرر الجملة. كانت اختبارات صغيرة تُعطى كل جمعة، وتُصحح الأخطاء معاً. ببطء، تغيّر الصف. قال أحد الطلاب: «الرياضيات ليست مستحيلة. إنها فقط لم تتعلم بعد». في نهاية العام، كانت الجملة لا تزال على السبورة، لكن الجميع الآن يؤمنون بها. ابتسمت الآنسة هناء. جملة واحدة كُتبت في اليوم الأول، وغيّرت عاماً كاملاً.',
              'لاحظ: was written (مبني للمجهول في الماضي)، was read، was repeated، were given، were corrected، is not impossible (نفي)، was believed، had been written (مبني للمجهول في الماضي التام).'
            ])
          ],
          examples: [
            E('The sentence was written on the board by the teacher.', 'كُتبت الجملة على السبورة بواسطة المعلمة.', 'was + التصريف الثالث'),
            E('English is spoken in many countries.', 'تُتحدث الإنجليزية في دول كثيرة.', 'is + التصريف الثالث'),
            E('Mistakes are corrected every Friday.', 'تُصحح الأخطاء كل جمعة.', 'are + التصريف الثالث'),
            E('The test was given last week.', 'أُعطي الاختبار الأسبوع الماضي.', 'was + التصريف الثالث'),
            E('The lesson must be remembered for life.', 'يجب أن يُتذكر الدرس مدى الحياة.', 'must + be + التصريف الثالث')
          ],
          pron: [
            P('sentence', '/ˈsentəns/', 'سِن-تِنس', 'النبر على الأول'),
            P('board', '/bɔːrd/', 'بورد', 'الحركة /ɔːr/'),
            P('correct', '/kəˈrekt/', 'كَ-رِكت', 'النبر على الثاني'),
            P('repeat', '/rɪˈpiːt/', 'رِ-پيت', 'النبر على الثاني'),
            P('believe', '/bɪˈliːv/', 'بِ-ليڤ', 'النبر على الثاني')
          ],
          vocab: [
            V('sentence', 'جملة', 'اسم', '/ˈsentəns/', 'One sentence changed the whole class.', 'جملة واحدة غيّرت الصف كله.'),
            V('board', 'سبورة', 'اسم', '/bɔːrd/', 'The sentence was written on the board.', 'كُتبت الجملة على السبورة.'),
            V('mistake', 'خطأ', 'اسم', '/mɪˈsteɪk/', 'Mistakes were corrected together.', 'صُححت الأخطاء معاً.'),
            V('correct', 'يصحح / صحيح', 'فعل / صفة', '/kəˈrekt/', 'Every mistake was corrected by the class.', 'صُحح كل خطأ بواسطة الصف.'),
            V('repeat', 'يكرر', 'فعل', '/rɪˈpiːt/', 'The sentence was repeated every morning.', 'كانت الجملة تُكرر كل صباح.'),
            V('remember', 'يتذكر', 'فعل', '/rɪˈmembər/', 'The lesson must be remembered.', 'يجب أن يُتذكر الدرس.'),
            V('believe', 'يؤمن / يصدق', 'فعل', '/bɪˈliːv/', 'The sentence was believed by everyone.', 'كان الجميع يؤمنون بالجملة.'),
            V('impossible', 'مستحيل', 'صفة', '/ɪmˈpɑːsəbl/', 'Maths is not impossible.', 'الرياضيات ليست مستحيلة.')
          ],
          grammar: [
            G('المبني للمجهول', 'Passive Voice', [
              'التكوين: be (am/is/are/was/were) + التصريف الثالث: English is spoken here. The sentence was written on the board. Mistakes are corrected every day.',
              'نستخدمه عندما يكون الفاعل مجهولاً أو غير مهم: The window was broken. ونضيف by + الفاعل عند الحاجة: The sentence was written by the teacher.',
              'مع الأفعال المساعدة: can/must/will + be + التصريف الثالث: Mistakes must be corrected. The lesson will be remembered. ولا نقول: (خطأ) The sentence was write → was written.'
            ], [
              E('The room is cleaned every day.', 'تُنظّف الغرفة كل يوم.', 'is + التصريف الثالث'),
              E('The letter was sent yesterday.', 'أُرسلت الرسالة أمس.', 'was + التصريف الثالث')
            ])
          ],
          mistakes: [
            M('The sentence was write on the board.', 'The sentence was written on the board.', 'بعد was نستخدم التصريف الثالث written.'),
            M('English is speak in many countries.', 'English is spoken in many countries.', 'is + التصريف الثالث spoken.'),
            M('Mistakes are correct every day.', 'Mistakes are corrected every day.', 'are + التصريف الثالث corrected.'),
            M('The lesson must be remember.', 'The lesson must be remembered.', 'be + التصريف الثالث remembered.')
          ],
          dialogues: [
            DLG('طالب والآنسة هناء', 'أمام السبورة في نهاية العام.', [
              ['الطالب', 'Ms. Hana, why was this sentence written on the board?', 'آنستي هناء، لماذا كُتبت هذه الجملة على السبورة؟'],
              ['هناء', 'It was written to remind you that maths can be learned.', 'كُتبت لتذكيركم بأن الرياضيات يمكن تعلمها.'],
              ['الطالب', 'But some students think maths is impossible.', 'لكن بعض الطلاب يظنون أن الرياضيات مستحيلة.'],
              ['هناء', 'That idea was believed by many people before, but it can be changed.', 'آمن كثيرون بهذه الفكرة من قبل، لكنها يمكن أن تتغير.'],
              ['الطالب', 'How?', 'كيف؟'],
              ['هناء', 'Mistakes are corrected every Friday, and every small test is repeated until it is understood.', 'تُصحح الأخطاء كل جمعة، ويُكرر كل اختبار صغير حتى يُفهم.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: English ____ in many countries.', ['speaks', 'is spoken', 'is speaking', 'spoke'], 1, 'المبني للمجهول: is + التصريف الثالث spoken.'),
            X.mcq('vocabulary', 'ما معنى «sentence»؟', ['جملة', 'فقرة', 'كلمة', 'سؤال'], 0, 'sentence = جملة.'),
            X.fill('grammar', 'أكمل بالتصريف الثالث من (write):', 'The sentence was ____ on the board.', 'written', 'was + التصريف الثالث written.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['Mistakes', 'are', 'corrected', 'every', 'Friday.'], 'are + التصريف الثالث corrected.'),
            X.translate('ترجم إلى الإنجليزية: «أُعطي الاختبار الأسبوع الماضي.»', 'The test was given last week.', 'الماضي المبني للمجهول: was + given.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'The sentence was written on the board by the teacher, and it was repeated by the whole class every morning.', ['كُتبت الجملة على السبورة بواسطة المعلمة وكان الصف كله يكررها كل صباح', 'كتب الطلاب الجملة على السبورة بأنفسهم', 'كُتبت الجملة مرة واحدة ولم يقرأها أحد', 'غيّرت المعلمة الجملة كل صباح'], 0, 'was written = كُتبت، was repeated = كانت تُكرر.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'The sentence was write on the board.', 'The sentence was written on the board.', 'بعد was نستخدم التصريف الثالث written.'),
            X.writing('اكتب ثلاث جمل عن أشياء تُفعل في مدرستك أو مدينتك مستخدماً المبني للمجهول.', 12, ['is', 'was', 'are'], 'English is taught in my school. The final test was given last week. Our classrooms are cleaned every day.', 'is/are/was + التصريف الثالث.'),
            X.speaking('انطق الجملة موضحاً المبني للمجهول:', 'The sentence was written on the board by the teacher, and it must be remembered by every student.', 'أبرز was written و must be remembered.')
          ],
          homework: 'اكتب خمس جمل عن أعمال تُنجز في مدرستك أو مدينتك مستخدماً المبني للمجهول. ثم شاهد القصة التاسعة عشرة في A2 عند 45:24:37.'
        }),

        L('العاصفة الثلجية: الأفعال المركبة', 'The Blizzard: Phrasal Verbs', {
          story: { n: 20, t: 164970, titleEn: 'The Blizzard', titleAr: 'العاصفة الثلجية', book: 'How to Stop Worrying and Start Living', rule: 'Phrasal Verbs' },
          objectives: [
            'فهم معاني أشهر الأفعال المركبة مثل check on / find out / take care of / calm down.',
            'التمييز بين الأفعال المركبة القابلة للفصل وغير القابلة للفصل.',
            'وضع ضمير المفعول بين الفعل والحرف في الأفعال القابلة للفصل: turn it off.',
            'استخدام الأفعال المركبة في وصف موقف يومي أو روتين مسائي.'
          ],
          sections: [
            S('الأفعال المركبة: فعل + حرف يغيّر المعنى', [
              'الفعل المركب (Phrasal Verb) هو فعل + حرف جر أو ظرف، ويكوّنان معنى جديداً: find out = يكتشف، check on = يطمئن على، take care of = يعتني بـ، give up = يستسلم، put on = يرتدي، turn on/off = يشغّل/يطفئ، wake up = يستيقظ، calm down = يهدأ.',
              'بعض الأفعال قابلة للفصل: turn on the light = turn the light on = turn it on. وإذا كان المفعول ضميراً (it / them / him / her) يوضع بين الفعل والحرف: turn it off (وليس turn off it)، put it on (وليس put on it).',
              'وبعضها غير قابل للفصل: check on him، look after the children، wake up early، stay in، go out. نحفظ هذه الأفعال مع معانيها لأن معناها لا يُفهم من الكلمتين منفردتين.',
              'ملاحظة: بعض الأفعال لها معنيان حسب السياق: turn on = يشغّل، و turn on someone = يهاجم شخصاً فجأة. لذلك ننتبه للسياق.'
            ]),
            S('قصة قصيرة: العاصفة الثلجية', [
              'One winter night, a big blizzard came to a small town. The wind blew hard, and snow covered the roads. Mr. Ali and his wife stayed in and turned on the radio. \"Do not go out,\" the news said. \"Stay inside and keep warm.\" Their neighbor, an old man named Karim, lived alone. Ali put on his coat and said, \"I need to check on him.\" His wife told him to take care of himself. Ali turned off the lights, walked through the snow and knocked on Karim\'s door. No answer. He looked through the window and found out that Karim was trying to fix his heater in the dark. Ali helped him turn it on again. Then they called the emergency team and waited together. In the morning, the storm passed and the sun came up. \"When worry comes to your mind,\" Mr. Ali later told his friends, \"do not just sit and worry. Put on your coat and help someone. Your worry will soon calm down.\"',
              'في ليلة شتاء، جاءت عاصفة ثلجية كبيرة إلى بلدة صغيرة. هبّت الريح بقوة، وغطى الثلج الطرق. بقي السيد علي وزوجته في البيت وشغّلا المذياع. قال الخبر: «لا تخرجوا. ابقوا في الداخل وابقوا دافئين». جارهما، رجل عجوز اسمه كريم، كان يعيش وحده. ارتدى علي معطفه وقال: «أحتاج أن أطمئن عليه». طلبت منه زوجته أن يعتني بنفسه. أطفأ علي الأنوار، ومشى عبر الثلج، وطرق باب كريم. لا جواب. نظر عبر النافذة واكتشف أن كريم كان يحاول إصلاح مدفأته في الظلام. ساعده علي على تشغيلها مرة أخرى. ثم اتصلوا بفريق الطوارئ وانتظروا معاً. في الصباح، مرّت العاصفة وأشرقت الشمس. قال السيد علي لأصدقائه لاحقاً: «عندما يأتي القلق إلى ذهنك، لا تجلس وتقلق فقط. ارتدِ معطفك وساعد شخصاً. سيهدأ قلقك قريباً».',
              'لاحظ: stayed in (بقي في الداخل)، turned on (شغّل)، go out (يخرج)، put on (يرتدي)، check on (يطمئن على)، take care of (يعتني بـ)، turned off (أطفأ)، found out (اكتشف)، turn it on (شغّلها — الضمير في الوسط)، came up (أشرقت)، calm down (يهدأ).'
            ])
          ],
          examples: [
            E('Ali put on his coat before going out.', 'ارتدى علي معطفه قبل الخروج.', 'put on = يرتدي'),
            E('He needed to check on his old neighbor.', 'احتاج أن يطمئن على جاره العجوز.', 'check on = يطمئن على'),
            E('Please turn it off; the room is too hot.', 'أطفئه من فضلك؛ الغرفة حارة جداً.', 'turn + it + off'),
            E('Karim found out that his heater was broken.', 'اكتشف كريم أن مدفأته معطلة.', 'find out = يكتشف'),
            E('Do not give up; your worry will calm down.', 'لا تستسلم؛ سيهدأ قلقك.', 'give up = يستسلم، calm down = يهدأ')
          ],
          pron: [
            P('blizzard', '/ˈblɪzərd/', 'بليز-أرد', 'النبر على الأول'),
            P('neighbor', '/ˈneɪbər/', 'نَيْ-بَر', 'النبر على الأول'),
            P('coat', '/koʊt/', 'كوت', 'الحركة /oʊ/'),
            P('heater', '/ˈhiːtər/', 'هي-تَر', 'النبر على الأول'),
            P('calm', '/kɑːm/', 'كام', 'حرف l صامت')
          ],
          vocab: [
            V('blizzard', 'عاصفة ثلجية', 'اسم', '/ˈblɪzərd/', 'A big blizzard came to the town.', 'جاءت عاصفة ثلجية كبيرة إلى البلدة.'),
            V('neighbor', 'جار', 'اسم', '/ˈneɪbər/', 'Their neighbor lived alone.', 'كان جارهم يعيش وحده.'),
            V('coat', 'معطف', 'اسم', '/koʊt/', 'Ali put on his warm coat.', 'ارتدى علي معطفه الدافئ.'),
            V('heater', 'مدفأة', 'اسم', '/ˈhiːtər/', 'Karim was trying to fix his heater.', 'كان كريم يحاول إصلاح مدفأته.'),
            V('knock', 'يطرق', 'فعل', '/nɑːk/', 'Ali knocked on the door.', 'طرق علي الباب.'),
            V('find out', 'يكتشف', 'فعل مركب', '/faɪnd aʊt/', 'He found out that the heater was broken.', 'اكتشف أن المدفأة معطلة.'),
            V('take care of', 'يعتني بـ', 'فعل مركب', '/teɪk ker əv/', 'Take care of yourself in the cold.', 'اعتنِ بنفسك في البرد.'),
            V('calm down', 'يهدأ', 'فعل مركب', '/kɑːm daʊn/', 'Your worry will soon calm down.', 'سيهدأ قلقك قريباً.')
          ],
          grammar: [
            G('الأفعال المركبة', 'Phrasal Verbs', [
              'فعل + حرف يغيّر المعنى: find out = يكتشف، check on = يطمئن على، take care of = يعتني بـ، give up = يستسلم، put on = يرتدي، turn on/off = يشغّل/يطفئ، wake up = يستيقظ، calm down = يهدأ.',
              'أفعال قابلة للفصل: turn on the light = turn the light on = turn it on. وإذا كان المفعول ضميراً (it/them/him/her) يوضع بين الفعل والحرف: turn it off (وليس turn off it)، put it on.',
              'أفعال غير قابلة للفصل: check on him، look after the children، wake up early، stay in، go out. ونحفظها مع معانيها لأن المعنى يتغير.'
            ], [
              E('Please turn it off.', 'أطفئه من فضلك.', 'الضمير بين الفعل والحرف'),
              E('She takes care of her little brother.', 'تعتني بأخيها الصغير.', 'take care of غير قابل للفصل')
            ])
          ],
          mistakes: [
            M('Please turn off it.', 'Please turn it off.', 'مع الضمير: turn + it + off.'),
            M('She put on it before going out.', 'She put it on before going out.', 'put + it + on.'),
            M('He takes care his old neighbor.', 'He takes care of his old neighbor.', 'take care of لا تُحذف منها of.'),
            M('He woke up him early.', 'He woke him up early.', 'wake + him + up.')
          ],
          dialogues: [
            DLG('علي وزوجته', 'قبل خروجه في العاصفة الثلجية.', [
              ['الزوجة', 'Ali, the news says we must stay in tonight.', 'علي، يقول الخبر إن علينا البقاء في البيت الليلة.'],
              ['علي', 'I know, but our neighbor Karim lives alone. I need to check on him.', 'أعرف، لكن جارنا كريم يعيش وحده. أحتاج أن أطمئن عليه.'],
              ['الزوجة', 'Put on your warm coat, and take care of yourself.', 'ارتدِ معطفك الدافئ، واعتنِ بنفسك.'],
              ['علي', 'I will. I will turn off the lights and knock on his door.', 'سأفعل. سأطفئ الأنوار وأطرق بابه.'],
              ['الزوجة', 'If he needs help, call the emergency team.', 'إذا احتاج مساعدة، اتصل بفريق الطوارئ.'],
              ['علي', 'I will. Helping someone is the best way to calm down.', 'سأفعل. مساعدة شخص هي أفضل طريقة لتهدئة القلق.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: Do not ____! You are almost finished.', ['give up', 'give out', 'give away', 'give back'], 0, 'give up = يستسلم.'),
            X.mcq('vocabulary', 'ما معنى «blizzard»؟', ['عاصفة ثلجية', 'أمطار غزيرة', 'رياح باردة', 'ضباب كثيف'], 0, 'blizzard = عاصفة ثلجية قوية.'),
            X.fill('grammar', 'أكمل بالحرف المفقود في الفعل المركب:', 'I need to take care ____ my old neighbor.', 'of', 'take care of = يعتني بـ.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['Ali', 'put', 'on', 'his', 'warm', 'coat.'], 'put on = يرتدي.'),
            X.translate('ترجم إلى الإنجليزية: «يجب أن تعتني بأخيك الصغير.»', 'You must take care of your little brother.', 'take care of = يعتني بـ.', ['You have to take care of your little brother.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'Ali put on his coat, went out in the snow, and checked on his old neighbor who lived alone.', ['ارتدى علي معطفه وخرج في الثلج واطمأن على جاره العجوز الذي يعيش وحده', 'بقي علي في البيت ونسي جاره العجوز', 'خرج علي ليشتري معطفاً جديداً', 'طلب علي من جاره أن يصلح المدفأة'], 0, 'put on = ارتدى، went out = خرج، checked on = اطمأن على.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'Please turn off it.', 'Please turn it off.', 'مع الضمير: turn + it + off.'),
            X.writing('اكتب ثلاث جمل عن روتينك المسائي مستخدماً ثلاثة أفعال مركبة.', 12, ['turn', 'put', 'take'], 'Every night, I turn off my phone before I sleep. I put on my coat and take care of my little sister when it is cold. Then I calm down and go to bed early.', 'turn off / put on / take care of أفعال مركبة.'),
            X.speaking('انطق الجملة موضحاً الأفعال المركبة:', 'Ali put on his coat, went out in the snow, and checked on his old neighbor.', 'صل الفعل بالحرف بسلاسة: put on، went out، checked on.')
          ],
          homework: 'اكتب خمس جمل عن يوم بارد أو موقف صعب مستخدماً خمسة أفعال مركبة. ثم شاهد القصة العشرين في A2 عند 45:49:30.'
        })
      ]
    },
    /* ================= a2-t5: الدورة الخامسة — القصص 21–25 ================= */
    {
      id: 'a2-t5', slug: 'a2-cycle-5-contrast-quantifiers-pronouns-time', icon: 'globe', color: '#38BDF8',
      ar: 'الدورة الخامسة: التناقض والكميات والضمائر والزمن', en: 'Cycle 5: Contrast, Quantifiers, Pronouns & Time',
      desc: 'القصص 21–25 من الفيديو: بعد فوات الأوان، جواب مدير المدرسة، ليلة السبت، القهوة، الكتاب المبلل — مع although / however، و a few / a little / few / little، والضمائر الانعكاسية، وضمائر غير محددة، و until / as soon as.',
      lessons: [
        L('بعد فوات الأوان: although / however', 'Too Late: although / however', {
          story: { n: 21, t: 166469, titleEn: 'Too Late', titleAr: 'بعد فوات الأوان', book: 'How to Lead', rule: 'although / however' },
          objectives: [
            'استخدام although + جملة كاملة للتعبير عن التناقض (رغم أن).',
            'استخدام however لربط جملتين متعاكستين مع الفاصلة (مع ذلك / لكن).',
            'تجنب الجمع الخاطئ بين although و but.',
            'كتابة ملاحظات ونصائح واضحة باستخدام أداتي الربط.'
          ],
          sections: [
            S('although أم however؟', [
              'نستخدم although + جملة كاملة (فاعل + فعل) للتعبير عن التناقض: Although the work was hard, Nour finished it. = رغم أن العمل كان صعباً، أنهته نور. ويمكن تقديم الجملة الثانية: Nour finished the work although it was hard.',
              'ونستخدم however بمعنى «مع ذلك / لكن» في بداية جملة مستقلة، وتُفصل بفاصلة: The work was hard. However, Nour finished it. = However, Nour finished it. وتأتي غالباً بعد نقطة أو فاصلة منقوطة.',
              'قاعدة ذهبية: لا نجمع although مع but: (خطأ) Although Nour worked hard, but nobody told her. الصحيح: Although Nour worked hard, nobody told her. ولا تأتي although وحدها كجملة: (خطأ) Although the task was hard. She finished it. الصحيح: Although the task was hard, she finished it.',
              'الفرق في البناء: although + جملة (فعل + فاعل)، أما however + جملة مستقلة وتُفصل بفاصلة عن ما بعدها: She was tired. However, she finished her work. ويمكن أن تأتي however في وسط الجملة بين فاصلتين: She was, however, very tired.'
            ]),
            S('قصة قصيرة: بعد فوات الأوان', [
              'On Monday, Nour sent a report with one small mistake. Her manager, Sami, saw the mistake but said nothing. \"I will talk to her later,\" he thought. On Wednesday, he was busy. On Thursday, Nour heard that another manager was looking for a new team member. By Friday, she had asked for a meeting. \"I am leaving the team,\" she said. \"I did not know if my work was good or bad. Nobody told me anything.\" Sami was surprised. Although Nour was one of his best workers, he had never told her. However, he realized the problem was his silence. \"I waited too long,\" he said. \"It is too late for this report, but not too late to change.\" He called Nour the same evening. He told her honestly: the report had a small mistake, but her work was excellent. Although she was still thinking about her decision, she stayed. Sami learned a lesson: feedback is like water — it is useless when it comes too late. However, even late feedback can save the next day.',
              'في يوم الاثنين، أرسلت نور تقريراً فيه خطأ صغير واحد. رآه مديرها سامي لكنه لم يقل شيئاً. فكّر: «سأتحدث معها لاحقاً». في يوم الأربعاء كان مشغولاً. في يوم الخميس، سمعت نور أن مديراً آخر يبحث عن عضو جديد لفريقه. ومع يوم الجمعة، كانت قد طلبت موعداً للحديث. قالت: «سأترك الفريق. لم أكن أعرف إن كان عملي جيداً أم سيئاً. لم يخبرني أحد بأي شيء». فوجئ سامي. رغم أن نور كانت من أفضل عاملاته، لم يخبرها ذلك يوماً. لكنه أدرك أن المشكلة كانت في صمته. قال: «انتظرت طويلاً. لقد فات الأوان لهذا التقرير، لكن لم يفت الأوان للتغيير». اتصل بنور في المساء نفسه. أخبرها بصدق: كان في التقرير خطأ صغير، لكن عملها ممتاز. رغم أنها كانت لا تزال تفكر في قرارها، بقيت. تعلّم سامي درساً: الملاحظات كالماء — لا تنفع عندما تصل متأخرة جداً. لكن حتى الملاحظات المتأخرة يمكن أن تنقذ اليوم التالي.',
              'لاحظ: Although Nour was one of his best workers, he had never told her (although + جملة)، However, he realized the problem was his silence (however + جملة مستقلة)، Although she was still thinking..., she stayed.'
            ])
          ],
          examples: [
            E('Although Nour worked hard, nobody told her.', 'رغم أن نور عملت بجد، لم يخبرها أحد.', 'although + جملة'),
            E('Although the report had a small mistake, her work was excellent.', 'رغم أن في التقرير خطأ صغيراً، كان عملها ممتازاً.', 'تناقض بـ although'),
            E('She was tired. However, she finished her work.', 'كانت متعبة. ومع ذلك، أنهت عملها.', 'however + جملة مستقلة'),
            E('However, even late feedback can save the next day.', 'ومع ذلك، حتى الملاحظات المتأخرة يمكن أن تنقذ اليوم التالي.', 'however في بداية الجملة'),
            E('Although it is uncomfortable, honest feedback helps people grow.', 'رغم أنه مزعج، الملاحظات الصادقة تساعد الناس على النمو.', 'although + جملة كاملة')
          ],
          pron: [
            P('although', '/ɔːlˈðoʊ/', 'أول-ذو', 'الحرفان gh صامتان'),
            P('however', '/haʊˈevər/', 'هاو-إڤَر', 'النبر على المقطع الثاني'),
            P('report', '/rɪˈpɔːrt/', 'رِ-پورت', 'اسم: النبر على الثاني'),
            P('mistake', '/mɪˈsteɪk/', 'مِ-ستَيك', 'النبر على الثاني'),
            P('feedback', '/ˈfiːdbæk/', 'فيد-باك', 'النبر على الأول')
          ],
          vocab: [
            V('although', 'رغم أن', 'أداة ربط', '/ɔːlˈðoʊ/', 'Although Nour worked hard, nobody praised her.', 'رغم أن نور عملت بجد، لم يمدحها أحد.'),
            V('however', 'مع ذلك / لكن', 'ظرف ربط', '/haʊˈevər/', 'However, he realized the problem was his silence.', 'مع ذلك، أدرك أن المشكلة كانت في صمته.'),
            V('report', 'تقرير', 'اسم', '/rɪˈpɔːrt/', 'Nour sent a report with one small mistake.', 'أرسلت نور تقريراً فيه خطأ صغير.'),
            V('mistake', 'خطأ', 'اسم', '/mɪˈsteɪk/', 'The report had a small mistake.', 'كان في التقرير خطأ صغير.'),
            V('feedback', 'ملاحظات / تقييم', 'اسم', '/ˈfiːdbæk/', 'Feedback is like water; it must come in time.', 'الملاحظات كالماء؛ يجب أن تصل في وقتها.'),
            V('silence', 'صمت', 'اسم', '/ˈsaɪləns/', 'The problem was his silence.', 'كانت المشكلة في صمته.'),
            V('realize', 'يدرك', 'فعل', '/ˈriːəlaɪz/', 'He realized his mistake too late.', 'أدرك خطأه متأخراً جداً.'),
            V('decision', 'قرار', 'اسم', '/dɪˈsɪʒən/', 'Nour was still thinking about her decision.', 'كانت نور لا تزال تفكر في قرارها.')
          ],
          grammar: [
            G('although / however', 'although / however', [
              'although + جملة كاملة = رغم أن: Although the work was hard, she finished it. / She finished it although it was hard.',
              'however = مع ذلك / لكن، تبدأ جملة مستقلة وتُفصل بفاصلة: She was tired. However, she finished her work. ويمكن أن تأتي بين فاصلتين: She was, however, tired.',
              'لا نجمع although مع but: (خطأ) Although she worked hard, but nobody told her → Although she worked hard, nobody told her. ولا نقف عند جملة although: (خطأ) Although the task was hard. She finished it.'
            ], [
              E('Although the task was hard, she finished it.', 'رغم أن المهمة كانت صعبة، أنهتها.', 'although + جملة'),
              E('She was tired. However, she finished her work.', 'كانت متعبة. ومع ذلك، أنهت عملها.', 'however + فاصلة')
            ])
          ],
          mistakes: [
            M('Although Nour worked hard, but nobody told her.', 'Although Nour worked hard, nobody told her.', 'لا نستخدم but مع although.'),
            M('Although the report have a mistake, her work was good.', 'Although the report had a mistake, her work was good.', 'بعد although جملة كاملة بزمنها الصحيح.'),
            M('The work was hard. However she finished it.', 'The work was hard. However, she finished it.', 'however تُفصل بفاصلة عن الجملة التي بعدها.'),
            M('Although the task was hard. She finished it.', 'Although the task was hard, she finished it.', 'جملة although لا تقف وحدها؛ ترتبط بجملة النتيجة.')
          ],
          dialogues: [
            DLG('سامي ونور', 'بعد أن طلبت نور ترك الفريق.', [
              ['سامي', 'Nour, you are leaving? Why didn\'t you tell me?', 'نور، أنتِ ترحلين؟ لماذا لم تخبريني؟'],
              ['نور', 'You never told me if my work was good or bad. I felt invisible.', 'لم تخبرني أبداً إن كان عملي جيداً أم سيئاً. شعرت أنني غير مرئية.'],
              ['سامي', 'Although you were one of my best workers, I never said it. That was my mistake.', 'رغم أنك كنتِ من أفضل عاملاتي، لم أقلها أبداً. كان ذلك خطأي.'],
              ['نور', 'The report had one small mistake. You saw it on Monday, right?', 'كان في التقرير خطأ صغير. رأيته يوم الاثنين، صحيح؟'],
              ['سامي', 'Yes. However, I waited too long to talk to you. I am sorry.', 'نعم. ومع ذلك، انتظرت طويلاً لأتحدث معك. أنا آسف.'],
              ['نور', 'Although it is late, thank you for telling me the truth. I will stay.', 'رغم أن الوقت متأخر، شكراً لأنك أخبرتني الحقيقة. سأبقى.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: ____ Nour worked hard, nobody praised her.', ['Although', 'However', 'But', 'Because'], 0, 'التناقض مع جملة كاملة → Although + جملة.'),
            X.mcq('vocabulary', 'ما معنى «feedback»؟', ['ملاحظات / تقييم', 'خطأ', 'تقرير', 'هدوء'], 0, 'feedback = ملاحظات وتقييم للعمل.'),
            X.fill('grammar', 'أكمل بأداة الربط الصحيحة (Although / However) مع الفاصلة عند اللزوم:', 'She was tired. ____, she finished her work.', 'However', 'بعد النقطة وجملة مستقلة → However،.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['Although', 'the', 'task', 'was', 'hard,', 'she', 'finished', 'it.'], 'Although + جملة + فاصلة + جملة النتيجة.'),
            X.translate('ترجم إلى الإنجليزية: «رغم أن العمل كان صعباً، أنهته نور.»', 'Although the work was hard, Nour finished it.', 'although + جملة كاملة.', ['Although the work was difficult, Nour finished it.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'Although Nour was one of his best workers, Sami had never told her. However, he realized the problem was his silence.', ['رغم أن نور كانت من أفضل العاملات، لم يخبرها سامي ذلك يوماً، لكنه أدرك أن المشكلة في صمته', 'أخبر سامي نور منذ البداية أنها من أفضل العاملات', 'كانت نور أسوأ عاملة ولم يهتم سامي بذلك', 'صمت سامي كان بسبب أن نور تركت الفريق منذ الاثنين'], 0, 'Although = رغم أن، However = مع ذلك، silence = صمت.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'Although Nour worked hard, but nobody told her.', 'Although Nour worked hard, nobody told her.', 'لا نستخدم but مع although.'),
            X.writing('اكتب ثلاث جمل عن موقف مررت به مستخدماً although مرة و however مرة.', 12, ['although', 'however'], 'Although I was tired, I finished my homework. My brother helped me with the last question. However, I still need to check my answers.', 'although + جملة، however + جملة مستقلة بعد نقطة.'),
            X.speaking('انطق الجملة موضحاً التناقض:', 'Although the report had a small mistake, Nour was a great worker. However, Sami had never told her.', 'خذ نفساً قصيراً بعد although، وأبرز However في بداية الجملة الثانية.')
          ],
          homework: 'اكتب خمس جمل نصائح لقائد فريق مستخدماً although و however. ثم شاهد القصة الحادية والعشرين في A2 عند 46:14:29.'
        }),

        L('جواب مدير المدرسة: a few / a little / few / little', 'The Headmaster\'s Answer: a few / a little / few / little', {
          story: { n: 22, t: 168418, titleEn: 'The Headmaster\'s Answer', titleAr: 'جواب مدير المدرسة', book: 'How to Win Friends and Influence People', rule: 'a few / a little / few / little' },
          objectives: [
            'التمييز بين الأسماء المعدودة وغير المعدودة مع few / little.',
            'استخدام a few / a little للمعنى الإيجابي (قليل كافٍ) و few / little للمعنى السلبي (قليل جداً).',
            'اختيار الصيغة الصحيحة حسب نوع الاسم في الجملة.',
            'وصف كمية الوقت والمال والأصدقاء والفرص بدقة.'
          ],
          sections: [
            S('كمية قليلة: a few أم few؟ و a little أم little؟', [
              'مع الأسماء الجمع المعدودة نستخدم a few = بضع / بعض (عدد قليل لكنه كافٍ): a few friends، a few good grades، a few days. مثال: I have a few friends in this city. = لدي بعض الأصدقاء في هذه المدينة.',
              'ومعها أيضاً few بدون a = قليل جداً (معنى سلبي / نفي): Few students cause this much trouble. = قلة من الطلاب يسببون كل هذه المشاكل. أي «ليسوا كثيرين».',
              'مع الأسماء غير المعدودة نستخدم a little = قليل (كافٍ): a little time، a little money، a little talent. مثال: There is a little milk in the fridge. = هناك قليل من الحليب (يكفي للقهوة).',
              'و little بدون a = قليل جداً (معنى سلبي): There is little money for the art club. = لا يوجد إلا القليل جداً من المال للنادي الفني. وتذكّر: few + جمع معدود، little + غير معدود، والفرق بينهما وبين a هو الفرق بين النظرة السلبية والإيجابية.'
            ]),
            S('قصة قصيرة: جواب مدير المدرسة', [
              'A boy named Tarek was sent to the headmaster\'s office three times in one week. The teachers said, \"Few students cause this much trouble.\" The headmaster looked at the boy\'s file. He had a few good grades, a little talent for drawing, and a few friends who liked him. \"I have a little time before the next class,\" the headmaster said. He called Tarek in and said, \"I noticed a few things about you. You have a little talent for drawing, and few students can draw hands as well as you. However, you have a few problems with anger.\" Tarek was surprised. \"A few teachers say you are bad,\" the headmaster said. \"But I think there is only a little truth in that.\" Then he gave the boy a small job: draw a few posters for the school. There was little money for the art club, but a little effort from Tarek changed everything. In a few weeks, Tarek was known as the school artist, and he had few problems.',
              'أُرسل صبي اسمه تارق إلى مكتب مدير المدرسة ثلاث مرات في أسبوع واحد. قال المعلمون: «قلة من الطلاب يسببون كل هذه المشاكل». اطّلع المدير على ملف الصبي. كانت له بضع درجات جيدة، وموهبة قليلة في الرسم، وبضعة أصدقاء يحبونه. قال المدير: «لديّ قليل من الوقت قبل الحصة التالية». استدعى تارقاً وقال: «لاحظت بضعة أشياء عنك. لديك موهبة قليلة في الرسم، وقلة من الطلاب يستطيعون رسم الأيدي مثلك. لكن لديك بضع مشكلات مع الغضب». فوجئ تارق. قال المدير: «بعض المعلمين يقولون إنك سيئ. لكني أظن أن في ذلك قدراً قليلاً من الحقيقة فقط». ثم أعطاه مهمة صغيرة: أن يرسم بضعة ملصقات للمدرسة. كان هناك القليل جداً من المال للنادي الفني، لكن جهداً قليلاً من تارق غيّر كل شيء. خلال أسابيع قليلة، عُرف تارق بأنه رسام المدرسة، ولم يعد لديه إلا مشكلات قليلة جداً.',
              'لاحظ: Few students (قلة، سلبي)، a few good grades / a few friends / a few things / a few posters (بضع، إيجابي)، a little talent / a little time / a little truth / a little effort (قليل، إيجابي)، little money (قليل جداً، سلبي).'
            ])
          ],
          examples: [
            E('I have a few friends in this city.', 'لدي بعض الأصدقاء في هذه المدينة.', 'a few + جمع معدود (إيجابي)'),
            E('Few students were late today.', 'قلة من الطلاب تأخروا اليوم.', 'few + جمع معدود (سلبي)'),
            E('There is a little milk in the fridge.', 'هناك قليل من الحليب في الثلاجة.', 'a little + غير معدود (إيجابي)'),
            E('He has little patience for noise.', 'لديه صبر قليل جداً على الضجيج.', 'little + غير معدود (سلبي)'),
            E('She made a few mistakes but learned a lot.', 'ارتكبت بضع أخطاء لكنها تعلمت كثيراً.', 'a few + جمع معدود')
          ],
          pron: [
            P('headmaster', '/ˌhedˈmæstər/', 'هيد-ما-ستَر', 'النبر على المقطع الثاني'),
            P('talent', '/ˈtælənt/', 'تا-لِنت', 'النبر على الأول'),
            P('drawing', '/ˈdrɔːɪŋ/', 'درو-إنگ', 'النبر على الأول'),
            P('patience', '/ˈpeɪʃəns/', 'پَي-شِنس', 'النبر على الأول'),
            P('effort', '/ˈefərt/', 'إ-فَرت', 'النبر على الأول')
          ],
          vocab: [
            V('headmaster', 'مدير مدرسة', 'اسم', '/ˌhedˈmæstər/', 'The headmaster called Tarek into his office.', 'استدعى مدير المدرسة تارقاً إلى مكتبه.'),
            V('talent', 'موهبة', 'اسم', '/ˈtælənt/', 'He had a little talent for drawing.', 'كانت لديه موهبة قليلة في الرسم.'),
            V('drawing', 'رسم', 'اسم', '/ˈdrɔːɪŋ/', 'His drawing of hands was excellent.', 'كان رسمه للأيدي ممتازاً.'),
            V('patience', 'صبر', 'اسم', '/ˈpeɪʃəns/', 'The headmaster had a little patience left.', 'بقي لدى المدير قليل من الصبر.'),
            V('effort', 'جهد', 'اسم', '/ˈefərt/', 'A little effort from Tarek changed everything.', 'جهد قليل من تارق غيّر كل شيء.'),
            V('grade', 'درجة دراسية', 'اسم', '/ɡreɪd/', 'He had a few good grades.', 'كانت له بضع درجات جيدة.'),
            V('poster', 'ملصق', 'اسم', '/ˈpoʊstər/', 'He drew a few posters for the school.', 'رسم بضعة ملصقات للمدرسة.'),
            V('trouble', 'مشكلة / إزعاج', 'اسم', '/ˈtrʌbl/', 'Few students cause this much trouble.', 'قلة من الطلاب يسببون كل هذه المشاكل.')
          ],
          grammar: [
            G('a few / a little / few / little', 'a few / a little / few / little', [
              'a few + جمع معدود = بضع (إيجابي، عدد قليل كافٍ): a few friends، a few days. / few + جمع معدود = قليل جداً (سلبي): Few students were late.',
              'a little + غير معدود = قليل (إيجابي، كافٍ): a little time، a little milk. / little + غير معدود = قليل جداً (سلبي): little money، little hope.',
              'قاعدة الاختيار: انظر إلى الاسم أولاً (معدود جمع أم غير معدود)، ثم إلى المعنى (إيجابي كافٍ أم سلبي قليل جداً).'
            ], [
              E('I have a few friends here.', 'لدي بعض الأصدقاء هنا.', 'جمع معدود + معنى إيجابي'),
              E('There is little time before the exam.', 'بقي وقت قليل جداً قبل الاختبار.', 'غير معدود + معنى سلبي')
            ])
          ],
          mistakes: [
            M('I have a few money with me.', 'I have a little money with me.', 'money غير معدود → a little.'),
            M('I have few friends here, and I am happy.', 'I have a few friends here, and I am happy.', 'المعنى إيجابي → a few.'),
            M('There are a little books on the desk.', 'There are a few books on the desk.', 'books جمع معدود → a few.'),
            M('She has little friends in her class.', 'She has few friends in her class.', 'friends جمع معدود → few.')
          ],
          dialogues: [
            DLG('المدير وتارق', 'في مكتب مدير المدرسة.', [
              ['المدير', 'Tarek, sit down. Do you know why you are here?', 'تارق، اجلس. هل تعرف لماذا أنت هنا؟'],
              ['تارق', 'Because I caused trouble again. Few teachers believe in me.', 'لأنني أسببت مشكلة مرة أخرى. قلة من المعلمين يثقون بي.'],
              ['المدير', 'I looked at your file. You have a few good grades, and you have a little talent for drawing.', 'اطلعت على ملفك. لديك بضع درجات جيدة، ولديك موهبة قليلة في الرسم.'],
              ['تارق', 'Really? Nobody told me that before.', 'حقاً؟ لم يخبرني أحد بذلك من قبل.'],
              ['المدير', 'You also have a few problems with anger. But there is only a little truth in what the teachers say about you.', 'لديك أيضاً بضع مشكلات مع الغضب. لكن في ما يقوله المعلمون عنك قدراً قليلاً فقط من الحقيقة.'],
              ['تارق', 'Give me a chance, and I will draw a few posters for the school!', 'أعطني فرصة، وسأرسم بضعة ملصقات للمدرسة!']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: I have ____ money in my pocket, so I can buy a sandwich.', ['a few', 'a little', 'few', 'many'], 1, 'money غير معدود + معنى كافٍ → a little.'),
            X.mcq('vocabulary', 'ما معنى «talent»؟', ['موهبة', 'جهد', 'صبر', 'درجة'], 0, 'talent = موهبة طبيعية.'),
            X.fill('grammar', 'أكمل بـ a few / few / a little / little:', 'There is ____ milk in the fridge, so we can make coffee.', 'a little', 'milk غير معدود + معنى كافٍ → a little.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['She', 'has', 'a', 'few', 'friends', 'in', 'this', 'city.'], 'a few + جمع معدود.'),
            X.translate('ترجم إلى الإنجليزية: «لدي القليل من الوقت، لكنني سأساعدك.»', 'I have a little time, but I will help you.', 'time غير معدود + معنى إيجابي → a little.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'There was little money for the art club, but a little effort from Tarek changed everything.', ['كان هناك القليل جداً من المال للنادي الفني، لكن جهداً قليلاً من تارق غيّر كل شيء', 'كان هناك كثير من المال، ولم يحتج النادي إلى أي جهد', 'كان جهد تارق كبيراً جداً لكنه لم يغيّر شيئاً', 'لم يكن هناك أي طلاب في النادي الفني'], 0, 'little money = قليل جداً (سلبي)، a little effort = جهد قليل كافٍ (إيجابي).'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'I have a few money with me.', 'I have a little money with me.', 'money غير معدود → a little.'),
            X.writing('اكتب ثلاث جمل عن وقتك وأصدقائك ودراستك مستخدماً few و little (مع a أو بدونها).', 12, ['few', 'little'], 'I have a few friends who play football with me. I also have a little time for drawing every evening. Few students know that our school has a small art club, so we have little money for new tools.', 'a few/few مع المعدود، a little/little مع غير المعدود.'),
            X.speaking('انطق الجملة موضحاً الفرق بين little و a little:', 'There was little money for the art club, but a little effort from Tarek changed everything.', 'أبرز little بدون a (قليل جداً)، ثم a little (قليل كافٍ).')
          ],
          homework: 'اكتب خمس جمل عن وقتك ومالك وأصدقائك مستخدماً a few / few / a little / little. ثم شاهد القصة الثانية والعشرين في A2 عند 46:46:58.'
        }),

        L('ليلة السبت: الضمائر الانعكاسية', 'Saturday Night: Reflexive Pronouns', {
          story: { n: 23, t: 169967, titleEn: 'Saturday Night', titleAr: 'ليلة السبت', book: 'How to Stop Worrying and Start Living', rule: 'Reflexive Pronouns' },
          objectives: [
            'حفظ الضمائر الانعكاسية: myself / yourself / himself / herself / itself / ourselves / yourselves / themselves.',
            'استخدام الضمير الانعكاسي عندما يكون الفاعل والمفعول نفس الشخص.',
            'استخدام by + ضمير انعكاسي بمعنى «بمفرده / بنفسه».',
            'التعبير عن الراحة والثقة بالنفس واللطف مع الذات بجمل صحيحة.'
          ],
          sections: [
            S('الضمائر الانعكاسية: نفسي ونفسك...', [
              'الضمائر الانعكاسية (Reflexive Pronouns) تعود على الفاعل نفسه: myself (نفسي)، yourself (نفسك للمفرد)، himself (نفسه)، herself (نفسها)، itself (نفسه لغير العاقل)، ourselves (أنفسنا)، yourselves (أنفسكم)، themselves (أنفسهم).',
              'نستخدمها عندما يكون الفاعل والمفعول نفس الشخص: She blamed herself for the mistake. = لامت نفسها على الخطأ. He talked to himself before the exam. = تحدث إلى نفسه. I gave myself a break. = أعطيت نفسي استراحة. They enjoyed themselves at the party. = استمتعوا في الحفلة.',
              'بعد by تعني «بمفرده / بنفسه دون مساعدة»: She studied by herself. = درست بمفردها. He wrote the letter himself. = كتب الرسالة بنفسه (تأكيد). We can do it by ourselves. = نستطيع فعلها بأنفسنا.',
              'تنبيه: لا نستخدم ضمير المفعول العادي (me / him / her / them) بدلاً من الانعكاسي عندما يكون الفاعل والمفعول شخصاً واحداً: (خطأ) She blamed her for the mistake → She blamed herself. (خطأ) They enjoyed them at the party → They enjoyed themselves.'
            ]),
            S('قصة قصيرة: ليلة السبت', [
              'Every Saturday night, Rana felt worried. She thought about the next week, the exam on Monday and every mistake she had made. She said to herself, \"I am never good enough.\" Her mother saw her sitting alone and said, \"Rana, you should give yourself a break. You have worked hard. You can enjoy yourself for one evening.\" Rana laughed: \"Myself? I do not even know how to relax by myself!\" Her mother made tea and they watched an old film together. Rana did not check her phone. She did not blame herself for not studying. \"I have to be kind to myself,\" she thought. On Sunday morning, she studied better than before. She even helped her little brother with his homework: \"If you cannot believe in yourself, remember that I believe in you.\"',
              'كل ليلة سبت، كانت رنا تشعر بالقلق. كانت تفكر في الأسبوع القادم، وفي اختبار الاثنين، وفي كل خطأ ارتكبته. كانت تقول لنفسها: «أنا لست جيدة بما يكفي أبداً». رأتها أمها جالسة وحدها فقالت: «رنا، عليك أن تعطي نفسك استراحة. لقد عملت بجد. يمكنك أن تستمتعي بليلتك الواحدة». ضحكت رنا: «أنا؟ أنا لا أعرف حتى كيف أسترخي بمفردي!» أعدّت أمها الشاي وشاهدا فيلماً قديماً معاً. لم تتفقد رنا هاتفها. لم تلُم نفسها على عدم الدراسة. فكّرت: «عليّ أن أكون لطيفة مع نفسي». في صباح الأحد، درست أفضل من قبل. حتى أنها ساعدت أخاها الصغير في واجبه: «إذا لم تستطع أن تؤمن بنفسك، تذكّر أنني أؤمن بك».',
              'لاحظ: said to herself (قالت لنفسها)، give yourself a break (أعطي نفسك استراحة)، enjoy yourself (استمتعي)، relax by myself (أسترخي بمفردي)، blame herself (تلوم نفسها)، be kind to myself (أكون لطيفة مع نفسي)، believe in yourself (تؤمن بنفسك).'
            ])
          ],
          examples: [
            E('Rana said to herself, "I am never good enough."', 'قالت رنا لنفسها: «أنا لست جيدة بما يكفي أبداً».', 'said to herself = قالت لنفسها'),
            E('You should give yourself a break.', 'عليك أن تعطي نفسك استراحة.', 'الفاعل والمفعول نفس الشخص'),
            E('You can enjoy yourself for one evening.', 'يمكنك أن تستمتع بمساء واحد.', 'enjoy yourself = تستمتع'),
            E('I do not know how to relax by myself.', 'لا أعرف كيف أسترخي بمفردي.', 'by myself = بمفردي'),
            E('She did not blame herself for not studying.', 'لم تلُم نفسها على عدم الدراسة.', 'blame oneself = يلوم نفسه')
          ],
          pron: [
            P('worry', '/ˈwɜːri/', 'وِر-ي', 'النبر على الأول'),
            P('relax', '/rɪˈlæks/', 'رِ-لاكس', 'النبر على الثاني'),
            P('blame', '/bleɪm/', 'بليم', 'الحركة /eɪ/'),
            P('yourself', '/jɔːrˈself/', 'يور-سِلف', 'النبر على المقطع الثاني'),
            P('ourselves', '/aʊərˈselvz/', 'آوَر-سِلفز', 'النبر على المقطع الثاني')
          ],
          vocab: [
            V('worry', 'يقلق', 'فعل', '/ˈwɜːri/', 'Rana worried every Saturday night.', 'كانت رنا تقلق كل ليلة سبت.'),
            V('relax', 'يسترخي', 'فعل', '/rɪˈlæks/', 'She did not know how to relax by herself.', 'لم تكن تعرف كيف تسترخي بمفردها.'),
            V('blame', 'يلوم', 'فعل', '/bleɪm/', 'She did not blame herself for resting.', 'لم تلُم نفسها على الراحة.'),
            V('enjoy oneself', 'يستمتع', 'تعبير', '/ɪnˈdʒɔɪ wʌnˈself/', 'You can enjoy yourself for one evening.', 'يمكنك أن تستمتع بمساء واحد.'),
            V('break', 'استراحة', 'اسم', '/breɪk/', 'Give yourself a break after studying.', 'أعطِ نفسك استراحة بعد الدراسة.'),
            V('kindness', 'لطف', 'اسم', '/ˈkaɪndnəs/', 'She showed kindness to herself.', 'أظهرت لطفاً مع نفسها.'),
            V('stress', 'توتر / ضغط', 'اسم', '/stres/', 'Too much study can cause stress.', 'الدراسة الكثيرة جداً قد تسبب توتراً.'),
            V('themselves', 'أنفسهم', 'ضمير انعكاسي', '/ðəmˈselvz/', 'They enjoyed themselves at the party.', 'استمتعوا في الحفلة.')
          ],
          grammar: [
            G('الضمائر الانعكاسية', 'Reflexive Pronouns', [
              'myself / yourself / himself / herself / itself / ourselves / yourselves / themselves تعود على الفاعل نفسه: She blamed herself. He talked to himself. They enjoyed themselves.',
              'تأتي بعد الفعل عندما يكون الفاعل والمفعول نفس الشخص: I gave myself a break. وبعد by بمعنى بمفرده: She studied by herself. He wrote it himself.',
              'لا نستخدم me / him / her / them بدلاً منها: (خطأ) She blamed her for the mistake → She blamed herself. (خطأ) They enjoyed them at the party → They enjoyed themselves.'
            ], [
              E('I gave myself a break.', 'أعطيت نفسي استراحة.', 'myself تعود على I'),
              E('She studied by herself.', 'درست بمفردها.', 'by + ضمير انعكاسي')
            ])
          ],
          mistakes: [
            M('She blamed her for the mistake.', 'She blamed herself for the mistake.', 'الفاعل والمفعول نفس الشخص → herself.'),
            M('He talked to him before the exam.', 'He talked to himself before the exam.', 'المعنى: تحدث إلى نفسه.'),
            M('I relaxed by my own.', 'I relaxed by myself.', 'بمعنى بمفرده: by + ضمير انعكاسي.'),
            M('They enjoyed them at the party.', 'They enjoyed themselves at the party.', 'enjoy oneself = استمتع.')
          ],
          dialogues: [
            DLG('رنا وأمها', 'ليلة السبت بعد أن رأتها أمها جالسة وحدها.', [
              ['الأم', 'Rana, why are you sitting by yourself?', 'رنا، لماذا تجلسين بمفردك؟'],
              ['رنا', 'I keep thinking about the exam. I always tell myself I am not ready.', 'أستمر في التفكير في الاختبار. أقول لنفسي دائماً إنني غير مستعدة.'],
              ['الأم', 'You have studied hard. Give yourself a break tonight.', 'لقد درستِ بجد. أعطي نفسك استراحة الليلة.'],
              ['رنا', 'But I feel bad when I relax myself for one evening.', 'لكنني أشعر بالسوء عندما أسترخي مساءً واحداً.'],
              ['الأم', 'You must be kind to yourself. You can enjoy yourself and still do well.', 'عليك أن تكوني لطيفة مع نفسك. يمكنك أن تستمتعي وتنجحي معاً.'],
              ['رنا', 'You are right. Tonight, I will relax myself and not blame myself for it.', 'أنتِ على حق. الليلة سأسترخي ولن ألوم نفسي على ذلك.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: She looked in the mirror and talked to ____.', ['her', 'herself', 'she', 'hers'], 1, 'الفاعل والمفعول نفس الشخص → herself.'),
            X.mcq('vocabulary', 'ما معنى «relax»؟', ['يسترخي', 'يقلق', 'يلوم', 'ينام'], 0, 'relax = يسترخي ويهدأ.'),
            X.fill('grammar', 'أكمل بضمير انعكاسي مناسب:', 'They enjoyed ____ at the party last night.', 'themselves', 'enjoy oneself → themselves مع they.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['She', 'should', 'give', 'herself', 'a', 'break.'], 'give + herself + a break.'),
            X.translate('ترجم إلى الإنجليزية: «لقد أعطيتُ نفسي استراحة.»', 'I gave myself a break.', 'الفاعل I → myself.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'She said to herself, "I am never good enough", but her mother told her to give herself a break.', ['قالت لنفسها إنها ليست جيدة بما يكفي، لكن أمها طلبت منها أن تعطي نفسها استراحة', 'أخبرت أمها أنها لن تدرس أبداً مرة أخرى', 'طلبت الأم من ابنتها أن تكمل الدراسة طوال الليل', 'قالت رنا لأمها إن الاختبار سهل جداً'], 0, 'said to herself = قالت لنفسها، give herself a break = تعطي نفسها استراحة.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'She blamed her for the mistake.', 'She blamed herself for the mistake.', 'الفاعل والمفعول نفس الشخص → herself.'),
            X.writing('اكتب ثلاث جمل عن الاعتناء بنفسك مستخدماً ضميرين انعكاسيين على الأقل (myself / yourself ...).', 12, ['myself', 'yourself'], 'I always tell myself to stay calm before an exam. I give myself a short break after studying, and I sometimes make a cup of tea for myself. You should also be kind to yourself.', 'الضمائر الانعكاسية تعود على الفاعل نفسه.'),
            X.speaking('انطق الجملة موضحاً الضمائر الانعكاسية:', 'I should give myself a break, and I can enjoy myself for one evening.', 'أبرز myself في كلتا الجملتين.')
          ],
          homework: 'اكتب خمس جمل عن راحتك وثقتك بنفسك مستخدماً الضمائر الانعكاسية. ثم شاهد القصة الثالثة والعشرين في A2 عند 47:12:47.'
        }),

        L('القهوة: الضمائر غير المحددة', 'The Coffee: Indefinite Pronouns', {
          story: { n: 24, t: 171650, titleEn: 'The Coffee', titleAr: 'القهوة', book: 'The E-Myth Revisited', rule: 'Indefinite Pronouns' },
          objectives: [
            'استخدام الضمائر غير المحددة للأشخاص: everyone / someone / anyone / no one.',
            'استخدام الضمائر غير المحددة للأشياء والأماكن: something / anything / nothing / somewhere وغيرها.',
            'إسناد فعل مفرد لكل هذه الضمائر.',
            'التمييز بين some- في الإثبات والعروض و any- في السؤال والنفي و no- في المعنى المنفي.'
          ],
          sections: [
            S('الضمائر غير المحددة: الكل، البعض، أي، لا أحد', [
              'للأشخاص: everyone / everybody = الجميع، someone / somebody = شخص ما، anyone / anybody = أي شخص / شخص ما (في السؤال)، no one / nobody = لا أحد. للأشياء: everything = كل شيء، something = شيء ما، anything = أي شيء (في السؤال)، nothing = لا شيء. للأماكن: everywhere = في كل مكان، somewhere = في مكان ما، anywhere = أي مكان، nowhere = في أي مكان (مع النفي).',
              'نستخدم some- (someone, something, somewhere) في الجمل الإثباتية والعروض: Someone ordered a cup with milk. Would you like something cold? ونستخدم any- (anyone, anything, anywhere) في السؤال والنفي: Is there anything I can do? I did not see anyone.',
              'نستخدم no- (no one, nobody, nothing, nowhere) مع فعل مثبت لكن المعنى منفي: Nobody stayed for a second cup. Nothing was wrong with his coffee beans. ولا نجمعها مع نفي آخر: (خطأ) I did not see nobody → I did not see anybody / I saw nobody.',
              'كل هذه الضمائر تأخذ فعلاً مفرداً حتى لو كان معناها جمعاً: Everyone likes coffee. (وليس like) / Someone is at the door. / Nothing was wrong. وتأتي الصفة بعدها لا قبلها: something cold (وليس cold something)، someone famous.'
            ]),
            S('قصة قصيرة: القهوة', [
              'A small coffee shop owner named Karim thought he knew everything about his customers. \"Everyone loves strong coffee,\" he said. \"Nobody wants sugar. Anyone can see that.\" One Monday, he watched his customers carefully. Someone ordered a cup with milk and no sugar. Someone else asked for a very light coffee. No one ordered his famous strong mix, and nobody stayed for a second cup. \"Something is wrong,\" Karim thought. \"Is there anything I can do?\" He decided to ask everyone a simple question: \"How do you like your coffee?\" He listened and wrote every answer. Some people wanted it strong; others wanted it light. Nothing was wrong with his coffee beans — everything was wrong with his menu. The next week, he put a small card on each table: \"Tell us how you like your coffee, and we will make it for you.\" \"Anyone can buy coffee,\" Karim says now, \"but only someone who listens can build a business.\"',
              'ظن صاحب مقهى صغير اسمه كريم أنه يعرف كل شيء عن زبائنه. قال: «الجميع يحبون القهوة القوية. لا أحد يريد السكر. أي شخص يستطيع أن يرى ذلك». في أحد أيام الاثنين، راقب زبائنه بتمعّن. طلب شخص ما فنجاناً بالحليب دون سكر. وطلب شخص آخر قهوة خفيفة جداً. لم يطلب أحد خلطته القوية الشهيرة، ولم يبقَ أحد لفنجان ثانٍ. فكّر كريم: «هناك شيء ما خطأ. هل هناك أي شيء أستطيع فعله؟» قرر أن يسأل الجميع سؤالاً بسيطاً: «كيف تحب قهوتك؟» استمع وكتب كل إجابة. أراد بعض الناس قهوتهم قوية؛ وأراد آخرون أن تكون خفيفة. لم يكن هناك أي خطأ في حبوب قهوته — كان كل الخطأ في قائمة المشروبات. في الأسبوع التالي، وضع بطاقة صغيرة على كل طاولة: «أخبرنا كيف تحب قهوتك، وسنجهّزها لك». يقول كريم الآن: «أي شخص يستطيع شراء القهوة، لكن فقط من يستمع هو من يستطيع بناء عمل تجاري».',
              'لاحظ: everyone / nobody / anyone (أشخاص)، someone / no one / everyone (أشخاص)، something / anything / nothing / everything (أشياء)، وكلها تأخذ فعلاً مفرداً: Everyone loves... / Nobody wants... / Nothing was...'
            ])
          ],
          examples: [
            E('Everyone in the shop likes strong coffee.', 'الجميع في المتجر يحبون القهوة القوية.', 'everyone + فعل مفرد'),
            E('Someone ordered a cup with milk.', 'طلب شخص ما فنجاناً بالحليب.', 'someone في الإثبات'),
            E('Is there anything I can do?', 'هل هناك أي شيء أستطيع فعله؟', 'anything في السؤال'),
            E('Nobody stayed for a second cup.', 'لم يبقَ أحد لفنجان ثانٍ.', 'nobody = لا أحد (فعل مثبت)'),
            E('Nothing was wrong with his coffee beans.', 'لم يكن هناك أي خطأ في حبوب قهوته.', 'nothing + فعل مفرد')
          ],
          pron: [
            P('everyone', '/ˈevriwʌn/', 'إڤ-ري-وَن', 'النبر على الأول'),
            P('someone', '/ˈsʌmwʌn/', 'سَم-وَن', 'النبر على الأول'),
            P('anything', '/ˈeniθɪŋ/', 'إ-ني-ثينگ', 'th غير مجهورة /θ/'),
            P('nothing', '/ˈnʌθɪŋ/', 'نَ-ثينگ', 'th غير مجهورة /θ/'),
            P('coffee', '/ˈkɔːfi/', 'كو-في', 'النبر على الأول')
          ],
          vocab: [
            V('everyone', 'الجميع', 'ضمير', '/ˈevriwʌn/', 'Everyone loves strong coffee, he thought.', 'ظن أن الجميع يحبون القهوة القوية.'),
            V('someone', 'شخص ما', 'ضمير', '/ˈsʌmwʌn/', 'Someone ordered a cup with milk.', 'طلب شخص ما فنجاناً بالحليب.'),
            V('anyone', 'أي شخص', 'ضمير', '/ˈeniwʌn/', 'Anyone can buy coffee.', 'أي شخص يستطيع شراء القهوة.'),
            V('nobody', 'لا أحد', 'ضمير', '/ˈnoʊbɑːdi/', 'Nobody stayed for a second cup.', 'لم يبقَ أحد لفنجان ثانٍ.'),
            V('something', 'شيء ما', 'ضمير', '/ˈsʌmθɪŋ/', 'Something is wrong with the menu.', 'هناك شيء ما خطأ في القائمة.'),
            V('anything', 'أي شيء', 'ضمير', '/ˈeniθɪŋ/', 'Is there anything I can do?', 'هل هناك أي شيء أستطيع فعله؟'),
            V('nothing', 'لا شيء', 'ضمير', '/ˈnʌθɪŋ/', 'Nothing was wrong with his coffee beans.', 'لم يكن هناك أي خطأ في حبوب قهوته.'),
            V('menu', 'قائمة طعام / مشروبات', 'اسم', '/ˈmenjuː/', 'Everything was wrong with his menu.', 'كان كل شيء خطأ في قائمته.')
          ],
          grammar: [
            G('الضمائر غير المحددة', 'Indefinite Pronouns', [
              'للأشخاص: everyone / someone / anyone / no one (nobody). للأشياء: everything / something / anything / nothing. للأماكن: everywhere / somewhere / anywhere / nowhere.',
              'some- في الإثبات والعروض: Someone ordered coffee. Would you like something cold? / any- في السؤال والنفي: Is there anything I can do? I did not see anyone. / no- مع فعل مثبت ومعنى منفي: Nobody stayed. Nothing was wrong.',
              'كلها تأخذ فعلاً مفرداً: Everyone likes coffee. (وليس like) / Nothing was wrong. ولا نجمع no- مع نفي آخر: (خطأ) I did not see nobody → I did not see anybody.'
            ], [
              E('Everyone likes coffee.', 'الجميع يحبون القهوة.', 'everyone + فعل مفرد'),
              E('Is there anything I can do?', 'هل هناك أي شيء أستطيع فعله؟', 'anything في السؤال')
            ])
          ],
          mistakes: [
            M('Everyone like strong coffee.', 'Everyone likes strong coffee.', 'everyone يأخذ فعلاً مفرداً.'),
            M('I did not see nobody in the shop.', 'I did not see anybody in the shop.', 'لا نستخدم نفيين معاً.'),
            M('Nothing were wrong with his coffee beans.', 'Nothing was wrong with his coffee beans.', 'nothing يأخذ فعلاً مفرداً.'),
            M('I want cold something to drink.', 'I want something cold to drink.', 'الصفة تأتي بعد الضمير غير المحدد.')
          ],
          dialogues: [
            DLG('كريم وزبون', 'في المقهى الصغير صباح الاثنين.', [
              ['كريم', 'Good morning! Would you like something to drink?', 'صباح الخير! هل تريد شيئاً تشربه؟'],
              ['الزبون', 'Yes, please. Something light — a coffee with milk and no sugar.', 'نعم من فضلك. شيء خفيف — قهوة بالحليب دون سكر.'],
              ['كريم', 'Everyone asks for something different this week. Nobody orders my strong mix.', 'الجميع يطلبون شيئاً مختلفاً هذا الأسبوع. لا أحد يطلب خلطتي القوية.'],
              ['الزبون', 'Is there anything wrong with it?', 'هل هناك أي شيء خطأ فيها؟'],
              ['كريم', 'Nothing is wrong with the coffee. Everything is wrong with my menu!', 'لا شيء خطأ في القهوة. كل شيء خطأ في قائمتي!'],
              ['الزبون', 'Then ask everyone how they like their coffee. Anyone can see that is a good idea!', 'إذن اسأل الجميع كيف يحبون قهوتهم. أي شخص يستطيع رؤية أن هذه فكرة جيدة!']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: Everyone in the shop ____ strong coffee.', ['like', 'likes', 'are liking', 'liking'], 1, 'everyone يأخذ فعلاً مفرداً.'),
            X.mcq('vocabulary', 'ما معنى «nobody»؟', ['لا أحد', 'الجميع', 'شخص ما', 'أي شخص'], 0, 'nobody = لا أحد.'),
            X.fill('grammar', 'أكمل بضمير مناسب من (some/any/no/every + thing):', 'Is there ____ I can do to help you?', 'anything', 'في السؤال نستخدم anything.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['Nobody', 'stayed', 'for', 'a', 'second', 'cup.'], 'nobody + فعل مثبت مفرد.'),
            X.translate('ترجم إلى الإنجليزية: «هل تريد شيئاً بارداً؟»', 'Would you like something cold?', 'العرض بـ something، والصفة بعد الضمير.', ['Do you want something cold?']),
            X.listen('استمع وحدد المعنى الصحيح:', 'Nothing was wrong with his coffee beans — everything was wrong with his menu.', ['لم يكن هناك أي خطأ في حبوب قهوته، لكن كل شيء كان خطأ في قائمته', 'كانت حبوب قهوته سيئة وقائمته ممتازة', 'كل شيء كان جيداً في المقهى', 'لم يشترِ أحد قهوته في ذلك اليوم'], 0, 'Nothing was wrong = لا شيء خطأ، everything was wrong = كل شيء خطأ.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'Everyone like strong coffee in Karim\'s shop.', 'Everyone likes strong coffee in Karim\'s shop.', 'everyone يأخذ فعلاً مفرداً.'),
            X.writing('اكتب ثلاث جمل عن صفك أو متجر تعرفه مستخدماً ضميرين غير محددين على الأقل.', 12, ['everyone', 'someone'], 'Everyone in my class likes our English teacher. Someone always asks interesting questions, and nobody is afraid of making mistakes. Is there anything better than learning together?', 'everyone / someone / nobody / anything ضمائر غير محددة.'),
            X.speaking('انطق الجملة موضحاً الضمائر غير المحددة:', 'Everyone loves coffee, but nobody stayed for a second cup. Something was wrong with his menu.', 'أبرز everyone و nobody و something.')
          ],
          homework: 'اكتب خمس جمل عن مكان تعرفه مستخدماً ضمائر غير محددة مختلفة. ثم شاهد القصة الرابعة والعشرين في A2 عند 47:40:50.'
        }),

        L('الكتاب المبلل: until / as soon as', 'The Wet Book: until / as soon as', {
          story: { n: 25, t: 173241, titleEn: 'The Wet Book', titleAr: 'الكتاب المبلل', book: 'Lincoln the Unknown', rule: 'until / as soon as' },
          objectives: [
            'استخدام until بمعنى «حتى / إلى أن» لتحديد نهاية مدة أو فعل.',
            'استخدام as soon as بمعنى «بمجرد أن / حالما» لحدثين متتابعين فوراً.',
            'استخدام المضارع البسيط لا will بعد until و as soon as عند الحديث عن المستقبل.',
            'كتابة جمل زمنية واضحة عن الروتين والخطط والقصص.'
          ],
          sections: [
            S('until و as soon as: إلى متى؟ ومتى فوراً؟', [
              'until (أو till) تعني «حتى / إلى أن» وتحدد نهاية مدة أو انتظار: Wait here until I come back. = انتظر هنا حتى أعود. / He worked until he paid for the book. = عمل حتى دفع ثمن الكتاب.',
              'as soon as تعني «بمجرد أن / حالما» وتربط حدثين يحدث الثاني فور حدوث الأول: As soon as he saw the book, he knew it was special. = بمجرد أن رأى الكتاب، عرف أنه مميز. / I will call you as soon as I arrive. = سأتصل بك بمجرد وصولي.',
              'قاعدة الزمن المستقبلي: بعد until و as soon as نستخدم المضارع البسيط للدلالة على المستقبل، ولا نستخدم will: (خطأ) Wait until I will come → Wait until I come. (خطأ) I will call you as soon as I will arrive → I will call you as soon as I arrive.',
              'مع not: not ... until تعني «لم ... حتى»: He did not sleep until he had dried every page. = لم ينم حتى جفف كل صفحة. ولاحظ الفرق: until يحدد نهاية الحدث، أما as soon as فيعني التتابع الفوري.'
            ]),
            S('قصة قصيرة: الكتاب المبلل', [
              'When Abraham Lincoln was a boy, books were rare in his small wooden house. One day, he walked many miles to borrow a book from a neighbor. On the way home, it began to rain. Lincoln put the book inside his shirt and ran, but the rain was heavy, and when he arrived home, the book was wet. He did not sleep until he had dried every page by the fire. The next morning, he walked back to the neighbor. \"I am sorry,\" he said. \"The book is wet. I will work for you until I pay for it.\" The neighbor smiled. \"As soon as I saw you walking in the rain with that book inside your shirt, I knew you were an honest boy. You do not need to pay. Just come and borrow another book as soon as you finish this one.\" Lincoln worked for the neighbor for three days anyway. As soon as he finished the book, he walked back for another. Years later, he said, \"As soon as I learned to read, my world became bigger than the wooden house.\"',
              'عندما كان أبراهام لينكولن صبياً، كانت الكتب نادرة في بيته الخشبي الصغير. في أحد الأيام، مشى أميالاً كثيرة ليستعير كتاباً من جار. وفي طريق العودة، بدأ المطر. وضع لينكولن الكتاب داخل قميصه وركض، لكن المطر كان غزيراً، وعندما وصل إلى البيت كان الكتاب مبللاً. لم ينم حتى جفف كل صفحة أمام النار. في صباح اليوم التالي، عاد إلى الجار. قال: «أنا آسف. الكتاب مبلل. سأعمل عندك حتى أدفع ثمنه». ابتسم الجار: «بمجرد أن رأيتك تمشي في المطر والكتاب داخل قميصك، عرفت أنك صبي صادق. لا تحتاج أن تدفع. فقط تعال واستعر كتاباً آخر بمجرد أن تنتهي من هذا الكتاب». مع ذلك عمل لينكولن لدى الجار ثلاثة أيام. وبمجرد أن أنهى الكتاب، عاد ليستعير آخر. بعد سنوات، قال: «بمجرد أن تعلمت القراءة، أصبح عالمي أكبر من البيت الخشبي».',
              'لاحظ: did not sleep until he had dried (لم ينم حتى جفف)، worked until I pay / until he paid (حتى)، as soon as I saw (بمجرد أن رأى)، as soon as you finish (بمجرد أن تنتهي — مضارع للمستقبل)، as soon as he finished (بمجرد أن أنهى).'
            ])
          ],
          examples: [
            E('He did not sleep until he had dried every page.', 'لم ينم حتى جفف كل صفحة.', 'not ... until = لم ... حتى'),
            E('Lincoln worked until he paid for the book.', 'عمل لينكولن حتى دفع ثمن الكتاب.', 'until + جملة'),
            E('As soon as he saw the book, he knew it was special.', 'بمجرد أن رأى الكتاب، عرف أنه مميز.', 'as soon as للحدث الفوري'),
            E('Wait here until I come back.', 'انتظر هنا حتى أعود.', 'بعد until مضارع للمستقبل'),
            E('I will call you as soon as I arrive.', 'سأتصل بك بمجرد وصولي.', 'بعد as soon as مضارع لا will')
          ],
          pron: [
            P('until', '/ənˈtɪl/', 'أَن-تِل', 'النبر على الثاني'),
            P('borrow', '/ˈbɔːroʊ/', 'بو-رو', 'النبر على الأول'),
            P('arrive', '/əˈraɪv/', 'أَ-رايف', 'النبر على الثاني'),
            P('honest', '/ˈɑːnɪst/', 'آ-نِست', 'حرف h صامت'),
            P('neighbor', '/ˈneɪbər/', 'نَيْ-بَر', 'gh صامتة')
          ],
          vocab: [
            V('borrow', 'يستعير', 'فعل', '/ˈbɔːroʊ/', 'He walked many miles to borrow a book.', 'مشى أميالاً ليستعير كتاباً.'),
            V('neighbor', 'جار', 'اسم', '/ˈneɪbər/', 'He borrowed the book from a neighbor.', 'استعار الكتاب من جار.'),
            V('wet', 'مبلل', 'صفة', '/wet/', 'When he arrived home, the book was wet.', 'عندما وصل إلى البيت كان الكتاب مبللاً.'),
            V('page', 'صفحة', 'اسم', '/peɪdʒ/', 'He dried every page by the fire.', 'جفف كل صفحة أمام النار.'),
            V('fire', 'نار', 'اسم', '/ˈfaɪər/', 'He sat by the fire until the pages were dry.', 'جلس أمام النار حتى جفت الصفحات.'),
            V('honest', 'صادق / أمين', 'صفة', '/ˈɑːnɪst/', 'I knew you were an honest boy.', 'عرفت أنك صبي صادق.'),
            V('until', 'حتى / إلى أن', 'أداة ربط', '/ənˈtɪl/', 'He did not sleep until he dried every page.', 'لم ينم حتى جفف كل صفحة.'),
            V('as soon as', 'بمجرد أن / حالما', 'أداة ربط', '/əz suːn əz/', 'As soon as he finished the book, he borrowed another.', 'بمجرد أن أنهى الكتاب استعار آخر.')
          ],
          grammar: [
            G('until / as soon as', 'until / as soon as', [
              'until = حتى / إلى أن: Wait here until I come back. / He did not sleep until he had dried every page. (not ... until = لم ... حتى)',
              'as soon as = بمجرد أن / حالما: As soon as he saw the book, he knew it was special. / She called me as soon as she arrived.',
              'في الحديث عن المستقبل نستخدم المضارع البسيط بعد الأداتين لا will: I will call you as soon as I arrive. / Wait until he comes. (خطأ: until he will come / as soon as I will arrive)'
            ], [
              E('Wait until I finish my homework.', 'انتظر حتى أنهي واجبي.', 'until + مضارع للمستقبل'),
              E('As soon as the rain stops, we will go out.', 'بمجرد أن يتوقف المطر، سنخرج.', 'as soon as + مضارع')
            ])
          ],
          mistakes: [
            M('Wait here until I will come back.', 'Wait here until I come back.', 'لا نستخدم will بعد until في جملة المستقبل.'),
            M('I will call you as soon as I will finish.', 'I will call you as soon as I finish.', 'بعد as soon as نستخدم المضارع البسيط.'),
            M('He worked until he will pay for it.', 'He worked until he paid for it.', 'القصة في الماضي → الماضي البسيط بعد until.'),
            M('He did not sleep when he had dried every page.', 'He did not sleep until he had dried every page.', 'not ... until = لم ... حتى.')
          ],
          dialogues: [
            DLG('لينكولن الشاب وجاره', 'في صباح اليوم التالي للمطر.', [
              ['لينكولن', 'I am sorry, sir. The book is wet. I will work for you until I pay for it.', 'أنا آسف يا سيدي. الكتاب مبلل. سأعمل عندك حتى أدفع ثمنه.'],
              ['الجار', 'Did you read it before the rain came?', 'هل قرأته قبل أن يأتي المطر؟'],
              ['لينكولن', 'I did not sleep last night until I had dried every page by the fire.', 'لم أنم الليلة الماضية حتى جففت كل صفحة أمام النار.'],
              ['الجار', 'As soon as I saw you walking in the rain with that book inside your shirt, I knew you were honest.', 'بمجرد أن رأيتك تمشي في المطر والكتاب داخل قميصك، عرفت أنك صادق.'],
              ['لينكولن', 'So I do not need to pay?', 'إذن لا أحتاج أن أدفع؟'],
              ['الجار', 'No. Just come and borrow another book as soon as you finish this one.', 'لا. فقط تعال واستعر كتاباً آخر بمجرد أن تنتهي من هذا الكتاب.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: I will call you as soon as I ____ home.', ['will get', 'get', 'got', 'am getting'], 1, 'بعد as soon as مضارع بسيط للمستقبل.'),
            X.mcq('vocabulary', 'ما معنى «borrow»؟', ['يستعير', 'يشتري', 'يبيع', 'يعيد'], 0, 'borrow = يستعير ثم يعيد.'),
            X.fill('grammar', 'أكمل بأداة الزمن الصحيحة (until / as soon as):', 'Wait here ____ I come back.', 'until', 'حتى / إلى أن → until.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['He', 'did', 'not', 'sleep', 'until', 'he', 'dried', 'every', 'page.'], 'not ... until = لم ... حتى.'),
            X.translate('ترجم إلى الإنجليزية: «بمجرد أن أنهى الكتاب، استعار كتاباً آخر.»', 'As soon as he finished the book, he borrowed another one.', 'as soon as + حدثان متتابعان فوراً.', ['As soon as he finished the book, he borrowed another.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'As soon as he saw the boy walking in the rain with the book inside his shirt, the neighbor knew he was honest.', ['بمجرد أن رأى الجار الصبي يمشي في المطر والكتاب داخل قميصه، عرف أنه صادق', 'رأى الجار الصبي يترك الكتاب في المطر', 'أعطى الجار الصبي كتاباً جديداً في المطر', 'لم يعرف الجار لماذا يمشي الصبي في المطر'], 0, 'As soon as = بمجرد أن، honest = صادق.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'Wait here until I will come back.', 'Wait here until I come back.', 'لا نستخدم will بعد until.'),
            X.writing('اكتب ثلاث جمل عن روتينك أو خططك مستخدماً until و as soon as.', 12, ['until', 'soon'], 'As soon as I get home, I finish my homework. I do not watch TV until I finish all my exercises. I will call my friend as soon as I am free.', 'as soon as للحدث الفوري، until لنهاية المدة.'),
            X.speaking('انطق الجملة موضحاً الزمن والتتابع:', 'As soon as he finished the book, he walked back for another, and he did not rest until he paid for the wet one.', 'أبرز as soon as في البداية، ثم not ... until.')
          ],
          homework: 'اكتب خمس جمل عن خططك وروتينك اليومي مستخدماً until و as soon as. ثم شاهد القصة الخامسة والعشرين في A2 عند 48:07:21.'
        })
      ]
    },
    /* ================= a2-t6: الدورة السادسة — القصص 26–30 ================= */
    {
      id: 'a2-t6', slug: 'a2-cycle-6-narratives-habits-experience', icon: 'rotate', color: '#0284C7',
      ar: 'الدورة السادسة: السرد والعادات والتجارب', en: 'Cycle 6: Narratives, Habits & Experiences',
      desc: 'القصص 26–30 من الفيديو: الغرفة التي لم تغلق أبداً، الهاتف الفارغ، الصبي والمدفع، سؤال واحد، الرجل الذي احتفظ بكل شيء — مع الماضي المستمر، والماضي المستمر مقابل الماضي البسيط، و used to، والمضارع التام للتجارب، و just / already / yet.',
      lessons: [
        L('الغرفة التي لم تغلق أبداً: الماضي المستمر', 'The Room That Never Closed: Past Continuous', {
          story: { n: 26, t: 175052, titleEn: 'The Room That Never Closed', titleAr: 'الغرفة التي لم تغلق أبداً', book: 'Outliers', rule: 'Past Continuous' },
          objectives: [
            'تكوين الماضي المستمر: was / were + الفعل + ing.',
            'وصف حدث كان مستمراً في لحظة معينة أو فترة في الماضي.',
            'صياغة النفي والسؤال في الماضي المستمر بشكل صحيح.',
            'استخدام كلمات دالة مثل at 8 p.m., at that moment, all night, while.'
          ],
          sections: [
            S('الماضي المستمر: ماذا كان يحدث؟', [
              'نستخدم الماضي المستمر (Past Continuous) لوصف حدث كان مستمراً في لحظة معينة في الماضي ولم يكن قد انتهى بعد: At 2 a.m., Ken was typing code. = في الثانية صباحاً، كان كِن يكتب الشيفرة. / At that moment, his friends were sleeping. = في تلك اللحظة، كان أصدقاؤه نائمين.',
              'التكوين: was + الفعل + ing مع I / he / she / it، و were + الفعل + ing مع you / we / they: I was studying. He was working. They were playing.',
              'النفي: was not (wasn\'t) / were not (weren\'t) + الفعل + ing: He was not sleeping. They were not watching TV. والسؤال: What were you doing at ten? — I was reviewing my lessons. / Was he working? — Yes, he was. / No, he wasn\'t.',
              'كلمات دالة: at 8 p.m. yesterday، at that moment، at midnight، all night، while (بينما) + ماضٍ مستمر: While Ken was typing, his friends were sleeping. ولا نستخدم -ing مع was/were دون الفعل: (خطأ) Ken was type → was typing.'
            ]),
            S('قصة قصيرة: الغرفة التي لم تغلق أبداً', [
              'In 1971, a small university computer room never closed. At two in the morning, students were still sitting at the machines. One of them, a tall boy named Ken, was typing line after line of code. His friends were sleeping, but Ken was testing a new program. The teacher was not asking for homework; nobody was giving grades. Ken was simply practicing, hour after hour. \"What were you doing all night?\" his roommate asked one morning. \"I was writing a game,\" Ken laughed. He was not the smartest student in his class, and he was not the richest. But while others were watching television, Ken was fixing bugs and learning from every error. After two years, he had written more code than most students write in ten years. Years later, when people asked him why he succeeded, Ken smiled: \"I was just in the right room at the right time, and I was working while everyone else was resting.\"',
              'في عام 1971، كانت غرفة حاسوب صغيرة في جامعة لا تُغلق أبداً. في الثانية صباحاً، كان الطلاب لا يزالون جالسين أمام الآلات. أحدهم، صبي طويل اسمه كِن، كان يكتب سطراً بعد سطر من الشيفرة. كان أصدقاؤه نائمين، لكن كِن كان يختبر برنامجاً جديداً. لم تكن المعلمة تطلب واجباً؛ ولم يكن أحد يعطي درجات. كان كِن يتمرن ببساطة، ساعة بعد ساعة. سأله رفيق غرفته في صباح أحد الأيام: «ماذا كنت تفعل طوال الليل؟» ضحك كِن: «كنت أكتب لعبة». لم يكن أذكى طالب في صفه، ولم يكن الأغنى. لكن بينما كان الآخرون يشاهدون التلفاز، كان كِن يصلح الأخطاء البرمجية ويتعلم من كل خطأ. بعد عامين، كان قد كتب شيفرة أكثر مما يكتبه معظم الطلاب في عشر سنوات. بعد سنوات، عندما سأله الناس لماذا نجح، ابتسم كِن: «كنت فقط في الغرفة الصحيحة في الوقت الصحيح، وكنت أعمل بينما كان الجميع يستريحون».',
              'لاحظ: were still sitting (كانوا لا يزالون جالسين)، was typing (كان يكتب)، were sleeping (كانوا نائمين)، was testing (كان يختبر)، was not asking / was not giving (نفي)، was practicing (كان يتمرن)، were you doing (سؤال)، was writing، were watching، was fixing — كلها ماضٍ مستمر.'
            ])
          ],
          examples: [
            E('At two in the morning, Ken was still typing code.', 'في الثانية صباحاً، كان كِن لا يزال يكتب الشيفرة.', 'was + فعل + ing'),
            E('His friends were sleeping, but he was testing a program.', 'كان أصدقاؤه نائمين، لكنه كان يختبر برنامجاً.', 'were + فعل + ing'),
            E('What were you doing all night? — I was writing a game.', 'ماذا كنت تفعل طوال الليل؟ — كنت أكتب لعبة.', 'سؤال الماضي المستمر'),
            E('He was not the smartest student, but he was practicing every night.', 'لم يكن أذكى طالب، لكنه كان يتمرن كل ليلة.', 'نفي was + ing'),
            E('While others were watching TV, Ken was fixing bugs.', 'بينما كان الآخرون يشاهدون التلفاز، كان كِن يصلح الأخطاء.', 'while + ماضٍ مستمر')
          ],
          pron: [
            P('machine', '/məˈʃiːn/', 'مَ-شين', 'النبر على الثاني'),
            P('typing', '/ˈtaɪpɪŋ/', 'تاي-پينگ', 'النبر على الأول'),
            P('program', '/ˈproʊɡræm/', 'پرو-گرام', 'النبر على الأول'),
            P('practice', '/ˈpræktɪs/', 'پراك-تِس', 'النبر على الأول'),
            P('roommate', '/ˈruːmmeɪt/', 'روم-ميت', 'النبر على الأول')
          ],
          vocab: [
            V('machine', 'آلة / حاسوب', 'اسم', '/məˈʃiːn/', 'Students were sitting at the machines.', 'كان الطلاب جالسون أمام الآلات.'),
            V('code', 'شيفرة برمجية', 'اسم', '/koʊd/', 'Ken was typing line after line of code.', 'كان كِن يكتب سطراً بعد سطر من الشيفرة.'),
            V('program', 'برنامج', 'اسم', '/ˈproʊɡræm/', 'He was testing a new program.', 'كان يختبر برنامجاً جديداً.'),
            V('practice', 'يتمرن', 'فعل', '/ˈpræktɪs/', 'Ken was practicing hour after hour.', 'كان كِن يتمرن ساعة بعد ساعة.'),
            V('bug', 'خطأ برمجي', 'اسم', '/bʌɡ/', 'He was fixing bugs all night.', 'كان يصلح الأخطاء البرمجية طوال الليل.'),
            V('fix', 'يصلح', 'فعل', '/fɪks/', 'While others were watching TV, he was fixing bugs.', 'بينما كان الآخرون يشاهدون التلفاز، كان يصلح الأخطاء.'),
            V('roommate', 'رفيق الغرفة', 'اسم', '/ˈruːmmeɪt/', 'His roommate asked him what he was doing.', 'سأله رفيق غرفته ماذا كان يفعل.'),
            V('succeed', 'ينجح', 'فعل', '/səkˈsiːd/', 'People asked him why he succeeded.', 'سأله الناس لماذا نجح.')
          ],
          grammar: [
            G('الماضي المستمر', 'Past Continuous', [
              'التكوين: was / were + الفعل + ing: I was studying. He was working. They were playing. (was مع I/he/she/it، were مع you/we/they)',
              'الاستخدام: حدث كان مستمراً في لحظة معينة في الماضي: At 2 a.m., Ken was typing code. While his friends were sleeping, he was testing a program.',
              'النفي والسؤال: He was not sleeping. / What were you doing at ten? — I was reviewing my lessons. / Were they watching TV? — Yes, they were.'
            ], [
              E('At eight o\'clock last night, I was doing my homework.', 'في الثامنة مساء أمس، كنت أفعل واجبي.', 'was + فعل + ing'),
              E('They were not sleeping at midnight.', 'لم يكونوا نائمين في منتصف الليل.', 'نفي were')
            ])
          ],
          mistakes: [
            M('At 2 a.m., Ken was type code.', 'At 2 a.m., Ken was typing code.', 'was + الفعل + ing.'),
            M('His friends was sleeping.', 'His friends were sleeping.', 'مع الجمع friends نستخدم were.'),
            M('What you were doing at midnight?', 'What were you doing at midnight?', 'في السؤال تتقدم were على الفاعل.'),
            M('Ken was not sleep; he was working.', 'Ken was not sleeping; he was working.', 'النفي: was not + الفعل + ing.')
          ],
          dialogues: [
            DLG('كِن ورفيق غرفته', 'في الصباح بعد ليلة طويلة في غرفة الحاسوب.', [
              ['رفيق الغرفة', 'Ken, what were you doing all night? I called you twice.', 'كِن، ماذا كنت تفعل طوال الليل؟ اتصلت بك مرتين.'],
              ['كِن', 'I was in the computer room. I was testing a new program.', 'كنت في غرفة الحاسوب. كنت أختبر برنامجاً جديداً.'],
              ['رفيق الغرفة', 'At three in the morning? Were you not tired?', 'في الثالثة صباحاً؟ ألم تكن متعباً؟'],
              ['كِن', 'I was tired, but I was close to fixing the last bug.', 'كنت متعباً، لكنني كنت قريباً من إصلاح آخر خطأ برمجي.'],
              ['رفيق الغرفة', 'While I was sleeping, you were writing code. You are crazy!', 'بينما كنت أنا نائماً، كنت أنت تكتب الشيفرة. أنت مجنون!'],
              ['كِن', 'Maybe. But the room never closes, and I was learning every hour.', 'ربما. لكن الغرفة لا تُغلق أبداً، وكنت أتعلم كل ساعة.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: At 10 p.m. last night, I ____ my homework.', ['was doing', 'were doing', 'did', 'am doing'], 0, 'I + was + الفعل + ing.'),
            X.mcq('vocabulary', 'ما معنى «fix»؟', ['يصلح', 'يكسر', 'ينسى', 'يطبع'], 0, 'fix = يصلح شيئاً معطلاً.'),
            X.fill('grammar', 'أكمل بصيغة الماضي المستمر للفعل (study):', 'At eight o\'clock, she ____ in her room.', 'was studying', 'she + was + studying.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['While', 'Ken', 'was', 'typing,', 'his', 'friends', 'were', 'sleeping.'], 'while + ماضٍ مستمر لكلا الحدثين المتوازيين.'),
            X.translate('ترجم إلى الإنجليزية: «ماذا كنت تفعل الساعة الثامنة مساء أمس؟»', 'What were you doing at 8 p.m. yesterday?', 'سؤال الماضي المستمر: What were you doing...?', ['What were you doing at eight o\'clock last night?']),
            X.listen('استمع وحدد المعنى الصحيح:', 'At two in the morning, Ken was still typing code, and his friends were sleeping.', ['في الثانية صباحاً، كان كِن لا يزال يكتب الشيفرة بينما كان أصدقاؤه نائمين', 'في الثانية صباحاً، كان كِن نائماً وأصدقاؤه يكتبون الشيفرة', 'توقف كِن عن كتابة الشيفرة في الثانية صباحاً', 'كان كِن وأصدقاؤه يشاهدون التلفاز في الثانية صباحاً'], 0, 'was typing = كان يكتب، were sleeping = كانوا نائمين.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'His friends was sleeping at midnight.', 'His friends were sleeping at midnight.', 'مع الجمع friends نستخدم were.'),
            X.writing('اكتب ثلاث جمل عما كنت وما كان الآخرون يفعلونه أمس في وقت محدد مستخدماً was / were + ing.', 12, ['was', 'were'], 'At eight o\'clock last night, I was doing my homework. My brother was playing a game, and my parents were watching TV.', 'was للفاعل المفرد، were للجمع.'),
            X.speaking('انطق الجملة موضحاً الحدثين المتوازيين:', 'At two in the morning, Ken was still typing code, and his friends were sleeping.', 'أبرز was typing و were sleeping.')
          ],
          homework: 'اكتب خمس جمل عما كنت تفعله وما كان الآخرون يفعلونه أمس مساءً مستخدماً الماضي المستمر. ثم شاهد القصة السادسة والعشرين في A2 عند 48:37:32.'
        }),

        L('الهاتف الفارغ: الماضي المستمر مقابل الماضي البسيط', 'The Empty Phone: Past Continuous vs. Past Simple', {
          story: { n: 27, t: 176615, titleEn: 'The Empty Phone', titleAr: 'الهاتف الفارغ', book: 'Make Time', rule: 'Past Continuous vs. Past Simple' },
          objectives: [
            'التمييز بين الحدث المستمر (الماضي المستمر) والحدث القصير القاطع (الماضي البسيط).',
            'بناء جملة when + ماضٍ بسيط مع ماضٍ مستمر للخلفية.',
            'بناء جملة while + ماضٍ مستمر مع حدث قصير أو حدث متوازٍ آخر.',
            'رواية موقف شخصي بإيقاع زمني صحيح.'
          ],
          sections: [
            S('حدث مستمر قطعه حدث قصير', [
              'الماضي المستمر يصف حدثاً كان مستمراً في الخلفية: Sami was reading messages. والماضي البسيط يصف حدثاً قصيراً حدث فجأة وقطعه: Lina came into the room.',
              'نربط الحدثين بـ when أو while: Sami was reading messages when Lina came into the room. = كان سامي يقرأ الرسائل عندما دخلت لينا الغرفة. أو: When Lina came into the room, Sami was reading messages. / While Sami was reading, the phone rang.',
              'قاعدة الترتيب: when + ماضٍ بسيط (الحدث القصير) / while + ماضٍ مستمر (الحدث المستمر). ويمكن أن تأتي while مع حدثين مستمرين متوازيين: While they were talking, the phone stayed on the table. = بينما كانا يتحدثان، بقي الهاتف على الطاولة.',
              'السؤال: What were you doing when I called? — I was cooking dinner. لاحظ: الحدث الذي جاء فجأة يأتي بالماضي البسيط، وما كان يدور قبله ويستمر يأتي بالماضي المستمر: (خطأ) When she came in, he read messages → When she came in, he was reading messages.'
            ]),
            S('قصة قصيرة: الهاتف الفارغ', [
              'Last Saturday, Sami was sitting on the sofa with his phone. He was reading messages when his daughter, Lina, came into the room. \"Baba, look at my drawing!\" she said. Sami did not look up. \"Wait a minute,\" he answered. He was still scrolling when she left the room. Ten minutes later, he put the phone down and went to find her. Lina was drawing at the kitchen table, and her eyes were wet. \"You were always looking at that phone,\" she said quietly. Sami felt bad. He picked up his phone again — but this time he opened the camera. \"Show me your drawing,\" he said. \"I was looking at my phone, but now I am looking at you.\" While they were talking, the phone stayed on the table. It rang once, then twice, and nobody answered it. That evening, Lina drew a picture of her father. In the picture, Sami was smiling, and his phone was in his pocket.',
              'السبت الماضي، كان سامي يجلس على الأريكة مع هاتفه. كان يقرأ الرسائل عندما دخلت ابنته لينا الغرفة. قالت: «بابا، انظر إلى رسمتي!» لم يرفع سامي رأسه. أجاب: «انتظر دقيقة». كان لا يزال يمرر الشاشة عندما تركت الغرفة. بعد عشر دقائق، وضع الهاتف وذهب ليبحث عنها. كانت لينا ترسم على طاولة المطبخ، وكانت عيناها مبللتين. قالت بهدوء: «كنت تنظر إلى ذلك الهاتف طوال الوقت». شعر سامي بالذنب. التقط هاتفه مرة أخرى — لكنه هذه المرة فتح الكاميرا. قال: «أرني رسمتك. كنت أنظر إلى هاتفي، أما الآن فأنا أنظر إليك». بينما كانا يتحدثان، بقي الهاتف على الطاولة. رنّ مرة، ثم مرتين، ولم يجب أحد. في ذلك المساء، رسمت لينا صورة لأبيها. في الصورة، كان سامي يبتسم، وهاتفه في جيبه.',
              'لاحظ: was sitting (خلفية مستمرة)، was reading... when Lina came (قراءة مستمرة قطعها مجيء لينا — ماضٍ بسيط)، did not look up / answered / left / put / went (أحداث قصيرة متتابعة بالماضي البسيط)، was still scrolling when she left، was drawing، was looking، opened، stayed، rang، asked.'
            ])
          ],
          examples: [
            E('Sami was reading messages when Lina came into the room.', 'كان سامي يقرأ الرسائل عندما دخلت لينا الغرفة.', 'was + ing مع when + ماضٍ بسيط'),
            E('While they were talking, the phone stayed on the table.', 'بينما كانا يتحدثان، بقي الهاتف على الطاولة.', 'while + ماضٍ مستمر'),
            E('He was still scrolling when she left the room.', 'كان لا يزال يمرر الشاشة عندما تركت الغرفة.', 'خلفية مستمرة + حدث قصير'),
            E('Lina was drawing at the kitchen table.', 'كانت لينا ترسم على طاولة المطبخ.', 'حدث مستمر في الماضي'),
            E('What were you doing when I called you? — I was studying.', 'ماذا كنت تفعل عندما اتصلت بك؟ — كنت أدرس.', 'سؤال عن الحدث المستمر')
          ],
          pron: [
            P('empty', '/ˈempti/', 'إمپ-تي', 'حرف p خفيف'),
            P('message', '/ˈmesɪdʒ/', 'مِ-سِج', 'النبر على الأول'),
            P('scroll', '/skroʊl/', 'سكرول', 'النهاية /oʊl/'),
            P('camera', '/ˈkæmərə/', 'كا-مَ-را', 'النبر على الأول'),
            P('quietly', '/ˈkwaɪətli/', 'كواي-تلي', 'النبر على الأول')
          ],
          vocab: [
            V('empty', 'فارغ', 'صفة', '/ˈempti/', 'The phone was empty of messages that evening.', 'كان الهاتف فارغاً من الرسائل ذلك المساء.'),
            V('message', 'رسالة', 'اسم', '/ˈmesɪdʒ/', 'He was reading messages on the sofa.', 'كان يقرأ الرسائل على الأريكة.'),
            V('scroll', 'يمرر الشاشة', 'فعل', '/skroʊl/', 'He was still scrolling when she left.', 'كان لا يزال يمرر الشاشة عندما تركت الغرفة.'),
            V('camera', 'كاميرا', 'اسم', '/ˈkæmərə/', 'This time he opened the camera.', 'هذه المرة فتح الكاميرا.'),
            V('drawing', 'رسمة', 'اسم', '/ˈdrɔːɪŋ/', 'Show me your drawing, Lina.', 'أرني رسمتك يا لينا.'),
            V('quietly', 'بهدوء', 'ظرف', '/ˈkwaɪətli/', 'She said quietly, "You were always looking at that phone."', 'قالت بهدوء: «كنت تنظر إلى ذلك الهاتف دائماً».'),
            V('pocket', 'جيب', 'اسم', '/ˈpɑːkɪt/', 'His phone was in his pocket.', 'كان هاتفه في جيبه.'),
            V('answer', 'يجيب', 'فعل', '/ˈænsər/', 'The phone rang twice, and nobody answered it.', 'رنّ الهاتف مرتين، ولم يجب أحد.')
          ],
          grammar: [
            G('الماضي المستمر مقابل الماضي البسيط', 'Past Continuous vs. Past Simple', [
              'الماضي المستمر = حدث كان مستمراً في الخلفية: Sami was reading messages. / الماضي البسيط = حدث قصير قطعه: Lina came into the room.',
              'الربط: ... was + ing + when + ماضٍ بسيط: He was reading when she came in. / While + ماضٍ مستمر، ماضٍ بسيط: While he was reading, the phone rang.',
              'حدثان مستمران متوازيان: While they were talking, the phone stayed on the table. وفي السؤال: What were you doing when I called? — I was cooking dinner.'
            ], [
              E('I was cooking when my friend called me.', 'كنت أطبخ عندما اتصل بي صديقي.', 'حدث مستمر + حدث قصير'),
              E('While she was studying, her brother was playing.', 'بينما كانت تدرس، كان أخوها يلعب.', 'حدثان متوازيان')
            ])
          ],
          mistakes: [
            M('Sami was read messages when Lina came in.', 'Sami was reading messages when Lina came in.', 'was + الفعل + ing.'),
            M('While they was talking, the phone rang.', 'While they were talking, the phone rang.', 'مع they نستخدم were.'),
            M('When Lina came in, Sami read messages.', 'When Lina came in, Sami was reading messages.', 'الخلفية المستمرة عند الحدث القصير تأخذ الماضي المستمر.'),
            M('What you were doing when I called?', 'What were you doing when I called?', 'في السؤال تتقدم were على الفاعل.')
          ],
          dialogues: [
            DLG('لينا وسامي', 'في المطبخ بعد أن وضع سامي هاتفه.', [
              ['لينا', 'Baba, you were always looking at your phone.', 'بابا، كنت تنظر إلى هاتفك دائماً.'],
              ['سامي', 'I am sorry, Lina. I was reading messages when you came in.', 'أنا آسف يا لينا. كنت أقرأ الرسائل عندما دخلتِ.'],
              ['لينا', 'I was calling you, but you did not hear me.', 'كنت أناديك، لكنك لم تسمعني.'],
              ['سامي', 'What were you doing when I went to find you?', 'ماذا كنت تفعلين عندما ذهبت لأجدك؟'],
              ['لينا', 'I was drawing at the kitchen table. Look at my picture!', 'كنت أرسم على طاولة المطبخ. انظر إلى رسمتي!'],
              ['سامي', 'It is beautiful. While we were talking, the phone rang twice, and nobody answered it. Now I am looking at you.', 'إنها جميلة. بينما كنا نتحدث، رنّ الهاتف مرتين، ولم يجب أحد. الآن أنا أنظر إليك.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: I ____ dinner when my friend called me.', ['was cooking', 'were cooking', 'cooked', 'am cooking'], 0, 'I + was cooking عند الحدث القصير called.'),
            X.mcq('vocabulary', 'ما معنى «quietly»؟', ['بهدوء', 'بسرعة', 'بغضب', 'بصوت عالٍ'], 0, 'quietly = بهدوء.'),
            X.fill('grammar', 'أكمل بالفعل (come) بالزمن المناسب:', 'She was drawing when her father ____ into the room.', 'came', 'حدث قصير قطع الرسم → ماضٍ بسيط came.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['While', 'they', 'were', 'talking,', 'the', 'phone', 'rang.'], 'while + ماضٍ مستمر + ماضٍ بسيط.'),
            X.translate('ترجم إلى الإنجليزية: «ماذا كنت تفعل عندما اتصلت بك؟»', 'What were you doing when I called you?', 'حدث مستمر + when + ماضٍ بسيط.', ['What were you doing when I called?']),
            X.listen('استمع وحدد المعنى الصحيح:', 'He was still scrolling when she left the room, and the phone rang twice while they were talking.', ['كان لا يزال يمرر الشاشة عندما تركت الغرفة، ورنّ الهاتف مرتين بينما كانا يتحدثان', 'ترك الهاتف عندما دخلت الغرفة، ثم اتصلت به مرتين', 'كان يكتب رسالة عندما رنّ الهاتف أول مرة', 'أجاب عن الهاتف بينما كانت ابنته ترسم'], 0, 'was still scrolling = كان لا يزال يمرر، rang = رنّ، while they were talking = بينما كانا يتحدثان.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'While they was talking, the phone rang.', 'While they were talking, the phone rang.', 'مع they نستخدم were.'),
            X.writing('اكتب ثلاث جمل عن حدث قاطع أثناء فعل مستمر أمس مستخدماً when و while.', 14, ['when', 'while'], 'I was walking home when it started to rain. While I was waiting at the bus stop, my friend called me. I was studying while my sister was watching TV.', 'when + ماضٍ بسيط، while + ماضٍ مستمر.'),
            X.speaking('انطق الجملة موضحاً الحدث المستمر والحدث القاطع:', 'He was still scrolling when she left the room, and the phone rang while they were talking.', 'أبرز was scrolling و left ثم rang.')
          ],
          homework: 'اكتب خمس جمل عن موقف انقطعت فيه عن شيء كنت تفعله (مكالمة، رسالة، زيارة) مستخدماً when و while. ثم شاهد القصة السابعة والعشرين في A2 عند 49:03:35.'
        }),

        L('الصبي والمدفع: used to', 'The Boy with the Cannon: used to', {
          story: { n: 28, t: 178225, titleEn: 'The Boy with the Cannon', titleAr: 'الصبي والمدفع', book: 'Learning How to Learn', rule: 'used to' },
          objectives: [
            'استخدام used to + مصدر للتعبير عن عادة أو حالة في الماضي انتهت.',
            'صياغة السؤال بـ Did you use to...? والنفي بـ didn\'t use to.',
            'تجنب إضافة d إلى use بعد did / didn\'t.',
            'وصف كيف تغيّرت عاداتك ومشاعرك بين الماضي والحاضر.'
          ],
          sections: [
            S('used to: كنت أفعل... في الماضي', [
              'نستخدم used to + مصدر للتعبير عن عادة أو حالة في الماضي لم تعد موجودة الآن: Ali used to hate mathematics. = كان علي يكره الرياضيات (ثم تغيّر). / He used to play with the cannon for hours. = كان يلعب بالمدفع ساعات.',
              'التكوين: فاعل + used to + مصدر (بلا to أخرى): She used to live in Cairo. They used to be friends. وفي النفي: didn\'t use to + مصدر: He did not use to like numbers.',
              'السؤال: Did you use to...? — Yes, I did. / No, I didn\'t. مثل: Did you use to hate math? = هل كنت تكره الرياضيات؟ ولاحظ: بعد did / didn\'t نكتب use بلا d لأن الزمن انتقل إلى الفعل المساعد.',
              'لا نقول: (خطأ) He used to playing → He used to play. ولا: (خطأ) Did you used to play? → Did you use to play? وللتعبير عن العادة في الحاضر نستخدم المضارع البسيط مع usually / every day، لا used to: Today he teaches children who used to be afraid of math.'
            ]),
            S('قصة قصيرة: الصبي والمدفع', [
              'When Ali was ten, he used to hate mathematics. He used to sit at the back of the class and hide his notebook under the desk. \"I am not a maths person,\" he used to say. But one summer, his grandfather gave him an old toy cannon. \"Why does a cannon always hit the same target?\" his grandfather asked. Ali did not know. He used to play with the cannon for hours, changing the angle and measuring the distance with a ruler. He used to write the numbers in a small notebook. \"You are doing math,\" his grandfather laughed. Ali was surprised. \"Math is not something you are born with,\" his grandfather said. \"It is something you practice.\" Ali used to think he could not learn math; now he knows he can. Today he teaches mathematics to children who used to be afraid of it, just like him.',
              'عندما كان علي في العاشرة، كان يكره الرياضيات. كان يجلس في آخر الصف ويخفي دفتره تحت الطاولة. كان يقول: «أنا لست من محبي الرياضيات». لكن في أحد الصيفيات، أعطاه جده مدفعاً قديماً من الألعاب. سأله جده: «لماذا يصيب المدفع الهدف نفسه دائماً؟» لم يكن علي يعرف. كان يلعب بالمدفع ساعات، يغيّر الزاوية ويقيس المسافة بمسطرة. كان يكتب الأرقام في دفتر صغير. ضحك جده: «أنت تفعل رياضيات». فوجئ علي. قال جده: «الرياضيات ليست شيئاً تولد به. إنها شيء تتدرب عليه». كان علي يظن أنه لا يستطيع تعلم الرياضيات؛ والآن يعرف أنه يستطيع. اليوم يدرّس الرياضيات لأطفال كانوا يخافون منها مثله تماماً.',
              'لاحظ: used to hate، used to sit، used to say، used to play، used to write، used to think (عادات وحالات في الماضي انتهت)، used to be afraid (كانوا خائفين — حالة ماضية).'
            ])
          ],
          examples: [
            E('Ali used to hate mathematics.', 'كان علي يكره الرياضيات.', 'عادة/حالة انتهت'),
            E('He used to play with the cannon for hours.', 'كان يلعب بالمدفع ساعات.', 'used to + مصدر'),
            E('Did you use to be afraid of maths? — Yes, I did.', 'هل كنت تخاف من الرياضيات؟ — نعم.', 'السؤال بـ Did + use to'),
            E('He did not use to like numbers.', 'لم يكن يحب الأرقام.', 'النفي بـ didn\'t use to'),
            E('Today he teaches children who used to be afraid of math.', 'اليوم يدرّس أطفالاً كانوا يخافون من الرياضيات.', 'حالة ماضية انتهت')
          ],
          pron: [
            P('cannon', '/ˈkænən/', 'كا-نَن', 'النبر على الأول'),
            P('target', '/ˈtɑːrɡɪt/', 'تار-گِت', 'النبر على الأول'),
            P('angle', '/ˈæŋɡl/', 'آن-گِل', 'النبر على الأول'),
            P('distance', '/ˈdɪstəns/', 'دِس-تِنس', 'النبر على الأول'),
            P('mathematics', '/ˌmæθəˈmætɪks/', 'ما-ثِ-ما-تِكس', 'th غير مجهورة /θ/')
          ],
          vocab: [
            V('cannon', 'مدفع', 'اسم', '/ˈkænən/', 'His grandfather gave him an old toy cannon.', 'أعطاه جده مدفعاً قديماً من الألعاب.'),
            V('target', 'هدف', 'اسم', '/ˈtɑːrɡɪt/', 'The cannon always hit the same target.', 'كان المدفع يصيب الهدف نفسه دائماً.'),
            V('angle', 'زاوية', 'اسم', '/ˈæŋɡl/', 'He changed the angle of the cannon.', 'غيّر زاوية المدفع.'),
            V('distance', 'مسافة', 'اسم', '/ˈdɪstəns/', 'He measured the distance with a ruler.', 'قاس المسافة بمسطرة.'),
            V('ruler', 'مسطرة', 'اسم', '/ˈruːlər/', 'He measured the distance with a ruler.', 'قاس المسافة بمسطرة.'),
            V('afraid', 'خائف', 'صفة', '/əˈfreɪd/', 'He used to be afraid of mathematics.', 'كان يخاف من الرياضيات.'),
            V('practice', 'يتمرن / يتدرب', 'فعل', '/ˈpræktɪs/', 'It is something you practice every day.', 'إنها شيء تتدرب عليه كل يوم.'),
            V('teach', 'يدرّس / يعلّم', 'فعل', '/tiːtʃ/', 'Today he teaches mathematics to children.', 'اليوم يدرّس الرياضيات للأطفال.')
          ],
          grammar: [
            G('used to', 'used to', [
              'الإثبات: used to + مصدر للعادة أو الحالة في الماضي التي انتهت: Ali used to hate math. He used to play with the cannon. She used to live in Cairo.',
              'النفي: didn\'t use to + مصدر: He did not use to like numbers. / السؤال: Did you use to hate math? — Yes, I did. / No, I didn\'t. (بلا d بعد did)',
              'لا نقول: (خطأ) He used to playing → He used to play. ولا: (خطأ) Did you used to play? → Did you use to play? للعادة في الحاضر نستخدم المضارع البسيط: Today he teaches children.'
            ], [
              E('She used to live in Cairo.', 'كانت تسكن في القاهرة.', 'حالة ماضية انتهت'),
              E('Did you use to play football? — Yes, I did.', 'هل كنت تلعب كرة القدم؟ — نعم.', 'سؤال بـ Did you use to')
            ])
          ],
          mistakes: [
            M('He use to hate math when he was ten.', 'He used to hate math when he was ten.', 'الإثبات: used to + مصدر.'),
            M('Did you used to play football?', 'Did you use to play football?', 'بعد did نكتب use بلا d.'),
            M('He didn\'t used to like numbers.', 'He didn\'t use to like numbers.', 'بعد didn\'t نكتب use بلا d.'),
            M('She used to playing with a cannon.', 'She used to play with a cannon.', 'بعد used to يأتي المصدر بلا ing.')
          ],
          dialogues: [
            DLG('علي وجده', 'في حديقة البيت ومعهما المدفع القديم.', [
              ['الجد', 'Ali, why do you look at that cannon so carefully?', 'علي، لماذا تنظر إلى ذلك المدفع بتمعن؟'],
              ['علي', 'I used to think math was boring. But this cannon is interesting.', 'كنت أظن أن الرياضيات مملة. لكن هذا المدفع مشوق.'],
              ['الجد', 'Did you use to hide your notebook at school?', 'هل كنت تخفي دفترك في المدرسة؟'],
              ['علي', 'Yes, I did. I used to hate math and say I was not a maths person.', 'نعم. كنت أكره الرياضيات وأقول إنني لست من محبيها.'],
              ['الجد', 'And what are you doing now with the cannon?', 'وماذا تفعل الآن بالمدفع؟'],
              ['علي', 'I am measuring the angle and the distance! I used to be afraid of math, but now I am practicing it every day.', 'أقيس الزاوية والمسافة! كنت أخاف من الرياضيات، لكنني الآن أتمرن عليها كل يوم.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: When I was a child, I ____ play football every Friday.', ['used to', 'use to', 'used', 'using'], 0, 'عادة في الماضي → used to + مصدر.'),
            X.mcq('vocabulary', 'ما معنى «target»؟', ['هدف', 'مسافة', 'زاوية', 'مسطرة'], 0, 'target = هدف يُصيب.'),
            X.fill('grammar', 'أكمل بـ use to / used to:', 'Did you ____ hate mathematics?', 'use to', 'بعد did نكتب use to بلا d.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['He', 'used', 'to', 'play', 'with', 'the', 'toy', 'cannon.'], 'used to + مصدر.'),
            X.translate('ترجم إلى الإنجليزية: «كان علي يكره الرياضيات عندما كان صغيراً.»', 'Ali used to hate mathematics when he was a child.', 'عادة/حالة ماضية → used to + مصدر.', ['Ali used to hate math when he was a child.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'Ali used to hide his notebook, but his grandfather showed him that he was doing math every day.', ['كان علي يخفي دفتره، لكن جده أراه أنه كان يمارس الرياضيات كل يوم', 'كان علي يحب الرياضيات منذ صغره وكان يخفي المدفع', 'أعطى الجد علياً دفتراً جديداً بدلاً من المدفع', 'توقف علي عن اللعب بالمدفع لأنه كان صعباً'], 0, 'used to hide = كان يخفي، was doing math = كان يمارس الرياضيات.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'He didn\'t used to like numbers.', 'He didn\'t use to like numbers.', 'بعد didn\'t نكتب use بلا d.'),
            X.writing('اكتب ثلاث جمل عن عاداتك في الماضي مستخدماً used to.', 12, ['used'], 'I used to watch cartoons every morning before school. I used to be afraid of maths, but now I am not. My family used to visit my grandparents every summer.', 'used to + مصدر للعادات الماضية.'),
            X.speaking('انطق الجملة موضحاً العادة القديمة:', 'Ali used to hate mathematics, but he used to practice it with a toy cannon every day.', 'أبرز used to في الجملتين.')
          ],
          homework: 'اكتب خمس جمل عن عاداتك أو مشاعرك في الماضي مستخدماً used to. ثم شاهد القصة الثامنة والعشرين في A2 عند 49:30:25.'
        }),

        L('سؤال واحد: المضارع التام للتجارب', 'One Question: Present Perfect (Experience)', {
          story: { n: 29, t: 179810, titleEn: 'One Question', titleAr: 'سؤال واحد', book: 'The Psychology of Selling', rule: 'Present Perfect (Experience)' },
          objectives: [
            'استخدام المضارع التام (have/has + التصريف الثالث) للحديث عن التجارب والخبرات في الحياة.',
            'صياغة السؤال بـ Have you ever...? والإجابة بـ Yes, I have / No, I have never.',
            'التمييز بين المضارع التام (دون زمن محدد) والماضي البسيط (مع زمن محدد).',
            'استخدام been to للتعبير عن زيارة مكان في الحياة.'
          ],
          sections: [
            S('المضارع التام للتجارب: هل سبق أن...؟', [
              'نستخدم المضارع التام (Present Perfect) للحديث عن تجارب وخبرات حدثت في الماضي دون تحديد زمنها: Have you ever used a machine like this? = هل سبق أن استخدمت آلة مثل هذه؟ / I have never seen such a light machine. = لم أرَ قط آلة بهذه الخفة.',
              'التكوين: have / has + التصريف الثالث. مع I / you / we / they نستخدم have، ومع he / she / it نستخدم has: She has been to London. / They have tried two machines.',
              'السؤال والإجابة: Have you ever + التصريف الثالث...? — Yes, I have. / No, I have never... أو No, I haven\'t. و ever تعني «في أي وقت / سبق أن» وتأتي في السؤال، أما never فتعني «أبداً / قط» وتأتي في النفي.',
              'been to = ذهب إلى مكان وزراه وعاد (تجربة): She has been to ten countries. ولا نذكر زمناً محدداً مع المضارع التام: (خطأ) Have you ever used it last year? → Did you use it last year? فإذا ذكرنا الزمن (yesterday, last year, in 2020) نستخدم الماضي البسيط.'
            ]),
            S('قصة قصيرة: سؤال واحد', [
              'A young salesman named Tariq used to begin every visit with a long speech. He talked about his product for twenty minutes on every trip. But after a month, he had sold nothing. One morning, an old customer said, \"Tariq, do you know why I have bought from your company for ten years? Because your father always asked one question: What have you tried before?\" Tariq thought about that all day. The next morning, he visited a shop and asked a different question: \"Have you ever used a machine like this?\" The shop owner smiled. \"Yes, I have tried two,\" he said. \"And have you ever seen a machine that is this light?\" Tariq asked. They talked for an hour. Tariq did not make a speech, and he did not try to sell. He asked and listened. At the end of the day, he had sold four machines. \"Have you ever met a good salesman?\" the shop owner asked. \"Yes,\" he laughed. \"Today!\"',
              'كان مندوب مبيعات شاب اسمه طارق يبدأ كل زيارة بحديث طويل. كان يتحدث عن منتجه عشرين دقيقة في كل رحلة. لكن بعد شهر، لم يكن قد باع شيئاً. في صباح أحد الأيام، قال زبون قديم: «طارق، هل تعرف لماذا أشتري من شركتكم منذ عشر سنوات؟ لأن والدك كان يسأل سؤالاً واحداً دائماً: ماذا جربت من قبل؟» فكّر طارق في ذلك طوال اليوم. في صباح اليوم التالي، زار متجراً وسأل سؤالاً مختلفاً: «هل سبق أن استخدمت آلة مثل هذه؟» ابتسم صاحب المتجر. قال: «نعم، جربت اثنتين». سأل طارق: «وهل رأيت يوماً آلة بهذه الخفة؟» تحدثا لمدة ساعة. لم يلقِ طارق خطاباً، ولم يحاول أن يبيع. سأل واستمع. في نهاية اليوم، كان قد باع أربع آلات. سأله صاحب المتجر: «هل قابلت يوماً مندوب مبيعات جيداً؟» ضحك: «نعم. اليوم!»',
              'لاحظ: have bought (تجربة/استمرار حتى الآن)، What have you tried before? (تجربة سابقة)، Have you ever used...? / Yes, I have tried، have you ever seen، Have you ever met...? — كلها مضارع تام للتجارب دون زمن محدد.'
            ])
          ],
          examples: [
            E('Have you ever used a machine like this?', 'هل سبق أن استخدمت آلة مثل هذه؟', 'Have you ever + التصريف الثالث'),
            E('I have never seen such a light machine.', 'لم أرَ قط آلة بهذه الخفة.', 'never مع المضارع التام'),
            E('He has been to ten countries for his work.', 'زار عشر دول من أجل عمله.', 'has been to = زار وعاد'),
            E('The shop owner has bought from the company for ten years.', 'اشتري صاحب المتجر من الشركة منذ عشر سنوات.', 'has + التصريف الثالث'),
            E('Have you ever met a good salesman? — Yes, I have.', 'هل قابلت يوماً مندوب مبيعات جيداً؟ — نعم.', 'سؤال تجربة وإجابته')
          ],
          pron: [
            P('salesman', '/ˈseɪlzmən/', 'سيلز-مَن', 'النبر على الأول'),
            P('speech', '/spiːtʃ/', 'سبيتش', 'الحركة /iː/ طويلة'),
            P('machine', '/məˈʃiːn/', 'مَ-شين', 'النبر على الثاني'),
            P('experience', '/ɪkˈspɪriəns/', 'إك-سپير-يِنس', 'النبر على الثاني'),
            P('customer', '/ˈkʌstəmər/', 'كَس-تَ-مَر', 'النبر على الأول')
          ],
          vocab: [
            V('salesman', 'مندوب مبيعات', 'اسم', '/ˈseɪlzmən/', 'A young salesman named Tariq visited a shop.', 'زار مندوب مبيعات شاب اسمه طارق متجراً.'),
            V('speech', 'حديث طويل / خطاب', 'اسم', '/spiːtʃ/', 'He began every visit with a long speech.', 'كان يبدأ كل زيارة بحديث طويل.'),
            V('machine', 'آلة', 'اسم', '/məˈʃiːn/', 'Have you ever used a machine like this?', 'هل سبق أن استخدمت آلة مثل هذه؟'),
            V('experience', 'خبرة / تجربة', 'اسم', '/ɪkˈspɪriəns/', 'His father had years of experience in selling.', 'كان لوالده سنوات من الخبرة في البيع.'),
            V('product', 'منتج', 'اسم', '/ˈprɑːdʌkt/', 'He talked about his product for twenty minutes.', 'كان يتحدث عن منتجه عشرين دقيقة.'),
            V('company', 'شركة', 'اسم', '/ˈkʌmpəni/', 'I have bought from your company for ten years.', 'أشتري من شركتكم منذ عشر سنوات.'),
            V('customer', 'زبون', 'اسم', '/ˈkʌstəmər/', 'An old customer gave him a useful lesson.', 'أعطاه زبون قديم درساً مفيداً.'),
            V('owner', 'مالك / صاحب', 'اسم', '/ˈoʊnər/', 'The shop owner smiled and answered his question.', 'ابتسم صاحب المتجر وأجاب عن سؤاله.')
          ],
          grammar: [
            G('المضارع التام للتجارب', 'Present Perfect (Experience)', [
              'التكوين: have / has + التصريف الثالث للتجارب في الحياة دون زمن محدد: She has been to London. They have tried two machines.',
              'السؤال: Have you ever + التصريف الثالث...? — Yes, I have. / No, I have never...: Have you ever met a good salesman? / I have never seen such a light machine.',
              'لا نذكر زمناً محدداً مع المضارع التام: (خطأ) Have you ever used it last year? → Did you use it last year? فمع yesterday / last year / in 2020 نستخدم الماضي البسيط.'
            ], [
              E('Have you ever tried Italian food? — Yes, I have.', 'هل جربت يوماً الطعام الإيطالي؟ — نعم.', 'تجربة دون زمن محدد'),
              E('I have never been to Tokyo.', 'لم أزر طوكيو قط.', 'never مع المضارع التام')
            ])
          ],
          mistakes: [
            M('Have you ever used it last year?', 'Did you use it last year?', 'مع الزمن المحدد (last year) نستخدم الماضي البسيط.'),
            M('I have never see this machine.', 'I have never seen this machine.', 'بعد have نستخدم التصريف الثالث seen.'),
            M('She has ever been to London?', 'Has she ever been to London?', 'في السؤال تتقدم has على الفاعل.'),
            M('I have never went there.', 'I have never been there.', 'التصريف الثالث من go هو gone/been، وليس went.')
          ],
          dialogues: [
            DLG('طارق والزبون القديم', 'في زيارة صباحية للمتجر.', [
              ['الزبون', 'Tariq, why did your father sell so well?', 'طارق، لماذا كان والدك يبيع بهذا النجاح؟'],
              ['طارق', 'I do not know. I have always talked about the product for twenty minutes.', 'لا أعرف. لقد تحدثت دائماً عن المنتج عشرين دقيقة.'],
              ['الزبون', 'Have you ever asked a customer what they have tried before?', 'هل سألت يوماً زبوناً ماذا جرب من قبل؟'],
              ['طارق', 'No, I have never asked that question.', 'لا، لم أسأل ذلك السؤال قط.'],
              ['الزبون', 'Your father always asked it. Have you ever seen how people open up when they talk about their experience?', 'كان والدك يسأله دائماً. هل رأيت يوماً كيف ينفتح الناس عندما يتحدثون عن تجربتهم؟'],
              ['طارق', 'Not yet. But I have just learned my first real lesson in selling!', 'ليس بعد. لكنني تعلمت للتو أول درس حقيقي لي في البيع!']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: Have you ever ____ a machine like this?', ['use', 'used', 'using', 'uses'], 1, 'Have you ever + التصريف الثالث used.'),
            X.mcq('vocabulary', 'ما معنى «salesman»؟', ['مندوب مبيعات', 'زبون', 'صاحب متجر', 'مهندس'], 0, 'salesman = شخص مهنته البيع.'),
            X.fill('grammar', 'أكمل بالتصريف الثالث من (see):', 'I have never ____ such a light machine.', 'seen', 'have + التصريف الثالث seen.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['Have', 'you', 'ever', 'used', 'a', 'machine', 'like', 'this?'], 'Have you ever + التصريف الثالث.'),
            X.translate('ترجم إلى الإنجليزية: «هل زرت لندن من قبل؟»', 'Have you ever been to London?', 'سؤال تجربة: Have you ever been to...?', ['Have you visited London before?']),
            X.listen('استمع وحدد المعنى الصحيح:', 'Have you ever seen a machine that is this light? The shop owner has tried two, but he has never asked a salesman that question before.', ['هل رأيت يوماً آلة بهذه الخفة؟ صاحب المتجر جرب اثنتين لكنه لم يسأل مندوب مبيعات ذلك السؤال من قبل', 'صاحب المتجر لم يجرب أي آلة من قبل', 'المندوب باع آلتين فقط في حياته', 'الآلة ثقيلة جداً ولا يستطيع أحد حملها'], 0, 'Have you ever seen = هل رأيت يوماً، has tried = جرب، has never asked = لم يسأل قط.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'I have never see this machine before.', 'I have never seen this machine before.', 'بعد have نستخدم التصريف الثالث seen.'),
            X.writing('اكتب ثلاث جمل عن تجارب حياتية مستخدماً Have you ever و have never.', 12, ['have', 'never'], 'I have never been to another country. Have you ever tried Italian food? I have tried it once, and I have never forgotten the taste.', 'المضارع التام للتجارب: have/has + التصريف الثالث.'),
            X.speaking('انطق الجملة موضحاً سؤال التجربة:', 'Have you ever used a machine like this? Yes, I have tried two, and I have never seen one so light.', 'أبرز ever في السؤال، و never في النفي.')
          ],
          homework: 'اكتب خمس جمل عن تجاربك في الحياة (هل جربت...؟ / لم يسبق لي...) مستخدماً المضارع التام. ثم شاهد القصة التاسعة والعشرين في A2 عند 49:56:50.'
        }),

        L('الرجل الذي احتفظ بكل شيء: المضارع التام مع just / already / yet', 'The Man Who Kept Everything: Present Perfect (just / already / yet)', {
          story: { n: 30, t: 181627, titleEn: 'The Man Who Kept Everything', titleAr: 'الرجل الذي احتفظ بكل شيء', book: 'The Snowball', rule: 'Present Perfect (just / already / yet)' },
          objectives: [
            'استخدام just بمعنى «لقد / للتو» مع المضارع التام.',
            'استخدام already في الإثبات بمعنى «بالفعل / سلفاً».',
            'استخدام yet في النفي والسؤال بمعنى «بعد / حتى الآن» في آخر الجملة.',
            'ترتيب الكلمات في الجملة مع هذه الكلمات الدالة.'
          ],
          sections: [
            S('just / already / yet: متى حدث الشيء؟', [
              'just = لقد / للتو (قبل قليل جداً): She has just found an old box. = لقد وجدت صندوقاً قديماً للتو. وتأتي بين have/has والفعل: has + just + التصريف الثالث.',
              'already = بالفعل / سلفاً (شيء حدث قبل المتوقع أو قبل الآن): They have already looked at half the box. = لقد نظروا بالفعل إلى نصف الصندوق. وتأتي في الإثبات بين have/has والفعل أو في النهاية.',
              'yet = بعد / حتى الآن (في النفي والسؤال فقط): Have you read the letter yet? = هل قرأت الرسالة بعد؟ / He has not thrown away a single photo yet. = لم يتخلص من صورة واحدة بعد. وتأتي في آخر الجملة.',
              'التكوين: have/has + just/already + التصريف الثالث / have/has + not + التصريف الثالث + ... + yet / Have/Has + فاعل + التصريف الثالث + ... + yet? ولا نستخدم already في النفي أو السؤال العادي: (خطأ) He hasn\'t done it already → He hasn\'t done it yet. ولا نستخدم yet في الإثبات: (خطأ) I have finished it yet → I have already finished it.'
            ]),
            S('قصة قصيرة: الرجل الذي احتفظ بكل شيء', [
              'Uncle Hamid kept everything: old newspapers, letters, receipts and broken radios. His family often asked him to clean the garage, but he had not done it yet. \"I will do it tomorrow,\" he always said. One Saturday morning, his daughter Salma came to visit him. She had just found an old box in the attic. Inside it were twenty years of family photos. \"Baba, look! Here is your wedding photo!\" Hamid sat down and smiled. They had already looked at half the box when he found an old letter from his father. \"Have you read it yet?\" Salma asked. \"No, not yet,\" Hamid said. He read it slowly. His father had written: \"Keep memories, not things.\" At that moment, Hamid understood. He has just decided to give the broken radios to the recycling center, and he has already filled three bags for charity. But he has not thrown away a single photo yet.',
              'كان العم حامد يحتفظ بكل شيء: صحف قديمة، ورسائل، وإيصالات، ومذياعات معطلة. كانت عائلته تطلب منه كثيراً أن ينظف المرآب، لكنه لم يفعل ذلك بعد. كان يقول دائماً: «سأفعلها غداً». في صباح أحد أيام السبت، جاءت ابنته سلمى لزيارته. كانت قد وجدت للتو صندوقاً قديماً في العلية. كان بداخله عشرون عاماً من صور العائلة. «بابا، انظر! هذه صورة زفافك!» جلس حامد وابتسم. كانا قد نظرا بالفعل إلى نصف الصندوق عندما وجد رسالة قديمة من والده. سألت سلمى: «هل قرأتها بعد؟» قال حامد: «لا، ليس بعد». قرأها ببطء. كان والده قد كتب: «احتفظ بالذكريات، لا بالأشياء». في تلك اللحظة، فهم حامد. لقد قرر للتو أن يعطي المذياعات المعطلة لمركز إعادة التدوير، وقد ملأ بالفعل ثلاثة أكياس للجمعيات الخيرية. لكنه لم يتخلص من صورة واحدة بعد.',
              'لاحظ: had not done it yet، had just found (لقد وجدت للتو — ماضٍ تام)، had already looked (بالفعل)، Have you read it yet?، No, not yet، has just decided (قرر للتو)، has already filled (ملأ بالفعل)، has not thrown away... yet (لم يتخلص بعد).'
            ])
          ],
          examples: [
            E('She has just found an old box in the attic.', 'لقد وجدت للتو صندوقاً قديماً في العلية.', 'has + just + التصريف الثالث'),
            E('They have already looked at half the box.', 'لقد نظروا بالفعل إلى نصف الصندوق.', 'have + already + التصريف الثالث'),
            E('Have you read the letter yet? — No, not yet.', 'هل قرأت الرسالة بعد؟ — لا، ليس بعد.', 'yet في السؤال'),
            E('He has not thrown away a single photo yet.', 'لم يتخلص من صورة واحدة بعد.', 'not + التصريف الثالث + yet'),
            E('He has already filled three bags for charity.', 'لقد ملأ بالفعل ثلاثة أكياس للجمعيات الخيرية.', 'already في الإثبات')
          ],
          pron: [
            P('receipt', '/rɪˈsiːt/', 'رِ-سيت', 'حرف p صامت'),
            P('attic', '/ˈætɪk/', 'آ-تِك', 'النبر على الأول'),
            P('wedding', '/ˈwedɪŋ/', 'وِد-ينگ', 'النبر على الأول'),
            P('charity', '/ˈtʃærəti/', 'تشا-رِ-تي', 'النبر على الأول'),
            P('recycling', '/ˌriːˈsaɪklɪŋ/', 'ري-سايك-لينگ', 'النبر على المقطع الثالث')
          ],
          vocab: [
            V('keep', 'يحتفظ بـ', 'فعل', '/kiːp/', 'Uncle Hamid kept everything in the garage.', 'كان العم حامد يحتفظ بكل شيء في المرآب.'),
            V('attic', 'علية', 'اسم', '/ˈætɪk/', 'Salma found an old box in the attic.', 'وجدت سلمى صندوقاً قديماً في العلية.'),
            V('box', 'صندوق', 'اسم', '/bɑːks/', 'Inside the box were twenty years of photos.', 'كان داخل الصندوق عشرون عاماً من الصور.'),
            V('receipt', 'إيصال', 'اسم', '/rɪˈsiːt/', 'He kept every receipt for years.', 'كان يحتفظ بكل إيصال لسنوات.'),
            V('wedding', 'زفاف / عرس', 'اسم', '/ˈwedɪŋ/', 'Here is your wedding photo, Baba!', 'هذه صورة زفافك يا بابا!'),
            V('charity', 'جمعية خيرية / عمل خيري', 'اسم', '/ˈtʃærəti/', 'He filled three bags for charity.', 'ملأ ثلاثة أكياس للجمعيات الخيرية.'),
            V('decide', 'يقرر', 'فعل', '/dɪˈsaɪd/', 'He has just decided to give away the broken radios.', 'لقد قرر للتو أن يتبرع بالمذياعات المعطلة.'),
            V('throw away', 'يتخلص من / يرمي', 'فعل مركب', '/θroʊ əˈweɪ/', 'He has not thrown away a single photo yet.', 'لم يتخلص من صورة واحدة بعد.')
          ],
          grammar: [
            G('المضارع التام مع just / already / yet', 'Present Perfect (just / already / yet)', [
              'just = للتو (قبل قليل): She has just found the box. / already = بالفعل (في الإثبات): They have already looked at half the box.',
              'yet = بعد (في النفي والسؤال، في آخر الجملة): Have you read it yet? — No, not yet. / He has not done it yet.',
              'الترتيب: have/has + just/already + التصريف الثالث / have/has + not + التصريف الثالث + ... + yet. ولا نستخدم already في النفي: (خطأ) He hasn\'t done it already → He hasn\'t done it yet.'
            ], [
              E('She has just finished her homework.', 'لقد أنهت واجبها للتو.', 'just بين has والفعل'),
              E('Have you finished yet? — No, not yet.', 'هل انتهيت بعد؟ — لا، ليس بعد.', 'yet في السؤال والجواب')
            ])
          ],
          mistakes: [
            M('He hasn\'t done it already.', 'He hasn\'t done it yet.', 'في النفي نستخدم yet في آخر الجملة.'),
            M('She has just find the box.', 'She has just found the box.', 'just + التصريف الثالث found.'),
            M('They have looked already at half the box.', 'They have already looked at half the box.', 'already بين have والتصريف الثالث.'),
            M('I have already finished it yesterday.', 'I finished it yesterday.', 'مع الزمن المحدد (yesterday) نستخدم الماضي البسيط.')
          ],
          dialogues: [
            DLG('سلمى والعم حامد', 'في غرفة الجلوس بعد فتح الصندوق القديم.', [
              ['سلمى', 'Baba, have you cleaned the garage yet?', 'بابا، هل نظفت المرآب بعد؟'],
              ['حامد', 'No, not yet. I always said I would do it tomorrow.', 'لا، ليس بعد. كنت أقول دائماً إنني سأفعلها غداً.'],
              ['سلمى', 'Look! I have just found this box in the attic. It is full of old photos.', 'انظر! لقد وجدت للتو هذا الصندوق في العلية. إنه مليء بالصور القديمة.'],
              ['حامد', 'Have you looked at all of them yet?', 'هل نظرتِ إلى كلها بعد؟'],
              ['سلمى', 'No, we have already looked at half of them. Here is your wedding photo!', 'لا، لقد نظرنا بالفعل إلى نصفها. هذه صورة زفافك!'],
              ['حامد', 'I have just decided something: I will keep the memories and give away the broken radios today.', 'لقد قررت للتو شيئاً: سأحتفظ بالذكريات وأتبرع بالمذياعات المعطلة اليوم.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: She has ____ finished her homework, so she can play now.', ['yet', 'already', 'just not', 'never'], 1, 'إثبات بمعنى «بالفعل» → already.'),
            X.mcq('vocabulary', 'ما معنى «receipt»؟', ['إيصال', 'رسالة', 'صورة', 'مفتاح'], 0, 'receipt = إيصال دفع.'),
            X.fill('grammar', 'أكمل بـ just / already / yet:', 'Have you read the letter ____?', 'yet', 'في السؤال بمعنى «بعد» نستخدم yet في آخر الجملة.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['He', 'has', 'not', 'thrown', 'away', 'a', 'single', 'photo', 'yet.'], 'has not + التصريف الثالث + ... + yet.'),
            X.translate('ترجم إلى الإنجليزية: «لقد أنهيتُ واجبي للتو، والآن يمكنني اللعب.»', 'I have just finished my homework, and now I can play.', 'just + التصريف الثالث = للتو.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'They have already looked at half the box, and they have just found an old letter.', ['لقد نظرا بالفعل إلى نصف الصندوق، ووجدا للتو رسالة قديمة', 'لم ينظرا إلى الصندوق بعد وسيفتحانه غداً', 'وجدا الرسالة القديمة قبل عشرين عاماً', 'ملأ ثلاثة أكياس بالرسائل القديمة'], 0, 'have already looked = بالفعل، have just found = وجدا للتو.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'He hasn\'t done it already.', 'He hasn\'t done it yet.', 'في النفي نستخدم yet لا already.'),
            X.writing('اكتب ثلاث جمل عما أنجزته اليوم مستخدماً just و already و yet.', 12, ['just', 'already', 'yet'], 'I have just finished my lunch. I have already cleaned my room, but I have not finished my homework yet.', 'just للتو، already بالفعل، yet في النفي.'),
            X.speaking('انطق الجملة موضحاً just و already و yet:', 'He has just decided to keep photos and give away the broken radios. He has already filled three bags, but he has not thrown away a single photo yet.', 'أبرز just و already بين الفعل المساعد، و yet في النهاية.')
          ],
          homework: 'اكتب خمس جمل عن مهامك اليوم مستخدماً just و already و yet. ثم شاهد القصة الثلاثين في A2 عند 50:27:07.'
        })
      ]
    },
    /* ================= a2-t7: الدورة السابعة — القصص 31–35 ================= */
    {
      id: 'a2-t7', slug: 'a2-cycle-7-review-conditions-possibility-verbs', icon: 'award', color: '#0369A1',
      ar: 'الدورة السابعة: المراجعة والشرط والاحتمال وأنماط الأفعال', en: 'Cycle 7: Review, Conditions, Possibility & Verb Patterns',
      desc: 'القصص 31–35 من الفيديو: المرآة، خمسون حاسوباً، ساحة الخردة، علامة صغيرة واحدة، الرجل في الزاوية — مع مراجعة المضارع التام مقابل الماضي البسيط، والجملة الشرطية الأولى، و might / may، و so / such، والفعل + -ing أو to + الفعل.',
      lessons: [
        L('المرآة: المضارع التام مقابل الماضي البسيط', 'The Mirror: Present Perfect vs. Past Simple', {
          story: { n: 31, t: 183261, titleEn: 'The Mirror', titleAr: 'المرآة', book: 'Steve Jobs', rule: 'Present Perfect vs. Past Simple' },
          objectives: [
            'التمييز بين الماضي البسيط (حدث مكتمل في زمن محدد) والمضارع التام (نتيجة أو تجربة حتى الآن).',
            'عدم الجمع بين المضارع التام وكلمات زمن ماضية محددة مثل in 1996 / last year / ago.',
            'استخدام كلمات دالة: in 1996, last year, ago, then للماضي البسيط، و already, just, ever, never, yet, so far, finally, recently للمضارع التام.',
            'سرد قصة مؤسسة: ماذا حدث في الماضي وماذا تغيّر حتى اليوم.'
          ],
          sections: [
            S('الماضي البسيط أم المضارع التام؟', [
              'الماضي البسيط يخبرنا ماذا حدث وانتهى في زمن محدد في الماضي: In 1996, the company lost millions of dollars. / Last year, they released too many products. / We tried this in 1995, and it did not work. الكلمات الدالة: in 1996، last year، yesterday، ago، then.',
              'المضارع التام (have/has + التصريف الثالث) يربط الماضي بالحاضر: نتيجة نراها الآن أو تجربة في الحياة دون زمن محدد: We have made too many products in the last few years. / We have finally found the right idea. / We have learned from our mistakes. الكلمات الدالة: already، just، ever، never، yet، so far، recently، finally.',
              'قاعدة ذهبية: لا نذكر زمناً ماضياً محدداً مع المضارع التام: (خطأ) We have lost millions in 1996 → We lost millions in 1996. (خطأ) We have tried this in 1995 → We tried this in 1995.',
              'في المحادثة: Did you...? تسأل عن حدث في وقت محدد، أما Have you ever...? فتسأل عن تجربة في الحياة: Did you see the new design yesterday? / Have you ever seen a design like this?'
            ]),
            S('قصة قصيرة: المرآة', [
              'In 1997, Steve Jobs returned to Apple. The company had made many mistakes, and it was losing money. He asked one question in a meeting: \"What have we done well, and what did we do wrong?\" People talked about the past: in 1996, the company lost millions of dollars; last year, they released too many products. Jobs listened. \"We have made too many products,\" he said. \"We have tried to be everything to everyone.\" Then he stood in front of a mirror in the design room. \"A good product is like a mirror,\" he said. \"It should show people what they need, not what we want.\" He cut most of the products and focused on four. Some people argued. \"We have already failed once,\" they said. \"We tried this in 1995, and it did not work.\" Jobs answered: \"We made mistakes, but we have learned from them. We have tried many ideas, and we have finally found the right one.\" Two years later, the iMac was a huge success. It looked simple, and it mirrored the company\'s new focus: less, but better.',
              'في عام 1997، عاد ستيف جوبز إلى شركة آبل. كانت الشركة قد ارتكبت أخطاء كثيرة، وكانت تخسر المال. طرح سؤالاً واحداً في اجتماع: «ما الذي أحسنّا فعله، وما الذي فعلناه خطأ؟» تحدث الناس عن الماضي: في عام 1996 خسرت الشركة ملايين الدولارات؛ وفي العام الماضي أطلقت منتجات كثيرة جداً. استمع جوبز. قال: «لقد صنعنا منتجات كثيرة جداً. حاولنا أن نكون كل شيء لكل الناس». ثم وقف أمام مرآة في غرفة التصميم. قال: «المنتج الجيد كالمرآة. يجب أن يُظهر للناس ما يحتاجونه، لا ما نريده نحن». قلّص معظم المنتجات وركّز على أربعة. جادل بعض الناس: «لقد فشلنا مرة بالفعل. جرّبنا هذا في عام 1995 ولم ينجح». أجاب جوبز: «ارتكبنا أخطاء، لكننا تعلمنا منها. جرّبنا أفكاراً كثيرة، وقد وجدنا أخيراً الفكرة الصحيحة». بعد سنتين، كان جهاز آي ماك نجاحاً هائلاً. كان بسيط المظهر، وعكس تركيز الشركة الجديد: أقل، لكن أفضل.',
              'لاحظ: returned / was losing / asked / listened / stood / cut / argued / answered (ماضٍ بسيط لأحداث في الماضي)، have made / have tried / have already failed / have learned / have finally found (مضارع تام لنتيجة حتى الآن)، in 1996 / last year / in 1995 (أزمنة محددة → ماضٍ بسيط).'
            ])
          ],
          examples: [
            E('In 1996, the company lost millions of dollars.', 'في عام 1996، خسرت الشركة ملايين الدولارات.', 'زمن محدد → ماضٍ بسيط'),
            E('We have made too many products in the last few years.', 'صنعنا منتجات كثيرة جداً في السنوات القليلة الماضية.', 'نتيجة حتى الآن → مضارع تام'),
            E('Last year, they released too many products.', 'في العام الماضي، أطلقوا منتجات كثيرة جداً.', 'last year → ماضٍ بسيط'),
            E('We tried this in 1995, and it did not work.', 'جرّبنا هذا في عام 1995 ولم ينجح.', 'حدثان مكتملان في الماضي'),
            E('We have finally found the right idea.', 'لقد وجدنا أخيراً الفكرة الصحيحة.', 'finally مع المضارع التام')
          ],
          pron: [
            P('mirror', '/ˈmɪrər/', 'مِر-رَر', 'النبر على الأول'),
            P('product', '/ˈprɑːdʌkt/', 'پرا-دَكت', 'النبر على الأول'),
            P('release', '/rɪˈliːs/', 'رِ-ليس', 'النبر على الثاني'),
            P('focus', '/ˈfoʊkəs/', 'فو-كَس', 'النبر على الأول'),
            P('finally', '/ˈfaɪnəli/', 'فاي-نَ-لي', 'النبر على الأول')
          ],
          vocab: [
            V('mirror', 'مرآة', 'اسم', '/ˈmɪrər/', 'He stood in front of a mirror in the design room.', 'وقف أمام مرآة في غرفة التصميم.'),
            V('product', 'منتج', 'اسم', '/ˈprɑːdʌkt/', 'The company has made too many products.', 'صنعت الشركة منتجات كثيرة جداً.'),
            V('release', 'يطلق / يصدر', 'فعل', '/rɪˈliːs/', 'Last year, they released too many products.', 'في العام الماضي، أطلقوا منتجات كثيرة جداً.'),
            V('focus', 'يركّز', 'فعل', '/ˈfoʊkəs/', 'He cut most products and focused on four.', 'قلّص معظم المنتجات وركّز على أربعة.'),
            V('finally', 'أخيراً', 'ظرف', '/ˈfaɪnəli/', 'We have finally found the right idea.', 'لقد وجدنا أخيراً الفكرة الصحيحة.'),
            V('mistake', 'خطأ', 'اسم', '/mɪˈsteɪk/', 'We made mistakes, but we have learned from them.', 'ارتكبنا أخطاء، لكننا تعلمنا منها.'),
            V('design', 'تصميم', 'اسم / فعل', '/dɪˈzaɪn/', 'The design was simple and beautiful.', 'كان التصميم بسيطاً وجميلاً.'),
            V('success', 'نجاح', 'اسم', '/səkˈses/', 'Two years later, the iMac was a huge success.', 'بعد سنتين، كان الآي ماك نجاحاً هائلاً.')
          ],
          grammar: [
            G('المضارع التام مقابل الماضي البسيط', 'Present Perfect vs. Past Simple', [
              'الماضي البسيط: حدث مكتمل في زمن محدد: In 1996, the company lost millions. / Last year, they released too many products. / We tried this in 1995.',
              'المضارع التام: have/has + التصريف الثالث لنتيجة أو تجربة حتى الآن دون زمن محدد: We have made too many products. / We have finally found the right idea. / Have you ever seen a design like this?',
              'لا نجمع المضارع التام مع زمن محدد: (خطأ) We have lost millions in 1996 → We lost millions in 1996. / (خطأ) We have tried this in 1995 → We tried this in 1995.'
            ], [
              E('I saw him yesterday.', 'رأيته بالأمس.', 'زمن محدد → ماضٍ بسيط'),
              E('I have seen him before.', 'لقد رأيته من قبل.', 'تجربة دون زمن محدد → مضارع تام')
            ])
          ],
          mistakes: [
            M('We have lost millions of dollars in 1996.', 'We lost millions of dollars in 1996.', 'in 1996 زمن محدد → ماضٍ بسيط.'),
            M('We have tried this in 1995.', 'We tried this in 1995.', 'in 1995 زمن محدد → ماضٍ بسيط.'),
            M('We have made too many products last year.', 'We made too many products last year.', 'last year → ماضٍ بسيط.'),
            M('Did you ever see a product like this before?', 'Have you ever seen a product like this before?', 'تجربة في الحياة دون زمن محدد → مضارع تام.')
          ],
          dialogues: [
            DLG('ستيف جوبز وأحد المصممين', 'في غرفة التصميم بعد قرار تقليص المنتجات.', [
              ['المصمم', 'Steve, we have already failed once. We tried this in 1995, and it did not work.', 'ستيف، لقد فشلنا مرة بالفعل. جرّبنا هذا في عام 1995 ولم ينجح.'],
              ['ستيف', 'That is true. In 1995, we made a mistake. But we have learned from it.', 'هذا صحيح. في عام 1995 ارتكبنا خطأ. لكننا تعلمنا منه.'],
              ['المصمم', 'And last year we released too many products. People were confused.', 'وفي العام الماضي أطلقنا منتجات كثيرة جداً. كان الناس مرتبكين.'],
              ['ستيف', 'Yes. We have made too many products, and we have tried to be everything to everyone.', 'نعم. لقد صنعنا منتجات كثيرة جداً، وحاولنا أن نكون كل شيء لكل الناس.'],
              ['المصمم', 'So what have we done well?', 'إذن ما الذي أحسنّا فعله؟'],
              ['ستيف', 'We have listened to customers, and we have finally found the right focus: less, but better.', 'استمعنا إلى الزبائن، ووجدنا أخيراً التركيز الصحيح: أقل، لكن أفضل.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: We ____ too many products last year.', ['have released', 'released', 'release', 'are releasing'], 1, 'last year → ماضٍ بسيط released.'),
            X.mcq('vocabulary', 'ما معنى «focus»؟', ['يركّز', 'يوزّع', 'ينسى', 'يبيع'], 0, 'focus = يركّز على شيء.'),
            X.fill('grammar', 'أكمل بالمضارع التام أو الماضي البسيط للفعل (lose):', 'The company ____ millions of dollars in 1996.', 'lost', 'in 1996 زمن محدد → ماضٍ بسيط lost.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['We', 'have', 'finally', 'found', 'the', 'right', 'idea.'], 'have + finally + التصريف الثالث.'),
            X.translate('ترجم إلى الإنجليزية: «لقد تعلمنا الكثير من أخطائنا حتى الآن.»', 'We have learned a lot from our mistakes so far.', 'so far مع المضارع التام: have learned.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'In 1996, the company lost millions, but in the last two years it has changed its focus and has finally found success.', ['في 1996 خسرت الشركة الملايين، لكنها في العامين الماضيين غيّرت تركيزها ووجدت النجاح أخيراً', 'في 1996 ربحت الشركة الملايين ولم تتغير منذ ذلك الحين', 'الشركة لم تجرب أي تغيير في العامين الماضيين', 'في 1996 أطلقت الشركة منتجاً واحداً ناجحاً'], 0, 'lost = خسرت (ماضٍ بسيط)، has changed / has found = مضارع تام.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'We have lost millions of dollars in 1996.', 'We lost millions of dollars in 1996.', 'in 1996 زمن محدد → ماضٍ بسيط.'),
            X.writing('اكتب ثلاث جمل عن تجربة تعلم: أحداث في الماضي البسيط ونتائج حتى الآن بالمضارع التام.', 14, ['last', 'have'], 'Last year, I started learning English with a small notebook. Since then, I have learned many new words, and I have finally finished my first story book. I made many mistakes, but I have learned from them.', 'الماضي البسيط للأحداث المحددة، والمضارع التام للنتائج حتى الآن.'),
            X.speaking('انطق الجملة موضحاً الفرق بين الزمنين:', 'We made mistakes in the past, but we have learned from them, and we have finally found the right idea.', 'أبرز made للماضي، و have learned / have found للنتيجة الحالية.')
          ],
          homework: 'اكتب خمس جمل عن تجربة أو مشروع: اذكر ماذا حدث في الماضي بالماضي البسيط وماذا تحقق حتى الآن بالمضارع التام. ثم شاهد القصة الحادية والثلاثين في A2 عند 50:54:21.'
        }),

        L('خمسون حاسوباً: الجملة الشرطية الأولى', '50 Computers: First Conditional', {
          story: { n: 32, t: 184910, titleEn: '50 Computers', titleAr: 'خمسون حاسوباً', book: 'Steve Jobs', rule: 'First Conditional' },
          objectives: [
            'تكوين الجملة الشرطية الأولى: If + مضارع بسيط، will + مصدر.',
            'استخدام الشرط الأول للحديث عن موقف حقيقي محتمل في الحاضر أو المستقبل.',
            'تجنب استخدام will في جملة الشرط بعد if.',
            'استخدام can / may في جملة النتيجة عند الحاجة وصياغة السؤال الشرطي.'
          ],
          sections: [
            S('إذا حدث هذا... فسيحدث ذاك', [
              'الجملة الشرطية الأولى (First Conditional) تتحدث عن موقف حقيقي محتمل ونتيجته: If you give me fifty computers, I will pay $500 for each one. = إذا أعطيتني خمسين حاسوباً، سأدفع 500 دولار لكل واحد.',
              'التكوين: if + مضارع بسيط، will + مصدر. ويمكن تقديم النتيجة: I will pay $500 for each one if you give me fifty computers. ونضع الفاصلة إذا بدأنا بـ if.',
              'لا نستخدم will في جملة الشرط بعد if: (خطأ) If we will work every night, we will finish. الصحيح: If we work every night, we will finish in thirty days. ويمكن استبدال will بـ can أو may أو الأمر في النتيجة: If you need help, call me. / If we finish early, we can start another order.',
              'السؤال: What will you do if we fail? — If we fail, we will try again. ولنفي جملة النتيجة: If they do not pay, we will not have money. ولا ننسى المصدر بعد will: (خطأ) we will lost → we will lose.'
            ]),
            S('قصة قصيرة: خمسون حاسوباً', [
              'In 1976, Steve Jobs visited a small computer shop. He was carrying a simple green circuit board. \"This is our computer,\" he said. The shop owner looked at it for a long time. \"If you give me fifty computers, I will pay $500 for each one,\" he said. Steve could not believe his ears. Fifty computers — $25,000! \"If we get this order, we will need fifty circuit boards and fifty cases,\" he told his friend Steve Wozniak. \"If we do not deliver them in thirty days, the shop will cancel the order.\" They had no money. So Steve called the parts suppliers. \"If you give us the parts now, we will pay you in thirty days,\" he said. One supplier agreed. Wozniak sold his calculator, and Jobs sold his van. \"If we work every night, we will finish in time,\" Wozniak said. \"And if we fail?\" Jobs asked. \"If we fail, we will lose everything, and we will try again.\" They worked day and night, and they delivered all fifty computers on time. The order gave the young company the money and the confidence to build the future.',
              'في عام 1976، زار ستيف جوبز متجر حاسوب صغيراً. كان يحمل لوحة إلكترونية خضراء بسيطة. قال: «هذا هو حاسوبنا». نظر صاحب المتجر إليها طويلاً. قال: «إذا أعطيتني خمسين حاسوباً، سأدفع لك 500 دولار لكل واحد». لم يصدق ستيف أذنيه. خمسون حاسوباً — 25,000 دولار! أخبر صديقه ستيف وزنياك: «إذا حصلنا على هذه الطلبية، سنحتاج خمسين لوحة وخمسين هيكلاً. وإذا لم نسلّمها في ثلاثين يوماً، فسيُلغي المتجر الطلبية». لم يكن معهما مال. لذلك اتصل ستيف بموردي القطع: «إذا أعطيتمونا القطع الآن، فسندفع لكم بعد ثلاثين يوماً». وافق أحد الموردين. باع وزنياك حاسبته الحاسبة، وباع جوبز شاحنته الصغيرة. قال وزنياك: «إذا عملنا كل ليلة، فسننهي في الوقت المحدد». سأل جوبز: «وإذا فشلنا؟» قال: «إذا فشلنا، سنخسر كل شيء، وسنحاول مرة أخرى». عملا ليلاً ونهاراً، وسلّما الخمسين حاسوباً كلها في الموعد. أعطت الطلبية الشركة الفتية المال والثقة لبناء المستقبل.',
              'لاحظ: If you give me..., I will pay (شرط + نتيجة)، If we get this order, we will need، If we do not deliver..., the shop will cancel، If you give us the parts now, we will pay، If we work every night, we will finish، If we fail, we will lose.'
            ])
          ],
          examples: [
            E('If you give me fifty computers, I will pay $500 for each one.', 'إذا أعطيتني خمسين حاسوباً، سأدفع 500 دولار لكل واحد.', 'if + مضارع بسيط + will + مصدر'),
            E('If we get the order, we will need parts for fifty machines.', 'إذا حصلنا على الطلبية، سنحتاج قطعاً لخمسين جهازاً.', 'جملة شرط أول'),
            E('If we work every night, we will finish in thirty days.', 'إذا عملنا كل ليلة، سننهي العمل في ثلاثين يوماً.', 'شرط + نتيجة'),
            E('If you need help, call me.', 'إذا احتجت مساعدة، اتصل بي.', 'النتيجة أمر'),
            E('What will you do if we fail? — If we fail, we will try again.', 'ماذا ستفعل إذا فشلنا؟ — إذا فشلنا، سنحاول مرة أخرى.', 'سؤال شرطي')
          ],
          pron: [
            P('computer', '/kəmˈpjuːtər/', 'كَم-پيو-تَر', 'النبر على الثاني'),
            P('order', '/ˈɔːrdər/', 'أور-دَر', 'النبر على الأول'),
            P('supplier', '/səˈplaɪər/', 'سَ-پلاي-أر', 'النبر على الثاني'),
            P('deliver', '/dɪˈlɪvər/', 'دِ-ليڤ-ر', 'النبر على الثاني'),
            P('pay', '/peɪ/', 'پَي', 'الحركة /eɪ/')
          ],
          vocab: [
            V('order', 'طلبية / طلب', 'اسم', '/ˈɔːrdər/', 'The shop gave them a big order for fifty computers.', 'أعطى المتجر طلبية كبيرة لخمسين حاسوباً.'),
            V('deliver', 'يسلّم', 'فعل', '/dɪˈlɪvər/', 'They delivered all fifty computers on time.', 'سلّموا الخمسين حاسوباً كلها في الموعد.'),
            V('pay', 'يدفع', 'فعل', '/peɪ/', 'If you give us the parts now, we will pay you in thirty days.', 'إذا أعطيتمونا القطع الآن، فسندفع لكم بعد ثلاثين يوماً.'),
            V('part', 'قطعة غيار', 'اسم', '/pɑːrt/', 'They needed parts for fifty machines.', 'احتاجوا قطعاً لخمسين جهازاً.'),
            V('supplier', 'مورّد', 'اسم', '/səˈplaɪər/', 'One supplier agreed to give them parts.', 'وافق مورّد واحد على إعطائهم القطع.'),
            V('circuit board', 'لوحة إلكترونية', 'اسم', '/ˈsɜːrkɪt bɔːrd/', 'Steve was carrying a simple green circuit board.', 'كان ستيف يحمل لوحة إلكترونية خضراء بسيطة.'),
            V('owner', 'مالك / صاحب', 'اسم', '/ˈoʊnər/', 'The shop owner looked at the board for a long time.', 'نظر صاحب المتجر إلى اللوحة طويلاً.'),
            V('deal', 'صفقة', 'اسم', '/diːl/', 'The deal was worth $25,000.', 'كانت الصفقة تساوي 25,000 دولار.')
          ],
          grammar: [
            G('الجملة الشرطية الأولى', 'First Conditional', [
              'التكوين: If + مضارع بسيط، will + مصدر: If you give me fifty computers, I will pay $500 for each. / If we work every night, we will finish in thirty days.',
              'الاستخدام: موقف حقيقي محتمل في الحاضر أو المستقبل ونتيجته. والنتيجة يمكن أن تكون أمراً أو can / may: If you need help, call me. / If we finish early, we can start another order.',
              'لا نستخدم will بعد if: (خطأ) If we will work every night, we will finish → If we work every night, we will finish. وبعد will يأتي المصدر: (خطأ) we will lost → we will lose.'
            ], [
              E('If it rains, we will stay at home.', 'إذا أمطرت، سنبقى في البيت.', 'شرط أول'),
              E('What will you do if you miss the bus?', 'ماذا ستفعل إذا فاتتك الحافلة؟', 'سؤال شرطي')
            ])
          ],
          mistakes: [
            M('If we will work every night, we will finish.', 'If we work every night, we will finish.', 'لا نستخدم will في جملة الشرط بعد if.'),
            M('If you give me 50 computers, I pay you $500 each.', 'If you give me 50 computers, I will pay you $500 each.', 'جملة النتيجة تحتاج will + مصدر.'),
            M('If she will come, I will tell her.', 'If she comes, I will tell her.', 'بعد if مضارع بسيط comes.'),
            M('If we do not hurry, we will lost everything.', 'If we do not hurry, we will lose everything.', 'بعد will يأتي المصدر lose.')
          ],
          dialogues: [
            DLG('ستيف جوبز وستيف وزنياك', 'بعد العودة من متجر الحاسوب.', [
              ['جوبز', 'Woz! The shop owner wants fifty computers. If we deliver them in thirty days, he will pay $500 for each one.', 'ووز! صاحب المتجر يريد خمسين حاسوباً. إذا سلّمناها في ثلاثين يوماً، سيدفع 500 دولار لكل واحد.'],
              ['وزنياك', 'Fifty? We do not have money for fifty circuit boards!', 'خمسين؟ ليس لدينا مال لخمسين لوحة إلكترونية!'],
              ['جوبز', 'If we call the suppliers now, they will give us the parts, and we will pay them in thirty days.', 'إذا اتصلنا بالموردين الآن، سيعطوننا القطع، وسندفع لهم بعد ثلاثين يوماً.'],
              ['وزنياك', 'And what will we do if they say no?', 'وماذا سنفعل إذا قالوا لا؟'],
              ['جوبز', 'If they say no, we will find another way. I will sell my van, and you will sell your calculator.', 'إذا قالوا لا، سنجد طريقة أخرى. سأبيع شاحنتي، وستبيع حاسبتك الحاسبة.'],
              ['وزنياك', 'And if we work every night?', 'وإذا عملنا كل ليلة؟'],
              ['جوبز', 'If we work every night, we will finish in time, and this company will never be the same again.', 'إذا عملنا كل ليلة، سننهي في الوقت المحدد، ولن تكون هذه الشركة كما كانت أبداً.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: If we ____ every night, we will finish the order.', ['will work', 'work', 'worked', 'are working'], 1, 'بعد if مضارع بسيط work.'),
            X.mcq('vocabulary', 'ما معنى «deliver»؟', ['يسلّم', 'يبيع', 'يشتري', 'ينسى'], 0, 'deliver = يوصل ويسلّم البضاعة.'),
            X.fill('grammar', 'أكمل بفعل النتيجة الصحيح (pay):', 'If we deliver fifty computers on time, the shop ____ us $25,000.', 'will pay', 'جملة النتيجة: will + مصدر.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['If', 'we', 'get', 'the', 'order,', 'we', 'will', 'need', 'parts.'], 'If + مضارع بسيط + فاصلة + will + مصدر.'),
            X.translate('ترجم إلى الإنجليزية: «إذا عملنا كل ليلة، سننهي العمل في ثلاثين يوماً.»', 'If we work every night, we will finish in thirty days.', 'شرط أول: if + مضارع، will + مصدر.', ['If we work every night, we will finish the work in thirty days.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'If the shop pays on time, we will pay the suppliers, and we will have enough money for the next order.', ['إذا دفع المتجر في الموعد، سندفع للموردين، وسيكون لدينا مال كافٍ للطلبية التالية', 'إذا دفع المتجر متأخراً، سنغلق الشركة فوراً', 'المتجر لن يدفع أبداً والموردون سيأخذون الحواسيب', 'سنشتري الحواسيب من المتجر بسعر أعلى'], 0, 'If the shop pays = إذا دفع المتجر، we will pay = سندفع.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'If we will work every night, we will finish the order.', 'If we work every night, we will finish the order.', 'لا نستخدم will بعد if.'),
            X.writing('اكتب ثلاث جمل عن خططك ومواقف محتملة مستخدماً If + مضارع بسيط + will.', 12, ['if', 'will'], 'If I finish my homework early, I will play football with my friends. If it rains tomorrow, we will stay at home and watch a film. I will call my uncle if I need help.', 'If + مضارع بسيط، will + مصدر.'),
            X.speaking('انطق الجملة موضحاً الشرط والنتيجة:', 'If we get the order, we will buy the parts and work every night. If we deliver fifty computers on time, we will make $25,000.', 'خذ نفساً قصيراً بعد if، وأبرز will في النتيجة.')
          ],
          homework: 'اكتب خمس جمل عن خطة لمشروع أو هدف: ماذا سيحدث إذا تحقق الشرط وماذا لو لم يتحقق؟ مستخدماً الجملة الشرطية الأولى. ثم شاهد القصة الثانية والثلاثين في A2 عند 51:21:50.'
        }),

        L('ساحة الخردة: might / may', 'The Scrapyard: might / may', {
          story: { n: 33, t: 186579, titleEn: 'The Scrapyard', titleAr: 'ساحة الخردة', book: 'Give and Take', rule: 'might / may' },
          objectives: [
            'استخدام might و may + مصدر للتعبير عن الاحتمال في الحاضر أو المستقبل.',
            'تجنب إضافة s أو to بعد might / may.',
            'التفريق بين will (شبه مؤكد) و might/may (احتمال) و must (يقين).',
            'استخدام May I...? لطلب الإذن المهذب.'
          ],
          sections: [
            S('might / may: ربما... قد...', [
              'نستخدم might و may + مصدر للتعبير عن احتمال: شيء ممكن لكنه غير مؤكد: You might find something better. / It may take some work. وهما لا تتغيران مع الفاعل: He might come. She may agree. (بلا s وبلا to).',
              'درجات اليقين: will = شبه مؤكد (He will come)، may / might = ممكن وغير مؤكد (He may come)، must = شبه مؤكد يقيناً (He must be at home). وللنفي: might not / may not + مصدر: You might not find a complete wheelchair here. / She may not agree.',
              'طلب الإذن المهذب: May I look at the old parts? — Yes, you may. / No, you may not. ويمكن استخدام Maybe + فاعل + فعل للتعبير عن الاحتمال: Maybe he will find parts here. = He may find parts here.',
              'أخطاء شائعة: (خطأ) He mights find it → He might find it. (خطأ) You may to find it → You may find it. (خطأ) It might are too small → It might be too small. وبعد might not يأتي المصدر مباشرة: You might not find...'
            ]),
            S('قصة قصيرة: ساحة الخردة', [
              'At the edge of the city, there was a small scrapyard full of old metal, broken machines and used car parts. Its owner, Yusuf, was known as a giver. One cold morning, a young student named Rami knocked on the door. \"I may not have much money,\" he said. \"I must build a special wheelchair for my little brother. Do you think I might find parts here?\" Yusuf smiled. \"You might not find a complete wheelchair here, but you may find something better.\" He led the boy through the yard. \"These wheels might be too small, but that pair may be just right. It might take some work, but we can clean these old pipes and bend them into a frame.\" Rami was surprised. \"You may be able to help me, but how much will it cost?\" \"Nothing,\" Yusuf said. \"If I give you these parts, it might start something bigger than one wheelchair.\" Two weeks later, Rami returned with his young brother. The boy was sitting in a simple, strong wheelchair. He was smiling. \"I might not change the world,\" Yusuf told a friend, \"but I may change one corner of it.\"',
              'عند طرف المدينة، كانت هناك ساحة خردة صغيرة مليئة بالمعدن القديم والآلات المعطلة وقطع السيارات المستعملة. كان صاحبها، يوسف، معروفاً بأنه معطاء. في صباح بارد، طرق طالب شاب اسمه رامي الباب. قال: «قد لا أملك مالاً كثيراً. يجب أن أصنع كرسياً متحركاً خاصاً لأخي الصغير. هل تظن أنني قد أجد قطعاً هنا؟» ابتسم يوسف: «قد لا تجد كرسياً متحركاً كاملاً هنا، لكنك قد تجد شيئاً أفضل». قاد الصبي عبر الساحة. «هاتان العجلتان قد تكونان صغيرتين جداً، لكن تلك الزوج قد تكون مناسبة تماماً. قد يستغرق الأمر بعض العمل، لكننا نستطيع تنظيف هذه الأنابيب القديمة وثنيها لتصبح إطاراً». فوجئ رامي: «قد تستطيع مساعدتي، لكن كم سيكلّف ذلك؟» قال يوسف: «لا شيء. إذا أعطيتك هذه القطع، فقد يبدأ شيئاً أكبر من كرسي متحرك واحد». بعد أسبوعين، عاد رامي مع أخيه الصغير. كان الصبي يجلس في كرسي متحرك بسيط وقوي. كان يبتسم. قال يوسف لصديق: «قد لا أغيّر العالم، لكنني قد أغيّر ركناً واحداً منه».',
              'لاحظ: may not have / might find (احتمال)، might not find / may find، might be too small، may be just right، It might take، You may be able، it might start، I might not change، I may change — كلها might/may + مصدر.'
            ])
          ],
          examples: [
            E('You might not find a complete wheelchair here.', 'قد لا تجد كرسياً متحركاً كاملاً هنا.', 'might not + مصدر'),
            E('You may find something better.', 'قد تجد شيئاً أفضل.', 'may + مصدر للاحتمال'),
            E('These wheels might be too small.', 'قد تكون هاتان العجلتان صغيرتين جداً.', 'might + be'),
            E('It may take some work, but we can clean the old pipes.', 'قد يستغرق الأمر بعض العمل، لكننا نستطيع تنظيف الأنابيب القديمة.', 'may + مصدر'),
            E('May I look at the old parts? — Yes, you may.', 'هل يمكنني النظر إلى القطع القديمة؟ — نعم يمكنك.', 'طلب الإذن المهذب')
          ],
          pron: [
            P('scrapyard', '/ˈskræpjɑːrd/', 'سكراب-يارد', 'النبر على الأول'),
            P('metal', '/ˈmetl/', 'مِ-تَل', 'النبر على الأول'),
            P('wheel', '/wiːl/', 'ويل', 'الحركة /iː/ طويلة'),
            P('wheelchair', '/ˈwiːltʃer/', 'ويل-تشير', 'النبر على الأول'),
            P('bend', '/bend/', 'بِند', 'الحركة /e/ قصيرة')
          ],
          vocab: [
            V('scrapyard', 'ساحة خردة', 'اسم', '/ˈskræpjɑːrd/', 'Yusuf owned a small scrapyard at the edge of the city.', 'كان يوسف يملك ساحة خردة صغيرة عند طرف المدينة.'),
            V('metal', 'معدن', 'اسم', '/ˈmetl/', 'The yard was full of old metal and broken machines.', 'كانت الساحة مليئة بالمعدن القديم والآلات المعطلة.'),
            V('wheel', 'عجلة', 'اسم', '/wiːl/', 'These wheels might be too small.', 'قد تكون هذه العجلات صغيرة جداً.'),
            V('wheelchair', 'كرسي متحرك', 'اسم', '/ˈwiːltʃer/', 'He wanted to build a wheelchair for his brother.', 'أراد صنع كرسي متحرك لأخيه.'),
            V('bend', 'يثني', 'فعل', '/bend/', 'We can bend the old pipes into a frame.', 'نستطيع ثني الأنابيب القديمة لتصبح إطاراً.'),
            V('complete', 'كامل', 'صفة', '/kəmˈpliːt/', 'You might not find a complete wheelchair here.', 'قد لا تجد كرسياً متحركاً كاملاً هنا.'),
            V('pipe', 'أنبوب', 'اسم', '/paɪp/', 'They cleaned the old pipes and bent them into a frame.', 'نظفوا الأنابيب القديمة وثنوها لتصبح إطاراً.'),
            V('cost', 'يكلّف / ثمن', 'فعل / اسم', '/kɔːst/', 'How much will it cost?', 'كم سيكلّف ذلك؟')
          ],
          grammar: [
            G('might / may', 'might / may', [
              'might / may + مصدر = ربما / قد (احتمال): You might find something better. / It may take some work. (بلا s وبلا to مع كل الفواعل).',
              'الاحتمال: will شبه مؤكد، may/might ممكن وغير مؤكد، must شبه مؤكد يقيناً. والنفي: may not / might not + مصدر: You might not find a complete wheelchair here.',
              'طلب الإذن: May I look at the old parts? — Yes, you may. / No, you may not. وتذكّر: (خطأ) He mights find it → He might find it. (خطأ) You may to find it → You may find it.'
            ], [
              E('She may join us later.', 'قد تنضم إلينا لاحقاً.', 'احتمال'),
              E('It might rain this evening.', 'قد تمطر هذا المساء.', 'احتمال غير مؤكد')
            ])
          ],
          mistakes: [
            M('He mights find parts in the scrapyard.', 'He might find parts in the scrapyard.', 'might لا تأخذ s مع he/she.'),
            M('You may to find something better.', 'You may find something better.', 'بعد may يأتي المصدر بلا to.'),
            M('These wheels might are too small.', 'These wheels might be too small.', 'بعد might يأتي المصدر be.'),
            M('You might not to find a complete chair.', 'You might not find a complete chair.', 'بعد might not يأتي المصدر بلا to.')
          ],
          dialogues: [
            DLG('رامي ويوسف', 'في ساحة الخردة في صباح بارد.', [
              ['رامي', 'Excuse me, sir. Might I look at the old parts in your yard?', 'عفواً يا سيدي. هل يمكنني النظر إلى القطع القديمة في ساحتك؟'],
              ['يوسف', 'Of course you may. What are you looking for?', 'بالطبع يمكنك. عمّ تبحث؟'],
              ['رامي', 'I want to build a wheelchair for my brother. I may not have much money.', 'أريد صنع كرسي متحرك لأخي. قد لا أملك مالاً كثيراً.'],
              ['يوسف', 'You might not find a complete wheelchair here, but you may find something better. These wheels may be just right.', 'قد لا تجد كرسياً متحركاً كاملاً هنا، لكنك قد تجد شيئاً أفضل. قد تكون هذه العجلات مناسبة تماماً.'],
              ['رامي', 'It might take a lot of work, and I do not know how much it will cost.', 'قد يستغرق الأمر عملاً كثيراً، ولا أعرف كم سيكلّف.'],
              ['يوسف', 'It will cost nothing. If I give you these parts, it might start something bigger than one wheelchair.', 'لن يكلّف شيئاً. إذا أعطيتك هذه القطع، فقد يبدأ شيئاً أكبر من كرسي متحرك واحد.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: Take a coat. It ____ be cold tonight.', ['may', 'mays', 'may to', 'is may'], 0, 'احتمال → may + مصدر.'),
            X.mcq('vocabulary', 'ما معنى «bend»؟', ['يثني', 'يكسر', 'يلصق', 'يبيع'], 0, 'bend = يثني شيئاً.'),
            X.fill('grammar', 'أكمل بفعل ناقص مناسب للتعبير عن الاحتمال:', 'He ____ not find what he needs in the scrapyard.', 'might', 'الاحتمال: might + not + مصدر.', ['may']),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['These', 'wheels', 'might', 'be', 'too', 'small.'], 'might + مصدر be.'),
            X.translate('ترجم إلى الإنجليزية: «قد تجد شيئاً أفضل في ساحة الخردة.»', 'You may find something better in the scrapyard.', 'الاحتمال: may + مصدر.', ['You might find something better in the scrapyard.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'You might not find a complete wheelchair here, but you may find something better.', ['قد لا تجد كرسياً متحركاً كاملاً هنا، لكنك قد تجد شيئاً أفضل', 'ستجد كرسياً متحركاً كاملاً هنا بالتأكيد', 'لن تجد أي شيء مفيد في ساحة الخردة', 'الكرسي المتحرك الكامل غالٍ جداً في الساحة'], 0, 'might not find = قد لا تجد، may find = قد تجد.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'He mights find parts in the scrapyard.', 'He might find parts in the scrapyard.', 'might لا تأخذ s مع he.'),
            X.writing('اكتب ثلاث جمل عن احتمالات خططك للأسبوع القادم مستخدماً might و may.', 12, ['might', 'may'], 'I might visit my uncle next weekend. It may rain on Friday, so we might stay at home and watch a film. I may also finish my English project.', 'might و may + مصدر للتعبير عن الاحتمال.'),
            X.speaking('انطق الجملة موضحاً الاحتمال:', 'You might not find a complete wheelchair here, but you may find something better.', 'أبرز might not ثم may.')
          ],
          homework: 'اكتب خمس جمل عن احتمالات الأسبوع القادم مستخدماً might و may. ثم شاهد القصة الثالثة والثلاثين في A2 عند 51:49:39.'
        }),

        L('علامة صغيرة واحدة: so / such', 'One Small Mark: so / such', {
          story: { n: 34, t: 188482, titleEn: 'One Small Mark', titleAr: 'علامة صغيرة واحدة', book: 'The Everything Store', rule: 'so / such' },
          objectives: [
            'استخدام so + صفة/ظرف للتعبير عن درجة عالية (بدون اسم بعدها).',
            'استخدام such + (a/an) + صفة + اسم للتعبير عن درجة عالية.',
            'صياغة النتيجة بـ so ... that و such ... that.',
            'استخدام so many / so much / so few / so little مع الأسماء بشكل صحيح.'
          ],
          sections: [
            S('so / such: إلى هذه الدرجة', [
              'نستخدم so + صفة أو ظرف (بلا اسم بعدها): The mark was so small. / She checks every order so carefully. ونستخدم such + (a/an) + صفة + اسم: It is such a small mark. / It was such an important detail.',
              'النتيجة: so + صفة + that + جملة: The mark was so small that Maya had not seen it. = كانت العلامة صغيرة جداً لدرجة أن مايا لم ترها. / such + (a/an) + صفة + اسم + that + جملة: It was such an important detail that she almost returned the order.',
              'قاعدة سهلة: إذا جاء اسم بعد الوصف نستخدم such (with a/an للمفرد)، وإذا لم يأت اسم نستخدم so: so tired (بلا اسم) / such a tiring day (مع اسم). ولا نقول: (خطأ) so small mark → such a small mark. ولا: (خطأ) such small → so small.',
              'مع many / much / few / little نستخدم so: so many orders، so much work، so few workers، so little time: Soon, Maya had so many orders that she needed help.'
            ]),
            S('قصة قصيرة: علامة صغيرة واحدة', [
              'When Maya opened her small online store, she sold handmade notebooks. One day, a customer named Sara sent a photo of a notebook with one small mark on the cover. \"It is such a small thing,\" Maya thought. \"So small that nobody will notice.\" But Sara had written: \"The notebook is beautiful, but I am disappointed. This small mark makes it look used.\" Maya read the message twice. The mark was so small that Maya had not seen it when she packed the box. However, it was such an important detail for the customer that she almost returned the order. Maya decided to act. She sent Sara a new notebook for free with a short note: \"I am sorry. You are right — it was such an easy thing to miss, but it is so important to you.\" Sara posted a photo of the new notebook online. \"This store cares about every small mark,\" she wrote. Soon, Maya\'s store had so many orders that she needed help. She hired her first worker and made a rule: \"Check every item twice. One small mark is such a serious thing for the person who buys it.\"',
              'عندما افتتحت مايا متجرها الصغير عبر الإنترنت، كانت تبيع دفاتر مصنوعة يدوياً. في أحد الأيام، أرسلت زبونة اسمها سارة صورة لدفتر فيه علامة صغيرة على الغلاف. فكّرت مايا: «إنه شيء صغير جداً. صغير جداً لدرجة أن أحداً لن يلاحظه». لكن سارة كتبت: «الدفتر جميل، لكنني محبَطة. هذه العلامة الصغيرة تجعله يبدو مستعملاً». قرأت مايا الرسالة مرتين. كانت العلامة صغيرة جداً لدرجة أن مايا لم ترها عندما حزمت الصندوق. ومع ذلك، كانت تفصيلاً مهماً جداً للزبونة لدرجة أنها كادت تعيد الطلبية. قررت مايا أن تتحرك. أرسلت لسارة دفتراً جديداً مجاناً مع ملاحظة قصيرة: «أنا آسفة. أنتِ على حق — كان من السهل جداً أن تُفوّت هذه العلامة، لكنها مهمة جداً لكِ». نشرت سارة صورة للدفتر الجديد عبر الإنترنت. كتبت: «هذا المتجر يهتم بكل علامة صغيرة». وسرعان ما حصل متجر مايا على طلبيات كثيرة جداً لدرجة أنه احتاج مساعدة. وظّفت أول عاملة عندها ووضعت قاعدة: «افحصي كل قطعة مرتين. علامة صغيرة واحدة أمر خطير جداً بالنسبة للشخص الذي يشتريها».',
              'لاحظ: such a small thing / such an important detail / such an easy thing / such a serious thing (such + a/an + صفة + اسم)، so small (so + صفة بلا اسم)، so many orders (so many + جمع)، so ... that / such ... that للنتيجة.'
            ])
          ],
          examples: [
            E('It was such a small mark that nobody noticed it.', 'كانت علامة صغيرة جداً لدرجة أنه لم يلاحظها أحد.', 'such + a + صفة + اسم'),
            E('The mark was so small that Maya had not seen it.', 'كانت العلامة صغيرة جداً لدرجة أن مايا لم ترها.', 'so + صفة + that'),
            E('It was such an important detail for the customer.', 'كان تفصيلاً مهماً جداً للزبونة.', 'such + an + صفة + اسم'),
            E('Soon, Maya had so many orders that she needed help.', 'وسرعان ما حصلت مايا على طلبيات كثيرة جداً لدرجة أنها احتاجت مساعدة.', 'so many + اسم جمع'),
            E('One small mark is such a serious thing for the buyer.', 'علامة صغيرة واحدة أمر خطير جداً بالنسبة للمشتري.', 'such + a + صفة + اسم')
          ],
          pron: [
            P('mark', '/mɑːrk/', 'مارك', 'الحركة /ɑːr/'),
            P('cover', '/ˈkʌvər/', 'كَ-ڤَر', 'النبر على الأول'),
            P('customer', '/ˈkʌstəmər/', 'كَس-تَ-مَر', 'النبر على الأول'),
            P('detail', '/ˈdiːteɪl/', 'دي-تيل', 'النبر على الأول'),
            P('disappointed', '/ˌdɪsəˈpɔɪntɪd/', 'دِس-أَ-پوين-تِد', 'النبر على المقطع الثالث')
          ],
          vocab: [
            V('mark', 'علامة / أثر', 'اسم', '/mɑːrk/', 'The notebook had one small mark on the cover.', 'كان في الدفتر علامة صغيرة على الغلاف.'),
            V('cover', 'غلاف', 'اسم', '/ˈkʌvər/', 'Sara sent a photo of the cover.', 'أرسلت سارة صورة للغلاف.'),
            V('detail', 'تفصيل', 'اسم', '/ˈdiːteɪl/', 'It was such an important detail for her.', 'كان تفصيلاً مهماً جداً لها.'),
            V('disappointed', 'محبَط / غير راضٍ', 'صفة', '/ˌdɪsəˈpɔɪntɪd/', 'Sara was disappointed with the notebook.', 'كانت سارة غير راضية عن الدفتر.'),
            V('return', 'يعيد / يُرجع', 'فعل', '/rɪˈtɜːrn/', 'She almost returned the order.', 'كادت تعيد الطلبية.'),
            V('order', 'طلبية', 'اسم', '/ˈɔːrdər/', 'Soon, Maya had so many orders.', 'سرعان ما حصلت مايا على طلبيات كثيرة.'),
            V('note', 'ملاحظة / رسالة قصيرة', 'اسم', '/noʊt/', 'She sent a new notebook with a short note.', 'أرسلت دفتراً جديداً مع ملاحظة قصيرة.'),
            V('pack', 'يحزم', 'فعل', '/pæk/', 'Maya packed every box herself.', 'كانت مايا تحزم كل صندوق بنفسها.')
          ],
          grammar: [
            G('so / such', 'so / such', [
              'so + صفة/ظرف (بلا اسم): The mark was so small. / She works so carefully. / such + (a/an) + صفة + اسم: It is such a small mark. / It was such an important detail.',
              'النتيجة: so + صفة + that: The mark was so small that I did not see it. / such + (a/an) + صفة + اسم + that: It was such an important detail that she almost returned the order.',
              'so many + جمع / so much + غير معدود / so few / so little: so many orders، so much work. ولا نقول: (خطأ) so small mark → such a small mark. (خطأ) such small → so small.'
            ], [
              E('The book is so interesting that I read it twice.', 'الكتاب مشوّق جداً لدرجة أنني قرأته مرتين.', 'so + صفة + that'),
              E('It was such a good idea that everyone agreed.', 'كانت فكرة جيدة جداً لدرجة أن الجميع وافقوا.', 'such + a + صفة + اسم + that')
            ])
          ],
          mistakes: [
            M('It is so small mark.', 'It is such a small mark.', 'مع الاسم المفرد نستخدم such a + صفة + اسم.'),
            M('The mark was such small.', 'The mark was so small.', 'إذا لم يأت اسم بعد الوصف نستخدم so.'),
            M('It was so important detail.', 'It was such an important detail.', 'قبل الاسم المفرد: such an + صفة + اسم.'),
            M('She had so much orders.', 'She had so many orders.', 'orders جمع معدود → so many.')
          ],
          dialogues: [
            DLG('مايا وسارة', 'عبر رسائل المتجر عبر الإنترنت.', [
              ['مايا', 'Dear Sara, thank you for your photo. You are right — it was such a small mark that I did not see it.', 'عزيزتي سارة، شكراً على صورتك. أنتِ على حق — كانت علامة صغيرة جداً لدرجة أنني لم أرها.'],
              ['سارة', 'I felt disappointed because the notebook was such a beautiful gift for my friend.', 'شعرت بالإحباط لأن الدفتر كان هدية جميلة جداً لصديقتي.'],
              ['مايا', 'I understand. It was such an important detail for you, and I am sorry.', 'أتفهم ذلك. كان تفصيلاً مهماً جداً بالنسبة لكِ، وأنا آسفة.'],
              ['سارة', 'You sent me a new one so quickly! It is so kind of you.', 'أرسلتِ لي واحداً جديداً بهذه السرعة! إنكِ لطيفة جداً.'],
              ['مايا', 'Our store is still small, but we care about every small mark. I have just made a new rule for my team.', 'متجرنا ما زال صغيراً، لكننا نهتم بكل علامة صغيرة. لقد وضعت للتو قاعدة جديدة لفريقي.'],
              ['سارة', 'It is such a good rule that I will tell all my friends about your store!', 'إنها قاعدة جيدة جداً لدرجة أنني سأخبر كل صديقاتي عن متجرك!']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: It was ____ a small mark that nobody noticed it.', ['so', 'such', 'very', 'too'], 1, 'such + a + صفة + اسم + that.'),
            X.mcq('vocabulary', 'ما معنى «disappointed»؟', ['محبَط / غير راضٍ', 'سعيد', 'غاضب جداً', 'متعب'], 0, 'disappointed = غير راضٍ أو محبَط.'),
            X.fill('grammar', 'أكمل بـ so / such:', 'The mark was ____ small that Maya had not seen it.', 'so', 'صفة بلا اسم → so + صفة + that.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['Soon,', 'Maya', 'had', 'so', 'many', 'orders', 'that', 'she', 'needed', 'help.'], 'so many + جمع + that.'),
            X.translate('ترجم إلى الإنجليزية: «كانت العلامة صغيرة جداً لدرجة أنني لم أرها.»', 'The mark was so small that I did not see it.', 'so + صفة + that + جملة النتيجة.', ['The mark was so small that I did not notice it.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'It was such a small mark that Maya did not see it, but for the customer it was so important that she almost returned the notebook.', ['كانت العلامة صغيرة جداً لدرجة أن مايا لم ترها، لكنها كانت مهمة جداً للزبونة لدرجة أنها كادت تعيد الدفتر', 'كانت العلامة كبيرة جداً فرأتها مايا وأرسلت دفتراً جديداً', 'الزبونة لم تلاحظ العلامة وأعجبتها الهدية', 'مايا كانت تعرف بالعلامة قبل أن ترسل الدفتر'], 0, 'such a small mark = علامة صغيرة جداً، so important that = مهمة جداً لدرجة.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'It was so important detail for the customer.', 'It was such an important detail for the customer.', 'قبل الاسم المفرد: such an + صفة + اسم.'),
            X.writing('اكتب ثلاث جمل عن شيء أثّر فيك مستخدماً so و such.', 12, ['so', 'such'], 'My English class is so interesting that I never look at the clock. We have such a good teacher that everyone asks questions. Yesterday I was so tired that I slept at nine.', 'so + صفة، such + a + صفة + اسم.'),
            X.speaking('انطق الجملة موضحاً النتيجة في that:', 'It was such a small mark that Maya did not see it, but it was so important to the customer that she almost returned the notebook.', 'أبرز such a small mark و so important.')
          ],
          homework: 'اكتب خمس جمل عن تفصيل صغير أحدث فرقاً كبيراً مستخدماً so و such. ثم شاهد القصة الرابعة والثلاثين في A2 عند 52:21:22.'
        }),

        L('الرجل في الزاوية: الفعل + -ing أو to + الفعل', 'The Man in the Corner: Verb + -ing or to + verb', {
          story: { n: 35, t: 190056, titleEn: 'The Man in the Corner', titleAr: 'الرجل في الزاوية', book: 'The Snowball', rule: 'Verb + -ing or to + verb' },
          objectives: [
            'استخدام الأفعال التي يتبعها -ing مثل enjoy / keep / avoid / suggest.',
            'استخدام الأفعال التي يتبعها to + مصدر مثل want / decide / hope / promise / learn.',
            'التمييز بين stop + -ing (توقف عن الفعل) و stop + to + مصدر (توقف لكي يفعل).',
            'مراجعة أنماط الأفعال في جمل عن التعلم والاستثمار والصبر.'
          ],
          sections: [
            S('الفعل + -ing أم الفعل + to + مصدر؟', [
              'أفعال يأتي بعدها الفعل بصيغة -ing: enjoy (يستمتع)، keep (يواصل)، avoid (يتجنب)، finish (ينهي)، suggest (يقترح)، mind (يكترث)، practice (يتدرب): I enjoy reading about businesses. / He kept learning. / They avoid thinking for a long time.',
              'أفعال يأتي بعدها to + المصدر: want (يريد)، decide (يقرر)، hope (يأمل)، plan (يخطط)، promise (يوعد)، learn (يتعلم)، offer (يعرض)، agree (يوافق): I want to understand how they make money. / He promised to read five hundred pages. / She decided to wait.',
              'أفعال تقبل الصيغتين دون تغير في المعنى: like، love، hate، start، begin، continue: He started reading = He started to read.',
              'فرق مهم: stop + -ing = توقف عن الفعل: He stopped reading and looked up. أما stop + to + مصدر = توقف لكي يفعل شيئاً: He stopped to turn a page. وكذلك remember + -ing (يتذكر أنه فعل شيئاً) / remember + to (يتذكر أن يفعل): I remember meeting him. / Remember to call me. ولا نقول: (خطأ) I enjoy to read → I enjoy reading.'
            ]),
            S('قصة قصيرة: الرجل في الزاوية', [
              'Every afternoon, an old man sat in the corner of a small café and read company reports. He did not talk much, and he never offered to give advice. One day, a young waiter named Sami asked him, \"Sir, you always read those papers. What are you looking for?\" The old man smiled. \"I enjoy reading about businesses,\" he said. \"I want to understand how they make money.\" Sami laughed. \"But you never decide to buy anything!\" \"That is true,\" the old man said. \"Most people keep buying and selling. They avoid thinking for a long time. I prefer waiting for the right price.\" He stopped to turn a page. \"When I was young, I promised to read five hundred pages a year. I kept learning, and I never stopped asking questions.\" Sami sat down to listen. \"Can I try?\" he asked. \"Of course,\" the old man said. \"I suggest reading one report every week. You might find that you enjoy it. And remember to be patient.\" Years later, Sami became a successful investor. He still visits the café and sits in the corner — reading, waiting, and learning.',
              'كل بعد ظهر، كان رجل عجوز يجلس في زاوية مقهى صغير ويقرأ تقارير الشركات. لم يكن يتحدث كثيراً، ولم يكن يعرض أبداً تقديم نصيحة. في أحد الأيام، سأله نادل شاب اسمه سامي: «سيدي، أنت تقرأ تلك الأوراق دائماً. عمّ تبحث؟» ابتسم الرجل العجوز. قال: «أستمتع بالقراءة عن الأعمال التجارية. أريد أن أفهم كيف تجني المال». ضحك سامي: «لكنك لا تقرر شراء أي شيء أبداً!» قال العجوز: «هذا صحيح. معظم الناس يواصلون البيع والشراء. يتجنبون التفكير وقتاً طويلاً. أنا أفضل انتظار السعر المناسب». توقف ليقلب صفحة. «عندما كنت شاباً، وعدت أن أقرأ خمسمئة صفحة في السنة. واصلت التعلم، ولم أتوقف عن طرح الأسئلة أبداً». جلس سامي ليستمع. سأل: «هل أستطيع المحاولة؟» قال العجوز: «بالطبع. أقترح قراءة تقرير واحد كل أسبوع. قد تكتشف أنك تستمتع بذلك. وتذكّر أن تكون صبوراً». بعد سنوات، أصبح سامي مستثمراً ناجحاً. ما زال يزور المقهى ويجلس في الزاوية — يقرأ، وينتظر، ويتعلم.',
              'لاحظ: enjoy reading (enjoy + -ing)، want to understand / decide to buy / promised to read / remember to be (to + مصدر)، avoid thinking / kept learning / kept asking / suggest reading (أفعال + -ing)، stopped to turn (stop + to + مصدر = توقف لكي)، never stopped asking (stop + -ing = توقف عن).'
            ])
          ],
          examples: [
            E('I enjoy reading about businesses.', 'أستمتع بالقراءة عن الأعمال التجارية.', 'enjoy + -ing'),
            E('I want to understand how they make money.', 'أريد أن أفهم كيف يجنون المال.', 'want + to + مصدر'),
            E('They avoid thinking for a long time.', 'يتجنبون التفكير وقتاً طويلاً.', 'avoid + -ing'),
            E('I promised to read five hundred pages a year.', 'وعدت أن أقرأ خمسمئة صفحة في السنة.', 'promise + to + مصدر'),
            E('He stopped to turn a page.', 'توقف ليقلب صفحة.', 'stop + to + مصدر = توقف لكي')
          ],
          pron: [
            P('investor', '/ɪnˈvestər/', 'إن-ڤِس-تَر', 'النبر على الثاني'),
            P('business', '/ˈbɪznəs/', 'بِز-نِس', 'النبر على الأول'),
            P('prefer', '/prɪˈfɜːr/', 'پرِ-فِر', 'النبر على الثاني'),
            P('patient', '/ˈpeɪʃnt/', 'پَي-شِنت', 'النبر على الأول'),
            P('successful', '/səkˈsesfl/', 'سَك-سِس-فُل', 'النبر على الثاني')
          ],
          vocab: [
            V('investor', 'مستثمر', 'اسم', '/ɪnˈvestər/', 'Years later, Sami became a successful investor.', 'بعد سنوات، أصبح سامي مستثمراً ناجحاً.'),
            V('report', 'تقرير', 'اسم', '/rɪˈpɔːrt/', 'He read company reports in the café every afternoon.', 'كان يقرأ تقارير الشركات في المقهى كل بعد ظهر.'),
            V('business', 'عمل تجاري / شركة', 'اسم', '/ˈbɪznəs/', 'I enjoy reading about businesses.', 'أستمتع بالقراءة عن الأعمال التجارية.'),
            V('corner', 'ركن / زاوية', 'اسم', '/ˈkɔːrnər/', 'The old man sat in the corner of the café.', 'كان الرجل العجوز يجلس في زاوية المقهى.'),
            V('market', 'سوق', 'اسم', '/ˈmɑːrkɪt/', 'He watched the market carefully every day.', 'كان يراقب السوق بتمعن كل يوم.'),
            V('price', 'سعر', 'اسم', '/praɪs/', 'I prefer waiting for the right price.', 'أفضل انتظار السعر المناسب.'),
            V('patient', 'صبور', 'صفة', '/ˈpeɪʃnt/', 'Remember to be patient.', 'تذكّر أن تكون صبوراً.'),
            V('advice', 'نصيحة', 'اسم', '/ədˈvaɪs/', 'He never offered to give advice.', 'لم يكن يعرض أبداً تقديم نصيحة.')
          ],
          grammar: [
            G('الفعل + -ing أو to + الفعل', 'Verb + -ing or to + verb', [
              'enjoy / keep / avoid / finish / suggest / mind / practice + -ing: I enjoy reading. He kept learning. They avoid thinking. I suggest reading one report.',
              'want / decide / hope / plan / promise / learn / offer / agree + to + مصدر: I want to understand. She decided to wait. He promised to read every day.',
              'like / love / hate / start / begin / continue تقبل الصيغتين: He started reading = He started to read. لكن stop + -ing = توقف عن الفعل: He stopped asking questions. / stop + to + مصدر = توقف لكي يفعل: He stopped to turn a page.'
            ], [
              E('She enjoys reading company reports.', 'تستمتع بقراءة تقارير الشركات.', 'enjoy + -ing'),
              E('He decided to wait for the right price.', 'قرر انتظار السعر المناسب.', 'decide + to + مصدر')
            ])
          ],
          mistakes: [
            M('I enjoy to read about businesses.', 'I enjoy reading about businesses.', 'enjoy + -ing.'),
            M('He decided buying nothing.', 'He decided to buy nothing.', 'decide + to + مصدر.'),
            M('They avoid to think for a long time.', 'They avoid thinking for a long time.', 'avoid + -ing.'),
            M('I suggest to read one report every week.', 'I suggest reading one report every week.', 'suggest + -ing.')
          ],
          dialogues: [
            DLG('سامي والرجل العجوز', 'في زاوية المقهى الصغير.', [
              ['سامي', 'Sir, why do you come here every afternoon?', 'سيدي، لماذا تأتي إلى هنا كل بعد ظهر؟'],
              ['العجوز', 'I enjoy reading about businesses, and I want to understand how they make money.', 'أستمتع بالقراءة عن الأعمال، وأريد أن أفهم كيف تجني المال.'],
              ['سامي', 'But you never decide to buy anything!', 'لكنك لا تقرر شراء أي شيء أبداً!'],
              ['العجوز', 'Most people keep buying and selling. They avoid thinking for a long time. I prefer waiting for the right price.', 'معظم الناس يواصلون البيع والشراء. يتجنبون التفكير وقتاً طويلاً. أنا أفضل انتظار السعر المناسب.'],
              ['سامي', 'What do you suggest for a beginner like me?', 'بماذا تنصح مبتدئاً مثلي؟'],
              ['العجوز', 'I suggest reading one report every week, and remember to be patient. You might find that you enjoy it.', 'أقترح قراءة تقرير واحد كل أسبوع، وتذكّر أن تكون صبوراً. قد تكتشف أنك تستمتع بذلك.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: He enjoys ____ about businesses in the corner.', ['read', 'reading', 'to read', 'reads'], 1, 'enjoy + -ing.'),
            X.mcq('vocabulary', 'ما معنى «patient»؟', ['صبور', 'غني', 'مستعجل', 'خبير'], 0, 'patient = صبور يتحمل الانتظار.'),
            X.fill('grammar', 'أكمل بالصيغة الصحيحة من الفعل (read):', 'I suggest ____ one report every week.', 'reading', 'suggest + -ing.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['I', 'promised', 'to', 'read', 'five', 'hundred', 'pages', 'a', 'year.'], 'promise + to + مصدر.'),
            X.translate('ترجم إلى الإنجليزية: «أريد أن أفهم كيف تجني هذه الشركات المال.»', 'I want to understand how these companies make money.', 'want + to + مصدر.', ['I want to understand how these businesses make money.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'The old man enjoyed reading company reports, and he never stopped asking questions.', ['كان الرجل العجوز يستمتع بقراءة تقارير الشركات ولم يتوقف أبداً عن طرح الأسئلة', 'توقف الرجل العجوز عن قراءة التقارير وبدأ بطرح الأسئلة فقط', 'كان الرجل العجوز يكتب تقارير الشركات كل أسبوع', 'قرر الرجل العجوز شراء الشركة التي كان يقرأ عنها'], 0, 'enjoyed reading = استمتع بالقراءة، never stopped asking = لم يتوقف عن السؤال.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'I enjoy to read about businesses.', 'I enjoy reading about businesses.', 'enjoy + -ing.'),
            X.writing('اكتب ثلاث جمل عن تعلمك الإنجليزية: ماذا تستمتع بفعله، وماذا تريد أن تفعل، وماذا قررت أن تفعل.', 12, ['enjoy', 'want'], 'I enjoy reading short stories in English, and I want to learn more words. I decided to read ten minutes every night, and I keep practicing my pronunciation.', 'enjoy + -ing، want/decide + to + مصدر.'),
            X.speaking('انطق الجملة موضحاً الفرق بين الصيغتين:', 'I enjoy reading about businesses, and I want to understand how they make money.', 'أبرز reading بعد enjoy، و to understand بعد want.')
          ],
          homework: 'اكتب خمس جمل عن تعلمك الإنجليزية: ماذا تستمتع بفعله، وماذا تريد أن تفعله، وماذا قررت أن تفعله؟ ثم شاهد القصة الخامسة والثلاثين في A2 عند 52:47:36.'
        })
      ]
    }
  ]
};
