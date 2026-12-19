'use strict';
/* المستوى A0 — مستوى الأبجديات (الفيديو 00:05:00 – 19:02:16) — 35 قصة من الفيديو
   يعاد بناؤه على مراحل: كل مسار = 5 قصص متتالية كما وردت في الفيديو، وكل درس يفتح الفيديو عند توقيت قصته. */
const { S, E, V, P, G, M, DLG, L, X } = require('../helpers');

module.exports = {
  code: 'A0', ar: 'مستوى الأبجديات', en: 'Absolute Beginner', color: '#0D9488', order: 1,
  desc: 'تأسيس من الصفر على قصص الفيديو الـ35: كل درس قصة حقيقية من الفيديو (من كتب عالمية) مع قاعدتها النحوية، تبدأ من am/is/are و was/were و There is/are حتى المضارع والماضي البسيط والأفعال المساعدة.',
  tracks: [
    /* ================= a0-t1: الدورة الأولى — القصص 1–5 ================= */
    {
      id: 'a0-t1', slug: 'cycle-1-being', icon: 'book', color: '#0D9488',
      ar: 'الدورة الأولى: الكينونة والوجود', en: 'Cycle 1: Being & Existence',
      desc: 'القصص 1–5 من الفيديو: الحريق، رجلان وأموالهما، الحديقة الصاخبة، الهدية الغريبة، البرميل القديم — مع am/is/are و was/were و There is/are و There was/were و a/an/the.',
      lessons: [
        L('الحريق: تثبيت am / is / are', 'The Fire: am / is / are', {
          story: { n: 1, t: 316, titleEn: 'The Fire', titleAr: 'الحريق', book: 'The Obstacle Is the Way', rule: 'am / is / are' },
          objectives: [
            'استخدام am / is / are استخداماً صحيحاً مع ضمائر الفاعل في جمل عن القصة.',
            'وصف الأشخاص والأشياء بجمل اسمية: الفاعل + فعل الكينونة + المكمّل.',
            'التمييز بين المفرد والجمع عند اختيار is أو are.',
            'استخلاص درس القصة: المشكلة قد تكون بداية جديدة.'
          ],
          sections: [
            S('الكينونة في القصص: من هو الفاعل؟', [
              'في كل جملة إنجليزية فاعل (Subject) وفعل. مع فعل الكينونة (be) نختار الصيغة حسب الفاعل: I am، و he / she / it / اسم مفرد is، و you / we / they / اسم جمع are. مثل: Edison is an inventor، The workers are tired، I am ready.',
              'هذه القاعدة أساس وصف القصص: نستخدم is لوصف شخص أو شيء واحد (The factory is old)، و are لوصف جماعة (The machines are new). ولا نضيف فعلاً آخر بعد be: نقول He is happy وليس He is happy works.',
              'انتبه: العربية قد تحذف «يكون» في الحاضر («المصنع قديم»)، لكن الإنجليزية لا تحذفها: The factory is old. ومن ينسى فعل الكينونة يقول The factory old وهي جملة ناقصة.'
            ]),
            S('قصة قصيرة: الحريق', [
              'Thomas Edison is a famous inventor. One night, his factory is on fire. His son is worried, but Edison is calm. "Go and get your mother," he says. "She will never see a fire like this again." In the morning, Edison looks at the ashes and says, "We are lucky. All our mistakes are burnt. We can start again." He is old, but he is not sad. He builds a new factory and works again.',
              'توماس إديسون مخترع مشهور. في إحدى الليالي يحترق مصنعه. ابنه قلق، لكن إديسون هادئ. يقول: «اذهب وأحضر أمك؛ لن ترى حريقاً كهذا مرة أخرى». في الصباح ينظر إديسون إلى الرماد ويقول: «نحن محظوظون. كل أخطائنا احترقت. يمكننا البدء من جديد». هو كبير في السن، لكنه ليس حزيناً. يبني مصنعاً جديداً ويعمل من جديد.',
              'لاحظ: استخدمنا is مع Edison و his factory و his son (مفرد)، و are مع we (جمع)، ولو تكلم إديسون عن نفسه لقال I am calm.'
            ])
          ],
          examples: [
            E('Edison is a famous inventor.', 'إديسون مخترع مشهور.', 'اسم مفرد + is'),
            E('His factory is on fire.', 'مصنعه يحترق.', 'is + وصف'),
            E('We are lucky.', 'نحن محظوظون.', 'we + are'),
            E('The workers are tired.', 'العمال متعبون.', 'اسم جمع + are'),
            E('I am ready to start again.', 'أنا مستعد للبدء من جديد.', 'I + am')
          ],
          pron: [
            P('fire', '/ˈfaɪər/', 'فايَر', 'حركة مزدوجة /aɪ/ ثم schwa مع r'),
            P('factory', '/ˈfæktəri/', 'فاك-تَري', 'النبر على المقطع الأول'),
            P('inventor', '/ɪnˈventər/', 'إن-ڤين-تَر', 'النبر على المقطع الثاني'),
            P('machine', '/məˈʃiːn/', 'مَ-شين', 'الـ ch تُنطق /ʃ/ مثل «ش»، والحركة الأخيرة طويلة'),
            P('calm', '/kɑːm/', 'كام', 'حرف l صامت تماماً')
          ],
          vocab: [
            V('fire', 'حريق / نار', 'اسم', '/ˈfaɪər/', 'The factory is on fire!', 'المصنع يحترق!'),
            V('factory', 'مصنع', 'اسم', '/ˈfæktəri/', 'My uncle works in a car factory.', 'عمي يعمل في مصنع سيارات.'),
            V('inventor', 'مخترع', 'اسم', '/ɪnˈventər/', 'Edison is a great inventor.', 'إديسون مخترع عظيم.'),
            V('machine', 'آلة', 'اسم', '/məˈʃiːn/', 'The machines are new.', 'الآلات جديدة.'),
            V('burn', 'يحترق / يحرق', 'فعل', '/bɜːrn/', 'The old papers burn quickly.', 'الأوراق القديمة تحترق بسرعة.'),
            V('rebuild', 'يعيد البناء', 'فعل', '/ˌriːˈbɪld/', 'They rebuild the factory in a year.', 'يعيدون بناء المصنع في سنة.'),
            V('again', 'مرة أخرى', 'ظرف', '/əˈɡen/', 'He starts again with a smile.', 'يبدأ من جديد بابتسامة.'),
            V('problem', 'مشكلة', 'اسم', '/ˈprɑːbləm/', 'Every problem is a chance to learn.', 'كل مشكلة فرصة للتعلّم.')
          ],
          grammar: [
            G('جدول فعل الكينونة', 'The Verb Be: am / is / are', [
              'I am — أنا. You are — أنت / أنتم. He is — هو. She is — هي. It is — هو / هي لغير العاقل. We are — نحن. They are — هم.',
              'التركيب: الفاعل + am/is/are + المكمّل (اسم، صفة، مكان). أمثلة: She is a teacher (اسم)، The room is clean (صفة)، They are at home (مكان).',
              'الاختصارات: I\'m، you\'re، he\'s، she\'s، it\'s، we\'re، they\'re. وفي النفي: isn\'t / aren\'t / I\'m not.'
            ], [
              E('The story is sad at first.', 'القصة حزينة في البداية.', 'وصف القصة'),
              E('Edison and his son are in the factory.', 'إديسون وابنه في المصنع.', 'فاعل جمع + are'),
              E('I am not afraid of fires.', 'أنا لا أخاف الحرائق.', 'نفي: am not')
            ])
          ],
          mistakes: [
            M('Edison are an inventor.', 'Edison is an inventor.', 'Edison مفرد، فيأخذ is لا are.'),
            M('The workers is tired.', 'The workers are tired.', 'workers جمع، فيأخذ are.'),
            M('I is ready.', 'I am ready.', 'الضمير I يأخذ am دائماً.')
          ],
          dialogues: [
            DLG('بعد الحريق: إديسون وابنه', 'ابن إديسون يشاهد المصنع يحترق، وأبوه يهدّئه.', [
              ['الابن', 'Dad, the factory is on fire! Are you okay?', 'أبي، المصنع يحترق! هل أنت بخير؟'],
              ['إديسون', 'I am fine, son. I am calm.', 'أنا بخير يا بني. أنا هادئ.'],
              ['الابن', 'But all the machines are gone!', 'لكن كل الآلات ذهبت!'],
              ['إديسون', 'They are only machines. We are safe, and that is the important thing.', 'إنها مجرد آلات. نحن بأمان، وهذا هو المهم.'],
              ['الابن', 'What are you going to do now?', 'ماذا ستفعل الآن؟'],
              ['إديسون', 'I am going to build a bigger factory. Go and get your mother!', 'سأبني مصنعاً أكبر. اذهب وأحضر أمك!']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: Edison ____ a famous inventor.', ['am', 'is', 'are', 'be'], 1, 'Edison مفرد غائب، فيأخذ is.'),
            X.mcq('vocabulary', 'ما معنى «factory»؟', ['مصنع', 'مزرعة', 'مكتبة', 'مستشفى'], 0, 'factory = المصنع، وهو المكان الذي تُصنع فيه الأشياء.'),
            X.fill('grammar', 'أكمل بفعل الكينونة الصحيح:', 'The workers ____ tired after the fire.', 'are', 'workers جمع، فيأخذ are.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['Edison', 'is', 'a', 'famous', 'inventor.'], 'الترتيب: فاعل مفرد + is + أداة تنكير + صفة + اسم.'),
            X.translate('ترجم إلى الإنجليزية: «نحن مستعدون للبدء من جديد.»', 'We are ready to start again.', 'We جمع فتأخذ are، و ready صفة بعد فعل الكينونة.', ['We\'re ready to start again.']),
            X.listen('استمع وحدد المعنى الصحيح للجملة:', 'The factory is on fire, but Edison is calm.', ['المصنع يحترق لكن إديسون هادئ', 'إديسون نائم في المصنع', 'المصنع جديد جداً', 'العمال يحتفلون'], 0, 'is on fire = يحترق، و calm = هادئ.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'Edison are a great inventor.', 'Edison is a great inventor.', 'Edison مفرد، والصحيح is.'),
            X.writing('اكتب جملتين إلى ثلاث عن شخص تحبه: من هو؟ وما صفته؟ استخدم is و are.', 9, ['is', 'he', 'family'], 'My father is a kind man. He is a doctor, and my family is proud of him.', 'استخدمنا is مع father و he (مفرد)، و is مع family لأنها مفردة، ويمكن استخدام are مع الجمع مثل parents.'),
            X.speaking('انطق الجملة بهدوء وثبات، كأنك إديسون:', 'The factory is on fire, but we are calm.', 'لا تعجل؛ أبرز is و are، وانطق calm بحرف l صامت /kɑːm/.')
          ],
          homework: 'اكتب خمس جمل عن يومك باستخدام am / is / are (أنا، شخص آخر، وجمع). ثم شاهد القصة الأولى في الفيديو عند 00:05:16 وقارن تفاصيلها بما قرأته.'
        }),

        L('رجلان وأموالهما: was / were', 'Two Men and Their Money: was / were', {
          story: { n: 2, t: 2053, titleEn: 'Two Men and Their Money', titleAr: 'رجلان وأموالهما', book: 'The Psychology of Money', rule: 'was / were' },
          objectives: [
            'استخدام was / were للتعبير عن الماضي: was مع المفرد، were مع الجمع و you.',
            'التمييز بين is/are (الحاضر) و was/were (الماضي) في جمل القصة.',
            'وصف أشخاص وأحوال في الماضي: كان غنياً، كانوا فقراء، كان المال أداة.',
            'استخلاص الدرس: المال أداة وليس هدفاً.'
          ],
          sections: [
            S('الكينونة في الماضي: was / were', [
              'was هي ماضي is و am: I was، he / she / it was. و were هي ماضي are: you / we / they were. نقول: Ronald was a quiet man، They were different، You were right.',
              'نستخدم was/were لوصف حالة في الماضي: The house was big، The men were rich. وللتعبير عن المكان في الماضي: I was at home yesterday.',
              'النفي: wasn\'t / weren\'t (was not / were not). والسؤال: Was he rich? Were they happy? والإجابة: Yes, he was / No, they weren\'t.'
            ]),
            S('قصة قصيرة: رجلان وأموالهما', [
              'Two men have very different lives. Ronald Read is a quiet man. He works in a shop and cleans buildings. He saves a little money every month and invests it. Richard Fuscone is a rich banker. He has a large house and spends a lot. Years later, Ronald dies. He was not rich, but he was careful, and he gives millions of dollars to his family and to a library. Richard was rich, but he borrows too much, and one day he loses everything. The two men were very different, but the lesson is one: money is a tool, not a goal.',
              'رجلان حياتهما مختلفة جداً. رونالد ريد رجل هادئ. يعمل في متجر وينظف المباني. يدّخر قليلاً من المال كل شهر ويستثمره. ريتشارد فوسكوني مصرفي غني. يملك منزلاً كبيراً وينفق كثيراً. بعد سنوات يموت رونالد. لم يكن غنياً، لكنه كان حذراً، ويترك ملايين الدولارات لعائلته ولمكتبة. كان ريتشارد غنياً، لكنه اقترض أكثر من اللازم، فخسر كل شيء يوماً ما. كان الرجلان مختلفين جداً، لكن الدرس واحد: المال أداة لا هدف.',
              'لاحظ: كل جمل الوصف في الماضي استخدمت was مع المفرد (Ronald, Richard, the lesson) و were مع الجمع (the two men, they).'
            ])
          ],
          examples: [
            E('Ronald was a quiet man.', 'كان رونالد رجلاً هادئاً.', 'مفرد + was'),
            E('The two men were very different.', 'كان الرجلان مختلفين جداً.', 'جمع + were'),
            E('Richard was a rich banker.', 'كان ريتشارد مصرفياً غنياً.', 'وصف في الماضي'),
            E('He was not rich, but he was careful.', 'لم يكن غنياً، لكنه كان حذراً.', 'نفي was not'),
            E('Were you surprised by the story?', 'هل أدهشتك القصة؟', 'سؤال were + you')
          ],
          pron: [
            P('money', '/ˈmʌni/', 'مَني', 'النبر على المقطع الأول'),
            P('rich', '/rɪtʃ/', 'ريتش', 'حركة قصيرة /ɪ/ ثم /tʃ/'),
            P('banker', '/ˈbæŋkər/', 'بان-كَر', 'النون أنفية قبل k'),
            P('charity', '/ˈtʃerəti/', 'تشي-رَتي', 'النبر على المقطع الأول'),
            P('surprise', '/sərˈpraɪz/', 'سَر-برايز', 'النبر على المقطع الثاني')
          ],
          vocab: [
            V('money', 'مال', 'اسم', '/ˈmʌni/', 'He saves money every month.', 'يدّخر المال كل شهر.'),
            V('rich', 'غني', 'صفة', '/rɪtʃ/', 'The banker was very rich.', 'كان المصرفي غنياً جداً.'),
            V('poor', 'فقير', 'صفة', '/pʊr/', 'The family was poor but happy.', 'كانت العائلة فقيرة لكن سعيدة.'),
            V('save', 'يدّخر', 'فعل', '/seɪv/', 'She saves a little money every week.', 'تدّخر قليلاً من المال كل أسبوع.'),
            V('invest', 'يستثمر', 'فعل', '/ɪnˈvest/', 'They invest their money in a small company.', 'يستثمرون أموالهم في شركة صغيرة.'),
            V('banker', 'مصرفي', 'اسم', '/ˈbæŋkər/', 'A banker works with money.', 'المصرفي يعمل بالمال.'),
            V('charity', 'عمل خيري / مؤسسة خيرية', 'اسم', '/ˈtʃerəti/', 'He gives money to charity.', 'يتبرع بالمال للعمل الخيري.'),
            V('surprise', 'مفاجأة', 'اسم', '/sərˈpraɪz/', 'The story was a big surprise.', 'كانت القصة مفاجأة كبيرة.')
          ],
          grammar: [
            G('was / were: ماضي فعل الكينونة', 'Be in the Past: was / were', [
              'was مع I و he / she / it والاسم المفرد: I was tired، Sara was at home، It was cold.',
              'were مع you / we / they والاسم الجمع: You were right، We were happy، The students were late.',
              'النفي: wasn\'t / weren\'t. السؤال بنقل الفعل: Was she rich? Were they happy? والإجابة المختصرة: Yes, she was / No, they weren\'t.'
            ], [
              E('My grandfather was a farmer.', 'كان جدي مزارعاً.', 'مفرد + was'),
              E('We were at the market yesterday.', 'كنا في السوق أمس.', 'we + were'),
              E('The books weren\'t expensive.', 'لم تكن الكتب غالية.', 'نفي were + not')
            ])
          ],
          mistakes: [
            M('The two men was very different.', 'The two men were very different.', 'الاسم الجمع two men يأخذ were.'),
            M('Ronald Read were a rich man.', 'Ronald Read was a rich man.', 'اسم مفرد (رجل واحد) يأخذ was.'),
            M('I were at home yesterday.', 'I was at home yesterday.', 'الضمير I يأخذ was في الماضي.')
          ],
          dialogues: [
            DLG('صديقان يناقشان القصة', 'بعد مشاهدة القصة، يتحدث عمر ونورة عن معنى المال.', [
              ['عمر', 'Was Ronald Read a famous man?', 'هل كان رونالد ريد رجلاً مشهوراً؟'],
              ['نورة', 'No, he wasn\'t. He was a quiet worker, but he was very careful with money.', 'لا، لم يكن. كان عاملاً هادئاً، لكنه كان حذراً جداً بماله.'],
              ['عمر', 'And the banker? Was he happy with all his money?', 'والمصرفي؟ هل كان سعيداً بكل أمواله؟'],
              ['نورة', 'He was rich, but he wasn\'t wise. He lost everything.', 'كان غنياً، لكنه لم يكن حكيماً. خسر كل شيء.'],
              ['عمر', 'So the lesson is that money is a tool, not a goal?', 'إذن الدرس أن المال أداة لا هدف؟'],
              ['نورة', 'Exactly. Both men were free to choose, but only one was careful.', 'بالضبط. كان الرجلان حرين في الاختيار، لكن واحداً فقط كان حذراً.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: The two men ____ very different.', ['was', 'were', 'is', 'are'], 1, 'the two men جمع، وفي الماضي نستخدم were.'),
            X.mcq('vocabulary', 'ما معنى «save money»؟', ['يدّخر المال', 'يحرق المال', 'يستلف المال', 'يخسر المال'], 0, 'save money = يدّخر المال للاستخدام لاحقاً.'),
            X.fill('grammar', 'أكمل بفعل الكينونة الماضي المناسب:', 'Richard ____ a rich banker years ago.', 'was', 'Richard مفرد، وفي الماضي نستخدم was.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['Ronald', 'was', 'a', 'quiet', 'man.'], 'الترتيب: فاعل مفرد + was + أداة + صفة + اسم.'),
            X.translate('ترجم إلى الإنجليزية: «كانا رجلين مختلفين، لكن الدرس واحد.»', 'They were two different men, but the lesson is one.', 'They جمع فتأخذ were في الماضي، أما الدرس الحالي فمفرد فيأخذ is.', ['The two men were different, but the lesson is one.', 'They were different men, but the lesson is one.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'Ronald was not rich, but he was careful with his money.', ['كان رونالد غنياً ومبذراً', 'كان رونالد فقيراً لكنه حذر بماله', 'كان رونالد مدير بنك', 'كان رونالد يخسر كل شيء'], 1, 'was not rich = لم يكن غنياً، و careful = حذر.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'The two men was very different.', 'The two men were very different.', 'الاسم الجمع the two men يأخذ were.'),
            X.writing('اكتب جملتين عن عائلتك قبل عشر سنوات: أين كنتم؟ وكيف كان الحال؟ استخدم was و were.', 9, ['was', 'were', 'family'], 'Ten years ago, my family was small. We were happy in our old house, and my father was a teacher.', 'استخدمنا was مع family (مفردة) ومع father، و were مع We (جمع).'),
            X.speaking('انطق الجملة بوضوح مع النبر على was و rich و careful:', 'He was rich, but he was not careful.', 'لا تختزل was كثيراً؛ انطقها /wʌz/ في الكلام العادي و /wɒz/ عند التشديد.')
          ],
          homework: 'اكتب أربع جمل عن نفسك في الماضي: مكان كنت فيه، حالة كنت عليها، وشخص كان معك (was / were). ثم شاهد القصة الثانية عند 00:34:13.'
        }),

        L('الحديقة الصاخبة: There is / There are', 'The Noisy Park: There is / There are', {
          story: { n: 3, t: 3720, titleEn: 'The Noisy Park', titleAr: 'الحديقة الصاخبة', book: 'The Art of Learning', rule: 'There is / There are' },
          objectives: [
            'استخدام There is مع الاسم المفرد و There are مع الجمع لوصف ما يوجد في مكان.',
            'التمييز بين There is/are و have/has عند الحديث عن الوجود.',
            'نفي وجود الأشياء: There isn\'t / There aren\'t، والسؤال: Is there...? / Are there...?',
            'وصف مكان مزدحم بجمل قصيرة واضحة عن قصة الحديقة.'
          ],
          sections: [
            S('للحديث عما يوجد: There is / There are', [
              'عندما نريد أن نقول «يوجد / هناك» نبدأ الجملة بـ There ثم الفعل is أو are حسب الاسم بعدها: There is a park (مفرد)، There are many tables (جمع). ولا نقول There have أو It have في هذا المعنى.',
              'النفي: There isn\'t a shop here (لا يوجد متجر هنا)، There aren\'t any chairs (لا توجد كراسي). والسؤال: Is there a clock? Are there players? والإجابة: Yes, there is / No, there aren\'t.',
              'قارن: There is a book on the table (يوجد كتاب على الطاولة) مقابل The book is on the table (الكتاب معلوم ومعروف على الطاولة). الأولى تقدم شيئاً جديداً، والثانية تتحدث عن شيء معروف.'
            ]),
            S('قصة قصيرة: الحديقة الصاخبة', [
              'Josh is a young boy. He loves chess. Every weekend, he goes to a park in New York. There are many tables in the park, and there is a chess clock on each table. Strong players sit there, and the games are fast and noisy. Josh is the youngest player, but he is not afraid. There is always something new to learn in this noisy park.',
              'جوش فتى صغير. يحب الشطرنج. كل نهاية أسبوع يذهب إلى حديقة في نيويورك. توجد طاولات كثيرة في الحديقة، وعلى كل طاولة ساعة شطرنج. يجلس هناك لاعبون أقوياء، والمباريات سريعة وصاخبة. جوش أصغر لاعب، لكنه غير خائف. يوجد دائماً شيء جديد ليتعلمه في هذه الحديقة الصاخبة.',
              'لاحظ: There are مع الجمع (many tables, players, games)، و There is مع المفرد (a chess clock, something new, a park).'
            ])
          ],
          examples: [
            E('There is a park near my house.', 'توجد حديقة قرب منزلي.', 'مفرد: a park'),
            E('There are many tables in the park.', 'توجد طاولات كثيرة في الحديقة.', 'جمع: many tables'),
            E('Is there a chess clock?', 'هل توجد ساعة شطرنج؟', 'سؤال: Is there...?'),
            E('There aren\'t any free chairs.', 'لا توجد كراسي فارغة.', 'نفي الجمع'),
            E('There is always something to learn.', 'يوجد دائماً شيء لتتعلمه.', 'something مفرد'),
          ],
          pron: [
            P('park', '/pɑːrk/', 'پارك', 'الحركة الطويلة /ɑː/ ثم r أمريكية'),
            P('chess', '/tʃes/', 'تشِس', 'حركة قصيرة /e/ بين ch وس'),
            P('table', '/ˈteɪbəl/', 'تي-بِل', 'النبر على المقطع الأول والآخر مختلَس'),
            P('noisy', '/ˈnɔɪzi/', 'نوي-زي', 'الحركة /ɔɪ/ مثل «أوي» ثم /z/'),
            P('learn', '/lɜːrn/', 'ليرن', 'حرف r واضح في النطق الأمريكي')
          ],
          vocab: [
            V('park', 'حديقة عامة', 'اسم', '/pɑːrk/', 'Children play in the park.', 'يلعب الأطفال في الحديقة.'),
            V('chess', 'شطرنج', 'اسم', '/tʃes/', 'My grandfather loves chess.', 'جدي يحب الشطرنج.'),
            V('table', 'طاولة', 'اسم', '/ˈteɪbəl/', 'Put the glass on the table.', 'ضع الكأس على الطاولة.'),
            V('player', 'لاعب', 'اسم', '/ˈpleɪər/', 'She is the best player here.', 'هي أفضل لاعب هنا.'),
            V('noisy', 'صاخب', 'صفة', '/ˈnɔɪzi/', 'The street is very noisy.', 'الشارع صاخب جداً.'),
            V('fast', 'سريع', 'صفة / ظرف', '/fæst/', 'The games are fast.', 'المباريات سريعة.'),
            V('learn', 'يتعلم', 'فعل', '/lɜːrn/', 'We learn something new every day.', 'نتعلم شيئاً جديداً كل يوم.'),
            V('afraid', 'خائف', 'صفة', '/əˈfreɪd/', 'Don\'t be afraid of mistakes.', 'لا تخف من الأخطاء.')
          ],
          grammar: [
            G('There is / There are والنفي والسؤال', 'There is / There are', [
              'الإثبات: There is + مفرد / غير معدود (There is a man، There is water). There are + جمع (There are two men).',
              'النفي: There isn\'t + مفرد، There aren\'t + جمع. السؤال: Is there...? / Are there...? مع إجابة مختصرة: Yes, there is / No, there aren\'t.',
              'الفرق عن have: I have a car = أملك سيارة (ملكية)، There is a car in the street = توجد سيارة في الشارع (وجود).'
            ], [
              E('There is a clock on the wall.', 'توجد ساعة على الجدار.', 'مفرد'),
              E('There are three players at the table.', 'يوجد ثلاثة لاعبين على الطاولة.', 'جمع'),
              E('Are there any questions?', 'هل هناك أسئلة؟', 'سؤال + جمع')
            ])
          ],
          mistakes: [
            M('There is many tables in the park.', 'There are many tables in the park.', 'many tables جمع، فنستخدم There are.'),
            M('There have a big park in my city.', 'There is a big park in my city.', 'لا نستخدم have مع There بهذا المعنى؛ الصحيح There is.'),
            M('There are a old man near the tree.', 'There is an old man near the tree.', 'a old man مفرد ويبدأ بصوت حركة، فالصحيح There is an old man.')
          ],
          dialogues: [
            DLG('في الحديقة: جوش ولاعب كبير', 'جوش يلعب الشطرنج في الحديقة مع رجل عجوز.', [
              ['الرجل', 'Is there a free table today?', 'هل توجد طاولة فارغة اليوم؟'],
              ['جوش', 'Yes, there is. There is one near the tree.', 'نعم، توجد واحدة قرب الشجرة.'],
              ['الرجل', 'Are there many strong players here?', 'هل يوجد لاعبون أقوياء كثيرون هنا؟'],
              ['جوش', 'There are some very strong players, and the games are fast!', 'يوجد بعض اللاعبين الأقوياء جداً، والمباريات سريعة!'],
              ['الرجل', 'Are you afraid to play with them?', 'هل تخاف أن تلعب معهم؟'],
              ['جوش', 'No, there isn\'t anything to fear. There is always a lesson in every game.', 'لا، لا يوجد ما يُخاف منه. يوجد دائماً درس في كل مباراة.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: ____ many players in the park.', ['There is', 'There are', 'There have', 'It is'], 1, 'players جمع، فنبدأ بـ There are.'),
            X.mcq('vocabulary', 'ما معنى «noisy»؟', ['صاخب', 'هادئ', 'فارغ', 'نظيف'], 0, 'noisy = صاخب، مليء بالأصوات العالية.'),
            X.fill('grammar', 'أكمل بالكلمة الصحيحة:', '____ is a chess table near the tree.', 'There', 'مع المفرد a chess table نبدأ بـ There is.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['There', 'are', 'many', 'tables', 'in', 'the', 'park.'], 'الترتيب: There are + جمع + مكان.'),
            X.translate('ترجم إلى الإنجليزية: «يوجد رجل عجوز في الحديقة.»', 'There is an old man in the park.', 'old man مفرد ويبدأ بصوت حركة، فنستخدم There is an.', ['There\'s an old man in the park.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'There is a big park, and there are many chess tables.', ['توجد حديقة كبيرة وفيها طاولات شطرنج كثيرة', 'الحديقة صغيرة وفيها طاولة واحدة', 'لا توجد طاولات في الحديقة', 'الحديقة مغلقة اليوم'], 0, 'There is a big park (مفرد) و There are many tables (جمع).'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'There is many players in the park.', 'There are many players in the park.', 'players جمع، فالصحيح There are.'),
            X.writing('اكتب جملتين تصف فيهما غرفتك: ماذا يوجد فيها؟ استخدم There is و There are.', 8, ['there', 'is', 'are'], 'There is a small desk in my room. There are two chairs and a big window.', 'استخدمنا There is مع desk (مفرد) و There are مع chairs و window (جمع).'),
            X.speaking('انطق الجملة بوضوح مع ربط There are:', 'There is a park, and there are many tables in it.', 'في الكلام السريع تُنطق There are مثل /ðerə/؛ لكن انطقها واضحة أولاً.')
          ],
          homework: 'صف غرفتك أو صفك في خمس جمل باستخدام There is / There are (اثبت، انفِ، واسأل مرة واحدة على الأقل). ثم شاهد القصة الثالثة عند 01:02:00.'
        }),

        L('الهدية الغريبة: There was / There were', 'The Strange Gift: There was / There were', {
          story: { n: 4, t: 5494, titleEn: 'The Strange Gift', titleAr: 'الهدية الغريبة', book: 'Influence', rule: 'There was / There were' },
          objectives: [
            'استخدام There was / There were لوصف ما كان موجوداً في الماضي.',
            'التمييز بين There is/are (الحاضر) و There was/were (الماضي).',
            'فهم قصة التبرع الإثيوبي واستخلاص معنى الامتنان.',
            'رواية حدث ماضٍ بجمل قصيرة مترابطة.'
          ],
          sections: [
            S('الوجود في الماضي: There was / There were', [
              'There was هي ماضي There is: There was a war (كانت هناك حرب). و There were هي ماضي There are: There were many people (كان هناك أناس كثيرون). القاعدة نفسها: was للمفرد، were للجمع.',
              'النفي: There wasn\'t / There weren\'t. والسؤال: Was there...? / Were there...? مع الإجابة المختصرة: Yes, there was / No, there weren\'t.',
              'نستخدمها كثيراً في بداية القصص الماضية: قُدِّم المكان والزمان والشخصيات أولاً: There was a big city... There were two children... ثم يكمل السرد بالأفعال الماضية.'
            ]),
            S('قصة قصيرة: الهدية الغريبة', [
              'In 1985, there was a big earthquake in Mexico City. Many buildings fell, and there were hundreds of people without homes. One of the poorest countries in the world was Ethiopia. But Ethiopia sent five thousand dollars to Mexico. Why? There was a memory in the hearts of the Ethiopian people. Many years before, there was a war in Ethiopia, and Mexico helped them. Now Ethiopia is poor, but there is something more important than money: gratitude.',
              'في عام 1985، حدث زلزال كبير في مدينة مكسيكو. سقطت مبانٍ كثيرة، وكان هناك مئات الناس بلا منازل. وكانت إثيوبيا من أفقر دول العالم. لكنها أرسلت خمسة آلاف دولار إلى المكسيك. لماذا؟ كانت هناك ذكرى في قلوب الشعب الإثيوبي. قبل سنوات طويلة، دارت حرب في إثيوبيا، وساعدتهم المكسيك. الآن إثيوبيا فقيرة، لكن يوجد شيء أهم من المال: الامتنان.',
              'لاحظ: There was مع المفرد (a big earthquake, a memory, a war)، و There were مع الجمع (hundreds of people)، ثم في الحاضر There is مع something.'
            ])
          ],
          examples: [
            E('There was a big earthquake in 1985.', 'كان هناك زلزال كبير في عام 1985.', 'مفرد ماضٍ'),
            E('There were hundreds of people without homes.', 'كان هناك مئات الناس بلا منازل.', 'جمع ماضٍ'),
            E('Was there a war in Ethiopia?', 'هل كانت هناك حرب في إثيوبيا؟', 'سؤال ماضٍ'),
            E('There wasn\'t enough money.', 'لم يكن هناك مال كافٍ.', 'نفي was'),
            E('Now there is gratitude.', 'الآن هناك امتنان.', 'التحول إلى الحاضر'),
          ],
          pron: [
            P('gift', '/ɡɪft/', 'گفت', 'صوت /ɡ/ ثم حركة قصيرة و /ft/'),
            P('earthquake', '/ˈɜːrθkweɪk/', 'إيرث-كويك', 'النبر على المقطع الأول، والثاء بين طرفي اللسان'),
            P('poor', '/pʊr/', 'پور', 'حركة قصيرة ثم r'),
            P('memory', '/ˈmeməri/', 'مي-مَري', 'ثلاثة مقاطع والنبر على الأول'),
            P('grateful', '/ˈɡreɪtfəl/', 'گريت-فِل', 'النبر على الأول، والمقطع الأخير مختلَس')
          ],
          vocab: [
            V('gift', 'هدية', 'اسم', '/ɡɪft/', 'A small gift can make someone happy.', 'هدية صغيرة قد تُسعد شخصاً.'),
            V('earthquake', 'زلزال', 'اسم', '/ˈɜːrθkweɪk/', 'The earthquake destroyed many buildings.', 'دمّر الزلزال مبانٍ كثيرة.'),
            V('poor', 'فقير', 'صفة', '/pʊr/', 'They were poor, but generous.', 'كانوا فقراء، لكن كرماء.'),
            V('memory', 'ذكرى', 'اسم', '/ˈmeməri/', 'That day is a beautiful memory.', 'ذلك اليوم ذكرى جميلة.'),
            V('help', 'يساعد / مساعدة', 'فعل / اسم', '/help/', 'People help each other in hard times.', 'يساعد الناس بعضهم بعضاً في الأوقات الصعبة.'),
            V('war', 'حرب', 'اسم', '/wɔːr/', 'There was a long war in that country.', 'كانت هناك حرب طويلة في ذلك البلد.'),
            V('send', 'يرسل', 'فعل', '/send/', 'They sent money to the city.', 'أرسلوا المال إلى المدينة.'),
            V('grateful', 'ممتن', 'صفة', '/ˈɡreɪtfəl/', 'I am grateful for your help.', 'أنا ممتن لمساعدتك.')
          ],
          grammar: [
            G('There was / There were', 'There was / There were', [
              'There was + اسم مفرد أو غير معدود: There was a storm، There was a lot of rain.',
              'There were + اسم جمع: There were two men، There were many problems.',
              'النفي: There wasn\'t / There weren\'t. السؤال: Was there...? / Were there...? والإجابة: Yes, there was / No, there weren\'t.'
            ], [
              E('There was a small house near the river.', 'كان هناك بيت صغير قرب النهر.', 'مفرد'),
              E('There were no chairs in the room.', 'لم تكن هناك كراسي في الغرفة.', 'جمع منفي'),
              E('Were there many people at the party?', 'هل كان هناك أناس كثيرون في الحفلة؟', 'سؤال + جمع')
            ])
          ],
          mistakes: [
            M('There was many people without homes.', 'There were many people without homes.', 'many people جمع، فنستخدم There were.'),
            M('There were a big earthquake.', 'There was a big earthquake.', 'a big earthquake مفرد، فنستخدم There was.'),
            M('Ethiopia were poor.', 'Ethiopia was poor.', 'إثيوبيا دولة واحدة (مفرد)، فتأخذ was.')
          ],
          dialogues: [
            DLG('مناقشة الهدية', 'أستاذ يسأل طالبيه عن معنى قصة التبرع الإثيوبي.', [
              ['الأستاذ', 'Were there many victims in Mexico City?', 'هل كان هناك ضحايا كثيرون في مكسيكو؟'],
              ['سلمى', 'Yes, there were. Many buildings fell.', 'نعم، كان هناك كثيرون. سقطت مبانٍ كثيرة.'],
              ['الأستاذ', 'And was Ethiopia a rich country?', 'وهل كانت إثيوبيا دولة غنية؟'],
              ['سلمى', 'No, there wasn\'t much money there. It was one of the poorest countries.', 'لا، لم يكن هناك مال كثير. كانت من أفقر الدول.'],
              ['الأستاذ', 'So why did they send money?', 'إذن لماذا أرسلوا مالاً؟'],
              ['سلمى', 'Because there was a memory of help in the past. Gratitude was more important than money.', 'لأن هناك ذكرى مساعدة في الماضي. كان الامتنان أهم من المال.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: ____ many people in the city after the earthquake.', ['There was', 'There were', 'There is', 'It was'], 1, 'many people جمع في الماضي، فنستخدم There were.'),
            X.mcq('vocabulary', 'ما معنى «earthquake»؟', ['زلزال', 'مطر', 'حرب', 'هدية'], 0, 'earthquake = زلزال، اهتزاز عنيف في الأرض.'),
            X.fill('grammar', 'أكمل بداية الجملة الصحيحة:', '____ was a big earthquake in 1985.', 'There', 'مع المفرد a big earthquake و was نبدأ بـ There.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['There', 'were', 'many', 'people', 'without', 'homes.'], 'الترتيب: There were + جمع + وصف.'),
            X.translate('ترجم إلى الإنجليزية: «كانت هناك حرب في إثيوبيا قبل سنوات.»', 'There was a war in Ethiopia years before.', 'a war مفرد في الماضي، فنستخدم There was.', ['There was a war in Ethiopia many years ago.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'There was a big earthquake, and there were many people without homes.', ['كان هناك زلزال كبير وكثير من الناس بلا منازل', 'كان هناك حريق صغير', 'لم يكن هناك زلزال', 'كان الناس سعداء جداً'], 0, 'There was للمفرد (earthquake) و There were للجمع (people).'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'There was many people in the street.', 'There were many people in the street.', 'people اسم جمع، فالصحيح There were.'),
            X.writing('اكتب جملتين عن يوم لا تنساه: ماذا كان يوجد فيه؟ استخدم There was و There were.', 8, ['there', 'was', 'were'], 'There was a big storm last night. There were no lights in the house, and we were together in one room.', 'استخدمنا There was مع storm (مفرد) و There were مع lights (جمع).'),
            X.speaking('انطق الجملة بوضوح مع التمييز بين was و were:', 'There was a war, and there was a memory in their hearts.', 'was تُنطق خفيفة /wəz/؛ أبرز war و memory.')
          ],
          homework: 'اكتب فقرة قصيرة (4 أسطر) عن مدينة تعرفها: ماذا كان فيها قديماً وماذا يوجد فيها الآن؟ استخدم There was/were ثم There is/are. ثم شاهد القصة الرابعة عند 01:31:34.'
        }),

        L('البرميل القديم: a / an / the', 'The Old Barrel: a / an / the', {
          story: { n: 5, t: 7283, titleEn: 'The Old Barrel', titleAr: 'البرميل القديم', book: 'Lincoln the Unknown', rule: 'a / an / the' },
          objectives: [
            'اختيار a أو an حسب الصوت الأول للكلمة لا حسب الحرف المكتوب.',
            'استخدام the للشيء المعروف أو المذكور سابقاً.',
            'فهم متى لا نستخدم أداة (الأسماء العامة والجمع غير المحدد).',
            'سرد قصة لينكولن والبرميل بأدوات صحيحة.'
          ],
          sections: [
            S('ثلاث أدوات صغيرة تصنع فرقاً كبيراً', [
              'a/an تعني «واحد من» لشيء غير معروف للسامع: a book (أي كتاب)، an old book. نختار an حسب الصوت: an hour (الـ h صامتة فالصوت الأول حركة)، a university (تبدأ بصوت /juː/ وهو صامت)، an umbrella (حركة).',
              'the تعني الشيء المعروف أو المذكور سابقاً أو الوحيد: the president (رئيس الدولة)، the books (الكتب التي ذكرناها). عند أول ذكر نقول a barrel، وعند الحديث عنه ثانية the barrel.',
              'لا نستخدم أداة مع الجمع العام أو غير المعدود العام: Books are useful (كتب بشكل عام)، I drink water. ومع الوظائف المفردة نستخدم a/an: He is a lawyer.'
            ]),
            S('قصة قصيرة: البرميل القديم', [
              'Young Abraham Lincoln has very little money. One day, he buys an old barrel in a small shop. Nobody wants the barrel, so it is cheap. Inside, there are old law books. Lincoln reads the books again and again. The books are the start of a new life: he becomes a lawyer, and years later he becomes the president of the United States. For Lincoln, the old barrel is the best thing he ever buys.',
              'أبراهام لينكولن الشاب يملك مالاً قليلاً جداً. في يوم ما يشتري برميلاً قديماً من متجر صغير. لا أحد يريد البرميل، لذا هو رخيص. في داخله كتب قانون قديمة. يقرأ لينكولن الكتب مراراً وتكراراً. الكتب هي بداية حياة جديدة: يصبح محامياً، وبعد سنوات يصبح رئيس الولايات المتحدة. بالنسبة إلى لينكولن، البرميل القديم هو أفضل شيء اشتراه في حياته.',
              'لاحظ: an old barrel (صوت حركة)، a small shop (صوت ساكن)، the barrel و the books (بعد ذكرها)، a lawyer (وظيفة مفردة)، the president of the United States (منصب معروف).'
            ])
          ],
          examples: [
            E('He buys an old barrel.', 'يشتري برميلاً قديماً.', 'an قبل صوت الحركة'),
            E('It is a small shop.', 'إنه متجر صغير.', 'a قبل الصوت الساكن'),
            E('The barrel is cheap.', 'البرميل رخيص.', 'the بعد ذكره'),
            E('He becomes a lawyer.', 'يصبح محامياً.', 'a مع الوظيفة'),
            E('He is the president of the United States.', 'هو رئيس الولايات المتحدة.', 'the للمنصب المعروف'),
          ],
          pron: [
            P('barrel', '/ˈbærəl/', 'با-رِل', 'النبر على المقطع الأول'),
            P('law', '/lɔː/', 'لو', 'حركة طويلة /ɔː/'),
            P('lawyer', '/ˈlɔɪər/', 'لوي-يَر', 'فيها /ɔɪ/ وليست «لاوير» بمدّ'),
            P('president', '/ˈprezɪdənt/', 'بري-زِدِنت', 'النبر على الأول'),
            P('inside', '/ˌɪnˈsaɪd/', 'إن-سايد', 'النبر على المقطع الثاني')
          ],
          vocab: [
            V('barrel', 'برميل', 'اسم', '/ˈbærəl/', 'The old barrel was full of books.', 'كان البرميل القديم مليئاً بالكتب.'),
            V('law', 'القانون', 'اسم', '/lɔː/', 'My brother studies law.', 'أخي يدرس القانون.'),
            V('book', 'كتاب', 'اسم', '/bʊk/', 'This book changed my life.', 'هذا الكتاب غيّر حياتي.'),
            V('lawyer', 'محامٍ', 'اسم', '/ˈlɔɪər/', 'She is a lawyer in a big city.', 'هي محامية في مدينة كبيرة.'),
            V('president', 'رئيس', 'اسم', '/ˈprezɪdənt/', 'The president gave a short speech.', 'ألقى الرئيس خطاباً قصيراً.'),
            V('shop', 'متجر', 'اسم', '/ʃɑːp/', 'There is a small shop near the school.', 'يوجد متجر صغير قرب المدرسة.'),
            V('inside', 'في الداخل', 'ظرف / حرف جر', '/ˌɪnˈsaɪd/', 'Look inside the box.', 'انظر داخل الصندوق.'),
            V('cheap', 'رخيص', 'صفة', '/tʃiːp/', 'The barrel was cheap.', 'كان البرميل رخيصاً.')
          ],
          grammar: [
            G('a / an / the باختصار', 'Articles: a, an, the', [
              'a قبل الأسماء المفردة المعدودة التي تبدأ بصوت ساكن: a book, a lawyer, a university. an قبل ما يبدأ بصوت حركة: an apple, an old man, an hour.',
              'the للمعروف أو المذكور سابقاً أو الفريد: the sun, the president, the book I bought. وتُستخدم أيضاً مع التفضيل: the best thing.',
              'بلا أداة (zero article) مع الجمع العام: Books are useful، وغير المعدود العام: Water is life، وأسماء المدن والدول غالباً: Cairo, Jordan.'
            ], [
              E('I saw a dog. The dog was small.', 'رأيت كلباً. كان الكلب صغيراً.', 'a أولاً ثم the للكلب نفسه'),
              E('He is an engineer.', 'هو مهندس.', 'an قبل صوت حركة'),
              E('Honesty is important.', 'الصدق مهم.', 'بلا أداة مع الاسم المجرد')
            ])
          ],
          mistakes: [
            M('He buys an barrel.', 'He buys a barrel.', 'barrel تبدأ بصوت ساكن /b/، فنستخدم a.'),
            M('He reads a old book.', 'He reads an old book.', 'old تبدأ بصوت حركة، فنستخدم an.'),
            M('He is lawyer now.', 'He is a lawyer now.', 'الوظيفة المفردة تحتاج a/an: a lawyer.')
          ],
          dialogues: [
            DLG('في المتجر: لينكولن الشاب', 'لينكولن يشتري برميلاً قديماً من صاحب متجر صغير.', [
              ['لينكولن', 'How much is this old barrel?', 'كم سعر هذا البرميل القديم؟'],
              ['صاحب المتجر', 'It\'s very cheap. Nobody wants it. Are you sure you want it?', 'إنه رخيص جداً. لا أحد يريده. هل أنت متأكد أنك تريده؟'],
              ['لينكولن', 'Yes, I\'ll take it. What is inside?', 'نعم، سآخذه. ماذا في الداخل؟'],
              ['صاحب المتجر', 'I don\'t know. Old papers, I think.', 'لا أعرف. أوراق قديمة، أظن.'],
              ['لينكولن', 'These are law books! This is the best barrel in the world!', 'إنها كتب قانون! هذا أفضل برميل في العالم!'],
              ['صاحب المتجر', 'Well, a happy customer is good for business!', 'حسناً، عميل سعيد شيء جيد للتجارة!']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: Lincoln becomes ____ lawyer.', ['a', 'an', 'the', '—'], 0, 'الوظيفة المفردة تحتاج a: a lawyer.'),
            X.mcq('vocabulary', 'ما معنى «barrel»؟', ['برميل', 'كتاب', 'مكتب', 'قصر'], 0, 'barrel = وعاء كبير أسطواني الشكل.'),
            X.fill('grammar', 'أكمل بالأداة الصحيحة:', 'He reads ____ old book again and again.', 'an', 'old تبدأ بصوت حركة، فنستخدم an.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['The', 'books', 'are', 'the', 'start', 'of', 'a', 'new', 'life.'], 'الترتيب: the + اسم + are + the start of a new life.'),
            X.translate('ترجم إلى الإنجليزية: «كان البرميل القديم بدايته.»', 'The old barrel was his start.', 'البرميل مذكور ومعروف فنستخدم the.', ['The old barrel was the start for him.', 'The old barrel was the beginning of his new life.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'Inside the old barrel, there are law books.', ['داخل البرميل القديم كتب قانون', 'البرميل فيه ملابس قديمة', 'البرميل فارغ تماماً', 'البرميل فيه مال كثير'], 0, 'inside = في الداخل، و law books = كتب قانون.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'He is lawyer now.', 'He is a lawyer now.', 'الوظيفة المفردة تحتاج الأداة a.'),
            X.writing('اكتب جملتين عن كتاب مفضل لديك: ما هو؟ ولماذا تحبه؟ استخدم a/an/the.', 8, ['book', 'the', 'my'], 'My favorite book is The Alchemist. The story is simple, but the lesson is deep.', 'استخدمنا the مع الكتاب المعروف (The Alchemist) و the story، و my favorite book.'),
            X.speaking('انطق الجملة مع الانتباه إلى the قبل president:', 'The old barrel is the start of a new life.', 'the تُنطق /ðə/ قبل الأسماء العادية و /ðiː/ عند التشديد؛ أبرز start و new.')
          ],
          homework: 'اكتب خمس جمل عن شيء تملكه: عرّفه أولاً بـ a/an ثم تكلّم عنه بـ the، واذكر نوعه ووظيفته (مثل: I have a book. The book is about...). ثم شاهد القصة الخامسة عند 02:01:23.'
        })
      ]
    },

    /* ================= a0-t2: الدورة الأولى — القصص 6–10 ================= */
    {
      id: 'a0-t2', slug: 'cycle-1-nouns-pronouns', icon: 'user', color: '#0F766E',
      ar: 'الدورة الأولى: الأسماء والضمائر', en: 'Cycle 1: Nouns & Pronouns',
      desc: 'القصص 6–10 من الفيديو: ثماني قطع دومينو، العجل، قاعدة الشيء الصعب، الحجر الأزرق، اليد اليسرى — مع الجمع، ضمائر الفاعل، صفات الملكية، أسماء الإشارة، و have/has.',
      lessons: [
        L('ثماني قطع دومينو: جمع الأسماء', 'Eight Dominoes: Plural Nouns', {
          story: { n: 6, t: 8942, titleEn: 'Eight Dominoes', titleAr: 'ثماني قطع دومينو', book: 'The One Thing', rule: 'Plural nouns' },
          objectives: [
            'تكوين جمع الأسماء المنتظم بإضافة -s أو -es أو تحويل y إلى ies.',
            'معرفة الجموع الشاذة مثل child → children و man → men.',
            'تصريف الفعل مع الاسم الجمع (are / stand) بدل المفرد (is / stands).',
            'وصف صف من قطع الدومينو بجمل قصيرة صحيحة.'
          ],
          sections: [
            S('من قطعة إلى قطع: قواعد الجمع', [
              'أكثر الأسماء تأخذ s في الجمع: table → tables، piece → pieces. وإذا انتهى الاسم بـ s / ss / sh / ch / x / z نضيف es: box → boxes، watch → watches، dish → dishes. والاسم المنتهي بحرف ساكن ثم y يتحول إلى ies: city → cities، study → studies. أما إذا سبق y حركة فتبقى: boy → boys.',
              'بعض الأسماء تنتهي بـ f أو fe فتتحول إلى ves: leaf → leaves، knife → knives. وهناك جموع شاذة تُحفظ: man → men، woman → women، child → children، foot → feet، tooth → teeth، person → people، mouse → mice.',
              'وتذكّر: الفعل يتبع الاسم، فإن كان الجمع يأخذ صيغة الجمع: The dominoes are on the table. وإن كان مفرداً: One domino is on the table. ولا نجمع الصفة أبداً: two big boxes (وليس two bigs boxes).'
            ]),
            S('قصة قصيرة: ثماني قطع دومينو', [
              'Eight dominoes stand on the table in a long line. Each domino is a little bigger than the one before. The first domino is small. A child pushes it with one finger. It falls, and it hits the next domino. Then the next, and the next. In a few seconds, all eight dominoes are down. The child smiles. One small push was enough for eight big changes.',
              'ثماني قطع دومينو تقف على الطاولة في صف طويل. كل قطعة أكبر قليلاً من التي قبلها. القطعة الأولى صغيرة. يدفعها طفل بإصبع واحد. تسقط، وتضرب القطعة التالية. ثم التالية، والتالية. في ثوانٍ قليلة تسقط القطع الثماني كلها. يبتسم الطفل. دفعة صغيرة واحدة كانت كافية لثمانية تغييرات كبيرة.',
              'لاحظ: dominoes جمع يأخذ es، والفعل معه are / stand، أما one domino فمفرد يأخذ is. و child جمعها children.'
            ])
          ],
          examples: [
            E('There are eight dominoes on the table.', 'توجد ثماني قطع دومينو على الطاولة.', 'جمع + are'),
            E('One domino falls, then two dominoes fall.', 'تسقط قطعة، ثم تسقط قطعتان.', 'مفرد مقابل جمع'),
            E('The child pushes the first piece.', 'يدفع الطفل القطعة الأولى.', 'child مفرد'),
            E('Many children love this game.', 'كثير من الأطفال يحبون هذه اللعبة.', 'child ← children'),
            E('Two boxes of dominoes are on the shelf.', 'صندوقان من الدومينو على الرف.', 'box ← boxes')
          ],
          pron: [
            P('dominoes', '/ˈdɑːmənoʊz/', 'دا-مَ-نوز', 'الجمع يُنطق /z/ في النهاية'),
            P('boxes', '/ˈbɑːksɪz/', 'باك-سِز', 'بعد x تُضاف es وتُنطق /ɪz/'),
            P('children', '/ˈtʃɪldrən/', 'تشيل-درِن', 'المقطع الأخير مختلَس'),
            P('leaves', '/liːvz/', 'ليڤز', 'f تتحول إلى v ثم z'),
            P('watches', '/ˈwɑːtʃɪz/', 'واتش-ِز', 'بعد ch تُنطق es /ɪz/')
          ],
          vocab: [
            V('domino', 'قطعة دومينو', 'اسم', '/ˈdɑːmənoʊ/', 'Each domino is bigger than the one before.', 'كل قطعة أكبر من التي قبلها.'),
            V('piece', 'قطعة', 'اسم', '/piːs/', 'There are eight pieces on the table.', 'توجد ثماني قطع على الطاولة.'),
            V('line', 'صف / طابور', 'اسم', '/laɪn/', 'The dominoes stand in a long line.', 'تقف قطع الدومينو في صف طويل.'),
            V('fall', 'يسقط', 'فعل', '/fɔːl/', 'The first domino falls quickly.', 'تسقط القطعة الأولى بسرعة.'),
            V('push', 'يدفع', 'فعل', '/pʊʃ/', 'Push the first piece with one finger.', 'ادفع القطعة الأولى بإصبع واحد.'),
            V('change', 'تغيير / يغيّر', 'اسم / فعل', '/tʃeɪndʒ/', 'Small actions make big changes.', 'الأفعال الصغيرة تصنع تغييرات كبيرة.'),
            V('child', 'طفل', 'اسم', '/tʃaɪld/', 'The child smiles after the game.', 'يبتسم الطفل بعد اللعبة.'),
            V('shelf', 'رف', 'اسم', '/ʃelf/', 'Two boxes are on the shelf.', 'صندوقان على الرف.')
          ],
          grammar: [
            G('قواعد الجمع الأساسية', 'Plural Nouns', [
              '-s في الغالب: tables, books, players. و -es بعد s/sh/ch/x/z: boxes, watches, dishes. و y بعد ساكن تصبح ies: cities, studies. و f/fe تصبح ves: leaves, knives.',
              'شواذ تُحفظ: man → men، woman → women، child → children، foot → feet، tooth → teeth، person → people، mouse → mice.',
              'الاسم الجمع يأخذ فعل جمع: The boxes are heavy. ولا نجمع الصفة: two big boxes (وليس two bigs boxes).'
            ], [
              E('Three children are in the park.', 'ثلاثة أطفال في الحديقة.', 'children جمع شاذ'),
              E('The knives are sharp.', 'السكاكين حادة.', 'knife ← knives')
            ])
          ],
          mistakes: [
            M('two boxs', 'two boxes', 'بعد x نضيف es: boxes.'),
            M('three childs', 'three children', 'جمع child شاذ: children.'),
            M('The dominoes is on the table.', 'The dominoes are on the table.', 'الجمع يأخذ are.')
          ],
          dialogues: [
            DLG('في الصف: درس الدومينو', 'معلم يسأل طالبه عن القطع التي تسقط واحدة بعد أخرى.', [
              ['المعلم', 'How many dominoes are on the table?', 'كم قطعة دومينو على الطاولة؟'],
              ['الطالب', 'There are eight dominoes.', 'توجد ثماني قطع.'],
              ['المعلم', 'And how many pieces fall after the first push?', 'وكم قطعة تسقط بعد الدفعة الأولى؟'],
              ['الطالب', 'All eight pieces fall!', 'تسقط القطع الثماني كلها!'],
              ['المعلم', 'Why? Because each piece pushes the next one.', 'لماذا؟ لأن كل قطعة تدفع التي تليها.'],
              ['الطالب', 'So small actions make big changes!', 'إذن الأفعال الصغيرة تصنع تغييرات كبيرة!']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'ما جمع كلمة «box»؟', ['boxs', 'boxes', 'boxies', 'box'], 1, 'بعد x نضيف es فتصبح boxes.'),
            X.mcq('vocabulary', 'ما معنى «fall» في القصة؟', ['يسقط', 'يقف', 'يركض', 'يضحك'], 0, 'fall = يسقط، والقطع تسقط واحدة بعد أخرى.'),
            X.fill('grammar', 'أكمل بالفعل الصحيح (is / are):', 'There ____ eight dominoes on the table.', 'are', 'eight dominoes جمع، فنستخدم are.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['The', 'children', 'push', 'the', 'dominoes.'], 'الترتيب: فاعل جمع + فعل + مفعول جمع.'),
            X.translate('ترجم إلى الإنجليزية: «توجد ثلاث قطع على الطاولة.»', 'There are three pieces on the table.', 'three pieces جمع، فنستخدم There are.', ['There are 3 pieces on the table.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'One small push, and all the dominoes fall.', ['دفعة صغيرة وتسقط كل القطع', 'القطع لا تسقط أبداً', 'الطفل يبكي', 'الطاولة مكسورة'], 0, 'push = دفعة، و fall = تسقط.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'There are two boxs on the shelf.', 'There are two boxes on the shelf.', 'جمع box هو boxes.'),
            X.writing('اكتب جملتين تصف فيهما أشياء في غرفتك باستخدام اسمين جمعين على الأقل.', 8, ['there', 'are', 'two'], 'There are two books on my desk. There are three boxes under my bed.', 'استخدمنا There are مع books و boxes (جمع).'),
            X.speaking('انطق الجملة بوضوح مع النهاية /z/ في dominoes:', 'One small push, and eight dominoes fall.', 'لا تنطق النهاية /s/؛ إنها /z/ في dominoes.')
          ],
          homework: 'اكتب قائمة بعشرة أشياء في بيتك مع جمعها الصحيح (مثل: box → boxes). ثم شاهد القصة السادسة عند 02:29:02.'
        }),

        L('العجل: ضمائر الفاعل', 'The Calf: Subject Pronouns', {
          story: { n: 7, t: 13442, titleEn: 'The Calf', titleAr: 'العجل', book: 'How to Win Friends and Influence People', rule: 'Subject pronouns' },
          objectives: [
            'استخدام ضمائر الفاعل I / you / he / she / it / we / they في مكان الأسماء.',
            'اختيار الضمير الصحيح حسب الاسم الذي يعود عليه (مذكر، مؤنث، غير عاقل، جمع).',
            'تجنب تكرار الأسماء في السرد باستخدام الضمائر.',
            'فهم درس القصة: افهم ما يريده الآخر أولاً.'
          ],
          sections: [
            S('الضمائر: كلمات صغيرة تحل مكان الأسماء', [
              'ضمائر الفاعل هي: I (أنا)، you (أنت / أنتم)، he (هو)، she (هي)، it (هو / هي لغير العاقل)، we (نحن)، they (هم). نستخدمها بدل تكرار الاسم: Emerson pushes. He pulls too.',
              'اختيار الضمير يعتمد على الاسم: الرجل → he، المرأة → she، الحيوان أو الشيء المفرد → it، الجمع → they. وقد يجمع الضمير شخصاً وحيواناً: The father and the calf → they.',
              'وحاذر من خلط العربية والإنجليزية: العربية قد تلغي الضمير («يدفع ويجذب»)، أما الإنجليزية فتحتاج ضمير فاعل ظاهراً في كل جملة: He pushes and he pulls.'
            ]),
            S('قصة قصيرة: العجل', [
              'Emerson is a famous writer. One day, he and his son try to pull a calf into a barn. The son pushes the calf, and Emerson pulls it. They are strong, but the calf does not move. A young maid watches them. She puts her finger in the calf\'s mouth, and the calf thinks it is milk. It follows her quietly into the barn. Emerson laughs. "She understands the calf," he says. "We only understand ourselves."',
              'إمرسون كاتب مشهور. في يوم ما، يحاول هو وابنه جذب عجل إلى الحظيرة. يدفع الابن العجل، ويجذبه إمرسون. هما قويان، لكن العجل لا يتحرك. تشاهدهما خادمة شابة. تضع إصبعها في فم العجل، فيظن أنه لبن. يتبعها بهدوء إلى الحظيرة. يضحك إمرسون ويقول: «هي تفهم العجل. أما نحن فنفهم أنفسنا فقط».',
              'لاحظ: استخدمنا he مع Emerson و the son (رجلان)، و she مع the maid، و it مع the calf (حيوان مفرد)، و they مع Emerson وابنه معاً.'
            ])
          ],
          examples: [
            E('Emerson is a writer. He is from the United States.', 'إمرسون كاتب. هو من الولايات المتحدة.', 'Emerson ← He'),
            E('The calf is young. It is afraid.', 'العجل صغير. هو خائف.', 'calf ← It'),
            E('Emerson and his son try to move it. They push and pull.', 'يحاول إمرسون وابنه تحريكه. يدفعان ويجذبان.', 'الاثنان ← They'),
            E('The maid smiles. She has a smart idea.', 'تبتسم الخادمة. لديها فكرة ذكية.', 'maid ← She'),
            E('You and I are smart too. We can learn from her.', 'أنا وأنت أذكياء أيضاً. يمكننا التعلّم منها.', 'you and I ← We')
          ],
          pron: [
            P('calf', '/kæf/', 'كاف', 'الـ l صامتة، والحركة قصيرة /æ/'),
            P('barn', '/bɑːrn/', 'بارن', 'حركة طويلة /ɑː/ ثم r'),
            P('push', '/pʊʃ/', 'پوش', 'حركة قصيرة /ʊ/ ثم /ʃ/'),
            P('pull', '/pʊl/', 'پول', 'حركة قصيرة /ʊ/ ثم l'),
            P('finger', '/ˈfɪŋɡər/', 'فين-گَر', 'النون أنفية قبل g')
          ],
          vocab: [
            V('calf', 'عِجل', 'اسم', '/kæf/', 'The calf is small and shy.', 'العجل صغير وخجول.'),
            V('barn', 'حظيرة', 'اسم', '/bɑːrn/', 'The cows are in the barn.', 'الأبقار في الحظيرة.'),
            V('push', 'يدفع', 'فعل', '/pʊʃ/', 'He pushes the door.', 'يدفع الباب.'),
            V('pull', 'يجذب / يسحب', 'فعل', '/pʊl/', 'Pull the rope with both hands.', 'اسحب الحبل بكلتا يديك.'),
            V('finger', 'إصبع', 'اسم', '/ˈfɪŋɡər/', 'She points with one finger.', 'تشير بإصبع واحد.'),
            V('follow', 'يتبع', 'فعل', '/ˈfɑːloʊ/', 'The dog follows me everywhere.', 'يتبعني الكلب في كل مكان.'),
            V('mouth', 'فم', 'اسم', '/maʊθ/', 'Open your mouth, please.', 'افتح فمك من فضلك.'),
            V('maid', 'خادمة', 'اسم', '/meɪd/', 'The maid works in a big house.', 'الخادمة تعمل في بيت كبير.')
          ],
          grammar: [
            G('ضمائر الفاعل', 'Subject Pronouns', [
              'I (أنا)، you (أنت/أنتم)، he (هو)، she (هي)، it (هو/هي لغير العاقل)، we (نحن)، they (هم).',
              'الضمير يستبدل الاسم ويتجنب التكرار: Emerson pushes. He pulls too. بدلاً من تكرار Emerson.',
              'it للحيوان أو الشيء المفرد، و they للجمع: The calf is small. It is weak. / The calves are small. They are weak.'
            ], [
              E('The barn is old. It is brown.', 'الحظيرة قديمة. هي بنية.', 'it للبناء'),
              E('My sister and I are students. We study English.', 'أختي وأنا طلاب. ندرس الإنجليزية.', 'we للمتكلم مع غيره')
            ])
          ],
          mistakes: [
            M('Emerson and his son try. He push the calf.', 'Emerson and his son try. They push the calf.', 'الاثنان معاً ← they.'),
            M('My mother is a teacher. He is kind.', 'My mother is a teacher. She is kind.', 'mother مؤنث ← she.'),
            M('Emerson is a writer. She is American.', 'Emerson is a writer. He is American.', 'Emerson رجل ← he.')
          ],
          dialogues: [
            DLG('أمام الحظيرة: الأب والابن والخادمة', 'إمرسون وابنه يحاولان إدخال العجل، والخادمة تنجح بفكرة بسيطة.', [
              ['الابن', 'Father, the calf doesn\'t move! I push and push!', 'أبي، العجل لا يتحرك! أدفع وأدفع!'],
              ['إمرسون', 'I pull too, but it stays in its place.', 'أنا أجذب أيضاً، لكنه يبقى في مكانه.'],
              ['الخادمة', 'Let me try. I have a simple idea.', 'دعني أحاول. لدي فكرة بسيطة.'],
              ['الابن', 'What are you doing with your finger?', 'ماذا تفعلين بإصبعك؟'],
              ['الخادمة', 'The calf thinks it is milk. Now it follows me!', 'العجل يظن أنه لبن. الآن يتبعني!'],
              ['إمرسون', 'Interesting! She understands the calf better than we do.', 'مثير للاهتمام! هي تفهم العجل أفضل مما نفهمه نحن.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'اختر الضمير المناسب: The calf is small. ____ is afraid.', ['He', 'It', 'They', 'She'], 1, 'الحيوان المفرد غير العاقل يُشار إليه بـ it.'),
            X.mcq('vocabulary', 'ما معنى «barn»؟', ['حظيرة', 'مدرسة', 'حديقة', 'مطبخ'], 0, 'barn = الحظيرة، مبنى للحيوانات أو التخزين.'),
            X.fill('grammar', 'أكمل بالضمير المناسب:', 'Emerson and his son try. ____ push and pull.', 'They', 'الاثنان معاً → They.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['She', 'puts', 'her', 'finger', 'in', 'its', 'mouth.'], 'الترتيب: فاعل + فعل + مفعول + مكان.'),
            X.translate('ترجم إلى الإنجليزية: «هم يدفعون ويجذبون، لكن العجل لا يتحرك.»', 'They push and pull, but the calf does not move.', 'They يعود على الأب والابن، و calf مفرد فيأخذ does.', ['They push and pull, but the calf doesn\'t move.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'The maid puts her finger in the calf\'s mouth, and it follows her.', ['الخادمة تضع إصبعها في فم العجل فيتبعها', 'الخادمة تضرب العجل', 'العجل يهرب من الحظيرة', 'إمرسون يشتري عجلاً جديداً'], 0, 'follows her = يتبعها، و it يعود على العجل.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'My mother is a teacher. He is kind.', 'My mother is a teacher. She is kind.', 'mother مؤنث، والضمير الصحيح she.'),
            X.writing('اكتب ثلاث جمل عن أسرتك مستخدماً ثلاثة ضمائر فاعل مختلفة على الأقل (he / she / they / it).', 9, ['he', 'she', 'they'], 'My father is a doctor. He works in a hospital. My sister is a student, and she loves books. My parents are kind, and they help people.', 'استخدمنا He مع father، و She مع sister، و They مع parents.'),
            X.speaking('انطق الجملة بوضوح مع تشديد الضمائر:', 'She has a smart idea, and it works.', 'أبرز She و it؛ لاحظ أن it تعود على الفكرة.')
          ],
          homework: 'أعد كتابة فقرة قصيرة (4 أسطر) عن يومك، واستبدل كل تكرار لاسمك أو أسماء أسرتك بالضمائر المناسبة. ثم شاهد القصة السابعة عند 03:44:02.'
        }),

        L('قاعدة الشيء الصعب: صفات الملكية', 'The Hard Thing Rule: Possessive Adjectives', {
          story: { n: 8, t: 15122, titleEn: 'The Hard Thing Rule', titleAr: 'قاعدة الشيء الصعب', book: 'Grit', rule: 'Possessive adjectives' },
          objectives: [
            'استخدام صفات الملكية my / your / his / her / its / our / their قبل الأسماء.',
            'مطابقة صفة الملكية مع المالك لا مع الشيء المملوك.',
            'تجنّب الأخطاء الشائعة: me family، the my teacher، وخلط his/her.',
            'فهم «قاعدة الشيء الصعب» وتطبيقها على قرارات التعلم.'
          ],
          sections: [
            S('لمن هذا الشيء؟ صفات الملكية', [
              'صفات الملكية تخبرنا لمن يعود الاسم: my book (كتابي)، your idea (فكرتك)، his son (ابنه)، her voice (صوتها)، its color (لونه لغير العاقل)، our class (صفنا)، their choice (اختيارهم).',
              'وهي تأتي قبل الاسم دائماً، ولا تتغير مع جمع الاسم: my book / my books، her friend / her friends. وتُختار حسب المالك: الرجل → his، المرأة → her، الجماعة → their.',
              'ولا نضع the أو a قبلها: نقول My teacher is kind، وليس The my teacher. ونقول me? لا: me ضمير مفعول، و my صفة ملكية: This is my bag (وليس me bag).'
            ]),
            S('قصة قصيرة: قاعدة الشيء الصعب', [
              'Angela has a simple family rule. Every person in her family must do a hard thing. Her daughters choose their own hard things: one plays violin, and the other runs. They can quit, but only at a natural stopping point, never in the middle of a season. Angela says, "Our rule is not about success. It is about showing up on hard days." Her daughters sometimes hate their choice, but they learn something bigger than a skill: they learn to finish.',
              'لدى أنجيلا قاعدة عائلية بسيطة. كل فرد في عائلتها عليه أن يفعل شيئاً صعباً. تختار ابنتاها أشياءهما الصعبة بنفسيهما: واحدة تعزف الكمان، والأخرى تركض. يمكنهما التوقف، لكن عند نقطة توقف طبيعية فقط، وليس في منتصف الموسم. تقول أنجيلا: «قاعدتنا ليست عن النجاح. إنها عن الحضور في الأيام الصعبة». تكره ابنتاها اختيارهما أحياناً، لكنهما تتعلمان شيئاً أكبر من مهارة: تتعلمان الإتمام.',
              'لاحظ: their hard things (الابنتان ← their)، her daughters (أنجيلا ← her)، our rule (نحن ← our)، و its مع غير العاقل.'
            ])
          ],
          examples: [
            E('Her rule is simple: do a hard thing.', 'قاعدتها بسيطة: افعل شيئاً صعباً.', 'her + noun'),
            E('My family has the same rule.', 'عائلتي لديها القاعدة نفسها.', 'my + noun'),
            E('You choose your own hard thing.', 'تختار شيئك الصعب بنفسك.', 'your + noun'),
            E('The children choose their activities.', 'الأطفال يختارون أنشطتهم.', 'their + noun'),
            E('Our house is full of books.', 'بيتنا مليء بالكتب.', 'our + noun')
          ],
          pron: [
            P('rule', '/ruːl/', 'رول', 'حركة طويلة /uː/ ثم l'),
            P('choose', '/tʃuːz/', 'تشوز', 'الـ ch /tʃ/ والنهاية /z/'),
            P('quit', '/kwɪt/', 'كوِت', 'حركة قصيرة /ɪ/'),
            P('hard', '/hɑːrd/', 'هارد', 'حركة طويلة /ɑː/ ثم r'),
            P('practice', '/ˈpræktɪs/', 'پراك-تِس', 'النبر على الأول، والنهاية /s/')
          ],
          vocab: [
            V('rule', 'قاعدة', 'اسم', '/ruːl/', 'Every game has rules.', 'لكل لعبة قواعد.'),
            V('family', 'عائلة', 'اسم', '/ˈfæməli/', 'My family is large.', 'عائلتي كبيرة.'),
            V('choose', 'يختار', 'فعل', '/tʃuːz/', 'Choose the book you like.', 'اختر الكتاب الذي تحبه.'),
            V('quit', 'يتوقف / يترك', 'فعل', '/kwɪt/', 'Don\'t quit in the middle.', 'لا تتوقف في المنتصف.'),
            V('hard', 'صعب', 'صفة', '/hɑːrd/', 'Learning a language is hard, but fun.', 'تعلّم اللغة صعب لكنه ممتع.'),
            V('practice', 'يتدرب / تدريب', 'فعل / اسم', '/ˈpræktɪs/', 'Practice makes progress.', 'التدريب يصنع التقدم.'),
            V('point', 'نقطة', 'اسم', '/pɔɪnt/', 'This is a good stopping point.', 'هذه نقطة توقف جيدة.'),
            V('own', 'خاص / ملك', 'صفة', '/oʊn/', 'This is my own idea.', 'هذه فكرتي الخاصة.')
          ],
          grammar: [
            G('صفات الملكية', 'Possessive Adjectives', [
              'my (لي)، your (لك)، his (له)، her (لها)، its (له/لها لغير العاقل)، our (لنا)، their (لهم).',
              'تأتي قبل الاسم دائماً: my book، her idea. ولا تتغير مع الجمع: my books، her friends.',
              'لا نستخدم the مع صفة الملكية: my family (وليس the my family). ولا نخلط بين me (ضمير مفعول) و my: This is my bag.'
            ], [
              E('His son plays chess.', 'ابنه يلعب الشطرنج.', 'his + noun'),
              E('Their lessons are short.', 'دروسهم قصيرة.', 'their + noun'),
              E('Its color is blue.', 'لونه أزرق.', 'its لغير العاقل')
            ])
          ],
          mistakes: [
            M('me family is big', 'my family is big', 'صفة الملكية my وليست me.'),
            M('her books are new. (لكتاب رجل)', 'his books are new.', 'her للمؤنث، his للمذكر.'),
            M('The my teacher is kind.', 'My teacher is kind.', 'لا نضع the قبل صفة الملكية.')
          ],
          dialogues: [
            DLG('بين الأم وابنتها: قاعدة البيت', 'ابنة تسأل أمها عن معنى القاعدة العائلية.', [
              ['الابنة', 'Mom, is our family rule really about quitting?', 'أمي، هل قاعدتنا العائلية حقاً عن التوقف؟'],
              ['الأم', 'Not exactly. You must do a hard thing, and you can choose it.', 'ليس تماماً. عليك أن تفعلي شيئاً صعباً، ويمكنك اختياره.'],
              ['الابنة', 'But I can quit if I want?', 'لكن يمكنني التوقف إذا أردت؟'],
              ['الأم', 'Yes, but only at a natural stopping point. Not in the middle of the season.', 'نعم، لكن عند نقطة توقف طبيعية فقط. ليس في منتصف الموسم.'],
              ['الابنة', 'So my choice must be mine, not yours?', 'إذن اختياري يجب أن يكون اختياري أنا، لا اختيارك؟'],
              ['الأم', 'Exactly. Your hard thing is your own.', 'بالضبط. شيءك الصعب ملكك أنت.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: I practice ____ guitar every day.', ['me', 'my', 'mine', 'I'], 1, 'قبل الاسم نستخدم صفة الملكية my وليس me أو mine.'),
            X.mcq('vocabulary', 'ما معنى «quit»؟', ['يتوقف / يترك', 'يبدأ', 'يربح', 'يقرأ'], 0, 'quit = يتوقف عن شيء أو يتركه.'),
            X.fill('grammar', 'أكمل بصفة الملكية المناسبة:', 'The children choose ____ own activities.', 'their', 'Children جمع (هم) → their.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['You', 'choose', 'your', 'own', 'hard', 'thing.'], 'الترتيب: فاعل + فعل + صفة ملكية + صفة + اسم.'),
            X.translate('ترجم إلى الإنجليزية: «قاعدتنا بسيطة: نفعل أشياء صعبة.»', 'Our rule is simple: we do hard things.', 'قاعدتنا (نحن) → Our، ونجمع hard things.', ['Our rule is simple: we do the hard things.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'Her family rule is simple: choose a hard thing, and don\'t quit in the middle.', ['قاعدتها: اختر شيئاً صعباً ولا تتركه في المنتصف', 'قاعدتها: لا تفعل شيئاً صعباً', 'قاعدتها: اقفز في المنتصف', 'عائلتها لا تحب القواعد'], 0, 'her family = عائلتها، و don\'t quit in the middle = لا تتوقف في المنتصف.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'The my sister is a doctor.', 'My sister is a doctor.', 'لا نضع the قبل صفة الملكية my.'),
            X.writing('اكتب جملتين عن عادتك اليومية: استخدم my و your أو their.', 8, ['my', 'practice'], 'My habit is simple: I practice English for ten minutes every morning. My friends have their own habits too.', 'استخدمنا my مع habit و practice، و their مع habits.'),
            X.speaking('انطق الجملة مع تمييز صفات الملكية:', 'Your hard thing is your own, and my hard thing is mine.', 'أبرز your و my؛ لاحظ mine بدل my thing.')
          ],
          homework: 'اكتب خمس جمل عن أفراد أسرتك مستخدماً صفات الملكية المختلفة (my, his, her, our, their). ثم شاهد القصة الثامنة عند 04:12:02.'
        }),

        L('الحجر الأزرق: this / that / these / those', 'The Blue Stone: this / that / these / those', {
          story: { n: 9, t: 16853, titleEn: 'The Blue Stone', titleAr: 'الحجر الأزرق', book: 'Influence', rule: 'this / that / these / those' },
          objectives: [
            'استخدام this / these للأشياء القريبة و that / those للبعيدة.',
            'المطابقة بين اسم الإشارة والفعل: this is / these are / that is / those are.',
            'اختيار اسم الإشارة حسب العدد (مفرد/جمع) والمسافة.',
            'فهم لماذا قد يزيد السعر من قيمة الشيء في أعيننا.'
          ],
          sections: [
            S('أسماء الإشارة: قريب وبعيد، مفرد وجمع', [
              'أسماء الإشارة أربعة: this (هذا، قريب مفرد)، these (هذه، قريب جمع)، that (ذلك، بعيد مفرد)، those (تلك، بعيد جمع). نشير بها إلى الأشياء في المكان أو في الحديث.',
              'قاعدة المطابقة: this/that + is، و these/those + are: This is a stone. These are stones. That is a shop. Those are boxes. ولا نقول This stones أو These is.',
              'ونستخدم that أيضاً للإشارة إلى شيء ذُكر سابقاً أو إلى فكرة بعيدة: That was a mistake (تلك كانت غلطة). وهكذا يكون «القريب» و«البعيد» في المعنى لا في المكان فقط.'
            ]),
            S('قصة قصيرة: الحجر الأزرق', [
              'A woman is on vacation. She sees this blue stone in a small shop. "How much is this?" she asks. The seller is busy, so she writes the price on a note. There is a mistake: the number on the note is double. The woman looks at the stone again. The price is high, but the stone is beautiful. "I will take that one," she says, and she pays. She is happy. For her, the expensive stone is more beautiful than the cheap one.',
              'امرأة في إجازة. ترى هذا الحجر الأزرق في متجر صغير. تسأل: «كم سعر هذا؟» البائع مشغول، فيكتب السعر على ورقة. هناك خطأ: الرقم في الورقة مضاعف. تنظر المرأة إلى الحجر مرة أخرى. السعر مرتفع، لكن الحجر جميل. تقول: «سآخذ ذاك»، وتدفع. وهي سعيدة. بالنسبة إليها، الحجر الغالي أجمل من الرخيص.',
              'لاحظ: this للشيء القريب في يدها أو أمامها، these للجمع القريب، that/those للبعيد. والخطأ في السعر لم يمنعها من الشراء، بل ربما زاد جماله في عينها.'
            ])
          ],
          examples: [
            E('This is a blue stone.', 'هذا حجر أزرق.', 'مفرد قريب'),
            E('These stones are beautiful.', 'هذه الحجارة جميلة.', 'جمع قريب'),
            E('That is a small shop.', 'ذلك متجر صغير.', 'مفرد بعيد'),
            E('Those shops are closed.', 'تلك المتاجر مغلقة.', 'جمع بعيد'),
            E('That was a mistake.', 'كان ذلك خطأً.', 'that للشيء المذكور سابقاً')
          ],
          pron: [
            P('stone', '/stoʊn/', 'ستون', 'حركة /oʊ/ ثم n'),
            P('price', '/praɪs/', 'برايس', 'حركة مزدوجة /aɪ/ ثم /s/'),
            P('note', '/noʊt/', 'نوت', 'حركة /oʊ/ ثم t'),
            P('mistake', '/mɪˈsteɪk/', 'مِس-تيك', 'النبر على المقطع الثاني'),
            P('beautiful', '/ˈbjuːtɪfəl/', 'بيو-تِفِل', 'ثلاثة مقاطع والنبر على الأول')
          ],
          vocab: [
            V('stone', 'حجر', 'اسم', '/stoʊn/', 'The stone is blue and smooth.', 'الحجر أزرق وأملس.'),
            V('shop', 'متجر', 'اسم', '/ʃɑːp/', 'The shop is near the beach.', 'المتجر قرب الشاطئ.'),
            V('price', 'سعر', 'اسم', '/praɪs/', 'The price is too high.', 'السعر مرتفع جداً.'),
            V('note', 'ورقة مكتوبة / ملاحظة', 'اسم', '/noʊt/', 'She writes the price on a note.', 'تكتب السعر على ورقة.'),
            V('mistake', 'خطأ', 'اسم', '/mɪˈsteɪk/', 'There is a mistake in the number.', 'هناك خطأ في الرقم.'),
            V('double', 'مضاعف / يضاعف', 'صفة / فعل', '/ˈdʌbəl/', 'The price is double. الفعل: double the number.', 'السعر مضاعف.'),
            V('beautiful', 'جميل', 'صفة', '/ˈbjuːtɪfəl/', 'What a beautiful stone!', 'يا له من حجر جميل!'),
            V('buy', 'يشتري', 'فعل', '/baɪ/', 'I want to buy that one.', 'أريد شراء ذاك.')
          ],
          grammar: [
            G('أسماء الإشارة', 'this / that / these / those', [
              'this (هذا) للمفرد القريب، these (هذه) للجمع القريب. that (ذلك) للمفرد البعيد، those (تلك) للجمع البعيد.',
              'مع الفعل: This is a stone. These are stones. That is a shop. Those are boxes.',
              'قارن: this book (قريب مني) / that book (بعيد أو أشار إليه سابقاً).'
            ], [
              E('This is my ring. That is yours.', 'هذه خاتمي. ذاك خاتمك.', 'قريب/بعيد'),
              E('These stones are beautiful.', 'هذه الحجارة جميلة.', 'جمع قريب'),
              E('Those shops are closed.', 'تلك المتاجر مغلقة.', 'جمع بعيد')
            ])
          ],
          mistakes: [
            M('This stones are beautiful.', 'These stones are beautiful.', 'stones جمع فيحتاج these.'),
            M('These is my book.', 'This is my book.', 'المفرد this + is.'),
            M('That are my shoes.', 'Those are my shoes.', 'الجمع البعيد those + are.')
          ],
          dialogues: [
            DLG('في المتجر: الزبونة والبائع', 'زبونة تسأل عن سعر حجر أزرق، والبائع مشغول قليلاً.', [
              ['الزبونة', 'Excuse me, how much is this stone?', 'عذراً، كم سعر هذا الحجر؟'],
              ['البائع', 'Sorry, I am busy. There is a note on that table.', 'عذراً، أنا مشغول. توجد ورقة على تلك الطاولة.'],
              ['الزبونة', 'This price is high! Is it correct?', 'هذا السعر مرتفع! هل هو صحيح؟'],
              ['البائع', 'Oh, I am sorry. That was a mistake.', 'أوه، أنا آسف. كان ذلك خطأً.'],
              ['الزبونة', 'Don\'t worry. I like it. These small stones are pretty too.', 'لا تقلق. لقد أعجبني. هذه الحجارة الصغيرة جميلة أيضاً.'],
              ['البائع', 'Those are from Egypt. Do you want them?', 'تلك من مصر. هل تريدينها؟']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: ____ stones are beautiful. (جمع قريب)', ['This', 'That', 'These', 'Those'], 2, 'الجمع القريب يأخذ These.'),
            X.mcq('vocabulary', 'ما معنى «price»؟', ['سعر', 'حجر', 'خطأ', 'متجر'], 0, 'price = السعر، أي قيمة الشيء بالمال.'),
            X.fill('grammar', 'أكمل باسم الإشارة المناسب:', '____ is my book on the desk in front of me.', 'This', 'الشيء قريب أمامنا ومفرد، فنستخدم This.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['These', 'stones', 'are', 'very', 'beautiful.'], 'الترتيب: These + جمع + are + صفة.'),
            X.translate('ترجم إلى الإنجليزية: «تلك المتاجر مفتوحة، وهذه مغلقة.»', 'Those shops are open, and these are closed.', 'those للبعيد و these للقريب، وكلاهما جمع.', ['Those shops are open, and these shops are closed.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'This stone is beautiful, but that one is cheaper.', ['هذا الحجر جميل، لكن ذاك أرخص', 'هذا الحجر رخيص وذاك جميل', 'الحجران بنفس السعر', 'لا أحد يريد الحجر'], 0, 'this قريب و that بعيد، و cheaper = أرخص.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'This stones are beautiful.', 'These stones are beautiful.', 'stones جمع، فالصحيح These.'),
            X.writing('اكتب جملتين تصف فيهما أشياء قريبة وأخرى بعيدة في غرفتك: استخدم this/these و that/those.', 9, ['this', 'these', 'those'], 'This is my phone, and these are my keys. Those books over there are my sister\'s.', 'استخدمنا this مع phone (مفرد قريب)، و these مع keys (جمع قريب)، و those مع books (جمع بعيد).'),
            X.speaking('انطق الجملة مع التمييز بين this و that:', 'This stone is beautiful, but that one is cheaper.', 'أشر بيدك: قريب this /ðɪs/، بعيد that /ðæt/.')
          ],
          homework: 'امشِ في غرفتك واكتب ثماني جمل: أربعاً بـ this/these لما هو قريب، وأربعاً بـ that/those لما هو بعيد. ثم شاهد القصة التاسعة عند 04:40:53.'
        }),

        L('اليد اليسرى: have / has', 'The Left Hand: have / has', {
          story: { n: 10, t: 18561, titleEn: 'The Left Hand', titleAr: 'اليد اليسرى', book: 'The Art of Learning', rule: 'have / has' },
          objectives: [
            'استخدام have مع I / you / we / they و has مع he / she / it.',
            'تكوين النفي don\'t have / doesn\'t have والسؤال Do/Does ... have?',
            'وصف الملكية والقدرات: have a skill، has a strong hand.',
            'فهم فكرة التدريب على الجانب الضعيف حتى يصبح قوياً.'
          ],
          sections: [
            S('الملكية: have أم has؟', [
              'have تأتي مع I و you و we و they والجمع: I have two hands، They have a plan. و has تأتي مع he و she و it والاسم المفرد: She has a book، The boy has a dream.',
              'في النفي نستخدم don\'t have / doesn\'t have: I don\'t have time، He doesn\'t have a car. وبعد doesn\'t يأتي have دائماً في صورتها الأصلية لا has.',
              'وللسؤال: Do you have...? / Does she have...? والإجابة: Yes, I do / No, she doesn\'t. لاحظ أن have هنا تعني «يملك» أو «لديه»، وهي مختلفة عن be: She has a book (تملك كتاباً) ≠ She is a teacher (هي معلمة).'
            ]),
            S('قصة قصيرة: اليد اليسرى', [
              'A boy has a strong right hand and a weak left hand. He wants to improve his left hand, so he practices every day. At first, the left hand is very slow. But the brain learns from practice. After a year, he has two good hands. "The weak hand is not weak now," he says. "It has its own skill."',
              'ولد لديه يد يمنى قوية ويد يسرى ضعيفة. يريد تحسين يده اليسرى، فيتدرب كل يوم. في البداية تكون اليد اليسرى بطيئة جداً. لكن الدماغ يتعلم من التدريب. بعد سنة، تصبح لديه يدان جيدتان. يقول: «اليد الضعيفة ليست ضعيفة الآن. لديها مهارتها الخاصة».',
              'لاحظ: has مع he و it (اليد)، و have مع I و they. والنفي: he doesn\'t have.'
            ])
          ],
          examples: [
            E('I have two hands.', 'لدي يدان.', 'I + have'),
            E('He has a strong right hand.', 'لديه يد يمنى قوية.', 'he + has'),
            E('She has a good idea.', 'لديها فكرة جيدة.', 'she + has'),
            E('We have ten minutes.', 'لدينا عشر دقائق.', 'we + have'),
            E('Does she have a pen?', 'هل لديها قلم؟', 'Does + she + have')
          ],
          pron: [
            P('hand', '/hænd/', 'هاند', 'حركة /æ/ ثم nd'),
            P('strong', '/strɔːŋ/', 'سترونغ', 'حركة طويلة /ɔː/ ثم ng'),
            P('weak', '/wiːk/', 'ويك', 'حركة طويلة /iː/'),
            P('brain', '/breɪn/', 'برين', 'حركة مزدوجة /eɪ/'),
            P('improve', '/ɪmˈpruːv/', 'إم-پروڤ', 'النبر على الثاني')
          ],
          vocab: [
            V('hand', 'يد', 'اسم', '/hænd/', 'Wash your hands before eating.', 'اغسل يديك قبل الأكل.'),
            V('strong', 'قوي', 'صفة', '/strɔːŋ/', 'He is strong and fast.', 'هو قوي وسريع.'),
            V('weak', 'ضعيف', 'صفة', '/wiːk/', 'My left hand is weak.', 'يدي اليسرى ضعيفة.'),
            V('practice', 'يتدرب / تدريب', 'فعل / اسم', '/ˈpræktɪs/', 'She practices the piano every day.', 'تتدرب على البيانو كل يوم.'),
            V('brain', 'دماغ', 'اسم', '/breɪn/', 'The brain learns fast.', 'الدماغ يتعلم بسرعة.'),
            V('skill', 'مهارة', 'اسم', '/skɪl/', 'Writing is a useful skill.', 'الكتابة مهارة مفيدة.'),
            V('slow', 'بطيء', 'صفة', '/sloʊ/', 'The old computer is slow.', 'الحاسوب القديم بطيء.'),
            V('improve', 'يحسّن', 'فعل', '/ɪmˈpruːv/', 'Practice will improve your English.', 'التدريب سيحسّن لغتك الإنجليزية.')
          ],
          grammar: [
            G('have / has', 'have / has', [
              'have مع I / you / we / they والجمع: I have two hands. They have a plan.',
              'has مع he / she / it والاسم المفرد: She has a book. The boy has a dream.',
              'النفي: don\'t have / doesn\'t have. السؤال: Do you have...? Does she have...?'
            ], [
              E('I have a question.', 'لدي سؤال.', 'I + have'),
              E('He has a new bike.', 'لديه دراجة جديدة.', 'he + has'),
              E('Does she have a pen?', 'هل لديها قلم؟', 'Does + she + have')
            ])
          ],
          mistakes: [
            M('He have a strong hand.', 'He has a strong hand.', 'he يأخذ has.'),
            M('I has two books.', 'I have two books.', 'I يأخذ have.'),
            M('She doesn\'t has time.', 'She doesn\'t have time.', 'بعد doesn\'t نستخدم have (المصدر).')
          ],
          dialogues: [
            DLG('بين المعلم والطالب: سر التدريب', 'طالب يسأل معلمه عن سبب ضعف يده اليسرى.', [
              ['الطالب', 'Teacher, I have a question. Why is my left hand so weak?', 'أستاذ، لدي سؤال. لماذا يدي اليسرى ضعيفة جداً؟'],
              ['المعلم', 'Every person has a strong side and a weak side. That is normal.', 'لكل شخص جانب قوي وجانب ضعيف. هذا طبيعي.'],
              ['الطالب', 'But can I improve it?', 'لكن هل يمكنني تحسينها؟'],
              ['المعلم', 'Yes, you have a powerful brain. Practice a little every day.', 'نعم، لديك دماغ قوي. تدرب قليلاً كل يوم.'],
              ['الطالب', 'I have ten minutes every evening. Is that enough?', 'لدي عشر دقائق كل مساء. هل ذلك كافٍ؟'],
              ['المعلم', 'Ten minutes a day is great. Your weak hand has its own skill now!', 'عشر دقائق يومياً رائعة. يدك الضعيفة لديها مهارتها الآن!']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: She ____ a very good idea.', ['have', 'has', 'is', 'are'], 1, 'She مفرد غائب، فتأخذ has.'),
            X.mcq('vocabulary', 'ما معنى «improve»؟', ['يحسّن', 'يكسر', 'ينسى', 'ينام'], 0, 'improve = يجعل الشيء أفضل.'),
            X.fill('grammar', 'أكمل بالفعل الصحيح (have / has):', 'I ____ two brothers.', 'have', 'I يأخذ have دائماً.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['The', 'boy', 'has', 'a', 'strong', 'right', 'hand.'], 'الترتيب: فاعل مفرد + has + صفة + اسم.'),
            X.translate('ترجم إلى الإنجليزية: «لديها يد قوية، لكنها تتدرب كل يوم.»', 'She has a strong hand, but she practices every day.', 'She مفردة فتأخذ has، و practices فعل مضارع مع she.', ['She has a strong hand, but she practices daily.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'He has two hands, and he practices with both of them.', ['لديه يدان ويتدرب بكلتيهما', 'ليس لديه يدان', 'يتدرب بيد واحدة فقط', 'يكره التدريب'], 0, 'has two hands = لديه يدان، و both = كلتاهما.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'He have a strong left hand now.', 'He has a strong left hand now.', 'he يأخذ has.'),
            X.writing('اكتب جملتين عن مهارة لديك: استخدم have و has مع أشخاص مختلفين.', 8, ['have', 'has', 'skill'], 'I have a good memory, and my sister has a beautiful voice. Every skill has its own practice.', 'استخدمنا have مع I، و has مع sister و skill (مفرد).'),
            X.speaking('انطق الجملة بوضوح مع التمييز بين has و its:', 'My left hand has its own skill now.', 'has /hæz/ ثم its /ɪts/؛ لا تدمجهما.')
          ],
          homework: 'اكتب خمس جمل عن قدراتك وعن أشخاص في عائلتك باستخدام have / has (ومنها جملة منفية وجملة سؤال). ثم شاهد القصة العاشرة عند 05:09:21.'
        })
      ]
    },

    /* ================= a0-t3: الدورة الأولى — القصص 11–15 ================= */
    {
      id: 'a0-t3', slug: 'cycle-1-verbs', icon: 'clock', color: '#115E59',
      ar: 'الدورة الأولى: الأفعال الأولى', en: 'Cycle 1: First Verbs',
      desc: 'القصص 11–15 من الفيديو: المغسلة، ليس أنت، باب الفندق، الدعامة الحديدية، الصاروخ الرابع — مع المضارع البسيط ونفيه وأسئلته، والماضي المنتظم وغير المنتظم.',
      lessons: [
        L('المغسلة: المضارع البسيط', 'The Sink: Present Simple', {
          story: { n: 11, t: 20432, titleEn: 'The Sink', titleAr: 'المغسلة', book: 'Tiny Habits', rule: 'Present simple' },
          objectives: [
            'تكوين المضارع البسيط للعادات والحقائق اليومية.',
            'إضافة -s / -es مع he / she / it بشكل صحيح.',
            'استخدام ظروف التكرار (always, usually, never) والزمن الدوري (every day).',
            'وصف روتينك اليومي بجمل قصيرة مترابطة.'
          ],
          sections: [
            S('المضارع البسيط: عادات وحقائق', [
              'نستخدم المضارع البسيط (Present Simple) للتعبير عن العادات والأعمال المتكررة والحقائق الثابتة: I drink coffee every morning. Water boils at 100 degrees.',
              'التصريف: مع I / you / we / they نستخدم المصدر (wash, do, study)، ومع he / she / it نضيف s أو es: washes, does, studies. نضيف es بعد ch / sh / s / x / o (watches, washes, goes, does)، ونحوّل y بعد ساكن إلى ies (study → studies).',
              'ظروف التكرار: always, usually, often, sometimes, never تأتي قبل الفعل الأساسي (He usually walks)، و every day / every morning في نهاية الجملة.'
            ]),
            S('قصة قصيرة: المغسلة', [
              'Sam has a small habit. Every morning, he washes his hands in the sink. Then he does two push-ups. It is easy, so he never forgets. After a month, he does twenty push-ups every day. His friend asks him, "How do you do it?" Sam smiles: "I start small."',
              'لدى سام عادة صغيرة. كل صباح يغسل يديه في المغسلة. ثم يفعل تمريني ضغط. الأمر سهل، لذلك لا ينساه أبداً. بعد شهر، يفعل عشرين تمرين ضغط كل يوم. يسأله صديقه: «كيف تفعل ذلك؟» يبتسم سام: «أبدأ صغيراً».',
              'لاحظ: washes و does مع he (نضيف es)، و do مع I في السؤال، و start مع I في المصدر.'
            ])
          ],
          examples: [
            E('I wash my hands every morning.', 'أغسل يدي كل صباح.', 'I + المصدر'),
            E('He does two push-ups after that.', 'يفعل تمرينين بعد ذلك.', 'he + does'),
            E('She studies English every day.', 'تدرس الإنجليزية كل يوم.', 'study ← studies'),
            E('We never forget our small habits.', 'لا ننسى عاداتنا الصغيرة أبداً.', 'never + الفعل'),
            E('The sun rises in the east.', 'تشرق الشمس من الشرق.', 'حقيقة ثابتة')
          ],
          pron: [
            P('wash', '/wɑːʃ/', 'واش', 'حركة /ɑː/ ثم /ʃ/'),
            P('hands', '/hændz/', 'هاندز', 'حركة قصيرة /æ/ والنهاية /dz/'),
            P('push-up', '/ˈpʊʃʌp/', 'پوش-أپ', 'اسم مركّب والنبر على الأول'),
            P('habit', '/ˈhæbɪt/', 'هابِت', 'النبر على الأول'),
            P('sink', '/sɪŋk/', 'سينك', 'الـ n أنفية قبل k')
          ],
          vocab: [
            V('habit', 'عادة', 'اسم', '/ˈhæbɪt/', 'Reading is a good habit.', 'القراءة عادة جيدة.'),
            V('wash', 'يغسل', 'فعل', '/wɑːʃ/', 'Wash your hands, please.', 'اغسل يديك من فضلك.'),
            V('sink', 'مغسلة / حوض', 'اسم', '/sɪŋk/', 'The dishes are in the sink.', 'الأطباق في المغسلة.'),
            V('push-up', 'تمرين ضغط', 'اسم', '/ˈpʊʃʌp/', 'He does twenty push-ups.', 'يفعل عشرين تمرين ضغط.'),
            V('forget', 'ينسى', 'فعل', '/fərˈɡet/', 'I never forget my keys.', 'لا أنسى مفاتيحي أبداً.'),
            V('grow', 'ينمو / يكبر', 'فعل', '/ɡroʊ/', 'Small habits grow with time.', 'العادات الصغيرة تنمو مع الوقت.'),
            V('small', 'صغير', 'صفة', '/smɔːl/', 'Start with a small step.', 'ابدأ بخطوة صغيرة.'),
            V('easy', 'سهل', 'صفة', '/ˈiːzi/', 'This exercise is easy.', 'هذا التمرين سهل.')
          ],
          grammar: [
            G('المضارع البسيط', 'Present Simple', [
              'المثبت: I/you/we/they + المصدر. He/she/it + s/es.',
              'الحقائق: The sun rises in the east. والعادات: She drinks tea every night.',
              '-es بعد ch/sh/s/x/o: watches, washes, goes, does. و y بعد ساكن ← ies: study → studies.'
            ], [
              E('He washes his hands.', 'يغسل يديه.', 'wash + es'),
              E('They study at night.', 'يدرسون ليلاً.', 'they + المصدر')
            ])
          ],
          mistakes: [
            M('He wash his hands.', 'He washes his hands.', 'he/she/it تأخذ es بعد sh.'),
            M('She study English.', 'She studies English.', 'y بعد ساكن تصبح ies.'),
            M('I does my homework.', 'I do my homework.', 'I تأخذ المصدر do.')
          ],
          dialogues: [
            DLG('كيف تبدأ عادة صغيرة؟', 'صديق يسأل سام عن سر تمرينه اليومي.', [
              ['الصديق', 'How do you do twenty push-ups?', 'كيف تفعل عشرين تمرين ضغط؟'],
              ['سام', 'I start with two! I do them after I wash my hands.', 'أبدأ باثنين! أفعلها بعد أن أغسل يدي.'],
              ['الصديق', 'And you never forget?', 'وأنت لا تنسى أبداً؟'],
              ['سام', 'I never forget, because it is easy.', 'لا أنسى أبداً، لأن الأمر سهل.'],
              ['الصديق', 'Is it really that simple?', 'هل الأمر بهذه البساطة حقاً؟'],
              ['سام', 'Yes. Small habits grow every day.', 'نعم. العادات الصغيرة تنمو كل يوم.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: He ____ his hands every morning.', ['wash', 'washes', 'washing', 'washed'], 1, 'he يأخذ es بعد sh: washes.'),
            X.mcq('vocabulary', 'ما معنى «habit»؟', ['عادة', 'مغسلة', 'تمرين', 'هدية'], 0, 'habit = عادة تفعلها بانتظام.'),
            X.fill('grammar', 'أكمل بتصريف الفعل (study):', 'She ____ English every day.', 'studies', 'she تأخذ studies (y ← ies).'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['He', 'does', 'two', 'push-ups', 'every', 'morning.'], 'الترتيب: فاعل + فعل + مفعول + ظرف زمن.'),
            X.translate('ترجم إلى الإنجليزية: «أغسل يدي ثم أتدرب كل صباح.»', 'I wash my hands and then I practice every morning.', 'I تأخذ المصدر wash و practice، و then تربط الخطوتين.', ['I wash my hands, then I practice every morning.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'He does two push-ups after he washes his hands.', ['يفعل تمرينين بعد غسل يديه', 'يغسل يديه بعد التمرين', 'لا يتدرب أبداً', 'ينام بعد الغداء'], 0, 'after = بعد، والترتيب: يغسل ثم يتدرب.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'She study English every day.', 'She studies English every day.', 'y بعد ساكن تصبح ies مع she.'),
            X.writing('اكتب جملتين عن روتينك الصباحي مستخدماً المضارع البسيط.', 8, ['every', 'then'], 'Every morning, I drink water and eat breakfast. Then I study English for ten minutes.', 'استخدمنا every و then لترتيب الروتين، والأفعال في المضارع البسيط.'),
            X.speaking('انطق الجملة بوضوح مع تشديد الفعل الأول:', 'I wash my hands, and then I do two push-ups.', 'لا تنسَ صوت /z/ في hands، وأبرز wash ثم do.')
          ],
          homework: 'اكتب خمس جمل عن يومك العادي مرتّبة من الصباح إلى الليل، وراعِ إضافة s مع he/she/it إن تحدثت عن غيرك. ثم شاهد القصة الحادية عشرة عند 05:40:32.'
        }),

        L('ليس أنت: نفي المضارع البسيط', 'Not You: Present Simple Negative', {
          story: { n: 12, t: 22113, titleEn: 'Not You', titleAr: 'ليس أنت', book: 'Mindset', rule: 'Present simple negative' },
          objectives: [
            'تكوين النفي في المضارع البسيط بـ don\'t / doesn\'t + المصدر.',
            'معرفة أن doesn\'t تخص he/she/it وأن الفعل بعدها يبقى في المصدر.',
            'التعبير عن العادات التي لا نفعلها أو الأشياء التي لا نحبها.',
            'استخلاص درس القصة: الرفض لا يعني التوقف.'
          ],
          sections: [
            S('النفي: don\'t و doesn\'t', [
              'للنفي في المضارع البسيط نضيف don\'t (do not) مع I / you / we / they، و doesn\'t (does not) مع he / she / it: I don\'t play tennis. She doesn\'t like coffee.',
              'بعد doesn\'t يأتي الفعل في المصدر دون s: He doesn\'t play (وليس doesn\'t plays). لأن does تحمل علامة المفرد بالفعل.',
              'الأفعال الخاصة: I don\'t have time. / He doesn\'t have a car. (have تبقى كما هي بعد don\'t/doesn\'t).'
            ]),
            S('قصة قصيرة: ليس أنت', [
              'Michael loves basketball. He is very good, but one year he does not make the school team. He does not cry. He does not stop. He practices every day. His coach does not see a star at first, but Michael does not give up. Years later, he is one of the best players in the world.',
              'مايكل يحب كرة السلة. هو جيد جداً، لكن في أحد الأعوام لا ينضم إلى فريق المدرسة. لا يبكي. لا يتوقف. يتدرب كل يوم. مدربه لا يرى نجماً في البداية، لكن مايكل لا يستسلم. بعد سنوات، يصبح واحداً من أفضل اللاعبين في العالم.',
              'لاحظ: does not make / cry / stop / give up — كلها doesn\'t (does not) + المصدر. و don\'t مع I في الحديث عن نفسه.'
            ])
          ],
          examples: [
            E('I don\'t play basketball.', 'أنا لا ألعب كرة السلة.', 'I + don\'t'),
            E('He doesn\'t give up.', 'هو لا يستسلم.', 'he + doesn\'t'),
            E('She doesn\'t like coffee.', 'هي لا تحب القهوة.', 'doesn\'t + المصدر'),
            E('We don\'t have time today.', 'ليس لدينا وقت اليوم.', 'don\'t + have'),
            E('They don\'t stop practicing.', 'هم لا يتوقفون عن التدريب.', 'they + don\'t')
          ],
          pron: [
            P('doesn\'t', '/ˈdʌzənt/', 'دَزِنت', 'النبر على الأول، والنهاية /zənt/'),
            P('don\'t', '/doʊnt/', 'دونت', 'حركة /oʊ/ ثم nt'),
            P('cry', '/kraɪ/', 'كراي', 'حركة مزدوجة /aɪ/'),
            P('coach', '/koʊtʃ/', 'كوتش', 'حركة /oʊ/ ثم /tʃ/'),
            P('give up', '/ɡɪv ʌp/', 'گِڤ أپ', 'تعبير مركب بمعنى يستسلم')
          ],
          vocab: [
            V('cry', 'يبكي', 'فعل', '/kraɪ/', 'The baby cries every night.', 'يبكي الطفل كل ليلة.'),
            V('stop', 'يتوقف', 'فعل', '/stɑːp/', 'Please stop talking.', 'توقف عن الكلام من فضلك.'),
            V('practice', 'يتدرّب', 'فعل / اسم', '/ˈpræktɪs/', 'He practices every day.', 'يتدرب كل يوم.'),
            V('coach', 'مدرب', 'اسم', '/koʊtʃ/', 'The coach is very strict.', 'المدرب صارم جداً.'),
            V('team', 'فريق', 'اسم', '/tiːm/', 'Our team won the game.', 'فاز فريقنا بالمباراة.'),
            V('give up', 'يستسلم', 'تعبير', '/ɡɪv ʌp/', 'Never give up on your dream.', 'لا تستسلم لحلمك أبداً.'),
            V('player', 'لاعب', 'اسم', '/ˈpleɪər/', 'He is a talented player.', 'هو لاعب موهوب.'),
            V('best', 'الأفضل', 'صفة', '/best/', 'She is the best in the class.', 'هي الأفضل في الصف.')
          ],
          grammar: [
            G('نفي المضارع البسيط', 'Present Simple: Negative', [
              'don\'t + المصدر مع I/you/we/they: I don\'t know.',
              'doesn\'t + المصدر مع he/she/it: He doesn\'t know. (بدون s على الفعل)',
              'لا نستخدم not وحدها مع الفعل العادي: He not know ✗ → He doesn\'t know ✓.'
            ], [
              E('She doesn\'t work on Friday.', 'لا تعمل يوم الجمعة.', 'doesn\'t + work'),
              E('They don\'t live here.', 'هم لا يعيشون هنا.', 'don\'t + live')
            ])
          ],
          mistakes: [
            M('He doesn\'t plays football.', 'He doesn\'t play football.', 'بعد doesn\'t يأتي المصدر بدون s.'),
            M('I not like tea.', 'I don\'t like tea.', 'النفي يحتاج don\'t قبل الفعل.'),
            M('She don\'t work here.', 'She doesn\'t work here.', 'she تأخذ doesn\'t.')
          ],
          dialogues: [
            DLG('حوار مع المدرب', 'لاعب شاب لم ينضم للفريق هذا العام.', [
              ['اللاعب الشاب', 'I don\'t make the team this year.', 'لم أنضم إلى الفريق هذا العام.'],
              ['المدرب', 'You don\'t stop. You practice more.', 'أنت لا تتوقف. تتدرب أكثر.'],
              ['اللاعب الشاب', 'But I don\'t play in the games.', 'لكني لا ألعب في المباريات.'],
              ['المدرب', 'You don\'t play now, but you don\'t give up.', 'لا تلعب الآن، لكنك لا تستسلم.'],
              ['اللاعب الشاب', 'OK. I don\'t cry. I practice every day.', 'حسناً. لا أبكي. أتدرب كل يوم.'],
              ['المدرب', 'That is why one day you don\'t lose so easily.', 'لهذا لن تخسر بسهولة يوماً ما.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: He ____ give up.', ['don\'t', 'doesn\'t', 'isn\'t', 'not'], 1, 'he يأخذ doesn\'t في النفي.'),
            X.mcq('vocabulary', 'ما معنى «give up»؟', ['يستسلم / يتوقف', 'يبدأ', 'يفوز', 'يضحك'], 0, 'give up = يستسلم أو يتوقف عن المحاولة.'),
            X.fill('grammar', 'أكمل بالنفي الصحيح (don\'t / doesn\'t):', 'I ____ like coffee.', 'don\'t', 'I تأخذ don\'t.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['She', 'doesn\'t', 'play', 'tennis', 'on', 'Friday.'], 'الترتيب: فاعل + doesn\'t + مصدر + مفعول + زمن.'),
            X.translate('ترجم إلى الإنجليزية: «هو لا يتوقف عن التدريب.»', 'He doesn\'t stop practicing.', 'he → doesn\'t، والفعل stop في المصدر.', ['He does not stop practicing.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'Michael doesn\'t make the team, but he doesn\'t stop.', ['لم ينضم مايكل للفريق لكنه لم يتوقف', 'انضم مايكل للفريق فوراً', 'مايكل توقف عن اللعب', 'مايكل يكره التدريب'], 0, 'doesn\'t make = لم ينضم، و doesn\'t stop = لم يتوقف.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'She don\'t work here.', 'She doesn\'t work here.', 'she تأخذ doesn\'t لا don\'t.'),
            X.writing('اكتب جملتين عن أشياء لا تفعلها في الصباح مستخدماً don\'t و doesn\'t.', 8, ['don\'t', 'doesn\'t'], 'I don\'t drink coffee in the morning. My brother doesn\'t eat breakfast, but he doesn\'t miss lunch.', 'استخدمنا don\'t مع I، و doesn\'t مع brother (مفرد غائب).'),
            X.speaking('انطق الجملة بوضوح مع تشديد doesn\'t:', 'He doesn\'t stop, and he doesn\'t give up.', 'النفي مهم: أبرز doesn\'t؛ لا تقلها كأنها do.')
          ],
          homework: 'اكتب خمس جمل: ثلاثاً عما لا تفعله واثنتين عما لا يفعله شخص آخر (doesn\'t). ثم شاهد القصة الثانية عشرة عند 06:08:33.'
        }),

        L('باب الفندق: أسئلة المضارع البسيط', 'The Hotel Door: Present Simple Questions', {
          story: { n: 13, t: 23832, titleEn: 'The Hotel Door', titleAr: 'باب الفندق', book: 'Alibaba', rule: 'Present simple questions' },
          objectives: [
            'تكوين أسئلة نعم/لا في المضارع البسيط بـ Do / Does.',
            'طرح أسئلة Wh (What / Where / When / Why / How) مع do / does.',
            'الإجابة القصيرة الصحيحة: Yes, I do / No, she doesn\'t.',
            'إجراء حوار قصير مع سائح بالإنجليزية.'
          ],
          sections: [
            S('السؤال: هل؟ وماذا؟', [
              'أسئلة نعم/لا تبدأ بـ Do أو Does: Do you speak English? Does she work here? والفعل بعدها في المصدر دائماً.',
              'الإجابة المختصرة: Yes, I do. / No, he doesn\'t. ولا نعيد الفعل كاملاً غالباً: نقول Yes, I do وليس Yes, I speak English.',
              'أسئلة Wh: كلمة السؤال + do/does + فاعل + مصدر: Where do you live? What does she want? Why does he study English?'
            ]),
            S('قصة قصيرة: باب الفندق', [
              'Jack Ma is a young boy in Hangzhou. He wants to learn English, but his town has few teachers. So he goes to the places where tourists walk, near a hotel. Do the tourists speak English? Yes, they do. Does he ask them questions? Yes, he does. Every morning, he stands near the hotel door and talks to visitors. He does not get money, but he gets something better: free English practice, hour after hour, for years.',
              'جاك ما فتى صغير في هانغتشو. يريد تعلم الإنجليزية، لكن مدينته فيها معلمون قليلون. لذلك يذهب إلى الأماكن التي يمشي فيها السياح، قرب فندق. هل يتحدث السياح الإنجليزية؟ نعم. هل يسألهم أسئلة؟ نعم. كل صباح يقف قرب باب الفندق ويتحدث مع الزوار. لا يحصل على مال، لكنه يحصل على شيء أفضل: تدريب مجاني على الإنجليزية، ساعة بعد ساعة، لسنوات.',
              'لاحظ: Do the tourists speak...? / Does he ask...? الأسئلة بـ Do مع الجمع و Does مع المفرد، والفعل بعدها في المصدر.'
            ])
          ],
          examples: [
            E('Do you speak English?', 'هل تتحدث الإنجليزية؟', 'Do + you + مصدر'),
            E('Does he work at the hotel?', 'هل يعمل في الفندق؟', 'Does + he + مصدر'),
            E('Where do you come from?', 'من أين أنت؟', 'Wh + do + you'),
            E('What does she want to eat?', 'ماذا تريد أن تأكل؟', 'Wh + does + she'),
            E('Why does he practice every day?', 'لماذا يتدرب كل يوم؟', 'Wh + does + he')
          ],
          pron: [
            P('tourists', '/ˈtʊrɪsts/', 'تورِستس', 'النبر على الأول، ومجموعة سواكن في النهاية'),
            P('speak', '/spiːk/', 'سپيك', 'حركة طويلة /iː/'),
            P('hotel', '/hoʊˈtel/', 'هو-تيل', 'النبر على المقطع الثاني'),
            P('practice', '/ˈpræktɪs/', 'پراك-تِس', 'النبر على الأول'),
            P('visitor', '/ˈvɪzɪtər/', 'ڤي-زِ-تَر', 'ثلاثة مقاطع، النبر على الأول')
          ],
          vocab: [
            V('tourist', 'سائح', 'اسم', '/ˈtʊrɪst/', 'Many tourists visit the city in summer.', 'يزور المدينة سياح كثيرون في الصيف.'),
            V('hotel', 'فندق', 'اسم', '/hoʊˈtel/', 'We stayed in a small hotel.', 'نزلنا في فندق صغير.'),
            V('speak', 'يتحدث', 'فعل', '/spiːk/', 'Do you speak English?', 'هل تتحدث الإنجليزية؟'),
            V('practice', 'تدريب / يتدرب', 'اسم / فعل', '/ˈpræktɪs/', 'Practice is the key to progress.', 'التدريب مفتاح التقدم.'),
            V('visitor', 'زائر', 'اسم', '/ˈvɪzɪtər/', 'The visitors are from many countries.', 'الزوار من بلدان كثيرة.'),
            V('free', 'مجاني / حر', 'صفة', '/friː/', 'The lesson is free.', 'الدرس مجاني.'),
            V('guide', 'مرشد', 'اسم', '/ɡaɪd/', 'He works as a guide in the old city.', 'يعمل مرشداً في المدينة القديمة.'),
            V('question', 'سؤال', 'اسم', '/ˈkwestʃən/', 'Can I ask you a question?', 'هل يمكنني أن أسألك سؤالاً؟')
          ],
          grammar: [
            G('أسئلة المضارع البسيط', 'Present Simple: Questions', [
              'Do + I/you/we/they + المصدر؟ Does + he/she/it + المصدر؟',
              'الإجابة: Yes, I do. / No, she doesn\'t.',
              'Wh + do/does + فاعل + مصدر: Where do you live? Why does he study?'
            ], [
              E('Do they live in Cairo?', 'هل يعيشون في القاهرة؟', 'Do + they'),
              E('Where does she work?', 'أين تعمل؟', 'Where + does + she')
            ])
          ],
          mistakes: [
            M('Does he speaks English?', 'Does he speak English?', 'بعد Does يأتي المصدر بدون s.'),
            M('Do she like tea?', 'Does she like tea?', 'she تأخذ Does في السؤال.'),
            M('Where you live?', 'Where do you live?', 'سؤال Wh يحتاج do قبل الفاعل.')
          ],
          dialogues: [
            DLG('جاك ما وسائح', 'جاك الشاب يقترب من سائح ليتدرب على الإنجليزية.', [
              ['جاك', 'Hello! Do you speak English?', 'مرحباً! هل تتحدث الإنجليزية؟'],
              ['السائح', 'Yes, I do. Do you need help?', 'نعم. هل تحتاج مساعدة؟'],
              ['جاك', 'I practice English. Where do you come from?', 'أتدرب على الإنجليزية. من أين أنت؟'],
              ['السائح', 'I come from Canada. Does your school teach English?', 'أنا من كندا. هل تعلّمك مدرستك الإنجليزية؟'],
              ['جاك', 'Not much. Why do you ask?', 'ليس كثيراً. لماذا تسأل؟'],
              ['السائح', 'Because your English is good! You practice a lot, right?', 'لأن إنجليزيتك جيدة! أنت تتدرب كثيراً، صحيح؟']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: ____ she work here?', ['Do', 'Does', 'Is', 'Are'], 1, 'she مفرد غائب، فالسؤال يبدأ بـ Does.'),
            X.mcq('vocabulary', 'ما معنى «free» في «free English practice»؟', ['مجاني', 'حر الطقس', 'سريع', 'صعب'], 0, 'free هنا تعني مجاني بلا مقابل مالي.'),
            X.fill('grammar', 'أكمل بالسؤال الصحيح (Do / Does):', '____ you speak English?', 'Do', 'you تأخذ Do في السؤال.'),
            X.order('رتّب الكلمات لتكوين سؤال صحيح:', ['Where', 'do', 'you', 'come', 'from?'], 'سؤال Wh: أداة + do + فاعل + مصدر.'),
            X.translate('ترجم إلى الإنجليزية: «ماذا تريد أن تتعلم؟»', 'What do you want to learn?', 'What + do + you + المصدر want + learn.', ['What would you like to learn?']),
            X.listen('استمع وحدد المعنى الصحيح:', 'Do you speak English? Yes, I do.', ['هل تتحدث الإنجليزية؟ نعم', 'هل تتحدث العربية؟ لا', 'أين تعيش؟', 'ماذا تريد؟'], 0, 'Do you speak...? سؤال، و Yes, I do إجابة مختصرة مثبتة.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'Does he speaks English?', 'Does he speak English?', 'بعد Does نستخدم المصدر speak بدون s.'),
            X.writing('اكتب سؤالين بالإنجليزية: واحداً لصديقك وواحداً عن شخص آخر (he/she) باستخدام do/does.', 9, ['do', 'does'], 'Do you like English music? Does your sister study English too?', 'استخدمنا Do مع you، و Does مع sister (مفرد غائب).'),
            X.speaking('اطرح السؤال بابتسامة، ثم أجب:', 'Do you speak English? Yes, I do!', 'اجعل نبرة السؤال صاعدة في النهاية، والجواب واثقاً.')
          ],
          homework: 'اكتب حواراً قصيراً (6 أسطر) بينك وبين سائح: تحية، سؤال عن بلده، سؤال عن لغته، وردّ. ثم شاهد القصة الثالثة عشرة عند 06:37:12.'
        }),

        L('الدعامة الحديدية: الماضي البسيط (الأفعال المنتظمة)', 'The Brace: Past Simple (Regular Verbs)', {
          story: { n: 14, t: 25466, titleEn: 'The Brace', titleAr: 'الدعامة الحديدية', book: 'Mindset', rule: 'Past simple regular verbs' },
          objectives: [
            'تكوين الماضي البسيط للأفعال المنتظمة بإضافة -ed.',
            'تطبيق قواعد الإملاء: -d بعد e، y ← ied، مضاعفة الحرف الأخير.',
            'التمييز بين نطق -ed الثلاثة: /t/ و /d/ و /ɪd/.',
            'سرد أحداث ماضية بالترتيب.'
          ],
          sections: [
            S('الماضي: الفعل + ed', [
              'للأفعال المنتظمة نضيف ed: play → played، work → worked. وإذا انتهى الفعل بحرف e نضيف d فقط: live → lived. وإذا انتهى بحرف ساكن ثم y نحوّل y إلى ied: study → studied. ونضاعف الحرف الأخير في الأفعال القصيرة: stop → stopped، plan → planned.',
              'نطق -ed ثلاثة أنماط: /t/ بعد الأصوات المهموسة (worked, stopped, watched)، و /d/ بعد الأصوات المجهورة والحركات (played, lived)، و /ɪd/ إذا انتهى الفعل بصوت t أو d (wanted, needed, visited).',
              'تذكّر: في الماضي لا يتغير الفعل مع الضمير: I worked / she worked / they worked كلها واحدة.'
            ]),
            S('قصة قصيرة: الدعامة الحديدية', [
              'Wilma was a small child with weak legs. She used a brace to walk. Every day, her family helped her, and she exercised for hours. She walked slowly, but she never stopped. Years later, she joined a running team and trained hard. In 1960, she competed in the Olympic Games and won three gold medals. The little girl with the brace became the fastest woman in the world.',
              'كانت ويلما طفلة صغيرة بسيقان ضعيفة. استخدمت دعامة للمشي. كل يوم ساعدتها عائلتها، وتدربت لساعات. مشت ببطء، لكنها لم تتوقف أبداً. بعد سنوات، انضمت إلى فريق للجري وتدربت بجد. في عام 1960، شاركت في الألعاب الأولمبية وفازت بثلاث ميداليات ذهبية. الفتاة الصغيرة التي كانت ترتدي الدعامة أصبحت أسرع امرأة في العالم.',
              'لاحظ: used و helped و exercised و walked و stopped و joined و trained و competed كلها ماضٍ منتظم بـ ed، أما won فهي شاذة (درسها يأتي لاحقاً).'
            ])
          ],
          examples: [
            E('She used a brace.', 'استخدمت دعامة.', 'use → used'),
            E('Her family helped her every day.', 'ساعدتها عائلتها كل يوم.', 'help → helped'),
            E('She practiced for hours.', 'تدربت لساعات.', 'practice → practiced'),
            E('She studied hard, and she stopped at nothing.', 'درست بجد، ولم تتوقف عند شيء.', 'stop → stopped'),
            E('She won three gold medals.', 'فازت بثلاث ميداليات ذهبية.', 'فعل شاذ: win → won')
          ],
          pron: [
            P('used', '/juːzd/', 'يوزد', 'use ← used تُنطق /juːzd/ (النهاية /d/ بعد z)'),
            P('helped', '/helpt/', 'هيلپت', 'النهاية /t/ بعد p المهموسة'),
            P('practiced', '/ˈpræktɪst/', 'پراك-تِست', 'النهاية /t/'),
            P('studied', '/ˈstʌdid/', 'ستَدِيد', 'النهاية /d/ بعد حركة'),
            P('stopped', '/stɑːpt/', 'ستاپت', 'دبل p ثم /t/')
          ],
          vocab: [
            V('brace', 'دعامة', 'اسم', '/breɪs/', 'She wore a brace on her leg.', 'كانت ترتدي دعامة على ساقها.'),
            V('leg', 'ساق', 'اسم', '/leɡ/', 'My leg hurts after the run.', 'تؤلمني ساقي بعد الجري.'),
            V('weak', 'ضعيف', 'صفة', '/wiːk/', 'His legs were weak, but his will was strong.', 'كانت ساقاه ضعيفتين، لكن إرادته قوية.'),
            V('exercise', 'يتدرب / تمرين', 'فعل / اسم', '/ˈeksərsaɪz/', 'She exercised every morning.', 'كانت تتدرب كل صباح.'),
            V('medal', 'ميدالية', 'اسم', '/ˈmedəl/', 'He won a gold medal.', 'فاز بميدالية ذهبية.'),
            V('run', 'يجري / يركض', 'فعل', '/rʌn/', 'She runs very fast.', 'تجري بسرعة كبيرة.'),
            V('team', 'فريق', 'اسم', '/tiːm/', 'She joined the running team.', 'انضمت إلى فريق الجري.'),
            V('strong', 'قوي', 'صفة', '/strɔːŋ/', 'Your mind is stronger than you think.', 'عقلك أقوى مما تظن.')
          ],
          grammar: [
            G('الماضي البسيط: الأفعال المنتظمة', 'Past Simple: Regular Verbs', [
              'التكوين: الفعل + ed: liked، played، worked.',
              'الإملاء: e + d (lived)، y ساكنة ← ied (studied)، مضاعفة الحرف (stopped، planned).',
              'النطق: /t/ بعد الأصوات المهموسة (helped)، /d/ بعد المجهورة (played)، /ɪd/ بعد t أو d (wanted).'
            ], [
              E('She exercised every morning.', 'كانت تتدرب كل صباح.', 'exercise → exercised'),
              E('They planned a big trip.', 'خططوا لرحلة كبيرة.', 'مضاعفة n')
            ])
          ],
          mistakes: [
            M('She studyed hard.', 'She studied hard.', 'y بعد ساكن تتحول إلى ied.'),
            M('He stoped training.', 'He stopped training.', 'نضاعف p قبل ed لأن المقطع قصير مشدد.'),
            M('They playd football.', 'They played football.', 'نضيف ed كاملة: played.')
          ],
          dialogues: [
            DLG('ويلما وأختها', 'ويلما الصغيرة تتحدث مع أختها بعد التدريب اليومي.', [
              ['الأخت', 'Can you walk today?', 'هل تستطيعين المشي اليوم؟'],
              ['ويلما', 'I walked to the door and back!', 'مشيت إلى الباب وعدت!'],
              ['الأخت', 'You exercised for an hour. You are so strong!', 'تدربت لساعة. أنت قوية جداً!'],
              ['ويلما', 'I cried a little, but I didn\'t stop.', 'بكيت قليلاً، لكنني لم أتوقف.'],
              ['الأخت', 'One day you will run without the brace.', 'يوماً ما ستجربين دون الدعامة.'],
              ['ويلما', 'I practiced every day, so maybe I will!', 'تدربت كل يوم، لذا ربما نعم!']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'ما ماضي «study»؟', ['studyed', 'studied', 'studed', 'studies'], 1, 'y بعد ساكن تتحول إلى ied: studied.'),
            X.mcq('vocabulary', 'ما معنى «brace» في القصة؟', ['دعامة طبية', 'حقيبة', 'حذاء رياضي', 'ميدالية'], 0, 'brace = دعامة تُلبس لدعم الساق.'),
            X.fill('grammar', 'أكمل بماضي الفعل (practice):', 'She ____ hard every day.', 'practiced', 'practice + d: practiced.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['She', 'stopped', 'at', 'nothing.'], 'الترتيب: فاعل + ماضٍ + حرف جر + مفعول.'),
            X.translate('ترجم إلى الإنجليزية: «تدربت لساعات وفازت بثلاث ميداليات.»', 'She practiced for hours and won three medals.', 'practice → practiced (منتظم)، win → won (شاذ).', ['She trained for hours and won three medals.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'She used a brace, but she never stopped.', ['استخدمت دعامة لكنها لم تتوقف أبداً', 'توقفت بعد شهر', 'لم تستخدم دعامة', 'فازت دون تدريب'], 0, 'used = استخدمت، و never stopped = لم تتوقف أبداً.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'She studyed every day.', 'She studied every day.', 'y بعد ساكن ← ied: studied.'),
            X.writing('اكتب ثلاث جمل عن يوم أمس مستخدماً أفعالاً منتظمة في الماضي (played, walked, studied...).', 9, ['yesterday', 'played', 'walked'], 'Yesterday I walked to school and played football with my friends. I studied English for one hour, and then I watched a film.', 'استخدمنا walked و played و studied و watched، وكلها ماضٍ منتظم.'),
            X.speaking('انطق الجملة مع الانتباه إلى نهايات -ed:', 'She practiced, she walked, and she never stopped.', 'practiced /t/، walked /t/، stopped /t/؛ لا تنطقها /ɪd/.')
          ],
          homework: 'اكتب ست جمل عن يومك أمس بأفعال منتظمة، ثم ضع خطاً تحت كل -ed وانطقها وحدد إن كانت /t/ أو /d/ أو /ɪd/. ثم شاهد القصة الرابعة عشرة عند 07:04:26.'
        }),

        L('الصاروخ الرابع: الماضي البسيط (الأفعال الشاذة)', 'The Fourth Rocket: Past Simple (Irregular Verbs)', {
          story: { n: 15, t: 28980, titleEn: 'The Fourth Rocket', titleAr: 'الصاروخ الرابع', book: 'Elon Musk', rule: 'Past simple irregular verbs' },
          objectives: [
            'التعرف على الأفعال الشاذة في الماضي وحفظ أشهرها.',
            'التمييز بين المنتظم (-ed) والشاذ (صيغة خاصة).',
            'سرد قصة الصاروخ الرابع بالترتيب.',
            'استخدام didn\'t + المصدر في النفي مع الشاذ والمنتظم.'
          ],
          sections: [
            S('الماضي الشاذ: تُحفظ ولا تُقاس', [
              'كثير من الأفعال الشائعة لا تأخذ ed: go → went، see → saw، have → had، do → did، make → made، come → came، take → took، give → gave، win → won، lose → lost، say → said، build → built، fly → flew.',
              'لا توجد قاعدة واحدة، فالأفضل حفظها في مجموعات أو داخل جمل قصيرة. جدول الأفعال في التطبيق يساعدك.',
              'النفي مع الشاذ والمنتظم واحد: did not (didn\'t) + المصدر: He didn\'t go. They didn\'t win.'
            ]),
            S('قصة قصيرة: الصاروخ الرابع', [
              'Elon Musk and his team built a rocket. They launched it, and it failed. They built another rocket, and it failed again. They tried a third time, and it failed. Many people said, "Stop." But Musk did not stop. They built a fourth rocket. It flew into space and reached orbit. Musk said, "We won." He spent a lot of money, and he lost hope sometimes, but he did not give up.',
              'إيلون ماسك وفريقه بنوا صاروخاً. أطلقوه، ففشل. بنوا صاروخاً آخر، ففشل مرة أخرى. حاولوا مرة ثالثة، ففشل. قال كثير من الناس: «توقفوا». لكن ماسك لم يتوقف. بنوا صاروخاً رابعاً. طار إلى الفضاء ووصل إلى المدار. قال ماسك: «فزنا». أنفق مالاً كثيراً، وفقد الأمل أحياناً، لكنه لم يستسلم.',
              'لاحظ: built و flew و won و said و spent و lost كلها ماضٍ شاذ، بينما launched و reached منتظمتان بـ ed.'
            ])
          ],
          examples: [
            E('They built a rocket.', 'بنوا صاروخاً.', 'build → built'),
            E('It flew into space.', 'طار إلى الفضاء.', 'fly → flew'),
            E('Musk said, "We won!"', 'قال ماسك: «فزنا!»', 'say → said / win → won'),
            E('He spent a lot of money.', 'أنفق مالاً كثيراً.', 'spend → spent'),
            E('They didn\'t give up.', 'لم يستسلموا.', 'didn\'t + المصدر')
          ],
          pron: [
            P('rocket', '/ˈrɑːkɪt/', 'را-كِت', 'النبر على الأول'),
            P('built', '/bɪlt/', 'بِلت', 'حركة قصيرة /ɪ/ ثم lt'),
            P('flew', '/fluː/', 'فلو', 'حركة طويلة /uː/'),
            P('won', '/wʌn/', 'وَن', 'تُنطق مثل one تماماً'),
            P('lost', '/lɔːst/', 'لوست', 'حركة طويلة /ɔː/ ثم st')
          ],
          vocab: [
            V('rocket', 'صاروخ', 'اسم', '/ˈrɑːkɪt/', 'The rocket flew into space.', 'طار الصاروخ إلى الفضاء.'),
            V('launch', 'يطلق', 'فعل', '/lɔːntʃ/', 'They launched the rocket at noon.', 'أطلقوا الصاروخ عند الظهر.'),
            V('fail', 'يفشل', 'فعل', '/feɪl/', 'The first try failed.', 'فشلت المحاولة الأولى.'),
            V('team', 'فريق', 'اسم', '/tiːm/', 'The team worked all night.', 'عمل الفريق طوال الليل.'),
            V('space', 'فضاء', 'اسم', '/speɪs/', 'He dreams of travel in space.', 'يحلم بالسفر في الفضاء.'),
            V('win', 'يفوز', 'فعل', '/wɪn/', 'They won after many tries.', 'فازوا بعد محاولات كثيرة.'),
            V('lose', 'يخسر', 'فعل', '/luːz/', 'Don\'t lose hope.', 'لا تفقد الأمل.'),
            V('try', 'يحاول', 'فعل', '/traɪ/', 'Try again tomorrow.', 'حاول غداً مرة أخرى.')
          ],
          grammar: [
            G('أشهر الأفعال الشاذة', 'Common Irregular Verbs', [
              'go → went، see → saw، have → had، do → did، make → made، come → came، take → took، give → gave.',
              'win → won، lose → lost، say → said، build → built، fly → flew، buy → bought، eat → ate، write → wrote.',
              'النفي: didn\'t + المصدر (didn\'t fly). السؤال: Did they win?'
            ], [
              E('She went home early.', 'ذهبت إلى البيت مبكراً.', 'go → went'),
              E('He bought a new car.', 'اشترى سيارة جديدة.', 'buy → bought')
            ])
          ],
          mistakes: [
            M('They builded a rocket.', 'They built a rocket.', 'build فعل شاذ: built.'),
            M('It flied into space.', 'It flew into space.', 'fly فعل شاذ: flew.'),
            M('They didn\'t won.', 'They didn\'t win.', 'بعد didn\'t يأتي المصدر win.')
          ],
          dialogues: [
            DLG('قبل الإطلاق: ماسك والمهندس', 'فريق الصاروخ يستعد لإطلاق المحاولة الرابعة.', [
              ['ماسك', 'We launch the fourth rocket tomorrow.', 'نطلق الصاروخ الرابع غداً.'],
              ['المهندس', 'The first three failed...', 'الصواريخ الثلاثة الأولى فشلت...'],
              ['ماسك', 'They failed, but they taught us. We built something better.', 'فشلت، لكنها علّمتنا. بنينا شيئاً أفضل.'],
              ['المهندس', 'And if this one fails?', 'وإذا فشل هذا؟'],
              ['ماسك', 'Then we try again. But I believe it won\'t.', 'فسنحاول مجدداً. لكني أعتقد أنه لن يفشل.'],
              ['المهندس', 'OK. Let\'s do it.', 'حسناً. لنفعلها.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'ما ماضي «fly»؟', ['flied', 'flew', 'flown', 'flyed'], 1, 'fly فعل شاذ: flew.'),
            X.mcq('vocabulary', 'ما معنى «fail»؟', ['يفشل', 'يفوز', 'يطير', 'يبني'], 0, 'fail = يفشل، عكس succeed.'),
            X.fill('grammar', 'أكمل بماضي الفعل (build):', 'They ____ a new rocket last year.', 'built', 'build فعل شاذ: built.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['The', 'fourth', 'rocket', 'flew', 'into', 'space.'], 'الترتيب: فاعل + ماضٍ شاذ + حرف جر + مكان.'),
            X.translate('ترجم إلى الإنجليزية: «لم يستسلموا، فبنوا صاروخاً رابعاً.»', 'They didn\'t give up, so they built a fourth rocket.', 'بعد didn\'t نستخدم give في المصدر، وبنى فعل شاذ build → built.', ['They did not give up, and they built a fourth rocket.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'The first three rockets failed, but the fourth one won.', ['فشلت الصواريخ الثلاثة الأولى لكن الرابع نجح', 'نجحت الصواريخ الأربعة', 'لم يبنوا أي صاروخ', 'توقفوا بعد الفشل'], 0, 'the fourth one won = نجح الرابع.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'It flied into space.', 'It flew into space.', 'fly فعل شاذ: flew وليس flied.'),
            X.writing('اكتب ثلاث جمل عن يوم مهم في حياتك مستخدماً أفعالاً ماضية شاذة (went, saw, had, made...).', 9, ['went', 'saw', 'had'], 'Last year I went to my grandfather\'s house. I saw my cousins, and we had a big dinner together.', 'استخدمنا went (go)، saw (see)، و had (have) وكلها شاذة.'),
            X.speaking('انطق الجملة بإيقاع القصة: فشل، ثم فشل، ثم نجح:', 'They built it, it flew, and they won.', 'أبرز built و flew و won؛ لاحظ أن flew /fluː/ و won /wʌn/.')
          ],
          homework: 'اكتب قائمة بعشرة أفعال شائعة مع ماضيها الشاذ (مثل go → went)، ثم اكتب خمس جمل عنها. ثم شاهد القصة الخامسة عشرة عند 08:03:00.'
        })
      ]
    },

    /* ================= a0-t4: الدورة الأولى — القصص 16–20 ================= */
    {
      id: 'a0-t4', slug: 'cycle-1-negatives-modals', icon: 'chat', color: '#134E4A',
      ar: 'الدورة الأولى: النفي والمساعدات', en: 'Cycle 1: Negatives & Modals',
      desc: 'القصص 16–20 من الفيديو: صباحان، الدواء المجاني، محل الدراجات، فتى الأزرار، الحليب المسكوب — مع نفي الماضي، can/can\'t، want to، like/love، وصيغة الأمر.',
      lessons: [
        L('صباحان: نفي الماضي البسيط', 'Two Mornings: Past Simple Negative', {
          story: { n: 16, t: 30661, titleEn: 'Two Mornings', titleAr: 'صباحان', book: 'How to Win Friends and Influence People', rule: 'Past simple negative' },
          objectives: [
            'تكوين النفي في الماضي البسيط بـ didn\'t + المصدر لكل الأفعال.',
            'استخدام wasn\'t / weren\'t لنفي فعل الكينونة في الماضي.',
            'وصف أحداث لم تحدث في الماضي.',
            'استخلاص درس القصة: الابتسامة تغيّر اليوم.'
          ],
          sections: [
            S('نفي الماضي: didn\'t + المصدر', [
              'نفي الماضي واحد لكل الأفعال: didn\'t (did not) + المصدر: I didn\'t go. He didn\'t see. They didn\'t win. ولا نضع الماضي بعد didn\'t: didn\'t went ✗.',
              'مع was/were نستخدم wasn\'t / weren\'t بدلاً من didn\'t: I wasn\'t tired. They weren\'t at home.',
              'السؤال: Did you see him? والإجابة: Yes, I did / No, I didn\'t.'
            ]),
            S('قصة قصيرة: صباحان', [
              'Two men wake up on the same morning. The first man does not smile. He does not say good morning to his family. He does not help anyone, and the day is long and gray. The second man smiles at everyone. He did not have more money or more time, but people smiled back, and his day was full of small, warm moments. The two men did not have different mornings. They had different faces.',
              'رجلان يستيقظان في الصباح نفسه. الرجل الأول لا يبتسم. لا يقول صباح الخير لعائلته. لا يساعد أحداً، فيكون يومه طويلاً ورمادياً. الرجل الثاني يبتسم للجميع. لم يكن لديه مال أكثر ولا وقت أكثر، لكن الناس ابتسموا له، فكان يومه مليئاً بلحظات صغيرة دافئة. لم يكن للرجلين صباحان مختلفان. كانت لهما وجوه مختلفة.',
              'لاحظ: did not smile / say / help / have — كلها didn\'t + المصدر، حتى مع الشاذ have (لم نقل didn\'t had).'
            ])
          ],
          examples: [
            E('He didn\'t smile that morning.', 'لم يبتسم ذلك الصباح.', 'smile في المصدر'),
            E('She didn\'t have more money.', 'لم يكن لديها مال أكثر.', 'have بعد didn\'t'),
            E('They didn\'t go to work early.', 'لم يذهبوا إلى العمل مبكراً.', 'go وليس went'),
            E('I wasn\'t tired yesterday.', 'لم أكن متعباً أمس.', 'wasn\'t مع المفرد'),
            E('We weren\'t at home last night.', 'لم نكن في البيت الليلة الماضية.', 'weren\'t مع الجمع')
          ],
          pron: [
            P('smile', '/smaɪl/', 'سمايل', 'حركة /aɪ/ ثم l'),
            P('morning', '/ˈmɔːrnɪŋ/', 'مور-نِنغ', 'النبر على الأول'),
            P('family', '/ˈfæməli/', 'فا-مَلي', 'ثلاثة مقاطع'),
            P('help', '/help/', 'هيلپ', 'حركة قصيرة /e/ ثم lp'),
            P('face', '/feɪs/', 'فيس', 'حركة /eɪ/ ثم /s/')
          ],
          vocab: [
            V('smile', 'يبتسم / ابتسامة', 'فعل / اسم', '/smaɪl/', 'She smiles at everyone.', 'تبتسم للجميع.'),
            V('morning', 'صباح', 'اسم', '/ˈmɔːrnɪŋ/', 'Good morning! How are you?', 'صباح الخير! كيف حالك؟'),
            V('family', 'عائلة', 'اسم', '/ˈfæməli/', 'My family eats together.', 'تأكل عائلتي معاً.'),
            V('help', 'يساعد', 'فعل', '/help/', 'Can you help me?', 'هل يمكنك مساعدتي؟'),
            V('face', 'وجه', 'اسم', '/feɪs/', 'Her face is happy today.', 'وجهها سعيد اليوم.'),
            V('money', 'مال', 'اسم', '/ˈmʌni/', 'Money is not everything.', 'المال ليس كل شيء.'),
            V('warm', 'دافئ', 'صفة', '/wɔːrm/', 'What a warm welcome!', 'يا له من استقبال دافئ!'),
            V('moment', 'لحظة', 'اسم', '/ˈmoʊmənt/', 'Wait a moment, please.', 'انتظر لحظة من فضلك.')
          ],
          grammar: [
            G('نفي الماضي البسيط', 'Past Simple: Negative', [
              'didn\'t + المصدر مع كل الضمائر: I didn\'t see. She didn\'t go.',
              'wasn\'t / weren\'t للنفي مع فعل الكينونة: I wasn\'t there. They weren\'t happy.',
              'السؤال: Did + فاعل + مصدر؟ Did you call him? Yes, I did / No, I didn\'t.'
            ], [
              E('I didn\'t eat breakfast.', 'لم آكل الفطور.', 'eat في المصدر'),
              E('She wasn\'t at school.', 'لم تكن في المدرسة.', 'wasn\'t')
            ])
          ],
          mistakes: [
            M('He didn\'t went to work.', 'He didn\'t go to work.', 'بعد didn\'t نستخدم المصدر.'),
            M('I didn\'t was tired.', 'I wasn\'t tired.', 'مع فعل الكينونة نستخدم wasn\'t لا didn\'t was.'),
            M('She not smiled.', 'She didn\'t smile.', 'النفي يحتاج didn\'t قبل المصدر.')
          ],
          dialogues: [
            DLG('في المكتب: صباح غريب', 'موظفان يلتقيان صباحاً بعد ليلة صعبة.', [
              ['الموظف الأول', 'You didn\'t smile this morning. Are you OK?', 'لم تبتسم هذا الصباح. هل أنت بخير؟'],
              ['الموظف الثاني', 'I didn\'t sleep well, but I am fine.', 'لم أنم جيداً، لكنني بخير.'],
              ['الموظف الأول', 'I didn\'t see you at the meeting.', 'لم أرك في الاجتماع.'],
              ['الموظف الثاني', 'I wasn\'t in the office. I was at the doctor.', 'لم أكن في المكتب. كنت عند الطبيب.'],
              ['الموظف الأول', 'I hope you feel better. A smile helps!', 'أتمنى أن تشعر بتحسن. الابتسامة تساعد!'],
              ['الموظف الثاني', 'You are right. I didn\'t realize it was so simple.', 'معك حق. لم أدرك أنها بهذه البساطة.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: He ____ go to the party.', ['didn\'t', 'doesn\'t', 'wasn\'t', 'not'], 0, 'الحديث عن الماضي، فنستخدم didn\'t + المصدر.'),
            X.mcq('vocabulary', 'ما معنى «smile»؟', ['يبتسم', 'يبكي', 'ينام', 'يجري'], 0, 'smile = يبتسم.'),
            X.fill('grammar', 'أكمل بالنفي الصحيح (didn\'t / wasn\'t):', 'I ____ him yesterday.', 'didn\'t see', 'في الماضي مع الفعل see نستخدم didn\'t see.', ['did not see']),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['She', 'didn\'t', 'have', 'more', 'money.'], 'الترتيب: فاعل + didn\'t + مصدر + مفعول.'),
            X.translate('ترجم إلى الإنجليزية: «لم أذهب إلى العمل أمس.»', 'I didn\'t go to work yesterday.', 'بعد didn\'t نستخدم go في المصدر لا went.', ['I did not go to work yesterday.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'She didn\'t have more money, but her day was warm.', ['لم يكن لديها مال أكثر، لكن يومها كان دافئاً', 'كان لديها مال كثير', 'كان يومها طويلاً وحزيناً', 'لم تتحدث مع أحد'], 0, 'didn\'t have = لم يكن لديها، و warm = دافئ.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'He didn\'t went to the meeting.', 'He didn\'t go to the meeting.', 'بعد didn\'t نستخدم المصدر go.'),
            X.writing('اكتب جملتين عما لم تفعله أمس مستخدماً didn\'t.', 8, ['didn\'t', 'yesterday'], 'I didn\'t watch TV yesterday. I didn\'t go out, but I studied English for an hour.', 'استخدمنا didn\'t مع watch و go في المصدر.'),
            X.speaking('انطق الجملة مع تشديد didn\'t:', 'I didn\'t have more time, but I didn\'t stop smiling.', 'أبرز didn\'t في الموضعين، ولا تنطقها /dɪdɪnt/.')
          ],
          homework: 'اكتب خمس جمل عما لم تفعله أمس، ثم جملة واحدة عما لم يكن موجوداً (There wasn\'t / There weren\'t). ثم شاهد القصة السادسة عشرة عند 08:31:01.'
        }),

        L('الدواء المجاني: can / can\'t', 'The Free Medicine: can / can\'t', {
          story: { n: 17, t: 32286, titleEn: 'The Free Medicine', titleAr: 'الدواء المجاني', book: 'Built to Last', rule: 'can / can\'t' },
          objectives: [
            'استخدام can للتعبير عن القدرة والإمكان والطلب.',
            'تكوين النفي can\'t (cannot) + المصدر.',
            'طرح السؤال Can you...? والإجابة المختصرة.',
            'فهم درس القصة: العطاء ممكن عندما نقرر.'
          ],
          sections: [
            S('can و can\'t: أستطيع ولا أستطيع', [
              'can + المصدر للتعبير عن القدرة: I can swim. She can speak three languages. والإمكان: We can help you. والطلب: Can you open the window?',
              'النفي can\'t (cannot) + المصدر: He can\'t see well. They can\'t come today. ولاحظ أن can لا تأخذ s مع he/she/it: He can swim (وليس cans).',
              'السؤال: Can I...? / Can you...? والإجابة المختصرة: Yes, I can. / No, she can\'t. و can\'t هي عكس can تماماً، ولا نستخدم don\'t can.'
            ]),
            S('قصة قصيرة: الدواء المجاني', [
              'Many people in Africa have a terrible disease. They cannot see well, and some of them go blind. A big company has a medicine. It can cure the disease, but the medicine is expensive. The company decides: "We can give it for free." For years, it sends the medicine to millions of people. The company does not make money from it, but it can see a better world. What can one company do? A lot, when it decides to.',
              'كثير من الناس في إفريقيا مصابون بمرض فظيع. لا يستطيعون الرؤية جيداً، وبعضهم يصبح أعمى. لدى شركة كبيرة دواء. يمكنه شفاء المرض، لكن الدواء غالٍ. تقرر الشركة: «يمكننا أن نعطيه مجاناً». لسنوات، ترسل الدواء إلى الملايين. لا تجني الشركة مالاً من ذلك، لكنها تستطيع رؤية عالم أفضل. ماذا تستطيع شركة واحدة أن تفعل؟ الكثير، عندما تقرر.',
              'لاحظ: cannot see، can cure، can give، can do، can one company do؟ can لا تتغير مع الفاعل أبداً.'
            ])
          ],
          examples: [
            E('I can swim, but I can\'t fly.', 'أستطيع السباحة، لكن لا أستطيع الطيران.', 'can / can\'t'),
            E('She can speak three languages.', 'تستطيع التحدث بثلاث لغات.', 'can + المصدر مع she'),
            E('Can you help me?', 'هل يمكنك مساعدتي؟', 'طلب مهذب'),
            E('They can\'t come today.', 'لا يستطيعون الحضور اليوم.', 'can\'t + المصدر'),
            E('One company can change many lives.', 'شركة واحدة تستطيع تغيير حياة كثيرين.', 'إمكان عام')
          ],
          pron: [
            P('can', '/kæn/', 'كان', 'في الكلام السريع تُختزل إلى /kən/'),
            P('can\'t', '/kænt/', 'كانت', 'الـ t واضحة، وهي التي تفرقها عن can'),
            P('cure', '/kjʊr/', 'كيور', 'الـ c /k/ ثم /j/'),
            P('disease', '/dɪˈziːz/', 'دِ-زيز', 'النبر على الثاني والنهاية /z/'),
            P('medicine', '/ˈmedɪsɪn/', 'مي-دِ-سِن', 'النبر على الأول، والنهاية مختلسة')
          ],
          vocab: [
            V('medicine', 'دواء', 'اسم', '/ˈmedɪsɪn/', 'Take your medicine after food.', 'خذ دواءك بعد الطعام.'),
            V('disease', 'مرض', 'اسم', '/dɪˈziːz/', 'The disease is common in hot places.', 'المرض شائع في الأماكن الحارة.'),
            V('blind', 'أعمى', 'صفة', '/blaɪnd/', 'The man is blind, but he is strong.', 'الرجل أعمى، لكنه قوي.'),
            V('cure', 'يشفي / علاج', 'فعل / اسم', '/kjʊr/', 'Doctors can cure many diseases now.', 'يستطيع الأطباء شفاء أمراض كثيرة الآن.'),
            V('company', 'شركة', 'اسم', '/ˈkʌmpəni/', 'The company has 500 workers.', 'الشركة لديها 500 عامل.'),
            V('free', 'مجاني', 'صفة', '/friː/', 'The medicine is free for patients.', 'الدواء مجاني للمرضى.'),
            V('millions', 'ملايين', 'عدد', '/ˈmɪljənz/', 'Millions of people read this book.', 'ملايين الناس يقرؤون هذا الكتاب.'),
            V('world', 'عالم', 'اسم', '/wɜːrld/', 'The world is big and beautiful.', 'العالم كبير وجميل.')
          ],
          grammar: [
            G('can / can\'t', 'can / can\'t', [
              'can + المصدر لكل الضمائر: I can go، He can go (بدون s).',
              'can\'t = cannot: She can\'t see. لا نستخدم don\'t can.',
              'السؤال: Can you...? والإجابة: Yes, I can / No, I can\'t.'
            ], [
              E('He can speak English.', 'يستطيع التحدث بالإنجليزية.', 'can دون تغيير'),
              E('We can\'t wait.', 'لا يمكننا الانتظار.', 'can\'t')
            ])
          ],
          mistakes: [
            M('He cans swim.', 'He can swim.', 'can لا تأخذ s.'),
            M('I don\'t can see.', 'I can\'t see.', 'نفي can هو can\'t وليس don\'t can.'),
            M('Can you to help me?', 'Can you help me?', 'بعد can المصدر بدون to.')
          ],
          dialogues: [
            DLG('عند الطبيب: هل تستطيع الرؤية؟', 'مريض يشكو من ضعف بصره، والطبيب يفحصه.', [
              ['الطبيب', 'Can you see the letters on the wall?', 'هل تستطيع رؤية الحروف على الجدار؟'],
              ['المريض', 'No, I can\'t. They are too small.', 'لا، لا أستطيع. إنها صغيرة جداً.'],
              ['الطبيب', 'We have a medicine. Can you take it every day?', 'لدينا دواء. هل تستطيع تناوله كل يوم؟'],
              ['المريض', 'Yes, I can. Is it expensive?', 'نعم، أستطيع. هل هو غالٍ؟'],
              ['الطبيب', 'No. The company gives it for free.', 'لا. الشركة تعطيه مجاناً.'],
              ['المريض', 'Then I can hope again!', 'إذن يمكنني أن أمل من جديد!']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: She ____ speak three languages.', ['can', 'cans', 'can to', 'is can'], 0, 'can لا تتغير مع she ولا تأخذ s.'),
            X.mcq('vocabulary', 'ما معنى «cure»؟', ['يشفي / علاج', 'يكسر', 'ينسى', 'يبيع'], 0, 'cure = يشفي أو يزيل المرض.'),
            X.fill('grammar', 'أكمل بالنفي (can\'t):', 'He ____ swim, but he can run.', 'can\'t', 'القدرة على الجري موجودة، والسباحة منفية: can\'t swim.', ['cannot']),
            X.order('رتّب الكلمات لتكوين سؤال صحيح:', ['Can', 'you', 'help', 'me?'], 'السؤال يبدأ بـ Can ثم الفاعل ثم المصدر.'),
            X.translate('ترجم إلى الإنجليزية: «أستطيع القراءة لكن لا أستطيع الرؤية جيداً.»', 'I can read, but I can\'t see well.', 'can للقدرة، و can\'t للنفي.', ['I can read but I cannot see well.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'The company can sell the medicine, but it gives it for free.', ['الشركة تستطيع بيع الدواء لكنها تعطيه مجاناً', 'الشركة لا تملك دواءً', 'الدواء غالٍ جداً', 'الشركة تبيع الدواء بضعف السعر'], 0, 'can sell = تستطيع البيع، لكنها gives it for free = تعطيه مجاناً.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'He cans speak English.', 'He can speak English.', 'can لا تأخذ s أبداً.'),
            X.writing('اكتب جملتين عما تستطيع وما لا تستطيع فعله، مستخدماً can و can\'t.', 8, ['can', 'but'], 'I can cook simple food, but I can\'t bake a cake. I can also swim, but I can\'t dive.', 'استخدمنا can للقدرة و can\'t لعدم القدرة مع but للتقابل.'),
            X.speaking('انطق can و can\'t بوضوح حتى يُفهم الفرق:', 'I can read, but I can\'t see well without my glasses.', 'can /kən/ خفيفة، و can\'t /kænt/ بنهاية t واضحة.')
          ],
          homework: 'اكتب قائمة بعشر أشياء تستطيع فعلها وخمسة لا تستطيع، ثم حوّل ثلاثة منها إلى أسئلة (Can you...?). ثم شاهد القصة السابعة عشرة عند 08:58:06.'
        }),

        L('محل الدراجات: want to + فعل', 'The Bicycle Shop: want to + verb', {
          story: { n: 18, t: 33990, titleEn: 'The Bicycle Shop', titleAr: 'محل الدراجات', book: 'Start with Why', rule: 'want to + verb' },
          objectives: [
            'استخدام want to + المصدر للتعبير عن الرغبة في فعل شيء.',
            'التمييز بين want + اسم و want to + فعل.',
            'تصريف want/wants مع الضمائر المختلفة.',
            'تكوين النفي don\'t/doesn\'t want to والسؤال Do you want to...?'
          ],
          sections: [
            S('الرغبة: want to + فعل', [
              'نقول want to + المصدر للتعبير عن رغبة في فعل: I want to learn. She wants to fly. مع he/she/it نضيف s إلى want فقط: wants to.',
              'مع الاسم نستخدم want + اسم: I want a bike. He wants a new phone.',
              'النفي: I don\'t want to stop. She doesn\'t want to wait. والسؤال: Do you want to try? Does he want to come?'
            ]),
            S('قصة قصيرة: محل الدراجات', [
              'Two brothers have a small bicycle shop. They want to fly. They do not have much money, but they want to learn. Every year, they build a machine and try it. Many people laugh: "You want to fly? It is impossible!" A rich man named Langley also wants to fly. He has money and a big team, but when people laugh, he stops. The brothers do not stop. In 1903, their machine flies. They wanted to fly, and they did not stop wanting it.',
              'شقيقان يملكان متجر دراجات صغيراً. يريدان الطيران. لا يملكان مالاً كثيراً، لكنهما يريدان أن يتعلما. كل سنة يبنيان آلة ويجربانها. يضحك كثير من الناس: «تريدان الطيران؟ إنه مستحيل!» رجل غني اسمه لانغلي يريد الطيران أيضاً. لديه مال وفريق كبير، لكن عندما يضحك الناس، يتوقف. الشقيقان لا يتوقفان. في عام 1903، تطير آلتهما. أرادا الطيران، ولم يتوقفا عن إرادته.',
              'لاحظ: want to fly (المصدر)، wants to fly (مع he)، و want a new machine (want + اسم).'
            ])
          ],
          examples: [
            E('I want to learn English.', 'أريد تعلّم الإنجليزية.', 'want to + مصدر'),
            E('She wants to fly.', 'تريد الطيران.', 'wants to مع she'),
            E('They want a new machine.', 'يريدون آلة جديدة.', 'want + اسم'),
            E('He doesn\'t want to stop.', 'لا يريد التوقف.', 'doesn\'t want to'),
            E('Do you want to try?', 'هل تريد المحاولة؟', 'سؤال Do + you')
          ],
          pron: [
            P('want', '/wɑːnt/', 'وانت', 'حركة /ɑː/ ثم nt'),
            P('fly', '/flaɪ/', 'فلاي', 'fl ثم /aɪ/'),
            P('machine', '/məˈʃiːn/', 'مَ-شين', 'النبر على الثاني'),
            P('impossible', '/ɪmˈpɑːsəbəl/', 'إم-پاسِ-بِل', 'النبر على الثاني'),
            P('bicycle', '/ˈbaɪsɪkəl/', 'باي-سِ-كِل', 'النبر على الأول')
          ],
          vocab: [
            V('bicycle', 'دراجة', 'اسم', '/ˈbaɪsɪkəl/', 'He rides his bicycle to school.', 'يركب دراجته إلى المدرسة.'),
            V('fly', 'يطير', 'فعل', '/flaɪ/', 'Birds fly high.', 'تطير الطيور عالياً.'),
            V('machine', 'آلة', 'اسم', '/məˈʃiːn/', 'This machine is very old.', 'هذه الآلة قديمة جداً.'),
            V('dream', 'حلم', 'اسم', '/driːm/', 'Never forget your dream.', 'لا تنسَ حلمك أبداً.'),
            V('laugh', 'يضحك', 'فعل', '/læf/', 'They laughed at the idea.', 'ضحكوا من الفكرة.'),
            V('impossible', 'مستحيل', 'صفة', '/ɪmˈpɑːsəbəl/', 'Nothing is impossible with practice.', 'لا شيء مستحيل مع التدريب.'),
            V('try', 'يحاول', 'فعل', '/traɪ/', 'Try again, please.', 'حاول مرة أخرى من فضلك.'),
            V('stop', 'يتوقف', 'فعل', '/stɑːp/', 'They did not stop.', 'لم يتوقفوا.')
          ],
          grammar: [
            G('want to + المصدر', 'want to + verb', [
              'want to + المصدر: I want to go. She wants to go. (s على want فقط)',
              'want + اسم: I want a car.',
              'النفي: don\'t / doesn\'t want to. السؤال: Do/Does ... want to...?'
            ], [
              E('We want to learn faster.', 'نريد التعلّم بسرعة.', 'we + want to'),
              E('He wants a big bike.', 'يريد دراجة كبيرة.', 'wants + اسم')
            ])
          ],
          mistakes: [
            M('She want to fly.', 'She wants to fly.', 'she تأخذ wants.'),
            M('I want learn English.', 'I want to learn English.', 'بعد want نضع to قبل الفعل.'),
            M('He doesn\'t wants to stop.', 'He doesn\'t want to stop.', 'بعد doesn\'t يأتي المصدر want.')
          ],
          dialogues: [
            DLG('في محل الدراجات: الأخوان', 'شقيقان يتحدثان قبل تجربة آلتهما الطائرة.', [
              ['الأخ الأول', 'Do you want to try again today?', 'هل تريد أن نحاول اليوم مرة أخرى؟'],
              ['الأخ الثاني', 'Yes, I want to fly more than anything.', 'نعم، أريد الطيران أكثر من أي شيء.'],
              ['الأخ الأول', 'People laugh at us. They say it is impossible.', 'يضحك الناس علينا. يقولون إنه مستحيل.'],
              ['الأخ الثاني', 'They can laugh. We want to learn, not to win.', 'يمكنهم أن يضحكوا. نحن نريد أن نتعلم، لا أن نفوز.'],
              ['الأخ الأول', 'The machine wants a change. Let\'s fix the wing.', 'الآلة تحتاج تغييراً. لنصلح الجناح.'],
              ['الأخ الثاني', 'OK. One day, we will fly.', 'حسناً. يوماً ما، سنطير.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: She ____ to become a pilot.', ['want', 'wants', 'wanting', 'is want'], 1, 'she تأخذ wants to.'),
            X.mcq('vocabulary', 'ما معنى «impossible»؟', ['مستحيل', 'سهل', 'سريع', 'جميل'], 0, 'impossible = مستحيل، عكس possible.'),
            X.fill('grammar', 'أكمل بـ to: ', 'I want ____ learn English.', 'to', 'الصيغة: want to + المصدر.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['They', 'want', 'to', 'fly', 'a', 'machine.'], 'الترتيب: فاعل + want to + مصدر + مفعول.'),
            X.translate('ترجم إلى الإنجليزية: «تريد أن تتعلم الطب.»', 'She wants to study medicine.', 'she → wants to، ثم المصدر study.', ['She wants to learn medicine.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'The brothers want to fly, and they do not stop.', ['الأخوان يريدان الطيران ولا يتوقفان', 'الأخوان يكرهان الطيران', 'الأخوان توقفا بعد يوم واحد', 'الأخوان يريدان شراء طائرة'], 0, 'want to fly = يريدان الطيران، و do not stop = لا يتوقفان.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'He want to try again.', 'He wants to try again.', 'he تأخذ wants.'),
            X.writing('اكتب جملتين عن شيء تريد تحقيقه وشيء لا تريد فعله، مستخدماً want to و don\'t want to.', 9, ['want', 'don\'t'], 'I want to speak English fluently. I don\'t want to give up when it is difficult.', 'استخدمنا want to للرغبة و don\'t want to للنفي مع I.'),
            X.speaking('انطق الجملة بتشديد wants:', 'She wants to fly, and she doesn\'t want to stop.', 'أبرز wants و doesn\'t؛ لاحظ s في wants فقط.')
          ],
          homework: 'اكتب خمس جمل: ثلاثاً عن أشياء تريد فعلها واثنتين عن شخص آخر (wants to). ثم شاهد القصة الثامنة عشرة عند 09:26:30.'
        }),

        L('فتى الأزرار: like / love', 'The Button Boy: like / love', {
          story: { n: 19, t: 35883, titleEn: 'The Button Boy', titleAr: 'فتى الأزرار', book: 'Delivering Happiness', rule: 'like / love' },
          objectives: [
            'استخدام like/love + اسم أو فعل + ing للتعبير عن التفضيل.',
            'التمييز بين like و love في قوة المعنى.',
            'تكوين النفي don\'t/doesn\'t like والسؤال Do you like...?',
            'فهم الفرق بين like و would like في الطلبات.'
          ],
          sections: [
            S('الذوق: like و love', [
              'like + اسم: I like coffee. و love أقوى: I love coffee = أحبه كثيراً. ومع الأفعال نستخدم -ing: I like reading. She loves singing.',
              'التصريف: I/you/we/they like، he/she/it likes. والنفي: don\'t/doesn\'t like. والسؤال: Do you like...? Does she like...?',
              'ملاحظة: would like تعني «أرغب» وتأتي في الطلبات المهذبة: I would like a cup of tea = أريد كوب شاي (وليس أحب).'
            ]),
            S('قصة قصيرة: فتى الأزرار', [
              'Tony loves making things. As a boy, he likes small projects: he sells lemonade, he makes buttons, and he learns how to run a small business. He likes work, and he loves people. Later, he starts Zappos, an online shoe shop, and he makes customers happy. He says: "Do what you love, and love what you do."',
              'توني يعشق صناعة الأشياء. في طفولته يحب المشاريع الصغيرة: يبيع عصير الليمون، يصنع أزراراً، ويتعلم كيف يدير تجارة صغيرة. يحب العمل، ويعشق الناس. لاحقاً يبدأ زابوس، متجر أحذية عبر الإنترنت، ويسعد الزبائن. يقول: «افعل ما تحبه، وأحبب ما تفعله».',
              'لاحظ: likes و loves مع he (نضيف s)، و like مع they، و loves + -ing (loves making).'
            ])
          ],
          examples: [
            E('I like coffee, but I love tea.', 'أحب القهوة، لكني أعشق الشاي.', 'like vs love'),
            E('She likes reading books.', 'تحب قراءة الكتب.', 'likes + -ing'),
            E('They love working together.', 'يحبون العمل معاً.', 'love + -ing'),
            E('Do you like your new job?', 'هل تحب عملك الجديد؟', 'سؤال Do + you'),
            E('He doesn\'t like waiting.', 'لا يحب الانتظار.', 'doesn\'t like')
          ],
          pron: [
            P('like', '/laɪk/', 'لايك', 'حركة /aɪ/ ثم k'),
            P('love', '/lʌv/', 'لَڤ', 'حركة قصيرة /ʌ/ ثم v'),
            P('coffee', '/ˈkɑːfi/', 'كا-في', 'النبر على الأول'),
            P('working', '/ˈwɜːrkɪŋ/', 'وير-كِنغ', 'النهاية /ŋ/ وليست /n/'),
            P('reading', '/ˈriːdɪŋ/', 'ري-دِنغ', 'حركة طويلة /iː/')
          ],
          vocab: [
            V('like', 'يحب / يعجبه', 'فعل', '/laɪk/', 'I like this song.', 'تعجبني هذه الأغنية.'),
            V('love', 'يعشق / يحب بشدة', 'فعل', '/lʌv/', 'I love my family.', 'أحب عائلتي.'),
            V('coffee', 'قهوة', 'اسم', '/ˈkɑːfi/', 'She drinks coffee every morning.', 'تشرب القهوة كل صباح.'),
            V('job', 'عمل / وظيفة', 'اسم', '/dʒɑːb/', 'He has a new job.', 'لديه عمل جديد.'),
            V('customer', 'زبون', 'اسم', '/ˈkʌstəmər/', 'The customer is always right?', 'الزبون دائماً على حق؟'),
            V('happy', 'سعيد', 'صفة', '/ˈhæpi/', 'Make people happy.', 'أسعد الناس.'),
            V('business', 'تجارة / عمل تجاري', 'اسم', '/ˈbɪznəs/', 'He runs a small business.', 'يدير تجارة صغيرة.'),
            V('wait', 'ينتظر', 'فعل', '/weɪt/', 'Please wait here.', 'انتظر هنا من فضلك.')
          ],
          grammar: [
            G('like / love', 'like / love', [
              'like/love + اسم: I love music. أو + فعل + ing: She likes swimming.',
              'he/she/it تأخذ likes/loves. النفي: don\'t/doesn\'t like. السؤال: Do you like...?',
              'would like = أريد (طلب مهذب): I would like a coffee.'
            ], [
              E('We love learning English.', 'نحب تعلّم الإنجليزية.', 'love + -ing'),
              E('Does she like her job?', 'هل تحب عملها؟', 'Does + she + like')
            ])
          ],
          mistakes: [
            M('She like coffee.', 'She likes coffee.', 'she تأخذ likes.'),
            M('I like to reading.', 'I like reading.', 'بعد like نستخدم -ing أو to + مصدر، ولا نجمعهما: like to read أو like reading.'),
            M('I would like coffee = أحب القهوة دائماً.', 'I would like coffee = أريد قهوة الآن.', 'would like تعني الرغبة أو الطلب، لا الحب الدائم.')
          ],
          dialogues: [
            DLG('توني وصديقه', 'صديق يسأل توني عن عمله في زابوس.', [
              ['الصديق', 'Do you like your work?', 'هل تحب عملك؟'],
              ['توني', 'I love it! I like people, and I love making them happy.', 'أعشقه! أحب الناس، وأعشق إسعادهم.'],
              ['الصديق', 'What do you like most about it?', 'ما أكثر ما تحبه فيه؟'],
              ['توني', 'I like solving problems, and I don\'t like waiting.', 'أحب حل المشكلات، ولا أحب الانتظار.'],
              ['الصديق', 'So you love speed?', 'إذن تعشق السرعة؟'],
              ['توني', 'I love progress! Customers like fast answers.', 'أعشق التقدم! الزبائن يحبون الإجابات السريعة.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: She ____ reading books.', ['like', 'likes', 'liking', 'is like'], 1, 'she تأخذ likes.'),
            X.mcq('vocabulary', 'ما معنى «customer»؟', ['زبون', 'مدير', 'موظف', 'صديق'], 0, 'customer = زبون يشتري من متجر أو خدمة.'),
            X.fill('grammar', 'أكمل بالفعل بصيغة -ing:', 'I like ____ (swim).', 'swimming', 'بعد like نستخدم الفعل + ing: swimming.', ['to swim']),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['They', 'love', 'working', 'together.'], 'الترتيب: فاعل + love + فعل + ing + ظرف.'),
            X.translate('ترجم إلى الإنجليزية: «هل تحب عملك الجديد؟»', 'Do you like your new job?', 'سؤال نعم/لا يبدأ بـ Do ثم الفاعل ثم المصدر.', ['Do you like your new work?']),
            X.listen('استمع وحدد المعنى الصحيح:', 'She loves her job, and she likes her customers.', ['تحب عملها وتحب زبائنها', 'تكره عملها', 'تركت عملها', 'تنتظر زبوناً غاضباً'], 0, 'loves = تعشق، و likes = تحب/يعجبها.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'He like coffee.', 'He likes coffee.', 'he تأخذ likes.'),
            X.writing('اكتب جملتين عن أشياء تحبها وأخرى لا تحبها مستخدماً like/love و don\'t like.', 9, ['love', 'like', 'don\'t'], 'I love learning English, and I like reading stories. I don\'t like waiting in long lines.', 'استخدمنا love (أقوى) و like، و don\'t like للنفي مع I.'),
            X.speaking('انطق الجملة بوضوح مع تمييز love و like:', 'I love learning, and I like helping people.', 'love /lʌv/ بحركة قصيرة، و like /laɪk/ بحركة مزدوجة.')
          ],
          homework: 'اكتب خمس جمل: ثلاثاً بـ like/love واثنتين بـ don\'t like، ثم جملة واحدة بـ would like في طلب مهذب. ثم شاهد القصة التاسعة عشرة عند 09:58:03.'
        }),

        L('الحليب المسكوب: صيغة الأمر', 'Spilled Milk: Imperatives', {
          story: { n: 20, t: 37600, titleEn: 'Spilled Milk', titleAr: 'الحليب المسكوب', book: 'How to Stop Worrying and Start Living', rule: 'Imperatives' },
          objectives: [
            'تكوين صيغة الأمر بالإنجليزية: الفعل في المصدر في بداية الجملة.',
            'تكوين نفي الأمر Don\'t + المصدر.',
            'إضافة please و let\'s للصيغ المهذبة والدعوات.',
            'فهم حكمة «لا تبكِ على اللبن المسكوب» وتطبيقها.'
          ],
          sections: [
            S('الأمر: افعل ولا تفعل', [
              'صيغة الأمر (Imperative) هي الفعل في المصدر بلا فاعل ظاهر: Open the door. Sit down. Listen! ونستخدمها للطلب والنصيحة والتعليمات.',
              'النفي: Don\'t + المصدر: Don\'t run. Don\'t worry. ومع be: Don\'t be late. Be careful.',
              'للتهذيب نضيف please في البداية أو النهاية: Please sit down. / Sit down, please. وللدعوة معاً Let\'s: Let\'s go!'
            ]),
            S('قصة قصيرة: الحليب المسكوب', [
              'A boy carries a bottle of milk. The bottle falls, and the milk is on the floor. First, he cries: "Oh no!" But then he stops and says: "Don\'t cry. The milk is gone. Clean the floor and bring another bottle." His mother smiles. "Good. Learn from this: don\'t spend your day on things you cannot change."',
              'ولد يحمل زجاجة حليب. تسقط الزجاجة، فينسكب الحليب على الأرضية. أولاً يبكي: «أوه لا!» لكنه يتوقف ثم يقول: «لا تبكِ. الحليب انتهى. نظّف الأرضية وأحضر زجاجة أخرى». تبتسم أمه: «جيد. تعلّم من هذا: لا تصرف يومك على أشياء لا تستطيع تغييرها».',
              'لاحظ: Don\'t cry، Clean the floor، bring another bottle، don\'t spend — كلها أفعال في المصدر للأمر والنفي.'
            ])
          ],
          examples: [
            E('Open the door, please.', 'افتح الباب من فضلك.', 'أمر مهذب'),
            E('Don\'t run in the street.', 'لا تركض في الشارع.', 'نفي الأمر'),
            E('Listen carefully!', 'استمع بعناية!', 'أمر مباشر'),
            E('Let\'s clean the floor.', 'لننظف الأرضية.', 'دعوة للفعل معاً'),
            E('Don\'t cry over spilled milk.', 'لا تبكِ على اللبن المسكوب.', 'مثل: لا تحزن على ما انتهى')
          ],
          pron: [
            P('milk', '/mɪlk/', 'ميلك', 'حركة قصيرة /ɪ/ ثم lk'),
            P('floor', '/flɔːr/', 'فلور', 'حركة طويلة /ɔː/ ثم r'),
            P('clean', '/kliːn/', 'كلين', 'حركة طويلة /iː/'),
            P('worry', '/ˈwɜːri/', 'ويري', 'النبر على الأول'),
            P('please', '/pliːz/', 'بليز', 'النهاية /z/ وليست /s/')
          ],
          vocab: [
            V('milk', 'حليب', 'اسم', '/mɪlk/', 'I drink milk every morning.', 'أشرب الحليب كل صباح.'),
            V('bottle', 'زجاجة', 'اسم', '/ˈbɑːtəl/', 'Give me a bottle of water.', 'أعطني زجاجة ماء.'),
            V('fall', 'يسقط', 'فعل', '/fɔːl/', 'Be careful! Don\'t fall.', 'احترس! لا تسقط.'),
            V('floor', 'أرضية', 'اسم', '/flɔːr/', 'The floor is clean now.', 'الأرضية نظيفة الآن.'),
            V('clean', 'ينظف / نظيف', 'فعل / صفة', '/kliːn/', 'Clean your room, please.', 'نظف غرفتك من فضلك.'),
            V('worry', 'يقلق', 'فعل', '/ˈwɜːri/', 'Don\'t worry about the exam.', 'لا تقلق بشأن الاختبار.'),
            V('change', 'يغيّر / تغيير', 'فعل / اسم', '/tʃeɪndʒ/', 'You can change your plan.', 'يمكنك تغيير خطتك.'),
            V('lesson', 'درس', 'اسم', '/ˈlesən/', 'This is an important lesson.', 'هذا درس مهم.')
          ],
          grammar: [
            G('صيغة الأمر', 'Imperatives', [
              'الإثبات: الفعل في المصدر: Come here. Be careful.',
              'النفي: Don\'t + المصدر: Don\'t be late. Don\'t stop.',
              'المهذب: Please + الأمر. الدعوة: Let\'s + المصدر: Let\'s start.'
            ], [
              E('Please sit down.', 'اجلس من فضلك.', 'please'),
              E('Don\'t worry about it.', 'لا تقلق بشأن ذلك.', 'don\'t + worry')
            ])
          ],
          mistakes: [
            M('You open the door.', 'Open the door.', 'الأمر لا يحتاج فاعلاً ظاهراً You عادة.'),
            M('Don\'t to run.', 'Don\'t run.', 'بعد Don\'t المصدر بدون to.'),
            M('No worry.', 'Don\'t worry.', 'نفي الأمر بـ Don\'t وليس No.')
          ],
          dialogues: [
            DLG('بين الأم وابنها', 'الابن يسكب الحليب، وأمه تعلمه درساً في الهدوء.', [
              ['الابن', 'Mom! The milk fell on the floor!', 'أمي! سقط الحليب على الأرضية!'],
              ['الأم', 'Don\'t cry. It is only milk.', 'لا تبكِ. إنه مجرد حليب.'],
              ['الابن', 'But it was the last bottle!', 'لكنه كان آخر زجاجة!'],
              ['الأم', 'Take a cloth and clean the floor, please.', 'خذ قطعة قماش ونظف الأرضية من فضلك.'],
              ['الابن', 'OK... Now what?', 'حسناً... ماذا الآن؟'],
              ['الأم', 'Now remember the lesson: don\'t cry over spilled milk. Let\'s buy another bottle.', 'الآن تذكر الدرس: لا تبكِ على اللبن المسكوب. لنشترِ زجاجة أخرى.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أي جملة أمر صحيحة؟', ['You close the window.', 'Close the window.', 'Closing the window.', 'To close the window.'], 1, 'الأمر = الفعل في المصدر بلا فاعل ظاهر: Close the window.'),
            X.mcq('vocabulary', 'ما معنى «spilled milk»؟', ['اللبن المسكوب', 'اللبن الطازج', 'الزجاجة الفارغة', 'الأرضية النظيفة'], 0, 'spilled = مسكوب، milk = لبن.'),
            X.fill('grammar', 'أكمل بالنفي الصحيح:', '____ run in the street!', 'Don\'t', 'نفي الأمر يبدأ بـ Don\'t + المصدر.', ['Do not']),
            X.order('رتّب الكلمات لتكوين جملة أمر مهذبة:', ['Please', 'open', 'the', 'window.'], 'الترتيب: Please + فعل + مفعول.'),
            X.translate('ترجم إلى الإنجليزية: «لا تقلق، أصلح ما تستطيع.»', 'Don\'t worry, fix what you can.', 'الأمر المنفي Don\'t + worry، ثم أمر آخر fix.', ['Do not worry, fix what you can.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'Don\'t cry over spilled milk. Clean the floor and try again.', ['لا تبكِ على ما انتهى؛ نظّف وحاول مجدداً', 'اشرب اللبن بسرعة', 'لا تنظف الأرضية', 'اشترِ لبناً غالياً'], 0, 'المثل يعني عدم الحزن على ما لا يمكن تغييره، ثم المتابعة.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'Don\'t to worry.', 'Don\'t worry.', 'بعد Don\'t يأتي المصدر مباشرة بدون to.'),
            X.writing('اكتب جملتين أو ثلاثاً من النصائح باستخدام الأمر والنفي (Don\'t).', 8, ['don\'t', 'please'], 'Please practice every day. Don\'t be afraid of mistakes. Don\'t stop after the first try.', 'استخدمنا الأمر Please practice، والنفي Don\'t be و Don\'t stop.'),
            X.speaking('انطق الحكمة بوضوح مع تشديد Don\'t:', 'Don\'t cry over spilled milk. Clean the floor and try again.', 'أبرز Don\'t في البداية، ثم Clean كأمر جديد.')
          ],
          homework: 'اكتب خمس تعليمات (Instructions) لصديق جديد في الصف: كيف يبدأ الدرس؟ وكيف يتدرب؟ استخدم الأمر والنفي، وأضف please مرة واحدة. ثم شاهد القصة العشرين عند 10:26:40.'
        })
      ]
    },

    /* ================= a0-t5: الدورة الأولى — القصص 21–25 ================= */
    {
      id: 'a0-t5', slug: 'cycle-1-prepositions-linking', icon: 'layers', color: '#0E7490',
      ar: 'الدورة الأولى: حروف الجر والربط', en: 'Cycle 1: Prepositions & Linking',
      desc: 'القصص 21–25 من الفيديو: الصخور الكبيرة، البيت الصغير، ستة أشهر في إسبانيا، الدفع نقداً، البقرة البنفسجية — مع حروف الجر للمكان والزمان، and/but/or، because، والصفات قبل الأسماء.',
      lessons: [
        L('الصخور الكبيرة: حروف الجر للمكان', 'The Big Rocks: Prepositions of Place', {
          story: { n: 21, t: 39285, titleEn: 'The Big Rocks', titleAr: 'الصخور الكبيرة', book: 'First Things First', rule: 'Prepositions of place' },
          objectives: [
            'استخدام in / on / under / next to / between / in front of / near لوصف المكان.',
            'التمييز بين in للمساحة و on للسطح و at للنقطة المحددة.',
            'وصف موضع الأشياء داخل وعاء وعلى طاولة بدقة.',
            'استخلاص درس القصة: ضع الأمور المهمة أولاً.'
          ],
          sections: [
            S('أين؟ حروف الجر للمكان', [
              'in = داخل: in the jar, in the room. و on = على سطح: on the table, on the wall. و under = تحت. و next to / beside = بجانب. و between = بين شيئين. و behind = خلف. و in front of = أمام. و near = قريب. و over = فوق بلا تلامس أو أكثر من.',
              'at تُستخدم مع نقاط ومكان محدد: at the door, at home, at school. وقارن: in the box (داخل الصندوق) / on the box (فوقه) / at the box (عنده).',
              'حروف الجر يعقبها اسم أو ضمير مفعول: near him, between the two jars.'
            ]),
            S('قصة قصيرة: الصخور الكبيرة', [
              'A teacher puts a big jar on the table. First, he puts big rocks in the jar. Then he adds small stones, then sand, then water. "Is the jar full now?" he asks. "Yes," say the students. He smiles and takes the big rocks out. "Now put them in," he says. They do not fit. "The big rocks are the important things in your life. Put them in first."',
              'يضع معلم برطماناً كبيراً على الطاولة. أولاً يضع صخوراً كبيرة في البرطمان. ثم يضيف حصى صغيرة، ثم رملاً، ثم ماءً. يسأل: «هل البرطمان ممتلئ الآن؟» فيقول الطلاب: «نعم». يبتسم ويخرج الصخور الكبيرة. يقول: «ضعوها الآن». فلا تتسع لها. ثم يقول: «الصخور الكبيرة هي الأمور المهمة في حياتك. ضعوها أولاً».',
              'لاحظ: on the table، in the jar، on the rocks... تغيير حرف الجر يغيّر المعنى تماماً.'
            ])
          ],
          examples: [
            E('The jar is on the table.', 'البرطمان على الطاولة.', 'on سطح'),
            E('The rocks are in the jar.', 'الصخور داخل البرطمان.', 'in داخل'),
            E('The sand is under the rocks.', 'الرمل تحت الصخور.', 'under'),
            E('The teacher stands in front of the class.', 'المعلم يقف أمام الصف.', 'in front of'),
            E('The water is between the stones.', 'الماء بين الحجارة.', 'between')
          ],
          pron: [
            P('jar', '/dʒɑːr/', 'جار', 'ج مثل جيم قاهرية ثم r'),
            P('rocks', '/rɑːks/', 'راكس', 'حركة /ɑː/ ثم ks'),
            P('sand', '/sænd/', 'ساند', 'حركة /æ/ قصيرة'),
            P('between', '/bɪˈtwiːn/', 'بِ-توين', 'النبر على الثاني'),
            P('under', '/ˈʌndər/', 'أن-دَر', 'النبر على الأول')
          ],
          vocab: [
            V('jar', 'برطمان / وعاء زجاجي', 'اسم', '/dʒɑːr/', 'Put the honey in the jar.', 'ضع العسل في البرطمان.'),
            V('rock', 'صخرة', 'اسم', '/rɑːk/', 'The rock is heavy.', 'الصخرة ثقيلة.'),
            V('sand', 'رمل', 'اسم', '/sænd/', 'The children play with sand.', 'يلعب الأطفال بالرمل.'),
            V('table', 'طاولة', 'اسم', '/ˈteɪbəl/', 'Dinner is on the table.', 'العشاء على الطاولة.'),
            V('between', 'بين', 'حرف جر', '/bɪˈtwiːn/', 'Sit between Ali and Sara.', 'اجلس بين علي وسارة.'),
            V('under', 'تحت', 'حرف جر', '/ˈʌndər/', 'The cat is under the chair.', 'القطة تحت الكرسي.'),
            V('full', 'ممتلئ', 'صفة', '/fʊl/', 'The glass is full of water.', 'الكأس مليء بالماء.'),
            V('fit', 'يتسع / يناسب', 'فعل', '/fɪt/', 'The shoes do not fit me.', 'الحذاء لا يناسبني.')
          ],
          grammar: [
            G('حروف الجر للمكان', 'Prepositions of Place', [
              'in (داخل)، on (على سطح)، under (تحت)، next to (بجانب)، between (بين)، behind (خلف)، in front of (أمام)، near (قريب من).',
              'at لنقطة محددة: at the door / at school / at home. و in للمساحات: in the room / in a city.',
              'حروف الجر يتبعها اسم أو ضمير مفعول: with me، near them.'
            ], [
              E('The book is on the desk.', 'الكتاب على المكتب.', 'on'),
              E('She sits between Ali and Sara.', 'تجلس بين علي وسارة.', 'between')
            ])
          ],
          mistakes: [
            M('The rocks are on the jar. (تقصد داخله)', 'The rocks are in the jar.', 'in للداخل، on للسطح.'),
            M('The pen is in the table.', 'The pen is on the table.', 'على سطح الطاولة نستخدم on.'),
            M('He is at home in the door.', 'He is at home, near the door.', 'حروف الجر يجب أن تناسب المعنى.')
          ],
          dialogues: [
            DLG('في الصف: درس البرطمان', 'طالب يسأل المعلم عن محتويات البرطمان ومواضعها.', [
              ['الطالب', 'What is in the jar?', 'ماذا يوجد في البرطمان؟'],
              ['المعلم', 'The big rocks are in the jar, and the sand is under them.', 'الصخور الكبيرة داخل البرطمان، والرمل تحتها.'],
              ['الطالب', 'Where are the small stones?', 'أين الحصى الصغيرة؟'],
              ['المعلم', 'They are between the big rocks.', 'إنها بين الصخور الكبيرة.'],
              ['الطالب', 'Is there water in the jar too?', 'هل يوجد ماء في البرطمان أيضاً؟'],
              ['المعلم', 'Yes. And now, is there any space? No! Put the big rocks first.', 'نعم. والآن، هل بقي مكان؟ لا! ضع الصخور الكبيرة أولاً.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أي حرف جر يعني «داخل»؟', ['in', 'on', 'at', 'under'], 0, 'in تعني داخل شيء أو مساحة.'),
            X.mcq('vocabulary', 'ما معنى «full»؟', ['ممتلئ', 'فارغ', 'ثقيل', 'رخيص'], 0, 'full = ممتلئ، عكس empty.'),
            X.fill('grammar', 'أكمل بالحرف المناسب:', 'The rocks are ____ the jar. (داخل)', 'in', 'الداخل يُعبَّر عنه بـ in.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['The', 'sand', 'is', 'under', 'the', 'rocks.'], 'الترتيب: فاعل + is + حرف جر + اسم.'),
            X.translate('ترجم إلى الإنجليزية: «البرطمان على الطاولة، والصخور في داخله.»', 'The jar is on the table, and the rocks are in it.', 'on للسطح و in للداخل، و it تعود على البرطمان.', ['The jar is on the table and the rocks are inside.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'The big rocks are in the jar, and the sand is under them.', ['الصخور الكبيرة داخل البرطمان والرمل تحتها', 'الرمل فوق الصخور', 'البرطمان فارغ', 'الصخور على الطاولة فقط'], 0, 'in = داخل، under = تحت.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'The pen is in the table.', 'The pen is on the table.', 'على سطح الطاولة نستخدم on.'),
            X.writing('اكتب جملتين تصف فيهما مكان شيئين في غرفتك باستخدام in/on/under/next to.', 8, ['on', 'under'], 'My phone is on the desk, and my bag is under the chair.', 'استخدمنا on للسطح و under للأسفل.'),
            X.speaking('انطق الجملة بوضوح مع تمييز on و in:', 'The jar is on the table, and the rocks are in the jar.', 'on /ɑːn/ للسطح، in /ɪn/ للداخل.')
          ],
          homework: 'ضع ثلاثة أشياء أمامك (كتاب، كوب، قلم) واكتب ثماني جمل عن مواضعها باستخدام حروف جر مختلفة. ثم شاهد القصة الحادية والعشرين عند 10:54:45.'
        }),

        L('البيت الصغير: حروف الجر للزمان', 'The Little House: Prepositions of Time', {
          story: { n: 22, t: 41013, titleEn: 'The Little House', titleAr: 'البيت الصغير', book: 'The Obstacle Is the Way', rule: 'Prepositions of time' },
          objectives: [
            'استخدام in مع الشهور والسنوات والفصول وأجزاء اليوم.',
            'استخدام on مع الأيام والتواريخ.',
            'استخدام at مع الساعة واللحظات المحددة (at night, at noon).',
            'التمييز بين الأنواع الثلاثة في جمل عن الروتين.',
            'حذف حرف الجر مع yesterday / today / tomorrow.'
          ],
          sections: [
            S('متى؟ in / on / at', [
              'in + شهر أو سنة أو فصل أو جزء من اليوم: in July, in 1990, in winter, in the morning (لكن at night).',
              'on + يوم أو تاريخ: on Monday, on May 5th, on my birthday.',
              'at + ساعة أو لحظة: at 7 o\'clock, at noon, at midnight, at night. وأيضاً at the weekend (بريطاني) / on the weekend (أمريكي)، at Christmas.',
              'ولا نستخدم حرف الجر مع yesterday / today / tomorrow / next week / last year: I saw him yesterday (بلا in أو on).'
            ]),
            S('قصة قصيرة: البيت الصغير', [
              'Laura is a little girl. She lives with her family in a little house. In the winter, the snow is deep and the nights are long. On Sunday, the family reads together. At night, they sit near the fire. In 1868, they move to a new place. Life is hard, but Laura is happy: she has her family, and every day she learns something new.',
              'لورا فتاة صغيرة. تعيش مع عائلتها في بيت صغير. في الشتاء يكون الثلج عميقاً والليالي طويلة. يوم الأحد تقرأ العائلة معاً. في الليل يجلسون قرب النار. في عام 1868 ينتقلون إلى مكان جديد. الحياة صعبة، لكن لورا سعيدة: لديها عائلتها، وكل يوم تتعلم شيئاً جديداً.',
              'لاحظ: in the winter (فصل)، on Sunday (يوم)، at night (لحظة)، in 1868 (سنة).'
            ])
          ],
          examples: [
            E('We wake up at seven o\'clock.', 'نستيقظ في السابعة.', 'at + ساعة'),
            E('The party is on Friday.', 'الحفلة يوم الجمعة.', 'on + يوم'),
            E('It is cold in January.', 'الجو بارد في يناير.', 'in + شهر'),
            E('They moved to a new place in 1868.', 'انتقلوا إلى مكان جديد عام 1868.', 'in + سنة'),
            E('He reads at night and sleeps in the morning.', 'يقرأ ليلاً وينام صباحاً.', 'at night / in the morning')
          ],
          pron: [
            P('winter', '/ˈwɪntər/', 'وين-تَر', 'النبر على الأول'),
            P('Sunday', '/ˈsʌndeɪ/', 'سَن-دي', 'النبر على الأول'),
            P('night', '/naɪt/', 'نايت', 'الـ gh صامتة'),
            P('January', '/ˈdʒænjuˌeri/', 'جان-يو-إري', 'النبر على الأول'),
            P('clock', '/klɑːk/', 'كلاک', 'الـ ck في النهاية')
          ],
          vocab: [
            V('winter', 'شتاء', 'اسم', '/ˈwɪntər/', 'It snows in winter.', 'تثلج في الشتاء.'),
            V('snow', 'ثلج', 'اسم', '/snoʊ/', 'The children play in the snow.', 'يلعب الأطفال في الثلج.'),
            V('Sunday', 'الأحد', 'اسم', '/ˈsʌndeɪ/', 'We visit family on Sunday.', 'نزور العائلة يوم الأحد.'),
            V('night', 'ليل', 'اسم', '/naɪt/', 'I read at night.', 'أقرأ في الليل.'),
            V('clock', 'ساعة (حائط)', 'اسم', '/klɑːk/', 'Look at the clock!', 'انظر إلى الساعة!'),
            V('January', 'يناير', 'اسم', '/ˈdʒænjuˌeri/', 'January is the first month.', 'يناير هو الشهر الأول.'),
            V('move', 'ينتقل / يتحرك', 'فعل', '/muːv/', 'They moved to a new city.', 'انتقلوا إلى مدينة جديدة.'),
            V('birthday', 'عيد ميلاد', 'اسم', '/ˈbɜːrθdeɪ/', 'My birthday is in May.', 'عيد ميلادي في مايو.')
          ],
          grammar: [
            G('حروف الجر للزمان', 'Prepositions of Time', [
              'in: الشهور والسنوات والفصول وأجزاء اليوم (in July, in 1990, in winter, in the morning).',
              'on: الأيام والتواريخ (on Monday, on May 5th).',
              'at: الساعات واللحظات (at 7, at noon, at night). بلا حرف مع yesterday, today, tomorrow, next week, last year.'
            ], [
              E('The class starts at 9.', 'الحصة تبدأ في التاسعة.', 'at'),
              E('I was born in 2001.', 'وُلدت عام 2001.', 'in + سنة')
            ])
          ],
          mistakes: [
            M('I go to school in Friday.', 'I go to school on Friday.', 'الأيام تأخذ on.'),
            M('We met on 7 o\'clock.', 'We met at 7 o\'clock.', 'الساعة تأخذ at.'),
            M('I saw him in yesterday.', 'I saw him yesterday.', 'لا نستخدم حرف جر مع yesterday.')
          ],
          dialogues: [
            DLG('لورا وأمها في البيت الصغير', 'أم تسأل ابنتها عن تفاصيل يومها.', [
              ['الأم', 'When do we get up in winter?', 'متى نستيقظ في الشتاء؟'],
              ['لورا', 'We get up at six, before the sun.', 'نستيقظ في السادسة، قبل الشمس.'],
              ['الأم', 'And what do we do on Sunday?', 'وماذا نفعل يوم الأحد؟'],
              ['لورا', 'We read together and we rest.', 'نقرأ معاً ونستريح.'],
              ['الأم', 'What about the night?', 'وماذا عن الليل؟'],
              ['لورا', 'At night, we sit near the fire and tell stories.', 'في الليل نجلس قرب النار ونحكي القصص.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: We have English ____ Monday.', ['in', 'on', 'at', 'to'], 1, 'الأيام تأخذ on.'),
            X.mcq('vocabulary', 'ما معنى «winter»؟', ['شتاء', 'صيف', 'ربيع', 'خريف'], 0, 'winter = الشتاء، أبرد الفصول.'),
            X.fill('grammar', 'أكمل بحرف الجر المناسب:', 'The class starts ____ 9 o\'clock.', 'at', 'الساعة تأخذ at.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['It', 'is', 'cold', 'in', 'January.'], 'الترتيب: It is + صفة + in + شهر.'),
            X.translate('ترجم إلى الإنجليزية: «وُلدت في يوليو عام 2000.»', 'I was born in July 2000.', 'في الشهر والسنة نستخدم in، ولا نكررها حين يتتاليان.', ['I was born in July of 2000.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'We get up at six and read on Sunday.', ['نستيقظ في السادسة ونقرأ يوم الأحد', 'ننام في السادسة', 'نقرأ كل ليلة', 'نستيقظ في السابعة يوم الاثنين'], 0, 'at six للساعة، on Sunday لليوم.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'I go to school in Friday.', 'I go to school on Friday.', 'يوم الجمعة يأخذ on.'),
            X.writing('اكتب جملتين عن روتينك: واحدة بـ at والأخرى بـ on.', 8, ['at', 'on'], 'I wake up at seven o\'clock. On Friday, I visit my grandmother.', 'استخدمنا at مع الساعة و on مع اليوم.'),
            X.speaking('انطق الجملة مع تمييز in و at:', 'In the morning I study, and at night I read.', 'in the morning مقابل at night — استثناء يجب حفظه.')
          ],
          homework: 'اكتب خمس جمل عن أسبوعك باستخدام in / on / at (شهر، يوم، ساعة) ثم جملة بلا حرف جر مع yesterday. ثم شاهد القصة الثانية والعشرين عند 11:23:33.'
        }),

        L('ستة أشهر في إسبانيا: and / but / or', 'Six Months in Spain: and / but / or', {
          story: { n: 23, t: 44425, titleEn: 'Six Months in Spain', titleAr: 'ستة أشهر في إسبانيا', book: 'Fluent in Three Months', rule: 'and / but / or' },
          objectives: [
            'ربط الكلمات والجمل بـ and للإضافة و but للتقابل و or للاختيار.',
            'استخدام or بمعنى «ولا» في الجمل المنفية.',
            'تكوين جمل مركبة بسيطة وتجنب التكرار.',
            'استخلاص درس القصة: الأخطاء جزء من التعلم.'
          ],
          sections: [
            S('ثلاث كلمات تربط كل شيء', [
              'and تضيف: I read and I listen. و but تعارض: I read, but I don\'t speak. و or تخيّر: Coffee or tea?',
              'نربط جملتين كاملتين أو كلمتين: He is tired, but happy. Do you want tea or coffee?',
              'في النفي، or تعني «ولا»: I don\'t like tea or coffee (وليس and). ومع but نضع فاصلة غالباً في الجمل الطويلة.'
            ]),
            S('قصة قصيرة: ستة أشهر في إسبانيا', [
              'Benny goes to Spain for six months. He wants to learn Spanish, but he is afraid. He reads books, and he listens to audio. He does not speak. Then one day, he decides: "I can make mistakes, or I can stay silent." He chooses mistakes. He speaks in shops, and he speaks with taxi drivers. People laugh sometimes, but they help him. Six months later, he speaks Spanish every day. He is not perfect, but he is not afraid.',
              'يذهب بيني إلى إسبانيا لستة أشهر. يريد تعلم الإسبانية، لكنه خائف. يقرأ كتباً، ويستمع إلى تسجيلات. لا يتحدث. ثم في يوم ما يقرر: «أستطيع أن أخطئ، أو أستطيع أن أصمت». يختار الأخطاء. يتحدث في المتاجر، ويتحدث مع سائقي التاكسي. يضحك الناس أحياناً، لكنهم يساعدونه. بعد ستة أشهر، يتحدث الإسبانية كل يوم. ليس مثالياً، لكنه غير خائف.',
              'لاحظ: and للربط، but للتحول، or للاختيار بين «الأخطاء» و«الصمت».'
            ])
          ],
          examples: [
            E('I read and I listen.', 'أقرأ وأستمع.', 'and إضافة'),
            E('He reads, but he doesn\'t speak.', 'يقرأ لكنه لا يتحدث.', 'but تقابل'),
            E('Tea or coffee?', 'شاي أم قهوة؟', 'or اختيار'),
            E('It is small but strong.', 'إنه صغير لكنه قوي.', 'but بين صفتين'),
            E('Study or rest, but don\'t waste time.', 'ادرس أو استرح، لكن لا تضيّع الوقت.', 'or ثم but')
          ],
          pron: [
            P('Spain', '/speɪn/', 'سپين', 'حركة /eɪ/ ثم n'),
            P('Spanish', '/ˈspænɪʃ/', 'سپا-نِش', 'النبر على الأول'),
            P('mistake', '/mɪˈsteɪk/', 'مِس-تيك', 'النبر على الثاني'),
            P('silent', '/ˈsaɪlənt/', 'ساي-لِنت', 'النبر على الأول'),
            P('afraid', '/əˈfreɪd/', 'أَف-ريد', 'النبر على الثاني')
          ],
          vocab: [
            V('mistake', 'خطأ', 'اسم', '/mɪˈsteɪk/', 'Everyone makes mistakes.', 'الجميع يخطئ.'),
            V('speak', 'يتحدث', 'فعل', '/spiːk/', 'Do you speak Spanish?', 'هل تتحدث الإسبانية؟'),
            V('listen', 'يستمع', 'فعل', '/ˈlɪsən/', 'Listen to the audio twice.', 'استمع إلى التسجيل مرتين.'),
            V('choose', 'يختار', 'فعل', '/tʃuːz/', 'Choose one: tea or coffee.', 'اختر واحداً: شاي أم قهوة.'),
            V('laugh', 'يضحك', 'فعل', '/læf/', 'We laughed a lot yesterday.', 'ضحكنا كثيراً أمس.'),
            V('perfect', 'مثالي / كامل', 'صفة', '/ˈpɜːrfɪkt/', 'Nobody is perfect.', 'لا أحد مثالي.'),
            V('silent', 'صامت', 'صفة', '/ˈsaɪlənt/', 'He stayed silent for a minute.', 'بقي صامتاً دقيقة.'),
            V('afraid', 'خائف', 'صفة', '/əˈfreɪd/', 'Don\'t be afraid to ask.', 'لا تخف من السؤال.')
          ],
          grammar: [
            G('الروابط and / but / or', 'Linking Words', [
              'and للإضافة: She is smart and kind.',
              'but للتقابل: I am tired, but I am happy.',
              'or للاختيار: Do you want water or juice? وفي النفي تعني «ولا»: I don\'t like tea or coffee.'
            ], [
              E('He is young, but wise.', 'هو شاب لكن حكيم.', 'but'),
              E('Call me or send an email.', 'اتصل بي أو أرسل بريداً.', 'or')
            ])
          ],
          mistakes: [
            M('I am tired, and I am happy. (تقصد التقابل)', 'I am tired, but I am happy.', 'التقابل يحتاج but.'),
            M('I don\'t have a pen and a book.', 'I don\'t have a pen or a book.', 'في النفي نستخدم or بمعنى «ولا».'),
            M('Do you want tea but coffee?', 'Do you want tea or coffee?', 'الاختيار يحتاج or.')
          ],
          dialogues: [
            DLG('بيني وصديقه في إسبانيا', 'بيني تعلّم الإسبانية شهوراً لكنه يخاف الكلام.', [
              ['الصديق', 'You studied Spanish for months. Do you speak it?', 'درست الإسبانية لأشهر. هل تتحدثها؟'],
              ['بيني', 'I read well, but I don\'t speak. I am afraid of mistakes.', 'أقرأ جيداً، لكنني لا أتحدث. أخاف من الأخطاء.'],
              ['الصديق', 'You can stay silent, or you can try.', 'يمكنك أن تصمت، أو أن تحاول.'],
              ['بيني', 'Then I choose to try. Mistakes are part of learning.', 'إذن أختار المحاولة. الأخطاء جزء من التعلم.'],
              ['الصديق', 'People will help you, and they will not laugh at you.', 'الناس سيساعدونك، ولن يضحكوا عليك.'],
              ['بيني', 'Maybe some will laugh, but I will speak anyway!', 'ربما يضحك بعضهم، لكنني سأتحدث رغم ذلك!']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: I studied, ____ I didn\'t speak.', ['and', 'but', 'or', 'because'], 1, 'التقابل بين الدراسة وعدم الكلام يحتاج but.'),
            X.mcq('vocabulary', 'ما معنى «silent»؟', ['صامت', 'صاخب', 'سريع', 'غاضب'], 0, 'silent = صامت لا يتكلم.'),
            X.fill('grammar', 'أكمل بالرابط المناسب:', 'Do you want tea ____ coffee?', 'or', 'الاختيار بين شيئين يحتاج or.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['He', 'reads,', 'but', 'he', 'doesn\'t', 'speak.'], 'الترتيب: جملة + but + جملة منفية.'),
            X.translate('ترجم إلى الإنجليزية: «أنا خائف لكنني سأحاول.»', 'I am afraid, but I will try.', 'نستخدم but للتقابل بين الخوف والمحاولة.', ['I\'m afraid, but I\'ll try.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'You can make mistakes, or you can stay silent.', ['يمكنك أن تخطئ أو أن تصمت', 'يجب أن تصمت دائماً', 'لا توجد أخطاء', 'الخطأ ممنوع'], 0, 'or تقدّم اختيارين: الأخطاء أو الصمت.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'Do you want tea but coffee?', 'Do you want tea or coffee?', 'الاختيار يحتاج or وليس but.'),
            X.writing('اكتب جملتين عن تعلّم الإنجليزية مستخدماً but و or.', 8, ['but', 'or'], 'I can read English, but I speak slowly. I can practice more, or I can stay silent.', 'استخدمنا but للتقابل و or للاختيار.'),
            X.speaking('انطق الجملة بتوازن بين الإيجاب والنفي:', 'I am afraid, but I will speak, and I will not be silent.', 'أبرز but و not؛ and تربط الفعلين.')
          ],
          homework: 'اكتب فقرة قصيرة (4 أسطر) عن شيء تعلمته بصعوبة: استخدم and و but و or مرتين على الأقل. ثم شاهد القصة الثالثة والعشرين عند 12:20:25.'
        }),

        L('الدفع نقداً: because', 'Paid in Cash: because', {
          story: { n: 24, t: 46037, titleEn: 'Paid in Cash', titleAr: 'الدفع نقداً', book: 'The Snowball', rule: 'because' },
          objectives: [
            'استخدام because لذكر السبب مع جملة كاملة.',
            'التمييز بين because + جملة و because of + اسم.',
            'استخدام so للنتيجة دون جمعه مع because.',
            'تحليل سبب ونتيجة في قصة قصيرة.',
            'بناء جملة شخصية تشرح لماذا تتعلم الإنجليزية.'
          ],
          sections: [
            S('السبب: because', [
              'because + جملة كاملة: I am happy because I passed the exam. (فاعل + فعل).',
              'because of + اسم أو عبارة اسمية: We stayed home because of the rain.',
              'السبب والنتيجة: I practiced, so I improved = Because I practiced, I improved. و so تعني «لذلك». لا تجمع because و so في الجملة نفسها: Because it rained, so we stayed ✗.'
            ]),
            S('قصة قصيرة: الدفع نقداً', [
              'Warren is a young man. He is very smart, but he is afraid of speaking in front of people. In class, he does not raise his hand. He wants to be brave, but he cannot. One day, he decides to take a speaking course. He practices again and again. He speaks slowly, and he makes mistakes. But he does not stop. Years later, he speaks in front of thousands of people. He is not afraid anymore because he practiced a lot.',
              'وارن شاب. إنه ذكي جداً، لكنه يخاف من الكلام أمام الناس. في الصف لا يرفع يده. يريد أن يكون شجاعاً، لكنه لا يستطيع. في يوم ما يقرر أخذ دورة في الخطابة. يتدرب مراراً وتكراراً. يتحدث ببطء، ويخطئ. لكنه لا يتوقف. بعد سنوات، يتحدث أمام آلاف الناس. لم يعد خائفاً لأنه تدرب كثيراً.',
              'لاحظ: because تتبعها جملة كاملة (he practiced a lot)، ولا نقول because of he practiced.'
            ])
          ],
          examples: [
            E('He is afraid because he is new.', 'هو خائف لأنه جديد.', 'because + جملة'),
            E('She is happy because she passed.', 'هي سعيدة لأنها نجحت.', 'because + فاعل وفعل'),
            E('We stayed home because of the rain.', 'بقينا في البيت بسبب المطر.', 'because of + اسم'),
            E('He practiced a lot, so he improved.', 'تدرب كثيراً لذلك تحسّن.', 'so للنتيجة'),
            E('I study English because I love it.', 'أدرس الإنجليزية لأنني أحبها.', 'سبب شخصي')
          ],
          pron: [
            P('because', '/bɪˈkɔːz/', 'بِ-كوز', 'النبر على الثاني'),
            P('course', '/kɔːrs/', 'كورس', 'حركة طويلة /ɔː/ ثم rs'),
            P('brave', '/breɪv/', 'بريف', 'حركة /eɪ/ ثم v'),
            P('practice', '/ˈpræktɪs/', 'پراك-تِس', 'النبر على الأول'),
            P('stage', '/steɪdʒ/', 'ستيدج', 'حركة /eɪ/ ثم /dʒ/')
          ],
          vocab: [
            V('brave', 'شجاع', 'صفة', '/breɪv/', 'Be brave and speak up.', 'كن شجاعاً وتحدث.'),
            V('afraid', 'خائف', 'صفة', '/əˈfreɪd/', 'I am afraid of big dogs.', 'أخاف من الكلاب الكبيرة.'),
            V('course', 'دورة', 'اسم', '/kɔːrs/', 'She takes an English course.', 'تأخذ دورة في الإنجليزية.'),
            V('practice', 'تدريب', 'اسم / فعل', '/ˈpræktɪs/', 'Practice is important.', 'التدريب مهم.'),
            V('stage', 'منصة / مسرح', 'اسم', '/steɪdʒ/', 'He stood on the stage.', 'وقف على المنصة.'),
            V('reason', 'سبب', 'اسم', '/ˈriːzən/', 'What is the reason?', 'ما السبب؟'),
            V('improve', 'يحسّن', 'فعل', '/ɪmˈpruːv/', 'Reading improves your English.', 'القراءة تحسّن إنجليزيتك.'),
            V('result', 'نتيجة', 'اسم', '/rɪˈzʌlt/', 'The result was great.', 'كانت النتيجة رائعة.')
          ],
          grammar: [
            G('because / because of / so', 'because / because of / so', [
              'because + جملة: I stayed because I was tired.',
              'because of + اسم: I stayed because of the rain.',
              'so = لذلك: It rained, so I stayed home. لا نجمع because و so في الجملة نفسها.'
            ], [
              E('She cried because she lost her keys.', 'بكت لأنها أضاعت مفاتيحها.', 'because + جملة'),
              E('He was late because of traffic.', 'تأخر بسبب الزحام.', 'because of + اسم')
            ])
          ],
          mistakes: [
            M('I stayed home because of it was raining.', 'I stayed home because it was raining. / because of the rain.', 'because تتبعها جملة، و because of يتبعها اسم.'),
            M('Because I was tired, so I slept.', 'Because I was tired, I slept.', 'لا نجمع because و so.'),
            M('He improved because his practice.', 'He improved because he practiced.', 'السبب فعل يحتاج جملة كاملة.')
          ],
          dialogues: [
            DLG('وارن وصديقه', 'صديق يسأل وارن عن خوفه من الكلام أمام الناس.', [
              ['الصديق', 'Why don\'t you speak in class?', 'لماذا لا تتحدث في الصف؟'],
              ['وارن', 'Because I am afraid of people\'s eyes.', 'لأنني أخاف من أعين الناس.'],
              ['الصديق', 'But you are smart!', 'لكنك ذكي!'],
              ['وارن', 'I know, but smart is not enough. I want to be brave, so I will take a course.', 'أعرف، لكن الذكاء لا يكفي. أريد أن أكون شجاعاً، لذلك سآخذ دورة.'],
              ['الصديق', 'And why do you practice so much?', 'ولماذا تتدرب كثيراً؟'],
              ['وارن', 'Because practice makes me calm. I am not afraid anymore.', 'لأن التدريب يجعلني هادئاً. لم أعد خائفاً.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: I stayed home ____ it was raining.', ['because', 'but', 'or', 'so'], 0, 'السبب يحتاج because + جملة.'),
            X.mcq('vocabulary', 'ما معنى «brave»؟', ['شجاع', 'خائف', 'غاضب', 'هادئ'], 0, 'brave = شجاع، عكس afraid.'),
            X.fill('grammar', 'أكمل بالصيغة الصحيحة:', 'We stayed home ____ the rain. (because / because of)', 'because of', 'المطر اسم، فنستخدم because of + اسم.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['He', 'improved', 'because', 'he', 'practiced.'], 'الترتيب: نتيجة + because + سبب (جملة كاملة).'),
            X.translate('ترجم إلى الإنجليزية: «أدرس الإنجليزية لأنني أحبها.»', 'I study English because I love it.', 'because تشرح السبب، و it تعود على الإنجليزية.', ['I learn English because I love it.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'She is happy because she passed the exam.', ['هي سعيدة لأنها نجحت في الاختبار', 'هي حزينة لأنها رسبت', 'لم تأخذ الاختبار', 'الاختبار كان سهلاً جداً'], 0, 'because she passed = لأنها نجحت.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'Because I was tired, so I slept.', 'Because I was tired, I slept.', 'لا نجمع because و so، ويمكن القول I was tired, so I slept.', ['I was tired, so I slept.']),
            X.writing('اكتب جملتين: واحدة بـ because والأخرى بـ because of.', 9, ['because'], 'I study English because it is useful for my work. We stayed inside because of the hot weather.', 'استخدمنا because + جملة، و because of + اسم.'),
            X.speaking('انطق السبب بوضوح مع تشديد because:', 'I practice because I want to improve, so I am not afraid anymore.', 'because /bɪˈkɔːz/ بنبر على المقطع الثاني.')
          ],
          homework: 'اكتب فقرة (4 أسطر) تشرح فيها لماذا تتعلم الإنجليزية (because)، وما نتيجة ذلك (so). ثم شاهد القصة الرابعة والعشرين عند 12:47:17.'
        }),

        L('البقرة البنفسجية: الصفات قبل الأسماء', 'The Purple Cow: Adjectives before Nouns', {
          story: { n: 25, t: 47711, titleEn: 'The Purple Cow', titleAr: 'البقرة البنفسجية', book: 'Purple Cow', rule: 'Adjectives before nouns' },
          objectives: [
            'وضع الصفة قبل الاسم الموصوف: a purple cow.',
            'معرفة أن الصفة لا تُجمع مع الاسم الجمع: two purple cows.',
            'ترتيب صفتين أو ثلاثاً ترتيباً مقبولاً (رأي + حجم + لون).',
            'وصف منتج أو مكان بصفات متعددة.',
            'فهم فكرة «كن استثنائياً» من القصة.'
          ],
          sections: [
            S('الصفة قبل الاسم', [
              'الصفة تصف الاسم وتأتي قبله: a purple cow, a big house, a beautiful city. ولا تتغير مع الجمع: two purple cows (وليس purples cows).',
              'ترتيب الصفات التقريبي: رأي ← حجم ← عمر ← شكل/لون: a beautiful small old blue car.',
              'ومع be تأتي الصفة بعد الفعل: The cow is purple. أما مع الاسم فقبله: a purple cow.'
            ]),
            S('قصة قصيرة: البقرة البنفسجية', [
              'Imagine a long drive in the country. You see a brown cow, then another brown cow, then another. Soon you stop looking at them. Now imagine a purple cow. You stop your car, and you look. Why? Because it is different. Good products are like brown cows: normal. Great products are like purple cows: remarkable. If you want people to notice you, be different, and be different in a good way.',
              'تخيل رحلة طويلة في الريف. ترى بقرة بنية، ثم بقرة بنية أخرى، ثم أخرى. وسرعان ما تتوقف عن النظر إليها. الآن تخيل بقرة بنفسجية. تتوقف بسيارتك وتنظر. لماذا؟ لأنها مختلفة. المنتجات الجيدة مثل البقر البني: عادية. والمنتجات الرائعة مثل البقرة البنفسجية: استثنائية. إذا أردت أن يلاحظك الناس، فكن مختلفاً، وكن مختلفاً في الشيء الجيد.',
              'لاحظ: purple cow (صفة + اسم مفرد)، brown cows (صفة + اسم جمع بلا s على الصفة)، remarkable products.'
            ])
          ],
          examples: [
            E('It is a purple cow.', 'إنها بقرة بنفسجية.', 'صفة قبل اسم'),
            E('I see two brown cows.', 'أرى بقرتين بنيتين.', 'الصفة لا تُجمع'),
            E('The drive is long.', 'الرحلة طويلة.', 'صفة بعد be'),
            E('This is a remarkable product.', 'هذا منتج استثنائي.', 'صفة قبل اسم'),
            E('She has a beautiful small old house.', 'لديها بيت صغير قديم جميل.', 'ترتيب الصفات')
          ],
          pron: [
            P('purple', '/ˈpɜːrpəl/', 'پير-پِل', 'النبر على الأول'),
            P('cow', '/kaʊ/', 'كاو', 'حركة مزدوجة /aʊ/'),
            P('brown', '/braʊn/', 'براون', 'مثل cow لكن مع br'),
            P('remarkable', '/rɪˈmɑːrkəbəl/', 'رِ-ماركِ-بِل', 'النبر على الثاني'),
            P('beautiful', '/ˈbjuːtɪfəl/', 'بيو-تِ-فِل', 'النبر على الأول')
          ],
          vocab: [
            V('cow', 'بقرة', 'اسم', '/kaʊ/', 'The cow eats grass.', 'البقرة تأكل العشب.'),
            V('brown', 'بني', 'صفة', '/braʊn/', 'She has brown eyes.', 'لديها عيون بنية.'),
            V('purple', 'بنفسجي', 'صفة', '/ˈpɜːrpəl/', 'I like purple flowers.', 'أحب الزهور البنفسجية.'),
            V('different', 'مختلف', 'صفة', '/ˈdɪfərənt/', 'This book is different from that one.', 'هذا الكتاب مختلف عن ذاك.'),
            V('remarkable', 'استثنائي / مثير للانتباه', 'صفة', '/rɪˈmɑːrkəbəl/', 'Her story is remarkable.', 'قصتها استثنائية.'),
            V('product', 'منتج', 'اسم', '/ˈprɑːdʌkt/', 'This product is very popular.', 'هذا المنتج شائع جداً.'),
            V('notice', 'يلاحظ', 'فعل', '/ˈnoʊtɪs/', 'Did you notice the change?', 'هل لاحظت التغيير؟'),
            V('boring', 'ممل', 'صفة', '/ˈbɔːrɪŋ/', 'The film was boring.', 'كان الفيلم مملاً.')
          ],
          grammar: [
            G('الصفات قبل الأسماء', 'Adjectives before Nouns', [
              'الصفة قبل الاسم: a red car. ومع be بعدها: The car is red.',
              'الصفة لا تُجمع: two red cars (وليس reds).',
              'ترتيب تقريبي: opinion + size + age + color + noun: a lovely big old white house.'
            ], [
              E('He has a small black cat.', 'لديه قطة سوداء صغيرة.', 'size + color'),
              E('The story is boring.', 'القصة مملة.', 'صفة بعد be')
            ])
          ],
          mistakes: [
            M('two purples cows', 'two purple cows', 'الصفة لا تُجمع.'),
            M('a cow purple', 'a purple cow', 'الصفة قبل الاسم.'),
            M('The cows are purples.', 'The cows are purple.', 'بعد be تبقى الصفة بلا جمع.')
          ],
          dialogues: [
            DLG('في رحلة بين صديقين', 'صديقان في سيارة يمران بمراعٍ كثيرة.', [
              ['الصديق الأول', 'Look at those cows!', 'انظر إلى تلك الأبقار!'],
              ['الصديق الثاني', 'Brown cows, brown cows... I am bored.', 'بقر بني، بقر بني... لقد مللت.'],
              ['الصديق الأول', 'Imagine a purple cow!', 'تخيل بقرة بنفسجية!'],
              ['الصديق الثاني', 'I would stop the car immediately!', 'سأتوقف بالسيارة فوراً!'],
              ['الصديق الأول', 'Exactly. Remarkable is different.', 'بالضبط. الاستثنائي هو المختلف.'],
              ['الصديق الثاني', 'So our product must be a purple cow!', 'إذن منتجنا يجب أن يكون بقرة بنفسجية!']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: I see two ____ cows.', ['purples', 'purple', 'purple\'s', 'the purple'], 1, 'الصفة purple لا تُجمع.'),
            X.mcq('vocabulary', 'ما معنى «remarkable»؟', ['استثنائي / مثير للانتباه', 'ممل', 'غالٍ', 'قديم'], 0, 'remarkable = جدير بالانتباه والاستثناء.'),
            X.fill('grammar', 'أكمل بالصفة الصحيحة (purple / purples):', 'The cow is ____.', 'purple', 'بعد be تبقى الصفة مفردة بلا s.', ['purples']),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['She', 'has', 'a', 'beautiful', 'small', 'house.'], 'الترتيب: رأي (beautiful) قبل حجم (small).'),
            X.translate('ترجم إلى الإنجليزية: «أرى بقرتين بنيتين.»', 'I see two brown cows.', 'الصفة brown قبل الاسم cows، والاسم جمع.', ['I see 2 brown cows.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'A purple cow is remarkable, so people stop and look.', ['البقرة البنفسجية استثنائية فيتوقف الناس وينظرون', 'البقرة البنفسجية مملة', 'لا أحد ينظر إلى البقر', 'البقرة البنفسجية تطير'], 0, 'remarkable = استثنائية، و so = لذلك.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'There are two purples cows.', 'There are two purple cows.', 'الصفة لا تُجمع.'),
            X.writing('اكتب جملتين تصف فيهما منتجاً أو مكاناً بصفات متعددة (رأي + حجم + لون).', 9, ['a', 'is', 'very'], 'My phone is a very useful small black thing. It is fast and beautiful, and the screen is big.', 'استخدمنا الصفات قبل الأسماء (small black thing) وبعد be (is fast).'),
            X.speaking('انطق الجملة مع تمييز الصفات:', 'It is not a brown cow. It is a purple cow, and it is remarkable.', 'أبرز brown و purple و remarkable.')
          ],
          homework: 'اختر ثلاثة أشياء أمامك واكتب لكل منها جملة بصفين على الأقل (مثل: a useful small black phone). ثم شاهد القصة الخامسة والعشرين عند 13:15:11.'
        })
      ]
    },

    /* ================= a0-t6: الدورة الثانية — القصص 26–30 ================= */
    {
      id: 'a0-t6', slug: 'cycle-2-being', icon: 'rotate', color: '#0F766E',
      ar: 'الدورة الثانية: تثبيت الكينونة والوجود', en: 'Cycle 2: Reinforcing Being & Existence',
      desc: 'القصص 26–30 من الفيديو: صباح الخير يا سيدي، واقيات الركبة، الصندوق المقفل، البرطمان، قاعدة الـ5 ثوانٍ — دورة تثبيت لـ was/were و There is/are و There was/were و a/an/the وضمائر الفاعل.',
      lessons: [
        L('صباح الخير يا سيدي: was / were', 'Good Morning, Sir: was / were', {
          story: { n: 26, t: 49485, titleEn: 'Good Morning, Sir', titleAr: 'صباح الخير يا سيدي', book: 'How to Stop Worrying and Start Living', rule: 'was / were' },
          objectives: [
            'إتقان was/were مع المفرد والجمع في وصف الماضي.',
            'استخدام was/were للهوية والصفة والعمر والمكان والحالة.',
            'التمييز بين was/were العادية و There was/were.',
            'تطبيق درس القصة: الابتسامة تفتح الأبواب.'
          ],
          sections: [
            S('was / were مرة أخرى: بمزيد من التفاصيل', [
              'الضمائر: I/he/she/it + was؛ you/we/they + were. والاسم المفرد was، والجمع were.',
              'was/were تصف: الهوية (He was a soldier)، الصفة (The morning was cold)، العمر (I was ten in 2010)، المكان (They were at home)، والحالة (She was tired).',
              'الفرق عن there was/were: There was a man = يوجد رجل (نقدم شيئاً جديداً). The man was kind = الرجل كان طيباً (نتحدث عن معروف).'
            ]),
            S('قصة قصيرة: صباح الخير يا سيدي', [
              'Harold has a hard life. He loses his legs in an accident, and he is very sad. But one morning, a man says to him: "Good morning, sir!" with a big smile. Harold is surprised. He was a strong man before, and he is still a man now. He decides to smile too. Years later, many people visit him because his smile helps them. His legs were lost, but his hope was not.',
              'حياة هارولد صعبة. فقد ساقيه في حادث، وهو حزين جداً. لكن في صباح ما يقول له رجل: «صباح الخير يا سيدي!» بابتسامة كبيرة. يتفاجأ هارولد. كان رجلاً قوياً من قبل، وما زال رجلاً الآن. يقرر أن يبتسم أيضاً. بعد سنوات، يزوره كثير من الناس لأن ابتسامته تساعدهم. فقدت ساقاه، لكن أمله لم يُفقد.',
              'لاحظ: was مع he و the morning، و were مع his legs و they. و There was a smile على وجهه.'
            ])
          ],
          examples: [
            E('He was a strong man before.', 'كان رجلاً قوياً من قبل.', 'he + was'),
            E('His legs were lost in an accident.', 'فقد ساقيه في حادث.', 'جمع + were'),
            E('The morning was cold.', 'كان الصباح بارداً.', 'وصف'),
            E('They were at the hospital.', 'كانوا في المستشفى.', 'مكان في الماضي'),
            E('There was a big smile on his face.', 'كانت ابتسامة كبيرة على وجهه.', 'there was + مفرد')
          ],
          pron: [
            P('accident', '/ˈæksɪdənt/', 'أك-سِدِنت', 'النبر على الأول'),
            P('smile', '/smaɪl/', 'سمايل', 'حركة /aɪ/ ثم l'),
            P('surprised', '/sərˈpraɪzd/', 'سَر-برايزد', 'النبر على الثاني'),
            P('hope', '/hoʊp/', 'هوپ', 'حركة /oʊ/ ثم p'),
            P('visit', '/ˈvɪzɪt/', 'ڤي-زِت', 'النبر على الأول')
          ],
          vocab: [
            V('accident', 'حادث', 'اسم', '/ˈæksɪdənt/', 'There was a car accident near the school.', 'كان هناك حادث سيارة قرب المدرسة.'),
            V('smile', 'ابتسامة / يبتسم', 'اسم / فعل', '/smaɪl/', 'A smile can change a day.', 'الابتسامة قد تغيّر يوماً.'),
            V('leg', 'ساق', 'اسم', '/leɡ/', 'He hurt his leg in the game.', 'أصاب ساقه في المباراة.'),
            V('hope', 'أمل', 'اسم', '/hoʊp/', 'Never lose hope.', 'لا تفقد الأمل أبداً.'),
            V('surprised', 'متفاجئ', 'صفة', '/sərˈpraɪzd/', 'I was surprised by the news.', 'تفاجأت بالخبر.'),
            V('visit', 'يزور', 'فعل', '/ˈvɪzɪt/', 'We visit our grandmother on Friday.', 'نزور جدتنا يوم الجمعة.'),
            V('strong', 'قوي', 'صفة', '/strɔːŋ/', 'She was strong after the surgery.', 'كانت قوية بعد الجراحة.'),
            V('sad', 'حزين', 'صفة', '/sæd/', 'He was sad, but he did not stop.', 'كان حزيناً، لكنه لم يتوقف.')
          ],
          grammar: [
            G('was / were بكل استخداماتها', 'was / were in Detail', [
              'was: I/he/she/it/مفرد. were: you/we/they/جمع.',
              'الاستخدامات: هوية، صفة، عمر، مكان، حالة.',
              'مقابل there was/were: التقديم الجديد مقابل الحديث عن معروف.'
            ], [
              E('I was at work at nine.', 'كنت في العمل في التاسعة.', 'مكان'),
              E('The teachers were very kind.', 'كان المعلمون لطفاء جداً.', 'جمع')
            ])
          ],
          mistakes: [
            M('His legs was lost.', 'His legs were lost.', 'legs جمع → were.'),
            M('There were a big smile on his face.', 'There was a big smile on his face.', 'a big smile مفرد → there was.'),
            M('I were ten years old in 2010.', 'I was ten years old in 2010.', 'الضمير I يأخذ was.')
          ],
          dialogues: [
            DLG('هارولد وزائر', 'زائر يدخل غرفة هارولد صباحاً.', [
              ['الزائر', 'Good morning, sir! How are you today?', 'صباح الخير يا سيدي! كيف حالك اليوم؟'],
              ['هارولد', 'I was sad yesterday, but I am better today.', 'كنت حزيناً أمس، لكنني أفضل اليوم.'],
              ['الزائر', 'Your smile was famous in the hospital!', 'كانت ابتسامتك مشهورة في المستشفى!'],
              ['هارولد', 'Was it? I was surprised when people smiled at me first.', 'هل كانت؟ تفاجأت حين ابتسم لي الناس أولاً.'],
              ['الزائر', 'There were many people who wanted to see you.', 'كان كثير من الناس يريدون رؤيتك.'],
              ['هارولد', 'Then I was lucky. A smile is easy, and it helps.', 'إذن كنت محظوظاً. الابتسامة سهلة، وهي تساعد.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: His legs ____ lost in the accident.', ['was', 'were', 'is', 'are'], 1, 'legs جمع، وفي الماضي نستخدم were.'),
            X.mcq('vocabulary', 'ما معنى «hope»؟', ['أمل', 'خوف', 'حزن', 'غضب'], 0, 'hope = أمل وتطلع إلى الأفضل.'),
            X.fill('grammar', 'أكمل بفعل الكينونة الماضي:', 'I ____ ten years old in 2010.', 'was', 'الضمير I يأخذ was.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['The', 'morning', 'was', 'cold', 'and', 'quiet.'], 'الترتيب: فاعل مفرد + was + صفتان.'),
            X.translate('ترجم إلى الإنجليزية: «كانت الابتسامة على وجهه، وكان سعيداً.»', 'There was a smile on his face, and he was happy.', 'نقدم الابتسامة بـ There was، ثم نصف حالته بـ was.', ['A smile was on his face, and he was happy.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'There were many people at the hospital, and they were kind.', ['كان كثير من الناس في المستشفى وكانوا لطفاء', 'كان المستشفى فارغاً', 'كان الناس غاضبين', 'لم يكن هناك أحد'], 0, 'There were للجمع، و were kind وصفهم.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'His legs was strong before.', 'His legs were strong before.', 'legs جمع → were.'),
            X.writing('اكتب جملتين عن يوم لا تنساه: أين كنت؟ وكيف كنت؟ استخدم was/were.', 9, ['was', 'were'], 'Last year I was in Cairo with my family. We were at the museum, and I was very happy.', 'استخدمنا was مع I، و were مع We (جمع).'),
            X.speaking('انطق الجملة بوضوح مع تشديد was:', 'I was tired, but I was not sad, because there was hope.', 'كان في الماضي was، وفي الحاضر is؛ أبرز الفرق.')
          ],
          homework: 'اكتب فقرة (4 أسطر) عن يوم صعب مررت به: أين كنت؟ من كان معك؟ وكيف شعرت؟ استخدم was/were ثم شاهد القصة السادسة والعشرين عند 13:44:45.'
        }),

        L('واقيات الركبة: There is / There are', 'The Knee Pads: There is / There are', {
          story: { n: 27, t: 51346, titleEn: 'The Knee Pads', titleAr: 'واقيات الركبة', book: 'The Everything Store', rule: 'There is / There are' },
          objectives: [
            'إتقان There is/are مع المفرد والجمع وغير المعدود.',
            'التمييز بين There is و It is في السياق.',
            'طرح السؤال Is there...? / Are there...? والنفي.',
            'وصف مكان عمل مزدحم بدقة.'
          ],
          sections: [
            S('There is / There are: نظرة أعمق', [
              'There is + مفرد أو غير معدود: There is a box. There is water. و There are + جمع: There are boxes.',
              'مقابل it/they: There is a box on the floor = يوجد صندوق (معلومة جديدة). It is on the floor = هو على الأرض (الصندوق معروف).',
              'السؤال: Is there a pen? Yes, there is. Are there pens? Yes, there are. والنفي: There isn\'t / There aren\'t (any).'
            ]),
            S('قصة قصيرة: واقيات الركبة', [
              'In the early days of Amazon, the workers pack books on the floor. There are boxes everywhere, and there is no space to walk. A worker says: "There is a problem: my knees hurt!" The boss listens, and the team buys knee pads. There is a small change, but the workers are faster and happier. Sometimes a small idea is a big help.',
              'في أيام أمازون الأولى، يعمل الموظفون في تغليف الكتب على الأرض. توجد صناديق في كل مكان، ولا يوجد مكان للمشي. يقول عامل: «توجد مشكلة: ركبتاي تؤلمانني!» يستمع المدير، ويشتري الفريق واقيات للركبة. إنه تغيير صغير، لكن الموظفين أسرع وأسعد. أحياناً تكون الفكرة الصغيرة مساعدة كبيرة.',
              'لاحظ: There are مع boxes جمع، و There is مع a problem و a small change (مفرد) و no space (غير معدود).'
            ])
          ],
          examples: [
            E('There are boxes everywhere.', 'توجد صناديق في كل مكان.', 'جمع'),
            E('There is no space to walk.', 'لا يوجد مكان للمشي.', 'غير معدود / مفرد'),
            E('Is there a problem?', 'هل توجد مشكلة؟', 'سؤال مفرد'),
            E('There aren\'t enough tables.', 'لا توجد طاولات كافية.', 'نفي جمع'),
            E('It is a small change.', 'إنه تغيير صغير.', 'It is مقابل There is')
          ],
          pron: [
            P('boxes', '/ˈbɑːksɪz/', 'باك-سِز', 'النهاية /ɪz/'),
            P('knees', '/niːz/', 'نيز', 'الـ k صامتة'),
            P('pads', '/pædz/', 'بادز', 'حركة /æ/ ثم dz'),
            P('everywhere', '/ˈevriwer/', 'إڤ-ري-وير', 'النبر على الأول'),
            P('problem', '/ˈprɑːbləm/', 'پرا-بلِم', 'النبر على الأول')
          ],
          vocab: [
            V('box', 'صندوق', 'اسم', '/bɑːks/', 'The box is heavy.', 'الصندوق ثقيل.'),
            V('knee', 'ركبة', 'اسم', '/niː/', 'My knee hurts after running.', 'ركبتي تؤلمني بعد الجري.'),
            V('pad', 'واقية / وسادة', 'اسم', '/pæd/', 'Wear knee pads when you skate.', 'ارتدِ واقيات ركبة عند التزلج.'),
            V('space', 'مساحة', 'اسم', '/speɪs/', 'There is no space here.', 'لا توجد مساحة هنا.'),
            V('problem', 'مشكلة', 'اسم', '/ˈprɑːbləm/', 'Every problem has a solution.', 'لكل مشكلة حل.'),
            V('change', 'تغيير', 'اسم / فعل', '/tʃeɪndʒ/', 'A small change can help.', 'التغيير الصغير قد يساعد.'),
            V('faster', 'أسرع', 'صفة / ظرف', '/ˈfæstər/', 'Now we work faster.', 'الآن نعمل أسرع.'),
            V('help', 'مساعدة / يساعد', 'اسم / فعل', '/help/', 'Thank you for your help.', 'شكراً لمساعدتك.')
          ],
          grammar: [
            G('There is / are: إتقان الاستخدام', 'There is / There are: Mastery', [
              'There is + مفرد/غير معدود. There are + جمع.',
              'السؤال: Is there...? / Are there...? النفي: There isn\'t / There aren\'t (any).',
              'الفرق عن it/they: هناك يقدّم شيئاً جديداً، أما it/they فيشيران إلى معلوم.'
            ], [
              E('There is a cat under the table.', 'توجد قطة تحت الطاولة.', 'جديد'),
              E('It is very small.', 'إنها صغيرة جداً.', 'معلوم')
            ])
          ],
          mistakes: [
            M('There is many boxes.', 'There are many boxes.', 'boxes جمع → are.'),
            M('It is a problem in the office. (بمعنى توجد مشكلة)', 'There is a problem in the office.', 'نقدم المشكلة الجديدة بـ There is.'),
            M('There are water on the floor.', 'There is water on the floor.', 'water غير معدود → is.')
          ],
          dialogues: [
            DLG('في المستودع: عاملان', 'موظفان يحاولان ترتيب الصناديق في مساحة ضيقة.', [
              ['العامل الأول', 'Is there space for these boxes?', 'هل توجد مساحة لهذه الصناديق؟'],
              ['العامل الثاني', 'No, there isn\'t. There are boxes everywhere!', 'لا توجد. هناك صناديق في كل مكان!'],
              ['العامل الأول', 'My knees hurt. There is no place to work!', 'ركبتاي تؤلمانني. لا يوجد مكان للعمل!'],
              ['العامل الثاني', 'Look, there are knee pads in that bag!', 'انظر، توجد واقيات ركبة في تلك الحقيبة!'],
              ['العامل الأول', 'Really? Are there enough for everyone?', 'حقاً؟ هل توجد واقيات كافية للجميع؟'],
              ['العامل الثاني', 'Yes, there are. Now we can work faster!', 'نعم، توجد. الآن يمكننا العمل أسرع!']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: ____ many boxes on the floor.', ['There is', 'It is', 'There are', 'They is'], 2, 'many boxes جمع → There are.'),
            X.mcq('vocabulary', 'ما معنى «knee»؟', ['ركبة', 'كوع', 'كتف', 'قدم'], 0, 'knee = الركبة، والـ k صامتة.'),
            X.fill('grammar', 'أكمل بالبداية الصحيحة (There / It):', '____ is no space to walk.', 'There', 'نقدم عدم وجود المساحة بـ There is no space.'),
            X.order('رتّب الكلمات لتكوين سؤال صحيح:', ['Are', 'there', 'enough', 'knee', 'pads?'], 'السؤال: Are there + جمع؟'),
            X.translate('ترجم إلى الإنجليزية: «لا توجد طاولات كافية، توجد صناديق في كل مكان.»', 'There aren\'t enough tables; there are boxes everywhere.', 'نفي الجمع There aren\'t، ثم إثبات There are.', ['There are not enough tables, and there are boxes everywhere.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'There is a problem, but there are also good ideas.', ['توجد مشكلة لكن توجد أيضاً أفكار جيدة', 'لا توجد مشكلة', 'كل الأفكار سيئة', 'لا أحد يتحدث'], 0, 'There is a problem (مفرد) لكن there are good ideas (جمع).'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'There is many boxes.', 'There are many boxes.', 'boxes جمع → There are.'),
            X.writing('اكتب جملتين تصف فيهما مكان عمل أو دراسة مزدحم: استخدم There is و There are و There aren\'t.', 10, ['there', 'are', 'is'], 'There is a small desk in our office, and there are many papers on it. There aren\'t enough chairs, so we stand sometimes.', 'استخدمنا is مع desk (مفرد) و are مع papers/chairs (جمع)، و aren\'t للنفي.'),
            X.speaking('انطق الجملة بوضوح مع التمييز بين is و are:', 'There is a problem, but there are good ideas, too.', 'is للمفرد و are للجمع؛ أبرزهما.')
          ],
          homework: 'صف غرفة الموظفين أو الصف الذي تدرس فيه في ست جمل: استخدم There is/are و It is/They are بشكل صحيح. ثم شاهد القصة السابعة والعشرين عند 14:15:46.'
        }),

        L('الصندوق المقفل: There was / There were', 'The Locked Box: There was / There were', {
          story: { n: 28, t: 52982, titleEn: 'The Locked Box', titleAr: 'الصندوق المقفل', book: 'Atomic Habits', rule: 'There was / There were' },
          objectives: [
            'إتقان There was/were مع المفرد والجمع وغير المعدود.',
            'تكوين النفي There wasn\'t/weren\'t والسؤال Was there...? Were there...?',
            'التمييز بين There was a box و The box was locked.',
            'فهم فكرة «بعد بسيط يقلل المشتتات».'
          ],
          sections: [
            S('There was / There were: نظرة أعمق', [
              'There was + مفرد أو غير معدود: There was a party. There was too much noise. و There were + جمع: There were visitors.',
              'النفي: There wasn\'t (a box)، There weren\'t (any clothes). والسؤال: Was there...? Were there...?',
              'تذكّر: There was a box ≠ The box was locked. الأولى تقدم شيئاً جديداً، والثانية تصف شيئاً معروفاً.'
            ]),
            S('قصة قصيرة: الصندوق المقفل', [
              'Victor Hugo has a deadline, but he writes slowly. There are parties, visitors, and many distractions. So he makes a strange plan: he takes his clothes off, locks them in a box, and hides the box. Now there is nothing to wear outdoors! He cannot go out, so he stays home and writes. Months later, his book is finished. There was a locked box, but there was also a finished book.',
              'لدى فيكتور هوغو موعد نهائي، لكنه يكتب ببطء. توجد حفلات وزوار ومشتتات كثيرة. لذلك يضع خطة غريبة: يخلع ملابسه، يقفلها في صندوق، ويخفي الصندوق. الآن لا يوجد شيء يلبسه للخروج! لا يستطيع الخروج، فيبقى في البيت ويكتب. بعد أشهر، ينتهي كتابه. كان هناك صندوق مقفل، لكن كان هناك أيضاً كتاب منتهٍ.',
              'لاحظ: There are مع الحفلات والزوار (جمع)، و There is مع nothing (مفرد)، و There was مع الصندوق والكتاب (مفرد).'
            ])
          ],
          examples: [
            E('There were many parties.', 'كانت هناك حفلات كثيرة.', 'جمع'),
            E('There was too much noise.', 'كان هناك ضجيج كثير.', 'غير معدود'),
            E('Was there a box in the room?', 'هل كان هناك صندوق في الغرفة؟', 'سؤال'),
            E('There weren\'t any clothes outside the box.', 'لم تكن هناك أي ملابس خارج الصندوق.', 'نفي جمع'),
            E('The box was locked.', 'كان الصندوق مقفلاً.', 'وصف شيء معروف')
          ],
          pron: [
            P('locked', '/lɑːkt/', 'لاكت', 'النهاية /kt/'),
            P('clothes', '/kloʊðz/', 'كلوذز', 'الصوت /ð/ ثم /z/'),
            P('hide', '/haɪd/', 'هايد', 'حركة /aɪ/'),
            P('finish', '/ˈfɪnɪʃ/', 'فِ-نِش', 'النبر على الأول'),
            P('deadline', '/ˈdedlaɪn/', 'ديد-لاين', 'اسم مركب والنبر على الأول')
          ],
          vocab: [
            V('lock', 'يقفل', 'فعل', '/lɑːk/', 'Lock the door at night.', 'أقفل الباب ليلاً.'),
            V('box', 'صندوق', 'اسم', '/bɑːks/', 'Put the toys in the box.', 'ضع الألعاب في الصندوق.'),
            V('clothes', 'ملابس', 'اسم جمع', '/kloʊðz/', 'I bought new clothes.', 'اشتريت ملابس جديدة.'),
            V('hide', 'يخفي', 'فعل', '/haɪd/', 'She hid the gift under the bed.', 'أخفت الهدية تحت السرير.'),
            V('finish', 'ينهي', 'فعل', '/ˈfɪnɪʃ/', 'Finish your homework first.', 'أنهِ واجبك أولاً.'),
            V('deadline', 'موعد نهائي', 'اسم', '/ˈdedlaɪn/', 'The deadline is tomorrow.', 'الموعد النهائي غداً.'),
            V('distraction', 'تشتيت / ما يشتت', 'اسم', '/dɪˈstrækʃən/', 'The phone is a big distraction.', 'الهاتف مشتت كبير.'),
            V('plan', 'خطة', 'اسم', '/plæn/', 'What is your plan?', 'ما خطتك؟')
          ],
          grammar: [
            G('There was / were: إتقان', 'There was / There were: Mastery', [
              'There was + مفرد/غير معدود. There were + جمع.',
              'السؤال: Was there...? Were there...? النفي: There wasn\'t / There weren\'t.',
              'الفرق عن was/were العادية: There was a box (شيء جديد) / The box was heavy (معروف).'
            ], [
              E('There was a long line at the door.', 'كان هناك طابور طويل عند الباب.', 'جديد'),
              E('The line was long.', 'كان الطابور طويلاً.', 'معروف')
            ])
          ],
          mistakes: [
            M('There was many visitors.', 'There were many visitors.', 'visitors جمع.'),
            M('There were a party.', 'There was a party.', 'a party مفرد.'),
            M('Was there many people?', 'Were there many people?', 'people جمع → Were there.')
          ],
          dialogues: [
            DLG('فيكتور هوغو وصديقه', 'صديق يزور الكاتب في منزله أثناء العمل على رواية.', [
              ['الصديق', 'Were there many visitors yesterday?', 'هل كان هناك زوار كثيرون أمس؟'],
              ['فيكتور', 'Yes, there were. And there was a big party!', 'نعم. وكانت هناك حفلة كبيرة!'],
              ['الصديق', 'Then how do you finish your book?', 'إذن كيف تنهي كتابك؟'],
              ['فيكتور', 'There was a problem, so I made a plan.', 'كانت هناك مشكلة، فوضعت خطة.'],
              ['الصديق', 'What plan?', 'ما الخطة؟'],
              ['فيكتور', 'I locked my clothes in a box. Now there is nothing to wear outside!', 'أقفلت ملابسي في صندوق. الآن لا يوجد شيء ألبسه للخروج!']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: ____ many visitors in the house yesterday.', ['There was', 'There were', 'There is', 'It was'], 1, 'visitors جمع في الماضي → There were.'),
            X.mcq('vocabulary', 'ما معنى «deadline»؟', ['موعد نهائي', 'صندوق', 'ملابس', 'خطة'], 0, 'deadline = آخر موعد لإتمام شيء.'),
            X.fill('grammar', 'أكمل بالبداية الصحيحة:', '____ was a big party last night.', 'There', 'نقدم حدثاً لم يُذكر من قبل بـ There was.'),
            X.order('رتّب الكلمات لتكوين سؤال صحيح:', ['Were', 'there', 'many', 'people', 'at', 'the', 'party?'], 'السؤال: Were there + جمع؟'),
            X.translate('ترجم إلى الإنجليزية: «لم تكن هناك ملابس خارج الصندوق.»', 'There weren\'t any clothes outside the box.', 'clothes جمع → There weren\'t.', ['There were no clothes outside the box.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'There was a locked box, but there was also a finished book.', ['كان هناك صندوق مقفل، لكن كان هناك أيضاً كتاب منتهٍ', 'كان الصندوق فارغاً', 'لم يُنهِ فيكتور الكتاب', 'كان هناك كتابان في الصندوق'], 0, 'There was a locked box (مفرد) و there was a finished book (مفرد).'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'There was many visitors.', 'There were many visitors.', 'visitors جمع → There were.'),
            X.writing('اكتب جملتين عن يوم مزدحم تتذكر أنه كان فيه أشياء كثيرة: استخدم There was/were.', 9, ['there', 'was', 'were'], 'There were many people at the wedding, and there was a big dinner. There was music all night.', 'استخدمنا were مع people (جمع) و was مع dinner و music (مفرد/غير معدود).'),
            X.speaking('انطق الجملة بوضوح مع التمييز بين was و were:', 'There was a problem, and there were too many distractions.', 'was للمفرد، were للجمع؛ أبرزهما.')
          ],
          homework: 'اكتب خمس جمل عن بيت جدك أو جدتك قديماً: ماذا كان يوجد فيه؟ استخدم There was/were ثم جملة منفية. ثم شاهد القصة الثامنة والعشرين عند 14:43:02.'
        }),

        L('البرطمان: a / an / the', 'The Jar: a / an / the', {
          story: { n: 29, t: 54860, titleEn: 'The Jar', titleAr: 'البرطمان', book: 'Talk Like TED', rule: 'a / an / the' },
          objectives: [
            'إتقان الاختيار بين a/an/the حسب المعرفة والصوت.',
            'استخدام the عند التكرار أو الاشتهار أو التفرد.',
            'ترك الأداة مع الجمع العام وغير المعدود العام.',
            'فهم كيف تقدم فكرة كبيرة بأداة بسيطة.'
          ],
          sections: [
            S('a / an / the: نظرة أعمق', [
              'أول ذكر: a/an (Bill Gates holds a jar). وعند التكرار: the (The jar is small). والفريد أو المعروف: the sun, the president.',
              'an حسب الصوت: an hour, an idea, an old jar؛ و a university, a useful idea.',
              'بلا أداة: الجمع العام (Mosquitoes fly)، وغير المعدود العام (Malaria is dangerous)، وأسماء العلم (Bill Gates, TED).'
            ]),
            S('قصة قصيرة: البرطمان', [
              'Bill Gates stands on a stage. He holds a small jar. "Malaria is a big problem," he says, "and it is not only far away." He opens the jar. "There is no reason only poor people should have the experience." The mosquitoes fly out, and the audience laughs nervously. The jar is empty, but the idea is not: an illness can travel, and a rich man can care.',
              'يقف بيل غيتس على منصة. يمسك برطماناً صغيراً. يقول: «الملاريا مشكلة كبيرة، وهي ليست بعيدة فقط». يفتح البرطمان: «لا يوجد سبب أن يعيش الفقراء وحدهم هذه التجربة». يطير البعوض، ويضحك الجمهور بتوتر. البرطمان فارغ، لكن الفكرة ليست فارغة: المرض يمكن أن ينتقل، والغني يمكن أن يهتم.',
              'لاحظ: a small jar (أول ذكر)، the jar (بعد ذكره)، an illness (صوت حركة)، the idea (معروفة)، و Malaria بلا أداة (مرض عام).'
            ])
          ],
          examples: [
            E('He holds a small jar.', 'يمسك برطماناً صغيراً.', 'أول ذكر'),
            E('The jar is full of mosquitoes.', 'البرطمان مليء بالبعوض.', 'ذكر سابقاً'),
            E('It is an idea, not an insect.', 'إنها فكرة، لا حشرة.', 'an حسب الصوت'),
            E('Malaria is a dangerous disease.', 'الملاريا مرض خطير.', 'a مع وصف مفرد'),
            E('Mosquitoes travel fast.', 'البعوض ينتقل بسرعة.', 'جمع عام بلا أداة')
          ],
          pron: [
            P('jar', '/dʒɑːr/', 'جار', 'ج ثم r'),
            P('malaria', '/məˈleriə/', 'مَ-لي-ريا', 'النبر على الثاني'),
            P('mosquitoes', '/məˈskiːtoʊz/', 'مَ-سكيتوز', 'النهاية /z/'),
            P('stage', '/steɪdʒ/', 'ستيدج', 'حركة /eɪ/ ثم /dʒ/'),
            P('nervous', '/ˈnɜːrvəs/', 'نير-ڤِس', 'النبر على الأول')
          ],
          vocab: [
            V('jar', 'برطمان', 'اسم', '/dʒɑːr/', 'The jar is on the shelf.', 'البرطمان على الرف.'),
            V('mosquito', 'بعوضة', 'اسم', '/məˈskiːtoʊ/', 'A mosquito bit my arm.', 'عضت بعوضة ذراعي.'),
            V('disease', 'مرض', 'اسم', '/dɪˈziːz/', 'Malaria is a serious disease.', 'الملاريا مرض خطير.'),
            V('stage', 'منصة / مسرح', 'اسم', '/steɪdʒ/', 'She sang on the stage.', 'غنّت على المسرح.'),
            V('audience', 'جمهور', 'اسم', '/ˈɔːdiəns/', 'The audience clapped loudly.', 'صفق الجمهور بقوة.'),
            V('laugh', 'يضحك', 'فعل', '/læf/', 'Everyone laughed at the joke.', 'ضحك الجميع على النكتة.'),
            V('rich', 'غني', 'صفة', '/rɪtʃ/', 'He is rich but generous.', 'هو غني لكنه كريم.'),
            V('poor', 'فقير', 'صفة', '/pʊr/', 'Poor families need help.', 'الأسر الفقيرة تحتاج المساعدة.')
          ],
          grammar: [
            G('الأدوات: إتقان a/an/the', 'Articles: Mastery', [
              'a/an للشيء غير المعروف أول مرة، حسب الصوت. the للمعروف أو المذكور أو الفريد. بلا أداة للجمع العام وغير المعدود العام.',
              'قاعدة سريعة: هل السامع يعرف أي شيء تقصده؟ إذا نعم → the، إذا لا → a/an، إذا كان الحديث عاماً → بلا أداة.'
            ], [
              E('I saw a dog. The dog was brown.', 'رأيت كلباً. كان الكلب بنياً.', 'a ثم the'),
              E('Honesty is the best policy.', 'الصدق أفضل سياسة.', 'the مع التفضيل')
            ])
          ],
          mistakes: [
            M('He holds the small jar. (أول ذكر)', 'He holds a small jar.', 'أول ذكر يحتاج a/an.'),
            M('It is a idea.', 'It is an idea.', 'idea تبدأ بصوت حركة → an.'),
            M('The mosquitoes are insects. (حديث عام)', 'Mosquitoes are insects.', 'الجمع العام بلا أداة.')
          ],
          dialogues: [
            DLG('بيل وصديقه بعد المحاضرة', 'صديق يسأل بيل عن مفاجأة البرطمان على المنصة.', [
              ['الصديق', 'Was there a jar in your hand?', 'هل كان في يدك برطمان؟'],
              ['بيل', 'Yes. I opened a jar of mosquitoes on the stage!', 'نعم. فتحت برطمان بعوض على المنصة!'],
              ['الصديق', 'The audience laughed?', 'هل ضحك الجمهور؟'],
              ['بيل', 'Nervously! The mosquitoes were not dangerous, but the idea is.', 'بتوتر! البعوض لم يكن خطراً، لكن الفكرة خطيرة.'],
              ['الصديق', 'So you wanted an unforgettable moment?', 'إذن أردت لحظة لا تُنسى؟'],
              ['بيل', 'Exactly. A simple jar can teach a big lesson.', 'بالضبط. برطمان بسيط يمكن أن يعلّم درساً كبيراً.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: He holds ____ small jar.', ['a', 'an', 'the', '—'], 0, 'أول ذكر لمفرد يبدأ بصوت ساكن → a.'),
            X.mcq('vocabulary', 'ما معنى «audience»؟', ['جمهور', 'ممثل', 'ميكروفون', 'مسرح'], 0, 'audience = الجمهور المستمع أو المشاهد.'),
            X.fill('grammar', 'أكمل بالأداة الصحيحة:', 'It is ____ idea, not an insect.', 'an', 'idea تبدأ بصوت حركة → an.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['The', 'jar', 'is', 'full', 'of', 'mosquitoes.'], 'الترتيب: the + اسم معروف + is + وصف.'),
            X.translate('ترجم إلى الإنجليزية: «فتح برطماناً على المنصة، فضحك الجمهور.»', 'He opened a jar on the stage, so the audience laughed.', 'a jar أول ذكر، the stage معروفة، the audience معلوم.', ['He opened a jar on the stage and the audience laughed.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'A simple jar can teach a big lesson.', ['برطمان بسيط يمكن أن يعلّم درساً كبيراً', 'البرطمان غالٍ جداً', 'لا أحد فهم الفكرة', 'البرطمان فارغ دائماً'], 0, 'a simple jar (غير معروف) و a big lesson (غير معروف) — فكرتان جديدتان.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'It is a idea.', 'It is an idea.', 'idea تبدأ بصوت حركة → an.'),
            X.writing('اكتب جملتين عن شيء بسيط علّمك درساً: استخدم a/an/the بشكل صحيح.', 9, ['a', 'the'], 'A small mistake at work taught me a big lesson. The lesson was simple: check your work twice.', 'استخدمنا a للشيء الجديد (a small mistake, a big lesson) و the لما صار معروفاً (The lesson).'),
            X.speaking('انطق الجملة بوضوح مع تمييز a و the:', 'A simple jar can teach a big lesson.', 'a /ə/ خفيفة، و the /ðə/؛ أبرز jar و lesson.')
          ],
          homework: 'اكتب ست جمل عن يومك: استخدم a/an خمس مرات و the خمس مرات على الأقل. ثم شاهد القصة التاسعة والعشرين عند 15:14:20.'
        }),

        L('قاعدة الـ5 ثوانٍ: ضمائر الفاعل', 'The 5 Second Rule: Subject Pronouns', {
          story: { n: 30, t: 56550, titleEn: '5, 4, 3 (The 5 Second Rule)', titleAr: 'قاعدة الـ5 ثوانٍ', book: 'The 5 Second Rule', rule: 'Subject pronouns' },
          objectives: [
            'إتقان ضمائر الفاعل واستخدامها للإحالة على الأسماء.',
            'تجنب تكرار الأسماء في السرد باستخدام الضمائر.',
            'مطابقة الضمير مع فعله (is/are/was/has).',
            'وصف قاعدة الخمس ثوانٍ بضمائر صحيحة.'
          ],
          sections: [
            S('الضمائر: من يعود على من؟', [
              'الضمائر: I, you, he, she, it, we, they. نستبدل الأسماء: Mel → she، the rocket → it، Mel and her friend → they.',
              'الضمير يعود عادة على آخر اسم مناسب، فتأكد من الوضوح: Mel tells her friend the story, and she smiles — من يبتسم؟ قد يسبب الضمير لبساً، فيُفضل إعادة الاسم.',
              'مع الضمائر نصرف: he is / they are / she was / I have.'
            ]),
            S('قصة قصيرة: 5، 4، 3', [
              'Mel has a big problem: she does not act. She thinks and thinks, and the moment goes away. One night, she watches a rocket launch on TV. The countdown is simple: 5, 4, 3, 2, 1... and the rocket goes! She decides: "When I count to five, I move." Now she does not wait. She counts, and she acts. It is a small rule, but it changes her life.',
              'لدى ميل مشكلة كبيرة: لا تتصرف. تفكر وتفكر، فتمضي اللحظة. في ليلة ما تشاهد إطلاق صاروخ على التلفاز. العد التنازلي بسيط: 5، 4، 3، 2، 1... وينطلق الصاروخ! تقرر: «حين أعد إلى خمسة، أتحرك». الآن لا تنتظر. تعد، وتتصرف. إنها قاعدة صغيرة، لكنها تغيّر حياتها.',
              'لاحظ: she تعود على Mel، و it على الصاروخ أو القاعدة، و they على الأشخاص في جملة أخرى.'
            ])
          ],
          examples: [
            E('Mel has a problem. She does not act.', 'ميل لديها مشكلة. لا تتصرف.', 'Mel ← she'),
            E('The rocket is on TV. It is fast.', 'الصاروخ على التلفاز. إنه سريع.', 'rocket ← it'),
            E('We watch it and we count.', 'نشاهده ونعد.', 'we للمشاهدين'),
            E('You count, and you move.', 'تعد، وتتحرك.', 'you للمخاطب'),
            E('They learn the rule quickly.', 'يتعلمون القاعدة بسرعة.', 'they للجمع')
          ],
          pron: [
            P('rocket', '/ˈrɑːkɪt/', 'را-كِت', 'النبر على الأول'),
            P('count', '/kaʊnt/', 'كاونت', 'حركة /aʊ/ ثم nt'),
            P('move', '/muːv/', 'موڤ', 'حركة طويلة /uː/'),
            P('moment', '/ˈmoʊmənt/', 'مو-مِنت', 'النبر على الأول'),
            P('decide', '/dɪˈsaɪd/', 'دِ-سايد', 'النبر على الثاني')
          ],
          vocab: [
            V('rocket', 'صاروخ', 'اسم', '/ˈrɑːkɪt/', 'The rocket is ready.', 'الصاروخ جاهز.'),
            V('count', 'يعد', 'فعل', '/kaʊnt/', 'Count from one to ten.', 'عد من واحد إلى عشرة.'),
            V('move', 'يتحرك', 'فعل', '/muːv/', 'Move your chair, please.', 'حرّك كرسيك من فضلك.'),
            V('wait', 'ينتظر', 'فعل', '/weɪt/', 'Wait for me!', 'انتظرني!'),
            V('decide', 'يقرر', 'فعل', '/dɪˈsaɪd/', 'She decided to start today.', 'قررت أن تبدأ اليوم.'),
            V('act', 'يتصرف', 'فعل', '/ækt/', 'Act now, not later.', 'تصرف الآن، لا لاحقاً.'),
            V('moment', 'لحظة', 'اسم', '/ˈmoʊmənt/', 'This is an important moment.', 'هذه لحظة مهمة.'),
            V('rule', 'قاعدة', 'اسم', '/ruːl/', 'The rule is simple.', 'القاعدة بسيطة.')
          ],
          grammar: [
            G('ضمائر الفاعل مع أفعالها', 'Subject Pronouns & Verbs', [
              'I am / have / was. You are / have / were. He/She/It is / has / was. We/They are / have / were.',
              'الضمير يحل محل الاسم: Sara is a teacher. She works hard.',
              'تجنب التكرار: Mel counts, and she acts (بدلاً من Mel counts, and Mel acts).'
            ], [
              E('They are ready.', 'هم مستعدون.', 'they + are'),
              E('It has five seconds.', 'لديها خمس ثوانٍ.', 'it + has')
            ])
          ],
          mistakes: [
            M('Mel count and Mel act. (تكرار)', 'Mel counts, and she acts.', 'نستخدم الضمير instead of repeating the name.'),
            M('The rocket are fast.', 'The rocket is fast.', 'rocket مفرد → is.'),
            M('Him is happy.', 'He is happy.', 'ضمير الفاعل he، و him ضمير مفعول.')
          ],
          dialogues: [
            DLG('ميل وصديقتها', 'صديقة تسأل ميل عن سر قاعدة الخمس ثوانٍ.', [
              ['الصديقة', 'Why do you count 5, 4, 3...?', 'لماذا تعدين 5، 4، 3...؟'],
              ['ميل', 'Because I wait too much. The countdown moves me.', 'لأنني أنتظر كثيراً. العد التنازلي يحرّكني.'],
              ['الصديقة', 'Does it work for you?', 'هل يعمل معك؟'],
              ['ميل', 'Yes! I count, and I act before I feel afraid.', 'نعم! أعد، وأتصرف قبل أن أشعر بالخوف.'],
              ['الصديقة', 'Can we try it too?', 'هل يمكننا تجربته أيضاً؟'],
              ['ميل', 'Of course. You count, and you move. It is simple!', 'بالطبع. تعد، وتتحرك. الأمر بسيط!']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'اختر الضمير المناسب: Mel has a problem. ____ does not act.', ['He', 'She', 'It', 'They'], 1, 'Mel امرأة → she.'),
            X.mcq('vocabulary', 'ما معنى «count»؟', ['يعد', 'ينام', 'يقفز', 'يشتري'], 0, 'count = يعد الأرقام.'),
            X.fill('grammar', 'أكمل بالضمير المناسب:', 'The rocket is on TV. ____ is fast.', 'It', 'الصاروخ شيء مفرد غير عاقل → it.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['She', 'counts,', 'and', 'she', 'acts.'], 'الترتيب: جملة + and + جملة بالضمير بدل تكرار الاسم.'),
            X.translate('ترجم إلى الإنجليزية: «هم يتعلمون القاعدة بسرعة.»', 'They learn the rule quickly.', 'هم جمع → They، والفعل في المصدر learn.', ['They are learning the rule quickly.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'You count to five, and then you move.', ['تعد إلى خمسة ثم تتحرك', 'تنتظر خمس ساعات', 'تعد إلى عشرة', 'لا تتحرك أبداً'], 0, 'count to five = عد إلى خمسة، then = ثم.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'The rocket are fast.', 'The rocket is fast.', 'rocket مفرد → is.'),
            X.writing('اكتب جملتين عن صديق: اذكر اسمه أولاً ثم استخدم الضمير بدل تكراره.', 9, ['he', 'his'], 'My friend Omar is a student. He studies English every day, and his teacher likes him.', 'استخدمنا Omar أولاً ثم He و his بدل تكرار الاسم.'),
            X.speaking('انطق الجملة بإيقاع العد التنازلي:', 'I count, and I move. You can do it too!', 'أبرز I و you؛ الضمير هنا يحدد من يقوم بالفعل.')
          ],
          homework: 'اكتب فقرة قصيرة (4 أسطر) عن صديق أو فرد من عائلتك، واذكر اسمه مرة واحدة فقط ثم استخدم الضمائر (he/she/they/it). ثم شاهد القصة الثلاثين عند 15:42:30.'
        })
      ]
    },

    /* ================= a0-t7: الدورة الثانية — القصص 31–35 ================= */
    {
      id: 'a0-t7', slug: 'cycle-2-verbs-adjectives', icon: 'zap', color: '#0A5C54',
      ar: 'الدورة الثانية: تثبيت الأفعال والصفات', en: 'Cycle 2: Reinforcing Verbs & Adjectives',
      desc: 'القصص 31–35 من الفيديو: المحاولة الثالثة، ثلاثة أقدام، الجرس، الباب التالي، الصوت الضعيف — دورة تثبيت لصفات الملكية، الماضي الشاذ، نفيه، like/love، والصفات قبل الأسماء.',
      lessons: [
        L('المحاولة الثالثة: صفات الملكية', 'The Third Try: Possessive Adjectives', {
          story: { n: 31, t: 59820, titleEn: 'The Third Try', titleAr: 'المحاولة الثالثة', book: 'Can\'t Hurt Me', rule: 'Possessive adjectives' },
          objectives: [
            'إتقان صفات الملكية السبع ومطابقتها مع المالك.',
            'استخدام its بشكل صحيح مقابل it\'s.',
            'التمييز بين صفة الملكية (my) وضمير الملكية (mine).',
            'وصف قصة مثابرة بضمائر ملكية صحيحة.'
          ],
          sections: [
            S('صفات الملكية: من يملك؟', [
              'my/your/his/her/its/our/their + اسم: my hands، his dream، our team.',
              'المطابقة مع المالك: David → his، wife → her، we → our، they → their.',
              'its للملكية (The dog loves its ball) مقابل it\'s = it is (It\'s cold). لا تخلط بينهما.'
            ]),
            S('قصة قصيرة: المحاولة الثالثة', [
              'David wants to break a record: thousands of pull-ups. He tries, and he fails. He tries again, and he fails again. His hands hurt, and his body is tired. But his dream is strong. On the third try, he does it. "My body was tired," he says, "but my mind was not." His wife smiles, and his friends celebrate.',
              'يريد ديفيد تحطيم رقم قياسي: آلاف تمارين العقلة. يحاول، فيفشل. يحاول مرة أخرى، فيفشل. تؤلمه يداه، وجسمه متعب. لكن حلمه قوي. في المحاولة الثالثة ينجح. يقول: «كان جسدي متعباً، لكن عقلي لم يكن». تبتسم زوجته، ويحتفل أصدقاؤه.',
              'لاحظ: his (ديفيد)، her (زوجته)، our (نحن)، their (أصدقاؤه). و it\'s = it is ليست ملكية.'
            ])
          ],
          examples: [
            E('His hands hurt.', 'يداه تؤلمانه.', 'David → his'),
            E('Her smile is warm.', 'ابتسامتها دافئة.', 'wife → her'),
            E('Our team is proud.', 'فريقنا فخور.', 'we → our'),
            E('Their friends celebrate.', 'أصدقاؤهم يحتفلون.', 'they → their'),
            E('It\'s hard, but its result is beautiful.', 'الأمر صعب، لكن نتيجته جميلة.', 'it\'s = it is / its = ملكية')
          ],
          pron: [
            P('pull-up', '/ˈpʊlʌp/', 'پُل-أپ', 'النبر على الأول'),
            P('record', '/ˈrekərd/', 'ريكورد', 'اسم: النبر على الأول (الفعل rɪˈkɔːrd)'),
            P('tired', '/ˈtaɪərd/', 'تايَرْد', 'ثلاثة أصوات في مقطع واحد تقريباً'),
            P('celebrate', '/ˈselɪbreɪt/', 'سيلِ-بريت', 'النبر على الأول'),
            P('dream', '/driːm/', 'دريم', 'حركة طويلة /iː/')
          ],
          vocab: [
            V('record', 'رقم قياسي', 'اسم', '/ˈrekərd/', 'She broke the world record.', 'حطمت الرقم القياسي العالمي.'),
            V('body', 'جسم', 'اسم', '/ˈbɑːdi/', 'My body needs rest.', 'جسمي يحتاج الراحة.'),
            V('mind', 'عقل', 'اسم', '/maɪnd/', 'A strong mind helps a tired body.', 'العقل القوي يساعد الجسم المتعب.'),
            V('tired', 'متعب', 'صفة', '/ˈtaɪərd/', 'I was tired after the run.', 'كنت متعباً بعد الجري.'),
            V('hurt', 'يؤلم', 'فعل', '/hɜːrt/', 'My hands hurt.', 'تؤلمني يداي.'),
            V('dream', 'حلم', 'اسم', '/driːm/', 'His dream is big.', 'حلمه كبير.'),
            V('try', 'محاولة / يحاول', 'اسم / فعل', '/traɪ/', 'The third try was lucky.', 'كانت المحاولة الثالثة موفقة.'),
            V('celebrate', 'يحتفل', 'فعل', '/ˈselɪbreɪt/', 'We celebrated his success.', 'احتفلنا بنجاحه.')
          ],
          grammar: [
            G('صفات الملكية: إتقان', 'Possessive Adjectives: Mastery', [
              'my/your/his/her/its/our/their + اسم. لا تتغير مع الجمع: her friends.',
              'its (ملكية) ≠ it\'s (it is).',
              'لا نستخدم the قبلها: my hand (وليس the my hand).'
            ], [
              E('Their house is big.', 'بيتهم كبير.', 'their'),
              E('Its color is red.', 'لونه أحمر.', 'its')
            ])
          ],
          mistakes: [
            M('David tries and his fails.', 'David tries and he fails.', 'الفاعل يحتاج ضمير فاعل he، لا صفة ملكية his.'),
            M('Its very hard.', 'It\'s very hard.', 'its ملكية، و it\'s = it is.'),
            M('The my hands hurt.', 'My hands hurt.', 'لا نضع the قبل صفة الملكية.')
          ],
          dialogues: [
            DLG('ديفيد وزوجته', 'مساء اليوم الكبير لمحاولة كسر الرقم القياسي.', [
              ['الزوجة', 'How are your hands?', 'كيف حال يديك؟'],
              ['ديفيد', 'They hurt, but my mind is strong.', 'تؤلمانني، لكن عقلي قوي.'],
              ['الزوجة', 'This is your third try. Are you ready?', 'هذه محاولتك الثالثة. هل أنت مستعد؟'],
              ['ديفيد', 'Yes. My body is tired, but our dream is bigger.', 'نعم. جسدي متعب، لكن حلمنا أكبر.'],
              ['الزوجة', 'Our friends are here to celebrate with you.', 'أصدقاؤنا هنا ليحتفلوا معك.'],
              ['ديفيد', 'Then let\'s do it. It\'s hard, but it\'s worth it!', 'إذن لنفعلها. الأمر صعب، لكنه يستحق!']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: David says, «____ body is tired».', ['him', 'his', 'he', 'he\'s'], 1, 'المالك ديفيد مذكر → his + اسم.'),
            X.mcq('vocabulary', 'ما معنى «record» في القصة؟', ['رقم قياسي', 'أسطوانة موسيقى', 'تسجيل صوتي', 'قائمة'], 0, 'هنا record = رقم قياسي يريد تحطيمه.'),
            X.fill('grammar', 'أكمل بالصيغة الصحيحة (its / it\'s):', 'The dog loves ____ ball.', 'its', 'الملكية = its، أما it\'s فتعني it is.', ['it is']),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['His', 'body', 'was', 'tired,', 'but', 'his', 'mind', 'was', 'strong.'], 'الترتيب: صفة ملكية + اسم + was + صفة، ثم but والتقابل.'),
            X.translate('ترجم إلى الإنجليزية: «تؤلمها يداها، لكن حلمها قوي.»', 'Her hands hurt, but her dream is strong.', 'المالك أنثى → her في الموضعين.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'My body was tired, but my mind was not.', ['كان جسدي متعباً لكن عقلي لم يكن', 'كان عقلي متعباً', 'لم أكن متعباً أبداً', 'جسدي وعقلي استراحا'], 0, 'my body و my mind صفتا ملكية تعودان على المتكلم.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'Its very hard to break a record.', 'It\'s very hard to break a record.', 'هنا المعنى it is، فنكتب it\'s لا its.'),
            X.writing('اكتب جملتين عن شخص تحبه: استخدم his أو her مرة، و my مرة.', 9, ['my', 'her'], 'My sister is a runner. Her dream is to win a race, and my dream is to finish a marathon.', 'استخدمنا my للمتكلم و her لأختي (مؤنث).'),
            X.speaking('انطق الجملة بوضوح مع تمييز my و my:', 'My body is tired, but my mind is strong.', 'أبرز التناقض بين tired و strong.')
          ],
          homework: 'اكتب خمس جمل عن أفراد أسرتك مستخدماً صفات الملكية المختلفة، وجملة واحدة بـ its وجملة بـ it\'s. ثم شاهد القصة الحادية والثلاثين عند 16:37:00.'
        }),

        L('ثلاثة أقدام: الماضي الشاذ', 'Three Feet: Irregular Past Verbs', {
          story: { n: 32, t: 61574, titleEn: 'Three Feet', titleAr: 'ثلاثة أقدام', book: 'Think and Grow Rich', rule: 'Past simple irregular verbs' },
          objectives: [
            'مراجعة أشهر الأفعال الشاذة في الماضي وتوسيعها.',
            'تحويل جمل من المضارع إلى الماضي.',
            'استخدام didn\'t + المصدر مع الشاذ والمنتظم.',
            'استخلاص الدرس: لا تتوقف قبل النجاح بثلاثة أقدام.'
          ],
          sections: [
            S('الأفعال الشاذة: مراجعة موسّعة', [
              'جدول سريع: go→went، find→found، buy→bought، sell→sold، dig→dug، stop→stopped (منتظم)، come→came، give→gave، think→thought، know→knew، leave→left، lose→lost.',
              'بعض الأفعال الشاذة لا تتغير كتابةً: put، cut، read (يتغير النطق فقط: /riːd/ ← /red/).',
              'النفي والسؤال: didn\'t find، Did he find?'
            ]),
            S('قصة قصيرة: ثلاثة أقدام', [
              'Darby\'s uncle went to Colorado to find gold. He found a rich vein and bought machines. Then the gold stopped. He dug and dug, but he found nothing. He sold the machines to a junk dealer and went home. The junk dealer looked at the mine, dug three feet, and found the gold again. Darby\'s uncle stopped three feet too early. Many people give up when they are close to success.',
              'ذهب عم داربي إلى كولورادو للبحث عن الذهب. وجد عرقاً غنياً واشترى آلات. ثم توقف الذهب. حفر وحفر، لكنه لم يجد شيئاً. باع الآلات لتاجر خردة وعاد إلى البيت. نظر التاجر إلى المنجم، وحفر ثلاثة أقدام، فوجد الذهب من جديد. توقف عم داربي قبل النجاح بثلاثة أقدام. كثير من الناس يستسلمون عندما يقتربون من النجاح.',
              'لاحظ: went و found و bought و dug و sold كلها ماضٍ شاذ، بينما stopped منتظم بـ ed.'
            ])
          ],
          examples: [
            E('He found gold in Colorado.', 'وجد ذهباً في كولورادو.', 'find → found'),
            E('He bought machines.', 'اشترى آلات.', 'buy → bought'),
            E('The gold stopped.', 'توقف الذهب.', 'stop → stopped (منتظم)'),
            E('He sold the machines.', 'باع الآلات.', 'sell → sold'),
            E('He didn\'t dig three more feet.', 'لم يحفر ثلاثة أقدام إضافية.', 'didn\'t + مصدر')
          ],
          pron: [
            P('gold', '/ɡoʊld/', 'گولد', 'حركة /oʊ/ ثم ld'),
            P('mine', '/maɪn/', 'ماين', 'حركة /aɪ/'),
            P('dig', '/dɪɡ/', 'دِگ', 'حركة قصيرة /ɪ/'),
            P('machine', '/məˈʃiːn/', 'مَ-شين', 'النبر على الثاني'),
            P('success', '/səkˈses/', 'سَك-سيس', 'النبر على الثاني، والنهاية /s/')
          ],
          vocab: [
            V('gold', 'ذهب', 'اسم', '/ɡoʊld/', 'The ring is made of gold.', 'الخاتم مصنوع من الذهب.'),
            V('mine', 'منجم', 'اسم', '/maɪn/', 'The old mine is closed.', 'المنجم القديم مغلق.'),
            V('dig', 'يحفر', 'فعل', '/dɪɡ/', 'They dig a hole in the garden.', 'يحفرون حفرة في الحديقة.'),
            V('machine', 'آلة', 'اسم', '/məˈʃiːn/', 'This machine is very heavy.', 'هذه الآلة ثقيلة جداً.'),
            V('success', 'نجاح', 'اسم', '/səkˈses/', 'Hard work brings success.', 'العمل الجاد يجلب النجاح.'),
            V('dealer', 'تاجر', 'اسم', '/ˈdiːlər/', 'A car dealer sells cars.', 'تاجر السيارات يبيع السيارات.'),
            V('stop', 'يتوقف', 'فعل', '/stɑːp/', 'Never stop learning.', 'لا تتوقف أبداً عن التعلم.'),
            V('early', 'مبكراً', 'ظرف / صفة', '/ˈɜːrli/', 'He came early.', 'جاء مبكراً.')
          ],
          grammar: [
            G('الماضي الشاذ: مراجعة', 'Irregular Past: Review', [
              'find → found، buy → bought، sell → sold، dig → dug، come → came، give → gave، think → thought، know → knew، leave → left.',
              'النفي: didn\'t + المصدر. السؤال: Did + فاعل + مصدر؟',
              'الفعل لا يتغير مع الضمير: I went، she went، they went.'
            ], [
              E('They dug for months.', 'حفروا لشهور.', 'dig → dug'),
              E('She didn\'t lose hope.', 'لم تفقد الأمل.', 'didn\'t + lose')
            ])
          ],
          mistakes: [
            M('He finded gold.', 'He found gold.', 'find فعل شاذ: found.'),
            M('He didn\'t found anything.', 'He didn\'t find anything.', 'بعد didn\'t المصدر find.'),
            M('They goed home.', 'They went home.', 'go فعل شاذ: went.')
          ],
          dialogues: [
            DLG('داربي وعمه', 'حوار بعد عودة العم من المنجم.', [
              ['داربي', 'Did you find gold?', 'هل وجدت ذهباً؟'],
              ['العم', 'Yes, we did. But then it stopped.', 'نعم. لكنه توقف بعد ذلك.'],
              ['داربي', 'Did you dig more?', 'هل حفرت أكثر؟'],
              ['العم', 'We dug and dug, but we didn\'t find anything.', 'حفرنا وحفرنا، لكننا لم نجد شيئاً.'],
              ['داربي', 'So you sold the mine?', 'إذن بعت المنجم؟'],
              ['العم', 'Yes... The next man found gold three feet away.', 'نعم... الرجل التالي وجد الذهب على بعد ثلاثة أقدام.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'ما ماضي «dig»؟', ['digged', 'dug', 'digd', 'digging'], 1, 'dig فعل شاذ: dug.'),
            X.mcq('vocabulary', 'ما معنى «success»؟', ['نجاح', 'فشل', 'مال', 'حظ'], 0, 'success = النجاح، عكس failure.'),
            X.fill('grammar', 'أكمل بماضي الفعل (sell):', 'He ____ the machines to a dealer.', 'sold', 'sell فعل شاذ: sold.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['They', 'dug', 'for', 'months', 'and', 'found', 'nothing.'], 'الترتيب: فاعل + ماضيان شاذان معطوفان.'),
            X.translate('ترجم إلى الإنجليزية: «لم يحفر ثلاثة أقدام إضافية.»', 'He didn\'t dig three more feet.', 'بعد didn\'t نستخدم dig في المصدر.', ['He did not dig three more feet.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'The next man dug three feet and found the gold.', ['حفر الرجل التالي ثلاثة أقدام فوجد الذهب', 'لم يجد أحد شيئاً', 'الرجل التالي اشترى مصنعاً', 'الذهب كان في البيت'], 0, 'dug = حفر، found = وجد.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'He finded gold last year.', 'He found gold last year.', 'find فعل شاذ: found.'),
            X.writing('اكتب ثلاث جمل عن يوم أمس مستخدماً أفعالاً شاذة (went, saw, ate...).', 9, ['went', 'saw'], 'Yesterday I went to the market. I saw an old friend, and we ate lunch together.', 'استخدمنا went (go)، saw (see)، ate (eat).'),
            X.speaking('انطق الجملة بإيقاع المثابرة:', 'We dug and dug, but we didn\'t stop.', 'أبرز dug و stop؛ النهاية ed في dug غير موجودة لأنها شاذة.')
          ],
          homework: 'اكتب قائمة بعشرة أفعال شاذة مع ماضيها، ثم اكتب جملتين عن قصة المنجم مستخدماً خمسة منها. ثم شاهد القصة الثانية والثلاثين عند 17:06:14.'
        }),

        L('الجرس: نفي الماضي', 'The Bell: Past Simple Negative', {
          story: { n: 33, t: 63257, titleEn: 'The Bell', titleAr: 'الجرس', book: 'The Everything Store', rule: 'Past simple negative' },
          objectives: [
            'إتقان نفي الماضي didn\'t + المصدر مع المنتظم والشاذ.',
            'استخدام wasn\'t/weren\'t مع فعل الكينونة.',
            'تكوين سؤال Did...? والإجابة المختصرة.',
            'فهم معنى النمو السريع في القصة.'
          ],
          sections: [
            S('نفي الماضي: إتقان', [
              'didn\'t + المصدر دائماً: didn\'t go، didn\'t buy، didn\'t stop. لا نقول didn\'t went.',
              'wasn\'t/weren\'t للكينونة: The bell wasn\'t loud. They weren\'t tired.',
              'السؤال: Did the bell ring? Yes, it did. / No, it didn\'t.'
            ]),
            S('قصة قصيرة: الجرس', [
              'In the early days of Amazon, there was a bell in the office. When a customer bought a book, the bell rang. At first, the bell rang every hour. The team was happy. Later, the bell rang many times a minute, and they could not hear it anymore. They did not stop working, and they did not celebrate every order. They removed the bell because the business was growing fast.',
              'في أيام أمازون الأولى، كان هناك جرس في المكتب. عندما يشتري زبون كتاباً، يرن الجرس. في البداية كان يرن كل ساعة. كان الفريق سعيداً. لاحقاً صار يرن مرات كثيرة في الدقيقة، فلم يعودوا يسمعونه. لم يتوقفوا عن العمل، ولم يحتفلوا بكل طلب. أزالوا الجرس لأن التجارة كانت تنمو بسرعة.',
              'لاحظ: did not stop و did not celebrate + المصدر، و was growing ماضٍ مستمر (تعبير عن النمو).'
            ])
          ],
          examples: [
            E('The bell didn\'t ring every hour.', 'لم يرن الجرس كل ساعة.', 'didn\'t + ring'),
            E('They didn\'t stop working.', 'لم يتوقفوا عن العمل.', 'didn\'t + stop'),
            E('The bell wasn\'t quiet.', 'لم يكن الجرس هادئاً.', 'wasn\'t'),
            E('They weren\'t sad about it.', 'لم يكونوا حزينين بشأنه.', 'weren\'t'),
            E('Did the bell ring a lot? Yes, it did.', 'هل رن الجرس كثيراً؟ نعم.', 'سؤال ماضٍ')
          ],
          pron: [
            P('bell', '/bel/', 'بيل', 'حركة /e/ قصيرة'),
            P('ring', '/rɪŋ/', 'رِنغ', 'النهاية /ŋ/'),
            P('order', '/ˈɔːrdər/', 'أور-دَر', 'النبر على الأول'),
            P('customer', '/ˈkʌstəmər/', 'كَس-تَمَر', 'النبر على الأول'),
            P('remove', '/rɪˈmuːv/', 'رِ-موڤ', 'النبر على الثاني')
          ],
          vocab: [
            V('bell', 'جرس', 'اسم', '/bel/', 'The school bell rings at eight.', 'يرن جرس المدرسة في الثامنة.'),
            V('ring', 'يرن', 'فعل', '/rɪŋ/', 'My phone rings a lot.', 'يرن هاتفي كثيراً.'),
            V('order', 'طلب / يطلب', 'اسم / فعل', '/ˈɔːrdər/', 'Your order is ready.', 'طلبك جاهز.'),
            V('customer', 'زبون', 'اسم', '/ˈkʌstəmər/', 'The customer paid by card.', 'دفع الزبون بالبطاقة.'),
            V('fast', 'سريع', 'صفة / ظرف', '/fæst/', 'The business grows fast.', 'التجارة تنمو بسرعة.'),
            V('grow', 'ينمو', 'فعل', '/ɡroʊ/', 'Children grow quickly.', 'ينمو الأطفال بسرعة.'),
            V('remove', 'يزيل', 'فعل', '/rɪˈmuːv/', 'They removed the old sign.', 'أزالوا اللافتة القديمة.'),
            V('office', 'مكتب', 'اسم', '/ˈɔːfɪs/', 'Our office is on this floor.', 'مكتبنا في هذه الطابق.')
          ],
          grammar: [
            G('نفي الماضي: مراجعة', 'Past Negative: Review', [
              'didn\'t + المصدر لكل الأفعال: didn\'t go / buy / stop.',
              'wasn\'t / weren\'t مع الكينونة.',
              'Did...? للإجابة: Yes, I did / No, I didn\'t.'
            ], [
              E('She didn\'t come yesterday.', 'لم تأتِ أمس.', 'didn\'t + come'),
              E('We weren\'t late.', 'لم نتأخر.', 'weren\'t')
            ])
          ],
          mistakes: [
            M('They didn\'t stopped working.', 'They didn\'t stop working.', 'بعد didn\'t المصدر.'),
            M('The bell wasn\'t rang.', 'The bell didn\'t ring.', 'مع الفعل ring نستخدم didn\'t، لا wasn\'t.'),
            M('Did they removed the bell?', 'Did they remove the bell?', 'بعد Did المصدر.')
          ],
          dialogues: [
            DLG('في المكتب: عاملان', 'موظفان يتحدثان عن جرس الطلبات القديم.', [
              ['العامل الأول', 'Did the bell ring this morning?', 'هل رن الجرس هذا الصباح؟'],
              ['العامل الثاني', 'Yes, it did, many times. It was crazy!', 'نعم، مرات كثيرة. كان الأمر جنونياً!'],
              ['العامل الأول', 'Did you hear it every time?', 'هل سمعته في كل مرة؟'],
              ['العامل الثاني', 'No, I didn\'t. It rang so fast!', 'لا، لم أسمعه. كان يرن بسرعة كبيرة!'],
              ['العامل الأول', 'Why didn\'t they keep it?', 'لماذا لم يحتفظوا به؟'],
              ['العامل الثاني', 'Because the business grew, and the bell wasn\'t useful anymore.', 'لأن التجارة نمت، ولم يكن الجرس مفيداً بعد ذلك.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: They ____ stop working.', ['didn\'t', 'wasn\'t', 'doesn\'t', 'not'], 0, 'نفي فعل في الماضي: didn\'t + المصدر.'),
            X.mcq('vocabulary', 'ما معنى «customer»؟', ['زبون', 'جرس', 'مكتب', 'طلب'], 0, 'customer = الزبون الذي يشتري.'),
            X.fill('grammar', 'أكمل بالنفي (didn\'t / wasn\'t):', 'I ____ the bell. (not hear)', 'didn\'t hear', 'مع الفعل hear نستخدم didn\'t + hear.', ['did not hear']),
            X.order('رتّب الكلمات لتكوين سؤال صحيح:', ['Did', 'the', 'bell', 'ring', 'a', 'lot?'], 'السؤال: Did + فاعل + مصدر؟'),
            X.translate('ترجم إلى الإنجليزية: «لم يتوقفوا عن العمل.»', 'They didn\'t stop working.', 'بعد didn\'t نستخدم stop، و stop working تعني التوقف عن العمل.', ['They did not stop working.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'The bell rang fast, so they removed it.', ['رن الجرس بسرعة فأزالوه', 'أضافوا جرساً آخر', 'الجرس لم يرن أبداً', 'الزبائن توقفوا'], 0, 'rang = ماضي ring، و removed = أزالوا.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'They didn\'t stopped working.', 'They didn\'t stop working.', 'بعد didn\'t يكون الفعل في المصدر.'),
            X.writing('اكتب جملتين عما لم يحدث أمس في يومك: استخدم didn\'t و wasn\'t/weren\'t.', 9, ['didn\'t', 'wasn\'t'], 'I didn\'t wake up early yesterday. I wasn\'t in the office, because it was Friday.', 'استخدمنا didn\'t مع wake (المصدر) و wasn\'t مع I في الماضي.'),
            X.speaking('انطق الجملة بوضوح مع التمييز بين didn\'t و wasn\'t:', 'The bell didn\'t ring, and they didn\'t stop working.', 'النفي ماضٍ: didn\'t للمعنى العام، و wasn\'t للكينونة فقط.')
          ],
          homework: 'اكتب خمس جمل عما لم يحدث في أسبوعك (didn\'t) وجملتين بـ wasn\'t/weren\'t. ثم شاهد القصة الثالثة والثلاثين عند 17:34:17.'
        }),

        L('الباب التالي: like / love', 'The Next Door: like / love', {
          story: { n: 34, t: 64921, titleEn: 'The Next Door', titleAr: 'الباب التالي', book: 'Unlimited Power', rule: 'like / love' },
          objectives: [
            'إتقان like/love مع الاسم و -ing و to + مصدر.',
            'التمييز بين like و would like في الطلبات.',
            'تكوين النفي والسؤال في المضارع البسيط.',
            'فهم درس المثابرة من قصة الأبواب المرفوضة.'
          ],
          sections: [
            S('like / love: إتقان', [
              'like/love + اسم: I like chicken. أو + -ing: He likes cooking. أو + to + مصدر: He likes to cook.',
              'would like = أريد / أرغب (مهذبة): Would you like some tea?',
              'he/she/it تأخذ likes/loves. والنفي: don\'t/doesn\'t like. والسؤال: Do you like...?'
            ]),
            S('قصة قصيرة: الباب التالي', [
              'Sanders is sixty-five years old. He has a small chicken recipe and a small car. He knocks on restaurant doors and says: "Do you like my chicken?" Most people say no. Some people do not even open the door. Sanders does not stop. He likes his work, and he loves his chicken. After many refusals, one restaurant says yes. Then another, and another. The next door is always the most important door.',
              'الساسرز في الخامسة والستين. لديه وصفة دجاج صغيرة وسيارة صغيرة. يطرق أبواب المطاعم ويقول: «هل تحب دجاجي؟» معظم الناس يقولون لا. بعضهم لا يفتح الباب أصلاً. الساسرز لا يتوقف. يحب عمله، ويعشق دجاجه. بعد رفض كثير، يوافق مطعم واحد. ثم آخر، وآخر. الباب التالي هو دائماً أهم باب.',
              'لاحظ: likes و loves مع he، و like في السؤال مع you، و would like في الطلب المهذب.'
            ])
          ],
          examples: [
            E('He likes cooking.', 'يحب الطبخ.', 'like + -ing'),
            E('He loves his chicken.', 'يعشق دجاجه.', 'love + اسم'),
            E('Would you like some tea?', 'هل ترغب في بعض الشاي؟', 'طلب مهذب'),
            E('She doesn\'t like waiting.', 'لا تحب الانتظار.', 'doesn\'t like'),
            E('Do you like your job?', 'هل تحب عملك؟', 'سؤال')
          ],
          pron: [
            P('chicken', '/ˈtʃɪkɪn/', 'تشي-كِن', 'النبر على الأول'),
            P('recipe', '/ˈresəpi/', 'ري-سَ-پي', 'النبر على الأول، والـ e الأخيرة تُنطق /iː/'),
            P('knock', '/nɑːk/', 'ناك', 'الـ k صامتة'),
            P('refuse', '/rɪˈfjuːz/', 'رِ-فيوز', 'النبر على الثاني'),
            P('door', '/dɔːr/', 'دور', 'حركة /ɔː/ ثم r')
          ],
          vocab: [
            V('chicken', 'دجاج', 'اسم', '/ˈtʃɪkɪn/', 'We had chicken for dinner.', 'تناولنا دجاجاً على العشاء.'),
            V('recipe', 'وصفة', 'اسم', '/ˈresəpi/', 'This recipe is easy.', 'هذه الوصفة سهلة.'),
            V('knock', 'يطرق', 'فعل', '/nɑːk/', 'Knock before you enter.', 'اطرق قبل أن تدخل.'),
            V('door', 'باب', 'اسم', '/dɔːr/', 'Close the door, please.', 'أغلق الباب من فضلك.'),
            V('refuse', 'يرفض', 'فعل', '/rɪˈfjuːz/', 'He refused the offer.', 'رفض العرض.'),
            V('next', 'التالي', 'صفة', '/nekst/', 'The next lesson is easier.', 'الدرس التالي أسهل.'),
            V('work', 'عمل', 'اسم', '/wɜːrk/', 'I love my work.', 'أحب عملي.'),
            V('love', 'حب / يعشق', 'اسم / فعل', '/lʌv/', 'Love makes people strong.', 'الحب يجعل الناس أقوياء.')
          ],
          grammar: [
            G('like / love: مراجعة', 'like / love: Review', [
              'like/love + اسم أو -ing أو to + مصدر.',
              'would like = أريد (مهذبة).',
              'likes/loves مع المفرد الغائب، والنفي don\'t/doesn\'t like.'
            ], [
              E('I love reading.', 'أحب القراءة.', 'love + -ing'),
              E('Would you like a coffee?', 'هل ترغب في قهوة؟', 'طلب مهذب')
            ])
          ],
          mistakes: [
            M('He like his work.', 'He likes his work.', 'he تأخذ likes.'),
            M('I would like to chicken.', 'I would like chicken.', 'would like + اسم مباشرة.'),
            M('She likes cook.', 'She likes cooking.', 'بعد like نستخدم -ing أو to + مصدر.')
          ],
          dialogues: [
            DLG('الساسرز وصاحب مطعم', 'بائع دجاج يطرق باب مطعم صغير.', [
              ['الساسرز', 'Hello! Do you like chicken?', 'مرحباً! هل تحب الدجاج؟'],
              ['صاحب المطعم', 'We have chicken already.', 'لدينا دجاج بالفعل.'],
              ['الساسرز', 'But my recipe is different. Would you like to try it?', 'لكن وصفتي مختلفة. هل ترغب في تجربتها؟'],
              ['صاحب المطعم', 'OK, one taste... Wow, I love it!', 'حسناً، تذوق واحد... واو، لقد أحببته!'],
              ['الساسرز', 'So can we work together?', 'إذن هل يمكننا العمل معاً؟'],
              ['صاحب المطعم', 'Yes! And tell the next restaurant too.', 'نعم! وأخبر المطعم التالي أيضاً.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: He ____ cooking for people.', ['like', 'likes', 'liking', 'is like'], 1, 'he تأخذ likes.'),
            X.mcq('vocabulary', 'ما معنى «refuse»؟', ['يرفض', 'يوافق', 'يبيع', 'يطبخ'], 0, 'refuse = يرفض، عكس accept.'),
            X.fill('grammar', 'أكمل بالفعل بصيغة -ing:', 'She likes ____ (cook).', 'cooking', 'بعد like نستخدم -ing: cooking.', ['to cook']),
            X.order('رتّب الكلمات لتكوين سؤال مهذب:', ['Would', 'you', 'like', 'some', 'tea?'], 'الطلب المهذب: Would you like + اسم؟'),
            X.translate('ترجم إلى الإنجليزية: «هل تحب عملك؟»', 'Do you like your job?', 'سؤال نعم/لا يبدأ بـ Do ثم الفاعل ثم المصدر.', ['Do you like your work?']),
            X.listen('استمع وحدد المعنى الصحيح:', 'He knocked on many doors, and most people refused.', ['طرق أبواباً كثيرة ورفضه معظم الناس', 'وافق الجميع', 'لم يطرق أي باب', 'باع مطعماً'], 0, 'knocked = طرق، و refused = رفض.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'He like his work.', 'He likes his work.', 'he تأخذ likes.'),
            X.writing('اكتب جملتين: واحدة بـ like + -ing وأخرى بـ would like.', 9, ['like', 'would'], 'I like learning English. I would like to visit London one day.', 'استخدمنا like + -ing للتفضيل، و would like + to للرغبة المهذبة.'),
            X.speaking('انطق الجملة بحماس طبيعي:', 'I like my work, and I love my chicken!', 'like أخف من love؛ أبرز love.')
          ],
          homework: 'اكتب ثلاث جمل بـ like/love عن أشياء تحبها، وجملة طلب مهذب واحدة بـ would like. ثم شاهد القصة الرابعة والثلاثين عند 18:02:01.'
        }),

        L('الصوت الضعيف: الصفات قبل الأسماء', 'The Weak Voice: Adjectives before Nouns', {
          story: { n: 35, t: 66915, titleEn: 'The Weak Voice', titleAr: 'الصوت الضعيف', book: 'The Obstacle Is the Way', rule: 'Adjectives before nouns' },
          objectives: [
            'إتقان وضع الصفة قبل الاسم وبعد فعل الكينونة.',
            'ترتيب صفتين أو أكثر ترتيباً مقبولاً.',
            'عدم جمع الصفة مع الاسم الجمع.',
            'وصف التحول من الضعف إلى القوة بصفات صحيحة.'
          ],
          sections: [
            S('الصفات: إتقان', [
              'الصفة قبل الاسم (a weak voice) وبعد be (His voice is weak).',
              'لا تُجمع: weak voices (وليس weaks voices).',
              'الترتيب التقريبي: رأي + حجم + عمر + لون + اسم: a beautiful small old stone.',
              'صفتان قصيرتان: يمكن وصلها بـ and: a strong clear voice / a kind and patient man.'
            ]),
            S('قصة قصيرة: الصوت الضعيف', [
              'Demosthenes is a young man in ancient Greece. He has a weak voice, and people laugh when he speaks. But he has a strong dream. He puts small stones in his mouth and speaks to the big blue sea. He runs up hills and speaks. He practices every day. Years later, his voice is strong and clear. He becomes one of the greatest speakers in history. The weak voice is only a memory.',
              'ديموستينيس شاب في اليونان القديمة. لديه صوت ضعيف، ويضحك الناس عندما يتحدث. لكن لديه حلماً قوياً. يضع حجارة صغيرة في فمه ويتحدث إلى البحر الأزرق الكبير. يجري صاعداً التلال ويتحدث. يتدرب كل يوم. بعد سنوات، يصبح صوته قوياً وواضحاً. يصبح أحد أعظم الخطباء في التاريخ. الصوت الضعيف ليس إلا ذكرى.',
              'لاحظ: weak voice (صفة + اسم)، strong dream، big blue sea (حجم + لون)، و strong and clear (صفة and صفة).'
            ])
          ],
          examples: [
            E('He has a weak voice.', 'لديه صوت ضعيف.', 'صفة + اسم'),
            E('His voice is strong now.', 'صوته قوي الآن.', 'صفة بعد be'),
            E('He speaks to the big blue sea.', 'يتحدث إلى البحر الأزرق الكبير.', 'حجم + لون'),
            E('He becomes a great speaker.', 'يصبح متحدثاً عظيماً.', 'صفة + اسم'),
            E('Many young people listen to him.', 'يستمع إليه كثير من الشباب.', 'الصفة لا تُجمع')
          ],
          pron: [
            P('voice', '/vɔɪs/', 'ڤويس', 'الحركة /ɔɪ/'),
            P('weak', '/wiːk/', 'ويك', 'حركة طويلة /iː/'),
            P('stone', '/stoʊn/', 'ستون', 'حركة /oʊ/'),
            P('sea', '/siː/', 'سي', 'حركة طويلة /iː/'),
            P('speaker', '/ˈspiːkər/', 'سپي-كَر', 'النبر على الأول')
          ],
          vocab: [
            V('voice', 'صوت', 'اسم', '/vɔɪs/', 'Her voice is beautiful.', 'صوتها جميل.'),
            V('weak', 'ضعيف', 'صفة', '/wiːk/', 'He felt weak after the illness.', 'شعر بالضعف بعد المرض.'),
            V('stone', 'حجر', 'اسم', '/stoʊn/', 'The old bridge is made of stone.', 'الجسر القديم مبني من الحجر.'),
            V('sea', 'بحر', 'اسم', '/siː/', 'We swim in the sea in summer.', 'نسبح في البحر في الصيف.'),
            V('strong', 'قوي', 'صفة', '/strɔːŋ/', 'She has a strong personality.', 'لديها شخصية قوية.'),
            V('clear', 'واضح', 'صفة', '/klɪr/', 'Your answer is clear.', 'إجابتك واضحة.'),
            V('speak', 'يتحدث', 'فعل', '/spiːk/', 'Speak slowly, please.', 'تحدث ببطء من فضلك.'),
            V('history', 'تاريخ', 'اسم', '/ˈhɪstəri/', 'He loves ancient history.', 'يحب التاريخ القديم.')
          ],
          grammar: [
            G('الصفات قبل الأسماء: مراجعة', 'Adjectives before Nouns: Review', [
              'الصفة قبل الاسم أو بعد be.',
              'لا تُجمع الصفة: strong voices.',
              'الترتيب: رأي + حجم + عمر + لون: a beautiful little old white house.'
            ], [
              E('She has a clear strong voice.', 'لديها صوت واضح وقوي.', 'صفة + صفة + اسم'),
              E('The sea was cold.', 'كان البحر بارداً.', 'صفة بعد be')
            ])
          ],
          mistakes: [
            M('He has a voice weak.', 'He has a weak voice.', 'الصفة قبل الاسم.'),
            M('Many youngs people listen.', 'Many young people listen.', 'الصفة لا تُجمع.'),
            M('The stones are smalls.', 'The stones are small.', 'بعد be تبقى الصفة بلا جمع.')
          ],
          dialogues: [
            DLG('ديموستينيس وصديقه', 'صديق يراقب تدريب الخطيب الشاب على الشاطئ.', [
              ['الصديق', 'Why do you speak to the sea?', 'لماذا تتحدث إلى البحر؟'],
              ['ديموستينيس', 'Because my voice is weak, and the sea is loud.', 'لأن صوتي ضعيف، والبحر صاخب.'],
              ['الصديق', 'What is in your mouth?', 'ماذا في فمك؟'],
              ['ديموستينيس', 'Small stones. They make speaking harder, so practice is stronger.', 'حجارة صغيرة. تجعل الكلام أصعب، فيصبح التدريب أقوى.'],
              ['الصديق', 'People laugh at you now.', 'الناس يضحكون عليك الآن.'],
              ['ديموستينيس', 'Yes, but one day they will listen to my strong clear voice.', 'نعم، لكن يوماً ما سيستمعون إلى صوتي القوي الواضح.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: He has ____ voice.', ['a weak', 'a weake', 'weak', 'a weaks'], 0, 'الصفة قبل الاسم، ولا تُجمع: a weak voice.'),
            X.mcq('vocabulary', 'ما معنى «clear»؟', ['واضح', 'غامض', 'هادئ', 'بطيء'], 0, 'clear = واضح سهل الفهم.'),
            X.fill('grammar', 'أكمل بالشكل الصحيح:', 'The stones are ____. (small / smalls)', 'small', 'بعد be تبقى الصفة بلا جمع.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['He', 'speaks', 'to', 'the', 'big', 'blue', 'sea.'], 'الترتيب: حجم (big) قبل لون (blue).'),
            X.translate('ترجم إلى الإنجليزية: «صوته الآن قوي وواضح.»', 'His voice is strong and clear now.', 'الصفتان بعد be، ويمكن وصلهما بـ and.', ['His voice is clear and strong now.']),
            X.listen('استمع وحدد المعنى الصحيح:', 'The young man practices every day, and his voice becomes strong.', ['الشاب يتدرب كل يوم فيصبح صوته قوياً', 'الشاب لا يتدرب', 'صوته يضعف', 'يتوقف بعد يوم'], 0, 'young man (صفة + اسم)، practices، strong.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'Many youngs people listen to him.', 'Many young people listen to him.', 'الصفة young لا تُجمع.'),
            X.writing('اكتب جملتين تصف فيهما شخصاً تحبه بصفات متعددة قبل الاسم.', 9, ['a', 'is'], 'She is a kind patient teacher. She has a warm clear voice, and her lessons are interesting.', 'استخدمنا صفتين قبل الاسم (kind patient teacher) وصفات بعد be (interesting).'),
            X.speaking('انطق الجملة بثقة، مع إبراز الصفات:', 'He has a strong clear voice now.', 'أبرز strong و clear؛ لا تجمع الصفة.')
          ],
          homework: 'اكتب خمس جمل تصف فيها أشخاصاً وأشياء من حولك بصفات متعددة قبل الاسم، ثم جملتين بصفة بعد be. ثم شاهد القصة الخامسة والثلاثين عند 18:35:15.'
        })
      ]
    }
  ]
};
