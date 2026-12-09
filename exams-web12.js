/* Web exam questions: Midterm 2022 (general), Dr Mostafa Elgendy. No official key in the folder, so answers are ours. */
(function () {
    var S = 'ميدتيرم ٢٠٢٢ (عام) - د. مصطفى الجندي';
    var add = function (lid, arr) {
        arr.forEach(function (e) { e.src = S; e.mine = true; e.official = false; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    };

    add('web-l3', [
        { q: 'Which PHP statement will give output as $x on the screen?\na. echo "\\$x";   b. echo "$$x";   c. echo "/$x";   d. echo "$x;"',
          a: 'إجابتنا: **a. echo "\\$x";**. الـ backslash بيعمل escape للدولار، فالنص اللي بيتطبع هو `$x` نفسه. من غير الـ escape الـ PHP هتعتبر `$x` متغير وتحط قيمته.' },
        { q: 'Which of the following is not the scope of variable in PHP?\na. Global   b. Static   c. Local   d. Final',
          a: 'إجابتنا: **d. Final**. الـ scopes في PHP هي local و global و static (وكمان function parameter). أما `final` فدي كلمة بتتستخدم مع الكلاس والدوال في الوراثة، مش scope لمتغير.' },
        { q: 'PHP supports explicit type definition in variable declaration?\na. True   b. false.',
          a: 'إجابتنا: **b. false**. PHP لغة loosely typed، المتغير بيتحدد نوعه من القيمة اللي بتتحط فيه من غير ما تكتب النوع. (في PHP 7+ فيه type declarations للـ parameters والـ return، بس مش في تعريف المتغير العادي).' },
    ]);

    add('web-l4', [
        { q: 'If $a = 12 what will be returned when ($a == 12) ? 5 : 1; is executed?\na. 1   b. 5   c. 12   d. Error',
          a: 'إجابتنا: **b. 5**. ده ternary operator: `condition ? value_if_true : value_if_false`. الشرط `$a == 12` صح، فبيرجع 5.' },
    ]);

    add('web-l1', [
        { q: 'What determines the number of rows in a table?\na. The number of <thead> tags   b. The number of <tbody> tags   c. The number of <tr> tags inside <table> tag.   d. None of them.',
          a: 'إجابتنا: **c. The number of <tr> tags inside <table> tag**. كل `<tr>` = صف واحد في الجدول.' },
    ]);

    add('web-l5', [
        { q: 'How can we count the number of elements in an array?\na. Using sizeof().   b. None of them.   c. Length().   d. count().',
          a: 'إجابتنا: **d. count()**. و`sizeof()` في PHP موجودة لكنها alias لـ `count()`.' },
        { q: 'What is the strpos() function used for?\na. Locate position of a string\'s first character.   b. Find the last character of a string.   c. a and b.   d. All of them.',
          a: 'إجابتنا: **a**. `strpos($haystack, $needle)` بترجع رقم أول مكان فيه النص اللي بتدور عليه جوه النص الكبير. لو مش لاقياه بترجع `false`.' },
        { q: 'Suppose you have an input string, write a PHP program to check if this string is a palindrome or not.',
          a: 'إجابتنا:\n```php\n<?php\n$str = "level";\n$rev = strrev($str);\n\nif ($str == $rev) {\n    echo "palindrome";\n} else {\n    echo "not palindrome";\n}\n?>\n```\n`strrev()` بتعكس النص، ولو النص زي معكوسه يبقى palindrome.' },
        { q: 'Suppose you have these numbers as a string "78, 60, 62, 68, 71, 73, 85, 66, 64, 76, 63", write a PHP program to display these numbers in descending and ascending order.',
          a: 'إجابتنا:\n```php\n<?php\n$numbers = "78, 60, 62, 68, 71, 73, 85, 66, 64, 76, 63";\n$arr = explode(", ", $numbers);   // بنحوّل النص لمصفوفة\n\nrsort($arr);\necho "desc order: " . implode(", ", $arr) . "<br>";\n\nsort($arr);\necho "asc order: " . implode(", ", $arr) . "<br>";\n?>\n```\n`explode` بتفصل النص على الفاصلة، و`sort` تصاعدي و`rsort` تنازلي، و`implode` ترجّعهم نص تاني.' },
    ]);
})();
