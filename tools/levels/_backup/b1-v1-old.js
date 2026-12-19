'use strict';
/* المستوى B1 — المتوسط (Intermediate) — 4 مسارات × درسين = 8 دروس */
const { S, E, V, P, G, M, DLG, L, X } = require('../helpers');

module.exports = {
  code: 'B1', ar: 'مستوى الطلاقة', en: 'Intermediate', color: '#7C3AED', order: 4,
  desc: 'الطلاق اللغوي: المضارع التام المتقدم والماضي المستمر، المقارنات والتفضيل، الشرط الأول والجمل الزمنية، ثم التعبير عن الرأي والعمل والدراسة.',
  tracks: [
    /* ================= b1-t1: أزمنة متقدمة ================= */
    {
      id: 'b1-t1', slug: 'tenses-in-depth', icon: 'clock', color: '#7C3AED',
      ar: 'أزمنة متقدمة: التام المستمر والماضي المستمر', en: 'Perfect Continuous & Past Continuous',
      desc: 'for/since مع المضارع التام، والمضارع التام المتقدم، والماضي المستمر مع when/while.',
      lessons: [
        L('المضارع التام والمضارع التام المتقدم مع for و since', 'Present Perfect vs. Present Perfect Continuous', {
          objectives: [
            'التمييز بين for + مدة زمنية و since + نقطة بداية عند الحديث عن شيء بدأ في الماضي وما زال مستمراً.',
            'تكوين المضارع التام المتقدم (have/has been + الفعل + ing) واستخدامه للتعبير عن نشاط مستمر ومدته.',
            'التمييز بين المضارع التام البسيط (النتيجة والإنجاز) والمضارع التام المتقدم (النشاط والمدة).',
            'معرفة أفعال الحالة (Stative Verbs) التي لا تُستخدم في الصيغة المستمرة وصياغة أسئلة How long...?'
          ],
          sections: [
            S('for و since والمضارع التام المتقدم', [
              'نستخدم المضارع التام (have/has + التصريف الثالث) للحديث عن شيء بدأ في الماضي وما زال مستمراً حتى الآن. مع for نذكر المدة الزمنية (for five years, for a long time)، ومع since نذكر نقطة البداية (since 2020, since Monday, since I was a child).',
              'أما المضارع التام المتقدم (have/has been + الفعل + ing) فيؤكد على النشاط نفسه واستمراره ومدة حدوثه: I have been learning English for three years. ونستخدمه أيضاً لشرح سبب ظاهر نراه الآن: Her eyes are red because she has been crying.',
              'الفرق بين الصيغتين: البسيط يركّز على النتيجة أو الإنجاز المكتمل (I have written three emails)، والمتقدم يركّز على النشاط ومدته (I have been writing emails all morning). والأفعال الحالية مثل know, like, believe, own لا تُستخدم في المستمر، فنقول: I have known him for years، ولا نقول: I have been knowing him.'
            ]),
            S('قصة قصيرة: خمس سنوات في هذه المدينة', [
              'I moved to this city five years ago. I have lived in the same apartment since 2021, and I have worked at the same bank for three years. Recently, I have been studying English because I want a better job. My colleague Omar has been helping me a lot lately. He has been my best friend since my first week here.',
              'انتقلت إلى هذه المدينة قبل خمس سنوات. أسكن في الشقة نفسها منذ عام 2021، وأعمل في البنك نفسه منذ ثلاث سنوات. في الآونة الأخيرة، كنت أدرس الإنجليزية لأنني أريد وظيفة أفضل. وكان زميلي عمر يساعدني كثيراً مؤخراً. إنه أعز أصدقائي منذ أسبوعي الأول هنا.',
              'لاحظ: since 2021 نقطة بداية، و for three years مدة زمنية، و has been helping نشاط مستمر بدأ في الماضي وما زال يتكرر في الآونة الأخيرة lately.'
            ])
          ],
          examples: [
            E('I have lived in Cairo since 2020.', 'أعيش في القاهرة منذ عام 2020.', 'since + نقطة بداية'),
            E('She has worked at this hospital for ten years.', 'تعمل في هذا المستشفى منذ عشر سنوات.', 'for + مدة زمنية'),
            E('How long have you been studying English?', 'منذ متى وأنت تدرس الإنجليزية؟', 'سؤال عن المدة مع النشاط المستمر'),
            E('He has been preparing for the exam all week.', 'كان يستعد للامتحان طوال الأسبوع.', 'نشاط مستمر مع بيان المدة'),
            E('I have known my neighbour for six years.', 'أعرف جاري منذ ست سنوات.', 'know فعل حالة لا يُستخدم في المستمر')
          ],
          pron: [
            P('since', '/sɪns/', 'سِنس', 'تبدأ بصوت /s/ وتنتهي بـ /ns/، والحركة قصيرة /ɪ/'),
            P('recently', '/ˈriːsəntli/', 'ري-سِنت-لي', 'النبر على المقطع الأول، والـ t خفيفة'),
            P('lately', '/ˈleɪtli/', 'لِيت-لي', 'الحركة الأولى /eɪ/ طويلة، ولا تُنطق «لاتلي»'),
            P('foreign', '/ˈfɔːrən/', 'فورِن', 'الحرف g صامت تماماً'),
            P('improve', '/ɪmˈpruːv/', 'إم-پروڤ', 'النبر على المقطع الثاني، وآخره /v/')
          ],
          vocab: [
            V('since', 'منذ', 'حرف جر', '/sɪns/', 'I have lived here since 2021.', 'أعيش هنا منذ عام 2021.'),
            V('for', 'منذ (مدة)', 'حرف جر', '/fɔːr/', 'She has studied English for five years.', 'تدرس الإنجليزية منذ خمس سنوات.'),
            V('recently', 'مؤخراً', 'ظرف', '/ˈriːsəntli/', 'I have recently started a new course.', 'بدأت مؤخراً دورة جديدة.'),
            V('lately', 'في الآونة الأخيرة', 'ظرف', '/ˈleɪtli/', 'Have you seen Omar lately?', 'هل رأيت عمر في الآونة الأخيرة؟'),
            V('whole', 'كامل / بأكمله', 'صفة', '/hoʊl/', 'I have been busy the whole week.', 'كنت مشغولاً الأسبوع كله.'),
            V('foreign', 'أجنبي', 'صفة', '/ˈfɔːrən/', 'She speaks three foreign languages.', 'تتحدث ثلاث لغات أجنبية.'),
            V('improve', 'يحسّن / يطوّر', 'فعل', '/ɪmˈpruːv/', 'I want to improve my writing skills.', 'أريد أن أحسّن مهارات الكتابة لدي.'),
            V('prepare', 'يستعد / يحضّر', 'فعل', '/prɪˈper/', 'She is preparing dinner in the kitchen.', 'إنها تحضّر العشاء في المطبخ.')
          ],
          grammar: [
            G('المضارع التام البسيط مقابل المضارع التام المتقدم', 'Present Perfect Simple vs. Present Perfect Continuous', [
              'المضارع التام البسيط: have/has + التصريف الثالث، ويُستخدم لإبراز النتيجة أو الإنجاز أو عدد المرات: I have read that book (أعرف محتواه الآن)، She has written five reports. أما المضارع التام المتقدم: have/has been + الفعل + ing، فيُستخدم لإبراز النشاط نفسه ومدته واستمراره: I have been reading that book all week.',
              'مع for و since كلاهما صحيح، لكن المعنى يختلف قليلاً: I have painted the room تعني أنني أنهيت الطلاء، بينما I have been painting the room تعني أن الطلاء كان نشاطي في الفترة الأخيرة وقد لا يكون قد انتهى بعد. ولا نستخدم مع المتقدم عدد المرات أو الكمية المنجزة.',
              'أفعال الحالة (Stative Verbs) مثل know, like, love, want, believe, own, belong لا تُستخدم في الأزمنة المستمرة، فنقول: I have known her since 2019، وليس I have been knowing her. والسؤال عن المدة يكون بـ How long...? مع الصيغة المناسبة: How long have you lived here? / How long have you been waiting?'
            ], [
              E('I have written three emails this morning.', 'كتبت ثلاث رسائل بريد إلكتروني هذا الصباح.', 'البسيط يبرز عدد الإنجازات'),
              E('I have been writing emails all morning.', 'أمضيت الصباح كله في كتابة الرسائل.', 'المتقدم يبرز النشاط ومدته'),
              E('How long have you known your best friend?', 'منذ متى تعرف صديقك المفضّل؟', 'فعل حالة مع How long')
            ])
          ],
          mistakes: [
            M('I am living here since 2020.', 'I have lived here since 2020.', 'مع since للدلالة على الاستمرار من الماضي حتى الآن نستخدم المضارع التام لا المضارع المستمر.'),
            M('I have known him since ten years.', 'I have known him for ten years.', 'since تأتي مع نقطة البداية (since 2016)، أما المدة (ten years) فتأتي مع for.'),
            M('She has been knowing him for years.', 'She has known him for years.', 'know فعل حالة (Stative Verb) لا يُستخدم في الصيغة المستمرة.')
          ],
          dialogues: [
            DLG('لقاء صديق قديم', 'صديقان يلتقيان بعد سنوات في مقهى ويتبادلان أخبار الحياة والعمل والدراسة.', [
              ['سالم', "Hi, Karim! I can't believe it's you. How long have you been in this city?", 'مرحباً يا كريم! لا أصدق أنك أنت. منذ متى وأنت في هذه المدينة؟'],
              ['كريم', 'I have lived here since 2021. And you? How have you been?', 'أعيش هنا منذ عام 2021. وأنت؟ كيف حالك؟'],
              ['سالم', 'I have been quite busy lately. I have been working on a new project for three months.', 'كنت مشغولاً جداً في الآونة الأخيرة. أعمل على مشروع جديد منذ ثلاثة أشهر.'],
              ['كريم', 'Really? What have you been doing exactly?', 'حقاً؟ وما الذي تفعله بالضبط؟'],
              ['سالم', 'I have been designing websites for foreign clients, and I have already finished four projects.', 'أصمّم مواقع إلكترونية لعملاء أجانب، وقد أنهيت أربعة مشاريع بالفعل.'],
              ['كريم', "That's great! We should meet more often. I have missed our talks.", 'هذا رائع! يجب أن نلتقي أكثر. لقد اشتقت إلى أحاديثنا.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'اختر الصيغة الصحيحة: I ____ in this city since 2019.', ['live', 'am living', 'have lived', 'lived'], 2, 'since 2019 نقطة بداية تمتد حتى الآن، فنستخدم المضارع التام: have lived.'),
            X.mcq('vocabulary', 'ما معنى كلمة «foreign» في الجملة: She speaks three foreign languages؟', ['محلية', 'أجنبية', 'قديمة', 'صعبة'], 1, 'foreign = أجنبي، أي لغات من بلدان أخرى.'),
            X.fill('grammar', 'أكمل الجملة بالكلمة الصحيحة (for أو since):', 'She has worked at this school ____ 2018.', 'since', 'كلمة 2018 نقطة بداية محددة في الزمن، فنستخدم since.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['He', 'has', 'been', 'learning', 'English', 'for', 'two', 'years.'], 'الترتيب: الفاعل + has been + الفعل المضاف إليه ing + المفعول + for + المدة.'),
            X.translate('ترجم إلى الإنجليزية: «أعرف صديقي منذ المدرسة الابتدائية.»', 'I have known my friend since primary school.', 'نستخدم المضارع التام مع know لأنه فعل حالة، و since مع نقطة البداية.', ['I have known my friend since elementary school.', "I've known my friend since primary school.", "I've known my friend since elementary school."]),
            X.listen('استمع وحدد ماذا تعبّر عنه الجملة:', 'I have been preparing for the exam all week.', ['نتيجة نهائية أنجزها المتحدث', 'نشاط مستمرّ طوال الأسبوع', 'خطة للمستقبل', 'عادة يومية'], 1, 'الصيغة have been preparing تفيد نشاطاً مستمراً، و all week تحدد مدته.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'I am living here since 2020.', 'I have lived here since 2020.', 'مع since للدلالة على الاستمرار حتى الآن نستخدم المضارع التام: have lived.', ["I've lived here since 2020."]),
            X.writing('اكتب جملتين إلى ثلاث جمل بالإنجليزية عن شيء تفعله أو تدرسه منذ سنوات، مستخدماً for أو since.', 12, ['have', 'been', 'since'], 'I have been a student at this school since 2022. I have also been learning English for three years, and I want to improve my speaking skills.', 'استخدمنا المضارع التام مع since 2022، والمضارع التام المتقدم been learning مع for three years.'),
            X.speaking('اقرأ الجملة التالية بصوت واضح مع التركيز على since وتشديد النبر في الكلمات المهمة:', 'I have been studying English since 2021.', 'انطق since /sɪns/ باختصار، واجعل النبر على studying وEnglish.')
          ],
          homework: 'اكتب فقرة قصيرة (4–5 أسطر) عن نفسك: منذ متى تعيش في مدينتك؟ ومنذ متى تدرس أو تعمل؟ وما النشاط الذي تقوم به هذه الأيام؟ استخدم for و since والمضارع التام المتقدم مرة واحدة على الأقل.'
        }),

        L('الماضي المستمر والماضي البسيط مع when و while', 'Past Continuous vs. Past Simple with When & While', {
          objectives: [
            'تكوين الماضي المستمر (was/were + الفعل + ing) ووصف حدث كان جارياً في لحظة معينة في الماضي.',
            'استخدام when مع الماضي البسيط للحدث القاطع و while مع الماضي المستمر للحدث المستمر في الخلفية.',
            'التعبير عن حدثين متوازيين وقعا في الوقت نفسه باستخدام while مع الماضي المستمر.',
            'طرح أسئلة بالماضي المستمر والتمييز بين الأفعال التي لا تُستخدم في المستمر مثل see بمعنى يرى.'
          ],
          sections: [
            S('الماضي المستمر: حدث في الخلفية وحدث قاطعه', [
              'الماضي المستمر يتكوّن من was/were + الفعل + ing، ويصف حدثاً كان مستمراً في لحظة معينة من الماضي: At eight o\'clock last night, I was studying. ونستخدمه أيضاً لوصف الخلفية والجو العام للقصة: It was raining and the wind was blowing.',
              'عندما يقطع حدث قصير (ماضٍ بسيط) حدثاً كان مستمراً (ماضٍ مستمر) نستخدم when مع الحدث القاطع و while مع الحدث المستمر: I was cooking dinner when the phone rang. = While I was cooking dinner, the phone rang.',
              'وللتعبير عن حدثين متوازيين استمرا فترة معاً نستخدم while مع الماضي المستمر في الجملتين: While my mother was cooking, my father was reading. أما أفعال الحالة مثل know, like, believe, see (بمعنى يرى) فلا تُستخدم في المستمر: I saw him yesterday، وليس I was seeing him.'
            ]),
            S('قصة قصيرة: الليلة التي انقطعت فيها الكهرباء', [
              'It was a cold winter night, and heavy rain was beating against the windows. My brother and I were doing our homework while our mother was baking bread in the kitchen. Suddenly, the lights went out, and the whole house became dark. I was looking for my phone when I heard a loud knock at the door. Luckily, our neighbour was carrying a small torch and a warm smile.',
              'كانت ليلة شتاء باردة، وكان المطر الغزير يضرب النوافذ. كان أخي وأنا نكتب واجبنا بينما كانت أمنا تخبز الخبز في المطبخ. فجأة انطفأت الأنوار، وأصبح البيت كله مظلماً. كنت أبحث عن هاتفي عندما سمعت طرقاً عالياً على الباب. لحسن الحظ، كان جارنا يحمل مصباحاً صغيراً وابتسامة دافئة.',
              'لاحظ: was/were + ing تصف الخلفية والأحداث المستمرة، والماضي البسيط (went out, heard) للأحداث القاطعة، و while مع الحدث المستمر، و when مع الحدث القاطع.'
            ])
          ],
          examples: [
            E('I was cooking dinner when the phone rang.', 'كنت أطبخ العشاء عندما رنّ الهاتف.', 'when + ماضٍ بسيط للحدث القاطع'),
            E('While she was reading, her brother was playing a video game.', 'بينما كانت تقرأ، كان أخوها يلعب لعبة فيديو.', 'حدثان متوازيان مع while'),
            E('It was raining heavily at midnight.', 'كان المطر يهطل بغزارة في منتصف الليل.', 'وصف الخلفية والجو العام'),
            E("What were you doing at nine o'clock last night?", 'ماذا كنت تفعل في التاسعة من ليلة أمس؟', 'سؤال بالماضي المستمر'),
            E('I saw him at the library yesterday.', 'رأيته في المكتبة أمس.', 'see بمعنى يرى فعل حالة لا يُستخدم في المستمر')
          ],
          pron: [
            P('while', '/waɪl/', 'وايل', 'تبدأ بـ /w/ واضحة ثم /aɪ/، ولا تُنطق «ويل»'),
            P('suddenly', '/ˈsʌdənli/', 'سَد-نلي', 'النبر على المقطع الأول، والحرف t غير موجود في النطق'),
            P('knock', '/nɑːk/', 'ناك', 'الحرف k في البداية صامت'),
            P('storm', '/stɔːrm/', 'ستورم', 'صوتا /st/ في البداية متصلان دون حركة بينهما'),
            P('luckily', '/ˈlʌkɪli/', 'لَكِلي', 'النبر على المقطع الأول، ومعناها «لحسن الحظ»')
          ],
          vocab: [
            V('while', 'بينما', 'أداة ربط', '/waɪl/', 'While I was reading, the lights went out.', 'بينما كنت أقرأ، انطفأت الأنوار.'),
            V('suddenly', 'فجأة', 'ظرف', '/ˈsʌdənli/', 'Suddenly, the lights went out.', 'فجأة انطفأت الأنوار.'),
            V('ring', 'يرنّ', 'فعل', '/rɪŋ/', 'The phone rang while I was cooking.', 'رنّ الهاتف بينما كنت أطبخ.'),
            V('knock', 'طرق / يطرق', 'فعل / اسم', '/nɑːk/', 'I heard a loud knock at the door.', 'سمعت طرقاً عالياً على الباب.'),
            V('noise', 'ضجيج / صوت مزعج', 'اسم', '/nɔɪz/', 'What was that strange noise outside?', 'ما ذلك الصوت الغريب في الخارج؟'),
            V('storm', 'عاصفة', 'اسم', '/stɔːrm/', 'A big storm hit the city last night.', 'ضربت عاصفة كبيرة المدينة ليلة أمس.'),
            V('break', 'ينكسر / يكسر', 'فعل', '/breɪk/', 'The window broke during the storm.', 'انكسرت النافذة أثناء العاصفة.'),
            V('luckily', 'لحسن الحظ', 'ظرف', '/ˈlʌkɪli/', 'Luckily, nobody was hurt.', 'لحسن الحظ لم يُصب أحد بأذى.')
          ],
          grammar: [
            G('when و while مع الماضي المستمر والماضي البسيط', 'When & While with Past Continuous and Past Simple', [
              'القاعدة الأساسية: when تسبق الحدث القصير القاطع (الماضي البسيط)، و while تسبق الحدث الطويل المستمر (الماضي المستمر). I was taking a shower when the doorbell rang. / While I was taking a shower, the doorbell rang. ويجوز أن تأتي while في بداية الجملة أو في وسطها.',
              'إذا كان الفعل في الجملتين مستمراً ومتوازياً استخدمنا while مع الماضي المستمر في الجملتين: While I was studying, my sister was watching TV. أما إذا جاءت when مع الماضي البسيط في الجملتين فإنها تعني حدثين متتاليين: When I arrived, I called my mother (وصلت أولاً ثم هاتفت).',
              'أسئلة الماضي المستمر: Were you sleeping when I called? — Yes, I was. / What was he doing at eight o\'clock? — He was working. وتذكّر أن أفعال الحالة (know, like, want, see) لا تُستخدم في صيغة المستمر: I knew the answer، وليس I was knowing.'
            ], [
              E('When the storm started, we were driving home.', 'عندما بدأت العاصفة، كنا نقود السيارة إلى المنزل.', 'when + حدث قاطع قصير'),
              E('While I was sleeping, someone knocked on the door.', 'بينما كنت نائماً، طرق أحدهم الباب.', 'while + حدث مستمر'),
              E('Were you listening when the teacher explained the rule?', 'هل كنت تستمع عندما شرحت المعلمة القاعدة؟', 'سؤال بـ Were + فاعل + ing')
            ])
          ],
          mistakes: [
            M('While I was read, the lights went out.', 'While I was reading, the lights went out.', 'بعد was/were يأتي الفعل بصيغة ing: was reading.'),
            M('When she called, I was watched TV.', 'When she called, I was watching TV.', 'الماضي المستمر = was/were + الفعل + ing، لا التصريف الثالث.'),
            M('I was seeing him yesterday.', 'I saw him yesterday.', 'see بمعنى يرى فعل حالة لا يُستخدم في المستمر، فنستخدم الماضي البسيط.')
          ],
          dialogues: [
            DLG('ماذا حدث ليلة أمس؟', 'زميلان في العمل يسأل أحدهما الآخر عن سبب تعبه وماذا كان يفعل عندما انقطعت الكهرباء.', [
              ['ليلى', 'You look tired today. What happened last night?', 'تبدو متعباً اليوم. ماذا حدث ليلة أمس؟'],
              ['طارق', 'I was studying for the exam when the lights suddenly went out.', 'كنت أدرس للامتحان عندما انطفأت الأنوار فجأة.'],
              ['ليلى', 'Oh no! What did you do then?', 'يا للهول! ماذا فعلت حينها؟'],
              ['طارق', 'I was looking for my phone when I heard a loud knock at the door. It was my neighbour.', 'كنت أبحث عن هاتفي عندما سمعت طرقاً عالياً على الباب. كان جاري.'],
              ['ليلى', 'Was he carrying a torch?', 'هل كان يحمل مصباحاً يدوياً؟'],
              ['طارق', 'Yes, he was. While we were talking, the electricity came back, so I continued studying until midnight.', 'نعم، كان يحمل واحداً. وبينما كنا نتحدث، عادت الكهرباء، فأكملت الدراسة حتى منتصف الليل.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'اختر الصيغة الصحيحة: I ____ dinner when the phone rang.', ['cooked', 'was cooking', 'am cooking', 'have cooked'], 1, 'الحدث المستمر في الخلفية (الطبخ) يأتي في الماضي المستمر، والحدث القاطع (رنّ الهاتف) في الماضي البسيط.'),
            X.mcq('vocabulary', 'ما معنى «luckily» في الجملة: Luckily, nobody was hurt؟', ['لسوء الحظ', 'لحسن الحظ', 'ببطء', 'بغضب'], 1, 'luckily ظرف يعني «لحسن الحظ»، ويأتي غالباً في بداية الجملة.'),
            X.fill('grammar', 'أكمل الجملة بـ when أو while:', '____ I was walking home, it started to rain heavily.', 'While', 'بعدها ماضٍ مستمر (was walking) يصف حدثاً مستمراً، فنستخدم While.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['She', 'was', 'reading', 'when', 'the', 'lights', 'went', 'out.'], 'الترتيب: الماضي المستمر (was reading) + when + الماضي البسيط (the lights went out).'),
            X.translate('ترجم إلى الإنجليزية: «بينما كنا نتحدث، رنّ الهاتف.»', 'While we were talking, the phone rang.', 'نستخدم while + الماضي المستمر للحدث المستمر، والماضي البسيط rang للحدث القاطع.', ['The phone rang while we were talking.']),
            X.listen('استمع وحدد الحدث الذي كان مستمراً في الخلفية:', 'I was cooking dinner when the phone rang.', ['رنّ الهاتف', 'طبخ العشاء', 'تناول العشاء', 'شراء الهاتف'], 1, 'الصيغة was cooking هي الحدث المستمر في الخلفية، أما rang فهو الحدث القاطع.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'While I was read, the lights went out.', 'While I was reading, the lights went out.', 'بعد was يأتي الفعل بصيغة ing: was reading.'),
            X.writing('اكتب جملتين إلى ثلاث جمل عن ليلة لا تنساها: ماذا كنت تفعل عندما حدث شيء غير متوقع؟ استخدم when أو while.', 12, ['was', 'when', 'while'], 'Last winter, I was studying in my room when the lights suddenly went out. While I was looking for a torch, my brother opened the door with his phone.', 'استخدمنا الماضي المستمر was studying مع when والحدث القاطع went out، و while مع was looking للحدث المستمر.'),
            X.speaking('اقرأ الجملة التالية بصوت واضح مع الانتباه إلى النبر في الكلمات المهمة:', 'I was cooking dinner when the phone rang.', 'ركّز النبر على cooking و rang، وانطق when /wen/ بسرعة واختصار.')
          ],
          homework: 'اكتب فقرة قصيرة (4–5 أسطر) عن ذكرى لا تنساها: صف الجو العام وما كنت تفعله عندما وقع حدث مفاجئ، باستخدام when و while والماضي المستمر.'
        })
      ]
    },

    /* ================= b1-t2: المقارنة والتفضيل ================= */
    {
      id: 'b1-t2', slug: 'comparisons', icon: 'layers', color: '#6D28D9',
      ar: 'المقارنة والتفضيل', en: 'Comparatives & Superlatives',
      desc: 'المقارن والتفضيل، as...as، too/enough، والفرق بين fewer/less والمقارنة المتقدمة.',
      lessons: [
        L('المقارنة والتفضيل: الصفات القصيرة والطويلة', 'Comparatives & Superlatives', {
          objectives: [
            'تكوين صيغة المقارنة (er / more) والتفضيل (the est / the most) للصفات القصيرة والطويلة.',
            'حفظ الصفات الشاذة good/better/best و bad/worse/worst و far/further/furthest واستخدامها.',
            'استخدام than في المقارنة و the + التفضيل + in/of عند المقارنة بين أكثر من اثنين.',
            'وصف المدن والأشياء بجمل مقارنة صحيحة وتجنّب الأخطاء الشائعة مثل more bigger و better that.'
          ],
          sections: [
            S('قواعد المقارنة والتفضيل: القصير والطويل والشاذ', [
              'للمقارنة بين شيئين نستخدم صيغة المقارنة + than: الصفات القصيرة (مقطع واحد) تأخذ er مثل cheap ← cheaper، و big ← bigger (نضاعف الحرف الأخير)، و easy ← easier (نقلب y إلى i). أما الصفات الطويلة (ثلاثة مقاطع أو أكثر) فتأخذ more قبلها: expensive ← more expensive، modern ← more modern.',
              'للتفضيل بين ثلاثة أشياء أو أكثر نستخدم the + est للصفات القصيرة: the cheapest، the biggest، the easiest؛ و the most + الصفة للصفات الطويلة: the most expensive، the most modern. وبعد التفضيل نستخدم in مع المكان أو المجموعة (the best café in the city) و of مع الضمائر أو المجموعة المحددة (the tallest of the three).',
              'بعض الصفات شاذة ولا تتبع القاعدة: good ← better ← the best، bad ← worse ← the worst، far ← farther/further ← the farthest/furthest. وتذكّر: لا نجمع بين more و er في الصفة نفسها، ولا نستخدم more مع الصفات القصيرة.'
            ]),
            S('قصة قصيرة: أخوان ومدينتان', [
              "My brother Sami lives in Cairo, and I live in Alexandria. Cairo is bigger and more crowded than Alexandria, and the traffic is much worse. Alexandria is smaller, but it is quieter and the air is cleaner. Sami thinks Cairo is the best city in the world, but I believe Alexandria is the most beautiful city on the coast. We are different, but we are still the best of friends.",
              'يسكن أخي سامي في القاهرة، وأنا أسكن في الإسكندرية. القاهرة أكبر وأكثر ازدحاماً من الإسكندرية، وحركة المرور فيها أسوأ بكثير. الإسكندرية أصغر، لكنها أهدأ والهواء فيها أنظف. يعتقد سامي أن القاهرة أفضل مدينة في العالم، لكنني أؤمن بأن الإسكندرية أجمل مدينة على الساحل. نحن مختلفان، لكننا ما زلنا أفضل الأصدقاء.',
              'لاحظ: bigger و more crowded و worse صيغ مقارنة مع than، و the best و the most beautiful صيغ تفضيل مع in/of، و smaller و quieter و cleaner مقارنات لصفات قصيرة.'
            ])
          ],
          examples: [
            E('Cairo is bigger than Giza.', 'القاهرة أكبر من الجيزة.', 'big ← bigger مع than'),
            E('This phone is more expensive than my old one.', 'هذا الهاتف أغلى من هاتفي القديم.', 'صفة طويلة: more + صفة + than'),
            E('She is the tallest student in the class.', 'إنها أطول طالبة في الصف.', 'تفضيل صفة قصيرة: the + est + in'),
            E('This is the most popular café in our town.', 'هذا أشهر مقهى في مدينتنا.', 'تفضيل صفة طويلة: the most'),
            E("My brother's cooking is worse than mine.", 'طبخ أخي أسوأ من طبخي.', 'صفة شاذة: bad ← worse')
          ],
          pron: [
            P('than', '/ðən/', 'ذَن (خفيفة)', 'تُنطق غالباً بصيغة ضعيفة /ðən/ وليست /θæn/'),
            P('better', '/ˈbetər/', 'بِتِر', 'الـ tt تُنطق صوتاً خفيفاً قريباً من d في الإنجليزية الأمريكية'),
            P('worse', '/wɜːrs/', 'وِرس', 'تبدأ بـ /w/ ثم /ɜːr/، ولا تُنطق «ورس» بفتح الواو'),
            P('expensive', '/ɪkˈspensɪv/', 'إك-سپِن-سِڤ', 'النبر على المقطع الثاني، وآخره /v/'),
            P('quiet', '/ˈkwaɪət/', 'كْوايِت', 'مقطعان: kwai-et، ولا تُخلط مع quite /kwaɪt/')
          ],
          vocab: [
            V('than', 'من (أداة مقارنة)', 'حرف جر', '/ðən/', 'Alexandria is smaller than Cairo.', 'الإسكندرية أصغر من القاهرة.'),
            V('better', 'أفضل', 'صفة (مقارنة)', '/ˈbetər/', 'This restaurant is better than the one next door.', 'هذا المطعم أفضل من الذي بجواره.'),
            V('worse', 'أسوأ', 'صفة (مقارنة)', '/wɜːrs/', 'The traffic today is worse than yesterday.', 'حركة المرور اليوم أسوأ من الأمس.'),
            V('expensive', 'غالٍ', 'صفة', '/ɪkˈspensɪv/', 'That laptop is too expensive for me.', 'ذلك الحاسوب المحمول غالٍ جداً بالنسبة لي.'),
            V('crowded', 'مزدحم', 'صفة', '/ˈkraʊdɪd/', 'The market is very crowded on Fridays.', 'السوق مزدحم جداً أيام الجمعة.'),
            V('modern', 'عصري / حديث', 'صفة', '/ˈmɑːdərn/', 'They live in a modern apartment.', 'يسكنون في شقة عصرية.'),
            V('quiet', 'هادئ', 'صفة', '/ˈkwaɪət/', 'I prefer a quiet place to study.', 'أفضّل مكاناً هادئاً للدراسة.'),
            V('best', 'الأفضل', 'صفة (تفضيل)', '/best/', 'This is the best book I have ever read.', 'هذا أفضل كتاب قرأته في حياتي.')
          ],
          grammar: [
            G('المقارن والتفضيل: الصفات القصيرة والطويلة والشاذة', 'Comparative & Superlative Forms', [
              'الصفات القصيرة (مقطع واحد) تأخذ er في المقارنة و the + est في التفضيل: old ← older ← the oldest، cheap ← cheaper ← the cheapest. وإذا انتهت الصفة بحرف ساكن + حركة + حرف ساكن نضاعف الحرف الأخير: big ← bigger ← the biggest، hot ← hotter ← the hottest. وإذا انتهت بـ y بعد حرف ساكن نقلبها إلى i: easy ← easier ← the easiest.',
              'الصفات الطويلة (ثلاثة مقاطع أو أكثر) تأخذ more في المقارنة و the most في التفضيل: expensive ← more expensive ← the most expensive، beautiful ← more beautiful ← the most beautiful، interesting ← more interesting ← the most interesting. وبعض الصفات المكوّنة من مقطعين مثل quiet و modern و clever تقبل الصيغتين: quieter / more quiet.',
              'الصفات الشاذة: good ← better ← the best، bad ← worse ← the worst، far ← farther/further ← the farthest/furthest. وبعد المقارنة نستخدم than، وبعد التفضيل نستخدم in مع المكان أو المجموعة أو of مع الضمير: the youngest in the family، the youngest of all.'
            ], [
              E('big → bigger → the biggest', 'كبير ← أكبر ← الأكبر', 'مضاعفة الحرف الأخير'),
              E('easy → easier → the easiest', 'سهل ← أسهل ← الأسهل', 'y تقلب إلى i'),
              E('good → better → the best', 'جيد ← أفضل ← الأفضل', 'صفة شاذة تُحفظ كما هي')
            ])
          ],
          mistakes: [
            M('Cairo is more bigger than Giza.', 'Cairo is bigger than Giza.', 'لا نجمع أبداً بين more و er في الصفة نفسها؛ big تأخذ er فقط.'),
            M('He is the most tall in the class.', 'He is the tallest in the class.', 'tall صفة قصيرة (مقطع واحد) فتفضيلها the tallest لا the most tall.'),
            M('This book is better that the other one.', 'This book is better than the other one.', 'أداة المقارنة هي than وليست that.')
          ],
          dialogues: [
            DLG('أي هاتف أشتري؟', 'صديقان يقارنان بين هاتفين قبل الشراء من حيث السعر والكاميرا والبطارية.', [
              ['ريم', "I want to buy a new phone, but I can't decide between these two.", 'أريد شراء هاتف جديد، لكنني لا أستطيع الاختيار بين هذين.'],
              ['هند', "Let's compare them. This one is cheaper than the other, right?", 'لنقارنهما. هذا أرخص من الآخر، صحيح؟'],
              ['ريم', "Yes, it's cheaper, but the other one is more modern and its camera is much better.", 'نعم، إنه أرخص، لكن الآخر أكثر عصرية وكاميرته أفضل بكثير.'],
              ['هند', 'What about the battery? Which one lasts longer?', 'وماذا عن البطارية؟ أيهما يدوم أطول؟'],
              ['ريم', "The expensive one has the biggest battery, but it's also the heaviest.", 'الهاتف الغالي فيه أكبر بطارية، لكنه أيضاً الأثقل.'],
              ['هند', 'In my opinion, the cheaper phone is the best choice for you.', 'في رأيي، الهاتف الأرخص هو الخيار الأفضل لك.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'اختر الصيغة الصحيحة: This café is ____ than the one near my house.', ['cheap', 'cheaper', 'the cheapest', 'more cheap'], 1, 'المقارنة بين مكانين تستخدم صيغة المقارنة للصفة القصيرة cheap ← cheaper + than.'),
            X.mcq('vocabulary', 'ما معنى كلمة «crowded»؟', ['هادئ', 'مزدحم', 'واسع', 'قديم'], 1, 'crowded = مزدحم، أي مملوء بالناس.'),
            X.fill('grammar', 'أكمل بالصيغة الصحيحة للتفضيل من الصفة (tall):', 'Lina is ____ girl in her class.', 'the tallest', 'للمقارنة بين أكثر من اثنين نستخدم the + est للصفة القصيرة tall ← the tallest.', ['tallest']),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['My', 'new', 'laptop', 'is', 'faster', 'than', 'the', 'old', 'one.'], 'الترتيب: فاعل + فعل + صفة مقارنة (faster) + than + الطرف الآخر.'),
            X.translate('ترجم إلى الإنجليزية: «القاهرة أكبر وأكثر ازدحاماً من الإسكندرية.»', 'Cairo is bigger and more crowded than Alexandria.', 'bigger مقارنة صفة قصيرة، و more crowded مقارنة صفة طويلة، و than أداة المقارنة.', ['Cairo is larger and more crowded than Alexandria.']),
            X.listen('استمع وحدد ما تقوله الجملة عن المدينة:', 'Alexandria is quieter than Cairo.', ['الإسكندرية أكثر ازدحاماً من القاهرة', 'الإسكندرية أهدأ من القاهرة', 'القاهرة أصغر من الإسكندرية', 'المدينتان متساويتان'], 1, 'quieter = أهدأ، و than تسبق الطرف الثاني في المقارنة Cairo.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'Cairo is more bigger than Giza.', 'Cairo is bigger than Giza.', 'لا نجمع بين more و er؛ الصفة القصيرة big تأخذ er فقط: bigger.', ['Cairo is larger than Giza.']),
            X.writing('اكتب جملتين إلى ثلاث جمل تقارن فيها بين مدينتين أو مكانين تعرفهما (السعر، الازدحام، الهدوء...).', 12, ['than', 'more', 'the'], 'My city is smaller than the capital, but it is much quieter and cleaner. The capital has more crowded streets, and its restaurants are the most expensive in the country.', 'استخدمنا smaller than و more crowded للمقارنة، و the most expensive للتفضيل.'),
            X.speaking('اقرأ الجملتين التاليتين بصوت واضح مع إبراز النبر في صيغ المقارنة والتفضيل:', 'Cairo is bigger than Giza. She is the tallest student in the class.', 'اعطِ النبر لـ bigger و tallest، وانطق than بصيغة خفيفة /ðən/.')
          ],
          homework: 'اكتب فقرة قصيرة (4–5 أسطر) تقارن فيها بين مدينتك ومدينة أخرى أو بين شخصين تعرفهما، مستخدماً ثلاث صيغ مقارنة على الأقل وصيغة تفضيل واحدة.'
        }),

        L('as...as، too / enough، والمقارنة المتقدمة', 'As...as, Too / Enough & Advanced Comparison', {
          objectives: [
            'التعبير عن التساوي وعدمه باستخدام as + صفة + as و not as...as.',
            'استخدام too + صفة و not + صفة + enough للتعبير عن الزيادة أو عدم الكفاية مع الانتباه لترتيب الكلمات.',
            'تعديل المقارنة بالظروف much, a lot, far, slightly واستخدام the same as و different from.',
            'المقارنة بين الأشياء بلغة دقيقة في مواقف الحياة اليومية مثل اختيار شقة أو وظيفة.'
          ],
          sections: [
            S('التساوي والكفاية وتعديل المقارنة', [
              'للتعبير عن التساوي نضع الصفة بين as...as: This room is as big as that one. وللنفي: This room isn\'t as big as that one (أي إنها أصغر). ونستخدم the same as للتشابه و different from للاختلاف: My answer is the same as yours، و Her opinion is different from mine.',
              'too + صفة تعني «أكثر من اللازم»: This coffee is too hot to drink. أما not + صفة + enough فتعني «ليس ... بما يكفي»: He isn\'t old enough to drive. وانتبه للترتيب: too تأتي قبل الصفة، أما enough فتأتي بعد الصفة، وتأتي before الأسماء: enough money.',
              'لتقوية المقارنة أو تخفيفها نستخدم much / a lot / far + صفة مقارنة بمعنى «بكثير» (This car is much faster than mine)، و slightly / a bit + صفة مقارنة بمعنى «قليلاً» (This flat is slightly more expensive). ولا نستخدم very مع صيغة المقارنة، بل much أو a lot. وللكمية نستخدم fewer مع المعدود الجمع (fewer students) و less مع غير المعدود (less time).'
            ]),
            S('قصة قصيرة: عرض العمل', [
              "Layla received two job offers last week. The first company is much bigger and offers a slightly higher salary, but the office is far from her home. The second company is not as famous as the first one, yet the team is friendlier and the hours are more comfortable. Layla's father told her, \"The salary is important, but it isn't as important as your health.\" After thinking carefully, she chose the second job because it was good enough for her and much closer to her family.",
              'تلقت ليلى عرضي عمل الأسبوع الماضي. الشركة الأولى أكبر بكثير وتقدّم راتباً أعلى قليلاً، لكن المكتب بعيد جداً عن منزلها. الشركة الثانية ليست مشهورة مثل الأولى، لكن فريقها أودّ والساعات فيها أكثر راحة. قال لها والدها: «الراتب مهم، لكنه ليس مهماً مثل صحتك». وبعد تفكير عميق، اختارت الوظيفة الثانية لأنها كانت مناسبة لها بما يكفي وأقرب بكثير إلى عائلتها.',
              'لاحظ: much bigger و slightly higher و much closer تعدّل صيغ المقارنة، و not as famous as و not as important as تنفي التساوي، و good enough تعبّر عن الكفاية.'
            ])
          ],
          examples: [
            E('This apartment is as comfortable as the one we saw yesterday.', 'هذه الشقة مريحة مثل التي رأيناها أمس.', 'as + صفة + as للتساوي'),
            E("My old phone isn't as fast as the new one.", 'هاتفي القديم ليس سريعاً مثل الجديد.', 'not as...as = أقل من'),
            E('The soup is too salty for me.', 'الشوربة مالحة أكثر من اللازم بالنسبة لي.', 'too + صفة = أكثر من اللازم'),
            E("She isn't experienced enough for this position.", 'ليست لديها خبرة كافية لهذا المنصب.', 'not + صفة + enough = ليست بما يكفي'),
            E('The new building is much taller than the old one.', 'المبنى الجديد أعلى بكثير من القديم.', 'much + صفة مقارنة = بكثير')
          ],
          pron: [
            P('enough', '/ɪˈnʌf/', 'إ-نَف', 'النبر على المقطع الثاني، والـ gh تُنطق /f/'),
            P('same', '/seɪm/', 'سِيم', 'حركة طويلة /eɪ/، ولا تُنطق «سام»'),
            P('different', '/ˈdɪfərənt/', 'دِف-رِنت', 'ثلاثة مقاطع، والنبر على المقطع الأول'),
            P('comfortable', '/ˈkʌmftərbəl/', 'كَمف-تَر-بِل', 'في الإنجليزية الأمريكية تُنطق بثلاثة مقاطع تقريباً، لا «كوم-فور-تا-بل»'),
            P('popular', '/ˈpɑːpjələr/', 'پاپ-يُ-لَر', 'النبر على المقطع الأول')
          ],
          vocab: [
            V('enough', 'كافٍ', 'صفة / ظرف', '/ɪˈnʌf/', "We don't have enough time to finish today.", 'ليس لدينا وقت كافٍ لننهي اليوم.'),
            V('same', 'نفس / ذاته', 'صفة', '/seɪm/', 'Her dress is the same colour as mine.', 'فستانها بنفس لون فستاني.'),
            V('different', 'مختلف', 'صفة', '/ˈdɪfərənt/', 'Life in the countryside is different from life in the city.', 'الحياة في الريف مختلفة عن الحياة في المدينة.'),
            V('slightly', 'قليلاً / بشكل طفيف', 'ظرف', '/ˈslaɪtli/', 'This flat is slightly more expensive than that one.', 'هذه الشقة أغلى قليلاً من تلك.'),
            V('increase', 'يزداد / يزيد', 'فعل', '/ɪnˈkriːs/', 'Prices have increased a lot this year.', 'ارتفعت الأسعار كثيراً هذا العام.'),
            V('cheap', 'رخيص', 'صفة', '/tʃiːp/', 'We found a cheap hotel near the beach.', 'وجدنا فندقاً رخيصاً قرب الشاطئ.'),
            V('comfortable', 'مريح', 'صفة', '/ˈkʌmftərbəl/', 'The seats on this train are very comfortable.', 'المقاعد في هذا القطار مريحة جداً.'),
            V('popular', 'شائع / محبوب', 'صفة', '/ˈpɑːpjələr/', 'Football is the most popular sport in my country.', 'كرة القدم هي الرياضة الأكثر شعبية في بلدي.')
          ],
          grammar: [
            G('as...as و too/enough وتعديل المقارنة', 'As...as, Too/Enough & Modifying Comparatives', [
              'التساوي: as + صفة + as (He is as tall as his father). النفي: not as + صفة + as (She isn\'t as patient as her sister). أما التشابه والاختلاف فنعبّر عنهما بـ the same as و different from: My bag is the same as yours، This film is different from the book.',
              'too + صفة = أكثر من اللازم (It\'s too late to call him)، و too + ظرف + to + مصدر (He walks too slowly to catch the bus). not + صفة + enough = ليس بما يكفي (The room isn\'t big enough for four people)، و enough تأتي بعد الصفة وقبل الاسم (enough money).',
              'لتعديل المقارنة نستخدم much / a lot / far / slightly / a bit قبل صيغة المقارنة: This test was much easier than the last one. This dress is slightly cheaper. ولا نقول very easier أو too hotter؛ فـ very لا تأتي مع المقارنة، و too تعني «أكثر من اللازم» لا «جداً». وللكمية: fewer books / less water.'
            ], [
              E('This box is as heavy as that one.', 'هذا الصندوق ثقيل مثل ذاك.', 'as + صفة + as للتساوي'),
              E('It is too cold to swim today.', 'الجو بارد أكثر من اللازم للسباحة اليوم.', 'too + صفة + to + مصدر'),
              E('The film was much better than I expected.', 'كان الفيلم أفضل بكثير مما توقعت.', 'much + صفة مقارنة')
            ])
          ],
          mistakes: [
            M('He is enough old to drive.', 'He is old enough to drive.', 'enough تأتي بعد الصفة لا قبلها: old enough.'),
            M('The tea is too much hot.', 'The tea is much too hot.', 'لا نقول too much + صفة؛ الصحيح much too hot (أكثر من اللازم بكثير).'),
            M('This bag is not as heavier as that one.', 'This bag is not as heavy as that one.', 'بين as...as نستخدم الصفة في صورتها الأصلية لا صيغة المقارنة: as heavy as.')
          ],
          dialogues: [
            DLG('اختيار شقة للإيجار', 'صديقتان تقارنان بين شقتين للإيجار من حيث السعر والحجم والقرب من العمل.', [
              ['منى', 'So, which apartment do you prefer? The one on Main Street or the one near the park?', 'إذن، أي شقة تفضّلين؟ التي في الشارع الرئيسي أم التي قرب الحديقة؟'],
              ['سلمى', 'The one near the park is much quieter, and the rooms are slightly bigger.', 'التي قرب الحديقة أهدأ بكثير، وغرفها أكبر قليلاً.'],
              ['منى', 'But is it as cheap as the first one?', 'لكن هل هي رخيصة مثل الأولى؟'],
              ['سلمى', "No, it isn't. It's a lot more expensive, and the rent is too high for me.", 'لا، ليست كذلك. إنها أغلى بكثير، والإيجار مرتفع أكثر من اللازم بالنسبة لي.'],
              ['منى', 'What about the first one? Is it comfortable enough?', 'وماذا عن الأولى؟ هل هي مريحة بما يكفي؟'],
              ['سلمى', "It's smaller, but it's clean and close to my office. I think it's the same as my old flat, only cheaper.", 'إنها أصغر، لكنها نظيفة وقريبة من مكتبي. أظنها مثل شقتي القديمة تماماً، لكنها أرخص فقط.']
            ])
          ],
          exercises: [
            X.mcq('grammar', "اختر الصيغة الصحيحة: The hotel wasn't ____ for us.", ['enough cheap', 'cheap enough', 'too cheap', 'more cheap'], 1, 'enough تأتي بعد الصفة: cheap enough، والمعنى: الفندق لم يكن رخيصاً بما يكفي.'),
            X.mcq('vocabulary', 'ما معنى «slightly» في الجملة: This flat is slightly more expensive؟', ['بكثير', 'قليلاً', 'تماماً', 'أبداً'], 1, 'slightly تعني «قليلاً» وتخفف من حدة المقارنة.'),
            X.fill('grammar', 'أكمل الجملة بالكلمة الصحيحة (too أو enough):', 'This coffee is ____ hot to drink. Please add some milk.', 'too', 'too + صفة تعني «أكثر من اللازم»، والمعنى: القهوة ساخنة أكثر من اللازم للشرب.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['This', 'apartment', 'is', 'as', 'comfortable', 'as', 'ours.'], 'الترتيب: as + الصفة (comfortable) + as للتعبير عن التساوي.'),
            X.translate('ترجم إلى الإنجليزية: «هذه الشقة ليست كبيرة بما يكفي لعائلة من خمسة أفراد.»', "This apartment isn't big enough for a family of five.", 'نستخدم not + صفة + enough للتعبير عن عدم الكفاية: isn\'t big enough.', ['This apartment is not big enough for a family of five.', "This flat isn't big enough for a family of five.", 'This flat is not big enough for a family of five.', "This apartment isn't big enough for five people."]),
            X.listen('استمع وحدد المعنى الصحيح للجملة:', "My old car isn't as fast as the new one.", ['سيارتي القديمة أسرع من الجديدة', 'سيارتي الجديدة أسرع من القديمة', 'السيارتان بنفس السرعة', 'سيارتي القديمة أغلى ثمناً'], 1, 'not as fast as تعني «ليست سريعة مثل»، أي إن الجديدة أسرع من القديمة.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'He is enough old to drive.', 'He is old enough to drive.', 'enough تأتي بعد الصفة: old enough.'),
            X.writing('اكتب جملتين إلى ثلاث جمل تقارن فيها بين مطعمين أو متجرين تعرفهما، مستخدماً as...as أو too/enough.', 12, ['as', 'than', 'enough'], "The restaurant near my house is not as expensive as the one in the mall. Its food is much tastier than the mall restaurant's, and the seats are comfortable enough for a long family dinner.", 'استخدمنا not as expensive as و much tastier than للمقارنة، و comfortable enough للكفاية.'),
            X.speaking("اقرأ الجملتين التاليتين بصوت واضح مع الانتباه إلى نطق enough /ɪˈnʌf/:", "The soup is too hot, and the room isn't big enough.", 'انطق enough بسرعة وبصوت /f/ في النهاية، وأبرز النبر في too و big.')
          ],
          homework: 'اكتب فقرة قصيرة (4–5 أسطر) تقارن فيها بين خيارين (شقة / هاتف / جامعة) وتذكر ميزة وعيباً لكل خيار، باستخدام as...as و too/enough و much + صيغة مقارنة.'
        })
      ]
    },

    /* ================= b1-t3: الشرط الأول والجمل الزمنية ================= */
    {
      id: 'b1-t3', slug: 'conditionals-time', icon: 'zap', color: '#8B5CF6',
      ar: 'الشرط الأول والجمل الزمنية', en: 'First Conditional & Time Clauses',
      desc: 'الشرط الصفري والأول، if/when/unless، والجمل الزمنية بالمضارع بدلاً من المستقبل.',
      lessons: [
        L('الشرط الصفري والأول: حقائق وتوقعات', 'Zero & First Conditional', {
          objectives: [
            'تكوين الشرط الصفري (If + مضارع بسيط، مضارع بسيط) للتعبير عن الحقائق والقوانين العلمية.',
            'تكوين الشرط الأول (If + مضارع بسيط، will + مصدر) للتعبير عن احتمالات حقيقية في المستقبل.',
            'استخدام unless بمعنى «إذا لم» والتمييز بين if الشرطية و when الزمنية.',
            'تجنّب استخدام will في جملة if الشرطية والتعبير عن خطط مستقبلية بجمل شرطية صحيحة.'
          ],
          sections: [
            S('من الحقائق إلى التوقعات: الشرط الصفري والأول', [
              'الشرط الصفري (Zero Conditional) يعبّر عن حقائق ثابتة وعادات وقوانين علمية، ونكوّنه من: If + مضارع بسيط، مضارع بسيط: If you heat ice, it melts. ويمكن استبدال if بـ when أو استخدام when وحدها لأن النتيجة تحدث دائماً: When I drink coffee at night, I can\'t sleep.',
              'الشرط الأول (First Conditional) يعبّر عن موقف مستقبلي حقيقي محتمل الحدوث، ونكوّنه من: If + مضارع بسيط، will + مصدر: If it rains tomorrow, we will stay at home. ويمكن أن تأتي جملة if في البداية أو في النهاية، ونضع الفاصلة فقط عندما تسبق جملة if الجملة الرئيسية.',
              'قاعدة ذهبية: لا نستخدم will في جملة if الشرطية، بل مضارعاً بسيطاً: If I see him, I will tell him (وليس If I will see him). و unless تعني «إذا لم» وهي نفي لـ if: Unless you hurry, you will miss the bus = If you don\'t hurry, you will miss the bus.'
            ]),
            S('قصة قصيرة: إذا أمطرت غداً', [
              'Tomorrow is our school trip to the lake. If the weather is sunny, we will take the bus at eight o\'clock and have a picnic by the water. If it rains, we will stay at the school and watch a film instead. Our teacher says, "Unless you bring your permission letter, you won\'t join the trip." I hope it doesn\'t rain, because if we stay inside, we will miss all the fun.',
              'غداً رحلتنا المدرسية إلى البحيرة. إذا كان الطقس مشمساً، سنستقل الحافلة في الثامنة ونقيم نزهة بجانب الماء. وإذا أمطرت، فسنبقى في المدرسة ونشاهد فيلماً بدلاً من ذلك. تقول معلمتنا: «إذا لم تُحضروا خطاب الموافقة، فلن تنضموا إلى الرحلة». أتمنى ألا تمطر، لأننا إذا بقينا في الداخل فسنفوّت كل المتعة.',
              'لاحظ: بعد if نستخدم المضارع البسيط (the weather is, it rains) وليس will، وفي الجملة الرئيسية نستخدم will، كما أن unless تعني if not.'
            ])
          ],
          examples: [
            E('If you heat ice, it melts.', 'إذا سخّنت الثلج، فإنه يذوب.', 'شرط صفري: حقيقة علمية'),
            E('If it rains tomorrow, we will stay at home.', 'إذا أمطرت غداً، سنبقى في المنزل.', 'شرط أول: احتمال مستقبلي حقيقي'),
            E('Unless you hurry, you will miss the bus.', 'إذا لم تُسرع، فستفوّت الحافلة.', 'unless = if not'),
            E("When I drink coffee at night, I can't sleep.", 'عندما أشرب القهوة ليلاً، لا أستطيع النوم.', 'when لعادة ثابتة'),
            E("If you don't study, you won't pass the exam.", 'إذا لم تدرس، فلن تنجح في الامتحان.', 'will المنفية في الجملة الرئيسية')
          ],
          pron: [
            P('unless', '/ənˈles/', 'أَن-لِس', 'النبر على المقطع الثاني، ولا تمدّ الحركة الأولى'),
            P('melt', '/melt/', 'مِلت', 'أربعة أصوات متصلة /m-e-l-t/ دون حركة بينها'),
            P('pass', '/pæs/', 'پاس', 'حركة /æ/ مفتوحة بين الفكين'),
            P('miss', '/mɪs/', 'مِس', 'حركة قصيرة /ɪ/، وهي التي تفرّقها عن pass'),
            P('hurry', '/ˈhɜːri/', 'هَري', 'النبر على المقطع الأول')
          ],
          vocab: [
            V('unless', 'ما لم / إذا لم', 'أداة ربط', '/ənˈles/', 'Unless you leave now, you will be late.', 'إذا لم تغادر الآن، فستتأخر.'),
            V('melt', 'يذوب', 'فعل', '/melt/', 'Ice melts quickly in the sun.', 'الثلج يذوب بسرعة في الشمس.'),
            V('pass', 'ينجح / يجتاز', 'فعل', '/pæs/', 'She worked hard and passed the exam.', 'عملت بجد ونجحت في الامتحان.'),
            V('miss', 'يفوّت / يفتقد', 'فعل', '/mɪs/', 'Hurry up, or we will miss the bus.', 'أسرع، وإلا فسنفوّت الحافلة.'),
            V('hurry', 'يُسرع', 'فعل', '/ˈhɜːri/', 'If you hurry, you will catch the train.', 'إذا أسرعت، فستلحق بالقطار.'),
            V('heat', 'يسخّن / حرارة', 'فعل / اسم', '/hiːt/', 'If you heat water to 100 degrees, it boils.', 'إذا سخّنت الماء إلى 100 درجة، فإنه يغلي.'),
            V('ice', 'ثلج', 'اسم', '/aɪs/', 'The ice on the lake is very thin.', 'الثلج على البحيرة رقيق جداً.'),
            V('lucky', 'محظوظ', 'صفة', '/ˈlʌki/', 'You are lucky to have such good friends.', 'أنت محظوظ لأن لديك أصدقاء بهذه الجودة.')
          ],
          grammar: [
            G('الشرط الصفري والأول و unless', 'Zero Conditional, First Conditional & Unless', [
              'الشرط الصفري: If/When + مضارع بسيط، مضارع بسيط. نستخدمه للحقائق العامة والقوانين العلمية والعادات: If you mix red and blue, you get purple. / When I am tired, I go to bed early. ولا نستخدم will في أي من الجملتين.',
              'الشرط الأول: If + مضارع بسيط، will + مصدر. نستخدمه لموقف مستقبلي حقيقي قد يحدث: If she invites me, I will go to her party. والجملة الرئيسية قد تحتوي أيضاً على can أو may أو might أو فعل أمر: If you finish early, you can go home. / If you see Omar, tell him to call me.',
              'unless = if not، وتأتي قبل جملة شرطية موجبة الشكل منفية المعنى: Unless we leave now, we will miss the train = If we do not leave now, we will miss the train. وتذكّر: لا نستخدم will بعد if أو unless، بل المضارع البسيط: If you know the answer, raise your hand.'
            ], [
              E('If you freeze water, it becomes ice.', 'إذا جمّدت الماء، فإنه يصبح ثلجاً.', 'حقيقة علمية بالشرط الصفري'),
              E('If she calls, I will tell her the news.', 'إذا اتصلت، سأخبرها بالخبر.', 'احتمال مستقبلي حقيقي'),
              E('Unless we hurry, we will be late.', 'إذا لم نُسرع، فسنتأخر.', 'unless + مضارع في جملة الشرط')
            ])
          ],
          mistakes: [
            M('If it will rain, we will stay at home.', 'If it rains, we will stay at home.', 'لا نستخدم will في جملة if الشرطية؛ نستخدم المضارع البسيط: if it rains.'),
            M('If I will see him, I will tell him.', 'If I see him, I will tell him.', 'بعد if نستخدم المضارع البسيط لا will، حتى لو كان المعنى مستقبلاً.'),
            M('If you heat ice, it will melts.', 'If you heat ice, it melts.', 'في الشرط الصفري تكون الجملتان في المضارع البسيط، ولا نجمع will مع الفعل المنتهي بـ s.')
          ],
          dialogues: [
            DLG('نزهة الغد والطقس', 'صديقان يخططان لنزهة في الحديقة غداً ويعتمدان على حالة الطقس.', [
              ['يوسف', 'Are we still going to the park tomorrow?', 'هل ما زلنا ذاهبين إلى الحديقة غداً؟'],
              ['سامي', 'If the weather is nice, we will go and play football. What does the forecast say?', 'إذا كان الطقس جميلاً، سنذهب ونلعب كرة القدم. ماذا تقول نشرات الطقس؟'],
              ['يوسف', 'It says it will probably rain in the afternoon.', 'تقول إنه من المحتمل أن تمطر بعد الظهر.'],
              ['سامي', "Then let's go in the morning. Unless it rains early, we will have plenty of time.", 'إذن لنذهب في الصباح. إذا لم تمطر مبكراً، سيكون لدينا وقت كافٍ.'],
              ['يوسف', 'Good idea. If I arrive first, I will wait for you near the gate.', 'فكرة جيدة. إذا وصلت أولاً، فسأنتظرك قرب البوابة.'],
              ['سامي', "Perfect. Unless you hear from me, I will be there at nine o'clock.", 'ممتاز. إذا لم يصلك مني خبر، فسأكون هناك في التاسعة تماماً.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'اختر الصيغة الصحيحة: If it ____ tomorrow, we will cancel the picnic.', ['will rain', 'rains', 'rained', 'is raining'], 1, 'بعد if في الشرط الأول نستخدم المضارع البسيط، ولا نستخدم will.'),
            X.mcq('vocabulary', 'ما معنى كلمة «unless» في الجملة: Unless you hurry, you will miss the bus؟', ['إذا', 'إذا لم', 'بعد أن', 'لأن'], 1, 'unless تعني «إذا لم» وهي تساوي if not.'),
            X.fill('grammar', 'أكمل الجملة بالكلمة الصحيحة (unless أو if):', "____ you study hard, you won't pass the exam.", 'Unless', 'المعنى: إذا لم تدرس بجد فلن تنجح، فنستخدم Unless.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['If', 'you', 'heat', 'ice,', 'it', 'melts.'], 'الشرط الصفري: If + مضارع بسيط (you heat) + فاصلة + مضارع بسيط (it melts).'),
            X.translate('ترجم إلى الإنجليزية: «إذا أمطرت غداً، سنبقى في المنزل.»', 'If it rains tomorrow, we will stay at home.', 'بعد if مضارع بسيط (rains)، وفي الجملة الرئيسية will + مصدر (will stay).', ['We will stay at home if it rains tomorrow.', "If it rains tomorrow, we'll stay at home.", "We'll stay at home if it rains tomorrow."]),
            X.listen('استمع وحدد نوع الجملة:', 'If you heat ice, it melts.', ['شرط أول لاحتمال مستقبلي', 'شرط صفري لحقيقة علمية', 'جملة زمنية بالمستقبل', 'أمر مباشر'], 1, 'الجملتان في المضارع البسيط وتعبران عن حقيقة علمية ثابتة، فهذا هو الشرط الصفري.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'If it will rain, we will stay at home.', 'If it rains, we will stay at home.', 'جملة if تأخذ المضارع البسيط لا will: if it rains.'),
            X.writing('اكتب جملتين إلى ثلاث جمل عن خططك للعطلة القادمة: ماذا ستفعل إذا كان الطقس جميلاً، وماذا ستفعل إذا لم يكن كذلك؟ استخدم if و unless.', 12, ['if', 'will', 'unless'], 'If the weather is sunny this weekend, I will go to the beach with my family. If it is too hot, we will stay at home and cook together. Unless my brother has to work, he will join us.', 'استخدمنا If + مضارع بسيط + will في الجملة الرئيسية، و unless بمعنى if not.'),
            X.speaking('اقرأ الجملة التالية بصوت واضح، مع الانتباه إلى نطق unless /ənˈles/:', 'Unless you hurry, you will miss the bus.', 'انطق unless بنبر على المقطع الثاني، وأبرِز النبر في hurry و miss.')
          ],
          homework: 'اكتب فقرة قصيرة (4–5 أسطر) عن خطة ليوم مزدحم: ماذا ستفعل إذا استيقظت متأخراً؟ وماذا ستفعل إذا لم تجد حافلة؟ وماذا سيحدث إن لم تُنجز واجبك؟ استخدم الشرط الأول و unless.'
        }),

        L('الجمل الزمنية: when, as soon as, until, before, after', 'Time Clauses & Future Meaning', {
          objectives: [
            'تكوين جمل زمنية مستقبلية باستخدام when, as soon as, until, before, after + مضارع بسيط.',
            'استخدام will في الجملة الرئيسية فقط وعدم استخدامه بعد أدوات الزمن.',
            'التمييز بين if (احتمال شرطي) و when (وقت محدد متوقع) في الجمل المستقبلية.',
            'التخطيط للدراسة والسفر بجمل زمنية دقيقة والتعبير عن التسلسل الزمني للأحداث.'
          ],
          sections: [
            S('المستقبل في الجمل الزمنية: مضارع بعد أدوات الزمن', [
              'عندما نتحدث عن المستقبل باستخدام أدوات الزمن when, as soon as (بمجرد أن), until (حتى), before (قبل أن), after (بعد أن) نستخدم المضارع البسيط بعد الأداة، و will في الجملة الرئيسية فقط: I will call you as soon as I arrive. / We will wait here until the bus comes.',
              'يمكن أن تأتي الجملة الزمنية قبل الجملة الرئيسية أو بعدها: As soon as I arrive, I will call you. = I will call you as soon as I arrive. ولا نستخدم will بعد هذه الأدوات إطلاقاً، حتى لو كان المعنى مستقبلاً: Before you leave, turn off the lights (وليس Before you will leave).',
              'الفرق بين if و when: نستخدم when لحدث نتوقع حدوثه بالتأكيد في المستقبل (When I get home, I will call you)، أما if فلحدث محتمل قد يحدث وقد لا يحدث (If I get home early, I will call you). ونستخدم المضارع البسيط بعد كلتيهما.'
            ]),
            S('قصة قصيرة: بمجرد أن أصل', [
              'Next Friday, I am flying to Istanbul for a conference. As soon as I arrive at the airport, I will send you a message. I will take a taxi to the hotel, and when I finish checking in, I will call my parents. Before I leave the hotel, I will check that I have my passport and my papers. After the conference ends, I will stay for two extra days to visit the old city. I won\'t buy anything until I compare the prices in a few shops.',
              'يوم الجمعة القادم، سأسافر بالطائرة إلى إسطنبول لحضور مؤتمر. بمجرد أن أصل إلى المطار، سأرسل لك رسالة. سأستقل سيارة أجرة إلى الفندق، وعندما أنهي إجراءات الوصول، سأهاتف والديّ. وقبل أن أغادر الفندق، سأتأكد من أنني أحمل جواز سفري وأوراقي. وبعد أن ينتهي المؤتمر، سأبقى يومين إضافيين لزيارة المدينة القديمة. ولن أشتري أي شيء حتى أقارن الأسعار في عدة متاجر.',
              'لاحظ: بعد as soon as و when و before و after و until يأتي المضارع البسيط (arrive, finish, leave, ends, compare)، وتأتي will في الجملة الرئيسية فقط.'
            ])
          ],
          examples: [
            E('I will call you as soon as I arrive.', 'سأهاتفك بمجرد أن أصل.', 'as soon as + مضارع بسيط'),
            E('We will wait until the bus comes.', 'سننتظر حتى تأتي الحافلة.', 'until + مضارع بسيط'),
            E('Before you leave, turn off the lights.', 'قبل أن تغادر، أطفئ الأنوار.', 'جملة زمنية + جملة رئيسية أمر'),
            E('When I finish my homework, I will go out with my friends.', 'عندما أنهي واجبي، سأخرج مع أصدقائي.', 'when لحدث متوقع بالتأكيد'),
            E('If I have time, I will visit you.', 'إذا كان لدي وقت، فسأزورك.', 'if لاحتمال غير مؤكد')
          ],
          pron: [
            P('until', '/ənˈtɪl/', 'أَن-تِل', 'النبر على المقطع الثاني، والـ l الأخيرة خفيفة'),
            P('arrive', '/əˈraɪv/', 'أَرايڤ', 'النبر على المقطع الثاني، وآخره /v/ مجهور'),
            P('leave', '/liːv/', 'ليڤ', 'حركة طويلة /iː/ وآخره /v/، لا تُنطق «ليف»'),
            P('borrow', '/ˈbɑːroʊ/', 'بار-و', 'النبر على المقطع الأول، ولا تُخلط مع lend بمعنى يُقرض'),
            P('return', '/rɪˈtɜːrn/', 'رِ-تَرن', 'النبر على المقطع الثاني')
          ],
          vocab: [
            V('until', 'حتى', 'أداة ربط / حرف جر', '/ənˈtɪl/', 'Wait here until I come back.', 'انتظر هنا حتى أعود.'),
            V('arrive', 'يصل', 'فعل', '/əˈraɪv/', 'We arrived at the hotel late at night.', 'وصلنا إلى الفندق في وقت متأخر من الليل.'),
            V('leave', 'يغادر / يترك', 'فعل', '/liːv/', 'The train leaves at seven in the morning.', 'يغادر القطار في السابعة صباحاً.'),
            V('turn off', 'يطفئ', 'فعل مركّب', '/ˌtɜːrn ˈɔːf/', 'Please turn off the lights before you go to bed.', 'من فضلك أطفئ الأنوار قبل أن تذهب إلى النوم.'),
            V('finish', 'ينهي / يكمل', 'فعل', '/ˈfɪnɪʃ/', 'I will help you when I finish my work.', 'سأساعدك عندما أنهي عملي.'),
            V('result', 'نتيجة', 'اسم', '/rɪˈzʌlt/', 'The exam results will come out next week.', 'ستظهر نتائج الامتحان الأسبوع القادم.'),
            V('borrow', 'يستعير', 'فعل', '/ˈbɑːroʊ/', 'Can I borrow your dictionary for an hour?', 'هل يمكنني استعارة قاموسك لمدة ساعة؟'),
            V('return', 'يعيد / يعود', 'فعل', '/rɪˈtɜːrn/', 'I will return the book to the library tomorrow.', 'سأعيد الكتاب إلى المكتبة غداً.')
          ],
          grammar: [
            G('الجمل الزمنية المستقبلية: will في الجملة الرئيسية فقط', 'Future Time Clauses', [
              'أدوات الزمن التي تربط المستقبل بالمضارع: when (عندما)، as soon as (بمجرد أن)، until (حتى)، before (قبل أن)، after (بعد أن)، while (بينما). التركيب: جملة زمنية بالمضارع البسيط + جملة رئيسية بـ will: After I finish my homework, I will watch a film.',
              'لا نستخدم will بعد أدوات الزمن: When I see him, I will tell him (وليس When I will see him). وإذا كانت الجملة الرئيسية أمراً أو طلباً أو فيها can، تبقى كما هي: Turn off the lights before you leave. / You can go home as soon as you finish.',
              'الفرق بين if و when مهم: when تفترض أن الحدث سيحدث: When I arrive, I will call you (سأصل بالتأكيد). أما if فتفترض احتمالاً: If I arrive early, I will call you (قد أصل مبكراً وقد لا أصل). وفي الحالتين: مضارع بسيط بعد الأداة، و will في الجملة الرئيسية.'
            ], [
              E('As soon as she finishes her work, she will go home.', 'بمجرد أن تنهي عملها، ستذهب إلى المنزل.', 'as soon as + مضارع بسيط'),
              E('I will lend you the book after I read it.', 'سأعيرك الكتاب بعد أن أقرأه.', 'after + مضارع بسيط'),
              E('When you arrive, call me immediately.', 'عندما تصل، هاتفني فوراً.', 'جملة رئيسية أمر')
            ])
          ],
          mistakes: [
            M('I will call you as soon as I will arrive.', 'I will call you as soon as I arrive.', 'لا نستخدم will بعد as soon as؛ نستخدم المضارع البسيط: I arrive.'),
            M('We will wait until the bus will come.', 'We will wait until the bus comes.', 'بعد until نستخدم المضارع البسيط لا will: until the bus comes.'),
            M('Before you will leave, turn off the lights.', 'Before you leave, turn off the lights.', 'بعد before نستخدم المضارع البسيط لا will: before you leave.')
          ],
          dialogues: [
            DLG('خطة الدراسة والرحلة', 'طالبان ينسّقان خطة للمذاكرة ثم الرحلة المدرسية في نهاية الأسبوع.', [
              ['خالد', 'When should we start studying for the science exam?', 'متى يجب أن نبدأ الدراسة لامتحان العلوم؟'],
              ['فهد', 'As soon as we finish our homework tonight, we will meet at the library.', 'بمجرد أن ننهي واجبنا الليلة، سنلتقي في المكتبة.'],
              ['خالد', "Good. We won't leave the library until we finish the first three chapters.", 'جيد. لن نغادر المكتبة حتى ننهي الفصول الثلاثة الأولى.'],
              ['فهد', 'What about the school trip on Friday? Will you come with us?', 'وماذا عن الرحلة المدرسية يوم الجمعة؟ هل ستأتي معنا؟'],
              ['خالد', 'I will come if I finish my revision on Thursday. Before we go, I will borrow a camera from my cousin.', 'سآتي إذا أنهيت مراجعتي يوم الخميس. وقبل أن نذهب، سأستعير كاميرا من ابن عمي.'],
              ['فهد', 'Great! I will take some snacks, and I will return the library books after the trip.', 'رائع! سآخذ بعض الوجبات الخفيفة، وسأعيد كتب المكتبة بعد الرحلة.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'اختر الصيغة الصحيحة: I will call you as soon as I ____ at the hotel.', ['will arrive', 'arrive', 'arrived', 'am arriving'], 1, 'بعد as soon as في الجمل الزمنية المستقبلية نستخدم المضارع البسيط: I arrive، و will تبقى في الجملة الرئيسية.'),
            X.mcq('vocabulary', 'ما معنى «borrow» في الجملة: Can I borrow your pen؟', ['أُعير (أعطي غيري)', 'أستعير (آخذ من غيري)', 'أشتري', 'أفقد'], 1, 'borrow = يستعير (يأخذ شيئاً ويعيده لاحقاً)، أما lend فتعني يُعير.'),
            X.fill('grammar', 'أكمل الجملة بالكلمة الصحيحة (until أو when):', 'We will wait here ____ the bus comes.', 'until', 'المعنى: سننتظر إلى أن تأتي الحافلة، أي حتى وقت مجيئها، فنستخدم until.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['Before', 'you', 'leave,', 'turn', 'off', 'the', 'lights.'], 'الترتيب: جملة زمنية بـ Before + مضارع بسيط (you leave) + جملة رئيسية أمر (turn off the lights).'),
            X.translate('ترجم إلى الإنجليزية: «سأهاتفك بمجرد أن أصل إلى المطار.»', 'I will call you as soon as I arrive at the airport.', 'as soon as + مضارع بسيط (I arrive)، و will في الجملة الرئيسية (I will call).', ['As soon as I arrive at the airport, I will call you.', "I'll call you as soon as I arrive at the airport.", "As soon as I arrive at the airport, I'll call you."]),
            X.listen('استمع وحدد متى سيتصل المتحدث:', 'I will call you as soon as I arrive at the hotel.', ['قبل أن يسافر', 'بمجرد أن يصل إلى الفندق', 'بعد أن يغادر الفندق', 'عندما يعود إلى المنزل'], 1, 'as soon as = بمجرد أن، و arrive at the hotel = يصل إلى الفندق.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'We will wait until the bus will come.', 'We will wait until the bus comes.', 'بعد until نستخدم المضارع البسيط لا will: until the bus comes.'),
            X.writing('اكتب جملتين إلى ثلاث جمل عن خطة ليومك غداً باستخدام when أو as soon as و before، مع will في الجملة الرئيسية.', 12, ['will', 'as', 'before'], 'As soon as I wake up tomorrow, I will check my messages. I will finish my homework before I go out with my friends.', 'استخدمنا as soon as و before مع المضارع البسيط، و will في الجملة الرئيسية فقط.'),
            X.speaking('اقرأ الجملتين التاليتين بصوت واضح مع إبراز النبر في الكلمات المهمة:', 'I will call you as soon as I arrive. Before you leave, turn off the lights.', 'انطق as soon as بسرعة كوحدة واحدة، وأبرز النبر في call و arrive و leave و turn off.')
          ],
          homework: 'اكتب فقرة قصيرة (4–5 أسطر) عن رحلة قادمة: متى ستغادر؟ وماذا ستفعل بمجرد أن تصل؟ وماذا ستفعل قبل أن تعود؟ استخدم when و as soon as و before على الأقل.'
        })
      ]
    },

    /* ================= b1-t4: العمل والدراسة والتعبير عن الرأي ================= */
    {
      id: 'b1-t4', slug: 'work-study-opinions', icon: 'briefcase', color: '#A855F7',
      ar: 'العمل والدراسة والتعبير عن الرأي', en: 'Work, Study & Expressing Opinions',
      desc: 'مفردات الوظائف والدراسة، والتعبير عن الرأي بأدب، وكتابة بريد إلكتروني رسمي قصير.',
      lessons: [
        L('العمل والدراسة: وظائف ومهارات', 'Jobs, Studies & Skills', {
          objectives: [
            'استخدام مفردات الوظائف والتوظيف: apply for, interview, degree, skill, experience, salary, manager, colleague.',
            'التعبير عن المهنة بـ work as و apply for والتحدث عن المؤهلات بـ be good at و be responsible for.',
            'الحديث عن الخبرة والدراسة باستخدام المضارع التام (I have worked... for...).',
            'إجراء محادثة مقابلة عمل قصيرة والإجابة عن أسئلة شائعة مثل Tell me about yourself.'
          ],
          sections: [
            S('مفردات العمل والدراسة: كيف تتحدث عن وظيفتك؟', [
              'للتحدث عن المهنة نستخدم work as + اسم الوظيفة (She works as an engineer) أو work for + اسم الشركة (I work for a small company). وللتقديم على وظيفة نقول apply for a job، وبعدها تُدعى إلى interview (مقابلة عمل) يطرح فيها الـ manager (المدير) أسئلة على المرشحين.',
              'المؤهلات والمهارات: degree شهادة جامعية، skill مهارة، experience خبرة (وهي غير معدودة: three years of experience)، و salary الراتب. ونقول be good at + اسم أو فعل + ing للحديث عن المهارات (She is good at solving problems)، و be responsible for + اسم أو فعل + ing للمسؤوليات (He is responsible for the sales team).',
              'عند الحديث عن الخبرة الحالية نستخدم المضارع التام مع for أو since: I have worked as an accountant for three years. / I have been with this company since 2022. ويُستخدم أيضاً مع How long...? في المقابلات: How long have you been working in this field?'
            ]),
            S('قصة قصيرة: أول مقابلة عمل لي', [
              'Last month, I applied for a job as a software developer at a modern company in the city. Before the interview, I prepared my degree certificate and a list of my skills. The manager asked me, "How long have you been programming?" I told him that I had been writing small apps for two years, and that I was good at working in a team. He smiled and said, "Your experience is exactly what we need." Two days later, I received a call offering me the job, and I was really happy.',
              'في الشهر الماضي، تقدّمت بطلب لوظيفة مطوّر برمجيات في شركة عصرية في المدينة. قبل المقابلة، جهّزت شهادة تخرجي وقائمة بمهاراتي. سألني المدير: «منذ متى وأنت تبرمج؟» فأخبرته أنني أكتب تطبيقات صغيرة منذ عامين، وأنني أجيد العمل ضمن فريق. ابتسم وقال: «خبرتك هي بالضبط ما نحتاجه». وبعد يومين، تلقيت اتصالاً يعرض عليّ الوظيفة، وكنت سعيداً حقاً.',
              'لاحظ: applied for تعني تقدّم بطلب للحصول على وظيفة، و work as تعني عمل بوظيفة، و be good at + اسم أو فعل + ing للمهارة، و experience خبرة غير معدودة.'
            ])
          ],
          examples: [
            E('She works as a project manager at a big company.', 'تعمل مديرة مشاريع في شركة كبيرة.', 'work as + اسم الوظيفة'),
            E('I am applying for a new job in Dubai.', 'أتقدّم لوظيفة جديدة في دبي.', 'apply for + وظيفة'),
            E('He has five years of experience in marketing.', 'لديه خمس سنوات من الخبرة في التسويق.', 'experience غير معدودة'),
            E('My colleague is responsible for training new staff.', 'زميلي مسؤول عن تدريب الموظفين الجدد.', 'responsible for + اسم / فعل + ing'),
            E('The salary is good, but the job is very stressful.', 'الراتب جيد، لكن الوظيفة مرهقة جداً.', 'salary = الراتب')
          ],
          pron: [
            P('apply', '/əˈplaɪ/', 'أَپْلاي', 'النبر على المقطع الثاني، وآخره /aɪ/'),
            P('interview', '/ˈɪntərvjuː/', 'إن-تَر-ڤيو', 'النبر على المقطع الأول'),
            P('degree', '/dɪˈɡriː/', 'دِ-گري', 'النبر على المقطع الثاني، والحركة الأخيرة طويلة /iː/'),
            P('salary', '/ˈsæləri/', 'سا-لَري', 'النبر على المقطع الأول، والـ a الأولى /æ/'),
            P('colleague', '/ˈkɑːliːɡ/', 'كا-ليگ', 'الحرفان ue صامتان، وتُنطق «كاليج» لا «كوليج»'),
            P('experience', '/ɪkˈspɪriəns/', 'إك-سپير-يِنس', 'النبر على المقطع الثاني')
          ],
          vocab: [
            V('apply', 'يتقدّم بطلب', 'فعل', '/əˈplaɪ/', 'I applied for a job at a bank last week.', 'تقدّمت بطلب وظيفة في بنك الأسبوع الماضي.'),
            V('interview', 'مقابلة عمل', 'اسم', '/ˈɪntərvjuː/', 'She has a job interview tomorrow morning.', 'لديها مقابلة عمل غداً صباحاً.'),
            V('degree', 'شهادة جامعية', 'اسم', '/dɪˈɡriː/', 'He has a degree in computer science.', 'يحمل شهادة في علوم الحاسوب.'),
            V('skill', 'مهارة', 'اسم', '/skɪl/', 'Communication is an important skill at work.', 'التواصل مهارة مهمة في العمل.'),
            V('experience', 'خبرة', 'اسم', '/ɪkˈspɪriəns/', 'She has a lot of experience in teaching.', 'لديها خبرة كبيرة في التدريس.'),
            V('salary', 'راتب', 'اسم', '/ˈsæləri/', 'The salary is better than the one in my old job.', 'الراتب أفضل من راتبي في وظيفتي القديمة.'),
            V('manager', 'مدير', 'اسم', '/ˈmænɪdʒər/', 'Our manager is fair and helpful.', 'مديرنا عادل ومتعاون.'),
            V('colleague', 'زميل عمل', 'اسم', '/ˈkɑːliːɡ/', 'I get along well with my colleagues.', 'أتفق جيداً مع زملائي في العمل.')
          ],
          grammar: [
            G('work as / apply for / be good at / be responsible for', 'Talking About Jobs & Qualifications', [
              'للتحدث عن المهنة: work as + اسم وظيفة (She works as a nurse)، و work for + شركة أو شخص (He works for an international company)، و work in + مجال أو مكان (I work in education). وللتقديم على وظيفة: apply for a job / a position / a scholarship.',
              'للمهارات نستخدم be good at + اسم أو فعل + ing: She is good at languages / at solving problems. وللمسؤوليات: be responsible for + اسم أو فعل + ing: He is responsible for managing the team. وللخبرة: have experience in + مجال، أو have + مدة + of experience.',
              'عند الحديث عن وظيفة بدأت في الماضي وما زالت مستمرة نستخدم المضارع التام: I have worked as a designer for four years. / She has been with the company since 2021. وللسؤال: How long have you worked there? — For four years.'
            ], [
              E('She works as a teacher at a public school.', 'تعمل معلمة في مدرسة حكومية.', 'work as + وظيفة'),
              E('He is good at explaining difficult ideas.', 'هو بارع في شرح الأفكار الصعبة.', 'be good at + فعل + ing'),
              E('I have worked here for three years.', 'أعمل هنا منذ ثلاث سنوات.', 'المضارع التام للتعبير عن الخبرة الحالية')
            ])
          ],
          mistakes: [
            M('I work like a teacher.', 'I work as a teacher.', 'work as تعني «أعمل بوظيفة»، أما work like فتعني «أعمل بطريقة تشبه».'),
            M('I have three years experience.', 'I have three years of experience.', 'نستخدم of بين المدة وكلمة experience: three years of experience.'),
            M('I am good in English.', 'I am good at English.', 'الصفة good تتبعها at للدلالة على المهارة: good at English / good at drawing.')
          ],
          dialogues: [
            DLG('مقابلة عمل', 'سارة تتقدّم لوظيفة مسوّقة في شركة صغيرة، ومدير التوظيف يسألها عن مؤهلاتها وخبرتها.', [
              ['المدير', 'Good morning, Sara. Please have a seat. Why are you interested in this job?', 'صباح الخير يا سارة. تفضّلي بالجلوس. لماذا تهتمين بهذه الوظيفة؟'],
              ['سارة', 'Good morning. I have a degree in marketing, and I am good at working with people.', 'صباح الخير. أحمل شهادة في التسويق، وأنا بارعة في العمل مع الناس.'],
              ['المدير', 'I see. How long have you been working in marketing?', 'فهمت. منذ متى وأنت تعملين في مجال التسويق؟'],
              ['سارة', 'I have worked as a marketing assistant for two years, and I have also managed social media accounts.', 'عملت مساعدة تسويق لمدة عامين، وأدرت أيضاً حسابات التواصل الاجتماعي.'],
              ['المدير', 'That sounds great. What would you say is your strongest skill?', 'يبدو هذا رائعاً. ما أقوى مهارة لديك في رأيك؟'],
              ['سارة', 'I am good at planning and organizing campaigns, and I always meet my deadlines.', 'أنا بارعة في التخطيط وتنظيم الحملات، وألتزم دائماً بالمواعيد النهائية.']
            ])
          ],
          exercises: [
            X.mcq('grammar', "اختر الكلمة الصحيحة: My sister works ____ a nurse at a children's hospital.", ['like', 'as', 'for', 'at'], 1, 'work as + اسم الوظيفة يعني «تعمل بوظيفة»، و nurse وظيفة لا شركة فنستخدم as.'),
            X.mcq('vocabulary', 'ما معنى كلمة «colleague»؟', ['مدير الشركة', 'زميل عمل', 'عميل', 'متدرّب'], 1, 'colleague = زميل عمل، أي شخص يعمل معك في المكان نفسه.'),
            X.fill('grammar', 'أكمل الجملة بحرف الجر الصحيح:', 'She is very good ____ solving difficult problems.', 'at', 'الصفة good تتبعها at مع المهارات: good at + اسم أو فعل + ing.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['I', 'have', 'worked', 'as', 'an', 'engineer', 'for', 'five', 'years.'], 'الترتيب: الفاعل + have + التصريف الثالث (worked) + as + الوظيفة + for + المدة.'),
            X.translate('ترجم إلى الإنجليزية: «لديّ ثلاث سنوات من الخبرة في التدريس.»', 'I have three years of experience in teaching.', 'نستخدم of بين المدة وكلمة experience، و in قبل المجال.', ["I have three years' experience in teaching.", 'I have 3 years of experience in teaching.']),
            X.listen('استمع وحدد ما تتحدث عنه الجملة:', 'I have three years of experience in marketing.', ['راتب المتحدث', 'خبرة المتحدث في مجال التسويق', 'شهادة المتحدث الجامعية', 'اسم شركة المتحدث'], 1, 'three years of experience = ثلاث سنوات من الخبرة، و in marketing تحدد المجال.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'I work like a teacher at a primary school.', 'I work as a teacher at a primary school.', 'للتحدث عن المهنة نستخدم work as + اسم الوظيفة، أما like فتعني «مثل».'),
            X.writing('اكتب جملتين إلى ثلاث جمل عن وظيفة تحلم بها أو عن عملك أو دراستك الحالية: اذكر المؤهل أو المهارة والخبرة.', 12, ['as', 'good', 'experience'], 'I want to work as a software engineer in a modern company. I am good at solving problems, and I have two years of experience in programming.', 'استخدمنا work as + الوظيفة، و be good at + فعل + ing للمهارة، و experience مع المدة.'),
            X.speaking('اقرأ الجملة التالية بصوت واضح مع التركيز على النبر في الكلمات المهمة:', 'She works as a manager, and she is responsible for a large team.', 'أبرز النبر في manager و responsible و large، وانطق as بصوت خفيف.')
          ],
          homework: 'اكتب فقرة قصيرة (4–5 أسطر) عن وظيفة تحلم بها: ما اسمها؟ وما المؤهلات والمهارات المطلوبة لها؟ ولماذا تجدها مناسبة لك؟ استخدم work as و be good at و be responsible for.'
        }),

        L('التعبير عن الرأي وكتابة بريد إلكتروني', 'Giving Opinions & Writing Emails', {
          objectives: [
            'التعبير عن الرأي بعبارات متنوعة: In my opinion / I think / I believe / From my point of view.',
            'الموافقة والمخالفة بأدب: I agree with you to some extent / I see your point, but...',
            'التمييز بين البريد الرسمي وغير الرسمي واختيار التحية والختام المناسبين.',
            'كتابة بريد إلكتروني رسمي قصير بهيكل واضح: تحية، سبب الكتابة، طلب مهذب، ختام.'
          ],
          sections: [
            S('من الرأي إلى البريد: أدوات التواصل الراقي', [
              'للتعبير عن الرأي نستخدم عبارات متنوعة تتجنّب التكرار: In my opinion, ... / In my view, ... / From my point of view, ... / I think (that) ... / I believe (that) ... / It seems to me that ... . ولا نجمع بين أكثر من عبارة في الجملة نفسها: نقول In my opinion, online learning is useful، ولا نقول In my opinion, I think... لأنها تكرار.',
              'للموافقة: I agree with you / I couldn\'t agree more / That\'s a good point. وللمخالفة بأدب: I\'m afraid I disagree / I see your point, but... / I agree to some extent, however... . ونقول agree with + شخص (I agree with Sara)، و agree on + موضوع أو قرار (We agreed on the plan)، و agree to + اقتراح أو طلب (She agreed to help us).',
              'البريد الإلكتروني الرسمي يبدأ بتحية مثل Dear Mr. Hassan / Dear Dr. Smith / Dear Sir or Madam، ثم سبب الكتابة: I am writing to ask about... / I am writing regarding... . ويُستخدم الطلب المهذب Could you please...? / I would be grateful if you could... . وينتهي بـ I look forward to hearing from you ثم Best regards / Kind regards / Yours sincerely (مع الاسم الكامل في التحية الشخصية). أما البريد غير الرسمي فنبدأه بـ Hi Sara! وننهيه بـ See you soon / Take care / Love. ويحافظ الشكل الرسمي على الجمل الكاملة، ويبتعد عن الاختصارات والتعبيرات العامية.'
            ]),
            S('قصة قصيرة: بريد إلى أستاذة الجامعة', [
              'Lina needs to submit her final project, but she is still waiting for some data. She writes an email to her professor: "Dear Dr. Smith, I am writing regarding the final project deadline. I am afraid I need two more days because one of the data sources is not available yet. Could you please let me know whether that is possible? I look forward to hearing from you. Best regards, Lina" Her professor replies the same day: "Dear Lina, I see your point. You can submit the project on Friday instead. Please send me a short update by Wednesday."',
              'لينا بحاجة إلى تسليم مشروعها النهائي، لكنها ما زالت تنتظر بعض البيانات. تكتب بريداً إلى أستاذتها: «عزيزتي د. سميث، أكتب بخصوص موعد تسليم المشروع النهائي. أخشى أنني أحتاج يومين إضافيين لأن أحد مصادر البيانات غير متاح بعد. هل يمكنك أن تخبريني إن كان ذلك ممكناً؟ أتطلع إلى ردك. مع أطيب التحيات، لينا». فترد الأستاذة في اليوم نفسه: «عزيزتي لينا، أفهم وجهة نظرك. يمكنك تسليم المشروع يوم الجمعة بدلاً من ذلك. أرسلي لي تحديثاً قصيراً بحلول الأربعاء.»',
              'لاحظ: البريد الرسمي استخدم Dear + اللقب، و I am writing regarding، والطلب المهذب Could you please، والختام Best regards، بينما جاء ردّ الأستاذة ودوداً أكثر مع I see your point.'
            ])
          ],
          examples: [
            E('In my opinion, learning a new language takes time and patience.', 'في رأيي، تعلّم لغة جديدة يحتاج وقتاً وصبراً.', 'عبارة رأي + جملة كاملة'),
            E('I agree with you on this point.', 'أوافقك الرأي في هذه النقطة.', 'agree with + شخص / نقطة'),
            E('I see your point, but the price is still too high.', 'أفهم وجهة نظرك، لكن السعر ما زال مرتفعاً جداً.', 'مخالفة مهذبة'),
            E('I am writing to ask about the course schedule.', 'أكتب لأستفسر عن جدول الدورة.', 'بداية بريد رسمي'),
            E('Could you please send me the details by email?', 'هل يمكنك إرسال التفاصيل بالبريد الإلكتروني من فضلك؟', 'طلب مهذب')
          ],
          pron: [
            P('opinion', '/əˈpɪnjən/', 'أَ-پين-يِن', 'النبر على المقطع الثاني، والـ o الأولى مختلَسة'),
            P('agree', '/əˈɡriː/', 'أَ-گري', 'النبر على المقطع الثاني، وآخره حركة طويلة /iː/'),
            P('disagree', '/ˌdɪsəˈɡriː/', 'دِس-أَ-گري', 'النبر الأساسي على المقطع الأخير'),
            P('available', '/əˈveɪləbəl/', 'أَ-ڤي-لَ-بِل', 'أربعة مقاطع، والنبر على الثاني'),
            P('regards', '/rɪˈɡɑːrdz/', 'رِ-گاردز', 'تُستخدم في ختام البريد: Best regards')
          ],
          vocab: [
            V('opinion', 'رأي', 'اسم', '/əˈpɪnjən/', 'In my opinion, this plan is realistic.', 'في رأيي، هذه الخطة واقعية.'),
            V('agree', 'يوافق', 'فعل', '/əˈɡriː/', 'I agree with you that practice is essential.', 'أوافقك على أن التمرين ضروري.'),
            V('disagree', 'يخالف الرأي', 'فعل', '/ˌdɪsəˈɡriː/', 'I am afraid I disagree with this decision.', 'أخشى أنني أخالف هذا القرار.'),
            V('point', 'نقطة / وجهة نظر', 'اسم', '/pɔɪnt/', 'You made a very good point in the meeting.', 'قدّمت نقطة ممتازة في الاجتماع.'),
            V('detail', 'تفصيل', 'اسم', '/ˈdiːteɪl/', 'Please send me the details of the offer.', 'أرسل لي تفاصيل العرض من فضلك.'),
            V('deadline', 'موعد نهائي', 'اسم', '/ˈdedlaɪn/', 'The deadline for the project is Friday.', 'الموعد النهائي للمشروع هو الجمعة.'),
            V('available', 'متاح', 'صفة', '/əˈveɪləbəl/', 'The manager is not available right now.', 'المدير غير متاح الآن.'),
            V('regards', 'تحيات', 'اسم', '/rɪˈɡɑːrdz/', 'Best regards, Ahmed.', 'مع أطيب التحيات، أحمد.')
          ],
          grammar: [
            G('التعبير عن الرأي وهيكل البريد الرسمي', 'Opinion Phrases & Formal Email Structure', [
              'عبارات الرأي: In my opinion, ... / I think (that) ... / I believe (that) ... / From my point of view, ... / It seems to me that ... . وللموافقة: I agree with you / That\'s exactly how I feel. وللمخالفة المهذبة: I see your point, but... / I\'m afraid I don\'t agree / I agree to some extent, however...',
              'البريد الرسمي: التحية (Dear Mr. / Ms. / Dr. + الاسم الأخير، أو Dear Sir or Madam إن لم تعرف الاسم) ← سبب الكتابة (I am writing to ask about ... / I am writing regarding ...) ← التفاصيل ← الطلب المهذب (Could you please ...? / I would be grateful if you could ...) ← الختام (I look forward to hearing from you.) ← التحية الختامية (Best regards / Kind regards / Yours sincerely) ← الاسم.',
              'البريد غير الرسمي: Hi + الاسم الأول! ... Thanks a lot! ... See you soon / Take care / Love. والفرق الأساسي أن الرسمي يستخدم جملاً كاملة بلا اختصارات ولا عامية، ويعبّر عن الطلب بأسلوب مهذب غير آمر: Could you please send the file؟ بدلاً من Send the file.'
            ], [
              E('In my opinion, the team needs more time.', 'في رأيي، يحتاج الفريق مزيداً من الوقت.', 'رأي واضح ومباشر'),
              E('I would be grateful if you could confirm the date.', 'سأكون ممتناً لو أمكنك تأكيد الموعد.', 'طلب رسمي مهذب جداً'),
              E('I look forward to hearing from you.', 'أتطلع إلى سماع ردك.', 'ختام بريد رسمي قياسي')
            ])
          ],
          mistakes: [
            M('I am agree with you.', 'I agree with you.', 'agree فعل أصلاً، فلا نضع قبله am (لا نقول I am agree).'),
            M('In my opinion, I think this is the best choice.', 'In my opinion, this is the best choice.', 'In my opinion و I think تؤديان المعنى نفسه، فلا نجمعهما في الجملة الواحدة.'),
            M('I wait your answer.', 'I look forward to your answer.', 'لا نقول wait your answer؛ الصيغة المهنية: I look forward to your answer / hearing from you.')
          ],
          dialogues: [
            DLG('نقاش صفّي حول التعلّم عبر الإنترنت', 'ثلاثة طلاب يناقشون مع معلمهم مزايا التعلّم عبر الإنترنت وعيوبه.', [
              ['المعلم', 'So, what do you think about online learning?', 'إذن، ما رأيكم في التعلّم عبر الإنترنت؟'],
              ['سارة', 'In my opinion, it is very useful because we can study from anywhere.', 'في رأيي، إنه مفيد جداً لأننا نستطيع الدراسة من أي مكان.'],
              ['خالد', 'I agree to some extent, but I think we need more discipline without a classroom.', 'أوافق إلى حدٍ ما، لكني أظن أننا نحتاج انضباطاً أكبر دون صف دراسي.'],
              ['سارة', 'I see your point, but the recorded lessons help us review anytime.', 'أفهم وجهة نظرك، لكن الدروس المسجلة تساعدنا في المراجعة في أي وقت.'],
              ['المعلم', 'Both points are important. What would make online learning better for you?', 'كلا النقطتين مهمتان. ما الذي سيجعل التعلّم عبر الإنترنت أفضل لكم؟'],
              ['خالد', 'I believe short weekly live meetings would keep us motivated.', 'أعتقد أن اجتماعات مباشرة قصيرة أسبوعياً ستحافظ على حماسنا.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'اختر الصيغة الصحيحة: ____ my opinion, online learning is very useful.', ['In', 'On', 'At', 'For'], 0, 'نقول In my opinion دائماً بحرف الجر in.'),
            X.mcq('vocabulary', 'ما معنى «I see your point» في نقاش؟', ['أرى وجهة نظرك / أفهم ما تقصده', 'أرى هاتفك', 'لا أوافقك إطلاقاً', 'سأغادر الآن'], 0, 'العبارة تعني أنك فهمت حجة المتحدث، ويجوز بعدها المخالفة: I see your point, but...'),
            X.fill('grammar', 'أكمل الجملة بحرف الجر الصحيح:', 'I totally agree ____ you on this point.', 'with', 'نقول agree with + شخص، و agree on + موضوع أو قرار.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['In', 'my', 'opinion,', 'this', 'course', 'is', 'very', 'useful.'], 'تبدأ عبارة الرأي بـ In، ثم my opinion، ثم الفاعل والفعل والصفة.'),
            X.translate('ترجم إلى الإنجليزية: «في رأيي، يجب أن نبدأ الاجتماع صباحاً.»', 'In my opinion, we should start the meeting in the morning.', 'نستخدم In my opinion للتعبير عن الرأي، و should + المصدر للاقتراح.', ['From my point of view, we should start the meeting in the morning.', 'I think we should start the meeting in the morning.', 'In my view, we should start the meeting in the morning.']),
            X.listen('استمع وحدد الغرض من الجملة:', 'Could you please send me the report by Friday?', ['طلب إرسال التقرير قبل الجمعة', 'سؤال عن سعر التقرير', 'شكوى من تأخير التقرير', 'عرض كتابة التقرير بدلاً منه'], 0, 'Could you please...? طلب مهذب، و by Friday تعني قبل يوم الجمعة أو فيه.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'I wait your answer.', 'I look forward to your answer.', 'لا نقول wait your answer؛ الصيغة المهنية الشائعة: I look forward to your answer / hearing from you.', ['I am waiting for your answer.', 'I look forward to hearing from you.']),
            X.writing('اكتب جملتين إلى ثلاث تعبّر فيها عن رأيك في التعلّم عبر الإنترنت، واذكر سبباً واحداً على الأقل.', 10, ['opinion', 'because', 'online'], 'In my opinion, online learning is very useful because it saves time and money. I also think it is more flexible than traditional classes. However, I believe that students need discipline to succeed.', 'استخدمنا In my opinion و I think و I believe لعرض الرأي، و because لذكر السبب، و However للتحول إلى الجانب الآخر.'),
            X.speaking('انطق الجملة بوضوح مع نبر طبيعي على الكلمات المهمة:', 'In my opinion, learning English every day is the key to success.', 'لا تتعجل في النطق؛ أبرز opinion و every day و key، وانطق th في the برفق.')
          ],
          homework: 'اكتب بريداً إلكترونياً رسمياً قصيراً (5–6 أسطر) إلى أستاذك تطلب فيه تمديد موعد تسليم واجب: استخدم Dear + اللقب، I am writing regarding، Could you please، I look forward to hearing from you، و Best regards.'
        })
      ]
    }
  ]
};
