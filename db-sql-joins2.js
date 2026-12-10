/* Database practical: remaining JOIN types + UNION. */
(function () {
    LESSONS['db-sql-joins2'] = {
        subject: 'database', chapter: 'sql', chapterName: 'SQL عملي (قبل العملي)',
        title: 'الدرس ٦: باقي أنواع الـ JOIN و UNION',
        sub: 'SQL عملي · ٦ من ٧ · LEFT و RIGHT و CROSS',
        intro: 'الدرس اللي فات غطّى INNER JOIN. هنا الباقي: إزاي تجيب الصفوف اللي ملهاوش نظير، وإزاي تجمع نتيجتين فوق بعض بـ UNION، وإزاي تحل سؤال "مين مش عنده..." - وده بييجي كتير في العملي.',
        blocks: [
            { t: 'key', x: 'INNER بيجيب اللي موجود في الاتنين. LEFT بيجيب كل اللي في الشمال + المطابق من اليمين. RIGHT بالعكس. CROSS بيضرب كل صف في كل صف. و UNION بيحط نتيجتين تحت بعض.' },
            { t: 'h', x: '١. LEFT JOIN: كل الأب حتى لو ملوش أبناء' },
            { t: 'code', x: "SELECT d.dept_name, e.emp_name\nFROM departments d\nLEFT JOIN employees e ON d.dept_id = e.dept_id;" },
            { t: 'p', x: 'الأقسام اللي فيها موظفين هيظهر جنبها اسم الموظف. الأقسام الفاضية هتظهر مرة واحدة و `emp_name` يبقى NULL. وده اللي بيخليك تعرف مين فاضي.' },
            { t: 'h', x: '٢. سؤال "مين مش عنده..." (Anti-join)' },
            { t: 'code', x: "SELECT d.dept_name\nFROM departments d\nLEFT JOIN employees e ON d.dept_id = e.dept_id\nWHERE e.emp_id IS NULL;" },
            { t: 'p', x: 'ده أشهر استخدام للـ LEFT JOIN: تجيب الأب اللي ملوش أبناء. الشرط `IS NULL` على عمود من الجدول اليمين.' },
            { t: 'h', x: '٣. RIGHT JOIN' },
            { t: 'code', x: "SELECT e.emp_name, d.dept_name\nFROM departments d\nRIGHT JOIN employees e ON d.dept_id = e.dept_id;" },
            { t: 'p', x: 'نفس نتيجة LEFT لو عكست ترتيب الجدولين. في الشغل الحقيقي الناس بتكتب LEFT JOIN بس وبتحط الجدول اللي عايزة تحافظ على كل صفوفه في الشمال.' },
            { t: 'note', tone: 'info', title: 'MySQL مفيش فيها FULL OUTER JOIN', x: 'لو محتاج كل الصفوف من الاتنين، اكتب LEFT JOIN واعمله UNION مع RIGHT JOIN. أو استخدم UNION على استعلامين.' },
            { t: 'h', x: '٤. CROSS JOIN' },
            { t: 'code', x: "SELECT s.name, c.title\nFROM students s\nCROSS JOIN courses c;" },
            { t: 'p', x: 'كل طالب مع كل كورس. لو عندك ١٠ طلبة و٦ كورسات هتطلع ٦٠ صف. ده مفيد لما تعمل جدول تسجيل: كل الاحتمالات وبعدين تفلتر.' },
            { t: 'h', x: '٥. أكتر من جدولين + شرط' },
            { t: 'code', x: "SELECT e.emp_name, d.dept_name, l.city\nFROM employees e\nJOIN departments d ON e.dept_id = d.dept_id\nJOIN locations l   ON d.location_id = l.location_id\nWHERE l.city = 'Cairo';" },
            { t: 'ul', items: [
                'كل JOIN بيضيف جدول وشرط ربط.',
                'لو الجدولين فيهم نفس اسم العمود، لازم تحدد مين بـ alias: `d.dept_id` مش `dept_id` لوحده.',
                '`USING (dept_id)` اختصار لما العمود اسمه واحد في الجدولين.'
            ] },
            { t: 'h', x: '٦. JOIN مع تجميع' },
            { t: 'code', x: "SELECT d.dept_name, COUNT(e.emp_id) AS employees, ROUND(AVG(e.salary), 2) AS avg_salary\nFROM departments d\nLEFT JOIN employees e ON d.dept_id = e.dept_id\nGROUP BY d.dept_name\nORDER BY employees DESC;" },
            { t: 'p', x: 'خد بالك من `COUNT(e.emp_id)` مش `COUNT(*)`: الأول بيرجّع 0 للقسم الفاضي، والتاني بيرجّع 1 لأنه بيعد الصف نفسه.' },
            { t: 'h', x: '٧. UNION و UNION ALL' },
            { t: 'code', x: "SELECT name, 'student' AS role FROM students\nUNION\nSELECT emp_name, 'employee' FROM employees;" },
            { t: 'ul', items: [
                '`UNION` بيشيل الصفوف المكررة، و`UNION ALL` بيسيبها (وأسرع).',
                'عدد الأعمدة وأنواعها لازم تتطابق في الاستعلامين.',
                'أسماء الأعمدة في النتيجة بتاخدها من الاستعلام الأول.',
                'الترتيب النهائي بـ `ORDER BY` مرة واحدة في الآخر.'
            ] },
            { t: 'note', tone: 'warn', title: 'غلطة شائعة في JOIN', x: 'لو حطيت شرط الجدول اليمين في `WHERE` بدل `ON` مع LEFT JOIN، بترجع كأنه INNER JOIN. الشرط بتاع الربط يروح في `ON`، والفلترة بعد الربط في `WHERE`.' }
        ],
        questions: [
            { q: 'اعرض كل الأقسام وعدد موظفينها، بما فيها الأقسام الفاضية.', a: 'LEFT JOIN من departments + COUNT على عمود من employees.', code: 'SELECT d.dept_name, COUNT(e.emp_id) AS emp_count\nFROM departments d\nLEFT JOIN employees e ON d.dept_id = e.dept_id\nGROUP BY d.dept_name;' },
            { q: 'اعرض الأقسام اللي مفيش فيها ولا موظف.', a: 'Anti-join بـ IS NULL.', code: 'SELECT d.dept_name\nFROM departments d\nLEFT JOIN employees e ON d.dept_id = e.dept_id\nWHERE e.emp_id IS NULL;' },
            { q: 'اعرض كل الموظفين واسم قسمهم، والموظف اللي مش في قسم يظهر بكلمة No Dept.', a: 'LEFT JOIN من ناحية الموظفين + IFNULL.', code: "SELECT e.emp_name, IFNULL(d.dept_name, 'No Dept') AS dept\nFROM employees e\nLEFT JOIN departments d ON e.dept_id = d.dept_id;" },
            { q: 'إيه الفرق بين UNION و UNION ALL؟', a: '`UNION` بيشيل التكرار (وبيعمل sort داخلي فبيبقى أبطأ)، و`UNION ALL` بيسيب كل الصفوف زي ما هي.' },
            { q: 'اعمل قائمة موحدة فيها أسماء الطلبة وأسماء الموظفين مع عمود بيوضح النوع.', a: 'العمود الثابت بيتكتب كنص في كل SELECT.', code: "SELECT name, 'student' AS type FROM students\nUNION ALL\nSELECT emp_name, 'employee' FROM employees;" },
            { q: 'اعرض كل طالب مع كل كورس (كل الاحتمالات).', a: 'CROSS JOIN، وبعدين تفلتر لو عايز.', code: 'SELECT s.name, c.title FROM students s CROSS JOIN courses c;' },
            { q: 'اعرض اسم الموظف واسم مديره.', a: 'Self join: نفس الجدول مرتين بـ aliasين مختلفين.', code: 'SELECT e.emp_name AS employee, m.emp_name AS manager\nFROM employees e\nLEFT JOIN employees m ON e.manager_id = m.emp_id;' },
            { q: 'اعرض الأقسام اللي متوسط مرتباتها أكبر من ٥٠٠٠.', a: 'JOIN + GROUP BY + HAVING. الـ HAVING بعد التجميع، والـ WHERE قبله.', code: 'SELECT d.dept_name, AVG(e.salary) AS avg_sal\nFROM departments d\nJOIN employees e ON d.dept_id = e.dept_id\nGROUP BY d.dept_name\nHAVING AVG(e.salary) > 5000;' },
            { q: 'ليه LEFT JOIN بيرجع صفوف زيادة لو حطيت شرط الجدول اليمين في WHERE؟', a: 'لأن الـ WHERE بيتنفذ بعد الربط، و`emp_name = \'Ali\'` بيرمي الصفوف اللي فيها NULL، فبيرجع كأنه INNER JOIN. الحل تحط الشرط في `ON` لو عايز تحافظ على كل صفوف الشمال.' },
            { q: 'اعرض كل موظف واسم قسمه ومدينة القسم.', a: 'تلات جداول بجوين.', code: 'SELECT e.emp_name, d.dept_name, l.city\nFROM employees e\nJOIN departments d ON e.dept_id = d.dept_id\nJOIN locations l ON d.location_id = l.location_id;' }
        ],
        sources: 'المبني عليه: عملي الـ Join في مادة Database (Practice 6 و Practice 7) بصيغة MySQL، مع الحالات اللي بتتسأل في العملي.',
        prev: 'db-sql-dml',
        next: 'db-sql-adv'
    };

    var db = null;
    (SITE.subjects || []).forEach(function (s) { if (s.id === 'database') { db = s; } });
    if (!db) { return; }
    var ch = null;
    (db.chapters || []).forEach(function (c) { if (c.id === 'sql') { ch = c; } });
    if (!ch) { return; }
    ch.lessons.push({ id: 'db-sql-joins2', title: LESSONS['db-sql-joins2'].title, sub: LESSONS['db-sql-joins2'].sub, ready: true });
})();
