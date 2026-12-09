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
