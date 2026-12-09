/* Web exam questions: final 2025 (21 Jan 2025, CS325, Dr Mostafa Elgendy) - multiple choice only. Answers are the ones marked on the solved paper in the folder. */
(function () {
    var S = 'نهائي ٢٠٢٥ (٢١ يناير ٢٠٢٥ - د. مصطفى الجندي) CS325 - من الورقة المحلولة';
    var add = function (lid, arr) {
        arr.forEach(function (e) { e.src = S; e.mine = false; e.official = true; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    };

    add('web-l1', [
        { q: 'Which element is used to get highlighted text in HTML?\na. <b>   b. <mark>   c. <i>   d. <highlight>',
          a: 'الإجابة (من الورقة المحلولة): **b. `<mark>`**. الـ mark بيعمل highlight أصفر على النص.' },
        { q: 'Which of the following HTML tag is used to create an unordered list?\na. <ol>   b. <ul>   c. <li>   d. <list>',
          a: 'الإجابة (من الورقة المحلولة): **b. `<ul>`**. الـ ol list مرتبة بالأرقام، والـ li عنصر جوه أي قائمة.' },
        { q: 'The tag which allows you to nest other HTML tags within the description?\na. <CAPTION>   b. <TD>   c. <TR>   d. All of them',
          a: 'الإجابة (من الورقة المحلولة): **d. All of them**. التلاتة (caption و td و tr) ممكن جواهم tags تانية زي p أو b أو img.' },
        { q: 'What is the correct HTML for creating a hyperlink?\na. <a>https://www.w3schools.com</a>   b. <a url="https://www.w3schools.com">s.com</a>   c. <a name="https://www.w3schools.com">s.com</a>   d. <a href="https://www.w3schools.com">s.com</a>',
          a: 'الإجابة (من الورقة المحلولة): **d. `<a href="...">`**. الـ href هو اللي بيحدد العنوان، مش url ولا name.' },
        { q: 'Which is the correct HTML statement to define the red color of the paragraph text?\na. <p style="color: #FF0000;">   b. <p style="color": color: red;>   c. Both A and B   d. None of them',
          a: 'الإجابة (من الورقة المحلولة): **c. Both A and B**. ملحوظة من عندنا: الاختيار b مطبوع بشكل غريب في الورقة (الـ style مكسور)، والورقة المحلولة علّمت c على السؤالين 13 و 18، فماشيين على إجابة الورقة.' },
        { q: 'Which is the correct HTML statement to display Hello world in a paragraph?\na. <p>Hello<sup>World</sup></p>   b. <p>Hello<sub>World</sub></p>   c. <p>Hello<sup>World</sup></p>   d. <p>Hello<above>World</above></p>',
          a: 'الإجابة (من الورقة المحلولة): **a**. الـ sup بيعرض النص مرتفع (superscript)، والـ sub منزّل، و above مش tag أصلاً. (الاختيارين a و c مطبوعين بنفس الشكل في الورقة، والصح هو اللي فيه sup.)' },
    ]);

    add('web-l2', [
        { q: 'Which of the following type of HTML tag is used to define an internal style sheet?\na. <script>   b. <link>   c. <style>   d. <class>',
          a: 'الإجابة (من الورقة المحلولة): **c. `<style>`**. الـ link للـ external stylesheet، والـ script للـ JavaScript.' },
        { q: 'Which of the following CSS style property is used to specify an italic text?\na. Style   b. font   c. @font-face   d. font-style',
          a: 'الإجابة (من الورقة المحلولة): **d. font-style**. مثال: `font-style: italic;`.' },
    ]);

    add('web-l3', [
        { q: 'How can we count the number of elements in an array?\na. sizeofArray()   b. None of them   c. length()   d. count()',
          a: 'الإجابة (من الورقة المحلولة): **d. count()**. في PHP الدالة `count($arr)` بترجع عدد عناصر المصفوفة؛ length() مش موجودة في PHP (موجودة في JavaScript).' },
        { q: 'Which method is used for generating complex URL strings for dynamic web pages?\na. Post method   b. Get method   c. Session method   d. Cookies method',
          a: 'الإجابة (من الورقة المحلولة): **b. Get method**. الـ GET بيحط البيانات في الـ URL نفسه (query string)، فبيتبني URL طويل بالمتغيرات. الـ POST بيبعتها في جسم الطلب فمش بتظهر في الـ URL.' },
        { q: 'Which of the following are correct ways of creating an array?\n1) state[0] = "karnataka";   2) state[] = array("karnataka");   3) state[] = "karnataka";   a. 1 and 2   b. 1 and 3   c. 2 and 3   d. All of them',
          a: 'الإجابة (من الورقة المحلولة): **d. All of them**. الطرق التلاتة كلها شغالة في PHP: بالفهرس الصريح، أو بـ array() مع الـ [] (وده بيحط المصفوفة جوه العنصر التالي)، أو بإضافة قيمة مباشرة بالـ [].' },
        { q: 'How to define a function in PHP?\na. functionName(parameters) {function body}   b. function {function body}   c. function functionName(parameters) { body }   d. data type Name(parameters) { body }',
          a: 'الإجابة (من الورقة المحلولة): **c. `function functionName(parameters) { body }`**. كلمة function الأول، وبعدها اسم الدالة، وبعدها الأقواس. PHP مش بتحتاج تحدد نوع الإرجاع.' },
        { q: 'Which is the right way of declaring a variable in PHP?\na. $3hello   b. $hello   c. $$_hello   d. $this',
          a: 'الإجابة (من الورقة المحلولة): **b. $hello**. الاسم لازم يبدأ بحرف أو underscore، و $this محجوز.' },
        { q: 'In PHP, a variable need to be declared before assigned?\na. Depends on website   b. True   c. False   d. Depends on server',
          a: 'الإجابة (من الورقة المحلولة): **c. False**. PHP لغة loosely typed، المتغير بيتعرّف أول ما تحطله قيمة (`$x = 5;`) من غير أي declaration.' },
        { q: 'Which PHP function is used to return the first element in an array?\na. get()   b. reset()   c. first()   d. start()',
          a: 'الإجابة (من الورقة المحلولة): **b. reset()**. بترجع أول عنصر وترجّع المؤشر لأول المصفوفة.' },
        { q: 'Which of the following PHP function will return true if a variable is an array or false if it is not an array?\na. this_array()   b. is_array()   c. do_array()   d. get_array()',
          a: 'الإجابة (من الورقة المحلولة): **b. is_array()**.' },
        { q: 'What is the difference of include and require statements in PHP?\na. There is no difference both are the same   b. require is an alias of include   c. require returns the Fatal Error, while include returns the Warning   d. include returns the Fatal Error, while require returns the Warning',
          a: 'الإجابة (من الورقة المحلولة): **c**. الـ require بيوقف السكربت بـ fatal error لو الملف مش موجود، والـ include بيدّي warning ويكمل.' },
    ]);

    add('web-l5', [
        { q: 'The uses of strcmp() function in PHP?\na. It compares strings excluding case   b. It compares strings only lowercase   c. It compares strings only uppercase   d. It compares strings including case',
          a: 'الإجابة (من الورقة المحلولة): **d. It compares strings including case**. الـ strcmp حساس لحالة الحروف؛ لو عايز تتجاهل الحالة استخدم `strcasecmp()`.' },
    ]);

    add('web-l7', [
        { q: 'What is the purpose of the SQL keyword "DISTINCT" in a SELECT statement?\na. To filter NULL values   b. To retrieve unique values from a column   c. To delete duplicate records   d. To sort the result set',
          a: 'الإجابة (من الورقة المحلولة): **b. To retrieve unique values from a column**. مثال: `SELECT DISTINCT department FROM student;`.' },
    ]);
})();
