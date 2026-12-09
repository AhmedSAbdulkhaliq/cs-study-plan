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
