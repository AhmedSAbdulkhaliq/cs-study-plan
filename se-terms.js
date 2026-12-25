/* Key-terms tables for the Software Engineering lectures: English term, exam-wording definition, Arabic meaning. */
(function () {
    function T(id, rows) {
        var l = LESSONS[id];
        if (!l) return;
        l.terms = rows.map(function (r) { return { t: r[0], d: r[1], ar: r[2] }; });
    }

    T('se-l1', [
        ['Software engineering', 'An engineering discipline concerned with all aspects of software production, from specification through design, implementation, testing and maintenance.', 'هندسة البرمجيات: تخصص هندسي بيغطي كل مراحل إنتاج البرنامج، من تحديد المطلوب لحد الصيانة.'],
        ['Software product', 'A complete deliverable containing the software, documentation, configuration files, tests and a user guide, not just the code.', 'المنتج البرمجي: الكود + التوثيق + الإعدادات + الاختبارات + دليل الاستخدام.'],
        ['Complexity', 'The property of large systems that makes them hard to understand and change, caused by the large number of interrelated parts.', 'التعقيد: كتر الأجزاء المترابطة اللي بيخلي النظام صعب الفهم والتعديل.'],
        ['Software failure', 'The inability of a system to deliver the required service, usually caused by complexity, changing requirements or poor communication.', 'فشل البرمجيات: النظام مبيقدرش يقدم الخدمة المطلوبة، وأشهر أسبابه التعقيد وتغير المتطلبات وسوء التواصل.'],
        ['Professional ethics', 'The responsibility of the engineer for quality, safety, privacy and the law, independent of what the customer requests.', 'أخلاقيات المهنة: مسؤولية المهندس عن الجودة والأمان والخصوصية والقانون، حتى لو العميل طلب غير كده.']
    ]);

    T('se-l2', [
        ['Software process', 'The set of activities performed to develop a software system: specification, design and implementation, validation and evolution.', 'عملية البرمجيات: الأنشطة اللي بنعملها عشان نطوّر النظام، وهي أربع: تحديد، تصميم وتنفيذ، تحقق، وتطوير.'],
        ['Process model', 'An abstract, simplified description of a software process, showing how the activities are organized and ordered.', 'نموذج العملية: وصف مجرد لتنظيم الأنشطة وترتيبها.'],
        ['Waterfall model', 'A sequential process model in which each phase is completed before the next begins, suitable for stable requirements and unable to accommodate change cheaply.', 'نموذج الشلال: مراحل متتالية، مناسب للمتطلبات الثابتة، وعيبه إن التغيير مكلف.'],
        ['Incremental development', 'A process model that delivers the system in increments, each adding functionality, which lowers the cost of change and gives early feedback.', 'التطوير التدريجي: بنسلّم على نسخ، كل نسخة بتضيف وظيفة، فتكلفة التغيير أقل والتغذية الراجعة بتيجي بدري.'],
        ['Integration and configuration', 'Building a system by reusing and integrating existing components or systems and configuring them to the customer needs.', 'الدمج والتظبيط: بنبني النظام من مكونات جاهزة بندمجها ونظبطها على احتياج العميل.'],
        ['Validation', 'The activity that confirms the system does what the customer requires, mainly through testing.', 'التحقق: التأكد إن النظام بيعمل اللي العميل عايزه، وأساسه الاختبار.'],
        ['Evolution', 'The activity of changing and maintaining the software as the requirements and the environment change.', 'التطوير المستمر: تعديل وصيانة البرنامج مع تغير المتطلبات والبيئة.']
    ]);

    T('se-l3', [
        ['Agile', 'A development approach that values individuals and communication, working software, customer collaboration and responding to change over rigid plans and heavy documentation.', 'الـ Agile: أسلوب تطوير بيفضّل التواصل والبرنامج الشغال والتعاون مع العميل والاستجابة للتغيير.'],
        ['Sprint', 'A short development cycle of fixed length, usually two to four weeks, producing a usable increment.', 'الـ sprint: دورة تطوير قصيرة ثابتة المدة (٢-٤ أسابيع) بتطلع نسخة قابلة للاستخدام.'],
        ['Product backlog', 'The prioritized list of everything required in the product, maintained and reordered continuously.', 'الـ product backlog: كل المطلوب في المنتج مرتب بالأولوية وبيتحدث باستمرار.'],
        ['Sprint backlog', 'The subset of the product backlog selected for the current sprint.', 'الـ sprint backlog: المهام المختارة للـ sprint الحالي بس.'],
        ['Scrum master', 'The role that removes impediments, protects the process and facilitates the meetings, rather than assigning work.', 'الـ Scrum master: بيشيل العوائق ويحمي العملية ويسهّل الاجتماعات، مش مدير بيوزّع مهام.'],
        ['Test-first development', 'An XP practice in which the test is written before the code that must satisfy it.', 'تطوير الاختبار أولًا: بتكتب الاختبار قبل الكود.'],
        ['Pair programming', 'An XP practice in which two developers work at one machine, one writing and one reviewing continuously.', 'البرمجة الثنائية: اتنين على جهاز واحد، واحد بيكتب وواحد بيراجع.'],
        ['Continuous integration', 'An XP practice of integrating every change and running the tests continuously so that integration problems appear immediately.', 'التكامل المستمر: دمج كل تعديل وتشغيل الاختبارات باستمرار.']
    ]);

    T('se-l4', [
        ['Requirements engineering', 'The process of eliciting, specifying, validating and managing the requirements of a system.', 'هندسة المتطلبات: العملية اللي بتجمع المتطلبات وتكتبها وتتحقق منها وتدير تغييرها.'],
        ['Functional requirement', 'A statement of a service the system should provide or of how it should react to particular inputs.', 'متطلب وظيفي: بيقول النظام بيعمل إيه أو بيرد إزاي على مدخلات معينة.'],
        ['Non-functional requirement', 'A constraint on the services the system provides, such as performance, security, availability or usability.', 'متطلب غير وظيفي: قيد على الخدمة زي الأداء أو الأمان أو الإتاحة.'],
        ['Elicitation', 'Gathering requirements from the customer, the users and the existing systems.', 'جمع المتطلبات من العميل والمستخدمين والأنظمة الموجودة.'],
        ['Requirements specification', 'Writing the requirements in an organized, understandable and testable form.', 'كتابة المتطلبات بشكل منظم ومفهوم وقابل للاختبار.'],
        ['Requirements creep', 'The continuous, uncontrolled growth of requirements during development.', 'الزيادة المستمرة في المتطلبات من غير ضبط.'],
        ['Software requirements specification (SRS)', 'The official document that gathers the requirements and must be complete, consistent and testable.', 'مستند المتطلبات الرسمي، ولازم يكون كامل ومتسق وقابل للاختبار.'],
        ['User requirement', 'A requirement written in simple language for the customer and the managers.', 'متطلب المستخدم: جملة بسيطة بلغة المستخدم للعميل والمديرين.'],
        ['System requirement', 'A detailed requirement document written for the developers.', 'متطلب النظام: مستند مفصل مكتوب للمطورين.']
    ]);

    T('se-l5', [
        ['Use case diagram', 'A UML model that shows the actors, the functions the system offers and the associations between them.', 'مخطط حالات الاستخدام: بيوضح الـ actors والوظايف اللي النظام بيقدمها والعلاقات بينهم.'],
        ['Actor', 'A user or an external system that interacts with the system being modelled.', 'الـ actor: مستخدم أو نظام خارجي بيتفاعل مع النظام.'],
        ['Include relationship', 'A relationship in which the base use case always uses another use case.', 'علاقة include: الـ use case الأساسية بتستخدم التانية إجباري.'],
        ['Extend relationship', 'A relationship in which a use case optionally extends the base use case in certain conditions.', 'علاقة extend: سلوك اختياري بيحصل في حالة معينة.'],
        ['Activity diagram', 'A UML model that shows the flow of activities and decisions in a process.', 'مخطط النشاط: بيوضح تدفق الخطوات والقرارات.'],
        ['Decision node', 'A node in an activity diagram that branches according to guarded conditions.', 'عقدة القرار: بتفرّع المسار حسب شروط.'],
        ['Fork and join', 'Nodes that split a flow into parallel paths and merge them again.', 'التفرّع والدمج: بيقسموا المسار لمسارات متوازية ويرجعوا يجمعوهم.'],
        ['Swimlane', 'A partition of an activity diagram that assigns the activities to a role or department.', 'الـ swimlane: عمود بيوزّع المسؤولية بين الأدوار.']
    ]);

    T('se-l6', [
        ['Class diagram', 'A UML structural model that shows the classes, their attributes and operations, and the relationships between them.', 'مخطط الكلاسات: بيوضح الكلاسات وخصائصها وعملياتها والعلاقات بينها.'],
        ['Association', 'A relationship between two classes, usually annotated with multiplicity.', 'الارتباط: علاقة بين كلاسين، وبيتكتب عليها الـ multiplicity.'],
        ['Multiplicity', 'The number of objects of one class that can be associated with one object of another, such as 1, 0..1, * or 1..*.', 'التعددية: عدد الكائنات المرتبطة بكائن واحد، زي 1 أو * أو 1..*.'],
        ['Generalization (inheritance)', 'A relationship in which a child class inherits the attributes and operations of a parent class.', 'التعميم (الوراثة): الكلاس الابن بيورث خصائص وعمليات الأب.'],
        ['Aggregation', 'A whole-part relationship in which the part can exist independently of the whole.', 'التجميع: علاقة "جزء من" بس الجزء يقدر يعيش لوحده.'],
        ['Composition', 'A stronger whole-part relationship in which the part cannot exist without the whole.', 'التركيب: الجزء بيموت بموت الكل.'],
        ['Dependency', 'A relationship in which one class uses another temporarily.', 'الاعتمادية: كلاس بيستخدم كلاس تاني مؤقتًا.']
    ]);

    T('se-l7', [
        ['Sequence diagram', 'A UML behavioural model that shows the messages exchanged between objects ordered in time.', 'مخطط التتابع: بيوضح الرسائل بين الكائنات بترتيب زمني.'],
        ['Lifeline', 'The vertical line in a sequence diagram that represents one participant over time.', 'خط الحياة: الخط الرأسي اللي بيمثل مشارك واحد مع الوقت.'],
        ['Message', 'A communication between objects drawn as a horizontal arrow, ordered from top to bottom.', 'الرسالة: سهم أفقي من مرسل لمستقبل، والترتيب من فوق لتحت.'],
        ['Activation bar', 'The rectangle on a lifeline showing the period during which the object is executing.', 'شريط التنفيذ: مستطيل بيوضح فترة تنفيذ الكائن.'],
        ['Alt fragment', 'A frame in a sequence diagram that shows alternative flows under different conditions.', 'إطار alt: بيوضح مسارات بديلة حسب شرط.'],
        ['State machine diagram', 'A UML behavioural model that shows the states of a single object and the transitions between them.', 'مخطط الحالة: حالات كائن واحد والانتقالات بينها.'],
        ['Transition', 'A change from one state to another, triggered by an event and possibly guarded by a condition.', 'الانتقال: تغير من حالة لحالة بسبب حدث، وممكن يكون عليه شرط.'],
        ['Guard', 'A condition that must be true for a transition to fire.', 'الـ guard: شرط لازم يتحقق عشان الانتقال يحصل.']
    ]);

    T('se-l8', [
        ['Unit testing', 'Testing an individual component or function in isolation, usually by the developer.', 'اختبار الوحدة: اختبار مكون أو دالة لوحدها، بيعمله المطور.'],
        ['Integration testing', 'Testing components together to find interface and interaction defects.', 'اختبار التكامل: اختبار المكونات مع بعض لكشف مشاكل الواجهات.'],
        ['System testing', 'Testing the complete system as one unit in an environment close to the real one.', 'اختبار النظام: اختبار النظام كله كوحدة واحدة في بيئة قريبة من الحقيقية.'],
        ['Acceptance testing', 'Testing carried out by the customer to decide whether the system satisfies their needs.', 'اختبار القبول: بيعمله العميل عشان يقرر إذا كان النظام بيلبي احتياجه.'],
        ['V-model', 'A model that pairs every development stage with a matching test stage, with tests prepared in parallel.', 'نموذج V: كل مرحلة تطوير ليها مرحلة اختبار مقابلة، والاختبارات بتتجهز بالتوازي.'],
        ['Regression testing', 'Rerunning existing tests after a change to confirm that nothing that worked has been broken.', 'اختبار الانحدار: إعادة تشغيل الاختبارات القديمة بعد أي تعديل.'],
        ['Debugging', 'The process of locating the cause of a defect, fixing it and confirming the fix, which follows a failing test.', 'التصحيح: تحديد سبب الخطأ وإصلاحه والتأكد، وبيجي بعد ما الاختبار يكشفه.']
    ]);

    T('se-l9', [
        ['Black-box testing', 'Testing derived from the specification, using inputs and outputs without knowledge of the internal code.', 'الاختبار الصندوق الأسود: اختبار من المواصفات بالمدخلات والمخرجات من غير النظر للكود.'],
        ['White-box testing', 'Testing derived from the internal structure of the program, exercising statements, branches and paths.', 'الاختبار الصندوق الأبيض: اختبار بالكود نفسه والمسارات والفروع.'],
        ['Equivalence partitioning', 'Dividing inputs into classes that should behave the same and testing one representative of each class.', 'تقسيم التكافؤ: تقسيم المدخلات لمجموعات متشابهة واختبار واحد من كل مجموعة.'],
        ['Boundary value analysis', 'A technique that tests the values at and around the boundaries of input ranges, where defects cluster.', 'تحليل قيم الحدود: اختبار القيم عند الحدود وحواليها لأن الأخطاء بتتكدس هناك.'],
        ['Statement coverage', 'The proportion of statements executed by the test set.', 'تغطية الأسطر: نسبة الأسطر اللي اتنفذت.'],
        ['Branch coverage', 'The proportion of decision branches, such as if and else, executed by the test set.', 'تغطية الفروع: نسبة الفروع (if/else) اللي اتنفذت.'],
        ['Test-driven development', 'A cycle of writing a failing test, writing the least code to pass it, then refactoring.', 'التطوير المدفوع بالاختبار: اختبار فاشل، أقل كود ينجحه، وبعدها تحسين الكود.']
    ]);
})();
