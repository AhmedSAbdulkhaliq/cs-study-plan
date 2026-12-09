/* ==== data2.js ==== */
var ASM_SUBJECT = {
  id: 'assembly', name: 'Assembly', en: 'CSW353', note: 'الكتاب من ص ١ لـ ١٣٦ + اللابس',
  chapters: [
    { id: 'ch1', name: 'Chapter 1: Basic Concepts', lessons: [{ id: 'asm-ch1', title: 'الدرس ١: مفاهيم أساسية وتمثيل البيانات', sub: 'ص ١١-٢٧', ready: true }] },
    { id: 'ch2', name: 'Chapter 2: x86 Processor Architecture', lessons: [{ id: 'asm-ch2', title: 'الدرس ٢: معمارية المعالج', sub: 'ص ٢٩-٣٦', ready: true }] },
    { id: 'ch3', name: 'Chapter 3: Assembly Fundamentals', lessons: [{ id: 'asm-ch3', title: 'الدرس ٣: أساسيات اللغة', sub: 'ص ٣٨-٦٥', ready: true }] },
    { id: 'ch4', name: 'Chapter 4: Data Transfers and Arithmetic', lessons: [{ id: 'asm-ch4', title: 'الدرس ٤: النقل والعناوين والحساب', sub: 'ص ٦٧-٩١', ready: true }] },
    { id: 'ch5', name: 'Chapter 5: Procedures', lessons: [{ id: 'asm-ch5', title: 'الدرس ٥: Procedures والـ Stack', sub: 'ص ٩٤-١٠٦', ready: true }] },
    { id: 'ch6', name: 'Chapter 6: Conditional Processing', lessons: [{ id: 'asm-ch6', title: 'الدرس ٦: المعالجة الشرطية', sub: 'ص ١٠٩-١٣٠', ready: true }] },
    { id: 'ch7', name: 'Chapter 7: Shifts (ص ١٣٢-١٣٦)', lessons: [{ id: 'asm-ch7', title: 'الدرس ٧: الإزاحة والدوران', sub: 'نهاية المقرر', ready: true }] }
  ]
};
var WEB_SUBJECT = {
  id: 'web', name: 'Web programming', en: 'Ch1-6', note: 'سلايدات د. هبة من Ch1 لـ Ch6',
  chapters: [
    { id: 'ch1', name: 'Chapter 1: HTML5 Introduction', lessons: [{ id: 'web-c1', title: 'الدرس ١: مقدمة HTML5', sub: 'L1', ready: true }] },
    { id: 'ch2', name: 'Chapter 2: HTML5 Styling', lessons: [{ id: 'web-c2', title: 'الدرس ٢: تنسيق النص', sub: 'L2', ready: true }] },
    { id: 'ch3', name: 'Chapter 3: CSS', lessons: [{ id: 'web-c3', title: 'الدرس ٣: مقدمة CSS', sub: 'L3', ready: true }] },
    { id: 'ch4', name: 'Chapter 4: Lists and Block Elements', lessons: [{ id: 'web-c4', title: 'الدرس ٤: القوائم و Block/Inline', sub: 'L4', ready: true }] },
    { id: 'ch5', name: 'Chapter 5: Forms', lessons: [{ id: 'web-c5', title: 'الدرس ٥: الفورمز', sub: 'L5', ready: true }] },
    { id: 'ch6', name: 'Chapter 6: JavaScript', lessons: [{ id: 'web-c6', title: 'الدرس ٦: JavaScript', sub: 'L6', ready: true }] }
  ]
};
SITE.subjects = SITE.subjects.filter(function (s) { return s.id !== 'assembly' && s.id !== 'web'; })
    .concat([ASM_SUBJECT, WEB_SUBJECT]);

/* ================= Assembly: book pages 1-136 ================= */

LESSONS['asm-ch1'] = {
    subject: 'assembly', chapter: 'ch1', chapterName: 'Chapter 1: Basic Concepts',
    title: 'الدرس ١: مفاهيم أساسية وتمثيل البيانات',
    sub: 'Assembly · Chapter 1 · ص ١١-٢٧',
    intro: 'الكتاب بيبدأ من السؤال: ليه لسه بنتعلم Assembly في ٢٠٢٦؟ وبعدها بيدخل في تمثيل البيانات، وده أساس كل اللي بعده.',
    blocks: [
        { t: 'key', x: 'Assembly هي الجسر بين الكود اللي بتكتبه والـ machine code اللي المعالج بينفذه. كل لغة عالية بتتحول في الآخر لتعليمات زي mov و add.' },
        { t: 'h', x: '١. ليه Assembly لسه موجودة' },
        { t: 'ul', items: [
            '**Performance-critical code**: أجزاء الكود اللي بتفرق في السرعة.',
            '**Embedded systems**: أجهزة ذاكرتها صغيرة ومحتاجة تحكم مباشر.',
            '**OS kernels و device drivers**: تعامل مباشر مع الهاردوير.',
            '**Reverse engineering و malware analysis**: تفكيك البرامج وفهمها.',
            '**التعلم**: بتفهم إزاي الكمبيوتر بيشتغل من جوه، وإزاي الـ compiler بيترجم.'
        ] },
        { t: 'h', x: '٢. Machine language و Virtual machine' },
        { t: 'p', x: 'الـ **Machine Language** هي الأصفار والواحدات اللي المعالج بيفهمها فعلاً. الـ **Assembly** هي نفس التعليمات بأسماء مقروءة، والـ assembler بيترجمها. و«الـ virtual machine» هنا معناها المستوى اللي البرنامج بيشتغل عليه من غير ما تعرف تفاصيل الهاردوير تحته.' },
        { t: 'h', x: '٣. تمثيل البيانات' },
        { t: 'ul', items: [
            '**Binary**: كل بت إما 0 أو 1. البايت ٨ بت.',
            '**Hexadecimal**: كل رقم hex بيمثل ٤ بت، فالـ byte = رقمين hex (مثلاً 10101111 = AF).',
            '**Signed integers**: أعلى بت هو بت الإشارة، والسالبة بتتخزن بطريقة two\'s complement.',
            '**Boolean algebra**: AND و OR و NOT و XOR، وهي أساس أوامر المقارنة بعدين.'
        ] },
        { t: 'note', tone: 'info', title: 'تحويل سريع', x: 'عشان تحول binary لـ hex: قسّم البتات مجموعات ٤ من اليمين. و 1111 = F و 1010 = A. الرقم 1010 1111 = AF.' }
    ],
    practical: [
        { t: 'h', x: 'أسئلة على الفصل ١' },
        { t: 'ol', items: [
            'حوّل ١١٠١ ١٠١٠ لـ hex (الإجابة: DA).',
            'حوّل ٣٩ لـ binary ثم لـ hex (100111 = 27h).',
            'احسب 25h + 1Ah بالـ hex (3Fh).',
            'مثّل -5 في بايت واحد بـ two\'s complement (1111 1011 = FBh).'
        ] }
    ],
    questions: [
        { q: 'إيه الفرق بين الـ assembly والـ machine language؟', a: 'الـ machine language أصفار وواحدات بس، والـ assembly نفس التعليمات لكن بأسماء ورموز مقروءة، والـ assembler بيترجمها لـ machine code.' },
        { q: 'كام بت في البايت، وكام رقم hex بيمثله؟', a: '٨ بت، ويمثله رقمان hex لأن كل رقم hex = ٤ بت.' },
        { q: 'إزاي الكمبيوتر بيخزن رقم سالب؟', a: 'بـ two\'s complement: بتقلب البتات وتضيف واحد. مثال -5 = 1111 1011.' },
        { q: 'اذكر سببين لدراسة الـ assembly.', a: 'الأداء العالي في الأجزاء الحرجة، والتعامل المباشر مع الهاردوير في الـ embedded systems والـ kernels (وأيضاً الهندسة العكسية).' }
    ],
    sources: 'المصادر: كتاب Assembly (Dr. Rasha Orban)، Chapter 1، ص ١١-٢٧.',
    next: 'asm-ch2'
};

LESSONS['asm-ch2'] = {
    subject: 'assembly', chapter: 'ch2', chapterName: 'Chapter 2: x86 Processor Architecture',
    title: 'الدرس ٢: معمارية المعالج x86',
    sub: 'Assembly · Chapter 2 · ص ٢٩-٣٦',
    intro: 'قبل ما تكتب تعليمة، لازم تعرف فين بتتحط. الدرس ده بيشرح مكونات المايكروكمبيوتر، دورة تنفيذ التعليمة، والـ registers.',
    blocks: [
        { t: 'key', x: 'البرنامج في الذاكرة، والمعالج بينفذ تعليمة تعليمة: fetch، decode، execute. والـ registers هي أسرع مكان لتخزين البيانات.' },
        { t: 'h', x: '١. مكونات المايكروكمبيوتر' },
        { t: 'ul', items: [
            '**CPU**: بينفذ التعليمات.',
            '**Memory (RAM)**: البرنامج والبيانات.',
            '**I/O devices**: شاشة، كيبورد، ديسك.',
            '**Bus**: الممر اللي بينقل البيانات بينهم.'
        ] },
        { t: 'h', x: '٢. Instruction Execution Cycle' },
        { t: 'ol', items: [
            '**Fetch**: المعالج بيقرأ التعليمة من الذاكرة عند عنوان IP/EIP.',
            '**Decode**: يفهم التعليمة إيه.',
            '**Fetch operands**: يجيب البيانات اللي التعليمة محتاجاها.',
            '**Execute**: ينفذ العملية ويحط الناتج.',
            '**Store**: يكتب الناتج في register أو memory.'
        ] },
        { t: 'h', x: '٣. الـ Registers الأساسية' },
        { t: 'ul', items: [
            '**EAX, EBX, ECX, EDX**: عامة، وكل واحد منهم له أجزاء ١٦ و٨ بت (AX/AH/AL...).',
            '**ESI, EDI**: عناوين وفهارس للسلاسل.',
            '**EBP, ESP**: للـ stack (frame pointer و stack pointer).',
            '**EIP**: عنوان التعليمة الجاية.',
            '**EFLAGS**: بتات الحالة (ZF, CF, SF, OF...).',
            '**CS, DS, SS, ES**: segment registers.'
        ] },
        { t: 'h', x: '٤. RISC و CISC' },
        { t: 'p', x: '**CISC** (زي x86) فيه تعليمات كتير ومعقدة ومتغيرة الطول. **RISC** تعليمات أقل وأبسط وثابتة الطول، وبيدي أداء أعلى مع pipeline منظم.' }
    ],
    practical: [
        { t: 'h', x: 'اتفرج على الـ registers بنفسك' },
        { t: 'ol', items: [
            'افتح إيموليتور 8086 أو افتح Debugger في Visual Studio.',
            'اكتب `mov eax, 12345678h` ونفّذ خطوة، وشوف EAX و AX و AH و AL اتقسموا إزاي.',
            'شوف EFLAGS قبل وبعد `add` ورقّم أي بت اتغير.'
        ] }
    ],
    questions: [
        { q: 'اذكر خطوات دورة تنفيذ التعليمة.', a: 'Fetch ثم Decode ثم جلب الـ operands ثم Execute ثم تخزين الناتج.' },
        { q: 'إيه وظيفة EIP؟', a: 'بيحمل عنوان التعليمة اللي جاية عشان المعالج يجيبها، وبيتغير تلقائياً بعد كل تعليمة.' },
        { q: 'لو EAX = 12345678h، إيه قيمة AX و AL؟', a: 'AX = 5678h (الـ ١٦ بت الأقل)، و AL = 78h (الـ ٨ بت الأقل).' },
        { q: 'إيه الفرق بين RISC و CISC؟', a: 'CISC تعليمات كتير معقدة ومتغيرة الطول زي x86، و RISC تعليمات بسيطة قليلة ثابتة الطول وبتناسب الـ pipeline.' }
    ],
    sources: 'المصادر: كتاب Assembly، Chapter 2، ص ٢٩-٣٦.',
    prev: 'asm-ch1',
    next: 'asm-ch3'
};

LESSONS['asm-ch3'] = {
    subject: 'assembly', chapter: 'ch3', chapterName: 'Chapter 3: Assembly Language Fundamentals',
    title: 'الدرس ٣: أساسيات لغة التجميع',
    sub: 'Assembly · Chapter 3 · ص ٣٨-٦٥',
    intro: 'هنا بتبدأ تكتب برنامج كامل: الثوابت، الـ directives، تعريف البيانات، والقيم الرمزية، وأخيراً شكل البرنامج اللي هتستخدمه طول السنة.',
    blocks: [
        { t: 'key', x: 'البرنامج بيتقسم لـ directives (بتوجه الـ assembler) و instructions (بتتحول لـ machine code). والقاعدة الذهبية: عرّف بياناتك في .data واكتب كودك في .code.' },
        { t: 'h', x: '١. الثوابت والرموز' },
        { t: 'ul', items: [
            '**Integer constants**: `25`, `0A3h` (hex بينتهي بـ h)، `1011b` (binary بينتهي بـ b).',
            '**Character constants**: `\'A\'` أو `\'ABC\'`.',
            '**Reserved words**: أسماء محجوزة للتعليمات والـ registers.',
            '**Identifiers**: أسماء انت بتختارها، من ١ لـ ٢٤٧ حرف، وتبدأ بحرف.'
        ] },
        { t: 'h', x: '٢. شكل البرنامج' },
        { t: 'code', x: '.386\n.model flat, stdcall\n.stack 4096\n\n.data\n    val1 DWORD 10\n    val2 DWORD 20\n    sum  DWORD ?\n\n.code\nmain PROC\n    mov eax, val1\n    add eax, val2\n    mov sum, eax\n    ret\nmain ENDP\nEND main' },
        { t: 'h', x: '٣. تعريف البيانات' },
        { t: 'ul', items: [
            '`BYTE` / `SBYTE`: ٨ بت. `WORD` / `SWORD`: ١٦ بت.',
            '`DWORD` / `SDWORD`: ٣٢ بت. `QWORD`: ٦٤ بت.',
            '`?` معناها غير مهيأة (uninitialized).',
            '**Little endian**: أقل بايت بيتخزن الأول في الذاكرة.',
            '`DUP` لتكرار القيم: `arr BYTE 5 DUP(0)`.'
        ] },
        { t: 'h', x: '٤. الثوابت الرمزية' },
        { t: 'code', x: 'COUNT = 5           ; ثابت، مينفعش يتغير\nROWS  EQU 10        ; نفس الفكرة\nmsg   TEXTEQU <"Hi">; نص\n\n; حجم مصفوفة بايتات = SIZEOF arr' },
        { t: 'h', x: '٥. COM و EXE' },
        { t: 'p', x: '**COM** برنامج صغير (أقل من ٦٤ كيلو) وبيتحمل في segment واحد. **EXE** أكبر وبيتحمل في segments منفصلة، وهو الشكل اللي بنستخدمه في الكورس.' }
    ],
    practical: [
        { t: 'h', x: 'أول برنامج كامل' },
        { t: 'ol', items: [
            'اكتب البرنامج اللي فوق في MASM أو Visual Studio (مشروع Empty Project + ملف .asm).',
            'عرّف مصفوفة: `arr DWORD 1,2,3,4,5` واطبع `LENGTHOF arr` و `SIZEOF arr` في الـ debugger.',
            'غيّر `val2` لرقم كبير وشوف الناتج في EAX.',
            'اعمل assemble وشوف الـ listing file عشان تفهم كل تعليمة بقت كام بايت.'
        ] }
    ],
    questions: [
        { q: 'إيه الفرق بين directive و instruction؟', a: 'الـ directive بتوجه الـ assembler نفسه (زي .data و .code) ومش بتتحول لتعليمة في المعالج، والـ instruction بتتحول لـ machine code وبتنفذ وقت التشغيل.' },
        { q: 'إيه معناها DWORD؟ وكام بايت؟', a: 'Double word = ٣٢ بت = ٤ بايت.' },
        { q: 'إيه الـ little endian؟', a: 'ترتيب تخزين البايتات بحيث أقل بايت (least significant) بيتخزن في العنوان الأصغر.' },
        { q: 'إزاي تعرّف مصفوفة ٥ بايتات كلها أصفار؟', a: '`arr BYTE 5 DUP(0)`.' },
        { q: 'إيه الفرق بين COM و EXE؟', a: 'COM حجمه أقل من ٦٤ كيلو وبيتحمل في segment واحد، و EXE أكبر وبيتحمل في segments منفصلة.' }
    ],
    sources: 'المصادر: كتاب Assembly، Chapter 3، ص ٣٨-٦٥.',
    prev: 'asm-ch2',
    next: 'asm-ch4'
};

LESSONS['asm-ch4'] = {
    subject: 'assembly', chapter: 'ch4', chapterName: 'Chapter 4: Data Transfers, Addressing, Arithmetic',
    title: 'الدرس ٤: نقل البيانات والعناوين والحساب',
    sub: 'Assembly · Chapter 4 · ص ٦٧-٩١',
    intro: 'أهم شابتر عملي في النص الأول: mov و add و sub، والـ operators اللي بتجيب عنوان وحجم المتغير، والـ addressing غير المباشر، والـ loop.',
    blocks: [
        { t: 'key', x: 'mov بتنقل، add و sub بتحسب، والـ flags بتتظبط لوحدها. والـ loop بتنقص CX وتقفز.' },
        { t: 'h', x: '١. نقل البيانات' },
        { t: 'code', x: 'mov  eax, 10        ; قيمة مباشرة\nmov  ebx, eax       ; من register\nmov  val, eax       ; من register للذاكرة\nmov  al, byteVal    ; حجمين متساويين\n\nmovzx eax, bl       ; zero extension\nmovsx eax, bl       ; sign extension\nxchg eax, ebx       ; تبديل' },
        { t: 'ul', items: [
            'مينفعش تنقل من ذاكرة لذاكرة مباشرة: لازم register في النص.',
            '`movzx` بتكمّل بالأصفار، و`movsx` بتكمّل ببت الإشارة.',
            '`LAHF` و`SAHF` بينقلوا بين الـ flags و الـ AH.'
        ] },
        { t: 'h', x: '٢. الجمع والطرح والـ flags' },
        { t: 'code', x: 'inc eax      ; +1\ndec ebx      ; -1\nadd eax, 5\nsub eax, ebx\nneg eax      ; يقلب الإشارة' },
        { t: 'ul', items: [
            '**ZF**: الناتج صفر. **SF**: الناتج سالب. **CF**: carry خارج الخانة. **OF**: overflow في الأرقام اللي ليها إشارة.',
            'الـ `neg` بتعمل two\'s complement، وبتظبط CF لو القيمة مش صفر.'
        ] },
        { t: 'h', x: '٣. Operators للعناوين والأحجام' },
        { t: 'ul', items: [
            '`OFFSET var` عنوان المتغير.',
            '`PTR` لتحديد الحجم: `mov BYTE PTR [esi], 0`.',
            '`TYPE` حجم النوع، `LENGTHOF` عدد العناصر، `SIZEOF` الحجم الكلي بالبايت.',
            '`LABEL` بيدي اسم تاني لنفس المكان بحجم مختلف.'
        ] },
        { t: 'h', x: '٤. الـ addressing غير المباشر والـ arrays' },
        { t: 'code', x: 'mov esi, OFFSET arr\nmov al, [esi]        ; أول عنصر\nmov al, [esi+1]      ; العنصر اللي بعده (indexed)\nmov al, arr[esi]     ; نفس المعنى' },
        { t: 'h', x: '٥. JMP و LOOP' },
        { t: 'code', x: '; جمع مصفوفة\nmov esi, OFFSET arr\nmov ecx, LENGTHOF arr\nmov eax, 0\nL1:\n    add eax, [esi]\n    add esi, 4\n    loop L1          ; ecx-- ولو مش صفر اقفز' },
        { t: 'note', tone: 'warn', title: 'غلطة شائعة', x: 'الـ `loop` بتستخدم ECX أوتوماتيك. لو جوّه الحلقة غيّرت ECX هتبوّظ العد. ولو عايز تحفظ ECX، ادفعه على الـ stack الأول.' }
    ],
    practical: [
        { t: 'h', x: 'أسئلة على الفصل ٤' },
        { t: 'ol', items: [
            'اكتب برنامج يجمع مصفوفة DWORD ويحط الناتج في EAX.',
            'انسخ نص من مصفوفة لمصفوفة تانية باستخدام loop و esi/edi.',
            'احسب `(val1 + val2) - val3` واتأكد من الناتج في الـ debugger.',
            'جرّب `mov BYTE PTR [esi], 5` على مصفوفة بايتات وشوف الذاكرة اتغيرت إزاي.'
        ] }
    ],
    questions: [
        { q: 'ليه مينفعش `mov val1, val2` (ذاكرة لذاكرة)؟', a: 'لأن الـ x86 مش بتدعم نقل مباشر من ذاكرة لذاكرة؛ لازم تعدي بـ register: `mov eax, val1` ثم `mov val2, eax`.' },
        { q: 'إيه الفرق بين movzx و movsx؟', a: 'movzx بتكمّل الخانات العليا بأصفار (unsigned)، و movsx بتكمّلها ببت الإشارة (signed).' },
        { q: 'إيه وظيفة OFFSET؟', a: 'بترجّع عنوان المتغير في الذاكرة، عشان تستخدمه مع register في الـ indirect addressing.' },
        { q: 'لو عندك `arr DWORD 1,2,3,4,5`، إيه LENGTHOF و SIZEOF؟', a: 'LENGTHOF = ٥ عناصر، و SIZEOF = ٢٠ بايت (٥ × ٤).' },
        { q: 'إيه اللي بتعمله تعليمة LOOP؟', a: 'بتنقص ECX واحد، ولو ECX مش صفر بتقفز للعنوان المحدد.' }
    ],
    sources: 'المصادر: كتاب Assembly، Chapter 4، ص ٦٧-٩١.',
    prev: 'asm-ch3',
    next: 'asm-ch5'
};

LESSONS['asm-ch5'] = {
    subject: 'assembly', chapter: 'ch5', chapterName: 'Chapter 5: Procedures',
    title: 'الدرس ٥: Procedures والـ Stack',
    sub: 'Assembly · Chapter 5 · ص ٩٤-١٠٦',
    intro: 'الـ procedures هي الدوال في الـ assembly، والـ stack هو الذاكرة اللي بتخلي call و ret يشتغلوا. الدرس ده أساس كل حاجة بعدين.',
    blocks: [
        { t: 'key', x: 'الـ stack LIFO: آخر حاجة دخلت أول حاجة تخرج. call بتحط عنوان الرجوع على الـ stack، و ret بتشيله وترجع.' },
        { t: 'h', x: '١. عمليات الـ stack' },
        { t: 'ul', items: [
            '`PUSH val`: ESP ينقص وبيتخزن.',
            '`POP reg`: القيمة تطلع و ESP يزيد.',
            '`PUSHFD` / `POPFD`: حفظ واسترجاع الـ flags.',
            '`PUSHAD` / `POPAD`: حفظ كل الـ registers العامة.'
        ] },
        { t: 'h', x: '٢. إنشاء procedure' },
        { t: 'code', x: 'SumArray PROC\n    ; المدخل: ESI = العنوان، ECX = العدد\n    ; المخرج: EAX = المجموع\n    mov eax, 0\nL1:\n    add eax, [esi]\n    add esi, 4\n    loop L1\n    ret\nSumArray ENDP\n\n; النداء\nmov esi, OFFSET arr\nmov ecx, LENGTHOF arr\ncall SumArray' },
        { t: 'h', x: '٣. Nested calls و Labels' },
        { t: 'ul', items: [
            'الـ procedure تقدر تنادي procedure تانية، والـ stack بيكبر مع كل call.',
            '**Local label**: بيبدأ بنقطة أو جوه الـ PROC وبيبقى خاص بيه.',
            '**Global label**: متاح في كل البرنامج.',
            'علّق على كل procedure: المدخلات، المخرجات، والـ registers اللي بتتغير.'
        ] },
        { t: 'h', x: '٤. مكتبات جاهزة' },
        { t: 'p', x: 'Irvine32 library فيها `WriteString` و`WriteInt` و`ReadInt` و`Crlf`، وبتوفر وقت كبير في الطباعة والقراءة. بتربطها بـ `INCLUDE Irvine32.inc`.' }
    ],
    practical: [
        { t: 'h', x: 'أسئلة على الفصل ٥' },
        { t: 'ol', items: [
            'اكتب procedure اسمها `MaxArray` بترجّع أكبر عنصر في مصفوفة DWORD.',
            'استخدم `push` و`pop` جوه الـ procedure عشان تحافظ على الـ registers اللي بتستخدمها.',
            'نادي الـ procedure مرتين على مصفوفتين مختلفتين واطبع الناتج بـ WriteInt.',
            'جرّب تنسى `ret` وشوف البرنامج هيعمل إيه (ده بيوضحلك دور الـ stack).'
        ] }
    ],
    questions: [
        { q: 'إيه اللي بيحصل في الـ stack عند call؟', a: 'عنوان التعليمة اللي بعد الـ call بيتحط على الـ stack (push)، وESP ينقص، وبعدين التنفيذ يروح للـ procedure.' },
        { q: 'إيه وظيفة ret؟', a: 'بتشيل عنوان الرجوع من الـ stack (pop) وتقفز له، فيرجع التنفيذ للي بعد الـ call.' },
        { q: 'ليه بنعمل push للـ registers في أول الـ procedure؟', a: 'عشان نحافظ على قيمها للمستدعي، ونرجّعها بـ pop قبل الـ ret.' },
        { q: 'إيه الفرق بين local و global label؟', a: 'الـ local label مجاله محدد (جوه الـ procedure) ومينفعش يتنادي من بره، والـ global متاح في كل البرنامج.' }
    ],
    sources: 'المصادر: كتاب Assembly، Chapter 5، ص ٩٤-١٠٦.',
    prev: 'asm-ch4',
    next: 'asm-ch6'
};

LESSONS['asm-ch6'] = {
    subject: 'assembly', chapter: 'ch6', chapterName: 'Chapter 6: Conditional Processing',
    title: 'الدرس ٦: المعالجة الشرطية',
    sub: 'Assembly · Chapter 6 · ص ١٠٩-١٣٠',
    intro: 'الشابتر ده هو الـ if و while في الـ assembly: أوامر منطقية، مقارنة، وقفزات شرطية، وهياكل تحكم.',
    blocks: [
        { t: 'key', x: 'CMP بتقارن من غير ما تغيّر القيم، والقفزة الشرطية بتقرأ الـ flags. اختار القفزة الصح: signed ولا unsigned.' },
        { t: 'h', x: '١. أوامر منطقية' },
        { t: 'ul', items: [
            '`AND`: بتصفّر بتات، ومفيدة في الـ masking.',
            '`OR`: بتشغّل بتات. `XOR`: بتقلب بتات، و`xor eax, eax` بتصفّر الـ register بسرعة.',
            '`NOT`: بتقلب كل البتات.',
            '`TEST`: زي AND بس من غير ما تخزن الناتج، بتظبط الـ flags بس.',
            '`BT`: بتختبر بت واحد وتحطه في CF.'
        ] },
        { t: 'h', x: '٢. المقارنة والقفزات' },
        { t: 'code', x: 'cmp eax, ebx\nje  equal      ; متساويين\njne notequal\njg  greater    ; signed: eax > ebx\njl  less       ; signed: eax < ebx\nja  above      ; unsigned: eax > ebx\njb  below      ; unsigned: eax < ebx' },
        { t: 'note', tone: 'warn', title: 'signed ولا unsigned؟', x: 'JG/JL/JGE/JLE للأرقام اللي ليها إشارة. JA/JB/JAE/JBE لغير الموقعة. لو استخدمت الغلط، المقارنة بتطلع صح في حالة وتغلط في التانية.' },
        { t: 'h', x: '٣. حلقات شرطية' },
        { t: 'ul', items: [
            '`LOOPZ` / `LOOPE`: بتقفز لو ECX مش صفر و ZF = 1.',
            '`LOOPNZ` / `LOOPNE`: بتقفز لو ECX مش صفر و ZF = 0.',
            'مفيدة في البحث عن عنصر أو مقارنة نصين.'
        ] },
        { t: 'h', x: '٤. هياكل التحكم' },
        { t: 'code', x: '; if (eax > ebx) max = eax\n    cmp eax, ebx\n    jle skip\n    mov max, eax\nskip:\n\n; while (ecx > 0)\nW1:\n    cmp ecx, 0\n    jle done\n    dec ecx\n    jmp W1\ndone:' },
        { t: 'p', x: 'MASM كمان بتديك `.IF` و`.WHILE` و`.REPEAT` كـ directives، وبتتترجم لنفس القفزات لكن بشكل أقرب للغات العالية.' }
    ],
    practical: [
        { t: 'h', x: 'أسئلة على الفصل ٦' },
        { t: 'ol', items: [
            'اكتب كود يقارن رقمين ويطبع الأكبر.',
            'استخدم TEST عشان تعرف لو رقم فردي أو زوجي (`test al, 1`).',
            'اكتب حلقة تبحث عن أول عنصر يساوي صفر في مصفوفة باستخدام LOOPNZ.',
            'اكتب نفس المنطق بـ .IF و .WHILE وقارن الكود.'
        ] }
    ],
    questions: [
        { q: 'إيه الفرق بين CMP و TEST؟', a: 'CMP بتطرح operand من التاني عشان تظبط الـ flags للمقارنة، و TEST بتعمل AND من غير تخزين الناتج عشان تختبر بتات معينة.' },
        { q: 'إزاي تعرف لو رقم فردي؟', a: 'بـ `test al, 1` وبعدها `jnz` (لو ZF = 0 يبقى أقل بت = 1 يعني فردي).' },
        { q: 'إيه الفرق بين JG و JA؟', a: 'JG للأرقام اللي ليها إشارة، و JA لغير الموقعة.' },
        { q: 'إيه وظيفة LOOPNZ؟', a: 'بتنقص ECX، ولو ECX مش صفر و ZF = 0 بتقفز. يعني بتكمل الحلقة طول ما مفيش تساوي.' },
        { q: 'إزاي تصفّر register بأسرع طريقة؟', a: 'بـ `xor eax, eax`، لأن XOR مع نفسها بيطلع صفر وبياخد تعليمة واحدة.' }
    ],
    sources: 'المصادر: كتاب Assembly، Chapter 6، ص ١٠٩-١٣٠.',
    prev: 'asm-ch5',
    next: 'asm-ch7'
};

LESSONS['asm-ch7'] = {
    subject: 'assembly', chapter: 'ch7', chapterName: 'Chapter 7: Integer Arithmetic (ص ١٣٢-١٣٦)',
    title: 'الدرس ٧: الإزاحة والدوران',
    sub: 'Assembly · Chapter 7 · ص ١٣٢-١٣٦',
    intro: 'آخر جزء في المقرر لحد ص ١٣٦: الإزاحة المنطقية والحسابية والدوران. الضرب والقسمة بعد ص ١٣٦ بره المقرر.',
    blocks: [
        { t: 'key', x: 'SHL بتضرب في ٢ لكل إزاحة، SHR بتقسم على ٢، SAR بتقسم صح على الأرقام السالبة، والـ rotate بيلف البتات.' },
        { t: 'h', x: '١. Logical shift' },
        { t: 'ul', items: [
            '**SHL**: إزاحة لليسار، أصفار على اليمين، آخر بت خارج بيتحط في CF.',
            '**SHR**: إزاحة لليمين، أصفار على الشمال.',
            '`shl eax, 1` = ×2، و`shl eax, 2` = ×4.'
        ] },
        { t: 'h', x: '٢. Arithmetic shift' },
        { t: 'ul', items: [
            '**SAL** زي SHL بالظبط.',
            '**SAR** بتحافظ على بت الإشارة، فبتقسم الأرقام السالبة صح.',
            'مثال: -8 >> 1 بـ SAR = -4، لكن بـ SHR هتطلع رقم كبير غلط.'
        ] },
        { t: 'h', x: '٣. الدوران' },
        { t: 'ul', items: [
            '**ROL / ROR**: البت اللي بيطلع من ناحية بيدخل من الناحية التانية.',
            '**RCL / RCR**: الـ CF داخل في اللفة.',
            'الدوران مفيد في فحص البتات والتشفير.'
        ] },
        { t: 'code', x: 'mov al, 5        ; 00000101\nshl al, 1        ; 00001010 = 10\nsar al, 2        ; 00000010 = 2\n\nmov al, 10000001b\nrol al, 1        ; 00000011 (البت الأعلى رجع للأقل)' }
    ],
    practical: [
        { t: 'h', x: 'جرّب في الإيموليتور' },
        { t: 'ol', items: [
            'اضرب ٧ × ٤ بالإزاحة بس، وتأكد إن الناتج ٢٨.',
            'اقسم -٨ على ٢ بـ SAR وبـ SHR وقارن الناتجين.',
            'لف بايت 8 مرات بـ ROL واتأكد إنها رجعت لقيمتها الأصلية.'
        ] }
    ],
    questions: [
        { q: 'إزاحة لليسار مرتين بتعمل إيه؟', a: 'بتضرب القيمة في ٤.' },
        { q: 'إيه الفرق بين SHR و SAR؟', a: 'SHR بتحط صفر في البت الأعلى فبتغلط مع السالب، SAR بتحافظ على بت الإشارة فبتقسم صح.' },
        { q: 'إيه الفرق بين SHL و ROL؟', a: 'SHL البتات الخارجة بتضيع، ROL بتلف فالبت الخارج بيدخل من الناحية التانية.' },
        { q: 'إيه وظيفة RCL؟', a: 'زي ROL بس الـ carry flag داخل في اللفة، فبتلف ٩ بت بدل ٨.' }
    ],
    sources: 'المصادر: كتاب Assembly، Chapter 7، ص ١٣٢-١٣٦ (نهاية المقرر).',
    prev: 'asm-ch6'
};

/* ================= Web: Dr Heba, chapters 1-6 ================= */

LESSONS['web-c1'] = {
    subject: 'web', chapter: 'ch1', chapterName: 'Chapter 1: HTML5 Introduction',
    title: 'الدرس ١: مقدمة HTML5',
    sub: 'Web · Ch1 · سلايدات د. هبة L1',
    intro: 'أول محاضرة عند د. هبة عن HTML5: الصفحة بتتبني إزاي، وشكل المستند، والـ tags الأساسية.',
    blocks: [
        { t: 'key', x: 'HTML هي لغة توصيف بتوصف تركيب الصفحة بالـ tags. المتصفح مبيظهرش الـ tags، بيستخدمها عشان يعرض المحتوى.' },
        { t: 'h', x: '١. يعني إيه HTML' },
        { t: 'ul', items: [
            'HTML = **Hyper Text Markup Language**.',
            '**Hypertext**: نص فيه لينكات لنصوص تانية.',
            '**Markup language**: لغة بتحدد شكل وتنسيق النص، والكود اللي بيحدد ده اسمه **tags**.',
            'بتوصف **تركيب** الصفحة (structure)، مش شكلها النهائي.'
        ] },
        { t: 'h', x: '٢. أول مستند' },
        { t: 'code', x: '<!DOCTYPE html>\n<html>\n<head>\n  <title>Page Title</title>\n</head>\n<body>\n  <h1>My First Heading</h1>\n  <p>My first paragraph.</p>\n</body>\n</html>' },
        { t: 'ul', items: [
            '`<!DOCTYPE html>`: بتقول للمتصفح إن المستند HTML5.',
            '`<html>`: العنصر الجذر.',
            '`<head>`: معلومات عن الصفحة (مش بتظهر).',
            '`<title>`: عنوان الصفحة في التاب.',
            '`<body>`: المحتوى اللي بيتعرض.',
            '`<h1>`: عنوان كبير، و`<p>`: فقرة.'
        ] },
        { t: 'h', x: '٣. قواعد الـ tags' },
        { t: 'ul', items: [
            'معظم الـ tags بتيجي زوج: فتح `<p>` وقفل `</p>`.',
            'بعضها self-closing زي `<br>` و`<img>`.',
            'الـ attributes بتتكتب جوه الـ tag: `<a href="page.html">`.',
            'الـ tags بتتقفل بترتيب عكسي (nested صح).'
        ] },
        { t: 'note', tone: 'info', title: 'امتحان', x: 'سؤال متكرر: إيه الفرق بين الـ head والـ body؟ الـ head فيه معلومات عن المستند (title, meta) ومبيتعرضش، والـ body هو المحتوى الظاهر.' }
    ],
    practical: [
        { t: 'h', x: 'صفحتك الأولى' },
        { t: 'ol', items: [
            'اعمل ملف `index.html` والصق الكود اللي فوق.',
            'افتحه في المتصفح (دبل كليك).',
            'غيّر الـ title وشوفه في تاب المتصفح.',
            'ضيف `<h2>` و`<p>` تانيين وشوف الفرق في الحجم.'
        ] }
    ],
    questions: [
        { q: 'إيه وظيفة <!DOCTYPE html>؟', a: 'بتحدد إن المستند HTML5 عشان المتصفح يعرضه بالوضع القياسي (standards mode).' },
        { q: 'إيه الفرق بين <head> و <body>؟', a: 'الـ head فيه معلومات عن المستند زي title و meta ومش بيتعرض، والـ body فيه المحتوى اللي المستخدم بيشوفه.' },
        { q: 'إيه معنى markup language؟', a: 'لغة بتستخدم tags لتحديد تركيب النص وتنسيقه، زي HTML.' },
        { q: 'إيه الـ element؟', a: 'العنصر الكامل: tag الفتح + المحتوى + tag القفل، زي `<p>text</p>`.' }
    ],
    sources: 'المصادر: Web Programming L1.pdf (Dr Heba Khalil) - HTML5 Introduction.',
    next: 'web-c2'
};

LESSONS['web-c2'] = {
    subject: 'web', chapter: 'ch2', chapterName: 'Chapter 2: HTML5 Styling and Text',
    title: 'الدرس ٢: تنسيق النص في HTML5',
    sub: 'Web · Ch2 · سلايدات د. هبة L2',
    intro: 'المحاضرة التانية: إزاي تغيّر شكل النص بالـ style attribute، وعناصر التنسيق اللي HTML بتوفرها.',
    blocks: [
        { t: 'key', x: 'الـ style attribute بياخد property:value، وده أول لقاء بينك وبين CSS جوه HTML.' },
        { t: 'h', x: '١. style attribute' },
        { t: 'code', x: '<h1 style="color:blue;">عنوان أزرق</h1>\n<p style="font-family:Arial;">نص بخط Arial</p>\n<p style="font-size:20px;">نص أكبر</p>\n<p style="text-align:center;">نص في النص</p>' },
        { t: 'ul', items: [
            'الصيغة: `<tagname style="property:value;">`.',
            '`font-family` للخط، `font-size` للحجم، `text-align` للمحاذاة، `color` للون.'
        ] },
        { t: 'h', x: '٢. عناصر التنسيق' },
        { t: 'ul', items: [
            '`<b>` عريض، `<strong>` مهم (ومعناه أقوى للـ SEO والـ screen readers).',
            '`<i>` مائل، `<em>` تأكيد.',
            '`<mark>` مظلل، `<small>` أصغر.',
            '`<del>` مشطوب، `<ins>` مضاف تحته خط.',
            '`<sub>` تحت السطر، `<sup>` فوق السطر.'
        ] },
        { t: 'h', x: '٣. التعليقات' },
        { t: 'code', x: '<!-- ده تعليق مش بيتعرض -->' },
        { t: 'note', tone: 'warn', title: 'فرق مهم', x: '`<b>` و`<i>` بيغيّروا الشكل بس، أما `<strong>` و`<em>` فبيدّوا معنى (semantic)، وده اللي بيتفضل في HTML5.' }
    ],
    practical: [
        { t: 'h', x: 'صفحة فيها كل أنواع التنسيق' },
        { t: 'ol', items: [
            'اعمل صفحة فيها عنوان ملوّن ومحاذي في النص.',
            'استخدم strong و em و mark و del و sub و sup في جملة واحدة.',
            'جرّب تغيّر font-family لـ "Tahoma" وشوف الفرق.',
            'ضيف تعليق في الكود واتأكد إنه مش بيظهر في الصفحة.'
        ] }
    ],
    questions: [
        { q: 'إيه صيغة الـ style attribute؟', a: '`style="property:value;"` جوه tag الفتح، زي `<p style="color:red;">`.' },
        { q: 'إيه الفرق بين b و strong؟', a: 'الاتنين بيعرضوا عريض، لكن strong بيدّي معنى أهمية (semantic) وده الأفضل في HTML5.' },
        { q: 'إزاي تحاذي نص في النص؟', a: 'بـ `style="text-align:center;"` على العنصر.' },
        { q: 'إزاي تكتب تعليق في HTML؟', a: 'بين `<!--` و`-->`.' }
    ],
    sources: 'المصادر: Web Programming L2.pdf (Dr Heba Khalil) - HTML5 styling and formatting.',
    prev: 'web-c1',
    next: 'web-c3'
};

LESSONS['web-c3'] = {
    subject: 'web', chapter: 'ch3', chapterName: 'Chapter 3: CSS',
    title: 'الدرس ٣: مقدمة CSS',
    sub: 'Web · Ch3 · سلايدات د. هبة L3',
    intro: 'CSS هي اللي بتخلي الصفحة تبان حلوة. المحاضرة دي بتشرح الطرق التلاتة لإضافة الـ CSS والـ selectors الأساسية.',
    blocks: [
        { t: 'key', x: 'CSS = Cascading Style Sheets، وبتوصف إزاي العناصر تتعرض. بتتضاف بثلاث طرق: inline، internal، external، والأخير هو الأفضل.' },
        { t: 'h', x: '١. الطرق التلاتة' },
        { t: 'code', x: '<!-- inline -->\n<h1 style="color:blue;">Blue</h1>\n\n<!-- internal -->\n<head>\n  <style>\n    body { background-color: powderblue; }\n    h1   { color: blue; }\n    p    { color: red; }\n  </style>\n</head>\n\n<!-- external -->\n<link rel="stylesheet" href="style.css">' },
        { t: 'h', x: '٢. Selectors' },
        { t: 'ul', items: [
            '**element**: `p { ... }` لكل الفقرات.',
            '**id**: `#main { ... }` لعنصر واحد بس (`id="main"`).',
            '**class**: `.note { ... }` لمجموعة عناصر (`class="note"`).',
            'الـ id فريد في الصفحة، والـ class بيتكرر.'
        ] },
        { t: 'h', x: '٣. خصائص أساسية' },
        { t: 'code', x: 'p {\n  color: #333;\n  background-color: #f5f5f5;\n  border: 1px solid #ccc;\n  padding: 10px;\n  margin: 20px;\n  font-family: Arial, sans-serif;\n  font-size: 16px;\n}' },
        { t: 'ul', items: [
            '`padding`: مسافة جوه العنصر. `margin`: مسافة بره العنصر.',
            '`border`: الحدود. `background-color`: لون الخلفية.',
            '**Cascading**: لو أكتر من قاعدة بتأثر على نفس العنصر، اللي أقرب/أخص بيكسب (inline > internal > external في الأولوية).'
        ] }
    ],
    practical: [
        { t: 'h', x: 'جرّب الثلاث طرق' },
        { t: 'ol', items: [
            'اعمل صفحة فيها ٣ فقرات، لوّن واحدة inline وواحدة بـ class وواحدة بـ id.',
            'انقل كل الـ CSS لملف خارجي `style.css` واربطه بـ `<link>`.',
            'غيّر `padding` من ١٠ لـ ٣٠ وشوف الفرق.',
            'جرّب تحط نفس الخاصية inline و في الملف وشوف مين بيكسب.'
        ] }
    ],
    questions: [
        { q: 'اذكر الطرق التلاتة لإضافة CSS.', a: 'inline بالـ style attribute، internal بـ <style> في الـ head، external بملف CSS منفصل بـ <link>.' },
        { q: 'إيه الفرق بين id و class؟', a: 'الـ id فريد لعنصر واحد في الصفحة وبيتكتب #name، والـ class بيتكرر على أكتر من عنصر وبيتكتب .name.' },
        { q: 'إيه الفرق بين padding و margin؟', a: 'padding مسافة داخل العنصر بين المحتوى والحدود، و margin مسافة خارج العنصر بينه وبين العناصر التانية.' },
        { q: 'إيه معنى Cascading؟', a: 'إن القواعد بتتطبق بترتيب أولويات، فالأخص أو الأقرب للعنصر بيكسب لو حصل تعارض.' }
    ],
    sources: 'المصادر: Web Programming L3.pdf (Dr Heba Khalil) - CSS.',
    prev: 'web-c2',
    next: 'web-c4'
};

LESSONS['web-c4'] = {
    subject: 'web', chapter: 'ch4', chapterName: 'Chapter 4: Lists and Block Elements',
    title: 'الدرس ٤: القوائم و Block و Inline',
    sub: 'Web · Ch4 · سلايدات د. هبة L4',
    intro: 'المحاضرة الرابعة عن القوائم وأنواع العناصر: block و inline، والفرق بينهم بيحدد شكل الصفحة.',
    blocks: [
        { t: 'key', x: 'ul للقوائم غير المرتبة، ol للمرتبة، وكل عنصر جواها li. والـ block بياخد سطر لوحده، والـ inline بيكمل في نفس السطر.' },
        { t: 'h', x: '١. القوائم' },
        { t: 'code', x: '<ul>\n  <li>Coffee</li>\n  <li>Tea</li>\n</ul>\n\n<ol type="A">\n  <li>First</li>\n  <li>Second</li>\n</ol>\n\n<dl>\n  <dt>HTML</dt><dd>لغة توصيف</dd>\n</dl>' },
        { t: 'ul', items: [
            '`<ul>`: نقاط. وتقدر تغيّر شكلها بـ `list-style-type`.',
            '`<ol>`: أرقام، و`type` بتغيّر الشكل (1, A, a, I, i).',
            '`<dl>`: قائمة تعريف (dt و dd).',
            'القوائم بتتداخل: ul جوه li.'
        ] },
        { t: 'h', x: '٢. Block و Inline' },
        { t: 'ul', items: [
            '**Block**: بيبدأ سطر جديد وبياخد العرض كله. زي `div`, `p`, `h1`, `ul`, `form`.',
            '**Inline**: بيكمل في نفس السطر وبعرض محتواه بس. زي `span`, `a`, `b`, `img`.',
            '`<div>` حاوية block، و`<span>` حاوية inline.',
            'الـ display ممكن يتغير بالـ CSS: `display: block` أو `inline` أو `inline-block`.'
        ] },
        { t: 'note', tone: 'info', title: 'سؤال متكرر', x: 'لو عايز تحط لون خلفية على جزء صغير من سطر، استخدم span. لو عايز تعمل قسم كامل بعرض الصفحة، استخدم div.' }
    ],
    practical: [
        { t: 'h', x: 'صفحة فيها القوائم' },
        { t: 'ol', items: [
            'اعمل قائمة غير مرتبة فيها ٣ مواد، وقائمة مرتبة بنوع A فيها ٣ شابترات.',
            'حط div حوالين كل قسم ولوّنه بخلفية مختلفة.',
            'حط span جوه فقرة وغيّر لونه عشان تشوف الفرق عن div.',
            'جرّب `display: inline-block` على li وشوف القائمة بقت إزاي.'
        ] }
    ],
    questions: [
        { q: 'إيه الفرق بين ul و ol؟', a: 'ul قائمة غير مرتبة بتظهر بنقاط، و ol قائمة مرتبة بتظهر بأرقام أو حروف حسب الـ type.' },
        { q: 'اذكر مثالين لعناصر block ومثالين لعناصر inline.', a: 'block: div و p. inline: span و a.' },
        { q: 'إيه الفرق بين div و span؟', a: 'div حاوية block بتاخد سطر كامل، و span حاوية inline بتاخد عرض محتواها بس.' },
        { q: 'إزاي تغيّر شكل نقاط القائمة؟', a: 'بـ CSS: `list-style-type: square;` أو `none`.' }
    ],
    sources: 'المصادر: Web Programming L4.pdf (Dr Heba Khalil) - Lists and block/inline elements.',
    prev: 'web-c3',
    next: 'web-c5'
};

LESSONS['web-c5'] = {
    subject: 'web', chapter: 'ch5', chapterName: 'Chapter 5: HTML Forms',
    title: 'الدرس ٥: الفورمز',
    sub: 'Web · Ch5 · سلايدات د. هبة L5',
    intro: 'المحاضرة الخامسة عن الـ forms: إزاي تجمع بيانات من المستخدم وتبعتها للسيرفر، والفرق بين GET و POST.',
    blocks: [
        { t: 'key', x: 'الفورم بيتبعت للسيرفر بـ action (فين) و method (إزاي: GET أو POST). وكل input لازم يكون له name وإلا مش هيتبعت.' },
        { t: 'h', x: '١. action و method' },
        { t: 'code', x: '<form action="action_page.php" method="post">\n  <label for="fn">First name</label>\n  <input type="text" id="fn" name="firstname">\n\n  <label for="ln">Last name</label>\n  <input type="text" id="ln" name="lastname">\n\n  <input type="submit" value="Send">\n</form>' },
        { t: 'ul', items: [
            '`action`: الصفحة اللي هتستقبل البيانات. لو مش موجودة، الفورم بيبعت لنفس الصفحة.',
            '`method="get"`: البيانات بتظهر في الـ URL: `action_page.php?firstname=Mickey&lastname=Mouse`.',
            '`method="post"`: البيانات بتبعت في الـ body ومش بتظهر في الـ URL.'
        ] },
        { t: 'h', x: '٢. GET ولا POST' },
        { t: 'ul', items: [
            '**GET**: افتراضي، مناسب للبيانات القصيرة غير الحساسة، وله حد أقصى للحجم.',
            '**POST**: للبيانات الحساسة أو الكبيرة، مفيش حد لحجمه، ومش بيظهر في الـ URL.',
            'مينفعش تستخدم GET في كلمة سر أو بيانات شخصية.'
        ] },
        { t: 'h', x: '٣. أنواع الـ input' },
        { t: 'ul', items: [
            '`text`, `password`, `email`, `number`, `date`.',
            '`radio` (اختيار واحد، بنفس الـ name)، `checkbox` (اختيار متعدد).',
            '`submit` و`reset` و`file`.',
            '`required` و`placeholder` و`maxlength` للتحقق السريع.'
        ] },
        { t: 'note', tone: 'warn', title: 'لو نسيت name', x: 'أي input من غير `name` مش هيتبعت للسيرفر خالص، حتى لو المستخدم كتب فيه. ده أشهر خطأ في العملي.' }
    ],
    practical: [
        { t: 'h', x: 'فورم تسجيل' },
        { t: 'ol', items: [
            'اعمل فورم فيه: الاسم، الإيميل، كلمة السر، وتاريخ الميلاد.',
            'خليه يبعت بـ POST لصفحة `action_page.php`.',
            'ضيف radio للجنس و checkbox للمواد اللي بيحبها.',
            'جرّب تحوّل الـ method لـ GET وابعت، وشوف البيانات ظهرت في الـ URL إزاي.'
        ] }
    ],
    questions: [
        { q: 'إيه وظيفة الـ action attribute؟', a: 'بتحدد الصفحة اللي هتستقبل بيانات الفورم عند الإرسال.' },
        { q: 'إمتى تستخدم POST بدل GET؟', a: 'لما البيانات حساسة أو كبيرة، لأن POST مش بيظهر البيانات في الـ URL ومفيش حد لحجمه.' },
        { q: 'إيه اللي يحصل لو الـ input مالوش name؟', a: 'قيمته مش بتتبعت للسيرفر خالص.' },
        { q: 'إزاي تعمل radio group بحيث يختار واحد بس؟', a: 'كل الـ radio inputs يكون لهم نفس الـ `name`.' }
    ],
    sources: 'المصادر: Web Programming L5.pdf (Dr Heba Khalil) - HTML forms.',
    prev: 'web-c4',
    next: 'web-c6'
};

LESSONS['web-c6'] = {
    subject: 'web', chapter: 'ch6', chapterName: 'Chapter 6: JavaScript',
    title: 'الدرس ٦: JavaScript',
    sub: 'Web · Ch6 · سلايدات د. هبة L6',
    intro: 'آخر محاضرة في النطاق: JavaScript، اللي بتخلي الصفحة تتفاعل مع المستخدم من غير ما تعمل reload.',
    blocks: [
        { t: 'key', x: 'JavaScript بتشتغل في المتصفح (client-side) وبتتعامل مع الـ DOM. الفرق عن أي كود سيرفر إن المستخدم بيشوف الكود.' },
        { t: 'h', x: '١. الأساسيات' },
        { t: 'code', x: 'let x = 5;          // متغير\nconst y = 10;       // ثابت\nlet arr = [1, 2, 3];\nlet obj = { name: "Ahmed", age: 19 };\n\nfunction add(a, b) { return a + b; }\nconst mul = (a, b) => a * b;' },
        { t: 'h', x: '٢. الـ DOM والأحداث' },
        { t: 'code', x: 'document.getElementById("out").textContent = "Hello";\n\ndocument.querySelector("#btn").addEventListener("click", () => {\n  alert("clicked");\n});\n\nlet input = document.querySelector("input").value;' },
        { t: 'h', x: '٣. التحقق من المدخلات' },
        { t: 'code', x: 'function validateForm() {\n  const name = document.getElementById("name").value.trim();\n  if (name === "") {\n    alert("الاسم مطلوب");\n    return false;\n  }\n  return true;\n}' },
        { t: 'note', tone: 'info', title: 'أشهر فرق في الامتحان', x: 'JavaScript client-side والمستخدم بيشوف الكود، فأي تحقق فيها مش أمان كافي. لازم تحقق تاني على السيرفر.' }
    ],
    practical: [
        { t: 'h', x: 'صفحة تحقق بسيطة' },
        { t: 'code', x: '<!DOCTYPE html>\n<html>\n<body>\n<input id="name" placeholder="اسمك">\n<button id="btn">تحقق</button>\n<p id="out"></p>\n\n<script>\ndocument.getElementById("btn").addEventListener("click", function () {\n  const v = document.getElementById("name").value.trim();\n  const out = document.getElementById("out");\n  if (v === "") {\n    out.textContent = "الاسم مطلوب";\n    out.style.color = "red";\n  } else if (v.length < 3) {\n    out.textContent = "الاسم قصير";\n  } else {\n    out.textContent = "أهلاً " + v;\n    out.style.color = "green";\n  }\n});\n</script>\n</body>\n</html>' },
        { t: 'ul', items: [
            'افتح الملف في المتصفح وجرب اسم فاضي وقصير وصح.',
            'الـ addEventListener بيربط الحدث بالزرار من غير onclick في الـ HTML.',
            'نفس التحقق لازم يتكرر على السيرفر.'
        ] }
    ],
    questions: [
        { q: 'إيه الفرق بين let و const؟', a: 'let متغير ممكن تغيّر قيمته، و const ثابت مينفعش تعيد تعيينه.' },
        { q: 'إزاي تربط حدث click بزرار؟', a: 'بـ addEventListener على العنصر، أو بخاصية onclick في الـ HTML.' },
        { q: 'ليه التحقق بـ JavaScript لوحده مش كافي؟', a: 'لأن المستخدم يقدر يعدّل الكود أو يبعت الطلب مباشرة، فلازم تحقق على السيرفر كمان.' },
        { q: 'إيه وظيفة textContent؟', a: 'بتقرأ أو تغيّر النص جوه عنصر كبيانات نصية مش HTML، فبتحمي من XSS.' },
        { q: 'إيه الـ DOM؟', a: 'تمثيل الصفحة على شكل شجرة عناصر، و JavaScript بتتعامل معاه لتغيير المحتوى والشكل.' }
    ],
    sources: 'المصادر: Web Programming L6.pdf (Dr Heba Khalil) - JavaScript.',
    prev: 'web-c5'
};
;

/* ==== exams.js ==== */
/* Real exam questions, keyed by lesson id. src = paper name, mine = answer written by us (no official key). */
var EXAM_QUESTIONS = {

'db-ch1-l2': [
 { src: 'نهائي ٢٠٢٥ (اللي اتسرب)', mine: true,
   q: 'اذكر المستويات التلاتة لمعمارية الـ DBMS schema (three levels of DBMS schema architecture).',
   a: '١) **Internal / Physical level**: إزاي البيانات متخزنة فعلياً على الديسك (ملفات، indexes). ٢) **Conceptual / Logical level**: الجداول والعلاقات والـ constraints اللي مصمم الداتابيز بيشوفها. ٣) **External / View level**: الـ views اللي كل مستخدم أو تطبيق بيشوفها. والفصل بينهم اسمه data independence.' }
],

'db-ch1-l3': [
 { src: 'نهائي ٢٠٢٤ (د. شيماء طلعت و د. منى عرفة)', mine: true,
   q: 'Which of the following is not a DDL command?\na. TRUNCATE   b. UPDATE   c. CREATE   d. ALTER',
   a: 'الإجابة: **b. UPDATE**. لأن UPDATE من أوامر DML بتعدل بيانات، أما TRUNCATE و CREATE و ALTER فبيغيروا تركيب الجدول نفسه.' },
 { src: 'نهائي ٢٠٢٤ (د. شيماء طلعت و د. منى عرفة)', mine: true,
   q: 'Which command is used to change the definition of a table in SQL?\na. CREATE   b. UPDATE   c. SELECT   d. ALTER',
   a: 'الإجابة: **d. ALTER**. بتضيف عمود أو تغيّر نوعه أو تحذف عمود، وده تغيير في تعريف الجدول (DDL).' },
 { src: 'نهائي ٢٠٢٤ (د. شيماء طلعت و د. منى عرفة)', mine: true,
   q: 'Which of the following is not a constraint in SQL?\na. Union   b. Not Null   c. Check   d. Primary Key',
   a: 'الإجابة: **a. Union**. الـ UNION عملية على النتائج (set operation) مش constraint. الـ constraints هي NOT NULL و CHECK و PRIMARY KEY و FOREIGN KEY و UNIQUE.' },
 { src: 'نهائي ٢٠٢٤ (د. شيماء طلعت و د. منى عرفة)', mine: true,
   q: 'Which of the following is not a function of the database?\na. Managing stored data   b. Manipulating data   c. Analysing code   d. Security for stored data',
   a: 'الإجابة: **c. Analysing code**. الداتابيز بتدير البيانات وتعدلها وتحميها، لكن تحليل الكود مش من وظايفها.' },
 { src: 'نهائي ٢٠٢٥ (النسخة الأصلية)', mine: true,
   q: 'SQL commands can be classified into three types. Which is NOT an SQL command type?\na. DDL   b. DML   c. DQL   d. DCL',
   a: 'الإجابة: **c. DQL**. التصنيف المعتاد في المحاضرة هو DDL و DML و DCL. الـ SELECT بتتسمى DQL في بعض الكتب، لكنها مش واحدة من التلاتة اللي بنقسمها في الكورس.' },
 { src: 'نهائي ٢٠٢٥ (النسخة الأصلية)', mine: true,
   q: 'Which is NOT a component of a relational database?\na. Entity   b. Table   c. Attribute   d. Hierarchy',
   a: 'الإجابة: **d. Hierarchy**. مكونات الداتابيز العلائقية هي الجداول (relations) والصفوف (tuples) والأعمدة (attributes) والـ domains. الـ hierarchy مش مكوّن فيها.' }
],

'db-ch2-l1': [
 { src: 'نهائي ٢٠٢٤ (د. شيماء طلعت و د. منى عرفة)', mine: true,
   q: 'Which of the following is known as a set of entities of the same type that share same properties, or attributes?\na. Relation set   b. Tuples   c. Entity set   d. Entity Relationship model',
   a: 'الإجابة: **c. Entity set**. مجموعة كيانات من نفس النوع وبنفس الخصائص، زي كل الطلبة.' },
 { src: 'نهائي ٢٠٢٤ (د. شيماء طلعت و د. منى عرفة)', mine: true,
   q: '________ indicates the maximum number of entities that can be involved in a relationship.\na. Maximum cardinality   b. Greater Entity Count   c. Minimum cardinality   d. ERD',
   a: 'الإجابة: **a. Maximum cardinality**. الحد الأقصى لعدد الكيانات اللي بتشارك في العلاقة (1 أو N أو M)، أما minimum cardinality فهي أقل عدد (0 أو 1).' },
 { src: 'نهائي ٢٠٢٤ (د. شيماء طلعت و د. منى عرفة)', mine: true,
   q: 'Which of the following set should be associated with a weak entity set for the weak entity to be meaningful?\na. Identifying set   b. Strong entity set   c. Neighbour set   d. not all the above',
   a: 'الإجابة: **a. Identifying set**. الـ weak entity مش ليها key خاص، فبتتربط بالـ owner entity (الـ identifying relationship) وبتتعرّف بالـ partial key بتاعها مع مفتاح المالك.' },
 { src: 'نهائي ٢٠٢٤ (د. شيماء طلعت و د. منى عرفة)', mine: true,
   q: 'Let Customer and Account be two entities. Each customer has only one account, and each account is associated with only one customer. What is the minimum number of tables required to represent this?\na. 2   b. 3   c. 1   d. 0',
   a: 'الإجابة: **c. 1**. علاقة 1:1 بين كيانين كل واحد فيهم بشارك مرة واحدة بس، فتنفع تدمجهم في جدول واحد فيه مفاتيح الاتنين.' }
],

'db-ch2-l2': [
 { src: 'نهائي ٢٠٢٤ (د. شيماء طلعت و د. منى عرفة)', mine: true,
   q: 'Consider the table "person" with Person_ID as a primary key. Person_ID values are (10, NULL, 30), Name values are (Ahmed, Mohamed, Ali), Age values are (30, 40, 50). What are the constraints violated by the above table?\na. Entity integrity   b. Relationship integrity   c. Referential integrity   d. None of the mentioned',
   a: 'الإجابة: **a. Entity integrity**. الـ entity integrity بتمنع إن الـ primary key يبقى NULL، وهنا فيه صف الـ Person_ID بتاعه NULL.' }
],

'db-ch3-l1': [
 { src: 'نهائي ٢٠٢٤ (د. شيماء طلعت و د. منى عرفة)', mine: true,
   q: 'Consider the ERD of STUDENTS, DEPARTMENTS, COURSES (belongs_to، taking، offers، prerequisites). Draw a relational schema diagram specifying the foreign keys.',
   a: 'الحل: **DEPARTMENTS**(D_ID, D_Name, Locations) — D_ID هو الـ PK. **STUDENTS**(S_ID, S_Name, S_ss#, Avg_Grade, D_ID) — D_ID هو FK للـ DEPARTMENTS (علاقة belongs_to 1:N). **COURSES**(C_ID, C_Name, D_ID) — D_ID FK للـ DEPARTMENTS (offers). **TAKING**(S_ID, C_ID, Grade) — المفتاح المركب (S_ID, C_ID) وكل واحد فيهم FK، لأن العلاقة M:N. **PREREQUISITES**(C_ID, Prereq_C_ID) — مفتاح مركب والعمودين FK للـ COURSES، لأنها علاقة unary M:N.' }
],

'db-ch3-l3': [
 { src: 'نهائي ٢٠٢٥ (النسخة الأصلية)', mine: true,
   q: 'Given: Student(snum, name, major, level, age) — Class(cname, meets_at, room, fid) — Enrolled(snum, cname) — Faculty(fid, fname, deptid).\nWrite SQL to: 1) names of students (level = JR) enrolled in a class taught by I.Teach  2) for each level, the level and average age  3) names of students not enrolled in any class  4) insert a student snum=520, name="John Smith", major=IS, level=MR, age=21.',
   a: '١) `SELECT s.name FROM Student s JOIN Enrolled e ON s.snum = e.snum JOIN Class c ON c.cname = e.cname JOIN Faculty f ON f.fid = c.fid WHERE s.level = \'JR\' AND f.fname = \'I.Teach\';`\n٢) `SELECT level, AVG(age) FROM Student GROUP BY level;`\n٣) `SELECT name FROM Student WHERE snum NOT IN (SELECT snum FROM Enrolled);`\n٤) `INSERT INTO Student (snum, name, major, level, age) VALUES (520, \'John Smith\', \'IS\', \'MR\', 21);`\nكلهم متأكدين على MySQL، ورقم ٣ ممكن كمان بـ LEFT JOIN ... WHERE e.snum IS NULL.' }
],

'db-ch4-l1': [
 { src: 'نهائي ٢٠٢٥ (اللي اتسرب)', mine: true,
   q: 'Define partial dependency.',
   a: 'الـ **partial dependency** بتحصل لما عمود غير مفتاحي يعتمد على **جزء** من المفتاح المركب مش على المفتاح كله. مثال: في جدول (S_ID, C_ID, S_Name, Grade) الاعتماد S_ID → S_Name اعتماد جزئي لأن S_ID جزء من المفتاح. وده اللي بنشيله عشان نوصل لـ 2NF.' }
],

'db-ch4-l3': [
 { src: 'نهائي ٢٠٢٥ (اللي اتسرب)', mine: true,
   q: 'Relation: EMPLOYEE_ID, NAME, JOB_CODE, JOB, STATE_CODE, HOME_STATE. Is this relation in 2NF? Justify your answer and decompose if necessary.',
   a: 'الحل: المفتاح مركب (EMPLOYEE_ID, JOB_CODE). فيه اعتماد جزئي: EMPLOYEE_ID → NAME، و JOB_CODE → JOB، و STATE_CODE → HOME_STATE. يعني مش في 2NF.\nالتحليل: **EMP**(EMPLOYEE_ID, NAME, STATE_CODE) و **JOB**(JOB_CODE, JOB) و **STATE**(STATE_CODE, HOME_STATE) و **EMP_JOB**(EMPLOYEE_ID, JOB_CODE).\nملاحظة: لو الـ STATE_CODE معتمد على EMPLOYEE_ID بس، فمكانه في EMP، وبكده كل جدول بقى في 3NF كمان.' },
 { src: 'نهائي ٢٠٢٥ (النسخة الأصلية)', mine: true,
   q: 'Clients(ssNr, firstName, lastName, address, phoneNumber) و Accounts(branchCode, branchName, accountNr, balance, client_ssNr) مع الاعتمادات: ssNr → firstName, lastName, address, phoneNumber ؛ branchCode → branchName ؛ (branchCode, accountNr) → balance. هل العلاقة في 2NF؟ برّر وحلّل لو لازم.',
   a: 'الحل: الـ Accounts مفتاحها (branchCode, accountNr). الاعتماد branchCode → branchName اعتماد جزئي، لأن branchName بيعتمد على جزء من المفتاح بس. يبقى مش 2NF.\nالتحليل: **Branch**(branchCode, branchName) و **Account**(branchCode, accountNr, balance, client_ssNr) — والـ branchCode FK للـ Branch. جدول Clients أصلاً مفتاحه ssNr ومفيش فيه اعتماد جزئي، فهو في 2NF.' }
],

'db-sql-l1': [
 { src: 'نهائي ٢٠٢٤ (د. شيماء طلعت و د. منى عرفة)', mine: true,
   q: 'CREATE TABLE Employee (Emp_id INTEGER NOT NULL, Name VARCHAR(20), dept_name VARCHAR(20), Salary INTEGER, UNIQUE(Emp_id, Name));\nثم:\nINSERT ... VALUES (1002, Ross, CSE, 10000);\nINSERT ... VALUES (1006, Ted, Finance, );   -- خطأ في الصياغة\nINSERT ... VALUES (1002, Ross, Sales, 20000);\nWhat will be the result of the query?',
   a: 'الإجابة: **a. Error in insert into Employee values(1002, Ross, Sales, 20000)**. لأن Emp_id = 1002 اتضاف قبل كده، والـ UNIQUE(Emp_id, Name) بيمنع تكرار نفس الزوج. (السطر التاني فيه قيمة ناقصة، لكن السؤال بيركّز على تكرار المفتاح.)' }
],

'db-sql-l2': [
 { src: 'نهائي ٢٠٢٤ (د. شيماء طلعت و د. منى عرفة)', mine: true,
   q: 'Which of the following is true about the HAVING clause?\na. Similar to WHERE but used for columns rather than groups\nb. Similar to WHERE but is used for groups rather than rows\nc. Similar to WHERE but used for rows rather than columns\nd. Acts exactly like a WHERE clause',
   a: 'الإجابة: **b**. الـ HAVING بتفلتر **المجموعات** بعد الـ GROUP BY، أما WHERE فبتفلتر الصفوف قبل التجميع.' },
 { src: 'نهائي ٢٠٢٤ (د. شيماء طلعت و د. منى عرفة)', mine: true,
   q: 'Which operator is used to compare a value to a specified list of values?\na. ANY   b. BETWEEN   c. IN   d. ALL',
   a: 'الإجابة: **c. IN**. زي `WHERE dept IN (\'CSE\', \'IS\')`. الـ BETWEEN للمدى، و ANY و ALL للمقارنة مع نتيجة subquery.' }
],

'db-sql-l3': [
 { src: 'نهائي ٢٠٢٤ (د. شيماء طلعت و د. منى عرفة)', mine: true,
   q: 'How can you change "Thomas" into "Michel" in the "LastName" column in the Users table?',
   a: 'الإجابة: `UPDATE Users SET LastName = \'Michel\' WHERE LastName = \'Thomas\';` — لاحظ إن الـ UPDATE مش MODIFY، وشرط الـ WHERE هو اللي بيحدد الصف.' }
],

'db-ch4-l4': [
 { src: 'نهائي ٢٠٢٤ (د. شيماء طلعت و د. منى عرفة)', mine: true,
   q: 'Suppose you are given requirements for a database for the National Hockey League (NHL): many teams, each team has a name, city, coach, captain, and a set of players; each player belongs to only one team and has a name, position, a skill level and a set of injury records with descriptions; a team captain is also a player; a game is played between two teams (host_team and guest_team) with a date and a score. Construct an ER diagram. The diagram should contain unary (recursive) relationships, a weak entity, and cardinality for each relationship.',
   a: 'الحل: الكيانات: **TEAM**(name PK, city, coach) و **PLAYER**(name, position, skill_level) و **INJURY** (weak entity، مفتاحها الجزئي description مع مفتاح اللاعب) و **GAME**(date, score).\nالعلاقات: **belongs_to** بين PLAYER و TEAM (N:1). **captain_of** علاقة **unary** على PLAYER نفسه (1:1). **has_injury** علاقة ضعيفة بين PLAYER و INJURY (1:N). **plays_in** بين TEAM و GAME مرتين: host (1:N) و guest (1:N)، فبتتحول لعلاقة ternary أو علاقتين على GAME.\nالـ cardinality تتكتب على كل طرف (1,N) / (1,1) زي ما في الرسم.' }
]

};
;

/* ==== exams2.js ==== */
/* Database exam questions, batch 2. Appends into EXAM_QUESTIONS. */
(function () {
  var more = {

'db-ch1-l1': [
 { src: 'نهائي ٢٠٢٥ كريديت (د. منى عرفة)', mine: true,
   q: 'What is a DBMS, and how does it differ from a file management system?',
   a: 'الـ **DBMS** برنامج (أو مجموعة برامج) بيدير الداتابيز: بيخزن البيانات ويسترجها ويتحكم في الوصول وبيضمن التكامل والتزامن والاسترجاع بعد الأعطال. **نظام الملفات** بيخزن ملفات بس، ومفيهوش تحكم مركزي ولا علاقات بين البيانات ولا أمان على مستوى الصفوف ولا معاملات، وبيخلي نفس البيانات تتكرر في أكتر من ملف.' },
 { src: 'نهائي ٢٠٢٥ كريديت (د. منى عرفة)', mine: true,
   q: 'What is the difference between logical and physical database design?',
   a: '**Logical design** بيوصف البيانات من ناحية المفاهيم: الكيانات والجداول والعلاقات والـ constraints والـ views، من غير ما يهتم بالتخزين. **Physical design** بيوصف إزاي البيانات بتتخزن فعلياً: الملفات، الـ indexes، توزيع الأقراص، وطرق الوصول. والـ logical design عادةً بيفضل ثابت لو الـ physical اتغير.' }
],

'db-ch1-l2': [
 { src: 'نهائي ٢٠٢٥ كريديت (د. منى عرفة)', mine: true,
   q: 'صح أم خطأ: Updating the value of a view will affect the relation from which it is defined.',
   a: '**صح في بعض الحالات بس**. الـ view البسيطة (من جدول واحد من غير تجميع) قابلة للتحديث، وبتنعكس على الجدول الأصلي. أما الـ views اللي فيها joins أو GROUP BY أو دوال تجميع فمش قابلة للتحديث. الصياغة العامة اللي في المحاضرة: التحديث بيأثر على الـ base relation لو الـ view كانت updatable.' }
],

'db-ch1-l3': [
 { src: 'نهائي ٢٠٢٥ summer (٢٨/٨/٢٠٢٥)', mine: true,
   q: 'صح أم خطأ: A relational database stores data in the form of lists.',
   a: '**خطأ**. الداتابيز العلائقية بتخزن البيانات في **جداول (relations)** مكونة من صفوف وأعمدة، مش قوائم.' },
 { src: 'نهائي ٢٠٢٥ summer (٢٨/٨/٢٠٢٥)', mine: true,
   q: 'صح أم خطأ: The DELETE statement removes a table from the database.',
   a: '**خطأ**. الـ DELETE بتحذف **صفوف** من الجدول، واللي بيحذف الجدول نفسه هو DROP TABLE.' }
],

'db-ch2-l1': [
 { src: 'نهائي ٢٠٢٥ كريديت (د. منى عرفة)', mine: true,
   q: 'صح أم خطأ: An appropriate datatype for one wanting a fixed-length type for last name would include Char.',
   a: '**صح**. الـ CHAR طولها ثابت وبتكمّل بمسافات، فمناسبة للأسماء لو الطول ثابت. أما VARCHAR فمتغيرة الطول وبتوفر مساحة.' },
 { src: 'نهائي ٢٠٢٦ bis (Model No.1)', mine: true,
   q: 'First Normal Form (1NF) means that ...\na. every determinant must be a candidate key\nb. no transitive dependency on a primary key\nc. no partial dependency on a primary key\nd. each field must hold atomic values',
   a: 'الإجابة: **d**. الـ 1NF بتشترط إن كل خانة فيها قيمة واحدة بسيطة (atomic)، مفيش مجموعات متكررة ولا قيم متعددة في نفس الخانة.' },
 { src: 'نهائي ٢٠٢٦ bis (Model No.1)', mine: true,
   q: 'K is a key for a relation R if K is a super-key, but no proper subset of K is a super-key.\na. True   b. False',
   a: 'الإجابة: **True**. ده تعريف الـ candidate key بالظبط: super key مفيش منها subset أصغر يبقى super key كمان (يعني minimal).' },
 { src: 'نهائي ٢٠٢٦ bis (Model No.1)', mine: true,
   q: 'The cartesian product of two relations with cardinality n and m results in a relation with cardinality ...\na. equal to n × m   b. less than n + m   c. less than n × m   d. equal to n + m',
   a: 'الإجابة: **a. n × m**. كل صف من الأول بيتجوز بكل صف من التاني.' },
 { src: 'نهائي ٢٠٢٦ bis (Model No.1)', mine: true,
   q: 'The theta join of two relations with degrees n and m results in a relation with degree ...\na. equal to n + m   b. less than n + m   c. greater than n + m   d. equal to n × m',
   a: 'الإجابة: **a. n + m**. الـ join بيجمع أعمدة العلاقتين، والدرجة = مجموع الدرجتين.' },
 { src: 'نهائي ٢٠٢٦ bis (Model No.1)', mine: true,
   q: 'Super-key can contain both key and foreign key.\na. False   b. True',
   a: 'الإجابة: **True**. أي مجموعة أعمدة بتحدد الصف بشكل فريد تعتبر super key، سواء فيها مفتاح أساسي أو مفتاح أجنبي أو الاتنين.' },
 { src: 'نهائي ٢٠٢٦ bis (Model No.1)', mine: true,
   q: 'Null value is not possible for foreign key attributes.\na. False   b. True',
   a: 'الإجابة: **False**. الـ foreign key ممكن يكون NULL لو العلاقة اختيارية (مثلاً موظف لسه مفيش له مدير)، إلا لو الـ constraint بيقول NOT NULL.' }
],

'db-ch3-l1': [
 { src: 'نهائي ٢٠٢٥ كريديت (د. منى عرفة)', mine: true,
   q: 'Consider an online auction database system where members (buyers and sellers) participate in the sale of items: a member has a unique member id, email, name, password, home address and phone; accounts are categorised as buyer or seller and a member cannot be both; a buyer has a shipping address, a seller has a bank account number and routing number; items are placed by a seller, identified by a unique item number, with title, description, starting bid price, bidding increment, start date and end date; buyers make bids, recording a bidding price and time of bid; the highest bid wins. Design an EER schema for this application.',
   a: 'الحل: **MEMBER**(member_id, email, name, password, home_address, phone) كـ superclass، وعليها علاقة **disjoint, total** specialization لكيانين: **BUYER**(shipping_address) و **SELLER**(bank_account_no, routing_no).\n**ITEM**(item_no, title, description, starting_bid, increment, start_date, end_date, seller_id FK للـ SELLER).\n**BID**(member_id FK للـ BUYER, item_no FK للـ ITEM, bid_price, bid_time) — المفتاح (member_id, item_no, bid_time) لأن نفس المشتري ممكن يزايد أكتر من مرة على نفس العنصر.\nوالـ winner بيتحدد باستعلام: أعلى bid_price لكل item.' },
 { src: 'نهائي ٢٠٢٥ summer (٢٨/٨/٢٠٢٥)', mine: true,
   q: 'Library Management System: staff (login_id, password) maintains the book catalog (ISBN, title, price, category, edition, author number); a publisher has publisher_id, year, name; readers are registered with user_id, email, name (first, last), phone (may have multiple entries), and communication address; the staff keeps track of readers\' issue date and return date, and a due date if not returned in time. Construct an ER diagram for the Library System.',
   a: 'الحل: الكيانات: **STAFF**(login_id, password) و **BOOK**(ISBN, title, price, category, edition, author_no) و **PUBLISHER**(publisher_id, year, name) و **READER**(user_id, email, first_name, last_name) و **READER_PHONE** (multivalued attribute phone، بتتحول لجدول أو attribute متعدد القيم) و **LOAN/ISSUE**(issue_date, return_date, due_date).\nالعلاقات: PUBLISHER **publishes** BOOK (1:N)، STAFF **maintains** BOOK (M:N)، READER **borrows** BOOK عبر ISSUE (M:N مع attributes التواريخ)، و phone attribute متعدد القيم على READER.' },
 { src: 'نهائي ٢٠٢٥ summer (٢٨/٨/٢٠٢٥)', mine: true,
   q: 'Consider an ERD of Team and plays (attributes: team, coach, host, visitor, score). Draw a relational schema diagram specifying the foreign keys.',
   a: 'الحل: **TEAM**(team_name, coach). **GAME**(game_id, host_team, visitor_team, score) — host_team و visitor_team الاتنين FK للـ TEAM، وده اللي بيعبّر عن علاقة plays M:N بين الفريقين. (لو الـ ERD بيربط نفس الفريق بلعبة واحدة بس، يبقى GAME فيه عمودين FK للـ TEAM زي ما وضحنا.)' }
],

'db-ch3-l3': [
 { src: 'نهائي ٢٠٢٦ summer (٨/٩/٢٠٢٦، د. منى عرفة)', mine: true,
   q: 'A company database has employees, departments, projects and dependents: each department has a unique Dept_ID and Dept_Name, a manager, and manages many projects; each employee has a unique Emp_ID, Name, salary, address, belongs to one department, may be supervisor, and has many dependents (name, sex, degree of relationship, birthdate). Design the relational schema and specify keys.',
   a: 'الحل: **DEPARTMENT**(Dept_ID PK, Dept_Name, Mgr_Emp_ID FK→EMPLOYEE). **EMPLOYEE**(Emp_ID PK, Name, Salary, Address, Dept_ID FK→DEPARTMENT, Super_Emp_ID FK→EMPLOYEE). **PROJECT**(Proj_ID PK, Proj_Name, Dept_ID FK→DEPARTMENT). **DEPENDENT**(Emp_ID FK→EMPLOYEE, Dependent_Name, Sex, Relationship, Birthdate) — المفتاح المركب (Emp_ID, Dependent_Name) لأن الـ dependent weak entity.' },
 { src: 'نهائي ٢٠٢٥ كريديت (د. منى عرفة)', mine: true,
   q: 'Given the following airline/insurance relations (Person(driver_id, name, address)، Car(license, model, year)، Accident(report_number, date, location)، Owns(driver_id, license)، Participated(driver_id, car, report_number, damage_amount)) write SQL to: 1) total number of people who owned cars involved in accidents in 1989  2) delete the Mazda belonging to "John Smith"  3) the location with the maximum number of accidents  4) add a new car with any values.',
   a: '١) `SELECT COUNT(DISTINCT o.driver_id) FROM Owns o JOIN Participated p ON o.license = p.car JOIN Accident a ON a.report_number = p.report_number WHERE YEAR(a.date) = 1989;`\n٢) `DELETE FROM Car WHERE model = \'Mazda\' AND license IN (SELECT o.license FROM Owns o JOIN Person p ON p.driver_id = o.driver_id WHERE p.name = \'John Smith\');`\n٣) `SELECT location FROM Accident GROUP BY location ORDER BY COUNT(*) DESC LIMIT 1;`\n٤) `INSERT INTO Car (license, model, year) VALUES (\'ABC123\', \'Toyota\', 2020);`' }
],

'db-ch4-l1': [
 { src: 'نهائي ٢٠٢٥ كريديت (د. منى عرفة)', mine: true,
   q: 'صح أم خطأ: Considering the functional dependency, the one in which removal of some attributes does not affect the dependency is called full functional dependency.',
   a: '**صح**. الـ full functional dependency معناها إن مفيش attribute نقدر نشيلها من الـ determinant والاعتماد يفضل صحيح؛ لو فيه attribute ممكن نشيلها يبقى الاعتماد **جزئي**.' },
 { src: 'نهائي ٢٠٢٦ summer (٨/٩/٢٠٢٦، د. منى عرفة)', mine: true,
   q: 'Define a database anomaly and identify the three types of update anomalies with examples.',
   a: 'الـ **anomaly** مشكلة بتحصل في تصميم سيء بسبب التكرار (redundancy). التلات أنواع: **Insertion anomaly** (مش بنقدر نضيف بيانات مستقلة، زي إننا نضيف قسم جديد من غير موظف)، **Deletion anomaly** (حذف صف بيضيّع بيانات تانية، زي حذف آخر موظف في قسم فيضيع القسم)، **Modification/Update anomaly** (تعديل قيمة لازم يتكرر في صفوف كتير، ولو اتعدل في مكان واحد بس تبقى البيانات متناقضة).' }
],

'db-ch4-l2': [
 { src: 'نهائي ٢٠٢٦ summer (٨/٩/٢٠٢٦، د. منى عرفة)', mine: true,
   q: 'Given R(A, B, C, D, E, F) and the FDs {AB → C, BC → AD, D → E, CF → B}, compute the closure {A, B}+ using the closure algorithm.',
   a: 'الحل: نبدأ بـ {A, B}. AB → C يضيف **C** ⇒ {A,B,C}. BC → AD يضيف **D** (و A موجودة) ⇒ {A,B,C,D}. D → E يضيف **E** ⇒ {A,B,C,D,E}. CF → B مش محتاجة لأن B موجودة، ومفيش FD تانية تنفع. يبقى **{A,B}+ = {A, B, C, D, E}** (من غير F).' }
],

'db-ch4-l3': [
 { src: 'نهائي ٢٠٢٥ كريديت (د. منى عرفة)', mine: true,
   q: 'Table: NIN, contractNo, hoursPerWeek, eName, hotelNo, hotelLocation (primary key: NIN + contractNo). 1) Give examples of insertion, deletion and modification anomalies. 2) Normalize to 2NF.',
   a: '١) **Insertion**: مش بنقدر نسجل فندق جديد من غير عقد موظف. **Deletion**: حذف عقد آخر موظف في فندق بيضيّع بيانات الفندق. **Modification**: لو موقع الفندق اتغير لازم نعدله في كل صفوف نفس الفندق، ولو اتعدل في صف واحد بس تبقى البيانات متناقضة.\n٢) الاعتماد الجزئي: NIN → eName، و hotelNo → hotelLocation. التحليل: **EMPLOYEE**(NIN, eName)، **HOTEL**(hotelNo, hotelLocation)، **CONTRACT**(NIN, contractNo, hoursPerWeek, hotelNo) — والـ NIN و hotelNo FK.' },
 { src: 'نهائي ٢٠٢٥ summer (٢٨/٨/٢٠٢٥)', mine: true,
   q: 'Is this relation in 1NF? Justify your answer and decompose if necessary. (StudentID, StudentName, Address, HouseName, HouseColor, Subject, SubjectCost, Grade) — one student has multiple subjects.',
   a: 'الحل: **مش في 1NF** لأن خانة Subject بتتكرر لنفس الطالب (قيم متعددة في نفس الصف / مجموعة متكررة).\nالتحليل: نفصل الطالب عن المواد: **STUDENT**(StudentID, StudentName, Address, HouseName, HouseColor) و **ENROLLMENT**(StudentID, Subject, SubjectCost, Grade) بمفتاح مركب (StudentID, Subject). وبعد كده نشوف الاعتمادات الجزئية عشان نوصل لـ 2NF (لو Subject → SubjectCost يبقى نفصلها في جدول SUBJECT).' },
 { src: 'نهائي ٢٠٢٥ summer (٢٨/٨/٢٠٢٥)', mine: true,
   q: 'صح أم خطأ: Normalization in databases is the process of increasing redundancy to improve performance.',
   a: '**خطأ**. الـ Normalization بتحاول **تقليل** التكرار (redundancy) وتفادي الـ anomalies، وممكن تقلل الأداء شوية لأنها بتزود عدد الجداول والـ joins.' },
 { src: 'نهائي ٢٠٢٥ summer (٢٨/٨/٢٠٢٥)', mine: true,
   q: 'صح أم خطأ: A composite primary key consists of two or more columns.',
   a: '**صح**. المفتاح المركب بيتكون من عمودين أو أكتر، واللي بيحدد الصف هو مجموعهم.' }
],

'db-ch4-l4': [
 { src: 'نهائي ٢٠٢٥ كريديت (د. منى عرفة)', mine: true,
   q: 'صح أم خطأ: Assume the relation R(A, B, C, D, E) is in at least 3NF and (A and B) is FK, C, D → E is a true functional dependency.',
   a: '**خطأ**. في 3NF مفيش اعتماد غير مفتاحي على غير مفتاح (transitive dependency). الاعتماد C, D → E معناه إن E معتمدة على أعمدة مش مفتاح، وده يخالف 3NF إلا لو C,D كانت super key، ومفيش ما يوضح كده.' },
 { src: 'نهائي ٢٠٢٥ كريديت (د. منى عرفة)', mine: true,
   q: 'A company database stores employees (ssn, salary, phone), departments (dno, dname, budget) with employees working in departments, each department managed by an employee, and children of employees (name, age) identified uniquely by name when the parent is known; only one parent works for the company and a child is removed when the parent leaves. Design the database schema in normalized tables.',
   a: 'الحل: **EMPLOYEE**(ssn PK, salary, phone, dno FK→DEPARTMENT). **DEPARTMENT**(dno PK, dname, budget, mgr_ssn FK→EMPLOYEE). **CHILD**(ssn FK→EMPLOYEE, child_name, age) — مفتاح مركب (ssn, child_name) لأن الابن weak entity بيتعرّف بالاسم مع الأب، وبنحط ON DELETE CASCADE عشان لما الموظف يمشي يتشال أطفاله. وكل الجداول في 3NF: كل عمود غير مفتاحي بيعتمد على المفتاح كله ومفيش اعتماد متعدي.' }
],

'db-ch4-l5': [
 { src: 'نهائي ٢٠٢٦ bis (Model No.1)', mine: true,
   q: 'The functional dependency X → Y is full if ...\na. Y contains X\nb. (X − {A}) does not functionally determine Y, for each A ∈ X\nc. Y is not equal to X\nd. Y is a subset of X',
   a: 'الإجابة: **b**. الاعتماد كامل لما مفيش أي attribute في X نقدر نشيلها والاعتماد يفضل صحيح، يعني مفيش اعتماد جزئي.' },
 { src: 'نهائي ٢٠٢٦ bis (Model No.1)', mine: true,
   q: 'X → A1A2…An holds for R exactly when each of X → A1, X → A2, …, X → An holds for R.\na. False   b. True',
   a: 'الإجابة: **True**. الاعتماد على مجموعة أعمدة معناه الاعتماد على كل عمود فيها (قاعدة union/decomposition).' },
 { src: 'نهائي ٢٠٢٦ bis (Model No.1)', mine: true,
   q: 'Decomposition of a functional dependency BC → FD yields ...\na. BCF → D and BCD → F   b. B → F and C → D   c. BC → F and BC → D   d. B → FD and C → FD',
   a: 'الإجابة: **c. BC → F and BC → D**. الاعتماد على مجموعة أعمدة بيتقسم لاعتمادات على نفس الـ determinant، مش على أجزاء منه.' }
],

'db-sql-l1': [
 { src: 'نهائي ٢٠٢٥ كريديت (د. منى عرفة)', mine: true,
   q: 'صح أم خطأ: IN is an operator which is used to compare a value to a specified list of values.',
   a: '**صح**. زي `WHERE dept IN (\'CSE\', \'IS\')`، وبالمثل NOT IN.' },
 { src: 'نهائي ٢٠٢٥ summer (٢٨/٨/٢٠٢٥)', mine: true,
   q: 'صح أم خطأ: To retrieve all columns from a table, you can use the asterisk (*) symbol in SELECT.',
   a: '**صح**. `SELECT * FROM table;` بترجّع كل الأعمدة.' },
 { src: 'نهائي ٢٠٢٦ bis (Model No.1)', mine: true,
   q: 'To create, modify and delete conceptual database schema, we use ...\na. SQL-DML   b. SQL-DDL',
   a: 'الإجابة: **b. SQL-DDL**. CREATE و ALTER و DROP كلها DDL لأنها بتغير تعريف الـ schema.' },
 { src: 'نهائي ٢٠٢٦ bis (Model No.1)', mine: true,
   q: 'Each SQL-DML command is translated by the RDBMS compiler into ...\na. machine language expression   b. spoken language expression   c. high-level language expression   d. relational algebra expression',
   a: 'الإجابة: **d. relational algebra expression**. دي الخطوة اللي بعدها بيتعمل عليها optimization قبل التنفيذ.' },
 { src: 'نهائي ٢٠٢٦ bis (Model No.1)', mine: true,
   q: 'In SQL, the UPDATE command is used for changing the ...\na. attribute values in a table   b. database schema',
   a: 'الإجابة: **a. attribute values in a table**. تغيير الـ schema بيكون بـ ALTER.' }
],

'db-sql-l2': [
 { src: 'نهائي ٢٠٢٥ summer (٢٨/٨/٢٠٢٥)', mine: true,
   q: 'CityCare Hospital schema: Patients(patient_id, name, age, gender, contact, address)، Doctors(doctor_id, name, specialty, contact)، Appointments(appointment_id, patient_id, doctor_id, appointment_date, status, check_in_time)، Billing(appointment_id, fee).\nWrite SQL to: a) list patient names with their doctor names for each appointment  b) find doctors with specialty "Cardiology"  c) display billing details with patient and doctor names  d) total appointments for each doctor  e) all appointments on a given date  f) update the contact number of patient_id = 5.',
   a: 'a) `SELECT p.name, d.name FROM Appointments a JOIN Patients p ON p.patient_id = a.patient_id JOIN Doctors d ON d.doctor_id = a.doctor_id;`\nb) `SELECT name FROM Doctors WHERE specialty = \'Cardiology\';`\nc) `SELECT b.*, p.name AS patient, d.name AS doctor FROM Billing b JOIN Appointments a ON a.appointment_id = b.appointment_id JOIN Patients p ON p.patient_id = a.patient_id JOIN Doctors d ON d.doctor_id = a.doctor_id;`\nd) `SELECT doctor_id, COUNT(*) AS total FROM Appointments GROUP BY doctor_id;`\ne) `SELECT * FROM Appointments WHERE appointment_date = \'2025-08-15\';`\nf) `UPDATE Patients SET contact = \'555-123-9876\' WHERE patient_id = 5;`' }
],

'db-sql-l3': [
 { src: 'نهائي ٢٠٢٥ كريديت (د. منى عرفة)', mine: true,
   q: 'صح أم خطأ: The JOIN clause is used to combine rows from two or more tables.',
   a: '**صح**. الـ JOIN بيربط صفوف من جدولين حسب شرط علاقة بينهم (زي مفتاح أساسي = مفتاح أجنبي).' },
 { src: 'نهائي ٢٠٢٥ كريديت (د. منى عرفة)', mine: true,
   q: 'صح أم خطأ: Duplicate columns are caused by bad designs for a relational database that may lead to erroneous results for certain JOIN operations.',
   a: '**صح**. لو نفس العمود اتخزن في أكتر من جدول من غير ربط واضح، الـ join بيطلع صفوف مكررة ونتائج غلط (وده اسمه Cartesian product غير مقصود).' }
]

  };
  for (var k in more) {
    EXAM_QUESTIONS[k] = (EXAM_QUESTIONS[k] || []).concat(more[k]);
  }
})();
;

/* ==== os-practical.js ==== */
/* OS practical lesson rebuilt around 1-2.pdf from "اوامر العملي" folder. */
(function () {
    var L = LESSONS['os-lab-l1'];
    if (!L) return;

    L.sub = 'OS · عملي (من ملف 1-2.pdf)';
    L.intro = 'العملي في الـ OS أوامر بتتحفظ وتتطبق. الدرس ده مبني على ملف 1-2.pdf اللي في فولدر «اوامر العملي»، وبيمشي معاه لاب لاب: LAB 5 و LAB 6 و LAB 7&8 و LAB 9. كل أمر مكتوب جنبه بيعمل إيه ومثال تشغله في الترمنال.';

    L.blocks = [
        { t: 'key', x: 'الملف فيه ٤ لابات و٦٦ أمر: LAB 5 فيه ٢٦ أمر عن التنقل ومعلومات النظام، LAB 6 فيه ١٣ أمر عن المساعدة والبحث، LAB 7&8 فيهم ١٣ أمر عن الملفات والمجلدات، LAB 9 فيه ١٤ أمر عن الضغط والأرشفة. امشي على الترتيب ده وانت بتراجع.' },

        { t: 'h', x: 'LAB 5: أنا فين ومعلومات النظام' },
        { t: 'ul', items: [
            '`pwd` — بيوريك المسار اللي انت واقف فيه دلوقتي. مثال: `pwd`',
            '`ls` — بيسرد الملفات والمجلدات في المكان الحالي. مثال: `ls`',
            '`ls path` — بيسرد محتويات مسار معين. مثال: `ls /bin` أو `ls /`',
            '`ls -l` — نفس السرد بس بتفاصيل (صلاحيات، مالك، حجم، تاريخ). مثال: `ls -l /etc`',
            '`ls -a` — بيوريك كمان الملفات المخفية (اللي بتبدأ بنقطة). مثال: `ls -a`',
            '`whoami` — اسم المستخدم اللي مسجل دخول بيه. مثال: `whoami`',
            '`uname` — اسم الـ kernel. مثال: `uname`',
            '`uname -n` — اسم الجهاز على الشبكة. مثال: `uname -n`',
            '`uname --nodename` — نفس وظيفة `uname -n` بالظبط. مثال: `uname --nodename`',
            '`echo` — بيطبع أي حاجة تكتبها. مثال: `echo hello`',
            '`history` — كل الأوامر اللي استخدمتها في الترمنال. مثال: `history`',
            '`history 5` — آخر ٥ أوامر بس. مثال: `history 5`',
            '`history !10` — ينفذ الأمر رقم ١٠ من الـ history. مثال: `history !10`',
            '`echo $VARIABLE` — بيطبع قيمة متغير بيئة. مثال: `echo $HOME`',
            '`echo $HISTSIZE` — أقصى عدد أوامر الـ history بيحتفظ بيها. مثال: `echo $HISTSIZE`',
            '`echo $PATH` — كل المسارات اللي النظام بيدور فيها على الأوامر. مثال: `echo $PATH`',
            '`date` — التاريخ والوقت الحاليين. مثال: `date`',
            '`which command` — بيقولك الأمر ده جاي من أنهي مسار في الـ PATH. مثال: `which date`',
            '`type command` — نوع الأمر (built-in في الشل ولا ملف تنفيذي). مثال: `type echo` و `type ls`',
            '`alias` — كل الأسماء المختصرة المعرّفة. مثال: `alias`',
            '`echo D*` — بيطبع كل الملفات اللي بتبدأ بحرف D. مثال: `echo D*`',
            '`echo *s` — كل الملفات اللي بتخلص بـ s. مثال: `echo *s`',
            '`echo ??????` — كل الملفات اللي اسمها ٦ حروف بالظبط. مثال: `echo ??????`',
            '`echo [bd]` — كل الملفات اللي بتبدأ بـ b أو d. مثال: `echo [bd]`',
            '`echo [!bd]` — كل الملفات اللي مش بتبدأ بـ b ولا d. مثال: `echo [!bd]`',
            '`;` — تنفيذ أكتر من أمر في سطر واحد. مثال: `echo x; echo y; echo z`',
            '`clear` — بينضف الشاشة. مثال: `clear`'
        ] },
        { t: 'note', tone: 'tip', title: 'تركيز على الامتحان', x: 'الـ wildcards اللي في آخر LAB 5 بتتسأل كتير: `*` معناها صفر أو أكتر حرف، و`?` حرف واحد، و`[bd]` اختيار من مجموعة، و`!` نفي. و`;` بتنفذ الأوامر بالترتيب.' },

        { t: 'h', x: 'LAB 6: المساعدة والبحث' },
        { t: 'ul', items: [
            '`cal` — تقويم الشهر. مثال: `cal`',
            '`man command` — دليل الاستخدام الكامل للأمر. مثال: `man ls`',
            '`/word` — جوه صفحة الـ man بتدوّر على كلمة. مثال: جوه `man ls` اكتب `/date`',
            '`q` — بتخرج من صفحة الـ man. مثال: اضغط `q`',
            '`man -f command` — بيوريك الأماكن اللي الأمر ده موجود فيها (وصف قصير). مثال: `man -f passwd`',
            '`man -k command` — نفس الفكرة بتفاصيل أكتر (بحث بالكلمة المفتاحية). مثال: `man -k passwd`',
            '`info command` — معلومات أكتر للأمر بشكل صفحات info. مثال: `info ls`',
            '`command --help` — مساعدة سريعة من غير ما تفتح الـ man. مثال: `ls --help`',
            '`locate name` — بيدور على كل الملفات والمجلدات اللي اسمها فيه الكلمة دي. مثال: `locate passwd`',
            '`locate -b "\\name"` — بيلاقي الملفات اللي اسمها مطابق بالظبط. مثال: `locate -b "\\passwd"`',
            '`updatedb` — بيحدّث قاعدة بيانات الـ locate (لازم تتشغل قبل locate عشان النتيجة تبقى حديثة). مثال: `sudo updatedb`',
            '`sudo command` — تنفيذ الأمر بصلاحيات الـ root مؤقتاً. مثال: `sudo updatedb`',
            '`whereis command` — مكان الملف التنفيذي والـ source وصفحة الـ man. مثال: `whereis ls`'
        ] },
        { t: 'note', tone: '', title: 'فرق مهم', x: '`which` بتقولك مسار الأمر اللي هيتنفذ من الـ PATH، لكن `whereis` بتدور على البرنامج والـ source والـ man page. و`locate` بتدور بالاسم في قاعدة بيانات، فمحتاجة `updatedb` عشان تبقى محدثة.' },

        { t: 'h', x: 'LAB 7 و LAB 8: الملفات والمجلدات' },
        { t: 'ul', items: [
            '`cd` أو `cd ~` — ترجع لمجلد الـ home بتاعك. مثال: `cd ~`',
            '`cd path` — تروح لمجلد معين. مثال: `cd /usr/share/doc`',
            '`cd -` — ترجع للمجلد اللي كنت فيه قبل كده. مثال: `cd -`',
            '`cd ..` — تطلع مستوى واحد لفوق. مثال: `cd ..`',
            '`ls -R path` — بيسرد كل حاجة جوه المجلد وكل الـ subdirectories. مثال: `ls -R /etc`',
            '`ls -d path` — بيسرد المجلد نفسه من غير ما يدخل جواه. مثال: `ls -d /etc`',
            '`cp path name` — نسخ ملف لملف تاني. مثال: `cp /etc/hosts hosts`',
            '`cp -v` — نفس الـ cp بس بيقولك بيعمل إيه. مثال: `cp -v /etc/hosts hosts`',
            '`rm file` — يحذف ملف. مثال: `rm hosts`',
            '`mkdir dir` — يعمل مجلد. مثال: `mkdir dir1`',
            '`rm -r dir` — يحذف مجلد بكل اللي جواه. مثال: `rm -r dir1`',
            '`touch file` — يعمل ملف فاضي (أو يحدّث وقت التعديل). مثال: `touch f1`',
            '`mv old new` — يغيّر اسم الملف أو ينقله. مثال: `mv f1 f2`'
        ] },
        { t: 'note', tone: 'warn', title: 'خد بالك', x: '`rm -r` بيمسح المجلد وكل اللي جواه على طول ومفيش سلة محذوفات في الترمنال، فاتأكد من المسار قبل ما تنفذه.' },

        { t: 'h', x: 'LAB 9: الضغط والأرشفة' },
        { t: 'ul', items: [
            '`gzip file` — يضغط الملف ويكون `.gz`. مثال: `gzip f1`',
            '`gzip -l file` — تفاصيل عن نسبة الضغط وحجم الملف. مثال: `gzip -l f1.gz`',
            '`gunzip file.gz` — يفك ضغط ملف `.gz`. مثال: `gunzip f1.gz`',
            '`bzip2 file` — يضغط بنسبة أعلى ويكون `.bz2`. مثال: `bzip2 f1`',
            '`bunzip2 file.bz2` — يفك ضغط ملف `.bz2`. مثال: `bunzip2 f1.bz2`',
            '`tar -cf archive.tar file...` — يعمل أرشيف من ملفات أو مجلدات (من غير ضغط). مثال: `tar -cf a1.tar h1 h2`',
            '`tar -tf archive.tar` — يعرض محتويات الأرشيف من غير فك. مثال: `tar -tf a1.tar`',
            '`tar -xf archive.tar` — يفك الأرشيف. مثال: `tar -xf a1.tar`',
            '`tar -czf archive.tar.gz dir` — يعمل أرشيف مضغوط بـ gzip في خطوة واحدة. مثال: `tar -czf a1.tar.gz dir1`',
            '`tar -xvf archive.tar` — فك الأرشيف بتفاصيل. مثال: `tar -xvf a1.tar`',
            '`tar -rvf archive.tar file` — يضيف ملف لأرشيف موجود. مثال: `tar -rvf a1.tar f1`',
            '`zip z1.zip f1 h1` — يعمل أرشيف مضغوط بصيغة zip. مثال: `zip z1.zip f1 h1`',
            '`unzip -l z1.zip` — يعرض محتويات الـ zip من غير فك. مثال: `unzip -l z1.zip`',
            '`unzip z1.zip` — يفك الـ zip. مثال: `unzip z1.zip`'
        ] },
        { t: 'note', tone: 'tip', title: 'حروف الـ tar', x: '`c` إنشاء، `x` فك، `t` عرض، `r` إضافة، `f` اسم الملف، `v` تفاصيل، `z` ضغط gzip. فـ `-czf` معناها اعمل أرشيف مضغوط واسمه اللي بعده.' }
    ];

    L.practical = [
        { t: 'h', x: 'تمارين تعملها بإيدك على الترمنال' },
        { t: 'ol', items: [
            'اعمل مجلد اسمه `lab9` جوه الـ home، وادخل فيه بـ `cd`، واتأكد بالـ `pwd`.',
            'اعمل ملفين `f1` و`f2` بـ `touch`، واكتب في `f1` أي كلام بـ `echo hello > f1`، واقراه بـ `cat f1`.',
            'انسخ `f1` لملف اسمه `f3` بـ `cp`، وغيّر اسم `f3` لـ `f4` بـ `mv`.',
            'اعمل أرشيف `a1.tar` فيه `f1` و`f2`، واعرض محتوياته بـ `tar -tf`، وبعدها فكه في مجلد تاني.',
            'اضغط `f1` بـ `gzip`، شوف التفاصيل بـ `gzip -l`، وبعدها فك الضغط بـ `gunzip`.',
            'دوّر على كل الملفات اللي اسمها فيه `passwd` بـ `locate`، وبعدين قارن بـ `whereis passwd`.',
            'اعرض آخر ٥ أوامر استخدمتها بـ `history 5`، ونفّذ واحد منهم بالرقم بـ `history !N`.',
            'اعمل ملف مخفي `.secret` بـ `touch .secret`، وشوفه بـ `ls -a`، وقارن مع `ls` العادي.'
        ] },
        { t: 'note', tone: '', title: 'المصدر', x: 'كل الأوامر فوق من ملف `1-2.pdf` اللي في فولدر «اوامر العملي» تحت مادة Operating Systems في الـ Drive.' }
    ];

    L.sources = 'المصادر: ملف 1-2.pdf (اوامر العملي) — LAB 5 و LAB 6 و LAB 7&8 و LAB 9، وكل أمر مكتوب معاه مثال.';
})();
;

/* ==== os-practical2.js ==== */
/* Second OS practical lesson: Unix/Linux Command Reference (linux commandpdf.pdf). */
(function () {
    var osSub = SITE.subjects.filter(function (s) { return s.id === 'os'; })[0];
    if (!osSub) return;
    var ch = osSub.chapters.filter(function (c) { return c.id === 'linux'; })[0];
    if (!ch) return;

    var exists = ch.lessons.filter(function (l) { return l.id === 'os-lab-l2'; }).length > 0;
    if (!exists) {
        ch.lessons.push({ id: 'os-lab-l2', title: 'الدرس ١١: مرجع أوامر لينكس كامل', sub: 'ورقة مرجعية: ملفات وعمليات وصلاحيات وشبكة', ready: true });
    }

    LESSONS['os-lab-l2'] = {
        subject: 'os', chapter: 'linux', chapterName: 'عملي Linux',
        title: 'الدرس ١١: مرجع أوامر لينكس كامل',
        sub: 'OS · عملي (ورقة Unix/Linux Command Reference)',
        intro: 'ده ملحق للدرس اللي فات، مبني على ملف linux commandpdf.pdf اللي في نفس فولدر «اوامر العملي». الورقة دي بتغطي الحاجات اللي ملف 1-2.pdf مبيتكلمش عنها: إدارة العمليات، الصلاحيات بالـ octal، أوامر الشبكة، والـ shortcuts. كل أمر مكتوب جنبه معناه ومثال.',
        blocks: [
            { t: 'key', x: 'الورقة فيها ٨ أقسام و٧٣ أمر: أوامر الملفات (٢١)، إدارة العمليات (٨)، الصلاحيات (قاعدة الـ octal)، البحث (٦)، معلومات النظام (١٥)، الضغط (٨)، الشبكة (٦)، والـ shortcuts (٨).' },

            { t: 'h', x: '١. أوامر الملفات (File Commands)' },
            { t: 'ul', items: [
                '`ls` — سرد محتويات المجلد. مثال: `ls`',
                '`ls -al` — سرد بتفاصيل + الملفات المخفية. مثال: `ls -al`',
                '`ls -lt` — سرد بتفاصيل مرتب بالأحدث تعديلاً. مثال: `ls -lt`',
                '`cd dir` — تدخل مجلد. مثال: `cd /etc`',
                '`cd` — ترجع للـ home. مثال: `cd`',
                '`pwd` — المسار الحالي. مثال: `pwd`',
                '`mkdir dir` — تعمل مجلد. مثال: `mkdir notes`',
                '`cat > file` — تكتب من الكيبورد جوه الملف لحد Ctrl+D. مثال: `cat > f1`',
                '`more file` — تعرض الملف صفحة صفحة. مثال: `more /etc/passwd`',
                '`head file` — أول ١٠ سطور. مثال: `head /etc/passwd`',
                '`tail file` — آخر ١٠ سطور. مثال: `tail /var/log/syslog`',
                '`tail -f file` — آخر ١٠ سطور ويفضل يتابع الإضافات الجديدة (لوج). مثال: `tail -f /var/log/syslog`',
                '`touch file` — ينشئ ملف أو يحدّث وقته. مثال: `touch f1`',
                '`rm file` — يحذف ملف. مثال: `rm f1`',
                '`rm -r dir` — يحذف مجلد بكل اللي جواه. مثال: `rm -r notes`',
                '`rm -f file` — حذف بالإجبار من غير سؤال. مثال: `rm -f f1`',
                '`rm -rf dir` — حذف مجلد بالإجبار. مثال: `rm -rf build`',
                '`cp file1 file2` — نسخ ملف. مثال: `cp f1 f2`',
                '`cp -r dir1 dir2` — نسخ مجلد كامل (ويعمل dir2 لو مش موجود). مثال: `cp -r src backup`',
                '`mv file1 file2` — تغيير اسم أو نقل (ولو file2 مجلد موجود ينقله جواه). مثال: `mv f1 old.txt`',
                '`ln -s file link` — تعمل symbolic link (اختصار للملف). مثال: `ln -s /etc/hosts hosts_link`'
            ] },

            { t: 'h', x: '٢. إدارة العمليات (Process Management)' },
            { t: 'ul', items: [
                '`ps` — العمليات الشغالة حالياً. مثال: `ps aux`',
                '`top` — شاشة متابعة مباشرة للعمليات واستهلاك المعالج والذاكرة. مثال: `top`',
                '`kill pid` — تنهي عملية بالـ PID بتاعها. مثال: `kill 1234`',
                '`killall proc` — تنهي كل العمليات بالاسم ده. مثال: `killall firefox`',
                '`pkill pattern` — تنهي كل العمليات اللي اسمها يطابق النمط. مثال: `pkill -f python`',
                '`bg` — تكمل عملية موقوفة في الخلفية. مثال: `bg`',
                '`fg` — ترجّع آخر عملية للمقدمة. مثال: `fg`',
                '`fg n` — ترجّع العملية رقم n للمقدمة. مثال: `fg 2`'
            ] },

            { t: 'h', x: '٣. صلاحيات الملفات (File Permission)' },
            { t: 'p', x: 'الصلاحية بتتحسب جمع: **4 = read** و **2 = write** و **1 = execute**، وبتتكتب تلات خانات بالترتيب: owner بعدها group بعدها others. فـ `chmod 755 file` معناها 7 (4+2+1 = rwx) للـ owner، و5 (4+1 = r-x) للـ group، و5 للـ others.' },
            { t: 'code', x: "chmod 755 script.sh    # rwxr-xr-x\nchmod 644 file.txt     # rw-r--r--\nchmod +x script.sh     # ضيف تنفيذ للكل\nls -l script.sh        # اتأكد" },
            { t: 'ul', items: [
                '`chmod octal file` — تغيير الصلاحيات بالأرقام. مثال: `chmod 644 f1`',
                '`4` = read (r)، `2` = write (w)، `1` = execute (x) — بتتجمع لكل خانة. مثال: `chmod 750 f1` = rwxr-x---'
            ] },

            { t: 'h', x: '٤. البحث (Searching)' },
            { t: 'ul', items: [
                '`grep pattern file` — تدور على نص جوه ملف. مثال: `grep root /etc/passwd`',
                '`grep -r pattern dir` — بحث متكرر جوه مجلد وكل اللي تحته. مثال: `grep -r error /var/log`',
                '`command | grep pattern` — تفلتر مخرجات أمر. مثال: `ps aux | grep python`',
                '`locate file` — تلاقي كل الأماكن اللي فيها الملف ده. مثال: `locate passwd`',
                '`find . -name filename` — تدور في المجلد الحالي وتحته بالاسم. مثال: `find . -name "*.pdf"`',
                '`pgrep pattern` — ترجّع الـ PID للعمليات اللي اسمها يطابق النمط. مثال: `pgrep sshd`'
            ] },

            { t: 'h', x: '٥. معلومات النظام (System Info)' },
            { t: 'ul', items: [
                '`date` — التاريخ والوقت. مثال: `date`',
                '`cal` — تقويم الشهر. مثال: `cal`',
                '`uptime` — الجهاز شغال من امتى ومتوسط التحميل. مثال: `uptime`',
                '`w` — مين داخل على الجهاز دلوقتي. مثال: `w`',
                '`whoami` — انت داخل بانهي مستخدم. مثال: `whoami`',
                '`finger user` — معلومات عن مستخدم. مثال: `finger ahmed`',
                '`uname -a` — معلومات الـ kernel كاملة. مثال: `uname -a`',
                '`cat /proc/cpuinfo` — تفاصيل المعالج. مثال: `cat /proc/cpuinfo`',
                '`cat /proc/meminfo` — تفاصيل الذاكرة. مثال: `cat /proc/meminfo`',
                '`man command` — دليل الأمر. مثال: `man ls`',
                '`df` — مساحة الأقراص (بـ `-h` تبقى مقروءة). مثال: `df -h`',
                '`du` — حجم استخدام مجلد. مثال: `du -sh /var/log`',
                '`free` — الذاكرة والـ swap. مثال: `free -h`',
                '`whereis app` — أماكن البرنامج والـ man بتاعه. مثال: `whereis ls`',
                '`which app` — الأمر هيتنفذ من أنهي مسار. مثال: `which python3`'
            ] },

            { t: 'h', x: '٦. الضغط (Compression)' },
            { t: 'ul', items: [
                '`tar cf file.tar file` — تعمل أرشيف tar. مثال: `tar cf a1.tar f1`',
                '`tar xf file.tar` — تفك الأرشيف. مثال: `tar xf a1.tar`',
                '`tar czf file.tar.gz files` — أرشيف مضغوط بـ gzip. مثال: `tar czf a1.tar.gz dir1`',
                '`tar xzf file.tar.gz` — تفك أرشيف gzip. مثال: `tar xzf a1.tar.gz`',
                '`tar cjf file.tar.bz2` — أرشيف مضغوط بـ bzip2. مثال: `tar cjf a1.tar.bz2 dir1`',
                '`tar xjf file.tar.bz2` — تفك أرشيف bzip2. مثال: `tar xjf a1.tar.bz2`',
                '`gzip file` — تضغط ملف لـ `file.gz`. مثال: `gzip f1`',
                '`gzip -d file.gz` — تفك ضغط gzip. مثال: `gzip -d f1.gz`'
            ] },

            { t: 'h', x: '٧. الشبكة (Network)' },
            { t: 'ul', items: [
                '`ping host` — تتأكد إن الجهاز رد على الشبكة. مثال: `ping google.com`',
                '`whois domain` — بيانات تسجيل الدومين. مثال: `whois example.com`',
                '`dig domain` — استعلام DNS للدومين. مثال: `dig google.com`',
                '`dig -x host` — استعلام عكسي (IP → اسم). مثال: `dig -x 8.8.8.8`',
                '`wget file` — تنزيل ملف من لينك. مثال: `wget https://example.com/f.zip`',
                '`wget -c file` — تكمّل تنزيل وقف في النص. مثال: `wget -c https://example.com/f.zip`'
            ] },

            { t: 'h', x: '٨. اختصارات الكيبورد (Shortcuts)' },
            { t: 'ul', items: [
                '`ctrl+c` — توقف الأمر اللي شغال. ',
                '`ctrl+z` — توقف الأمر مؤقتاً، وترجعه بـ `fg` أو تكمله في الخلفية بـ `bg`.',
                '`ctrl+d` — تخرج من الجلسة (زي `exit`).',
                '`ctrl+w` — تمسح كلمة واحدة من السطر.',
                '`ctrl+u` — تمسح السطر كله.',
                '`ctrl+r` — بحث في الأوامر القديمة وانت بتكتب.',
                '`!!` — تعيد تنفيذ آخر أمر. مثال: `sudo !!`',
                '`exit` — تخرج من الجلسة.'
            ] },
            { t: 'note', tone: 'tip', title: 'فرق بيتسأل', x: '`ps` بتشوف العمليات لحظة، و`top` بتتابعها مباشرة. و`kill` بالـ PID، لكن `killall` و`pkill` بالاسم أو النمط. وفي الصلاحيات: 7 = rwx، 6 = rw-، 5 = r-x، 4 = r--.' }
        ],
        practical: [
            { t: 'h', x: 'تمارين على الورقة دي' },
            { t: 'ol', items: [
                'شوف كل العمليات الشغالة بـ `ps aux`، وبعدين ابحث فيها على كلمة معينة بـ `ps aux | grep bash`.',
                'افتح `top` وسيبه ثانيتين وبعدين اخرج بـ `q`.',
                'اعمل ملف `t.txt` واكتب فيه ٢٠ سطر، وشوف أول ١٠ بـ `head` وآخر ١٠ بـ `tail`.',
                'جرّب `chmod 644 t.txt` بعدين `chmod 755 t.txt`، واقرأ الصلاحيات بـ `ls -l` بعد كل مرة.',
                'اعمل مجلد `d1` فيه ملفين، واعمله أرشيف مضغوط `tar czf d1.tar.gz d1`، وبعدين افكه في مكان تاني.',
                'اعمل symbolic link للملف `t.txt` واسمه `t_link` بـ `ln -s`، وشوفه بـ `ls -l`.',
                'اعرف مساحة الأقراص بـ `df -h` والذاكرة بـ `free -h`، وقارن بالأرقام اللي في `cat /proc/meminfo`.',
                'جرّب `ping -c 3 google.com` وبعدها `dig google.com` وشوف الفرق في نوع المعلومة.'
            ] },
            { t: 'note', tone: '', title: 'المصدر', x: 'الأوامر من ملف `linux commandpdf.pdf` (ورقة Unix/Linux Command Reference) في فولدر «اوامر العملي»، ومعاها أمثلة عملية.' }
        ],
        sources: 'المصادر: linux commandpdf.pdf — أقسام File Commands و Process Management و File Permission و Searching و System Info و Compression و Network و Shortcuts.',
        prev: 'os-lab-l1'
    };

    if (LESSONS['os-lab-l1']) { LESSONS['os-lab-l1'].next = 'os-lab-l2'; }
})();
;

/* ==== exams3.js ==== */
/* Database platform quiz answers (official keys). Appends into EXAM_QUESTIONS. */
(function () {
  var K = 'كويز المنصة — موديل ١ (مفتاح رسمي)';
  var more = {

'db-ch1-l1': [
 { src: K, mine: false,
   q: 'The view of File is the same in Operating Systems and in Database Management Systems.',
   a: 'الإجابة الرسمية: **FALSE**.\nفي الـ OS الملف وحدة تخزين على القرص، لكن في الـ DBMS الملف عبارة عن مجموعة **data pages**، والوصول بيتم على مستوى الصفحات والصفوف مش على مستوى الملف كله.' },
 { src: K, mine: false,
   q: 'Database Systems consider a file as ...',
   a: 'الإجابة الرسمية: **A collection of data pages**.\nالـ DBMS بيقسم الملف لصفحات (blocks) وبيقرأ ويكتب صفحة صفحة.' }
],

'db-ch1-l2': [
 { src: K, mine: false,
   q: 'External Schema is designed to allow data access to be customized at the level of individual users.',
   a: 'الإجابة الرسمية: **TRUE**.\nالـ external (view) level هو اللي بيحدد كل مستخدم أو تطبيق بيشوف أنهي جزء من البيانات.' },
 { src: K, mine: false,
   q: 'Data dictionary is considered to be a special type of ...',
   a: 'الإجابة الرسمية: **Data file**.\nالـ data dictionary (system catalog) بيخزن الـ metadata في ملفات بيانات زي أي بيانات تانية.' },
 { src: K, mine: false,
   q: 'Conceptual schema summarizes how to store data and auxiliary data structures such as indexes.',
   a: 'الإجابة الرسمية: **FALSE**.\nاللي بيوصف التخزين والـ indexes هو الـ **internal (physical) schema**، أما الـ conceptual schema فبيوصف الكيانات والعلاقات والـ constraints.' }
],

'db-ch1-l3': [
 { src: K, mine: false,
   q: 'Integrity constraints are enforced when ...',
   a: 'الإجابة الرسمية: **Running a database application**.\nالـ DBMS بيتحقق من الـ constraints وقت تنفيذ العمليات على البيانات، وده اللي بيمنع إدخال بيانات مخالفة.' },
 { src: K, mine: false,
   q: 'In ... architecture, the application program and database system reside at the server machine.',
   a: 'الإجابة الرسمية: **One-tier**.\nفي الـ one-tier البرنامج والـ DBMS على نفس الجهاز (السيرفر)، وفي الـ two-tier البرنامج على العميل والـ DBMS على السيرفر.' },
 { src: K, mine: false,
   q: 'To create, modify and delete conceptual database schema we use ...',
   a: 'الإجابة الرسمية: **SQL-DDL**.\nأوامر CREATE و ALTER و DROP هي أدوات تعريف الـ schema.' }
],

'db-ch2-l1': [
 { src: K, mine: false,
   q: 'Superkey can contain both key and foreign key.',
   a: 'الإجابة الرسمية: **TRUE**.\nأي مجموعة أعمدة بتحدد الصف بشكل فريد تعتبر superkey، حتى لو فيها مفتاح أجنبي.' },
 { src: K, mine: false,
   q: 'Candidate keys in a relation is responsible for differentiating between records.',
   a: 'الإجابة الرسمية: **TRUE**.\nالـ candidate key (والـ primary key اللي بتتختار منها) بتميز كل صف عن التاني بشكل فريد.' },
 { src: K, mine: false,
   q: 'The relation which contains a foreign key is called referencing relation.',
   a: 'الإجابة الرسمية: **TRUE**.\nالجدول اللي فيه الـ FK اسمه **referencing relation**، والجدول اللي الـ FK بيشاور على مفتاحه اسمه **referenced relation**.' },
 { src: K, mine: false,
   q: 'The foreign key in the referencing relation must match the primary key of the referenced relation.',
   a: 'الإجابة الرسمية: **TRUE**.\nقيمة الـ FK لازم تكون موجودة في المفتاح الأساسي للجدول المرجعي، أو NULL لو العلاقة اختيارية.' },
 { src: K, mine: false,
   q: 'NULL value means ...',
   a: 'الإجابة الرسمية: **Not applicable or unknown**.\nالـ NULL مش صفر ومش نص فاضي، معناه إن القيمة مش موجودة أو مش معروفة.' },
 { src: K, mine: false,
   q: 'K is a key for a relation R if K is a superkey, but no proper subset of K is a superkey.',
   a: 'الإجابة الرسمية: **TRUE**.\nده تعريف الـ candidate key: superkey ومفيش منها subset أصغر يفضل superkey.' }
],

'db-ch2-l2': [
 { src: K, mine: false,
   q: 'A relation R can play as referencing and referenced relation.',
   a: 'الإجابة الرسمية: **TRUE**.\nزي جدول EMPLOYEE اللي فيه manager_id مفتاح أجنبي بيشاور على نفس الجدول، فبيعمل الدورين.' }
],

'db-sql-l1': [
 { src: K, mine: false,
   q: 'In SQL-DDL the ... clause is used to set the key constraint.',
   a: 'الإجابة الرسمية: **UNIQUE**.\nالـ UNIQUE بتضمن إن القيم في العمود (أو مجموعة الأعمدة) متتكررش، وهي اللي بتستخدم لتقييد المفتاح.' },
 { src: K, mine: false,
   q: 'In SQL-DDL the ... clause is used to set the domain constraint.',
   a: 'الإجابة الرسمية: **CHECK**.\nالـ CHECK بتحدد شروط على القيم المسموحة في العمود (زي CHECK (age >= 18)).' },
 { src: K, mine: false,
   q: 'In SQL, ... is used to remove a relation R and its definition.',
   a: 'الإجابة الرسمية: **DROP TABLE R**.\nالـ DROP بيمسح الجدول وتعريفه من الـ schema، أما DELETE فبتحذف صفوف بس.' }
]

  };
  for (var k in more) {
    EXAM_QUESTIONS[k] = (EXAM_QUESTIONS[k] || []).concat(more[k]);
  }
})();
;

/* ==== exams-os.js ==== */
/* OS exam questions: final 2026 (10 Jan 2026). Answers written by us, no official key in the folder. */
(function () {
    var S = 'نهائي ٢٠٢٦ (١٠ يناير ٢٠٢٦ - د. شادية سرحان و د. مصطفى الجندي)';
    var add = function (lid, arr) {
        arr.forEach(function (e) { e.src = S; e.mine = true; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    };

    add('os-ch1-l1', [
        { q: 'Embedded computers typically run on a ____ operating system.\na. real-time   b. network   c. clustered   d. Windows XP',
          a: 'الإجابة: **a. real-time**. الأجهزة المدمجة (زي الغسالة والراوتر و ABS العربية) ليها وقت استجابة محدد، فبتحتاج real-time OS.' },
        { q: 'The ____ is a program which is loaded at power-up and initializes all aspects of the system.\na. Bootstrap   b. Main   c. Rom   d. Bootloader',
          a: 'الإجابة: **a. Bootstrap**. الكتاب بيسميه bootstrap program: بيتحمّل أول ما الجهاز يشتغل وبيبدأ تشغيل الـ kernel. (لو الاختيار كان bootloader بس، ده نفس الفكرة لكن المصطلح في المقرر هو bootstrap.)' },
        { q: 'Which of the following operating systems runs on a server and provides the server the capability to manage data, users, groups, etc.?\na. Batch OS   b. Network OS   c. Mobile OS   d. Real-time OS',
          a: 'الإجابة: **b. Network OS**. ده اللي بيدير المستخدمين والمجموعات والملفات على سيرفر ويخدم الأجهزة اللي على الشبكة.' },
        { q: 'A process can be terminated due to ____.\na. normal exit   b. fatal error   c. killed by another process   d. all of the mentioned',
          a: 'الإجابة: **d. all of the mentioned**. العملية بتنتهي إما بانتهاء طبيعي (exit) أو بخطأ قاتل أو لما عملية تانية تقتلها.' },
        { q: 'In a multiprocessing system, processes:\na. Are executed one at a time   b. Can share resources efficiently   c. Are executed in parallel   d. Must communicate using inter-process communication (IPC)',
          a: 'الإجابة: **c. Are executed in parallel**. ده الفرق الأساسي: أكتر من CPU فبيتنفذوا فعلاً في نفس اللحظة. (مشاركة الموارد بكفاءة نتيجة للده، ومش شرط إن كل العمليات تتكلم IPC.)' },
        { q: 'What are the benefits of a multiprocessor system؟ (سؤال مقالي)',
          a: '١) **Increased throughput**: بتنفّذ شغل أكتر في نفس الوقت. ٢) **Economy of scale**: الأجهزة بتشارك الذاكرة والـ peripherals، فأرخص من عدة أنظمة منفصلة. ٣) **Increased reliability**: لو معالج وقع، الباقي يكمّل (graceful degradation و fault tolerance). وبيتحققوا بطريقتين: **Symmetric Multiprocessing (SMP)** كل معالج بيعمل نفس الشغل، أو **Asymmetric** معالج رئيسي بيوزّع على الباقي.' }
    ]);

    add('os-ch1-l2', [
        { q: 'What type of memory stores data in a swap file on a hard drive?\na. Secondary memory   b. Virtual memory   c. Low memory   d. RAM',
          a: 'الإجابة: **b. Virtual memory**. الـ swap file على القرص بيكمّل الـ RAM، والـ OS بيدير الاتنين كمساحة عنوان واحدة اسمها virtual memory.' },
        { q: 'What is a trap/exception?\na. hardware generated interrupt caused by an error   b. software generated interrupt caused by an error   c. user generated interrupt caused by an error   d. none of the mentioned',
          a: 'الإجابة: **b. software generated interrupt caused by an error**. الـ trap (أو exception) بيحصل جوه البرنامج نفسه زي القسمة على صفر أو system call، وبيوصل للـ OS كأنه interrupt.' }
    ]);

    add('os-ch2-l1', [
        { q: 'To access the services of the operating system, the interface is provided by the ____.\na. Library   b. System calls   c. Assembly instructions   d. API',
          a: 'الإجابة: **b. System calls**. البرنامج بيطلب خدمة من الكيرنل عن طريق system call، والـ API (زي Win32 أو POSIX) هي الغلاف اللي بينادي الـ system calls.' }
    ]);

    add('os-ch3-l1', [
        { q: 'When a process is in a "Blocked" state waiting for some I/O service. When the service is completed, it goes to the ____.\na. Ready state   b. Terminated state   c. Suspended state   d. Running state',
          a: 'الإجابة: **a. Ready state**. العملية مش بتقفز على الـ running على طول، بترجع للـ ready والـ dispatcher هو اللي يختارها تاني.' },
        { q: '____ is a section of a process that contains memory dynamically allocated during run time.\na. Heap   b. Stack   c. Code   d. Text',
          a: 'الإجابة: **a. Heap**. الـ heap بيتخصص وقت التشغيل بـ malloc/new، أما الـ stack فللدوال والمتغيرات المحلية، والـ text للكود.' },
        { q: 'A process is a program in execution, it exists in main memory, and it may be ____.\na. Independent or cooperating process   b. I/O bound process or CPU bound process   c. OS process or User process   d. All of them',
          a: 'الإجابة: **d. All of them**. التلات تصنيفات كلها صح وبتتستخدم مع بعض لوصف نفس العملية.' },
        { q: 'The entry of all the PCBs of the current processes is in ____.\na. Process Register   b. Program Counter   c. Process Table   d. Process Unit',
          a: 'الإجابة: **c. Process Table**. كل عملية ليها PCB، والـ PCB متخزن في جدول العمليات اللي الكيرنل بيديره.' },
        { q: 'The address of the next instruction to be executed by the current process is provided by the ____.\na. CPU registers   b. Program counter   c. Process stack   d. Pipe',
          a: 'الإجابة: **b. Program counter**. الـ PC بيحمل عنوان التعليمة الجاية، وبيتحفظ في الـ PCB وقت الـ context switch.' },
        { q: 'Most operating systems (including UNIX, Linux, and Windows) identify processes according to a unique ____.\na. Process counter   b. Process state   c. Process number   d. Process identifier',
          a: 'الإجابة: **d. Process identifier (PID)**. رقم فريد بيميز كل عملية، وبيستخدم في kill و ps وغيرها.' },
        { q: 'Which of the following state transitions is NOT possible?\na. Waiting to running   b. Ready to running   c. Waiting to ready   d. Running to waiting',
          a: 'الإجابة: **a. Waiting to running**. العملية لازم تعدّي على الـ ready الأول؛ الانتقال المباشر من waiting لـ running مش موجود في نموذج الحالات الخمسة.' },
        { q: 'What are the different states of a process؟ (ارسم process state diagram مع وصف قصير)',
          a: 'الحالات: **New** (بيتعمل)، **Ready** (مستنية الـ CPU)، **Running** (بتنفّذ)، **Waiting/Blocked** (مستنية I/O أو حدث)، **Terminated** (خلصت).\nالانتقالات: New → Ready (admitted)، Ready → Running (dispatcher)، Running → Ready (انتهى الـ time slice)، Running → Waiting (طلبت I/O)، Waiting → Ready (خلصت الـ I/O)، Running → Terminated (exit).' },
        { q: 'Give three reasons that cause a process to move from the waiting/blocked state.',
          a: '١) خلصت عملية الـ I/O اللي كانت مستنياها. ٢) وصل الحدث أو الـ signal اللي كانت مستنية (زي انتهاء child أو وصول رسالة من عملية تانية). ٣) انتهت مدة الـ timer أو الـ sleep اللي كانت فيه. وفي التلات حالات بتروح للـ **ready** مش للـ running.' }
    ]);

    add('os-ch3-l2', [
        { q: 'The child process completes execution, but the parent keeps executing, then the child process is known as ____.\na. Orphan   b. Zombie   c. Body   d. Dead',
          a: 'الإجابة: **b. Zombie**. الابن خلص لكن الأب لسه ما ناداش wait()، فسجل الابن بيفضل في جدول العمليات. العكس (الأب يموت والابن عايش) اسمه orphan.' },
        { q: 'A ____ saves the state of the currently running process and restores the state of the next process to run.\na. context switch   b. state switch   c. save and restore   d. none of them',
          a: 'الإجابة: **a. context switch**. بيحفظ PCB العملية الحالية ويحمّل PCB العملية الجاية، ووقته overhead لأن الـ CPU مش بينفّذ شغل مفيد خلاله.' }
    ]);

    add('os-ch5-l1', [
        { q: '____ is a scheduling method in which a process can be interrupted whether they have completed their current task or not.\na. Dynamic   b. Non-Preemptive   c. Preemptive   d. None of them',
          a: 'الإجابة: **c. Preemptive**. الـ OS بيقدر يسحب الـ CPU من العملية قبل ما تخلص (زي RR)، أما non-preemptive فبتفضل شغالة لحد ما تخلص أو تعمل block.' },
        { q: 'In the Round Robin (RR) scheduling: if the quantum (q) is too large, then ____.\na. More context switches will occur   b. Scheduling is the same as FCFS   c. The average turnaround time decrease   d. No effect',
          a: 'الإجابة: **b. Scheduling is the same as FCFS**. لو الـ quantum أكبر من أطول burst، كل عملية بتاخد الـ CPU لحد ما تخلص، فتبقى FCFS. ولو الـ q صغير جداً بيزيد الـ context switching.' },
        { q: 'Which of the following is a solution to the problem of indefinite blockage of low-priority processes?\na. Multilevel queue   b. Aging   c. Starvation   d. None of them',
          a: 'الإجابة: **b. Aging**. بنزوّد أولوية العملية كل ما تستنى مدة أطول، فأي عملية قديمة الأولوية في النهاية بتوصل.' }
    ]);

    add('os-ch5-l2', [
        { q: 'Consider the following processes (burst time and arrival time in ms):\nP0: burst 10, arrival 0\nP1: burst 6, arrival 1\nP2: burst 2, arrival 3\nP3: burst 4, arrival 5\nIf the CPU scheduling policy is SJF (non-preemptive), and if two processes have the same time use FCFS: draw the Gantt chart and calculate the average waiting time and average turnaround time.',
          a: 'الـ Gantt chart: **P0 (0-10) → P2 (10-12) → P3 (12-16) → P1 (16-22)**.\nشرح: عند 0 مفيش غير P0 فيشتغل لحد 10. عند 10 المتاح P1(6) و P2(2) و P3(4)، فالأقصر P2. بعدها P3(4) أقصر من P1(6)، وبعدها P1.\n**Waiting time**: P0=0، P1=16−1=15، P2=10−3=7، P3=12−5=7 → المتوسط = (0+15+7+7)/4 = **7.25 ms**.\n**Turnaround time**: P0=10−0=10، P1=22−1=21، P2=12−3=9، P3=16−5=11 → المتوسط = (10+21+9+11)/4 = **12.75 ms**.' }
    ]);
})();
;

/* ==== exams-swe.js ==== */
/* SWE exam questions: official quiz 2025 key + final 2026 (answers by us). */
(function () {
    var Q = 'كويز ٢٠٢٥ (مفتاح الإجابات الرسمي)';
    var F = 'نهائي ٢٠٢٦ (٣ يناير ٢٠٢٦ - د. فاطمة السيد و د. أحمد يسري)';
    var add = function (lid, arr) {
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    };

    add('se-l8', [
        { src: Q, mine: false, q: '____ is a system test that forces the software to fail.\na. User testing   b. Recovery testing   c. Security testing   d. Development testing',
          a: 'الإجابة الرسمية: **b. Recovery testing**. الاختبار ده بيجبر النظام يفشل عن قصد ويتأكد إنه بيرجع ويستعيد حالته صح.' },
        { src: Q, mine: false, q: 'Which testing ensures the system meets stakeholder requirements?\na. User testing   b. Release testing   c. Development testing   d. None of them',
          a: 'الإجابة الرسمية: **b. Release testing**. الـ release testing بيتأكد إن النظام بيحقق متطلبات الـ stakeholders وقابل للاستخدام بره فريق التطوير.' },
        { src: Q, mine: false, q: 'The testing that focuses on discovering bugs in the system:\na. Release testing   b. User testing   c. System testing   d. Integration testing',
          a: 'الإجابة الرسمية: **c. System testing**. الـ system testing بيختبر النظام كله مع بعضه وبيدور على bugs.' },
        { src: Q, mine: false, q: 'The testing used to verify that protection mechanisms built into a system will protect it from improper access:\na. User testing   b. Recovery testing   c. Security testing   d. Development testing',
          a: 'الإجابة الرسمية: **c. Security testing**.' },
        { src: Q, mine: false, q: '____ is conducted at the developer site by a customer.\na. User testing   b. Recovery testing   c. Alpha testing   d. Beta testing',
          a: 'الإجابة الرسمية: **c. Alpha testing**. الـ alpha بيتعمل عند المطوّر وبمشاركة العميل، والـ beta عند العميل نفسه.' },
        { src: Q, mine: false, q: '____ is conducted at customer sites by the end-user of the software.\na. Integration testing   b. Security testing   c. Alpha testing   d. Beta testing',
          a: 'الإجابة الرسمية: **d. Beta testing**.' },
        { src: Q, mine: false, q: 'Which testing ensures that the system meets its requirements and is good enough for external use?\na. User testing   b. Release testing   c. Development testing   d. None of them',
          a: 'الإجابة الرسمية: **b. Release testing**.' }
    ]);

    add('se-l9', [
        { src: Q, mine: false, q: 'Cyclomatic complexity is equal to:\na. Number of paths   b. Number of edges   c. Number of independent paths   d. None of them',
          a: 'الإجابة الرسمية: **c. Number of independent paths**. الـ cyclomatic complexity بتساوي عدد المسارات المستقلة (basis paths) في الـ control flow graph.' },
        { src: Q, mine: false, q: 'Cyclomatic complexity can be computed using:\na. E-N+1   b. Number of edges   c. E-N+2   d. Number of paths',
          a: 'الإجابة الرسمية: **c. E-N+2** (E = عدد الأضلاع، N = عدد العُقد).' },
        { src: Q, mine: false, q: 'Cyclomatic complexity can be computed using:\na. E-N+1   b. P+1   c. Number of edges   d. Number of paths',
          a: 'الإجابة الرسمية: **b. P+1**، حيث P عدد الـ predicate nodes (العُقد الشرطية). وهي نفس النتيجة اللي بتطلع من E-N+2.' },
        { src: Q, mine: false, q: 'There are several different basis sets for the given control flow graph.\na. True   b. False',
          a: 'الإجابة الرسمية: **a. True**. الـ basis set مش وحيد: ممكن تطلع أكتر من مجموعة مسارات مستقلة صحيحة لنفس الـ graph.' },
        { src: F, mine: true, q: 'Given this code:\nint fun(int status, int count) {\n  if (status < 0) { count = 0; }\n  else { count = count + 10; }\n  while (count > 50) { count -= 5; status += 1; }\n  return status;\n}\nDraw the control flow graph, compute the cyclomatic complexity in three ways, write the basis set of independent paths, and prepare the resultant test cases.',
          a: '**الـ CFG**: عُقد N=6 (١ الشرط if، ٢ then، ٣ else، ٤ شرط while، ٥ جسم while، ٦ return) وأضلاع E=7.\n**Cyclomatic complexity** بتلات طرق: V = E−N+2 = 7−6+2 = **3**؛ V = P+1 = 2+1 = **3** (شرطين: if و while)؛ V = عدد المناطق في الرسم = **3**.\n**المسارات المستقلة**:\n1) 1→2→4→6 (status<0 والـ while مش بتدخل)\n2) 1→3→4→6 (status≥0 والـ while مش بتدخل)\n3) 1→3→4→5→4→6 (الـ while دخلت مرة)\n**Test cases**: (status=−1, count=5) → count=0 وترجع −1؛ (status=1, count=0) → count=10 وترجع 1؛ (status=1, count=45) → count=55 فتدخل اللوب مرة وتبقى count=50 و status=2 وترجع 2.' }
    ]);

    add('se-l1', [
        { src: F, mine: true, q: 'Which software is developed for many users without major changes?\na. Customized software   b. Embedded software   c. Open-source software   d. Generic software',
          a: 'الإجابة: **d. Generic software**. البرامج العامة (off-the-shelf) زي Word و Excel بتتباع لعدد كبير من المستخدمين زي ما هي، عكس الـ customized اللي بتتعمل لعميل معين.' },
        { src: F, mine: true, q: 'What are the key ethical responsibilities of software engineers؟',
          a: '١) **Confidentiality**: يحافظ على سرية معلومات العميل أو صاحب العمل. ٢) **Competence**: ما يقبلش شغل بره خبرته وما يقدّمش معلومات مضللة عن قدراته. ٣) **Intellectual property rights**: يحترم حقوق الملكية الفكرية وما يستخدمش برامج أو كود من غير ترخيص. ٤) **Computer misuse**: ما يستخدمش مهاراته في اختراق أو إيذاء أنظمة غيره. وكل ده مبني على إن مصلحة الجمهور فوق مصلحة صاحب العمل.' }
    ]);

    add('se-l2', [
        { src: F, mine: true, q: 'In incremental development, a common problem is:\na. Slow delivery of increments   b. Low user involvement   c. Excessive documentation   d. Limited visibility of the overall system',
          a: 'الإجابة: **d. Limited visibility of the overall system**. لأن كل increment بيتسلّم لوحده، فمحدش شايف الصورة الكاملة، وده بيخلي المستندات أقل ومشاكل التكامل أكتر.' },
        { src: F, mine: true, q: 'State the main activities of the reuse-oriented software engineering model.',
          a: '١) **Component analysis**: تدور على مكوّنات موجودة تقدر تعيد استخدامها. ٢) **Requirements modification**: تعدّل المتطلبات على ضوء المكوّنات المتاحة. ٣) **System design with reuse**: تصمّم النظام باستخدام المكوّنات دي. ٤) **Development and integration**: تدمج المكوّنات وتطوّر اللي ناقص. الميزة إنه بيقلل التكلفة والوقت، والعيب إن المتطلبات بتتغيّر حسب اللي متاح.' }
    ]);

    add('se-l3', [
        { src: F, mine: true, q: 'Classify each statement as related to an agile software process or a plan-driven process:\n1. A startup continuously updates its web application to meet changing market needs and customer ideas.\n2. A government project requires fixed deadlines and complete documentation for all stages before delivery.\n3. Used for large systems engineering projects where a system is developed at several sites.\n4. A small team builds a mobile app and releases updates every two weeks based on user feedback.\n5. When the delivery time is not a problem.',
          a: '1) **Agile** (تغيير مستمر واستجابة لملاحظات المستخدم). 2) **Plan-driven** (مواعيد ثابتة ومستندات كاملة لكل مرحلة). 3) **Plan-driven** (أنظمة كبيرة وفرق في أماكن مختلفة). 4) **Agile** (إصدارات كل أسبوعين وملاحظات المستخدمين). 5) **Plan-driven** (لو الوقت مش مشكلة تقدر تخطط وتوثّق كل حاجة قبل التنفيذ).' },
        { src: F, mine: true, q: 'Which approach focuses on designing software so it can be modified easily?\na. Change tolerance   b. Change avoidance   c. Reuse-oriented approach   d. Waterfall approach',
          a: 'الإجابة: **a. Change tolerance**. إن التصميم يستحمل التغيير. أما change avoidance فمعناها إنك تقلل التغيير نفسه (زي ما في الـ waterfall بجمع المتطلبات مرة واحدة).' }
    ]);

    add('se-l4', [
        { src: F, mine: true, q: 'A requirement stating "The system shall calculate the sales tax for every transaction" is a:\na. Domain requirement   b. Functional requirement   c. Non-functional requirement   d. Design requirement',
          a: 'الإجابة: **b. Functional requirement**. بيوصف خدمة أو وظيفة محددة النظام لازم يعملها، مش صفة جودة (زي السرعة أو الأمان).' },
        { src: F, mine: true, q: 'The system should be able to handle up to 10,000 concurrent users. This is a:\na. External requirement   b. Product requirement   c. Organizational requirement   d. None of them',
          a: 'الإجابة: **b. Product requirement**. في تصنيف Sommerville للـ non-functional requirements، متطلبات الأداء والاعتمادية بتاعة المنتج نفسه بتتسمى product requirements، والـ organizational بتتعلق بسياسات الشركة، والـ external بعوامل خارجية زي التشريعات.' },
        { src: F, mine: true, q: 'Explain briefly three techniques used for requirements elicitation.',
          a: '١) **Interviews**: مقابلات مع المستخدمين وأصحاب المصلحة، مفتوحة أو محددة الأسئلة. ٢) **Questionnaires / surveys**: أسئلة مكتوبة لعدد كبير من الناس. ٣) **Observation (ethnography)**: تراقب المستخدم وهو شغال على النظام الفعلي عشان تفهم الخطوات الحقيقية. وفيه كمان **focus groups** و **prototyping**.' }
    ]);

    add('se-l5', [
        { src: F, mine: true, q: 'Guards in a state chart diagram specify conditions that must be true for a transition to occur.\na. True   b. False',
          a: 'الإجابة: **a. True**. الـ guard شرط بيتكتب جنب الـ transition في صورة [condition]، والانتقال ما بيحصلش غير لو الشرط ده اتحقق.' },
        { src: F, mine: true, q: 'What happens when a Flow Final Node is reached in one branch of an activity diagram?\na. All branches stop   b. Only current branch ends   c. Start concurrent flows   d. Activity restarts',
          a: 'الإجابة: **b. Only current branch ends**. الـ flow final بتنهي المسار اللي وصلها بس؛ الـ activity final (الدائرة السودة) هي اللي بتنهي النشاط كله.' }
    ]);

    add('se-l7', [
        { src: F, mine: true, q: 'In a sequence diagram, a message that requires the sender to receive a reply before continuing is a:\na. Asynchronous message   b. Synchronous message   c. Return message   d. Message to self',
          a: 'الإجابة: **b. Synchronous message**. الـ synchronous (برأس solid arrow) بيستنى الـ return، والـ asynchronous (برأس open arrow) بيكمّل على طول.' }
    ]);

    add('se-l8', [
        { src: F, mine: true, q: 'Which testing level can combine code-based and functional testing techniques?\na. Unit testing   b. System testing   c. Integration testing   d. Acceptance testing',
          a: 'الإجابة: **c. Integration testing**. الـ unit testing بيعتمد على الكود (white-box)، والـ system testing على الوظائف (black-box)، والـ integration بيخلط الاتنين لأنه بيختبر طريقة تجميع المكوّنات مع بعض.' },
        { src: F, mine: true, q: 'Which testing is done by developers before release and by users after release?\na. Alpha — developers; Beta — users   b. Alpha — users; Beta — developers   c. Alpha — functional; Beta — structural   d. Alpha — unit; Beta — system',
          a: 'الإجابة: **a. Alpha — developers; Beta — users**.' },
        { src: F, mine: true, q: 'Which testing confirms the software can be deployed to the end users?\na. Unit testing   b. Integration testing   c. Alpha testing   d. Release testing',
          a: 'الإجابة: **d. Release testing**. بيتأكد إن النظام جاهز يستخدم بره فريق التطوير.' }
    ]);
})();
;

/* ==== exams-asm.js ==== */
/* Assembly exam questions: final 2026 (13 Jan 2026, CSW324, Assoc. Prof. R. Orban). Answers by us. */
(function () {
    var S = 'نهائي ٢٠٢٦ (١٣ يناير ٢٠٢٦ - د. رشا اوربان) CSW324';
    var add = function (lid, arr) {
        arr.forEach(function (e) { e.src = S; e.mine = true; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    };

    add('asm-ch1', [
        { q: 'Assembly language is still widely used today primarily because it ____.\na. Is easier to write than high-level languages   b. Provides maximum portability across platforms   c. Offers precise control over hardware and performance   d. Eliminates the need for compilers',
          a: 'الإجابة: **c. Offers precise control over hardware and performance**. عشان كده بيتستخدم في الـ drivers والأنظمة المدمجة وأجزاء الأداء الحساسة، مش لأنه أسهل ولا لأنه portable.' },
        { q: 'On the x86 architecture, which of the following best defines a DWORD?\na. 8 bits   b. 16 bits   c. 32 bits   d. 64 bits',
          a: 'الإجابة: **c. 32 bits**. DWORD = double word = 32 بت، و WORD = 16، و BYTE = 8، و QWORD = 64.' },
        { q: 'Determine the sign of the 16-bit hexadecimal integer A7B9h, indicating P for positive and N for negative.\na. P   b. N',
          a: 'الإجابة: **b. N**. أعلى بت في A7B9h = 1 (لأن A = 1010)، فأعلى بت متضبط، والعدد سالب في التمثيل الموقّع.' },
        { q: 'In the instruction execution cycle, which stage occurs first?\na. Decode   b. Execute   c. Fetch   d. Store',
          a: 'الإجابة: **c. Fetch**. الدورة: fetch (جلب التعليمة) → decode (فكها) → execute (تنفيذها) → وأحياناً store للنتيجة.' },
        { q: 'In DOS, which executable format is limited to 64 KB and has no header?\na. EXE   b. DLL   c. COM   d. SYS',
          a: 'الإجابة: **c. COM**. ملف الـ COM صورة مباشرة للكود بدون header وبحد أقصى 64 كيلوبايت، عكس الـ EXE اللي فيه header.' }
    ]);

    add('asm-ch3', [
        { q: 'Compared to RISC, CISC architecture generally requires ____.\na. Fewer transistors   b. More transistors for microcode and control logic   c. Uniform instruction size   d. Simpler pipelining',
          a: 'الإجابة: **b. More transistors for microcode and control logic**. الـ CISC فيه تعليمات معقّدة ومتغيرة الطول، فبيحتاج وحدة تحكم أكبر، بينما RISC تعليماته بسيطة وثابتة الطول فبيسهّل الـ pipelining.' },
        { q: 'Which MASM directive is used to define a procedure?\na. .CODE   b. PROC / ENDP   c. .PROC / ENDP   d. INVOKE',
          a: 'الإجابة: **b. PROC / ENDP**. بتكتب `name PROC` ... `name ENDP`، والـ INVOKE بتنادي إجراء مش بتعرّفه.' },
        { q: 'Which MASM directive is used to declare uninitialized data?\na. BYTE   b. .DATA?   c. DWORD   d. .STACK',
          a: 'الإجابة: **b. .DATA?**. الجزء ده مخصص للمتغيرات غير المهيّأة، فمش بياخد مساحة في الملف التنفيذي.' }
    ]);

    add('asm-ch4', [
        { q: 'Using the 2\'s complement method, what is the result of the binary subtraction 00000110₂ − 00000011₂?\na. 00000110₂   b. 00000011₂   c. 11111010₂   d. 00001010₂',
          a: 'الإجابة: **b. 00000011₂**. 6 − 3 = 3 = 00000011₂.' },
        { q: 'Which flags are copied into AH by the LAHF instruction?\na. CF, ZF, SF, OF   b. CF, PF, AF, ZF, SF   c. CF, IF, DF, OF   d. ZF, SF only',
          a: 'الإجابة: **b. CF, PF, AF, ZF, SF**. الـ LAHF بينقل الخمس أعلام دي لـ AH بالترتيب SF ZF 0 AF 0 PF 1 CF.' },
        { q: 'What happens to the Carry Flag (CF) when executing NEG operand?\na. Always cleared   b. Set only if operand is zero   c. Set if operand is nonzero   d. Unaffected',
          a: 'الإجابة: **c. Set if operand is nonzero**. الـ NEG بيطرح المعامل من صفر، فبيطلع استلاف إلا لو المعامل نفسه صفر.' },
        { q: 'What is the maximum value that can be stored in a BYTE variable?\na. 127   b. 255   c. 1024   d. 64K',
          a: 'الإجابة: **b. 255**. البايت غير الموقّع من 0 لـ 255؛ والـ 127 هو أقصى قيمة للـ SBYTE الموقّع.' },
        { q: 'Identify the invalid MOV instruction and explain why:\na. mov ax, bx   b. mov al, BYTE PTR [si]   c. mov [di], cx   d. mov [si], [di]',
          a: 'الإجابة: **d. mov [si], [di]** غير صحيحة، لأن MOV ما بتنقلش من الذاكرة للذاكرة مباشرة؛ لازم تعدّي على ريجستر. باقي التعليمات سليمة (a و c نقل بين ريجستر وذاكرة، و b بتحمّل بايت من الذاكرة في AL).' },
        { q: 'What value will AL contain after these instructions?\nmov al, 7Ah\nnot al\nmov al, 3Dh\nand al, 74h',
          a: '**AL = 34h**. الـ `not al` بيتنفّذ لكن قيمته بتتمسح بالـ `mov al,3Dh`. وبعدين 3Dh AND 74h = 0011 1101 & 0111 0100 = **0011 0100 = 34h**.' },
        { q: 'What value will (EAX) contain after the following instructions?\n.data\ndval DWORD 12345678h\n.code\nmov ax, 3\nmov WORD PTR dVal+2, ax\nmov eax, dVal',
          a: '**EAX = 00035678h**. الـ `mov WORD PTR dVal+2, ax` بيكتب 3 في أعلى كلمتين (الجزء العلوي) من dval، فيبقى 0003 5678h.' },
        { q: 'In the following instruction sequence, show the values of the Carry, Zero, and Sign flags after `test al,00001000b`:\nmov al, 00011111b\ntest al, 00001000b',
          a: '**CF = 0 و ZF = 0 و SF = 0**. الـ `test` بيعمل AND من غير ما يخزّن: 0001 1111 & 0000 1000 = **0000 1000**، النتيجة مش صفر (ZF=0) وأعلى بت فيها صفر (SF=0)، والـ test بيصفّر الـ CF دايماً.' },
        { q: 'What value will the destination registers contain?\n.data\narrD BYTE 10h, 20h, 30h, 40h\narrW WORD 1000h, 2000h, 3000h\narrD2 DWORD 1, 2, 3, 4, 5\n.code\nmov eax, LENGTHOF arrD\nmov ebx, SIZEOF arrW\nmov ecx, TYPE arrB',
          a: '**EAX = 4** (عدد عناصر arrD) و **EBX = 6** (عدد بايتات arrW: ٣ عناصر × ٢ بايت). سطر ECX مكتوب فيه `arrB` وهو مش معرّف في الكود، ولو المقصود `arrD` فـ **ECX = 1** (حجم عنصر BYTE).' }
    ]);

    add('asm-ch6', [
        { q: 'Implement the following pseudocode in Assembly (with short-circuit evaluation), assuming A, B and N are 32-bit signed integers, and using CMP for the comparisons:\nwhile N > 0\n  if N != 3 AND (N < A OR N > B)\n    N = N - 2\n  else\n    N = N - 1\n  end while',
          a: '```asm\nINCLUDE Irvine32.inc\n.data\nA SDWORD 20\nB SDWORD 5\nN SDWORD 10\n.code\nmain PROC\nL1:  cmp  N, 0            ; while N > 0\n     jle  Done\n     cmp  N, 3            ; if N == 3 نروح للـ else على طول\n     je   ElsePart\n     cmp  N, A            ; N < A ?\n     jl   ThenPart\n     cmp  N, B            ; N > B ?\n     jg   ThenPart\n     jmp  ElsePart\nThenPart:\n     sub  N, 2\n     jmp  L1\nElsePart:\n     sub  N, 1\n     jmp  L1\nDone:\n     call DumpRegs\n     exit\nmain ENDP\nEND main\n```\nالـ short-circuit باين في الترتيب: أول حاجة بنختبر `N != 3`، ولو طلعت غلط (يعني N=3) بنروح للـ else من غير ما نختبر باقي الشرط.' },
        { q: 'Write an assembly program to compute A = (A + B) − (C + D) using the registers EAX, EBX, ECX and EDX.',
          a: '```asm\nINCLUDE Irvine32.inc\n.data\nA DWORD 10\nB DWORD 20\nC DWORD 30\nD DWORD 40\n.code\nmain PROC\n     mov eax, A\n     mov ebx, B\n     add eax, ebx      ; EAX = A + B\n     mov ecx, C\n     mov edx, D\n     add ecx, edx      ; ECX = C + D\n     sub eax, ecx      ; EAX = (A+B) - (C+D)\n     mov A, eax        ; نخزّن الناتج في A\n     call WriteInt     ; الناتج = -40\n     call Crlf\n     exit\nmain ENDP\nEND main\n```\nبالقيم 10 و20 و30 و40 الناتج 30 − 70 = **−40**.' }
    ]);
})();
;

/* ==== exams-ai.js ==== */
/* AI exam questions: final 2026 (17 Jan 2026, AI301, Dr Sara Sweidan) - Model A and Model B. Answers by us (no answer key in the folder). */
(function () {
    var SA = 'نهائي ٢٠٢٦ - Model A (١٧ يناير ٢٠٢٦ - د. سارة سويدان) AI301';
    var SB = 'نهائي ٢٠٢٦ - Model B (١٧ يناير ٢٠٢٦ - د. سارة سويدان) AI301';
    var add = function (lid, src, arr) {
        arr.forEach(function (e) { e.src = src; e.mine = true; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    };

    /* ================= Model A ================= */
    add('ai-l1', SA, [
        { q: 'Adversarial search problems typically operate in a:\na. Cooperative environment   b. Random environment   c. Competitive environment   d. Fully observable environment',
          a: 'الإجابة: **c. Competitive environment**. الـ adversarial search زي minimax بيشتغل لما يكون فيه agent تاني هدفه عكس هدفك، فالبيئة competitive. وملحوظة: البيئة ممكن تكون partially observable برضه (زي كروت الخصم) فالإجابة (d) غلط.' },
        { q: 'A frame in Artificial Intelligence is best defined as:\na. A primitive data type   b. A numerical data structure   c. A structured method for representing knowledge   d. A search strategy',
          a: 'الإجابة: **c. A structured method for representing knowledge**. الـ frame هو طريقة لتمثيل المعرفة على شكل كائن/سجل فيه slots وقيمها (زي frame لـ "عربية": wheels = 4، engine = ...). مش نوع بيانات ولا خوارزمية بحث.' },
        { q: 'In a language translation system, what determines the complexity of the task environment?\na. The number of languages and phrases to be translated   b. The visibility of input sentences   c. The static nature of grammar rules   d. The deterministic output generation',
          a: 'الإجابة: **a. The number of languages and phrases to be translated**. لو النظام بيترجم بين لغتين بس، الفضاء أصغر بكتير من نظام بيترجم بين ١٠ لغات وبعدد كبير من الجمل. عدد الاحتمالات اللي الـ agent لازم يتعامل معاها هو اللي بيحدد التعقيد.' },
        { q: 'If any change occurs in the environment, ____ requires updating.\na. goal-based agent   b. utility-based agent   c. reflex-based agent   d. learning-based agent',
          a: 'الإجابة: **c. reflex-based agent**. الـ reflex agent بيشتغل بقواعد condition-action مربوطة بالـ percept الحالي، فأي تغيير في البيئة لازم يتترجم لتحديث في القواعد/الـ state الداخلي اللي بيقرر بيها. (لو الدكتور كان قاصد model-based reflex agent فالسبب نفسه: الـ internal state بتاعه لازم يتحدّث مع كل تغيير).' },
        { q: '[Model A] For each of the following activities, give a PEAS description of the task environment and characterize it in terms of the properties:\n• Playing soccer\n• Shopping for used AI books on the Internet',
          a: '**Playing soccer (robot player)**\nP (Performance): عدد الأهداف المسجّلة، منع الأهداف، الحفاظ على الاستحواذ، عدم الخروج عن الملعب.\nE (Environment): الملعب، الكورة، اللاعبين التانيين، الحكم، الجمهور.\nA (Actuators): الرجلين (running/kicking)، الرأس، الـ wheels أو المفاصل، ولو فيه تواصل: مكبّر صوت.\nS (Sensors): كاميرا، حساسات مسافة/IR، gyroscope، ميكروفون، لمس.\nالخصائص: **partially observable** (مش شايف كل الملعب)، **multi-agent** (تعاوني وعدائي في نفس الوقت)، **stochastic** (النتيجة مش مضمونة)، **dynamic** (الملعب بيتغير أثناء التفكير)، **continuous**، **sequential**، **unknown** (القواعد والخصم مش معروفين بالكامل).\n\n**Shopping for used AI books on the Internet**\nP: السعر النهائي + جودة الكتاب + سرعة الوصول + مصداقية البائع.\nE: الإنترنت، المواقع، صفحات الكتب، البائعين، وسيلة الدفع والشحن.\nA: fill forms، click، scroll، send messages.\nS: HTML pages، search results، emails، ratings.\nالخصائص: **partially observable** (مش شايف الكتاب فعليًا)، **multi-agent** (بائعين ومشترين تانيين)، **stochastic** (السعر والتوافر بيتغيروا)، **dynamic**، **sequential**، **semi-static/unknown** (قواعد المواقع ممكن تتغير)، البيئة **discrete** إلى حد كبير (خطوات واختيارات).' },
        { q: '[Model A] Describe briefly only two from the following:\n1) Systems that "Act/Behave Rationally", and systems that "Act/Behave Humanly".\n2) "Weak AI Hypothesis" versus the "Strong AI Hypothesis".\n3) The two most fundamental concerns of AI researchers (Generalization / learning).\n4) Intelligent Agents.',
          a: 'اختار أي اتنين من الأربعة:\n**1) Act Humanly vs Act Rationally**: act humanly يعني السلوك يبقى مشابه للإنسان (زي Turing Test)، و act rationally يعني اختيار الفعل اللي بيحقق أفضل نتيجة متوقعة. الـ rational أعم وأدق لأنه مش محتاج يقلّد أخطاء الإنسان.\n**2) Weak vs Strong AI**: الـ Weak AI بتتصرف بذكاء من غير وعي، والـ Strong AI معناها إن الماكينة عندها mind/consciousness فعلاً مش مجرد محاكاة.\n**3) Generalization / learning**: التعميم على حالات جديدة + التحسّن مع الخبرة.\n**4) Intelligent Agents**: أي حاجة بتستقبل percepts وتعمل actions، والـ rational agent بيختار الفعل اللي بيزوّد الأداء المتوقع.' },
        { q: '[Model A] Through the differences between agent functions and agent programs, explain: 1- Can there be more than one agent program that implements a given agent function? Give an example, or show why one is not possible.',
          a: 'الإجابة: **أيوه، ممكن.** الـ agent function هي الـ mapping من percept sequence إلى action، والـ agent program هو الكود اللي بينفّذ الـ mapping ده على architecture معينة. نفس الـ function ممكن تتنفّذ بأكتر من برنامج: مثلاً agent function بتقول "امشي لحد ما تلاقي حيطة" ممكن تتكتب بـ loop جوه main، أو بـ recursion، أو بـ state machine، أو بلغة تانية خالص. المهم نفس الـ input → نفس الـ output، والتفاصيل الداخلية مش بتهم الـ function.' },
        { q: '[Model A] Through the differences between agent functions and agent programs, explain: 2- Suppose we keep the agent program fixed but speed up the machine by a factor of two. Does that change the agent function?',
          a: 'الإجابة: **لأ، الـ agent function ما بتتغيرش.** الـ function بتتحدد بالـ program + الـ architecture مع بعض؛ لو الـ program ثابت، نفس الـ percept sequence هتدي نفس الـ action، بس بسرعة أكبر. ملاحظة مهمة: الـ agent ممكن ياخد **actions أكتر** في نفس الوقت الحقيقي (لأنه أسرع)، فالسلوك الفعلي في العالم بيختلف، لكن الـ function نفسها زي ما هي.' },
        { q: '[Model A] Which of the following are true and which are false and why? [1] Adversarial search (game-theoretic) search is typically applied in environments where uncertainty primarily emerges from the strategic decision-making of multiple competing agents.',
          a: 'الإجابة: **True**. الـ adversarial search بيستخدم في بيئات فيها أكتر من agent بيهمهم مصالح متضاربة (زي الشطرنج)، وعدم اليقين الأساسي فيها جاي من قرارات الخصم، مش من randomness في البيئة.' },
        { q: '[Model A] True or false and why? [2] Effective rational reasoning presupposes an agent\'s ability to examine and reflect upon its own internal reasoning processes.',
          a: 'الإجابة: **False**. الـ rational agent هو اللي بيختار الفعل اللي بيزوّد الـ expected performance، وده مش شرط إنه يفكر في طريقة تفكيره. أغلب الأنظمة الذكية (زي search agents) بتشتغل من غير أي self-reflection على عملياتها الداخلية.' },
        { q: '[Model A] True or false and why? [3] Decision-making in dynamic environments is complicated by the possibility that relevant aspects of the environment may evolve during the agent\'s deliberation process.',
          a: 'الإجابة: **True**. في البيئة الـ dynamic البيئة بتتغير والـ agent لسه بيفكر، فالقرار اللي كان صح وقت ما بدأ التفكير ممكن يبقى غلط وقت التنفيذ. عشان كده الـ agents في البيئات الديناميكية بتحتاج react سريع أو continuous planning.' },
        { q: '[Model A] True or false and why? [4] The WebCrawler Softbot determines which hyperlinks to follow by interpreting the visual structure and content of web pages.',
          a: 'الإجابة: **False**. الـ Softbot بيقرأ الـ HTML نفسه (tags والـ hrefs والنص) وبيستخرج اللينكات من الـ structure، مش من شكل الصفحة المرئي. الصفحة عنده بيانات نصية مش صورة.' },
        { q: '[Model A] True or false and why? [5] Within the Eight Queens problem, the term phenotype may be used to denote the quality measure associated with a particular board configuration.',
          a: 'الإجابة: **False**. الـ phenotype هو **التكوين نفسه** (ترتيب الوزيرات على الرقعة)، والـ quality measure اسمها **fitness**. الخلط بينهم غلط شائع في أسئلة الـ genetic algorithms.' }
    ]);

    add('ai-l2', SA, [
        { q: 'A search problem is formally defined starting from the:\na. Intermediate state   b. Final state   c. Initial state   d. Goal test',
          a: 'الإجابة: **c. Initial state**. صياغة المسألة بتبدأ من الـ initial state، ومعاها actions، transition model، goal test، و path cost. الـ intermediate states بتظهر بعد ما البحث يبدأ، والـ goal هو اللي بنقيس عليه في الآخر.' }
    ]);

    add('ai-l3', SA, [
        { q: '[Model A] Consider a state space where the start state is number 1 and each state k has two successors: numbers 2k and 2k + 1.\na. Draw the portion of the state space for states 1 to 15.\nb. Suppose the goal state is 11. List the order in which nodes will be visited for breadth-first search, depth-limited search with limit 3, and iterative deepening search.',
          a: '**a. الشجرة** (من 1 لـ 15):\n1 → 2, 3\n2 → 4, 5\n3 → 6, 7\n4 → 8, 9\n5 → 10, 11\n6 → 12, 13\n7 → 14, 15\n\n**b. الترتيب**\n**BFS**: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, **11** (بيخلص المستوى الأول والتاني والتالت لحد ما يلاقي 11 عند العمق 3).\n**DLS(limit=3)**: 1, 2, 4, 8, 9, 5, 10, **11** (بينزل لآخر حد ثم يرجع).\n**IDDFS**:\nlimit 0: 1\nlimit 1: 1, 2, 3\nlimit 2: 1, 2, 4, 5, 3, 6, 7\nlimit 3: 1, 2, 4, 8, 9, 5, 10, **11** (ووقف عند الهدف).\n\nملاحظة: IDDFS بيرجع يعيد المستويات من الأول كل مرة، وده اللي بيخليه يوصل للهدف بأقل عمق مع مساحة تخزين صغيرة زي DFS.' },
        { q: '[Model A] True or false, explain: Breadth-first search is complete even if zero step costs are allowed.',
          a: 'الإجابة: **True**. الـ completeness بتاعة BFS معتمدة على إن الـ branching factor محدود، مش على تكاليف الخطوات. لو كل التكاليف = 0، BFS برضه هيلاقي الحل (لأنه بيجرب كل المستويات)، لكنه مش هيضمن إنه **optimal** لو التكاليف مختلفة. الـ optimality هي اللي بتتكسر مع التكاليف، مش الـ completeness.' }
    ]);

    add('ai-l4', SA, [
        { q: '[Model A] True or false, explain: h(n) = 0 is an admissible heuristic for the 8-puzzle.',
          a: 'الإجابة: **True**. الـ admissible معناها إن الـ heuristic ما تزيدش أبدًا عن التكلفة الحقيقية للوصول للهدف. و h(n) = 0 دايمًا ≤ أي تكلفة حقيقية (التكلفة مش سالبة)، فهي admissible (بس ضعيفة جدًا: بتحوّل A* لـ uniform cost search من غير أي توجيه).' },
        { q: '[Model A] Using the given edge costs and heuristic values:\n• Edge costs: S→B (9), S→D (7), B→C (4), C→F (12), D→C (14), F→G (9), C→E (17), E→G (5)\n• Heuristic: S=21, B=18, C=12, D=14, E=5, F=8, G=0\n[1] Draw the state space graph. [2] Find the optimal solution from S to G using UCS and A*. [3] Indicate whether each algorithm\'s solution is optimal.',
          a: '**1) الجراف**:\nS → B (9), S → D (7)\nB → C (4), D → C (14)\nC → F (12), C → E (17)\nF → G (9), E → G (5)\n\n**2) UCS** (نفك أصغر g):\nS(0) → D(7) → B(9) → C عبر B (9+4=13، أحسن من 7+14=21) → F(13+12=25) → E(13+17=30) → G عبر F (25+9=**34**) → G عبر E (30+5=35، أسوأ).\nالحل: **S → B → C → F → G = 34**.\n\n**A*** (نفك أصغر f = g + h):\nf(S)=21 → نفك S. f(B)=9+18=27، f(D)=7+14=21 → نفك D. عبر D: g(C)=21، f=33. الأصغر B(27) → نفك B. g(C)=13، f=25 (أحسن) → نفك C(25). F: g=25، f=33. E: g=30، f=35. نفك F(33) → G: g=34، f=34. نفك G(34) ونقف.\nالحل: **S → B → C → F → G = 34**.\n\n**3) هل الحل optimal؟**\nUCS: **أيوه** دايمًا optimal مع تكاليف موجبة.\nA*: **أيوه** optimal، لأن الـ heuristic admissible (h(B)=18 ≤ 25، h(C)=12 ≤ 21، h(D)=14 ≤ 35، h(E)=5 ≤ 5، h(F)=8 ≤ 9، h(G)=0). لاحظ إن A* فكّ نودز أقل من UCS (مفكش E)، ووصل لنفس الحل.' },
        { q: '[Model A] Discuss the key operators in genetic algorithms in brief.',
          a: 'الإجابة (مش من المحاضرات، دي إجابة عامة عشان السؤال جاي في الورقة):\n1) **Selection**: اختيار الأفراد الأحسن (بالـ fitness) عشان يتناسلوا، زي roulette wheel أو tournament selection.\n2) **Crossover (recombination)**: خلط جينات أب وأم لإنتاج offspring، زي single-point crossover.\n3) **Mutation**: تغيير عشوائي صغير في جين عشان نحافظ على التنوع ونمنع الوقوع في local optimum.\n4) **Elitism** (اختياري): نقل أفضل فرد/أفراد زي ما هم للجيل الجديد.\n5) **Replacement**: تحديد مين يكمل للجيل اللي بعده.\nالـ loop: population → fitness → selection → crossover → mutation → new population، وبتتكرر لحد ما نوصل لحل مقبول أو عدد أجيال معيّن.' }
    ]);

    add('ai-l5', SA, [
        { q: '[Model A] Draw a 3-level game tree with branching factor 2 for the minimax algorithm with alpha-beta pruning. Use these leaf node values: Set 1: {2, 3, 1, 5, 4, 7, 6, 2}. Identify the optimal value for the root and explain any cut-off points.',
          a: '**الشجرة**: الجذر MAX، تحته مستوى MIN، تحته مستوى MAX، والـ 8 أوراق اتقسمت: (2,3) (1,5) (4,7) (6,2).\n\n**Minimax من تحت لفوق**:\nمستوى MAX: max(2,3)=3، max(1,5)=5، max(4,7)=7، max(6,2)=6.\nمستوى MIN: min(3,5)=3، min(7,6)=6.\nالجذر MAX: max(3,6) = **6**.\n\n**alpha-beta**: بعد الشجرة الشمال، alpha عند الجذر = 3. في الشمال التاني، أول نود MAX بتطلع 7 (> 3) فمفيش قطع، وتاني نود MAX بتطلع 6، فالـ MIN بيطلع 6.\n**الـ cut-off**: في الشجرة دي **مفيش أي قطع**، لأن كل قيم الشمال التاني (7 و 6) أكبر من alpha = 3، فمفيش سبب يخلينا نوقف. ده بيوضح إن alpha-beta مش بتضمن قطع دايمًا: القطع بيحصل لما نلاقي قيمة ≤ alpha في نود MIN (أو ≥ beta في نود MAX).' }
    ]);

    add('ai-l7', SA, [
        { q: '[Model A] Determine whether a goal-driven or a data-driven search would be preferable for solving each of the following problems. Justify your answer.\n1- A patient presents with a specific diagnosis hypothesis suggested by another physician. You want to determine whether the patient\'s symptoms and test results support this diagnosis.\n2- A research system analyzes experimental data without any predefined hypothesis, aiming to discover new patterns or relationships.\n3- An archaeologist has uncovered multiple artifacts and wants to determine which ancient civilization they belong to, without having a specific civilization in mind.\n4- A financial system monitors transactions in real time to identify suspicious behavior patterns, without targeting a specific fraud case.\n5- Given a completed Sudoku grid, determine whether it can be generated from a valid sequence of legal moves starting from an empty grid.',
          a: '**1- Goal-driven** (backward): عندنا الهدف/الفرضية (التشخيص) جاهزة، فبنمشي بالعكس وندور على الأدلة (symptoms و tests) اللي تثبتها.\n**2- Data-driven** (forward): مفيش فرضية، فبنبدأ من الـ data ونطلع منها patterns.\n**3- Data-driven**: بدأنا من الآثار (data) ومفيش civilization محددة في الدماغ، فالـ inference بيمشي مع البيانات.\n**4- Data-driven**: النظام بيراقب الـ transactions ويستنتج شبهة من غير هدف محدد، فماشي forward من الـ data.\n**5- Goal-driven**: الهدف هو الـ grid النهائي، فبندور بالعكس: هل ممكن نوصل له من رقعة فاضية بخطوات قانونية (زي ما بنحل بالـ backward من الحالة النهائية).\n\nالقاعدة: **goal-driven = نبدأ من الهدف ونرجع للبيانات (backward)**، و**data-driven = نبدأ من البيانات ونمشي للنتيجة (forward)**.' }
    ]);

    /* ================= Model B ================= */
    add('ai-l1', SB, [
        { q: 'Which statement best represents the core objective of Artificial Intelligence?\na. Programming computers with fixed rules   b. Storing large volumes of human knowledge   c. Making machines capable of intelligent behavior   d. Designing faster algorithms',
          a: 'الإجابة: **c. Making machines capable of intelligent behavior**. ده تعريف الـ AI: إننا نخلي الماكينة تتصرف بذكاء (perceive + reason + act)، مش مجرد قواعد ثابتة ولا تخزين بيانات ولا سرعة حساب.' },
        { q: 'Which combination correctly represents the essential components of an expert system?\na. Sensors and actuators   b. Knowledge base and inference engine only   c. Knowledge base, inference engine, and user interface   d. Learning module and environment',
          a: 'الإجابة: **c. Knowledge base, inference engine, and user interface**. الـ expert system لازم knowledge base (قاعدة المعرفة)، inference engine (اللي بيستنتج)، و user interface عشان المستخدم يسأل ويشوف الإجابة. الـ sensors/actuators بتاعة robotic agents مش expert systems.' },
        { q: 'An agent is composed of ____.\na. Architecture   b. agent function   c. Architecture and program   d. perception sequence',
          a: 'الإجابة: **c. Architecture and program**. الـ agent = architecture (الـ hardware/المنصة اللي بتشغّل الكود) + program (اللي بينفّذ الـ agent function). الـ agent function نفسها مفهوم رياضي مش مكوّن مادي.' },
        { q: 'What type of environment is poker considered to be?\na. Fully observable   b. Partially observable   c. Deterministic   d. Static only',
          a: 'الإجابة: **b. Partially observable**. اللاعب مش شايف كروت الخصوم، فالـ environment partially observable (وكمان stochastic و multi-agent و sequential).' },
        { q: 'Turing Test was designed to determine whether a machine:\na. Can solve complex mathematical problems   b. Demonstrates intelligent behavior indistinguishable from a human   c. Can learn autonomously   d. Uses heuristics effectively',
          a: 'الإجابة: **b. Demonstrates intelligent behavior indistinguishable from a human**. الاختبار بيقيس إذا كان الحكم مش قادر يفرّق بين ردود الماكينة وردود إنسان، مش قدرتها الحسابية ولا تعلمها.' },
        { q: '[Model B] For each of the following activities, give a PEAS description of the task environment and characterize it in terms of the properties:\n• Shopping for used AI books on the Internet\n• Practicing tennis against a wall',
          a: '**Shopping for used AI books on the Internet**\nP: السعر + جودة الكتاب + سرعة الوصول + مصداقية البائع.\nE: الإنترنت، المواقع، البائعين، وسيلة الشحن والدفع.\nA: click، fill forms، scroll، send message.\nS: صفحات HTML، نتائج البحث، ratings، emails.\nالخصائص: partially observable، multi-agent، stochastic، dynamic، sequential، discrete (إلى حد كبير).\n\n**Practicing tennis against a wall**\nP: عدد الضربات المتتالية، دقة التصويب، قوة الضربة، عدم فقدان الكورة.\nE: الحيطة، الكورة، الأرض، الرياح/الإضاءة.\nA: حركة الرجلين، حركة الـ racket (swing)، الدوران.\nS: كاميرا، حساسات مسافة، gyroscope، لمس.\nالخصائص: **partially observable** (مش شايف كل حاجة في نفس اللحظة)، **single-agent** (الحيطة مش agent)، **deterministic** تقريبًا (الحيطة بترد بنفس الزاوية، لو تجاهلنا الرياح)، **dynamic**، **continuous**، **sequential**.' },
        { q: '[Model B] Describe briefly only two from the following:\n1) Systems that "Act/Behave Rationally", and systems that "Act/Behave Humanly".\n2) "Weak AI Hypothesis" versus the "Strong AI Hypothesis".\n3) The two most fundamental concerns of AI researchers (Generalization / learning).\n4) Intelligent Agents.',
          a: 'اختار أي اتنين من الأربعة:\n**1) Act Humanly vs Act Rationally**: act humanly يعني السلوك يبقى مشابه للإنسان (زي Turing Test)، و act rationally يعني اختيار الفعل اللي بيحقق أفضل نتيجة متوقعة. الـ rational أعم وأدق لأنه مش محتاج يقلّد أخطاء الإنسان.\n**2) Weak vs Strong AI**: الـ Weak AI بتتصرف بذكاء من غير وعي، والـ Strong AI معناها إن الماكينة عندها mind/consciousness فعلاً مش مجرد محاكاة.\n**3) Generalization / learning**: التعميم على حالات جديدة + التحسّن مع الخبرة.\n**4) Intelligent Agents**: أي حاجة بتستقبل percepts وتعمل actions، والـ rational agent بيختار الفعل اللي بيزوّد الأداء المتوقع.' },
        { q: '[Model B] Discuss the key operators in genetic algorithms in brief.',
          a: 'الإجابة (مش من المحاضرات، دي إجابة عامة):\n1) **Selection**: اختيار الأحسن بالـ fitness (roulette wheel أو tournament).\n2) **Crossover**: خلط جينات أب وأم لإنتاج offspring.\n3) **Mutation**: تغيير عشوائي صغير في جين عشان نحافظ على التنوع.\n4) **Elitism**: نقل أفضل الأفراد للجيل الجديد من غير تغيير.\n5) **Replacement**: تحديد مين يكمل للجيل اللي بعده.\nالـ loop: population → fitness → selection → crossover → mutation → new population.' },
        { q: '[Model B] Through the differences between agent functions and agent programs, explain: 1- Are there agent functions that cannot be implemented by any agent program?',
          a: 'الإجابة: **أيوه، فيه.** عدد الـ agent functions أكبر بكتير من عدد الـ programs: الـ programs عبارة عن strings منتهية، يعني countable، بينما الـ functions من percept sequences لـ actions ممكن تبقى uncountable. فمعظم الـ functions مفيش برنامج بيحققها، وعمليًا بنشتغل بالـ functions اللي ممكن تتنفّذ على architecture معينة.' },
        { q: '[Model B] Through the differences between agent functions and agent programs, explain: 2- Given a fixed machine architecture, does each agent program implement exactly one agent function?',
          a: 'الإجابة: **أيوه.** الـ program + الـ architecture بيحددوا الـ mapping بشكل كامل، فكل program بيحقق **function واحدة** بس. العكس هو اللي مش صحيح: نفس الـ function ممكن تتنفّذ بأكتر من program.' },
        { q: '[Model B] Which of the following are true and which are false and why? [1] An environment may be regarded as stochastic when the outcome of an action is a function of the current state and the agent\'s executed action.',
          a: 'الإجابة: **False**. الوصف ده هو تعريف البيئة **deterministic** بالظبط: النتيجة محددة تمامًا بالـ state والفعل. البيئة stochastic هي اللي فيها عدم يقين، يعني نفس الفعل في نفس الـ state ممكن يدي نتايج مختلفة.' },
        { q: '[Model B] True or false and why? [2] In adversarial search contexts, inadmissible heuristics can be viewed as enhancing optimality by enabling more comprehensive exploration of the available plan space.',
          a: 'الإجابة: **False**. الـ inadmissible heuristic (اللي بتقدّر أعلى من الحقيقة) ممكن تسرّع البحث لكنها **بتكسر ضمان الـ optimality**، لأنها ممكن تخلي الـ algorithm يعدّي على حل أحسن. الـ optimality بتيجي من الـ admissibility، مش من استكشاف أكتر.' },
        { q: '[Model B] True or false and why? [3] The performance evaluation of the Xavier mail-delivery robot includes operational criteria such as adherence to predefined routes and maintenance of efficient motion.',
          a: 'الإجابة: **False**. الـ performance measure بتقيس **اللي المهم في المهمة** (زي عدد الرسايل اللي اتسلّمت، الوقت، ورضا المستخدمين)، مش التزام الروبوت بخط سير معيّن ولا كفاءة حركته الداخلية. المعايير الداخلية دي وسيلة، مش مقياس أداء.' },
        { q: '[Model B] True or false and why? [4] The size of the state space for Tic-Tac-Toe is often characterized as 9!, reflecting the number of distinct move sequences that can be generated during play.',
          a: 'الإجابة: **False**. 9! هو عدد **تسلسلات الحركة** (game sequences) الممكنة، مش حجم الـ state space. حجم الـ state space هو عدد تكوينات الرقعة المختلفة، وهو حوالي 5478 حالة قانونية (أو 3^9 = 19683 لو حسبنا كل التكوينات حتى غير القانونية).' },
        { q: '[Model B] True or false and why? [5] Discrete task environments are commonly associated with percepts, actions, and states that can be enumerated as a finite or countably infinite set.',
          a: 'الإجابة: **True**. البيئة الـ discrete معناها إن الـ percepts والأفعال والـ states معدودة (finite أو countably infinite)، عكس الـ continuous اللي فيها قيم مستمرة زي السرعة والمسافة.' }
    ]);

    add('ai-l2', SB, [
        { q: '[Model B] Determine whether a goal-driven or a data-driven search would be preferable for solving each of the following problems. Justify your answer.\n1- A network administrator suspects that a particular server is causing a system-wide failure. The goal is to confirm whether this server is responsible.\n2- A lawyer wants to prove that a specific legal precedent applies to a current case.\n3- A robot is given a clear target location and must determine whether it can reach that location from its current position.\n4- A system is given a specific sentence meaning and must determine whether that meaning can be derived from a given text.\n5- A historian wants to confirm whether a particular historical event caused a known social change.',
          a: 'في النسخة دي من الورقة **الخمسة كلهم goal-driven (backward)**، وده الفرق بينها وبين Model A:\n1- الإداري عنده فرضية جاهزة (server معيّن هو السبب) وعايز يثبتها → **goal-driven**.\n2- المحامي عنده precedent معيّن وعايز يثبته على القضية → **goal-driven**.\n3- الروبوت عنده target location محددة، فبيرجع بالعكس: هل فيه مسار منها للحالة الحالية → **goal-driven** (backward من الهدف).\n4- عندنا المعنى المطلوب، وبنشوف هل النص بيدّيه → **goal-driven** (backward chaining).\n5- المؤرخ عنده حدث معيّن وعايز يثبت إنه سبب التغيير → **goal-driven**.\nالسبب المشترك: كل حالة فيها **هدف/فرضية محددة من الأول**، فالـ search بيمشي من الهدف للبيانات.' }
    ]);

    add('ai-l3', SB, [
        { q: '[Model B] Consider a state space where the start state is number 1 and each state k has two successors: numbers 2k and 2k + 1.\na. Draw the portion of the state space for states 1 to 15.\nb. Suppose the goal state is 11. List the order in which nodes will be visited for breadth-first search, depth-limited search with limit 3, and iterative deepening search.',
          a: '**a. الشجرة**:\n1 → 2, 3\n2 → 4, 5\n3 → 6, 7\n4 → 8, 9\n5 → 10, 11\n6 → 12, 13\n7 → 14, 15\n\n**b. الترتيب**\n**BFS**: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, **11**.\n**DLS(limit=3)**: 1, 2, 4, 8, 9, 5, 10, **11**.\n**IDDFS**: limit 0: 1 | limit 1: 1, 2, 3 | limit 2: 1, 2, 4, 5, 3, 6, 7 | limit 3: 1, 2, 4, 8, 9, 5, 10, **11**.' }
    ]);

    add('ai-l4', SB, [
        { q: '[Model B] True or false, explain: h(n) = 0 is an admissible heuristic for the 8-puzzle.',
          a: 'الإجابة: **True**. الصفر دايمًا أصغر من أو يساوي التكلفة الحقيقية، فالـ heuristic admissible (لكنها مش مفيدة، لأن A* هيبقى زي UCS بالظبط).' },
        { q: '[Model B] Using the given edge costs and heuristic values:\n• Edge costs: S→B (9), S→D (7), B→C (4), C→F (12), D→C (14), F→G (9), C→E (17), E→G (5)\n• Heuristic: S=21, B=18, C=12, D=14, E=5, F=8, G=0\n[1] Draw the state space graph. [2] Find the optimal solution from S to G using UCS and A*. [3] Indicate whether each algorithm\'s solution is optimal.',
          a: '**1) الجراف**: S → B (9), S → D (7), B → C (4), D → C (14), C → F (12), C → E (17), F → G (9), E → G (5).\n\n**2) UCS**: S(0) → D(7) → B(9) → C(13 عبر B، بعد ما كنا لقينا 21 عبر D) → F(25) → E(30) → G(34 عبر F، ثم 35 عبر E). الحل: **S → B → C → F → G = 34**.\n\n**A***: f(S)=21 → S. f(B)=27، f(D)=21 → D. C عبر D: f=33. الأصغر B(27) → C عبر B: g=13، f=25. C(25) → F: f=33، E: f=35. F(33) → G: g=34، f=34. G هو الهدف → نقف. الحل: **S → B → C → F → G = 34**.\n\n**3) Optimality**: UCS **optimal** (تكاليف موجبة). A* **optimal** لأن الـ heuristic admissible (18 ≤ 25، 12 ≤ 21، 14 ≤ 35، 5 ≤ 5، 8 ≤ 9)، وفكّ نودز أقل (مفكش E).' }
    ]);

    add('ai-l5', SB, [
        { q: '[Model B] Draw a 3-level game tree with branching factor 2 for the minimax algorithm with alpha-beta pruning. Use these leaf node values: Set 1: {2, 3, 1, 5, 4, 7, 6, 2}. Identify the optimal value for the root and explain any cut-off points.',
          a: '**Minimax**: مستوى MAX الأول: max(2,3)=3، max(1,5)=5، max(4,7)=7، max(6,2)=6. مستوى MIN: min(3,5)=3، min(7,6)=6. الجذر MAX: max(3,6) = **6**.\n\n**alpha-beta**: alpha عند الجذر = 3 بعد الشمال الأول. في الشمال التاني القيم 7 و 6، وكلها أكبر من 3، فمفيش cut-off.\nالخلاصة: **مفيش قطع في الشجرة دي**، والقيمة المثلى للجذر = **6**. القطع بيحصل بس لما قيمة نود MIN تبقى ≤ alpha (أو نود MAX تبقى ≥ beta).' }
    ]);

})();
;

/* ==== exams-ai2.js ==== */
/* AI exam questions: midterm 2026 (11 Oct 2026, AI301, Dr Mahmoud Abdelal & Dr Esraa Abdalla). Answers by us. */
(function () {
    var S = 'ميدتيرم ٢٠٢٦ (١١ أكتوبر ٢٠٢٦ - د. محمود عبد العال و د. إسراء عبد الله) AI301';
    var add = function (lid, arr) {
        arr.forEach(function (e) { e.src = S; e.mine = true; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    };

    add('ai-l1', [
        { q: 'An agent function maps actions to percept histories.',
          a: 'False. الـ agent function بتمشي في الاتجاه العكس: من **percept sequence** (تاريخ الـ percepts) إلى **action**.' },
        { q: 'An agent program runs on architecture to implement an agent function.',
          a: 'True. الـ program + الـ architecture مع بعض بيحققوا الـ agent function.' },
        { q: 'A rational agent is guaranteed to succeed because it maximizes expected performance.',
          a: 'False. الـ rational agent بيزوّد الـ **expected** performance؛ النجاح الفعلي مش مضمون لأن البيئة ممكن تكون stochastic.' },
        { q: 'In the taxi PEAS description, brakes are classified as sensors.',
          a: 'False. الفرامل **actuators**، والـ sensors هي الكاميرا والـ GPS والـ speedometer.' },
        { q: 'For the internet-shopping agent, following a URL is an actuator action.',
          a: 'True. الـ action هنا هو إنه يفتح اللينك (actuator = click/follow)، والـ sensor هو اللي بيقرأ الصفحة.' },
        { q: 'A simple reflex agent selects actions using condition-action rules.',
          a: 'True. ده تعريفه بالظبط: if condition then action على الـ percept الحالي.' },
        { q: 'All four basic agent types can be turned into learning agents.',
          a: 'True. أي نوع (reflex، model-based، goal-based، utility-based) ممكن نضيف له element learning فيبقى learning agent.' },
        { q: 'The environment in which an agent operates has no effect on its design.',
          a: 'False. شكل البيئة (observable/deterministic/static/...) هو اللي بيحدد تصميم الـ agent المناسب.' },
    ]);

    add('ai-l2', [
        { q: 'A deterministic, fully observable task gives rise to a single-state problem.',
          a: 'True. لو كل حاجة واضحة ومحددة، الـ agent عارف الـ state بالظبط ومحتاج يخطط من حالة واحدة.' },
        { q: 'A single-state problem includes an initial state, successor function, goal test, and path cost.',
          a: 'True. دي مكونات صياغة المسألة الخمسة (مع الـ actions).' },
        { q: 'An abstract state must represent exactly one real-world state.',
          a: 'False. الـ abstract state بتمثل **مجموعة** من الحالات الحقيقية (abstraction = تجميع حالات متشابهة).' },
        { q: 'A state, rather than a search node, stores the parent pointer and path cost.',
          a: 'False. الـ **node** هو اللي بيحفظ parent و path cost و depth؛ الـ state مجرد وصف للحالة.' },
        { q: 'An unknown state space leads to an online exploration problem.',
          a: 'True. لو مش عارف الـ state space، لازم يستكشفه وهو شغال (online search).' },
        { q: 'What determines the path cost in robotic assembly?\na. Execution time   b. Move count   c. Path length   d. Tile position',
          a: 'الإجابة: **a. Execution time**. في التجميع الآلي الوقت اللي بتاخده الحركة هو التكلفة الحقيقية.' },
        { q: 'What does b represent in search-complexity notation?\na. Goal depth   b. Path cost   c. Branching factor   d. Depth limit',
          a: 'الإجابة: **c. Branching factor**. b = عدد الـ successors في المتوسط، و d = عمق الحل، و m = أقصى عمق.' },
        { q: 'What is a sequence of actions from the initial state to a goal state called?\na. State   b. Percept   c. Branching   d. Solution',
          a: 'الإجابة: **d. Solution**.' },
    ]);

    add('ai-l3', [
        { q: 'Breadth-first search maintains its fringe as a LIFO queue.',
          a: 'False. BFS بيستخدم **FIFO** queue؛ الـ LIFO ده DFS.' },
        { q: 'Breadth-first search is always optimal even when step costs differ.',
          a: 'False. BFS optimal بس لما تكاليف الخطوات متساوية. لو التكاليف مختلفة، UCS هو اللي بيضمن الـ optimality.' },
        { q: 'Uniform-cost search expands the unexpanded node with the lowest path cost.',
          a: 'True. ده تعريف UCS بالظبط (fringe = priority queue على g(n)).' },
        { q: 'Depth-first search uses O(bm) space.',
          a: 'True. DFS بيحفظ بس المسار الحالي وإخواته: O(bm) — وده ميزته الكبيرة.' },
        { q: 'Iterative deepening repeatedly runs depth-limited search with increasing limits.',
          a: 'True. limit = 0, 1, 2, ... لحد ما يلاقي الحل، وبيدّي نفس نتيجة BFS بمساحة DFS.' },
        { q: 'Uniform-cost search is uninformed because it does not use a heuristic estimate.',
          a: 'True. UCS بيعتمد على g(n) بس، فمفيش heuristic، فهو uninformed (blind).' },
        { q: 'A search strategy is optimal if it finds any solution whenever one exists.',
          a: 'False. الوصف ده هو **completeness**. الـ optimality معناها إنها تلاقي **أقل تكلفة**.' },
        { q: 'What is the path cost of one 8-puzzle move?\na. 0   b. 2   c. 4   d. 1',
          a: 'الإجابة: **d. 1**. كل حركة تكلفتها 1، فالـ path cost = عدد الحركات.' },
        { q: 'Which search criterion measures the maximum number of nodes held in memory?\na. Completeness   b. Optimality   c. Time complexity   d. Space complexity',
          a: 'الإجابة: **d. Space complexity**.' },
        { q: 'What does tree search return when its fringe is empty?\na. Failure   b. Cutoff   c. Goal   d. Path',
          a: 'الإجابة: **a. Failure**. الـ Cutoff بترجع من depth-limited search لما توصل الحد.' },
        { q: 'Uniform-cost search becomes equivalent to breadth-first search when step costs are:\na. Negative   b. Equal   c. Random   d. Unknown',
          a: 'الإجابة: **b. Equal**. لو كل الخطوات نفس التكلفة، ترتيب UCS = ترتيب BFS.' },
        { q: 'What fringe discipline is used in depth-first search?\na. FIFO   b. Sorted   c. Priority   d. LIFO',
          a: 'الإجابة: **d. LIFO** (stack).' },
        { q: 'What does depth-limited search return on reaching its limit without a goal?\na. Cutoff   b. Success   c. Action   d. State',
          a: 'الإجابة: **a. Cutoff**.' },
        { q: 'What is the first depth limit used in iterative deepening?\na. 1   b. d   c. 0   d. m',
          a: 'الإجابة: **c. 0**. بيبدأ من الصفر وبيزود واحد كل مرة.' },
        { q: 'What does graph search use to record explored states?\na. Percepts   b. Closed set   c. Heuristic   d. PEAS',
          a: 'الإجابة: **b. Closed set** (explored set) عشان ميرجعش يوسّع نفس الـ state.' },
        { q: 'Which symbol denotes the depth of the least-cost solution?\na. d   b. m   c. b   d. l',
          a: 'الإجابة: **a. d**.' },
    ]);

    add('ai-l4', [
        { q: 'A* expands nodes with f(n) greater than the optimal solution cost C*.',
          a: 'False. A* بـ heuristic admissible **ما بيوسّعش** أي نود f(n) > C*، وده اللي بيضمن الـ optimality.' },
        { q: 'The effectiveness of an informed search algorithm depends largely on the quality of its heuristic function.',
          a: 'True. heuristic أدق = نودز أقل ووقت أقل.' },
        { q: 'Best-first search always expands the least desirable unexpanded node.',
          a: 'False. بيوسّع **الأكثر** مرغوبية، يعني اللي عنده أقل evaluation function.' },
        { q: 'Greedy best-first search uses both g(n) and h(n) to rank nodes.',
          a: 'False. Greedy بيستخدم **h(n)** بس؛ اللي بيستخدم g+h هو A*.' },
        { q: 'In greedy search, h(n) is the accumulated cost from the start node.',
          a: 'False. h(n) = التكلفة **المتوقعة** للهدف. اللي بيتجمع من البداية هو g(n).' },
        { q: 'Which function prioritizes nodes in greedy best-first search?\na. g(n)   b. h(n)   c. Depth   d. f(n)',
          a: 'الإجابة: **b. h(n)**.' },
        { q: 'If g(n) = 10 and h(n) = 3, what is A*\'s f(n)?\na. 3   b. 10   c. 13   d. 30',
          a: 'الإجابة: **c. 13**. f(n) = g(n) + h(n).' },
        { q: 'An admissible heuristic cannot exceed which quantity?\na. True cost   b. Node depth   c. Branching factor   d. Path prefix',
          a: 'الإجابة: **a. True cost**. h(n) ≤ التكلفة الحقيقية للوصول للهدف، وإلا مش admissible.' },
    ]);

})();
;

/* ==== exams-web.js ==== */
/* Web exam questions: final 2026 (27 Dec 2025, Dr Heba) and midterm 2026 (11 Dec 2026, CS433, Dr Noha Abd ElKareem). Answers by us. */
(function () {
    var S1 = 'نهائي ٢٠٢٦ (٢٧ ديسمبر ٢٠٢٥ - د. هبة) - Programming Web';
    var S2 = 'ميدتيرم ٢٠٢٦ (١١ ديسمبر ٢٠٢٦ - د. نهى عبد الكريم) CS433';
    var add = function (lid, src, arr) {
        arr.forEach(function (e) { e.src = src; e.mine = true; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    };

    add('web-l1', S1, [
        { q: 'Write the suitable HTML tag for the following: Paragraph',
          a: 'الإجابة: **<p> ... </p>**. مثال: <p>هذا نص فقرة</p>.' },
        { q: 'Write the suitable HTML tag for the following: Heading',
          a: 'الإجابة: **<h1> ... </h1>** (وفيه h2 لحد h6 للأحجام الأصغر). مثال: <h1>عنوان الصفحة</h1>.' },
        { q: 'Write the suitable HTML tag for the following: Link',
          a: 'الإجابة: **<a href="..."> ... </a>**. مثال: <a href="https://example.com">اضغط هنا</a>.' },
        { q: 'Write the suitable HTML tag for the following: Image',
          a: 'الإجابة: **<img>** مع src و alt. مثال: <img src="pic.jpg" alt="صورة" width="200">. لاحظ إن <img> مش ليها closing tag.' },
        { q: 'Write the suitable HTML tag for the following: Line break',
          a: 'الإجابة: **<br>**. مثال: السطر الأول<br>السطر الثاني.' },
        { q: 'Write a JavaScript function to calculate the student\'s grade.',
          a: 'إجابة من عندنا (مفيش نموذج إجابة):\n```\nfunction grade(mark) {\n  if (mark >= 85) return "A";\n  else if (mark >= 75) return "B";\n  else if (mark >= 65) return "C";\n  else if (mark >= 50) return "D";\n  else return "F";\n}\nconsole.log(grade(78)); // B\n```\nالـ if / else if بيرتب الشروط من الأعلى للأقل، وأول شرط يتحقق بيرجع القيمة ويتوقف.' },
    ]);

    add('web-l1', S2, [
        { q: 'Which attribute specifies the source of an image?\na. href   b. alt   c. src   d. link',
          a: 'الإجابة: **c. src**. الـ src هو مسار الصورة، والـ alt نص بديل لو الصورة مش ظاهرة، والـ href بتاعة اللينكات.' },
        { q: 'Create a course information web page describing a university course. The page could contain a main heading, a course description, an ordered list of topics, an ordered list of required tools, and a table of course information.',
          a: 'إجابة من عندنا:\n```\n<!DOCTYPE html>\n<html>\n<head><title>Course Info</title></head>\n<body>\n  <h1>Web Programming - CS433</h1>\n  <p>This course teaches how to build web pages and server-side scripts.</p>\n  <h2>Topics</h2>\n  <ol>\n    <li>HTML5</li>\n    <li>CSS</li>\n    <li>JavaScript</li>\n    <li>PHP</li>\n    <li>MySQL</li>\n  </ol>\n  <h2>Required Tools</h2>\n  <ol>\n    <li>VS Code</li>\n    <li>XAMPP</li>\n    <li>MySQL Workbench</li>\n  </ol>\n  <h2>Course Information</h2>\n  <table border="1">\n    <tr><th>Item</th><th>Value</th></tr>\n    <tr><td>Code</td><td>CS433</td></tr>\n    <tr><td>Level</td><td>3</td></tr>\n    <tr><td>Hours</td><td>3</td></tr>\n  </table>\n</body>\n</html>\n```' },
    ]);

    add('web-l2', S2, [
        { q: 'When an element receives conflicting color declarations from an inline style, an internal <style> block and an external stylesheet, which one is applied?\nA. The inline style   B. The internal style   C. The external stylesheet   D. The browser default',
          a: 'الإجابة: **A. The inline style**. ترتيب الأولوية: inline style أقوى من internal، والـ internal أقوى من external، ولو مفيش أي حاجة يبقى browser default.' },
        { q: 'Which CSS rule selects the single element whose attribute is id="menu"?\nA. .menu { color: red; }   B. menu { color: red; }   C. *menu { color: red; }   D. #menu { color: red; }',
          a: 'الإجابة: **D. #menu { color: red; }**. الـ # للـ id، والـ . للـ class، والاسم لوحده بيختار الـ tag (زي menu).' },
        { q: 'True or False (with correction if false): The same id value may be given to several elements on one page, because #id selects them all.',
          a: 'الإجابة: **False**. الـ id لازم يكون فريد في الصفحة كلها، والـ #id بيختار عنصر واحد بس. لو عايز تختار أكتر من عنصر استخدم class (.name).' },
        { q: 'True or False (with correction if false): In the CSS box model, padding is the space between an element\'s border and its content.',
          a: 'الإجابة: **True**. الـ box model من جوه للبرا: content ثم padding ثم border ثم margin. فالـ padding بين المحتوى والـ border، والـ margin برا الـ border.' },
    ]);

    add('web-l3', S1, [
        { q: 'PHP is an acronym for:\na) Personal Hypertext Processor   b) Hypertext Preprocessor   c) Private Home Page',
          a: 'الإجابة: **b) Hypertext Preprocessor**.' },
        { q: 'PHP scripts are surrounded by delimiters, which?\na) </php ... ?>   b) <?php ... ?>   c) <script> ... </script>',
          a: 'الإجابة: **b) <?php ... ?>**.' },
        { q: 'In PHP, we use ____ function to return the data type and value:\na) var_dump()   b) var-type()   c) return-type()',
          a: 'الإجابة: **a) var_dump()**. بتطبع النوع والقيمة والطول، زي int(5) أو string(4) "HTML".' },
        { q: 'Which one of these variables has an illegal name?\na) $first_Name   b) $firstName   c) $5firstNam',
          a: 'الإجابة: **c) $5firstNam**. اسم المتغير في PHP لازم يبدأ بحرف أو underscore، مش برقم.' },
        { q: 'Put True or False: With include and require statement it is possible to insert the content of one PHP file into another PHP file.',
          a: 'الإجابة: **True**. الاتنين بيستوردوا محتوى ملف جوه ملف تاني؛ الفرق إن require بيوقف السكربت لو الملف مش موجود، و include بيدّي warning ويكمل.' },
        { q: 'Put True or False: In PHP, keywords, classes, and functions are case sensitive.',
          a: 'الإجابة: **False**. الكلمات المفتاحية وأسماء الدوال والأصناف في PHP مش case sensitive (ECHO و echo زي بعض). اللي case sensitive فعلاً هو أسماء المتغيرات ($x مختلف عن $X).' },
        { q: 'Put True or False: Variables declared outside the function have a local scope.',
          a: 'الإجابة: **False**. المتغير اللي برا الدالة عنده global scope، واللي جوه الدالة هو local. عشان توصل للـ global من جوه دالة لازم كلمة global أو $GLOBALS.' },
        { q: 'Put True or False: The global keyword is used to access a global variable from within a function.',
          a: 'الإجابة: **True**. مثال: function f(){ global $x; echo $x; }.' },
        { q: 'Put True or False: Indexed arrays use named keys that you assign to them.',
          a: 'الإجابة: **False**. الـ indexed array بتستخدم أرقام (0, 1, 2, ...) أوتوماتيك، واللي بتستخدم مفاتيح بأسماء هي associative array.' },
    ]);

    add('web-l3', S2, [
        { q: 'What does the statement echo "7" + 3; output in PHP?\nA. 73   B. 7+3   C. An error is raised   D. 10',
          a: 'الإجابة: **D. 10**. الـ + عملية جمع رقمي، فالنص "7" بيتحوّل لرقم 7 ثم 7+3 = 10. لو كان . بدل + كان الناتج "73".' },
        { q: 'True or False (with correction if false): PHP code between <?php and ?> is executed by the user\'s web browser.',
          a: 'الإجابة: **False**. كود PHP بيتنفذ على السيرفر بواسطة PHP interpreter، والمتصفح بيستقبل HTML جاهز بس. المتصفح مابيشوفش كود PHP خالص.' },
        { q: 'True or False (with correction if false): In PHP, the variables $High_Score and $high_score are different variables.',
          a: 'الإجابة: **True**. أسماء المتغيرات في PHP case sensitive، فـ $High_Score و $high_score متغيرين مختلفين.' },
        { q: 'True or False (with correction if false): In a PHP single-quoted string, the value of a variable written inside the string is substituted automatically.',
          a: 'الإجابة: **False**. النص بين علامتين تنصيص فردية (\'...\') بيتطبع حرفيًا ومابيستبدلش المتغيرات. الاستبدال بيحصل في النص بين علامتين مزدوجة ("...").' },
    ]);

    add('web-l5', S1, [
        { q: 'What is the correct way to open the file "time.txt" as readable?\na) fopen("time.txt","r");   b) fopen("time.txt","read");   c) open("time.txt");',
          a: 'الإجابة: **a) fopen("time.txt","r")**. الأوضاع: r قراءة، w كتابة (بيمسح المحتوى)، a إضافة في الآخر.' },
        { q: 'Write the output: $txt1 = "my country"; echo "I love " . $txt1 . "<br>";',
          a: 'الإجابة: **I love my country** وبعدها سطر جديد. الـ . بتوصل النصوص، و <br> tag بيظهر في HTML كـ line break.' },
        { q: 'Write the output: $x = 5; $y = 10; echo 2*$x + $y;',
          a: 'الإجابة: **20**. الضرب الأول: 2*5 = 10، ثم + 10 = 20.' },
        { q: 'Write the output: $X = array("HTML","PHP","CSS"); echo $X[2];',
          a: 'الإجابة: **CSS**. الـ index بيبدأ من 0، فالـ 2 هو العنصر التالت.' },
        { q: 'Write the output: $X = 5; var_dump($X);',
          a: 'الإجابة: **int(5)**.' },
        { q: 'Write the output: $X = array("HTML","PHP","CSS"); var_dump($X);',
          a: 'الإجابة: **array(3) { [0]=> string(4) "HTML" [1]=> string(3) "PHP" [2]=> string(3) "CSS" }**.' },
        { q: 'Write the output: echo strlen("Hello my family");',
          a: 'الإجابة: **15**. عدد الحروف بما فيها المسافات: Hello خمسة + مسافة + my اتنين + مسافة + family ستة = 15.' },
        { q: 'Write the output: echo str_word_count("Hello my family");',
          a: 'الإجابة: **3** (Hello, my, family).' },
        { q: 'Write the output: echo strrev("PI");',
          a: 'الإجابة: **IP**.' },
        { q: 'Write the output: echo strpos("Good Game!", "Game");',
          a: 'الإجابة: **5**. الـ index بيبدأ من 0: G=0, o=1, o=2, d=3, مسافة=4, G=5.' },
        { q: 'Write the output: echo str_replace("morning", "night", "Good morning");',
          a: 'الإجابة: **Good night**.' },
    ]);

    add('web-l5', S2, [
        { q: 'Which PHP function returns the number of characters in a string?\nA. count()   B. strlen()   C. length()   D. strpos()',
          a: 'الإجابة: **B. strlen()**. الـ count() بتعد عناصر مصفوفة، مش حروف نص.' },
    ]);

    add('web-l7', S1, [
        { q: 'Write a PHP script that creates a connection to a MySQL database.\nDatabase Server IP: 190.167.10.10\nDatabase Name: home\nUsername: Jony\nPassword: it@kpL',
          a: 'إجابة من عندنا:\n```\n<?php\n$conn = new mysqli("190.167.10.10", "Jony", "it@kpL", "home");\n\nif ($conn->connect_error) {\n  die("Connection failed: " . $conn->connect_error);\n}\necho "Connected successfully";\n?>\n```\nالترتيب في new mysqli() مهم: server ثم username ثم password ثم database. والـ connect_error بتتأكد إن الاتصال نجح قبل أي استعلام. (البيانات دي من ورقة الامتحان نفسه، مش بيانات حقيقية.)' },
    ]);

})();
;

/* ==== exams-web2.js ==== */
/* Web exam questions: final 2025 (21 Jan 2025, CS325, Dr Mostafa Elgendy) - multiple choice only. Answers are the ones marked on the solved paper in the folder. */
(function () {
    var S = 'نهائي ٢٠٢٥ (٢١ يناير ٢٠٢٥ - د. مصطفى الجندي) CS325 - من الورقة المحلولة';
    var add = function (lid, arr) {
        arr.forEach(function (e) { e.src = S; e.mine = false; e.official = true; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    };

    add('web-l1', [
        { q: 'Which element is used to get highlighted text in HTML?\na. <b>   b. <mark>   c. <i>   d. <highlight>',
          a: 'الإجابة (من الورقة المحلولة): **b. `<mark>`**. الـ mark بيعمل highlight أصفر على النص.' },
        { q: 'Which of the following HTML tag is used to create an unordered list?\na. <ol>   b. <ul>   c. <li>   d. <list>',
          a: 'الإجابة (من الورقة المحلولة): **b. `<ul>`**. الـ ol list مرتبة بالأرقام، والـ li عنصر جوه أي قائمة.' },
        { q: 'The tag which allows you to nest other HTML tags within the description?\na. <CAPTION>   b. <TD>   c. <TR>   d. All of them',
          a: 'الإجابة (من الورقة المحلولة): **d. All of them**. التلاتة (caption و td و tr) ممكن جواهم tags تانية زي p أو b أو img.' },
        { q: 'What is the correct HTML for creating a hyperlink?\na. <a>https://www.w3schools.com</a>   b. <a url="https://www.w3schools.com">s.com</a>   c. <a name="https://www.w3schools.com">s.com</a>   d. <a href="https://www.w3schools.com">s.com</a>',
          a: 'الإجابة (من الورقة المحلولة): **d. `<a href="...">`**. الـ href هو اللي بيحدد العنوان، مش url ولا name.' },
        { q: 'Which is the correct HTML statement to define the red color of the paragraph text?\na. <p style="color: #FF0000;">   b. <p style="color": color: red;>   c. Both A and B   d. None of them',
          a: 'الإجابة (من الورقة المحلولة): **c. Both A and B**. ملحوظة من عندنا: الاختيار b مطبوع بشكل غريب في الورقة (الـ style مكسور)، والورقة المحلولة علّمت c على السؤالين 13 و 18، فماشيين على إجابة الورقة.' },
        { q: 'Which is the correct HTML statement to display Hello world in a paragraph?\na. <p>Hello<sup>World</sup></p>   b. <p>Hello<sub>World</sub></p>   c. <p>Hello<sup>World</sup></p>   d. <p>Hello<above>World</above></p>',
          a: 'الإجابة (من الورقة المحلولة): **a**. الـ sup بيعرض النص مرتفع (superscript)، والـ sub منزّل، و above مش tag أصلاً. (الاختيارين a و c مطبوعين بنفس الشكل في الورقة، والصح هو اللي فيه sup.)' },
    ]);

    add('web-l2', [
        { q: 'Which of the following type of HTML tag is used to define an internal style sheet?\na. <script>   b. <link>   c. <style>   d. <class>',
          a: 'الإجابة (من الورقة المحلولة): **c. `<style>`**. الـ link للـ external stylesheet، والـ script للـ JavaScript.' },
        { q: 'Which of the following CSS style property is used to specify an italic text?\na. Style   b. font   c. @font-face   d. font-style',
          a: 'الإجابة (من الورقة المحلولة): **d. font-style**. مثال: `font-style: italic;`.' },
    ]);

    add('web-l3', [
        { q: 'How can we count the number of elements in an array?\na. sizeofArray()   b. None of them   c. length()   d. count()',
          a: 'الإجابة (من الورقة المحلولة): **d. count()**. في PHP الدالة `count($arr)` بترجع عدد عناصر المصفوفة؛ length() مش موجودة في PHP (موجودة في JavaScript).' },
        { q: 'Which method is used for generating complex URL strings for dynamic web pages?\na. Post method   b. Get method   c. Session method   d. Cookies method',
          a: 'الإجابة (من الورقة المحلولة): **b. Get method**. الـ GET بيحط البيانات في الـ URL نفسه (query string)، فبيتبني URL طويل بالمتغيرات. الـ POST بيبعتها في جسم الطلب فمش بتظهر في الـ URL.' },
        { q: 'Which of the following are correct ways of creating an array?\n1) state[0] = "karnataka";   2) state[] = array("karnataka");   3) state[] = "karnataka";   a. 1 and 2   b. 1 and 3   c. 2 and 3   d. All of them',
          a: 'الإجابة (من الورقة المحلولة): **d. All of them**. الطرق التلاتة كلها شغالة في PHP: بالفهرس الصريح، أو بـ array() مع الـ [] (وده بيحط المصفوفة جوه العنصر التالي)، أو بإضافة قيمة مباشرة بالـ [].' },
        { q: 'How to define a function in PHP?\na. functionName(parameters) {function body}   b. function {function body}   c. function functionName(parameters) { body }   d. data type Name(parameters) { body }',
          a: 'الإجابة (من الورقة المحلولة): **c. `function functionName(parameters) { body }`**. كلمة function الأول، وبعدها اسم الدالة، وبعدها الأقواس. PHP مش بتحتاج تحدد نوع الإرجاع.' },
        { q: 'Which is the right way of declaring a variable in PHP?\na. $3hello   b. $hello   c. $$_hello   d. $this',
          a: 'الإجابة (من الورقة المحلولة): **b. $hello**. الاسم لازم يبدأ بحرف أو underscore، و $this محجوز.' },
        { q: 'In PHP, a variable need to be declared before assigned?\na. Depends on website   b. True   c. False   d. Depends on server',
          a: 'الإجابة (من الورقة المحلولة): **c. False**. PHP لغة loosely typed، المتغير بيتعرّف أول ما تحطله قيمة (`$x = 5;`) من غير أي declaration.' },
        { q: 'Which PHP function is used to return the first element in an array?\na. get()   b. reset()   c. first()   d. start()',
          a: 'الإجابة (من الورقة المحلولة): **b. reset()**. بترجع أول عنصر وترجّع المؤشر لأول المصفوفة.' },
        { q: 'Which of the following PHP function will return true if a variable is an array or false if it is not an array?\na. this_array()   b. is_array()   c. do_array()   d. get_array()',
          a: 'الإجابة (من الورقة المحلولة): **b. is_array()**.' },
        { q: 'What is the difference of include and require statements in PHP?\na. There is no difference both are the same   b. require is an alias of include   c. require returns the Fatal Error, while include returns the Warning   d. include returns the Fatal Error, while require returns the Warning',
          a: 'الإجابة (من الورقة المحلولة): **c**. الـ require بيوقف السكربت بـ fatal error لو الملف مش موجود، والـ include بيدّي warning ويكمل.' },
    ]);

    add('web-l5', [
        { q: 'The uses of strcmp() function in PHP?\na. It compares strings excluding case   b. It compares strings only lowercase   c. It compares strings only uppercase   d. It compares strings including case',
          a: 'الإجابة (من الورقة المحلولة): **d. It compares strings including case**. الـ strcmp حساس لحالة الحروف؛ لو عايز تتجاهل الحالة استخدم `strcasecmp()`.' },
    ]);

    add('web-l7', [
        { q: 'What is the purpose of the SQL keyword "DISTINCT" in a SELECT statement?\na. To filter NULL values   b. To retrieve unique values from a column   c. To delete duplicate records   d. To sort the result set',
          a: 'الإجابة (من الورقة المحلولة): **b. To retrieve unique values from a column**. مثال: `SELECT DISTINCT department FROM student;`.' },
    ]);
})();
;
