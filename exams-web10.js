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
