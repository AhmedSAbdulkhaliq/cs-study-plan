/* SE exam questions: summer 2025 final (CS391) and summer 2026 final (CS391), Dr. Fatma ElSayed. Answers are ours. */
(function () {
    var S1 = 'صيفي ٢٠٢٥ (أغسطس - CS391، د. فاطمة السيد)';
    var S2 = 'صيفي ٢٠٢٦ (سبتمبر - CS391، د. فاطمة السيد)';
    function add(src, lid, arr) {
        arr.forEach(function (e) { e.src = src; e.mine = true; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    }

    add(S1, 'se-l2', [
        { q: '[1] Which of the following best describes the Waterfall Model?\nA. Activities are carried out in parallel   B. Activities are carried out sequentially   C. Activities are repeated in spiral cycles   D. No documentation is required',
          a: 'الإجابة: **B. Activities are carried out sequentially**. كل مرحلة بتخلص وبتتوثّق قبل اللي بعدها، وده اللي بيخليه صعب في التغييرات المتأخرة.' },
        { q: '[7] One advantage of the Incremental Model is:\nA. Users receive working software earlier   B. Requirements must never change   C. No need for user feedback   D. It eliminates risks completely',
          a: 'الإجابة: **A. Users receive working software earlier**. التسليم على دفعات بيخلي المستخدم يشوف ويجرّب من بدري. (مفيش نموذج بيشيل المخاطر تمامًا، فـ D غلط.)' }
    ]);

    add(S1, 'se-l1', [
        { q: '[2] A stakeholder in software engineering is:\nA. Only the project manager   B. Any person who affects or is affected by the system   C. Only the client   D. Only the end-user',
          a: 'الإجابة: **B. Any person who affects or is affected by the system**. الـ stakeholder أوسع من العميل والمستخدم: مدير، فريق تشغيل، جهة رقابية، أي حد بيتأثر بالنظام.' },
        { q: '[3] The main advantage of prototyping is:\nA. Reduces communication with users   B. Eliminates maintenance   C. Helps in clarifying requirements   D. Avoids documentation',
          a: 'الإجابة: **C. Helps in clarifying requirements**. الـ prototype أداة تواصل: المستخدم بيشوف النظام فيفهم ويصحح متطلباته بدري.' }
    ]);

    add(S1, 'se-l4', [
        { q: '[4] Which of the following is considered a non-functional requirement?\nA. Borrowing a book   B. Completing a transaction in less than 2 seconds   C. Paying late fees   D. Registering a new user',
          a: 'الإجابة: **B. Completing a transaction in less than 2 seconds**. قيد أداء (performance) = non-functional. الباقي وظائف النظام = functional.' },
        { q: '[8] Which of the following is a functional requirement?\nA. The system must be user-friendly   B. The user can reset their password   C. The system must be secure   D. None of them',
          a: 'الإجابة: **B. The user can reset their password**. وظيفة محددة يعملها النظام. أما user-friendly و secure فقيود جودة (non-functional).' },
        { q: '[5] The primary role of a feasibility study in software engineering is to:\nA. Test the system   B. Check if the project is technically and economically viable   C. Avoid future changes   D. Write detailed use cases',
          a: 'الإجابة: **B**. دراسة الجدوى بترد على سؤال: المشروع ممكن تقنيًا ومجدي اقتصاديًا (وكمان قانونيًا وتشغيليًا) قبل ما نصرف عليه.' },
        { q: '[2A] Classify each requirement into one of the four professional software attributes (Maintainability, Dependability, Efficiency, Acceptability):\n1. The software should run on Windows, macOS and Linux.\n2. The software must not crash when handling large datasets.\n3. Future changes in the tax rules should be implemented with minimal cost and time.\n4. The application must respond to user actions within 2 seconds.\n5. The interface should be simple and easy to use for non-technical users.',
          a: '1. **Acceptability** (قابلية النقل portability بتدخل تحت acceptability — النظام مقبول عند مستخدمين على أنظمة مختلفة).\n2. **Dependability** (الاعتمادية/الثبات: ميقعش مع بيانات كبيرة).\n3. **Maintainability** (التعديل المستقبلي بأقل تكلفة ووقت).\n4. **Efficiency** (الأداء/سرعة الاستجابة).\n5. **Acceptability** (سهولة الاستخدام لمستخدم غير تقني).\nملاحظة: الورقة بتقول "may repeat" يعني ممكن صفتين يتكرروا — وده طبيعي لأن 1 و5 الاتنين acceptability.' },
        { q: '[Q3-B] State the different techniques used for requirements discovery (elicitation).',
          a: 'الطرق الأساسية:\n1) **Interviews** — مقابلات مع الـ stakeholders (مفتوحة أو منظمة).\n2) **Questionnaires/Surveys** — لعدد كبير من الناس.\n3) **Observation / Ethnography** — تشاهد الناس بتشتغل فعليًا إزاي.\n4) **Document analysis** — تقرا النماذج والتقارير والإجراءات الموجودة.\n5) **Focus groups** — مجموعة مستخدمين تناقش احتياجاتها مع بعض.\n6) **Prototyping** — تبني نسخة صغيرة وتشوف رد الفعل.\n7) **Scenarios/Use cases** — تمثيل مواقف استخدام حقيقية.' }
    ]);

    add(S1, 'se-l5', [
        { q: '[6] Which UML diagram is typically used to represent sequential activities or workflows?\nA. Class Diagram   B. Activity Diagram   C. Use Case Diagram   D. State Diagram',
          a: 'الإجابة: **B. Activity Diagram**. بيمثل تدفق الأنشطة والقرارات والتزامن (fork/join).' },
        { q: '[9] In a Use Case Diagram, the symbol representing an actor is:\nA. Rectangle   B. Diamond   C. Stick figure   D. Oval',
          a: 'الإجابة: **C. Stick figure**. الـ use case نفسها = oval، والنظام = rectangle، والعلاقات = خطوط/أسهم.' },
        { q: '[Q2-B] Differentiate between plan-driven and agile processes with one example of each.',
          a: '**Plan-driven**: التخطيط والتوثيق قبل التنفيذ، المراحل محددة من الأول، والتغيير بيتم بشكل منظم (مكلف). مثال: **Waterfall** أو المشاريع الكبيرة الحرجة (أنظمة طبية/طيران).\n**Agile**: لفّات قصيرة، تسليم متكرر، تعاون وثيق مع العميل، والتغيير مرحّب بيه. مثال: **Scrum** (sprints) أو XP.\nالقاعدة العملية: لو المتطلبات مستقرة والنظام حرج → plan-driven؛ لو المتطلبات بتتغير والعميل متاح → agile.' }
    ]);

    add(S1, 'se-l6', [
        { q: '[Q2-C] In the class diagram (University connected to Department 1..* and to Room 1..*, with Office and Classroom under Room), write all relationships and specify the classes involved.',
          a: '1) **University — Department**: علاقة **1 إلى 1..\*** (جامعة واحدة ليها قسم أو أكثر). رسميًا association (أو composition لو القسم بيموت بموت الجامعة).\n2) **University — Room**: علاقة **1 إلى 1..\*** (جامعة فيها غرفة أو أكثر).\n3) **Room — Office** و **Room — Classroom**: **generalization (وراثة)** — Office وClassroom نوعين من Room، والسهم المثلث بيشاور من الابن للأب.\nالخلاصة: علاقتين one-to-many + وراثتين.' }
    ]);

    add(S1, 'se-l7', [
        { q: '[Q4] Draw a state chart for a course object during registration: announcement state → registration opens at start date → students register/cancel → temporarily closed when max is reached → closed after end date → cancelled with notification emails if fewer than 50 students registered.',
          a: '**الحالات**: Announcement → Open → Full → Closed / Cancelled.\n**الانتقالات**:\n- Announcement --[registration start date]--> **Open**\n- Open --[register]--> Open (count+1) | Open --[cancel]--> Open (count−1)\n- Open --[count = max]--> **Full** | Full --[cancel]--> **Open**\n- Open/Full --[registration end date AND count ≥ 50]--> **Closed**\n- Open/Full --[registration end date AND count < 50]--> **Cancelled** /send notification emails\nخد بالك: رقم الحسم في الورقة دي **50** (في نهائي يناير ٢٠٢٥ كان 30) — اقرا الورقة اللي قدامك وامشي على رقمها.' }
    ]);

    add(S2, 'se-l1', [
        { q: '[1] Why might an organization choose customized software over generic software?\n(A) It is cheaper to purchase   (B) It requires no maintenance   (C) It fits its exact business processes and needs   (D) It has more features regardless of relevance',
          a: 'الإجابة: **C**. البرمجيات المخصصة بتتعمل على مقاس العملية بالظبط، وده سبب اختيارها رغم إنها أغلى وأطول وقتًا.' },
        { q: '[2] Which type of software describes an online banking system for real-time money transfers?\n(A) Stand-alone application   (B) Embedded control system   (C) Interactive transaction-based application   (D) Batch processing system',
          a: 'الإجابة: **C. Interactive transaction-based application**. بتتعامل مع طلبات المستخدم لحظيًا وبتحدّث قاعدة بيانات مركزية.' },
        { q: '[3] Which of the following is NOT a phase of the Software Development Life Cycle?\n(A) Requirements Analysis   (B) Testing   (C) Implementation   (D) Generalization',
          a: 'الإجابة: **D. Generalization**. الـ Generalization علاقة في UML (وراثة)، مش مرحلة في دورة حياة البرمجيات.' },
        { q: '[13] Which of the following metrics is commonly used to specify the performance of a system?\n(A) Number of use cases   (B) Response time   (C) Number of users   (D) Lines of code',
          a: 'الإجابة: **B. Response time**. الأداء بيتقاس بزمن الاستجابة/الإنتاجية، مش بحجم الكود أو عدد الـ use cases.' }
    ]);

    add(S2, 'se-l2', [
        { q: '[4] Which approach involves building a system from existing configurable components?\n(A) Agile development   (B) Waterfall model   (C) Reuse-oriented software engineering   (D) Incremental development',
          a: 'الإجابة: **C. Reuse-oriented software engineering**. بنجمّع من مكونات موجودة (COTS/مكتبات/أنظمة قديمة) بدل البناء من الصفر.' },
        { q: '[5] Which approach focuses on designing software so it can be modified easily?\n(A) Change tolerance   (B) Change avoidance   (C) Waterfall approach   (D) Reuse-oriented approach',
          a: 'الإجابة: **A. Change tolerance**. تصميم بيتحمّل التغيير (change tolerance) عكس change avoidance اللي بيحاول يمنع التغيير من أصله.' },
        { q: '[6] In incremental development, a common problem is:\n(A) Slow delivery of increments   (B) Low user involvement   (C) Excessive documentation   (D) Limited visibility of the overall system',
          a: 'الإجابة: **D. Limited visibility of the overall system**. لأن كل increment بيتبني لوحده، فالمعمارية الكلية ممكن تضيع من غير تخطيط واضح.' },
        { q: '[15] True or False: The Waterfall Model is ideal for projects where frequent changes in requirements are expected.',
          a: '**False**. الـ waterfall مناسب للمتطلبات المستقرة، والتغيير فيه مكلف جدًا بعد ما مرحلة تخلص.' }
    ]);

    add(S2, 'se-l4', [
        { q: '[7] A requirement stating "The system shall calculate the sales tax for every transaction" is a:\n(A) Domain requirement   (B) Functional requirement   (C) Non-functional requirement   (D) Design requirement',
          a: 'الإجابة: **B. Functional requirement**. خدمة/حساب محدد بيعمله النظام.' },
        { q: '[8] Which is the main purpose of prototyping in software development?\n(A) To check requirements and design feasibility   (B) To finalize all system requirements   (C) To quickly build the complete system   (D) To avoid any changes in system design',
          a: 'الإجابة: **A. To check requirements and design feasibility**. الـ prototype للتحقق والتجربة، مش لبناء النظام النهائي.' },
        { q: '[9] "The system should be able to handle up to 10,000 concurrent users." This is a:\n(A) External requirement   (B) Organizational requirement   (C) Product requirement   (D) None of them',
          a: 'الإجابة: **C. Product requirement**. في تصنيف المتطلبات غير الوظيفية: **product** (أداء، اعتمادية، استخدام)، **organizational** (تسليم، معايير، تنفيذ)، **external** (قوانين، أخلاقيات). والأداء هنا product.\n(علامات القلم على الورقة كانت على "None of them" — إحنا اخترنا C.)' },
        { q: '[Q3-A] List and briefly describe the common methods used for gathering software requirements.',
          a: '1) **Interviews** — مقابلات منظمة أو مفتوحة مع الـ stakeholders.\n2) **Questionnaires** — لعدد كبير من المستخدمين.\n3) **Observation/Ethnography** — مشاهدة العمل الفعلي.\n4) **Document analysis** — قراءة النماذج والتقارير والإجراءات.\n5) **Focus groups** — مناقشة جماعية للمستخدمين.\n6) **Prototyping** — نسخة صغيرة للتحقق من الفهم.\n7) **Scenarios/Use cases** — تمثيل مواقف حقيقية.' },
        { q: '[Q4-B] Classify each statement as Functional or Non-functional:\n1. The system shall allow users to create a new account and update their personal information.\n2. The system shall generate a monthly sales report for the manager.\n3. The system shall be available 99.9% of the time.\n4. The system shall respond to user requests within two seconds.\n5. The system shall provide an easy-to-use interface for all users.',
          a: '1. **Functional**\n2. **Functional**\n3. **Non-functional** (availability/reliability)\n4. **Non-functional** (performance)\n5. **Non-functional** (usability)\n(علامات القلم على الورقة كتبت 5 = F، لكن سهولة الاستخدام قيد جودة → non-functional.)' }
    ]);

    add(S2, 'se-l5', [
        { q: '[14] Which of the following elements is used to model concurrent actions in an activity diagram?\n(A) Swimlanes   (B) Fork node   (C) Decision node   (D) Final node',
          a: 'الإجابة: **B. Fork node**. الـ fork بيقسّم التدفق لمسارات متوازية (والـ join بيجمعهم)، أما swimlanes فلتوزيع المسؤوليات.' },
        { q: '[Q4-A] Library system: members search the catalogue, borrow books, renew loans, reserve unavailable books, receive pickup notifications, pay late fees online; two types of users (Library Members and Librarians), both must log in, each with its own functions.\n1. Draw a use case diagram.\n2. Identify two non-functional requirements.',
          a: '**1) الـ Use case diagram**:\n- **Actors**: Library Member، Librarian.\n- **Use cases للعضو**: Login، Search Catalogue، Borrow Book، Renew Loan، Reserve Book، Receive Notification، Pay Late Fees.\n- **Use cases للأمين**: Login، Manage Books، Manage Members، Issue Loan.\n- **علاقات**: Reserve Book «extend» Borrow Book؛ Pay Late Fees «include» Login (التحقق من الحساب)؛ Receive Notification «extend» Reserve Book.\n**2) متطلبين غير وظيفيين**:\n- **Security**: تسجيل دخول إجباري وتشفير بيانات الدفع.\n- **Performance/Availability**: البحث في الكتالوج يرد في أقل من ثانيتين والنظام متاح طول اليوم.\n(أو Usability: واجهة بسيطة للعضو.)' }
    ]);

    add(S2, 'se-l6', [
        { q: '[Q2-B] List and briefly explain the four core relationship types used in UML class diagrams.',
          a: '1) **Association** — خط بسيط: علاقة منطقية بين كلاسين (Student — Course)، وبيتوضح عليها التعددية (1..*).\n2) **Aggregation** — معيّن **فاضي**: "has-a" والجزء ممكن يعيش لوحده (Department — Teacher).\n3) **Composition** — معيّن **مليان**: "part-of" قوي، الجزء بيموت بموت الكل (Order — OrderLine).\n4) **Generalization/Inheritance** — سهم مثلث مفتوح: الأب والابن (Shape ← Circle).\n(وفي **Dependency** كخامس، سهم متقطع، بس الأربعة اللي فوق هما الأساس.)' }
    ]);

    add(S2, 'se-l7', [
        { q: '[10] True or False: Guards in a state chart diagram specify conditions that must be true for a transition to occur.',
          a: '**True**. الشكل: event [guard] / action — والانتقال مش بيحصل غير لو الـ guard اتحقق.' },
        { q: '[11] What happens when a Flow Final Node is reached in one branch?',
          a: '**الإجابة: (C) Only the current branch ends**. الـ Flow Final بيموت الفرع اللي فيه بس، أما الـ Activity Final فبيوقف النشاط كله. (اختيار A غلط لهذا السبب بالظبط.)' },
        { q: '[12] In a sequence diagram, which message requires the sender to receive a reply before continuing?\n(A) Asynchronous message   (B) Return message   (C) Synchronous message   (D) Message to self',
          a: 'الإجابة: **C. Synchronous message**. المرسل بيستنى الرد (سهم مليان + return متقطع)، عكس الـ asynchronous اللي بيكمل على طول.' }
    ]);
})();
