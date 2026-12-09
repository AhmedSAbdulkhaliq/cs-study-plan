/* Web section rebuilt from Dr. Mostafa Elgendy's chapters (Drive: Web > Chapters > Dr:Mostafa). */
(function () {
    var ws = SITE.subjects.filter(function (s) { return s.id === 'web'; })[0];
    if (!ws) return;

    ws.note = 'سلايدات د. مصطفى الجندي · Ch1–Ch6';
    ws.chapters = [
        { id: 'c1', name: 'Chapter 1: Introduction to Web Programming & HTML', lessons: [{ id: 'web-l1', title: 'الدرس ١: مقدمة الويب و HTML', sub: 'Internet و HTTP و التاجز', ready: true }] },
        { id: 'c2', name: 'Chapter 2: Introduction to CSS', lessons: [{ id: 'web-l2', title: 'الدرس ٢: مقدمة CSS', sub: 'Selectors و Box Model', ready: true }] }
    ];
    ['web-c1', 'web-c2', 'web-c3', 'web-c4', 'web-c5', 'web-c6'].forEach(function (id) { delete LESSONS[id]; });

    LESSONS['web-l1'] = {
        subject: 'web', chapter: 'c1', chapterName: 'Chapter 1: Introduction to Web Programming & HTML',
        title: 'الدرس ١: مقدمة الويب و HTML',
        sub: 'Web · Ch1 (د. مصطفى)',
        intro: 'الشابتر ده بيبدأ من الصفر: يعني إيه إنترنت وويب، مين بيطلب ومين بيرد، إزاي الصفحة بتوصلك، وبعدها HTML اللي بتكتب بيه الصفحة نفسها. الشرح كله على سلايدات د. مصطفى الجندي.',
        blocks: [
            { t: 'h', x: 'الإنترنت والويب' },
            { t: 'p', x: 'الإنترنت شبكة عالمية من مليارات الأجهزة بتبادلها بيانات ببروتوكول اسمه **HTTP** (HyperText Transfer Protocol). فوق الشبكة دي اتعملت لغة اسمها **HTML** بتوصف شكل الصفحة، وبعدها اتعمل أول **browser** وأول **web server** يخدموا الصفحات دي.' },
            { t: 'ul', items: [
                '**Web Browser**: البرنامج اللي بيطلب الصفحات من السيرفر ويعرضها (Chrome و Firefox و Safari و Edge و Opera).',
                '**Web Server**: برنامج بيسمع الطلبات ويرد بمحتوى HTTP. أشهر مثال **Apache**، وأصله بيخدم محتوى ثابت (static) وبعدها بيتضافله plugins تدعم PHP و Perl و ASP و JSP.',
                '**Application Server**: بيئة تشغيل تطبيقات كاملة، مش HTTP بس، وبتوفر خدمات زي connection pooling والـ messaging. أمثلة: GlassFish و WebSphere.'
            ] },
            { t: 'h', x: 'HTTP والـ URL' },
            { t: 'p', x: 'الـ HTTP مجموعة أوامر بيفهمها السيرفر وبيبعتها المتصفح. أهمهم: **GET** (تنزيل صفحة)، **POST** (إرسال بيانات فورم)، **PUT** (رفع).' },
            { t: 'p', x: 'الـ **URL** هو عنوان المستند على الموقع، زي `http://dept.ju.edu/cs/index.html`. لما تكتبه المتصفح بيعمل أربع خطوات: يسأل **DNS** عن IP بتاع الدومين، يتصل بالـ IP على البورت ٨٠، يطلب من السيرفر `GET /cs/index.html`، ويعرض الصفحة.' },
            { t: 'h', x: 'Static و Dynamic' },
            { t: 'ul', items: [
                '**Static page**: نفس المحتوى لكل الناس، ملف HTML جاهز على السيرفر.',
                '**Dynamic page**: نفس الرابط بيرجّع نتيجة مختلفة حسب مين طالبها، والسيرفر بيشغل برنامج (PHP أو JSP أو Servlet) يبني الصفحة قبل ما يبعتها.',
                '**Full stack developer**: بيعرف يبرمج المتصفح (JavaScript و React)، والسيرفر (PHP أو Node)، وقاعدة البيانات (SQL).'
            ] },
            { t: 'h', x: 'أول صفحة HTML' },
            { t: 'p', x: 'الـ HTML بتوصف **بنية** الصفحة، مش شكلها. كل عنصر ليه start tag ومحتوى و end tag: `<element> content </element>، وبتتحفظ بامتداد `.html`.' },
            { t: 'code', x: '<!DOCTYPE html>\n<html>\n  <head>\n    <title>My First Page</title>\n  </head>\n  <body>\n    <h1>Harry Potter</h1>\n    <p>This is a paragraph.</p>\n  </body>\n</html>' },
            { t: 'ul', items: [
                '`<head>` فيه معلومات عن الصفحة (زي `title` اللي بيظهر في تاب المتصفح).',
                '`<body>` فيه المحتوى اللي المستخدم بيشوفه.',
                '`<title>` بيتكتب جوه الـ head وبيظهر في التاب والـ bookmark.'
            ] },
            { t: 'h', x: 'تاجز بتستخدمها كل يوم' },
            { t: 'code', x: '<h1>عنوان رئيسي</h1>\n<h2>عنوان فرعي</h2>\n<p>فقرة كلام عادية</p>\n<hr />              <!-- خط فاصل -->\n<br />              <!-- سطر جديد -->\n<b>Bold</b> <i>Italic</i> <u>Underline</u> <mark>Highlight</mark>\nH<sub>2</sub>O و x<sup>2</sup>\n<!-- ده كومنت مش بيظهر -->\n<img src="images/tobby.jpg" alt="Tobby" />\n<a href="page2.html">Next page</a>' },
            { t: 'note', tone: '', title: 'قواعد مهمة', x: 'التاجز لازم تتقفل بالترتيب الصح (آخر تاج اتفتح هو أول واحد يتقفل). والتاجز الفارغة زي `<hr />` و `<br />` و `<img />` بتتقفل في نفس التاج. والكومنت `<!-- ... -->` مبيتعشّقش جوه بعضه.' },
            { t: 'h', x: 'الـ Links والـ Attributes' },
            { t: 'p', x: 'التاج بياخد معلومات زيادة اسمها **attributes** بالشكل `<element attribute="value">`. مثال: `<a href="page2.html">Next page</a>`، حيث `href` هو العنوان. والـ URL ممكن يكون **absolute** (لوقع تاني، زي `http://en.wikipedia.org`) أو **relative** (لصفحة على نفس الموقع، زي `page2.html`).' },
            { t: 'note', tone: 'tip', title: 'الـ link جوه block', x: 'الـ `<a>` عنصر inline، فلازم يتحط جوه عنصر block زي `<p>` أو `<h1>`، وإلا الـ HTML يبقى غير صحيح.' }
        ],
        practical: [
            { t: 'h', x: 'اعملها بإيدك' },
            { t: 'ol', items: [
                'اعمل ملف `index.html` واكتب فيه الهيكل الأساسي (DOCTYPE و html و head و body) وحط title اسمه "صفحتي".',
                'ضيف `<h1>` باسمك و`<p>` فيه سطرين عنك، وبينهم `<hr />`.',
                'ضيف صورة `<img src="me.jpg" alt="صورتي" />` وشوف إيه اللي بيظهر لو الصورة مش موجودة (ده دور الـ alt).',
                'اعمل صفحة تانية `about.html` وحط في الأولى لينك `<a href="about.html">About</a>`، وجرّب relative link، وبعدها جرّب absolute link لجوجل.',
                'ضيف كومنت `<!-- ملاحظة -->` جوه الـ body واتأكد إنه مش بيظهر في المتصفح.'
            ] },
            { t: 'note', tone: '', title: 'اللي محتاجه', x: 'محرر نصوص زي **VS Code**، ومتصفح **Chrome** أو **Firefox**، وخلاص. مفيش أي تثبيت سيرفر لحد هنا.' }
        ],
        questions: [
            { q: 'إيه الفرق بين الإنترنت والويب؟', a: 'الإنترنت هو الشبكة نفسها (أجهزة وبروتوكولات)، والويب خدمة شغالة فوقها بتستخدم HTTP و HTML لعرض الصفحات.' },
            { q: 'لو كتبت URL في المتصفح، إيه أول حاجة بتحصل؟', a: 'المتصفح بيسأل DNS عن IP بتاع الدومين، وبعدها يتصل بالـ IP على بورت ٨٠ ويطلب الملف بـ GET، وبعدها يعرض الصفحة.' },
            { q: 'إيه الفرق بين GET و POST؟', a: 'GET بتنزّل صفحة أو بيانات، و POST بتبعت بيانات فورم للسيرفر.' },
            { q: 'إيه الفرق بين web server و application server؟', a: 'الـ web server بيخدم محتوى HTTP (غالباً static وبيضيف plugins للـ PHP)، والـ application server بيوفر بيئة تشغيل تطبيقات كاملة بخدمات زي connection pooling والـ messaging.' },
            { q: 'ليه الصفحة الديناميك بتختلف عن الثابتة؟', a: 'لأن السيرفر بيشغل برنامج بيبني الصفحة حسب الطلب (مين طالبها وإيه بياناته)، فممكن نفس الرابط يرجّع نتيجة مختلفة كل مرة.' },
            { q: 'إيه وظيفة alt في الصورة؟', a: 'بيوصف الصورة نصياً لو مش ظهرت أو لقارئ الشاشة، وهو مطلوب في HTML.' }
        ],
        sources: 'المصادر: سلايدات Web Programming — د. مصطفى الجندي، Chapter 1: Introduction to Web Programming (Internet، HTTP، URL، Web/Application Server، Static و Dynamic، وتاجز HTML الأساسية).',
        next: 'web-l2'
    };

    LESSONS['web-l2'] = {
        subject: 'web', chapter: 'c2', chapterName: 'Chapter 2: Introduction to CSS',
        title: 'الدرس ٢: مقدمة CSS',
        sub: 'Web · Ch2 (د. مصطفى)',
        intro: 'الـ HTML بتقول إيه المحتوى، والـ CSS بتقول شكله إزاي: ألوان وخطوط ومسافات وتخطيط. الدرس ده بيغطي طريقة كتابة الـ CSS وأنواع الـ selectors والـ Box Model، من سلايدات د. مصطفى.',
        blocks: [
            { t: 'h', x: 'إيه هي CSS' },
            { t: 'p', x: '**CSS** (Cascading Style Sheets) بتوصف شكل الصفحة وتخطيطها، مش محتواها. بتوفر وقت كبير لأنك بتعرّف الاستايل مرة وتستخدمه في كل الصفحات، وبتخلي الشكل يتغير حسب حجم الشاشة.' },
            { t: 'h', x: 'تركيب القاعدة' },
            { t: 'p', x: 'كل قاعدة فيها **selector** و**declaration block** جواه property و value: `selector { property: value; }`.' },
            { t: 'code', x: 'p {\n  text-align: center;\n  color: red;\n}' },
            { t: 'h', x: 'تلات طرق لإضافة CSS' },
            { t: 'ul', items: [
                '**External**: ملف `.css` منفصل ومربوط بـ `<link rel="stylesheet" href="styles.css">` جوه الـ head — أفضل طريقة لأنها بتتستخدم في كل الصفحات.',
                '**Internal**: جوه `<style>` في الـ head، لما الصفحة لوحدها ليها شكل خاص.',
                '**Inline**: بـ attribute اسمه `style` على العنصر نفسه، لعنصر واحد بس، زي `<h1 style="color:blue; text-align:center;">`.'
            ] },
            { t: 'h', x: 'الـ Selectors' },
            { t: 'ul', items: [
                '**Type selector**: باسم العنصر، زي `p { color: red; }`.',
                '**Descendant selector**: عنصر جوه عنصر، زي `ol ol { list-style-type: lower-alpha; }`.',
                '**id selector**: بـ `#` وبيتطبق على عنصر واحد بس في الصفحة، زي `#main { ... }` مع `<div id="main">`.',
                '**Class selector**: بـ `.` وبيتطبق على أي عدد من العناصر، زي `.note { ... }` مع `<p class="note">`.',
                '**Grouping**: أكتر من selector بنفس الاستايل، زي `h1, h2, h3 { color: navy; }`.'
            ] },
            { t: 'h', x: 'الخطوط والألوان والنص' },
            { t: 'code', x: 'body {\n  font-family: Arial, sans-serif;\n  font-size: 16px;\n  color: #333;\n  background-color: #f5f5f5;\n}\nh1 {\n  text-align: center;\n  text-decoration: underline;\n}' },
            { t: 'p', x: 'الألوان بتتكتب باسمها (`red`) أو بالـ hex (`#ff0000`) أو بـ rgb. والخطوط بتتكتب بـ `font-family` وممكن تحط أكتر من خط، والمتصفح بياخد أول واحد متاح.' },
            { t: 'h', x: 'الـ Box Model' },
            { t: 'p', x: 'كل عنصر في الصفحة بيتعامل كصندوق من أربع طبقات من جوه لبره: **content** (المحتوى) بعدها **padding** (حشو داخلي) بعدها **border** (حد) بعدها **margin** (مسافة خارجية).' },
            { t: 'code', x: '.box {\n  width: 300px;\n  padding: 10px;\n  border: 2px solid #333;\n  margin: 20px auto;\n}' },
            { t: 'note', tone: 'tip', title: 'حسبة العرض', x: 'العرض الكلي = width + padding يمين وشمال + border يمين وشمال + margin يمين وشمال. عشان كده عنصر `width:300px` و`padding:10px` و`border:2px` بياخد مساحة 324px على الشاشة (من غير الـ margin).' }
        ],
        practical: [
            { t: 'h', x: 'اعملها بإيدك' },
            { t: 'ol', items: [
                'اعمل ملف `styles.css` واربطه بصفحة الدرس اللي فاتت بـ `<link rel="stylesheet" href="styles.css">`.',
                'غيّر لون الـ body لخلفية فاتحة ولون الخط لرمادي غامق، وشوف الفرق.',
                'اعمل class اسمه `note` وخلي خلفيته صفراء وحدوده خط رفيع، وطبّقه على فقرتين.',
                'اعمل id اسمه `main` وخلي فيه padding وmargin، وقارن بين العنصر اللي فيه id والعنصر العادي.',
                'جرّب `ol ol { list-style-type: lower-alpha; }` على قائمة جوه قائمة، وشوف الترقيم اتغير إزاي.',
                'غيّر `width` و`padding` و`border` لصندوق واحسب العرض الكلي بنفسك، وبعدها قيسه من المتصفح (Inspect).'
            ] }
        ],
        questions: [
            { q: 'إيه الفرق بين HTML و CSS؟', a: 'HTML بتوصف المحتوى وبنية الصفحة، و CSS بتوصف الشكل والتخطيط (ألوان، خطوط، مسافات).' },
            { q: 'إيه أفضل طريقة لإضافة CSS في موقع كامل؟', a: 'ملف خارجي (external) مربوط بـ link، لأن نفس الملف بيتستخدم في كل الصفحات وبيتعدل من مكان واحد.' },
            { q: 'إمتى أستخدم id وإمتى أستخدم class؟', a: 'الـ id لعنصر واحد فريد في الصفحة، والـ class لمجموعة عناصر بتشترك في نفس الشكل.' },
            { q: 'إيه مكونات الـ Box Model بالترتيب من جوه لبره؟', a: 'content ثم padding ثم border ثم margin.' },
            { q: 'عنصر width:200px و padding:15px و border:5px، كام مساحته الأفقية من غير margin؟', a: '200 + (15×2) + (5×2) = 240px.' }
        ],
        sources: 'المصادر: سلايدات Web Programming — د. مصطفى الجندي، Chapter 2: Introduction to CSS (التركيب، External/Internal/Inline، الـ selectors، الخطوط والألوان، الـ Box Model).',
        prev: 'web-l1'
    };
})();
