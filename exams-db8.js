/* DB section quizzes 2024-2025 (the section's own quiz sheets, Oracle HR schema). Answers are ours. */
(function () {
    var S = 'كويزات السكاشن ٢٠٢٤-٢٠٢٥ (Database)';
    function add(lid, arr) {
        arr.forEach(function (e) { e.src = S; e.mine = true; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    }

    add('db-sql-l1', [
        { q: '[Quiz 1-1] Determine the structure of the DEPARTMENTS table and its contents.',
          a: 'DESC departments;\nSELECT * FROM departments;\n**DESC** بيوريك الأعمدة وأنواعها وقيودها، والـ SELECT * بيوريك البيانات.' },
        { q: '[Quiz 1-2] Display the first name concatenated with the last name (separated by a space), naming the column "Employee\'s full name", from the employees table.',
          a: 'SELECT first_name || \' \' || last_name "Employee\'s full name"\nFROM employees;\nلو الـ alias فيه علامة اقتباس مفردة، بتتكتب مرتين: \'\' — أو استخدم اسم من غيرها لتجنب اللبس.' },
        { q: '[Quiz 1-3] Display the department id concatenated with the department name (separated by "department\'s name is"), naming the column "Department ID and Name".',
          a: 'SELECT department_id || \' department\'\'s name is \' || department_name "Department ID and Name"\nFROM departments;' },
        { q: '[Quiz 2-1] Create a report showing department id and department name for all departments that do not have a manager.',
          a: 'SELECT department_id, department_name\nFROM departments\nWHERE manager_id IS NULL;\n(**IS NULL** مش = NULL.)' },
        { q: '[Quiz 2-2] Display all department names that consist of exactly seven letters and whose third letter is "n".',
          a: 'SELECT department_name\nFROM departments\nWHERE LENGTH(department_name) = 7\n  AND SUBSTR(department_name, 3, 1) = \'n\';\nبديل بـ LIKE: WHERE department_name LIKE \'__n____\'; (شرطتين قبل الـ n وأربعة بعدها = 7 حروف).' },
        { q: '[Quiz 2-3] Display country id, country name and region id for region id between 2 and 4, ordered descending by region id and country name.',
          a: 'SELECT country_id, country_name, region_id\nFROM countries\nWHERE region_id BETWEEN 2 AND 4\nORDER BY region_id DESC, country_name;' }
    ]);

    add('db-sql-l2', [
        { q: '[Quiz 3-Q1] Calculate the total salary for each job role (job_id) in the employees table, ordered by total salary descending.',
          a: 'SELECT job_id, SUM(salary) "Total Salary"\nFROM employees\nGROUP BY job_id\nORDER BY 2 DESC;\nلو عايز ترتيب بالاسم: ORDER BY SUM(salary) DESC.' },
        { q: '[Quiz 3-Q2] List the number of employees in each department, showing only departments with more than 5 employees.',
          a: 'SELECT department_id, COUNT(*) "Employees"\nFROM employees\nGROUP BY department_id\nHAVING COUNT(*) > 5;\nفلتر المجموعات = **HAVING**، مش WHERE.' },
        { q: '[Quiz 3-Q3] Find the total number of employees, the minimum salary and the maximum salary for each manager (manager_id).',
          a: 'SELECT manager_id, COUNT(*) "Total Employees", MIN(salary) "Min Salary", MAX(salary) "Max Salary"\nFROM employees\nGROUP BY manager_id;\nهتلاحظ صف بـ manager_id = NULL — ده الموظفين اللي ملهومش مدير، ولو مش عايزه ضيف WHERE manager_id IS NOT NULL.' }
    ]);

    add('db-ch2-l3', [
        { q: '[Quiz 4] After CREATE TABLE my_countries AS SELECT * FROM countries:\nQ1 insert a row of data.\nQ2 change the region_id of country_id AR to 1.\nQ3 delete Singapore from my_countries.',
          a: 'INSERT INTO my_countries VALUES (\'EG\', \'Egypt\', 4);\nUPDATE my_countries SET region_id = 1 WHERE country_id = \'AR\';\nDELETE FROM my_countries WHERE country_name = \'Singapore\';\nولو عايز تثبّت: COMMIT; — ومن غير WHERE في الـ DELETE هتمسح الجدول كله.' },
        { q: '[Quiz 5-1] Create the LOC2 table: LOCATION_ID primary key NUMBER(4), STREET_ADDRESS VARCHAR2(40), COUNTRY_ID VARCHAR2(2).',
          a: 'CREATE TABLE loc2 (\n  location_id    NUMBER(4) PRIMARY KEY,\n  street_address VARCHAR2(40),\n  country_id     VARCHAR2(2)\n);\nالـ PRIMARY KEY بيفرض unique + NOT NULL ويعمل index تلقائي.' },
        { q: '[Quiz 5-2] Populate LOC2 with data from LOCATIONS, including only the columns you need.',
          a: 'INSERT INTO loc2 (location_id, street_address, country_id)\nSELECT location_id, street_address, country_id\nFROM locations;\n**INSERT ... SELECT** بينقل بيانات من جدول لجدول — عدد الأعمدة وأنواعها لازم تتطابق.' },
        { q: '[Quiz 5-3] Create the DEPT table and insert rows from the DEPARTMENTS table.',
          a: 'CREATE TABLE dept (\n  department_id   NUMBER(4) PRIMARY KEY,\n  department_name VARCHAR2(30),\n  location_id     NUMBER(4)\n);\nINSERT INTO dept (department_id, department_name, location_id)\nSELECT department_id, department_name, location_id FROM departments;' },
        { q: '[Quiz 5-4] Modify DEPT so LOCATION_ID becomes a foreign key to LOCATION_ID in LOC2, then drop LOC2 and DEPT.',
          a: 'ALTER TABLE dept\nADD CONSTRAINT dept_loc_fk FOREIGN KEY (location_id) REFERENCES loc2 (location_id);\n\n-- الترتيب مهم: الجدول الابن الأول\nDROP TABLE dept;\nDROP TABLE loc2;\nلو حاولت تمسح loc2 الأول، Oracle هيرفض لأن dept بيعتمد عليه — أو تستخدم DROP TABLE loc2 CASCADE CONSTRAINTS.' }
    ]);
})();
