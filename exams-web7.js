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
