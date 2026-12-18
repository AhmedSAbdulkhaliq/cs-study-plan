/* DB Quiz1 retake (db Quiz1.pdf) - official key in the paper, so answers are NOT marked as ours. */
(function () {
    var S = 'كويز Database 1 - الإعادة (بمفتاح الورقة)';
    function add(lid, arr) {
        arr.forEach(function (e) { e.src = S; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    }

    add('db-ch1-l2', [
        { q: '[Q1R-1] Materialized view in RDBMS is a relation composed from base relations but is not stored on disk.\na. FALSE   b. TRUE',
          a: '**a. FALSE**. الـ**materialized view** بتتخزن على الديسك فعلًا (ودي كل فايدتها: توفير وقت الحساب)، وبتتحدّث بـrefresh. أما الـview العادية هي اللي مش بتتخزن.' },
        { q: '[Q1R-7] View in RDBMS is a relation composed from base relations but is not stored on disk.\na. TRUE   b. FALSE',
          a: '**a. TRUE**. الـview العادية **virtual**: بتتخزن كتعريف استعلام بس، والنتيجة بتتحسب وقت الاستخدام. قارنها بالـmaterialized view في السؤال اللي قبلها.' },
        { q: '[Q1R-4] External schema is designed to allow data access to be customized at the level of individual users.\na. TRUE   b. FALSE',
          a: '**a. TRUE**. الـ**external schema** (views level) هي اللي بتخلي كل مستخدم/تطبيق يشوف الجزء المسموح له بس، من غير ما يشوف باقي الـconceptual schema.' },
        { q: '[Q1R-8] Design of ....... schema is a duty of Databases Application Programmers.\na. conceptual   b. external   c. physical',
          a: '**b. external**. الـDBA/programmers بيعملوا الـexternal schema (الـviews) لتطبيق معيّن، والـconceptual schema تصميم منطقي كامل، والـphysical schema بيخص طريقة التخزين.' },
        { q: '[Q1R-9] Conceptual schema summarizes how to store data and auxiliary data structures such as indexes.\na. TRUE   b. FALSE',
          a: '**b. FALSE**. الوصف ده بتاع الـ**physical (internal) schema**: التخزين والفهارس وهياكل المساعدة. الـconceptual schema وصف **منطقي** (كيانات وعلاقات وقواعد) مش تفاصيل تخزين.' },
        { q: '[Q1R-10] ....... schema summarizes how to store data and auxiliary data structures such as indexes.\na. External   b. Physical   c. Conceptual',
          a: '**b. Physical**. الـphysical/internal schema هو المستوى اللي بيتكلم عن ملفات التخزين والفهارس وتنظيم السجلات.' },
        { q: '[Q1R-11] Deductive database model is invented after the network data model and before the relational data model.\na. TRUE   b. FALSE',
          a: '**b. FALSE**. الترتيب التاريخي: hierarchical ثم **network** ثم **relational**، والـdeductive (logic-based) جه بعدهم. فمفيش مكان ليه بين الاتنين.' }
    ]);

    add('db-ch1-l3', [
        { q: '[Q1R-2] We can delete tuples from a table using the DELETE command.\na. FALSE   b. TRUE',
          a: '**b. TRUE**. `DELETE FROM table WHERE ...` بتمسح **صفوف** (tuples) وبتسيب هيكل الجدول. اللي بيمسح الجدول كله بهيكله هو `DROP`.' },
        { q: '[Q1R-15] To create, modify and delete conceptual database schema we use .......\na. SQL-DML   b. SQL-DDL',
          a: '**b. SQL-DDL**. الـDDL (CREATE/ALTER/DROP) هي اللي بتشتغل على **الـschema**. والـDML (SELECT/INSERT/UPDATE/DELETE) بتشتغل على **البيانات** جوه الـschema.' }
    ]);

    add('db-ch2-l1', [
        { q: '[Q1R-3] Null value is not possible for foreign key attributes.\na. TRUE   b. FALSE',
          a: '**b. FALSE**. الـforeign key **ممكن** تكون NULL (لو العمود مش NOT NULL)، ومعناها إن الصف ده مش مرتبط بأي صف في الجدول المرجعي. اللي مينفعش يكون NULL هو الـ**primary key**.' },
        { q: '[Q1R-6] Null value is not possible for primary key attributes.\na. FALSE   b. TRUE',
          a: '**b. TRUE**. الـprimary key لازم تكون **UNIQUE + NOT NULL**، وإلا مكنتش قدرت تعرّف الصف بشكل فريد.' }
    ]);

    add('db-ch1-l1', [
        { q: '[Q1R-5] Integrity constraints are enforced when .......\na. creating database   b. running a database application',
          a: '**b. running a database application**. القيود بتتفعّل مع كل عملية (insert/update/delete) وقت تشغيل التطبيق — يعني **runtime enforcement**. اللي بيحصل وقت الـcreation هو **تعريف** القيد مش فرضه على البيانات.' }
    ]);
})();
