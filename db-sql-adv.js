/* Database practical: advanced subqueries, views, and a final cheat sheet. */
(function () {
    LESSONS['db-sql-adv'] = {
        subject: 'database', chapter: 'sql', chapterName: 'SQL عملي (قبل العملي)',
        title: 'الدرس ٧: Subquery متقدم و Views ومرجع سريع',
        sub: 'SQL عملي · ٧ من ٧ · EXISTS و Views والمرجع',
        intro: 'آخر درس في المسار. فيه باقي أنواع الـ subquery (EXISTS و ANY و ALL و correlated)، والـ Views، وفي الآخر مرجع سريع لكل الأوامر في صفحة واحدة ترجعله قبل العملي.',
        blocks: [
            { t: 'key', x: 'الـ subquery سؤال جوه سؤال. مكانها بيحدد نوعها: في WHERE بترجّع قيمة أو مجموعة، في FROM بتبقى جدول مؤقت، وفي SELECT بترجّع عمود محسوب.' },
            { t: 'h', x: '١. IN و NOT IN' },
            { t: 'code', x: "SELECT emp_name, salary\nFROM employees\nWHERE dept_id IN (SELECT dept_id FROM departments WHERE dept_name = 'Sales');\n\nSELECT emp_name\nFROM employees\nWHERE emp_id NOT IN (SELECT manager_id FROM employees WHERE manager_id IS NOT NULL);" },
            { t: 'note', tone: 'warn', title: 'NOT IN و NULL', x: 'لو الـ subquery رجّعت NULL جواها، `NOT IN` بيرجّع صفر صفوف. الحل: تحط `WHERE col IS NOT NULL` جوه الـ subquery، أو تستخدم `NOT EXISTS`.' },
            { t: 'h', x: '٢. EXISTS و NOT EXISTS' },
            { t: 'code', x: "SELECT d.dept_name\nFROM departments d\nWHERE EXISTS (\n  SELECT 1 FROM employees e WHERE e.dept_id = d.dept_id\n);" },
            { t: 'p', x: 'ده correlated subquery: السؤال الداخلي بيتنفذ لكل صف من الخارجي. `EXISTS` بيرجّع true أول ما يلاقي صف واحد، فمش بيكمل البحث - وده اللي بيخليه أسرع من `IN` في الجداول الكبيرة.' },
            { t: 'h', x: '٣. ANY و ALL' },
            { t: 'code', x: "SELECT emp_name, salary\nFROM employees\nWHERE salary > ALL (SELECT salary FROM employees WHERE dept_id = 30);\n\nSELECT emp_name, salary\nFROM employees\nWHERE salary > ANY (SELECT salary FROM employees WHERE dept_id = 30);" },
            { t: 'ul', items: [
                '`> ALL` معناها أكبر من كل القيم، يعني أكبر من أعلى قيمة.',
                '`> ANY` معناها أكبر من قيمة واحدة على الأقل، يعني أكبر من أقل قيمة.',
                '`= ANY` نفس معنى `IN`.'
            ] },
            { t: 'h', x: '٤. Subquery في FROM (جدول مؤقت)' },
            { t: 'code', x: "SELECT dept_id, avg_sal\nFROM (\n  SELECT dept_id, AVG(salary) AS avg_sal\n  FROM employees\n  GROUP BY dept_id\n) AS t\nWHERE t.avg_sal > 6000;" },
            { t: 'p', x: 'الجدول المؤقت لازم ياخد alias (`AS t`). ده الحل لما تحب تفلتر على نتيجة تجميع.' },
            { t: 'h', x: '٥. Subquery في SELECT' },
            { t: 'code', x: "SELECT emp_name, salary,\n       (SELECT AVG(salary) FROM employees) AS company_avg\nFROM employees;" },
            { t: 'h', x: '٦. Views: استعلام محفوظ باسم' },
            { t: 'code', x: "CREATE VIEW v_dept_summary AS\nSELECT d.dept_name, COUNT(e.emp_id) AS emp_count, AVG(e.salary) AS avg_salary\nFROM departments d\nLEFT JOIN employees e ON d.dept_id = e.dept_id\nGROUP BY d.dept_name;\n\nSELECT * FROM v_dept_summary WHERE emp_count > 2;\n\nCREATE OR REPLACE VIEW v_dept_summary AS SELECT ... ;\nDROP VIEW v_dept_summary;" },
            { t: 'ul', items: [
                'الـ view مش بيخزّن بيانات، هو استعلام بيتنفذ وقت الاستخدام.',
                'بيستخدم في تبسيط الاستعلامات الكبيرة وفي الصلاحيات: تدّي صلاحية على view مش على الجدول.',
                '`SHOW FULL TABLES WHERE TABLE_TYPE = \'VIEW\';` بيوريك الـ views.',
                'الـ view البسيط (من جدول واحد من غير تجميع) ينفع تعدّل فيه بـ UPDATE.'
            ] },
            { t: 'h', x: '٧. ترتيب التنفيذ الحقيقي للاستعلام' },
            { t: 'table', head: ['الترتيب', 'الخطوة'], rows: [
                ['١', '`FROM` و الـ JOINs - تحديد الجداول والربط'],
                ['٢', '`WHERE` - فلترة الصفوف'],
                ['٣', '`GROUP BY` - التجميع'],
                ['٤', '`HAVING` - فلترة المجموعات'],
                ['٥', '`SELECT` - اختيار الأعمدة والحساب'],
                ['٦', '`DISTINCT`'],
                ['٧', '`ORDER BY`'],
                ['٨', '`LIMIT`']
            ] },
            { t: 'note', tone: 'info', title: 'ليه ده مهم', x: 'عشان تعرف تحط الشرط فين: شرط على صف واحد في `WHERE`، شرط على مجموع في `HAVING`، ولو استخدمت alias في `WHERE` هيفشل لأن `SELECT` بيتنفذ بعدها.' },
            { t: 'h', x: '٨. المرجع السريع' },
            { t: 'code', x: "-- DDL\nCREATE DATABASE db;   USE db;   DROP DATABASE db;\nCREATE TABLE t (...);   ALTER TABLE t ADD/MODIFY/DROP ...;   DROP TABLE t;   TRUNCATE TABLE t;\nCREATE INDEX i ON t(col);   CREATE VIEW v AS SELECT ...;\n\n-- DML\nINSERT INTO t (a,b) VALUES (1,2);\nUPDATE t SET a = 5 WHERE id = 1;\nDELETE FROM t WHERE id = 1;\n\n-- DQL\nSELECT DISTINCT col, COUNT(*) AS n\nFROM t JOIN t2 ON t.id = t2.tid\nWHERE cond AND cond2\nGROUP BY col\nHAVING COUNT(*) > 1\nORDER BY n DESC\nLIMIT 10;\n\n-- تأكيد\nSHOW DATABASES;  SHOW TABLES;  DESCRIBE t;  SHOW CREATE TABLE t;\nEXPLAIN SELECT ...;" },
            { t: 'h', x: '٩. عشر أخطاء بتتكرر في العملي' },
            { t: 'ul', items: [
                'نسيان `;` أو زيادة فاصلة قبل `)` ← خطأ 1064.',
                '`WHERE salary = NULL` بدل `IS NULL` - النتيجة دايمًا فاضية.',
                '`UPDATE` أو `DELETE` من غير `WHERE` - بيمسح الجدول كله.',
                '`COUNT(*)` بدل `COUNT(col)` مع LEFT JOIN - بيعد الصفوف الفاضية.',
                'شرط التجميع في `WHERE` بدل `HAVING`.',
                '`GROUP BY` ناقص عمود موجود في `SELECT` (في MySQL القديمة كان بيعدي، في 8 مع ONLY_FULL_GROUP_BY بيرفض).',
                '`NOT IN` مع NULL - بيرجّع صفر صفوف.',
                'FOREIGN KEY بنوع مختلف عن الأب ← 1215.',
                '`INSERT` بقيمة موجودة في UNIQUE ← 1062.',
                'الخلط بين `=` و `==` (في SQL التساوي دايمًا `=`).'
            ] }
        ],
        questions: [
            { q: 'اعرض الموظفين اللي مرتبهم أكبر من متوسط مرتبات قسمهم.', a: 'Correlated subquery: السؤال الداخلي بيشاور على alias الخارجي.', code: 'SELECT e.emp_name, e.salary, e.dept_id\nFROM employees e\nWHERE e.salary > (\n  SELECT AVG(x.salary) FROM employees x WHERE x.dept_id = e.dept_id\n);' },
            { q: 'اعرض الأقسام اللي فيها موظفين على الأقل.', a: 'EXISTS أسرع من IN هنا لأنه بيقف عند أول صف.', code: 'SELECT d.dept_name\nFROM departments d\nWHERE EXISTS (SELECT 1 FROM employees e WHERE e.dept_id = d.dept_id);' },
            { q: 'اعرض الموظفين اللي مرتبهم أعلى من كل موظفين قسم ٣٠.', a: 'أكبر من ALL.', code: 'SELECT emp_name, salary FROM employees\nWHERE salary > ALL (SELECT salary FROM employees WHERE dept_id = 30);' },
            { q: 'اعرض الموظف اللي مرتبه أعلى من المتوسط العام، مع المتوسط جنبه.', a: 'subquery في SELECT بترجّع قيمة واحدة.', code: 'SELECT emp_name, salary, (SELECT AVG(salary) FROM employees) AS avg_all\nFROM employees\nWHERE salary > (SELECT AVG(salary) FROM employees);' },
            { q: 'اعمل view اسمه v_high_paid فيه الموظفين اللي مرتبهم فوق ١٠٠٠٠.', a: 'CREATE VIEW، وبعدها تتعامل معاه كأنه جدول.', code: 'CREATE VIEW v_high_paid AS\nSELECT emp_name, salary, dept_id FROM employees WHERE salary > 10000;\n\nSELECT * FROM v_high_paid;' },
            { q: 'إيه الفرق بين View و Table؟', a: 'الجدول بيخزّن بيانات فعلاً على الديسك. الـ view استعلام محفوظ بيتنفذ كل مرة، فبيتعرض دايمًا أحدث بيانات، ومش بياخد مساحة تخزين.' },
            { q: 'ليه `WHERE COUNT(*) > 1` بيفشل؟', a: 'لأن `WHERE` بيتنفذ قبل التجميع، والدوال التجميعية بتتحسب بعد `GROUP BY`. الصح `HAVING COUNT(*) > 1`.' },
            { q: 'اعرض أسماء الأقسام ومتوسط مرتباتها، بس الأقسام اللي متوسطها فوق ٦٠٠٠.', a: 'GROUP BY + HAVING.', code: 'SELECT dept_id, AVG(salary) AS avg_sal\nFROM employees\nGROUP BY dept_id\nHAVING AVG(salary) > 6000;' },
            { q: 'اعرض الطلبة اللي مسجلين في كورس واحد على الأقل باستخدام EXISTS.', a: 'EXISTS مع جدول التسجيل.', code: 'SELECT s.name\nFROM students s\nWHERE EXISTS (SELECT 1 FROM enrollments en WHERE en.student_id = s.student_id);' },
            { q: 'إزاي تمسح view؟ وإزاي تعدّل تعريفه؟', a: '`DROP VIEW name;` للمسح، و`CREATE OR REPLACE VIEW name AS ...` للتعديل من غير ما تمسحه.' },
            { q: 'اكتب استعلام واحد يجيب اسم القسم وعدد الموظفين ومتوسط المرتب لأعلى ٣ أقسام بعدد الموظفين.', a: 'كل عناصر الاستعلام الكامل: JOIN و GROUP BY و ORDER BY و LIMIT.', code: 'SELECT d.dept_name, COUNT(e.emp_id) AS n, ROUND(AVG(e.salary),2) AS avg_sal\nFROM departments d\nJOIN employees e ON d.dept_id = e.dept_id\nGROUP BY d.dept_name\nORDER BY n DESC\nLIMIT 3;' }
        ],
        sources: 'المبني عليه: عملي الـ Sub Query و Views في مادة Database، مع مرجع سريع لكل أوامر الـ SQL اللي في المنهج بصيغة MySQL 8.',
        prev: 'db-sql-joins2',
        next: 'db-ch2-l1'
    };

    var db = null;
    (SITE.subjects || []).forEach(function (s) { if (s.id === 'database') { db = s; } });
    if (!db) { return; }
    var ch = null;
    (db.chapters || []).forEach(function (c) { if (c.id === 'sql') { ch = c; } });
    if (!ch) { return; }
    ch.lessons.push({ id: 'db-sql-adv', title: LESSONS['db-sql-adv'].title, sub: LESSONS['db-sql-adv'].sub, ready: true });
})();
