'use strict';
/* المستوى B1 — المتوسط (Intermediate) — 7 مسارات × 5 دروس = 35 درساً */
const { S, E, V, P, G, M, DLG, L, X } = require('../helpers');

module.exports = {
  code: 'B1', ar: 'مستوى الطلاقة', en: 'Intermediate', color: '#7C3AED', order: 4,
  desc: 'الطلاقة اللغوية: المضارع التام المتقدم والماضي التام، و used to مقابل would، والمستقبل في الماضي، والشرط الثاني، والمبني للمجهول، والكلام المنقول، والجمل الموصولة وأفعال الاستنتاج والقدرة — مع قصص الفيديو وتمارين عملية.',
  tracks: [
    /* ================= b1-t1: الدورة الأولى — القصص 1–5 ================= */
    {
      id: 'b1-t1', slug: 'b1-cycle-1-perfect-tenses-past-future', icon: 'clock', color: '#7C3AED',
      ar: 'الدورة الأولى: الأزمنة التامة والماضي والمستقبل في الماضي', en: 'Cycle 1: Perfect Tenses, Past Habits & Future in the Past',
      desc: 'القصص 1–5 من الفيديو: شهر بلا شمس، أفضل خيار سيئ، عام أخطأ فيه، خمس عشرة ساعة، قبل عشرة أعوام — مع المضارع التام المتقدم، والماضي التام، والماضي التام مقابل الماضي البسيط، و used to مقابل would، و future in the past.',
      lessons: [
        L('شهر بلا شمس: المضارع التام المتقدم', 'A Month Without the Sun: Present Perfect Continuous', {
          story: { n: 1, t: 191662, titleEn: 'A Month Without the Sun', titleAr: 'شهر بلا شمس', book: 'Why We Sleep', rule: 'Present Perfect Continuous' },
          objectives: [
            'تكوين المضارع التام المتقدم: have / has been + الفعل + ing.',
            'استخدام for و since و how long مع المضارع التام المتقدم للحديث عن مدة مستمرة حتى الآن.',
            'التمييز بين المضارع التام المتقدم (يركّز على المدة والنشاط) والمضارع التام البسيط (يركّز على النتيجة).',
            'وصف عادات ونشاطات بدأت في الماضي ولا تزال مستمرة حتى اللحظة.'
          ],
          sections: [
            S('المضارع التام المتقدم: منذ متى وأنت تفعل ذلك؟', [
              'نستخدم المضارع التام المتقدم (Present Perfect Continuous) للحديث عن نشاط بدأ في الماضي واستمر حتى اللحظة الحالية، مع التركيز على المدة أو الاستمرارية: They have been living in the dark laboratory for a month. = يعيشون في المختبر المظلم منذ شهر (ولا يزالون). / I have been waiting for two hours. = أنتظر منذ ساعتين.',
              'التكوين: have / has + been + الفعل + ing. مع I / you / we / they نستخدم have been، ومع he / she / it نستخدم has been: She has been studying sleep for twelve years. / We have been asking the wrong question.',
              'for + مدة (for a month، for two hours، for twelve years) و since + نقطة بداية (since 2010، since Monday، since morning) و How long...? للسؤال عن المدة: How long have you been working here? — I have been working here for ten years.',
              'النفي والسؤال: She has not been sleeping enough. / Have you been waiting long? — Yes, I have. / No, I have not. والفرق عن المضارع التام البسيط: He has written the report (النتيجة: التقرير جاهز) / He has been writing the report all morning (النشاط والمدة). ولا نستخدم المضارع التام المتقدم مع أفعال الحالة مثل know / like / be: (خطأ) I have been knowing him for years → I have known him for years.'
            ]),
            S('قصة قصيرة: شهر بلا شمس', [
              'For the last month, a small research team has been living inside a dark laboratory with no windows and no clocks. They have been sleeping, eating and working only when their bodies tell them to. Dr. Hana, who has been studying human sleep for twelve years, has been watching them carefully. \"How long have you been awake?\" she asks each volunteer every hour. One young man, Omar, has been sleeping ten hours a day, but he still feels tired. \"I have been lying in bed for hours without sleeping,\" he says. Another volunteer, Sara, has not been sleeping enough, but she has been writing the best notes of her life. Hana writes in her report: \"We have been asking the wrong question for years. Sleep is not a waste of time; it is when the brain has been cleaning itself.\" After thirty days, the team walks out into the sun. Omar has never felt so awake.',
              'طوال الشهر الماضي، كانت مجموعة بحثية صغيرة تعيش داخل مختبر مظلم بلا نوافذ ولا ساعات. كانوا ينامون ويأكلون ويعملون فقط عندما تخبرهم أجسادهم بذلك. كانت الدكتورة هناء، التي تدرس نوم الإنسان منذ اثني عشر عاماً، تراقبهم بتمعن. كانت تسأل كل متطوع كل ساعة: «منذ متى وأنت مستيقظ؟» أحد الشباب، واسمه عمر، كان ينام عشر ساعات يومياً، لكنه لا يزال يشعر بالتعب. يقول: «كنت أستلقي في السرير ساعات دون أن أنام». أما المتطوعة الأخرى، سارة، فلم تكن تنام بما يكفي، لكنها كانت تكتب أفضل ملاحظات حياتها. كتبت هناء في تقريرها: «لقد كنا نطرح السؤال الخطأ منذ سنوات. النوم ليس مضيعة للوقت؛ بل هو الوقت الذي ينظف فيه الدماغ نفسه». بعد ثلاثين يوماً، خرج الفريق إلى الشمس. لم يشعر عمر قط بمثل هذا اليقظة.',
              'لاحظ: has been living / has been studying / has been watching / have been asking / has been cleaning (have/has been + ing)، for the last month / for twelve years (for + مدة)، How long have you been awake? (سؤال عن المدة)، has not been sleeping (نفي)، has never felt (نتيجة — مضارع تام بسيط).'
            ])
          ],
          examples: [
            E('They have been living in the laboratory for a month.', 'يعيشون في المختبر منذ شهر.', 'have been + ing مع مدة مستمرة'),
            E('Dr. Hana has been studying sleep for twelve years.', 'تدرس الدكتورة هناء النوم منذ اثني عشر عاماً.', 'has been + ing مع for'),
            E('How long have you been awake?', 'منذ متى وأنت مستيقظ؟', 'سؤال عن المدة بـ How long'),
            E('I have been lying in bed for hours without sleeping.', 'كنت أستلقي في السرير ساعات دون أن أنام.', 'نشاط مستمر حتى الآن'),
            E('She has not been sleeping enough this month.', 'لم تكن تنام بما يكفي هذا الشهر.', 'نفي has not been + ing')
          ],
          pron: [
            P('laboratory', '/ˈlæbrətɔːri/', 'لاب-رَ-توري', 'النبر على الأول'),
            P('research', '/rɪˈsɜːrtʃ/', 'رِ-سيرتش', 'النبر على الثاني'),
            P('volunteer', '/ˌvɑːlənˈtɪr/', 'ڤا-لَن-تير', 'النبر على المقطع الأخير'),
            P('awake', '/əˈweɪk/', 'أَ-ويك', 'النبر على الثاني'),
            P('brain', '/breɪn/', 'برين', 'الحركة /eɪ/'),
            P('tired', '/ˈtaɪərd/', 'تاي-أرد', 'النبر على الأول')
          ],
          vocab: [
            V('research', 'بحث', 'اسم', '/rɪˈsɜːrtʃ/', 'A small research team has been living in the lab.', 'تعيش مجموعة بحثية صغيرة في المختبر.'),
            V('laboratory', 'مختبر', 'اسم', '/ˈlæbrətɔːri/', 'They have been living inside a dark laboratory.', 'كانوا يعيشون داخل مختبر مظلم.'),
            V('volunteer', 'متطوع', 'اسم', '/ˌvɑːlənˈtɪr/', 'Dr. Hana asks each volunteer every hour.', 'تسأل الدكتورة هناء كل متطوع كل ساعة.'),
            V('awake', 'مستيقظ', 'صفة', '/əˈweɪk/', 'How long have you been awake?', 'منذ متى وأنت مستيقظ؟'),
            V('tired', 'متعب', 'صفة', '/ˈtaɪərd/', 'Omar still feels tired every day.', 'لا يزال عمر يشعر بالتعب كل يوم.'),
            V('brain', 'دماغ', 'اسم', '/breɪn/', 'The brain has been cleaning itself during sleep.', 'كان الدماغ ينظف نفسه أثناء النوم.'),
            V('waste', 'مضيعة / إهدار', 'اسم', '/weɪst/', 'Sleep is not a waste of time.', 'النوم ليس مضيعة للوقت.'),
            V('report', 'تقرير', 'اسم', '/rɪˈpɔːrt/', 'Hana writes in her report about the experiment.', 'تكتب هناء في تقريرها عن التجربة.')
          ],
          grammar: [
            G('المضارع التام المتقدم', 'Present Perfect Continuous', [
              'التكوين: have / has + been + الفعل + ing: They have been living in the lab for a month. / She has been studying sleep for twelve years.',
              'الاستخدام: نشاط بدأ في الماضي واستمر حتى الآن مع التركيز على المدة: I have been waiting for two hours. for + مدة / since + نقطة بداية / How long...? للسؤال.',
              'الفرق عن المضارع التام البسيط: He has written the report (النتيجة جاهزة) / He has been writing the report all morning (النشاط والمدة). ولا نستخدمه مع أفعال الحالة: (خطأ) I have been knowing him → I have known him.'
            ], [
              E('I have been learning English for three years.', 'أتعلم الإنجليزية منذ ثلاث سنوات.', 'نشاط مستمر + for'),
              E('She has been working here since 2019.', 'تعمل هنا منذ عام 2019.', 'since + نقطة بداية')
            ])
          ],
          mistakes: [
            M('They have been live in the lab for a month.', 'They have been living in the lab for a month.', 'have been + الفعل + ing.'),
            M('She has been studying sleep since twelve years.', 'She has been studying sleep for twelve years.', 'for + مدة، since + نقطة بداية.'),
            M('How long you have been awake?', 'How long have you been awake?', 'في السؤال يتقدم have على الفاعل.'),
            M('I have been knowing him for years.', 'I have known him for years.', 'أفعال الحالة لا تأتي مع المضارع التام المتقدم.')
          ],
          dialogues: [
            DLG('الدكتورة هناء وعمر', 'في المختبر المظلم بعد أسبوع من التجربة.', [
              ['هناء', 'Omar, how long have you been awake today?', 'عمر، منذ متى وأنت مستيقظ اليوم؟'],
              ['عمر', 'I have been awake since five this morning. I have been lying in bed for hours, but I could not sleep.', 'أنا مستيقظ منذ الخامسة صباحاً. كنت أستلقي في السرير ساعات، لكنني لم أستطع النوم.'],
              ['هناء', 'And what have you been doing during the night?', 'وماذا كنت تفعل خلال الليل؟'],
              ['عمر', 'I have been thinking about my job and my family. My brain has not been resting at all.', 'كنت أفكر في عملي وعائلتي. لم يكن دماغي يستريح أبداً.'],
              ['هناء', 'You have been worrying too much. Tonight, no clocks and no phones — just sleep.', 'كنت تقلق أكثر من اللازم. الليلة، لا ساعات ولا هواتف — فقط النوم.'],
              ['عمر', 'I have been trying, Doctor. Maybe my body has been waiting for the sun.', 'كنت أحاول يا دكتورة. ربما كان جسدي ينتظر الشمس.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: They ____ in the dark laboratory for a month.', ['have been living', 'has been living', 'have lived since', 'are living for'], 0, 'have + been + الفعل + ing مع for + مدة.'),
            X.mcq('vocabulary', 'ما معنى «volunteer»؟', ['متطوع', 'باحث', 'طبيب', 'مريض'], 0, 'volunteer = شخص يتطوع في تجربة أو عمل.'),
            X.fill('grammar', 'أكمل بصيغة المضارع التام المتقدم للفعل (study):', 'Dr. Hana ____ human sleep for twelve years.', 'has been studying', 'has + been + studying مع she.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['How', 'long', 'have', 'you', 'been', 'awake?'], 'How long have you been...?'),
            X.translate('ترجم إلى الإنجليزية: «أنا أنتظر منذ ساعتين.»', 'I have been waiting for two hours.', 'have been + ing + for + مدة.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Dr. Hana has been studying sleep for twelve years, and for the last month she has been watching the volunteers in a dark laboratory.', ['تدرس الدكتورة هناء النوم منذ اثني عشر عاماً، وخلال الشهر الماضي كانت تراقب المتطوعين في مختبر مظلم', 'بدأت الدكتورة هناء دراسة النوم منذ شهر واحد فقط', 'المتطوعون يعيشون في المختبر منذ اثني عشر عاماً', 'الدكتورة هناء تنام اثنتي عشرة ساعة كل يوم'], 0, 'has been studying for twelve years = منذ اثني عشر عاماً، has been watching = كانت تراقب.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'She has been studying sleep since twelve years.', 'She has been studying sleep for twelve years.', 'for + مدة، و since + نقطة بداية.'),
            X.writing('اكتب ثلاث جمل عمّا تفعله أنت أو أفراد عائلتك منذ سنوات أو منذ ساعات مستخدماً المضارع التام المتقدم.', 14, ['have', 'been'], 'I have been learning English for three years. My father has been working at the same school since 2015. This morning I have been practicing my pronunciation for an hour.', 'have/has been + الفعل + ing مع for / since.'),
            X.speaking('انطق الجملة موضحاً المدة المستمرة:', 'I have been lying in bed for hours, but I could not sleep because my brain has not been resting at all.', 'أبرز been في الجملتين ولاحظ النفي has not been resting.')
          ],
          homework: 'اكتب خمس جمل عمّا كنت تفعله مؤخراً أو منذ سنوات ولا يزال مستمراً مستخدماً المضارع التام المتقدم. ثم شاهد القصة الأولى في B1 عند 53:14:22.'
        }),

        L('أفضل خيار سيئ: الماضي التام', 'The Best Bad Choice: Past Perfect', {
          story: { n: 2, t: 193274, titleEn: 'The Best Bad Choice', titleAr: 'أفضل خيار سيئ', book: 'The Hard Thing About Hard Things', rule: 'Past Perfect' },
          objectives: [
            'تكوين الماضي التام: had + التصريف الثالث للفعل.',
            'استخدام الماضي التام للتعبير عن حدث سبق حدثاً آخر في الماضي.',
            'استخدام by the time و before و already و never مع الماضي التام.',
            'سرد قصة بحبكة زمنية واضحة: ما حدث أولاً وما حدث بعده.'
          ],
          sections: [
            S('الماضي التام: ما حدث قبل ذلك', [
              'نستخدم الماضي التام (Past Perfect) لحدث وقع في الماضي قبل حدث آخر ماضٍ: When the investor offered her $2 million, Nadia had already started two companies. = عندما عرض عليها المستثمر مليوني دولار، كانت قد بدأت شركتين بالفعل (أولاً بدأت، ثم عرض).',
              'التكوين: had + التصريف الثالث مع جميع الفاعلين: She had learned a lesson. / They had seen what happened. / He had never admitted a mistake.',
              'كلمات دالة: by the time (بحلول الوقت الذي)، before، after، already، never، just، when. مثال: By the time she finished the app, she had spent all her savings. / Her lawyer had warned her the week before.',
              'النفي والسؤال: She had not taken the money. / Had she ever seen that much money? — Yes, she had. / No, she had not. ولاحظ: الماضي التام لا يقف وحده في القصة؛ غالباً يظهر مع ماضٍ بسيط يوضح الحدث الأحدث. ولا نقول: (خطأ) had saw أو had went → had seen، had gone.'
            ]),
            S('قصة قصيرة: أفضل خيار سيئ', [
              'In 2008, Nadia had already started two small companies, and both had failed. She had learned one lesson from each failure: never borrow money you cannot repay. When a big investor offered her $2 million for her new app, she sat alone in her office for an hour. She had never seen that much money. But she had also seen what happened to friends who had taken money too early. \"By the time you finish this app, you will have no control left,\" her lawyer had warned her the week before. Nadia remembered that warning. She had already promised her team two months of salary from her own savings. That evening, she called the investor and said no. It was the best bad choice of her life. Two years later, when the biggest company in the market had already bought three of her competitors, Nadia\'s app was still hers — and it was worth ten times more.',
              'في عام 2008، كانت نادية قد بدأت بالفعل شركتين صغيرتين، وقد فشلت كلتاهما. كانت قد تعلمت درساً واحداً من كل فشل: لا تقترض مالاً لا تستطيع سداده أبداً. عندما عرض عليها مستثمر كبير مليوني دولار مقابل تطبيقها الجديد، جلست وحدها في مكتبها ساعة. لم تكن قد رأت يوماً كل هذا المال. لكنها كانت قد رأت أيضاً ما حدث لأصدقاء أخذوا المال مبكراً جداً. كان محاميها قد حذّرها في الأسبوع السابق: «بحلول الوقت الذي تنهين فيه هذا التطبيق، لن يبقى لك أي سيطرة». تذكّرت نادية ذلك التحذير. كانت قد وعدت فريقها بالفعل براتب شهرين من مدخراتها. في ذلك المساء، اتصلت بالمستثمر وقالت لا. كان أفضل خيار سيئ في حياتها. بعد سنتين، عندما كانت أكبر شركة في السوق قد اشترت بالفعل ثلاثاً من منافساتها، بقي تطبيق نادية ملكاً لها — وكانت قيمته عشرة أضعاف.',
              'لاحظ: had already started / had failed / had learned / had never seen / had taken / had warned / had already promised / had already bought (had + التصريف الثالث لحدث قبل ماضٍ بسيط)، offered / sat / remembered / called / said / was (ماضٍ بسيط للحدث الأحدث).'
            ])
          ],
          examples: [
            E('Nadia had already started two companies before 2008.', 'كانت نادية قد بدأت شركتين بالفعل قبل عام 2008.', 'had + التصريف الثالث'),
            E('She had never seen that much money before.', 'لم تكن قد رأت يوماً كل هذا المال من قبل.', 'never مع الماضي التام'),
            E('By the time she called the investor, she had promised her team two months of salary.', 'بحلول الوقت الذي اتصلت فيه بالمستثمر، كانت قد وعدت فريقها براتب شهرين.', 'by the time + ماضٍ تام'),
            E('Her lawyer had warned her the week before.', 'كان محاميها قد حذّرها في الأسبوع السابق.', 'حدث أسبق من الحدث الرئيسي'),
            E('Both companies had failed before she started the new app.', 'كانت الشركتان قد فشلتا قبل أن تبدأ التطبيق الجديد.', 'before + ماضٍ تام')
          ],
          pron: [
            P('investor', '/ɪnˈvestər/', 'إن-ڤِس-تَر', 'النبر على الثاني'),
            P('million', '/ˈmɪljən/', 'مِل-يَن', 'النبر على الأول'),
            P('lawyer', '/ˈlɔːjər/', 'لوي-يَر', 'النبر على الأول'),
            P('savings', '/ˈseɪvɪŋz/', 'سَيْ-ڤينگز', 'النبر على الأول'),
            P('competitor', '/kəmˈpetɪtər/', 'كَم-پِ-تِ-تَر', 'النبر على الثاني'),
            P('salary', '/ˈsæləri/', 'سا-لَ-ري', 'النبر على الأول')
          ],
          vocab: [
            V('borrow', 'يقترض', 'فعل', '/ˈbɑːroʊ/', 'Never borrow money you cannot repay.', 'لا تقترض مالاً لا تستطيع سداده.'),
            V('repay', 'يسدد / يرد', 'فعل', '/rɪˈpeɪ/', 'She learned never to borrow money she could not repay.', 'تعلمت ألا تقترض مالاً لا تستطيع سداده.'),
            V('investor', 'مستثمر', 'اسم', '/ɪnˈvestər/', 'A big investor offered her $2 million.', 'عرض عليها مستثمر كبير مليوني دولار.'),
            V('offer', 'يعرض', 'فعل / اسم', '/ˈɔːfər/', 'The investor offered her two million dollars for the app.', 'عرض عليها المستثمر مليوني دولار مقابل التطبيق.'),
            V('failure', 'فشل', 'اسم', '/ˈfeɪljər/', 'She had learned one lesson from each failure.', 'كانت قد تعلمت درساً من كل فشل.'),
            V('warning', 'تحذير', 'اسم', '/ˈwɔːrnɪŋ/', 'Nadia remembered her lawyer\'s warning.', 'تذكّرت نادية تحذير محاميها.'),
            V('control', 'سيطرة / تحكم', 'اسم', '/kənˈtroʊl/', 'By the time you finish, you will have no control left.', 'بحلول الوقت الذي تنهي فيه، لن يبقى لك أي سيطرة.'),
            V('competitor', 'منافس', 'اسم', '/kəmˈpetɪtər/', 'The biggest company had bought three of her competitors.', 'كانت أكبر شركة قد اشترت ثلاثاً من منافساتها.')
          ],
          grammar: [
            G('الماضي التام', 'Past Perfect', [
              'التكوين: had + التصريف الثالث مع جميع الفاعلين: She had started two companies. / They had seen what happened. / He had never admitted a mistake.',
              'الاستخدام: حدث وقع قبل حدث آخر في الماضي: When the investor offered her money, she had already learned her lesson. مع by the time / before / already / never / when.',
              'النفي والسؤال: She had not taken the money. / Had she seen that much money before? — Yes, she had. ولا نقول: (خطأ) had saw / had went → had seen / had gone.'
            ], [
              E('By the time I arrived, the film had started.', 'بحلول الوقت الذي وصلت فيه، كان الفيلم قد بدأ.', 'حدث أسبق من arrived'),
              E('She had never borrowed money before.', 'لم تكن قد اقترضت مالاً من قبل.', 'never مع الماضي التام')
            ])
          ],
          mistakes: [
            M('She had already start two companies.', 'She had already started two companies.', 'had + التصريف الثالث started.'),
            M('When the investor offered her money, she already learned her lesson.', 'When the investor offered her money, she had already learned her lesson.', 'الحدث الأسبق يأخذ الماضي التام.'),
            M('She had saw that much money before.', 'She had seen that much money before.', 'التصريف الثالث من see هو seen.'),
            M('Had she ever took money from an investor?', 'Had she ever taken money from an investor?', 'التصريف الثالث من take هو taken.')
          ],
          dialogues: [
            DLG('نادية ومحاميها', 'قبل أن ترد نادية على المستثمر.', [
              ['المحامي', 'Two million dollars is a lot of money. Have you decided?', 'مليونا دولار مبلغ كبير. هل قررتِ؟'],
              ['نادية', 'Not yet. I have already started two companies, and both had failed before I was thirty.', 'ليس بعد. لقد بدأت بالفعل شركتين، وكانتا قد فشلتا قبل أن أبلغ الثلاثين.'],
              ['المحامي', 'And what had you learned from those failures?', 'وماذا كنتِ قد تعلمت من هذين الفشلين؟'],
              ['نادية', 'Never borrow money you cannot repay. And never give away control too early.', 'ألا أقترض مالاً لا أستطيع سداده أبداً. وألا أتنازل عن السيطرة مبكراً جداً.'],
              ['المحامي', 'I had warned you about that last week. If you take this money, by the time you finish the app, you will have no control left.', 'لقد حذّرتك من ذلك الأسبوع الماضي. إذا أخذت هذا المال، فبحلول الوقت الذي تنهين فيه التطبيق، لن يبقى لك أي سيطرة.'],
              ['نادية', 'I know. I had already promised my team two months of salary, so I will say no. It will be the best bad choice of my life.', 'أعرف. لقد وعدت فريقي بالفعل براتب شهرين، لذلك سأقول لا. سيكون أفضل خيار سيئ في حياتي.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: When the investor called, Nadia ____ her decision.', ['had already made', 'has already made', 'already makes', 'had already make'], 0, 'حدث في الماضي قبل ماضٍ بسيط → had + التصريف الثالث.'),
            X.mcq('vocabulary', 'ما معنى «borrow»؟', ['يقترض', 'يسدد', 'يعرض', 'يبيع'], 0, 'borrow = يأخذ مالاً على أن يرده.'),
            X.fill('grammar', 'أكمل بالتصريف الثالث من الفعل (fail):', 'Both companies had ____ before she started the new app.', 'failed', 'had + التصريف الثالث failed.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['Her', 'lawyer', 'had', 'warned', 'her', 'the', 'week', 'before.'], 'had + التصريف الثالث + before.'),
            X.translate('ترجم إلى الإنجليزية: «كانت الشركتان قد فشلتا قبل عام 2008.»', 'Both companies had failed before 2008.', 'حدث أسبق → had + التصريف الثالث.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'By the time the biggest company had bought three of her competitors, Nadia\'s app was still hers and worth ten times more.', ['عندما اشترت أكبر شركة ثلاثاً من منافساتها، كان تطبيق نادية لا يزال ملكها ويساوي عشرة أضعاف', 'اشترت أكبر شركة تطبيق نادية مقابل عشرة ملايين دولار', 'باعت نادية التطبيق قبل أن تشتري الشركة منافساتها', 'فشل تطبيق نادية في نفس عام فشل المنافسين'], 0, 'had bought = حدث أسبق، was still hers = لا يزال ملكها.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'She had already start two companies before 2008.', 'She had already started two companies before 2008.', 'had + التصريف الثالث started.'),
            X.writing('اكتب ثلاث جمل عن يوم لا تنساه مستخدماً الماضي التام في حدثين على الأقل.', 14, ['had'], 'When I arrived at the station, the train had already left. My friend had called me twice, but my phone was in my bag. By the time I reached school, the first lesson had finished.', 'الماضي التام للحدث الأسبق، والماضي البسيط للحدث الأحدث.'),
            X.speaking('انطق الجملة موضحاً الحدثين:', 'Her lawyer had warned her the week before, and she had already promised her team two months of salary.', 'أبرز had warned و had promised، فهما حدثان سبقا قرار الرفض.')
          ],
          homework: 'اكتب خمس جمل عن موقف حدث في الماضي: ماذا كان قد حدث قبله؟ مستخدماً الماضي التام. ثم شاهد القصة الثانية في B1 عند 53:41:14.'
        }),

        L('العام الذي كان فيه مخطئاً: الماضي التام مقابل الماضي البسيط', 'The Year He Was Wrong: Past Perfect vs. Past Simple', {
          story: { n: 3, t: 194866, titleEn: 'The Year He Was Wrong', titleAr: 'العام الذي كان فيه مخطئاً', book: 'Principles', rule: 'Past Perfect vs. Past Simple' },
          objectives: [
            'التمييز بين الماضي البسيط لسلسلة الأحداث المتتابعة والماضي التام للحدث الأسبق منها.',
            'بناء جملة when / after / before / by the time بالماضي التام مع الماضي البسيط.',
            'سرد قصة بتسلسل زمني من ثلاث طبقات: خلفية، حدث، نتيجة.',
            'الاعتراف بالخطأ وتعلّم الدرس بصيغ ماضية صحيحة.'
          ],
          sections: [
            S('الماضي التام أم الماضي البسيط؟', [
              'الماضي البسيط (Past Simple) يحكي الأحداث بالترتيب الذي وقعت به: Adam studied the markets, told everyone to sell, and lost everything. = درس آدم الأسواق، وأخبر الجميع بالبيع، وخسر كل شيء.',
              'الماضي التام (Past Perfect) يخبرنا أن حدثاً وقع قبل نقطة معينة في الماضي: When the market rose instead of falling, Adam had already told everyone to sell. = عندما ارتفع السوق بدلاً من أن ينهار، كان آدم قد أخبر الجميع بالبيع سلفاً (البيع قبل الارتفاع).',
              'الفرق في الجملة الواحدة: After he had lost everything, he studied what had happened. = بعد أن خسر كل شيء، درس ما الذي حدث (الخسارة أولاً). / After he studied the market, he made a new decision. = بعد أن درس السوق، اتخذ قراراً جديداً (التسلسل بالماضي البسيط).',
              'كلمات مفتاحية: قبل الحدث السابق نستخدم already / never / just / before مع الماضي التام، وبعد الربط when / after / before / by the time. وفي القصة: الماضي التام غالباً أقرب إلى بداية الجملة، والماضي البسيط يليه. ولا نقول: (خطأ) After he had wrote the card → After he had written the card.'
            ]),
            S('قصة قصيرة: العام الذي كان فيه مخطئاً', [
              'In 1982, a young investor named Adam was sure that the economy would collapse. He had studied the markets for years, and he had made a lot of money for his clients. He told everyone to sell everything. He even told the newspapers. A few months later, the market rose instead of falling. Adam lost almost everything he had built, and he had to let go of every person in his small company. He could not pay his own bills. For a year, he studied what had happened. He wrote one sentence on a card: \"I was wrong, and I need to understand why.\" He had never admitted a mistake so completely before. That small card became the beginning of a new way of thinking. Whenever he made a decision after that, he asked: \"What had I missed? What had I not seen?\" Years later, he had built one of the largest investment companies in the world — and he still kept that card.',
              'في عام 1982، كان مستثمر شاب اسمه آدم متأكداً من أن الاقتصاد سينهار. كان قد درس الأسواق لسنوات، وكان قد جنى أموالاً كثيرة لعملائه. أخبر الجميع أن يبيعوا كل شيء. حتى إنه أخبر الصحف. بعد أشهر قليلة، ارتفع السوق بدلاً من أن ينهار. خسر آدم كل شيء تقريباً كان قد بناه، واضطر إلى الاستغناء عن كل شخص في شركته الصغيرة. لم يستطع دفع فواتيره. لمدة عام، درس ما الذي حدث. كتب جملة واحدة على بطاقة: «كنت مخطئاً، وأحتاج أن أفهم لماذا». لم يكن قد اعترف يوماً بخطأ بهذا الشكل الكامل من قبل. أصبحت تلك البطاقة الصغيرة بداية طريقة تفكير جديدة. وكلما اتخذ قراراً بعد ذلك، كان يسأل: «ما الذي فاتني؟ ما الذي لم أره؟» بعد سنوات، كان قد بنى واحدة من أكبر شركات الاستثمار في العالم — وما زال يحتفظ بتلك البطاقة.',
              'لاحظ: had studied / had made / had built / had missed / had not seen / had never admitted (ماضٍ تام لحدث أسبق)، told / rose / lost / had to / studied / wrote / became / made / kept (ماضٍ بسيط يتقدم القصة).'
            ])
          ],
          examples: [
            E('He had studied the markets for years before he told everyone to sell.', 'كان قد درس الأسواق لسنوات قبل أن يخبر الجميع بالبيع.', 'ماضٍ تام قبل ماضٍ بسيط'),
            E('After he had lost everything, he studied what had happened.', 'بعد أن خسر كل شيء، درس ما الذي حدث.', 'حدثان تامّان في جملة واحدة'),
            E('He told everyone to sell. Then the market rose.', 'أخبر الجميع بالبيع. ثم ارتفع السوق.', 'تسلسل بالماضي البسيط'),
            E('He had never admitted a mistake so completely before.', 'لم يكن قد اعترف يوماً بخطأ بهذا الشكل من قبل.', 'never مع الماضي التام'),
            E('Years later, he had built one of the largest companies in the world.', 'بعد سنوات، كان قد بنى واحدة من أكبر الشركات في العالم.', 'نتيجة مكتملة قبل لحظة القصة')
          ],
          pron: [
            P('economy', '/ɪˈkɑːnəmi/', 'إ-كا-نَ-مي', 'النبر على الثاني'),
            P('collapse', '/kəˈlæps/', 'كَ-لاپس', 'النبر على الثاني'),
            P('admit', '/ədˈmɪt/', 'أَد-مِت', 'النبر على الثاني'),
            P('decision', '/dɪˈsɪʒən/', 'دِ-سِ-ژَن', 'النبر على الثاني'),
            P('investment', '/ɪnˈvestmənt/', 'إن-ڤِست-مِنت', 'النبر على الثاني'),
            P('bill', '/bɪl/', 'بِل', 'الحركة /ɪ/ قصيرة')
          ],
          vocab: [
            V('economy', 'اقتصاد', 'اسم', '/ɪˈkɑːnəmi/', 'Adam was sure that the economy would collapse.', 'كان آدم متأكداً من أن الاقتصاد سينهار.'),
            V('collapse', 'ينهار', 'فعل', '/kəˈlæps/', 'Instead of collapsing, the market rose.', 'بدلاً من أن ينهار، ارتفع السوق.'),
            V('client', 'عميل', 'اسم', '/ˈklaɪənt/', 'He had made a lot of money for his clients.', 'كان قد جنى أموالاً كثيرة لعملائه.'),
            V('admit', 'يعترف', 'فعل', '/ədˈmɪt/', 'He had never admitted a mistake so completely before.', 'لم يكن قد اعترف يوماً بخطأ بهذا الشكل من قبل.'),
            V('decision', 'قرار', 'اسم', '/dɪˈsɪʒən/', 'Whenever he made a decision, he asked a question.', 'كلما اتخذ قراراً، كان يسأل سؤالاً.'),
            V('miss', 'يفوت / يفوّت', 'فعل', '/mɪs/', 'What had I missed? What had I not seen?', 'ما الذي فاتني؟ ما الذي لم أره؟'),
            V('investment', 'استثمار', 'اسم', '/ɪnˈvestmənt/', 'He built one of the largest investment companies.', 'بنى واحدة من أكبر شركات الاستثمار.'),
            V('card', 'بطاقة', 'اسم', '/kɑːrd/', 'He wrote one sentence on a card and kept it.', 'كتب جملة واحدة على بطاقة واحتفظ بها.')
          ],
          grammar: [
            G('الماضي التام مقابل الماضي البسيط', 'Past Perfect vs. Past Simple', [
              'الماضي البسيط = أحداث متتابعة في الماضي: He told everyone to sell. Then the market rose. He lost everything.',
              'الماضي التام = حدث وقع قبل حدث آخر في الماضي: When the market rose, he had already told everyone to sell. / After he had lost everything, he studied what had happened.',
              'الترتيب: بعد when / after / before / by the time نستخدم الماضي التام للحدث الأسبق والماضي البسيط للحدث الأحدث: By the time he wrote the card, he had learned his lesson.'
            ], [
              E('When I got to the cinema, the film had already started.', 'عندما وصلت إلى السينما، كان الفيلم قد بدأ بالفعل.', 'الفيلم بدأ قبل الوصول'),
              E('He wrote a card and kept it for years.', 'كتب بطاقة واحتفظ بها لسنوات.', 'تسلسل بالماضي البسيط')
            ])
          ],
          mistakes: [
            M('After he had wrote the card, he kept it.', 'After he had written the card, he kept it.', 'التصريف الثالث من write هو written.'),
            M('When the market rose, he already told everyone to sell.', 'When the market rose, he had already told everyone to sell.', 'الحدث الأسبق (الإخبار) يأخذ الماضي التام.'),
            M('He had study the markets for years.', 'He had studied the markets for years.', 'had + التصريف الثالث studied.'),
            M('What did I missed? What did I not seen?', 'What had I missed? What had I not seen?', 'في السؤال عن حدث أسبق نستخدم had + التصريف الثالث.')
          ],
          dialogues: [
            DLG('آدم وأحد عملائه', 'بعد عام من الخسارة الكبيرة.', [
              ['العميل', 'Adam, you had told everyone to sell, and then the market rose. How did you survive that year?', 'آدم، كنت قد أخبرت الجميع بالبيع، ثم ارتفع السوق. كيف نجوت من تلك السنة؟'],
              ['آدم', 'I lost almost everything I had built. I could not even pay my own bills.', 'خسرت كل شيء تقريباً كنت قد بنيته. لم أستطع حتى دفع فواتيري.'],
              ['العميل', 'So what did you do?', 'فماذا فعلت؟'],
              ['آدم', 'I studied what had happened. I wrote one sentence on a card: I was wrong, and I need to understand why.', 'درست ما الذي حدث. كتبت جملة على بطاقة: كنت مخطئاً، وأحتاج أن أفهم لماذا.'],
              ['العميل', 'You had never admitted a mistake so openly before, had you?', 'لم تكن قد اعترفت يوماً بخطأ بهذا الصراحة من قبل، أليس كذلك؟'],
              ['آدم', 'No, I had not. But that card changed every decision I made after that.', 'لا، لم أفعل. لكن تلك البطاقة غيّرت كل قرار اتخذته بعد ذلك.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: By the time the market rose, Adam ____ everyone to sell.', ['had already told', 'already tells', 'has already told', 'already told'], 0, 'الحدث الأسبق قبل rose → had already told.'),
            X.mcq('vocabulary', 'ما معنى «admit»؟', ['يعترف', 'ينكر', 'يتجاهل', 'يفرح'], 0, 'admit = يعترف بشيء أو يقر به.'),
            X.fill('grammar', 'أكمل بالفعل (lose) بالزمن المناسب:', 'He ____ almost everything he had built.', 'lost', 'حدث رئيسي في الماضي → ماضٍ بسيط lost.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['He', 'had', 'never', 'admitted', 'a', 'mistake', 'before.'], 'had + never + التصريف الثالث.'),
            X.translate('ترجم إلى الإنجليزية: «بعد أن خسر كل شيء، درس ما الذي حدث.»', 'After he had lost everything, he studied what had happened.', 'الماضي التام للحدث الأسبق، والماضي البسيط بعده.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'He had told everyone to sell before the market rose, and after he had lost everything, he studied what had happened.', ['كان قد أخبر الجميع بالبيع قبل أن يرتفع السوق، وبعد أن خسر كل شيء درس ما الذي حدث', 'أخبر الجميع بالبيع بعد أن ارتفع السوق فربح أموالاً كثيرة', 'درس ما حدث أولاً ثم أخبر الجميع بالبيع', 'لم يخسر شيئاً لأن السوق انهار كما توقع'], 0, 'had told قبل rose، و had lost قبل studied.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'When the market rose, he already told everyone to sell.', 'When the market rose, he had already told everyone to sell.', 'الحدث الأسبق يأخذ had + التصريف الثالث.'),
            X.writing('اكتب ثلاث جمل عن خطأ ارتكبته وتعلمت منه مستخدماً الماضي التام والماضي البسيط معاً.', 14, ['had'], 'Last year, I had not studied for the exam, so I failed it. My teacher had warned me twice, but I did not listen. After I had seen my grade, I made a plan and studied every day.', 'الماضي التام للسبب الأسبق، والماضي البسيط للنتيجة.'),
            X.speaking('انطق الجملة موضحاً الفرق بين الحدثين:', 'He had told everyone to sell before the market rose, but after he had lost everything, he wrote one sentence on a card.', 'أبرز had told و had lost، ثم rose و wrote.')
          ],
          homework: 'اكتب خمس جمل عن قرار أو خطأ قديم: ماذا كنت قد فعلت قبله وماذا حدث بعده؟ مستخدماً الماضي التام والماضي البسيط. ثم شاهد القصة الثالثة في B1 عند 54:07:46.'
        }),

        L('خمس عشرة ساعة: used to مقابل would', '15 Hours: used to vs. would', {
          story: { n: 4, t: 196519, titleEn: '15 Hours', titleAr: 'خمس عشرة ساعة', book: 'How to Stop Worrying and Start Living', rule: 'used to vs. would' },
          objectives: [
            'استخدام used to + مصدر للتعبير عن الحالات والعادات في الماضي التي انتهت.',
            'استخدام would + مصدر للتعبير عن العادات المتكررة في الماضي فقط (وليس الحالات).',
            'التمييز بين used to (حالة أو عادة) و would (عادة متكررة فقط).',
            'سرد ذكريات عائلية بأسلوب القصص القديمة.'
          ],
          sections: [
            S('used to أم would؟', [
              'used to + مصدر تعبّر عن حالة أو عادة في الماضي لم تعد موجودة الآن: My grandfather used to work fifteen hours a day. = كان جدي يعمل خمس عشرة ساعة يومياً (ثم توقف). / He used to be tired all the time. = كان متعباً طوال الوقت (حالة ماضية).',
              'would + مصدر تعبّر عن عادة متكررة في الماضي فقط، وتأتي غالباً في سرد الذكريات: Every night, he would come home and sit at the old table. = كل ليلة، كان يعود إلى البيت ويجلس إلى الطاولة القديمة. / My grandmother would put the radio on.',
              'الفرق المهم: كلاهما يصف تكراراً في الماضي، لكن الحالات (be, have, know, like, live, feel, believe, seem) تأتي مع used to لا مع would: He used to be tired. (وليس would be tired) / He used to have one free hour. (وليس would have) / He used to worry about money. (وليس would worry عن الحالة العامة).',
              'النفي والسؤال مع used to: did not use to / Did you use to...? — Yes, I used to. / No, I did not. أما would في النفي: would not / wouldn\'t + مصدر: He wouldn\'t complain. وفي السؤال: Would he complain? ويمكن الجمع بينهما في القصة نفسها: used to للحالة أو العادة العامة، و would لسرد العادات المتكررة.'
            ]),
            S('قصة قصيرة: خمس عشرة ساعة', [
              'My grandfather used to work fifteen hours a day in a small factory. He used to be tired all the time, and he used to have only one free hour in the evening. Every night, he would come home, wash his hands, and sit at the old table with a cup of tea. My grandmother would put the radio on, and they would listen to the news together. \"Did you use to be afraid?\" I asked him once. \"Yes, I used to worry about money and health and the future,\" he said. \"I used to wake up at three in the morning and think about problems.\" \"And what did you do?\" \"I would read a page of a good book and remind myself that worry never paid a single bill.\" He is eighty now. He no longer works fifteen hours, and he seldom worries. But every evening, he still tells us the same old story softly — and we still laugh.',
              'كان جدي يعمل خمس عشرة ساعة يومياً في مصنع صغير. كان متعباً طوال الوقت، وكان لديه ساعة واحدة فقط من الوقت الحر في المساء. كل ليلة، كان يعود إلى البيت، ويغسل يديه، ويجلس إلى الطاولة القديمة مع فنجان شاي. كانت جدتي تشغّل المذياع، وكانا يستمعان إلى الأخبار معاً. سألته مرة: «هل كنت تخاف؟» قال: «نعم، كنت أقلق على المال والصحة والمستقبل. كنت أستيقظ في الثالثة صباحاً وأفكر في المشكلات». سألته: «وماذا كنت تفعل؟» قال: «كنت أقرأ صفحة من كتاب جيد وأذكّر نفسي بأن القلق لم يدفع أبداً فاتورة واحدة». هو الآن في الثمانين. لم يعد يعمل خمس عشرة ساعة، ونادراً ما يقلق. لكن في كل مساء، ما زال يروي لنا القصة القديمة نفسها بهدوء — وما زلنا نضحك.',
              'لاحظ: used to work / used to be / used to have / used to worry / used to wake up (حالات وعادات عامة)، would come / would wash / would sit / would put / would listen / would read (عادات متكررة في سرد الذكريات)، Did you use to be afraid? (سؤال).'
            ])
          ],
          examples: [
            E('My grandfather used to work fifteen hours a day.', 'كان جدي يعمل خمس عشرة ساعة يومياً.', 'عادة ماضية انتهت'),
            E('He used to be tired all the time.', 'كان متعباً طوال الوقت.', 'حالة ماضية → used to فقط'),
            E('Every night, he would come home and sit at the old table.', 'كل ليلة، كان يعود إلى البيت ويجلس إلى الطاولة القديمة.', 'عادة متكررة → would'),
            E('Did you use to worry about money? — Yes, I used to.', 'هل كنت تقلق على المال؟ — نعم كنت.', 'سؤال used to'),
            E('He used to have only one free hour in the evening.', 'كان لديه ساعة واحدة فقط من الوقت الحر في المساء.', 'حالة/ملكية → used to')
          ],
          pron: [
            P('factory', '/ˈfæktri/', 'فاك-تري', 'النبر على الأول'),
            P('worry', '/ˈwɜːri/', 'وِر-ي', 'النبر على الأول'),
            P('radio', '/ˈreɪdioʊ/', 'رَيْ-دي-و', 'النبر على الأول'),
            P('quiet', '/ˈkwaɪət/', 'كواي-ِت', 'النبر على الأول'),
            P('grandfather', '/ˈɡrænfɑːðər/', 'گران-فا-ذَر', 'النبر على الأول'),
            P('evening', '/ˈiːvnɪŋ/', 'إيڤ-نينگ', 'النبر على الأول')
          ],
          vocab: [
            V('factory', 'مصنع', 'اسم', '/ˈfæktri/', 'He used to work in a small factory.', 'كان يعمل في مصنع صغير.'),
            V('worry', 'يقلق', 'فعل', '/ˈwɜːri/', 'He used to worry about money and health.', 'كان يقلق على المال والصحة.'),
            V('health', 'صحة', 'اسم', '/helθ/', 'My grandfather used to worry about his health.', 'كان جدي يقلق على صحته.'),
            V('future', 'مستقبل', 'اسم', '/ˈfjuːtʃər/', 'He used to think about the future at night.', 'كان يفكر في المستقبل ليلاً.'),
            V('bill', 'فاتورة', 'اسم', '/bɪl/', 'Worry never paid a single bill.', 'القلق لم يدفع أبداً فاتورة واحدة.'),
            V('afraid', 'خائف', 'صفة', '/əˈfreɪd/', 'Did you use to be afraid? — Yes, I used to.', 'هل كنت تخاف؟ — نعم كنت.'),
            V('remind', 'يذكّر', 'فعل', '/rɪˈmaɪnd/', 'I would remind myself that worry never helps.', 'كنت أذكّر نفسي بأن القلق لا يفيد أبداً.'),
            V('softly', 'به‍دوء / بصوت خفيف', 'ظرف', '/ˈsɔːftli/', 'He tells us the same old story softly.', 'يروي لنا القصة القديمة نفسها بهدوء.')
          ],
          grammar: [
            G('used to مقابل would', 'used to vs. would', [
              'used to + مصدر = حالة أو عادة في الماضي انتهت: He used to work fifteen hours. / He used to be tired. / He used to have one free hour.',
              'would + مصدر = عادة متكررة في الماضي فقط (في سرد الذكريات): Every night, he would come home and sit at the old table. / They would listen to the news.',
              'قاعدة ذهبية: أفعال الحالة (be, have, know, like, live, feel) لا تأتي مع would: (خطأ) He would be tired → He used to be tired. والنفي والسؤال مع used to: didn\'t use to / Did you use to...?'
            ], [
              E('She used to live in a small village.', 'كانت تسكن في قرية صغيرة.', 'حالة ماضية → used to'),
              E('Every summer, we would visit our grandmother.', 'كل صيف، كنا نزور جدتنا.', 'عادة متكررة → would')
            ])
          ],
          mistakes: [
            M('He would be tired all the time when he was young.', 'He used to be tired all the time when he was young.', 'الحالات تأتي مع used to لا would.'),
            M('He would have only one free hour.', 'He used to have only one free hour.', 'الملكية/الحالة → used to.'),
            M('Did you used to be afraid?', 'Did you use to be afraid?', 'بعد did نكتب use بلا d.'),
            M('Every night, he would came home and sat at the table.', 'Every night, he would come home and sit at the table.', 'بعد would يأتي المصدر بلا تصريف.')
          ],
          dialogues: [
            DLG('الحفيد والجد', 'في مساء هادئ حول الطاولة القديمة.', [
              ['الحفيد', 'Grandpa, did you use to work fifteen hours a day?', 'جدي، هل كنت تعمل خمس عشرة ساعة يومياً؟'],
              ['الجد', 'Yes, I used to work in a small factory, and I used to be tired all the time.', 'نعم، كنت أعمل في مصنع صغير، وكنت متعباً طوال الوقت.'],
              ['الحفيد', 'And what would you do in your free hour?', 'وماذا كنت تفعل في ساعتك الحرة؟'],
              ['الجد', 'Every night, I would come home, wash my hands, and sit at this old table with a cup of tea.', 'كل ليلة، كنت أعود إلى البيت وأغسل يدي وأجلس إلى هذه الطاولة القديمة مع فنجان شاي.'],
              ['الحفيد', 'Did you use to worry about money?', 'هل كنت تقلق على المال؟'],
              ['الجد', 'Yes, I used to worry a lot. Then I would read one page of a good book, and I would remember that worry never paid a single bill.', 'نعم، كنت أقلق كثيراً. ثم كنت أقرأ صفحة من كتاب جيد، وأتذكر أن القلق لم يدفع أبداً فاتورة واحدة.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: My grandfather ____ be tired all the time when he was young.', ['used to', 'would', 'use to', 'uses to'], 0, 'حالة ماضية → used to وليس would.'),
            X.mcq('vocabulary', 'ما معنى «worry»؟', ['يقلق', 'يفرح', 'ينام', 'يعمل'], 0, 'worry = يقلق على شيء.'),
            X.fill('grammar', 'أكمل بـ used to / would:', 'Every summer, we ____ visit our grandmother and listen to her stories.', 'would', 'عادة متكررة في سرد الذكريات → would.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['He', 'used', 'to', 'work', 'fifteen', 'hours', 'a', 'day.'], 'used to + مصدر.'),
            X.translate('ترجم إلى الإنجليزية: «كنت أستيقظ في الثالثة صباحاً وأفكر في المشكلات.»', 'I used to wake up at three in the morning and think about problems.', 'عادة/حالة ماضية → used to.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'My grandfather used to work fifteen hours a day, and every night he would read a page of a good book and remind himself that worry never paid a single bill.', ['كان جدي يعمل خمس عشرة ساعة يومياً، وكل ليلة كان يقرأ صفحة من كتاب جيد ويذكّر نفسه بأن القلق لم يدفع فاتورة واحدة', 'كان جدي يعمل ساعة واحدة فقط في اليوم ويقرأ خمس عشرة صفحة', 'لم يكن جدي يقلق أبداً على المال أو الصحة', 'توقف جدي عن القراءة منذ أن بلغ الثمانين'], 0, 'used to work = كان يعمل، would read = كان يقرأ كل ليلة.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'He would be tired all the time when he was young.', 'He used to be tired all the time when he was young.', 'الحالات تأتي مع used to لا would.'),
            X.writing('اكتب ثلاث جمل عن عاداتك أو حالاتك في طفولتك مستخدماً used to و would.', 14, ['used', 'would'], 'I used to be afraid of the dark when I was a child. Every summer, we would visit my grandfather in the village. He would tell us stories, and we would laugh all evening.', 'used to للحالة، و would للعادة المتكررة.'),
            X.speaking('انطق الجملة موضحاً الفرق بين الحالة والعادة:', 'He used to be tired all the time, and every night he would read a page of a good book.', 'أبرز used to be للحالة، و would read للعادة المتكررة.')
          ],
          homework: 'اكتب خمس جمل عن ذكرياتك مع عائلتك مستخدماً used to للحالات و would للعادات المتكررة. ثم شاهد القصة الرابعة في B1 عند 54:35:19.'
        }),

        L('قبل عشرة أعوام: المستقبل في الماضي', '10 Years Too Early: Future in the Past', {
          story: { n: 5, t: 198092, titleEn: '10 Years Too Early', titleAr: 'قبل عشرة أعوام', book: 'AI 2041', rule: 'Future in the Past' },
          objectives: [
            'استخدام صيغ المستقبل في الماضي: was / were going to + مصدر، would + مصدر، was / were about to + مصدر.',
            'التعبير عن خطط ونوايا وتوقعات كانت مستقبلاً في لحظة ماضية.',
            'رواية قصة عن فكرة سبقت عصرها والفرق بين ما كان سيحدث وما حدث فعلاً.',
            'التمييز بين be going to (نية / خطة) و would (توقع / استعداد) و be about to (على وشك).'
          ],
          sections: [
            S('المستقبل في الماضي: ما كنت سأفعله', [
              'عندما نحكي عن الماضي، يمكن أن نتحدث عما كان سيحدث بعد تلك اللحظة. نستخدم was / were going to + مصدر للنية أو الخطة التي كانت مستقبلية حينها: She was going to present a new app at the conference. = كانت تنوي تقديم تطبيق جديد في المؤتمر. / They were going to show ten languages in one second.',
              'ونستخدم would + مصدر للتوقع أو الاستعداد أو ما كان متوقعاً أن يحدث: She knew the world would be ready one day. = كانت تعرف أن العالم سيكون مستعداً يوماً ما. / The professor said the idea would work in ten years.',
              'ونستخدم was / were about to + مصدر بمعنى «على وشك أن»: She was about to walk on stage when the internet stopped working. = كانت على وشك الصعود إلى المسرح عندما توقف الإنترنت. / I was about to leave when the phone rang.',
              'النفي: was not / were not going to + مصدر (لم يكن ينوي): She was not going to give up that night. = لم تكن تنوي الاستسلام تلك الليلة. والسؤال: What were you going to say? = ماذا كنت تنوي أن تقول؟ ولاحظ: هذه الصيغ تختلف عن be going to للمستقبل الحقيقي: I am going to travel tomorrow (مستقبل حقيقي) / I was going to travel yesterday (خطة ماضية، وربما لم تتحقق).'
            ]),
            S('قصة قصيرة: قبل عشرة أعوام', [
              'In 2011, a researcher named Lin was going to present a new translation app at a small conference. She was about to walk on stage when the internet stopped working. She was going to show how her program could translate ten languages in one second. Without the internet, she was not going to show anything at all. She stood there and explained the idea with pictures. Few people clapped. \"You are ten years too early,\" a professor told her after the talk. Lin was going to give up that night. But she was not going to let one bad day end her work. She kept improving the program, and she knew that one day the world would be ready. Ten years later, the same program was in millions of phones. \"I was going to quit that night,\" she laughed at a conference. \"I am glad I was not going to listen to the professor.\"',
              'في عام 2011، كانت باحثة اسمها لين تنوي تقديم تطبيق ترجمة جديد في مؤتمر صغير. كانت على وشك الصعود إلى المسرح عندما توقف الإنترنت. كانت تنوي أن تُظهر كيف يستطيع برنامجها ترجمة عشر لغات في ثانية واحدة. بدون الإنترنت، لم تكن تنوي أن تعرض أي شيء على الإطلاق. وقفت هناك وشرحت الفكرة بالصور. صفّق عدد قليل من الناس. قال أستاذ لها بعد الحديث: «أنتِ قبل عصرك بعشرة أعوام». كانت لين تنوي الاستسلام تلك الليلة. لكنها لم تكن تنوي أن تدع يوماً سيئاً واحداً ينهي عملها. واصلت تطوير البرنامج، وكانت تعرف أن العالم سيكون مستعداً يوماً ما. بعد عشرة أعوام، كان البرنامج نفسه في ملايين الهواتف. ضحكت لين في مؤتمر: «كنت على وشك الاستسلام تلك الليلة. أنا سعيدة أنني لم أكن أنوي الاستماع إلى الأستاذ».',
              'لاحظ: was going to present / was going to show / was going to give up / was going to quit (نية أو خطة في الماضي)، was about to walk (على وشك)، was not going to show / was not going to let / was not going to listen (نفي النية)، would be ready (توقع في الماضي).'
            ])
          ],
          examples: [
            E('She was going to present a new translation app.', 'كانت تنوي تقديم تطبيق ترجمة جديد.', 'was going to + مصدر'),
            E('She was about to walk on stage when the internet stopped working.', 'كانت على وشك الصعود إلى المسرح عندما توقف الإنترنت.', 'was about to + مصدر'),
            E('She was not going to show anything without the internet.', 'لم تكن تنوي عرض أي شيء بدون الإنترنت.', 'نفي was not going to'),
            E('She knew that one day the world would be ready.', 'كانت تعرف أن العالم سيكون مستعداً يوماً ما.', 'would + مصدر للتوقع'),
            E('I was going to quit that night, but I kept improving the program.', 'كنت على وشك الاستسلام تلك الليلة، لكنني واصلت تطوير البرنامج.', 'خطة ماضية لم تتحقق')
          ],
          pron: [
            P('conference', '/ˈkɑːnfərəns/', 'كان-فَ-رِنس', 'النبر على الأول'),
            P('translation', '/trænsˈleɪʃn/', 'ترانس-لَيْ-شِن', 'النبر على الثاني'),
            P('app', '/æp/', 'آپ', 'الحركة /æ/'),
            P('stage', '/steɪdʒ/', 'ستَيْج', 'الحركة /eɪ/'),
            P('quit', '/kwɪt/', 'كوِت', 'الحركة /ɪ/ قصيرة'),
            P('improve', '/ɪmˈpruːv/', 'إم-پروڤ', 'النبر على الثاني')
          ],
          vocab: [
            V('researcher', 'باحث', 'اسم', '/rɪˈsɜːrtʃər/', 'A researcher named Lin was going to present her app.', 'كانت باحثة اسمها لين تنوي تقديم تطبيقها.'),
            V('conference', 'مؤتمر', 'اسم', '/ˈkɑːnfərəns/', 'She was about to speak at a small conference.', 'كانت على وشك التحدث في مؤتمر صغير.'),
            V('stage', 'مسرح / منصة', 'اسم', '/steɪdʒ/', 'She was about to walk on stage.', 'كانت على وشك الصعود إلى المنصة.'),
            V('translate', 'يترجم', 'فعل', '/trænsˈleɪt/', 'Her program could translate ten languages in one second.', 'كان برنامجها يستطيع ترجمة عشر لغات في ثانية واحدة.'),
            V('explain', 'يشرح', 'فعل', '/ɪkˈspleɪn/', 'She stood there and explained the idea with pictures.', 'وقفت هناك وشرحت الفكرة بالصور.'),
            V('clap', 'يصفّق', 'فعل', '/klæp/', 'Few people clapped after her talk.', 'صفّق عدد قليل من الناس بعد حديثها.'),
            V('quit', 'يستسلم / يتخلى عن', 'فعل', '/kwɪt/', 'I was going to quit that night.', 'كنت على وشك الاستسلام تلك الليلة.'),
            V('improve', 'يحسّن / يطوّر', 'فعل', '/ɪmˈpruːv/', 'She kept improving the program for ten years.', 'واصلت تطوير البرنامج عشر سنوات.')
          ],
          grammar: [
            G('المستقبل في الماضي', 'Future in the Past', [
              'was / were going to + مصدر = نية أو خطة كانت مستقبلية في لحظة ماضية: She was going to present a new app. / They were going to show ten languages.',
              'would + مصدر = توقع أو ما كان متوقعاً أن يحدث: She knew the world would be ready. / He said he would help us. و was / were about to + مصدر = على وشك: She was about to walk on stage when the internet stopped.',
              'النفي: was / were not going to + مصدر: She was not going to give up. وتذكّر الفرق: I am going to travel tomorrow (مستقبل حقيقي) / I was going to travel yesterday (خطة ماضية، وربما لم تتحقق).'
            ], [
              E('We were going to visit you, but it rained.', 'كنا ننوي زيارتك، لكنها أمطرت.', 'خطة ماضية لم تتحقق'),
              E('I was about to call you when you sent the message.', 'كنت على وشك الاتصال بك عندما أرسلت الرسالة.', 'حدث كان على وشك الوقوع')
            ])
          ],
          mistakes: [
            M('She was going to presenting a new app.', 'She was going to present a new app.', 'بعد going to يأتي المصدر present.'),
            M('She was about to walked on stage when the internet stopped.', 'She was about to walk on stage when the internet stopped.', 'بعد about to يأتي المصدر بلا تصريف.'),
            M('She knew that one day the world will be ready.', 'She knew that one day the world would be ready.', 'في الماضي: will تصبح would.'),
            M('They was going to show ten languages.', 'They were going to show ten languages.', 'مع they نستخدم were going to.')
          ],
          dialogues: [
            DLG('لين والأستاذ بعد المؤتمر', 'في قاعة صغيرة بعد انتهاء الحديث.', [
              ['الأستاذ', 'Your idea is interesting, Lin, but it is too early for this market.', 'فكرتك مثيرة للاهتمام يا لين، لكنها مبكرة جداً لهذا السوق.'],
              ['لين', 'I was going to show ten languages in one second, but the internet stopped working.', 'كنت أنوي عرض عشر لغات في ثانية واحدة، لكن الإنترنت توقف.'],
              ['الأستاذ', 'I understand. You were about to walk on stage when everything went wrong, right?', 'أتفهم ذلك. كنتِ على وشك الصعود إلى المنصة عندما ساء كل شيء، صحيح؟'],
              ['لين', 'Yes. And I was going to give up tonight.', 'نعم. وكنت أنوي الاستسلام الليلة.'],
              ['الأستاذ', 'Really? I was just going to say that in ten years your app would work very well.', 'حقاً؟ كنت للتو سأقول إن تطبيقك سينجح جداً بعد عشر سنوات.'],
              ['لين', 'Then I am not going to give up. I will keep improving it until the world is ready.', 'إذن لن أستسلم. سأواصل تطويره حتى يصبح العالم مستعداً.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: She ____ walk on stage when the internet stopped working.', ['was about to', 'is about to', 'were about to', 'about to'], 0, 'على وشك فعل شيء في الماضي → was about to + مصدر.'),
            X.mcq('vocabulary', 'ما معنى «improve»؟', ['يحسّن / يطوّر', 'يوقف', 'ينسى', 'يبيع'], 0, 'improve = يجعل الشيء أفضل.'),
            X.fill('grammar', 'أكمل بـ (be going to) في الماضي:', 'They ____ show ten languages in one second, but the internet failed.', 'were going to', 'مع they في الماضي: were going to + مصدر.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['She', 'knew', 'that', 'the', 'world', 'would', 'be', 'ready.'], 'would + مصدر للتوقع في الماضي.'),
            X.translate('ترجم إلى الإنجليزية: «كنت أنوي الاستسلام تلك الليلة.»', 'I was going to give up that night.', 'was going to + مصدر = نية في الماضي.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Lin was about to walk on stage when the internet stopped, and that night she was going to quit — but ten years later her app was in millions of phones.', ['كانت لين على وشك الصعود إلى المنصة عندما توقف الإنترنت، وفي تلك الليلة كانت تنوي الاستسلام، لكن بعد عشر سنوات كان تطبيقها في ملايين الهواتف', 'صعدت لين إلى المنصة وقدمت التطبيق بنجاح كامل في عام 2011', 'استسلمت لين في تلك الليلة ولم تكمل تطوير التطبيق أبداً', 'توقف الإنترنت لأن التطبيق كان يعمل على عشر لغات في وقت واحد'], 0, 'was about to walk = على وشك، was going to quit = كانت تنوي الاستسلام.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'She was going to presenting a new app.', 'She was going to present a new app.', 'بعد going to يأتي المصدر بلا ing.'),
            X.writing('اكتب ثلاث جمل عن خطط كنت تنوي فعلها ولم تتحقق أو تحققت لاحقاً مستخدماً was/were going to و about to.', 14, ['going', 'about'], 'Last weekend, I was going to visit my cousin, but I had too much homework. I was about to call him when he sent me a message. We were going to meet yesterday, so we will meet next Friday.', 'was/were going to للخطة، was about to للحدث على وشك الوقوع.'),
            X.speaking('انطق الجملة موضحاً الخطتين في الماضي:', 'She was about to walk on stage when the internet stopped, and she was going to give up that night.', 'أبرز about to ثم going to.')
          ],
          homework: 'اكتب خمس جمل عن خطط كنت تنوي فعلها في الماضي (سفر، زيارة، مشروع) مستخدماً المستقبل في الماضي. ثم شاهد القصة الخامسة في B1 عند 55:01:32.'
        })
      ]
    },
    /* ================= b1-t2: الدورة الثانية — القصص 6–10 ================= */
    {
      id: 'b1-t2', slug: 'b1-cycle-2-conditionals-wishes-passive', icon: 'layers', color: '#8B5CF6',
      ar: 'الدورة الثانية: الشرط والصيغ الشرطية والمبني للمجهول', en: 'Cycle 2: Conditionals, Wishes & the Passive',
      desc: 'القصص 6–10 من الفيديو: الصابون ذو الرائحة الطيبة، الدورة التي رفضوها، أربعون دقيقة يومياً، الثلاجة الهادئة، الخريطة في الداخل — مع الشرط الصفري والشرط الثاني، و wish + الماضي البسيط، والمبني للمجهول في المضارع والماضي، والمبني للمجهول مع التام والأفعال الناقصة.',
      lessons: [
        L('الصابون ذو الرائحة الطيبة: الشرط الصفري', 'The Soap That Smelled Good: Zero Conditional', {
          story: { n: 6, t: 199673, titleEn: 'The Soap That Smelled Good', titleAr: 'الصابون ذو الرائحة الطيبة', book: 'Atomic Habits', rule: 'Zero Conditional' },
          objectives: [
            'تكوين الجملة الشرطية الصفرية: If / When + مضارع بسيط، مضارع بسيط.',
            'استخدام الشرط الصفري للحقائق العامة والعادات والنتائج الحتمية.',
            'استخدام الأمر في جملة النتيجة عند إعطاء التعليمات.',
            'التفريق بين if (إذا / إن) و when (عندما) في الحقائق العامة.'
          ],
          sections: [
            S('الشرط الصفري: دائماً صحيح', [
              'نستخدم الجملة الشرطية الصفرية (Zero Conditional) للحديث عن حقائق عامة ونتائج تحدث دائماً عندما يتحقق الشرط: If you heat ice, it melts. = إذا سخّنت الثلج، فإنه يذوب. / If the weather is hot and dry, the soap leaves the line with small cracks.',
              'التكوين: If / When + مضارع بسيط، مضارع بسيط في الجملتين. ويمكن أن تأتي النتيجة أولاً: The soap loses its color when the air is too wet. / When the mixture gets too hot, the smell changes.',
              'if و when متقاربتان هنا بمعنى «كلما / عندما»، و when تؤكد التكرار: When the soap rests for a day, the cracks disappear. أما if فتعني «إذا / إن» في كل مرة: If it rests for only three hours, the marks return.',
              'يمكن أن تكون النتيجة أمراً في التعليمات: If you want to change a habit, change the room. / If the door is open, call me. ولا نستخدم will في الشرط الصفري: (خطأ) If you heat ice, it will melt (هذه للشرط الأول) → If you heat ice, it melts. ولا نستخدم الماضي بعد if: (خطأ) If you heated ice, it melted → If you heat ice, it melts.'
            ]),
            S('قصة قصيرة: الصابون ذو الرائحة الطيبة', [
              'In a small soap factory, the owner, Maryam, cannot understand one problem. If the weather is hot and dry, the soap leaves the line with small cracks. If the air in the room is too wet, the soap loses its color. \"When the mixture gets too hot, the smell changes,\" the chemist tells her. For months, the workers try new machines. Nothing works. One afternoon, Maryam watches an old worker pour the liquid into the molds. \"He always waits,\" she notices. \"When the soap rests for a day in a cool room, the cracks disappear.\" Maryam tests the idea. If the soap rests for twenty-four hours, it comes out perfect. If it rests for only three hours, the marks return. She changes the production line. A year later, people buy the soap because it smells good and looks perfect. \"If you want to change a habit, change the room,\" Maryam says. \"When the environment changes, behavior changes.\"',
              'في مصنع صابون صغير، لا تستطيع المالكة مريم أن تفهم مشكلة واحدة. إذا كان الطقس حاراً وجافاً، يخرج الصابون من خط الإنتاج بتشققات صغيرة. وإذا كان الهواء في الغرفة رطباً جداً، يفقد الصابون لونه. تقول لها الكيميائية: «عندما يصبح الخليط ساخناً جداً، تتغير الرائحة». لأشهر، جرّب العمال آلات جديدة. لم ينجح شيء. في أحد الأيام بعد الظهر، تراقب مريم عاملاً عجوزاً يسكب السائل في القوالب. تلاحظ: «إنه ينتظر دائماً. عندما يرتاح الصابون يوماً كاملاً في غرفة باردة، تختفي التشققات». تختبر مريم الفكرة. إذا ارتاح الصابون أربعاً وعشرين ساعة، يخرج مثالياً. وإذا ارتاح ثلاث ساعات فقط، تعود العلامات. تغيّر خط الإنتاج. بعد عام، يشتري الناس الصابون لأنه ذو رائحة طيبة ويبدو مثالياً. تقول مريم: «إذا أردت أن تغيّر عادة، فغيّر الغرفة. عندما تتغير البيئة، يتغير السلوك».',
              'لاحظ: If the weather is..., the soap leaves... (if + مضارع، مضارع)، When the mixture gets..., the smell changes، When the soap rests..., the cracks disappear، If the soap rests..., it comes out، If you want..., change (أمر في النتيجة).'
            ])
          ],
          examples: [
            E('If you heat ice, it melts.', 'إذا سخّنت الثلج، فإنه يذوب.', 'حقيقة علمية → شرط صفري'),
            E('If the weather is hot and dry, the soap leaves the line with cracks.', 'إذا كان الطقس حاراً وجافاً، يخرج الصابون من الخط بتشققات.', 'if + مضارع، مضارع'),
            E('When the mixture gets too hot, the smell changes.', 'عندما يصبح الخليط ساخناً جداً، تتغير الرائحة.', 'when + مضارع، مضارع'),
            E('If you want to change a habit, change the room.', 'إذا أردت أن تغيّر عادة، فغيّر الغرفة.', 'أمر في جملة النتيجة'),
            E('If it rests for only three hours, the marks return.', 'إذا ارتاح ثلاث ساعات فقط، تعود العلامات.', 'نتيجة تحدث كل مرة')
          ],
          pron: [
            P('soap', '/soʊp/', 'سوپ', 'النهاية /oʊp/'),
            P('crack', '/kræk/', 'كراك', 'الحركة /æ/'),
            P('mixture', '/ˈmɪkstʃər/', 'مِكست-شَر', 'النبر على الأول'),
            P('chemist', '/ˈkemɪst/', 'كِ-مِست', 'النبر على الأول'),
            P('mold', '/moʊld/', 'مولد', 'النهاية /oʊld/'),
            P('environment', '/ɪnˈvaɪrənmənt/', 'إن-ڤاي-رَن-مِنت', 'النبر على الثاني')
          ],
          vocab: [
            V('soap', 'صابون', 'اسم', '/soʊp/', 'The factory makes soap with a pleasant smell.', 'يصنع المصنع صابوناً برائحة طيبة.'),
            V('factory', 'مصنع', 'اسم', '/ˈfæktri/', 'Maryam owns a small soap factory.', 'تملك مريم مصنع صابون صغيراً.'),
            V('crack', 'تشقق / شرخ', 'اسم', '/kræk/', 'The soap leaves the line with small cracks.', 'يخرج الصابون من الخط بتشققات صغيرة.'),
            V('mixture', 'خليط', 'اسم', '/ˈmɪkstʃər/', 'When the mixture gets too hot, the smell changes.', 'عندما يصبح الخليط ساخناً جداً، تتغير الرائحة.'),
            V('smell', 'رائحة / يشم', 'اسم / فعل', '/smel/', 'People buy the soap because it smells good.', 'يشتري الناس الصابون لأنه ذو رائحة طيبة.'),
            V('mold', 'قالب', 'اسم', '/moʊld/', 'The worker pours the liquid into the molds.', 'يسكب العامل السائل في القوالب.'),
            V('environment', 'بيئة / محيط', 'اسم', '/ɪnˈvaɪrənmənt/', 'When the environment changes, behavior changes.', 'عندما تتغير البيئة، يتغير السلوك.'),
            V('behavior', 'سلوك / تصرف', 'اسم', '/bɪˈheɪvjər/', 'Small changes in the room change behavior.', 'التغييرات الصغيرة في الغرفة تغير السلوك.')
          ],
          grammar: [
            G('الشرط الصفري', 'Zero Conditional', [
              'التكوين: If / When + مضارع بسيط، مضارع بسيط: If you heat ice, it melts. / When the soap rests for a day, the cracks disappear.',
              'الاستخدام: حقائق علمية وعامة، وعادات تحدث دائماً، ونتائج حتمية: If the air is too wet, the soap loses its color.',
              'يمكن أن تكون النتيجة أمراً: If you want to change a habit, change the room. و if و when متقاربتان هنا؛ when تؤكد التكرار. ولا نستخدم will: (خطأ) If you heat ice, it will melt → If you heat ice, it melts.'
            ], [
              E('If you mix red and blue, you get purple.', 'إذا خلطت الأحمر والأزرق، تحصل على البنفسجي.', 'حقيقة عامة'),
              E('When I drink coffee at night, I cannot sleep.', 'عندما أشرب القهوة ليلاً، لا أستطيع النوم.', 'عادة متكررة')
            ])
          ],
          mistakes: [
            M('If you heat ice, it will melt.', 'If you heat ice, it melts.', 'الشرط الصفري يأخذ مضارعاً بسيطاً في الجملتين لا will.'),
            M('If the air is too wet, the soap lose its color.', 'If the air is too wet, the soap loses its color.', 'الفاعل soap مفرد → loses.'),
            M('When the mixture will get too hot, the smell changes.', 'When the mixture gets too hot, the smell changes.', 'لا نستخدم will بعد when في الشرط الصفري.'),
            M('If you want to change a habit, you changed the room.', 'If you want to change a habit, change the room.', 'النتيجة هنا أمر: change.')
          ],
          dialogues: [
            DLG('مريم والكيميائية', 'في مصنع الصابون بعد ظهور التشققات.', [
              ['مريم', 'Why does the soap leave the line with cracks?', 'لماذا يخرج الصابون من الخط بتشققات؟'],
              ['الكيميائية', 'If the weather is hot and dry, the soap loses water too quickly.', 'إذا كان الطقس حاراً وجافاً، يفقد الصابون الماء بسرعة كبيرة.'],
              ['مريم', 'And what happens when the air is too wet?', 'وماذا يحدث عندما يكون الهواء رطباً جداً؟'],
              ['الكيميائية', 'When the air is too wet, the soap loses its color and smells strange.', 'عندما يكون الهواء رطباً جداً، يفقد الصابون لونه وتتغير رائحته.'],
              ['مريم', 'If the soap rests for a day in a cool room, do the cracks disappear?', 'إذا ارتاح الصابون يوماً في غرفة باردة، هل تختفي التشققات؟'],
              ['الكيميائية', 'Yes. If it rests for twenty-four hours, it comes out perfect. When the environment changes, the product changes.', 'نعم. إذا ارتاح أربعاً وعشرين ساعة، يخرج مثالياً. عندما تتغير البيئة، يتغير المنتج.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: If the air is too wet, the soap ____ its color.', ['loses', 'will lose', 'lost', 'is losing'], 0, 'شرط صفري: if + مضارع، مضارع بسيط.'),
            X.mcq('vocabulary', 'ما معنى «crack»؟', ['تشقق', 'رائحة', 'قالب', 'لون'], 0, 'crack = شق أو تشقق صغير.'),
            X.fill('grammar', 'أكمل بالشكل الصحيح من (rest) في الشرط الصفري:', 'If the soap ____ for twenty-four hours, it comes out perfect.', 'rests', 'if + مضارع بسيط مع soap المفرد → rests.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['If', 'you', 'want', 'to', 'change', 'a', 'habit,', 'change', 'the', 'room.'], 'If + مضارع، أمر في النتيجة.'),
            X.translate('ترجم إلى الإنجليزية: «إذا سخّنت الثلج، فإنه يذوب.»', 'If you heat ice, it melts.', 'شرط صفري: مضارع في الجملتين.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'If the weather is hot and dry, the soap leaves the line with small cracks, but when it rests for a day in a cool room, the cracks disappear.', ['إذا كان الطقس حاراً وجافاً يخرج الصابون بتشققات صغيرة، لكن عندما يرتاح يوماً في غرفة باردة تختفي التشققات', 'إذا كان الطقس بارداً يخرج الصابون مثالياً دون أن يرتاح', 'التشققات تظهر فقط عندما يرتاح الصابون أربعاً وعشرين ساعة', 'المصنع ينتج الصابون في غرف ساخنة دائماً'], 0, 'If the weather is... leaves، when it rests... disappear.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'If you heat ice, it will melt.', 'If you heat ice, it melts.', 'الشرط الصفري يأخذ مضارعاً بسيطاً في الجملتين.'),
            X.writing('اكتب ثلاث جمل عن حقائق عامة أو عادات يومية مستخدماً الشرط الصفري (If / When).', 12, ['if', 'when'], 'If you heat water to 100 degrees, it boils. When I drink coffee at night, I cannot sleep. If I do not review my words, I forget them quickly.', 'If / When + مضارع بسيط، مضارع بسيط.'),
            X.speaking('انطق الجملة موضحاً الحقائق:', 'If the weather is hot and dry, the soap leaves the line with cracks. When the environment changes, behavior changes.', 'أبرز الفعلين في المضارع البسيط في كل جملة.')
          ],
          homework: 'اكتب خمس جمل عن حقائق علمية أو عاداتك اليومية مستخدماً الشرط الصفري. ثم شاهد القصة السادسة في B1 عند 55:27:53.'
        }),

        L('الدورة التي رفضوها: الشرط الثاني', 'The Course They Refused: Second Conditional', {
          story: { n: 7, t: 203052, titleEn: 'The Course They Refused', titleAr: 'الدورة التي رفضوها', book: 'Mindset', rule: 'Second Conditional' },
          objectives: [
            'تكوين الجملة الشرطية الثانية: If + ماضٍ بسيط، would + مصدر.',
            'استخدام الشرط الثاني لمواقف خيالية أو غير محتملة في الحاضر أو المستقبل.',
            'استخدام were مع جميع الفاعلين (If I were you...) وإعطاء النصائح.',
            'التمييز بين الشرط الأول (ممكن) والشرط الثاني (خيالي).'
          ],
          sections: [
            S('الشرط الثاني: لو... لفعلت', [
              'نستخدم الجملة الشرطية الثانية (Second Conditional) لموقف خيالي أو غير حقيقي في الحاضر أو المستقبل، أو موقف مستبعد الحدوث: If the course were easy, everyone would sign up. = لو كانت الدورة سهلة، لسجّل الجميع فيها (لكنها ليست سهلة). / If I had more time, I would learn the piano.',
              'التكوين: If + الماضي البسيط، would + مصدر. ويمكن تقديم النتيجة: Everyone would sign up if the course were easy. / I would learn the piano if I had more time.',
              'مع الفعل be نستخدم were مع جميع الفاعلين في الأسلوب الرسمي: If I were you, I would try again. / If Professor Amin were stricter, people would take him seriously. (was مقبولة في المحادثة).',
              'لا نستخدم would داخل جملة الشرط بعد if: (خطأ) If I would have more time, I would learn → If I had more time, I would learn. ولا نستخدم المضارع بعد if في الشرط الثاني: (خطأ) If I have more time, I would learn → If I had more time, I would learn. نصيحة مشهورة: If I were you, I would... = لو كنت مكانك، لَـ...'
            ]),
            S('قصة قصيرة: الدورة التي رفضوها', [
              'Every year, a small college offers a special course called \"Learning How to Learn.\" The rules are simple: students have to teach a difficult lesson to the class and then write about their mistakes. Every year, fewer students join. \"If the course were easy, everyone would sign up,\" the dean says. \"If Professor Amin were friendlier, people would take his course,\" a student writes in the newspaper. But Amin refuses to change. \"If I made it easier, they would learn nothing important,\" he answers. One year, a shy girl named Hala joins. On her first day, she cannot explain a grammar rule, and she cries after class. \"I would quit if I were you,\" a friend tells her. Hala does not quit. \"If I stopped trying every time I failed, I would never learn anything,\" she says. She practices every night. At the end of the term, she is the best teacher in the class. Next year, fifty students sign up for the course.',
              'كل عام، تقدّم كلية صغيرة دورة خاصة اسمها «تعلّم كيف تتعلم». القواعد بسيطة: على الطلاب أن يشرحوا درساً صعباً للصف ثم يكتبوا عن أخطائهم. كل عام، ينضم عدد أقل من الطلاب. يقول العميد: «لو كانت الدورة سهلة، لسجّل الجميع فيها». ويكتب طالب في الصحيفة: «لو كان الأستاذ أمين أودّ، لاختار الناس دورته». لكن أمين يرفض التغيير. يجيب: «لو جعلتها أسهل، لما تعلموا شيئاً مهماً». في إحدى السنوات، تنضم فتاة خجولة اسمها هالة. في يومها الأول، لا تستطيع شرح قاعدة نحوية، فتبكي بعد الحصة. تقول لها صديقتها: «لو كنت مكانك لاستسلمت». لا تستسلم هالة. تقول: «لو توقفت عن المحاولة كلما فشلت، لما تعلمت شيئاً أبداً». تتدرب كل ليلة. في نهاية الفصل، تكون أفضل معلمة في الصف. وفي العام التالي، يسجّل خمسون طالباً في الدورة.',
              'لاحظ: If the course were easy, everyone would sign up / If Professor Amin were friendlier, people would take / If I made it easier, they would learn / I would quit if I were you / If I stopped trying..., I would never learn — كلها If + ماضٍ بسيط، would + مصدر.'
            ])
          ],
          examples: [
            E('If the course were easy, everyone would sign up.', 'لو كانت الدورة سهلة، لسجّل الجميع فيها.', 'خيال في الحاضر → شرط ثانٍ'),
            E('If Professor Amin were friendlier, people would take his course.', 'لو كان الأستاذ أمين أودّ، لاختار الناس دورته.', 'were مع الفاعل المفرد'),
            E('If I had more time, I would learn the piano.', 'لو كان لديّ وقت أكثر، لتعلمت العزف على البيانو.', 'If + ماضٍ بسيط، would + مصدر'),
            E('I would quit if I were you.', 'لو كنت مكانك لاستسلمت.', 'نصيحة بصيغة الشرط الثاني'),
            E('If I stopped trying, I would never learn anything.', 'لو توقفت عن المحاولة، لما تعلمت شيئاً أبداً.', 'نتيجة خيالية في المستقبل')
          ],
          pron: [
            P('course', '/kɔːrs/', 'كورس', 'النهاية /ɔːrs/'),
            P('refuse', '/rɪˈfjuːz/', 'رِ-فيوز', 'النبر على الثاني'),
            P('dean', '/diːn/', 'دين', 'الحركة /iː/ طويلة'),
            P('friendlier', '/ˈfrendliər/', 'فرِند-لي-أر', 'النبر على الأول'),
            P('shy', '/ʃaɪ/', 'شاي', 'الحركة /aɪ/'),
            P('term', '/tɜːrm/', 'تِرم', 'الحركة /ɜːr/')
          ],
          vocab: [
            V('college', 'كلية', 'اسم', '/ˈkɑːlɪdʒ/', 'A small college offers a special course every year.', 'تقدّم كلية صغيرة دورة خاصة كل عام.'),
            V('course', 'دورة', 'اسم', '/kɔːrs/', 'Fewer students join the course every year.', 'ينضم عدد أقل من الطلاب إلى الدورة كل عام.'),
            V('sign up', 'يسجّل / يشترك', 'فعل مركب', '/saɪn ʌp/', 'If the course were easy, everyone would sign up.', 'لو كانت الدورة سهلة، لسجّل الجميع فيها.'),
            V('dean', 'عميد', 'اسم', '/diːn/', 'The dean thinks the course is hard by design.', 'يرى العميد أن الدورة صعبة عن قصد.'),
            V('refuse', 'يرفض', 'فعل', '/rɪˈfjuːz/', 'Amin refuses to make the course easier.', 'يرفض أمين أن يجعل الدورة أسهل.'),
            V('friendlier', 'أودّ / ألطف', 'صفة (مقارنة)', '/ˈfrendliər/', 'If Professor Amin were friendlier, people would take his course.', 'لو كان الأستاذ أمين أودّ، لاختار الناس دورته.'),
            V('quit', 'يستسلم / يتوقف', 'فعل', '/kwɪt/', 'I would quit if I were you.', 'لو كنت مكانك لاستسلمت.'),
            V('term', 'فصل دراسي', 'اسم', '/tɜːrm/', 'At the end of the term, she is the best teacher.', 'في نهاية الفصل الدراسي، تكون أفضل معلمة.')
          ],
          grammar: [
            G('الشرط الثاني', 'Second Conditional', [
              'التكوين: If + الماضي البسيط، would + مصدر: If the course were easy, everyone would sign up. / If I had more time, I would learn the piano.',
              'الاستخدام: مواقف خيالية أو غير حقيقية في الحاضر أو المستقبل: If Professor Amin were friendlier, people would take his course. / If I stopped trying, I would never learn.',
              'مع be نستخدم were مع جميع الفاعلين: If I were you, I would try again. ولا نستخدم would بعد if: (خطأ) If I would have time, I would learn → If I had time, I would learn.'
            ], [
              E('If I were rich, I would travel the world.', 'لو كنت غنياً، لسافرت حول العالم.', 'خيال في الحاضر'),
              E('What would you do if you won a million dollars?', 'ماذا ستفعل لو ربحت مليون دولار؟', 'سؤال بالشرط الثاني')
            ])
          ],
          mistakes: [
            M('If I would have more time, I would learn the piano.', 'If I had more time, I would learn the piano.', 'لا نستخدم would في جملة الشرط بعد if.'),
            M('If the course is easy, everyone would sign up.', 'If the course were easy, everyone would sign up.', 'الشرط الثاني: if + ماضٍ بسيط (were).'),
            M('If I was you, I would try again.', 'If I were you, I would try again.', 'في النصيحة الرسمية نستخدم were مع I.'),
            M('If I stopped trying, I will never learn anything.', 'If I stopped trying, I would never learn anything.', 'النتيجة في الشرط الثاني: would + مصدر.')
          ],
          dialogues: [
            DLG('هالة وصديقتها', 'بعد أول حصة لهالة في دورة «تعلّم كيف تتعلم».', [
              ['الصديقة', 'You cried after class. I would quit if I were you.', 'لقد بكيتِ بعد الحصة. لو كنت مكانك لاستسلمت.'],
              ['هالة', 'If I stopped trying every time I failed, I would never learn anything.', 'لو توقفت عن المحاولة كلما فشلت، لما تعلمت شيئاً أبداً.'],
              ['الصديقة', 'But teaching a difficult lesson in front of the whole class is scary!', 'لكن شرح درس صعب أمام الصف كله مخيف!'],
              ['هالة', 'If it were easy, everyone would sign up. That is why the course is useful.', 'لو كان سهلاً، لسجّل الجميع فيه. لهذا السبب الدورة مفيدة.'],
              ['الصديقة', 'What would you do if you failed again next week?', 'ماذا ستفعلين لو فشلتِ مرة أخرى الأسبوع القادم؟'],
              ['هالة', 'If I failed again, I would ask Professor Amin for advice and try a different way. I would not quit.', 'لو فشلت مرة أخرى، لطلبت نصيحة الأستاذ أمين وجرّبت طريقة مختلفة. لن أستسلم.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: If I ____ more time, I would learn the piano.', ['had', 'have', 'will have', 'would have'], 0, 'شرط ثانٍ: if + ماضٍ بسيط had.'),
            X.mcq('vocabulary', 'ما معنى «refuse»؟', ['يرفض', 'يوافق', 'يشرح', 'يسجّل'], 0, 'refuse = يرفض فعل شيء.'),
            X.fill('grammar', 'أكمل بالشكل الصحيح من (be) في الشرط الثاني:', 'If the course ____ easy, everyone would sign up.', 'were', 'مع be في الشرط الثاني نستخدم were.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['If', 'I', 'were', 'you,', 'I', 'would', 'try', 'again.'], 'If I were you, I would + مصدر.'),
            X.translate('ترجم إلى الإنجليزية: «لو كان لديّ وقت أكثر، لسافرت حول العالم.»', 'If I had more time, I would travel the world.', 'If + ماضٍ بسيط، would + مصدر.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'If Professor Amin were friendlier, people would take his course, but if he made it easier, they would learn nothing important.', ['لو كان الأستاذ أمين أودّ لاختار الناس دورته، لكن لو جعلها أسهل لما تعلموا شيئاً مهماً', 'الأستاذ أمين أودّ من الجميع ولذلك دورته سهلة جداً', 'لو جعل الأستاذ أمين الدورة أصعب لسجّل فيها عدد أكبر من الطلاب', 'الطلاب يسجّلون في الدورة لأنها سهلة وممتعة'], 0, 'were friendlier → would take، made it easier → would learn.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'If I would have more time, I would learn the piano.', 'If I had more time, I would learn the piano.', 'لا نستخدم would بعد if في جملة الشرط.'),
            X.writing('اكتب ثلاث جمل عن مواقف خيالية تتمناها مستخدماً الشرط الثاني.', 12, ['if', 'would'], 'If I had a million dollars, I would build a small library in my town. If I were taller, I would play basketball. If I spoke English fluently, I would travel alone to London.', 'If + ماضٍ بسيط، would + مصدر.'),
            X.speaking('انطق الجملة موضحاً النصيحة:', 'If I were you, I would not quit. If I stopped trying every time I failed, I would never learn anything.', 'أبرز were في جملة الشرط و would في النتيجة.')
          ],
          homework: 'اكتب خمس جمل خيالية عن نفسك وعالم أفضل مستخدماً الشرط الثاني. ثم شاهد القصة السابعة في B1 عند 56:24:12.'
        }),

        L('أربعون دقيقة يومياً: wish + الماضي البسيط', '40 Minutes a Day: wish + Past Simple', {
          story: { n: 8, t: 204629, titleEn: '40 Minutes a Day', titleAr: 'أربعون دقيقة يومياً', book: 'The First 20 Hours', rule: 'wish + Past Simple' },
          objectives: [
            'استخدام wish + الماضي البسيط للتعبير عن التمني أو الندم على وضع في الحاضر.',
            'استخدام wish + were / was و wish + could + مصدر.',
            'استخدام wish + had + التصريف الثالث للندم على الماضي (مقدمة مبسطة).',
            'صياغة جمل wish بشكل صحيح دون will أو مضارع بعد wish.'
          ],
          sections: [
            S('wish + الماضي: أتمنى لو...', [
              'نستخدم wish + الماضي البسيط للتعبير عن التمني أو الندم على وضع في الحاضر ليس كما نريد: I wish I had more free time. = أتمنى لو كان لديّ وقت حر أكثر (وليس لديّ). / I wish I spoke English fluently. = أتمنى لو كنت أتحدث الإنجليزية بطلاقة.',
              'التكوين: wish + فاعل + ماضٍ بسيط. مع be: I wish I were taller / she were here (were مع جميع الفاعلين في الأسلوب الرسمي، و was مقبولة في المحادثة). ومع could: I wish I could play the piano = أتمنى لو كنت أستطيع العزف.',
              'للحديث عن الندم على الماضي نستخدم wish + had + التصريف الثالث: I wish I had started ten years ago. = أتمنى لو كنت بدأت قبل عشر سنوات (لكنني لم أبدأ). / She wishes she had studied harder.',
              'لا نستخدم المضارع أو will بعد wish: (خطأ) I wish I have more time → I wish I had more time. (خطأ) I wish I will be rich → I wish I were rich. (خطأ) I wish I can fly → I wish I could fly. ولاحظ الفرق: Wish is used for unreal desires; hope + present is used for real possibilities.'
            ]),
            S('قصة قصيرة: أربعون دقيقة يومياً', [
              'Sami worked in the same small office for twelve years. Every evening, he sat on his sofa and said the same words: \"I wish I had a more interesting job. I wish I spoke better English. I wish I had time to learn something new.\" His sister, Rania, was a painter. She had two children and a busy job, but she practiced the piano for forty minutes every night. \"I wish you could see yourself,\" she said one day. \"You wish for things, but wishes do not practice.\" Sami was angry for a minute. Then he laughed. \"If I had forty minutes a day, I would practice something too.\" Rania gave him a simple plan: forty minutes of English every morning before work. At first, it was hard. He wished he did not have to wake up earlier. He wished he remembered new words more easily. But after three months, he could read a short story without a dictionary. At the end of the year, he gave a ten-minute presentation in English. \"I wish I had started ten years ago,\" he told his colleagues. \"But I am glad I did not wait ten more.\"',
              'كان سامي يعمل في المكتب الصغير نفسه منذ اثني عشر عاماً. كل مساء، كان يجلس على أريكته ويقول الكلمات نفسها: «أتمنى لو كانت لديّ وظيفة أكثر إثارة للاهتمام. أتمنى لو كنت أتحدث الإنجليزية أفضل. أتمنى لو كان لديّ وقت لتعلم شيء جديد». كانت أخته رانيا رسامة. كان لديها طفلان ووظيفة مزدحمة، لكنها كانت تتدرب على البيانو أربعين دقيقة كل ليلة. قالت له في أحد الأيام: «أتمنى لو كنت ترى نفسك. أنت تتمنى أشياء، لكن الأمنيات لا تتدرّب». غضب سامي لدقيقة. ثم ضحك. قال: «لو كان لديّ أربعون دقيقة يومياً، لتدرّبت على شيء أنا الآخر». أعطته رانيا خطة بسيطة: أربعون دقيقة من الإنجليزية كل صباح قبل العمل. في البداية، كان الأمر صعباً. كان يتمنى لو لم يكن عليه الاستيقاظ مبكراً. كان يتمنى لو كان يتذكر الكلمات الجديدة بسهولة أكبر. لكن بعد ثلاثة أشهر، استطاع قراءة قصة قصيرة دون قاموس. في نهاية العام، قدّم عرضاً لمدة عشر دقائق بالإنجليزية. قال لزملائه: «أتمنى لو كنت بدأت قبل عشر سنوات. لكنني سعيد لأنني لم أنتظر عشر سنوات أخرى».',
              'لاحظ: I wish I had a more interesting job / I wish I spoke better English / I wish I had time (wish + ماضٍ بسيط)، I wish you could see yourself (could)، He wished he did not have to... / He wished he remembered... (wish في الماضي)، I wish I had started ten years ago (wish + had + التصريف الثالث).'
            ])
          ],
          examples: [
            E('I wish I had more free time.', 'أتمنى لو كان لديّ وقت حر أكثر.', 'wish + ماضٍ بسيط'),
            E('I wish I spoke English fluently.', 'أتمنى لو كنت أتحدث الإنجليزية بطلاقة.', 'wish + ماضٍ بسيط لفعل'),
            E('I wish I could see myself the way you do.', 'أتمنى لو كنت أرى نفسي كما تراني.', 'wish + could + مصدر'),
            E('I wish I were a morning person.', 'أتمنى لو كنت من محبي الصباح.', 'were مع wish'),
            E('I wish I had started ten years ago.', 'أتمنى لو كنت بدأت قبل عشر سنوات.', 'ندم على الماضي: had + التصريف الثالث')
          ],
          pron: [
            P('sofa', '/ˈsoʊfə/', 'سو-فَ', 'النبر على الأول'),
            P('painter', '/ˈpeɪntər/', 'پَيْن-تَر', 'النبر على الأول'),
            P('practise', '/ˈpræktɪs/', 'پراك-تِس', 'النبر على الأول'),
            P('colleague', '/ˈkɑːliːɡ/', 'كا-ليگ', 'النبر على الأول'),
            P('presentation', '/ˌprezənˈteɪʃn/', 'پرِ-زَن-تَيْ-شِن', 'النبر على الثالث'),
            P('dictionary', '/ˈdɪkʃəneri/', 'دِك-شَ-نِ-ري', 'النبر على الأول')
          ],
          vocab: [
            V('sofa', 'أريكة', 'اسم', '/ˈsoʊfə/', 'Every evening, Sami sat on his sofa and wished for a new life.', 'كل مساء، كان سامي يجلس على أريكته ويتمنى حياة جديدة.'),
            V('painter', 'رسام / رسامة', 'اسم', '/ˈpeɪntər/', 'His sister Rania was a painter.', 'كانت أخته رانيا رسامة.'),
            V('practise', 'يتدرب', 'فعل', '/ˈpræktɪs/', 'She practised the piano for forty minutes every night.', 'كانت تتدرب على البيانو أربعين دقيقة كل ليلة.'),
            V('wish', 'يتمنى', 'فعل', '/wɪʃ/', 'I wish I had time to learn something new.', 'أتمنى لو كان لديّ وقت لتعلم شيء جديد.'),
            V('colleague', 'زميل عمل', 'اسم', '/ˈkɑːliːɡ/', 'He told his colleagues about his year of practice.', 'أخبر زملاءه عن عامه من التدريب.'),
            V('presentation', 'عرض تقديمي', 'اسم', '/ˌprezənˈteɪʃn/', 'At the end of the year, he gave a ten-minute presentation in English.', 'في نهاية العام، قدّم عرضاً لمدة عشر دقائق بالإنجليزية.'),
            V('dictionary', 'قاموس', 'اسم', '/ˈdɪkʃəneri/', 'After three months, he could read a story without a dictionary.', 'بعد ثلاثة أشهر، استطاع قراءة قصة دون قاموس.'),
            V('fluently', 'بطلاقة', 'ظرف', '/ˈfluːəntli/', 'I wish I spoke English fluently.', 'أتمنى لو كنت أتحدث الإنجليزية بطلاقة.')
          ],
          grammar: [
            G('wish + الماضي البسيط', 'wish + Past Simple', [
              'التمني في الحاضر: wish + ماضٍ بسيط: I wish I had more time. / I wish I spoke English fluently. / I wish I were taller.',
              'مع could: I wish I could play the piano. وللندم على الماضي: wish + had + التصريف الثالث: I wish I had started ten years ago.',
              'لا نستخدم المضارع أو will بعد wish: (خطأ) I wish I have more time → I wish I had more time. (خطأ) I wish I can fly → I wish I could fly.'
            ], [
              E('I wish I did not have to wake up early.', 'أتمنى لو لم يكن عليّ الاستيقاظ مبكراً.', 'نفي wish + ماضٍ بسيط'),
              E('She wishes she had studied harder.', 'تتمنى لو كانت قد درست أكثر.', 'ندم على الماضي')
            ])
          ],
          mistakes: [
            M('I wish I have more free time.', 'I wish I had more free time.', 'بعد wish نستخدم الماضي البسيط للتمني في الحاضر.'),
            M('I wish I can speak English fluently.', 'I wish I could speak English fluently.', 'بعد wish نستخدم could لا can.'),
            M('I wish I will start earlier.', 'I wish I had started earlier.', 'الندم على الماضي: wish + had + التصريف الثالث.'),
            M('I wish I was not so busy at work.', 'I wish I were not so busy at work.', 'في الأسلوب الرسمي: wish + I were.')
          ],
          dialogues: [
            DLG('سامي ورانيا', 'في مساء عادي بعد أن أخبرها سامي بأمنياته.', [
              ['سامي', 'I wish I had a more interesting job. I wish I spoke better English.', 'أتمنى لو كانت لديّ وظيفة أكثر إثارة. أتمنى لو كنت أتحدث الإنجليزية أفضل.'],
              ['رانيا', 'You wish for things every evening, Sami. But wishes do not practise.', 'أنت تتمنى أشياء كل مساء يا سامي. لكن الأمنيات لا تتدرّب.'],
              ['سامي', 'If I had forty minutes a day, I would practise something too.', 'لو كان لديّ أربعون دقيقة يومياً، لتدرّبت على شيء أنا الآخر.'],
              ['رانيا', 'You do have forty minutes: every morning before work. I wish you could see how close your goal is.', 'لديك بالفعل أربعون دقيقة: كل صباح قبل العمل. أتمنى لو كنت ترى كم هدفك قريب.'],
              ['سامي', 'I wish I did not have to wake up earlier. But I will try for one month.', 'أتمنى لو لم يكن عليّ الاستيقاظ أبكر. لكنني سأحاول لمدة شهر.'],
              ['رانيا', 'One month will become a habit. Later you will say: I wish I had started ten years ago — but I am glad I started now.', 'شهر واحد سيصبح عادة. لاحقاً ستقول: أتمنى لو كنت بدأت قبل عشر سنوات — لكنني سعيد لأنني بدأت الآن.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: I wish I ____ more free time to practise English.', ['had', 'have', 'will have', 'am having'], 0, 'wish + ماضٍ بسيط للتمني في الحاضر.'),
            X.mcq('vocabulary', 'ما معنى «colleague»؟', ['زميل عمل', 'مدير', 'جار', 'طالب'], 0, 'colleague = زميل في العمل.'),
            X.fill('grammar', 'أكمل بـ (can) بالشكل الصحيح بعد wish:', 'I wish I ____ play the piano like my sister.', 'could', 'بعد wish نستخدم could لا can.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['I', 'wish', 'I', 'spoke', 'English', 'fluently.'], 'wish + فاعل + ماضٍ بسيط.'),
            X.translate('ترجم إلى الإنجليزية: «أتمنى لو كنت بدأت قبل عشر سنوات.»', 'I wish I had started ten years ago.', 'الندم على الماضي: wish + had + التصريف الثالث.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Sami wished he had a more interesting job and wished he spoke better English, but his sister told him that wishes do not practise.', ['كان سامي يتمنى وظيفة أكثر إثارة وأن يتحدث الإنجليزية أفضل، لكن أخته أخبرته أن الأمنيات لا تتدرّب', 'كان سامي راضياً عن وظيفته وإنجليزيته ولم يتمنَّ شيئاً', 'أخت سامي طلبت منه أن يتوقف عن العمل ويتعلم البيانو', 'سامي تدرّب على البيانو أربعين دقيقة كل ليلة بدلاً من أخته'], 0, 'wished he had / wished he spoke = تمنٍّ في الماضي، wishes do not practise = الأمنيات لا تتدرّب.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'I wish I have more free time.', 'I wish I had more free time.', 'بعد wish نستخدم الماضي البسيط.'),
            X.writing('اكتب ثلاث جمل عن أشياء تتمنى تغييرها في حياتك مستخدماً wish + الماضي البسيط.', 12, ['wish'], 'I wish I lived near the sea. I wish I did not have to wake up early on Mondays. I wish I could play the guitar, so I am going to practise for forty minutes every day.', 'wish + ماضٍ بسيط للتمني في الحاضر.'),
            X.speaking('انطق الجملة موضحاً التمني:', 'I wish I spoke English fluently, and I wish I had started ten years ago.', 'أبرز spoke و had started.')
          ],
          homework: 'اكتب خمس جمل عن أمنياتك في الحاضر وندم على الماضي مستخدماً wish + الماضي البسيط و wish + had. ثم شاهد القصة الثامنة في B1 عند 56:50:29.'
        }),

        L('الثلاجة الهادئة: المبني للمجهول (المضارع والماضي البسيط)', 'The Quiet Fridge: Passive (Present & Past Simple)', {
          story: { n: 9, t: 206142, titleEn: 'The Quiet Fridge', titleAr: 'الثلاجة الهادئة', book: 'Atomic Habits', rule: 'Passive (Present & Past Simple)' },
          objectives: [
            'تكوين المبني للمجهول في المضارع البسيط: am / is / are + التصريف الثالث.',
            'تكوين المبني للمجهول في الماضي البسيط: was / were + التصريف الثالث.',
            'تحويل الجملة من المعلوم إلى المجهول مع by عند الحاجة.',
            'استخدام المجهول في التقارير والأخبار والوصف العلمي.'
          ],
          sections: [
            S('المبني للمجهول: من فعلها؟', [
              'نستخدم المبني للمجهول (Passive) عندما يكون المفعول أو الحدث أهم من الفاعل: every sound is recorded in the lab. = يُسجَّل كل صوت في المختبر. / Thirty homes were visited during the night. = زُور ثلاثون منزلاً خلال الليل.',
              'التكوين في المضارع البسيط: am / is / are + التصريف الثالث: The fridge is tested in a special room. / The sounds are recorded at night. وفي الماضي البسيط: was / were + التصريف الثالث: A complaint was received last week. / Thirty homes were visited.',
              'تحويل الجملة: الفاعل في المعلوم يصبح مفعولاً به بعد by (وغالباً يُحذف): Active: Layla designed a simple change. → Passive: A simple change was designed by Layla. / Active: Engineers test the fridge. → Passive: The fridge is tested by engineers.',
              'by تُستخدم فقط عند الحاجة لمعرفة من فعل: The problem was studied by a young engineer. أما إذا كان الفاعل غير مهم أو مجهولاً نحذفه: The sound was replaced by a soft light. ولا ننسى التصريف الثالث: (خطأ) was write → was written / (خطأ) is check → is checked.'
            ]),
            S('قصة قصيرة: الثلاجة الهادئة', [
              'In a small office, a strange complaint is received every week. \"Our refrigerator is too noisy,\" people write. A young engineer named Layla is asked to study the problem. Thirty homes are visited, and every fridge is recorded during the night. The data is checked by a team of doctors. They find something surprising. The fridges are not the real problem; the short beeps are. A short beep is heard in 80% of the homes at night, and people wake up without remembering why. Layla designs a simple change. The sound is replaced by a soft light. \"If the light is on, you know that the door is open,\" she explains. The new fridges are tested for six months. Fewer people complain, and the quiet fridges are praised in the news. \"A habit is changed when the environment is changed,\" Layla says. \"Sometimes, a small light is more useful than a loud sound.\"',
              'في مكتب صغير، تُستقبل شكوى غريبة كل أسبوع. يكتب الناس: «ثلاجتنا مزعجة جداً». تُطلب من مهندسة شابة اسمها ليلى دراسة المشكلة. يُزار ثلاثون منزلاً، وتُسجَّل كل ثلاجة خلال الليل. تُفحص البيانات من فريق من الأطباء. يجدون شيئاً مثيراً للدهشة. الثلاجات ليست المشكلة الحقيقية؛ بل الصفارات القصيرة. تُسمع صفارة قصيرة في 80% من المنازل ليلاً، ويستيقظ الناس دون أن يتذكروا السبب. تصمم ليلى تغييراً بسيطاً. يُستبدل الصوت بضوء خفيف. تشرح: «إذا كان الضوء مضاءً، تعرف أن الباب مفتوح». تُختبر الثلاجات الجديدة ستة أشهر. يشكو عدد أقل من الناس، وتُمدح الثلاجات الهادئة في الأخبار. تقول ليلى: «تتغير العادة عندما تتغير البيئة. أحياناً، ضوء صغير مفيد أكثر من صوت عالٍ».',
              'لاحظ: is received / is asked / are visited / is recorded / is checked / are tested (مضارع بسيط مجهول: is/are + التصريف الثالث)، was replaced / were praised (ماضي بسيط مجهول: was/were + التصريف الثالث)، by a team of doctors (by + الفاعل).'
            ])
          ],
          examples: [
            E('A strange complaint is received every week.', 'تُستقبل شكوى غريبة كل أسبوع.', 'مضارع بسيط مجهول: is + التصريف الثالث'),
            E('Every fridge is recorded during the night.', 'تُسجَّل كل ثلاجة خلال الليل.', 'is + التصريف الثالث'),
            E('Thirty homes were visited by a young engineer.', 'زُور ثلاثون منزلاً من مهندسة شابة.', 'ماضي بسيط مجهول: were + التصريف الثالث'),
            E('The sound was replaced by a soft light.', 'استُبدل الصوت بضوء خفيف.', 'was + التصريف الثالث + by'),
            E('The quiet fridges were praised in the news.', 'مُدحت الثلاجات الهادئة في الأخبار.', 'were + التصريف الثالث')
          ],
          pron: [
            P('fridge', '/frɪdʒ/', 'فرِج', 'الحركة /ɪ/ قصيرة'),
            P('refrigerator', '/rɪˈfrɪdʒəreɪtər/', 'رِ-فرِ-جَ-رَيْ-تَر', 'النبر على الثاني'),
            P('complaint', '/kəmˈpleɪnt/', 'كَم-پلَيْنْت', 'النبر على الثاني'),
            P('noisy', '/ˈnɔɪzi/', 'نوي-زي', 'النبر على الأول'),
            P('beep', '/biːp/', 'بيب', 'الحركة /iː/ طويلة'),
            P('engineer', '/ˌendʒɪˈnɪr/', 'إن-جِ-نير', 'النبر على الأخير')
          ],
          vocab: [
            V('fridge', 'ثلاجة', 'اسم', '/frɪdʒ/', 'Our fridge is too noisy at night.', 'ثلاجتنا مزعجة جداً في الليل.'),
            V('complaint', 'شكوى', 'اسم', '/kəmˈpleɪnt/', 'A strange complaint is received every week.', 'تُستقبل شكوى غريبة كل أسبوع.'),
            V('noisy', 'مزعج / صاخب', 'صفة', '/ˈnɔɪzi/', 'People wrote that their refrigerator was too noisy.', 'كتب الناس أن ثلاجتهم مزعجة جداً.'),
            V('beep', 'صفير قصير', 'اسم', '/biːp/', 'A short beep is heard in 80% of the homes.', 'تُسمع صفارة قصيرة في 80% من المنازل.'),
            V('record', 'يسجّل', 'فعل', '/rɪˈkɔːrd/', 'Every fridge is recorded during the night.', 'تُسجَّل كل ثلاجة خلال الليل.'),
            V('replace', 'يستبدل', 'فعل', '/rɪˈpleɪs/', 'The sound was replaced by a soft light.', 'استُبدل الصوت بضوء خفيف.'),
            V('praise', 'يمدح / يثني على', 'فعل', '/preɪz/', 'The quiet fridges were praised in the news.', 'مُدحت الثلاجات الهادئة في الأخبار.'),
            V('habit', 'عادة', 'اسم', '/ˈhæbɪt/', 'A habit is changed when the environment is changed.', 'تتغير العادة عندما تتغير البيئة.')
          ],
          grammar: [
            G('المبني للمجهول (المضارع والماضي البسيط)', 'Passive (Present & Past Simple)', [
              'المضارع البسيط المجهول: am / is / are + التصريف الثالث: A complaint is received. / The fridges are tested.',
              'الماضي البسيط المجهول: was / were + التصريف الثالث: Thirty homes were visited. / The sound was replaced by a soft light.',
              'التحويل من المعلوم: الفاعل → بعد by (وغالباً يُحذف): Layla designed a change → A change was designed by Layla. والتصريف الثالث دائماً: (خطأ) was write → was written.'
            ], [
              E('The room is cleaned every morning.', 'تُنظَّف الغرفة كل صباح.', 'مضارع بسيط مجهول'),
              E('The letter was sent yesterday.', 'أُرسلت الرسالة بالأمس.', 'ماضي بسيط مجهول')
            ])
          ],
          mistakes: [
            M('A complaint is receive every week.', 'A complaint is received every week.', 'المجهول: is + التصريف الثالث received.'),
            M('Thirty homes was visited during the night.', 'Thirty homes were visited during the night.', 'homes جمع → were.'),
            M('The sound was replace by a soft light.', 'The sound was replaced by a soft light.', 'was + التصريف الثالث replaced.'),
            M('The fridges are test for six months.', 'The fridges are tested for six months.', 'are + التصريف الثالث tested.')
          ],
          dialogues: [
            DLG('ليلى وفريق الأطباء', 'في اجتماع بعد تحليل التسجيلات الليلية.', [
              ['الطبيب', 'Layla, how were the thirty homes chosen?', 'ليلى، كيف اختيرت المنازل الثلاثون؟'],
              ['ليلى', 'They were chosen from a list of customers, and every fridge was recorded for two nights.', 'اختيرت من قائمة الزبائن، وسُجّلت كل ثلاجة لليلتين.'],
              ['الطبيب', 'And what was found in the recordings?', 'وماذا وُجد في التسجيلات؟'],
              ['ليلى', 'A short beep is heard in 80% of the homes, and people wake up without remembering why.', 'تُسمع صفارة قصيرة في 80% من المنازل، ويستيقظ الناس دون أن يتذكروا السبب.'],
              ['الطبيب', 'So what will you do about the beeps?', 'إذن ماذا ستفعلين بشأن الصفارات؟'],
              ['ليلى', 'The sound is replaced by a soft light in the new design. The new fridges are tested for six months, and the results are checked every week.', 'استُبدل الصوت بضوء خفيف في التصميم الجديد. تُختبر الثلاجات الجديدة ستة أشهر، وتُفحص النتائج كل أسبوع.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: Every fridge ____ during the night in the study.', ['is recorded', 'are recorded', 'records', 'recorded'], 0, 'مضارع بسيط مجهول: is + التصريف الثالث.'),
            X.mcq('vocabulary', 'ما معنى «praise»؟', ['يمدح / يثني على', 'ينتقد', 'يشتري', 'ينسى'], 0, 'praise = يمدح شخصاً أو شيئاً.'),
            X.fill('grammar', 'أكمل بالمبني للمجهول للفعل (visit):', 'Thirty homes ____ during the night.', 'were visited', 'ماضي بسيط مجهول: were + التصريف الثالث.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['The', 'sound', 'was', 'replaced', 'by', 'a', 'soft', 'light.'], 'was + التصريف الثالث + by.'),
            X.translate('ترجم إلى الإنجليزية: «تُفحص البيانات من فريق من الأطباء.»', 'The data is checked by a team of doctors.', 'مضارع بسيط مجهول: is + التصريف الثالث.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'A short beep is heard in 80% of the homes at night, so the sound is replaced by a soft light in the new fridges.', ['تُسمع صفارة قصيرة في 80% من المنازل ليلاً، لذلك استُبدل الصوت بضوء خفيف في الثلاجات الجديدة', 'الثمانون ثلاجة الجديدة صُوّرت في الأخبار ليلاً', '80% من الناس يستيقظون لأنهم يفتحون أبواب الثلاجات', 'الضوء الخفيف هو سبب الصفارات القصيرة في الثلاجات القديمة'], 0, 'is heard = تُسمع، is replaced = استُبدل، by a soft light = بضوء خفيف.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'Thirty homes was visited during the night.', 'Thirty homes were visited during the night.', 'homes جمع → were + التصريف الثالث.'),
            X.writing('اكتب ثلاث جمل عن عملية تتم في مدرستك أو مدينتك مستخدماً المبني للمجهول في المضارع والماضي البسيط.', 14, ['is', 'were'], 'The classrooms are cleaned every afternoon. Last year, a new library was built near our school. The windows were painted blue, and the garden is watered by the students.', 'المجهول: is/are + التصريف الثالث، was/were + التصريف الثالث.'),
            X.speaking('انطق الجملة موضحاً المبني للمجهول:', 'A short beep is heard in 80% of the homes at night, and the sound was replaced by a soft light.', 'أبرز is heard و was replaced.')
          ],
          homework: 'اكتب خمس جمل عن أشياء تُصنع أو تُستخدم في مدينتك مستخدماً المبني للمجهول في المضارع والماضي. ثم شاهد القصة التاسعة في B1 عند 57:15:42.'
        }),

        L('الخريطة في الداخل: المبني للمجهول (التام والنواقص)', 'The Map Inside: Passive (Perfect & Modal)', {
          story: { n: 10, t: 207650, titleEn: 'The Map Inside', titleAr: 'الخريطة في الداخل', book: 'Peak', rule: 'Passive (Perfect & Modal)' },
          objectives: [
            'تكوين المبني للمجهول في المضارع التام: has / have been + التصريف الثالث.',
            'تكوين المبني للمجهول في الماضي التام: had been + التصريف الثالث.',
            'تكوين المبني للمجهول مع الأفعال الناقصة: modal + be + التصريف الثالث.',
            'وصف نتائج بحث علمي وتدريب الدماغ بأسلوب مجهول دقيق.'
          ],
          sections: [
            S('المجهول مع التام والنواقص', [
              'المضارع التام المجهول: have / has been + التصريف الثالث: The human brain has been studied by scientists for centuries. = دُرِس دماغ الإنسان من العلماء قروناً. / Photographs have been taken while people learn new skills.',
              'الماضي التام المجهول: had been + التصريف الثالث: Part of the brain had been made thicker after practice. / New connections had been created.',
              'مع الأفعال الناقصة (can, could, may, might, must, should, would): modal + be + التصريف الثالث: The brain can be trained like a muscle. / A map has been drawn for each skill that is practised. / Old ideas should be replaced.',
              'ولاحظ: في المجهول لا يتغير الفعل المساعد مع الفاعل إلا حسب الزمن: has been studied / have been studied / had been studied. والأفعال الناقصة لا تأخذ تصريفاً: (خطأ) can be trained? الصحيح can be trained، (خطأ) must be built? الصحيح must be built. والنفي: Talent cannot be given at birth / It must not be ignored.'
            ]),
            S('قصة قصيرة: الخريطة في الداخل', [
              'For centuries, the human brain has been studied by scientists, but much of it has not been understood. Recently, photographs of a living brain have been taken while people learn new skills. In one experiment, twenty students were asked to learn a short list of words. Their brains were scanned before and after four weeks of practice. The results were surprising. After practice, part of the brain had been made thicker, and new connections had been created. \"The brain can be trained like a muscle,\" said the lead researcher. \"A map has been drawn for each skill that is practised.\" The findings have already been used in schools, and they could be used by sports coaches too. \"Talent is not given at birth,\" the researcher explained. \"It must be built by practice.\"',
              'لقرون، درس العلماء دماغ الإنسان، لكن كثيراً منه لم يُفهم بعد. مؤخراً، التُقطت صور لدماغ حيّ أثناء تعلّم الناس مهارات جديدة. في إحدى التجارب، طُلب من عشرين طالباً تعلّم قائمة قصيرة من الكلمات. مُسح دماغهم قبل أربعة أسابيع من التدريب وبعده. كانت النتائج مدهشة. بعد التدريب، كان جزء من الدماغ قد أصبح أكثر سماكة، وكانت روابط جديدة قد تكوّنت. قال الباحث الرئيسي: «يمكن تدريب الدماغ كالعضلة. لقد رُسمت خريطة لكل مهارة يتم التدرب عليها». لقد استُخدمت النتائج بالفعل في المدارس، ويمكن أن يستخدمها مدربو الرياضة أيضاً. شرح الباحث: «الموهبة لا تُمنح عند الولادة. بل يجب أن تُبنى بالتدريب».',
              'لاحظ: has been studied / has not been understood / have been taken / have already been used (مضارع تام مجهول)، had been made / had been created (ماضٍ تام مجهول)، can be trained / could be used / must be built (ناقص + be + التصريف الثالث)، is not given / is practised (مضارع مجهول).'
            ])
          ],
          examples: [
            E('The human brain has been studied for centuries.', 'دُرِس دماغ الإنسان لقرون.', 'has been + التصريف الثالث'),
            E('Photographs have been taken while people learn.', 'التُقطت صور أثناء تعلم الناس.', 'have been + التصريف الثالث'),
            E('Part of the brain had been made thicker after practice.', 'كان جزء من الدماغ قد أصبح أكثر سماكة بعد التدريب.', 'had been + التصريف الثالث'),
            E('The brain can be trained like a muscle.', 'يمكن تدريب الدماغ كالعضلة.', 'modal + be + التصريف الثالث'),
            E('Talent must be built by practice.', 'يجب أن تُبنى الموهبة بالتدريب.', 'must be + التصريف الثالث')
          ],
          pron: [
            P('brain', '/breɪn/', 'برين', 'الحركة /eɪ/'),
            P('scientist', '/ˈsaɪəntɪst/', 'ساي-ن-تِست', 'النبر على الأول'),
            P('experiment', '/ɪkˈsperɪmənt/', 'إك-سپِ-رِ-مِنت', 'النبر على الثاني'),
            P('connection', '/kəˈnekʃn/', 'كَ-نِك-شِن', 'النبر على الثاني'),
            P('muscle', '/ˈmʌsl/', 'مَس-ل', 'حرف c صامت'),
            P('talent', '/ˈtælənt/', 'تا-لِنت', 'النبر على الأول')
          ],
          vocab: [
            V('brain', 'دماغ', 'اسم', '/breɪn/', 'The human brain has been studied for centuries.', 'دُرِس دماغ الإنسان لقرون.'),
            V('skill', 'مهارة', 'اسم', '/skɪl/', 'A map has been drawn for each skill that is practised.', 'رُسمت خريطة لكل مهارة يتم التدرب عليها.'),
            V('experiment', 'تجربة علمية', 'اسم', '/ɪkˈsperɪmənt/', 'In one experiment, twenty students learned a list of words.', 'في تجربة واحدة، تعلّم عشرون طالباً قائمة كلمات.'),
            V('scan', 'يمسح ضوئياً / يفحص', 'فعل', '/skæn/', 'Their brains were scanned before and after practice.', 'مُسح دماغهم قبل التدريب وبعده.'),
            V('connection', 'رابط / اتصال', 'اسم', '/kəˈnekʃn/', 'New connections had been created in the brain.', 'كانت روابط جديدة قد تكوّنت في الدماغ.'),
            V('muscle', 'عضلة', 'اسم', '/ˈmʌsl/', 'The brain can be trained like a muscle.', 'يمكن تدريب الدماغ كالعضلة.'),
            V('talent', 'موهبة', 'اسم', '/ˈtælənt/', 'Talent is not given at birth.', 'الموهبة لا تُمنح عند الولادة.'),
            V('finding', 'نتيجة / اكتشاف', 'اسم', '/ˈfaɪndɪŋ/', 'The findings have already been used in schools.', 'لقد استُخدمت النتائج بالفعل في المدارس.')
          ],
          grammar: [
            G('المبني للمجهول (التام والنواقص)', 'Passive (Perfect & Modal)', [
              'المضارع التام المجهول: has / have been + التصريف الثالث: The brain has been studied. / Photographs have been taken.',
              'الماضي التام المجهول: had been + التصريف الثالث: Part of the brain had been made thicker. / New connections had been created.',
              'مع النواقص: modal + be + التصريف الثالث: It can be trained. / It must be built by practice. / They could be used by coaches. / Old ideas should be replaced.'
            ], [
              E('The homework has already been checked.', 'لقد صُحّح الواجب بالفعل.', 'مضارع تام مجهول'),
              E('The letter must be sent today.', 'يجب إرسال الرسالة اليوم.', 'must be + التصريف الثالث')
            ])
          ],
          mistakes: [
            M('The brain has been study for centuries.', 'The brain has been studied for centuries.', 'has been + التصريف الثالث studied.'),
            M('New connections had been create after practice.', 'New connections had been created after practice.', 'had been + التصريف الثالث created.'),
            M('The brain can be train like a muscle.', 'The brain can be trained like a muscle.', 'can be + التصريف الثالث trained.'),
            M('Talent must built by practice.', 'Talent must be built by practice.', 'بعد must نضع be قبل التصريف الثالث.')
          ],
          dialogues: [
            DLG('الباحثة والصحفي', 'بعد نشر نتائج تجربة الدماغ.', [
              ['الصحفي', 'How long has the brain been studied by scientists?', 'منذ متى يدرس العلماء الدماغ؟'],
              ['الباحثة', 'For centuries, but much of it has not been understood yet.', 'لقرون، لكن كثيراً منه لم يُفهم بعد.'],
              ['الصحفي', 'And what has been found in your experiment?', 'وماذا وُجد في تجربتكم؟'],
              ['الباحثة', 'After four weeks of practice, part of the brain had been made thicker, and new connections had been created.', 'بعد أربعة أسابيع من التدريب، كان جزء من الدماغ قد أصبح أكثر سماكة، وكانت روابط جديدة قد تكوّنت.'],
              ['الصحفي', 'Can these findings be used by teachers?', 'هل يمكن أن يستخدم المعلمون هذه النتائج؟'],
              ['الباحثة', 'Yes, they have already been used in schools, and they must be shared with every learner. Talent is not given at birth; it must be built by practice.', 'نعم، لقد استُخدمت بالفعل في المدارس، ويجب مشاركتها مع كل متعلم. الموهبة لا تُمنح عند الولادة؛ بل يجب أن تُبنى بالتدريب.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: The brain can ____ like a muscle.', ['be trained', 'trained', 'is trained', 'be train'], 0, 'ناقص + be + التصريف الثالث: can be trained.'),
            X.mcq('vocabulary', 'ما معنى «finding»؟', ['نتيجة / اكتشاف', 'تجربة', 'سؤال', 'خطأ'], 0, 'finding = ما يتم اكتشافه بعد بحث.'),
            X.fill('grammar', 'أكمل بالمبني للمجهول للفعل (study) في المضارع التام:', 'The human brain ____ by scientists for centuries.', 'has been studied', 'has been + التصريف الثالث.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['New', 'connections', 'had', 'been', 'created', 'after', 'practice.'], 'had been + التصريف الثالث.'),
            X.translate('ترجم إلى الإنجليزية: «يجب أن تُبنى الموهبة بالتدريب.»', 'Talent must be built by practice.', 'must be + التصريف الثالث.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'After four weeks of practice, part of the brain had been made thicker, and new connections had been created — the brain can be trained like a muscle.', ['بعد أربعة أسابيع من التدريب كان جزء من الدماغ قد أصبح أكثر سماكة وتكوّنت روابط جديدة — يمكن تدريب الدماغ كالعضلة', 'بعد أربعة أسابيع من الراحة أصبح الدماغ أصغر وتوقفت الروابط الجديدة', 'الدماغ لا يمكن تدريبه لأنه يولد بالموهبة فقط', 'التجربة أُجريت على عشرين عالماً لسنوات طويلة'], 0, 'had been made / had been created = ماضٍ تام مجهول، can be trained = ناقص مجهول.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'Talent must built by practice.', 'Talent must be built by practice.', 'بعد must نضع be قبل التصريف الثالث.'),
            X.writing('اكتب ثلاث جمل عن قواعد أو نتائج في مدرستك مستخدماً المبني للمجهول مع التام أو النواقص.', 14, ['been', 'be'], 'Our classroom has been cleaned twice this week. A new rule must be followed by every student. The exam had been prepared before the holiday, and the results will be announced soon.', 'been + التصريف الثالث للتام، be + التصريف الثالث للنواقص.'),
            X.speaking('انطق الجملة موضحاً المبني للمجهول:', 'Part of the brain had been made thicker, and new connections had been created. Talent must be built by practice.', 'أبرز had been made و had been created و must be built.')
          ],
          homework: 'اكتب خمس جمل عن discoveries أو قواعد في مجالك مستخدماً المبني للمجهول مع التام والأفعال الناقصة. ثم شاهد القصة العاشرة في B1 عند 57:40:50.'
        })
      ]
    },
    /* ================= b1-t3: الدورة الثالثة — القصص 11–15 ================= */
    {
      id: 'b1-t3', slug: 'b1-cycle-3-causative-reported-relative-deduction', icon: 'chat', color: '#A855F7',
      ar: 'الدورة الثالثة: جعل الشيء يُفعل والكلام المنقول والجمل الموصولة والاستنتاج', en: 'Cycle 3: Causative, Reported Speech, Relative Clauses & Deduction',
      desc: 'القصص 11–15 من الفيديو: الخوادم في منتصف الليل، الكلمات المهذبة، كبير بالقدر الكافي، العينان فوق اللبن، التمثال الذي بدا جديداً — مع have something done، والكلام المنقول للجمل والأسئلة، والجمل الموصولة غير المحدِّدة، وأفعال الاستنتاج في الحاضر.',
      lessons: [
        L('الخوادم في منتصف الليل: have something done', 'The Servers at Midnight: have something done', {
          story: { n: 11, t: 209341, titleEn: 'The Servers at Midnight', titleAr: 'الخوادم في منتصف الليل', book: 'Elon Musk', rule: 'have something done' },
          objectives: [
            'تكوين تركيب have + الشيء + التصريف الثالث للتعبير عن خدمة يقوم بها شخص آخر.',
            'استخدام get بدلاً من have في الأسلوب غير الرسمي بمعنى «يُصلح / يجعل شيئاً يُفعل».',
            'التمييز بين have something done و have someone do something.',
            'وصف خدمات وإصلاحات ومهام ينجزها الآخرون لنا.'
          ],
          sections: [
            S('have something done: أُنجز لي شيئاً', [
              'نستخدم تركيب have + المفعول + التصريف الثالث عندما يقوم شخص آخر بخدمة أو إصلاح لنا: have the servers replaced = أُبدل الخوادم (بواسطة تقنيين). / had the code checked = جعل الكود يُفحص. / She had her laptop repaired. = أصلحت حاسوبها (عند فني).',
              'التكوين حسب الزمن: have / has + المفعول + التصريف الثالث (مضارع)، had + المفعول + التصريف الثالث (ماضٍ)، will have + المفعول + التصريف الثالث (مستقبل): Omar had the old servers replaced that night. / We will have the system updated tomorrow.',
              'في الأسلوب غير الرسمي نستخدم get مكان have: I got my hair cut yesterday. / We got the warning system installed on Monday. ولا يتغير المعنى.',
              'الفرق عن have someone do something: have + شخص + مصدر (بلا to) = أطلب من شخص أن يفعل: He had three engineers check the code. = طلب من ثلاثة مهندسين فحص الكود. أما have something done فللشيء نفسه: He had the code checked. وتذكّر: التصريف الثالث دائماً بعد الشيء: (خطأ) had the servers replace → had the servers replaced. (خطأ) had his schedule rebuild → rebuilt.'
            ]),
            S('قصة قصيرة: الخوادم في منتصف الليل', [
              'At midnight on a Friday, the servers of a small delivery company stopped working. Every order in the city froze. The young manager, Omar, did not panic. He had the old servers replaced that same night. He had the code checked by three engineers, and he had the backups moved to a second building. \"We cannot fix everything ourselves,\" he told his team. \"Sometimes it is smarter to have the work done by experts.\" Two hours later, the system was running again. On Monday, the company had a new warning system installed. Omar also had his own habits examined: he had not slept for two days before the crash. \"I had the servers fixed,\" he said, \"but I also had my schedule rebuilt.\" A year later, the company had grown five times bigger, and it had never lost an order again.',
              'في منتصف ليل الجمعة، توقفت خوادم شركة توصيل صغيرة عن العمل. تجمّد كل طلب في المدينة. لم يرتبك المدير الشاب عمر. جعل الخوادم القديمة تُستبدل في الليلة نفسها. جعل ثلاثة مهندسين يفحصون الكود، وجعل النسخ الاحتياطية تُنقل إلى مبنى ثانٍ. قال لفريقه: «لا نستطيع إصلاح كل شيء بأنفسنا. أحياناً يكون من الأذكى أن يُنجز العمل خبراء». بعد ساعتين، كان النظام يعمل مرة أخرى. في يوم الاثنين، جعلت الشركة نظام إنذار جديداً يُركَّب. كما جعل عمر عاداته تُفحص: لم يكن قد نام يومين قبل الانهيار. قال: «جعلت الخوادم تُصلَح، لكنني أيضاً جعلت جدولي يُعاد بناؤه». بعد عام، كانت الشركة قد نمت خمسة أضعاف، ولم تفقد طلباً واحداً مرة أخرى.',
              'لاحظ: had the old servers replaced (had + المفعول + التصريف الثالث)، had the code checked، had the backups moved، have the work done، had a new warning system installed، had his own habits examined، had the servers fixed، had his schedule rebuilt (كلها جعل الشيء يُفعل بواسطة آخرين).'
            ])
          ],
          examples: [
            E('Omar had the old servers replaced that night.', 'جعل الخوادم القديمة تُستبدل تلك الليلة.', 'had + شيء + التصريف الثالث'),
            E('He had the code checked by three engineers.', 'جعل الكود يُفحص من ثلاثة مهندسين.', 'خدمة يقوم بها آخرون'),
            E('The company had a new warning system installed.', 'جعلت الشركة نظام إنذار جديداً يُركَّب.', 'had + شيء + التصريف الثالث'),
            E('I got my laptop repaired yesterday.', 'أصلحت حاسوبي بالأمس (عند فني).', 'get + شيء + التصريف الثالث'),
            E('She had her hair cut before the wedding.', 'قصّت شعرها قبل الزفاف (عند مصفف).', 'خدمة شخصية يقوم بها آخر')
          ],
          pron: [
            P('server', '/ˈsɜːrvər/', 'سِر-ڤَر', 'النبر على الأول'),
            P('midnight', '/ˈmɪdnaɪt/', 'مِد-نايت', 'النبر على الأول'),
            P('backup', '/ˈbækʌp/', 'باك-أپ', 'النبر على الأول'),
            P('engineer', '/ˌendʒɪˈnɪr/', 'إن-جِ-نير', 'النبر على الأخير'),
            P('install', '/ɪnˈstɔːl/', 'إن-ستول', 'النبر على الثاني'),
            P('expert', '/ˈekspɜːrt/', 'إك-سپِرت', 'النبر على الأول')
          ],
          vocab: [
            V('server', 'خادم حاسوبي', 'اسم', '/ˈsɜːrvər/', 'The servers of the company stopped working at midnight.', 'توقفت خوادم الشركة عن العمل في منتصف الليل.'),
            V('midnight', 'منتصف الليل', 'اسم', '/ˈmɪdnaɪt/', 'At midnight on a Friday, every order froze.', 'في منتصف ليل الجمعة، تجمّد كل طلب.'),
            V('freeze', 'يتجمد / يتوقف', 'فعل', '/friːz/', 'Every order in the city froze.', 'تجمّد كل طلب في المدينة.'),
            V('backup', 'نسخة احتياطية', 'اسم', '/ˈbækʌp/', 'He had the backups moved to a second building.', 'جعل النسخ الاحتياطية تُنقل إلى مبنى ثانٍ.'),
            V('replace', 'يستبدل', 'فعل', '/rɪˈpleɪs/', 'He had the old servers replaced that night.', 'جعل الخوادم القديمة تُستبدل تلك الليلة.'),
            V('install', 'يركّب / يثبّت', 'فعل', '/ɪnˈstɔːl/', 'They had a new warning system installed.', 'جعلوا نظام إنذار جديداً يُركَّب.'),
            V('expert', 'خبير', 'اسم', '/ˈekspɜːrt/', 'It is smarter to have the work done by experts.', 'من الأذكى أن يُنجز العمل خبراء.'),
            V('schedule', 'جدول زمني', 'اسم', '/ˈskedʒuːl/', 'He had his schedule rebuilt after the crash.', 'جعل جدوله الزمني يُعاد بناؤه بعد الانهيار.')
          ],
          grammar: [
            G('have something done', 'have something done', [
              'التكوين: have + المفعول + التصريف الثالث لخدمة يقوم بها شخص آخر: had the servers replaced. / has her laptop repaired. / get + المفعول + التصريف الثالث في الأسلوب غير الرسمي: got my hair cut.',
              'حسب الزمن: have/has + مفعول + p.p. (مضارع)، had + مفعول + p.p. (ماضٍ)، will have + مفعول + p.p. (مستقبل): We will have the system updated tomorrow.',
              'الفرق عن have someone do something: have + شخص + مصدر بلا to: He had three engineers check the code. / have + شيء + التصريف الثالث: He had the code checked. ولا ننسى التصريف الثالث: (خطأ) had the servers replace → had the servers replaced.'
            ], [
              E('I had my bike repaired yesterday.', 'أصلحت دراجتي بالأمس.', 'خدمة عند فني'),
              E('She had her nails painted pink.', 'طلت أظافرها بالوردي (عند خبيرة).', 'had + شيء + التصريف الثالث')
            ])
          ],
          mistakes: [
            M('He had the old servers replace.', 'He had the old servers replaced.', 'had + شيء + التصريف الثالث.'),
            M('She had her laptop repair yesterday.', 'She had her laptop repaired yesterday.', 'التصريف الثالث repaired.'),
            M('They had a new system install on Monday.', 'They had a new system installed on Monday.', 'التصريف الثالث installed.'),
            M('I had cut my hair yesterday.', 'I had my hair cut yesterday.', 'في الخدمة نقول: had + الشيء + التصريف الثالث (وليس had + فعل).')
          ],
          dialogues: [
            DLG('عمر والفريق', 'في الليلة نفسها التي تعطّلت فيها الخوادم.', [
              ['عمر', 'The servers are down. We cannot fix everything ourselves tonight.', 'الخوادم متوقفة. لا نستطيع إصلاح كل شيء بأنفسنا الليلة.'],
              ['المهندس', 'What should we do first?', 'ماذا نفعل أولاً؟'],
              ['عمر', 'I am going to have the old servers replaced right now. Can you have the code checked by three people?', 'سأجعل الخوادم القديمة تُستبدل الآن. هل يمكنك أن تجعل الكود يُفحص من ثلاثة أشخاص؟'],
              ['المهندس', 'Yes. And what about the backups?', 'نعم. وماذا عن النسخ الاحتياطية؟'],
              ['عمر', 'I will have them moved to a second building before morning.', 'سأجعلها تُنقل إلى مبنى ثانٍ قبل الصباح.'],
              ['المهندس', 'Good. By the way, you look terrible. When did you last sleep?', 'جيد. بالمناسبة، تبدو مرهقاً جداً. متى نمت آخر مرة؟'],
              ['عمر', 'Two days ago. After tonight, I will have my schedule rebuilt — and I will have a long sleep!', 'قبل يومين. بعد الليلة، سأجعل جدولي يُعاد بناؤه — وسأنام طويلاً!']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: Omar had the old servers ____ that night.', ['replaced', 'replace', 'replacing', 'to replace'], 0, 'have + شيء + التصريف الثالث.'),
            X.mcq('vocabulary', 'ما معنى «backup»؟', ['نسخة احتياطية', 'خادم رئيسي', 'إنذار', 'جدول'], 0, 'backup = نسخة احتياطية للبيانات.'),
            X.fill('grammar', 'أكمل بالمبني المناسب للفعل (check):', 'He had the code ____ by three engineers.', 'checked', 'had + المفعول + التصريف الثالث checked.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['She', 'had', 'her', 'laptop', 'repaired', 'yesterday.'], 'had + شيء + التصريف الثالث.'),
            X.translate('ترجم إلى الإنجليزية: «جعلتُ نظام الإنذار يُركَّب يوم الاثنين.»', 'I had the warning system installed on Monday.', 'had + شيء + التصريف الثالث.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Omar had the old servers replaced, had the code checked, and had the backups moved to a second building before morning.', ['جعل عمر الخوادم القديمة تُستبدل وجعل الكود يُفحص والنسخ الاحتياطية تُنقل إلى مبنى ثانٍ قبل الصباح', 'أصلح عمر الخوادم والكود والنسخ الاحتياطية بنفسه دون مساعدة', 'نقل عمر الخوادم القديمة إلى مبنى ثانٍ وفحص الكود في الصباح', 'استأجر عمر ثلاثة مهندسين لبناء مبنى ثانٍ للشركة'], 0, 'had ... replaced / checked / moved = جعل الشيء يُفعل بواسطة آخرين.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'She had her laptop repair yesterday.', 'She had her laptop repaired yesterday.', 'had + شيء + التصريف الثالث.'),
            X.writing('اكتب ثلاث جمل عن خدمات أنجزتها أو ستنجزها لآخرين مستخدماً have/get something done.', 12, ['had', 'got'], 'Yesterday, I got my bike repaired near the market. Last month, my mother had the kitchen painted white. Tomorrow, I will have my hair cut before the school party.', 'have/get + شيء + التصريف الثالث.'),
            X.speaking('انطق الجملة موضحاً من أنجز العمل:', 'He had the old servers replaced and the code checked by three engineers.', 'أبرز replaced و checked مع by three engineers.')
          ],
          homework: 'اكتب خمس جمل عن خدمات أو إصلاحات أجريتها لك أو لأسرتك مستخدماً have/get something done. ثم شاهد القصة الحادية عشرة في B1 عند 58:09:01.'
        }),

        L('الكلمات المهذبة: الكلام المنقول (الجمل الخبرية)', 'The Polite Words: Reported Speech (Statements)', {
          story: { n: 12, t: 210906, titleEn: 'The Polite Words', titleAr: 'الكلمات المهذبة', book: 'Outliers', rule: 'Reported Speech: Statements' },
          objectives: [
            'نقل كلام الآخرين باستخدام said / told + that مع تغيير الأزمنة والضمائر.',
            'تطبيق قاعدة تراجع الزمن (backshift): مضارع → ماضٍ، ماضٍ → ماضٍ تام، will → would.',
            'التمييز بين said و told (told + شخص، said بدون شخص).',
            'تغيير الضمائر وظروف الزمان والمكان عند النقل.'
          ],
          sections: [
            S('الكلام المنقول: ماذا قالوا بالضبط؟', [
              'عند نقل كلام شخص آخر نستخدم الفعل said أو told. إذا استخدمنا told نذكر الشخص: She told me that they were happy. أما مع said فلا نذكر الشخص بعدها مباشرة، بل نستخدم to: She said to me that... أو She said that... وغالباً نحذف that.',
              'قاعدة تراجع الزمن: المضارع البسيط → الماضي البسيط: \"We are happy\" → She said that they were happy. / المضارع التام والماضي البسيط → الماضي التام: \"The factory has hired twenty workers\" → The mayor said that the factory had hired twenty workers. / will → would: \"The roads will be repaired\" → He said that the roads would be repaired. / can → could: \"I can help\" → He said he could help.',
              'تغيير الضمائر: I → he/she، we → they، my → his/her، our → their: \"I have the notes in my notebook\" → She said she had the notes in her notebook.',
              'تغيير الزمان والمكان: today → that day، tomorrow → the next day، yesterday → the day before، here → there، this → that، now → then. ولا نستخدم صيغة السؤال داخل الخبر: (خطأ) He said that what did she see → He said what she had seen. والأفعال تبقى مثبتة كما هي: (خطأ) She said that they were not happy? لا، الصحيح كما قالها: She said that they were happy.'
            ]),
            S('قصة قصيرة: الكلمات المهذبة', [
              'During a trip to a small town, a young reporter named Nadia interviewed fifty people about a new factory. She wrote down every sentence exactly. \"We are happy about the new jobs,\" said one woman. Later, in her office, Nadia reported the words to her editor. \"She said that they were happy about the new jobs,\" Nadia wrote. \"The mayor said that the factory had already hired twenty workers. He told me that the roads would be repaired next month.\" The editor smiled. \"You remember the exact words?\" \"Yes,\" Nadia said. \"I have them in my notebook.\" She reported that she had them in her notebook. But her editor added a warning: \"Words are polite in a village. When people speak to visitors, they say what they think you want to hear. Report not only what they said, but what you saw.\" Nadia went back and watched the road. It had not been repaired. She reported both facts — the polite words and the silent street.',
              'خلال رحلة إلى بلدة صغيرة، قابلت صحفية شابة اسمها نادية خمسين شخصاً وسألتهم عن مصنع جديد. كتبت كل جملة بالضبط. قالت امرأة: «نحن سعداء بالوظائف الجديدة». لاحقاً، في مكتبها، نقلت نادية الكلمات إلى رئيس تحريرها. كتبت نادية: «قالت إنهنّ سعيدات بالوظائف الجديدة. وقال العمدة إن المصنع كان قد وظّف بالفعل عشرين عاملاً. وأخبرني أن الطرق ستُصلَح الشهر القادم». ابتسم رئيس التحرير: «هل تتذكرين الكلمات بالضبط؟» قالت نادية: «نعم. إنها في دفتري». نقلت أنها كانت تحتفظ بها في دفترها. لكن رئيس التحرير أضاف تحذيراً: «الكلمات مهذبة في القرية. عندما يتحدث الناس إلى الزوار، يقولون ما يظنون أنك تريد سماعه. انقلي ليس فقط ما قالوه، بل ما رأيته». عادت نادية وراقبت الطريق. لم يكن قد أُصلح. نقلت الحقيقتين — الكلمات المهذبة والشارع الصامت.',
              'لاحظ: She said that they were happy (مضارع → ماضٍ)، said that the factory had already hired (ماضٍ → ماضٍ تام)، told me that the roads would be repaired (will → would)، She reported that she had them in her notebook (مضارع → ماضٍ + تغيير الضمير)، ما قاله الناس وما رأته بعينيها.'
            ])
          ],
          examples: [
            E('\"We are happy about the new jobs,\" said the woman. → She said that they were happy about the new jobs.', 'قالت إنهنّ سعيدات بالوظائف الجديدة.', 'مضارع → ماضٍ + تغيير الضمير'),
            E('\"The factory has hired twenty workers,\" said the mayor. → He said that the factory had hired twenty workers.', 'قال إن المصنع كان قد وظّف عشرين عاملاً.', 'مضارع تام → ماضٍ تام'),
            E('\"The roads will be repaired next month,\" he told me. → He told me that the roads would be repaired the next month.', 'أخبرني أن الطرق ستُصلَح الشهر التالي.', 'will → would'),
            E('\"I have the notes in my notebook,\" she said. → She said she had the notes in her notebook.', 'قالت إنها كانت تحتفظ بالملاحظات في دفترها.', 'تغيير الضمائر'),
            E('Nadia reported that the road had not been repaired.', 'نقلت نادية أن الطريق لم يكن قد أُصلح.', 'نفي في الكلام المنقول')
          ],
          pron: [
            P('reporter', '/rɪˈpɔːrtər/', 'رِ-پور-تَر', 'النبر على الثاني'),
            P('interview', '/ˈɪntərvjuː/', 'إن-تَر-ڤيو', 'النبر على الأول'),
            P('mayor', '/ˈmeɪər/', 'مَيْ-أر', 'النبر على الأول'),
            P('editor', '/ˈedɪtər/', 'إ-دِ-تَر', 'النبر على الأول'),
            P('exact', '/ɪɡˈzækt/', 'إگ-زاكت', 'النبر على الثاني'),
            P('warning', '/ˈwɔːrnɪŋ/', 'وور-نينگ', 'النبر على الأول')
          ],
          vocab: [
            V('reporter', 'صحفي / مراسل', 'اسم', '/rɪˈpɔːrtər/', 'A young reporter named Nadia interviewed fifty people.', 'قابلت صحفية شابة اسمها نادية خمسين شخصاً.'),
            V('interview', 'يقابل / مقابلة', 'فعل / اسم', '/ˈɪntərvjuː/', 'She interviewed fifty people about the new factory.', 'قابلت خمسين شخصاً حول المصنع الجديد.'),
            V('mayor', 'عمدة', 'اسم', '/ˈmeɪər/', 'The mayor said that the factory had hired twenty workers.', 'قال العمدة إن المصنع كان قد وظّف عشرين عاملاً.'),
            V('hire', 'يوظّف', 'فعل', '/ˈhaɪər/', 'The factory had already hired twenty workers.', 'كان المصنع قد وظّف بالفعل عشرين عاملاً.'),
            V('editor', 'رئيس تحرير', 'اسم', '/ˈedɪtər/', 'Nadia reported the words to her editor.', 'نقلت نادية الكلمات إلى رئيس تحريرها.'),
            V('exact', 'دقيق / بالضبط', 'صفة', '/ɪɡˈzækt/', 'She wrote down every sentence exactly.', 'كتبت كل جملة بالضبط.'),
            V('warning', 'تحذير', 'اسم', '/ˈwɔːrnɪŋ/', 'Her editor added a warning about polite words.', 'أضاف رئيس التحرير تحذيراً عن الكلمات المهذبة.'),
            V('repair', 'يصلح', 'فعل', '/rɪˈper/', 'He told me that the roads would be repaired next month.', 'أخبرني أن الطرق ستُصلَح الشهر القادم.')
          ],
          grammar: [
            G('الكلام المنقول (الجمل الخبرية)', 'Reported Speech: Statements', [
              'said / told: She said that they were happy. / She told me that they were happy. (told + شخص، said بدون شخص). و that غالباً تُحذف.',
              'تراجع الزمن: مضارع → ماضٍ (are → were)، ماضٍ/مضارع تام → ماضٍ تام (has hired → had hired)، will → would، can → could.',
              'تغيير الضمائر والزمان والمكان: I → he/she، our → their، tomorrow → the next day، here → there، this → that. الجملة تبقى خبرية: (خطأ) She said that what did she see → She said what she had seen.'
            ], [
              E('\"I am tired,\" he said. → He said that he was tired.', 'قال إنه كان متعباً.', 'مضارع → ماضٍ'),
              E('\"We will come tomorrow,\" they said. → They said they would come the next day.', 'قالوا إنهم سيأتون في اليوم التالي.', 'will → would + tomorrow → the next day')
            ])
          ],
          mistakes: [
            M('She said me that they were happy.', 'She told me that they were happy.', 'مع الشخص نستخدم told لا said.'),
            M('He said that the factory has hired twenty workers.', 'He said that the factory had hired twenty workers.', 'المضارع التام يتراجع إلى الماضي التام.'),
            M('He told me that the roads will be repaired next month.', 'He told me that the roads would be repaired the next month.', 'will تتراجع إلى would.'),
            M('Nadia said that she have them in her notebook.', 'Nadia said that she had them in her notebook.', 'المضارع يتراجع إلى الماضي + تغيير الضمير.')
          ],
          dialogues: [
            DLG('نادية ورئيس التحرير', 'في المكتب بعد عودتها من البلدة.', [
              ['رئيس التحرير', 'What did the people in the village say about the new factory?', 'ماذا قال الناس في القرية عن المصنع الجديد؟'],
              ['نادية', 'One woman said that they were happy about the new jobs. The mayor said that the factory had already hired twenty workers.', 'قالت امرأة إنهنّ سعيدات بالوظائف الجديدة. وقال العمدة إن المصنع كان قد وظّف بالفعل عشرين عاملاً.'],
              ['رئيس التحرير', 'And what did he tell you about the roads?', 'وماذا أخبرك عن الطرق؟'],
              ['نادية', 'He told me that the roads would be repaired next month. I wrote every sentence exactly.', 'أخبرني أن الطرق ستُصلَح الشهر القادم. كتبت كل جملة بالضبط.'],
              ['رئيس التحرير', 'Did you check the road yourself?', 'هل تحققتِ من الطريق بنفسك؟'],
              ['نادية', 'I went back this morning. The road had not been repaired. I will report both what they said and what I saw.', 'عدت هذا الصباح. لم يكن الطريق قد أُصلح. سأنقل ما قالوه وما رأيته معاً.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: \"We are happy,\" they said. → They said that they ____ happy.', ['were', 'are', 'will be', 'have been'], 0, 'المضارع البسيط يتراجع إلى الماضي البسيط.'),
            X.mcq('vocabulary', 'ما معنى «mayor»؟', ['عمدة', 'صحفي', 'محرر', 'عامل'], 0, 'mayor = رئيس البلدية أو العمدة.'),
            X.fill('grammar', 'أكمل بتراجع الفعل (hire) في الكلام المنقول:', '\"The factory has hired twenty workers,\" he said. → He said that the factory ____ twenty workers.', 'had hired', 'المضارع التام يتراجع إلى الماضي التام.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['She', 'told', 'me', 'that', 'the', 'roads', 'would', 'be', 'repaired.'], 'told + شخص + that + would + مصدر.'),
            X.translate('ترجم إلى الإنجليزية (كلام منقول): «قالت إنها كانت تحتفظ بالملاحظات في دفترها.»', 'She said that she had the notes in her notebook.', 'مضارع → ماضٍ + تغيير الضمير.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'The woman said that they were happy about the new jobs, and the mayor told me that the roads would be repaired the next month.', ['قالت المرأة إنهنّ سعيدات بالوظائف الجديدة، وأخبرني العمدة أن الطرق ستُصلَح الشهر التالي', 'قالت المرأة إنهنّ غير سعيدات بالوظائف، وأخبرني العمدة أن الطرق أُصلحت بالفعل', 'قال العمدة إن المرأة سعيدة بالوظائف الجديدة الشهر القادم', 'أخبرت المرأة العمدة أن الطرق ستُصلَح من أجل الوظائف الجديدة'], 0, 'were happy = تراجع are، told me that ... would be repaired = تراجع will.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'She said me that they were happy about the new jobs.', 'She told me that they were happy about the new jobs.', 'مع الشخص نستخدم told لا said.'),
            X.writing('اكتب ثلاث جمل تنقل فيها كلام أشخاص قريبين منك (قالوا إن...) مستخدماً الكلام المنقول.', 14, ['said', 'told'], 'My mother said that she was proud of my English. My friend told me that he would visit me on Friday. Our teacher said that we had improved a lot since September.', 'تراجع الزمن + said/told بشكل صحيح.'),
            X.speaking('انطق الجملة موضحاً النقل:', 'The woman said that they were happy about the new jobs, and the mayor told me that the roads would be repaired the next month.', 'أبرز were و would في الكلام المنقول.')
          ],
          homework: 'اكتب خمس جمل تنقل فيها ما قاله لك أشخاص (عائلتك، أصدقاؤك، معلموك) مستخدماً الكلام المنقول. ثم شاهد القصة الثانية عشرة في B1 عند 58:35:06.'
        }),

        L('كبير بالقدر الكافي: الكلام المنقول (الأسئلة)', 'Big Enough: Reported Questions', {
          story: { n: 13, t: 212480, titleEn: 'Big Enough', titleAr: 'كبير بالقدر الكافي', book: 'How to Win Friends and Influence People', rule: 'Reported Questions' },
          objectives: [
            'نقل الأسئلة المباشرة باستخدام asked + if / whether للأسئلة المغلقة.',
            'نقل الأسئلة المفتوحة باستخدام asked + أداة الاستفهام + ترتيب الجملة الخبرية.',
            'إزالة الفعل المساعد do / does / did وعدم استخدام صيغة السؤال في الكلام المنقول.',
            'التمييز بين asked و asked someone و wondered.'
          ],
          sections: [
            S('الكلام المنقول للأسئلة: سألني إن كنت...', [
              'لنقل سؤال مغلق (نعم / لا) نستخدم asked + if / whether + الجملة بترتيب خبري: \"Do you want to buy our bread?\" → He asked if we wanted to buy their bread. / \"Is the taste right?\" → The chef asked whether the taste was right.',
              'لنقل سؤال مفتوح (بأداة استفهام) نستخدم asked + أداة الاستفهام (what, where, when, why, how, who) + الجملة بترتيب خبري: \"Where is your bakery?\" → He asked where Ziad\'s bakery was. / \"How is the bread baked?\" → He asked how the bread was baked.',
              'تراجع الزمن: \"Is the bread big enough?\" → She asked if the bread was big enough. / \"What do you need?\" → He asked what Ziad needed. / \"Did you visit the hotel?\" → She asked whether he had visited the hotel.',
              'قواعد ذهبية: (1) نحذف do / does / did: (خطأ) He asked what did Ziad need → He asked what Ziad needed. (2) لا نستخدم علامة الاستفهام في الكلام المنقول، وننتهي بنقطة. (3) ترتيب الجملة خبرى: فاعل + فعل: (خطأ) He asked me where was my bakery → He asked me where my bakery was. (4) wanted to know / wondered تعملان عمل asked.'
            ]),
            S('قصة قصيرة: كبير بالقدر الكافي', [
              'A young salesman named Ziad wanted to sell his bread to a big hotel. For weeks, he sent letters with the same question: \"Do you want to buy our bread?\" Nobody answered. One morning, his manager asked him, \"Why do you ask them if they want to buy?\" Ziad did not know the answer. The manager said, \"Ask them what they think of our bread.\" Ziad visited the hotel and said, \"I want to know how you feel about our bread. Is it big enough? Is the taste right?\" The chef laughed and asked Ziad where his bakery was and how the bread was baked. Ziad answered every question. He also asked the chef if the hotel had any problems with bread delivery. The chef said yes and explained what he needed. Ziad wrote everything down. A week later, the hotel placed its first order. Years later, Ziad told new workers what he had learned: \"Nobody answered me when I asked them a question about my product. They only answered when I asked them questions about their needs.\"',
              'أراد مندوب مبيعات شاب اسمه زياد أن يبيع خبزه لفندق كبير. لأسبوع، أرسل رسائل فيها السؤال نفسه: «هل تريدون شراء خبزنا؟» لم يجب أحد. في صباح أحد الأيام، سأله مديره: «لماذا تسألهم إن كانوا يريدون الشراء؟» لم يعرف زياد الجواب. قال المدير: «اسألهم ماذا يظنون في خبزنا». زار زياد الفندق وقال: «أريد أن أعرف كيف تشعرون تجاه خبزنا. هل هو كبير بالقدر الكافي؟ هل الطعم مناسب؟» ضحك الشيف وسأل زياد أين مخبزه وكيف يُخبز الخبز. أجاب زياد عن كل سؤال. كما سأل الشيف إن كان الفندق يعاني أي مشكلات في توصيل الخبز. قال الشيف نعم وشرح ما يحتاجه. كتب زياد كل شيء. بعد أسبوع، قدّم الفندق أول طلبية. بعد سنوات، أخبر زياد العمال الجدد بما كان قد تعلمه: «لم يجبني أحد عندما سألتهم سؤالاً عن منتجي. لم يجبوا إلا عندما سألتهم أسئلة عن احتياجاتهم».',
              'لاحظ: asked him why he asked them if they wanted to buy (سؤال مغلق if + ماضٍ)، asked them what they thought (سؤال مفتوح + ترتيب خبري)، asked Ziad where his bakery was and how the bread was baked، asked the chef if the hotel had any problems، what he needed — كلها بترتيب الفاعل قبل الفعل دون do/did.'
            ])
          ],
          examples: [
            E('\"Do you want to buy our bread?\" → He asked if we wanted to buy their bread.', 'سأل إن كنا نريد شراء خبزهم.', 'سؤال مغلق → if + ترتيب خبري'),
            E('\"Is it big enough?\" → She asked whether it was big enough.', 'سألت إن كان كبيراً بالقدر الكافي.', 'whether بمعنى if'),
            E('\"Where is your bakery?\" → He asked where my bakery was.', 'سأل أين كان مخبزي.', 'أداة استفهام + فاعل + فعل'),
            E('\"How is the bread baked?\" → He asked how the bread was baked.', 'سأل كيف كان الخبز يُخبز.', 'تراجع is → was'),
            E('\"What do you need?\" → He asked what I needed.', 'سأل ماذا كنت أحتاج.', 'حذف do وترتيب خبري')
          ],
          pron: [
            P('salesman', '/ˈseɪlzmən/', 'سيلز-مَن', 'النبر على الأول'),
            P('bread', '/bred/', 'برِد', 'الحركة /e/ قصيرة'),
            P('bakery', '/ˈbeɪkəri/', 'بَيْ-كَ-ري', 'النبر على الأول'),
            P('chef', '/ʃef/', 'شِف', 'الحركة /e/'),
            P('delivery', '/dɪˈlɪvəri/', 'دِ-لي-ڤَ-ري', 'النبر على الثاني'),
            P('taste', '/teɪst/', 'تَيست', 'الحركة /eɪ/')
          ],
          vocab: [
            V('salesman', 'مندوب مبيعات', 'اسم', '/ˈseɪlzmən/', 'A young salesman named Ziad wanted to sell bread to a hotel.', 'أراد مندوب مبيعات شاب اسمه زياد بيع الخبز لفندق.'),
            V('bakery', 'مخبز', 'اسم', '/ˈbeɪkəri/', 'The chef asked where Ziad\'s bakery was.', 'سأل الشيف أين كان مخبز زياد.'),
            V('bake', 'يخبز', 'فعل', '/beɪk/', 'He asked how the bread was baked.', 'سأل كيف كان الخبز يُخبز.'),
            V('chef', 'طاهٍ / شيف', 'اسم', '/ʃef/', 'The chef laughed and asked many questions.', 'ضحك الشيف وسأل أسئلة كثيرة.'),
            V('delivery', 'توصيل', 'اسم', '/dɪˈlɪvəri/', 'He asked if the hotel had any problems with delivery.', 'سأل إن كان الفندق يعاني مشكلات في التوصيل.'),
            V('order', 'طلبية', 'اسم', '/ˈɔːrdər/', 'A week later, the hotel placed its first order.', 'بعد أسبوع، قدّم الفندق أول طلبية.'),
            V('need', 'يحتاج / حاجة', 'فعل / اسم', '/niːd/', 'He asked the chef what he needed.', 'سأل الشيف عمّا كان يحتاجه.'),
            V('taste', 'طعم / يتذوق', 'اسم / فعل', '/teɪst/', 'Is the taste of the bread right?', 'هل طعم الخبز مناسب؟')
          ],
          grammar: [
            G('الكلام المنقول (الأسئلة)', 'Reported Questions', [
              'السؤال المغلق (نعم / لا): asked + if / whether + جملة بترتيب خبري: \"Do you want to buy?\" → He asked if we wanted to buy. / \"Is it big enough?\" → She asked whether it was big enough.',
              'السؤال المفتوح: asked + أداة الاستفهام + فاعل + فعل: \"Where is your bakery?\" → He asked where my bakery was. / \"What do you need?\" → He asked what I needed.',
              'نحذف do / does / did ولا نستخدم ترتيب السؤال: (خطأ) He asked what did I need → He asked what I needed. (خطأ) He asked me where was my bakery → He asked me where my bakery was. وفي النهاية نقطة لا علامة استفهام.'
            ], [
              E('\"Are you tired?\" → She asked me if I was tired.', 'سألتني إن كنت متعباً.', 'سؤال مغلق'),
              E('\"Where do you live?\" → He asked me where I lived.', 'سألني أين أسكن.', 'سؤال مفتوح + حذف do')
            ])
          ],
          mistakes: [
            M('He asked if we want to buy their bread.', 'He asked if we wanted to buy their bread.', 'المضارع يتراجع إلى الماضي في الكلام المنقول.'),
            M('He asked me where was my bakery.', 'He asked me where my bakery was.', 'ترتيب الجملة الخبرية: فاعل + فعل.'),
            M('He asked what did I need.', 'He asked what I needed.', 'نحذف did في الكلام المنقول.'),
            M('The chef asked him did he bake the bread.', 'The chef asked him if he baked the bread.', 'نستخدم if / whether للسؤال المغلق.')
          ],
          dialogues: [
            DLG('زياد والشيف', 'في مطبخ الفندق الكبير.', [
              ['زياد', 'Good morning, chef. I want to know how you feel about our bread.', 'صباح الخير يا شيف. أريد أن أعرف كيف تشعر تجاه خبزنا.'],
              ['الشيف', 'Interesting question. Tell me, is it big enough for a hotel?', 'سؤال مثير للاهتمام. أخبرني، هل هو كبير بالقدر الكافي لفندق؟'],
              ['زياد', 'It is. And the taste is very good. May I ask where you buy your bread now?', 'نعم. والطعم جيد جداً. هل لي أن أسأل من أين تشتري خبزكم الآن؟'],
              ['الشيف', 'We bake it here, but the baker is leaving next month. I asked him how we could find a new supplier.', 'نخبزه هنا، لكن الخباز سيرحل الشهر القادم. سألته كيف يمكننا إيجاد مورّد جديد.'],
              ['زياد', 'He asked me if we could deliver every morning, right? Yes, we can. What do you need most?', 'سألني إن كنا نستطيع التوصيل كل صباح، صحيح؟ نعم نستطيع. ما الذي تحتاجه أكثر؟'],
              ['الشيف', 'I need fresh bread by six o\'clock. If you can do that, we will place our first order today.', 'أحتاج خبزاً طازجاً قبل السادسة. إذا استطعت فعل ذلك، فسنقدّم أول طلبية اليوم.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: \"Is the taste right?\" → She asked if the taste ____ right.', ['was', 'is', 'were', 'will be'], 0, 'المضارع is يتراجع إلى was.'),
            X.mcq('vocabulary', 'ما معنى «delivery»؟', ['توصيل', 'خبز', 'مخبز', 'طلب'], 0, 'delivery = إيصال البضاعة إلى المكان المطلوب.'),
            X.fill('grammar', 'أكمل بنقل السؤال المفتوح (need):', '\"What do you need?\" → He asked what Ziad ____.', 'needed', 'مضارع بسيط → ماضٍ بسيط وحذف do.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['He', 'asked', 'where', 'my', 'bakery', 'was.'], 'asked + أداة + فاعل + فعل.'),
            X.translate('ترجم إلى الإنجليزية (كلام منقول): «سألتُها إن كان الخبز كبيراً بالقدر الكافي.»', 'I asked her if the bread was big enough.', 'asked + if + جملة خبريـة.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Ziad asked the chef how he felt about the bread and whether the hotel had any problems with delivery.', ['سأل زياد الشيف عن رأيه في الخبز وما إذا كان الفندق يعاني مشكلات في التوصيل', 'سأل الشيف زياداً عن مشكلات الفندق في المخبز', 'سأل زياد الشيف إن كان يريد شراء المخبز', 'طلب زياد من الشيف أن يخبز الخبز في الفندق'], 0, 'asked ... how he felt، whether the hotel had any problems.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'He asked me where was my bakery.', 'He asked me where my bakery was.', 'ترتيب الجملة الخبرية في الكلام المنقول.'),
            X.writing('اكتب ثلاث أسئلة سألها لك أشخاص ثم انقلها إلى الكلام المنقول مستخدماً asked + if / أداة الاستفهام.', 14, ['asked', 'if'], 'My friend asked me if I liked football. My mother asked where I had put my keys. My teacher asked whether we had finished our homework, so I asked my brother if he had done his.', 'asked + if / whether أو أداة استفهام + فاعل + فعل.'),
            X.speaking('انطق الجملة موضحاً النقل:', 'He asked if we wanted to buy their bread, and the chef asked where my bakery was and how the bread was baked.', 'أبرز ترتيب الجملة الخبرية بعد asked.')
          ],
          homework: 'اكتب خمسة أسئلة سألها لك أشخاص واحكها بالكلام المنقول مستخدماً asked + if / أداة الاستفهام. ثم شاهد القصة الثالثة عشرة في B1 عند 59:01:20.'
        }),

        L('العينان فوق اللبن: الجمل الموصولة غير المحدِّدة', 'The Eyes Above the Milk: Non-defining Relative Clauses', {
          story: { n: 14, t: 213912, titleEn: 'The Eyes Above the Milk', titleAr: 'العينان فوق اللبن', book: 'Thinking, Fast and Slow', rule: 'Non-defining Relative Clauses' },
          objectives: [
            'تكوين الجملة الموصولة غير المحدِّدة بـ , who / which / whose / where , مع الفواصل.',
            'التمييز بين الجملة المحدِّدة (بلا فواصل) وغير المحدِّدة (بين فاصلتين).',
            'معرفة أن that لا تُستخدم في الجملة الموصولة غير المحدِّدة وأن الضمير لا يُحذف.',
            'إضافة معلومات إضافية عن الأشخاص والأشياء داخل جملة واحدة.'
          ],
          sections: [
            S('الجملة الموصولة غير المحدِّدة: معلومة إضافية', [
              'الجملة الموصولة غير المحدِّدة (Non-defining Relative Clause) تضيف معلومة إضافية عن اسم معروف أصلاً، وتوضع بين فاصلتين: Daniel, who was a psychologist, created a clever test. = دانيال، الذي كان عالماً نفسياً، صمّم اختباراً ذكياً. / The shoppers, who were busy and hungry, walked past two shelves.',
              'مع الأشخاص نستخدم , who , (أو whom للمفعول) ومع الأشياء , which ,: The first shelf, which had twenty-four jars, looked exciting. / The price tag, which was placed above the milk, changed how people saw the prices.',
              'لا نستخدم that في الجملة غير المحدِّدة: (خطأ) The first shelf, that had many kinds of jam, looked exciting → The first shelf, which had many kinds of jam, looked exciting. ولا يمكن حذف الضمير الموصول: (خطأ) The shoppers, were busy and hungry, walked past → The shoppers, who were busy and hungry, walked past.',
              'الفرق بين النوعين: محدِّدة (بلا فواصل) تحدد أي اسم تقصد: The shoppers who stopped at the first shelf bought nothing (فقط الذين توقفوا). غير محدِّدة (بفاصلتين) تعطي معلومة عن كل الأشخاص: The shoppers, who stopped at both shelves, bought jam (كل المتسوقين فعلوا ذلك). وتذكّر الفواصل من الجهتين.'
            ]),
            S('قصة قصيرة: العينان فوق اللبن', [
              'In a quiet supermarket, a clever test was created by a psychologist named Daniel. Shoppers, who were busy and hungry, walked past two shelves. On the first shelf, there were many kinds of jam, which looked colorful and exciting. On the second shelf, which was almost empty, there were only six kinds. The shoppers, who had no idea about the experiment, stopped and looked. More people stopped at the first shelf, which had twenty-four jars. But more people bought jam from the second shelf, which had only six jars. \"The eyes, which do not see everything, trick the mind,\" Daniel explained. \"When there are too many choices, the brain, which wants to decide quickly, becomes tired.\" In the second part of the test, a small price tag, which was placed above the milk bottles, changed how people saw the prices in the whole store. The shoppers, who trusted their first look, did not notice the small tag. \"Our eyes are fast, but the mind is sometimes lazy,\" Daniel wrote.',
              'في سوبر ماركت هادئ، صمّم عالم نفس اسمه دانيال اختباراً ذكياً. المتسوقون، الذين كانوا مشغولين وجائعين، مرّوا بجانب رفّين. على الرف الأول، كانت هناك أنواع كثيرة من المربى، التي كانت تبدو ملونة ومثيرة. على الرف الثاني، الذي كان شبه فارغ، كانت هناك ستة أنواع فقط. المتسوقون، الذين لم يكونوا يعرفون شيئاً عن التجربة، توقفوا ونظروا. توقف عدد أكبر من الناس عند الرف الأول، الذي كان يحمل أربعاً وعشرين عبوة. لكن عدداً أكبر اشترى المربى من الرف الثاني، الذي كان يحمل ست عبوات فقط. شرح دانيال: «العينان، اللتان لا تريان كل شيء، تخدعان العقل. عندما تكون الخيارات كثيرة جداً، يتعب الدماغ، الذي يريد أن يقرر بسرعة». في الجزء الثاني من الاختبار، بطاقة سعر صغيرة، وُضعت فوق زجاجات اللبن، غيّرت كيف رأى الناس الأسعار في المتجر كله. المتسوقون، الذين وثقوا بنظرتهم الأولى، لم يلاحظوا البطاقة الصغيرة. كتب دانيال: «عيوننا سريعة، لكن العقل كسول أحياناً».',
              'لاحظ: Shoppers, who were busy and hungry, walked (who + جملة بين فاصلتين)، kinds of jam, which looked colorful، the second shelf, which was almost empty، The shoppers, who had no idea، the first shelf, which had twenty-four jars، the brain, which wants to decide، a small price tag, which was placed، The shoppers, who trusted their first look — كلها جمل موصولة غير محدِّدة بفاصلتين.'
            ])
          ],
          examples: [
            E('Daniel, who was a psychologist, created a clever test.', 'دانيال، الذي كان عالماً نفسياً، صمّم اختباراً ذكياً.', 'who + معلومة إضافية بين فاصلتين'),
            E('The first shelf, which had twenty-four jars, looked exciting.', 'الرف الأول، الذي كان يحمل أربعاً وعشرين عبوة، بدا مثيراً.', 'which + فاصلتان'),
            E('The shoppers, who had no idea about the experiment, stopped and looked.', 'المتسوقون، الذين لم يعرفوا شيئاً عن التجربة، توقفوا ونظروا.', 'who للمتسوقين (أشخاص)'),
            E('The second shelf, which was almost empty, had only six kinds.', 'الرف الثاني، الذي كان شبه فارغ، كان فيه ستة أنواع فقط.', 'which للأشياء'),
            E('The price tag, which was placed above the milk, changed how people saw the prices.', 'بطاقة السعر، التي وُضعت فوق اللبن، غيّرت كيف رأى الناس الأسعار.', 'which لمعلومة إضافية')
          ],
          pron: [
            P('psychologist', '/saɪˈkɑːlədʒɪst/', 'ساي-كا-لَ-جِست', 'النبر على الثاني'),
            P('shopper', '/ˈʃɑːpər/', 'شا-پَر', 'النبر على الأول'),
            P('shelf', '/ʃelf/', 'شِلف', 'الجمع shelves'),
            P('jam', '/dʒæm/', 'جام', 'الحركة /æ/'),
            P('colorful', '/ˈkʌlərfl/', 'كَ-لَر-فُل', 'النبر على الأول'),
            P('experiment', '/ɪkˈsperɪmənt/', 'إك-سپِ-رِ-مِنت', 'النبر على الثاني')
          ],
          vocab: [
            V('supermarket', 'سوبر ماركت', 'اسم', '/ˈsuːpərmɑːrkɪt/', 'A clever test was created in a quiet supermarket.', 'صُمّم اختبار ذكي في سوبر ماركت هادئ.'),
            V('psychologist', 'عالم نفس', 'اسم', '/saɪˈkɑːlədʒɪst/', 'The test was created by a psychologist named Daniel.', 'صمّم الاختبار عالم نفس اسمه دانيال.'),
            V('shopper', 'متسوق', 'اسم', '/ˈʃɑːpər/', 'Shoppers walked past two shelves of jam.', 'مرّ المتسوقون بجانب رفّين من المربى.'),
            V('shelf', 'رفّ', 'اسم', '/ʃelf/', 'The first shelf had twenty-four jars of jam.', 'كان على الرف الأول أربع وعشرون عبوة مربى.'),
            V('jar', 'عبوة / جرة', 'اسم', '/dʒɑːr/', 'More people bought jam from the shelf with six jars.', 'اشترى عدد أكبر المربى من الرف الذي فيه ست عبوات.'),
            V('choice', 'خيار', 'اسم', '/tʃɔɪs/', 'When there are too many choices, the brain becomes tired.', 'عندما تكون الخيارات كثيرة جداً، يتعب الدماغ.'),
            V('price tag', 'بطاقة السعر', 'اسم', '/praɪs tæɡ/', 'A small price tag was placed above the milk bottles.', 'وُضعت بطاقة سعر صغيرة فوق زجاجات اللبن.'),
            V('trust', 'يثق بـ', 'فعل', '/trʌst/', 'The shoppers trusted their first look.', 'وثق المتسوقون بنظرتهم الأولى.')
          ],
          grammar: [
            G('الجمل الموصولة غير المحدِّدة', 'Non-defining Relative Clauses', [
              'تضيف معلومة إضافية عن اسم معروف، وتوضع بين فاصلتين: Daniel, who was a psychologist, created a test. / The first shelf, which had twenty-four jars, looked exciting.',
              'who للأشخاص، which للأشياء، whose للملكية، where للمكان. والجملة تبقى صحيحة لو حذفنا الجزء بين الفاصلتين.',
              'لا نستخدم that: (خطأ) The shelf, that had jars, looked exciting → The shelf, which had jars, looked exciting. ولا نحذف الضمير: (خطأ) The shoppers, were busy, walked past → The shoppers, who were busy, walked past.'
            ], [
              E('My father, who is a teacher, loves reading.', 'أبي، الذي يعمل معلماً، يحب القراءة.', 'who + فاصلتان'),
              E('Cairo, which is the capital of Egypt, is a busy city.', 'القاهرة، التي هي عاصمة مصر، مدينة مزدحمة.', 'which + فاصلتان')
            ])
          ],
          mistakes: [
            M('The first shelf, that had many kinds of jam, looked exciting.', 'The first shelf, which had many kinds of jam, looked exciting.', 'لا نستخدم that في الجملة غير المحدِّدة.'),
            M('The shoppers, were busy and hungry, walked past two shelves.', 'The shoppers, who were busy and hungry, walked past two shelves.', 'لا نحذف الضمير who.'),
            M('My uncle who lives in Cairo, is a doctor.', 'My uncle, who lives in Cairo, is a doctor.', 'الفاصلة تُفتح قبل الجملة الموصولة وتُغلق بعدها.'),
            M('The second shelf, which it was almost empty, had six kinds.', 'The second shelf, which was almost empty, had six kinds.', 'which هي الفاعل فلا نكرر it.')
          ],
          dialogues: [
            DLG('دانيال ومساعدته', 'في السوبر ماركت بعد انتهاء الاختبار.', [
              ['المساعدة', 'Daniel, why did more people stop at the first shelf?', 'دانيال، لماذا توقف عدد أكبر من الناس عند الرف الأول؟'],
              ['دانيال', 'The first shelf, which had twenty-four jars, looked colorful and exciting to the shoppers, who were busy and hungry.', 'الرف الأول، الذي كان فيه أربع وعشرون عبوة، بدا ملوناً ومثيراً للمتسوقين، الذين كانوا مشغولين وجائعين.'],
              ['المساعدة', 'Then why did more people buy from the second shelf?', 'إذن لماذا اشترى عدد أكبر من الرف الثاني؟'],
              ['دانيال', 'The second shelf, which had only six kinds, was easier to choose from. The brain, which wants to decide quickly, gets tired when there are too many choices.', 'الرف الثاني، الذي كان فيه ستة أنواع فقط، كان أسهل في الاختيار. الدماغ، الذي يريد أن يقرر بسرعة، يتعب عندما تكون الخيارات كثيرة جداً.'],
              ['المساعدة', 'And what about the small price tag?', 'وماذا عن بطاقة السعر الصغيرة؟'],
              ['دانيال', 'The price tag, which was placed above the milk bottles, changed how people saw all the prices. The shoppers, who trusted their first look, did not notice it.', 'بطاقة السعر، التي وُضعت فوق زجاجات اللبن، غيّرت كيف رأى الناس كل الأسعار. المتسوقون، الذين وثقوا بنظرتهم الأولى، لم يلاحظوها.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: Cairo, ____ is the capital of Egypt, is a busy city.', ['which', 'that', 'who', 'where'], 0, 'للمدينة/الشيء في جملة غير محدِّدة: which بين فاصلتين.'),
            X.mcq('vocabulary', 'ما معنى «choice»؟', ['خيار', 'رفّ', 'بطاقة سعر', 'عبوة'], 0, 'choice = الشيء الذي تختاره.'),
            X.fill('grammar', 'أكمل بالضمير الموصول المناسب:', 'The first shelf, ____ had twenty-four jars, looked exciting.', 'which', 'which للأشياء (الرف) في جملة غير محدِّدة.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['Daniel,', 'who', 'was', 'a', 'psychologist,', 'created', 'a', 'clever', 'test.'], 'who + جملة إضافية بين فاصلتين.'),
            X.translate('ترجم إلى الإنجليزية: «المتسوقون، الذين كانوا جائعين، توقفوا عند الرف الأول.»', 'The shoppers, who were hungry, stopped at the first shelf.', 'who للجمع (أشخاص) بين فاصلتين.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'The second shelf, which had only six kinds of jam, sold more than the first shelf, which had twenty-four kinds.', ['الرف الثاني، الذي كان فيه ستة أنواع فقط من المربى، باع أكثر من الرف الأول، الذي كان فيه أربعة وعشرون نوعاً', 'الرف الأول الذي فيه أربعة وعشرون نوعاً باع أكثر من الرف الثاني', 'الرفان كانا فارغين لأن المتسوقين لم يشتروا شيئاً', 'الرف الثاني كان فيه ست عبوات فقط ولم يبع شيئاً'], 0, 'which had six kinds / which had twenty-four kinds = معلومتان إضافيتان بين فاصلتين.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'The first shelf, that had many kinds of jam, looked exciting.', 'The first shelf, which had many kinds of jam, looked exciting.', 'لا نستخدم that في الجملة غير المحدِّدة.'),
            X.writing('اكتب ثلاث جمل عن أفراد عائلتك أو أصدقائك مستخدماً الجمل الموصولة غير المحدِّدة.', 14, ['who', 'which'], 'My mother, who is a nurse, works in a big hospital. My school, which was built in 1990, has a beautiful garden. I have a friend named Omar, who always makes us laugh.', 'جمل موصولة غير محدِّدة بين فاصلتين.'),
            X.speaking('انطق الجملة موضحاً الفواصل في الكلام:', 'The first shelf, which had twenty-four jars, looked exciting, but the second shelf, which had only six kinds, was easier to choose from.', 'خذ نفساً قصيراً عند الفاصلة الأولى وقفلة عند الثانية.')
          ],
          homework: 'اكتب خمس جمل عن أشخاص وأماكن تعرفها مستخدماً الجمل الموصولة غير المحدِّدة (who / which بين فاصلتين). ثم شاهد القصة الرابعة عشرة في B1 عند 59:25:12.'
        }),

        L('التمثال الذي بدا جديداً: أفعال الاستنتاج في الحاضر', 'The Statue That Looked Fresh: Modals of Deduction (Present)', {
          story: { n: 15, t: 215403, titleEn: 'The Statue That Looked Fresh', titleAr: 'التمثال الذي بدا جديداً', book: 'Blink', rule: 'Modals of Deduction (Present)' },
          objectives: [
            'استخدام must be للاستنتاج القوي بمعنى «لا بد أنه / بالتأكيد».',
            'استخدام can\'t be لاستنتاج الاستحالة بمعنى «لا يمكن أن يكون».',
            'استخدام might / may / could be للاحتمال بمعنى «قد يكون / ربما».',
            'التمييز بين must للاستنتاج و must not للنهي.'
          ],
          sections: [
            S('must be / can\'t be / might be: ما مدى تأكدنا؟', [
              'عندما نرى شيئاً ونستنتج حقيقته نستخدم فعل ناقص + be: must be = لا بد أنه (استنتاج قوي جداً): The statue must be real; look at the details. / It must be a copy because the museum bought it from a local artist.',
              'can\'t be = لا يمكن أن يكون (استنتاج باستحالة الشيء): It can\'t be real; the surface is too smooth. / The arms can\'t be ancient. وللاستنتاج في الماضي نستخدم couldn\'t be إذا كنا نتحدث عن الماضي: The arms couldn\'t be ancient.',
              'might be / may be / could be = قد يكون (احتمال غير مؤكد): It might be a copy. / It could be a modern work. / She may be at home now. وهي أضعف من must.',
              'تنبيه مهم: must not (mustn\'t) تعني «ممنوع» وليست استنتاجاً: You mustn\'t touch the statue. = يمنع لمس التمثال. أما الاستنتاج السلبي فهو can\'t: It can\'t be from Rome. (خطأ) It mustn\'t be from Rome بمعنى «لا بد أنه ليس» → It can\'t be from Rome. ولاحظ: must be + اسم/صفة، وليس must + فعل بحت؟ كلاهما صحيح: He must be tired / He must know.'
            ]),
            S('قصة قصيرة: التمثال الذي بدا جديداً', [
              'In a small town museum, a statue of a Roman soldier stood by the door. Visitors often stopped and asked, \"Is it real?\" A new guard named Lina smiled. \"It must be real,\" some people said. \"Look at the details.\" Others said, \"It can\'t be real. It looks too fresh.\" Lina, who was studying history, looked closely. The arms couldn\'t be ancient; the surface was too smooth. It might be a copy, or it could be a modern work. She called the museum director, who arrived with a flashlight. He explained, \"It must be a copy made in the 1990s, because the museum bought it from a local artist.\" Everyone was surprised. The guard, who had trusted her eyes more than the sign, said, \"It can\'t be from Rome, but that doesn\'t make it less beautiful.\"',
              'في متحف صغير في بلدة، وقف تمثال لجندي روماني قرب الباب. كثيراً ما توقف الزوار وسألوا: «هل هو حقيقي؟» ابتسمت حارسة جديدة اسمها لينا. قال بعضهم: «لا بد أنه حقيقي. انظروا إلى التفاصيل». وقال آخرون: «لا يمكن أن يكون حقيقياً. يبدو جديداً جداً». نظرت لينا، التي كانت تدرس التاريخ، عن كثب. لم يكن الذراعان قديمين؛ كان السطح ناعماً جداً. قد يكون نسخة، أو قد يكون عملاً حديثاً. اتصلت بمدير المتحف، الذي وصل بمصباح يدوي. شرح: «لا بد أنه نسخة صُنعت في التسعينيات، لأن المتحف اشتراه من فنان محلي». فوجئ الجميع. قالت الحارسة، التي وثقت بعينيها أكثر من اللافتة: «لا يمكن أن يكون من روما، لكن هذا لا يجعله أقل جمالاً».',
              'لاحظ: It must be real / It must be a copy (استنتاج قوي)، It can\'t be real / The arms couldn\'t be ancient / It can\'t be from Rome (استحالة)، It might be a copy / it could be a modern work (احتمال)، relative clauses غير محدِّدة: who was studying history، who arrived with a flashlight، who had trusted her eyes.'
            ])
          ],
          examples: [
            E('The statue must be real; look at the details.', 'لا بد أن التمثال حقيقي؛ انظر إلى التفاصيل.', 'must be = استنتاج قوي'),
            E('It can\'t be real; the surface is too smooth.', 'لا يمكن أن يكون حقيقياً؛ السطح ناعم جداً.', 'can\'t be = استحالة'),
            E('It might be a copy, or it could be a modern work.', 'قد يكون نسخة، أو قد يكون عملاً حديثاً.', 'might / could = احتمال'),
            E('The arms couldn\'t be ancient.', 'لم يكن من الممكن أن يكون الذراعان قديمين.', 'استنتاج في الماضي: couldn\'t be'),
            E('You mustn\'t touch the statue.', 'يُمنع أن تلمس التمثال.', 'mustn\'t = نهي وليست استنتاجاً')
          ],
          pron: [
            P('statue', '/ˈstætʃuː/', 'ستا-تشو', 'النبر على الأول'),
            P('museum', '/mjuˈziːəm/', 'ميو-زي-أم', 'النبر على الثاني'),
            P('guard', '/ɡɑːrd/', 'گارد', 'الحركة /ɑːr/'),
            P('surface', '/ˈsɜːrfɪs/', 'سِر-فِس', 'النبر على الأول'),
            P('smooth', '/smuːð/', 'سموذ', 'th مجهورة /ð/'),
            P('flashlight', '/ˈflæʃlaɪt/', 'فلاش-لايت', 'النبر على الأول')
          ],
          vocab: [
            V('statue', 'تمثال', 'اسم', '/ˈstætʃuː/', 'A statue of a Roman soldier stood by the door.', 'وقف تمثال لجندي روماني قرب الباب.'),
            V('museum', 'متحف', 'اسم', '/mjuˈziːəm/', 'The statue stood in a small town museum.', 'وقف التمثال في متحف بلدة صغيرة.'),
            V('guard', 'حارس / حارسة', 'اسم', '/ɡɑːrd/', 'A new guard named Lina smiled at the visitors.', 'ابتسمت حارسة جديدة اسمها لينا للزوار.'),
            V('surface', 'سطح', 'اسم', '/ˈsɜːrfɪs/', 'The surface of the statue was too smooth.', 'كان سطح التمثال ناعماً جداً.'),
            V('ancient', 'قديم جداً / عريق', 'صفة', '/ˈeɪnʃənt/', 'The arms couldn\'t be ancient.', 'لم يكن ممكنًا أن يكون الذراعان قديمين.'),
            V('copy', 'نسخة', 'اسم', '/ˈkɑːpi/', 'It must be a copy made in the 1990s.', 'لا بد أنها نسخة صُنعت في التسعينيات.'),
            V('director', 'مدير', 'اسم', '/dəˈrektər/', 'Lina called the museum director.', 'اتصلت لينا بمدير المتحف.'),
            V('detail', 'تفصيل', 'اسم', '/ˈdiːteɪl/', 'Look at the details of the statue.', 'انظر إلى تفاصيل التمثال.')
          ],
          grammar: [
            G('أفعال الاستنتاج في الحاضر', 'Modals of Deduction (Present)', [
              'must be = استنتاج قوي: It must be real. / He must be tired. / It must be a copy.',
              'can\'t be = استنتاج بالاستحالة: It can\'t be real. / The arms couldn\'t be ancient (في الماضي). / It can\'t be from Rome.',
              'might / may / could be = احتمال: It might be a copy. / It could be a modern work. و mustn\'t تعني «ممنوع» لا استنتاجاً: You mustn\'t touch it.'
            ], [
              E('She must be at home; the light is on.', 'لا بد أنها في البيت؛ الضوء مضاء.', 'استنتاج قوي'),
              E('This can\'t be the right road; we passed this tree twice.', 'لا يمكن أن يكون هذا الطريق الصحيح؛ مررنا بهذه الشجرة مرتين.', 'استنتاج بالاستحالة')
            ])
          ],
          mistakes: [
            M('It mustn\'t be real; it looks too new.', 'It can\'t be real; it looks too new.', 'الاستنتاج السلبي بـ can\'t لا mustn\'t.'),
            M('The statue must to be a copy.', 'The statue must be a copy.', 'بعد must نستخدم be بلا to.'),
            M('The arms couldn\'t be ancient? No, they were.', 'The arms couldn\'t be ancient; they were too smooth.', 'صياغة الاستنتاج المناسبة للسياق.'),
            M('It might is a copy.', 'It might be a copy.', 'بعد might نستخدم be لا is.')
          ],
          dialogues: [
            DLG('لينا والزائر', 'أمام التمثال عند باب المتحف.', [
              ['الزائر', 'Excuse me, is this statue real? It looks fresh.', 'عفواً، هل هذا التمثال حقيقي؟ يبدو جديداً.'],
              ['لينا', 'It must be a copy, not an ancient statue. Look at the surface — it is too smooth.', 'لا بد أنه نسخة، وليس تمثالاً قديماً. انظر إلى السطح — إنه ناعم جداً.'],
              ['الزائر', 'But the details are beautiful. It could be a modern work, right?', 'لكن التفاصيل جميلة. قد يكون عملاً حديثاً، صحيح؟'],
              ['لينا', 'Yes, it might be made by a local artist. The director told me the museum bought it in the 1990s.', 'نعم، قد يكون صنعه فنان محلي. أخبرني المدير أن المتحف اشتراه في التسعينيات.'],
              ['الزائر', 'So it can\'t be from Rome?', 'إذن لا يمكن أن يكون من روما؟'],
              ['لينا', 'It can\'t be from Rome, but that doesn\'t make it less beautiful. Just remember: you mustn\'t touch it!', 'لا يمكن أن يكون من روما، لكن هذا لا يجعله أقل جمالاً. فقط تذكّر: يُمنع لمسه!']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: The light is on, so she ____ be at home.', ['must', 'can\'t', 'mustn\'t', 'might not'], 0, 'استنتاج قوي من دليل واضح → must be.'),
            X.mcq('vocabulary', 'ما معنى «ancient»؟', ['قديم جداً', 'جديد', 'ناعم', 'مكسور'], 0, 'ancient = قديم جداً من عصور بعيدة.'),
            X.fill('grammar', 'أكمل بفعل الاستنتاج المناسب للاستحالة:', 'This ____ be the right road; we passed this tree twice.', 'can\'t', 'الاستنتاج بالاستحالة → can\'t be.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['It', 'might', 'be', 'a', 'copy', 'made', 'by', 'a', 'local', 'artist.'], 'might be + اسم = احتمال.'),
            X.translate('ترجم إلى الإنجليزية: «لا بد أن التمثال نسخة حديثة.»', 'The statue must be a modern copy.', 'must be = استنتاج قوي.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'It must be a copy, because the museum bought it from a local artist, and it can\'t be an ancient statue — the surface is too smooth.', ['لا بد أنها نسخة لأن المتحف اشتراها من فنان محلي، ولا يمكن أن يكون تمثالاً قديماً — السطح ناعم جداً', 'التمثال حقيقي من روما وقد اشتراه المتحف من فنان محلي', 'التمثال نسخة قديمة جداً وسطحه خشن', 'المتحف لم يشترِ التمثال بعد وسيشتريه قريباً'], 0, 'must be = لا بد، can\'t be = لا يمكن.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'It mustn\'t be real; it looks too new.', 'It can\'t be real; it looks too new.', 'الاستنتاج السلبي بـ can\'t لا mustn\'t.'),
            X.writing('اكتب ثلاث جمل استنتاج عن موقف تراه أمامك (شخص، شيء، مكان) مستخدماً must be و can\'t be و might be.', 12, ['must', 'can\'t', 'might'], 'My neighbor\'s car is covered with snow, so he must be at home. The lights are off, so he can\'t be awake. He might be sleeping after a long night.', 'must be للاستنتاج القوي، can\'t be للاستحالة، might be للاحتمال.'),
            X.speaking('انطق الجملة موضحاً درجة التأكد:', 'It must be a copy. It can\'t be from Rome — the arms couldn\'t be ancient.', 'أبرز must be ثم can\'t be و couldn\'t be.')
          ],
          homework: 'اكتب خمس جمل استنتاج عن أشخاص أو أشياء حولك مستخدماً must be / can\'t be / might be. ثم شاهد القصة الخامسة عشرة في B1 عند 59:50:03.'
        })
      ]
    },
    /* ================= b1-t4: الدورة الرابعة — القصص 16–20 ================= */
    {
      id: 'b1-t4', slug: 'b1-cycle-4-ability-habits-causatives-contrast', icon: 'target', color: '#9333EA',
      ar: 'الدورة الرابعة: القدرة والعادات والإجبار والتناقض', en: 'Cycle 4: Ability, Habits, Making & Contrast',
      desc: 'القصص 16–20 من الفيديو: نزولاً عبر السحاب، الأصابع نفسها والمفاتيح الجديدة، الفجل والكعك، غبار الرخام، اثنتان وعشرون دقيقة — مع be able to / manage to، و be used to / get used to، و make / let + مفعول + فعل، وأفعال + -ing أو to، و although / even though.',
      lessons: [
        L('نزولاً عبر السحاب: be able to / manage to', 'Down Through the Cloud: be able to / manage to', {
          story: { n: 16, t: 218636, titleEn: 'Down Through the Cloud', titleAr: 'نزولاً عبر السحاب', book: 'Leaders Eat Last', rule: 'be able to / manage to' },
          objectives: [
            'استخدام be able to للتعبير عن القدرة في كل الأزمنة (مستقبل، ماضٍ، مضارع تام).',
            'استخدام manage to + مصدر للتعبير عن النجاح في فعل صعب بعد جهد أو صعوبات.',
            'التفريق بين could (قدرة عامة في الماضي) و was/were able to أو managed to (نجاح في موقف محدد).',
            'رواية قصص إنقاذ وتحدٍّ بصيغ قدرة صحيحة.'
          ],
          sections: [
            S('be able to أم manage to؟', [
              'نستخدم be able to بدلاً من can في الأزمنة التي لا يوجد فيها can: will be able to (مستقبل)، have been able to (مضارع تام)، had been able to (ماضٍ تام)، must be able to: We will not be able to reach them from the air. / She had never been able to climb in snow before.',
              'في الماضي: could تعبّر عن قدرة عامة، أما النجاح في فعل محدد في موقف واحد فنستخدم معه was / were able to أو managed to: The helicopter could not land (قدرة عامة). / After four hours, they managed to find the first climber (نجاح في موقف محدد).',
              'manage to + مصدر تعني «يتمكن من / ينجح في فعل شيء صعب» وتحمّل معنى التغلب على الصعوبة: Can you manage to carry the medical bag? / They managed to bring all three down before sunset. / How did you manage to survive?',
              'النفي: not able to / could not / did not manage to: They were not able to see more than two meters. / We could not land. / He did not manage to finish the work. وتذكّر: بعد manage يأتي to + مصدر: (خطأ) manage carrying → manage to carry. وبعد be able to يأتي مصدر: (خطأ) will not be able reaching → will not be able to reach.'
            ]),
            S('قصة قصيرة: نزولاً عبر السحاب', [
              'On a cold mountain, a rescue team was trying to reach three climbers lost above the clouds. The helicopter could not land because of the wind. \"We will not be able to reach them from the air,\" said the captain. \"But we must be able to try from the ground.\" Six rescuers started climbing before dawn. They were not able to see more than two meters in the thick cloud. One of them, a young woman named Farah, had never been able to climb in snow before. \"Can you manage to carry the medical bag?\" the captain asked. \"I will manage,\" she said. After four hours, they managed to find the first climber, who was cold but alive. The other two had managed to build a small shelter under a rock. \"How did you manage to survive?\" Farah asked. \"We were not able to move, so we stayed calm and shared our food,\" one climber said. The team managed to bring all three down before sunset.',
              'على جبل بارد، كان فريق إنقاذ يحاول الوصول إلى ثلاثة متسلقين فقدوا فوق السحاب. لم تستطع المروحية الهبوط بسبب الريح. قال القائد: «لن نتمكن من الوصول إليهم من الجو. لكن يجب أن نكون قادرين على المحاولة من الأرض». بدأ ستة منقذين التسلق قبل الفجر. لم يكونوا قادرين على رؤية أكثر من مترين في السحاب الكثيف. إحداهم، شابة اسمها فرح، لم تكن قد استطاعت يوماً التسلق في الثلج من قبل. سأل القائد: «هل تستطيعين حمل الحقيبة الطبية؟» أجابت: «سأتدبر الأمر». بعد أربع ساعات، تمكنوا من إيجاد المتسلق الأول، الذي كان بارداً لكنه حي. وكان الآخران قد تمكنّا من بناء مأوى صغير تحت صخرة. سألت فرح: «كيف تمكنتما من النجاة؟» قال أحد المتسلقين: «لم نكن قادرين على الحركة، فبقينا هادئين وتقاسمنا طعامنا». تمكن الفريق من إنزال الثلاثة جميعاً قبل الغروب.',
              'لاحظ: will not be able to reach / must be able to try (be able to في المستقبل)، were not able to see / were not able to move (قدرة منفية)، had never been able to climb (ماضٍ تام)، managed to find / had managed to build / did you manage to survive / managed to bring (manage to لنجاح صعب).'
            ])
          ],
          examples: [
            E('We will not be able to reach them from the air.', 'لن نتمكن من الوصول إليهم من الجو.', 'will be able to + مصدر'),
            E('They were not able to see more than two meters.', 'لم يكونوا قادرين على رؤية أكثر من مترين.', 'were not able to + مصدر'),
            E('They managed to find the first climber after four hours.', 'تمكنوا من إيجاد المتسلق الأول بعد أربع ساعات.', 'نجاح في موقف صعب'),
            E('How did you manage to survive?', 'كيف تمكنتما من النجاة؟', 'سؤال بـ manage to'),
            E('She had never been able to climb in snow before.', 'لم تكن قد استطاعت يوماً التسلق في الثلج من قبل.', 'had been able to للماضي التام')
          ],
          pron: [
            P('rescue', '/ˈreskjuː/', 'رِس-كيو', 'النبر على الأول'),
            P('helicopter', '/ˈhelɪkɑːptər/', 'هِ-لِ-كاپ-تَر', 'النبر على الأول'),
            P('climber', '/ˈklaɪmər/', 'كلاي-مَر', 'حرف b صامت'),
            P('shelter', '/ˈʃeltər/', 'شِل-تَر', 'النبر على الأول'),
            P('survive', '/sərˈvaɪv/', 'سَر-ڤايف', 'النبر على الثاني'),
            P('sunset', '/ˈsʌnset/', 'سَن-سِت', 'النبر على الأول')
          ],
          vocab: [
            V('rescue', 'إنقاذ / فريق إنقاذ', 'اسم', '/ˈreskjuː/', 'A rescue team was trying to reach three climbers.', 'كان فريق إنقاذ يحاول الوصول إلى ثلاثة متسلقين.'),
            V('helicopter', 'مروحية', 'اسم', '/ˈhelɪkɑːptər/', 'The helicopter could not land because of the wind.', 'لم تستطع المروحية الهبوط بسبب الريح.'),
            V('climber', 'متسلق', 'اسم', '/ˈklaɪmər/', 'Three climbers were lost above the clouds.', 'كان ثلاثة متسلقين قد فقدوا فوق السحاب.'),
            V('captain', 'قائد / نقيب', 'اسم', '/ˈkæptɪn/', 'The captain asked Farah to carry the medical bag.', 'طلب القائد من فرح حمل الحقيبة الطبية.'),
            V('dawn', 'فجر', 'اسم', '/dɔːn/', 'Six rescuers started climbing before dawn.', 'بدأ ستة منقذين التسلق قبل الفجر.'),
            V('shelter', 'مأوى', 'اسم', '/ˈʃeltər/', 'They had managed to build a small shelter under a rock.', 'كانا قد تمكنّا من بناء مأوى صغير تحت صخرة.'),
            V('survive', 'ينجو', 'فعل', '/sərˈvaɪv/', 'How did you manage to survive in the snow?', 'كيف تمكنتما من النجاة في الثلج؟'),
            V('medical', 'طبي', 'صفة', '/ˈmedɪkl/', 'Farah carried the medical bag without any help.', 'حملت فرح الحقيبة الطبية دون أي مساعدة.')
          ],
          grammar: [
            G('be able to / manage to', 'be able to / manage to', [
              'be able to + مصدر = القدرة في كل الأزمنة (بديل can): will be able to reach / were not able to see / had never been able to climb / must be able to try.',
              'manage to + مصدر = ينجح في فعل صعب بعد جهد: They managed to find the climber. / Can you manage to carry the bag? / How did you manage to survive?',
              'في الماضي: could للقدرة العامة (The helicopter could not land)، و was/were able to أو managed to للنجاح في موقف محدد (After four hours, they managed to find him).'
            ], [
              E('I will be able to help you tomorrow.', 'سأتمكن من مساعدتك غداً.', 'will be able to + مصدر'),
              E('We managed to finish the work before midnight.', 'تمكّنا من إنهاء العمل قبل منتصف الليل.', 'نجاح رغم الصعوبة')
            ])
          ],
          mistakes: [
            M('We will not be able to reaching them.', 'We will not be able to reach them.', 'be able to + مصدر.'),
            M('She managed carrying the medical bag.', 'She managed to carry the medical bag.', 'manage + to + مصدر.'),
            M('They could manage to find the climber after four hours.', 'They managed to find the climber after four hours.', 'النجاح في موقف محدد: managed to.'),
            M('I will can help you tomorrow.', 'I will be able to help you tomorrow.', 'لا نجمع will مع can؛ نقول will be able to.')
          ],
          dialogues: [
            DLG('القائد وفرح', 'قبل بدء التسلق في الفجر.', [
              ['القائد', 'Farah, the wind is strong. Can you manage to carry the medical bag?', 'فرح، الريح قوية. هل تستطيعين حمل الحقيبة الطبية؟'],
              ['فرح', 'I will manage. I have carried it before on smaller mountains.', 'سأتدبر الأمر. حملتها من قبل في جبال أصغر.'],
              ['القائد', 'We will not be able to use the helicopter. We are going to climb through the cloud.', 'لن نتمكن من استخدام المروحية. سنتسلق عبر السحاب.'],
              ['فرح', 'I have never been able to climb in snow before. But I am ready to learn.', 'لم أتمكن يوماً من التسلق في الثلج من قبل. لكنني مستعدة للتعلم.'],
              ['القائد', 'Good. Remember: we must stay together. If someone falls behind, we stop.', 'جيد. تذكري: يجب أن نبقى معاً. إذا تخلف أحد، نتوقف.'],
              ['فرح', 'Understood. And we will manage to bring them all down before sunset.', 'فهمت. وسنتمكن من إنزالهم جميعاً قبل الغروب.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: We will not ____ to reach them from the air.', ['be able', 'can', 'able', 'be can'], 0, 'في المستقبل: will be able to + مصدر.'),
            X.mcq('vocabulary', 'ما معنى «survive»؟', ['ينجو', 'يتسلق', 'يهبط', 'يتوقف'], 0, 'survive = يبقى حياً بعد خطر.'),
            X.fill('grammar', 'أكمل بالفعل (carry) بعد manage to:', 'Can you manage ____ the medical bag?', 'to carry', 'بعد manage نستخدم to + مصدر.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['They', 'managed', 'to', 'build', 'a', 'small', 'shelter.'], 'manage to + مصدر.'),
            X.translate('ترجم إلى الإنجليزية: «تمكّنا من إنقاذ المتسلقين قبل الغروب.»', 'They managed to rescue the climbers before sunset.', 'manage to + مصدر.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'They were not able to see more than two meters in the thick cloud, but after four hours they managed to find the first climber.', ['لم يكونوا قادرين على رؤية أكثر من مترين في السحاب الكثيف، لكن بعد أربع ساعات تمكنوا من إيجاد المتسلق الأول', 'كانوا قادرين على رؤية كل الجبل بوضوح ووجدوا المتسلقين فوراً', 'لم يتمكنوا من إيجاد أي متسلق لأن السحاب كان كثيفاً', 'عاد فريق الإنقاذ إلى المروحية بعد أربع ساعات دون إنقاذ أحد'], 0, 'were not able to see = لم يكونوا قادرين، managed to find = تمكنوا من إيجاد.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'I will can help you tomorrow.', 'I will be able to help you tomorrow.', 'لا نجمع will مع can؛ نقول will be able to.'),
            X.writing('اكتب ثلاث جمل عن قدراتك وإنجازاتك مستخدماً be able to و manage to.', 12, ['able', 'managed'], 'I am able to read English stories without a dictionary. Last month, I managed to finish a whole book in English. Next year, I will be able to speak with visitors at my school.', 'be able to للقدرة، manage to للنجاح بعد جهد.'),
            X.speaking('انطق الجملة موضحاً القدرة والصعوبة:', 'We will not be able to reach them from the air, but after four hours we managed to find the first climber.', 'أبرز will not be able to ثم managed to.')
          ],
          homework: 'اكتب خمس جمل عن تحديات نجحت في تجاوزها مستخدماً be able to و manage to. ثم شاهد القصة السادسة عشرة في B1 عند 60:43:56.'
        }),

        L('الأصابع نفسها والمفاتيح الجديدة: be used to / get used to', 'Same Fingers, New Keys: be used to / get used to', {
          story: { n: 17, t: 220226, titleEn: 'Same Fingers, New Keys', titleAr: 'الأصابع نفسها والمفاتيح الجديدة', book: 'The First 20 Hours', rule: 'be used to / get used to' },
          objectives: [
            'تكوين be used to + اسم / -ing للتعبير عن الاعتياد في الحالة الراهنة.',
            'تكوين get used to + اسم / -ing للتعبير عن عملية الاعتياد تدريجياً.',
            'التمييز بين used to + مصدر (عادة ماضية) و be/get used to + -ing (اعتياد).',
            'وصف العادات الجديدة والتكيف مع التغيير.'
          ],
          sections: [
            S('be used to أم get used to أم used to؟', [
              'be used to + اسم / ضمير / -ing = يكون معتاداً على شيء (حالة): She was used to the old keys. = كانت معتادة على المفاتيح القديمة. / I am used to waking up early. = أنا معتاد على الاستيقاظ مبكراً. / I am used to it now.',
              'get used to + اسم / -ing = يتعوّد على شيء تدريجياً (عملية): You will get used to the new keyboard. = ستعتاد على لوحة المفاتيح الجديدة. / I am slowly getting used to the noise. / I will never get used to change! = لن أعتاد التغيير أبداً!',
              'لاحظ أن to في التركيبين حرف جر، ولذلك يتبعها اسم أو -ing وليس مصدراً: (خطأ) I am used to wake up early → I am used to waking up early. / (خطأ) She will get used to type on it → She will get used to typing on it.',
              'الفرق عن used to + مصدر (عادة في الماضي): I used to type on the old keyboard. = كنت أطبع على اللوحة القديمة (ثم تغيّر). بينما be used to فهي حال في الحاضر أو الماضي: I was used to the old keyboard. = كنت معتاداً على اللوحة القديمة. والنفي: was not used to / cannot get used to / could not get used to.'
            ]),
            S('قصة قصيرة: الأصابع نفسها والمفاتيح الجديدة', [
              'Leila had typed on the same keyboard for fifteen years. She was used to the old keys, and her fingers moved without thinking. One day, her company bought new keyboards with a different letter order. \"You will get used to it in a week,\" her manager said. But Leila was not used to the new layout at all. On the first day, she was slower than ever; she could not get used to where the letters were. \"I will never get used to this!\" she shouted. Her colleague, Omar, laughed. \"I have been using it for a month, and I am used to it now. You just need practice.\" Leila practiced twenty minutes every evening. At first, she kept looking at the keys. After two weeks, her fingers began to remember. Within a month, she was used to the new keyboard, and she was even faster than before. \"I am used to it now,\" she told Omar, \"but I will never get used to change!\"',
              'كانت ليلى تطبع على لوحة المفاتيح نفسها منذ خمسة عشر عاماً. كانت معتادة على المفاتيح القديمة، وكانت أصابعها تتحرك دون تفكير. في أحد الأيام، اشترت شركتها لوحات مفاتيح جديدة بترتيب حروف مختلف. قال مديرها: «ستعتاد عليها في أسبوع». لكن ليلى لم تكن معتادة على التخطيط الجديد إطلاقاً. في اليوم الأول، كانت أبطأ من أي وقت؛ لم تستطع التعوّد على أماكن الحروف. صرخت: «لن أعتاد هذا أبداً!» ضحك زميلها عمر: «أستخدمها منذ شهر، وأنا معتاد عليها الآن. أنت فقط تحتاجين إلى تدريب». تدربت ليلى عشرين دقيقة كل مساء. في البداية، ظلت تنظر إلى المفاتيح. بعد أسبوعين، بدأت أصابعها تتذكر. خلال شهر، كانت معتادة على لوحة المفاتيح الجديدة، وكانت أسرع من قبل. قالت لعمر: «أنا معتادة عليها الآن، لكنني لن أعتاد التغيير أبداً!»',
              'لاحظ: was used to the old keys / was not used to the new layout / am used to it now / was used to the new keyboard (be used to + اسم = حالة اعتياد)، will get used to it / could not get used to / will never get used to this / will never get used to change (get used to + اسم = عملية الاعتياد).'
            ])
          ],
          examples: [
            E('She was used to the old keys.', 'كانت معتادة على المفاتيح القديمة.', 'be used to + اسم = حالة'),
            E('You will get used to the new keyboard in a week.', 'ستعتاد على لوحة المفاتيح الجديدة في أسبوع.', 'get used to = عملية + مستقبل'),
            E('I am used to waking up early.', 'أنا معتاد على الاستيقاظ مبكراً.', 'be used to + -ing'),
            E('She could not get used to where the letters were.', 'لم تستطع التعوّد على أماكن الحروف.', 'could not get used to + اسم'),
            E('I will never get used to change!', 'لن أعتاد التغيير أبداً!', 'get used to + اسم')
          ],
          pron: [
            P('keyboard', '/ˈkiːbɔːrd/', 'كي-بورد', 'النبر على الأول'),
            P('layout', '/ˈleɪaʊt/', 'لَيْ-آوت', 'النبر على الأول'),
            P('letter', '/ˈletər/', 'لِ-تَر', 'النبر على الأول'),
            P('colleague', '/ˈkɑːliːɡ/', 'كا-ليگ', 'النبر على الأول'),
            P('practice', '/ˈpræktɪs/', 'پراك-تِس', 'النبر على الأول'),
            P('change', '/tʃeɪndʒ/', 'تشينج', 'الحركة /eɪ/')
          ],
          vocab: [
            V('keyboard', 'لوحة مفاتيح', 'اسم', '/ˈkiːbɔːrd/', 'Leila had typed on the same keyboard for fifteen years.', 'كانت ليلى تطبع على لوحة المفاتيح نفسها منذ خمسة عشر عاماً.'),
            V('layout', 'تخطيط / ترتيب', 'اسم', '/ˈleɪaʊt/', 'She was not used to the new layout of the letters.', 'لم تكن معتادة على التخطيط الجديد للحروف.'),
            V('key', 'مفتاح', 'اسم', '/kiː/', 'She kept looking at the keys while typing.', 'ظلت تنظر إلى المفاتيح أثناء الطباعة.'),
            V('letter', 'حرف / رسالة', 'اسم', '/ˈletər/', 'The new keyboards had a different letter order.', 'كانت اللوحات الجديدة بترتيب حروف مختلف.'),
            V('colleague', 'زميل عمل', 'اسم', '/ˈkɑːliːɡ/', 'Her colleague Omar had used the keyboard for a month.', 'كان زميلها عمر قد استخدم اللوحة شهراً.'),
            V('slower', 'أبطأ', 'صفة (مقارنة)', '/ˈsloʊər/', 'On the first day, Leila was slower than ever.', 'في اليوم الأول، كانت ليلى أبطأ من أي وقت.'),
            V('practise', 'يتدرب', 'فعل', '/ˈpræktɪs/', 'Leila practised twenty minutes every evening.', 'كانت ليلى تتدرب عشرين دقيقة كل مساء.'),
            V('fingertip', 'طرف الإصبع', 'اسم', '/ˈfɪŋɡərtɪp/', 'Within a month, her fingertips remembered the keys.', 'خلال شهر، تذكرت أطراف أصابعها المفاتيح.')
          ],
          grammar: [
            G('be used to / get used to', 'be used to / get used to', [
              'be used to + اسم / -ing = اعتاد عليه (حالة): She was used to the old keys. / I am used to waking up early. / I am used to it now.',
              'get used to + اسم / -ing = يتعوّد تدريجياً (عملية): You will get used to the new keyboard. / She could not get used to the new layout. / I will never get used to change.',
              'الفرق عن used to + مصدر (عادة ماضية): I used to type on the old keyboard. وبعد be/get used to لا يأتي المصدر: (خطأ) I am used to wake up early → I am used to waking up early.'
            ], [
              E('I am used to studying at night.', 'أنا معتاد على الدراسة ليلاً.', 'be used to + -ing'),
              E('He is getting used to his new school.', 'هو يتعوّد تدريجياً على مدرسته الجديدة.', 'get used to + اسم')
            ])
          ],
          mistakes: [
            M('I am used to wake up early.', 'I am used to waking up early.', 'بعد be used to يأتي اسم أو -ing لا مصدر.'),
            M('She will get used to type on the new keyboard.', 'She will get used to typing on the new keyboard.', 'بعد get used to يأتي -ing.'),
            M('I used to the old keyboard now.', 'I am used to the old keyboard now.', 'للحالة الراهنة: be used to.'),
            M('He is getting used to work late.', 'He is getting used to working late.', 'get used to + -ing.')
          ],
          dialogues: [
            DLG('ليلى وعمر', 'بعد أسبوعين من استخدام لوحة المفاتيح الجديدة.', [
              ['عمر', 'Leila, why are you typing so slowly today?', 'ليلى، لماذا تطبعين ببطء شديد اليوم؟'],
              ['ليلى', 'I was used to the old keyboard for fifteen years. I cannot get used to this new layout!', 'كنت معتادة على اللوحة القديمة خمسة عشر عاماً. لا أستطيع التعوّد على هذا التخطيط الجديد!'],
              ['عمر', 'Don\'t worry. I have been using it for a month, and I am used to it now.', 'لا تقلقي. أستخدمه منذ شهر، وأنا معتاد عليه الآن.'],
              ['ليلى', 'How did you get used to it so fast?', 'كيف اعتدت عليه بهذه السرعة؟'],
              ['عمر', 'I practised twenty minutes every evening. Your fingers will get used to the new keys sooner than you think.', 'تدربت عشرين دقيقة كل مساء. ستعتاد أصابعك على المفاتيح الجديدة أسرع مما تتخيلين.'],
              ['ليلى', 'Maybe. But I will never get used to change!', 'ربما. لكنني لن أعتاد التغيير أبداً!']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: She is used to ____ up early every day.', ['waking', 'wake', 'woke', 'to wake'], 0, 'be used to + -ing.'),
            X.mcq('vocabulary', 'ما معنى «layout»؟', ['تخطيط / ترتيب', 'مفتاح', 'حرف', 'زميل'], 0, 'layout = طريقة ترتيب العناصر.'),
            X.fill('grammar', 'أكمل بالفعل (type) بالشكل الصحيح:', 'She will get used to ____ on the new keyboard.', 'typing', 'get used to + -ing.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['I', 'am', 'used', 'to', 'waking', 'up', 'early.'], 'be used to + -ing.'),
            X.translate('ترجم إلى الإنجليزية: «لن أعتاد التغيير أبداً!»', 'I will never get used to change!', 'get used to + اسم = يتعوّد.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Leila was used to the old keys and could not get used to the new layout at first, but within a month she was used to the new keyboard.', ['كانت ليلى معتادة على المفاتيح القديمة ولم تستطع التعوّد على التخطيط الجديد في البداية، لكن خلال شهر أصبحت معتادة على اللوحة الجديدة', 'كانت ليلى معتادة على اللوحة الجديدة منذ اليوم الأول لأنها تشبه القديمة', 'لم تستطع ليلى التعوّد على اللوحة الجديدة أبداً وعادت إلى القديمة', 'عمر هو من لم يستطع التعوّد على اللوحة الجديدة'], 0, 'was used to = كانت معتادة، could not get used to = لم تستطع التعوّد، was used to = أصبحت معتادة.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'I am used to wake up early.', 'I am used to waking up early.', 'بعد be used to يأتي -ing.'),
            X.writing('اكتب ثلاث جمل عن عاداتك الحالية والتغييرات التي تعوّدت عليها مستخدماً be used to و get used to.', 12, ['used'], 'I am used to studying in the evening after dinner. Last year, I got used to walking to school every morning. I am still getting used to waking up early on Saturdays.', 'be used to للحالة، get used to للعملية.'),
            X.speaking('انطق الجملة موضحاً الفرق بين الاعتياد والتغيّر:', 'She was used to the old keys, but she could not get used to the new layout at first.', 'أبرز was used to ثم get used to.')
          ],
          homework: 'اكتب خمس جمل عن أشياء اعتدت عليها وأشياء تحاول التعوّد عليها مستخدماً be used to و get used to. ثم شاهد القصة السابعة عشرة في B1 عند 61:10:26.'
        }),

        L('الفجل والكعك: make / let + مفعول + فعل', 'Radishes and Cookies: make / let + object + verb', {
          story: { n: 18, t: 221712, titleEn: 'Radishes and Cookies', titleAr: 'الفجل والكعك', book: 'Willpower', rule: 'make / let + object + verb' },
          objectives: [
            'تكوين make + مفعول + مصدر بلا to للتعبير عن الإجبار أو الإقناع.',
            'تكوين let + مفعول + مصدر بلا to للتعبير عن السماح.',
            'التمييز بين make (يجبر / يجعل) و let (يسمح) و allow to.',
            'استخدام الصيغة المبنية للمجهول: be made to + مصدر.'
          ],
          sections: [
            S('make / let + مفعول + فعل: أجبرته أم سمحت له؟', [
              'make + مفعول + مصدر (بلا to) تعني «يجبر / يجعل شخصاً يفعل شيئاً»: The smell made them feel hungry. = جعلتهم الرائحة يشعرون بالجوع. / The effort to say no made them tired. = جعلهم الجهد المبذول في الرفض متعبين.',
              'let + مفعول + مصدر (بلا to) تعني «يسمح / يدع»: The researcher did not let them touch a single cookie. = لم يسمح لهم الباحث بلمس أي كعكة. / We should let our minds rest. = علينا أن ندع أذهاننا تستريح.',
              'قاعدة ذهبية: بعد make و let لا نستخدم to في المعلوم: (خطأ) made them to feel → made them feel. (خطأ) let them to enjoy → let them enjoy. بينما allow تأخذ to: They were allowed to eat the cookies.',
              'في المبني للمجهول: be made + to + مصدر (تبقى to): Some students were made to sit next to the cookies. = أُجبر بعض الطلاب على الجلوس قرب الكعك. أما let في المجهول تُستبدل غالباً بـ be allowed to: They were allowed to eat the cookies. ولاحظ: make + مفعول + صفة أيضاً صحيحة: The news made her sad.'
            ]),
            S('قصة قصيرة: الفجل والكعك', [
              'One afternoon, a group of students entered a room full of fresh cookies. \"You can see the cookies, and you can smell them,\" said the researcher, \"but please do not eat them. You may eat these radishes instead.\" Some students were made to sit next to the cookies for an hour. The warm smell made them feel very hungry, but the researcher did not let them touch a single cookie. Other students were allowed to eat the cookies, and the researchers let them enjoy every bite. Then came a second task: a difficult puzzle. The students who had been made to resist the cookies gave up much sooner. \"The effort to say no made them tired,\" the researcher explained. \"Willpower is like a muscle. If you make it work too hard, it needs a rest.\" The experiment did not make people feel weak; it made them understand something new: self-control uses energy, so we should let our minds rest between hard tasks.',
              'في أحد الأيام بعد الظهر، دخلت مجموعة من الطلاب غرفة مليئة بالكعك الطازج. قال الباحث: «تستطيعون رؤية الكعك وشمّ رائحته، لكن من فضلكم لا تأكلوه. يمكنكم أكل هذا الفجل بدلاً منها». أُجبر بعض الطلاب على الجلوس قرب الكعك لمدة ساعة. جعلتهم الرائحة الدافئة يشعرون بجوع شديد، لكن الباحث لم يسمح لهم بلمس أي كعكة. وسُمح لطلاب آخرين بأكل الكعك، وتركهم الباحثون يستمتعون بكل قضمة. ثم جاءت مهمة ثانية: أحجية صعبة. أما الطلاب الذين أُجبروا على مقاومة الكعك فاستسلموا أسرع بكثير. شرح الباحث: «إن الجهد المبذول لقول لا جعلهم متعبين. الإرادة كالعضلة. إذا أجبرتها على العمل أكثر من اللازم، فإنها تحتاج إلى راحة». لم تجعل التجربة الناس يشعرون بالضعف؛ بل جعلتهم يفهمون شيئاً جديداً: ضبط النفس يستخدم الطاقة، لذلك علينا أن ندع أذهاننا تستريح بين المهام الصعبة.',
              'لاحظ: made them feel (make + مفعول + مصدر بلا to)، did not let them touch / let them enjoy / let our minds rest (let + مفعول + مصدر)، were made to sit / had been made to resist (مبني للمجهول: be made to + مصدر)، were allowed to eat (allow + to).'
            ])
          ],
          examples: [
            E('The warm smell made them feel very hungry.', 'جعلتهم الرائحة الدافئة يشعرون بجوع شديد.', 'make + مفعول + مصدر بلا to'),
            E('The researcher did not let them touch a single cookie.', 'لم يسمح لهم الباحث بلمس أي كعكة.', 'let + مفعول + مصدر'),
            E('Some students were made to sit next to the cookies.', 'أُجبر بعض الطلاب على الجلوس قرب الكعك.', 'مجهول: be made to + مصدر'),
            E('The researchers let them enjoy every bite.', 'تركهم الباحثون يستمتعون بكل قضمة.', 'let = يسمح / يدع'),
            E('We should let our minds rest between hard tasks.', 'علينا أن ندع أذهاننا تستريح بين المهام الصعبة.', 'let + مفعول + مصدر')
          ],
          pron: [
            P('radish', '/ˈrædɪʃ/', 'را-دِش', 'الجمع radishes'),
            P('cookie', '/ˈkʊki/', 'كو-كي', 'النبر على الأول'),
            P('researcher', '/rɪˈsɜːrtʃər/', 'رِ-سِر-تشَر', 'النبر على الثاني'),
            P('resist', '/rɪˈzɪst/', 'رِ-زيست', 'النبر على الثاني'),
            P('puzzle', '/ˈpʌzl/', 'پَ-زِل', 'النبر على الأول'),
            P('willpower', '/ˈwɪlpaʊər/', 'وِل-پاو-أر', 'النبر على الأول')
          ],
          vocab: [
            V('radish', 'فجل', 'اسم', '/ˈrædɪʃ/', 'You may eat these radishes instead of the cookies.', 'يمكنكم أكل هذا الفجل بدلاً من الكعك.'),
            V('cookie', 'كعكة / بسكويت', 'اسم', '/ˈkʊki/', 'The room was full of fresh cookies.', 'كانت الغرفة مليئة بالكعك الطازج.'),
            V('smell', 'رائحة', 'اسم', '/smel/', 'The warm smell made them feel very hungry.', 'جعلتهم الرائحة الدافئة يشعرون بجوع شديد.'),
            V('researcher', 'باحث', 'اسم', '/rɪˈsɜːrtʃər/', 'The researcher did not let them touch a cookie.', 'لم يسمح لهم الباحث بلمس كعكة.'),
            V('resist', 'يقاوم', 'فعل', '/rɪˈzɪst/', 'The students had been made to resist the cookies.', 'أُجبر الطلاب على مقاومة الكعك.'),
            V('bite', 'قضمة', 'اسم', '/baɪt/', 'They let them enjoy every bite.', 'تركهم يستمتعون بكل قضمة.'),
            V('puzzle', 'أحجية / لغز', 'اسم', '/ˈpʌzl/', 'Then came a second task: a difficult puzzle.', 'ثم جاءت مهمة ثانية: أحجية صعبة.'),
            V('willpower', 'قوة الإرادة', 'اسم', '/ˈwɪlpaʊər/', 'Willpower is like a muscle, the researcher explained.', 'الإرادة كالعضلة، شرح الباحث.')
          ],
          grammar: [
            G('make / let + مفعول + فعل', 'make / let + object + verb', [
              'make + مفعول + مصدر بلا to = يجبر / يجعل: The smell made them feel hungry. / The effort made them tired. / (خطأ) made them to feel → made them feel.',
              'let + مفعول + مصدر بلا to = يسمح / يدع: The researcher did not let them touch a cookie. / Let our minds rest. / (خطأ) let them to enjoy → let them enjoy.',
              'المبني للمجهول: be made + to + مصدر: They were made to sit next to the cookies. وللسماح في المجهول: be allowed to: They were allowed to eat the cookies.'
            ], [
              E('My parents made me clean my room.', 'أجبرني والداي على تنظيف غرفتي.', 'make + me + مصدر'),
              E('She let me borrow her book.', 'سمحت لي باستعارة كتابها.', 'let + me + مصدر')
            ])
          ],
          mistakes: [
            M('The smell made them to feel hungry.', 'The smell made them feel hungry.', 'make + مفعول + مصدر بلا to.'),
            M('The researcher did not let them to touch a cookie.', 'The researcher did not let them touch a cookie.', 'let + مفعول + مصدر بلا to.'),
            M('They were made sit next to the cookies.', 'They were made to sit next to the cookies.', 'في المجهول: be made to + مصدر.'),
            M('She allowed me borrow her book.', 'She allowed me to borrow her book.', 'allow تأخذ to بخلاف let.')
          ],
          dialogues: [
            DLG('الباحث والمتطوعة', 'في غرفة التجربة مليئة بالكعك.', [
              ['الباحث', 'Please sit here. You can look at the cookies, but do not eat them.', 'من فضلك اجلس هنا. يمكنك النظر إلى الكعك، لكن لا تأكله.'],
              ['المتطوعة', 'Can I eat these radishes?', 'هل يمكنني أكل هذا الفجل؟'],
              ['الباحث', 'Yes, you may. But the smell of the cookies must not make you touch them.', 'نعم يمكنك. لكن يجب ألا تجعلك رائحة الكعك تلمسها.'],
              ['المتطوعة', 'You are making me sit next to them for a whole hour! This is hard.', 'أنت تجبرني على الجلوس قربها ساعة كاملة! هذا صعب.'],
              ['الباحث', 'I know. I do not let you eat a single cookie, but you are allowed to eat as many radishes as you like.', 'أعرف. لا أسمح لك بأكل كعكة واحدة، لكن يُسمح لك بأكل ما تشائين من الفجل.'],
              ['المتطوعة', 'Then I will let the radishes help me. And after this hour, let me have one cookie, please!', 'إذن سأدع الفجل يساعدني. وبعد هذه الساعة، دعني آكل كعكة واحدة، من فضلك!']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: The smell made them ____ very hungry.', ['feel', 'to feel', 'feeling', 'felt'], 0, 'make + مفعول + مصدر بلا to.'),
            X.mcq('vocabulary', 'ما معنى «resist»؟', ['يقاوم', 'يستمتع', 'يأكل', 'يستسلم'], 0, 'resist = يقاوم شيئاً ويرفض الاستسلام له.'),
            X.fill('grammar', 'أكمل بالفعل (touch) بالشكل الصحيح:', 'The researcher did not let them ____ a single cookie.', 'touch', 'let + مفعول + مصدر بلا to.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['The', 'warm', 'smell', 'made', 'them', 'feel', 'hungry.'], 'make + مفعول + مصدر.'),
            X.translate('ترجم إلى الإنجليزية: «علينا أن ندع أذهاننا تستريح.»', 'We should let our minds rest.', 'let + مفعول + مصدر بلا to.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'The researcher did not let the students eat the cookies, and the effort made them tired.', ['لم يسمح الباحث للطلاب بأكل الكعك، والجهد جعلهم متعبين', 'سمح الباحث للطلاب بأكل الكعك والجهد جعلهم سعداء', 'الطلاب لم يجتهدوا في مقاومة الكعك فلم يتعبوا', 'الباحث أجبر الطلاب على أكل الفجل فقط دون كعك'], 0, 'did not let them eat = لم يسمح لهم، made them tired = جعلهم متعبين.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'The smell made them to feel hungry.', 'The smell made them feel hungry.', 'بعد make لا يأتي to في المعلوم.'),
            X.writing('اكتب ثلاث جمل عن مواقف أُجبرت أو سُمح لك فيها بشيء مستخدماً make و let.', 12, ['made', 'let'], 'My teacher made me present my project in front of the class. My parents let me stay up late on Friday. The rain made us stay at home all weekend.', 'make + مفعول + مصدر، let + مفعول + مصدر.'),
            X.speaking('انطق الجملة موضحاً الإجبار والسماح:', 'The smell made them feel hungry, but the researcher did not let them touch a single cookie.', 'أبرز made them feel ثم did not let them touch.')
          ],
          homework: 'اكتب خمس جمل عن أشياء أجبرك الآخرون عليها وأشياء سمحوا لك بها مستخدماً make و let. ثم شاهد القصة الثامنة عشرة في B1 عند 61:35:12.'
        }),

        L('غبار الرخام: الأفعال + -ing أو to', 'The Marble Dust: Verbs + -ing or to', {
          story: { n: 19, t: 223183, titleEn: 'The Marble Dust', titleAr: 'غبار الرخام', book: 'The 48 Laws of Power', rule: 'Verbs + -ing or to' },
          objectives: [
            'استخدام الأفعال التي يتبعها -ing: enjoy, keep, suggest, give up, mind, avoid, consider.',
            'استخدام الأفعال التي يتبعها to + مصدر: decide, promise, manage, agree, refuse, learn, hope, plan.',
            'التمييز بين stop + -ing و stop + to، و remember / forget + -ing أو to.',
            'سرد قصة فنية عن التعلم والتدريب باستخدام الأنماط الصحيحة.'
          ],
          sections: [
            S('الفعل + -ing أم الفعل + to؟', [
              'أفعال يأتي بعدها -ing: enjoy (يستمتع)، keep (يواصل)، suggest (يقترح)، give up (يتخلى عن)، mind (يكترث / يمانع)، avoid (يتجنب)، consider (يفكر في)، risk (يجازف): He enjoys working with marble. / He kept hiding the blue vein. / I do not mind starting again.',
              'أفعال يأتي بعدها to + مصدر: decide (يقرر)، promise (يوعد)، manage (يتمكن)، agree (يوافق)، refuse (يرفض)، learn (يتعلم)، hope (يأمل)، plan (يخطط)، offer (يعرض): He promised to finish it in six months. / Marco decided to follow the advice. / He managed to finish the statue.',
              'أفعال تقبل الصيغتين مع اختلاف المعنى: stop + -ing = يتوقف عن فعل: He stopped hiding the vein. / stop + to + مصدر = يتوقف لكي يفعل: He stopped to clean his tools. / remember + -ing = يتذكر أنه فعل: I remember meeting him. / remember + to = يتذكر أن يفعل: Remember to lock the door.',
              'الكثير من الأفعال الأخرى تأخذ -ing، مثل finish و practise، وبعضها يأخذ to مثل want و need. ولا نخلط بين النمطين: (خطأ) He suggested to use the vein → He suggested using the vein. (خطأ) He decided following → He decided to follow. (خطأ) He gave up to fight → He gave up fighting.'
            ]),
            S('قصة قصيرة: غبار الرخام', [
              'In a small workshop in Florence, a young sculptor named Marco was asked to carve a statue of a lion for the city square. He enjoyed working with marble, and he had promised to finish it in six months. But the marble had a blue vein, and Marco kept hiding it under extra stone. One day, an older artist visited him and suggested reading the stone instead of fighting it. \"You should stop hiding the vein,\" he said. \"Try to use it as the lion\'s tail.\" Marco decided to follow the advice. He had to give up his first design, but he did not mind starting again. He worked calmly and managed to finish the statue just in time. When visitors saw the blue vein shining in the tail, they agreed that it was the most beautiful part. \"I learned to listen to the marble,\" Marco said later. \"Sometimes, the stone that seems wrong is exactly what you need.\"',
              'في ورشة صغيرة في فلورنسا، طُلب من نحات شاب اسمه ماركو أن ينحت تمثال أسد لساحة المدينة. كان يستمتع بالعمل مع الرخام، وكان قد وعد بإنهائه في ستة أشهر. لكن الرخام كان فيه عرق أزرق، وظل ماركو يخفيه تحت حجر إضافي. في أحد الأيام، زاره فنان أكبر منه واقترح قراءة الحجر بدلاً من محاربته. قال: «عليك أن تتوقف عن إخفاء العرق. حاول أن تستخدمه كذيل الأسد». قرر ماركو أن يتبع النصيحة. اضطر إلى التخلي عن تصميمه الأول، لكنه لم يمانع البدء من جديد. عمل بهدوء وتمكن من إنهاء التمثال في الوقت المحدد. عندما رأى الزوار العرق الأزرق يلمع في الذيل، وافقوا على أنه أجمل جزء. قال ماركو لاحقاً: «تعلمت أن أصغي إلى الرخام. أحياناً، الحجر الذي يبدو خطأً هو بالضبط ما تحتاجه».',
              'لاحظ: enjoyed working (enjoy + -ing)، had promised to finish (promise + to)، kept hiding (keep + -ing)، suggested reading (suggest + -ing)، stop hiding (stop + -ing)، decided to follow (decide + to)، give up his first design (give up + اسم؛ give up fighting)، did not mind starting (mind + -ing)، managed to finish (manage + to)، agreed that / learned to listen (learn + to).'
            ])
          ],
          examples: [
            E('He enjoyed working with marble.', 'كان يستمتع بالعمل مع الرخام.', 'enjoy + -ing'),
            E('He had promised to finish it in six months.', 'كان قد وعد بإنهائه في ستة أشهر.', 'promise + to + مصدر'),
            E('Marco kept hiding the blue vein.', 'ظل ماركو يخفي العرق الأزرق.', 'keep + -ing'),
            E('He suggested reading the stone instead of fighting it.', 'اقترح قراءة الحجر بدلاً من محاربته.', 'suggest + -ing'),
            E('He decided to follow the advice.', 'قرر أن يتبع النصيحة.', 'decide + to + مصدر')
          ],
          pron: [
            P('workshop', '/ˈwɜːrkʃɑːp/', 'وِرک-شاپ', 'النبر على الأول'),
            P('sculptor', '/ˈskʌlptər/', 'سكَلپ-تَر', 'حرف l خفيف'),
            P('carve', '/kɑːrv/', 'كارڤ', 'النهاية /ɑːrv/'),
            P('marble', '/ˈmɑːrbl/', 'مار-بِل', 'النبر على الأول'),
            P('vein', '/veɪn/', 'ڤين', 'الحركة /eɪ/'),
            P('advice', '/ədˈvaɪs/', 'أَد-ڤايس', 'النبر على الثاني')
          ],
          vocab: [
            V('workshop', 'ورشة', 'اسم', '/ˈwɜːrkʃɑːp/', 'Marco worked in a small workshop in Florence.', 'كان ماركو يعمل في ورشة صغيرة في فلورنسا.'),
            V('sculptor', 'نحّات', 'اسم', '/ˈskʌlptər/', 'A young sculptor named Marco carved the lion.', 'نحت نحات شاب اسمه ماركو الأسد.'),
            V('carve', 'ينحت', 'فعل', '/kɑːrv/', 'He was asked to carve a statue of a lion.', 'طُلب منه نحت تمثال لأسد.'),
            V('marble', 'رخام', 'اسم', '/ˈmɑːrbl/', 'He enjoyed working with marble.', 'كان يستمتع بالعمل مع الرخام.'),
            V('vein', 'عرق (في الحجر)', 'اسم', '/veɪn/', 'The marble had a blue vein.', 'كان في الرخام عرق أزرق.'),
            V('advice', 'نصيحة', 'اسم', '/ədˈvaɪs/', 'Marco decided to follow the advice.', 'قرر ماركو أن يتبع النصيحة.'),
            V('design', 'تصميم', 'اسم', '/dɪˈzaɪn/', 'He had to give up his first design.', 'اضطر إلى التخلي عن تصميمه الأول.'),
            V('suggest', 'يقترح', 'فعل', '/səˈdʒest/', 'The older artist suggested reading the stone.', 'اقترح الفنان الأكبر قراءة الحجر.')
          ],
          grammar: [
            G('الأفعال + -ing أو to', 'Verbs + -ing or to', [
              'أفعال + -ing: enjoy, keep, suggest, give up, mind, avoid, consider, finish, practise: He enjoys working with marble. / He suggested reading the stone. / I do not mind starting again.',
              'أفعال + to + مصدر: decide, promise, manage, agree, refuse, learn, hope, plan, offer: He decided to follow the advice. / He promised to finish it. / He managed to finish the statue.',
              'فرق المعنى: stop + -ing = يتوقف عن فعل: He stopped hiding the vein. / stop + to = يتوقف لكي يفعل: He stopped to clean his tools. / remember + -ing = يتذكر فعلاً ماضياً: I remember meeting him. / remember + to = يتذكر أن يفعل: Remember to lock the door.'
            ], [
              E('She suggests starting the project tomorrow.', 'تقترح بدء المشروع غداً.', 'suggest + -ing'),
              E('He refused to give up his design.', 'رفض التخلي عن تصميمه.', 'refuse + to + مصدر')
            ])
          ],
          mistakes: [
            M('He suggested to use the blue vein.', 'He suggested using the blue vein.', 'suggest + -ing.'),
            M('He decided following the advice.', 'He decided to follow the advice.', 'decide + to + مصدر.'),
            M('He gave up to fight the stone.', 'He gave up fighting the stone.', 'give up + -ing.'),
            M('He kept to hide the blue vein.', 'He kept hiding the blue vein.', 'keep + -ing.')
          ],
          dialogues: [
            DLG('ماركو والفنان الأكبر', 'في الورشة أمام كتلة الرخام.', [
              ['الفنان', 'Marco, why do you keep hiding the blue vein?', 'ماركو، لماذا تستمر في إخفاء العرق الأزرق؟'],
              ['ماركو', 'I want the lion to look perfect. I promised to finish a white statue.', 'أريد الأسد أن يبدو مثالياً. وعدت بإنهاء تمثال أبيض.'],
              ['الفنان', 'I suggest reading the stone instead of fighting it. Stop hiding the vein and try to use it.', 'أقترح قراءة الحجر بدلاً من محاربته. توقف عن إخفاء العرق وحاول استخدامه.'],
              ['ماركو', 'You mean as part of the lion\'s tail?', 'تقصد كجزء من ذيل الأسد؟'],
              ['الفنان', 'Exactly. You will have to give up your first design, but do not mind starting again.', 'بالضبط. ستضطر إلى التخلي عن تصميمك الأول، لكن لا تمانع البدء من جديد.'],
              ['ماركو', 'You are right. I have decided to follow your advice. I will learn to listen to the marble.', 'أنت على حق. لقد قررت أن أتبع نصيحتك. سأتعلم أن أصغي إلى الرخام.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: He suggested ____ the stone instead of fighting it.', ['reading', 'to read', 'read', 'reads'], 0, 'suggest + -ing.'),
            X.mcq('vocabulary', 'ما معنى «vein» في الرخام؟', ['عرق / خط ملون', 'أداة نحت', 'ورشة', 'لون أبيض'], 0, 'vein = خط أو عرق طبيعي في الحجر.'),
            X.fill('grammar', 'أكمل بالفعل (finish) بالشكل الصحيح:', 'He promised ____ the statue in six months.', 'to finish', 'promise + to + مصدر.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['He', 'kept', 'hiding', 'the', 'blue', 'vein.'], 'keep + -ing.'),
            X.translate('ترجم إلى الإنجليزية: «قرر ماركو أن يتبع النصيحة.»', 'Marco decided to follow the advice.', 'decide + to + مصدر.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Marco kept hiding the blue vein until an older artist suggested reading the stone, and he decided to follow the advice.', ['ظل ماركو يخفي العرق الأزرق حتى اقترح فنان أكبر قراءة الحجر، فقرر اتباع النصيحة', 'قرر ماركو إخفاء العرق الأزرق بعد أن نصحه الفنان الأكبر بذلك', 'الفنان الأكبر اقترح على ماركو التخلي عن النحت نهائياً', 'ماركو رفض نصيحة الفنان الأكبر وأكمل تصميمه الأول'], 0, 'kept hiding = ظل يخفي، suggested reading = اقترح قراءة، decided to follow = قرر اتباع.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'He suggested to use the blue vein.', 'He suggested using the blue vein.', 'suggest + -ing.'),
            X.writing('اكتب ثلاث جمل عن تعلمك أو هواياتك مستخدماً أفعالاً تأخذ -ing وأفعالاً تأخذ to.', 14, ['enjoy', 'decided'], 'I enjoy drawing faces and animals. Last year, I decided to learn how to draw with a pencil. I also managed to finish my first small comic book, and I hope to make another one next summer.', 'enjoy + -ing، decide/manage/hope + to + مصدر.'),
            X.speaking('انطق الجملة موضحاً النمطين:', 'He enjoyed working with marble, but he decided to follow the advice and stop hiding the vein.', 'أبرز working و hiding بعد enjoyed/stop، و to follow بعد decided.')
          ],
          homework: 'اكتب خمس جمل عن هواياتك وتعلمك مستخدماً أفعالاً متنوعة تأخذ -ing مرة و to مرة. ثم شاهد القصة التاسعة عشرة في B1 عند 61:59:43.'
        }),

        L('اثنتان وعشرون دقيقة: although / even though', '22 Minutes: although / even though', {
          story: { n: 20, t: 224850, titleEn: '22 Minutes', titleAr: 'اثنتان وعشرون دقيقة', book: 'Outliers', rule: 'although / even though' },
          objectives: [
            'استخدام although و even though + جملة كاملة للتعبير عن التناقض.',
            'التمييز بين although (رغم أن) و even though (رغم أن — أقوى في التأكيد).',
            'استخدام in spite of / despite + اسم أو -ing للتناقض.',
            'تجنب الجمع بين although و but في الجملة الواحدة.'
          ],
          sections: [
            S('although / even though: رغم أن', [
              'نستخدم although + جملة كاملة (فاعل + فعل) للربط بين فكرتين متعاكستين: Although the classroom was the same, the children who arrived early scored better. = رغم أن الفصل كان نفسه، حصل الأطفال الذين وصلوا مبكراً على درجات أفضل.',
              'even though تعني المعنى نفسه لكنها أقوى في التأكيد على المفارقة: Even though the school was only three kilometers away, the trip often took forty minutes. = رغم أن المدرسة كانت على بعد ثلاثة كيلومترات فقط، فإن الرحلة كانت تستغرق غالباً أربعين دقيقة.',
              'though أقل رسمية وتأتي في نهاية الجملة أيضاً: The change seemed small. The results were amazing, though. ولا نجمع although / even though مع but: (خطأ) Although the change was small, but scores rose → Although the change was small, scores rose.',
              'in spite of / despite + اسم أو ضمير أو -ing (بلا جملة كاملة): Despite the long trip, the children did well. / In spite of having no money for private lessons, some parents saw a new chance. لاحظ الفرق: although + جملة / despite + اسم.'
            ]),
            S('قصة قصيرة: اثنتان وعشرون دقيقة', [
              'Every morning, a bus left the village at 6:40. Even though the school was only three kilometers away, the trip often took forty minutes because the bus stopped at every farm. One year, a teacher named Rania decided to study how travel affected her students. Although the classroom was the same, the children who arrived early scored better in reading. \"Even though they are not more intelligent, they have more time to review,\" she wrote. The village bought two new buses and changed the route. The trip fell from forty minutes to twenty-two minutes. Although the change seemed small, test scores rose by fifteen percent in one year. \"Even though twenty-two minutes sounds unimportant,\" Rania said, \"time is not just time. It is attention, breakfast and sleep.\" Some parents, though they had no money for private lessons, saw a new chance for their children.',
              'كل صباح، كانت حافلة تغادر القرية في السابعة إلا عشرين دقيقة. رغم أن المدرسة كانت على بعد ثلاثة كيلومترات فقط، كانت الرحلة تستغرق غالباً أربعين دقيقة لأن الحافلة كانت تتوقف عند كل مزرعة. في إحدى السنوات، قررت معلمة اسمها رانيا أن تدرس كيف يؤثر السفر على طلابها. رغم أن الفصل كان نفسه، حصل الأطفال الذين وصلوا مبكراً على درجات أفضل في القراءة. كتبت: «رغم أنهم ليسوا أذكى، لديهم وقت أكبر للمراجعة». اشترت القرية حافلتين جديدتين وغيّرت المسار. انخفضت مدة الرحلة من أربعين دقيقة إلى اثنتين وعشرين دقيقة. رغم أن التغيير بدا صغيراً، ارتفعت درجات الاختبارات خمسة عشر بالمئة في عام واحد. قالت رانيا: «رغم أن اثنتين وعشرين دقيقة تبدو غير مهمة، الوقت ليس مجرد وقت. إنه انتباه وفطور ونوم». بعض الآباء، رغم أنهم لم يكن لديهم مال لدروس خصوصية، رأوا فرصة جديدة لأطفالهم.',
              'لاحظ: Even though the school was... (even though + جملة)، Although the classroom was the same, the children... scored، Even though they are not more intelligent, they have...، Although the change seemed small, test scores rose، Even though twenty-two minutes sounds unimportant، though they had no money (though + جملة).'
            ])
          ],
          examples: [
            E('Although the classroom was the same, the children scored better.', 'رغم أن الفصل كان نفسه، حصل الأطفال على درجات أفضل.', 'although + جملة'),
            E('Even though the school was near, the trip took forty minutes.', 'رغم أن المدرسة كانت قريبة، استغرقت الرحلة أربعين دقيقة.', 'even though لتأكيد المفارقة'),
            E('Although the change seemed small, test scores rose by fifteen percent.', 'رغم أن التغيير بدا صغيراً، ارتفعت درجات الاختبارات خمسة عشر بالمئة.', 'تناقض بين فكرتين'),
            E('Even though they are not more intelligent, they have more time to review.', 'رغم أنهم ليسوا أذكى، لديهم وقت أكبر للمراجعة.', 'even though + مضارع'),
            E('Though they had no money for private lessons, they saw a new chance.', 'رغم أنهم لم يكن لديهم مال لدروس خصوصية، رأوا فرصة جديدة.', 'though في بداية الجملة')
          ],
          pron: [
            P('although', '/ɔːlˈðoʊ/', 'أول-ذو', 'gh صامتة'),
            P('village', '/ˈvɪlɪdʒ/', 'ڤِ-لِج', 'النبر على الأول'),
            P('route', '/ruːt/', 'روت', 'الحركة /uː/ طويلة'),
            P('percent', '/pərˈsent/', 'پَر-سِنت', 'النبر على الثاني'),
            P('unimportant', '/ˌʌnɪmˈpɔːrtnt/', 'أَن-إم-پور-تِنت', 'النبر على الثالث'),
            P('private', '/ˈpraɪvət/', 'پرايف-ِت', 'النبر على الأول')
          ],
          vocab: [
            V('village', 'قرية', 'اسم', '/ˈvɪlɪdʒ/', 'The bus left the village at 6:40 every morning.', 'كانت الحافلة تغادر القرية في 6:40 كل صباح.'),
            V('route', 'مسار / خط سير', 'اسم', '/ruːt/', 'The village changed the bus route.', 'غيّرت القرية مسار الحافلة.'),
            V('trip', 'رحلة', 'اسم', '/trɪp/', 'The trip often took forty minutes.', 'كانت الرحلة تستغرق غالباً أربعين دقيقة.'),
            V('score', 'درجة / يسجل', 'اسم / فعل', '/skɔːr/', 'Test scores rose by fifteen percent in one year.', 'ارتفعت درجات الاختبارات خمسة عشر بالمئة في عام واحد.'),
            V('rise', 'يرتفع', 'فعل', '/raɪz/', 'Scores rose by fifteen percent in one year.', 'ارتفعت الدرجات خمسة عشر بالمئة في عام واحد.'),
            V('review', 'يراجع', 'فعل', '/rɪˈvjuː/', 'They have more time to review their lessons.', 'لديهم وقت أكبر لمراجعة دروسهم.'),
            V('unimportant', 'غير مهم', 'صفة', '/ˌʌnɪmˈpɔːrtnt/', 'Even though twenty-two minutes sounds unimportant, it changed everything.', 'رغم أن اثنتين وعشرين دقيقة تبدو غير مهمة، غيّرت كل شيء.'),
            V('chance', 'فرصة', 'اسم', '/tʃæns/', 'The parents saw a new chance for their children.', 'رأى الآباء فرصة جديدة لأطفالهم.')
          ],
          grammar: [
            G('although / even though', 'although / even though', [
              'although / even though / though + جملة كاملة = رغم أن: Although the classroom was the same, the children scored better. / Even though the school was near, the trip took forty minutes. / Though they had no money, they saw a new chance.',
              'even though أقوى في التأكيد على المفارقة من although. وthough أقل رسمية وتأتي في نهاية الجملة أيضاً: The results were amazing, though.',
              'لا نجمع although مع but: (خطأ) Although the change was small, but scores rose → Although the change was small, scores rose. وللاسم أو -ing نستخدم despite / in spite of: Despite the long trip, the children did well.'
            ], [
              E('Although it was raining, we went out.', 'رغم أن المطر كان ينزل، خرجنا.', 'although + جملة'),
              E('Despite the rain, we went out.', 'رغم المطر، خرجنا.', 'despite + اسم')
            ])
          ],
          mistakes: [
            M('Although the change was small, but scores rose.', 'Although the change was small, scores rose.', 'لا نجمع although مع but.'),
            M('Even though the school was near, but the trip took forty minutes.', 'Even though the school was near, the trip took forty minutes.', 'لا نستخدم but بعد even though.'),
            M('Although the long trip, the children did well.', 'Despite the long trip, the children did well.', 'قبل الاسم نستخدم despite / in spite of.'),
            M('Even though they are not more intelligent, but they have more time.', 'Even though they are not more intelligent, they have more time.', 'جملة even though لا تحتاج but.')
          ],
          dialogues: [
            DLG('رانيا ومدير المدرسة', 'بعد صدور نتائج الاختبارات.', [
              ['المدير', 'Rania, do you really think the bus route changed the scores?', 'رانيا، هل تعتقدين حقاً أن مسار الحافلة غيّر الدرجات؟'],
              ['رانيا', 'Even though the classroom was the same, the children who arrived early scored better in reading.', 'رغم أن الفصل كان نفسه، حصل الأطفال الذين وصلوا مبكراً على درجات أفضل في القراءة.'],
              ['المدير', 'But the trip was only twenty-two minutes shorter.', 'لكن الرحلة كانت أقصر باثنتين وعشرين دقيقة فقط.'],
              ['رانيا', 'Even though twenty-two minutes sounds unimportant, time is not just time. It is attention, breakfast and sleep.', 'رغم أن اثنتين وعشرين دقيقة تبدو غير مهمة، الوقت ليس مجرد وقت. إنه انتباه وفطور ونوم.'],
              ['المدير', 'And what about the students who still arrive late?', 'وماذا عن الطلاب الذين ما زالوا يصلون متأخرين؟'],
              ['رانيا', 'Although a few students still arrive late, test scores rose by fifteen percent in one year. Some parents, though they have no money for private lessons, saw a new chance.', 'رغم أن قلة من الطلاب ما زالوا يصلون متأخرين، ارتفعت درجات الاختبارات خمسة عشر بالمئة في عام واحد. بعض الآباء، رغم أنهم لا يملكون مالاً لدروس خصوصية، رأوا فرصة جديدة.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: ____ the change seemed small, test scores rose by fifteen percent.', ['Although', 'Despite', 'But', 'Because'], 0, 'قبل جملة كاملة (the change seemed) نستخدم although.'),
            X.mcq('vocabulary', 'ما معنى «route»؟', ['مسار / خط سير', 'قرية', 'درجة', 'رحلة'], 0, 'route = الطريق الذي تسلكه الحافلة أو الرحلة.'),
            X.fill('grammar', 'أكمل بأداة التناقض المناسبة قبل الاسم:', '____ the long trip, the children did well in reading.', 'Despite', 'قبل الاسم (the long trip) نستخدم despite أو in spite of.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['Although', 'the', 'change', 'seemed', 'small,', 'scores', 'rose.'], 'although + جملة + فاصلة + جملة النتيجة.'),
            X.translate('ترجم إلى الإنجليزية: «رغم أن الفصل كان نفسه، حصل الأطفال على درجات أفضل.»', 'Although the classroom was the same, the children scored better.', 'although + جملة كاملة.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Even though the school was only three kilometers away, the trip took forty minutes, but after the route changed, it fell to twenty-two minutes.', ['رغم أن المدرسة كانت على بعد ثلاثة كيلومترات فقط، كانت الرحلة تستغرق أربعين دقيقة، لكن بعد تغيير المسار انخفضت إلى اثنتين وعشرين دقيقة', 'كانت المدرسة بعيدة جداً والرحلة تستغرق ثلاث ساعات كل صباح', 'تغيّر المسار فزادت الرحلة من عشرين دقيقة إلى أربعين', 'المدرسة كانت قريبة جداً وكانت الرحلة تستغرق اثنتين وعشرين ثانية'], 0, 'Even though = رغم أن، but = لكن، fell to twenty-two minutes = انخفضت إلى 22 دقيقة.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'Although the change was small, but scores rose.', 'Although the change was small, scores rose.', 'لا نجمع although مع but.'),
            X.writing('اكتب ثلاث جمل عن مواقف متناقضة في حياتك مستخدماً although و even though.', 12, ['although', 'even'], 'Although I was tired, I finished my homework. Even though it was raining, we played football after school. Although my English is not perfect, I can understand short stories without a dictionary.', 'although / even though + جملة كاملة.'),
            X.speaking('انطق الجملة موضحاً المفارقة:', 'Even though twenty-two minutes sounds unimportant, it changed the test scores by fifteen percent.', 'أبرز even though في بداية الجملة، ثم النتيجة في نهايتها.')
          ],
          homework: 'اكتب خمس جمل عن تناقضات في حياتك اليومية أو دراستك مستخدماً although و even though. ثم شاهد القصة العشرين في B1 عند 62:27:30.'
        })
      ]
    },
    /* ================= b1-t5: الدورة الخامسة — القصص 21–25 ================= */
    {
      id: 'b1-t5', slug: 'b1-cycle-5-purpose-quantifiers-adjectives-time-phrasal', icon: 'list', color: '#7E22CE',
      ar: 'الدورة الخامسة: الغرض والمحددات والصفات والزمن والأفعال المركبة', en: 'Cycle 5: Purpose, Quantifiers, Adjectives, Time & Phrasal Verbs',
      desc: 'القصص 21–25 من الفيديو: قبل الانطلاق، صبيان عبقريان، المدرب الذي نادراً ما قال «فوز»، ثلاث حلقات من خمسين، الدين الوطني — مع so that / in order to، و both / either / neither، والصفة + حرف الجر، و at first / eventually / in the end، والأفعال المركبة ذات المفعول.',
      lessons: [
        L('قبل الانطلاق: so that / in order to', 'Before the Start: so that / in order to', {
          story: { n: 21, t: 226321, titleEn: 'Before the Start', titleAr: 'قبل الانطلاق', book: 'Thinking, Fast and Slow', rule: 'so that / in order to' },
          objectives: [
            'استخدام in order to / to + مصدر للتعبير عن الغرض عندما يكون الفاعل واحداً.',
            'استخدام so that + جملة (فاعل + can / could / will / would) للتعبير عن الغرض.',
            'استخدام in order not to / so as not to / so that ... not للنفي.',
            'وصف روتين تحضيري وأهدافه بدقة.'
          ],
          sections: [
            S('لِكي / حتى: so that أم in order to؟', [
              'in order to + مصدر (أو to وحدها) تعبّر عن الغرض عندما يكون فاعل الجملتين واحداً: He arrived early in order to check the track. = وصل مبكراً لكي يفحص المضمار. / In order to run fast, you need a focused mind. / She came to help us.',
              'so that + جملة كاملة (فاعل + فعل مساعد can / could / will / would) تعبّر عن الغرض، وتُستخدم خاصة عندما يختلف الفاعل بين الجملتين: He stretched so that his muscles would be ready. = تمدّد لكي تكون عضلاته مستعدة. / Write your worries so that your mind can be free.',
              'النفي: in order not to + مصدر (أو so as not to): He avoided loud music in order not to waste his energy. ومع so that: so that ... not / so that ... wouldn\'t: He wrote the worries down so that he would not forget them.',
              'الفرق العملي: in order to + مصدر مباشرة (بلا فاعل جديد) / so that + فاعل + فعل ناقص. ولا نضع فاعلاً بعد in order to، ولا نضع مصدراً مباشرة بعد so that: (خطأ) in order to his muscles be ready → so that his muscles would be ready. (خطأ) so that check the track → in order to check the track.'
            ]),
            S('قصة قصيرة: قبل الانطلاق', [
              'Before every race, the young runner, Tarek, followed the same routine. He arrived two hours early in order to check the track and his shoes. He stretched slowly so that his muscles would be ready for the start. His coach gave him a small notebook in order to write down his worries before the race. \"Why do you write them?\" Tarek asked. \"So that your mind can be free for the race,\" the coach said. \"In order to run fast, you do not need an empty mind; you need a focused one.\" Tarek also learned to breathe deeply so that his heart would slow down. He started to avoid loud music in order not to waste his energy. On the day of the final, he arrived early as usual, wrote three lines in his notebook, and put his shoes on slowly. He did not win the gold medal, but he ran his best race — because he had prepared his body and his mind before the start.',
              'قبل كل سباق، كان العدّاء الشاب طارق يتبع الروتين نفسه. كان يصل قبل ساعتين لكي يفحص المضمار وحذاءه. كان يتمدد ببطء لكي تكون عضلاته مستعدة للانطلاق. أعطاه مدربه دفتراً صغيراً لكي يكتب فيه مخاوفه قبل السباق. سأل طارق: «لماذا تكتبها؟» قال المدرب: «لكي يكون ذهنك حراً للسباق. لكي تجري بسرعة، لا تحتاج ذهناً فارغاً؛ بل تحتاج ذهناً مركّزاً». تعلم طارق أيضاً أن يتنفس بعمق لكي يبطئ قلبه. وبدأ يتجنب الموسيقى الصاخبة لكي لا يهدر طاقته. في يوم النهائي، وصل مبكراً كعادته، وكتب ثلاثة أسطر في دفتره، وارتدى حذاءه ببطء. لم يفز بالميدالية الذهبية، لكنه ركض أفضل سباق له — لأنه جهّز جسده وذهنه قبل الانطلاق.',
              'لاحظ: in order to check (غرض — فاعل واحد)، so that his muscles would be ready (so that + جملة)، in order to write down، so that your mind can be free، In order to run fast، so that his heart would slow down، in order not to waste his energy (نفي الغرض).'
            ])
          ],
          examples: [
            E('He arrived early in order to check the track.', 'وصل مبكراً لكي يفحص المضمار.', 'in order to + مصدر'),
            E('He stretched so that his muscles would be ready.', 'تمدد لكي تكون عضلاته مستعدة.', 'so that + جملة'),
            E('Write your worries so that your mind can be free.', 'اكتب مخاوفك لكي يكون ذهنك حراً.', 'so that + can'),
            E('He avoided loud music in order not to waste his energy.', 'تجنب الموسيقى الصاخبة لكي لا يهدر طاقته.', 'in order not to + مصدر'),
            E('In order to run fast, you need a focused mind.', 'لكي تجري بسرعة، تحتاج ذهناً مركّزاً.', 'in order to في بداية الجملة')
          ],
          pron: [
            P('race', '/reɪs/', 'رَيس', 'الحركة /eɪ/'),
            P('track', '/træk/', 'تراك', 'الحركة /æ/'),
            P('stretch', '/stretʃ/', 'ستريتش', 'الحركة /e/'),
            P('muscle', '/ˈmʌsl/', 'مَس-ل', 'حرف c صامت'),
            P('breathe', '/briːð/', 'بريذ', 'th مجهورة /ð/'),
            P('focused', '/ˈfoʊkəst/', 'فو-كِست', 'النبر على الأول')
          ],
          vocab: [
            V('race', 'سباق', 'اسم', '/reɪs/', 'Before every race, Tarek followed the same routine.', 'قبل كل سباق، كان طارق يتبع الروتين نفسه.'),
            V('track', 'مضمار', 'اسم', '/træk/', 'He arrived early in order to check the track.', 'وصل مبكراً لكي يفحص المضمار.'),
            V('stretch', 'يتمدد', 'فعل', '/stretʃ/', 'He stretched slowly so that his muscles would be ready.', 'تمدد ببطء لكي تكون عضلاته مستعدة.'),
            V('muscle', 'عضلة', 'اسم', '/ˈmʌsl/', 'Slow stretching prepares the muscles for the start.', 'التمدد البطيء يجهّز العضلات للانطلاق.'),
            V('breathe', 'يتنفس', 'فعل', '/briːð/', 'Tarek breathed deeply so that his heart would slow down.', 'تنفس طارق بعمق لكي يبطئ قلبه.'),
            V('energy', 'طاقة', 'اسم', '/ˈenərdʒi/', 'He avoided loud music in order not to waste his energy.', 'تجنب الموسيقى الصاخبة لكي لا يهدر طاقته.'),
            V('focused', 'مركّز', 'صفة', '/ˈfoʊkəst/', 'To run fast, you need a focused mind.', 'لكي تجري بسرعة، تحتاج ذهناً مركّزاً.'),
            V('routine', 'روتين / عادة منتظمة', 'اسم', '/ruːˈtiːn/', 'Tarek followed the same routine before every race.', 'كان طارق يتبع الروتين نفسه قبل كل سباق.')
          ],
          grammar: [
            G('so that / in order to', 'so that / in order to', [
              'in order to / to + مصدر = لكي (فاعل واحد): He arrived early in order to check the track. / In order to run fast, you need a focused mind.',
              'so that + فاعل + can / could / will / would = لكي / حتى (قد يختلف الفاعل): He stretched so that his muscles would be ready. / Write your worries so that your mind can be free.',
              'النفي: in order not to + مصدر / so as not to + مصدر: He avoided loud music in order not to waste his energy. ومع so that: so that ... would not. ولا نخلط البناءين: (خطأ) so that check the track → in order to check the track.'
            ], [
              E('She spoke slowly so that everyone could understand.', 'تحدثت ببطء لكي يفهم الجميع.', 'so that + جملة'),
              E('I study every day in order to pass the exam.', 'أدرس كل يوم لكي أنجح في الاختبار.', 'in order to + مصدر')
            ])
          ],
          mistakes: [
            M('He arrived early so that check the track.', 'He arrived early in order to check the track.', 'in order to + مصدر مباشرة.'),
            M('He stretched slowly in order to his muscles be ready.', 'He stretched slowly so that his muscles would be ready.', 'قبل جملة كاملة نستخدم so that.'),
            M('In order to not waste energy, he avoided loud music.', 'In order not to waste energy, he avoided loud music.', 'النفي: in order not to + مصدر.'),
            M('Write your worries so that your mind is free for the race? Yes, so that it can be free.', 'Write your worries so that your mind can be free for the race.', 'so that + فاعل + can + مصدر.')
          ],
          dialogues: [
            DLG('طارق ومدربه', 'في المضمار قبل ساعة من السباق النهائي.', [
              ['المدرب', 'Tarek, why do you arrive two hours before every race?', 'طارق، لماذا تصل قبل ساعتين من كل سباق؟'],
              ['طارق', 'In order to check the track and my shoes. I also stretch slowly so that my muscles will be ready.', 'لكي أفحص المضمار وحذائي. كما أتمدد ببطء لكي تكون عضلاتي مستعدة.'],
              ['المدرب', 'Good. And why do you write in that small notebook?', 'جيد. ولماذا تكتب في ذلك الدفتر الصغير؟'],
              ['طارق', 'I write my worries so that my mind can be free for the race.', 'أكتب مخاوفي لكي يكون ذهني حراً للسباق.'],
              ['المدرب', 'And the loud music? I noticed you avoid it now.', 'والموسيقى الصاخبة؟ لاحظت أنك تتجنبها الآن.'],
              ['طارق', 'I avoid it in order not to waste my energy. In order to run fast, I need a focused mind, not an empty one.', 'أتجنبها لكي لا أهدر طاقتي. لكي أجري بسرعة، أحتاج ذهناً مركّزاً لا فارغاً.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: He stretched slowly ____ his muscles would be ready.', ['so that', 'in order to', 'to', 'for'], 0, 'قبل جملة كاملة (فاعل + would) نستخدم so that.'),
            X.mcq('vocabulary', 'ما معنى «focused»؟', ['مركّز', 'مشتت', 'متعب', 'فارغ'], 0, 'focused = منتبه ومركّز على هدف.'),
            X.fill('grammar', 'أكمل بعبارة الغرض المناسبة قبل المصدر:', 'He arrived early ____ check the track.', 'in order to', 'in order to + مصدر للغرض.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['He', 'avoided', 'loud', 'music', 'in', 'order', 'not', 'to', 'waste', 'his', 'energy.'], 'in order not to + مصدر.'),
            X.translate('ترجم إلى الإنجليزية: «أكتب مخاوفي لكي يكون ذهني حراً.»', 'I write my worries so that my mind can be free.', 'so that + فاعل + can + مصدر.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Tarek stretched slowly so that his muscles would be ready, and he avoided loud music in order not to waste his energy.', ['تمدد طارق ببطء لكي تكون عضلاته مستعدة، وتجنب الموسيقى الصاخبة لكي لا يهدر طاقته', 'تمدد طارق بسرعة لكي ينهي السباق قبل الآخرين', 'استمع طارق إلى الموسيقى الصاخبة لكي يسترخي قبل السباق', 'طارق لم يتمدد ولم يتنفس بعمق قبل السباق'], 0, 'so that his muscles would be ready = لكي تكون عضلاته مستعدة، in order not to waste = لكي لا يهدر.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'He arrived early so that check the track.', 'He arrived early in order to check the track.', 'in order to + مصدر مباشرة.'),
            X.writing('اكتب ثلاث جمل عن أهدافك وأسبابها مستخدماً so that و in order to.', 12, ['that', 'order'], 'I study English every day in order to find a better job. I keep a small notebook so that I can remember new words. I sleep early before exams in order to be focused in the morning.', 'in order to + مصدر، so that + جملة.'),
            X.speaking('انطق الجملة موضحاً الغرض:', 'I arrive early in order to check the track, and I write my worries so that my mind can be free.', 'خذ نفساً قصيراً بعد in order to، وأبرز can في جملة so that.')
          ],
          homework: 'اكتب خمس جمل عن عاداتك التحضيرية وأهدافك مستخدماً so that و in order to. ثم شاهد القصة الحادية والعشرين في B1 عند 62:52:01.'
        }),

        L('صبيان عبقريان: both / either / neither', 'Two Brilliant Boys: both / either / neither', {
          story: { n: 22, t: 227970, titleEn: 'Two Brilliant Boys', titleAr: 'صبيان عبقريان', book: 'Outliers', rule: 'both / either / neither' },
          objectives: [
            'استخدام both ... and للتعبير عن الجمع (كلاهما).',
            'استخدام either ... or للتعبير عن الاختيار (إما ... أو).',
            'استخدام neither ... nor للنفي المزدوج (لا ... ولا).',
            'استخدام both of / either of / neither of + ضمير أو اسم معرفة ومعرفة توافق الفعل.'
          ],
          sections: [
            S('both / either / neither: اثنان معاً أم أحدهما أم لا أحد؟', [
              'both = كلاهما (معاً): Both brothers loved puzzles. / Both of them had a private tutor? No. / Both ... and: Both Karim and Jamal won a place in the competition. والفعل مع both يكون جمعاً: Both of them are clever.',
              'either = أي من الاثنين / أحدهما: Either we read together, or we played chess. / Either of the books is useful. / either ... or: You can choose either this book or that one. والفعل مع either يكون مفرداً في الأسلوب الرسمي: Either of them is fine.',
              'neither = لا هذا ولا ذاك (نفي الاثنين): Neither of the boys had a tutor. / Neither ... nor: Neither Karim nor Jamal went to an expensive school. والفعل مع neither مفرد: Neither of them was lazy. ولا نضيف نفيًا آخر: (خطأ) Neither of them did not laugh → Neither of them laughed.',
              'قاعدة النفي: either في النفي = أيضاً (في آخر الجملة بعد not): He did not go to an expensive school either. أما neither فتبدأ جملة النفي: Neither did he. / Neither of them went. و either ... or لا تدخل نفيًا، و neither ... nor نفي بطبيعتها.'
            ]),
            S('قصة قصيرة: صبيان عبقريان', [
              'In a small town, two brothers, Karim and Jamal, were known as \"the brilliant boys.\" Both of them loved puzzles, and both of their parents worked long hours. Neither of the boys had a private tutor, and neither of them went to an expensive school. Yet both of them won a place at the national science competition. \"What did you do differently?\" a teacher asked. \"Either we read together every evening, or we played chess,\" Karim said. \"Both of us liked to solve problems,\" Jamal added. \"When one of us got the answer wrong, neither of us laughed.\" Their mother, who had little money, bought them a set of old books. \"You can choose either this science book or this story book,\" she told them every month. \"But you must finish the one you choose.\" Both brothers agree today that their success came from habit, not money: neither of them was born a genius; both of them simply practised.',
              'في بلدة صغيرة، عُرف شقيقان، كريم وجمال، باسم «الصبيان العبقريان». كلاهما أحب الألغاز، وكلاهما كان والداهما يعملان ساعات طويلة. لم يكن لدى أي من الصبيين مدرّس خصوصي، ولم يذهب أي منهما إلى مدرسة باهظة الثمن. ومع ذلك، فاز كلاهما بمكان في مسابقة العلوم الوطنية. سأل معلم: «ماذا فعلتما بشكل مختلف؟» قال كريم: «إما أن نقرأ معاً كل مساء، أو نلعب الشطرنج». وأضاف جمال: «كلانا أحبّ حل المشكلات. وعندما كان أحدنا يخطئ في الجواب، لم يضحك أيٌّ منا». كانت أمهما، التي كان معها مال قليل، تشتري لهما مجموعة كتب قديمة. كانت تقول لهما كل شهر: «يمكنكما اختيار إما كتاب العلوم هذا أو كتاب القصص هذا. لكن عليكما إنهاء الكتاب الذي تختارانه». يتفق الشقيقان اليوم على أن نجاحهما جاء من العادة لا من المال: لم يولد أي منهما عبقرياً؛ كلاهما تدرب ببساطة.',
              'لاحظ: Both of them loved / both of their parents (كلاهما + جمع)، Neither of the boys had / neither of them went (لا أحد منهما — فعل مثبت بمعنى منفي)، Either we read..., or we played (إما... أو)، Both of us liked، neither of us laughed، either this science book or this story book، Both brothers agree، neither of them was born — both جمع، either/neither مفرد.'
            ])
          ],
          examples: [
            E('Both of them loved puzzles.', 'كلاهما أحب الألغاز.', 'both of + ضمير + جمع'),
            E('Neither of the boys had a private tutor.', 'لم يكن لدى أي من الصبيين مدرّس خصوصي.', 'neither of + فعل مثبت مفرد'),
            E('Either we read together, or we played chess.', 'إما كنا نقرأ معاً، أو نلعب الشطرنج.', 'either ... or للاختيار'),
            E('Neither Karim nor Jamal went to an expensive school.', 'لا كريم ولا جمال ذهب إلى مدرسة باهظة الثمن.', 'neither ... nor للنفي المزدوج'),
            E('You can choose either this book or that one.', 'يمكنك اختيار إما هذا الكتاب أو ذاك.', 'either + اسم + or + اسم')
          ],
          pron: [
            P('brilliant', '/ˈbrɪliənt/', 'برِ-ليَنت', 'النبر على الأول'),
            P('puzzle', '/ˈpʌzl/', 'پَ-زِل', 'النبر على الأول'),
            P('private', '/ˈpraɪvət/', 'پرايف-ِت', 'النبر على الأول'),
            P('tutor', '/ˈtuːtər/', 'تو-تَر', 'النبر على الأول'),
            P('competition', '/ˌkɑːmpəˈtɪʃn/', 'كام-پِ-تِ-شِن', 'النبر على الثالث'),
            P('genius', '/ˈdʒiːniəs/', 'جي-ني-أَس', 'النبر على الأول')
          ],
          vocab: [
            V('brilliant', 'عبقري / لامع', 'صفة', '/ˈbrɪliənt/', 'The two brothers were known as the brilliant boys.', 'عُرف الشقيقان بالصبيين العبقريين.'),
            V('puzzle', 'لغز / أحجية', 'اسم', '/ˈpʌzl/', 'Both of them loved puzzles.', 'كلاهما أحب الألغاز.'),
            V('private tutor', 'مدرّس خصوصي', 'اسم', '/ˈpraɪvət ˈtuːtər/', 'Neither of the boys had a private tutor.', 'لم يكن لدى أي من الصبيين مدرّس خصوصي.'),
            V('competition', 'مسابقة', 'اسم', '/ˌkɑːmpəˈtɪʃn/', 'Both of them won a place at the national science competition.', 'فاز كلاهما بمكان في مسابقة العلوم الوطنية.'),
            V('choose', 'يختار', 'فعل', '/tʃuːz/', 'You can choose either this science book or this story book.', 'يمكنكما اختيار إما كتاب العلوم هذا أو كتاب القصص هذا.'),
            V('agree', 'يتفق / يوافق', 'فعل', '/əˈɡriː/', 'Both brothers agree that success came from habit.', 'يتفق الشقيقان على أن النجاح جاء من العادة.'),
            V('habit', 'عادة', 'اسم', '/ˈhæbɪt/', 'Their success came from habit, not money.', 'جاء نجاحهما من العادة لا من المال.'),
            V('genius', 'عبقري', 'اسم / صفة', '/ˈdʒiːniəs/', 'Neither of them was born a genius.', 'لم يولد أي منهما عبقرياً.')
          ],
          grammar: [
            G('both / either / neither', 'both / either / neither', [
              'both = كلاهما (فعل جمع): Both of them are clever. / Both ... and: Both Karim and Jamal won. / Both of their parents worked.',
              'either = أي من الاثنين (فعل مفرد): Either of the books is useful. / either ... or: Either we read, or we played chess. / You can choose either this book or that one.',
              'neither = لا هذا ولا ذاك (فعل مفرد مثبت): Neither of the boys had a tutor. / Neither ... nor: Neither Karim nor Jamal went to an expensive school. ولا نجمعها مع نفي آخر: (خطأ) Neither of them did not laugh → Neither of them laughed.'
            ], [
              E('Both of my sisters are teachers.', 'كلتا أختيّ معلمتان.', 'both + جمع'),
              E('Neither of the answers is correct.', 'لا أيهما صحيح.', 'neither + فعل مفرد')
            ])
          ],
          mistakes: [
            M('Neither of the boys had not a tutor.', 'Neither of the boys had a tutor.', 'neither نافية بذاتها فلا نضيف not.'),
            M('Both of them was happy.', 'Both of them were happy.', 'both + فعل جمع.'),
            M('Either of the books are useful.', 'Either of the books is useful.', 'either + فعل مفرد في الأسلوب الرسمي.'),
            M('Neither Karim or Jamal went to an expensive school.', 'Neither Karim nor Jamal went to an expensive school.', 'مع neither نستخدم nor لا or.')
          ],
          dialogues: [
            DLG('المعلم وكريم وجمال', 'بعد إعلان نتائج مسابقة العلوم.', [
              ['المعلم', 'Congratulations! Both of you won a place in the national competition.', 'تهانينا! كلاكما فزتم بمكان في المسابقة الوطنية.'],
              ['كريم', 'Thank you. Both of us worked very hard this year.', 'شكراً. كلانا عمل بجد كبير هذا العام.'],
              ['المعلم', 'Did either of you have a private tutor?', 'هل كان لدى أي منكما مدرّس خصوصي؟'],
              ['جمال', 'Neither of us had a tutor, and neither of us went to an expensive school.', 'لم يكن لدى أي منا مدرّس خصوصي، ولم يذهب أي منا إلى مدرسة باهظة الثمن.'],
              ['المعلم', 'Then how did you do it? Either you read together, or you studied alone?', 'إذن كيف فعلتماها؟ إما كنتما تقرآن معاً، أو تدرسان وحدكما؟'],
              ['كريم', 'Both! We read every evening, and neither of us laughed when the other made a mistake. Our mother told us to choose either a science book or a story book, and finish it.', 'كلاهما! كنا نقرأ كل مساء، ولم يكن أي منا يضحك عندما يخطئ الآخر. أمنا كانت تقول لنا اختارا إما كتاب علوم أو كتاب قصص وأنهياه.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: ____ of the boys had a private tutor, so they studied alone.', ['Neither', 'Both', 'Either', 'All'], 0, 'نفي الاثنين → Neither of + فعل مفرد مثبت.'),
            X.mcq('vocabulary', 'ما معنى «private tutor»؟', ['مدرّس خصوصي', 'مدرسة حكومية', 'زميل صف', 'مسابقة'], 0, 'private tutor = معلم يأتي للطالب في البيت أو بشكل فردي.'),
            X.fill('grammar', 'أكمل بالكلمة الصحيحة (either / neither / both / nor):', 'You can choose either a science book ____ a story book.', 'or', 'either ... or للاختيار.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['Both', 'of', 'them', 'loved', 'puzzles', 'and', 'chess.'], 'both of + ضمير + فعل جمع.'),
            X.translate('ترجم إلى الإنجليزية: «لا كريم ولا جمال ذهب إلى مدرسة باهظة الثمن.»', 'Neither Karim nor Jamal went to an expensive school.', 'neither ... nor + فعل مثبت مفرد.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Both of the boys loved puzzles, but neither of them had a private tutor.', ['كلاهما أحب الألغاز، لكن لم يكن لدى أي منهما مدرّس خصوصي', 'لم يحب أي من الصبيين الألغاز ولم يكن لهما مدرّس خصوصي', 'كان لكل منهما مدرّس خصوصي علمه الألغاز', 'أحد الصبيين فقط أحب الألغاز وكان له مدرّس خصوصي'], 0, 'Both of = كلاهما، neither of them had = لم يكن لدى أي منهما.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'Neither of the boys had not a tutor.', 'Neither of the boys had a tutor.', 'neither نافية فلا نضيف not.'),
            X.writing('اكتب ثلاث جمل عن صديقين أو فردين من عائلتك مستخدماً both و either و neither.', 12, ['both', 'neither'], 'Both of my cousins play football very well. Neither of them likes video games. After school, we can either study together or play basketball, and both of us prefer basketball.', 'both لجمع الاثنين، neither للنفي، either ... or للاختيار.'),
            X.speaking('انطق الجملة موضحاً التشابه والاختلاف:', 'Both of them loved puzzles, but neither of them had a private tutor.', 'أبرز Both ثم neither في الجملة الثانية.')
          ],
          homework: 'اكتب خمس جمل عن شخصين تعرفهما مستخدماً both و either و neither. ثم شاهد القصة الثانية والعشرين في B1 عند 63:19:30.'
        }),

        L('المدرب الذي نادراً ما قال «فوز»: الصفة + حرف الجر', 'The Coach Who Rarely Said Win: Adjective + Preposition', {
          story: { n: 23, t: 229662, titleEn: 'The Coach Who Rarely Said Win', titleAr: 'المدرب الذي نادراً ما قال «فوز»', book: 'Mindset', rule: 'Adjective + Preposition' },
          objectives: [
            'حفظ تراكيب الصفة + حرف الجر الشائعة: good at, interested in, afraid of, proud of, famous for, ready for, worried about, tired of.',
            'استخدام responsible for, different from, similar to, full of, kind to, nice to.',
            'تجنب حذف حرف الجر أو استخدام حرف جر خاطئ بعد الصفة.',
            'وصف مشاعر ومواقف وصفات شخصية بدقة.'
          ],
          sections: [
            S('الصفة مع حرف الجر الصحيح', [
              'الصفات مع at: good at / bad at / surprised at: Hamza was good at many sports. / I am bad at remembering names. ومع in: interested in / successful in: I am more interested in being ready than in the score. ومع of: afraid of / proud of / tired of / full of: You must not be afraid of making mistakes. / He was proud of his players. / I am tired of excuses. / The garden is full of daily tasks.',
              'مع for: famous for / ready for / responsible for / sorry for: Hamza was famous for one thing: he rarely said the word \"win\". / I am sorry for being late. / Be ready for the match. ومع about: worried about / happy about / excited about / right about: The players were worried about the reaction of the fans. ومع with: disappointed with / happy with / satisfied with: Are you disappointed with us? / I am happy with your effort.',
              'مع to: similar to / kind to / nice to / married to: Success is similar to a garden. / You should be kind to your teammates. / He is nice to everyone. ومع from: different from / far from: My answer is different from yours.',
              'أخطاء شائعة: (خطأ) He was good in sports → good at sports. (خطأ) I am interested about football → interested in football. (خطأ) He was afraid from the crowd → afraid of the crowd. (خطأ) Success is similar with a garden → similar to a garden. ولا ننسى حرف الجر إن جاء بعده اسم أو -ing: I am good at drawing. / I am interested in learning English.'
            ]),
            S('قصة قصيرة: المدرب الذي نادراً ما قال «فوز»', [
              'Coach Hamza was good at many sports, but he was famous for one thing: he rarely said the word \"win\". His players were tired of hearing about effort. \"Aren\'t you interested in winning the championship?\" a reporter asked. \"Of course I am,\" Hamza smiled. \"But I am more interested in being ready for the game than in being proud of the score.\" Before each match, he asked his players to be responsible for their own actions. \"You should be kind to your teammates, and you must not be afraid of making mistakes.\" One season, his team lost six games in a row. The players were worried about the reaction of the fans. \"Are you disappointed with us?\" the captain asked. \"No,\" the coach answered. \"I am tired of excuses, but I am never tired of effort. Success is similar to a garden: it is full of small daily tasks.\" The next season, the same players won the championship.',
              'كان المدرب حمزة جيداً في رياضات كثيرة، لكنه كان مشهوراً بأمر واحد: نادراً ما كان يقول كلمة «فوز». كان لاعبوه قد تعبوا من سماع حديثه عن الجهد. سأله صحفي: «ألست مهتماً بالفوز بالبطولة؟» ابتسم حمزة: «بالطبع أنا مهتم. لكنني مهتم أكثر بأن نكون مستعدين للمباراة أكثر من أن نكون فخورين بالنتيجة». قبل كل مباراة، كان يطلب من لاعبيه أن يكونوا مسؤولين عن أفعالهم. «عليكم أن تكونوا لطفاء مع زملائكم، ويجب ألا تخافوا من ارتكاب الأخطاء». في أحد المواسم، خسر فريقه ست مباريات متتالية. كان اللاعبون قلقين بشأن ردّ فعل المشجعين. سأل القائد: «هل أنت محبَط منا؟» أجاب المدرب: «لا. لقد تعبت من الأعذار، لكنني لا أتعب أبداً من الجهد. النجاح شبيه بحديقة: إنها مليئة بمهام يومية صغيرة». في الموسم التالي، فاز اللاعبون أنفسهم بالبطولة.',
              'لاحظ: was good at، was famous for، tired of، interested in، ready for، proud of، responsible for، kind to، afraid of، worried about، disappointed with، similar to، full of — صفة + حرف جر مناسب.'
            ])
          ],
          examples: [
            E('Hamza was good at many sports.', 'كان حمزة جيداً في رياضات كثيرة.', 'good at + اسم / -ing'),
            E('He was famous for one thing: he rarely said the word win.', 'كان مشهوراً بأمر واحد: نادراً ما قال كلمة فوز.', 'famous for'),
            E('I am more interested in being ready for the game.', 'أنا مهتم أكثر بأن أكون مستعداً للمباراة.', 'interested in + -ing'),
            E('You must not be afraid of making mistakes.', 'يجب ألا تخاف من ارتكاب الأخطاء.', 'afraid of + -ing'),
            E('Success is similar to a garden full of small daily tasks.', 'النجاح شبيه بحديقة مليئة بمهام يومية صغيرة.', 'similar to / full of')
          ],
          pron: [
            P('coach', '/koʊtʃ/', 'كوتش', 'النهاية /oʊtʃ/'),
            P('championship', '/ˈtʃæmpiənʃɪp/', 'تشام-پي-أَن-شِپ', 'النبر على الأول'),
            P('interested', '/ˈɪntrəstɪd/', 'إن-ترِ-سْتِد', 'النبر على الأول'),
            P('proud', '/praʊd/', 'پراوْد', 'الحركة /aʊ/'),
            P('disappointed', '/ˌdɪsəˈpɔɪntɪd/', 'دِس-أَ-پوين-تِد', 'النبر على الثالث'),
            P('responsible', '/rɪˈspɑːnsəbl/', 'رِ-سپان-سَ-بِل', 'النبر على الثاني')
          ],
          vocab: [
            V('coach', 'مدرب', 'اسم', '/koʊtʃ/', 'Coach Hamza rarely said the word win.', 'نادراً ما كان المدرب حمزة يقول كلمة فوز.'),
            V('championship', 'بطولة', 'اسم', '/ˈtʃæmpiənʃɪp/', 'His players wanted to win the championship.', 'كان لاعبوه يريدون الفوز بالبطولة.'),
            V('effort', 'جهد', 'اسم', '/ˈefərt/', 'His players were tired of hearing about effort.', 'كان لاعبوه قد تعبوا من سماع حديثه عن الجهد.'),
            V('proud of', 'فخور بـ', 'صفة + حرف جر', '/praʊd əv/', 'I am more interested in being ready than in being proud of the score.', 'أنا مهتم أكثر بأن أكون مستعداً أكثر من أن أكون فخوراً بالنتيجة.'),
            V('ready for', 'مستعد لـ', 'صفة + حرف جر', '/ˈredi fɔːr/', 'Be ready for the match, not for the party.', 'كن مستعداً للمباراة لا للحفلة.'),
            V('responsible for', 'مسؤول عن', 'صفة + حرف جر', '/rɪˈspɑːnsəbl fɔːr/', 'He asked his players to be responsible for their own actions.', 'طلب من لاعبيه أن يكونوا مسؤولين عن أفعالهم.'),
            V('disappointed with', 'محبَط من', 'صفة + حرف جر', '/ˌdɪsəˈpɔɪntɪd wɪð/', 'Are you disappointed with us?', 'هل أنت محبَط منا؟'),
            V('similar to', 'شبيه بـ', 'صفة + حرف جر', '/ˈsɪmələr tuː/', 'Success is similar to a garden.', 'النجاح شبيه بحديقة.')
          ],
          grammar: [
            G('الصفة + حرف الجر', 'Adjective + Preposition', [
              'at: good at / bad at / surprised at: He was good at many sports. / in: interested in / successful in: I am interested in winning. / of: afraid of / proud of / tired of / full of: afraid of making mistakes.',
              'for: famous for / ready for / responsible for: famous for one thing. / about: worried about / happy about: worried about the reaction of the fans. / with: disappointed with / happy with: Are you disappointed with us?',
              'to: similar to / kind to / nice to: similar to a garden. / from: different from: My answer is different from yours. ولا ننسى حرف الجر: (خطأ) good in sports → good at sports. (خطأ) afraid from → afraid of.'
            ], [
              E('She is good at drawing.', 'هي جيدة في الرسم.', 'good at + -ing'),
              E('I am interested in learning English.', 'أنا مهتم بتعلم الإنجليزية.', 'interested in + -ing')
            ])
          ],
          mistakes: [
            M('He was good in sports.', 'He was good at sports.', 'good at وليس good in.'),
            M('I am interested about football.', 'I am interested in football.', 'interested in.'),
            M('He was afraid from the crowd.', 'He was afraid of the crowd.', 'afraid of.'),
            M('Success is similar with a garden.', 'Success is similar to a garden.', 'similar to.')
          ],
          dialogues: [
            DLG('المدرب والصحفي', 'بعد مؤتمر صحفي قبل نهائي البطولة.', [
              ['الصحفي', 'Coach, are you interested in winning the championship?', 'أيها المدرب، هل أنت مهتم بالفوز بالبطولة؟'],
              ['حمزة', 'Of course I am. But I am more interested in being ready for the game than in being proud of the score.', 'بالطبع أنا مهتم. لكنني مهتم أكثر بأن نكون مستعدين للمباراة من أن نكون فخورين بالنتيجة.'],
              ['الصحفي', 'Some fans are worried about the last six games. Are you worried about them?', 'بعض المشجعين قلقون بشأن المباريات الست الأخيرة. هل أنت قلق بشأنها؟'],
              ['حمزة', 'I am not worried about the fans. I am responsible for the players, and they are responsible for their actions on the field.', 'لست قلقاً بشأن المشجعين. أنا مسؤول عن اللاعبين، وهم مسؤولون عن أفعالهم في الملعب.'],
              ['الصحفي', 'And if you lose the final?', 'وإذا خسرتم النهائي؟'],
              ['حمزة', 'We will be disappointed with the result, but never tired of effort. Success is similar to a garden: it is full of small daily tasks.', 'سنكون محبَطين من النتيجة، لكننا لن نتعب أبداً من الجهد. النجاح شبيه بحديقة: إنها مليئة بمهام يومية صغيرة.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: He was good ____ many sports.', ['at', 'in', 'on', 'with'], 0, 'good at + نشاط أو مهارة.'),
            X.mcq('vocabulary', 'ما معنى «effort»؟', ['جهد', 'بطولة', 'نتيجة', 'مدرب'], 0, 'effort = مقدار العمل أو الطاقة المبذولة.'),
            X.fill('grammar', 'أكمل بحرف الجر الصحيح:', 'You must not be afraid ____ making mistakes.', 'of', 'afraid of + اسم / -ing.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['Success', 'is', 'similar', 'to', 'a', 'garden.'], 'similar to + اسم.'),
            X.translate('ترجم إلى الإنجليزية: «أنا مهتم بتعلم الإنجليزية.»', 'I am interested in learning English.', 'interested in + -ing.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'The players were worried about the fans, but the coach was proud of their effort and never tired of working with them.', ['كان اللاعبون قلقين بشأن المشجعين، لكن المدرب كان فخوراً بجهدهم ولم يتعب أبداً من العمل معهم', 'كان المدرب قلقاً بشأن المشجعين واللاعبون فخورون بالنتيجة', 'تعب المدرب من اللاعبين ولم يكن فخوراً بجهدهم', 'المشجعون كانوا محبَطين من جهود اللاعبين في البطولة'], 0, 'worried about = قلق بشأن، proud of = فخور بـ، tired of = تعب من.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'I am interested about football.', 'I am interested in football.', 'interested in.'),
            X.writing('اكتب ثلاث جمل عن نفسك وأصدقائك مستخدماً صفات + حروف جر مختلفة.', 14, ['at', 'in'], 'I am good at drawing, and I am interested in learning design. My best friend is afraid of exams, but he is kind to everyone in our class. Our teacher is proud of our progress.', 'good at / interested in / afraid of / kind to / proud of.'),
            X.speaking('انطق الجملة موضحاً حرف الجر:', 'I am interested in being ready for the game, and I am proud of my players.', 'أبرز interested in و ready for و proud of.')
          ],
          homework: 'اكتب خمس جمل عن أشخاص تعرفهم مستخدماً صفات + حروف جر مختلفة. ثم شاهد القصة الثالثة والعشرين في B1 عند 63:47:42.'
        }),

        L('ثلاث حلقات من خمسين: at first / eventually / in the end', 'Three Rings Out of 50: at first / eventually / in the end', {
          story: { n: 24, t: 232669, titleEn: 'Three Rings Out of 50', titleAr: 'ثلاث حلقات من خمسين', book: 'Awaken the Giant Within', rule: 'at first / eventually / in the end' },
          objectives: [
            'استخدام at first للتعبير عن البداية (في البداية).',
            'استخدام eventually للتعبير عن النتيجة بعد سلسلة أحداث أو وقت طويل.',
            'استخدام in the end للتعبير عن الحصيلة النهائية بعد كل شيء.',
            'التمييز بين eventually و finally و in the end وسرد قصة بمراحلها الزمنية.'
          ],
          sections: [
            S('at first / eventually / in the end: ترتيب الحكاية', [
              'at first = في البداية (غالباً مع تناقض لاحق): At first, everyone thought the game was easy. = في البداية، ظن الجميع أن اللعبة سهلة (ثم تغيّر الرأي). / At first, nobody noticed the girl.',
              'eventually = في النهاية / مع مرور الوقت (بعد سلسلة أحداث أو انتظار طويل): Eventually, the teacher showed us the secret. = مع مرور الوقت، أرانا المعلم السر. / Eventually, three people learned the trick. وهي تختلف عن finally التي تعني «أخيراً» في ترتيب الأحداث.',
              'in the end = في الحصيلة النهائية / في النهاية بعد كل شيء: In the end, only three people out of fifty got a ring on the bottle. = في الحصيلة النهائية، نجح ثلاثة فقط من خمسين. / In the end, those three went home with a prize.',
              'الفرق: at first تصف البداية وتُقابلها usually / but / later. eventually تركّز على ما آل إليه الأمر بعد وقت أو جهد. in the end تركّز على النتيجة النهائية لكل القصة. وكلها ظروف زمنية لا تحتاج فاصلة إذا جاءت في بداية الجملة: At first, the game seemed impossible. وفي نهاية القصة نستخدم in the end لا at first.'
            ]),
            S('قصة قصيرة: ثلاث حلقات من خمسين', [
              'Fifty people stood in a line at a school festival. The game was simple: throw a ring onto the neck of a bottle and win a prize. At first, everyone thought the game was easy. But the first ten people missed, and the line became quieter. One girl, Salma, got the ring on the bottle on her second throw. At first, nobody noticed. Then a boy succeeded, and another girl got two rings. Eventually, the teacher who ran the game showed us the secret: the best throwers stood closer to the table and threw slowly. In the end, only three people out of fifty got a ring on the bottle. \"At first, the game looked easy,\" said the teacher. \"Then it looked impossible. Eventually, three people learned the secret, and in the end, those three went home with a prize.\"',
              'وقف خمسون شخصاً في صف في مهرجان مدرسي. كانت اللعبة بسيطة: ارمِ حلقة على عنق زجاجة واربح جائزة. في البداية، ظن الجميع أن اللعبة سهلة. لكن أول عشرة أشخاص أخطأوا، وأصبح الصف أكثر هدوءاً. فتاة اسمها سلمى وضعت الحلقة على الزجاجة في رميتها الثانية. في البداية، لم يلاحظ أحد. ثم نجح صبي، وحصلت فتاة أخرى على حلقتين. مع مرور الوقت، أرانا المعلم المسؤول عن اللعبة السر: أفضل الرماة وقفوا أقرب إلى الطاولة ورموا ببطء. في الحصيلة النهائية، ثلاثة فقط من خمسين وضعوا حلقة على الزجاجة. قال المعلم: «في البداية، بدت اللعبة سهلة. ثم بدت مستحيلة. في النهاية، تعلم ثلاثة أشخاص السر، وفي الحصيلة النهائية، عاد أولئك الثلاثة إلى بيوتهم بجائزة».',
              'لاحظ: At first, everyone thought... (البداية)، But the first ten people missed (التحوّل)، Eventually, the teacher... showed (بعد سلسلة محاولات)، In the end, only three people... got (الحصيلة النهائية)، Eventually, three people learned، in the end, those three went home.'
            ])
          ],
          examples: [
            E('At first, everyone thought the game was easy.', 'في البداية، ظن الجميع أن اللعبة سهلة.', 'at first = البداية'),
            E('At first, nobody noticed the girl.', 'في البداية، لم يلاحظ أحد الفتاة.', 'at first مع النفي'),
            E('Eventually, the teacher showed us the secret.', 'مع مرور الوقت، أرانا المعلم السر.', 'eventually بعد انتظار / محاولات'),
            E('In the end, only three people out of fifty got a ring on the bottle.', 'في الحصيلة النهائية، ثلاثة فقط من خمسين وضعوا حلقة على الزجاجة.', 'in the end = النتيجة النهائية'),
            E('Eventually, three people learned the secret.', 'في النهاية، تعلم ثلاثة أشخاص السر.', 'eventually بعد سلسلة أحداث')
          ],
          pron: [
            P('festival', '/ˈfestɪvl/', 'فِس-تِ-ڤِل', 'النبر على الأول'),
            P('throw', '/θroʊ/', 'ثرو', 'th غير مجهورة /θ/'),
            P('ring', '/rɪŋ/', 'رينگ', 'الحركة /ɪ/ قصيرة'),
            P('bottle', '/ˈbɑːtl/', 'با-تِل', 'النبر على الأول'),
            P('secret', '/ˈsiːkrət/', 'سي-كرِت', 'النبر على الأول'),
            P('prize', '/praɪz/', 'برايز', 'الحركة /aɪ/')
          ],
          vocab: [
            V('festival', 'مهرجان', 'اسم', '/ˈfestɪvl/', 'The game was part of a school festival.', 'كانت اللعبة جزءاً من مهرجان مدرسي.'),
            V('throw', 'يرمي', 'فعل', '/θroʊ/', 'The game was to throw a ring onto a bottle.', 'كانت اللعبة رمي حلقة على زجاجة.'),
            V('ring', 'حلقة', 'اسم', '/rɪŋ/', 'Salma got the ring on the bottle on her second throw.', 'وضعت سلمى الحلقة على الزجاجة في رميتها الثانية.'),
            V('bottle', 'زجاجة', 'اسم', '/ˈbɑːtl/', 'Only three people got a ring on the bottle.', 'ثلاثة فقط وضعوا حلقة على الزجاجة.'),
            V('suddenly', 'فجأة', 'ظرف', '/ˈsʌdənli/', 'Suddenly, the line became quieter.', 'فجأة، أصبح الصف أكثر هدوءاً.'),
            V('secret', 'سر', 'اسم', '/ˈsiːkrət/', 'Eventually, the teacher showed us the secret.', 'مع مرور الوقت، أرانا المعلم السر.'),
            V('prize', 'جائزة', 'اسم', '/praɪz/', 'Those three went home with a prize.', 'عاد أولئك الثلاثة إلى بيوتهم بجائزة.'),
            V('eventually', 'في النهاية / مع مرور الوقت', 'ظرف', '/ɪˈventʃuəli/', 'Eventually, three people learned the trick.', 'في النهاية، تعلم ثلاثة أشخاص الحيلة.')
          ],
          grammar: [
            G('at first / eventually / in the end', 'at first / eventually / in the end', [
              'at first = في البداية (ويقابلها لاحقاً but / then / later): At first, everyone thought the game was easy. / At first, nobody noticed.',
              'eventually = مع مرور الوقت / بعد محاولات (نتيجة غير متوقعة أحياناً): Eventually, the teacher showed us the secret. / Eventually, three people learned the trick.',
              'in the end = في الحصيلة النهائية بعد كل شيء: In the end, only three people out of fifty got a ring. ولا نستخدم at first في نهاية القصة: (خطأ) At first, those three went home with a prize → In the end, those three went home with a prize.'
            ], [
              E('At first, I did not like coffee.', 'في البداية، لم أحب القهوة.', 'at first + نفي + تحوّل لاحق'),
              E('In the end, we decided to stay home.', 'في النهاية، قررنا البقاء في البيت.', 'النتيجة النهائية')
            ])
          ],
          mistakes: [
            M('At first, only three people out of fifty got a ring on the bottle.', 'In the end, only three people out of fifty got a ring on the bottle.', 'النتيجة النهائية تحتاج in the end.'),
            M('Eventually, the game looked easy — but then people missed.', 'At first, the game looked easy — but then people missed.', 'وصف البداية يحتاج at first.'),
            M('In the end, the teacher showed us the secret after many throws.', 'Eventually, the teacher showed us the secret after many throws.', 'بعد سلسلة محاولات: eventually.'),
            M('Finally, only three people out of fifty got a ring? No, the result was three, in the end.', 'In the end, only three people out of fifty got a ring.', 'الحصيلة النهائية: in the end.')
          ],
          dialogues: [
            DLG('المعلم وسلمى', 'بعد انتهاء اللعبة في المهرجان.', [
              ['المعلم', 'Salma, you got a ring on your second throw! How did you do it?', 'سلمى، وضعتِ الحلقة في رميتك الثانية! كيف فعلتِها؟'],
              ['سلمى', 'At first, I thought the game was easy, but my first throw was too fast. Then I stood closer and threw slowly.', 'في البداية، ظننت أن اللعبة سهلة، لكن رميتي الأولى كانت سريعة جداً. ثم وقفت أقرب ورميت ببطء.'],
              ['المعلم', 'Most people never learned that. At first, everyone pushed to the back of the line.', 'معظم الناس لم يتعلموا ذلك. في البداية، اندفع الجميع إلى مؤخرة الصف.'],
              ['سلمى', 'Eventually, they saw the trick, right?', 'مع مرور الوقت، رأوا الحيلة، صحيح؟'],
              ['المعلم', 'Yes. Eventually, a few of them tried again. But in the end, only three out of fifty got a ring on the bottle.', 'نعم. مع مرور الوقت، جرّب بعضهم مرة أخرى. لكن في الحصيلة النهائية، ثلاثة فقط من خمسين وضعوا حلقة على الزجاجة.'],
              ['سلمى', 'And those three went home with a prize — including me!', 'وعاد أولئك الثلاثة إلى بيوتهم بجائزة — ومن بينهم أنا!']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: ____, everyone thought the game was easy, but then the first ten people missed.', ['At first', 'In the end', 'Eventually', 'Finally'], 0, 'وصف البداية مع لكن لاحقة → At first.'),
            X.mcq('vocabulary', 'ما معنى «prize»؟', ['جائزة', 'حلقة', 'زجاجة', 'سر'], 0, 'prize = شيء يُمْنح للفائز.'),
            X.fill('grammar', 'أكمل بالظرف المناسب للنتيجة النهائية:', '____ the end, only three people out of fifty got a ring on the bottle.', 'In', 'in the end = الحصيلة النهائية.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['Eventually,', 'the', 'teacher', 'showed', 'us', 'the', 'secret.'], 'eventually + حدث بعد سلسلة محاولات.'),
            X.translate('ترجم إلى الإنجليزية: «في الحصيلة النهائية، عاد ثلاثة أشخاص بجائزة.»', 'In the end, three people went home with a prize.', 'in the end = النتيجة النهائية.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'At first, the game looked easy; eventually, the teacher showed the secret; in the end, only three people out of fifty got a ring on the bottle.', ['في البداية بدت اللعبة سهلة؛ ومع مرور الوقت أرانا المعلم السر؛ وفي الحصيلة النهائية ثلاثة فقط من خمسين وضعوا حلقة على الزجاجة', 'في البداية بدت اللعبة مستحيلة؛ ثم فاز خمسون شخصاً بجائزة', 'في الحصيلة النهائية فشل الجميع ولم ينجح أي شخص', 'المعلم أخفى السر عن الجميع ولم يعرفه أحد حتى النهاية'], 0, 'At first = البداية، eventually = مع مرور الوقت، in the end = الحصيلة النهائية.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'At first, only three people out of fifty got a ring on the bottle.', 'In the end, only three people out of fifty got a ring on the bottle.', 'النتيجة النهائية تحتاج in the end.'),
            X.writing('اكتب ثلاث جمل عن تجربة مررت بها (لعبة أو مشروع أو رحلة) مستخدماً at first و eventually و in the end.', 14, ['first', 'eventually', 'end'], 'At first, I was afraid of speaking English in front of my class. I practised every night, and eventually I could speak without reading. In the end, I gave my first presentation and my classmates clapped.', 'at first للبداية، eventually للتطور، in the end للنتيجة.'),
            X.speaking('انطق الجملة موضحاً المراحل الثلاث:', 'At first, the game looked easy. Eventually, the teacher showed the secret. In the end, only three people got a ring on the bottle.', 'أبرز at first ثم eventually ثم in the end بفواصل زمنية واضحة.')
          ],
          homework: 'اكتب خمس جمل عن تجربة تعلمتها مستخدماً at first و eventually و in the end. ثم شاهد القصة الرابعة والعشرين في B1 عند 64:37:49.'
        }),

        L('الدين الوطني: الأفعال المركبة ذات المفعول', 'The National Debt: Phrasal Verbs with Objects', {
          story: { n: 25, t: 234240, titleEn: 'The National Debt', titleAr: 'الدين الوطني', book: 'Lincoln the Unknown', rule: 'Phrasal Verbs with Objects' },
          objectives: [
            'استخدام الأفعال المركبة ذات المفعول: pay back, figure out, write down, give up, put off, turn down, take on, pick up.',
            'التمييز بين الأفعال المركبة القابلة للفصل (وضع المفعول قبل أو بعد الحرف) وغير القابلة للفصل (look after, look into, deal with).',
            'وضع ضمير المفعول (it / them) بين الفعل والحرف في الأفعال القابلة للفصل.',
            'سرد قصة عن الوفاء بالديون والمسؤولية بأفعال مركبة دقيقة.'
          ],
          sections: [
            S('الأفعال المركبة مع المفعول: قابل للفصل أم لا؟', [
              'بعض الأفعال المركبة قابلة للفصل: يمكن أن يأتي المفعول بعد الحرف أو بين الفعل والحرف: pay back the debt = pay the debt back = pay it back. / write down every payment = write every payment down = write it down. / figure out a way = figure a way out = figure it out. / put off a payment = put a payment off = put it off. / give up free evenings = give free evenings up = give them up.',
              'بعضها غير قابل للفصل: يبقى المفعول بعد الحرف دائماً: look after (يعتني بـ)، look into (يحقق في)، run into (يصادف)، deal with (يتعامل مع)، look for (يبحث عن): He looked after every obligation. / The police will look into the case. / I ran into an old friend yesterday.',
              'قاعدة الضمير: إذا كان المفعول ضميراً (it, them, him, her, me) في الفعل القابل للفصل، يجب أن يأتي بين الفعل والحرف: (خطأ) pay back it → pay it back / (خطأ) figure out it → figure it out / (خطأ) put off them → put them off. أما مع الاسم فيجوز الوجهان: pay back the debt / pay the debt back.',
              'أفعال أخرى مهمة: take on (يتحمل / يقبل)، pick up (يلتقط / يكتسب)، turn down (يرفض)، set up (يؤسس)، hand in (يسلّم)، give up (يتخلى عن / يتوقف عن): He took on other work. / He turned down the help. / Lincoln picked up extra jobs. ولا نخلط بين look after (يعتني) و look for (يبحث عن) و look up (يبحث في قاموس).'
            ]),
            S('قصة قصيرة: الدين الوطني', [
              'In 1832, Abraham Lincoln opened a small shop in a village. He did not have much money, so he borrowed from a friend. Unfortunately, his partner was not good at business, and the shop failed. Lincoln was left with a large debt of $1,100 — at that time a very big amount. Instead of running away from it, he decided to pay it back. Friends offered to help him out, but he turned down the help. \"Give me time,\" he said, \"and I will figure out a way to pay every dollar.\" Over the next few years, he wrote down every payment in a notebook. He took on other work and gave up free evenings to earn money. Some people looked down on him and called his unpaid money \"the national debt\", but he looked after every obligation. It took him many years, but he never put off a payment. In the end, he paid back everything. \"I can lose a store,\" he said, \"but I cannot lose my name.\"',
              'في عام 1832، افتتح أبراهام لينكولن متجراً صغيراً في قرية. لم يكن معه مال كثير، فاقترض من صديق. لسوء الحظ، لم يكن شريكه جيداً في الأعمال، وفشل المتجر. بقي على لينكولن دين كبير قدره 1100 دولار — وهو مبلغ كبير جداً في ذلك الوقت. بدلاً من الهرب منه، قرر أن يسدده. عرض الأصدقاء مساعدته، لكنه رفض المساعدة. قال: «أعطوني وقتاً، وسأجد طريقة لدفع كل دولار». خلال السنوات القليلة التالية، كتب كل دفعة في دفتر. قبل أعمالاً أخرى وتخلى عن أمسياته الحرة ليكسب المال. احتقر بعض الناس حاله وسمّوا ماله غير المدفوع «الدين الوطني»، لكنه اعتنى بكل التزام. استغرق الأمر سنوات كثيرة، لكنه لم يؤجل دفعة قط. في النهاية، سدّد كل شيء. قال: «يمكن أن أخسر متجراً، لكنني لا أستطيع أن أخسر اسمي».',
              'لاحظ: pay it back / turned down the help / figure out a way / wrote down every payment / took on other work / gave up free evenings / looked down on him / looked after every obligation / put off a payment / paid back everything — أفعال مركبة مع مفعولها (قابلة للفصل: pay/write/figure/turn/give/put + ... + back/down/out/off/up؛ غير قابلة للفصل: look after / look down on).'
            ])
          ],
          examples: [
            E('He decided to pay it back.', 'قرر أن يسدده.', 'pay + it + back: الضمير بين الفعل والحرف'),
            E('He turned down the help of his friends.', 'رفض مساعدة أصدقائه.', 'turn down = يرفض'),
            E('I will figure out a way to pay every dollar.', 'سأجد طريقة لدفع كل دولار.', 'figure out = يجد / يفهم'),
            E('He wrote down every payment in a notebook.', 'كتب كل دفعة في دفتر.', 'write down = يسجل كتابةً'),
            E('He looked after every obligation.', 'اعتنى بكل التزام.', 'look after = يعتني بـ (غير قابل للفصل)')
          ],
          pron: [
            P('debt', '/det/', 'دِت', 'حرف b صامت'),
            P('borrow', '/ˈbɑːroʊ/', 'با-رو', 'النبر على الأول'),
            P('partner', '/ˈpɑːrtnər/', 'پارت-نَر', 'النبر على الأول'),
            P('amount', '/əˈmaʊnt/', 'أَ-ماونْت', 'النبر على الثاني'),
            P('obligation', '/ˌɑːblɪˈɡeɪʃn/', 'آب-لِ-گَيْ-شِن', 'النبر على الثالث'),
            P('payment', '/ˈpeɪmənt/', 'پَيْ-مِنت', 'النبر على الأول')
          ],
          vocab: [
            V('debt', 'دين', 'اسم', '/det/', 'Lincoln was left with a large debt of $1,100.', 'بقي على لينكولن دين كبير قدره 1100 دولار.'),
            V('borrow', 'يقترض', 'فعل', '/ˈbɑːroʊ/', 'He borrowed money from a friend to open the shop.', 'اقترض مالاً من صديق ليفتح المتجر.'),
            V('partner', 'شريك', 'اسم', '/ˈpɑːrtnər/', 'His partner was not good at business.', 'لم يكن شريكه جيداً في الأعمال.'),
            V('pay back', 'يسدد / يرد', 'فعل مركب', '/peɪ bæk/', 'He decided to pay it back.', 'قرر أن يسدده.'),
            V('figure out', 'يجد حلاً / يفهم', 'فعل مركب', '/ˈfɪɡjər aʊt/', 'I will figure out a way to pay every dollar.', 'سأجد طريقة لدفع كل دولار.'),
            V('turn down', 'يرفض', 'فعل مركب', '/tɜːrn daʊn/', 'He turned down the help of his friends.', 'رفض مساعدة أصدقائه.'),
            V('put off', 'يؤجل', 'فعل مركب', '/pʊt ɔːf/', 'He never put off a payment.', 'لم يؤجل دفعة قط.'),
            V('look after', 'يعتني بـ', 'فعل مركب', '/lʊk ˈæftər/', 'He looked after every obligation.', 'اعتنى بكل التزام.')
          ],
          grammar: [
            G('الأفعال المركبة ذات المفعول', 'Phrasal Verbs with Objects', [
              'قابلة للفصل: pay back / write down / figure out / put off / turn down / give up / take on: He paid back the debt. = He paid the debt back. = He paid it back. / He wrote down every payment. = He wrote it down.',
              'غير قابلة للفصل (المفعول بعد الحرف دائماً): look after / look into / run into / deal with / look for: He looked after every obligation. / The police will look into the case.',
              'قاعدة الضمير: في الفعل القابل للفصل يوضع الضمير بين الفعل والحرف: (خطأ) pay back it → pay it back / (خطأ) figure out it → figure it out / (خطأ) put off them → put them off.'
            ], [
              E('Please write it down before you forget.', 'من فضلك اكتبه قبل أن تنسى.', 'write + it + down'),
              E('She looks after her little brother.', 'تعني بأخيها الصغير.', 'look after غير قابل للفصل')
            ])
          ],
          mistakes: [
            M('He decided to pay back it.', 'He decided to pay it back.', 'الضمير يوضع بين الفعل والحرف في الفعل القابل للفصل.'),
            M('I will figure out it.', 'I will figure it out.', 'figure + it + out.'),
            M('He never put off them.', 'He never put them off.', 'put + them + off.'),
            M('She looks her little brother after.', 'She looks after her little brother.', 'look after غير قابل للفصل.')
          ],
          dialogues: [
            DLG('لينكولن وصديقه', 'بعد فشل المتجر وتراكم الدين.', [
              ['الصديق', 'Abraham, the shop failed and you have a debt of $1,100. What will you do?', 'أبراهام، فشل المتجر وعليك دين قدره 1100 دولار. ماذا ستفعل؟'],
              ['لينكولن', 'I will pay it back. Give me time, and I will figure out a way to pay every dollar.', 'سأسدده. أعطني وقتاً، وسأجد طريقة لدفع كل دولار.'],
              ['الصديق', 'Let me help you. I can give you the money now.', 'دعني أساعدك. أستطيع إعطاءك المال الآن.'],
              ['لينكولن', 'Thank you, but I have to turn down your help. It is my debt, and I must look after every obligation myself.', 'شكراً، لكن عليّ أن أرفض مساعدتك. إنه ديني، ويجب أن أعتني بكل التزام بنفسي.'],
              ['الصديق', 'People are calling it the national debt, you know.', 'الناس يسمونه الدين الوطني، كما تعلم.'],
              ['لينكولن', 'Let them call it what they like. I wrote down every payment, and I will never put off a payment. I can lose a store, but I cannot lose my name.', 'ليدعوهم يسمونه ما يشاءون. لقد كتبت كل دفعة، ولن أؤجل دفعة أبداً. يمكن أن أخسر متجراً، لكنني لا أستطيع أن أخسر اسمي.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: He decided to pay ____.', ['it back', 'back it', 'back', 'it to back'], 0, 'الضمير بين الفعل والحرف: pay it back.'),
            X.mcq('vocabulary', 'ما معنى «debt»؟', ['دين', 'متجر', 'دفتر', 'جائزة'], 0, 'debt = مال يجب سداده (حرف b صامت).'),
            X.fill('grammar', 'أكمل بالضمير والحرف بشكل صحيح (put off):', 'He never put ____ a payment.', 'off', 'put off = يؤجل؛ والفراغ هنا بعد put قبل المفعول a payment.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['He', 'decided', 'to', 'pay', 'it', 'back.'], 'pay + it + back.'),
            X.translate('ترجم إلى الإنجليزية: «لن يؤجل دفعةً بعد الآن (لن يؤجلها).»', 'He will not put it off again.', 'put + it + off للضمير.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'He turned down the help, wrote down every payment, and never put off a payment until he paid everything back.', ['رفض المساعدة وكتب كل دفعة ولم يؤجل أي دفعة حتى سدد كل شيء', 'قبل المساعدة وكتب كل دفعة جديدة ثم سدد نصف الدين', 'رفض المساعدة ولم يكتب أي دفعة لأنه كان ينسى', 'أجّل معظم الدفعات حتى نسيه الناس'], 0, 'turned down = رفض، wrote down = كتب، put off = أجّل، paid back = سدد.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'He decided to pay back it.', 'He decided to pay it back.', 'الضمير بين الفعل والحرف في الفعل القابل للفصل.'),
            X.writing('اكتب ثلاث جمل عن التزاماتك أو مهامك مستخدماً أفعالاً مركبة مع مفعولها.', 14, ['it', 'them'], 'I always write down my homework in a small notebook. When I borrow a book from a friend, I make sure to give it back on time. I never put off my chores; I do them after dinner and check them before bed.', 'write down / give back / put off + مفعول (ضمير بين الفعل والحرف).'),
            X.speaking('انطق الجملة موضحاً عناصر الفعل المركب:', 'I will pay it back. I will figure it out, and I will never put it off — I looked after every obligation.', 'أبرز الضمير بين الفعل والحرف: pay it back، figure it out، put it off.')
          ],
          homework: 'اكتب خمس جمل عن التزاماتك ووعودك مستخدماً أفعالاً مركبة ذات مفعول. ثم شاهد القصة الخامسة والعشرين في B1 عند 65:04:00.'
        })
      ]
    },
    /* ================= b1-t6: الدورة السادسة — القصص 26–30 ================= */
    {
      id: 'b1-t6', slug: 'b1-cycle-6-past-perfect-past-habits-future-in-past-wishes', icon: 'rotate', color: '#6D28D9',
      ar: 'الدورة السادسة: الماضي التام والعادات الماضية والمستقبل في الماضي والتمني', en: 'Cycle 6: Past Perfect, Past Habits, Future in the Past & Wishes',
      desc: 'القصص 26–30 من الفيديو: الحلم بعد العمل، الرحلة إلى سيدني، النقاط السوداء الصغيرة، الرجل الذي بدا مناسباً، الرداء الأحمر — مع الماضي التام، والماضي التام مقابل الماضي البسيط، و used to مقابل would، والمستقبل في الماضي، و wish + الماضي البسيط.',
      lessons: [
        L('الحلم بعد العمل: الماضي التام', 'The Dream After the Work: Past Perfect', {
          story: { n: 26, t: 235738, titleEn: 'The Dream After the Work', titleAr: 'الحلم بعد العمل', book: 'Why We Sleep', rule: 'Past Perfect' },
          objectives: [
            'تكوين الماضي التام: had + التصريف الثالث لجميع الفاعلين.',
            'استخدام الماضي التام للتعبير عن حدث وقع قبل حدث ماضٍ آخر.',
            'تكوين النفي والسؤال في الماضي التام: had not / Had ...?',
            'استخدام by the time و after و before و already و never مع الماضي التام.'
          ],
          sections: [
            S('الماضي التام: الحدث الأسبق', [
              'نستخدم الماضي التام (Past Perfect) للتعبير عن حدث وقع قبل حدث ماضٍ آخر، أي «الماضي قبل الماضي»: By Wednesday night, Omar had studied for twelve hours. = بحلول ليلة الأربعاء، كان عمر قد درس اثنتي عشرة ساعة. / He had drunk four cups of coffee before the exam.',
              'التكوين: had + التصريف الثالث لجميع الفاعلين (I, you, he, she, it, we, they): He had read the chapter three times. / They had not slept. / Had she finished the review?',
              'مع by the time و when: الحدث الثاني يكون ماضياً بسيطاً والحدث الأسبق ماضياً تاماً: When he arrived at the exam room, the exam had already started. / By the time he woke up, his classmates had left. ومع after: After he had studied, he went to bed. ومع before: Before he took the exam, he had not slept for two days.',
              'كلمات دالة: already (already had), never (had never), just (had just), before, after, by the time. ولا نستخدم الماضي التام وحده بلا حدث ماضٍ آخر واضح: (خطأ) I had seen him yesterday → I saw him yesterday. ونستخدم التصريف الثالث دائماً: (خطأ) had went → had gone / (خطأ) had drank → had drunk.'
            ]),
            S('قصة قصيرة: الحلم بعد العمل', [
              'Omar was a medical student in his final year. On Thursday, he had a big exam on the brain. By Wednesday night, he had studied for twelve hours without a break. He had drunk four cups of coffee, and he had not slept for almost two days. He thought he had learned everything. On Thursday morning, he entered the exam room and sat down. The teacher handed out the paper. Omar read the first question, and his mind went blank. He could not remember a single fact. He had read the chapter three times, but now the words had disappeared. After the exam, he talked to his professor. "Your brain learns during sleep," she said. "When you have not slept, the information stays in a short-term box." Omar went home and slept for ten hours. The next morning, he opened the book again. Everything looked familiar. "I had studied hard," he said, "but I had not given my brain time to keep the information." For the next exam, he studied for two hours every evening and slept eight hours every night. He passed with the highest grade in his class.',
              'كان عمر طالب طب في سنته الأخيرة. في يوم الخميس، كان لديه امتحان كبير عن الدماغ. بحلول ليلة الأربعاء، كان قد درس اثنتي عشرة ساعة دون توقف. كان قد شرب أربعة أكواب من القهوة، ولم يكن قد نام قرابة يومين. ظن أنه قد تعلم كل شيء. في صباح الخميس، دخل قاعة الامتحان وجلس. وزّع المعلم الأوراق. قرأ عمر السؤال الأول، وفرغ ذهنه. لم يستطع تذكر حقيقة واحدة. كان قد قرأ الفصل ثلاث مرات، لكن الكلمات اختفت الآن. بعد الامتحان، تحدث إلى أستاذته. قالت: «يتعلم دماغك أثناء النوم. عندما لا تنام، تبقى المعلومات في صندوق قصير المدى». عاد عمر إلى البيت ونام عشر ساعات. في الصباح التالي، فتح الكتاب مرة أخرى. بدا كل شيء مألوفاً. قال: «كنت قد درست بجد، لكنني لم أكن قد أعطيت دماغي وقتاً ليحتفظ بالمعلومات». للامتحان التالي، درس ساعتين كل مساء ونام ثماني ساعات كل ليلة. نجح بأعلى درجة في صفه.',
              'لاحظ: had studied / had drunk / had not slept / had learned / had read / had disappeared (had + التصريف الثالث)، When he arrived..., his mind went blank (ماضٍ بسيط للحدث الثاني)، After the exam, he talked (بعد انتهاء الحدث)، I had studied hard, but I had not given... (حدثان أسبقان).'
            ])
          ],
          examples: [
            E('By Wednesday night, Omar had studied for twelve hours.', 'بحلول ليلة الأربعاء، كان عمر قد درس اثنتي عشرة ساعة.', 'حدث أسبق قبل الامتحان'),
            E('He had not slept for almost two days.', 'لم يكن قد نام قرابة يومين.', 'نفي الماضي التام: had not + التصريف الثالث'),
            E('When he arrived at the exam room, the exam had already started.', 'عندما وصل إلى قاعة الامتحان، كان الامتحان قد بدأ بالفعل.', 'when + ماضٍ بسيط، then past perfect'),
            E('He had read the chapter three times before the exam.', 'كان قد قرأ الفصل ثلاث مرات قبل الامتحان.', 'before + الماضي التام'),
            E('Had she finished the review before she slept?', 'هل كانت قد أنهت المراجعة قبل أن تنام؟', 'سؤال الماضي التام: Had + فاعل + التصريف الثالث')
          ],
          pron: [
            P('exam', '/ɪɡˈzæm/', 'إگ-زام', 'النبر على الثاني'),
            P('memory', '/ˈmeməri/', 'مِ-مَ-ري', 'النبر على الأول'),
            P('concentrate', '/ˈkɑːnsntreɪt/', 'كان-سِن-ترَيت', 'النبر على الأول'),
            P('review', '/rɪˈvjuː/', 'رِ-ڤيو', 'النبر على الثاني'),
            P('professor', '/prəˈfesər/', 'پرَ-فِ-سَر', 'النبر على الثاني'),
            P('information', '/ˌɪnfərˈmeɪʃn/', 'إن-فَر-مَيْ-شِن', 'النبر على الثالث')
          ],
          vocab: [
            V('exam', 'امتحان', 'اسم', '/ɪɡˈzæm/', 'On Thursday, Omar had a big exam on the brain.', 'في يوم الخميس، كان لدى عمر امتحان كبير عن الدماغ.'),
            V('review', 'يراجع / مراجعة', 'فعل / اسم', '/rɪˈvjuː/', 'He reviewed the chapter three times before the exam.', 'راجع الفصل ثلاث مرات قبل الامتحان.'),
            V('memory', 'ذاكرة', 'اسم', '/ˈmeməri/', 'Sleep helps the memory keep new information.', 'يساعد النوم الذاكرة على الاحتفاظ بالمعلومات الجديدة.'),
            V('concentrate', 'يركّز', 'فعل', '/ˈkɑːnsntreɪt/', 'After two nights without sleep, he could not concentrate.', 'بعد ليلتين بلا نوم، لم يستطع التركيز.'),
            V('information', 'معلومات', 'اسم', '/ˌɪnfərˈmeɪʃn/', 'The information stays in a short-term box without sleep.', 'تبقى المعلومات في صندوق قصير المدى دون نوم.'),
            V('professor', 'أستاذ جامعي', 'اسم', '/prəˈfesər/', 'After the exam, he talked to his professor.', 'بعد الامتحان، تحدث إلى أستاذته.'),
            V('grade', 'درجة / تقدير', 'اسم', '/ɡreɪd/', 'He passed with the highest grade in his class.', 'نجح بأعلى درجة في صفه.'),
            V('sleep', 'ينام / نوم', 'فعل / اسم', '/sliːp/', 'He had not slept for almost two days.', 'لم يكن قد نام قرابة يومين.')
          ],
          grammar: [
            G('الماضي التام', 'Past Perfect', [
              'التكوين: had + التصريف الثالث لجميع الفاعلين: Omar had studied. / They had left. / She had not slept. / Had you finished?',
              'الاستخدام: حدث وقع قبل حدث ماضٍ آخر: When he arrived at the exam room, the exam had already started. / By Wednesday night, he had studied for twelve hours. / He had read the chapter three times before the exam.',
              'كلمات دالة: by the time, when (مع الماضي البسيط في الحدث الثاني)، after, before, already, never, just. ولا يُستخدم الماضي التام بلا حدث ماضٍ آخر: (خطأ) I had seen him yesterday → I saw him yesterday. والتصريف الثالث دائماً: (خطأ) had went → had gone.'
            ], [
              E('By the time we arrived, the film had started.', 'بحلول وقت وصولنا، كان الفيلم قد بدأ.', 'by the time + ماضٍ بسيط، past perfect'),
              E('She had never seen the sea before that trip.', 'لم تكن قد رأت البحر قبل تلك الرحلة.', 'had never + التصريف الثالث')
            ])
          ],
          mistakes: [
            M('After he had finished studying, he has gone to bed.', 'After he had finished studying, he went to bed.', 'الماضي التام يسبق الماضي البسيط، والحدث الثاني ماضٍ بسيط.'),
            M('When he arrived at the exam room, the exam has already started.', 'When he arrived at the exam room, the exam had already started.', 'حدث أسبق في الماضي → had + التصريف الثالث.'),
            M('He had not slept since two days.', 'He had not slept for two days.', 'المدة مع had not slept نستخدم معها for لا since.'),
            M('She had went over the chapter three times.', 'She had gone over the chapter three times.', 'had + التصريف الثالث gone.')
          ],
          dialogues: [
            DLG('الأستاذة وعمر', 'بعد انتهاء امتحان الدماغ.', [
              ['الأستاذة', 'Omar, you looked very tired during the exam. Had you slept last night?', 'عمر، بدوت متعباً جداً أثناء الامتحان. هل كنت قد نمت الليلة الماضية؟'],
              ['عمر', 'No. I had studied for twelve hours, and I had drunk four cups of coffee.', 'لا. كنت قد درست اثنتي عشرة ساعة، وكنت قد شربت أربعة أكواب من القهوة.'],
              ['الأستاذة', 'And what happened when you read the first question?', 'وماذا حدث عندما قرأت السؤال الأول؟'],
              ['عمر', 'My mind went blank. I had read the chapter three times, but I could not remember a single fact.', 'فرغ ذهني. كنت قد قرأت الفصل ثلاث مرات، لكنني لم أستطع تذكر حقيقة واحدة.'],
              ['الأستاذة', 'Your brain learns during sleep. When you had not slept, the information had no time to stay.', 'يتعلم دماغك أثناء النوم. عندما لم تكن قد نمت، لم يكن للمعلومات وقت لتبقى.'],
              ['عمر', 'I understand now. After I had slept for ten hours, everything looked familiar again. I had studied hard, but I had not rested.', 'أفهم الآن. بعد أن نمت عشر ساعات، بدا كل شيء مألوفاً مرة أخرى. كنت قد درست بجد، لكنني لم أكن قد ارتحت.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: By the time Omar arrived at the exam, he ____ for twelve hours.', ['had studied', 'studied', 'has studied', 'was studying'], 0, 'حدث أسبق قبل وصوله → الماضي التام had studied.'),
            X.mcq('vocabulary', 'ما معنى «review»؟', ['يراجع', 'يمتحن', 'ينام', 'ينسى'], 0, 'review = يعيد القراءة للمراجعة.'),
            X.fill('grammar', 'أكمل بالفعل (finish) في الماضي التام:', 'After he ____ studying, he went to bed.', 'had finished', 'had + التصريف الثالث finished.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['He', 'had', 'not', 'slept', 'for', 'two', 'days.'], 'نفي الماضي التام: had not + التصريف الثالث.'),
            X.translate('ترجم إلى الإنجليزية: «كان قد قرأ الفصل ثلاث مرات.»', 'He had read the chapter three times.', 'had + التصريف الثالث read.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Omar had studied for twelve hours, but when he read the first question, his mind went blank because he had not slept.', ['كان عمر قد درس اثنتي عشرة ساعة، لكن عندما قرأ السؤال الأول فرغ ذهنه لأنه لم يكن قد نام', 'درس عمر ساعتين فقط ثم نام جيداً قبل الامتحان', 'كان عمر قد نام اثنتي عشرة ساعة فقرأ السؤال الأول بسهولة', 'قرأ عمر الفصل مرة واحدة وتذكر كل المعلومات في الامتحان'], 0, 'had studied = حدث أسبق، went blank = ماضٍ بسيط، had not slept = نفي الماضي التام.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'When he arrived at the exam room, the exam has already started.', 'When he arrived at the exam room, the exam had already started.', 'الحدث الأسبق يحتاج had + التصريف الثالث.'),
            X.writing('اكتب ثلاث جمل عن أحداث وقعت قبل حدث ماضٍ آخر مستخدماً الماضي التام.', 12, ['had'], 'Before the exam, I had reviewed my notes three times. I had not slept well, so I felt tired in the morning. After I had eaten breakfast, I walked to school.', 'had + التصريف الثالث للحدث الأسبق، والماضي البسيط للحدث الثاني.'),
            X.speaking('انطق الجملة موضحاً الحدث الأسبق:', 'When Omar arrived at the exam room, he had studied for twelve hours, but he had not slept for two days.', 'أبرز had studied و had not slept قبل الجملة الماضية.')
          ],
          homework: 'اكتب خمس جمل تصف أحداثاً حدثت قبل حدث ماضٍ آخر مستخدماً الماضي التام. ثم شاهد القصة السادسة والعشرين في B1 عند 65:28:58.'
        }),

        L('الرحلة إلى سيدني: الماضي التام مقابل الماضي البسيط', 'The Flight to Sydney: Past Perfect vs. Past Simple', {
          story: { n: 27, t: 237300, titleEn: 'The Flight to Sydney', titleAr: 'الرحلة إلى سيدني', book: 'Elon Musk', rule: 'Past Perfect vs. Past Simple' },
          objectives: [
            'التمييز بين الماضي التام (الحدث الأسبق) والماضي البسيط (الحدث اللاحق).',
            'ترتيب أحداث القصة باستخدام when و by the time و after و before.',
            'استخدام already و never و just مع الماضي التام في السياق الصحيح.',
            'كتابة قصة قصيرة بأحداث مترابطة زمنياً دون خلط الأزمنة.'
          ],
          sections: [
            S('الماضي التام أم الماضي البسيط؟ حدثان بترتيب واضح', [
              'عندما نحكي قصة فيها حدثان في الماضي، نستخدم الماضي التام للحدث الذي وقع أولاً، والماضي البسيط للحدث الذي وقع بعده: By the time he reached the gate, the plane had left. = بحلول وقت وصوله إلى البوابة، كانت الطائرة قد غادرت. (غادرت أولاً، ثم وصل). / When he woke up, it was already ten in the morning.',
              'مع when: When + ماضٍ بسيط، had + التصريف الثالث: When he arrived at the airport, he found that the airline had changed the gate. ومع after: After he had booked the ticket, he packed his bag. ومع before: Before he went to the airport, he had set his alarm.',
              'أحياناً يتساوى الحدثان زمنياً أو يتتابعان مباشرة فنستخدم الماضي البسيط مع الاثنين: He woke up, rushed to the airport, and ran to the gate. / When the alarm rang, he jumped out of bed. (لا نقول had jumped لأن النهوض حدث مباشرة بعد الرنين).',
              'أخطاء الترتيب: (خطأ) When he arrived at the airport, the plane has already left → had already left. (خطأ) After he had woken up, he had rushed to the airport → he rushed. (خطأ) He had went → He had gone. وتذكّر: if ترتيب الأحداث واضحاً بـ before / after، يمكن استخدام الماضي البسيط في الجملتين أيضاً: After he booked the ticket, he packed his bag.'
            ]),
            S('قصة قصيرة: الرحلة إلى سيدني', [
              'Adam had always wanted to work in Sydney. He had applied for a job at a small design company three times, and he had never received an answer. Then, one Tuesday, an email arrived: the company wanted to meet him on Friday. Adam booked a flight and packed his bag. He had never flown alone before. On Thursday night, he set his alarm for six o\'clock, but he made a mistake: he set it for six in the evening. When he woke up on Friday, it was already ten in the morning. He rushed to the airport. By the time he reached the gate, the plane had left. Adam sat down and wanted to cry. He had planned everything so carefully. Then a voice spoke on the loudspeaker: "Flight 302 to Sydney has been delayed because of a storm. It will leave at twelve." Adam could not believe his ears. He ran to the new gate and boarded the plane. When he arrived in Sydney, he was only thirty minutes late for the interview. He got the job. "I had made a terrible mistake," he said later, "but the storm gave me a second chance."',
              'كان آدم يتمنى منذ زمن أن يعمل في سيدني. كان قد تقدّم لوظيفة في شركة تصميم صغيرة ثلاث مرات، ولم يكن قد تلقى رداً قط. ثم في يوم ثلاثاء، وصلت رسالة بريد إلكتروني: أرادت الشركة مقابلته يوم الجمعة. حجز آدم رحلة جوية وحزم حقيبته. لم يكن قد سافر بالطائرة وحده من قبل. في ليلة الخميس، ضبط منبهه على السادسة، لكنه ارتكب خطأ: ضبطه على السادسة مساءً. عندما استيقظ يوم الجمعة، كانت الساعة العاشرة صباحاً بالفعل. أسرع إلى المطار. بحلول الوقت الذي وصل فيه إلى البوابة، كانت الطائرة قد غادرت. جلس آدم وكاد يبكي. كان قد خطط لكل شيء بعناية شديدة. ثم تحدث صوت عبر مكبر الصوت: «الرحلة 302 إلى سيدني تأخرت بسبب عاصفة. ستنطلق في الثانية عشرة». لم يصدق آدم أذنيه. ركض إلى البوابة الجديدة وصعد إلى الطائرة. عندما وصل إلى سيدني، كان متأخراً ثلاثين دقيقة فقط عن المقابلة. حصل على الوظيفة. قال لاحقاً: «كنت قد ارتكبت خطأً فظيعاً، لكن العاصفة أعطتني فرصة ثانية».',
              'لاحظ: had always wanted / had applied / had never received / had never flown / had set / had left / had planned / had made (أحداث أسبق)، arrived / wanted / booked / packed / set / woke / rushed / reached / sat / spoke / ran / boarded / got (الأحداث اللاحقة بالماضي البسيط)، By the time he reached the gate, the plane had left (الحدث الأسبق بالماضي التام واللاحق بالماضي البسيط).'
            ])
          ],
          examples: [
            E('He had applied for the job three times before the email arrived.', 'كان قد تقدّم للوظيفة ثلاث مرات قبل أن تصل الرسالة.', 'التقديم أولاً (past perfect) ثم وصول الرسالة (past simple)'),
            E('When he woke up, it was already ten in the morning.', 'عندما استيقظ، كانت الساعة العاشرة صباحاً بالفعل.', 'when + ماضٍ بسيط للحدثين المتتاليين'),
            E('By the time he reached the gate, the plane had left.', 'بحلول وقت وصوله إلى البوابة، كانت الطائرة قد غادرت.', 'by the time + past simple، past perfect'),
            E('After he had set the alarm, he went to bed.', 'بعد أن ضبط المنبه، ذهب إلى النوم.', 'after + past perfect، past simple'),
            E('He ran to the new gate and boarded the plane.', 'ركض إلى البوابة الجديدة وصعد إلى الطائرة.', 'أحداث متتابعة بالماضي البسيط')
          ],
          pron: [
            P('flight', '/flaɪt/', 'فلايت', 'الحركة /aɪ/'),
            P('Sydney', '/ˈsɪdni/', 'سِد-ني', 'النبر على الأول'),
            P('airport', '/ˈerpɔːrt/', 'إير-پورت', 'النبر على الأول'),
            P('gate', '/ɡeɪt/', 'گَيت', 'الحركة /eɪ/'),
            P('delay', '/dɪˈleɪ/', 'دِ-لَيْ', 'النبر على الثاني'),
            P('storm', '/stɔːrm/', 'ستورم', 'النهاية /ɔːrm/')
          ],
          vocab: [
            V('flight', 'رحلة جوية', 'اسم', '/flaɪt/', 'Adam booked a flight to Sydney for the interview.', 'حجز آدم رحلة جوية إلى سيدني للمقابلة.'),
            V('airport', 'مطار', 'اسم', '/ˈerpɔːrt/', 'He rushed to the airport on Friday morning.', 'أسرع إلى المطار صباح الجمعة.'),
            V('gate', 'بوابة الصعود', 'اسم', '/ɡeɪt/', 'By the time he reached the gate, the plane had left.', 'بحلول وقت وصوله إلى البوابة، كانت الطائرة قد غادرت.'),
            V('delay', 'يؤخر / تأخير', 'فعل / اسم', '/dɪˈleɪ/', 'The storm had delayed the flight for two hours.', 'كانت العاصفة قد أخّرت الرحلة ساعتين.'),
            V('storm', 'عاصفة', 'اسم', '/stɔːrm/', 'The plane left late because of a storm.', 'أقلعت الطائرة متأخرة بسبب عاصفة.'),
            V('interview', 'مقابلة عمل', 'اسم', '/ˈɪntərvjuː/', 'He was only thirty minutes late for the interview.', 'كان متأخراً ثلاثين دقيقة فقط عن المقابلة.'),
            V('apply', 'يتقدّم بطلب', 'فعل', '/əˈplaɪ/', 'He had applied for a job at a small design company.', 'كان قد تقدّم لوظيفة في شركة تصميم صغيرة.'),
            V('chance', 'فرصة', 'اسم', '/tʃæns/', 'The storm gave him a second chance.', 'أعطته العاصفة فرصة ثانية.')
          ],
          grammar: [
            G('الماضي التام مقابل الماضي البسيط', 'Past Perfect vs. Past Simple', [
              'الماضي التام (had + التصريف الثالث) = الحدث الأسبق: He had applied three times before the email arrived. / By the time he reached the gate, the plane had left. / He had never flown alone before.',
              'الماضي البسيط = الحدث اللاحق أو سلسلة الأحداث: He woke up, rushed to the airport, and ran to the gate. / When he arrived in Sydney, he got the job.',
              'by the time / when + ماضٍ بسيط، ثم past perfect للحدث الأسبق: By the time he reached the gate, the plane had left. وبعد after + past perfect يأتي past simple: After he had set the alarm, he went to bed. والأحداث المتتابعة المباشرة تبقى ماضياً بسيطاً: When the alarm rang, he jumped out of bed.'
            ], [
              E('When I arrived at the station, the train had left.', 'عندما وصلت إلى المحطة، كان القطار قد غادر.', 'القطار غادر أولاً ثم وصلت أنا'),
              E('I arrived at the station, bought a ticket, and waited for the next train.', 'وصلت إلى المحطة، واشتريت تذكرة، وانتظرت القطار التالي.', 'سلسلة أحداث بالماضي البسيط')
            ])
          ],
          mistakes: [
            M('When he arrived at the airport, the plane has already left.', 'When he arrived at the airport, the plane had already left.', 'حدثان في الماضي: الأسبق يأخذ had + التصريف الثالث.'),
            M('By the time he reached the gate, the plane already left.', 'By the time he reached the gate, the plane had already left.', 'by the time + ماضٍ بسيط، والحدث الأسبق ماضٍ تام.'),
            M('He had went to the airport in a hurry.', 'He had gone to the airport in a hurry.', 'had + التصريف الثالث gone.'),
            M('After he had woken up, he had rushed to the airport.', 'After he had woken up, he rushed to the airport.', 'الحدث اللاحق في الماضي البسيط لا الماضي التام.')
          ],
          dialogues: [
            DLG('آدم وصديقه', 'في سيدني بعد نجاح المقابلة.', [
              ['الصديق', 'Adam, how did you miss your flight? You had planned everything carefully!', 'آدم، كيف فوّتت رحلتك؟ لقد كنت قد خططت لكل شيء بعناية!'],
              ['آدم', 'I had set my alarm for six o\'clock, but I set it for six in the evening.', 'كنت قد ضبطت منبهي على السادسة، لكنني ضبطته على السادسة مساءً.'],
              ['الصديق', 'So when you woke up, it was already late?', 'إذن عندما استيقظت، كان الوقت متأخراً بالفعل؟'],
              ['آدم', 'Yes. By the time I reached the gate, the plane had left.', 'نعم. بحلول الوقت الذي وصلت فيه إلى البوابة، كانت الطائرة قد غادرت.'],
              ['الصديق', 'Then how did you get here?', 'إذن كيف وصلت إلى هنا؟'],
              ['آدم', 'A storm had delayed the flight, so it left at twelve. I ran to the new gate and boarded it. I had made a terrible mistake, but I got a second chance.', 'كانت عاصفة قد أخّرت الرحلة، فأقلعت في الثانية عشرة. ركضت إلى البوابة الجديدة وصعدت إليها. كنت قد ارتكبت خطأً فظيعاً، لكنني حصلت على فرصة ثانية.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: When Adam reached the gate, the plane ____.', ['had left', 'left', 'has left', 'was left'], 0, 'الطائرة غادرت قبل وصوله → الماضي التام had left.'),
            X.mcq('vocabulary', 'ما معنى «delay»؟', ['تأخير', 'إلغاء', 'هبوط', 'حجز'], 0, 'delay = تأخير عن الموعد.'),
            X.fill('grammar', 'أكمل بالفعل (apply) في الماضي التام:', 'He ____ for the job three times before the email arrived.', 'had applied', 'حدث أسبق → had + التصريف الثالث applied.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['By', 'the', 'time', 'he', 'reached', 'the', 'gate,', 'the', 'plane', 'had', 'left.'], 'by the time + ماضٍ بسيط، ثم past perfect.'),
            X.translate('ترجم إلى الإنجليزية: «كانت الطائرة قد غادرت قبل أن يصل إلى البوابة.»', 'The plane had left before he reached the gate.', 'الماضي التام للحدث الأسبق + before + الماضي البسيط.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Adam thought he had missed the flight, but the storm had delayed the plane, so he boarded it at twelve.', ['ظن آدم أنه فوّت الرحلة، لكن العاصفة كانت قد أخّرت الطائرة، فصعد إليها في الثانية عشرة', 'ظن آدم أن الطائرة أقلعت في موعدها، فعاد إلى البيت ولم يسافر', 'العاصفة ألغت الرحلة تماماً فبقي آدم في المطار يومين', 'آدم وصل إلى المطار في الثانية عشرة لأن منبهه كان مضبوطاً بشكل صحيح'], 0, 'had missed / had delayed = أحداث أسبقة، boarded = ماضٍ بسيط.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'He had went to the airport in a hurry.', 'He had gone to the airport in a hurry.', 'had + التصريف الثالث gone.'),
            X.writing('اكتب ثلاث جمل عن يوم حدثت فيه أحداث مترابطة (تأخرت أو نسيت شيئاً) مستخدماً الماضي التام والماضي البسيط.', 14, ['had', 'when'], 'When I arrived at school yesterday, the lesson had already started. I had forgotten my homework at home, so I felt worried. Luckily, my teacher had not checked the homework yet, and I handed it in after class.', 'الماضي التام للأسبق، والماضي البسيط للحدث اللاحق.'),
            X.speaking('انطق الجملة موضحاً الحدثين:', 'By the time Adam reached the gate, the plane had left, but the storm had delayed the flight.', 'أبرز reached ثم had left و had delayed.')
          ],
          homework: 'اكتب خمس جمل عن يوم لا تنساه مستخدماً الماضي التام والماضي البسيط معاً. ثم شاهد القصة السابعة والعشرين في B1 عند 65:55:00.'
        }),

        L('النقاط السوداء الصغيرة: used to مقابل would', 'The Little Black Spots: used to vs. would', {
          story: { n: 28, t: 238980, titleEn: 'The Little Black Spots', titleAr: 'النقاط السوداء الصغيرة', book: 'Willpower', rule: 'used to vs. would' },
          objectives: [
            'تكوين used to + مصدر للتعبير عن العادات والحالات في الماضي التي انتهت.',
            'تكوين would + مصدر للتعبير عن العادات المتكررة في الماضي فقط.',
            'التمييز بين used to (تصلح للحالات والأفعال) و would (للأفعال المتكررة فقط).',
            'تكوين النفي والسؤال: did not use to / Did you use to ...?'
          ],
          sections: [
            S('used to أم would: عادات الماضي', [
              'used to + مصدر تعبّر عن عادة أو حالة في الماضي لم تعد موجودة: Tariq used to smoke a pack of cigarettes every day. = كان طارق يدخن علبة سجائر كل يوم (ثم توقف). / He used to believe that he could stop. / We used to live near the sea. وتصلح مع الأفعال والحالات (be, have, live, know, like, believe).',
              'would + مصدر تعبّر عن عادة متكررة في الماضي، وتُستخدم مع الأفعال فقط: Every morning, he would make a strong coffee and light his first cigarette. = كل صباح، كان يصنع قهوة قوية ويشعل سيجارته الأولى. ولا نستخدمها مع الحالات: (خطأ) He would have long hair → He used to have long hair. / (خطأ) I would know his name → I used to know his name.',
              'النفي والسؤال مع used to: did not use to + مصدر (بلا d في use) / Did you use to ...? : He did not use to drink tea. / Did you use to smoke when you were young? أما النفي مع would فنستخدم would not: He would not listen to advice.',
              'الفرق عن be used to + -ing: be used to = معتاد الآن أو في الماضي (حالة اعتياد): He is used to drinking tea now. / get used to = يتعوّد تدريجياً: He got used to drinking tea instead. و used to + مصدر = عادة ماضية انتهت: He used to drink coffee with cigarettes.'
            ]),
            S('قصة قصيرة: النقاط السوداء الصغيرة', [
              'Tariq was a photographer who used to smoke a pack of cigarettes every day. Every morning, he would make a strong coffee, sit by the window, and light his first cigarette. He used to believe that he could stop any time he wanted. He used to say, "Smoking helps me think." Then one winter, he caught a bad cold. His doctor took an X-ray of his lungs and showed him a picture. There were little black spots on both lungs. "These spots are from smoking," the doctor said. "If you continue, they will grow." Tariq was afraid. He used to think he was young and strong, but now he understood. He decided to stop smoking. The first week was terrible. Every evening, he would stand by the window and want a cigarette. His wife, Hana, would make him a cup of tea instead. He did not use to drink tea, but slowly he got used to it. After six months, he did not miss cigarettes. He used to spend his money on smoke; now he saves it for trips with his family. "I wish I had stopped years ago," he says. "But I am glad I stopped before the spots grew."',
              'كان طارق مصوراً فوتوغرافياً يدخن علبة سجائر كل يوم. كل صباح، كان يصنع قهوة قوية، ويجلس قرب النافذة، ويشعل سيجارته الأولى. كان يعتقد أنه يستطيع التوقف في أي وقت يشاء. كان يقول: «التدخين يساعدني على التفكير». ثم في أحد فصول الشتاء، أصيب بنزلة برد شديدة. التقط طبيبه صورة أشعة لرئتيه وأراه الصورة. كانت هناك نقاط سوداء صغيرة على كلتا الرئتين. قال الطبيب: «هذه النقاط نتيجة التدخين. إذا واصلت، فستكبر». خاف طارق. كان يظن أنه شاب وقوي، لكنه فهم الآن. قرر التوقف عن التدخين. كان الأسبوع الأول فظيعاً. كل مساء، كان يقف قرب النافذة ويريد سيجارة. وكانت زوجته هناء تصنع له كوب شاي بدلاً منها. لم يكن معتاداً على شرب الشاي، لكنه اعتاد عليه ببطء. بعد ستة أشهر، لم يعد يشتاق إلى السجائر. كان ينفق ماله على الدخان؛ والآن يدخره لرحلات مع أسرته. يقول: «أتمنى لو كنت توقفت قبل سنوات. لكنني سعيد لأنني توقفت قبل أن تكبر النقاط».',
              'لاحظ: used to smoke / used to believe / used to say / used to think / used to spend (used to + مصدر للحالات والعادات)، would make coffee / would sit / would light / would stand / would make him tea (would + مصدر للعادات المتكررة)، did not use to drink (نفي used to بلا d)، got used to it (get used to + اسم = اعتاد).'
            ])
          ],
          examples: [
            E('Tariq used to smoke a pack of cigarettes every day.', 'كان طارق يدخن علبة سجائر كل يوم.', 'عادة ماضية انتهت: used to + مصدر'),
            E('Every morning, he would make coffee and light a cigarette.', 'كل صباح، كان يصنع القهوة ويشعل سيجارة.', 'عادة متكررة: would + مصدر'),
            E('He used to believe that he could stop any time.', 'كان يعتقد أنه يستطيع التوقف في أي وقت.', 'حالة ماضية: used to لا would'),
            E('He did not use to drink tea before.', 'لم يكن معتاداً على شرب الشاي من قبل.', 'نفي used to: did not use to'),
            E('Did you use to smoke when you were young?', 'هل كنت تدخن عندما كنت شاباً؟', 'سؤال used to: Did + use to')
          ],
          pron: [
            P('cigarette', '/ˌsɪɡəˈret/', 'سِ-گَ-رِت', 'النبر على الأخير'),
            P('lung', '/lʌŋ/', 'لانگ', 'النون مع غنة /ŋ/'),
            P('X-ray', '/ˈeks reɪ/', 'إكس-رَيْ', 'النبر على الأول'),
            P('spot', '/spɑːt/', 'سپات', 'النبر على الحركة /ɑː/'),
            P('quit', '/kwɪt/', 'كويت', 'الحركة /ɪ/ قصيرة'),
            P('photographer', '/fəˈtɑːɡrəfər/', 'فُ-تا-گرَ-فَر', 'النبر على الثاني')
          ],
          vocab: [
            V('cigarette', 'سيجارة', 'اسم', '/ˌsɪɡəˈret/', 'He used to smoke a pack of cigarettes every day.', 'كان يدخن علبة سجائر كل يوم.'),
            V('smoke', 'يدخن / دخان', 'فعل / اسم', '/smoʊk/', 'He decided to stop smoking after seeing the X-ray.', 'قرر التوقف عن التدخين بعد رؤية صورة الأشعة.'),
            V('lung', 'رئة', 'اسم', '/lʌŋ/', 'There were little black spots on both lungs.', 'كانت هناك نقاط سوداء صغيرة على كلتا الرئتين.'),
            V('spot', 'نقطة / بقعة', 'اسم', '/spɑːt/', 'The doctor showed him little black spots on the picture.', 'أراه الطبيب نقاطاً سوداء صغيرة في الصورة.'),
            V('X-ray', 'صورة أشعة', 'اسم', '/ˈeks reɪ/', 'His doctor took an X-ray of his lungs.', 'التقط طبيبه صورة أشعة لرئتيه.'),
            V('pack', 'علبة (سجائر)', 'اسم', '/pæk/', 'Tariq used to smoke a pack a day.', 'كان طارق يدخن علبة في اليوم.'),
            V('quit', 'يتوقف عن / يقلع عن', 'فعل', '/kwɪt/', 'He quit smoking after six months of practice.', 'أقلع عن التدخين بعد ستة أشهر من التدريب.'),
            V('tea', 'شاي', 'اسم', '/tiː/', 'His wife would make him a cup of tea instead.', 'كانت زوجته تصنع له كوب شاي بدلاً من السيجارة.')
          ],
          grammar: [
            G('used to مقابل would', 'used to vs. would', [
              'used to + مصدر = عادة أو حالة في الماضي لم تعد: He used to smoke. / He used to believe he could stop. / We used to live in a small house. (تصلح مع الحالات والأفعال).',
              'would + مصدر = عادة متكررة في الماضي فقط: Every morning, he would make coffee and light a cigarette. ولا تصلح مع الحالات: (خطأ) He would have long hair → He used to have long hair.',
              'النفي والسؤال: did not use to + مصدر / Did you use to ...? : He did not use to drink tea. / Did you use to smoke? والفرق عن be/get used to + -ing: He is used to drinking tea now. / He got used to it slowly.'
            ], [
              E('My grandfather used to tell us stories every night.', 'كان جدي يقص علينا قصصاً كل ليلة.', 'عادة متكررة في الماضي'),
              E('We used to live in a village near the river.', 'كنا نعيش في قرية قرب النهر.', 'حالة ماضية → used to لا would')
            ])
          ],
          mistakes: [
            M('He would have long hair when he was young.', 'He used to have long hair when he was young.', 'would للعادات المتكررة فقط، والحالات تأخذ used to.'),
            M('He did not used to drink tea.', 'He did not use to drink tea.', 'بعد did not نستخدم use بلا d.'),
            M('Did you used to smoke?', 'Did you use to smoke?', 'في السؤال: Did + use to.'),
            M('Every morning, he would makes coffee.', 'Every morning, he would make coffee.', 'بعد would مصدر بلا s.')
          ],
          dialogues: [
            DLG('طارق وزوجته هناء', 'في المطبخ بعد أن بدأ رحلة الإقلاع عن التدخين.', [
              ['هناء', 'Tariq, you used to make coffee every morning. Do you want a cup now?', 'طارق، كنت تصنع القهوة كل صباح. هل تريد كوباً الآن؟'],
              ['طارق', 'Yes, but I used to drink it with a cigarette. Now the coffee alone feels strange.', 'نعم، لكنني كنت أشربه مع سيجارة. الآن القهوة وحدها تبدو غريبة.'],
              ['هناء', 'Every evening you would stand by the window and want a cigarette. How do you feel tonight?', 'كل مساء كنت تقف قرب النافذة وتريد سيجارة. كيف تشعر الليلة؟'],
              ['طارق', 'Better. Did I use to smoke a pack a day? It feels like a different life.', 'أفضل. هل كنت أدخن علبة في اليوم؟ أشعر وكأنها حياة مختلفة.'],
              ['هناء', 'You did not use to drink tea either, but you are getting used to it.', 'لم تكن معتاداً على شرب الشاي أيضاً، لكنك تتعوّد عليه.'],
              ['طارق', 'I used to think I was young and strong. Now I know I was lucky. I will never forget those little black spots.', 'كنت أظن أنني شاب وقوي. الآن أعرف أنني كنت محظوظاً. لن أنسى تلك النقاط السوداء الصغيرة أبداً.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: Every evening, Tariq ____ stand by the window and want a cigarette.', ['would', 'will', 'was', 'did'], 0, 'عادة متكررة في الماضي → would + مصدر.'),
            X.mcq('vocabulary', 'ما معنى «lung»؟', ['رئة', 'كبد', 'قلب', 'معدة'], 0, 'lung = عضو التنفس في الصدر.'),
            X.fill('grammar', 'أكمل بالفعل (use) بالشكل الصحيح بعد did not:', 'He did not ____ to drink tea before.', 'use', 'بعد did not نستخدم use بلا d.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['Every', 'morning,', 'he', 'would', 'make', 'coffee', 'and', 'light', 'a', 'cigarette.'], 'would + مصدر للعادة المتكررة.'),
            X.translate('ترجم إلى الإنجليزية: «كان طارق يدخن علبة سجائر كل يوم.»', 'Tariq used to smoke a pack of cigarettes every day.', 'used to + مصدر للعادة الماضية.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Tariq used to smoke, and every morning he would make coffee and light a cigarette, but he does not smoke now.', ['كان طارق يدخن، وكل صباح كان يصنع القهوة ويشعل سيجارة، لكنه لا يدخن الآن', 'طارق يدخن الآن علبة سجائر كل صباح مع القهوة', 'طارق لم يدخن أبداً لكنه يشرب القهوة كل صباح', 'طارق توقف عن شرب القهوة لأنه أقلع عن التدخين'], 0, 'used to smoke / would make / would light = عادات ماضية، does not smoke now = انتهت.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'He did not used to drink tea.', 'He did not use to drink tea.', 'بعد did not نستخدم use بلا d.'),
            X.writing('اكتب ثلاث جمل عن عاداتك وعادات أفراد عائلتك في الماضي مستخدماً used to و would.', 12, ['used', 'would'], 'When I was a child, I used to play football in the street every afternoon. My father would tell me stories before bed. I did not use to like vegetables, but now I eat them every day.', 'used to للحالات والعادات، would للعادات المتكررة.'),
            X.speaking('انطق الجملة موضحاً الفرق بين used to و would:', 'Tariq used to smoke a pack a day, and every morning he would make coffee and light a cigarette.', 'أبرز used to في الحالة العامة و would في العادة المتكررة.')
          ],
          homework: 'اكتب خمس جمل عن عادات الماضي في عائلتك أو طفولتك مستخدماً used to و would. ثم شاهد القصة الثامنة والعشرين في B1 عند 66:23:00.'
        }),

        L('الرجل الذي بدا مناسباً: المستقبل في الماضي', 'The Man Who Looked Right: Future in the Past', {
          story: { n: 29, t: 240514, titleEn: 'The Man Who Looked Right', titleAr: 'الرجل الذي بدا مناسباً', book: 'Blink', rule: 'Future in the Past' },
          objectives: [
            'تكوين المستقبل في الماضي بـ was/were going to + مصدر للخطط والنوايا.',
            'استخدام was/were about to + مصدر للحدث الذي كان على وشك الحدوث.',
            'استخدام would + مصدر و was/were to + مصدر و planned to للتعبير عن المستقبل من زاوية الماضي.',
            'سرد قصة عن توقعات لم تتحقق أو تغيّرت في الماضي.'
          ],
          sections: [
            S('المستقبل في الماضي: كان سيحدث', [
              'was/were going to + مصدر تعبّر عن خطة أو نية أو توقع في الماضي: The company was going to open a new office. = كانت الشركة تنوي افتتاح مكتب جديد. / Everyone thought Nabil was going to get the job. / He was going to guess, but he changed his mind. وهي شائعة مع thought / said / knew.',
              'was/were about to + مصدر تعبّر عن حدث كان على وشك الحدوث في الماضي: Nabil was about to give a confident answer when he stopped. = كان نبيل على وشك أن يعطي إجابة واثقة عندما توقف. / She was about to leave when the phone rang.',
              'صيغ أخرى: would + مصدر للمستقبل من منظور الماضي: He said he would learn the product. / was/were to + مصدر للأحداث المقررة رسمياً: Nabil was to start on Monday. / planned to / hoped to / wanted to + مصدر: They had planned to choose another person.',
              'قاعدة ذهبية: بعد going to و about to و was to يأتي المصدر بلا تصريف: (خطأ) was about to gave → was about to give. (خطأ) was going to gets → was going to get. والحدث المفاجئ الذي قطع الحدث المرتقب يكون ماضياً بسيطاً: was about to give... when he stopped.'
            ]),
            S('قصة قصيرة: الرجل الذي بدا مناسباً', [
              'In 2021, a growing company was going to open a new office in a small city. The directors were going to choose a manager from fifty candidates. One of them, a tall man named Nabil, looked right. He wore a perfect suit, spoke slowly, and shook every hand. Everyone thought he was going to get the job. The last question was about the company\'s new product. Nabil was about to give a confident answer when he stopped. He did not know the product well. He was going to guess, but then he said, "I do not know, but I will learn." The directors looked at each other. They planned to choose another person, who had more experience. But the director smiled and said, "A man who can say I do not know is a man who will listen." Nabil was to start on Monday. He was going to prove that the man who looked right could also be the right man.',
              'في عام 2021، كانت شركة نامية تنوي افتتاح مكتب جديد في مدينة صغيرة. كان المديرون ينوون اختيار مدير من بين خمسين مرشحاً. بدا أحدهم، رجل طويل اسمه نبيل، مناسباً. كان يرتدي بدلة مثالية، ويتحدث ببطء، ويصافح كل يد. ظن الجميع أنه سيحصل على الوظيفة. كان السؤال الأخير عن منتج الشركة الجديد. كان نبيل على وشك أن يعطي إجابة واثقة عندما توقف. لم يكن يعرف المنتج جيداً. كان ينوي التخمين، لكنه قال حينها: «لا أعرف، لكنني سأتعلم». نظر المديرون إلى بعضهم. كانوا قد خططوا لاختيار شخص آخر لديه خبرة أكبر. لكن المدير ابتسم وقال: «الرجل الذي يستطيع أن يقول لا أعرف هو رجل سيصغي». كان من المقرر أن يبدأ نبيل يوم الاثنين. كان سيُثبت أن الرجل الذي بدا مناسباً يمكن أن يكون أيضاً الرجل المناسب.',
              'لاحظ: was going to open / were going to choose / was going to get / was going to give / was going to guess / was going to prove (خطط ونوايا وتوقعات في الماضي)، was about to give... when he stopped (كان على وشك)، planned to choose، would / will في الاقتباس المباشر، was to start (مقرر رسمياً في الماضي).'
            ])
          ],
          examples: [
            E('The company was going to open a new office in a small city.', 'كانت الشركة تنوي افتتاح مكتب جديد في مدينة صغيرة.', 'was going to + مصدر = خطة في الماضي'),
            E('Everyone thought Nabil was going to get the job.', 'ظن الجميع أن نبيل سيحصل على الوظيفة.', 'توقع في الماضي'),
            E('Nabil was about to give a confident answer when he stopped.', 'كان نبيل على وشك أن يعطي إجابة واثقة عندما توقف.', 'was about to + مصدر'),
            E('Nabil was to start on Monday.', 'كان من المقرر أن يبدأ نبيل يوم الاثنين.', 'was to + مصدر = ترتيب رسمي'),
            E('They planned to choose another person with more experience.', 'كانوا يخططون لاختيار شخص آخر لديه خبرة أكبر.', 'planned to + مصدر')
          ],
          pron: [
            P('candidate', '/ˈkændɪdət/', 'كان-دِ-دَت', 'النبر على الأول'),
            P('director', '/dəˈrektər/', 'دِ-رِك-تَر', 'النبر على الثاني'),
            P('suit', '/suːt/', 'سوت', 'الحركة /uː/ طويلة'),
            P('confident', '/ˈkɑːnfɪdənt/', 'كان-فِ-دَنت', 'النبر على الأول'),
            P('product', '/ˈprɑːdʌkt/', 'پرا-دَكت', 'النبر على الأول'),
            P('experience', '/ɪkˈspɪriəns/', 'إك-سپِي-ري-أَنس', 'النبر على الثاني')
          ],
          vocab: [
            V('candidate', 'مرشّح / متقدّم', 'اسم', '/ˈkændɪdət/', 'The directors were going to choose a manager from fifty candidates.', 'كان المديرون ينوون اختيار مدير من خمسين مرشحاً.'),
            V('director', 'مدير / عضو مجلس إدارة', 'اسم', '/dəˈrektər/', 'The director smiled and asked the last question.', 'ابتسم المدير وطرح السؤال الأخير.'),
            V('suit', 'بدلة', 'اسم', '/suːt/', 'Nabil wore a perfect suit to the interview.', 'ارتدى نبيل بدلة مثالية للمقابلة.'),
            V('confident', 'واثق', 'صفة', '/ˈkɑːnfɪdənt/', 'He was about to give a confident answer when he stopped.', 'كان على وشك أن يعطي إجابة واثقة عندما توقف.'),
            V('product', 'منتج', 'اسم', '/ˈprɑːdʌkt/', 'The last question was about the new product.', 'كان السؤال الأخير عن المنتج الجديد.'),
            V('guess', 'يخمّن / تخمين', 'فعل / اسم', '/ɡes/', 'He was going to guess, but he decided to tell the truth.', 'كان ينوي التخمين، لكنه قرر قول الحقيقة.'),
            V('experience', 'خبرة', 'اسم', '/ɪkˈspɪriəns/', 'Another candidate had more experience.', 'كان لدى مرشح آخر خبرة أكبر.'),
            V('prove', 'يُثبت', 'فعل', '/pruːv/', 'He was going to prove that he was the right man.', 'كان سيُثبت أنه الرجل المناسب.')
          ],
          grammar: [
            G('المستقبل في الماضي', 'Future in the Past', [
              'was/were going to + مصدر = خطة أو نية أو توقع في الماضي: The company was going to open a new office. / Everyone thought he was going to get the job. / He was going to guess, but he changed his mind.',
              'was/were about to + مصدر = كان على وشك: Nabil was about to give an answer when he stopped. / She was about to leave when the phone rang.',
              'would + مصدر للمستقبل من منظور الماضي: He said he would learn. / was/were to + مصدر للأحداث المقررة: Nabil was to start on Monday. / planned to, hoped to, wanted to + مصدر. وبعد going to / about to / was to يأتي المصدر: (خطأ) was about to gave → was about to give.'
            ], [
              E('I was going to call you, but my phone died.', 'كنت أنوي الاتصال بك، لكن هاتفي نفدت بطاريته.', 'نية في الماضي لم تكتمل'),
              E('We were about to leave when it started to rain.', 'كنا على وشك المغادرة عندما بدأ المطر.', 'was/were about to + مصدر')
            ])
          ],
          mistakes: [
            M('Nabil was about to gave an answer.', 'Nabil was about to give an answer.', 'بعد about to نستخدم المصدر بلا تصريف.'),
            M('Everyone thought he was going to gets the job.', 'Everyone thought he was going to get the job.', 'بعد going to مصدر بلا s.'),
            M('Nabil was to starting on Monday.', 'Nabil was to start on Monday.', 'was to + مصدر.'),
            M('She was about to leave when the phone rings.', 'She was about to leave when the phone rang.', 'الحدث المفاجئ في الماضي البسيط.')
          ],
          dialogues: [
            DLG('المدير ونبيل', 'في نهاية مقابلة العمل.', [
              ['المدير', 'Nabil, everyone here thought you were going to get the job easily. You look right for it.', 'نبيل، ظن الجميع هنا أنك ستحصل على الوظيفة بسهولة. تبدو مناسباً لها.'],
              ['نبيل', 'Thank you. I was about to give a confident answer about the new product, but I have to be honest: I do not know it well.', 'شكراً. كنت على وشك أن أعطي إجابة واثقة عن المنتج الجديد، لكن عليّ أن أكون صادقاً: لا أعرفه جيداً.'],
              ['المدير', 'You were going to guess, then?', 'كنت تنوي التخمين إذن؟'],
              ['نبيل', 'I was going to, but I changed my mind. I would rather learn than pretend.', 'كنت سأفعل، لكنني غيّرت رأيي. أفضّل أن أتعلم على أن أدّعي المعرفة.'],
              ['المدير', 'We planned to choose a candidate with more experience. But we want someone who listens.', 'كنا نخطط لاختيار مرشح لديه خبرة أكبر. لكننا نريد شخصاً يصغي.'],
              ['نبيل', 'Does that mean...?', 'هل يعني ذلك...؟'],
              ['المدير', 'Yes. You are to start on Monday. Prove to us that the man who looked right is also the right man.', 'نعم. من المقرر أن تبدأ يوم الاثنين. أثبت لنا أن الرجل الذي بدا مناسباً هو أيضاً الرجل المناسب.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: Nabil ____ give a confident answer when he stopped.', ['was about to', 'was going', 'is about to', 'was to'], 0, 'كان على وشك أن يعطي إجابة → was about to + مصدر.'),
            X.mcq('vocabulary', 'ما معنى «candidate»؟', ['مرشّح / متقدّم لوظيفة', 'مدير', 'منتج', 'بدلة'], 0, 'candidate = شخص يتقدّم لوظيفة أو انتخاب.'),
            X.fill('grammar', 'أكمل بفعل (be) في الماضي المناسب:', 'The company ____ going to open a new office in a small city.', 'was', 'الفاعل company مفرد → was going to.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['Nabil', 'was', 'about', 'to', 'give', 'a', 'confident', 'answer.'], 'was about to + مصدر.'),
            X.translate('ترجم إلى الإنجليزية: «كان نبيل على وشك أن يعطي إجابة واثقة عندما توقف.»', 'Nabil was about to give a confident answer when he stopped.', 'was about to + مصدر + when + ماضٍ بسيط.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Everyone thought Nabil was going to get the job, and he was about to answer the last question when he admitted that he did not know the product.', ['ظن الجميع أن نبيل سيحصل على الوظيفة، وكان على وشك الإجابة عن السؤال الأخير عندما اعترف بأنه لا يعرف المنتج', 'ظن الجميع أن نبيل لن يحصل على الوظيفة لأنه لم يعرف المنتج', 'المدير كان على وشك إنهاء المقابلة عندما دخل نبيل', 'نبيل أجاب عن السؤال الأخير بثقة لأنه كان يعرف المنتج جيداً'], 0, 'was going to get = توقع في الماضي، was about to answer = كان على وشك.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'Nabil was about to gave an answer.', 'Nabil was about to give an answer.', 'بعد about to نستخدم المصدر.'),
            X.writing('اكتب ثلاث جمل عن خطط أو توقعات كانت لديك في الماضي مستخدماً was/were going to و was/were about to.', 14, ['going', 'about'], 'Last weekend, I was going to visit my uncle, but I had too much homework. I was about to start when my friend called me for help. In the end, I finished my work, and we decided to go together on Friday.', 'was going to للخطة، was about to للحدث الذي كان على وشك.'),
            X.speaking('انطق الجملة موضحاً التوقع وما حدث:', 'Nabil was about to give a confident answer when he stopped, and then he was going to guess, but he told the truth.', 'أبرز was about to give ثم stopped في الماضي البسيط.')
          ],
          homework: 'اكتب خمس جمل عن خطط وتوقعات كانت لك في الماضي مستخدماً المستقبل في الماضي. ثم شاهد القصة التاسعة والعشرين في B1 عند 66:48:34.'
        }),

        L('الرداء الأحمر: wish + الماضي البسيط', 'The Red Robe: wish + Past Simple', {
          story: { n: 30, t: 242113, titleEn: 'The Red Robe', titleAr: 'الرداء الأحمر', book: 'Atomic Habits', rule: 'wish + Past Simple' },
          objectives: [
            'استخدام wish + الماضي البسيط للتعبير عن التمني أو الندم على وضع في الحاضر.',
            'استخدام wish + were و wish + could + مصدر بشكل صحيح.',
            'استخدام wish + had + التصريف الثالث للتعبير عن الندم على الماضي.',
            'تجنب استخدام المضارع أو will أو can بعد wish.'
          ],
          sections: [
            S('wish + الماضي البسيط: أتمنى لو...', [
              'نستخدم wish + الماضي البسيط للتعبير عن أمنية أو رغبة في تغيير وضع حاضر ليس كما نريد: Farida wished she were brave enough to stand on the stage. = تمنت فريدة لو كانت شجاعة بما يكفي لتقف على المسرح (لكنها لم تكن). / I wish I had a stronger voice. = أتمنى لو كان لديّ صوت أقوى.',
              'مع الأفعال الناقصة: wish + could + مصدر: I wish I could wear the red robe in the school play. / She wished she could sing like her friend. ولا نستخدم can بعد wish: (خطأ) I wish I can sing → I wish I could sing.',
              'للندم على الماضي: wish + had + التصريف الثالث: I wish I had started years ago. = أتمنى لو كنت بدأت قبل سنوات (لكنني لم أبدأ). / She wished she had tried last year.',
              'قاعدة ذهبية: بعد wish نتراجع خطوة إلى الوراء: المضارع → الماضي (have → had / is → were / can → could)، والماضي → الماضي التام (started → had started). ولا نستخدم will بعد wish: (خطأ) I wish I will be brave → I wish I were brave. ومع be نستخدم were في الأسلوب الرسمي مع جميع الفاعلين: I wish I were taller. / She wishes she were on the stage.'
            ]),
            S('قصة قصيرة: الرداء الأحمر', [
              'Farida was a quiet girl in her last year of school. Every year, the school performed a play, and every year Farida watched from the back of the hall. She wished she were brave enough to stand on the stage. She wished she had a strong voice like her friend Salma. One day, her grandmother gave her a beautiful red robe. "This was my costume when I played the queen," she said. "Now it is yours." Farida held the robe and said, "I wish I could wear it in the school play." "Then try," said her grandmother. "Wishes do not go to auditions." Farida practised every evening in front of a mirror. At first, she wished she did not feel so nervous. She wished her voice were louder. But she kept practising. On the day of the audition, she wore the red robe and spoke her lines. Her hands shook, but her voice was clear. The teacher chose her for the main role. "I wish I had started years ago," Farida told her grandmother. "But I am glad I did not wait any longer."',
              'كانت فريدة فتاة هادئة في سنتها الأخيرة بالمدرسة. كل عام، كانت المدرسة تقدّم مسرحية، وكل عام كانت فريدة تشاهد من مؤخرة القاعة. كانت تتمنى لو كانت شجاعة بما يكفي لتقف على المسرح. كانت تتمنى لو كان لديها صوت قوي مثل صديقتها سلمى. في أحد الأيام، أعطتها جدتها رداءً أحمر جميلاً. قالت: «كان هذا زيّي عندما لعبت دور الملكة. الآن هو لكِ». أمسكت فريدة الرداء وقالت: «أتمنى لو كنت أستطيع ارتداءه في مسرحية المدرسة». قالت جدتها: «إذن حاولي. الأمنيات لا تذهب إلى اختبارات الأداء». تدربت فريدة كل مساء أمام المرآة. في البداية، تمنت لو لم تشعر بهذا التوتر. تمنت لو كان صوتها أعلى. لكنها واصلت التدريب. في يوم اختبار الأداء، ارتدت الرداء الأحمر ونطقت عباراتها. اهتزت يداها، لكن صوتها كان واضحاً. اختارها المعلم للدور الرئيسي. قالت فريدة لجدتها: «أتمنى لو كنت بدأت قبل سنوات. لكنني سعيدة لأنني لم أنتظر أكثر من ذلك».',
              'لاحظ: wished she were brave / wished she had a strong voice / wished she did not feel so nervous / wished her voice were louder (wish + ماضٍ بسيط لحالة حاضرة)، I wish I could wear (wish + could)، I wish I had started years ago (wish + had + التصريف الثالث للندم على الماضي).'
            ])
          ],
          examples: [
            E('Farida wished she were brave enough to stand on the stage.', 'تمنت فريدة لو كانت شجاعة بما يكفي لتقف على المسرح.', 'wish + were لحالة حاضرة'),
            E('She wished she had a strong voice like her friend.', 'تمنت لو كان لديها صوت قوي مثل صديقتها.', 'wish + ماضٍ بسيط'),
            E('I wish I could wear it in the school play.', 'أتمنى لو كنت أستطيع ارتداءه في مسرحية المدرسة.', 'wish + could + مصدر'),
            E('She wished she did not feel so nervous.', 'تمنت لو لم تكن تشعر بهذا التوتر.', 'نفي wish + ماضٍ بسيط'),
            E('I wish I had started years ago.', 'أتمنى لو كنت بدأت قبل سنوات.', 'الندم على الماضي: wish + had + التصريف الثالث')
          ],
          pron: [
            P('robe', '/roʊb/', 'رووب', 'النهاية /oʊb/'),
            P('stage', '/steɪdʒ/', 'ستَيج', 'الحركة /eɪ/'),
            P('audition', '/ɔːˈdɪʃn/', 'أو-دِ-شِن', 'النبر على الثاني'),
            P('voice', '/vɔɪs/', 'ڤويس', 'الحركة /ɔɪ/'),
            P('nervous', '/ˈnɜːrvəs/', 'نِر-ڤَس', 'النبر على الأول'),
            P('mirror', '/ˈmɪrər/', 'مِ-رَر', 'النبر على الأول')
          ],
          vocab: [
            V('robe', 'رداء', 'اسم', '/roʊb/', 'Her grandmother gave her a beautiful red robe.', 'أعطتها جدتها رداءً أحمر جميلاً.'),
            V('play', 'مسرحية', 'اسم', '/pleɪ/', 'Every year, the school performed a play.', 'كل عام، كانت المدرسة تقدّم مسرحية.'),
            V('stage', 'خشبة المسرح', 'اسم', '/steɪdʒ/', 'She wished she were brave enough to stand on the stage.', 'تمنت لو كانت شجاعة بما يكفي لتقف على المسرح.'),
            V('audition', 'اختبار أداء', 'اسم', '/ɔːˈdɪʃn/', 'Wishes do not go to auditions, her grandmother said.', 'قالت جدتها: الأمنيات لا تذهب إلى اختبارات الأداء.'),
            V('voice', 'صوت', 'اسم', '/vɔɪs/', 'She wished she had a strong voice like her friend.', 'تمنت لو كان لديها صوت قوي مثل صديقتها.'),
            V('nervous', 'متوتر / قلق', 'صفة', '/ˈnɜːrvəs/', 'At first, she wished she did not feel so nervous.', 'في البداية، تمنت لو لم تكن تشعر بهذا التوتر.'),
            V('mirror', 'مرآة', 'اسم', '/ˈmɪrər/', 'Farida practised every evening in front of a mirror.', 'تدربت فريدة كل مساء أمام المرآة.'),
            V('role', 'دور (في مسرحية)', 'اسم', '/roʊl/', 'The teacher chose her for the main role.', 'اختارها المعلم للدور الرئيسي.')
          ],
          grammar: [
            G('wish + الماضي البسيط', 'wish + Past Simple', [
              'للتمني في الحاضر: wish + ماضٍ بسيط: I wish I had a stronger voice. / She wished she did not feel nervous. / I wish I lived near the sea.',
              'مع be: wish + were (في الأسلوب الرسمي مع جميع الفاعلين): I wish I were brave. / She wishes she were on the stage. ومع could: I wish I could wear the red robe. / (خطأ) I wish I can wear → I wish I could wear.',
              'للندم على الماضي: wish + had + التصريف الثالث: I wish I had started years ago. ولا نستخدم المضارع أو will بعد wish: (خطأ) I wish I have a strong voice → I wish I had a strong voice. (خطأ) I wish I will be brave → I wish I were brave.'
            ], [
              E('I wish I spoke English like a native speaker.', 'أتمنى لو كنت أتحدث الإنجليزية كمتحدث أصلي.', 'wish + ماضٍ بسيط'),
              E('She wishes she had tried for the school play last year.', 'تتمنى لو كانت قد جرّبت المشاركة في مسرحية المدرسة العام الماضي.', 'ندم على الماضي: wish + had + التصريف الثالث')
            ])
          ],
          mistakes: [
            M('I wish I have a stronger voice.', 'I wish I had a stronger voice.', 'بعد wish نستخدم الماضي البسيط للتمني في الحاضر.'),
            M('She wishes she can wear the red robe.', 'She wishes she could wear the red robe.', 'بعد wish نستخدم could لا can.'),
            M('I wish I was on the stage now.', 'I wish I were on the stage now.', 'في الأسلوب الرسمي مع wish نستخدم were مع جميع الفاعلين.'),
            M('I wish I had start years ago.', 'I wish I had started years ago.', 'الندم على الماضي: wish + had + التصريف الثالث.')
          ],
          dialogues: [
            DLG('فريدة وجدتها', 'في غرفة الجلوس بعد اختبار الأداء.', [
              ['الجدة', 'Farida, you look happy tonight. How was the audition?', 'فريدة، تبدين سعيدة الليلة. كيف كان اختبار الأداء؟'],
              ['فريدة', 'I wore your red robe, Grandmother. I wished I could wear it in the school play, and I did!', 'ارتديت رداءك الأحمر يا جدتي. تمنيت لو أستطيع ارتداءه في مسرحية المدرسة، وقد فعلت!'],
              ['الجدة', 'And what did you wish when you stood on the stage?', 'وماذا تمنيت عندما وقفت على المسرح؟'],
              ['فريدة', 'At first, I wished I did not feel so nervous, and I wished my voice were louder. But I remembered your words: wishes do not go to auditions.', 'في البداية، تمنيت لو لم أشعر بهذا التوتر، وتمنيت لو كان صوتي أعلى. لكنني تذكرت كلماتك: الأمنيات لا تذهب إلى اختبارات الأداء.'],
              ['الجدة', 'So what happened?', 'وماذا حدث؟'],
              ['فريدة', 'I practised and spoke my lines. The teacher chose me for the main role! I wish I had started years ago, but I am glad I did not wait any longer.', 'تدربت ونطقت عباراتي. اختارني المعلم للدور الرئيسي! أتمنى لو كنت بدأت قبل سنوات، لكنني سعيدة لأنني لم أنتظر أكثر.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: Farida wishes she ____ brave enough to stand on the stage.', ['were', 'is', 'will be', 'has been'], 0, 'wish + ماضٍ بسيط، ومع be نستخدم were.'),
            X.mcq('vocabulary', 'ما معنى «audition»؟', ['اختبار أداء للتمثيل أو الغناء', 'حفلة موسيقية', 'خشبة المسرح', 'قاعة دراسية'], 0, 'audition = اختبار قصير لإظهار الموهبة.'),
            X.fill('grammar', 'أكمل بالفعل (can) بالشكل الصحيح بعد wish:', 'I wish I ____ speak English fluently.', 'could', 'بعد wish نستخدم could لا can.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['I', 'wish', 'I', 'had', 'started', 'years', 'ago.'], 'wish + had + التصريف الثالث للندم على الماضي.'),
            X.translate('ترجم إلى الإنجليزية: «أتمنى لو كان لديّ صوت أقوى.»', 'I wish I had a stronger voice.', 'wish + ماضٍ بسيط للتمني في الحاضر.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Farida wished she were brave and wished she had a strong voice, but she practised every evening and wore the red robe at the audition.', ['تمنت فريدة لو كانت شجاعة وتمنت لو كان صوتها قوياً، لكنها تدربت كل مساء وارتدت الرداء الأحمر في اختبار الأداء', 'فريدة لم تتدرب ولم ترتدِ الرداء الأحمر لأنها كانت خجولة جداً', 'فريدة كانت شجاعة وصوتها قوي منذ البداية لذلك لم تحتج إلى تدريب', 'جدة فريدة هي التي أدت اختبار الأداء وارتدت الرداء الأحمر'], 0, 'wished she were / wished she had = تمنٍ في الحاضر، practised / wore = أحداث ماضية.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'I wish I have a stronger voice.', 'I wish I had a stronger voice.', 'بعد wish نستخدم الماضي البسيط للتمني في الحاضر.'),
            X.writing('اكتب ثلاث جمل عن أشياء تتمناها الآن مستخدماً wish + الماضي البسيط.', 12, ['wish'], 'I wish I could play the piano. I wish I had more free time after school. I wish I lived near the sea, but I am happy with my town.', 'wish + ماضٍ بسيط / could + مصدر.'),
            X.speaking('انطق الجملة موضحاً التمني:', 'I wish I had a strong voice like my friend, and I wish I could wear the red robe on the stage.', 'أبرز had بعد wish الأولى و could بعد wish الثانية.')
          ],
          homework: 'اكتب خمس جمل عن أمنياتك الآن وأشياء تمنيت لو كنت فعلتها في الماضي مستخدماً wish + الماضي البسيط و wish + had. ثم شاهد القصة الثلاثين في B1 عند 67:15:13.'
        })
      ]
    },
    /* ================= b1-t7: الدورة السابعة — القصص 31–35 ================= */
    {
      id: 'b1-t7', slug: 'b1-cycle-7-review-reputation-industry-people-ability-purpose', icon: 'award', color: '#5B21B6',
      ar: 'الدورة السابعة: مراجعة شاملة — السمعة والصناعة والناس والقدرة والغرض', en: 'Cycle 7: Review — Reputation, Industry, People, Ability & Purpose',
      desc: 'القصص 31–35 من الفيديو: شظية من السمعة، 31 مليون زجاجة، عمودان، أربعة طيارين بلا تحكم، دراجات نارية ضد أقمار صناعية — مراجعة للمبني للمجهول مع التام والنواقص، و have something done، والكلام المنقول للجمل، و be able to / manage to، و so that / in order to.',
      lessons: [
        L('شظية من السمعة: المبني للمجهول (التام والنواقص)', 'A Shred of Reputation: Passive (Perfect & Modal)', {
          story: { n: 31, t: 243610, titleEn: 'A Shred of Reputation', titleAr: 'شظية من السمعة', book: 'The Snowball', rule: 'Passive (Perfect & Modal)' },
          objectives: [
            'مراجعة تكوين المبني للمجهول في المضارع التام والماضي التام: has/have been و had been + التصريف الثالث.',
            'مراجعة المبني للمجهول مع الأفعال الناقصة: can / could / must / should / may + be + التصريف الثالث.',
            'تحديد الفاعل الحقيقي بعد by وحذفه عند عدم أهميته.',
            'وصف السمعة والأخطاء والاعتذارات بأسلوب مجهول مناسب.'
          ],
          sections: [
            S('المجهول مع التام والنواقص: مراجعة وتوسيع', [
              'المضارع التام المجهول: has / have been + التصريف الثالث: A payment has already been sent. = لقد أُرسلت دفعة بالفعل. / The mistake has been hidden for two weeks. والماضي التام المجهول: had been + التصريف الثالث: Her name had been trusted by thousands of customers. = كان اسمها موثوقاً من آلاف الزبائن. / A payment had been sent to the wrong account.',
              'مع الأفعال الناقصة: modal + be + التصريف الثالث: A reputation can be lost in five minutes. = يمكن أن تُفقد السمعة في خمس دقائق. / The truth must be told today. / The problem could be hidden. / A full apology should be sent. / The trust may be saved.',
              'الفاعل الحقيقي: إذا كان مهماً نذكره بعد by: The business had been built by Nadia. / The letter was written by the manager. وإذا كان مجهولاً أو غير مهم نحذفه: The money was returned at once. / A full apology was sent by email.',
              'أخطاء شائعة: (خطأ) The mistake had been hide → had been hidden. (خطأ) The truth must been told → must be told. (خطأ) can lost → can be lost. (خطأ) has already been send → has already been sent. وتذكّر: لا يتغير الفعل الناقص مع الفاعل: It must be done / They must be done.'
            ]),
            S('قصة قصيرة: شظية من السمعة', [
              'For twenty years, Nadia had built a small family business. Her name had been trusted by thousands of customers. People said that her word could be trusted. Then, one Friday, a young employee made a mistake. A payment had been sent to the wrong account, and the mistake had been hidden for two weeks. When Nadia found out, she called a meeting. "A reputation is built in twenty years," she said, "and it can be lost in five minutes. The truth must be told today." That afternoon, every customer was called. A full apology was sent by email, and the money was returned at once. Some workers thought the problem could be hidden. "The mistake has already been made," Nadia said, "but the trust can still be saved. A shred of reputation is worth more than a month of profit." The company lost money that month, but it did not lose a single customer. Years later, the business was still strong, and the story of the honest Friday was told to every new employee.',
              'على مدى عشرين عاماً، بنت نادية شركة عائلية صغيرة. كان اسمها موثوقاً من آلاف الزبائن. كان الناس يقولون إن كلمتها يمكن الوثوق بها. ثم في يوم جمعة، ارتكب موظف شاب خطأً. كانت دفعة قد أُرسلت إلى الحساب الخاطئ، وكان الخطأ قد أُخفي لأسبوعين. عندما اكتشفت نادية الأمر، دعت إلى اجتماع. قالت: «تُبنى السمعة في عشرين عاماً، ويمكن أن تُفقد في خمس دقائق. يجب أن تُقال الحقيقة اليوم». في ذلك المساء، تم الاتصال بكل زبون. أُرسل اعتذار كامل بالبريد الإلكتروني، وأُعيد المال فوراً. ظن بعض العمال أن المشكلة يمكن إخفاؤها. قالت نادية: «لقد وقع الخطأ بالفعل، لكن الثقة لا تزال قابلة للإنقاذ. شظية من السمعة تساوي أكثر من شهر من الأرباح». خسرت الشركة مالاً ذلك الشهر، لكنها لم تخسر زبوناً واحداً. بعد سنوات، كانت الشركة ما زالت قوية، وكانت قصة الجمعة الصادقة تُروى لكل موظف جديد.',
              'لاحظ: had been trusted / had been sent / had been hidden (ماضٍ تام مجهول)، can be lost / must be told / could be hidden / can still be saved (ناقص + be + التصريف الثالث)، was called / was sent / was returned / was told (ماضٍ بسيط مجهول)، was built / is built (مضارع وماضٍ بسيط مجهول).'
            ])
          ],
          examples: [
            E('Her name had been trusted by thousands of customers.', 'كان اسمها موثوقاً من آلاف الزبائن.', 'ماضٍ تام مجهول: had been + التصريف الثالث'),
            E('A payment had been sent to the wrong account.', 'كانت دفعة قد أُرسلت إلى الحساب الخاطئ.', 'حدث أسبق في المجهول'),
            E('The mistake had been hidden for two weeks.', 'كان الخطأ قد أُخفي لأسبوعين.', 'had been + التصريف الثالث'),
            E('A reputation can be lost in five minutes.', 'يمكن أن تُفقد السمعة في خمس دقائق.', 'ناقص + be + التصريف الثالث'),
            E('The truth must be told today.', 'يجب أن تُقال الحقيقة اليوم.', 'must be + التصريف الثالث')
          ],
          pron: [
            P('reputation', '/ˌrepjuˈteɪʃn/', 'رِپ-يو-تَيْ-شِن', 'النبر على الثالث'),
            P('shred', '/ʃred/', 'شرِد', 'الحركة /e/ قصيرة'),
            P('profit', '/ˈprɑːfɪt/', 'پرا-فِت', 'النبر على الأول'),
            P('employee', '/ɪmˈplɔɪiː/', 'إم-پلوي-إي', 'النبر على الثاني'),
            P('account', '/əˈkaʊnt/', 'أَ-كاونْت', 'النبر على الثاني'),
            P('apology', '/əˈpɑːlədʒi/', 'أَ-پا-لَ-جي', 'النبر على الثاني')
          ],
          vocab: [
            V('reputation', 'سمعة', 'اسم', '/ˌrepjuˈteɪʃn/', 'A reputation is built in twenty years and can be lost in five minutes.', 'تُبنى السمعة في عشرين عاماً ويمكن أن تُفقد في خمس دقائق.'),
            V('shred', 'شظية / قطعة صغيرة / ذرة', 'اسم', '/ʃred/', 'A shred of reputation is worth more than a month of profit.', 'شظية من السمعة تساوي أكثر من شهر من الأرباح.'),
            V('profit', 'ربح', 'اسم', '/ˈprɑːfɪt/', 'The company lost money that month, but it did not lose its reputation.', 'خسرت الشركة مالاً ذلك الشهر، لكنها لم تخسر سمعتها.'),
            V('employee', 'موظف', 'اسم', '/ɪmˈplɔɪiː/', 'A young employee made a mistake on Friday.', 'ارتكب موظف شاب خطأً يوم الجمعة.'),
            V('account', 'حساب (مصرفي)', 'اسم', '/əˈkaʊnt/', 'A payment had been sent to the wrong account.', 'كانت دفعة قد أُرسلت إلى الحساب الخاطئ.'),
            V('apology', 'اعتذار', 'اسم', '/əˈpɑːlədʒi/', 'A full apology was sent by email.', 'أُرسل اعتذار كامل بالبريد الإلكتروني.'),
            V('trust', 'ثقة / يثق بـ', 'اسم / فعل', '/trʌst/', 'The trust can still be saved if the truth is told.', 'لا تزال الثقة قابلة للإنقاذ إذا قيلت الحقيقة.'),
            V('mistake', 'خطأ', 'اسم', '/mɪˈsteɪk/', 'The mistake had been hidden for two weeks.', 'كان الخطأ قد أُخفي لأسبوعين.')
          ],
          grammar: [
            G('المبني للمجهول (التام والنواقص)', 'Passive (Perfect & Modal)', [
              'التام: has / have been + التصريف الثالث (مضارع تام): A payment has already been sent. / The mistake has been hidden. و had been + التصريف الثالث (ماضٍ تام): Her name had been trusted. / A payment had been sent to the wrong account.',
              'النواقص: can / could / must / should / may / might + be + التصريف الثالث: A reputation can be lost in five minutes. / The truth must be told today. / The problem could be hidden. / A full apology should be sent.',
              'by + الفاعل عند الحاجة: The business had been built by Nadia. / The letter was written by the manager. ولا ننسى be أو التصريف الثالث: (خطأ) must been told → must be told. / (خطأ) had been send → had been sent. / (خطأ) can lost → can be lost.'
            ], [
              E('The letter has already been sent.', 'لقد أُرسلت الرسالة بالفعل.', 'مضارع تام مجهول'),
              E('The road must be repaired before winter.', 'يجب إصلاح الطريق قبل الشتاء.', 'must be + التصريف الثالث')
            ])
          ],
          mistakes: [
            M('The mistake had been hide for two weeks.', 'The mistake had been hidden for two weeks.', 'had been + التصريف الثالث hidden.'),
            M('The truth must been told today.', 'The truth must be told today.', 'بعد must نضع be + التصريف الثالث.'),
            M('A reputation can lost in five minutes.', 'A reputation can be lost in five minutes.', 'الناقص + be + التصريف الثالث.'),
            M('The apology has already been send by email.', 'The apology has already been sent by email.', 'has been + التصريف الثالث sent.')
          ],
          dialogues: [
            DLG('نادية والموظف الشاب', 'في اجتماع الطارئ يوم الجمعة.', [
              ['الموظف', 'Nadia, the payment had been sent to the wrong account, and I am sorry I hid it.', 'نادية، كانت الدفعة قد أُرسلت إلى الحساب الخاطئ، وأنا آسف لأنني أخفيت الأمر.'],
              ['نادية', 'The mistake had been hidden for two weeks. That is worse than the mistake itself.', 'كان الخطأ قد أُخفي لأسبوعين. هذا أسوأ من الخطأ نفسه.'],
              ['الموظف', 'Can the problem still be fixed?', 'هل لا يزال بإمكاننا إصلاح المشكلة؟'],
              ['نادية', 'Yes. The truth must be told today, and a full apology should be sent to every customer.', 'نعم. يجب أن تُقال الحقيقة اليوم، ويجب أن يُرسل اعتذار كامل إلى كل زبون.'],
              ['الموظف', 'But our reputation will be damaged. A month of profit could be lost.', 'لكن سمعتنا ستتضرر. قد نخسر أرباح شهر.'],
              ['نادية', 'I know. But a shred of reputation is worth more than a month of profit. If the truth is told now, the trust can still be saved.', 'أعرف. لكن شظية من السمعة تساوي أكثر من شهر من الأرباح. إذا قيلت الحقيقة الآن، فلا تزال الثقة قابلة للإنقاذ.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: By the time Nadia found out, the mistake ____ for two weeks.', ['had been hidden', 'had hidden', 'has been hidden', 'was hiding'], 0, 'ماضٍ تام مجهول: had been + التصريف الثالث.'),
            X.mcq('vocabulary', 'ما معنى «a shred of reputation»؟', ['شظية صغيرة من السمعة', 'سمعة ضخمة', 'مبلغ كبير من المال', 'وثيقة رسمية'], 0, 'shred = قطعة صغيرة أو ذرة من شيء.'),
            X.fill('grammar', 'أكمل بفعل be المناسب:', 'The truth must ____ told today.', 'be', 'بعد must نضع be + التصريف الثالث.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['A', 'reputation', 'can', 'be', 'lost', 'in', 'five', 'minutes.'], 'ناقص + be + التصريف الثالث.'),
            X.translate('ترجم إلى الإنجليزية: «كانت الأخطاء قد أُخفيت لأسابيع.»', 'The mistakes had been hidden for weeks.', 'ماضٍ تام مجهول: had been + التصريف الثالث.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'By the time Nadia found out, the payment had been sent to the wrong account and the mistake had been hidden for two weeks.', ['بحلول الوقت الذي اكتشفت فيه نادية الأمر، كانت الدفعة قد أُرسلت إلى الحساب الخاطئ وكان الخطأ قد أُخفي لأسبوعين', 'اكتشفت نادية أن الدفعة أُرسلت إلى الحساب الصحيح وأن الخطأ لم يُخفَ أبداً', 'نادية أرسلت الدفعة إلى الحساب الخاطئ ثم أخفت الخطأ لشهرين', 'الموظف اكتشف أن نادية أخفت الحساب الصحيح لأسبوعين'], 0, 'had been sent / had been hidden = ماضٍ تام مجهول.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'The truth must been told today.', 'The truth must be told today.', 'بعد must نضع be + التصريف الثالث.'),
            X.writing('اكتب ثلاث جمل عن أخبار أو إنجازات في مدرستك أو مدينتك مستخدماً المبني للمجهول مع التام والنواقص.', 14, ['been', 'must'], 'A new library has been built in our town this year. The road must be repaired before winter, and the old trees should be protected. Last month, a mistake had been made on the school website, but it was corrected quickly.', 'has been + التصريف الثالث، must be + التصريف الثالث، had been + التصريف الثالث.'),
            X.speaking('انطق الجملة موضحاً المبني للمجهول:', 'The mistake had been hidden for two weeks, but the truth must be told today, and the trust can still be saved.', 'أبرز had been hidden ثم must be told ثم can be saved.')
          ],
          homework: 'اكتب خمس جمل عن السمعة والثقة في العمل أو المدرسة مستخدماً المبني للمجهول مع التام والنواقص. ثم شاهد القصة الحادية والثلاثين في B1 عند 67:40:10.'
        }),

        L('31 مليون زجاجة: have something done', '31 Million Bottles: have something done', {
          story: { n: 32, t: 245097, titleEn: '31 Million Bottles', titleAr: '31 مليون زجاجة', book: 'Built to Last', rule: 'have something done' },
          objectives: [
            'مراجعة تركيب have/get + المفعول + التصريف الثالث للتعبير عن خدمة ينجزها آخرون.',
            'استخدام التركيب في الأزمنة المختلفة: المضارع والماضي والمستقبل والمضارع التام.',
            'التمييز بين have something done و have someone do something.',
            'وصف عمليات الإنتاج والتوصيل والخدمات في شركة أو مشروع.'
          ],
          sections: [
            S('have something done: أُنجز لي العمل', [
              'نستخدم have + المفعول + التصريف الثالث عندما يقوم شخص آخر بخدمة أو عمل لنا، وقد يكون الفاعل غير مهم أو معروفاً: Mr. Rashid had the bottles delivered by three companies. = جعل رشيد الشركات الثلاث توصّل الزجاجات. / He had the tea tested in a private lab. / He had his old machines repaired in one night.',
              'في الأزمنة المختلفة: مضارع بسيط: He has the labels printed in another town. / ماضٍ بسيط: He had extra ice added to every truck. / مضارع تام: He has had the labels printed there for years. / مستقبل: He will have the new trucks delivered next week. / مع النواقص: He must have the work done by experts.',
              'مع get في الأسلوب غير الرسمي: He got his old machines repaired in one night. / I got my hair cut yesterday. ولا يتغير المعنى: have/get + شيء + التصريف الثالث.',
              'الفرق عن have someone do something: have + شخص + مصدر بلا to = يطلب من شخص أن يفعل: He had his team check the taste. / He had three companies deliver the bottles. مقابل have + شيء + التصريف الثالث: He had the bottles delivered. (خطأ) He had the tea test → He had the tea tested. (خطأ) He had his team to check → He had his team check.'
            ]),
            S('قصة قصيرة: 31 مليون زجاجة', [
              'A small drink company in a hot city sold 31 million bottles of cold tea every year. The owner, Mr. Rashid, did not own the trucks or the machines. Every morning, he had the bottles delivered by three companies. He had the tea tested in a private lab, and he had the labels printed in another town. "Why do you not buy your own trucks?" a young manager asked. "Because I have the tea made by experts," Rashid said. "I have my own team check the taste and talk to the customers." One summer, a heat wave hit the city. Rashid had extra ice added to every truck, and he had the delivery routes changed so that the bottles arrived before noon. He also had his old machines repaired in one night. Sales rose instead of falling. A reporter asked, "What is your secret?" Rashid smiled. "I do not do everything myself. I have the right work done by the right people, and I have my own mind free for the big decisions." The next year, the company sold 31 million bottles again.',
              'في مدينة حارة، كانت شركة مشروبات صغيرة تبيع 31 مليون زجاجة شاي مثلج كل عام. لم يكن المالك، السيد رشيد، يملك الشاحنات أو الآلات. كل صباح، كان يجعل ثلاث شركات توصّل الزجاجات. وكان يجعل الشاي يُفحص في مختبر خاص، والملصقات تُطبع في مدينة أخرى. سأله مدير شاب: «لماذا لا تشتري شاحناتك الخاصة؟» قال رشيد: «لأنني أجعل الشاي يُصنع على يد خبراء. وأجعل فريقي يفحص الطعم ويتحدث إلى الزبائن». في أحد الصيف، ضربت موجة حر المدينة. جعل رشيد ثلجاً إضافياً يُضاف إلى كل شاحنة، وجعل مسارات التوصيل تُغيَّر لكي تصل الزجاجات قبل الظهر. كما جعل آلاته القديمة تُصلَح في ليلة واحدة. ارتفعت المبيعات بدلاً من أن تنخفض. سأل مراسل: «ما سرّك؟» ابتسم رشيد: «أنا لا أفعل كل شيء بنفسي. أجعل العمل المناسب يُنجز على يد الأشخاص المناسبين، وأجعل ذهني حراً للقرارات الكبيرة». في العام التالي، باعت الشركة 31 مليون زجاجة مرة أخرى.',
              'لاحظ: had the bottles delivered / had the tea tested / had the labels printed / have the tea made / had extra ice added / had the delivery routes changed / had his old machines repaired / have the right work done / have my own mind free (خدمة ينجزها آخرون: have + مفعول + التصريف الثالث)، had his team check / have my team check (have + شخص + مصدر).'
            ])
          ],
          examples: [
            E('Mr. Rashid had the bottles delivered by three companies.', 'جعل رشيد ثلاث شركات توصّل الزجاجات.', 'had + شيء + التصريف الثالث'),
            E('He had the tea tested in a private lab every morning.', 'كان يجعل الشاي يُفحص في مختبر خاص كل صباح.', 'خدمة ينجزها آخرون'),
            E('He had his old machines repaired in one night.', 'جعل آلاته القديمة تُصلَح في ليلة واحدة.', 'had + شيء + التصريف الثالث'),
            E('He had the delivery routes changed before noon.', 'جعل مسارات التوصيل تُغيَّر قبل الظهر.', 'تغيير ينجزه آخرون'),
            E('He will have the labels printed in another town next week.', 'سيجعل الملصقات تُطبع في مدينة أخرى الأسبوع القادم.', 'will have + شيء + التصريف الثالث')
          ],
          pron: [
            P('bottle', '/ˈbɑːtl/', 'با-تِل', 'النبر على الأول'),
            P('deliver', '/dɪˈlɪvər/', 'دِ-لي-ڤَر', 'النبر على الثاني'),
            P('label', '/ˈleɪbl/', 'لَيْ-بِل', 'النبر على الأول'),
            P('route', '/ruːt/', 'روت', 'الحركة /uː/ طويلة'),
            P('heat wave', '/ˈhiːt weɪv/', 'هيت وَيڤ', 'اسم مركب من كلمتين'),
            P('repair', '/rɪˈper/', 'رِ-پير', 'النبر على الثاني')
          ],
          vocab: [
            V('bottle', 'زجاجة', 'اسم', '/ˈbɑːtl/', 'The company sold 31 million bottles of cold tea every year.', 'كانت الشركة تبيع 31 مليون زجاجة شاي مثلج كل عام.'),
            V('deliver', 'يوصّل', 'فعل', '/dɪˈlɪvər/', 'Three companies delivered the bottles to the shops.', 'كانت ثلاث شركات توصّل الزجاجات إلى المتاجر.'),
            V('label', 'ملصق / بطاقة', 'اسم', '/ˈleɪbl/', 'He had the labels printed in another town.', 'جعل الملصقات تُطبع في مدينة أخرى.'),
            V('lab', 'مختبر', 'اسم', '/læb/', 'He had the tea tested in a private lab.', 'جعل الشاي يُفحص في مختبر خاص.'),
            V('route', 'مسار / خط سير', 'اسم', '/ruːt/', 'He had the delivery routes changed before the heat wave.', 'جعل مسارات التوصيل تُغيَّر قبل موجة الحر.'),
            V('repair', 'يصلح', 'فعل', '/rɪˈper/', 'He had his old machines repaired in one night.', 'جعل آلاته القديمة تُصلَح في ليلة واحدة.'),
            V('machine', 'آلة', 'اسم', '/məˈʃiːn/', 'The owner did not own the trucks or the machines.', 'لم يكن المالك يملك الشاحنات أو الآلات.'),
            V('owner', 'مالك', 'اسم', '/ˈoʊnər/', 'The owner of the small company was Mr. Rashid.', 'كان مالك الشركة الصغيرة السيد رشيد.')
          ],
          grammar: [
            G('have something done', 'have something done', [
              'التكوين: have / get + المفعول + التصريف الثالث = خدمة أو عمل ينجزه شخص آخر: He had the bottles delivered. / He had the tea tested. / He got his old machines repaired.',
              'الأزمنة: He has the labels printed. (مضارع) / He had extra ice added. (ماضٍ) / He has had the work done. (مضارع تام) / He will have the trucks delivered. (مستقبل) / He must have the work done. (ناقص)',
              'الفرق عن have someone do something: have + شخص + مصدر بلا to: He had his team check the taste. / He had three companies deliver the bottles. ولا نخلط: (خطأ) had the tea test → had the tea tested. / (خطأ) had his team to check → had his team check.'
            ], [
              E('I had my computer repaired yesterday.', 'أصلحت حاسوبي بالأمس (عند فني).', 'had + شيء + التصريف الثالث'),
              E('She got her hair cut before the party.', 'قصّت شعرها قبل الحفلة (عند مصففة).', 'get + شيء + التصريف الثالث')
            ])
          ],
          mistakes: [
            M('He had the tea test in a private lab.', 'He had the tea tested in a private lab.', 'have + شيء + التصريف الثالث.'),
            M('He had his team to check the taste.', 'He had his team check the taste.', 'have + شخص + مصدر بلا to.'),
            M('He had the delivery routes change.', 'He had the delivery routes changed.', 'had + شيء + التصريف الثالث.'),
            M('He will has the labels printed next week.', 'He will have the labels printed next week.', 'بعد will نستخدم have لا has.')
          ],
          dialogues: [
            DLG('المراسل والسيد رشيد', 'بعد نجاح الشركة في موجة الحر.', [
              ['المراسل', 'Mr. Rashid, you sold 31 million bottles last year. Do you own all the trucks and machines?', 'سيد رشيد، بعت 31 مليون زجاجة العام الماضي. هل تملك كل الشاحنات والآلات؟'],
              ['رشيد', 'No. I have the bottles delivered by three companies, and I have the tea tested in a private lab.', 'لا. أجعل ثلاث شركات توصّل الزجاجات، وأجعل الشاي يُفحص في مختبر خاص.'],
              ['المراسل', 'And the labels?', 'وماذا عن الملصقات؟'],
              ['رشيد', 'I have them printed in another town. I do not need to do everything myself.', 'أجعلها تُطبع في مدينة أخرى. لست بحاجة إلى فعل كل شيء بنفسي.'],
              ['المراسل', 'What happened during the heat wave?', 'وماذا حدث أثناء موجة الحر؟'],
              ['رشيد', 'I had extra ice added to every truck, and I had the delivery routes changed. We sold more, not less. I have the right work done by the right people.', 'جعلت ثلجاً إضافياً يُضاف إلى كل شاحنة، وجعلت مسارات التوصيل تُغيَّر. بعنا أكثر لا أقل. أجعل العمل المناسب يُنجز على يد الأشخاص المناسبين.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: Mr. Rashid had the tea ____ in a private lab.', ['tested', 'test', 'testing', 'to test'], 0, 'have + شيء + التصريف الثالث.'),
            X.mcq('vocabulary', 'ما معنى «route»؟', ['مسار / طريق', 'مختبر', 'ملصق', 'آلة'], 0, 'route = الطريق الذي تسلكه الشاحنة أو الرحلة.'),
            X.fill('grammar', 'أكمل بالفعل (add) بالشكل الصحيح:', 'He had extra ice ____ to every truck.', 'added', 'had + شيء + التصريف الثالث added.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['He', 'had', 'his', 'old', 'machines', 'repaired', 'in', 'one', 'night.'], 'had + شيء + التصريف الثالث.'),
            X.translate('ترجم إلى الإنجليزية: «سيجعل الملصقات تُطبع في مدينة أخرى الأسبوع القادم.»', 'He will have the labels printed in another town next week.', 'will have + شيء + التصريف الثالث.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'Mr. Rashid does not own the trucks: he has the bottles delivered by three companies and has the tea tested in a private lab.', ['السيد رشيد لا يملك الشاحنات: يجعل ثلاث شركات توصّل الزجاجات ويجعل الشاي يُفحص في مختبر خاص', 'السيد رشيد يملك كل الشاحنات ويصنع الشاي بنفسه في مختبره', 'ثلاث شركات تشتري الزجاجات من السيد رشيد ثم تفحص الشاي', 'السيد رشيد يسلّم الشاي بنفسه إلى المختبر كل صباح'], 0, 'has the bottles delivered / has the tea tested = خدمة ينجزها آخرون.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'He had the tea test in a private lab.', 'He had the tea tested in a private lab.', 'have + شيء + التصريف الثالث.'),
            X.writing('اكتب ثلاث جمل عن خدمات أو إصلاحات أنجزتها لك أو لأسرتك مستخدماً have/get something done.', 14, ['had', 'have'], 'Last year, my father had our kitchen painted white. He also had a new door installed by a local worker. Next month, we will have the old furniture repaired, and I have my bicycle checked before school starts.', 'had / have + شيء + التصريف الثالث.'),
            X.speaking('انطق الجملة موضحاً من أنجز العمل:', 'Mr. Rashid had the bottles delivered by three companies and had the tea tested in a private lab.', 'أبرز had ... delivered و had ... tested ثم by three companies.')
          ],
          homework: 'اكتب خمس جمل عن خدمات أو أعمال ينجزها آخرون لك أو لشركة تعرفها مستخدماً have something done. ثم شاهد القصة الثانية والثلاثين في B1 عند 68:04:57.'
        }),

        L('عمودان: الكلام المنقول (الجمل الخبرية)', 'Two Columns: Reported Speech (Statements)', {
          story: { n: 33, t: 248046, titleEn: 'Two Columns', titleAr: 'عمودان', book: 'How to Win Friends and Influence People', rule: 'Reported Speech: Statements' },
          objectives: [
            'مراجعة نقل الجمل الخبرية باستخدام said / told + that.',
            'تطبيق تراجع الزمن: المضارع → الماضي، الماضي والمضارع التام → الماضي التام، will → would.',
            'تغيير الضمائر وظروف الزمان والمكان عند نقل الكلام.',
            'التمييز بين said و told وتجنب الأخطاء الشائعة في النقل.'
          ],
          sections: [
            S('الكلام المنقول: ما قالوه وما حدث فعلاً', [
              'لنقل كلام شخص آخر نستخدم said أو told. مع said لا نذكر الشخص مباشرة بعد الفعل (بل نقول said to someone أو نحذفه): The company said that it had moved its factory. = قالت الشركة إنها نقلت مصنعها. أما told فتأخذ الشخص مباشرة: Hana told him that the ground was still empty. = أخبرته هناء أن الأرض ما زالت فارغة.',
              'تراجع الزمن: المضارع البسيط → الماضي البسيط: "We are happy" → He said that they were happy. / المضارع التام والماضي البسيط → الماضي التام: "We have moved" → It said that it had moved. / will → would: "We will hire" → It said that it would hire. / can → could: "We can help" → They said they could help.',
              'تغيير الضمائر وظروف الزمان والمكان: I → he / she، we → they، our → their، my → his / her، today → that day، tomorrow → the next day، yesterday → the day before، here → there، this → that: "I am happy about the new jobs" → He said he was happy about the new jobs.',
              'أخطاء يجب تجنبها: (خطأ) She said me that... → She told me that... / She said to me that... (خطأ) It said that it has moved → had moved. (خطأ) He told to Hana that... → He told Hana that... وتبقى الجملة خبرية دائماً: (خطأ) He asked what did she see → He said what she had seen.'
            ]),
            S('قصة قصيرة: عمودان', [
              'One Monday morning, the editor of a small newspaper, Mr. Adel, called his team into the meeting room. He held an old notebook with two columns on every page. "What are the columns for?" asked a young reporter named Hana. "The left column is for what people said," Adel answered. "The right column is for what really happened." The team laughed. That week, a big story broke. A company said that it had moved its factory to the city and that it would hire five hundred workers. The mayor said that he was happy and that the roads would be repaired soon. Hana visited the factory site. She called Adel and told him that the factory had not moved yet and that the ground was still empty. At the next meeting, Adel opened his notebook. "The company said it had moved," he said. "But we checked, and nothing had been built." He wrote on the left: Company says it has moved. On the right he wrote: Site is still empty. Then he told Hana that she had done the most important work of the week. The newspaper printed both columns. Readers loved it, and the company called the next day to explain. "People say many things," Adel told his team. "Our job is to report what they said — and then to check it."',
              'في صباح يوم اثنين، دعا رئيس تحرير صحيفة صغيرة، السيد عادل، فريقه إلى قاعة الاجتماعات. كان يحمل دفتراً قديماً فيه عمودان في كل صفحة. سألت مراسلة شابة اسمها هناء: «فيمَ العمودان؟» أجاب عادل: «العمود الأيسر لما قاله الناس. والعمود الأيمن لما حدث فعلاً». ضحك الفريق. في ذلك الأسبوع، ظهر خبر كبير. قالت شركة إنها نقلت مصنعها إلى المدينة وإنها ستوظّف خمسمائة عامل. وقال العمدة إنه سعيد وإن الطرق ستُصلَح قريباً. زارت هناء موقع المصنع. اتصلت بعادل وأخبرته أن المصنع لم ينتقل بعد وأن الأرض ما زالت فارغة. في الاجتماع التالي، فتح عادل دفتره. قال: «قالت الشركة إنها نقلت المصنع. لكننا تحققنا، ولم يكن قد بُني شيء». كتب في العمود الأيسر: الشركة تقول إنها انتقلت. وفي الأيمن كتب: الموقع ما زال فارغاً. ثم أخبر هناء أنها أنجزت أهم عمل في الأسبوع. طبعت الصحيفة العمودين. أحبّ القراء ذلك، واتصلت الشركة في اليوم التالي لتوضح. قال عادل لفريقه: «يقول الناس أشياء كثيرة. مهمتنا أن ننقل ما قالوه — ثم أن نتحقق منه».',
              'لاحظ: said that it had moved / said that it would hire (تراجع الزمن)، said that he was happy / that the roads would be repaired، told him that the factory had not moved / that the ground was still empty (told + شخص + that)، told Hana that she had done، told his team (تغيير الضمير).'
            ])
          ],
          examples: [
            E('The company said that it had moved its factory to the city.', 'قالت الشركة إنها نقلت مصنعها إلى المدينة.', 'مضارع تام → ماضٍ تام + تغيير الضمير'),
            E('The mayor said that the roads would be repaired soon.', 'قال العمدة إن الطرق ستُصلَح قريباً.', 'will → would'),
            E('Hana told him that the ground was still empty.', 'أخبرته هناء أن الأرض ما زالت فارغة.', 'told + شخص + that'),
            E('He said he was happy about the new jobs.', 'قال إنه سعيد بالوظائف الجديدة.', 'مضارع → ماضٍ + تغيير الضمير'),
            E('Adel told Hana that she had done the most important work of the week.', 'أخبر عادل هناء أنها أنجزت أهم عمل في الأسبوع.', 'told + شخص + had + التصريف الثالث')
          ],
          pron: [
            P('editor', '/ˈedɪtər/', 'إ-دِ-تَر', 'النبر على الأول'),
            P('column', '/ˈkɑːləm/', 'كا-لَم', 'حرف n الأخير خفيف'),
            P('reporter', '/rɪˈpɔːrtər/', 'رِ-پور-تَر', 'النبر على الثاني'),
            P('factory', '/ˈfæktri/', 'فاك-تري', 'النبر على الأول'),
            P('site', '/saɪt/', 'سايت', 'الحركة /aɪ/'),
            P('ground', '/ɡraʊnd/', 'گراونْد', 'الحركة /aʊ/')
          ],
          vocab: [
            V('editor', 'محرر / رئيس تحرير', 'اسم', '/ˈedɪtər/', 'The editor of a small newspaper called his team into the meeting room.', 'دعا رئيس تحرير صحيفة صغيرة فريقه إلى قاعة الاجتماعات.'),
            V('column', 'عمود / ركن في صحيفة', 'اسم', '/ˈkɑːləm/', 'He held an old notebook with two columns on every page.', 'كان يحمل دفتراً قديماً فيه عمودان في كل صفحة.'),
            V('reporter', 'مراسل / صحفي', 'اسم', '/rɪˈpɔːrtər/', 'A young reporter named Hana visited the factory site.', 'زارت مراسلة شابة اسمها هناء موقع المصنع.'),
            V('factory', 'مصنع', 'اسم', '/ˈfæktri/', 'The company said that it had moved its factory to the city.', 'قالت الشركة إنها نقلت مصنعها إلى المدينة.'),
            V('site', 'موقع', 'اسم', '/saɪt/', 'Hana visited the factory site and found the ground empty.', 'زارت هناء موقع المصنع فوجدت الأرض فارغة.'),
            V('ground', 'أرض', 'اسم', '/ɡraʊnd/', 'She told him that the ground was still empty.', 'أخبرته أن الأرض ما زالت فارغة.'),
            V('hire', 'يوظّف', 'فعل', '/ˈhaɪər/', 'The company said that it would hire five hundred workers.', 'قالت الشركة إنها ستوظّف خمسمائة عامل.'),
            V('check', 'يتحقق من / يفحص', 'فعل', '/tʃek/', 'Our job is to report what people said and then to check it.', 'مهمتنا أن ننقل ما قاله الناس ثم أن نتحقق منه.')
          ],
          grammar: [
            G('الكلام المنقول (الجمل الخبرية)', 'Reported Speech: Statements', [
              'said / told: said that + جملة: The company said that it had moved. / told + شخص + that: Hana told him that the ground was still empty. ولا نقول: (خطأ) She said me → She told me / She said to me.',
              'تراجع الزمن: مضارع → ماضٍ (is → was / are → were)، مضارع تام أو ماضٍ → ماضٍ تام (has moved → had moved)، will → would، can → could: The mayor said that the roads would be repaired. / He said he was happy.',
              'تغيير الضمائر والزمان والمكان: I → he/she، we → they، our → their، tomorrow → the next day، here → there. وتبقى الجملة خبرية: (خطأ) He told to Hana that... → He told Hana that she had done...'
            ], [
              E('"We have finished the report," she said. → She said that they had finished the report.', 'قالت إنهم أنهوا التقرير.', 'مضارع تام → ماضٍ تام + تغيير الضمير'),
              E('"I will call you tomorrow," he told me. → He told me that he would call me the next day.', 'أخبرني أنه سيتصل بي في اليوم التالي.', 'will → would + tomorrow → the next day')
            ])
          ],
          mistakes: [
            M('The company said that it has moved its factory.', 'The company said that it had moved its factory.', 'المضارع التام يتراجع إلى الماضي التام.'),
            M('Hana said him that the ground was still empty.', 'Hana told him that the ground was still empty.', 'مع الشخص نستخدم told لا said.'),
            M('The mayor said that the roads will be repaired.', 'The mayor said that the roads would be repaired.', 'will تتراجع إلى would.'),
            M('Adel told to Hana that she had done a great job.', 'Adel told Hana that she had done a great job.', 'told تأخذ الشخص مباشرة بلا to.')
          ],
          dialogues: [
            DLG('عادل وهناء', 'في اجتماع التحرير بعد زيارة موقع المصنع.', [
              ['عادل', 'Hana, what did the company say about the new factory?', 'هناء، ماذا قالت الشركة عن المصنع الجديد؟'],
              ['هناء', 'It said that it had moved its factory to the city and that it would hire five hundred workers.', 'قالت إنها نقلت مصنعها إلى المدينة وإنها ستوظّف خمسمائة عامل.'],
              ['عادل', 'And what did you find at the site?', 'وماذا وجدتِ في الموقع؟'],
              ['هناء', 'I found that the ground was still empty. I told you that the factory had not moved yet.', 'وجدت أن الأرض ما زالت فارغة. أخبرتك أن المصنع لم ينتقل بعد.'],
              ['عادل', 'The mayor said that he was happy about the new jobs, but we cannot print his words as facts.', 'قال العمدة إنه سعيد بالوظائف الجديدة، لكننا لا نستطيع طباعة كلماته كحقائق.'],
              ['هناء', 'So what will we write?', 'فماذا سنكتب؟'],
              ['عادل', 'We will write two columns: what they said and what we saw. You have done the most important work of the week.', 'سنكتب عمودين: ما قالوه وما رأيناه. لقد أنجزتِ أهم عمل في الأسبوع.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: The company said that it ____ its factory to the city.', ['had moved', 'has moved', 'moves', 'will move'], 0, 'المضارع التام يتراجع إلى الماضي التام في الكلام المنقول.'),
            X.mcq('vocabulary', 'ما معنى «column» في القصة؟', ['عمود / ركن في صحيفة', 'آلة طباعة', 'مبنى المصنع', 'سيارة نقل'], 0, 'column = عمود في الصفحة أو مقال دوري.'),
            X.fill('grammar', 'أكمل بتراجع الفعل (will) في الكلام المنقول:', 'The mayor said that the roads ____ be repaired soon.', 'would', 'will تتراجع إلى would.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['Hana', 'told', 'him', 'that', 'the', 'ground', 'was', 'still', 'empty.'], 'told + شخص + that + جملة.'),
            X.translate('ترجم إلى الإنجليزية (كلام منقول): «قالت الشركة إنها ستوظّف خمسة آلاف عامل.»', 'The company said that it would hire five thousand workers.', 'will → would + it بدل we.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'The company said that it had moved its factory, but Hana told the editor that the ground was still empty.', ['قالت الشركة إنها نقلت مصنعها، لكن هناء أخبرت المحرر أن الأرض ما زالت فارغة', 'قالت الشركة إن المصنع ما زال فارغاً، وأخبرت هناء المحرر أن الأرض انتقلت', 'أخبر المحرر هناء أن الشركة نقلت المصنع إلى المدينة', 'قالت هناء إن الشركة ستوظّف خمسة آلاف عامل في موقع فارغ'], 0, 'said that it had moved / told ... that the ground was still empty.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'Hana said him that the ground was still empty.', 'Hana told him that the ground was still empty.', 'مع الشخص نستخدم told لا said.'),
            X.writing('اكتب ثلاث جمل تنقل فيها ما قاله لك أشخاص (صديق، أخ، معلم) مستخدماً said و told.', 14, ['said', 'told'], 'My friend said that he had finished the project, and he told me that he would send it to the teacher. My sister said that she was tired, so I told her that I would help her with the dishes.', 'تراجع الزمن + said / told.'),
            X.speaking('انطق الجملة موضحاً النقل:', 'The company said that it had moved its factory, and the mayor said that the roads would be repaired soon.', 'أبرز had moved و would be repaired بعد said that.')
          ],
          homework: 'اكتب خمس جمل تنقل فيها كلاماً قاله أشخاص في المدرسة أو العمل مستخدماً said و told. ثم شاهد القصة الثالثة والثلاثين في B1 عند 68:54:06.'
        }),

        L('أربعة طيارين بلا تحكم: be able to / manage to', 'Four Pilots, No Controls: be able to / manage to', {
          story: { n: 34, t: 249600, titleEn: 'Four Pilots, No Controls', titleAr: 'أربعة طيارين بلا تحكم', book: 'The Culture Code', rule: 'be able to / manage to' },
          objectives: [
            'مراجعة be able to + مصدر للتعبير عن القدرة في مختلف الأزمنة.',
            'مراجعة manage to + مصدر للنجاح في فعل صعب بعد جهد.',
            'التمييز بين could للقدرة العامة و was/were able to و managed to للنجاح في موقف محدد.',
            'وصف العمل الجماعي وحل المشكلات بصيغ قدرة دقيقة.'
          ],
          sections: [
            S('be able to أم manage to؟', [
              'be able to + مصدر تعبّر عن القدرة في كل الأزمنة، وتُستخدم حيث لا يناسب can: You will be able to fly the plane together. = ستتمكنون من قيادة الطائرة معاً. / They were not able to see the screen. / Amal was able to explain the height. / She has not been able to sleep.',
              'manage to + مصدر تعبّر عن النجاح في فعل صعب بعد جهد أو ظروف صعبة: You must manage to land it using only your words. = عليكم أن تتمكنوا من إنزالها بالكلمات فقط. / At first, the team could not manage to agree. / Another pilot managed to read the direction. / After thirty minutes, they managed to land the plane safely.',
              'الفرق في الماضي: could تعبّر عن قدرة عامة (could not touch a single button). أما النجاح في موقف محدد فيأتي معه was/were able to أو managed to: After thirty minutes, they managed to land the plane. / She was able to explain the height.',
              'قاعدة ذهبية: بعد be able to وبعد manage نضع مصدراً: (خطأ) will not be able flying → will not be able to fly. (خطأ) managed landing → managed to land. (خطأ) could manage to land? الصيغة الصحيحة في النتيجة: managed to land / were able to land. ولا نجمع will مع can: (خطأ) will can fly → will be able to fly.'
            ]),
            S('قصة قصيرة: أربعة طيارين بلا تحكم', [
              'Four young pilots were chosen for a hard test at a flight school. They were placed in a small simulator with no controls in front of them — only a screen and a radio. "You will be able to fly the plane together," the instructor said, "but you cannot touch a single button. You must manage to land it using only your words." At first, the team could not manage to agree. One pilot gave an order; another pilot refused to listen. The plane was falling in the simulation. Then the youngest pilot, a woman named Amal, spoke quietly. "We are not able to see the screen from the same side. Let us each describe one part." She was able to explain the height. Another pilot managed to read the direction. A third pilot found the right airport on the map, and the fourth managed to give clear instructions. After thirty minutes, they managed to land the plane safely. "You had no controls," the instructor said, "but you had each other. A team is able to do great things when every voice can be heard." The four pilots later became instructors, and they told every new class the same words: "You will not always be able to control the storm. But you can always manage to work together."',
              'اختير أربعة طيارين شباب لاختبار صعب في مدرسة طيران. وُضعوا في جهاز محاكاة صغير ليس أمامهم أي أدوات تحكم — فقط شاشة وجهاز لاسلكي. قال المدرّب: «ستتمكنون من قيادة الطائرة معاً، لكن لا تستطيعون لمس زر واحد. عليكم أن تتمكنوا من إنزالها باستخدام كلماتكم فقط». في البداية، لم يتمكن الفريق من الاتفاق. أعطى طيار أمراً؛ ورفض طيار آخر الاستماع. كانت الطائرة تهبط في المحاكاة. ثم تحدثت أصغر طياري الفريق، امرأة اسمها أمل، بهدوء. قالت: «لا نستطيع رؤية الشاشة من الجهة نفسها. لُيصف كل واحد منا جزءاً». تمكنت من شرح الارتفاع. وتمكن طيار آخر من قراءة الاتجاه. ووجد طيار ثالث المطار الصحيح على الخريطة، وتمكن الرابع من إعطاء تعليمات واضحة. بعد ثلاثين دقيقة، تمكنوا من إنزال الطائرة بسلام. قال المدرّب: «لم تكن لديكم أدوات تحكم، لكن كان لديكم بعضكم البعض. الفريق قادر على إنجاز أشياء عظيمة عندما يُسمع كل صوت». أصبح الطيارون الأربعة لاحقاً مدرّبين، وقالوا لكل صف جديد الكلمات نفسها: «لن تكونوا دائماً قادرين على التحكم في العاصفة. لكنكم تستطيعون دائماً أن تتمكنوا من العمل معاً».',
              'لاحظ: will be able to fly / are not able to see / was able to explain / is able to do / will not always be able to control (be able to + مصدر في أزمنة مختلفة)، could not manage to agree / must manage to land / managed to read / managed to give / managed to land / can always manage to work (manage to + مصدر للنجاح بعد جهد).'
            ])
          ],
          examples: [
            E('You will be able to fly the plane together.', 'ستتمكنون من قيادة الطائرة معاً.', 'will be able to + مصدر'),
            E('They were not able to see the screen from the same side.', 'لم يكونوا قادرين على رؤية الشاشة من الجهة نفسها.', 'were not able to + مصدر'),
            E('Amal was able to explain the height.', 'تمكنت أمل من شرح الارتفاع.', 'was able to للنجاح في موقف محدد'),
            E('Another pilot managed to read the direction.', 'تمكن طيار آخر من قراءة الاتجاه.', 'manage to + مصدر'),
            E('After thirty minutes, they managed to land the plane safely.', 'بعد ثلاثين دقيقة، تمكنوا من إنزال الطائرة بسلام.', 'نجاح بعد جهد')
          ],
          pron: [
            P('pilot', '/ˈpaɪlət/', 'پاي-لَت', 'النبر على الأول'),
            P('simulator', '/ˈsɪmjəleɪtər/', 'سِم-يَ-لَيْ-تَر', 'النبر على الأول'),
            P('control', '/kənˈtroʊl/', 'كَن-ترول', 'النبر على الثاني'),
            P('instructor', '/ɪnˈstrʌktər/', 'إن-ستراك-تَر', 'النبر على الثاني'),
            P('safely', '/ˈseɪfli/', 'سَيْف-لي', 'النبر على الأول'),
            P('storm', '/stɔːrm/', 'ستورم', 'النهاية /ɔːrm/')
          ],
          vocab: [
            V('pilot', 'طيار', 'اسم', '/ˈpaɪlət/', 'Four young pilots were chosen for a hard test.', 'اختير أربعة طيارين شباب لاختبار صعب.'),
            V('simulator', 'جهاز محاكاة', 'اسم', '/ˈsɪmjəleɪtər/', 'They were placed in a small simulator with no controls.', 'وُضعوا في جهاز محاكاة صغير بلا أدوات تحكم.'),
            V('control', 'تحكم / يتحكم', 'اسم / فعل', '/kənˈtroʊl/', 'You cannot touch a single control in front of you.', 'لا تستطيعون لمس أي أداة تحكم أمامكم.'),
            V('instructor', 'مدرّب', 'اسم', '/ɪnˈstrʌktər/', 'The instructor said they would be able to fly the plane together.', 'قال المدرّب إنهم سيتمكنون من قيادة الطائرة معاً.'),
            V('screen', 'شاشة', 'اسم', '/skriːn/', 'They could see only a screen and a radio.', 'لم يكن بإمكانهم رؤية سوى شاشة وجهاز لاسلكي.'),
            V('agree', 'يتفق', 'فعل', '/əˈɡriː/', 'At first, the team could not manage to agree.', 'في البداية، لم يتمكن الفريق من الاتفاق.'),
            V('land', 'تهبط / يهبط / يُنزل', 'فعل', '/lænd/', 'After thirty minutes, they managed to land the plane safely.', 'بعد ثلاثين دقيقة، تمكنوا من إنزال الطائرة بسلام.'),
            V('safely', 'بأمان / بسلام', 'ظرف', '/ˈseɪfli/', 'The plane landed safely with no controls.', 'هبطت الطائرة بسلام دون أدوات تحكم.')
          ],
          grammar: [
            G('be able to / manage to', 'be able to / manage to', [
              'be able to + مصدر = القدرة في جميع الأزمنة: will be able to fly / are not able to see / was able to explain / has not been able to sleep. وتُستخدم بدلاً من can مع will و have.',
              'manage to + مصدر = يتمكن من / ينجح في فعل صعب بعد جهد: could not manage to agree / managed to read the direction / managed to land the plane safely / can always manage to work together.',
              'في الماضي: could للقدرة العامة (could not touch a single button)، و was/were able to أو managed to للنجاح في موقف محدد (After thirty minutes, they managed to land). وبعد be able to و manage يأتي مصدر: (خطأ) will be able flying → will be able to fly. / (خطأ) managed landing → managed to land.'
            ], [
              E('I am able to swim, but I cannot dive.', 'أستطيع السباحة، لكنني لا أستطيع الغوص.', 'be able to = can في المضارع'),
              E('We managed to finish the project before Friday.', 'تمكّنا من إنهاء المشروع قبل الجمعة.', 'نجاح بعد جهد')
            ])
          ],
          mistakes: [
            M('We will not be able to flying the plane.', 'We will not be able to fly the plane.', 'be able to + مصدر.'),
            M('She managed landing the plane.', 'She managed to land the plane.', 'manage + to + مصدر.'),
            M('After thirty minutes, they could land the plane safely.', 'After thirty minutes, they managed to land the plane safely.', 'النجاح في موقف محدد: managed to / were able to.'),
            M('The team was not able to agreeing on a plan.', 'The team was not able to agree on a plan.', 'be able to + مصدر.')
          ],
          dialogues: [
            DLG('المدرّب وأمل', 'بعد انتهاء اختبار المحاكاة.', [
              ['المدرّب', 'Amal, why did the team fail at first?', 'أمل، لماذا فشل الفريق في البداية؟'],
              ['أمل', 'We were not able to see the same screen from one side, and nobody managed to agree on who should speak first.', 'لم نكن قادرين على رؤية الشاشة نفسها من جهة واحدة، ولم يتمكن أحد من الاتفاق على من يتحدث أولاً.'],
              ['المدرّب', 'So what did you do?', 'فماذا فعلتِ؟'],
              ['أمل', 'I was able to explain the height, and then each pilot managed to describe one part of the problem.', 'تمكنت من شرح الارتفاع، ثم تمكن كل طيار من وصف جزء من المشكلة.'],
              ['المدرّب', 'And the landing?', 'وماذا عن الهبوط؟'],
              ['أمل', 'After thirty minutes, we managed to land the plane safely. We had no controls, but we had each other.', 'بعد ثلاثين دقيقة، تمكنا من إنزال الطائرة بسلام. لم تكن لدينا أدوات تحكم، لكن كان لدينا بعضنا البعض.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: After thirty minutes, the team ____ land the plane safely.', ['managed to', 'managed', 'could to', 'was able'], 0, 'النجاح بعد جهد: manage to + مصدر.'),
            X.mcq('vocabulary', 'ما معنى «simulator»؟', ['جهاز محاكاة', 'طائرة حقيقية', 'شاشة تلفاز', 'قاعة اجتماعات'], 0, 'simulator = جهاز يحاكي ظروف الطيران أو التدريب.'),
            X.fill('grammar', 'أكمل بالحرف المناسب بعد be able:', 'We will not be able ____ fly the plane.', 'to', 'be able to + مصدر.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['Another', 'pilot', 'managed', 'to', 'read', 'the', 'direction.'], 'manage to + مصدر.'),
            X.translate('ترجم إلى الإنجليزية: «تمكنت أمل من شرح الارتفاع.»', 'Amal managed to explain the height.', 'manage to + مصدر.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'At first the team could not manage to agree, but Amal was able to explain the height, and they finally managed to land the plane safely.', ['في البداية لم يتمكن الفريق من الاتفاق، لكن أمل تمكنت من شرح الارتفاع، وأخيراً تمكنوا من إنزال الطائرة بسلام', 'تمكن الفريق من الاتفاق فوراً وطاروا الطائرة الحقيقية بأمان', 'أمل لم تستطع شرح الارتفاع ففشل الفريق في الاختبار', 'المدرب هو من تمكن من إنزال الطائرة بدلاً من الطيارين'], 0, 'could not manage to agree / was able to explain / managed to land.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'She managed landing the plane.', 'She managed to land the plane.', 'manage + to + مصدر.'),
            X.writing('اكتب ثلاث جمل عن قدراتك وإنجازاتك في الدراسة أو الرياضة مستخدماً be able to و manage to.', 14, ['able', 'managed'], 'Last year, I was not able to speak English in front of my class. I practised every day, and finally I managed to give a short presentation. Next year, I will be able to help other students in my school.', 'be able to للقدرة، manage to للنجاح بعد جهد.'),
            X.speaking('انطق الجملة موضحاً القدرة والنجاح:', 'We were not able to see the same screen, but after thirty minutes we managed to land the plane safely.', 'أبرز were not able to ثم managed to.')
          ],
          homework: 'اكتب خمس جمل عن تحديات ومهارات في حياتك مستخدماً be able to و manage to. ثم شاهد القصة الرابعة والثلاثين في B1 عند 69:20:00.'
        }),

        L('دراجات نارية ضد أقمار صناعية: so that / in order to', 'Motorbikes Against Satellites: so that / in order to', {
          story: { n: 35, t: 251255, titleEn: 'Motorbikes Against Satellites', titleAr: 'دراجات نارية ضد أقمار صناعية', book: 'Blink', rule: 'so that / in order to' },
          objectives: [
            'مراجعة in order to / to + مصدر للتعبير عن الغرض عندما يكون الفاعل واحداً.',
            'مراجعة so that + جملة كاملة (فاعل + can / could / will / would) للتعبير عن الغرض.',
            'استخدام النفي: in order not to + مصدر و so that ... would not.',
            'سرد قصة عن الابتكار والمنافسة باستخدام أدوات الغرض.'
          ],
          sections: [
            S('so that / in order to: لماذا نفعل ذلك؟', [
              'in order to + مصدر (أو to وحدها) تعبّر عن الغرض عندما يكون الفاعل واحداً في الجملتين: They studied the map in order to find the shortest paths. = درسوا الخريطة لكي يجدوا أقصر الطرق. / In order to win, you need data. / To save time, they learned every small street.',
              'so that + جملة كاملة (فاعل + can / could / will / would): It bought ten big trucks so that it could carry more boxes. = اشترت عشر شاحنات كبيرة لكي تستطيع حمل صناديق أكثر. / They left early so that they could avoid the morning traffic. / He chose a narrow street so that he could pass the crowd.',
              'النفي: in order not to + مصدر (أو so as not to): They left early in order not to get stuck in traffic. / He wrote down every street so that he would not forget it. ويُستخدم so that ... not أيضاً: She spoke slowly so that the children would not misunderstand.',
              'قاعدة ذهبية: in order to + مصدر مباشرة (بلا فاعل جديد)، و so that + فاعل + فعل ناقص. (خطأ) They studied the map so that find the paths → in order to find the paths. (خطأ) They studied the map in order to they could find → so that they could find. (خطأ) in order to not get stuck → in order not to get stuck.'
            ]),
            S('قصة قصيرة: دراجات نارية ضد أقمار صناعية', [
              'In a crowded city, a new delivery company used satellites and computers to plan every route. The company wanted to prove that technology was faster than people. It bought ten big trucks so that it could carry more boxes at once. But in the narrow streets of the old city, the trucks moved slowly. A small team of five riders used motorbikes instead. They studied the map in order to find the shortest paths. They left early in order not to get stuck in traffic. They also learned which streets were too small for cars, so that they could save five minutes on every trip. The company manager laughed at first. "Motorbikes against satellites?" he said. "In order to win, you need data." But the riders had data too: they had learned from every trip. On the day of the test, a package had to reach the hospital before noon. The satellite system chose a route that was blocked by a wedding, so the truck waited for twenty minutes. The motorbike rider chose a narrow street so that he could pass the crowd, and arrived in twelve minutes. In the end, the small team won every race. The manager did not close the technology department; instead, he asked the riders to teach the company what they knew. "Satellites can show the map," said the leader of the riders, "but people on the ground can see the city."',
              'في مدينة مزدحمة، استخدمت شركة توصيل جديدة أقماراً صناعية وحواسيب لتخطيط كل مسار. أرادت الشركة أن تثبت أن التقنية أسرع من البشر. اشترت عشر شاحنات كبيرة لكي تستطيع حمل صناديق أكثر في المرة الواحدة. لكن في الأزقة الضيقة بالمدينة القديمة، كانت الشاحنات تتحرك ببطء. استخدم فريق صغير من خمسة راكبين الدراجات النارية بدلاً منها. درسوا الخريطة لكي يجدوا أقصر الطرق. غادروا مبكراً لكي لا يتعطلوا في الزحام. كما تعلموا أي الأزقة أضيق من أن تسلكها السيارات، لكي يوفروا خمس دقائق في كل رحلة. ضحك مدير الشركة في البداية. قال: «دراجات نارية ضد أقمار صناعية؟ لكي تفوز، تحتاج إلى بيانات». لكن الراكبين كانت لديهم بيانات أيضاً: لقد تعلموا من كل رحلة. في يوم الاختبار، كان على طرد أن يصل إلى المستشفى قبل الظهر. اختار نظام الأقمار مساراً سدّه حفل زفاف، فانتظرت الشاحنة عشرين دقيقة. اختار راكب الدراجة زقاقاً ضيقاً لكي يعبر الحشد، فوصل في اثنتي عشرة دقيقة. في النهاية، فاز الفريق الصغير في كل السباقات. لم يغلق المدير قسم التقنية؛ بل طلب من الراكبين أن يعلّموا الشركة ما يعرفونه. قال قائد الراكبين: «تستطيع الأقمار الصناعية أن تُظهر الخريطة، لكن الناس على الأرض يستطيعون رؤية المدينة».',
              'لاحظ: used satellites to plan (to + مصدر للغرض)، so that it could carry (so that + جملة)، in order to find، in order not to get stuck، so that they could save، In order to win، so that he could pass (كلها أدوات غرض صحيحة).'
            ])
          ],
          examples: [
            E('They studied the map in order to find the shortest paths.', 'درسوا الخريطة لكي يجدوا أقصر الطرق.', 'in order to + مصدر'),
            E('It bought ten big trucks so that it could carry more boxes.', 'اشترت عشر شاحنات كبيرة لكي تستطيع حمل صناديق أكثر.', 'so that + فاعل + could'),
            E('They left early in order not to get stuck in traffic.', 'غادروا مبكراً لكي لا يتعطلوا في الزحام.', 'in order not to + مصدر'),
            E('The rider chose a narrow street so that he could pass the crowd.', 'اختار الراكب زقاقاً ضيقاً لكي يعبر الحشد.', 'so that + could + مصدر'),
            E('In order to win, you need data.', 'لكي تفوز، تحتاج إلى بيانات.', 'in order to في بداية الجملة')
          ],
          pron: [
            P('satellite', '/ˈsætəlaɪt/', 'سا-تَ-لايت', 'النبر على الأول'),
            P('motorbike', '/ˈmoʊtərbaɪk/', 'مو-تَر-بايك', 'النبر على الأول'),
            P('route', '/ruːt/', 'روت', 'الحركة /uː/ طويلة'),
            P('traffic', '/ˈtræfɪk/', 'ترا-فِك', 'النبر على الأول'),
            P('crowd', '/kraʊd/', 'كراونْد', 'الحركة /aʊ/'),
            P('package', '/ˈpækɪdʒ/', 'پا-كِج', 'النبر على الأول')
          ],
          vocab: [
            V('satellite', 'قمر صناعي', 'اسم', '/ˈsætəlaɪt/', 'The company used satellites and computers to plan every route.', 'استخدمت الشركة أقماراً صناعية وحواسيب لتخطيط كل مسار.'),
            V('motorbike', 'دراجة نارية', 'اسم', '/ˈmoʊtərbaɪk/', 'A small team of five riders used motorbikes instead.', 'استخدم فريق صغير من خمسة راكبين الدراجات النارية بدلاً منها.'),
            V('route', 'مسار / طريق', 'اسم', '/ruːt/', 'The satellite system chose a route blocked by a wedding.', 'اختار نظام الأقمار مساراً سدّه حفل زفاف.'),
            V('traffic', 'حركة المرور / ازدحام', 'اسم', '/ˈtræfɪk/', 'They left early in order not to get stuck in traffic.', 'غادروا مبكراً لكي لا يتعطلوا في الزحام.'),
            V('crowd', 'حشد / زحام', 'اسم', '/kraʊd/', 'The rider chose a narrow street so that he could pass the crowd.', 'اختار الراكب زقاقاً ضيقاً لكي يعبر الحشد.'),
            V('package', 'طرد / شحنة', 'اسم', '/ˈpækɪdʒ/', 'A package had to reach the hospital before noon.', 'كان على طرد أن يصل إلى المستشفى قبل الظهر.'),
            V('delivery', 'توصيل', 'اسم', '/dɪˈlɪvəri/', 'The new delivery company wanted to prove that technology was faster.', 'أرادت شركة التوصيل الجديدة أن تثبت أن التقنية أسرع.'),
            V('technology', 'تقنية / تكنولوجيا', 'اسم', '/tekˈnɑːlədʒi/', 'The manager did not close the technology department.', 'لم يغلق المدير قسم التقنية.')
          ],
          grammar: [
            G('so that / in order to', 'so that / in order to', [
              'in order to / to + مصدر = لكي (فاعل واحد): They studied the map in order to find the shortest paths. / In order to win, you need data. / To save time, they learned every small street.',
              'so that + فاعل + can / could / will / would = لكي / حتى: It bought ten big trucks so that it could carry more boxes. / They left early so that they could avoid the traffic. / He chose a narrow street so that he could pass the crowd.',
              'النفي: in order not to + مصدر: They left early in order not to get stuck in traffic. / He wrote down every street so that he would not forget it. ولا نخلط البناءين: (خطأ) so that find → in order to find. / (خطأ) in order to they could find → so that they could find.'
            ], [
              E('She spoke slowly so that everyone could understand her.', 'تحدثت ببطء لكي يفهمها الجميع.', 'so that + فاعل + could'),
              E('I wake up early in order to review my English words.', 'أستيقظ مبكراً لكي أراجع كلماتي الإنجليزية.', 'in order to + مصدر')
            ])
          ],
          mistakes: [
            M('They studied the map so that find the shortest paths.', 'They studied the map in order to find the shortest paths.', 'in order to + مصدر مباشرة.'),
            M('They left early in order to they could avoid traffic.', 'They left early so that they could avoid traffic.', 'قبل جملة فاعل + فعل نستخدم so that.'),
            M('They left early so that not get stuck in traffic.', 'They left early in order not to get stuck in traffic.', 'النفي قبل المصدر: in order not to.'),
            M('In order to he could win, he needed data.', 'In order to win, he needed data.', 'in order to لا يتبعها فاعل + فعل.')
          ],
          dialogues: [
            DLG('المدير وقائد فريق الدراجات', 'بعد انتهاء اختبار التوصيل.', [
              ['المدير', 'You beat our satellite system with five motorbikes? How?', 'هزمتم نظام الأقمار الصناعية بخمس دراجات نارية؟ كيف؟'],
              ['قائد الفريق', 'We studied every street in order to find the shortest paths, and we left early so that we could avoid the morning traffic.', 'درسنا كل شارع لكي نجد أقصر الطرق، وغادرنا مبكراً لكي نتجنب زحام الصباح.'],
              ['المدير', 'But our trucks carry more boxes.', 'لكن شاحناتنا تحمل صناديق أكثر.'],
              ['قائد الفريق', 'True. You bought big trucks so that you could carry more, but in the old city they are too wide. We used narrow streets so that we could pass the cars.', 'صحيح. اشتريتم شاحنات كبيرة لكي تحملوا أكثر، لكنها في المدينة القديمة عريضة جداً. استخدمنا الأزقة الضيقة لكي نتجاوز السيارات.'],
              ['المدير', 'In order to win, we both need data, then?', 'لكي نفوز، نحتاج كلانا إلى بيانات إذن؟'],
              ['قائد الفريق', 'Yes. Satellites can show the map, but people on the ground can see the city. Let us work together so that every package arrives on time.', 'نعم. تستطيع الأقمار الصناعية إظهار الخريطة، لكن الناس على الأرض يرون المدينة. لنعمل معاً لكي يصل كل طرد في موعده.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: They left early ____ avoid the morning traffic.', ['in order to', 'so that', 'in order', 'for'], 0, 'قبل المصدر مباشرة نستخدم in order to.'),
            X.mcq('vocabulary', 'ما معنى «traffic»؟', ['حركة المرور / ازدحام', 'طرد', 'قمر صناعي', 'مسار'], 0, 'traffic = السيارات المتحركة في الطرق.'),
            X.fill('grammar', 'أكمل بالفعل (can) في صيغة الماضي بعد so that:', 'It bought ten big trucks so that it ____ carry more boxes.', 'could', 'so that + فاعل + could + مصدر.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['They', 'studied', 'the', 'map', 'in', 'order', 'to', 'find', 'the', 'shortest', 'paths.'], 'in order to + مصدر.'),
            X.translate('ترجم إلى الإنجليزية: «غادروا مبكراً لكي لا يتعطلوا في الزحام.»', 'They left early in order not to get stuck in traffic.', 'النفي: in order not to + مصدر.'),
            X.listen('استمع وحدد المعنى الصحيح:', 'The company bought big trucks so that it could carry more boxes, but the motorbike team studied the streets in order to find shorter routes.', ['اشترت الشركة شاحنات كبيرة لكي تستطيع حمل صناديق أكثر، لكن فريق الدراجات درس الشوارع لكي يجد طرقاً أقصر', 'فريق الدراجات اشترى شاحنات كبيرة لكي يجد طرقاً أقصر من الأقمار الصناعية', 'الشركة لم تشترِ شاحنات لأنها أرادت أن تخسر السباق', 'الأقمار الصناعية وحدها هي التي وجدت الطرق الأقصر في المدينة القديمة'], 0, 'so that it could carry / in order to find.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'They studied the map so that find the shortest paths.', 'They studied the map in order to find the shortest paths.', 'in order to + مصدر.'),
            X.writing('اكتب ثلاث جمل عن أهدافك الدراسية مستخدماً in order to و so that.', 14, ['order', 'that'], 'I study English every day in order to get a better job. I keep a small notebook so that I can remember new words. I go to bed early before exams so that I will not feel tired.', 'in order to + مصدر، so that + فاعل + can/will + مصدر.'),
            X.speaking('انطق الجملة موضحاً الغرض:', 'We studied every street in order to find the shortest paths, and we left early so that we could avoid the traffic.', 'أبرز in order to find ثم so that we could avoid.')
          ],
          homework: 'اكتب خمس جمل عن أهدافك في الدراسة والعمل مستخدماً so that و in order to. ثم شاهد القصة الخامسة والثلاثين في B1 عند 69:47:35.'
        })
      ]
    }
  ]
};
