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
