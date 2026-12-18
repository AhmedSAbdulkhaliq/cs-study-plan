/* Database exam questions: final 2026 paper (30/12/2025) completed + midterm 2026 (7/11/2026). Answers by us. */
(function () {
    var F = 'نهائي ٢٠٢٦ (٣٠ ديسمبر ٢٠٢٥ - د. كرم جودة و د. منى عرفة و د. شيماء طلعت)';
    var M = 'ميدتيرم ٢٠٢٦ (٧ نوفمبر ٢٠٢٦ - د. كرم جودة و د. منى عرفة و د. شيماء طلعت)';
    function add(src, lid, arr) {
        arr.forEach(function (e) { e.src = src; e.mine = true; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    }

    add(F, 'db-ch4-l5', [
        { q: 'Give a functional dependency-based definition of relation key. Given R(A, B, C, D, E, F) and the FDs {AB→C, CF→B, BC→AD, D→E}, does AB work as a key for this relation?',
          a: 'التعريف: K مفتاح لـ R لو K → كل الأعمدة (superkey)، ومفيش أي مجموعة جزئية من K تقدر تعمل ده (minimal).\nاحسب AB⁺: من AB→C يبقى عندنا A,B,C. ومن BC→AD يبقى A,B,C,D. ومن D→E يبقى A,B,C,D,E. فضل F ومفيش FD بتجيبه → **AB مش مفتاح**.\nالمفاتيح الفعلية: ABF و CBF (لو ضفت F للاتنين بيوصلوا لكل الأعمدة، ومفيش مجموعة أصغر تقدر).' }
    ]);

    add(F, 'db-sql-l1', [
        { q: 'Write the meaning of each clause in: gpa REAL NOT NULL DEFAULT 0000 CHECK (gpa >= 0 AND gpa <= 4), UNIQUE (name, age), CONSTRAINT StudentsKey PRIMARY KEY (sid), FOREIGN KEY (super_ssn) REFERENCES Students (sid)',
          a: '`NOT NULL`: القيمة مطلوبة ومينفعش تكون NULL. `DEFAULT 0000`: لو المستخدم مدخلش قيمة، تتحط صفر. `CHECK (gpa >= 0 AND gpa <= 4)`: قيد على المدى، أي قيمة بره المدى تترفض. `UNIQUE (name, age)`: التركيبة (الاسم + السن) مينفعش تتكرر في صفين. `CONSTRAINT StudentsKey PRIMARY KEY (sid)`: مفتاح أساسي باسم صريح. `FOREIGN KEY (super_ssn) REFERENCES Students (sid)`: مفتاح خارجي بيربط الصف بمشرف من نفس الجدول (self-reference).' },
        { q: 'In this query, determine the selection condition, the joining condition and the projection attributes: SELECT PNUMBER, DNUM, LNAME, BDATE, ADDRESS FROM PROJECT, DEPARTMENT, EMPLOYEE WHERE DNUM=DNUMBER AND MGRSSN=SSN AND PLOCATION=\'Stafford\'',
          a: '**Selection**: `PLOCATION = \'Stafford\'` (فلترة على صفوف). **Joining**: `DNUM = DNUMBER` (بين PROJECT و DEPARTMENT) و `MGRSSN = SSN` (بين DEPARTMENT و EMPLOYEE). **Projection**: الأعمدة المطلوبة `PNUMBER, DNUM, LNAME, BDATE, ADDRESS`.' }
    ]);

    add(F, 'db-ch4-l5', [
        { q: 'Put EMP_DEPT(Ename, Ssn, Bdate, Address, Dnumber, Dname, Dmgr_ssn) in the third normal form, and EMP_PROJ(Ssn, Pnumber, Hours, Ename, Pname, Plocation) in the second normal form.',
          a: '**EMP_DEPT** فيها partial dependency (الاسم والعنوان والـ birthdate بيعتمدوا على Ssn بس) و transitive dependency (Dname و Dmgr_ssn بيعتمدوا على Dnumber اللي هو مش مفتاح). الحل لـ 3NF:\n- `EMPLOYEE(Ssn, Ename, Bdate, Address, Dnumber)`\n- `DEPARTMENT(Dnumber, Dname, Dmgr_ssn)`\n**EMP_PROJ** مفتاحها (Ssn, Pnumber)، وفيها اعتماد جزئي: Ename بيعتمد على Ssn بس، و Pname و Plocation على Pnumber بس. الحل لـ 2NF:\n- `EMP_PROJ(Ssn, Pnumber, Hours)`\n- `EMPLOYEE(Ssn, Ename)`\n- `PROJECT(Pnumber, Pname, Plocation)`' }
    ]);

    add(F, 'db-ch3-l3', [
        { q: 'Given U(A, B, C) = {(1,2,5), (3,4,3)} and V(B, C, D) = {(5,6,5), (2,5,8), (4,3,2)}, find: (1) σ(D≥A)(U × V), (2) U ⋈(D≥A) V, (3) π(B,C)(U ⋈ V).',
          a: '**(1) و (2)** نفس الناتج لأن theta join = selection على الـ cross product: كل صف من U مع كل صف من V بشرط D ≥ A.\nمن U(1,2,5) مع A=1: كل صفوف V مقبولة (5، 8، 2 كلهم ≥ 1) → ٣ صفوف.\nمن U(3,4,3) مع A=3: (5,6,5) ✓ و (2,5,8) ✓ و (4,3,2) ✗ → ٢ صفوف. الإجمالي **٥ صفوف**.\n**(3)** natural join على B و C المشتركين: U(1,2,5) مع V(2,5,8) ✓، و U(3,4,3) مع V(4,3,2) ✓، والباقي مفيش تطابق. π(B,C) = **{(2,5), (4,3)}**.' }
    ]);

    add(F, 'db-ch1-l3', [
        { q: 'Integrity constraints ensure ......\n(i) speed   (ii) Security   (iii) speed and security   (iv) accuracy, consistency and reliability',
          a: 'الإجابة: **(iv) accuracy, consistency and reliability**. القيود بتمنع البيانات الغلط من الأساس، فبتحافظ على دقة واتساق البيانات.' },
        { q: 'The result of a relational algebra expression is ......\n(i) a relation   (ii) an SQL command   (iii) an SQL clause',
          a: 'الإجابة: **(i) a relation**. كل عملية في الـ relational algebra بتاخد relations وترجّع relation، وده اللي بيسمح بتركيب العمليات (closed system).' },
        { q: 'The architecture where the database server and the application server are located on the client machine is called ......\n(i) three-tier architecture   (ii) one-tier architecture   (iii) two-tier architecture',
          a: 'الإجابة: **(ii) one-tier architecture**. كل حاجة على نفس الجهاز. الـ two-tier بيفصل الـ client عن الـ DB server، والـ three-tier بيحط application server في النص.' },
        { q: 'Selection on relation R in relational algebra returns a new relation with ....\n(i) a subset of R\'s columns   (ii) a part of R\'s columns and tuples   (iii) entire R   (iv) a subset of R\'s tuples',
          a: 'الإجابة: **(iv) a subset of R\'s tuples**. الـ selection (σ) بتفلتر الصفوف بس؛ اللي بتاخد أعمدة هي الـ projection (π).' },
        { q: '...... of the relation is the number of tuples in the relation.\n(i) Degree   (ii) Degree or Cardinality   (iii) Cardinality   (iv) Degree and Cardinality',
          a: 'الإجابة: **(iii) Cardinality**. الـ cardinality = عدد الصفوف، والـ degree = عدد الأعمدة.' },
        { q: 'A relation state is .......\n(i) a relation schema   (ii) a set of tuples   (iii) a log file   (iv) a data model',
          a: 'الإجابة: **(ii) a set of tuples**. الـ schema هو التصميم (الأعمدة والقيود)، والـ state هو البيانات اللي فيه في لحظة معينة.' },
        { q: 'Given two relations R and S with 5 and 4 attributes respectively. If R and S have 3 common attributes, then R ⋈ S has ...... attributes.\n(i) 3   (ii) 4   (iii) 6   (iv) 5',
          a: 'الإجابة: **(iii) 6**. natural join = (5 + 4) − 3 = 6.' },
        { q: 'Constraints in DEFERRED mode checked ......\n(i) before insert   (ii) after delete   (iii) at commit time   (iv) immediately',
          a: 'الإجابة: **(iii) at commit time**. الـ deferred معناه القيد بيتفحص في نهاية المعاملة (commit)، والـ immediate بيفحص مع كل أمر.' }
    ]);

    add(F, 'db-ch2-l1', [
        { q: 'Foreign keys in a relation is responsible for differentiating between records. (True / False)',
          a: '**False**. اللي بيفرّق بين الصفوف هو المفتاح الأساسي/المرشح (لأنه unique)، أما الـ foreign key فبيرهبط بجدول تاني وممكن يتكرر.' },
        { q: 'Domain Constraint restricts the values that a field (attribute) can take. (True / False)',
          a: '**True**. الـ domain constraint بيحدد نوع وقيم العمود (مثال: العمر بين ١٨ و ٦٠).' }
    ]);

    add(F, 'db-ch1-l3', [
        { q: 'Query compiler component is used in RDBMS to receive SQL queries and produce query plans. (True / False)',
          a: '**True**. الـ query compiler بيفحص الـ SQL ويعمل خطة تنفيذ (query plan)، والـ execution engine هو اللي بينفذها.' },
        { q: 'Database implementor is responsible for data availability & recovery from failure. (True / False)',
          a: '**False**. دي مسؤولية الـ DBA (Database Administrator)، أما الـ implementor فبيكتب البرامج والتطبيقات اللي بتستخدم الداتابيز.' },
        { q: 'Design of the conceptual and physical schema are duties of Database Administrator. (True / False)',
          a: '**True**. الـ DBA هو المسؤول عن تصميم الـ schema على المستويين وإدارة الصلاحيات والنسخ الاحتياطي.' },
        { q: 'DML does not affect the schema of the database, but may affect its contents. (True / False)',
          a: '**True**. الـ DML بيشتغل على البيانات (insert/update/delete) ومش بيغيّر تعريف الجداول؛ اللي بيغيّر التعريف هو الـ DDL.' }
    ]);

    add(M, 'db-ch1-l3', [
        { q: 'Which of the following correctly matches a DBMS component with its function?\nA) Query Compiler → Executes SQL statements directly   B) Buffer Manager → Manages data pages in main memory   C) Log Manager → Handles user queries',
          a: 'الإجابة: **B**. الـ Buffer Manager بيدير صفحات البيانات في الذاكرة (والـ query compiler بيعمل خطة مش بينفذ، والـ log manager بيسجل التغييرات للـ recovery).' },
        { q: 'Which of the following best describes data independence?\nA) Isolation of application programs from data storage details   B) Direct manipulation of data files by users   C) Manual data backup without system help',
          a: 'الإجابة: **A**. الـ data independence معناه إنك تغيّر طريقة التخزين أو التنظيم من غير ما تعيد كتابة البرامج.' },
        { q: 'Deductive database model is invented after the network data model and before the Relational data model.\nA) TRUE   B) FALSE',
          a: 'الإجابة: **B) FALSE**. الترتيب التاريخي: hierarchical ثم network ثم relational، والـ deductive جه بعديهم.' },
        { q: 'Security & Authorization are permitted for databases by ......\nA) Database system implementer   B) Database application developer   C) database administrator',
          a: 'الإجابة: **C) database administrator**. الـ DBA هو اللي بيحدد مين يقدر يشوف أو يعدل إيه.' },
        { q: 'Data dictionary is considered to be a special type of ......\nA) Data file   B) DBMS component   C) Integrity constraint',
          a: 'الإجابة: **B) DBMS component**. الـ data dictionary (system catalog) مكوّن جوه الـ DBMS بيحفظ تعريفات الجداول والأعمدة والقيود والمستخدمين.' },
        { q: '...... is the DBMS component which is responsible in producing query plan.\nA) Execution engine   B) Transaction manager   C) Query compiler',
          a: 'الإجابة: **C) Query compiler**.' },
        { q: 'Execution Engine is the DBMS component which is responsible in producing query plan.\nA) TRUE   B) FALSE',
          a: 'الإجابة: **B) FALSE**. الـ execution engine بينفذ الخطة، والـ query compiler هو اللي بيعملها.' }
    ]);

    add(M, 'db-sql-l1', [
        { q: 'In SQL-DDL the ...... clause is used to set the domain constraint.\nA) CHECK   B) UNIQUE   C) NOT NULL',
          a: 'الإجابة: **A) CHECK**. الـ CHECK بيحدد مدى القيم المسموحة للعمود. الـ NOT NULL قيد وجود، والـ UNIQUE قيد تفرد.' },
        { q: 'In SQL, the UPDATE command is used for changing the ......\nA) database schema   B) attribute values in a table',
          a: 'الإجابة: **B) attribute values in a table**. تغيير الـ schema بيبقى بـ ALTER.' },
        { q: 'In SQL, ...... is used to remove a relation R and its definition.\nA) INSERT TABLE R   B) DROP TABLE R   C) DELETE TABLE R',
          a: 'الإجابة: **B) DROP TABLE R**. الـ DELETE بيشيل صفوف بس، والـ DROP بيشيل الجدول وتعريفه خالص.' },
        { q: 'In SQL-DDL the ...... clause is used to set the key constraint.\nA) CHECK   B) UNIQUE   C) NOT NULL',
          a: 'الإجابة: **B) UNIQUE**. هو اللي بيمنع تكرار القيمة (والـ PRIMARY KEY نسخة أقوى منه).' },
        { q: 'SQL-DML does affect the ...... of the database.\nA) Schema and contents   B) content   C) schema',
          a: 'الإجابة: **B) content**. الـ DML بيغير البيانات مش تعريف الجداول.' }
    ]);

    add(M, 'db-ch2-l1', [
        { q: 'Design of ...... schema is a duty of Database Application Programmers.\nA) external   B) conceptual   C) physical',
          a: 'الإجابة: **A) external**. مبرمج التطبيق بيصمم الـ external schema (الـ views اللي برنامجه بيشوفها)، أما الـ conceptual والـ physical فمسؤولية الـ DBA.' },
        { q: 'Candidate keys in a relation is responsible for differentiating between records.\nA) TRUE   B) FALSE',
          a: 'الإجابة: **A) TRUE**. الـ candidate key فريد، فبيفرّق بين الصفوف.' },
        { q: 'When a record in the referenced table is deleted and we want the connected records in the referencing table to be deleted automatically, which action should be applied?\nA) ON DELETE NO ACTION   B) ON DELETE SET NULL   C) ON DELETE CASCADE',
          a: 'الإجابة: **C) ON DELETE CASCADE**. الحذف بيتسلسل للجدول اللي فيه الـ FK.' }
    ]);

    add(M, 'db-ch1-l1', [
        { q: 'Complete: A DBMS should provide ......... access, data ........., and .........',
          a: 'الإجابة المتعارف عليها في المقرر: **controlled** access (وصول متحكم فيه)، و data **independence** (استقلالية البيانات)، و **recovery/security** (استرجاع بعد الفشل وحماية). المعنى: الـ DBMS مش مجرد مخزن، هو المسؤول عن مين يدخل إيه، وإن تغيير التنظيم ميكسرش البرامج، وإن البيانات ترجع بعد أي عطل.' },
        { q: 'Complete: A relation\'s degree represents the number of .........',
          a: '**attributes** (الأعمدة). أما عدد الصفوف فاسمه cardinality.' },
        { q: 'Complete: The component that handles schema-definition statements is the ......... processor.',
          a: '**DDL compiler** (بيتسمى كمان schema processor/compiler): بيقرأ أوامر CREATE و ALTER و DROP ويحدّث الـ data dictionary.' }
    ]);

    add(M, 'db-ch2-l2', [
        { q: 'A medical clinic has several doctors. Each doctor can treat many patients, but each patient is assigned to only one doctor. A doctor is described by Id, name and specialization. A patient is described by Id, name and phone. A patient can book many appointments, but each appointment belongs to one patient. An appointment is described by Id, date and time. An appointment can include many medical tests, and a medical test can be included in many appointments. A medical test is described by Id, name and cost. Design a DB schema, and state the primary key and foreign key for each relation.',
          a: 'الجداول:\n- `DOCTOR(DocID, DocName, Specialization)` — PK: DocID.\n- `PATIENT(PID, PName, Phone, DocID)` — PK: PID، FK: DocID → DOCTOR.\n- `APPOINTMENT(AptID, AptDate, AptTime, PID)` — PK: AptID، FK: PID → PATIENT.\n- `TEST(TestID, TestName, Cost)` — PK: TestID.\n- `APPOINTMENT_TEST(AptID, TestID)` — PK: (AptID, TestID)، FK: AptID → APPOINTMENT و TestID → TEST.\nسبب الجدول الأخير: العلاقة بين الموعد والتحليل many-to-many، فمحتاجة جدول ربط.' }
    ]);
})();
