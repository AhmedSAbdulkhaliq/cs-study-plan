/* Bilingual layer for the Database lessons: Arabic untouched, English added per block.
   spec.b / spec.p are aligned to the block index, spec.q to the question index. */
(function () {
    function setBlocks(list, spec) {
        if (!list || !spec) return;
        spec.forEach(function (v, i) {
            var b = list[i];
            if (!b || v === null || v === undefined) return;
            if (typeof v === 'string') b.en = v;
            else if (Array.isArray(v)) b.enItems = v;
            else if (v.head && v.rows) { b.enHead = v.head; b.enRows = v.rows; }
            else if (v.en) { b.en = v.en; if (v.title) b.enTitle = v.title; }
        });
    }
    function setQs(list, spec) {
        if (!list || !spec) return;
        spec.forEach(function (v, i) {
            var q = list[i];
            if (!q || !v) return;
            if (v.q) q.qe = v.q;
            if (v.a) q.ae = v.a;
        });
    }
    function lesson(id, spec) {
        var l = LESSONS[id];
        if (!l) return;
        if (spec.intro) l.introEn = spec.intro;
        setBlocks(l.blocks, spec.b);
        setBlocks(l.practical, spec.p);
        setQs(l.questions, spec.q);
    }

    lesson('db-ch1-l1', {
        intro: "Before any SQL, four words have to be fixed in your head: data, information, database and DBMS. This lesson comes from your textbook and Dr Mona's slides, and it ends with real SQL that you write yourself.",
        b: [
            "A database is not a file and a DBMS is not a program that opens a file. The database is the organization of the data, and the DBMS is the program that manages that organization.",
            "1. Data, information and metadata",
            ["**Data**: facts about things and events that can be stored on a computer, such as numbers, text, images and sound. Example: \"Ahmed, 3.17, third year\".",
             "**Information**: data after it has been processed into something useful for a decision. Example: \"Ahmed scored 3.17, so he is above the class average of 2.85\".",
             "**Metadata**: data that describes the data itself, such as the type of a field, its size and the allowed values. Example: \"the student id is seven digits and cannot be repeated\"."],
            "The difference between the three is not quantity but context. The number 3.17 alone is data; inside a table called students next to the class average it becomes information; and the rule that a GPA lies between 0 and 4 is metadata.",
            "2. A database is entities plus relationships",
            "The textbook definition: an organized collection of logically related data that describes the activities of an organization. In short, a set of **entities and the relationships between them**.",
            "In the university example the entities are students, instructors, courses and rooms, and the relationships are a student enrolling in a course, an instructor teaching a course and a course being scheduled in a room. Once you hold that picture, the ER model later is just a drawing of the same idea.",
            "3. What a DBMS is, and why the operating system is not enough",
            "A DBMS is software, a set of programs that work as one unit, that manages and maintains databases. The textbook gives three reasons why the operating system is not sufficient:",
            ["**The whole file is moved into memory**: the OS transfers the entire file into main memory if anyone wants to touch any part of it, while a database reaches terabytes and memory is measured in gigabytes, so that is impossible.",
             "**Security is only a password**: it cannot let each user see only the part of the data they are allowed to see.",
             "**A script for every question**: a separate script has to be written for every question, and those scripts become extremely complex over large data."],
            "The DBMS solves it like this:",
            ["**The file becomes pages**: data is organized as pages, each holding records, so only the needed pages are brought into memory.",
             "**One language, SQL**: you query the data instead of writing a script for every question.",
             "**Data independence**: whoever writes the application does not need to know how the data is stored.",
             "**Ready-made libraries and interfaces**: built-in functions and interfaces for handling data make development much faster."],
            "A DBMS has to be Fast, Integrable, meaning it preserves data integrity after every operation, and Secure, meaning permissions per user and privacy of the data.",
            "4. Why the old file-processing approach failed",
            ["**Duplicate data**: the same student data is repeated across several files, which wastes space and creates contradictions.",
             "**Program-data dependence**: any change in the file layout breaks the programs that read it.",
             "**Limited data sharing**: there is no central control, and every department keeps its own version of the truth.",
             "**Non-standard formats**: each program creates files its own way and there is no shared language."]
        ],
        p: [
            "Your first database in MySQL Workbench",
            "Open Workbench, connect to the server and run the following in order:", null,
            ["**CREATE DATABASE** creates the container that will hold the tables, named university.",
             "**CREATE TABLE** defines an entity called students with its attributes and their types; this definition is the schema.",
             "**USE** selects the database you are working in, and without it MySQL answers with error 1046."],
            "Error 1046 means you are not standing inside a database. Select the database first with USE, then run the statement that follows."
        ],
        q: [
            { q: "What is the difference between data and information? Give an example from a students table.",
              a: "Data is the raw facts, such as the rows (1, Ahmed, 3.17) and (2, Mona, 2.80). Information is what results when that data is processed into something meaningful, such as the ranking of the students or the fact that Ahmed is above the class average." },
            { q: "What is metadata? Give an example from the CREATE TABLE you wrote.",
              a: "Metadata is data that describes the data: the types of the columns, their sizes and the constraints on them. In the CREATE TABLE, student_id is INT and a primary key, and name is VARCHAR(50) and NOT NULL." },
            { q: "Define a database in the textbook's words, and say what the entities and relationships are in the university example.",
              a: "An organized collection of logically related data, or in short a set of entities and the relationships between them. In the university the entities are students, instructors, courses and rooms, and the relationships are enrollment, teaching and scheduling." },
            { q: "Give three reasons why the operating system is not suitable for managing a database.",
              a: "It moves the whole file into memory, its security is only a password, and every question needs its own script, which becomes very complex over large data." },
            { q: "A DBMS must have three properties. Name them and say what each one solves.",
              a: "Fast, so it answers any operation quickly; Integrable, so it keeps the data consistent after any change; and Secure, so each user sees only what they are allowed to see." },
            { q: "What did the DBMS change to solve the problem of moving the whole file into memory?",
              a: "It changed the idea of a file: data is stored as pages, each page holding a set of records, so only the pages needed for an operation are brought into memory instead of the entire file." }
        ]
    });

    lesson('db-ch1-l2', {
        intro: "The rest of Chapter 1: how we describe data before storing it. Three levels of description, the difference between the schema and the data itself, and who works on a database.",
        b: [
            "The schema is the drawing and the data is what is inside it. The DBMS separates them through levels of description, so that changing the drawing or the storage does not break the programs.",
            "1. What a data model is",
            "A data model is a template containing a set of high-level constructs for describing data, and those constructs hide the storage details. You do not tell the database \"store this in block number so-and-so\", you describe the shape only.",
            ["**Relational model**: from 1970 and still dominant, and the whole textbook is about it. Oracle, DB2 and MySQL are all relational.",
             "**Semantic model (ER)**: a higher-level model that helps you make a preliminary description of the organization and then translate it into a design. Its best-known form is the Entity-Relationship model.",
             "**Older and other models**: hierarchical, network, deductive, object-oriented and object-relational."],
            "A model is not a database; a model is a way of describing. MySQL uses the relational model, and the ER model is what you draw with before writing any SQL.",
            "2. Schema and data: the drawing and what is inside it",
            ["**Database schema**: the description of the data in the database model: the tables, columns, types and constraints. This is what you wrote in CREATE TABLE.",
             "**Data (instance)**: the actual data at a particular moment, the rows you inserted with INSERT. It changes every day while the schema stays the same."],
            "The schema says that students has student_id, name and gpa. Today the table holds two students and tomorrow three, while the schema is unchanged. That is what lets the DBMS validate any new INSERT before accepting it.",
            "3. Three levels of description, and where data independence comes from",
            ["**External level**: tailored views for each user or group, deciding who sees what. A database can have more than one.",
             "**Conceptual (logical) level**: the description of the data in the DBMS model, which is the basic design. There is exactly one per database.",
             "**Physical (internal) level**: how the data is actually stored on disk: the file organization and the indexes that speed up access."],
            "Because the application sees only the external level, you can change the storage or add an index without touching the application code. This is the most important property the DBMS provides.",
            "4. Who works on a DBMS",
            ["**DBMS designers and implementers**: the people who build the DBMS itself.",
             "**Database application programmers**: the people who write the applications.",
             "**End users**: the people who store and use the data through applications.",
             "**DBA**: responsible for designing the conceptual and physical schemas, and for permissions, security and maintenance."]
        ],
        p: [
            "See the three levels in Workbench", null,
            ["**DESCRIBE** shows the schema: the columns, their types and the keys. That is metadata.",
             "**CREATE VIEW** makes a tailored view for a particular user, which is the external level.",
             "**EXPLAIN** shows the execution plan, which is the physical level at work."],
            "Run EXPLAIN before and after creating the index and watch the key column change. That is exactly what the textbook means by the physical level controlling access speed without affecting the logical design."
        ],
        q: [
            { q: "Define a data model, and say why the textbook focuses on the relational model.",
              a: "A data model is a template of high-level constructs that describe data and hide the storage details. The textbook focuses on the relational model because it is the dominant model in real systems and in the marketplace, and the major DBMS products are relational." },
            { q: "What is a semantic data model, and what is its best-known example?",
              a: "A model at a higher level of abstraction that helps the designer produce a good preliminary description of the data; its best-known example is the Entity-Relationship model." },
            { q: "What is the difference between the schema and the instance? Give an example from a students table.",
              a: "The schema is the fixed description: students has student_id, name and gpa. The instance is the data itself at a given moment, so two rows today and three tomorrow, with the schema unchanged." },
            { q: "Order the three levels of description, and say which one can repeat.",
              a: "External, then conceptual, then physical. The external level is the one that can occur many times, while there is exactly one conceptual and one physical level." },
            { q: "What is data independence, and which level isolates the application from changes in storage?",
              a: "Data independence means application programs are isolated from changes in the structure or the storage of the data. The physical level isolates the application from storage details, and the conceptual level isolates it from changes to the logical structure." },
            { q: "Who is the DBA, and name two of their duties.",
              a: "The database administrator is responsible for the database: designing the conceptual and physical schemas, managing permissions and security, and maintaining the system." }
        ]
    });

    lesson('db-ch1-l3', {
        intro: "This lesson completes Chapter 1: the classification of SQL commands and the components of a DBMS. These are theory questions that appear in the exam.",
        b: [
            "SQL is divided into four families: DDL for definition, DML for changing the data, DQL for querying, and DCL for permissions, together with TCL for transactions.",
            "1. DDL, the data definition language",
            ["`CREATE`: creates a table or a database.",
             "`ALTER`: changes the structure of a table, adding a column or changing its type.",
             "`DROP`: removes the table itself with all its data.",
             "`TRUNCATE`: empties the table of data while keeping its structure.",
             "DDL statements are recorded in the data dictionary and commit automatically."],
            "2. DML and DQL",
            ["DML: `INSERT`, `UPDATE` and `DELETE` change the data itself and can be rolled back.",
             "DQL: `SELECT`, which only reads.",
             "The important difference: `DELETE` removes rows and can be rolled back, while `DROP` removes the whole table."],
            "3. The components of a DBMS",
            ["**Query processor**: parses the query and optimizes its execution plan; it contains the parser and the optimizer.",
             "**Storage manager**: deals with the files, the buffer and the indexes.",
             "**Transaction manager**: guarantees ACID and recovery.",
             "**Data dictionary (catalog)**: keeps the data about the data, which is the metadata."],
            "4. Levels of abstraction",
            ["**Physical level**: how the data is actually stored.",
             "**Logical level**: the tables and relationships the programmer sees.",
             "**View level**: the views the user sees.",
             "**Data independence**: a change at one level does not affect the level above it."]
        ],
        p: [
            "Try it in MySQL Workbench", null,
            "`TRUNCATE` and `DROP` cannot be rolled back in MySQL, so try them only on a test database."
        ],
        q: [
            { q: "What is the difference between DDL and DML?",
              a: "DDL defines the structure of the database with CREATE, ALTER and DROP, and it commits automatically. DML changes the data with INSERT, UPDATE and DELETE, and it can be rolled back." },
            { q: "What is the difference between DELETE and TRUNCATE?",
              a: "DELETE removes specific rows with a WHERE condition and can be rolled back, while TRUNCATE empties the whole table quickly with no condition and is not rolled back in MySQL." },
            { q: "What is the job of the query optimizer?",
              a: "It chooses the best execution plan for the query, such as which index to use and in what order to join, in order to minimize the cost." },
            { q: "What does data independence mean?",
              a: "A change at the storage level or in the logical structure requires no change in the programs that use the level above it." },
            { q: "Why do we write USE db before any command?",
              a: "To select the database we are working on. Without it MySQL returns error 1046: no database selected." }
        ]
    });

    lesson('db-ch2-l1', {
        intro: "Back to the textbook. Chapter 2 is the most important chapter in the course because everything after it is built on it: the tables, the keys and the constraints. Here you learn what a relation really is, and the vocabulary the exam uses.",
        b: [
            "A relation is a table. Its schema is the columns and their types, and its instance is the rows inside it right now. The degree is the number of columns and the cardinality is the number of rows.",
            "1. What a relation is",
            "A relational database is built on the relational data model, the basic model in commercial applications to this day. Its basic unit is called a **relation**, which, without the intimidating name, is a **table** of rows called tuples.",
            "Every relation has two things: a **relation schema**, which is the description, and a **relation instance**, which is the data itself. The schema fixes the table name, the name of each column, its type and its domain. The domain is the set of allowed values, for example a domain called string whose set of values is all text.",
            null,
            "This schema says there is a table called Students with five columns, each with a type and a domain. If it holds six rows, its instance is six rows.",
            "2. Degree, cardinality and rules you must memorize",
            ["**Degree**: the number of columns in the table. Students has degree 5.",
             "**Cardinality**: the number of rows, the tuples, in the instance. Six students means a cardinality of 6.",
             "**No two rows are identical**: a relation is defined as a set of distinct rows, so duplicates are not allowed.",
             "**Order does not matter**: a table is a set, so neither the order of the rows nor the order of the columns carries meaning."],
            "Degree belongs to the schema and cardinality belongs to the instance. Adding rows does not change the degree but does change the cardinality, while adding a column raises the degree.",
            "3. The relational database schema",
            "The whole database is a collection of relations. In the university example the entities, students, instructors, departments, courses and rooms, and the relationships between them, enrollment, teaching and scheduling, all become relations:",
            null,
            "Notice that Enrolled and Teaches are not entities but relationships, and they also became tables. Any many-to-many relationship between two entities must become a table of its own.",
            "4. The physical schema",
            "In any RDBMS the conceptual level is the relational database schema, while the physical schema describes how that data is actually stored on disk.",
            ["**File organization**: storing the tables as unordered files of records, or as pages.",
             "**Indexes**: extra structures that speed up the search, built on particular columns such as the first column of Students or the sal column of Faculties.",
             "**The decision follows how the data is read**: that is why the index goes on the column you filter by most."],
            "5. The external schema and views",
            "A database has exactly one **conceptual schema** and one **physical schema**, but it may have **several external schemas**, each built for a particular group of users. An external schema consists of views and relations taken from the conceptual schema.",
            "A **view** is a relation in shape, but its rows are **not stored**; it is computed on demand from its definition. The textbook example is a view called Courseinfo holding cid, fname and enrollment, so a student can see the instructor name and the number of enrolled students without seeing the base tables.",
            null,
            "Because a view is computed from tables that already exist, storing it would be redundancy that takes space, and worse it would create inconsistency: enroll a student in Enrolled without updating enrollment in the view and the data is wrong. That is why it is always computed from the source."
        ],
        p: [
            "Build the table and the view yourself", null,
            ["This table has degree 5, five columns, and cardinality 3, three rows.",
             "The view stores nothing: add a student to students2 and the view shows it immediately."]
        ],
        q: [
            { q: "Define a relation, a relation schema and a relation instance.",
              a: "A relation is a table of rows, the tuples. The schema fixes the table name and the name, type and domain of each column, while the instance is the set of rows present at a given moment." },
            { q: "What is a domain? Give an example from the Students table.",
              a: "The domain is the set of allowed values for a column. The age column has the domain integer and the gpa column has the domain real, and a value outside the domain is rejected." },
            { q: "What is the difference between degree and cardinality? If you add a row, which one changes?",
              a: "Degree is the number of columns and cardinality is the number of rows. Adding a row changes the cardinality only; the degree changes only when a column is added." },
            { q: "Why can no two rows be identical in a relation, and why does the order of rows not matter?",
              a: "Because a relation is defined mathematically as a set of distinct rows, and a set has no duplicates and no order. The order of the columns does not matter for the same reason." },
            { q: "The university database has entities and relationships. Give an example of each and say which became a table.",
              a: "Entities: Students, Courses and Faculties. Relationships: Enrolled, a student registering in a course, and Teaches, an instructor teaching a course. Both kinds became tables, and a many-to-many relationship must become its own table." },
            { q: "What is the difference between the conceptual schema and the physical schema?",
              a: "The conceptual schema is the relational database schema itself, the tables, columns and relationships. The physical schema describes how that data is stored on disk, including file organization and indexes." },
            { q: "How many conceptual, physical and external schemas can one database have?",
              a: "One conceptual schema, one physical schema, but any number of external schemas, each designed for a particular group of users." },
            { q: "What is a view, and why do we use one instead of storing the table itself?",
              a: "A view is a relation in shape whose rows are not stored but computed from its definition. We use it to give a user exactly the columns and rows they need, to hide the rest, and to avoid the redundancy and inconsistency that storing the derived data would create." }
        ]
    });

    lesson('db-ch2-l2', {
        intro: "This is the part that is asked in almost every exam: the constraints and the types of key. The whole idea is that the DBMS does not merely store, it rejects any data that breaks your rules.",
        b: [
            "An integrity constraint is a condition on the schema, and the DBMS rejects any modification that violates it. The three most important are the domain constraint, the primary key and the foreign key.",
            "1. What an integrity constraint is",
            "Integrity constraints are conditions defined on the database schema that restrict the data that may be stored. Any instance satisfying all of them is a **legal instance**, and the RDBMS permits legal instances only.",
            "2. The domain constraint",
            "A value appearing in any column must belong to the domain associated with that column. If gpa is of type real with a domain from 0 to 4, then writing 5 or 'A' violates the constraint.",
            null,
            "3. Keys: from candidate to primary",
            "The key constraint says that a particular set of fields is the **smallest** set that identifies a row uniquely. Such a set is a **candidate key**; a relation may have several candidate keys and the designer chooses one of them as the **primary key**.",
            ["**First condition**: no two distinct rows have the same values in all the fields of the key.",
             "**Second condition**: no subset of the key identifies a row on its own, which means the key is minimal.",
             "**Super key**: any set of fields that contains a candidate key. For example (sid) is a key and (sid, name) is a super key because it is larger than necessary.",
             "**Primary key**: the candidate key the designer chose as the main identifier of the relation."],
            "1) Every relation must have a primary key. 2) A primary key can never be NULL. 3) It must be almost unchanging: a person's address cannot be a key because it changes, while a national id can. 4) It must not be edited repeatedly.",
            "4. Foreign keys and referential integrity",
            "If you have Enrolled(studid, cid, grade), the studid must exist in Students as sid. Here studid is a **foreign key** pointing to Students.",
            ["The foreign key in the referring table must match the **primary key** of the referenced table.",
             "It must have the same number of columns and compatible types, although the names may differ.",
             "There may be students enrolled in no course at all, since not every row in Students must appear in Enrolled, but every studid in Enrolled must appear in Students.",
             "A foreign key may point to the same table, as manager_id does in employees."],
            "5. What happens when you delete a row others point to",
            "This is where people get confused. When you delete a row from the parent table, SQL gives you four choices:",
            ["**NO ACTION**, the default: refuse the deletion, which is what MySQL does with error 1451.",
             "**CASCADE**: delete every row that points to it at the same time.",
             "**SET NULL**: set the foreign key in those rows to NULL, provided the column allows NULL.",
             "**SET DEFAULT**: set it to a specified default value, which is rare and not supported everywhere."],
            null,
            "In Enrolled the primary key is (studid, cid) together, meaning a student has one grade per course. To allow more than one grade for the same student in the same course you would have to change the primary key."
        ],
        p: [
            "Watch the DBMS reject the data", null,
            ["The first two INSERT statements succeed and the next three are rejected one after another.",
             "They are rejected by the CHECK constraint and the PRIMARY KEY, and the error message names the constraint that refused."]
        ],
        q: [
            { q: "What is a legal instance?",
              a: "An instance that satisfies every integrity constraint defined on the schema; the RDBMS permits legal instances only." },
            { q: "Define a candidate key with its two conditions.",
              a: "A set of fields that identifies every row uniquely, where 1) no two rows have the same values in all its fields, and 2) no subset of it identifies a row on its own, so it is minimal." },
            { q: "What is the difference between a candidate key, a primary key and a super key?",
              a: "A candidate key is a minimal set of fields that identifies a row uniquely. The primary key is the candidate key chosen by the designer, and a super key is any set of fields containing a candidate key." },
            { q: "Give three properties of the primary key.",
              a: "Every relation must have one, it can never be NULL, and it must be stable, meaning it does not change over time." },
            { q: "What is a foreign key, and what condition must hold between it and the other table?",
              a: "A column in a table that references the primary key of another table. It must match that primary key in number of columns and compatible types, though the names may differ, and every value must exist in the referenced table." },
            { q: "Must every row of the parent table appear in the child table?",
              a: "No. A student may be enrolled in no course. The requirement runs the other way: every studid in Enrolled must exist in Students." },
            { q: "Name four ways of handling the deletion of a row that a foreign key points to.",
              a: "NO ACTION, which refuses the deletion and is the default; CASCADE, which deletes the referencing rows; SET NULL, which sets the foreign key to NULL; and SET DEFAULT, which sets it to a default value." },
            { q: "Can a foreign key reference the same table? Give an example.",
              a: "Yes. In employees the manager_id column references employee_id in the same table, because a manager is an employee." }
        ]
    });


    lesson('db-ch2-l3', {
        intro: "The last part of Chapter 2: how to write the schema itself in SQL, how to insert, update and delete data, and how to undo a mistake with ROLLBACK. All of it comes from your Practice 9 sheet.",
        b: [
            "DDL describes the structure: CREATE, ALTER and DROP. DML changes the data: INSERT, UPDATE and DELETE. TCL fixes or reverses it: COMMIT and ROLLBACK.",
            "1. DDL: defining a table with all its constraints",
            "SQL DDL does not only define tables; it also defines column types, integrity constraints, indexes, permissions and the storage layout.",
            null,
            ["`NOT NULL` makes the value mandatory, and `DEFAULT` supplies the value when you do not enter one.",
             "`CHECK` puts a condition on the value, such as a gpa between 0 and 4.",
             "`UNIQUE` says this set of columns must be unique, and it is used for candidate keys.",
             "`PRIMARY KEY` chooses the primary key, and there is only one per table.",
             "A constraint can be given a name with `CONSTRAINT name`, which makes the error messages readable and lets you drop it later."],
            "2. ALTER and DROP",
            null,
            ["`ADD` adds a new column, and all existing rows get NULL in it.",
             "`DROP COLUMN` removes the column and its data for good.",
             "`DROP TABLE` removes the whole table from the schema and you cannot reach it again."],
            "3. DML: INSERT, UPDATE and DELETE",
            null,
            "The WHERE clause is applied first and decides the rows, then SET computes the new values. When you use the column itself in the calculation, the right-hand side sees the **old** value, which is why gpa = gpa - 0.1 works correctly.",
            "4. COMMIT and ROLLBACK",
            ["**COMMIT**: makes every change since the last commit permanent.",
             "**ROLLBACK**: undoes everything back to the last commit.",
             "**TRUNCATE TABLE**: empties the whole table quickly, but in MySQL it is **not** undone by ROLLBACK.",
             "In MySQL Workbench autocommit is on by default, so each statement commits on its own; to experiment with ROLLBACK you must start a transaction with START TRANSACTION first."],
            "5. What if a statement violates the constraints",
            "The DBMS rejects the whole statement. The domain, primary key and unique constraints are clear: any INSERT, UPDATE or DELETE that violates them is refused. The foreign key is subtler because the system may try to repair the situation instead of refusing, which is the CASCADE and NO ACTION behaviour from the previous lesson."
        ],
        p: [
            "The whole of Practice 9 on MySQL", null,
            ["`CREATE TABLE ... AS SELECT` in MySQL copies the data only, **without** the primary key and the other constraints. That is an important difference from Oracle."]
        ],
        q: [
            { q: "What is the difference between DDL and DML? Give an example of each.",
              a: "DDL describes the structure itself, with CREATE TABLE, ALTER TABLE and DROP TABLE. DML changes the data with INSERT, UPDATE and DELETE, and it can be rolled back." },
            { q: "Write a CREATE TABLE for a Students table with sid as primary key, a mandatory login with a default, and a gpa between 0 and 4.",
              a: "CREATE TABLE Students (sid CHAR(20) PRIMARY KEY, name CHAR(30), login CHAR(20) NOT NULL DEFAULT '0000', age INT, gpa REAL NOT NULL CHECK (gpa >= 0 AND gpa <= 4)); using PRIMARY KEY, NOT NULL with DEFAULT, and CHECK on gpa." },
            { q: "What is the difference between UNIQUE and PRIMARY KEY?",
              a: "UNIQUE defines a candidate key and a table may have several of them, while PRIMARY KEY is the candidate key chosen as the main identifier, only one per table, and it can never be NULL." },
            { q: "How do you add a phone column to Faculties and how do you remove the sal column?",
              a: "With ALTER TABLE: ADD for the new column and DROP COLUMN for the removal. Existing rows get NULL in the new column." },
            { q: "In an UPDATE, if you modify a column using its own value, which value is used?",
              a: "The old value, before the change. WHERE chooses the rows first and then SET computes with the old values, so age = age + 1 increments correctly." },
            { q: "Students contains sid 53688 and 50000. Which constraint is violated by an INSERT with sid 53688, an INSERT with an empty sid, and an UPDATE that changes 53688 to 50000?",
              a: "The second and third violate the primary key by duplicating it, and the second also violates the rule that the primary key cannot be NULL." },
            { q: "What is the difference between DELETE and TRUNCATE?",
              a: "DELETE removes rows with a condition or all of them and can be rolled back, while TRUNCATE empties the whole table quickly, resets its structure and is not rolled back in MySQL." },
            { q: "When do you use COMMIT and when ROLLBACK?",
              a: "COMMIT when you are sure of the changes and want them permanent, and ROLLBACK when you discover a mistake and want to return to the state of the last commit." }
        ]
    });


    lesson('db-ch3-l1', {
        intro: "When the DBMS receives an SQL statement the first thing it does is turn it into relational algebra. The algebra is not theory: it is the language the query is executed in, and the exam asks about its operators by name.",
        b: [
            "π (projection) removes columns and σ (selection) removes rows. π corresponds to the SELECT list in SQL and σ to the WHERE clause, and in both cases the result is a new relation.",
            "1. What an algebra is",
            "Every algebra has **operators** and **operands**. In relational algebra the operands are of two kinds: variables standing for relations, and constants that are finite relations. Applying an operation to operands produces another relation.",
            ["**Set operations**: UNION, INTERSECTION, SET DIFFERENCE and CARTESIAN PRODUCT.",
             "**Operations specific to the relational model**: SELECT, PROJECT, JOIN and others.",
             "**Unary** operators work on one relation, such as π and σ. **Binary** operators work on two, such as JOIN and UNION."],
            "2. Projection: π",
            "π takes a relation and produces a new relation holding only some of the columns, which is a **vertical** partition. The form is π A1, A2, …, An (R).",
            null,
            ["The new schema is the requested columns in the order you wrote them.",
             "**Duplicate rows are removed**: if two rows come out with the same values, the duplicate is dropped because a relation is a set.",
             "**It is not commutative**: π A (π B (R)) is not the same as π B (π A (R)); they are equal only when B contains all the columns of A."],
            "3. Selection: σ",
            "σ returns the rows of R that satisfy a logical condition C, which is a **horizontal** partition. The schema of the result is the original schema with the same column order.",
            null,
            ["**It is commutative**: σ cond1 (σ cond2 (R)) equals σ cond2 (σ cond1 (R)).",
             "A chain of selections is written as a single selection with AND: σ c1 (σ c2 (σ c3 (R))) equals σ c1 AND c2 AND c3 (R)."],
            "4. How this appears in SQL",
            "An SQL statement is translated into relational algebra without your noticing, and the mapping is this:",
            null,
            "That statement is exactly `π name, login (σ age<18 (Students))`. The WHERE clause is the selection condition and the SELECT list is the projection.",
            "We apply σ first and π afterwards. Reverse them and you would have dropped the column the condition tests: to get the names of students under 18 you must test age first and remove it from the result afterwards."
        ],
        p: [
            "Both operators on your tables", null,
            ["In the first query the WHERE clause removed rows and the SELECT list removed columns; the result is five rows.",
             "In the second, removing the DISTINCT leaves the duplicate rows that projection normally eliminates."]
        ],
        q: [
            { q: "Why do we say relational algebra is the basis of SQL?",
              a: "Because the DBMS translates every SQL query into relational algebra before executing it, so the algebra is the internal language the plan is built from." },
            { q: "What is the difference between π and σ?",
              a: "π, projection, removes columns and produces a vertical partition with a new schema, while σ, selection, removes rows and produces a horizontal partition with the same schema." },
            { q: "Is projection commutative, and why?",
              a: "No. π A (π B (R)) is not the same as π B (π A (R)), because each removes different columns; they agree only when B contains all the columns of A." },
            { q: "Write a σ for students under 18 living in Cairo, using the fewest operations.",
              a: "A chain of selections collapses into one selection with AND: σ age<18 AND city='Cairo' (Students)." },
            { q: "How do you write π name, login (σ age<18 (Students)) in SQL?",
              a: "SELECT name, login FROM Students WHERE age < 18; the WHERE clause carries the condition and the SELECT list carries the columns." },
            { q: "Why must σ be applied before π rather than after?",
              a: "Because σ needs the column it filters on. Applying π first would drop that column and the condition could no longer be evaluated." }
        ]
    });

    lesson('db-ch3-l2', {
        intro: "This is the part that connects tables to each other in the algebra, and it explains why JOIN behaves the way it does. Once you see the theta join and the natural join as a product plus a selection, SQL joins stop being magic.",
        b: [
            "A theta join is a cartesian product followed by a selection, and a natural join is the same thing but matching on the columns with the same name and then removing the duplicate copy.",
            "1. Cartesian product (R × S)",
            "If R has n columns and S has m columns, the result Q has n + m columns, A1…An followed by B1…Bm. The number of rows is the rows of R times the rows of S, because every row of R is paired with every row of S.",
            ["The two relations need not be type compatible, because the product is simply every possible combination.",
             "If a column name appears in both, you qualify it as R.A and S.A.",
             "The product alone rarely has a practical meaning; it is used together with a selection after it."],
            "2. Natural join (R ⋈ S)",
            "It pairs only the rows that **agree on every common column** of the schema of R and the schema of S, and the result contains the common columns only once.",
            "Textbook example: if U and V share the columns B and C, a pair is formed only when both B and C agree. One row of U may pair with several rows of V, which is normal.",
            "3. Theta join (R ⋈C S)",
            "Like the natural join but with a condition C of your choosing instead of equality on the common columns. Its execution is: 1) form R × S, 2) select the rows satisfying C.",
            null,
            "4. Renaming (ρ)",
            "This operation does not change the rows at all, only the schema: the column names or the name of the relation itself. It is needed when the same relation is used twice in one expression.",
            "5. Relationships between the operations",
            null,
            "6. And all of it in SQL",
            ["`FROM R, S WHERE R.a = S.a` is a theta join, a product plus a selection.",
             "`FROM R JOIN S ON R.a = S.a` is the same thing in a clearer form.",
             "`FROM R NATURAL JOIN S` is the natural join, matching by itself on the common columns.",
             "Forget the condition in `FROM R, S` and the result is the full cartesian product."]
        ],
        p: [
            "See the difference in numbers", null,
            ["The gap between 114 and 18 is exactly the gap between the product and the join.",
             "The natural join matches on every column with the same name, which is why it produced a different count from the explicit condition."]
        ],
        q: [
            { q: "If R has 4 rows and 3 columns and S has 5 rows and 2 columns, what does R × S look like?",
              a: "Degree 5, which is 3 + 2, and 20 rows, which is 4 × 5, with every row of R paired with every row of S." },
            { q: "What is the difference between a natural join and a theta join?",
              a: "The natural join matches on all columns with the same name in both relations and then removes the duplicate column, while the theta join uses a condition of your choice and keeps all the columns." },
            { q: "Write the theta join in terms of the product.",
              a: "R ⋈C S = σ C (R × S): the product first, then a selection with the condition C." },
            { q: "Write the natural join in terms of the product, selection and projection.",
              a: "R ⋈ S = π L (σ C (R × S)), where C is the equality of all common columns and L is all the columns of R followed by those of S that are not in R." },
            { q: "What is the job of renaming ρ?",
              a: "It changes only the schema, the column names or the relation name, without affecting the rows; it is used when the same relation appears twice in one expression." },
            { q: "What happens if you write FROM employees e, departments d with no WHERE?",
              a: "The result is the full cartesian product: every employee paired with every department, so 19 times the number of departments rows." }
        ]
    });


    lesson('db-ch3-l3', {
        intro: "The last part of Chapter 3: the set operations and their conditions, the outer joins, and what an expression tree looks like.",
        b: [
            "Set operations require the two relations to be compatible: the same number of columns, the same types, in the same order. The outer join keeps the rows with no match instead of discarding them.",
            "1. The conditions for set operations",
            ["The schemas of R and S must be the same set of columns, and each column must have the same domain in both.",
             "Before the operation the column order must be the same in both.",
             "The names do not matter; the order and the types do."],
            "2. UNION, INTERSECTION and DIFFERENCE",
            "The textbook example uses a relation called MovieStar: if I1 holds (Fisher, Hamill) and I2 holds (Fisher, Ford), then:",
            ["**I1 ∪ I2**: all the rows, with Fisher appearing **once** because a set has no duplicates.",
             "**I1 ∩ I2**: the rows in both, which is Fisher only.",
             "**I1 − I2**: what is in I1 and not in I2, which is Hamill only, since Fisher is in I2 and is removed."],
            "3. In SQL",
            ["`UNION` removes duplicates by itself, and `UNION ALL` keeps them.",
             "`INTERSECT` and `EXCEPT` exist in MySQL 8.0.31 and later. On older versions use INNER JOIN, IN, or EXISTS.",
             "The columns must match in number and type, and the result takes its names from the first query."],
            "4. Inner and outer joins",
            "The INNER JOIN discards any row with no match and also ignores rows whose join value is NULL. The OUTER JOIN exists to keep those rows.",
            ["**LEFT OUTER JOIN**: keeps every row of the left table and puts NULL in the right columns when there is no match.",
             "**RIGHT OUTER JOIN**: the same for the right table.",
             "**FULL OUTER JOIN**: keeps the rows of both sides. MySQL has no FULL OUTER JOIN, so it is built as a UNION of a left and a right join."],
            "5. The expression tree",
            "Every algebra expression can be drawn as a tree: the relations at the leaves, the operations at the internal nodes, and the evaluation runs from the bottom up.",
            null,
            ["The steps: σ on length, σ on studioName, the intersection, then π on title and year.",
             "The same query can be written differently: `π title,year (σ length≥100 AND studioName='Fox' (Movies))` gives the same result, because here the intersection is replaced by AND in a single selection."]
        ],
        p: [
            "Try them in MySQL", null,
            ["The UNION returned ten rows, five plus five, because the names differ.",
             "The LEFT JOIN returned nineteen rows, one of which is Grant with a NULL department name, which is the row the INNER JOIN would have dropped."]
        ],
        q: [
            { q: "What are the conditions for applying UNION, INTERSECTION or DIFFERENCE to two relations?",
              a: "Their schemas must be the same set of columns, each column must have the same domain in both, and the columns must be in the same order; the names may differ." },
            { q: "I1 = {Fisher, Hamill} and I2 = {Fisher, Ford}. Write I1 ∪ I2, I1 ∩ I2 and I1 − I2.",
              a: "The union is {Fisher, Hamill, Ford}, the intersection is {Fisher}, and the difference is {Hamill}." },
            { q: "What is the difference between UNION and UNION ALL?",
              a: "UNION removes duplicate rows, while UNION ALL keeps them exactly as they are, which is faster because no duplicate removal is done." },
            { q: "What is the difference between an INNER JOIN and a LEFT OUTER JOIN?",
              a: "The INNER JOIN discards any row with no match in the other table, including rows whose join value is NULL, while the LEFT OUTER JOIN keeps every row of the left table and fills NULL in the right columns when there is no match." },
            { q: "Employees contains Grant with a NULL department. Does Grant appear in an INNER JOIN with departments, and in a LEFT JOIN?",
              a: "With the INNER JOIN Grant does not appear, giving eighteen rows; with the LEFT JOIN Grant appears with a NULL department name, giving nineteen." },
            { q: "What happens in a FULL OUTER JOIN, and does MySQL support it?",
              a: "It keeps the rows of both tables and fills NULL on the side with no match. MySQL has no FULL OUTER JOIN, so it is emulated with a UNION of a left join and a right join." },
            { q: "Describe the expression tree for π title,year (σ length≥100 (Movies) ∩ σ studioName='Fox' (Movies)).",
              a: "The leaves are Movies twice. The internal nodes from the bottom up are the selection on length≥100, the selection on studioName, the intersection, and finally the projection on title and year at the root." }
        ]
    });

    lesson('db-ch4-l1', {
        intro: "Chapter 4 is the heaviest chapter in the course and it answers one question: is this design good or bad? You start with redundancy and the three anomalies, then the theory that detects them.",
        b: [
            "Redundancy is the root of every design problem: it wastes space and creates update, insertion and deletion anomalies. A functional dependency is the mathematical tool that detects it.",
            "1. The textbook example: Inst_dept",
            "Instead of keeping Faculties and Departments apart, merging them into one relation, `Inst_dept (ID, name, salary, dept_name, building, budget)`, which is what a cartesian product would give, repeats the department data (building and budget) with every instructor in it.",
            ["**Wasted space**: the same fact is stored several times.",
             "**Update anomaly**: change the budget in one row and forget the others and the data contradicts itself.",
             "**Insertion anomaly**: you cannot add a new department before appointing its first instructor, because the row needs ID, name and salary.",
             "**Deletion anomaly**: deleting the last instructor of a department deletes the department's data with it."],
            "No. NULL can help with insertion and deletion problems by allowing missing columns, but it does not prevent redundancy and does not fix the update anomaly, and it confuses queries. It is not a general solution.",
            "2. Four informal design rules",
            ["**Clear meaning for the columns**: each row represents one entity or relationship, do not mix columns of different entities in one table, and connect them with foreign keys only.",
             "**Minimum redundancy**: design a schema free of insertion, deletion and update anomalies.",
             "**Minimum NULL values**: avoid columns that are mostly empty.",
             "**No spurious tuples**: do not join tables on attributes that are not related, because the join then produces rows that were never in the data."],
            "3. What a functional dependency is",
            "An FD on a relation R is a statement of the form: if two rows agree on the columns A1…An they must also agree on B1…Bm. It is written `A1A2…An → B1B2…Bm` and we say that A determines B.",
            "In the textbook example `dept_name → building` and `dept_name → budget`, because one department has one building and one budget. If the same department appears in two rows, the building and the budget must be the same, and that is exactly the source of the redundancy.",
            ["**Trivial FD**: the right side is a subset of the left side, as in `title, year → title`. It holds in any relation and is useless.",
             "An FD is a **constraint on all possible instances**, not on one instance, which is why it is decided from your understanding of the data and not from a sample.",
             "An FD can be implied by others; the closure of a set of FDs is what the design is based on."],
            "Having an FD does not make it a key. `dept_name → building` is a valid FD, but dept_name is not the primary key of Inst_dept, because a department repeats once per instructor."
        ],
        p: [
            "See the redundancy for yourself", null,
            ["The first query shows Comp. Sci. repeated three times with the same building and budget. That is the redundancy.",
             "After the UPDATE on one row only, the same department reports two different budgets, which is the update anomaly."]
        ],
        q: [
            { q: "Name four problems caused by data redundancy.",
              a: "Wasted space, the update anomaly where one row is changed and the others are forgotten so the data contradicts itself, the insertion anomaly where a new department cannot be added without an instructor, and the deletion anomaly where removing the last instructor removes the department data too." },
            { q: "State the four informal rules of good design.",
              a: "1) Clear meaning for the columns, with each row representing one entity. 2) Minimum redundancy, avoiding the three anomalies. 3) Minimum NULL values. 4) No spurious tuples, meaning no joins on unrelated attributes." },
            { q: "What is an FD? Write it formally.",
              a: "If two rows of R agree on A1…An they must agree on B1…Bm. It is written A1A2…An → B1B2…Bm, and A determines B." },
            { q: "What is a trivial FD? Give an example.",
              a: "An FD whose right side is a subset of its left side, such as title, year → title. It holds in every relation and carries no information." },
            { q: "Why is dept_name not the primary key of Inst_dept even though dept_name → building?",
              a: "Because a department repeats in the table once per instructor, so dept_name is not unique; an FD is not the same thing as a key." },
            { q: "Does NULL solve the redundancy problem?",
              a: "No. It helps only with insertion and deletion problems, but it does not prevent redundancy or fix the update anomaly, and it makes queries harder." },
            { q: "What are spurious tuples?",
              a: "Extra, incorrect rows produced by joining two tables that were designed badly, typically by joining on attributes that do not represent the same fact." }
        ]
    });


    lesson('db-ch4-l2', {
        intro: "The inference rules let you derive new functional dependencies from the ones you have, and the attribute closure X+ is every column determined by X. If X+ is all the columns, X is a superkey.",
        b: [
            "The five inference rules generate new FDs from existing ones, and the attribute closure X+ is every column determined by X. If X+ is all the columns then X is a superkey.",
            "1. The inference rules",
            ["**Transitivity**: if A → B and B → C then A → C.",
             "**Decomposition**: if A1A2…An → B1B2…Bm then A1A2…An → Bi for each i.",
             "**Union**: if A1A2…An → Bi for each i then A1A2…An → B1B2…Bm.",
             "**Composition**: if X → Y and Z → W then XZ → YW.",
             "**Reflexivity**: if Y is a subset of X then X → Y, which gives the trivial dependencies."],
            "Decomposition works on the right side only. Concluding A → C from AB → C is **wrong**, while the reverse, union on the right, is always valid.",
            "2. How to compute the closure X+",
            ["Start with the set X itself.",
             "Look for any FD whose left side is contained in your set.",
             "Add its right side to the set.",
             "Repeat until nothing new can be added."],
            null,
            "3. How to derive the candidate keys with the closure",
            "Try each small set of columns and compute its closure. The one whose closure is all the columns is a superkey, and the smallest such set, with no proper subset doing the same, is a candidate key.",
            null,
            "Look at the columns that never appear on the **right** of any FD. They cannot be determined by anything else, so they must be part of every key. In the example above, A appears on no right side, which is why it is the only candidate key."
        ],
        q: [
            { q: "State the five inference rules for FDs.",
              a: "Transitivity: A→B and B→C give A→C. Decomposition: AB→CD gives AB→C and AB→D. Union: AB→C and AB→D give AB→CD. Composition: X→Y and Z→W give XZ→YW. Reflexivity: if Y is a subset of X then X→Y." },
            { q: "From AB → C, can you conclude A → C?",
              a: "No. Decomposition works on the right side, not the left. Dropping an attribute from the left side weakens the dependency and it no longer holds." },
            { q: "Compute (A,D)+ when the FDs are A→B, B→C, CD→E.",
              a: "Start with {A,D}, add B from A→B, then C from B→C, then E from CD→E, so the closure is {A,B,C,D,E}, all the columns, which makes AD a superkey." },
            { q: "How do you find the candidate keys quickly from a set of FDs?",
              a: "Any column that never appears on the right of an FD must be part of every key, because nothing determines it; start from those columns and compute the closure, then add the minimum extra columns needed." },
            { q: "What is a superkey, and how does it differ from a candidate key?",
              a: "A superkey is any set of columns whose closure is all the columns, so it identifies rows uniquely. A candidate key is a minimal superkey, one with no proper subset that also identifies rows uniquely." },
            { q: "Why is an FD a constraint on all instances rather than on one instance?",
              a: "Because it expresses a rule of the real world, such as one department having one building; it must hold in every possible state of the database, not just in the current data." }
        ]
    });

    lesson('db-ch4-l3', {
        intro: "The first two normal forms: the atomic value and the full dependency on the key. These are the two that are tested most often in the exam, and the second one collapses automatically when the key is a single column.",
        b: [
            "1NF: every cell holds one atomic value. 2NF: no non-prime attribute depends on part of the primary key. If the key is a single column, 2NF is guaranteed automatically.",
            "1. 1NF: atomic values",
            "1NF says that every column in every row must hold **one indivisible value**. Putting a set of values, or a nested relation, into one cell is not allowed.",
            "The textbook example is EMP_PROJ, whose PROJS column holds several projects for the same employee in one cell, a nested relation. To fix it, move the nested relation into a new table and carry the original primary key with it, so that the pair becomes the key of the new table.",
            null,
            "2. 2NF: full functional dependency",
            "An FD is **full** if removing any column from its left side makes it invalid. If some column can be removed and the FD still holds, that is a **partial dependency**.",
            "Textbook example: in EMP_PROJ the key is (Ssn, Pnumber), so:",
            ["`{Ssn, Pnumber} → Hours` is **full**, because neither Ssn → Hours nor Pnumber → Hours holds.",
             "`{Ssn, Pnumber} → Ename` is **partial**, because Ssn → Ename is enough on its own.",
             "`{Ssn, Pnumber} → Pname` is **partial**, because Pnumber → Pname holds alone."],
            "A relation is in 2NF when every non-prime attribute depends **fully** on the primary key. The test is applied to the FDs whose left side is part of the key, and if the primary key is a single column there can be no partial dependency.",
            "3. How to fix a table that is not in 2NF",
            "Every partial FD becomes a table of its own: the left side plus the columns it determines, while the rest stays in a table holding the full key.",
            null
        ],
        q: [
            { q: "What does 1NF mean?",
              a: "Every column in every row must hold a single atomic value that cannot be divided further; sets of values and nested relations are not allowed." },
            { q: "How do you convert a relation with a nested relation into 1NF?",
              a: "Move the nested relation into a new relation, carry the original primary key into it so the pair forms the key of the new table, and keep the remaining atomic attributes in the original table." },
            { q: "What is the difference between a full functional dependency and a partial dependency?",
              a: "An FD is full when removing any attribute from its left side makes it invalid; it is partial when some attribute can be removed and the dependency still holds." },
            { q: "When is 2NF satisfied automatically?",
              a: "When the primary key is a single column, because a partial dependency needs part of a composite key to depend on." },
            { q: "EMP_PROJ (Ssn, Pnumber, Ename, Pname, Plocation, Hours). Which FDs are partial and how do you decompose it?",
              a: "Ssn → Ename and Pnumber → Pname, Plocation are partial, while {Ssn, Pnumber} → Hours is full. Decompose into EP1(Ssn, Pnumber, Hours), EP2(Ssn, Ename) and EP3(Pnumber, Pname, Plocation), all in 2NF." },
            { q: "Why is a partial dependency a problem in the first place?",
              a: "Because it repeats the same fact in every row that shares the partial key, which wastes space and creates update anomalies." }
        ]
    });

    lesson('db-ch4-l4', {
        intro: "3NF and BCNF: the difference between a dependency on a non-prime attribute and a left side that is not a key. This is the pair the exam likes most, and the difference between them is one sentence.",
        b: [
            "3NF: no non-prime attribute depends on another non-prime attribute, so there is no transitive dependency. BCNF: every left side of any FD must be a candidate key.",
            "1. Transitive dependency",
            "An FD is transitive if there is a set Z such that X → Z and Z → Y, and Z is neither a candidate key nor part of one. In plain words, a non-key attribute depends on another non-key attribute.",
            "Textbook example: in EMP_DEPT, `Ssn → Dmgr_ssn` is **transitive** through Dnumber, because Ssn → Dnumber and Dnumber → Dmgr_ssn while Dnumber is not a key. The same holds for Dname.",
            "A relation is in 3NF if it is in 2NF and no non-prime attribute depends transitively on the primary key. In plain words, every non-key column must depend on the key directly, not through another non-key column.",
            "2. The Tournament example",
            "A relation called Tournament with the key (Name, Year) holds WinnerID, WinnerName and WinnerBirthdate. WinnerName and WinnerBirthdate depend on WinnerID, which is itself not a key, so this is a transitive dependency.",
            "The fix: a table Winner(WinnerID, WinnerName, WinnerBirthdate) and a table Tournament(Name, Year, WinnerID), where WinnerID becomes a foreign key.",
            "3. BCNF",
            "BCNF requires that **every determinant**, meaning every left side of a non-trivial FD, be a candidate key. The difference from 3NF is that 3NF permits a dependency on a non-key attribute when that attribute is prime, part of a candidate key, while BCNF does not.",
            ["To test BCNF: list every left side of the FDs and check whether each one is a candidate key.",
             "A relation in BCNF is automatically in 3NF, 2NF and 1NF.",
             "Violation example: R(A,B,C) with A→B and B→C where the key is A. Here A→B is fine, but B→C has B, which is not a candidate key, so the relation is not in BCNF."],
            "4. The summary to memorize",
            { head: ["Normal form", "Condition"],
              rows: [["1NF", "every value is atomic"],
                     ["2NF", "no partial dependency on the primary key"],
                     ["3NF", "no transitive dependency on the primary key"],
                     ["BCNF", "every determinant must be a candidate key"]] }
        ],
        q: [
            { q: "What is a transitive dependency?",
              a: "An indirect dependency: X → Z and Z → Y where Z is neither a candidate key nor part of one, so Y depends on X through Z." },
            { q: "What is the definition of 3NF?",
              a: "A relation is in 3NF if it is in 2NF and no non-prime attribute depends transitively on the primary key." },
            { q: "What is the difference between 3NF and BCNF?",
              a: "BCNF requires every determinant, the left side of any non-trivial FD, to be a candidate key, while 3NF allows a determinant that is not a key provided every attribute it determines is prime." },
            { q: "How do you test whether a relation is in BCNF?",
              a: "List the left side of every non-trivial FD and check each one against the candidate keys; if any left side is not a candidate key the relation is not in BCNF." },
            { q: "Tournament has the key (Name, Year) and holds WinnerID, WinnerName, WinnerBirthdate. Why is it not in 3NF and how do you fix it?",
              a: "WinnerName and WinnerBirthdate depend on WinnerID, which is not a key, so there is a transitive dependency. Decompose into Winner(WinnerID, WinnerName, WinnerBirthdate) and Tournament(Name, Year, WinnerID) with WinnerID as a foreign key." },
            { q: "R(A,B,C) with A→B and B→C and key A. What is the highest normal form?",
              a: "A→B is fine because A is the key, but B→C has B, which is not a candidate key, so the relation is in 3NF only, not BCNF." }
        ]
    });


    lesson('db-ch4-l5', {
        intro: "Worked Chapter 4 problems of the kind that come in the exam, with the order of attack spelled out: keys first, then prime and non-prime attributes, then 2NF, 3NF and BCNF in turn.",
        b: [
            "The order for any problem of this kind: 1) compute the candidate keys with the closure, 2) identify the prime and non-prime attributes, 3) test 2NF, then 3NF, then BCNF in that order.",
            "Problem 1: decomposition to 2NF",
            "R(A, B, C, D, E, F, G, H) with FDs {A → BD, B → C, E → FG, AE → H}. Decompose it to 2NF.",
            ["**The key**: A and E appear on the right of no FD, so they must be in the key. (AE)+ gives A, E, then B and D from A→BD, then C from B→C, then F and G from E→FG, then H from AE→H, which is every column, so the key is **AE**.",
             "**Prime attributes**: A and E. Non-prime: B, C, D, F, G, H.",
             "**Partial dependencies**: A → BD, E → FG and AE → H. The first two are partial because their left side is part of the key, so each becomes its own table."],
            null,
            "Problem 2: the candidate keys and the highest normal form",
            "R(A, B, C, D) with FDs {A → B, B → C, C → A}. Find every candidate key and the highest normal form.",
            ["D appears on the right of no FD, so it must be in every key.",
             "A+ = {A, B, C}, missing D, so adding D gives (AD)+ = all the columns, and AD is a key. The same holds for **BD** and **CD**.",
             "The candidate keys are {A, D}, {B, D} and {C, D}, so every attribute is prime. There is no non-prime attribute, so 3NF holds, and every determinant is a candidate key, so it is in BCNF."],
            "Problem 3: the highest normal form",
            "R(A, B, C, D, E) with FDs {BC → D, AC → BE, B → E}.",
            ["A and C appear on no right side, so the key must contain them. (AC)+ gives A, C, B, E, then D from BC→D, which is every column, so **AC** is the only key.",
             "Prime: A and C. Non-prime: B, D and E.",
             "2NF holds because no FD has part of the key on its left side. 3NF fails because B → E has a non-prime attribute determining a non-prime attribute."],
            "Problem 4: deriving the FDs from an instance",
            "Drinkers(name, addr, beersLiked, manf, favBeer) with the rows (Janeway, Voyager, Bud, A.B., WickedAle), (Janeway, Voyager, WickedAle, Pete's, WickedAle) and (Spock, Enterprise, Bud, A.B., ...).",
            ["name → addr, since Janeway is always Voyager and Spock is always Enterprise.",
             "name → favBeer, since Janeway is always WickedAle and Spock is always Bud.",
             "beersLiked → manf, since Bud is always A.B. and WickedAle is always Pete's."],
            null
        ],
        q: [
            { q: "What is the first thing you do in any normalization problem?",
              a: "Compute the candidate keys with the closure, starting from the attributes that appear on no right side, then determine the prime and non-prime attributes." },
            { q: "In problem 1, why is R1(A,B,C,D) not in 3NF?",
              a: "Because B → C, and B is a non-key attribute determining another non-key attribute C, which is a transitive dependency." },
            { q: "How can a relation be in 3NF but not in BCNF?",
              a: "When every attribute is prime, so there is no transitive dependency on a non-prime attribute, but some determinant is not a candidate key." },
            { q: "In problem 3, why does 2NF hold while 3NF fails?",
              a: "2NF holds because no FD has part of the key AC on its left side, but 3NF fails because B → E has a non-prime attribute determining a non-prime attribute." },
            { q: "How do you derive the FDs from an instance of a table?",
              a: "Look for every column or set of columns that has only one value for a given value of another column; whenever that holds across the rows, the first determines the second." },
            { q: "Write a query that returns the student with the largest difference between their highest and lowest grade.",
              a: "Group by the student, compute MAX(grade) - MIN(grade), order descending and take the first row with LIMIT 1." }
        ]
    });


    lesson('db-ch4-l2', {
        intro: "The inference rules let you derive new functional dependencies from the ones you have, and the attribute closure X+ is every column determined by X. If X+ is all the columns, X is a superkey.",
        p: [
            "Try the rules on your tables", null,
            "That query is the practical side of transitivity: employee_id determines department_id, and department_id determines department_name, so employee_id determines department_name without the department name being stored in the employees table. That is the correct design.",
            ["Had you stored department_name in employees as well, you would have duplicated the fact and opened the door to the update anomaly.",
             "The JOIN brings the information back at query time instead of storing it twice."]
        ]
    });

    lesson('db-ch4-l3', {
        intro: "The first two normal forms: the atomic value and the full dependency on the key. These are the two that are tested most often in the exam, and the second one collapses automatically when the key is a single column.",
        p: [
            "See 1NF and 2NF in MySQL", null,
            ["The first table is not in 1NF because the column holds three values, and searching it needs LIKE, which goes wrong easily.",
             "After 1NF you have one row per employee and project, and the primary key is composite.",
             "Ename depended on ssn alone, which is a partial dependency, so it moved into its own table."]
        ]
    });

    lesson('db-ch4-l4', {
        intro: "3NF and BCNF: the difference between a dependency on a non-prime attribute and a left side that is not a key. This is the pair the exam likes most, and the difference between them is one sentence.",
        p: [
            "Watch 3NF being removed", null,
            ["Before the split: change the doctor name and you must update it in every row for that doctor's patients. That is the transitive dependency.",
             "After the split: the name is stored once, and an update happens in one place.",
             "It is the textbook Patient/Doctor solution, and on top of that it prevents an update anomaly."]
        ]
    });

    lesson('db-ch4-l5', {
        intro: "Worked Chapter 4 problems of the kind that come in the exam, with the order of attack spelled out: keys first, then prime and non-prime attributes, then 2NF, 3NF and BCNF in turn.",
        p: [
            "An SQL question from the same chapter",
            "Table Exams(student, score): show the student with the largest difference between their highest and lowest score, once only.", null,
            ["Ahmed has a spread of 30, Mona of 5 and Sara of 30. There is a tie, and LIMIT 1 returns one of them.",
             "This shows that GROUP BY with MAX and MIN solves per-group questions without a subquery.",
             "To get everyone with the maximum spread rather than one student, use a subquery or a HAVING clause on the computed difference."]
        ]
    });

})();
