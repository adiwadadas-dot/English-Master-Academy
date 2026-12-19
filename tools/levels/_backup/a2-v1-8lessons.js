'use strict';
/* المستوى A2 — الأساسي (Elementary) */
const { S, E, V, P, G, M, DLG, L, X } = require('../helpers');

module.exports = {
  code: 'A2', ar: 'مستوى التواصل', en: 'Elementary', color: '#2563EB', order: 3,
  desc: 'التوسع في الأزمنة والمواقف: الماضي البسيط، المستقبل، المضارع المستمر والمضارع التام، ثم التواصل في المطعم والتسوق والسفر والاتجاهات.',
  tracks: [
    /* ================= a2-t1: الماضي البسيط ================= */
    {
      id: 'a2-t1', slug: 'past-simple', icon: 'clock', color: '#2563EB',
      ar: 'الماضي البسيط', en: 'The Past Simple',
      desc: 'الأفعال المنتظمة والشاذة، النفي والسؤال بـ did، والتعبير عن أحداث مكتملة في الماضي.',
      lessons: [
        L('الماضي البسيط: المنتظم والشاذ', 'Past Simple: Regular & Irregular Verbs', {
          objectives: [
            'تكوين الماضي البسيط للأفعال المنتظمة بإضافة -ed مع مراعاة قواعد الإملاء (played, studied, stopped, visited).',
            'حفظ تصريفات أشهر الأفعال الشاذة (go→went, see→saw, buy→bought, eat→ate, write→wrote) واستخدامها في الجمل.',
            'استخدام was/were للتعبير عن الحال والمكان في الماضي مع الضمائر المختلفة.',
            'التحدث عن أحداث مكتملة في الماضي باستخدام ظروف الزمن: yesterday, last night, two days ago, in 2010.'
          ],
          sections: [
            S('الماضي البسيط: متى نستخدمه وكيف نصرفه؟', [
              'نستخدم الماضي البسيط (Past Simple) للحديث عن حدث بدأ وانتهى في وقت محدد في الماضي، مثل: I visited my uncle yesterday. وغالباً يأتي مع ظروف زمن ماضية واضحة: yesterday (أمس)، last night (الليلة الماضية)، two days ago (قبل يومين)، last week (الأسبوع الماضي)، in 2010 (في عام 2010).',
              'الفعل المنتظم (Regular verb) يأخذ -ed في نهاية الماضي: play → played، visit → visited، want → wanted. وقواعد الإملاء ثلاث: إذا انتهى الفعل بحرف e نضيف d فقط (like → liked)، وإذا انتهى بصامت + y نقلب y إلى i ونضيف ed (study → studied)، وإذا انتهى بصامت + حركة + صامت نضاعف الصامت الأخير (stop → stopped).',
              'أما الفعل الشاذ (Irregular verb) فلا يتبع قاعدة ثابتة، بل يُحفظ كما هو: go → went، see → saw، have → had، do → did، buy → bought، come → came، eat → ate، write → wrote. والفعل في الماضي لا يتغير مع الفاعل. أما فعل الكينونة فله صيغتان: was مع I/He/She/It، و were مع You/We/They.'
            ]),
            S('قصة قصيرة: رحلة إلى المدينة القديمة', [
              'Last Friday, Omar visited the old city with his family. They went there by bus and saw the beautiful old market. His mother bought some spices, and they ate lunch at a small restaurant. In the evening, they were very tired, but they had a wonderful day.',
              'الجمعة الماضية، زار عمر المدينة القديمة مع عائلته. ذهبوا إلى هناك بالحافلة ورأوا السوق القديم الجميل. اشترت والدته بعض التوابل، وتناولوا الغداء في مطعم صغير. في المساء كانوا متعبين جداً، لكنهم قضوا يوماً رائعاً.',
              'لاحظ: visited و went و saw و bought و ate و were و had كلها أفعال في الماضي؛ استخدمنا -ed مع الفعل المنتظم visited، وحفظنا الأشكال الشاذة went و saw و bought و ate كما هي.'
            ])
          ],
          examples: [
            E('I visited my grandparents yesterday.', 'زرت جدّي وجدّتي أمس.', 'visited فعل منتظم + ظرف زمان ماضٍ'),
            E('She studied English for two hours last night.', 'درست الإنجليزية لمدة ساعتين الليلة الماضية.', 'study → studied (y ← i)'),
            E('We stopped at a small café two days ago.', 'توقفنا عند مقهى صغير قبل يومين.', 'stop → stopped (مضاعفة الصامت)'),
            E('They went to the old city in 2010.', 'ذهبوا إلى المدينة القديمة في عام 2010.', 'go → went فعل شاذ'),
            E('My brother was at home last night.', 'كان أخي في المنزل الليلة الماضية.', 'was مع المفرد الغائب')
          ],
          pron: [
            P('worked', '/wɜːrkt/', 'وِركت', 'نهاية -ed بعد الأصوات المهموسة (k, p, s, f) تُنطق /t/'),
            P('played', '/pleɪd/', 'بْلَيد', 'نهاية -ed بعد الحركات والأصوات المجهورة تُنطق /d/'),
            P('wanted', '/ˈwɑːntɪd/', 'وان-تِد', 'بعد d أو t تُنطق -ed مقطعاً كاملاً /ɪd/'),
            P('bought', '/bɔːt/', 'بوت', 'ماضي buy الشاذ، والحرفان gh صامتان'),
            P('saw', '/sɔː/', 'سو', 'ماضي see الشاذ، حركة طويلة /ɔː/')
          ],
          vocab: [
            V('yesterday', 'أمس', 'ظرف زمان', '/ˈjestərdeɪ/', 'I saw my friend yesterday.', 'رأيت صديقي أمس.'),
            V('ago', 'قبل (مع المدة)', 'ظرف زمان', '/əˈɡoʊ/', 'We moved here two years ago.', 'انتقلنا إلى هنا قبل عامين.'),
            V('trip', 'رحلة', 'اسم', '/trɪp/', 'Our trip to the old city was great.', 'كانت رحلتنا إلى المدينة القديمة رائعة.'),
            V('bought', 'اشترى', 'فعل (ماضٍ)', '/bɔːt/', 'She bought a new dress last week.', 'اشترت فستاناً جديداً الأسبوع الماضي.'),
            V('saw', 'رأى', 'فعل (ماضٍ)', '/sɔː/', 'I saw an old friend at the market.', 'رأيت صديقاً قديماً في السوق.'),
            V('stayed', 'بقي / أقام', 'فعل (ماضٍ)', '/steɪd/', 'We stayed at a nice hotel.', 'أقمنا في فندق جميل.'),
            V('visited', 'زار', 'فعل (ماضٍ)', '/ˈvɪzɪtɪd/', 'They visited the museum yesterday.', 'زاروا المتحف أمس.'),
            V('last', 'الماضي / الأخير', 'صفة', '/læst/', 'I watched a film last night.', 'شاهدت فيلماً الليلة الماضية.')
          ],
          grammar: [
            G('الماضي البسيط: القاعدة والإملاء', 'Past Simple: Form & Spelling', [
              'صيغة الإثبات: الفاعل + الفعل في الماضي + بقية الجملة: I played football yesterday. He went to school by bus. والفعل لا يتغير مع الفاعل، فلا نضيف s للغائب: She visited (وليس She visits).',
              'قواعد -ed: (1) معظم الأفعال: play → played. (2) فعل ينتهي بـ e: like → liked. (3) صامت + y: study → studied، carry → carried. (4) صامت + حركة + صامت: stop → stopped، plan → planned.',
              'فعل الكينونة: I/He/She/It → was، You/We/They → were. نقول: I was tired last night. They were at the cinema. والأفعال الشاذة تُحفظ بالتكرار: go → went، see → saw، have → had، do → did، buy → bought، come → came، eat → ate، write → wrote.'
            ], [
              E('He wrote a letter to his friend last week.', 'كتب رسالة إلى صديقه الأسبوع الماضي.', 'write → wrote'),
              E('They were at the beach two days ago.', 'كانوا على الشاطئ قبل يومين.', 'were مع They'),
              E('I studied for the exam last night.', 'درست للاختبار الليلة الماضية.', 'study → studied')
            ])
          ],
          mistakes: [
            M('I go to Cairo yesterday.', 'I went to Cairo yesterday.', 'مع ظرف الزمن yesterday نستخدم الماضي went لا المضارع go.'),
            M('She studyed English last night.', 'She studied English last night.', 'الفعل study ينتهي بصامت + y، فنقلب y إلى i ونضيف ed: studied.'),
            M('I was go to the market.', 'I went to the market.', 'لا نجمع بين was والفعل go؛ فالفعل go شاذ وماضيه went مباشرة دون was.')
          ],
          dialogues: [
            DLG('حديث عن نهاية الأسبوع الماضية', 'صديقان يلتقيان صباح يوم الاثنين، ويسأل كل منهما الآخر عن نهاية أسبوعه.', [
              ['سالم', 'Hi Karim! How was your weekend?', 'مرحباً كريم! كيف كانت نهاية أسبوعك؟'],
              ['كريم', 'It was great, thanks. I visited my aunt in the old city.', 'كانت رائعة، شكراً. زرت خالتي في المدينة القديمة.'],
              ['سالم', 'Nice! Did you go anywhere else?', 'جميل! هل ذهبت إلى مكان آخر؟'],
              ['كريم', 'Yes, we went to the old market and bought some spices.', 'نعم، ذهبنا إلى السوق القديم واشترينا بعض التوابل.'],
              ['سالم', 'Sounds fun! I stayed at home and studied for the exam.', 'يبدو ممتعاً! أنا بقيت في المنزل ودرست للاختبار.'],
              ['كريم', 'Good luck with the exam! See you tomorrow.', 'حظاً موفقاً في الاختبار! أراك غداً.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'اختر التصريف الصحيح: We ____ to the old city last Friday.', ['go', 'went', 'goed', 'going'], 1, 'مع last Friday نستخدم الماضي البسيط، وماضي go الشاذ هو went.'),
            X.mcq('vocabulary', 'ما معنى كلمة «trip» في الجملة: Our trip to Luxor was amazing؟', ['رحلة', 'حقيبة', 'تذكرة', 'فندق'], 0, 'trip تعني رحلة، والجملة تتحدث عن رحلة إلى الأقصر.'),
            X.fill('grammar', 'أكمل الجملة بالماضي البسيط الصحيح للفعل (study):', 'She ____ English last night.', 'studied', 'الفعل study ينتهي بصامت + y، فنقلب y إلى i ونضيف ed: studied.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['We', 'visited', 'the', 'old', 'market', 'last', 'Friday.'], 'الترتيب: فاعل + فعل في الماضي + مفعول به + ظرف الزمان في النهاية.'),
            X.translate('ترجم إلى الإنجليزية: «اشترت أمي بعض الخبز من السوق أمس.»', 'My mother bought some bread from the market yesterday.', 'الفعل buy شاذ وماضيه bought، ومع yesterday نستخدم الماضي البسيط.', ['My mother bought some bread at the market yesterday.', 'My mom bought some bread from the market yesterday.', 'My mom bought some bread at the market yesterday.', 'My mother bought bread from the market yesterday.', 'My mother bought bread at the market yesterday.', 'My mom bought bread from the market yesterday.', 'My mom bought bread at the market yesterday.']),
            X.listen('استمع وحدد متى زار المتحدث المدينة القديمة:', 'I visited the old city two days ago.', ['أمس', 'قبل يومين', 'الأسبوع الماضي', 'في عام 2010'], 1, 'two days ago تعني قبل يومين.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'She studyed English last night.', 'She studied English last night.', 'الفعل study ينتهي بصامت + y، فنقلب y إلى i ونضيف ed: studied.'),
            X.writing('اكتب جملتين أو ثلاثاً بالإنجليزية عن يومك أمس: ماذا فعلت وأين ذهبت؟', 10, ['yesterday', 'went', 'visited'], 'Yesterday I went to the park with my family. We visited my grandmother and ate lunch together.', 'استخدمنا الماضي البسيط went و visited و ate للحديث عن أحداث أمس، وبدأنا بظرف الزمان Yesterday.'),
            X.speaking('اقرأ الجملة بصوت عالٍ مع الانتباه إلى نطق نهاية -ed بثلاثة أصوات (/t/، /d/، /ɪd/):', 'We worked late, played football, and visited our grandparents.', 'worked تُنطق /wɜːrkt/، و played تُنطق /pleɪd/، و visited تُنطق /ˈvɪzɪtɪd/.')
          ],
          homework: 'اكتب فقرة قصيرة من أربعة أسطر عن رحلة قمت بها في الماضي، واستخدم فيها ستة أفعال على الأقل بين المنتظمة والشاذة (مثل visited, went, saw, ate, bought, stayed). قبل الدرس التالي: احفظ تصريفات عشرة أفعال شاذة.'
        }),

        L('الماضي البسيط: النفي والسؤال', 'Past Simple: Negatives & Questions', {
          objectives: [
            'تكوين النفي في الماضي البسيط بـ didn\'t + المصدر، مثل: I didn\'t see him.',
            'طرح أسئلة نعم/لا بـ Did + الفاعل + المصدر والإجابة المختصرة بـ Yes, I did. / No, I didn\'t.',
            'تكوين أسئلة Wh- بالماضي البسيط مع did: Where did you go? What did she buy?',
            'استخدام أسئلة was/wasn\'t و were/weren\'t والإجابة عليها بشكل صحيح.'
          ],
          sections: [
            S('النفي والسؤال في الماضي البسيط', [
              'للنفي في الماضي البسيط نستخدم didn\'t (did not) + الفعل في المصدر، أي أن الفعل يعود إلى شكله الأساسي ولا يأخذ -ed ولا التصريف الشاذ: I didn\'t go to school yesterday. She didn\'t see the film. لاحظ أن didn\'t تحمل علامة الماضي وحدها، فلا نضيف not مرة أخرى ولا نعيد الفعل إلى الماضي.',
              'للسؤال نضع Did في أول الجملة ثم الفاعل ثم الفعل في المصدر: Did you visit your uncle? والإجابة المختصرة: Yes, I did. أو No, I didn\'t. وإذا بدأ السؤال بأداة استفهام تأتي الأداة أولاً ثم did ثم الفاعل ثم المصدر: Where did you go? What did she eat? Why did they come late?',
              'أما الأسئلة التي يكون فيها الفعل was أو were فتكون بدون did، ونقدّم الفعل على الفاعل: Was she happy? Yes, she was. / No, she wasn\'t. Were you at home last night? Yes, I was. / No, I wasn\'t. ونفي was هو wasn\'t، ونفي were هو weren\'t: They weren\'t at the match.'
            ]),
            S('قصة قصيرة: هل شاهدت المباراة؟', [
              'Yesterday, Ali didn\'t go to the stadium. He watched the big match at home with his brother. "Did you see the last goal?" Ali asked. "No, I didn\'t," said his brother. "I was in the kitchen!" They weren\'t angry because their team won 3–1.',
              'أمس لم يذهب علي إلى الملعب. شاهد المباراة الكبيرة في المنزل مع أخيه. سأل علي: «هل رأيت الهدف الأخير؟» قال أخوه: «لا، لم أره. كنت في المطبخ!» لم يغضبا لأن فريقهما فاز 3–1.',
              'لاحظ: بعد didn\'t يأتي الفعل في المصدر (go, see) لا في الماضي، وفي السؤال يسبق Did الفاعل ثم المصدر: Did you see...؟'
            ])
          ],
          examples: [
            E('I didn\'t go to work yesterday.', 'لم أذهب إلى العمل أمس.', 'النفي: didn\'t + مصدر'),
            E('Did you see the film last night?', 'هل شاهدت الفيلم الليلة الماضية؟', 'سؤال: Did + فاعل + مصدر'),
            E('Where did they stay in Paris?', 'أين أقاموا في باريس؟', 'أداة استفهام + did + فاعل'),
            E('Was the weather nice? — Yes, it was.', 'هل كان الطقس جميلاً؟ — نعم.', 'سؤال بـ was بدون did'),
            E('Were you at the exam? — No, I wasn\'t.', 'هل كنت في الاختبار؟ — لا، لم أكن.', 'الرد المختصر بـ wasn\'t')
          ],
          pron: [
            P('didn\'t', '/ˈdɪdənt/', 'دِدِنت', 'في الكلام السريع تخفّ النهاية فتبدو قريبة من «دِن»'),
            P('wasn\'t', '/ˈwʌzənt/', 'وَزِنت', 'النبر على المقطع الأول، ويمكن إسقاط t الأخيرة في الكلام السريع'),
            P('weren\'t', '/wɜːrənt/', 'وِرِنت', 'حركة /ɜːr/ طويلة وواضحة'),
            P('exam', '/ɪɡˈzæm/', 'إج-زام', 'النبر على المقطع الثاني، والحركة /æ/ ممدودة'),
            P('delicious', '/dɪˈlɪʃəs/', 'دِ-لِشَس', 'النبر على المقطع الثاني، وصوت sh /ʃ/')
          ],
          vocab: [
            V('match', 'مباراة', 'اسم', '/mætʃ/', 'We watched the match at home.', 'شاهدنا المباراة في المنزل.'),
            V('exam', 'اختبار', 'اسم', '/ɪɡˈzæm/', 'Did you study for the exam?', 'هل درست للاختبار؟'),
            V('film', 'فيلم', 'اسم', '/fɪlm/', 'The film was very funny.', 'كان الفيلم مضحكاً جداً.'),
            V('weather', 'الطقس', 'اسم', '/ˈweðər/', 'The weather was terrible yesterday.', 'كان الطقس سيئاً أمس.'),
            V('delicious', 'لذيذ', 'صفة', '/dɪˈlɪʃəs/', 'The food was delicious.', 'كان الطعام لذيذاً.'),
            V('terrible', 'سيئ / فظيع', 'صفة', '/ˈterəbəl/', 'The traffic was terrible this morning.', 'كان الزحام سيئاً هذا الصباح.'),
            V('abroad', 'في الخارج', 'ظرف مكان', '/əˈbrɔːd/', 'Did your brother go abroad?', 'هل ذهب أخوك إلى الخارج؟'),
            V('crowded', 'مزدحم', 'صفة', '/ˈkraʊdɪd/', 'The market was very crowded.', 'كان السوق مزدحماً جداً.')
          ],
          grammar: [
            G('نفي الماضي البسيط وسؤاله', 'Past Simple: Negatives & Questions', [
              'النفي: الفاعل + didn\'t + الفعل في المصدر: I didn\'t eat breakfast. He didn\'t come to the party. ولا نقول didn\'t ate أو didn\'t came، لأن didn\'t تحمل علامة الماضي والفعل بعدها يبقى في المصدر.',
              'السؤال: Did + الفاعل + الفعل في المصدر + ...؟ والإجابة المختصرة: Yes, + الفاعل + did. أو No, + الفاعل + didn\'t. ومع أدوات الاستفهام: أداة الاستفهام + did + الفاعل + المصدر: Where did you go on Friday?',
              'مع was/were: Was/Were + الفاعل + ...؟ Was he at home? Yes, he was. Were they happy? No, they weren\'t. ولا نستخدم did مع was أو were إطلاقاً.'
            ], [
              E('She didn\'t buy anything at the mall.', 'لم تشترِ شيئاً في المركز التجاري.', 'النفي بـ didn\'t + buy'),
              E('Did you have a good time? — Yes, we did.', 'هل قضيتما وقتاً جيداً؟ — نعم.', 'سؤال وإجابة مختصرة'),
              E('Why didn\'t you call me last night?', 'لماذا لم تتصل بي الليلة الماضية؟', 'Why + didn\'t + فاعل')
            ])
          ],
          mistakes: [
            M('Did you went to the match?', 'Did you go to the match?', 'بعد Did يأتي الفعل في المصدر go، وليس الماضي went.'),
            M('I didn\'t saw him at the party.', 'I didn\'t see him at the party.', 'بعد didn\'t يعود الفعل الشاذ إلى المصدر: see لا saw.'),
            M('Did she was happy?', 'Was she happy?', 'لا نستخدم did مع was/were؛ نقدّم was مباشرة على الفاعل: Was she happy?')
          ],
          dialogues: [
            DLG('السؤال عن رحلة نهاية الأسبوع', 'ليلى تسأل صديقتها هنا عن رحلتها إلى الإسكندرية في نهاية الأسبوع الماضية.', [
              ['ليلى', 'Hi Hana! Did you have a nice weekend?', 'مرحباً هنا! هل قضيتِ نهاية أسبوع جميلة؟'],
              ['هنا', 'Yes, I did. I went to Alexandria with my family.', 'نعم. ذهبت إلى الإسكندرية مع عائلتي.'],
              ['ليلى', 'Wow! Where did you stay?', 'رائع! أين أقمتم؟'],
              ['هنا', 'We stayed at a small hotel near the sea.', 'أقمنا في فندق صغير قرب البحر.'],
              ['ليلى', 'Was the weather good?', 'هل كان الطقس جيداً؟'],
              ['هنا', 'Yes, it was sunny and warm. The beach wasn\'t crowded at all!', 'نعم، كان مشمساً ودافئاً. ولم يكن الشاطئ مزدحماً على الإطلاق!']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'اختر الجملة الصحيحة:', ['I didn\'t saw the film.', 'I didn\'t see the film.', 'I don\'t saw the film.', 'I didn\'t seen the film.'], 1, 'بعد didn\'t يأتي الفعل في المصدر see، لأن didn\'t تحمل علامة الماضي.'),
            X.mcq('vocabulary', 'اختر الكلمة المناسبة: The restaurant was very ____, so we couldn\'t find a table.', ['crowded', 'delicious', 'abroad', 'last'], 0, 'crowded تعني مزدحم، وهو ما يمنع إيجاد طاولة فارغة.'),
            X.fill('grammar', 'أكمل السؤال بالفعل المساعد الصحيح:', '____ you go to the match yesterday?', 'Did', 'السؤال عن حدث في الماضي يبدأ بـ Did + الفاعل + المصدر.'),
            X.order('رتّب الكلمات لتكوين سؤال صحيح:', ['Did', 'you', 'watch', 'the', 'match', 'last', 'night?'], 'ترتيب السؤال: Did + الفاعل + الفعل في المصدر + بقية الجملة.'),
            X.translate('ترجم إلى الإنجليزية: «لم أذهب إلى الحديقة أمس لأن الطقس كان سيئاً.»', 'I didn\'t go to the park yesterday because the weather was terrible.', 'نفي الماضي بـ didn\'t + المصدر go، و was مع الطقس، ونربط السبب بـ because.', ['I did not go to the park yesterday because the weather was terrible.', 'I didn\'t go to the park yesterday because the weather was bad.', 'I did not go to the park yesterday because the weather was bad.']),
            X.listen('استمع وحدد الإجابة الصحيحة للسؤال:', 'Did you study for the exam? — No, I didn\'t.', ['نعم، درس للاختبار', 'لا، لم يدرس للاختبار', 'لا، لم يذهب إلى الاختبار', 'نعم، ذهب إلى الاختبار'], 1, 'الرد No, I didn\'t ينفي الحدث كله: لم يدرس للاختبار.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'Did you went to the market yesterday?', 'Did you go to the market yesterday?', 'بعد Did والفاعل you نستخدم المصدر go وليس الماضي went.'),
            X.writing('اكتب جملتين أو ثلاثاً بالإنجليزية عن يوم أمس: ماذا فعلت وماذا لم تفعل؟ استخدم didn\'t.', 9, ['didnt', 'yesterday', 'watched'], 'Yesterday I went to school and watched a football match. I didn\'t study much because I was very tired.', 'استخدمنا الماضي في الإثبات (went, watched) وفي النفي didn\'t + المصدر (didn\'t study).'),
            X.speaking('اسأل عن رحلة صديقك في الماضي بصوت واضح، مع الانتباه إلى النبر في Did و didn\'t:', 'Did you go abroad last summer? No, I didn\'t. I went to the beach.', 'نبر خفيف على Did في السؤال، ونبر واضح على المقطع الأول في didn\'t /ˈdɪdənt/.')
          ],
          homework: 'اكتب خمسة أسئلة بالإنجليزية بـ Did عن يوم أمس (مثل: Did you watch TV?) واكتب إجابة مختصرة لكل سؤال. قبل الدرس التالي: راجع الفرق بين didn\'t + المصدر و was/were.'
        })
      ]
    },

    /* ================= a2-t2: المستقبل ================= */
    {
      id: 'a2-t2', slug: 'future', icon: 'zap', color: '#1D4ED8',
      ar: 'المستقبل: going to و will', en: 'Talking About the Future',
      desc: 'الخطط والنية بـ be going to، والقرارات والتوقعات بـ will، والفرق بينهما.',
      lessons: [
        L('المستقبل بـ be going to', 'Future: Be Going to', {
          objectives: [
            'التعبير عن خطط النية والأفعال التي قررناها مسبقاً باستخدام be going to.',
            'تكوين الجمل بـ am/is/are going to + الفعل في المصدر مع جميع الضمائر.',
            'استخدام be going to للتنبؤ بمستقبل ملموس بناءً على دليل نراه الآن (Look at those clouds!).',
            'تكوين النفي والسؤال بـ be going to: isn\'t going to، Are you going to...?'
          ],
          sections: [
            S('المستقبل بـ be going to: الخطط والتنبؤات', [
              'نستخدم be going to + الفعل في المصدر للتحدث عن خطة أو نية قررناها قبل لحظة الكلام: I am going to visit my grandmother tomorrow. She is going to buy a new car next month. ونغيّر be حسب الفاعل: I am، He/She/It is، You/We/They are. وفي الكلام السريع تُختصر إلى I\'m / He\'s / They\'re going to.',
              'ونستخدمها أيضاً للتنبؤ بمستقبل نراه ملموساً أمامنا الآن (Prediction based on evidence): Look at those black clouds! It is going to rain. Watch out! You are going to fall. الدليل مرئي الآن، وليس مجرد رأي أو تخمين.',
              'النفي: نضع not بعد be: I\'m not going to stay at home tonight. He isn\'t going to join us. والسؤال: نقدّم be على الفاعل: Are you going to study tonight? Yes, I am. / No, I\'m not. What are you going to do this weekend?'
            ]),
            S('قصة قصيرة: خطط نهاية الأسبوع', [
              'It is Friday evening, and Rami is making plans for the weekend. "I am going to visit my cousin tomorrow morning," he says. "We are going to play tennis in the park." His sister Lina is going to join them because she isn\'t going to study on Saturday. On Sunday, they are going to stay at home and cook a big dinner for the family.',
              'مساء الجمعة، ويضع رامي خططاً لنهاية الأسبوع. يقول: «سأزور ابن عمي صباح الغد. سنلعب التنس في الحديقة». وستنضم إليهما أخته لينا لأنها لن تدرس يوم السبت. ويوم الأحد سيبقون في المنزل ويطبخون عشاءً كبيراً للعائلة.',
              'لاحظ: كل الخطط مُقرّرة مسبقاً، لذلك استخدمنا be going to + المصدر: am going to visit، are going to play، is going to join، isn\'t going to study، are going to stay.'
            ])
          ],
          examples: [
            E('I\'m going to visit my uncle tomorrow.', 'سأزور عمي غداً.', 'خطة مُقرّرة مسبقاً'),
            E('She\'s going to buy a new phone tonight.', 'ستشتري هاتفاً جديداً الليلة.', 'She is going to + مصدر'),
            E('Look at those clouds! It\'s going to rain.', 'انظر إلى تلك الغيوم! ستمطر.', 'تنبؤ مبني على دليل مرئي'),
            E('We aren\'t going to stay at home this weekend.', 'لن نبقى في المنزل في نهاية الأسبوع هذه.', 'النفي: aren\'t going to'),
            E('Are you going to join us for dinner?', 'هل ستنضم إلينا للعشاء؟', 'سؤال: Are + فاعل + going to')
          ],
          pron: [
            P('going to', '/ˈɡoʊɪŋ tuː/', 'جو-إنج تو', 'تُنطق «جونا» /ˈɡənə/ في الكلام السريع، لكن تُكتب going to دائماً'),
            P('tomorrow', '/təˈmɑːroʊ/', 'تِ-مارو', 'النبر على المقطع الثاني، ولا نقول «تومورو» بنبر على الأول'),
            P('tonight', '/təˈnaɪt/', 'تِ-نايت', 'النبر على المقطع الثاني، والحركة /aɪ/ مزدوجة'),
            P('medicine', '/ˈmedɪsɪn/', 'مِدِسِن', 'ثلاثة مقاطع والنبر على الأول، وحرف c يُنطق /s/'),
            P('weekend', '/ˈwiːkend/', 'ويك-إند', 'النبر على المقطع الأول')
          ],
          vocab: [
            V('plan', 'خطة / يخطط', 'اسم / فعل', '/plæn/', 'What is your plan for the weekend?', 'ما خطتك لنهاية الأسبوع؟'),
            V('tomorrow', 'غداً', 'ظرف زمان', '/təˈmɑːroʊ/', 'We are going to travel tomorrow.', 'سنُسافر غداً.'),
            V('tonight', 'الليلة', 'ظرف زمان', '/təˈnaɪt/', 'I\'m going to call you tonight.', 'سأتصل بك الليلة.'),
            V('visit', 'يزور', 'فعل', '/ˈvɪzɪt/', 'They are going to visit the museum.', 'سيزورون المتحف.'),
            V('join', 'ينضم / يلتحق', 'فعل', '/dʒɔɪn/', 'Are you going to join us?', 'هل ستنضم إلينا؟'),
            V('medicine', 'دواء', 'اسم', '/ˈmedɪsɪn/', 'Take this medicine after dinner.', 'تناول هذا الدواء بعد العشاء.'),
            V('rain', 'تمطر / مطر', 'فعل / اسم', '/reɪn/', 'Look at the sky! It\'s going to rain.', 'انظر إلى السماء! ستمطر.'),
            V('stay', 'يبقى / يمكث', 'فعل', '/steɪ/', 'We are going to stay at a hotel.', 'سنبقى في فندق.')
          ],
          grammar: [
            G('المستقبل بـ be going to', 'Future with Be Going to', [
              'الصيغة: الفاعل + am/is/are + going to + الفعل في المصدر: I am going to study. He is going to travel. They are going to buy a house. نستخدم am مع I، و is مع He/She/It، و are مع You/We/They.',
              'الاستخدامان: (1) خطة أو نية تم اتخاذ قرارها قبل الكلام: We are going to move to a new flat next month. (2) تنبؤ واضح مبني على دليل مرئي: Look at the traffic! We are going to be late. / She is going to have a baby.',
              'النفي: نضيف not بعد be: I\'m not going to stay. He isn\'t going to come. والسؤال: Are you going to come? Yes, I am. / No, I\'m not. ولا ننسى أن الفعل بعد going to يبقى في المصدر دائماً دون s أو ing.'
            ], [
              E('He\'s going to start a new job next week.', 'سيبدأ عملاً جديداً الأسبوع المقبل.', 'is going to + مصدر'),
              E('Look at that car! It\'s going to hit the tree.', 'انظر إلى تلك السيارة! ستصطدم بالشجرة.', 'تنبؤ بدليل مرئي'),
              E('What are you going to do after the lesson?', 'ماذا ستفعل بعد الدرس؟', 'سؤال بـ What + are + فاعل')
            ])
          ],
          mistakes: [
            M('I going to visit my uncle tomorrow.', 'I am going to visit my uncle tomorrow.', 'لا بد من وجود فعل الكينونة am قبل going to مع الضمير I.'),
            M('She is going to studies medicine.', 'She is going to study medicine.', 'الفعل بعد going to يبقى في المصدر study دون s.'),
            M('Are you going to comes with us?', 'Are you going to come with us?', 'في السؤال أيضاً يبقى الفعل بعد going to في المصدر come.')
          ],
          dialogues: [
            DLG('تخطيط نهاية الأسبوع', 'صديقان يتحدثان يوم الخميس عن خططهما ليومي الجمعة والسبت.', [
              ['سارة', 'What are you going to do this weekend, Mona?', 'ماذا ستفعلين في نهاية الأسبوع هذه يا منى؟'],
              ['منى', 'I\'m going to visit my grandparents on Friday.', 'سأزور جدّي وجدّتي يوم الجمعة.'],
              ['سارة', 'That\'s nice! Are you going to stay there all weekend?', 'هذا لطيف! هل ستبقين هناك طوال نهاية الأسبوع؟'],
              ['منى', 'No, I\'m not. I\'m going to come back on Saturday evening. And you?', 'لا. سأعود مساء السبت. وأنتِ؟'],
              ['سارة', 'I\'m going to study for my English exam. Then we\'re going to watch a film at my house.', 'سأدرس لاختبار الإنجليزية. ثم سنشاهد فيلماً في منزلي.'],
              ['منى', 'Great! Can I join you?', 'رائع! هل يمكنني الانضمام إليكما؟']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'اختر الجملة الصحيحة:', ['She is going to travel tomorrow.', 'She going to travel tomorrow.', 'She is going to travels tomorrow.', 'She is going travel tomorrow.'], 0, 'الصيغة الصحيحة: is + going to + الفعل في المصدر travel.'),
            X.mcq('vocabulary', 'اختر الكلمة المناسبة: Look at those dark clouds! It\'s going to ____.', ['rain', 'join', 'visit', 'plan'], 0, 'الغيوم الداكنة دليل مرئي على نزول المطر، فنستخدم rain.'),
            X.fill('grammar', 'أكمل الجملة بالصيغة الصحيحة من الفعل (be):', 'They ____ going to move to a new house next month.', 'are', 'مع الضمير They نستخدم are: They are going to move.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['We', 'are', 'going', 'to', 'watch', 'a', 'film', 'tonight.'], 'الترتيب: فاعل + are + going to + مصدر + مفعول + ظرف الزمان.'),
            X.translate('ترجم إلى الإنجليزية: «هل ستزور أختك غداً؟»', 'Are you going to visit your sister tomorrow?', 'السؤال بـ be going to: Are + الفاعل + going to + مصدر، ثم ظرف الزمان tomorrow.'),
            X.listen('استمع وحدد الخطة التي سمعتها:', 'I\'m going to stay at home tonight and cook dinner.', ['الخروج إلى مطعم الليلة', 'البقاء في المنزل وطبخ العشاء الليلة', 'طبخ العشاء غداً في الخارج', 'زيارة الجدّين الليلة'], 1, 'stay at home = يبقى في المنزل، و cook dinner = يطبخ العشاء، و tonight = الليلة.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'He is going to buys a new car.', 'He is going to buy a new car.', 'الفعل بعد going to يبقى في المصدر buy دون s.'),
            X.writing('اكتب جملتين أو ثلاثاً بالإنجليزية عن خططك لنهاية الأسبوع باستخدام be going to.', 9, ['going', 'weekend', 'visit'], 'This weekend, I am going to visit my aunt on Saturday. On Sunday, I am going to study English and play football with my friends.', 'استخدمنا am going to + المصدر (going to visit, going to study, going to play) للتعبير عن خطط مُقرّرة.'),
            X.speaking('انطق الجملتين بصوت واضح، ولاحظ دمج going to لتصبح «جونا» في الكلام السريع:', 'I\'m going to visit my cousin tomorrow. We\'re going to play tennis.', 'في الكلام الطبيعي السريع تُنطق going to /ˈɡənə/، مع الحفاظ على وضوح الفعل الذي يليها.')
          ],
          homework: 'اكتب ثلاث خطط لنهاية الأسبوع باستخدام be going to (خطة للجمعة، وخطة للسبت، وخطة للأحد)، ثم سجّلها بصوتك. قبل الدرس التالي: راجع الفرق بين am/is/are.'
        }),

        L('المستقبل بـ will والفرق بينهما', 'Future: Will vs. Be Going to', {
          objectives: [
            'استخدام will + المصدر للقرارات اللحظية والعروض والوعود والتنبؤات بالرأي.',
            'تكوين النفي بـ won\'t والتعبير عن الرفض أو عدم التوقع.',
            'التمييز بين will (قرار لحظي/رأي) و be going to (خطة مسبقة/دليل مرئي).',
            'طرح العروض والاقتراحات بـ Shall I...? / Shall we...? والرد عليها.'
          ],
          sections: [
            S('will: القرارات اللحظية والوعود والتنبؤات', [
              'نستخدم will + الفعل في المصدر لجميع الضمائر دون تغيير: I will help you. She will call you later. ويُختصر will إلى \'ll في الكلام العادي: I\'ll، She\'ll، We\'ll. والنفي هو won\'t (will not): I won\'t be late again.',
              'أهم استخدامات will: (1) قرار نتخذه في لحظة الكلام: The phone is ringing. I\'ll answer it. (2) عرض مساعدة أو اقتراح: I\'ll carry your bag. (3) وعد: I\'ll call you tonight, I promise. (4) تنبؤ مبني على رأي أو اعتقاد، وغالباً مع I think / I hope / probably: I think it will rain tomorrow. She\'ll probably win the match.',
              'وللعروض والاقتراحات في صيغة السؤال نستخدم Shall I...? أو Shall we...?: Shall I open the window? Shall we go to the cinema tonight? أما الفرق بين will و be going to فبسيط: be going to لخطة قررتها من قبل أو شيء تراه بعينيك، و will لقرار لحظي أو رأي أو وعد.'
            ]),
            S('قصة قصيرة: مفاجأة لأمي', [
              'Tomorrow is Mother\'s Day. "What are we going to do for Mom?" asks Sami. "We\'re going to make a chocolate cake," says Layla. "Good idea! I\'ll help you," says Sami. Their father smiles and says, "I\'ll buy some flowers, and I promise I won\'t tell her. She will be very happy!"',
              'غداً عيد الأم. يسأل سامي: «ماذا سنفعل لأمي؟» تقول ليلى: «سنعدّ كعكة شوكولاتة». يقول سامي: «فكرة جيدة! سأساعدك». يبتسم والدهما ويقول: «سأشتري بعض الزهور، وأعدك ألا أخبر أمكما. ستكون سعيدة جداً!»',
              'لاحظ: الخطة المُقرّرة مسبقاً جاءت بـ be going to (are going to make)، أما القرار اللحظي والعرض والوعد فجاءت بـ will (I\'ll help، I\'ll buy، I won\'t tell)، و She will be happy تنبؤ بالرأي.'
            ])
          ],
          examples: [
            E('The phone is ringing. I\'ll answer it.', 'الهاتف يرن. سأجيب عليه.', 'قرار لحظي في وقت الكلام'),
            E('I promise I won\'t be late again.', 'أعدك بأنني لن أتأخر مرة أخرى.', 'وعد بالنفي won\'t'),
            E('I think our team will win the match.', 'أعتقد أن فريقنا سيفوز بالمباراة.', 'تنبؤ بالرأي مع I think'),
            E('We\'re going to visit our grandmother on Friday.', 'سنزور جدتنا يوم الجمعة.', 'خطة مُقرّرة مسبقاً: be going to'),
            E('Shall I help you with those bags?', 'هل أساعدك في تلك الحقائب؟', 'عرض مساعدة بـ Shall I...?')
          ],
          pron: [
            P('will', '/wɪl/', 'وِل', 'نبر خفيف، وتُختصر إلى \'ll وتلتصق بالضمير: I\'ll /aɪl/'),
            P('won\'t', '/woʊnt/', 'وونت', 'نفي will، حركة /oʊ/ طويلة ثم nt واضحة'),
            P('probably', '/ˈprɑːbəbli/', 'برا-بَب-لي', 'ثلاثة مقاطع والنبر على الأول'),
            P('answer', '/ˈænsər/', 'آن-سِر', 'حرف w صامت لا يُنطق'),
            P('surprise', '/sərˈpraɪz/', 'سِر-برايز', 'النبر على المقطع الثاني')
          ],
          vocab: [
            V('probably', 'على الأرجح / ربما', 'ظرف', '/ˈprɑːbəbli/', 'She\'ll probably come late.', 'على الأرجح ستأتي متأخرة.'),
            V('promise', 'يعد / وعد', 'فعل / اسم', '/ˈprɑːmɪs/', 'I promise I will help you.', 'أعدك بأنني سأساعدك.'),
            V('late', 'متأخر', 'صفة / ظرف', '/leɪt/', 'Don\'t be late for school.', 'لا تتأخر عن المدرسة.'),
            V('win', 'يفوز', 'فعل', '/wɪn/', 'I think they will win the game.', 'أعتقد أنهم سيفوزون باللعبة.'),
            V('help', 'يساعد', 'فعل', '/help/', 'I\'ll help you with your homework.', 'سأساعدك في واجبك.'),
            V('answer', 'يجيب / إجابة', 'فعل / اسم', '/ˈænsər/', 'I\'ll answer the phone.', 'سأجيب على الهاتف.'),
            V('worry', 'يقلق', 'فعل', '/ˈwɜːri/', 'Don\'t worry, everything will be fine.', 'لا تقلق، كل شيء سيكون على ما يرام.'),
            V('surprise', 'مفاجأة', 'اسم', '/sərˈpraɪz/', 'We have a big surprise for you.', 'لدينا مفاجأة كبيرة لك.')
          ],
          grammar: [
            G('will و be going to: الفرق في الاستخدام', 'Will vs. Be Going To', [
              'will + المصدر يُستخدم للقرار اللحظي (I\'ll answer the door)، والعرض (I\'ll carry that for you)، والوعد (I won\'t forget your birthday)، والتنبؤ بالرأي غالباً مع I think / probably (I think it will snow). والنفي won\'t = will not.',
              'be going to + المصدر يُستخدم لخطة أو نية قررتها قبل الكلام (We\'re going to travel in July)، ولتنبؤ له دليل مرئي الآن (Look at the sky! It\'s going to rain).',
              'قارن: "The phone is ringing." — "I\'ll answer it." (قرار لحظي) مقابل "I\'m going to call my mother tonight." (خطة قررتها مسبقاً). وللعروض والاقتراحات: Shall I...? / Shall we...? + مصدر: Shall we order pizza?'
            ], [
              E('Don\'t worry. I\'ll help you with the bags.', 'لا تقلق. سأساعدك في الحقائب.', 'عرض مساعدة بقرار لحظي'),
              E('Look at those clouds! It\'s going to rain.', 'انظر إلى تلك الغيوم! ستمطر.', 'دليل مرئي: be going to'),
              E('Shall we meet at six o\'clock?', 'هل نلتقي في السادسة؟', 'اقتراح بـ Shall we...?')
            ])
          ],
          mistakes: [
            M('I will to help you.', 'I will help you.', 'بعد will يأتي الفعل في المصدر مباشرة دون to: will help.'),
            M('I think it will rains tomorrow.', 'I think it will rain tomorrow.', 'الفعل بعد will يبقى في المصدر rain دون s.'),
            M('She will comes to the party.', 'She will come to the party.', 'will لا تتغير مع الفاعل، والفعل بعدها يبقى في المصدر come.')
          ],
          dialogues: [
            DLG('تخطيط مفاجأة عيد ميلاد', 'صديقان يخططان لحفلة مفاجأة لعيد ميلاد صديقهما كريم.', [
              ['أحمد', 'Karim\'s birthday is on Friday. What are we going to do?', 'عيد ميلاد كريم يوم الجمعة. ماذا سنفعل؟'],
              ['يوسف', 'We\'re going to buy him a new football.', 'سنشتري له كرة قدم جديدة.'],
              ['أحمد', 'Good idea! I\'ll bring some balloons and a cake.', 'فكرة جيدة! سأحضر بعض البالونات وكعكة.'],
              ['يوسف', 'Great! Shall I invite the whole class?', 'رائع! هل أدعو الصف كله؟'],
              ['أحمد', 'Yes, please. But don\'t worry, I won\'t tell him anything.', 'نعم من فضلك. لكن لا تقلق، لن أخبره بأي شيء.'],
              ['يوسف', 'Perfect! He\'ll probably be very surprised.', 'ممتاز! على الأرجح سيتفاجأ كثيراً.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'الهاتف يرن الآن. أي رد هو الأنسب؟', ['I\'m going to answer it.', 'I\'ll answer it.', 'I answer it.', 'I answered it.'], 1, 'القرار المتخذ في لحظة الكلام (الهاتف يرن الآن) نعبّر عنه بـ will: I\'ll answer it.'),
            X.mcq('vocabulary', 'اختر الكلمة المناسبة: Don\'t ____! Everything will be fine.', ['worry', 'win', 'answer', 'promise'], 0, 'worry تعني يقلق، والجملة تطلب عدم القلق.'),
            X.fill('grammar', 'أكمل الجملة بالنفي الصحيح للفعل will:', 'I promise I ____ be late again.', 'won\'t', 'نفي will هو won\'t (will not): I won\'t be late.', ['will not']),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['I', 'think', 'our', 'team', 'will', 'win', 'the', 'match.'], 'بعد I think نستخدم will + المصدر للتنبؤ بالرأي: will win.'),
            X.translate('ترجم إلى الإنجليزية: «سأساعدك في واجبك المنزلي.»', 'I will help you with your homework.', 'العرض أو القرار اللحظي نعبّر عنه بـ will + المصدر: will help، ويمكن اختصارها I\'ll.', ['I\'ll help you with your homework.']),
            X.listen('استمع وحدد نوع الكلام:', 'Don\'t worry, I\'ll carry your bags for you.', ['وعد بالحضور مبكراً', 'عرض مساعدة', 'تنبؤ بالطقس', 'شكوى من التأخر'], 1, 'المتحدث يعرض حمل الحقائب عن الآخر: I\'ll carry your bags for you.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'I think it will rains tomorrow.', 'I think it will rain tomorrow.', 'بعد will يأتي الفعل في المصدر rain دون s، حتى مع الفاعل it.'),
            X.writing('اكتب جملتين أو ثلاثاً بالإنجليزية: عرض مساعدة لصديق ووعد أو تنبؤ بالمستقبل، مستخدماً will.', 9, ['will', 'help', 'promise'], 'Don\'t worry, I will help you with your homework. I promise I will call you tonight.', 'استخدمنا will help لعرض المساعدة، و I promise I will call للوعد.'),
            X.speaking('اقرأ الجمل بصوت واضح مع التركيز على النفي won\'t والاختصار I\'ll:', 'I\'ll help you, and I won\'t be late. I think she\'ll probably win.', 'I\'ll تُنطق /aɪl/، و won\'t تُنطق /woʊnt/ بحركة /oʊ/ واضحة، و she\'ll تُنطق /ʃiːl/.')
          ],
          homework: 'اكتب حواراً قصيراً من أربعة أسطر بينك وبين صديق: أنت تعرض مساعدته بـ I\'ll...، وهو يخبرك بخطته لنهاية الأسبوع بـ be going to. قبل الدرس التالي: راجع نطق will و won\'t.'
        })
      ]
    },

    /* ================= a2-t3: المضارع المستمر والمضارع التام ================= */
    {
      id: 'a2-t3', slug: 'continuous-perfect', icon: 'layers', color: '#3B82F6',
      ar: 'المضارع المستمر والمضارع التام', en: 'Present Continuous & Present Perfect',
      desc: 'ما يحدث الآن وفي هذه الفترة، ثم تجارب الحياة و just / already / yet / ever / never.',
      lessons: [
        L('المضارع المستمر: الآن وفي هذه الأيام', 'Present Continuous: Now & Around Now', {
          objectives: [
            'تكوين المضارع المستمر بـ am/is/are + الفعل + ing مع قواعد الإملاء (writing, running, sitting, making).',
            'استخدام المضارع المستمر للحدث الجاري الآن وللمواقف المؤقتة في هذه الفترة وللتغيرات التدريجية.',
            'التمييز بين المضارع المستمر (الآن) والمضارع البسيط (روتين وحقائق).',
            'معرفة أفعال الحالة (know, like, want) التي لا تُستخدم عادةً في صيغة الاستمرار.'
          ],
          sections: [
            S('المضارع المستمر: الحدث الجاري الآن', [
              'المضارع المستمر (Present Continuous) يتكوّن من am/is/are + الفعل + ing: I am studying now. She is cooking dinner. They are playing football. ونستخدمه للحدث الذي يجري في لحظة الكلام: Listen! Someone is knocking at the door. أو لموقف مؤقت في هذه الفترة وليس روتيناً دائماً: I am staying with my aunt this week. وللتغير التدريجي: The weather is getting hotter.',
              'قواعد إضافة -ing: (1) معظم الأفعال: play → playing، cook → cooking. (2) الفعل المنتهي بحرف e صامت نحذفه: write → writing، make → making، come → coming. (3) الفعل القصير المنتهي بصامت + حركة + صامت نضاعف الصامت الأخير: run → running، sit → sitting، get → getting. (4) الأفعال المنتهية بـ ie نقلبها إلى y: lie → lying، die → dying.',
              'الفرق بينه وبين المضارع البسيط: المضارع البسيط للحقائق والروتين: I drink coffee every morning. أما المستمر فللآن: I am drinking coffee now. وبعض الأفعال مثل know, like, want, need, understand أفعال حالة (Stative verbs) لا تُستخدم عادةً مع ing: نقول I know the answer وليس I am knowing the answer.'
            ]),
            S('قصة قصيرة: صباح مزدحم في المنزل', [
              'It is seven o\'clock on Saturday morning, and everyone at home is busy. Dad is cooking pancakes in the kitchen, and Mom is listening to the radio. My sister is sitting at the table and writing a shopping list. I am running around the house because I am looking for my keys. The baby is not crying; he is sleeping happily.',
              'الساعة السابعة صباح يوم السبت، والجميع في المنزل مشغولون. يطبخ أبي الفطائر في المطبخ، وتستمع أمي إلى الراديو. تجلس أختي على الطاولة وتكتب قائمة تسوّق. أجري في أرجاء المنزل لأنني أبحث عن مفاتيحي. الطفل الصغير لا يبكي؛ إنه نائم بسعادة.',
              'لاحظ: جميع الأحداث تجري الآن في لحظة الوصف، لذلك جاءت بصيغة am/is/are + الفعل + ing: is cooking، is listening، is sitting، is writing، am running، is sleeping.'
            ])
          ],
          examples: [
            E('Listen! The birds are singing in the garden.', 'استمع! الطيور تغرد في الحديقة.', 'حدث يجري الآن'),
            E('She\'s writing an email to her manager.', 'إنها تكتب بريداً إلكترونياً لمديرها.', 'write → writing بحذف e'),
            E('The children are running in the park.', 'الأطفال يجرون في الحديقة.', 'run → running بمضاعفة n'),
            E('We\'re staying at a hotel this week.', 'نحن نقيم في فندق هذا الأسبوع.', 'موقف مؤقت وليس دائماً'),
            E('The weather is getting warmer these days.', 'الطقس يزداد دفئاً هذه الأيام.', 'تغير تدريجي')
          ],
          pron: [
            P('writing', '/ˈraɪtɪŋ/', 'راي-تينج', 'حرف e الصامت يُحذف قبل ing ولا يُنطق'),
            P('running', '/ˈrʌnɪŋ/', 'رَنِنج', 'نضاعف n كتابةً، والحركة الأولى /ʌ/ قصيرة'),
            P('sitting', '/ˈsɪtɪŋ/', 'سِتِنج', 'نضاعف t، والحركة /ɪ/ قصيرة'),
            P('listening', '/ˈlɪsənɪŋ/', 'لِسِنِنج', 'حرف t صامت لا يُنطق: listen /ˈlɪsən/'),
            P('busy', '/ˈbɪzi/', 'بِزي', 'تُنطق بالصوت /z/ وليست «بِسي»')
          ],
          vocab: [
            V('moment', 'لحظة', 'اسم', '/ˈmoʊmənt/', 'Please wait a moment.', 'انتظر لحظة من فضلك.'),
            V('listen', 'يستمع', 'فعل', '/ˈlɪsən/', 'She is listening to music.', 'إنها تستمع إلى الموسيقى.'),
            V('wait', 'ينتظر', 'فعل', '/weɪt/', 'I am waiting for the bus.', 'أنا أنتظر الحافلة.'),
            V('rain', 'تمطر / مطر', 'فعل / اسم', '/reɪn/', 'It is raining outside now.', 'إنها تمطر في الخارج الآن.'),
            V('busy', 'مشغول', 'صفة', '/ˈbɪzi/', 'My mother is busy in the kitchen.', 'أمي مشغولة في المطبخ.'),
            V('cook', 'يطبخ', 'فعل', '/kʊk/', 'My father is cooking dinner.', 'أبي يطبخ العشاء.'),
            V('wear', 'يرتدي', 'فعل', '/wer/', 'He is wearing a blue jacket.', 'إنه يرتدي سترة زرقاء.'),
            V('noise', 'ضجيج', 'اسم', '/nɔɪz/', 'What is that noise outside?', 'ما هذا الضجيج في الخارج؟')
          ],
          grammar: [
            G('المضارع المستمر: التكوين والاستخدام', 'Present Continuous: Form & Use', [
              'التكوين: الفاعل + am/is/are + الفعل + ing: I am working، He is working، They are working. والنفي بإضافة not بعد be: She isn\'t sleeping. والسؤال بتقديم be على الفاعل: Are you listening? Yes, I am. / No, I\'m not.',
              'الاستخدامات: (1) الآن: Look! It is raining. (2) فترة مؤقتة حول الحاضر: I am reading a great novel these days. (3) تغير تدريجي: My English is getting better. (4) خطة مستقبلية مؤكدة: We are meeting Ahmed tomorrow.',
              'المضارع البسيط مقابل المستمر: I play tennis every Friday (روتين) / I am playing tennis now (الآن). والأفعال مثل know, like, want, need, understand, believe أفعال حالة لا نستخدمها عادةً في المستمر: I want a glass of water الآن، وليس I am wanting.'
            ], [
              E('He\'s making breakfast at the moment.', 'إنه يُعدّ الفطور في هذه اللحظة.', 'make → making'),
              E('I\'m not watching TV; I\'m studying.', 'لا أشاهد التلفاز؛ أنا أدرس.', 'النفي: am not + ing'),
              E('What are you doing right now?', 'ماذا تفعل الآن؟', 'سؤال: What + are + فاعل + ing')
            ])
          ],
          mistakes: [
            M('I am agree with you.', 'I agree with you.', 'agree فعل حالة لا يُستخدم في المضارع المستمر، فنقول I agree مباشرة.'),
            M('She is cook dinner now.', 'She is cooking dinner now.', 'بعد is لا بد من إضافة ing للفعل: is cooking.'),
            M('He runing in the garden.', 'He is running in the garden.', 'ينقص الفعل is، ومع مضاعفة n نقول running: He is running.')
          ],
          dialogues: [
            DLG('مكالمة هاتفية: ماذا تفعل الآن؟', 'سلمى تتصل بصديقتها نور لتسألها عما تفعله في هذه اللحظة.', [
              ['سلمى', 'Hi Noor! What are you doing?', 'مرحباً نور! ماذا تفعلين؟'],
              ['نور', 'Hi Salma! I\'m cooking lunch with my mom.', 'مرحباً سلمى! أطبخ الغداء مع أمي.'],
              ['سلمى', 'Nice! Is it raining there? It\'s very windy here.', 'جميل! هل تمطر هناك؟ الجو عاصف جداً هنا.'],
              ['نور', 'No, the sun is shining. My brother is playing outside.', 'لا، الشمس مشرقة. أخي يلعب في الخارج.'],
              ['سلمى', 'Lucky you! I\'m sitting at home and waiting for the rain to stop.', 'محظوظة! أنا جالسة في المنزل أنتظر توقف المطر.'],
              ['نور', 'Don\'t worry. Call me when the weather gets better. Talk to you later!', 'لا تقلقي. اتصلبي بي عندما يتحسن الطقس. أتحدث إليك لاحقاً!']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'اختر الجملة الصحيحة:', ['Look! It is rain outside.', 'Look! It is raining outside.', 'Look! It raining outside.', 'Look! It is rainning outside.'], 1, 'المضارع المستمر: is + rain + ing = is raining (بدون مضاعفة n لأن rain ينتهي بحرفَي علّة).'),
            X.mcq('vocabulary', 'اختر الكلمة المناسبة: My father is very ____ today; he is cooking and cleaning the house.', ['busy', 'noise', 'moment', 'wait'], 0, 'busy تعني مشغول، وهو ما يناسب كثرة الأعمال في الجملة.'),
            X.fill('grammar', 'اكتب الفعل بين القوسين بصيغة المضارع المستمر:', 'Be quiet! The baby ____ (sleep).', 'is sleeping', 'الحدث يجري الآن (Be quiet!) فنستخدم is + sleeping مع الفاعل المفرد The baby.', ['\'s sleeping']),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['My', 'sister', 'is', 'writing', 'a', 'letter', 'now.'], 'الترتيب: فاعل + is + فعل + ing + مفعول + now.'),
            X.translate('ترجم إلى الإنجليزية: «انظر! الأطفال يلعبون في الحديقة الآن.»', 'Look! The children are playing in the park now.', 'الحدث يجري الآن فنستخدم المضارع المستمر are playing، و Look! للفت الانتباه.', ['Look! The children are playing in the garden now.']),
            X.listen('استمع وحدد ما يحدث الآن:', 'Mom is cooking dinner, and Dad is listening to the radio.', ['الأم تطبخ والأب يستمع إلى الراديو', 'الأب يطبخ والأم تشاهد التلفاز', 'الأم تنتظر والأب يقرأ', 'كلاهما يعمل في الحديقة'], 0, 'cooking dinner = تطبخ العشاء، و listening to the radio = يستمع إلى الراديو.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'I am agree with you.', 'I agree with you.', 'agree فعل حالة لا يُستخدم مع am + ing؛ نقول I agree with you مباشرة.'),
            X.writing('اكتب جملتين أو ثلاثاً بالإنجليزية تصف فيها ما يحدث الآن في منزلك أو صفك، مستخدماً المضارع المستمر.', 9, ['now', 'is', 'are'], 'Right now, my mother is cooking in the kitchen, and my brothers are watching TV in the living room. I am doing my English homework.', 'استخدمنا is cooking و are watching و am doing لوصف أحداث تجري في لحظة الكلام، مع now.'),
            X.speaking('اقرأ الجمل بصوت واضح مع الانتباه إلى نطق -ing وعدم نطق t في listening:', 'She\'s writing a letter and listening to the radio. The kids are running and sitting in the garden.', 'writing /ˈraɪtɪŋ/ بحذف e، و listening /ˈlɪsənɪŋ/ بـ t صامتة، و running /ˈrʌnɪŋ/، و sitting /ˈsɪtɪŋ/.')
          ],
          homework: 'انظر من نافذتك لمدة دقيقة واكتب خمس جمل بالإنجليزية عمّا يحدث الآن باستخدام المضارع المستمر (مثل: A boy is riding a bike.). قبل الدرس التالي: احفظ تصريفات been, seen, eaten, gone, done, written, bought, met.'
        }),

        L('المضارع التام: تجارب الحياة و just / already / yet', 'Present Perfect: Life Experiences', {
          objectives: [
            'تكوين المضارع التام بـ have/has + اسم المفعول (التصريف الثالث) للأفعال المنتظمة والشاذة.',
            'التحدث عن تجارب الحياة باستخدام ever و never مع المضارع التام.',
            'استخدام just و already و yet في مواضعها الصحيحة داخل الجملة.',
            'التمييز بين been to (ذهب وعاد) و gone to (ذهب ولم يعد بعد).'
          ],
          sections: [
            S('المضارع التام: تجارب الحياة', [
              'المضارع التام (Present Perfect) يتكوّن من have/has + اسم المفعول (Past participle): I have visited Turkey. She has finished her homework. ونستخدمه للحديث عن تجارب الحياة دون تحديد وقت معين: Have you ever been to Turkey? I have never eaten sushi. الحدث وقع في الماضي، لكن أثره أو نتيجته تهمّنا الآن.',
              'اسم المفعول للأفعال المنتظمة هو نفسه الماضي البسيط بإضافة -ed: visit → visited → visited، play → played → played. أما الأفعال الشاذة فلها تصريف ثالث يُحفظ: be → was/were → been، see → saw → seen، eat → ate → eaten، go → went → gone، do → did → done، write → wrote → written، buy → bought → bought، meet → met → met.',
              'كلمات مهمة: just (للتوّ) تأتي بين has واسم المفعول: She has just arrived. و already (سلفاً) في الإثبات: We have already eaten. و yet (بعد) في نهاية النفي والسؤال: I haven\'t finished yet. / Have you finished yet؟ وتذكّر الفرق: He has been to Paris (زارها وعاد) مقابل He has gone to Paris (ذهب إليها وما زال هناك).'
            ]),
            S('قصة قصيرة: هل سبق لك أن زرت تركيا؟', [
              'Nadia and Dina are talking about their travel experiences. "Have you ever been to Turkey?" asks Nadia. "Yes, I have. I went to Istanbul with my family two years ago," says Dina. "Have you ever tried Turkish tea?" "No, I haven\'t. I have never drunk it," replies Nadia. "You have already visited five countries, but I haven\'t visited any country yet!"',
              'تتحدث نادية ودينا عن تجاربهما في السفر. تسأل نادية: «هل سبق لك أن زرت تركيا؟» تقول دينا: «نعم. ذهبت إلى إسطنبول مع عائلتي قبل عامين». «هل جربت الشاي التركي من قبل؟» «لا، لم أجربه. لم أشربه قط»، تجيب نادية. «لقد زرتِ خمس دول بالفعل، لكنني لم أزر أي دولة بعد!»',
              'لاحظ: استخدمنا المضارع التام للسؤال عن التجارب (Have you ever been...؟) وللنفي بـ never (I have never drunk)، أما الحدث المحدد بزمن ماضٍ (two years ago) فجاء في الماضي البسيط (I went).'
            ])
          ],
          examples: [
            E('Have you ever been to Turkey?', 'هل سبق لك أن زرت تركيا؟', 'سؤال عن تجربة في الحياة بـ ever'),
            E('I have never eaten sushi.', 'لم آكل السوشي قط.', 'never مع المضارع التام'),
            E('She has just finished her homework.', 'لقد أنهت واجبها للتوّ.', 'just بين has واسم المفعول'),
            E('We have already bought the tickets.', 'لقد اشترينا التذاكر بالفعل.', 'already في الإثبات'),
            E('He hasn\'t called me yet.', 'لم يتصل بي بعد.', 'yet في نهاية النفي')
          ],
          pron: [
            P('been', '/bɪn/', 'بِن', 'في been to تُنطق الحركة قصيرة /ɪ/ وليس /iː/'),
            P('eaten', '/ˈiːtən/', 'إي-تِن', 'حركة طويلة /iː/ ثم مقطع خفيف'),
            P('seen', '/siːn/', 'سين', 'حركة طويلة /iː/، وهي التصريف الثالث من see'),
            P('already', '/ɔːlˈredi/', 'أول-رِدي', 'النبر على المقطع الثاني'),
            P('yet', '/jet/', 'يِت', 'صوت /j/ في البداية مثل y في yes')
          ],
          vocab: [
            V('ever', 'هل سبق / في أي وقت', 'ظرف', '/ˈevər/', 'Have you ever seen snow?', 'هل سبق لك أن رأيت الثلج؟'),
            V('never', 'أبداً / قطّ', 'ظرف', '/ˈnevər/', 'I have never been to London.', 'لم أزر لندن قط.'),
            V('already', 'بالفعل / سلفاً', 'ظرف', '/ɔːlˈredi/', 'She has already finished her work.', 'لقد أنهت عملها بالفعل.'),
            V('yet', 'بعد', 'ظرف', '/jet/', 'Have you eaten yet?', 'هل أكلت بعد؟'),
            V('just', 'للتوّ', 'ظرف', '/dʒʌst/', 'They have just arrived at the airport.', 'لقد وصلوا إلى المطار للتوّ.'),
            V('finish', 'ينهي', 'فعل', '/ˈfɪnɪʃ/', 'I have finished my project.', 'لقد أنهيت مشروعي.'),
            V('famous', 'مشهور', 'صفة', '/ˈfeɪməs/', 'Istanbul is famous for its mosques.', 'إسطنبول مشهورة بمساجدها.'),
            V('before', 'من قبل / قبل', 'ظرف / حرف جر', '/bɪˈfɔːr/', 'Have you met him before?', 'هل قابلته من قبل؟')
          ],
          grammar: [
            G('المضارع التام: التكوين واستخدامات just / already / yet', 'Present Perfect: Form & Time Markers', [
              'التكوين: have/has + اسم المفعول (التصريف الثالث). نستخدم have مع I/You/We/They و has مع He/She/It: I have seen the film. She has written a letter. والنفي: haven\'t / hasn\'t + اسم المفعول: He hasn\'t eaten yet. والسؤال: Have/Has + الفاعل + اسم المفعول: Have you ever been to Turkey?',
              'مواضع الظروف: just و already تأتيان بين have/has واسم المفعول: She has just left. / I have already done my homework. أما yet فتأتي في نهاية النفي والسؤال: We haven\'t decided yet. / Has he arrived yet? و never تأتي بين have/has واسم المفعول: I have never tried Thai food.',
              'been to أم gone to؟ been to تعني ذهب إلى مكان ثم عاد: Sara has been to Rome three times (زارتها وعادت). أما gone to فتعني ذهب إليه وما زال هناك: Where is Ali? He has gone to the bank (ذهب ولم يعد بعد).'
            ], [
              E('Has he finished the report yet? — No, not yet.', 'هل أنهى التقرير بعد؟ — لا، ليس بعد.', 'yet في نهاية السؤال'),
              E('They have already seen that film.', 'لقد شاهدوا ذلك الفيلم بالفعل.', 'already بين have واسم المفعول'),
              E('My father has gone to Dubai. He will be back on Friday.', 'سافر أبي إلى دبي. سيعود يوم الجمعة.', 'gone to: ذهب ولم يعد بعد')
            ])
          ],
          mistakes: [
            M('I have seen him yesterday.', 'I saw him yesterday.', 'مع الزمن المحدد في الماضي مثل yesterday نستخدم الماضي البسيط لا المضارع التام.'),
            M('Have you ever went to London?', 'Have you ever been to London?', 'بعد have في المضارع التام نستخدم اسم المفعول been لا الماضي went، و been to تعني زار وعاد.'),
            M('She has already finish her work.', 'She has already finished her work.', 'بعد has/have يأتي اسم المفعول finished وليس المصدر finish.')
          ],
          dialogues: [
            DLG('مقارنة تجارب السفر', 'ليلى وأمل تتحدثان عن البلدان التي زارتها كل منهما.', [
              ['ليلى', 'Have you ever been to Turkey, Amal?', 'هل سبق لك أن زرت تركيا يا أمل؟'],
              ['أمل', 'Yes, I have. I went to Istanbul last summer.', 'نعم. ذهبت إلى إسطنبول الصيف الماضي.'],
              ['ليلى', 'Wow! Have you tried Turkish ice cream?', 'رائع! هل جربت الآيس كريم التركي؟'],
              ['أمل', 'Yes, I have. It was delicious! Have you ever been abroad?', 'نعم، جربته. كان لذيذاً! هل سبق لك أن سافرت إلى الخارج؟'],
              ['ليلى', 'No, I haven\'t. I have never visited another country.', 'لا، لم أفعل. لم أزر أي بلد آخر قط.'],
              ['أمل', 'Don\'t worry. We\'ll travel together one day!', 'لا تقلقي. سنسافر معاً يوماً ما!']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'اختر الجملة الصحيحة:', ['She has went to Paris.', 'She has gone to Paris.', 'She have gone to Paris.', 'She has go to Paris.'], 1, 'مع She نستخدم has، وبعدها اسم المفعول gone: She has gone to Paris.'),
            X.mcq('vocabulary', 'اختر الظرف المناسب: I have ____ finished my homework, so I can help you now.', ['never', 'yet', 'already', 'ago'], 2, 'already تعني بالفعل/سلفاً وتأتي في الإثبات بين have واسم المفعول: have already finished.'),
            X.fill('grammar', 'أكمل الجملة باسم المفعول الصحيح للفعل (see):', 'Have you ever ____ a whale?', 'seen', 'اسم المفعول من see هو seen: Have you ever seen a whale?'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['I', 'have', 'never', 'been', 'to', 'London.'], 'الترتيب: فاعل + have + never + اسم المفعول been + to + المكان.'),
            X.translate('ترجم إلى الإنجليزية: «هل جربت الطعام الياباني من قبل؟»', 'Have you ever tried Japanese food?', 'نسأل عن تجربة في الحياة بـ Have you ever + اسم المفعول (tried)...؟ ويمكن استخدام before بدلاً من ever.', ['Have you tried Japanese food before?', 'Have you ever tried Japanese food before?']),
            X.listen('استمع وحدد ما يعنيه المتحدث:', 'I have just finished my exam, and I haven\'t seen my friends yet.', ['أنهى الاختبار للتوّ ولم يرَ أصدقاءه بعد', 'لم يبدأ الاختبار بعد ورأى أصدقاءه', 'أنهى الاختبار ورأى أصدقاءه بالفعل', 'لم ينهِ الاختبار وسيرى أصدقاءه غداً'], 0, 'just = للتوّ مع finished، و yet = بعد في نهاية النفي haven\'t seen.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'I have seen him yesterday.', 'I saw him yesterday.', 'yesterday وقت محدد في الماضي، فنستخدم الماضي البسيط saw لا المضارع التام.'),
            X.writing('اكتب جملتين أو ثلاثاً بالإنجليزية عن تجاربك في الحياة باستخدام المضارع التام (ever / never / already).', 9, ['have', 'never', 'already'], 'I have never been to Europe, but I have already visited three cities in my country. I have also tried many delicious foods.', 'استخدمنا have never + اسم المفعول لتجربة لم تحدث، و have already + اسم المفعول لتجربة حدثت.'),
            X.speaking('اقرأ الجمل بصوت واضح مع الانتباه إلى نطق been /bɪn/ و just /dʒʌst/ و yet /jet/:', 'I have just been to the market. Have you been there yet?', 'been تُنطق /bɪn/ بحركة قصيرة، و just /dʒʌst/، و yet /jet/.')
          ],
          homework: 'اكتب قائمة من خمس جمل عن تجارب حياتك: ثلاث جمل بـ I have already / I have never وجملتين بسؤال Have you ever...؟. قبل الدرس التالي: راجع أسماء أقسام الوجبة ومفردات المطعم.'
        })
      ]
    },

    /* ================= a2-t4: مواقف التواصل ================= */
    {
      id: 'a2-t4', slug: 'everyday-situations', icon: 'briefcase', color: '#0EA5E9',
      ar: 'مواقف التواصل', en: 'Everyday Situations',
      desc: 'المطعم والتسوق، السفر والاتجاهات، وطلبات الحجز والمحادثات العملية.',
      lessons: [
        L('في المطعم والتسوق: طلبات وحجوزات', 'At the Restaurant & Shops', {
          objectives: [
            'حجز طاولة في مطعم وطلب الطعام بأسلوب مهذب باستخدام I\'d like... / Could I have...?',
            'تسمية أقسام الوجبة: starter، main course، dessert وطلب كل قسم.',
            'طلب الحساب والدفع نقداً أو بالبطاقة وطلب الإيصال.',
            'استخدام Could/Would المهذبة في الطلبات بدلاً من صيغ الأمر المباشرة.'
          ],
          sections: [
            S('في المطعم: الحجز والطلب بأسلوب مهذب', [
              'عند الوصول إلى المطعم نحتاج إلى حجز طاولة: I\'d like to book a table for two, please. أو نسأل: Do you have a table for three? وإذا كان لدينا حجز مسبق نقول: I have a reservation under the name Ali. ثم نطلب الطعام بأدب: Could I have the soup, please? / I\'ll have the chicken for my main course. ونتجنب صيغ الأمر المباشرة مثل Give me... لأنها تبدو غير مهذبة.',
              'تتكوّن الوجبة عادةً من: starter (مقبلات) ثم main course (الطبق الرئيسي) ثم dessert (حلوى). وللسؤال عن التوصية نقول: What do you recommend? وللطلب بأدب نستخدم Could I have...? / Could we have...? / I\'d like... / Would you bring us...? ومن التعبيرات المفيدة: Still or sparkling water? — Still, please.',
              'بعد الطعام نطلب الحساب بأدب: Could we have the bill, please? ويسأل النادل: How would you like to pay? فنقول: By card / In cash. وإذا احتجنا إيصالاً نقول: Could I have a receipt, please? وكلمة dessert تعني الحلوى وتُنطق /dɪˈzɜːrt/ بنبر على المقطع الثاني، أما desert /ˈdezərt/ فهي الصحراء.'
            ]),
            S('قصة قصيرة: عشاء في المطعم الإيطالي', [
              'Last night, Sami and his wife wanted to celebrate their anniversary. Sami called the restaurant and said, "I\'d like to book a table for two at seven o\'clock." When they arrived, the waiter smiled and asked, "Do you have a reservation?" "Yes, under the name Sami," he replied. They ordered a tomato starter, two pasta dishes for the main course, and a chocolate dessert. At the end, Sami asked politely, "Could we have the bill, please?" and paid by card.',
              'الليلة الماضية، أراد سامي وزوجته الاحتفال بذكرى زواجهما. اتصل سامي بالمطعم وقال: «أودّ حجز طاولة لشخصين في السابعة». وعندما وصلا، ابتسم النادل وسأل: «هل لديكما حجز؟» فأجاب: «نعم، باسم سامي». طلبا مقبلات بالطماطم، وطبقَي مكرونة كطبق رئيسي، وحلوى شوكولاتة. في النهاية سأل سامي بأدب: «هل يمكننا الحصول على الحساب من فضلك؟» ودفع بالبطاقة.',
              'لاحظ: العبارتان المهذبتان I\'d like to book و Could we have the bill, please? هما الصيغتان المناسبتان في المطعم، و reservation = حجز، و bill = الحساب.'
            ])
          ],
          examples: [
            E('I\'d like to book a table for two, please.', 'أودّ حجز طاولة لشخصين من فضلك.', 'حجز طاولة بأسلوب مهذب'),
            E('I have a reservation under the name Huda.', 'لديّ حجز باسم هدى.', 'إخبار النادل بالحجز المسبق'),
            E('Could I have the fish for my main course?', 'هل يمكنني الحصول على السمك كطبق رئيسي؟', 'طلب مهذب بـ Could I have...?'),
            E('What would you recommend for dessert?', 'بماذا تنصح للحلوى؟', 'السؤال عن توصية النادل'),
            E('Could we have the bill, please? We\'d like to pay by card.', 'هل يمكننا الحصول على الحساب من فضلك؟ نودّ الدفع بالبطاقة.', 'طلب الحساب والدفع بالبطاقة')
          ],
          pron: [
            P('reservation', '/ˌrezərˈveɪʃən/', 'رِزِر-فِي-شِن', 'النبر على المقطع الثالث، وحرف s يُنطق /z/'),
            P('dessert', '/dɪˈzɜːrt/', 'دِ-زِرت', 'النبر على المقطع الثاني ومعناها «حلوى»؛ أما desert /ˈdezərt/ فتعني «صحراء»'),
            P('receipt', '/rɪˈsiːt/', 'رِ-سيت', 'حرف p صامت لا يُنطق، والحركة الأخيرة طويلة /iː/'),
            P('course', '/kɔːrs/', 'كورس', 'حركة طويلة /ɔːr/ ثم s في النهاية'),
            P('cash', '/kæʃ/', 'كاش', 'صوت /ʃ/ في النهاية مثل sh في she')
          ],
          vocab: [
            V('reservation', 'حجز', 'اسم', '/ˌrezərˈveɪʃən/', 'I have a reservation for two at seven.', 'لديّ حجز لشخصين في السابعة.'),
            V('starter', 'مقبلات / طبق أول', 'اسم', '/ˈstɑːrtər/', 'Would you like a starter before the main course?', 'هل تودّ مقبلات قبل الطبق الرئيسي؟'),
            V('main course', 'الطبق الرئيسي', 'اسم', '/ˌmeɪn ˈkɔːrs/', 'The chicken is the main course.', 'الدجاج هو الطبق الرئيسي.'),
            V('dessert', 'حلوى', 'اسم', '/dɪˈzɜːrt/', 'We had ice cream for dessert.', 'تناولنا الآيس كريم حلوىً.'),
            V('order', 'يطلب / طلب', 'فعل / اسم', '/ˈɔːrdər/', 'Are you ready to order?', 'هل أنت مستعد للطلب؟'),
            V('bill', 'الحساب / الفاتورة', 'اسم', '/bɪl/', 'Could we have the bill, please?', 'هل يمكننا الحصول على الحساب من فضلك؟'),
            V('cash', 'نقداً', 'اسم', '/kæʃ/', 'I\'d like to pay in cash.', 'أودّ الدفع نقداً.'),
            V('receipt', 'إيصال', 'اسم', '/rɪˈsiːt/', 'Could I have a receipt, please?', 'هل يمكنني الحصول على إيصال من فضلك؟')
          ],
          grammar: [
            G('الطلبات المهذبة بـ Could / Would / I\'d like', 'Polite Requests', [
              'في المطعم والمتجر نستخدم صيغاً مهذبة بدلاً من صيغ الأمر: Could I have the bill, please? (أفضل من Give me the bill) و Could we have a table for two? و Would you bring us some water, please? و I\'d like the soup, please.',
              'الصيغ الأساسية: Could I/we + have + الاسم + please? للطلب، و Could you + مصدر + please? لطلب خدمة من الآخرين، و Would you like...? للعرض على الضيف: Would you like something to drink? و I\'d like (= I would like) + اسم / to + مصدر للتعبير عن الرغبة: I\'d like to book a table. I\'d like the pasta.',
              'في المتجر: Can I help you? — I\'m just looking, thanks. / I\'m looking for a jacket. / How much is it? / Can I try it on? / I\'ll take it. وفي المطعم: Are you ready to order? — Yes, I\'ll have the steak, please. / Anything else? — No, thank you. That\'s all.'
            ], [
              E('Would you like something to drink? — Just water, please.', 'هل تودّ شيئاً تشربه؟ — ماء فقط من فضلك.', 'عرض مهذب على الضيف'),
              E('I\'d like to book a table for four at eight.', 'أودّ حجز طاولة لأربعة أشخاص في الثامنة.', 'I\'d like to + مصدر'),
              E('Excuse me, could you bring us another fork?', 'عفواً، هل يمكنك إحضار شوكة أخرى لنا؟', 'طلب خدمة بـ Could you...?')
            ])
          ],
          mistakes: [
            M('Give me the bill.', 'Could we have the bill, please?', 'صيغة الأمر المباشرة تبدو غير مهذبة؛ نستخدم Could we have... please? في المطاعم.'),
            M('I have reservation for two.', 'I have a reservation for two.', 'reservation اسم معدود مفرد، فنستخدم a قبلها: a reservation.'),
            M('I want a desert, please.', 'I\'d like a dessert, please.', 'dessert (حلوى) تُكتب بحرفي s وتُنطق /dɪˈzɜːrt/، أما desert (صحراء) فمعناها مختلف تماماً.')
          ],
          dialogues: [
            DLG('في المطعم', 'زبون وزوجته يصلان إلى المطعم ويتحدثان مع النادل.', [
              ['النادل', 'Good evening! Do you have a reservation?', 'مساء الخير! هل لديكما حجز؟'],
              ['الزبون', 'Yes, we do. It\'s under the name Omar, for two people.', 'نعم. الحجز باسم عمر لشخصين.'],
              ['النادل', 'Welcome, Mr. Omar. Here is your table. Are you ready to order?', 'أهلاً بك يا سيد عمر. هذه طاولتكما. هل أنتما مستعدان للطلب؟'],
              ['الزبون', 'Yes. I\'d like the soup for a starter, and the grilled chicken for my main course.', 'نعم. أودّ الحساء مقبلات، والدجاج المشوي طبقاً رئيسياً.'],
              ['النادل', 'And for you, madam?', 'ولكِ يا سيدتي؟'],
              ['الزوجة', 'Could I have the fish and a green salad, please? And we\'d like some water.', 'هل يمكنني الحصول على السمك وسلطة خضراء من فضلك؟ ونودّ بعض الماء.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'اختر الطلب الأكثر تهذيباً في المطعم:', ['Give me the bill.', 'Could we have the bill, please?', 'Bill, now!', 'I want bill.'], 1, 'الصيغة المهذبة هي Could we have the bill, please? أما صيغ الأمر المباشرة فغير مهذبة.'),
            X.mcq('vocabulary', 'اختر الكلمة المناسبة: After the main course, we had chocolate cake for ____.', ['starter', 'dessert', 'receipt', 'cash'], 1, 'dessert تعني الحلوى، وتؤكل عادةً بعد الطبق الرئيسي.'),
            X.fill('grammar', 'أكمل الطلب المهذب بالكلمة الصحيحة:', '____ I have a glass of water, please?', 'Could', 'الطلب المهذب يبدأ بـ Could I have... please? ويمكن أيضاً استخدام Can أو May.', ['Can', 'May']),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['I\'d', 'like', 'to', 'book', 'a', 'table', 'for', 'two.'], 'الترتيب: I\'d like + to + مصدر (book) + a table + for two.'),
            X.translate('ترجم إلى الإنجليزية: «هل يمكننا الحصول على الحساب من فضلك؟»', 'Could we have the bill, please?', 'طلب الحساب بأدب يكون بـ Could we have the bill, please?', ['Can we have the bill, please?', 'Could we have the check, please?']),
            X.listen('استمع وحدد كيف يريد الزبون الدفع:', 'Could we have the bill, please? We\'d like to pay in cash.', ['بالبطاقة', 'نقداً', 'بشيك', 'بتطبيق الهاتف'], 1, 'in cash تعني نقداً، والزبون قال إنه يريد الدفع نقداً.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'I have reservation under the name Ali.', 'I have a reservation under the name Ali.', 'reservation اسم مفرد معدود فلا بد من أداة النكرة a قبله: a reservation.'),
            X.writing('اكتب جملتين أو ثلاثاً بالإنجليزية: أنت في مطعم وستطلب مقبلات وطبقاً رئيسياً وحلوى، ثم تطلب الحساب بأدب.', 10, ['like', 'dessert', 'bill'], 'I\'d like the soup as a starter and grilled chicken for my main course. For dessert, I\'d like ice cream. Could we have the bill, please?', 'استخدمنا I\'d like للطلب و Could we have... please? لطلب الحساب بأدب.'),
            X.speaking('اقرأ الجمل بصوت واضح مع الانتباه إلى نطق dessert /dɪˈzɜːrt/ و receipt /rɪˈsiːt/:', 'I\'d like a dessert, please. Could I have the receipt?', 'dessert تُنطق /dɪˈzɜːrt/ بالنبر على المقطع الثاني، و receipt /rɪˈsiːt/ بحرف p صامت.')
          ],
          homework: 'اكتب قائمة طعام لعشاء كامل (starter, main course, dessert) بالإنجليزية، ثم اكتب حواراً قصيراً من أربعة أسطر بين نادل وزبون يطلب الحساب. قبل الدرس التالي: راجع مفردات المطار وأسئلة الاتجاهات.'
        }),

        L('السفر والاتجاهات: في المطار والمدينة', 'Travel & Directions: Airport & City', {
          objectives: [
            'استخدام مفردات المطار الأساسية: flight, gate, luggage, passport, boarding pass, delayed.',
            'طلب الاتجاهات بأدب: Excuse me, how do I get to...? وفهم الإجابة: go straight, turn left/right.',
            'استخدام حروف المكان: opposite, next to, across from.',
            'السؤال عن المسافة والمدة: How far is it? و How long does it take?'
          ],
          sections: [
            S('في المطار وفي المدينة: السفر والاتجاهات', [
              'في المطار: تُسمّى الرحلة flight، ورقم البوابة gate، والأمتعة luggage (اسم غير معدود لا يُجمع ولا يأخذ a)، وجواز السفر passport، وبطاقة الصعود boarding pass. وإذا تأخرت الرحلة نقول: The flight is delayed. ونسأل: Which gate is flight BA 204? / Where is the check-in desk?',
              'لطلب الاتجاهات في المدينة نبدأ دائماً بعبارة مهذبة: Excuse me, how do I get to the National Museum? أو Could you tell me the way to...? والإجابة تكون: Go straight ahead, then turn left / turn right at the traffic lights. It\'s opposite the bank / next to the café / across from the station.',
              'للسؤال عن المسافة: How far is it? — It\'s about ten minutes on foot. وللسؤال عن المدة: How long does it take? — It takes about fifteen minutes by bus. وتذكّر: go straight بدون to (وليس go to straight)، و turn left/right بدون to أيضاً، و luggage غير معدود فنقول: My luggage is heavy (وليس My luggages are heavy).'
            ]),
            S('قصة قصيرة: رحلة متأخرة وغريب لطيف', [
              'Last month, Huda arrived at the airport early for her flight to Rome. She had her passport and boarding pass in her hand, and her luggage was not very heavy. Suddenly, the screen showed: "Flight AZ 315 — Delayed." Huda looked worried because she didn\'t know the city. A kind stranger smiled and said, "Don\'t worry. Let\'s go to the café near Gate 12 and wait together." He also helped her call her hotel, and they became friends during the long wait.',
              'الشهر الماضي، وصلت هدى إلى المطار مبكراً لرحلتها إلى روما. كان جواز سفرها وبطاقة صعودها في يدها، ولم تكن أمتعتها ثقيلة جداً. وفجأة ظهر على الشاشة: «الرحلة AZ 315 — متأخرة». بدت هدى قلقة لأنها لم تكن تعرف المدينة. ابتسم غريب لطيف وقال: «لا تقلقي. لنذهب إلى المقهى قرب البوابة 12 وننتظر معاً». وساعدها أيضاً في الاتصال بفندقها، وأصبحا صديقين خلال الانتظار الطويل.',
              'لاحظ: delayed = متأخرة، و luggage = أمتعة (اسم غير معدود)، و gate = بوابة، و boarding pass = بطاقة الصعود، و near = قرب.'
            ])
          ],
          examples: [
            E('Excuse me, how do I get to the station?', 'عفواً، كيف أصل إلى المحطة؟', 'سؤال مهذب عن الاتجاهات'),
            E('Go straight ahead and turn left at the bank.', 'امشِ إلى الأمام مباشرة ثم انعطف يساراً عند المصرف.', 'إعطاء الاتجاهات'),
            E('The museum is opposite the post office.', 'المتحف مقابل مكتب البريد.', 'opposite = في الجهة المقابلة'),
            E('How far is it? — It\'s about ten minutes on foot.', 'كم تبعد؟ — حوالي عشر دقائق سيراً على الأقدام.', 'السؤال عن المسافة'),
            E('How long does it take by taxi? — About twenty minutes.', 'كم تستغرق بالسيارة الأجرة؟ — حوالي عشرين دقيقة.', 'السؤال عن المدة بـ How long')
          ],
          pron: [
            P('flight', '/flaɪt/', 'فلايت', 'مقطع واحد يبدأ بمجموعة fl ثم حركة /aɪ/'),
            P('luggage', '/ˈlʌɡɪdʒ/', 'لَ-جِج', 'النبر على المقطع الأول، والحرفان gg يُنطقان صوت /ɡ/ واحدة، والنهاية /ɪdʒ/'),
            P('passport', '/ˈpæspɔːrt/', 'باس-بورت', 'النبر على المقطع الأول، والحرفان au يُنطقان /ɔː/'),
            P('straight', '/streɪt/', 'ستريت', 'الحرفان gh صامتان تماماً، والحركة /eɪ/'),
            P('opposite', '/ˈɑːpəzɪt/', 'أا-بُ-زِت', 'النبر على المقطع الأول، وحرف s يُنطق /z/')
          ],
          vocab: [
            V('flight', 'رحلة جوية', 'اسم', '/flaɪt/', 'Our flight to Rome leaves at nine.', 'رحلتنا الجوية إلى روما تقلع في التاسعة.'),
            V('gate', 'بوابة (في المطار)', 'اسم', '/ɡeɪt/', 'Flight BA 204 leaves from Gate 5.', 'الرحلة BA 204 تقلع من البوابة 5.'),
            V('luggage', 'أمتعة', 'اسم (غير معدود)', '/ˈlʌɡɪdʒ/', 'My luggage is very heavy.', 'أمتعتي ثقيلة جداً.'),
            V('passport', 'جواز سفر', 'اسم', '/ˈpæspɔːrt/', 'Please show me your passport.', 'أرني جواز سفرك من فضلك.'),
            V('delayed', 'متأخر', 'صفة', '/dɪˈleɪd/', 'The flight is delayed by two hours.', 'الرحلة متأخرة ساعتين.'),
            V('straight', 'مستقيماً / إلى الأمام', 'ظرف', '/streɪt/', 'Go straight for two blocks.', 'امشِ إلى الأمام مباشرة لمسافة مربعين سكنيين.'),
            V('opposite', 'مقابل', 'حرف جر / صفة', '/ˈɑːpəzɪt/', 'The hotel is opposite the mosque.', 'الفندق مقابل المسجد.'),
            V('turn', 'ينعطف / يستدير', 'فعل', '/tɜːrn/', 'Turn right at the corner.', 'انعطف يميناً عند الزاوية.')
          ],
          grammar: [
            G('السؤال عن الاتجاهات وإعطاؤها', 'Asking for & Giving Directions', [
              'أسئلة الاتجاهات الشائعة: Excuse me, how do I get to + المكان؟ / Could you tell me the way to + المكان؟ / Where is + المكان؟ / Is it far from here? وتبدأ دائماً بـ Excuse me لتكون مهذبة. ولاحظ ترتيب السؤال: How + can I + get to...? أو How do I get to...? ولا نقول How I can get...?',
              'إعطاء الاتجاهات: Go straight (ahead). / Turn left at the traffic lights. / Turn right at the corner. / Take the second street on the left. ولتحديد الموقع: It\'s on your right. / It\'s next to the pharmacy. / It\'s opposite the bank. / It\'s across from the park. / It\'s between the café and the shop.',
              'المسافة والمدة: How far is it? — It\'s about 500 meters from here. / How long does it take on foot? — It takes ten minutes. وتذكّر أن luggage غير معدود: My luggage is heavy، وليس My luggages are heavy؛ ونقول a piece of luggage للإشارة إلى حقيبة واحدة.'
            ], [
              E('How can I get to the train station?', 'كيف يمكنني الوصول إلى محطة القطار؟', 'How can I get to + المكان'),
              E('Go straight and take the second turning on the right.', 'امشِ مستقيماً ثم خذ المنعطف الثاني يميناً.', 'إعطاء الاتجاهات بالتفصيل'),
              E('The pharmacy is next to the bakery, across from the school.', 'الصيدلية بجوار المخبز، مقابل المدرسة.', 'next to / across from')
            ])
          ],
          mistakes: [
            M('How I can get to the station?', 'How can I get to the station?', 'في السؤال يسبق الفعل المساعد can الفاعل I: How can I get...?'),
            M('Turn to left at the bank.', 'Turn left at the bank.', 'لا نضع to قبل left/right في الاتجاهات: turn left، turn right.'),
            M('My luggages are heavy.', 'My luggage is heavy.', 'luggage اسم غير معدود، فلا يُجمع ولا يأخذ are: My luggage is heavy.')
          ],
          dialogues: [
            DLG('سؤال أحد المارة عن الطريق إلى المتحف', 'سائح يسأل رجلاً في الشارع عن طريق المتحف الوطني.', [
              ['السائح', 'Excuse me, how do I get to the National Museum?', 'عفواً، كيف أصل إلى المتحف الوطني؟'],
              ['الرجل', 'Go straight ahead and turn right at the second traffic lights.', 'امشِ إلى الأمام مباشرة ثم انعطف يميناً عند إشارة المرور الثانية.'],
              ['السائح', 'Is it far from here?', 'هل هو بعيد من هنا؟'],
              ['الرجل', 'No, it\'s about ten minutes on foot. It\'s opposite the big hotel.', 'لا، يبعد حوالي عشر دقائق سيراً على الأقدام. إنه مقابل الفندق الكبير.'],
              ['السائح', 'Great! And how long does it take by bus?', 'رائع! وكم يستغرق بالحافلة؟'],
              ['الرجل', 'About five minutes. The bus stop is next to the bank over there. Enjoy your visit!', 'حوالي خمس دقائق. موقف الحافلات بجوار المصرف هناك. استمتع بزيارتك!']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'اختر السؤال الصحيح عن الاتجاهات:', ['How I can get to the museum?', 'How can I get to the museum?', 'How I get can to the museum?', 'How can get I to the museum?'], 1, 'ترتيب السؤال: How + can + I + get to...? (الفعل المساعد قبل الفاعل).'),
            X.mcq('vocabulary', 'اختر الكلمة المناسبة: Please go to ____ 12; your flight is boarding now.', ['gate', 'luggage', 'passport', 'receipt'], 0, 'gate تعني بوابة الصعود في المطار، والجملة تطلب الذهاب إلى البوابة 12.'),
            X.fill('grammar', 'أكمل الجملة بالكلمة الصحيحة (اتجاه):', 'Go ____ ahead and turn right at the traffic lights.', 'straight', 'عبارة go straight ahead تعني «امشِ إلى الأمام مباشرة»، ولا نضع to قبل straight.'),
            X.order('رتّب الكلمات لتكوين سؤال صحيح:', ['Excuse', 'me,', 'how', 'do', 'I', 'get', 'to', 'the', 'airport?'], 'نبدأ بـ Excuse me ثم أداة الاستفهام how + do + الفاعل + المصدر get + to + المكان.'),
            X.translate('ترجم إلى الإنجليزية: «كم يستغرق الذهاب إلى المتحف سيراً على الأقدام؟»', 'How long does it take to get to the museum on foot?', 'للسؤال عن المدة نستخدم How long does it take...? و on foot تعني سيراً على الأقدام.', ['How long does it take to go to the museum on foot?', 'How long does it take to walk to the museum?']),
            X.listen('استمع وحدد حالة الرحلة:', 'Attention, please. Flight BA 204 to London is delayed by one hour.', ['الرحلة أقلعت في موعدها', 'الرحلة متأخرة ساعة واحدة', 'الرحلة أُلغيت', 'الرحلة متأخرة ساعتين'], 1, 'delayed by one hour تعني متأخرة بمقدار ساعة واحدة.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'My luggages are very heavy.', 'My luggage is very heavy.', 'luggage اسم غير معدود فلا يُجمع ولا يأخذ are: My luggage is very heavy.'),
            X.writing('اكتب جملتين أو ثلاثاً بالإنجليزية: أنت في المطار وتسأل موظفاً عن البوابة، ثم تسأل شخصاً في المدينة عن طريق فندقك.', 10, ['gate', 'flight', 'straight'], 'Excuse me, which gate is my flight to Rome? Then, in the city, I ask a man, "How do I get to my hotel?" He says, "Go straight and turn left."', 'استخدمنا which gate للسؤال عن البوابة في المطار، و Go straight and turn left لإعطاء الاتجاهات.'),
            X.speaking('اقرأ الجملة بصوت واضح مع الانتباه إلى النطق الصحيح لـ flight و straight و luggage:', 'Our flight is delayed, so please go straight to Gate 5 with your luggage.', 'flight /flaɪt/، و straight /streɪt/ بحرفي gh صامتين، و luggage /ˈlʌɡɪdʒ/ بالنبر على المقطع الأول.')
          ],
          homework: 'ارسم خريطة صغيرة لحيّك وحدد عليها ثلاثة أماكن (مثل: bank, pharmacy, café)، ثم اكتب اتجاهات بالإنجليزية من منزلك إلى كل مكان باستخدام go straight, turn left/right, opposite, next to. قبل الدرس التالي: راجع كل مفردات المستوى A2.'
        })
      ]
    }
  ]
};
