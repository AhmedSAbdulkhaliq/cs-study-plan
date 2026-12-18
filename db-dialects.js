/* Dialect tags for the Database SQL drills: 'oracle' | 'mysql' | 'both'.
   Matched by the first characters of the question text, so appending new items never shifts a tag.
   Generated from the item syntax: Oracle-only functions/operators vs MySQL-only ones; 'both' = identical syntax. */
(function () {
    var MAP = {
        'db-sql-l1': [
            ["[P1-1] There are four coding errors in this stat", 'both'],
            ["[P1-2] Display the last name concatenated with t", 'oracle'],
            ["[P1-3] The HR department wants a query to displa", 'both'],
            ["[P1-4] Create a query that displays all the data", 'oracle'],
            ["[P2-1] Display the last name and salary of emplo", 'both'],
            ["[P2-2] Display the last name and department id f", 'both'],
            ["[P2-3] Display the last name and salary for any ", 'both'],
            ["[P2-4] Display the last name, job ID and start d", 'both'],
            ["[P2-5] Display the last name and department numb", 'both'],
            ["[P2-6] Display the last name and salary of emplo", 'both'],
            ["[P2-7] Display the last name and hire date for a", 'oracle'],
            ["[P2-8] Display the last name of all employees wh", 'both'],
            ["[P2-9] Display the last name, salary and commiss", 'both'],
            ["[P2-10] Display the last name, salary and commis", 'both'],
            ["[P2-11] Display all employee last names in which", 'both'],
            ["[P2-12] Display the last name, job id and salary", 'both'],
            ["[Quiz 1-1] Determine the structure of the DEPART", 'both'],
            ["[Quiz 1-2] Display the first name concatenated w", 'oracle'],
            ["[Quiz 1-3] Display the department id concatenate", 'oracle'],
            ["[Quiz 2-1] Create a report showing department id", 'both'],
            ["[Quiz 2-2] Display all department names that con", 'both'],
            ["[Quiz 2-3] Display country id, country name and ", 'both'],
        ],
        'db-sql-l2': [
            ["[P3-1] Write a query to display the current date", 'oracle'],
            ["[P3-2] Display the last name (first letter upper", 'oracle'],
            ["[P3-3] Display last name and salary, formatting ", 'both'],
            ["[P3-4] Display the last name and the number of m", 'oracle'],
            ["[P3-5] Display employee number, last name, salar", 'both'],
            ["[P3-6] Produce for each employee: \"<last name> e", 'oracle'],
            ["[P3-7] Extract the YEAR from HIRE_DATE for emplo", 'oracle'],
            ["[P3-8] Display yesterday's and tomorrow's date, ", 'oracle'],
            ["[P3-9] Display the employees whose first name le", 'both'],
            ["[P5-2] Find the highest, lowest, sum and average", 'both'],
            ["[P5-3] Display the minimum, maximum, sum and ave", 'both'],
            ["[P5-4] Determine the number of managers without ", 'both'],
            ["[P5-5] Display the manager id and the salary of ", 'both'],
            ["[P5-6] Display the job ID and highest salary for", 'both'],
            ["[P5-7] Display the job ID and the sum of salarie", 'both'],
            ["[Quiz 3-Q1] Calculate the total salary for each ", 'both'],
            ["[Quiz 3-Q2] List the number of employees in each", 'both'],
            ["[Quiz 3-Q3] Find the total number of employees, ", 'both'],
        ],
        'db-sql-l3': [
            ["[P6-1] Display last name, department id and depa", 'both'],
            ["[P6-2] Produce the addresses of all departments ", 'both'],
            ["[P6-3] Display last name, job id, department id ", 'both'],
            ["[P6-4] Display each employee's last name and id ", 'both'],
            ["[P6-5] Modify the previous query to display all ", 'both'],
            ["[P6-6] Display last name, job title, department ", 'both'],
            ["[P7-1] Display last name and hire date of any em", 'both'],
            ["[P7-2] Display employee number, last name and sa", 'both'],
            ["[P7-3] Display employee number and last name of ", 'both'],
            ["[P7-4] Display last name, department number and ", 'both'],
            ["[P7-5] Display last name and salary of every emp", 'both'],
            ["[P7-6] Display employee number, last name and sa", 'both'],
            ["[P7-7] Display the name and hire date of any emp", 'both'],
        ],
        'db-ch2-l3': [
            ["[P9-1] Create a MY_DEPARTMENT table as a copy of", 'both'],
            ["[P9-2] Insert a row into MY_DEPARTMENT, confirm ", 'both'],
            ["[P9-3] Change the name of department_id 50 to 'I", 'both'],
            ["[P9-4] Delete all rows from MY_DEPARTMENT, confi", 'both'],
            ["[P9-5] At the end of the practice, drop the tabl", 'both'],
            ["[P10-1] Create the DEPT table from a table-insta", 'oracle'],
            ["[P10-2] Create EMPLOYEES2 from the structure of ", 'both'],
            ["[P11-1] Create a view EMPLOYEES_VU over employee", 'both'],
            ["[P11-2] Using EMPLOYEES_VU, display all employee", 'both'],
            ["[P11-3] Create a view DEPT50 with employee numbe", 'both'],
            ["[P11-4] Create a sequence DEPT_ID_SEQ starting a", 'oracle'],
            ["[P11-5] Create a non-unique index on the NAME co", 'oracle'],
            ["[Quiz 4] After CREATE TABLE my_countries AS SELE", 'both'],
            ["[Quiz 5-1] Create the LOC2 table: LOCATION_ID pr", 'oracle'],
            ["[Quiz 5-2] Populate LOC2 with data from LOCATION", 'both'],
            ["[Quiz 5-3] Create the DEPT table and insert rows", 'oracle'],
            ["[Quiz 5-4] Modify DEPT so LOCATION_ID becomes a ", 'both'],
        ],
        'db-sql-adv': [
            ["[DBPRAC-V2-1] Version 2 - س1: اعرض employee id و", 'both'],
            ["[DBPRAC-V3-1] Version 3 - س1: اعرض last name وde", 'both'],
            ["[DBPRAC-V7-1] Version 7 - س1: اعرض employee id و", 'both'],
            ["[DBPRAC-V1-1] Version 1 - س1: اعرض employee id و", 'both'],
            ["[DBPRAC-V3-2] Version 3 - س2: اعمل جدول DEPT_1 ب", 'oracle'],
            ["[DBPRAC-V2-2] Version 2 - س2: أدخل الصف ده في جد", 'oracle'],
            ["[DBPRAC-V7-2] Version 7 - س2: اعمل جدول DEPT_2 ب", 'oracle'],
            ["[DBPRAC-V1-2] Version 1 - س2: اعمل جدول EMP_1 بأ", 'oracle'],
        ],
        'db-sql-dml': [
            ["[DBPRAC-V5-1] الموديل غير المرقّم - س1: اعرض emp", 'both'],
            ["[DBPRAC-V5-2] الموديل غير المرقّم - س2: غيّر قسم", 'both'],
        ],
    };
    if (typeof EXAM_QUESTIONS === 'undefined') return;
    Object.keys(MAP).forEach(function (lid) {
        (EXAM_QUESTIONS[lid] || []).forEach(function (it) {
            var s = String(it.q || '').trim();
            for (var i = 0; i < MAP[lid].length; i++) {
                if (s.indexOf(MAP[lid][i][0]) === 0) { it.d = MAP[lid][i][1]; return; }
            }
        });
    });
})();

/* Practical-section note: which dialect each part of the Database practical runs on. */
(function () {
    var CH_NOTE = "الشرح هنا مكتوب MySQL (زي Workbench)، وتمارين شيتات الكلية مكتوبة Oracle — وكل سؤال مكتوب جنبه هو لأي بيئة.";
    if (typeof SITE !== 'undefined') {
        SITE.subjects.forEach(function (s) {
            (s.chapters || []).forEach(function (c) {
                if (s.id === 'database' && c.id === 'sql') c.note = CH_NOTE;
            });
        });
    }
    var blocks = [
        { t: 'note', tone: 'info', title: "أوراكل ولا MySQL؟", x: "العملي بتاعك على **MySQL 8** في Workbench، والدروس دي مكتوبة MySQL عشان تشغلها هناك على طول. لكن تمارين شيتات الكلية (Practice 1 لحد 11) مكتوبة بديالكت **Oracle** على الـ **HR schema** — جداول employees و departments و locations — ودي مش موجودة في MySQL عندك." },
        { t: 'ul', items: [
            "**أوراكل**: السؤال فيه حاجة MySQL مش بتعرفها زي \`||\` للـ concatenation، أو \`NVL\`، \`TO_CHAR\`، \`SYSDATE\`، \`DUAL\`، \`NEXTVAL\`. شغّله في **Oracle 11g XE** اللي عندك.",
            "**أوراكل · SQL عادي**: الـ syntax نفسه عادي، بس بيقرأ من جداول HR، فبرضه شغّله في Oracle. لو الـ HR schema مش متسطّبة في الـ XE، سكريبت \`hr_main.sql\` اللي بييجي مع أوراكل بيعملها.",
            "**MySQL**: يشتغل في Workbench زي ما هو من غير أي تعديل.",
            "مفيش ورقة من الورق بتقول الامتحان بيشتغل على أنهي DBMS — مكتوب فيها SQL وخلاص. اللي بنعرفه إن شيتات الكلية Oracle-style واللاب MySQL، فلو الدكتور قال في المحاضرة يبقى كلامه هو اللي يمشي."
        ] }
    ];
    if (typeof LESSONS !== 'undefined' && LESSONS['db-sql-ddl'] && LESSONS['db-sql-ddl'].blocks) {
        LESSONS['db-sql-ddl'].blocks.splice(1, 0, blocks[0], blocks[1]);
    }
})();
