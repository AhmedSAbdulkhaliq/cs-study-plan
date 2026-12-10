/* Database practical: DDL lesson (CREATE TABLE and constraints) + chapter wiring. */
(function () {
    LESSONS['db-sql-ddl'] = {
        subject: 'database', chapter: 'sql', chapterName: 'SQL عملي (قبل العملي)',
        title: 'الدرس ١: CREATE TABLE والقيود',
        sub: 'SQL عملي · ١ من ٧ · أول حاجة في العملي',
        intro: 'العملي بيبدأ من هنا: تعمل الجدول بإيدك، تحدد أنواع الأعمدة والقيود، وتعدّل الجدول بعد ما اتعمل. الدرس ده هو الأساس اللي كل اللي بعده مبني عليه، وكل الأوامر بصيغة MySQL لأنك شغال على Workbench.',
        blocks: [
            { t: 'key', x: 'الـ SQL مقسوم نصين: DDL بيوصف الشكل (CREATE و ALTER و DROP)، و DML بيتعامل مع البيانات نفسها (INSERT و UPDATE و DELETE و SELECT). العملي بيختبر الاتنين، وبيبدأ دايمًا بالـ DDL.' },
            { t: 'h', x: '١. أنواع البيانات اللي هتستخدمها' },
            { t: 'table', head: ['النوع', 'بيخزن إيه', 'مثال'], rows: [
                ['`INT`', 'رقم صحيح', '`student_id INT`'],
                ['`DECIMAL(8,2)`', 'رقم عشري بعدد خانات ثابت', '`salary DECIMAL(8,2)` يعني ٨ خانات منهم ٢ بعد العلامة'],
                ['`VARCHAR(50)`', 'نص متغير الطول لحد ٥٠', '`name VARCHAR(50)`'],
                ['`CHAR(2)`', 'نص ثابت الطول', '`gender CHAR(1)`'],
                ['`DATE`', 'تاريخ بس', '`hire_date DATE`'],
                ['`DATETIME`', 'تاريخ ووقت', '`created_at DATETIME`'],
                ['`TINYINT(1)`', 'صح/غلط', '`is_active TINYINT(1) DEFAULT 1`'],
                ['`TEXT`', 'نص طويل', '`notes TEXT`']
            ] },
            { t: 'note', tone: 'info', title: 'طول الـ VARCHAR مش زينة', x: 'لو حددت `VARCHAR(20)` وحاولت تدخل نص ٢٥ حرف، MySQL بتقصه أو ترفض حسب الـ strict mode. خلي الطول مناسب من الأول.' },
            { t: 'h', x: '٢. أول CREATE TABLE' },
            { t: 'code', x: "CREATE DATABASE IF NOT EXISTS csdb_basics;\nUSE csdb_basics;\n\nCREATE TABLE students (\n  student_id INT AUTO_INCREMENT PRIMARY KEY,\n  name       VARCHAR(50) NOT NULL,\n  email      VARCHAR(100) UNIQUE,\n  birth_date DATE,\n  gpa        DECIMAL(3,2) DEFAULT 0.00,\n  department VARCHAR(30)\n);" },
            { t: 'ul', items: [
                '**AUTO_INCREMENT** معناها الرقم يزيد لوحده، وبتحتاج عمود مفتاح أساسي.',
                '**PRIMARY KEY** جوه نفس السطر اختصار لـ `PRIMARY KEY (student_id)` في آخر الجدول.',
                'كل عمود بيفصل بينه وبين اللي بعده فاصلة، وآخر عمود من غير فاصلة.',
                'الأمر بينتهي بـ `;` - لو نسيتها Workbench هيفضل مستني.'
            ] },
            { t: 'h', x: '٣. القيود الستة وكل واحد بيمنع إيه' },
            { t: 'table', head: ['القيد', 'بيمنع إيه', 'مثال'], rows: [
                ['`NOT NULL`', 'إن الخانة تفضل فاضية', '`name VARCHAR(50) NOT NULL`'],
                ['`UNIQUE`', 'تكرار نفس القيمة', '`email VARCHAR(100) UNIQUE`'],
                ['`PRIMARY KEY`', 'التكرار و NULL مع بعض، وواحد لكل جدول', '`student_id INT PRIMARY KEY`'],
                ['`FOREIGN KEY`', 'إنك تحط قيمة مش موجودة في الجدول التاني', '`FOREIGN KEY (dept_id) REFERENCES departments(id)`'],
                ['`CHECK`', 'قيمة برّه المدى المسموح (MySQL 8 بتنفذه فعلاً)', '`CHECK (gpa BETWEEN 0 AND 4)`'],
                ['`DEFAULT`', 'إنك تنسى تحط قيمة', '`status VARCHAR(10) DEFAULT \'active\'`']
            ] },
            { t: 'h', x: '٤. FOREIGN KEY و ON DELETE' },
            { t: 'code', x: "CREATE TABLE departments (\n  dept_id   INT PRIMARY KEY,\n  dept_name VARCHAR(40) NOT NULL\n);\n\nCREATE TABLE employees (\n  emp_id    INT AUTO_INCREMENT PRIMARY KEY,\n  emp_name  VARCHAR(50) NOT NULL,\n  salary    DECIMAL(8,2) CHECK (salary > 0),\n  dept_id   INT,\n  CONSTRAINT fk_emp_dept\n    FOREIGN KEY (dept_id) REFERENCES departments(dept_id)\n    ON DELETE SET NULL\n    ON UPDATE CASCADE\n);" },
            { t: 'ul', items: [
                '**الترتيب مهم**: اعمل `departments` الأول، لأن `employees` بيشاور عليه.',
                '**ON DELETE CASCADE**: لو مسحت القسم، كل موظفينه يتمسحوا معاه. خطر، بس مستخدم كتير.',
                '**ON DELETE SET NULL**: لو مسحت القسم، العمود `dept_id` عند الموظف يبقى NULL. لازم العمود يقبل NULL.',
                '**ON DELETE RESTRICT** (الافتراضي): يمنعك تمسح قسم لسه فيه موظفين.',
                '**اسم القيد** (`CONSTRAINT fk_emp_dept`) بيسهل عليك تحذفه بعدين.'
            ] },
            { t: 'h', x: '٥. ALTER TABLE: تعدّل الجدول بعد ما اتعمل' },
            { t: 'code', x: "ALTER TABLE students ADD COLUMN phone VARCHAR(20);\nALTER TABLE students MODIFY COLUMN name VARCHAR(80) NOT NULL;\nALTER TABLE students CHANGE COLUMN phone mobile VARCHAR(20);\nALTER TABLE students ADD CONSTRAINT uq_mobile UNIQUE (mobile);\nALTER TABLE students DROP INDEX uq_mobile;\nALTER TABLE students DROP COLUMN mobile;\nALTER TABLE students RENAME TO learners;" },
            { t: 'note', tone: 'warn', title: 'MODIFY و CHANGE مش زي بعض', x: '`MODIFY` بتغيّر نوع أو قيود عمود موجود بنفس الاسم. `CHANGE` بتغيّر الاسم والنوع مع بعض، فلازم تكتب الاسم القديم والجديد.' },
            { t: 'h', x: '٦. DROP و TRUNCATE و DELETE' },
            { t: 'table', head: ['الأمر', 'بيعمل إيه', 'يرجع بالـ ROLLBACK؟'], rows: [
                ['`DROP TABLE students;`', 'يمسح الجدول نفسه بكل بياناته وشكله', 'لأ'],
                ['`TRUNCATE TABLE students;`', 'يفضّي البيانات ويسيب شكل الجدول', 'لأ'],
                ['`DELETE FROM students;`', 'يمسح الصفوف صف صف وبيمشي بالـ WHERE', 'أيوه']
            ] },
            { t: 'h', x: '٧. Indexes: تسريع البحث' },
            { t: 'code', x: "CREATE INDEX idx_students_name ON students(name);\nCREATE UNIQUE INDEX idx_students_email ON students(email);\nSHOW INDEX FROM students;\nEXPLAIN SELECT * FROM students WHERE name = 'Ali';" },
            { t: 'p', x: 'الـ PRIMARY KEY و UNIQUE بيعملوا index أوتوماتيك. أي عمود بتدور بيه كتير (زي الاسم أو التاريخ) يستاهل index، لكن كل index بيبطّأ الـ INSERT شوية، فمتزوّدش عن اللازم.' },
            { t: 'h', x: '٨. تتأكد إن كل حاجة اتظبطت' },
            { t: 'ul', items: [
                '`SHOW DATABASES;` و `USE csdb_basics;`',
                '`SHOW TABLES;` كل جداول الداتابيز',
                '`DESCRIBE students;` الأعمدة وأنواعها والـ keys',
                '`SHOW CREATE TABLE students;` الأمر اللي عمل الجدول بالظبط',
                '`SELECT * FROM information_schema.TABLE_CONSTRAINTS WHERE TABLE_NAME = \'students\';` كل القيود'
            ] },
            { t: 'note', tone: 'warn', title: 'أشهر أخطاء العملي', x: '1064: خطأ في الصياغة، غالبًا فاصلة زيادة أو `;` ناقصة. 1215: مش قادر تضيف FOREIGN KEY، غالبًا النوعين مش متطابقين (INT مع INT) أو الجدول التاني لسه مش موجود. 1062: Duplicate entry، بتدخل قيمة موجودة في عمود UNIQUE. 1452: بتدخل قيمة مش موجودة في الجدول الأب.' }
        ],
        questions: [
            { q: 'اعمل جدول `courses` فيه: `course_id` مفتاح أساسي بيزيد لوحده، `title` نص ٦٠ حرف مطلوب، `credits` رقم صحيح بين ١ و ٦، و`dept_id` بيربط بجدول departments.', a: 'الـ CHECK بيتكتب بعد العمود، والـ FOREIGN KEY في آخر الجدول عشان يقدر يشوف الأعمدة كلها.', code: "CREATE TABLE courses (\n  course_id INT AUTO_INCREMENT PRIMARY KEY,\n  title     VARCHAR(60) NOT NULL,\n  credits   INT CHECK (credits BETWEEN 1 AND 6),\n  dept_id   INT,\n  FOREIGN KEY (dept_id) REFERENCES departments(dept_id)\n);" },
            { q: 'إيه الفرق بين `VARCHAR(50)` و `CHAR(50)`؟', a: '`VARCHAR` بتاخد مساحة على قد النص الفعلي + بايت أو اتنين للطول، و`CHAR` بتاخد ٥٠ خانة كاملة دايمًا وتكمّل بمسافات. `CHAR` أسرع في الأعمدة ثابتة الطول زي كود الدولة أو النوع.' },
            { q: 'ضيف عمود `phone VARCHAR(20)` لجدول students وخليه إجباري.', a: 'لو الجدول فيه بيانات، لازم تحدد DEFAULT أو تعمل العمود NULL الأول، وبعدين تعدّله، وإلا الأمر هيفشل.', code: 'ALTER TABLE students ADD COLUMN phone VARCHAR(20) NOT NULL DEFAULT \'unknown\';' },
            { q: 'امسح القيد UNIQUE اللي اسمه uq_mobile من students.', a: 'في MySQL الـ UNIQUE قيده بيتحذف من خلال الـ index بتاعه، مش بـ DROP CONSTRAINT.', code: 'ALTER TABLE students DROP INDEX uq_mobile;' },
            { q: 'إيه الفرق بين TRUNCATE و DELETE و DROP؟', a: '`TRUNCATE` بيفضّي البيانات بسرعة ومش بيرجع بالـ rollback وبيرجّع الـ AUTO_INCREMENT من الأول. `DELETE` بيمسح بالشرط وبيرجع، لكن أبطأ. `DROP` بيمسح الجدول نفسه خلاص.' },
            { q: 'اعمل جدول `employees` مربوط بـ departments، ولو القسم اتمسح الموظف يتمسح معاه.', a: 'ده ON DELETE CASCADE.', code: "CREATE TABLE employees (\n  emp_id   INT AUTO_INCREMENT PRIMARY KEY,\n  emp_name VARCHAR(50) NOT NULL,\n  dept_id  INT,\n  FOREIGN KEY (dept_id) REFERENCES departments(dept_id) ON DELETE CASCADE\n);" },
            { q: 'الـ FOREIGN KEY رفض يتضاف وقال 1215. إيه الاحتمالات؟', a: 'أشهر تلاتة: نوع العمودين مش متطابق (INT مع BIGINT مثلًا)، أو المحرك مش InnoDB، أو فيه بيانات موجودة في الجدول الابن مش موجودة في الأب. وكمان لازم الجدول الأب يكون معمول الأول.' },
            { q: 'اعمل index على عمود الاسم، وشوف هل الاستعلام بيستخدمه.', a: 'الـ EXPLAIN بيقولك الـ key اللي اتستخدم؛ لو طلع NULL يبقى بيعمل full scan.', code: "CREATE INDEX idx_students_name ON students(name);\nEXPLAIN SELECT * FROM students WHERE name = 'Ali';" },
            { q: 'غيّر اسم جدول students لـ learners.', a: 'RENAME TO، ومش محتاج تحدد النوع تاني.', code: 'ALTER TABLE students RENAME TO learners;' },
            { q: 'اعمل جدول `students_backup` بنفس شكل students من غير ما تنقل البيانات.', a: '`LIKE` بتنقل الشكل كله: الأعمدة والقيود والـ indexes، من غير أي صف.', code: 'CREATE TABLE students_backup LIKE students;' },
            { q: 'لو عايز جدول جديد وفيه نفس البيانات كمان؟', a: '`AS SELECT` بتنشئ الجدول من نتيجة استعلام، لكنها بتنقل الأعمدة والبيانات بس، من غير الـ PRIMARY KEY والقيود.', code: 'CREATE TABLE students_copy AS SELECT * FROM students;' }
        ],
        sources: 'المبني عليه: عملي الـ DDL في مادة Database (كتاب Karam Gouda + عملي MySQL على Workbench). كل الأوامر اتشغلت على MySQL 8.',
        prev: 'db-ch1-l2',
        next: 'db-sql-l1'
    };

    /* --- ترتيب شابتر الـ SQL: نبدأ من CREATE TABLE زي ما طلب --- */
    LESSONS['db-sql-l1'].title = 'الدرس ٢: أول SELECT عملي';
    LESSONS['db-sql-l2'].title = 'الدرس ٣: Single Row و Group Functions';
    LESSONS['db-sql-l3'].title = 'الدرس ٤: Join و Subquery';
    LESSONS['db-sql-l1'].prev = 'db-sql-ddl';
    LESSONS['db-sql-l1'].sub = 'SQL عملي · ٢ من ٧ · Practice 1 و Practice 2';
    LESSONS['db-sql-l2'].sub = 'SQL عملي · ٣ من ٧ · Practice 3 و Practice 5';
    LESSONS['db-sql-l3'].sub = 'SQL عملي · ٤ من ٧ · Practice 6 و Practice 7';

    var db = null;
    (SITE.subjects || []).forEach(function (s) { if (s.id === 'database') { db = s; } });
    if (!db) { return; }
    var ch = null;
    (db.chapters || []).forEach(function (c) { if (c.id === 'sql') { ch = c; } });
    if (!ch) { return; }

    var order = ['db-sql-ddl', 'db-sql-l1', 'db-sql-l2', 'db-sql-l3'];

    ch.lessons = order.map(function (id) {
        var L = LESSONS[id];
        return { id: id, title: L.title, sub: L.sub, ready: true };
    });
})();
