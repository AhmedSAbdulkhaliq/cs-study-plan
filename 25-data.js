var SITE = {
    subjects: [
        {
            id: 'database',
            name: 'Database',
            en: 'Databases I',
            note: 'كتاب Karam Gouda + عملي SQL على MySQL',
            chapters: [
                {
                    id: 'ch1', name: 'Chapter 1: Introduction',
                    note: 'أساسيات: يعني إيه database، والـ DBMS، ومستويات وصف البيانات.',
                    lessons: [
                        { id: 'db-ch1-l1', title: 'الدرس ١: يعني إيه Database و DBMS؟', sub: 'Data و Information و Metadata، وليه الـ OS مش كفاية', ready: true },
                        { id: 'db-ch1-l2', title: 'الدرس ٢: Data Models و Schema', sub: 'مستويات الوصف التلاتة والـ data independence', ready: true },
                        { id: 'db-ch1-l3', title: 'الدرس ٣: DDL و DML و DBMS structure', sub: 'تصنيف أوامر SQL ومكونات الـ DBMS', ready: true }
                    ]
                },
                {
                    id: 'ch2', name: 'Chapter 2: Relational Model',
                    note: 'الجداول والـ keys والـ constraints.',
                    lessons: [
                        { id: 'db-ch2-l1', title: 'الدرس ٦: الـ Relational Model', sub: 'relations و schema و views', ready: true },
                        { id: 'db-ch2-l2', title: 'الدرس ٧: Integrity Constraints و Keys', sub: 'domain و primary key و foreign key', ready: true },
                        { id: 'db-ch2-l3', title: 'الدرس ٨: DDL و DML في SQL', sub: 'CREATE و ALTER و INSERT و UPDATE و COMMIT', ready: true }
                    ]
                },
                {
                    id: 'ch3', name: 'Chapter 3: SQL و Relational Algebra',
                    note: 'الـ algebra اللي ورا الـ SQL، والاستعلامات.',
                    lessons: [
                        { id: 'db-ch3-l1', title: 'الدرس ٩: Projection و Selection', sub: 'π و σ وأساس الـ algebra', ready: true },
                        { id: 'db-ch3-l2', title: 'الدرس ١٠: Cartesian Product و Joins', sub: 'product و natural join و theta join', ready: true },
                        { id: 'db-ch3-l3', title: 'الدرس ١١: Set Operations و Outer Joins', sub: 'union و intersection و left join', ready: true }
                    ]
                },
                {
                    id: 'ch4', name: 'Chapter 4: FD و Normalization',
                    note: 'أطول شابتر في الكتاب، وبيدخل في الفاينال دايمًا.',
                    lessons: [
                        { id: 'db-ch4-l1', title: 'الدرس ١٢: Redundancy و Functional Dependency', sub: 'الـ anomalies وأساس الـ FD', ready: true },
                        { id: 'db-ch4-l2', title: 'الدرس ١٣: قواعد الـ FD و Closure', sub: 'الاستنتاج والـ keys', ready: true },
                        { id: 'db-ch4-l3', title: 'الدرس ١٤: 1NF و 2NF', sub: 'القيم الذرية والاعتماد الجزئي', ready: true },
                        { id: 'db-ch4-l4', title: 'الدرس ١٥: 3NF و BCNF', sub: 'الاعتماد غير المباشر والـ determinants', ready: true },
                        { id: 'db-ch4-l5', title: 'الدرس ١٦: تمارين Chapter 4 محلولة', sub: 'أربع مسائل بالحل خطوة بخطوة', ready: true }
                    ]
                },
                {
                    id: 'sql', name: 'SQL عملي (قبل العملي)',
                    note: 'مبني على Practices بتاعتك، ومترجم لصيغة MySQL.',
                    lessons: [
                        { id: 'db-sql-l1', title: 'الدرس ٣: أول SELECT عملي', sub: 'SELECT و WHERE و ORDER BY على جداول HR', ready: true },
                        { id: 'db-sql-l2', title: 'الدرس ٤: Single Row و Group Functions', sub: 'الدوال والتجميع على جداول HR', ready: true },
                        { id: 'db-sql-l3', title: 'الدرس ٥: Join و Subquery', sub: 'الجداول المتعددة والاستعلامات المتداخلة', ready: true }
                    ]
                }
            ]
        },
        {
            id: 'os', name: 'Operating Systems', en: 'OS',
            note: 'سلايدات Dr Shadia (أو Dr Moustafa) + عملي Linux',
            chapters: [
                { id: 'ch1', name: 'Chapter 1: Introduction', lessons: [{ id: 'os-ch1-l1', title: 'الدرس ١: يعني إيه Operating System', sub: 'المكونات والـ dual mode', ready: true }, { id: 'os-ch1-l2', title: 'الدرس ٢: موارد الجهاز و الـ Interrupts', sub: 'التخزين والمعمارية', ready: true }] },
                { id: 'ch2', name: 'Chapter 2: OS Structures', lessons: [{ id: 'os-ch2-l1', title: 'الدرس ٣: خدمات الـ OS و System Calls', sub: 'الخدمات وأنواع الكيرنل', ready: true }] },
                { id: 'ch3', name: 'Chapter 3: Processes', lessons: [{ id: 'os-ch3-l1', title: 'الدرس ٤: الـ Process و حالاته', sub: 'الحالات الخمسة والـ PCB', ready: true }, { id: 'os-ch3-l2', title: 'الدرس ٥: Scheduling و Context Switch', sub: 'الطوابير والـ fork', ready: true }, { id: 'os-ch3-l3', title: 'الدرس ٦: التعاون بين العمليات (IPC)', sub: 'shared memory و message passing', ready: true }] },
                { id: 'ch4', name: 'Chapter 4: Threads', lessons: [{ id: 'os-ch4-l1', title: 'الدرس ٧: Threads', sub: 'user و kernel threads والنماذج', ready: true }] },
                { id: 'ch5', name: 'Chapter 5: CPU Scheduling', lessons: [{ id: 'os-ch5-l1', title: 'الدرس ٨: خوارزميات CPU Scheduling', sub: 'FCFS و SJF و RR', ready: true }, { id: 'os-ch5-l2', title: 'الدرس ٩: مسائل Scheduling محلولة', sub: 'Gantt chart وحساب المتوسطات', ready: true }] },
                { id: 'linux', name: 'عملي Linux', note: 'أوامر بتتحفظ للعملي.', lessons: [{ id: 'os-lab-l1', title: 'الدرس ١٠: أوامر اللينكس للعملي', sub: 'ملفات وبحث وصلاحيات وعمليات', ready: true }] }
            ]
        },
        {
            id: 'se', name: 'Software Engineering', en: 'SWE',
            note: '٩ محاضرات + رسم الـ diagrams',
            chapters: [
                { id: 'lec1', name: 'Lecture 1: Introduction', lessons: [{ id: 'se-l1', title: 'الدرس ١: مقدمة هندسة البرمجيات', sub: 'ليه المشاريع بتفشل', ready: true }] },
                { id: 'lec2', name: 'Lecture 2: Software Processes', lessons: [{ id: 'se-l2', title: 'الدرس ٢: العمليات والنماذج', sub: 'waterfall و incremental', ready: true }] },
                { id: 'lec3', name: 'Lecture 3: Agile Methods', lessons: [{ id: 'se-l3', title: 'الدرس ٣: Agile و Scrum و XP', sub: 'الـ sprints والممارسات', ready: true }] },
                { id: 'lec4', name: 'Lecture 4: Requirements', lessons: [{ id: 'se-l4', title: 'الدرس ٤: هندسة المتطلبات', sub: 'functional و non-functional', ready: true }] },
                { id: 'lec5', name: 'Lecture 5: System Modelling P1', lessons: [{ id: 'se-l5', title: 'الدرس ٥: System Modelling - Use Case و Activity', sub: 'الـ actors والتدفقات', ready: true }] },
                { id: 'lec6', name: 'Lecture 6: System Modelling P2', lessons: [{ id: 'se-l6', title: 'الدرس ٦: Class Diagrams', sub: 'العلاقات والـ multiplicity', ready: true }] },
                { id: 'lec7', name: 'Lecture 7: System Modelling P3', lessons: [{ id: 'se-l7', title: 'الدرس ٧: Sequence و State Diagrams', sub: 'الرسائل والحالات', ready: true }] },
                { id: 'lec8', name: 'Lecture 8: Software Testing P1', lessons: [{ id: 'se-l8', title: 'الدرس ٨: استراتيجيات الاختبار', sub: 'المستويات والـ V-model', ready: true }] },
                { id: 'lec9', name: 'Lecture 9: Software Testing P2', lessons: [{ id: 'se-l9', title: 'الدرس ٩: تقنيات الاختبار', sub: 'black و white box و TDD', ready: true }] }
            ]
        },
        {
            id: 'ai', name: 'AI', en: 'Artificial Intelligence',
            note: '٨ محاضرات + أكواد البحث',
            chapters: [
                { id: 'ch1', name: 'Lecture 1: Introduction and Intelligent Agent', lessons: [{ id: 'ai-l1', title: 'الدرس ١: الـ Intelligent Agents', sub: 'البيئات وأنواع الـ agents', ready: true }] },
                { id: 'ch2', name: 'Lecture 2: Problem Solving', lessons: [{ id: 'ai-l2', title: 'الدرس ٢: صياغة المسألة', sub: 'الحالات والأفعال والهدف', ready: true }] },
                { id: 'ch3', name: 'Lecture 3: Uninformed Search', lessons: [{ id: 'ai-l3', title: 'الدرس ٣: البحث الأعمى (BFS و DFS و UCS)', sub: 'المقارنة والكود', ready: true }] },
                { id: 'ch4', name: 'Lecture 4: Informed Search', lessons: [{ id: 'ai-l4', title: 'الدرس ٤: البحث الموجّه (A* و Greedy)', sub: 'الـ heuristics', ready: true }] },
                { id: 'ch5', name: 'Lecture 5: Game Playing', lessons: [{ id: 'ai-l5', title: 'الدرس ٥: Minimax و Alpha-Beta', sub: 'الألعاب والـ pruning', ready: true }] },
                { id: 'ch6', name: 'Lecture 6: Logical Agent 1', lessons: [{ id: 'ai-l6', title: 'الدرس ٦: Propositional Logic', sub: 'الربط والـ entailment', ready: true }] },
                { id: 'ch7', name: 'Lecture 7: Logical Agents 2', lessons: [{ id: 'ai-l7', title: 'الدرس ٧: Inference و Resolution', sub: 'CNF والاستنتاج', ready: true }] },
                { id: 'ch8', name: 'Lecture 8: First Order Logic', lessons: [{ id: 'ai-l8', title: 'الدرس ٨: First Order Logic', sub: 'الكميات والـ unification', ready: true }] }
            ]
        },
        {
            id: 'assembly', name: 'Assembly', en: 'CSW353',
            note: 'باقي Ch7 + اللابس',
            chapters: [
                { id: 'ch7a', name: 'Chapter 7: Integer Arithmetic (تكملة)', lessons: [{ id: 'asm-l1', title: 'الدرس ١: Shift و Rotate', sub: 'الإزاحة والدوران', ready: true }] },
                { id: 'ch7b', name: 'Multiplication و Division', lessons: [{ id: 'asm-l2', title: 'الدرس ٢: Mul و Div و ASCII decimal', sub: 'الضرب والقسمة والطباعة', ready: true }] },
                { id: 'labs', name: 'اللابس ١-٦', lessons: [{ id: 'asm-l3', title: 'الدرس ٣: حل اللابس', sub: 'قوالب التمارين المتكررة', ready: true }] }
            ]
        },
        {
            id: 'web', name: 'Web programming', en: 'Ch6',
            note: 'Ch6: MySQL أو JavaScript حسب قسمك',
            chapters: [
                { id: 'ch6', name: 'Chapter 6', lessons: [{ id: 'web-l1', title: 'الدرس ١: PHP و MySQL - د. مصطفى', sub: 'الاتصال والاستعلام والـ prepared statements', ready: true }] },
                { id: 'practice', name: 'عملي PHP + MySQL', lessons: [{ id: 'web-l2', title: 'الدرس ٢: JavaScript - د. هبة', sub: 'الـ DOM والتحقق من المدخلات', ready: true }] }
            ]
        }
    ]
};

var LESSONS = {};

LESSONS['db-ch1-l1'] = {
    subject: 'database', chapter: 'ch1', chapterName: 'Chapter 1: Introduction',
    title: 'الدرس ١: يعني إيه Database و DBMS؟',
    sub: 'Database · Chapter 1 · الجزء الأول',
    intro: 'قبل أي SQL، أربع كلمات لازم يبقوا ثابتين في دماغك: Data، Information، Database، DBMS. الدرس ده من كتابك وسلايدات د. منى، وفي آخره SQL حقيقي تكتبه بنفسك.',
    blocks: [
        { t: 'key', x: 'الـ Database مش ملف، والـ DBMS مش برنامج بيفتح ملف. الـ Database تنظيم للبيانات، والـ DBMS هو البرنامج اللي بيدير التنظيم ده.' },
        { t: 'h', x: '١. Data و Information و Metadata' },
        { t: 'ul', items: [
            '**Data**: حقائق عن حاجات وأحداث، قابلة للتخزين على الكمبيوتر: أرقام، نص، صور، صوت. مثال: «أحمد، ٣٫١٧، تالتة».',
            '**Information**: الـ Data بعد ما تتعالج وتبقى مفيدة في قرار. مثال: «أحمد جاب ٣٫١٧، فهو أعلى من متوسط دفعة ٢٫٨٥».',
            '**Metadata**: بيانات بتوصف البيانات نفسها: نوع الحقل، حجمه، القيم المسموحة. مثال: «الرقم الجامعي ٧ أرقام ومش بيتكرر».'
        ] },
        { t: 'note', tone: 'info', title: 'نقطة بتيجي في الامتحان', x: 'الفرق بين التلاتة مش في الكمية، في السياق. نفس الرقم ٣٫١٧ لوحده data، وجوه جدول اسمه students مع متوسط الدفعة بقى information، والقاعدة اللي بتقول إن الـ GPA بين ٠ و٤ هي metadata.' },
        { t: 'h', x: '٢. Database = entities + relationships' },
        { t: 'p', x: 'الكتاب بيعرّفها: مجموعة منظمة من البيانات المرتبطة ببعض منطقياً، وبتوصف نشاط مؤسسة. وباختصار: **مجموعة من الـ entities والعلاقات بينها**.' },
        { t: 'p', x: 'مثال الجامعة: الـ entities هي الطلبة، الدكاترة، المواد، والقاعات. والعلاقات هي تسجيل الطالب في مادة، وتدريس الدكتور لمادة، وجدولة مادة في قاعة. لما تحفظ الشكل ده، الـ ER model بعدين هيبقى مجرد رسم لنفس الفكرة.' },
        { t: 'h', x: '٣. يعني إيه DBMS، وليه مش الـ Operating System' },
        { t: 'p', x: 'الـ DBMS هو software (مجموعة برامج شغالة كوحدة واحدة) بتدير وتحافظ على الـ databases. الكتاب بيقول تلات أسباب بتخلي الـ OS مش كفاية:' },
        { t: 'ol', items: [
            '**الملف كله بيتنقل للذاكرة**: الـ OS بينقل الملف كله للذاكرة الرئيسية لو حد عايز يتعامل مع أي جزء منه. الداتابيز بتوصل تيراتبايت والذاكرة جيجابايت، فده مستحيل.',
            '**أمان بالباسورد بس**: مش بيسمح إن كل مستخدم يشوف الجزء المسموح له بيه من البيانات.',
            '**سكريبت لكل سؤال**: لازم يتكتب سكريبت مخصوص لكل سؤال، والسكريبتات دي معقدة جداً على بيانات ضخمة.'
        ] },
        { t: 'p', x: 'والـ DBMS حلّها كده:' },
        { t: 'ol', items: [
            '**الملف بقى صفحات**: بقى صفحات (pages) وكل صفحة records، فبيتنقل للذاكرة اللي محتاجه بس.',
            '**لغة واحدة: SQL**: تسأل بيها البيانات بدل ما تكتب سكريبت لكل سؤال.',
            '**Data independence**: اللي بيكتب التطبيق مش محتاج يعرف البيانات متخزنة إزاي.',
            '**مكتبات وواجهات جاهزة**: دوال جاهزة وواجهات للتعامل مع البيانات، فالتطوير بيبقى أسرع بكتير.'
        ] },
        { t: 'note', tone: 'warn', title: 'تلات خصائص لازم تكون في أي DBMS', x: 'Fast (سريع)، Integrable (بيحافظ على تكامل البيانات بعد أي عملية)، Secure (صلاحيات لكل مستخدم وخصوصية للبيانات).' },
        { t: 'h', x: '٤. وليه الـ File Processing القديم فشل' },
        { t: 'ul', items: [
            '**Duplicate data**: نفس بيانات الطالب متكررة في أكتر من ملف، فبتاخد مساحة وبتتناقض.',
            '**Program-data dependence**: أي تغيير في شكل الملف بيبوّظ البرامج اللي بتقراه.',
            '**Limited data sharing**: مفيش تحكم مركزي، كل قسم عنده نسخته من الحقيقة.',
            '**Non-standard formats**: كل برنامج بيعمل ملفات بطريقته، ومفيش لغة مشتركة.'
        ] }
    ],
    practical: [
        { t: 'h', x: 'أول database في MySQL Workbench' },
        { t: 'p', x: 'افتح Workbench، اتصل بالسيرفر، وشغّل ده بالترتيب:' },
        { t: 'code', x: 'CREATE DATABASE university;\nUSE university;\n\nCREATE TABLE students (\n  student_id INT PRIMARY KEY,\n  name       VARCHAR(50) NOT NULL,\n  gpa        DECIMAL(3,2)\n);\n\nINSERT INTO students VALUES\n  (1, \'Ahmed\', 3.17),\n  (2, \'Mona\',  2.80);\n\nSELECT * FROM students;\nSELECT AVG(gpa) FROM students;' },
        { t: 'ul', items: [
            '**CREATE DATABASE**: بتعمل المكان اللي هيشيل الجداول، الاسم university.',
            '**CREATE TABLE**: بتعرّف entity اسمه students وخصائصه وأنواعها. ده بالظبط الـ metadata.',
            '**INSERT**: بتحط الـ data نفسها، صفين، طالبين.',
            '**SELECT**: بتسأل (query). الأول بيرجّع الصفين، والتاني بيرجّع رقم واحد 2.985، وده information مش data.'
        ] },
        { t: 'note', tone: 'info', title: 'لو ظهرلك خطأ 1046', x: 'معناه إنك مش واقف جوه database. اختار الـ database الأول بأمر USE، وبعدين شغّل الجملة اللي بعدها.' }
    ],
    questions: [
        { q: 'إيه الفرق بين Data و Information؟ وادّي مثال من جدول students.', a: 'الـ Data هي الحقائق الخام: (1, Ahmed, 3.17) و (2, Mona, 2.80). الـ Information هي اللي بتطلع لما الـ data تتحلل في سياق: متوسط الـ GPA = 2.98، يعني أحمد فوق المتوسط.' },
        { q: 'يعني إيه Metadata؟ وهات مثال من الـ CREATE TABLE اللي كتبته.', a: 'بيانات بتوصف البيانات نفسها: أنواع الأعمدة، أحجامها، القيود عليها. في الـ CREATE TABLE: student_id نوعه INT و PRIMARY KEY، name نوعه VARCHAR(50) و NOT NULL، gpa نوعه DECIMAL(3,2).' },
        { q: 'عرّف الـ Database بكلمتين من الكتاب، وإيه الـ entities والـ relationships في مثال الجامعة؟', a: 'مجموعة منظمة من البيانات المرتبطة ببعض منطقياً، أو باختصار: مجموعة من الـ entities والعلاقات بينها. في الجامعة: الطلبة والدكاترة والمواد والقاعات، والعلاقات هي التسجيل والتدريس والجدولة.' },
        { q: 'اذكر ٣ أسباب بتخلي الـ Operating System مش مناسب لإدارة الـ database.', a: 'الملف كله بيتنقل للذاكرة، والأمان باسورد بس، وكل سؤال محتاج سكريبت مخصوص معقد على بيانات ضخمة.' },
        { q: 'الـ DBMS لازم يكون فيه ٣ خصائص، اذكرهم وإيه اللي كل واحدة بتحله؟', a: 'Fast: يستجيب بسرعة لأي عملية. Integrable: يحافظ على تكامل البيانات وتوافقها بعد أي تعديل. Secure: يدّي كل مستخدم الصلاحيات اللي له بس، ويحمي خصوصية البيانات.' },
        { q: 'إيه اللي الـ DBMS عملّه عشان يحل مشكلة نقل الملف كله للذاكرة؟', a: 'غيّر مفهوم الملف نفسه: بقى مجموعة صفحات (pages) وكل صفحة مجموعة records، فلما تتعامل مع الملف بيتنقل للذاكرة الصفحات اللي محتاجها بس.' }
    ],
    sources: 'المصادر: كتاب Database I (ص١٠-١٥)، سلايدات Dr Mona ch1 (ص٧-١٢)، وملخص Ch1.',
    next: 'db-ch1-l2'
};

LESSONS['db-ch1-l2'] = {
    subject: 'database', chapter: 'ch1', chapterName: 'Chapter 1: Introduction',
    title: 'الدرس ٢: Data Models و Schema',
    sub: 'Database · Chapter 1 · الجزء الثاني',
    intro: 'باقي Chapter 1: إزاي بنوصف البيانات قبل ما نخزنها. تلات مستويات وصف، والفرق بين الـ schema والبيانات نفسها، ومين اللي بيشتغل على الداتابيز.',
    blocks: [
        { t: 'key', x: 'الـ schema هو الرسم، والـ data هي اللي جوه الرسم. والـ DBMS بيفصل بينهم بمستويات وصف عشان تغيير الرسم أو التخزين ميكسرش البرامج.' },
        { t: 'h', x: '١. يعني إيه Data Model' },
        { t: 'p', x: 'الـ data model هو template فيه مجموعة من الـ high-level constructs اللي توصف بيها البيانات، وهي بتخفي تفاصيل التخزين. يعني مش هتكتب للداتابيز «خزّن ده في بلوك رقم كذا»، هتوصف الشكل بس.' },
        { t: 'ul', items: [
            '**Relational model**: من ١٩٧٠، وهو السائد لحد النهاردة، وكل الكتاب عنه. Oracle و DB2 و MySQL كلهم relational.',
            '**Semantic model (ER)**: نموذج أعلى مستوى، بيساعدك تعمل وصف مبدئي للمؤسسة وبعدين تترجمه لتصميم. أشهره الـ Entity-Relationship model.',
            '**نماذج قديمة وتانية**: Hierarchical، Network، Deductive، Object-oriented، Object-relational.',
            '**Semi-structured و RDF**: من أول الألفينات، بيسمح إن كل عنصر من نفس النوع يكون له attributes مختلفة، و XML أشهر مثال. و RDF بيستخدم لنشر البيانات على الويب.'
        ] },
        { t: 'note', tone: 'info', title: 'خد بالك', x: 'النموذج مش قاعدة بيانات، النموذج طريقة وصف. الـ MySQL بيستخدم الـ relational model، والـ ER model هو اللي بترسم بيه قبل ما تكتب أي SQL.' },
        { t: 'h', x: '٢. Schema و Data: الرسم واللي جواه' },
        { t: 'ul', items: [
            '**Database Schema**: وصف البيانات بنموذج الـ database: الجداول، الأعمدة، الأنواع، القيود. ده اللي كتبته في CREATE TABLE.',
            '**Data (instance)**: البيانات نفسها في لحظة معينة، الصفوف اللي دخلتها بـ INSERT. بتتغير كل يوم، والـ schema ثابت.'
        ] },
        { t: 'p', x: 'الـ schema بيقول إن students فيها student_id و name و gpa. النهاردة الجدول فيه طالبين، بكرة تلاتة، والـ schema زي ما هو. ده اللي بيخلي الـ DBMS يعرف يتحقق من أي INSERT جديد قبل ما يقبله.' },
        { t: 'h', x: '٣. تلات مستويات للوصف، ومنهم بتيجي Data Independence' },
        { t: 'ol', items: [
            '**External level**: نسخ مخصصة لكل مستخدم أو مجموعة، وبتحدد مين يشوف إيه. ممكن يكون فيه أكتر من واحد في نفس الـ database.',
            '**Conceptual (logical) level**: وصف البيانات بنموذج الـ DBMS، وهو التصميم الأساسي. واحد بس في أي database.',
            '**Physical (internal) level**: إزاي البيانات متخزنة فعلاً على الديسك: تنظيم الملفات والـ indexes اللي بتسرّع البحث. واحد بس في أي database.'
        ] },
        { t: 'note', tone: 'warn', title: 'Data independence', x: 'لأن التطبيق بيشوف الـ external بس، فتقدر تغيّر التخزين أو تضيف index من غير ما تلمس كود التطبيق. دي أهم ميزة الـ DBMS بيعملها.' },
        { t: 'h', x: '٤. مين اللي بيشتغل على الـ DBMS' },
        { t: 'ul', items: [
            '**DBMS designers and implementers**: اللي بيبنوا الـ DBMS نفسه.',
            '**Database application programmers**: اللي بيكتبوا التطبيقات.',
            '**End users**: اللي بيخزنوا ويستخدموا البيانات من خلال التطبيقات.',
            '**DBA**: مسؤول تصميم الـ conceptual والـ physical schemas، والصلاحيات والأمان والصيانة.'
        ] }
    ],
    practical: [
        { t: 'h', x: 'شوف التلات مستويات في Workbench' },
        { t: 'code', x: "DESCRIBE students;\n\nCREATE VIEW students_names AS\n  SELECT name FROM students;\n\nCREATE INDEX idx_students_name ON students(name);\n\nEXPLAIN SELECT * FROM students WHERE name = 'Mona';" },
        { t: 'ul', items: [
            '**DESCRIBE**: بيوريك الـ schema: الأعمدة وأنواعها والـ keys. ده metadata.',
            '**CREATE VIEW**: نسخة مخصصة لمستخدم معين. دي الـ external level.',
            '**CREATE INDEX**: بنية إضافية على الديسك بتسرّع البحث. دي الـ physical level.',
            '**EXPLAIN**: بيوريك الـ query plan اللي الـ DBMS هينفّذ بيه الاستعلام.'
        ] },
        { t: 'note', tone: 'info', title: 'جرّب وشوف الفرق', x: 'شغّل EXPLAIN قبل الـ index وبعده، وشوف كلمة key بتتغير. ده بالظبط اللي الكتاب بيقصده إن الـ physical level بيتحكم في سرعة الوصول من غير ما الـ SQL نفسه يتغير.' }
    ],
    questions: [
        { q: 'عرّف الـ data model، وليه الكتاب بيركز على الـ relational model؟', a: 'الـ data model هو template فيه high-level constructs بتوصف البيانات وتخفي تفاصيل التخزين. الكتاب بيركز على الـ relational لأنه النموذج السائد في كل الـ DBMS الحديثة زي Oracle و DB2.' },
        { q: 'يعني إيه semantic data model؟ وإيه أشهر مثال؟', a: 'نموذج أعلى تجريداً بيساعد المصمم يجيب وصف مبدئي كويس للبيانات، وأشهر مثال هو الـ Entity-Relationship model اللي بيرسم الـ entities والعلاقات.' },
        { q: 'إيه الفرق بين الـ schema والـ instance؟ وادّي مثال من جدول students.', a: 'الـ schema هو الوصف الثابت: students فيها student_id و name و gpa. الـ instance هو البيانات نفسها في لحظة معينة: النهاردة صفين وبكرة تلاتة.' },
        { q: 'رتب مستويات الوصف التلاتة، وأنهي واحد ممكن يتكرر؟', a: 'External ثم Conceptual ثم Physical. اللي بيتكرر هو الـ external، لكن conceptual واحد و physical واحد بس.' },
        { q: 'يعني إيه data independence؟ وأنهي مستوى بيعزل التطبيق عن تغيير طريقة التخزين؟', a: 'برامج التطبيقات معزولة عن أي تغيير في بناء البيانات أو تخزينها. اللي بيعزل التطبيق عن تفاصيل التخزين هو المستوى الـ conceptual، والتطبيق بيشوف الـ external بس.' },
        { q: 'مين الـ DBA، واذكر حاجتين من شغله؟', a: 'الـ Database Administrator هو المسؤول عن الداتابيز: تصميم الـ conceptual والـ physical schemas، والصلاحيات والأمان والنسخ الاحتياطي والصيانة، وتنفيذ أوامر الـ DDL.' }
    ],
    sources: 'المصادر: كتاب Database I (ص١٥-١٩) وسلايدات Dr Mona ch1.',
    prev: 'db-ch1-l1',
    next: 'db-sql-l1'
};

LESSONS['db-sql-l1'] = {
    subject: 'database', chapter: 'sql', chapterName: 'SQL عملي (قبل العملي)',
    title: 'الدرس ٣: أول SELECT عملي',
    sub: 'SQL عملي · ١ من ٣ · من Practices بتاعتك',
    intro: 'أول درس في مسار الـ SQL اللي قبل العملي. هتعمل جداول HR عندك في MySQL، وبعدين تتعلم SELECT و WHERE و ORDER BY على نفس تمارين Practice 1 و Practice 2.',
    blocks: [
        { t: 'key', x: 'الـ SQL مش أوامر تحفظها، هي سؤال بتوصفه بترتيب ثابت: SELECT تجيب إيه، FROM من فين، WHERE بشرط إيه، ORDER BY ترتبه إزاي.' },
        { t: 'h', x: '١. جهّز الجداول عندك' },
        { t: 'p', x: 'شغّل السكريبت ده مرة واحدة في MySQL Workbench. هو نسخة صغيرة من جداول HR اللي التمارين بتاعتك بتتكلم عنها، عشان كل سؤال في الـ Practices يشتغل عندك.' },
        { t: 'code', x: "CREATE DATABASE IF NOT EXISTS hr;\nUSE hr;\n\nCREATE TABLE departments (\n  department_id   INT PRIMARY KEY,\n  department_name VARCHAR(30) NOT NULL,\n  manager_id      INT NULL\n);\n\nCREATE TABLE employees (\n  employee_id    INT PRIMARY KEY,\n  first_name     VARCHAR(20),\n  last_name      VARCHAR(25) NOT NULL,\n  email          VARCHAR(25),\n  phone_number   VARCHAR(20),\n  hire_date      DATE,\n  job_id         VARCHAR(10),\n  salary         DECIMAL(8,2),\n  commission_pct DECIMAL(2,2),\n  manager_id     INT,\n  department_id  INT,\n  FOREIGN KEY (department_id) REFERENCES departments(department_id)\n);\n\nINSERT INTO departments VALUES\n  (10,'Administration',200),(20,'Marketing',201),\n  (30,'Purchasing',114),(50,'Shipping',124),\n  (80,'Sales',145),(90,'Executive',100);\n\nINSERT INTO employees VALUES\n  (100,'Steven','King','SKING','515.123.4567','2003-06-17','AD_PRES',24000,NULL,NULL,90),\n  (101,'Neena','Kochhar','NKOCHHAR','515.123.4568','2005-09-21','AD_VP',17000,NULL,100,90),\n  (102,'Lex','De Haan','LDEHAAN','515.123.4569','2001-01-13','AD_VP',17000,NULL,100,90),\n  (114,'Den','Raphaely','DRAPHELY','515.127.4561','2002-12-07','PU_MAN',11000,NULL,100,30),\n  (115,'Alexander','Khoo','AKHOO','515.127.4562','2003-05-18','PU_CLERK',3100,NULL,114,30),\n  (124,'Kevin','Mourgos','KMOURGOS','650.123.5234','2007-11-16','ST_MAN',5800,NULL,100,50),\n  (141,'Trenna','Rajs','TRAJS','650.121.8009','2009-10-17','ST_CLERK',3500,NULL,124,50),\n  (142,'Curtis','Davies','CDAVIES','650.121.2994','2009-01-29','ST_CLERK',3100,NULL,124,50),\n  (143,'Randall','Matos','RMATOS','650.121.2874','2008-03-15','ST_CLERK',2600,NULL,124,50),\n  (144,'Peter','Vargas','PVARGAS','650.121.2004','2008-07-09','ST_CLERK',2500,NULL,124,50),\n  (145,'John','Russell','JRUSSELL','011.44.1344.429268','2004-10-01','SA_MAN',14000,0.40,100,80),\n  (149,'Eleni','Zlotkey','EZLOTKEY','011.44.1344.429018','2008-01-29','SA_MAN',10500,0.20,100,80),\n  (150,'Priya','Sharma','PSHARMA','650.121.2890','2009-06-02','ST_CLERK',3200,NULL,124,50),\n  (176,'Jonathon','Taylor','JTAYLOR','011.44.1644.429265','2006-03-24','SA_REP',8600,0.20,149,80),\n  (177,'Jack','Livingston','JLIVINGS','011.44.1644.429264','2006-04-23','SA_REP',8400,0.20,149,80),\n  (178,'Kimberely','Grant','KGRANT','011.44.1644.429263','2007-05-24','SA_REP',7000,0.15,149,NULL),\n  (179,'Charles','Johnson','CJOHNSON','011.44.1644.429262','2008-01-04','SA_REP',6200,0.10,149,80),\n  (201,'Michael','Hartstein','MHARTSTEIN','515.123.5555','2004-02-17','MK_MAN',13000,NULL,100,20),\n  (202,'Pat','Fay','PFAY','603.123.6666','2005-08-17','MK_REP',6000,NULL,201,20);" },
        { t: 'note', tone: 'info', title: 'لو ظهرلك خطأ في الـ FOREIGN KEY', x: 'شغّل الجدولين بالترتيب: departments الأول وبعده employees.' },
        { t: 'h', x: '٢. SELECT: تجيب إيه' },
        { t: 'ul', items: [
            '**كل حاجة**: `SELECT * FROM employees;` النجمة يعني كل الأعمدة.',
            '**أعمدة معينة**: `SELECT last_name, salary FROM employees;`',
            '**اسم بديل**: `SELECT last_name AS name, salary * 12 AS annual_salary FROM employees;`',
            '**من غير تكرار**: `SELECT DISTINCT job_id FROM employees;`'
        ] },
        { t: 'note', tone: 'warn', title: 'NULL مش صفر', x: 'أي حساب فيه NULL بيرجع NULL. عشان تحسبه بصفر استخدم `IFNULL(commission_pct, 0)`.' },
        { t: 'h', x: '٣. WHERE: بشرط إيه' },
        { t: 'ul', items: [
            '**مقارنة**: `WHERE salary > 12000` و `WHERE department_id = 20`. المقارنة بـ = مش ==.',
            '**BETWEEN**: `WHERE salary BETWEEN 5000 AND 12000` والطرفين داخلين.',
            '**IN**: `WHERE department_id IN (20, 50)`.',
            '**LIKE**: `LIKE \'%a%\'` أي اسم فيه a، والشرطة `_` معناها حرف واحد فـ `\'__a%\'` الحرف التالت a.',
            '**IS NULL**: `WHERE manager_id IS NULL`. = NULL مش هتشتغل.',
            '**AND / OR / NOT**: لو خلطت AND مع OR حط أقواس.'
        ] },
        { t: 'h', x: '٤. ORDER BY: ترتبه إزاي' },
        { t: 'ul', items: [
            '`ORDER BY hire_date;` تصاعدي افتراضيًا.',
            '`ORDER BY salary DESC;` تنازلي.',
            '`ORDER BY department_id, salary DESC;` بالقسم، وجوه كل قسم بالمرتب من الأكبر.'
        ] },
        { t: 'h', x: '٥. فروق أوراكل و MySQL' },
        { t: 'table', head: ['في أوراكل', 'في MySQL'], rows: [
            ['`last_name||\', \'||job_id`', '`CONCAT(last_name, \', \', job_id)`'],
            ['`"Employee and Title"`', '`AS Employee_and_Title` أو backticks'],
            ['`hire_date LIKE \'%003\'`', '`YEAR(hire_date) = 2003`'],
            ['`DESCRIBE employees;`', 'شغالة زي ما هي']
        ] }
    ],
    questions: [
        { q: 'اعرض structure جدول employees.', a: 'DESCRIBE بيوريك الأعمدة وأنواعها والـ keys، ومش بيرجّع أي بيانات.', code: 'DESCRIBE employees;' },
        { q: 'اعرض كل الأعمدة في عمود واحد مفصول بفاصلة، واسم العمود THE_OUTPUT.', a: 'استخدم CONCAT_WS لأنه بيتخطى الـ NULL بدل ما يعمل فاصل زيادة.', code: "SELECT CONCAT_WS(',', employee_id, first_name, last_name, email, phone_number, hire_date, job_id, salary, commission_pct) AS THE_OUTPUT\nFROM employees;" },
        { q: 'اسم العائلة والمرتب لأي موظف مرتبه أكبر من ١٢٠٠٠.', a: 'بيرجّع ٥ موظفين: King و Kochhar و De Haan و Russell و Hartstein.', code: 'SELECT last_name, salary\nFROM employees\nWHERE salary > 12000;' },
        { q: 'اسم العائلة و department_id للموظف رقم ١٧٦.', a: 'Taylor، قسم 80.', code: 'SELECT last_name, department_id\nFROM employees\nWHERE employee_id = 176;' },
        { q: 'اسم العائلة و job_id و hire_date لـ Matos و Taylor، مرتبين تصاعدي بـ hire_date.', a: 'Taylor الأول (2006) وبعده Matos (2008).', code: "SELECT last_name, job_id, hire_date\nFROM employees\nWHERE last_name IN ('Matos','Taylor')\nORDER BY hire_date;" },
        { q: 'أسماء العائلات اللي فيها حرف a وحرف e مع بعض.', a: 'De Haan و Raphaely و Davies و Hartstein.', code: "SELECT last_name\nFROM employees\nWHERE last_name LIKE '%a%' AND last_name LIKE '%e%';" },
        { q: 'أسماء العائلات اللي الحرف التالت فيها a.', a: 'Sharma و Grant.', code: "SELECT last_name\nFROM employees\nWHERE last_name LIKE '__a%';" },
        { q: 'الموظفين اللي مش عندهم manager.', a: 'King بس.', code: 'SELECT last_name, job_id\nFROM employees\nWHERE manager_id IS NULL;' },
        { q: 'المرتب والعمولة لكل واحد بياخد عمولة، مرتب تنازلي وبعده العمولة.', a: '٦ موظفين، أولهم Russell بـ 14000.', code: 'SELECT last_name, salary, commission_pct\nFROM employees\nWHERE commission_pct IS NOT NULL\nORDER BY salary DESC, commission_pct DESC;' }
    ],
    sources: 'المبني عليه: Practice 1 (Basic Select) و Practice 2 (Restrict and Sort) من فولدر sections، مترجمين لصيغة MySQL.',
    prev: 'db-ch1-l2',
    next: 'db-sql-l2'
};

LESSONS['db-sql-l2'] = {
    subject: 'database', chapter: 'sql', chapterName: 'SQL عملي (قبل العملي)',
    title: 'الدرس ٤: Single Row و Group Functions',
    sub: 'SQL عملي · ٢ من ٣ · Practice 3 و Practice 5',
    intro: 'الدوال هي اللي بتخلي الـ SQL يحسب ويعدّل ويجمّع، مش بس يعرض. في الدرس ده نوعين: دوال بتشتغل على كل صف لوحده، ودوال بتجمع صفوف كتير في رقم واحد.',
    blocks: [
        { t: 'key', x: 'Single row function بتاخد صف واحد وترجّع قيمة واحدة لكل صف. Group function بتاخد مجموعة صفوف وترجّع قيمة واحدة للمجموعة كلها. أيوه، الاتنين بيتكتبوا في SELECT، والفرق في اللي بيتحسب.' },
        { t: 'h', x: '١. دوال النصوص' },
        { t: 'ul', items: [
            '`UPPER(\'ali\')` بترجّع ALI، و `LOWER(\'ALI\')` بترجّع ali.',
            '`CONCAT(first_name, \' \', last_name)` بتلزق النصوص ببعض.',
            '`SUBSTRING(last_name, 1, 1)` أول حرف، و `LENGTH(last_name)` عدد الحروف.',
            '`LPAD(salary, 15, \'$\')` بتوسّع النص لـ ١٥ حرف وتملأ اللي ناقص بـ $.',
            '`TRIM(\'  ali \')` بتشيل المسافات من الجناب.'
        ] },
        { t: 'note', tone: 'warn', title: 'INITCAP مش موجودة في MySQL', x: 'في أوراكل `INITCAP(last_name)` بتخلي أول حرف كابيتال. في MySQL اكتبها بنفسك: `CONCAT(UPPER(SUBSTRING(last_name,1,1)), LOWER(SUBSTRING(last_name,2)))`.' },
        { t: 'h', x: '٢. دوال الأرقام' },
        { t: 'ul', items: [
            '`ROUND(8763.4)` بترجّع 8763، و `ROUND(salary, 2)` بتقرب لرقمين عشريين.',
            '`TRUNCATE(8763.49, 1)` بتقطع من غير تقريب: 8763.4.',
            '`MOD(10, 3)` باقي القسمة = 1.',
            '`CEIL` و `FLOOR` لأعلى وأقل رقم صحيح.'
        ] },
        { t: 'h', x: '٣. دوال التواريخ' },
        { t: 'ul', items: [
            '`CURDATE()` تاريخ النهاردة، و `NOW()` التاريخ والوقت.',
            '`YEAR(hire_date)` السنة، و `EXTRACT(YEAR FROM hire_date)` نفس الحاجة.',
            '`TIMESTAMPDIFF(MONTH, hire_date, CURDATE())` عدد الشهور بين تاريخين.',
            '`DATEDIFF(\'2020-12-31\', \'2020-01-01\')` عدد الأيام = 365.',
            '`DATE_ADD(CURDATE(), INTERVAL 1 DAY)` بكرة.'
        ] },
        { t: 'note', tone: 'info', title: 'فرق مهم عن أوراكل', x: 'أوراكل فيها `SYSDATE` و `MONTHS_BETWEEN`، و MySQL فيها `CURDATE()` و `TIMESTAMPDIFF`. وفي أوراكل بتكتب `FROM dual` عشان تسأل من غير جدول، في MySQL مش محتاجها.' },
        { t: 'h', x: '٤. الـ NULL في الدوال' },
        { t: 'p', x: 'أي دالة بيتحطلها NULL بترجّع NULL، إلا الدوال اللي بتعوّض. عشان كده فيه `IFNULL(commission_pct, 0)` و `COALESCE(a, b, 0)` اللي بترجّع أول قيمة مش NULL.' },
        { t: 'h', x: '٥. دوال المجموعة (Group Functions)' },
        { t: 'ul', items: [
            '`COUNT(*)` عدد الصفوف، و `COUNT(manager_id)` عدد الصفوف اللي عندها مدير بس.',
            '`COUNT(DISTINCT job_id)` عدد الوظايف المختلفة.',
            '`SUM(salary)` و `AVG(salary)` و `MAX(salary)` و `MIN(salary)`.',
            '**كلهم بيتجاهلوا الـ NULL** ما عدا `COUNT(*)`.'
        ] },
        { t: 'p', x: 'على جداولك: `COUNT(*)` = ١٩، لكن `COUNT(manager_id)` = ١٨ لأن King مالوش مدير. و `COUNT(DISTINCT manager_id)` = ٥ لأن المديرين المختلفين خمسة بس. الفرق ده بيتسأل في الامتحان.' },
        { t: 'h', x: '٦. GROUP BY و HAVING' },
        { t: 'p', x: 'لما تحط `GROUP BY job_id`، الجدول بيتقسم مجموعات حسب الوظيفة، وكل دالة مجموعة بتتحسب جوه كل مجموعة لوحدها. والشرط على المجموعة نفسها بيتكتب في `HAVING` مش في `WHERE`.' },
        { t: 'code', x: "SELECT job_id, COUNT(*) AS emp_count, ROUND(AVG(salary)) AS avg_salary\nFROM employees\nWHERE manager_id IS NOT NULL\nGROUP BY job_id\nHAVING COUNT(*) > 1\nORDER BY avg_salary DESC;" },
        { t: 'note', tone: 'warn', title: 'ترتيب التنفيذ', x: 'FROM ثم WHERE ثم GROUP BY ثم HAVING ثم SELECT ثم ORDER BY. يعني الـ WHERE بيشيل صفوف قبل التجميع، والـ HAVING بيشيل مجموعات بعد التجميع.' }
    ],
    practical: [
        { t: 'h', x: 'شغّل دول وشوف الفرق بعينك' },
        { t: 'code', x: "SELECT last_name,\n       CONCAT(UPPER(SUBSTRING(last_name,1,1)), LOWER(SUBSTRING(last_name,2))) AS nice_name,\n       LENGTH(last_name) AS len\nFROM employees\nWHERE last_name LIKE 'J%' OR last_name LIKE 'M%' OR last_name LIKE 'A%'\nORDER BY last_name;" },
        { t: 'code', x: "SELECT last_name, hire_date,\n       TIMESTAMPDIFF(MONTH, hire_date, CURDATE()) AS months_worked\nFROM employees\nORDER BY months_worked;" },
        { t: 'code', x: "SELECT COUNT(*) AS rows_all,\n       COUNT(manager_id) AS with_manager,\n       COUNT(DISTINCT manager_id) AS different_managers,\n       ROUND(MAX(salary)) AS max_sal,\n       ROUND(MIN(salary)) AS min_sal,\n       ROUND(SUM(salary)) AS total,\n       ROUND(AVG(salary)) AS average\nFROM employees;" },
        { t: 'ul', items: [
            'الاستعلام الأول: كل صف بيفضل صف، بس النص بيتغيّر. دي single row function.',
            'التاني: بيحسب لكل موظف عدد الشهور اللي اشتغلها لحد النهاردة، ورقمك هيختلف عن أي حد تاني لأن CURDATE بتتغير.',
            'التالت: صف واحد بس في النتيجة، فيه سبع أرقام. دي group functions.'
        ] }
    ],
    questions: [
        { q: 'اعرض تاريخ النهاردة في عمود اسمه Date.', a: 'في MySQL مفيش FROM dual، بتسأل على طول. (في أوراكل: SELECT SYSDATE FROM dual;)', code: 'SELECT CURDATE() AS Date;' },
        { q: 'اعرض last_name بأول حرف كابيتال والباقي سمول، وطوله، لكل واحد اسمه بيبدأ بـ J أو A أو M، مرتب بالأسماء.', a: '٣ صفوف: Johnson طوله 7، Matos طوله 5، Mourgos طوله 7.', code: "SELECT CONCAT(UPPER(SUBSTRING(last_name,1,1)), LOWER(SUBSTRING(last_name,2))) AS Name,\n       LENGTH(last_name) AS Length\nFROM employees\nWHERE last_name LIKE 'J%' OR last_name LIKE 'A%' OR last_name LIKE 'M%'\nORDER BY last_name;" },
        { q: 'اعرض last_name والراتب مبطّن لـ ١٥ حرف بـ $.', a: 'LPAD بتحط $ على الشمال لحد ما الطول يبقى ١٥. مثال: King بيطلع $$$$$$$24000.00.', code: "SELECT last_name, LPAD(salary, 15, '$') AS SALARY\nFROM employees;" },
        { q: 'لكل موظف: last_name وعدد الشهور من تاريخ التعيين لحد النهاردة، مقرّب لرقم صحيح، مرتب بعدد الشهور.', a: 'MONTHS_BETWEEN في أوراكل = TIMESTAMPDIFF(MONTH, ...) في MySQL. أرقامك هتختلف عن أي حد لأنها بتتحسب من تاريخ النهاردة.', code: 'SELECT last_name,\n       ROUND(TIMESTAMPDIFF(MONTH, hire_date, CURDATE())) AS MONTHS_WORKED\nFROM employees\nORDER BY MONTHS_WORKED;' },
        { q: 'اعرض employee_id و last_name و salary وراتب بعد زيادة 15.5% كرقم صحيح.', a: 'بنضرب في 1.155 ونقرّب. King: 24000 يبقى 27720.', code: 'SELECT employee_id, last_name, salary,\n       ROUND(salary * 1.155) AS New_Salary\nFROM employees;' },
        { q: 'جملة واحدة لكل موظف بالشكل: <الاسم> earns <الراتب> monthly but wants <٣ أضعاف الراتب>.', a: 'بنستخدم CONCAT بدل || بتاعة أوراكل. الأرقام بتتحول لنص لوحدها.', code: "SELECT CONCAT(last_name, ' earns ', salary, ' monthly but wants ', salary * 3) AS Dream_Salaries\nFROM employees;" },
        { q: 'استخرج سنة التعيين لكل موظف في قسم 80.', a: '٥ صفوف: Russell 2004، Taylor 2006، Livingston 2006، Johnson 2008، Zlotkey 2008.', code: 'SELECT last_name, YEAR(hire_date) AS hire_year\nFROM employees\nWHERE department_id = 80;' },
        { q: 'أعلى وأقل ومجموع ومتوسط الراتب لكل الموظفين، بأرقام صحيحة وبالعناوين Maximum و Minimum و Sum و Average.', a: 'النتيجة صف واحد: 24000 و 2500 و 166500 و 8763.', code: 'SELECT ROUND(MAX(salary)) AS Maximum,\n       ROUND(MIN(salary)) AS Minimum,\n       ROUND(SUM(salary)) AS Sum,\n       ROUND(AVG(salary)) AS Average\nFROM employees;' },
        { q: 'أقل وأعلى ومجموع ومتوسط الراتب لكل نوع وظيفة، وعدد الموظفين في كل وظيفة.', a: '١٠ وظايف مختلفة. أعلى متوسط SA_MAN = 12250، وأقل متوسط ST_CLERK = 2980.', code: 'SELECT job_id, COUNT(*) AS emp_count,\n       ROUND(MIN(salary)) AS Minimum, ROUND(MAX(salary)) AS Maximum,\n       ROUND(SUM(salary)) AS Sum, ROUND(AVG(salary)) AS Average\nFROM employees\nGROUP BY job_id\nORDER BY job_id;' },
        { q: 'عدد المديرين من غير ما تعرض أسماءهم، وعدد المديرين المختلفين.', a: 'COUNT(manager_id) = 18 (عدد الموظفين اللي ليهم مدير)، و COUNT(DISTINCT manager_id) = 5 (عدد الأشخاص المختلفين اللي بيديروا). الفرق ده بيلخبط الناس في الامتحان.', code: 'SELECT COUNT(manager_id) AS Number_of_Managers,\n       COUNT(DISTINCT manager_id) AS Different_Managers\nFROM employees;' },
        { q: 'الفرق بين أعلى وأقل راتب باسم DIFFERENCE.', a: '24000 − 2500 = 21500.', code: 'SELECT MAX(salary) - MIN(salary) AS DIFFERENCE\nFROM employees;' },
        { q: 'لكل مدير: أقل راتب عنده، مع استبعاد اللي مالهمش مدير، واستبعاد المجموعات اللي أقل راتب فيها 6000 أو أقل، مرتب تنازلي.', a: 'النتيجة صف واحد بس: المدير 149 وأقل راتب عنده 6200. المدير 100 أقل راتب عنده 5800 فبيتشال، والمدير 201 عنده 6000 بالظبط فبيتشال برضه لأن الشرط أكبر من مش أكبر من أو يساوي.', code: 'SELECT manager_id, MIN(salary) AS min_salary\nFROM employees\nWHERE manager_id IS NOT NULL\nGROUP BY manager_id\nHAVING MIN(salary) > 6000\nORDER BY min_salary DESC;' },
        { q: 'عدد الموظفين اللي اتوظفوا في 2000 و 2003 و 2005 و 2007، كل سنة في عمود.', a: 'النتيجة: 0 و 2 و 2 و 2. الطريقة دي اسمها matrix query، وبتتعمل بـ SUM مع CASE.', code: "SELECT SUM(CASE WHEN YEAR(hire_date)=2000 THEN 1 ELSE 0 END) AS y2000,\n       SUM(CASE WHEN YEAR(hire_date)=2003 THEN 1 ELSE 0 END) AS y2003,\n       SUM(CASE WHEN YEAR(hire_date)=2005 THEN 1 ELSE 0 END) AS y2005,\n       SUM(CASE WHEN YEAR(hire_date)=2007 THEN 1 ELSE 0 END) AS y2007\nFROM employees;" },
        { q: 'matrix query: لكل وظيفة، مجموع الرواتب في الأقسام 20 و 50 و 80 و 90.', a: 'كل وظيفة في صف، وأربع أعمدة للأقسام. الوظيفة اللي ملهاش حد في قسم بيطلع 0 لأنه ELSE 0. مثال: ST_CLERK عندها 14900 في قسم 50 بس.', code: 'SELECT job_id,\n       SUM(CASE WHEN department_id=20 THEN salary ELSE 0 END) AS d20,\n       SUM(CASE WHEN department_id=50 THEN salary ELSE 0 END) AS d50,\n       SUM(CASE WHEN department_id=80 THEN salary ELSE 0 END) AS d80,\n       SUM(CASE WHEN department_id=90 THEN salary ELSE 0 END) AS d90\nFROM employees\nGROUP BY job_id\nORDER BY job_id;' },
        { q: 'صح أم خطأ: دوال المجموعة بتحسب الـ NULL.', a: 'خطأ. كل دوال المجموعة بتتجاهل الـ NULL ما عدا COUNT(*). عشان كده AVG(salary) بتقسم على عدد اللي عندهم راتب بس.' },
        { q: 'صح أم خطأ: الـ WHERE بتحدد الصفوف قبل التجميع.', a: 'صح. الـ WHERE بتشيل صفوف قبل ما GROUP BY تقسم، والـ HAVING بتشيل مجموعات بعد التجميع.' }
    ],
    sources: 'المبني عليه: Practice 3 (Single Row Function) و Practice 5 (Group Function) من فولدر sections، مترجمين لصيغة MySQL. الأرقام في الإجابات محسوبة على نفس الجداول اللي في الدرس ٣.',
    prev: 'db-sql-l1',
    next: 'db-sql-l3'
};

LESSONS['db-sql-l3'] = {
    subject: 'database', chapter: 'sql', chapterName: 'SQL عملي (قبل العملي)',
    title: 'الدرس ٥: Join و Subquery',
    sub: 'SQL عملي · ٣ من ٣ · Practice 6 و Practice 7',
    intro: 'آخر درس في مسار الـ SQL اللي قبل العملي. لحد دلوقتي كل استعلام كان على جدول واحد. هنا هتسأل من جدولين وتلاتة، وبعدين تسأل بسؤال جوه سؤال. ده اللي بيطلع في العملي أكتر من أي حاجة تانية.',
    blocks: [
        { t: 'key', x: 'الـ JOIN بيلزق جدولين على عمود مشترك. الـ Subquery بتحط نتيجة استعلام جوه استعلام تاني. الاتنين بيحلوا نفس نوع المشكلة: بياناتك متوزعة على أكتر من جدول، وعايزها في صف واحد.' },
        { t: 'h', x: '١. ليه محتاجين JOIN أصلاً' },
        { t: 'p', x: 'في جدول employees عندك department_id رقم بس. عايز اسم القسم؟ مش موجود هناك، هو في جدول departments. الحل: تجيب الجدولين مع بعض وتوصلهم على العمود المشترك.' },
        { t: 'h', x: '٢. INNER JOIN' },
        { t: 'code', x: "SELECT e.last_name, d.department_id, d.department_name\nFROM employees e\nJOIN departments d ON e.department_id = d.department_id;" },
        { t: 'ul', items: [
            '`e` و `d` أسماء قصيرة (aliases) للجدولين، عشان تكتب `e.last_name` بدل اسم الجدول الكامل.',
            '`ON` بيقول الربط بينهم إزاي. لو نسيته، كل صف هيتكرر مع كل صف في التاني (ده اسمه Cartesian product).',
            '`JOIN` لوحدها معناها INNER JOIN: الصفوف اللي ليها تطابق بس. الموظف Grant عنده department_id فاضي، فهو مش هيظهر. عشان كده النتيجة ١٨ صف مش ١٩.'
        ] },
        { t: 'note', tone: 'warn', title: 'عشان تشوف الكل استخدم LEFT JOIN', x: '`LEFT JOIN` بيرجّع كل صفوف الجدول الشمال ولو مفيش تطابق، وبيسيب NULL في الناحية التانية. ده اللي هيوريك Grant بقسم فاضي.' },
        { t: 'h', x: '٣. Self join: الموظف ومديره' },
        { t: 'p', x: 'المدير نفسه موظف في نفس الجدول. عشان كده بندي الجدول اسمين مختلفين ونوصّلهم ببعض: `w` للموظف و `m` للمدير.' },
        { t: 'code', x: "SELECT w.last_name AS Employee, w.employee_id AS Emp_id,\n       m.last_name AS Manager,  m.employee_id AS Mgr_id\nFROM employees w\nLEFT JOIN employees m ON w.manager_id = m.employee_id\nORDER BY w.employee_id;" },
        { t: 'h', x: '٤. Subquery: سؤال جوه سؤال' },
        { t: 'ul', items: [
            '**Single row subquery**: بترجّع قيمة واحدة، وبتتقارن بـ `=` أو `>` أو `<`. مثال: `WHERE salary > (SELECT AVG(salary) FROM employees)`.',
            '**Multi row subquery**: بترجّع عمود قيم، وبتتقارن بـ `IN` أو `ANY`. مثال: `WHERE department_id IN (SELECT department_id FROM departments WHERE location_id = 1700)`.',
            '**الاستعلام اللي جوه بيتنفذ الأول**، ونتيجته بتتحط في الاستعلام الكبير.'
        ] },
        { t: 'note', tone: 'info', title: 'IN و ANY', x: 'في MySQL `= ANY (subquery)` هي نفسها `IN (subquery)`. لو لقيت `= ANY` في حل أوراكل، اكتبها `IN` وهي هتشتغل.' }
    ],
    practical: [
        { t: 'h', x: 'زوّد الجداول الناقصة عندك' },
        { t: 'p', x: 'التمارين دي محتاجة jobs و locations و countries، وعمود location_id في departments. شغّل ده مرة واحدة على نفس قاعدة hr من الدرس ٣.' },
        { t: 'code', x: "USE hr;\n\nALTER TABLE departments ADD COLUMN location_id INT;\n\nCREATE TABLE countries (\n  country_id   VARCHAR(2) PRIMARY KEY,\n  country_name VARCHAR(40)\n);\n\nCREATE TABLE locations (\n  location_id    INT PRIMARY KEY,\n  street_address VARCHAR(40),\n  city           VARCHAR(30),\n  state_province VARCHAR(25),\n  country_id     VARCHAR(2),\n  FOREIGN KEY (country_id) REFERENCES countries(country_id)\n);\n\nCREATE TABLE jobs (\n  job_id    VARCHAR(10) PRIMARY KEY,\n  job_title VARCHAR(35)\n);\n\nINSERT INTO countries VALUES\n  ('CA','Canada'),('EG','Egypt'),('US','United States of America');\n\nINSERT INTO locations VALUES\n  (1700,'2004 Charade Rd','Toronto','ON','CA'),\n  (1800,'12 Nile St','Cairo','GZ','EG'),\n  (1400,'2014 Jabberwocky Rd','Seattle','WA','US');\n\nINSERT INTO jobs VALUES\n  ('AD_PRES','President'),('AD_VP','Administration Vice President'),\n  ('MK_MAN','Marketing Manager'),('MK_REP','Marketing Representative'),\n  ('PU_MAN','Purchasing Manager'),('PU_CLERK','Purchasing Clerk'),\n  ('SA_MAN','Sales Manager'),('SA_REP','Sales Representative'),\n  ('ST_MAN','Stock Manager'),('ST_CLERK','Stock Clerk');\n\nUPDATE departments SET location_id = 1700 WHERE department_id IN (10,80,90);\nUPDATE departments SET location_id = 1800 WHERE department_id = 20;\nUPDATE departments SET location_id = 1400 WHERE department_id IN (30,50);" },
        { t: 'code', x: "SELECT e.last_name, e.salary, d.department_name, l.city, c.country_name\nFROM employees e\nJOIN departments d ON e.department_id = d.department_id\nJOIN locations   l ON d.location_id   = l.location_id\nJOIN countries   c ON l.country_id    = c.country_id\nORDER BY e.last_name;" },
        { t: 'note', tone: 'info', title: 'لو ظهرلك خطأ في الـ ALTER', x: 'معناه إن العمود location_id موجود عندك بالفعل. تجاهل الخطأ وكمّل من CREATE TABLE اللي بعده.' }
    ],
    questions: [
        { q: 'اعرض last_name و department_id و department_name لكل الموظفين.', a: '١٨ صف، مش ١٩، لأن Grant مالوش قسم فـ INNER JOIN بيرميه. لو عايزه استخدم LEFT JOIN.', code: 'SELECT e.last_name, d.department_id, d.department_name\nFROM employees e\nJOIN departments d ON e.department_id = d.department_id;' },
        { q: 'اعرض عنوان كل قسم من locations و countries بـ NATURAL JOIN: location_id و street_address و city و state_province و country_name.', a: 'NATURAL JOIN بيربط لوحده على العمود اللي بنفس الاسم في الجدولين، وهنا country_id. النتيجة ٣ صفوف.', code: 'SELECT location_id, street_address, city, state_province, country_name\nFROM locations NATURAL JOIN countries;' },
        { q: 'اعرض last_name و job_id و department_id و department_name لكل الموظفين اللي شغالين في Toronto.', a: '٨ صفوف: تلاتة في Executive وخمسة في Sales. لاحظ إننا محتاجين ٣ جداول عشان نوصل للمدينة.', code: "SELECT e.last_name, e.job_id, d.department_id, d.department_name\nFROM employees e\nJOIN departments d ON e.department_id = d.department_id\nJOIN locations   l ON d.location_id   = l.location_id\nWHERE LOWER(l.city) = 'toronto';" },
        { q: 'اعرض last_name و employee_id لكل موظف مع last_name و employee_id مديره، بالأسماء Employee و Emp_id و Manager و Mgr_id.', a: 'ده self join: الجدول بيتفتح مرتين. King هيطلع Manager فاضي لأنه مالوش مدير.', code: 'SELECT w.last_name AS Employee, w.employee_id AS Emp_id,\n       m.last_name AS Manager,  m.employee_id AS Mgr_id\nFROM employees w\nJOIN employees m ON w.manager_id = m.employee_id;' },
        { q: 'عدّل الاستعلام اللي قبله عشان يظهر كل الموظفين بما فيهم King، مرتبين برقم الموظف.', a: 'غيّر JOIN لـ LEFT JOIN. النتيجة ١٩ صف، و King هو اللي Manager عنده NULL.', code: 'SELECT w.last_name AS Employee, w.employee_id AS Emp_id,\n       m.last_name AS Manager,  m.employee_id AS Mgr_id\nFROM employees w\nLEFT JOIN employees m ON w.manager_id = m.employee_id\nORDER BY w.employee_id;' },
        { q: 'اعرض last_name و job_title و department_name و salary لكل الموظفين.', a: '٣ جداول: employees و departments و jobs. ١٨ صف.', code: 'SELECT e.last_name, j.job_title, d.department_name, e.salary\nFROM employees e\nJOIN departments d ON e.department_id = d.department_id\nJOIN jobs        j ON e.job_id        = j.job_id\nORDER BY e.last_name;' },
        { q: 'اعرض last_name و hire_date لكل موظف في نفس قسم Zlotkey، من غير Zlotkey نفسه.', a: '٤ صفوف: Russell و Taylor و Livingston و Johnson. الـ subquery جابت قسم 80، والاستعلام الكبير سأل عليه.', code: "SELECT last_name, hire_date\nFROM employees\nWHERE department_id = (SELECT department_id FROM employees WHERE last_name = 'Zlotkey')\n  AND last_name <> 'Zlotkey';" },
        { q: 'اعرض employee_id و last_name و salary لكل اللي بياخدوا أكتر من متوسط الرواتب، مرتبين تصاعدي بالراتب.', a: 'المتوسط 8763، فالنتيجة ٧ صفوف أولهم Zlotkey 10500 وآخرهم King 24000.', code: 'SELECT employee_id, last_name, salary\nFROM employees\nWHERE salary > (SELECT AVG(salary) FROM employees)\nORDER BY salary;' },
        { q: 'اعرض employee_id و last_name لكل الموظفين اللي شغالين في قسم فيه أي موظف اسمه فيه حرف u.', a: 'الأسماء اللي فيها u هي Mourgos و Russell، فأقسام 50 و 80. النتيجة ١١ صف.', code: "SELECT employee_id, last_name\nFROM employees\nWHERE department_id IN (SELECT department_id FROM employees WHERE last_name LIKE '%u%');" },
        { q: 'اعرض last_name و department_id و job_id لكل الموظفين اللي قسمهم في location_id = 1700.', a: '٨ صفوف (أقسام 80 و 90 اللي في تورونتو).', code: 'SELECT last_name, department_id, job_id\nFROM employees\nWHERE department_id IN (SELECT department_id FROM departments WHERE location_id = 1700);' },
        { q: 'اعرض last_name و salary لكل اللي بيشتغلوا تحت King.', a: '٧ صفوف. الـ subquery جابت employee_id بتاع King وهو 100، والاستعلام الكبير دوّر على manager_id = 100.', code: "SELECT last_name, salary\nFROM employees\nWHERE manager_id IN (SELECT employee_id FROM employees WHERE last_name = 'King');" },
        { q: 'اعرض department_id و last_name و job_id لكل الموظفين في قسم Executive.', a: '٣ صفوف: King و Kochhar و De Haan.', code: "SELECT department_id, last_name, job_id\nFROM employees\nWHERE department_id IN (SELECT department_id FROM departments WHERE department_name = 'Executive');" },
        { q: 'اعرض employee_id و last_name و salary لكل اللي بياخدوا أكتر من المتوسط وشغالين في قسم فيه موظف اسمه فيه u.', a: 'صفين بس: Russell 14000 و Zlotkey 10500. الشرطين مع بعض بيقللوا النتيجة جداً، وده طبيعي.', code: "SELECT employee_id, last_name, salary\nFROM employees\nWHERE salary > (SELECT AVG(salary) FROM employees)\n  AND department_id IN (SELECT department_id FROM employees WHERE last_name LIKE '%u%');" },
        { q: 'اعرض last_name و hire_date لكل اللي اتوظفوا بعد Davies.', a: 'صفين: Sharma (2009-06-02) و Rajs (2009-10-17). Davies اتوظف 2009-01-29.', code: "SELECT last_name, hire_date\nFROM employees\nWHERE hire_date > (SELECT hire_date FROM employees WHERE last_name = 'Davies');" }
    ],
    sources: 'المبني عليه: Practice 6 (Join) و Practice 7 (Sub Query) من فولدر sections، مترجمين لصيغة MySQL. كل الإجابات اتشغلت واتأكدت على نفس البيانات. بكده مسار الـ SQL العملي خلص، والرجوع للكتاب من Chapter 2.',
    prev: 'db-sql-l2'
};

LESSONS['db-ch2-l1'] = {
    subject: 'database', chapter: 'ch2', chapterName: 'Chapter 2: Relational Model',
    title: 'الدرس ٦: الـ Relational Model',
    sub: 'Database · Chapter 2 · الجزء الأول',
    intro: 'رجعنا للكتاب. Chapter 2 هو أهم شابتر في المادة لأنه الأساس اللي كل حاجة بعده بتتبني عليه: الجداول، الـ keys، والـ constraints. في الجزء ده هنفهم يعني إيه relation بالظبط، والفرق بين الـ schema والـ instance، والـ views.',
    blocks: [
        { t: 'key', x: 'الـ relation هي الجدول. الـ schema بتاعها هو الأعمدة وأنواعها، والـ instance هو الصفوف اللي جواها دلوقتي. الـ degree عدد الأعمدة، والـ cardinality عدد الصفوف.' },
        { t: 'h', x: '١. يعني إيه Relation' },
        { t: 'p', x: 'الـ relational database مبنية على الـ relational data model، وهو النموذج الأساسي في كل التطبيقات التجارية لحد النهاردة. الوحدة الأساسية فيه اسمها **relation**، ولو شلنا التخويف كله فهي **جدول** من الصفوف اللي اسمها tuples.' },
        { t: 'p', x: 'كل relation ليها حاجتين: **relation schema** (الوصف) و **relation instance** (البيانات نفسها). الـ schema بتحدد اسم الجدول واسم كل عمود ونوعه والـ domain بتاعه. الـ domain هو مجموعة القيم المسموحة، زي domain اسمه string ومجموعة قيمه كل النصوص.' },
        { t: 'code', x: 'Students (sid: string, name: string, login: string, age: integer, gpa: real)' },
        { t: 'p', x: 'الـ schema دي بتقول: عندنا جدول اسمه Students، فيه خمس أعمدة، وكل عمود نوعه وdomain بتاعه. لو حطينا فيه ٦ صفوف، بقى الـ instance بتاعه ٦ صفوف.' },
        { t: 'h', x: '٢. Degree و Cardinality و قواعد لازم تحفظها' },
        { t: 'ul', items: [
            '**Degree**: عدد الأعمدة (الحقول) في الجدول. جدول Students درجته ٥.',
            '**Cardinality**: عدد الصفوف (الـ tuples) في الـ instance. لو فيه ٦ طلبة، الـ cardinality = ٦.',
            '**مفيش صفين متطابقين**: الـ relation معرّفة كمجموعة من الصفوف المختلفة، فالتكرار ممنوع.',
            '**الترتيب مش مهم**: الجدول مجموعة، فترتيب الصفوف ملوش معنى.'
        ] },
        { t: 'note', tone: 'warn', title: 'سؤال بيتكرر', x: 'الـ degree بتاعة الـ schema، والـ cardinality بتاعة الـ instance. الـ degree مبتتغيرش لما تضيف صفوف، لكن الـ cardinality بتزيد. لو زوّدت عمود، الدرجة بتزيد.' },
        { t: 'h', x: '٣. الـ Relational Database Schema' },
        { t: 'p', x: 'الـ database كلها عبارة عن مجموعة من الـ relations. وفي مثال الجامعة، الـ entities (طلبة، دكاترة، أقسام، مواد، قاعات) والعلاقات بينها (تسجيل، تدريس، جدولة) كلهم بيتحولوا لـ relations:' },
        { t: 'code', x: 'Students (sid: string, name: string, login: string, age: integer, gpa: real)\nFaculties (fid: string, fname: string, sal: real)\nDepartments (dept_name: string, building: string, budget: real)\nCourses (cid: string, cname: string, credits: integer)\nRooms (rno: integer, address: string, capacity: integer)\nEnrolled (studid: string, cid: string, grade: string)\nTeaches (fid: string, cid: string)\nMeets_In (cid: string, rno: integer, fname: string)' },
        { t: 'p', x: 'خد بالك من Enrolled و Teaches: دول مش entities، دول علاقات، وبرضه بقوا جداول. أي علاقة many-to-many بين كيانين لازم تبقى جدول لوحدها.' },
        { t: 'h', x: '٤. الـ Physical Schema' },
        { t: 'p', x: 'في أي RDBMS، الـ conceptual level هو الـ relational database schema. لكن الـ physical schema بيوصف إزاي البيانات دي متخزنة فعلاً على الديسك.' },
        { t: 'ul', items: [
            '**تنظيم الملفات**: تخزين الجداول كملفات records مش مرتبة، أو كصفحات.',
            '**الـ indexes**: بنايات إضافية بتسرّع البحث، بتتعمل على أعمدة معينة زي أول عمود في Students أو عمود sal في Faculties.',
            '**القرار بيتاخد على أساس البيانات بتتقرأ إزاي**: عشان كده الفهرس بيتحط على العمود اللي بتسأل بيه كتير.'
        ] },
        { t: 'h', x: '٥. External Schema و Views' },
        { t: 'p', x: 'أي database ليها **conceptual schema واحدة** و **physical schema واحدة**، لكن ممكن يكون ليها **أكتر من external schema**، كل واحدة معمولة لمجموعة مستخدمين معينة. الـ external schema بتتكوّن من views و relations من الـ conceptual schema.' },
        { t: 'p', x: 'الـ **view** هي relation من ناحية الشكل، لكن صفوفها **مش متخزنة**. بتتحسب وقت الطلب من تعريفها. مثال من الكتاب: view اسمها Courseinfo فيها cid و fname و enrollment، عشان الطالب يشوف اسم الدكتور وعدد المسجلين من غير ما يشوف الجداول الأصلية.' },
        { t: 'code', x: "CREATE VIEW Courseinfo AS\nSELECT c.cid, f.fname, COUNT(e.studid) AS enrollment\nFROM Courses c\nJOIN Teaches f ON c.cid = f.cid\nLEFT JOIN Enrolled e ON c.cid = e.cid\nGROUP BY c.cid, f.fname;" },
        { t: 'note', tone: 'info', title: 'ليه مش بنخزن الـ view؟', x: 'لأنها بتتحسب من جداول موجودة أصلاً، فتخزينها تكرار (redundancy) بياخد مساحة، والأخطر إنه بيعمل تناقض: تسجل طالب في Enrolled وما تحدّثش الـ enrollment في الـ view، فتبقى البيانات غلط. عشان كده بتتحسب دايمًا من الأصل.' }
    ],
    practical: [
        { t: 'h', x: 'اعمل الجدول والـ view بإيدك' },
        { t: 'code', x: "USE university;\n\nCREATE TABLE students2 (\n  sid   VARCHAR(10) PRIMARY KEY,\n  name  VARCHAR(40) NOT NULL,\n  login VARCHAR(40),\n  age   INT,\n  gpa   DECIMAL(3,2)\n);\n\nINSERT INTO students2 VALUES\n  (53666,'Jones','jones@cs',18,3.40),\n  (53688,'Smith','smith@ee',18,3.20),\n  (53650,'Smith','smith@math',19,3.80);\n\nCREATE VIEW students_names AS\n  SELECT sid, name FROM students2;\n\nSELECT * FROM students2;\nSELECT * FROM students_names;" },
        { t: 'ul', items: [
            'الجدول ده درجته ٥ (خمس أعمدة) و cardinality بتاعته ٣ (تلات صفوف).',
            'الـ view مش بتخزن حاجة: لو ضفت طالب في students2، هيظهر فيها على طول.',
            'جرّب `DESCRIBE students2;` وشوف الأنواع، دي الـ schema بتاعتك.'
        ] }
    ],
    questions: [
        { q: 'عرّف الـ relation والـ relation schema والـ relation instance.', a: 'الـ relation هي جدول الصفوف (tuples). الـ schema بتحدد اسم الجدول واسم كل عمود ونوعه والـ domain بتاعه. الـ instance هي الصفوف الموجودة فعلاً في لحظة معينة.' },
        { q: 'يعني إيه domain؟ وادّي مثال من جدول Students.', a: 'الـ domain هو مجموعة القيم المسموحة للعمود. العمود age الـ domain بتاعه integer، والعمود gpa الـ domain بتاعه real (أرقام عشرية).' },
        { q: 'إيه الفرق بين degree و cardinality؟ ولو ضفت صف جديد، أنهي واحد بيتغير؟', a: 'الـ degree عدد الأعمدة، والـ cardinality عدد الصفوف. لما تضيف صف، الـ cardinality هي اللي بتزيد والـ degree ثابتة.' },
        { q: 'ليه مفيش صفين متطابقين في أي relation؟ وليه ترتيب الصفوف مش مهم؟', a: 'لأن الـ relation معرّفة رياضيًا كمجموعة (set) من الصفوف المختلفة، والمجموعة مفيهاش تكرار ومفيهاش ترتيب. عشان كده مفيش صفين زي بعض، والترتيب ملوش معنى.' },
        { q: 'الـ database بتاعة الجامعة فيها entities و relationships. ادّي مثال لكل نوع، وقول أنهي بقى جدول.', a: 'الـ entities: Students و Courses و Faculties. الـ relationships: Enrolled (طالب سجّل في مادة) و Teaches (دكتور بيدرّس مادة). الاتنين بقوا جداول في الـ relational schema، لأن كل مجموعة علاقات بتتحول لـ relation.' },
        { q: 'إيه الفرق بين الـ conceptual schema والـ physical schema؟', a: 'الـ conceptual هو الـ relational database schema نفسها: الجداول والأعمدة والعلاقات. الـ physical بيوصف التخزين الفعلي على الديسك: تنظيم الملفات والـ indexes.' },
        { q: 'كام conceptual schema و physical schema و external schema ممكن يكون في database واحدة؟', a: 'conceptual واحدة، و physical واحدة، لكن external schemas ممكن يكونوا كتير، كل واحد معمول لمجموعة مستخدمين.' },
        { q: 'يعني إيه view؟ وليه بنعملها بدل ما نخزن الجدول نفسه؟', a: 'الـ view relation شكلها زي جدول لكن صفوفها مش متخزنة، بتتحسب من تعريفها. بنعملها عشان ندي كل مستخدم الجزء اللي يخصه، ومن غير تكرار ياخد مساحة ويعمل تناقض في البيانات.' }
    ],
    sources: 'المصادر: كتاب Database I، Chapter 2، ص٣٨-٤٣.',
    prev: 'db-sql-l3',
    next: 'db-ch2-l2'
};

LESSONS['db-ch2-l2'] = {
    subject: 'database', chapter: 'ch2', chapterName: 'Chapter 2: Relational Model',
    title: 'الدرس ٧: Integrity Constraints و Keys',
    sub: 'Database · Chapter 2 · الجزء الثاني',
    intro: 'ده الجزء اللي بيتسأل عنه في كل امتحان تقريبًا: الـ constraints وأنواع الـ keys. الفكرة كلها إن الـ DBMS مش بس بيخزن، هو بيرفض أي بيانات تخالف قواعدك.',
    blocks: [
        { t: 'key', x: 'الـ integrity constraint شرط على الـ schema، والـ DBMS بيرفض أي تعديل يخالفه. أهم تلاتة: domain، primary key، foreign key.' },
        { t: 'h', x: '١. يعني إيه Integrity Constraint' },
        { t: 'p', x: 'الـ integrity constraints شروط بتتحدد على الـ database schema وبتحدد البيانات اللي ممكن تتخزن. أي instance بيحقق كل الشروط دي اسمه **legal instance**، والـ RDBMS بيسمح بالـ legal instances بس.' },
        { t: 'h', x: '٢. Domain Constraint' },
        { t: 'p', x: 'القيمة اللي بتظهر في أي عمود لازم تكون من الـ domain المرتبط بالعمود ده. لو gpa نوعه real والـ domain من ٠ لـ ٤، فكتابة 5 أو \'A\' مخالفة.' },
        { t: 'code', x: 'gpa REAL NOT NULL CHECK (gpa >= 0 AND gpa <= 4)' },
        { t: 'h', x: '٣. الـ Keys: من candidate لـ primary' },
        { t: 'p', x: 'الـ key constraint بتقول إن مجموعة معينة من الحقول هي **أصغر** مجموعة بتميز الصف بشكل فريد. المجموعة دي اسمها **candidate key**، والعلاقة ممكن يكون فيها أكتر من candidate key، والمصمم بيختار واحدة منهم تبقى **primary key**.' },
        { t: 'ul', items: [
            '**الشرط الأول**: مفيش صفين مختلفين ليهم نفس القيم في كل حقول الـ key.',
            '**الشرط التاني**: مفيش مجموعة جزئية من الـ key بتميز الصف لوحدها (يعني الـ key minimal).',
            '**Super key**: أي مجموعة حقول بتحتوي على candidate key. مثال: (sid) key، و (sid, name) super key لأنها أكبر من اللازم.',
            '**Primary key**: الـ candidate key اللي اختارها المصمم، وهي اللي الـ FK بيتشاور عليها.'
        ] },
        { t: 'note', tone: 'warn', title: 'خصائص الـ Primary Key', x: '١) كل relation لازم يكون ليها primary key. ٢) الـ primary key مستحيل تكون NULL. ٣) لازم تكون ثابتة تقريبًا (dataless): عنوان الشخص مينفعش يبقى key لأنه بيتغير، لكن الرقم القومي مينفعش يتغير. ٤) مينفعش تتعدل كل شوية.' },
        { t: 'h', x: '٤. Foreign Key و Referential Integrity' },
        { t: 'p', x: 'لو عندك Enrolled(studid, cid, grade)، الـ studid لازم يكون موجود في Students كـ sid. الـ studid هنا **foreign key** بيشاور على Students.' },
        { t: 'ul', items: [
            'الـ FK في الجدول اللي بيشاور لازم يطابق **الـ primary key** في الجدول اللي بيتشاور عليه.',
            'لازم نفس عدد الأعمدة وأنواع متوافقة، لكن الأسماء ممكن تختلف.',
            'ممكن يكون فيه طلبة مش مسجلين في أي مادة (مش كل صف في Students لازم يظهر في Enrolled)، لكن كل studid في Enrolled لازم يظهر في Students.',
            'الـ FK ممكن تشاور على **نفس الجدول** (زي manager_id في employees).'
        ] },
        { t: 'h', x: '٥. لو حذفت صف بيتشاور عليه حد؟' },
        { t: 'p', x: 'دي نقطة بيتلخبط فيها الناس. لما تحذف صف من الجدول الأب، الـ SQL بتديك أربع اختيارات:' },
        { t: 'ul', items: [
            '**NO ACTION** (الافتراضي): ارفض الحذف. ده اللي بيحصل في MySQL وبيطلعلك error 1451.',
            '**CASCADE**: احذف كل الصفوف اللي بتشاور عليه في نفس الوقت.',
            '**SET NULL**: خلّي قيمة الـ FK في الصفوف دي NULL (بشرط إن العمود يقبل NULL).',
            '**SET DEFAULT**: حوّل قيمتها لقيمة افتراضية محددة (نادر ومش مدعوم في كل الأنظمة).'
        ] },
        { t: 'code', x: 'CREATE TABLE Enrolled (\n  studid CHAR(20),\n  cid    CHAR(20),\n  grade  CHAR(10),\n  PRIMARY KEY (studid, cid),\n  FOREIGN KEY (studid) REFERENCES Students(sid)\n    ON DELETE CASCADE\n    ON UPDATE NO ACTION\n);' },
        { t: 'note', tone: 'info', title: 'الـ primary key المركبة', x: 'في Enrolled الـ primary key هي (studid, cid) مع بعض، يعني الطالب عنده درجة واحدة لكل مادة. لو عايز تسجل أكتر من درجة لنفس الطالب في نفس المادة، لازم تغيّر الـ primary key.' }
    ],
    practical: [
        { t: 'h', x: 'شوف الـ DBMS وهو بيرفض' },
        { t: 'code', x: "USE university;\n\nCREATE TABLE students3 (\n  sid   CHAR(20) PRIMARY KEY,\n  name  CHAR(30),\n  login CHAR(20) NOT NULL DEFAULT '0000',\n  age   INT,\n  gpa   REAL NOT NULL CHECK (gpa >= 0 AND gpa <= 4),\n  UNIQUE (name, age)\n);\n\nINSERT INTO students3 VALUES ('53666','Jones','jones@cs',18,3.40);\nINSERT INTO students3 VALUES ('53688','Smith','smith@ee',18,3.20);\n\n-- دي هتترفض: gpa أكبر من 4\nINSERT INTO students3 VALUES ('53650','Smith','smith@math',19,4.50);\n\n-- دي هتترفض: sid مكرر\nINSERT INTO students3 VALUES ('53688','Mike','mike@ee',17,3.40);\n\n-- دي هتترفض: primary key فاضية\nINSERT INTO students3 VALUES (NULL,'Mike','mike@ee',17,3.40);" },
        { t: 'ul', items: [
            'الـ INSERT الأول والتاني نجحوا، والتلاتة اللي بعدهم اترفضوا واحد ورا التاني.',
            'الرفض بسبب الـ CHECK والـ PRIMARY KEY، وده معناه إن الـ DBMS بيحقق الشروط قبل ما يخزن.',
            'جرّب تحذف صف من Students وفيه صفوف في Enrolled بتشاور عليه، هتشوف error 1451 وده NO ACTION شغال.'
        ] }
    ],
    questions: [
        { q: 'يعني إيه legal instance؟', a: 'الـ instance اللي بيحقق كل الـ integrity constraints المعرفة على الـ schema. الـ RDBMS بيسمح بتخزين الـ legal instances بس ويرفض غيرها.' },
        { q: 'عرّف الـ candidate key بشرطين.', a: 'مجموعة حقول بتميز كل صف بشكل فريد، و١) مفيش صفين ليهم نفس القيم في كل حقولها، و٢) مفيش مجموعة جزئية منها بتميز الصف لوحدها (أصغر مجموعة ممكنة).' },
        { q: 'إيه الفرق بين candidate key و primary key و super key؟', a: 'الـ candidate key مجموعة حقول بتميز الصف بأصغر شكل. الـ primary key هي الـ candidate key اللي اختارها المصمم. الـ super key أي مجموعة حقول بتحتوي على candidate key، يعني ممكن تكون أكبر من اللازم زي (sid, name).' },
        { q: 'اذكر تلات خصائص للـ primary key.', a: 'كل relation لازم يكون ليها primary key، ومستحيل تكون NULL، ولازم تكون ثابتة ما بتتغيرش (dataless) زي الرقم القومي وليس العنوان.' },
        { q: 'يعني إيه foreign key؟ وإيه الشرط اللي لازم يتحقق بينها وبين الجدول التاني؟', a: 'عمود في جدول بيشاور على primary key في جدول تاني. الشرط: لازم تطابق الـ primary key في عدد الأعمدة وأنواع البيانات المتوافقة، وكل قيمة فيه لازم تكون موجودة في الجدول اللي بيتشاور عليه.' },
        { q: 'هل لازم كل صف في الجدول الأب يظهر في الجدول الابن؟', a: 'لأ. ممكن يكون فيه طالب مش مسجل في أي مادة. الشرط في الاتجاه التاني بس: كل studid في Enrolled لازم يكون موجود في Students.' },
        { q: 'اذكر أربع طرق للتعامل مع حذف صف بيتشاور عليه foreign key.', a: 'NO ACTION (ارفض الحذف، وهو الافتراضي)، CASCADE (احذف الصفوف اللي بتشاور عليه)، SET NULL (خليها NULL)، SET DEFAULT (حولها لقيمة افتراضية).' },
        { q: 'الـ foreign key ممكن تشاور على نفس الجدول؟ ادّي مثال.', a: 'أيوه. في employees العمود manager_id بيشاور على employee_id في نفس الجدول، لأن المدير نفسه موظف.' }
    ],
    sources: 'المصادر: كتاب Database I، Chapter 2، ص٤٣-٥٦.',
    prev: 'db-ch2-l1',
    next: 'db-ch2-l3'
};

LESSONS['db-ch2-l3'] = {
    subject: 'database', chapter: 'ch2', chapterName: 'Chapter 2: Relational Model',
    title: 'الدرس ٨: DDL و DML في SQL',
    sub: 'Database · Chapter 2 · الجزء الثالث · Practice 9',
    intro: 'آخر جزء في Chapter 2: إزاي تكتب الـ schema نفسها بالـ SQL، وإزاي تدخل وتعدل وتمسح بيانات، وإزاي ترجّع أي غلط بـ ROLLBACK. ده كله من Practice 9 بتاعتك.',
    blocks: [
        { t: 'key', x: 'DDL بيوصف الهيكل: CREATE و ALTER و DROP. DML بيعدل البيانات: INSERT و UPDATE و DELETE. و TCL بيثبّت أو يرجّع: COMMIT و ROLLBACK.' },
        { t: 'h', x: '١. الـ DDL: تعريف الجدول بكل قيوده' },
        { t: 'p', x: 'الـ SQL DDL مش بس بتعرّف الجداول، هي بتعرّف كمان أنواع الأعمدة والـ integrity constraints والـ indexes والصلاحيات وشكل التخزين.' },
        { t: 'code', x: "CREATE TABLE Students (\n  sid   CHAR(20) PRIMARY KEY,\n  name  CHAR(30),\n  login CHAR(20) NOT NULL DEFAULT '0000',\n  age   INT,\n  gpa   REAL NOT NULL CHECK (gpa >= 0 AND gpa <= 4),\n  UNIQUE (name, age)\n);" },
        { t: 'ul', items: [
            '`NOT NULL` معناه القيمة إجبارية، و `DEFAULT` القيمة اللي بتتحط لو مدخلتهاش.',
            '`CHECK` بتحط شرط على القيمة، زي إن الـ gpa بين ٠ و٤.',
            '`UNIQUE` بتقول إن المجموعة دي من الأعمدة لازم تكون فريدة، وبتستخدم للـ candidate keys.',
            '`PRIMARY KEY` بتختار الـ primary key، وواحدة بس في الجدول.',
            'ممكن تسمّي القيد: `CONSTRAINT StudentsKey PRIMARY KEY (sid)`، ولما يتحقق يطلعلك الاسم في رسالة الخطأ.'
        ] },
        { t: 'h', x: '٢. ALTER و DROP' },
        { t: 'code', x: "ALTER TABLE Faculties ADD phone CHAR(16);\nALTER TABLE Faculties DROP COLUMN sal;\nDROP TABLE my_department;" },
        { t: 'ul', items: [
            '`ADD` بتزوّد عمود جديد، وكل الصفوف القديمة بيبقى عندها NULL فيه.',
            '`DROP COLUMN` بتشيل العمود وبياناته خالص.',
            '`DROP TABLE` بتشيل الجدول كله من الـ schema، ومش هتقدر توصله تاني.'
        ] },
        { t: 'h', x: '٣. الـ DML: INSERT و UPDATE و DELETE' },
        { t: 'code', x: "INSERT INTO Students (sid, name, login, age, gpa)\nVALUES (53688, 'Smith', 'smith@ee', 18, 3.2);\n\nUPDATE Students\nSET age = age + 1, gpa = gpa - 0.1\nWHERE gpa >= 3.3;\n\nDELETE FROM Students\nWHERE name = 'Smith';" },
        { t: 'note', tone: 'warn', title: 'قاعدة الـ UPDATE المهمة', x: 'الـ WHERE بتتطبق الأول وتحدد الصفوف، وبعدين الـ SET بتحسب القيمة الجديدة. لو بتستخدم العمود نفسه في الحساب، القيمة اللي على يمين = هي القيمة **القديمة** قبل التعديل. عشان كده gpa = gpa - 0.1 بتشتغل صح.' },
        { t: 'h', x: '٤. COMMIT و ROLLBACK' },
        { t: 'ul', items: [
            '**COMMIT**: بتخلي كل التعديلات من آخر commit ثابتة (permanent).',
            '**ROLLBACK**: بترجّع كل حاجة زي ما كانت من آخر commit.',
            '**TRUNCATE TABLE**: بتفضّي الجدول كله بسرعة، لكنها **مش** بتترجع بـ ROLLBACK في MySQL.',
            'في MySQL Workbench الـ autocommit شغال افتراضيًا، فكل جملة بتتثبت لوحدها. لو عايز تجرب ROLLBACK، شغّل `START TRANSACTION;` الأول.'
        ] },
        { t: 'h', x: '٥. لو الجملة خالفت الـ constraints؟' },
        { t: 'p', x: 'الـ DBMS بيرفض الجملة كلها. الـ domain والـ primary key والـ unique واضحين: أي INSERT أو UPDATE أو DELETE بيخالفهم بيترفض. الـ foreign key أعقد شوية لأن النظام ممكن يحاول يصلّح الوضع بدل ما يرفض، وده اللي شرحناه في الدرس اللي فات (CASCADE و NO ACTION).' }
    ],
    practical: [
        { t: 'h', x: 'Practice 9 كاملة على MySQL' },
        { t: 'code', x: "USE hr;\n\n-- ١. اعمل نسخة من الجدول\nCREATE TABLE my_department AS SELECT * FROM departments;\n\n-- ٢. شوف الشكل\nDESC my_department;\n\n-- ٣. ضيف صف\nINSERT INTO my_department VALUES (280, 'AI', NULL, 1700);\nSELECT * FROM my_department;\n\n-- ٤. ثبّت\nCOMMIT;\n\n-- ٥. عدّل\nUPDATE my_department SET department_name = 'IT' WHERE department_id = 50;\nUPDATE my_department SET location_id = 2400 WHERE location_id = 1700;\nSELECT * FROM my_department;\n\n-- ٦. امسح\nDELETE FROM my_department WHERE department_id = 280;\nSELECT * FROM my_department;\nCOMMIT;\n\n-- ٧. فضّي الجدول\nDELETE FROM my_department;\nSELECT * FROM my_department;\nROLLBACK;\nSELECT * FROM my_department;\n\n-- ٨. امسح الجدول\nDROP TABLE my_department;" },
        { t: 'ul', items: [
            '`CREATE TABLE ... AS SELECT` في MySQL بتنسخ البيانات بس **من غير** الـ primary key والـ constraints. ده فرق مهم عن أوراكل.',
            'بعد `DELETE FROM my_department;` و `ROLLBACK;` الصفوف بترجع، لأن الـ DELETE عملية بتتقدر تترجع. الـ `TRUNCATE` هي اللي مش بترجع.',
            'آخر خطوة `DROP TABLE` بتشيل الجدول نفسه، مش بس بياناته.'
        ] }
    ],
    questions: [
        { q: 'إيه الفرق بين DDL و DML؟ وادّي مثال لكل نوع.', a: 'الـ DDL بيوصف الهيكل نفسه: CREATE TABLE و ALTER TABLE و DROP TABLE. الـ DML بيعدل البيانات جوه الهيكل: INSERT و UPDATE و DELETE.' },
        { q: 'اكتب CREATE TABLE لجدول Students فيه sid primary key، و login إجباري بقيمة افتراضية، و gpa بين 0 و 4.', a: 'بنستخدم PRIMARY KEY و NOT NULL مع DEFAULT و CHECK على gpa.', code: "CREATE TABLE Students (\n  sid   CHAR(20) PRIMARY KEY,\n  name  CHAR(30),\n  login CHAR(20) NOT NULL DEFAULT '0000',\n  age   INT,\n  gpa   REAL NOT NULL CHECK (gpa >= 0 AND gpa <= 4)\n);" },
        { q: 'إيه الفرق بين UNIQUE و PRIMARY KEY؟', a: 'الـ UNIQUE بتحدد candidate key وممكن يكون فيه أكتر من واحدة في الجدول، والـ PRIMARY KEY هي الـ candidate key المختارة وممكن تكون واحدة بس في الجدول، ومستحيل تقبل NULL.' },
        { q: 'إزاي تضيف عمود phone لجدول Faculties وإزاي تشيل عمود sal؟', a: 'بالـ ALTER TABLE: ADD للزيادة و DROP COLUMN للحذف. الصفوف القديمة بتاخد NULL في العمود الجديد.', code: 'ALTER TABLE Faculties ADD phone CHAR(16);\nALTER TABLE Faculties DROP COLUMN sal;' },
        { q: 'في UPDATE، لو عدّلت عمود باستخدام قيمته نفسها، أنهي قيمة بتستخدم؟', a: 'القيمة القديمة قبل التعديل. الـ WHERE بتحدد الصفوف الأول، وبعدين الـ SET بتحسب بالقديم. مثال: gpa = gpa - 0.1 بتقلل كل واحد بنفس المقدار مرة واحدة.' },
        { q: 'الـ Students فيها sid = 53688 و 50000. أنهي قيد بيتخالف في الجمل دي: INSERT بـ sid 53688، INSERT بـ sid فاضي، UPDATE بيحول 53688 لـ 50000؟', a: 'التاني والتالت بيخالفوا الـ primary key (تكرار)، والتاني كمان بيخالف إن الـ primary key مش ممكن تكون NULL. كلهم بيترفضوا.' },
        { q: 'إيه الفرق بين DELETE و TRUNCATE؟', a: 'DELETE بتمسح صفوف بشرط أو كل الصفوف وبتتقدر تترجع بـ ROLLBACK، و TRUNCATE بتفضّي الجدول كله بسرعة ومش بترجع في MySQL. الاتنين بيسيبوا الجدول نفسه موجود.' },
        { q: 'إمتى تستخدم COMMIT وإمتى ROLLBACK؟', a: 'COMMIT لما تكون متأكد من التعديلات وعايز تخليها ثابتة، و ROLLBACK لما تكتشف غلط وعايز ترجّع كل حاجة زي ما كانت من آخر commit.' }
    ],
    sources: 'المصادر: كتاب Database I، Chapter 2، ص٤٧-٥٦، و Practice 9 (DML and TC) من فولدر sections، مترجمة لصيغة MySQL.',
    prev: 'db-ch2-l2'
};

LESSONS['db-ch3-l1'] = {
    subject: 'database', chapter: 'ch3', chapterName: 'Chapter 3: SQL و Relational Algebra',
    title: 'الدرس ٩: Projection و Selection',
    sub: 'Database · Chapter 3 · الجزء الأول',
    intro: 'الـ DBMS لما بتجيله جملة SQL، أول حاجة بيعملها إنه يحولها لـ relational algebra. يعني الـ algebra دي مش تنظير، دي اللي الـ MySQL بيفكر بيها فعلاً. أول عمليتين فيها هما اللي بيعملوا الـ SELECT والـ WHERE.',
    blocks: [
        { t: 'key', x: 'π (projection) بتشيل أعمدة، σ (selection) بتشيل صفوف. π = الـ SELECT list في SQL، و σ = الـ WHERE. والنتيجة في الحالتين relation جديدة.' },
        { t: 'h', x: '١. يعني إيه Algebra' },
        { t: 'p', x: 'أي algebra فيها **operators** و **operands**. الـ operands في الـ relational algebra حاجتين: متغيرات بتمثل relations، وثوابت عبارة عن relations محدودة. ولما تطبق عمليات على operands، النتيجة برضه relation.' },
        { t: 'ul', items: [
            '**عمليات المجموعات**: UNION و INTERSECTION و SET DIFFERENCE و CARTESIAN PRODUCT.',
            '**عمليات خاصة بالـ relational model**: SELECT و PROJECT و JOIN وغيرها.',
            '**Unary**: بتشتغل على relation واحدة زي π و σ. **Binary**: بتشتغل على اتنين زي JOIN و UNION.'
        ] },
        { t: 'h', x: '٢. الـ Projection: π' },
        { t: 'p', x: 'π بتاخد relation وتطلّع منها relation جديدة فيها بعض الأعمدة بس، يعني **تقسيم رأسي**. الصيغة: π A1, A2, …, An (R).' },
        { t: 'code', x: 'π title, year, length (Movies)' },
        { t: 'ul', items: [
            'الـ schema الجديدة هي الأعمدة المطلوبة بالترتيب اللي كتبته.',
            '**بتشيل الصفوف المكررة**: لو عمودين طلعوا نفس القيم في صفين، الصف المكرر بيتشال لأن الـ relation مجموعة.',
            '**مش commutative**: π A (π B (R)) مش زي π B (π A (R))، والاتنين بيتساووا بس لو B فيه كل أعمدة A.'
        ] },
        { t: 'h', x: '٣. الـ Selection: σ' },
        { t: 'p', x: 'σ بتطلّع صفوف R اللي بتحقق شرط منطقي C، يعني **تقسيم أفقي**. الـ schema بتاعة النتيجة هي نفسها schema الأصلية بنفس ترتيب الأعمدة.' },
        { t: 'code', x: 'σ length ≥ 100 (Movies)\nσ length ≥ 100 AND studioName = \'Fox\' (Movies)' },
        { t: 'ul', items: [
            '**commutative**: σ cond1 (σ cond2 (R)) = σ cond2 (σ cond1 (R)).',
            'سلسلة selections بتتكتب selection واحدة بـ AND: σ c1 (σ c2 (σ c3 (R))) = σ c1 AND c2 AND c3 (R).'
        ] },
        { t: 'h', x: '٤. إزاي ده كله في SQL' },
        { t: 'p', x: 'جملة SQL من غير ما تحس بتتحول لـ relational algebra، والربط بينهم كده:' },
        { t: 'code', x: "SELECT S.name, S.login\nFROM Students S\nWHERE S.age < 18;" },
        { t: 'p', x: 'الجملة دي بالظبط: `π name, login (σ age<18 (Students))`. الـ WHERE هي الـ selection condition، والـ SELECT list هي الـ projection.' },
        { t: 'note', tone: 'warn', title: 'الترتيب مهم', x: 'بنعمل σ الأول وبعدين π. لو عكست، هتكون شلت العمود اللي الشرط بيتحقق بيه. مثال: عايز أسماء الطلبة اللي أعمارهم أقل من ١٨، لازم تختبر age الأول وبعدين تشيله من النتيجة.' }
    ],
    practical: [
        { t: 'h', x: 'العمليتين على جداولك' },
        { t: 'code', x: "-- σ: صفوف بشرط\nSELECT last_name, salary FROM employees WHERE salary > 12000;\n\n-- π: أعمدة بس، مع شيل التكرار\nSELECT DISTINCT job_id FROM employees;\n\n-- الاتنين مع بعض: σ الأول وبعدين π\nSELECT last_name FROM employees WHERE department_id = 80;" },
        { t: 'ul', items: [
            'الاستعلام الأول: الـ WHERE شالت صفوف، والـ SELECT list شالت أعمدة. النتيجة ٥ صفوف.',
            'التاني: من غير DISTINCT هتشوف ١٩ صف بأعمدة مكررة كتير، وبـ DISTINCT بتشوف ١٠ وظايف. الـ π في الـ algebra بتشيل التكرار لوحدها، لكن الـ SQL لأ، عشان كده بنكتب DISTINCT.',
            'التالت: لو شلت department_id من الـ SELECT قبل ما تفلتر بيه، مش هتعرف تفلتر.'
        ] }
    ],
    questions: [
        { q: 'ليه بنقول إن الـ relational algebra هي أساس الـ SQL؟', a: 'لأن الـ DBMS أول ما يستقبل استعلام SQL بيترجمه لـ relational algebra قبل التنفيذ. وكل استعلام SQL هو في الحقيقة تعبير في الـ algebra، والـ SELECT والـ WHERE مجرد صياغة مريحة لـ π و σ.' },
        { q: 'إيه الفرق بين π و σ؟', a: 'π (projection) بتشيل أعمدة وبتعمل تقسيم رأسي، ونتيجتها schema جديدة فيها الأعمدة المطلوبة. σ (selection) بتشيل صفوف بشرط وبتعمل تقسيم أفقي، ونتيجتها نفس الـ schema الأصلية.' },
        { q: 'الـ projection commutative ولا لأ؟ وليه؟', a: 'لأ، مش commutative. π A (π B (R)) مش زي π B (π A (R))، لأن كل واحدة بتشيل أعمدة مختلفة. بيتساووا بس لو B فيه كل أعمدة A.' },
        { q: 'اكتب σ لطلبة أعمارهم أقل من ١٨ وساكنين في القاهرة، بأقل عدد من العمليات.', a: 'سلسلة selections بتتحول لـ selection واحدة بـ AND.', code: "σ age < 18 AND city = 'Cairo' (Students)" },
        { q: 'إزاي تكتب π name, login (σ age<18 (Students)) بالـ SQL؟', a: 'الـ WHERE بتاخد الشرط والـ SELECT list بتاخد الأعمدة.', code: 'SELECT name, login FROM Students WHERE age < 18;' },
        { q: 'ليه لازم نعمل σ قبل π مش العكس؟', a: 'لأن الـ σ بتحتاج العمود اللي بتفلتر بيه. لو عملت π الأول وشلت العمود ده، مش هتقدر تفلتر عليه بعد كده.' }
    ],
    sources: 'المصادر: كتاب Database I، Chapter 3، ص٦٥-٦٨ و٨٠-٨٣.',
    prev: 'db-ch2-l3',
    next: 'db-ch3-l2'
};

LESSONS['db-ch3-l2'] = {
    subject: 'database', chapter: 'ch3', chapterName: 'Chapter 3: SQL و Relational Algebra',
    title: 'الدرس ١٠: Cartesian Product و Joins',
    sub: 'Database · Chapter 3 · الجزء الثاني',
    intro: 'ده الجزء اللي بيربط الجداول ببعض في الـ algebra، واللي بيشرح لك ليه JOIN بتشتغل زي ما بتشتغل. لو فهمت الـ theta join والـ natural join، الـ SQL هيبقى واضح.',
    blocks: [
        { t: 'key', x: 'الـ theta join = cartesian product وبعده selection. والـ natural join = نفس الحكاية بس بيوصل على الأعمدة اللي بنفس الاسم وبعدين يشيل النسخة الزيادة.' },
        { t: 'h', x: '١. Cartesian Product (R × S)' },
        { t: 'p', x: 'لو R فيها n عمود و S فيها m عمود، الناتج Q فيه n + m عمود: A1…An ثم B1…Bm. وعدد الصفوف = عدد صفوف R × عدد صفوف S، لأن كل صف من R بيتجوز كل صف من S.' },
        { t: 'ul', items: [
            'مش شرط يكونوا type compatible، لأنها مجرد كل التوليفات الممكنة.',
            'لو فيه عمود بنفس الاسم في الاتنين، بنكتب R.A و S.A عشان نحدد.',
            'الـ product لوحده مالوش معنى عملي غالبًا، بيتحط مع selection بعده.'
        ] },
        { t: 'h', x: '٢. Natural Join (R ⋈ S)' },
        { t: 'p', x: 'بنجوز بس الصفوف اللي **متفقة في كل الأعمدة المشتركة** بين الـ schema بتاعة R والـ schema بتاعة S. النتيجة فيها الأعمدة المشتركة مرة واحدة بس.' },
        { t: 'p', x: 'مثال الكتاب: لو U و V بينهم عمودين مشتركين B و C، الصف بيتجوز بس لو اتفق في B و C مع بعض. ممكن صف واحد في U يتجوز أكتر من صف في V، وده طبيعي.' },
        { t: 'h', x: '٣. Theta Join (R ⋈C S)' },
        { t: 'p', x: 'زي الـ natural join بس بشرط من اختيارك C، مش شرط تساوي الأعمدة المشتركة. التنفيذ: ١) اعمل R × S. ٢) اختار الصفوف اللي تحقق C.' },
        { t: 'code', x: 'R ⋈C S = σ C (R × S)' },
        { t: 'h', x: '٤. Renaming (ρ)' },
        { t: 'p', x: 'عملية مبتغيّرش الصفوف خالص، بتغيّر الـ schema بس: أسماء الأعمدة أو اسم الـ relation نفسه. بنحتاجها لما نستخدم نفس الـ relation مرتين في تعبير واحد.' },
        { t: 'h', x: '٥. العلاقات بين العمليات' },
        { t: 'code', x: 'R ⋈C S = σ C (R × S)\nR ⋈ S = π L (σ C (R × S))\nحيث C هي تساوي كل الأعمدة المشتركة، و L أعمدة R ثم أعمدة S اللي مش موجودة في R' },
        { t: 'h', x: '٦. وكل ده في SQL' },
        { t: 'ul', items: [
            '`FROM R, S WHERE R.a = S.a` = theta join (product + selection).',
            '`FROM R JOIN S ON R.a = S.a` نفس الحكاية بصيغة أوضح.',
            '`FROM R NATURAL JOIN S` = natural join، بيربط لوحده على الأعمدة المشتركة.',
            'لو نسيت الشرط في `FROM R, S`، النتيجة هتكون cartesian product كامل. ده أشهر غلط في الامتحان.'
        ] }
    ],
    practical: [
        { t: 'h', x: 'شوف الفرق بالأرقام' },
        { t: 'code', x: "-- cartesian product: 6 × 19 = 114 صف\nSELECT COUNT(*)\nFROM departments d, employees e;\n\n-- نفس الحاجة بس بشرط الربط: 18 صف\nSELECT COUNT(*)\nFROM departments d, employees e\nWHERE d.department_id = e.department_id;\n\n-- نفس النتيجة بـ JOIN\nSELECT COUNT(*)\nFROM employees e\nJOIN departments d ON e.department_id = d.department_id;\n\n-- natural join على الأعمدة المشتركة\nSELECT COUNT(*)\nFROM locations NATURAL JOIN countries;" },
        { t: 'ul', items: [
            'الفرق بين ١١٤ و ١٨ هو بالظبط الفرق بين product و join.',
            'الـ natural join بيربط على أي عمود بنفس الاسم في الجدولين، فخد بالك: لو جدولين فيهم عمود اسمه name مش المفروض يتربطوا بيه، استخدم JOIN ... ON بدلها.'
        ] }
    ],
    questions: [
        { q: 'لو R فيها ٤ صفوف و٣ أعمدة، وS فيها ٥ صفوف وعمودين، إيه شكل R × S؟', a: 'الدرجة ٥ أعمدة (٣+٢)، وعدد الصفوف ٢٠ (٤×٥)، وكل صف في R متجوز مع كل صف في S.' },
        { q: 'إيه الفرق بين natural join و theta join؟', a: 'الـ natural join بيربط على كل الأعمدة اللي بنفس الاسم في الجدولين، وبعدها بيشيل النسخة الزيادة من الأعمدة المشتركة. الـ theta join بيربط بشرط من اختيارك (ممكن يكون مقارنة بأي عامل)، وبياخد الـ cartesian product كامل ثم يفلتر.' },
        { q: 'اكتب الـ theta join بدلالة الـ product.', a: 'R ⋈C S = σ C (R × S): الأول الـ product، وبعدين selection بالشرط C.' },
        { q: 'اكتب الـ natural join بدلالة الـ product والـ selection والـ projection.', a: 'R ⋈ S = π L (σ C (R × S))، حيث C شرط تساوي كل الأعمدة المشتركة، و L كل أعمدة R ثم أعمدة S اللي مش موجودة في R (عشان نشيل التكرار).' },
        { q: 'إيه وظيفة الـ renaming ρ؟', a: 'بتغيّر الـ schema بس (أسماء الأعمدة أو اسم الـ relation)، من غير ما تأثر على الصفوف. بنحتاجها لما نستخدم نفس الجدول مرتين في تعبير واحد.' },
        { q: 'لو كتبت FROM employees e, departments d من غير WHERE، هيحصل إيه؟', a: 'النتيجة هتكون cartesian product كامل: كل موظف متجوز مع كل قسم، فعدد الصفوف ١٩ × ٦ = ١١٤. ده غلط شائع، والحل تكتب شرط الربط في WHERE أو تستخدم JOIN ... ON.' }
    ],
    sources: 'المصادر: كتاب Database I، Chapter 3، ص٦٩-٨٠ و٨٣-٨٥.',
    prev: 'db-ch3-l1',
    next: 'db-ch3-l3'
};

LESSONS['db-ch3-l3'] = {
    subject: 'database', chapter: 'ch3', chapterName: 'Chapter 3: SQL و Relational Algebra',
    title: 'الدرس ١١: Set Operations و Outer Joins',
    sub: 'Database · Chapter 3 · الجزء الثالث',
    intro: 'آخر جزء في Chapter 3: عمليات المجموعات (union و intersection و difference) وشروطها، والـ outer joins، وشكل شجرة التنفيذ اللي الـ DBMS بيستخدمها.',
    blocks: [
        { t: 'key', x: 'عمليات المجموعات محتاجة الجدولين يكونوا "متوافقين": نفس عدد الأعمدة ونفس الأنواع وبنفس الترتيب. والـ outer join بيحافظ على الصفوف اللي ملهاش تطابق بدل ما يرميها.' },
        { t: 'h', x: '١. شروط عمليات المجموعات' },
        { t: 'ol', items: [
            'الـ schema بتاعة R و S لازم يكونوا نفس مجموعة الأعمدة، وكل عمود ليه نفس النوع (domain) في الاتنين.',
            'قبل العملية، ترتيب الأعمدة لازم يبقى واحد في الاتنين.',
            'الاسم مش مهم، المهم الترتيب والنوع.'
        ] },
        { t: 'h', x: '٢. UNION و INTERSECTION و DIFFERENCE' },
        { t: 'p', x: 'مثال الكتاب على relation اسمها MovieStar: لو I1 فيها (Fisher, Hamill) و I2 فيها (Fisher, Ford)، يبقى:' },
        { t: 'ul', items: [
            '**I1 ∪ I2**: كل الصفوف، و Fisher بيظهر **مرة واحدة** لأن المجموعة مبتكررش.',
            '**I1 ∩ I2**: الصفوف اللي في الاتنين، يعني Fisher بس.',
            '**I1 − I2**: اللي في I1 ومش في I2، يعني Hamill بس (Fisher موجود في I2 فبيتشال).'
        ] },
        { t: 'h', x: '٣. في SQL' },
        { t: 'ul', items: [
            '`UNION` بتشيل التكرار لوحدها، و `UNION ALL` بتسيب التكرار.',
            '`INTERSECT` و `EXCEPT` موجودين في MySQL 8.0.31 وما بعده. لو نسختك أقدم، اعملها بـ `INNER JOIN` أو `IN` أو `EXISTS`.',
            'الأعمدة لازم تتطابق في العدد والنوع، والأسماء بتتاخد من الاستعلام الأول.'
        ] },
        { t: 'h', x: '٤. Inner و Outer Joins' },
        { t: 'p', x: 'الـ INNER JOIN بيرمي أي صف مالوش تطابق، وبيتجاهل كمان الصفوف اللي قيمة الربط فيها NULL. الـ OUTER JOIN اتعمل مخصوص عشان تحتفظ بالصفوف دي.' },
        { t: 'ul', items: [
            '**LEFT OUTER JOIN**: يحتفظ بكل صفوف الجدول الشمال، ولو مفيش تطابق بيحط NULL في أعمدة اليمين.',
            '**RIGHT OUTER JOIN**: نفس الحاجة بس للجدول اليمين.',
            '**FULL OUTER JOIN**: يحتفظ بصفوف الاتنين (MySQL مفيهاش FULL OUTER JOIN، بتتعمل بـ UNION بين left و right).'
        ] },
        { t: 'h', x: '٥. Expression Tree' },
        { t: 'p', x: 'كل تعبير في الـ algebra ممكن يترسم شجرة: الـ relations في الأوراق (leaves)، والعمليات في العُقد الداخلية، والتقييم بيتم من تحت لفوق.' },
        { t: 'code', x: "π title, year ( σ length≥100 (Movies) ∩ σ studioName='Fox' (Movies) )" },
        { t: 'ul', items: [
            'الخطوات: اعمل σ على الطول، اعمل σ على الاستوديو، خد التقاطع، وبعدين π على title و year.',
            'نفس الاستعلام ممكن يتكتب بأشكال مختلفة: `π title,year (σ length≥100 AND studioName=\'Fox\' (Movies))` نتيجة مطابقة، لأن التقاطع هنا بديله AND في selection واحدة.'
        ] }
    ],
    practical: [
        { t: 'h', x: 'جرّبهم في MySQL' },
        { t: 'code', x: "-- UNION: كل الموظفين في القسمين 50 و 80\nSELECT last_name FROM employees WHERE department_id = 50\nUNION\nSELECT last_name FROM employees WHERE department_id = 80;\n\n-- UNION ALL بيسيب التكرار\nSELECT department_id FROM employees\nUNION ALL\nSELECT department_id FROM employees;\n\n-- INTERSECT (MySQL 8.0.31+)\nSELECT last_name FROM employees WHERE salary > 8000\nINTERSECT\nSELECT last_name FROM employees WHERE department_id = 80;\n\n-- نفس الفكرة بـ JOIN لو النسخة قديمة\nSELECT DISTINCT e.last_name\nFROM employees e\nJOIN employees e2 ON e.last_name = e2.last_name AND e2.salary > 8000\nWHERE e.department_id = 80;\n\n-- LEFT JOIN عشان Grant يظهر بقسم فاضي\nSELECT e.last_name, d.department_name\nFROM employees e\nLEFT JOIN departments d ON e.department_id = d.department_id\nORDER BY e.last_name;" },
        { t: 'ul', items: [
            'الـ UNION رجّع ١٠ صفوف (٥ + ٥) لأن الأسماء مختلفة.',
            'الـ LEFT JOIN رجّع ١٩ صف، وواحد منهم (Grant) الـ department_name بتاعه NULL.',
            'لاحظ إن الـ INNER JOIN في نفس الاستعلام كان هيرجّع ١٨ بس.'
        ] }
    ],
    questions: [
        { q: 'إيه شروط تطبيق UNION أو INTERSECTION أو DIFFERENCE على relation؟', a: 'الـ schema بتاعة الاتنين لازم تكون نفس مجموعة الأعمدة، وكل عمود بنفس النوع (domain)، وترتيب الأعمدة لازم يكون واحد. الأسماء مش شرط تتطابق.' },
        { q: 'I1 = {Fisher, Hamill} و I2 = {Fisher, Ford}. اكتب I1 ∪ I2 و I1 ∩ I2 و I1 − I2.', a: 'الاتحاد {Fisher, Hamill, Ford}، والتقاطع {Fisher}، والفرق {Hamill}.' },
        { q: 'إيه الفرق بين UNION و UNION ALL؟', a: 'الـ UNION بتشيل الصفوف المكررة، و UNION ALL بتسيبها زي ما هي. الـ UNION ALL أسرع لأنها مش بتعمل عملية إزالة تكرار.' },
        { q: 'إيه الفرق بين INNER JOIN و LEFT OUTER JOIN؟', a: 'الـ INNER بيرمي أي صف مالوش تطابق في الجدول التاني (ومنه الصفوف اللي الـ join attribute بتاعها NULL)، والـ LEFT OUTER بيحتفظ بكل صفوف الجدول الشمال ويحط NULL في أعمدة اليمين لما مفيش تطابق.' },
        { q: 'عندك employees فيها Grant بقسم NULL. لو عملت INNER JOIN مع departments هيظهر؟ ولو LEFT JOIN؟', a: 'مع INNER JOIN مش هيظهر (١٨ صف)، ومع LEFT JOIN هيظهر و department_name بيبقى NULL (١٩ صف).' },
        { q: 'إيه اللي بيحصل في FULL OUTER JOIN؟ وهل موجود في MySQL؟', a: 'بيحتفظ بكل صفوف الجدولين، وبيملأ NULL في الناحية اللي ملهاش تطابق. MySQL مفيهاش FULL OUTER JOIN، وبتتعمل بـ LEFT JOIN مع UNION مع RIGHT JOIN.' },
        { q: 'ارسم بالكلام شجرة التعبير π title,year (σ length≥100 (Movies) ∩ σ studioName=\'Fox\' (Movies)).', a: 'الأوراق: Movies مرتين. العُقد الداخلية من تحت لفوق: σ على length≥100، و σ على studioName=\'Fox\'، وبعدهم عقدة ∩، وفي القمة عقدة π على title و year.' }
    ],
    sources: 'المصادر: كتاب Database I، Chapter 3، ص٧٣-٧٩.',
    prev: 'db-ch3-l2'
};

LESSONS['db-ch4-l1'] = {
    subject: 'database', chapter: 'ch4', chapterName: 'Chapter 4: FD و Normalization',
    title: 'الدرس ١٢: Redundancy و Functional Dependency',
    sub: 'Database · Chapter 4 · الجزء الأول',
    intro: 'Chapter 4 هو أثقل شابتر في المادة، وبيجاوب سؤال واحد: التصميم ده كويس ولا وحش؟ هتبدأ بالـ redundancy وأنواع الـ anomalies، وبعدها الـ functional dependency اللي هي أداة القياس.',
    blocks: [
        { t: 'key', x: 'التكرار (redundancy) هو أصل كل مشاكل التصميم: بياخد مساحة، وبيخلق anomalies في التعديل والإضافة والحذف. والـ FD هي الطريقة الرياضية اللي بنكتشف بيها التكرار.' },
        { t: 'h', x: '١. مثال الكتاب: Inst_dept' },
        { t: 'p', x: 'بدل ما يكون عندك Faculties و Departments منفصلين، لو دمجتهم في relation واحدة: `Inst_dept (ID, name, salary, dept_name, building, budget)` — يعني نتيجة cartesian product — هتلاقي بيانات القسم (building و budget) بتتكرر مع كل دكتور فيه.' },
        { t: 'ul', items: [
            '**زيادة المساحة**: نفس المعلومة متخزنة كذا مرة.',
            '**Update anomaly**: لو غيرت budget في صف ونسيت الباقي، البيانات بتبقى متناقضة.',
            '**Insertion anomaly**: مش هتقدر تضيف قسم جديد قبل ما تعيّن أول دكتور فيه، لأن الصف محتاج ID و name و salary.',
            '**Deletion anomaly**: لو مسحت آخر دكتور في قسم، هتمسح معلومات القسم نفسه معاه.'
        ] },
        { t: 'note', tone: 'info', title: 'هل الـ NULL بتحل المشكلة؟', x: 'لأ. الـ NULL ممكن تساعد في مشاكل الإضافة والحذف (تحط NULL في الأعمدة اللي مش موجودة)، لكنها مش بتمنع التكرار ولا بتحل الـ update anomaly، وبتربك الاستعلامات. يعني مش حل عام.' },
        { t: 'h', x: '٢. أربع قواعد غير رسمية للتصميم' },
        { t: 'ol', items: [
            '**معنى واضح للأعمدة**: كل صف يمثل entity أو relationship واحدة، ومتخلطش أعمدة كيانات مختلفة في نفس الجدول، والربط بينهم يكون بالـ foreign key بس.',
            '**أقل تكرار ممكن**: صمّم schema مفيهاش insertion أو deletion أو update anomalies.',
            '**أقل NULL ممكن**: الأعمدة اللي بتتكرر فيها NULL كتير يتحطوا في جدول منفصل مع الـ primary key.',
            '**ممنوع spurious tuples**: أي natural join بين جدولين مينفعش يطلع صفوف غلط أو مكررة مش موجودة في الحقيقة.'
        ] },
        { t: 'h', x: '٣. يعني إيه Functional Dependency' },
        { t: 'p', x: 'الـ FD على relation R جملة بالشكل: لو صفين اتفقوا في الأعمدة A1…An، لازم يتفقوا كمان في B1…Bm. بنكتبها `A1A2…An → B1B2…Bm` وبنقول إن A بتحدد B.' },
        { t: 'p', x: 'في مثال الكتاب: `dept_name → building` و `dept_name → budget`، لأن القسم الواحد ليه مبنى واحد وميزانية واحدة. لو نفس القسم اتكرر في صفين، المبنى والميزانية لازم يكونوا نفس الحاجة، وده بالظبط مصدر التكرار.' },
        { t: 'ul', items: [
            '**Trivial FD**: لو الطرف اليمين مجموعة جزئية من الشمال، زي `title, year → title`. دي صحيحة في أي relation ومش مفيدة.',
            'الـ FD **قيد على كل الـ instances الممكنة**، مش على instance واحدة بس. عشان كده بتتحدد من فهمك للبيانات مش من عينة.',
            'الـ FD بتتشابه مع الـ key: الـ key هي حالة خاصة من الـ FD، لكن الـ FD مش لازم تكون key.'
        ] },
        { t: 'note', tone: 'warn', title: 'الفرق المهم', x: 'وجود FD مش معناه إنها key. `dept_name → building` FD صحيحة، لكن dept_name مش primary key للـ Inst_dept لأن القسم بيتكرر فيه لكل دكتور.' }
    ],
    practical: [
        { t: 'h', x: 'شوف التكرار بعينك' },
        { t: 'code', x: "USE university;\n\nCREATE TABLE inst_dept (\n  ID        INT,\n  name      VARCHAR(40),\n  salary    DECIMAL(8,2),\n  dept_name VARCHAR(40),\n  building  VARCHAR(40),\n  budget    DECIMAL(12,2)\n);\n\nINSERT INTO inst_dept VALUES\n  (10101,'Srinivasan',65000,'Comp. Sci.','Taylor',500000),\n  (45565,'Katz',75000,'Comp. Sci.','Taylor',500000),\n  (83821,'Brandt',92000,'Comp. Sci.','Taylor',500000),\n  (12121,'Wu',90000,'Finance','Painter',120000);\n\n-- التكرار واضح: Comp. Sci. مكررة ٣ مرات\nSELECT dept_name, building, budget, COUNT(*) AS times\nFROM inst_dept\nGROUP BY dept_name, building, budget;\n\n-- لو حد غيّر الميزانية في صف واحد بس\nUPDATE inst_dept SET budget = 600000 WHERE ID = 10101;\nSELECT dept_name, budget FROM inst_dept;" },
        { t: 'ul', items: [
            'الاستعلام الأول بيوريك إن Comp. Sci. متكررة ٣ مرات بنفس المبنى والميزانية. ده التكرار.',
            'بعد الـ UPDATE بقيت عندك ميزانيتين لنفس القسم، وده update anomaly بالظبط.',
            'الحل مش UPDATE أحسن، الحل تقسيم الجدول: departments(dept_name, building, budget) و faculties(ID, name, salary, dept_name).'
        ] }
    ],
    questions: [
        { q: 'اذكر أربع مشاكل بيعملها تكرار البيانات.', a: 'زيادة المساحة، update anomaly (تعديل صف ونسيان الباقي فيتناقض)، insertion anomaly (مش تقدر تضيف قسم قبل ما تعيّن دكتور)، deletion anomaly (مسح آخر دكتور بيمسح معلومات القسم).' },
        { q: 'اذكر القواعد الأربع غير الرسمية للتصميم الجيد.', a: '١) معنى واضح للأعمدة وكل صف يمثل كيان واحد. ٢) تقليل التكرار وتجنب الـ anomalies. ٣) تقليل الـ NULL. ٤) منع الـ spurious tuples عند الـ natural join.' },
        { q: 'يعني إيه FD؟ اكتبها بشكل رسمي.', a: 'لو صفين في R اتفقوا في A1…An لازم يتفقوا في B1…Bm. بنكتب A1A2…An → B1B2…Bm. يعني A بتحدد B وظيفيًا.' },
        { q: 'إيه الـ trivial FD؟ وادّي مثال.', a: 'الـ FD اللي طرفها اليمين مجموعة جزئية من طرفها الشمال، زي title → title أو (title, year) → title. دي صحيحة في أي relation ومش بتضيف معلومة.' },
        { q: 'ليه dept_name مش primary key في Inst_dept رغم إن dept_name → building؟', a: 'لأن القسم بيتكرر في الجدول مع كل دكتور فيه، فالقيمة مش فريدة. الـ FD بتقول إن القيمة بتحدد قيمة تانية، لكنها مش بتقول إنها فريدة في الجدول كله.' },
        { q: 'هل الـ NULL بتحل مشكلة التكرار؟', a: 'لأ. بتساعد في مشاكل الإضافة والحذف بس، لكنها مش بتمنع التكرار ولا الـ update anomaly، وبتزود تعقيد الاستعلامات.' },
        { q: 'إيه الـ spurious tuples؟', a: 'صفوف غلط أو زيادة بتظهر نتيجة natural join بين جدولين اتصمموا بشكل غلط. التصميم الكويس لازم يضمن إن أي natural join مينتجش صفوف مش حقيقية.' }
    ],
    sources: 'المصادر: كتاب Database I، Chapter 4، ص٩١-٩٦، ومحاضرة FD (القواعد الأربع للتصميم).',
    prev: 'db-ch3-l3',
    next: 'db-ch4-l2'
};

LESSONS['db-ch4-l2'] = {
    subject: 'database', chapter: 'ch4', chapterName: 'Chapter 4: FD و Normalization',
    title: 'الدرس ١٣: قواعد الـ FD و Closure',
    sub: 'Database · Chapter 4 · الجزء الثاني',
    intro: 'لو عندك مجموعة FDs صغيرة، تقدر تستنتج منها FDs كتير مش مكتوبة. الـ closure هي الطريقة اللي بتخليك تعرف كل الـ attributes اللي بيتحددوا من مجموعة معينة، ومنها بتطلع الـ keys كلها.',
    blocks: [
        { t: 'key', x: 'قواعد الاستنتاج الخمسة بتولّد FDs جديدة من الموجودة، والـ attribute closure X+ هي كل الأعمدة اللي بتتحدد من X. لو X+ = كل الأعمدة، يبقى X superkey.' },
        { t: 'h', x: '١. قواعد الاستنتاج (Inference Rules)' },
        { t: 'ul', items: [
            '**Transitivity**: لو A → B و B → C، يبقى A → C.',
            '**Decomposition**: لو A1A2…An → B1B2…Bm، يبقى A1A2…An → Bi لكل i.',
            '**Union**: لو A1A2…An → Bi لكل i، يبقى A1A2…An → B1B2…Bm.',
            '**Composition**: لو X → B1 و Y → B2، يبقى XY → B1B2.',
            '**Augmentation**: لو X → Y، يبقى XZ → YZ لأي Z.'
        ] },
        { t: 'note', tone: 'info', title: 'أشهر غلط', x: 'الـ decomposition بتشتغل على الطرف اليمين بس. إنك تقول من AB → C يبقى A → C دي **غلط**. لكن العكس (union) على اليمين صحيح دايمًا.' },
        { t: 'h', x: '٢. إزاي تحسب الـ Closure X+' },
        { t: 'ol', items: [
            'ابدأ بالمجموعة X نفسها.',
            'دور على أي FD طرفها الشمال داخل في مجموعتك.',
            'ضيف طرفها اليمين للمجموعة.',
            'كرر لحد ما مفيش حاجة جديدة تتضاف.'
        ] },
        { t: 'code', x: 'R(A, B, C, D, E)\nFDs: A → B,  B → C,  CD → E\n\n(A, D)+ = ?\nنبدأ بـ {A, D}\nA → B  ⇒  {A, D, B}\nB → C  ⇒  {A, D, B, C}\nCD → E ⇒  {A, D, B, C, E}\n\n(A, D)+ = كل الأعمدة ⇒ AD superkey' },
        { t: 'h', x: '٣. إزاي تطلع الـ Candidate Keys بالـ closure' },
        { t: 'p', x: 'جرّب كل مجموعة صغيرة من الأعمدة، واحسب الـ closure بتاعها. اللي closure بتاعها كل الأعمدة هي superkey، وأصغر واحدة منها (مفيش مجموعة جزئية منها بتحقق نفس الحاجة) هي candidate key.' },
        { t: 'code', x: 'R(A, B, C, D)\nFDs: A → B,  B → C,  C → D\n\nA+ = {A, B, C, D}  ⇒  A key\nB+ = {B, C, D}     ⇒  مش key\nC+ = {C, D}        ⇒  مش key\n\nيبقى الـ candidate key الوحيدة هي A' },
        { t: 'note', tone: 'warn', title: 'طريقة سريعة في الامتحان', x: 'شوف الأعمدة اللي مش بتظهر في **يمين** أي FD. دي مستحيل تتحدد من غيرها، فلازم تكون جزء من كل key. في المثال فوق، A مش بتظهر في يمين أي FD، وعشان كده هي الوحيدة اللي بتنفع.' }
    ],
    practical: [
        { t: 'h', x: 'جرّب القواعد على جداولك' },
        { t: 'code', x: "-- في employees:\n-- employee_id → last_name, salary, department_id\n-- department_id → department_name\n-- يبقى بالـ transitivity: employee_id → department_name\n\nSELECT e.employee_id, e.last_name, d.department_name\nFROM employees e\nJOIN departments d ON e.department_id = d.department_id\nWHERE e.employee_id = 176;" },
        { t: 'p', x: 'الاستعلام ده هو التطبيق العملي للـ transitivity: employee_id حدد department_id، و department_id حدد department_name، فالنتيجة إن employee_id بيحدد department_name من غير ما تخزن اسم القسم في جدول الموظفين. ده التصميم السليم.' },
        { t: 'ul', items: [
            'لو خزنت department_name في employees كمان، كنت كررت المعلومة وفتحت باب الـ update anomaly.',
            'والـ JOIN هو اللي بيرجّع المعلومة وقت الطلب بدل ما تخزنها مرتين.'
        ] }
    ],
    questions: [
        { q: 'اذكر قواعد الاستنتاج الخمسة للـ FD.', a: 'Transitivity (A→B و B→C يبقى A→C)، Decomposition (AB→CD يبقى AB→C و AB→D)، Union (AB→C و AB→D يبقى AB→CD)، Composition (X→B1 و Y→B2 يبقى XY→B1B2)، Augmentation (X→Y يبقى XZ→YZ).' },
        { q: 'من AB → C، هل ينفع نستنتج A → C؟', a: 'لأ. الـ decomposition بتشتغل على الطرف اليمين مش الشمال. إسقاط عمود من الشمال بيضعّف الشرط، وممكن تكون المعلومة مش صحيحة.' },
        { q: 'احسب (A,D)+ لو FDs هي A→B، B→C، CD→E.', a: 'نبدأ {A,D}، نضيف B من A→B، بعدها C من B→C، بعدها E من CD→E. النتيجة {A,B,C,D,E} يعني كل الأعمدة، فـ AD superkey.' },
        { q: 'إزاي تعرف الـ candidate keys بسرعة من مجموعة FDs؟', a: 'الأعمدة اللي مش بتظهر في يمين أي FD لازم تكون في كل key، لأن مفيش FD بتولدها. بعد كده احسب closure للمجموعة دي، ولو طلعت كل الأعمدة فهي key، ولو ناقصة زوّد عمود واحد في كل مرة.' },
        { q: 'يعني إيه superkey؟ وإيه الفرق بينها وبين candidate key؟', a: 'الـ superkey أي مجموعة أعمدة closure بتاعتها كل الأعمدة (بتميز الصف). الـ candidate key هي أصغر superkey، يعني مفيش مجموعة جزئية منها بتحقق نفس الحاجة.' },
        { q: 'ليه بنقول إن الـ FD قيد على كل الـ instances مش على instance واحدة؟', a: 'لأن الـ FD بتعبر عن قاعدة في العالم الحقيقي، زي إن القسم الواحد ليه مبنى واحد. ممكن instance معينة تصادف إنها بتحقق FD مش صحيحة، لكن ده مش دليل على إنها FD.' }
    ],
    sources: 'المصادر: كتاب Database I، Chapter 4، ص٩٥-٩٨ (FD و قواعد الاستنتاج).',
    prev: 'db-ch4-l1',
    next: 'db-ch4-l3'
};

LESSONS['db-ch4-l3'] = {
    subject: 'database', chapter: 'ch4', chapterName: 'Chapter 4: FD و Normalization',
    title: 'الدرس ١٤: 1NF و 2NF',
    sub: 'Database · Chapter 4 · الجزء الثالث',
    intro: 'أول درسين في الـ normalization. الفكرة كلها إنك بتقسّم الجدول لحد ما كل معلومة تتخزن مرة واحدة بس، وكل قسمة ليها شرط واضح تقدر تختبره.',
    blocks: [
        { t: 'key', x: '1NF: كل خانة فيها قيمة واحدة بس (atomic). 2NF: مفيش non-prime attribute بيعتمد على جزء من الـ primary key. لو الـ key عمود واحد، الـ 2NF مضمونة تلقائيًا.' },
        { t: 'h', x: '١. الـ 1NF: القيم الذرية' },
        { t: 'p', x: 'الـ 1NF بتقول إن كل عمود في كل صف لازم يكون فيه **قيمة واحدة غير قابلة للتقسيم**. ممنوع تحط مجموعة قيم أو relation متداخلة في خانة واحدة.' },
        { t: 'p', x: 'مثال الكتاب: EMP_PROJ فيها عمود PROJS فيه أكتر من مشروع لنفس الموظف في نفس الخانة (relation متداخلة). عشان تصلحها: تشيل الـ nested relation في جدول جديد، وتنقل الـ primary key الأصلي معاه، فيبقى الـ primary key الجديد مركب من الـ key الأصلي + الـ partial key.' },
        { t: 'code', x: 'قبل:\nEMP_PROJ (Ssn, Ename, {Pnumber, Pname, Plocation, Hours})\n\nبعد 1NF:\nEMP_PROJ1 (Ssn, Pnumber, Hours)\nEMP_PROJ2 (Pnumber, Pname, Plocation)' },
        { t: 'h', x: '٢. الـ 2NF: الـ Full Functional Dependency' },
        { t: 'p', x: 'الـ FD اسمها **full** لو شيل أي عمود من طرفها الشمال بيخليها مش صحيحة. ولو فيه عمود تقدر تشيله والـ FD تفضل صحيحة، دي **partial dependency**.' },
        { t: 'p', x: 'مثال الكتاب: في EMP_PROJ الـ key هي (Ssn, Pnumber):' },
        { t: 'ul', items: [
            '`{Ssn, Pnumber} → Hours` **full**، لأن مفيش Ssn → Hours ولا Pnumber → Hours.',
            '`{Ssn, Pnumber} → Ename` **partial**، لأن Ssn → Ename لوحدها كفاية.',
            '`{Ssn, Pnumber} → Pname` **partial**، لأن Pnumber → Pname لوحدها كفاية.'
        ] },
        { t: 'note', tone: 'warn', title: 'تعريف 2NF', x: 'الـ relation في 2NF لو كل non-prime attribute بيعتمد **اعتماد كامل** على الـ primary key. والاختبار بيتم على الـ FDs اللي طرفها الشمال جزء من الـ key. لو الـ primary key عمود واحد، مفيش partial dependency ممكنة، فالـ 2NF بتتحقق تلقائيًا.' },
        { t: 'h', x: '٣. إزاي تصلّح جدول مش 2NF' },
        { t: 'p', x: 'كل FD جزئية بتطلع جدول لوحدها: العمود اللي على الشمال + الأعمدة اللي بيحددها. والباقي بيفضل في جدول فيه الـ key كاملة.' },
        { t: 'code', x: 'EMP_PROJ (Ssn, Pnumber, Ename, Pname, Plocation, Hours)\nFD1: {Ssn, Pnumber} → Hours\nFD2: Ssn → Ename\nFD3: Pnumber → Pname, Plocation\n\nبعد التقسيم (كلهم 2NF):\nEP1 (Ssn, Pnumber, Hours)\nEP2 (Ssn, Ename)\nEP3 (Pnumber, Pname, Plocation)' }
    ],
    practical: [
        { t: 'h', x: 'شوف الـ 1NF والـ 2NF في MySQL' },
        { t: 'code', x: "USE university;\n\n-- مش 1NF: أكتر من مشروع في خانة واحدة\nCREATE TABLE emp_proj_bad (\n  ssn     CHAR(9),\n  ename   VARCHAR(30),\n  projects VARCHAR(200)\n);\nINSERT INTO emp_proj_bad VALUES ('123456789','Smith','P1,P2,P3');\n\n-- المشكلة: مش هتقدر تسأل \"مين شغال على P2؟\" بسهولة\nSELECT * FROM emp_proj_bad WHERE projects LIKE '%P2%';\n\n-- 1NF: صف لكل مشروع\nCREATE TABLE emp_proj (\n  ssn     CHAR(9),\n  pnumber CHAR(5),\n  hours   DECIMAL(4,1),\n  PRIMARY KEY (ssn, pnumber)\n);\nINSERT INTO emp_proj VALUES ('123456789','P1',10.0),('123456789','P2',5.5),('123456789','P3',8.0);\n\n-- 2NF: نفصل الاسم في جدول تاني\nCREATE TABLE emp (ssn CHAR(9) PRIMARY KEY, ename VARCHAR(30));\nINSERT INTO emp VALUES ('123456789','Smith');\n\nSELECT e.ename, p.pnumber, p.hours\nFROM emp e JOIN emp_proj p ON e.ssn = p.ssn;" },
        { t: 'ul', items: [
            'الجدول الأول مش 1NF لأن الخانة فيها ٣ قيم. البحث بيه LIKE وبيغلط بسهولة.',
            'بعد 1NF، بقى عندك صف لكل (موظف، مشروع)، والـ primary key مركبة.',
            'الاسم Ename كان بيعتمد على ssn لوحدها، فهو partial dependency، وعشان كده طلع في جدول emp لوحده.'
        ] }
    ],
    questions: [
        { q: 'يعني إيه 1NF؟', a: 'كل عمود في كل صف لازم يحمل قيمة واحدة ذرية غير قابلة للتقسيم، ممنوع مجموعات قيم أو relations متداخلة في خانة واحدة.' },
        { q: 'إزاي تحوّل relation فيها nested relation لـ 1NF؟', a: 'تشيل الـ nested relation في relation جديدة، وتنقل الـ primary key الأصلي معاها، فيبقى الـ primary key الجديدة مركبة من الـ key الأصلي والـ partial key.' },
        { q: 'إيه الفرق بين full functional dependency و partial dependency؟', a: 'الـ full: لو شلت أي عمود من طرف الشمال الـ FD بتبطل. الـ partial: فيه عمود تقدر تشيله والـ FD تفضل صحيحة، يعني جزء من الـ key لوحده كفاية لتحديد العمود.' },
        { q: 'إمتى الـ 2NF بتتحقق تلقائيًا؟', a: 'لو الـ primary key عمود واحد، لأن الـ partial dependency محتاجة key مركبة عشان يكون فيه جزء تشيله.' },
        { q: 'EMP_PROJ (Ssn, Pnumber, Ename, Pname, Plocation, Hours). أنهي FDs جزئية؟ وإزاي تحللها؟', a: 'Ssn → Ename و Pnumber → Pname, Plocation جزئيتين، و{Ssn,Pnumber} → Hours كاملة. التحليل: EP1(Ssn,Pnumber,Hours) و EP2(Ssn,Ename) و EP3(Pnumber,Pname,Plocation).' },
        { q: 'ليه الـ partial dependency مشكلة أصلاً؟', a: 'لأنها بتخلي نفس المعلومة تتكرر مع كل صف بيشارك في الجزء ده من الـ key. مثال: اسم الموظف بيتكرر مع كل مشروع شغال عليه، فتعديله في صف ونسيانه في التاني بيعمل تناقض.' }
    ],
    sources: 'المصادر: كتاب Database I، Chapter 4، ص١٠٦-١١١.',
    prev: 'db-ch4-l2',
    next: 'db-ch4-l4'
};

LESSONS['db-ch4-l4'] = {
    subject: 'database', chapter: 'ch4', chapterName: 'Chapter 4: FD و Normalization',
    title: 'الدرس ١٥: 3NF و BCNF',
    sub: 'Database · Chapter 4 · الجزء الرابع',
    intro: '3NF بتمنع الاعتماد غير المباشر، و BCNF أشد منها وبتشترط إن كل determinant يكون candidate key. الدرس ده هو اللي بيتسأل عنه في الامتحان بصيغة: "إيه أعلى normal form للعلاقة دي؟"',
    blocks: [
        { t: 'key', x: '3NF: مفيش non-prime attribute بيعتمد على non-prime attribute تاني (مفيش transitive dependency). BCNF: كل طرف شمال في أي FD لازم يكون candidate key.' },
        { t: 'h', x: '١. الـ Transitive Dependency' },
        { t: 'p', x: 'الـ FD اسمها transitive لو فيه مجموعة Z بحيث X → Z و Z → Y، و Z مش candidate key ولا مجموعة جزئية من أي key. يعني عمود غير مفتاحي بيعتمد على عمود غير مفتاحي.' },
        { t: 'p', x: 'مثال الكتاب: في EMP_DEPT، الـ `Ssn → Dmgr_ssn` اعتماد **transitive** عن طريق Dnumber، لأن Ssn → Dnumber و Dnumber → Dmgr_ssn، و Dnumber مش key. نفس الحكاية لـ Dname.' },
        { t: 'note', tone: 'info', title: 'تعريف 3NF', x: 'الـ relation في 3NF لو هي في 2NF ومفيش non-prime attribute بيعتمد اعتماد transitive على الـ primary key. بالبلدي: كل عمود غير مفتاحي لازم يعتمد على الـ key مباشرة، مش على عمود غير مفتاحي تاني.' },
        { t: 'h', x: '٢. مثال Tournament' },
        { t: 'p', x: 'Relation اسمها Tournament بالـ key (Name, Year)، وفيها WinnerID و WinnerName و WinnerBirthdate. الـ WinnerName و WinnerBirthdate بيعتمدوا على WinnerID، و WinnerID نفسه غير مفتاحي. ده transitive dependency، فمش 3NF، والنتيجة إن نفس اللاعب ممكن يتخزن بتاريخين ميلاد مختلفين في بطولتين.' },
        { t: 'p', x: 'الحل: جدول Winner(WinnerID, WinnerName, WinnerBirthdate) وجدول Tournament(Name, Year, WinnerID)، وبكده WinnerID بيبقى foreign key.' },
        { t: 'h', x: '٣. الـ BCNF' },
        { t: 'p', x: 'الـ BCNF بتشترط إن **كل determinant** (يعني كل طرف شمال في أي FD غير تافهة) يكون candidate key. الفرق عن 3NF إن الـ 3NF بتسمح بالاعتماد على عمود غير مفتاحي لو العمود ده prime (جزء من candidate key)، لكن BCNF لأ.' },
        { t: 'ul', items: [
            'لاختبار BCNF: هات كل أطراف الشمال في الـ FDs، واختبر كل واحدة: candidate key ولا لأ.',
            'لو الـ relation في BCNF فهي تلقائيًا 3NF و 2NF و 1NF.',
            'مثال انتهاك: R(A,B,C) بـ FDs {A→B, B→C} والـ key هي A. هنا B→C، و B مش candidate key، فمش BCNF (وهي كمان مش 3NF لأن C بيعتمد على B غير المفتاحي).'
        ] },
        { t: 'h', x: '٤. الملخص اللي بيتحفظ' },
        { t: 'table', head: ['الـ Normal Form', 'الشرط'], rows: [
            ['1NF', 'كل قيمة ذرية'],
            ['2NF', 'مفيش partial dependency على الـ primary key'],
            ['3NF', 'مفيش transitive dependency على الـ primary key'],
            ['BCNF', 'كل determinant لازم يكون candidate key']
        ] }
    ],
    practical: [
        { t: 'h', x: 'شوف 3NF وهي بتتشال' },
        { t: 'code', x: "USE university;\n\n-- مش 3NF: اسم الدكتور متكرر مع كل مريض\nCREATE TABLE patient_bad (\n  patient_id INT PRIMARY KEY,\n  doctor_id  INT,\n  doctor_name VARCHAR(40)\n);\nINSERT INTO patient_bad VALUES (1,10,'Dr. Ali'),(2,10,'Dr. Ali'),(3,11,'Dr. Mona');\n\n-- التكرار واضح\nSELECT doctor_id, doctor_name, COUNT(*) FROM patient_bad GROUP BY doctor_id, doctor_name;\n\n-- 3NF: جدول دكاترة وجدول مرضى\nCREATE TABLE doctors (doctor_id INT PRIMARY KEY, doctor_name VARCHAR(40));\nINSERT INTO doctors VALUES (10,'Dr. Ali'),(11,'Dr. Mona');\n\nCREATE TABLE patient (\n  patient_id INT PRIMARY KEY,\n  doctor_id  INT,\n  FOREIGN KEY (doctor_id) REFERENCES doctors(doctor_id)\n);\nINSERT INTO patient VALUES (1,10),(2,10),(3,11);\n\nSELECT p.patient_id, d.doctor_name\nFROM patient p JOIN doctors d ON p.doctor_id = d.doctor_id;" },
        { t: 'ul', items: [
            'قبل التقسيم: لو اسم الدكتور اتغير، لازم تعدله في كل صف للمرضى. ده الـ transitive dependency.',
            'بعد التقسيم: الاسم متخزن مرة واحدة، والتعديل بيحصل في مكان واحد.',
            'ده نفس حل الكتاب لمشكلة Patient/Doctor، وفوق كده بيمنع تناقض البيانات.'
        ] }
    ],
    questions: [
        { q: 'يعني إيه transitive dependency؟', a: 'اعتماد غير مباشر: X → Z و Z → Y، و Z مش candidate key ولا جزء من أي key. يعني عمود غير مفتاحي بيعتمد على عمود غير مفتاحي تاني.' },
        { q: 'إيه تعريف 3NF؟', a: 'الـ relation في 3NF لو هي في 2NF ومفيش non-prime attribute بيعتمد اعتماد transitive على الـ primary key، يعني كل عمود غير مفتاحي بيعتمد مباشرة على الـ key.' },
        { q: 'إيه الفرق بين 3NF و BCNF؟', a: 'BCNF بتشترط إن كل determinant (طرف شمال في أي FD) يكون candidate key. 3NF أسمح شوية لأنها بتقبل اعتماد على عمود prime (جزء من candidate key). وكل BCNF هي 3NF لكن العكس مش صحيح.' },
        { q: 'إزاي تختبر إن relation في BCNF؟', a: 'تطلع كل أطراف الشمال في الـ FDs غير التافهة، وتشوف كل واحدة: candidate key ولا لأ. لو كلهم candidate keys، يبقى BCNF.' },
        { q: 'Relation Tournament بالـ key (Name, Year) فيها WinnerID و WinnerName و WinnerBirthdate. ليه مش 3NF وإزاي تصلحها؟', a: 'WinnerName و WinnerBirthdate بيعتمدوا على WinnerID اللي هو غير مفتاحي، فده transitive dependency. الحل: Winner(WinnerID, WinnerName, WinnerBirthdate) و Tournament(Name, Year, WinnerID) بـ foreign key.' },
        { q: 'R(A,B,C) بـ A→B و B→C والـ key هي A. إيه أعلى normal form؟', a: 'A→B مع A key تمام، لكن B→C فيها B مش candidate key، فمش BCNF. وهي كمان مش 3NF لأن C بيعتمد على B غير المفتاحي (transitive). فهي 2NF بس.' }
    ],
    sources: 'المصادر: كتاب Database I، Chapter 4، ص١١١-١١٦.',
    prev: 'db-ch4-l3',
    next: 'db-ch4-l5'
};

LESSONS['db-ch4-l5'] = {
    subject: 'database', chapter: 'ch4', chapterName: 'Chapter 4: FD و Normalization',
    title: 'الدرس ١٦: تمارين Chapter 4 محلولة',
    sub: 'Database · Chapter 4 · تمارين الكتاب',
    intro: 'أربع مسائل من آخر Chapter 4، بالحل خطوة بخطوة. النوع ده هو اللي بييجي في الامتحان: معطى schema و FDs، والمطلوب أعلى normal form أو التحليل.',
    blocks: [
        { t: 'key', x: 'الترتيب اللي بتحل بيه أي مسألة من النوع ده: (١) احسب الـ candidate keys بالـ closure. (٢) حدد الـ prime و non-prime attributes. (٣) اختبر 2NF ثم 3NF ثم BCNF بالترتيب.' },
        { t: 'h', x: 'المسألة ١: التحليل لـ 2NF' },
        { t: 'p', x: 'R(A, B, C, D, E, F, G, H) و FDs = {A → BD, B → C, E → FG, AE → H}. حوّلها لـ 2NF.' },
        { t: 'ol', items: [
            '**الـ key**: A و E مش بيظهروا في يمين أي FD، فلازم يكونوا في الـ key. (AE)+ = A, E ثم B, D من A→BD ثم C من B→C ثم F, G من E→FG ثم H من AE→H. يعني كل الأعمدة، فالـ key هي **AE**.',
            '**الـ partial dependencies**: A → BD (الطرف الشمال جزء من الـ key)، و E → FG (نفس الحكاية).',
            '**التقسيم**: كل FD جزئية بتطلع جدول: R1(A, B, D) و R2(E, F, G)، والباقي R3(A, E, H) لأن AE → H كاملة.',
            '**ضبط إضافي**: B → C معناها إن C بتعتمد على B، فبتحط C مع R1: R1(A, B, C, D).'
        ] },
        { t: 'code', x: 'النتيجة:\nR1 (A, B, C, D)   key = A\nR2 (E, F, G)      key = E\nR3 (A, E, H)      key = AE\n\nالتلاتة في 2NF. لكن R1 مش 3NF لأن B → C (B غير مفتاحي)\nفلو المطلوب 3NF كمان: R1a(A, B, D) و R1b(B, C)' },
        { t: 'h', x: 'المسألة ٢: الـ candidate keys وأعلى normal form' },
        { t: 'p', x: 'R(A, B, C, D) و FDs = {A → B, B → C, C → A}. المطلوب كل الـ candidate keys وأعلى normal form.' },
        { t: 'ol', items: [
            'D مش بيظهر في يمين أي FD، فلازم يكون في كل key.',
            'A+ = {A, B, C} ناقص D، فلو ضفنا D: (AD)+ = كل الأعمدة ⇒ **AD** key. ونفس الحكاية لـ **BD** و **CD**.',
            'الـ candidate keys: {A, D} و {B, D} و {C, D}.',
            'كل الأعمدة prime (كل واحد جزء من key)، فمفيش non-prime attribute ⇒ مفيش partial ولا transitive ⇒ **3NF**.',
            'BCNF؟ لأ، لأن A → B و A مش superkey (A+ = ABC بس). ⇒ أعلى normal form هي **3NF**.'
        ] },
        { t: 'h', x: 'المسألة ٣: أعلى normal form' },
        { t: 'p', x: 'R(A, B, C, D, E) و FDs = {BC → D, AC → BE, B → E}.' },
        { t: 'ol', items: [
            'A و C مش بيظهروا في يمين أي FD ⇒ الـ key لازم تحتوي عليهم. (AC)+ = A, C, B, E ثم D من BC→D ⇒ كل الأعمدة ⇒ **AC** هي الـ key الوحيدة.',
            'prime: A و C. non-prime: B و D و E.',
            '2NF: مفيش FD طرفها الشمال جزء من AC (مفيش A → شيء ولا C → شيء) ⇒ **2NF تتحقق**.',
            '3NF: B → E و B غير مفتاحي بيحدد E غير مفتاحي ⇒ transitive ⇒ **3NF مش متحققة**.',
            'إذن أعلى normal form: **2NF**.'
        ] },
        { t: 'h', x: 'المسألة ٤: استنتاج الـ FDs من instance' },
        { t: 'p', x: 'Drinkers(name, addr, beersLiked, manf, favBeer) بالبيانات: (Janeway, Voyager, Bud, A.B., WickedAle) و (Janeway, Voyager, WickedAle, Pete\'s, WickedAle) و (Spock, Enterprise, Bud, A.B., Bud).' },
        { t: 'ul', items: [
            'name → addr (Janeway دايمًا Voyager، Spock دايمًا Enterprise).',
            'name → favBeer (Janeway دايمًا WickedAle، Spock دايمًا Bud).',
            'beersLiked → manf (Bud دايمًا A.B.، WickedAle دايمًا Pete\'s).',
            '**الـ key**: (name, beersLiked)، لأنها بتحدد الباقي كله. و**superkey** مثال: (name, beersLiked, addr).',
            '**2NF؟** لأ. name → addr اعتماد جزئي (name جزء من الـ key)، وكذلك beersLiked → manf.'
        ] },
        { t: 'code', x: 'التحليل:\nDrinkers (name, addr, favBeer)      key = name\nBeers    (beersLiked, manf)          key = beersLiked\nLikes    (name, beersLiked)           key = (name, beersLiked)' }
    ],
    practical: [
        { t: 'h', x: 'سؤال SQL من نفس الشابتر' },
        { t: 'p', x: 'جدول Exams(student, score): اعرض الطالب اللي عنده أكبر فرق بين أعلى درجة وأقل درجة، مرة واحدة بس.' },
        { t: 'code', x: "USE university;\n\nCREATE TABLE exams (student VARCHAR(30), score INT);\nINSERT INTO exams VALUES\n  ('Ahmed',90),('Ahmed',60),('Mona',85),('Mona',80),('Sara',70),('Sara',40);\n\nSELECT student,\n       MAX(score) - MIN(score) AS spread\nFROM exams\nGROUP BY student\nORDER BY spread DESC\nLIMIT 1;" },
        { t: 'ul', items: [
            'Ahmed فرقه 30، Mona فرقها 5، Sara فرقها 30. فيه تعادل، والـ LIMIT 1 بيرجّع واحد بس.',
            'ده مثال على إن GROUP BY مع MAX و MIN بيحلوا مسائل "لكل مجموعة" من غير ما تحتاج subquery.',
            'لو عايز كل اللي عندهم أكبر فرق مش واحد بس، استخدم HAVING مع subquery بدل LIMIT.'
        ] }
    ],
    questions: [
        { q: 'إيه أول حاجة بتعملها في أي مسألة normalization؟', a: 'تحسب الـ candidate keys بالـ closure: تبدأ بالأعمدة اللي مش بتظهر في يمين أي FD، وتحسب الـ closure بتاعتها. بعدها تحدد الـ prime و non-prime attributes، وبعدها تختبر 2NF ثم 3NF ثم BCNF بالترتيب.' },
        { q: 'في المسألة ١، ليه R1(A,B,C,D) مش 3NF؟', a: 'لأن B → C، و B عمود غير مفتاحي بيحدد C غير مفتاحي، فده transitive dependency. الحل تقسيمها لـ (A,B,D) و (B,C).' },
        { q: 'إزاي ممكن relation تكون في 3NF ومش في BCNF؟', a: 'لما كل الأعمدة prime، فمفيش transitive dependency على non-prime (فتتحقق 3NF)، لكن فيه FD طرفها الشمال مش superkey (فيتكسر BCNF). مثال المسألة ٢: A → B و A مش superkey.' },
        { q: 'في المسألة ٣، ليه 2NF بتتحقق و3NF لأ؟', a: '2NF بتتحقق لأن مفيش FD طرفها الشمال جزء من الـ key (AC). لكن B → E فيها B غير مفتاحي بيحدد E غير مفتاحي، وده transitive، فبتكسر 3NF.' },
        { q: 'من instance جدول، إزاي تستنتج الـ FDs؟', a: 'تشوف كل عمود أو مجموعة أعمدة ليها قيمة واحدة بس مقابل العمود التاني في كل الصفوف. مثال: كل name ليه addr واحد، فـ name → addr. خد بالك إن ده استنتاج من عينة، والـ FD الحقيقية لازم تكون صحيحة على كل الـ instances.' },
        { q: 'اكتب استعلام يرجع الطالب صاحب أكبر فرق بين أعلى وأقل درجة.', a: 'بنستخدم GROUP BY على الطالب و MAX - MIN، وبنرتب تنازلي وناخد أول صف.', code: 'SELECT student, MAX(score) - MIN(score) AS spread\nFROM exams\nGROUP BY student\nORDER BY spread DESC\nLIMIT 1;' }
    ],
    sources: 'المصادر: كتاب Database I، Chapter 4، تمارين ص١١٦-١١٧، بالحل الكامل.',
    prev: 'db-ch4-l4'
};

LESSONS['os-ch1-l1'] = {
    subject: 'os', chapter: 'ch1', chapterName: 'Chapter 1: Introduction',
    title: 'الدرس ١: يعني إيه Operating System',
    sub: 'OS · Chapter 1 · الجزء الأول',
    intro: 'أول درس في الـ OS. السلايدات بتاعة د. مصطفى ماشية على كتاب Silberschatz، وده نفس اللي بييجي في الامتحان. هنا هتفهم مكان الـ OS في الصورة الكبيرة وإيه اللي بيعمله فعلاً.',
    blocks: [
        { t: 'key', x: 'الـ OS برنامج وسيط بين المستخدم والهاردوير. هدفه تلات حاجات: تشغيل برامج المستخدم، تخلي الجهاز سهل الاستخدام، وتستخدم الهاردوير بكفاءة.' },
        { t: 'h', x: '١. مكونات نظام الكمبيوتر الأربعة' },
        { t: 'ol', items: [
            '**Hardware**: الـ CPU والذاكرة وأجهزة الـ I/O، وهي اللي بتوفر الموارد الأساسية.',
            '**Operating System**: بيتحكم وينسّق استخدام الهاردوير بين التطبيقات والمستخدمين.',
            '**Application programs**: البرامج اللي بتحدد إزاي الموارد تتستخدم لحل مشاكل المستخدم: Word، compilers، browsers، databases.',
            '**Users**: ناس أو أجهزة أو كمبيوترات تانية.'
        ] },
        { t: 'note', tone: 'info', title: 'تعريف بيتسأل حرفيًا', x: 'الـ OS هو برنامج بيعمل كـ intermediary (وسيط) بين مستخدم الكمبيوتر والهاردوير. مش جزء من الهاردوير، ومش تطبيق عادي، هو الطبقة اللي بينهم.' },
        { t: 'h', x: '٢. الـ OS بيعمل إيه' },
        { t: 'ul', items: [
            '**Resource manager**: بيوزع الـ CPU والذاكرة والـ I/O بين البرامج والمستخدمين.',
            '**Control program**: بيتحكم في تنفيذ البرامج ويمنع الأخطاء وسوء الاستخدام.',
            '**بيخفي التفاصيل**: أنت بتكتب `open(\'file.txt\')` مش بتتكلم مع الهارد ديسك. الـ OS هو اللي بيتولى التفاصيل دي.'
        ] },
        { t: 'h', x: '٣. Multiprogramming و Multitasking' },
        { t: 'p', x: 'مستخدم واحد مش قادر يخلي الـ CPU وأجهزة الـ I/O مشغولة دايمًا. عشان كده الـ OS بيعمل حاجتين:' },
        { t: 'ul', items: [
            '**Multiprogramming**: بينظم الـ jobs بحيث الـ CPU دايمًا عنده حاجة يشغلها، وبيحتفظ بجزء من الـ jobs في الذاكرة، ولما job يستنى I/O بيبدّل لواحد تاني.',
            '**Multitasking (timesharing)**: امتداد منطقي للـ multiprogramming، الـ CPU بيبدّل بسرعة كبيرة لدرجة إن المستخدم بيتفاعل مع كل برنامج وهو شغال. زمن الاستجابة لازم يكون أقل من ثانية.'
        ] },
        { t: 'h', x: '٤. Dual Mode: سر أمان الـ OS' },
        { t: 'p', x: 'عشان الـ OS يحمي نفسه وباقي المكونات، الهاردوير بيوفر **mode bit** بيقول إحنا في user mode ولا kernel mode.' },
        { t: 'ul', items: [
            'كود المستخدم بيشتغل في **user mode**، والكود بتاع الـ OS في **kernel mode**.',
            'فيه تعليمات اسمها **privileged instructions** مبتتنفذش غير في kernel mode.',
            'المستخدم مينفعش يغيّر الـ mode bit بنفسه: الـ **system call** هي اللي بتحوّل لـ kernel، والرجوع منها بيرجّعه user تاني.',
            '**Timer**: عشان يمنع أي برنامج من إنه يلف للأبد، الـ OS بيظبط counter بينقص مع الساعة، ولما يوصل صفر بيطلع interrupt ويرجّع التحكم للـ OS.'
        ] }
    ],
    practical: [
        { t: 'h', x: 'شوف الكلام ده على جهازك (Linux)' },
        { t: 'code', x: "uname -a          # نوع الكيرنل وإصداره\nwhoami            # أنت مين\nps aux | head     # البرامج اللي شغالة كـ processes\nfree -h           # الذاكرة المتاحة\ndf -h             # مساحة الديسك\nuptime            # الجهاز شغال من إمتى والـ load" },
        { t: 'ul', items: [
            '`uname -a` بيوريك اسم الكيرنل، وهو الجزء الأساسي من الـ OS.',
            '`ps aux` بيوريك الـ processes، وكل واحد ليه رقم PID ومالك و حالة.',
            'الأوامر دي بتتكلم مع الكيرنل عن طريق system calls، أنت مش بتلمس الهاردوير مباشرة.'
        ] }
    ],
    questions: [
        { q: 'عرّف الـ Operating System وإيه أهدافه التلاتة؟', a: 'برنامج بيعمل كوسيط بين المستخدم والهاردوير. أهدافه: تنفيذ برامج المستخدم وتسهيل حل مشاكلها، تخلي الجهاز مريح في الاستخدام، واستخدام الهاردوير بكفاءة.' },
        { q: 'اذكر مكونات نظام الكمبيوتر الأربعة.', a: 'الهاردوير (CPU وذاكرة و I/O)، الـ OS (بيتحكم وينسّق)، التطبيقات (بتحدد استخدام الموارد)، والمستخدمين (ناس أو أجهزة).' },
        { q: 'إيه الفرق بين Multiprogramming و Multitasking؟', a: 'Multiprogramming بينظم الـ jobs بحيث الـ CPU يبقى مشغول دايمًا، ولما job يستنى I/O بيبدّل لغيره. Multitasking امتداد ليه بس بتبديل سريع جدًا يخلي المستخدم يتفاعل مع البرامج، وزمن الاستجابة أقل من ثانية.' },
        { q: 'إيه وظيفة الـ mode bit؟', a: 'بيميز بين user mode و kernel mode. كود المستخدم بيشتغل في user mode، وكود الـ OS في kernel mode، والتعليمات الحساسة (privileged) مبتتنفذش غير في kernel mode، وده بيحمي الـ OS من المستخدم.' },
        { q: 'إزاي الـ OS يمنع برنامج من إنه يسيطر على الـ CPU للأبد؟', a: 'بالـ timer: بيظبط counter بينقص مع كل tick، ولما يوصل صفر بيحصل interrupt ويرجع التحكم للـ OS، فالبرنامج اللي عدّى وقته بيتوقف.' },
        { q: 'ليه الـ system call مهمة في موضوع الـ dual mode؟', a: 'لأنها الطريقة الشرعية الوحيدة اللي بيها كود المستخدم يطلب خدمة من الكيرنل: بتحوّل الـ mode لـ kernel، وبعد التنفيذ بترجّعه user. من غيرها المستخدم مش هيقدر يغيّر الـ mode bit.' }
    ],
    sources: 'المصادر: سلايدات Dr Moustafa (Chapter 1 - part1 و part2)، مبنية على Silberschatz 10th edition.',
    next: 'os-ch1-l2'
};

LESSONS['os-ch1-l2'] = {
    subject: 'os', chapter: 'ch1', chapterName: 'Chapter 1: Introduction',
    title: 'الدرس ٢: موارد الجهاز و الـ Interrupts',
    sub: 'OS · Chapter 1 · الجزء الثاني',
    intro: 'الـ OS مش بيعمل حاجة لوحده، هو بيستنى إشارات من الهاردوير اسمها interrupts. الدرس ده عن تنظيم الجهاز، والـ interrupt، وهرم التخزين، والـ virtualization.',
    blocks: [
        { t: 'key', x: 'الـ interrupt إشارة بتروح للـ CPU تقوله "وقف اللي في إيدك وشوف ده". والـ OS كله مبني على إنه يستقبل interrupts ويتعامل معاها.' },
        { t: 'h', x: '١. تنظيم نظام الكمبيوتر' },
        { t: 'ul', items: [
            '**CPU** بينفذ التعليمات، وفيه registers بتخزن البيانات الحالية.',
            '**Device controllers** بتربط أجهزة الـ I/O بالـ bus، وكل واحد ليه local buffer.',
            '**Bootstrap program** هو أول برنامج بيشتغل عند التشغيل، وبيحمّل الـ kernel في الذاكرة.',
            '**Interrupt**: لما الجهاز يخلص عملية، بيبعت إشارة للـ CPU عن طريق الـ bus. الـ CPU بيوقف، بينفذ الـ interrupt handler، وبعدها بيرجع يكمل.'
        ] },
        { t: 'h', x: '٢. هرم التخزين (Storage Hierarchy)' },
        { t: 'p', x: 'التخزين مرتب من الأسرع والأغلى والأصغر للأبطأ والأرخص والأكبر: registers ثم cache ثم main memory (RAM) ثم SSD ثم hard disk ثم tape. الـ OS مسؤول إنه يحط البيانات في المكان المناسب، لأن الفرق في السرعة بين الـ registers والقرص ضخم.' },
        { t: 'h', x: '٣. معمارية الجهاز' },
        { t: 'ul', items: [
            '**Single-processor**: معالج واحد رئيسي.',
            '**Multiprocessor (parallel)**: أكتر من CPU بيتشاركوا الذاكرة، وفيه مزايا: زيادة الـ throughput، توفير في التكلفة، وزيادة الاعتمادية (لو واحد باظ الباقي شغال).',
            '**Multicore**: أكتر من core على نفس الشريحة.',
            '**Clustered**: أكتر من جهاز بيتشاركوا التخزين وبيشتغلوا كأنهم جهاز واحد.',
            '**NUMA**: ذاكرة موزعة، كل معالج ليه ذاكرة أقرب له وأسرع.'
        ] },
        { t: 'h', x: '٤. Virtualization و Distributed Systems' },
        { t: 'ul', items: [
            '**Virtualization**: الـ VMM (hypervisor) بيخلي جهاز واحد يشغل أكتر من OS في نفس الوقت، وكل واحد فاكر إنه على جهاز لوحده.',
            '**Distributed system**: مجموعة أجهزة متوصلة بالشبكة، بتبان للمستخدم كأنها جهاز واحد.',
            '**Computing environments**: بيئات مختلفة زي client-server، peer-to-peer، cloud، و mobile.'
        ] },
        { t: 'note', tone: 'warn', title: 'سؤال متكرر', x: 'الـ interrupt مش خطأ. هي آلية عادية للتنسيق. الـ trap أو exception نوع من الـ interrupt بس مصدره البرنامج نفسه (زي القسمة على صفر)، مش جهاز خارجي.' }
    ],
    practical: [
        { t: 'h', x: 'شوف الـ interrupts والـ resources' },
        { t: 'code', x: "cat /proc/interrupts | head    # الـ interrupts اللي بتحصل\ncat /proc/meminfo | head       # تفاصيل الذاكرة\nlscpu                          # معمارية الـ CPU والـ cores\nlsblk                          # الأقراص المتوصلة\nsystemd-analyze                # وقت التشغيل والـ boot" },
        { t: 'ul', items: [
            '`/proc/interrupts` بيوريك كل interrupt والجهاز اللي بعته وعدد المرات.',
            '`lscpu` بيوريك عدد الـ cores، وده الـ multiprocessor في أصغر شكل.',
            '`lsblk` بيوريك هرم التخزين: الأقراص والـ partitions.'
        ] }
    ],
    questions: [
        { q: 'يعني إيه interrupt؟ وليه الـ OS محتاجها؟', a: 'إشارة من الهاردوير للـ CPU بتقول له إن فيه حدث محتاج انتباه. الـ OS محتاجها لأنه مش بيعمل polling، هو بيستنى الإشارة، ولما تيجي بينفذ الـ interrupt handler ويرجع يكمل.' },
        { q: 'إيه وظيفة الـ bootstrap program؟', a: 'أول كود بيشتغل عند تشغيل الجهاز، بيدور على الـ kernel ويحمّله في الذاكرة ويبدأ تنفيذه.' },
        { q: 'رتب التخزين من الأسرع للأبطأ.', a: 'Registers ثم cache ثم main memory (RAM) ثم SSD ثم hard disk ثم magnetic tape.' },
        { q: 'اذكر تلات مزايا للـ multiprocessor systems.', a: 'زيادة الـ throughput (شغل أكتر في نفس الوقت)، توفير في التكلفة لأن الأجهزة بتشارك الموارد، وزيادة الاعتمادية لأن فشل معالج مش بيوقف النظام.' },
        { q: 'إيه الفرق بين virtualization و distributed system؟', a: 'الـ virtualization بتخلي جهاز واحد يشغل أكتر من OS معزولين عن طريق hypervisor. الـ distributed system أجهزة حقيقية متعددة متوصلة بالشبكة وبتظهر للمستخدم كجهاز واحد.' },
        { q: 'إيه الفرق بين interrupt و trap؟', a: 'الـ interrupt مصدرها جهاز خارجي (زي انتهاء I/O)، والـ trap مصدرها البرنامج نفسه (زي خطأ قسمة على صفر أو system call). الاتنين بيعالجوا بنفس الطريقة تقريبًا.' }
    ],
    sources: 'المصادر: سلايدات Dr Moustafa (Chapter 1 - part2)، Silberschatz 10th edition.',
    prev: 'os-ch1-l1',
    next: 'os-ch2-l1'
};

LESSONS['os-ch2-l1'] = {
    subject: 'os', chapter: 'ch2', chapterName: 'Chapter 2: OS Structures',
    title: 'الدرس ٣: خدمات الـ OS و System Calls',
    sub: 'OS · Chapter 2',
    intro: 'الـ OS بيقدم للمستخدم والبرامج مجموعة خدمات، والبرامج بتطلبها عن طريق system calls. الدرس ده بيربط الكلام النظري باللي بتكتبه في الكود فعلاً.',
    blocks: [
        { t: 'key', x: 'خدمات الـ OS نوعين: خدمات للمستخدم (واجهة، تشغيل برامج، I/O، ملفات، اتصال، أخطاء) وخدمات للنظام (توزيع موارد، محاسبة، حماية). والبرنامج بيطلبها بـ system calls.' },
        { t: 'h', x: '١. الخدمات اللي بتفيد المستخدم' },
        { t: 'ul', items: [
            '**User interface**: CLI أو GUI أو touch-screen أو batch.',
            '**Program execution**: تحميل البرنامج في الذاكرة وتشغيله وإنهاؤه بشكل طبيعي أو بخطأ.',
            '**I/O operations**: القراءة والكتابة في ملفات أو أجهزة.',
            '**File-system manipulation**: إنشاء وقراءة وحذف الملفات والمجلدات والصلاحيات.',
            '**Communications**: تبادل بيانات بين processes، إما بـ shared memory أو message passing.',
            '**Error detection**: متابعة الأخطاء في الهاردوير والذاكرة والبرامج واتخاذ الإجراء المناسب.'
        ] },
        { t: 'h', x: '٢. الخدمات اللي بتخدم النظام نفسه' },
        { t: 'ul', items: [
            '**Resource allocation**: توزيع الـ CPU cycles والذاكرة والملفات وأجهزة الـ I/O بين المستخدمين والـ jobs.',
            '**Logging (accounting)**: تسجيل مين استخدم إيه وقد إيه.',
            '**Protection and security**: منع الوصول غير المصرح، وحماية البيانات.',
            '**Communication بين الأنظمة** في الشبكة.'
        ] },
        { t: 'h', x: '٣. System Calls' },
        { t: 'p', x: 'الـ system call هي الطريقة الوحيدة اللي البرنامج بيطلب بيها خدمة من الكيرنل. أغلب البرمجة مش بتكتبها مباشرة، بتستخدم **API** زي POSIX أو Win32، والـ API هي اللي بتنادي الـ system call.' },
        { t: 'ul', items: [
            '**Process control**: `fork`, `exec`, `exit`, `wait` — إنشاء وإنهاء processes.',
            '**File management**: `open`, `read`, `write`, `close`, `unlink`.',
            '**Device management**: `ioctl`, `read`, `write`.',
            '**Information maintenance**: `getpid`, `alarm`, `sleep`.',
            '**Communications**: `pipe`, `shmget`, `mmap`, `socket`.',
            '**Protection**: `chmod`, `umask`, `chown`.'
        ] },
        { t: 'note', tone: 'info', title: 'إزاي الـ system call بتشتغل', x: 'البرنامج بيحط رقم الـ system call في register، وبعدها بينفذ تعليمة trap بتغيّر الـ mode لـ kernel. الكيرنل بيدور على الخدمة في جدول الـ system calls وينفذها، وبعدها بيرجّع النتيجة ويرجّع الـ mode لـ user.' },
        { t: 'h', x: '٤. إزاي الكيرنل نفسه مبني' },
        { t: 'ul', items: [
            '**Monolithic**: كل الخدمات في كيرنل واحد كبير (زي Linux تقريبًا). سريع لكن تعديله صعب.',
            '**Microkernel**: أقل خدمات في الكيرنل والباقي في user space، أسهل في التوسع وأأمن، لكن أبطأ بسبب كثرة الرسائل.',
            '**Modules**: كيرنل بيحمّل أجزاء إضافية وقت التشغيل (زي Linux kernel modules).',
            '**Layered** و **Hybrid**: تقسيم طبقات، أو خليط زي Windows و macOS.'
        ] }
    ],
    practical: [
        { t: 'h', x: 'شوف الـ system calls بنفسك' },
        { t: 'code', x: "strace -c ls /tmp        # كل الـ system calls اللي بيعملها ls\ncat /proc/self/status | head -5   # معلومات عن العملية\nman 2 open              # توثيق الـ system call\nulimit -a               # حدود الموارد للـ user\nuname -r                # إصدار الكيرنل" },
        { t: 'ul', items: [
            '`strace` بيوريك الـ openat و read و write و close اللي بيستخدموا فعلاً لما تكتب ls.',
            '`man 2 open` القسم ٢ مخصوص للـ system calls، والقسم ٣ للمكتبات.',
            '`ulimit -a` بيوريك الحدود اللي الـ OS بيحطها على العمليات، ودي حماية resources.'
        ] }
    ],
    questions: [
        { q: 'اذكر خمس خدمات الـ OS اللي بتفيد المستخدم.', a: 'User interface، program execution، I/O operations، file-system manipulation، communications، error detection (وأي خمسة منهم كفاية).' },
        { q: 'إيه الفرق بين الخدمات اللي بتفيد المستخدم والخدمات اللي بتخدم النظام؟', a: 'الأولى بيستخدمها المستخدم والبرامج مباشرة زي الواجهة والملفات و I/O. التانية بتحافظ على النظام نفسه زي توزيع الموارد والـ accounting والحماية والأمان.' },
        { q: 'يعني إيه system call؟ وليه بنستخدم API بدلها؟', a: 'الـ system call هي الطلب الرسمي من الكيرنل لخدمة معينة. بنستخدم API زي POSIX لأنها أسهل وأكثر قابلية للنقل بين الأنظمة، وهي اللي بتترجم لـ system calls.' },
        { q: 'اذكر أمثلة system calls لإنشاء عملية وللتعامل مع ملف.', a: 'إنشاء عملية: fork و exec و exit و wait. ملفات: open و read و write و close و unlink.' },
        { q: 'إيه الفرق بين microkernel و monolithic kernel؟', a: 'الـ monolithic بيحط كل الخدمات في الكيرنل فبيبقى سريع لكن كبير وصعب التعديل. الـ microkernel بيحط أقل خدمات في الكيرنل والباقي في user space، فأسهل وأأمن لكن أبطأ بسبب الرسائل بين المكونات.' },
        { q: 'إيه دور الـ mode bit في الـ system call؟', a: 'التعليمة trap بتحوّل الـ mode من user لـ kernel عشان الكيرنل ينفذ الخدمة، والرجوع من الـ system call بيرجّع الـ mode لـ user. بكده المستخدم مش قادر ينفذ تعليمات privileged بنفسه.' }
    ],
    sources: 'المصادر: سلايدات Chapter 2 (Operating-System Services و System calls)، Silberschatz 10th edition.',
    prev: 'os-ch1-l2',
    next: 'os-ch3-l1'
};

LESSONS['os-ch3-l1'] = {
    subject: 'os', chapter: 'ch3', chapterName: 'Chapter 3: Processes',
    title: 'الدرس ٤: الـ Process و حالاته',
    sub: 'OS · Chapter 3 · الجزء الأول',
    intro: 'الـ process هي قلب الشابتر ده، وأكتر حاجة بتتسأل في العملي والنظري. هنا هتفهم الفرق بين البرنامج والـ process، وأجزاء الذاكرة، والحالات الخمسة، والـ PCB.',
    blocks: [
        { t: 'key', x: 'البرنامج ملف ساكن على الديسك، والـ process برنامج شغال فعلاً في الذاكرة. الـ process بتمر بخمس حالات، والـ OS بيدير كل واحدة عن طريق PCB.' },
        { t: 'h', x: '١. البرنامج مش الـ Process' },
        { t: 'p', x: 'البرنامج (program) كيان **سلبي** متخزن على الديسك كملف تنفيذي. الـ process كيان **نشط**. البرنامج بيبقى process لما الملف التنفيذي يتحمّل في الذاكرة. وبرنامج واحد ممكن يبقى كذا process، زي خمس مستخدمين بيفتحوا نفس البرنامج.' },
        { t: 'h', x: '٢. أجزاء الـ Process في الذاكرة' },
        { t: 'ul', items: [
            '**Text section**: كود البرنامج نفسه.',
            '**Program counter و registers**: النشاط الحالي، يعني التعليمة اللي جاية والقيم اللي في الـ registers.',
            '**Stack**: بيانات مؤقتة: باراميترات الدوال، عناوين الرجوع، المتغيرات المحلية.',
            '**Data section**: المتغيرات العامة (global).',
            '**Heap**: الذاكرة اللي بتتحجز ديناميكيًا وقت التشغيل (زي malloc).'
        ] },
        { t: 'note', tone: 'info', title: 'الترتيب في الذاكرة', x: 'من فوق لتحت: stack، وبعده heap، وبعدهم data، وفي الآخر text. الـ stack بينمو لتحت والـ heap بينمو لفوق، ولو اتقابلوا يبقى في مشكلة ذاكرة.' },
        { t: 'h', x: '٣. حالات الـ Process الخمسة' },
        { t: 'ol', items: [
            '**New**: الـ process بيتعمل دلوقتي.',
            '**Ready**: جاهز ومستني الـ CPU يبقى فاضي (مش شغال دلوقتي لكن كل حاجته جاهزة).',
            '**Running**: التعليمات بتتنفذ فعلاً على الـ CPU.',
            '**Waiting**: مستني حدث يحصل، زي انتهاء عملية I/O.',
            '**Terminated**: خلص تنفيذه.'
        ] },
        { t: 'note', tone: 'warn', title: 'الفرق اللي بيتلخبط', x: 'Ready معناها مستني الـ CPU. Waiting معناها مستني حاجة تانية خالص (I/O أو إشارة). الانتقال من Waiting بيروح لـ Ready مش لـ Running مباشرة.' },
        { t: 'h', x: '٤. الـ Process Control Block (PCB)' },
        { t: 'p', x: 'الـ PCB (اسمه كمان task control block) هو المكان اللي الـ OS بيحفظ فيه كل معلومات العملية. لما الـ process تتوقف، الـ PCB بيبقى هو اللي بيمثلها.' },
        { t: 'ul', items: [
            '**Process state**: running أو waiting أو غيرهم.',
            '**Program counter**: مكان التعليمة اللي بعدها.',
            '**CPU registers**: محتويات كل الـ registers الخاصة بالعملية.',
            '**CPU scheduling information**: الأولوية ومؤشرات الطوابير.',
            '**Memory-management information**: الذاكرة المحجوزة للعملية.',
            '**Accounting information**: وقت الـ CPU المستخدم ووقت التشغيل والحدود.',
            '**I/O status information**: الأجهزة المخصصة والملفات المفتوحة.'
        ] }
    ],
    practical: [
        { t: 'h', x: 'شوف الـ processes على اللينكس' },
        { t: 'code', x: "ps -ef | head -10        # كل العمليات بالتفاصيل\nps -o pid,ppid,stat,cmd -p $$   # العملية الحالية (شلتك) بحالتها\ncat /proc/$$/status | head -12  # معلومات العملية من الكيرنل\nkill -9 <PID>            # إنهاء عملية بالقوة" },
        { t: 'ul', items: [
            'العمود `STAT` هو حالة العملية: R شغالة، S مستنية، Z زومبي، T متوقفة.',
            '`PPID` هو رقم العملية الأب، وكل عملية ليها أب إلا الأولى (PID 1).',
            '`/proc/<pid>/status` هو الـ PCB بتاعها من ناحية الكيرنل: الحالة والذاكرة والـ threads.'
        ] }
    ],
    questions: [
        { q: 'إيه الفرق بين البرنامج والـ process؟', a: 'البرنامج كيان سلبي متخزن على الديسك كملف تنفيذي، والـ process كيان نشط هو البرنامج وهو شغال في الذاكرة. البرنامج بيبقى process لما يتحمّل في الذاكرة، وبرنامج واحد ممكن يبقى كذا process.' },
        { q: 'اذكر أجزاء الـ process في الذاكرة.', a: 'Text (الكود)، program counter والـ registers (النشاط الحالي)، stack (بيانات مؤقتة ومتغيرات محلية)، data (متغيرات عامة)، heap (ذاكرة ديناميكية).' },
        { q: 'اذكر حالات الـ process الخمسة.', a: 'New و Ready و Running و Waiting و Terminated.' },
        { q: 'إيه الفرق بين حالة Ready و حالة Waiting؟', a: 'Ready معناها العملية جاهزة ومستنية الـ CPU بس. Waiting معناها مستنية حدث خارجي زي انتهاء I/O، ومش هتبقى جاهزة غير لما الحدث يحصل.' },
        { q: 'اذكر خمس معلومات بتتخزن في الـ PCB.', a: 'حالة العملية، الـ program counter، محتويات الـ CPU registers، معلومات الـ scheduling (الأولوية)، معلومات إدارة الذاكرة، معلومات الـ accounting، وحالة الـ I/O والملفات المفتوحة.' },
        { q: 'ليه الـ PCB مهمة لما العملية تتوقف؟', a: 'لأنها بتحفظ كل اللي العملية محتاجاه عشان تكمل من نفس النقطة: الـ PC والـ registers والحالة. من غيرها الـ OS مش هيعرف يرجّعها تاني.' }
    ],
    sources: 'المصادر: سلايدات Chapter 3 Processes - Part 1 (Process Concept و Process State و PCB).',
    prev: 'os-ch2-l1',
    next: 'os-ch3-l2'
};

LESSONS['os-ch3-l2'] = {
    subject: 'os', chapter: 'ch3', chapterName: 'Chapter 3: Processes',
    title: 'الدرس ٥: Scheduling و Context Switch',
    sub: 'OS · Chapter 3 · الجزء الثاني',
    intro: 'إزاي الـ OS بيختار مين يشتغل على الـ CPU، وإيه اللي بيحصل لما يبدّل من عملية لعملية. ده الجزء اللي بيشرح الـ overhead الحقيقي في أي نظام.',
    blocks: [
        { t: 'key', x: 'الـ CPU scheduler بيختار من الـ ready queue. والـ context switch هو حفظ حالة العملية القديمة وتحميل الجديدة، وده شغل إضافي (overhead) مبيشتغلش لحساب أي عملية.' },
        { t: 'h', x: '١. طوابير الـ Scheduling' },
        { t: 'ul', items: [
            '**Job queue**: كل العمليات في النظام.',
            '**Ready queue**: العمليات اللي في الذاكرة وجاهزة ومستنية الـ CPU.',
            '**Device queue**: العمليات المستنية جهاز معين (زي القرص).',
            'الـ process بتتنقل بين الطوابير دي على طول، والـ OS بيحتفظ بمؤشرات لكل عملية في الـ PCB.'
        ] },
        { t: 'h', x: '٢. أنواع الـ Schedulers' },
        { t: 'ol', items: [
            '**Long-term scheduler (job scheduler)**: بيختار من العمليات اللي لسه بتدخل النظام ويحطها في الذاكرة. شغال قليل جدًا، ومهم لأنه بيحدد الـ degree of multiprogramming. لازم يوازن بين **I/O-bound** و **CPU-bound** processes.',
            '**Short-term scheduler (CPU scheduler)**: بيختار من الـ ready queue العملية اللي هتشتغل على الـ CPU. بينفذ كتير جدًا (كل كام مللي ثانية)، فلازم يكون سريع.',
            '**Medium-term scheduler**: بيعمل **swapping**، بيشيل عملية من الذاكرة لتحسين المزيج، ويرجّعها بعدين.'
        ] },
        { t: 'note', tone: 'info', title: 'ليه التوازن مهم؟', x: 'لو كل العمليات I/O-bound، الـ CPU هيبقى فاضي كتير. ولو كلهم CPU-bound، أجهزة الـ I/O هتبقى فاضية. الـ long-term scheduler بيحاول يخلط النوعين عشان الجهاز كله يبقى مشغول.' },
        { t: 'h', x: '٣. الـ Context Switch' },
        { t: 'p', x: 'لما الـ CPU يبدّل من عملية لعملية، لازم يحفظ **context** العملية القديمة في الـ PCB بتاعها، ويحمّل context العملية الجديدة من الـ PCB بتاعها. الـ context هو الـ PC والـ registers والحالة.' },
        { t: 'ul', items: [
            'الوقت اللي بيتاخد في التبديل اسمه **overhead**، ومبيشتغلش لحساب أي عملية.',
            'كل ما التبديل يزيد، كفاءة النظام تقل، عشان كده السرعة هنا مهمة جدًا.',
            'سرعة الـ context switch بتعتمد على دعم الهاردوير، زي عدد الـ registers.'
        ] },
        { t: 'h', x: '٤. عمليات على الـ Processes' },
        { t: 'ul', items: [
            '**Creation**: العملية الأب بتعمل عملية ابن بـ `fork()`. الابن بياخد نسخة من الذاكرة، وبعدها `exec()` بيحمّل برنامج جديد مكانه.',
            '**Termination**: بـ `exit()`، والأب بيستنى الابن بـ `wait()` عشان ياخد حالته.',
            '**Zombie**: عملية خلصت لكن الأب لسه مجابش نتيجتها، فبتفضل في جدول العمليات.',
            '**Orphan**: عملية أبوها مات، فبتتبنى بواسطة عملية تانية (في اللينكس systemd).'
        ] }
    ],
    practical: [
        { t: 'h', x: 'شوف fork و wait بنفسك' },
        { t: 'code', x: "#include <stdio.h>\n#include <unistd.h>\n#include <sys/wait.h>\n\nint main() {\n    pid_t pid = fork();\n    if (pid == 0) {\n        printf(\"I am the child, my pid = %d\\n\", getpid());\n    } else {\n        wait(NULL);\n        printf(\"I am the parent, child pid = %d\\n\", pid);\n    }\n    return 0;\n}\n\n// ترجمة وتشغيل\ngcc fork_demo.c -o fork_demo && ./fork_demo" },
        { t: 'ul', items: [
            'بعد `fork()` بيبقى فيه عمليتين بيشتغلوا نفس الكود، والفرق في القيمة اللي بترجع: صفر للابن ورقم الابن للأب.',
            '`wait(NULL)` بيخلي الأب يستنى لحد ما الابن يخلص، فبيمنع الزومبي.',
            'لو شلت `wait`، الابن ممكن يخلص قبل الأب ويبقى zombie لحد ما الأب يخلص.'
        ] }
    ],
    questions: [
        { q: 'اذكر أنواع الطوابير في الـ scheduling.', a: 'Job queue (كل العمليات)، ready queue (الجاهزة للـ CPU)، device queue (المستنية جهاز معين).' },
        { q: 'إيه الفرق بين long-term و short-term scheduler؟', a: 'الـ long-term بيختار العمليات اللي تدخل الذاكرة وبيشتغل قليل، وبيراقب الـ degree of multiprogramming والتوازن بين I/O-bound و CPU-bound. الـ short-term بيختار من الـ ready queue اللي هيشتغل على الـ CPU وبيشتغل كتير جدًا فلازم يكون سريع.' },
        { q: 'يعني إيه context switch؟ وليه بيعتبر overhead؟', a: 'حفظ حالة العملية القديمة في الـ PCB وتحميل حالة العملية الجديدة. بيعتبر overhead لأنه وقت بيضيع في التبديل نفسه ومبيشتغلش لحساب أي عملية.' },
        { q: 'إيه وظيفة الـ medium-term scheduler؟', a: 'بيعمل swapping: بيشيل عملية من الذاكرة ويحطها على الديسك (أو العكس) عشان يحسّن مزيج العمليات ويقلل الضغط على الذاكرة.' },
        { q: 'إيه الفرق بين zombie و orphan process؟', a: 'الزومبي عملية خلصت لكن الأب لسه مجابش حالتها بـ wait، فبتفضل مسجلة. الـ orphan عملية أبوها مات وهي لسه شغالة، فبتتبنى بعملية تانية.' },
        { q: 'إيه اللي بيعمله fork؟ وإيه اللي بيعمله exec؟', a: 'fork بيعمل عملية جديدة نسخة من الأب (نفس الكود والذاكرة) وبيرجّع صفر في الابن ورقم الابن في الأب. exec بيستبدل صورة العملية ببرنامج جديد، فالكود القديم بيتشال.' }
    ],
    sources: 'المصادر: سلايدات Chapter 3 Processes - Part 1 (Process Scheduling و Operations on Processes).',
    prev: 'os-ch3-l1',
    next: 'os-ch3-l3'
};

LESSONS['os-ch3-l3'] = {
    subject: 'os', chapter: 'ch3', chapterName: 'Chapter 3: Processes',
    title: 'الدرس ٦: التعاون بين العمليات (IPC)',
    sub: 'OS · Chapter 3 · الجزء الثالث',
    intro: 'العمليات المعزولة عن بعضها آمنة بس مش مفيدة. عشان تشتغل مع بعض محتاجة تواصل، والـ OS بيوفر طريقتين أساسيتين: shared memory و message passing.',
    blocks: [
        { t: 'key', x: 'Shared memory أسرع لأن مفيش system calls متكررة، لكنها محتاجة تزامن بين الطرفين. Message passing أبطأ لكنها أسهل وأأمن وبتشتغل عبر الشبكة.' },
        { t: 'h', x: '١. ليه العمليات بتتعاون' },
        { t: 'p', x: 'العملية المتعاونة (cooperating process) هي اللي بتقدر تأثر في غيرها أو تتأثر بيه. الفايدة: مشاركة المعلومات، السرعة (تقسيم الشغل على cores)، التنظيم (تقسيم النظام لموديولات)، والراحة.' },
        { t: 'h', x: '٢. الطريقتين' },
        { t: 'ul', items: [
            '**Shared memory**: منطقة ذاكرة مشتركة بين العمليات، كل واحد بيقرا ويكتب فيها. أسرع طريقة، لأن الـ system calls بتحصل مرة واحدة عند الإنشاء بس. المشكلة: لازم **تزامن** (synchronization) عشان مايحصلش تعارض.',
            '**Message passing**: العمليات بتبعت رسائل لبعض عن طريق الكيرنل. أبطأ لكن مفيدة للأنظمة الموزعة، ومش محتاجة ذاكرة مشتركة.'
        ] },
        { t: 'h', x: '٣. تفاصيل الـ Message Passing' },
        { t: 'ul', items: [
            '**Direct**: الرسالة بتتبعت لعملية معينة بالاسم/الرقم (send(P, msg)).',
            '**Indirect**: الرسالة بتروح لـ mailbox أو port، وأي عملية تعرف الـ mailbox تقدر تقرا منها.',
            '**Blocking (synchronous)**: المرسل بيستنى لحد ما الرسالة تتبعت فعلاً، والمستقبل بيستنى لحد ما تيجي.',
            '**Non-blocking (asynchronous)**: المرسل بيبعت ويكمل، والمستقبل بياخد رسالة أو NULL ويمشي.',
            '**Buffering**: الـ queue ممكن تكون zero capacity (لازم تزامن كامل)، أو bounded (عدد محدود)، أو unbounded.'
        ] },
        { t: 'h', x: '٤. الـ Pipes' },
        { t: 'ul', items: [
            '**Ordinary pipe**: اتجاه واحد بس (unidirectional)، بين process وأبوها أو أبنائها، وبتختفي لما العمليتين يخلصوا.',
            '**Named pipe (FIFO)**: ليها اسم في الـ file system، فبتشتغل بين أي عمليتين، وممكن تكون ثنائية الاتجاه.',
            '**Socket**: للتواصل عبر الشبكة بين أجهزة مختلفة.'
        ] },
        { t: 'h', x: '٥. مشكلة المنتج والمستهلك' },
        { t: 'p', x: 'عملية بتنتج بيانات (producer) وعملية بتستهلكها (consumer) وبيتشاركوا buffer. لو الـ buffer **unbounded** المنتج بيكمل والمستهلك بيستنى لما يلاقي حاجة. لو **bounded**، المنتج لازم يستنى لو الـ buffer اتملى.' }
    ],
    practical: [
        { t: 'h', x: 'جرّب الـ pipes في اللينكس' },
        { t: 'code', x: "# pipe: مخرج أمر بيدخل أمر تاني\nls -l /etc | grep conf | wc -l\n\n# named pipe\nmkfifo /tmp/mypipe\necho \"hello from writer\" > /tmp/mypipe &\ncat /tmp/mypipe\nrm /tmp/mypipe\n\n# shared memory موجودة في النظام\nipcs -m\n\n# sockets مفتوحة\nss -tuln | head" },
        { t: 'ul', items: [
            '`|` هي ordinary pipe: مخرج الأمر الأول بيتحول لمدخل التاني، في اتجاه واحد.',
            '`mkfifo` بيعمل named pipe، وبتشتغل بين أي عمليتين وبتفضل موجودة كملف.',
            '`ipcs -m` بيوريك segments الذاكرة المشتركة، و `ss` بيوريك الـ sockets المفتوحة.'
        ] }
    ],
    questions: [
        { q: 'إيه مزايا وعيوب الـ shared memory مقارنة بالـ message passing؟', a: 'Shared memory أسرع لأن الـ system calls بتحصل مرة واحدة عند الإنشاء، لكنها محتاجة تزامن بين العمليات عشان مايحصلش تعارض. Message passing أبطأ لكن أسهل وأأمن وبتشتغل عبر الشبكة.' },
        { q: 'إيه الفرق بين direct و indirect communication؟', a: 'في الـ direct الرسالة بتتبعت لعملية محددة، وفي الـ indirect بتتبعت لـ mailbox أو port وأي عملية تعرف الـ mailbox تقدر تستقبل.' },
        { q: 'إيه الفرق بين blocking و non-blocking send؟', a: 'الـ blocking send بيستنى لحد ما الرسالة تتبعت فعلاً (أو تتحط في buffer)، والـ non-blocking بيبعت ويكمل على طول.' },
        { q: 'إيه أنواع الـ buffering في الـ message passing؟', a: 'Zero capacity (لازم المرسل يستنى المستقبل)، bounded capacity (عدد محدود من الرسائل، المرسل بيستنى لو مليان)، unbounded capacity (المرسل مبستناش أبدًا).' },
        { q: 'إيه الفرق بين ordinary pipe و named pipe؟', a: 'الـ ordinary pipe اتجاه واحد بين عمليتين ليهم علاقة أبوة، وبتختفي لما يخلصوا. الـ named pipe ليها اسم في الـ file system، فبتشتغل بين أي عمليتين وبتفضل موجودة.' },
        { q: 'اشرح مشكلة المنتج والمستهلك في حالة buffer محدود.', a: 'المنتج بيحط بيانات في الـ buffer والمستهلك بياخد منها. لو الـ buffer اتملى، المنتج لازم يستنى لحد ما المستهلك يفضي مكان. ولو فضى، المستهلك بيستنى لحد ما المنتج يحط حاجة.' }
    ],
    sources: 'المصادر: سلايدات Chapter 3 Processes (Interprocess Communication).',
    prev: 'os-ch3-l2',
    next: 'os-ch4-l1'
};

LESSONS['os-ch4-l1'] = {
    subject: 'os', chapter: 'ch4', chapterName: 'Chapter 4: Threads',
    title: 'الدرس ٧: Threads',
    sub: 'OS · Chapter 4',
    intro: 'الـ thread هي وحدة التنفيذ جوه العملية. لو فهمت الفرق بين العملية والـ thread هتفهم ليه البرامج الحديثة سريعة، وليه فيه مشاكل بتظهر لما تشتغل بالتوازي.',
    blocks: [
        { t: 'key', x: 'الـ process بتملك الموارد، والـ thread هي اللي بتتنفذ. كل threads العملية بتشارك نفس الذاكرة والملفات، وكل واحد ليه stack و registers و program counter خاص بيه.' },
        { t: 'h', x: '١. يعني إيه Thread' },
        { t: 'p', x: 'الـ thread هي أصغر وحدة تنفيذ ممكن الـ CPU يجدولها. العملية الواحدة ممكن يكون فيها أكتر من thread بيشتغلوا مع بعض. كل thread ليه: thread ID، program counter، registers، وstack. لكن بيتشاركوا: الكود والبيانات والـ heap والملفات المفتوحة.' },
        { t: 'h', x: '٢. ليه بنستخدم Threads' },
        { t: 'ol', items: [
            '**الاستجابة (responsiveness)**: برنامج فيه thread للواجهة وthread للشغل التقيل، فالواجهة ماتتعلقش.',
            '**مشاركة الموارد**: الـ threads بتشارك الذاكرة افتراضيًا، فمفيش حاجة اسمها shared memory setup زي العمليات.',
            '**الاقتصاد**: عمل thread أسرع بكتير من عمل process، والـ context switch بين threads أرخص.',
            '**الاستفادة من الـ multiprocessor**: الـ threads بتشتغل فعليًا بالتوازي على أكتر من core.'
        ] },
        { t: 'h', x: '٣. User threads و Kernel threads' },
        { t: 'ul', items: [
            '**User threads**: بتدار من مكتبة في user space، الكيرنل مش عارف بيهم. سريعة لكن لو thread عمل blocking call، العملية كلها بتتوقف.',
            '**Kernel threads**: الكيرنل هو اللي بيديرها، فبتقدر تستفيد من الـ multicore، لكن إدارتها أغلى.'
        ] },
        { t: 'h', x: '٤. نماذج الـ Multithreading' },
        { t: 'ul', items: [
            '**Many-to-One**: كل الـ user threads على kernel thread واحد. لو واحد عمل blocking، الكل بيتوقف. مفيش توازي حقيقي.',
            '**One-to-One**: كل user thread ليه kernel thread. توازي حقيقي لكن عدد الـ threads محدود.', 
            '**Many-to-Many**: عدد من الـ user threads على عدد أقل أو مساوي من الـ kernel threads، توازن بين الاتنين.'
        ] },
        { t: 'note', tone: 'warn', title: 'مشكلة الـ threads', x: 'لأنهم بيشاركوا نفس الذاكرة، أي تعديل من غير تزامن ممكن يخرب البيانات (race condition). عشان كده محتاجين locks أو semaphores، وده موضوع الـ synchronization اللي جاي بعدين.' }
    ],
    practical: [
        { t: 'h', x: 'شوف الـ threads على اللينكس' },
        { t: 'code', x: "ps -eLf | head -10      # كل الـ threads في النظام\nps -o pid,nlwp,cmd -p $$   # عدد الـ threads في شلتك\ncat /proc/$$/status | grep Threads\n\n# برنامج C بيتعمل threads\n#include <pthread.h>\n#include <stdio.h>\nvoid *work(void *arg) { printf(\"thread running\\n\"); return NULL; }\nint main() {\n    pthread_t t;\n    pthread_create(&t, NULL, work, NULL);\n    pthread_join(t, NULL);\n    return 0;\n}\n// gcc t.c -o t -lpthread && ./t" },
        { t: 'ul', items: [
            'العمود `NLWP` هو عدد الـ threads في العملية.',
            '`pthread_create` بيعمل thread جديد، و`pthread_join` بيستنى لحد ما يخلص.',
            'لو نسيت `-lpthread` في الترجمة، هتطلعلك أخطاء linking.'
        ] }
    ],
    questions: [
        { q: 'إيه الفرق بين process و thread؟', a: 'الـ process بتملك الموارد (ذاكرة، ملفات) وكيان مستقل، والـ thread وحدة تنفيذ جوه العملية بتشارك مواردها مع باقي الـ threads. كل thread ليه stack و registers و PC خاصين بيه.' },
        { q: 'اذكر أربع مزايا لاستخدام الـ threads.', a: 'الاستجابة (الواجهة ماتتعلقش)، مشاركة الموارد، الاقتصاد (إنشاء وتبديل أرخص من العمليات)، والاستفادة من المعالجات المتعددة.' },
        { q: 'إيه الفرق بين user threads و kernel threads؟', a: 'الـ user threads بتدار من مكتبة في user space والكيرنل مش عارف بيهم، فلو واحد عمل blocking بيتوقف الكل. الـ kernel threads بيديرها الكيرنل فبتستفيد من الـ multicore لكن إدارتها أغلى.' },
        { q: 'اذكر نماذج الـ multithreading وتقييم كل واحد.', a: 'Many-to-One: كل الـ user threads على kernel thread واحد، blocking بيوقف الكل ومفيش توازي. One-to-One: كل user thread ليه kernel thread، توازي حقيقي لكن العدد محدود. Many-to-Many: توزيع مرن بيوازن بين الاتنين.' },
        { q: 'ليه الـ threads بتخلق مشاكل تزامن؟', a: 'لأنهم بيشاركوا نفس الذاكرة، فلو اتنين عدلوا نفس المتغير في نفس الوقت ممكن يحصل race condition والنتيجة تبقى غلط. الحل locks أو semaphores.' },
        { q: 'إيه اللي بيتشارك بين threads نفس العملية وإيه اللي بيكون خاص؟', a: 'بيتشاركوا: الكود والبيانات والـ heap والملفات المفتوحة. وبيبقى خاص لكل thread: الـ stack والـ registers والـ program counter.' }
    ],
    sources: 'المصادر: سلايدات Chapter 4 Threads.',
    prev: 'os-ch3-l3',
    next: 'os-ch5-l1'
};

LESSONS['os-ch5-l1'] = {
    subject: 'os', chapter: 'ch5', chapterName: 'Chapter 5: CPU Scheduling',
    title: 'الدرس ٨: خوارزميات CPU Scheduling',
    sub: 'OS · Chapter 5 · الجزء الأول',
    intro: 'ده الشابتر اللي فيه مسائل حسابية بتتحل بالقلم. هتفهم الـ criteria اللي بنقيس بيها، والخوارزميات الأساسية، ومتى الخوارزمية بتفضل التانية.',
    blocks: [
        { t: 'key', x: 'الـ CPU scheduling بيختار من الـ ready queue العملية اللي تشتغل. الخوارزميات بتختلف في العدل والسرعة والاستجابة، ومفيش خوارزمية واحدة الأفضل في كل الحالات.' },
        { t: 'h', x: '١. الـ CPU–I/O Burst Cycle' },
        { t: 'p', x: 'تنفيذ العملية عبارة عن دورات: تشتغل على الـ CPU شوية (CPU burst) وبعدها تستنى I/O (I/O burst) وهكذا لحد ما تخلص. البرامج اللي bursts بتاعتها قصيرة كتير اسمها **I/O-bound**، واللي bursts بتاعتها طويلة اسمها **CPU-bound**. معظم البرامج I/O-bound، وده اللي بيخلي الـ scheduling مهم.' },
        { t: 'h', x: '٢. Preemptive و Non-preemptive' },
        { t: 'ul', items: [
            '**Non-preemptive**: العملية بتفضل على الـ CPU لحد ما تخلص أو تعمل blocking بنفسها.',
            '**Preemptive**: الـ OS بيقدر يسحب الـ CPU من العملية في أي وقت، زي لما تيجي عملية أولويتها أعلى أو لما يخلص الـ time quantum.',
            'الـ preemptive أصعب: لازم يحافظ على اتساق البيانات المشتركة، وممكن يعمل race conditions.'
        ] },
        { t: 'h', x: '٣. الـ Dispatcher' },
        { t: 'p', x: 'الـ dispatcher هو الجزء اللي بينقل التحكم فعليًا للعملية المختارة: بيبدّل الـ context، ويحوّل لـ user mode، ويروح لمكان البرنامج المناسب. الوقت اللي بياخده اسمه **dispatch latency**.' },
        { t: 'h', x: '٤. معايير التقييم' },
        { t: 'ul', items: [
            '**CPU utilization**: نخلي الـ CPU مشغول أكتر وقت ممكن (من ٤٠٪ لـ ٩٠٪ في الأنظمة الحقيقية).',
            '**Throughput**: عدد العمليات اللي بتخلص في وحدة الزمن.',
            '**Turnaround time**: من لحظة دخول العملية للنظام لحد ما تخلص.',
            '**Waiting time**: مجموع الوقت اللي قضته في الـ ready queue.',
            '**Response time**: من لحظة الإرسال لحد أول استجابة (مهم في الأنظمة التفاعلية).'
        ] },
        { t: 'note', tone: 'info', title: 'قاعدة مهمة في المسائل', x: 'الـ waiting time هو الوقت في الـ ready queue بس، مش وقت التنفيذ ولا وقت الـ I/O. والـ turnaround = completion time − arrival time = waiting + burst (+ I/O).' },
        { t: 'h', x: '٥. الخوارزميات' },
        { t: 'ul', items: [
            '**FCFS**: اللي ييجي الأول يتخدم الأول. بسيط جدًا، لكن فيه **convoy effect**: عملية طويلة بتخلي كل اللي بعدها يستنى.',
            '**SJF (Shortest Job First)**: اللي burst بتاعه أقصر يشتغل الأول. **أفضل خوارزمية في أقل متوسط waiting time**، لكن مشكلتها معرفة طول الـ burst مقدماً، وممكن تعمل **starvation** للعمليات الطويلة.',
            '**SRTF**: نسخة preemptive من SJF، بتقارن الوقت المتبقي، فبتسحب الـ CPU لو وصلت عملية أقصر.',
            '**Priority Scheduling**: كل عملية ليها أولوية، واللي أولويته أعلى بيشتغل. مشكلته الـ starvation، وحلها **aging** (بتزوّد أولوية العملية كل ما تستنى أكتر).',
            '**Round Robin (RR)**: كل عملية بتاخد **time quantum** صغير وبعدها بتروح آخر الطابور. عدل ومفيد للأنظمة التفاعلية، والـ quantum لو كبير بيبقى FCFS ولو صغير جدًا بيبقى الـ overhead عالي.',
            '**Multilevel Queue**: طوابير بأولويات مختلفة (زي interactive و batch).',
            '**Multilevel Feedback Queue**: العملية بتقدر تتنقل بين الطوابير حسب سلوكها، فبتتحل مشكلة معرفة طول الـ burst مقدماً.'
        ] }
    ],
    practical: [
        { t: 'h', x: 'شوف الـ scheduling على جهازك' },
        { t: 'code', x: "chrt -p $$            # سياسة الجدولة والأولوية لعملية\nps -eo pid,ni,pri,cmd --sort=-pri | head -10   # الأولويات\nnice -n 10 sleep 100 &   # شغّل عملية بأولوية أقل\ntop -o %CPU            # مين بياكل الـ CPU" },
        { t: 'ul', items: [
            'اللينكس بيستخدم CFS (Completely Fair Scheduler) اللي شبه فكرة الـ RR بس بحسابات دقيقة للعدالة.',
            '`nice` بيغيّر أولوية العملية، والقيمة الأقل معناها أولوية أعلى.',
            'العمود `NI` هو الـ nice value و `PRI` هي الأولوية الفعلية.'
        ] }
    ],
    questions: [
        { q: 'إيه الفرق بين preemptive و non-preemptive scheduling؟', a: 'في non-preemptive العملية بتفضل على الـ CPU لحد ما تخلص أو تعمل blocking بنفسها. في preemptive الـ OS بيقدر يسحب الـ CPU منها في أي وقت، زي لما تيجي عملية أعلى أولوية أو يخلص الـ quantum.' },
        { q: 'اذكر خمس معايير لتقييم خوارزميات الـ scheduling.', a: 'CPU utilization، throughput، turnaround time، waiting time، response time.' },
        { q: 'إيه أفضل خوارزمية من ناحية متوسط الـ waiting time؟ وليه مش بنستخدمها دايمًا؟', a: 'SJF (Shortest Job First). مش بنستخدمها دايمًا لأننا مش بنعرف طول الـ burst مقدماً، وممكن تعمل starvation للعمليات الطويلة.' },
        { q: 'إيه الـ convoy effect؟', a: 'في FCFS، لما عملية طويلة تشتغل الأول، كل العمليات القصيرة اللي بعدها تستنى، فمتوسط الـ waiting time بيزيد والجهاز بيبقى مش مستغل كويس.' },
        { q: 'إيه الـ aging وليه بنستخدمه؟', a: 'تقنية بتزوّد أولوية العملية تدريجيًا كل ما تستنى أكتر في الـ ready queue، عشان نمنع الـ starvation في priority scheduling.' },
        { q: 'في Round Robin، إيه اللي يحصل لو الـ time quantum كبير جدًا؟ ولو صغير جدًا؟', a: 'لو كبير جدًا، الخوارزمية بتتحول لـ FCFS والـ response time بيطول. لو صغير جدًا، عدد الـ context switches بيزيد والـ overhead بياكل كفاءة الـ CPU.' },
        { q: 'إيه وظيفة الـ dispatcher؟', a: 'بينقل التحكم فعليًا للعملية المختارة: يبدّل الـ context، يحوّل لـ user mode، ويقفز لمكان البرنامج الصح. الوقت اللي بياخده اسمه dispatch latency.' }
    ],
    sources: 'المصادر: سلايدات Chapter 5 CPU Scheduling Part 1 و Part 2.',
    prev: 'os-ch4-l1',
    next: 'os-ch5-l2'
};

LESSONS['os-ch5-l2'] = {
    subject: 'os', chapter: 'ch5', chapterName: 'Chapter 5: CPU Scheduling',
    title: 'الدرس ٩: مسائل Scheduling محلولة',
    sub: 'OS · Chapter 5 · مسائل بالحل',
    intro: 'المسائل دي هي اللي بتيجي في الامتحان. الطريقة واحدة دايمًا: ارسم الـ Gantt chart، وبعدها احسب waiting و turnaround لكل عملية، وبعدها المتوسط.',
    blocks: [
        { t: 'key', x: 'Turnaround = وقت الخلاص − وقت الوصول. Waiting = turnaround − burst. والمطلوب غالبًا متوسط الـ waiting، فاحسبه لكل عملية واقسم على العدد.' },
        { t: 'h', x: 'المسألة ١: تلات عمليات كلهم واصلين في نفس الوقت' },
        { t: 'p', x: 'P1 burst = 24، P2 burst = 3، P3 burst = 3، وكلهم arrival = 0.' },
        { t: 'h', x: 'الحل بـ FCFS' },
        { t: 'code', x: 'Gantt:  | P1 (0-24) | P2 (24-27) | P3 (27-30) |\n\nP1: waiting 0,  turnaround 24\nP2: waiting 24, turnaround 27\nP3: waiting 27, turnaround 30\n\nمتوسط الـ waiting = (0+24+27)/3 = 17\nمتوسط الـ turnaround = (24+27+30)/3 = 27' },
        { t: 'h', x: 'نفس المسألة بـ SJF' },
        { t: 'code', x: 'Gantt:  | P2 (0-3) | P3 (3-6) | P1 (6-30) |\n\nP2: waiting 0, turnaround 3\nP3: waiting 3, turnaround 6\nP1: waiting 6, turnaround 30\n\nمتوسط الـ waiting = (0+3+6)/3 = 3\nمتوسط الـ turnaround = (3+6+30)/3 = 13' },
        { t: 'p', x: 'الفرق واضح: من ١٧ لـ ٣. ده اللي بيخلي SJF هي الأفضل في متوسط الـ waiting.' },
        { t: 'h', x: 'نفس المسألة بـ Round Robin و quantum = 4' },
        { t: 'code', x: 'Gantt: | P1 (0-4) | P2 (4-7) | P3 (7-10) | P1 (10-30) |\n\nP1: waiting 6,  turnaround 30\nP2: waiting 4,  turnaround 7\nP3: waiting 7,  turnaround 10\n\nمتوسط الـ waiting = (6+4+7)/3 = 5.67\nمتوسط الـ turnaround = (30+7+10)/3 = 15.67' },
        { t: 'note', tone: 'info', title: 'لاحظ', x: 'P2 و P3 خلصوا بسرعة مع RR، لكن P1 (الطويلة) اتأخرت أكتر من FCFS. الـ RR بيحسّن الاستجابة للقصيرة على حساب الـ turnaround الكلي.' },
        { t: 'h', x: 'المسألة ٢: عمليات بأوقات وصول مختلفة' },
        { t: 'p', x: 'P1 (arrival 0, burst 8)، P2 (arrival 1, burst 4)، P3 (arrival 2, burst 9)، P4 (arrival 3, burst 5).' },
        { t: 'h', x: 'الحل بـ SJF (non-preemptive)' },
        { t: 'code', x: 'Gantt: | P1 (0-8) | P2 (8-12) | P4 (12-17) | P3 (17-26) |\n\nP1: waiting 0,  turnaround 8\nP2: waiting 7,  turnaround 11\nP3: waiting 15, turnaround 24\nP4: waiting 9,  turnaround 14\n\nمتوسط الـ waiting = 31/4 = 7.75\nمتوسط الـ turnaround = 57/4 = 14.25' },
        { t: 'h', x: 'نفس المسألة بـ SRTF (preemptive)' },
        { t: 'code', x: 'Gantt: | P1 (0-1) | P2 (1-5) | P4 (5-10) | P1 (10-17) | P3 (17-26) |\n\nP1: waiting 9,  turnaround 17\nP2: waiting 0,  turnaround 4\nP3: waiting 15, turnaround 24\nP4: waiting 2,  turnaround 7\n\nمتوسط الـ waiting = 26/4 = 6.5\nمتوسط الـ turnaround = 52/4 = 13' },
        { t: 'p', x: 'P2 وصل في وقت ١ وburst بتاعه ٤ أصغر من المتبقي من P1 (٧)، فالـ SRTF سحب الـ CPU من P1. وبعدها P4 كان أقصر من P1 فسبقه. النتيجة: المتوسط قل من ٧٫٧٥ لـ ٦٫٥.' }
    ],
    practical: [
        { t: 'h', x: 'اتأكد من حساباتك بكود صغير' },
        { t: 'code', x: "# حساب متوسط الـ waiting لأي جدول عمليات\npython3 - <<'EOF'\nprocs = [('P1',0,8), ('P2',1,4), ('P3',2,9), ('P4',3,5)]\nt = 0; done = {}\nrem = {n:b for n,a,b in procs}\narr = {n:a for n,a,b in procs}\nwhile rem:\n    ready = [n for n in rem if arr[n] <= t]\n    if not ready:\n        t += 1; continue\n    n = min(ready, key=lambda x: rem[x])\n    rem[n] -= 1; t += 1\n    if rem[n] == 0:\n        done[n] = t; del rem[n]\nwait = {n: done[n]-arr[n]-dict((p[0],p[2]) for p in procs)[n] for n in done}\nprint('waiting', wait, 'avg', sum(wait.values())/len(wait))\nEOF" },
        { t: 'ul', items: [
            'الكود ده بيحاكي SRTF: كل وحدة زمن بيختار أقصر وقت متبقي.',
            'النتيجة لازم تطلع 6.5، وده نفس اللي حسبناه بالقلم في المسألة ٢.',
            'جرّب تغيّر `min` لـ `max` وتشوف إزاي المتوسط بيزيد، ده بيوريك قيمة SJF.'
        ] }
    ],
    questions: [
        { q: 'إيه الفرق بين turnaround time و waiting time؟', a: 'الـ turnaround هو الوقت الكلي من وصول العملية لحد ما تخلص. الـ waiting هو الوقت اللي قضته في الـ ready queue بس. العلاقة: turnaround = waiting + burst (+ وقت الـ I/O).' },
        { q: 'تلات عمليات واصلين مع بعض: 24 و 3 و 3. احسب متوسط الـ waiting في FCFS.', a: 'بالترتيب: P1 يستنى 0، P2 يستنى 24، P3 يستنى 27. المتوسط = 51/3 = 17.' },
        { q: 'نفس العمليات بـ SJF، إيه المتوسط؟', a: 'الترتيب P2 ثم P3 ثم P1: waiting = 0 و 3 و 6، المتوسط = 9/3 = 3.' },
        { q: 'نفس العمليات بـ RR و quantum = 4، إيه متوسط الـ waiting؟', a: 'P1 يستنى 6، P2 يستنى 4، P3 يستنى 7. المتوسط = 17/3 = 5.67، والـ turnaround المتوسط = 47/3 = 15.67.' },
        { q: 'في مسألة أوقات الوصول المختلفة، ليه SRTF أحسن من SJF؟', a: 'لأن SRTF بيقارن الوقت المتبقي مش الـ burst الأصلي، فبيسحب الـ CPU لما تيجي عملية أقصر من المتبقي. في المثال المتوسط نزل من 7.75 لـ 6.5.' },
        { q: 'إيه أول خطوة بتحلها بيها أي مسألة scheduling؟', a: 'ترسم الـ Gantt chart بالترتيب الصح مع الأوقات، وبعدها تحسب لكل عملية وقت الخلاص، ومنه الـ turnaround والـ waiting، وفي الآخر المتوسط.' }
    ],
    sources: 'المصادر: سلايدات Chapter 5، والأمثلة الكلاسيكية اللي بتتكرر في الامتحانات. كل الأرقام اتحققت بحساب آلي.',
    prev: 'os-ch5-l1'
};

LESSONS['os-lab-l1'] = {
    subject: 'os', chapter: 'linux', chapterName: 'عملي Linux',
    title: 'الدرس ١٠: أوامر اللينكس للعملي',
    sub: 'OS · عملي',
    intro: 'العملي في الـ OS بيبقى أوامر وسكربتات. الدرس ده بيجمع الأوامر اللي بتتسأل عنها فعلاً، مقسمة حسب الشغل اللي بتعمله، ومعه تمارين.',
    blocks: [
        { t: 'key', x: 'أوامر اللينكس بتتقسم لست مجموعات: الملفات، البحث، الصلاحيات، العمليات، النظام، والـ pipes. حفظ المجموعات أسهل بكتير من حفظ الأوامر واحد واحد.' },
        { t: 'h', x: '١. التنقل والملفات' },
        { t: 'code', x: "pwd                 # أنا فين\nls -la              # كل الملفات بالتفاصيل والمخفية\ncd /var/log         # تنقل\nmkdir -p a/b/c      # اعمل مجلدات متداخلة\ncp -r src dst       # انسخ مجلد\nmv old.txt new.txt  # غيّر الاسم أو انقل\nrm -rf build        # امسح مجلد بكل اللي فيه\ncat file.txt        # اطبع المحتوى\nless file.txt       # اقرا بالصفحات\ntail -n 20 log.txt  # آخر ٢٠ سطر\nwc -l file.txt      # عدد السطور" },
        { t: 'h', x: '٢. البحث' },
        { t: 'code', x: "find /etc -name '*.conf'          # بالاسم\nfind . -type f -size +10M         # ملفات أكبر من ١٠ ميجا\ngrep -rn 'error' /var/log         # بحث جوه الملفات\nwhich python3                     # مكان الأمر" },
        { t: 'h', x: '٣. الصلاحيات' },
        { t: 'p', x: 'الصلاحيات تلاتة: read (4) و write (2) و execute (1)، لكل من owner و group و others. مثال `chmod 755 file` معناها rwx للـ owner و r-x للـ group و r-x للـ others.' },
        { t: 'code', x: "chmod 755 script.sh\nchmod +x script.sh\nchown ahmed:ahmed file.txt\nls -l                # rwxr-xr-x" },
        { t: 'h', x: '٤. العمليات والنظام' },
        { t: 'code', x: "ps aux              # كل العمليات\ntop                 # متابعة مباشرة\nkill -9 1234        # إنهاء بالقوة\nkill -15 1234       # طلب إنهاء لطيف\njobs                # الوظائف في شلتك\nfg %1               # رجّع وظيفة للمقدمة\nsleep 100 &         # شغّل في الخلفية\ndf -h               # مساحة الأقراص\nfree -h             # الذاكرة\nuname -a            # معلومات النظام\nwhoami              # المستخدم الحالي\ndate                # التاريخ" },
        { t: 'h', x: '٥. الـ Pipes و redirection' },
        { t: 'code', x: "ls -l | grep '.txt' | wc -l     # pipe\ncommand > out.txt               # اكتب في ملف (يمسح القديم)\ncommand >> out.txt              # ضيف في آخر الملف\ncommand 2> err.txt              # الأخطاء لوحدها\ncommand > out.txt 2>&1          # الاتنين في نفس الملف" }
    ],
    practical: [
        { t: 'h', x: 'تمارين اعملها بنفسك' },
        { t: 'ol', items: [
            'اعمل مجلد اسمه lab جوه home، وجواه تلات ملفات فيها نص، واطبع عدد سطور كل واحد.',
            'اعمل ملف اسمه run.sh فيه `echo hello` وخليه قابل للتنفيذ وشغّله.',
            'دور على كل الملفات اللي حجمها أكبر من ١ ميجا في /var واعرض عددهم.',
            'شوف أعلى ٥ عمليات استهلاكًا للذاكرة.',
            'اعمل pipe يجيب عدد المستخدمين المختلفين اللي ليهم processes شغالة.'
        ] },
        { t: 'code', x: "# حلول مقترحة\nmkdir -p ~/lab && cd ~/lab\necho -e 'line1\\nline2' > a.txt; echo 'x' > b.txt; echo -e 'a\\nb\\nc' > c.txt\nwc -l *.txt\n\necho 'echo hello' > run.sh && chmod +x run.sh && ./run.sh\n\nfind /var -type f -size +1M 2>/dev/null | wc -l\n\nps -eo rss,pid,cmd --sort=-rss | head -6\n\nps -eo user --no-headers | sort -u | wc -l" }
    ],
    questions: [
        { q: 'إيه الفرق بين > و >>؟', a: 'الـ `>` بيكتب في الملف من الأول ويمسح أي محتوى قديم، والـ `>>` بيضيف في آخر الملف من غير ما يمسح.' },
        { q: 'يعني إيه chmod 755؟', a: 'الـ owner عنده rwx (7)، والـ group عنده r-x (5)، والـ others عنده r-x (5). يعني الكل يقدر يقرا وينفذ، لكن التعديل للـ owner بس.' },
        { q: 'إيه الفرق بين kill -9 و kill -15؟', a: 'kill -15 (SIGTERM) طلب إنهاء لطيف بيسمح للعملية تنظف وتقفل ملفاتها، و kill -9 (SIGKILL) بيقتلها فورًا من غير فرصة للتنظيف، فبيستخدم لما العملية تعلق.' },
        { q: 'إزاي تلاقي كل الملفات اللي اسمها ينتهي بـ .conf؟', a: 'بأمر find مع -name، أو بـ locate لو الداتابيز محدثة.', code: "find / -name '*.conf' 2>/dev/null" },
        { q: 'إزاي تجيب عدد السطور في ملف؟', a: 'بأمر wc -l.', code: 'wc -l file.txt' },
        { q: 'إزاي تحوّل مخرجات أمر لمدخل أمر تاني؟', a: 'بالـ pipe `|`، ومثال: ls -l | grep txt | wc -l.' }
    ],
    sources: 'المصادر: أوامر اللينكس الأساسية المطلوبة في عملي الـ OS.',
    prev: 'os-ch5-l2'
};

LESSONS['se-l1'] = {
    subject: 'se', chapter: 'lec1', chapterName: 'Lecture 1: Introduction',
    title: 'الدرس ١: مقدمة هندسة البرمجيات',
    sub: 'SWE · Lecture 1',
    intro: 'هندسة البرمجيات مش "برمجة أحسن"، هي إدارة تعقيد المشاريع الكبيرة. الدرس ده بيحدد المشكلة اللي المادة اتعملت عشانها.',
    blocks: [
        { t: 'key', x: 'الـ software engineering هي إنتاج برمجيات بجودة عالية في وقت وميزانية محددة، بالأساس إن البرمجيات الكبيرة مستحيل تتطور بالطريقة الفردية.' },
        { t: 'h', x: '١. يعني إيه Software Engineering' },
        { t: 'p', x: 'هي تخصص هندسي بيهتم بكل جوانب إنتاج البرمجيات، من أول تحديد المطلوب لحد الصيانة بعد التسليم. يعني مش بس الكود: تصميم، اختبار، إدارة، وتوثيق.' },
        { t: 'h', x: '٢. ليه البرمجيات بتفشل' },
        { t: 'ul', items: [
            '**Complexity**: المشاريع الكبيرة فيها ملايين السطور ومئات الأجزاء المترابطة.',
            '**التغيير المستمر**: المتطلبات بتتغير أثناء التطوير، والكود لازم يتغير معاها.',
            '**التواصل**: الفريق كبير، وسوء الفهم بين العميل والفريق هو أشهر سبب فشل.',
            '**الضغط**: مواعيد وميزانيات ثابتة مع متطلبات مش واضحة.'
        ] },
        { t: 'h', x: '٣. الفرق بين البرنامج والمنتج البرمجي' },
        { t: 'ul', items: [
            '**Software product**: نظام كامل بيتسلم للعميل، فيه كود وتوثيق واختبارات وملفات إعداد ودليل استخدام.',
            '**البرنامج لوحده**: كود شغال على جهاز المطور، مش كفاية كمنتج.',
            'الفرق ده بيتسأل عنه كتير: المنتج = برمجيات + توثيق + إعدادات + دعم.'
        ] },
        { t: 'h', x: '٤. أخلاقيات المهنة' },
        { t: 'p', x: 'المهندس مسؤول عن الجودة والأمان وخصوصية بيانات المستخدمين، ومينفعش يسلّم نظام بيعرف إنه بيأذي الناس أو بيخالف القانون، حتى لو العميل طلب كده.' }
    ],
    practical: [
        { t: 'h', x: 'طبّق على مشروع حقيقي' },
        { t: 'p', x: 'خد أي فكرة مشروع بتفكر فيها (مثلاً موقع حجز):' },
        { t: 'ol', items: [
            'اكتب في ٥ سطور: المشكلة، مين المستخدمين، وإيه أهم ٣ وظايف.',
            'اكتب إيه اللي ممكن يخلي المشروع يفشل في كل واحدة من النقط اللي فوق (تعقيد، تغيير، تواصل).',
            'حدد إيه "المنتج" اللي هتسلّمه: كود بس، ولا معاه توثيق واختبارات ودليل؟'
        ] }
    ],
    questions: [
        { q: 'عرّف هندسة البرمجيات.', a: 'تخصص هندسي بيهتم بكل جوانب إنتاج البرمجيات، من تحديد المتطلبات للتصميم للتطوير للاختبار للصيانة، بهدف إنتاج برمجيات بجودة عالية في حدود الوقت والميزانية.' },
        { q: 'اذكر أربع أسباب بتخلي مشاريع البرمجيات تفشل.', a: 'التعقيد المتزايد، تغيّر المتطلبات، سوء التواصل بين الفريق والعميل، والضغط بمواعيد وميزانيات ثابتة مع متطلبات غير واضحة.' },
        { q: 'إيه الفرق بين برنامج ومنتج برمجي؟', a: 'المنتج فيه الكود + التوثيق + ملفات الإعداد + الاختبارات + دليل الاستخدام والدعم. البرنامج مجرد كود شغال.' },
        { q: 'ليه البرمجيات أغلى من الهاردوير في الأنظمة الكبيرة؟', a: 'لأن تكلفة الهاردوير بتنزل مع الوقت، لكن تكلفة تطوير وصيانة البرمجيات بتزيد لأنها بتتعقد وبتتغير. أغلب تكلفة النظام بتبقى في البرمجيات.' },
        { q: 'اذكر مسؤوليتين أخلاقيتين على مهندس البرمجيات.', a: 'إنه مايسلّمش نظام بيعرف إنه بيأذي المستخدمين أو بيخالف القانون، ويحافظ على سرية وخصوصية بيانات المستخدمين.' }
    ],
    sources: 'المصادر: سلايدات SWE Lecture 1 (د. فاطمة السيد و د. أحمد يسري).',
    next: 'se-l2'
};

LESSONS['se-l2'] = {
    subject: 'se', chapter: 'lec2', chapterName: 'Lecture 2: Software Processes',
    title: 'الدرس ٢: العمليات والنماذج',
    sub: 'SWE · Lecture 2',
    intro: 'الـ software process هو الطريقة اللي بنبني بيها البرنامج. النماذج المختلفة هي إجابات مختلفة على سؤال: بنعمل الحاجات بإيه ترتيب؟',
    blocks: [
        { t: 'key', x: 'كل عملية برمجية لازم تحتوي أربع أنشطة: specification و design/implementation و validation و evolution. والفرق بين النماذج هو ترتيبهم وتكرارهم.' },
        { t: 'h', x: '١. الأنشطة الأربعة الأساسية' },
        { t: 'ol', items: [
            '**Software specification**: تحديد الوظايف والقيود.',
            '**Design and implementation**: إنتاج البرمجيات اللي تحقق المتطلبات.',
            '**Validation (testing)**: التأكد إن البرنامج بيعمل اللي العميل عايزه.',
            '**Evolution (maintenance)**: تعديل البرنامج مع تغيّر احتياجات العميل.'
        ] },
        { t: 'h', x: '٢. نموذج Waterfall' },
        { t: 'p', x: 'مراحل متتالية: متطلبات ثم تصميم ثم تنفيذ ثم اختبار ثم صيانة. بسيط وواضح، لكنه **مش بيتعامل مع التغيير**، لأن الرجوع لمرحلة سابقة مكلف جدًا. مناسب لما المتطلبات ثابتة ومفهومة.' },
        { t: 'h', x: '٣. Incremental Development' },
        { t: 'p', x: 'بنبني النظام على نسخ (increments)، كل نسخة بتضيف وظيفة وبتتسلّم. مزاياها: التكلفة أقل في التغيير، والتغذية الراجعة من العميل بتيجي بدري. عيوبها: الإدارة أصعب، والهيكل العام ممكن يبقى مش واضح، والتوثيق بيقل.' },
        { t: 'h', x: '٤. Integration and Configuration' },
        { t: 'p', x: 'بنعيد استخدام أنظمة أو مكونات موجودة وندمجها ونظبطها على احتياجات العميل. شائع جدًا في الأنظمة التجارية، لأنه أسرع وأرخص من البناء من الأول، بس بيتوقف على جودة المكونات المتاحة.' },
        { t: 'note', tone: 'info', title: 'متى تختار إيه', x: 'متطلبات ثابتة ومش هتتغير ⇒ waterfall. متطلبات هتتغير والعميل عايز يشوف حاجة بسرعة ⇒ incremental. عندك مكونات جاهزة أو منتج جاهز يتظبط ⇒ integration and configuration.' }
    ],
    practical: [
        { t: 'h', x: 'حدد النموذج المناسب' },
        { t: 'ol', items: [
            'نظام مستشفى حكومي متطلباته معروفة ومحددة بقانون: أنهي نموذج؟ (waterfall، لأن المتطلبات ثابتة والخطأ مكلف).',
            'تطبيق توصيل أكل جديد والناس بتغيّر أفكارها كل أسبوع: incremental.',
            'شركة عايزة نظام ERP: integration and configuration، لأن فيه منتجات جاهزة بتتظبط.'
        ] }
    ],
    questions: [
        { q: 'اذكر الأنشطة الأربعة الأساسية في أي عملية برمجية.', a: 'Specification (تحديد الوظايف والقيود)، design and implementation (الإنتاج)، validation (الاختبار والتأكد)، evolution (الصيانة والتطوير مع تغير الاحتياجات).' },
        { q: 'إيه أهم عيوب نموذج Waterfall؟', a: 'مش بيتعامل مع التغيير: الرجوع لمرحلة سابقة مكلف جدًا، والعميل بيشوف النظام في آخر المشروع، فلو المتطلبات كانت غلط الخسارة كبيرة.' },
        { q: 'اذكر ميزتين وعيبين للـ incremental development.', a: 'المزايا: تكلفة التغيير أقل، وتغذية راجعة من العميل بدري. العيوب: الإدارة والتخطيط أصعب، والهيكل العام ممكن يبقى غير واضح والتوثيق أقل.' },
        { q: 'إيه هو الـ integration and configuration؟', a: 'بناء النظام بإعادة استخدام مكونات أو أنظمة موجودة ودمجها وتظبيطها على احتياجات العميل، بدل البناء من الصفر. شائع في الأنظمة التجارية لأنه أسرع وأرخص.' },
        { q: 'إيه الفرق بين الـ process والـ process model؟', a: 'الـ process هو الأنشطة الفعلية اللي بتحصل في المشروع، والـ process model هو وصف مجرد (abstract) لتنظيمها وترتيبها.' }
    ],
    sources: 'المصادر: سلايدات SWE Lecture 2 (Chapter 2: Software Processes).',
    prev: 'se-l1',
    next: 'se-l3'
};

LESSONS['se-l3'] = {
    subject: 'se', chapter: 'lec3', chapterName: 'Lecture 3: Agile Methods',
    title: 'الدرس ٣: Agile و Scrum و XP',
    sub: 'SWE · Lecture 3',
    intro: 'الـ Agile هي رد فعل على ثقل الـ waterfall: تسليم سريع، تعاون مع العميل، واستجابة للتغيير بدل مقاومته.',
    blocks: [
        { t: 'key', x: 'الـ Agile بيفضّل: الأفراد والتواصل على الأدوات، البرنامج الشغال على التوثيق، التعاون مع العميل على التفاوض، والاستجابة للتغيير على اتباع خطة جامدة.' },
        { t: 'h', x: '١. مبادئ الـ Agile' },
        { t: 'ul', items: [
            'تسليم برمجيات شغالة بشكل متكرر (كل أسبوعين مثلًا) بدل تسليم واحد في الآخر.',
            'التعاون اليومي مع العميل.',
            'الفرق المنظمة اللي بتدير نفسها.',
            'البساطة: تقليل الشغل اللي مالوش لازمة.',
            'التغيير مقبول حتى في مراحل متأخرة.'
        ] },
        { t: 'h', x: '٢. Scrum' },
        { t: 'ul', items: [
            '**Sprints**: دورات تطوير قصيرة (٢-٤ أسابيع)، كل واحدة بتطلّع نسخة قابلة للاستخدام.',
            '**Product backlog**: كل المطلوب من المنتج، مرتب بالأولوية.',
            '**Sprint backlog**: المهام المختارة للـ sprint الحالي.',
            '**Scrum master**: بيشيل العوائق (impediments) وبيحافظ على العملية، مش مدير تقليدي.',
            '**Daily standup**: اجتماع قصير يومي: عملت إيه، هتعمل إيه، فيه إيه عوائق.',
            '**Sprint review و retrospective**: مراجعة اللي اتعمل وتحسين الطريقة.'
        ] },
        { t: 'h', x: '٣. Extreme Programming (XP)' },
        { t: 'ul', items: [
            '**Test-first development**: تكتب الاختبار قبل الكود.',
            '**Pair programming**: اتنين على نفس الجهاز، واحد بيكتب وواحد بيراجع.',
            '**Continuous integration**: دمج وتشغيل الاختبارات باستمرار.',
            '**Refactoring**: تحسين الكود من غير تغيير سلوكه.',
            '**Small releases** و **collective ownership** للكود.'
        ] },
        { t: 'note', tone: 'warn', title: 'مشاكل الـ Agile', x: 'مش مناسب لو المتطلبات معقدة ومحتاجة تحليل طويل، أو لو الفريق متوزع جغرافيًا، أو لو العميل مش متاح للتعاون اليومي. والتوثيق بيبقى أقل، وده مشكلة في العقود الرسمية.' }
    ],
    practical: [
        { t: 'h', x: 'اكتب backlog صغير' },
        { t: 'ol', items: [
            'اختار مشروع بسيط (تطبيق مهام).',
            'اكتب ٦ user stories بالشكل: "كـ مستخدم، عايز ... عشان ...".',
            'رتبهم بالأولوية، وحدد إيه اللي هيدخل أول sprint (٢ أسبوع).',
            'حدد معيار القبول لكل story (إزاي تعرف إنها خلصت).'
        ] }
    ],
    questions: [
        { q: 'اذكر أربع قيم من قيم الـ Agile.', a: 'الأفراد والتواصل أهم من الأدوات والعمليات، البرنامج الشغال أهم من التوثيق الشامل، التعاون مع العميل أهم من التفاوض على العقد، والاستجابة للتغيير أهم من اتباع خطة جامدة.' },
        { q: 'إيه هو الـ sprint في Scrum؟ وإيه مدته المعتادة؟', a: 'دورة تطوير قصيرة ثابتة المدة بين ٢ و٤ أسابيع، بيطلع منها نسخة قابلة للاستخدام، وفيها فريق بيكمل مجموعة مهام من الـ product backlog.' },
        { q: 'إيه الفرق بين product backlog و sprint backlog؟', a: 'الـ product backlog هو كل المطلوب في المنتج مرتب بالأولوية وبيتحدث باستمرار. الـ sprint backlog هو المهام المختارة للـ sprint الحالي بس.' },
        { q: 'إيه وظيفة الـ Scrum master؟', a: 'بيشيل العوائق اللي بتمنع الفريق، وبيحافظ على تطبيق العملية، وبيسهّل الاجتماعات. هو مش مدير بيوزع مهام بالمعنى التقليدي.' },
        { q: 'اذكر تلات ممارسات من XP.', a: 'Test-first development (اختبار قبل كود)، pair programming، continuous integration، refactoring، small releases، collective code ownership.' },
        { q: 'إمتى الـ Agile مش خيار كويس؟', a: 'لما المتطلبات معقدة ومحتاجة تحليل طويل قبل البناء، أو الفريق متوزع جغرافيًا، أو العميل مش متاح للتعاون المستمر، أو العقد بيطلب توثيق كامل ومتطلبات ثابتة.' }
    ],
    sources: 'المصادر: سلايدات SWE Lecture 3 (Agile Methods).',
    prev: 'se-l2',
    next: 'se-l4'
};

LESSONS['se-l4'] = {
    subject: 'se', chapter: 'lec4', chapterName: 'Lecture 4: Requirements',
    title: 'الدرس ٤: هندسة المتطلبات',
    sub: 'SWE · Lecture 4',
    intro: 'أغلب فشل المشاريع بيبدأ من المتطلبات. الدرس ده عن إزاي تجمعها وتكتبها بشكل صح، والفرق بين اللي العميل بيقوله واللي محتاجه فعلاً.',
    blocks: [
        { t: 'key', x: 'المتطلبات نوعين: functional (النظام يعمل إيه) و non-functional (يعمله بإيه مستوى: سرعة، أمان، اعتمادية). والـ requirements engineering هي العملية اللي بتطلعهم وتديرهم.' },
        { t: 'h', x: '١. خطوات هندسة المتطلبات' },
        { t: 'ol', items: [
            '**Elicitation**: جمع المتطلبات من العميل والمستخدمين والأنظمة الموجودة.',
            '**Specification**: كتابتها بشكل منظم ومفهوم.',
            '**Validation**: التأكد إنها فعلاً اللي العميل عايزه ومتسقة وكاملة.',
            '**Requirements management**: إدارة التغيير عليها مع الوقت.'
        ] },
        { t: 'h', x: '٢. Functional vs Non-functional' },
        { t: 'ul', items: [
            '**Functional**: خدمات النظام وتفاعله مع المدخلات. مثال: "النظام يسمح للطالب بتسجيل مادة".',
            '**Non-functional**: قيود على الخدمات: أداء، أمان، توفر، قابلية استخدام. مثال: "الاستجابة أقل من ٢ ثانية".',
            '**Domain requirements**: نابعة من مجال العمل نفسه وقوانينه.',
            'الـ non-functional أخطر: صعب قياسه، وبيأثر على المعمارية كلها.'
        ] },
        { t: 'h', x: '٣. مشاكل المتطلبات' },
        { t: 'ul', items: [
            '**Ambiguity**: جملة تفهمها حاجة والعميل يقصد حاجة تانية.',
            '**Incompleteness**: متطلبات ناقصة بتظهر بعدين.',
            '**Inconsistency**: متطلبين بيتناقضوا.',
            '**Creep**: متطلبات بتزيد باستمرار من غير ضبط.'
        ] },
        { t: 'h', x: '٤. الـ User requirements و System requirements' },
        { t: 'ul', items: [
            '**User requirements**: جمل بسيطة بلغة المستخدم، للعميل وللمديرين.',
            '**System requirements**: مستند مفصل بيوصف الوظايف بالتفصيل، للمطورين.',
            '**SRS (Software Requirements Specification)**: المستند الرسمي اللي بيجمعهم، ولازم يكون كامل ومتسق وقابل للاختبار.'
        ] }
    ],
    practical: [
        { t: 'h', x: 'حوّل متطلب غامض لمتطلب قابل للاختبار' },
        { t: 'ul', items: [
            'غامض: "النظام يكون سريع". → قابل للاختبار: "صفحة نتايج البحث تظهر في أقل من ٢ ثانية لـ ٩٥٪ من الطلبات".',
            'غامض: "النظام آمن". → قابل للاختبار: "كلمة السر ٨ حروف على الأقل، وبعد ٣ محاولات فاشلة الحساب يتقفل ١٥ دقيقة".',
            'غامض: "واجهة سهلة". → قابل للاختبار: "مستخدم جديد يكمل عملية الشراء في أقل من ٥ دقايق من غير مساعدة".'
        ] }
    ],
    questions: [
        { q: 'اذكر خطوات هندسة المتطلبات الأربعة.', a: 'Elicitation (جمع المتطلبات)، specification (كتابتها منظمة)، validation (التأكد من صحتها واكتمالها)، requirements management (إدارة التغييرات عليها).' },
        { q: 'إيه الفرق بين functional و non-functional requirements؟ وادّي مثال لكل واحد.', a: 'الـ functional بتوصف اللي النظام بيعمله: "النظام يبعت إيميل تأكيد بعد الطلب". الـ non-functional بتوصف القيود على الأداء: "الإيميل يتبعت في أقل من ٣٠ ثانية" أو الأمان أو الاعتمادية.' },
        { q: 'ليه المتطلبات الـ non-functional خطيرة؟', a: 'لأنها صعب قياسها وبتأثر على معمارية النظام كله. لو اتأخرت في اكتشافها، إصلاحها بيكلف أضعاف.' },
        { q: 'اذكر أربع مشاكل شائعة في المتطلبات.', a: 'الغموض (ambiguity)، النقص (incompleteness)، التناقض (inconsistency)، والزيادة المستمرة (requirements creep).' },
        { q: 'إيه الفرق بين user requirements و system requirements؟', a: 'الـ user requirements بلغة بسيطة للمستخدم والعميل، والـ system requirements مستند مفصل للمطورين بيوصف كل وظيفة بالتفصيل.' },
        { q: 'إزاي تحول متطلب غامض لمتطلب قابل للاختبار؟', a: 'تحط رقم ومعيار: مين المستخدم، إيه العملية، إيه الوقت المتوقع، وإيه نسبة النجاح. مثال: "البحث يرجّع نتايج في أقل من ٢ ثانية لـ ٩٥٪ من الطلبات".' }
    ],
    sources: 'المصادر: سلايدات SWE Lecture 4 (Requirements Engineering).',
    prev: 'se-l3',
    next: 'se-l5'
};

LESSONS['se-l5'] = {
    subject: 'se', chapter: 'lec5', chapterName: 'Lecture 5: System Modelling P1',
    title: 'الدرس ٥: System Modelling - Use Case و Activity',
    sub: 'SWE · Lecture 5',
    intro: 'النماذج هي طريقة نتكلم بيها عن التصميم قبل ما نكتب كود. أول نموذجين: الـ use case (مين بيعمل إيه) والـ activity (الخطوات بترتيب إيه).',
    blocks: [
        { t: 'key', x: 'الـ use case بيوصف التفاعل بين النظام والـ actors، والـ activity diagram بيوصف تدفق الخطوات والقرارات. الاتنين UML.' },
        { t: 'h', x: '١. ليه بنعمل models' },
        { t: 'p', x: 'النموذج بيخلي الفريق والعميل يتفقوا على الفهم قبل التنفيذ، وبيقلل التكلفة لأن تصحيح نموذج أرخص بكتير من تصحيح كود. النماذج بتتبني بمنظورات مختلفة: خارجي (context و use case) وسلوكي (activity و sequence و state) وتركيبي (class).' },
        { t: 'h', x: '٢. الـ Use Case Diagram' },
        { t: 'ul', items: [
            '**Actor**: مستخدم أو نظام تاني بيتفاعل مع النظام (بترسم راجل بسيط).',
            '**Use case**: وظيفة بيقدمها النظام (بترسم شكل بيضاوي).',
            '**Association**: خط بين الـ actor والـ use case.',
            '**Include**: use case بتستخدم use case تانية إجباري (زي "تسجيل الدخول").',
            '**Extend**: use case اختيارية بتتفرع (زي "طباعة الفاتورة").'
        ] },
        { t: 'p', x: 'مثال نظام مكتبة: Actors = طالب، أمين مكتبة. Use cases = استعارة كتاب، إرجاع كتاب، بحث في الكتالوج، تجديد استعارة.' },
        { t: 'h', x: '٣. الـ Activity Diagram' },
        { t: 'ul', items: [
            '**Start node**: دايرة سودة، و**end node**: دايرة جواها دايرة.',
            '**Activity**: مستطيل بحواف مدورة = خطوة.',
            '**Decision node**: معين، منه فروع بشروط.',
            '**Fork و Join**: خط تقيل بيقسّم لمسارات متوازية ويرجع يجمعهم.',
            '**Swimlanes**: أعمدة بتقسّم المسؤوليات بين الأدوار.'
        ] },
        { t: 'note', tone: 'info', title: 'الفرق بسرعة', x: 'الـ use case بيجاوب "مين بيعمل إيه مع النظام"، والـ activity بيجاوب "الخطوات بتحصل بإيه ترتيب، وفين القرارات". الـ use case مش بيوضح التدفق، والـ activity مش بيوضح مين المستخدم.' }
    ],
    practical: [
        { t: 'h', x: 'ارسم بنفسك (على ورق أو draw.io)' },
        { t: 'ol', items: [
            'نظام حجز ميعاد في عيادة: حدد الـ actors (مريض، سكرتيرة، النظام المحاسبي).',
            'اكتب ٤ use cases على الأقل، وحدد مين فيهم include للتسجيل.',
            'ارسم activity diagram لعملية "حجز ميعاد": المريض يختار تخصص، يشوف المتاح، يختار وقت، لو مش مسجل يعمل حساب، يتأكد الحجز، النظام يبعت رسالة.',
            'حط swimlane للمريض وswimlane للنظام.'
        ] }
    ],
    questions: [
        { q: 'إيه فايدة إننا نعمل models قبل الكود؟', a: 'بتخلي الفريق والعميل يتفقوا على الفهم، وبتكشف المشاكل بدري لأن تعديل نموذج أرخص بكتير من تعديل كود، وبتوثق التصميم.' },
        { q: 'إيه مكونات الـ use case diagram الأساسية؟', a: 'Actors (المستخدمين أو الأنظمة التانية)، use cases (الوظايف)، associations (خطوط بينهم)، وعلاقات include و extend بين الـ use cases.' },
        { q: 'إيه الفرق بين include و extend؟', a: 'الـ include معناه إن الـ use case الأساسية بتستخدم تانية إجباريًا (زي تسجيل الدخول قبل أي عملية). الـ extend معناه سلوك اختياري بيحصل في حالة معينة بس.' },
        { q: 'اذكر عناصر الـ activity diagram.', a: 'Start و end nodes، activities (خطوات)، decision nodes (قرارات بفروع)، fork و join للمسارات المتوازية، وswimlanes لتوزيع المسؤوليات.' },
        { q: 'إمتى تستخدم use case وإمتى activity؟', a: 'Use case لما تحدد مين بيستخدم النظام وإيه الوظايف المتاحة له. Activity لما توضح تدفق خطوات عملية معينة والقرارات فيها.' }
    ],
    sources: 'المصادر: سلايدات SWE Lecture 5 (System Modelling P1).',
    prev: 'se-l4',
    next: 'se-l6'
};

LESSONS['se-l6'] = {
    subject: 'se', chapter: 'lec6', chapterName: 'Lecture 6: System Modelling P2',
    title: 'الدرس ٦: Class Diagrams',
    sub: 'SWE · Lecture 6',
    intro: 'الـ class diagram هو النموذج التركيبي: بيوصف الكلاسات وعلاقاتها، وهو أساس أي تصميم كائني التوجه.',
    blocks: [
        { t: 'key', x: 'الكلاس مستطيل بثلاث خانات: الاسم، الخصائص (attributes)، العمليات (methods). والعلاقات بين الكلاسات هي اللي بتفرق التصميم الجيد من الوحش.' },
        { t: 'h', x: '١. الكلاس والعلاقات' },
        { t: 'ul', items: [
            '**Association**: خط بين كلاسين معناه علاقة بينهم، وممكن تحط عليه multiplicity: 1، 0..1، *، 1..*.',
            '**Generalization (inheritance)**: سهم بمثلث فاضي من الأب للابن (زي Animal ← Dog).',
            '**Aggregation**: معين فاضي، علاقة "جزء من" لكن الجزء ممكن يعيش لوحده.',
            '**Composition**: معين مليان، الجزء بيموت بموت الكل (زي Order و OrderItem).',
            '**Dependency**: سهم متقطع، كلاس بيستخدم كلاس تاني مؤقتًا.'
        ] },
        { t: 'h', x: '٢. مثال' },
        { t: 'code', x: 'Student\n- id: int\n- name: String\n+ register(course: Course): boolean\n\nCourse\n- code: String\n- title: String\n\nالعلاقة: Student * --- * Course  (many-to-many)\nيعني الطالب بيسجل في كذا مادة والمادة فيها كذا طالب.' },
        { t: 'note', tone: 'info', title: 'multipliity اللي بتتسأل', x: '1 لـ 1، و 1 لـ * (one-to-many)، و * لـ * (many-to-many). الـ many-to-many غالبًا بيتحول في التصميم لجدول/كلاس في النص.' }
    ],
    practical: [
        { t: 'h', x: 'ارسم class diagram لنظام مكتبة' },
        { t: 'ol', items: [
            'الكلاسات: Book، Member، Loan، Librarian.',
            'العلاقات: Member 1 — * Loan، Book 1 — * Loan، Librarian 1 — * Loan.',
            'الـ Loan فيها: loanDate و dueDate و isOverdue().',
            'حدد إيه composition وإيه aggregation: Library * — * Book (aggregation لو الكتب بتفضل بعد المكتبة).'
        ] }
    ],
    questions: [
        { q: 'اذكر خانات الكلاس التلاتة في الـ class diagram.', a: 'اسم الكلاس، الخصائص (attributes) بأنواعها، والعمليات (methods) بباراميتراتها ونوع الإرجاع.' },
        { q: 'إيه الفرق بين aggregation و composition؟', a: 'الاتنين "جزء من"، لكن في الـ composition الجزء بيموت بموت الكل (زي OrderItem مع Order)، وفي الـ aggregation الجزء ممكن يعيش لوحده (زي Employee في Department).' },
        { q: 'يعني إيه multiplicity 1..*؟', a: 'يعني على الأقل واحد وممكن يكون أكتر، زي الطالب لازم يسجل في مادة واحدة على الأقل وممكن كذا.' },
        { q: 'إمتى تستخدم generalization؟', a: 'لما تلاقي كلاسين فيهم خصائص وعمليات مشتركة، فتعمل كلاس أب فيه المشترك وبتورّث منه. زي Animal و Dog و Cat.' },
        { q: 'ليه class diagram مهم في التصميم؟', a: 'لأنه بيثبت هيكل النظام وعلاقات الكلاسات قبل الكود، فبيكشف مشاكل زي تكرار الكلاسات أو علاقات غلط بدري.' }
    ],
    sources: 'المصادر: سلايدات SWE Lecture 6 (System Modelling P2).',
    prev: 'se-l5',
    next: 'se-l7'
};

LESSONS['se-l7'] = {
    subject: 'se', chapter: 'lec7', chapterName: 'Lecture 7: System Modelling P3',
    title: 'الدرس ٧: Sequence و State Diagrams',
    sub: 'SWE · Lecture 7',
    intro: 'الـ sequence بيوضح الرسائل بترتيب زمني بين الكائنات، والـ state بيوضح حالة الكائن وإزاي بتتغير.',
    blocks: [
        { t: 'key', x: 'Sequence = ترتيب الرسائل مع الوقت. State = حالات كائن واحد والانتقالات بينها بسبب أحداث.' },
        { t: 'h', x: '١. Sequence Diagram' },
        { t: 'ul', items: [
            '**Lifelines**: خطوط رأسية لكل actor أو object.',
            '**Messages**: أسهم أفقية من المرسل للمستقبل، بترتيب من فوق لتحت.',
            '**Activation bars**: مستطيلات على الـ lifeline بتوضح فترة التنفيذ.',
            '**Alt / loop fragments**: إطارات بتوضح الشروط والتكرار.',
            '**مثال**: المستخدم يبعت login → النظام يدور على المستخدم في الداتابيز → يرجّع success أو error.'
        ] },
        { t: 'h', x: '٢. State Machine Diagram' },
        { t: 'ul', items: [
            '**State**: مستطيل بحواف مدورة، زي "Pending" أو "Shipped".',
            '**Initial state**: دايرة سودة، و**final state**: دايرة جواها دايرة.',
            '**Transition**: سهم من حالة لحالة، وعليه **event** و **guard** و **action**.',
            '**مثال الطلب**: New → (paid) Paid → (shipped) Shipped → (delivered) Delivered. ومن Paid لو (cancelled) → Cancelled.'
        ] },
        { t: 'note', tone: 'info', title: 'الفرق السريع', x: 'الـ sequence بيركز على التعاون بين أكتر من كائن مع الوقت. الـ state بيركز على كائن واحد وحالاته. لو السؤال عن "الرسائل والترتيب" ⇒ sequence، ولو عن "الحالات والانتقالات" ⇒ state.' }
    ],
    practical: [
        { t: 'h', x: 'ارسم الاتنين لطلب أونلاين' },
        { t: 'ol', items: [
            'Sequence: Customer → Cart → PaymentService → OrderService → EmailService، مع alt fragment لو الدفع فشل.',
            'State: Draft → Placed → Paid → Shipped → Delivered، ومسار إلغاء من Placed و Paid.',
            'حدد الـ guard على كل سهم: مثلًا paid = الدفع نجح.'
        ] }
    ],
    questions: [
        { q: 'اذكر عناصر الـ sequence diagram.', a: 'Lifelines (الكائنات والمستخدمين)، messages (الرسائل بترتيب زمني)، activation bars (فترات التنفيذ)، وfragments زي alt و loop للشروط والتكرار.' },
        { q: 'اذكر عناصر الـ state diagram.', a: 'States، initial و final states، transitions بينها، وكل transition ممكن يكون عليه event و guard و action.' },
        { q: 'إمتى تستخدم sequence وإمتى state؟', a: 'Sequence لما توضح التعاون والرسائل بين كذا كائن بترتيب زمني. State لما توضح دورة حياة كائن واحد والحالات اللي بيمر بيها.' },
        { q: 'إيه معنى guard في الـ state diagram؟', a: 'شرط لازم يتحقق عشان الانتقال يحصل، زي الانتقال من Paid لـ Shipped بشرط إن المخزون متاح.' },
        { q: 'ليه بنرسم sequence diagrams؟', a: 'لأنها بتكشف ترتيب الرسائل والاعتماديات بين المكونات، وبتوريك لو فيه رسايل زيادة أو مسار مش واضح قبل التنفيذ.' }
    ],
    sources: 'المصادر: سلايدات SWE Lecture 7 (System Modelling P3).',
    prev: 'se-l6',
    next: 'se-l8'
};

LESSONS['se-l8'] = {
    subject: 'se', chapter: 'lec8', chapterName: 'Lecture 8: Software Testing P1',
    title: 'الدرس ٨: استراتيجيات الاختبار',
    sub: 'SWE · Lecture 8',
    intro: 'الاختبار مش خطوة واحدة في الآخر، هو مستويات. الدرس ده عن المستويات دي، والفرق بين "بنختبر صح" و"بنختبر الحاجة الصح".',
    blocks: [
        { t: 'key', x: 'بنختبر على مستويات: unit ثم integration ثم system ثم acceptance. وكل مستوى بيكشف نوع مختلف من الأخطاء.' },
        { t: 'h', x: '١. أهداف الاختبار' },
        { t: 'p', x: 'الاختبار بيوضح وجود الأخطاء، **مش بيثبت غيابها**. حتى الاختبار الشامل مش ضمان إن البرنامج خالي من العيوب. الاختبار الجيد بيكشف أخطاء، والاختبار الناجح هو اللي بيكشف خطأ.' },
        { t: 'h', x: '٢. المستويات' },
        { t: 'ol', items: [
            '**Unit testing**: اختبار مكون أو دالة لوحدها، بيعمله المطور نفسه.',
            '**Integration testing**: اختبار المكونات مع بعض، وهنا بتظهر مشاكل الواجهات والبيانات المشتركة.',
            '**System testing**: اختبار النظام كله كوحدة واحدة مع البيئة الحقيقية.',
            '**Acceptance testing**: العميل بيتأكد إن النظام بيحقق احتياجاته (alpha و beta).'
        ] },
        { t: 'h', x: '٣. V-Model' },
        { t: 'p', x: 'كل مرحلة في التطوير ليها مرحلة اختبار مقابلة: المتطلبات ↔ acceptance testing، التصميم ↔ system testing، التصميم التفصيلي ↔ integration testing، الكود ↔ unit testing. الفكرة إنك تجهّز الاختبارات بدري مع كل مرحلة.' },
        { t: 'h', x: '٤. Regression Testing' },
        { t: 'p', x: 'لما تعدّل حاجة، بتشغّل كل الاختبارات القديمة تاني عشان تتأكد إنك مكسرتش حاجة كانت شغالة. ده اللي بيخلي الاختبار الآلي (automated) مهم جدًا.' },
        { t: 'note', tone: 'warn', title: 'debugging مش testing', x: 'الـ testing بيكشف الخطأ، والـ debugging بيحدد مكانه ويصلحه. الاتنين مراحل مختلفة.' }
    ],
    practical: [
        { t: 'h', x: 'اكتب اختبارات unit حقيقية' },
        { t: 'code', x: "# calculator.py\ndef add(a, b):\n    return a + b\n\n# test_calculator.py\nimport unittest\nfrom calculator import add\n\nclass TestCalc(unittest.TestCase):\n    def test_add_positive(self):\n        self.assertEqual(add(2, 3), 5)\n    def test_add_negative(self):\n        self.assertEqual(add(-1, -2), -3)\n    def test_add_zero(self):\n        self.assertEqual(add(0, 0), 0)\n\nif __name__ == '__main__':\n    unittest.main()" },
        { t: 'ul', items: [
            'شغّل الاختبار بـ `python3 -m unittest test_calculator.py`.',
            'كل test بيفحص حالة واحدة واضحة، وده معنى unit test.',
            'جرّب تغيّر add لـ a - b وشوف الاختبارات بتحمر، ده اللي بيكشف الـ regression.'
        ] }
    ],
    questions: [
        { q: 'هل الاختبار بيثبت إن البرنامج خالي من الأخطاء؟', a: 'لأ. الاختبار بيوضح وجود الأخطاء لكن مش بيثبت غيابها. الاختبار الناجح هو اللي بيكشف خطأ.' },
        { q: 'اذكر مستويات الاختبار الأربعة بالترتيب.', a: 'Unit ثم integration ثم system ثم acceptance testing.' },
        { q: 'إيه الفرق بين integration و system testing؟', a: 'الـ integration بيختبر تجميع المكونات مع بعض ويكشف مشاكل الواجهات، والـ system بيختبر النظام كله كوحدة واحدة في بيئة قريبة من الحقيقية.' },
        { q: 'اشرح الـ V-model.', a: 'كل مرحلة تطوير ليها مرحلة اختبار مقابلة: المتطلبات مع acceptance، التصميم مع system، التصميم التفصيلي مع integration، الكود مع unit. وبتجهّز الاختبارات بالتوازي مع التطوير.' },
        { q: 'إيه هو الـ regression testing؟', a: 'إعادة تشغيل الاختبارات القديمة بعد أي تعديل، عشان تتأكد إن التعديل مكسرش حاجة كانت شغالة.' },
        { q: 'إيه الفرق بين testing و debugging؟', a: 'الـ testing بيكشف وجود خطأ، والـ debugging بيحدد سببه ويصلحه ويتأكد إنه اتحل.' }
    ],
    sources: 'المصادر: سلايدات SWE Lecture 8 (Software Testing P1).',
    prev: 'se-l7',
    next: 'se-l9'
};

LESSONS['se-l9'] = {
    subject: 'se', chapter: 'lec9', chapterName: 'Lecture 9: Software Testing P2',
    title: 'الدرس ٩: تقنيات الاختبار',
    sub: 'SWE · Lecture 9',
    intro: 'إزاي تختار الحالات اللي تختبرها؟ مستحيل تختبر كل الاحتمالات، فبتختار بذكاء: black box أو white box.',
    blocks: [
        { t: 'key', x: 'Black box بتختبر من غير ما تشوف الكود (بالـ inputs والـ outputs). White box بتختبر بالكود والمسارات. والاتنين بيتكملوا.' },
        { t: 'h', x: '١. Black-box Testing' },
        { t: 'ul', items: [
            '**Equivalence partitioning**: تقسّم المدخلات لمجموعات متكافئة وتختبر واحد من كل مجموعة.',
            '**Boundary value analysis**: تختبر الحدود، لأن الأخطاء بتتكدس عندها (زي 0 و 1 و الحد الأقصى).',
            '**Decision table testing**: بتختبر كل توليفة من الشروط.',
            '**State transition testing**: بتختبر الانتقالات بين الحالات.'
        ] },
        { t: 'h', x: '٢. White-box Testing' },
        { t: 'ul', items: [
            '**Statement coverage**: كل سطر كود اتنفذ.',
            '**Branch coverage**: كل فرع (if/else) اتنفذ.',
            '**Path coverage**: كل مسار ممكن.',
            'المشكلة إن المسارات بتنمو أسّي، فمستحيل تغطيهم كلهم.'
        ] },
        { t: 'h', x: '٣. Test-Driven Development' },
        { t: 'p', x: 'دورة TDD: ١) اكتب اختبار بيفشل. ٢) اكتب أقل كود يخلي الاختبار ينجح. ٣) حسّن الكود (refactor) وانت مطمن إن الاختبارات شغالة. الفايدة: تغطية عالية، وكود أبسط، وثقة في التعديل.' },
        { t: 'h', x: '٤. مثال على boundary value' },
        { t: 'p', x: 'لو حقل بيقبل عمر من 18 لـ 60: الحالات اللي تختبرها هي 17 (تحت الحد)، 18 (الحد)، 59 (جوّه)، 60 (الحد)، 61 (فوق الحد). مش 30 بس.' }
    ],
    practical: [
        { t: 'h', x: 'طبّق boundary و branch على دالة' },
        { t: 'code', x: "def grade(score):\n    if score >= 90: return 'A'\n    if score >= 75: return 'B'\n    if score >= 60: return 'C'\n    return 'F'\n\n# black box: boundary values\n# 89, 90, 74, 75, 59, 60, 0, 100\n# white box: كل فرع لازم يشتغل مرة\nimport unittest\nclass T(unittest.TestCase):\n    def test_bounds(self):\n        self.assertEqual(grade(90), 'A')\n        self.assertEqual(grade(89), 'B')\n        self.assertEqual(grade(75), 'B')\n        self.assertEqual(grade(74), 'C')\n        self.assertEqual(grade(60), 'C')\n        self.assertEqual(grade(59), 'F')\nunittest.main()" },
        { t: 'ul', items: [
            'كل رقم من دول بيمثل حد أو فرع مختلف، فبتغطي الـ branches كلها بـ ٦ اختبارات بس.',
            'لو اختبرت 50 و 95 بس، هتكون غطيت فرعين ونسيت اتنين.'
        ] }
    ],
    questions: [
        { q: 'إيه الفرق بين black-box و white-box testing؟', a: 'Black-box بيختبر من غير النظر للكود، بالمدخلات والمخرجات والمواصفات. White-box بيختبر بالكود نفسه وبيمشي على المسارات والفروع.' },
        { q: 'إيه هو الـ equivalence partitioning؟', a: 'تقسيم المدخلات لمجموعات بتحقق نفس السلوك، وتختبر حالة واحدة ممثلة من كل مجموعة بدل ما تختبر كل القيم.' },
        { q: 'ليه بنختبر قيم الحدود؟', a: 'لأن الأخطاء بتتكدس عند الحدود: أقل قيمة، أعلى قيمة، وقيمة قبلها وبعدها. الحالات اللي في النص غالبًا سليمة.' },
        { q: 'اذكر أنواع التغطية في white-box testing.', a: 'Statement coverage (كل سطر)، branch coverage (كل فرع)، path coverage (كل مسار).' },
        { q: 'اشرح دورة TDD.', a: 'اكتب اختبار بيفشل، اكتب أقل كود يخليه ينجح، وبعدين refactor مع الحفاظ على نجاح الاختبارات.' },
        { q: 'لو حقل بيقبل من 18 لـ 60، اذكر الحالات اللي هتختبرها.', a: '17 و 18 و 59 و 60 و 61 على الأقل، لأن دي الحدود والقيم اللي حواليها.' }
    ],
    sources: 'المصادر: سلايدات SWE Lecture 9 (Software Testing P2).',
    prev: 'se-l8'
};

LESSONS['ai-l1'] = {
    subject: 'ai', chapter: 'ch1', chapterName: 'Lecture 1: Introduction and Intelligent Agent',
    title: 'الدرس ١: الـ Intelligent Agents',
    sub: 'AI · Lecture 1',
    intro: 'الـ AI مش "برنامج ذكي"، هو agent بيستقبل إدراك من البيئة ويرد بفعل. الدرس ده بيحدد المصطلحات اللي كل المادة مبنية عليها.',
    blocks: [
        { t: 'key', x: 'الـ agent أي حاجة بتدرك بيئتها عن طريق sensors وبتأثر فيها عن طريق actuators. والـ rational agent هو اللي بيختار الفعل اللي بيحقق أفضل نتيجة متوقعة بمعرفته.' },
        { t: 'h', x: '١. Agent و Environment' },
        { t: 'ul', items: [
            '**Percept**: الإدراك اللي الـ agent بيحسه في لحظة.',
            '**Percept sequence**: كل الإدراكات اللي حسّها من الأول.',
            '**Agent function**: بتربط كل percept sequence بفعل. وبتتنفذ عن طريق **agent program**.',
            '**Performance measure**: المعيار اللي بنقيس بيه نجاح الـ agent.',
            '**Rational agent**: بيختار الفعل اللي بي maximaze الـ expected performance، بناءً على percept sequence ومعرفته.'
        ] },
        { t: 'h', x: '٢. أنواع البيئات' },
        { t: 'ul', items: [
            '**Fully observable** مقابل **partially observable**: هل الـ agent شايف كل حاجة في كل لحظة؟',
            '**Deterministic** مقابل **stochastic**: هل نتيجة الفعل مضمونة؟',
            '**Episodic** مقابل **sequential**: هل كل قرار مستقل ولا بيأثر على اللي بعده؟',
            '**Static** مقابل **dynamic**: هل البيئة بتتغير وانت بتفكر؟',
            '**Discrete** مقابل **continuous**، و**single-agent** مقابل **multi-agent**.',
            'أصعب بيئة: partially observable + stochastic + sequential + dynamic + continuous + multi-agent (زي قيادة عربية).'
        ] },
        { t: 'h', x: '٣. أنواع الـ Agents' },
        { t: 'ol', items: [
            '**Simple reflex**: بيعتمد على قاعدة شرط-فعل مباشرة، وبيفشل في البيئات الجزئية.',
            '**Model-based reflex**: بيحتفظ بموديل داخلي للعالم.',
            '**Goal-based**: بيفكر في المستقبل عشان يوصل لهدف.',
            '**Utility-based**: بيقيس "قد إيه الحل كويس" مش بس إنه يوصل.',
            '**Learning agent**: بيتعلم ويحسّن أداءه مع الوقت.'
        ] }
    ],
    practical: [
        { t: 'h', x: 'اكتب simple reflex agent بسيط' },
        { t: 'code', x: "# agent بيكنس: لو مكان فيه تراب ينضف، ولو نضيف يتحرك\nimport random\n\ndef reflex_agent(location, status):\n    if status == 'Dirty':\n        return 'Suck'\n    return 'Right' if location == 'A' else 'Left'\n\nfor step in range(5):\n    loc = random.choice(['A','B'])\n    st = random.choice(['Dirty','Clean'])\n    print(f'step {step}: at {loc}, {st} -> action {reflex_agent(loc, st)}')" },
        { t: 'ul', items: [
            'الـ agent ده simple reflex: قاعدة واحدة لكل حالة، ومن غير ذاكرة.',
            'لو البيئة جزئية (مش شايف التراب في الأوضة التانية)، هيحتاج model-based agent عشان يتذكر.',
            'جرّب تشيل قاعدة الـ Dirty وتشوف الأداء بيسوء إزاي.'
        ] }
    ],
    questions: [
        { q: 'عرّف الـ agent والـ rational agent.', a: 'الـ agent أي حاجة بتدرك البيئة بـ sensors وبتأثر فيها بـ actuators. الـ rational agent بيختار الفعل اللي بيحقق أفضل نتيجة متوقعة بناءً على الـ percept sequence ومعرفته.' },
        { q: 'إيه الفرق بين agent function و agent program؟', a: 'الـ agent function هي التعيين المجرد من percept sequence لفعل، والـ agent program هو التنفيذ الفعلي اللي بيحقق التعيين ده.' },
        { q: 'اذكر أربع خصائص للبيئات مع الشرح.', a: 'Fully/partially observable (هل كل البيئة مرئية)، deterministic/stochastic (هل النتيجة مضمونة)، episodic/sequential (هل القرارات مستقلة)، static/dynamic (هل البيئة بتتغير أثناء التفكير).' },
        { q: 'إيه الفرق بين goal-based و utility-based agent؟', a: 'الـ goal-based بيهمه يوصل للهدف بس (نجحت/فشلت)، والـ utility-based بيقيس درجة جودة الحل وبيختار الأعلى utility، وده أدق لما فيه أكتر من حل صح.' },
        { q: 'ليه simple reflex agent بيفشل في بيئة partially observable؟', a: 'لأنه بيقرر من الإدراك الحالي بس، ومن غير ذاكرة أو موديل للعالم، فمش عارف حاجات حصلت قبل كده أو خارج نطاق إدراكه.' }
    ],
    sources: 'المصادر: سلايدات AI Lecture 1 (Introduction and Intelligent Agent).',
    next: 'ai-l2'
};

LESSONS['ai-l2'] = {
    subject: 'ai', chapter: 'ch2', chapterName: 'Lecture 2: Problem Solving',
    title: 'الدرس ٢: صياغة المسألة',
    sub: 'AI · Lecture 2',
    intro: 'عشان تحل مسألة بالبحث، لازم تحولها لصيغة رسمية: حالات، أفعال، وحالة هدف. الدرس ده هو الأساس لكل خوارزميات البحث اللي جاية.',
    blocks: [
        { t: 'key', x: 'المسألة بتتعرف بخمسة: الحالة الابتدائية، الأفعال، модель الانتقال، اختبار الهدف، وتكلفة المسار.' },
        { t: 'h', x: '١. مكونات المسألة' },
        { t: 'ol', items: [
            '**Initial state**: من فين بنبدأ.',
            '**Actions**: الأفعال المتاحة في كل حالة.',
            '**Transition model**: نتيجة كل فعل (بترجّع حالة جديدة).',
            '**Goal test**: هل إحنا وصلنا للهدف؟',
            '**Path cost**: تكلفة كل خطوة، ومجموعها تكلفة الحل.'
        ] },
        { t: 'h', x: '٢. مثال: مسألة الرومانيا' },
        { t: 'p', x: 'خريطة مدن: الحالة = المدينة اللي إنت فيها. الأفعال = الطرق المتاحة. الـ goal = مدينة معينة. الـ cost = المسافة بالكيلومتر. الحل = مسار من البداية للهدف.' },
        { t: 'h', x: '٣. الـ State Space و شجرة البحث' },
        { t: 'ul', items: [
            '**State space**: كل الحالات الممكنة وانتقالاتها، وده رسم بياني.',
            '**Search tree**: شجرة بتتبني من الحالة الابتدائية، والعُقد فيها مسارات مش حالات بس.',
            '**Frontier (open list)**: العُقد اللي اتولدت ولسه ما اتوسعتش.',
            '**Explored (closed list)**: العُقد اللي اتوسعت خلاص.',
            '**تكرار الحالات**: لازم تتجنبه، وإلا البحث ممكن يلف في دايرة للأبد.'
        ] },
        { t: 'note', tone: 'warn', title: 'فرق مهم', x: 'الـ state space هو العالم كله، والـ search tree هو اللي البحث بيبنيه فعلاً. نفس الحالة ممكن تظهر في أكتر من عقدة في الشجرة، وده اللي بيخلي الـ explored set ضروري.' }
    ],
    practical: [
        { t: 'h', x: 'صياغة مسألة بالكود' },
        { t: 'code', x: "# مسألة: من A لـ D في جراف\n graph = {\n  'A': {'B': 1, 'C': 4},\n  'B': {'C': 1, 'D': 5},\n  'C': {'D': 1},\n  'D': {}\n}\n\ndef neighbors(state):\n    return graph[state]\n\ndef goal_test(state):\n    return state == 'D'\n\nprint('actions from A:', list(neighbors('A').keys()))\nprint('is D goal?', goal_test('D'))" },
        { t: 'ul', items: [
            'الحالة = اسم المدينة، الأفعال = المفاتيح في الجراف، والـ cost = القيمة.',
            'أي خوارزمية بحث هتحتاج تلات دوال: neighbors، goal_test، وcost.',
            'الجراف ده هو الـ state space، والبحث هيبني منه شجرة.'
        ] }
    ],
    questions: [
        { q: 'اذكر مكونات المسألة الخمسة.', a: 'الحالة الابتدائية، الأفعال المتاحة، نموذج الانتقال، اختبار الهدف، وتكلفة المسار.' },
        { q: 'إيه الفرق بين state space و search tree؟', a: 'الـ state space هو كل الحالات الممكنة وانتقالاتها (رسم بياني). الـ search tree هو الشجرة اللي البحث بيبنيها من البداية، وفيها مسارات ونفس الحالة ممكن تتكرر فيها.' },
        { q: 'ليه بنستخدم explored set؟', a: 'عشان نتجنب إعادة توسيع الحالات اللي اتوسعت خلاص، فنمنع الدوران اللانهائي في المسائل اللي فيها دورات، وبنوفر وقت وذاكرة.' },
        { q: 'إيه هو الـ frontier؟', a: 'مجموعة العُقد اللي اتولدت ولسه ما اتوسعتش، وهي اللي الخوارزمية بتختار منها العقدة اللي هتوسعها بعد كده.' },
        { q: 'إزاي تحسب تكلفة الحل؟', a: 'بجمع تكلفة كل خطوة على المسار من البداية للهدف، باستخدام دالة التكلفة المعرفة للمسألة.' }
    ],
    sources: 'المصادر: سلايدات AI Lecture 2 (Problem Solving).',
    prev: 'ai-l1',
    next: 'ai-l3'
};

LESSONS['ai-l3'] = {
    subject: 'ai', chapter: 'ch3', chapterName: 'Lecture 3: Uninformed Search',
    title: 'الدرس ٣: البحث الأعمى (BFS و DFS و UCS)',
    sub: 'AI · Lecture 3',
    intro: 'البحث الأعمى معندوش أي معلومة عن اتجاه الهدف، بيدور بترتيب معين. الفرق بين الخوارزميات هو ترتيب التوسيع، وده اللي بيحدد الذاكرة والوقت.',
    blocks: [
        { t: 'key', x: 'BFS بيستخدم queue (FIFO) فبيلاقي أقصر حل بعدد الخطوات. DFS بيستخدم stack (LIFO) فبيوفر ذاكرة بس ممكن يضيع. UCS بيوسّع الأرخص تكلفة، فبيلاقي أرخص حل.' },
        { t: 'h', x: '١. BFS (Breadth-First Search)' },
        { t: 'ul', items: [
            'بيوسّع كل مستوى قبل ما ينزل للمستوى اللي بعده.',
            '**Complete**: أيوه (لو فيه حل وهناك branching محدود).',
            '**Optimal**: أيوه لو كل الخطوات بنفس التكلفة.',
            '**الذاكرة**: المشكلة الكبيرة، لأن بيحتفظ بكل المستوى في الذاكرة (أسّي).'
        ] },
        { t: 'h', x: '٢. DFS (Depth-First Search)' },
        { t: 'ul', items: [
            'بينزل لأعمق مسار قبل ما يرجع (backtracking).',
            '**Complete**: لأ في مساحات لانهائية أو اللي فيها دورات من غير explored set.',
            '**Optimal**: لأ، لأن أول حل بيوصل له مش بالضرورة الأفضل.',
            '**الذاكرة**: خطية، فبيوفر كتير، وده أكبر ميزة فيه.'
        ] },
        { t: 'h', x: '٣. Uniform Cost Search (UCS)' },
        { t: 'ul', items: [
            'بيوسّع العقدة اللي تكلفتها أقل (priority queue على g(n)).',
            '**Optimal**: أيوه دايمًا، وده أهم فرق عن BFS.',
            'زي BFS بس بيفكر في التكلفة مش في عدد الخطوات.',
            'على جراف فيه تكاليف مختلفة، UCS هو اللي بيجيب أرخص مسار.'
        ] },
        { t: 'h', x: '٤. مقارنة سريعة' },
        { t: 'table', head: ['الخوارزمية', 'البنية', 'Complete', 'Optimal', 'الذاكرة'], rows: [
            ['BFS', 'Queue (FIFO)', 'أيوه', 'أيوه (تكلفة متساوية)', 'كبيرة'],
            ['DFS', 'Stack (LIFO)', 'لأ', 'لأ', 'صغيرة'],
            ['UCS', 'Priority queue على g', 'أيوه', 'أيوه', 'كبيرة']
        ] }
    ],
    practical: [
        { t: 'h', x: 'نفّذ BFS و DFS و UCS' },
        { t: 'code', x: "from collections import deque\nimport heapq\n\ngraph = {'A':{'B':1,'C':4},'B':{'C':1,'D':5},'C':{'D':1},'D':{}}\n\ndef bfs(start, goal):\n    q = deque([[start]])\n    seen = {start}\n    while q:\n        path = q.popleft()\n        if path[-1] == goal: return path\n        for n in graph[path[-1]]:\n            if n not in seen:\n                seen.add(n); q.append(path+[n])\n\ndef dfs(start, goal):\n    stack = [[start]]\n    while stack:\n        path = stack.pop()\n        if path[-1] == goal: return path\n        for n in graph[path[-1]]:\n            stack.append(path+[n])\n\ndef ucs(start, goal):\n    pq = [(0, [start])]\n    while pq:\n        cost, path = heapq.heappop(pq)\n        if path[-1] == goal: return cost, path\n        for n, c in graph[path[-1]].items():\n            heapq.heappush(pq, (cost+c, path+[n]))\n\nprint('BFS', bfs('A','D'))\nprint('DFS', dfs('A','D'))\nprint('UCS', ucs('A','D'))" },
        { t: 'ul', items: [
            'BFS هيرجّع A-B-D (خطوتين)، وUCS هيرجّع A-B-C-D بتكلفة 3 وهي الأرخص.',
            'الفرق ده هو الفرق بين "أقل خطوات" و"أقل تكلفة".',
            'جرّب تخلي تكلفة B-D كبيرة جدًا وشوف UCS بيتصرف إزاي.'
        ] }
    ],
    questions: [
        { q: 'إيه الفرق الأساسي بين BFS و DFS؟', a: 'BFS بيوسّع مستوى مستوى باستخدام queue فبيلاقي أقل عدد خطوات، وDFS بينزل لأعمق مسار باستخدام stack فبيوفر ذاكرة لكنه مش optimal وممكن ميخلصش.' },
        { q: 'ليه BFS بياكل ذاكرة كبيرة؟', a: 'لأنه بيحتفظ بكل عُقد المستوى الحالي والمستوى اللي بعده في الـ frontier، وعددهم بينمو أسّي مع عمق البحث.' },
        { q: 'إمتى BFS بتبقى optimal؟', a: 'لما كل الخطوات بنفس التكلفة، ساعتها أقل عدد خطوات = أقل تكلفة.' },
        { q: 'إيه اللي بيميز UCS عن BFS؟', a: 'UCS بيوسّع العقدة الأقل تكلفة تراكمية g(n) مش الأقل عمق، فبيشتغل مع تكاليف مختلفة وبيضمن أرخص مسار.' },
        { q: 'إمتى DFS مش complete؟', a: 'في المساحات اللانهائية أو اللي فيها دورات، لأنه ممكن يلف في مسار واحد للأبد. الحل إنك تستخدم explored set أو تحدد عمق أقصى.' }
    ],
    sources: 'المصادر: سلايدات AI Lecture 3 (Uninformed Search).',
    prev: 'ai-l2',
    next: 'ai-l4'
};

LESSONS['ai-l4'] = {
    subject: 'ai', chapter: 'ch4', chapterName: 'Lecture 4: Informed Search',
    title: 'الدرس ٤: البحث الموجّه (A* و Greedy)',
    sub: 'AI · Lecture 4',
    intro: 'البحث الموجّه بيستخدم معلومة إضافية عن قرب الهدف اسمها heuristic، فبيوصل أسرع بكتير من البحث الأعمى.',
    blocks: [
        { t: 'key', x: 'A* بيجمع g(n) (التكلفة الحقيقية) و h(n) (التقدير للهدف): f = g + h. لو الـ heuristic admissible، A* بيضمن أرخص حل.' },
        { t: 'h', x: '١. الـ Heuristic' },
        { t: 'p', x: 'الـ heuristic هي دالة تقديرية بتقول "قد إيه باقي للهدف" من غير ما تحسب بالظبط. مثال: المسافة بالخط المستقيم بين مدينة والهدف، أو عدد القطع في مكانها الغلط في puzzle.' },
        { t: 'h', x: '٢. Greedy Best-First' },
        { t: 'p', x: 'بيوسّع العقدة اللي h(n) بتاعها أقل بس، يعني بيبص للهدف بس ومش حاسب اللي اتصرف. سريع، لكن **مش optimal** وممكن يختار مسار طويل.' },
        { t: 'h', x: '٣. A* (A star)' },
        { t: 'ul', items: [
            'f(n) = g(n) + h(n): التكلفة اللي اتصرفت لحد دلوقتي + التقدير الباقي.',
            'لو h **admissible** (عمرها ما بتقدّر أكبر من الحقيقة)، A* بيضمن الحل الأمثل.',
            'لو h **consistent** (monotonic)، A* مش محتاج يرجع يعيد توسيع عُقد.',
            'h = 0 معناها A* بقت UCS بالظبط.',
            'A* هو الأكفأ من ناحية عدد العُقد اللي بيوسّعها بين الخوارزميات المضمونة، لكنه لسه بياخد ذاكرة كبيرة.'
        ] },
        { t: 'note', tone: 'warn', title: 'سؤال بيتكرر', x: 'لو h(n) بتقدّر أكبر من التكلفة الحقيقية (overestimate)، A* ممكن يرجّع مسار مش الأرخص، لأن التقدير بيخليه يفتكر إن المسار ده غالي.' },
        { t: 'h', x: '٤. أمثلة على heuristics' },
        { t: 'ul', items: [
            '**8-puzzle**: عدد القطع في مكانها الغلط، أو مجموع مسافات كل قطعة لمكانها (Manhattan).',
            '**خرايط**: المسافة بالخط المستقيم.',
            '**التوجيه**: h هي التكلفة المتوقعة للطريق من غير زحمة.'
        ] }
    ],
    practical: [
        { t: 'h', x: 'نفّذ A* و Greedy' },
        { t: 'code', x: "import heapq\n\ngraph = {'A':{'B':1,'C':4},'B':{'C':1,'D':5},'C':{'D':1},'D':{}}\nh = {'A':3,'B':2,'C':1,'D':0}   # تقدير للمسافة للهدف\n\ndef astar(start, goal):\n    pq = [(h[start], 0, [start])]\n    while pq:\n        f, g, path = heapq.heappop(pq)\n        if path[-1] == goal: return g, path\n        for n, c in graph[path[-1]].items():\n            heapq.heappush(pq, (g+c+h[n], g+c, path+[n]))\n\ndef greedy(start, goal):\n    pq = [(h[start], [start])]\n    while pq:\n        _, path = heapq.heappop(pq)\n        if path[-1] == goal: return path\n        for n in graph[path[-1]]:\n            heapq.heappush(pq, (h[n], path+[n]))\n\nprint('A*', astar('A','D'))\nprint('Greedy', greedy('A','D'))" },
        { t: 'ul', items: [
            'A* بيرجّع التكلفة والمسار: A-B-C-D بتكلفة 3.',
            'Greedy بيبص للـ h بس فممكن ياخد مسار أغلى.',
            'لو خليت h كلها صفر، A* هيبقى UCS بالظبط، وده أسهل طريقة تتأكد بيها إنك فهمت.'
        ] }
    ],
    questions: [
        { q: 'إيه هي الـ heuristic؟ وادّي مثال.', a: 'دالة بتقدّر التكلفة الباقية للهدف. مثال: المسافة بالخط المستقيم بين مدينة والهدف، أو عدد القطع الغلط في 8-puzzle.' },
        { q: 'إيه معادلة A*؟ وليه هو optimal؟', a: 'f(n) = g(n) + h(n). وهو optimal لو الـ h admissible (عمرها ما بتقدّر أكبر من التكلفة الحقيقية)، فمش بيغلّط في ترتيب العُقد.' },
        { q: 'إيه الفرق بين Greedy و A*؟', a: 'Greedy بيستخدم h بس فبيوصل بسرعة بس مش مضمون إنه أرخص. A* بيستخدم g + h فبيوازن بين اللي اتصرف والباقي، وبيدي الحل الأمثل لو الـ h admissible.' },
        { q: 'يعني إيه admissible heuristic؟', a: 'تقدير عمره ما بيكبر عن التكلفة الحقيقية للهدف. يعني دايمًا متفائل، ومش بيخلي A* يتجاهل مسار ممكن يكون أفضل.' },
        { q: 'لو خليت h(n) = 0 في A*، هيبقى إيه؟', a: 'هيبقى Uniform Cost Search بالظبط، لأن f = g ساعتها.' },
        { q: 'إيه مشكلة A*؟', a: 'الذاكرة: بيحتفظ بكل العُقد المفتوحة، وعددهم بينمو أسّي في المسائل الكبيرة، فمش دايماً عملي.' }
    ],
    sources: 'المصادر: سلايدات AI Lecture 4 (Informed Search).',
    prev: 'ai-l3',
    next: 'ai-l5'
};

LESSONS['ai-l5'] = {
    subject: 'ai', chapter: 'ch5', chapterName: 'Lecture 5: Game Playing',
    title: 'الدرس ٥: Minimax و Alpha-Beta',
    sub: 'AI · Lecture 5',
    intro: 'في الألعاب فيه خصم بيحاول يخسرك، فمش بنبحث عن حل، بنبحث عن أفضل قرار في مواجهة قرارات الخصم.',
    blocks: [
        { t: 'key', x: 'Minimax بيفترض إن الخصم بيلعب أحسن لعب، فبياخد أقصى قيمة في دوري وأقل قيمة في دور الخصم. Alpha-Beta بيشيل الفروع اللي مش هتغير القرار.' },
        { t: 'h', x: '١. مكونات اللعبة' },
        { t: 'ul', items: [
            '**Initial state** و **players** و **actions**.',
            '**Terminal test**: إمتى اللعبة خلصت (فوز/خسارة/تعادل).',
            '**Utility function**: رقم بيقيّم الحالة النهائية (+1 فوز، −1 خسارة، 0 تعادل).',
            '**Game tree**: كل الحالات الممكنة، والبحث فيه بدل ما تبحث عن مسار للهدف.'
        ] },
        { t: 'h', x: '٢. Minimax' },
        { t: 'p', x: 'الـ MAX بيلعب عشان يزوّد القيمة، والـ MIN (الخصم) بيلعب عشان يقللها. القيمة بترجع من تحت لفوق: MAX بياخد أكبر قيمة من الأبناء، وMIN بياخد أصغر قيمة.' },
        { t: 'code', x: 'def minimax(state, depth, maximizing):\n    if terminal(state) or depth == 0:\n        return utility(state)\n    if maximizing:\n        return max(minimax(s, depth-1, False) for s in actions(state))\n    return min(minimax(s, depth-1, True) for s in actions(state))' },
        { t: 'h', x: '٣. Alpha-Beta Pruning' },
        { t: 'ul', items: [
            '**alpha**: أفضل قيمة مضمونة للـ MAX لحد دلوقتي.',
            '**beta**: أفضل قيمة مضمونة للـ MIN لحد دلوقتي.',
            'لو alpha ≥ beta، بنقطع الفرع لأنه مش هيأثر على القرار.',
            'النتيجة نفسها بالظبط زي minimax، بس عدد العُقد اللي بتتفحص بيقل، وممكن يوصل لنص أو أقل في الترتيب الأمثل.',
            'ترتيب الحركات بيفرق جدًا في كفاءة الـ pruning: الأحسن تفحص الحركات القوية الأول.'
        ] },
        { t: 'note', tone: 'info', title: 'الفرق بين الاتنين', x: 'Minimax بيفحص الشجرة كلها، Alpha-Beta بيوصل لنفس القرار بسرعة أكتر. مفيش فرق في النتيجة، الفرق في التكلفة بس.' }
    ],
    practical: [
        { t: 'h', x: 'نفّذ minimax على لعبة بسيطة' },
        { t: 'code', x: "tree = {\n  'A': ['B','C'],\n  'B': ['D','E'],\n  'C': ['F','G'],\n  'D': [], 'E': [], 'F': [], 'G': []\n}\nutility = {'D': 3, 'E': 5, 'F': 2, 'G': 9}\n\ndef minimax(node, maximizing):\n    if not tree[node]:\n        return utility[node]\n    vals = [minimax(c, not maximizing) for c in tree[node]]\n    return max(vals) if maximizing else min(vals)\n\nprint('root value:', minimax('A', True))\n# B = min(3,5) = 3, C = min(2,9) = 2, root = max(3,2) = 3" },
        { t: 'ul', items: [
            'الـ MAX هيختار B لأن قيمتها 3 أعلى من C اللي قيمتها 2.',
            'لو فحصنا E الأول (5) وبعدها D (3)، كنا هنعرف إن B ≤ 3، ولو C طلع أول ابن فيها 2 فمش محتاجين نشوف G.',
            'ده بالظبط الـ alpha-beta pruning.'
        ] }
    ],
    questions: [
        { q: 'إيه وظيفة الـ utility function في الألعاب؟', a: 'بتقيّم الحالة النهائية برقم يوضح قد إيه هي كويسة للاعب، زي +1 فوز و −1 خسارة و 0 تعادل، والـ minimax بيستخدمها لاتخاذ القرار.' },
        { q: 'اشرح minimax في سطرين.', a: 'الـ MAX بيختار أقصى قيمة من الأبناء، والـ MIN بيختار أقل قيمة، والقيم بترجع من الأوراق لفوق، فالنتيجة أفضل قرار لو الخصم بيلعب أحسن لعب.' },
        { q: 'إيه اللي بيعمله alpha-beta pruning؟ وهل بيغيّر النتيجة؟', a: 'بيقطع الفروع اللي مش هتغير القرار لما alpha ≥ beta. النتيجة نفسها بالظبط زي minimax، الفرق إنه بيفحص عُقد أقل فبيبقى أسرع.' },
        { q: 'إيه alpha و beta؟', a: 'alpha أفضل قيمة مضمونة للـ MAX لحد الآن، و beta أفضل قيمة مضمونة للـ MIN. لو alpha ≥ beta يبقى الفرع ده مش محتاج فحص.' },
        { q: 'ليه ترتيب الحركات مهم في alpha-beta؟', a: 'لأنه لو فحصت الحركات القوية الأول، بتوصل للقيمة اللي بتخلي alpha أو beta يقفل الفرع بدري، فبتقطع أكتر. الترتيب السيئ بيقلل الفايدة جدًا.' }
    ],
    sources: 'المصادر: سلايدات AI Lecture 5 (Game Playing).',
    prev: 'ai-l4',
    next: 'ai-l6'
};

LESSONS['ai-l6'] = {
    subject: 'ai', chapter: 'ch6', chapterName: 'Lecture 6: Logical Agent 1',
    title: 'الدرس ٦: Propositional Logic',
    sub: 'AI · Lecture 6',
    intro: 'عشان الـ agent يستنتج ويقرر، محتاج لغة تمثل المعرفة. أول لغة: propositional logic، بسيطة وقوية كفاية لفهم فكرة الاستنتاج.',
    blocks: [
        { t: 'key', x: 'في الـ propositional logic كل حاجة إما True أو False. بنبني جمل بالربط: ¬ و ∧ و ∨ و ⇒ و ⇔، والاستنتاج معناه إن جملة بتلزم منطقيًا من غيرها.' },
        { t: 'h', x: '١. الرموز والربط' },
        { t: 'ul', items: [
            '**¬P**: النفي (not).',
            '**P ∧ Q**: و (and) — صحيحة لو الاتنين صح.',
            '**P ∨ Q**: أو (or) — صحيحة لو واحد على الأقل صح.',
            '**P ⇒ Q**: لو P يبقى Q (implication) — غلط بس في حالة P صح و Q غلط.',
            '**P ⇔ Q**: الاتنين متكافئين (biconditional).'
        ] },
        { t: 'h', x: '٢. قواعد مهمة' },
        { t: 'ul', items: [
            '**Implication**: `P ⇒ Q` تكافئ `¬P ∨ Q`.',
            '**Contrapositive**: `P ⇒ Q` تكافئ `¬Q ⇒ ¬P`.',
            '**De Morgan**: `¬(P ∧ Q)` = `¬P ∨ ¬Q`، و `¬(P ∨ Q)` = `¬P ∧ ¬Q`.',
            '**Distributive**: `P ∧ (Q ∨ R)` = `(P ∧ Q) ∨ (P ∧ R)`.'
        ] },
        { t: 'h', x: '٣. Entailment و Models' },
        { t: 'p', x: 'الـ **model** هو تعيين لكل رمز قيمة True أو False. بنقول `KB ⊨ α` (الـ KB بتلزم α) لو كل model بيحقق الـ KB بيحقق α كمان. وده معناه إن α صحيحة في كل العالم اللي الـ KB صح فيه.' },
        { t: 'note', tone: 'warn', title: 'فرق مهم', x: 'الـ entailment علاقة بين الجمل، مش إجراء. والـ inference algorithm هو اللي بيحسبها. الـ soundness معناه إن كل حاجة نستنتجها صحيحة، والـ completeness معناه إننا نقدر نستنتج كل حاجة صحيحة.' },
        { t: 'h', x: '٤. حدود الـ Propositional Logic' },
        { t: 'p', x: 'مفيهاش متغيرات ولا كميّات، فمش بتقدر تعبر عن "كل الطلبة ناجحين" مرة واحدة، لازم جملة لكل طالب. وده اللي خلى الـ First Order Logic تظهر.' }
    ],
    practical: [
        { t: 'h', x: 'قيّم جمل منطقية بالكود' },
        { t: 'code', x: "from itertools import product\n\ndef implies(p, q): return (not p) or q\n\n# جرّب كل الاحتمالات واطبع جدول الحقيقة\nprint('P Q | P->Q | ¬P∨Q')\nfor p, q in product([True, False], repeat=2):\n    print(f'{p!s:5} {q!s:5} | {implies(p,q)!s:5} | {(not p or q)!s}')\n\n# De Morgan\nfor p, q in product([True, False], repeat=2):\n    assert (not (p and q)) == ((not p) or (not q))\nprint('De Morgan holds')" },
        { t: 'ul', items: [
            'الجدول بيوريك إن P ⇒ Q غلط بس لما P صح و Q غلط.',
            'العمودين متطابقين دايمًا، وده إثبات إن `P ⇒ Q` = `¬P ∨ Q`.',
            'نفس الفكرة بتتكرر مع De Morgan ودي طريقة سريعة تتأكد من أي قاعدة قبل الامتحان.'
        ] }
    ],
    questions: [
        { q: 'اذكر الرموز الخمسة الأساسية في الـ propositional logic ومعنى كل واحد.', a: '¬ (نفي)، ∧ (و)، ∨ (أو)، ⇒ (لو...يبقى)، ⇔ (تكافؤ).' },
        { q: 'إمتى P ⇒ Q تكون غلط؟', a: 'في حالة واحدة بس: P صح و Q غلط. غير كده صحيحة.' },
        { q: 'اكتب P ⇒ Q بشكل تاني.', a: 'تكافئ ¬P ∨ Q، وتكافئ كمان contrapositive بتاعها: ¬Q ⇒ ¬P.' },
        { q: 'يعني إيه KB ⊨ α؟', a: 'إن α بتلزم منطقيًا من الـ KB: كل model بيحقق الـ KB بيحقق α كمان. يعني α صحيحة في كل العالم اللي الـ KB صحيحة فيه.' },
        { q: 'إيه الفرق بين soundness و completeness؟', a: 'الـ soundness: كل حاجة الخوارزمية بتستنتجها صحيحة فعلاً. الـ completeness: الخوارزمية تقدر تستنتج كل جملة صحيحة بتلزم من الـ KB.' },
        { q: 'إيه أشهر حدود للـ propositional logic؟', a: 'مفيش متغيرات ولا كميّات، فمش بتعبر عن جمل عامة زي "كل الطلبة ناجحين" إلا بجملة لكل فرد، وده اللي دفع للـ First Order Logic.' }
    ],
    sources: 'المصادر: سلايدات AI Lecture 6 (Logical Agent 1).',
    prev: 'ai-l5',
    next: 'ai-l7'
};

LESSONS['ai-l7'] = {
    subject: 'ai', chapter: 'ch7', chapterName: 'Lecture 7: Logical Agents 2',
    title: 'الدرس ٧: Inference و Resolution',
    sub: 'AI · Lecture 7',
    intro: 'إزاي الـ agent يستنتج جمل جديدة من اللي يعرفه. فيه طريقتين: قواعد استنتاج مباشرة، أو خوارزمية resolution اللي بتشتغل على الكلوزات.',
    blocks: [
        { t: 'key', x: 'الاستنتاج في الـ propositional logic ممكن يكون بقواعد زي Modus Ponens، أو بـ resolution بعد تحويل الجمل لصيغة CNF. Resolution كاملة لو استخدمناها صح.' },
        { t: 'h', x: '١. قواعد الاستنتاج الأساسية' },
        { t: 'ul', items: [
            '**Modus Ponens**: من P و P ⇒ Q استنتج Q.',
            '**And-Elimination**: من P ∧ Q استنتج P (أو Q).',
            '**And-Introduction**: من P و Q استنتج P ∧ Q.',
            '**Double negation**: ¬¬P = P.',
            '**Unit resolution**: من P و ¬P ∨ Q استنتج Q.'
        ] },
        { t: 'h', x: '٢. الـ CNF' },
        { t: 'p', x: 'الـ CNF (Conjunctive Normal Form) هي جملة عبارة عن AND بين كلوزات، وكل كلوز عبارة عن OR بين حروف (literals). مثال: `(P ∨ ¬Q) ∧ (R ∨ S)`. أي جملة في المنطق بتتحول لـ CNF بخطوات: شيل الـ ⇔، بعدها ⇒، بعدها De Morgan، بعدها distribute.' },
        { t: 'h', x: '٣. خوارزمية Resolution' },
        { t: 'ol', items: [
            'حوّل الـ KB والـ ¬α لـ CNF.',
            'كرر: اختار كلوزين فيهم literal متضاد (P و ¬P).',
            'اعمل resolve بينهم وشيل المتضاد، وضيف الكلوز الجديد.',
            'لو وصلت لكلوز فاضي (□)، يبقى فيه تناقض، يعني الـ KB ⊨ α.',
            'لو مفيش كلوزات جديدة تتضاف، يبقى α مش بتلزم.'
        ] },
        { t: 'h', x: '٤. Forward و Backward Chaining' },
        { t: 'ul', items: [
            '**Forward chaining**: تبدأ من الحقائق المعروفة وتطبق القواعد لحد ما توصل للهدف (data-driven).',
            '**Backward chaining**: تبدأ من الهدف وتدور على الحاجات اللي بتثبته (goal-driven)، وده أسلوب Prolog.',
            'الاتنين بيشتغلوا كويس مع قواعد من نوع Horn (كل قاعدة فيها literal موجب واحد).'
        ] }
    ],
    practical: [
        { t: 'h', x: 'طبّق modus ponens و resolution' },
        { t: 'code', x: "# KB: إذا مطرت، الأرض تبتل\n#     مطرت\n# نستنتج: الأرض تبتل\n\nKB = [\n    ('rain', 'wet'),   # rain -> wet\n    ('rain', None)\n]\n\ndef forward_chaining(facts, rules):\n    facts = set(facts); changed = True\n    while changed:\n        changed = False\n        for prem, concl in rules:\n            if prem in facts and concl and concl not in facts:\n                facts.add(concl); changed = True\n    return facts\n\nrules = [('rain','wet'), ('wet','slippery')]\nprint(forward_chaining(['rain'], rules))\n# النتيجة: rain, wet, slippery" },
        { t: 'ul', items: [
            'الـ forward chaining بيطبّق القواعد على الحقائق لحد ما مفيش جديد.',
            'لو شيلت `rain` من الحقائق، مش هيوصل لحاجة.',
            'جرّب تضيف قاعدة `slippery -> accident` وشوف السلسلة بتكمل.'
        ] }
    ],
    questions: [
        { q: 'اكتب قاعدة Modus Ponens.', a: 'من P ومن P ⇒ Q، استنتج Q. وهي أشهر قاعدة استنتاج في المنطق.' },
        { q: 'إيه هي الـ CNF؟', a: 'صيغة الجملة كـ AND بين كلوزات، وكل كلوز OR بين literals، زي (P ∨ ¬Q) ∧ (R ∨ S).' },
        { q: 'إزاي بتثبت α بـ resolution؟', a: 'تحوّل الـ KB و ¬α لـ CNF، وتعمل resolve بين الكلوزات اللي فيها literals متضادة. لو وصلت لكلوز فاضي يبقى فيه تناقض، يعني الـ KB بتلزم α.' },
        { q: 'إيه الفرق بين forward و backward chaining؟', a: 'Forward بيبدأ من الحقائق ويطبق القواعد لحد الهدف (data-driven). Backward بيبدأ من الهدف ويدور على ما يثبته (goal-driven)، وهو أسلوب Prolog.' },
        { q: 'إيه هي الـ Horn clauses وليه مهمة؟', a: 'قواعد فيها literal موجب واحد على الأكثر، وبتخلي الاستنتاج بالـ forward و backward chaining سريع وخطي تقريبًا.' }
    ],
    sources: 'المصادر: سلايدات AI Lecture 7 (Logical Agents 2).',
    prev: 'ai-l6',
    next: 'ai-l8'
};

LESSONS['ai-l8'] = {
    subject: 'ai', chapter: 'ch8', chapterName: 'Lecture 8: First Order Logic',
    title: 'الدرس ٨: First Order Logic',
    sub: 'AI · Lecture 8',
    intro: 'الـ FOL بتحل مشكلة الـ propositional logic: بتقدر تقول "كل الطلبة ناجحين" مرة واحدة، باستخدام متغيرات وكميّات.',
    blocks: [
        { t: 'key', x: 'الـ FOL فيها objects وعلاقات ودوال، وكميّتين: ∀ (لكل) و ∃ (فيه). والاستنتاج فيها بيستخدم unification بدل مجرد مطابقة الرموز.' },
        { t: 'h', x: '١. مكونات الـ FOL' },
        { t: 'ul', items: [
            '**Constant**: object معين زي Ahmed أو Cairo.',
            '**Predicate**: علاقة، زي `Student(Ahmed)` أو `Loves(Ahmed, AI)`.',
            '**Function**: بترجّع object، زي `FatherOf(Ahmed)`.',
            '**Variable**: x و y و z.',
            '**Quantifiers**: `∀x` لكل x، و `∃x` فيه على الأقل واحد x.'
        ] },
        { t: 'h', x: '٢. أمثلة على الترجمة' },
        { t: 'ul', items: [
            '"كل الطلبة أذكياء" ⇒ `∀x (Student(x) ⇒ Smart(x))`.',
            '"فيه طالب ذكي" ⇒ `∃x (Student(x) ∧ Smart(x))`.',
            'لاحظ الفرق: مع ∀ بنستخدم ⇒، ومع ∃ بنستخدم ∧. ده أشهر خطأ في الامتحان.',
            '"مفيش طالب فاشل" ⇒ `¬∃x (Student(x) ∧ Fail(x))` أو `∀x (Student(x) ⇒ ¬Fail(x))`.'
        ] },
        { t: 'h', x: '٣. Unification و Generalized Modus Ponens' },
        { t: 'p', x: 'الـ **unification** هي عملية إيجاد تعيين للمتغيرات يخلي تعبيرين متطابقين. مثال: `Knows(Ahmed, x)` و `Knows(Ahmed, AI)` بيتوحدوا بـ `{x/AI}`. والـ Generalized Modus Ponens بيستخدم الـ unification عشان يطبق قواعد على حالات محددة.' },
        { t: 'h', x: '٤. الفرق بين Propositional و First Order' },
        { t: 'table', head: ['الحاجة', 'Propositional', 'First Order'], rows: [
            ['الوحدة', 'جملة True/False', 'objects وعلاقات'],
            ['الكميات', 'مفيش', '∀ و ∃'],
            ['الاستنتاج', 'resolution على literals', 'resolution مع unification'],
            ['التعبير عن "كل الطلبة"', 'جملة لكل طالب', 'جملة واحدة بـ ∀']
        ] }
    ],
    practical: [
        { t: 'h', x: 'ترجم جمل وطبّق unification' },
        { t: 'code', x: "def unify(x, y, subst=None):\n    if subst is None: subst = {}\n    if x == y: return subst\n    if isinstance(x, str) and x.islower():   # متغير\n        subst[x] = y; return subst\n    if isinstance(y, str) and y.islower():\n        subst[y] = x; return subst\n    if isinstance(x, tuple) and isinstance(y, tuple) and len(x) == len(y):\n        for a, b in zip(x, y):\n            subst = unify(a, b, subst)\n            if subst is None: return None\n        return subst\n    return None\n\nprint(unify(('Knows','Ahmed','x'), ('Knows','Ahmed','AI')))\n# {'x': 'AI'}" },
        { t: 'ul', items: [
            'الـ unification لقى إن x = AI عشان التعبيرين يتطابقوا.',
            'ده اللي بيسمح للـ FOL إنه يطبق قاعدة عامة على حالة محددة.',
            "جرّب `unify(('Knows','x','AI'), ('Knows','Ahmed','y'))` وشوف النتيجة."
        ] }
    ],
    questions: [
        { q: 'إيه الفرق الأساسي بين propositional و first order logic؟', a: 'الـ propositional بتتعامل مع جمل True/False بس، والـ FOL فيها objects وعلاقات ودوال ومتغيرات وكميّات ∀ و ∃، فبتقدر تعبر عن عموميات بجملة واحدة.' },
        { q: 'إزاي تكتب "كل الطلبة أذكياء" في FOL؟', a: '∀x (Student(x) ⇒ Smart(x)). مع ∀ بنستخدم implication دايمًا.', code: '∀x (Student(x) ⇒ Smart(x))' },
        { q: 'إزاي تكتب "فيه طالب ذكي"؟', a: '∃x (Student(x) ∧ Smart(x)). مع ∃ بنستخدم AND مش implication.', code: '∃x (Student(x) ∧ Smart(x))' },
        { q: 'ليه بنستخدم ⇒ مع ∀ و ∧ مع ∃؟', a: 'لأن ⇒ مع ∀ بتقول "لو كان طالب يبقى ذكي" وده الصح. لو استخدمت ∧ مع ∀ هتقول إن كل حاجة في الدنيا طالب وذكي. ومع ∃، الـ ∧ بتقول فيه حاجة طالب وذكي مع بعض، وده المطلوب.' },
        { q: 'يعني إيه unification؟', a: 'إيجاد تعيين للمتغيرات يخلي تعبيرين متطابقين، زي توحيد Knows(Ahmed, x) مع Knows(Ahmed, AI) بـ {x/AI}.' },
        { q: 'إيه وظيفة الـ Generalized Modus Ponens؟', a: 'بيطبق قاعدة عامة على حالة محددة باستخدام الـ unification، فبيسمح بالاستنتاج في الـ FOL بدل مطابقة الرموز حرفيًا.' }
    ],
    sources: 'المصادر: سلايدات AI Lecture 8 (First Order Logic).',
    prev: 'ai-l7'
};

LESSONS['asm-l1'] = {
    subject: 'assembly', chapter: 'ch7a', chapterName: 'Chapter 7: Integer Arithmetic (تكملة)',
    title: 'الدرس ١: Shift و Rotate',
    sub: 'Assembly · تكملة Chapter 7',
    intro: 'إنت واقف في ص ١٣٦ جوه Chapter 7. الجزء اللي بعده هو عمليات الإزاحة والدوران، وهي أساس الضرب والقسمة السريعة.',
    blocks: [
        { t: 'key', x: 'SHL بيضرب في 2 لكل إزاحة لليسار، SHR بيقسم على 2 لكل إزاحة لليمين. الـ rotate بيلف البتات بدل ما يرميها.' },
        { t: 'h', x: '١. الإزاحة المنطقية والحسابية' },
        { t: 'ul', items: [
            '**SHL**: إزاحة لليسار، بتتحط أصفار على اليمين، والبت الأخير بيتحط في الـ CF.',
            '**SHR**: إزاحة لليمين، بتتحط أصفار على الشمال (منطقية).',
            '**SAR**: إزاحة لليمين مع الحفاظ على بت الإشارة، فبتشتغل صح مع الأرقام السالبة.',
            '`SHL` مرة = ×2، مرتين = ×4. و`SHR` مرة = ÷2.'
        ] },
        { t: 'h', x: '٢. الدوران' },
        { t: 'ul', items: [
            '**ROL / ROR**: بيلف البتات، والبت اللي بيطلع من ناحية بيدخل من الناحية التانية.',
            '**RCL / RCR**: نفس الحاجة بس الـ CF داخل في اللفة.',
            'الـ rotate مفيد في التشفير وفحص البتات.'
        ] },
        { t: 'h', x: '٣. مثال' },
        { t: 'code', x: 'mov al, 5        ; 00000101\nshl al, 1        ; 00001010 = 10  (×2)\nshl al, 1        ; 00010100 = 20  (×4)\nsar al, 2        ; 00000101 = 5   (÷4)\n\nmov al, 10000001b\nrol al, 1        ; 00000011 = البت الأعلى رجع للأقل' }
    ],
    practical: [
        { t: 'h', x: 'جرّب على إيموليتور' },
        { t: 'ol', items: [
            'افتح أي إيموليتور 8086 (emu8086) أو MASM.',
            'اكتب البرنامج اللي فوق وشغله خطوة خطوة (single step).',
            'راقب الـ AL والـ CF بعد كل تعليمة.',
            'جرّب `sar` على رقم سالب (زي -8) وشوف الفرق عن `shr`.'
        ] }
    ],
    questions: [
        { q: 'إزاحة لليسار مرة واحدة بتعمل إيه حسابيًا؟', a: 'بتضرب القيمة في ٢ (لو مفيش overflow)، وإزاحة n مرة بتضرب في 2^n.' },
        { q: 'إيه الفرق بين SHR و SAR؟', a: 'SHR بتحط صفر في البت الأعلى (منطقية) فبتغلط مع الأرقام السالبة. SAR بتحافظ على بت الإشارة فبتقسم صح الأرقام السالبة.' },
        { q: 'إيه الفرق بين SHL و ROL؟', a: 'SHL بتزحزح البتات لليسار والبتات اللي تخرج بتضيع (آخر واحد في CF). ROL بتلف، فالبت اللي يخرج من الشمال بيدخل من اليمين.' },
        { q: 'إزاي تقسم رقم على ٨ بسرعة؟', a: 'بإزاحة لليمين ٣ مرات (2^3 = 8)، مع استخدام SAR لو الرقم ممكن يكون سالب.' }
    ],
    sources: 'المصادر: كتاب Assembly (Dr. Rasha Orban)، Chapter 7، تكملة من ص١٣٦، وسلايدات Lec 7.',
    next: 'asm-l2'
};

LESSONS['asm-l2'] = {
    subject: 'assembly', chapter: 'ch7b', chapterName: 'Multiplication و Division',
    title: 'الدرس ٢: Mul و Div و ASCII decimal',
    sub: 'Assembly · تكملة Chapter 7',
    intro: 'الضرب والقسمة في الـ assembly مش زي الإزاحة، لأن الناتج بيكبر. الدرس ده بيشرح الـ MUL و IMUL و DIV و IDIV وإزاي تحوّل رقم لـ ASCII وتطبعه.',
    blocks: [
        { t: 'key', x: 'MUL بضرب unsigned و IMUL بضرب signed. الناتج بيتحط في AX (أو DX:AX). والقسمة بتستخدم AX/DX وبتطلع الناتج في AX والباقي في DX.' },
        { t: 'h', x: '١. الضرب' },
        { t: 'ul', items: [
            '`MUL r/m8`: AL × المعامل ⇒ الناتج في AX.',
            '`MUL r/m16`: AX × المعامل ⇒ الناتج في DX:AX.',
            '`IMUL` نفس الحاجة للأرقام اللي ليها إشارة.',
            'لو الجزء الأعلى من الناتج مش صفر، الـ CF و OF بيتحطوا 1 (يعني الناتج أكبر من الخانة).'
        ] },
        { t: 'h', x: '٢. القسمة' },
        { t: 'ul', items: [
            '`DIV r/m8`: AX ÷ المعامل ⇒ خارج القسمة في AL والباقي في AH.',
            '`DIV r/m16`: DX:AX ÷ المعامل ⇒ الخارج في AX والباقي في DX.',
            '`IDIV` للأرقام اللي ليها إشارة.',
            'قبل القسمة لازم تساوي DX بصفر (لو unsigned)، وإلا هيحصل **divide overflow**.'
        ] },
        { t: 'h', x: '٣. طباعة رقم: ASCII decimal' },
        { t: 'p', x: 'الأرقام بتتطبع كحروف، فبتحوّل كل رقم لحرفه بإضافة 30h (أو \'0\'). مثال: الرقم ٧ بيبقى الحرف \'7\'.' },
        { t: 'code', x: 'mov al, 7\nadd al, 30h      ; بقى \'7\' = 37h\nmov dl, al\nmov ah, 02h      ; خدمة طباعة حرف\nint 21h' }
    ],
    practical: [
        { t: 'h', x: 'برنامج صغير: اطبع ناتج ضرب' },
        { t: 'code', x: '; 3 × 4 وطباعة الناتج (رقم واحد)\nmov al, 3\nmov bl, 4\nmul bl           ; AX = 12\nadd al, 30h      ; لو الناتج أقل من 10\nmov dl, al\nmov ah, 02h\nint 21h\n\n; ملاحظة: لو الناتج أكبر من 9 محتاج تحوّل كل رقم لوحده\n; عن طريق القسمة على 10 وتخزين الباقي في stack' },
        { t: 'ul', items: [
            'البرنامج ده بيشتغل بس لو الناتج رقم واحد، لأنه بيضيف 30h مرة واحدة.',
            'للأرقام الأكبر: اقسم على 10، خزّن الباقي، كرر لحد ما الرقم يبقى صفر، وبعدين اطبع بالعكس.',
            'ده تمرين اللاب المعتاد.'
        ] }
    ],
    questions: [
        { q: 'لو ضربت AL في BL، الناتج بيتحط فين؟', a: 'في AX، لأن الناتج ممكن يكون ١٦ بت (الـ AL ٨ بت والضرب ممكن يطلع أكبر من ٨ بت).' },
        { q: 'قبل DIV على معامل ٨ بت، إيه اللي لازم تعمله؟', a: 'تساوي AH بصفر (أو DX لو القسمة ١٦ بت) عشان الباقي القديم مايفسدش الناتج، وتتأكد إن الخارج هيدخل في AL.' },
        { q: 'إيه معنى divide overflow؟', a: 'إن خارج القسمة أكبر من الخانة المخصصة له (زي AL لو القسمة ٨ بت)، فالمعالج بيطلع interrupt. الحل تصفّر الجزء الأعلى وتتأكد من حجم الناتج.' },
        { q: 'إزاي تحوّل رقم ٥ لحرفه ASCII؟', a: 'تضيف 30h (أو \'0\')، فيبقى 35h وهو الحرف \'5\'.' },
        { q: 'إيه الفرق بين MUL و IMUL؟', a: 'MUL للأرقام غير الموقعة (unsigned)، و IMUL للأرقام اللي ليها إشارة (signed) وبيتعامل مع بت الإشارة صح.' }
    ],
    sources: 'المصادر: كتاب Assembly، Chapter 7، وسلايدات Lec 7، وتمارين اللاب.',
    prev: 'asm-l1',
    next: 'asm-l3'
};

LESSONS['asm-l3'] = {
    subject: 'assembly', chapter: 'labs', chapterName: 'اللابس ١-٦',
    title: 'الدرس ٣: حل اللابس',
    sub: 'Assembly · اللابس ١-٦',
    intro: 'اللابس في الـ Assembly بتدور على نفس الحاجات: حركة بيانات، عمليات حسابية، حلقات، ومقارنات. الدرس ده بيجمع الأنماط اللي بتتكرر.',
    blocks: [
        { t: 'key', x: 'أغلب تمارين اللاب بتتحل بأربع قوالب: حلقة بعدّاد، مقارنة وقفزة شرطية، جمع/طرح متكرر، وتحويل رقم لنص للطباعة.' },
        { t: 'h', x: '١. الحلقة بعدّاد (CX)' },
        { t: 'code', x: 'mov cx, 10      ; عدد التكرارات\nmov ax, 0\nloop_start:\n    add ax, cx   ; مثال: مجموع 1..10\n    loop loop_start   ; بينقص CX ويقفز لو مش صفر' },
        { t: 'h', x: '٢. المقارنات والقفزات' },
        { t: 'ul', items: [
            '`CMP a, b` بتطرح b من a وبتظبط الـ flags من غير ما تغيّر القيم.',
            '`JE / JNE`: متساوي / مش متساوي.',
            '`JG / JL`: أكبر / أصغر (للأرقام اللي ليها إشارة).',
            '`JA / JB`: أكبر / أصغر (unsigned).'
        ] },
        { t: 'h', x: '٣. جمع الأرقام من الذاكرة' },
        { t: 'code', x: 'mov si, offset arr\nmov cx, 5\nmov ax, 0\nsum_loop:\n    add al, [si]\n    inc si\n    loop sum_loop' }
    ],
    practical: [
        { t: 'h', x: 'خمس تمارين بتتكرر في اللابس' },
        { t: 'ol', items: [
            'اجمع الأرقام من ١ لـ ١٠٠ واطبع الناتج (محتاج تحويل لـ ASCII).',
            'اقرأ ٥ أرقام من الذاكرة واطبع أكبرها.',
            'اقلب نص (reverse) باستخدام stack.',
            'عدّ عدد الحروف الكبيرة في نص.',
            'احسب مضروب رقم صغير (factorial) وحطه في AX.'
        ] },
        { t: 'code', x: '; أكبر رقم في مصفوفة\nmov si, offset arr\nmov cx, 4\nmov al, [si]\ninc si\nfind_max:\n    cmp al, [si]\n    jae skip        ; لو al أكبر أو يساوي، كمّل\n    mov al, [si]\nskip:\n    inc si\n    loop find_max' },
        { t: 'note', tone: 'info', title: 'نصيحة للعملي', x: 'اكتب البرنامج على ورق الأول: إيه المتغيرات، إيه الـ registers، وإيه الحلقة. أغلب الأخطاء بتبقى في الـ CX أو في نسيان inc si.' }
    ],
    questions: [
        { q: 'إيه اللي بتعمله تعليمة loop؟', a: 'بتنقص CX واحد وبتقفز للعنوان لو CX مش صفر. يعني بتعمل حلقة بعدد التكرارات اللي في CX.' },
        { q: 'إيه الفرق بين CMP و SUB؟', a: 'CMP بتطرح زي SUB بس من غير ما تخزن الناتج، هدفها بس تظبيط الـ flags عشان القفزات الشرطية.' },
        { q: 'إيه الفرق بين JG و JA؟', a: 'JG للمقارنة بين أرقام ليها إشارة (signed)، و JA للمقارنة بين أرقام غير موقعة (unsigned).' },
        { q: 'إزاي تطبع رقم أكبر من ٩ في الـ assembly؟', a: 'تحوّل كل رقم لحرفه لوحده: تقسم على 10، تخزن الباقي، تكرر، وبعدين تطبع الأرقام بترتيب عكسي.' },
        { q: 'إزاي تقلب نص بـ stack؟', a: 'تدفع كل حرف بـ push في الحلقة، وبعدين تعمل pop وتطبعه، فبيطلع بالعكس لأن الـ stack LIFO.' }
    ],
    sources: 'المصادر: ملفات Assembly_lab1 لحد Assembly_lab6.',
    prev: 'asm-l2'
};

LESSONS['web-l1'] = {
    subject: 'web', chapter: 'ch6', chapterName: 'Chapter 6: MySQL (Dr Mostafa)',
    title: 'الدرس ١: PHP و MySQL - د. مصطفى',
    sub: 'Web · Ch6 · مسار Dr Mostafa',
    intro: 'فيه أكتر من نسخة لـ Ch6 في الفولدر. الدرس ده بيغطي نسخة د. مصطفى: "PHP Introduction to MySQL" — ربط صفحة PHP بقاعدة بيانات MySQL.',
    blocks: [
        { t: 'key', x: 'الشغل كله ثلاث خطوات: اتصل بالداتابيز، نفّذ استعلام، اقفل الاتصال. والباقي تفاصيل أمان.' },
        { t: 'h', x: '١. الاتصال' },
        { t: 'code', x: "<?php\n$conn = new mysqli('localhost', 'root', '', 'university');\nif ($conn->connect_error) {\n    die('Connection failed: ' . $conn->connect_error);\n}\necho 'Connected';\n?>" },
        { t: 'h', x: '٢. قراءة بيانات' },
        { t: 'code', x: "<?php\n$result = $conn->query('SELECT id, name FROM students');\nwhile ($row = $result->fetch_assoc()) {\n    echo htmlspecialchars($row['name']) . '<br>';\n}\n?>" },
        { t: 'h', x: '٣. إدخال بيانات بـ prepared statement' },
        { t: 'p', x: 'مينفعش تحط قيم المستخدم في الـ SQL مباشرة، ده بيفتح باب **SQL Injection**. استخدم prepared statement.' },
        { t: 'code', x: "<?php\n$stmt = $conn->prepare('INSERT INTO students (name, gpa) VALUES (?, ?)');\n$stmt->bind_param('sd', $name, $gpa);\n$name = $_POST['name'];\n$gpa  = $_POST['gpa'];\n$stmt->execute();\necho 'Inserted';\n$stmt->close();\n?>" },
        { t: 'note', tone: 'warn', title: 'أهم نقطة أمان', x: '`htmlspecialchars` بتحمي العرض من XSS، والـ prepared statements بتحمي الاستعلام من SQL Injection. الاتنين مش بديلين لبعض.' }
    ],
    practical: [
        { t: 'h', x: 'صفحة كاملة تشتغل' },
        { t: 'code', x: "<?php\n$conn = new mysqli('localhost','root','','university');\nif ($conn->connect_error) die('fail');\n\nif ($_SERVER['REQUEST_METHOD'] === 'POST') {\n    $stmt = $conn->prepare('INSERT INTO students (name, gpa) VALUES (?, ?)');\n    $stmt->bind_param('sd', $_POST['name'], $_POST['gpa']);\n    $stmt->execute();\n}\n?>\n<form method=\"post\">\n  <input name=\"name\" required>\n  <input name=\"gpa\" type=\"number\" step=\"0.01\" required>\n  <button>Add</button>\n</form>\n<?php\n$r = $conn->query('SELECT name, gpa FROM students');\nwhile ($row = $r->fetch_assoc()) {\n    echo htmlspecialchars($row['name']) . ' - ' . $row['gpa'] . '<br>';\n}\n$conn->close();\n?>" },
        { t: 'ul', items: [
            'شغّله على XAMPP: حط الملف في htdocs وافتح localhost/filename.php.',
            'لو ظهرلك خطأ في الاتصال، اتأكد إن MySQL شغال وإن اسم الداتابيز صح.',
            'جرّب تدخل اسم فيه علامة اقتباس `\'` وشوف الـ prepared statement بيحميك.'
        ] }
    ],
    questions: [
        { q: 'إيه الخطوات التلاتة الأساسية لأي تعامل مع MySQL من PHP؟', a: 'الاتصال بالداتابيز، تنفيذ الاستعلام وقراءة النتيجة، وبعدين إغلاق الاتصال.' },
        { q: 'إيه هو SQL Injection وإزاي نمنعه؟', a: 'إن المستخدم يحط كود SQL في input فيتفسر كأمر. نمنعه بـ prepared statements مع bind_param، وماندمجش مدخلات المستخدم في نص الاستعلام.' },
        { q: 'إيه وظيفة htmlspecialchars؟', a: 'بتحول الحروف الخاصة لـ HTML entities عشان تمنع XSS لما تعرض بيانات المستخدم في الصفحة.' },
        { q: 'إيه معنى bind_param(\'sd\', ...)؟', a: 'الـ s معناها string والـ d معناها double (رقم عشري)، وبنحدد أنواع الباراميترات بالترتيب.' }
    ],
    sources: 'المصادر: 06- PHP Introduction to MySQL.pdf (Dr Mostafa)، 64 سلايد.',
    next: 'web-l2'
};

LESSONS['web-l2'] = {
    subject: 'web', chapter: 'practice', chapterName: 'JavaScript (Dr Heba)',
    title: 'الدرس ٢: JavaScript - د. هبة',
    sub: 'Web · Ch6 · مسار Dr Heba',
    intro: 'النسخة التانية من Ch6 في الفولدر هي JavaScript بتاعة د. هبة. الدرس ده بيغطي أساسيات اللغة اللي بتتسأل في العملي.',
    blocks: [
        { t: 'key', x: 'الـ JavaScript بتشتغل في المتصفح وبتتعامل مع الـ DOM. الفرق عن PHP إن الكود بيشتغل عند المستخدم مش على السيرفر.' },
        { t: 'h', x: '١. الأساسيات' },
        { t: 'code', x: "let x = 5;          // متغير بيتغير\nconst y = 10;       // ثابت\nlet s = 'hello';\nlet arr = [1, 2, 3];\nlet obj = { name: 'Ahmed', age: 19 };\n\nfunction add(a, b) { return a + b; }\nconst mul = (a, b) => a * b;   // arrow function" },
        { t: 'h', x: '٢. التعامل مع الصفحة (DOM)' },
        { t: 'code', x: "document.getElementById('out').textContent = 'Hello';\ndocument.querySelector('#btn').addEventListener('click', () => {\n    alert('clicked');\n});\n\nlet input = document.querySelector('input').value;" },
        { t: 'h', x: '٣. التحقق من المدخلات (validation)' },
        { t: 'code', x: "function validateForm() {\n    const name = document.getElementById('name').value;\n    if (name.trim() === '') {\n        alert('الاسم مطلوب');\n        return false;\n    }\n    return true;\n}" },
        { t: 'note', tone: 'info', title: 'أشهر فرق في الامتحان', x: 'PHP بتشتغل على السيرفر (server-side) فالمستخدم مبيشوفش الكود، و JavaScript بتشتغل في المتصفح (client-side) فالمستخدم بيشوف الكود. عشان كده التحقق بـ JS مش أمان كافي، لازم تحقق تاني على السيرفر.' }
    ],
    practical: [
        { t: 'h', x: 'صفحة تحقق بسيطة' },
        { t: 'code', x: "<!DOCTYPE html>\n<html>\n<body>\n<input id=\"name\" placeholder=\"اسمك\">\n<button id=\"btn\">تحقق</button>\n<p id=\"out\"></p>\n\n<script>\ndocument.getElementById('btn').addEventListener('click', function () {\n    const v = document.getElementById('name').value.trim();\n    const out = document.getElementById('out');\n    if (v === '') {\n        out.textContent = 'الاسم مطلوب';\n        out.style.color = 'red';\n    } else if (v.length < 3) {\n        out.textContent = 'الاسم قصير';\n    } else {\n        out.textContent = 'أهلاً ' + v;\n        out.style.color = 'green';\n    }\n});\n</script>\n</body>\n</html>" },
        { t: 'ul', items: [
            'افتح الملف في المتصفح وجرب تدخل اسم فاضي وقصير وصح.',
            'الـ addEventListener بيربط الحدث بالزرار من غير ما تحط onclick في الـ HTML.',
            'نفس المنطق لازم يتكرر في PHP على السيرفر، لأن أي حد يقدر يعدّل الـ JS.'
        ] }
    ],
    questions: [
        { q: 'إيه الفرق بين let و const؟', a: 'الـ let متغير ممكن تغيّر قيمته، والـ const ثابت مينفعش تعيد تعيينه (لكن لو object ممكن تعدل خصائصه).' },
        { q: 'إيه الفرق بين JavaScript و PHP من ناحية مكان التنفيذ؟', a: 'JavaScript بتشتغل في المتصفح (client-side) والمستخدم بيشوف الكود، و PHP بتشتغل على السيرفر (server-side) والمستخدم بيشوف الناتج بس.' },
        { q: 'إزاي تربط حدث click بزرار؟', a: 'بـ addEventListener على العنصر، أو بخاصية onclick. الأفضل addEventListener لأنها بتفصل الـ JS عن الـ HTML.' },
        { q: 'ليه التحقق بـ JavaScript لوحده مش كافي؟', a: 'لأن المستخدم يقدر يعدّل الكود أو يبعت الطلب مباشرة. لازم التحقق يتكرر على السيرفر بـ PHP.' },
        { q: 'إيه وظيفة textContent؟', a: 'بتغيّر أو تقرأ النص جوه عنصر، وبتتعامل مع النص كبيانات مش كـ HTML، فبتحمي من XSS.' }
    ],
    sources: 'المصادر: Web Programming L6.pdf (Dr Heba) - JavaScript، 23 سلايد.',
    prev: 'web-l1'
};

LESSONS['db-ch1-l3'] = {
    subject: 'database', chapter: 'ch1', chapterName: 'Chapter 1: Introduction',
    title: 'الدرس ٣: DDL و DML و DBMS structure',
    sub: 'Database · Ch1 · تصنيف أوامر SQL',
    intro: 'الدرس ده بيكمّل Chapter 1: تصنيف أوامر SQL ومكونات الـ DBMS. دي أسئلة نظرية بتيجي في الامتحان.',
    blocks: [
        { t: 'key', x: 'SQL بتتقسم لأربع عائلات: DDL للتعريف، DML للتعديل على البيانات، DQL للاستعلام، DCL للصلاحيات (ومعاها TCL للمعاملات).' },
        { t: 'h', x: '١. DDL - Data Definition Language' },
        { t: 'ul', items: [
            '`CREATE`: إنشاء جدول أو داتابيز.',
            '`ALTER`: تعديل تركيب جدول (إضافة عمود، تغيير نوعه).',
            '`DROP`: حذف الجدول نفسه بكل بياناته.',
            '`TRUNCATE`: تفريغ الجدول من البيانات مع الاحتفاظ بتركيبه.',
            'أوامر DDL بتتسجل في الـ data dictionary وبتعمل commit تلقائي.'
        ] },
        { t: 'h', x: '٢. DML و DQL' },
        { t: 'ul', items: [
            'DML: `INSERT` و`UPDATE` و`DELETE` — بتعدل البيانات نفسها وبتقدر تعمل rollback.',
            'DQL: `SELECT` — للقراءة بس.',
            'الفرق المهم: `DELETE` بتحذف صفوف وممكن تترجع بـ rollback، أما `DROP` بتحذف الجدول كله.'
        ] },
        { t: 'h', x: '٣. مكونات الـ DBMS' },
        { t: 'ul', items: [
            '**Query processor**: بيحلل الاستعلام ويحسّن خطة تنفيذه (parser + optimizer).',
            '**Storage manager**: بيتعامل مع الملفات والـ buffer والـ index.',
            '**Transaction manager**: بيضمن ACID والـ recovery.',
            '**Data dictionary / catalog**: بيحتفظ ببيانات عن البيانات (metadata).'
        ] },
        { t: 'h', x: '٤. مستويات التجريد' },
        { t: 'ul', items: [
            '**Physical level**: إزاي البيانات متخزنة فعليًا.',
            '**Logical level**: الجداول والعلاقات اللي المبرمج بيشوفها.',
            '**View level**: الـ views اللي المستخدم بيشوفها.',
            '**Data independence**: تغيير مستوى مبيأثرش على اللي فوقه.'
        ] }
    ],
    practical: [
        { t: 'h', x: 'جرّب في MySQL Workbench' },
        { t: 'code', x: 'CREATE DATABASE test_db;\nUSE test_db;                    -- مهم: من غير USE هتاخد error 1046\n\nCREATE TABLE s (id INT PRIMARY KEY, name VARCHAR(50));\nINSERT INTO s VALUES (1, \'Ali\'), (2, \'Mona\');\nALTER TABLE s ADD gpa DECIMAL(4,2);\nUPDATE s SET gpa = 3.5 WHERE id = 1;\nDELETE FROM s WHERE id = 2;\n\n-- الفرق بينهم\nTRUNCATE TABLE s;   -- البيانات راحت، الجدول باقي\nDROP TABLE s;       -- الجدول نفسه راح' },
        { t: 'note', tone: 'warn', title: 'خد بالك', x: '`TRUNCATE` و`DROP` مينفعش تعملهم rollback في MySQL. جربهم على داتابيز تجريبية بس.' }
    ],
    questions: [
        { q: 'إيه الفرق بين DDL و DML؟', a: 'DDL بتعرّف تركيب الداتابيز (CREATE, ALTER, DROP) وبتعمل commit تلقائي. DML بتعدل البيانات (INSERT, UPDATE, DELETE) وبتقدر تعمل rollback.' },
        { q: 'إيه الفرق بين DELETE و TRUNCATE؟', a: 'DELETE بتحذف صفوف محددة بشرط وممكن تترجع، TRUNCATE بتفضي الجدول كله بسرعة من غير شرط ومش بترجع بـ rollback في MySQL.' },
        { q: 'إيه وظيفة الـ query optimizer؟', a: 'بيختار أفضل خطة تنفيذ للاستعلام (أي index يستخدم، ترتيب الـ joins) عشان يقلل التكلفة.' },
        { q: 'إيه معنى data independence؟', a: 'إن تغيير في مستوى التخزين أو التركيب المنطقي مايحتاجش تغيير في البرامج اللي بتستخدم المستوى الأعلى.' },
        { q: 'ليه بنكتب USE db قبل أي أمر؟', a: 'عشان نحدد الداتابيز اللي بنشتغل عليها. من غيرها MySQL بيطلع error 1046: no database selected.' }
    ],
    sources: 'المصادر: Database I-Book_Karam Gouda.pdf (Chapter 1) و chapter1.pdf (Dr Mona).',
    prev: 'db-ch1-l2'
};
