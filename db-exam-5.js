/* Database practical self-test: full mock exam with marks. */
(function () {
    var db = null;
    (SITE.subjects || []).forEach(function (s) { if (s.id === 'database') { db = s; } });
    if (!db) { return; }
    var ch = null;
    (db.chapters || []).forEach(function (c) { if (c.id === 'sqlexam') { ch = c; } });
    if (!ch) { return; }

    LESSONS['db-exam-mock'] = {
        subject: 'database', chapter: 'sqlexam', chapterName: 'امتحن نفسك - امتحان العملي',
        title: 'امتحان محاكاة كامل (٢٠ دقيقة)',
        sub: '١٠ أسئلة · ٢٠ درجة · من CREATE TABLE لآخر المنهج',
        intro: 'ده امتحان زي اللي في العملي: ١٠ أسئلة، ٢٠ درجة، ومكتوب جنب كل سؤال درجته. سيب الموبايل، افتح Workbench، وابدأ من غير ما تشوف الإجابات. الوقت المقترح ٢٠ دقيقة. لو خلصت أقل من ١٤ درجة، ارجع للتدريبات اللي قبلها.',
        blocks: [
            { t: 'key', x: 'طريقة التصحيح: حل كل سؤال لوحدك على قاعدة جديدة اسمها `csdb_exam` (منفصلة عن `csdb_drill` بتاعة التدريبات)، وبعدين افتح الإجابة وقارن بالحرف. السؤال بدرجة كاملة لو اشتغل عندك من أول مرة من غير تعديل. ولو عايز تبدأ الامتحان من الأول: `DROP DATABASE csdb_exam;` — القاعدة دي بتاعة الامتحان بس. وشغّل السكريبت على كونكشن محلي على جهازك، مش على سيرفر الكلية ولا على كونكشن فيه قواعد بتاعتك.' },
            { t: 'h', x: 'ابدأ من هنا' },
            { t: 'code', x: "CREATE DATABASE IF NOT EXISTS csdb_exam;\nUSE csdb_exam;\n\nCREATE TABLE library (\n  book_id   INT AUTO_INCREMENT PRIMARY KEY,\n  title     VARCHAR(80) NOT NULL,\n  author    VARCHAR(50),\n  price     DECIMAL(7,2) CHECK (price >= 0),\n  category  VARCHAR(30),\n  in_stock  TINYINT(1) DEFAULT 1,\n  added_on  DATE\n);\n\nCREATE TABLE members (\n  member_id INT AUTO_INCREMENT PRIMARY KEY,\n  name      VARCHAR(50) NOT NULL,\n  email     VARCHAR(80) UNIQUE,\n  joined_on DATE,\n  city      VARCHAR(30)\n);\n\nCREATE TABLE loans (\n  loan_id   INT AUTO_INCREMENT PRIMARY KEY,\n  book_id   INT NOT NULL,\n  member_id INT NOT NULL,\n  loan_date DATE NOT NULL,\n  due_date  DATE,\n  returned  TINYINT(1) DEFAULT 0,\n  FOREIGN KEY (book_id)   REFERENCES library(book_id) ON DELETE CASCADE,\n  FOREIGN KEY (member_id) REFERENCES members(member_id) ON DELETE CASCADE\n);\n\nINSERT INTO library (title, author, price, category, added_on) VALUES\n  ('Database Systems','Elmasri',250.00,'CS','2021-01-10'),\n  ('Operating Systems','Silberschatz',300.00,'CS','2020-05-05'),\n  ('Marketing 101','Kotler',150.00,'Business','2019-09-01'),\n  ('Statistics','Triola',180.00,'Math','2022-02-20'),\n  ('Clean Code','Martin',220.00,'CS','2018-11-11');\n\nINSERT INTO members (name, email, joined_on, city) VALUES\n  ('Ahmed','a@x.com','2023-01-15','Cairo'),\n  ('Mona','m@x.com','2023-06-20','Giza'),\n  ('Sara','s@x.com','2022-12-01','Cairo'),\n  ('Omar','o@x.com','2024-03-10','Alex');\n\nINSERT INTO loans (book_id, member_id, loan_date, due_date, returned) VALUES\n  (1,1,'2024-04-01','2024-04-15',1),\n  (2,1,'2024-04-20','2024-05-04',0),\n  (1,2,'2024-05-02','2024-05-16',0),\n  (5,3,'2024-05-10','2024-05-24',1),\n  (5,3,'2024-06-01','2024-06-15',0);" },
            { t: 'note', tone: 'info', title: 'قاعدة التصحيح', x: '١٨-٢٠: جاهز للعملي. ١٤-١٧: تمام بس راجع السؤال اللي غلطت فيه. أقل من ١٤: ارجع لتدريب ١ و٢ و٣ ورجّع الامتحان تاني بعد يوم.' }
        ],
        questions: [
            { q: '(٢ درجة) اعمل جدول `authors` فيه: `author_id` مفتاح أساسي بيزيد لوحده، `author_name` مطلوب، `country` نص ٣٠ حرف، `birth_year` رقم، وقيد إن سنة الميلاد بين ١٨٠٠ و ٢٠٢٥.', a: 'كل القيود على مستوى العمود. لو نسيت AUTO_INCREMENT هتاخد خطأ في أول INSERT من غير رقم.', code: "CREATE TABLE authors (\n  author_id   INT AUTO_INCREMENT PRIMARY KEY,\n  author_name VARCHAR(60) NOT NULL,\n  country     VARCHAR(30),\n  birth_year  INT CHECK (birth_year BETWEEN 1800 AND 2025)\n);" },
            { q: '(٢ درجة) اعرض كل الكتب اللي سعرها بين ١٨٠ و ٣٠٠، الاسم والسعر، الأرخص الأول.', a: 'BETWEEN + ORDER BY تصاعدي.', code: 'SELECT title, price FROM library\nWHERE price BETWEEN 180 AND 300\nORDER BY price ASC;' },
            { q: '(٢ درجة) اعرض عدد الكتب في كل تصنيف، والتصنيفات اللي فيها أكتر من كتاب واحد بس.', a: 'GROUP BY + HAVING.', code: 'SELECT category, COUNT(*) AS books\nFROM library\nGROUP BY category\nHAVING COUNT(*) > 1;' },
            { q: '(٢ درجة) اعرض اسم كل عضو وعدد الاستعارات بتاعته، بما فيهم الأعضاء اللي مستعاروش حاجة.', a: 'LEFT JOIN من members + COUNT على عمود من loans (مش النجمة).', code: 'SELECT m.name, COUNT(l.loan_id) AS loans\nFROM members m\nLEFT JOIN loans l ON m.member_id = l.member_id\nGROUP BY m.name;' },
            { q: '(٢ درجة) اعرض الكتب اللي مستعارة ومترجعتش لحد دلوقتي، مع اسم العضو وتاريخ الاستعارة.', a: 'شرط `returned = 0` + JOIN للتلات جداول.', code: 'SELECT b.title, m.name, l.loan_date\nFROM loans l\nJOIN library b ON l.book_id = b.book_id\nJOIN members m ON l.member_id = m.member_id\nWHERE l.returned = 0\nORDER BY l.loan_date;' },
            { q: '(٢ درجة) زوّد سعر كتب تصنيف CS بنسبة ١٠٪.', a: 'UPDATE بشرط على التصنيف. متنساش WHERE.', code: "UPDATE library SET price = price * 1.10 WHERE category = 'CS';" },
            { q: '(٢ درجة) امسح الأعضاء اللي عندهم استعارات كلها مترجعة (مفيش استعارة مفتوحة).', a: 'DELETE مع NOT EXISTS - أنضف من NOT IN مع NULL.', code: 'DELETE FROM members m\nWHERE NOT EXISTS (\n  SELECT 1 FROM loans l WHERE l.member_id = m.member_id AND l.returned = 0\n);' },
            { q: '(٢ درجة) اعرض اسم كل عضو ومجموع اللي استعاره من كتب، واللي مستعارش يظهر بصفر.', a: 'LEFT JOIN + IFNULL على SUM.', code: 'SELECT m.name, IFNULL(SUM(b.price), 0) AS total_value\nFROM members m\nLEFT JOIN loans l ON m.member_id = l.member_id\nLEFT JOIN library b ON l.book_id = b.book_id\nGROUP BY m.name\nORDER BY total_value DESC;' },
            { q: '(٢ درجة) اعمل view اسمه `v_open_loans` فيه الكتب المستعارة اللي لسه مترجعتش مع اسم العضو، وبعدين استعلم منه عن أعضاء القاهرة بس.', a: 'CREATE VIEW + استعلام عادي على الـ view كأنه جدول.', code: "CREATE VIEW v_open_loans AS\nSELECT b.title, m.name AS member, m.city, l.loan_date\nFROM loans l\nJOIN library b ON l.book_id = b.book_id\nJOIN members m ON l.member_id = m.member_id\nWHERE l.returned = 0;\n\nSELECT * FROM v_open_loans WHERE city = 'Cairo';" },
            { q: '(٢ درجة) اكتب transaction تسجّل استعارة جديدة لكتاب ٣ للعضو ٢ بتاريخ النهاردة، وتقلل `in_stock` للكتاب، ولو حصل أي خطأ ترجع كل حاجة.', a: 'أمرين في transaction واحد + COMMIT. لو عايز تختبر الفشل، خليك تستخدم ROLLBACK.', code: "START TRANSACTION;\nINSERT INTO loans (book_id, member_id, loan_date, due_date, returned)\nVALUES (3, 2, CURDATE(), DATE_ADD(CURDATE(), INTERVAL 14 DAY), 0);\nUPDATE library SET in_stock = 0 WHERE book_id = 3;\nCOMMIT;\n-- لو فيه مشكلة:\n-- ROLLBACK;" }
        ],
        sources: 'امتحان محاكاة مبني على شكل عملي Database: DDL ثم استعلامات ثم تعديل ثم transaction، بصيغة MySQL 8. بيانات الامتحان (csdb_exam) منفصلة عن بيانات التدريبات (csdb_drill).',
        prev: 'db-exam-join',
        next: 'db-ch2-l1'
    };

    ch.lessons.push({ id: 'db-exam-mock', title: LESSONS['db-exam-mock'].title, sub: LESSONS['db-exam-mock'].sub, ready: true });
})();
