/* Web lessons 3 and 4: PHP basics, control statements and functions (Dr. Mostafa). */
(function () {
    var ws = SITE.subjects.filter(function (s) { return s.id === 'web'; })[0];
    if (!ws) return;
    var ids = ws.chapters.map(function (c) { return c.id; });
    if (ids.indexOf('c3') < 0) {
        ws.chapters.push({ id: 'c3', name: 'Chapter 3: PHP Basics & Control Statements', lessons: [
            { id: 'web-l3', title: 'الدرس ٣: مقدمة PHP', sub: 'السيرفر والسينتاكس والمتغيرات', ready: true },
            { id: 'web-l4', title: 'الدرس ٤: الشروط واللوبات والدوال', sub: 'if و switch و for و function', ready: true }
        ] });
    }

    LESSONS['web-l3'] = {
        subject: 'web', chapter: 'c3', chapterName: 'Chapter 3: PHP Basics & Control Statements',
        title: 'الدرس ٣: مقدمة PHP',
        sub: 'Web · Ch3-1 (د. مصطفى)',
        intro: 'لحد دلوقتي الصفحات كانت ثابتة. PHP هي اللي بتخلي الصفحة **ديناميكية**: السيرفر بيشغّل كود ويرجّع الناتج HTML. الدرس ده بيغطي يعني إيه server-side، وإزاي تجهّز بيئة تشغيل، والسينتاكس والمتغيرات والـ operators.',
        blocks: [
            { t: 'h', x: 'يعني إيه server-side programming' },
            { t: 'p', x: 'لما بتكتب URL زي `http://www.facebook.com/home.php`، المتصفح بيطلب من السيرفر يشغّل البرنامج `home.php` ويرجّعله الناتج. يعني الكود بيتنفذ على **السيرفر**، والمستخدم بيشوف HTML بس، مش الكود.' },
            { t: 'ul', items: [
                '**PHP** اختصار PHP Hypertext Preprocessor (وأصلها Personal Home Page)، لغة **server-side** بتتكتب جوه الـ HTML.',
                'بتستخدم لإيه؟ صفحات محتواها بيتغير حسب الموقف، التعامل مع قاعدة بيانات وإيميل، تسجيل دخول المستخدمين، ومعالجة الفورمز.',
                'مميزاتها: مجانية ومفتوحة المصدر، بسيطة، وشغالة على أغلب الاستضافات.'
            ] },
            { t: 'h', x: 'تجهيز بيئة التشغيل' },
            { t: 'ul', items: [
                '**XAMPP** أشهر حل: cross-platform وفيه Apache و MariaDB و PHP. فيه كمان WAMP (ويندوز) و MAMP (ماك) و LAMP (لينكس).',
                'بتنزّله وتثبته (افتراضياً في `C:\\xampp`)، وبعدين بتحط ملفاتك في فولدر **htdocs**.',
                'بتفتح الفولدر في **VS Code**، بتعمل ملف `index.php`، وبتفتح المتصفح على `localhost/اسم_الفولدر`.'
            ] },
            { t: 'h', x: 'السينتاكس الأساسي' },
            { t: 'p', x: 'اللي بين `<?php` و `?>` بيتنفذ كـ PHP، وأي حاجة بره بيتنفذ كـ HTML عادي. كل أمر بينتهي بـ **semicolon**، وكل متغير بيبدأ بـ **$**.' },
            { t: 'code', x: '<?php\necho "Hello, World!\\n";\n// كومنت سطر واحد\n/* كومنت\n   أكتر من سطر */\n?>\n<p>ده HTML عادي</p>\n<?php echo "وده PHP تاني"; ?>' },
            { t: 'h', x: 'المتغيرات' },
            { t: 'ul', items: [
                'بتبدأ بـ `$` وبعدها حرف أو `_`، وبعد كده حروف وأرقام و`_` بس، ومفيش مسافات: `$user_name`.',
                'حساسة لحالة الحروف: `$High_Score` مش نفس `$high_score`.',
                'PHP لغة **loosely typed**: مش لازم تعرّف النوع، وبتتحول القيم تلقائياً حسب السياق.'
            ] },
            { t: 'code', x: '<?php\n$username = "Fred Smith";\n$age = 16;\n$drinking_age = $age + 5;\n$is_student = TRUE;\necho $username;\necho "<br>";\necho $drinking_age;   // 21\necho gettype($age);   // integer\n?>' },
            { t: 'p', x: 'الأنواع الأساسية: **int** و **float** و **boolean** و **string** و **array** و **object**. وفي دوال بتقولك النوع زي `is_string()` و `gettype()`. والتحويل الصريح بيبقى بالشكل `(int) $x`.' },
            { t: 'h', x: 'المصفوفات' },
            { t: 'code', x: '<?php\n$team = array("Bill", "Mary", "Mike", "Chris", "Anne");\necho $team[3];   // Chris — الترقيم يبدأ من 0\n\n$oxo = array(\n  array("x", " ", "o"),\n  array("o", "o", "x"),\n  array("x", "o", " ")\n);\necho $oxo[1][2]; // x — الصف التاني العمود التالت\n?>' },
            { t: 'h', x: 'الـ Operators' },
            { t: 'ul', items: [
                '**Arithmetic**: `+` و `-` و `*` و `/` و `%` (الباقي) و `++` و `--`.',
                '**Assignment**: `=` و `+=` و `-=` و `*=` و `/=` و `.=` (لصق نص).',
                '**Comparison**: `==` و `!=` و `>` و `<` و `>=` و `<=`.',
                '**Logical**: `&&` (AND) و `||` (OR) و `xor` و `!` (NOT).'
            ] },
            { t: 'note', tone: 'tip', title: 'علامات التنصيص', x: 'الـ single quotes `\'...\'` بتطبع النص زي ما هو، والـ double quotes `"..."` بتفسّر المتغيرات جواها: `echo "This week $count people visited";` بيطبع قيمة `$count`. والهروب بتبقى بـ `\\"` جوه النص.' }
        ],
        practical: [
            { t: 'h', x: 'اعملها بإيدك' },
            { t: 'ol', items: [
                'ثبّت XAMPP، واعمل فولدر `myapp` جوه `htdocs`، وحط فيه `index.php` فيه `echo "Hello from PHP";`، وافتح `localhost/myapp`.',
                'اعمل متغيرين `$price` و`$qty` واطبع الإجمالي، وبعدها اطبع النوع بـ `gettype()`.',
                'اعمل مصفوفة فيها ٥ أسماء واطبع التالت، وبعدها اعمل مصفوفة ثنائية واطبع عنصر بالشكل `$arr[1][2]`.',
                'جرّب `%` و`++` و`+=`، واطبع الناتج في كل خطوة.',
                'اكتب نص فيه متغير بالـ double quotes وبعدها بالـ single quotes، وشوف الفرق في الناتج.'
            ] }
        ],
        questions: [
            { q: 'ليه بنقول PHP لغة server-side؟', a: 'لأن كودها بيتنفذ على السيرفر، والمتصفح بيستلم الناتج HTML بس من غير ما يشوف الكود.' },
            { q: 'إيه وظيفة فولدر htdocs؟', a: 'ده الفولدر اللي Apache بيخدم منه الملفات، فأي مشروع بتحطه جواه وبتوصله من localhost.' },
            { q: 'إزاي بيعرّف متغير في PHP؟', a: 'بعلامة $ وبعدها اسم صحيح (حرف أو _ في البداية)، وبيسند له قيمة على طول: $age = 20;' },
            { q: 'إيه الفرق بين == و =؟', a: '= إسناد (بتدي قيمة)، و == مقارنة (بتسأل هل القيمتين متساويتين).' },
            { q: 'إمتى أستخدم single quotes وإمتى double quotes؟', a: 'single لو عايز النص زي ما هو، و double لو عايز المتغيرات جوه النص تتحول لقيمها.' }
        ],
        sources: 'المصادر: سلايدات Web Programming — د. مصطفى الجندي، Chapter 3-1: Introduction to PHP (server-side، XAMPP، السينتاكس، المتغيرات، المصفوفات، الـ operators).',
        prev: 'web-l2', next: 'web-l4'
    };

    LESSONS['web-l4'] = {
        subject: 'web', chapter: 'c3', chapterName: 'Chapter 3: PHP Basics & Control Statements',
        title: 'الدرس ٤: الشروط واللوبات والدوال',
        sub: 'Web · Ch3-2 (د. مصطفى)',
        intro: 'الدرس ده هو اللي بيخلي البرنامج بياخد قرارات ويكرر شغل: المقارنات، if و else و elseif و switch، اللوبات (while و for)، وإزاي تكتب دالة وتستخدمها، وإزاي تقسّم الكود على ملفات بـ include و require.',
        blocks: [
            { t: 'h', x: 'المقارنات والقيم المنطقية' },
            { t: 'p', x: 'قيمة Boolean يا TRUE يا FALSE. التعبير `20 > 9` نتيجته TRUE، و`5 == 6` نتيجته FALSE، وبنجمع الشروط بـ **AND** و **OR** و **XOR**.' },
            { t: 'ul', items: [
                '**Equality**: `==` للمساواة و`!=` لعدم المساواة، زي `if ($month == "March")`.',
                '**Comparison**: `>` و`<` و`>=` و`<=`.',
                '**Logical**: `&&` و`||` و`xor` و`!`.'
            ] },
            { t: 'h', x: 'if و else و elseif' },
            { t: 'code', x: '<?php\n$bank_balance = 150;\n\nif ($bank_balance < 100) {\n    echo "الرصيد قليل";\n} elseif ($bank_balance > 200) {\n    echo "الرصيد كويس";\n} else {\n    echo "الرصيد متوسط";\n}\n?>' },
            { t: 'note', tone: 'warn', title: 'الأقواس', x: 'لو عندك أمر واحد ممكن تستغنى عن الأقواس، لكن الأفضل تحطها دايماً عشان متغلطش لما تضيف أوامر بعدين.' },
            { t: 'h', x: 'switch' },
            { t: 'p', x: 'الـ switch بتستخدمها لما متغير واحد ليه احتمالات كتير، وكل احتمال ليه شغل مختلف.' },
            { t: 'code', x: '<?php\nswitch ($day) {\n  case "Sat":\n    echo "أول يوم في الأسبوع";\n    break;\n  case "Fri":\n    echo "آخر يوم";\n    break;\n  default:\n    echo "يوم عادي";\n}\n?>' },
            { t: 'h', x: 'اللوبات' },
            { t: 'code', x: '<?php\n// while\n$i = 1;\nwhile ($i <= 5) {\n    echo $i . " ";\n    $i++;\n}\n\n// for\nfor ($i = 1; $i <= 5; $i++) {\n    echo "الطالب رقم $i<br>";\n}\n?>' },
            { t: 'h', x: 'الدوال' },
            { t: 'p', x: 'الدالة بتجمع كود بتستخدمه كتير، بتاخد **parameters** وبترجّع قيمة بـ **return**.' },
            { t: 'code', x: '<?php\nfunction total($price, $qty) {\n    return $price * $qty;\n}\n\necho total(50, 3);   // 150\n?>' },
            { t: 'h', x: 'تقسيم الكود على ملفات' },
            { t: 'ul', items: [
                '`include "header.php";` — بيحط محتوى الملف، ولو الملف مش موجود بيدّي **warning** ويكمّل.',
                '`require "db.php";` — نفس الفكرة لكن لو الملف مش موجود بيوقف السكربت بـ **fatal error**، وده الأفضل للملفات المهمة زي الاتصال بقاعدة البيانات.'
            ] },
            { t: 'code', x: '<?php\ninclude "header.php";\nrequire "db.php";\necho "باقي الصفحة";\n?>' }
        ],
        practical: [
            { t: 'h', x: 'اعملها بإيدك' },
            { t: 'ol', items: [
                'اعمل صفحة بتاخد متغير `$grade` وتطبع التقدير: أكبر من أو يساوي 90 "A"، وأكبر من 75 "B"، وأكبر من 60 "C"، غير كده "F" باستخدام if و elseif.',
                'نفس المنطق بالـ switch على حرف التقدير، وافتكر `break` في كل case.',
                'اطبع الأرقام من ١ لـ ١٠ بـ while، وبعدها بنفس الناتج بـ for.',
                'اكتب دالة `area($w, $h)` بترجّع المساحة، واستدعيها بثلاث قيم مختلفة.',
                'قسّم صفحتك: `header.php` فيه العنوان، و`footer.php` فيه آخر الصفحة، واعمل لهم include في `index.php`.'
            ] }
        ],
        questions: [
            { q: 'إيه الفرق بين == و ===؟', a: '== بتقارن القيمة بعد التحويل التلقائي للنوع، و === بتقارن القيمة والنوع مع بعض (أدق).' },
            { q: 'ليه بنحط break جوه switch؟', a: 'عشان نوقف التنفيذ بعد الحالة اللي طابقت، وإلا هيكمل ينفذ حالات تانية (fall through).' },
            { q: 'إمتى أستخدم while وإمتى for؟', a: 'for لما عدد التكرارات معروف، و while لما التكرار مستني شرط يتغير (زي قراءة صفوف من قاعدة بيانات).' },
            { q: 'إيه الفرق بين include و require؟', a: 'include بيدّي warning ويكمّل لو الملف مش موجود، و require بيوقف السكربت بـ fatal error.' },
            { q: 'إيه وظيفة return في الدالة؟', a: 'بترجّع القيمة للكود اللي استدعى الدالة، وبعدها الدالة بتوقف.' }
        ],
        sources: 'المصادر: سلايدات Web Programming — د. مصطفى الجندي، Chapter 3-2: Control Statements and Functions (المقارنات، if/elseif/switch، اللوبات، الدوال، include و require).',
        prev: 'web-l3'
    };
})();
