/* Key-terms tables for the Assembly chapters, plus the optional label on chapter 7. */
(function () {
    function T(id, rows) {
        var l = LESSONS[id];
        if (!l) return;
        l.terms = rows.map(function (r) { return { t: r[0], d: r[1], ar: r[2] }; });
    }

    T('asm-ch1', [
        ['Assembly language', 'A low-level programming language in which each instruction corresponds closely to one machine instruction.', 'لغة التجميع: لغة منخفضة المستوى، كل تعليمة فيها بتقابل تعليمة ماكينة واحدة.'],
        ['Assembler', 'A program that translates assembly language source code into machine code.', 'المجمّع (assembler): برنامج بيترجم كود الـ assembly لكود ماكينة.'],
        ['Bit', 'The smallest unit of data, holding either 0 or 1.', 'الـ bit: أصغر وحدة بيانات، قيمتها ٠ أو ١.'],
        ['Byte', 'A group of eight bits, which can represent 256 different values.', 'الـ byte: ٨ bits، بيمثل ٢٥٦ قيمة.'],
        ['Word', 'A 16-bit data unit in the x86 architecture.', 'الـ word: وحدة ١٦ بت في معمارية x86.'],
        ['Doubleword (DWORD)', 'A 32-bit data unit in the x86 architecture.', 'الـ DWORD: وحدة ٣٢ بت.'],
        ['Two\'s complement', 'A representation of signed integers in which the most significant bit is the sign and negative values are stored as the complement plus one.', 'المتمم الثنائي: تمثيل الأعداد السالبة، أعلى بت بتحدد الإشارة، والسالب = متمم + ١.'],
        ['Signed and unsigned integers', 'Signed integers use the highest bit as a sign, while unsigned integers use all bits for magnitude.', 'الأعداد بالإشارة: الـ signed بتستخدم أعلى بت للإشارة، والـ unsigned بتستخدم كل البتات للمقدار.']
    ]);

    T('asm-ch2', [
        ['CPU', 'The processor that fetches, decodes and executes instructions.', 'المعالج: بيجيب التعليمات ويفكها وينفذها.'],
        ['Register', 'A small, fast storage location inside the processor used to hold operands and results.', 'الـ register: مكان تخزين صغير وسريع جوه المعالج للبيانات والنتائج.'],
        ['General-purpose registers', 'The 32-bit registers EAX, EBX, ECX and EDX, used for arithmetic, data movement and addressing.', 'السجلات العامة: EAX و EBX و ECX و EDX، للعمليات الحسابية ونقل البيانات.'],
        ['EAX', 'The accumulator register, used by default for multiplication, division and function return values.', 'EAX: سجل التراكم، بيستخدم افتراضيًا في الضرب والقسمة وإرجاع قيمة الدالة.'],
        ['Instruction cycle', 'The repeated fetch, decode and execute cycle performed by the CPU.', 'دورة التعليمة: جلب ثم فك ثم تنفيذ، وبتتكرر.'],
        ['ALU', 'The arithmetic logic unit that performs arithmetic and logical operations inside the processor.', 'وحدة الحساب والمنطق: بتنفذ العمليات الحسابية والمنطقية.'],
        ['Control unit', 'The part of the processor that coordinates the fetch, decode and execute stages.', 'وحدة التحكم: بتنسق مراحل الجلب والفك والتنفيذ.'],
        ['Little-endian', 'The storage order in which the least significant byte of a value is stored at the lowest address.', 'ترتيب little-endian: أقل byte بيتخزن في أقل عنوان.']
    ]);

    T('asm-ch3', [
        ['Instruction', 'A statement that the assembler translates into machine code and the processor executes, such as MOV or ADD.', 'التعليمة: جملة بتتحول لكود ماكينة وتتنفذ، زي MOV أو ADD.'],
        ['Directive', 'A statement that gives instructions to the assembler itself and produces no machine code, such as .data or .code.', 'التوجيه (directive): بيوجه الـ assembler نفسه ومبيطلعش كود ماكينة، زي .data و .code.'],
        ['Operand', 'The data an instruction acts on, which may be a register, a memory location or an immediate value.', 'الـ operand: البيانات اللي التعليمة بتشتغل عليها، سجل أو ذاكرة أو قيمة مباشرة.'],
        ['Label', 'A name placed at a location in the code or data so it can be referred to by name.', 'الـ label: اسم بيتحط عند مكان في الكود أو البيانات للرجوع له بالاسم.'],
        ['Data segment', 'The section of the program that declares variables and constants, introduced by .data.', 'قسم البيانات: الجزء اللي بيتعلن فيه المتغيرات والثوابت، بيبدأ بـ .data.'],
        ['Code segment', 'The section of the program that holds the executable instructions, introduced by .code.', 'قسم الكود: الجزء اللي فيه التعليمات، بيبدأ بـ .code.'],
        ['Flat memory model', 'A memory model in which the program sees one continuous address space of up to 4 GB.', 'موديل الذاكرة المسطحة: البرنامج بيشوف مساحة عناوين واحدة متصلة.'],
        ['Entry point', 'The label, usually main, at which execution of the program begins.', 'نقطة البداية: الـ label اللي التنفيذ بيبدأ منه، غالبًا main.']
    ]);

    T('asm-ch4', [
        ['MOV instruction', 'An instruction that copies data from a source operand to a destination operand without changing it.', 'تعليمة MOV: بتنقل البيانات من المصدر للهدف من غير تغيير.'],
        ['MOVZX and MOVSX', 'Instructions that copy a smaller operand into a larger register, zero-extending or sign-extending it respectively.', 'MOVZX و MOVSX: بتنقل operand أصغر لسجل أكبر، الأول بيملأ أصفار والتاني بيمدد الإشارة.'],
        ['Immediate operand', 'A constant value written directly in the instruction.', 'الـ operand المباشر: قيمة ثابتة مكتوبة في التعليمة نفسها.'],
        ['Direct memory operand', 'An operand written as a variable name, meaning the value stored at that address.', 'الـ operand المباشر في الذاكرة: اسم متغير، ومعناه القيمة اللي على العنوان ده.'],
        ['Indirect operand', 'An operand in which a register holds the address of the data, written as [register].', 'الـ operand غير المباشر: سجل فيه عنوان البيانات، بيتكتب [register].'],
        ['LEA instruction', 'Load effective address: an instruction that stores the address of an operand rather than its value.', 'تعليمة LEA: بتحط عنوان الـ operand في السجل بدل قيمته.'],
        ['ADD and SUB', 'Arithmetic instructions that add or subtract a source operand from a destination and set the status flags.', 'ADD و SUB: جمع وطرح، وبيأثروا على الـ flags.'],
        ['INC and DEC', 'Instructions that add one to, or subtract one from, a single operand.', 'INC و DEC: زيادة أو نقصان واحد على الـ operand.']
    ]);

    T('asm-ch5', [
        ['Stack', 'A region of memory that grows downward and is accessed in last-in first-out order.', 'الـ stack: منطقة ذاكرة بتنمو لتحت وبتشتغل بترتيب LIFO.'],
        ['PUSH and POP', 'Instructions that place a value on the top of the stack and remove the top value from it.', 'PUSH و POP: تحط قيمة فوق الـ stack وتشيل القيمة اللي فوق.'],
        ['ESP', 'The stack pointer register, which always holds the address of the top of the stack.', 'ESP: سجل مؤشر الـ stack، دايمًا فيه عنوان القمة.'],
        ['EBP', 'The base pointer register, used to reference the stack frame of the current procedure.', 'EBP: سجل القاعدة، بيستخدم للرجوع لـ stack frame بتاعة الدالة الحالية.'],
        ['CALL and RET', 'Instructions that call a procedure, saving the return address, and return from it.', 'CALL و RET: بتنادي دالة وتحفظ عنوان الرجوع، وبترجع منها.'],
        ['Procedure', 'A named block of code that performs a task and returns to the caller.', 'الدالة (procedure): بلوك كود باسم بيأدي مهمة ويرجع للمنادي.'],
        ['Stack frame', 'The area of the stack allocated to one procedure call, holding its parameters, return address and locals.', 'الـ stack frame: الجزء المخصص لنداء دالة واحدة، فيه الباراميترات وعنوان الرجوع والمتغيرات المحلية.'],
        ['Recursion', 'A procedure calling itself, with each call getting its own stack frame.', 'الاستدعاء الذاتي: الدالة بتنادي نفسها، وكل نداء ليه stack frame لوحده.']
    ]);

    T('asm-ch6', [
        ['CMP instruction', 'An instruction that subtracts the source from the destination and sets the flags without storing the result.', 'تعليمة CMP: بتطرح وتظبط الـ flags من غير ما تخزن النتيجة.'],
        ['TEST instruction', 'An instruction that performs a bitwise AND and sets the flags without changing the operands.', 'تعليمة TEST: بتعمل AND بتًا لبت وتظبط الـ flags من غير تغيير.'],
        ['Zero flag (ZF)', 'A status flag set when the result of an operation is zero.', 'الـ Zero flag: بيتظبط لما النتيجة تكون صفر.'],
        ['Carry flag (CF)', 'A status flag set when an operation produces a carry out of, or borrow into, the most significant bit.', 'الـ Carry flag: بيتظبط عند وجود ترحيل خارج أعلى بت أو استلاف.'],
        ['Sign flag (SF)', 'A status flag that copies the most significant bit of the result, indicating a negative value for signed data.', 'الـ Sign flag: بياخد أعلى بت من النتيجة، فبيقول إنها سالبة.'],
        ['Overflow flag (OF)', 'A status flag set when a signed arithmetic operation produces a result outside the representable range.', 'الـ Overflow flag: بيتظبط لما نتيجة حسابية بالإشارة تخرج عن المدى الممكن.'],
        ['Conditional jump', 'A jump instruction such as JZ or JNZ that transfers control only when a given flag condition holds.', 'القفز الشرطي: زي JZ و JNZ، بينقل التحكم لو شرط الـ flag اتحقق.'],
        ['LOOP instruction', 'An instruction that decrements ECX and jumps to a label while ECX is not zero.', 'تعليمة LOOP: بتنقص ECX وتقفز للـ label طول ما ECX مش صفر.']
    ]);

    T('asm-ch7', [
        ['SHL instruction', 'Shift left logical: shifts the bits left, filling with zeros, which multiplies an unsigned value by two.', 'SHL: إزاحة لليسار مع ملء أصفار، وبتساوي ضرب في ٢.'],
        ['SHR instruction', 'Shift right logical: shifts the bits right, filling with zeros, which divides an unsigned value by two.', 'SHR: إزاحة لليمين مع ملء أصفار، وبتساوي قسمة على ٢.'],
        ['SAR instruction', 'Shift arithmetic right: shifts right while preserving the sign bit, which divides a signed value by two.', 'SAR: إزاحة لليمين مع الحفاظ على بت الإشارة، وقسمة على ٢ للأعداد بالإشارة.'],
        ['ROL and ROR', 'Rotate left and rotate right: the bits shifted out of one end re-enter at the other end.', 'ROL و ROR: دوران لليسار ولليمين، البتات اللي تخرج من طرف تدخل من الطرف التاني.'],
        ['RCL and RCR', 'Rotate through carry: a rotation in which the carry flag is included in the rotation.', 'RCL و RCR: دوران بيمر بالـ carry flag.'],
        ['Carry flag in shifts', 'The flag receives the last bit shifted out of the operand.', 'الـ carry في الإزاحة: بياخد آخر بت خرج من الـ operand.']
    ]);

    /* Chapter 7 is scope-uncertain: label it on the page. */
    if (LESSONS['asm-ch7'] && LESSONS['asm-ch7'].blocks) {
        LESSONS['asm-ch7'].blocks.unshift({
            t: 'note', tone: 'warn', title: 'الفصل ده اختياري',
            x: 'أحمد مش متأكد إن الفصل ٧ داخل في السكوب. المادة المطلوبة منه هي الفصول ١-٦، والفصل ده سايبه على الموقع كزيادة لو الدكتور قال إنه داخل. ذاكره آخر حاجة، ومتقلقش لو مضيّعتش وقت عليه.'
        });
    }
})();
