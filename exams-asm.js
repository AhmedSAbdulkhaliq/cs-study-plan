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
