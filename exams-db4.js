/* Database exam questions: midterm 2025 Dr Karam (model 1) + midterm 2024-2025 (ER model). Answers by us. */
(function () {
    var K = 'ميدتيرم ٢٠٢٥ - Model No.1 (د. كرم جودة)';
    var E = 'ميدتيرم ٢٠٢٤-٢٠٢٥ (١٦ نوفمبر - د. شيماء طلعت و د. منى عرفة)';
    function add(src, lid, arr) {
        arr.forEach(function (e) { e.src = src; e.mine = true; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    }

    add(K, 'db-ch1-l1', [
        { q: 'Relational database model is invented after the Hierarchical model and Network data models.\n(i) True   (ii) False',
          a: 'الإجابة: **(i) True**. الترتيب: hierarchical ثم network ثم relational (Codd 1970)، فالـ relational أحدثهم.' },
        { q: 'Data in the database management systems are described at ...... levels of data abstractions.\n(i) 3   (ii) 4   (iii) 2',
          a: 'الإجابة: **(i) 3**. المستويات التلاتة: physical (internal) و conceptual و external (view).' },
        { q: 'Database Systems consider a file as a collection of ......\n(i) string of characters   (ii) collection of data pages   (iii) data file',
          a: 'الإجابة: **(ii) collection of data pages**. الملف عند الـ DBMS بيتقسم لصفحات (pages/blocks)، وكل صفحة فيها عدد من السجلات، والـ buffer manager بيدير الصفحات دي في الذاكرة.' }
    ]);

    add(K, 'db-ch2-l2', [
        { q: 'The foreign key in the referencing relation must match the primary key in the referenced relation.\n(i) True   (ii) False',
          a: 'الإجابة: **(i) True**. لازم نفس النوع ونفس النطاق، وإلا الـ FK هيتلغى (خطأ 1215 في MySQL).' },
        { q: 'A relation R can play as referencing and referenced relation at the same time.\n(i) True   (ii) False',
          a: 'الإجابة: **(i) True**. ده الـ self-referencing: زي employees.manager_id اللي بيشاور على employees.emp_id في نفس الجدول.' }
    ]);

    add(K, 'db-ch1-l2', [
        { q: '...... is part of the hard disk.\n(i) Virtual Memory   (ii) Cache Memory   (iii) buffer',
          a: 'الإجابة: **(i) Virtual Memory**. الـ virtual memory بتستخدم مساحة على الهارد (swap file) كامتداد للذاكرة، أما الـ cache والـ buffer ففي الـ RAM.' }
    ]);

    add(K, 'db-ch3-l1', [
        { q: 'The SELECT statement is not the same as the SELECT operation of relational algebra.\n(i) True   (ii) False',
          a: 'الإجابة: **(i) True**. الـ SELECT في الـ algebra هي عملية **selection** (فلترة صفوف، زي WHERE)، أما جملة SELECT في SQL فبتعمل **projection** (اختيار أعمدة) مع إمكانية الفلترة. الاتنين اسمهم واحد بس الشغل مختلف.' }
    ]);

    add(E, 'db-ch1-l1', [
        { q: 'What is a database?\nA. Organized collection of information that cannot be accessed, updated, and managed   B. Collection of data or information without organizing   C. Organized collection of data or information that can be accessed, updated, and managed   D. Organized collection of data that cannot be updated',
          a: 'الإجابة: **C**. التعريف فيه تلات حاجات: منظمة + متاحة للوصول والتعديل + بتُدار.' },
        { q: 'Which of the following is a feature of the database?\nA. No-backup for the data stored   B. User interface provided   C. Lack of Authentication   D. Store data in multiple locations',
          a: 'الإجابة: **B. User interface provided**. الداتابيز بتوفر واجهة للوصول، وطبعًا فيها backup ومصادقة — الاختيارات التانية بتوصف عيوب مش مميزات.' },
        { q: 'Which of the following is a function of the DBMS?\nA. Storing data   B. Providing multi-users access control   C. Data Integrity   D. All of the mentioned',
          a: 'الإجابة: **D. All of the mentioned**. التخزين والتحكم في وصول المستخدمين والحفاظ على تكامل البيانات كلها وظايف الـ DBMS.' }
    ]);

    add(E, 'db-ch2-l1', [
        { q: 'An entity set that does not have sufficient attributes to form an identifier is a\nA. Strong entity set   B. Weak entity set   C. Simple entity set   D. Primary entity set',
          a: 'الإجابة: **B. Weak entity set**. الـ weak entity ملهاش مفتاح خاص بيها، وبتتعرف عن طريق الـ owner entity + partial key.' },
        { q: 'Which type of data can be stored in the database?\nA. Image oriented data   B. Text, files containing data   C. Data in the form of audio or video   D. All of the above',
          a: 'الإجابة: **D. All of the above**. الداتابيز الحديثة بتخزن نص وصور وصوت وفيديو (BLOB/CLOB أو ملفات خارجية بمؤشرات).' },
        { q: 'A conceptual Database design\nA. is a documentation technique   B. needs data volume and processing frequencies to determine the size of the database   C. involves modelling independent of the DBMS   D. is designing the relational model',
          a: 'الإجابة: **C**. التصميم الـ conceptual مستقل عن أي DBMS معين: بتوصف الكيانات والعلاقات والقيود بغض النظر عن التنفيذ. (B دي شغل الـ physical design.)' },
        { q: 'E-R model uses this symbol to represent weak entity set\nA. Dotted rectangle   B. Diamond   C. Doubly outlined rectangle   D. None of the mentioned',
          a: 'الإجابة: **C. Doubly outlined rectangle**. المستطيل المزدوج = weak entity، والمعين = relationship، والمستطيل العادي = entity.' },
        { q: 'In ......, the values of all attributes of the supertype are inherited\nA. Subtype entities   B. Generalization   C. Specialization   D. Completeness Constraints',
          a: 'الإجابة: **A. Subtype entities**. الـ subtype بيورث كل خصائص الـ supertype وبيزود عليها.' },
        { q: 'Database Designers must communicate with the end-users and understand their needs\nA. True   B. False',
          a: 'الإجابة: **A. True**. من غير فهم احتياجات المستخدم، التصميم بيطلع مظبوط على الورق ومش نافع في الواقع.' }
    ]);

    add(E, 'db-ch2-l2', [
        { q: 'The IT department builds all their computers from components. Every computer consists of a computer box, a graphic card, one or more hard drives, etc. The finished computer is placed in a room and gets a person responsible for it. Help the department by creating an ER or EER model modelling computers and components.',
          a: 'الكيانات: **COMPUTER** (رقم تسلسلي، ...)، **COMPONENT** (نوع القطعة، مواصفات)، **PERSON** (الموظف المسؤول)، **ROOM** (رقم الغرفة).\nالعلاقات:\n- `CONSISTS_OF`: COMPUTER (1) — COMPONENT (N). والـ COMPONENT **weak entity** لأنها ملهاش معنى لوحدها من غير الكمبيوتر (partial key: component_no، والـ owner هو COMPUTER) — ترسمها مستطيل مزدوج.\n- `RESPONSIBLE_FOR`: PERSON (1) — COMPUTER (N) أو 1:1 حسب السياسة.\n- `PLACED_IN`: COMPUTER (N) — ROOM (1).\nملاحظات للامتحان: لو القطعة ممكن تتركب في أي كمبيوتر وتتشال، خليها entity عادية بعلاقة many-to-many بدل weak entity. الـ EER بيضيف specialization لو فيه أنواع كمبيوترات (desktop/laptop).' }
    ]);

    add(K, 'db-ch1-l3', [
        { q: 'ورقة ميدتيرم ٢٠٢٥ (د. كرم) فيها ٣٠ سؤال اختيار من متعدد؛ الباقي بعد اللي فوق بيتكرر حرفيًا في ميدتيرم ٢٠٢٦ وميدتيرم ٢٠٢٥-٢٠٢٦ الموجودين على الموقع.',
          a: 'الأسئلة المكررة: data dictionary، قيد CHECK للـ domain، NULL مع المفتاح الأساسي، حذف الصفوف بـ DELETE، المفتاح الأساسي كمجموعة خصائص، المفاتيح اللي بتفرّق بين السجلات، تعريف الـ key (superkey minimal)، execution engine، ON DELETE CASCADE. كلها موجودة في صفحات الميدتيرمات التانية بنفس الإجابات.' }
    ]);
})();
