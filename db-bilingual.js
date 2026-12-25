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

})();
