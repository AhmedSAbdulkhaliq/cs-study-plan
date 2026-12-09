/* Assembly practical: one lesson per program, built from the Assembly sections folder. */
(function () {
    var as = SITE.subjects.filter(function (s) { return s.id === 'assembly'; })[0];
    if (!as) return;

    var RUN = [
        { t: 'h', x: 'إزاي تشغّل أي برنامج من دول (من سلايدات sec1)' },
        { t: 'ol', items: [
            'نزّل **Visual Studio** (Community) وثبّت عليه **MASM**، وحمّل مكتبة **Irvine** وحطها في `C:\\Irvine`.',
            'اعمل **New Project** من نوع C++ Empty Project، وبعدين **Add → New Item** واختار ملف `.asm`.',
            'من اسم المشروع: **Build Dependencies → Build Customizations** وعلّم على **masm**.',
            'في خصائص الملف: **General → Item Type → Microsoft Macro Assembler**.',
            'في **Microsoft Macro Assembler → General → Include Paths** اكتب `C:\\Irvine`.',
            'في **Linker → General → Additional Library Directories** حط فولدر `C:\\Irvine`، وفي **Linker → Input → Additional Dependencies** اكتب `irvine32.lib`.',
            'ابني المشروع بـ **Build** وشغّله بـ **Ctrl+F5**؛ الناتج بيظهر في كونسول، و`call DumpRegs` بيطبع قيم الريجسترات والأعلام.',
            'ملف `usertype.dat` بيتنسخ في `C:\\Program Files\\Microsoft Visual Studio\\2022\\Community\\Common7\\IDE` وهو اللي بيلوّن الكود.'
        ] },
        { t: 'note', tone: 'tip', title: 'ليه Irvine', x: 'كل البرامج دي بتستخدم `INCLUDE Irvine32.inc`، واللي بيوفرلك `DumpRegs` و`WriteString` و`WriteInt` و`RandomRange`، فمن غير المكتبة مش هتتبني.' },
        { t: 'p', x: 'البرامج اللي جاية كل واحد في صفحة لوحده: الكود زي ما هو في ملف المصدر، وفوقه سطر بيقول بيعمل إيه، وتحته سؤالين سريعين. اللي مكتوب عليه "حل بإعدادنا" يبقى الملف فيه المسألة بس من غير حل.' }
    ];

    var P = [
        {
            id: 'asm-p01',
            title: 'برنامج 1: أول برنامج DumpRegs',
            sub: 'sec1.pdf · أول برنامج في السكشن',
            what: 'برنامج البداية اللي الدكتور بيشرح عليه خطوات التشغيل: بيحط 10 في EAX ويطبع كل الريجسترات والأعلام بـ DumpRegs.',
            src: 'المصدر: sec1.pdf (سلايد Write code assembly و Run the program). الكود منقول بالحرف من صورة السلايد.',
            code: 'Include Irvine32.inc\n\n.data\n\n.code\nmain proc\n\n  mov eax,10\n  call DumpRegs\nmain endp\nend main',
            note: { tone: '', title: 'ناتج التشغيل في السلايد', x: 'EAX=0000000A و EBX=7EFEF000 و ECX=00000010 و EDX=00000000، والأعلام كلها صفر ما عدا PF=1. لو شفت الناتج ده يبقى المشروع اتبني صح.' },
            q: 'إيه وظيفة DumpRegs؟',
            a: 'بتطبع قيم كل الريجسترات (EAX و EBX و ECX ...) والأعلام (CF و SF و ZF و OF و AF و PF) بعد التنفيذ، فبتشوف نتيجة كل خطوة من غير ما تحسبها بإيدك.'
        },
        {
            id: 'asm-p02',
            title: 'برنامج 2: تعريف كل أنواع البيانات',
            sub: 'Assembly_lab2_20.pdf · السؤال الأول',
            what: 'بيعرّف متغير لكل نوع بيانات في الجدول: BYTE و SBYTE و WORD و SWORD و DWORD و SDWORD و DQ و DT و REAL4/8/10، كل واحد بقيمة صحيحة لنوعه.',
            src: 'المصدر: Assembly_lab2_20.pdf (فولدر sec#02).',
            code: 'TITLE Data Definitions                   (DataDef.asm)\n\n; Examples showing how to define data.\n\nINCLUDE Irvine32.inc\n\n; ----------------- Byte Values ----------------\n.data\nvalue1 BYTE \'A\'\nvalue2 BYTE    0\nvalue3 BYTE    255\nvalue4 SBYTE -128\nvalue5 SBYTE +127\n\n; ----------------- Word Values ---------------------\n\nword1     WORD    65535 ; largest unsigned value\nword2     SWORD   -32768       ; smallest signed value\n\n; --------------- DoubleWord Values --------------\n\nval1    DWORD     12345678h\nval2    SDWORD    -2147483648\n\n; ------- QuadWord and TenByte Values ------------\n\nquad1   DQ    234567812345678h\nten1    DT    1000000000123456789Ah\n\n;------------------ Reals --------------------\n\nrVal1   REAL4     -1.2\nrVal2   REAL8     3.2E-260\nrVal3   REAL10    4.6E4096\n\n.code\nmain PROC\n\n; (insert instructions here)\n\n       exit\nmain ENDP\nEND main',
            q: 'إيه الفرق بين BYTE و SBYTE؟',
            a: 'الاتنين بياخدوا بايت واحد، لكن BYTE غير موقّع من 0 لـ 255، و SBYTE موقّع من -128 لـ +127.'
        },
        {
            id: 'asm-p03',
            title: 'برنامج 3: تنفيذ تعبير حسابي',
            sub: 'Assembly_lab2_20.pdf · السؤال التاني',
            what: 'بينفّذ EAX = -val2 + 7 - val3 + val1 بالقيم val1=8 و val2=-15 و val3=20، فالناتج 10. بيستخدم neg لعكس الإشارة و writeint لطباعة الناتج.',
            src: 'المصدر: Assembly_lab2_20.pdf (فولدر sec#02).',
            code: 'TITLE Expression\n;EAX = -val2 + 7 - val3 + val1\n\nINCLUDE Irvine32.inc\n\n.data\n        val1 SDWORD 8\n        val2 SDWORD -15\n        val3 SDWORD 20\n.code\nmain PROC\n       mov eax, val2\n       neg eax\n       add eax,7\n       sub eax, val3\n       add eax,val1\n       call writeint\n\n       exit\nmain ENDP\nEND main',
            note: { tone: 'tip', title: 'إزاي تحسبها بإيدك', x: '-val2 يعني 15، وبعدين +7 = 22، وبعدها -20 = 2، وبعدها +8 = 10. ولو حطيت DumpRegs بدل writeint هتلاقي EAX=0000000A.' },
            q: 'ليه بدأنا بـ mov eax, val2 و neg؟',
            a: 'لأن التعبير بيبدأ بـ -val2، فبناخد القيمة الأول وبعدين نعكس إشارتها بـ neg، وده أسهل من إننا نكتب -15 مباشرة في الكود.'
        },
        {
            id: 'asm-p04',
            title: 'برنامج 4: Eax = 60-20+5+4',
            sub: 'sec2.pdf · Assignment · حل بإعدادنا',
            what: 'مطلوب في الملف: برنامج ينفّذ Eax = 60-20+5+4 ويطبع الناتج على الشاشة. الناتج 49.',
            src: 'المصدر: sec2.pdf (فولدر sec#02)، صفحة Assignment. الملف فيه المسألة بس من غير حل، فالحل ده بإعدادنا.',
            code: 'TITLE Equation                  ; حل بإعدادنا\nINCLUDE Irvine32.inc\n\n.code\nmain PROC\n    mov eax,60\n    sub eax,20\n    add eax,5\n    add eax,4\n\n    call WriteInt        ; يطبع 49\n    call Crlf\n    call DumpRegs        ; EAX = 00000031\n\n    exit\nmain ENDP\nEND main',
            note: { tone: 'tip', title: 'خد بالك', x: '49 بالعشري = 31 بالهيكس، فـ DumpRegs هيوريك EAX=00000031، وده مش خطأ.' },
            q: 'ليه الناتج في DumpRegs 31؟',
            a: 'لأن DumpRegs بيطبع بالهيكس، و 49 بالعشري بتساوي 0x31.'
        },
        {
            id: 'asm-p05',
            title: 'برنامج 5: ثوابت رمزية لأيام الأسبوع',
            sub: 'Assembly_lab3_20.pdf · السؤال الأول',
            what: 'بيعرّف ثوابت رمزية لأيام الأسبوع (sun=1 لحد sat=7)، ويعمل مصفوفة Week بالثوابت دي، ويحسب حجمها بـ $ - week.',
            src: 'المصدر: Assembly_lab3_20.pdf (فولدر sec#03).',
            code: 'INCLUDE Irvine32.inc\n\nsun=1\nmon=2\ntus=3\nwed=4\nthr=5\nfri=6\nsat=7\n\n.data\n\nWeek byte sun,mon,tus,wed,thr,fri,sat\nweeksize=($-week)\n\n.code\nmain PROC\n\nmov al,weeksize\nmov ah, week[2]\n\n       exit            ; exit to operating system\nmain ENDP\n\nEND main',
            q: 'إيه معنى $ في weeksize=($-week)؟',
            a: '$ معناها العنوان الحالي (location counter)، فالفرق بينه وبين أول المصفوفة بيديك حجم المصفوفة بالبايت.'
        },
        {
            id: 'asm-p06',
            title: 'برنامج 6: ثوابت نصية و TEXTEQU',
            sub: 'Assembly_lab3_20.pdf · السؤال التاني',
            what: 'بيعمل اسم رمزي لنص بـ TEXTEQU، وكمان بيعرّف move كبديل لـ mov و ad كبديل لـ offset، وبعدها يطبع الرسالة بـ WriteString.',
            src: 'المصدر: Assembly_lab3_20.pdf (فولدر sec#03).',
            code: 'INCLUDE Irvine32.inc\nmess textequ <"This is a new program">\nad textequ <offset>\nmove textequ<mov>\n.data\nmessage DB mess\n.code\nmain PROC\nmove edx,ad message\ncall writestring\nexit ; exit to operating system\nmain ENDP\nEND main',
            q: 'إيه وظيفة TEXTEQU؟',
            a: 'بتعرّف اسم رمزي لنص أو لتعليمة، والمجمّع بيستبدل الاسم بالكود وقت التجميع، فمثلاً move بتبقى mov و ad بتبقى offset.'
        },
        {
            id: 'asm-p07',
            title: 'برنامج 7: EAX = val4+2-val2+val1-val3',
            sub: 'sec3.pdf · Quiz · حل بإعدادنا',
            what: 'مسألة الكويز في أول sec3: EAX = val4 + 2 - val2 + val1 - val3، والقيم val1=10 و val2=5 و val3=20 و val4=18. الناتج 5.',
            src: 'المصدر: sec3.pdf (فولدر sec#03)، سلايد Quiz. الملف فيه المسألة بس، والحل بإعدادنا.',
            code: 'TITLE Quiz                      ; حل بإعدادنا\nINCLUDE Irvine32.inc\n\n.data\nval1 DWORD 10\nval2 DWORD 5\nval3 DWORD 20\nval4 DWORD 18\n\n.code\nmain PROC\n    mov eax,val4\n    add eax,2\n    sub eax,val2\n    add eax,val1\n    sub eax,val3\n\n    call WriteInt        ; يطبع 5\n    call DumpRegs        ; EAX = 00000005\n\n    exit\nmain ENDP\nEND main',
            note: { tone: 'tip', title: 'الترتيب', x: '18 + 2 = 20، ناقص 5 = 15، زائد 10 = 25، ناقص 20 = 5. لو غيّرت ترتيب الجمع والطرح على نفس الريجستر الناتج مش بيتغير.' },
            q: 'لو غيّرت ترتيب الجمع والطرح في نفس الريجستر، الناتج بيتغير؟',
            a: 'لأ، لأن الجمع والطرح على نفس الريجستر بيتبعوا نفس القيمة النهائية طالما مفيش أقواس ولا أولويات مختلفة.'
        },
        {
            id: 'asm-p08',
            title: 'برنامج 8: تحويل كود C++ لـ Assembly',
            sub: 'sec3.pdf · Solve in 10 minutes · حل بإعدادنا',
            what: 'مطلوب تحويل كود C++ اللي بيجمع a+b-c ويطبع z (a=10 و b=2 و c=3) لكود Assembly. الناتج 11.',
            src: 'المصدر: sec3.pdf (فولدر sec#03)، سلايد Solve in 10 minutes. الحل بإعدادنا.',
            code: 'TITLE CppToAsm                  ; حل بإعدادنا\nINCLUDE Irvine32.inc\n\n.data\na DWORD 10\nb DWORD 2\nc DWORD 3\nz DWORD ?\n\n.code\nmain PROC\n    mov eax,a\n    add eax,b\n    sub eax,c\n    mov z,eax\n\n    call WriteInt        ; يطبع 11\n    call Crlf\n\n    exit\nmain ENDP\nEND main',
            q: 'إزاي بنعمل z = a + b - c بالتعليمات؟',
            a: 'بناخد a في EAX، نضيف عليها b، نطرح c، وبعدين نخزّن EAX في المتغير z.'
        },
        {
            id: 'asm-p09',
            title: 'برنامج 9: تحويل كود Assembly لـ C++',
            sub: 'sec3.pdf · Assignment · حل بإعدادنا',
            what: 'مطلوب تحويل كود Assembly اللي بيحسب B = W + Y - X + Z لكود C++. بالقيم X=-10 و Y=5 و W=9 و Z=-2 الناتج B=22.',
            src: 'المصدر: sec3.pdf (فولدر sec#03)، سلايد Assignment. الحل بإعدادنا.',
            code: '#include <iostream>\nusing namespace std;\n\nvoid main() {\n    signed char X = -10;\n    unsigned char Y = 5;\n    signed char W = +9;\n    signed char Z = -2;\n    signed char B;\n\n    B = W + Y - X + Z;      // 9 + 5 - (-10) + (-2) = 22\n    cout << (int)B << endl;\n    system("pause");\n}',
            note: { tone: 'tip', title: 'خد بالك من النوع', x: 'في Assembly الـ sbyte هو signed char والـ byte هو unsigned char. ولما تطبع B اعمل cast لـ int عشان cout ميطبعش حرف.' },
            q: 'ليه بنكتب (int)B في cout؟',
            a: 'لأن signed char بيتطبع كحرف مش كرقم، فبنعمل cast لـ int عشان يظهر 22.'
        },
        {
            id: 'asm-p10',
            title: 'برنامج 10: عكس مصفوفة في مكانها',
            sub: 'Assembly_lab4_20.pdf · السؤال الأول',
            what: 'بيعكس عناصر مصفوفة DWORD جوه نفس المصفوفة من غير نسخة تانية، بـ esi و edi و xchg، وحجمها من SIZEOF و TYPE و LENGTHOF.',
            src: 'المصدر: Assembly_lab4_20.pdf (فولدر sec#04).',
            code: 'TITLE Reverse an Array\nINCLUDE Irvine32.inc\n\n.data\n\narray1 DWORD 1,5,6,8,0Ah,1Bh,1Eh,22h,2Ah,32h\n\n.code\nmain PROC\n\n        mov esi,0\n        mov edi, sizeof array1-type array1\n        mov ecx,lengthof array1/2\n\nl1:\n        mov eax,array1[esi]\n        xchg eax, array1[edi]\n        mov array1[esi],eax\n        add esi, type array1\n        sub edi, type array1\n        loop l1\n\n       exit\nmain ENDP\n\nEND main',
            q: 'ليه ECX = lengthof/2؟',
            a: 'لأن كل لفة بتظبط عنصرين مع بعض (من الأول ومن الآخر)، فبنحتاج نص عدد العناصر بس.'
        },
        {
            id: 'asm-p11',
            title: 'برنامج 11: نسخ نص بالعكس',
            sub: 'Assembly_lab4_20.pdf · السؤال التاني',
            what: 'بينسخ source إلى target بالعكس حرف حرف بـ LOOP و indirect addressing، وبعدها بيطبع محتوى target بالهيكس بـ DumpMem.',
            src: 'المصدر: Assembly_lab4_20.pdf (فولدر sec#04).',
            code: 'TITLE Program Template\nINCLUDE Irvine32.inc\n\n.data\n\nsource BYTE "This is the source string",0\ntarget BYTE SIZEOF source DUP(\'#\')\n.code\nmain PROC\n\n        mov esi,0\n        mov edi, sizeof source-type source\n        mov ecx,lengthof source\n\nl1:\n        mov ah,source[esi]\n        mov target[edi],ah\n        inc esi\n        dec edi\n        loop l1\n\nmov esi,OFFSET target ; offset of variable\nmov ebx,1 ; byte format\nmov ecx,SIZEOF target ; counter\ncall DumpMem\n\n       exit\nmain ENDP\n\nEND main',
            note: { tone: '', title: 'الناتج المتوقع', x: 'السلايد بتقول إن الناتج لازم يبدأ بـ 67 6E 69 72 ... (ده gnirts بالهيكس) وينتهي بـ 54 (حرف T).' },
            q: 'ليه edi بيبدأ من sizeof source - type source؟',
            a: 'عشان يقف على آخر بايت في target (آخر مكان) ويبدأ يكتب من الآخر للأول، فالنسخ يطلع بالعكس.'
        },
        {
            id: 'asm-p12',
            title: 'برنامج 12: Direct-Offset و Indexed Addressing',
            sub: 'Assembly_lab4_20.pdf · السؤال التالت',
            what: 'بينقل عناصر Uarray (WORD) للريجسترات بـ direct-offset و movzx، وبعدها عناصر Sarray (SWORD) بـ indexed addressing و movsx، ويطبع بـ DumpRegs.',
            src: 'المصدر: Assembly_lab4_20.pdf (فولدر sec#04).',
            code: 'TITLE Program Template                           (template.asm)\n\n\nINCLUDE Irvine32.inc\n\n.data\nUarray WORD 1000h,2000h,3000h,4000h\nSarray SWORD -1,-2,-3,-4\n\n.code\nmain PROC\nmov esi, offset Uarray\nmovzx eax,Uarray\n\nmovzx ebx,[Uarray+ 2]\n\nmovzx ecx,[Uarray+ 4]\n\nmovzx edx,[Uarray+ 6]\ncall dumpregs\n\nmov edi,0\nmovsx eax,Sarray[edi]\nadd edi, type Uarray\nmovsx ebx,Sarray[edi]\nadd edi, type Uarray\nmovsx ecx,Sarray[edi]\nadd edi, type Uarray\nmovsx edx,Sarray[edi]\n\ncall dumpregs\n       exit\nmain ENDP\n\nEND main',
            note: { tone: 'tip', title: 'الفرق في الناتج', x: 'Uarray غير موقّعة فهتطلع EAX=00001000 و EBX=00002000...، أما Sarray موقّعة فهتطلع EAX=FFFFFFFF و EBX=FFFFFFFE (يعني -1 و -2).' },
            q: 'ليه استخدمنا movzx مع Uarray و movsx مع Sarray؟',
            a: 'لأن Uarray قيمها غير موقّعة فنوسّعها بأصفار، و Sarray موقّعة فنوسّعها بتكرار بت الإشارة عشان السالب يفضل سالب.'
        },
        {
            id: 'asm-p13',
            title: 'برنامج 13: تدوير عناصر مصفوفة',
            sub: 'Assembly_lab4_20.pdf · السؤال الرابع',
            what: 'بيدوّر مصفوفة DWORD خطوة واحدة لقدام، وآخر عنصر بيرجع لأول مكان: [10h,20h,30h,40h] تبقى [40h,10h,20h,30h].',
            src: 'المصدر: Assembly_lab4_20.pdf (فولدر sec#04).',
            code: '(Shifting.asm)\nINCLUDE Irvine32.inc\n.data\nsource   DWORD 10h,20h,30h,40h\n\n.code\nmain PROC\n\n      mov    esi, SIZEOF source - (2* TYPE source)\n      mov    edi,   SIZEOF source - TYPE source\n      mov    ecx, LENGTHOF source -1\nL1:\n      mov eax, source[esi]\n      xchg eax,source[edi]\n      mov source[esi],eax\n      sub esi, TYPE source\n      sub edi, TYPE source\n      loop L1\n\n      exit\nmain ENDP\nEND main',
            q: 'ليه ecx = LENGTHOF - 1؟',
            a: 'لأن العنصر الأخير بيتنقل للأول في أول لفة، وباقي العناصر بعدد أقل بواحد، فمحتاجين عدد اللفات = عدد العناصر - 1.'
        },
        {
            id: 'asm-p14',
            title: 'برنامج 14: ضبط الـ Carry Flag',
            sub: 'Assembly_lab5_20.pdf · السؤال الأول',
            what: 'بيجمع 0FFh + 1 في AL، فالنتيجة 00 و CF=1، لأن الجمع خرج بحمل من البايت.',
            src: 'المصدر: Assembly_lab5_20.pdf (فولدر sec#05). ملاحظة: الملف عنوانه جواه Lab6، فالاعتماد على اسم الملف.',
            code: 'TITLE Addition and Subtraction (AddSub3.asm)\nINCLUDE Irvine32.inc\n.data\nRval SDWORD ?\nXval SDWORD 26\nYval SDWORD 30\nZval SDWORD 40\n.code\nmain PROC\n\n; Carry flag example:\nmov al,0FFh\nadd al,1 ; CF = 1, AL = 00\nexit\nmain ENDP\nEND main',
            q: 'إمتى بيتضبط Carry Flag؟',
            a: 'لما عملية حسابية تخرّج حمل أو استلاف من أعلى بت في المعامل، زي 0FFh + 1 في بايت.'
        },
        {
            id: 'asm-p15',
            title: 'برنامج 15: الـ Zero و Sign Flags',
            sub: 'Assembly_lab5_20.pdf · السؤال التاني',
            what: 'بيضبط ZF=1 لما النتيجة تبقى صفر (sub cx,1 و inc ax على 0FFFFh)، و SF=1 لما أعلى بت تبقى 1 (sub cx,1 من صفر، و 7FFFh + 2).',
            src: 'المصدر: Assembly_lab5_20.pdf (فولدر sec#05).',
            code: 'TITLE Addition and Subtraction (AddSub3.asm)\nINCLUDE Irvine32.inc\n.data\nRval SDWORD ?\nXval SDWORD 26\nYval SDWORD 30\nZval SDWORD 40\n.code\nmain PROC\n; Zero flag example:\nmov cx,1\nsub cx,1 ; ZF = 1\nmov ax,0FFFFh\ninc ax ; ZF = 1\n; Sign flag example:\nmov cx,0\nsub cx,1 ; SF = 1\nmov ax,7FFFh\nadd ax,2 ; SF = 1\nexit\nmain ENDP\nEND main',
            q: 'إمتى بيتضبط Sign Flag؟',
            a: 'لما أعلى بت (MSB) في النتيجة يبقى 1، وده معناه إن النتيجة سالبة في الحساب الموقّع.'
        },
        {
            id: 'asm-p16',
            title: 'برنامج 16: الـ Overflow Flag',
            sub: 'Assembly_lab5_20.pdf · السؤال التالت',
            what: 'بيضبط OF=1 بالخروج عن مدى العدد الموقّع: 127 + 1 و -128 - 1 في بايت.',
            src: 'المصدر: Assembly_lab5_20.pdf (فولدر sec#05).',
            code: 'TITLE Addition and Subtraction (AddSub3.asm)\nINCLUDE Irvine32.inc\n.data\nRval SDWORD ?\nXval SDWORD 26\nYval SDWORD 30\nZval SDWORD 40\n.code\nmain PROC\n\n; Overflow flag example:\nmov al,+127\nadd al,1 ; OF = 1\nmov al,-128\nsub al,1 ; OF = 1\nexit\nmain ENDP\nEND main',
            q: 'إيه الفرق بين CF و OF؟',
            a: 'CF بيتعلق بالحمل من أعلى بت في الحساب غير الموقّع، و OF بيتعلق بخروج النتيجة عن مدى العدد الموقّع.'
        },
        {
            id: 'asm-p17',
            title: 'برنامج 17: ضبط الـ Auxiliary Flag',
            sub: 'sec4.pdf · Assignment · حل بإعدادنا',
            what: 'مطلوب برنامج بجمع ويطرح بحيث يضبط ويصفّر Auxiliary Flag. البرنامج بيستخدم مثالين: 2Dh + 68h (AF=1) و A2h + 2Ah (AF=0).',
            src: 'المصدر: sec4.pdf (فولدر sec#04)، صفحة Assignment. الحل بإعدادنا، والأرقام من أمثلة ملف sec4_answer.pdf.',
            code: 'TITLE AuxFlag                   ; حل بإعدادنا\nINCLUDE Irvine32.inc\n\n.code\nmain PROC\n    mov al,2Dh        ; 0010 1101\n    add al,68h        ; + 0110 1000 = 1001 0101  -> AF = 1\n    call DumpRegs\n\n    mov al,0A2h       ; 1010 0010\n    add al,2Ah        ; + 0010 1010 = 1100 1100  -> AF = 0\n    call DumpRegs\n\n    exit\nmain ENDP\nEND main',
            q: 'إمتى بيتضبط Auxiliary Flag؟',
            a: 'لما يحصل حمل من البت رقم 3 (نص البايت الأول) للبت رقم 4، زي ما بيحصل في الجمع بالنظام العشري المشفّر (BCD).'
        },
        {
            id: 'asm-p18',
            title: 'برنامج 18: ضبط الـ Parity Flag',
            sub: 'sec4.pdf · Assignment · حل بإعدادنا',
            what: 'مطلوب برنامج يضبط ويصفّر Parity Flag. البرنامج بيستخدم AFh + 4Dh (النتيجة FC فيها 6 بتات = PF=1) و A4h + 48h (النتيجة EC فيها 5 بتات = PF=0).',
            src: 'المصدر: sec4.pdf (فولدر sec#04)، صفحة Assignment. الحل بإعدادنا، والأرقام من أمثلة ملف sec4_answer.pdf.',
            code: 'TITLE ParityFlag                ; حل بإعدادنا\nINCLUDE Irvine32.inc\n\n.code\nmain PROC\n    mov al,0AFh       ; 1010 1111\n    add al,4Dh        ; + 0100 1101 = 1111 1100  (6 بتات) -> PF = 1\n    call DumpRegs\n\n    mov al,0A4h       ; 1010 0100\n    add al,48h        ; + 0100 1000 = 1110 1100  (5 بتات) -> PF = 0\n    call DumpRegs\n\n    exit\nmain ENDP\nEND main',
            q: 'إمتى بيتضبط Parity Flag؟',
            a: 'لما عدد البتات اللي قيمتها 1 في أقل بايت من النتيجة يبقى عدد زوجي (even parity).'
        },
        {
            id: 'asm-p19',
            title: 'برنامج 19: متسلسلة فيبوناتشي',
            sub: 'Assembly_lab6_20.pdf · السؤال الأول',
            what: 'بيحسب قيم فيبوناتشي ويخزنها في مصفوفة arrayA ويطبعها، كل قيمة = مجموع اللي قبلها واللي قبلها اتنين.',
            src: 'المصدر: Assembly_lab6_20.pdf (فولدر sec#06).',
            code: 'TITLE Fibonacci Numbers\nINCLUDE Irvine32.inc\n\nLOOP_COUNT = 5\n\n.data\n\narrayA   DWORD 1,1,LOOP_COUNT dup(0)\n\n.code\nmain PROC\n\n      mov edi,0\n      mov eax,arrayA[edi]\n      call Writeint                         ;or call DumpRegs\n      add edi,type arrayA\n      mov eax,arrayA[edi]\n      call Writeint                           ;or call DumpRegs\n      add edi,type arrayA\n      mov ecx,LOOP_COUNT\nL1:\n      mov eax,arrayA[edi-(2*type arrayA)]      ; sum the previous two values\n      add eax,arrayA[edi-type arrayA]\n      mov arrayA[edi],eax        ; save current value\n      call Writeint      ; display it    ;or call DumpRegs\n      add edi,type arrayA\n      Loop L1\n\n       exit\nmain ENDP\nEND main',
            q: 'إزاي البرنامج بيجيب القيمتين اللي قبله؟',
            a: 'بـ indexed addressing: edi بيشاور على المكان الجديد، فـ edi-(2*type) هو اللي قبله باتنين و edi-type هو اللي قبله، وبنجمعهم.'
        },
        {
            id: 'asm-p20',
            title: 'برنامج 20: نصوص عشوائية',
            sub: 'Assembly_lab6_20.pdf · السؤال التاني',
            what: 'بيولّد ويطبع 20 نص عشوائي، كل واحد 10 حروف كابيتال من A لـ Z، باستخدام RandomRange جوه إجراء اسمه createRandomString.',
            src: 'المصدر: Assembly_lab6_20.pdf (فولدر sec#06).',
            code: 'TITLE RandomStrings (template.asm)\nINCLUDE Irvine32.inc\n       STR_COUNT=20\n       STR_SIZE=10\n.data\n       astring byte STR_SIZE dup(0),0\n.code\nmain PROC\n       mov ecx,STR_COUNT\n       L1:\n              mov esi,offset astring\n              mov eax, STR_SIZE\n              call createrandomstring\n              mov edx,offset astring\n              call writestring\n              call crlf\n       loop L1\n       exit ; exit to operating system\nmain ENDP\n\ncreaterandomstring PROC\n       push ecx\n       mov ecx,eax\n       l1:\n              mov eax,26\n\n              call randomrange ;0-25\n              add al,\'A\'\n              mov [esi],al\n              inc esi\n              loop l1\n              pop ecx\n              ret\ncreaterandomstring ENDP\n\n\nEND main',
            note: { tone: 'warn', title: 'خد بالك', x: 'من غير push ecx و pop ecx البرنامج بيقف بدري، لأن الإجراء بيستخدم ECX كعداد وبيغيّر قيمته اللي اللوب اللي بره محتاجها.' },
            q: 'إيه وظيفة RandomRange؟',
            a: 'بترجّع رقم عشوائي من 0 لحد القيمة اللي في EAX (من غيرها)، فبنجمع عليها A عشان نطلع حرف كابيتال.'
        },
        {
            id: 'asm-p21',
            title: 'برنامج 21: C++ لـ Assembly بثابت رمزي',
            sub: 'sec5.pdf · Assignment · حل بإعدادنا',
            what: 'مطلوب تحويل كود C++ اللي بيطبع "the value of x = 5" لكود Assembly باستخدام ثابت رمزي.',
            src: 'المصدر: sec5.pdf (فولدر sec#05)، صفحة Assignment. الحل بإعدادنا.',
            code: 'TITLE ConstX                    ; حل بإعدادنا\nINCLUDE Irvine32.inc\n\nX = 5                 ; ثابت رمزي (زي #define)\n\n.data\nmsg BYTE "the value of x = ",0\n\n.code\nmain PROC\n    mov edx,OFFSET msg\n    call WriteString\n    mov eax,X\n    call WriteInt\n    call Crlf\n\n    exit\nmain ENDP\nEND main',
            q: 'إيه الفرق بين X = 5 و X DWORD 5؟',
            a: 'X = 5 ثابت رمزي بيتستبدل وقت التجميع ومش بياخد مكان في الميموري، أما X DWORD 5 فمتغير بياخد 4 بايت في قسم البيانات.'
        }
    ];

    var lessons = [{ id: 'asm-run', title: 'إزاي تشغّل برامج Assembly', sub: 'خطوات Irvine + Visual Studio', ready: true }];
    P.forEach(function (p) { lessons.push({ id: p.id, title: p.title, sub: p.sub, ready: true }); });

    as.chapters = as.chapters.filter(function (c) { return c.id !== 'prac'; });
    as.chapters.push({ id: 'prac', name: 'عملي Assembly', note: 'برنامج في كل صفحة، والكود زي ما هو في ملف المصدر.', lessons: lessons });

    LESSONS['asm-run'] = {
        subject: 'assembly', chapter: 'prac', chapterName: 'عملي Assembly',
        title: 'إزاي تشغّل برامج Assembly',
        sub: 'Irvine + Visual Studio',
        intro: 'قبل ما تبدأ في البرامج، دي خطوات التشغيل من سلايدات sec1. بعدها كل برنامج في صفحة لوحده.',
        blocks: RUN,
        practical: [],
        questions: [
            { q: 'إيه أول حاجة تتأكد منها لو المشروع مش بيتبني؟', a: 'إن Build Customizations فيها masm، وإن نوع الملف Microsoft Macro Assembler، وإن مسار Include هو C:\\Irvine و irvine32.lib مضافة في Linker.' },
            { q: 'إيه وظيفة usertype.dat؟', a: 'بيتنسخ في فولدر IDE في Visual Studio وبيخلي أسماء الريجسترات والتعليمات تظهر بألوان (syntax highlighting).' }
        ],
        sources: 'المصدر: sec1.pdf (فولدر sec#01) - سلايدات خطوات التشغيل.',
        next: P[0].id
    };

    P.forEach(function (p, i) {
        var blocks = [
            { t: 'p', x: '**بيعمل إيه:** ' + p.what },
            { t: 'code', x: p.code }
        ];
        if (p.note) blocks.push({ t: 'note', tone: p.note.tone, title: p.note.title, x: p.note.x });
        blocks.push({ t: 'note', tone: 'tip', title: 'المصدر', x: p.src });

        var prevId = i === 0 ? 'asm-run' : P[i - 1].id;
        var nextId = i === P.length - 1 ? undefined : P[i + 1].id;
        LESSONS[p.id] = {
            subject: 'assembly', chapter: 'prac', chapterName: 'عملي Assembly',
            title: p.title,
            sub: p.sub,
            intro: p.what,
            blocks: blocks,
            practical: [],
            questions: [{ q: p.q, a: p.a }],
            sources: p.src,
            prev: prevId,
            next: nextId
        };
    });
})();
