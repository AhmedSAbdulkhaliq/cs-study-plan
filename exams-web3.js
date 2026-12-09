/* Web exam questions: final 2025 (21 Jan 2025, CS325, Dr Mostafa Elgendy) - Question 2 written tasks. Answers by us. */
(function () {
    var S = 'نهائي ٢٠٢٥ (٢١ يناير ٢٠٢٥ - د. مصطفى الجندي) CS325 - السؤال الثاني';
    var add = function (lid, arr) {
        arr.forEach(function (e) { e.src = S; e.mine = true; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    };

    add('web-l4', [
        { q: 'Write a function to check if a triangle is equilateral, isosceles, or scalene.\nNote from the paper: an equilateral triangle has all three sides the same length; an isosceles triangle has at least two sides the same length; a scalene triangle has all sides of different lengths. For a shape to be a triangle, all sides have to be of length > 0, and the sum of the lengths of any two sides must be greater than or equal to the length of the third side.',
          a: 'إجابة من عندنا:\n```\nfunction triangleType($a, $b, $c) {\n  if ($a <= 0 || $b <= 0 || $c <= 0) return "not a triangle";\n  if (($a + $b) < $c || ($a + $c) < $b || ($b + $c) < $a) return "not a triangle";\n\n  if ($a == $b && $b == $c) return "equilateral";\n  if ($a == $b || $a == $c || $b == $c) return "isosceles";\n  return "scalene";\n}\n\necho triangleType(3, 3, 3); // equilateral\necho triangleType(3, 3, 5); // isosceles\necho triangleType(3, 4, 5); // scalene\necho triangleType(1, 2, 9); // not a triangle\n```\nلاحظ إن شرط المثلث بيتفحص **قبل** تحديد النوع، عشان (1,2,9) مايتقالش عليها scalene وهي أصلاً مش مثلث.' },
        { q: 'Given a positive integer n, find whether the number is a Palindrome or not. A number is a Palindrome if it remains the same when its digits are reversed.',
          a: 'إجابة من عندنا:\n```\nfunction isPalindrome($n) {\n  $original = $n;\n  $reversed = 0;\n\n  while ($n > 0) {\n    $digit = $n % 10;              // آخر رقم\n    $reversed = $reversed * 10 + $digit;\n    $n = intdiv($n, 10);           // نشيل آخر رقم\n  }\n\n  return $original == $reversed;\n}\n\nvar_dump(isPalindrome(12321)); // bool(true)\nvar_dump(isPalindrome(12345)); // bool(false)\n```\nطريقة تانية أسهل: `if ((string)$n === strrev((string)$n))` — بتحوّل الرقم لنص وتعيده بالـ strrev وتقارن.' },
    ]);

    add('web-l5', [
        { q: 'Suppose you have numbers as a string "78, 60, 62, 73, 85, 66, 64, 76, 63". Write a method that returns the index of the maximum and minimum element in an array.',
          a: 'إجابة من عندنا:\n```\n$str = "78, 60, 62, 73, 85, 66, 64, 76, 63";\n$arr = explode(",", $str);       // بنحوّل النص لمصفوفة\n$arr = array_map("intval", $arr); // نشيل المسافات ونحوّل لأرقام\n\n$maxIndex = 0;\n$minIndex = 0;\n\nfor ($i = 1; $i < count($arr); $i++) {\n  if ($arr[$i] > $arr[$maxIndex]) $maxIndex = $i;\n  if ($arr[$i] < $arr[$minIndex]) $minIndex = $i;\n}\n\necho "Max = " . $arr[$maxIndex] . " at index " . $maxIndex; // 85 at index 4\necho "Min = " . $arr[$minIndex] . " at index " . $minIndex; // 60 at index 1\n```\nالـ explode هي اللي بتحوّل النص لمصفوفة (الفاصل هنا الفاصلة). لو استخدمت `max($arr)` و `min($arr)` هتجيب القيمة، لكن المطلوب **الـ index**، فالمقارنة في loop أو `array_search(max($arr), $arr)`.' },
    ]);

    add('web-l7', [
        { q: 'Write a SQL statement to create a table student with columns (student_id, student_name, email, and department). Make sure that the student_id is a primary key and auto-incremented. Make sure that name has no duplicate value.',
          a: 'إجابة من عندنا (MySQL):\n```\nCREATE TABLE student (\n  student_id INT AUTO_INCREMENT PRIMARY KEY,\n  student_name VARCHAR(50) NOT NULL UNIQUE,\n  email VARCHAR(100),\n  department VARCHAR(50)\n);\n```\n`AUTO_INCREMENT` بيولّد الـ id لوحده، و `UNIQUE` على student_name بيمنع تكرار الاسم. في Oracle نفس الفكرة بس بالـ sequence، والـ UNIQUE زي ما هي.' },
        { q: 'Using the Students table, make an HTML form to search for students in a specific department. This form will send department to a PHP file called "display_data.php" using the POST method. In this file using the PDO API, display students in an HTML table.',
          a: 'إجابة من عندنا:\n**form.html**\n```\n<form action="display_data.php" method="post">\n  Department: <input type="text" name="department">\n  <input type="submit" value="Search">\n</form>\n```\n**display_data.php**\n```\n<?php\n$pdo = new PDO("mysql:host=localhost;dbname=home;charset=utf8", "root", "");\n$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\n\n$stmt = $pdo->prepare("SELECT student_id, student_name, email, department\n                       FROM student WHERE department = ?");\n$stmt->execute([$_POST["department"]]);\n$rows = $stmt->fetchAll(PDO::FETCH_ASSOC);\n\necho "<table border=\\"1\\">";\necho "<tr><th>ID</th><th>Name</th><th>Email</th><th>Department</th></tr>";\nforeach ($rows as $row) {\n  echo "<tr><td>" . $row["student_id"] . "</td><td>" . htmlspecialchars($row["student_name"]) . "</td><td>" . htmlspecialchars($row["email"]) . "</td><td>" . htmlspecialchars($row["department"]) . "</td></tr>";\n}\necho "</table>";\n?>\n```\nالنقاط المهمة اللي بيدور عليها المصحح: `method="post"` في الفورم، `action="display_data.php"`، استخدام **PDO** مش mysqli، و **prepared statement** بالـ `?` عشان SQL injection، و `htmlspecialchars` وقت الطباعة.' },
    ]);
})();
