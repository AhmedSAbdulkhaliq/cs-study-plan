/* Database exam questions, batch 2. Appends into EXAM_QUESTIONS. */
(function () {
  var more = {

'db-ch1-l1': [
 { src: 'نهائي ٢٠٢٥ كريديت (د. منى عرفة)', mine: true,
   q: 'What is a DBMS, and how does it differ from a file management system?',
   a: 'الـ **DBMS** برنامج (أو مجموعة برامج) بيدير الداتابيز: بيخزن البيانات ويسترجها ويتحكم في الوصول وبيضمن التكامل والتزامن والاسترجاع بعد الأعطال. **نظام الملفات** بيخزن ملفات بس، ومفيهوش تحكم مركزي ولا علاقات بين البيانات ولا أمان على مستوى الصفوف ولا معاملات، وبيخلي نفس البيانات تتكرر في أكتر من ملف.' },
 { src: 'نهائي ٢٠٢٥ كريديت (د. منى عرفة)', mine: true,
   q: 'What is the difference between logical and physical database design?',
   a: '**Logical design** بيوصف البيانات من ناحية المفاهيم: الكيانات والجداول والعلاقات والـ constraints والـ views، من غير ما يهتم بالتخزين. **Physical design** بيوصف إزاي البيانات بتتخزن فعلياً: الملفات، الـ indexes، توزيع الأقراص، وطرق الوصول. والـ logical design عادةً بيفضل ثابت لو الـ physical اتغير.' }
],

'db-ch1-l2': [
 { src: 'نهائي ٢٠٢٥ كريديت (د. منى عرفة)', mine: true,
   q: 'صح أم خطأ: Updating the value of a view will affect the relation from which it is defined.',
   a: '**صح في بعض الحالات بس**. الـ view البسيطة (من جدول واحد من غير تجميع) قابلة للتحديث، وبتنعكس على الجدول الأصلي. أما الـ views اللي فيها joins أو GROUP BY أو دوال تجميع فمش قابلة للتحديث. الصياغة العامة اللي في المحاضرة: التحديث بيأثر على الـ base relation لو الـ view كانت updatable.' }
],

'db-ch1-l3': [
 { src: 'نهائي ٢٠٢٥ summer (٢٨/٨/٢٠٢٥)', mine: true,
   q: 'صح أم خطأ: A relational database stores data in the form of lists.',
   a: '**خطأ**. الداتابيز العلائقية بتخزن البيانات في **جداول (relations)** مكونة من صفوف وأعمدة، مش قوائم.' },
 { src: 'نهائي ٢٠٢٥ summer (٢٨/٨/٢٠٢٥)', mine: true,
   q: 'صح أم خطأ: The DELETE statement removes a table from the database.',
   a: '**خطأ**. الـ DELETE بتحذف **صفوف** من الجدول، واللي بيحذف الجدول نفسه هو DROP TABLE.' }
],

'db-ch2-l1': [
 { src: 'نهائي ٢٠٢٥ كريديت (د. منى عرفة)', mine: true,
   q: 'صح أم خطأ: An appropriate datatype for one wanting a fixed-length type for last name would include Char.',
   a: '**صح**. الـ CHAR طولها ثابت وبتكمّل بمسافات، فمناسبة للأسماء لو الطول ثابت. أما VARCHAR فمتغيرة الطول وبتوفر مساحة.' },
 { src: 'نهائي ٢٠٢٦ bis (Model No.1)', mine: true,
   q: 'First Normal Form (1NF) means that ...\na. every determinant must be a candidate key\nb. no transitive dependency on a primary key\nc. no partial dependency on a primary key\nd. each field must hold atomic values',
   a: 'الإجابة: **d**. الـ 1NF بتشترط إن كل خانة فيها قيمة واحدة بسيطة (atomic)، مفيش مجموعات متكررة ولا قيم متعددة في نفس الخانة.' },
 { src: 'نهائي ٢٠٢٦ bis (Model No.1)', mine: true,
   q: 'K is a key for a relation R if K is a super-key, but no proper subset of K is a super-key.\na. True   b. False',
   a: 'الإجابة: **True**. ده تعريف الـ candidate key بالظبط: super key مفيش منها subset أصغر يبقى super key كمان (يعني minimal).' },
 { src: 'نهائي ٢٠٢٦ bis (Model No.1)', mine: true,
   q: 'The cartesian product of two relations with cardinality n and m results in a relation with cardinality ...\na. equal to n × m   b. less than n + m   c. less than n × m   d. equal to n + m',
   a: 'الإجابة: **a. n × m**. كل صف من الأول بيتجوز بكل صف من التاني.' },
 { src: 'نهائي ٢٠٢٦ bis (Model No.1)', mine: true,
   q: 'The theta join of two relations with degrees n and m results in a relation with degree ...\na. equal to n + m   b. less than n + m   c. greater than n + m   d. equal to n × m',
   a: 'الإجابة: **a. n + m**. الـ join بيجمع أعمدة العلاقتين، والدرجة = مجموع الدرجتين.' },
 { src: 'نهائي ٢٠٢٦ bis (Model No.1)', mine: true,
   q: 'Super-key can contain both key and foreign key.\na. False   b. True',
   a: 'الإجابة: **True**. أي مجموعة أعمدة بتحدد الصف بشكل فريد تعتبر super key، سواء فيها مفتاح أساسي أو مفتاح أجنبي أو الاتنين.' },
 { src: 'نهائي ٢٠٢٦ bis (Model No.1)', mine: true,
   q: 'Null value is not possible for foreign key attributes.\na. False   b. True',
   a: 'الإجابة: **False**. الـ foreign key ممكن يكون NULL لو العلاقة اختيارية (مثلاً موظف لسه مفيش له مدير)، إلا لو الـ constraint بيقول NOT NULL.' }
],

'db-ch3-l1': [
 { src: 'نهائي ٢٠٢٥ كريديت (د. منى عرفة)', mine: true,
   q: 'Consider an online auction database system where members (buyers and sellers) participate in the sale of items: a member has a unique member id, email, name, password, home address and phone; accounts are categorised as buyer or seller and a member cannot be both; a buyer has a shipping address, a seller has a bank account number and routing number; items are placed by a seller, identified by a unique item number, with title, description, starting bid price, bidding increment, start date and end date; buyers make bids, recording a bidding price and time of bid; the highest bid wins. Design an EER schema for this application.',
   a: 'الحل: **MEMBER**(member_id, email, name, password, home_address, phone) كـ superclass، وعليها علاقة **disjoint, total** specialization لكيانين: **BUYER**(shipping_address) و **SELLER**(bank_account_no, routing_no).\n**ITEM**(item_no, title, description, starting_bid, increment, start_date, end_date, seller_id FK للـ SELLER).\n**BID**(member_id FK للـ BUYER, item_no FK للـ ITEM, bid_price, bid_time) — المفتاح (member_id, item_no, bid_time) لأن نفس المشتري ممكن يزايد أكتر من مرة على نفس العنصر.\nوالـ winner بيتحدد باستعلام: أعلى bid_price لكل item.' },
 { src: 'نهائي ٢٠٢٥ summer (٢٨/٨/٢٠٢٥)', mine: true,
   q: 'Library Management System: staff (login_id, password) maintains the book catalog (ISBN, title, price, category, edition, author number); a publisher has publisher_id, year, name; readers are registered with user_id, email, name (first, last), phone (may have multiple entries), and communication address; the staff keeps track of readers\' issue date and return date, and a due date if not returned in time. Construct an ER diagram for the Library System.',
   a: 'الحل: الكيانات: **STAFF**(login_id, password) و **BOOK**(ISBN, title, price, category, edition, author_no) و **PUBLISHER**(publisher_id, year, name) و **READER**(user_id, email, first_name, last_name) و **READER_PHONE** (multivalued attribute phone، بتتحول لجدول أو attribute متعدد القيم) و **LOAN/ISSUE**(issue_date, return_date, due_date).\nالعلاقات: PUBLISHER **publishes** BOOK (1:N)، STAFF **maintains** BOOK (M:N)، READER **borrows** BOOK عبر ISSUE (M:N مع attributes التواريخ)، و phone attribute متعدد القيم على READER.' },
 { src: 'نهائي ٢٠٢٥ summer (٢٨/٨/٢٠٢٥)', mine: true,
   q: 'Consider an ERD of Team and plays (attributes: team, coach, host, visitor, score). Draw a relational schema diagram specifying the foreign keys.',
   a: 'الحل: **TEAM**(team_name, coach). **GAME**(game_id, host_team, visitor_team, score) — host_team و visitor_team الاتنين FK للـ TEAM، وده اللي بيعبّر عن علاقة plays M:N بين الفريقين. (لو الـ ERD بيربط نفس الفريق بلعبة واحدة بس، يبقى GAME فيه عمودين FK للـ TEAM زي ما وضحنا.)' }
],

'db-ch3-l3': [
 { src: 'نهائي ٢٠٢٦ summer (٨/٩/٢٠٢٦، د. منى عرفة)', mine: true,
   q: 'A company database has employees, departments, projects and dependents: each department has a unique Dept_ID and Dept_Name, a manager, and manages many projects; each employee has a unique Emp_ID, Name, salary, address, belongs to one department, may be supervisor, and has many dependents (name, sex, degree of relationship, birthdate). Design the relational schema and specify keys.',
   a: 'الحل: **DEPARTMENT**(Dept_ID PK, Dept_Name, Mgr_Emp_ID FK→EMPLOYEE). **EMPLOYEE**(Emp_ID PK, Name, Salary, Address, Dept_ID FK→DEPARTMENT, Super_Emp_ID FK→EMPLOYEE). **PROJECT**(Proj_ID PK, Proj_Name, Dept_ID FK→DEPARTMENT). **DEPENDENT**(Emp_ID FK→EMPLOYEE, Dependent_Name, Sex, Relationship, Birthdate) — المفتاح المركب (Emp_ID, Dependent_Name) لأن الـ dependent weak entity.' },
 { src: 'نهائي ٢٠٢٥ كريديت (د. منى عرفة)', mine: true,
   q: 'Given the following airline/insurance relations (Person(driver_id, name, address)، Car(license, model, year)، Accident(report_number, date, location)، Owns(driver_id, license)، Participated(driver_id, car, report_number, damage_amount)) write SQL to: 1) total number of people who owned cars involved in accidents in 1989  2) delete the Mazda belonging to "John Smith"  3) the location with the maximum number of accidents  4) add a new car with any values.',
   a: '١) `SELECT COUNT(DISTINCT o.driver_id) FROM Owns o JOIN Participated p ON o.license = p.car JOIN Accident a ON a.report_number = p.report_number WHERE YEAR(a.date) = 1989;`\n٢) `DELETE FROM Car WHERE model = \'Mazda\' AND license IN (SELECT o.license FROM Owns o JOIN Person p ON p.driver_id = o.driver_id WHERE p.name = \'John Smith\');`\n٣) `SELECT location FROM Accident GROUP BY location ORDER BY COUNT(*) DESC LIMIT 1;`\n٤) `INSERT INTO Car (license, model, year) VALUES (\'ABC123\', \'Toyota\', 2020);`' }
],

'db-ch4-l1': [
 { src: 'نهائي ٢٠٢٥ كريديت (د. منى عرفة)', mine: true,
   q: 'صح أم خطأ: Considering the functional dependency, the one in which removal of some attributes does not affect the dependency is called full functional dependency.',
   a: '**صح**. الـ full functional dependency معناها إن مفيش attribute نقدر نشيلها من الـ determinant والاعتماد يفضل صحيح؛ لو فيه attribute ممكن نشيلها يبقى الاعتماد **جزئي**.' },
 { src: 'نهائي ٢٠٢٦ summer (٨/٩/٢٠٢٦، د. منى عرفة)', mine: true,
   q: 'Define a database anomaly and identify the three types of update anomalies with examples.',
   a: 'الـ **anomaly** مشكلة بتحصل في تصميم سيء بسبب التكرار (redundancy). التلات أنواع: **Insertion anomaly** (مش بنقدر نضيف بيانات مستقلة، زي إننا نضيف قسم جديد من غير موظف)، **Deletion anomaly** (حذف صف بيضيّع بيانات تانية، زي حذف آخر موظف في قسم فيضيع القسم)، **Modification/Update anomaly** (تعديل قيمة لازم يتكرر في صفوف كتير، ولو اتعدل في مكان واحد بس تبقى البيانات متناقضة).' }
],

'db-ch4-l2': [
 { src: 'نهائي ٢٠٢٦ summer (٨/٩/٢٠٢٦، د. منى عرفة)', mine: true,
   q: 'Given R(A, B, C, D, E, F) and the FDs {AB → C, BC → AD, D → E, CF → B}, compute the closure {A, B}+ using the closure algorithm.',
   a: 'الحل: نبدأ بـ {A, B}. AB → C يضيف **C** ⇒ {A,B,C}. BC → AD يضيف **D** (و A موجودة) ⇒ {A,B,C,D}. D → E يضيف **E** ⇒ {A,B,C,D,E}. CF → B مش محتاجة لأن B موجودة، ومفيش FD تانية تنفع. يبقى **{A,B}+ = {A, B, C, D, E}** (من غير F).' }
],

'db-ch4-l3': [
 { src: 'نهائي ٢٠٢٥ كريديت (د. منى عرفة)', mine: true,
   q: 'Table: NIN, contractNo, hoursPerWeek, eName, hotelNo, hotelLocation (primary key: NIN + contractNo). 1) Give examples of insertion, deletion and modification anomalies. 2) Normalize to 2NF.',
   a: '١) **Insertion**: مش بنقدر نسجل فندق جديد من غير عقد موظف. **Deletion**: حذف عقد آخر موظف في فندق بيضيّع بيانات الفندق. **Modification**: لو موقع الفندق اتغير لازم نعدله في كل صفوف نفس الفندق، ولو اتعدل في صف واحد بس تبقى البيانات متناقضة.\n٢) الاعتماد الجزئي: NIN → eName، و hotelNo → hotelLocation. التحليل: **EMPLOYEE**(NIN, eName)، **HOTEL**(hotelNo, hotelLocation)، **CONTRACT**(NIN, contractNo, hoursPerWeek, hotelNo) — والـ NIN و hotelNo FK.' },
 { src: 'نهائي ٢٠٢٥ summer (٢٨/٨/٢٠٢٥)', mine: true,
   q: 'Is this relation in 1NF? Justify your answer and decompose if necessary. (StudentID, StudentName, Address, HouseName, HouseColor, Subject, SubjectCost, Grade) — one student has multiple subjects.',
   a: 'الحل: **مش في 1NF** لأن خانة Subject بتتكرر لنفس الطالب (قيم متعددة في نفس الصف / مجموعة متكررة).\nالتحليل: نفصل الطالب عن المواد: **STUDENT**(StudentID, StudentName, Address, HouseName, HouseColor) و **ENROLLMENT**(StudentID, Subject, SubjectCost, Grade) بمفتاح مركب (StudentID, Subject). وبعد كده نشوف الاعتمادات الجزئية عشان نوصل لـ 2NF (لو Subject → SubjectCost يبقى نفصلها في جدول SUBJECT).' },
 { src: 'نهائي ٢٠٢٥ summer (٢٨/٨/٢٠٢٥)', mine: true,
   q: 'صح أم خطأ: Normalization in databases is the process of increasing redundancy to improve performance.',
   a: '**خطأ**. الـ Normalization بتحاول **تقليل** التكرار (redundancy) وتفادي الـ anomalies، وممكن تقلل الأداء شوية لأنها بتزود عدد الجداول والـ joins.' },
 { src: 'نهائي ٢٠٢٥ summer (٢٨/٨/٢٠٢٥)', mine: true,
   q: 'صح أم خطأ: A composite primary key consists of two or more columns.',
   a: '**صح**. المفتاح المركب بيتكون من عمودين أو أكتر، واللي بيحدد الصف هو مجموعهم.' }
],

'db-ch4-l4': [
 { src: 'نهائي ٢٠٢٥ كريديت (د. منى عرفة)', mine: true,
   q: 'صح أم خطأ: Assume the relation R(A, B, C, D, E) is in at least 3NF and (A and B) is FK, C, D → E is a true functional dependency.',
   a: '**خطأ**. في 3NF مفيش اعتماد غير مفتاحي على غير مفتاح (transitive dependency). الاعتماد C, D → E معناه إن E معتمدة على أعمدة مش مفتاح، وده يخالف 3NF إلا لو C,D كانت super key، ومفيش ما يوضح كده.' },
 { src: 'نهائي ٢٠٢٥ كريديت (د. منى عرفة)', mine: true,
   q: 'A company database stores employees (ssn, salary, phone), departments (dno, dname, budget) with employees working in departments, each department managed by an employee, and children of employees (name, age) identified uniquely by name when the parent is known; only one parent works for the company and a child is removed when the parent leaves. Design the database schema in normalized tables.',
   a: 'الحل: **EMPLOYEE**(ssn PK, salary, phone, dno FK→DEPARTMENT). **DEPARTMENT**(dno PK, dname, budget, mgr_ssn FK→EMPLOYEE). **CHILD**(ssn FK→EMPLOYEE, child_name, age) — مفتاح مركب (ssn, child_name) لأن الابن weak entity بيتعرّف بالاسم مع الأب، وبنحط ON DELETE CASCADE عشان لما الموظف يمشي يتشال أطفاله. وكل الجداول في 3NF: كل عمود غير مفتاحي بيعتمد على المفتاح كله ومفيش اعتماد متعدي.' }
],

'db-ch4-l5': [
 { src: 'نهائي ٢٠٢٦ bis (Model No.1)', mine: true,
   q: 'The functional dependency X → Y is full if ...\na. Y contains X\nb. (X − {A}) does not functionally determine Y, for each A ∈ X\nc. Y is not equal to X\nd. Y is a subset of X',
   a: 'الإجابة: **b**. الاعتماد كامل لما مفيش أي attribute في X نقدر نشيلها والاعتماد يفضل صحيح، يعني مفيش اعتماد جزئي.' },
 { src: 'نهائي ٢٠٢٦ bis (Model No.1)', mine: true,
   q: 'X → A1A2…An holds for R exactly when each of X → A1, X → A2, …, X → An holds for R.\na. False   b. True',
   a: 'الإجابة: **True**. الاعتماد على مجموعة أعمدة معناه الاعتماد على كل عمود فيها (قاعدة union/decomposition).' },
 { src: 'نهائي ٢٠٢٦ bis (Model No.1)', mine: true,
   q: 'Decomposition of a functional dependency BC → FD yields ...\na. BCF → D and BCD → F   b. B → F and C → D   c. BC → F and BC → D   d. B → FD and C → FD',
   a: 'الإجابة: **c. BC → F and BC → D**. الاعتماد على مجموعة أعمدة بيتقسم لاعتمادات على نفس الـ determinant، مش على أجزاء منه.' }
],

'db-sql-l1': [
 { src: 'نهائي ٢٠٢٥ كريديت (د. منى عرفة)', mine: true,
   q: 'صح أم خطأ: IN is an operator which is used to compare a value to a specified list of values.',
   a: '**صح**. زي `WHERE dept IN (\'CSE\', \'IS\')`، وبالمثل NOT IN.' },
 { src: 'نهائي ٢٠٢٥ summer (٢٨/٨/٢٠٢٥)', mine: true,
   q: 'صح أم خطأ: To retrieve all columns from a table, you can use the asterisk (*) symbol in SELECT.',
   a: '**صح**. `SELECT * FROM table;` بترجّع كل الأعمدة.' },
 { src: 'نهائي ٢٠٢٦ bis (Model No.1)', mine: true,
   q: 'To create, modify and delete conceptual database schema, we use ...\na. SQL-DML   b. SQL-DDL',
   a: 'الإجابة: **b. SQL-DDL**. CREATE و ALTER و DROP كلها DDL لأنها بتغير تعريف الـ schema.' },
 { src: 'نهائي ٢٠٢٦ bis (Model No.1)', mine: true,
   q: 'Each SQL-DML command is translated by the RDBMS compiler into ...\na. machine language expression   b. spoken language expression   c. high-level language expression   d. relational algebra expression',
   a: 'الإجابة: **d. relational algebra expression**. دي الخطوة اللي بعدها بيتعمل عليها optimization قبل التنفيذ.' },
 { src: 'نهائي ٢٠٢٦ bis (Model No.1)', mine: true,
   q: 'In SQL, the UPDATE command is used for changing the ...\na. attribute values in a table   b. database schema',
   a: 'الإجابة: **a. attribute values in a table**. تغيير الـ schema بيكون بـ ALTER.' }
],

'db-sql-l2': [
 { src: 'نهائي ٢٠٢٥ summer (٢٨/٨/٢٠٢٥)', mine: true,
   q: 'CityCare Hospital schema: Patients(patient_id, name, age, gender, contact, address)، Doctors(doctor_id, name, specialty, contact)، Appointments(appointment_id, patient_id, doctor_id, appointment_date, status, check_in_time)، Billing(appointment_id, fee).\nWrite SQL to: a) list patient names with their doctor names for each appointment  b) find doctors with specialty "Cardiology"  c) display billing details with patient and doctor names  d) total appointments for each doctor  e) all appointments on a given date  f) update the contact number of patient_id = 5.',
   a: 'a) `SELECT p.name, d.name FROM Appointments a JOIN Patients p ON p.patient_id = a.patient_id JOIN Doctors d ON d.doctor_id = a.doctor_id;`\nb) `SELECT name FROM Doctors WHERE specialty = \'Cardiology\';`\nc) `SELECT b.*, p.name AS patient, d.name AS doctor FROM Billing b JOIN Appointments a ON a.appointment_id = b.appointment_id JOIN Patients p ON p.patient_id = a.patient_id JOIN Doctors d ON d.doctor_id = a.doctor_id;`\nd) `SELECT doctor_id, COUNT(*) AS total FROM Appointments GROUP BY doctor_id;`\ne) `SELECT * FROM Appointments WHERE appointment_date = \'2025-08-15\';`\nf) `UPDATE Patients SET contact = \'555-123-9876\' WHERE patient_id = 5;`' }
],

'db-sql-l3': [
 { src: 'نهائي ٢٠٢٥ كريديت (د. منى عرفة)', mine: true,
   q: 'صح أم خطأ: The JOIN clause is used to combine rows from two or more tables.',
   a: '**صح**. الـ JOIN بيربط صفوف من جدولين حسب شرط علاقة بينهم (زي مفتاح أساسي = مفتاح أجنبي).' },
 { src: 'نهائي ٢٠٢٥ كريديت (د. منى عرفة)', mine: true,
   q: 'صح أم خطأ: Duplicate columns are caused by bad designs for a relational database that may lead to erroneous results for certain JOIN operations.',
   a: '**صح**. لو نفس العمود اتخزن في أكتر من جدول من غير ربط واضح، الـ join بيطلع صفوف مكررة ونتائج غلط (وده اسمه Cartesian product غير مقصود).' }
]

  };
  for (var k in more) {
    EXAM_QUESTIONS[k] = (EXAM_QUESTIONS[k] || []).concat(more[k]);
  }
})();
