/* DB platform quiz 2 (2025) - models 1 and 2. Answers are ours (the screenshots show the student's selection, not the key). */
(function () {
    var S = 'كويز المنصة ٢ - Database 2025 (موديل ١ و٢)';
    function add(lid, arr) {
        arr.forEach(function (e) { e.src = S; e.mine = true; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    }

    add('db-ch3-l1', [
        { q: '[Q2-M1-1] Projection does not remove duplicate tuples.\na. True   b. False',
          a: '**False**. الـ **projection** عملية على **set**، فبتشيل التكرار تلقائيًا. اللي مش بيشيل التكرار هو الـ projection في SQL العادي (SELECT DISTINCT هي اللي بتشيله) — وده الفرق اللي بيتلخبط فيه الناس بين relational algebra و SQL.' },
        { q: '[Q2-M1-2] Which relational operation removes attributes?\na. Join   b. Selection   c. Union   d. Projection',
          a: '**d. Projection**. الـ projection بتختار **أعمدة** (attributes)، والـ selection بتختار **صفوف** (tuples) بشرط.' },
        { q: '[Q2-M1-5] Cartesian product results in:\na. Matching tuples only   b. Filtered tuples   c. No tuples   d. All possible tuple combinations',
          a: '**d. All possible tuple combinations**. لو R فيها 10 صفوف وS فيها 20، الـ Cartesian product = 10 × 20 = **200 صف**، وده اللي بيحصل لو نسيت شرط الـ join.' }
    ]);

    add('db-ch4-l1', [
        { q: '[Q2-M1-3] Which problem is mainly caused by data redundancy?\na. Update anomalies   b. Better normalization   c. Increased storage efficiency   d. Faster query processing',
          a: '**a. Update anomalies**. التكرار بيخلي نفس المعلومة في أكتر من مكان، فتحديثها في مكان ونسيانها في التاني بيعمل **update anomaly** (وكمان insert و delete anomalies). والحل هو التطبيع (normalization).' }
    ]);

    add('db-ch1-l2', [
        { q: '[Q2-M1-4] Which schema defines the overall logical structure of the database?\na. Physical schema   b. View schema   c. Internal schema   d. Conceptual schema',
          a: '**d. Conceptual schema**. الـ three-schema architecture: **external** (views للمستخدمين)، **conceptual** (الهيكل المنطقي الكامل)، **internal/physical** (طريقة التخزين).' },
        { q: '[Q2-M2-2] ER diagrams directly represent functional dependencies.\na. True   b. False',
          a: '**False**. الـ ER diagram بيمثل الكيانات والعلاقات، لكنه **مش** بيمثل الـ functional dependencies بشكل مباشر. الـ FDs بتتشتق من تحليل البيانات وبتظهر في التطبيع.' }
    ]);

    add('db-ch2-l1', [
        { q: '[Q2-M1-6] The number of attributes in a relation is called:\na. Cardinality   b. Domain   c. Degree   d. Instance',
          a: '**c. Degree** = عدد الأعمدة. **Cardinality** = عدد الصفوف، و**Domain** = مجموعة القيم المسموحة للعمود.' },
        { q: '[Q2-M1-10] If relation R has 10 tuples and S has 20 tuples, R × S has:\na. 20 tuples   b. 30 tuples   c. 10 tuples   d. 200 tuples',
          a: '**d. 200 tuples**. الـ Cartesian product بيضرب عدد الصفوف: 10 × 20 = 200، وعدد الأعمدة بيبقى مجموع أعمدة الجدولين.' }
    ]);

    add('db-ch3-l3', [
        { q: '[Q2-M1-7] Which join may produce NULL values in the result?\na. NATURAL JOIN   b. INNER JOIN   c. CROSS JOIN   d. LEFT JOIN',
          a: '**d. LEFT JOIN**. الـ outer join بيحفظ كل صفوف الجدول الشمال، ولو مفيش تطابق بيحط **NULL** في أعمدة الجدول اليمين. الـ inner join مش بيرجع غير المتطابق بس.' }
    ]);

    add('db-ch1-l1', [
        { q: '[Q2-M1-8] Operating systems is classified as a hardware system.\na. True   b. False',
          a: '**False**. نظام التشغيل **software** (system software) بيدير الهاردوير — مش هاردوير نفسه.' }
    ]);

    add('db-ch4-l3', [
        { q: '[Q2-M1-9] A relation is in First Normal Form (1NF) if:\na. It has a single primary key   b. It has no partial dependency   c. All attribute values are atomic   d. It has no transitive dependency',
          a: '**c. All attribute values are atomic**. 1NF = مفيش قيم متعددة أو مركبة في الخلية. و**no partial dependency** = 2NF، و**no transitive dependency** = 3NF.' }
    ]);

    add('db-ch4-l2', [
        { q: '[Q2-M2-8] Which of the following is NOT an inference rule?\na. Transitivity   b. Augmentation   c. Normalization   d. Reflexivity',
          a: '**c. Normalization**. قواعد الاستنتاج (Armstrong\'s axioms) هي: **reflexivity** و**augmentation** و**transitivity** (ومعاهم union و decomposition). الـ normalization عملية تصميم، مش قاعدة استنتاج.' }
    ]);

    add('db-ch1-l3', [
        { q: '[Q2-M2-1] Which SQL command permanently removes table structure and data?\na. REMOVE   b. TRUNCATE   c. DROP   d. DELETE',
          a: '**c. DROP**. الـ DROP بيمسح الجدول بهيكله وبياناته. الـ TRUNCATE بيفرّغ البيانات ويسيب الهيكل، والـ DELETE بيمسح صفوف (وممكن يترجع بالـ rollback).' }
    ]);
})();
