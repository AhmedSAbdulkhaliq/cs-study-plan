/* ==== exams-web3.js ==== */
/* Web exam questions: final 2025 (21 Jan 2025, CS325, Dr Mostafa Elgendy) - Question 2 written tasks. Answers by us. */
(function () {
    var S = 'نهائي ٢٠٢٥ (٢١ يناير ٢٠٢٥ - د. مصطفى الجندي) CS325 - السؤال الثاني';
    var add = function (lid, arr) {
        arr.forEach(function (e) { e.src = S; e.mine = true; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    };

    add('web-l4', [
        { q: 'Write a function to check if a triangle is equilateral, isosceles, or scalene.\nNote from the paper: an equilateral triangle has all three sides the same length; an isosceles triangle has at least two sides the same length; a scalene triangle has all sides of different lengths. For a shape to be a triangle, all sides have to be of length > 0, and the sum of the lengths of any two sides must be greater than or equal to the length of the third side.',
          a: 'إجابة من عندنا:\n```\nfunction triangleType($a, $b, $c) {\n  if ($a <= 0 || $b <= 0 || $c <= 0) return "not a triangle";\n  if (($a + $b) < $c || ($a + $c) < $b || ($b + $c) < $a) return "not a triangle";\n\n  if ($a == $b && $b == $c) return "equilateral";\n  if ($a == $b || $a == $c || $b == $c) return "isosceles";\n  return "scalene";\n}\n\necho triangleType(3, 3, 3); // equilateral\necho triangleType(3, 3, 5); // isosceles\necho triangleType(3, 4, 5); // scalene\necho triangleType(1, 2, 9); // not a triangle\n```\nلاحظ إن شرط المثلث بيتفحص **قبل** تحديد النوع، عشان (1,2,9) مايتقالش عليها scalene وهي أصلاً مش مثلث.' },
        { q: 'Given a positive integer n, find whether the number is a Palindrome or not. A number is a Palindrome if it remains the same when its digits are reversed.',
          a: 'إجابة من عندنا:\n```\nfunction isPalindrome($n) {\n  $original = $n;\n  $reversed = 0;\n\n  while ($n > 0) {\n    $digit = $n % 10;              // آخر رقم\n    $reversed = $reversed * 10 + $digit;\n    $n = intdiv($n, 10);           // نشيل آخر رقم\n  }\n\n  return $original == $reversed;\n}\n\nvar_dump(isPalindrome(12321)); // bool(true)\nvar_dump(isPalindrome(12345)); // bool(false)\n```\nطريقة تانية أسهل: `if ((string)$n === strrev((string)$n))` — بتحوّل الرقم لنص وتعيده بالـ strrev وتقارن.' },
    ]);

    add('web-l5', [
        { q: 'Suppose you have numbers as a string "78, 60, 62, 73, 85, 66, 64, 76, 63". Write a method that returns the index of the maximum and minimum element in an array.',
          a: 'إجابة من عندنا:\n```\n$str = "78, 60, 62, 73, 85, 66, 64, 76, 63";\n$arr = explode(",", $str);       // بنحوّل النص لمصفوفة\n$arr = array_map("intval", $arr); // نشيل المسافات ونحوّل لأرقام\n\n$maxIndex = 0;\n$minIndex = 0;\n\nfor ($i = 1; $i < count($arr); $i++) {\n  if ($arr[$i] > $arr[$maxIndex]) $maxIndex = $i;\n  if ($arr[$i] < $arr[$minIndex]) $minIndex = $i;\n}\n\necho "Max = " . $arr[$maxIndex] . " at index " . $maxIndex; // 85 at index 4\necho "Min = " . $arr[$minIndex] . " at index " . $minIndex; // 60 at index 1\n```\nالـ explode هي اللي بتحوّل النص لمصفوفة (الفاصل هنا الفاصلة). لو استخدمت `max($arr)` و `min($arr)` هتجيب القيمة، لكن المطلوب **الـ index**، فالمقارنة في loop أو `array_search(max($arr), $arr)`.' },
    ]);

    add('web-l7', [
        { q: 'Write a SQL statement to create a table student with columns (student_id, student_name, email, and department). Make sure that the student_id is a primary key and auto-incremented. Make sure that name has no duplicate value.',
          a: 'إجابة من عندنا (MySQL):\n```\nCREATE TABLE student (\n  student_id INT AUTO_INCREMENT PRIMARY KEY,\n  student_name VARCHAR(50) NOT NULL UNIQUE,\n  email VARCHAR(100),\n  department VARCHAR(50)\n);\n```\n`AUTO_INCREMENT` بيولّد الـ id لوحده، و `UNIQUE` على student_name بيمنع تكرار الاسم. في Oracle نفس الفكرة بس بالـ sequence، والـ UNIQUE زي ما هي.' },
        { q: 'Using the Students table, make an HTML form to search for students in a specific department. This form will send department to a PHP file called "display_data.php" using the POST method. In this file using the PDO API, display students in an HTML table.',
          a: 'إجابة من عندنا:\n**form.html**\n```\n<form action="display_data.php" method="post">\n  Department: <input type="text" name="department">\n  <input type="submit" value="Search">\n</form>\n```\n**display_data.php**\n```\n<?php\n$pdo = new PDO("mysql:host=localhost;dbname=home;charset=utf8", "root", "");\n$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\n\n$stmt = $pdo->prepare("SELECT student_id, student_name, email, department\n                       FROM student WHERE department = ?");\n$stmt->execute([$_POST["department"]]);\n$rows = $stmt->fetchAll(PDO::FETCH_ASSOC);\n\necho "<table border=\\"1\\">";\necho "<tr><th>ID</th><th>Name</th><th>Email</th><th>Department</th></tr>";\nforeach ($rows as $row) {\n  echo "<tr><td>" . $row["student_id"] . "</td><td>" . htmlspecialchars($row["student_name"]) . "</td><td>" . htmlspecialchars($row["email"]) . "</td><td>" . htmlspecialchars($row["department"]) . "</td></tr>";\n}\necho "</table>";\n?>\n```\nالنقاط المهمة اللي بيدور عليها المصحح: `method="post"` في الفورم، `action="display_data.php"`، استخدام **PDO** مش mysqli، و **prepared statement** بالـ `?` عشان SQL injection، و `htmlspecialchars` وقت الطباعة.' },
    ]);
})();
;

/* ==== exams-web4.js ==== */
/* Web exam questions: quizzes 1 and 2, May 2024 (Dr Mostafa Elgendy). Answers are the ones marked on the solved copies in the folder. */
(function () {
    var S = 'كويزات ٢٠٢٤ (مايو ٢٠٢٤ - د. مصطفى الجندي) - محلولة';
    var add = function (lid, arr) {
        arr.forEach(function (e) { e.src = S; e.mine = false; e.official = true; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    };

    add('web-l1', [
        { q: 'What determines the number of rows in a table?\na. The number of <thead> tags   b. The number of <tbody> tags   c. The number of <tr> tags inside <table> tag   d. None of them',
          a: 'الإجابة (من الورقة المحلولة): **c**. كل `<tr>` بيعمل صف جديد في الجدول، والـ thead و tbody مجرد تقسيمات للجدول مش صفوف.' },
        { q: 'Select below the heading that generally will appear in the largest font.\na. <h3>Let us get started</h3>   b. <h1>Let us get started</h1>   c. <h2>Let us get started</h2>   d. <h4>Let us get started</h4>',
          a: 'الإجابة (من الورقة المحلولة): **b. `<h1>`**. الـ h1 أكبر عنوان، وبيصغر الحجم تدريجيًا لحد h6.' },
    ]);

    add('web-l4', [
        { q: 'If $a = 12, what will be returned when ($a == 12) ? 5 : 1 is executed?\na. 1   b. 5   c. 12   d. Error',
          a: 'الإجابة (من الورقة المحلولة): **b. 5**. دي ternary operator: الشرط ($a == 12) صح، فبيرجع القيمة اللي بعد علامة الاستفهام (5)، ولو كان غلط كان رجع 1.' },
        { q: 'What is the output of the following program?\n<?php\nfunction multi($num) {\n  for ($i = 0; $i < 3; $i++) {\n    if ($num == 3);\n      echo "I Wonder";\n    if ($num == 2)\n      echo "Which One";\n    if ($num == 4)\n      echo "Is The";\n    if ($num == 1)\n      echo "Correct Answer";\n  }\n}\n$can = 7;\nmulti($can);\n?>',
          a: 'الإجابة (من الورقة المحلولة): **Error**. الكود المطبوع ناقص قوس إغلاق للدالة (الـ } الأخيرة ببتقفل الـ for بس)، فـ PHP بتوقف بـ parse error قبل ما تنفذ أي حاجة. وملحوظة تانية: `if ($num == 3);` فيها semicolon بعد الشرط، فحتى لو الأقواس اتظبطت الـ echo اللي بعدها بيتنفذ دايمًا مش جوّه الـ if. الاتنين أسباب كفاية إن الإجابة تبقى Error.' },
    ]);

    add('web-l6', [
        { q: '____ members can be referenced only by the object\'s class methods and those of any subclasses?\na. Public   b. Protected   c. Private   d. default',
          a: 'الإجابة (من الورقة المحلولة): **b. Protected**. الـ protected بتتشاف من جوه الكلاس ومن الكلاسات الوريثة، والـ private من جوه الكلاس نفسه بس.' },
        { q: '____ is a special kind of method that is invoked to construct objects.\na. Constructors   b. Method Overloading   c. Method Overriding   d. None of them',
          a: 'الإجابة (من الورقة المحلولة): **a. Constructors**. في PHP بتتكتب `function __construct() { ... }` وبتتنفذ أوتوماتيك لما تعمل `new`.' },
        { q: 'Create properties and methods that are not invoked by any particular object but rather are shared by all class instances?\na. Global members   b. Static members   c. Local variables   d. All of them',
          a: 'الإجابة (من الورقة المحلولة): **b. Static members**. بنكتب `static` وبنوصلها بـ `ClassName::$prop` أو `self::$prop` من غير كائن.' },
        { q: '____ is a supported feature in PHP object oriented.\na. Method overloading   b. Operator overloading   c. Multiple inheritance   d. Encapsulation',
          a: 'الإجابة (من الورقة المحلولة): **d. Encapsulation**. PHP بتدعم الـ encapsulation بالـ public/protected/private، لكن مابتدعمش operator overloading ولا multiple inheritance (الوراثة المتعددة) للكلاسات.' },
    ]);

    add('web-l7', [
        { q: '____ is a software that facilitates the creation and maintenance of a database.\na. Database Management System   b. Database   c. Database System   d. Relation',
          a: 'الإجابة (من الورقة المحلولة): **a. Database Management System**. الـ DBMS هو البرنامج (زي MySQL) اللي بيدير إنشاء وصيانة قاعدة البيانات؛ الـ database نفسها هي البيانات المنظمة.' },
    ]);
})();
;

/* ==== exams-web5.js ==== */
/* Web exam questions: final 2023 (25 Jan 2023, Dr Mostafa Elgendy) - multiple choice. Answers are the ones marked on the solved paper. */
(function () {
    var S = 'نهائي ٢٠٢٣ (٢٥ يناير ٢٠٢٣ - د. مصطفى الجندي) - محلول';
    var add = function (lid, arr) {
        arr.forEach(function (e) { e.src = S; e.mine = false; e.official = true; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    };

    add('web-l1', [
        { q: 'Which tag contains the meta information about the HTML page?\na. <html>   b. <title>   c. <head>   d. <body>',
          a: 'الإجابة (من الورقة المحلولة): **c. `<head>`**. الـ head جواها title و meta و link و style، ومابتظهرش في الصفحة نفسها.' },
        { q: 'Which HTML attribute is used to define styles of an element?\na. <style>   b. <css>   c. style   d. css',
          a: 'الإجابة (من الورقة المحلولة): **c. style**. زي `<p style="color: red;">`. الـ `<style>` tag تاني خالص، ده بيعرّف CSS لكل الصفحة.' },
        { q: 'Which HTML tag is used to define subscript text?\na. <sub>   b. <subscript>   c. <>   d. <subscripted>',
          a: 'الإجابة (من الورقة المحلولة): **a. `<sub>`**. مثال: H<sub>2</sub>O.' },
        { q: 'Why "href" attribute is used with <a> tag?\na. To define title text   b. To define reference of a document   c. To define destination URL   d. All of them',
          a: 'الإجابة (من الورقة المحلولة): **c. To define destination URL**. الـ href بيحدد العنوان اللي اللينك بيروح له (ممكن يكون صفحة أو ملف أو anchor).' },
        { q: 'Which is the correct HTML statement to display Hello<sup>World</sup> in a paragraph?\na. <p>Hello<sup>World</sup></p>   b. <p>Hello<top>World</top></p>   c. <p>Hello<sub>World</sub></p>   d. <p>Hello<above>World</above></p>',
          a: 'الإجابة (من الورقة المحلولة): **a**. الـ sup بيعرض النص أعلى السطر (superscript)، و top و above مش tags أصلاً.' },
    ]);

    add('web-l2', [
        { q: 'In a CSS file, there is a CSS rule for paragraphs tags - what can p be called?\na. Selector   b. Attribute   c. Property   d. Tag',
          a: 'الإجابة (من الورقة المحلولة): **a. Selector**. في `p { color: red; }` الـ p هو الـ selector، و color هي الـ property، و red هي الـ value.' },
        { q: 'Which property is used to define the text color?\na. text-color   b. font-color   c. color   d. Both A and B',
          a: 'الإجابة (من الورقة المحلولة): **c. color**. الـ text-color و font-color مش properties موجودة في CSS.' },
        { q: 'From the given options which is/are the valid way to represent a color?\na. A valid color name like "blue"   b. HEX code like "#0000ff"   c. RGB Value like "rgb(0,0,255)"   d. All of them',
          a: 'الإجابة (من الورقة المحلولة): **d. All of them**. التلاتة صح، وكمان `rgba()` و `hsl()`.' },
    ]);

    add('web-l3', [
        { q: 'Which of the following is not the scope of variable in PHP?\na. Global   b. Static   c. Local   d. Final',
          a: 'الإجابة (من الورقة المحلولة): **d. Final**. الـ scopes في PHP هي local و global و static (و parameter). كلمة final بتتعلق بالكلاسات والدوال مش بالـ scope.' },
        { q: 'PHP supports explicit type definition in variable declaration?\na. True   b. False',
          a: 'الإجابة (من الورقة المحلولة): **b. False**. PHP مش بتحتاج تحديد النوع وقت التصريح؛ النوع بيتحدد من القيمة (loosely typed). (من PHP 7 فيه type hints في parameters و return types، لكن ده مش تصريح متغير.)' },
        { q: 'Get, Post, Cookies and Sessions all are examples of ............\na. Arrays   b. Functions   c. Methods to pass information   d. None of them',
          a: 'الإجابة (من الورقة المحلولة): **c. Methods to pass information**. كلهم طرق لنقل/حفظ بيانات بين الصفحات: GET و POST في الطلب، و Cookies و Sessions في التخزين.' },
        { q: 'Which is not a valid variable name in PHP?\na. age   b. _age   c. PersonAge   d. lage',
          a: 'الإجابة (من الورقة المحلولة): **d. lage**. ملحوظة مهمة: في PHP كل المتغيرات لازم تبدأ بـ `$`، والاختيارات هنا مكتوبة من غير `$`. اللي مش صالح هو d لأن أول حرف فيها مش واضح (بيتبص عليها كرقم 1 أو حرف مش مسموح). لو الاختيار كان `$lage` كان هيبقى صالح، ولو `$1age` كان غلط.' },
        { q: 'Which PHP keyword is used to access a global variable inside the function?\na. php_global   b. global   c. global_variable   d. globalscope',
          a: 'الإجابة (من الورقة المحلولة): **b. global**. مثال: `function f(){ global $x; echo $x; }`، أو تستخدم `$GLOBALS["x"]`.' },
        { q: 'Which is the correct syntax to cast float to integer?\na. (int) float_variable   b. int (float_variable)   c. None of them   d. All of the above',
          a: 'الإجابة (من الورقة المحلولة): **a. (int) $float_variable**. الطريقة التانية `intval($float)`.' },
        { q: 'Which PHP function is used to get the square root of the given number?\na. sqrt()   b. squareroot()   c. php_sqrt()   d. find_sqrt()',
          a: 'الإجابة (من الورقة المحلولة): **a. sqrt()**. مثال: `echo sqrt(16); // 4`.' },
        { q: 'Which PHP function reads a single line from a file?\na. readline()   b. getline()   c. fget()   d. fgets()',
          a: 'الإجابة (من الورقة المحلولة): **d. fgets()**. بتقرأ سطر واحد من الملف المفتوح بـ fopen، وبتوقف عند newline أو end of file.' },
    ]);

    add('web-l4', [
        { q: 'What will be the output of the following PHP program?\n<?php\n$i = 5;\nwhile (--$i > 0 && ++$i)\n  print $i;\n?>',
          a: 'الإجابة (من الورقة المحلولة): **a. 5555555555... بلا نهاية**. الشرط بينقص $i واحد وبعدين بيزوّدها واحد تاني في نفس الشرط، فالقيمة بترجع 5 كل مرة والشرط يفضل صح، فالـ loop مابتنتهيش. ده مثال كلاسيكي على إن increment و decrement جوه نفس الشرط بيلغوا بعض.' },
    ]);

    add('web-l5', [
        { q: 'What is the strpos() function used for?\na. Locate position of a string\'s first character   b. Find the last character of a string   c. a and b   d. All of them',
          a: 'الإجابة (من الورقة المحلولة): **a. Locate position of a string\'s first character**. بترجع index أول ظهور للنص جوه النص التاني، ولو مش موجود بترجع false.' },
        { q: 'Which of the functions is used to sort an array in descending order?\na. sort()   b. asort()   c. rsort()   d. dsort()',
          a: 'الإجابة (من الورقة المحلولة): **c. rsort()**. الـ sort تصاعدي، والـ asort تصاعدي بالقيم مع الحفاظ على المفاتيح، والـ arsort تنازلي مع المفاتيح.' },
        { q: 'There are three different kinds of arrays:\na. Numeric, String, Multidimensional   b. Numeric, Associative, Dimensional   c. Numeric, Associative, Multidimensional   d. Const, Associative, Multidimensional',
          a: 'الإجابة (من الورقة المحلولة): **c. Numeric, Associative, Multidimensional**.' },
        { q: 'What will be the output of the following PHP code?\necho strpos("Hello, Includehelp!", "Includehelp!");',
          a: 'الإجابة (من الورقة المحلولة): **b. 7**. العد من الصفر: H=0, e=1, l=2, l=3, o=4, الفاصلة=5, المسافة=6, و I=7.' },
        { q: 'Which PHP functions are used to convert string to lowercase and uppercase?\na. strupper() and strlower()   b. str_toupper() and str_tolower()   c. toupper() and tolower()   d. stroupper() and strtolower()',
          a: 'الإجابة (من الورقة المحلولة): **d. strtoupper() و strtolower()**. (الاختيار d مطبوع فيه غلطة إملائية "stroupper"، والدالة الصح اسمها strtoupper.)' },
    ]);

    add('web-l6', [
        { q: 'Which of the following advanced OOP features is/are not supported by PHP?\na. Method overloading   b. Method overriding   c. Object Cloning   d. Namespaces',
          a: 'الإجابة (من الورقة المحلولة): **a. Method overloading**. PHP مابتدعمش أكثر من دالة بنفس الاسم بمعاملات مختلفة زي Java؛ اللي بتعمله هو `__call()` أو قيم افتراضية. الـ overriding والـ cloning والـ namespaces كلهم مدعومين.' },
        { q: 'The practice of separating the user from the true inner workings of an application through well-known interfaces is known as:\na. Polymorphism   b. Inheritance   c. Encapsulation   d. Abstraction',
          a: 'الإجابة (من الورقة المحلولة): **c. Encapsulation**. بنخفي التفاصيل الداخلية ونعرض واجهة محددة (public methods).' },
        { q: 'Which one of the following can be used to instantiate an object in PHP assuming the class name to be Foo?\na. $obj = new $foo;   b. $obj = new foo;   c. $obj = new foo();   d. obj = new foo();',
          a: 'الإجابة (من الورقة المحلولة): **c. `$obj = new foo();`**. لازم أقواس بعد اسم الكلاس، ولازم `$` قبل اسم المتغير، وأسماء الكلاسات في PHP مش case sensitive فـ foo = Foo.' },
    ]);

    add('web-l7', [
        { q: 'What does PDO stand for?\na. PHP Database Orientation   b. PHP Data Orientation   c. PHP Data Object   d. PHP Database Object',
          a: 'الإجابة (من الورقة المحلولة): **c. PHP Data Object**. طبقة وصول لقواعد بيانات مختلفة بنفس الكود، وبندعم فيها prepared statements.' },
    ]);

})();
;

/* ==== exams-web6.js ==== */
/* Web exam questions: final 2023 (25 Jan 2023, Dr Mostafa Elgendy) - Questions 2 and 3, written tasks. Answers by us. */
(function () {
    var S = 'نهائي ٢٠٢٣ (٢٥ يناير ٢٠٢٣ - د. مصطفى الجندي) - السؤال ٢ و ٣';
    var add = function (lid, arr) {
        arr.forEach(function (e) { e.src = S; e.mine = true; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    };

    add('web-l7', [
        { q: 'Write a SQL statement to create a table student including columns student_id, name, phone, email and department. Make sure that the student_id column is a primary key and auto increment. Also, make sure that name does not contain any duplicate value at the time of insertion.',
          a: 'إجابة من عندنا (MySQL):\n```\nCREATE TABLE student (\n  student_id INT AUTO_INCREMENT PRIMARY KEY,\n  name VARCHAR(50) NOT NULL UNIQUE,\n  phone VARCHAR(20),\n  email VARCHAR(100),\n  department VARCHAR(50)\n);\n```\nالـ `PRIMARY KEY` بيمنع التكرار والـ NULL في student_id، و `AUTO_INCREMENT` بيولّد الرقم لوحده، و `UNIQUE` على name بيرفض أي إدخال باسم موجود قبل كده.' },
        { q: 'Write a SQL statement to insert your data in this table.',
          a: 'إجابة من عندنا:\n```\nINSERT INTO student (name, phone, email, department)\nVALUES (\'Ahmed Samir\', \'01222638171\', \'ahmed@example.com\', \'CS\');\n```\nملحوظة: بنكتب الأعمدة من غير student_id لأنه AUTO_INCREMENT بيتولّد لوحده.' },
        { q: 'Using the Student table, make an HTML form to insert the student details. This form will send these details to a PHP file called "save_data.php" using POST method. In this file using PDO API to insert this data to the student table.',
          a: 'إجابة من عندنا:\n**form.html**\n```\n<form action="save_data.php" method="post">\n  Name: <input type="text" name="name"><br>\n  Phone: <input type="text" name="phone"><br>\n  Email: <input type="email" name="email"><br>\n  Department: <input type="text" name="department"><br>\n  <input type="submit" value="Save">\n</form>\n```\n**save_data.php**\n```\n<?php\n$pdo = new PDO("mysql:host=localhost;dbname=home;charset=utf8", "root", "");\n$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\n\n$stmt = $pdo->prepare("INSERT INTO student (name, phone, email, department)\n                       VALUES (?, ?, ?, ?)");\n$stmt->execute([$_POST["name"], $_POST["phone"], $_POST["email"], $_POST["department"]]);\n\necho "Saved successfully";\n?>\n```\nالمهم عند المصحح: `method="post"`، الـ action بيشاور على save_data.php، استخدام PDO، والـ prepared statement بالـ ? بدل ما تحط القيم في النص (SQL injection).' },
    ]);

    add('web-l4', [
        { q: 'Write a program to calculate factorial of a number using for loop in PHP. This program will create a form to get a number from the user, calculate the factorial and print it.',
          a: 'إجابة من عندنا:\n```\n<form method="post">\n  Number: <input type="number" name="n" min="0">\n  <input type="submit" value="Calculate">\n</form>\n\n<?php\nif (isset($_POST["n"])) {\n  $n = (int)$_POST["n"];\n  $fac = 1;\n\n  if ($n < 0) {\n    echo "Undefined for negative numbers";\n  } else {\n    for ($i = 1; $i <= $n; $i++) {\n      $fac = $fac * $i;\n    }\n    echo "Factorial of $n = $fac";\n  }\n}\n?>\n```\nالـ factorial بيبدأ من 1 وبينضرب في كل رقم لحد n. لو بدأنا من 0 هيبقى الناتج صفر دايمًا، ولو الرقم سالب مفيش factorial.' },
        { q: 'Write a PHP function that accepts an input and checks if this number n is prime by checking whether 2, 3, 4, 5, 6, ..., n/2 is a divisor.',
          a: 'إجابة من عندنا:\n```\nfunction isPrime($n) {\n  if ($n < 2) return false;          // 0 و 1 مش prime\n\n  for ($i = 2; $i <= $n / 2; $i++) {\n    if ($n % $i == 0) return false;  // لقينا قاسم\n  }\n  return true;\n}\n\nvar_dump(isPrime(7));  // true\nvar_dump(isPrime(9));  // false\n```\nالفكرة: أي عدد مركّب لازم يكون له قاسم ≤ نصفه (غير نفسه)، فبنقسم على 2 لحد n/2. ممكن نوقف عند `sqrt($n)` وده أسرع، لكن المطلوب في السؤال لحد n/2.' },
    ]);
})();
;

/* ==== exams-web7.js ==== */
/* Web exam questions: final 2024 (22 Jan 2024, CSx46, Dr Mohamed Taha). Marked answers where the solved copy has them, ours for the two theory questions. */
(function () {
    var SM = 'نهائي ٢٠٢٤ (٢٢ يناير ٢٠٢٤ - د. محمد طه) CSx46 - محلول';
    var SO = 'نهائي ٢٠٢٤ (٢٢ يناير ٢٠٢٤ - د. محمد طه) CSx46 - إجابة من عندنا';
    var add = function (lid, src, arr, mine) {
        arr.forEach(function (e) { e.src = src; e.mine = !!mine; e.official = !mine; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    };

    add('web-l1', SM, [
        { q: 'Fill in the space with the suitable HTML element (part 1 of 4):\n1) Defines a comment\n2) Defines the document type\n3) Defines a hyperlink\n4) Defines bold text\n5) Defines a single line break',
          a: 'الإجابة (من الورقة المحلولة):\n1) `<!-- ... -->`\n2) `<!DOCTYPE html>`\n3) `<a>`\n4) `<b>`\n5) `<br>`' },
        { q: 'Fill in the space with the suitable HTML element (part 2 of 4):\n6) Defines the document\'s body\n7) Defines centered text\n8) Defines a section in a document\n9) Defines a description list\n10) Defines a term/name in a description list',
          a: 'الإجابة (من الورقة المحلولة):\n6) `<body>`\n7) `<center>` (tag قديم ومش مستحسن، البديل CSS: `text-align: center`)\n8) `<section>`\n9) `<dl>`\n10) `<dt>`' },
        { q: 'Fill in the space with the suitable HTML element (part 3 of 4):\n11) Defines HTML headings\n12) Contains metadata/information for the document\n13) Defines an image\n14) Defines an input control\n15) Defines a list item',
          a: 'الإجابة (من الورقة المحلولة):\n11) `<h1>` (وحتى `<h6>`)\n12) `<meta>`\n13) `<img>`\n14) `<input>`\n15) `<li>`' },
        { q: 'Fill in the space with the suitable HTML element (part 4 of 4):\n16) Defines a paragraph\n17) Defines an ordered list\n18) Defines a title for the document\n19) Defines an unordered list\n20) Defines a client-side script',
          a: 'الإجابة (من الورقة المحلولة):\n16) `<p>`\n17) `<ol>`\n18) `<title>`\n19) `<ul>`\n20) `<script>`' },
        { q: 'HTML questions: 1) Specify an alternate text for the image. Set the image size to 250 pixels wide and 400 pixels tall.\n2) Make the element below into a link that goes to "https://fci.bu.edu.eg/".\n3) Add a list item with the text "Coffee" inside the <ul>.',
          a: 'الإجابة (من الورقة المحلولة):\n1) `<img src="image.png" alt="alternate" width="250" height="400">`\n2) `<a href="https://fci.bu.edu.eg/">the element below</a>`\n3) `<ul><li>Coffee</li></ul>`' },
        { q: 'HTML questions: 4) In the form, add an input field with the type "button" and the value "OK".\n5) Add two radio buttons in the form with the name "fav_language".',
          a: 'الإجابة (من الورقة المحلولة):\n4) `<input type="button" value="OK">`\n5) `<input type="radio" name="fav_language" value="Arabic"> Arabic<br>\n`<input type="radio" name="fav_language" value="English"> English`\nالمهم إن الاتنين بنفس الـ name عشان يبقوا مجموعة واحدة (يختار واحد بس).' },
    ], false);

    add('web-l2', SM, [
        { q: 'CSS questions: 1) Set the color of all <p> elements to blue.',
          a: 'الإجابة (من الورقة المحلولة): `p { color: blue; }`' },
        { q: 'CSS questions: 2) Set the color of the element with id="1ddd12" to red.',
          a: 'الإجابة (من الورقة المحلولة): `#1ddd12 { color: red; }`\nملحوظة: الـ id في HTML5 بيقبل يبدأ برقم، لكن في CSS لازم نهرب الرقم بـ `\\31 ddd12` لو المتصفح رفضه؛ في الامتحان الإجابة دي هي المطلوبة.' },
        { q: 'CSS questions: 3) Add an external style sheet with the URL: "page_style.css".',
          a: 'الإجابة (من الورقة المحلولة): `<link rel="stylesheet" href="page_style.css">`\nالـ link بيتكتب جوه الـ `<head>`، والـ rel لازم يكون stylesheet.' },
        { q: 'CSS questions: 4) Use the border shorthand property to set a "5px", "Solid", and "brown" border for the <p> elements.',
          a: 'الإجابة (من الورقة المحلولة): `p { border: 5px solid brown; }`\nالترتيب في الـ shorthand: العرض ثم النوع ثم اللون.' },
        { q: 'CSS questions: 5) Set the font for <h2> to "Calibri".',
          a: 'الإجابة (من الورقة المحلولة): `h2 { font-family: "Calibri"; }`' },
    ], false);

    add('web-l1', SO, [
        { q: 'What is the difference between a Web Designer and a Web Developer?',
          a: 'إجابة من عندنا:\n**Web Designer** بيهتم بالشكل والتصميم: الألوان، الخطوط، الـ layout، تجربة المستخدم، والـ mockups (غالبًا Figma أو Photoshop).\n**Web Developer** بيهتم بالتنفيذ: بيحوّل التصميم لكود HTML/CSS/JS، وبيبني الـ back-end وقاعدة البيانات والـ APIs.\nباختصار: المصمم بيرسم إزاي الموقع يبقى شكله، والمطوّر بينفّذ ويخلي الموقع شغال فعلاً.' },
        { q: 'What is the difference between front-end and back-end web development?',
          a: 'إجابة من عندنا:\n**Front-end**: الجزء اللي بيشتغل في المتصفح عند المستخدم (HTML و CSS و JavaScript)، ومسؤول عن الشكل والتفاعل.\n**Back-end**: الجزء اللي بيشتغل على السيرفر (PHP و MySQL مثلاً)، ومسؤول عن المنطق والبيانات والأمان والـ authentication.\nالاتنين بيتقابلوا عند الـ API أو الصفحات اللي السيرفر بيبعتها للمتصفح.' },
    ], true);

})();
;

/* ==== exams-web8.js ==== */
/* Web exam questions: midterm 2025-2026 (11 Nov 2025). The copy in the folder has a student's marks with mistakes, so answers are ours. */
(function () {
    var S = 'ميدتيرم ٢٠٢٥-٢٠٢٦ (١١ نوفمبر ٢٠٢٥) - إجابة من عندنا';
    var add = function (lid, arr) {
        arr.forEach(function (e) { e.src = S; e.mine = true; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    };

    add('web-l1', [
        { q: 'Write True or False:\n1) JavaScript can change the HTML content dynamically.\n2) The <img> tag requires a closing tag.\n3) The id attribute can be used multiple times in one page.\n4) External CSS files use the extension .css.\n5) HTML is case-sensitive.',
          a: 'إجابة من عندنا (التصحيح على النسخة اللي في الفولدر فيه أخطاء، فالإجابات دي متأكدين منها):\n1) **True** — JavaScript بيغيّر المحتوى بـ `document.getElementById(...).innerHTML`.\n2) **False** — `<img>` من الـ void elements، مالهاش closing tag. (العلامة على الورقة بتقول True وده غلط.)\n3) **False** — الـ id فريد في الصفحة؛ للتكرار استخدم class.\n4) **True** — ملفات CSS الخارجية امتدادها .css.\n5) **False** — HTML مش case-sensitive (بتقبل `<P>` و `<p>`)، لكن الأفضل تكتبها lowercase.' },
        { q: 'Which HTML tag is used to create a hyperlink?\na. <link>   b. <href>   c. <a>   d. <url>',
          a: 'الإجابة: **c. `<a>`** مع الـ href، زي `<a href=\"page.html\">`. الـ `<link>` بتستخدم لربط ملفات زي CSS مش لعمل لينك في الصفحة.' },
        { q: 'Which element is used to insert an image?\na. <image>   b. <img>   c. <src>   d. <pic>',
          a: 'الإجابة: **b. `<img>`**.' },
        { q: 'Which attribute is required in the <img> tag?\na. alt   b. title   c. src   d. id',
          a: 'الإجابة: **c. src**. من غير src مفيش صورة تتعرّض. (والـ alt مهم جدًا ومطلوب في الـ accessibility، لكن اللي بيحدد الصورة نفسها هو src.)' },
        { q: 'Which of the following is NOT a JavaScript data type?\na. Number   b. String   c. Character   d. Boolean',
          a: 'الإجابة: **c. Character**. JavaScript مفيش فيها نوع اسمه character؛ الحرف الواحد بيتخزن كـ String طوله 1.' },
        { q: 'Which keyword declares a variable that can change?\na. const   b. var   c. static   d. define',
          a: 'الإجابة: **b. var** (وكمان `let`). الـ const قيمة ثابتة مش بتتغير، و static و define مش كلمات JS للتصريح عن متغير.' },
        { q: 'Which HTML element is used to embed JavaScript?\na. <script>   b. <js>   c. <javascript>   d. <code>',
          a: 'الإجابة: **a. `<script>`**.' },
        { q: 'Which element is used to define a table row?\na. <td>   b. <tr>   c. <th>   d. <table>',
          a: 'الإجابة: **b. `<tr>`**. الـ td خلية بيانات، والـ th خلية عنوان، والـ table الجدول كله.' },
        { q: 'Which attribute is used to specify a URL for a link?\na. href   b. src   c. link   d. url',
          a: 'الإجابة: **a. href**.' },
        { q: 'What does the <meta charset="UTF-8"> tag do?\na. Defines the page title   b. Sets the character encoding   c. Links an external stylesheet   d. Adds metadata for SEO',
          a: 'الإجابة: **b. Sets the character encoding**. الـ UTF-8 هي اللي بتخلي العربي يظهر صح؛ من غيرها بيطلع رموز غريبة.' },
        { q: 'Which tag is used to define a list item inside <ul> or <ol>?\na. <li>   b. <list>   c. <item>   d. <ul>',
          a: 'الإجابة: **a. `<li>`**.' },
        { q: 'Write the HTML code for the following output:\nPersonal information:\nFirst name: [ Mickey ]\nLast name: [ Mouse ]\n[ Submit ]',
          a: 'إجابة من عندنا:\n```\n<html>\n<head><title>Form Example</title></head>\n<body>\n  <p>Personal information:</p>\n\n  <form>\n    <p>First name: <input type="text" name="firstName" value="Mickey"></p>\n    <p>Last name: <input type="text" name="lastName" value="Mouse"></p>\n    <input type="submit" value="Submit">\n  </form>\n</body>\n</html>\n```\nالمهم: كل input جواه `name` (اللي السيرفر بيستقبل بيه القيمة)، و `value` هي القيمة الظاهرة، و `<input type="submit">` جوه الـ form عشان يبعت.' },
    ]);

    add('web-l2', [
        { q: 'True or False: External CSS files use the extension .css.',
          a: 'الإجابة: **True**. وبتتربط بالصفحة بـ `<link rel=\"stylesheet\" href=\"style.css\">` جوه الـ head.' },
    ]);
})();
;

/* ==== exams-web9.js ==== */
/* Web exam questions: midterm 2024 (14 Nov 2024, Dr Mostafa Elgendy) and the 2025 platform quiz 1. Answers by us. */
(function () {
    var SM = 'ميدتيرم ٢٠٢٤ (١٤ نوفمبر ٢٠٢٤ - د. مصطفى الجندي) - إجابة من عندنا';
    var SQ = 'كويز المنصة ٢٠٢٥ (كويز ١) - إجابة من عندنا';
    var add = function (lid, src, arr) {
        arr.forEach(function (e) { e.src = src; e.mine = true; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    };

    add('web-l3', SM, [
        { q: 'Which is not a valid variable name in PHP?\na. age   b. _age   c. PersonAge   d. lage',
          a: 'إجابة من عندنا: **d. lage**. الاختيارات مطبوعة من غير `$`، واللي مش صالح هو اللي بيبدأ برقم (اتقري في الورقة كـ 1age). أي اسم متغير في PHP لازم يبدأ بحرف أو underscore.' },
    ]);

    add('web-l1', SM, [
        { q: 'Relative URLs are used to ......\na. link the same page with other sites   b. link other pages with other sites   c. does not link   d. link other pages within the same site',
          a: 'إجابة من عندنا: **d. link other pages within the same site**. الـ relative URL زي `about.html` أو `/images/a.png` بيتبني على مسار الصفحة الحالية، عكس الـ absolute اللي فيه الدومين كامل.' },
    ]);

    add('web-l2', SM, [
        { q: 'The following is the correct format of a CSS style rule:\na. declaration {selector}.   b. selector {declaration}.   c. CSS rule: <rule definition>.   d. style: "rule declaration".',
          a: 'إجابة من عندنا: **b. selector { declaration }**. مثال: `p { color: red; }` — الـ selector هو p، والـ declaration هو color: red.' },
        { q: 'Write CSS code for heading 1 (h1) and paragraph (p) tags that will be used in several pages of a static website as follows:\na. Paragraph: font type is Arial and font size is 15 points.\nb. Header 1: color is red, and alignment is center.',
          a: 'إجابة من عندنا (ملف CSS خارجي عشان يتستخدم في كذا صفحة):\n```\n/* style.css */\np {\n  font-family: Arial;\n  font-size: 15pt;\n}\n\nh1 {\n  color: red;\n  text-align: center;\n}\n```\nوبتربطه بكل صفحة: `<link rel="stylesheet" href="style.css">` جوه الـ head. لاحظ إن الوحدة `pt` للخطوط في الـ CSS، و `text-align: center` هي اللي بتوسّط.' },
        { q: 'Which CSS property makes the text bold?\na. font-bold   b. text-style   c. weight   d. font-weight',
          a: 'إجابة من عندنا: **d. font-weight**. مثال: `font-weight: bold;` أو `font-weight: 700;`.' },
    ]);

    add('web-l1', SQ, [
        { q: 'What will typeof [] return?\na. undefined   b. list   c. object   d. array',
          a: 'إجابة من عندنا: **c. object**. دي حاجة بتتسأل كتير: المصفوفة في JavaScript نوعها object، عشان كده بنستخدم `Array.isArray([])` لو عايزين نتأكد إنها مصفوفة فعلاً.' },
    ]);
})();
;

/* ==== exams-ai3.js ==== */
/* AI practical: platform quiz assignment (VacuumAgent). Solution by us. */
(function () {
    var S = 'واجب المنصة ٢٠٢٦ - Vacuum Cleaner Agent (إجابة من عندنا)';
    var add = function (lid, arr) {
        arr.forEach(function (e) { e.src = S; e.mine = true; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    };

    add('ai-l1', [
        { q: 'Assignment (platform quiz): Design a Vacuum Cleaner Agent that operates in a simple environment of two rooms (A and B).\nEnvironment rules: each room can be Clean or Dirty. The agent can Move Left, Move Right, or Suck Dirt. The goal is to clean all rooms using the minimum possible actions.\nRequirements:\n1) Create a Python class called VacuumAgent.\n2) Represent the environment using a dictionary.\n3) The agent should sense the current room status, clean the room if dirty, and move to the other room if necessary.\n4) Display all actions performed by the agent.\nSample input: environment = {"A": "Dirty", "B": "Dirty"}',
          a: 'إجابة من عندنا (Python):\n```python\nclass VacuumAgent:\n    def __init__(self, environment, start="A"):\n        self.env = environment      # dict: {"A": "Dirty", "B": "Clean"}\n        self.location = start\n        self.actions = []\n\n    def other_room(self):\n        return "B" if self.location == "A" else "A"\n\n    def suck(self):\n        self.env[self.location] = "Clean"\n        self.actions.append("Sucking dirt in Room " + self.location)\n\n    def move(self):\n        target = self.other_room()\n        self.actions.append("Moving to Room " + target)\n        self.location = target\n\n    def all_clean(self):\n        return all(status == "Clean" for status in self.env.values())\n\n    def run(self):\n        while not self.all_clean():\n            # 1) الحسّاسة: يشوف حالة الأوضة اللي هو فيها\n            print("Room " + self.location + " is " + self.env[self.location])\n\n            # 2) لو الأوضة فيها تراب ينضفها\n            if self.env[self.location] == "Dirty":\n                self.suck()\n                print(self.actions[-1])\n\n            # 3) لو لسه فيه أوضة مش نضيفة يروح لها\n            if not self.all_clean():\n                self.move()\n                print(self.actions[-1])\n            else:\n                print("All rooms are clean")\n\n        return self.actions\n\n\nenvironment = {"A": "Dirty", "B": "Dirty"}\nagent = VacuumAgent(environment)\nagent.run()\nprint("Total actions:", len(agent.actions))\n```\n\n**الـ output** (نفس شكل المطلوب في الواجب):\n```\nRoom A is Dirty\nSucking dirt in Room A\nMoving to Room B\nRoom B is Dirty\nSucking dirt in Room B\nAll rooms are clean\nTotal actions: 3\n```\n\n**ليه دي أقل عدد خطوات؟**\nلو بدأت من A والأوضتين مش نضيفين: لازم **suck** في A، ثم **move** لـ B، ثم **suck** في B = 3 أفعال. مفيش طريقة أقل، لأن كل أوضة مش نضيفة لازم فعل تنظيف ليها، وأي تنقل بينهم لازم حركة.\n\n**لو الوضع مختلف**: لو الأوضة اللي بدأت فيها نضيفة أصلاً، الـ agent بيتنقل على طول من غير suck، وعدد الأفعال يبقى 2 (move + suck). ولو الأوضتين نضيفين، مفيش أي فعل خالص.\n\n**النقطة اللي بتفرق في التصحيح**: الـ agent هنا **reflex agent** لأنه بيقرر من الـ percept الحالي (حالة الأوضة اللي هو فيها) بس، ومش محتاج يخطط لكل الاحتمالات من الأول — وده اللي السؤال بيقصده بـ sense ثم act.' },
    ]);
})();
;

/* ==== exams-web10.js ==== */
/* Web exam questions: 2025 platform quiz 2. The quiz review screenshots show the correct answers, so these are official. */
(function () {
    var S = 'كويز المنصة ٢٠٢٥ (كويز ٢) - الإجابات الرسمية';
    var add = function (lid, arr) {
        arr.forEach(function (e) { e.src = S; e.mine = false; e.official = true; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    };

    add('web-l1', [
        { q: 'Which JavaScript keyword is used to declare a variable?\na. string   b. var   c. int   d. float',
          a: 'الإجابة الرسمية (من شاشة تصحيح الكويز): **b. var**. وفيه كمان `let` و `const` في النسخ الحديثة من JavaScript.' },
        { q: 'Which JavaScript event occurs when a button is clicked?\na. onmouseover   b. onload   c. onchange   d. onclick',
          a: 'الإجابة الرسمية: **d. onclick**. مثال: `<button onclick="myFunc()">` أو `el.addEventListener("click", myFunc)`.' },
        { q: 'Which attribute specifies the image path in HTML?\na. href   b. link   c. src   d. path',
          a: 'الإجابة الرسمية: **c. src**.' },
        { q: 'Which JavaScript object is used to work with dates and time?\na. Time   b. Calendar   c. Date   d. Clock',
          a: 'الإجابة الرسمية: **c. Date**. مثال: `var d = new Date();`.' },
        { q: 'Which HTML attribute specifies inline CSS styles?\na. font   b. style   c. class   d. css',
          a: 'الإجابة الرسمية: **b. style**. زي `<p style="color: red;">`. الـ class بيربط لملف CSS مش بيكتب ستايل مباشر.' },
        { q: 'Which JavaScript keyword stops a loop?\na. stop   b. end   c. exit   d. break',
          a: 'الإجابة الرسمية: **d. break**. و `continue` بتقفز للدورة اللي بعدها من غير ما تخرج من اللوب.' },
    ]);

    add('web-l2', [
        { q: 'Which CSS property is used to make text italic?\na. text-decoration   b. font-weight   c. font-style   d. text-transform',
          a: 'الإجابة الرسمية: **c. font-style**. مثال: `font-style: italic;`. الـ font-weight للتعريض، والـ text-decoration للخط تحت النص، والـ text-transform لتغيير حالة الحروف.' },
        { q: 'Which CSS property controls the size of text?\na. text-size   b. font-weight   c. font-size   d. text-style',
          a: 'الإجابة الرسمية: **c. font-size**. مثال: `font-size: 16px;` أو `1.2em`.' },
        { q: 'Which CSS property is used to change the background color?\na. color   b. bgcolor   c. background-image   d. background-color',
          a: 'الإجابة الرسمية: **d. background-color**. الـ `color` بتغيّر لون النص نفسه مش الخلفية، والـ bgcolor attribute قديم في HTML.' },
        { q: 'Which CSS property is used to center text horizontally?\na. float   b. text-align   c. position   d. align',
          a: 'الإجابة الرسمية: **b. text-align**. مثال: `text-align: center;` (وفيها left و right و justify).' },
    ]);
})();
;

/* ==== exams-web11.js ==== */
/* Web exam questions: Midterm 2024-2025 (14/11/2024), Dr Mostafa Elgendy. Page 1 of the paper only. No official key in the folder, so answers are ours. */
(function () {
    var S = 'ميدتيرم ٢٠٢٤-٢٠٢٥ (١٤/١١/٢٠٢٤) - د. مصطفى الجندي';
    var add = function (lid, arr) {
        arr.forEach(function (e) { e.src = S; e.mine = true; e.official = false; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    };

    add('web-l3', [
        { q: 'Which is not a valid variable name in PHP?\na. age   b. _age   c. PersonAge   d. 1age',
          a: 'إجابتنا: **d. 1age**. اسم المتغير في PHP لازم يبدأ بحرف أو underscore `_`، مش برقم. والـ `_age` صحيح لأن الـ underscore مسموح في البداية.' },
    ]);

    add('web-l2', [
        { q: 'The following is the correct format of a CSS style rules:\na. declaration {selector}.   b. selector {declaration}.   c. CSS rule: <rule definition>.   d. style: "rule declaration".',
          a: 'إجابتنا: **b. selector {declaration}**. يعني بنكتب الـ selector الأول (زي `p` أو `.title`) وبعدين بين قوسين الـ declaration اللي هو property: value.' },
        { q: 'Write CSS code for heading 1 (h1) and paragraph (p) tags that will be used in several pages of a static website as follows:\na. Paragraph: font type is Ariel and font size is 15 points.\nb. Header 1: color is red, and alignment is center.',
          a: 'إجابتنا:\n```css\np {\n    font-family: Arial;\n    font-size: 15pt;\n}\n\nh1 {\n    color: red;\n    text-align: center;\n}\n```\nملاحظتين: (١) الاسم الصح للخط `Arial` مش `Ariel`. (٢) بنكتب الكود في ملف CSS خارجي (مثلاً `style.css`) ونربطه بكل صفحة بـ `<link rel="stylesheet" href="style.css">`، وده اللي يخليه شغّال على كل صفحات الموقع.' },
    ]);

    add('web-l1', [
        { q: 'Which of the following HTML tag is the special formatting tag?\na. <p>   b. <b>   c. <pre>   d. None of them.',
          a: 'إجابتنا: **c. <pre>**. تاج `pre` معناه preformatted text: بيعرض النص بنفس المسافات والأسطر اللي مكتوبة في الكود، وبخط ثابت العرض. أما `<p>` ففقرة عادية و `<b>` تعريض.' },
        { q: 'Relative URLs are used to .......\na. link the same page with other sites.   b. link other pages with other sites.   c. does not link.   d. link other pages within the same site.',
          a: 'إجابتنا: **d. link other pages within the same site**. الـ relative URL مسار بالنسبة للصفحة الحالية زي `about.html` أو `../images/logo.png`، والـ absolute URL هو اللي فيه الدومين كامل.' },
        { q: 'Which HTML element is used to define description data?\na. <li>   b. <ol>   c. <dd>   d. <dl>',
          a: 'إجابتنا: **c. <dd>**. الـ `<dd>` معناها description data (الوصف)، وبتيجي جوه `<dl>` مع `<dt>` اللي هو المصطلح. و `<li>` عنصر في ليستة و `<ol>` ليستة مرتبة.' },
    ]);

    add('web-l5', [
        { q: 'How can we count the number of elements in an array?\na. Using sizeof().   b. None of them.   c. Length().   d. count().',
          a: 'إجابتنا: **d. count()**. `count($arr)` بترجع عدد عناصر المصفوفة. وخد بالك إن `sizeof()` في PHP موجودة وشغالة، لكنها مجرد alias لـ `count()`، والورقة عايزة `count()`.' },
    ]);
})();
;

/* ==== exams-web12.js ==== */
/* Web exam questions: Midterm 2022 (general), Dr Mostafa Elgendy. No official key in the folder, so answers are ours. */
(function () {
    var S = 'ميدتيرم ٢٠٢٢ (عام) - د. مصطفى الجندي';
    var add = function (lid, arr) {
        arr.forEach(function (e) { e.src = S; e.mine = true; e.official = false; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    };

    add('web-l3', [
        { q: 'Which PHP statement will give output as $x on the screen?\na. echo "\\$x";   b. echo "$$x";   c. echo "/$x";   d. echo "$x;"',
          a: 'إجابتنا: **a. echo "\\$x";**. الـ backslash بيعمل escape للدولار، فالنص اللي بيتطبع هو `$x` نفسه. من غير الـ escape الـ PHP هتعتبر `$x` متغير وتحط قيمته.' },
        { q: 'Which of the following is not the scope of variable in PHP?\na. Global   b. Static   c. Local   d. Final',
          a: 'إجابتنا: **d. Final**. الـ scopes في PHP هي local و global و static (وكمان function parameter). أما `final` فدي كلمة بتتستخدم مع الكلاس والدوال في الوراثة، مش scope لمتغير.' },
        { q: 'PHP supports explicit type definition in variable declaration?\na. True   b. false.',
          a: 'إجابتنا: **b. false**. PHP لغة loosely typed، المتغير بيتحدد نوعه من القيمة اللي بتتحط فيه من غير ما تكتب النوع. (في PHP 7+ فيه type declarations للـ parameters والـ return، بس مش في تعريف المتغير العادي).' },
    ]);

    add('web-l4', [
        { q: 'If $a = 12 what will be returned when ($a == 12) ? 5 : 1; is executed?\na. 1   b. 5   c. 12   d. Error',
          a: 'إجابتنا: **b. 5**. ده ternary operator: `condition ? value_if_true : value_if_false`. الشرط `$a == 12` صح، فبيرجع 5.' },
    ]);

    add('web-l1', [
        { q: 'What determines the number of rows in a table?\na. The number of <thead> tags   b. The number of <tbody> tags   c. The number of <tr> tags inside <table> tag.   d. None of them.',
          a: 'إجابتنا: **c. The number of <tr> tags inside <table> tag**. كل `<tr>` = صف واحد في الجدول.' },
    ]);

    add('web-l5', [
        { q: 'How can we count the number of elements in an array?\na. Using sizeof().   b. None of them.   c. Length().   d. count().',
          a: 'إجابتنا: **d. count()**. و`sizeof()` في PHP موجودة لكنها alias لـ `count()`.' },
        { q: 'What is the strpos() function used for?\na. Locate position of a string\'s first character.   b. Find the last character of a string.   c. a and b.   d. All of them.',
          a: 'إجابتنا: **a**. `strpos($haystack, $needle)` بترجع رقم أول مكان فيه النص اللي بتدور عليه جوه النص الكبير. لو مش لاقياه بترجع `false`.' },
        { q: 'Suppose you have an input string, write a PHP program to check if this string is a palindrome or not.',
          a: 'إجابتنا:\n```php\n<?php\n$str = "level";\n$rev = strrev($str);\n\nif ($str == $rev) {\n    echo "palindrome";\n} else {\n    echo "not palindrome";\n}\n?>\n```\n`strrev()` بتعكس النص، ولو النص زي معكوسه يبقى palindrome.' },
        { q: 'Suppose you have these numbers as a string "78, 60, 62, 68, 71, 73, 85, 66, 64, 76, 63", write a PHP program to display these numbers in descending and ascending order.',
          a: 'إجابتنا:\n```php\n<?php\n$numbers = "78, 60, 62, 68, 71, 73, 85, 66, 64, 76, 63";\n$arr = explode(", ", $numbers);   // بنحوّل النص لمصفوفة\n\nrsort($arr);\necho "desc order: " . implode(", ", $arr) . "<br>";\n\nsort($arr);\necho "asc order: " . implode(", ", $arr) . "<br>";\n?>\n```\n`explode` بتفصل النص على الفاصلة، و`sort` تصاعدي و`rsort` تنازلي، و`implode` ترجّعهم نص تاني.' },
    ]);
})();
;

/* ==== exams-web13.js ==== */
/* Web exam questions: Network and Web Programming Midterm (NCS343, 30/11/2022), Dr Mostafa Elgendy. No official key, so answers are ours. */
(function () {
    var S = 'ميدتيرم ٢٠٢٢ (Network and Web Programming NCS343) - ٣٠/١١/٢٠٢٢';
    var add = function (lid, arr) {
        arr.forEach(function (e) { e.src = S; e.mine = true; e.official = false; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    };

    add('web-l3', [
        { q: 'Which PHP statement will give output as $x on the screen?\na. echo "\\$x";   b. echo "$$x";   c. echo "/$x";   d. echo "$x;"',
          a: 'إجابتنا: **a. echo "\\$x";**. الـ backslash بيعمل escape للدولار فيتطبع النص `$x` حرفياً.' },
        { q: 'PHP supports explicit type definition in variable declaration?\na. True   b. false.',
          a: 'إجابتنا: **b. false**. المتغير في PHP بياخد نوعه من القيمة، مش من تعريف صريح زي `int x = 5;` في C++ أو Java.' },
    ]);

    add('web-l1', [
        { q: 'Select below the heading that generally will appear in the largest font:\na. <h3>Let us get started</h3>   b. <h1>Let us get started</h1>   c. <h2>Let us get started</h2>   d. <h4>Let us get started</h4>',
          a: 'إجابتنا: **b. <h1>**. العناوين من h1 لأكبر خط لـ h6 لأصغر خط.' },
        { q: 'What is the path for an image located in the same folder as the current page?\na. <img src="pic.jpg">   b. <img src="../pic.jpg">   c. <img src="images/pic.jpg">   d. <img src="/images/pic.jpg">',
          a: 'إجابتنا: **a. `<img src="pic.jpg">`**. الاسم لوحده معناه "في نفس الفولدر". الـ `../` معناها فولدر فوق، و`/` في الأول معناها من root الموقع.' },
        { q: 'What determines the number of rows in a table?\na. The number of <thead> tags   b. The number of <tbody> tags   c. The number of <tr> tags inside <table> tag.   d. None of them.',
          a: 'إجابتنا: **c**. عدد الـ `<tr>` هو عدد الصفوف.' },
        { q: 'Relative URLs are used to .......\na. link the same page with other sites.   b. link other pages with other sites.   c. does not link.   d. link other pages within the same site.',
          a: 'إجابتنا: **d. link other pages within the same site**.' },
        { q: 'Write the HTML code that produces the following output:\nHeading 2: Commonly fresh vegetable and fruits\n- Some fruits: (1. Banana 2. Apple 3. Mango 4. kiwi)\n- Some vegetables: (1. Onion 2. Leak 3. Carrot 4. Cucumber)',
          a: 'إجابتنا:\n```html\n<h2>Commonly fresh vegetable and fruits</h2>\n<ul>\n    <li>Some fruits:\n        <ol>\n            <li>Banana</li>\n            <li>Apple</li>\n            <li>Mango</li>\n            <li>kiwi</li>\n        </ol>\n    </li>\n    <li>Some vegetables:\n        <ol>\n            <li>Onion</li>\n            <li>Leak</li>\n            <li>Carrot</li>\n            <li>Cucumber</li>\n        </ol>\n    </li>\n</ul>\n```\n`<ul>` ليستة نقط، وجواها `<ol>` ليستة أرقام.' },
    ]);

    add('web-l4', [
        { q: 'What is the output of the following program?\n<?php\nfunction track() {\n    static $count = 1;\n    $count++;\n    echo $count;\n}\ntrack();\ntrack();\ntrack();\n?>',
          a: 'إجابتنا: **234**. الـ `static` بتخلي المتغير يحتفظ بقيمته بين كل نداء والتاني، فالأول بيبقى 1+1=2، والتاني 3، والتالت 4، وبيتطبعوا ورا بعض من غير فواصل.' },
        { q: 'Write a PHP function that accepts an input and checks if this number n is prime by checking whether 2, 3, 4, 5, 6, ..., n/2 is a divisor.',
          a: 'إجابتنا:\n```php\n<?php\nfunction isPrime($n) {\n    if ($n < 2) {\n        return false;\n    }\n    for ($i = 2; $i <= $n / 2; $i++) {\n        if ($n % $i == 0) {\n            return false;   // لقينا قاسم، يبقى مش أولي\n        }\n    }\n    return true;\n}\n\necho isPrime(7) ? "prime" : "not prime";\n?>\n```\nالفكرة: الرقم الأولي مبيتقسمش على أي رقم من 2 لحد نصفه. أول ما نلاقي قاسم بنرجع `false` على طول.' },
    ]);
})();
;

/* ==== exams-web14.js ==== */
/* Web exam questions: oral 2024 quiz (Google Form on PHP OOP and SQL). The answer screenshots mark the correct option, so these are official. */
(function () {
    var S = 'أسئلة oral ٢٠٢٤ - فورم (الإجابات الرسمية)';
    var add = function (lid, arr) {
        arr.forEach(function (e) { e.src = S; e.mine = false; e.official = true; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    };

    add('web-l6', [
        { q: 'Which of the following is a supported feature in PHP object oriented?\na. Method overloading   b. Operator overloading   c. Multiple inheritance   d. Encapsulation',
          a: 'الإجابة الرسمية: **d. Encapsulation**. PHP مش بتدعم multiple inheritance (بس فيه traits)، والـ operator overloading مش موجود فيها، والـ method overloading الحقيقي مش مدعوم بنفس شكل Java.' },
        { q: '....... members can be referenced only by the object\'s class methods and those of any subclasses.\na. Public   b. Protected   c. Private   d. Default',
          a: 'الإجابة الرسمية: **b. Protected**. الـ private للكلاس نفسه بس، والـ protected للكلاس وأي كلاس وارث منه، والـ public لأي حد.' },
        { q: '....... is a special kind of methods that are invoked to construct objects.\na. Constructors   b. Method Overloading   c. Method Overriding   d. None of them',
          a: 'الإجابة الرسمية: **a. Constructors**. في PHP بتتكتب `function __construct() { }` وبتشتغل أوتوماتيك أول ما تعمل `new` للكلاس.' },
        { q: 'Create properties and methods that are not invoked by any particular object but rather are shared by all class instances?\na. Global members   b. Static members   c. Local variables   d. All of them',
          a: 'الإجابة الرسمية: **b. Static members**. بتتعرف بـ `static` وبتتنادى بـ `ClassName::member` أو `self::` جوه الكلاس، ومش محتاجة object.' },
    ]);

    add('web-l7', [
        { q: 'Which of the following is a default join type?\na. Right join   b. Inner join   c. Left join   d. None of the above',
          a: 'الإجابة الرسمية: **b. Inner join**. لو كتبت `JOIN` من غير ما تحدد نوع، الافتراضي إنه INNER JOIN.' },
        { q: 'Which of the following SQL statement selects only unique values from \'section\' column of table \'school\'?\na. SELECT section FROM school;   b. SELECT * FROM school;   c. SELECT DISTINCT section FROM school;   d. SELECT ALL section FROM school;',
          a: 'الإجابة الرسمية: **c. `SELECT DISTINCT section FROM school;`**. الـ DISTINCT بتشيل التكرار من النتيجة.' },
        { q: 'What is the purpose of the SQL keyword "DISTINCT" in a SELECT statement?\na. To filter NULL values   b. To retrieve unique values from a column   c. To delete duplicate records   d. To sort the result set',
          a: 'الإجابة الرسمية: **b. To retrieve unique values from a column**. مهم: DISTINCT بتشيل التكرار من نتيجة العرض بس، مش بتحذف صفوف من الجدول.' },
        { q: 'Which one of the following statements is used to create a table?\na. CREATE TABLE table_name (column_name column_type);   b. CREATE table_name (column_type column_name);   c. CREATE table_name (column_name column_type);   d. CREATE TABLE table_name (column_type column_name);',
          a: 'الإجابة الرسمية: **a. `CREATE TABLE table_name (column_name column_type);`**. لازم `CREATE TABLE` بالكامل، والترتيب اسم العمود الأول وبعده نوعه.' },
        { q: 'The SQL LIKE operator is used in which of the following clause?\na. Having   b. Option 2   c. Where   d. Group by',
          a: 'الإجابة الرسمية: **c. Where**. مثال: `SELECT * FROM students WHERE name LIKE "Ah%";` والـ `%` معناها أي حاجة بعد كده.' },
        { q: '....... is a software that facilitates the creation and maintenance of a database.\na. Database Management System   b. Database   c. Database System   d. Relation',
          a: 'الإجابة الرسمية: **a. Database Management System**. الـ DBMS هو البرنامج (زي MySQL Workbench والسيرفر بتاعه) اللي بيدير قواعد البيانات.' },
    ]);
})();
;

/* ==== exams-web15.js ==== */
/* Web exam questions taken from the "Exams Codes Solution" booklet: Final 2021 and Final 2024 (science) practical questions with the booklet's own code. */
(function () {
    var S = 'كتيّب حلول الامتحانات (Exams Codes Solution) - Final 2021 و Final 2024';
    var add = function (lid, arr) {
        arr.forEach(function (e) { e.src = S; e.mine = true; e.official = false; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    };

    add('web-l4', [
        { q: 'Final 2021 - 2.3: Write a form to get a number from the user, and a second page calculate.php that calculates and prints the factorial of this number.',
          a: 'حل الكتيّب:\n**الصفحة الأولى (الفورم):**\n```html\n<form action="calculate.php" method="post">\n    <label for="number">Enter a number:</label><br>\n    <input type="number" id="number" name="number" required><br><br>\n    <input type="submit" value="Calculate Factorial">\n</form>\n```\n**الصفحة التانية calculate.php:**\n```php\n<?php\nif (isset($_POST["number"])) {\n    $number = intval($_POST["number"]);\n    $factorial = 1;\n\n    for ($i = 1; $i <= $number; $i++) {\n        $factorial *= $i;\n    }\n\n    echo "Factorial of $number is: $factorial";\n} else {\n    echo "Please enter a number.";\n}\n?>\n```\n`intval` بتحول المدخل لرقم صحيح، والـ loop بتضرب من 1 لحد الرقم. لو الرقم 5 الناتج 120.' },
    ]);

    add('web-l7', [
        { q: 'Final 2021 - 2.2: Write an SQL query to insert a new student into the student table (name, phone, department).',
          a: 'حل الكتيّب:\n```sql\nINSERT INTO student (name, phone, department)\nVALUES (\'John Doe\', \'1234567890\', \'Computer Science\');\n```\nالترتيب لازم يطابق ترتيب الأعمدة اللي في الجدول، والنصوص بين علامات تنصيص مفردة.' },
        { q: 'Final 2021 - 3: Write a form that saves student data (name, phone, email, department) into the database using PHP.',
          a: 'حل الكتيّب:\n**الفورم:**\n```html\n<form action="save_data.php" method="post">\n    <label for="name">Name:</label><br>\n    <input type="text" id="name" name="name"><br><br>\n    <label for="phone">Phone:</label><br>\n    <input type="text" id="phone" name="phone"><br><br>\n    <label for="email">Email:</label><br>\n    <input type="text" id="email" name="email"><br><br>\n    <label for="department">Department:</label><br>\n    <input type="text" id="department" name="department"><br><br>\n    <input type="submit" value="Submit">\n</form>\n```\n**الصفحة التانية save.php:**\n```php\n<?php\n$name       = $_POST[\'name\'];\n$phone      = $_POST[\'phone\'];\n$email      = $_POST[\'email\'];\n$department = $_POST[\'department\'];\n\ntry {\n    $con = new PDO("mysql:host=localhost;dbname=your_database_name", "root", "");\n    $con->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\n\n    $insert_student = $con->prepare("INSERT INTO student (name, phone, email, department) VALUES (?, ?, ?, ?)");\n    $insert_student->execute([$name, $phone, $email, $department]);\n\n    echo "Student information saved successfully.";\n} catch (PDOException $e) {\n    echo "Error: " . $e->getMessage();\n}\n$pdo = null;\n?>\n```\nالـ prepare + execute بـ `?` هي الطريقة الآمنة (prepared statements) وبتحمي من SQL injection.' },
        { q: 'Final 2024 (science) - 2.4: Write an SQL statement to create a student table with: student_id (primary key, auto increment), name (unique), phone, email, department.',
          a: 'حل الكتيّب:\n```sql\nCREATE TABLE student (\n    student_id INT PRIMARY KEY AUTO_INCREMENT,\n    name VARCHAR(255) UNIQUE,\n    phone VARCHAR(20),\n    email VARCHAR(255),\n    department VARCHAR(100)\n);\n```\n`PRIMARY KEY` بتمنع التكرار وتمنع NULL، و`AUTO_INCREMENT` بتزوّد الرقم لوحدها، و`UNIQUE` على الاسم بتمنع تكرار نفس الاسم.' },
        { q: 'Final 2024 (science) - 2.5: Write an HTML form and a PHP page update_data.php that updates an existing student record in the database.',
          a: 'حل الكتيّب:\n**الفورم:**\n```html\n<form action="update_data.php" method="post">\n    <!-- student id -->\n    <input type="hidden" id="student_id" name="student_id">\n\n    <label for="name">Name:</label><br>\n    <input type="text" id="name" name="name"><br><br>\n    <label for="phone">Phone:</label><br>\n    <input type="text" id="phone" name="phone"><br><br>\n    <label for="email">Email:</label><br>\n    <input type="email" id="email" name="email"><br><br>\n    <label for="department">Department:</label><br>\n    <input type="text" id="department" name="department"><br><br>\n\n    <input type="submit" value="Submit">\n</form>\n```\n**update_data.php:**\n```php\n<?php\n$student_id = $_POST[\'student_id\'];\n$name       = $_POST[\'name\'];\n$phone      = $_POST[\'phone\'];\n$email      = $_POST[\'email\'];\n$department = $_POST[\'department\'];\n\ntry {\n    $con = new PDO("mysql:host=localhost;dbname=your_database_name", "root", "");\n    $con->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\n\n    $update_student = $con->prepare("\n        UPDATE student SET name = ?, phone = ?,\n        email = ?, department = ? WHERE student_id = ?");\n\n    $update_student->execute([$name, $phone, $email, $department, $student_id]);\n\n    echo "Student information updated successfully.";\n} catch (PDOException $e) {\n    echo "Error: " . $e->getMessage();\n}\n$pdo = null;\n?>\n```\nخد بالك من الـ `WHERE student_id = ?`: من غيره الـ UPDATE هيعدّل كل الصفوف في الجدول.' },
    ]);
})();
;

/* ==== web-rebuild.js ==== */
/* Web section rebuilt from Dr. Mostafa Elgendy's chapters (Drive: Web > Chapters > Dr:Mostafa). */
(function () {
    var ws = SITE.subjects.filter(function (s) { return s.id === 'web'; })[0];
    if (!ws) return;

    ws.note = 'سلايدات د. مصطفى الجندي · Ch1–Ch6';
    ws.chapters = [
        { id: 'c1', name: 'Chapter 1: Introduction to Web Programming & HTML', lessons: [{ id: 'web-l1', title: 'الدرس ١: مقدمة الويب و HTML', sub: 'Internet و HTTP و التاجز', ready: true }] },
        { id: 'c2', name: 'Chapter 2: Introduction to CSS', lessons: [{ id: 'web-l2', title: 'الدرس ٢: مقدمة CSS', sub: 'Selectors و Box Model', ready: true }] }
    ];
    ['web-c1', 'web-c2', 'web-c3', 'web-c4', 'web-c5', 'web-c6'].forEach(function (id) { delete LESSONS[id]; });

    LESSONS['web-l1'] = {
        subject: 'web', chapter: 'c1', chapterName: 'Chapter 1: Introduction to Web Programming & HTML',
        title: 'الدرس ١: مقدمة الويب و HTML',
        sub: 'Web · Ch1 (د. مصطفى)',
        intro: 'الشابتر ده بيبدأ من الصفر: يعني إيه إنترنت وويب، مين بيطلب ومين بيرد، إزاي الصفحة بتوصلك، وبعدها HTML اللي بتكتب بيه الصفحة نفسها. الشرح كله على سلايدات د. مصطفى الجندي.',
        blocks: [
            { t: 'h', x: 'الإنترنت والويب' },
            { t: 'p', x: 'الإنترنت شبكة عالمية من مليارات الأجهزة بتبادلها بيانات ببروتوكول اسمه **HTTP** (HyperText Transfer Protocol). فوق الشبكة دي اتعملت لغة اسمها **HTML** بتوصف شكل الصفحة، وبعدها اتعمل أول **browser** وأول **web server** يخدموا الصفحات دي.' },
            { t: 'ul', items: [
                '**Web Browser**: البرنامج اللي بيطلب الصفحات من السيرفر ويعرضها (Chrome و Firefox و Safari و Edge و Opera).',
                '**Web Server**: برنامج بيسمع الطلبات ويرد بمحتوى HTTP. أشهر مثال **Apache**، وأصله بيخدم محتوى ثابت (static) وبعدها بيتضافله plugins تدعم PHP و Perl و ASP و JSP.',
                '**Application Server**: بيئة تشغيل تطبيقات كاملة، مش HTTP بس، وبتوفر خدمات زي connection pooling والـ messaging. أمثلة: GlassFish و WebSphere.'
            ] },
            { t: 'h', x: 'HTTP والـ URL' },
            { t: 'p', x: 'الـ HTTP مجموعة أوامر بيفهمها السيرفر وبيبعتها المتصفح. أهمهم: **GET** (تنزيل صفحة)، **POST** (إرسال بيانات فورم)، **PUT** (رفع).' },
            { t: 'p', x: 'الـ **URL** هو عنوان المستند على الموقع، زي `http://dept.ju.edu/cs/index.html`. لما تكتبه المتصفح بيعمل أربع خطوات: يسأل **DNS** عن IP بتاع الدومين، يتصل بالـ IP على البورت ٨٠، يطلب من السيرفر `GET /cs/index.html`، ويعرض الصفحة.' },
            { t: 'h', x: 'Static و Dynamic' },
            { t: 'ul', items: [
                '**Static page**: نفس المحتوى لكل الناس، ملف HTML جاهز على السيرفر.',
                '**Dynamic page**: نفس الرابط بيرجّع نتيجة مختلفة حسب مين طالبها، والسيرفر بيشغل برنامج (PHP أو JSP أو Servlet) يبني الصفحة قبل ما يبعتها.',
                '**Full stack developer**: بيعرف يبرمج المتصفح (JavaScript و React)، والسيرفر (PHP أو Node)، وقاعدة البيانات (SQL).'
            ] },
            { t: 'h', x: 'أول صفحة HTML' },
            { t: 'p', x: 'الـ HTML بتوصف **بنية** الصفحة، مش شكلها. كل عنصر ليه start tag ومحتوى و end tag: `<element> content </element>، وبتتحفظ بامتداد `.html`.' },
            { t: 'code', x: '<!DOCTYPE html>\n<html>\n  <head>\n    <title>My First Page</title>\n  </head>\n  <body>\n    <h1>Harry Potter</h1>\n    <p>This is a paragraph.</p>\n  </body>\n</html>' },
            { t: 'ul', items: [
                '`<head>` فيه معلومات عن الصفحة (زي `title` اللي بيظهر في تاب المتصفح).',
                '`<body>` فيه المحتوى اللي المستخدم بيشوفه.',
                '`<title>` بيتكتب جوه الـ head وبيظهر في التاب والـ bookmark.'
            ] },
            { t: 'h', x: 'تاجز بتستخدمها كل يوم' },
            { t: 'code', x: '<h1>عنوان رئيسي</h1>\n<h2>عنوان فرعي</h2>\n<p>فقرة كلام عادية</p>\n<hr />              <!-- خط فاصل -->\n<br />              <!-- سطر جديد -->\n<b>Bold</b> <i>Italic</i> <u>Underline</u> <mark>Highlight</mark>\nH<sub>2</sub>O و x<sup>2</sup>\n<!-- ده كومنت مش بيظهر -->\n<img src="images/tobby.jpg" alt="Tobby" />\n<a href="page2.html">Next page</a>' },
            { t: 'note', tone: '', title: 'قواعد مهمة', x: 'التاجز لازم تتقفل بالترتيب الصح (آخر تاج اتفتح هو أول واحد يتقفل). والتاجز الفارغة زي `<hr />` و `<br />` و `<img />` بتتقفل في نفس التاج. والكومنت `<!-- ... -->` مبيتعشّقش جوه بعضه.' },
            { t: 'h', x: 'الـ Links والـ Attributes' },
            { t: 'p', x: 'التاج بياخد معلومات زيادة اسمها **attributes** بالشكل `<element attribute="value">`. مثال: `<a href="page2.html">Next page</a>`، حيث `href` هو العنوان. والـ URL ممكن يكون **absolute** (لوقع تاني، زي `http://en.wikipedia.org`) أو **relative** (لصفحة على نفس الموقع، زي `page2.html`).' },
            { t: 'note', tone: 'tip', title: 'الـ link جوه block', x: 'الـ `<a>` عنصر inline، فلازم يتحط جوه عنصر block زي `<p>` أو `<h1>`، وإلا الـ HTML يبقى غير صحيح.' }
        ],
        practical: [
            { t: 'h', x: 'اعملها بإيدك' },
            { t: 'ol', items: [
                'اعمل ملف `index.html` واكتب فيه الهيكل الأساسي (DOCTYPE و html و head و body) وحط title اسمه "صفحتي".',
                'ضيف `<h1>` باسمك و`<p>` فيه سطرين عنك، وبينهم `<hr />`.',
                'ضيف صورة `<img src="me.jpg" alt="صورتي" />` وشوف إيه اللي بيظهر لو الصورة مش موجودة (ده دور الـ alt).',
                'اعمل صفحة تانية `about.html` وحط في الأولى لينك `<a href="about.html">About</a>`، وجرّب relative link، وبعدها جرّب absolute link لجوجل.',
                'ضيف كومنت `<!-- ملاحظة -->` جوه الـ body واتأكد إنه مش بيظهر في المتصفح.'
            ] },
            { t: 'note', tone: '', title: 'اللي محتاجه', x: 'محرر نصوص زي **VS Code**، ومتصفح **Chrome** أو **Firefox**، وخلاص. مفيش أي تثبيت سيرفر لحد هنا.' }
        ],
        questions: [
            { q: 'إيه الفرق بين الإنترنت والويب؟', a: 'الإنترنت هو الشبكة نفسها (أجهزة وبروتوكولات)، والويب خدمة شغالة فوقها بتستخدم HTTP و HTML لعرض الصفحات.' },
            { q: 'لو كتبت URL في المتصفح، إيه أول حاجة بتحصل؟', a: 'المتصفح بيسأل DNS عن IP بتاع الدومين، وبعدها يتصل بالـ IP على بورت ٨٠ ويطلب الملف بـ GET، وبعدها يعرض الصفحة.' },
            { q: 'إيه الفرق بين GET و POST؟', a: 'GET بتنزّل صفحة أو بيانات، و POST بتبعت بيانات فورم للسيرفر.' },
            { q: 'إيه الفرق بين web server و application server؟', a: 'الـ web server بيخدم محتوى HTTP (غالباً static وبيضيف plugins للـ PHP)، والـ application server بيوفر بيئة تشغيل تطبيقات كاملة بخدمات زي connection pooling والـ messaging.' },
            { q: 'ليه الصفحة الديناميك بتختلف عن الثابتة؟', a: 'لأن السيرفر بيشغل برنامج بيبني الصفحة حسب الطلب (مين طالبها وإيه بياناته)، فممكن نفس الرابط يرجّع نتيجة مختلفة كل مرة.' },
            { q: 'إيه وظيفة alt في الصورة؟', a: 'بيوصف الصورة نصياً لو مش ظهرت أو لقارئ الشاشة، وهو مطلوب في HTML.' }
        ],
        sources: 'المصادر: سلايدات Web Programming — د. مصطفى الجندي، Chapter 1: Introduction to Web Programming (Internet، HTTP، URL، Web/Application Server، Static و Dynamic، وتاجز HTML الأساسية).',
        next: 'web-l2'
    };

    LESSONS['web-l2'] = {
        subject: 'web', chapter: 'c2', chapterName: 'Chapter 2: Introduction to CSS',
        title: 'الدرس ٢: مقدمة CSS',
        sub: 'Web · Ch2 (د. مصطفى)',
        intro: 'الـ HTML بتقول إيه المحتوى، والـ CSS بتقول شكله إزاي: ألوان وخطوط ومسافات وتخطيط. الدرس ده بيغطي طريقة كتابة الـ CSS وأنواع الـ selectors والـ Box Model، من سلايدات د. مصطفى.',
        blocks: [
            { t: 'h', x: 'إيه هي CSS' },
            { t: 'p', x: '**CSS** (Cascading Style Sheets) بتوصف شكل الصفحة وتخطيطها، مش محتواها. بتوفر وقت كبير لأنك بتعرّف الاستايل مرة وتستخدمه في كل الصفحات، وبتخلي الشكل يتغير حسب حجم الشاشة.' },
            { t: 'h', x: 'تركيب القاعدة' },
            { t: 'p', x: 'كل قاعدة فيها **selector** و**declaration block** جواه property و value: `selector { property: value; }`.' },
            { t: 'code', x: 'p {\n  text-align: center;\n  color: red;\n}' },
            { t: 'h', x: 'تلات طرق لإضافة CSS' },
            { t: 'ul', items: [
                '**External**: ملف `.css` منفصل ومربوط بـ `<link rel="stylesheet" href="styles.css">` جوه الـ head — أفضل طريقة لأنها بتتستخدم في كل الصفحات.',
                '**Internal**: جوه `<style>` في الـ head، لما الصفحة لوحدها ليها شكل خاص.',
                '**Inline**: بـ attribute اسمه `style` على العنصر نفسه، لعنصر واحد بس، زي `<h1 style="color:blue; text-align:center;">`.'
            ] },
            { t: 'h', x: 'الـ Selectors' },
            { t: 'ul', items: [
                '**Type selector**: باسم العنصر، زي `p { color: red; }`.',
                '**Descendant selector**: عنصر جوه عنصر، زي `ol ol { list-style-type: lower-alpha; }`.',
                '**id selector**: بـ `#` وبيتطبق على عنصر واحد بس في الصفحة، زي `#main { ... }` مع `<div id="main">`.',
                '**Class selector**: بـ `.` وبيتطبق على أي عدد من العناصر، زي `.note { ... }` مع `<p class="note">`.',
                '**Grouping**: أكتر من selector بنفس الاستايل، زي `h1, h2, h3 { color: navy; }`.'
            ] },
            { t: 'h', x: 'الخطوط والألوان والنص' },
            { t: 'code', x: 'body {\n  font-family: Arial, sans-serif;\n  font-size: 16px;\n  color: #333;\n  background-color: #f5f5f5;\n}\nh1 {\n  text-align: center;\n  text-decoration: underline;\n}' },
            { t: 'p', x: 'الألوان بتتكتب باسمها (`red`) أو بالـ hex (`#ff0000`) أو بـ rgb. والخطوط بتتكتب بـ `font-family` وممكن تحط أكتر من خط، والمتصفح بياخد أول واحد متاح.' },
            { t: 'h', x: 'الـ Box Model' },
            { t: 'p', x: 'كل عنصر في الصفحة بيتعامل كصندوق من أربع طبقات من جوه لبره: **content** (المحتوى) بعدها **padding** (حشو داخلي) بعدها **border** (حد) بعدها **margin** (مسافة خارجية).' },
            { t: 'code', x: '.box {\n  width: 300px;\n  padding: 10px;\n  border: 2px solid #333;\n  margin: 20px auto;\n}' },
            { t: 'note', tone: 'tip', title: 'حسبة العرض', x: 'العرض الكلي = width + padding يمين وشمال + border يمين وشمال + margin يمين وشمال. عشان كده عنصر `width:300px` و`padding:10px` و`border:2px` بياخد مساحة 324px على الشاشة (من غير الـ margin).' }
        ],
        practical: [
            { t: 'h', x: 'اعملها بإيدك' },
            { t: 'ol', items: [
                'اعمل ملف `styles.css` واربطه بصفحة الدرس اللي فاتت بـ `<link rel="stylesheet" href="styles.css">`.',
                'غيّر لون الـ body لخلفية فاتحة ولون الخط لرمادي غامق، وشوف الفرق.',
                'اعمل class اسمه `note` وخلي خلفيته صفراء وحدوده خط رفيع، وطبّقه على فقرتين.',
                'اعمل id اسمه `main` وخلي فيه padding وmargin، وقارن بين العنصر اللي فيه id والعنصر العادي.',
                'جرّب `ol ol { list-style-type: lower-alpha; }` على قائمة جوه قائمة، وشوف الترقيم اتغير إزاي.',
                'غيّر `width` و`padding` و`border` لصندوق واحسب العرض الكلي بنفسك، وبعدها قيسه من المتصفح (Inspect).'
            ] }
        ],
        questions: [
            { q: 'إيه الفرق بين HTML و CSS؟', a: 'HTML بتوصف المحتوى وبنية الصفحة، و CSS بتوصف الشكل والتخطيط (ألوان، خطوط، مسافات).' },
            { q: 'إيه أفضل طريقة لإضافة CSS في موقع كامل؟', a: 'ملف خارجي (external) مربوط بـ link، لأن نفس الملف بيتستخدم في كل الصفحات وبيتعدل من مكان واحد.' },
            { q: 'إمتى أستخدم id وإمتى أستخدم class؟', a: 'الـ id لعنصر واحد فريد في الصفحة، والـ class لمجموعة عناصر بتشترك في نفس الشكل.' },
            { q: 'إيه مكونات الـ Box Model بالترتيب من جوه لبره؟', a: 'content ثم padding ثم border ثم margin.' },
            { q: 'عنصر width:200px و padding:15px و border:5px، كام مساحته الأفقية من غير margin؟', a: '200 + (15×2) + (5×2) = 240px.' }
        ],
        sources: 'المصادر: سلايدات Web Programming — د. مصطفى الجندي، Chapter 2: Introduction to CSS (التركيب، External/Internal/Inline، الـ selectors، الخطوط والألوان، الـ Box Model).',
        prev: 'web-l1'
    };
})();
;

/* ==== web-rebuild2.js ==== */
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
;

/* ==== web-rebuild3.js ==== */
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
;

/* ==== asm-practical.js ==== */
/* Assembly practical: one lesson per program, built from the Assembly sections folder. */
(function () {
    var as = SITE.subjects.filter(function (s) { return s.id === 'assembly'; })[0];
    if (!as) return;

    var RUN = [
        { t: 'h', x: 'إزاي تشغّل أي برنامج من دول (من سلايدات sec1)' },
        { t: 'ol', items: [
            'نزّل **Visual Studio** (Community) وثبّت عليه **MASM**، وحمّل مكتبة **Irvine** وحطها في `C:\\Irvine`.',
            'اعمل **New Project** من نوع C++ Empty Project، وبعدين **Add → New Item** واختار ملف `.asm`.',
            'من اسم المشروع: **Build Dependencies → Build Customizations** وعلّم على **masm**.',
            'في خصائص الملف: **General → Item Type → Microsoft Macro Assembler**.',
            'في **Microsoft Macro Assembler → General → Include Paths** اكتب `C:\\Irvine`.',
            'في **Linker → General → Additional Library Directories** حط فولدر `C:\\Irvine`، وفي **Linker → Input → Additional Dependencies** اكتب `irvine32.lib`.',
            'ابني المشروع بـ **Build** وشغّله بـ **Ctrl+F5**؛ الناتج بيظهر في كونسول، و`call DumpRegs` بيطبع قيم الريجسترات والأعلام.',
            'ملف `usertype.dat` بيتنسخ في `C:\\Program Files\\Microsoft Visual Studio\\2022\\Community\\Common7\\IDE` وهو اللي بيلوّن الكود.'
        ] },
        { t: 'note', tone: 'tip', title: 'ليه Irvine', x: 'كل البرامج دي بتستخدم `INCLUDE Irvine32.inc`، واللي بيوفرلك `DumpRegs` و`WriteString` و`WriteInt` و`RandomRange`، فمن غير المكتبة مش هتتبني.' },
        { t: 'p', x: 'البرامج اللي جاية كل واحد في صفحة لوحده: الكود زي ما هو في ملف المصدر، وفوقه سطر بيقول بيعمل إيه، وتحته سؤال سريع بإجابته. اللي مكتوب عليه "حل بإعدادنا" يبقى الملف فيه المسألة بس من غير حل.' }
    ];

    var P = [
        {
            id: 'asm-p01',
            title: 'برنامج 1: أول برنامج DumpRegs',
            sub: 'sec1.pdf · أول برنامج في السكشن',
            what: 'برنامج البداية اللي الدكتور بيشرح عليه خطوات التشغيل: بيحط 10 في EAX ويطبع كل الريجسترات والأعلام بـ DumpRegs.',
            src: 'المصدر: sec1.pdf (سلايد Write code assembly و Run the program). الكود منقول بالحرف من صورة السلايد.',
            code: 'Include Irvine32.inc\n\n.data\n\n.code\nmain proc\n\n  mov eax,10\n  call DumpRegs\nmain endp\nend main',
            note: { tone: '', title: 'ناتج التشغيل في السلايد', x: 'EAX=0000000A و EBX=7EFEF000 و ECX=00000010 و EDX=00000000، والأعلام كلها صفر ما عدا PF=1. لو شفت الناتج ده يبقى المشروع اتبني صح.' },
            q: 'إيه وظيفة DumpRegs؟',
            a: 'بتطبع قيم كل الريجسترات (EAX و EBX و ECX ...) والأعلام (CF و SF و ZF و OF و AF و PF) بعد التنفيذ، فبتشوف نتيجة كل خطوة من غير ما تحسبها بإيدك.'
        },
        {
            id: 'asm-p02',
            title: 'برنامج 2: تعريف كل أنواع البيانات',
            sub: 'Assembly_lab2_20.pdf · السؤال الأول',
            what: 'بيعرّف متغير لكل نوع بيانات في الجدول: BYTE و SBYTE و WORD و SWORD و DWORD و SDWORD و DQ و DT و REAL4/8/10، كل واحد بقيمة صحيحة لنوعه.',
            src: 'المصدر: Assembly_lab2_20.pdf (فولدر sec#02).',
            code: 'TITLE Data Definitions                   (DataDef.asm)\n\n; Examples showing how to define data.\n\nINCLUDE Irvine32.inc\n\n; ----------------- Byte Values ----------------\n.data\nvalue1 BYTE \'A\'\nvalue2 BYTE    0\nvalue3 BYTE    255\nvalue4 SBYTE -128\nvalue5 SBYTE +127\n\n; ----------------- Word Values ---------------------\n\nword1     WORD    65535 ; largest unsigned value\nword2     SWORD   -32768       ; smallest signed value\n\n; --------------- DoubleWord Values --------------\n\nval1    DWORD     12345678h\nval2    SDWORD    -2147483648\n\n; ------- QuadWord and TenByte Values ------------\n\nquad1   DQ    234567812345678h\nten1    DT    1000000000123456789Ah\n\n;------------------ Reals --------------------\n\nrVal1   REAL4     -1.2\nrVal2   REAL8     3.2E-260\nrVal3   REAL10    4.6E4096\n\n.code\nmain PROC\n\n; (insert instructions here)\n\n       exit\nmain ENDP\nEND main',
            q: 'إيه الفرق بين BYTE و SBYTE؟',
            a: 'الاتنين بياخدوا بايت واحد، لكن BYTE غير موقّع من 0 لـ 255، و SBYTE موقّع من -128 لـ +127.'
        },
        {
            id: 'asm-p03',
            title: 'برنامج 3: تنفيذ تعبير حسابي',
            sub: 'Assembly_lab2_20.pdf · السؤال التاني',
            what: 'بينفّذ EAX = -val2 + 7 - val3 + val1 بالقيم val1=8 و val2=-15 و val3=20، فالناتج 10. بيستخدم neg لعكس الإشارة و writeint لطباعة الناتج.',
            src: 'المصدر: Assembly_lab2_20.pdf (فولدر sec#02).',
            code: 'TITLE Expression\n;EAX = -val2 + 7 - val3 + val1\n\nINCLUDE Irvine32.inc\n\n.data\n        val1 SDWORD 8\n        val2 SDWORD -15\n        val3 SDWORD 20\n.code\nmain PROC\n       mov eax, val2\n       neg eax\n       add eax,7\n       sub eax, val3\n       add eax,val1\n       call writeint\n\n       exit\nmain ENDP\nEND main',
            note: { tone: 'tip', title: 'إزاي تحسبها بإيدك', x: '-val2 يعني 15، وبعدين +7 = 22، وبعدها -20 = 2، وبعدها +8 = 10. ولو حطيت DumpRegs بدل writeint هتلاقي EAX=0000000A.' },
            q: 'ليه بدأنا بـ mov eax, val2 و neg؟',
            a: 'لأن التعبير بيبدأ بـ -val2، فبناخد القيمة الأول وبعدين نعكس إشارتها بـ neg، وده أسهل من إننا نكتب -15 مباشرة في الكود.'
        },
        {
            id: 'asm-p04',
            title: 'برنامج 4: Eax = 60-20+5+4',
            sub: 'sec2.pdf · Assignment · حل بإعدادنا',
            what: 'مطلوب في الملف: برنامج ينفّذ Eax = 60-20+5+4 ويطبع الناتج على الشاشة. الناتج 49.',
            src: 'المصدر: sec2.pdf (فولدر sec#02)، صفحة Assignment. الملف فيه المسألة بس من غير حل، فالحل ده بإعدادنا.',
            code: 'TITLE Equation                  ; حل بإعدادنا\nINCLUDE Irvine32.inc\n\n.code\nmain PROC\n    mov eax,60\n    sub eax,20\n    add eax,5\n    add eax,4\n\n    call WriteInt        ; يطبع 49\n    call Crlf\n    call DumpRegs        ; EAX = 00000031\n\n    exit\nmain ENDP\nEND main',
            note: { tone: 'tip', title: 'خد بالك', x: '49 بالعشري = 31 بالهيكس، فـ DumpRegs هيوريك EAX=00000031، وده مش خطأ.' },
            q: 'ليه الناتج في DumpRegs 31؟',
            a: 'لأن DumpRegs بيطبع بالهيكس، و 49 بالعشري بتساوي 0x31.'
        },
        {
            id: 'asm-p05',
            title: 'برنامج 5: ثوابت رمزية لأيام الأسبوع',
            sub: 'Assembly_lab3_20.pdf · السؤال الأول',
            what: 'بيعرّف ثوابت رمزية لأيام الأسبوع (sun=1 لحد sat=7)، ويعمل مصفوفة Week بالثوابت دي، ويحسب حجمها بـ $ - week.',
            src: 'المصدر: Assembly_lab3_20.pdf (فولدر sec#03).',
            code: 'INCLUDE Irvine32.inc\n\nsun=1\nmon=2\ntus=3\nwed=4\nthr=5\nfri=6\nsat=7\n\n.data\n\nWeek byte sun,mon,tus,wed,thr,fri,sat\nweeksize=($-week)\n\n.code\nmain PROC\n\nmov al,weeksize\nmov ah, week[2]\n\n       exit            ; exit to operating system\nmain ENDP\n\nEND main',
            q: 'إيه معنى $ في weeksize=($-week)؟',
            a: '$ معناها العنوان الحالي (location counter)، فالفرق بينه وبين أول المصفوفة بيديك حجم المصفوفة بالبايت.'
        },
        {
            id: 'asm-p06',
            title: 'برنامج 6: ثوابت نصية و TEXTEQU',
            sub: 'Assembly_lab3_20.pdf · السؤال التاني',
            what: 'بيعمل اسم رمزي لنص بـ TEXTEQU، وكمان بيعرّف move كبديل لـ mov و ad كبديل لـ offset، وبعدها يطبع الرسالة بـ WriteString.',
            src: 'المصدر: Assembly_lab3_20.pdf (فولدر sec#03).',
            code: 'INCLUDE Irvine32.inc\nmess textequ <"This is a new program">\nad textequ <offset>\nmove textequ<mov>\n.data\nmessage DB mess\n.code\nmain PROC\nmove edx,ad message\ncall writestring\nexit ; exit to operating system\nmain ENDP\nEND main',
            q: 'إيه وظيفة TEXTEQU؟',
            a: 'بتعرّف اسم رمزي لنص أو لتعليمة، والمجمّع بيستبدل الاسم بالكود وقت التجميع، فمثلاً move بتبقى mov و ad بتبقى offset.'
        },
        {
            id: 'asm-p07',
            title: 'برنامج 7: EAX = val4+2-val2+val1-val3',
            sub: 'sec3.pdf · Quiz · حل بإعدادنا',
            what: 'مسألة الكويز في أول sec3: EAX = val4 + 2 - val2 + val1 - val3، والقيم val1=10 و val2=5 و val3=20 و val4=18. الناتج 5.',
            src: 'المصدر: sec3.pdf (فولدر sec#03)، سلايد Quiz. الملف فيه المسألة بس، والحل بإعدادنا.',
            code: 'TITLE Quiz                      ; حل بإعدادنا\nINCLUDE Irvine32.inc\n\n.data\nval1 DWORD 10\nval2 DWORD 5\nval3 DWORD 20\nval4 DWORD 18\n\n.code\nmain PROC\n    mov eax,val4\n    add eax,2\n    sub eax,val2\n    add eax,val1\n    sub eax,val3\n\n    call WriteInt        ; يطبع 5\n    call DumpRegs        ; EAX = 00000005\n\n    exit\nmain ENDP\nEND main',
            note: { tone: 'tip', title: 'الترتيب', x: '18 + 2 = 20، ناقص 5 = 15، زائد 10 = 25، ناقص 20 = 5. لو غيّرت ترتيب الجمع والطرح على نفس الريجستر الناتج مش بيتغير.' },
            q: 'لو غيّرت ترتيب الجمع والطرح في نفس الريجستر، الناتج بيتغير؟',
            a: 'لأ، لأن الجمع والطرح على نفس الريجستر بيتبعوا نفس القيمة النهائية طالما مفيش أقواس ولا أولويات مختلفة.'
        },
        {
            id: 'asm-p08',
            title: 'برنامج 8: تحويل كود C++ لـ Assembly',
            sub: 'sec3.pdf · Solve in 10 minutes · حل بإعدادنا',
            what: 'مطلوب تحويل كود C++ اللي بيجمع a+b-c ويطبع z (a=10 و b=2 و c=3) لكود Assembly. الناتج 11.',
            src: 'المصدر: sec3.pdf (فولدر sec#03)، سلايد Solve in 10 minutes. الحل بإعدادنا.',
            code: 'TITLE CppToAsm                  ; حل بإعدادنا\nINCLUDE Irvine32.inc\n\n.data\na DWORD 10\nb DWORD 2\nc DWORD 3\nz DWORD ?\n\n.code\nmain PROC\n    mov eax,a\n    add eax,b\n    sub eax,c\n    mov z,eax\n\n    call WriteInt        ; يطبع 11\n    call Crlf\n\n    exit\nmain ENDP\nEND main',
            q: 'إزاي بنعمل z = a + b - c بالتعليمات؟',
            a: 'بناخد a في EAX، نضيف عليها b، نطرح c، وبعدين نخزّن EAX في المتغير z.'
        },
        {
            id: 'asm-p09',
            title: 'برنامج 9: تحويل كود Assembly لـ C++',
            sub: 'sec3.pdf · Assignment · حل بإعدادنا',
            what: 'مطلوب تحويل كود Assembly اللي بيحسب B = W + Y - X + Z لكود C++. بالقيم X=-10 و Y=5 و W=9 و Z=-2 الناتج B=22.',
            src: 'المصدر: sec3.pdf (فولدر sec#03)، سلايد Assignment. الحل بإعدادنا.',
            code: '#include <iostream>\nusing namespace std;\n\nvoid main() {\n    signed char X = -10;\n    unsigned char Y = 5;\n    signed char W = +9;\n    signed char Z = -2;\n    signed char B;\n\n    B = W + Y - X + Z;      // 9 + 5 - (-10) + (-2) = 22\n    cout << (int)B << endl;\n    system("pause");\n}',
            note: { tone: 'tip', title: 'خد بالك من النوع', x: 'في Assembly الـ sbyte هو signed char والـ byte هو unsigned char. ولما تطبع B اعمل cast لـ int عشان cout ميطبعش حرف.' },
            q: 'ليه بنكتب (int)B في cout؟',
            a: 'لأن signed char بيتطبع كحرف مش كرقم، فبنعمل cast لـ int عشان يظهر 22.'
        },
        {
            id: 'asm-p10',
            title: 'برنامج 10: عكس مصفوفة في مكانها',
            sub: 'Assembly_lab4_20.pdf · السؤال الأول',
            what: 'بيعكس عناصر مصفوفة DWORD جوه نفس المصفوفة من غير نسخة تانية، بـ esi و edi و xchg، وحجمها من SIZEOF و TYPE و LENGTHOF.',
            src: 'المصدر: Assembly_lab4_20.pdf (فولدر sec#04).',
            code: 'TITLE Reverse an Array\nINCLUDE Irvine32.inc\n\n.data\n\narray1 DWORD 1,5,6,8,0Ah,1Bh,1Eh,22h,2Ah,32h\n\n.code\nmain PROC\n\n        mov esi,0\n        mov edi, sizeof array1-type array1\n        mov ecx,lengthof array1/2\n\nl1:\n        mov eax,array1[esi]\n        xchg eax, array1[edi]\n        mov array1[esi],eax\n        add esi, type array1\n        sub edi, type array1\n        loop l1\n\n       exit\nmain ENDP\n\nEND main',
            q: 'ليه ECX = lengthof/2؟',
            a: 'لأن كل لفة بتظبط عنصرين مع بعض (من الأول ومن الآخر)، فبنحتاج نص عدد العناصر بس.'
        },
        {
            id: 'asm-p11',
            title: 'برنامج 11: نسخ نص بالعكس',
            sub: 'Assembly_lab4_20.pdf · السؤال التاني',
            what: 'بينسخ source إلى target بالعكس حرف حرف بـ LOOP و indirect addressing، وبعدها بيطبع محتوى target بالهيكس بـ DumpMem.',
            src: 'المصدر: Assembly_lab4_20.pdf (فولدر sec#04).',
            code: 'TITLE Program Template\nINCLUDE Irvine32.inc\n\n.data\n\nsource BYTE "This is the source string",0\ntarget BYTE SIZEOF source DUP(\'#\')\n.code\nmain PROC\n\n        mov esi,0\n        mov edi, sizeof source-type source\n        mov ecx,lengthof source\n\nl1:\n        mov ah,source[esi]\n        mov target[edi],ah\n        inc esi\n        dec edi\n        loop l1\n\nmov esi,OFFSET target ; offset of variable\nmov ebx,1 ; byte format\nmov ecx,SIZEOF target ; counter\ncall DumpMem\n\n       exit\nmain ENDP\n\nEND main',
            note: { tone: '', title: 'الناتج المتوقع', x: 'السلايد بتقول إن الناتج لازم يبدأ بـ 67 6E 69 72 ... (ده gnirts بالهيكس) وينتهي بـ 54 (حرف T).' },
            q: 'ليه edi بيبدأ من sizeof source - type source؟',
            a: 'عشان يقف على آخر بايت في target (آخر مكان) ويبدأ يكتب من الآخر للأول، فالنسخ يطلع بالعكس.'
        },
        {
            id: 'asm-p12',
            title: 'برنامج 12: Direct-Offset و Indexed Addressing',
            sub: 'Assembly_lab4_20.pdf · السؤال التالت',
            what: 'بينقل عناصر Uarray (WORD) للريجسترات بـ direct-offset و movzx، وبعدها عناصر Sarray (SWORD) بـ indexed addressing و movsx، ويطبع بـ DumpRegs.',
            src: 'المصدر: Assembly_lab4_20.pdf (فولدر sec#04).',
            code: 'TITLE Program Template                           (template.asm)\n\n\nINCLUDE Irvine32.inc\n\n.data\nUarray WORD 1000h,2000h,3000h,4000h\nSarray SWORD -1,-2,-3,-4\n\n.code\nmain PROC\nmov esi, offset Uarray\nmovzx eax,Uarray\n\nmovzx ebx,[Uarray+ 2]\n\nmovzx ecx,[Uarray+ 4]\n\nmovzx edx,[Uarray+ 6]\ncall dumpregs\n\nmov edi,0\nmovsx eax,Sarray[edi]\nadd edi, type Uarray\nmovsx ebx,Sarray[edi]\nadd edi, type Uarray\nmovsx ecx,Sarray[edi]\nadd edi, type Uarray\nmovsx edx,Sarray[edi]\n\ncall dumpregs\n       exit\nmain ENDP\n\nEND main',
            note: { tone: 'tip', title: 'الفرق في الناتج', x: 'Uarray غير موقّعة فهتطلع EAX=00001000 و EBX=00002000...، أما Sarray موقّعة فهتطلع EAX=FFFFFFFF و EBX=FFFFFFFE (يعني -1 و -2).' },
            q: 'ليه استخدمنا movzx مع Uarray و movsx مع Sarray؟',
            a: 'لأن Uarray قيمها غير موقّعة فنوسّعها بأصفار، و Sarray موقّعة فنوسّعها بتكرار بت الإشارة عشان السالب يفضل سالب.'
        },
        {
            id: 'asm-p13',
            title: 'برنامج 13: تدوير عناصر مصفوفة',
            sub: 'Assembly_lab4_20.pdf · السؤال الرابع',
            what: 'بيدوّر مصفوفة DWORD خطوة واحدة لقدام، وآخر عنصر بيرجع لأول مكان: [10h,20h,30h,40h] تبقى [40h,10h,20h,30h].',
            src: 'المصدر: Assembly_lab4_20.pdf (فولدر sec#04).',
            code: '(Shifting.asm)\nINCLUDE Irvine32.inc\n.data\nsource   DWORD 10h,20h,30h,40h\n\n.code\nmain PROC\n\n      mov    esi, SIZEOF source - (2* TYPE source)\n      mov    edi,   SIZEOF source - TYPE source\n      mov    ecx, LENGTHOF source -1\nL1:\n      mov eax, source[esi]\n      xchg eax,source[edi]\n      mov source[esi],eax\n      sub esi, TYPE source\n      sub edi, TYPE source\n      loop L1\n\n      exit\nmain ENDP\nEND main',
            q: 'ليه ecx = LENGTHOF - 1؟',
            a: 'لأن العنصر الأخير بيتنقل للأول في أول لفة، وباقي العناصر بعدد أقل بواحد، فمحتاجين عدد اللفات = عدد العناصر - 1.'
        },
        {
            id: 'asm-p14',
            title: 'برنامج 14: ضبط الـ Carry Flag',
            sub: 'Assembly_lab5_20.pdf · السؤال الأول',
            what: 'بيجمع 0FFh + 1 في AL، فالنتيجة 00 و CF=1، لأن الجمع خرج بحمل من البايت.',
            src: 'المصدر: Assembly_lab5_20.pdf (فولدر sec#05). ملاحظة: الملف عنوانه جواه Lab6، فالاعتماد على اسم الملف.',
            code: 'TITLE Addition and Subtraction (AddSub3.asm)\nINCLUDE Irvine32.inc\n.data\nRval SDWORD ?\nXval SDWORD 26\nYval SDWORD 30\nZval SDWORD 40\n.code\nmain PROC\n\n; Carry flag example:\nmov al,0FFh\nadd al,1 ; CF = 1, AL = 00\nexit\nmain ENDP\nEND main',
            q: 'إمتى بيتضبط Carry Flag؟',
            a: 'لما عملية حسابية تخرّج حمل أو استلاف من أعلى بت في المعامل، زي 0FFh + 1 في بايت.'
        },
        {
            id: 'asm-p15',
            title: 'برنامج 15: الـ Zero و Sign Flags',
            sub: 'Assembly_lab5_20.pdf · السؤال التاني',
            what: 'بيضبط ZF=1 لما النتيجة تبقى صفر (sub cx,1 و inc ax على 0FFFFh)، و SF=1 لما أعلى بت تبقى 1 (sub cx,1 من صفر، و 7FFFh + 2).',
            src: 'المصدر: Assembly_lab5_20.pdf (فولدر sec#05).',
            code: 'TITLE Addition and Subtraction (AddSub3.asm)\nINCLUDE Irvine32.inc\n.data\nRval SDWORD ?\nXval SDWORD 26\nYval SDWORD 30\nZval SDWORD 40\n.code\nmain PROC\n; Zero flag example:\nmov cx,1\nsub cx,1 ; ZF = 1\nmov ax,0FFFFh\ninc ax ; ZF = 1\n; Sign flag example:\nmov cx,0\nsub cx,1 ; SF = 1\nmov ax,7FFFh\nadd ax,2 ; SF = 1\nexit\nmain ENDP\nEND main',
            q: 'إمتى بيتضبط Sign Flag؟',
            a: 'لما أعلى بت (MSB) في النتيجة يبقى 1، وده معناه إن النتيجة سالبة في الحساب الموقّع.'
        },
        {
            id: 'asm-p16',
            title: 'برنامج 16: الـ Overflow Flag',
            sub: 'Assembly_lab5_20.pdf · السؤال التالت',
            what: 'بيضبط OF=1 بالخروج عن مدى العدد الموقّع: 127 + 1 و -128 - 1 في بايت.',
            src: 'المصدر: Assembly_lab5_20.pdf (فولدر sec#05).',
            code: 'TITLE Addition and Subtraction (AddSub3.asm)\nINCLUDE Irvine32.inc\n.data\nRval SDWORD ?\nXval SDWORD 26\nYval SDWORD 30\nZval SDWORD 40\n.code\nmain PROC\n\n; Overflow flag example:\nmov al,+127\nadd al,1 ; OF = 1\nmov al,-128\nsub al,1 ; OF = 1\nexit\nmain ENDP\nEND main',
            q: 'إيه الفرق بين CF و OF؟',
            a: 'CF بيتعلق بالحمل من أعلى بت في الحساب غير الموقّع، و OF بيتعلق بخروج النتيجة عن مدى العدد الموقّع.'
        },
        {
            id: 'asm-p17',
            title: 'برنامج 17: ضبط الـ Auxiliary Flag',
            sub: 'sec4.pdf · Assignment · حل بإعدادنا',
            what: 'مطلوب برنامج بجمع ويطرح بحيث يضبط ويصفّر Auxiliary Flag. البرنامج بيستخدم مثالين: 2Dh + 68h (AF=1) و A2h + 2Ah (AF=0).',
            src: 'المصدر: sec4.pdf (فولدر sec#04)، صفحة Assignment. الحل بإعدادنا، والأرقام من أمثلة ملف sec4_answer.pdf.',
            code: 'TITLE AuxFlag                   ; حل بإعدادنا\nINCLUDE Irvine32.inc\n\n.code\nmain PROC\n    mov al,2Dh        ; 0010 1101\n    add al,68h        ; + 0110 1000 = 1001 0101  -> AF = 1\n    call DumpRegs\n\n    mov al,0A2h       ; 1010 0010\n    add al,2Ah        ; + 0010 1010 = 1100 1100  -> AF = 0\n    call DumpRegs\n\n    exit\nmain ENDP\nEND main',
            q: 'إمتى بيتضبط Auxiliary Flag؟',
            a: 'لما يحصل حمل من البت رقم 3 (نص البايت الأول) للبت رقم 4، زي ما بيحصل في الجمع بالنظام العشري المشفّر (BCD).'
        },
        {
            id: 'asm-p18',
            title: 'برنامج 18: ضبط الـ Parity Flag',
            sub: 'sec4.pdf · Assignment · حل بإعدادنا',
            what: 'مطلوب برنامج يضبط ويصفّر Parity Flag. البرنامج بيستخدم AFh + 4Dh (النتيجة FC فيها 6 بتات = PF=1) و A4h + 48h (النتيجة EC فيها 5 بتات = PF=0).',
            src: 'المصدر: sec4.pdf (فولدر sec#04)، صفحة Assignment. الحل بإعدادنا، والأرقام من أمثلة ملف sec4_answer.pdf.',
            code: 'TITLE ParityFlag                ; حل بإعدادنا\nINCLUDE Irvine32.inc\n\n.code\nmain PROC\n    mov al,0AFh       ; 1010 1111\n    add al,4Dh        ; + 0100 1101 = 1111 1100  (6 بتات) -> PF = 1\n    call DumpRegs\n\n    mov al,0A4h       ; 1010 0100\n    add al,48h        ; + 0100 1000 = 1110 1100  (5 بتات) -> PF = 0\n    call DumpRegs\n\n    exit\nmain ENDP\nEND main',
            q: 'إمتى بيتضبط Parity Flag؟',
            a: 'لما عدد البتات اللي قيمتها 1 في أقل بايت من النتيجة يبقى عدد زوجي (even parity).'
        },
        {
            id: 'asm-p19',
            title: 'برنامج 19: متسلسلة فيبوناتشي',
            sub: 'Assembly_lab6_20.pdf · السؤال الأول',
            what: 'بيحسب قيم فيبوناتشي ويخزنها في مصفوفة arrayA ويطبعها، كل قيمة = مجموع اللي قبلها واللي قبلها اتنين.',
            src: 'المصدر: Assembly_lab6_20.pdf (فولدر sec#06).',
            code: 'TITLE Fibonacci Numbers\nINCLUDE Irvine32.inc\n\nLOOP_COUNT = 5\n\n.data\n\narrayA   DWORD 1,1,LOOP_COUNT dup(0)\n\n.code\nmain PROC\n\n      mov edi,0\n      mov eax,arrayA[edi]\n      call Writeint                         ;or call DumpRegs\n      add edi,type arrayA\n      mov eax,arrayA[edi]\n      call Writeint                           ;or call DumpRegs\n      add edi,type arrayA\n      mov ecx,LOOP_COUNT\nL1:\n      mov eax,arrayA[edi-(2*type arrayA)]      ; sum the previous two values\n      add eax,arrayA[edi-type arrayA]\n      mov arrayA[edi],eax        ; save current value\n      call Writeint      ; display it    ;or call DumpRegs\n      add edi,type arrayA\n      Loop L1\n\n       exit\nmain ENDP\nEND main',
            q: 'إزاي البرنامج بيجيب القيمتين اللي قبله؟',
            a: 'بـ indexed addressing: edi بيشاور على المكان الجديد، فـ edi-(2*type) هو اللي قبله باتنين و edi-type هو اللي قبله، وبنجمعهم.'
        },
        {
            id: 'asm-p20',
            title: 'برنامج 20: نصوص عشوائية',
            sub: 'Assembly_lab6_20.pdf · السؤال التاني',
            what: 'بيولّد ويطبع 20 نص عشوائي، كل واحد 10 حروف كابيتال من A لـ Z، باستخدام RandomRange جوه إجراء اسمه createRandomString.',
            src: 'المصدر: Assembly_lab6_20.pdf (فولدر sec#06).',
            code: 'TITLE RandomStrings (template.asm)\nINCLUDE Irvine32.inc\n       STR_COUNT=20\n       STR_SIZE=10\n.data\n       astring byte STR_SIZE dup(0),0\n.code\nmain PROC\n       mov ecx,STR_COUNT\n       L1:\n              mov esi,offset astring\n              mov eax, STR_SIZE\n              call createrandomstring\n              mov edx,offset astring\n              call writestring\n              call crlf\n       loop L1\n       exit ; exit to operating system\nmain ENDP\n\ncreaterandomstring PROC\n       push ecx\n       mov ecx,eax\n       l1:\n              mov eax,26\n\n              call randomrange ;0-25\n              add al,\'A\'\n              mov [esi],al\n              inc esi\n              loop l1\n              pop ecx\n              ret\ncreaterandomstring ENDP\n\n\nEND main',
            note: { tone: 'warn', title: 'خد بالك', x: 'من غير push ecx و pop ecx البرنامج بيقف بدري، لأن الإجراء بيستخدم ECX كعداد وبيغيّر قيمته اللي اللوب اللي بره محتاجها.' },
            q: 'إيه وظيفة RandomRange؟',
            a: 'بترجّع رقم عشوائي من 0 لحد القيمة اللي في EAX (من غيرها)، فبنجمع عليها A عشان نطلع حرف كابيتال.'
        },
        {
            id: 'asm-p21',
            title: 'برنامج 21: C++ لـ Assembly بثابت رمزي',
            sub: 'sec5.pdf · Assignment · حل بإعدادنا',
            what: 'مطلوب تحويل كود C++ اللي بيطبع "the value of x = 5" لكود Assembly باستخدام ثابت رمزي.',
            src: 'المصدر: sec5.pdf (فولدر sec#05)، صفحة Assignment. الحل بإعدادنا.',
            code: 'TITLE ConstX                    ; حل بإعدادنا\nINCLUDE Irvine32.inc\n\nX = 5                 ; ثابت رمزي (زي #define)\n\n.data\nmsg BYTE "the value of x = ",0\n\n.code\nmain PROC\n    mov edx,OFFSET msg\n    call WriteString\n    mov eax,X\n    call WriteInt\n    call Crlf\n\n    exit\nmain ENDP\nEND main',
            q: 'إيه الفرق بين X = 5 و X DWORD 5؟',
            a: 'X = 5 ثابت رمزي بيتستبدل وقت التجميع ومش بياخد مكان في الميموري، أما X DWORD 5 فمتغير بياخد 4 بايت في قسم البيانات.'
        }
    ];

    var lessons = [{ id: 'asm-run', title: 'إزاي تشغّل برامج Assembly', sub: 'خطوات Irvine + Visual Studio', ready: true }];
    P.forEach(function (p) { lessons.push({ id: p.id, title: p.title, sub: p.sub, ready: true }); });

    as.chapters = as.chapters.filter(function (c) { return c.id !== 'prac'; });
    as.chapters.push({ id: 'prac', name: 'عملي Assembly', note: 'برنامج في كل صفحة، والكود زي ما هو في ملف المصدر.', lessons: lessons });

    LESSONS['asm-run'] = {
        subject: 'assembly', chapter: 'prac', chapterName: 'عملي Assembly',
        title: 'إزاي تشغّل برامج Assembly',
        sub: 'Irvine + Visual Studio',
        intro: 'قبل ما تبدأ في البرامج، دي خطوات التشغيل من سلايدات sec1. بعدها كل برنامج في صفحة لوحده.',
        blocks: RUN,
        practical: [],
        questions: [
            { q: 'إيه أول حاجة تتأكد منها لو المشروع مش بيتبني؟', a: 'إن Build Customizations فيها masm، وإن نوع الملف Microsoft Macro Assembler، وإن مسار Include هو C:\\Irvine و irvine32.lib مضافة في Linker.' },
            { q: 'إيه وظيفة usertype.dat؟', a: 'بيتنسخ في فولدر IDE في Visual Studio وبيخلي أسماء الريجسترات والتعليمات تظهر بألوان (syntax highlighting).' }
        ],
        sources: 'المصدر: sec1.pdf (فولدر sec#01) - سلايدات خطوات التشغيل.',
        next: P[0].id
    };

    P.forEach(function (p, i) {
        var blocks = [
            { t: 'p', x: '**بيعمل إيه:** ' + p.what },
            { t: 'code', x: p.code }
        ];
        if (p.note) blocks.push({ t: 'note', tone: p.note.tone, title: p.note.title, x: p.note.x });

        var prevId = i === 0 ? 'asm-run' : P[i - 1].id;
        var nextId = i === P.length - 1 ? undefined : P[i + 1].id;
        LESSONS[p.id] = {
            subject: 'assembly', chapter: 'prac', chapterName: 'عملي Assembly',
            title: p.title,
            sub: p.sub,
            intro: 'برنامج في صفحة لوحده، والكود منقول من الملف زي ما هو. المصدر مكتوب تحت.',
            blocks: blocks,
            practical: [],
            questions: [{ q: p.q, a: p.a }],
            sources: p.src,
            prev: prevId,
            next: nextId
        };
    });
})();
;

/* ==== web-oop.js ==== */
/* Web lesson 6: PHP object oriented programming (Dr. Mostafa, Ch5). */
(function () {
    var ws = SITE.subjects.filter(function (s) { return s.id === 'web'; })[0];
    if (!ws) return;
    var ids = ws.chapters.map(function (c) { return c.id; });
    if (ids.indexOf('c5') < 0) {
        ws.chapters.push({ id: 'c5', name: 'Chapter 5: PHP Object Oriented Programming', lessons: [
            { id: 'web-l6', title: 'الدرس ٦: البرمجة الكائنية في PHP', sub: 'Class و Object و Inheritance', ready: true }
        ] });
    }

    LESSONS['web-l6'] = {
        subject: 'web', chapter: 'c5', chapterName: 'Chapter 5: PHP Object Oriented Programming',
        title: 'الدرس ٦: البرمجة الكائنية في PHP',
        sub: 'Web · Ch5 (د. مصطفى)',
        intro: 'الشابتر ده بيفسّر OOP في PHP: الكلاس والكائن، الخصائص والدوال، الـ scope، الـ constructor، الـ static، والـ encapsulation والوراثة. ده اللي بيخلي المشروع الكبير منظم بدل ما يبقى شوية دوال متكررة.',
        blocks: [
            { t: 'h', x: 'ليه OOP؟' },
            { t: 'ul', items: [
                'OOP من أشهر أنماط البرمجة، وقايم على فكرة **objects** و **classes**.',
                'بيخلي التطبيق الكبير مقسّم لهيكل أبسط وأسهل في الصيانة.',
                'أكتر ديناميكية، والكود أنضف وأقرب للحياة الحقيقية.'
            ] },
            { t: 'h', x: 'Class و Object' },
            { t: 'p', x: '**الكلاس** زي مخطط البيت على الورق: بيحدد الشكل والعلاقة بين الأجزاء. و**الكائن (object)** هو البيت اللي اتبنى فعلاً من المخطط ده. يعني الكلاس قالب بيوصف الحالة (data fields) والسلوك (methods)، والكائن نسخة (instance) من الكلاس، وليه حالته الخاصة به.' },
            { t: 'p', x: 'مثال الدكتور: كلاس `Circle` فيه data field اسمه `radius` ودالة `getArea()`. وتقدر تعمل منه أكتر من كائن، كل واحد بنصف قطر مختلف (10 و 25 و 125) وكل واحد بيحسب مساحته لوحده.' },
            { t: 'h', x: 'تعريف كلاس' },
            { t: 'p', x: 'بتعرّف الكلاس بكلمة `class`، وجواه: اسم الكلاس، الخصائص (properties)، والدوال (methods). وتقدر تحط تعريف الكلاس في أي مكان في الملف، قبل أو بعد الكود اللي بيستخدمه.' },
            { t: 'code', x: '<?php\nclass Circle\n{\n    public $radius;\n\n    function getArea()\n    {\n        return $this->radius * $this->radius * 3.14;\n    }\n}\n\n$c = new Circle;\n$c->radius = 10;\necho $c->getArea();   // 314\n?>' },
            { t: 'note', tone: 'tip', title: 'خد بالك', x: 'في السلايد الدالة مكتوبة `return $radius * $radius * 3.14` من غير `$this->`، وده مش هيشتغل لأن المتغير جوه الدالة مش معرّف. الصح `$this->radius`، وده اللي في الكود فوق.' },
            { t: 'h', x: 'الخصائص والقيم الافتراضية' },
            { t: 'p', x: 'لما تعرّف خاصية جوه الكلاس تقدر تدّيها قيمة افتراضية، بشرط إن القيمة دي تكون **ثابتة** ومش نتيجة دالة أو تعبير حسابي.' },
            { t: 'code', x: '<?php\nclass Test\n{\n    public $name = "Paul Smith";   // صح\n    public $age = 42;              // صح\n    public $time = time();         // غلط - بيكلم دالة\n    public $score = $level * 2;    // غلط - تعبير\n}\n?>' },
            { t: 'h', x: 'الثوابت جوه الكلاس' },
            { t: 'p', x: 'الثابت قيمة مش بتتغير طول عمر الكائن، وبتتعرّف بـ `const NAME = "VALUE";`، وبتتنادى من بره الكلاس بـ `ClassName::NAME`.' },
            { t: 'code', x: '<?php\nclass math_functions\n{\n    const PI = "3.14159265";\n    const E = "2.7182818284";\n    const EULER = "0.5772156649";\n}\n\necho math_functions::PI;   // 3.14159265\n?>' },
            { t: 'h', x: 'الدوال والـ Scope' },
            { t: 'p', x: 'الدوال جوه الكلاس نفس صيغة الدوال العادية، الفرق إن قبلها بيتكتب scope descriptor. و PHP فيها تلات كلمات للتحكم في نطاق الوصول:' },
            { t: 'table', head: ['Scope', 'مين يقدر يوصل'], rows: [
                ['public', 'من أي مكان، حتى من بره الكلاس ومن كلاس تاني'],
                ['protected', 'من دوال الكلاس نفسه ومن الكلاسات الوريثة (subclasses) بس'],
                ['private', 'من دوال نفس الكلاس بس، مش من الوريثة']
            ] },
            { t: 'code', x: '<?php\npublic function calculateSalary()\n{\n    return $this->wage * $this->hours;\n}\n?>' },
            { t: 'h', x: 'إنشاء كائن واستخدامه' },
            { t: 'p', x: 'بكلمة `new`، وتنادي الخصائص والدوال بـ `->`. كل كائن ليه قيمته المستقلة، فلو غيّرت عمر كائن مش بيتغير عمر التاني.' },
            { t: 'code', x: '<?php\nclass Person\n{\n    public $age = 28;\n\n    public function setAge($newage)\n    {\n        $this->age = $newage;\n    }\n\n    public function getAge()\n    {\n        return $this->age . "<br />";\n    }\n}\n\n$p1 = new Person;\n$p2 = new Person;\n\necho $p1->getAge();   // 28\necho $p2->getAge();   // 28\n\n$p1->setAge(18);\n$p2->setAge(25);\n\necho $p1->getAge();   // 18\necho $p2->getAge();   // 25\n?>' },
            { t: 'code', x: '<?php\nclass User\n{\n    public $name, $password;\n\n    function save_user()\n    {\n        echo "Save User code";\n    }\n}\n\n$object = new User;\nprint_r($object); echo "<br>";\n\n$object->name = "Joe";\n$object->password = "mypass";\nprint_r($object); echo "<br>";\n\n$object->save_user();\n?>' },
            { t: 'note', tone: '', title: 'print_r', x: '`print_r` بتطبع محتوى الكائن بالخصائص وقيمها، وهي أسرع طريقة تتأكد إن القيم اتخزنت صح.' },
            { t: 'h', x: 'الكائن بيتنقل بالـ reference (و clone)' },
            { t: 'p', x: 'لما تنقل كائن لمتغير تاني، الاتنين بيشاوروا على نفس الكائن، فأي تغيير في واحد بيظهر في التاني. لو عايز نسخة مستقلة استخدم `clone`.' },
            { t: 'code', x: '<?php\n$object1 = new User();\n$object1->name = "Alice";\n\n$object2 = $object1;        // نفس الكائن\n$object2->name = "Amy";\necho $object1->name;        // Amy  (اتغيرت!)\n\n$object3 = clone $object1;  // نسخة جديدة\n$object3->name = "Sara";\necho $object1->name;        // Amy  (مش اتغيرت)\n?>' },
            { t: 'h', x: 'الـ Constructor والـ Destructor' },
            { t: 'p', x: 'الـ `__construct` دالة خاصة بتتنفذ أول ما تعمل كائن، وبتاخد القيم اللي بتبعتلها مع `new`. والـ `__destruct` بتتنفذ لما السكربت يوصل لآخره، وبتستخدم في التنظيف زي قفل اتصال بقاعدة بيانات.' },
            { t: 'code', x: '<?php\nclass Person\n{\n    public $age;\n\n    public function __construct($age)\n    {\n        $this->age = $age;\n    }\n\n    public function setAge($newage)\n    {\n        $this->age = $newage;\n    }\n\n    public function getAge()\n    {\n        return $this->age . "<br />";\n    }\n}\n\n$p = new Person(20);\necho $p->getAge();   // 20\n?>' },
            { t: 'h', x: 'الـ Static Members و self مقابل this' },
            { t: 'p', x: 'العضو الـ static بيتشارك بين كل الكائنات ومش بيتبع كائن معين، زي عدّاد الزوار: لو خليته static بيفضل يزيد ومش بيرجع صفر مع كل كائن جديد.' },
            { t: 'ul', items: [
                '`self` بتشاور على الكلاس نفسه، وبتوصل للأعضاء الـ static.',
                '`this` بتشاور على الكائن الحالي، وبتوصل للأعضاء غير الـ static.'
            ] },
            { t: 'code', x: '<?php\nclass Visitor\n{\n    private static $visitors = 0;\n\n    function __construct()\n    {\n        self::$visitors++;\n    }\n\n    static function getVisitors()\n    {\n        return self::$visitors;\n    }\n}\n\n$v1 = new Visitor();\necho Visitor::getVisitors() . "<br />";   // 1\n\n$v2 = new Visitor();\necho Visitor::getVisitors() . "<br />";   // 2\n?>' },
            { t: 'h', x: 'الـ Encapsulation و getters/setters' },
            { t: 'p', x: 'الـ encapsulation معناها إنك تلف البيانات والدوال في وحدة واحدة، وتخلي الكلاس يغيّر تنفيذه الداخلي من غير ما يأثر على باقي النظام، والبيانات تفضل محمية من العبث. الطريقة العملية: تخلي الخاصية `private` وتوصلها بدوال `get` و `set` (accessors و mutators).' },
            { t: 'code', x: '<?php\nclass Staff\n{\n    private $name;\n\n    // getter\n    public function getName()\n    {\n        return $this->name;\n    }\n\n    // setter\n    public function setName($name)\n    {\n        $this->name = $name;\n    }\n}\n\n$s = new Staff;\n$s->setName("Ahmed");\necho $s->getName();     // Ahmed\n// $s->name = "x";      // خطأ: خاصية private\n?>' },
            { t: 'h', x: 'الوراثة (Inheritance)' },
            { t: 'p', x: 'الكلاس الابن بيمتد من الأب بكلمة `extends`، وبيرث كل الخصائص والدوال الـ public والـ protected، وممكن يضيف حاجته. و PHP **مش بتنادي** constructor الأب أوتوماتيك، لازم تناديها بنفسك بـ `parent::__construct()`.' },
            { t: 'code', x: '<?php\nclass Employee\n{\n    protected $name;\n    protected $title;\n\n    function __construct()\n    {\n        echo "Employee constructor called! <br/>";\n    }\n}\n\nclass Manager extends Employee\n{\n    function __construct()\n    {\n        parent::__construct();\n        echo "Manager constructor called! <br/>";\n    }\n}\n\n$employee = new Manager();\n// Employee constructor called!\n// Manager constructor called!\n?>' },
            { t: 'code', x: '<?php\nclass Fruit\n{\n    public $name;\n    public $color;\n\n    public function __construct($name, $color)\n    {\n        $this->name = $name;\n        $this->color = $color;\n    }\n\n    public function intro()\n    {\n        echo "The fruit is {$this->name} and the color is {$this->color}.<br/>";\n    }\n}\n\nclass Strawberry extends Fruit\n{\n    public $weight;\n\n    public function __construct($name, $color, $weight)\n    {\n        $this->name = $name;\n        $this->color = $color;\n        $this->weight = $weight;\n    }\n\n    // overriding: نفس اسم دالة الأب\n    public function intro()\n    {\n        echo "The fruit is {$this->name}, the color is {$this->color}, and the weight is {$this->weight} gram.";\n    }\n}\n\n$strawberry = new Strawberry("Strawberry", "red", 50);\n$strawberry->intro();\n// The fruit is Strawberry, the color is red, and the weight is 50 gram.\n?>' },
            { t: 'p', x: 'الدالة الموروثة ممكن تتكتب تاني في الابن (**overriding**)، وكلمة `final` بتمنع الوراثة من الكلاس أو تمنع إعادة كتابة الدالة.' },
            { t: 'h', x: 'حاجات OOP مش موجودة في PHP' },
            { t: 'ul', items: [
                '**Method overloading**: مش مدعوم (مش ممكن دالتين بنفس الاسم بمعاملات مختلفة).',
                '**Operator overloading**: مش مدعوم.',
                '**Multiple inheritance**: مش مدعوم، لكن ينفع تعمل implements لأكتر من interface.'
            ] },
            { t: 'note', tone: 'tip', title: 'إزاي تجرب', x: 'حط الكود في ملف `.php` جوه `htdocs` في XAMPP وشغّل `http://localhost/اسم-الملف.php`. أي خطأ في الـ scope أو `$this` بيظهر كـ fatal error في نفس الصفحة.' }
        ],
        practical: [
            { t: 'h', x: 'تمرين عملي' },
            { t: 'p', x: 'اعمل كلاس `Book` فيه خصائص `private` للعنوان والسعر، و constructor بياخدهم، و getters و setters، ودالة `printInfo()` بتطبع العنوان والسعر. وبعدين اعمل كلاس `EBook extends Book` بيضيف خاصية `size` ويعدّل `printInfo()` تطبع الحجم كمان.' },
            { t: 'code', x: '<?php\nclass Book\n{\n    private $title;\n    private $price;\n\n    public function __construct($title, $price)\n    {\n        $this->title = $title;\n        $this->price = $price;\n    }\n\n    public function getTitle() { return $this->title; }\n    public function getPrice() { return $this->price; }\n    public function setPrice($p) { $this->price = $p; }\n\n    public function printInfo()\n    {\n        echo "Title: {$this->title} - Price: {$this->price}<br/>";\n    }\n}\n\nclass EBook extends Book\n{\n    private $size;\n\n    public function __construct($title, $price, $size)\n    {\n        parent::__construct($title, $price);\n        $this->size = $size;\n    }\n\n    public function printInfo()\n    {\n        parent::printInfo();\n        echo "Size: {$this->size} MB<br/>";\n    }\n}\n\n$b = new Book("PHP Basics", 100);\n$b->printInfo();\n\n$e = new EBook("PHP OOP", 150, 12);\n$e->printInfo();\n?>' }
        ],
        questions: [
            { q: 'إيه الفرق بين class و object؟', a: 'الكلاس قالب/مخطط بيوصف الخصائص والدوال، والكائن نسخة فعلية متولدة من القالب وليه قيم خاصة بيه.' },
            { q: 'إيه الفرق بين public و protected و private؟', a: 'public من أي مكان، protected من الكلاس والكلاسات الوريثة، private من نفس الكلاس بس.' },
            { q: 'لو نقلت كائن لمتغير تاني وعدّلت فيه، الكائن الأصلي بيتأثر؟', a: 'أيوه، لأن الكائن بيتنقل بالـ reference فالاتنين بيشاوروا على نفس الكائن. لو عايز نسخة مستقلة استخدم clone.' },
            { q: 'إيه وظيفة __construct و __destruct؟', a: 'الـ constructor بيتنفذ وقت إنشاء الكائن وبيستقبل القيم من new، والـ destructor بيتنفذ لما السكربت يخلص وبيستخدم في التنظيف زي قفل اتصال قاعدة البيانات.' },
            { q: 'إمتى تستخدم self وإمتى this؟', a: 'self للكلاس نفسه والأعضاء الـ static، و this للكائن الحالي والأعضاء غير الـ static.' },
            { q: 'الكلاس الابن بينادي constructor الأب أوتوماتيك في PHP؟', a: 'لأ، لازم تناديها بنفسك بـ parent::__construct() جوه constructor الابن.' },
            { q: 'إيه فايدة الـ getters والـ setters؟', a: 'بيخلوا الخصائص private والوصول ليها من خلال دوال، فتقدر تتحقق من القيم وتحمي البيانات وتغيّر التنفيذ الداخلي من غير ما تأثر على باقي الكود.' }
        ],
        sources: 'المصدر: Web Programming - Chapter 5: Object Oriented Programming (د. مصطفى الجندي).',
        prev: 'web-l5'
    };

    if (LESSONS['web-l5']) { LESSONS['web-l5'].next = 'web-l6'; }
})();
;

/* ==== web-mysql.js ==== */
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
;
