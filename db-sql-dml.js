/* Database practical: DML lesson (INSERT, UPDATE, DELETE, transactions). */
(function () {
    LESSONS['db-sql-dml'] = {
        subject: 'database', chapter: 'sql', chapterName: 'SQL عملي (قبل العملي)',
        title: 'الدرس ٥: INSERT و UPDATE و DELETE',
        sub: 'SQL عملي · ٥ من ٧ · تعديل البيانات',
        intro: 'بعد ما الجدول اتعمل، ده اللي هتعمله فيه طول العملي: تدخّل صفوف، تعدّل قيم، وتمسح. الدرس ده كله أوامر DML مع الحاجات اللي بتوقّع الطلبة: الـ NULL، والـ UPDATE من غير WHERE، والـ transactions.',
        blocks: [
            { t: 'key', x: 'INSERT بيضيف، UPDATE بيعدّل، DELETE بيمسح. التلاتة بيعتمدوا على WHERE، وأي واحد فيهم من غير WHERE بيطبّق على كل الصفوف - ودي أخطر غلطة في العملي.' },
            { t: 'h', x: '١. INSERT بأشكاله' },
            { t: 'code', x: "INSERT INTO students (student_id, name, email) VALUES (1, 'Ali', 'ali@test.com');\n\nINSERT INTO students (name, email)\nVALUES ('Mona', 'mona@test.com'),\n       ('Omar', 'omar@test.com');\n\nINSERT INTO students (name) VALUES ('Nour');\n\nINSERT INTO students (name, email)\nSELECT emp_name, NULL FROM employees WHERE dept_id = 10;" },
            { t: 'ul', items: [
                '**الصيغة الأولى**: تحدد الأعمدة بالاسم، وبعدين القيم بنفس الترتيب.',
                '**أكتر من صف** في نفس الأمر بفاصلة بين الأقواس.',
                '**أعمدة ناقصة** بتاخد DEFAULT، ولو مفيش DEFAULT بتاخد NULL (إلا لو NOT NULL فبيرفض).',
                '**INSERT ... SELECT** بينقل صفوف من جدول تاني. عدد الأعمدة وأنواعها لازم يطابقوا.'
            ] },
            { t: 'note', tone: 'info', title: 'AUTO_INCREMENT و NULL', x: 'لو العمود مفتاح أساسي بـ AUTO_INCREMENT، سيبك منه في الـ INSERT أو اكتب NULL، وهو هيولّد الرقم. لو حاولت تحط رقم موجود، هتاخد خطأ 1062 Duplicate entry.' },
            { t: 'h', x: '٢. تعديل قيمة أثناء الإدخال أو التعديل' },
            { t: 'code', x: "INSERT INTO students (name, email, gpa) VALUES ('Sara', 'sara@test.com', 3.4);\nINSERT INTO students (name, gpa) VALUES ('Hany', 3.1)\n  ON DUPLICATE KEY UPDATE gpa = VALUES(gpa);" },
            { t: 'p', x: '`ON DUPLICATE KEY UPDATE` معناها: لو الصف موجود (حسب الـ UNIQUE أو PRIMARY KEY) عدّله، لو مش موجود ضيفه. و`INSERT IGNORE` معناها: لو حصل تعارض سيبها وكمّل من غير خطأ.' },
            { t: 'h', x: '٣. UPDATE' },
            { t: 'code', x: "UPDATE students SET gpa = 3.5 WHERE student_id = 1;\n\nUPDATE students\nSET gpa = gpa + 0.2\nWHERE department = 'CS' AND gpa < 3.0;\n\nUPDATE students SET email = LOWER(email);\n\nUPDATE employees e\nJOIN departments d ON e.dept_id = d.dept_id\nSET e.salary = e.salary * 1.10\nWHERE d.dept_name = 'Sales';" },
            { t: 'ul', items: [
                'الـ `SET` بياخد أكتر من عمود بفاصلة.',
                'بتقدر تستخدم القيمة القديمة في الحساب: `gpa = gpa + 0.2`.',
                'الـ UPDATE مع JOIN بيعدّل صفوف في جدول بناءً على جدول تاني.',
                'شغّل الأول `SELECT` بنفس الـ WHERE، تشوف الصفوف اللي هتتأثر، وبعدين حوّله لـ `UPDATE`.'
            ] },
            { t: 'note', tone: 'warn', title: 'UPDATE من غير WHERE', x: 'هيعدّل كل صفوف الجدول. لو ده حصل بالغلط، الحل الوحيد هو rollback لو لسه في transaction، أو ترجع من backup.' },
            { t: 'h', x: '٤. DELETE' },
            { t: 'code', x: "DELETE FROM students WHERE student_id = 5;\n\nDELETE FROM students WHERE gpa < 2.0;\n\nDELETE FROM students ORDER BY student_id LIMIT 3;" },
            { t: 'ul', items: [
                'الـ `DELETE` بيمشي صف صف، فبيقدر يرجع بالـ rollback.',
                '`ORDER BY ... LIMIT` مفيدة لو عايز تمسح عدد محدد.',
                'لو الجدول مربوط بـ FOREIGN KEY بـ RESTRICT، مش هتقدر تمسح الأب وفيه أبناء.',
                '`TRUNCATE` أسرع بكتير في تفضية الجدول كله، بس مش بيرجع ومش بينفع معاه WHERE.'
            ] },
            { t: 'h', x: '٥. Transactions: تمسك نفسك لو غلطت' },
            { t: 'code', x: "START TRANSACTION;\nUPDATE accounts SET balance = balance - 500 WHERE id = 1;\nUPDATE accounts SET balance = balance + 500 WHERE id = 2;\n-- لو النتيجة صح:\nCOMMIT;\n-- لو فيه مشكلة:\nROLLBACK;" },
            { t: 'p', x: 'الـ transaction معناها: مجموعة أوامر تتنفذ كلها أو مفيش حاجة تتنفذ. التحويل بين حسابين هو المثال الكلاسيكي. في MySQL لازم الجداول تكون InnoDB عشان الـ transactions تشتغل.' },
            { t: 'ul', items: [
                '`START TRANSACTION;` أو `BEGIN;` بيبدأوا transaction.',
                '`COMMIT;` بيثبّت كل التغييرات.',
                '`ROLLBACK;` بيلغيها كلها ويرجّع الحالة الأولى.',
                '`SAVEPOINT s1;` نقطة في النص، و`ROLLBACK TO s1;` يرجع لها بس.',
                '`SET autocommit = 0;` بيخلي كل أمر transaction لوحده (مفيدة في التجارب).'
            ] },
            { t: 'note', tone: 'info', title: 'قبل أي تعديل جماعي', x: 'اعمل `SELECT COUNT(*)` بنفس الشرط الأول، وشوف الرقم منطقي ولا لأ، وبعدين نفّذ. ولو Workbench رفض UPDATE من غير WHERE، ده الـ Safe Updates mode وبيتحل من Preferences.' }
        ],
        questions: [
            { q: 'ضيف قسم جديد رقمه ٤٠ واسمه Research في جدول departments.', a: 'الأعمدة لازم تغطي كل عمود NOT NULL.', code: "INSERT INTO departments (dept_id, dept_name) VALUES (40, 'Research');" },
            { q: 'ضيف تلات موظفين مرة واحدة.', a: 'بفاصلة بين الأقواس في نفس الـ INSERT.', code: "INSERT INTO employees (emp_name, salary, dept_id)\nVALUES ('Ali', 5000, 40), ('Mona', 6200, 40), ('Omar', 4800, 40);" },
            { q: 'زوّد مرتبات قسم Research بنسبة ١٠٪.', a: 'الـ SET بيقرأ القيمة القديمة ويحسب عليها.', code: "UPDATE employees SET salary = salary * 1.10 WHERE dept_id = 40;" },
            { q: 'خلي كل الإيميلات lowercase.', a: 'UPDATE من غير WHERE على عمود واحد آمن هنا لأنه بيشتغل على كل الصفوف عن قصد.', code: 'UPDATE students SET email = LOWER(email);' },
            { q: 'امسح الموظفين اللي مرتبهم أقل من ٣٠٠٠.', a: 'اختبر الأول بـ SELECT COUNT(*) بنفس الشرط.', code: 'DELETE FROM employees WHERE salary < 3000;' },
            { q: 'إيه اللي يحصل لو عملت `DELETE FROM students;` من غير WHERE؟', a: 'كل صفوف الجدول تتمسح، والجدول يفضل موجود فاضي. لو في transaction تقدر ترجع بـ ROLLBACK، وإلا لازم backup.' },
            { q: 'اعمل transaction تنقل ١٠٠٠ من حساب ١ لحساب ٢، وتتأكد إن الرصيد الإجمالي زي ما هو.', a: 'التحقق: مجموع الرصيدين قبل وبعد لازم يكون نفسه. لو أي أمر فشل، ROLLBACK.', code: "START TRANSACTION;\nUPDATE accounts SET balance = balance - 1000 WHERE id = 1;\nUPDATE accounts SET balance = balance + 1000 WHERE id = 2;\nSELECT SUM(balance) FROM accounts;\nCOMMIT;" },
            { q: 'إيه الفرق بين `INSERT IGNORE` و `ON DUPLICATE KEY UPDATE`؟', a: '`INSERT IGNORE` لو الصف موجود يتجاهل الأمر من غير خطأ ويسيب البيانات القديمة. `ON DUPLICATE KEY UPDATE` بيعدّل الصف الموجود بالقيم الجديدة.' },
            { q: 'عايز تعدّل مرتبات موظفين قسم معين، والقسم في جدول تاني. اكتب الأمر.', a: 'UPDATE مع JOIN، وبتستخدم alias للجدولين.', code: "UPDATE employees e\nJOIN departments d ON e.dept_id = d.dept_id\nSET e.salary = e.salary * 1.05\nWHERE d.dept_name = 'Sales';" },
            { q: 'امسح أقدم ٣ موظفين اتعيّنوا.', a: 'ORDER BY مع LIMIT جوه DELETE.', code: 'DELETE FROM employees ORDER BY hire_date ASC LIMIT 3;' },
            { q: 'لو مسحت قسم من departments وفيه موظفين مربوطين بيه، إيه اللي يحصل؟', a: 'على حسب القيد: RESTRICT (الافتراضي) هيمنعك، CASCADE هيمسح الموظفين معاه، SET NULL هيخلي `dept_id` عندهم NULL.' }
        ],
        sources: 'المبني عليه: عملي الـ DML في مادة Database (INSERT و UPDATE و DELETE و transactions) بصيغة MySQL 8.',
        prev: 'db-sql-l3',
        next: 'db-sql-joins2'
    };

    LESSONS['db-sql-l3'].next = 'db-sql-dml';

    var db = null;
    (SITE.subjects || []).forEach(function (s) { if (s.id === 'database') { db = s; } });
    if (!db) { return; }
    var ch = null;
    (db.chapters || []).forEach(function (c) { if (c.id === 'sql') { ch = c; } });
    if (!ch) { return; }
    ch.lessons.push({ id: 'db-sql-dml', title: LESSONS['db-sql-dml'].title, sub: LESSONS['db-sql-dml'].sub, ready: true });
})();
