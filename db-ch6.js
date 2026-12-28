/* Database book Appendix (pages 125-156): Entity-Relationship (ER) Models.
   Same shape as the other Database lessons: Arabic body, terms table with English exam wording, questions. */
(function () {
    var S = SITE.subjects.filter(function (s) { return s.id === 'database'; })[0];
    if (S) {
        S.chapters.push({
            id: 'ch6',
            name: 'Appendix: ER Models',
            note: 'ملحق الكتاب (ص ١٢٥–١٥٦): تصميم الداتابيز بالـ ER، الضوابط، والتحويل للـ relational model.',
            lessons: [
                { id: 'db-ch6-l1', title: 'الدرس ١٨: الـ ER Model — Entities و Relationships', sub: 'entity · attribute · key · cardinality', ready: true },
                { id: 'db-ch6-l2', title: 'الدرس ١٩: Referential Integrity و Ternary و Weak Entities', sub: 'الضوابط والكيانات الضعيفة والـ subclasses', ready: true },
                { id: 'db-ch6-l3', title: 'الدرس ٢٠: تحويل الـ ER للـ Relational Model', sub: 'mapping + مثال حجوزات الطيران محلول', ready: true }
            ]
        });
    }
    if (LESSONS['db-ch5-l1']) LESSONS['db-ch5-l1'].next = 'db-ch6-l1';

    LESSONS['db-ch6-l1'] = {
        subject: 'database', chapter: 'ch6', chapterName: 'Appendix: ER Models',
        title: 'الدرس ١٨: الـ ER Model — Entities و Relationships',
        sub: 'Database · Appendix · 6.1–6.3 (ص ١٢٥–١٣٢)',
        intro: 'الـ **ER Model** هو اللي بترسم بيه الداتابيز قبل ما تكتب أي SQL: بتحدد الكيانات (**entities**) والعلاقات (**relationships**) بينها. الكتاب بيقول جملة مهمة: الـ ER مش relational model، فالـ relationship مش شرط تكون relation. الـ ER بيديك الصورة الكبيرة للداتابيز كلها، والـ normalization بتحسّن كل relation لوحدها. الدرس ده الأساسيات اللي أي سؤال رسم أو تصميم بيبدأ منها.',
        blocks: [
            { t: 'key', x: 'الـ ER بترسم الداتابيز كلها من فوق: كيانات وعلاقات. الـ normalization بتظبط relation relation. الاتنين مكملين لبعض.' },

            { t: 'h', x: '١. يعني إيه ER Model' },
            { t: 'ul', items: [
                'الـ **ER data model** بيصمم الداتابيز كلها باستخدام **entities** و **relationships**.',
                'هو مش relational: فيه relationship مش relation. الفرق ده بيتسأل عنه.',
                'بيوضح الـ **high-level view** للداتابيز، وبيساعدك تجزّئ التصميم (**modularize**) عشان قرارات الـ normalization تبقى أسهل على مستوى الـ entity.',
                'الـ ER **object-oriented** مش relational، وممكن يتحول لأكتر من data model، وإحنا هنحوّله للـ relational.',
                'مفيش **notation** واحدة متفق عليها، فلازم تفهم الاتفاقية اللي بتستخدمها قبل ما تفترض حاجة.',
                'الـ ER مش الطريقة الوحيدة للنمذجة، لكنه الأشهر.'
            ] },

            { t: 'h', x: '٢. الـ Entity و الـ Attribute' },
            { t: 'ul', items: [
                'الـ **Entity** هو حجر البناء الأساسي: فئة من الحاجات اللي عايزين نخزن عنها معلومة (Students، Faculty، Classes).',
                'كل entity ليه **attributes**، والـ attribute لازم يكون **simple value**: مفيش sets ولا **multivalued attributes** في الموديل ده.',
                'كل entity لازم يكون ليه **key**، والـ key ممكن يكون attribute واحد أو أكتر، وهو اللي بيحدد معنى الـ entity. **entity من غير key ملهاش معنى حقيقي**.'
            ] },

            { t: 'h', x: '٣. الـ Notation' },
            { t: 'ul', items: [
                '**مستطيل (box)** للـ entity وجواه اسمه.',
                '**بيضاوي (ellipse)** للـ attribute وجواه اسمه.',
                '**خط تحت** كل attributes الـ key. لو فيه أكتر من key بيتعلموا بطريقة تانية في مكان تاني.',
                'لو عايز تكتب **functional dependencies** مرتبطة، بتتكتب برضه برة الرسم.',
                'أفضل ممارسة: أسماء الـ entities تبقى **جمع** (People، Students، Faculty، Companies)، وكل عنصر واحد جواها هو instance منها (person، student، faculty، company).'
            ] },

            { t: 'h', x: '٤. اختيار الـ Key' },
            { t: 'ul', items: [
                'اختار **real attributes** قد ما تقدر بدل ما تخترع IDs.',
                'فكّر في الـ entity كأنها **relation**: مفتاح الـ entity لازم يحدد كل باقي attributes بتاعتها، يعني الـ entity تكون في **BCNF**، ولو مش ممكن تبقى في **3NF** على الأقل.',
                'اتعود تفكر في كل الـ FDs اللي بتنطبق على الـ entity وتتأكد إنها في BCNF.'
            ] },

            { t: 'note', tone: 'warn', title: 'غلطة شائعة', x: 'ما تحطش في الـ entity attribute بيرجّع لكيان تاني. مثال الكتاب: `advisor` مش attribute كويس للـ Students لأنه بيرجع لـ Faculty. الـ Students تحط فيها attributes بتاعة الطالب بس، والعلاقة مع الـ Faculty تتعمل relationship.' },

            { t: 'h', x: '٥. الـ Relationships' },
            { t: 'ul', items: [
                'الكيانات بتترابط بـ **relationships**. فكر في العلاقة كجملة: **Entity is-linked-through-relationship-to Entity**.',
                'أمثلة: Faculty work-in Departments، Students take Classes. الفعل هو العلاقة.',
                'لكل entity داخلة في العلاقة فيه **participation constraint**.',
                'الضوابط بتتكتب بطريقتين متكافئتين: **أرقام** (min و max لكل entity) أو **أسهم**: سهم عادي = مشاركة واحدة، سهم مدوّر = مشاركة مطلوبة (إجبارية)، من غير سهم = many.',
                'معظم العلاقات **binary** (بين كيانين)، والـ **ternary** أو أعلى نادر.',
                'العلاقات **مالهاش key** في الموديل ده (اتفاقيات تانية بتسمح، بس الموديل المقيد أسهل وأكثر modularity).'
            ] },

            { t: 'h', x: '٦. أنواع العلاقات' },
            { t: 'table', head: ['النوع', 'إزاي بتترسم', 'مثال الكتاب'], rows: [
                ['**One-to-Many**', 'سهم من A لـ B معناه كل A ليها B واحدة بالظبط، ومن غير سهم في الاتجاه التاني معناها كل B ليها كتير A', 'كل faculty في department واحدة، وكل department فيها كتير faculty'],
                ['**One-to-One**', 'سهم على الطرفين', 'كل department ليها chair واحد، وكل chair بيترأس department واحدة'],
                ['**Many-to-Many**', 'مفيش سهم في أي اتجاه', 'الطالب في كتير classes، والـ class فيها كتير students. ده الأكثر شيوعًا'],
                ['**Recursive**', 'العلاقة بتربط الـ entity بنفسها، والأدوار (**roles**) على الروابط بتحدد الـ cardinality', 'كل faculty ليه mentor واحد، وكل faculty ممكن يكون mentor لكثير']
            ] },

            { t: 'h', x: '٧. attributes على العلاقة' },
            { t: 'p', x: 'العلاقة ممكن يكون ليها **attributes**، بس بشرط تكون عن العلاقة نفسها مش عن الكيانات. مثال الكتاب: الـ **grade** هي درجة الطالب في class معينة، يعني ملك للعلاقة بين الطالب والـ class، مش للطالب لوحده ولا للـ class لوحدها.' },
            { t: 'p', x: 'لو حطيت الـ grade كـ attribute للطالب، مش هتعرف تجاوب: هو جاب كام في أنهي مادة؟ ولو حطيتها للـ class، مش هتعرف مين جاب كام.' }
        ],
        terms: [
            { t: 'ER Model', d: 'A model that designs a whole database using entities and relationships; it is object-oriented, not relational, and gives a high-level view of the whole database.', ar: 'موديل تصميم بالكيانات والعلاقات، مش relational.' },
            { t: 'Entity', d: 'A class of objects we would like to store information about; it has multiple attributes and must have a key.', ar: 'الكيان: فئة بنخزن عنها معلومة، وليها attributes و key.' },
            { t: 'Attribute', d: 'A simple value property of an entity; sets and multivalued attributes are not allowed in this model.', ar: 'صفة بسيطة للكيان، مفيش قيم متعددة.' },
            { t: 'Key of an entity', d: 'One or more attributes that define what the entity means; an entity without a key has no real meaning.', ar: 'المفتاح اللي بيحدد معنى الكيان.' },
            { t: 'Notation', d: 'Boxes for entities, ellipses for attributes, underline for key attributes; there is no single accepted notation for ER models.', ar: 'الرموز: مستطيل للكيان، بيضاوي للـ attribute، وخط تحت الـ key.' },
            { t: 'Relationship', d: 'A link between entities, read as a sentence: entity is-linked-through-relationship-to entity; relationships do not have a key in this model.', ar: 'علاقة بين كيانين، والفعل هو العلاقة.' },
            { t: 'Participation constraint', d: 'For each entity in a relationship, a minimum and a maximum participation, written as numbers or as arrows.', ar: 'ضابط المشاركة: أقل وأكتر عدد مشاركات لكل كيان.' },
            { t: 'One-to-Many relationship', d: 'Each entity A matches exactly one entity B, while each B can have many entities of type A.', ar: 'كل A ليها B واحدة، وكل B ليها كتير A.' },
            { t: 'One-to-One relationship', d: 'A relationship with a one (arrow) on both sides.', ar: 'علاقة واحد لواحد، سهم على الطرفين.' },
            { t: 'Many-to-Many relationship', d: 'The most common relationship: a given student can be in many classes and a class can have many students.', ar: 'كتير لكتير، وهو الأكثر شيوعًا.' },
            { t: 'Recursive relationship', d: 'A relationship that connects an entity to itself, where roles on the combining links determine the cardinality.', ar: 'علاقة الكيان بنفسه، والأدوار بتحدد الـ cardinality.' },
            { t: 'Relationship attributes', d: 'Attributes that are about the relationship between the entities, not about the entities themselves, such as the grade of a student for a specific class.', ar: 'صفات عن العلاقة نفسها، زي الدرجة.' },
            { t: 'Binary relationship', d: 'A relationship between two entities; most relationships are binary, and ternary or higher are rare.', ar: 'علاقة بين كيانين، وهي الغالبة.' }
        ],
        questions: [
            { q: 'إيه الفرق بين الـ **ER model** والـ **relational model**؟', a: 'الـ ER بيصمم الداتابيز كلها على مستوى عالي بالكيانات والعلاقات، وهو **object-oriented** مش relational، وفيه **relationship** مش شرط تكون **relation**. الـ relational بيحوّل التصميم ده لجداول بمفاتيح وعلاقات، والـ normalization بتظبط كل relation لوحدها.' },
            { q: 'ليه الـ **entity** لازم يكون ليها **key**؟', a: 'لأن الـ key هو اللي بيحدد معنى الـ entity. الكتاب بيقول صريح: entity من غير key ملهاش معنى حقيقي، لأنك مش هتعرف تميز نسخة عن نسخة ولا تعرف الـ attributes بتاعة مين.' },
            { q: 'الـ **notation** في الـ ER: إيه رمز كل حاجة؟', a: 'المستطيل للـ entity وجواه اسمه، البيضاوي للـ attribute، والخط تحت الـ attributes اللي مكوّنة الـ key. ولو فيه أكتر من key بيتعلموا بطريقة تانية في مكان تاني، والـ FDs بتتكتب برة الرسم.' },
            { q: 'إزاي بتختار **key** لـ entity؟', a: 'تفضل **real attributes** على الـ IDs المخترعة، وتفكر في الـ entity كأنها relation: الـ key لازم يحدد كل الـ attributes التانية، يعني الـ entity تكون في BCNF، ولو مش ممكن تبقى 3NF على الأقل.' },
            { q: 'إزاي بتترسم علاقة **one-to-many** بالأسهم؟', a: 'سهم من A لـ B معناه: لكل A فيه B واحدة بالظبط. وغياب السهم من B لـ A معناه: لكل B ممكن يكون فيه كتير من نوع A. مثال: كل faculty في department واحدة، وكل department فيها كتير faculty.' },
            { q: 'إيه الفرق بين السهم العادي والسهم المدوّر؟', a: 'السهم العادي معناه **at most one** (٠ أو ١). السهم المدوّر معناه **exactly one ومطلوب**: لازم يكون موجود، يعني 1 من غير صفر. التفصيل ده اسمه **referential integrity** وبيتحكم في إيه اللي ممكن يتخزن.' },
            { q: 'امتى تحط **attribute** على العلاقة؟', a: 'لما الصفة تكون ملك للعلاقة نفسها مش للكيان. مثال: الـ **grade** هي درجة الطالب في class معينة، فلو حطيتها على الطالب مش هتعرف في أنهي مادة، ولو على الـ class مش هتعرف مين جاب كام.' },
            { q: 'ليه **many-to-many** هي الأكثر شيوعًا في الواقع؟', a: 'لأن معظم العلاقات الحقيقية متبادلة: الطالب في كتير materials، والمادة فيها كتير طلبة. الكتاب بيقول إن الـ many-to-many هي الأكثر شيوعًا، وده اللي بيخلي التحويل للـ relational محتاج relation جديدة.' }
        ]
    };
    LESSONS['db-ch6-l2'] = {
        subject: 'database', chapter: 'ch6', chapterName: 'Appendix: ER Models',
        title: 'الدرس ١٩: Referential Integrity و Ternary و Weak Entities',
        sub: 'Database · Appendix · 6.4–6.9 (ص ١٣٣–١٤٥)',
        intro: 'الدرس ده هو اللي بيحدد متى التصميم يبقى صح: **referential integrity** (مين لازم يكون موجود)، والـ **ternary relationships** (٣ كيانات في علاقة واحدة وإمتى تكون غلط)، والـ **lossless decomposition** (امتى تقسيم العلاقة يضيّع معلومة)، والـ **weak entities** (كيان مفتاحه لوحده مش كفاية)، والـ **subclasses**. آخر الدرس قواعد التصميم اللي بيتحكم بيها على أي رسم.',
        blocks: [
            { t: 'h', x: '١. Referential Integrity' },
            { t: 'ul', items: [
                'السهم العادي معناه **at most one**: ممكن واحد أو صفر. مثال: الـ faculty ممكن تكون chair لـ department واحدة على الأكثر، والأكثر شيوعًا إنها مش chair لأي حاجة. بعض الكتب بتكتبها **0..1**.',
                'السهم المدوّر معناه **exactly one ومطلوب**: لكل A لازم يوجد B واحدة بالظبط. مثال: كل department لازم يكون ليها chair في كل وقت، يعني مش مسموح تخزن department من غير chair. بعض الكتب بتكتبها **1** (الصفر ممنوع).',
                'الضوابط القوية دي بتمنع داتا غلط إنها تتخزن، بس في نفس الوقت بتحدد إيه القيم اللي ممكن تدخل. فاستخدم الضوابط اللي متأكد إنها صحيحة ومفيدة، وإلا المستخدم هيتضايق.',
                'ممكن تحط ضوابط أعقد بأرقام صريحة على رابط العلاقة: مثال الكتاب: الموظف لازم يشتغل في **1 على الأقل و2 على الأكثر** teams، وكل team لازم يكون فيها بين **2 و4** أعضاء.'
            ] },
            { t: 'key', x: 'قاعدة عملية: اكتب كل الضوابط وقت التصميم، وبعدين قرر أنهيها هتتنفذ فعليًا في الداتابيز حسب الـ relational model والتطبيق.' },

            { t: 'h', x: '٢. Ternary Relationships' },
            { t: 'ul', items: [
                'الـ **ternary relationship** بتربط **٣ كيانات** في علاقة واحدة، مش اتنين.',
                'وانت بتحدد الـ participation، بتفكر في **أزواج**: مثلاً advisor بين student و major و faculty:',
                'لمادة (major) وطالب (student) معينين: فيه **faculty واحد على الأكثر** بيشتغل advisor.',
                'لـ advisor و major معينين: ممكن يكون فيه **كتير students**.',
                'لـ student و faculty معينين: ممكن يكون فيه **أكتر من major** الـ faculty بيشرف عليها.',
                '**هل محتاج ternary فعلاً؟** كثير من الـ ternary هي في الحقيقة تجميع علاقات binary. لازم تتأكد إنك محتاجها بجد.'
            ] },
            { t: 'p', x: 'مثال الكتاب على إن ternary مش لازم: الـ classes ممكن تكون **cross listed**، بس لو الـ CRN بيحدد department code، يبقى department code بيعتمد على الـ class نفسها مش على الطالب. يعني `classid → departmentcode`، فالـ departmentcode ملوش علاقة بالطالب، ويبقى ternary هنا زيادة مش محتاجة، والصح علاقات binary.' },

            { t: 'h', x: '٣. Lossless Decomposition' },
            { t: 'p', x: 'لو عندك `AdvisedBy(student, major, faculty)` والسهم بيعني الاعتماد `student, major → faculty`، يبقى الـ **key** هي (student, major). لو قسمتها لـ:' },
            { t: 'code', x: 'A1(student, major)\nA2(student, faculty)\nA3(major, faculty)' },
            { t: 'p', x: 'التقسيم ده **lossy decomposition**، ومش نفس الموديل الأصلي، لأن:' },
            { t: 'ul', items: [
                'لو سبت السهم في العلاقة التانية: الطالب يبقى ليه **advisor واحد** على مستوى الداتابيز كلها (وده أضيق من الأصل).',
                'ولو شلت السهم: الطالب ممكن يكون ليه **كذا advisor لنفس المادة** (وده أوسع من الأصل).',
                'والإثبات بيكون بـ **Chase algorithm** بالنسبة للـ FD الأصلية: مفيش طريقة تطبق بيها الـ FD على الجداول المفككة، فيبقى التقسيم ضيّع معلومة.'
            ] },

            { t: 'h', x: '٤. Weak Entities' },
            { t: 'ul', items: [
                'الـ **weak entity** مفتاحها **مش مضمون يكون unique** في الداتابيز كلها. فكر فيها كـ subclass خاص من كيان تاني.',
                'دايمًا مرتبطة بكيان (أو أكتر) **strong**، وبتتحدد بيهم.',
                'المفتاح بيبقى **تركيبة**: مفتاح الكيان الضعيف + مفتاح الكيان القوي اللي بيعتمد عليه.',
                'مثال الكتاب: أسماء الـ dependents مش مضمون تكون unique في الداتابيز، لكن أسماء dependents **لموظف معين** مضمون تكون unique. فالمفتاح = (EmployeeId, DependentName).'
            ] },
            { t: 'h', x: '٥. Multivalued Attributes كـ weak entities' },
            { t: 'p', x: 'طريقة شائعة: الـ **multivalued attribute** بتتحول لكيان ضعيف. الطالب ممكن يكون ليه كتير emails وكتير phones، والـ phones والـ emails **مش مرتبطين** ببعض (multivalued dependency)، فبيتحطوا في **كيانين ضعيفين مختلفين** مش كيان واحد.' },

            { t: 'h', x: '٦. Subclasses' },
            { t: 'ul', items: [
                'Student و Staff هما **subclasses** من Person. بيرثوا attributes و key الـ Person.',
                'ممكن يكون ليهم attributes خاصة بيهم.',
                'أي حاجة بتخص الشخص كشخص تتخزن في Person، وأي حاجة بتخص كونه staff تتخزن في Staff.',
                'سؤالين لازم تسألهم: هل الـ subclasses **disjoint** (ممكن شخص يكون student وstaff في نفس الوقت؟) وهل **covering** (كل الـ people في الداتابيز students أو staff، ولا فيه ناس ولا واحد من الاتنين؟).'
            ] },

            { t: 'h', x: '٧. قواعد التصميم (Design Rules)' },
            { t: 'ol', items: [
                'كل entity لازم يكون ليها **key**، والـ key هو اللي بيحدد معناها. مثال: لو مفتاح الـ class هو كود المادة (CSCI 4380) يبقى بنتكلم عن catalog class، ولو المفتاح هو CRN يبقى بنتكلم عن section معينة في ترم وسنة معينة. ولو مفيش natural key، من المعقول تخترع واحد.',
                'كل العلاقات لازم تتعلّم بضوابط **referential integrity** و **cardinality**، لأنها أساس التحويل للـ relational.',
                'الموديل لازم يحقق متطلبات المسألة **بالظبط، لا أكتر ولا أقل** (faithfulness).',
                'الموديل مينفعش يحتوي معلومة زيادة: مفيش attributes أو علاقات ممكن تستنتجها من غيرها.',
                'الداتا المتكررة تتحط في entity منفصلة لو ده منطقي.',
                'العلاقات تربط بس الكيانات المعنية، والـ **binary** أفضل من الـ higher order.',
                'الموديلات الأبسط أفضل: لو ternary مش محتاجة، متستخدمهاش.',
                '**Attribute ولا entity؟** الكيان اللي فيه key attributes بس ممكن يتحول attribute. والـ attributes اللي مش بتعتمد على الـ key لوحده لازم تتحط في entity منفصلة.'
            ] },
            { t: 'note', tone: 'warn', title: 'مثالان على أخطاء تصميم', x: '**(١) entity زيادة**: المستخدم ليه email واحد، فخليه attribute في Student، إلا لو فيه علاقات تانية مربوطة بالـ email. **(٢) entity مش في BCNF**: لو `dormName → dormAddress`، يبقى الـ dormAddress متكرر مع كل طالب، والصح تعمل entity للـ Dorm باسم وعنوان، وتربط الطالب بيها.' }
        ],
        terms: [
            { t: 'Referential integrity', d: 'A constraint, drawn with a rounded arrow, that for an entity A there must exist one and only one entity B; zero is not allowed.', ar: 'ضابط إن المرجع لازم يكون موجود بالظبط مرة واحدة.' },
            { t: 'At most one participation', d: 'A regular arrow: there is at most one entity of the given type, written in some books as 0..1.', ar: 'على الأكثر واحد: ٠ أو ١.' },
            { t: 'Ternary relationship', d: 'A relationship between three separate entities; when deciding participation constraints we consider pairs of attributes.', ar: 'علاقة بين ٣ كيانات، والضوابط بتتحسب بالأزواج.' },
            { t: 'Lossless decomposition', d: 'A decomposition that keeps the same data model; a decomposition is lossy when the original functional dependency can no longer be applied, shown with the Chase algorithm.', ar: 'تقسيم من غير ضياع معلومة؛ والضيّع بيتكشف بالـ Chase.' },
            { t: 'Chase algorithm', d: 'A test used to check whether a decomposition is lossless with respect to a set of functional dependencies.', ar: 'اختبار بيثبت إن التقسيم lossless ولا لأ.' },
            { t: 'Weak entity', d: 'An entity whose key is not guaranteed to be unique in the database; it is always linked to one or more strong entities and its key is the combination of their keys with its own.', ar: 'كيان مفتاحه لوحده مش unique، ومفتاحه تركيبة مع الكيان القوي.' },
            { t: 'Strong entity', d: 'The entity a weak entity depends on; the combination of the weak entity key with the strong entity key is unique.', ar: 'الكيان القوي اللي الكيان الضعيف بيعتمد عليه.' },
            { t: 'Multivalued attribute', d: 'An attribute that can hold several values for one entity; it is commonly modeled as a weak entity, and unrelated multivalued attributes go in separate weak entities.', ar: 'صفة ليها أكتر من قيمة، بتتحول لكيان ضعيف.' },
            { t: 'Subclass', d: 'An entity class that inherits the attributes and key of a parent class, and may have attributes special to it.', ar: 'كيان بيورث attributes و key من كيان أب.' },
            { t: 'Disjoint subclasses', d: 'A question about the hierarchy: can a person be a student and staff at the same time?', ar: 'هل ممكن شخص يكون من الاتنين في نفس الوقت؟' },
            { t: 'Covering subclasses', d: 'A question about the hierarchy: do the set of all students and staff make up all the people we will store?', ar: 'هل الـ subclasses بتغطي كل الأشخاص؟' },
            { t: 'Faithfulness', d: 'A design rule: the model must satisfy all the requirements of the given problem, no more and no less.', ar: 'الموديل يحقق المطلوب بالظبط لا أكتر ولا أقل.' }
        ],
        questions: [
            { q: 'إيه الفرق بين السهم العادي والمدوّر من ناحية **referential integrity**؟', a: 'العادي = **at most one** (0..1): ممكن يكون فيه ولا لأ. المدوّر = **exactly one ومطلوب**: لازم يكون موجود، وصفر ممنوع. مثال: faculty ممكن تكون chair لـ department واحدة على الأكثر، لكن كل department لازم يكون ليها chair، فالمدور هنا إجباري.' },
            { q: 'إيه اللي بيخسره التصميم لو حطيت ضوابط **referential integrity** قوية زيادة؟', a: 'بتمنع داتا غلط إنها تتخزن (وده كويس)، بس في نفس الوقت بتحدد إيه القيم اللي ممكن تدخل، فلو الضابط مش صحيح في الواقع المستخدم هيتضايق ومش هيقدر يدخل بيانات مشروعة. القاعدة: استخدم الضوابط اللي متأكد إنها صحيحة ومفيدة.' },
            { q: 'امتى تحتاج **ternary relationship**؟', a: 'لما العلاقة فعلاً بين ٣ كيانات في نفس الوقت ومينفعش تتفرع لعلاقات ثنائية. لازم تتأكد، لأن كثير من الـ ternary هي تجميع binaries. مثال الكتاب: الـ cross listing بيبان ternary لكن department code بتعتمد على الـ class نفسها (`classid → departmentcode`) مش على الطالب، فيبقى binary كفاية.' },
            { q: 'إزاي تحسب الـ participation في **ternary**؟', a: 'بالأزواج: تثبّت اتنين وتسأل عن التالت. لمادة وطالب معينين فيه faculty واحد على الأكثر، لـ advisor ومادة معينين ممكن يكون كتير طلبة، وطالب وfaculty معينين ممكن يكون ليهم أكتر من major.' },
            { q: 'يعني إيه **lossy decomposition** وإزاي تكتشفها؟', a: 'إنك تقسم العلاقة لجداول فتضيّع الـ FD الأصلية. في مثال `AdvisedBy(student, major, faculty)` مع `student, major → faculty`، التقسيم لـ (student, major) و (student, faculty) و (major, faculty) إما بيضيّق (advisor واحد للطالب) أو بيوسّع (كتير advisors لنفس المادة). الاختبار بـ **Chase algorithm**: لو مفيش طريقة تطبق بيها الـ FD على الجداول المفككة، يبقى lossy.' },
            { q: 'يعني إيه **weak entity** وإيه مفتاحها؟', a: 'كيان مفتاحه مش مضمون يكون unique لوحده، ودايمًا مرتبط بكيان قوي بيعتمد عليه. مفتاحه = مفتاح الكيان القوي + مفتاحه هو. مثال: أسماء الـ dependents مش unique، لكن أسماء dependents لموظف معين unique، فالمفتاح (EmployeeId, DependentName).' },
            { q: 'الطالب ليه كتير phones وكتير emails. تحطهم في كيان ضعيف واحد ولا اتنين؟', a: 'اتنين. الـ phones والـ emails **مش مرتبطين** ببعض (multivalued dependency)، فكل واحد بيتحول لكيان ضعيف لوحده. لو حطيتهم مع بعض هتخلق ارتباط وهمي بين رقم تليفون وإيميل.' },
            { q: 'في الـ subclasses، إيه السؤالين اللي لازم تجاوب عليهم؟', a: 'هل الـ subclasses **disjoint**؟ يعني ممكن شخص يكون student و staff في نفس الوقت؟ وهل **covering**؟ يعني كل الـ people اللي هنخزنهم students أو staff، ولا فيه ناس ولا واحد من الاتنين؟ الإجابتين بيحددوا طريقة التحويل للـ relational model.' },
            { q: 'اذكر ٣ من قواعد التصميم في الـ ER.', a: '(١) كل entity لازم يكون ليها key، ولو مفيش natural key من المعقول تخترع واحد. (٢) كل العلاقات لازم تتعلّم بضوابط referential integrity و cardinality لأنها أساس التحويل. (٣) الموديل يحقق المطلوب بالظبط لا أكتر ولا أقل، ومفيش معلومة زيادة ممكن تستنتجها، والأبسط أفضل.' }
        ]
    };

    LESSONS['db-ch6-l3'] = {
        subject: 'database', chapter: 'ch6', chapterName: 'Appendix: ER Models',
        title: 'الدرس ٢٠: تحويل الـ ER للـ Relational Model',
        sub: 'Database · Appendix · 6.10 + مثال حجوزات الطيران (ص ١٤٦–١٥٥)',
        intro: 'آخر خطوة: عندك رسم ER، عايز تحوله **جداول** بمفاتيح. القواعد قليلة ومحسومة، وأي سؤال تصميم في الامتحان بيتحل بيها بالترتيب: الكيانات، بعدها الكيانات الضعيفة، بعدها العلاقات واحد لكثير وواحد لواحد وكتير لكتير، وبعدها attributes العلاقة، وأخيرًا الـ subclasses. آخر الدرس مثال حجوزات الطيران محلول بالكامل.',
        blocks: [
            { t: 'key', x: 'الترتيب: (١) entities ← relations. (٢) weak entities ← relations بمفتاح مركب. (٣) العلاقات: 1:M في ناحية الـ many، 1:1 في أي ناحية (يفضل اللي مشاركته إجبارية)، M:N relation جديدة. (٤) attributes العلاقة تروح مع الـ relation بتاعتها. (٥) subclasses بواحدة من ٣ طرق.' },

            { t: 'h', x: '١. الكيانات (Entities)' },
            { t: 'ul', items: [
                'كل **entity** بتتحول لـ **relation** (جدول).',
                'الـ **simple attributes** بتتحول لـ attributes في الجدول.',
                'الـ **key** بتاع الـ entity بيتحول لـ **primary key** في الجدول.'
            ] },

            { t: 'h', x: '٢. الكيانات الضعيفة (Weak Entities)' },
            { t: 'ul', items: [
                'الكيان الضعيف مع علاقاته الداعمة بيتحولوا لـ **relation** واحدة.',
                'مفتاحها = **مفاتيح كل الكيانات القوية** اللي بتدعمها + مفتاح الكيان الضعيف.',
                'كل attributes الكيان الضعيف بتتحط في نفس الـ relation.'
            ] },
            { t: 'p', x: 'مثال الكتاب: موظف عنده hobbies و phones:' },
            { t: 'code', x: 'Employees(Id, firstname, lastname, street, city, state, zip)   Key: Id\nEmployeeHobbies(Id, HobbyName)                                 Key: Id, HobbyName\nEmployeePhones(Id, Type, Number)                               Key: Id, Type' },
            { t: 'p', x: 'خد بالك: `HobbyName` لوحده مش unique، و`Number` لوحده مش unique، لكن مع `Id` بقوا مفتاح. والـ Type هنا (home/work) داخل في مفتاح الـ phones عشان نفس الموظف ممكن يكون عنده نفس الرقم في نوعين.' },

            { t: 'h', x: '٣. علاقة One-to-Many' },
            { t: 'ul', items: [
                'بتتحول في ناحية الـ **many**: تحط مفتاح الـ one كـ **foreign key** في جدول الـ many.',
                'يعني `A(keyA, attrsA, keyB) Key: keyA` و `B(keyB, attrsB) Key: keyB`.',
                'تقدر تقنيًا تعمل relation منفصلة للعلاقة `R(keyA, keyB) Key: keyA`، بس لو بتستعلم عنهم مع بعض دايمًا، دمجهم في A أفضل.',
                'مثال: `Employee(..., departmentkey) Key: keyEmployee` — كل موظف ليه department واحدة، فبتخزن مفتاحها.'
            ] },

            { t: 'h', x: '٤. علاقة One-to-One' },
            { t: 'ul', items: [
                'مفتاح واحد من الاتنين بيتخزن في التاني: يا keyA في B، يا keyB في A.',
                'لو فيه ناحية **referential integrity** (مشاركة إجبارية)، الأفضل تحط مفتاح الكيان اللي **لازم** يشارك.',
                'مثال: كل department لازم يكون ليها chair، فالأفضل `Department(..., Employeekey) Key: keyDepartment`.'
            ] },

            { t: 'h', x: '٥. علاقة Many-to-Many' },
            { t: 'ul', items: [
                'لازم **relation جديدة**، الطرق التانية مش بتشتغل.',
                'مفتاحها = **تركيبة مفاتيح كل الكيانات المشاركة**.',
                '`R(keyA, keyB) Key: keyA, keyB`.'
            ] },

            { t: 'h', x: '٦. attributes العلاقة' },
            { t: 'p', x: 'Attributes الـ relationship بتروح في **نفس الـ relation** اللي العلاقة اتحولت لها. مثال: العلاقة بين Employee و Department ولها attribute اسمها title:' },
            { t: 'code', x: 'Aff_with(keyEmployee, keyDepartment, title)   Key: keyEmployee, keyDepartment' },

            { t: 'h', x: '٧. تحويل الـ Subclasses: ٣ طرق' },
            { t: 'table', head: ['الطريقة', 'الشكل', 'الميزة', 'العيب'], rows: [
                ['**(١) معلومات فريدة في كل relation**', 'Person(personid, name) / Student(personid, class) / Staff(personid, salary)', 'إيجاد كل الـ people سهل', 'معلومات الطالب والموظف متفرقة، فمحتاج joins كتير وده بيبطأ الاستعلام'],
                ['**(٢) كل entity في relation لوحدها**', 'Person(personid, name) / Student(personid, name, class) / Staff(personid, name, salary)', 'كل معلومات الطالب أو الموظف في مكان واحد بسرعة', 'الاستعلام عن كل الـ people غالي (union للتلاتة) وممكن يحتاج شغل أكتر في العلاقات'],
                ['**(٣) كل حاجة في relation واحدة**', 'Person(personid, name, student_class, staff_salary, is_person, is_staff)', 'استعلامات سريعة وموديل أصغر', 'nulls كتير (staff_salary فاضي لكل الطلبة)، والموديل يبقى أصعب في الفهم والتوثيق']
            ] },
            { t: 'note', tone: 'info', title: 'إمتى تختار أنهي طريقة', x: 'الاختيار بيعتمد على شكل الـ hierarchy: هل هي **disjoint** (محدش يكون الاتنين) و **covering** (مفيش شخص برة الاتنين)؟ لو مفيش ناس مش student ولا staff، ممكن تستغنى عن جدول Person في الطريقة التانية. ولو الطلبة والموظفين بيتسألوا كتير مع بعض كـ people، الطريقة الأولى أنسب.' },

            { t: 'h', x: '٨. مثال كامل: حجوزات الطيران' },
            { t: 'p', x: 'المطلوب من الكتاب: داتابيز لإدارة حجوزات الطيران. الرحلات فيها كود واسم مطار القيام والوصول، وتاريخ ووقت القيام والوصول، وفيها أكتر من خطة سعر بشروط مختلفة (Saturday stay، حجز مسبق...). المسافرين: الاسم والتليفون ونوع الكرسي المفضل. الحجز فيه الكرسي المخصص للمسافر، والمسافر ممكن يكون ليه أكتر من حجز.' },
            { t: 'p', x: 'الحل بعد التحويل للـ relational model:' },
            { t: 'code', x: 'Airports(code, name)                                  Key: code\nFlights(id, depAirportCode, depDate, depTime,\n        arrAirportCode, arrDate, arrTime)             Key: id\nPricingPlans(flightId, name, conditions)              Key: flightId, name\nPassengers(id, name, phone, seatPref)                 Key: id\nReservations(passengerId, flightId, seat)             Key: passengerId, flightId' },
            { t: 'ul', items: [
                '**Airports**: كيان مستقل، مفتاحه الكود.',
                '**Flights**: بيشيل مفتاح مطار القيام ومطار الوصول (one-to-many من Airports).',
                '**PricingPlans**: كيان **ضعيف** تابع للرحلة، عشان نفس اسم الخطة ممكن يتكرر لرحلات مختلفة، فمفتاحه (flightId, name).',
                '**Reservations**: علاقة **many-to-many** بين Passengers و Flights، فبقت relation جديدة مفتاحها (passengerId, flightId)، وattribute الكرسي (seat) جواها لأنها عن الحجز نفسه.'
            ] }
        ],
        terms: [
            { t: 'Mapping ER to relational', d: 'The step that turns the ER design into relations: entities become relations, keys become primary keys, and relationships are mapped by their cardinality.', ar: 'تحويل رسم الـ ER لجداول ومفاتيح.' },
            { t: 'One-to-many mapping', d: 'Map the relationship into the many side by storing the key of the one side as a foreign key.', ar: 'علاقة ١:ك بتتحول في ناحية الـ many بمفتاح أجنبي.' },
            { t: 'One-to-one mapping', d: 'Store the key of one relation in the other; prefer the key of the entity that must participate when one side has referential integrity.', ar: 'مفتاح ناحية يتحط في التانية، ويفضل ناحية المشاركة الإجبارية.' },
            { t: 'Many-to-many mapping', d: 'Must be mapped to a new relation whose key is the combination of the keys of all participating entities.', ar: 'لازم relation جديدة بمفتاح مركب من كل الأطراف.' },
            { t: 'Foreign key', d: 'The key of another relation stored as an attribute, used to represent a relationship in the relational model.', ar: 'مفتاح كيان تاني متخزن كعمود لتمثيل العلاقة.' },
            { t: 'Weak entity mapping', d: 'The weak entity together with its supporting relationships maps to a relation whose key is the keys of all supporting entities plus the weak entity key.', ar: 'الكيان الضعيف بيتحول لجدول مفتاحه مركب مع الكيان القوي.' },
            { t: 'Subclass mapping', d: 'Three options: store only unique information in each relation, map each entity to a separate relation, or combine everything in a single relation with boolean flags.', ar: '٣ طرق لتحويل الـ subclasses، ولكل واحدة ميزة وعيب.' },
            { t: 'PricingPlans', d: 'In the airline example, a weak entity of Flights keyed by (flightId, name), because a plan name repeats for different flights.', ar: 'خطة سعر: كيان ضعيف تابع للرحلة بمفتاح (flightId, name).' }
        ],
        questions: [
            { q: 'إزاي بتتحول علاقة **one-to-many** للـ relational model؟', a: 'بتحط مفتاح ناحية الـ **one** كـ foreign key في جدول ناحية الـ **many**. مثال: `Employee(..., departmentkey)`، لأن كل موظف ليه department واحدة. وتقدر تعمل relation منفصلة للعلاقة، بس الدمج أفضل لو الاستعلامات بتيجي مع بعض.' },
            { q: 'ليه علاقة **many-to-many** لازم relation جديدة؟', a: 'لأن مفيش ناحية تقدر تشيل مفتاح التانية من غير تكرار: الطالب في كتير مواد والمادة فيها كتير طلبة، فلو حطيت مفتاح المادة في الطالب هتخسر باقي المواد. الحل relation جديدة مفتاحها تركيبة المفتاحين، وأي attribute للعلاقة بتتحط جواها.' },
            { q: 'في علاقة **one-to-one**، مفتاح أنهي ناحية تحط في التانية؟', a: 'لو ناحية منها مشاركتها إجبارية (referential integrity)، حط مفتاح الناحية اللي **لازم** تشارك. مثال: كل department لازم يكون ليها chair، فبتخزن `Employeekey` في `Department`.' },
            { q: 'الكيان الضعيف بيتحول إزاي؟ وليه مفتاحه مركب؟', a: 'بيتحول لـ relation مع علاقاته الداعمة، ومفتاحه = مفاتيح كل الكيانات القوية + مفتاحه هو. لازم مركب لأن مفتاحه لوحده مش unique، زي أسماء الـ dependents أو أسماء خطط الأسعار المتكررة على رحلات مختلفة.' },
            { q: 'في مثال حجوزات الطيران، ليه **PricingPlans** كيان ضعيف؟', a: 'لأن اسم خطة السعر بيتكرر على رحلات مختلفة، فاسم الخطة لوحده مش unique. بيبقى تابع للرحلة، ومفتاحه (flightId, name)، وشروطه (conditions) attribute بتاعته.' },
            { q: 'اكتب الـ relations بتاعة مثال حجوزات الطيران.', a: '`Airports(code, name) Key: code` / `Flights(id, depAirportCode, depDate, depTime, arrAirportCode, arrDate, arrTime) Key: id` / `PricingPlans(flightId, name, conditions) Key: flightId, name` / `Passengers(id, name, phone, seatPref) Key: id` / `Reservations(passengerId, flightId, seat) Key: passengerId, flightId`.' },
            { q: 'إيه الـ ٣ طرق لتحويل الـ **subclasses** وإمتى تختار كل واحدة؟', a: '(١) معلومات فريدة في كل relation: سهل تلاقي كل الـ people، بس محتاج joins. (٢) كل entity في relation لوحدها: سريع لكل نوع، بس الاستعلام عن كل الـ people محتاج union. (٣) relation واحدة ب booleans: استعلامات سريعة وموديل أصغر، بس nulls كتير وموديل أصعب في الفهم. الاختيار حسب هل الـ hierarchy disjoint و covering وطبيعة الاستعلامات.' },
            { q: 'ليه الـ **seat** اتحط في Reservations مش في Passengers؟', a: 'لأن الكرسي ملك للحجز نفسه: نفس المسافر ممكن يحجز رحلتين وله كرسي مختلف في كل واحدة. فلو حطيته في Passengers هتخزن كرسي واحد بس، ولو في Flights مش هتعرف مين قاعد فين.' },
            { q: 'عندك Students و Courses وعلاقة many-to-many بينهم، وكل تسجيل ليه grade. اكتب الـ relations.', a: '`Students(sid, name) Key: sid` / `Courses(cid, title) Key: cid` / `Enrolls(sid, cid, grade) Key: sid, cid`. الـ grade في جدول العلاقة لأنه بيعتمد على الطالب والمادة مع بعض.' }
        ]
    };

})();
