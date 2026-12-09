/* Real exam questions, keyed by lesson id. src = paper name, mine = answer written by us (no official key). */
var EXAM_QUESTIONS = {

'db-ch1-l2': [
 { src: 'نهائي ٢٠٢٥ (اللي اتسرب)', mine: true,
   q: 'اذكر المستويات التلاتة لمعمارية الـ DBMS schema (three levels of DBMS schema architecture).',
   a: '١) **Internal / Physical level**: إزاي البيانات متخزنة فعلياً على الديسك (ملفات، indexes). ٢) **Conceptual / Logical level**: الجداول والعلاقات والـ constraints اللي مصمم الداتابيز بيشوفها. ٣) **External / View level**: الـ views اللي كل مستخدم أو تطبيق بيشوفها. والفصل بينهم اسمه data independence.' }
],

'db-ch1-l3': [
 { src: 'نهائي ٢٠٢٤ (د. شيماء طلعت و د. منى عرفة)', mine: true,
   q: 'Which of the following is not a DDL command?\na. TRUNCATE   b. UPDATE   c. CREATE   d. ALTER',
   a: 'الإجابة: **b. UPDATE**. لأن UPDATE من أوامر DML بتعدل بيانات، أما TRUNCATE و CREATE و ALTER فبيغيروا تركيب الجدول نفسه.' },
 { src: 'نهائي ٢٠٢٤ (د. شيماء طلعت و د. منى عرفة)', mine: true,
   q: 'Which command is used to change the definition of a table in SQL?\na. CREATE   b. UPDATE   c. SELECT   d. ALTER',
   a: 'الإجابة: **d. ALTER**. بتضيف عمود أو تغيّر نوعه أو تحذف عمود، وده تغيير في تعريف الجدول (DDL).' },
 { src: 'نهائي ٢٠٢٤ (د. شيماء طلعت و د. منى عرفة)', mine: true,
   q: 'Which of the following is not a constraint in SQL?\na. Union   b. Not Null   c. Check   d. Primary Key',
   a: 'الإجابة: **a. Union**. الـ UNION عملية على النتائج (set operation) مش constraint. الـ constraints هي NOT NULL و CHECK و PRIMARY KEY و FOREIGN KEY و UNIQUE.' },
 { src: 'نهائي ٢٠٢٤ (د. شيماء طلعت و د. منى عرفة)', mine: true,
   q: 'Which of the following is not a function of the database?\na. Managing stored data   b. Manipulating data   c. Analysing code   d. Security for stored data',
   a: 'الإجابة: **c. Analysing code**. الداتابيز بتدير البيانات وتعدلها وتحميها، لكن تحليل الكود مش من وظايفها.' },
 { src: 'نهائي ٢٠٢٥ (النسخة الأصلية)', mine: true,
   q: 'SQL commands can be classified into three types. Which is NOT an SQL command type?\na. DDL   b. DML   c. DQL   d. DCL',
   a: 'الإجابة: **c. DQL**. التصنيف المعتاد في المحاضرة هو DDL و DML و DCL. الـ SELECT بتتسمى DQL في بعض الكتب، لكنها مش واحدة من التلاتة اللي بنقسمها في الكورس.' },
 { src: 'نهائي ٢٠٢٥ (النسخة الأصلية)', mine: true,
   q: 'Which is NOT a component of a relational database?\na. Entity   b. Table   c. Attribute   d. Hierarchy',
   a: 'الإجابة: **d. Hierarchy**. مكونات الداتابيز العلائقية هي الجداول (relations) والصفوف (tuples) والأعمدة (attributes) والـ domains. الـ hierarchy مش مكوّن فيها.' }
],

'db-ch2-l1': [
 { src: 'نهائي ٢٠٢٤ (د. شيماء طلعت و د. منى عرفة)', mine: true,
   q: 'Which of the following is known as a set of entities of the same type that share same properties, or attributes?\na. Relation set   b. Tuples   c. Entity set   d. Entity Relationship model',
   a: 'الإجابة: **c. Entity set**. مجموعة كيانات من نفس النوع وبنفس الخصائص، زي كل الطلبة.' },
 { src: 'نهائي ٢٠٢٤ (د. شيماء طلعت و د. منى عرفة)', mine: true,
   q: '________ indicates the maximum number of entities that can be involved in a relationship.\na. Maximum cardinality   b. Greater Entity Count   c. Minimum cardinality   d. ERD',
   a: 'الإجابة: **a. Maximum cardinality**. الحد الأقصى لعدد الكيانات اللي بتشارك في العلاقة (1 أو N أو M)، أما minimum cardinality فهي أقل عدد (0 أو 1).' },
 { src: 'نهائي ٢٠٢٤ (د. شيماء طلعت و د. منى عرفة)', mine: true,
   q: 'Which of the following set should be associated with a weak entity set for the weak entity to be meaningful?\na. Identifying set   b. Strong entity set   c. Neighbour set   d. not all the above',
   a: 'الإجابة: **a. Identifying set**. الـ weak entity مش ليها key خاص، فبتتربط بالـ owner entity (الـ identifying relationship) وبتتعرّف بالـ partial key بتاعها مع مفتاح المالك.' },
 { src: 'نهائي ٢٠٢٤ (د. شيماء طلعت و د. منى عرفة)', mine: true,
   q: 'Let Customer and Account be two entities. Each customer has only one account, and each account is associated with only one customer. What is the minimum number of tables required to represent this?\na. 2   b. 3   c. 1   d. 0',
   a: 'الإجابة: **c. 1**. علاقة 1:1 بين كيانين كل واحد فيهم بشارك مرة واحدة بس، فتنفع تدمجهم في جدول واحد فيه مفاتيح الاتنين.' }
],

'db-ch2-l2': [
 { src: 'نهائي ٢٠٢٤ (د. شيماء طلعت و د. منى عرفة)', mine: true,
   q: 'Consider the table "person" with Person_ID as a primary key. Person_ID values are (10, NULL, 30), Name values are (Ahmed, Mohamed, Ali), Age values are (30, 40, 50). What are the constraints violated by the above table?\na. Entity integrity   b. Relationship integrity   c. Referential integrity   d. None of the mentioned',
   a: 'الإجابة: **a. Entity integrity**. الـ entity integrity بتمنع إن الـ primary key يبقى NULL، وهنا فيه صف الـ Person_ID بتاعه NULL.' }
],

'db-ch3-l1': [
 { src: 'نهائي ٢٠٢٤ (د. شيماء طلعت و د. منى عرفة)', mine: true,
   q: 'Consider the ERD of STUDENTS, DEPARTMENTS, COURSES (belongs_to، taking، offers، prerequisites). Draw a relational schema diagram specifying the foreign keys.',
   a: 'الحل: **DEPARTMENTS**(D_ID, D_Name, Locations) — D_ID هو الـ PK. **STUDENTS**(S_ID, S_Name, S_ss#, Avg_Grade, D_ID) — D_ID هو FK للـ DEPARTMENTS (علاقة belongs_to 1:N). **COURSES**(C_ID, C_Name, D_ID) — D_ID FK للـ DEPARTMENTS (offers). **TAKING**(S_ID, C_ID, Grade) — المفتاح المركب (S_ID, C_ID) وكل واحد فيهم FK، لأن العلاقة M:N. **PREREQUISITES**(C_ID, Prereq_C_ID) — مفتاح مركب والعمودين FK للـ COURSES، لأنها علاقة unary M:N.' }
],

'db-ch3-l3': [
 { src: 'نهائي ٢٠٢٥ (النسخة الأصلية)', mine: true,
   q: 'Given: Student(snum, name, major, level, age) — Class(cname, meets_at, room, fid) — Enrolled(snum, cname) — Faculty(fid, fname, deptid).\nWrite SQL to: 1) names of students (level = JR) enrolled in a class taught by I.Teach  2) for each level, the level and average age  3) names of students not enrolled in any class  4) insert a student snum=520, name="John Smith", major=IS, level=MR, age=21.',
   a: '١) `SELECT s.name FROM Student s JOIN Enrolled e ON s.snum = e.snum JOIN Class c ON c.cname = e.cname JOIN Faculty f ON f.fid = c.fid WHERE s.level = \'JR\' AND f.fname = \'I.Teach\';`\n٢) `SELECT level, AVG(age) FROM Student GROUP BY level;`\n٣) `SELECT name FROM Student WHERE snum NOT IN (SELECT snum FROM Enrolled);`\n٤) `INSERT INTO Student (snum, name, major, level, age) VALUES (520, \'John Smith\', \'IS\', \'MR\', 21);`\nكلهم متأكدين على MySQL، ورقم ٣ ممكن كمان بـ LEFT JOIN ... WHERE e.snum IS NULL.' }
],

'db-ch4-l1': [
 { src: 'نهائي ٢٠٢٥ (اللي اتسرب)', mine: true,
   q: 'Define partial dependency.',
   a: 'الـ **partial dependency** بتحصل لما عمود غير مفتاحي يعتمد على **جزء** من المفتاح المركب مش على المفتاح كله. مثال: في جدول (S_ID, C_ID, S_Name, Grade) الاعتماد S_ID → S_Name اعتماد جزئي لأن S_ID جزء من المفتاح. وده اللي بنشيله عشان نوصل لـ 2NF.' }
],

'db-ch4-l3': [
 { src: 'نهائي ٢٠٢٥ (اللي اتسرب)', mine: true,
   q: 'Relation: EMPLOYEE_ID, NAME, JOB_CODE, JOB, STATE_CODE, HOME_STATE. Is this relation in 2NF? Justify your answer and decompose if necessary.',
   a: 'الحل: المفتاح مركب (EMPLOYEE_ID, JOB_CODE). فيه اعتماد جزئي: EMPLOYEE_ID → NAME، و JOB_CODE → JOB، و STATE_CODE → HOME_STATE. يعني مش في 2NF.\nالتحليل: **EMP**(EMPLOYEE_ID, NAME, STATE_CODE) و **JOB**(JOB_CODE, JOB) و **STATE**(STATE_CODE, HOME_STATE) و **EMP_JOB**(EMPLOYEE_ID, JOB_CODE).\nملاحظة: لو الـ STATE_CODE معتمد على EMPLOYEE_ID بس، فمكانه في EMP، وبكده كل جدول بقى في 3NF كمان.' },
 { src: 'نهائي ٢٠٢٥ (النسخة الأصلية)', mine: true,
   q: 'Clients(ssNr, firstName, lastName, address, phoneNumber) و Accounts(branchCode, branchName, accountNr, balance, client_ssNr) مع الاعتمادات: ssNr → firstName, lastName, address, phoneNumber ؛ branchCode → branchName ؛ (branchCode, accountNr) → balance. هل العلاقة في 2NF؟ برّر وحلّل لو لازم.',
   a: 'الحل: الـ Accounts مفتاحها (branchCode, accountNr). الاعتماد branchCode → branchName اعتماد جزئي، لأن branchName بيعتمد على جزء من المفتاح بس. يبقى مش 2NF.\nالتحليل: **Branch**(branchCode, branchName) و **Account**(branchCode, accountNr, balance, client_ssNr) — والـ branchCode FK للـ Branch. جدول Clients أصلاً مفتاحه ssNr ومفيش فيه اعتماد جزئي، فهو في 2NF.' }
],

'db-sql-l1': [
 { src: 'نهائي ٢٠٢٤ (د. شيماء طلعت و د. منى عرفة)', mine: true,
   q: 'CREATE TABLE Employee (Emp_id INTEGER NOT NULL, Name VARCHAR(20), dept_name VARCHAR(20), Salary INTEGER, UNIQUE(Emp_id, Name));\nثم:\nINSERT ... VALUES (1002, Ross, CSE, 10000);\nINSERT ... VALUES (1006, Ted, Finance, );   -- خطأ في الصياغة\nINSERT ... VALUES (1002, Ross, Sales, 20000);\nWhat will be the result of the query?',
   a: 'الإجابة: **a. Error in insert into Employee values(1002, Ross, Sales, 20000)**. لأن Emp_id = 1002 اتضاف قبل كده، والـ UNIQUE(Emp_id, Name) بيمنع تكرار نفس الزوج. (السطر التاني فيه قيمة ناقصة، لكن السؤال بيركّز على تكرار المفتاح.)' }
],

'db-sql-l2': [
 { src: 'نهائي ٢٠٢٤ (د. شيماء طلعت و د. منى عرفة)', mine: true,
   q: 'Which of the following is true about the HAVING clause?\na. Similar to WHERE but used for columns rather than groups\nb. Similar to WHERE but is used for groups rather than rows\nc. Similar to WHERE but used for rows rather than columns\nd. Acts exactly like a WHERE clause',
   a: 'الإجابة: **b**. الـ HAVING بتفلتر **المجموعات** بعد الـ GROUP BY، أما WHERE فبتفلتر الصفوف قبل التجميع.' },
 { src: 'نهائي ٢٠٢٤ (د. شيماء طلعت و د. منى عرفة)', mine: true,
   q: 'Which operator is used to compare a value to a specified list of values?\na. ANY   b. BETWEEN   c. IN   d. ALL',
   a: 'الإجابة: **c. IN**. زي `WHERE dept IN (\'CSE\', \'IS\')`. الـ BETWEEN للمدى، و ANY و ALL للمقارنة مع نتيجة subquery.' }
],

'db-sql-l3': [
 { src: 'نهائي ٢٠٢٤ (د. شيماء طلعت و د. منى عرفة)', mine: true,
   q: 'How can you change "Thomas" into "Michel" in the "LastName" column in the Users table?',
   a: 'الإجابة: `UPDATE Users SET LastName = \'Michel\' WHERE LastName = \'Thomas\';` — لاحظ إن الـ UPDATE مش MODIFY، وشرط الـ WHERE هو اللي بيحدد الصف.' }
],

'db-ch4-l4': [
 { src: 'نهائي ٢٠٢٤ (د. شيماء طلعت و د. منى عرفة)', mine: true,
   q: 'Suppose you are given requirements for a database for the National Hockey League (NHL): many teams, each team has a name, city, coach, captain, and a set of players; each player belongs to only one team and has a name, position, a skill level and a set of injury records with descriptions; a team captain is also a player; a game is played between two teams (host_team and guest_team) with a date and a score. Construct an ER diagram. The diagram should contain unary (recursive) relationships, a weak entity, and cardinality for each relationship.',
   a: 'الحل: الكيانات: **TEAM**(name PK, city, coach) و **PLAYER**(name, position, skill_level) و **INJURY** (weak entity، مفتاحها الجزئي description مع مفتاح اللاعب) و **GAME**(date, score).\nالعلاقات: **belongs_to** بين PLAYER و TEAM (N:1). **captain_of** علاقة **unary** على PLAYER نفسه (1:1). **has_injury** علاقة ضعيفة بين PLAYER و INJURY (1:N). **plays_in** بين TEAM و GAME مرتين: host (1:N) و guest (1:N)، فبتتحول لعلاقة ternary أو علاقتين على GAME.\nالـ cardinality تتكتب على كل طرف (1,N) / (1,1) زي ما في الرسم.' }
]

};
