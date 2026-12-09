/* SWE exam questions: official quiz 2025 key + final 2026 (answers by us). */
(function () {
    var Q = 'كويز ٢٠٢٥ (مفتاح الإجابات الرسمي)';
    var F = 'نهائي ٢٠٢٦ (٣ يناير ٢٠٢٦ - د. فاطمة السيد و د. أحمد يسري)';
    var add = function (lid, arr) {
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    };

    add('se-l8', [
        { src: Q, mine: false, q: '____ is a system test that forces the software to fail.\na. User testing   b. Recovery testing   c. Security testing   d. Development testing',
          a: 'الإجابة الرسمية: **b. Recovery testing**. الاختبار ده بيجبر النظام يفشل عن قصد ويتأكد إنه بيرجع ويستعيد حالته صح.' },
        { src: Q, mine: false, q: 'Which testing ensures the system meets stakeholder requirements?\na. User testing   b. Release testing   c. Development testing   d. None of them',
          a: 'الإجابة الرسمية: **b. Release testing**. الـ release testing بيتأكد إن النظام بيحقق متطلبات الـ stakeholders وقابل للاستخدام بره فريق التطوير.' },
        { src: Q, mine: false, q: 'The testing that focuses on discovering bugs in the system:\na. Release testing   b. User testing   c. System testing   d. Integration testing',
          a: 'الإجابة الرسمية: **c. System testing**. الـ system testing بيختبر النظام كله مع بعضه وبيدور على bugs.' },
        { src: Q, mine: false, q: 'The testing used to verify that protection mechanisms built into a system will protect it from improper access:\na. User testing   b. Recovery testing   c. Security testing   d. Development testing',
          a: 'الإجابة الرسمية: **c. Security testing**.' },
        { src: Q, mine: false, q: '____ is conducted at the developer site by a customer.\na. User testing   b. Recovery testing   c. Alpha testing   d. Beta testing',
          a: 'الإجابة الرسمية: **c. Alpha testing**. الـ alpha بيتعمل عند المطوّر وبمشاركة العميل، والـ beta عند العميل نفسه.' },
        { src: Q, mine: false, q: '____ is conducted at customer sites by the end-user of the software.\na. Integration testing   b. Security testing   c. Alpha testing   d. Beta testing',
          a: 'الإجابة الرسمية: **d. Beta testing**.' },
        { src: Q, mine: false, q: 'Which testing ensures that the system meets its requirements and is good enough for external use?\na. User testing   b. Release testing   c. Development testing   d. None of them',
          a: 'الإجابة الرسمية: **b. Release testing**.' }
    ]);

    add('se-l9', [
        { src: Q, mine: false, q: 'Cyclomatic complexity is equal to:\na. Number of paths   b. Number of edges   c. Number of independent paths   d. None of them',
          a: 'الإجابة الرسمية: **c. Number of independent paths**. الـ cyclomatic complexity بتساوي عدد المسارات المستقلة (basis paths) في الـ control flow graph.' },
        { src: Q, mine: false, q: 'Cyclomatic complexity can be computed using:\na. E-N+1   b. Number of edges   c. E-N+2   d. Number of paths',
          a: 'الإجابة الرسمية: **c. E-N+2** (E = عدد الأضلاع، N = عدد العُقد).' },
        { src: Q, mine: false, q: 'Cyclomatic complexity can be computed using:\na. E-N+1   b. P+1   c. Number of edges   d. Number of paths',
          a: 'الإجابة الرسمية: **b. P+1**، حيث P عدد الـ predicate nodes (العُقد الشرطية). وهي نفس النتيجة اللي بتطلع من E-N+2.' },
        { src: Q, mine: false, q: 'There are several different basis sets for the given control flow graph.\na. True   b. False',
          a: 'الإجابة الرسمية: **a. True**. الـ basis set مش وحيد: ممكن تطلع أكتر من مجموعة مسارات مستقلة صحيحة لنفس الـ graph.' },
        { src: F, mine: true, q: 'Given this code:\nint fun(int status, int count) {\n  if (status < 0) { count = 0; }\n  else { count = count + 10; }\n  while (count > 50) { count -= 5; status += 1; }\n  return status;\n}\nDraw the control flow graph, compute the cyclomatic complexity in three ways, write the basis set of independent paths, and prepare the resultant test cases.',
          a: '**الـ CFG**: عُقد N=6 (١ الشرط if، ٢ then، ٣ else، ٤ شرط while، ٥ جسم while، ٦ return) وأضلاع E=7.\n**Cyclomatic complexity** بتلات طرق: V = E−N+2 = 7−6+2 = **3**؛ V = P+1 = 2+1 = **3** (شرطين: if و while)؛ V = عدد المناطق في الرسم = **3**.\n**المسارات المستقلة**:\n1) 1→2→4→6 (status<0 والـ while مش بتدخل)\n2) 1→3→4→6 (status≥0 والـ while مش بتدخل)\n3) 1→3→4→5→4→6 (الـ while دخلت مرة)\n**Test cases**: (status=−1, count=5) → count=0 وترجع −1؛ (status=1, count=0) → count=10 وترجع 1؛ (status=1, count=45) → count=55 فتدخل اللوب مرة وتبقى count=50 و status=2 وترجع 2.' }
    ]);

    add('se-l1', [
        { src: F, mine: true, q: 'Which software is developed for many users without major changes?\na. Customized software   b. Embedded software   c. Open-source software   d. Generic software',
          a: 'الإجابة: **d. Generic software**. البرامج العامة (off-the-shelf) زي Word و Excel بتتباع لعدد كبير من المستخدمين زي ما هي، عكس الـ customized اللي بتتعمل لعميل معين.' },
        { src: F, mine: true, q: 'What are the key ethical responsibilities of software engineers؟',
          a: '١) **Confidentiality**: يحافظ على سرية معلومات العميل أو صاحب العمل. ٢) **Competence**: ما يقبلش شغل بره خبرته وما يقدّمش معلومات مضللة عن قدراته. ٣) **Intellectual property rights**: يحترم حقوق الملكية الفكرية وما يستخدمش برامج أو كود من غير ترخيص. ٤) **Computer misuse**: ما يستخدمش مهاراته في اختراق أو إيذاء أنظمة غيره. وكل ده مبني على إن مصلحة الجمهور فوق مصلحة صاحب العمل.' }
    ]);

    add('se-l2', [
        { src: F, mine: true, q: 'In incremental development, a common problem is:\na. Slow delivery of increments   b. Low user involvement   c. Excessive documentation   d. Limited visibility of the overall system',
          a: 'الإجابة: **d. Limited visibility of the overall system**. لأن كل increment بيتسلّم لوحده، فمحدش شايف الصورة الكاملة، وده بيخلي المستندات أقل ومشاكل التكامل أكتر.' },
        { src: F, mine: true, q: 'State the main activities of the reuse-oriented software engineering model.',
          a: '١) **Component analysis**: تدور على مكوّنات موجودة تقدر تعيد استخدامها. ٢) **Requirements modification**: تعدّل المتطلبات على ضوء المكوّنات المتاحة. ٣) **System design with reuse**: تصمّم النظام باستخدام المكوّنات دي. ٤) **Development and integration**: تدمج المكوّنات وتطوّر اللي ناقص. الميزة إنه بيقلل التكلفة والوقت، والعيب إن المتطلبات بتتغيّر حسب اللي متاح.' }
    ]);

    add('se-l3', [
        { src: F, mine: true, q: 'Classify each statement as related to an agile software process or a plan-driven process:\n1. A startup continuously updates its web application to meet changing market needs and customer ideas.\n2. A government project requires fixed deadlines and complete documentation for all stages before delivery.\n3. Used for large systems engineering projects where a system is developed at several sites.\n4. A small team builds a mobile app and releases updates every two weeks based on user feedback.\n5. When the delivery time is not a problem.',
          a: '1) **Agile** (تغيير مستمر واستجابة لملاحظات المستخدم). 2) **Plan-driven** (مواعيد ثابتة ومستندات كاملة لكل مرحلة). 3) **Plan-driven** (أنظمة كبيرة وفرق في أماكن مختلفة). 4) **Agile** (إصدارات كل أسبوعين وملاحظات المستخدمين). 5) **Plan-driven** (لو الوقت مش مشكلة تقدر تخطط وتوثّق كل حاجة قبل التنفيذ).' },
        { src: F, mine: true, q: 'Which approach focuses on designing software so it can be modified easily?\na. Change tolerance   b. Change avoidance   c. Reuse-oriented approach   d. Waterfall approach',
          a: 'الإجابة: **a. Change tolerance**. إن التصميم يستحمل التغيير. أما change avoidance فمعناها إنك تقلل التغيير نفسه (زي ما في الـ waterfall بجمع المتطلبات مرة واحدة).' }
    ]);

    add('se-l4', [
        { src: F, mine: true, q: 'A requirement stating "The system shall calculate the sales tax for every transaction" is a:\na. Domain requirement   b. Functional requirement   c. Non-functional requirement   d. Design requirement',
          a: 'الإجابة: **b. Functional requirement**. بيوصف خدمة أو وظيفة محددة النظام لازم يعملها، مش صفة جودة (زي السرعة أو الأمان).' },
        { src: F, mine: true, q: 'The system should be able to handle up to 10,000 concurrent users. This is a:\na. External requirement   b. Product requirement   c. Organizational requirement   d. None of them',
          a: 'الإجابة: **b. Product requirement**. في تصنيف Sommerville للـ non-functional requirements، متطلبات الأداء والاعتمادية بتاعة المنتج نفسه بتتسمى product requirements، والـ organizational بتتعلق بسياسات الشركة، والـ external بعوامل خارجية زي التشريعات.' },
        { src: F, mine: true, q: 'Explain briefly three techniques used for requirements elicitation.',
          a: '١) **Interviews**: مقابلات مع المستخدمين وأصحاب المصلحة، مفتوحة أو محددة الأسئلة. ٢) **Questionnaires / surveys**: أسئلة مكتوبة لعدد كبير من الناس. ٣) **Observation (ethnography)**: تراقب المستخدم وهو شغال على النظام الفعلي عشان تفهم الخطوات الحقيقية. وفيه كمان **focus groups** و **prototyping**.' }
    ]);

    add('se-l5', [
        { src: F, mine: true, q: 'Guards in a state chart diagram specify conditions that must be true for a transition to occur.\na. True   b. False',
          a: 'الإجابة: **a. True**. الـ guard شرط بيتكتب جنب الـ transition في صورة [condition]، والانتقال ما بيحصلش غير لو الشرط ده اتحقق.' },
        { src: F, mine: true, q: 'What happens when a Flow Final Node is reached in one branch of an activity diagram?\na. All branches stop   b. Only current branch ends   c. Start concurrent flows   d. Activity restarts',
          a: 'الإجابة: **b. Only current branch ends**. الـ flow final بتنهي المسار اللي وصلها بس؛ الـ activity final (الدائرة السودة) هي اللي بتنهي النشاط كله.' }
    ]);

    add('se-l7', [
        { src: F, mine: true, q: 'In a sequence diagram, a message that requires the sender to receive a reply before continuing is a:\na. Asynchronous message   b. Synchronous message   c. Return message   d. Message to self',
          a: 'الإجابة: **b. Synchronous message**. الـ synchronous (برأس solid arrow) بيستنى الـ return، والـ asynchronous (برأس open arrow) بيكمّل على طول.' }
    ]);

    add('se-l8', [
        { src: F, mine: true, q: 'Which testing level can combine code-based and functional testing techniques?\na. Unit testing   b. System testing   c. Integration testing   d. Acceptance testing',
          a: 'الإجابة: **c. Integration testing**. الـ unit testing بيعتمد على الكود (white-box)، والـ system testing على الوظائف (black-box)، والـ integration بيخلط الاتنين لأنه بيختبر طريقة تجميع المكوّنات مع بعض.' },
        { src: F, mine: true, q: 'Which testing is done by developers before release and by users after release?\na. Alpha — developers; Beta — users   b. Alpha — users; Beta — developers   c. Alpha — functional; Beta — structural   d. Alpha — unit; Beta — system',
          a: 'الإجابة: **a. Alpha — developers; Beta — users**.' },
        { src: F, mine: true, q: 'Which testing confirms the software can be deployed to the end users?\na. Unit testing   b. Integration testing   c. Alpha testing   d. Release testing',
          a: 'الإجابة: **d. Release testing**. بيتأكد إن النظام جاهز يستخدم بره فريق التطوير.' }
    ]);
})();
