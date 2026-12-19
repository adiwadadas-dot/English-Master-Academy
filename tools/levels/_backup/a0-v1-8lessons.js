'use strict';
/* المستوى A0 — المبتدئ التام (مستوى الأبجديات) — الفيديو يبدأ عند 00:05:00 */
const { S, E, V, P, G, M, DLG, L, X } = require('../helpers');

module.exports = {
  code: 'A0', ar: 'مستوى الأبجديات', en: 'Absolute Beginner', color: '#0D9488', order: 1,
  desc: 'تأسيس من الصفر تماماً: الأبجدية والأصوات، الحركات القصيرة والطويلة، التحيات والتعارف، الأرقام والوقت، وأول جمل وأسئلة تكوّنها بالإنجليزية.',
  tracks: [
    /* ================= a0-t1: الحروف والأصوات ================= */
    {
      id: 'a0-t1', slug: 'alphabet-and-sounds', icon: 'book', color: '#0D9488',
      ar: 'الحروف والأصوات', en: 'The Alphabet & Sounds',
      desc: 'أسماء الحروف الـ26 وطريقة التهجئة، ثم أصوات الحركات القصيرة والطويلة والأصوات غير الموجودة في العربية (P/B، V/F، TH).',
      lessons: [
        L('الأبجدية الإنجليزية: 26 حرفاً وأسماؤها', 'The English Alphabet & Letter Names', {
          objectives: [
            'نطق أسماء الحروف الإنجليزية الـ26 بدقة والتمييز بين المتشابهة صوتياً (B/P، G/J، M/N).',
            'تهجئة الأسماء والكلمات البسيطة حرفاً بحرف (Spelling) باستخدام أسماء الحروف.',
            'التمييز بين الحروف الكبيرة (Capital) والصغيرة (Small) ومواضع كل منهما.',
            'معرفة الحروف العلّة الخمسة (A, E, I, O, U) ودور حرف Y.'
          ],
          sections: [
            S('أسماء الحروف: كيف يُقرأ الحرف الإنجليزي؟', [
              'الأبجدية الإنجليزية (The Alphabet) تتكوّن من 26 حرفاً لاتينياً: 5 حروف علّة (Vowels) هي A, E, I, O, U، وحرف Y يعمل أحياناً حركةً (happy) وأحياناً صامتاً (yes). ولكل حرف اسم (Letter name) يختلف عن صوته داخل الكلمة (Letter sound): اسم B هو /biː/ «بي»، لكنه في book يُنطق /b/.',
              'أسماء الحروف تُحفظ كنمط صوتي: A /eɪ/، E /iː/، I /aɪ/، O /oʊ/، U /juː/، ومعظم الباقي ينتهي بـ /-iː/ (B, C, D, G, P, T, V, Z) أو /-ɛ/ (F, L, M, N, S, X) أو /-eɪ/ (J, K). عند التهجئة نقول أسماء الحروف: Sara = S-A-R-A.',
              'نستخدم الحرف الكبير (Capital letter) في أول الجملة، وأسماء الأشخاص والأماكن، وضمير I، وأيام الأسبوع والشهور. ونستخدم الحرف الصغير (Small letter) في بقية الكلمات.'
            ]),
            S('قصة قصيرة: أول يوم في صف الإنجليزية', [
              'Today is my first English class. The teacher writes the alphabet on the board: A, B, C ... Z. She says, "There are twenty-six letters." Then she asks me, "Can you spell your name?" I say, "Yes! S-A-M-I." Everyone smiles.',
              'اليوم أول حصة إنجليزية لي. تكتب المعلمة الأبجدية على السبورة: A, B, C ... Z، وتقول: «يوجد ستة وعشرون حرفاً». ثم تسألني: «هل تستطيع تهجئة اسمك؟» فأقول: «نعم! S-A-M-I». يبتسم الجميع.',
              'لاحظ: letter اسم الحرف، أما sound فهو صوته؛ وعند التهجئة ننطق الأسماء لا الأصوات.'
            ])
          ],
          examples: [
            E('The English alphabet has twenty-six letters.', 'الأبجدية الإنجليزية فيها ستة وعشرون حرفاً.', 'حقيقة أساسية'),
            E('A, E, I, O and U are vowels.', 'A وE وI وO وU حروف علّة.', 'الحروف المتحركة الخمسة'),
            E('My name is Sara: S-A-R-A.', 'اسمي سارة: S-A-R-A.', 'التهجئة بأسماء الحروف'),
            E('I am a student.', 'أنا طالب.', 'ضمير I يُكتب دائماً كبيراً'),
            E('The letter B comes after A.', 'الحرف B يأتي بعد A.', 'ترتيب أبجدي')
          ],
          pron: [
            P('A', '/eɪ/', 'إيه', 'اسم الحرف، أما صوته فمثل /æ/ في cat'),
            P('E', '/iː/', 'إي', 'صوت طويل، لا تقل «إيه»'),
            P('G', '/dʒiː/', 'جي', 'مثل J في كلمة judge، وليس «غ»'),
            P('J', '/dʒeɪ/', 'جيه (جاي)', 'يختلف عن G في حركة آخره'),
            P('W', '/ˈdʌbəljuː/', 'دَبَلْ-يو', 'اسمه «دبل يو» أي U المزدوجة')
          ],
          vocab: [
            V('letter', 'حرف', 'اسم', '/ˈletər/', 'The letter B comes after A.', 'الحرف B يأتي بعد A.'),
            V('alphabet', 'الأبجدية', 'اسم', '/ˈælfəbet/', 'The English alphabet has 26 letters.', 'الأبجدية الإنجليزية فيها 26 حرفاً.'),
            V('capital letter', 'حرف كبير', 'عبارة', '/ˈkæpɪtl ˈletər/', 'Start your name with a capital letter.', 'ابدأ اسمك بحرف كبير.'),
            V('vowel', 'حرف علّة', 'اسم', '/ˈvaʊəl/', 'A, E, I, O and U are vowels.', 'A وE وI وO وU حروف علّة.'),
            V('spell', 'يتهجّى', 'فعل', '/spel/', 'Can you spell your name?', 'هل تستطيع تهجئة اسمك؟'),
            V('sound', 'صوت', 'اسم', '/saʊnd/', 'The letter C has two sounds.', 'للحرف C صوتان.'),
            V('name', 'اسم', 'اسم', '/neɪm/', 'My name is Sami.', 'اسمي سامي.'),
            V('twenty-six', 'ستة وعشرون', 'عدد', '/ˌtwenti ˈsɪks/', 'There are twenty-six letters.', 'يوجد ستة وعشرون حرفاً.')
          ],
          grammar: [
            G('الحروف الكبيرة والصغيرة (Capital & Small Letters)', 'Capitalization Rules', [
              'الحرف الكبير (Capital) يُستخدم في أول الجملة دائماً، ومع أسماء الأشخاص والأماكن والجنسيات واللغات وأيام الأسبوع والشهور، وفي ضمير المتكلم I حتى لو جاء في وسط الجملة.',
              'كل ما عدا ذلك يُكتب بحروف صغيرة. تذكّر: الأسماء الشائعة (book, student, city) تبدأ صغيرة إلا إذا جاءت أول الجملة.'
            ], [
              E('My friend Omar lives in Cairo.', 'صديقي عمر يعيش في القاهرة.', 'أسماء الأشخاص والأماكن كبيرة'),
              E('I speak English on Monday.', 'أتحدث الإنجليزية يوم الاثنين.', 'I واللغات والأيام كبيرة')
            ])
          ],
          mistakes: [
            M('نطق G باسم «غي»', 'G = /dʒiː/ «جي» مثل كلمة judge', 'اسم الحرف G لا يُنطق غيناً إطلاقاً، والفرق بينه وبين J في حركة الآخر.'),
            M('كتابة ضمير المتكلم i صغيراً: i am Ali.', 'I am Ali.', 'ضمير I يُكتب كبيراً دائماً في أي موضع من الجملة.'),
            M('تهجئة B كـ «باء» عند تهجئة الأسماء', 'B = /biː/ «بي»', 'نستخدم أسماء الحروف الإنجليزية لا العربية عند التهجئة: B-A-S-S-A-M.')
          ],
          dialogues: [
            DLG('في مكتب التسجيل: تهجئة الاسم', 'موظف الاستقبال يطلب من الطالب تهجئة اسمه لتسجيله في الدورة.', [
              ['الموظف', 'Good morning! What is your name, please?', 'صباح الخير! ما اسمك من فضلك؟'],
              ['الطالب', 'Good morning. My name is Hana.', 'صباح الخير. اسمي هناء.'],
              ['الموظف', 'Can you spell that, please?', 'هل يمكنك تهجئة ذلك من فضلك؟'],
              ['الطالب', 'Yes. H-A-N-A.', 'نعم. H-A-N-A.'],
              ['الموظف', 'Thank you. Welcome to the class!', 'شكراً لك. أهلاً بك في الصف!'],
              ['الطالب', 'Thank you very much!', 'شكراً جزيلاً!']
            ])
          ],
          exercises: [
            X.mcq('vocabulary', 'كم عدد حروف العلّة (Vowels) في الأبجدية الإنجليزية؟', ['3 حروف', '5 حروف (A, E, I, O, U)', '6 حروف', '26 حرفاً'], 1, 'حروف العلّة الخمسة هي A, E, I, O, U، وحرف Y يعمل أحياناً حركة وأحياناً صامتاً.'),
            X.mcq('grammar', 'أي جملة مكتوبة كتابةً صحيحة من حيث الحروف الكبيرة؟', ['i am a student.', 'I am a student.', 'I Am a student.', 'i Am a student.'], 1, 'ضمير I يُكتب كبيراً، وأول الجملة يبدأ كبيراً، وبقية الكلمات صغيرة.'),
            X.fill('grammar', 'أكمل الجملة بالعدد الصحيح:', 'There are ____ letters in the English alphabet.', 'twenty-six', 'الأبجدية الإنجليزية تتكوّن من 26 حرفاً، وتُكتب twenty-six بشرطة.', ['26', 'twenty six']),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['The', 'English', 'alphabet', 'has', 'twenty-six', 'letters.'], 'الترتيب: فاعل + فعل + مفعول به، و twenty-six صفة مركبة قبل letters.'),
            X.translate('ترجم إلى الإنجليزية: «اسمي سارة.»', 'My name is Sara.', 'نستخدم My name is + الاسم، أو I am Sara، أو الصيغة المختصرة I\'m Sara.', ['My name\'s Sara.', 'I am Sara.', 'I\'m Sara.']),
            X.listen('استمع إلى الجملة وحدد الغرض منها:', 'Can you spell your name, please?', ['طلب تهجئة الاسم', 'طلب رقم الهاتف', 'سؤال عن العنوان', 'تحية صباحية'], 0, 'spell = يتهجّى؛ والجملة تطلب تهجئة الاسم حرفاً حرفاً.'),
            X.correct('صحّح أخطاء الحروف الكبيرة في الجملة التالية:', 'my name is omar.', 'My name is Omar.', 'أول الجملة يبدأ بحرف كبير، واسم العلم Omar يبدأ بحرف كبير أيضاً.'),
            X.writing('اكتب جملتين بالإنجليزية: عرّف بنفسك ثم اذكر عدد حروف الأبجدية.', 6, ['name', 'alphabet', 'letters'], 'My name is Ali. The English alphabet has twenty-six letters.', 'استخدمنا My name is للتعريف بالنفس، و has مع الأبجدية للتعبير عن عدد الحروف.'),
            X.speaking('انطق أسماء الحروف التالية بوضوح مع الانتباه للفرق بين المتشابهات:', 'B, V, P, G, J', 'التركيز على /biː/ مقابل /piː/، و /dʒiː/ مقابل /dʒeɪ/.')
          ],
          homework: 'اكتب اسمك الكامل بحروف كبيرة (Capital Letters) على ورقة، ثم تهجّأه بصوت عالٍ مستخدماً أسماء الحروف. قبل الدرس التالي: راجع الحروف العلّة الخمسة وحاول قراءة كلمات: cat, bed, sit, hot, cup.'
        }),

        L('أصوات الحروف: الحركات والسواكن والأصوات الصعبة', 'Letter Sounds: Vowels, Consonants & Tricky Sounds', {
          objectives: [
            'التمييز بين أصوات الحركات القصيرة (Short vowels) والطويلة (Long vowels) في كلمات بسيطة.',
            'نطق الأصوات غير الموجودة في العربية: /p/ مقابل /b/، /v/ مقابل /f/، وصوتي TH.',
            'قراءة كلمات من نمط (CVC) مثل cat و bed و sit و hot و cup.',
            'معرفة قاعدة الحرف الصامت e الذي يطيل حركة الكلمة (Magic E).'
          ],
          sections: [
            S('الحركات القصيرة والطويلة (Short & Long Vowels)', [
              'لكل حرف علّة صوتان رئيسيان: قصير (Short) كما في cat /kæt/، bed /bed/، sit /sɪt/، hot /hɒt/، cup /kʌp/؛ وطويل (Long) يُنطق باسم الحرف نفسه كما في cake /keɪk/، me /miː/، bike /baɪk/، home /hoʊm/، cute /kjuːt/.',
              'أشهر طريقة لجعل الحركة طويلة هي إضافة الحرف الصامت e في نهاية الكلمة (Magic E): cap ← cape، kit ← kite. لا يُنطق e لكنه يغيّر صوت الحركة التي قبله.',
              'أما الأصوات الصعبة على الناطق بالعربية فهي: /p/ المهموس (pen) مقابل /b/ المجهور (Ben)، و /v/ المجهور (van) مقابل /f/ المهموس (fan)، وصوتا TH: المهموس /θ/ في think والمجهور /ð/ في this.'
            ]),
            S('قصة قصيرة: باز في الحديقة', [
              'Pam has a big pig. The pig is pink. Pam and the pig sit in the sun. The pig is very happy. "What a cute pig!" says Pam.',
              'لدى بام خنزير كبير. الخنزير لونه وردي. تجلس بام والخنزير في الشمس. الخنزير سعيد جداً. تقول بام: «يا له من خنزير لطيف!»',
              'لاحظ: كل الكلمات تقريباً من نمط CVC (صامت + حركة قصيرة + صامت)، فاقرأها بسرعة متساوية دون إطالة.'
            ])
          ],
          examples: [
            E('The cat is on the mat.', 'القط على السجادة.', 'حركة a القصيرة /æ/'),
            E('Pete likes cake and tea.', 'بيت يحب الكعك والشاي.', 'Magic E تطيل الحركة'),
            E('Ben has a pen in his bag.', 'بن عنده قلم في حقيبته.', 'مقارنة /b/ و /p/'),
            E('The van is very fast.', 'الشاحنة سريعة جداً.', 'صوت /v/ المجهور'),
            E('I think this book is thin.', 'أظن أن هذا الكتاب رفيع.', 'صوتا TH: /θ/ و /ð/')
          ],
          pron: [
            P('pen', '/pen/', 'پِن', 'صوت /p/ مهموس بانفجار هواء واضح دون اهتزاز'),
            P('Ben', '/ben/', 'بِن', 'صوت /b/ مجهور تهتز معه الحبال الصوتية'),
            P('van', '/væn/', 'ڤان', 'احتكاك الشفة السفلى بالأسنان العليا مع اهتزاز'),
            P('fan', '/fæn/', 'فان', 'نفس مخرج /v/ لكن دون اهتزاز'),
            P('think', '/θɪŋk/', 'ثِنك', 'طرف اللسان بين الأسنان مع خروج هواء'),
            P('this', '/ðɪs/', 'ذِس', 'طرف اللسان بين الأسنان مع اهتزاز')
          ],
          vocab: [
            V('cat', 'قط', 'اسم', '/kæt/', 'The cat is on the mat.', 'القط على السجادة.'),
            V('bed', 'سرير', 'اسم', '/bed/', 'My bed is big.', 'سريري كبير.'),
            V('sit', 'يجلس', 'فعل', '/sɪt/', 'Sit down, please.', 'اجلس من فضلك.'),
            V('hot', 'حار / ساخن', 'صفة', '/hɒt/', 'The tea is hot.', 'الشاي ساخن.'),
            V('cup', 'فنجان', 'اسم', '/kʌp/', 'This is a cup of tea.', 'هذا فنجان شاي.'),
            V('cake', 'كعكة', 'اسم', '/keɪk/', 'I like cake.', 'أحب الكعك.'),
            V('think', 'يعتقد / يظن', 'فعل', '/θɪŋk/', 'I think it is a good book.', 'أظن أنه كتاب جيد.'),
            V('very', 'جداً', 'ظرف', '/ˈveri/', 'The pig is very happy.', 'الخنزير سعيد جداً.')
          ],
          grammar: [
            G('المقاطع الصوتية البسيطة (CVC) وقاعدة Magic E', 'CVC Words & The Magic E', [
              'الكلمة البسيطة تتكوّن من صامت + حركة قصيرة + صامت (CVC): c-a-t، b-e-d، s-i-t، h-o-t، c-u-p. حركة الوسط تُنطق قصيرة وسريعة.',
              'عند إضافة e صامتة في النهاية تصبح الحركة طويلة وتُنطق باسمها: cap /kæp/ ← cape /keɪp/، kit /kɪt/ ← kite /kaɪt/، hop /hɒp/ ← hope /hoʊp/، cut /kʌt/ ← cute /kjuːt/.'
            ], [
              E('cap → cape', 'قبعة ← عباءة', 'الحركة a تحوّلت من قصيرة إلى طويلة'),
              E('sit → site', 'يجلس ← موقع', 'الحركة i أصبحت /aɪ/')
            ])
          ],
          mistakes: [
            M('نطق pen كأنها Ben (إبدال /p/ بـ /b/)', 'pen /pen/ بحبس الهواء خلف الشفتين ثم إطلاقه', 'الخلط يغيّر المعنى تماماً؛ ضع ورقة أمام فمك: يجب أن تتحرك مع /p/ دون أن تتحرك مع /b/.'),
            M('نطق very بصوت f: fery', 'very /ˈveri/ مع اهتزاز الحبال الصوتية', 'ضع يدك على حنجرتك: يجب أن تشعر باهتزاز في /v/ ولا تشعر به في /f/.'),
            M('نطق think كـ «ثِنك» بالثاء العربية', 'think /θɪŋk/ بإخراج طرف اللسان بين الأسنان', 'الثاء العربية لا تُخرج اللسان، أما /θ/ فطرف اللسان يلامس حافة الأسنان العليا مع نفَس مستمر.')
          ],
          dialogues: [
            DLG('في صف النطق: أزواج صوتية', 'المعلمة تدرّب الطلاب على التفريق بين الأصوات المتقاربة.', [
              ['المعلمة', 'Listen and repeat: pen, Ben.', 'استمعوا وردّدوا: pen، Ben.'],
              ['الطالب', 'pen, Ben.', 'پِن، بِن.'],
              ['المعلمة', 'Good! Now: fan, van.', 'جيد! الآن: fan، van.'],
              ['الطالب', 'fan, van.', 'فان، ڤان.'],
              ['المعلمة', 'Excellent! This is a thin book. Say it.', 'ممتاز! هذا كتاب رفيع. قلها.'],
              ['الطالب', 'This is a thin book.', 'هذا كتاب رفيع.']
            ])
          ],
          exercises: [
            X.mcq('vocabulary', 'أي كلمة تحتوي على حركة طويلة (Long Vowel)؟', ['sit', 'cake', 'hot', 'cup'], 1, 'كلمة cake تنتهي بـ Magic E فتُنطق حركة a طويلة /eɪ/: /keɪk/.'),
            X.mcq('listening', 'أي كلمة تبدأ بالصوت المهموس /p/؟', ['Ben', 'pen', 'van', 'fan'], 1, 'pen تبدأ بـ /p/ المهموسة، أما Ben فتبدأ بـ /b/ المجهورة.'),
            X.fill('vocabulary', 'أكمل بالكلمة الصحيحة: الحرف الصامت e في نهاية الكلمة يجعل الحركة ____.', 'The silent e makes the vowel sound ____.', 'long', 'وجود e الصامتة في النهاية يطيل صوت الحركة (Magic E).', ['طويلة']),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['The', 'cat', 'is', 'on', 'the', 'mat.'], 'الترتيب الطبيعي: فاعل + فعل + حرف جر + مفعول.'),
            X.translate('ترجم إلى الإنجليزية: «الشاي ساخن جداً.»', 'The tea is very hot.', 'نستخدم very قبل الصفة للتعبير عن «جداً».', ['Tea is very hot.']),
            X.listen('استمع وحدد أصوات TH الموجودة في الجملة:', 'I think this book is thin.', ['/θ/ و /ð/', '/s/ و /z/', '/t/ و /d/', '/f/ و /v/'], 0, 'think و thin فيهما /θ/ المهموسة، و this فيها /ð/ المجهورة.'),
            X.correct('صحّح الخطأ الصوتي في الجملة (الخلط بين /v/ و /f/):', 'The fan is fery fast.', 'The van is very fast.', 'الصحيح van (شاحنة) و very (جداً) بالصوت المجهور /v/.'),
            X.writing('اكتب جملتين بالإنجليزية عن شيء تملكه، مستخدماً كلمة فيها حركة طويلة وكلمة CVC.', 5, ['have', 'is', 'very'], 'I have a big bike. It is very nice.', 'استخدمنا bike (حركة طويلة) و big (حركة قصيرة) و very.'),
            X.speaking('انطق الكلمات التالية بوضوح مع الاهتزاز الصحيح للحبال الصوتية:', 'pen, Ben, fan, van, think, this', 'تدرّب أمام المرآة على وضع اللسان بين الأسنان لصوتي TH.')
          ],
          homework: 'سجّل نفسك تقرأ الكلمات: cat, bed, sit, hot, cup, cake, bike, think, this, then أعد الاستماع وقارن. قبل الدرس التالي: تدرّب على تحيات الصباح والمساء مع أفراد أسرتك.'
        })
      ]
    },

    /* ================= a0-t2: التحية والتعارف ================= */
    {
      id: 'a0-t2', slug: 'greetings-and-introductions', icon: 'chat', color: '#059669',
      ar: 'التحية والتعارف', en: 'Greetings & Introductions',
      desc: 'أول كلمات تنطقها بالإنجليزية: التحيات حسب أوقات اليوم، المجاملات المهذبة، ثم التعريف بنفسك وبالآخرين.',
      lessons: [
        L('التحيات والمجاملات اليومية', 'Greetings & Everyday Polite Words', {
          objectives: [
            'إلقاء التحية المناسبة حسب وقت اليوم (صباحاً، بعد الظهر، مساءً).',
            'استخدام كلمات المجاملة: please، thank you، sorry، excuse me، you\'re welcome.',
            'التمييز بين التحية الرسمية وغير الرسمية (Good morning / Hi).',
            'إنهاء المحادثة بعبارات الوداع المناسبة (Goodbye / Good night).'
          ],
          sections: [
            S('تحية تناسب كل وقت من اليوم', [
              'نقول Good morning من الفجر حتى الظهر، و Good afternoon من الظهر حتى المساء (قبل السادسة)، و Good evening بعد السادسة مساءً. أما Good night فتُقال عند النوم أو عند مغادرة المكان ليلاً ولا تُستخدم للقاء.',
              'التحية غير الرسمية مع الأصدقاء هي Hi أو Hello، ويتبعها غالباً How are you? والرد: I\'m fine, thank you. And you? أو I\'m good, thanks. أما مع الغرباء والمواقف الرسمية فنستخدم Good morning / Good afternoon + Sir/Madam.'
            ]),
            S('قصة قصيرة: صباح في المقهى', [
              'Good morning! A cup of tea, please. "Here you are." Thank you! "You\'re welcome. Have a nice day!" Excuse me, where is the sugar? "Sorry, here it is." Goodbye! "Goodbye, see you soon!"',
              'صباح الخير! فنجان شاي من فضلك. «تفضل». شكراً! «عفواً. أتمنى لك يوماً سعيداً!» عفواً، أين السكر؟ «آسف، ها هو». إلى اللقاء! «إلى اللقاء، أراك قريباً!»',
              'لاحظ: please تجعل الطلب مهذباً، و thank you ردّ على أي معروف، و you\'re welcome هي الرد الطبيعي على الشكر.'
            ])
          ],
          examples: [
            E('Good morning, everyone!', 'صباح الخير جميعاً!', 'تُقال قبل الظهر'),
            E('Good afternoon, Mr. Ali.', 'مساء الخير يا أستاذ علي.', 'بعد الظهر حتى المساء'),
            E('How are you today? — I\'m fine, thank you.', 'كيف حالك اليوم؟ — بخير، شكراً لك.', 'سؤال متبادل'),
            E('Excuse me, is this seat free?', 'عفواً، هل هذا المقعد فارغ؟', 'excuse me للفت الانتباه أو الاعتذار اللطيف'),
            E('Good night! See you tomorrow.', 'تصبح على خير! أراك غداً.', 'عند النوم أو الوداع ليلاً')
          ],
          pron: [
            P('morning', '/ˈmɔːrnɪŋ/', 'مورنِنغ', 'لاحظ صوت /ŋ/ من الأنف في النهاية'),
            P('afternoon', '/ˌæftərˈnuːn/', 'أفتر-نون', 'النبر على المقطع الأخير'),
            P('evening', '/ˈiːvnɪŋ/', 'إيڤنِنغ', 'الحركة الأولى طويلة /iː/'),
            P('thank', '/θæŋk/', 'ثانك', 'ابدأ بطرف اللسان بين الأسنان'),
            P('welcome', '/ˈwelkəm/', 'وِلْكَم', 'الحركة الثانية خفيفة مختلَسة')
          ],
          vocab: [
            V('hello', 'مرحباً', 'تحية', '/həˈloʊ/', 'Hello, Omar!', 'مرحباً يا عمر!'),
            V('good morning', 'صباح الخير', 'عبارة', '/ɡʊd ˈmɔːrnɪŋ/', 'Good morning, teacher.', 'صباح الخير يا أستاذ.'),
            V('good evening', 'مساء الخير', 'عبارة', '/ɡʊd ˈiːvnɪŋ/', 'Good evening, sir.', 'مساء الخير سيدي.'),
            V('please', 'من فضلك', 'عبارة', '/pliːz/', 'A glass of water, please.', 'كوب ماء من فضلك.'),
            V('thank you', 'شكراً لك', 'عبارة', '/ˈθæŋk juː/', 'Thank you for your help.', 'شكراً لمساعدتك.'),
            V('sorry', 'آسف', 'صفة', '/ˈsɑːri/', 'Sorry, I am late.', 'آسف، أنا متأخر.'),
            V('excuse me', 'عفواً / لو سمحت', 'عبارة', '/ɪkˈskjuːz miː/', 'Excuse me, where is the bank?', 'عفواً، أين البنك؟'),
            V('goodbye', 'إلى اللقاء', 'تحية', '/ˌɡʊdˈbaɪ/', 'Goodbye, see you later.', 'إلى اللقاء، أراك لاحقاً.')
          ],
          grammar: [
            G('التحية الرسمية وغير الرسمية', 'Formal vs Informal Greetings', [
              'مع الأصدقاء والعائلة نستخدم Hi / Hello / Hey ونسأل How are you? ونجيب I\'m good, thanks. ومع المدرسين والغرباء والمواقف الرسمية نستخدم Good morning / Good afternoon / Good evening وننادي السيد أو السيدة: Mr. / Ms. / Sir / Madam.',
              'التعجب؟ لا. تذكّر أن Good night ليست تحية لقاء بل وداع أو تمنٍّ للنوم، وأن How do you do? رسمية جداً وقديمة بعض الشيء ويُرد عليها بنفس العبارة.'
            ], [
              E('Good morning, Ms. Fatima.', 'صباح الخير سيدة فاطمة.', 'رسمية'),
              E('Hi, Ali! How\'s it going?', 'أهلاً يا علي! كيف الأحوال؟', 'غير رسمية')
            ])
          ],
          mistakes: [
            M('قول Good night عند الدخول في الصباح', 'Good morning عند اللقاء صباحاً، و Good night عند النوم أو الوداع ليلاً', 'Good night تعني «تصبح على خير» ولا تُستخدم للقاء.'),
            M('الرد على How are you? بـ Thank you فقط', 'I\'m fine, thank you. And you?', 'السؤال يطلب حالك، فنجيب بحالنا ثم نرد السؤال.'),
            M('قول Please في نهاية الشكر: Thank you please', 'Thank you. / Yes, please.', 'please تُستخدم في الطلب أو القبول، ولا تُضاف بعد thank you.')
          ],
          dialogues: [
            DLG('في المقهى صباحاً', 'سائح يدخل مقهى صغيراً ويطلب شاياً ثم يسأل عن السكر.', [
              ['الزبون', 'Good morning!', 'صباح الخير!'],
              ['النادل', 'Good morning, sir. What would you like?', 'صباح الخير سيدي. ماذا تحب؟'],
              ['الزبون', 'A cup of tea, please.', 'فنجان شاي من فضلك.'],
              ['النادل', 'Here you are.', 'تفضل.'],
              ['الزبون', 'Thank you. Excuse me, where is the sugar?', 'شكراً لك. عفواً، أين السكر؟'],
              ['النادل', 'Sorry, here it is. Enjoy your tea!', 'آسف، ها هو. استمتع بشايك!'],
              ['الزبون', 'Thank you very much. Goodbye!', 'شكراً جزيلاً. إلى اللقاء!']
            ])
          ],
          exercises: [
            X.mcq('vocabulary', 'الساعة الثالثة بعد الظهر، ما التحية المناسبة؟', ['Good morning', 'Good afternoon', 'Good night', 'Good evening'], 1, 'بعد الظهر وقبل المساء نستخدم Good afternoon.'),
            X.mcq('vocabulary', 'ماذا ترد على «Thank you very much»؟', ['Sorry', 'You\'re welcome', 'Good night', 'Excuse me'], 1, 'الرد المعتاد على الشكر هو You\'re welcome أو My pleasure.'),
            X.fill('vocabulary', 'أكمل الطلب المهذب: A glass of water, ____.', 'A glass of water, ____.', 'please', 'كلمة please تجعل الطلب مهذباً.', ['من فضلك']),
            X.order('رتّب الكلمات لتكوين تحية صحيحة:', ['Good', 'morning,', 'Ms.', 'Fatima!'], 'التحية تبدأ بـ Good morning ثم الاسم واللقب.'),
            X.translate('ترجم إلى الإنجليزية: «عفواً، أين المحطة؟»', 'Excuse me, where is the station?', 'نستخدم Excuse me للفت الانتباه و where is للسؤال عن المكان.', ["Excuse me, where's the station?"]),
            X.listen('استمع وحدد الوقت الذي تناسب فيه هذه التحية:', 'Good evening, everyone!', ['صباحاً', 'بعد الظهر', 'مساءً', 'عند النوم'], 2, 'Good evening تُقال بعد السادسة مساءً.'),
            X.correct('صحّح الخطأ في الحوار التالي (التحية في الصباح):', 'Good night, teacher!', 'Good morning, teacher!', 'في الصباح نستخدم Good morning، أما Good night فللنوم أو الوداع ليلاً.'),
            X.writing('اكتب حواراً قصيراً من سطرين: ألقِ التحية على جارك واسأله عن حاله.', 7, ['hello', 'morning', 'how', 'are', 'you'], 'Hello, Mr. Ali! Good morning. How are you?', 'جمعنا التحية والسؤال عن الحال في سطرين.'),
            X.speaking('تدرّب على نطق التحيات التالية بنبرة طبيعية:', 'Good morning. / Good afternoon. / Thank you. / You\'re welcome.', 'لاحظ النبر على المقطع الأول في morning و afternoon على المقطع الأخير.')
          ],
          homework: 'درّب أحد أفراد أسرتك على حوار قصير: ألقِ عليه التحية حسب وقت اليوم، اسأله عن حاله، اشكره، ثم ودّعه. قبل الدرس التالي: جهّز بطاقة تعريف بنفسك (اسمك، بلدك، عمرك).'
        }),

        L('التعريف بالنفس والآخرين', 'Introducing Yourself & Others', {
          objectives: [
            'تقديم نفسك: الاسم، العمر، البلد، المهنة أو الصفة الدراسية.',
            'تقديم شخص آخر باستخدام This is ... وبالضمائر He / She.',
            'استخدام عبارات اللقاء: Nice to meet you والرد المناسب.',
            'السؤال عن بلد الشخص وجنسيته: Where are you from? I\'m from ...'
          ],
          sections: [
            S('كيف تعرّف بنفسك في ثلاث جمل؟', [
              'أبسط تعريف بالنفس يبدأ بالاسم: My name is ... أو I\'m ...، ثم البلد: I\'m from Egypt / Jordan / Saudi Arabia، ثم العمر أو المهنة: I\'m twenty years old / I\'m a student. ويمكن إضافة Nice to meet you! في نهاية اللقاء الأول.',
              'عند تقديم شخص آخر نقول This is my friend, Adam. ثم نضيف معلومة عنه: He is from Egypt. He is a student. وللسؤال عن البلد نسأل: Where are you from? ونجيب: I\'m from + البلد (بدون the مع معظم الدول: from Egypt, from Morocco).'
            ]),
            S('قصة قصيرة: أول يوم في الجامعة', [
              'Hi, I\'m Layla. I\'m from Jordan. I\'m a new student here. This is my friend, Adam. He is from Egypt. He is twenty years old. Nice to meet you! — Nice to meet you too, Layla! Welcome to our class.',
              'أهلاً، أنا ليلى. أنا من الأردن. أنا طالبة جديدة هنا. هذا صديقي آدم. هو من مصر. عمره عشرون عاماً. تشرفنا! — تشرفنا بك أيضاً يا ليلى! أهلاً بك في صفنا.',
              'لاحظ: This is تستخدم للمفرد القريب، و He للذكر و She للأنثى، و nice to meet you تقال أول لقاء فقط.'
            ])
          ],
          examples: [
            E('Hi, I\'m Omar. I\'m from Egypt.', 'أهلاً، أنا عمر. أنا من مصر.', 'تعريف بالنفس'),
            E('This is my friend, Sara.', 'هذه صديقتي سارة.', 'تعريف بشخص آخر'),
            E('She is a teacher. He is a doctor.', 'هي معلمة. وهو طبيب.', 'He / She للمفرد الغائب'),
            E('I\'m twenty years old.', 'عمري عشرون عاماً.', 'العمر بـ years old'),
            E('Nice to meet you! — Nice to meet you too.', 'تشرفنا! — تشرفنا بك أيضاً.', 'الرد يضيف too')
          ],
          pron: [
            P('name', '/neɪm/', 'نيم', 'حركة طويلة /eɪ/'),
            P('friend', '/frend/', 'فرِند', 'الحرف i لا يُنطق؛ الصوت /e/ فقط'),
            P('meet', '/miːt/', 'ميت', 'حركة طويلة /iː/'),
            P('student', '/ˈstuːdənt/', 'ستيودِنت', 'النبر على المقطع الأول'),
            P('from', '/frʌm/', 'فرَم', 'حركة قصيرة /ʌ/؛ تُخفَّف في الكلام السريع')
          ],
          vocab: [
            V('friend', 'صديق', 'اسم', '/frend/', 'Adam is my friend.', 'آدم صديقي.'),
            V('student', 'طالب', 'اسم', '/ˈstuːdənt/', 'I am a student.', 'أنا طالب.'),
            V('teacher', 'معلم / معلمة', 'اسم', '/ˈtiːtʃər/', 'She is a teacher.', 'هي معلمة.'),
            V('country', 'بلد', 'اسم', '/ˈkʌntri/', 'Egypt is a beautiful country.', 'مصر بلد جميل.'),
            V('meet', 'يلتقي / يتعرّف على', 'فعل', '/miːt/', 'Nice to meet you.', 'تشرفنا بلقائك.'),
            V('introduce', 'يقدّم (شخصاً)', 'فعل', '/ˌɪntrəˈduːs/', 'Let me introduce my friend.', 'دعني أقدّم صديقي.'),
            V('classmate', 'زميل دراسة', 'اسم', '/ˈklæsmeɪt/', 'Ali is my classmate.', 'علي زميلي في الدراسة.'),
            V('welcome', 'أهلاً بك', 'عبارة', '/ˈwelkəm/', 'Welcome to our school!', 'أهلاً بك في مدرستنا!')
          ],
          grammar: [
            G('ضمائر الفاعل مع فعل الكينونة في التعريف', 'Subject Pronouns + Be: I am / He is / She is / They are', [
              'نستخدم I am (أنا)، You are (أنت)، He is (هو)، She is (هي)، It is (هو/هي لغير العاقل)، We are (نحن)، They are (هم). وتُختصر غالباً: I\'m، He\'s، She\'s، They\'re.',
              'في التعريف بالاسم نقول I\'m + الاسم أو My name is + الاسم، ولا نقول I\'m name Omar. ومع المهنة لا بد من أداة النكرة: I\'m a student (وليس I\'m student).'
            ], [
              E('He is my brother. She is my sister.', 'هو أخي. هي أختي.', 'He للذكر و She للأنثى'),
              E('We are students at the same school.', 'نحن طلاب في المدرسة نفسها.', 'We مع الجمع are')
            ])
          ],
          mistakes: [
            M('I am 20 years. (عند ذكر العمر)', 'I am twenty years old.', 'العمر يحتاج كلمة old بعد years.'),
            M('I am name Omar.', 'My name is Omar. / I am Omar.', 'لا نجمع بين I am و name؛ إما My name is أو I am + الاسم.'),
            M('الرد على Nice to meet you بـ Me too.', 'Nice to meet you too.', 'المعنى المقصود «تشرفنا بك أيضاً»، فنضيف too في نهاية العبارة كاملة.')
          ],
          dialogues: [
            DLG('في اليوم الأول من الدورة', 'طالبان يلتقيان لأول مرة في قاعة الدراسة.', [
              ['أحمد', 'Hi! I\'m Ahmed. What\'s your name?', 'أهلاً! أنا أحمد. ما اسمك؟'],
              ['جون', 'Hello, Ahmed. I\'m John. Nice to meet you.', 'مرحباً يا أحمد. أنا جون. تشرفنا.'],
              ['أحمد', 'Nice to meet you too. Where are you from?', 'تشرفنا بك أيضاً. من أين أنت؟'],
              ['جون', 'I\'m from Canada. And you?', 'أنا من كندا. وأنت؟'],
              ['أحمد', 'I\'m from Egypt. I\'m a student here.', 'أنا من مصر. أنا طالب هنا.'],
              ['جون', 'Great! Welcome to the class, Ahmed.', 'رائع! أهلاً بك في الصف يا أحمد.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: This is my sister. ____ is a doctor.', ['He', 'She', 'It', 'They'], 1, 'sister مؤنث، فنستخدم She مع is.'),
            X.mcq('vocabulary', 'ما الرد الصحيح على «Nice to meet you»؟', ['I\'m fine.', 'Nice to meet you too.', 'You\'re welcome.', 'Good night.'], 1, 'الرد المناسب يضيف too في نهاية العبارة نفسها.'),
            X.fill('grammar', 'أكمل بالسؤال المناسب عن البلد:', '____ are you from? — I\'m from Jordan.', 'Where', 'نسأل عن البلد بـ Where are you from?'),
            X.order('رتّب الكلمات لتكوين جملة تعريف:', ['This', 'is', 'my', 'friend,', 'Sara.'], 'This is + اسم مفرد + الاسم/الصفة.'),
            X.translate('ترجم إلى الإنجليزية: «هو من المغرب وعمره عشرون عاماً.»', 'He is from Morocco and he is twenty years old.', 'نستخدم He is from + البلد، و years old للعمر.', ['He\'s from Morocco and he is twenty years old.', 'He is from Morocco and he\'s twenty years old.']),
            X.listen('استمع وحدد من يتحدث:', 'This is my classmate, Adam. He is from Egypt.', ['متحدث يعرّف بنفسه', 'متحدث يعرّف بزميله', 'سؤال عن المكان', 'تحية صباحية'], 1, 'العبارة This is my classmate ثم He is from تخبرنا أنه يقدّم شخصاً آخر.'),
            X.correct('صحّح الخطأ في الجملة:', 'I am name Layla.', 'My name is Layla.', 'لا نجمع بين I am و name؛ نقول My name is أو I am Layla.', ['I am Layla.']),
            X.writing('اكتب ثلاث جمل تعرّف فيها بنفسك: الاسم، البلد، والصفة الدراسية.', 9, ['name', 'from', 'student', 'am'], 'My name is Yusuf. I am from Saudi Arabia. I am a student.', 'قدّمنا الاسم ثم البلد ثم المهنة/الصفة الدراسية.'),
            X.speaking('قدّم نفسك في 15 ثانية بصوت واضح:', 'Hi, I\'m ... I\'m from ... I\'m a student. Nice to meet you!', 'تدرّب على النبر الطبيعي وابتسم عند قول Nice to meet you.')
          ],
          homework: 'اكتب بطاقة تعريف قصيرة (5 أسطر) عن نفسك وعن صديق أو فرد من أسرتك، ثم قدّمها شفهياً أمام المرآة. قبل الدرس التالي: احفظ الأرقام من 0 إلى 20.'
        })
      ]
    },

    /* ================= a0-t3: الأرقام والوقت ================= */
    {
      id: 'a0-t3', slug: 'numbers-and-time', icon: 'clock', color: '#0F766E',
      ar: 'الأرقام والوقت', en: 'Numbers & Telling the Time',
      desc: 'الأرقام من 0 إلى 100 وكتابتها، ثم أيام الأسبوع والشهور وقراءة الساعة والتواريخ وحروف الجر الزمنية.',
      lessons: [
        L('الأرقام من 0 إلى 100', 'Numbers 0–100', {
          objectives: [
            'عدّ الأرقام من 0 إلى 20 ومن 20 إلى 100 بطلاقة.',
            'كتابة الأرقام المركبة (21–99) بشرطة وربط أسماء العشرات بالآحاد.',
            'قراءة أرقام الهواتف والأسعار عمراً وعمراً.',
            'التمييز بين الأرقام المتشابهة: thirteen/thirty، fifteen/fifty.'
          ],
          sections: [
            S('من صفر إلى مئة: خريطة الأرقام', [
              'الأرقام من 0 إلى 12 تُحفظ حفظاً: zero, one, two, three, four, five, six, seven, eight, nine, ten, eleven, twelve. ثم من 13 إلى 19 نضيف -teen: thirteen, fourteen, fifteen, sixteen, seventeen, eighteen, nineteen.',
              'العشرات من 20 إلى 90: twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety. ولتكوين رقم مركّب نكتب العشرة ثم شرطة ثم الآحاد: twenty-one (21)، forty-five (45)، ninety-nine (99). و100 = one hundred (أو a hundred).',
              'في الإنجليزية نقرأ الأسعار وأرقام الهواتف رقماً رقماً: 010-1234 تقرأ zero-one-zero، one-two-three-four. وللسؤال عن السعر: How much is it? It\'s five dollars.'
            ]),
            S('قصة قصيرة: الذهاب للتسوق', [
              'Nora wants a new bag. "How much is this bag?" she asks. "It\'s twenty-five dollars," says the seller. Nora gives thirty dollars. "Here is five dollars change. Thank you!" "You\'re welcome. Have a nice day!"',
              'نورة تريد حقيبة جديدة. تسأل: «كم سعر هذه الحقيبة؟» يقول البائع: «إنها خمسة وعشرون دولاراً». تعطي نورة ثلاثين دولاراً. «ها هو الباقي خمسة دولارات. شكراً!» «عفواً. أتمنى لك يوماً سعيداً!»',
              'لاحظ: twenty-five بشرطة، و change تعني الباقي من النقود.'
            ])
          ],
          examples: [
            E('I have two brothers and one sister.', 'لدي أخوان وأخت واحدة.', 'one / two مع المعدود'),
            E('There are thirty students in the class.', 'يوجد ثلاثون طالباً في الصف.', 'thirty = 30'),
            E('My phone number is 055-123-4567.', 'رقم هاتفي هو 055-123-4567.', 'نقرأ الأرقام فرادى'),
            E('This book costs fifteen dollars.', 'هذا الكتاب سعره خمسة عشر دولاراً.', 'fifteen = 15'),
            E('One hundred is a big number.', 'المئة رقم كبير.', 'hundred = 100')
          ],
          pron: [
            P('thirteen', '/ˌθɜːrˈtiːn/', 'ثير-تين', 'النبر على المقطع الأخير'),
            P('thirty', '/ˈθɜːrti/', 'ثير-تي', 'النبر على المقطع الأول، والنهاية «تي»'),
            P('fifteen', '/ˌfɪfˈtiːn/', 'فِف-تين', 'النبر على teen'),
            P('fifty', '/ˈfɪfti/', 'فِف-تي', 'النبر على fif'),
            P('hundred', '/ˈhʌndrəd/', 'هَن-درِد', 'الحركة الأخيرة مختلَسة')
          ],
          vocab: [
            V('zero', 'صفر', 'عدد', '/ˈzɪroʊ/', 'Zero comes before one.', 'الصفر يأتي قبل الواحد.'),
            V('thirteen', 'ثلاثة عشر', 'عدد', '/ˌθɜːrˈtiːn/', 'My sister is thirteen.', 'أختي عمرها ثلاثة عشر عاماً.'),
            V('twenty', 'عشرون', 'عدد', '/ˈtwenti/', 'Twenty plus five is twenty-five.', 'عشرون زائد خمسة يساوي خمسة وعشرين.'),
            V('thirty', 'ثلاثون', 'عدد', '/ˈθɜːrti/', 'The class starts at thirty past eight.', 'الحصة تبدأ عند الثامنة والنصف.'),
            V('hundred', 'مئة', 'عدد', '/ˈhʌndrəd/', 'There are one hundred pages.', 'يوجد مئة صفحة.'),
            V('number', 'رقم', 'اسم', '/ˈnʌmbər/', 'What is your phone number?', 'ما رقم هاتفك؟'),
            V('price', 'سعر', 'اسم', '/praɪs/', 'The price is ten dollars.', 'السعر عشرة دولارات.'),
            V('change', 'الباقي من النقود', 'اسم', '/tʃeɪndʒ/', 'Here is your change.', 'ها هو باقي نقودك.')
          ],
          grammar: [
            G('كتابة الأرقام المركبة والمعدود', 'Compound Numbers & Counting Nouns', [
              'الأرقام المركبة من 21 إلى 99 تُكتب بشرطة بين العشرة والآحاد: twenty-one، thirty-five، ninety-nine. ولا نضيف s إلى hundred أو thousand بعد الأرقام: two hundred (وليس two hundreds).',
              'بعد الأرقام أكبر من واحد يكون الاسم جمعاً: three books، ten students. أما بعد one فنستخدم المفرد: one book. وللسؤال عن العمر: How old are you? I\'m fifteen (years old).'
            ], [
              E('forty-six students', 'ستة وأربعون طالباً', 'الاسم جمع بعد الرقم'),
              E('one hundred dollars', 'مئة دولار', 'hundred بدون s'),
              E('one book, two books', 'كتاب واحد، كتابان', 'مفرد بعد one وجمع بعد two')
            ])
          ],
          mistakes: [
            M('كتابة/نطق 30 كأنها thirteen', '30 = thirty /ˈθɜːrti/، 13 = thirteen /ˌθɜːrˈtiːn/', 'teen للعمر الصغير (13–19) بنبر على الآخر، و ty للعشرات بنبر على الأول.'),
            M('two hundreds books', 'two hundred books', 'hundred لا تُجمع مع الأرقام.'),
            M('I am 15 year old.', 'I am fifteen years old.', 'بعد الأرقام أكبر من واحد نستخدم years جمعاً.')
          ],
          dialogues: [
            DLG('في متجر الملابس', 'زبون يسأل عن سعر قميص ويحسب الباقي.', [
              ['البائع', 'Hello! Can I help you?', 'مرحباً! هل أساعدك؟'],
              ['الزبون', 'Yes, how much is this T-shirt?', 'نعم، كم سعر هذا القميص؟'],
              ['البائع', 'It\'s fifteen dollars.', 'سعره خمسة عشر دولاراً.'],
              ['الزبون', 'Here are twenty dollars.', 'ها هي عشرون دولاراً.'],
              ['البائع', 'Thank you. Here is five dollars change.', 'شكراً. ها هو الباقي خمسة دولارات.'],
              ['الزبون', 'Great, thank you!', 'رائع، شكراً لك!']
            ])
          ],
          exercises: [
            X.mcq('vocabulary', 'ما العدد الصحيح لكلمة «fourteen»؟', ['4', '14', '40', '44'], 1, 'fourteen = 14، أما forty = 40.'),
            X.mcq('vocabulary', 'أي كتابة صحيحة للرقم 45؟', ['forty five', 'forty-five', 'fourty-five', 'forty-five-'], 1, 'forty (بدون u) + شرطة + five => forty-five.'),
            X.fill('vocabulary', 'أكمل الجملة بالرقم الصحيح: 20 + 5 = ____.', 'Twenty plus five is ____.', 'twenty-five', '25 تُكتب بشرطة: twenty-five.', ['25', 'twenty five']),
            X.order('رتّب الكلمات لتكوين سؤال عن السعر:', ['How', 'much', 'is', 'this', 'bag?'], 'صيغة السؤال عن السعر: How much is + الاسم المفرد؟'),
            X.translate('ترجم إلى الإنجليزية: «يوجد ثلاثون طالباً في الصف.»', 'There are thirty students in the class.', 'بعد thirty (أكبر من واحد) يأتي الاسم جمعاً students.', ['There are 30 students in the class.']),
            X.listen('استمع وحدد الرقم الذي سمعته:', 'The price is ninety dollars.', ['19 دولاراً', '90 دولاراً', '99 دولاراً', '9 دولارات'], 1, 'ninety = 90، والنبر على المقطع الأول.'),
            X.correct('صحّح الخطأ في الجملة:', 'I am twenty year old.', 'I am twenty years old.', 'بعد الأرقام أكبر من واحد نستخدم years جمعاً + old.'),
            X.writing('اكتب جملتين عن أسرتك مستخدماً رقمين (على الأقل) بالإنجليزية.', 7, ['have', 'brothers', 'sister', 'family'], 'I have two brothers and one sister. My family has five people.', 'استخدمنا الأرقام مع المعدود الصحيح: two brothers، one sister.'),
            X.speaking('اقرأ الأرقام التالية بصوت عالٍ مع الانتباه للنبر:', '13 – 30 – 14 – 40 – 15 – 50 – 19 – 90', 'فرّق بين -teen (نبر على الآخر) و -ty (نبر على الأول).')
          ],
          homework: 'اكتب أرقام هواتف ثلاثة من أفراد أسرتك بالإنجليزية، ثم اقرأها رقمًا رقمًا بصوت عالٍ. قبل الدرس التالي: راجع أسماء أيام الأسبوع.'
        }),

        L('الأيام والشهور والوقت', 'Days, Months & Telling the Time', {
          objectives: [
            'حفظ أيام الأسبوع السبعة وشهور السنة الاثني عشر.',
            'السؤال عن الوقت والإجابة: What time is it? It\'s ...',
            'قراءة التواريخ والأرقام الترتيبية (first, second, third ...).',
            'استخدام حروف الجر الزمنية at / on / in استخداماً صحيحاً.'
          ],
          sections: [
            S('أيام الأسبوع، الشهور، والساعة', [
              'أيام الأسبوع: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday. وشهور السنة: January, February, March, April, May, June, July, August, September, October, November, December. تُكتب جميعها بحرف كبير لأنها أسماء أعلام.',
              'للسؤال عن الوقت: What time is it? ونجيب: It\'s seven o\'clock (السابعة تماماً)، It\'s half past seven (السابعة والنصف)، It\'s a quarter past seven (السابعة والربع)، It\'s a quarter to eight (الثامنة إلا الربع). ويمكن قراءتها رقمياً: It\'s seven thirty.',
              'التواريخ: What\'s the date? It\'s May third (May 3rd). نستخدم الأرقام الترتيبية: first (1st)، second (2nd)، third (3rd)، fourth (4th) ... وتُكتب الشهور قبل اليوم في الإنجليزية الأمريكية: July 5.'
            ]),
            S('قصة قصيرة: موعد مهم', [
              'Today is Monday. Omar has an English class at nine o\'clock in the morning. On Wednesday, he has a meeting with his teacher. His birthday is in July, on the twelfth. Tomorrow is Tuesday, and he is very excited.',
              'اليوم الاثنين. لدى عمر حصة إنجليزية في الساعة التاسعة صباحاً. يوم الأربعاء لديه موعد مع أستاذه. عيد ميلاده في يوليو، في الثاني عشر. غداً الثلاثاء، وهو متحمس جداً.',
              'لاحظ: at o\'clock للساعة، on لليوم والتاريخ، in للشهر والفصل.'
            ])
          ],
          examples: [
            E('What day is it today? — It\'s Tuesday.', 'ما اليوم؟ — الثلاثاء.', 'السؤال عن اليوم'),
            E('My birthday is in May.', 'عيد ميلادي في مايو.', 'in + الشهر'),
            E('The class starts at eight o\'clock.', 'الحصة تبدأ في الثامنة تماماً.', 'at + الساعة'),
            E('We have a test on Sunday.', 'لدينا اختبار يوم الأحد.', 'on + اليوم'),
            E('It\'s half past six.', 'الساعة السادسة والنصف.', 'half past = النصف')
          ],
          pron: [
            P('Wednesday', '/ˈwenzdeɪ/', 'وِنز-دي', 'الحرف d الأول لا يُنطق'),
            P('Thursday', '/ˈθɜːrzdeɪ/', 'ثيرز-دي', 'يبدأ بصوت /θ/'),
            P('February', '/ˈfebrueri/', 'فِب-رو-إري', 'لا تقل «فبراير»'),
            P('o\'clock', '/əˈklɑːk/', 'أُكْلوك', 'النبر على klok'),
            P('Tuesday', '/ˈtuːzdeɪ/', 'تُوز-دي', 'تُنطق «توزدي» لا «تيوزداي»')
          ],
          vocab: [
            V('Monday', 'الاثنين', 'اسم علم', '/ˈmʌndeɪ/', 'The week starts on Monday here.', 'الأسبوع يبدأ يوم الاثنين هنا.'),
            V('Wednesday', 'الأربعاء', 'اسم علم', '/ˈwenzdeɪ/', 'I have a class on Wednesday.', 'لدي حصة يوم الأربعاء.'),
            V('Friday', 'الجمعة', 'اسم علم', '/ˈfraɪdeɪ/', 'Friday is my favorite day.', 'الجمعة يومي المفضل.'),
            V('month', 'شهر', 'اسم', '/mʌnθ/', 'January is the first month.', 'يناير هو الشهر الأول.'),
            V('January', 'يناير / كانون الثاني', 'اسم علم', '/ˈdʒænjueri/', 'My birthday is in January.', 'عيد ميلادي في يناير.'),
            V('today', 'اليوم', 'ظرف', '/təˈdeɪ/', 'Today is Sunday.', 'اليوم الأحد.'),
            V('time', 'وقت', 'اسم', '/taɪm/', 'What time is it?', 'كم الساعة؟'),
            V('o\'clock', 'تمام الساعة', 'ظرف', '/əˈklɑːk/', 'It\'s five o\'clock.', 'الساعة الخامسة تماماً.')
          ],
          grammar: [
            G('حروف الجر الزمنية: at / on / in', 'Prepositions of Time: at, on, in', [
              'نستخدم at مع الساعات وأوقات اليوم المحددة: at 7 o\'clock، at noon، at night. و on مع أيام الأسبوع والتواريخ: on Monday، on May 3rd. و in مع الشهور والفصول والسنوات وأجزاء اليوم: in July، in summer، in the morning.',
              'الأرقام الترتيبية تُصنع بإضافة -th إلى العدد (four → fourth) مع شواذ: one → first، two → second، three → third، five → fifth، eight → eighth، nine → ninth، twelve → twelfth، twenty → twentieth.'
            ], [
              E('at 6:30 / on Friday / in August', 'في السادسة والنصف / يوم الجمعة / في أغسطس', 'at للساعة، on لليوم، in للشهر'),
              E('My birthday is on the fifth of May.', 'عيد ميلادي في الخامس من مايو.', 'التاريخ يستخدم الرقم الترتيبي')
            ])
          ],
          mistakes: [
            M('in Monday', 'on Monday', 'أيام الأسبوع تأخذ on دائماً.'),
            M('at July', 'in July', 'الشهور تأخذ in.'),
            M('It\'s nine hours.', 'It\'s nine o\'clock.', 'o\'clock تعني الساعة تماماً؛ hours تعني «ساعات» مدةً.')
          ],
          dialogues: [
            DLG('في محطة الحافلات', 'مسافر يسأل عن موعد الحافلة ويوم الرحلة.', [
              ['المسافر', 'Excuse me, what time is the next bus?', 'عفواً، متى الحافلة التالية؟'],
              ['الموظف', 'It\'s at ten fifteen.', 'إنها في العاشرة والربع.'],
              ['المسافر', 'And what day is it today?', 'وما اليوم؟'],
              ['الموظف', 'Today is Thursday.', 'اليوم الخميس.'],
              ['المسافر', 'So the bus is on Thursday at 10:15?', 'إذن الحافلة يوم الخميس في 10:15؟'],
              ['الموظف', 'Yes, that\'s right. Have a nice trip!', 'نعم، هذا صحيح. رحلة سعيدة!']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل: We have an English test ____ Sunday.', ['in', 'on', 'at', 'to'], 1, 'أيام الأسبوع تأخذ حرف الجر on.'),
            X.mcq('vocabulary', 'ما الشهر الذي يأتي بعد March؟', ['February', 'April', 'May', 'June'], 1, 'ترتيب الشهور: March ثم April ثم May.'),
            X.fill('grammar', 'أكمل بحرف الجر المناسب: My birthday is ____ July.', 'My birthday is ____ July.', 'in', 'الشهور تأخذ حرف الجر in.', ['in July']),
            X.order('رتّب الكلمات لتكوين سؤال عن الوقت:', ['What', 'time', 'is', 'it?'], 'صيغة السؤال عن الوقت: What time is it؟'),
            X.translate('ترجم إلى الإنجليزية: «الحصة تبدأ في الثامنة تماماً.»', 'The class starts at eight o\'clock.', 'نستخدم at مع الساعة و o\'clock للدلالة على تمام الساعة.', ['The class starts at 8 o\'clock.', 'Class starts at eight o\'clock.']),
            X.listen('استمع وحدد الوقت المذكور:', 'The meeting is at half past four.', ['4:00', '4:30', '5:30', '4:15'], 1, 'half past four = الرابعة والنصف = 4:30.'),
            X.correct('صحّح الخطأ في الجملة:', 'We have a holiday in Friday.', 'We have a holiday on Friday.', 'أيام الأسبوع تأخذ on لا in.'),
            X.writing('اكتب جملتين عن جدولك: يوم دراسي ووقت الاستيقاظ.', 8, ['wake', 'up', 'at', 'on', 'class'], 'I wake up at six o\'clock. I have a class on Monday.', 'استخدمنا at مع الساعة و on مع اليوم.'),
            X.speaking('انطق أيام الأسبوع والشهور كاملة بصوت واضح:', 'Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday. January, February, March, April, May, June.', 'ركّز على Wednesday /ˈwenzdeɪ/ و Thursday /ˈθɜːrzdeɪ/ و February /ˈfebrueri/.')
          ],
          homework: 'اكتب جدول يومك غداً بثلاث جمل: وقت الاستيقاظ، وقت الدراسة، ويوم الاختبار القادم. قبل الدرس التالي: راجع ضمائر I / You / He / She مع فعل be.'
        })
      ]
    },

    /* ================= a0-t4: أول الجمل والأسئلة ================= */
    {
      id: 'a0-t4', slug: 'first-sentences-and-questions', icon: 'edit', color: '#D97706',
      ar: 'أول الجمل والأسئلة', en: 'First Sentences & Questions',
      desc: 'لبنة كل جملة إنجليزية: فعل الكينونة am/is/are مع الضمائر والوصف، ثم أدوات الاستفهام الأساسية What / Where / Who / How.',
      lessons: [
        L('فعل الكينونة: I am / You are / It is', 'To Be: I am, You are, It is', {
          objectives: [
            'تصريف فعل الكينونة (To Be) في المضارع مع جميع الضمائر.',
            'تكوين جمل وصفية: أنا سعيد، هي معلمة، نحن عائلة.',
            'استخدام الصيغ المختصرة I\'m، He\'s، They\'re في الكلام.',
            'التمييز بين This is / That is للإشارة إلى المفرد.'
          ],
          sections: [
            S('فعل الكينونة: قلب الجملة الإنجليزية', [
              'فعل الكينونة (To Be) يعني «يكون» ويُصرَّف في المضارع: I am، You are، He is، She is، It is، We are، They are. ولا نستطيع تكوين جملة اسمية بدونه: I am happy (أنا سعيد)، She is a teacher (هي معلمة).',
              'في الكلام اليومي نستخدم الاختصارات: I\'m، You\'re، He\'s، She\'s، It\'s، We\'re، They\'re. أما in الإثبات الرسمي أو الكتابة الأكاديمية فنكتب الصيغة الكاملة.',
              'للإشارة إلى المفرد القريب نستخدم This is وهذا/هذه، وللبعيد That is وذاك/تلك: This is a book (هذا كتاب)، That is a car (تلك سيارة).'
            ]),
            S('قصة قصيرة: عائلتي', [
              'This is my family. I am Tariq. My father is a doctor. My mother is a teacher. My sister is ten years old. We are happy because we are together.',
              'هذه عائلتي. أنا طارق. أبي طبيب. أمي معلمة. أختي عمرها عشر سنوات. نحن سعداء لأننا معاً.',
              'لاحظ: كل جملة فيها فعل كينونة (am/is/are) يربط المبتدأ بالخبر.'
            ])
          ],
          examples: [
            E('I am a student.', 'أنا طالب.', 'I + am'),
            E('She is my sister.', 'هي أختي.', 'She + is'),
            E('They are happy.', 'هم سعداء.', 'They + are'),
            E('This is a book. That is a car.', 'هذا كتاب. وتلك سيارة.', 'This قريب و That بعيد'),
            E('We are from Egypt.', 'نحن من مصر.', 'We + are')
          ],
          pron: [
            P('am', '/æm/', 'أَم', 'تُدمج مع I فتصبح I\'m /aɪm/'),
            P('are', '/ɑːr/', 'آر', 'تُدمج: You\'re /jʊr/، They\'re /ðer/'),
            P('is', '/ɪz/', 'إِز', 'تُدمج: He\'s /hiːz/، She\'s /ʃiːz/'),
            P('teacher', '/ˈtiːtʃər/', 'تيتشَر', 'المقطع الأول هو المشدد'),
            P('happy', '/ˈhæpi/', 'هَپي', 'حركة /æ/ قصيرة مفتوحة')
          ],
          vocab: [
            V('happy', 'سعيد', 'صفة', '/ˈhæpi/', 'I am happy today.', 'أنا سعيد اليوم.'),
            V('sad', 'حزين', 'صفة', '/sæd/', 'She is sad.', 'هي حزينة.'),
            V('tired', 'متعب', 'صفة', '/ˈtaɪərd/', 'We are tired after school.', 'نحن متعبون بعد المدرسة.'),
            V('hungry', 'جائع', 'صفة', '/ˈhʌŋɡri/', 'He is hungry.', 'هو جائع.'),
            V('doctor', 'طبيب', 'اسم', '/ˈdɑːktər/', 'My father is a doctor.', 'أبي طبيب.'),
            V('teacher', 'معلم', 'اسم', '/ˈtiːtʃər/', 'My mother is a teacher.', 'أمي معلمة.'),
            V('father', 'أب', 'اسم', '/ˈfɑːðər/', 'My father is at home.', 'أبي في المنزل.'),
            V('mother', 'أم', 'اسم', '/ˈmʌðər/', 'My mother is a nurse.', 'أمي ممرضة.')
          ],
          grammar: [
            G('تصريف فعل الكينونة في المضارع (Present Simple of Be)', 'To Be: am / is / are', [
              'I → am، He/She/It → is، You/We/They → are. هذه القاعدة الثابتة في المضارع، وتُستخدم لتعريف الشخص بنفسه أو بغيره، ووصف الحال والمهنة والجنسية والعمر.',
              'ترتيب الجملة الاسمية: فاعل + فعل الكينونة + خبر: She (فاعل) + is (كينونة) + a teacher (خبر). ومع المهنة لا تنسَ a/an: He is an engineer.'
            ], [
              E('I am a student. He is an engineer.', 'أنا طالب. وهو مهندس.', 'a/an قبل المهنة'),
              E('It is cold today.', 'الجو بارد اليوم.', 'It للطقس والوقت'),
              E('You are my best friend.', 'أنت أفضل صديق لي.', 'You + are')
            ])
          ],
          mistakes: [
            M('I is happy.', 'I am happy.', 'الضمير I يأخذ am دائماً.'),
            M('He are my brother.', 'He is my brother.', 'He مفرد غائب فيأخذ is.'),
            M('She is teacher.', 'She is a teacher.', 'المهنة المفردة تحتاج أداة نكرة a/an.')
          ],
          dialogues: [
            DLG('تعارف بين جارين جديدين', 'جار جديد يلتقي بجاره في المبنى.', [
              ['الجار', 'Hello! I am Sami. I am your new neighbor.', 'مرحباً! أنا سامي. أنا جارك الجديد.'],
              ['سالم', 'Welcome, Sami! I am Salem.', 'أهلاً يا سامي! أنا سالم.'],
              ['الجار', 'Nice to meet you, Salem. Are you a teacher?', 'تشرفنا يا سالم. هل أنت معلم؟'],
              ['سالم', 'Yes, I am. I am an English teacher.', 'نعم. أنا معلم إنجليزية.'],
              ['الجار', 'Great! My sister is a teacher too.', 'رائع! أختي معلمة أيضاً.'],
              ['سالم', 'Is she happy here?', 'هل هي سعيدة هنا؟'],
              ['الجار', 'Yes, she is. We are very happy here.', 'نعم. نحن سعداء جداً هنا.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'اختر التصريف الصحيح: They ____ my classmates.', ['am', 'is', 'are', 'be'], 2, 'They جمع فيأخذ are.'),
            X.mcq('grammar', 'أي جملة صحيحة؟', ['I am happy.', 'I is happy.', 'I are happy.', 'I happy am.'], 0, 'I يأخذ am دائماً: I am happy.'),
            X.fill('grammar', 'أكمل بالتصريف الصحيح: She ____ a doctor.', 'She ____ a doctor.', 'is', 'She مفرد غائب فيأخذ is.', ['\'s']),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['My', 'father', 'is', 'a', 'doctor.'], 'الترتيب: فاعل + فعل كينونة + خبر.'),
            X.translate('ترجم إلى الإنجليزية: «نحن سعداء لأننا معاً.»', 'We are happy because we are together.', 'نستخدم We are مع happy، و because للتعليل.', ['We\'re happy because we are together.', 'We are happy because we\'re together.']),
            X.listen('استمع وحدد حال المتحدث:', 'I am tired and hungry.', ['سعيد وشبعان', 'متعب وجائع', 'حزين ومتعب', 'جائع وسعيد'], 1, 'tired = متعب، hungry = جائع.'),
            X.correct('صحّح الخطأ في الجملة:', 'He are my brother.', 'He is my brother.', 'He مفرد غائب فيأخذ is لا are.'),
            X.writing('اكتب ثلاث جمل تصف فيها نفسك وأحد أفراد أسرتك مستخدماً am/is/are.', 8, ['am', 'is', 'my', 'happy', 'student'], 'I am a student. I am happy. My father is a doctor.', 'استخدمنا I am و He is/My father is بشكل صحيح.'),
            X.speaking('اقرأ الجمل الخمس التالية بالنبر الصحيح مع التركيز على الاختصارات:', 'I\'m a student. She\'s my sister. They\'re happy. We\'re from Egypt. It\'s a book.', 'تدرّب على دمج الضمير مع فعل الكينونة في نطق واحد سلس.')
          ],
          homework: 'صوّر/ارسم أفراد أسرتك واكتب تحت كل فرد جملة واحدة بفعل الكينونة: My father is a ... . قبل الدرس التالي: احفظ أدوات الاستفهام What, Where, Who, How.'
        }),

        L('أدوات الاستفهام: What / Where / Who / How', 'Question Words: What, Where, Who, How', {
          objectives: [
            'طرح أسئلة عن الأشياء (What) والأماكن (Where) والأشخاص (Who) والحال (How).',
            'السؤال عن العمر بـ How old are you? والإجابة بـ I\'m ... years old.',
            'ترتيب السؤال: أداة الاستفهام + فعل الكينونة + الفاعل.',
            'الإجابة على الأسئلة بجمل قصيرة كاملة.'
          ],
          sections: [
            S('أدوات الاستفهام الأربع للبداية', [
              'What للسؤال عن الأشياء: What is this? It\'s a pen. Where للسؤال عن المكان: Where are you from? I\'m from Morocco. Who للسؤال عن الأشخاص: Who is he? He\'s my brother. How للسؤال عن الحال والطريقة: How are you? I\'m fine.',
              'وللسؤال عن العمر نستخدم How old + فعل الكينونة: How old are you? I\'m fifteen (years old). و How much للسؤال عن السعر: How much is it? It\'s five dollars.',
              'ترتيب السؤال المكوّن من أداة استفهام وفعل كينونة: أداة الاستفهام + am/is/are + الفاعل + ...؟ مثل: Where is she? What are they? How old is he؟'
            ]),
            S('قصة قصيرة: في المكتبة', [
              'Who is that girl? She is Noor, my classmate. Where is she from? She is from Tunisia. What is in her bag? A big English book. How old is she? She is sixteen. What is her favorite subject? English, of course!',
              'من تلك الفتاة؟ إنها نور، زميلتي. من أين هي؟ هي من تونس. ماذا في حقيبتها؟ كتاب إنجليزي كبير. كم عمرها؟ ستة عشر عاماً. ما مادتها المفضلة؟ الإنجليزية بالطبع!',
              'لاحظ: أداة الاستفهام في البداية دائماً، ويليها فعل الكينونة ثم الفاعل.'
            ])
          ],
          examples: [
            E('What is this? — It\'s a pen.', 'ما هذا؟ — إنه قلم.', 'What للأشياء'),
            E('Where are you from? — I\'m from Egypt.', 'من أين أنت؟ — أنا من مصر.', 'Where للمكان'),
            E('Who is she? — She\'s my teacher.', 'من هي؟ — إنها معلمتي.', 'Who للأشخاص'),
            E('How are you? — I\'m fine, thanks.', 'كيف حالك؟ — بخير، شكراً.', 'How للحال'),
            E('How old is your brother? — He\'s ten.', 'كم عمر أخيك؟ — عشرة أعوام.', 'How old للعمر')
          ],
          pron: [
            P('what', '/wɑːt/', 'وات', 'صوت /w/ بانضمام الشفتين ثم فتحهما'),
            P('where', '/wer/', 'وير', 'تُنطق كـ «وير» وليست «ويره»'),
            P('who', '/huː/', 'هو', 'حرف w لا يُنطق في who'),
            P('how', '/haʊ/', 'هاو', 'حركة مزدوجة /aʊ/'),
            P('question', '/ˈkwestʃən/', 'كويستشِن', 'النبر على المقطع الأول')
          ],
          vocab: [
            V('what', 'ماذا / ما', 'أداة استفهام', '/wɑːt/', 'What is your name?', 'ما اسمك؟'),
            V('where', 'أين', 'أداة استفهام', '/wer/', 'Where is the library?', 'أين المكتبة؟'),
            V('who', 'مَن', 'أداة استفهام', '/huː/', 'Who is that man?', 'من ذلك الرجل؟'),
            V('how', 'كيف', 'أداة استفهام', '/haʊ/', 'How are you?', 'كيف حالك؟'),
            V('how old', 'كم العمر', 'عبارة', '/haʊ oʊld/', 'How old are you?', 'كم عمرك؟'),
            V('question', 'سؤال', 'اسم', '/ˈkwestʃən/', 'Can I ask a question?', 'هل يمكنني طرح سؤال؟'),
            V('answer', 'إجابة / يجيب', 'اسم / فعل', '/ˈænsər/', 'This is the right answer.', 'هذه هي الإجابة الصحيحة.'),
            V('library', 'مكتبة', 'اسم', '/ˈlaɪbreri/', 'The library is open now.', 'المكتبة مفتوحة الآن.')
          ],
          grammar: [
            G('تكوين السؤال بأداة الاستفهام مع فعل الكينونة', 'Wh- Questions with Be', [
              'الصيغة: أداة الاستفهام + فعل الكينونة + الفاعل: What is this? Where are you from? Who is he? How old is she؟ ولا نستخدم الفعل المساعد do مع فعل الكينونة.',
              'أما السؤال عن العمر فيستخدم How old + is/are: How old are you؟ ونجيب: I\'m twelve (years old). لاحظ أن How old تعامل كوحدة واحدة في أول السؤال.'
            ], [
              E('What is your name? — My name is Ali.', 'ما اسمك؟ — اسمي علي.', 'What + is + your name'),
              E('Where are your friends? — They are at school.', 'أين أصدقاؤك؟ — هم في المدرسة.', 'Where + are + الفاعل')
            ])
          ],
          mistakes: [
            M('Where you are from?', 'Where are you from?', 'في السؤال يسبق فعل الكينونة الفاعل: Where + are + you.'),
            M('Who he is?', 'Who is he?', 'نفس القاعدة: أداة الاستفهام + is + الفاعل.'),
            M('How many years old are you?', 'How old are you?', 'الصيغة الصحيحة الوحيدة للسؤال عن العمر هي How old ...؟')
          ],
          dialogues: [
            DLG('في المكتبة العامة', 'طالبة جديدة تسأل أمينة المكتبة عن صديقتها وعن الكتب.', [
              ['الطالبة', 'Excuse me, who is that woman?', 'عفواً، من تلك السيدة؟'],
              ['الأمينة', 'She is Ms. Huda, our librarian.', 'إنها السيدة هدى، أمينة مكتبتنا.'],
              ['الطالبة', 'Where is the English section?', 'أين قسم اللغة الإنجليزية؟'],
              ['الأمينة', 'It is over there, next to the window.', 'إنه هناك، بجوار النافذة.'],
              ['الطالبة', 'How old is this library?', 'كم عمر هذه المكتبة؟'],
              ['الأمينة', 'It is fifty years old. It is very old!', 'عمرها خمسون عاماً. إنها قديمة جداً!'],
              ['الطالبة', 'What a nice place! Thank you.', 'يا له من مكان جميل! شكراً لك.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أكمل السؤال: ____ is your name?', ['Where', 'Who', 'What', 'How'], 2, 'نسأل عن الاسم بـ What is your name?'),
            X.mcq('grammar', 'أي سؤال صحيح؟', ['Where you are from?', 'Where are you from?', 'Where from you are?', 'From where you are?'], 1, 'الترتيب الصحيح: Where + are + you + from?'),
            X.fill('grammar', 'أكمل أداة الاستفهام المناسبة: ____ is that man? — He is my uncle.', '____ is that man? — He is my uncle.', 'Who', 'نسأل عن الأشخاص بـ Who.'),
            X.order('رتّب الكلمات لتكوين سؤال صحيح:', ['How', 'old', 'is', 'your', 'sister?'], 'السؤال عن العمر: How old + is + الفاعل؟'),
            X.translate('ترجم إلى الإنجليزية: «أين المكتبة؟»', 'Where is the library?', 'Where للسؤال عن المكان، ويليها is ثم الفاعل.', ['Where\'s the library?']),
            X.listen('استمع للسؤال واختر الإجابة المناسبة:', 'How old are you?', ['I\'m from Egypt.', 'I\'m fourteen years old.', 'I\'m fine, thanks.', 'She is my sister.'], 1, 'السؤال عن العمر يُجاب بـ I\'m ... years old.'),
            X.correct('صحّح ترتيب الكلمات في السؤال:', 'Where you are from?', 'Where are you from?', 'فعل الكينونة are يتقدم على الفاعل you في السؤال.'),
            X.writing('اكتب سؤالين بالإنجليزية: أحدهما عن اسم صديقك والآخر عن عمره.', 6, ['what', 'how', 'old', 'name', 'is'], 'What is your friend\'s name? How old is he?', 'استخدمنا What is ... name و How old is ... للسؤال عن الاسم والعمر.'),
            X.speaking('اسأل الأسئلة التالية بصوت واضح مع نبر صاعد في النهاية:', 'What is this? Where are you from? Who is he? How old are you?', 'الأسئلة بنعم/لا لها نبر صاعد، وأسئلة Wh غالباً نبر هابط.')
          ],
          homework: 'اكتب خمسة أسئلة بالإنجليزية لأحد أفراد أسرتك (الاسم، البلد، العمر، الحال، المهنة) ثم سجّل إجاباته. قبل المستوى التالي: راجع كل مفردات A0 عبر قسم «المراجعة».'
        })
      ]
    }
  ]
};
