/* DB practical SQL drills from the college's Practice sheets 3, 5, 6 and 7 (Oracle HR schema). Answers are ours, from the sheets. */
(function () {
    var S = 'تمارين SQL العملية (شيتات Practice 3 و5 و6 و7 - Oracle HR)';
    function add(lid, arr) {
        arr.forEach(function (e) { e.src = S; e.mine = true; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    }

    add('db-sql-l2', [
        { q: '[P3-1] Write a query to display the current date, labelled Date.',
          a: 'SELECT SYSDATE "Date" FROM dual;\nفي Oracle بنقرأ من جدول وهمي اسمه **dual**، و SYSDATE بيرجع تاريخ ووقت السيرفر.' },
        { q: '[P3-2] Display the last name (first letter uppercase, rest lowercase) and the length of the last name for employees whose name starts with J, A or M. Label the columns, and sort by last name.',
          a: 'SELECT INITCAP(last_name) "Name", LENGTH(last_name) "Length"\nFROM employees\nWHERE last_name LIKE \'J%\' OR last_name LIKE \'A%\' OR last_name LIKE \'M%\'  -- أو: REGEXP_LIKE(last_name, \'^[JAM]\')\nORDER BY last_name;\n**INITCAP** بيكبّر أول حرف من كل كلمة، **LENGTH** بيرجع عدد الحروف.' },
        { q: '[P3-3] Display last name and salary, formatting the salary to 15 characters long, left-padded with the $ symbol. Label the column SALARY.',
          a: 'SELECT last_name, LPAD(salary, 15, \'$\') "SALARY"\nFROM employees;\n**LPAD(العمود، الطول، الحشو)** بتحط $ على الشمال لحد ما الطول يبقى 15 (و RPAD بتحط على اليمين).' },
        { q: '[P3-4] Display the last name and the number of months between today and the hire date, labelled MONTHS_WORKED, ordered by it, rounded to the nearest whole number.',
          a: 'SELECT last_name, ROUND(MONTHS_BETWEEN(SYSDATE, hire_date), 0) MONTHS_WORKED\nFROM employees\nORDER BY 2;\n**ORDER BY 2** معناها رتّب بالعمود التاني في الـ SELECT. (الناتج بيتغير كل يوم لأن SYSDATE بيتحرك.)' },
        { q: '[P3-5] Display employee number, last name, salary, and the salary increased by 15.5% as a whole number, labelled "New Salary".',
          a: 'SELECT employee_id, last_name, salary, ROUND(salary * 1.155, 0) "New Salary"\nFROM employees;\n(الشيت كتبها salary + salary*15.5/100 — نفس الحاجة.)' },
        { q: '[P3-6] Produce for each employee: "<last name> earns <salary> monthly but wants <3 times salary>", labelled Dream Salaries.',
          a: 'SELECT last_name || \' earns \' || salary || \' monthly but wants \' || salary * 3 "Dream Salaries"\nFROM employees;\nخد بالك: الـ concatenation بتحوّل الرقم لنص تلقائيًا في Oracle.' },
        { q: '[P3-7] Extract the YEAR from HIRE_DATE for employees who work in department 80.',
          a: 'SELECT last_name, EXTRACT(YEAR FROM hire_date)\nFROM employees\nWHERE department_id = 80;\nبديل قديم: TO_CHAR(hire_date, \'YYYY\').' },
        { q: '[P3-8] Display yesterday\'s and tomorrow\'s date, and display the days between 1 January and 31 December 2020.',
          a: 'SELECT SYSDATE - 1 "Yesterday", SYSDATE + 1 "Tomorrow" FROM dual;\nSELECT ROUND(MONTHS_BETWEEN(\'31-DEC-2020\', \'01-JAN-2020\') * 30.5) AS DAYS FROM dual;\nفي Oracle التاريخ بيتجمع ويتطرح كأيام، والفرق بين تاريخين ممكن يتحسب بـ MONTHS_BETWEEN × 30.5.' },
        { q: '[P3-9] Display the employees whose first name length is ≥ 10 and phone number length ≤ 20; and display first and last name for employees whose last name is King regardless of capitalisation.',
          a: 'SELECT * FROM employees\nWHERE LENGTH(first_name) >= 10 AND LENGTH(phone_number) <= 20;\n\nSELECT first_name, last_name FROM employees\nWHERE LOWER(last_name) = LOWER(\'King\');\nالتاني هو الـ **case-insensitive search**: بنوحّد الحالتين بـ LOWER (أو UPPER) على الطرفين.' }
    ]);

    add('db-sql-l2', [
        { q: '[P5-1] True or False: (1) Group functions work across many rows to produce one result per group. (2) Group functions include nulls in calculations. (3) The WHERE clause restricts rows prior to inclusion in a group calculation.',
          a: '(1) **True** — ده تعريف الـ group function (بتشتغل على مجموعة صفوف وترجع قيمة واحدة لكل مجموعة).\n(2) **False** — الـ group functions **بتتجاهل** الـ NULL، إلا COUNT(*) اللي بيعد الصفوف كلها. عشان كده بنستخدم NVL لو عايزين نحسبها.\n(3) **True** — الـ WHERE بيفلتر الصفوف **قبل** التجميع، والـ HAVING بيفلتر المجموعات **بعد** التجميع.' },
        { q: '[P5-2] Find the highest, lowest, sum and average salary of all employees, rounded to the nearest whole number, labelled Maximum, Minimum, Sum, Average.',
          a: 'SELECT ROUND(MAX(salary),0) "Maximum", ROUND(MIN(salary),0) "Minimum",\n       ROUND(SUM(salary),0) "Sum", ROUND(AVG(salary),0) "Average"\nFROM employees;' },
        { q: '[P5-3] Display the minimum, maximum, sum and average salary for each job type, and the number of people with the same job.',
          a: 'SELECT job_id, ROUND(MAX(salary),0) "Maximum", ROUND(MIN(salary),0) "Minimum",\n       ROUND(SUM(salary),0) "Sum", ROUND(AVG(salary),0) "Average", COUNT(*) "Count"\nFROM employees\nGROUP BY job_id;\nقاعدة ذهبية: أي عمود في الـ SELECT مش جوه دالة تجميع **لازم** يكون في GROUP BY.' },
        { q: '[P5-4] Determine the number of managers without listing them, labelled "Number of Managers", and find the difference between the highest and lowest salaries labelled DIFFERENCE.',
          a: 'SELECT COUNT(DISTINCT manager_id) "Number of Managers" FROM employees;\nSELECT MAX(salary) - MIN(salary) DIFFERENCE FROM employees;\nلاحظ **DISTINCT** جوه COUNT: من غيرها هتعد صفوف الموظفين اللي ليهم مدير، مش عدد المديرين المختلفين.' },
        { q: '[P5-5] Display the manager id and the salary of the lowest-paid employee for that manager. Exclude anyone whose manager is unknown, exclude groups where the minimum salary is $6,000 or less, and sort descending by salary.',
          a: 'SELECT manager_id, MIN(salary)\nFROM employees\nWHERE manager_id IS NOT NULL\nGROUP BY manager_id\nHAVING MIN(salary) > 6000\nORDER BY 2 DESC;\nالـ **HAVING** هنا هو الفلتر على المجموعة (مش WHERE) — ده أكتر سؤال بيتلخبط فيه الناس.' },
        { q: '[P5-6] Display the job ID and highest salary for jobs where the highest salary is between $10,000 and $25,000.',
          a: 'SELECT job_id, MAX(salary)\nFROM employees\nGROUP BY job_id\nHAVING MAX(salary) >= 10000 AND MAX(salary) <= 25000;' },
        { q: '[P5-7] Display the job ID and the sum of salaries for each job, for employees who have a manager, sorted ascending.',
          a: 'SELECT job_id, SUM(salary)\nFROM employees\nWHERE manager_id IS NOT NULL\nGROUP BY job_id\nORDER BY 2;' }
    ]);

    add('db-sql-l3', [
        { q: '[P6-1] Display last name, department id and department name for all employees.',
          a: 'SELECT e.last_name, d.department_id, d.department_name\nFROM employees e JOIN departments d ON e.department_id = d.department_id;\nلازم نكتب الـ join condition، وإلا هيحصل **Cartesian product**.' },
        { q: '[P6-2] Produce the addresses of all departments using LOCATIONS and COUNTRIES, showing location id, street address, city, state/province and country, with a NATURAL JOIN.',
          a: 'SELECT location_id, street_address, city, state_province, country_name\nFROM locations NATURAL JOIN countries;\n**NATURAL JOIN** بيوصّل تلقائيًا على كل الأعمدة اللي بنفس الاسم (هنا country_id)، فمفيش ON. خد بالك: لو فيه عمود تاني بنفس الاسم هيوصّل عليه كمان.' },
        { q: '[P6-3] Display last name, job id, department id and department name for all employees who work in Toronto.',
          a: 'SELECT e.last_name, e.job_id, d.department_id, d.department_name\nFROM employees e\nJOIN departments d ON e.department_id = d.department_id\nJOIN locations l ON d.location_id = l.location_id\nWHERE LOWER(l.city) = \'toronto\';\nتلات جداول = اتنين join.' },
        { q: '[P6-4] Display each employee\'s last name and id along with their manager\'s last name and id, labelled Employee, Emp#, Manager, Mgr#.',
          a: 'SELECT w.last_name "Employee", w.employee_id "EMP#",\n       m.last_name "Manager", m.employee_id "Mgr#"\nFROM employees w JOIN employees m ON w.manager_id = m.employee_id;\nده **self join**: نفس الجدول بدورين (w = العامل، m = المدير).' },
        { q: '[P6-5] Modify the previous query to display all employees including King, who has no manager, ordered by employee number.',
          a: 'SELECT e.last_name "Employee", e.employee_id "EMP#",\n       m.last_name "Manager", m.employee_id "Mgr#"\nFROM employees e LEFT OUTER JOIN employees m ON e.manager_id = m.employee_id\nORDER BY e.employee_id;\nالـ **LEFT OUTER JOIN** بيحفظ صفوف الجدول الشمال (كل الموظفين) حتى لو مفيش مدير، والـ NULL بيظهر في أعمدة المدير.' },
        { q: '[P6-6] Display last name, job title, department name and salary for all employees (tables EMPLOYEES, JOBS, DEPARTMENTS).',
          a: 'SELECT e.last_name, j.job_title, d.department_name, e.salary\nFROM employees e\nJOIN departments d ON e.department_id = d.department_id\nJOIN jobs j ON e.job_id = j.job_id;\n(وقبلها الشيت بيطلب DESC jobs للتعرف على الأعمدة — بنشوف structure الجدول قبل ما نكتب الـ join.)' }
    ]);

    add('db-sql-l3', [
        { q: '[P7-1] Display last name and hire date of any employee in the same department as Zlotkey (excluding Zlotkey).',
          a: 'SELECT last_name, hire_date\nFROM employees\nWHERE department_id = (SELECT department_id FROM employees WHERE last_name = \'Zlotkey\')\n  AND last_name <> \'Zlotkey\';\nملاحظة: ورقة الحل عندها الشرط مكتوب على Vollman — نفس الفكرة، المهم إنك تستثني صاحب الاسم نفسه.' },
        { q: '[P7-2] Display employee number, last name and salary of all employees who earn more than the average salary, sorted ascending by salary.',
          a: 'SELECT employee_id, last_name, salary\nFROM employees\nWHERE salary > (SELECT AVG(salary) FROM employees)\nORDER BY salary;\nالـ subquery هنا بيرجع **قيمة واحدة** (scalar)، فمقارنة عادية بـ >.' },
        { q: '[P7-3] Display employee number and last name of all employees who work in a department with any employee whose last name contains a "u".',
          a: 'SELECT employee_id, last_name\nFROM employees\nWHERE department_id IN (SELECT department_id FROM employees WHERE last_name LIKE \'%u%\');\nالـ subquery بيرجع **أكثر من قيمة**، فبنستخدم IN (أو = ANY) مش =.' },
        { q: '[P7-4] Display last name, department number and job ID of all employees whose department location id is 1700.',
          a: 'SELECT last_name, department_id, job_id\nFROM employees\nWHERE department_id IN (SELECT department_id FROM departments WHERE location_id = 1700);' },
        { q: '[P7-5] Display last name and salary of every employee who reports to King; and display department number, last name and job ID for every employee in the Executive department.',
          a: 'SELECT last_name, salary\nFROM employees\nWHERE manager_id IN (SELECT employee_id FROM employees WHERE last_name = \'King\');\n\nSELECT department_id, last_name, job_id\nFROM employees\nWHERE department_id IN (SELECT department_id FROM departments WHERE department_name = \'Executive\');' },
        { q: '[P7-6] Display employee number, last name and salary of all employees who earn more than the average salary AND work in a department with any employee whose last name contains a "u".',
          a: 'SELECT employee_id, last_name, salary\nFROM employees\nWHERE salary > (SELECT AVG(salary) FROM employees)\n  AND department_id IN (SELECT department_id FROM employees WHERE last_name LIKE \'%u%\');\nده سؤال "التجميع بين شرطين": واحد scalar subquery وواحد multi-row subquery — وده أكتر سؤال بيفصل الشاطر.' },
        { q: '[P7-7] Display the name and hire date of any employee hired after Davies.',
          a: 'SELECT last_name, hire_date\nFROM employees\nWHERE hire_date > (SELECT hire_date FROM employees WHERE last_name = \'Davies\');\n(ورقة الحل كتبت Neena بدل Davies — نفس المنطق: subquery بيرجع تاريخ واحد وبنقارن بيه.)' }
    ]);
})();
