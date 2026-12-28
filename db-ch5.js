/* Database book — what comes after Chapter 4:
   Chapter 5: Dictionary (the book's glossary, pages 118-124)
   Chapter 6 / Appendix: Entity-Relationship (ER) Models (pages 125-156)
   Same shape as the other Database lessons: Arabic body, terms table with English exam wording, questions. */
(function () {
    var S = SITE.subjects.filter(function (s) { return s.id === 'database'; })[0];
    if (S) {
        S.chapters.push({
            id: 'ch5',
            name: 'Chapter 5: Dictionary (المصطلحات)',
            note: 'قاموس الكتاب نفسه: كل مصطلح بتعريفه الإنجليزي ومعناه بالعربي، مرتب بالمواضيع.',
            lessons: [{ id: 'db-ch5-l1', title: 'الدرس ١٧: قاموس المصطلحات', sub: 'Dictionary · كل تعريفات الكتاب في صفحة واحدة', ready: true }]
        });
    }
    if (LESSONS['db-ch4-l5']) LESSONS['db-ch4-l5'].next = 'db-ch5-l1';

    /* ================= Chapter 5: Dictionary ================= */
    LESSONS['db-ch5-l1'] = {
        subject: 'database', chapter: 'ch5', chapterName: 'Chapter 5: Dictionary (المصطلحات)',
        title: 'الدرس ١٧: قاموس المصطلحات',
        sub: 'Database · Chapter 5 · Dictionary (ص ١١٨–١٢٤ من الكتاب)',
        intro: 'الفصل الخامس في الكتاب مش فصل شرح، ده **Dictionary**: قاموس فيه تعريفات المصطلحات اللي اتكلمنا عنها من أول فصل لحد الرابع. في الامتحان الأسئلة بتيجي بصيغة **define** أو **what is meant by**، فالصفحة دي هي اللي تحفظ منها. التعريف الإنجليزي تحت زي ما الكتاب كتبه، والشرح العربي جنبه.',
        blocks: [
            { t: 'key', x: 'طريقة المذاكرة: اقرأ التعريف الإنجليزي مرة، وغطّيه وقوله بصوتك، وبعدين شوف المعنى العربي. التعريفات دي هي اللي بتتكتب في ورقة الامتحان.' },

            { t: 'h', x: '١. العتاد والذاكرة' },
            { t: 'ul', items: [
                '**Hardware**: الجزء المادي اللي بتلمسه من الكمبيوتر: المعالج، الهارد، كروت الشاشة.',
                '**Main Memory (RAM)**: الذاكرة السريعة المؤقتة اللي المعالج بيحط فيها البيانات والتعليمات اللي شغال عليها دلوقتي. بتضيع لما الجهاز يقفل.',
                '**TeraBytes (TBs)**: وحدة تخزين، التيرا = تريليون بايت تقريبًا = ١٠٠٠ جيجا.',
                '**System Failure**: لما النظام أو الشبكة توقف عن أداء وظيفتها، إما عطل هاردوير (CPU، motherboard، RAM) أو مشكلة سوفتوير (bug، كود غلط)، وبيظهر في صورة freeze أو restart أو قفل مفاجئ.'
            ] },

            { t: 'h', x: '٢. جوه الـ DBMS' },
            { t: 'ul', items: [
                '**Data Page (Block)**: أصغر وحدة تخزين وقراءة في الـ RDBMS، بحجم ثابت. الصفحة بتشيل صفوف أو indexes، وقراءتها مرة واحدة أسرع بكتير من قراءة كل صف لوحده.',
                '**File organization**: طريقة ترتيب وتخزين الـ records على الـ secondary storage عشان الوصول والإدخال والحذف والتعديل يبقوا كفؤ.',
                '**Query Plan**: شجرة بتتبني من الصيغة النصية للاستعلام، وهي اللي بيشتغل عليها الـ optimizer.',
                '**SQL pre-compiler**: برنامج بيعالج جمل الـ SQL اللي مكتوبة جوه لغة تانية (host language) قبل الـ compiler بتاعها، ويحولها لنداءات على database API.',
                '**Durability**: لو الـ transaction خلصت، الـ DBMS لازم يضمن إن نتايجها اتسجلت ومش هتضيع.',
                '**Transaction**: سلسلة عمليات على الداتابيز بتتنفذ كوحدة منطقية واحدة، وبتحتوي صفر أو أكتر من العمليات اللي بتغير الداتا.',
                '**Atomicity**: كل حاجة أو ولا حاجة (all-or-nothing). يا كل خطوات الـ transaction تنجح، يا الداتابيز تفضل زي ما هي. بتتحقق بالـ **commit** لو نجحت، و**rollback** لو فشلت.',
                '**Concurrency**: أكتر من transaction شغالين في نفس الوقت من غير ما يبوظوا شغل بعض، والمبرمج بيكتب كأنه الوحيد اللي شغال.'
            ] },

            { t: 'h', x: '٣. نماذج البيانات (Data Models)' },
            { t: 'ul', items: [
                '**Object-Oriented Data Model**: بيمثل الكيانات الحقيقية كـ objects، والـ object بيجمع الداتا (attributes) والسلوك (methods) في وحدة واحدة.',
                '**Hierarchical Data Model**: شجرة، عقدة **root** واحدة فوق وبتتفرع لـ parent و child nodes.',
                '**Network Data Model**: graph، الـ records عُقد والعلاقات حواف، فبيسهل علاقات many-to-many اللي الموديل الهرمي مش بيعرفها.',
                '**Deductive Data Model**: بيمزج المنطق الرسمي بنمذجة الداتا: حقائق صريحة (extensional) وقواعد (intensional) بيستنتج منها معلومات مش مخزنة.',
                '**Object-Relational Data Model**: بياخد من الـ relational ومن الـ object-oriented، عشان يقرّب الداتابيز التقليدية من الـ OOP.',
                '**XML Data Model**: بيمثل مستند XML كشجرة هرمية.',
                '**RDF**: موديل بيمثل المعلومة كـ triples (subject-predicate-object) مكوّنة graph موجّه، وبيستخدم IRIs و literals.',
                '**Semantic Web**: رؤية للويب كـ web of data، المعلومة ليها معنى صريح والماكينة تفهمها، وبتتحقق بـ RDF و XML و ontologies.'
            ] },

            { t: 'h', x: '٤. مصطلحات عامة بتتسأل كتير' },
            { t: 'ul', items: [
                '**Boolean expression**: تعبير منطقي ناتجه True أو False.',
                '**Script**: مجموعة تعليمات مكتوبة بلغة scripting (JavaScript، Python، VBScript) بتقول للجهاز يعمل مهام معينة.',
                '**Predicate**: في الجملة، الجزء اللي فيه الفعل واللي بيقول المعلومة عن الـ subject. مثال: "The cat chased the mouse" الـ subject "The cat" والـ predicate "chased the mouse". في الـ SQL، الـ WHERE بتحتوي boolean predicate على كل tuple.',
                '**SQL**: لغة استعلام منطقية/declarative، بتقول عايز إيه مش إزاي تجيبه، وليها bag semantics، وcase insensitive (ما عدا النصوص)، وكل statement بتنتهي بـ semicolon، والنصوص بين single quotes.',
                '**SELECT**: في SQL هو الـ projection في الـ relational algebra، وبيعمل extended projection (إعادة تسمية، expressions، constants، و DISTINCT مرة واحدة في الاستعلام).',
                '**WHERE**: مكافئ للـ selection في الـ relational algebra، boolean expression بتتفحص على كل tuple جاي من الـ FROM.'
            ] },

            { t: 'note', tone: 'warn', title: 'اللي بيتلخبط', x: '**SELECT** مش selection. الـ **selection** (الفلترة) بيعملها الـ **WHERE**، والـ **SELECT** بيعمل **projection** (اختيار الأعمدة). الكتاب بيقولها صريح، والسؤال ده بييجي كتير.' }
        ],
        terms: [
            { t: 'Hardware', d: 'The physical, tangible elements of a computer system such as the CPU, hard drives and graphics cards.', ar: 'العتاد: الأجزاء المادية اللي بتتلمس في الجهاز.' },
            { t: 'Main Memory (RAM)', d: 'The fast, temporary storage the CPU uses to hold the data and program instructions it is actively working on.', ar: 'الذاكرة الرئيسية: تخزين سريع ومؤقت للبيانات والتعليمات الشغالة.' },
            { t: 'Data Page (Block)', d: 'In an RDBMS, the fundamental fixed-size unit of data storage and I/O, the smallest chunk read from or written to disk at once.', ar: 'الصفحة: أصغر وحدة تخزين وقراءة من الديسك، بحجم ثابت.' },
            { t: 'File organization', d: 'The method of structuring and storing records on secondary storage to facilitate efficient access, insertion, deletion and updating.', ar: 'تنظيم الملفات: طريقة ترتيب الـ records على التخزين الثانوي.' },
            { t: 'Query Plan', d: 'A tree structure built from the textual form of the query.', ar: 'خطة الاستعلام: شجرة بتتبني من نص الاستعلام.' },
            { t: 'SQL pre-compiler', d: 'A special pre-compiler that processes embedded SQL statements before the host language compiler and translates them into calls to a database API.', ar: 'معالج مسبق بيترجم الـ SQL المدمجة قبل compiler اللغة المضيفة.' },
            { t: 'Transaction', d: 'A series of database operations executed as a logical unit, involving zero, one or more operations that change the data.', ar: 'الـ transaction: عمليات على الداتابيز كوحدة منطقية واحدة.' },
            { t: 'Atomicity', d: 'The all-or-nothing approach to transactions: either all steps succeed, or the transaction leaves the database unchanged, using commit or rollback.', ar: 'الذرّية: يا كل الخطوات تنجح يا الداتابيز تفضل زي ما هي.' },
            { t: 'Concurrency', d: 'Multiple transactions executing at the same time should not have bad effects on each other.', ar: 'التزامن: أكتر من transaction في نفس الوقت من غير ضرر.' },
            { t: 'Durability', d: 'When a data transaction completes, the DBMS must guarantee its results are recorded and not lost.', ar: 'الدوام: نتيجة الـ transaction بعد ما تخلص متضيعش.' },
            { t: 'Object-Oriented Data Model', d: 'Represents real-world entities as objects that combine both data (attributes) and behavior (methods) into a single unit.', ar: 'موديل بيمثل الكيانات كـ objects فيها داتا وسلوك.' },
            { t: 'Hierarchical Data Model', d: 'Organizes data in a tree-like structure with a single root node at the top branching into parent and child nodes.', ar: 'موديل هرمي: شجرة بعقدة root واحدة.' },
            { t: 'Network Data Model', d: 'Organizes data using a graph structure where records are nodes connected by relationships as edges, allowing complex many-to-many relationships.', ar: 'موديل شبكي: graph بيسمح بعلاقات many-to-many.' },
            { t: 'Deductive Data Model', d: 'Integrates formal logic with data modeling, combining explicit facts (extensional database) with rules (intensional database) to infer new information.', ar: 'موديل استنباطي: حقائق وقواعد بيستنتج منها معلومة جديدة.' },
            { t: 'Object-Relational Data Model', d: 'Combines features from both the relational and the object-oriented data model.', ar: 'موديل بيجمع الـ relational والـ object-oriented.' },
            { t: 'XML Data Model', d: 'Represents an XML document as a hierarchical, tree-like structure.', ar: 'موديل بيمثل مستند XML كشجرة.' },
            { t: 'RDF', d: 'Resource Description Framework: a data model that represents information as subject-predicate-object triples forming a directed graph.', ar: 'موديل بيمثل المعلومة triples في graph موجّه.' },
            { t: 'Semantic Web', d: 'A vision for extending the web into a web of data where information has explicit meaning and can be processed by machines, using RDF, XML and ontologies.', ar: 'ويب البيانات: معلومة ليها معنى والماكينة تفهمها.' },
            { t: 'Boolean expression', d: 'A logical statement or equation that evaluates to one of two outcomes: True or False.', ar: 'تعبير منطقي ناتجه True أو False.' },
            { t: 'Script', d: 'Sets of instructions written in a scripting language that tell a computer or application how to perform specific tasks.', ar: 'سكريبت: تعليمات بلغة scripting لتنفيذ مهام.' },
            { t: 'Predicate', d: 'The part of a sentence that contains the verb and provides information about the subject; in SQL, a Boolean expression checked on each tuple.', ar: 'الجزء اللي فيه الفعل والمعلومة عن الـ subject.' },
            { t: 'SQL', d: 'A logical/declarative query language: express what you want, not how to get it.', ar: 'لغة استعلام declarative بتقول عايز إيه مش إزاي.' },
            { t: 'SELECT statement', d: 'The SELECT part of SQL is projection in relational algebra, building a single output tuple for each tuple that passes the WHERE conditions.', ar: 'الـ SELECT = projection، بيبني tuple ناتج لكل tuple عدّى الـ WHERE.' },
            { t: 'WHERE statement', d: 'Equivalent to the selection in relational algebra; it contains a Boolean expression over individual tuples.', ar: 'الـ WHERE = selection، فلترة الصفوف بتعبير منطقي.' },
            { t: 'System Failure', d: 'When a computer or network system stops performing its intended functions, from hardware issues or software problems.', ar: 'توقف النظام عن أداء وظيفته بسبب هاردوير أو سوفتوير.' },
            { t: 'TeraBytes (TBs)', d: 'A unit of digital data storage equivalent to approximately one trillion bytes, or 1,000 gigabytes.', ar: 'وحدة تخزين = ١٠٠٠ جيجا تقريبًا.' }
        ],
        questions: [
            { q: 'إيه الفرق بين **Hardware** و **Main Memory**؟', a: 'الـ Hardware هو أي جزء مادي في الجهاز (CPU، هارد، كروت). الـ Main Memory (RAM) جزء مادي برضه لكن وظيفته محددة: تخزين سريع ومؤقت للبيانات والتعليمات اللي الـ CPU شغال عليها دلوقتي، وبيمسح لما الجهاز يقفل.' },
            { q: 'يعني إيه **Data Page** وليه مهمة؟', a: 'أصغر وحدة تخزين وقراءة في الـ RDBMS، بحجم ثابت. الصفحة بتشيل مجموعة صفوف أو index، والقراءة بتحصل صفحة كاملة مرة واحدة، فده بيقلل عمليات الـ I/O ويبقى أسرع من إنك تقرا صف صف.' },
            { q: 'عرّف **Atomicity** وإزاي الـ DBMS بيحققها؟', a: 'إن الـ transaction يا كلها تنجح يا الداتابيز تفضل زي ما هي (all-or-nothing). بيتحقق بأن نظام إدارة الـ transactions بيتابع كل التغييرات: لو نجحت يعملها **commit** وتبقى دائمة، ولو فشلت أو اتلغت يعمل **rollback** ويرجع كل حاجة.' },
            { q: 'إيه الفرق بين **Atomicity** و **Durability**؟', a: 'الـ Atomicity عن إن العملية تتنفذ كلها أو متتنفذش خالص. الـ Durability عن إنها بعد ما تخلص وتتعمل commit، النتيجة تتسجل ومتضيعش حتى لو حصل عطل بعد كده.' },
            { q: 'قارن بين **Hierarchical** و **Network** data model.', a: 'الهرمي شجرة: root واحدة، وكل عقدة ليها parent واحد، فمش بيعبّر عن many-to-many. الشبكي graph: العُقد records والحواف علاقات، فبيسمح بعلاقات معقدة many-to-many، وده اللي بيميزه.' },
            { q: 'إيه اللي بيميز **Object-Relational** data model؟', a: 'إنه بيجمع مزايا الـ relational (جداول و SQL وقوة الاستعلام) مع مزايا الـ object-oriented (objects وطرق وميراث)، عشان يقرّب الداتابيز التقليدية من أسلوب البرمجة اللي التطبيقات بتستخدمه.' },
            { q: '**SELECT** في SQL بيعمل إيه بالظبط في مصطلحات الـ relational algebra؟', a: 'بيعمل **projection**، مش selection. الـ selection (الفلترة) بيعملها الـ WHERE. والـ SELECT في SQL أوسع من الـ projection العادي لأنه extended projection: بيسمح بإعادة تسمية الأعمدة، واستخدام expressions، وإرجاع ثوابت، و DISTINCT مرة واحدة في الاستعلام.' },
            { q: 'ليه الـ **WHERE** بيتقال عليه selection؟', a: 'لأنه بيحتوي boolean expression بيتفحص على كل tuple جاي من الـ FROM، والـ tuples اللي التعبير عليها True بس هي اللي بتعدّي للـ SELECT.' },
            { q: 'عرّف **Query Plan** و **File organization**.', a: 'الـ Query Plan شجرة بتتبني من الصيغة النصية للاستعلام، والـ DBMS بيختار خطة من بين بدائل. الـ File organization هي طريقة ترتيب وتخزين الـ records على التخزين الثانوي عشان الوصول والإدخال والحذف والتعديل يبقوا كفؤ.' },
            { q: 'إيه علاقة **RDF** بالـ **Semantic Web**؟', a: 'الـ RDF موديل بيمثل المعلومة triples (subject-predicate-object) على شكل graph موجّه. وهو واحد من التقنيات الأساسية اللي الـ Semantic Web قايم عليها، مع XML والـ ontologies، عشان الداتا يبقى ليها معنى تفهمه الماكينة مش بس الإنسان.' }
        ]
    };
})();
