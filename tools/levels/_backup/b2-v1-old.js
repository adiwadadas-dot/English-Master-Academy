'use strict';
/* المستوى B2 — المتوسط المتقدم (Upper Intermediate) — 4 مسارات × درسان = 8 دروس */
const { S, E, V, P, G, M, DLG, L, X } = require('../helpers');

module.exports = {
  code: 'B2', ar: 'مستوى الثقة', en: 'Upper Intermediate', color: '#ca8a04', order: 5,
  desc: 'التمكن من البنى المتقدمة: المبني للمجهول، الكلام المنقول، الشرط الثاني والثالث وwish، ثم النقاش والعرض التقديمي والأسلوب الأكاديمي.',
  tracks: [
    /* ================= b2-t1: المبني للمجهول ================= */
    {
      id: 'b2-t1', slug: 'passive-voice', icon: 'rotate', color: '#ca8a04',
      ar: 'المبني للمجهول', en: 'The Passive Voice',
      desc: 'تحويل الجمل إلى المبني للمجهول في الأزمنة المختلفة، واستخدامه في الأخبار والعلوم.',
      lessons: [
        L('المبني للمجهول: الأزمنة الأساسية', 'Passive Voice: Basic Tenses', {
          objectives: [
            'تكوين المبني للمجهول من فعل be في الزمن المناسب + التصريف الثالث للفعل (Past Participle).',
            'تحويل الجمل من المعلوم إلى المجهول في المضارع والماضي والمضارع التام والمستقبل.',
            'استخدام by + الفاعل فقط عندما يكون الفاعل مهماً أو معلوماً.',
            'توظيف المبني للمجهول في الأخبار والعلوم والوصف عند كون الفاعل مجهولاً أو غير مهم.'
          ],
          sections: [
            S('من المعلوم إلى المجهول: be + التصريف الثالث', [
              'المبني للمجهول (Passive Voice) يُستخدم عندما نركّز على الحدث أو المفعول به بدلاً من الفاعل، أو عندما يكون الفاعل مجهولاً أو غير مهم. والقاعدة الذهبية هي: فعل be في زمن الجملة الأصلية + التصريف الثالث للفعل (Past Participle): The book was written in 1990.',
              'يتغير شكل be حسب الزمن: المضارع البسيط am/is/are + pp (English is spoken in many countries)، الماضي البسيط was/were + pp (The bridge was built in 1995)، المضارع التام has/have been + pp (The report has been completed)، والمستقبل will be + pp (The museum will be opened next month).',
              'خطوات التحويل: أولاً اجعل مفعول الجملة المعلومة فاعلاً في أول الجملة، ثانياً ضع be في زمن الفعل الأصلي، ثالثاً حوّل الفعل إلى التصريف الثالث، رابعاً أضف by + الفاعل القديم فقط إذا كان مهماً: The novel was written by Naguib Mahfouz.'
            ]),
            S('قصة قصيرة: المكتبة التي أُعيد بناؤها', [
              "The town library was built in 1952, but it was destroyed by a fire in 2019. Last year, a new library was designed by a famous architect. The old walls were repaired, and thousands of new books were bought. The work has been completed, and the library will be opened again next Friday. A big celebration will be held in the city square, and everyone is invited.",
              'بُنيت مكتبة البلدة عام 1952، لكنها دُمّرت في حريق عام 2019. وفي العام الماضي صمّم مكتبةً جديدة مهندس معماري شهير. رُمّمت الجدران القديمة، واشتُريت آلاف الكتب الجديدة. وقد اكتمل العمل، وستُفتتح المكتبة مجدداً الجمعة القادمة. وسيُقام احتفال كبير في ساحة المدينة، والجميع مدعوون.',
              'لاحظ: كل الأفعال الملوّنة في القصة جاءت بصيغة be + التصريف الثالث (was built, was destroyed, has been completed, will be opened)، ولم نذكر الفاعل إلا مع by عندما كان مهماً (by a fire, by a famous architect).'
            ])
          ],
          examples: [
            E('English is spoken in many countries around the world.', 'تُتحدَّث الإنجليزية في كثير من دول العالم.', 'مضارع بسيط مبني للمجهول: is + spoken'),
            E('The bridge was built more than a hundred years ago.', 'بُني الجسر منذ أكثر من مئة عام.', 'ماضٍ بسيط مبني للمجهول: was + built'),
            E('The final report has been completed by the team.', 'أُنجز التقرير النهائي على يد الفريق.', 'مضارع تام مبني للمجهول: has been + completed'),
            E('The new hospital will be opened next month.', 'سيُفتتح المستشفى الجديد الشهر القادم.', 'مستقبل مبني للمجهول: will be + opened'),
            E('This machine is used to produce clean energy.', 'تُستخدم هذه الآلة لإنتاج الطاقة النظيفة.', 'المبني للمجهول شائع في الوصف العلمي')
          ],
          pron: [
            P('produced', '/prəˈduːst/', 'پرَدْيُوست', 'نهاية -ed تُنطق /t/ مهموسة لأن أصل الفعل ينتهي بصوت /s/'),
            P('published', '/ˈpʌblɪʃt/', 'پَبْلِشْت', 'نهاية -ed تُنطق /t/ لأن أصل الفعل ينتهي بالصوت /ʃ/'),
            P('invented', '/ɪnˈventɪd/', 'إنڤِنتِد', 'نهاية -ed تُنطق /ɪd/ لأن أصل الفعل ينتهي بالصوت /t/'),
            P('designed', '/dɪˈzaɪnd/', 'دِزايند', 'الحرف g صامت، والنهاية -ed تُنطق /d/ مجهورة'),
            P('built', '/bɪlt/', 'بِلت', 'تصريف ثالث شاذ من build، ولا تُزاد له -ed إطلاقاً')
          ],
          vocab: [
            V('invent', 'يخترع', 'فعل', '/ɪnˈvent/', 'The telephone was invented in 1876.', 'اختُرع الهاتف عام 1876.'),
            V('produce', 'ينتج / يصنع', 'فعل', '/prəˈduːs/', 'Coffee is produced in Brazil.', 'تُنتج القهوة في البرازيل.'),
            V('discover', 'يكتشف', 'فعل', '/dɪˈskʌvər/', 'A new planet was discovered last year.', 'اكتُشف كوكب جديد العام الماضي.'),
            V('deliver', 'يوصّل / يسلّم', 'فعل', '/dɪˈlɪvər/', 'The packages are delivered every morning.', 'تُوصَّل الطرود كل صباح.'),
            V('announce', 'يعلن', 'فعل', '/əˈnaʊns/', 'The winner will be announced tonight.', 'سيُعلن الفائز الليلة.'),
            V('repair', 'يصلّح', 'فعل', '/rɪˈper/', 'My laptop was repaired yesterday.', 'أُصلح حاسوبي المحمول أمس.'),
            V('publish', 'ينشر', 'فعل', '/ˈpʌblɪʃ/', 'The book was published in Cairo.', 'نُشر الكتاب في القاهرة.'),
            V('protect', 'يحمي', 'فعل', '/prəˈtekt/', 'The old city is protected by law.', 'المدينة القديمة محمية بالقانون.')
          ],
          grammar: [
            G('المبني للمجهول في الأزمنة الأربعة الأساسية', 'The Passive in Four Basic Tenses', [
              'المبني للمجهول يتكوّن دائماً من فعل be + التصريف الثالث للفعل الرئيس، ويتغير شكل be وحده حسب الزمن: am/is/are للمضارع البسيط، و was/were للماضي البسيط، و has/have been للمضارع التام، و will be للمستقبل.',
              'المفعول به في الجملة المعلومة يصبح فاعلاً في الجملة المجهولة، ويأتي الفاعل القديم بعد by في النهاية عند الحاجة فقط: Active: Shakespeare wrote Hamlet ← Passive: Hamlet was written by Shakespeare.',
              'مع الأفعال التي تأخذ مفعولين (مثل give, send, offer, tell) يمكن أن يبدأ المبني للمجهول بأحدهما: I was given a prize / A prize was given to me.'
            ], [
              E('Someone cleans the office every evening. → The office is cleaned every evening.', 'ينظّف أحدهم المكتب كل مساء. ← يُنظَّف المكتب كل مساء.', 'مضارع بسيط: is + cleaned'),
              E('They will announce the results tomorrow. → The results will be announced tomorrow.', 'سيعلنون النتائج غداً. ← ستُعلن النتائج غداً.', 'مستقبل: will be + announced'),
              E('Hamlet was written by Shakespeare.', 'كُتبت مسرحية هاملت على يد شكسبير.', 'by + الفاعل لأن ذكره مهم')
            ])
          ],
          mistakes: [
            M('The letter was wrote yesterday.', 'The letter was written yesterday.', 'بعد be في المبني للمجهول نستخدم التصريف الثالث (written) لا الماضي البسيط (wrote).'),
            M('English speaks in many countries.', 'English is spoken in many countries.', 'الإنجليزية لا تتحدث بنفسها؛ الفاعل الحقيقي مجهول، فنستخدم is + spoken.'),
            M('The house built in 1990.', 'The house was built in 1990.', 'الفعل المبني للمجهول يحتاج دائماً إلى فعل مساعد من be: was + built.')
          ],
          dialogues: [
            DLG('أخبار المدينة: متحف جديد', 'صديقان يقرآن خبراً في الجريدة ويتحدثان عن متحف سيُفتتح قريباً.', [
              ['سارة', 'Have you heard? A new museum will be opened next month.', 'هل سمعت؟ سيُفتتح متحف جديد الشهر القادم.'],
              ['كريم', 'Really? Where will it be built?', 'حقاً؟ أين سيُبنى؟'],
              ['سارة', 'It will be built near the old train station.', 'سيُبنى قرب محطة القطار القديمة.'],
              ['كريم', 'What will be shown there?', 'ماذا ستُعرض فيه؟'],
              ['سارة', 'Ancient coins and pots were discovered in our city, and they will be displayed there.', 'اكتُشفت عملات وأوانٍ قديمة في مدينتنا، وستُعرض هناك.'],
              ['كريم', "That's amazing! I'm sure it will be visited by thousands of people.", 'هذا رائع! أنا متأكد من أن آلاف الناس سيزورونه.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'اختر الصيغة الصحيحة: The report ____ by the manager yesterday.', ['wrote', 'was written', 'is written', 'has written'], 1, 'الماضي البسيط المبني للمجهول = was/were + التصريف الثالث: was written، مع ذكر الفاعل بـ by.'),
            X.mcq('vocabulary', 'ما معنى كلمة «announce» في جملة: The results will be announced tomorrow؟', ['تُنشر', 'تُعلن', 'تُراجع', 'تُرسل'], 1, 'announce = يُعلن، أي يُخبر الناس رسمياً بشيء ما.'),
            X.fill('grammar', 'أكمل بالشكل الصحيح للفعل بين القوسين في المبني للمجهول:', 'English ____ (speak) in many countries.', 'is spoken', 'الفاعل English مفرد، والمضارع البسيط المبني للمجهول = is + التصريف الثالث spoken.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة في المبني للمجهول:', ['The', 'new', 'bridge', 'was', 'built', 'last', 'year.'], 'الترتيب: فاعل + was + التصريف الثالث built + ظرف الزمن last year.'),
            X.translate('ترجم إلى الإنجليزية: «نُشر هذا الكتاب عام 2010.»', 'This book was published in 2010.', 'الماضي البسيط المبني للمجهول: was + published، ثم السنة.', ['This book was published in the year 2010.']),
            X.listen('استمع وحدد ما حدث للمستشفى:', 'The new hospital will be opened next month.', ['افتُتح الشهر الماضي', 'سيُفتتح الشهر القادم', 'أُغلق نهائياً', 'يُبنى في هذه اللحظة'], 1, 'will be opened = سيُفتتح، و next month = الشهر القادم.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'The letter was wrote by Ali.', 'The letter was written by Ali.', 'التصريف الثالث من write هو written وليس wrote.'),
            X.writing('اكتب جملتين إلى ثلاث جمل عن منتج مشهور (مثل القهوة أو الهاتف) مستخدماً المبني للمجهول.', 14, ['is', 'was', 'produced'], 'Coffee is produced in many countries. It was discovered in Ethiopia, and it is drunk all over the world.', 'استخدمنا is produced للمضارع المبني للمجهول، و was discovered للماضي، و is drunk للمبني للمجهول مع الفعل الشاذ drink.'),
            X.speaking('استمع وردّد الجملة التالية بتركيز على نطق التصريف الثالث:', 'The museum was built in 1952 and will be opened next Friday.', 'انطق built بوضوح /bɪlt/، وحافظ على نبر طبيعي في opened /ˈoʊpənd/.')
          ],
          homework: 'اكتب فقرة قصيرة من 4 أسطر عن مدينة أو معلم شهير في بلدك مستخدماً المبني للمجهول خمس مرات على الأقل (is located, was built, is visited ...). قبل الدرس التالي: احفظ تصريفات write, build, speak, publish, repair.'
        }),

        L('المبني للمجهول المتقدم: have something done والاستخدام الأكاديمي', 'Advanced Passive: Have Something Done & Impersonal Passive', {
          objectives: [
            'صياغة تركيب have/get something done للتعبير عن خدمات يقوم بها شخص آخر نيابة عنك.',
            'استخدام المبني للمجهول غير الشخصي مع It is said/believed/thought that... في اللغة الأكاديمية.',
            'توظيف is expected/supposed to والتراكيب المبنية للمجهول مع الأفعال الناقصة (must/can/should be + pp).',
            'التمييز بين المبني للمجهول الرسمي وصيغة get-passive غير الرسمية في المحادثة.'
          ],
          sections: [
            S('خدمات يقوم بها غيرك: have something done', [
              'عندما لا تقوم بالعمل بنفسك بل تدفع لشخص آخر ليفعله، نستخدم التركيب have (أو get) + المفعول + التصريف الثالث: I had my car repaired yesterday (أي أن الميكانيكي هو من أصلحها، لا أنا). وللتحويل إلى الأزمنة المختلفة يتغير فعل have وحده: She is having her hair cut now / He has had his laptop fixed.',
              'أما المبني للمجهول غير الشخصي (Impersonal Passive) فيُستخدم في الأخبار والكتابات الأكاديمية مع أفعال مثل say, believe, think, expect, report: It is said that he lives abroad، أو They are believed to be very rich. ولاحظ صيغة be supposed/expected to + المصدر: You are supposed to arrive before nine (يُفترض أن تصل قبل التاسعة).',
              'مع الأفعال الناقصة (Modal verbs) يكون المبني للمجهول على الشكل: modal + be + التصريف الثالث: The rules must be followed by everyone / This task can be done in an hour / Phones should be turned off. وفي المحادثة غير الرسمية نستبدل be بـ get: My bike got stolen last night / She got promoted.'
            ]),
            S('قصة قصيرة: إنجاز المهام', [
              "Layla had a very busy week. On Monday, she had her car repaired at the garage, and on Tuesday she got her hair cut before the wedding. Her apartment was being painted, so she also had her old furniture replaced. \"Everything is supposed to be ready by Friday,\" the manager told her. It is said that this company is the best in town, and Layla believes that the work will be done on time.",
              'كان لدى ليلى أسبوع مزدحم جداً. يوم الاثنين أصلحت سيارتها في الورشة، ويوم الثلاثاء قصّت شعرها قبل حفل الزفاف. وكانت شقتها تُطلى، لذلك استبدلت أثاثها القديم أيضاً. قال لها المدير: «من المفترض أن يكون كل شيء جاهزاً بحلول الجمعة». يُقال إن هذه الشركة هي الأفضل في المدينة، وتؤمن ليلى بأن العمل سيُنجز في الموعد.',
              'لاحظ: had her car repaired تعني أن غيرها أصلحها، وhad her old furniture replaced تعني استبدلها، و is supposed to تعني «من المفترض أن»، أما It is said that فهي صيغة أكاديمية بمعنى «يُقال إن».'
            ])
          ],
          examples: [
            E('I had my car repaired at the garage yesterday.', 'أصلحتُ سيارتي في الورشة أمس (قام الميكانيكي بذلك).', 'have + مفعول + تصريف ثالث'),
            E('She got her hair cut before the party.', 'قصّت شعرها قبل الحفلة (عند الكوافير).', 'get + مفعول + تصريف ثالث، أسلوب أكثر عامية'),
            E('It is believed that the letter was written by a king.', 'يُعتقد أن الرسالة كُتبت على يد ملك.', 'مبني للمجهول غير شخصي: It is believed that...'),
            E('Passengers are supposed to show their passports at the gate.', 'يُفترض أن يُظهر المسافرون جوازات سفرهم عند البوابة.', 'be supposed to + مصدر'),
            E('All mobile phones must be switched off during the exam.', 'يجب إغلاق جميع الهواتف المحمولة أثناء الاختبار.', 'مبني للمجهول مع فعل ناقص: must be + pp')
          ],
          pron: [
            P('supposed', '/səˈpoʊzd/', 'سَبوزْد', 'النهاية -ed تُنطق /d/ بعد الصوت /z/، ولا تُنطق الـ e الأخيرة'),
            P('expected', '/ɪkˈspektɪd/', 'إكسبِكتِد', 'النهاية -ed تُنطق /ɪd/ لأن أصل الفعل ينتهي بالصوت /t/'),
            P('require', '/rɪˈkwaɪər/', 'رِكوايَر', 'النبر على المقطع الثاني، وآخرها /ər/ خفيفة'),
            P('allow', '/əˈlaʊ/', 'أَلاو', 'النبر على المقطع الثاني، و ow تُنطق /aʊ/ مثل now'),
            P('arrange', '/əˈreɪndʒ/', 'أَرينج', 'النبر على المقطع الثاني، والـ ge تُنطق /dʒ/')
          ],
          vocab: [
            V('supposed', 'مفترض / متوقع', 'صفة', '/səˈpoʊzd/', "You're supposed to submit the form today.", 'من المفترض أن تسلّم النموذج اليوم.'),
            V('expected', 'متوقّع', 'صفة', '/ɪkˈspektɪd/', 'The results are expected to arrive tomorrow.', 'من المتوقع أن تصل النتائج غداً.'),
            V('believe', 'يعتقد / يؤمن', 'فعل', '/bɪˈliːv/', 'It is believed that the castle is very old.', 'يُعتقد أن القلعة قديمة جداً.'),
            V('require', 'يتطلّب', 'فعل', '/rɪˈkwaɪər/', 'All visitors are required to wear a badge.', 'يُطلب من جميع الزوار ارتداء بطاقة.'),
            V('allow', 'يسمح', 'فعل', '/əˈlaʊ/', 'Pets are not allowed in the library.', 'لا يُسمح بالحيوانات الأليفة في المكتبة.'),
            V('permit', 'يأذن / يسمح', 'فعل', '/pərˈmɪt/', 'Smoking is not permitted in this building.', 'التدخين غير مسموح في هذا المبنى.'),
            V('arrange', 'يرتّب / ينظّم', 'فعل', '/əˈreɪndʒ/', 'The meeting has been arranged for Monday.', 'رُتّب الاجتماع ليوم الاثنين.'),
            V('replace', 'يستبدل', 'فعل', '/rɪˈpleɪs/', 'The old windows were replaced last week.', 'استُبدلت النوافذ القديمة الأسبوع الماضي.')
          ],
          grammar: [
            G('المبني للمجهول غير الشخصي و have something done', 'Impersonal Passive & Have Something Done', [
              'تركيب have something done يعبّر عن خدمة يقوم بها شخص آخر: Subject + have/get + object + past participle. يتغير فعل have حسب الزمن (have/has/had/will have/is having)، بينما يبقى الاسم بعده متبوعاً بالتصريف الثالث: We had our roof repaired after the storm.',
              'أما المبني للمجهول غير الشخصي فنستخدمه لذكر رأي عام أو معلومة منسوبة إلى مصدر غير محدد: It is said/believed/thought/expected that + جملة كاملة، أو الصيغة البديلة: Subject + is said/believed + to + مصدر، مثل: He is said to be a genius.',
              'مع الأفعال الناقصة يكون المبني للمجهول على الشكل: modal + be + past participle (can be done, must be followed, should be sent). وتُستخدم صيغة get-passive بصورة غير رسمية في المحادثة: I got my phone repaired / He got fired.'
            ], [
              E('We had our roof repaired after the storm.', 'أصلحنا سطح المنزل بعد العاصفة (قام العامل بذلك).', 'have + مفعول + تصريف ثالث'),
              E('The company is said to be expanding rapidly.', 'يُقال إن الشركة تتوسع بسرعة.', 'is said to + مصدر'),
              E('This form must be signed by a parent.', 'يجب أن يوقّع هذا النموذج أحد الوالدين.', 'modal + be + past participle')
            ])
          ],
          mistakes: [
            M('I cut my hair yesterday. (بمعنى ذهبتُ إلى الكوافير)', 'I had my hair cut yesterday.', 'جملة I cut my hair تعني أنك قصصته بنفسك؛ وللتعبير عن خدمة الكوافير نستخدم have + مفعول + تصريف ثالث.'),
            M('The rules must followed by all students.', 'The rules must be followed by all students.', 'بعد الفعل الناقص must في المبني للمجهول لا بد من be قبل التصريف الثالث: must be followed.'),
            M('He is supposed to arriving at nine.', 'He is supposed to arrive at nine.', 'بعد be supposed to يأتي المصدر المجرد (to arrive) لا صيغة -ing.')
          ],
          dialogues: [
            DLG('ترتيب الخدمات: يوم مزدحم', 'ريم تتحدث مع زوجها عن الخدمات التي تحتاج إلى إنجاز هذا الأسبوع.', [
              ['ريم', "We have a lot to do this week. I'm having my hair cut on Tuesday.", 'لدينا الكثير لنفعله هذا الأسبوع. سأقصّ شعري يوم الثلاثاء (عند الكوافير).'],
              ['خالد', 'Good. What about the car? It needs new tyres.', 'جيد. وماذا عن السيارة؟ إنها تحتاج إلى إطارات جديدة.'],
              ['ريم', "I'll have it checked at the garage on Wednesday.", 'سأجعلهم يفحصونها في الورشة يوم الأربعاء.'],
              ['خالد', "And the washing machine? It's supposed to be repaired this week.", 'والغسالة؟ من المفترض أن تُصلَح هذا الأسبوع.'],
              ['ريم', "Yes, we're having it replaced on Thursday.", 'نعم، سنستبدلها يوم الخميس.'],
              ['خالد', 'Perfect. Then everything will be done before the weekend.', 'رائع. إذن سيُنجز كل شيء قبل نهاية الأسبوع.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'اختر الجملة الصحيحة التي تعني أن شخصاً آخر قصّ شعرها:', ['She cut her hair.', 'She had her hair cut.', 'She was cut her hair.', 'She has her hair cutting.'], 1, 'خدمة يقوم بها آخر: have + مفعول + تصريف ثالث ← She had her hair cut.'),
            X.mcq('vocabulary', 'ما معنى «are not allowed» في: Pets are not allowed in the library؟', ['مرغوبة', 'مسموح بها', 'ممنوعة', 'مطلوبة'], 2, 'allow = يسمح؛ و are not allowed تعني «غير مسموح بها»، أي ممنوعة.'),
            X.fill('grammar', 'أكمل بالشكل الصحيح للفعل بين القوسين:', 'All mobile phones must ____ (switch) off during the exam.', 'be switched', 'بعد must في المبني للمجهول نضع be + التصريف الثالث: must be switched off.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['I', 'had', 'my', 'car', 'repaired', 'yesterday.'], 'الترتيب: فاعل + had + مفعول + التصريف الثالث + ظرف الزمن.'),
            X.translate('ترجم إلى الإنجليزية: «يُعتقد أن الرسالة كُتبت في القرن الخامس عشر.»', 'It is believed that the letter was written in the fifteenth century.', 'نستخدم It is believed that + جملة مبنية للمجهول في الماضي: was written.', ['It is believed that the letter was written in the 15th century.']),
            X.listen('استمع وحدد الخدمة التي حصلت عليها المتحدثة:', 'She got her hair cut before the party.', ['قصّت شعرها بنفسها', 'ذهبت إلى الكوافير', 'اشترت فستاناً للحفلة', 'أصلحت سيارتها'], 1, 'get + مفعول + تصريف ثالث يدل على خدمة قام بها شخص آخر، أي أنها ذهبت إلى الكوافير.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'The rules must followed by everyone.', 'The rules must be followed by everyone.', 'المبني للمجهول مع الأفعال الناقصة يحتاج be قبل التصريف الثالث: must be followed.'),
            X.writing('اكتب جملتين أو ثلاث جمل عما أنجزته أو ستنجزه هذا الأسبوع بالاستعانة بخدمات الآخرين (مثل تصليح السيارة أو قص الشعر).', 14, ['had', 'repaired', 'cut'], 'I had my laptop repaired on Monday. I am having my hair cut tomorrow, and we will have our car washed on Friday.', 'استخدمنا had + مفعول + repaired، و am having + مفعول + cut، و will have + مفعول + washed للتعبير عن خدمات يقوم بها آخرون.'),
            X.speaking('ردّد الجملة التالية مع التركيز على نطق supposed والتصريف الثالث:', 'You are supposed to have your car checked before the trip.', 'انطق supposed /səˈpoʊzd/ بوضوح، ولاحظ وجود تركيبين للمبني للمجهول في الجملة: are supposed to و have your car checked.')
          ],
          homework: 'اكتب خمس جمل عن خدمات قمت بها أو ستحتاجها (تصليح، قص شعر، تنظيف، دهان...) مستخدماً have/get something done. قبل الدرس التالي: راجع تصريفات say, tell, admit, promise, explain.'
        })
      ]
    },

    /* ================= b2-t2: الكلام المنقول ================= */
    {
      id: 'b2-t2', slug: 'reported-speech', icon: 'quote', color: '#B45309',
      ar: 'الكلام المنقول', en: 'Reported Speech',
      desc: 'نقل كلام الآخرين: الأزمنة والضمائر وظروف الزمن، والأسئلة والأوامر والطلبات، وأفعال النقل المتنوعة.',
      lessons: [
        L('الكلام المنقول: الجمل الخبرية', 'Reported Speech: Statements', {
          objectives: [
            'نقل كلام الآخرين في الجمل الخبرية مع إرجاع الأزمنة خطوة إلى الوراء (Backshift).',
            'تغيير الضمائر وظروف الزمن والمكان عند نقل الكلام (today ← that day، here ← there).',
            'التمييز بين say و tell واستخدام كل منهما استخداماً صحيحاً.',
            'اختيار أفعال النقل الدقيقة (promise, admit, claim, remind) للتعبير عن نية المتحدث.'
          ],
          sections: [
            S('إرجاع الزمن وتغيير الضمائر وظروف الزمن', [
              'عند نقل كلام شخص في جملة خبرية نستخدم فعل نقل في الماضي (said/told) ثم نُرجع فعل الجملة الأصلية خطوة إلى الوراء: المضارع البسيط ← الماضي البسيط (I am tired ← He said he was tired)، والمضارع المستمر ← الماضي المستمر، والماضي البسيط ← الماضي التام (I saw it ← She said she had seen it)، و will ← would، و can ← could، و must ← had to.',
              'كما تتغير الضمائر وظروف الزمن والمكان حسب وجهة نظر الناقل: I ← he/she، و my ← his/her، و today ← that day، و tomorrow ← the next day، و yesterday ← the day before، و here ← there، و this ← that. فجملة "I will call you tomorrow," he said تصبح: He said he would call me the next day.',
              'الفرق بين say و tell: say لا يأخذ مفعولاً شخصياً مباشراً (He said that...)، أما tell فيحتاج إلى شخص (He told me that...). ونقول He said to me أو He told me، ولا نقول He said me إطلاقاً.'
            ]),
            S('قصة قصيرة: ماذا قالت؟', [
              "Lina phoned me from the airport and said she was very tired. She told me that her flight had been delayed, and she explained that she would arrive the next day instead of that evening. She also said she had forgotten her charger at home. I promised her that I would take one for her, and I told her I was leaving for the airport right away. She admitted that she was nervous about travelling alone.",
              'اتصلت بي لينا من المطار وقالت إنها متعبة جداً. أخبرتني أن رحلتها تأخرت، وشرحت أنها ستصل في اليوم التالي بدلاً من ذلك المساء. وقالت أيضاً إنها نسيت الشاحن في المنزل. وعدتها بأنني سأحضر واحداً لها، وأخبرتها أنني مغادر إلى المطار فوراً. واعترفت بأنها متوترة بشأن السفر وحدها.',
              'لاحظ: أُرجعت كل الأفعال خطوة إلى الوراء (is ← was، will ← would، have forgotten ← had forgotten)، وتغيّرت الضمائر (you ← I) وظرف الزمن (tomorrow ← the next day) حسب موقع الناقل.'
            ])
          ],
          examples: [
            E('"I am busy," she said. → She said she was busy.', '«أنا مشغولة»، قالت. ← قالت إنها كانت مشغولة.', 'مضارع بسيط ← ماضٍ بسيط'),
            E('They told me they would visit me the next day.', 'أخبروني أنهم سيزورونني في اليوم التالي.', 'will ← would، و tomorrow ← the next day'),
            E('He said he had already finished his homework.', 'قال إنه أنهى واجبه المنزلي بالفعل.', 'ماضٍ بسيط ← ماضٍ تام'),
            E("She told me she couldn't come to the meeting.", 'أخبرتني أنها لم تستطع حضور الاجتماع.', 'can ← could'),
            E('He explained that he had to leave early that day.', 'شرح أنه كان عليه المغادرة مبكراً في ذلك اليوم.', 'must ← had to، و today ← that day')
          ],
          pron: [
            P('said', '/sed/', 'سِد', 'تُنطق بحركة قصيرة /e/، ولا تُنطق /seɪd/'),
            P('told', '/toʊld/', 'تولْد', 'الحركة /oʊ/ طويلة، والـ l واضحة قبل الدال'),
            P('admitted', '/ədˈmɪtɪd/', 'أَدْميتِد', 'النبر على المقطع الثاني، و -ed تُنطق /ɪd/ لأن الفعل ينتهي بـ /t/'),
            P('promised', '/ˈprɑːmɪst/', 'پرامِست', 'النهاية -ed تُنطق /t/ لأن أصل الفعل ينتهي بصوت مهموس /s/'),
            P('explained', '/ɪkˈspleɪnd/', 'إكسبليند', 'النبر على المقطع الثاني، و -ed تُنطق /d/ بعد الصوت المجهور /n/')
          ],
          vocab: [
            V('tell', 'يخبر / يقول لشخص', 'فعل', '/tel/', 'She told me that she was late.', 'أخبرتني أنها كانت متأخرة.'),
            V('say', 'يقول', 'فعل', '/seɪ/', 'He said that he was busy.', 'قال إنه كان مشغولاً.'),
            V('mention', 'يذكر', 'فعل', '/ˈmenʃən/', 'She mentioned that the shop was closed.', 'ذكرت أن المتجر كان مغلقاً.'),
            V('explain', 'يشرح / يوضّح', 'فعل', '/ɪkˈspleɪn/', 'He explained that he had missed the bus.', 'شرح أنه كان قد فاته الحافلة.'),
            V('promise', 'يَعِد', 'فعل', '/ˈprɑːmɪs/', 'She promised that she would call back.', 'وعدت بأنها ستعاود الاتصال.'),
            V('admit', 'يعترف', 'فعل', '/ədˈmɪt/', 'He admitted that he had made a mistake.', 'اعترف بأنه ارتكب خطأً.'),
            V('claim', 'يزعم / يدّعي', 'فعل', '/kleɪm/', 'They claimed that the story was true.', 'زعموا أن القصة كانت حقيقية.'),
            V('remind', 'يذكّر', 'فعل', '/rɪˈmaɪnd/', 'She reminded me that the meeting was at ten.', 'ذكّرتني أن الاجتماع كان في العاشرة.')
          ],
          grammar: [
            G('أفعال النقل وإرجاع الأزمنة', 'Reporting Verbs & Tense Backshift', [
              'في الكلام المنقول (Reported Speech) ننقل معنى كلام المتحدث لا كلماته الحرفية. وإذا كان فعل النقل في الماضي (said, told, explained...) نُرجع الفعل الأصلي خطوة إلى الوراء: present simple ← past simple، و present continuous ← past continuous، و past simple ← past perfect، و will ← would، و can ← could، و must ← had to.',
              'أما إذا كان فعل النقل في المضارع (He says that...) فلا نغيّر الزمن: He says he is tired. وتتغير الضمائر وظروف الزمن والمكان بحسب موقف الناقل: I ← he/she، و today ← that day، و tomorrow ← the next day، و here ← there.',
              'أفعال النقل الأكثر شيوعاً: say (+ that)، و tell + شخص (+ that)، و explain/mention/claim/admit/promise + that. وبعض الأفعال لها تراكيب خاصة: remind somebody that، و promise somebody that، و admit (to) doing.'
            ], [
              E('"I have lost my keys," he said. → He said he had lost his keys.', '«لقد أضعت مفاتيحي»، قال. ← قال إنه أضاع مفاتيحه.', 'ماضٍ تام في النقل عن ماضٍ بسيط'),
              E('She told me that she would help me the next day.', 'أخبرتني أنها ستساعدني في اليوم التالي.', 'tell + مفعول شخصي + would'),
              E('He says he is busy today.', 'يقول إنه مشغول اليوم.', 'فعل النقل في المضارع ← لا تغيير في الزمن')
            ])
          ],
          mistakes: [
            M('He said me that he was tired.', 'He told me that he was tired.', 'tell يأخذ مفعولاً شخصياً (told me)، أما say فلا: He said that he was tired.'),
            M('She said she is tired. (بعد فعل نقل في الماضي)', 'She said she was tired.', 'بعد said في الماضي نُرجع المضارع إلى ماضٍ: is ← was.'),
            M('He told that he would come.', 'He told me that he would come. / He said that he would come.', 'الفعل tell يحتاج إلى مفعول شخصي (told me)، فإن لم نذكر الشخص نستخدم said.')
          ],
          dialogues: [
            DLG('نقل رسالة هاتفية', 'منى تخبر زميلها في العمل بما قاله المدير في مكالمة هاتفية.', [
              ['منى', 'Did Mr. Hassan call while I was out?', 'هل اتصل الأستاذ حسن بينما كنت خارجاً؟'],
              ['ليلى', 'Yes, he did. He said he had tried to reach you twice.', 'نعم. قال إنه حاول الوصول إليك مرتين.'],
              ['منى', "Oh, I'm sorry. What did he want?", 'عذراً. ماذا أراد؟'],
              ['ليلى', 'He told me that the meeting would start at nine the next day.', 'أخبرني أن الاجتماع سيبدأ في التاسعة في اليوم التالي.'],
              ['منى', 'Did he mention the report?', 'هل ذكر التقرير؟'],
              ['ليلى', 'Yes, he explained that he had already sent it by email.', 'نعم، شرح أنه أرسله بالفعل عبر البريد الإلكتروني.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'اختر النقل الصحيح: "I am very busy," Sara said.', ['Sara said she is very busy.', 'Sara said she was very busy.', 'Sara told that she was very busy.', 'Sara said me she was very busy.'], 1, 'بعد said في الماضي نرجع المضارع إلى الماضي (am ← was)، ولا نستخدم told بدون مفعول شخصي.'),
            X.mcq('vocabulary', 'أي فعل يعني «اعترف»؟', ['promise', 'admit', 'claim', 'mention'], 1, 'admit = يعترف، و promise = يعد، و claim = يزعم، و mention = يذكر.'),
            X.fill('grammar', 'أكمل النقل الصحيح للجملة: "I will call you tomorrow," he said.', 'He said he ____ call me the next day.', 'would', 'will ← would، و tomorrow ← the next day.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['She', 'told', 'me', 'that', 'she', 'had', 'finished', 'the', 'report.'], 'الترتيب: فاعل + told + مفعول شخصي + that + جملة منقولة بالماضي التام.'),
            X.translate('ترجم إلى الإنجليزية: «قال إنه سيزورنا في اليوم التالي.»', 'He said that he would visit us the next day.', 'نرجع will إلى would ونغيّر tomorrow إلى the next day.', ['He said he would visit us the next day.', 'He told us that he would visit us the next day.', 'He said that he would visit us the following day.']),
            X.listen('استمع وحدد ما وعدت به المتحدثة:', 'She promised that she would send the report that day.', ['أنها سترسل التقرير في ذلك اليوم', 'أنها أنهت التقرير بالفعل', 'أنها ستتأخر عن الاجتماع', 'أنها لم تقرأ التقرير'], 0, 'promised = وعدت، و would send = سترسل، و that day = في ذلك اليوم.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'He said me that he was tired.', 'He said that he was tired.', 'الفعل said لا يأخذ مفعولاً شخصياً مباشراً، فنحذف me، أو نستخدم told me.', ['He told me that he was tired.']),
            X.writing('اكتب جملتين أو ثلاث جمل تنقل فيها كلام صديق أخبرك أنه سيتأخر عن الاجتماع بسبب الزحام.', 14, ['said', 'told', 'would'], 'My friend told me that he would be late for the meeting. He said he had been stuck in heavy traffic, and he promised that he would arrive soon.', 'استخدمنا told me + would للمستقبل، و said + had been stuck للماضي المستمر المنقول، و promised that + would.'),
            X.speaking('ردّد الجملة التالية مع التركيز على نطق told و would:', 'She told me that she would call me the next day.', 'انطق told /toʊld/ بوضوح، ولا تنطق حرف l في would /wʊd/.')
          ],
          homework: 'اكتب خمس جمل منقولة عن محادثة حقيقية أو متخيلة، مع تغيير الضمائر وظروف الزمن (اليوم، غداً، هنا) في كل جملة. قبل الدرس التالي: راجع الفرق بين say و tell.'
        }),

        L('الكلام المنقول: الأسئلة والأوامر والطلبات', 'Reported Speech: Questions, Commands & Requests', {
          objectives: [
            'نقل الأسئلة المباشرة (نعم/لا والأسئلة بأدوات الاستفهام) مع الحفاظ على ترتيب الجملة الخبرية.',
            'نقل الأوامر والطلبات والنهي باستخدام told/asked + شخص + (not) to + مصدر.',
            'استخدام أفعال النقل المتقدمة: advise, warn, invite, refuse, offer, suggest (+ -ing).',
            'التمييز بين تركيب suggest + -ing و suggest that + جملة، وبين refuse/offer + to + مصدر.'
          ],
          sections: [
            S('نقل الأسئلة والأوامر: من الاستفهام إلى الخبر', [
              'عند نقل سؤال مباشر يتحول فعل النقل إلى asked (أو wanted to know)، وتختفي علامة الاستفهام ونُعيد ترتيب الكلمات إلى ترتيب الجملة الخبرية: فاعل + فعل. والأسئلة التي تُجاب بنعم أو لا تُنقل بـ if أو whether: "Are you ready?" ← She asked if I was ready. أما أسئلة أدوات الاستفهام (what, where, when, why, how) فتبقى فيها الأداة: "Where do you live?" ← He asked me where I lived.',
              'لنقل الأوامر والطلبات والنهي نستخدم told/asked/ordered + الشخص + to + مصدر: "Close the door," he said ← He told me to close the door. وفي النهي نضع not قبل to: "Don\'t be late," she said ← She told me not to be late. ونستخدم asked (أو politely asked) للطلبات المهذبة.',
              'أفعال نقل أخرى مهمة: advise + شخص + to (نصح)، و warn + شخص + not to / about (حذّر)، و invite + شخص + to (دعا)، و refuse + to (رفض)، و offer + to (عرض)، و suggest + -ing (اقترح): He suggested going to the cinema / She offered to help me.'
            ]),
            S('قصة قصيرة: تقرير المقابلة', [
              "The manager asked me if I had brought my CV. She wanted to know why I had applied for the job, and she asked me what I knew about the company. Then she told me to describe a difficult situation I had faced at work. Before I left, she advised me to prepare some questions for the next interview and warned me not to arrive late.",
              'سألني المدير إن كنت قد أحضرت سيرتي الذاتية. وأراد أن يعرف لماذا تقدّمت للوظيفة، وسألني ماذا أعرف عن الشركة. ثم طلب مني أن أصف موقفاً صعباً واجهته في العمل. وقبل أن أغادر، نصحني بأن أُعدّ بعض الأسئلة للمقابلة التالية وحذّرني من التأخر.',
              'لاحظ: تحوّل السؤال إلى جملة خبرية بترتيب فاعل + فعل (why I had applied)، وتحوّل الأمر إلى to + مصدر (to describe)، والنهي إلى not to + مصدر (not to arrive).'
            ])
          ],
          examples: [
            E('"Are you ready?" she asked. → She asked if I was ready.', '«هل أنت مستعد؟» سألت. ← سألت إن كنت مستعداً.', 'سؤال نعم/لا ← asked if + جملة خبرية'),
            E('He asked me where I lived.', 'سألني أين أسكن.', 'سؤال بأداة استفهام: where + فاعل + فعل'),
            E('The teacher told us to open our books.', 'طلب منا المعلم أن نفتح كتبنا.', 'أمر: told + شخص + to + مصدر'),
            E('She asked me not to touch the paintings.', 'طلبت مني ألا ألمس اللوحات.', 'نهي: asked + شخص + not to + مصدر'),
            E('He suggested taking a taxi to the airport.', 'اقترح أن نأخذ سيارة أجرة إلى المطار.', 'suggest + -ing')
          ],
          pron: [
            P('whether', '/ˈweðər/', 'وِذَر', 'تبدأ بصوت /w/ ثم /ð/ المجهور مثل this، ولا تُنطق «هويذر»'),
            P('invite', '/ɪnˈvaɪt/', 'إنڤايت', 'النبر على المقطع الثاني، و vi تُنطق /vaɪ/'),
            P('refuse', '/rɪˈfjuːz/', 'رِفيوز', 'الفعل ينتهي بصوت /z/ مجهور، أما الاسم refuse (نفايات) فآخره /s/ مهموس'),
            P('suggest', '/səˈdʒest/', 'سَجِست', 'المقطع الأول /sə/ خفيف، والنبر على المقطع الثاني /dʒest/'),
            P('advise', '/ədˈvaɪz/', 'أدڤايز', 'الفعل ينتهي بـ /z/ مجهورة، أما الاسم advice فآخره /s/ مهموسة')
          ],
          vocab: [
            V('whether', 'هل / إنْ (في النقل)', 'أداة ربط', '/ˈweðər/', 'She asked whether I had finished the test.', 'سألت هل أنهيت الاختبار.'),
            V('invite', 'يدعو', 'فعل', '/ɪnˈvaɪt/', 'They invited us to have dinner with them.', 'دعونا لتناول العشاء معهم.'),
            V('warn', 'يحذّر', 'فعل', '/wɔːrn/', 'The guide warned us not to swim there.', 'حذّرنا المرشد من السباحة هناك.'),
            V('refuse', 'يرفض', 'فعل', '/rɪˈfjuːz/', 'He refused to answer the question.', 'رفض الإجابة عن السؤال.'),
            V('suggest', 'يقترح', 'فعل', '/səˈdʒest/', 'She suggested booking the tickets online.', 'اقترحت حجز التذاكر عبر الإنترنت.'),
            V('offer', 'يعرض / يتطوّع', 'فعل', '/ˈɔːfər/', 'He offered to drive me home.', 'عرض أن يوصلني إلى المنزل.'),
            V('order', 'يأمر', 'فعل', '/ˈɔːrdər/', 'The officer ordered them to stop.', 'أمرهم الضابط بالتوقف.'),
            V('advise', 'ينصح', 'فعل', '/ədˈvaɪz/', 'The doctor advised him to rest for a week.', 'نصحه الطبيب بالراحة أسبوعاً.')
          ],
          grammar: [
            G('نقل الأسئلة والأوامر والطلبات', 'Reporting Questions, Commands & Requests', [
              'السؤال المنقول لا يبقى سؤالاً: يختفي ترتيب الفعل المساعد + الفاعل وتعود الجملة خبرية (فاعل + فعل)، ويختفي كذلك do/does/did لأن الفعل يحمل الزمن بنفسه: "Where does she work?" ← He asked where she worked. والأسئلة المبدوءة بهل تُنقل بـ if أو whether: "Did you call him?" ← She asked whether I had called him.',
              'الأوامر والطلبات تُنقل بـ told/asked/ordered + مفعول شخصي + to + مصدر، والنهي بـ not to + مصدر: "Please wait here," she said ← She asked me to wait there / "Don\'t move," he said ← He told us not to move.',
              'أفعال النقل الخاصة: advise/warn/invite/order + شخص + to، و remind + شخص + to، و refuse/offer/promise + to، أما suggest فنتبعها بـ -ing أو that + جملة: She suggested that we should leave early.'
            ], [
              E('"Did you finish the report?" → She asked if I had finished the report.', '«هل أنهيت التقرير؟» ← سألت إن كنت قد أنهيت التقرير.', 'سؤال نعم/لا + إرجاع الزمن إلى الماضي التام'),
              E('He warned us not to walk alone at night.', 'حذّرنا من المشي وحدنا ليلاً.', 'warn + شخص + not to + مصدر'),
              E('She suggested visiting the museum on Friday.', 'اقترحت زيارة المتحف يوم الجمعة.', 'suggest + -ing')
            ])
          ],
          mistakes: [
            M('She asked me where did I live.', 'She asked me where I lived.', 'في السؤال المنقول نستخدم ترتيب الجملة الخبرية (فاعل + فعل) ونحذف did.'),
            M('He told me to not go there.', 'He told me not to go there.', 'في النهي المنقول توضع not قبل to مباشرة: not to go.'),
            M('She asked me if was I ready.', 'She asked me if I was ready.', 'بعد if يأتي فاعل ثم فعل (if I was ready) وليس ترتيب السؤال.')
          ],
          dialogues: [
            DLG('نقل تعليمات المقابلة إلى زميل', 'عمر يشرح لزميله ما قاله مدير التوظيف قبل المقابلة.', [
              ['عمر', 'The manager asked me whether I had prepared my documents.', 'سألني المدير هل جهّزت أوراقي.'],
              ['زياد', 'What else did she want to know?', 'وماذا أرادت أن تعرف أيضاً؟'],
              ['عمر', 'She asked me why I wanted to join their company.', 'سألتني لماذا أريد الانضمام إلى شركتهم.'],
              ['زياد', 'Did she give you any advice?', 'هل أعطتك أي نصيحة؟'],
              ['عمر', 'Yes, she advised me to arrive fifteen minutes early and warned me not to forget my passport.', 'نعم، نصحتني بالوصول قبل الموعد بخمس عشرة دقيقة وحذّرتني من نسيان جواز سفري.'],
              ['زياد', "That's useful. She suggested the same thing to me last week.", 'هذا مفيد. لقد اقترحت عليّ الشيء نفسه الأسبوع الماضي.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'اختر النقل الصحيح للسؤال: "Where do you work?" he asked me.', ['He asked me where did I work.', 'He asked me where I worked.', 'He asked me where do I work.', 'He told me where I worked.'], 1, 'سؤال بأداة استفهام: تبقى where ويُحذف do ويعود الترتيب الخبري مع إرجاع الزمن: where I worked.'),
            X.mcq('vocabulary', 'أي فعل يعني «اقترح»؟', ['refuse', 'warn', 'suggest', 'offer'], 2, 'suggest = يقترح، و refuse = يرفض، و warn = يحذّر، و offer = يعرض.'),
            X.fill('grammar', 'أكمل النقل الصحيح لجملة النهي: "Don\'t be late," she said.', 'She told me ____ to be late.', 'not', 'النهي المنقول يكون بـ told + شخص + not to + مصدر.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['She', 'asked', 'me', 'whether', 'I', 'had', 'finished', 'the', 'test.'], 'الترتيب: asked + مفعول شخصي + whether + فاعل + فعل (الماضي التام).'),
            X.translate('ترجم إلى الإنجليزية: «طلب مني المعلم أن أفتح النافذة.»', 'The teacher asked me to open the window.', 'الطلب المنقول: asked + شخص + to + مصدر.', ['The teacher told me to open the window.', 'The teacher ordered me to open the window.']),
            X.listen('استمع وحدد ما حذّرك منه المرشد:', 'The guide warned us not to swim in that area.', ['السباحة في تلك المنطقة', 'التأخر عن موعد الرحلة', 'إطعام الحيوانات', 'التصوير داخل المتحف'], 0, 'warned us not to swim = حذّرنا من السباحة في تلك المنطقة.'),
            X.correct('صحّح الخطأ في جملة الكلام المنقول التالية:', 'He told me to not go there.', 'He told me not to go there.', 'توضع not قبل to مباشرة في النهي المنقول: not to go.'),
            X.writing('اكتب جملتين أو ثلاث جمل تنقل فيها نصيحة وتحذيراً قالهما لك طبيب أو معلم.', 14, ['advised', 'warned', 'to'], 'My doctor advised me to sleep early and warned me not to drink coffee at night. She also suggested walking for thirty minutes every day.', 'استخدمنا advised + شخص + to، و warned + شخص + not to، و suggested + -ing.'),
            X.speaking('ردّد الجملة التالية مع التركيز على نطق whether والترتيب الخبري:', 'She asked me whether I had finished the test.', 'انطق whether /ˈweðər/ بصوت /ð/ واضح، ولاحظ ترتيب الجملة الخبرية بعدها: I had finished.')
          ],
          homework: 'حوّل الجمل التالية إلى كلام منقول واكتبها في دفترك: 1) "Where are you from?" she asked me. 2) "Close the window," he said. 3) "Don\'t touch that button," she said. قبل الدرس التالي: راجع تركيب الشرط الثاني (If + past simple, would + infinitive).'
        })
      ]
    },

    /* ================= b2-t3: الشرط الثاني والثالث و wish ================= */
    {
      id: 'b2-t3', slug: 'conditionals-wish', icon: 'layers', color: '#D97706',
      ar: 'الشرط الثاني والثالث و wish', en: 'Second & Third Conditionals, Wish',
      desc: 'الافتراضات غير الواقعية في الحاضر والمستقبل، والندم على الماضي، وتركيب wish/if only والخلط بين الشروط.',
      lessons: [
        L('الشرط الثاني: افتراضات الحاضر والمستقبل', 'Second Conditional: Unreal Present/Future', {
          objectives: [
            'تكوين جمل الشرط الثاني: If + past simple, would + المصدر المجرد للتعبير عن موقف غير واقعي.',
            'استخدام were مع جميع الضمائر في الشرط الثاني (If I were you...).',
            'التمييز بين الشرط الأول (واقعي محتمل) والشرط الثاني (افتراضي غير محتمل).',
            'تقديم النصيحة بعبارة If I were you, I would... وتخفيف اليقين بـ could/might.'
          ],
          sections: [
            S('الحاضر غير الواقعي: If + الماضي البسيط، would + المصدر', [
              'نستخدم الشرط الثاني (Second Conditional) للتحدث عن موقف خيالي أو غير محتمل في الحاضر أو المستقبل: If I had a lot of money, I would travel around the world. الفعل في جملة الشرط يأتي في الماضي البسيط (had)، ولكن المعنى حاضر أو مستقبلي وليس ماضياً؛ لذلك نسميه «الماضي غير الواقعي».',
              'التركيب: If + فاعل + ماضٍ بسيط، فاعل + would + مصدر مجرد. وكلمة if قد تأتي في وسط الجملة دون تغيير المعنى: I would travel around the world if I had a lot of money. ولا نستخدم will ولا would داخل جملة الشرط نفسها.',
              'مع جميع الضمائر يمكن استخدام were بدلاً من was، خاصة في التعبير المهذب والنصيحة: If I were you, I would apologize (لو كنت مكانك لاعتذرت). ويمكن استعمال could (استطاعة) أو might (احتمال) بدلاً من would: If I had more time, I could learn Spanish.'
            ]),
            S('قصة قصيرة: لو كان لديّ مليون دولار', [
              "Sami often sits in the café near his office and thinks about money. \"If I had a million dollars, I would buy a small house by the sea,\" he says. His friend Karim laughs: \"And if you lived by the sea, you would be bored after a week!\" Sami smiles and replies, \"If I were you, I wouldn't laugh. I could start a small business and I might become rich.\" Karim shakes his head: \"If I had a million dollars, I would still come to this café every morning.\"",
              'يجلس سامي كثيراً في المقهى القريب من مكتبه ويفكر في المال. يقول: «لو كان لديّ مليون دولار لاشتريت منزلاً صغيراً على البحر». يضحك صديقه كريم: «ولو كنت تعيش على البحر لشعرتَ بالملل بعد أسبوع!» يبتسم سامي ويرد: «لو كنت مكانك لما ضحكت. أستطيع أن أبدأ عملاً صغيراً وربما أصبح غنياً». يهز كريم رأسه: «لو كان لديّ مليون دولار لظللت آتي إلى هذا المقهى كل صباح».',
              'لاحظ: كل فعل شرط بعد If جاء في الماضي البسيط (had, lived, were)، وجواب الشرط جاء بـ would + مصدر (would buy, would be, wouldn\'t laugh)، مع أن الكلام كله عن الحاضر والمستقبل.'
            ])
          ],
          examples: [
            E('If I had more free time, I would learn to play the guitar.', 'لو كان لديّ وقت فراغ أكبر لتعلّمت العزف على الجيتار.', 'موقف غير واقعي في الحاضر'),
            E('If she lived closer to the office, she would walk to work.', 'لو كانت تسكن أقرب إلى المكتب لمشت إلى العمل.', 'الشرط الثاني: lived ← would walk'),
            E('If I were you, I would accept their offer.', 'لو كنت مكانك لقبلت عرضهم.', 'were مع I في النصيحة المهذبة'),
            E('We could visit the museum tomorrow if it were open.', 'كان بإمكاننا زيارة المتحف غداً لو كان مفتوحاً.', 'could بدلاً من would للتعبير عن الاستطاعة'),
            E('If he studied harder, he might pass the exam.', 'لو ذاكر بجدية أكبر لربما نجح في الاختبار.', 'might تفيد الاحتمال')
          ],
          pron: [
            P('imagine', '/ɪˈmædʒɪn/', 'إماجِن', 'النبر على المقطع الثاني، والحرف g يُنطق /dʒ/ مثل judge'),
            P('afford', '/əˈfɔːrd/', 'أفورد', 'النبر على المقطع الثاني، و au تُنطق /ɔː/ طويلة'),
            P('apologize', '/əˈpɑːlədʒaɪz/', 'أپالَجَيز', 'النبر على المقطع الثاني /pɑː/، وآخرها /aɪz/؛ وفي البريطانية apologise'),
            P('lottery', '/ˈlɑːtəri/', 'لاتَري', 'النبر على المقطع الأول، والـ tt تُنطق /t/ خفيفة'),
            P('advice', '/ədˈvaɪs/', 'أدڤايس', 'اسم ينتهي بصوت /s/ مهموس، أما الفعل advise فآخره /z/ مجهور')
          ],
          vocab: [
            V('imagine', 'يتخيّل', 'فعل', '/ɪˈmædʒɪn/', 'Imagine you could live anywhere in the world.', 'تخيّل أنك تستطيع العيش في أي مكان في العالم.'),
            V('afford', 'يستطيع تحمّل تكلفة', 'فعل', '/əˈfɔːrd/', "We can't afford a new car this year.", 'لا نستطيع تحمّل تكلفة سيارة جديدة هذا العام.'),
            V('apologize', 'يعتذر', 'فعل', '/əˈpɑːlədʒaɪz/', 'You should apologize to her immediately.', 'ينبغي أن تعتذر لها فوراً.'),
            V('lottery', 'يانصيب', 'اسم', '/ˈlɑːtəri/', 'If I won the lottery, I would help my family.', 'لو فزت باليانصيب لساعدت أسرتي.'),
            V('dream', 'حلم / يحلم', 'اسم / فعل', '/driːm/', 'Her dream is to open a small bakery.', 'حلمها أن تفتح مخبزاً صغيراً.'),
            V('rich', 'غني', 'صفة', '/rɪtʃ/', 'He became rich after starting his own company.', 'أصبح غنياً بعد أن بدأ شركته الخاصة.'),
            V('choice', 'خيار / اختيار', 'اسم', '/tʃɔɪs/', 'You have two choices: stay or leave.', 'لديك خياران: البقاء أو الرحيل.'),
            V('advice', 'نصيحة', 'اسم', '/ədˈvaɪs/', 'If I were you, I would take his advice.', 'لو كنت مكانك لأخذت بنصيحته.')
          ],
          grammar: [
            G('الشرط الثاني والفرق بينه وبين الشرط الأول', 'The Second Conditional vs. The First Conditional', [
              'الشرط الثاني يصف موقفاً خيالياً أو غير محتمل في الحاضر أو المستقبل: If + past simple, would/could/might + infinitive. والماضي هنا لا يعني الماضي، بل يدل على البعد عن الواقع (Unreal Past): If I knew his number, I would call him (لكنني لا أعرفه).',
              'في المقابل، الشرط الأول يصف موقفاً واقعياً محتملاً: If + present simple, will + infinitive: If I find his number, I will call him. لاحظ الفرق: الشرط الأول احتمال حقيقي، والشرط الثاني خيال أو افتراض بعيد.',
              'في الشرط الثاني نستخدم were مع جميع الضمائر، خصوصاً في عبارة النصيحة If I were you, I would...، ولا نستخدم will ولا would في جملة الشرط بعد if.'
            ], [
              E('If it rains tomorrow, we will stay at home.', 'لو أمطرت غداً سنبقى في المنزل.', 'شرط أول: احتمال واقعي'),
              E('If it rained tomorrow, we would stay at home.', 'لو أمطرت غداً (افتراضاً) لبقينا في المنزل.', 'شرط ثانٍ: افتراض غير مرجّح'),
              E('If I were you, I would talk to the manager.', 'لو كنت مكانك لتحدثت إلى المدير.', 'صيغة النصيحة: If I were you, I would...')
            ])
          ],
          mistakes: [
            M('If I would have more money, I would travel.', 'If I had more money, I would travel.', 'لا نستخدم would بعد if في الشرط الثاني؛ جملة الشرط تكون في الماضي البسيط: If I had...'),
            M('If I was you, I will apologize.', 'If I were you, I would apologize.', 'الصيغة الصحيحة للنصيحة هي If I were you, I would + مصدر.'),
            M('If she would study, she would pass.', 'If she studied, she would pass.', 'بعد if نستخدم الماضي البسيط (studied) لا would، أما جواب الشرط فيأتي بـ would + مصدر.')
          ],
          dialogues: [
            DLG('مأزق وظيفي: طلب نصيحة', 'طارق يفكر في ترك وظيفته لبدء مشروعه الخاص ويستشير صديقه.', [
              ['طارق', "I'm thinking of leaving my job to start my own business.", 'أفكر في ترك وظيفتي لبدء مشروعي الخاص.'],
              ['يوسف', "That's a big step. What would you do if you failed?", 'هذه خطوة كبيرة. ماذا ستفعل لو فشلت؟'],
              ['طارق', 'If I failed, I would look for another job, I suppose.', 'لو فشلت، أعتقد أنني سأبحث عن وظيفة أخرى.'],
              ['يوسف', 'Do you have enough savings?', 'هل لديك مدخرات كافية؟'],
              ['طارق', 'Not really. If I had more money, I could start without borrowing.', 'ليس تماماً. لو كان لديّ مال أكثر لاستطعت البدء دون اقتراض.'],
              ['يوسف', 'If I were you, I would keep my job and start the business part-time.', 'لو كنت مكانك لأبقيت على وظيفتي وبدأت المشروع بدوام جزئي.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: If I ____ more time, I would visit my grandparents every week.', ['have', 'had', 'will have', 'would have'], 1, 'الشرط الثاني يستخدم الماضي البسيط بعد if: If I had...، والجواب would + مصدر.'),
            X.mcq('vocabulary', 'ما معنى «afford» في: We can\'t afford a new car؟', ['نحتاج', 'نستطيع تحمّل تكلفة', 'نفضّل', 'نبيع'], 1, 'afford = يستطيع تحمّل تكلفة شيء مادياً.'),
            X.fill('grammar', 'أكمل بفعل be بالشكل الصحيح:', 'If I ____ you, I would accept the offer.', 'were', 'في صيغة النصيحة If I were you نستخدم were مع I.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['If', 'I', 'had', 'a', 'million', 'dollars,', 'I', 'would', 'travel.'], 'الترتيب: جملة شرط بالماضي البسيط + جملة جواب بـ would + مصدر.'),
            X.translate('ترجم إلى الإنجليزية: «لو كنت مكانك لاعتذرت لها.»', 'If I were you, I would apologize to her.', 'صيغة النصيحة: If I were you, I would + مصدر.', ['If I were you, I would apologise to her.', "If I were you, I'd apologize to her."]),
            X.listen('استمع وحدد نوع الشرط:', 'If it rained tomorrow, we would stay at home.', ['شرط أول (احتمال واقعي)', 'شرط ثانٍ (افتراض غير واقعي)', 'أمر مباشر', 'طلب مهذب'], 1, 'استخدم المتحدث الماضي البسيط rained مع would stay، فهذا شرط ثانٍ عن موقف افتراضي.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'If I would have more money, I would travel.', 'If I had more money, I would travel.', 'لا نستخدم would في جملة الشرط بعد if، بل الماضي البسيط: If I had...'),
            X.writing('اكتب جملتين أو ثلاث جمل عما ستفعله لو كان لديك أسبوع إجازة إضافي، مستخدماً الشرط الثاني.', 14, ['had', 'would', 'could'], 'If I had an extra week of holiday, I would visit my grandparents in the countryside. I could also read more books and relax by the sea.', 'استخدمنا had بعد if، و would visit و could read في جواب الشرط.'),
            X.speaking('ردّد الجملة التالية مع التركيز على النغمة والوقف الصحيحين:', 'If I were you, I would apologize and explain everything.', 'انطق If I were you /ɪf aɪ wər juː/ بسرعة واحدة، ثم خذ نفساً قصيراً قبل جواب الشرط I would apologize.')
          ],
          homework: 'اكتب خمس جمل شرطية من النوع الثاني عن حياتك: ماذا ستفعل لو كنت غنياً، أو لو سكنت في مدينة أخرى، أو لو كنت مكان شخص تعرفه؟ قبل الدرس التالي: راجع التصريف الثالث للأفعال المنتظمة والشاذة.'
        }),

        L('الشرط الثالث و wish / if only', 'Third Conditional & Wish / If Only', {
          objectives: [
            'تكوين الشرط الثالث: If + past perfect, would have + past participle للتعبير عن الندم على الماضي.',
            'التمييز بين الشرط الثالث والشرط المختلط (If I had studied medicine, I would be a doctor now).',
            'استخدام wish + past simple للحاضر، وwish + past perfect للماضي، وwish + would للتعبير عن الانزعاج.',
            'استخدام if only للتوكيد العاطفي القوي في التمني والندم.'
          ],
          sections: [
            S('الندم على الماضي: If + had + التصريف الثالث', [
              'نستخدم الشرط الثالث (Third Conditional) للتحدث عن الماضي الذي لا يمكن تغييره والتعبير عن الندم أو النقد: If I had left earlier, I would have caught the train. والتركيب: If + فاعل + had + التصريف الثالث، فاعل + would have + التصريف الثالث. ويمكن استعمال could have أو might have بدلاً من would have.',
              'أما الشرط المختلط (Mixed Conditional) فيمزج ماضياً لم يحدث بنتيجة في الحاضر: If I had studied medicine, I would be a doctor now (دراسة في الماضي ← نتيجة حالية). لاحظ أن جواب الشرط هنا مضارع (would be) لأن النتيجة في الحاضر.',
              'ونستخدم wish (و if only للتوكيد) بثلاث طرق: wish + الماضي البسيط للتمني في الحاضر (I wish I had more time)، و wish + الماضي التام للندم على الماضي (I wish I had studied harder)، و wish + would للتعبير عن الانزعاج من سلوك متكرر (I wish people wouldn\'t park here).'
            ]),
            S('قصة قصيرة: اليوم الذي فاتتني فيه الطائرة', [
              "If I had left home twenty minutes earlier, I would not have missed my flight to Istanbul. I had wasted too much time looking for my passport, and I realized at the airport that I had forgotten my tickets. I wish I had checked everything the night before. If I had packed my bag properly, I would be in Istanbul now instead of waiting here. I admitted my mistake and promised myself: \"If only I were more organized!\"",
              'لو كنت غادرت المنزل قبل عشرين دقيقة لما فاتتني طائرتي إلى إسطنبول. لقد أضعت وقتاً طويلاً في البحث عن جواز سفري، وأدركت في المطار أنني نسيت تذاكري. كنت أتمنى لو كنت قد راجعت كل شيء ليلة أمس. لو كنت حزمت حقيبتي بشكل صحيح لكنت الآن في إسطنبول بدلاً من الانتظار هنا. اعترفت بخطئي ووعدت نفسي: «يا ليتني كنت أكثر تنظيماً!»',
              'لاحظ: If I had left... would not have missed شرط ثالث عن الماضي، أما If I had packed... I would be in Istanbul now فشرط مختلط: سبب في الماضي ونتيجة في الحاضر. و I wish I had checked تعبّر عن الندم على ما لم يحدث.'
            ])
          ],
          examples: [
            E('If I had set an alarm, I would not have missed the flight.', 'لو كنت ضبطت المنبه لما فاتتني الرحلة.', 'شرط ثالث: had + تصريف ثالث ← would have + تصريف ثالث'),
            E('If she had accepted the job, she would have moved to Dubai.', 'لو كانت قبلت الوظيفة لانتقلت إلى دبي.', 'الندم على قرار في الماضي'),
            E('If I had studied medicine, I would be a doctor now.', 'لو كنت درست الطب لكنت طبيباً الآن.', 'شرط مختلط: ماضٍ ← نتيجة في الحاضر'),
            E('I wish I had known about the traffic before I left.', 'يا ليتني كنت أعلم بالزحام قبل أن أغادر.', 'wish + past perfect للندم على الماضي'),
            E('I wish people would not use their phones during the movie.', 'يا ليت الناس لا يستخدمون هواتفهم أثناء الفيلم.', 'wish + would للانزعاج من سلوك متكرر')
          ],
          pron: [
            P('regret', '/rɪˈɡret/', 'رِجريت', 'النبر على المقطع الثاني، والحرف g يُنطق /ɡ/ صريحاً'),
            P('realize', '/ˈriːəlaɪz/', 'ريالايز', 'في الإنجليزية الأمريكية تُنطق /ˈriːəlaɪz/، وتُكتب realise بالبريطانية'),
            P('opportunity', '/ˌɑːpərˈtuːnəti/', 'أپَرتُونَتي', 'النبر على المقطع قبل الأخير /tuː/، والأجزاء الخمسة تُنطق بسرعة'),
            P('waste', '/weɪst/', 'ويست', 'تبدأ بصوت /w/ ثم /eɪ/، وتنتهي بـ /st/؛ لا تخلطها بـ vast'),
            P('admit', '/ədˈmɪt/', 'أَدْميت', 'النبر على المقطع الثاني، و -ed في admitted تُنطق /ɪd/')
          ],
          vocab: [
            V('regret', 'يندم / يأسف', 'فعل / اسم', '/rɪˈɡret/', 'You will regret not taking that opportunity.', 'ستندم على عدم اغتنام تلك الفرصة.'),
            V('miss', 'يفوته / يفتقد', 'فعل', '/mɪs/', 'I missed the last bus by two minutes.', 'فاتتني الحافلة الأخيرة بدقيقتين.'),
            V('realize', 'يدرك', 'فعل', '/ˈriːəlaɪz/', "I didn't realize how late it was.", 'لم أدرك كم كان الوقت متأخراً.'),
            V('admit', 'يعترف', 'فعل', '/ədˈmɪt/', 'He admitted that he had forgotten the meeting.', 'اعترف بأنه نسي الاجتماع.'),
            V('allow', 'يسمح', 'فعل', '/əˈlaʊ/', 'My parents allowed me to travel alone.', 'سمح لي والداي بالسفر وحدي.'),
            V('prepare', 'يُعِدّ / يحضّر', 'فعل', '/prɪˈper/', 'If I had prepared better, I would have passed.', 'لو كنت أعددت جيداً لنجحت.'),
            V('waste', 'يهدر / يضيّع', 'فعل', '/weɪst/', "Don't waste your time on things you can't change.", 'لا تهدر وقتك في أشياء لا تستطيع تغييرها.'),
            V('opportunity', 'فرصة', 'اسم', '/ˌɑːpərˈtuːnəti/', 'She got a great opportunity to study abroad.', 'حصلت على فرصة رائعة للدراسة في الخارج.')
          ],
          grammar: [
            G('الشرط الثالث والشرط المختلط و wish', 'Third Conditional, Mixed Conditionals & Wish', [
              'الشرط الثالث يعبّر عن ماضٍ مستحيل التغيير: If + had + past participle, would have + past participle. مثال: If they had invited me, I would have gone. وغالباً يُستخدم للندم أو لانتقاد ما حدث: If you had told me, I could have helped you.',
              'الشرط المختلط يربط سبباً في الماضي بنتيجة في الحاضر: If I had taken your advice, I would not be in trouble now. وكذلك العكس: If I were more patient, I would not have argued with him yesterday.',
              'wish + past simple تعني تمنياً في الحاضر (I wish I spoke Spanish)، و wish + past perfect تعني ندماً على الماضي (I wish I had bought that house)، و wish + would تعني انزعاجاً من شيء يتكرر أو من شخص آخر (I wish it would stop raining). و if only تعطي المعنى نفسه بتوكيد أقوى.'
            ], [
              E('If we had booked earlier, we would have paid less.', 'لو حجزنا مبكراً لدفعنا أقل.', 'شرط ثالث: الندم على ما لم يحدث'),
              E('I wish I had accepted their offer.', 'يا ليتني كنت قبلت عرضهم.', 'wish + past perfect للندم على الماضي'),
              E('She wishes she could speak Japanese fluently.', 'تتمنى لو كانت تستطيع التحدث باليابانية بطلاقة.', 'wish + could للتمني في الحاضر')
            ])
          ],
          mistakes: [
            M("If I would have left earlier, I wouldn't miss the flight.", "If I had left earlier, I wouldn't have missed the flight.", 'في الشرط الثالث نستخدم had + التصريف الثالث بعد if، و would have + التصريف الثالث في الجواب.'),
            M('I wish I would have known.', 'I wish I had known.', 'للندم على الماضي نستخدم wish + had + التصريف الثالث، لا would have.'),
            M('I wish I can speak French.', 'I wish I could speak French.', 'بعد wish للتمني في الحاضر نستخدم الماضي البسيط (could) لا المضارع (can).')
          ],
          dialogues: [
            DLG('فرصة فائتة', 'هدى ووالدها يتحدثان عن فرصة عمل في الخارج رفضتها هدى قبل عام.', [
              ['الأب', "You look upset today. What's wrong?", 'تبدين منزعجة اليوم. ما الأمر؟'],
              ['هدى', 'I regret refusing that job offer in London last year.', 'أندم على رفض عرض العمل ذلك في لندن العام الماضي.'],
              ['الأب', 'If you had accepted it, you would have lived abroad.', 'لو كنت قبلت به لكنت عشت في الخارج.'],
              ['هدى', 'I know. If I had known how hard it is to find a job now, I would have said yes.', 'أعلم. لو كنت علمت كم يصعب إيجاد وظيفة الآن لقلت نعم.'],
              ['الأب', 'I wish you had talked to me before saying no.', 'يا ليتك كنت تحدثت معي قبل أن تقولي لا.'],
              ['هدى', 'If only I could go back and change my decision!', 'يا ليتني أستطيع العودة وتغيير قراري!']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: If I ____ earlier, I would have caught the bus.', ['left', 'had left', 'would leave', 'would have left'], 1, 'في الشرط الثالث نستخدم had + التصريف الثالث بعد if: If I had left...'),
            X.mcq('vocabulary', 'ما معنى «opportunity»؟', ['ندم', 'فرصة', 'قرار', 'عقبة'], 1, 'opportunity = فرصة مناسبة للقيام بشيء ما.'),
            X.fill('grammar', 'أكمل بالتصريف الصحيح للفعل بين القوسين:', 'I wish I ____ (know) the answer yesterday.', 'had known', 'wish + had + التصريف الثالث للتعبير عن الندم على الماضي.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['I', 'wish', 'I', 'had', 'prepared', 'better', 'for', 'the', 'exam.'], 'الترتيب: I wish + فاعل + had + التصريف الثالث للتعبير عن الندم على الماضي.'),
            X.translate('ترجم إلى الإنجليزية: «لو كنت درست الطب لكنت طبيباً الآن.»', 'If I had studied medicine, I would be a doctor now.', 'شرط مختلط: had + التصريف الثالث للماضي، و would be للنتيجة في الحاضر.', ['If I had studied medicine, I would be a doctor today.']),
            X.listen('استمع وحدد المعنى المقصود بالجملة:', 'I wish I had accepted their offer.', ['تمنٍّ في الحاضر', 'ندم على الماضي', 'انزعاج من سلوك الآخرين', 'شرط واقعي محتمل'], 1, 'wish + had + التصريف الثالث تعني الندم على شيء لم نفعله في الماضي.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'I wish I would have known about the meeting.', 'I wish I had known about the meeting.', 'للندم على الماضي نستخدم wish + had + التصريف الثالث، لا would have.'),
            X.writing('اكتب جملتين أو ثلاث جمل عن قرار اتخذته في الماضي وتندم عليه، مستخدماً الشرط الثالث و wish.', 14, ['wish', 'had', 'would'], 'I wish I had studied harder at school. If I had worked more, I would have entered a better university, and I would have a better job today.', 'استخدمنا wish + had + studied للندم، و If I had worked... I would have entered... للشرط الثالث، و would have في جواب الشرط.'),
            X.speaking('ردّد الجملة التالية مع التركيز على نطق had و would have:', 'If I had left earlier, I would have caught the flight.', 'اختصر would have إلى /wʊdəv/ في الكلام الطبيعي، مع الحفاظ على وضوح had /hæd/.')
          ],
          homework: 'اكتب فقرة من 4 إلى 5 أسطر عن موقف فاتك فيه شيء مهم (رحلة، مقابلة، فرصة)، مستخدماً الشرط الثالث وجملة wish واحدة على الأقل. قبل الدرس التالي: اجمع ثلاث إحصاءات أو أرقام عن موضوع يهمك للاستعداد لدرس النقاش.'
        })
      ]
    },

    /* ================= b2-t4: النقاش والعرض الأكاديمي ================= */
    {
      id: 'b2-t4', slug: 'debate-presentations', icon: 'grad', color: '#CA8A04',
      ar: 'النقاش والعرض الأكاديمي', en: 'Debate & Academic Presentations',
      desc: 'بناء الحجة والاستشهاد بالإحصاءات، والتعبير عن الاتفاق والاختلاف المهذب، وتنظيم عرض تقديمي بلغة أكاديمية ووصف الرسوم البيانية.',
      lessons: [
        L('لغة النقاش وبناء الحجة', 'Debate Language & Building Arguments', {
          objectives: [
            'تنظيم الحجة باستخدام أدوات الربط والعرض: Firstly, Moreover, On the other hand, Therefore, To sum up.',
            'التعبير عن الرأي بلغة حذرة (Hedging) مثل It seems that و Research suggests و may/might.',
            'الاختلاف مع الآخرين بأسلوب مهذب وتقديم حجة مضادة متوازنة (While it is true that..., nevertheless...).',
            'الاستشهاد بالأدلة والإحصاءات لدعم الموقف واستخلاص النتيجة.'
          ],
          sections: [
            S('بناء الحجة: من الفكرة إلى الدليل إلى النتيجة', [
              'في النقاش المنظم (Debate) لا يكفي أن نذكر رأياً، بل نبني حجة (Argument) من ثلاثة أركان: الفكرة الرئيسة، ثم الدليل أو الإحصائية (Evidence)، ثم النتيجة. ونستخدم أدوات العرض والربط: Firstly / First of all لعرض الحجة الأولى، و Moreover / In addition / Furthermore لإضافة حجة مؤيدة، و However / On the other hand / In contrast لعرض الجانب الآخر، و Therefore / As a result / Consequently للنتيجة، و To sum up / In conclusion للختام.',
              'في اللغة الأكاديمية نتحاشى الجزم المطلق ونستخدم أسلوب التحوّط (Hedging): It seems that... / It appears that... / Research suggests that... / According to recent studies... مع الأفعال الناقصة may, might, could. فبدلاً من «Social media destroys education» الأفضل: «Some studies suggest that social media may affect students\' concentration».',
              'وللاختلاف المهذب لا نهاجم المتحدث بل نختلف مع فكرته: I see your point, but... / I\'m afraid I disagree / That may be true; however... ولتقديم حجة مضادة متوازنة نستخدم: While it is true that..., nevertheless... / Admittedly..., but... ولا نجمع بين Although و but في الجملة نفسها.'
            ]),
            S('قصة قصيرة: نادي المناظرة', [
              "Last Thursday, our school debate club discussed whether schools should ban mobile phones. Sara opened the debate: \"Firstly, phones can be a big distraction in class. Moreover, research suggests that students who use them during lessons may score lower in exams.\" Omar disagreed politely: \"I see your point, but phones can also be useful learning tools. For example, students can look up information quickly.\" Sara replied: \"While it is true that phones have educational benefits, nevertheless they should be switched off during lessons. Therefore, we conclude that a ban during class is the best solution.\"",
              'الخميس الماضي ناقش نادي المناظرة في مدرستنا ما إذا كان ينبغي للمدارس منع الهواتف المحمولة. افتتحت سارة النقاش: «أولاً، قد تكون الهواتف مصدر تشتيت كبير في الصف. علاوة على ذلك، تشير الأبحاث إلى أن الطلاب الذين يستخدمونها أثناء الدروس قد يحصلون على درجات أقل في الاختبارات». اعترض عمر بأدب: «أتفهم وجهة نظرك، لكن الهواتف قد تكون أيضاً أدوات تعلم مفيدة؛ فمثلاً يستطيع الطلاب البحث عن المعلومات بسرعة». ردّت سارة: «صحيح أن للهواتف فوائد تعليمية، ومع ذلك ينبغي إغلاقها أثناء الدروس. لذلك نستنتج أن منعها أثناء الحصة هو الحل الأفضل».',
              'لاحظ: الأدوات Firstly و Moreover و Therefore رتّبت الحجة، و may و suggests خففتا الجزم، و I see your point, but... أسلوب مهذب للاختلاف، و While it is true that... nevertheless... قدّمت حجة مضادة متوازنة.'
            ])
          ],
          examples: [
            E('Firstly, regular exercise improves heart health.', 'أولاً، الرياضة المنتظمة تحسّن صحة القلب.', 'عرض الحجة الأولى'),
            E('Research suggests that sleep may improve memory.', 'تشير الأبحاث إلى أن النوم قد يحسّن الذاكرة.', 'أسلوب التحوّط: suggests + may'),
            E('I see your point, but we cannot ignore the cost.', 'أتفهم وجهة نظرك، لكن لا يمكننا تجاهل التكلفة.', 'اختلاف مهذب'),
            E('While it is true that online courses are convenient, nevertheless they require strong self-discipline.', 'صحيح أن الدورات عبر الإنترنت مريحة، ومع ذلك فهي تتطلب انضباطاً ذاتياً قوياً.', 'حجة مضادة متوازنة'),
            E('To sum up, the benefits outweigh the drawbacks.', 'خلاصة القول، الفوائد تفوق السلبيات.', 'الخاتمة والخلاصة')
          ],
          pron: [
            P('evidence', '/ˈevɪdəns/', 'إڤيدَنس', 'النبر على المقطع الأول، والحرف c يُنطق /s/؛ وهو اسم غير معدود فلا نقول evidences'),
            P('therefore', '/ˈðerfɔːr/', 'ذيرفور', 'تبدأ بصوت /ð/ المجهور مثل this، والنبر على المقطع الأول'),
            P('moreover', '/ˌmɔːrˈoʊvər/', 'مورأوڤَر', 'النبر الرئيس على المقطع الأخير /oʊ/، ومعناها «علاوة على ذلك»'),
            P('contrast', '/ˈkɑːntræst/', 'كانتراست', 'اسم النبر على المقطع الأول؛ أما الفعل contrast فالنبر على الثاني /kənˈtræst/'),
            P('argue', '/ˈɑːrɡjuː/', 'آرجيو', 'النبر على المقطع الأول، والـ u تُنطق /juː/، والحرف g صامت بعد الـ r')
          ],
          vocab: [
            V('evidence', 'دليل / أدلة', 'اسم', '/ˈevɪdəns/', 'There is strong evidence that regular reading improves vocabulary.', 'هناك أدلة قوية على أن القراءة المنتظمة تنمّي المفردات.'),
            V('therefore', 'لذلك', 'ظرف ربط', '/ˈðerfɔːr/', 'The plan is too expensive; therefore, we rejected it.', 'الخطة مكلفة جداً؛ لذلك رفضناها.'),
            V('moreover', 'علاوة على ذلك', 'ظرف ربط', '/ˌmɔːrˈoʊvər/', 'The hotel is clean; moreover, it is close to the beach.', 'الفندق نظيف؛ علاوة على ذلك فهو قريب من الشاطئ.'),
            V('contrast', 'تناقض / تباين', 'اسم', '/ˈkɑːntræst/', 'In contrast to last year, sales have increased.', 'على النقيض من العام الماضي، ارتفعت المبيعات.'),
            V('argue', 'يجادل / يرى', 'فعل', '/ˈɑːrɡjuː/', 'Some people argue that homework should be reduced.', 'يرى بعض الناس أنه ينبغي تقليل الواجبات المنزلية.'),
            V('benefit', 'فائدة / منفعة', 'اسم', '/ˈbenɪfɪt/', 'One major benefit of cycling is better health.', 'إحدى الفوائد الكبرى لركوب الدراجة هي صحة أفضل.'),
            V('drawback', 'عيب / سلبية', 'اسم', '/ˈdrɔːbæk/', 'The main drawback of the plan is its high cost.', 'العيب الرئيس للخطة هو تكلفتها العالية.'),
            V('conclude', 'يستنتج / يخلص إلى', 'فعل', '/kənˈkluːd/', 'We can conclude that the policy has worked.', 'يمكننا أن نستنتج أن السياسة قد نجحت.')
          ],
          grammar: [
            G('أدوات الربط وأسلوب التحوّط في النقاش', 'Discourse Markers & Hedging in Debate', [
              'أدوات الربط (Linking words) هي هيكل الحجة: لإضافة فكرة Moreover / In addition / Furthermore، وللتعارض However / On the other hand / In contrast، وللسبب والنتيجة Therefore / As a result / Consequently، وللختام To sum up / In conclusion. وتوضع غالباً في بداية الجملة وتليها فاصلة.',
              'قاعدة مهمة: Although / Though / Even though تأتي في بداية الجملة أو وسطها ولا تُستخدم معها but: Although it was raining, we went out (وليس Although it was raining, but we went out). أما Despite / In spite of فيأتي بعدهما اسم أو -ing: Despite the rain, we went out.',
              'أسلوب التحوّط (Hedging) يجعل الرأي أكثر علمية وأقل عرضة للنقد: It seems/appears that...، و Research suggests that...، و It could/may/might be that...، و According to... وتُستخدم معها أفعال ناقصة مثل may, might, could. وللتعبير عن الرأي: In my view / In my opinion / I believe that... (وليس According to me).'
            ], [
              E('Although the task was difficult, we finished it on time.', 'رغم أن المهمة كانت صعبة، أنهيناها في الموعد.', 'Although بدون but'),
              E('Despite the heavy rain, the match continued.', 'رغم المطر الغزير استمرت المباراة.', 'Despite + اسم'),
              E('It seems that the new policy may reduce traffic.', 'يبدو أن السياسة الجديدة قد تقلل الزحام.', 'Hedging: It seems that + may')
            ])
          ],
          mistakes: [
            M('Although it was raining, but we went out.', 'Although it was raining, we went out.', 'لا تُجمع Although مع but في الجملة نفسها؛ إما Although وحدها أو but وحدها.'),
            M('In the other hand, online courses are cheaper.', 'On the other hand, online courses are cheaper.', 'التعبير الصحيح هو On the other hand (بحرف الجر on).'),
            M('According to me, homework is necessary.', 'In my view, homework is necessary.', 'According to تُستخدم لنقل رأي مصدر آخر (According to the report)، ولرأيك الشخصي قل In my view / In my opinion.')
          ],
          dialogues: [
            DLG('مناظرة منظمة حول وسائل التواصل الاجتماعي', 'فريقان في حصة الإنجليزية يناقشان أثر وسائل التواصل الاجتماعي على الشباب.', [
              ['المعلمة', 'The topic today is: Does social media do more harm than good? Layla, please start.', 'موضوعنا اليوم: هل تضر وسائل التواصل الاجتماعي أكثر مما تنفع؟ ليلى، ابدئي من فضلك.'],
              ['ليلى', 'Firstly, social media may cause anxiety among teenagers. Moreover, it often distracts students from their studies.', 'أولاً، قد تسبب وسائل التواصل الاجتماعي القلق لدى المراهقين. علاوة على ذلك، غالباً ما تشتت الطلاب عن دراستهم.'],
              ['المعلمة', 'Thank you, Layla. Faisal, what is your response?', 'شكراً يا ليلى. فيصل، ما ردّك؟'],
              ['فيصل', 'I see your point, but social media also helps young people stay connected and learn new skills.', 'أتفهم وجهة نظرك، لكن وسائل التواصل تساعد الشباب أيضاً على البقاء على تواصل وتعلّم مهارات جديدة.'],
              ['ليلى', 'While it is true that it connects people, nevertheless it can spread false information very quickly.', 'صحيح أنها تربط الناس، ومع ذلك يمكنها نشر معلومات كاذبة بسرعة كبيرة.'],
              ['المعلمة', 'To sum up, the key is to use social media wisely. Thank you!', 'خلاصة القول، المفتاح هو استخدام وسائل التواصل بحكمة. شكراً لكما!']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أي جملة صحيحة من حيث أدوات الربط؟', ['Although it was late, but we continued.', 'Although it was late, we continued.', 'Although it was late, however we continued.', 'Although it was late, so we continued.'], 1, 'بعد Although لا نستخدم but ولا however؛ تكفي Although وحدها لربط الجملتين.'),
            X.mcq('vocabulary', 'أي كلمة تعني «عيب أو سلبية»؟', ['benefit', 'evidence', 'drawback', 'contrast'], 2, 'drawback = عيب أو سلبية، أما benefit = فائدة، و evidence = دليل.'),
            X.fill('vocabulary', 'أكمل بأداة الربط المناسبة للنتيجة:', 'The plan was too expensive; ____, we rejected it.', 'therefore', 'therefore = لذلك، وتُستخدم لإبراز النتيجة مع فاصلة بعدها.', ['consequently', 'as a result']),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['Firstly,', 'social', 'media', 'may', 'cause', 'anxiety', 'among', 'teenagers.'], 'الترتيب: أداة العرض Firstly, + فاعل + فعل ناقص may + مصدر + المفعول.'),
            X.translate('ترجم إلى الإنجليزية: «تشير الأبحاث إلى أن النوم قد يحسّن الذاكرة.»', 'Research suggests that sleep may improve memory.', 'استخدمنا أسلوب التحوّط: suggests that + may + مصدر.', ['Research suggests that sleep might improve memory.', 'Research suggests that sleep can improve memory.', 'Research suggests that sleep could improve memory.']),
            X.listen('استمع وحدد نوع الأداء الذي تؤديه العبارة:', 'I see your point, but we cannot ignore the cost.', ['موافقة كاملة', 'اختلاف مهذب', 'عرض الحجة الأولى', 'خاتمة النقاش'], 1, 'عبارة I see your point, but... تعترف برأي المتحدث ثم تختلف معه بأدب.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'In the other hand, distance learning is cheaper.', 'On the other hand, distance learning is cheaper.', 'التعبير الصحيح هو On the other hand لا In the other hand.'),
            X.writing('اكتب جملتين أو ثلاث جمل تعبّر فيها عن رأيك في الدراسة عن بُعد، مستخدماً أداة ربط وأسلوب تحوّط واحداً على الأقل.', 14, ['although', 'may', 'however'], 'Although online learning is flexible, it may be difficult for some students. However, it saves time and money, so I believe it is a good choice for many people.', 'استخدمنا Although بدون but، و may للتحوّط، و However للتعارض.'),
            X.speaking('ردّد العبارة التالية بنبرة مهذبة وواثقة:', 'I see your point; however, research suggests that the opposite may be true.', 'خذ وقفة قصيرة بعد your point، ثم قل however بنبرة هادئة دون رفع الصوت.')
          ],
          homework: 'اختر موضوعاً مثيراً للجدل (مثل التعليم الإلكتروني أو السيارات الكهربائية)، واكتب فقرة من 6 أسطر تعرض فيها حجتين مؤيدتين وحجة معارضة وخلاصة، مستخدماً Firstly, Moreover, On the other hand, Therefore, To sum up. قبل الدرس التالي: ابحث عن رسم بياني بسيط واستعد لوصفه.'
        }),

        L('العروض التقديمية والكتابة الأكاديمية', 'Presentations & Academic Writing', {
          objectives: [
            'تنظيم العرض التقديمي إلى مقدمة وخطة وموضوع رئيسي وخاتمة وأسئلة.',
            'استخدام عبارات العرض التقديمي والانتقال بين أجزائه بسلاسة (Today I\'m going to talk about..., This brings me to...).',
            'وصف الرسوم البيانية والاتجاهات بدقة (increase, decrease, rise, fall, remain stable, peak) والتمييز بين rise by و rise to.',
            'الالتزام بالأسلوب الأكاديمي الرسمي: تجنّب الاختصارات، واستخدام المبني للمجهول واللغة الحذرة.'
          ],
          sections: [
            S('هيكل العرض التقديمي: من المقدمة إلى الأسئلة', [
              'العرض التقديمي الناجح (Presentation) يبدأ بهيكل واضح: المقدمة (Introduction) وفيها تحية الجمهور وتقديم الموضوع: Good morning, everyone. Today I\'m going to talk about... ثم خطة العرض (Outline): I have divided my presentation into three parts. ثم المتن (Body) حيث تعرض كل فكرة في فقرة مستقلة مع الانتقال بينها: Firstly... / This brings me to... / Now let\'s turn to... وأخيراً الخاتمة (Conclusion): To conclude / In summary... ثم الأسئلة: Thank you for your attention. Are there any questions?',
              'لوصف الرسوم البيانية (Charts/Graphs) نبدأ بعبارة: As the chart shows, ... / According to the graph, ... ثم نذكر الاتجاه: increase / rise / grow (ارتفاع) أو decrease / fall / drop (انخفاض) أو remain stable / stay the same (ثبات) أو reach a peak (يبلغ الذروة). ونميّز بدقة بين rise by + مقدار التغير (Sales rose by 20%) و rise to + القيمة النهائية (Sales rose to 500 units).',
              'الأسلوب الأكاديمي الرسمي يتجنب الاختصارات (do not بدلاً من don\'t، و it is بدلاً من it\'s) واللغة العامية، ويفضّل المبني للمجهول وأسلوب التحوّط (It can be seen that..., The data suggests that...)، ولا يبالغ في الجزم بكلمات مثل always أو never.'
            ]),
            S('قصة قصيرة: عرض الصف', [
              "On Monday, Nour gave a presentation about water consumption in her city. She began: \"Today I'm going to talk about how much water our city uses.\" Then she showed a chart and said: \"As the chart shows, water consumption rose by 15% between 2020 and 2024, and it peaked in the summer of 2023.\" She explained that the number of families remained stable, while the demand for water increased significantly. In her conclusion, she noted: \"The data suggests that we must use water more carefully.\" Finally, she said, \"Thank you for your attention. Are there any questions?\"",
              'يوم الاثنين قدّمت نور عرضاً عن استهلاك المياه في مدينتها. بدأت: «اليوم سأتحدث عن كمية المياه التي تستهلكها مدينتنا». ثم عرضت رسماً بيانياً وقالت: «كما يوضح الرسم، ارتفع استهلاك المياه بنسبة 15% بين عامي 2020 و2024، وبلغ الذروة في صيف 2023». وشرحت أن عدد الأسر بقي ثابتاً بينما ارتفع الطلب على المياه ارتفاعاً ملحوظاً. وفي خاتمتها أشارت: «تشير البيانات إلى أنه يجب علينا استخدام المياه بحذر أكبر». وأخيراً قالت: «شكراً على حسن استماعكم. هل من أسئلة؟»',
              'لاحظ: rose by 15% تعني أن مقدار الزيادة 15%، و peaked تعني بلغ الذروة، و remained stable تعني بقي ثابتاً، و The data suggests أسلوب حذر مناسب للعرض الأكاديمي.'
            ])
          ],
          examples: [
            E("Today I'm going to talk about renewable energy.", 'اليوم سأتحدث عن الطاقة المتجددة.', 'افتتاح العرض وتقديم الموضوع'),
            E('As the chart shows, sales rose by 20% last year.', 'كما يوضح الرسم البياني، ارتفعت المبيعات بنسبة 20% العام الماضي.', 'وصف اتجاه: rise by + نسبة'),
            E('The number of visitors rose to 5,000 in July.', 'ارتفع عدد الزوار إلى 5000 في يوليو.', 'rise to + القيمة النهائية'),
            E('Prices remained stable during the first quarter.', 'بقيت الأسعار مستقرة خلال الربع الأول.', 'remain stable = ثبات'),
            E('This brings me to my second point: the cost of the project.', 'وهذا يقودني إلى نقطتي الثانية: تكلفة المشروع.', 'الانتقال بين أجزاء العرض')
          ],
          pron: [
            P('chart', '/tʃɑːrt/', 'تشارت', 'تبدأ بصوت /tʃ/ مثل chair، والـ r واضحة في النطق الأمريكي'),
            P('increase', '/ɪnˈkriːs/', 'إنكريس', 'الفعل النبر على المقطع الثاني؛ أما الاسم increase فالنبر على الأول /ˈɪnkriːs/'),
            P('decrease', '/dɪˈkriːs/', 'ديكريس', 'الفعل النبر على المقطع الثاني، وهو عكس increase في المعنى'),
            P('significant', '/sɪɡˈnɪfɪkənt/', 'سيجنيفِكِنت', 'النبر على المقطع الثاني /nɪ/، ومعناها «ملحوظ / ذو دلالة»'),
            P('conclusion', '/kənˈkluːʒən/', 'كنكلوجن', 'النبر على المقطع الثاني /kluː/، والـ sion تُنطق /ʒən/ مثل vision')
          ],
          vocab: [
            V('chart', 'رسم بياني', 'اسم', '/tʃɑːrt/', 'The pie chart shows the market share of four companies.', 'يعرض المخطط الدائري حصة أربع شركات في السوق.'),
            V('increase', 'يزداد / ارتفاع', 'فعل / اسم', '/ɪnˈkriːs/', 'The demand for clean energy has increased rapidly.', 'ارتفع الطلب على الطاقة النظيفة بسرعة.'),
            V('decrease', 'ينخفض / انخفاض', 'فعل / اسم', '/dɪˈkriːs/', 'The birth rate decreased slightly last year.', 'انخفض معدل المواليد انخفاضاً طفيفاً العام الماضي.'),
            V('significant', 'ملحوظ / ذو دلالة', 'صفة', '/sɪɡˈnɪfɪkənt/', 'There was a significant rise in online sales.', 'كانت هناك زيادة ملحوظة في المبيعات عبر الإنترنت.'),
            V('conclusion', 'خاتمة / استنتاج', 'اسم', '/kənˈkluːʒən/', 'In conclusion, the project was a great success.', 'في الختام، كان المشروع نجاحاً كبيراً.'),
            V('overview', 'نظرة عامة', 'اسم', '/ˈoʊvərvjuː/', 'Let me begin with a brief overview of the topic.', 'دعوني أبدأ بنظرة عامة موجزة عن الموضوع.'),
            V('source', 'مصدر', 'اسم', '/sɔːrs/', 'You should always mention your sources in a report.', 'ينبغي أن تذكر مصادرك دائماً في التقرير.'),
            V('figure', 'رقم / شكل توضيحي', 'اسم', '/ˈfɪɡjər/', 'The figure below shows the population growth.', 'يوضح الشكل أدناه نمو السكان.')
          ],
          grammar: [
            G('لغة العرض الأكاديمي: الانتقالات والاتجاهات والأسلوب الرسمي', 'Academic Presentation Language: Signposting, Trends & Formality', [
              'عبارات العرض التقديمي (Signposting) تساعد المستمع على متابعة أفكارك: للبداية Today I\'m going to talk about... / I\'d like to begin by...، وللانتقال This brings me to... / Now let\'s turn to...، وللإشارة إلى الرسم As the chart shows... / According to the figures...، وللختام To conclude... / Thank you for your attention. Are there any questions?',
              'لوصف الاتجاهات نستخدم أفعالاً مثل increase, rise, grow, go up (ارتفاع) و decrease, fall, drop, go down (انخفاض) و remain stable, stay the same (ثبات) و peak (يبلغ الذروة). لاحظ الفرق: rise by + مقدار التغير (rose by 10%)، و rise to + القيمة النهائية (rose to 80%). ونقول: The number of students rose (وليس raised، لأن raise يحتاج مفعولاً به).',
              'في الكتابة الأكاديمية نتجنب الاختصارات (do not, it is, cannot) ونستخدم صيغة المبني للمجهول والتحوّط: It was found that... / The results suggest that... كما نستخدم الروابط الرسمية: furthermore, consequently, in addition, with regard to.'
            ], [
              E('The number of students rose by 10% in 2024.', 'ارتفع عدد الطلاب بنسبة 10% عام 2024.', 'rise by + مقدار التغير'),
              E('Unemployment fell to 4% at the end of the year.', 'انخفضت البطالة إلى 4% في نهاية العام.', 'fall to + القيمة النهائية'),
              E('It was found that regular reading improves writing skills.', 'وُجد أن القراءة المنتظمة تحسّن مهارات الكتابة.', 'أسلوب أكاديمي: مبني للمجهول + لغة حذرة')
            ])
          ],
          mistakes: [
            M('Sales increased of 20% last year.', 'Sales increased by 20% last year.', 'للتعبير عن مقدار التغير نستخدم by لا of: increased by 20%.'),
            M('The number of students raise every year.', 'The number of students rises every year.', 'raise فعل متعدٍ يحتاج مفعولاً به، أما rise فهو اللازم الذي يعني «يرتفع»: rises.'),
            M('As you can see in the graph, it shows a clear increase.', 'As the graph shows, there is a clear increase.', 'تركيب As you can see in the graph, it shows... يكرر الفكرة؛ والصيغ الأكاديمية الأفضل: As the graph shows, ... أو The graph shows a clear increase.')
          ],
          dialogues: [
            DLG('أسئلة بعد العرض التقديمي', 'بعد انتهاء عرض مايا عن الطاقة الشمسية يطرح الحضور أسئلتهم.', [
              ['مايا', 'Thank you for your attention. Are there any questions?', 'شكراً على حسن استماعكم. هل من أسئلة؟'],
              ['أستاذ خالد', 'Yes, thank you for the clear presentation. Could you explain the rise in costs in 2024?', 'نعم، شكراً على العرض الواضح. هل يمكنك توضيح ارتفاع التكاليف عام 2024؟'],
              ['مايا', 'Of course. As the second chart shows, costs rose by 12% because of the new solar panels.', 'بالطبع. كما يوضح الرسم الثاني، ارتفعت التكاليف بنسبة 12% بسبب الألواح الشمسية الجديدة.'],
              ['أستاذ خالد', 'I see. And what is your main conclusion?', 'فهمت. وما استنتاجك الرئيس؟'],
              ['مايا', 'The data suggests that solar energy will become cheaper than oil within ten years.', 'تشير البيانات إلى أن الطاقة الشمسية ستصبح أرخص من النفط خلال عشر سنوات.'],
              ['أستاذ خالد', 'Thank you. That was a very convincing answer.', 'شكراً لك. كانت إجابة مقنعة جداً.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: Sales increased ____ 15% in the second quarter.', ['to', 'by', 'of', 'for'], 1, 'للتعبير عن مقدار الزيادة نستخدم by: increased by 15%.'),
            X.mcq('vocabulary', 'ما معنى كلمة «significant»؟', ['طفيف', 'ملحوظ', 'ثابت', 'مؤقت'], 1, 'significant = ملحوظ أو ذو دلالة، وعكسه slight أو insignificant.'),
            X.fill('grammar', 'أكمل بالماضي البسيط الصحيح للفعل rise:', 'The number of visitors ____ to 5,000 last July.', 'rose', 'الماضي البسيط من rise هو rose، ويأتي بعده to + القيمة النهائية.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['As', 'the', 'chart', 'shows,', 'sales', 'rose', 'by', '20%.'], 'الترتيب: عبارة الإشارة إلى الرسم As the chart shows + فاعل + فعل + by + النسبة.'),
            X.translate('ترجم إلى الإنجليزية: «انخفضت المبيعات انخفاضاً ملحوظاً عام 2024.»', 'Sales decreased significantly in 2024.', 'نستخدم decreased + ظرف significantly لوصف الانخفاض.', ['Sales fell significantly in 2024.', 'Sales dropped significantly in 2024.']),
            X.listen('استمع وحدد ما الذي يوضحه الرسم البياني:', 'As the chart shows, water consumption peaked in July.', ['انخفاض الاستهلاك في يوليو', 'بلوغ الاستهلاك الذروة في يوليو', 'ثبات الاستهلاك طوال العام', 'ارتفاع الاستهلاك بنسبة 20%'], 1, 'peaked = بلغ الذروة، أي إن أعلى نقطة في الاستهلاك كانت في يوليو.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'Sales increased of 20% last year.', 'Sales increased by 20% last year.', 'نستخدم by للتعبير عن مقدار التغير: increased by 20%.'),
            X.writing('اكتب جملتين أو ثلاث جمل تصف فيها رسماً بيانياً افتراضياً لعدد مستخدمي الإنترنت في بلدك، مستخدماً rise by أو rise to وأسلوباً أكاديمياً.', 14, ['according', 'rose', 'shows'], 'According to the chart, the number of internet users rose to five million in 2024. The figure shows that usage increased by 30% in only three years.', 'استخدمنا According to للإشارة إلى المصدر، و rose to للقيمة النهائية، و shows للعرض، و increased by للمقدار.'),
            X.speaking('ردّد عبارة الانتقال والخاتمة التاليتين بنبرة واضحة وواثقة:', 'This brings me to my conclusion. Thank you for your attention. Are there any questions?', 'خذ وقفة قصيرة بعد conclusion، واخفض نبرتك قليلاً في نهاية السؤال لتكون مهذبة.')
          ],
          homework: 'حضّر مخططاً لعرض تقديمي مدته دقيقتان عن موضوع تختاره (البيئة، التعليم، التقنية)، واكتب افتتاحية وخاتمة وعبارتي انتقال، ثم قدّمه أمام أسرتك. قبل الاختبار النهائي للمستوى: راجع المبني للمجهول والكلام المنقول والشروط.'
        })
      ]
    }
  ]
};
