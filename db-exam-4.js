/* Database practical self-test: joins + subqueries drill (hard). */
(function () {
    var db = null;
    (SITE.subjects || []).forEach(function (s) { if (s.id === 'database') { db = s; } });
    if (!db) { return; }
    var ch = null;
    (db.chapters || []).forEach(function (c) { if (c.id === 'sqlexam') { ch = c; } });
    if (!ch) { return; }

    LESSONS['db-exam-join'] = {
        subject: 'database', chapter: 'sqlexam', chapterName: 'امتحن نفسك - امتحان العملي',
        title: 'تدريب ٤: JOINs و Subqueries (صعب)',
        sub: '١٦ سؤال · LEFT و SELF و EXISTS',
        intro: 'أسئلة الربط بين الجداول هي اللي بتفرّق في الدرجة. هنا كل نوع JOIN بحالة حقيقية، وفيه الحالات اللي بتغلّط الناس: شرط في ON بدل WHERE، self join، مدير من غير موظفين، وجدول مؤقت في FROM.',
        blocks: [
            { t: 'key', x: 'لو السؤال فيه كلمة "كل" أو "حتى اللي ملوش" يبقى محتاج OUTER JOIN. ولو فيه "اللي مش موجود" يبقى anti-join بـ IS NULL أو NOT EXISTS.' }
        ],
        questions: [
            { q: 'اعرض اسم كل موظف واسم قسمه، والموظف اللي مش في قسم يظهر باسم قسم NULL.', a: 'LEFT JOIN من ناحية الموظفين عشان محافظ على كل الموظفين.', code: 'SELECT e.emp_name, d.dept_name\nFROM employees e\nLEFT JOIN departments d ON e.dept_id = d.dept_id;' },
            { q: 'اعرض كل الأقسام حتى اللي ملهاش موظفين، مع عدد موظفينها.', a: 'LEFT JOIN من ناحية الأقسام. عشان كده اتجاه الجدول في الشمال مهم.', code: 'SELECT d.dept_name, COUNT(e.emp_id) AS emp_count\nFROM departments d\nLEFT JOIN employees e ON d.dept_id = e.dept_id\nGROUP BY d.dept_name;' },
            { q: 'اعرض اسم كل موظف واسم مديره، والموظف اللي ملوش مدير يظهر No Manager.', a: 'Self join + IFNULL. لو استخدمت INNER JOIN هتخسر الموظفين اللي ملهمش مدير.', code: "SELECT e.emp_name AS employee, IFNULL(m.emp_name, 'No Manager') AS manager\nFROM employees e\nLEFT JOIN employees m ON e.manager_id = m.emp_id;" },
            { q: 'اعرض عدد الموظفين اللي تحت كل مدير، من غير ما تظهر المديرين اللي ملهمش موظفين.', a: 'INNER JOIN مع GROUP BY على المدير.', code: 'SELECT m.emp_name AS manager, COUNT(e.emp_id) AS team\nFROM employees e\nJOIN employees m ON e.manager_id = m.emp_id\nGROUP BY m.emp_name\nORDER BY team DESC;' },
            { q: 'اعرض اسم كل طالب واسم الكورس ودرجته، والطالب اللي مش مسجل في أي كورس يظهر كذلك.', a: 'LEFT JOIN من students لـ enrollments لـ courses، بجوين ورا بعض.', code: 'SELECT s.name, c.title, en.grade\nFROM students s\nLEFT JOIN enrollments en ON s.student_id = en.student_id\nLEFT JOIN courses c ON en.course_id = c.course_id\nORDER BY s.name;' },
            { q: 'اعرض الطلبة اللي درجتهم فوق ٨٥، مع اسم الكورس.', a: 'INNER JOIN هنا صح لأننا عايزين التسجيلات الموجودة بس.', code: 'SELECT s.name, c.title, en.grade\nFROM enrollments en\nJOIN students s ON en.student_id = s.student_id\nJOIN courses c ON en.course_id = c.course_id\nWHERE en.grade > 85\nORDER BY en.grade DESC;' },
            { q: 'اعرض الكورسات اللي مفيش ولا طالب مسجل فيها.', a: 'Anti-join على جدول التسجيل.', code: 'SELECT c.title\nFROM courses c\nLEFT JOIN enrollments en ON c.course_id = en.course_id\nWHERE en.student_id IS NULL;' },
            { q: 'ليه `LEFT JOIN ... WHERE e.dept_id = 20` بيرجّع نفس نتيجة INNER JOIN؟', a: 'لأن الـ WHERE بيتنفذ بعد الربط، والشرط بيرمي كل الصفوف اللي `dept_id` فيها NULL، فبيكسر فايدة الـ LEFT. لو عايز تحافظ على كل صفوف الشمال، حط الشرط في `ON`.' },
            { q: 'اعرض كل قسم وعدد الموظفين ومجموع المرتبات، للأقسام اللي مجموع مرتباتها فوق ٢٠٠٠٠.', a: 'GROUP BY + HAVING على SUM.', code: 'SELECT d.dept_name, COUNT(e.emp_id) AS n, SUM(e.salary) AS total\nFROM departments d\nJOIN employees e ON d.dept_id = e.dept_id\nGROUP BY d.dept_name\nHAVING SUM(e.salary) > 20000;' },
            { q: 'اعرض الموظفين اللي مرتبهم أعلى من مرتب مديرهم.', a: 'Self join وبعدين مقارنة عمودين من نفس الصف.', code: 'SELECT e.emp_name, e.salary, m.emp_name AS manager, m.salary AS manager_salary\nFROM employees e\nJOIN employees m ON e.manager_id = m.emp_id\nWHERE e.salary > m.salary;' },
            { q: 'اعرض متوسط الدرجات لكل كورس، بس للكورسات اللي فيها أكتر من طالبين.', a: 'COUNT في HAVING.', code: 'SELECT c.title, ROUND(AVG(en.grade), 2) AS avg_grade, COUNT(*) AS n\nFROM courses c\nJOIN enrollments en ON c.course_id = en.course_id\nGROUP BY c.title\nHAVING COUNT(*) > 2;' },
            { q: 'اعرض الطلبة اللي مسجلين في كورس Database بالتحديد.', a: 'JOIN مع شرط على عنوان الكورس، أو subquery على course_id.', code: "SELECT s.name\nFROM students s\nJOIN enrollments en ON s.student_id = en.student_id\nJOIN courses c ON en.course_id = c.course_id\nWHERE c.title = 'Database';" },
            { q: 'اعرض أسماء المديرين اللي مش تحتهم ولا موظف، من جدول employees نفسه.', a: 'اللي مديرهم في manager_id بس مش ظاهرين كمديرين. NOT IN مع الانتباه للـ NULL.', code: 'SELECT emp_name\nFROM employees\nWHERE emp_id NOT IN (\n  SELECT manager_id FROM employees WHERE manager_id IS NOT NULL\n)\nAND emp_id IN (SELECT manager_id FROM employees WHERE manager_id IS NOT NULL);' },
            { q: 'اعرض كل قسم وعدد طلبة القسم وعدد موظفينه في نفس الصف.', a: 'JOIN مع جدولين فرعيين (subquery في FROM) لأن الجمع المباشر هيضاعف الصفوف.', code: 'SELECT d.dept_name, IFNULL(s.students, 0) AS students, IFNULL(e.employees, 0) AS employees\nFROM departments d\nLEFT JOIN (SELECT dept_id, COUNT(*) AS students FROM students GROUP BY dept_id) s\n  ON d.dept_id = s.dept_id\nLEFT JOIN (SELECT dept_id, COUNT(*) AS employees FROM employees GROUP BY dept_id) e\n  ON d.dept_id = e.dept_id;' },
            { q: 'اعرض اسم كل قسم ومجموع درجات طلبته، والدرجة المتوسطة، مرتب تنازليًا بالمجموع.', a: 'تلات جداول: departments → students → enrollments.', code: 'SELECT d.dept_name, SUM(en.grade) AS total_grades, ROUND(AVG(en.grade), 2) AS avg_grade\nFROM departments d\nJOIN students s ON d.dept_id = s.dept_id\nJOIN enrollments en ON s.student_id = en.student_id\nGROUP BY d.dept_name\nORDER BY total_grades DESC;' },
            { q: 'السؤال الجامع: اعرض كل قسم، وعدد موظفينه، وأعلى مرتب فيه، وعدد طلبته - كل الأقسام حتى الفاضية - مرتب تنازليًا بعدد الموظفين.', a: 'جمع بين LEFT JOIN و subquery في FROM عشان متضاعفش الصفوف، وIFNULL عشان الأقسام الفاضية.', code: 'SELECT d.dept_name,\n       COUNT(DISTINCT e.emp_id) AS emp_count,\n       IFNULL(MAX(e.salary), 0) AS max_salary,\n       IFNULL(st.students, 0) AS student_count\nFROM departments d\nLEFT JOIN employees e ON d.dept_id = e.dept_id\nLEFT JOIN (SELECT dept_id, COUNT(*) AS students FROM students GROUP BY dept_id) st\n  ON d.dept_id = st.dept_id\nGROUP BY d.dept_name, st.students\nORDER BY emp_count DESC;' }
        ],
        sources: 'تدريب JOIN و subquery من منهج عملي Database، على بيانات قاعدة csdb_drill.',
        prev: 'db-exam-query',
        next: 'db-exam-mock'
    };

    ch.lessons.push({ id: 'db-exam-join', title: LESSONS['db-exam-join'].title, sub: LESSONS['db-exam-join'].sub, ready: true });
})();
