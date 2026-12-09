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
