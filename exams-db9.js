/* DB platform quiz 1 (2025) - 20 MCQs from the platform's own question bank. Answers from the platform key, with our notes where it disagrees. */
(function () {
    var S = 'كويز المنصة ١ - Database 2025';
    function add(lid, arr) {
        arr.forEach(function (e) { e.src = S; e.mine = true; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    }

    add('db-ch2-l2', [
        { q: '[Quiz1-1] Foreign keys in a relation are responsible for differentiating between records.\na. True   b. False',
          a: '**False**. اللي بيفرّق بين السجلات هو **الـ key (primary/candidate)**، أما الـ foreign key فوظيفته الربط بجدول تاني (referential integrity).' },
        { q: '[Quiz1-8] K is a key for a relation R if K is a superkey, but no proper subset of K is a superkey.\na. TRUE   b. FALSE',
          a: '**TRUE**. ده تعريف الـ **candidate key**: superkey ولا يوجد subset منه أصغر بيبقى superkey (يعني minimal).' },
        { q: '[Quiz1-12] The foreign key in the referencing relation must match the primary key of the referenced relation.\na. FALSE   b. TRUE',
          a: '**TRUE**. القيمة في الـ foreign key لازم تكون موجودة في الـ primary key (أو unique) للجدول المرجعي، أو NULL — ودي قاعدة الـ referential integrity.' },
        { q: '[Quiz1-13] NULL value means:\na. Not applicable or unknown   b. Not applicable   c. Unknown',
          a: '**a. Not applicable or unknown**. الـ NULL معناها إن القيمة **مش موجودة** (مش صفر ولا نص فاضي)، وممكن تكون غير منطبقة أو غير معروفة.' },
        { q: '[Quiz1-16] Candidate keys in a relation are responsible for differentiating between records.\na. FALSE   b. TRUE',
          a: '**إجابتنا: TRUE** (b). الـ candidate key مجموعة أعمدة بتميز كل صف بشكل فريد، فطبيعي إنها تفرّق بين السجلات — وده نفس اللي بيقوله السؤال 1 عن الـ primary key.\nملاحظة: مفتاح المنصة بيقول FALSE، وده تناقض داخلي في الكويز نفسه (السؤال 1 بيعتبر الـ key هو اللي بيفرّق). اعتمد TRUE وفهم السبب.' },
        { q: '[Quiz1-18] Superkey can contain both key and foreign key.\na. FALSE   b. TRUE',
          a: '**TRUE**. الـ superkey أي مجموعة أعمدة بتحدد الصف بشكل فريد — ممكن تكون زيادة عن اللازم، فممكن تحتوي عمود key وعمود foreign key مع بعض.' }
    ]);

    add('db-ch2-l1', [
        { q: '[Quiz1-4] ....... of the relation is the number of tuples in the relation.\na. Degree or Cardinality   b. Cardinality   c. Degree',
          a: '**b. Cardinality** = عدد الصفوف (tuples). أما **Degree** = عدد الأعمدة (attributes).' },
        { q: '[Quiz1-5] Relational database model is invented after the ....... model.\na. Deductive   b. Object-Oriented   c. Network',
          a: '**c. Network**. الترتيب التاريخي: hierarchical → **network** → relational (Codd، 1970) → object-oriented.' }
    ]);

    add('db-ch1-l1', [
        { q: '[Quiz1-2] Security and authorization are permitted for databases by .......\na. database administrator   b. Database system implementor   c. application developer',
          a: '**a. database administrator (DBA)**. الـ DBA هو المسؤول عن الصلاحيات والأمان والنسخ الاحتياطي.' },
        { q: '[Quiz1-6] Database systems consider a file as .......\na. None of these   b. a string of characters   c. a collection of data pages',
          a: '**c. a collection of data pages**. على مستوى التخزين، الملف عبارة عن بلوكات/صفحات بيانات، والـ DBMS هو اللي بيديرها.' },
        { q: '[Quiz1-7] In ....... architecture, the application program and database system reside at the server machine.\na. one-tier   b. three-tier   c. two-tier',
          a: '**a. one-tier**. كل حاجة على نفس الجهاز (زي تطبيق محلي على SQLite). في two-tier العميل بيشيل التطبيق والسيرفر بيشيل الـ DBMS، وفي three-tier بيدخل server وسيط (application server).' },
        { q: '[Quiz1-9] Operating systems are classified as a hardware system.\na. FALSE   b. TRUE',
          a: '**FALSE**. نظام التشغيل **software** (system software) — بيدير الهاردوير لكنه مش هاردوير.' },
        { q: '[Quiz1-10] Who wishes to store and use data in a DBMS?\na. End User   b. Database Administrator   c. Database application Developer',
          a: '**a. End User**. المستخدم النهائي هو اللي بيستخدم البيانات فعلًا (التطبيق أو الاستعلامات)، أما الـ DBA بيدير والـ developer بيبني.' },
        { q: '[Quiz1-17] SQL is one of the high-level computer languages.\na. TRUE   b. FALSE',
          a: '**TRUE**. SQL لغة عالية المستوى (declarative): بتقول **إيه** اللي عايزه، والـ DBMS بيقرر **إزاي** ينفذه.' }
    ]);

    add('db-ch1-l3', [
        { q: '[Quiz1-3] In SQL, the UPDATE command is used for changing the .......\na. Both database schema and attribute values   b. attribute values in a table   c. database schema',
          a: '**b. attribute values in a table**. تغيير الـ schema بيبقى بـ **ALTER**، وتغيير البيانات بـ UPDATE.' },
        { q: '[Quiz1-11] In SQL-DDL, the ....... clause is used to set the domain constraint.\na. CHECK   b. UNIQUE   c. NOT NULL',
          a: '**a. CHECK**. الـ CHECK بيفرض شرط على القيم المسموحة (زي salary > 0) = domain constraint. الـ UNIQUE والنوت نال قيود مختلفة.' },
        { q: '[Quiz1-14] Execution engine is the DBMS component responsible for producing the query plan.\na. TRUE   b. FALSE',
          a: '**FALSE**. اللي بيبني الـ query plan هو **query compiler/optimizer**، والـ execution engine بينفّذ الخطة دي.' },
        { q: '[Quiz1-15] ....... is the DBMS component responsible for producing the query plan.\na. Transaction manager   b. Execution engine   c. Query compiler',
          a: '**c. Query compiler** (وبعده optimizer). والـ transaction manager مسؤول عن الـ commit/rollback والتزامن.' },
        { q: '[Quiz1-19] To express database queries and updates we use .......\na. SQL-DML   b. SQL-DDL',
          a: '**a. SQL-DML**. الـ DML للاستعلام والتعديل على البيانات (SELECT/INSERT/UPDATE/DELETE)، والـ DDL لتعريف الهيكل.' },
        { q: '[Quiz1-20] Domain constraint restricts the number of fields in a relation.\na. FALSE   b. TRUE',
          a: '**FALSE**. الـ domain constraint بيحدد **القيم المسموحة** للعمود (النوع والمدى)، مش عدد الأعمدة. عدد الأعمدة = degree، ومحدش بيقيده بـ domain constraint.' }
    ]);
})();
