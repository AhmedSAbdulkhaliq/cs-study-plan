/* Web Ch07 - Form Handling and Accessing MySQL (Dr. Mostafa Elgendy slides).
   Bilingual lesson: every block carries ar (existing style) and en (exam wording). */
(function () {
    var S = SITE.subjects.filter(function (s) { return s.id === 'web'; })[0];
    if (S) {
        S.chapters.push({
            id: 'c7',
            name: 'Chapter 7: Form Handling and Accessing MySQL',
            note: 'الفصل الجديد في السكوب: الفورمز، GET و POST، و PDO للوصول لـ MySQL من PHP.',
            lessons: [{ id: 'web-l8', title: 'الدرس ٨: الفورمز و MySQL من PHP', sub: 'Forms · GET/POST · PDO · Prepared statements', ready: true }]
        });
    }
    if (LESSONS['web-l7']) LESSONS['web-l7'].next = 'web-l8';

    LESSONS['web-l8'] = {
        subject: 'web', chapter: 'c7', chapterName: 'Chapter 7: Form Handling and Accessing MySQL',
        title: 'الدرس ٨: الفورمز و MySQL من PHP',
        sub: 'Form Handling و Accessing MySQL بـ PDO — سلايدات د. مصطفى الجندي',
        intro: "الفصل ده حلقة الوصل بين اللي عملته في HTML/CSS/PHP والـ database: المستخدم بيكتب في form، الداتا بتروح للسيرفر، PHP بتقراها، وبتتكلم مع MySQL. كل حاجة هنا بتتسأل في الامتحان بصيغة إنجليزي، فالشرح ماشي بالاتنين مع بعض.",
        blocks: [
            { t: 'h', x: '١. الفورم: يعني إيه وليه', en: '1. What a form is and why we need it',
              },
            { t: 'p', x: 'الـ **HTML form** هي الطريقة اللي بتجمع بيها input من المستخدم. الـ input ده غالبًا بيتبعت للسيرفر عشان يتعالج، ومعالجته مش خطوة واحدة: بتعمل الفورم، الداتا بتروح للسيرفر وتتفهم ويتعمل عليها **error checking**، ولو فيه غلط الفورم بتتعرض تاني ومعاها رسالة الخطأ، ولو الداتا سليمة الكود بياخد إجراء زي إنه يحفظها في **database**.',
              en: 'An **HTML form** is used to collect user input. That input is most often sent to a server for processing, and handling it is a multipart process: you create the form, the data is sent to the web server and interpreted with some error checking, if there is any error the form may be redisplayed with an error message, and if the code is satisfied with the accuracy of the input it takes some action such as saving the data to a database.' },

            { t: 'h', x: '٢. أقل فورم شغّال: أربع حاجات لازمين', en: '2. The minimum working form: four required parts' },
            { t: 'p', x: 'أي فورم محتاج: تاج فتح `<form>` وتاج قفل `</form>`، وحقل input واحد على الأقل، و**submission type** بيحدد GET ولا POST، و**destination URL** اللي الداتا هتتبعت له.',
              en: 'Every form needs an opening `<form>` and closing `</form>` tag, one or more input fields, a submission type specifying either a GET or POST method, and the destination URL to which the form data is to be submitted.' },
            { t: 'code', x: '<html>\n  <head><title>Form Test</title></head>\n  <body>\n    <form method="post" action="formtest.php">\n      What is your name?\n      <input type="text" name="name">\n      <input type="submit">\n    </form>\n  </body>\n</html>' },
            { t: 'p', x: 'نفس الفورم ممكن تكتبه من جوه PHP بـ **heredoc** (`<<<_END` ... `_END;`)، وده بيبان في السلايدات كطريقة تانية تولّد بيها HTML من كود PHP.',
              en: 'The same form can be produced from PHP code using a heredoc string (`<<<_END` ... `_END;`), which is how PHP can generate the HTML of the form itself.' },

            { t: 'h', x: '٣. أنواع الـ input اللي بتتسأل', en: '3. Input types you are asked about' },
            { t: 'p', x: 'الـ **text box** هو الأكثر استخدامًا: بياخد نص وأرقام ورموز في سطر واحد. شكله العام: `<input type="text" name="name" size="size" maxlength="length" value="value">`، وخصائصه: **name** (المعرّف اللي الداتا بتتبعت بيه)، **value** (القيمة الابتدائية)، **size** (عرض الصندوق بعدد الحروف)، **maxlength** (أقصى عدد حروف يدخله المستخدم)، و **disabled** (الحقل مش قابل للاستخدام ولا الضغط).',
              en: 'The text box accepts a wide range of alphanumeric text and other characters in a single-line box. Its general format is `<input type="text" name="name" size="size" maxlength="length" value="value">`. Attributes: **name** is the identifier used for sending data through the form element, **value** specifies an initial value, **size** specifies the width of the box in characters, **maxlength** is the maximum number of characters the user may enter, and **disabled** makes the field unusable and un-clickable.' },
            { t: 'ul', items: [
                '**label**: بيعرّف اسم للحقل، ومفيد لقارئ الشاشة وللضغط على مساحة صغيرة زي الـ checkbox. خاصية **for** لازم تساوي **id** بتاع الـ input عشان يتربطوا.',
                '**number**: حقل رقمي، وتقدر تحدده بـ **min** و **max**.',
                '**password**: نفس الشكل بس الحروف بتتخفي (masked).',
                '**email**: بيتحقق من شكل الإيميل، وبعض الموبايلات بتضيف ".com" للكيبورد.',
                '**checkbox**: يختار عنصر أو أكثر؛ القيمة الافتراضية المرسلة "on" إلا لو غيرتها بـ **value**، و **checked** بتخليه متعلم من الأول.',
                '**radio**: يختار عنصر واحد بس من مجموعة؛ كل الأزرار في المجموعة لازم يكون ليها نفس الـ **name** عشان ترجع قيمة واحدة.',
                '**date** و **datetime-local** و **month** و **time**: حقول تاريخ/وقت، وبتظهر date picker حسب دعم المتصفح.',
                '**submit**: زر يبعت بيانات الفورم للـ form-handler، واللي عادةً صفحة PHP بتعالج الداتا.'
            ], enItems: [
                '**label** defines a label for a form element; it helps screen-reader users and users clicking small regions such as checkboxes, and clicking the label text toggles the checkbox. Its **for** attribute must equal the **id** of the input to bind them together.',
                '**number** defines a numeric input field, and **min** / **max** restrict the accepted numbers.',
                '**password** defines a password field where characters are masked.',
                '**email** is used for fields that must contain an email address; some smartphones add ".com" to the keyboard.',
                '**checkbox** lets a user select one or more items; the submitted value is "on" unless changed with the **value** attribute, and **checked** pre-selects it.',
                '**radio** lets a user select only one of a limited number of choices; all buttons in a group must use the same **name** so a single value is returned.',
                '**date**, **datetime-local**, **month** and **time** are date/time inputs; a date picker can show up depending on browser support.',
                '**submit** defines the button that submits the form data to a form-handler, which is typically a PHP page with a script for processing the input.'
            ] },
            { t: 'code', x: '<form method="post" action="login.php">\n  <label for="username">Username:</label><br>\n  <input type="text" id="username" name="username"><br>\n  <label for="pwd">Password:</label><br>\n  <input type="password" id="pwd" name="pwd">\n  <input type="submit" value="Submit">\n</form>' },

            { t: 'h', x: '٤. GET و POST: الفرق اللي بيتسأل دايمًا', en: '4. GET vs POST: the comparison that is always asked' },
            { t: 'p', x: 'لما تضغط submit، الداتا بتروح للسيرفر بـ **GET** أو **POST**. الـ POST بيبعت محتوى الفورم في **body** الطلب (مش ظاهر للمستخدم)، والـ GET بيبعت الحقول في الـ **URL** على شكل `name=value` مفصولة بـ `&` زي `process.php?name=trevor&number=345`، وده ظاهر لأي حد.',
              en: 'When you enter form data and click submit, the data is sent to the web server using GET or POST. POST sends all contents of a form with hidden headers, so it is not easily visible to users. GET sends all form input in the requested URL using name=value pairs separated by ampersands, for example `process.php?name=trevor&number=345`, which is visible in the browser URL.' },
            { t: 'table', head: ['المقارنة', 'GET', 'POST'],
              rows: [
                  ['الظهور', 'الحقول والقيم ظاهرة في الـ URL', 'مخفية في body الطلب'],
                  ['الحجم', 'محدود، حوالي ٢٠٠٠ حرف', 'مفيش حد للحجم'],
                  ['الاستخدام', 'داتا غير حساسة', 'داتا حساسة ورفع ملفات'],
                  ['إمكانيات', 'روابط قابلة للمشاركة والحفظ', 'يدعم وظائف متقدمة زي upload الملفات']
              ],
              enHead: ['Comparison', 'GET', 'POST'],
              enRows: [
                  ['Visibility', 'All variable names and values are displayed in the URL', 'Names and values are embedded within the body of the HTTP request'],
                  ['Size limit', 'Limited to about 2000 characters', 'No limits on the amount of information'],
                  ['Use for', 'Sending non-sensitive data', 'Sensitive data and file uploads'],
                  ['Capabilities', 'Shareable and bookmarkable URLs', 'Supports advanced functionality such as uploading files to the server']
              ] },

            { t: 'h', x: '٥. الداتا بتوصل PHP إزاي', en: '5. How the data reaches PHP' },
            { t: 'p', x: 'كل قيم الفورم بتتحط في **array**. لو الفورم فيه حقل اسمه `txtName` واتبعت بـ POST وصفحة `process.php` هي اللي بتعالجه، تقرا القيمة بـ `$_POST["txtName"]`، ولو GET بـ `$_GET["txtName"]`.',
              en: 'All form values are placed into an array. If a form contains one input text called "txtName" and is submitted using the post method, invoking process.php, that script can access the form data with `$_POST["txtName"]`, and with `$_GET["txtName"]` for the GET method.' },
            { t: 'code', x: '<html>\n  <head><title>Form Test</title></head>\n  <body>\n    <h1><?php echo $_POST["message"]; ?></h1>\n  </body>\n</html>' },
            { t: 'p', x: 'مثال الامتحان الشهير: فورم فيه `message` وبيروح لـ `show.php`، والـ `show.php` بيطبع الرسالة بـ `echo $_POST["message"]`. ونفس الفكرة في صفحة تسجيل فيها `email` و `psw` و `psw-repeat`، والـ `show.php` بيطبعهم بـ `$_POST["email"]` و `$_POST["psw"]`.',
              en: 'The standard exam example: a form with one field named message posting to show.php, and show.php prints it with `echo $_POST["message"]`. The same pattern in a registration page with email, psw and psw-repeat fields, where show.php prints them using `$_POST["email"]` and `$_POST["psw"]`.' },

            { t: 'h', x: '٦. الوصول لـ MySQL من PHP: ست خطوات', en: '6. Accessing MySQL from PHP: six steps' },
            { t: 'ol', items: [
                'اتصل بـ MySQL واختار الـ database اللي هتشتغل عليها.',
                'جهّز نص الـ **query**.',
                'نفّذ الـ query.',
                'استلم النتيجة واطبعها في صفحة الويب.',
                'كرر الخطوات ٢ إلى ٤ لحد ما تجيب كل الداتا اللي محتاجها.',
                'اقفل الاتصال بـ MySQL.'
            ], enItems: [
                'Connect to MySQL and select the database to use.',
                'Prepare a query string.',
                'Perform the query.',
                'Retrieve the results and output them to a web page.',
                'Repeat steps 2 to 4 until all desired data has been retrieved.',
                'Disconnect from MySQL.'
            ] },

            { t: 'h', x: '٧. الاتصال بـ PDO', en: '7. Connecting with PDO' },
            { t: 'p', x: '**PDO** هو **database access abstraction layer**: بيديك واجهة واحدة تتعامل بيها مع قواعد بيانات مختلفة. ميزته في **security** (prepared statements)، و **usability** (دوال مساعدة كتير)، و **reusability** (نفس الـ API من SQLite لأوراكل).',
              en: 'PDO is a database access abstraction layer that offers a unified interface to access many different databases. Its benefits are security (usable prepared statements), usability (many helper functions that automate routine operations) and reusability (a unified API to access a multitude of databases, from SQLite to Oracle).' },
            { t: 'code', x: '<?php // connect.php\n$host = "127.0.0.1";\n$db   = "college";\n$user = "root";\n$pass = "";\n$charset = "utf8mb4";\n$dsn = "mysql:host=$host;dbname=$db;charset=$charset";\n$options = [\n  PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,\n  PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,\n  PDO::ATTR_EMULATE_PREPARES   => false,\n];\n?>' },
            { t: 'note', tone: 'info', title: 'الثلاث خيارات دول بيتسألوا', x: '`PDO::ATTR_ERRMODE` لازم دايمًا `PDO::ERRMODE_EXCEPTION` عشان PDO يرمي **exception** كل ما query تفشل، فمش تحتاج تجيب الغلط بنفسك بعد كل query. و `PDO::ATTR_EMULATE_PREPARES` بيقول PDO يستخدم emulation ولا لأ، والأفضل تقفلها. و `PDO::ATTR_DEFAULT_FETCH_MODE` للراحة، وأشهر قيمة `PDO::FETCH_ASSOC` اللي بترجع الصف كـ **associative array**.',
              enTitle: 'These three options are exam material',
              en: '`PDO::ATTR_ERRMODE` should always be set to `PDO::ERRMODE_EXCEPTION`; it tells PDO to throw an exception every time a query fails, so you do not have to get the error manually after every query. `PDO::ATTR_EMULATE_PREPARES` tells PDO whether to use an emulation mode or not, and it is better to turn it off. `PDO::ATTR_DEFAULT_FETCH_MODE` is used simply for convenience; the most popular value is `PDO::FETCH_ASSOC`, which makes PDO fetch the resulting row as an associative array.' },
            { t: 'code', x: '<?php // login.php\nrequire_once "connect.php";\ntry {\n  $pdo = new PDO($dsn, $user, $pass, $options);\n} catch (PDOException $e) {\n  throw new PDOException($e->getMessage(), (int)$e->getCode());\n}\n?>' },
            { t: 'p', x: 'لاحظ إن `connect.php` بيتضمن في أي ملف PHP بـ `require_once`، والاتصال نفسه جوه `try/catch` عشان لو فشل يطلع **PDOException** برسالة واضحة.',
              en: 'The saved connect.php file is included in any PHP file with the `require_once` statement, and the connection is wrapped in try/catch so that a failure raises a PDOException with a clear message.' },

            { t: 'h', x: '٨. تنفيذ query وقراءة النتيجة', en: '8. Executing a query and fetching the result' },
            { t: 'p', x: 'بتحط نص الـ query في متغير، وتبعته لـ `query()` بتاع الـ `$pdo`، والنتيجة بتتحط في `$result`. بعد كده بتسحب صف صف بـ **fetch**، وكل مرة بترجع الصف التالي.',
              en: 'The query string is assigned to a variable and passed to the query method of the $pdo object, which returns a result placed in $result. You then extract the data one item at a time using the fetch method, which returns the next row on each call.' },
            { t: 'code', x: '<?php\n$query = "SELECT * FROM student";\n$result = $pdo->query($query);\nwhile ($row = $result->fetch()) {\n  echo "ID: $row[id]<br>";\n  echo "Name: $row[name]<br>";\n  echo "Section: $row[section]<br>";\n}\n$pdo = null;\n?>' },
            { t: 'ul', items: [
                '**PDO::FETCH_ASSOC**: الصف التالي كـ array مفهرسة بأسماء الأعمدة.',
                '**PDO::FETCH_BOTH** (الافتراضي): مفهرسة بالاسم والرقم مع بعض.',
                '**PDO::FETCH_OBJ**: object مجهول، وأسماء الأعمدة بتبقى properties.',
                '**PDO::FETCH_NUM**: array مفهرسة برقم العمود.'
            ], enItems: [
                '**PDO::FETCH_ASSOC** returns the next row as an array indexed by column name.',
                '**PDO::FETCH_BOTH** (the default) returns the next row as an array indexed by both column name and number.',
                '**PDO::FETCH_OBJ** returns the next row as an anonymous object with column names as properties.',
                '**PDO::FETCH_NUM** returns an array indexed by column number.'
            ] },

            { t: 'h', x: '٩. الإدخال والتعديل والحذف والبحث بـ prepared statements', en: '9. Insert, update, delete and search with prepared statements' },
            { t: 'p', x: 'القاعدة في العملي: بتعمل `prepare` للـ SQL وبتحط **placeholders** زي `:id`، بعدها `bindParam` لكل قيمة (بتحدد النوع، ولو رقم بنستخدم `PDO::PARAM_STR` عادي)، وفي الآخر `execute()`. الطريقة دي هي اللي بتمنع **SQL injection**.',
              en: 'The practical rule: prepare the SQL with named placeholders such as :id, bind each value with bindParam (specifying the type, and using PDO::PARAM_STR even for a number), and finally call execute(). This is what prevents SQL injection.' },
            { t: 'code', x: '<?php\n$sql = "INSERT INTO student (id, name, address, mobile, section, email)\n        VALUES (:id, :name, :address, :mobile, :section, :email)";\n$stmt = $pdo->prepare($sql);\n$stmt->bindParam(":id",      $_POST["sid"],     PDO::PARAM_STR);\n$stmt->bindParam(":name",    $_POST["sname"],   PDO::PARAM_STR);\n$stmt->bindParam(":address", $_POST["address"], PDO::PARAM_STR);\n$stmt->execute();\necho "New record created successfully";\n$pdo = null;\n?>' },
            { t: 'code', x: '<?php // UPDATE\n$sql = "UPDATE student SET name = :name, address = :address\n        WHERE id = :id";\n$stmt = $pdo->prepare($sql);\n$stmt->bindParam(":id",   $_POST["sid"],   PDO::PARAM_STR);\n$stmt->bindParam(":name", $_POST["sname"], PDO::PARAM_STR);\n$stmt->execute();\n\n// DELETE\n$sql = "DELETE FROM student WHERE id = :id";\n$stmt = $pdo->prepare($sql);\n$stmt->bindParam(":id", $_POST["sid"], PDO::PARAM_STR);\n$stmt->execute();\n\n// SEARCH\n$sql = "SELECT * FROM student WHERE section = :section";\n$stmt = $pdo->prepare($sql);\n$stmt->bindParam(":section", $_POST["section"], PDO::PARAM_STR);\n$stmt->execute();\nwhile ($row = $stmt->fetch()) { echo "Name: $row[name]<br>"; }\n?>' },
            { t: 'p', x: 'لو الجدول فيه **auto_increment** وعايز تعرف الرقم اللي الـ database ولّدته بعد الـ INSERT، بتستخدم `$pdo->lastInsertId()` بعد `execute()` مباشرة.',
              en: 'When the table has an auto_increment field and you need the value the database created as soon as the row is inserted, call `$pdo->lastInsertId()` right after `$stmt->execute()`.' },

            { t: 'note', tone: 'warn', title: 'أخطاء بتتكرر في الامتحان', x: '١) `bindParam` بياخد **variable** مش قيمة، والترتيب: prepare ثم bind ثم execute. ٢) `$_POST` بحروف كبيرة. ٣) `action` هو اللي بيحدد الصفحة، و `method` هو اللي بيحدد GET/POST. ٤) الـ radio كلها نفس الـ name، والـ checkbox القيمة الافتراضية "on". ٥) لو الـ query فشلت و `ERRMODE_EXCEPTION` متظبطة، هتطلع exception مش رسالة صامتة.',
              enTitle: 'Mistakes that repeat in exams',
              en: '1) bindParam takes a variable, not a value, and the order is prepare, then bind, then execute. 2) $_POST is written in upper case. 3) The action attribute names the page, and the method attribute chooses GET or POST. 4) Radio buttons in one group share the same name, and a checkbox submits "on" by default. 5) With ERRMODE_EXCEPTION set, a failed query throws an exception instead of failing silently.' }
        ],
        questions: [
            { q: 'اذكر الأربع مكونات الأساسية اللي لازم تكون في أي فورم HTML.',
              a: 'تاج `<form>` فتح وقفل، وحقل input واحد على الأقل، و submission type بيحدد GET أو POST، و destination URL اللي الداتا هتتبعت له.',
              qe: 'List the four basic parts that every HTML form must have.',
              ae: 'An opening and closing form tag, one or more input fields, a submission type specifying either a GET or POST method, and the destination URL to which the form data is submitted.' },
            { q: 'إيه الفرق بين GET و POST من ناحية الظهور والحجم؟',
              a: 'الـ GET بيبعت الحقول في الـ URL فبتكون ظاهرة للكل ومحدودة بحوالي ٢٠٠٠ حرف، والـ POST بيبعتها في body الطلب فمش ظاهرة ومفيش حد للحجم وبتدعم رفع الملفات.',
              qe: 'What is the difference between GET and POST in terms of visibility and size?',
              ae: 'GET sends the form input in the URL as name=value pairs separated by ampersands, so it is visible to everyone and limited to about 2000 characters. POST sends the values inside the body of the HTTP request, so they are invisible to others, with no size limit, and it supports advanced functionality such as uploading files.' },
            { q: 'إزاي PHP تقرا قيمة حقل اسمه txtName اتبعت بـ POST؟ وبـ GET؟',
              a: 'بـ POST: `$_POST["txtName"]`. وبـ GET: `$_GET["txtName"]`.',
              qe: 'How does PHP read a form field called txtName submitted with POST, and with GET?',
              ae: 'With POST you use `$_POST["txtName"]`, and with GET you use `$_GET["txtName"]`; all form values are placed into an array.' },
            { q: 'اذكر خطوات استخدام MySQL من PHP بالترتيب.',
              a: 'اتصال واختيار الـ database، تجهيز نص الـ query، تنفيذها، استلام النتائج وطبعها، تكرار ٢-٤ لحد ما الداتا تخلص، وقفل الاتصال.',
              qe: 'State the steps of using MySQL from PHP in order.',
              ae: 'Connect to MySQL and select the database, prepare a query string, perform the query, retrieve the results and output them to a web page, repeat the previous steps until all desired data is retrieved, then disconnect from MySQL.' },
            { q: 'ليه بنحط `PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION`؟',
              a: 'عشان PDO يرمي exception كل ما query تفشل، فمش محتاج تفحص الغلط بإيدك بعد كل query.',
              qe: 'Why do we set `PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION`?',
              ae: 'It tells PDO to throw an exception every time a query fails, so you do not have to get the error manually after every query.' },
            { q: 'إيه فايدة `PDO::ATTR_DEFAULT_FETCH_MODE` وأشهر قيمة ليه؟',
              a: 'للراحة في طريقة إرجاع الصفوف، وأشهر قيمة `PDO::FETCH_ASSOC` اللي بترجع الصف associative array بأسماء الأعمدة.',
              qe: 'What is `PDO::ATTR_DEFAULT_FETCH_MODE` for, and which value is the most popular?',
              ae: 'It is used simply for convenience in how rows are returned. The most popular fetch mode is PDO::FETCH_ASSOC, which makes PDO fetch the resulting row as an associative array indexed by column name.' },
            { q: 'اكتب ترتيب الخطوات الصح لإدخال صف بـ prepared statement، وإيه اللي بيمنع SQL injection؟',
              a: '`prepare` للـ SQL بـ placeholders زي `:id`، بعدها `bindParam` لكل قيمة مع تحديد النوع، بعدها `execute()`. الـ prepared statements بتمنع SQL injection لأن القيم بتتبعت كـ parameters مش كجزء من نص الـ SQL.',
              qe: 'Write the correct order for inserting a row with a prepared statement, and say what prevents SQL injection.',
              ae: 'Prepare the SQL with named placeholders such as :id, bind each value with bindParam while specifying the type, then call execute(). Prepared statements prevent SQL injection because the values are sent as bound parameters instead of being concatenated into the SQL string.' },
            { q: 'إزاي تجيب قيمة الـ auto_increment بعد الإدخال؟',
              a: 'بعد `$stmt->execute()` بتنادي `$pdo->lastInsertId()` وترجع الرقم اللي الـ database ولّدته.',
              qe: 'How do you get the auto_increment value right after an insert?',
              ae: 'After execute(), call `$pdo->lastInsertId()`, which returns the value the database generated for the new primary key.' }
        ],
        introEn: "This chapter is the link between the HTML, CSS and PHP you have already done and the database: the user types into a form, the data goes to the server, PHP reads it, and PHP talks to MySQL. Everything here is examined in English, so the explanation runs in both languages together.",
        sources: 'سلايدات د. مصطفى الجندي — Web Programming, Chapter 07: Form Handling and Accessing MySQL.'
    };
})();
