/* DB practical SQL drills from the college's Practice sheets 1 and 2 (Oracle HR schema). Answers are ours. */
(function () {
    var S = 'تمارين SQL العملية (شيتات Practice 1 و2 - Oracle HR)';
    function add(lid, arr) {
        arr.forEach(function (e) { e.src = S; e.mine = true; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    }

    add('db-sql-l1', [
        { q: '[P1-1] There are four coding errors in this statement — find them:\nSELECT employee_id, last_name sal x 12 ANNUAL SALARY FROM employees;',
          a: 'الأربع أخطاء:\n1) **sal** مش اسم العمود — الاسم الصح **salary**.\n2) **x** مش علامة ضرب في SQL — لازم **\\***.\n3) **ANNUAL SALARY** فيه مسافة، فلازم يبقى بين علامتي تنصيص: **"ANNUAL SALARY"** وإلا SQL هيفتكرها كلمتين.\n4) لازم فاصلة بين العمود والـ alias: `salary * 12 "ANNUAL SALARY"`.\n**الشكل الصح**:\nSELECT employee_id, last_name, salary * 12 "ANNUAL SALARY" FROM employees;' },
        { q: '[P1-2] Display the last name concatenated with the job ID (separated by a comma and a space), and name the column "Employee and Title", from the employees table.',
          a: 'SELECT last_name || \', \' || job_id "Employee and Title"\nFROM employees;\n(`||` هو الـ concatenation في Oracle، والـ alias بين علامتي تنصيص لأنه فيه مسافات.)' },
        { q: '[P1-3] The HR department wants a query to display all unique job IDs from the employees table.',
          a: 'SELECT DISTINCT job_id\nFROM employees;\nالـ DISTINCT بيشيل التكرار، فكل job_id بيظهر مرة واحدة.' },
        { q: '[P1-4] Create a query that displays all the data from the employees table, with each column output separated by a comma, naming the column THE_OUTPUT.',
          a: 'SELECT employee_id || \',\' || first_name || \',\' || last_name || \',\' || email || \',\' || phone_number || \',\' || hire_date || \',\' || job_id || \',\' || salary || \',\' || commission_pct AS the_output\nFROM employees;\nملاحظة: لو عمود فيه NULL، الـ concatenation كلها بتبقى NULL — عشان كده بنستخدم NVL(col, \' \') في الامتحان لو مطلوب.' }
    ]);

    add('db-sql-l1', [
        { q: '[P2-1] Display the last name and salary of employees who earn more than $12,000.',
          a: 'SELECT last_name, salary\nFROM employees\nWHERE salary > 12000;' },
        { q: '[P2-2] Display the last name and department id for employee id 176.',
          a: 'SELECT last_name, department_id\nFROM employees\nWHERE employee_id = 176;' },
        { q: '[P2-3] Display the last name and salary for any employee whose salary is NOT in the range of $5,000 to $12,000.',
          a: 'SELECT last_name, salary\nFROM employees\nWHERE salary NOT BETWEEN 5000 AND 12000;\n(ممكن كمان: WHERE salary < 5000 OR salary > 12000.)' },
        { q: '[P2-4] Display the last name, job ID and start date for the employees with the last names Matos and Taylor, ordered ascending by start date.',
          a: 'SELECT last_name, job_id, hire_date\nFROM employees\nWHERE last_name IN (\'Matos\', \'Taylor\')\nORDER BY hire_date ASC;\n(بدل IN ينفع: last_name = \'Matos\' OR last_name = \'Taylor\'.)' },
        { q: '[P2-5] Display the last name and department number of all employees in departments 20 or 50, in ascending alphabetical order by name.',
          a: 'SELECT last_name, department_id\nFROM employees\nWHERE department_id IN (20, 50)\nORDER BY last_name ASC;' },
        { q: '[P2-6] Display the last name and salary of employees who earn between $5,000 and $12,000 and are in department 20 or 50. Label the columns "Employee" and "Monthly Salary".',
          a: 'SELECT last_name "Employee", salary "Monthly Salary"\nFROM employees\nWHERE salary BETWEEN 5000 AND 12000\n  AND department_id IN (20, 50);\n(الـ BETWEEN شامل الطرفين، وده الفرق عن > و <.)' },
        { q: '[P2-7] Display the last name and hire date for all employees who were hired in 2003.',
          a: 'SELECT last_name, hire_date\nFROM employees\nWHERE hire_date BETWEEN \'01-JAN-2003\' AND \'31-DEC-2003\';\n(أو: WHERE TO_CHAR(hire_date, \'YYYY\') = \'2003\' — بس الـ BETWEEN أسرع لأنه بيستخدم index.)' },
        { q: '[P2-8] Display the last name of all employees who have both an "a" and an "e" in their last name.',
          a: 'SELECT last_name\nFROM employees\nWHERE last_name LIKE \'%a%\' AND last_name LIKE \'%e%\';' },
        { q: '[P2-9] Display the last name, salary and commission for all employees whose commission amount is 20%.',
          a: 'SELECT last_name, salary, commission_pct\nFROM employees\nWHERE commission_pct = 0.2;\n(الـ 20% مخزّنة كـ 0.2 في عمود commission_pct.)' },
        { q: '[P2-10] Display the last name, salary and commission of all employees who earn commissions, sorted descending by salary then commission.',
          a: 'SELECT last_name, salary, commission_pct\nFROM employees\nWHERE commission_pct IS NOT NULL\nORDER BY salary DESC, commission_pct DESC;\nمهم: **IS NOT NULL** مش `!= NULL` — أي مقارنة بـ NULL بترجع UNKNOWN.' },
        { q: '[P2-11] Display all employee last names in which the third letter of the name is "a".',
          a: 'SELECT last_name\nFROM employees\nWHERE last_name LIKE \'__a%\';\n(شرطتان سفليتان \\_\\_ = أي حرفين، وبعدهم حرف a.)' },
        { q: '[P2-12] Display the last name, job id and salary for employees whose job id is SA_REP or ST_CLERK and whose salary is not equal to $2,500, $3,500 or $7,000.',
          a: 'SELECT last_name, job_id, salary\nFROM employees\nWHERE job_id IN (\'SA_REP\', \'ST_CLERK\')\n  AND salary NOT IN (2500, 3500, 7000);\nخد بالك من الـ NOT: لو أي قيمة من القيم دي كانت NULL، الـ NOT IN بترجع لا شيء — هنا الأرقام مش NULL فالنتيجة سليمة.' }
    ]);
})();
