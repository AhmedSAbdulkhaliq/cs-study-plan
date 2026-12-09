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
