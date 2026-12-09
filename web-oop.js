/* Web lesson 6: PHP object oriented programming (Dr. Mostafa, Ch5). */
(function () {
    var ws = SITE.subjects.filter(function (s) { return s.id === 'web'; })[0];
    if (!ws) return;
    var ids = ws.chapters.map(function (c) { return c.id; });
    if (ids.indexOf('c5') < 0) {
        ws.chapters.push({ id: 'c5', name: 'Chapter 5: PHP Object Oriented Programming', lessons: [
            { id: 'web-l6', title: 'الدرس ٦: البرمجة الكائنية في PHP', sub: 'Class و Object و Inheritance', ready: true }
        ] });
    }

    LESSONS['web-l6'] = {
        subject: 'web', chapter: 'c5', chapterName: 'Chapter 5: PHP Object Oriented Programming',
        title: 'الدرس ٦: البرمجة الكائنية في PHP',
        sub: 'Web · Ch5 (د. مصطفى)',
        intro: 'الشابتر ده بيفسّر OOP في PHP: الكلاس والكائن، الخصائص والدوال، الـ scope، الـ constructor، الـ static، والـ encapsulation والوراثة. ده اللي بيخلي المشروع الكبير منظم بدل ما يبقى شوية دوال متكررة.',
        blocks: [
            { t: 'h', x: 'ليه OOP؟' },
            { t: 'ul', items: [
                'OOP من أشهر أنماط البرمجة، وقايم على فكرة **objects** و **classes**.',
                'بيخلي التطبيق الكبير مقسّم لهيكل أبسط وأسهل في الصيانة.',
                'أكتر ديناميكية، والكود أنضف وأقرب للحياة الحقيقية.'
            ] },
            { t: 'h', x: 'Class و Object' },
            { t: 'p', x: '**الكلاس** زي مخطط البيت على الورق: بيحدد الشكل والعلاقة بين الأجزاء. و**الكائن (object)** هو البيت اللي اتبنى فعلاً من المخطط ده. يعني الكلاس قالب بيوصف الحالة (data fields) والسلوك (methods)، والكائن نسخة (instance) من الكلاس، وليه حالته الخاصة به.' },
            { t: 'p', x: 'مثال الدكتور: كلاس `Circle` فيه data field اسمه `radius` ودالة `getArea()`. وتقدر تعمل منه أكتر من كائن، كل واحد بنصف قطر مختلف (10 و 25 و 125) وكل واحد بيحسب مساحته لوحده.' },
            { t: 'h', x: 'تعريف كلاس' },
            { t: 'p', x: 'بتعرّف الكلاس بكلمة `class`، وجواه: اسم الكلاس، الخصائص (properties)، والدوال (methods). وتقدر تحط تعريف الكلاس في أي مكان في الملف، قبل أو بعد الكود اللي بيستخدمه.' },
            { t: 'code', x: '<?php\nclass Circle\n{\n    public $radius;\n\n    function getArea()\n    {\n        return $this->radius * $this->radius * 3.14;\n    }\n}\n\n$c = new Circle;\n$c->radius = 10;\necho $c->getArea();   // 314\n?>' },
            { t: 'note', tone: 'tip', title: 'خد بالك', x: 'في السلايد الدالة مكتوبة `return $radius * $radius * 3.14` من غير `$this->`، وده مش هيشتغل لأن المتغير جوه الدالة مش معرّف. الصح `$this->radius`، وده اللي في الكود فوق.' },
            { t: 'h', x: 'الخصائص والقيم الافتراضية' },
            { t: 'p', x: 'لما تعرّف خاصية جوه الكلاس تقدر تدّيها قيمة افتراضية، بشرط إن القيمة دي تكون **ثابتة** ومش نتيجة دالة أو تعبير حسابي.' },
            { t: 'code', x: '<?php\nclass Test\n{\n    public $name = "Paul Smith";   // صح\n    public $age = 42;              // صح\n    public $time = time();         // غلط - بيكلم دالة\n    public $score = $level * 2;    // غلط - تعبير\n}\n?>' },
            { t: 'h', x: 'الثوابت جوه الكلاس' },
            { t: 'p', x: 'الثابت قيمة مش بتتغير طول عمر الكائن، وبتتعرّف بـ `const NAME = "VALUE";`، وبتتنادى من بره الكلاس بـ `ClassName::NAME`.' },
            { t: 'code', x: '<?php\nclass math_functions\n{\n    const PI = "3.14159265";\n    const E = "2.7182818284";\n    const EULER = "0.5772156649";\n}\n\necho math_functions::PI;   // 3.14159265\n?>' },
            { t: 'h', x: 'الدوال والـ Scope' },
            { t: 'p', x: 'الدوال جوه الكلاس نفس صيغة الدوال العادية، الفرق إن قبلها بيتكتب scope descriptor. و PHP فيها تلات كلمات للتحكم في نطاق الوصول:' },
            { t: 'table', head: ['Scope', 'مين يقدر يوصل'], rows: [
                ['public', 'من أي مكان، حتى من بره الكلاس ومن كلاس تاني'],
                ['protected', 'من دوال الكلاس نفسه ومن الكلاسات الوريثة (subclasses) بس'],
                ['private', 'من دوال نفس الكلاس بس، مش من الوريثة']
            ] },
            { t: 'code', x: '<?php\npublic function calculateSalary()\n{\n    return $this->wage * $this->hours;\n}\n?>' },
            { t: 'h', x: 'إنشاء كائن واستخدامه' },
            { t: 'p', x: 'بكلمة `new`، وتنادي الخصائص والدوال بـ `->`. كل كائن ليه قيمته المستقلة، فلو غيّرت عمر كائن مش بيتغير عمر التاني.' },
            { t: 'code', x: '<?php\nclass Person\n{\n    public $age = 28;\n\n    public function setAge($newage)\n    {\n        $this->age = $newage;\n    }\n\n    public function getAge()\n    {\n        return $this->age . "<br />";\n    }\n}\n\n$p1 = new Person;\n$p2 = new Person;\n\necho $p1->getAge();   // 28\necho $p2->getAge();   // 28\n\n$p1->setAge(18);\n$p2->setAge(25);\n\necho $p1->getAge();   // 18\necho $p2->getAge();   // 25\n?>' },
            { t: 'code', x: '<?php\nclass User\n{\n    public $name, $password;\n\n    function save_user()\n    {\n        echo "Save User code";\n    }\n}\n\n$object = new User;\nprint_r($object); echo "<br>";\n\n$object->name = "Joe";\n$object->password = "mypass";\nprint_r($object); echo "<br>";\n\n$object->save_user();\n?>' },
            { t: 'note', tone: '', title: 'print_r', x: '`print_r` بتطبع محتوى الكائن بالخصائص وقيمها، وهي أسرع طريقة تتأكد إن القيم اتخزنت صح.' },
            { t: 'h', x: 'الكائن بيتنقل بالـ reference (و clone)' },
            { t: 'p', x: 'لما تنقل كائن لمتغير تاني، الاتنين بيشاوروا على نفس الكائن، فأي تغيير في واحد بيظهر في التاني. لو عايز نسخة مستقلة استخدم `clone`.' },
            { t: 'code', x: '<?php\n$object1 = new User();\n$object1->name = "Alice";\n\n$object2 = $object1;        // نفس الكائن\n$object2->name = "Amy";\necho $object1->name;        // Amy  (اتغيرت!)\n\n$object3 = clone $object1;  // نسخة جديدة\n$object3->name = "Sara";\necho $object1->name;        // Amy  (مش اتغيرت)\n?>' },
            { t: 'h', x: 'الـ Constructor والـ Destructor' },
            { t: 'p', x: 'الـ `__construct` دالة خاصة بتتنفذ أول ما تعمل كائن، وبتاخد القيم اللي بتبعتلها مع `new`. والـ `__destruct` بتتنفذ لما السكربت يوصل لآخره، وبتستخدم في التنظيف زي قفل اتصال بقاعدة بيانات.' },
            { t: 'code', x: '<?php\nclass Person\n{\n    public $age;\n\n    public function __construct($age)\n    {\n        $this->age = $age;\n    }\n\n    public function setAge($newage)\n    {\n        $this->age = $newage;\n    }\n\n    public function getAge()\n    {\n        return $this->age . "<br />";\n    }\n}\n\n$p = new Person(20);\necho $p->getAge();   // 20\n?>' },
            { t: 'h', x: 'الـ Static Members و self مقابل this' },
            { t: 'p', x: 'العضو الـ static بيتشارك بين كل الكائنات ومش بيتبع كائن معين، زي عدّاد الزوار: لو خليته static بيفضل يزيد ومش بيرجع صفر مع كل كائن جديد.' },
            { t: 'ul', items: [
                '`self` بتشاور على الكلاس نفسه، وبتوصل للأعضاء الـ static.',
                '`this` بتشاور على الكائن الحالي، وبتوصل للأعضاء غير الـ static.'
            ] },
            { t: 'code', x: '<?php\nclass Visitor\n{\n    private static $visitors = 0;\n\n    function __construct()\n    {\n        self::$visitors++;\n    }\n\n    static function getVisitors()\n    {\n        return self::$visitors;\n    }\n}\n\n$v1 = new Visitor();\necho Visitor::getVisitors() . "<br />";   // 1\n\n$v2 = new Visitor();\necho Visitor::getVisitors() . "<br />";   // 2\n?>' },
            { t: 'h', x: 'الـ Encapsulation و getters/setters' },
            { t: 'p', x: 'الـ encapsulation معناها إنك تلف البيانات والدوال في وحدة واحدة، وتخلي الكلاس يغيّر تنفيذه الداخلي من غير ما يأثر على باقي النظام، والبيانات تفضل محمية من العبث. الطريقة العملية: تخلي الخاصية `private` وتوصلها بدوال `get` و `set` (accessors و mutators).' },
            { t: 'code', x: '<?php\nclass Staff\n{\n    private $name;\n\n    // getter\n    public function getName()\n    {\n        return $this->name;\n    }\n\n    // setter\n    public function setName($name)\n    {\n        $this->name = $name;\n    }\n}\n\n$s = new Staff;\n$s->setName("Ahmed");\necho $s->getName();     // Ahmed\n// $s->name = "x";      // خطأ: خاصية private\n?>' },
            { t: 'h', x: 'الوراثة (Inheritance)' },
            { t: 'p', x: 'الكلاس الابن بيمتد من الأب بكلمة `extends`، وبيرث كل الخصائص والدوال الـ public والـ protected، وممكن يضيف حاجته. و PHP **مش بتنادي** constructor الأب أوتوماتيك، لازم تناديها بنفسك بـ `parent::__construct()`.' },
            { t: 'code', x: '<?php\nclass Employee\n{\n    protected $name;\n    protected $title;\n\n    function __construct()\n    {\n        echo "Employee constructor called! <br/>";\n    }\n}\n\nclass Manager extends Employee\n{\n    function __construct()\n    {\n        parent::__construct();\n        echo "Manager constructor called! <br/>";\n    }\n}\n\n$employee = new Manager();\n// Employee constructor called!\n// Manager constructor called!\n?>' },
            { t: 'code', x: '<?php\nclass Fruit\n{\n    public $name;\n    public $color;\n\n    public function __construct($name, $color)\n    {\n        $this->name = $name;\n        $this->color = $color;\n    }\n\n    public function intro()\n    {\n        echo "The fruit is {$this->name} and the color is {$this->color}.<br/>";\n    }\n}\n\nclass Strawberry extends Fruit\n{\n    public $weight;\n\n    public function __construct($name, $color, $weight)\n    {\n        $this->name = $name;\n        $this->color = $color;\n        $this->weight = $weight;\n    }\n\n    // overriding: نفس اسم دالة الأب\n    public function intro()\n    {\n        echo "The fruit is {$this->name}, the color is {$this->color}, and the weight is {$this->weight} gram.";\n    }\n}\n\n$strawberry = new Strawberry("Strawberry", "red", 50);\n$strawberry->intro();\n// The fruit is Strawberry, the color is red, and the weight is 50 gram.\n?>' },
            { t: 'p', x: 'الدالة الموروثة ممكن تتكتب تاني في الابن (**overriding**)، وكلمة `final` بتمنع الوراثة من الكلاس أو تمنع إعادة كتابة الدالة.' },
            { t: 'h', x: 'حاجات OOP مش موجودة في PHP' },
            { t: 'ul', items: [
                '**Method overloading**: مش مدعوم (مش ممكن دالتين بنفس الاسم بمعاملات مختلفة).',
                '**Operator overloading**: مش مدعوم.',
                '**Multiple inheritance**: مش مدعوم، لكن ينفع تعمل implements لأكتر من interface.'
            ] },
            { t: 'note', tone: 'tip', title: 'إزاي تجرب', x: 'حط الكود في ملف `.php` جوه `htdocs` في XAMPP وشغّل `http://localhost/اسم-الملف.php`. أي خطأ في الـ scope أو `$this` بيظهر كـ fatal error في نفس الصفحة.' }
        ],
        practical: [
            { t: 'h', x: 'تمرين عملي' },
            { t: 'p', x: 'اعمل كلاس `Book` فيه خصائص `private` للعنوان والسعر، و constructor بياخدهم، و getters و setters، ودالة `printInfo()` بتطبع العنوان والسعر. وبعدين اعمل كلاس `EBook extends Book` بيضيف خاصية `size` ويعدّل `printInfo()` تطبع الحجم كمان.' },
            { t: 'code', x: '<?php\nclass Book\n{\n    private $title;\n    private $price;\n\n    public function __construct($title, $price)\n    {\n        $this->title = $title;\n        $this->price = $price;\n    }\n\n    public function getTitle() { return $this->title; }\n    public function getPrice() { return $this->price; }\n    public function setPrice($p) { $this->price = $p; }\n\n    public function printInfo()\n    {\n        echo "Title: {$this->title} - Price: {$this->price}<br/>";\n    }\n}\n\nclass EBook extends Book\n{\n    private $size;\n\n    public function __construct($title, $price, $size)\n    {\n        parent::__construct($title, $price);\n        $this->size = $size;\n    }\n\n    public function printInfo()\n    {\n        parent::printInfo();\n        echo "Size: {$this->size} MB<br/>";\n    }\n}\n\n$b = new Book("PHP Basics", 100);\n$b->printInfo();\n\n$e = new EBook("PHP OOP", 150, 12);\n$e->printInfo();\n?>' }
        ],
        questions: [
            { q: 'إيه الفرق بين class و object؟', a: 'الكلاس قالب/مخطط بيوصف الخصائص والدوال، والكائن نسخة فعلية متولدة من القالب وليه قيم خاصة بيه.' },
            { q: 'إيه الفرق بين public و protected و private؟', a: 'public من أي مكان، protected من الكلاس والكلاسات الوريثة، private من نفس الكلاس بس.' },
            { q: 'لو نقلت كائن لمتغير تاني وعدّلت فيه، الكائن الأصلي بيتأثر؟', a: 'أيوه، لأن الكائن بيتنقل بالـ reference فالاتنين بيشاوروا على نفس الكائن. لو عايز نسخة مستقلة استخدم clone.' },
            { q: 'إيه وظيفة __construct و __destruct؟', a: 'الـ constructor بيتنفذ وقت إنشاء الكائن وبيستقبل القيم من new، والـ destructor بيتنفذ لما السكربت يخلص وبيستخدم في التنظيف زي قفل اتصال قاعدة البيانات.' },
            { q: 'إمتى تستخدم self وإمتى this؟', a: 'self للكلاس نفسه والأعضاء الـ static، و this للكائن الحالي والأعضاء غير الـ static.' },
            { q: 'الكلاس الابن بينادي constructor الأب أوتوماتيك في PHP؟', a: 'لأ، لازم تناديها بنفسك بـ parent::__construct() جوه constructor الابن.' },
            { q: 'إيه فايدة الـ getters والـ setters؟', a: 'بيخلوا الخصائص private والوصول ليها من خلال دوال، فتقدر تتحقق من القيم وتحمي البيانات وتغيّر التنفيذ الداخلي من غير ما تأثر على باقي الكود.' }
        ],
        sources: 'المصدر: Web Programming - Chapter 5: Object Oriented Programming (د. مصطفى الجندي).',
        prev: 'web-l5'
    };

    if (LESSONS['web-l5']) { LESSONS['web-l5'].next = 'web-l6'; }
})();
