/* Database Practical Exam 2024 - versions 1, 2, 3, 7 and the unnumbered sheet. Answers are ours. */
(function () {
    var S = 'عملي Database 2024 - موديلات الامتحان (حل بإعدادنا)';
    function add(lid, arr) {
        arr.forEach(function (e) { e.src = S; e.mine = true; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    }

    add('db-sql-adv', [
        { q: '[DBPRAC-V2-1] Version 2 - س1: اعرض employee id وlast name وsalary لكل الموظفين اللي بياخدوا أكتر من متوسط الرواتب.',
          a: '```sql\nSELECT employee_id, last_name, salary\nFROM employees\nWHERE salary > (SELECT AVG(salary) FROM employees);\n```\nالنقطة المهمة: **مينفعش** تكتب `WHERE salary > AVG(salary)` — الـaggregate مش مسموح في WHERE. لازم **subquery** بترجّع قيمة واحدة (scalar subquery) تتقارن بيها. ولو حاولت `GROUP BY` هتغلط لأنك بتقارن كل صف بمتوسط الجدول كله.' },
        { q: '[DBPRAC-V3-1] Version 3 - س1: اعرض last name وdepartment number وjob id لكل الموظفين اللي location id بتاع قسمهم = 1700.',
          a: '```sql\nSELECT e.last_name, e.department_id, e.job_id\nFROM employees e\nJOIN departments d ON e.department_id = d.department_id\nWHERE d.location_id = 1700;\n```\nالـlocation موجود في جدول `departments` مش في `employees`، فمحتاج **join**. وبديل بـsubquery:\n```sql\nSELECT last_name, department_id, job_id\nFROM employees\nWHERE department_id IN (SELECT department_id FROM departments WHERE location_id = 1700);\n```' },
        { q: '[DBPRAC-V7-1] Version 7 - س1: اعرض employee id وlast name لكل الموظفين اللي بيشتغلوا في قسم فيه موظف اسم عيلته "Taylor".',
          a: '```sql\nSELECT employee_id, last_name\nFROM employees\nWHERE department_id IN (\n    SELECT department_id FROM employees WHERE last_name = \'Taylor\'\n);\n```\nده **semi-join** بـsubquery: بنجيب أقسام Taylor الأول، وبعدين كل موظفين الأقسام دي. **خد بالك** إن شرط `last_name = Taylor` بيتملى على الـsubquery بس، فـTaylor نفسه بيظهر في النتيجة لأن قسمه داخل في القائمة.' },
        { q: '[DBPRAC-V1-1] Version 1 - س1: اعرض employee id وlast name لكل الموظفين اللي بيشتغلوا في قسم فيه أي موظف اسم عيلته فيها حرف "u".',
          a: '```sql\nSELECT employee_id, last_name\nFROM employees\nWHERE department_id IN (\n    SELECT department_id FROM employees WHERE last_name LIKE \'%u%\'\n);\n```\nالفرق عن نسخة Taylor: هنا بنستخدم **LIKE** مع wildcards `%u%` (أي حاجة قبل وبعد الحرف). و`%` = أي عدد حروف، و`_` = حرف واحد.' },
        { q: '[DBPRAC-V3-2] Version 3 - س2: اعمل جدول DEPT_1 بناءً على الـtable instance: العمود ID نوعه NUMBER(7) وهو primary key، والعمود NAME نوعه VARCHAR2(25).',
          a: '```sql\nCREATE TABLE dept_1 (\n    id    NUMBER(7) PRIMARY KEY,\n    name  VARCHAR2(25)\n);\n```\nفي الـtable instance: Key Type بتاع ID = Primary key، Length = 7، وNAME = VARCHAR2 طوله 25. لو حبيت تسمّي الـconstraint: `CONSTRAINT dept_1_pk PRIMARY KEY (id)`.' },
        { q: '[DBPRAC-V2-2] Version 2 - س2: أدخل الصف ده في جدول EMPLOYEES: (99999, Taylor, DTAYLOR, 07-JUN-99, ST_CLERK, 5000, 50).',
          a: '```sql\nINSERT INTO employees\n    (employee_id, last_name, email, hire_date, job_id, salary, department_id)\nVALUES\n    (99999, \'Taylor\', \'DTAYLOR\', \'07-JUN-99\', \'ST_CLERK\', 5000, 50);\n```\nلاحظ: النصوص والتاريخ بين علامات تنصيص، والأرقام من غيرها. والتاريخ بصيغة `DD-MON-YY` بيتفسّر حسب `NLS_DATE_FORMAT` — الأضمن `TO_DATE(\'07-JUN-1999\',\'DD-MON-YYYY\')`.' },
        { q: '[DBPRAC-V7-2] Version 7 - س2: اعمل جدول DEPT_2 بعمودين: Dept_Id primary key وDept_Name not null.',
          a: '```sql\nCREATE TABLE dept_2 (\n    dept_id   NUMBER PRIMARY KEY,\n    dept_name VARCHAR2(30) NOT NULL\n);\n```\nالـNOT NULL قيد على العمود نفسه (column constraint)، والـPRIMARY KEY بيفرض NOT NULL + UNIQUE تلقائيًا. لاحظ إن اسم العمود فيه underscore فمينفعش مسافة.' },
        { q: '[DBPRAC-V1-2] Version 1 - س2: اعمل جدول EMP_1 بأعمدة (ID, LAST_NAME, SALARY).',
          a: '```sql\nCREATE TABLE emp_1 (\n    id        NUMBER(6) PRIMARY KEY,\n    last_name VARCHAR2(25),\n    salary    NUMBER(8,2)\n);\n```\n`NUMBER(8,2)` = 8 خانات منهم 2 بعد العلامة العشرية. ولو المطلوب نسخة من بيانات موجودة:\n```sql\nCREATE TABLE emp_1 AS SELECT employee_id AS id, last_name, salary FROM employees WHERE 1=2;\n```\n(`WHERE 1=2` بينسخ **الهيكل** من غير صفوف.)' }
    ]);

    add('db-sql-dml', [
        { q: '[DBPRAC-V5-1] الموديل غير المرقّم - س1: اعرض employee id وlast name وsalary لكل موظف راتبه **مش** في المدى من 5000 لـ12000.',
          a: '```sql\nSELECT employee_id, last_name, salary\nFROM employees\nWHERE salary NOT BETWEEN 5000 AND 12000;\n```\nالـ`BETWEEN` **شامل** الطرفين، فـ`NOT BETWEEN` بيستبعد 5000 و12000 نفسهم كمان. ولو كتبت `salary < 5000 OR salary > 12000` هتطلع نفس النتيجة. **خد بالك** من NULL: أي موظف راتبه NULL مش هيدخل في النتيجة.' },
        { q: '[DBPRAC-V5-2] الموديل غير المرقّم - س2: غيّر قسم كل الموظفين اللي في القسم رقم 110 للقسم اللي اسمه "Public Relations".',
          a: '```sql\nUPDATE employees\nSET department_id = (SELECT department_id FROM departments WHERE department_name = \'Public Relations\')\nWHERE department_id = 110;\n```\nترتيب التنفيذ المهم: الـ**subquery** بتتحسب الأول عشان تجيب رقم القسم، وبعدين الـUPDATE يشتغل. لو القسم مش موجود هترجع NULL وده هيفشل بسبب قيد الـFK — فالأضمن تتأكد الأول بـSELECT.' }
    ]);
})();
