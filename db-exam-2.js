/* Database practical self-test: DML drill (hard). */
(function () {
    var db = null;
    (SITE.subjects || []).forEach(function (s) { if (s.id === 'database') { db = s; } });
    if (!db) { return; }
    var ch = null;
    (db.chapters || []).forEach(function (c) { if (c.id === 'sqlexam') { ch = c; } });
    if (!ch) { return; }

    LESSONS['db-exam-dml'] = {
        subject: 'database', chapter: 'sqlexam', chapterName: 'امتحن نفسك - امتحان العملي',
        title: 'تدريب ٢: INSERT و UPDATE و DELETE (صعب)',
        sub: '١٦ سؤال · DML و transactions',
        intro: 'التدريب ده على الجزء اللي بيضيّع درجات أكتر من أي حاجة: تعديل البيانات. فيه حالات بتفشل وبتطلب منك تعرف سبب الفشل، وحالات transaction لازم تعرف تتراجع فيها. البيانات هي نفس بيانات التدريب الأول.',
        blocks: [
            { t: 'key', x: 'قبل أي UPDATE أو DELETE: شغّل SELECT بنفس الـ WHERE، وعدّ الصفوف، وبعدين نفّذ. لو الرقم مش منطقي، الشرط غلط.' }
        ],
        questions: [
            { q: 'ضيف موظف جديد: اسمه Khaled Mostafa، إيميله khaled@co.com، مرتبه 8500، اتعيّن 2023-04-01، قسم IT، مديره 103، من غير عمولة.', a: 'الأعمدة اللي مش بتذكرها بتاخد DEFAULT أو NULL. الـ emp_id بيتولد لوحده.', code: "INSERT INTO employees (emp_name, email, salary, hire_date, dept_id, manager_id)\nVALUES ('Khaled Mostafa', 'khaled@co.com', 8500, '2023-04-01', 20, 103);" },
            { q: 'ضيف تلات طلبة مرة واحدة: Rana و Tamer و Salma، كلهم gpa 3.00، وقسمهم IT ما عدا Tamer من غير قسم.', a: 'أكتر من صف بنفس الأمر، وبفاصلة بين الأقواس.', code: "INSERT INTO students (name, gpa, dept_id) VALUES\n  ('Rana', 3.00, 20),\n  ('Tamer', 3.00, NULL),\n  ('Salma', 3.00, 20);" },
            { q: 'اعمل جدول `emp_high` فيه emp_id و emp_name و salary، وبعدين انقل له كل الموظفين اللي مرتبهم فوق ١٠٠٠٠ في أمر واحد.', a: 'INSERT ... SELECT، وعدد الأعمدة لازم يطابق.', code: "CREATE TABLE emp_high (\n  emp_id INT PRIMARY KEY,\n  emp_name VARCHAR(50),\n  salary DECIMAL(8,2)\n);\n\nINSERT INTO emp_high (emp_id, emp_name, salary)\nSELECT emp_id, emp_name, salary FROM employees WHERE salary > 10000;" },
            { q: 'عندك قسم 20 موجود. اكتب أمر يضيفه لو مش موجود، ولو موجود يحدّث الـ budget لـ 250000، في أمر واحد.', a: 'ON DUPLICATE KEY UPDATE بتحتاج قيمة مفتاح أساسي أو UNIQUE متعارضة. هنا dept_id = 20 موجود.', code: "INSERT INTO departments (dept_id, dept_name, city, budget)\nVALUES (20, 'IT', 'Giza', 250000)\nON DUPLICATE KEY UPDATE budget = 250000;" },
            { q: 'زوّد مرتبات قسم IT بنسبة ٨٪، بس للموظفين اللي مرتبهم أقل من ١٢٠٠٠.', a: 'شرطين: القسم والحد الأقصى. اختبر بـ SELECT الأول.', code: "SELECT emp_id, salary, salary * 1.08 AS new_salary\nFROM employees\nWHERE dept_id = 20 AND salary < 12000;\n\nUPDATE employees\nSET salary = salary * 1.08\nWHERE dept_id = 20 AND salary < 12000;" },
            { q: 'حدّث `budget` في departments ليكون مجموع مرتبات موظفين القسم. اعملها لأمر واحد لكل الأقسام.', a: 'UPDATE مع JOIN على جدول مؤقت فيه المجموع لكل قسم. ده سؤال العملي الكلاسيكي.', code: "UPDATE departments d\nJOIN (\n  SELECT dept_id, SUM(salary) AS total\n  FROM employees\n  WHERE dept_id IS NOT NULL\n  GROUP BY dept_id\n) t ON d.dept_id = t.dept_id\nSET d.budget = t.total;" },
            { q: 'خلي `commission` = 0.10 لكل موظف مرتبه أكبر من متوسط مرتبات الشركة.', a: 'subquery بترجّع قيمة واحدة تستخدمها في الشرط.', code: "UPDATE employees\nSET commission = 0.10\nWHERE salary > (SELECT AVG(salary) FROM employees);" },
            { q: 'امسح كل التسجيلات اللي درجتها أقل من ٧٠.', a: 'DELETE بالشرط. الأول SELECT COUNT(*) تتأكد العدد.', code: "SELECT COUNT(*) FROM enrollments WHERE grade < 70;\nDELETE FROM enrollments WHERE grade < 70;" },
            { q: 'امسح آخر موظفين اتعيّنوا (الأحدث في hire_date) - واحد بس.', a: 'ORDER BY مع LIMIT جوه DELETE.', code: 'DELETE FROM employees ORDER BY hire_date DESC LIMIT 1;' },
            { q: 'إيه اللي يحصل لو نفّذت `DELETE FROM employees WHERE emp_id = 103;` والجدول فيه موظفين مديرهم 103؟', a: 'القيد على manager_id مضبوط على RESTRICT (افتراضي)، فالعملية هتفشل بخطأ 1451 لأن فيه أبناء بيشاوروا عليه. الحل: تحدّد مدير تاني للأبناء الأول، أو تعمل ON DELETE SET NULL.' },
            { q: 'انقل ١٠٠٠ من حساب ١ لحساب ٢ في transaction، واتأكد إن الرصيد الإجمالي ثابت.', a: 'لو أي أمر فشل، ROLLBACK. والـ CHECK (balance >= 0) هيمنع السحب لو الرصيد مش كافي.', code: "START TRANSACTION;\nUPDATE accounts SET balance = balance - 1000 WHERE id = 1;\nUPDATE accounts SET balance = balance + 1000 WHERE id = 2;\nSELECT SUM(balance) AS total FROM accounts;  -- لازم يفضل 8000\nCOMMIT;" },
            { q: 'حاول تسحب ٦٠٠٠ من حساب رصيده ٥٠٠٠. إيه اللي يحصل؟ ولو عايز تمسك الخطأ، تعمل إيه؟', a: 'الـ CHECK هيرفض الأمر بخطأ 3819 (Check constraint violated). في transaction تقدر تمسك الفشل بـ ROLLBACK، وفي PHP بـ try/catch على PDOException.' },
            { q: 'اعمل SAVEPOINT بعد أول تعديل، وبعدين غلط في التاني وارجع للـ SAVEPOINT بس.', a: 'ROLLBACK TO s1 بيرجع للتعديل الأول، والباقي بيكمل.', code: "START TRANSACTION;\nUPDATE accounts SET balance = balance - 500 WHERE id = 1;\nSAVEPOINT s1;\nUPDATE accounts SET balance = balance - 99999 WHERE id = 2;  -- هيفشل\nROLLBACK TO s1;\nCOMMIT;" },
            { q: 'عايز تفضّي جدول `enrollments` تمامًا وترجّع الـ AUTO_INCREMENT - تعمل إيه؟ وجرب `TRUNCATE accounts;` وقول هيحصل إيه.', a: '`TRUNCATE enrollments;` شغالة لأنها جدول ابن. `TRUNCATE accounts;` هتفشل بخطأ 1701 لأن accounts جدول أب مربوط بـ payments - لازم تمسح الأبناء أو تحذف القيد الأول.' },
            { q: 'لو حاولت تضيف موظف بإيميل موجود بالفعل، إيه الخطأ؟ واكتب أمرين: واحد يتجاهل التكرار وواحد يحدّث البيانات.', a: 'الخطأ 1062 Duplicate entry. الحل: INSERT IGNORE أو ON DUPLICATE KEY UPDATE.', code: "INSERT IGNORE INTO employees (emp_name, email, salary)\nVALUES ('Ali Again', 'ali@co.com', 9999);\n\nINSERT INTO employees (emp_name, email, salary)\nVALUES ('Ali Again', 'ali@co.com', 13000)\nON DUPLICATE KEY UPDATE salary = 13000;" },
            { q: 'امسح الطالب رقم ١، وبعدين اعرض عدد صفوف enrollments للطالب ده.', a: 'القيد ON DELETE CASCADE على enrollments هيمسح تسجيلاته معاه، فالعدد هيبقى صفر.', code: "DELETE FROM students WHERE student_id = 1;\nSELECT COUNT(*) FROM enrollments WHERE student_id = 1;" }
        ],
        sources: 'تدريب على DML و transactions من منهج عملي Database، على نفس بيانات التدريب الأول (قاعدة csdb_drill).',
        prev: 'db-exam-ddl',
        next: 'db-exam-query'
    };

    ch.lessons.push({ id: 'db-exam-dml', title: LESSONS['db-exam-dml'].title, sub: LESSONS['db-exam-dml'].sub, ready: true });
})();
