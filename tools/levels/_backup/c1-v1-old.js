'use strict';
/* المستوى C1 — المتقدم: الأسلوب الأكاديمي، الاصطلاحات والأفعال المركبة، الإنجليزية المهنية، والدقة البلاغية */
const { S, E, V, P, G, M, DLG, L, X } = require('../helpers');

module.exports = {
  code: 'C1', ar: 'مستوى الاحتراف', en: 'Advanced', color: '#dc2626', order: 6,
  desc: 'الاحتراف اللغوي: الأسلوب الأكاديمي والترابط النصي، الاصطلاحات والأفعال المركبة، الإنجليزية المهنية والتفاوض، والدقة البلاغية والتعبير عن الدلالات الدقيقة.',
  tracks: [
    /* ================= c1-t1: الأسلوب الأكاديمي والترابط ================= */
    {
      id: 'c1-t1', slug: 'academic-style', icon: 'book', color: '#dc2626',
      ar: 'الأسلوب الأكاديمي والترابط', en: 'Academic Style & Cohesion',
      desc: 'الاسمية (nominalization)، الترابط النصي، العبارات الأكاديمية، وصياغة الفرضية والاستنتاج.',
      lessons: [
        L('الترابط النصي والاسمية في الكتابة الأكاديمية', 'Cohesion & Nominalization', {
          objectives: [
            'استخدام أدوات الترابط النصي (however, consequently, furthermore, nevertheless, hence) لربط الأفكار بمنطق واضح.',
            'توظيف أساليب الإحالة (this, these findings, the former, the latter) لتجنّب التكرار وضمان انسجام الفقرة.',
            'تحويل الجمل الفعلية إلى عبارات اسمية (nominalization) لرفع مستوى الأسلوب الأكاديمي.',
            'صياغة نبرة غير شخصية (impersonal tone) تناسب التقارير والأبحاث.'
          ],
          sections: [
            S('كيف تتماسك الفقرة الأكاديمية؟', [
              'الترابط النصي (cohesion) هو ما يجعل الجمل المتجاورة تبدو كأنها فكرة واحدة لا مجموعة جمل منفصلة. ونحققه بأدوات الربط التي تحدد العلاقة المنطقية: however و nevertheless للاستدراك، و consequently و hence للنتيجة، و furthermore للإضافة، و whereas و in contrast للمقارنة. اختيار الأداة الخاطئة يفسد المعنى حتى لو كانت كل جملة صحيحة نحواً.',
              'الأداة الثانية هي الإحالة (referencing): بدل تكرار الاسم نقول this أو these findings أو the former (الأول) و the latter (الأخير). لكن الإحالة الغامضة عيب أسلوبي؛ فكلمة this وحدها لا تخبر القارئ أي فكرة تقصد، والأفضل this discrepancy أو these results. القاعدة: اجعل المرجع واضحاً في الجملة السابقة.',
              'أما الاسمية (nominalization) فتحوّل الفعل أو الصفة إلى اسم: لأن الاقتصاد نما بسرعة → النمو الاقتصادي السريع. فيصبح «Because the economy grew rapidly, demand increased» أكثر رسمية في صورة «Rapid economic growth led to an increase in demand». والاسمية تكثّف المعلومات وتُخفي الفاعل، فتخدم النبرة غير الشخصية (impersonal tone) المطلوبة في البحث، لكن الإفراط فيها يجعل النص جافاً وصعب القراءة.'
            ]),
            S('قصة قصيرة: الملخّص البحثي (The Research Abstract)', [
              'Rapid economic growth has led to a significant increase in urban demand. However, the findings reveal considerable regional variation. The former suggests that policy should focus on infrastructure, whereas the latter highlights the need for local investment. Consequently, this study proposes a more flexible approach. Nevertheless, several limitations warrant further investigation.',
              'أدى النمو الاقتصادي السريع إلى زيادة كبيرة في الطلب الحضري. غير أن النتائج تكشف تبايناً ملحوظاً بين المناطق. يشير الأول إلى ضرورة تركيز السياسات على البنية التحتية، في حين يبرز الثاني الحاجة إلى استثمار محلي. ونتيجة لذلك، تقترح هذه الدراسة مقاربة أكثر مرونة. ومع ذلك، فإن عدة قيود تستدعي مزيداً من البحث.',
              'لاحظ: استُخدمت however و whereas و consequently و nevertheless لبناء منطق الفقرة، وأحالت this study و the former/the latter إلى أفكار سابقة دون تكرار، وحوّل rapid economic growth الفعل grow إلى اسم growth.'
            ])
          ],
          examples: [
            E('The sample was small; nevertheless, the results were statistically significant.', 'كانت العينة صغيرة؛ ومع ذلك، كانت النتائج ذات دلالة إحصائية.', 'nevertheless استدراك رسمي'),
            E('Rapid economic growth led to an increase in demand.', 'أدى النمو الاقتصادي السريع إلى زيادة الطلب.', 'اسمية بدل Because the economy grew rapidly'),
            E('The former approach is cheaper, whereas the latter is more reliable.', 'المنهج الأول أرخص، في حين أن الأخير أكثر موثوقية.', 'the former / the latter'),
            E('These findings challenge the assumptions of earlier studies.', 'تتحدى هذه النتائج افتراضات دراسات سابقة.', 'إحالة واضحة إلى نتائج مذكورة'),
            E('The data were incomplete; consequently, the conclusions remain tentative.', 'كانت البيانات ناقصة؛ ونتيجة لذلك، تبقى الاستنتاجات مؤقتة.', 'consequently للنتيجة المباشرة')
          ],
          pron: [
            P('correlation', '/ˌkɔːrəˈleɪʃən/', 'كور-رِليه-شن', 'النبر على المقطع الثالث، والحركة الأخيرة مختلسة'),
            P('significant', '/sɪɡˈnɪfɪkənt/', 'سيغ-نِفِكِنت', 'النبر على المقطع الثاني، لا على الأول'),
            P('limitation', '/ˌlɪmɪˈteɪʃən/', 'لِمي-تيه-شن', 'لاحظ الانتقال من t إلى شين في النهاية'),
            P('approach', '/əˈproʊtʃ/', 'أپ-روتش', 'النبر على المقطع الثاني، و ch تُنطق /tʃ/'),
            P('consequently', '/ˈkɑːnsəkwentli/', 'كان-سِكوِنت-لي', 'أربعة مقاطع، والنبر على الأول')
          ],
          vocab: [
            V('correlation', 'ارتباط / علاقة متبادلة', 'اسم', '/ˌkɔːrəˈleɪʃən/', 'The study found a strong correlation between income and health.', 'وجدت الدراسة ارتباطاً قوياً بين الدخل والصحة.'),
            V('significant', 'ذو دلالة / كبير', 'صفة', '/sɪɡˈnɪfɪkənt/', 'The difference was statistically significant.', 'كان الفرق ذا دلالة إحصائية.'),
            V('limitation', 'قيد / محدودية', 'اسم', '/ˌlɪmɪˈteɪʃən/', 'The main limitation is the small sample size.', 'القيد الرئيسي هو صغر حجم العينة.'),
            V('approach', 'مقاربة / منهج', 'اسم', '/əˈproʊtʃ/', 'This approach combines quantitative and qualitative methods.', 'تجمع هذه المقاربة بين المناهج الكمية والنوعية.'),
            V('findings', 'النتائج / ما توصل إليه البحث', 'اسم', '/ˈfaɪndɪŋz/', 'The findings suggest that early intervention is effective.', 'تشير النتائج إلى أن التدخل المبكر فعّال.'),
            V('evidence', 'دليل / أدلة', 'اسم', '/ˈevɪdəns/', 'There is little evidence to support this claim.', 'لا يوجد سوى القليل من الأدلة لدعم هذا الادعاء.'),
            V('whereas', 'في حين أن / بينما', 'أداة ربط', '/werˈæz/', 'Urban incomes rose, whereas rural wages stagnated.', 'ارتفعت دخول الحضر، في حين ركدت أجور الريف.'),
            V('consequently', 'نتيجةً لذلك', 'ظرف', '/ˈkɑːnsəkwentli/', 'The data were incomplete; consequently, the analysis was delayed.', 'كانت البيانات ناقصة؛ ونتيجة لذلك تأخر التحليل.')
          ],
          grammar: [
            G('الاسمية (Nominalization) والإحالة الأكاديمية', 'Nominalization & Academic Reference', [
              'الاسمية تعني تحويل الفعل أو الصفة إلى اسم مجرد: grow ← growth، increase ← an increase، important ← importance، fail ← failure. وهي تسمح بحذف الفاعل الشخصي وتركيز الجملة على العملية نفسها، ولهذا تُفضّلها الكتابة الأكاديمية.',
              'قارن: «Because prices increased, demand fell» مع «The increase in prices led to a fall in demand». الجملة الثانية أكثر رسمية وأكثف، لكنها لا تصلح في الكلام اليومي. والقاعدة الذهبية: استخدم الاسمية حين تريد الرسمية والتكثيف، وعد إلى الفعل حين تحتاج الوضوح.',
              'أما الإحالة فتتطلب مرجعاً صريحاً: this trend، these findings، the former، the latter. لا تبدأ جملة بـ This is important دون أن يكون واضحاً ما الذي تعنيه this.'
            ], [
              E('The rapid growth of cities has increased demand for housing.', 'أدى النمو السريع للمدن إلى زيادة الطلب على الإسكان.', 'growth اسمية من grow'),
              E('The implementation of the policy proved controversial.', 'أثار تنفيذ السياسة جدلاً.', 'implementation اسمية من implement'),
              E('The former model is simpler; the latter is more accurate.', 'النموذج الأول أبسط، والأخير أكثر دقة.', 'إحالة دقيقة إلى نموذجين')
            ])
          ],
          mistakes: [
            M('Although the results were good, but the sample was small.', 'Although the results were good, the sample was small.', 'لا نجمع بين although و but في الجملة نفسها؛ كلاهما يؤدي وظيفة الربط الاستدراكي.'),
            M('Because of the prices increased, sales fell.', 'Because prices increased, sales fell.', 'because of يتبعها اسم أو عبارة اسمية، أما because فيتبعها جملة كاملة. ويمكن القول أيضاً Because of the increase in prices, sales fell.'),
            M('The research shows that it is important.', 'The research highlights the importance of the issue.', 'الضمير it غامض ولا يشير إلى شيء محدد؛ والأسلوب الأكاديمي يفضّل الاسمية highlights the importance of بدل that it is important.')
          ],
          dialogues: [
            DLG('المشرف يراجع ملخّص الطالب', 'طالب دراسات عليا يعرض مسودة ملخّص بحثه، ويقترح المشرف تحسينات على الترابط والأسلوب.', [
              ['المشرف', 'Your abstract is promising, but the link between the findings and the conclusion is weak.', 'ملخّصك واعد، لكن الصلة بين النتائج والاستنتاج ضعيفة.'],
              ['الطالب', 'I see. Should I add a linking adverb such as consequently?', 'أفهم. هل ينبغي أن أضيف ظرف ربط مثل consequently؟'],
              ['المشرف', 'Exactly. And rather than saying because the market grew, use rapid market growth as the subject.', 'بالضبط. وبدل أن تقول because the market grew، استخدم rapid market growth فاعلاً.'],
              ['الطالب', 'That makes the tone more impersonal, doesn\'t it?', 'هذا يجعل النبرة أكثر موضوعية، أليس كذلك؟'],
              ['المشرف', 'Precisely. Just make sure every this refers to something explicit.', 'تماماً. فقط تأكد من أن كل this يشير إلى شيء صريح.'],
              ['الطالب', 'Understood. I\'ll revise the abstract and send it by Friday.', 'فهمت. سأراجع الملخّص وأرسله بحلول الجمعة.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أي جملة تمثّل أفضل تحويل اسمي (nominalization) للجملة: Because the economy grew rapidly, demand increased؟', ['Rapid economic growth led to an increase in demand.', 'Because the economy grew rapidly, demand increased.', 'The economy grew rapidly because demand increased.', 'Rapidly economic growth increased demand.'], 0, 'حوّلنا grew إلى growth و increased إلى an increase، فصار الأسلوب أكثف وأكثر رسمية دون تغيير المعنى.'),
            X.mcq('vocabulary', 'ما المعنى الأدق لكلمة correlation في السياق الأكاديمي؟', ['علاقة إحصائية بين متغيّرين', 'سبب مباشر مؤكد', 'نتيجة نهائية', 'فرضية غير مثبتة'], 0, 'correlation تعني وجود علاقة متبادلة أو ارتباط إحصائي، ولا تعني بالضرورة علاقة سببية.'),
            X.fill('grammar', 'أكمل بأداة الربط المناسبة للنتيجة:', 'The data were incomplete; ____, the conclusions remain tentative.', 'consequently', 'الجملة الثانية نتيجة للأولى، فتصلح consequently أو therefore أو hence.', ['therefore', 'hence']),
            X.order('رتّب الكلمات لتكوين جملة أكاديمية صحيحة:', ['Rapid', 'economic', 'growth', 'led', 'to', 'an', 'increase', 'in', 'demand.'], 'الترتيب: فاعل اسمي + led to + مفعول به، وهي صيغة اسمية رسمية.'),
            X.translate('ترجم إلى الإنجليزية: «أظهرت النتائج ارتباطاً كبيراً بين النوم والتركيز.»', 'The findings revealed a significant correlation between sleep and concentration.', 'نستخدم revealed مع findings، و significant correlation between للتعبير عن الارتباط ذي الدلالة.', ['The findings showed a significant correlation between sleep and concentration.', 'The results revealed a significant correlation between sleep and concentration.']),
            X.listen('استمع وحدد العلاقة المنطقية التي تعبّر عنها الجملة:', 'The former approach had serious limitations, whereas the latter proved more reliable.', ['مقارنة بين منهجين', 'سبب ونتيجة', 'إضافة معلومات', 'استنتاج نهائي'], 0, 'whereas تقابل بين الأمرين: الأول محدود والآخر أكثر موثوقية.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'Although the results were promising, but the sample was too small.', 'Although the results were promising, the sample was too small.', 'وجود although يمنع استخدام but في الجملة نفسها؛ يكفي أحدهما للربط.'),
            X.writing('اكتب جملتين إلى ثلاث بالإنجليزية تصف فيها نتائج دراسة قصيرة، مستخدماً اسمية وأداة ربط.', 16, ['findings', 'significant', 'however'], 'The findings revealed a significant improvement in reading speed. However, the sample remained small, so further research is needed.', 'استخدمنا findings و significant في وصف النتيجة، و however للاستدراك، مع اسمية improvement بدل improved.'),
            X.speaking('انطق الجملة التالية بوضوح مع الوقوف الخفيف عند الفاصلة المنقوطة:', 'The findings indicate a significant correlation; however, the sample size remains a limitation.', 'قسّم الجملة عند الفاصلة المنقوطة، وشدد المقطع الثاني في significant.')
          ],
          homework: 'خذ فقرة من مقال أكاديمي بالإنجليزية (150 كلمة) وحدّد فيها أدوات الربط وأساليب الإحالة، ثم أعد كتابة جملتين منها بأسلوب اسمي أكثر رسمية.'
        }),

        L('صياغة الفرضية والاستنتاج: لغة البحث', 'Hypotheses, Findings & Conclusions', {
          objectives: [
            'صياغة فرضية بحث واضحة باستخدام It is hypothesized that... و This study aims to investigate...',
            'وصف المنهجية بصيغة المبني للمجهول (The participants were recruited...، The experiment was conducted...).',
            'عرض النتائج بأفعال دقيقة (indicate, reveal, point to) والتمييز بين درجات قوّتها.',
            'استخدام لغة التحوّط (cautious language) في الاستنتاج وربط التوصيات بالحاجة إلى مزيد من البحث.'
          ],
          sections: [
            S('من الفرضية إلى الاستنتاج: خريطة اللغة البحثية', [
              'تبدأ الورقة البحثية بفرضية (hypothesis) قابلة للاختبار، وتُصاغ غالباً بصيغة غير شخصية: It is hypothesized that... أو This study aims to investigate... أو The present study seeks to determine whether...؛ الفرضية ليست سؤالاً ولا رأياً؛ بل تنبؤ دقيق يمكن للبيانات أن تدعمه أو تدحضه.',
              'في قسم المنهجية (methodology) نستخدم المبني للمجهول لأن التركيز على الإجراء لا على الباحث: The participants were recruited from...، The experiment was conducted in...، The data were analyzed using statistical software. هذا الأسلوب يحقق الموضوعية ويجعل الدراسة قابلة للتكرار.',
              'عند عرض النتائج نختار الفعل بحسب قوة الدليل: indicate و suggest و point to أهدأ من demonstrate و establish. ثم نفسر النتائج (interpret) بلغة حذرة: appear to، tend to، may، likely، مع احتمال وجود عوامل أخرى. وفي الخاتمة نربط النتائج بالتوصيات ونقول إن الموضوع warrants further investigation بدل الادعاء بأن البحث أثبت الحقيقة نهائياً.'
            ]),
            S('قصة قصيرة: من الفرضية إلى الاستنتاج (From Hypothesis to Conclusion)', [
              'It is hypothesized that regular physical exercise improves cognitive performance in older adults. The participants were recruited from three urban clinics and were randomly assigned to two groups. The experiment was conducted over twelve weeks, and cognitive performance was measured before and after the intervention. The results indicate that participants who exercised regularly performed significantly better than those in the control group. In light of these findings, the researchers conclude that exercise may play a protective role, although the long-term effects warrant further investigation.',
              'يُفترض أن التمرين البدني المنتظم يحسّن الأداء المعرفي لدى كبار السن. جرى اختيار المشاركين من ثلاث عيادات حضرية وُزّعوا عشوائياً على مجموعتين. أُجريت التجربة على مدى اثني عشر أسبوعاً، وقيس الأداء المعرفي قبل التدخل وبعده. تشير النتائج إلى أن المشاركين الذين تمرّنوا بانتظام أدّوا أداءً أفضل بكثير من أفراد المجموعة الضابطة. وفي ضوء هذه النتائج، يخلص الباحثون إلى أن التمرين قد يؤدي دوراً وقائياً، مع أن الآثار طويلة المدى تستدعي مزيداً من البحث.',
              'لاحظ: صيغت الفرضية بـ It is hypothesized that، ووُصف المنهج بالمبني للمجهول were recruited و was conducted، وعُرضت النتيجة بـ indicate، وخُتم بلغة متحفّظة may و warrants further investigation.'
            ])
          ],
          examples: [
            E('It is hypothesized that regular exercise improves cognitive performance.', 'يُفترض أن التمرين المنتظم يحسّن الأداء المعرفي.', 'صياغة فرضية غير شخصية'),
            E('This study aims to investigate the relationship between sleep and productivity.', 'تهدف هذه الدراسة إلى بحث العلاقة بين النوم والإنتاجية.', 'aims to investigate لتحديد هدف الدراسة'),
            E('The participants were recruited from three urban clinics.', 'جرى اختيار المشاركين من ثلاث عيادات حضرية.', 'مبني للمجهول في المنهجية'),
            E('The results indicate that participants who exercised performed better.', 'تشير النتائج إلى أن المشاركين الذين تمرّنوا أدّوا أداءً أفضل.', 'indicate فعل عرض متحفّظ'),
            E('In light of these findings, the issue warrants further investigation.', 'في ضوء هذه النتائج، تستدعي المسألة مزيداً من البحث.', 'خاتمة أكاديمية متوازنة')
          ],
          pron: [
            P('hypothesis', '/haɪˈpɑːθəsɪs/', 'هاي-پوثِسِس', 'النبر على المقطع الثاني، والجمع hypotheses يتغير نطقه'),
            P('participant', '/pɑːrˈtɪsɪpənt/', 'پار-تِسِپِنت', 'النبر على المقطع الثاني'),
            P('conduct', '/kənˈdʌkt/', 'كِن-دَكْت', 'فعل: النبر على الثاني؛ الاسم conduct النبر على الأول'),
            P('indicate', '/ˈɪndɪkeɪt/', 'إن-دِكيهت', 'النبر على الأول، والنهاية /eɪt/ لا /ɪt/'),
            P('reveal', '/rɪˈviːl/', 'رِڤيل', 'حركة طويلة /iː/ والنبر على الثاني')
          ],
          vocab: [
            V('hypothesis', 'فرضية', 'اسم', '/haɪˈpɑːθəsɪs/', 'The hypothesis was tested using a controlled experiment.', 'اختُبرت الفرضية بتجربة مضبوطة.'),
            V('participant', 'مشارك', 'اسم', '/pɑːrˈtɪsɪpənt/', 'Each participant completed a short questionnaire.', 'أكمل كل مشارك استبياناً قصيراً.'),
            V('conduct', 'يُجري / ينفّذ', 'فعل', '/kənˈdʌkt/', 'The researchers conducted interviews with twenty teachers.', 'أجرى الباحثون مقابلات مع عشرين معلماً.'),
            V('indicate', 'يشير إلى / يدل على', 'فعل', '/ˈɪndɪkeɪt/', 'The data indicate a gradual decline in demand.', 'تشير البيانات إلى انخفاض تدريجي في الطلب.'),
            V('interpret', 'يفسّر / يؤوّل', 'فعل', '/ɪnˈtɜːrprɪt/', 'These results should be interpreted with caution.', 'ينبغي تفسير هذه النتائج بحذر.'),
            V('warrant', 'يستدعي / يبرّر', 'فعل', '/ˈwɔːrənt/', 'The findings warrant further investigation.', 'تستدعي النتائج مزيداً من البحث.'),
            V('reveal', 'يكشف / يُظهر', 'فعل', '/rɪˈviːl/', 'The analysis revealed a clear pattern.', 'كشف التحليل نمطاً واضحاً.'),
            V('conclusion', 'استنتاج / خاتمة', 'اسم', '/kənˈkluːʒən/', 'The conclusion should follow directly from the evidence.', 'ينبغي أن يأتي الاستنتاج مباشرة من الأدلة.')
          ],
          grammar: [
            G('المبني للمجهول وأفعال عرض النتائج', 'The Passive in Methodology & Reporting Verbs', [
              'في المنهجية نستخدم was/were + past participle: The survey was distributed online. The interviews were recorded and transcribed. ونستخدم by + الفاعل فقط عند الحاجة إلى ذكره: The samples were analyzed by two independent researchers.',
              'أفعال عرض النتائج تتفاوت في القوة: suggest و indicate و point to متحفّظة، بينما demonstrate و establish أقوى وتحتاج أدلة قوية. اختر الفعل الذي يطابق حجم الدليل، ولا تبالغ في اليقين.',
              'الاستنتاج الجيد يبدأ بعبارة ربط مثل In light of these findings أو Taken together, ثم يقدّم تفسيراً محتملاً، ثم يحدد القيود ويقترح بحثاً مستقبلاً. وتذكّر أن may و might و appear to تحمي الباحث من التعميم المفرط.'
            ], [
              E('The data were collected over a period of six months.', 'جُمعت البيانات على مدى ستة أشهر.', 'مبني للمجهول: were + collected'),
              E('The findings suggest that the policy had a modest effect.', 'تشير النتائج إلى أن للسياسة أثراً متواضعاً.', 'suggest أقل قوة من demonstrate'),
              E('Taken together, these results point to a broader trend.', 'تُشير هذه النتائج مجتمعة إلى اتجاه أوسع.', 'Taken together لربط النتائج')
            ])
          ],
          mistakes: [
            M('The results shows a clear improvement.', 'The results show a clear improvement.', 'results جمع، فالفعل يأتي بصيغة الجمع show دون s.'),
            M('The experiment was conduct over six weeks.', 'The experiment was conducted over six weeks.', 'المبني للمجهول يتطلب was + التصريف الثالث conducted.'),
            M('This research prove that the method works.', 'This research proves that the method works.', 'research اسم غير معدود يعامل مفرداً، فالفعل يأخذ s: proves.')
          ],
          dialogues: [
            DLG('اجتماع فريق البحث لمناقشة النتائج', 'باحثان يناقشان كيفية عرض النتائج بلغة دقيقة قبل تسليم التقرير.', [
              ['الباحثة', 'The results show a clear difference between the two groups.', 'تُظهر النتائج فرقاً واضحاً بين المجموعتين.'],
              ['الباحث', 'Should we say show or indicate? I don\'t want to overstate it.', 'هل نقول show أم indicate؟ لا أريد المبالغة في التأكيد.'],
              ['الباحثة', 'Let\'s use indicate, since the sample is still relatively small.', 'لنستخدم indicate، لأن العينة ما تزال صغيرة نسبياً.'],
              ['الباحث', 'Agreed. And we should add that the findings warrant further investigation.', 'موافق. وينبغي أن نضيف أن النتائج تستدعي مزيداً من البحث.'],
              ['الباحثة', 'Exactly. I\'ll revise the conclusion and send you the draft tonight.', 'بالضبط. سأراجع الاستنتاج وأرسل لك المسودة الليلة.'],
              ['الباحث', 'Perfect. Please make sure the passive voice is consistent throughout.', 'ممتاز. تأكدي من اتساق المبني للمجهول في النص كله.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أي جملة صحيحة نحوياً في عرض النتائج؟', ['The results indicate a clear trend.', 'The results indicates a clear trend.', 'The results indicating a clear trend.', 'The results is indicate a clear trend.'], 0, 'results جمع، فالفعل indicate دون s، والجملة تحتاج فعلاً تاماً لا اسم فاعل.'),
            X.mcq('vocabulary', 'أي فعل يعبّر عن أعلى درجات التحوّط في عرض النتائج؟', ['prove', 'suggest', 'demonstrate conclusively', 'confirm'], 1, 'suggest فعل متحفّظ لا يدّعي اليقين، بخلاف prove و confirm و demonstrate conclusively.'),
            X.fill('grammar', 'أكمل بالمبني للمجهول المناسب:', 'The experiment ____ conducted over six weeks.', 'was', 'الفاعل The experiment مفرد، والزمن الماضي، فالمبني للمجهول was conducted.'),
            X.order('رتّب الكلمات لتكوين جملة نتائج صحيحة:', ['The', 'results', 'indicate', 'that', 'the', 'treatment', 'was', 'effective.'], 'الترتيب: فاعل + فعل + that + جملة اسمية، وهو نمط شائع في عرض النتائج.'),
            X.translate('ترجم إلى الإنجليزية: «تفترض الدراسة أن النوم المنتظم يحسّن الأداء.»', 'The study hypothesizes that regular sleep improves performance.', 'نستخدم hypothesizes that + جملة، و regular sleep فاعلاً مفرداً فيأخذ improves.', ['This study hypothesizes that regular sleep improves performance.', 'The study hypothesizes that regular sleep improves cognitive performance.']),
            X.listen('استمع وحدد ما تشير إليه النتيجة:', 'Participants who exercised regularly performed significantly better than those who did not.', ['الانتظام في التمرين مرتبط بأداء أفضل', 'التمرين يسبب الإرهاق', 'جميع المشاركين حققوا النتيجة نفسها', 'الدراسة لم تجد أي فرق'], 0, 'المقارنة بين who exercised و who did not تُظهر تفوّق المجموعة المنتظمة.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'The experiment was conduct in a controlled environment.', 'The experiment was conducted in a controlled environment.', 'المبني للمجهول يتطلب was + conducted (التصريف الثالث)، لا المصدر conduct.'),
            X.writing('اكتب جملتين إلى ثلاث بالإنجليزية عن دراسة، ذاكراً الفرضية والنتيجة بلغة متحفّظة.', 16, ['hypothesis', 'indicate', 'further'], 'The hypothesis was that sleep improves memory. The results indicate a modest improvement, but further research is needed.', 'استخدمنا hypothesis للفرضية، و indicate للنتيجة، و further research للتحوّط في الخاتمة.'),
            X.speaking('انطق الجملة التالية بوضوح مع نبرة طبيعية على indicate و caution:', 'The results indicate a significant improvement; however, they should be interpreted with caution.', 'اجعل وقفة قصيرة بعد however، ولا تسرع في interpret with caution.')
          ],
          homework: 'اكتب فقرة بحثية قصيرة (5–6 أسطر) عن موضوع يهمّك: فرضية واحدة، وطريقة جمع بيانات، ونتيجة بلغة متحفّظة، ثم ضع خطاً تحت كل فعل عرض نتائج استخدمته.'
        })
      ]
    },

    /* ================= c1-t2: الاصطلاحات والأفعال المركبة ================= */
    {
      id: 'c1-t2', slug: 'idioms-phrasal-verbs', icon: 'quote', color: '#B91C1C',
      ar: 'الاصطلاحات والأفعال المركبة', en: 'Idioms & Phrasal Verbs',
      desc: 'تعبيرات اصطلاحية شائعة في الحياة والعمل، وأفعال مركبة أساسية، ومهارة تخمين المعنى من السياق.',
      lessons: [
        L('أفعال مركبة أساسية في الحياة والعمل', 'Essential Phrasal Verbs for Life & Work', {
          objectives: [
            'فهم معاني عشرة أفعال مركبة شائعة (carry out, come up with, put off, run out of, turn down) واستخدامها في سياقها.',
            'التمييز بين الأفعال المركبة القابلة للفصل (separable) وغير القابلة (inseparable).',
            'وضع ضمير المفعول في الموضع الصحيح (turn it off لا turn off it).',
            'استخدام look forward to + -ing وتوظيف الأفعال المركبة في محادثات العمل.'
          ],
          sections: [
            S('الأفعال المركبة: فعل + حرف يغيّران المعنى', [
              'الفعل المركب (phrasal verb) يتكوّن من فعل + ظرف أو حرف جر، ويكتسب معنى جديداً لا يُفهم من مجموع الكلمتين: carry out (ينفّذ)، come up with (يبتكر/يقترح)، put off (يؤجّل)، run out of (ينفد منه)، turn down (يرفض)، set up (يؤسّس)، look after (يعتني بـ)، give up (يستسلم/يتخلى عن). بعضها له معنى حرفي أيضاً: pick up قد تعني «يرفع» أو «يلتقط شخصاً بالسيارة».',
              'تنقسم الأفعال المركبة إلى نوعين: قابل للفصل (separable)، حيث يمكن وضع المفعول بين الفعل والحرف: turn off the light أو turn the light off؛ وغير قابل للفصل (inseparable)، حيث يبقى المفعول بعد الحرف: look after the child ولا look the child after. أما الضمير فيأتي دائماً في الوسط مع الأفعال القابلة للفصل: turn it off و pick her up، ولا يصح turn off it إطلاقاً.',
              'هناك أفعال ثلاثية الكلمات تنتهي بحرف جر، مثل look forward to و put up with و get along with. وبعد look forward to يأتي اسم أو فعل بـ -ing لأن to حرف جر: I look forward to meeting you. وهذه نقطة يخطئ فيها المتقدمون كثيراً رغم بساطتها.'
            ]),
            S('قصة قصيرة: إطلاق شركة صغيرة (Launching a Small Business)', [
              'Two friends came up with the idea of a small coffee shop and set it up in their neighborhood. They carried out market research and put off the opening until the renovation was finished. A week before the launch, they ran out of money and had to turn down a supplier who demanded advance payment. Fortunately, a local investor offered to help, and they never gave up. Now they look forward to opening a second branch next year.',
              'ابتكر صديقان فكرة مقهى صغير وأسّساه في حيّهما. أجريا بحثاً عن السوق وأجّلا الافتتاح حتى انتهاء التجديد. وقبل الإطلاق بأسبوع، نفدت أموالهما واضطرّا إلى رفض عرض مورّد طلب الدفع مقدماً. لحسن الحظ، عرض مستثمر محلي المساعدة، ولم يستسلمَا أبداً. والآن يتطلعان إلى افتتاح فرع ثانٍ العام المقبل.',
              'لاحظ: set it up وضعت الضمير it في الوسط لأن الفعل قابل للفصل، و look forward to جاء بعده opening بصيغة -ing، و ran out of تعني «نفد منه» لا «ركض خارجاً».'
            ])
          ],
          examples: [
            E('The team carried out a survey before launching the product.', 'أجرى الفريق استبياناً قبل إطلاق المنتج.', 'carry out = ينفّذ دراسة أو خطة'),
            E('She came up with a creative solution to the problem.', 'ابتكرت حلاً خلاقاً للمشكلة.', 'come up with = يبتكر فكرة'),
            E('We had to put off the meeting until Monday.', 'اضطررنا إلى تأجيل الاجتماع حتى الاثنين.', 'put off = يؤجّل'),
            E('They ran out of time and left the report unfinished.', 'نفد وقتهم وتركوا التقرير غير مكتمل.', 'run out of + اسم'),
            E('I look forward to hearing from you soon.', 'أتطلع إلى سماع ردّك قريباً.', 'look forward to + -ing')
          ],
          pron: [
            P('carry out', '/ˈkæri aʊt/', 'كاري-آوت', 'اربط الكلمتين دون وقفة، والنبر على المقطع الأول من carry'),
            P('come up with', '/kʌm ʌp wɪð/', 'كَم-أپ-وِذ', 'ثلاث كلمات متصلة، و th في with مجهورة'),
            P('put off', '/pʊt ɔːf/', 'پوت-أوف', 'حركة قصيرة /ʊ/ ثم /ɔː/ طويلة'),
            P('run out of', '/rʌn aʊt əv/', 'رَن-آوت-أڤ', 'of تُنطق /əv/ لا /ɒf/'),
            P('turn down', '/tɜːrn daʊn/', 'تِرن-داون', 'النبر على الفعل، و down بحركة /aʊ/')
          ],
          vocab: [
            V('carry out', 'ينفّذ / يُجري', 'فعل مركب', '/ˈkæri aʊt/', 'The company carried out a safety inspection.', 'أجرت الشركة تفتيشاً للسلامة.'),
            V('come up with', 'يبتكر / يقترح', 'فعل مركب', '/kʌm ʌp wɪð/', 'He came up with a practical idea.', 'ابتكر فكرة عملية.'),
            V('put off', 'يؤجّل', 'فعل مركب', '/pʊt ɔːf/', 'They put off the decision until Friday.', 'أجّلوا القرار حتى الجمعة.'),
            V('run out of', 'ينفد منه', 'فعل مركب', '/rʌn aʊt əv/', 'We ran out of paper halfway through the meeting.', 'نفدت أوراقنا في منتصف الاجتماع.'),
            V('turn down', 'يرفض (عرضاً)', 'فعل مركب', '/tɜːrn daʊn/', 'She turned down the job offer politely.', 'رفضت عرض العمل بلطف.'),
            V('set up', 'يؤسّس / يُعدّ', 'فعل مركب', '/set ʌp/', 'They set up a new branch in Dubai.', 'أسّسوا فرعاً جديداً في دبي.'),
            V('look after', 'يعتني بـ', 'فعل مركب', '/lʊk ˈæftər/', 'Could you look after my dog this weekend?', 'هل يمكنك الاعتناء بكلبي في عطلة نهاية الأسبوع؟'),
            V('give up', 'يستسلم / يتخلى عن', 'فعل مركب', '/ɡɪv ʌp/', 'Never give up on a difficult project.', 'لا تستسلم أبداً في مشروع صعب.')
          ],
          grammar: [
            G('الفصل والضمير مع الأفعال المركبة', 'Separable & Inseparable Phrasal Verbs', [
              'مع الأفعال القابلة للفصل يمكنك القول: turn off the light أو turn the light off. لكن إذا كان المفعول ضميراً (it, them, him, her) فيجب وضعه في الوسط: turn it off، pick them up، ولا يجوز turn off it أو pick up them.',
              'مع الأفعال غير القابلة للفصل يبقى المفعول بعد الحرف: look after the baby، run out of time، come up with a plan. ولا يصح فصلها. وهناك أفعال ثلاثية مثل put up with (يتحمل) و get along with (ينسجم مع) لا تُفصل بحال.',
              'انتبه إلى to في look forward to: هي حرف جر، وبعدها اسم أو -ing. كذلك be used to و get used to تأخذان -ing. أما used to بمعنى «كان يفعل في الماضي» فتأخذ المصدر: I used to work there.'
            ], [
              E('Please turn it off before you leave.', 'أطفئه من فضلك قبل أن تغادر.', 'الضمير في وسط الفعل القابل للفصل'),
              E('I look forward to working with your team.', 'أتطلع إلى العمل مع فريقك.', 'to حرف جر + -ing'),
              E('She put up with the noise for months.', 'تحمّلت الضجيج لأشهر.', 'فعل ثلاثي غير قابل للفصل')
            ])
          ],
          mistakes: [
            M('I look forward to meet you at the conference.', 'I look forward to meeting you at the conference.', 'to في look forward to حرف جر، فيتبعها فعل بصيغة -ing لا المصدر.'),
            M('Please turn off it before you leave.', 'Please turn it off before you leave.', 'الضمير مع الفعل القابل للفصل يوضع بين الفعل والحرف: turn it off.'),
            M('We discussed about the new plan.', 'We discussed the new plan.', 'الفعل discuss متعدٍّ مباشرة ولا يحتاج about، بخلاف talk about.')
          ],
          dialogues: [
            DLG('شريكان يناقشان تأجيل إطلاق المنتج', 'شريكان في شركة ناشئة يواجهان نفاد الميزانية ويقرّران كيف يخفّفان الخسائر.', [
              ['سارة', 'We\'ve run out of budget, and the supplier just turned down our offer.', 'نفدت ميزانيتنا، والمورّد رفض عرضنا للتو.'],
              ['عمر', 'Then we should put off the launch and come up with a cheaper plan.', 'إذن ينبغي أن نؤجّل الإطلاق ونبتكر خطة أقل تكلفة.'],
              ['سارة', 'I agree. Can we carry out a quick survey to see what customers really want?', 'أوافق. هل يمكننا إجراء استبيان سريع لنعرف ما يريده العملاء فعلاً؟'],
              ['عمر', 'Good idea. I\'ll set up a meeting with the design team tomorrow.', 'فكرة جيدة. سأرتّب اجتماعاً مع فريق التصميم غداً.'],
              ['سارة', 'And please don\'t turn down the investor\'s offer without discussing it with me.', 'ورجاءً لا ترفض عرض المستثمر دون أن تناقشه معي.'],
              ['عمر', 'Of course not. We\'ve come too far to give up now.', 'بالطبع لا. لقد وصلنا بعيداً جداً كي نستسلم الآن.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أي جملة صحيحة في وضع الضمير مع الفعل المركب القابل للفصل؟', ['Please turn off it.', 'Please turn it off.', 'Please turn off.', 'Please it turn off.'], 1, 'مع الفعل القابل للفصل يوضع الضمير بين الفعل والحرف: turn it off.'),
            X.mcq('vocabulary', 'ما معنى run out of في جملة We ran out of time؟', ['نفد منه / لم يبقَ لديه', 'هرب من المكان', 'بدأ العمل', 'رفض العرض'], 0, 'run out of تعني استهلاك الشيء كله حتى لم يبقَ منه شيء.'),
            X.fill('grammar', 'أكمل بصيغة الفعل الصحيحة:', 'I\'m looking forward to ____ (meet) you next week.', 'meeting', 'بعد look forward to يأتي فعل بصيغة -ing لأن to حرف جر.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['We', 'need', 'to', 'come', 'up', 'with', 'a', 'new', 'plan.'], 'الترتيب: need to + فعل مركب come up with + مفعول به.'),
            X.translate('ترجم إلى الإنجليزية: «أجّلنا الاجتماع لأننا لم يعد لدينا وقت.»', 'We put off the meeting because we ran out of time.', 'نستخدم put off للتأجيل و run out of لنفاد الوقت.', ['We postponed the meeting because we ran out of time.', 'We put off the meeting because we had run out of time.']),
            X.listen('استمع وحدد سبب تأجيل الإطلاق:', 'We had to put off the launch because we ran out of funding.', ['نفاد التمويل', 'رفض أحد الشركاء', 'تأخر التسليم', 'تغيير الخطة'], 0, 'الجملة تذكر صراحة ran out of funding، أي نفد التمويل.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'I look forward to meet you at the conference.', 'I look forward to meeting you at the conference.', 'بعد look forward to يأتي فعل بصيغة -ing: meeting.'),
            X.writing('اكتب جملتين إلى ثلاث بالإنجليزية عن مشروع صغير، مستخدماً فعلين مركبين على الأقل.', 15, ['set', 'up', 'ran', 'out'], 'We set up a small company last year. We ran out of money twice, but we never gave up.', 'استخدمنا set up (يؤسّس) و ran out of (ينفد منه)، وأضفنا gave up لإكمال المعنى.'),
            X.speaking('انطق الجملة التالية بوضوح مع ربط الكلمات المركبة:', 'I\'m looking forward to working with you, and I hope we can come up with some creative solutions.', 'لا تفصل بين come و up، واجعل -ing واضحة في working و meeting.')
          ],
          homework: 'اكتب ست جمل عن يومك باستخدام ستة أفعال مركبة من الدرس، ثم استبدل مفعول كل جملة بضمير حيث يصح ذلك (مثل turn it off).'
        }),

        L('تعبيرات اصطلاحية ودلالاتها', 'Idioms & Their Meanings', {
          objectives: [
            'فهم معاني عشرة تعبيرات اصطلاحية شائعة (break the ice, a piece of cake, once in a blue moon...).',
            'التمييز بين المعنى الحرفي (literal) والمعنى المجازي (idiomatic) للتعبير.',
            'إدراك مستوى الرسمية (register) وتجنّب الاصطلاحات في التقارير والمراسلات الرسمية.',
            'استخدام used to و be used to و get used to بدقة في التعبير عن العادات والتكيّف.'
          ],
          sections: [
            S('الاصطلاح: معنى لا يُترجم كلمة بكلمة', [
              'التعبير الاصطلاحي (idiom) عبارة ثابتة لا يُفهم معناها من معاني كلماتها المنفردة: break the ice (يكسر حدة الجمود ويبدأ الحديث)، a piece of cake (أمر سهل جداً)، once in a blue moon (نادراً جداً)، cost an arm and a leg (مكلف جداً)، on the same page (متفقون)، get the hang of (يتقن شيئاً بالتدريب)، bite the bullet (يتحمّل أمراً صعباً)، cut corners (يختصر بطريقة رديئة)، think outside the box (يفكّر بطريقة مبتكرة)، the ball is in your court (القرار الآن بيدك).',
              'لكل اصطلاح مستوى رسمية: بعضها محايد يصلح في العمل (on the same page, get the hang of)، وبعضها غير رسمي (a piece of cake, cost an arm and a leg). في التقارير الرسمية والمراسلات المهنية يُفضّل التعبير المباشر: was extremely expensive بدل cost an arm and a leg، وwas straightforward بدل was a piece of cake.',
              'كثير من هذه التعبيرات تُستخدم حرفياً أيضاً؛ فـ break the ice قد تعني حرفياً كسر الجليد، و cut corners قد تعني قطع الزوايا. السياق هو الذي يحدد المعنى، ولهذا ننصح المتعلم المتقدم بأن يجمع الاصطلاح مع سياقه لا مع ترجمته وحدها.'
            ]),
            S('قصة قصيرة: في اجتماع الفريق (At the Team Meeting)', [
              'The new project manager told a short joke to break the ice, and soon everyone was on the same page about the goals. The software seemed complicated at first, but the team began to get the hang of it after a week. When the deadline moved closer, they decided to bite the bullet and work overtime. Nobody wanted to cut corners, so they thought outside the box and found a simpler solution. Now the ball is in the client\'s court, and we are waiting for approval.',
              'روى مدير المشروع الجديد نكتة قصيرة لكسر حدة الجمود، وسرعان ما اتفق الجميع على الأهداف. بدا البرنامج معقداً في البداية، لكن الفريق بدأ يتقنه بعد أسبوع. وعندما اقترب الموعد النهائي، قرّروا تحمّل الأمر والعمل لساعات إضافية. لم يرغب أحد في اختصار العمل على حساب الجودة، ففكّروا بطريقة مبتكرة ووجدوا حلاً أبسط. والآن القرار بيد العميل، ونحن ننتظر الموافقة.',
              'لاحظ: كل تعبير ورد هنا مجازي لا حرفي؛ فـ bite the bullet لا تعني «عضّ الرصاصة» بل «تحمّل موقفاً صعباً»، و the ball is in the client\'s court تعني أن القرار أو الخطوة التالية مسؤوليته.'
            ])
          ],
          examples: [
            E('She told a joke to break the ice at the start of the workshop.', 'روت نكتة لكسر حدة الجمود في بداية ورشة العمل.', 'break the ice = يبدأ الحديث ويكسر التوتر'),
            E('The exam was a piece of cake after weeks of studying.', 'كان الامتحان سهلاً جداً بعد أسابيع من المراجعة.', 'a piece of cake = سهل للغاية'),
            E('We only see each other once in a blue moon.', 'لا نرى بعضنا إلا نادراً جداً.', 'once in a blue moon = نادراً'),
            E('The renovation cost an arm and a leg, but it was worth it.', 'كلّف التجديد مبلغاً باهظاً، لكنه كان يستحق.', 'cost an arm and a leg = مكلف جداً'),
            E('I\'m getting used to working from home.', 'أنا أعتاد تدريجياً على العمل من المنزل.', 'get used to + -ing = يتكيّف مع')
          ],
          pron: [
            P('idiom', '/ˈɪdiəm/', 'إد-يوم', 'ثلاثة مقاطع، والنبر على الأول'),
            P('awkward', '/ˈɔːkwərd/', 'أوك-وِرد', 'لاحظ /w/ في الوسط، ولا تُنطق «أكورد»'),
            P('grasp', '/ɡræsp/', 'غراسپ', 'حركة /æ/ مفتوحة، والنهاية /sp/ واضحة'),
            P('persuade', '/pərˈsweɪd/', 'پِر-سويد', 'النبر على الثاني، و s تُنطق /s/ لا /z/'),
            P('hesitate', '/ˈhezɪteɪt/', 'هِزِ-تيهت', 'النبر على الأول، والنهاية /eɪt/')
          ],
          vocab: [
            V('idiom', 'تعبير اصطلاحي', 'اسم', '/ˈɪdiəm/', 'The idiom break the ice means to start a conversation.', 'التعبير break the ice يعني بدء الحديث.'),
            V('literally', 'حرفياً', 'ظرف', '/ˈlɪtərəli/', 'He literally broke the ice on the pond.', 'لقد كسر الجليد على البركة حرفياً.'),
            V('awkward', 'محرج / غير مريح', 'صفة', '/ˈɔːkwərd/', 'There was an awkward silence after his question.', 'ساد صمت محرج بعد سؤاله.'),
            V('grasp', 'يفهم / يستوعب', 'فعل', '/ɡræsp/', 'It took me a while to grasp the main idea.', 'استغرقت وقتاً لأستوعب الفكرة الرئيسية.'),
            V('appropriate', 'مناسب / ملائم', 'صفة', '/əˈproʊpriət/', 'Choose an appropriate tone for a formal email.', 'اختر نبرة مناسبة لرسالة رسمية.'),
            V('hesitate', 'يتردد', 'فعل', '/ˈhezɪteɪt/', 'Don\'t hesitate to ask if you need help.', 'لا تتردد في السؤال إن احتجت مساعدة.'),
            V('persuade', 'يُقنع', 'فعل', '/pərˈsweɪd/', 'She persuaded her manager to approve the plan.', 'أقنعت مديرها بالموافقة على الخطة.'),
            V('impress', 'يُثير الإعجاب', 'فعل', '/ɪmˈpres/', 'His presentation impressed the entire board.', 'أثار عرضه إعجاب مجلس الإدارة بأكمله.')
          ],
          grammar: [
            G('used to / be used to / get used to', 'Habits, States & Adjustment', [
              'used to + مصدر تعني «كان يفعل شيئاً في الماضي ثم توقف»: I used to study at night. ولا تُستخدم في المضارع بهذا المعنى؛ وللسؤال: Did you use to...?',
              'be used to + اسم أو -ing تعني «معتاد على»: I am used to studying at night. وهنا used صفة و to حرف جر، ولذلك يأتي بعدها -ing أو اسم.',
              'get used to + اسم أو -ing تعني «يتكيّف تدريجياً»: She is getting used to the new system. أما used to + مصدر فلا تُستخدم مع be بهذا الشكل؛ فالجملة I am used to study خطأ لأن المعنى المطلوب هو «معتاد على الدراسة» فيجب studying.'
            ], [
              E('I used to work in a bank, but now I teach.', 'كنت أعمل في بنك، لكنني أدرّس الآن.', 'عادة ماضية انتهت'),
              E('I am used to working under pressure.', 'أنا معتاد على العمل تحت الضغط.', 'be used to + -ing'),
              E('They are getting used to the new software.', 'هم يتكيّفون تدريجياً مع البرنامج الجديد.', 'get used to + اسم')
            ])
          ],
          mistakes: [
            M('I am used to study at night.', 'I am used to studying at night.', 'المعنى «معتاد على الدراسة»، وبعد be used to يأتي -ing. أما I used to study at night فتعني «كنت أدرس ليلاً في الماضي».'),
            M('He persuaded me to not accept the offer.', 'He persuaded me not to accept the offer.', 'النفي مع persuade يأتي قبل to: persuaded me not to + مصدر، لا to not.'),
            M('The new server cost an arm and a leg.', 'The new server was extremely expensive.', 'cost an arm and a leg تعبير غير رسمي لا يليق بتقرير مهني؛ نستبدله في التقرير الرسمي بوصف مباشر محايد.')
          ],
          dialogues: [
            DLG('زملاء في اجتماع فريق يستخدمون الاصطلاحات', 'فريق جديد يلتقي لأول مرة، ويستخدم مدير المشروع تعبيرات اصطلاحية لخلق جو ودي.', [
              ['المدير', 'Let\'s break the ice: each of you can share one hobby.', 'لنكسر حدة الجمود: ليشارك كل واحد منكم بهواية واحدة.'],
              ['ليلى', 'I\'ll start. I go hiking once in a blue moon, but I love photography.', 'سأبدأ أنا. أذهب للتنزه في الجبال نادراً جداً، لكنني أحب التصوير.'],
              ['المدير', 'Great. Now, are we all on the same page about the deadline?', 'رائع. الآن، هل نحن جميعاً متفقون على الموعد النهائي؟'],
              ['كريم', 'Almost. The new tool is tricky, but I\'m getting the hang of it.', 'تقريباً. الأداة الجديدة صعبة، لكنني بدأت أتقنها.'],
              ['المدير', 'Good. If anything is unclear, don\'t hesitate to ask.', 'جيد. إن كان هناك شيء غير واضح، لا تترددوا في السؤال.'],
              ['ليلى', 'Thanks. I think we can think outside the box on this one.', 'شكراً. أظن أننا نستطيع التفكير بطريقة مبتكرة في هذه المسألة.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أي جملة تعني «أنا معتاد على الدراسة ليلاً»؟', ['I am used to studying at night.', 'I used to study at night.', 'I am used to study at night.', 'I use to study at night.'], 0, 'be used to + -ing تعني «معتاد على»، أما used to + مصدر فتعني عادة ماضية انتهت.'),
            X.mcq('vocabulary', 'ما معنى break the ice في سياق اجتماع؟', ['يكسر حدة الجمود ويبدأ الحديث', 'يسبب مشكلة كبيرة', 'يغادر الاجتماع مبكراً', 'ينهي النقاش فوراً'], 0, 'break the ice تعبير اصطلاحي يعني إزالة التوتر وبدء التواصل.'),
            X.fill('grammar', 'أكمل بصيغة الفعل الصحيحة:', 'She is used to ____ (work) under pressure.', 'working', 'بعد be used to يأتي فعل بصيغة -ing لأن to حرف جر.'),
            X.order('رتّب الكلمات لتكوين جملة صحيحة:', ['We', 'are', 'finally', 'on', 'the', 'same', 'page.'], 'الترتيب: be + ظرف + عبارة on the same page، بمعنى أننا متفقون.'),
            X.translate('ترجم إلى الإنجليزية: «كانت الرحلة مكلفة جداً، لكنها كانت تستحق العناء.»', 'The trip cost an arm and a leg, but it was worth it.', 'نستخدم cost an arm and a leg بمعنى «مكلف جداً»، و worth it بمعنى «يستحق».', ['The trip was extremely expensive, but it was worth it.', 'The trip cost a fortune, but it was worth it.']),
            X.listen('استمع وحدد ما يعنيه المتحدث:', 'The software looks complicated at first, but you\'ll get the hang of it quickly.', ['ستتقن البرنامج بسرعة', 'البرنامج معقد ولن تفهمه أبداً', 'عليك شراء نسخة أخرى', 'البرنامج غير مناسب للعمل'], 0, 'get the hang of it تعني «تتقنه بالتدريب» لا «تتخلى عنه».'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'He persuaded me to not accept the offer.', 'He persuaded me not to accept the offer.', 'النفي يسبق to في تركيب persuade somebody to do: persuaded me not to accept.'),
            X.writing('اكتب جملتين إلى ثلاث بالإنجليزية عن موقف محرج، مستخدماً تعبيراً اصطلاحياً واحداً على الأقل.', 15, ['awkward', 'ice', 'hang'], 'The meeting started with an awkward silence, so I told a joke to break the ice. It worked, and soon everyone began to get the hang of the discussion.', 'استخدمنا awkward silence لوصف الموقف، و break the ice للاصطلاح، و get the hang of للدلالة على بدء الإتقان.'),
            X.speaking('انطق الجملة التالية بوضوح مع نبرة طبيعية على التعبيرين الاصطلاحيين:', 'Once in a blue moon, I treat myself to an expensive dinner, even though it costs an arm and a leg.', 'لا تترجم التعبيرين حرفياً؛ انطقهما ككتلة واحدة: once in a blue moon / costs an arm and a leg.')
          ],
          homework: 'اكتب حواراً قصيراً (6 أسطر) بين زميلين في العمل يستخدم كل منهما اصطلاحين من الدرس، ثم حدّد الاصطلاحات واشرح معناها بالعربية.'
        })
      ]
    },

    /* ================= c1-t3: الإنجليزية المهنية والتفاوض ================= */
    {
      id: 'c1-t3', slug: 'professional-negotiation', icon: 'briefcase', color: '#991B1B',
      ar: 'الإنجليزية المهنية والتفاوض', en: 'Professional English & Negotiation',
      desc: 'لغة الاجتماعات والتفاوض، كتابة التقارير الرسمية، والتواصل المهني الدقيق.',
      lessons: [
        L('الاجتماعات والتفاوض: لغة دقيقة ومهنية', 'Meetings & Negotiation Language', {
          objectives: [
            'افتتاح الاجتماع وإدارته بعبارات مهنية واضحة (The purpose of today\'s meeting is to...).',
            'استخدام لغة التفاوض المؤدبة (We\'re prepared to offer..., Would you consider...?).',
            'تلطيف الطلبات والاعتراضات بعبارات مثل I\'m afraid و Perhaps we could.',
            'تلخيص نتائج الاجتماع وتحديد المهام والخطوات التالية (action items).'
          ],
          sections: [
            S('إدارة الاجتماع: من الافتتاح إلى الإغلاق', [
              'الاجتماع المهني يبدأ بافتتاح واضح يحدد الغرض والجدول الزمني: Thank you all for joining. The purpose of today\'s meeting is to review the contract. ثم ننتقل بين البنود بعبارات مثل Let\'s move on to the delivery schedule، ونعود إلى نقطة سابقة بـ Could we come back to that? ونطلب التوضيح بـ Could you elaborate on that point? هذه العبارات تحفظ للاجتماع تنظيمه وتمنع المقاطعات الفوضوية.',
              'في التفاوض لا نطلب مباشرةً، بل نستخدم صيغاً شرطية ومؤدبة: We\'re prepared to offer a five percent discount if you confirm the order today. و Would you consider extending the warranty? و We might be able to accept that price if you increase the quantity. والاعتراض المهني يبدأ عادةً بـ I\'m afraid... أو That\'s not acceptable unless... ثم يقدّم بديلاً، لأن التفاوض الناجح يبحث عن حل لا عن انتصار.',
              'في ختام الاجتماع نلخّص ما اتُّفق عليه: To recap, we agreed on... ثم نحدد المهام: Sarah will send the revised contract by Thursday. ونستخدم action items لتوزيع المسؤوليات. التلخيص الواضح يمنع سوء الفهم ويجعل الاجتماع قابلاً للمتابعة.'
            ]),
            S('قصة قصيرة: التفاوض على العقد (The Contract Negotiation)', [
              'Our company entered the negotiation with a clear agenda. We began by thanking the suppliers for joining and outlining the purpose of the meeting. They offered a five percent discount, but we explained that the delivery date was more urgent than the price. After a long discussion, we reached a compromise: a smaller discount in exchange for guaranteed delivery in June. To recap, both sides agreed to review the clauses and confirm the final contract by Friday.',
              'دخلت شركتنا التفاوض بجدول أعمال واضح. بدأنا بشكر المورّدين على الحضور وتحديد غرض الاجتماع. عرضوا خصماً بنسبة خمسة بالمئة، لكننا أوضحنا أن موعد التسليم أكثر إلحاحاً من السعر. وبعد نقاش طويل، توصّلنا إلى تسوية: خصم أصغر مقابل تسليم مضمون في يونيو. وللتلخيص، اتفق الطرفان على مراجعة البنود وتأكيد العقد النهائي بحلول الجمعة.',
              'لاحظ: استُخدمت offered و reached a compromise و in exchange for و To recap، وكلها عبارات تفاوضية مهنية؛ ولاحظ أن الاعتراض جاء مهذباً بـ but we explained بدل الرفض المباشر.'
            ])
          ],
          examples: [
            E('Thank you all for joining; the purpose of today\'s meeting is to review the contract.', 'شكراً لحضوركم جميعاً؛ الغرض من اجتماع اليوم هو مراجعة العقد.', 'افتتاح رسمي واضح'),
            E('Let\'s move on to the delivery schedule.', 'لننتقل إلى جدول التسليم.', 'إدارة بنود الاجتماع'),
            E('Could we come back to that point later?', 'هل يمكننا العودة إلى تلك النقطة لاحقاً؟', 'طلب مهذب لتأجيل مناقشة'),
            E('We\'re prepared to offer a five percent discount if you confirm the order today.', 'نحن مستعدون لتقديم خصم خمسة بالمئة إذا أكدتم الطلب اليوم.', 'عرض مشروط في التفاوض'),
            E('That\'s not acceptable unless the delivery date is guaranteed.', 'هذا غير مقبول إلا إذا كان موعد التسليم مضموناً.', 'اعتراض مهني يحدد الشرط')
          ],
          pron: [
            P('agreement', '/əˈɡriːmənt/', 'أغ-ريمِنت', 'النبر على المقطع الثاني، و g صلبة /ɡ/'),
            P('contract', '/ˈkɑːntrækt/', 'كان-تراكت', 'اسم: النبر على الأول؛ فعل: con-TRACT'),
            P('clause', '/klɔːz/', 'كلوز', 'حركة /ɔː/ طويلة، والجمع clauses يضيف /ɪz/'),
            P('delivery', '/dɪˈlɪvəri/', 'دِ-ليڤِري', 'النبر على الثاني، وأربعة مقاطع سريعة'),
            P('negotiate', '/nɪˈɡoʊʃieɪt/', 'نِ-غو-شييهت', 'النبر على الثاني، و ti تُنطق /ʃi/')
          ],
          vocab: [
            V('agreement', 'اتفاق', 'اسم', '/əˈɡriːmənt/', 'The two sides reached an agreement after three meetings.', 'توصّل الطرفان إلى اتفاق بعد ثلاثة اجتماعات.'),
            V('contract', 'عقد', 'اسم', '/ˈkɑːntrækt/', 'Please read the contract carefully before signing.', 'يرجى قراءة العقد بعناية قبل التوقيع.'),
            V('clause', 'بند / شرط', 'اسم', '/klɔːz/', 'The payment clause requires a deposit of twenty percent.', 'يشترط بند الدفع إيداعاً بنسبة عشرين بالمئة.'),
            V('delivery', 'تسليم', 'اسم', '/dɪˈlɪvəri/', 'The delivery is scheduled for the end of June.', 'التسليم مقرر في نهاية يونيو.'),
            V('discount', 'خصم', 'اسم', '/ˈdɪskaʊnt/', 'We can offer a discount on larger orders.', 'يمكننا تقديم خصم على الطلبات الكبيرة.'),
            V('negotiate', 'يتفاوض', 'فعل', '/nɪˈɡoʊʃieɪt/', 'They negotiated a better price with the supplier.', 'تفاوضوا على سعر أفضل مع المورّد.'),
            V('compromise', 'تسوية / حل وسط', 'اسم', '/ˈkɑːmprəmaɪz/', 'Both parties accepted the compromise.', 'قبل الطرفان التسوية.'),
            V('urgent', 'عاجل / ملحّ', 'صفة', '/ˈɜːrdʒənt/', 'The client has an urgent request for an earlier delivery.', 'لدى العميل طلب عاجل بتسليم أبكر.')
          ],
          grammar: [
            G('التلطيف والشرط في اللغة المهنية', 'Softening & Conditionals at Work', [
              'الطلب المباشر يبدو وقحاً في السياق المهني. نقارن: Reduce the price (أمر) مع Would you be able to offer a better price? (طلب مهذب)، و I want you to... مع We were wondering whether you could...؛ أدوات التلطيف تشمل I\'m afraid، It seems that، Perhaps we could، و We might be able to.',
              'الشرط أداة أساسية في التفاوض: If you confirm the order today, we will offer a five percent discount (شرط واقعي). و If we increased the order, would you reduce the price? (شرط افتراضي مهذب). ولاحظ أن would و could تجعل الطلب أقل إلحاحاً وأكثر احتراماً.',
              'في الاعتراض نستخدم unless أو provided that لتحديد الشرط بوضوح: That\'s not acceptable unless the delivery date is guaranteed. ونختم دائماً ببديل: We might be able to accept that price if you increase the quantity. وهكذا يتحول الرفض إلى فرصة للتفاوض.'
            ], [
              E('Would you be able to deliver by Friday?', 'هل ستتمكن من التسليم بحلول الجمعة؟', 'طلب مهذب بـ Would you be able to'),
              E('If you increased the quantity, we would reduce the unit price.', 'لو زدتم الكمية، لخفّضنا سعر الوحدة.', 'شرط افتراضي مع would'),
              E('I\'m afraid that price is above our budget.', 'أخشى أن هذا السعر يتجاوز ميزانيتنا.', 'I\'m afraid لتلطيف الرفض')
            ])
          ],
          mistakes: [
            M('I want you to reduce the price.', 'Would you be able to offer a better price?', 'الأمر المباشر I want you to يبدو وقحاً في التفاوض؛ الصيغة المؤدبة تحفظ العلاقة المهنية.'),
            M('We are agree with the terms.', 'We agree with the terms.', 'agree فعل، فلا نضيف are قبله؛ الصواب We agree أو We are in agreement.'),
            M('Let\'s discuss about the contract.', 'Let\'s discuss the contract.', 'discuss فعل متعدٍّ مباشرة ولا يأخذ about، بخلاف talk about.')
          ],
          dialogues: [
            DLG('تفاوض على السعر والتسليم', 'مديرة مشتريات تتفاوض مع مورّد على سعر الشحنة وموعد تسليمها.', [
              ['المديرة', 'Thank you for joining us. The purpose of today\'s meeting is to finalize the contract.', 'شكراً لحضوركم. الغرض من اجتماع اليوم هو إنهاء العقد.'],
              ['المورّد', 'We\'re prepared to offer a ten percent discount on the current price.', 'نحن مستعدون لتقديم خصم عشرة بالمئة على السعر الحالي.'],
              ['المديرة', 'That\'s generous, but delivery is our main concern. Could you guarantee delivery by June?', 'هذا سخي، لكن التسليم هو شاغلنا الرئيسي. هل يمكنكم ضمان التسليم بحلول يونيو؟'],
              ['المورّد', 'June is tight. We might be able to manage it if you increase the order by five hundred units.', 'يونيو موعد ضيق. قد نتمكن من ذلك إذا زدتم الطلب بخمسمئة وحدة.'],
              ['المديرة', 'I\'m afraid that\'s not acceptable unless the discount remains ten percent.', 'أخشى أن هذا غير مقبول إلا إذا بقي الخصم عشرة بالمئة.'],
              ['المورّد', 'Fair enough. Let\'s agree on that and review the clauses by Friday.', 'هذا منصف. لنتفق على ذلك ونراجع البنود بحلول الجمعة.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أي عبارة أنسب لطلب مهذب في التفاوض؟', ['I want you to reduce the price.', 'Would you be able to offer a better price?', 'Reduce the price now.', 'You must reduce the price.'], 1, 'صيغة Would you be able to...? طلب مؤدب يحفظ العلاقة المهنية، بخلاف الأمر المباشر.'),
            X.mcq('vocabulary', 'ما معنى compromise في سياق التفاوض؟', ['تسوية يقدّم فيها كل طرف تنازلاً', 'رفض العرض نهائياً', 'إلغاء العقد', 'زيادة السعر'], 0, 'compromise هي حل وسط تقترب فيه الأطراف من بعضها بتقديم تنازلات متبادلة.'),
            X.fill('grammar', 'أكمل بالشرط الافتراضي المناسب:', 'If you ____ (reduce) the price by five percent, we would sign today.', 'reduced', 'وجود would في جواب الشرط يدل على شرط افتراضي (type 2)، فالفعل في if يأتي بصيغة الماضي reduced.'),
            X.order('رتّب الكلمات لتكوين سؤال مهني مؤدب:', ['Could', 'we', 'come', 'back', 'to', 'the', 'delivery', 'date?'], 'الترتيب: Could + فاعل + فعل مركب come back to + مفعول، وهو طلب مؤدب.'),
            X.translate('ترجم إلى الإنجليزية: «نحن مستعدون لتقديم خصم إذا وافقتم على التسليم في يونيو.»', 'We are prepared to offer a discount if you agree to delivery in June.', 'نستخدم be prepared to offer للعرض، و if + مضارع للشرط الواقعي.', ['We are prepared to offer a discount if you agree to deliver in June.', 'We\'re prepared to offer a discount if you agree to delivery in June.']),
            X.listen('استمع وحدد موقف المتحدث:', 'I\'m afraid we can\'t accept that price, but we might be able to offer a longer warranty.', ['يرفض السعر ويقترح بديلاً', 'يقبل السعر فوراً', 'يلغي العقد', 'يطلب تأجيل الاجتماع'], 0, 'I\'m afraid we can\'t accept رفض مهذب، و but we might be able to offer بديل تفاوضي.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'We are agree with the terms of the contract.', 'We agree with the terms of the contract.', 'agree فعل مستقل، فلا نضيف are قبله.'),
            X.writing('اكتب جملتين إلى ثلاث في سياق تفاوض مهني: اطلب سعراً أفضل واقترح شرطاً.', 16, ['price', 'discount', 'if'], 'Could you offer a better price on the larger order? We would be able to sign today if you agreed to a ten percent discount.', 'استخدمنا Could you offer طلباً مؤدباً، و if + agreed شرطاً افتراضياً، مع ذكر price و discount.'),
            X.speaking('انطق الجملة التالية بنبرة مهنية واثقة ومؤدبة:', 'We\'re prepared to offer a five percent discount if you can confirm delivery by the end of June.', 'اجعل الوقفة قبل if، وارفع النبرة قليلاً في نهاية العرض.')
          ],
          homework: 'اكتب سيناريو تفاوض قصير (6–8 أسطر) بين شركة ومورّد حول السعر والتسليم، مستخدماً عبارتين للعرض وعبارة واحدة للاعتراض المهذب، ثم ضع خطاً تحت عبارات التلطيف.'
        }),

        L('التقارير الرسمية والمراسلات المهنية', 'Formal Reports & Professional Correspondence', {
          objectives: [
            'التعرّف على بنية التقرير الرسمي: الملخّص التنفيذي، المقدمة، النتائج، التوصيات، الخاتمة.',
            'استخدام عبارات المراسلات المهنية (Please find attached..., I would be grateful if...).',
            'تطبيق تركيب It is recommended that + الفعل المجرد في التوصيات.',
            'الحفاظ على نبرة رسمية مهذبة ودقيقة في التقارير والرسائل.'
          ],
          sections: [
            S('تشريح التقرير الرسمي', [
              'التقرير المهني الجيد يتبع بنية معروفة: الملخّص التنفيذي (executive summary) الذي يعرض أهم النتائج والتوصيات في فقرة واحدة، ثم المقدمة التي تحدد الغرض (The report aims to assess...)، ثم المنهجية أو الخلفية، ثم النتائج (findings)، ثم التوصيات (recommendations)، وأخيراً الخاتمة. القارئ المزدحم يقرأ الملخّص أولاً، فيجب أن يكون واضحاً ومكتفياً بذاته.',
              'في المراسلات المهنية نستخدم عبارات ثابتة ومهذبة: Please find attached... لإرفاق ملف، و I would be grateful if you could... للطلب المؤدب، و We regret to inform you that... للإبلاغ عن خبر سيئ، و I look forward to your reply للخاتمة. هذه العبارات لا تُترجم حرفياً، بل تُحفظ كوحدات جاهزة.',
              'أما التوصيات فتُصاغ غالباً بـ It is recommended that + فاعل + فعل مجرد: It is recommended that the company invest in training. ولاحظ الفعل invest بلا s رغم أن الفاعل company، لأن التركيب يقتضي الفعل المجرد (subjunctive). ويمكن إضافة should: It is recommended that the company should invest، لكن الصيغة المجردة أكثر رسمية.'
            ]),
            S('قصة قصيرة: كتابة التقرير الربع سنوي (Writing the Quarterly Report)', [
              'The report aims to assess the performance of the sales team over the last quarter. The executive summary highlights three key findings and recommends that the company invest in additional training. Please find attached the detailed figures, which confirm a slight delay in the launch of the new product. We regret to inform you that one regional office did not submit its data on time. It is recommended that all offices submit their figures by the fifth of the month.',
              'يهدف التقرير إلى تقييم أداء فريق المبيعات خلال الربع الأخير. يبرز الملخّص التنفيذي ثلاثة نتائج رئيسية ويوصي بأن تستثمر الشركة في تدريب إضافي. تجدون مرفقاً به الأرقام التفصيلية التي تؤكد تأخراً طفيفاً في إطلاق المنتج الجديد. نأسف لإبلاغكم بأن أحد المكاتب الإقليمية لم يسلّم بياناته في الوقت المحدد. ويُوصى بأن تسلّم جميع المكاتب أرقامها بحلول الخامس من الشهر.',
              'لاحظ: جاء invest و submit بصيغة مجردة بعد It is recommended that، واستُخدمت Please find attached للإرفاق و We regret to inform you للإبلاغ عن التأخير، وكلها صيغ رسمية ثابتة.'
            ])
          ],
          examples: [
            E('The report aims to assess the impact of the new policy.', 'يهدف التقرير إلى تقييم أثر السياسة الجديدة.', 'تحديد غرض التقرير'),
            E('It is recommended that the company invest in staff training.', 'يُوصى بأن تستثمر الشركة في تدريب الموظفين.', 'صيغة الشرط بعد It is recommended that'),
            E('Please find attached the quarterly summary.', 'تجدون مرفقاً به الملخّص الربع سنوي.', 'عبارة إرفاق رسمية'),
            E('I would be grateful if you could confirm receipt.', 'سأكون ممتناً لو أكدتم الاستلام.', 'طلب مؤدب بصيغة الشرط'),
            E('We regret to inform you that the delivery has been delayed.', 'نأسف لإبلاغكم بأن التسليم قد تأخر.', 'إبلاغ مهذب عن خبر سيئ')
          ],
          pron: [
            P('assess', '/əˈses/', 'أ-سِس', 'النبر على الثاني، و ss تُنطق /s/ واضحة'),
            P('recommend', '/ˌrekəˈmend/', 'رِكِ-مِند', 'النبر على المقطع الأخير'),
            P('attached', '/əˈtætʃt/', 'أ-تاتشت', 'النهاية /tʃt/ عنقود صامت، لا تُفصل بحركة'),
            P('confirm', '/kənˈfɜːrm/', 'كِن-فِرم', 'النبر على الثاني، و r في النهاية أمريكية واضحة'),
            P('quarterly', '/ˈkwɔːrtərli/', 'كوور-تِرلي', 'ثلاثة مقاطع، والنبر على الأول')
          ],
          vocab: [
            V('assess', 'يقيّم', 'فعل', '/əˈses/', 'The report assesses the risks of the new investment.', 'يقيّم التقرير مخاطر الاستثمار الجديد.'),
            V('recommend', 'يوصي', 'فعل', '/ˌrekəˈmend/', 'We recommend that the meeting be postponed.', 'نوصي بتأجيل الاجتماع.'),
            V('attached', 'مرفق', 'صفة', '/əˈtætʃt/', 'Please find attached the signed contract.', 'تجدون مرفقاً به العقد الموقّع.'),
            V('confirm', 'يؤكد', 'فعل', '/kənˈfɜːrm/', 'Could you confirm the date of delivery?', 'هل يمكنكم تأكيد تاريخ التسليم؟'),
            V('delay', 'تأخير / يؤخر', 'اسم/فعل', '/dɪˈleɪ/', 'The delay was caused by a shortage of materials.', 'سبب التأخير نقص المواد.'),
            V('quarterly', 'ربع سنوي', 'صفة', '/ˈkwɔːrtərli/', 'The quarterly report covers January to March.', 'يغطي التقرير الربع سنوي الفترة من يناير إلى مارس.'),
            V('summary', 'ملخّص', 'اسم', '/ˈsʌməri/', 'The summary should be no longer than one page.', 'ينبغي ألا يتجاوز الملخّص صفحة واحدة.'),
            V('regret', 'يأسف', 'فعل', '/rɪˈɡret/', 'We regret any inconvenience this may cause.', 'نأسف لأي إزعاج قد يسببه ذلك.')
          ],
          grammar: [
            G('It is recommended that والنبرة الرسمية', 'The Subjunctive in Recommendations', [
              'بعد It is recommended that و It is essential that و It is necessary that نستخدم الفعل المجرد (base form) مع جميع الضمائر: It is recommended that the company invest، It is recommended that all offices submit. لا نضيف s ولا نستخدم الماضي، وهذا ما يسمى بالصيغة الشرطية (subjunctive).',
              'في الإنجليزية البريطانية قد تظهر should: It is recommended that the company should invest. أما في الأمريكية فالصيغة المجردة هي الأكثر شيوعاً في التقارير الرسمية. ويمكن أيضاً استخدام صيغة اسمية: The report recommends investment in training.',
              'النبرة الرسمية تعني اختيار أفعال دقيقة (assess, confirm, recommend) بدل الأفعال العامة (look at, check, say)، وتجنّب الاختصارات (do not بدل don\'t)، واستخدام المبني للمجهول عند الحاجة، وإضافة عبارات التلطيف مثل I would be grateful if you could بدل Can you.'
            ], [
              E('It is essential that every employee attend the briefing.', 'من الضروري أن يحضر كل موظف الإحاطة.', 'attend مجردة بعد It is essential that'),
              E('It is recommended that the report be submitted by Friday.', 'يُوصى بتقديم التقرير بحلول الجمعة.', 'be المجردة في المبني للمجهول'),
              E('The board recommends that we review the contract.', 'يوصي المجلس بأن نراجع العقد.', 'صيغة بديلة: recommend that + مضارع')
            ])
          ],
          mistakes: [
            M('I wait for your reply.', 'I look forward to your reply.', 'في المراسلات المهنية نستخدم I look forward to بدل I wait for، لأنها أكثر رسمية ولباقة.'),
            M('It is recommended that the company invests in training.', 'It is recommended that the company invest in training.', 'بعد It is recommended that يأتي الفعل المجرد invest دون s، وهي صيغة الشرط.'),
            M('I would be grateful if you can confirm the order.', 'I would be grateful if you could confirm the order.', 'مع I would be grateful نستخدم could في جملة الشرط لتحقيق التناسق والتهذيب.')
          ],
          dialogues: [
            DLG('اجتماع مشروع لمراجعة طلب متأخر', 'فريق مشروع يناقش تأخر شحنة ويقرّر كيف يبلغ العميل ويحدّث التقرير.', [
              ['رئيس الفريق', 'The supplier has confirmed a two-week delay in the delivery.', 'أكد المورّد تأخراً أسبوعين في التسليم.'],
              ['منى', 'We regret to inform the client, but we should offer a revised schedule immediately.', 'نأسف لإبلاغ العميل، لكن ينبغي أن نقدّم جدولاً زمنياً منقّحاً فوراً.'],
              ['رئيس الفريق', 'Agreed. Please find attached the updated report; could you review the recommendations?', 'موافق. تجدون مرفقاً به التقرير المحدّث؛ هل يمكنك مراجعة التوصيات؟'],
              ['منى', 'Of course. I would also recommend that we confirm the new date in writing.', 'بالطبع. وأوصي أيضاً بأن نؤكد الموعد الجديد كتابياً.'],
              ['رئيس الفريق', 'Good point. I\'ll draft the email and ask the client to confirm receipt.', 'ملاحظة جيدة. سأصوغ البريد وأطلب من العميل تأكيد الاستلام.'],
              ['منى', 'And let\'s include a short summary of the compensation we are offering.', 'ولنُدرج ملخّصاً قصيراً للتعويض الذي نقدّمه.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أي جملة صحيحة بعد It is recommended that؟', ['It is recommended that the company invests in training.', 'It is recommended that the company invest in training.', 'It is recommended that the company investing in training.', 'It is recommended that the company to invest in training.'], 1, 'بعد It is recommended that يأتي الفعل المجرد invest دون s، وهي صيغة الشرط في التوصيات الرسمية.'),
            X.mcq('vocabulary', 'ما معنى quarterly في عبارة quarterly report؟', ['ربع سنوي', 'أسبوعي', 'سنوي', 'يومي'], 0, 'quarterly مشتقة من quarter (ربع)، وتعني تقريراً يُعد كل ثلاثة أشهر.'),
            X.fill('vocabulary', 'أكمل بعبارة الإرفاق الرسمية:', 'Please find ____ the report you requested.', 'attached', 'العبارة الثابتة هي Please find attached + الملف، بمعنى «تجدون مرفقاً».'),
            X.order('رتّب الكلمات لتكوين جملة افتتاحية في تقرير:', ['The', 'report', 'aims', 'to', 'assess', 'the', 'current', 'situation.'], 'الترتيب: aims to + مصدر + مفعول به، وهي صيغة تحديد غرض التقرير.'),
            X.translate('ترجم إلى الإنجليزية: «نأسف لإبلاغكم بأن تسليم طلبكم قد تأخر.»', 'We regret to inform you that the delivery of your order has been delayed.', 'نستخدم We regret to inform you that للإبلاغ المهذب، والمبني للمجهول has been delayed.', ['We regret to inform you that your order has been delayed.', 'We regret to inform you that delivery of your order has been delayed.']),
            X.listen('استمع وحدد ما يطلبه المتحدث:', 'Please find attached the quarterly report; I would be grateful if you could confirm receipt.', ['تأكيد استلام التقرير', 'إرسال تقرير جديد', 'تأجيل الاجتماع', 'تغيير التقرير'], 0, 'confirm receipt تعني تأكيد استلام الملف المرفق.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'I would be grateful if you can confirm the meeting.', 'I would be grateful if you could confirm the meeting.', 'مع I would be grateful نستخدم could في جملة if لتحقيق التناسق والتهذيب.'),
            X.writing('اكتب جملتين إلى ثلاث من رسالة مهنية: أرفق تقريراً، واعتذر عن تأخير، واطلب تأكيد الاستلام.', 16, ['attached', 'confirm', 'regret'], 'Please find attached the report you requested. I regret the delay, and I would be grateful if you could confirm receipt.', 'استخدمنا Please find attached للإرفاق، و I regret للاعتذار، و confirm receipt لطلب التأكيد.'),
            X.speaking('انطق الجملة التالية بنبرة رسمية واضحة:', 'We regret to inform you that the order has been delayed, but we expect delivery by Friday.', 'اجعل وقفة قصيرة بعد that، ولا تسرع في نطق delivery.')
          ],
          homework: 'اكتب تقريراً قصيراً (6–8 أسطر) عن مشكلة في العمل: الغرض، النتائج، توصية واحدة بصيغة It is recommended that، وخاتمة مهذبة.'
        })
      ]
    },

    /* ================= c1-t4: الدقة والبلاغة ================= */
    {
      id: 'c1-t4', slug: 'precision-rhetoric', icon: 'target', color: '#7F1D1D',
      ar: 'الدقة والبلاغة', en: 'Precision & Rhetoric',
      desc: 'القلب النحوي (inversion)، التوكيد والتوكيد المزدوج، التلطيف والاحتراس، ودقة الاختيار المعجمي (register & connotation).',
      lessons: [
        L('القلب النحوي والتوكيد: أدوات البلاغة', 'Inversion, Cleft Sentences & Emphasis', {
          objectives: [
            'استخدام القلب النحوي بعد النفي (Never have I..., Not only did she...) لإبراز المعنى.',
            'بناء جمل so/such...that مع القلب للتوكيد البلاغي.',
            'صياغة الجمل المشقوقة (It was... who، What I need is...) لتوجيه انتباه القارئ.',
            'استخدام do التوكيدية والـ fronting لإضافة قوة تعبيرية مناسبة.'
          ],
          sections: [
            S('القلب النحوي: حين يسبق الملفوظُ الفاعلَ', [
              'في الترتيب العادي يأتي الفاعل قبل الفعل، لكن البلاغة تسمح بقلب الترتيب (inversion) عندما تبدأ الجملة بعبارة نفي أو تقييد: Never have I seen such dedication. Not only did she finish the project, but she also helped her colleagues. Under no circumstances should you share this password. لاحظ أن الفعل المساعد (have, did, should) ينتقل قبل الفاعل، وأن الفعل الأساسي يبقى في صيغته الأصلية.',
              'هذا القلب يخدم التوكيد: يضع العبارة الأهم في البداية ويجعل الجملة أكثر رسمية وقوة. ويستخدم أيضاً مع so و such: So remarkable was her performance that the audience rose to its feet. Such was the impact of the speech that nobody moved. هنا نُقل الفعل المساعد أو فعل الكينونة قبل الفاعل بعد so/such.',
              'أما الجمل المشقوقة (cleft sentences) فتقسم الجملة إلى جزأين لتركيز الانتباه: It was Ali who solved the problem. What I need is more time. والجملة المشقوقة العكسية (pseudo-cleft) تبدأ بـ What: What impressed me most was her honesty. وهناك do التوكيدية في الجمل المثبتة: I do appreciate your help. وكلها أدوات بلاغية يجب ألا تُفرط فيها، وإلا فقدت قوتها.'
            ]),
            S('قصة قصيرة: الخطاب الذي حرّك القاعة (The Speech That Moved the Room)', [
              'Never have I witnessed such an extraordinary speech. Not only did the speaker thank every volunteer by name, but she also shared the story of her own failure. So genuine was her emotion that even the most skeptical guests fell silent. What moved the audience most was her simple admission that success is rarely achieved alone. It was her humility, rather than her eloquence, that made the evening unforgettable.',
              'لم أشهد قط خطاباً بهذا القدر من الاستثنائية. لم تكتفِ المتحدثة بشكر كل متطوع باسمه، بل شاركت أيضاً قصة فشلها الشخصي. كان انفعالها صادقاً إلى حد أن حتى أكثر الضيوف تشككاً صمتوا. وما أثار الجمهور أكثر هو اعترافها البسيط بأن النجاح نادراً ما يتحقق بمفردك. كان تواضعها، لا فصاحتها، هو ما جعل الأمسية لا تُنسى.',
              'لاحظ: Never have I و Not only did she و So genuine was her emotion أمثلة على القلب؛ و What moved the audience و It was her humility... that جملتان مشقوقتان تركزان على المعنى المقصود.'
            ])
          ],
          examples: [
            E('Never have I seen such dedication in a young team.', 'لم أرَ قط هذا القدر من التفاني في فريق شاب.', 'قلب بعد Never في بداية الجملة'),
            E('Not only did she finish the project, but she also trained the new staff.', 'لم تكتفِ بإنجاز المشروع، بل درّبت الموظفين الجدد أيضاً.', 'Not only + did + فاعل + مصدر'),
            E('Under no circumstances should you share this password.', 'لا يجوز تحت أي ظرف أن تشارك كلمة المرور هذه.', 'قلب بعد عبارة نفي قوية'),
            E('It was her honesty that impressed the interviewers.', 'كانت صراحتها هي ما أثار إعجاب لجنة المقابلة.', 'جملة مشقوقة بـ It was... that'),
            E('What the company needs is a clearer strategy.', 'ما تحتاجه الشركة هو استراتيجية أوضح.', 'جملة مشقوقة بـ What')
          ],
          pron: [
            P('extraordinary', '/ɪkˈstrɔːrdəneri/', 'إك-سترووردِنِري', 'النبر على المقطع الثاني، وستة مقاطع سريعة'),
            P('dedication', '/ˌdedɪˈkeɪʃən/', 'دِدِ-كيه-شن', 'النبر على المقطع الثالث'),
            P('circumstance', '/ˈsɜːrkəmstæns/', 'سِر-كِم-ستانس', 'النبر على الأول، والجمع circumstances يضيف /ɪz/'),
            P('remarkable', '/rɪˈmɑːrkəbl/', 'رِ-مار-كِبِل', 'النبر على الثاني، والنهاية /kəbl/ خفيفة'),
            P('genuinely', '/ˈdʒenjuɪnli/', 'جِن-يو-إنلي', 'النبر على الأول، ولا تُنطق «جينيولي»')
          ],
          vocab: [
            V('extraordinary', 'استثنائي', 'صفة', '/ɪkˈstrɔːrdəneri/', 'She gave an extraordinary performance under pressure.', 'قدّمت أداءً استثنائياً تحت الضغط.'),
            V('dedication', 'تفانٍ / إخلاص', 'اسم', '/ˌdedɪˈkeɪʃən/', 'His dedication to the project inspired the whole team.', 'ألهم تفانيه في المشروع الفريق بأكمله.'),
            V('circumstance', 'ظرف / حالة', 'اسم', '/ˈsɜːrkəmstæns/', 'Under no circumstances should the data be shared.', 'لا ينبغي مشاركة البيانات تحت أي ظرف.'),
            V('impress', 'يُثير الإعجاب', 'فعل', '/ɪmˈpres/', 'Her calm response impressed the panel.', 'أثار ردّها الهادئ إعجاب اللجنة.'),
            V('remarkable', 'ملحوظ / استثنائي', 'صفة', '/rɪˈmɑːrkəbl/', 'The team made remarkable progress in six weeks.', 'أحرز الفريق تقدماً ملحوظاً في ستة أسابيع.'),
            V('merely', 'مجرد / فقط', 'ظرف', '/ˈmɪrli/', 'He merely wanted to help, not to take credit.', 'كان يريد المساعدة فقط، لا نيل الفضل.'),
            V('genuinely', 'بصدق / فعلاً', 'ظرف', '/ˈdʒenjuɪnli/', 'I genuinely appreciate your support.', 'أقدّر دعمك تقديراً صادقاً.'),
            V('insist', 'يُصرّ', 'فعل', '/ɪnˈsɪst/', 'She insisted on reviewing every detail herself.', 'أصرّت على مراجعة كل تفصيل بنفسها.')
          ],
          grammar: [
            G('القلب والجمل المشقوقة والتوكيد', 'Inversion, Clefts & Emphatic Do', [
              'القلب بعد النفي يتبع نمطاً ثابتاً: عبارة النفي + فعل مساعد + فاعل + فعل أساسي. مع المضارع البسيط نستخدم do/does: Not only does she lead the team, but she also mentors newcomers. ومع الماضي did: Never did I expect such a result. ولا يصح Never I have seen أو Not only she did finish.',
              'الجملة المشقوقة تبدأ بـ It is/was + العنصر المراد توكيده + that/who: It was the manager who approved the plan. وإذا كان العنصر شخصاً جاز who، وإذا كان شيئاً وجب that. والجملة المشقوقة العكسية تبدأ بـ What + فعل + is/was + العنصر: What we need is a realistic deadline.',
              'do التوكيدية تُستخدم في الجمل المثبتة للتعبير عن صدق المشاعر أو التصميم: I do hope you will join us. ولا تُستخدم مع فعل مساعد آخر: لا نقول I do can help، بل I can help أو I do want to help. وأخيراً، الـ fronting ينقل عبارة مكانية أو وصفية إلى البداية: At the top of the hill stood an old church.'
            ], [
              E('Never before had the company faced such a challenge.', 'لم تواجه الشركة قبلاً تحدياً كهذا.', 'قلب مع had'),
              E('Not only does he manage the budget, but he also trains new staff.', 'لا يدير الميزانية فحسب، بل يدرّب الموظفين الجدد أيضاً.', 'Not only + does + فاعل'),
              E('What matters most is the quality of the evidence.', 'الأهم هو جودة الأدلة.', 'جملة مشقوقة بـ What')
            ])
          ],
          mistakes: [
            M('Never I have seen such dedication.', 'Never have I seen such dedication.', 'بعد Never في بداية الجملة يجب قلب الفعل المساعد قبل الفاعل: have I، لا I have.'),
            M('Not only she did finish the project, but she also helped.', 'Not only did she finish the project, but she also helped.', 'القلب يقتضي did + الفاعل + المصدر finish، لا الفاعل ثم did ثم الماضي.'),
            M('I do can help you with the report.', 'I can help you with the report.', 'do التوكيدية لا تجتمع مع فعل مساعد آخر مثل can؛ قل I can help أو I do want to help.')
          ],
          dialogues: [
            DLG('مقابلة بعد حفل تكريم', 'صحفي يسأل مديرة عن زميلتها التي ألقت خطاباً مؤثراً في حفل نهاية العام.', [
              ['الصحفي', 'What impressed you most about her speech?', 'ما أكثر ما أثار إعجابك في خطابها؟'],
              ['المديرة', 'Never have I heard such a genuine tribute to a team.', 'لم أسمع قط إشادة صادقة بالفريق بهذا القدر.'],
              ['الصحفي', 'Was it her words or her delivery that moved the audience?', 'هل كانت كلماتها أم طريقة إلقائها هي التي حرّكت الجمهور؟'],
              ['المديرة', 'It was her honesty that touched everyone. Not only did she thank us, but she also admitted her own mistakes.', 'كانت صراحتها هي التي لمست الجميع. لم تكتفِ بشكرنا، بل اعترفت أيضاً بأخطائها.'],
              ['الصحفي', 'So remarkable was the moment that nobody wanted to leave.', 'كانت اللحظة استثنائية إلى حد أن لا أحد أراد المغادرة.'],
              ['المديرة', 'Exactly. What we need now is more leaders like her.', 'بالضبط. ما نحتاجه الآن هو مزيد من القادة مثلها.']
            ])
          ],
          exercises: [
            X.mcq('grammar', 'أي جملة صحيحة في القلب بعد النفي؟', ['Never I have seen such dedication.', 'Never have I seen such dedication.', 'Never I saw such dedication.', 'Never have seen I such dedication.'], 1, 'بعد Never في البداية نقدّم الفعل المساعد: Never have I seen، لا Never I have.'),
            X.mcq('vocabulary', 'ما معنى merely في الجملة He merely wanted to help؟', ['فقط / مجرد', 'بالتأكيد', 'بصعوبة', 'بفخر'], 0, 'merely تعني «فقط» وتقلل من أهمية الفعل أو تحدده.'),
            X.fill('grammar', 'أكمل بالقلب الصحيح:', 'Not only ____ she finish the project, but she also helped her colleagues.', 'did', 'بعد Not only نستخدم الفعل المساعد did ثم الفاعل ثم المصدر finish.'),
            X.order('رتّب الكلمات لتكوين جملة توكيدية صحيحة:', ['Under', 'no', 'circumstances', 'should', 'you', 'share', 'this', 'password.'], 'الترتيب: عبارة النفي + should + فاعل + مصدر، وهو قلب بعد عبارة نفي قوية.'),
            X.translate('ترجم إلى الإنجليزية: «لم أرَ قط هذا القدر من التفاني.»', 'Never have I seen such dedication.', 'نستخدم القلب بعد Never: Never have I seen، و such dedication بمعنى «هذا القدر من التفاني».', ['Never before have I seen such dedication.', 'I have never seen such dedication.']),
            X.listen('استمع وحدد ما يصفه المتحدث:', 'So remarkable was her performance that the audience rose to its feet.', ['أداءً استثنائياً أثار إعجاب الجمهور', 'أداءً عادياً لم يلفت الانتباه', 'اعتذاراً عن خطأ سابق', 'رفضاً لعرض غير مناسب'], 0, 'So remarkable was... that... تفيد أن الأداء كان استثنائياً إلى حد قيام الجمهور واقفاً.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'Not only she did finish the project, but she also helped her colleagues.', 'Not only did she finish the project, but she also helped her colleagues.', 'بعد Not only يأتي did ثم الفاعل ثم المصدر finish، لا الفاعل ثم did.'),
            X.writing('اكتب جملتين إلى ثلاث تمدح فيها زميلاً، مستخدماً جملة قلب وجملة مشقوقة.', 16, ['never', 'what', 'remarkable'], 'Never have I worked with anyone so remarkable. What impressed me most was her dedication to every detail.', 'استخدمنا Never have I للقلب، و What impressed me... للجملة المشقوقة، مع remarkable و dedication.'),
            X.speaking('انطق الجملة التالية بوضوح مع نبر قوي على Never و What:', 'Never have I seen such dedication, and it was her commitment that inspired the whole team.', 'اجعل وقفة قصيرة بعد dedication، وارفع النبرة عند التركيز على her commitment.')
          ],
          homework: 'اكتب فقرة قصيرة (4–5 أسطر) تمدح فيها شخصاً أثّر فيك، مستخدماً قلباً واحداً بعد النفي وجملة مشقوقة واحدة على الأقل، ثم اقرأها بصوت عالٍ.'
        }),

        L('الدقة المعجمية: التلطيف والاحتراس ودلالات register', 'Lexical Precision: Hedging, Connotation & Register', {
          objectives: [
            'التعبير عن درجات اليقين بدقة (might, may, could, perhaps, arguably, apparently).',
            'استخدام التحوّط (hedging) في الادعاءات الأكاديمية والمهنية دون إضعاف الحجة.',
            'التمييز بين الكلمات المتقاربة (economic/economical، sensible/sensitive، affect/effect، rise/raise).',
            'إدراك دلالات register والاختيار المعجمي المناسب للسياق.'
          ],
          sections: [
            S('التحوّط: أن تقول بقدر ما تعرف', [
              'التحوّط (hedging) هو التعبير عن درجة اليقين المناسبة دون مبالغة. سلّم اليقين يبدأ بـ might و could (احتمال ضعيف)، ثم may و perhaps (احتمال معقول)، ثم likely و appear to (ترجيح)، ثم probably (ترجيح أقوى). وفي الكتابة الأكاديمية نستخدم arguably لطرح رأي قابل للنقاش، و apparently للإشارة إلى ما يبدو صحيحاً دون تأكيد.',
              'التحوّط ليس ضعفاً في الأسلوب؛ بل دقة. فالقول The results prove that the policy has succeeded ادعاء قوي قد لا تدعمه البيانات، أما The results suggest that the policy may have contributed to the improvement فادعاء مسؤول. والمبالغة في التحوّط أيضاً عيب: قد يبدو النص متردداً ولا يقول شيئاً.',
              'اختر التحوّط بحسب قوة الدليل: بيانات صغيرة ← may أو appear to؛ بيانات كبيرة متكررة ← is likely to؛ نتائج قاطعة في تجربة مضبوطة ← it can be concluded that. وضع التحوّط في الجملة الرئيسية لا في كل كلمة، وإلا أصبح النص ثقيلاً.'
            ]),
            S('قصة قصيرة: قلم المحرّر الأحمر (The Editor\'s Red Pen)', [
              'The editor began by highlighting a claim that was arguably too strong for the available evidence. She noted that the apparent improvement might be temporary, and that it would be premature to announce a breakthrough. One sentence suggested that the new policy would affect thousands of families, although the data were merely preliminary. What the article needed was not more adjectives but greater precision. In the end, the writer agreed that a more cautious tone would make the argument more persuasive.',
              'بدأت المحرّرة بإبراز ادعاء كان، على الأرجح، أقوى مما تسمح به الأدلة المتاحة. وأشارت إلى أن التحسّن الظاهري قد يكون مؤقتاً، وأن الإعلان عن اختراق سيكون سابقاً لأوانه. وأشارت جملة إلى أن السياسة الجديدة ستؤثر على آلاف الأسر، مع أن البيانات كانت أولية فحسب. وما كان المقال يحتاجه ليس مزيداً من الصفات، بل دقة أكبر. وفي النهاية، وافق الكاتب على أن نبرة أكثر حذراً ستجعل الحجة أكثر إقناعاً.',
              'لاحظ: استُخدمت arguably و apparent و might و premature و merely لتخفيف الادعاءات، وجاء affect فعلاً لا effect، و What the article needed جملة مشقوقة تركز على الحاجة الحقيقية.'
            ])
          ],
          examples: [
            E('The results suggest that the policy may have a modest effect.', 'تشير النتائج إلى أن السياسة قد يكون لها أثر متواضع.', 'may + modest لتحوّط دقيق'),
            E('It would appear that the improvement is temporary.', 'يبدو أن التحسّن مؤقت.', 'would appear بدل is certainly'),
            E('The decision will affect thousands of families.', 'سيؤثر القرار على آلاف الأسر.', 'affect فعل بمعنى «يؤثر على»'),
            E('A more economical approach would reduce costs.', 'ستخفّض مقاربة أكثر توفيراً التكاليف.', 'economical = موفّر للتكاليف'),
            E('What the report needs is a more precise conclusion.', 'ما يحتاجه التقرير هو استنتاج أكثر دقة.', 'جملة مشقوقة توكيدية')
          ],
          pron: [
            P('arguably', '/ˈɑːrɡjuəbli/', 'آر-غيو-بلي', 'النبر على الأول، والنهاية /əbli/ سريعة'),
            P('apparent', '/əˈpærənt/', 'أ-پارِنت', 'النبر على المقطع الثاني، والحركة الأخيرة مختلسة'),
            P('premature', '/ˌpriːməˈtʃʊr/', 'پري-مِ-تشور', 'النبر على الأخير، و ture تُنطق /tʃʊr/'),
            P('highlight', '/ˈhaɪlaɪt/', 'هاي-لايت', 'النبر على الأول، و gh صامتة'),
            P('substantial', '/səbˈstænʃl/', 'سِب-ستان-شل', 'النبر على الثاني، و ti تُنطق /ʃ/')
          ],
          vocab: [
            V('arguably', 'على الأرجح / يمكن القول', 'ظرف', '/ˈɑːrɡjuəbli/', 'This is arguably the most important reform in a decade.', 'يمكن القول إن هذا أهم إصلاح خلال عقد.'),
            V('apparent', 'ظاهري / واضح', 'صفة', '/əˈpærənt/', 'The apparent decline may be due to a change in measurement.', 'قد يعود الانخفاض الظاهري إلى تغيّر في طريقة القياس.'),
            V('premature', 'سابق لأوانه', 'صفة', '/ˌpriːməˈtʃʊr/', 'It would be premature to draw firm conclusions.', 'سيكون من السابق لأوانه استخلاص استنتاجات قاطعة.'),
            V('highlight', 'يُبرز / يسلّط الضوء على', 'فعل', '/ˈhaɪlaɪt/', 'The report highlights three areas for improvement.', 'يُبرز التقرير ثلاثة مجالات للتحسين.'),
            V('sensible', 'عقلاني / معقول', 'صفة', '/ˈsensəbl/', 'Saving before a crisis is a sensible decision.', 'الادخار قبل الأزمة قرار عقلاني.'),
            V('substantial', 'كبير / جوهري', 'صفة', '/səbˈstænʃl/', 'The company reported a substantial increase in profits.', 'أعلنت الشركة عن زيادة كبيرة في الأرباح.'),
            V('affect', 'يؤثر على', 'فعل', '/əˈfekt/', 'The delay will affect the entire schedule.', 'سيؤثر التأخير على الجدول بأكمله.'),
            V('implication', 'تأثير / دلالة ضمنية', 'اسم', '/ˌɪmplɪˈkeɪʃən/', 'The findings have important implications for policy.', 'للنتائج دلالات مهمة على السياسات.')
          ],
          grammar: [
            G('التحوّط والاختيار المعجمي الدقيق', 'Hedging & Lexical Precision', [
              'أدوات التحوّط توزع على درجات: might/could (احتمال ضعيف)، may/perhaps (احتمال متوسط)، likely/appear to (ترجيح)، arguably (رأي قابل للنقاش)، apparently (ظاهر دون تأكيد). ضع الأداة قبل الفعل أو الصفة: may reduce، is likely to reduce، appears to reduce. ولا تجمع أداتين متنافرتين مثل certainly may أو obviously perhaps.',
              'بعض الكلمات المتقاربة تسبب أخطاء شائعة: affect فعل «يؤثر على» و effect اسم «أثر»؛ economic «اقتصادي» و economical «موفّر»؛ sensible «عقلاني» و sensitive «حسّاس»؛ rise لازم «يرتفع» و raise متعدٍّ «يرفع»؛ principal «رئيسي/مدير» و principle «مبدأ».',
              'register يعني مستوى الرسمية: formal (commence, purchase, obtain)، neutral (start, buy, get)، informal (kick off, grab, stuff). والاصطلاحات والأفعال المركبة العامية لا تصلح في تقرير رسمي. ودلالة الكلمة (connotation) قد تكون إيجابية أو سلبية أو محايدة: slim و thin و skinny تصف النحافة بدرجات مختلفة من الإيجابية.'
            ], [
              E('The data suggest that the treatment may be effective.', 'تشير البيانات إلى أن العلاج قد يكون فعّالاً.', 'may للتحوّط'),
              E('The new tax will affect small businesses.', 'ستؤثر الضريبة الجديدة على الشركات الصغيرة.', 'affect فعل لا اسم'),
              E('The findings have significant implications for practice.', 'للنتائج دلالات مهمة على الممارسة.', 'implications اسم أكاديمي دقيق')
            ])
          ],
          mistakes: [
            M('The new policy will effect thousands of families.', 'The new policy will affect thousands of families.', 'affect فعل بمعنى «يؤثر على»، أما effect فاسم بمعنى «أثر».'),
            M('That was a very economic car.', 'That was a very economical car.', 'economical تعني «موفّر»، أما economic فتعني «متعلق بالاقتصاد» (economic policy).'),
            M('It is obvious that the policy has failed.', 'It would appear that the policy has had limited success.', 'في الكتابة الأكاديمية والمهنية يُفضّل التحوّط؛ obvious ادعاء قاطع لا تسمح به البيانات عادةً.')
          ],
          dialogues: [
            DLG('محرّرة وكاتب يصقلان مقالاً', 'محرّرة تراجع مقالاً اقتصادياً وتقترح تعديلات على النبرة والدقة المعجمية.', [
              ['المحرّرة', 'This sentence is too strong: the data only suggest a trend.', 'هذه الجملة قوية جداً؛ فالبيانات تشير إلى اتجاه فحسب.'],
              ['الكاتب', 'Should I change prove to suggest?', 'هل أغيّر prove إلى suggest؟'],
              ['المحرّرة', 'Exactly. And the word effect here should be affect, because it is a verb.', 'بالضبط. وكلمة effect هنا ينبغي أن تكون affect لأنها فعل.'],
              ['الكاتب', 'I see. Would it be better to say the improvement is apparent rather than obvious?', 'أفهم. هل الأفضل أن أقول إن التحسّن ظاهري بدل واضح؟'],
              ['المحرّرة', 'Yes. That is more precise and more defensible.', 'نعم. هذا أدق وأكثر قابلية للدفاع عنه.'],
              ['الكاتب', 'Then I\'ll revise the conclusion and remove the phrase a piece of cake.', 'إذن سأراجع الاستنتاج وأحذف عبارة a piece of cake.']
            ])
          ],
          exercises: [
            X.mcq('vocabulary', 'اختر الكلمة الصحيحة: The new policy will ____ thousands of families.', ['affect', 'effect', 'affective', 'effective'], 0, 'affect فعل بمعنى «يؤثر على»، بينما effect اسم بمعنى «أثر».'),
            X.mcq('grammar', 'أي صياغة أكثر تحوّطاً ومناسبة لتقرير أكاديمي؟', ['The results prove that the policy works.', 'The results suggest that the policy may be effective.', 'The results definitely show that the policy works.', 'It is obvious that the results are correct.'], 1, 'suggest + may صياغة متحفّظة تتناسب مع قوة الدليل، بخلاف prove و definitely و obvious.'),
            X.fill('vocabulary', 'أكمل بالكلمة الدقيقة:', 'It was a ____ decision to save money before the crisis.', 'sensible', 'sensible تعني «عقلاني/معقول»، وهي مختلفة عن sensitive «حسّاس».'),
            X.order('رتّب الكلمات لتكوين جملة متحفّظة صحيحة:', ['It', 'would', 'appear', 'that', 'the', 'policy', 'has', 'failed.'], 'الترتيب: It would appear that + جملة، وهي صياغة متحفّظة بدل It is obvious that.'),
            X.translate('ترجم إلى الإنجليزية: «من المرجّح أن يؤثر القرار على آلاف الأسر.»', 'The decision is likely to affect thousands of families.', 'نستخدم is likely to للترجيح، و affect فعلاً بمعنى «يؤثر على».', ['The decision will probably affect thousands of families.', 'The decision is likely to have an effect on thousands of families.']),
            X.listen('استمع وحدد موقف المتحدث:', 'The early findings are encouraging, but it would be premature to draw firm conclusions.', ['متحفّظ ولا يستعجل النتائج', 'واثق تماماً من النتائج', 'يرفض البحث كله', 'يطلب تمويلاً إضافياً'], 0, 'premature to draw firm conclusions تعني أن الاستنتاجات القاطعة سابقة لأوانها.'),
            X.correct('صحّح الخطأ في الجملة التالية:', 'The new policy will effect thousands of families.', 'The new policy will affect thousands of families.', 'affect فعل «يؤثر على»؛ effect اسم «أثر»، ولا يصلح هنا.'),
            X.writing('اكتب جملتين إلى ثلاث عن نتائج دراسة بلغة متحفّظة، مستخدماً arguably و apparent.', 16, ['arguably', 'apparent', 'may'], 'The apparent improvement is arguably the result of the new training. It may be too early to draw firm conclusions.', 'استخدمنا apparent لوصف التحسّن الظاهري، و arguably لطرح رأي قابل للنقاش، و may للتحوّط.'),
            X.speaking('انطق الجملة التالية بنبرة متحفّظة وواضحة:', 'The apparent improvement is arguably significant, but it may be premature to draw firm conclusions.', 'خفف النبرة عند arguably و premature، واجعل may واضحة دون تسريع.')
          ],
          homework: 'خذ فقرة من مقال أو تقرير بالإنجليزية، وحدّد فيها ثلاثة ادعاءات قوية، ثم أعد كتابتها بلغة أكثر تحوّطاً مع الحفاظ على وضوح المعنى.'
        })
      ]
    }
  ]
};
