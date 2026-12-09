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
