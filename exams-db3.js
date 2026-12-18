/* Database exam questions: midterm 2025-2026 models A and B (13/11/2025). Answers by us. */
(function () {
    var A = 'ميدتيرم ٢٠٢٥-٢٠٢٦ - Model A (١٣ نوفمبر ٢٠٢٥ - د. كرم جودة و د. منى عرفة و د. شيماء طلعت)';
    var B = 'ميدتيرم ٢٠٢٥-٢٠٢٦ - Model B (١٣ نوفمبر ٢٠٢٥ - نفس اللجنة)';
    function add(src, lid, arr) {
        arr.forEach(function (e) { e.src = src; e.mine = true; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    }

    add(A, 'db-ch1-l1', [
        { q: 'What is the main purpose of a Database Management System (DBMS)?\nA) To design computer hardware   B) To manage and maintain databases efficiently   C) To compile high-level programming languages   D) To perform operating system tasks',
          a: 'الإجابة: **B**. الـ DBMS بيدير التخزين والوصول والتحكم في البيانات، مش بيعمل هاردوير ولا يترجم لغات.' },
        { q: 'Which of the following best describes data independence?\nA) The ability to access data without authorization   B) Isolation of application programs from data storage details   C) Direct manipulation of data files by users   D) Manual data backup without system help',
          a: 'الإجابة: **B**. نفس السؤال اللي في ميدتيرم ٢٠٢٦ بنفس الإجابة.' },
        { q: 'The physical (internal) schema focuses on:\nA) User views   B) Logical relationships   C) Data storage and access paths   D) SQL syntax',
          a: 'الإجابة: **C**. الـ internal schema بيوصف إزاي البيانات متخزنة فعليًا (files، indexes، access paths).' },
        { q: 'In a DBMS, the conceptual schema describes:\nA) Physical storage details   B) The logical structure of the entire database   C) The user interface layout   D) The hardware used to store data',
          a: 'الإجابة: **B**. الـ conceptual schema هو الصورة المنطقية الكاملة للداتابيز (الجداول والعلاقات والقيود).' }
    ]);

    add(A, 'db-ch2-l2', [
        { q: 'When a record in the referenced table is deleted and we want the connected records in the referencing table to be deleted automatically, which action should be applied?\nA) ON UPDATE RESTRICT   B) ON DELETE NO ACTION   C) ON DELETE CASCADE   D) ON DELETE SET NULL',
          a: 'الإجابة: **C) ON DELETE CASCADE**.' },
        { q: 'Superkey can contain both key and foreign key.\nA) True   B) False',
          a: 'الإجابة: **A) True**. الـ superkey أي مجموعة أعمدة بتحدد الصف بشكل فريد، وينفع تحتوي مفتاح أساسي ومفتاح خارجي مع بعض.' },
        { q: 'An instance of a relation is:\nA) Table schema   B) Set of tuples   C) All schemas   D) Data model',
          a: 'الإجابة: **B) Set of tuples**. الـ instance = البيانات الموجودة دلوقتي، والـ schema = التصميم.' }
    ]);

    add(A, 'db-ch1-l3', [
        { q: 'Which of the following is not a desired property of a DBMS?\nA) Fast   B) Secure   C) Integrable   D) Unstructured',
          a: 'الإجابة: **D) Unstructured**. الـ DBMS بيدير بيانات منظمة (structured) ومحددة الـ schema، والـ unstructured بيانات من غير تنظيم.' },
        { q: 'Integrity constraints ensure:\nA) Speed   B) Accuracy   C) Security   D) Compression',
          a: 'الإجابة: **B) Accuracy**. القيود بتمنع القيم الغلط، فبتحافظ على دقة البيانات (وبالتالي اتساقها).' },
        { q: 'Constraints in DEFERRED mode checked:\nA) Immediately   B) At commit   C) Before insert   D) Never',
          a: 'الإجابة: **B) At commit**. القيد المؤجل بيتفحص في نهاية المعاملة.' },
        { q: 'Complete: A ......... in one referencing relation refers to the primary key in the referenced relation.',
          a: '**foreign key**. ده تعريف الـ FK بالحرف: عمود في جدول بيشاور على المفتاح الأساسي في جدول تاني.' },
        { q: 'Complete: The Computer System (CS) consists of ........., ........., and .........',
          a: 'المكوّنات المعروفة: **hardware** (الأجهزة)، **software** (البرامج والـ DBMS)، **data** (البيانات نفسها) — وبيكملها في بعض الكتب **people** (المستخدمين والـ DBA) و **procedures** (الإجراءات).' },
        { q: 'Complete: The ......... is the RDBMS component which is responsible in producing query plan.',
          a: '**query compiler**. بيحوّل الـ SQL لخطة تنفيذ، والـ execution engine بينفذها.' },
        { q: 'Complete: Database implementor is responsible for .........',
          a: '**كتابة البرامج والتطبيقات اللي بتستخدم الداتابيز** (designing and coding the application programs). الـ DBA مسؤول عن التصميم والإدارة، والـ implementor بيكتب الكود اللي بيتعامل مع البيانات.' }
    ]);

    add(A, 'db-ch2-l2', [
        { q: 'Design a DB schema and state the primary and foreign key for each relation: a salesperson may manage many other salespeople, and is managed by only one. Salesperson has Id, name, phone. A salesperson can be an agent for many customers; a customer has Id, name, address and is managed by one salesperson. A customer can place many orders; an order has Id and date and is placed by one customer. An order lists many inventory items; an item has Id, price, description and may be listed on many orders.',
          a: 'الجداول:\n- `SALESPERSON(Sid, Name, Phone, ManagerId)` — PK: Sid، FK: ManagerId → SALESPERSON(Sid) (علاقة recursive).\n- `CUSTOMER(Cid, Name, Address, Sid)` — PK: Cid، FK: Sid → SALESPERSON.\n- `ORDERS(Oid, OrderDate, Cid)` — PK: Oid، FK: Cid → CUSTOMER.\n- `ITEM(Iid, Price, Description)` — PK: Iid.\n- `ORDER_ITEM(Oid, Iid)` — PK: (Oid, Iid)، FK: Oid → ORDERS و Iid → ITEM (علاقة many-to-many).' }
    ]);

    add(B, 'db-ch1-l1', [
        { q: 'Which of the following best defines a Database?\nA) A collection of unorganized data   B) A description of operating system files   C) An organized collection of data describing activities within an organization   D) A set of programs for file management',
          a: 'الإجابة: **C**. الداتابيز بيانات منظمة ومترابطة بتوصف نشاط المؤسسة، مش مجرد ملفات ولا برامج.' },
        { q: 'Why is an Operating System not suitable for managing large databases?\nA) It cannot handle multiple users   B) It transfers the entire file to memory   C) It cannot store files   D) It is slower in booting',
          a: 'الإجابة: **B**. نظام الملفات بيقرأ الملف كله للذاكرة عشان يوصل لسجل واحد، وده مستحيل مع داتابيز كبيرة. (الـ OS أصلًا بيدير مستخدمين، لكن مفيش عنده طبقة استعلام ولا فهرسة.)' },
        { q: 'XML is used to represent which type of data?\nA) Structured   B) Binary   C) Unstructured   D) Semi-structured',
          a: 'الإجابة: **D) Semi-structured**. الـ XML فيه وسوم بتنظم جزء من المعنى، لكنه مش جدول بصرامة الـ relational.' }
    ]);

    add(B, 'db-sql-l1', [
        { q: 'In SQL, what does the CHECK (gpa >= 0 AND gpa <= 4) constraint ensure?\nA) GPA values cannot be null   B) GPA values must be between 0 and 4   C) GPA values must be integers   D) GPA values are defaulted to 0',
          a: 'الإجابة: **B**. الـ CHECK بيحدد المدى بس؛ الـ NULL ليه قيد NOT NULL، والقيمة الافتراضية ليها DEFAULT.' },
        { q: 'What happens when DELETE FROM Students WHERE sid = 50000; is executed, given ON DELETE CASCADE?\nA) The student and all corresponding enrollments are deleted   B) Only the student record is deleted   C) The deletion is rejected   D) The studid values in Enrolled are set to null',
          a: 'الإجابة: **A**. الـ CASCADE بيمسح الصفوف المرتبطة في الجدول اللي فيه الـ FK.' },
        { q: 'Given the command: ALTER TABLE Students DROP gpa; What happens to existing tuples?\nA) They are deleted from the table   B) The gpa column is removed from all tuples   C) A null value replaces the gpa field   D) The table is truncated',
          a: 'الإجابة: **B**. الـ DROP COLUMN بيشيل العمود من تعريف الجدول، فبيختفي من كل الصفوف الموجودة، والصفوف نفسها بتفضل.' }
    ]);

    add(B, 'db-ch1-l3', [
        { q: 'Which of the following correctly matches a DBMS component with its function?\nA) Query Compiler → Executes SQL statements directly   B) Buffer Manager → Manages data pages in main memory   C) Log Manager → Handles user queries   D) Scheduler → Handles hardware-level data storage',
          a: 'الإجابة: **B**. الـ Buffer Manager بيدير الصفحات في الذاكرة، والـ query compiler بيعمل خطة، والـ log manager بيسجل التغييرات.' },
        { q: 'In the three-level data description in DBMS, which level provides the user\'s view of data?\nA) Conceptual level   B) Internal level   C) External level   D) Physical level',
          a: 'الإجابة: **C) External level**. ده مستوى الـ views اللي كل مستخدم أو تطبيق بيشوفه.' },
        { q: 'Atomicity means a transaction must be completed fully or not at all.\nA) True   B) False',
          a: 'الإجابة: **A) True**. ده أول حرف في ACID: المعاملة إما تتنفذ كلها أو مفيش حاجة تتنفذ.' },
        { q: 'If a constraint is declared as DEFERRABLE INITIALLY DEFERRED, what does it imply?\nA) The constraint is never checked   B) The constraint is checked immediately after each SQL statement   C) The constraint is checked at the end of the transaction   D) The constraint applies only to views',
          a: 'الإجابة: **C**. بيتأجل لحد نهاية المعاملة (commit)، وممكن تخليه IMMEDIATE وقت ما تحب.' },
        { q: 'Complete: Query compiler component is used in RDBMS to produce .........',
          a: '**query plan** (خطة تنفيذ). الـ query compiler بيفحص الـ SQL ويختار أفضل طريقة للتنفيذ (أي index، أي join order).' },
        { q: 'Complete: DBA is responsible for ........., ......... and .........',
          a: 'أي تلاتة من دول: **تصميم الـ schema**، **إدارة الصلاحيات والأمان**، **النسخ الاحتياطي والاسترجاع**، **مراقبة الأداء وضبطه**، **إدارة التخزين**. الـ DBA هو المسؤول إن الداتابيز شغالة وآمنة وبياناتها محفوظة.' },
        { q: 'Complete: To delete a relation R write the command .........',
          a: '`DROP TABLE R;` — بيمسح الجدول وتعريفه وبياناته.' },
        { q: 'Complete: SQL has one basic statement for retrieving information from a database; the ......... statement.',
          a: '**SELECT**. هو الأساس اللي بيتبني عليه الاستعلام، ومعاه WHERE و GROUP BY و ORDER BY.' }
    ]);

    add(B, 'db-ch2-l2', [
        { q: 'Design a DB schema (state primary and foreign keys) for: books each with title, publisher and year; authors with a name; members with name and address; borrowing records tracking issue date, return date and fine. Each book has one or more authors, and a member can borrow multiple books.',
          a: 'الجداول:\n- `BOOK(BookId, Title, Publisher, Year)` — PK: BookId.\n- `AUTHOR(AuthorId, Name)` — PK: AuthorId.\n- `BOOK_AUTHOR(BookId, AuthorId)` — PK: (BookId, AuthorId)، FK: BookId → BOOK و AuthorId → AUTHOR (الكتاب له أكتر من مؤلف ⇒ many-to-many).\n- `MEMBER(MemberId, Name, Address)` — PK: MemberId.\n- `BORROW(MemberId, BookId, IssueDate, ReturnDate, Fine)` — PK: (MemberId, BookId, IssueDate)، FK: MemberId → MEMBER و BookId → BOOK.\nلو عايزين كل عملية استعارة ليها رقم لوحدها: `BORROW(BorrowId PK, MemberId FK, BookId FK, IssueDate, ReturnDate, Fine)`.' }
    ]);
})();
