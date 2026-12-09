/* Web lesson 7: MySQL introduction and SQL (Dr. Mostafa, Ch6). */
(function () {
    var ws = SITE.subjects.filter(function (s) { return s.id === 'web'; })[0];
    if (!ws) return;
    var ids = ws.chapters.map(function (c) { return c.id; });
    if (ids.indexOf('c6') < 0) {
        ws.chapters.push({ id: 'c6', name: 'Chapter 6: MySQL Introduction', lessons: [
            { id: 'web-l7', title: 'الدرس ٧: MySQL و SQL', sub: 'قواعد البيانات والاستعلامات', ready: true }
        ] });
    }

    LESSONS['web-l7'] = {
        subject: 'web', chapter: 'c6', chapterName: 'Chapter 6: MySQL Introduction',
        title: 'الدرس ٧: MySQL و SQL',
        sub: 'Web · Ch6 (د. مصطفى) - آخر شابتر',
        intro: 'آخر شابتر في سكشن الويب: قواعد البيانات، و MySQL، ولغة SQL اللي بتتعامل بيها مع الجداول (إنشاء، إدخال، تعديل، حذف، استعلام). وده اللي بيكمّل الـ PHP: الصفحة بتقرأ وتكتب في قاعدة البيانات.',
        blocks: [
            { t: 'h', x: 'مصطلحات أساسية' },
            { t: 'ul', items: [
                '**Database**: مجموعة سجلات وبيانات متخزنة ومظّمة بحيث تتشاف بسرعة وتترجع بسرعة.',
                '**DBMS**: برنامج بيسهّل إنشاء قاعدة البيانات وصيانتها.',
                '**Database System**: البرنامج + البيانات نفسها (وأحياناً التطبيقات كمان).',
                '**Database** = الحاوية الكبيرة، **Table** = جدول جوه القاعدة، **Row** = سجل واحد، **Column** = اسم حقل جوه السجل.'
            ] },
            { t: 'h', x: 'ليه MySQL' },
            { t: 'ul', items: [
                'أشهر DBMS لسيرفرات الويب، واتعمل في نص التسعينات.',
                'مجاني، وصديق جداً لـ PHP، وبيتوسّع مع حجم الموقع (scalable).'
            ] },
            { t: 'h', x: 'تلات طرق للتعامل مع MySQL' },
            { t: 'ol', items: [
                '**Command line**: من `C:\\xampp\\mysql\\bin` وبالأمر `mysql -u root` (اليوزر الافتراضي root).',
                '**Web interface** زي **phpMyAdmin** على `http://localhost/phpmyadmin`.',
                '**لغة برمجة** زي **PHP** (اللي هنستخدمها في المشروع).'
            ] },
            { t: 'note', tone: 'tip', title: 'الفاصلة المنقوطة', x: 'الـ `;` هي اللي بتقفل الأمر في MySQL. لو نسيتها الـ prompt بيفضل مستني منك. وأوامر SQL مش حساسة لحالة الحروف (CREATE = create)، لكن أسماء الجداول حساسة على Linux و macOS ومش حساسة على Windows، فالأفضل تكتبها lowercase.' },
            { t: 'h', x: 'أوامر MySQL الأساسية' },
            { t: 'code', x: '-- تشوف القواعد الموجودة\nSHOW databases;\n\n-- تعمل قاعدة جديدة\nCREATE DATABASE publications;\n\n-- تدخل عليها\nUSE publications;\n\n-- تعمل يوزر\nCREATE USER \'username\'@\'hostname\' IDENTIFIED BY \'password\';\n\n-- تعمل جدول\nCREATE TABLE classics (\n    author VARCHAR(128),\n    title  VARCHAR(128),\n    type   VARCHAR(16),\n    year   CHAR(4)\n);\n\n-- تشوف وصف الجدول\nDESCRIBE classics;\n\n-- تغيّر اسم الجدول\nALTER TABLE classics RENAME pre1900;\n\n-- تغيّر نوع عمود\nALTER TABLE classics MODIFY year SMALLINT;\n\n-- تضيف عمود\nALTER TABLE classics ADD pages SMALLINT UNSIGNED;\n\n-- تغيّر اسم عمود (لازم تكتب النوع حتى لو مش بتغيّره)\nALTER TABLE classics CHANGE type category VARCHAR(16);\n\n-- تحذف عمود (مش بيرجع!)\nALTER TABLE classics DROP pages;\n\n-- تحذف جدول\nDROP TABLE disposable;' },
            { t: 'h', x: 'أنواع البيانات والخصائص' },
            { t: 'ul', items: [
                '**CHAR** بيحجز طول ثابت وبيتعبّى بمسافات لو النص أقصر، و**VARCHAR** بياخد الطول اللي النص محتاجه بس.',
                'الأرقام ليها أنواع من بايت واحد لحد double، و `UNSIGNED` معناها من غير سالب، وتقدر تحدد الطول زي `INT(4)`.',
                'فيه أنواع للتاريخ والوقت (DATE و TIME وغيرهم).',
                '**AUTO_INCREMENT**: بيولّد رقم فريد أوتوماتيك مع كل سجل جديد، بيبدأ من 1 وبيزيد 1.',
                '**Primary Key**: عمود كل سجل فيه لازم يكون فريد (زي الرقم القومي للموظف).',
                '**Foreign Key**: بيربط جدول بجدول، وبيقابل primary key في الجدول التاني.'
            ] },
            { t: 'table', head: ['العلاقة', 'مثال'], rows: [
                ['One-One', 'مواطن - باسبور'],
                ['One-Many', 'طالب - مشرف، عميل - أوردر'],
                ['Many-Many', 'طالب - منظمة، أوردر - منتجات']
            ] },
            { t: 'h', x: 'SQL وأنواع أوامرها' },
            { t: 'p', x: 'SQL = Structured Query Language، وبتستخدمها في الوصول للبيانات والتلاعب فيها: استعلام، استرجاع، إدخال، تعديل، حذف، وإنشاء قواعد وجداول. والـ SQL نفسها مش حساسة لحالة الحروف.' },
            { t: 'table', head: ['النوع', 'الأوامر'], rows: [
                ['DML', 'SELECT - INSERT - UPDATE - DELETE'],
                ['DDL', 'CREATE - ALTER - DROP'],
                ['DCL', 'GRANT - REVOKE'],
                ['Transaction control', 'COMMIT - ROLLBACK']
            ] },
            { t: 'h', x: 'INSERT و UPDATE و DELETE' },
            { t: 'code', x: '-- إدخال بكل الأعمدة\nINSERT INTO Person VALUES (4, \'Nilsen\', \'Johan\', \'Bakken 2\', \'Stavanger\');\n\n-- إدخال بأعمدة محددة\nINSERT INTO Person (P_Id, LastName, FirstName) VALUES (5, \'Tjessem\', \'Jakob\');\n\n-- تعديل\nUPDATE Person SET Address = \'Nissestien 67\', City = \'Sandnes\'\nWHERE LastName = \'Tjessem\' AND FirstName = \'Jakob\';\n\n-- حذف سجل\nDELETE FROM Person WHERE LastName = \'Tjessem\' AND FirstName = \'Jakob\';\n\n-- حذف كل السجلات (الجدول بيفضل موجود)\nDELETE FROM Person;' },
            { t: 'note', tone: 'warn', title: 'أخطر غلطة', x: 'لو نسيت الـ `WHERE` في UPDATE أو DELETE، الأمر بيتنفذ على **كل** السجلات. ومفيش تراجع (undo) في DELETE، فاختبر الـ WHERE بـ SELECT قبله.' },
            { t: 'h', x: 'SELECT و الفلترة والترتيب' },
            { t: 'code', x: '-- كل الأعمدة\nSELECT * FROM Person;\n\n-- أعمدة محددة\nSELECT LastName, FirstName FROM Person;\n\n-- فلترة\nSELECT * FROM Person WHERE City = \'Sandnes\';\n\n-- LIKE: يبدأ بـ s / ينتهي بـ s / حرف واحد مكان _\nSELECT * FROM Person WHERE City LIKE \'s%\';\nSELECT * FROM Person WHERE City LIKE \'%s\';\nSELECT * FROM Person WHERE City LIKE \'_andnes\';\n\n-- IN\nSELECT * FROM Person WHERE LastName IN (\'Hansen\', \'Pettersen\');\n\n-- AND و OR مع أقواس\nSELECT * FROM Person WHERE LastName = \'Svendson\'\n  AND (FirstName = \'Tove\' OR LastName = \'Ola\');\n\n-- ترتيب (تصاعدي افتراضياً)\nSELECT * FROM Person ORDER BY LastName;\nSELECT * FROM Person ORDER BY LastName DESC;\n\n-- من جدولين مرتبطين\nSELECT Person.LastName, Person.FirstName, Orders.OrderNo\nFROM Person, Orders\nWHERE Person.P_Id = Orders.P_Id;' }
        ],
        practical: [
            { t: 'h', x: 'تمرين عملي على MySQL Workbench' },
            { t: 'p', x: 'شغّل ده بالترتيب في MySQL Workbench (Query tab). الجدول ده هتستخدمه في كل الاستعلامات اللي بعده.' },
            { t: 'code', x: 'CREATE DATABASE college;\nUSE college;\n\nCREATE TABLE students (\n    id       INT AUTO_INCREMENT PRIMARY KEY,\n    name     VARCHAR(50) NOT NULL,\n    level    INT UNSIGNED,\n    city     VARCHAR(30),\n    grade    DECIMAL(4,2)\n);\n\nINSERT INTO students (name, level, city, grade) VALUES\n(\'Ahmed Samir\', 3, \'Giza\', 88.50),\n(\'Mona Ali\',    2, \'Cairo\', 91.00),\n(\'Omar Hassan\', 3, \'Alex\',  75.25),\n(\'Sara Adel\',   1, \'Giza\',  83.00);\n\n-- كل الطلبة\nSELECT * FROM students;\n\n-- طلبة المستوى التالت بس\nSELECT name, grade FROM students WHERE level = 3;\n\n-- الأعلى درجة\nSELECT * FROM students ORDER BY grade DESC LIMIT 1;\n\n-- اللي في الجيزة أو القاهرة\nSELECT * FROM students WHERE city IN (\'Giza\', \'Cairo\');\n\n-- تعديل درجة طالب واحد (لاحظ الـ WHERE)\nUPDATE students SET grade = 90.00 WHERE name = \'Omar Hassan\';\n\n-- متوسط الدرجات\nSELECT AVG(grade) FROM students;\n\n-- عدد الطلبة في كل مدينة\nSELECT city, COUNT(*) FROM students GROUP BY city;' },
            { t: 'note', tone: 'tip', title: 'خد بالك', x: 'لو ظهرلك خطأ `AUTO_INCREMENT` أو `LIMIT`، اتأكد إنك على MySQL مش SQL Server. الاستعلامات اللي فوق مكتوبة لـ MySQL.' }
        ],
        questions: [
            { q: 'إيه الفرق بين CHAR و VARCHAR؟', a: 'CHAR طوله ثابت وبيتعبّى مسافات لو النص أقصر، أما VARCHAR طوله متغير على قد النص.' },
            { q: 'إيه فايدة AUTO_INCREMENT؟', a: 'بيولّد رقم فريد أوتوماتيك لكل سجل جديد، بيبدأ من 1 وبيزيد 1، فمش محتاج تكتب الـ id بنفسك.' },
            { q: 'إيه الفرق بين DELETE و DROP؟', a: 'DELETE بيشيل سجلات من الجدول والجدول بيفضل موجود، أما DROP TABLE فبيشيل الجدول نفسه بالكامل ومش بيرجع.' },
            { q: 'لو نسيت WHERE في UPDATE إيه اللي يحصل؟', a: 'الأمر هيتنفذ على كل السجلات في الجدول، فكل الصفوف هتتغير.' },
            { q: 'إيه وظيفة LIKE و _ و %؟', a: 'LIKE بيفلتر بنمط نصي: % معناها أي عدد من الحروف، و _ معناها حرف واحد بالظبط.' },
            { q: 'إيه أنواع أوامر SQL؟', a: 'DML (Select و Insert و Update و Delete)، DDL (Create و Alter و Drop)، DCL (Grant و Revoke)، و Transaction control (Commit و Rollback).' },
            { q: 'إيه الفرق بين Primary Key و Foreign Key؟', a: 'الـ primary key عمود قيمته فريدة لكل سجل في الجدول، والـ foreign key عمود بيربط الجدول بجدول تاني وبيقابل الـ primary key هناك.' }
        ],
        sources: 'المصدر: Web Programming - Chapter 6: MySQL Introduction (د. مصطفى الجندي). التمرين العملي بإعدادنا ومكتوب لـ MySQL Workbench.',
        prev: 'web-l6'
    };

    if (LESSONS['web-l6']) { LESSONS['web-l6'].next = 'web-l7'; }
})();
