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
