'use strict';
/* المستوى A1 — المبتدئ — بناء الأساس: To Be، الأدوات والجمع، المضارع البسيط، الملكية، الحياة اليومية */
const { S, E, V, P, G, M, DLG, L, X } = require('../helpers');

module.exports = {
  code: 'A1', ar: 'مستوى التأسيس', en: 'Beginner', color: '#059669', order: 2,
  desc: 'بناء أساس متين: فعل الكينونة To Be، أدوات التعريف والجمع، المضارع البسيط، الملكية والصفات، ثم الحياة اليومية والعائلة في مواقف حقيقية.',
  tracks: [
    /* ================= a1-t1: فعل الكينونة ================= */
    {
      id: 'a1-t1', slug: 'to-be', icon: 'book', color: '#059669',
      ar: 'فعل الكينونة To Be', en: 'The Verb To Be',
      desc: 'إتقان am/is/are في الإثبات والنفي والسؤال مع الضمائر والاختصارات.',
      lessons: [
        L('To Be: الإثبات مع الضمائر', 'To Be: Affirmative with Subject Pronouns', {
          objectives: [
            'تصريف فعل الكينونة am / is / are تصريفاً صحيحاً مع ضمائر الفاعل السبعة.',
            'بناء جمل إثباتية للتعبير عن الهوية والوظيفة والجنسية والمكان.',
            'استخدام الاختصارات I\'m و he\'s و she\'s و they\'re في الكلام اليومي.',
            'التعبير عن العمر بـ I am ... years old دون استخدام have.'
          ],
          sections: [
            S('فعل الكينونة: الفعل الذي يربط الفاعل بوصفه', [
              'فعل الكينونة (To Be) هو أهم فعل في الإنجليزية ومعناه «يكون». وهو الفعل الوحيد الذي يتغيّر مع كل ضمير تقريباً: I am، you are، he is، she is، it is، we are، they are. لاحظ أن are تأتي مع you و we و they، و is مع he و she و it، و am مع I وحدها.',
              'لا يُترجم فعل الكينونة في العربية دائماً بكلمة «يكون»، فجملة «أنا طالب» تصبح I am a student، وكأننا نقول «أنا أكون طالباً». لهذا ينساه كثير من المتعلمين، خاصة مع الصفات: She is tired وليس She tired.',
              'نستخدم To Be للتعبير عن الهوية (I am Sara)، والوظيفة (He is a doctor)، والجنسية أو الأصل (We are from Egypt)، والمكان (They are at home)، والعمر (She is twenty years old)، والشعور أو الحالة (I am happy). وتُستخدم الاختصارات كثيراً في الكلام: I\'m، you\'re، he\'s، she\'s، it\'s، we\'re، they\'re.'
            ]),
            S('قصة قصيرة: زميل جديد في الصف', [
              'It is Monday morning. A new student is in the classroom. His name is Omar. He is from Jordan. He is a student, and I am his new friend.',
              'إنه صباح يوم الاثنين. يوجد طالب جديد في الصف. اسمه عمر. هو من الأردن. هو طالب، وأنا صديقه الجديد.',
              'لاحظ: كل جمل القصة استخدمت فعل الكينونة (is / am) لأنها تصف هوية أو مكاناً أو حالة، وليس عملاً يقوم به الفاعل.'
            ])
          ],
          examples: [
            E('I am a student at this school.', 'أنا طالب في هذه المدرسة.', 'I مع am دائماً'),
            E('My father is an engineer.', 'أبي مهندس.', 'He / She / It مع is'),
            E('We are from Egypt.', 'نحن من مصر.', 'We / You / They مع are'),
            E('She\'s a teacher, and he\'s a doctor.', 'هي معلمة، وهو طبيب.', 'الاختصار في الكلام اليومي'),
            E('They are ready now.', 'هم مستعدون الآن.', 'صفة بعد فعل الكينونة')
          ],
          pron: [
            P('am', '/æm/', 'أَم', 'قصيرة ومختلَسة، وتصبح /əm/ في الكلام السريع'),
            P('is', '/ɪz/', 'إز', 'لا تُنطق «إيس»؛ صوت /z/ مجهور في النهاية'),
            P('are', '/ɑːr/', 'آر', 'حركة طويلة ثم r خفيفة في النطق الأمريكي'),
            P('student', '/ˈstuːdənt/', 'ستو-دِنت', 'النبر على المقطع الأول والآخرة مختلَسة'),
            P('friend', '/frend/', 'فرِند', 'حرف i لا يُنطق؛ الكلمة مقطع واحد')
          ],
          vocab: [
            V('teacher', 'معلم / معلمة', 'اسم', '/ˈtiːtʃər/', 'My English teacher is very kind.', 'معلم الإنجليزية لطيف جداً.'),
            V('student', 'طالب / طالبة', 'اسم', '/ˈstuːdənt/', 'I am a student at a language school.', 'أنا طالب في مدرسة لغات.'),
            V('doctor', 'طبيب / طبيبة', 'اسم', '/ˈdɑːktər/', 'Her mother is a doctor.', 'أمها طبيبة.'),
            V('engineer', 'مهندس / مهندسة', 'اسم', '/ˌendʒɪˈnɪr/', 'My brother is an engineer.', 'أخي مهندس.'),
            V('friend', 'صديق', 'اسم', '/frend/', 'Sami is my best friend.', 'سامي أفضل صديق لي.'),
            V('country', 'بلد', 'اسم', '/ˈkʌntri/', 'Jordan is a beautiful country.', 'الأردن بلد جميل.'),
            V('city', 'مدينة', 'اسم', '/ˈsɪti/', 'Cairo is a big city.', 'القاهرة مدينة كبيرة.'),
            V('ready', 'مستعد / جاهز', 'صفة', '/ˈredi/', 'We are ready for the lesson.', 'نحن مستعدون للدرس.')
          ],
          grammar: [
            G('جدول تصريف فعل الكينونة', 'The Verb Be: am / is / are', [
              'I am — أنا. You are — أنت / أنتم. He is — هو. She is — هي. It is — هو / هي لغير العاقل. We are — نحن. They are — هم.',
              'التركيب الثابت للجملة الاسمية: الفاعل + فعل الكينونة + المكمّل (اسم أو صفة أو مكان). مثال: The book (فاعل) is (فعل) new (صفة). ولا نضيف فعلاً آخر مثل have أو do في هذه الجمل.',
              'الاختصارات: I am ← I\'m، you are ← you\'re، he is ← he\'s، she is ← she\'s، it is ← it\'s، we are ← we\'re، they are ← they\'re. الاختصار مسموح في الكلام والكتابة غير الرسمية، ويُفضَّل عدم استخدامه في الكتابة الرسمية.'
            ], [
              E('I am at home.', 'أنا في البيت.', 'مكان'),
              E('It is a small city.', 'إنها مدينة صغيرة.', 'وصف'),
              E('You are a good teacher.', 'أنت معلم جيد.', 'You مع are')
            ])
          ],
          mistakes: [
            M('I is a student.', 'I am a student.', 'الضمير I يأخذ am فقط، وليس is.'),
            M('He are my friend.', 'He is my friend.', 'He مفرد غائب، فيأخذ is وليس are.'),
            M('I have twenty years old.', 'I am twenty years old.', 'العمر يُعبَّر عنه بفعل الكينونة في الإنجليزية، ولا نستخدم have.')
          ],
          dialogues: [
            DLG('أول يوم في مدرسة اللغات', 'طالب جديد يصل إلى الصف ويتعرّف على زميله.', [
              ['عمر', 'Hi! Are you a new student here?', 'مرحباً! هل أنت طالب جديد هنا؟'],
              ['سارة', 'Yes, I am. My name is Sara.', 'نعم. اسمي سارة.'],
              ['عمر', 'Nice to meet you, Sara. I\'m Omar. I\'m from Jordan.', 'تشرفنا يا سارة. أنا عمر. أنا من الأردن.'],
              ['سارة', 'Welcome, Omar! We are in the same class.', 'أهلاً يا عمر! نحن في الصف نفسه.'],
              ['عمر', 'Great! Is the teacher here?', 'رائع! هل المعلمة هنا؟'],
              ['سارة', 'Yes, she is. She is in the office now.', 'نعم. هي في المكتب الآن.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: My brother ____ a doctor.', ['am', 'is', 'are', 'be'], 1, 'My brother مفرد غائب (يساوي He)، فيأخذ is.'),
            X.mcq('vocabulary', 'أي كلمة تعني «بلد»؟', ['city', 'country', 'friend', 'teacher'], 1, 'country = بلد، أما city = مدينة.'),
            X.fill('grammar', 'أكمل بفعل الكينونة الصحيح:', 'They ____ from Egypt.', 'are', 'They ضمير جمع، ويأخذ are دائماً.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['My', 'sister', 'is', 'a', 'teacher.'], 'الترتيب: فاعل + is + أداة تنكير + اسم المهنة.'),
            X.translate('ترجم إلى الإنجليزية: «أنا طالب، وهو مهندس.»', 'I am a student and he is an engineer.', 'نستخدم am مع I و is مع he، وأداة a قبل اسم المهنة.', ['I\'m a student and he\'s an engineer.']),
            X.listen('استمع وحدد الضمير الذي بدأت به الجملة:', 'They are from Canada.', ['We', 'They', 'You', 'She'], 1, 'الضمير المسموع هو They، والدليل على ذلك الفعل are.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'She are my friend.', 'She is my friend.', 'She مفرد غائب فيأخذ is وليس are.'),
            X.writing('اكتب جملتين بالإنجليزية: عرّف بنفسك، ثم اذكر وظيفة أحد أفراد أسرتك.', 9, ['am', 'is', 'student'], 'I am a student at a language school. My mother is a doctor.', 'استخدمنا am مع I و is مع my mother، وأداة a قبل اسم المهنة.'),
            X.speaking('انطق الجملة بوضوح مع تشديد فعل الكينونة:', 'She is a teacher, and they are students.', 'تدرّب على نطق is /ɪz/ و are /ɑːr/ بوضوح، مع نبر طبيعي على الكلمات المهمة.')
          ],
          homework: 'اكتب خمس جمل عن نفسك وعن أسرتك مستخدماً am / is / are، وجملة واحدة على الأقل لكل ضمير. قبل الدرس التالي: احفظ الاختصارات I\'m و he\'s و they\'re.'
        }),

        L('To Be: النفي والسؤال والاختصارات', 'To Be: Negatives, Questions & Short Answers', {
          objectives: [
            'تكوين جمل منفية بفعل الكينونة باستخدام not والاختصارين isn\'t / aren\'t.',
            'طرح أسئلة نعم / لا بقلب الفاعل والفعل، والإجابة المختصرة الصحيحة.',
            'طرح أسئلة Wh باستخدام Where / What / Who / How old / Why.',
            'التمييز بين "Yes, I am" و "Yes, I\'m" في الإجابة المختصرة.'
          ],
          sections: [
            S('النفي والسؤال: حركة واحدة تغيّر كل شيء', [
              'للنفي نضع not بعد فعل الكينونة مباشرة: He is not a doctor، They are not ready، I am not tired. وفي الكلام نختصر: is not ← isn\'t، are not ← aren\'t، am not ← I\'m not (ولا يوجد اختصار مقبول لـ am not على صورة amn\'t).',
              'وللسؤال نقلب الفاعل والفعل: Are you tired? Is she your teacher? Am I late? والإجابة المختصرة تعيد الضمير مع الفعل نفسه: Yes, I am. / No, I\'m not. / Yes, she is. / No, she isn\'t. ولا نستخدم الاختصار في الإجابة المثبتة: نقول Yes, I am وليس Yes, I\'m.',
              'أسئلة Wh تبدأ بأداة السؤال ثم فعل الكينونة ثم الفاعل: Where are you from? What is your name? Who is that man? How old is your brother? Why are you late? لاحظ الترتيب: أداة السؤال + الفعل + الفاعل.'
            ]),
            S('قصة قصيرة: هل أنت جديدة هنا؟', [
              'It is eight thirty in the morning. A girl is at the school reception. "Are you new here?" asks the man. "Yes, I am," she says. "I am not late, right?" "No, you aren\'t. The class starts at nine."',
              'إنها الثامنة والنصف صباحاً. توجد فتاة عند استقبال المدرسة. يسأل الرجل: «هل أنت جديدة هنا؟» فتقول: «نعم». ثم تسأل: «أنا لست متأخرة، صحيح؟» فيجيب: «لا، لست متأخرة. الحصة تبدأ في التاسعة.»',
              'لاحظ: السؤال بدأ بـ Are ثم الفاعل you، والإجابة المختصرة كانت Yes, I am دون اختصار، والنفي استخدم aren\'t.'
            ])
          ],
          examples: [
            E('He isn\'t at home now.', 'هو ليس في البيت الآن.', 'is not ← isn\'t'),
            E('We aren\'t ready for the test.', 'نحن لسنا مستعدين للاختبار.', 'are not ← aren\'t'),
            E('Are you hungry? — Yes, I am.', 'هل أنت جائع؟ — نعم.', 'إجابة مختصرة مثبتة بلا اختصار'),
            E('Where is your office?', 'أين مكتبك؟', 'أداة سؤال + is + فاعل'),
            E('How old are your children?', 'كم عمر أطفالك؟', 'السؤال عن العمر بـ How old')
          ],
          pron: [
            P('isn\'t', '/ˈɪzənt/', 'إزِنت', 'النبر على المقطع الأول، و t واضحة في النهاية'),
            P('aren\'t', '/ɑːrnt/', 'آرنت', 'مقطع واحد تقريباً مع r واضحة'),
            P('tired', '/ˈtaɪərd/', 'تايَرْد', 'حركة مزدوجة /aɪ/ ثم schwa'),
            P('busy', '/ˈbɪzi/', 'بِزي', 'الـ u تُنطق /ɪ/ وليس /juː/'),
            P('hungry', '/ˈhʌŋɡri/', 'هَنغري', 'النبر على المقطع الأول')
          ],
          vocab: [
            V('tired', 'متعب', 'صفة', '/ˈtaɪərd/', 'I am tired after work.', 'أنا متعب بعد العمل.'),
            V('busy', 'مشغول', 'صفة', '/ˈbɪzi/', 'She is busy this morning.', 'هي مشغولة هذا الصباح.'),
            V('hungry', 'جائع', 'صفة', '/ˈhʌŋɡri/', 'Are you hungry? — Yes, I am.', 'هل أنت جائع؟ — نعم.'),
            V('sure', 'متأكد', 'صفة', '/ʃʊr/', 'Are you sure about the time?', 'هل أنت متأكد من الوقت؟'),
            V('late', 'متأخر', 'صفة', '/leɪt/', 'Sorry, I am late.', 'آسف، أنا متأخر.'),
            V('right', 'صحيح / محق', 'صفة', '/raɪt/', 'You are right. The class is at nine.', 'أنت محق. الحصة في التاسعة.'),
            V('wrong', 'خطأ / مخطئ', 'صفة', '/rɔːŋ/', 'This answer is wrong.', 'هذه الإجابة خطأ.'),
            V('home', 'البيت', 'اسم', '/hoʊm/', 'Is your father at home?', 'هل أبوك في البيت؟')
          ],
          grammar: [
            G('النفي والسؤال والإجابات المختصرة', 'Negatives, Questions & Short Answers', [
              'النفي: الفاعل + be + not + المكمّل: He is not busy. / They are not here. والاختصارات: isn\'t، aren\'t، I\'m not.',
              'السؤال: be + الفاعل + المكمّل؟ Is he busy? / Are they here? والإجابة المختصرة تعيد الضمير والفعل: Yes, he is. / No, he isn\'t.',
              'أسئلة Wh: أداة الاستفهام + be + الفاعل؟ Where is he? / Why are they late? ونستخدم How old للسؤال عن العمر و Who للسؤال عن الشخص.'
            ], [
              E('Is she your sister? — No, she isn\'t.', 'هل هي أختك؟ — لا، ليست كذلك.', 'سؤال وإجابة مختصرة'),
              E('Why are you late?', 'لماذا أنت متأخر؟', 'Why + are + you'),
              E('They aren\'t at the office today.', 'هم ليسوا في المكتب اليوم.', 'نفي مع are')
            ])
          ],
          mistakes: [
            M('He not is a doctor.', 'He is not a doctor.', 'not تأتي بعد فعل الكينونة لا قبله.'),
            M('Where you are from?', 'Where are you from?', 'في السؤال يتقدّم الفعل على الفاعل بعد أداة الاستفهام.'),
            M('Yes, I\'m.', 'Yes, I am.', 'الإجابة المثبتة المختصرة لا تُختصر: Yes, I am.')
          ],
          dialogues: [
            DLG('في استقبال المدرسة', 'طالب يسأل موظف الاستقبال عن صفه ومعلمه.', [
              ['الطالب', 'Good morning. Is this the English school?', 'صباح الخير. هل هذه مدرسة الإنجليزية؟'],
              ['الموظف', 'Yes, it is. Are you a new student?', 'نعم. هل أنت طالب جديد؟'],
              ['الطالب', 'Yes, I am. My name is Karim.', 'نعم. اسمي كريم.'],
              ['الموظف', 'Are you in Class A?', 'هل أنت في الصف A؟'],
              ['الطالب', 'No, I\'m not. I\'m in Class B. Where is it?', 'لا. أنا في الصف B. أين هو؟'],
              ['الموظف', 'It\'s on the first floor. Your teacher is Mr. Ali.', 'إنه في الطابق الأول. معلمك هو السيد علي.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: ____ she your teacher?', ['Am', 'Is', 'Are', 'Be'], 1, 'she مفرد غائب، فالسؤال يبدأ بـ Is.'),
            X.mcq('vocabulary', 'ما معنى الجملة "I am busy"؟', ['أنا متعب', 'أنا مشغول', 'أنا جائع', 'أنا متأخر'], 1, 'busy = مشغول، و tired = متعب، و hungry = جائع.'),
            X.fill('grammar', 'أكمل بفعل الكينونة المناسب:', 'They ____ not ready.', 'are', 'They يأخذ are، فالنفي يكون are not / aren\'t.'),
            X.order('رتّب الكلمات لتكوين سؤال صحيح:', ['Where', 'is', 'your', 'English', 'teacher?'], 'الترتيب: أداة استفهام + is + فاعل، لأن teacher مفرد.'),
            X.translate('ترجم إلى الإنجليزية: «هل أنت متعب؟ لا، لست متعباً.»', 'Are you tired? No, I am not tired.', 'السؤال يبدأ بـ Are، والإجابة المنفية هي No, I am not، ويمكن اختصارها إلى No, I\'m not.', ['Are you tired? No, I\'m not tired.', 'Are you tired? No, I\'m not.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'She isn\'t busy today.', ['هي مشغولة اليوم', 'هي غير مشغولة اليوم', 'هي متعبة اليوم', 'هي في البيت اليوم'], 1, 'isn\'t = is not، أي نفي صفة busy.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'Where you are from?', 'Where are you from?', 'بعد أداة الاستفهام يتقدّم الفعل are على الفاعل you.'),
            X.writing('اكتب جملتين أو ثلاثاً: اسأل صديقك إن كان متعباً، ثم أجب بالنفي.', 10, ['are', 'not', 'tired'], 'Are you tired? No, I am not tired. I am fine.', 'استخدمنا Are في السؤال و not في النفي مع الضمير I.'),
            X.speaking('اسأل السؤال التالي بنبرة صاعدة في آخره:', 'Are you busy now?', 'الأسئلة التي تُجاب بنعم / لا تنتهي بنبرة صاعدة خفيفة.')
          ],
          homework: 'اكتب أربعة أسئلة بفعل الكينونة (سؤالان بنعم / لا وسؤالان بـ Wh) وأجب عنها بجمل كاملة. قبل الدرس التالي: راجع a / an / the.'
        })
      ]
    },

    /* ================= a1-t2: الأسماء والأدوات والجمع ================= */
    {
      id: 'a1-t2', slug: 'nouns-articles-plurals', icon: 'layers', color: '#047857',
      ar: 'الأسماء والأدوات والجمع', en: 'Nouns, Articles & Plurals',
      desc: 'a/an/the، صيغ الجمع المنتظمة والشاذة، و there is / there are للوصف.',
      lessons: [
        L('أدوات التنكير والتعريف: a / an / the', 'Articles: a, an, the', {
          objectives: [
            'اختيار a أو an حسب الصوت الأول للكلمة لا حسب الحرف المكتوب.',
            'استخدام the للإشارة إلى شيء معروف أو مذكور سابقاً أو وحيد.',
            'معرفة مواضع حذف الأداة مع الجمع العام والوجبات والمواصلات.',
            'تصحيح الأخطاء الشائعة مثل a apple و an university و I am student.'
          ],
          sections: [
            S('أداة واحدة تصنع فرقاً', [
              'a / an تعني «واحد غير محدد» وتُستخدم مع الاسم المفرد المعدود فقط: a book، an apple. والاختيار يعتمد على الصوت الأول: إذا بدأ بصوت ساكن نستخدم a (a book، a university لأن university تبدأ بصوت /j/)، وإذا بدأ بصوت حركة نستخدم an (an apple، an hour لأن h صامتة).',
              'the تعني «ذلك المعروف» وتُستخدم عندما يعرف السامع أي شيء نتحدث عنه: لأنه ذُكر سابقاً (I have a pen. The pen is new.)، أو لأنه وحيد (the sun)، أو لأن السياق يحدده (the teacher in our class).',
              'ولا نستخدم أداة مع الجمع العام (Books are useful)، ولا مع الأسماء غير المعدودة (Water is important)، ولا في تراكيب مثل go to school و have breakfast و by bus. أما مع المهن فلا بد من a/an: She is a doctor.'
            ]),
            S('قصة قصيرة: كتاب على الطاولة', [
              'There is a book on the table. The book is new. It is an English book. Anna is a teacher, and she has a pen. The pen is on the book.',
              'يوجد كتاب على الطاولة. الكتاب جديد. إنه كتاب إنجليزي. آنا معلمة، ولديها قلم. القلم على الكتاب.',
              'لاحظ: استخدمنا a في أول ذكر للكتاب والقلم، ثم the في الذكر الثاني لأنهما أصبحا معروفين للسامع.'
            ])
          ],
          examples: [
            E('I have a pen and an eraser.', 'لدي قلم وممحاة.', 'a مع الساكن و an مع الحركة'),
            E('She is an engineer.', 'هي مهندسة.', 'اسم المهنة يحتاج أداة'),
            E('The book on the table is mine.', 'الكتاب الذي على الطاولة لي.', 'the لشيء محدد'),
            E('We go to school by bus.', 'نذهب إلى المدرسة بالباص.', 'بدون أداة مع school و bus'),
            E('An hour is sixty minutes.', 'الساعة ستون دقيقة.', 'an لأن h صامتة')
          ],
          pron: [
            P('apple', '/ˈæpəl/', 'أَبِل', 'تبدأ بصوت حركة /æ/ فتحتاج an'),
            P('hour', '/aʊər/', 'آوَر', 'h صامتة تماماً، فتبدأ بصوت حركة'),
            P('university', '/ˌjuːnɪˈvɜːrsəti/', 'يونِ-ڤير-سِتي', 'تبدأ بصوت /j/ الساكن فتحتاج a'),
            P('umbrella', '/ʌmˈbrelə/', 'أم-برِلَه', 'تبدأ بصوت حركة /ʌ/ فتحتاج an')
          ],
          vocab: [
            V('book', 'كتاب', 'اسم', '/bʊk/', 'This book is very useful.', 'هذا الكتاب مفيد جداً.'),
            V('pen', 'قلم', 'اسم', '/pen/', 'I need a pen, please.', 'أحتاج قلماً من فضلك.'),
            V('apple', 'تفاحة', 'اسم', '/ˈæpəl/', 'She eats an apple every day.', 'تأكل تفاحة كل يوم.'),
            V('table', 'طاولة', 'اسم', '/ˈteɪbəl/', 'The keys are on the table.', 'المفاتيح على الطاولة.'),
            V('office', 'مكتب', 'اسم', '/ˈɔːfɪs/', 'His office is on the second floor.', 'مكتبه في الطابق الثاني.'),
            V('hour', 'ساعة (مدة)', 'اسم', '/aʊər/', 'The lesson is one hour.', 'الدرس ساعة واحدة.'),
            V('school', 'مدرسة', 'اسم', '/skuːl/', 'The children go to school at seven.', 'الأطفال يذهبون إلى المدرسة في السابعة.'),
            V('doctor', 'طبيب / طبيبة', 'اسم', '/ˈdɑːktər/', 'She is a doctor in a big hospital.', 'هي طبيبة في مستشفى كبير.')
          ],
          grammar: [
            G('a / an / the وحالات حذف الأداة', 'Articles: a, an, the & Zero Article', [
              'a / an أداة تنكير مع المفرد المعدود فقط، ومعناها «واحد غير معيّن». الاختيار بالصوت: a + صوت ساكن، an + صوت حركة.',
              'the أداة تعريف للشيء المعروف لدى السامع: مذكور سابقاً، أو وحيد، أو محدد بالسياق. وتُستخدم مع المفرد والجمع وغير المعدود.',
              'لا نستخدم أداة مع الجمع العام (Cats are friendly)، ولا مع غير المعدود العام (Milk is good for you)، ولا في تعبيرات ثابتة مثل at home و go to bed و by car و have lunch.'
            ], [
              E('a university / an hour', 'جامعة / ساعة', 'العبرة بالصوت لا بالحرف'),
              E('The water in this bottle is cold.', 'الماء في هذه الزجاجة بارد.', 'the للتحديد'),
              E('She has breakfast at seven.', 'تتناول الفطور في السابعة.', 'بدون أداة مع الوجبات')
            ])
          ],
          mistakes: [
            M('a apple', 'an apple', 'apple تبدأ بصوت حركة /æ/، فنستخدم an.'),
            M('an university', 'a university', 'university تبدأ بصوت /j/ وهو ساكن، فنستخدم a.'),
            M('I am student.', 'I am a student.', 'أسماء المهن والصفات الدراسية تحتاج a/an في المفرد.')
          ],
          dialogues: [
            DLG('في مكتب المعلم', 'طالبة تبحث عن كتابها وتتحدث مع معلمها.', [
              ['الطالبة', 'Excuse me, is this your office?', 'عفواً، هل هذا مكتبك؟'],
              ['المعلم', 'Yes, it is. Come in, please.', 'نعم. تفضلي بالدخول.'],
              ['الطالبة', 'I need a book. It is an English dictionary.', 'أحتاج كتاباً. إنه قاموس إنجليزي.'],
              ['المعلم', 'Is it the blue book on the table?', 'هل هو الكتاب الأزرق على الطاولة؟'],
              ['الطالبة', 'Yes! The book is mine. Thank you.', 'نعم! الكتاب لي. شكراً لك.'],
              ['المعلم', 'You\'re welcome. It is an old book, but very useful.', 'عفواً. إنه كتاب قديم لكنه مفيد جداً.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'اختر الأداة الصحيحة: I need ____ umbrella.', ['a', 'an', 'the', '—'], 1, 'umbrella تبدأ بصوت حركة /ʌ/ فنستخدم an.'),
            X.mcq('vocabulary', 'أي كلمة تعني «مكتب» (مكان العمل)؟', ['table', 'office', 'hour', 'apple'], 1, 'office = مكتب، أما table = طاولة.'),
            X.fill('grammar', 'أكمل بالأداة الصحيحة:', 'She is ____ engineer.', 'an', 'engineer تبدأ بصوت حركة /e/، فنستخدم an.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['The', 'book', 'on', 'the', 'table', 'is', 'new.'], 'الترتيب: الفاعل مع وصفه (The book on the table) ثم is ثم الصفة new.'),
            X.translate('ترجم إلى الإنجليزية: «هو طبيب، وأنا مهندس.»', 'He is a doctor and I am an engineer.', 'نضع a قبل doctor و an قبل engineer لأن كليهما مهنة مفردة.', ['He\'s a doctor and I\'m an engineer.']),
            X.listen('استمع وحدد الأداة التي سمعتها قبل كلمة old:', 'It is an old book.', ['a', 'an', 'the', 'بدون أداة'], 1, 'old تبدأ بصوت حركة، فالأداة المسموعة هي an.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'I have a apple in my bag.', 'I have an apple in my bag.', 'apple تبدأ بصوت حركة، فتأخذ an وليس a.'),
            X.writing('اكتب جملتين أو ثلاثاً عن أشياء في حقيبتك مستخدماً a و an.', 9, ['have', 'a', 'an'], 'I have a pen and an apple in my bag. I have a book too.', 'استخدمنا a قبل pen و an قبل apple حسب الصوت الأول.'),
            X.speaking('انطق العبارات التالية مع ربط an بالكلمة التي بعدها:', 'an apple, an hour, a university, a book', 'لا تتوقف بعد an؛ اربطها بالكلمة التالية وكأنهما كلمة واحدة.')
          ],
          homework: 'اكتب قائمة بعشرة أشياء في غرفتك مع الأداة الصحيحة (a / an) لكل منها. قبل الدرس التالي: راجع صيغ الجمع.'
        }),

        L('الجمع و there is / there are', 'Plurals & There is / There are', {
          objectives: [
            'تكوين جمع الأسماء المنتظمة بإضافة -s / -es / -ies / -ves.',
            'حفظ الجموع الشاذة man / men و woman / women و child / children و foot / feet.',
            'استخدام there is مع المفرد و there are مع الجمع في الإثبات والنفي.',
            'طرح أسئلة Is there...? و How many ... are there? والإجابة عنها.'
          ],
          sections: [
            S('من واحد إلى كثير', [
              'القاعدة العامة: نضيف -s إلى معظم الأسماء (book ← books). وإذا انتهى الاسم بـ s أو sh أو ch أو x أو o نضيف -es (box ← boxes، watch ← watches، potato ← potatoes). وإذا انتهى بحرف ساكن + y نحوّل y إلى i ونضيف -es (city ← cities)، أما حركة + y فتبقى (boy ← boys). والأسماء المنتهية بـ f / fe تتحول غالباً إلى -ves (knife ← knives، shelf ← shelves).',
              'وهناك جموع شاذة تُحفظ حفظاً: man ← men، woman ← women، child ← children، foot ← feet، tooth ← teeth، person ← people، mouse ← mice. لاحظ أن جمع child هو children وليس childs.',
              'لوصف وجود شيء نستخدم There is + مفرد (There is a book on the desk) و There are + جمع (There are two books). والنفي: There isn\'t / There aren\'t. والسؤال: Is there...? / Are there...? وللسؤال عن العدد: How many books are there?'
            ]),
            S('قصة قصيرة: غرفتي الجديدة', [
              'This is my new room. There is a bed and a desk in it. There are two chairs near the window. There aren\'t any pictures on the wall. My books are on the shelf.',
              'هذه غرفتي الجديدة. يوجد سرير ومكتب فيها. يوجد كرسيان قرب النافذة. لا توجد أي صور على الحائط. كتبي على الرف.',
              'لاحظ: استخدمنا There is مع bed (مفرد) و There are مع chairs و pictures (جمع)، والنفي كان There aren\'t.'
            ])
          ],
          examples: [
            E('There is a chair in the room.', 'يوجد كرسي في الغرفة.', 'there is + مفرد'),
            E('There are three children in the garden.', 'يوجد ثلاثة أطفال في الحديقة.', 'there are + جمع'),
            E('There isn\'t a picture on the wall.', 'لا توجد صورة على الحائط.', 'نفي المفرد'),
            E('How many boxes are there?', 'كم عدد الصناديق؟', 'سؤال عن العدد'),
            E('The women are in the office.', 'النساء في المكتب.', 'جمع شاذ: woman ← women')
          ],
          pron: [
            P('chairs', '/tʃerz/', 'تشيرز', 'صوت /z/ في النهاية بعد صوت مجهور'),
            P('boxes', '/ˈbɑːksɪz/', 'باكسِز', 'نضيف مقطعاً كاملاً /ɪz/ بعد x'),
            P('children', '/ˈtʃɪldrən/', 'تشِلد-رِن', 'مقطعان، والنبر على الأول'),
            P('knives', '/naɪvz/', 'نايڤز', 'k صامتة، والنهاية /vz/')
          ],
          vocab: [
            V('chair', 'كرسي', 'اسم', '/tʃer/', 'There are two chairs at the table.', 'يوجد كرسيان عند الطاولة.'),
            V('desk', 'مكتب (طاولة دراسة)', 'اسم', '/desk/', 'My books are on the desk.', 'كتبي على المكتب.'),
            V('room', 'غرفة', 'اسم', '/ruːm/', 'There is a big window in my room.', 'توجد نافذة كبيرة في غرفتي.'),
            V('box', 'صندوق', 'اسم', '/bɑːks/', 'There are three boxes under the bed.', 'يوجد ثلاثة صناديق تحت السرير.'),
            V('child', 'طفل', 'اسم', '/tʃaɪld/', 'The child is in the garden.', 'الطفل في الحديقة.'),
            V('knife', 'سكين', 'اسم', '/naɪf/', 'The knives are in the drawer.', 'السكاكين في الدرج.'),
            V('shelf', 'رف', 'اسم', '/ʃelf/', 'There is a shelf above the desk.', 'يوجد رف فوق المكتب.'),
            V('picture', 'صورة', 'اسم', '/ˈpɪktʃər/', 'There are pictures on the wall.', 'توجد صور على الحائط.')
          ],
          grammar: [
            G('الجمع و there is / there are', 'Plural Nouns & There is / There are', [
              'الجمع المنتظم: +s، أو +es بعد s / sh / ch / x / o، أو y ← ies بعد ساكن، أو f / fe ← ves. والجموع الشاذة تُحفظ: men, women, children, feet, teeth, people.',
              'There is + اسم مفرد أو غير معدود، و There are + اسم جمع. النفي بإضافة not: There isn\'t / There aren\'t، والسؤال بالقلب: Is there...? / Are there...?',
              'مع How many نستخدم الجمع دائماً: How many students are there in the class? والجواب: There are twenty students.'
            ], [
              E('one box → two boxes', 'صندوق ← صندوقان', 'es بعد x'),
              E('one baby → two babies', 'طفل ← طفلان', 'y ← ies'),
              E('There is a lamp, and there are two beds.', 'يوجد مصباح وسريران.', 'is للمفرد و are للجمع')
            ])
          ],
          mistakes: [
            M('There is two books on the desk.', 'There are two books on the desk.', 'books جمع، فنستخدم There are.'),
            M('two boxs', 'two boxes', 'الأسماء المنتهية بـ x تأخذ es في الجمع.'),
            M('How many book are there?', 'How many books are there?', 'بعد How many يأتي الاسم جمعاً.')
          ],
          dialogues: [
            DLG('شقة جديدة', 'صديقة تزور صديقها في شقته الجديدة.', [
              ['سامي', 'This is my new apartment. Come in!', 'هذه شقتي الجديدة. تفضل بالدخول!'],
              ['هدى', 'It\'s nice! How many rooms are there?', 'إنها جميلة! كم عدد الغرف؟'],
              ['سامي', 'There are two rooms and a small kitchen.', 'توجد غرفتان ومطبخ صغير.'],
              ['هدى', 'Is there a balcony?', 'هل توجد شرفة؟'],
              ['سامي', 'Yes, there is. There are two chairs on it.', 'نعم. يوجد كرسيان عليها.'],
              ['هدى', 'Great! The rooms are big and bright.', 'رائع! الغرف كبيرة ومشرقة.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'اختر الجملة الصحيحة:', ['There is two chairs in the room.', 'There are two chairs in the room.', 'There are two chair in the room.', 'There is two chair in the room.'], 1, 'chairs جمع، فيجب استخدام There are.'),
            X.mcq('vocabulary', 'ما جمع كلمة child؟', ['childs', 'childes', 'children', 'childies'], 2, 'child جمعها شاذ: children.'),
            X.fill('grammar', 'أكمل بفعل الكينونة المناسب:', 'There ____ three boxes under the bed.', 'are', 'boxes جمع، فنستخدم There are.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['There', 'are', 'four', 'pictures', 'on', 'the', 'wall.'], 'الترتيب: There are + جمع + مكان.'),
            X.translate('ترجم إلى الإنجليزية: «يوجد كتابان على المكتب.»', 'There are two books on the desk.', 'نستخدم There are مع الجمع books.', ['There are two books on the table.']),
            X.listen('استمع وحدد العدد الذي سمعته:', 'There are five children in the garden.', ['طفل واحد', 'طفلان', 'خمسة أطفال', 'خمسة صناديق'], 2, 'five = خمسة، و children = أطفال.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'There is many students in the class.', 'There are many students in the class.', 'students جمع، فنستخدم There are.'),
            X.writing('اكتب جملتين أو ثلاثاً تصف فيها غرفتك مستخدماً there is و there are.', 10, ['there', 'are', 'room'], 'There is a bed and a desk in my room. There are two chairs near the window.', 'استخدمنا There is مع المفرد و There are مع الجمع لوصف الغرفة.'),
            X.speaking('انطق الجموع التالية بوضوح مع صوت /ɪz/ أو /z/ في النهاية:', 'boxes, chairs, children, knives', 'انتبه إلى النهاية: /ɪz/ في boxes، و /z/ في chairs و knives.')
          ],
          homework: 'اكتب خمس جمل عن غرفة الجلوس في بيتك مستخدماً There is / There are والجمع الصحيح. قبل الدرس التالي: راجع أفعال الروتين اليومي.'
        })
      ]
    },

    /* ================= a1-t3: المضارع البسيط ================= */
    {
      id: 'a1-t3', slug: 'present-simple', icon: 'clock', color: '#0F766E',
      ar: 'المضارع البسيط', en: 'The Present Simple',
      desc: 'التعبير عن الروتين والحقائق، قاعدة -s مع هو / هي، والنفي والسؤال بـ do / does.',
      lessons: [
        L('المضارع البسيط: الإثبات وقاعدة -s', 'Present Simple: Affirmative', {
          objectives: [
            'استخدام المضارع البسيط للتعبير عن العادات والحقائق والروتين اليومي.',
            'إضافة -s / -es / -ies إلى الفعل مع he / she / it بطريقة صحيحة.',
            'التمييز بين go و goes، و have و has، و study و studies.',
            'وصف يوم شخص آخر بجمل صحيحة من حيث تصريف الفعل.'
          ],
          sections: [
            S('المضارع البسيط: ماذا تفعل كل يوم؟', [
              'المضارع البسيط (Present Simple) هو زمن العادات والروتين والحقائق الثابتة: I drink tea every morning، The sun rises in the east. نحن لا نتحدث عن شيء يحدث الآن بالضبط، بل عن شيء يتكرر أو صحيح دائماً.',
              'الفعل يبقى في صورته الأساسية مع I و you و we و they: I work، they study. أما مع he و she و it فنضيف -s: He works. وإذا انتهى الفعل بـ s أو sh أو ch أو x أو o نضيف -es (watch ← watches، go ← goes)، وإذا انتهى بساكن + y نحوّل y إلى i ونضيف -es (study ← studies). والفعل have يصبح has.',
              'ونستخدم ظروفاً مثل every day و every morning و on Mondays و at seven o\'clock لتوضيح التكرار. مثال: Faisal gets up at six every day.'
            ]),
            S('قصة قصيرة: يوم فيصل', [
              'Faisal gets up at six every morning. He has breakfast with his family. He goes to work at eight. He works in a small office. He finishes at four, and he studies English in the evening.',
              'يستيقظ فيصل في السادسة كل صباح. يتناول الفطور مع أسرته. يذهب إلى العمل في الثامنة. يعمل في مكتب صغير. ينتهي في الرابعة، ويدرس الإنجليزية في المساء.',
              'لاحظ: كل الأفعال مع He أخذت -s أو -es: gets, has, goes, works, finishes, studies.'
            ])
          ],
          examples: [
            E('I get up at six every day.', 'أستيقظ في السادسة كل يوم.', 'روتين يومي مع I'),
            E('She works in a hospital.', 'هي تعمل في مستشفى.', 'she + works'),
            E('He watches TV after dinner.', 'هو يشاهد التلفاز بعد العشاء.', 'watch + es'),
            E('My brother studies English at night.', 'أخي يدرس الإنجليزية ليلاً.', 'study ← studies'),
            E('The sun rises in the east.', 'تشرق الشمس من الشرق.', 'حقيقة ثابتة')
          ],
          pron: [
            P('works', '/wɜːrks/', 'وِيركس', 'صوت /ks/ في النهاية دون حركة إضافية'),
            P('watches', '/ˈwɑːtʃɪz/', 'واتشِز', 'نضيف مقطعاً كاملاً /ɪz/ بعد ch'),
            P('goes', '/ɡoʊz/', 'غوز', 'النهاية /z/ مجهورة'),
            P('studies', '/ˈstʌdiz/', 'ستَديز', 'النهاية /iz/ بعد d')
          ],
          vocab: [
            V('get up', 'يستيقظ', 'فعل مركّب', '/ɡet ʌp/', 'I get up at six o\'clock.', 'أستيقظ في السادسة.'),
            V('work', 'يعمل', 'فعل', '/wɜːrk/', 'My father works in a bank.', 'أبي يعمل في بنك.'),
            V('study', 'يدرس', 'فعل', '/ˈstʌdi/', 'She studies English every day.', 'هي تدرس الإنجليزية كل يوم.'),
            V('watch', 'يشاهد', 'فعل', '/wɑːtʃ/', 'He watches TV in the evening.', 'هو يشاهد التلفاز في المساء.'),
            V('go', 'يذهب', 'فعل', '/ɡoʊ/', 'They go to school by bus.', 'هم يذهبون إلى المدرسة بالباص.'),
            V('rise', 'تشرق / يرتفع', 'فعل', '/raɪz/', 'The sun rises early in summer.', 'تشرق الشمس مبكراً في الصيف.'),
            V('start', 'يبدأ', 'فعل', '/stɑːrt/', 'The class starts at nine.', 'الحصة تبدأ في التاسعة.'),
            V('finish', 'ينتهي / يُنهي', 'فعل', '/ˈfɪnɪʃ/', 'He finishes work at five.', 'هو ينهي عمله في الخامسة.')
          ],
          grammar: [
            G('قاعدة -s مع he / she / it', 'Third-Person Singular: -s, -es, -ies', [
              'مع he / she / it نضيف -s إلى الفعل: work ← works، live ← lives، like ← likes.',
              'إذا انتهى الفعل بـ s / sh / ch / x / o نضيف -es: watch ← watches، go ← goes، finish ← finishes، do ← does. وإذا انتهى بساكن + y: study ← studies، carry ← carries. أما حركة + y فتبقى: play ← plays.',
              'الفعل have شاذ: he has، she has، it has. ولا نضيف -s مع I / you / we / they: they work وليس they works.'
            ], [
              E('He goes to work by car.', 'هو يذهب إلى العمل بالسيارة.', 'go ← goes'),
              E('She has two children.', 'لديها طفلان.', 'have ← has'),
              E('We study at the library.', 'نحن ندرس في المكتبة.', 'we بدون -s')
            ])
          ],
          mistakes: [
            M('He go to school every day.', 'He goes to school every day.', 'مع He نضيف -es إلى go.'),
            M('She watch TV at night.', 'She watches TV at night.', 'watch تنتهي بـ ch فنضيف -es.'),
            M('My brother study English.', 'My brother studies English.', 'مع he / she / it نحوّل y إلى i ونضيف -es.')
          ],
          dialogues: [
            DLG('روتين الصباح', 'صديقان يتحدثان عن يومهما قبل الذهاب إلى العمل.', [
              ['نور', 'What time do you get up?', 'في أي ساعة تستيقظ؟'],
              ['سامي', 'I get up at six. I have breakfast and go to work.', 'أستيقظ في السادسة. أتناول الفطور وأذهب إلى العمل.'],
              ['نور', 'My brother gets up at five. He starts work at seven.', 'أخي يستيقظ في الخامسة. يبدأ عمله في السابعة.'],
              ['سامي', 'That is early! He works hard.', 'هذا مبكر! إنه يعمل بجد.'],
              ['نور', 'Yes, he finishes at three and studies at home.', 'نعم، ينتهي في الثالثة ويدرس في البيت.'],
              ['سامي', 'He has a long day!', 'يومه طويل!']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: My sister ____ English every evening.', ['study', 'studies', 'studying', 'studys'], 1, 'مع she نحوّل y إلى i ونضيف -es: study ← studies.'),
            X.mcq('vocabulary', 'ما معنى get up؟', ['يذهب إلى النوم', 'يستيقظ', 'يستحم', 'يتناول الغداء'], 1, 'get up = يستيقظ من النوم.'),
            X.fill('grammar', 'أكمل بالفعل الصحيح:', 'He ____ TV after dinner.', 'watches', 'watch تنتهي بـ ch، ومع he نضيف -es.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['She', 'goes', 'to', 'work', 'at', 'eight.'], 'الترتيب: فاعل + فعل + مكان + وقت.'),
            X.translate('ترجم إلى الإنجليزية: «أخي يدرس الإنجليزية كل يوم.»', 'My brother studies English every day.', 'My brother يساوي he، فنستخدم studies.', ['My brother studies English daily.']),
            X.listen('استمع وحدد الوقت الذي تبدأ فيه الحصة:', 'The class starts at nine.', ['الثامنة', 'التاسعة', 'العاشرة', 'السابعة'], 1, 'nine = التاسعة، و starts = تبدأ.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'He go to the office by bus.', 'He goes to the office by bus.', 'مع he نضيف -es إلى go فتصبح goes.'),
            X.writing('اكتب جملتين أو ثلاثاً عن روتينك الصباحي مستخدماً المضارع البسيط.', 10, ['get', 'up', 'work'], 'I get up at six and I have breakfast. I go to work at eight.', 'استخدمنا المضارع البسيط مع I لوصف روتين متكرر كل يوم.'),
            X.speaking('انطق الأفعال التالية مع صوت -s / -es في النهاية:', 'works, watches, goes, studies', 'انتبه إلى النهايات: /ks/ في works، و /ɪz/ في watches، و /z/ في goes، و /iz/ في studies.')
          ],
          homework: 'اكتب فقرة من أربع جمل عن يوم أخ أو صديق، مستخدماً he / she مع الفعل و -s. قبل الدرس التالي: راجع do / does.'
        }),

        L('المضارع البسيط: النفي والسؤال وظروف التكرار', 'Present Simple: Negatives, Questions & Adverbs of Frequency', {
          objectives: [
            'تكوين النفي بـ don\'t / doesn\'t مع الفعل المجرد دون -s.',
            'طرح أسئلة Do / Does والإجابة المختصرة الصحيحة.',
            'استخدام ظروف التكرار always, usually, often, sometimes, never في موضعها الصحيح.',
            'طرح أسئلة Wh مع do / does مثل What do you do? و Where does she live?'
          ],
          sections: [
            S('النفي والسؤال: أين تذهب -s؟', [
              'للنفي في المضارع البسيط نستخدم don\'t (مع I / you / we / they) أو doesn\'t (مع he / she / it) ثم الفعل في صورته الأساسية دون -s: I don\'t like coffee، He doesn\'t like tea. لاحظ أن -s تنتقل من الفعل إلى doesn\'t، فلا نقول doesn\'t likes.',
              'وللسؤال نبدأ بـ Do أو Does ثم الفاعل ثم الفعل الأساسي: Do you work here? Does she live in Cairo? والإجابة المختصرة: Yes, I do. / No, I don\'t. / Yes, she does. / No, she doesn\'t. ولا نكرر الفعل الأصلي في الإجابة المختصرة.',
              'ظروف التكرار من الأكثر إلى الأقل: always (دائماً) ← usually (عادةً) ← often (غالباً) ← sometimes (أحياناً) ← never (أبداً). وموضعها قبل الفعل الأساسي وبعد فعل الكينونة: She always drinks tea. / She is always late.'
            ]),
            S('قصة قصيرة: هل تحب القهوة؟', [
              '"Do you like coffee?" asks Hana. "No, I don\'t," says Adam. "I usually drink tea in the morning." "Does your brother drink coffee?" "Yes, he does. He never drinks tea."',
              'تسأل هناء: «هل تحب القهوة؟» فيقول آدم: «لا». «عادةً أشرب الشاي في الصباح». «هل يشرب أخوك القهوة؟» «نعم. هو لا يشرب الشاي أبداً.»',
              'لاحظ: السؤال بدأ بـ Do / Does، والنفي كان don\'t / doesn\'t، وظرف التكرار usually جاء قبل الفعل drink.'
            ])
          ],
          examples: [
            E('I don\'t drink coffee at night.', 'لا أشرب القهوة ليلاً.', 'I + don\'t + فعل مجرد'),
            E('She doesn\'t work on Fridays.', 'هي لا تعمل أيام الجمعة.', 'doesn\'t + فعل بدون s'),
            E('Do you live near the school? — Yes, I do.', 'هل تسكن قرب المدرسة؟ — نعم.', 'سؤال وإجابة مختصرة'),
            E('He always arrives early.', 'هو يصل مبكراً دائماً.', 'ظرف التكرار قبل الفعل'),
            E('They never eat fast food.', 'هم لا يأكلون الوجبات السريعة أبداً.', 'never تنفي الفعل')
          ],
          pron: [
            P('doesn\'t', '/ˈdʌzənt/', 'دَزِنت', 'النبر على المقطع الأول'),
            P('don\'t', '/doʊnt/', 'دونت', 'حركة /oʊ/ ثم n ثم t'),
            P('usually', '/ˈjuːʒuəli/', 'يو-جو-ألي', 'صوت /ʒ/ مثل ج في «جميل»'),
            P('often', '/ˈɔːfən/', 'أوفِن', 't صامتة في النطق الشائع')
          ],
          vocab: [
            V('always', 'دائماً', 'ظرف', '/ˈɔːlweɪz/', 'She always gets up early.', 'هي تستيقظ مبكراً دائماً.'),
            V('usually', 'عادةً', 'ظرف', '/ˈjuːʒuəli/', 'I usually go to bed at eleven.', 'عادةً أنام في الحادية عشرة.'),
            V('often', 'غالباً', 'ظرف', '/ˈɔːfən/', 'We often eat at home.', 'غالباً نأكل في البيت.'),
            V('sometimes', 'أحياناً', 'ظرف', '/ˈsʌmtaɪmz/', 'He sometimes works on Saturday.', 'أحياناً يعمل يوم السبت.'),
            V('never', 'أبداً', 'ظرف', '/ˈnevər/', 'I never drink coffee.', 'لا أشرب القهوة أبداً.'),
            V('early', 'مبكر', 'ظرف / صفة', '/ˈɜːrli/', 'The class starts early.', 'الحصة تبدأ مبكراً.'),
            V('late', 'متأخر', 'ظرف / صفة', '/leɪt/', 'She doesn\'t like to be late.', 'هي لا تحب أن تكون متأخرة.'),
            V('weekend', 'عطلة نهاية الأسبوع', 'اسم', '/ˈwiːkend/', 'What do you do on the weekend?', 'ماذا تفعل في عطلة نهاية الأسبوع؟')
          ],
          grammar: [
            G('النفي والسؤال بـ do / does وظروف التكرار', 'Present Simple: Negatives, Questions & Frequency', [
              'النفي: don\'t / doesn\'t + الفعل الأساسي. لا نضيف -s بعد doesn\'t أبداً.',
              'السؤال: Do / Does + الفاعل + الفعل الأساسي؟ والإجابة المختصرة تستخدم do / does فقط: Yes, I do. / No, she doesn\'t.',
              'أسئلة Wh: What / Where / When / Why / How often + do / does + الفاعل + الفعل؟ وظروف التكرار تأتي قبل الفعل الأساسي وبعد فعل الكينونة.'
            ], [
              E('He doesn\'t like coffee.', 'هو لا يحب القهوة.', 'doesn\'t + like'),
              E('Do they study at night?', 'هل يدرسون ليلاً؟', 'Do + they + فعل'),
              E('She is usually busy on Mondays.', 'هي عادةً مشغولة أيام الاثنين.', 'الظرف بعد is')
            ])
          ],
          mistakes: [
            M('He doesn\'t likes coffee.', 'He doesn\'t like coffee.', 'بعد doesn\'t يأتي الفعل مجرداً دون -s.'),
            M('Do she live here?', 'Does she live here?', 'مع she نستخدم Does في بداية السؤال.'),
            M('She don\'t work on Friday.', 'She doesn\'t work on Friday.', 'مع she نستخدم doesn\'t وليس don\'t.')
          ],
          dialogues: [
            DLG('مقابلة صديق عن عاداته', 'طالب يسأل صديقته عن روتينها وعاداتها في نهاية الأسبوع.', [
              ['أحمد', 'Do you get up early on weekdays?', 'هل تستيقظين مبكراً في أيام الأسبوع؟'],
              ['ليلى', 'Yes, I do. I usually get up at six.', 'نعم. عادةً أستيقظ في السادسة.'],
              ['أحمد', 'What do you do on the weekend?', 'ماذا تفعلين في عطلة نهاية الأسبوع؟'],
              ['ليلى', 'I often visit my family. Sometimes we go to the park.', 'غالباً أزور عائلتي. أحياناً نذهب إلى الحديقة.'],
              ['أحمد', 'Does your sister go with you?', 'هل تذهب أختك معكم؟'],
              ['ليلى', 'No, she doesn\'t. She usually studies on Saturday.', 'لا. عادةً تدرس يوم السبت.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: He ____ like coffee.', ['don\'t', 'doesn\'t', 'isn\'t', 'not'], 1, 'مع he نستخدم doesn\'t ثم الفعل المجرد like.'),
            X.mcq('vocabulary', 'ما معنى usually؟', ['أبداً', 'أحياناً', 'عادةً', 'دائماً'], 2, 'usually = عادةً، وهي أقل من always وأكثر من sometimes.'),
            X.fill('grammar', 'أكمل بأداة السؤال الصحيحة:', '____ she live in Cairo?', 'Does', 'مع she نبدأ السؤال بـ Does ثم الفعل المجرد.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['She', 'doesn\'t', 'work', 'on', 'Fridays.'], 'الترتيب: فاعل + doesn\'t + فعل مجرد + ظرف زمان.'),
            X.translate('ترجم إلى الإنجليزية: «أنا لا أشرب القهوة، لكن أخي يشربها كل صباح.»', 'I don\'t drink coffee, but my brother drinks it every morning.', 'استخدمنا don\'t مع I و drinks مع my brother (يساوي he).', ['I do not drink coffee, but my brother drinks it every morning.']),
            X.listen('استمع وحدد ظرف التكرار الذي سمعته:', 'He never drinks tea in the morning.', ['دائماً', 'أحياناً', 'أبداً', 'غالباً'], 2, 'never = أبداً، وهي تنفي الفعل drinks.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'She don\'t work on Friday.', 'She doesn\'t work on Friday.', 'مع she نستخدم doesn\'t وليس don\'t.'),
            X.writing('اكتب جملتين أو ثلاثاً عن عاداتك في عطلة نهاية الأسبوع مستخدماً ظرف تكرار واحداً على الأقل.', 10, ['usually', 'weekend', 'go'], 'On the weekend I usually go to the park with my friends. I sometimes visit my family.', 'استخدمنا usually و sometimes قبل الفعل الأساسي، و go مع I.'),
            X.speaking('انطق الجملة مع التركيز على نبرة النفي:', 'I don\'t like coffee, and she doesn\'t like tea.', 'شدّد على don\'t و doesn\'t لأنهما تحملان معنى النفي.')
          ],
          homework: 'اكتب خمس جمل عن عادات أسرتك مستخدماً always, usually, often, sometimes, never (جملة لكل ظرف). قبل الدرس التالي: راجع my / your / his / her.'
        })
      ]
    },

    /* ================= a1-t4: الملكية والصفات ================= */
    {
      id: 'a1-t4', slug: 'possessives-adjectives', icon: 'user', color: '#0D9488',
      ar: 'الملكية والصفات', en: 'Possessives & Adjectives',
      desc: 'my / your / his...، mine / yours...، this / that / these / those، وترتيب الصفات.',
      lessons: [
        L('ضمائر الملكية وصفات الملكية', 'Possessive Adjectives & Pronouns', {
          objectives: [
            'استخدام صفات الملكية my / your / his / her / its / our / their قبل الاسم.',
            'استخدام ضمائر الملكية mine / yours / his / hers / ours / theirs منفردة دون اسم.',
            'التمييز بين its و it\'s، وتكوين الملكية بـ \'s.',
            'السؤال بـ Whose والسؤال عن صاحب الشيء.'
          ],
          sections: [
            S('الملكية: صفة قبل الاسم وضمير وحده', [
              'صفات الملكية (Possessive Adjectives) تأتي قبل الاسم لتوضح لمن يعود: my book، your pen، his car، her bag، its colour، our house، their children. وهي لا تتغير مع المفرد أو الجمع: my book / my books.',
              'ضمائر الملكية (Possessive Pronouns) تحلّ محل «صفة الملكية + الاسم»: This is my book ← This book is mine. وهي: mine, yours, his, hers, ours, theirs. ولا يأتي بعدها اسم: The bag is hers وليس hers bag.',
              'وللتعبير عن ملكية شخص نضيف \'s: Sara\'s phone، my father\'s car. ومع الجمع المنتهي بـ s نضيف الفاصلة فقط: the students\' books. أما its فهي صفة ملكية لغير العاقل (The cat likes its food)، و it\'s اختصار لـ it is، فلا تخلط بينهما.'
            ]),
            S('قصة قصيرة: لمن هذه الحقيبة؟', [
              'There is a blue bag under the desk. "Whose bag is this?" asks the teacher. "It isn\'t mine," says Sara. "It is Omar\'s bag. His name is on it." "Thank you, Sara," says the teacher. "Omar, your bag is here!"',
              'توجد حقيبة زرقاء تحت المكتب. تسأل المعلمة: «لمن هذه الحقيبة؟» فتقول سارة: «ليست لي». «إنها حقيبة عمر. اسمه عليها». تقول المعلمة: «شكراً يا سارة. يا عمر، حقيبتك هنا!»',
              'لاحظ: mine ضمير ملكية منفرد، و Omar\'s ملكية بـ \'s، و His و your صفتا ملكية قبل الاسم.'
            ])
          ],
          examples: [
            E('This is my phone.', 'هذا هاتفي.', 'my قبل الاسم'),
            E('The red car is hers.', 'السيارة الحمراء لها.', 'ضمير ملكية منفرد'),
            E('Omar\'s jacket is on the chair.', 'جاكيت عمر على الكرسي.', 'ملكية بـ \'s'),
            E('Our house is near the school.', 'بيتنا قريب من المدرسة.', 'our + اسم'),
            E('The cat is playing with its toy.', 'القطة تلعب بلعبتها.', 'its بدون فاصلة')
          ],
          pron: [
            P('mine', '/maɪn/', 'ماين', 'حركة /aɪ/ ثم n واضحة'),
            P('yours', '/jʊrz/', 'يورز', 'تبدأ بصوت /j/'),
            P('theirs', '/ðerz/', 'ذيرز', 'صوت /ð/ بين الأسنان'),
            P('hers', '/hɜːrz/', 'هِيرز', 'حركة طويلة /ɜːr/'),
            P('whose', '/huːz/', 'هوز', 'h منطوقة، و o طويلة')
          ],
          vocab: [
            V('phone', 'هاتف', 'اسم', '/foʊn/', 'Is this your phone?', 'هل هذا هاتفك؟'),
            V('bag', 'حقيبة', 'اسم', '/bæɡ/', 'My bag is under the chair.', 'حقيبتي تحت الكرسي.'),
            V('car', 'سيارة', 'اسم', '/kɑːr/', 'Their car is very old.', 'سيارتهم قديمة جداً.'),
            V('house', 'بيت', 'اسم', '/haʊs/', 'Our house has a small garden.', 'بيتنا فيه حديقة صغيرة.'),
            V('whose', 'لِمَن', 'أداة استفهام', '/huːz/', 'Whose key is this?', 'لمن هذا المفتاح؟'),
            V('key', 'مفتاح', 'اسم', '/kiː/', 'This key is mine.', 'هذا المفتاح لي.'),
            V('jacket', 'جاكيت / سترة', 'اسم', '/ˈdʒækɪt/', 'Her jacket is black.', 'جاكيتها سوداء.'),
            V('owner', 'مالك / صاحب', 'اسم', '/ˈoʊnər/', 'Who is the owner of this car?', 'من صاحب هذه السيارة؟')
          ],
          grammar: [
            G('صفات الملكية وضمائرها', 'Possessive Adjectives & Pronouns', [
              'صفات الملكية: my, your, his, her, its, our, their — تأتي دائماً قبل الاسم ولا تتغير مع الجمع.',
              'ضمائر الملكية: mine, yours, his, hers, ours, theirs — تقف وحدها وتحل محل «الصفة + الاسم».',
              'الملكية بـ \'s تُضاف إلى الأشخاص: Ali\'s book. وإذا كان الاسم جمعاً منتهياً بـ s نضيف الفاصلة فقط: the teachers\' room. و whose للسؤال عن المالك.'
            ], [
              E('her bag / hers', 'حقيبتها / حقيبتها (منفردة)', 'صفة مقابل ضمير'),
              E('my parents\' house', 'بيت والديّ', 'فاصلة فقط بعد الجمع'),
              E('Whose phone is this? — It\'s mine.', 'لمن هذا الهاتف؟ — إنه لي.', 'سؤال وجواب بالملكية')
            ])
          ],
          mistakes: [
            M('This is her\'s bag.', 'This is her bag. / This is hers.', 'لا نجمع بين her و \'s؛ إما صفة قبل الاسم أو ضمير منفرد.'),
            M('The book is my.', 'The book is mine.', 'بعد فعل الكينونة نستخدم ضمير الملكية mine وليس my.'),
            M('its a big house.', 'It\'s a big house.', 'it\'s = it is، أما its فصفة ملكية بمعنى «خاص به».')
          ],
          dialogues: [
            DLG('حقيبة مفقودة في المدرسة', 'طالبان يبحثان عن حقيبة ويحاولان معرفة صاحبها.', [
              ['يوسف', 'Excuse me, is this your bag?', 'عفواً، هل هذه حقيبتك؟'],
              ['منى', 'No, it isn\'t mine. My bag is black.', 'لا، ليست لي. حقيبتي سوداء.'],
              ['يوسف', 'Whose bag is it, then?', 'لمن هي إذن؟'],
              ['منى', 'I think it\'s Adam\'s. His name is on the notebook.', 'أظنها لآدم. اسمه على الدفتر.'],
              ['يوسف', 'You\'re right. This is his notebook too.', 'أنت محقة. هذا دفتره أيضاً.'],
              ['منى', 'Let\'s give it to him after the class.', 'لنعطها له بعد الحصة.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: This is my book. It is ____.', ['my', 'mine', 'me', 'I'], 1, 'بعد فعل الكينونة نستخدم ضمير الملكية mine وليس my.'),
            X.mcq('vocabulary', 'ما معنى whose؟', ['ماذا', 'أين', 'لِمَن', 'لماذا'], 2, 'whose = لِمَن، ونستخدمها للسؤال عن المالك.'),
            X.fill('grammar', 'أكمل بضمير الملكية المناسب:', 'This is Sara\'s car. The car is ____.', 'hers', 'السيارة تعود إلى Sara (أنثى)، فالنسبة لها hers.'),
            X.order('رتّب الكلمات لتكوين سؤال صحيح:', ['Whose', 'jacket', 'is', 'on', 'the', 'chair?'], 'الترتيب: Whose + اسم + is + مكان.'),
            X.translate('ترجم إلى الإنجليزية: «هذا مفتاحي، وذلك مفتاحها.»', 'This is my key, and that is hers.', 'نستخدم my قبل الاسم، و hers ضمير ملكية منفرد.', ['This is my key, and that one is hers.']),
            X.listen('استمع وحدد صاحب الحقيبة:', 'This bag isn\'t mine. It is hers.', ['الحقيبة لي', 'الحقيبة له', 'الحقيبة لها', 'الحقيبة لهم'], 2, 'hers = لها، بعد نفي أنها لي.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'This is her\'s jacket.', 'This is her jacket.', 'her صفة ملكية تأتي قبل الاسم مباشرة دون \'s.'),
            X.writing('اكتب جملتين أو ثلاثاً عن أشياء تخصك وأشياء تخص صديقك مستخدماً mine و his / hers.', 10, ['my', 'mine', 'is'], 'This is my phone, and that bag is mine too. My friend has a red car, and the red car is his.', 'استخدمنا my قبل الاسم و mine و his كضميري ملكية منفردين.'),
            X.speaking('انطق أزواج الملكية التالية بوضوح:', 'my book — mine, her bag — hers, their house — theirs', 'الفرق أن الصفة تُتبع باسم، أما الضمير فيقف وحده.')
          ],
          homework: 'اكتب خمس جمل عن أغراض في غرفتك مستخدماً صفات الملكية وضمائرها. قبل الدرس التالي: راجع this / that / these / those.'
        }),

        L('أسماء الإشارة والصفات', 'This, That, These, Those & Adjectives', {
          objectives: [
            'التمييز بين this / these للقريب و that / those للبعيد.',
            'وضع الصفة قبل الاسم في الإنجليزية وعدم جمعها.',
            'ترتيب الصفات الأساسي: الرأي ثم الحجم ثم العمر ثم اللون.',
            'وصف الأشياء في السوق بجمل صحيحة باستخدام الإشارة والصفة.'
          ],
          sections: [
            S('أسماء الإشارة: قريب وبعيد', [
              'أسماء الإشارة أربعة: this (هذا / هذه للمفرد القريب)، these (هذه / هؤلاء للجمع القريب)، that (ذلك / تلك للمفرد البعيد)، those (أولئك / تلك للجمع البعيد). ونستخدمها وحدها أو قبل الاسم: This is my pen. / These shoes are new.',
              'الصفة في الإنجليزية تأتي قبل الاسم دائماً: a red car، وليس a car red. والصفة لا تُجمع: two small bags وليس two smalls bags، فلا نضيف -s إلى الصفة أبداً.',
              'وعندما نجمع عدة صفات نتبع ترتيباً طبيعياً: الرأي (beautiful) ثم الحجم (big) ثم العمر (old) ثم اللون (red) ثم المادة. مثال: a beautiful big old red carpet. والأهم في هذا المستوى أن الصفة تسبق الاسم ولا تُجمع.'
            ]),
            S('قصة قصيرة: في السوق', [
              'Today I am at the market with my mother. "Look at these shoes," she says. "They are beautiful and cheap." "And those bags are very expensive," I say. "This red bag is nice, but it is too small."',
              'اليوم أنا في السوق مع أمي. تقول: «انظر إلى هذا الحذاء. إنه جميل ورخيص». فأقول: «وتلك الحقائب غالية جداً. هذه الحقيبة الحمراء جميلة، لكنها صغيرة جداً».',
              'لاحظ: these و those مع الجمع، و this مع المفرد القريب، والصفات (beautiful, cheap, red, small) جاءت قبل الأسماء.'
            ])
          ],
          examples: [
            E('This book is new.', 'هذا الكتاب جديد.', 'this + مفرد قريب'),
            E('These shoes are very cheap.', 'هذه الأحذية رخيصة جداً.', 'these + جمع قريب'),
            E('Those bags are expensive.', 'تلك الحقائب غالية.', 'those + جمع بعيد'),
            E('She has a beautiful red dress.', 'لديها فستان أحمر جميل.', 'صفة قبل الاسم'),
            E('We need two small chairs.', 'نحتاج كرسيين صغيرين.', 'الصفة لا تُجمع')
          ],
          pron: [
            P('this', '/ðɪs/', 'ذِس', 'حركة قصيرة /ɪ/ وصوت /ð/'),
            P('that', '/ðæt/', 'ذات', 'حركة /æ/ مفتوحة'),
            P('these', '/ðiːz/', 'ذيز', 'حركة طويلة /iː/ ونهاية /z/'),
            P('those', '/ðoʊz/', 'ذوز', 'حركة /oʊ/ ونهاية /z/'),
            P('beautiful', '/ˈbjuːtɪfəl/', 'بيو-تِفُل', 'ثلاثة مقاطع والنبر على الأول')
          ],
          vocab: [
            V('cheap', 'رخيص', 'صفة', '/tʃiːp/', 'These shirts are cheap.', 'هذه القمصان رخيصة.'),
            V('expensive', 'غالي', 'صفة', '/ɪkˈspensɪv/', 'That watch is very expensive.', 'تلك الساعة غالية جداً.'),
            V('beautiful', 'جميل', 'صفة', '/ˈbjuːtɪfəl/', 'What a beautiful bag!', 'يا لها من حقيبة جميلة!'),
            V('small', 'صغير', 'صفة', '/smɔːl/', 'This jacket is too small.', 'هذا الجاكيت صغير جداً.'),
            V('old', 'قديم / كبير السن', 'صفة', '/oʊld/', 'My phone is old.', 'هاتفي قديم.'),
            V('new', 'جديد', 'صفة', '/nuː/', 'These shoes are new.', 'هذه الأحذية جديدة.'),
            V('happy', 'سعيد', 'صفة', '/ˈhæpi/', 'The children are happy.', 'الأطفال سعداء.'),
            V('shoes', 'حذاء (جمع)', 'اسم', '/ʃuːz/', 'Those shoes are beautiful.', 'تلك الأحذية جميلة.')
          ],
          grammar: [
            G('أسماء الإشارة وترتيب الصفات', 'Demonstratives & Adjective Order', [
              'this / these للقريب، that / those للبعيد. this و that مع المفرد، these و those مع الجمع. ويأتي بعدها الفعل المناسب: This is، These are.',
              'الصفة قبل الاسم: a new phone. ولا تُجمع الصفة: new phones وليس news phones.',
              'ترتيب الصفات: رأي + حجم + عمر + لون + أصل / مادة. مثال: a nice small new black bag.'
            ], [
              E('This is a cheap phone.', 'هذا هاتف رخيص.', 'this + مفرد'),
              E('Those are old pictures.', 'تلك صور قديمة.', 'those + جمع'),
              E('a small old house', 'بيت صغير قديم', 'حجم ثم عمر')
            ])
          ],
          mistakes: [
            M('This books are new.', 'These books are new.', 'books جمع، فنستخدم These وليس This.'),
            M('a car red', 'a red car', 'الصفة تأتي قبل الاسم في الإنجليزية.'),
            M('two smalls bags', 'two small bags', 'الصفة لا تُجمع؛ الجمع يخص الاسم فقط.')
          ],
          dialogues: [
            DLG('شراء حذاء في السوق', 'زبونة تسأل عن حذاء وتعرض عليها البائعة خياراً آخر.', [
              ['البائعة', 'Good morning! Can I help you?', 'صباح الخير! هل أساعدك؟'],
              ['الزبونة', 'Yes, please. How much are these black shoes?', 'نعم من فضلك. كم سعر هذا الحذاء الأسود؟'],
              ['البائعة', 'They are forty dollars. They are very comfortable.', 'سعره أربعون دولاراً. إنه مريح جداً.'],
              ['الزبونة', 'And those brown shoes? Are they expensive?', 'وذلك الحذاء البني؟ هل هو غالٍ؟'],
              ['البائعة', 'Yes, they are. They are sixty dollars.', 'نعم. سعره ستون دولاراً.'],
              ['الزبونة', 'I\'ll take the black shoes. They are nice and cheap.', 'سآخذ الحذاء الأسود. إنه جميل ورخيص.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: ____ shoes are very expensive.', ['This', 'That', 'These', 'A'], 2, 'shoes جمع، والصفة تشير إلى الجمع القريب، فنستخدم These.'),
            X.mcq('vocabulary', 'ما عكس cheap؟', ['small', 'old', 'expensive', 'happy'], 2, 'cheap = رخيص، وعكسها expensive = غالي.'),
            X.fill('grammar', 'أكمل بالصفة المناسبة (بمعنى «صغير»):', 'I want two ____ chairs.', 'small', 'الصفة small لا تُجمع، فتبقى كما هي مع الجمع chairs.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['Those', 'bags', 'are', 'very', 'expensive.'], 'الترتيب: إشارة + اسم + are + ظرف + صفة.'),
            X.translate('ترجم إلى الإنجليزية: «هذه الحقيبة جميلة ورخيصة.»', 'This bag is beautiful and cheap.', 'bag مفرد قريب، فنستخدم This، والصفة بعد فعل الكينونة.', ['This bag is cheap and beautiful.']),
            X.listen('استمع وحدد لون الحذاء:', 'These red shoes are cheap.', ['أسود', 'أحمر', 'بني', 'أبيض'], 1, 'red = أحمر، والصفة جاءت قبل shoes.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'This books are new.', 'These books are new.', 'books جمع، فاسم الإشارة يجب أن يكون These.'),
            X.writing('اكتب جملتين أو ثلاثاً تصف فيها ملابس أو أشياء في السوق مستخدماً صفة وإشارة.', 10, ['these', 'are', 'cheap'], 'These shoes are cheap and beautiful. Those bags are expensive.', 'استخدمنا These و Those مع الجمع، والصفات قبل الأسماء أو بعد are.'),
            X.speaking('انطق أسماء الإشارة الأربعة بوضوح مع التمييز بين القريب والبعيد:', 'this book, that book, these books, those books', 'ركّز على الفرق بين /ðɪs/ و /ðiːz/، وبين /ðæt/ و /ðoʊz/.')
          ],
          homework: 'اكتب خمس جمل تصف فيها أشياء في بيتك باستخدام this / these / that / those وصفة واحدة على الأقل. قبل الدرس التالي: احفظ أفراد العائلة.'
        })
      ]
    },

    /* ================= a1-t5: الحياة اليومية والعائلة ================= */
    {
      id: 'a1-t5', slug: 'daily-life-family', icon: 'chat', color: '#065F46',
      ar: 'الحياة اليومية والعائلة', en: 'Daily Life & Family',
      desc: 'أفراد العائلة، الروتين اليومي، وطلبات بسيطة في المقهى والسوق.',
      lessons: [
        L('العائلة والروتين اليومي', 'Family & Daily Routine', {
          objectives: [
            'تسمية أفراد العائلة الأساسيين واستخدام have / has للحديث عنهم.',
            'وصف الروتين اليومي بأفعال مثل have breakfast و go to work و come home و go to bed.',
            'استخدام at مع الساعة و on مع اليوم بشكل صحيح.',
            'كتابة فقرة قصيرة عن يوم في حياة الأسرة.'
          ],
          sections: [
            S('العائلة واليوم: من الصباح إلى النوم', [
              'أفراد العائلة: father, mother, parents, husband, wife, son, daughter, brother, sister, grandparents. نقول My father is a teacher، و I have two brothers. ونستخدم has مع he / she: She has one son.',
              'الروتين اليومي سلسلة أفعال بالترتيب: get up ← have breakfast ← go to work / school ← have lunch ← come home ← have dinner ← go to bed. لاحظ أن have تأتي مع الوجبات: have breakfast, have lunch, have dinner، ومع he / she تصبح has: He has breakfast at seven.',
              'حروف الجر: at مع الساعة (at seven o\'clock)، و on مع اليوم (on Friday)، و in مع الفترة (in the morning). ولا نقول in Friday. ونستخدم every day للتكرار: I go to work every day.'
            ]),
            S('قصة قصيرة: يوم مع أسرتي', [
              'My father gets up at six and has breakfast. My mother goes to work at eight, and my sister goes to school. We have dinner together at seven. After dinner, we watch TV and talk. I go to bed at ten.',
              'يستيقظ أبي في السادسة ويتناول الفطور. تذهب أمي إلى العمل في الثامنة، وتذهب أختي إلى المدرسة. نتناول العشاء معاً في السابعة. بعد العشاء نشاهد التلفاز ونتحدث. أنام في العاشرة.',
              'لاحظ: has مع father، و goes مع mother و sister، و at مع الساعات، و go to bed بدون the.'
            ])
          ],
          examples: [
            E('My mother has breakfast at seven.', 'أمي تتناول الفطور في السابعة.', 'has مع she'),
            E('We have dinner together every day.', 'نتناول العشاء معاً كل يوم.', 'have dinner'),
            E('My father goes to work on Sunday.', 'أبي يذهب إلى العمل يوم الأحد.', 'on + اليوم'),
            E('The children go to bed at nine.', 'الأطفال يذهبون إلى النوم في التاسعة.', 'go to bed بدون the'),
            E('I have two brothers and one sister.', 'لدي أخوان وأخت واحدة.', 'وصف العائلة')
          ],
          pron: [
            P('family', '/ˈfæməli/', 'فَمِلي', 'ثلاثة مقاطع والنبر على الأول'),
            P('father', '/ˈfɑːðər/', 'فاذَر', 'صوت /ð/ بين الأسنان'),
            P('mother', '/ˈmʌðər/', 'مَذَر', 'حركة /ʌ/ قصيرة'),
            P('breakfast', '/ˈbrekfəst/', 'بريك-فِست', 'break تُنطق /brek/ وليس /briːk/'),
            P('walk', '/wɔːk/', 'ووك', 'l صامتة')
          ],
          vocab: [
            V('husband', 'زوج', 'اسم', '/ˈhʌzbənd/', 'Her husband works in a hospital.', 'زوجها يعمل في مستشفى.'),
            V('wife', 'زوجة', 'اسم', '/waɪf/', 'My wife is a teacher.', 'زوجتي معلمة.'),
            V('son', 'ابن', 'اسم', '/sʌn/', 'Their son is ten years old.', 'ابنهما عمره عشر سنوات.'),
            V('daughter', 'ابنة', 'اسم', '/ˈdɔːtər/', 'My daughter goes to school at seven.', 'ابنتي تذهب إلى المدرسة في السابعة.'),
            V('parents', 'والدان', 'اسم (جمع)', '/ˈperənts/', 'My parents live in Amman.', 'والداي يعيشان في عمّان.'),
            V('grandparents', 'الجدّ والجدة', 'اسم (جمع)', '/ˈɡrænperənts/', 'We visit our grandparents on Friday.', 'نزور جدّينا يوم الجمعة.'),
            V('breakfast', 'فطور', 'اسم', '/ˈbrekfəst/', 'I have breakfast at seven.', 'أتناول الفطور في السابعة.'),
            V('dinner', 'عشاء', 'اسم', '/ˈdɪnər/', 'We have dinner at eight.', 'نتناول العشاء في الثامنة.')
          ],
          grammar: [
            G('الروتين اليومي وحروف الجر الزمنية', 'Daily Routine, have / has & Time Prepositions', [
              'أفعال الروتين تأتي بالترتيب: get up, have breakfast, go to work, come home, have dinner, go to bed. و have تصبح has مع he / she / it.',
              'at + الساعة: at six o\'clock. on + اليوم: on Monday. in + الفترة: in the morning / in the evening. ولا نستخدم in مع الأيام.',
              'go to bed و go to school و go to work بدون the. ونستخدم every day / every morning للتعبير عن التكرار.'
            ], [
              E('He has lunch at two.', 'يتناول الغداء في الثانية.', 'has مع he'),
              E('She goes to school on Sunday.', 'تذهب إلى المدرسة يوم الأحد.', 'on + يوم'),
              E('We come home in the evening.', 'نعود إلى البيت في المساء.', 'in + فترة')
            ])
          ],
          mistakes: [
            M('She have breakfast at seven.', 'She has breakfast at seven.', 'مع she نستخدم has وليس have.'),
            M('I go to work in Friday.', 'I go to work on Friday.', 'الأيام تأخذ on وليس in.'),
            M('I go to the bed at ten.', 'I go to bed at ten.', 'التعبير الثابت هو go to bed بدون the.')
          ],
          dialogues: [
            DLG('صورة العائلة', 'صديقان يتحدثان عن صورة عائلية على الحائط.', [
              ['ريم', 'Is this your family photo?', 'هل هذه صورة عائلتك؟'],
              ['خالد', 'Yes, it is. This is my father, and this is my mother.', 'نعم. هذا أبي، وهذه أمي.'],
              ['ريم', 'Who is the woman next to your mother?', 'من المرأة التي بجانب أمك؟'],
              ['خالد', 'That is my sister. She has two children.', 'تلك أختي. لديها طفلان.'],
              ['ريم', 'And the little boy?', 'والولد الصغير؟'],
              ['خالد', 'He is my son. He goes to school at seven every day.', 'إنه ابني. يذهب إلى المدرسة في السابعة كل يوم.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: My sister ____ breakfast at eight.', ['have', 'has', 'is', 'are'], 1, 'مع she نستخدم has مع الوجبات.'),
            X.mcq('vocabulary', 'ما معنى grandparents؟', ['الوالدان', 'الإخوة', 'الجدّ والجدة', 'الأبناء'], 2, 'grandparents = الجدّ والجدة، أما parents = الوالدان.'),
            X.fill('grammar', 'أكمل بحرف الجر الصحيح:', 'We visit our family ____ Friday.', 'on', 'الأيام تأخذ on: on Friday.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['My', 'father', 'goes', 'to', 'work', 'at', 'seven.'], 'الترتيب: فاعل + فعل + مكان + وقت، و goes مع father.'),
            X.translate('ترجم إلى الإنجليزية: «نتناول العشاء معاً كل يوم.»', 'We have dinner together every day.', 'have dinner تعبير ثابت، و every day تعني كل يوم.', ['Every day we have dinner together.']),
            X.listen('استمع وحدد وقت الذهاب إلى العمل:', 'She has breakfast at seven and goes to work at eight.', ['السادسة', 'السابعة', 'الثامنة', 'التاسعة'], 2, 'goes to work at eight: وقت العمل هو الثامنة.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'I go to the bed at ten.', 'I go to bed at ten.', 'التعبير الثابت هو go to bed بدون the.'),
            X.writing('اكتب جملتين أو ثلاثاً عن روتين أحد أفراد أسرتك مستخدماً has و at / on.', 10, ['has', 'at', 'goes'], 'My mother has breakfast at seven. She goes to work at eight.', 'استخدمنا has مع mother و at مع الساعة و goes مع she.'),
            X.speaking('انطق الجملة مع الانتباه لنطق /ð/ في father و mother:', 'My father and my mother have breakfast at seven.', 'أخرج طرف اللسان قليلاً بين الأسنان لنطق /ð/ في father و mother.')
          ],
          homework: 'اكتب فقرة من خمس جمل عن يوم عادي في حياة أسرتك، مستخدماً at و on و have / has. قبل الدرس التالي: راجع عبارات الطلب المؤدب.'
        }),

        L('في المقهى والسوق: طلبات بسيطة', 'At the Café & Market: Simple Requests', {
          objectives: [
            'تقديم طلب مؤدب باستخدام I\'d like... و Can I have...?',
            'السؤال عن السعر والكمية: How much is / are...? و a cup of / a bottle of / a kilo of.',
            'إتمام حوار في مقهى أو سوق بعبارات Here you are و Anything else? و That\'s all.',
            'التمييز بين الطلب المؤدب والأمر المباشر.'
          ],
          sections: [
            S('الطلب المؤدب في المقهى والسوق', [
              'للطلب المؤدب نستخدم I\'d like (اختصار I would like) أو Can I have...? وهما ألطف من I want. مثال: I\'d like a cup of tea, please. / Can I have the menu, please?',
              'للسؤال عن السعر: How much is the tea? / How much are the apples? ونستخدم is مع المفرد و are مع الجمع. وللكمية: a cup of tea، a bottle of water، a kilo of apples، a piece of cake.',
              'في المقهى يقول النادل: Can I help you? / Anything else? ونجيب: That\'s all, thank you. وعند الحساب نطلب the bill. والعبارات المهذبة: please، thank you، Here you are، You\'re welcome.'
            ]),
            S('قصة قصيرة: في مقهى الزاوية', [
              'It is Sunday morning. Sami is at the corner café. "Good morning! Can I help you?" asks the waiter. "I\'d like a cup of tea and a piece of cake, please." "Anything else?" "No, that\'s all. How much is it?" "It\'s three dollars."',
              'إنه صباح يوم الأحد. سامي في مقهى الزاوية. يسأل النادل: «صباح الخير! هل أساعدك؟» فيقول: «أريد كوب شاي وقطعة كعك من فضلك». «أي شيء آخر؟» «لا، هذا كل شيء. كم السعر؟» «إنه ثلاثة دولارات».',
              'لاحظ: I\'d like طلب مؤدب، و a cup of و a piece of للتعبير عن الكمية، و How much is it? للسؤال عن السعر.'
            ])
          ],
          examples: [
            E('I\'d like a cup of tea, please.', 'أريد كوب شاي من فضلك.', 'طلب مؤدب'),
            E('Can I have the menu, please?', 'هل يمكنني الحصول على القائمة من فضلك؟', 'طلب مؤدب آخر'),
            E('How much are these apples?', 'كم سعر هذا التفاح؟', 'are مع الجمع'),
            E('I need a kilo of sugar.', 'أحتاج كيلو سكر.', 'كمية + of'),
            E('That\'s all, thank you.', 'هذا كل شيء، شكراً.', 'إنهاء الطلب')
          ],
          pron: [
            P('would', '/wʊd/', 'وُد', 'l صامتة تماماً'),
            P('cup', '/kʌp/', 'كَب', 'حركة /ʌ/ قصيرة ونهاية /p/'),
            P('menu', '/ˈmenjuː/', 'مِن-يو', 'ثلاثة أصوات: /m/ /e/ /njuː/'),
            P('bottle', '/ˈbɑːtl/', 'باطِل', 't خفيفة مختلَسة في الأمريكية'),
            P('kilo', '/ˈkiːloʊ/', 'كيلو', 'حركة طويلة /iː/ ثم /loʊ/')
          ],
          vocab: [
            V('menu', 'قائمة الطعام', 'اسم', '/ˈmenjuː/', 'Can I see the menu, please?', 'هل يمكنني رؤية القائمة من فضلك؟'),
            V('order', 'يطلب / طلب', 'فعل / اسم', '/ˈɔːrdər/', 'I would like to order now.', 'أريد أن أطلب الآن.'),
            V('bottle', 'زجاجة', 'اسم', '/ˈbɑːtl/', 'A bottle of water, please.', 'زجاجة ماء من فضلك.'),
            V('cup', 'كوب / فنجان', 'اسم', '/kʌp/', 'I\'d like a cup of tea.', 'أريد كوب شاي.'),
            V('kilo', 'كيلوغرام', 'اسم', '/ˈkiːloʊ/', 'We need a kilo of rice.', 'نحتاج كيلو أرز.'),
            V('bill', 'الفاتورة', 'اسم', '/bɪl/', 'Can I have the bill, please?', 'هل يمكنني الحصول على الفاتورة من فضلك؟'),
            V('tea', 'شاي', 'اسم', '/tiː/', 'This tea is very hot.', 'هذا الشاي ساخن جداً.'),
            V('sugar', 'سكر', 'اسم', '/ˈʃʊɡər/', 'I don\'t take sugar in my tea.', 'لا أضع سكراً في شايي.')
          ],
          grammar: [
            G('الطلب المؤدب والسؤال عن السعر', 'Polite Requests & Asking about Prices', [
              'I\'d like + اسم، أو Can I have + اسم، please? هما الصيغتان المؤدبتان للطلب، وأفضل من I want.',
              'How much is + مفرد؟ / How much are + جمع؟ وللكمية: a cup of, a bottle of, a kilo of, a piece of.',
              'عبارات الحوار: Here you are (تفضل)، Anything else? (أي شيء آخر؟)، That\'s all (هذا كل شيء)، Can I have the bill? (الفاتورة).'
            ], [
              E('How much is this bottle of water?', 'كم سعر زجاجة الماء هذه؟', 'is مع المفرد'),
              E('How much are the oranges?', 'كم سعر البرتقال؟', 'are مع الجمع'),
              E('A cup of coffee and two pieces of cake, please.', 'كوب قهوة وقطعتا كعك من فضلك.', 'تعبير الكمية')
            ])
          ],
          mistakes: [
            M('I want a tea.', 'I\'d like a cup of tea.', 'الشاي غير معدود، فنستخدم a cup of، والطلب المؤدب أفضل من I want.'),
            M('How much cost?', 'How much does it cost?', 'السؤال الصحيح: How much does it cost? أو How much is it?'),
            M('Give me water.', 'Can I have some water, please?', 'الأمر المباشر غير مهذب؛ نستخدم Can I have ... please?')
          ],
          dialogues: [
            DLG('في المقهى', 'زبون يطلب مشروباً وحلوى ثم يسأل عن السعر والفاتورة.', [
              ['النادل', 'Good morning! Can I help you?', 'صباح الخير! هل أساعدك؟'],
              ['الزبون', 'Yes, I\'d like a cup of tea and a piece of cake, please.', 'نعم، أريد كوب شاي وقطعة كعك من فضلك.'],
              ['النادل', 'Anything else?', 'أي شيء آخر؟'],
              ['الزبون', 'No, that\'s all. How much is it?', 'لا، هذا كل شيء. كم السعر؟'],
              ['النادل', 'It\'s three dollars. Here is your tea and cake.', 'إنه ثلاثة دولارات. هذا شايك وكعكك.'],
              ['الزبون', 'Thank you. Can I have the bill, please?', 'شكراً. هل يمكنني الحصول على الفاتورة من فضلك؟']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'اختر الطلب المؤدب الصحيح:', ['Give me tea.', 'I want tea.', 'I\'d like a cup of tea, please.', 'Tea!'], 2, 'I\'d like ... please هي الصيغة المؤدبة، أما Give me و I want فأقل تهذيباً.'),
            X.mcq('vocabulary', 'ما معنى bill في المقهى؟', ['القائمة', 'الفاتورة', 'الكوب', 'السكر'], 1, 'bill = الفاتورة، أما menu = قائمة الطعام.'),
            X.fill('grammar', 'أكمل بفعل الكينونة المناسب:', 'How much ____ these apples?', 'are', 'apples جمع، فنسأل عن السعر بـ How much are...?'),
            X.order('رتّب الكلمات لتكوين طلب مؤدب:', ['I\'d', 'like', 'a', 'bottle', 'of', 'water,', 'please.'], 'الترتيب: I\'d like + كمية + a bottle of + water + please.'),
            X.translate('ترجم إلى الإنجليزية: «كم سعر كوب الشاي؟»', 'How much is a cup of tea?', 'نسأل عن المفرد بـ How much is، ونستخدم a cup of للكمية.', ['How much is the cup of tea?', 'How much is a cup of tea, please?']),
            X.listen('استمع وحدد ما يريده المتحدث:', 'I\'d like a kilo of sugar, please.', ['كوب شاي', 'زجاجة ماء', 'كيلو سكر', 'فاتورة'], 2, 'a kilo of sugar = كيلو سكر.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'How much cost this bag?', 'How much does this bag cost?', 'السؤال الصحيح يبدأ بـ How much ثم does ثم الفاعل ثم الفعل المجرد cost.'),
            X.writing('اكتب جملتين أو ثلاثاً: اطلب شيئين في مقهى واسأل عن السعر.', 10, ['like', 'much', 'please'], 'I\'d like a cup of tea and a piece of cake, please. How much is it?', 'استخدمنا I\'d like للطلب و please للتهذيب و How much للسؤال عن السعر.'),
            X.speaking('قدّم طلباً مؤدباً بصوت واضح ونبرة لطيفة:', 'I\'d like a cup of tea and a bottle of water, please.', 'أخفض نبرتك قليلاً عند please لتكون النبرة مؤدبة.')
          ],
          homework: 'اكتب حواراً قصيراً من ستة أسطر بين نادل وزبون في مقهى، مستخدماً I\'d like و How much و Here you are. قبل الدرس التالي: راجع كل قواعد المستوى.'
        })
      ]
    }
  ]
};
