/* Web lesson 5: PHP strings, arrays and file handling (Dr. Mostafa, Ch4). */
(function () {
    var ws = SITE.subjects.filter(function (s) { return s.id === 'web'; })[0];
    if (!ws) return;
    var ids = ws.chapters.map(function (c) { return c.id; });
    if (ids.indexOf('c4') < 0) {
        ws.chapters.push({ id: 'c4', name: 'Chapter 4: PHP Strings, Arrays & File Handling', lessons: [
            { id: 'web-l5', title: 'الدرس ٥: النصوص والمصفوفات والملفات', sub: 'String و Array و fopen', ready: true }
        ] });
    }

    LESSONS['web-l5'] = {
        subject: 'web', chapter: 'c4', chapterName: 'Chapter 4: PHP Strings, Arrays & File Handling',
        title: 'الدرس ٥: النصوص والمصفوفات والملفات',
        sub: 'Web · Ch4 (د. مصطفى)',
        intro: 'الشابتر ده أهم شابتر عملي في الـ PHP: بتشتغل على النصوص بدوال جاهزة، وبتنظم البيانات في مصفوفات (indexed و associative و multidimensional)، وبعدها بتقرأ وتكتب ملفات على السيرفر.',
        blocks: [
            { t: 'h', x: 'النصوص (Strings)' },
            { t: 'p', x: 'النص في PHP سلسلة حروف ومفيش حد أقصى لطوله. فيه أربع طرق لكتابته: **single quotes** (بتطبع زي ما هو)، **double quotes** (بتفسّر المتغيرات والحروف الخاصة)، **Heredoc** (بتبدأ بـ `<<<` ومعرّف، وبتتصرف زي double quotes)، و**Nowdoc** (نفس الـ Heredoc لكن من غير تفسير، زي single quotes).' },
            { t: 'code', x: '<?php\n$name = "Mostafa";\necho \'Hello $name\';   // Hello $name\necho "Hello $name";   // Hello Mostafa\n\necho strlen("Hello Mostafa!");        // 14\necho strrev("Hello");                 // olleH\necho str_replace("World", "PHP", "Hello World");\necho strpos("Hello GeeksforGeeks!", "Geeks");   // 6\necho strtoupper("web");               // WEB\necho strtolower("WEB");               // web\necho ucfirst("web programming");      // Web programming\necho trim("  spaces  ");              // spaces\necho str_word_count("I love PHP");    // 3\necho substr("Hello World", 3);        // lo World\n$arr = explode(" ", "Hello World PHP");  // مصفوفة ٣ عناصر\necho implode("-", $arr);                 // Hello-World-PHP\n?>' },
            { t: 'note', tone: 'tip', title: 'الدوال اللي بتتسأل', x: '`strlen` الطول، `strpos` مكان أول ظهور (وبترجّع false لو مش موجودة)، `str_replace` استبدال، `explode` نص ← مصفوفة، `implode` مصفوفة ← نص، `trim` بتشيل المسافات من الطرفين.' },
            { t: 'h', x: 'المصفوفات' },
            { t: 'p', x: 'المصفوفة متغير بيشيل أكتر من قيمة، وبتتوصف بـ **index**. فيه تلات أنواع: **Indexed** (فهرس رقمي)، **Associative** (مفاتيح بأسماء)، **Multidimensional** (مصفوفة جوه مصفوفة).' },
            { t: 'code', x: '<?php\n// Indexed\n$cars = array("Volvo", "BMW", "Toyota");\necho $cars[1];        // BMW\n$cars[] = "KIA";      // ضيف في الآخر\necho count($cars);    // 4\nunset($cars[1]);      // احذف عنصر\n\n// Associative\n$age = array("Ali" => 20, "Sara" => 22);\necho $age["Sara"];    // 22\nforeach ($age as $name => $value) {\n    echo "$name عمره $value<br>";\n}\n?>' },
            { t: 'h', x: 'دوال المصفوفات' },
            { t: 'ul', items: [
                '`is_array($x)` — تتأكد إن المتغير مصفوفة.',
                '`count($arr)` — عدد العناصر.',
                '`sort($arr)` و `rsort($arr)` — ترتيب تصاعدي/تنازلي، وبيأثروا على المصفوفة نفسها. وفيه flags زي `SORT_NUMERIC` و `SORT_STRING`.',
                '`shuffle($arr)` — ترتيب عشوائي، و`compact()` — تعمل مصفوفة من متغيرات، و`reset()` و`end()` — تروح لأول أو آخر عنصر وترجّع قيمته.'
            ] },
            { t: 'h', x: 'التعامل مع الملفات' },
            { t: 'p', x: 'PHP بتقدر تعمل ملف وتقراه وتكتب فيه وتعدّله وتمسحه. الخطوات: تتأكد إنه موجود بـ `file_exists`، تفتحه بـ `fopen(name, mode)`، تشتغل عليه، وتقفله بـ `fclose`.' },
            { t: 'code', x: '<?php\n// كتابة\n$fh = fopen("testfile.txt", "w") or die("Failed to create file");\nfwrite($fh, "Hello file\\n");\nfclose($fh);\n\n// قراءة\n$fh = fopen("testfile.txt", "r") or die("File does not exist");\n$line = fgets($fh);        // سطر واحد\n$part = fread($fh, 3);     // ٣ حروف\n$all  = fread($fh, filesize("testfile.txt"));\nfclose($fh);\n\n// أسهل: كل الملف مرة واحدة\necho file_get_contents("testfile.txt");\nfile_put_contents("testfile.txt", "سطر جديد");\n?>' },
            { t: 'note', tone: 'warn', title: 'الـ modes', x: '`w` بيمسح الملف ويكتب من الأول، و`a` بيضيف في الآخر، و`r` للقراءة بس. لو فتحت بـ `w` على ملف مهم هتخسر محتواه، فخد بالك.' }
        ],
        practical: [
            { t: 'h', x: 'اعملها بإيدك' },
            { t: 'ol', items: [
                'اكتب سكربت يطبع طول اسمك بـ `strlen` ويعكسه بـ `strrev`.',
                'خد جملة "I love PHP programming" واطبع عدد كلماتها، وبعدها قسّمها لمصفوفة بـ `explode` واطبع كل كلمة في سطر.',
                'اعمل مصفوفة أسماء واطبعها بـ `foreach`، بعدها رتّبها بـ `sort` واطبعها تاني.',
                'اعمل مصفوفة associative فيها ٣ طلاب ودرجاتهم، واحسب المتوسط (زي مثال درجات الحرارة في السلايد).',
                'اكتب سكربت يكتب سطر في ملف `testfile.txt` بـ `fopen` و`fwrite`، وبعدها يقراه كله بـ `file_get_contents` ويطبعه.',
                'جرّب `file_exists` على ملف مش موجود وشوف الناتج.'
            ] }
        ],
        questions: [
            { q: 'إيه الفرق بين single quotes و double quotes في PHP؟', a: 'single بتطبع النص زي ما هو من غير تفسير، و double بتفسّر المتغيرات والحروف الخاصة جوه النص.' },
            { q: 'إيه وظيفة explode و implode؟', a: 'explode بتحول نص لمصفوفة حسب فاصل، و implode بتلصق عناصر مصفوفة في نص واحد بفاصل.' },
            { q: 'إيه أنواع المصفوفات في PHP؟', a: 'Indexed (فهرس رقمي)، Associative (مفاتيح بأسماء)، Multidimensional (مصفوفة جوه مصفوفة).' },
            { q: 'إيه الفرق بين sort و rsort؟', a: 'sort ترتيب تصاعدي و rsort تنازلي، والاتنين بيعدلوا المصفوفة الأصلية مش بيرجّعوا واحدة جديدة.' },
            { q: 'إيه خطوات الكتابة في ملف؟', a: 'fopen بالوضع w، بعدها fwrite، وفي الآخر fclose.' },
            { q: 'إيه الفرق بين الوضع w والوضع a؟', a: 'w بيمسح محتوى الملف ويكتب من الأول، و a بيضيف في آخر الملف من غير ما يمسح.' }
        ],
        sources: 'المصادر: سلايدات Web Programming — د. مصطفى الجندي، Chapter 4: PHP String, Array and File Handling.',
        prev: 'web-l4'
    };
    if (LESSONS['web-l4']) { LESSONS['web-l4'].next = 'web-l5'; }
})();
