/* DB practical drills from Practice sheets 9 (DML + transaction control), 10 (DDL) and 11 (views, sequences, indexes, synonyms). */
(function () {
    var S = 'تمارين SQL العملية (شيتات Practice 9 و10 و11)';
    function add(lid, arr) {
        arr.forEach(function (e) { e.src = S; e.mine = true; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    }

    add('db-ch2-l3', [
        { q: '[P9-1] Create a MY_DEPARTMENT table as a copy of DEPARTMENTS, then describe its structure.',
          a: 'CREATE TABLE my_department AS SELECT * FROM departments;\nDESC my_department;\nالـ **CREATE TABLE ... AS SELECT** بينسخ البيانات والهيكل مع بعض، لكنه **مبينسخش** القيود (primary key / foreign key) — دي نقطة امتحان مشهورة.' },
        { q: '[P9-2] Insert a row into MY_DEPARTMENT, confirm it, and make the addition permanent.',
          a: 'INSERT INTO my_department VALUES (280, \'AI\', NULL, 1700);\nSELECT * FROM my_department;\nCOMMIT;\nالـ INSERT/UPDATE/DELETE مش بتبقى دائمة غير بعد **COMMIT**، وقبلها ممكن **ROLLBACK**.' },
        { q: '[P9-3] Change the name of department_id 50 to \'IT\', and set location_id to 2400 for all departments whose location_id is 1700. Verify.',
          a: 'UPDATE my_department SET department_name = \'IT\' WHERE department_id = 50;\nUPDATE my_department SET location_id = 2400 WHERE location_id = 1700;\nSELECT * FROM my_department;\nخد بالك: من غير **WHERE** الـ UPDATE هيعدّل كل الصفوف — ده أخطر خطأ في الـ DML.' },
        { q: '[P9-4] Delete all rows from MY_DEPARTMENT, confirm it is empty, then discard the most recent DELETE.',
          a: 'DELETE FROM my_department;\nSELECT * FROM my_department;   -- فاضي\nROLLBACK;                       -- بيرجّع الصفوف تاني\nالـ **ROLLBACK** بيرجع آخر عملية DML غير مُثبتة، لأن Oracle بيسجل التغييرات في undo segments. أما **TRUNCATE** فمش بترجع بالـ rollback لأنها DDL.' },
        { q: '[P9-5] At the end of the practice, drop the table.',
          a: 'DROP TABLE my_department;\nالـ **DROP** بيمسح الجدول نفسه (الهيكل والبيانات)، عكس DELETE اللي بيمسح صفوف بس.' }
    ]);

    add('db-ch2-l3', [
        { q: '[P10-1] Create the DEPT table from a table-instance chart, then populate it from DEPARTMENTS including only the needed columns.',
          a: 'CREATE TABLE dept (\n  id        NUMBER(7) CONSTRAINT dept_id_pk PRIMARY KEY,\n  name      VARCHAR2(25) NOT NULL,\n  location  NUMBER(5)\n);\nINSERT INTO dept (id, name, location)\nSELECT department_id, department_name, location_id FROM departments;\n(الأسماء والأنواع بتيجي من الـ chart: عمود الـ id primary key، والاسم NOT NULL، والـ location رقم.)' },
        { q: '[P10-2] Create EMPLOYEES2 from the structure of EMPLOYEES, keeping only employee_id, first_name, last_name, salary and department_id, renamed to ID, FIRST_NAME, LAST_NAME, SALARY and DEPT_ID.',
          a: 'CREATE TABLE employees2 AS\nSELECT employee_id AS id, first_name, last_name, salary, department_id AS dept_id\nFROM employees\nWHERE 1 = 2;\n**WHERE 1=2** بتنشئ الهيكل من غير بيانات. لو عايز البيانات، اشطب شرط الـ WHERE.' },
        { q: '[P10-3] Compare DELETE, TRUNCATE and DROP.',
          a: '**DELETE**: DML — بيمسح صفوف (بشرط أو كلها)، ممكن ROLLBACK، وبيولّد undo كتير، وبيفعّل triggers.\n**TRUNCATE**: DDL — بيفرّغ الجدول بسرعة، **مش بيرجع بالـ rollback**، ومبيسجلش صف صف.\n**DROP**: DDL — بيمسح الجدول كله (الهيكل + البيانات + الفهارس والقيود).\nالخلاصة للامتحان: DELETE بيمسح **صفوف**، TRUNCATE بيفرّغ **جدول**، DROP بيمسح **الكائن**.' }
    ]);

    add('db-ch2-l3', [
        { q: '[P11-1] Create a view EMPLOYEES_VU over employee numbers, employee names and department numbers, with the name column headed EMPLOYEE. Confirm it works.',
          a: 'CREATE VIEW employees_vu AS\nSELECT employee_id, last_name AS employee, department_id\nFROM employees;\nSELECT * FROM employees_vu;\nالـ view = استعلام مخزّن باسم، ومفيهوش بيانات بنفسه — بيقرأ من الجداول الأصلية كل مرة.' },
        { q: '[P11-2] Using EMPLOYEES_VU, display all employee names and department numbers. Why do views like this matter to HR?',
          a: 'SELECT employee, department_id FROM employees_vu;\nالفايدة: **إخفاء الأعمدة الحساسة** (زي salary) عن المستخدم، وتقليل تعقيد الاستعلامات، وتوحيد واجهة بيانات للمستخدمين. والـ view بيحترم صلاحيات الجداول الأصلية.' },
        { q: '[P11-3] Create a view DEPT50 with employee number, last name and department number for department 50, labelled EMPNO, EMPLOYEE, DEPTNO. Then test it by trying to reassign Matos to department 80.',
          a: 'CREATE VIEW dept50 AS\nSELECT employee_id empno, last_name employee, department_id deptno\nFROM employees\nWHERE department_id = 50;\nSELECT * FROM dept50;\nUPDATE dept50 SET deptno = 80 WHERE employee = \'Matos\';\nالنتيجة: التعديل بيتم على الجدول الأصلي، فـ Matos بيخرج من نتيجة الـ view (لأنه بقى في 80)، وممكن Oracle يرفض لو الـ view فيها تعبيرات أو WITH CHECK OPTION. الدرس: **الـ view مش حاجز أمان للتعديل** إلا لو استخدمت WITH CHECK OPTION.' },
        { q: '[P11-4] Create a sequence DEPT_ID_SEQ starting at 200, maximum 1000, incrementing by 10. Then insert two departments using it.',
          a: 'CREATE SEQUENCE dept_id_seq START WITH 200 INCREMENT BY 10 MAXVALUE 1000;\n\nINSERT INTO dept (id, name) VALUES (dept_id_seq.NEXTVAL, \'Education\');\nINSERT INTO dept (id, name) VALUES (dept_id_seq.NEXTVAL, \'Administration\');\nCOMMIT;\n**NEXTVAL** بيجيب القيمة الجديدة (200 ثم 210)، و **CURRVAL** بيجيب آخر قيمة اتولدت في الجلسة.' },
        { q: '[P11-5] Create a non-unique index on the NAME column of DEPT, and a synonym EMP for the EMPLOYEES table.',
          a: 'CREATE INDEX dept_name_idx ON dept (name);\nCREATE SYNONYM emp FOR employees;\nالفهرس بيسرّع البحث/الـ join على العمود، والـ synonym اسم بديل للكائن (EMP) فالمستخدم يكتب SELECT * FROM emp; بدل اسم الجدول الكامل.' }
    ]);
})();
