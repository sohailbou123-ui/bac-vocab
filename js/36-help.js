/* Jib El BAC — زر الرئيسية ونظام الشروحات (HELP) */

/* ============================================================
   🏠 زر الرئيسية  +  ❓ نظام الشروحات (ميني تيوتوريال لكل قسم)
   لإضافة شرح جديد: أضف مفتاحًا في HELP ثم استدعِه من inject()
   ============================================================ */
(function(){
var HELP={
 header:{i:'🧭',t:'الشريط العلوي',p:'هذا الشريط يرافقك في كل صفحات الموقع.',s:[
  '<b>🏠 الرئيسية</b>: يرجعك فورًا إلى بداية الموقع حيث تختار مادتك. تجده أيضًا في القائمة الجانبية (أو الشريط السفلي في الجوال).',
  '<b>⚙️</b>: يفتح إعدادات التعلّم (المظهر، التدريب، النسخ الاحتياطي).',
  'أزرار <b>BAC / Men / Girls / 0048</b>: تغيّر ألوان ومظهر الموقع بما يناسبك.'],tip:'ضائع في الموقع؟ اضغط 🏠 الرئيسية وابدأ من جديد، ولن يضيع تقدّمك.'},
 stats:{i:'📈',t:'شريط تقدّمك',p:'ملخص سريع لمستواك في المراجعة.',s:[
  '<b>🔥 أيام متتالية</b>: عدد الأيام المتتالية التي راجعت فيها دون انقطاع. راجع ولو قليلًا كل يوم لتحافظ عليها.',
  '<b>نسبة التقدم</b>: نسبة المصطلحات والمعلومات التي أتقنتها من كل المحتوى.',
  '<b>🏆 المستوى</b>: يرتفع كلما زاد إتقانك: مبتدئ ← برونزي ← فضي ← ذهبي ← ماسي.'],tip:'الأرقام تتحدّث تلقائيًا بعد كل تدريب.'},
 subjects:{i:'📚',t:'اختيار المادة',p:'من هنا تبدأ رحلة المراجعة.',s:[
  'اضغط على بطاقة المادة (English / Français / التاريخ / الجغرافيا / الشريعة / اللغة العربية / الفلسفة) لتدخل إليها.',
  'الشريط والنسبة في كل بطاقة يوضحان مدى إتقانك لتلك المادة.',
  'في بطاقة التاريخ يمكنك الدخول مباشرة إلى قسم: التواريخ أو الشخصيات أو المصطلحات.',
  'في بطاقة الجغرافيا يمكنك الدخول مباشرة إلى: التواريخ أو المصطلحات أو الخرائط التفاعلية.',
  'في بطاقة اللغة العربية يمكنك الدخول مباشرة إلى: الصور البيانية أو المحسّنات أو المقاطع أو الأساليب أو الأدب والأنماط.',
  'في بطاقة الفلسفة يمكنك الدخول مباشرة إلى: قيمة الفلسفة أو العلوم أو الإنسان.',
  'تستطيع الرجوع إلى هذه الصفحة وتبديل المادة في أي وقت بزر <b>🏠 الرئيسية</b>.'],tip:'المواد المكتوب عليها «قريبًا» ما زالت قيد التحضير.'},
 units:{i:'📖',t:'الوحدات الدراسية',p:'كل بطاقة تمثّل وحدة من المنهاج.',s:[
  'اضغط على الوحدة لتفتح قائمة <b>أوضاع التدريب</b> الخاصة بها.',
  'الشريط والنسبة تحت كل وحدة = نسبة إتقانك لمصطلحاتها.',
  '<b>Final Review</b> تجمع مصطلحات كل الوحدات في مكان واحد، ما عدا وحدة <b>Ancient Civilizations</b> (الأهرامات) لأنها خاصة بالأدبيين.',
  'يمكنك الرجوع من أي وحدة بزر <b>↩ الرئيسية</b> داخل الوحدة.'],tip:'ابدأ بالوحدة الأولى ثم تقدّم بالترتيب، وأنهِ بالمراجعة النهائية.'},
 vocab:{i:'🗂️',t:'ممارسة المفردات',p:'جلسة بطاقات جاهزة من كلمات اختارها لك الموقع اليوم.',s:[
  'اضغط <b>ابدأ الآن</b> لتظهر لك بطاقات الكلمات.',
  'اقلب البطاقة لترى المعنى، ثم حدّد هل عرفت الكلمة أم لا.',
  'الكلمات الضعيفة والمستحقة للمراجعة تظهر أكثر من غيرها.'],tip:'10 دقائق يوميًا أفضل من ساعتين في آخر لحظة.'},
 daily:{i:'⚡',t:'التحديات اليومية',p:'اختبر نفسك بأسئلة سريعة بوقت محدد.',s:[
  'اضغط <b>ابدأ التحدي</b>.',
  'أجب عن كل سؤال قبل انتهاء الوقت.',
  'نتيجتك تحدّد الكلمات التي تحتاج مراجعتها لاحقًا.'],tip:'السرعة مهمة، لكن الدقة أهم!'},
 wotd:{i:'✨',t:'كلمة اليوم',p:'كلمة جديدة كل يوم مع معناها ومثال عليها.',s:[
  'اضغط 🔊 لتسمع النطق الصحيح.',
  'اضغط ☆ لإضافتها إلى المفضلة وتجدها لاحقًا في «مراجعتي».'],tip:''},
 review:{i:'🔁',t:'مراجعتي',p:'كل ما يحتاج مراجعة في مكان واحد.',s:[
  '<b>مستحقة للمراجعة</b>: كلمات حان وقت تكرارها حسب نظام التكرار المتباعد.',
  '<b>النقائص</b>: الكلمات التي تخطئ فيها كثيرًا.',
  '<b>سجل الأخطاء</b>: آخر الأخطاء التي وقعت فيها.',
  '<b>المفضلة</b>: الكلمات التي علّمتها بـ ☆.',
  'يمكنك التدرّب على أي قسم منها بالأزرار الظاهرة في الصفحة.'],tip:'نظّف قسم «مستحقة» يوميًا ليبقى حفظك ثابتًا.'},
 progress:{i:'📊',t:'تقدّمي',p:'صورة واضحة عن مستواك.',s:[
  'ترى نسبة الإتقان العامة وعدد الكلمات المتقنة والجديدة.',
  '«دقتك في كل وحدة» تُظهر أين تخطئ أكثر.',
  'اضغط على أي وحدة لتفتحها وتدرّب عليها مباشرة.'],tip:'ركّز على الوحدات ذات الدقة الأقل.'},
 settings:{i:'⚙️',t:'الإعدادات',p:'خصّص الموقع على كيفك.',s:[
  '<b>المظهر</b>: غيّر الألوان والثيم.',
  '<b>التدريب</b>: اضبط طريقة التدريب والتنبيهات المتاحة.',
  '<b>التطبيق والمشاركة</b>: ثبّت الموقع كتطبيق وشاركه مع أصدقائك.',
  '<b>النسخ الاحتياطي</b>: انقل تقدّمك إلى جهاز آخر.'],tip:''},
 backup:{i:'💾',t:'النسخ الاحتياطي',p:'تقدّمك محفوظ في متصفحك فقط، ولهذا أنشئ نسخة احتياطية قبل تغيير الجهاز أو مسح بيانات المتصفح.',s:[
  'صدّر تقدّمك من هذا القسم واحفظ الملف.',
  'على الجهاز الجديد افتح الموقع واستورد الملف نفسه.'],tip:'لا تمسح بيانات المتصفح قبل أخذ نسخة احتياطية.'},
 modes:{i:'🧭',t:'أوضاع التدريب',p:'اختر الطريقة التي تناسبك لمراجعة مصطلحات هذه الوحدة. يمكنك تبديلها في أي وقت من الشريط العلوي.',s:[
  '<b>📚 بطاقات</b>: ابدأ من هنا؛ اقلب البطاقة لترى المعنى.',
  '<b>🃏 مطابقة</b>: اربط كل كلمة بمعناها.',
  '<b>🎯 كويز</b>: اختر الترجمة الصحيحة من 4 خيارات.',
  '<b>✍️ كتابة</b>: اكتب المصطلح من الذاكرة.',
  '<b>🎤 نطق</b>: انطق الكلمة بصوتك ويقيّم الموقع نطقك.',
  '<b>⚡ تحدي</b>: أسئلة سريعة بوقت محدد.',
  '<b>📋 القائمة</b>: كل المصطلحات مع بحث.'],tip:'ينصح بالترتيب: بطاقات ← مطابقة ← كويز ← كتابة.'},
 'mode:flash':{i:'📚',t:'وضع البطاقات',p:'أفضل وضع لبداية حفظ الكلمات.',s:['اقرأ الكلمة ثم اضغط البطاقة لقلبها وترى المعنى والمثال.','حدّد هل عرفت الكلمة أم تحتاج لمراجعتها.','اضغط 🔊 لسماع النطق، و☆ للإضافة إلى المفضلة.'],tip:'الكلمات الضعيفة تظهر لك أكثر لتثبت في ذاكرتك.'},
 'mode:list':{i:'📋',t:'وضع القائمة',p:'تصفّح كل مصطلحات الوحدة دفعة واحدة.',s:['استخدم خانة البحث لإيجاد كلمة بسرعة.','استخدم التصفية لعرض الكلمات الجديدة أو الضعيفة فقط.','اضغط ☆ لإضافة أي كلمة إلى المفضلة.'],tip:''},
 'mode:match':{i:'🃏',t:'وضع المطابقة',p:'لعبة ربط سريعة.',s:['اضغط كلمة ثم اضغط معناها المناسب.','المطابقات الصحيحة تختفي، والخاطئة تُعاد عليك.','أنهِ كل الأزواج بأقل أخطاء ممكنة.'],tip:''},
 'mode:drill':{i:'✍️',t:'وضع الكتابة',p:'يظهر لك المعنى وعليك كتابة المصطلح.',s:['اقرأ المعنى واكتب الكلمة في الخانة.','اضغط تحقق (أو Enter) لترى النتيجة.','إن علقت اطلب تلميحًا لتظهر لك بعض الحروف.'],tip:'الكتابة أقوى طريقة لتثبيت الإملاء.'},
 'mode:voice':{i:'🎤',t:'وضع النطق',p:'تدرّب على النطق الصحيح.',s:['اسمح للموقع باستخدام الميكروفون عند الطلب.','اضغط زر الميكروفون وانطق الكلمة بوضوح.','يقيّم الموقع نطقك ويخبرك هل كان صحيحًا.'],tip:'استخدم متصفح Chrome للحصول على أفضل نتيجة، وابتعد عن الضجيج.'},
 'mode:quiz':{i:'🎯',t:'وضع الكويز',p:'اختبار اختيار من متعدد.',s:['اقرأ السؤال واختر الإجابة الصحيحة من 4 خيارات.','ترى النتيجة فورًا مع تصحيح الخطأ.','تحصل على «أفضل نتيجة» تحاول تحسينها.'],tip:''},
 'mode:challenge':{i:'⚡',t:'وضع التحدي',p:'أسئلة سريعة ضد الوقت.',s:['كل سؤال له وقت محدد، أجب قبل أن ينتهي.','الإجابات المتتالية الصحيحة ترفع حماسك ونتيجتك.'],tip:''},
 'mode:sentences':{i:'📝',t:'وضع الجُمل',p:'تدرّب على استعمال الكلمة داخل جملة.',s:['اكتب جملة تستخدم فيها المصطلح المطلوب.','تحقق من جملتك وصحّح الأخطاء.'],tip:''},
 'mode:sentences-hard':{i:'🔥',t:'الجُمل الصعبة',p:'نفس فكرة الجُمل، لكن بجُمل أطول وأصعب.',s:['اكتب الجملة بالمصطلح المطلوب.','تحقق منها وتعلّم من التصحيح.'],tip:''},
 'h:choose':{i:'📜',t:'مادة التاريخ',p:'تنقسم المادة إلى أقسام تراجع كل واحد منها بألعاب مختلفة.',s:['<b>📅 التواريخ</b>: تواريخ البكالوريا مع ألعاب حفظ وترتيب زمني.','<b>👤 الشخصيات</b>: من هو؟ وما دوره؟','<b>📖 المصطلحات</b>: تعريفات مصطلحات الوحدات الثلاث.','الشريط والنسبة في كل بطاقة = مدى إتقانك لذلك القسم.'],tip:'استعمل «↩ اختيار المادة» أو 🏠 الرئيسية للعودة.'},
 'h:home':{i:'📅',t:'قسم التواريخ',p:'اختر لعبة لحفظ التواريخ.',s:['<b>التصفية</b> (الكل / وحدة / أخطائي) تنطبق على كل الألعاب.','اضغط على أي لعبة لتبدأ: بطاقات، اختبار، اكتب السنة، رتّب زمنيًا، أسبق أم أحدث، مطابقة، خط زمني.','«🎯 أخطائي» يجمع لك التواريخ التي أخطأت فيها.'],tip:'ابدأ بالبطاقات ثم انتقل للاختبار.'},
 'h:cards':{i:'🃏',t:'البطاقات',p:'احفظ الحدث وتاريخه.',s:['اضغط البطاقة لقلبها وترى الجواب.','اضغط «عرفته» أو «لم أحفظه» لتسجيل مستواك.','يمكنك تبديل الاتجاه (الحدث أولًا / التاريخ أولًا) والخلط.'],tip:''},
 'h:quiz':{i:'❓',t:'الاختبار',p:'كل التواريخ: متى حدث هذا؟ وماذا حدث في هذا التاريخ؟',s:['اختر الإجابة الصحيحة من الخيارات.','ترى النتيجة وتراجع أخطاءك في النهاية.'],tip:''},
 'h:order':{i:'⏳',t:'رتّب زمنيًا',p:'أمامك 4 أحداث.',s:['رتّبها من الأقدم إلى الأحدث بالضغط عليها بالترتيب.','تحقق من إجابتك لترى الترتيب الصحيح.'],tip:''},
 'h:speed':{i:'⚡',t:'أسبق أم أحدث؟',p:'تحدي 60 ثانية.',s:['تظهر لك أحداث؛ حدّد هل هو أسبق أم أحدث من الآخر.','اجمع أكبر عدد ممكن من الإجابات الصحيحة قبل انتهاء الدقيقة.'],tip:'يُحفظ لك أفضل رقم.'},
 'h:match':{i:'🔗',t:'المطابقة',p:'اربط كل حدث بتاريخه.',s:['اضغط الحدث ثم اضغط تاريخه.','أنهِ كل الأزواج بأسرع وقت وبأقل أخطاء.'],tip:'يسجّل الموقع أسرع وقت لك.'},
 'h:year':{i:'⌨️',t:'اكتب السنة',p:'يظهر لك حدث وعليك تذكّر سنته.',s:['اكتب السنة في الخانة.','اضغط Enter للتحقق والانتقال للتالي.'],tip:''},
 'h:line':{i:'📅',t:'الخط الزمني',p:'تصفّح كل التواريخ مرتبة من الأقدم للأحدث.',s:['استعمل التصفية لعرض وحدة معيّنة.','يمكنك إخفاء الأجوبة لتختبر نفسك قبل الكشف.'],tip:''},
 'h:phome':{i:'👤',t:'قسم الشخصيات',p:'تعرّف على شخصيات الوحدات الثلاث ودور كل منها.',s:['اختر لعبة: بطاقات، اختبار، صح أم خطأ، مطابقة، أو القائمة.','في القائمة اضغط على أي شخصية لقراءة تعريفها الكامل من الكتاب.','يمكنك تصفية الشخصيات حسب الوحدة.'],tip:''},
 'h:pcards':{i:'🃏',t:'بطاقات الشخصيات',p:'احفظ الشخصية ودورها.',s:['اضغط البطاقة لقلبها.','سجّل هل عرفتها أم لا ليتحسّن ترتيبك للكلمات الضعيفة.'],tip:''},
 'h:pquiz':{i:'❓',t:'اختبار الشخصيات',p:'أسئلة اختيار من متعدد.',s:['اقرأ السؤال واختر الإجابة الصحيحة.','راجع نتيجتك في النهاية.'],tip:''},
 'h:ptf':{i:'✅',t:'صح أم خطأ',p:'عبارات عن الشخصيات.',s:['اقرأ العبارة وحدّد هل هي صحيحة أم خاطئة.','يظهر التصحيح فورًا.'],tip:''},
 'h:pmatch':{i:'🔗',t:'مطابقة الشخصيات',p:'اربط كل شخصية بدورها.',s:['اضغط الشخصية ثم اضغط دورها.','أنهِ كل الأزواج بأسرع وقت.'],tip:''},
 'h:plist':{i:'📋',t:'قائمة الشخصيات',p:'كل الشخصيات في مكان واحد.',s:['ابحث بالاسم أو بما يتعلق به.','اضغط على أي شخصية لقراءة تعريف الكتاب كاملًا.'],tip:''},
 'h:thome':{i:'📖',t:'قسم المصطلحات',p:'مصطلحات الوحدات الثلاث وتعريفاتها.',s:['اختر لعبة: بطاقات، اختبار، صح أم خطأ، مطابقة، تحدي 60 ثانية، رتّب الحروف، أو القائمة.','يمكنك التصفية حسب الوحدة.'],tip:''},
 'h:tcards':{i:'🃏',t:'بطاقات المصطلحات',p:'احفظ المصطلح وتعريفه.',s:['اضغط البطاقة لقلبها.','سجّل مستواك لتتحسّن المراجعة.'],tip:''},
 'h:tquiz':{i:'❓',t:'اختبار المصطلحات',p:'اختر التعريف الصحيح.',s:['اقرأ السؤال واختر الجواب.','راجع النتيجة في النهاية.'],tip:''},
 'h:ttf':{i:'✅',t:'صح أم خطأ',p:'عبارات عن المصطلحات.',s:['حدّد هل التعريف صحيح أم خاطئ.','يظهر التصحيح فورًا.'],tip:''},
 'h:tmatch':{i:'🔗',t:'مطابقة المصطلحات',p:'اربط كل مصطلح بتعريفه.',s:['اضغط المصطلح ثم تعريفه.','أنهِ كل الأزواج بأسرع وقت.'],tip:''},
 'h:tspeed':{i:'⚡',t:'تحدي 60 ثانية',p:'أجب بأكبر قدر ممكن في دقيقة.',s:['أجب عن الأسئلة المتتالية بسرعة.','يُحفظ لك أفضل رقم قياسي.'],tip:''},
 'h:tlet':{i:'🔤',t:'رتّب الحروف',p:'كوّن المصطلح من حروفه المبعثرة.',s:['اضغط الحروف بالترتيب الصحيح.','اطلب تلميحًا إن علقت.'],tip:''},
 'h:tlist':{i:'📋',t:'قائمة المصطلحات',p:'كل المصطلحات في مكان واحد.',s:['ابحث عن مصطلح أو تعريف.','استعملها للمراجعة السريعة قبل الاختبار.'],tip:''},
 'h:philo':{i:'🧠',t:'مادة الفلسفة',p:'أسئلة تطبيقية في مقاربات ومحاور الفلسفة من ملخصات الأستاذ حمداش عبدالحق.',s:['اختر محورًا: قيمة الفلسفة، الرياضيات، العلوم التجريبية، أو العلوم الإنسانية.','كل كويز يعرض السؤال ثم يشرح الجواب بعد اختيارك.','الأخطاء تُحفظ لتراجعها من زر «❌ مراجعة أخطائي».','على الحاسوب: الأرقام 1–4 للاختيار وEnter للانتقال للسؤال التالي.'],tip:'اقرأ التوضيح بعد كل سؤال فهو زبدة الملخص.'},
 'h:generic':{i:'📜',t:'التاريخ',p:'اتبع التعليمات الظاهرة في اللعبة، ولا تقلق من الأخطاء فهي جزء من التعلّم.',s:['استعمل زر «↩» أعلى الصفحة للرجوع.','زر 🏠 الرئيسية في الأعلى يعيدك لبداية الموقع.'],tip:''}
};
function esc_(x){ return String(x).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }
var ov=null, lastFocus=null;
function build(){
  ov=document.createElement('div'); ov.className='hm-ov'; ov.setAttribute('role','dialog'); ov.setAttribute('aria-modal','true'); ov.setAttribute('aria-labelledby','hmTitle');
  ov.innerHTML='<div class="hm-card" tabindex="-1"><div class="hm-h"><span id="hmIc"></span><span id="hmTitle"></span><button type="button" class="hm-x" aria-label="إغلاق">✕</button></div><div id="hmBody"></div><button type="button" class="hm-ok">فهمت ✓</button></div>';
  document.body.appendChild(ov);
  ov.addEventListener('click',function(e){ if(e.target===ov||e.target.closest('.hm-x')||e.target.closest('.hm-ok')) closeHelp(); });
}
function openHelp(key){
  var h=HELP[key]||HELP['h:generic']; if(!ov) build();
  document.getElementById('hmIc').textContent=h.i; document.getElementById('hmTitle').textContent=h.t;
  var b='<p class="hm-p">'+h.p+'</p>';
  if(h.s&&h.s.length) b+='<ol class="hm-s">'+h.s.map(function(x){return '<li><span>'+x+'</span></li>';}).join('')+'</ol>';
  if(h.tip) b+='<div class="hm-tip">💡 '+h.tip+'</div>';
  document.getElementById('hmBody').innerHTML=b;
  lastFocus=document.activeElement; ov.classList.add('open'); document.body.style.overflow='hidden';
  var ok=ov.querySelector('.hm-ok'); if(ok) ok.focus();
}
function closeHelp(){ if(!ov) return; ov.classList.remove('open'); document.body.style.overflow=''; if(lastFocus&&lastFocus.focus){ try{lastFocus.focus();}catch(e){} } }
document.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('.help-q'); if(!b) return;
  e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); openHelp(b.dataset.help);
},true);
document.addEventListener('keydown',function(e){
  if(e.key==='Escape'&&ov&&ov.classList.contains('open')){ closeHelp(); return; }
  if((e.key==='Enter'||e.key===' ')&&e.target.closest&&e.target.closest('.help-q')) e.stopPropagation();
},true);
function add(el,key,cls){
  if(!el||el.dataset.hq) return; if(!HELP[key]) key='h:generic';
  var b=document.createElement('button'); b.type='button'; b.className='help-q '+cls; b.dataset.help=key;
  b.title='شرح: '+HELP[key].t; b.setAttribute('aria-label','شرح: '+HELP[key].t); b.textContent='?';
  el.appendChild(b); el.dataset.hq='1';
}
function inject(){
  var st=document.getElementById('stage'), q=function(s){return st&&st.querySelector(s);};
  add(document.querySelector('.masthead .title-row'),'header','inl');
  if(st){
    add(q('.hb-stats'),'stats','corner'); add(q('#hbUnitsHead b'),'units','inl'); add(q('#wlSubjects b'),'subjects','inl');
    add(q('.hb-act:not(.alt)'),'vocab','corner'); add(q('.hb-act.alt'),'daily','corner');
    st.querySelectorAll('.sec-title').forEach(function(t){ var x=t.textContent;
      if(x.indexOf('كلمة اليوم')>-1) add(t,'wotd','inl'); else if(x.indexOf('الإعدادات')>-1) add(t,'settings','inl'); else if(x.indexOf('النسخ الاحتياطي')>-1) add(t,'backup','inl'); });
    st.querySelectorAll('.page-head h2').forEach(function(h){ var x=h.textContent; if(x.indexOf('مراجعتي')>-1) add(h,'review','inl'); else if(x.indexOf('تقدّمي')>-1) add(h,'progress','inl'); });
    add(q('.menu-head h2'),'modes','inl');
    var top=st.querySelector('.ht-top > span'); if(top&&window.__htState){ var k='h:'+window.__htState(); add(top,HELP[k]?k:'h:generic','inl'); }
  }
  var ub=document.querySelector('#unitBar .unitBar-top .cur');
  if(ub&&typeof ST!=='undefined'){ add(ub, ST.mode==='menu'?'modes':'mode:'+ST.mode, 'inl'); }
}
var tm=null; function sched(){ if(tm) return; tm=setTimeout(function(){ tm=null; try{inject();}catch(e){} },80); }
function start(){
  var app=document.getElementById('app')||document.body;
  new MutationObserver(sched).observe(app,{childList:true,subtree:true});
  sched();
}
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
/* 🏠 الرئيسية */
function goHome(){ try{ if(typeof ST!=='undefined'&&ST.view==='welcome'){ window.scrollTo({top:0,behavior:'smooth'}); } else { go('welcome'); } }catch(e){} }
document.addEventListener('click',function(e){ var b=e.target.closest&&e.target.closest('#mhHome,[data-go="welcome"]'); if(!b) return; e.preventDefault(); goHome(); });
})();

/* ===== 👤 الملف الشخصي (XP، مستويات، إطارات، شارات، مكافأة يومية) ===== */
(function(){
const EMOJI=['😎','🤓','🦁','🐯','🦊','🐼','🐸','🦄','🐲','🦅','🚀','⚡','🔥','🌟','👑','🎓','📚','🧠','🎮','🌙','🌸','🌿','🏆','💎'];
const COLORS=[['#3a5ef7','#7a8cff'],['#e8465b','#ff8a9a'],['#2fb57a','#7be0b0'],['#d9a62e','#f3d27a'],['#8a4fe0','#c3a0ff'],['#14171f','#4a5163']];
const FRAMES=[['none','بدون',1],['gold','🥇 ذهبي',3],['fire','🔥 ناري',5],['rainbow','🌈 ألوان',8],['diamond','💎 ماسي',12]];
const TITLES=['مبتدئ 🌱','متحمس ✨','مجتهد 📘','محترف 🎯','نجم ⭐','خبير 🧠','أسطورة 👑'];
const P=()=>{ const p=meta.profile=meta.profile||{}; if(p.emoji==null)p.emoji='😎'; if(p.img==null)p.img=''; if(p.color==null)p.color=0; if(!p.frame)p.frame='none'; if(p.name==null)p.name=''; if(p.bio==null)p.bio=''; if(!p.bonus)p.bonus=0; if(p.claim==null)p.claim=''; if(!p.claims)p.claims=0; return p; };
function stats(){ let a=0,c=0; const d=meta.days||{}; for(const k in d){ a+=d[k].a||0; c+=d[k].c||0; } const p=P(), xp=a+c*2+p.bonus, lvl=Math.floor(Math.sqrt(xp/40))+1, lo=40*(lvl-1)*(lvl-1), hi=40*lvl*lvl; let st=0; try{ st=calcStreak(); }catch(e){} return {a,c,xp,lvl,pct:Math.round((xp-lo)/(hi-lo)*100),left:hi-xp,st,acc:a?Math.round(c/a*100):0}; }
function badges(S,p){ return [['🌱','أول خطوة',S.a>=1],['💯','100 إجابة',S.a>=100],['🚀','500 إجابة',S.a>=500],['🏆','1000 إجابة',S.a>=1000],['🔥','3 أيام متتالية',S.st>=3],['⚡','7 أيام متتالية',S.st>=7],['👑','30 يوم متتالي',S.st>=30],['🎯','دقة 80%+',S.a>=50&&S.acc>=80],['🎨','خصّصت ملفك',!!p.name||!!p.img]]; }
function av(p){ const c=COLORS[p.color]||COLORS[0]; return {bg:'linear-gradient(135deg,'+c[0]+','+c[1]+')', html:p.img?'<img alt="" src="'+p.img+'">':'<span class="pf-em">'+p.emoji+'</span>'}; }
let last='';
function refresh(){ const p=P(), S=stats(), a=av(p), key=JSON.stringify([p,S.lvl])+(document.getElementById('pfcAv')&&document.getElementById('pfcAv').childElementCount?'1':'0'); if(key===last) return; last=key;
  ['pfAv','sdAv','pfcAv','mhAv'].forEach(id=>{ const e=document.getElementById(id); if(!e) return; e.style.background=a.bg; e.dataset.f=p.frame; e.innerHTML=a.html+'<span class="pf-lv">Lv 1</span>'+((id==='sdAv'||id==='mhAv')&&!p.img&&!p.done?'<span class="pf-cam">📷</span>':''); });
  const sp=document.querySelector('#side .sd-tt b'); if(sp&&p.name) sp.textContent=p.name; else if(sp) sp.textContent='Jib El BAC'; }
function toastMsg(m){ try{ showFloatingFeedback(m,'good'); }catch(e){} }
function open(){ document.querySelector('.pf-ov')&&document.querySelector('.pf-ov').remove(); const ov=document.createElement('div'); ov.className='pf-ov'; ov.innerHTML='<div class="pf-box"></div>'; document.body.appendChild(ov); ov.addEventListener('click',e=>{ if(e.target===ov) ov.remove(); }); draw(); }
function draw(){ const box=document.querySelector('.pf-box'); if(!box) return; const top=box.scrollTop, p=P(), S=stats(), a=av(p), day=(typeof dayKey==='function')?dayKey():new Date().toDateString(), can=p.claim!==day;
  box.innerHTML=`<div class="pf-top"><div class="pf-big pf-av" data-f="${p.frame}" style="background:${a.bg};transform:none">${a.html}</div><div style="flex:1;min-width:0"><h3>${esc(p.name||'طالب Jib El BAC')}</h3>${p.bio?'<small>“'+esc(p.bio)+'”</small>':''}<div class="pf-xp pf-soonlv" id="pfLv" role="button" tabindex="0" style="cursor:pointer"><i style="width:0%"></i></div><small id="pfLv2" style="cursor:pointer">🏅 المستوى · Lv 1 🔒 اضغط</small></div></div>
  <div class="pf-stats"><div><b>🔥 ${S.st}</b>أيام متتالية</div><div><b>${S.a}</b>إجابة</div><div><b>${S.acc}%</b>دقة</div></div>
  <div class="pf-sec">✏️ الاسم والنبذة</div><input type="text" id="pfName" maxlength="18" placeholder="اسمك أو لقبك" value="${esc(p.name)}"><input type="text" id="pfBio" maxlength="40" placeholder="شعارك / حالتك (مثال: هدفي 18+ 🎯)" value="${esc(p.bio)}">
  <div class="pf-sec">😎 الصورة</div><button class="pf-upbig" id="pfUp2">📷 أضف صورتك الخاصة</button><div class="pf-grid">${EMOJI.map(e=>'<button class="em'+(!p.img&&p.emoji===e?' on':'')+'" data-e="'+e+'">'+e+'</button>').join('')}</div>
  <div class="pf-grid" style="margin-top:8px"><button id="pfUp">📷 ارفع صورتك</button>${p.img?'<button id="pfRm">🗑 احذف الصورة</button>':''}<input type="file" id="pfFile" accept="image/*" hidden></div>
  <div class="pf-sec">🎨 لون الخلفية</div><div class="pf-grid">${COLORS.map((c,i)=>'<button class="cl'+(p.color===i?' on':'')+'" data-c="'+i+'" style="background:linear-gradient(135deg,'+c[0]+','+c[1]+')"></button>').join('')}</div>
  <div class="pf-sec">🖼 الإطارات</div><div class="pf-grid">${FRAMES.map(f=>'<button data-f="'+f[0]+'" class="'+(p.frame===f[0]?'on':'')+'" '+''+'>'+f[1]+'</button>').join('')}</div>
  <div class="pf-sec">🎨 الثيم</div><div class="pf-grid" id="pfThemes">${[['bac','🎓 BAC'],['carbon','🖤 Men'],['pink','🌸 Girls'],...((typeof ahmedOK==='function'&&ahmedOK())?[['ahmed','🌿 Ahmed']]:[]),['0048','0048']].concat(silNow?[['sil','🌹 Sil']]:[]).map(([k,l])=>'<button type="button" data-th="'+k+'" class="'+((document.documentElement.getAttribute('data-theme')||'bac')===k?'on':'')+'">'+l+'</button>').join('')}</div>
  <div class="pf-sec">🏅 الإنجازات</div><div class="pf-bd">${badges(S,p).map(b=>'<div class="'+(b[2]?'':'lock')+'"><i>'+b[0]+'</i>'+b[1]+'</div>').join('')}</div>
  <button class="pf-close" id="pfClose">إغلاق</button>`;
  box.scrollTop=top;
  const save=()=>{ p.done=true; saveMeta(); refresh(); const c=document.getElementById('wlProf'); if(c) c.remove(); };
  box.querySelector('#pfClose').onclick=()=>box.parentNode.remove();
  box.querySelector('#pfName').oninput=e=>{ p.name=e.target.value.trim(); save(); };
  box.querySelector('#pfBio').oninput=e=>{ p.bio=e.target.value.trim(); save(); };
  box.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{ p.emoji=b.dataset.e; p.img=''; save(); draw(); });
  box.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{ p.color=+b.dataset.c; save(); draw(); });
  box.querySelectorAll('.pf-grid [data-f]').forEach(b=>b.onclick=()=>{ if(b.disabled) return; p.frame=b.dataset.f; save(); draw(); });
  const rm=box.querySelector('#pfRm'); if(rm) rm.onclick=()=>{ p.img=''; save(); draw(); };
  box.querySelector('#pfUp').onclick=()=>box.querySelector('#pfFile').click(); box.querySelector('#pfUp2').onclick=()=>box.querySelector('#pfFile').click();
  box.querySelector('#pfFile').onchange=e=>{ const f=e.target.files[0]; if(!f) return; const r=new FileReader(); r.onload=()=>{ const im=new Image(); im.onload=()=>{ const c=document.createElement('canvas'); c.width=c.height=160; const m=Math.min(im.width,im.height); c.getContext('2d').drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,160,160); p.img=c.toDataURL('image/jpeg',.82); save(); draw(); }; im.src=r.result; }; r.readAsDataURL(f); };
  box.querySelectorAll('#pfThemes [data-th]').forEach(b=>b.onclick=()=>{ requestTheme(b.dataset.th, ()=>draw()); });
  box.querySelectorAll('#pfLv,#pfLv2').forEach(x=>x.onclick=soon);
}
['pfAv','sdAv','mhAv'].forEach(id=>{ const e=document.getElementById(id); if(!e) return; e.addEventListener('click',open); e.addEventListener('keydown',k=>{ if(k.key==='Enter'||k.key===' '){ k.preventDefault(); open(); } }); });

function soon(){ const ov=document.createElement('div'); ov.className='pf-ov'; ov.innerHTML='<div class="pf-box" style="text-align:center;max-width:340px"><div style="font-size:48px">🏅</div><div class="pf-sec" style="font-size:18px">المستويات والرتب</div><div class="pf-soon">🚧 بعدين!<br>سنضيف هذه الميزة لاحقًا</div><button class="pf-close">حسنًا</button></div>'; document.body.appendChild(ov); ov.addEventListener('click',e=>{ if(e.target===ov||e.target.closest('.pf-close')) ov.remove(); }); }
document.addEventListener('click',e=>{ if(e.target.closest&&e.target.closest('.hb-st')) soon(); });
window.openProfile=open; window.__pfAv=()=>av(P()); refresh(); setInterval(refresh,3000);
})();

/* ↔ خيار عرض الصفحة: كامل أو عادي (مع فراغات) + زر تم */
(function(){
function lbl(){ const wide=meta.settings.wide!==false, t=document.getElementById('sdWideTx'); if(t) t.textContent='عرض الصفحة: '+(wide?'كامل':'عادي'); const w=document.getElementById('wlWide'); if(w) w.textContent='↔ عرض الصفحة: '+(wide?'كامل':'عادي'); }
function apply(wide){ meta.settings.wide=wide; saveMeta(); if(window.vtApply) vtApply(); lbl(); }
const sb=document.getElementById('sdWide'); if(sb) sb.addEventListener('click',()=>apply(meta.settings.wide===false)); lbl();
function open(){ const old=document.querySelector('.ww-ov'); if(old) old.remove(); const ov=document.createElement('div'); ov.className='pf-ov ww-ov';
  const draw=()=>{ const wide=meta.settings.wide!==false;
    ov.innerHTML='<div class="pf-box" style="max-width:400px"><div class="pf-sec" style="font-size:18px;margin-top:0">↔ عرض الصفحة الرئيسية</div><div class="ww-opts"><button type="button" class="ww-o'+(wide?' on':'')+'" data-w="1"><span class="ww-pv full"><i></i></span><b>كامل</b><small>يملأ الشاشة</small></button><button type="button" class="ww-o'+(wide?'':' on')+'" data-w="0"><span class="ww-pv"><i></i></span><b>عادي</b><small>كما كان، مع فراغات</small></button></div><button type="button" class="pf-claim" id="wwDone">✓ تم</button></div>';
    ov.querySelectorAll('.ww-o').forEach(b=>b.onclick=()=>{ apply(b.dataset.w==='1'); draw(); });
    ov.querySelector('#wwDone').onclick=()=>{ ov.remove(); const sw=document.getElementById('setWide'); if(sw&&sw.parentNode){ const sm=sw.parentNode.querySelector('small'); if(sm) sm.textContent=(meta.settings.wide===false?'عادي (مع فراغات)':'كامل')+' · غيّره أو أرجعه كما كان'; } }; };
  draw(); document.body.appendChild(ov); ov.addEventListener('click',e=>{ if(e.target===ov) ov.remove(); }); }
window.openWidth=open;
document.addEventListener('click',e=>{ if(e.target.closest&&e.target.closest('#setWide')) open(); });
})();


/* 🕊 غصن الزيتون حول صورتينا (يظهر ويختفي بالضغط) */
(function(){
const R=44, f=n=>n.toFixed(2);
function wreath(){
  let st='',lv='',ol='',k=0;
  [-1,1].forEach(side=>{               // -1 = غصن اليسار، 1 = غصن اليمين
    const a0=100, a1=250, pts=[];       // الزاوية من أسفل الصورة باتجاه الأعلى
    let d='';
    for(let a=a0;a<=a1;a+=6){ const p=((side<0?a:180-a))*Math.PI/180; const x=R*Math.cos(p), y=R*Math.sin(p); d+=(a===a0?'M':'L')+f(x)+' '+f(y)+' '; }
    st+='<path class="st" d="'+d+'"/>';
    for(let a=a0+4,j=0;a<=a1;a+=11,j++){
      const p=((side<0?a:180-a))*Math.PI/180, x=R*Math.cos(p), y=R*Math.sin(p);
      const tan=(side<0?a+90:-(a+90)+180+0)*Math.PI/180;       // اتجاه نمو الغصن
      const t=side<0?(a+90):(90-a);                             // بالدرجات
      [1,-1].forEach(o=>{                                       // ورقة خارجية وأخرى داخلية
        const deg=t+o*38, lx=x+Math.cos(deg*Math.PI/180)*4.4, ly=y+Math.sin(deg*Math.PI/180)*4.4;
        lv+='<g transform="translate('+f(lx)+' '+f(ly)+') rotate('+f(deg)+')"><ellipse class="lf'+(o>0?'':' b')+'" style="--i:'+(k++)+'" cx="0" cy="0" rx="5.2" ry="2.1"/></g>';
      });
      if(j%3===1){ const deg=t-70, ox=x+Math.cos(deg*Math.PI/180)*3.4, oy=y+Math.sin(deg*Math.PI/180)*3.4; ol+='<g transform="translate('+f(ox)+' '+f(oy)+') rotate('+f(deg+90)+')"><ellipse class="ol" style="--i:'+(k++)+'" cx="0" cy="0" rx="1.9" ry="2.6"/></g>'; }
    }
  });
  return '<svg class="wr" viewBox="-60 -60 120 120" aria-hidden="true">'+st+lv+ol+'</svg>';
}
const av=[...document.querySelectorAll('.masthead-avatar:not(.pf-av)')];
if(!av.length) return;
av.forEach(el=>{
  el.insertAdjacentHTML('beforeend',wreath());
  el.setAttribute('role','button'); el.setAttribute('tabindex','0'); el.setAttribute('aria-pressed','false'); el.setAttribute('aria-label','غصن الزيتون');
  const toggle=()=>{ const on=!el.classList.contains('wr-on'); av.forEach(x=>{ x.classList.toggle('wr-on',on); x.setAttribute('aria-pressed',on?'true':'false'); }); };
  el.addEventListener('click',toggle);
  el.addEventListener('keydown',k=>{ if(k.key==='Enter'||k.key===' '){ k.preventDefault(); toggle(); } });
});
})();
