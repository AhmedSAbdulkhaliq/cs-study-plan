/* Web exam questions: final 2026 (27 Dec 2025, Dr Heba) and midterm 2026 (11 Dec 2026, CS433, Dr Noha Abd ElKareem). Answers by us. */
(function () {
    var S1 = 'نهائي ٢٠٢٦ (٢٧ ديسمبر ٢٠٢٥ - د. هبة) - Programming Web';
    var S2 = 'ميدتيرم ٢٠٢٦ (١١ ديسمبر ٢٠٢٦ - د. نهى عبد الكريم) CS433';
    var add = function (lid, src, arr) {
        arr.forEach(function (e) { e.src = src; e.mine = true; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    };

    add('web-l1', S1, [
        { q: 'Write the suitable HTML tag for the following: Paragraph',
          a: 'الإجابة: **<p> ... </p>**. مثال: <p>هذا نص فقرة</p>.' },
        { q: 'Write the suitable HTML tag for the following: Heading',
          a: 'الإجابة: **<h1> ... </h1>** (وفيه h2 لحد h6 للأحجام الأصغر). مثال: <h1>عنوان الصفحة</h1>.' },
        { q: 'Write the suitable HTML tag for the following: Link',
          a: 'الإجابة: **<a href="..."> ... </a>**. مثال: <a href="https://example.com">اضغط هنا</a>.' },
        { q: 'Write the suitable HTML tag for the following: Image',
          a: 'الإجابة: **<img>** مع src و alt. مثال: <img src="pic.jpg" alt="صورة" width="200">. لاحظ إن <img> مش ليها closing tag.' },
        { q: 'Write the suitable HTML tag for the following: Line break',
          a: 'الإجابة: **<br>**. مثال: السطر الأول<br>السطر الثاني.' },
        { q: 'Write a JavaScript function to calculate the student\'s grade.',
          a: 'إجابة من عندنا (مفيش نموذج إجابة):\n```\nfunction grade(mark) {\n  if (mark >= 85) return "A";\n  else if (mark >= 75) return "B";\n  else if (mark >= 65) return "C";\n  else if (mark >= 50) return "D";\n  else return "F";\n}\nconsole.log(grade(78)); // B\n```\nالـ if / else if بيرتب الشروط من الأعلى للأقل، وأول شرط يتحقق بيرجع القيمة ويتوقف.' },
    ]);

    add('web-l1', S2, [
        { q: 'Which attribute specifies the source of an image?\na. href   b. alt   c. src   d. link',
          a: 'الإجابة: **c. src**. الـ src هو مسار الصورة، والـ alt نص بديل لو الصورة مش ظاهرة، والـ href بتاعة اللينكات.' },
        { q: 'Create a course information web page describing a university course. The page could contain a main heading, a course description, an ordered list of topics, an ordered list of required tools, and a table of course information.',
          a: 'إجابة من عندنا:\n```\n<!DOCTYPE html>\n<html>\n<head><title>Course Info</title></head>\n<body>\n  <h1>Web Programming - CS433</h1>\n  <p>This course teaches how to build web pages and server-side scripts.</p>\n  <h2>Topics</h2>\n  <ol>\n    <li>HTML5</li>\n    <li>CSS</li>\n    <li>JavaScript</li>\n    <li>PHP</li>\n    <li>MySQL</li>\n  </ol>\n  <h2>Required Tools</h2>\n  <ol>\n    <li>VS Code</li>\n    <li>XAMPP</li>\n    <li>MySQL Workbench</li>\n  </ol>\n  <h2>Course Information</h2>\n  <table border="1">\n    <tr><th>Item</th><th>Value</th></tr>\n    <tr><td>Code</td><td>CS433</td></tr>\n    <tr><td>Level</td><td>3</td></tr>\n    <tr><td>Hours</td><td>3</td></tr>\n  </table>\n</body>\n</html>\n```' },
    ]);

    add('web-l2', S2, [
        { q: 'When an element receives conflicting color declarations from an inline style, an internal <style> block and an external stylesheet, which one is applied?\nA. The inline style   B. The internal style   C. The external stylesheet   D. The browser default',
          a: 'الإجابة: **A. The inline style**. ترتيب الأولوية: inline style أقوى من internal، والـ internal أقوى من external، ولو مفيش أي حاجة يبقى browser default.' },
        { q: 'Which CSS rule selects the single element whose attribute is id="menu"?\nA. .menu { color: red; }   B. menu { color: red; }   C. *menu { color: red; }   D. #menu { color: red; }',
          a: 'الإجابة: **D. #menu { color: red; }**. الـ # للـ id، والـ . للـ class، والاسم لوحده بيختار الـ tag (زي menu).' },
        { q: 'True or False (with correction if false): The same id value may be given to several elements on one page, because #id selects them all.',
          a: 'الإجابة: **False**. الـ id لازم يكون فريد في الصفحة كلها، والـ #id بيختار عنصر واحد بس. لو عايز تختار أكتر من عنصر استخدم class (.name).' },
        { q: 'True or False (with correction if false): In the CSS box model, padding is the space between an element\'s border and its content.',
          a: 'الإجابة: **True**. الـ box model من جوه للبرا: content ثم padding ثم border ثم margin. فالـ padding بين المحتوى والـ border، والـ margin برا الـ border.' },
    ]);

    add('web-l3', S1, [
        { q: 'PHP is an acronym for:\na) Personal Hypertext Processor   b) Hypertext Preprocessor   c) Private Home Page',
          a: 'الإجابة: **b) Hypertext Preprocessor**.' },
        { q: 'PHP scripts are surrounded by delimiters, which?\na) </php ... ?>   b) <?php ... ?>   c) <script> ... </script>',
          a: 'الإجابة: **b) <?php ... ?>**.' },
        { q: 'In PHP, we use ____ function to return the data type and value:\na) var_dump()   b) var-type()   c) return-type()',
          a: 'الإجابة: **a) var_dump()**. بتطبع النوع والقيمة والطول، زي int(5) أو string(4) "HTML".' },
        { q: 'Which one of these variables has an illegal name?\na) $first_Name   b) $firstName   c) $5firstNam',
          a: 'الإجابة: **c) $5firstNam**. اسم المتغير في PHP لازم يبدأ بحرف أو underscore، مش برقم.' },
        { q: 'Put True or False: With include and require statement it is possible to insert the content of one PHP file into another PHP file.',
          a: 'الإجابة: **True**. الاتنين بيستوردوا محتوى ملف جوه ملف تاني؛ الفرق إن require بيوقف السكربت لو الملف مش موجود، و include بيدّي warning ويكمل.' },
        { q: 'Put True or False: In PHP, keywords, classes, and functions are case sensitive.',
          a: 'الإجابة: **False**. الكلمات المفتاحية وأسماء الدوال والأصناف في PHP مش case sensitive (ECHO و echo زي بعض). اللي case sensitive فعلاً هو أسماء المتغيرات ($x مختلف عن $X).' },
        { q: 'Put True or False: Variables declared outside the function have a local scope.',
          a: 'الإجابة: **False**. المتغير اللي برا الدالة عنده global scope، واللي جوه الدالة هو local. عشان توصل للـ global من جوه دالة لازم كلمة global أو $GLOBALS.' },
        { q: 'Put True or False: The global keyword is used to access a global variable from within a function.',
          a: 'الإجابة: **True**. مثال: function f(){ global $x; echo $x; }.' },
        { q: 'Put True or False: Indexed arrays use named keys that you assign to them.',
          a: 'الإجابة: **False**. الـ indexed array بتستخدم أرقام (0, 1, 2, ...) أوتوماتيك، واللي بتستخدم مفاتيح بأسماء هي associative array.' },
    ]);

    add('web-l3', S2, [
        { q: 'What does the statement echo "7" + 3; output in PHP?\nA. 73   B. 7+3   C. An error is raised   D. 10',
          a: 'الإجابة: **D. 10**. الـ + عملية جمع رقمي، فالنص "7" بيتحوّل لرقم 7 ثم 7+3 = 10. لو كان . بدل + كان الناتج "73".' },
        { q: 'True or False (with correction if false): PHP code between <?php and ?> is executed by the user\'s web browser.',
          a: 'الإجابة: **False**. كود PHP بيتنفذ على السيرفر بواسطة PHP interpreter، والمتصفح بيستقبل HTML جاهز بس. المتصفح مابيشوفش كود PHP خالص.' },
        { q: 'True or False (with correction if false): In PHP, the variables $High_Score and $high_score are different variables.',
          a: 'الإجابة: **True**. أسماء المتغيرات في PHP case sensitive، فـ $High_Score و $high_score متغيرين مختلفين.' },
        { q: 'True or False (with correction if false): In a PHP single-quoted string, the value of a variable written inside the string is substituted automatically.',
          a: 'الإجابة: **False**. النص بين علامتين تنصيص فردية (\'...\') بيتطبع حرفيًا ومابيستبدلش المتغيرات. الاستبدال بيحصل في النص بين علامتين مزدوجة ("...").' },
    ]);

    add('web-l5', S1, [
        { q: 'What is the correct way to open the file "time.txt" as readable?\na) fopen("time.txt","r");   b) fopen("time.txt","read");   c) open("time.txt");',
          a: 'الإجابة: **a) fopen("time.txt","r")**. الأوضاع: r قراءة، w كتابة (بيمسح المحتوى)، a إضافة في الآخر.' },
        { q: 'Write the output: $txt1 = "my country"; echo "I love " . $txt1 . "<br>";',
          a: 'الإجابة: **I love my country** وبعدها سطر جديد. الـ . بتوصل النصوص، و <br> tag بيظهر في HTML كـ line break.' },
        { q: 'Write the output: $x = 5; $y = 10; echo 2*$x + $y;',
          a: 'الإجابة: **20**. الضرب الأول: 2*5 = 10، ثم + 10 = 20.' },
        { q: 'Write the output: $X = array("HTML","PHP","CSS"); echo $X[2];',
          a: 'الإجابة: **CSS**. الـ index بيبدأ من 0، فالـ 2 هو العنصر التالت.' },
        { q: 'Write the output: $X = 5; var_dump($X);',
          a: 'الإجابة: **int(5)**.' },
        { q: 'Write the output: $X = array("HTML","PHP","CSS"); var_dump($X);',
          a: 'الإجابة: **array(3) { [0]=> string(4) "HTML" [1]=> string(3) "PHP" [2]=> string(3) "CSS" }**.' },
        { q: 'Write the output: echo strlen("Hello my family");',
          a: 'الإجابة: **15**. عدد الحروف بما فيها المسافات: Hello خمسة + مسافة + my اتنين + مسافة + family ستة = 15.' },
        { q: 'Write the output: echo str_word_count("Hello my family");',
          a: 'الإجابة: **3** (Hello, my, family).' },
        { q: 'Write the output: echo strrev("PI");',
          a: 'الإجابة: **IP**.' },
        { q: 'Write the output: echo strpos("Good Game!", "Game");',
          a: 'الإجابة: **5**. الـ index بيبدأ من 0: G=0, o=1, o=2, d=3, مسافة=4, G=5.' },
        { q: 'Write the output: echo str_replace("morning", "night", "Good morning");',
          a: 'الإجابة: **Good night**.' },
    ]);

    add('web-l5', S2, [
        { q: 'Which PHP function returns the number of characters in a string?\nA. count()   B. strlen()   C. length()   D. strpos()',
          a: 'الإجابة: **B. strlen()**. الـ count() بتعد عناصر مصفوفة، مش حروف نص.' },
    ]);

    add('web-l7', S1, [
        { q: 'Write a PHP script that creates a connection to a MySQL database.\nDatabase Server IP: 190.167.10.10\nDatabase Name: home\nUsername: Jony\nPassword: it@kpL',
          a: 'إجابة من عندنا:\n```\n<?php\n$conn = new mysqli("190.167.10.10", "Jony", "it@kpL", "home");\n\nif ($conn->connect_error) {\n  die("Connection failed: " . $conn->connect_error);\n}\necho "Connected successfully";\n?>\n```\nالترتيب في new mysqli() مهم: server ثم username ثم password ثم database. والـ connect_error بتتأكد إن الاتصال نجح قبل أي استعلام. (البيانات دي من ورقة الامتحان نفسه، مش بيانات حقيقية.)' },
    ]);

})();
