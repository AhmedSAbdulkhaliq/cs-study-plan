/* Web exam questions: final 2023 (25 Jan 2023, Dr Mostafa Elgendy) - Questions 2 and 3, written tasks. Answers by us. */
(function () {
    var S = 'نهائي ٢٠٢٣ (٢٥ يناير ٢٠٢٣ - د. مصطفى الجندي) - السؤال ٢ و ٣';
    var add = function (lid, arr) {
        arr.forEach(function (e) { e.src = S; e.mine = true; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    };

    add('web-l7', [
        { q: 'Write a SQL statement to create a table student including columns student_id, name, phone, email and department. Make sure that the student_id column is a primary key and auto increment. Also, make sure that name does not contain any duplicate value at the time of insertion.',
          a: 'إجابة من عندنا (MySQL):\n```\nCREATE TABLE student (\n  student_id INT AUTO_INCREMENT PRIMARY KEY,\n  name VARCHAR(50) NOT NULL UNIQUE,\n  phone VARCHAR(20),\n  email VARCHAR(100),\n  department VARCHAR(50)\n);\n```\nالـ `PRIMARY KEY` بيمنع التكرار والـ NULL في student_id، و `AUTO_INCREMENT` بيولّد الرقم لوحده، و `UNIQUE` على name بيرفض أي إدخال باسم موجود قبل كده.' },
        { q: 'Write a SQL statement to insert your data in this table.',
          a: 'إجابة من عندنا:\n```\nINSERT INTO student (name, phone, email, department)\nVALUES (\'Ahmed Samir\', \'01222638171\', \'ahmed@example.com\', \'CS\');\n```\nملحوظة: بنكتب الأعمدة من غير student_id لأنه AUTO_INCREMENT بيتولّد لوحده.' },
        { q: 'Using the Student table, make an HTML form to insert the student details. This form will send these details to a PHP file called "save_data.php" using POST method. In this file using PDO API to insert this data to the student table.',
          a: 'إجابة من عندنا:\n**form.html**\n```\n<form action="save_data.php" method="post">\n  Name: <input type="text" name="name"><br>\n  Phone: <input type="text" name="phone"><br>\n  Email: <input type="email" name="email"><br>\n  Department: <input type="text" name="department"><br>\n  <input type="submit" value="Save">\n</form>\n```\n**save_data.php**\n```\n<?php\n$pdo = new PDO("mysql:host=localhost;dbname=home;charset=utf8", "root", "");\n$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\n\n$stmt = $pdo->prepare("INSERT INTO student (name, phone, email, department)\n                       VALUES (?, ?, ?, ?)");\n$stmt->execute([$_POST["name"], $_POST["phone"], $_POST["email"], $_POST["department"]]);\n\necho "Saved successfully";\n?>\n```\nالمهم عند المصحح: `method="post"`، الـ action بيشاور على save_data.php، استخدام PDO، والـ prepared statement بالـ ? بدل ما تحط القيم في النص (SQL injection).' },
    ]);

    add('web-l4', [
        { q: 'Write a program to calculate factorial of a number using for loop in PHP. This program will create a form to get a number from the user, calculate the factorial and print it.',
          a: 'إجابة من عندنا:\n```\n<form method="post">\n  Number: <input type="number" name="n" min="0">\n  <input type="submit" value="Calculate">\n</form>\n\n<?php\nif (isset($_POST["n"])) {\n  $n = (int)$_POST["n"];\n  $fac = 1;\n\n  if ($n < 0) {\n    echo "Undefined for negative numbers";\n  } else {\n    for ($i = 1; $i <= $n; $i++) {\n      $fac = $fac * $i;\n    }\n    echo "Factorial of $n = $fac";\n  }\n}\n?>\n```\nالـ factorial بيبدأ من 1 وبينضرب في كل رقم لحد n. لو بدأنا من 0 هيبقى الناتج صفر دايمًا، ولو الرقم سالب مفيش factorial.' },
        { q: 'Write a PHP function that accepts an input and checks if this number n is prime by checking whether 2, 3, 4, 5, 6, ..., n/2 is a divisor.',
          a: 'إجابة من عندنا:\n```\nfunction isPrime($n) {\n  if ($n < 2) return false;          // 0 و 1 مش prime\n\n  for ($i = 2; $i <= $n / 2; $i++) {\n    if ($n % $i == 0) return false;  // لقينا قاسم\n  }\n  return true;\n}\n\nvar_dump(isPrime(7));  // true\nvar_dump(isPrime(9));  // false\n```\nالفكرة: أي عدد مركّب لازم يكون له قاسم ≤ نصفه (غير نفسه)، فبنقسم على 2 لحد n/2. ممكن نوقف عند `sqrt($n)` وده أسرع، لكن المطلوب في السؤال لحد n/2.' },
    ]);
})();
