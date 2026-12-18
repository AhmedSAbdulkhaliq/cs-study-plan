/* SE exam questions: final Jan 2025 (CS391, Benha, Dr. Fatma ElSayed). Answers are ours. */
(function () {
    var S = 'نهائي يناير ٢٠٢٥ (CS391 - هندسة البرمجيات ١، د. فاطمة السيد)';
    function add(lid, arr) {
        arr.forEach(function (e) { e.src = S; e.mine = true; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    }

    add('se-l9', [
        { q: '[1] The cyclomatic complexity metric provides the number of:\nA. Cycles in the program   B. Errors in the program   C. Statements in the program   D. Independent logic paths in the program',
          a: 'الإجابة: **D. Independent logic paths**. الـ cyclomatic complexity = عدد المسارات المستقلة = عدد الحالات اللي لازم تختبرها كحد أدنى. وبيتحسب: V(G) = E − N + 2، أو عدد الـ predicates + 1، أو عدد المناطق في الرسم.' }
    ]);

    add('se-l5', [
        { q: '[2] An Extend relationship is a relationship between two use cases showing that one use case can take longer to execute than the other use case.\nA. True   B. False',
          a: 'الإجابة: **B. False**. الـ <<extend>> مش عن الوقت — هو إن use case (extension) بيضيف سلوك اختياري لـ use case أساسي في نقطة extension معينة، والسلوك ده بيتنفذ **بشرط**. مثال: "طلب كتاب" و "تجديد استعارة" كـ extend لـ "إدارة الاستعارة".' }
    ]);

    add('se-l4', [
        { q: '[3] Requirements elicitation means:\nA. Gathering of requirements   B. Capturing of requirements   C. Understanding of requirements   D. All of the above',
          a: 'الإجابة: **D. All of the above**. الاستخراج (elicitation) مش مجرد جمع: بتجمع من الـ stakeholders، وتفهم احتياجاتهم، وتوثّقها (capture) — كله جزء من العملية.' }
    ]);

    add('se-l3', [
        { q: '[4] Agile Software Development is based on:\nA. Incremental development   B. Iterative development   C. Linear development   D. Both A and B development',
          a: 'الإجابة: **D. Both incremental and iterative**. Agile بيبني النظام على أجزاء صغيرة (incremental) وبيعيد التحسين في لفّات قصيرة (iterative)، وعكس الـ waterfall اللي linear.' }
    ]);

    add('se-l8', [
        { q: '[5] Which testing ensures the system meets stakeholder requirements?\nA. Release testing   B. User testing   C. Development testing   D. Non-functional testing',
          a: 'الإجابة: **B. User testing** (والـ acceptance testing عمومًا). الاختبار اللي بيتأكد إن النظام بيحقق متطلبات الـ stakeholders هو **acceptance/user testing**، وبيحصل بعد الـ release testing وقبل التسليم. (علامات القلم على الورقة كانت على Release testing — إحنا اخترنا B لأن Release testing بيتأكد من إن النظام جاهز للنشر، مش من مطابقة المتطلبات.)' },
        { q: '[8] ....... is a "live" application of the software in an environment that cannot be controlled by the developer.\nA. Alpha testing   B. Beta testing   C. Unit testing   D. Regression testing',
          a: 'الإجابة: **B. Beta testing**. الـ alpha بيكون جوه الشركة وبتتحكم فيه، والـ beta بيطلع لمستخدمين حقيقيين في بيئتهم اللي المطوّر مش بيتحكم فيها.' }
    ]);

    add('se-l2', [
        { q: '[6] Which of the following statements best describes a pattern template?\nA. Defines the structure of the solution   B. Determines the style and structure of the pattern description   C. Is used to control the use of pattern   D. Describes why it is important to find a solution to the problem',
          a: 'الإجابة: **B. Determines the style and structure of the pattern description**. الـ template هو الشكل اللي بنكتب بيه الـ pattern (اسم، مشكلة، حل، نتائج)، مش الحل نفسه.' },
        { q: '[10] The system development process that focuses on integrating existing components into a system rather than developing them from scratch:\nA. The waterfall model   B. Prototyping model   C. The reuse-oriented model   D. The incremental model',
          a: 'الإجابة: **C. The reuse-oriented model**. إعادة الاستخدام: بنجمّع مكونات موجودة (مكتبات، أنظمة قديمة، COTS) بدل ما نبني من الصفر. عيبه الأساسي إن التحكم في المكونات الموجودة محدود.' }
    ]);

    add('se-l1', [
        { q: '[7] A prototype is a small-scale, incomplete, but working sample of a desired system.\nA. True   B. False',
          a: 'الإجابة: **A. True**. ده تعريف الـ prototype بالحرف: نسخة مصغّرة شغالة (مش كاملة) للعرض والتجربة والتأكد من المتطلبات.' }
    ]);

    add('se-l6', [
        { q: '[9] In the class diagram, Tree and Deciduous are connected with a filled (solid) diamond on the Tree side. What type of association exists between them?\nA. Aggregation   B. Composition   C. Association   D. None of them',
          a: 'الإجابة: **B. Composition**. المعيّن **المليان** = composition (الجزء بيموت بموت الكل: شجرة زائلة ملهاش معنى من غير شجرة)، والمعيّن **الفاضي** = aggregation (الجزء ممكن يعيش لوحده).' }
    ]);

    add('se-l4', [
        { q: '[2a] Classify the following as functional or non-functional requirements for a banking system:\n1. Withdrawing money from the bank.\n2. Completion of a transaction in less than 1 second.\n3. Extending the system by providing more tellers for customers.\n4. Verifying the bank balance.',
          a: '1. **Functional** — خدمة/وظيفة النظام.\n2. **Non-functional** — قيد أداء (performance).\n3. **Non-functional** — قابلية التوسّع (scalability).\n4. **Functional** — وظيفة.\nالقاعدة: لو الطلب بيقول "النظام يعمل إيه" → functional؛ لو بيقول "يعمله إزاي/بأنهي جودة" (سرعة، أمان، توسّع، استخدام) → non-functional.' },
        { q: '[2b] During development, testing may be carried out at three levels. Define each level and state what testing methodology is used during each level.',
          a: '**1) Unit testing**: اختبار كل مكوّن/وحدة لوحدها (دالة أو class). الطريقة: **white-box** (بنشوف الكود: coverage، basis paths).\n**2) Integration testing**: اختبار تجميع الوحدات مع بعضها والتفاعل بينها. الطريقة: **top-down أو bottom-up أو sandwich**، وغالبًا black-box للواجهات بين الوحدات.\n**3) System / release testing**: اختبار النظام كله كوحدة واحدة مقابل المتطلبات. الطريقة: **black-box** (functional testing)، وبعدها **acceptance/user testing** مع المستخدم.' },
        { q: '[2c] State three advantages and two disadvantages of the incremental development model.',
          a: '**المزايا**:\n1) العميل بيشوف نسخة شغالة من بدري ويقدر يدي رأيه، فالتغييرات أرخص.\n2) تقليل المخاطرة: الأجزاء الصعبة بتتختبر بدري.\n3) تسليم على دفعات، فالفريق بيشتغل على أولوية عالية الأول.\n**العيوب**:\n1) صعب ترسم صورة كاملة للنظام من الأول (المعمارية الكلية ممكن تتأثر).\n2) الـ increments لازم تكون متكاملة مع بعضها، وده بيكلف وقت في التنسيق وإعادة العمل.' },
        { q: '[3b] From the library system description (search the catalogue, reserve unavailable books, borrow and renew, notifications on pickup, pay late fees online), identify two non-functional requirements.',
          a: 'أي اتنين من دول:\n1) **Security**: الدفع الإلكتروني لازم يبقى آمن ومشفّر (بيانات الكارت).\n2) **Performance/Availability**: البحث في الكتالوج لازم يرد في أقل من ثانيتين، والنظام متاح 24/7.\n3) **Usability**: الواجهة سهلة لأي عضو من غير تدريب.\n4) **Reliability**: الإشعارات توصل في خلال دقائق من جاهزية الكتاب.\n(لو ذكرت "التحقق من هوية العضو قبل الاستعارة" فهي security/privacy كمان.)' }
    ]);

    add('se-l5', [
        { q: '[3a] Draw a use case diagram for the library management system: members search the catalogue, reserve unavailable books, borrow and renew books, receive pickup notifications, and pay late fees online.',
          a: '**الـ Actor**: Member (وعندك Librarian لو عايز تضيف إدارة الكتب).\n**الـ Use cases**: Search Catalogue، Reserve Book، Borrow Book، Renew Loan، Receive Notification، Pay Late Fees.\n**العلاقات المهمة**:\n- Reserve Book «extend» Borrow Book (الحجز بيحصل لما الكتاب مش متاح).\n- Pay Late Fees «include» Check Member Account (الدفع محتاج التحقق من الحساب).\n- Renew Loan «extend» Borrow Book.\n**الرسمة**: actor (عضو) على الشمال، والمستطيل بتاع النظام فيه الـ use cases، وخطوط من الـ actor للـ use cases اللي بيبدأها، وأسهم متقطعة مكتوب عليها <<extend>> أو <<include>> بين الـ use cases.' },
        { q: '[3c] What are the steps involved in designing test cases using basis path testing?',
          a: 'الخطوات الخمسة بالترتيب:\n1) ارسم **control flow graph** من الكود (عُقد = statements، أضلاع = انتقالات).\n2) احسب **cyclomatic complexity** V(G) = E − N + 2 (أو عدد الـ predicates + 1).\n3) حدّد **basis set** من المسارات المستقلة (عددها = V(G)).\n4) جهّز **test case** لكل مسار (مدخلات بتخلي التنفيذ يمشي في المسار ده، والمخرج المتوقع).\n5) نفّذ الاختبارات وتأكد إن كل مسار اتنفذ مرة على الأقل (coverage).' }
    ]);

    add('se-l7', [
        { q: '[4] Draw a state chart diagram for the dynamic behavior of a course object during registration. Initially the course is in the announcement state (title, contents, duration, max students, start/end dates). When the registration start date arrives, registration opens. A student can register or cancel within the registration duration. If the number of registered students reaches the maximum, the course is temporarily closed until someone cancels. After the registration end date the course is closed; if fewer than 30 students registered the course is cancelled and notification emails are sent.',
          a: '**الحالات**: Announcement → Open → Full (Temporarily Closed) → Closed → Cancelled.\n**الانتقالات**:\n- Announcement --[registration start date]--> **Open**\n- Open --[student registers]--> Open (count+1)؛ ولو العدد = max → **Full**\n- Open --[student cancels]--> Open (count−1)\n- Full --[student cancels]--> **Open**\n- Open/Full --[registration end date AND count ≥ 30]--> **Closed**\n- Open/Full --[registration end date AND count < 30]--> **Cancelled** /send notification emails\n**نقطة الحسم**: الشرط اللي بيفرق بين Closed وCancelled هو **عدد المسجلين** وقت انتهاء التسجيل (30). وحالة Full مؤقتة، مش نهائية — بترجع Open لو حد ألغى.' }
    ]);

    add('se-l9', [
        { q: '[5] Given the code:\nint fun(int a, int b) { if (a > b) { while (a >= b) { a -= 1; b -= 1; } } else { b -= a; } return b; }\n(a) Draw the control flow graph.\n(b) Compute the cyclomatic complexity using three methods.\n(c) Write the basis set of independent paths.\n(d) Prepare the resultant test case for a = 1, b = 0.',
          a: '**(a) CFG**: 1 (start) → 2 (if a>b) → 3 (while a>=b) → 4 (a-=1; b-=1) → 3 → 5 (merge بعد الـ while) → 6 (else: b-=a) → 5 → 7 (return b). يعني 7 عُقد و8 أضلاع.\n**(b) Cyclomatic complexity بثلاث طرق**:\n1) V(G) = E − N + 2 = 8 − 7 + 2 = **3**.\n2) V(G) = عدد الـ predicate nodes + 1 = (if و while) + 1 = **3**.\n3) V(G) = عدد المناطق (regions) في الرسم = **3**.\n**(c) Basis paths** (3 مسارات مستقلة):\n- P1: 1 → 2 → 6 → 5 → 7 (الحالة else: a ≤ b)\n- P2: 1 → 2 → 3 → 5 → 7 (a > b لكن الـ while مش هتتنفذ)\n- P3: 1 → 2 → 3 → 4 → 3 → 5 → 7 (a > b والـ while اتنفذت مرة على الأقل)\n**(d) Test case a = 1, b = 0**: الشرط a > b صح → ندخل الـ while. جوه الـ while: a و b بيقلّوا بنفس المقدار (a=0,b=−1 ثم −1,−2 ثم −2,−3 ...)، والفرق بينهم ثابت = 1، فـ a >= b **دايمًا صح** → **حلقة لا نهائية (infinite loop)**.\nيعني حالة الاختبار دي كشفت **عيب (defect)** في الكود: لازم الـ while تبقى a > b مش a >= b، أو لازم b يتغير بمقدار مختلف. ده بالظبط اللي بيبينه الـ basis path testing: مسار P3 بيكشف الـ bug.' }
    ]);
})();
