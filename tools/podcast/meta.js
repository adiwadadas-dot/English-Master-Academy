'use strict';
/* ============================================================
   بيانات حلقات بودكاست «10 ساعات لتعلم الإنجليزية من الصفر» (الدفعتان الأولى والثانية: 1–22)
   - PODCAST       : بيانات الفيديو المرجعي للبودكاست
   - DISTRIBUTION  : توزيع الحلقات على المستويات (ترتيب العرض داخل كل مستوى)
   - META          : بيانات منسّقة لكل حلقة (وصف المسار، سياق الحوارات، ترجمة الحوار التطبيقي،
                     وتمارين القواعد/الفراغ/التصحيح/الكتابة/التحدث)
   - MISTAKE_FIX   : صياغات مصححة لبعض الأخطاء الشائعة لتكون wrong/right إنجليزية واضحة
   ============================================================ */

const PODCAST = {
  title: 'بودكاست 10 ساعات لتعلم الإنجليزية من الصفر',
  channel: 'دليلك للانجليزي — عبدالرحمن حجازي',
  videoId: 'V4K5F1LW-Og',
  url: 'https://www.youtube.com/watch?v=V4K5F1LW-Og',
  totalSec: 37873, /* 10:31:13 */
  durMin: 631,
  durationLabel: '10 ساعات و31 دقيقة',
  episodes: 22
};

const DISTRIBUTION = [
  { level: 'A0', episodes: [1] },
  { level: 'A1', episodes: [8, 2, 7, 4] },
  { level: 'A2', episodes: [5, 6, 10, 11] },
  { level: 'B1', episodes: [3, 9, 12, 13, 14, 15, 16, 17, 18] },
  { level: 'B2', episodes: [21, 19, 20, 22] }
];

const META = {
  1: {
    desc: 'الحلقة 1: التعريف بالنفس في اللقاءات اليومية — الاسم، المدينة والحي، العمر، الوظيفة، الدراسة والهوايات، مع إتقان النطق المتصل للأسئلة التعريفية.',
    appliedCtx: 'في مؤتمر دولي: شخصان يتعرفان لأول مرة ويتبادلان أسئلة التعريف الأساسية.',
    appliedAr: [
      'أهلاً! اسمي طارق. سعيد بلقائك.',
      'سعيد بلقائك أيضاً يا طارق. أنا سارة. من أين أنت؟',
      'أنا من السعودية. وأنت؟',
      'أنا من كندا. ماذا تعمل لتكسب رزقك؟',
      'أعمل مدير مشاريع في شركة تقنية. وأنت؟',
      'أنا مصممة جرافيك. درست التصميم في جامعة تورونتو.',
      'رائع! ماذا تفعل في وقت فراغك؟',
      'أستمتع بالقراءة والمشي في الطبيعة.',
      'يبدو أن لدينا أشياء كثيرة مشتركة!'
    ],
    mcq: {
      q: 'أي جملة صحيحة لوصف العمر؟',
      opts: ['I have 26 years old.', "I'm 26 years old.", 'I am have 26 years old.', 'I 26 years old.'],
      a: 1,
      why: "نستخدم am مع العمر: I'm 26 years old، وليس have."
    },
    fill: { q: 'أكمل بالكلمة الصحيحة (enjoy + V-ing):', en: 'I enjoy ____ new restaurants.', ans: 'discovering', why: 'بعد enjoy يأتي الفعل مضافاً إليه -ing: enjoy discovering.' },
    correct: { en: 'I have 26 years old.', ans: "I'm 26 years old.", why: 'نستخدم am مع العمر وليس have.' },
    writing: {
      q: 'اكتب تعريفاً شخصياً من 6 جمل عن نفسك (الاسم، المدينة، العمر، الوظيفة، الهواية) مستخدماً I\'m a … / I work as … / I enjoy …',
      sample: "My name is Abdulrahman. I'm from Jeddah. I'm a marketing manager at a private company. I enjoy swimming and diving. I studied business administration at the same university. It seems we have a lot in common!",
      why: "استخدم I'm a قبل المسمى الوظيفي المفرد، و I enjoy + V-ing للهوايات."
    },
    speaking: {
      q: 'ردّد الجملة بصوت واضح مع التركيز على النطق المتصل:',
      target: 'Hello! My name is Abdulrahman. Nice to meet you. Where are you from?',
      why: 'ادمج الكلمات في النطق المتصل (Where are you from → وير يو فروم) وانطق Nice to meet you بسرعة طبيعية.'
    }
  },
  2: {
    desc: 'الحلقة 2: الحديث عن العائلة وأفرادها وأماكن سكنهم، والتجمعات والتقاليد العائلية، مع المضارع البسيط والأعداد و How often.',
    appliedCtx: 'بين زميلين بعد إجازة: حديث ودّي عن العائلة وأفرادها والتجمعات.',
    appliedAr: [
      'أهلاً، كيف حال عائلتك؟',
      'هم بخير، شكراً! وكيف حال عائلتك؟',
      'جيدون! أخي الأكبر تزوج للتو الشهر الماضي.',
      'أوه رائع، مبروك! هل يعيش قريباً منك؟',
      'لا، نحن متوزعون. هو يعيش في الدمام الآن.',
      'كم مرة تستطيع رؤيته؟',
      'ليس بالتكرار الذي أتمناه، ربما مرتين في الشهر. نحاول التجمع في عطلات نهاية الأسبوع وتبادل القصص.'
    ],
    mcq: {
      q: 'اختر الجملة الصحيحة:',
      opts: ['My sister live in Riyadh.', 'My sister lives in Riyadh.', 'My sister living in Riyadh.', 'My sister is live in Riyadh.'],
      a: 1,
      why: 'مع الفاعل المفرد الغائب (My sister) نضيف -s للفعل: lives.'
    },
    fill: { q: 'أكمل بالسؤال الصحيح عن التكرار:', en: '____ ____ do you see your cousins?', ans: 'How often', why: 'للسؤال عن التكرار نستخدم How often + do/does + فاعل + مصدر.' },
    correct: { en: 'I have a three brothers.', ans: 'I have three brothers.', why: 'لا نجمع بين أداة النكرة a والجمع three brothers.' },
    writing: {
      q: 'اكتب فقرة قصيرة من 5–6 جمل عن عائلتك: عدد الإخوة، أماكن سكنهم، كم مرة تتجمعون، وتقليد عائلي تحبونه.',
      sample: 'I have a sister and three brothers. We are spread out; my sister is married and lives in Riyadh. How often do we see each other? We try to have a family reunion three to four times a year. Probably Eid gatherings are the best. We eat together and share stories.',
      why: 'تذكر إضافة -s للفعل مع الفاعل المفرد مثل My sister lives، واستخدم How often للسؤال عن التكرار.'
    },
    speaking: {
      q: 'ردّد الجملة بصوت واضح مع إخراج كل مقاطع probably:',
      target: 'Probably Eid gatherings. We eat together and share stories. They make wonderful memories.',
      why: 'انطق probably بثلاثة مقاطع (PRO-bab-ly) ولا تختصرها إلى مقطعين.'
    }
  },
  3: {
    desc: 'الحلقة 3: الذهاب إلى النادي الرياضي والتمارين والتغذية، مع المضارع التام المستمر have/has been + V-ing.',
    appliedCtx: 'مع صديق يتدرب للماراثون: حديث عن الروتين الرياضي والتغذية.',
    appliedAr: [
      'أهلاً! لقد لاحظت أنك تركض كل صباح.',
      'نعم، الأمور تمضي على ما يرام! أتدرب لماراثون محلي.',
      'مبهر! ما نوع الروتين الذي تتبعه؟',
      'أقوم بمزيج من الجري لمسافات طويلة، وتمارين الإطالة للمرونة، ورفع أثقال خفيف.',
      'يبدو ذلك متوازناً. استمر! أنا أفكر في الركض في سباق 5 كيلومترات بنفسي.',
      'يمكنني مساعدتك في البداية بخطة للمبتدئين إذا أردت.'
    ],
    mcq: {
      q: 'أكمل: I ____ working out five days a week.',
      opts: ['am', 'have been', 'has been', 'been'],
      a: 1,
      why: 'المضارع التام المستمر: have/has been + V-ing؛ مع I نستخدم have been.'
    },
    fill: { q: 'أكمل بالكلمة الصحيحة (think of + V-ing):', en: "I'm thinking ____ starting a fitness routine.", ans: 'of', why: 'حرف الجر of يتبعه الفعل مضافاً إليه -ing: thinking of starting.' },
    correct: { en: "I'm working out since two months.", ans: "I've been working out for two months.", why: 'للمدة الزمنية المستمرة حتى الآن نستخدم المضارع التام المستمر have/has been + V-ing مع for.' },
    writing: {
      q: "اكتب 5–6 جمل عن روتين رياضي تتبعه أو تحلم باتباعه، مستخدماً I've been … ومرة على الأقل I'm thinking of …",
      sample: "I've been hitting the gym regularly for two months. I've been working out five days a week. I do a mix of cardio, weightlifting, and yoga for flexibility. I've been eating healthier too; I focus on lean protein and veggies. I'm thinking of starting a morning running routine.",
      why: 'استخدم have/has been + V-ing للعادات المستمرة، و think of + V-ing بعد حرف الجر of.'
    },
    speaking: {
      q: 'ردّد الجملة مع التركيز على نطق regularly و weightlifting:',
      target: "Hey! I've noticed you've been hitting the gym regularly. Keep it up!",
      why: "انطق regularly بمقاطعها الأربعة (reg-u-lar-ly) و weightlifting مع إسقاط gh (ˈweɪt-lɪf-tɪŋ)."
    }
  },
  4: {
    desc: 'الحلقة 4: بيئة العمل والمهام والتقارير والعروض التقديمية، مع الماضي البسيط في الأسئلة و will و Don\'t forget to.',
    appliedCtx: 'مراجعة مشروع مع زميل: متابعة بريد العميل وتجهيز التقرير.',
    appliedAr: [
      'صباح الخير! هل سنحت لك الفرصة لمراجعة البريد الإلكتروني من العميل؟',
      'نعم، فعلت. يريدون الميزانية المحدثة قبل يوم الخميس.',
      'شبه منتهية! أحتاج فقط إلى مراجعة الأرقام مرة أخرى.',
      'رائع! سأرسل الملخص إلى المدير حينها.',
      'شكراً، ولا تنسَ تضمين ملاحظات الربع الأخير.',
      'سأحرص على إضافتها. لنجعل هذا المشروع يُعتمد!'
    ],
    mcq: {
      q: 'اختر السؤال الصحيح في الماضي البسيط:',
      opts: ['Did you finished the report?', 'Did you finish the report?', 'Do you finished the report?', 'Did you finishing the report?'],
      a: 1,
      why: 'بعد Did يأتي الفعل في المصدر دائماً: Did you finish…؟'
    },
    fill: { q: "أكمل بالكلمة الصحيحة بعد Don't forget:", en: "Don't forget ____ include the sales figures.", ans: 'to', why: "نستخدم to + المصدر للتذكير بشيء لم يُفعل بعد: Don't forget to include." },
    correct: { en: 'Mine weekend was good.', ans: 'My weekend was good.', why: 'Mine ضمير ملكية لا يأتي بعده اسم؛ نستخدم My + اسم: My weekend.' },
    writing: {
      q: 'اكتب حواراً قصيراً من 6 جمل بين زميلين يراجعان مشروعاً: استخدم Did you …؟ و will و Don\'t forget to …',
      sample: "Did you finish the report for the meeting? Almost! I just need to review the data one more time. Great! I'll prepare the presentation slides then. Thanks, and don't forget to include the sales figures from the last quarter. I'll make sure to add those in. Let's make this meeting a success!",
      why: "استخدم Did + مصدر في السؤال، و will + مصدر للمستقبل، و Don't forget to + مصدر للتذكير."
    },
    speaking: {
      q: 'ردّد الجملة بصوت واضح مع الانتباه إلى النغمة في السؤال:',
      target: "Did you finish the report for the meeting? Don't forget to include the sales figures from the last quarter.",
      why: 'ارفع نبرتك في نهاية سؤال Did you…؟، واربط Don\'t forget to بسرعة طبيعية.'
    }
  },
  5: {
    desc: 'الحلقة 5: العلاقات المهنية وحفظ أرقام التواصل وترتيب لقاء، مع on + day والأفعال المركبة stay in touch و catch up.',
    appliedCtx: 'ترتيب قهوة مع زميل قديم: تحديد موعد والتنسيق عبر الرسائل النصية.',
    appliedAr: [
      'أهلاً يا عمر! لم نتقابل منذ وقت طويل.',
      'أهلاً يا سامي! سعيد برؤيتك. هل أنت متفرغ لقهوة في وقت ما الأسبوع القادم؟',
      'يبدو ذلك رائعاً! دعني أتحقق من جدولي. أنا متفرغ يوم الثلاثاء بعد الظهر.',
      'الثلاثاء مناسب لي. سيكون من اللطيف أن نتبادل الأخبار والمستجدات.',
      'ما زال عندي رقمك، صحيح؟ لنبقَ على تواصل.',
      'بالتأكيد! سأرسل لك موقع المقهى برسالة نصية في وقت لاحق اليوم.'
    ],
    mcq: {
      q: 'اختر الجملة الصحيحة:',
      opts: ["I'm free in Wednesday.", "I'm free on Wednesday.", "I'm free at Wednesday.", "I'm free to Wednesday."],
      a: 1,
      why: 'الأيام تأخذ حرف الجر on دائماً: on Wednesday.'
    },
    fill: { q: 'أكمل بالكلمة الصحيحة (تفرّغ المواعيد):', en: 'Are you ____ next week for lunch?', ans: 'free', why: 'للتفرغ في المواعيد نستخدم free وليس empty.' },
    correct: { en: "I'll send you text later.", ans: "I'll text you later.", why: "الفعل text يعني يرسل رسالة نصية: I'll text you later، أو I'll send you a text later." },
    writing: {
      q: 'اكتب رسالة قصيرة من 5–6 جمل لصديق قديم لترتيب لقاء: استخدم free on + يوم، works for me، catch up، و stay in touch.',
      sample: "Hi Sami! Are you free for coffee sometime next week? Let me check my schedule; I'm free on Tuesday afternoon. Tuesday works for me. It'll be nice to catch up. Let's stay in touch; I'll text you the details later today.",
      why: 'استخدم on مع الأيام، و works for me لقول إن الموعد مناسب، و catch up لتبادل الأخبار.'
    },
    speaking: {
      q: 'ردّد الجملة مع التركيز على حذف حرف d في Wednesday:',
      target: "I'm free on Wednesday. Wednesday works for me. It'll be nice to catch up.",
      why: 'تُنطق Wednesday (وينزداي) بحذف حرف d، وحرف t في catch up يندمج مع up.'
    }
  },
  6: {
    desc: 'الحلقة 6: طلب القهوة في المقهى بأسلوب مهذب، مع Can I have و Would you like و I was wondering وبادئة de-.',
    appliedCtx: 'طلب مشروب بارد في مقهى: حجم معين وسؤال مهذب عن حليب اللوز.',
    appliedAr: [
      'عفواً، هل يمكنني الحصول على لاتيه مثلج من فضلك؟',
      'بالتأكيد! هل تفضله بالحجم الصغير أم الوسط أم الكبير؟',
      'الحجم الوسط من فضلك. وكنت أتساءل، هل لديكم خيارات حليب اللوز؟',
      'نعم، لدينا حليب اللوز. هل تود تجربته بدلاً من الحليب العادي؟',
      'يبدو ذلك جيداً! سآخذه بحليب اللوز من فضلك.',
      'جاهز فوراً. هل هناك أي شيء آخر يمكنني مساعدتك به؟',
      'لا، هذا كل شيء حالياً. شكراً، أقدّر ذلك.'
    ],
    mcq: {
      q: 'أي عبارة هي الأكثر تهذيباً لطلب قهوة؟',
      opts: ['Give me one coffee.', 'Can I have a cup of coffee, please?', 'I want coffee now.', 'You give me coffee.'],
      a: 1,
      why: 'صيغة الطلب المهذب: Can I have … please? وليست Give me أو I want.'
    },
    fill: { q: 'أكمل بصيغة العرض المهذب:', en: '____ you like it with cream and sugar?', ans: 'Would', why: 'العرض المهذب: Would you like …? ويليها الاسم أو to + مصدر.' },
    correct: { en: 'I want reduce my caffeine.', ans: "I'm trying to reduce my caffeine intake.", why: "بعد try/want يأتي to + مصدر، والأفضل I'm trying to reduce للعادات التي نحاول تغييرها الآن." },
    writing: {
      q: "اكتب طلباً كاملاً في مقهى من 6 جمل: اطلب مشروباً بحجم معين، واسأل بلباقة عن خيار منزوع الكافيين، واختم بـ that's all for now.",
      sample: "Excuse me, can I have a cup of coffee, please? I'll have it with cream and sugar in medium size. I was wondering, do you have any decaf coffee options? I'm trying to reduce my caffeine intake. Yes, we do have decaffeinated coffee; I'll have one of those instead. Thank you, that's all for now.",
      why: "استخدم Can I have و I'll have للطلب، و I was wondering للسؤال بلباقة، و Would you like للعرض."
    },
    speaking: {
      q: 'ردّد الجملة مع التركيز على نطق decaffeinated و appreciate:',
      target: 'I was wondering, do you have any decaf coffee options? Thank you, I appreciate it.',
      why: 'انطق decaffeinated (دي-كاف-فِن-يَيْتِد) بتشديد المقطع الثالث، و appreciate (أبري-شي-ييت).'
    }
  },
  7: {
    desc: 'الحلقة 7: شراء الملابس وقياسها والسؤال عن الألوان والمقاسات، مع الصفة قبل الاسم و try it on و over here/there.',
    appliedCtx: 'شراء جاكيت من متجر ملابس: السؤال عن الألوان والقياس والسعر.',
    appliedAr: [
      'أهلاً، أبحث عن سترة شتوية.',
      'بالتأكيد، لدينا تشكيلة رائعة هنا. هل تحب الألوان الفاتحة أم الداكنة؟',
      'أحب الألوان الداكنة، ربما الأسود أو الأزرق الكحلي.',
      'تفضل. هذه السترة شائعة جداً.',
      'هل يمكنني قياسها؟',
      'بالطبع! غرف القياس هناك.',
      'مقاسها مناسب تماماً! سآخذها.',
      'رائع، سيكون السعر 320 ريالاً.'
    ],
    mcq: {
      q: 'اختر الجملة الصحيحة (موضع الصفة والضمير):',
      opts: ["I'm looking for a T-shirt new.", 'Can I try on it?', "I'm looking for a new T-shirt.", 'These are our new collection.'],
      a: 2,
      why: 'الصفة قبل الاسم (a new T-shirt)، والضمير it يأتي بين try و on: try it on.'
    },
    fill: { q: 'أكمل بالضمير في المكان الصحيح:', en: 'Can I try ____ on?', ans: 'it', why: 'الفعل المركب try on يفصله الضمير: try it on وليس try on it.' },
    correct: { en: 'Can I try on it?', ans: 'Can I try it on?', why: 'الضمير it يجب أن يأتي بين try و on: try it on.' },
    writing: {
      q: 'اكتب حواراً قصيراً من 6 جمل في متجر ملابس: اسأل عن تشكيلة، اختر لوناً، اطلب القياس، وقل إن المقاس مناسب.',
      sample: "Hi, I'm looking for a new T-shirt. We have a great collection over here. Do you like light or dark colors? I like dark colors. Here you are. This is our new collection. Can I try it on? Of course! The fitting rooms are over there. It fits great! I'll take it.",
      why: 'تذكّر: الصفة قبل الاسم (dark colors)، والضمير بين try و on (try it on)، و over here للقريب و over there للبعيد.'
    },
    speaking: {
      q: 'ردّد الجملة بصوت واضح مع نطق T-shirt و fitting:',
      target: 'I like dark colors. This is our new collection. Can I try it on? The fitting rooms are over there.',
      why: 'T-shirt /ˈtiː ʃɜːrt/، و collection بتشديد المقطع الثاني، و fitting rooms بترخيم t إلى صوت د خفيف.'
    }
  },
  8: {
    desc: 'الحلقة 8: الوقت والمواعيد وقراءة الساعة الرقمية، مع at + time و until و Let\'s + مصدر.',
    appliedCtx: 'تنسيق موعد اتصال هاتفي: الحديث عن الانشغال والمواعيد والمكان المعتاد.',
    appliedAr: [
      'مساء الخير! هل لديك أي خطط لوقت لاحق اليوم؟',
      'لدي اتصال هاتفي في الساعة 3 مساءً، لكنني متفرغ حتى الساعة 5 مساءً بعد ذلك.',
      'ممتاز! لنلتقِ في الساعة 4 مساءً في المقهى.',
      'يبدو رائعاً! أراك في المكان المعتاد.',
      'حسناً، سأكون هناك. أتمنى لك يوماً سعيداً!'
    ],
    mcq: {
      q: 'اختر الجملة الصحيحة للحديث عن المواعيد:',
      opts: ['I have a meeting in 11 AM.', "It's 9:30 o'clock.", "Let's to meet at 1 PM.", 'I have a meeting at 11 AM.'],
      a: 3,
      why: "نستخدم at للساعات: at 11 AM، و at 9:30 بدون o'clock مع الدقائق، و Let's + مصدر بدون to."
    },
    fill: { q: 'أكمل بحرف الجر الصحيح للوقت:', en: "I'm free ____ 2 PM.", ans: 'until', why: "until تعني حتى: I'm free until 2 PM (متفرغ حتى الساعة الثانية)." },
    correct: { en: "Let's to meet at 1 PM.", ans: "Let's meet at 1 PM.", why: "بعد Let's يأتي الفعل في المصدر بدون to." },
    writing: {
      q: "اكتب 5–6 جمل لترتيب موعد مع صديق: استخدم at + الساعة، until، Let's + مصدر، و See you at the usual place.",
      sample: "It's 9:30 AM. I have a meeting at 11 AM. I'm free until 2 PM. Let's meet at 1 PM at the coffee shop. Perfect! See you at the usual place. I'll be there.",
      why: "استخدم at مع الساعات، و until للنهاية، و Let's + مصدر للاقتراح."
    },
    speaking: {
      q: 'ردّد الجملة مع التركيز على at و until ونطق usual:',
      target: "I have a meeting at 11 AM. I'm free until 2 PM. Let's meet at 1 PM at the usual place.",
      why: 'انطق usual (يوجوال) بحرف /ʒ/ قريب من الجيم المعطشة وليس «س»، وادمج at مع الساعة.'
    }
  },
  9: {
    desc: 'الحلقة 9: في البنك وإجراء سحب نقدي، مع الأسلوب الرسمي I\'d like to و Could you please provide و regarding.',
    appliedCtx: 'طلب كشف حساب بنكي: إجراء رسمي يتضمن التحقق من الهوية.',
    appliedAr: [
      'مرحباً، أود طلب كشف حساب لحسابي الجاري من فضلك.',
      'بكل تأكيد. هل يمكنك تقديم رقم حسابك وهوية سارية المفعول لأغراض التحقق؟',
      'بالطبع. هذه هويتي، ورقم حسابي هو 87654321.',
      'شكراً لك على تقديم هذه المعلومات. اسمح لي بلحظة لمعالجة طلبك.',
      'بالتأكيد، لا مشكلة.',
      'هذا هو كشف حسابك. هل هناك أي شيء آخر يمكنني مساعدتك به بخصوص حسابك اليوم؟',
      'لا، هذا كل شيء حالياً، شكراً لك.'
    ],
    mcq: {
      q: 'اختر العبارة الرسمية المناسبة في البنك:',
      opts: ['I want to take $200 from bank.', "I'd like to make a $200 withdrawal from my checking account, please.", 'Give me $200 now.', 'I want withdrawal $200.'],
      a: 1,
      why: "الأسلوب الرسمي المهذب: I'd like to make a withdrawal from my checking account, please."
    },
    fill: { q: 'أكمل بالصيغة الصحيحة بعد حرف الجر for:', en: 'Thank you for ____ that information.', ans: 'providing', why: 'بعد حرف الجر for نضيف -ing للفعل: for providing.' },
    correct: { en: 'Thank you for provide that information.', ans: 'Thank you for providing that information.', why: 'بعد حرف الجر for نضيف -ing للفعل: providing.' },
    writing: {
      q: "اكتب حواراً رسمياً قصيراً من 6 جمل في البنك: اطلب سحباً أو كشف حساب، واستخدم I'd like to، Could you please provide…؟، regarding…",
      sample: "Hello, I'd like to make a $200 withdrawal from my checking account, please. Certainly. Could you please provide your account number and a valid form of ID for verification purposes? Here is my ID. Thank you for providing that information. Please allow me a moment to process your request. Is there anything else I can assist you with regarding your account today?",
      why: "استخدم I'd like to و Could you please provide و regarding و assist لإعطاء نبرة رسمية مهذبة."
    },
    speaking: {
      q: 'ردّد الجملة الرسمية بوضوح مع التركيز على withdrawal و verification:',
      target: "I'd like to make a $200 withdrawal from my checking account, please. Could you please provide a valid form of ID for verification purposes?",
      why: 'انطق withdrawal (وِذ-دْرُو-أل) بثاء مجهورة، و verification بتشديد المقطع الرابع (فِر-إف-إكَيْ-شِن).'
    }
  },
  10: {
    desc: 'الحلقة 10: وصف مكان السكن والمدن، مع المضارع التام للتجارب I\'ve never been/I\'ve heard و What\'s it like? و sounds like.',
    appliedCtx: 'وصف مدينة أخرى: أسئلة عن عمّان ومقارنتها بمدن أخرى.',
    appliedAr: [
      'أهلاً، من أين أنت؟',
      'أنا من عمّان، الأردن.',
      'عمّان! لم أزرها من قبل أبداً. كيف تبدو؟',
      'إنها مدينة نابضة بالحياة مبنية على التلال، مشهورة بتاريخها العريق وناسها الودودين وطعامها اللذيذ.',
      'يبدو ذلك رائعاً! تبدو كأنها مكان جميل للزيارة.',
      'يجب أن تزورها بالتأكيد إذا أتيحت لك الفرصة يوماً ما.'
    ],
    mcq: {
      q: 'اختر السؤال الصحيح عن وصف مدينة:',
      opts: ['What does Jeddah like?', 'How is Jeddah like?', "What's Jeddah like?", 'What Jeddah like?'],
      a: 2,
      why: "للسؤال عن الوصف نستخدم What's … like?: What's Jeddah like? / What's it like؟"
    },
    fill: { q: 'أكمل بالكلمة الصحيحة (يبدو أنه):', en: 'It sounds ____ an interesting place.', ans: 'like', why: 'نحتاج like قبل الاسم: It sounds like an interesting place.' },
    correct: { en: 'I never went there.', ans: "I've never been there.", why: "عند التحدث عن تجربة طوال الحياة حتى الآن نستخدم المضارع التام: I've never been there." },
    writing: {
      q: "اكتب 5–6 جمل تصف فيها مدينتك: استخدم It's a … city known for …، What's it like?، I've heard…، و It sounds like…",
      sample: "Jeddah is a beautiful coastal city in western Saudi Arabia. It's known for its rich history, culture, and modern development. What's it like? It sounds like an interesting and diverse place. I've heard it's the gateway to the two holy mosques. You should definitely visit if you ever get the chance.",
      why: "استخدم What's … like للسؤال عن الوصف، و sounds like قبل الاسم، و I've been / I've heard للمضارع التام."
    },
    speaking: {
      q: "ردّد الجملة مع التركيز على النطق المتصل في What's it like?:",
      target: "I've never been there. What's it like? It sounds like an interesting and diverse place. I've heard it's the gateway to the two holy mosques.",
      why: "ادمج What's it like لتبدو كأنها كلمة واحدة (واتسِت لايك)، وانطق diverse (داي-فِرس) بتشديد المقطع الثاني."
    }
  },
  11: {
    desc: 'الحلقة 11: الحوار مع عامل المنزل وتعليمات التنظيف، مع جمل الأمر والترتيب Make sure / Don\'t forget to والضمير ones.',
    appliedCtx: 'ترتيب غرفة المعيشة والمطبخ: تعليمات محددة لعامل المنزل.',
    appliedAr: [
      'صباح الخير يا سيدتي. من أين أبدأ اليوم؟',
      'من فضلك ابدأ بالمطبخ ثم انتقل إلى غرفة المعيشة.',
      'حسناً. هل لديك أي تعليمات محددة؟',
      'نعم، امسح أسطح العمل، وأخرج القمامة، وامسح الأرضيات بالممسحة. وفي غرفة المعيشة، من فضلك أزل الغبار عن الأرفف ونظّف السجادة بالمكنسة الكهربائية جيداً.',
      'فهمت. أين منتجات التنظيف؟',
      'استخدم المنتجات الصديقة للبيئة الموجودة في الخزانة تحت المغسلة.'
    ],
    mcq: {
      q: 'اختر الجملة الصحيحة:',
      opts: ['I bought new furnitures.', 'Please dust the shelves thoroughly.', 'Can you clean all the thing?', 'I need mopping the floor.'],
      a: 1,
      why: 'furniture غير معدودة، و dust فعل أمر مناسب للأرفف: Please dust the shelves thoroughly.'
    },
    fill: { q: 'أكمل بالفعل الصحيح للغبار:', en: 'Please ____ the shelves and the ceiling fans.', ans: 'dust', why: 'dust = يزيل الغبار عن السطح.' },
    correct: { en: 'I bought new furnitures for the living room.', ans: 'I bought new furniture for the living room.', why: 'furniture اسم غير معدود لا يُجمع أبداً.' },
    writing: {
      q: "اكتب 6 جمل تعطي فيها تعليمات مرتبة لعامل المنزل: استخدم أفعال الأمر (dust, vacuum, scrub, mop, wipe down) و Make sure / Don't forget to، وضمير ones.",
      sample: "Please start with the living room. Make sure you dust the shelves and vacuum the carpet thoroughly. Then wipe down the countertops, clean the stove, and take out the trash. Scrub the sinks and clean the mirrors. Use the eco-friendly ones in the cupboard under the sink. Don't forget to tidy up the bedrooms and clean under the furniture.",
      why: "ابدأ بأفعال الأمر، ورتّب الخطوات بـ then، واستخدم make sure و don't forget to للتأكيد."
    },
    speaking: {
      q: 'ردّد الجملة مع إسقاط حرف p في cupboard:',
      target: "Yes, use the eco-friendly ones in the cupboard under the sink. Don't forget to dust the ceiling fans and clean under the furniture.",
      why: "cupboard /ˈkʌbərd/ (كَبَرد) مع إسقاط حرف p، ولا تجمع furniture."
    }
  },
  /* ===================== الدفعة الثانية (الحلقات 12–22) ===================== */
  12: {
    desc: 'الحلقة 12: حجز تذاكر السفر والمقارنة بين العروض، مع المضارع التام و yet والأعداد الترتيبية والتوازن بين التوفير والراحة.',
    appliedCtx: 'تنسيق رحلة إلى دبي: مقارنة أسعار الفنادق والميزانية والتوفير.',
    appliedAr: [
      'أهلاً! هل تفقدت أسعار الفنادق لرحلتنا القادمة إلى دبي؟',
      'ليس بعد، لكنني سمعت أنها ترتفع في عطلات نهاية الأسبوع. هل لديك ميزانية معينة في بالك؟',
      'كنت آمل أن أُبقيها أقل من 1500 ريال لثلاث ليالٍ.',
      'حسناً، سأبحث عن بعض العروض وأرى ما يمكنني إيجاده.',
      'رائع! لنجرّب أن نوفّر قدر ما نستطيع دون تنازل كبير عن الموقع.',
      'اتفقنا! سأبدأ فوراً وسأخبرك بما أجده.'
    ],
    mcq: {
      q: 'اختر الجملة الصحيحة للرد عندما تنوي فحص الأمر لاحقاً:',
      opts: ["No, I didn't check it.", "Not yet, but I'll check it.", 'Yes, I checked it tomorrow.', "I don't check it yet."],
      a: 1,
      why: 'عندما تنوي فحص الأمر لاحقاً نرد بـ Not yet («ليس بعد»).'
    },
    fill: { q: 'أكمل بالعدد الترتيبي الصحيح للتاريخ (15):', en: 'We are flying out on the ____ of next month.', ans: '15th', why: 'التواريخ تُقرأ بالعدد الترتيبي: on the 15th of next month.' },
    correct: { en: "Let's save as much we can.", ans: "Let's save as much as we can.", why: 'صيغة المقارنة للقدر الأقصى تحتاج as الثانية: as much as we can.' },
    writing: {
      q: 'اكتب 5–6 جمل لتنظيم رحلة مع صديق: استخدم Have you checked… yet? و Not yet و on the 15th of next month و budget in mind و as much as we can.',
      sample: "Have you checked the prices for our upcoming trip yet? Not yet, but I'll check the offers today. We are planning to fly out on the 15th of next month. Do you have a budget in mind? I was hoping to keep it under 2,000 riyals round trip per person. Let's save as much as we can without compromising too much on comfort.",
      why: 'استخدم المضارع التام مع yet للسؤال، والعدد الترتيبي للتاريخ، و as much as we can للقدر الأقصى.'
    },
    speaking: {
      q: 'ردّد الجملة مع التركيز على النطق المتصل في check it out و as much as we can:',
      target: "I'll check it out. Let's try to save as much as we can without compromising too much on comfort.",
      why: 'ادمج check it out لتبدو (تشيك إت آوت)، واربط as much as we can بسرعة طبيعية.'
    }
  },
  13: {
    desc: 'الحلقة 13: التعامل مع مضيف الطيران وطلب المستلزمات، مع أدوات النكرة a/an و having trouble + V-ing والأسلوب الخدمي المهذب.',
    appliedCtx: 'داخل الطائرة: طلب الماء والوجبة الخفيفة والمساعدة في شاشة المقعد.',
    appliedAr: [
      'أهلاً! هل يمكنني إحضار أي شيء لك؟',
      'نعم، هل يمكنني الحصول على بعض الماء ووجبة خفيفة، من فضلك؟',
      'بالطبع، سأحضر لك ذلك فوراً. هل هناك أي شيء آخر يمكنني مساعدتك به؟',
      'في الواقع، أواجه بعض الصعوبة مع الشاشة. هل يمكنك المساعدة؟',
      'بكل تأكيد! دعني أساعدك في ذلك. سأعود خلال لحظة بالماء.',
      'شكراً جزيلاً.',
      'على الرحب والسعة، سيدتي.'
    ],
    mcq: {
      q: 'اختر الجملة الصحيحة:',
      opts: ['Could I have a extra pillow?', 'Could I have an extra pillow?', 'Could I have extra a pillow?', 'Could I have an pillows?'],
      a: 1,
      why: 'extra تبدأ بصوت علة فنستخدم an: an extra pillow.'
    },
    fill: { q: 'أكمل بالكلمة الصحيحة (having trouble + V-ing):', en: "I'm having some trouble ____ my seat. (adjust)", ans: 'adjusting', why: 'بعد have trouble يأتي الفعل مضافاً إليه -ing: adjusting.' },
    correct: { en: "I'm having trouble to adjust my seat.", ans: "I'm having some trouble adjusting my seat.", why: 'بعد have trouble يأتي الفعل مضافاً إليه -ing: adjusting.' },
    writing: {
      q: "اكتب 5–6 جمل لطلباتك على الطائرة: استخدم Could I have…? و Can I also request…? و I'm having some trouble + V-ing.",
      sample: "Could I have an extra pillow and a blanket, please? Can I also request a glass of orange juice? Certainly, I'll bring you some right away. I'm having some trouble adjusting my seat. Could you assist me with that? Thank you very much for your help.",
      why: 'استخدم an قبل الكلمات التي تبدأ بصوت علة، و having trouble + V-ing للتعبير عن الصعوبة.'
    },
    speaking: {
      q: 'ردّد الجملة مع التركيز على an extra و having trouble adjusting:',
      target: "Could I have an extra pillow and a blanket, please? I'm having some trouble adjusting my seat.",
      why: 'انطق an extra متصلة (أن إكسترا)، وادمج adjusting في نهاية الجملة بسلاسة.'
    }
  },
  14: {
    desc: 'الحلقة 14: حجز غرفة فندقية وتأكيد الحجز، مع المستقبل المستمر will be + V-ing وحروف الجر الزمنية in/on/at.',
    appliedCtx: 'حجز جناح عائلي في الفندق وتأكيد الإفطار وتاريخ الوصول.',
    appliedAr: [
      'أهلاً، أود حجز جناح، من فضلك.',
      'بالطبع. متى ستسجل الدخول، ولكم ليلة؟',
      'سأصل في 5 أكتوبر وسأقيم لأربع ليالٍ.',
      'ممتاز! لدينا أجنحة متاحة لتلك التواريخ. هل يمكنني الحصول على اسمك، من فضلك؟',
      'خالد الحربي.',
      'شكراً لك، سيد الحربي. تم تأكيد حجزك. هل يمكنني مساعدتك في أي شيء آخر؟',
      'هل يمكنك تأكيد ما إذا كان الإفطار مشمولاً؟',
      'نعم، الإفطار مشمول لجميع الضيوف. نتطلع إلى استقبالك!'
    ],
    mcq: {
      q: 'اختر الجملة الصحيحة لحجز فندق:',
      opts: ["I'll arrive in September 20th.", "I'll be arriving on September 20th.", "I'll arriving on September 20th.", "I'll be arrive in September 20th."],
      a: 1,
      why: 'المستقبل المستمر: will be + V-ing، ومع التاريخ اليومي نستخدم on: on September 20th.'
    },
    fill: { q: 'أكمل بحرف الجر الصحيح مع الشهر:', en: 'We will stay at the hotel ____ September.', ans: 'in', why: 'مع الشهور نستخدم in: in September.' },
    correct: { en: 'We look forward to welcome you.', ans: 'We look forward to welcoming you.', why: 'بعد look forward to يأتي الفعل مضافاً إليه -ing: welcoming.' },
    writing: {
      q: "اكتب حواراً قصيراً من 6 أسطر لحجز غرفة فندقية: استخدم I'd like to book… و When will you be checking in…؟ و I'll be arriving on… و Your reservation is confirmed.",
      sample: "Hello, I'd like to book a double room, please. When will you be checking in, and for how many nights? I'll be arriving on the 20th of September and staying for two nights. Can I have your name, please? Your reservation for a double room is confirmed. We look forward to welcoming you on the 20th.",
      why: 'استخدم المستقبل المستمر will be + V-ing، و on مع التواريخ، و in مع الشهور، و for مع المدة.'
    },
    speaking: {
      q: 'ردّد الجملة مع التركيز على نطق reservation و confirmed:',
      target: "When will you be checking in? I'll be arriving on the 20th of September. Your reservation is confirmed.",
      why: 'انطق reservation (رِزَرْفَيْشِن) بتشديد المقطع الثالث، و confirmed بتشديد المقطع الثاني.'
    }
  },
  15: {
    desc: 'الحلقة 15: استئجار سيارة وتحديد المدة والمسافة والتأمين، مع How long… for? و How many + جمع و provide someone with.',
    appliedCtx: 'استئجار سيارة عائلية لعطلة نهاية الأسبوع: المدة والمسافة والتأمين.',
    appliedAr: [
      'أهلاً! هل يمكنني استئجار سيارة عائلية منك لعطلة نهاية الأسبوع؟',
      'بالطبع. كم المدة التي تحتاجها فيها؟',
      'أحتاجها لثلاثة أيام. هل لديك سيارة رياضية متعددة الاستخدامات متاحة؟',
      'نعم، لدينا. كم كيلومتراً تخطط للقيادة؟',
      'أعتقد حوالي 300 كيلومتر.',
      'رائع! سأزودك بالسيارة، وخزان وقود ممتلئ، وتأمين شامل.',
      'شكراً جزيلاً. سأكون ممتناً للغاية للمساعدة.',
      'لا داعي للشكر. أتمنى لك رحلة آمنة وممتعة!'
    ],
    mcq: {
      q: 'اختر السؤال الصحيح عن عدد الكيلومترات:',
      opts: ['How much kilometers do you plan to drive?', 'How many kilometers do you plan to drive?', 'How many kilometer do you plan to drive?', 'How long kilometers do you plan to drive?'],
      a: 1,
      why: 'kilometers اسم جمع معدود، لذلك نستخدم How many + جمع.'
    },
    fill: { q: 'أكمل بحرف الجر الصحيح بعد provide:', en: "I'll provide you ____ a car for the weekend.", ans: 'with', why: 'التركيب: provide + شخص + with + شيء.' },
    correct: { en: "I'll provide you a car with full gas.", ans: "I'll provide you with a car with a full tank of gas.", why: 'نقول provide someone with something، و a full tank of gas.' },
    writing: {
      q: 'اكتب حواراً قصيراً من 6 أسطر لاستئجار سيارة: استخدم How long do you need it for? و How many kilometers…? و provide you with و extremely grateful.',
      sample: "Hello! Can I rent a car from you for the weekend? Of course. How long do you need it for? I need it for three days. How many kilometers do you plan to drive? I think about 300 kilometers. I'll provide you with a car, a full tank of gas, and comprehensive insurance. I'd be extremely grateful for the help.",
      why: 'استخدم How long… for? للمدة، و How many + جمع للعدد، و provide someone with something.'
    },
    speaking: {
      q: 'ردّد الجملة مع التركيز على available و extremely grateful:',
      target: "Do you have a car available? I'd be extremely grateful for the help.",
      why: 'انطق available بلام إنجليزية واضحة، و extremely براء إنجليزية ناعمة.'
    }
  },
  16: {
    desc: 'الحلقة 16: حجز باقة سياحية وتفضيلات الطيران والفندق والجولات، مع المضارع المستمر للخطط و would be best و if possible.',
    appliedCtx: 'حجز رحلة سياحية إلى إسطنبول: الطيران والفندق والجولات.',
    appliedAr: [
      'مساء الخير! كيف يمكنني مساعدتك اليوم؟',
      'أهلاً! أنا أخطط لإجازة وأحتاج مساعدة في حجز رحلة إلى إسطنبول من 12 يوليو إلى 19 يوليو.',
      'رائع! هل تفضل الرحلات المباشرة أم أن الترانزيت مناسب؟',
      'الرحلات المباشرة ستكون الأفضل، وأود فندقاً من فئة أربع نجوم قريباً من وسط المدينة.',
      'فهمت! هل تحتاج إلى أي جولات أو أنشطة مشمولة؟',
      'نعم، جولة سياحية في المدينة مع مرشد إن أمكن.',
      'لا مشكلة. سأرتب كل شيء وأرسل لك التأكيد قريباً!'
    ],
    mcq: {
      q: 'اختر الجملة الصحيحة عن فندق أربع نجوم:',
      opts: ["I'd like a four-stars hotel.", "I'd like a four-star hotel.", "I'd like an four-star hotel.", "I'd like a four star hotel."],
      a: 1,
      why: 'الصفة المركبة four-star لا تُجمع وتأتي قبل الاسم: a four-star hotel.'
    },
    fill: { q: 'أكمل بالكلمة الصحيحة (need help + V-ing):', en: 'I need help ____ a trip to Spain. (book)', ans: 'booking', why: 'بعد need help يأتي الفعل مضافاً إليه -ing مباشرة: booking.' },
    correct: { en: 'I need help to book a trip.', ans: 'I need help booking a trip.', why: 'بعد need help نستخدم الفعل + -ing دون to.' },
    writing: {
      q: "اكتب 5–6 جمل لحجز باقة سياحية: استخدم I'm planning… و I'd like… if possible و a four-star hotel و a guided city tour و day trip.",
      sample: "I'm planning a vacation and I need help booking a trip to Spain. I'd like to travel from August 1st to August 10th. Direct flights would be best, and I'd like a morning flight if possible. What about accommodation? I'd like a four-star hotel close to the city center with a sea view. Yes, a guided city tour and a day trip to a nearby island, please.",
      why: 'استخدم المضارع المستمر للخطط الجارية، و would be best / if possible للتفضيل المهذب.'
    },
    speaking: {
      q: 'ردّد الجملة مع الانتباه إلى نطق island:',
      target: "I'd like a four-star hotel close to the city center with a sea view, and a day trip to a nearby island.",
      why: 'انطق island (آيلاند) بحذف حرف s، و four-star بتشديد four دون جمع star.'
    }
  },
  17: {
    desc: 'الحلقة 17: وصف مكان زارته والتفريق بين المضارع التام للتجارب والماضي البسيط للوقت المحدد، مع مفردات السفر والمعالم.',
    appliedCtx: 'وصف رحلة إلى طوكيو: الأماكن التي زرتها وتجربة المترو والطعام.',
    appliedAr: [
      'هل سبق لك أن زرت طوكيو؟',
      'نعم، ذهبت في الربيع الماضي. إنها مدينة مذهلة!',
      'ما الأماكن التي زرتها؟',
      'زرت معبد سينسو-جي، وتقاطع شيبويا، وبرج طوكيو.',
      'طالما أردت رؤية طوكيو. هل جربت المترو؟',
      'نعم! فعّال جداً، لكنه مزدحم للغاية في ساعة الذروة. وقد أحببت الرامن!',
      'يبدو رائعاً! آمل أن أزورها يوماً ما.'
    ],
    mcq: {
      q: 'اختر السؤال الصحيح عن تجربة حياتية:',
      opts: ['Did you ever went to London?', 'Have you ever been to London?', 'Have you ever gone to London last summer?', 'Do you ever been to London?'],
      a: 1,
      why: 'للسؤال عن تجربة طوال الحياة نستخدم المضارع التام: Have you ever been to…؟'
    },
    fill: { q: 'أكمل بالماضي البسيط المناسب للوقت المحدد:', en: 'I ____ to London last summer. (go)', ans: 'went', why: 'مع الوقت الماضي المحدد (last summer) نستخدم الماضي البسيط: went.' },
    correct: { en: "I've gone to London last summer.", ans: 'I went to London last summer.', why: 'لا يُجمع المضارع التام مع وقت ماضٍ محدد مثل last summer.' },
    writing: {
      q: 'اكتب 5–6 جمل تصف مكاناً زرته: استخدم Have you ever been to…? و I went there last… و I visited… و I hope to visit… someday.',
      sample: "Have you ever been to London? Yes, I have. I went there last summer and visited the British Museum and the famous bridge. The city is fascinating, and the Tube is very efficient. It was a little crowded in July, but the fish and chips were delicious. I hope to visit London again someday.",
      why: 'استخدم المضارع التام للسؤال عن التجربة، والماضي البسيط مع الوقت المحدد (last summer).'
    },
    speaking: {
      q: 'ردّد الجملة مع التركيز على النطق المتصل في Have you ever:',
      target: 'Have you ever been to London? I went there last summer and visited the museum, the palace, and the bridge.',
      why: 'ادمج Have you ever لتبدو (هاف يو إيفر) بسرعة طبيعية، وانطق museum بتشديد المقطع الثاني.'
    }
  },
  18: {
    desc: "الحلقة 18: حجز موعد مع الطبيب وتأكيده، مع Is this for…? و Which day works best for you? و You're all set.",
    appliedCtx: 'حجز موعد فحص دوري في عيادة العيون وتأكيد اليوم والساعة.',
    appliedAr: [
      'أهلاً، أود حجز موعد مع طبيب العيون، من فضلك.',
      'بالطبع. هل هذا لفحص دوري، أم لديك شكوى محددة؟',
      'إنه لفحص دوري.',
      'فهمت. لدينا مواعيد شاغرة يومي الاثنين والخميس. أي يوم يناسبك أكثر؟',
      'الخميس سيكون مثالياً.',
      'ما رأيك في الساعة 4:00 مساءً؟',
      'من فضلك احجز لي ذلك الموعد.',
      'تم تأكيد حجزك ليوم الخميس الساعة 4:00 مساءً. سنرسل لك رسالة نصية للتذكير في اليوم السابق.'
    ],
    mcq: {
      q: 'اختر الجملة الصحيحة لحجز موعد طبي:',
      opts: ['Which day is good to you?', 'Which day works best for you?', 'In Wednesday at 9:30.', 'That would be help.'],
      a: 1,
      why: 'الصياغة الصحيحة: Which day works best for you?'
    },
    fill: { q: 'أكمل بحرف الجر الصحيح مع اليوم:', en: 'The clinic is open ____ Wednesday at 9:30 AM.', ans: 'on', why: 'مع الأيام نستخدم on: on Wednesday.' },
    correct: { en: 'That would be help.', ans: 'That would be helpful.', why: 'بعد be نستخدم الصفة helpful وليس الاسم help.' },
    writing: {
      q: "اكتب حواراً قصيراً من 6 أسطر لحجز موعد مع الطبيب: استخدم I'd like to book an appointment… و Is this for…? و Which day works best for you? و You're all set for…",
      sample: "Hello, I'd like to book an appointment with the doctor, please. Of course. Is this for a routine check-up, or do you have a specific concern? It's for a routine check-up. We have openings on Monday and Thursday. Which day works best for you? Thursday would be perfect. You're all set for Thursday at 4:00 PM, and we'll send you a text reminder the day before.",
      why: 'استخدم appointment للمواعيد الطبية، و works best for you للسؤال عن اليوم المناسب.'
    },
    speaking: {
      q: 'ردّد الجملة مع التركيز على النغمة في works best:',
      target: "Which day works best for you? You're all set for Thursday at 4:00 PM. We'll send you a text reminder the day before.",
      why: 'ارفع نبرتك في نهاية السؤال، وادمج all set لتبدو (أول سِت).'
    }
  },
  19: {
    desc: 'الحلقة 19: زيارة طبيب الأسنان ووصف الأعراض، مع المضارع التام المستمر have been + V-ing والمضارع البسيط و might للتحوّط.',
    appliedCtx: 'زيارة طبيب أسنان لألم في الضرس السفلي ووصف الأعراض والأشعة.',
    appliedAr: [
      'صباح الخير يا دكتور. أعاني من ألم في أسناني مؤخراً.',
      'هل يمكنك تحديد أي سن يؤلمك؟',
      'إنه الضرس في الجهة السفلية اليسرى.',
      'متى بدأ الألم؟',
      'بدأ منذ ثلاثة أيام، ويزداد سوءاً عندما أشرب الماء البارد.',
      'حسناً، سأحتاج إلى أخذ صورة أشعة سينية لإلقاء نظرة أفضل.',
      'هل ستكون مؤلمة؟',
      'لا، صورة الأشعة نفسها غير مؤلمة. سنناقش العلاج بمجرد أن نرى النتائج.'
    ],
    mcq: {
      q: 'اختر الجملة الصحيحة للتعبير عن ألم مستمر:',
      opts: ["I'm having pain since a week.", "I've been experiencing some toothache recently.", 'I have pain since a week.', "I'm having pain for a week ago."],
      a: 1,
      why: "للعرض المستمر حتى الآن نستخدم المضارع التام المستمر: I've been experiencing…"
    },
    fill: { q: 'أكمل بصيغة المضارع البسيط الصحيحة:', en: 'It ____ worse when I drink cold water. (get)', ans: 'gets', why: 'مع الفاعل it نضيف -s للفعل في المضارع البسيط: gets.' },
    correct: { en: 'It get worse when I eat.', ans: 'It gets worse when I eat.', why: 'مع it نضيف -s للفعل: gets.' },
    writing: {
      q: "اكتب حواراً قصيراً من 6 أسطر عند طبيب الأسنان: استخدم I've been experiencing… و point out و an X-ray و It gets worse when…",
      sample: "Good morning, Doctor. I've been experiencing some toothache recently. Can you point out which tooth is hurting? It's the molar on the upper right side. When did the pain start? It started about a week ago, and it gets worse when I eat. Okay, I'll take an X-ray to get a better look. The X-ray is painless, and we'll discuss the treatment after the results.",
      why: 'استخدم المضارع التام المستمر للأعراض الجارية، و an قبل X-ray، و -s مع it في المضارع البسيط.'
    },
    speaking: {
      q: 'ردّد الجملة مع التركيز على نطق X-ray كاملة:',
      target: "I've been experiencing some toothache recently. I'll take an X-ray to get a better look.",
      why: 'انطق X-ray (إكس-راي) مع an قبلها، وادمج been experiencing بسلاسة.'
    }
  },
  20: {
    desc: "الحلقة 20: شراء دواء من الصيدلية وقراءة الإرشادات، مع I'll go with و Be sure not to + مصدر و If your symptoms persist.",
    appliedCtx: 'طلب دواء للصداع من الصيدلية واختيار المسكن وطريقة الاستخدام.',
    appliedAr: [
      'مساء الخير. أعاني من صداع مؤخراً، وكنت أتساءل إن كان بإمكانك أن توصي بشيء له.',
      'يؤسفني سماع ذلك. يمكنني أن أنصحك بمسكن ألم بدون وصفة طبية. لدينا خيارات مثل الإيبوبروفين أو الباراسيتامول.',
      'سأختار الباراسيتامول. كيف أتناوله؟',
      'يمكنك تناول قرص أو قرصين كل 6 ساعات عند الحاجة للتخفيف. احرص على ألا تتجاوز 8 أقراص في 24 ساعة.',
      'شكراً لمساعدتك. سأجرّبه وأرى إن كان مفيداً.',
      'على الرحب والسعة. إن كان لديك أي أسئلة أو مخاوف أخرى، فلا تتردد في السؤال.'
    ],
    mcq: {
      q: 'اختر الجملة الصحيحة للتحذير من تجاوز الجرعة:',
      opts: ["Be sure to don't exceed 8 tablets.", 'Be sure not to exceed 8 tablets.', "Be sure don't to exceed 8 tablets.", 'Be sure not exceed 8 tablets.'],
      a: 1,
      why: 'النفي الصحيح قبل to: Be sure not to exceed…'
    },
    fill: { q: 'أكمل بالكلمة الصحيحة (عند الحاجة):', en: 'Take one tablet every 6 hours ____ needed.', ans: 'as', why: 'التعبير الشائع: as needed (عند الحاجة).' },
    correct: { en: "Don't hesitate asking.", ans: "Don't hesitate to ask.", why: 'بعد hesitate يأتي to + مصدر: don\'t hesitate to ask.' },
    writing: {
      q: "اكتب حواراً قصيراً من 6 أسطر في الصيدلية: استخدم I've been experiencing… و I'm sorry to hear that و I'll go with… و Be sure not to… و If your symptoms persist…",
      sample: "Good afternoon. I've been experiencing a stomach pain and a burning sensation. I'm sorry to hear that. I can recommend an over-the-counter antacid. I'll go with that. How should I take it? Take one tablet as needed, and be sure not to exceed the recommended dose. If your symptoms persist, consult your doctor.",
      why: "استخدم I'll go with للاختيار، و Be sure not to + مصدر للتحذير، و if your symptoms persist للشرط."
    },
    speaking: {
      q: 'ردّد الجملة مع التركيز على النطق الخفيف لـ symptoms:',
      target: "If your symptoms persist, be sure not to exceed the recommended dose. Don't hesitate to ask if you have any concerns.",
      why: 'انطق symptoms (سِمْتِمْز) بحرف p خفيف جداً، و persist بتشديد المقطع الثاني.'
    }
  },
  21: {
    desc: "الحلقة 21: الاستعداد للجامعة والتخصص والسكن الجامعي، مع المضارع التام و got into و major in و looking forward to + V-ing.",
    appliedCtx: 'بداية فصل دراسي جديد: القبول في الجامعة والتخصص ومجموعة الدراسة.',
    appliedAr: [
      'أهلاً! كيف كانت الإجازة؟',
      'كانت رائعة، أنا فقط أستعد للجامعة. لقد قُبلت في جامعة الملك سعود!',
      'مبهر! ما تخصصك؟',
      'اخترت علوم الحاسب. وأنت؟',
      'وأنا كذلك! اختيار موفق. هل تعتقد أننا يجب أن نشكّل مجموعة دراسة؟',
      'بالتأكيد! سيكون مفيداً لكلا منا.',
      'رائع! لنخطط له بمجرد أن نستقر. أتطلع إلى ذلك!'
    ],
    mcq: {
      q: 'اختر الجملة الصحيحة عن الجامعة:',
      opts: ['I getted into university.', 'I got into university.', 'I got in university.', 'I get into university yesterday.'],
      a: 1,
      why: 'ماضي get الشاذ هو got: I got into university.'
    },
    fill: { q: 'أكمل بحرف الجر الصحيح مع الحرم الجامعي:', en: 'I live ____ campus this year.', ans: 'on', why: 'نقول on campus (داخل الحرم الجامعي).' },
    correct: { en: "It's benefit for both of us.", ans: "It's beneficial for both of us.", why: 'بعد be نستخدم الصفة beneficial وليس الاسم benefit.' },
    writing: {
      q: "اكتب 5–6 جمل عن استعدادك للجامعة: استخدم I got into… و I'm majoring in… و on campus و I'm looking forward to… و It'll be beneficial…",
      sample: "How's the summer been? It's been great; I got into King Saud University and I'm getting ready for a new chapter. I'm majoring in electrical engineering, which is a solid choice. I plan to live on campus in the dorms because it's convenient. I hope to form a study group, and I'm looking forward to settling in. It'll be beneficial for all of us.",
      why: 'استخدم got into للقبول، و majoring in للتخصص، و on campus للحرم الجامعي، و beneficial للصفة.'
    },
    speaking: {
      q: 'ردّد الجملة مع التركيز على النطق المتصل في got into:',
      target: "I got into King Saud University, and I'm majoring in electrical engineering. I'm looking forward to settling in on campus.",
      why: 'ادمج got into (جوت إنتو) بسرعة طبيعية، وانطق majoring بتشديد المقطع الأول (MAY-jer-ing).'
    }
  },
  22: {
    desc: 'الحلقة 22: الحديث عن الاختبارات وإدارة التوتر، مع try not to + مصدر و stay calm / positive و think it through.',
    appliedCtx: 'دعم صديق قبل مقابلة عمل: التعامل مع التوتر والثقة بالقدرات.',
    appliedAr: [
      'كيف تشعر حيال مقابلة العمل غداً؟',
      'بصراحة، أنا متوتر جداً. أستعد منذ أيام، لكنني ما زلت لا أشعر بالثقة.',
      'أتفهم ما تشعر به. من الطبيعي أن تتوتر، لكن حاول ألا تدع القلق يسيطر عليك.',
      'معك حق. سأحاول أن أبقى إيجابياً وأثق في قدراتي.',
      'رائع! إذا توقفت عند سؤال، لا بأس أن تأخذ لحظة وتفكر فيه بعمق. ابقَ هادئاً ومركزاً!',
      'شكراً على التشجيع. سأتذكر ذلك غداً.'
    ],
    mcq: {
      q: 'اختر النصيحة الصحيحة:',
      opts: ["Try to don't worry.", 'Try not to worry.', 'Stay positivity.', "Try don't worry."],
      a: 1,
      why: 'الصيغة الصحيحة: Try not to worry (حاول ألا تقلق).'
    },
    fill: { q: 'أكمل بالكلمة الصحيحة بعد stay:', en: 'Stay ____ and focused during the exam. (positive)', ans: 'positive', why: 'بعد stay نستخدم الصفة positive وليس الاسم positivity.' },
    correct: { en: "Try to don't worry.", ans: 'Try not to worry.', why: 'النفي مع try يكون: try not to + مصدر.' },
    writing: {
      q: "اكتب 5–6 جمل لمساعدة صديق قلق قبل الاختبار: استخدم How are you feeling about…? و I've been studying for… و try not to let it get the best of you و stay positive و think it through.",
      sample: "How are you feeling about your exam tomorrow? Honestly, I'm a little nervous, but I've been studying for weeks. Try not to let it get the best of you; you've put in the work and you're well prepared. If you get stuck on a question, think it through and stay calm. Stay positive and trust in your abilities. It's okay to take a moment, and you'll do great.",
      why: 'استخدم try not to + مصدر للنصيحة، و stay calm / stay positive مع الصفات، و think it through للتفكير العميق.'
    },
    speaking: {
      q: 'ردّد الجملة مع التركيز على h الصامتة في honestly و l الصامتة في calm:',
      target: "Honestly, I'm a little nervous, but try not to let it get the best of you. Stay calm, stay positive, and think it through.",
      why: 'انطق honestly (أونستلي) بحذف h، و calm (كام) بحذف l.'
    }
  }
};

/* تصحيحات صياغة الأخطاء الشائعة (مفتاح: "<رقم الحلقة>:<ترتيب الخطأ>") */
const MISTAKE_FIX = {
  '1:3': {
    wrong: 'And where are you from? And what are your hobbies? (repeating the full question every time).',
    right: 'And you? / What about you?',
    why: 'الاكتفاء بـ And you? أو What about you? يجعل الحوار طبيعياً بدلاً من تكرار السؤال الطويل كل مرة.'
  },
  '1:4': {
    wrong: 'old always means «not new / not young» even in How old are you?.',
    right: 'How old are you? = asking about age.',
    why: 'كلمة old وحدها تعني قديم أو كبير في السن، أما في تركيب How old are you? فتعني العمر.'
  },
  '2:2': {
    wrong: 'How is your family doing? = asking about their jobs.',
    right: 'How is your family doing? = asking about their news and well-being.',
    why: 'How is your family doing? سؤال عن الحال والأخبار وليس عن وظائف العائلة.'
  },
  '2:3': {
    wrong: 'probably = /ˈprɒbi/ (dropping a syllable).',
    right: 'probably = /ˈprɑːbəbli/ (بروببلي) with all syllables.',
    why: 'تُنطق probably بوضوح بمقاطعها (بروببلي) دون إسقاط مقطع.'
  },
  '2:4': {
    wrong: 'I have a brother one.',
    right: 'I have a brother.',
    why: 'لا نحتاج one بعد a brother؛ يكفي I have a brother.'
  },
  '3:1': {
    wrong: 'hit /hɪt/ = hate /heɪt/ in hitting the gym.',
    right: 'hit the gym = go to the gym regularly (hitting the gym).',
    why: 'الخلط بين نطق hit (يضرب) و hate (يكره)؛ hit the gym تعني الذهاب للنادي بانتظام.'
  },
  '3:2': {
    wrong: 'regularly pronounced fast as «reg-ly» (swallowing letters).',
    right: 'reg-u-lar-ly /ˈreɡjələrli/ (ببطء ووضوح).',
    why: 'التسرع ومحاولة بلع حروف regularly يشوه نطقها؛ انطقها بمقاطعها (reg-u-lar-ly).'
  },
  '3:4': {
    wrong: 'diet pronounced «دايَت» with a heavy Arabic d.',
    right: 'diet /ˈdaɪət/ (داي-إت) light and natural.',
    why: 'نطق diet بفتح الدال كالعربية (دايَت بغلظة) خطأ؛ الصواب نطقها خفيفة وطبيعية (داي-إت).'
  },
  '4:2': {
    wrong: 'I finished the report writing two.',
    right: 'I finished the report too.',
    why: 'الخلط بين writing (الكتابة) و too (أيضاً) في نهاية الجملة.'
  },
  '5:1': {
    wrong: 'Wed-nes-day /ˈwednezdeɪ/ (pronouncing the d).',
    right: 'Wednesday /ˈwenzdeɪ/ (وينزداي) with a silent d.',
    why: 'تُنطق Wednesday (وينزداي) بحذف حرف d.'
  },
  '5:2': {
    wrong: "I'll send you text later.",
    right: "I'll text you later. / I'll send you a text later.",
    why: "الفعل text يأخذ المفعول مباشرة: I'll text you later، أو I'll send you a text later."
  },
  '5:3': {
    wrong: 'catch up = «أمسك للأعلى» (literal translation).',
    right: 'catch up = exchange news and get updated.',
    why: 'الترجمة الحرفية لـ catch up خاطئة؛ معناها في سياق اللقاءات تبادل الأخبار ومعرفة المستجدات.'
  },
  '6:1': {
    wrong: "I'll take it with cream. (less common than have when ordering food and drink).",
    right: "I'll have it with cream and sugar, please.",
    why: "I'll take it تُقال أحياناً لكنها أقل شيوعاً من have عند طلب الطعام والشراب؛ الأفضل I'll have it with cream and sugar, please."
  },
  '6:3': {
    wrong: 'Do you have a decaf coffee?',
    right: 'Do you have any decaf coffee options?',
    why: 'Do you have a decaf coffee? ممكنة، لكن options/some أكثر دقة عند السؤال عن المتوفر في القائمة.'
  },
  '7:3': {
    wrong: 'Can I test it? (when trying on clothes).',
    right: 'Can I try it on?',
    why: 'عند قياس الملابس نستخدم try on وليس test؛ والضمير it يأتي بين try و on.'
  },
  '7:4': {
    wrong: 'Here you go said to a customer in stores.',
    right: 'Here you are (more polite in stores).',
    why: 'Here you go تُقال بطريقة غير رسمية جداً مقارنة بـ Here you are؛ كلاهما صحيح لكن Here you are أكثر لباقة في المتاجر.'
  },
  '8:3': {
    wrong: 'usual pronounced with a clear «س» sound: /ˈjuːsuəl/.',
    right: 'usual /ˈjuːʒuəl/ (يوجوال) with the /ʒ/ sound.',
    why: 'حرف s في usual يُنطق قريباً من الجيم المعطشة (يوجوال) وليس «س».'
  },
  '8:4': {
    wrong: "I'll be here. (when talking about another place you will go to later).",
    right: "I'll be there.",
    why: "عند الحديث عن مكان آخر ستذهب إليه لاحقاً نقول I'll be there وليس here."
  },
  '9:1': {
    wrong: 'I want to take $200 from bank.',
    right: "I'd like to make a $200 withdrawal from my checking account, please.",
    why: "في البنك نستخدم الأسلوب الرسمي I'd like to make a withdrawal بدلاً من I want to take."
  },
  '9:2': {
    wrong: 'regarding / regard / regards confused in the sentence.',
    right: 'regarding = about / concerning (before the topic).',
    why: 'الخلط بين regard و regarding و regards؛ regarding تأتي قبل الموضوع بمعنى «بخصوص».'
  },
  '10:0': {
    wrong: 'What does Jeddah like?',
    right: "What's Jeddah like? / What's it like?",
    why: "للسؤال عن وصف المدينة نستخدم What's … like? وليس What does … like?."
  },
  '10:2': {
    wrong: 'I never went there (when no time is mentioned; meaning «throughout my life until now»).',
    right: "I've never been there.",
    why: "عندما لا تحدد وقتاً وتقصد «طوال حياتي حتى الآن» فالأدق I've never been there."
  },
  '10:3': {
    wrong: 'gateway = get away (confusing pronunciation and meaning).',
    right: 'gateway = بوابة / get away = يهرب أو يأخذ إجازة بعيداً.',
    why: 'الخلط في النطق أو المعنى بين gateway (بوابة) و get away (يهرب/يأخذ إجازة بعيداً).'
  },
  '11:0': {
    wrong: 'cup-board pronounced with a clear p: /ˈkʌpbɔːrd/.',
    right: 'cupboard /ˈkʌbərd/ (كَبَرد) with a silent p.',
    why: 'تُنطق cupboard (كَبَرد) مع إسقاط حرف p.'
  },
  '11:1': {
    wrong: 'Calling the lady «mom» in professional situations.',
    right: "ma'am (مدام / سيدتي).",
    why: "في المواقف المهنية نستخدم ma'am (مدام/سيدتي) وليس mom."
  },
  '11:2': {
    wrong: 'Using clean for every household task.',
    right: 'Use the specific verb: dust, vacuum, mop, scrub, wipe down.',
    why: 'نوّع الفعل حسب الأداة والحركة (dust للغبار، vacuum للمكنسة الكهربائية، mop للممسحة، scrub للفرك، wipe down للأسطح).'
  },
  '11:3': {
    wrong: 'I bought new furnitures.',
    right: 'I bought new furniture.',
    why: 'furniture اسم غير معدود لا يُجمع أبداً.'
  },
  /* ===== الدفعة الثانية (الحلقات 12–22) ===== */
  '12:0': {
    wrong: "No, I didn't check it. (when you plan to check later)",
    right: 'Not yet.',
    why: 'عندما تنوي فحص الأمر لاحقاً نستخدم Not yet («ليس بعد») بدلاً من No, I didn\'t check it.'
  },
  '12:1': {
    wrong: 'On the 15 of next month.',
    right: 'On the 15th of next month.',
    why: 'التواريخ تُقرأ بالعدد الترتيبي فنضيف اللاحقة th: on the 15th of next month.'
  },
  '12:2': {
    wrong: "Let's save as much we can.",
    right: "Let's save as much as we can.",
    why: 'صيغة «بقدر ما نستطيع» تحتاج as الثانية: as much as we can.'
  },
  '12:3': {
    wrong: 'Without compromise too much.',
    right: 'Without compromising too much.',
    why: 'بعد حرف الجر without يأتي الفعل مضافاً إليه -ing: compromising.'
  },
  '13:0': {
    wrong: 'Could I have a extra pillow?',
    right: 'Could I have an extra pillow?',
    why: 'extra تبدأ بصوت علة لذلك نستخدم an: an extra pillow.'
  },
  '13:1': {
    wrong: "I'm having trouble to adjust my seat.",
    right: "I'm having some trouble adjusting my seat.",
    why: 'بعد have trouble يأتي الفعل مضافاً إليه -ing: adjusting.'
  },
  '13:2': {
    wrong: 'Can I have an orange juice? (in formal requests)',
    right: 'Can I request a glass of orange juice?',
    why: 'في الطلبات الرسمية على الطائرة تكون الصياغة الأكثر لباقة: Can I request a glass of orange juice?'
  },
  '13:3': {
    wrong: 'Pronouncing glass with an unclear g, or confusing seat with sit.',
    right: 'glass /ɡlæs/ (g واضحة) — seat /siːt/ مقعد — sit /sɪt/ يجلس.',
    why: 'انطق g في glass بوضوح، وفرّق بين seat (مقعد) و sit (يجلس).'
  },
  '14:0': {
    wrong: "I'll arrive in September 20th.",
    right: "I'll arrive on September 20th.",
    why: 'مع التاريخ اليومي المحدد نستخدم on وليس in: on September 20th.'
  },
  '14:1': {
    wrong: 'We look forward to welcome you.',
    right: 'We look forward to welcoming you.',
    why: 'بعد look forward to يأتي الفعل مضافاً إليه -ing: welcoming.'
  },
  '14:2': {
    wrong: 'Pronouncing suite like suit (بدلة) or with a heavy w.',
    right: 'suite /swiːt/ — تُنطق تماماً مثل sweet.',
    why: 'كلمة suite (جناح) تُنطق مثل sweet تماماً وليست مثل suit (بدلة).'
  },
  '14:3': {
    wrong: 'I want to book a room. (blunt in hotels)',
    right: "I'd like to book a room, please.",
    why: "I want تبدو مباشرة في الفنادق؛ الأفضل I'd like to book a room, please."
  },
  '15:0': {
    wrong: 'How much kilometers do you plan to drive?',
    right: 'How many kilometers do you plan to drive?',
    why: 'kilometers جمع معدود لذلك نستخدم How many وليس How much.'
  },
  '15:1': {
    wrong: "I'll provide you a car with full gas.",
    right: "I'll provide you with a car with a full tank of gas.",
    why: 'التركيب provide someone with something، ونقول a full tank of gas.'
  },
  '15:2': {
    wrong: 'I think about hundred kilometers.',
    right: 'I think about a hundred kilometers.',
    why: 'نضع a قبل hundred: a hundred kilometers.'
  },
  '15:3': {
    wrong: 'Trilling the l in available or using a heavy Arabic r in extremely.',
    right: 'available /əˈveɪləbəl/ (لام واضحة) — extremely /ɪkˈstriːmli/ (راء إنجليزية ناعمة).',
    why: 'انطق اللام في available إنجليزية واضحة، والراء في extremely ناعمة كالإنجليزية.'
  },
  '16:0': {
    wrong: 'A four-stars hotel.',
    right: 'A four-star hotel.',
    why: 'الصفة المركبة four-star لا تُجمع لأنها تأتي قبل الاسم.'
  },
  '16:1': {
    wrong: 'Pronouncing the s in island.',
    right: 'island /ˈaɪlənd/ (آيلاند) with a silent s.',
    why: 'حرف s في island صامت وتُنطق (آيلاند).'
  },
  '16:2': {
    wrong: 'I need help to book a trip. (less natural)',
    right: 'I need help booking a trip.',
    why: 'بعد need help نستخدم الفعل + -ing مباشرة دون to.'
  },
  '16:3': {
    wrong: "I'd like an accommodation.",
    right: "I'd like some accommodation. / I'd like accommodation.",
    why: 'accommodation اسم غير معدود فلا يأخذ an؛ نقول some accommodation أو accommodation مباشرة.'
  },
  '17:0': {
    wrong: 'I never went. (asking about a life experience without a specific time)',
    right: "Have you ever been to London? / No, I haven't.",
    why: 'للسؤال عن تجربة حياتية دون وقت محدد نستخدم المضارع التام: Have you ever been…؟'
  },
  '17:1': {
    wrong: 'I visited A and B and C.',
    right: 'I visited A, B, and C.',
    why: 'في القوائم الطويلة نضع فاصلة بين العناصر و and قبل الأخير فقط.'
  },
  '17:2': {
    wrong: 'I hope to visiting someday.',
    right: 'I hope to visit someday.',
    why: 'بعد to في hope to يأتي المصدر دون -ing: visit.'
  },
  '17:3': {
    wrong: "I've gone to London last summer.",
    right: 'I went to London last summer.',
    why: 'لا يُجمع المضارع التام مع وقت ماضٍ محدد مثل last summer؛ نستخدم الماضي البسيط.'
  },
  '18:0': {
    wrong: 'I want to take a date with the doctor.',
    right: "I'd like to book an appointment with the doctor.",
    why: 'date للمواعدة الشخصية، أما المواعيد الطبية والمهنية فنقول لها appointment ونستخدم book.'
  },
  '18:1': {
    wrong: 'Which day is good to you?',
    right: 'Which day works best for you?',
    why: 'الصياغة الطبيعية للسؤال عن اليوم المناسب: Which day works best for you?'
  },
  '18:2': {
    wrong: 'In Wednesday at 9:30.',
    right: 'On Wednesday at 9:30 AM.',
    why: 'مع أيام الأسبوع نستخدم on: on Wednesday، ونحدد الصباح/المساء بـ AM/PM.'
  },
  '18:3': {
    wrong: 'That would be help.',
    right: 'That would be helpful.',
    why: 'بعد be نستخدم الصفة helpful وليس الاسم help.'
  },
  '19:0': {
    wrong: "I'm having pain since a week.",
    right: "I've been experiencing some toothache recently. / It started about a week ago.",
    why: "للتعبير عن عرض مستمر حتى الآن نستخدم المضارع التام المستمر: I've been experiencing…، أو نحدد البداية بـ It started a week ago."
  },
  '19:1': {
    wrong: 'It get worse when I eat.',
    right: 'It gets worse when I eat.',
    why: 'مع الفاعل it نضيف -s للفعل في المضارع البسيط: gets.'
  },
  '19:2': {
    wrong: 'Confusing gums (اللثة) with teeth (الأسنان).',
    right: 'gums = اللثة / teeth = الأسنان.',
    why: 'الخلط بين gums (اللثة) و teeth (الأسنان)؛ لكل منهما معنى مختلف.'
  },
  '19:3': {
    wrong: 'A X-ray.',
    right: 'An X-ray.',
    why: 'نستخدم an قبل X-ray لأن نطق حرف X يبدأ بصوت علة (إكس).'
  },
  '20:0': {
    wrong: 'Translating I\'ll go with literally as «سأذهب مع».',
    right: "I'll go with it = سأختار هذا الخيار / المنتج.",
    why: "I'll go with تعني «سأختار» وليست «سأذهب مع» حرفياً."
  },
  '20:1': {
    wrong: 'Pronouncing the p in symptoms strongly.',
    right: 'symptoms /ˈsɪmtəmz/ (سِمْتِمْز) with a very light p.',
    why: 'حرف p في symptoms يُنطق خفيفاً جداً أو يكاد يذوب.'
  },
  '20:2': {
    wrong: "Be sure to don't exceed.",
    right: 'Be sure not to exceed.',
    why: 'النفي مع be sure يكون قبل to: be sure not to + مصدر.'
  },
  '20:3': {
    wrong: "Don't hesitate asking.",
    right: "Don't hesitate to ask.",
    why: "بعد hesitate يأتي to + مصدر: don't hesitate to ask."
  },
  '21:0': {
    wrong: 'I getted into university.',
    right: 'I got into university.',
    why: 'الفعل get شاذ وماضيه got وليس getted.'
  },
  '21:1': {
    wrong: 'In campus.',
    right: 'On campus.',
    why: 'نقول on campus (داخل الحرم الجامعي) وليس in campus.'
  },
  '21:2': {
    wrong: "I'm excited to this new chapter.",
    right: "I'm excited for this new chapter. / I'm excited about this new chapter.",
    why: 'نقول excited about/for something وليس excited to.'
  },
  '21:3': {
    wrong: "It's benefit for both of us.",
    right: "It's beneficial for both of us.",
    why: 'بعد be نستخدم الصفة beneficial وليس الاسم benefit.'
  },
  '22:0': {
    wrong: 'Pronouncing the h in honestly and the l in calm.',
    right: 'honestly /ˈɑːnəstli/ (أونستلي) — h صامتة؛ calm /kɑːm/ (كام) — l صامتة.',
    why: 'حرف h في honestly وحرف l في calm كلاهما صامت.'
  },
  '22:1': {
    wrong: "Try to don't worry.",
    right: 'Try not to worry.',
    why: 'النفي مع try يكون: try not to + مصدر.'
  },
  '22:2': {
    wrong: 'Stay positivity.',
    right: 'Stay positive.',
    why: 'بعد stay نستخدم الصفة positive وليس الاسم positivity.'
  },
  '22:3': {
    wrong: 'Confusing abilities (قدرات) with skills (مهارات).',
    right: 'abilities = قدرات / skills = مهارات.',
    why: 'الخلط بين abilities (قدرات) و skills (مهارات).'
  }
};

module.exports = { PODCAST, DISTRIBUTION, META, MISTAKE_FIX };
