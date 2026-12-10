/* Database practical self-test: query drill (hard). */
(function () {
    var db = null;
    (SITE.subjects || []).forEach(function (s) { if (s.id === 'database') { db = s; } });
    if (!db) { return; }
    var ch = null;
    (db.chapters || []).forEach(function (c) { if (c.id === 'sqlexam') { ch = c; } });
    if (!ch) { return; }

    LESSONS['db-exam-query'] = {
        subject: 'database', chapter: 'sqlexam', chapterName: 'امتحن نفسك - امتحان العملي',
        title: 'تدريب ٣: استعلامات صعبة (SELECT)',
        sub: '١٨ سؤال · GROUP BY و HAVING و subquery',
        intro: 'ده الجزء اللي بياخد أكبر عدد درجات في العملي. كل سؤال هنا بيلف حوالين فكرة واحدة، ولما تخلصهم هتعرف تحل أي شكل من أشكال "اعرض ... ". البيانات هي بيانات قاعدة csdb_drill من التدريب الأول، فالأرقام اللي في الأجوبة هي اللي هتشوفها على الشاشة.',
        blocks: [
            { t: 'key', x: 'قبل ما تكتب أي حاجة، اسأل نفسك تلات أسئلة: من أنهي جدول؟ محتاج أجمع ولا لأ؟ وهل فيه شرط على المجموع نفسه (يبقى HAVING) ولا على الصف (يبقى WHERE)؟' }
        ],
        questions: [
            { q: 'اعرض اسم ومرتب الموظفين اللي مرتبهم بين ٦٠٠٠ و ٩٠٠٠، الأكبر الأول.', a: 'BETWEEN بياخد الطرفين. الترتيب تنازلي بـ DESC.', code: 'SELECT emp_name, salary\nFROM employees\nWHERE salary BETWEEN 6000 AND 9000\nORDER BY salary DESC;' },
            { q: 'اعرض أسماء الموظفين اللي الحرف التالت في اسمهم a.', a: 'شرطتان `_` معناها أي حرفين، وبعدهم a.', code: "SELECT emp_name\nFROM employees\nWHERE emp_name LIKE '__a%';" },
            { q: 'اعرض كل الأقسام وعدد موظفينها، والأقسام اللي ملهاش موظفين تظهر بصفر.', a: 'LEFT JOIN من departments، وعدّ عمود من employees مش النجمة.', code: 'SELECT d.dept_name, COUNT(e.emp_id) AS emp_count\nFROM departments d\nLEFT JOIN employees e ON d.dept_id = e.dept_id\nGROUP BY d.dept_name\nORDER BY emp_count DESC;' },
            { q: 'اعرض الأقسام اللي متوسط مرتباتها فوق ٨٠٠٠.', a: 'HAVING على دالة التجميع، مش WHERE.', code: 'SELECT d.dept_name, ROUND(AVG(e.salary), 2) AS avg_salary\nFROM departments d\nJOIN employees e ON d.dept_id = e.dept_id\nGROUP BY d.dept_name\nHAVING AVG(e.salary) > 8000;' },
            { q: 'اعرض الأقسام اللي فيها أكتر من موظف واحد.', a: 'GROUP BY + HAVING COUNT(*) > 1.', code: 'SELECT dept_id, COUNT(*) AS n\nFROM employees\nWHERE dept_id IS NOT NULL\nGROUP BY dept_id\nHAVING COUNT(*) > 1;' },
            { q: 'اعرض الموظفين اللي مرتبهم أعلى من متوسط مرتبات الشركة، مع الفرق بين مرتبهم والمتوسط.', a: 'subquery للـ متوسط مرة في WHERE ومرة في SELECT. أو تحسب المتوسط في FROM وتستخدمه مرتين.', code: 'SELECT emp_name, salary,\n       ROUND(salary - (SELECT AVG(salary) FROM employees), 2) AS diff\nFROM employees\nWHERE salary > (SELECT AVG(salary) FROM employees);' },
            { q: 'اعرض أعلى موظف مرتبًا في كل قسم (اسم القسم واسم الموظف ومرتبه).', a: 'أشهر سؤال صعب: correlated subquery بتقارن مرتب الموظف بأعلى مرتب في قسمه.', code: 'SELECT d.dept_name, e.emp_name, e.salary\nFROM employees e\nJOIN departments d ON e.dept_id = d.dept_id\nWHERE e.salary = (\n  SELECT MAX(x.salary) FROM employees x WHERE x.dept_id = e.dept_id\n);' },
            { q: 'اعرض المدن المختلفة اللي فيها أقسام، من غير تكرار.', a: 'DISTINCT على العمود.', code: 'SELECT DISTINCT city FROM departments;' },
            { q: 'اعرض الموظفين اللي اتعيّنوا بين ٢٠١٥ و ٢٠١٨، مع العمولة، واللي مش واخد عمولة تظهر بصفر.', a: 'IFNULL بتحول NULL لصفر في العرض.', code: "SELECT emp_name, hire_date, IFNULL(commission, 0) AS commission\nFROM employees\nWHERE hire_date BETWEEN '2015-01-01' AND '2018-12-31'\nORDER BY hire_date;" },
            { q: 'احسب إجمالي اللي بيقبضه كل موظف (المرتب + العمولة) وسمّي العمود total_pay، مرتب تنازلي.', a: 'العمولة نسبة من المرتب، فبتتضرب فيه. IFNULL مهمة لأن أي حساب مع NULL بيرجع NULL.', code: 'SELECT emp_name, salary,\n       ROUND(salary + salary * IFNULL(commission, 0), 2) AS total_pay\nFROM employees\nORDER BY total_pay DESC;' },
            { q: 'اعرض الطلبة اللي مش مسجلين في أي كورس.', a: 'Anti-join بـ LEFT JOIN و IS NULL.', code: 'SELECT s.name\nFROM students s\nLEFT JOIN enrollments en ON s.student_id = en.student_id\nWHERE en.student_id IS NULL;' },
            { q: 'اعرض اسم كل كورس وعدد الطلبة المسجلين فيه، والكورس الفاضي يظهر بصفر.', a: 'LEFT JOIN من courses + COUNT على عمود من enrollments.', code: 'SELECT c.title, COUNT(en.student_id) AS students\nFROM courses c\nLEFT JOIN enrollments en ON c.course_id = en.course_id\nGROUP BY c.title\nORDER BY students DESC;' },
            { q: 'اعرض الطلبة اللي gpa بتاعهم أعلى من متوسط قسمهم.', a: 'Correlated subquery على نفس الجدول بـ alias مختلف.', code: 'SELECT s.name, s.gpa, s.dept_id\nFROM students s\nWHERE s.gpa > (\n  SELECT AVG(x.gpa) FROM students x WHERE x.dept_id = s.dept_id\n);' },
            { q: 'اعرض أعلى طالبين في الـ gpa.', a: 'ORDER BY DESC مع LIMIT.', code: 'SELECT name, gpa FROM students ORDER BY gpa DESC LIMIT 2;' },
            { q: 'هل فيه أسماء مكررة في جدول students؟ اعرض الاسم وعدد مراته.', a: 'GROUP BY على الاسم + HAVING COUNT(*) > 1.', code: 'SELECT name, COUNT(*) AS times\nFROM students\nGROUP BY name\nHAVING COUNT(*) > 1;' },
            { q: 'اعرض الموظفين اللي هما مديرين لناس تانية (مرة واحدة بس كل مدير).', a: 'EXISTS أو IN على manager_id. EXISTS أسرع لأنه بيقف عند أول صف.', code: 'SELECT e.emp_id, e.emp_name\nFROM employees e\nWHERE EXISTS (\n  SELECT 1 FROM employees x WHERE x.manager_id = e.emp_id\n);' },
            { q: 'اعرض نسبة مرتب كل موظف من إجمالي مرتبات الشركة كنسبة مئوية، بمنزلتين عشريتين.', a: 'subquery في SELECT بترجّع الإجمالي، والقسمة على مجموع كلي. خد بالك من القسمة على صفر: لو الجدول فاضي بتطلع NULL.', code: 'SELECT emp_name, salary,\n       ROUND(salary * 100.0 / (SELECT SUM(salary) FROM employees), 2) AS pct\nFROM employees\nORDER BY pct DESC;' },
            { q: 'السؤال الجامع: اعرض لكل قسم اسمه وعدد موظفينه ومتوسط مرتبه وأعلى مرتب فيه، بس للأقسام اللي متوسطها فوق ٧٠٠٠، مرتب تنازليًا بالمتوسط.', a: 'JOIN + GROUP BY + أربع دوال تجميع + HAVING + ORDER BY. ده شكل السؤال اللي بياخد ٤ درجات.', code: 'SELECT d.dept_name,\n       COUNT(e.emp_id) AS emp_count,\n       ROUND(AVG(e.salary), 2) AS avg_salary,\n       MAX(e.salary) AS max_salary\nFROM departments d\nJOIN employees e ON d.dept_id = e.dept_id\nGROUP BY d.dept_name\nHAVING AVG(e.salary) > 7000\nORDER BY avg_salary DESC;' }
        ],
        sources: 'تدريب استعلامات من منهج عملي Database، على بيانات قاعدة csdb_drill. الأرقام مبنية على نفس بيانات التدريب الأول.',
        prev: 'db-exam-dml',
        next: 'db-exam-join'
    };

    ch.lessons.push({ id: 'db-exam-query', title: LESSONS['db-exam-query'].title, sub: LESSONS['db-exam-query'].sub, ready: true });
})();
