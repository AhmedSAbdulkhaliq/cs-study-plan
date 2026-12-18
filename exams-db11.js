/* DB platform quiz 2 (2025) - models 3 and 4. Answers are ours; the screenshots show the student's selection. */
(function () {
    var S = 'كويز المنصة ٢ - Database 2025 (موديل ٣ و٤)';
    function add(lid, arr) {
        arr.forEach(function (e) { e.src = S; e.mine = true; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    }

    add('db-ch4-l1', [
        { q: '[Q2-M3-10] Which situation MOST clearly indicates the need for normalization?\na. Presence of primary key   b. Too many tables   c. Frequent data redundancy   d. Large number of tuples',
          a: '**c. Frequent data redundancy**. التكرار هو العَرَض الأساسي اللي بيقولك الجدول محتاج تطبيع: نفس المعلومة مكرّرة في كذا صف، فتحديثها في مكان ونسيانها في التاني بيعمل anomaly.' },
        { q: '[Q2-M3-2] Normalization mainly improves:\na. Query speed   b. Data integrity and consistency   c. Indexing   d. Storage size',
          a: '**b. Data integrity and consistency**. الـ normalization بتقلل التكرار فتمنع التناقض بين النسخ. خد بالك إنها **مش** بتسرّع الاستعلامات — على العكس، كثرة الجداول والـ joins ممكن تبطّئها، وعشان كده بنعمل denormalization في الـ data warehouse.' }
    ]);

    add('db-ch3-l1', [
        { q: '[Q2-M3-3] Which operation changes cardinality but not degree?\na. Join   b. Cartesian Product   c. Selection   d. Projection',
          a: '**c. Selection**. الـ selection بتفلتر **صفوف** فبتغيّر عددها (cardinality) وبتسيب الأعمدة زي ما هي (degree ثابت). الـ projection بالعكس: بتغيّر الـ degree وبتسيب الصفوف.' }
    ]);

    add('db-ch1-l3', [
        { q: '[Q2-M3-6] Which SQL statement is used to change the datatype of a column?\na. MODIFY   b. ALTER TABLE   c. UPDATE   d. CHANGE',
          a: '**b. ALTER TABLE**. مثال: `ALTER TABLE student MODIFY age INT;` — الـ ALTER TABLE هو أمر DDL الوحيد من الاختيارات اللي بيغيّر تعريف العمود. الـ UPDATE بيغيّر **البيانات** مش التعريف.' }
    ]);

    add('db-ch2-l1', [
        { q: '[Q2-M3-4] Why are tuples in a relation required to be unique?\na. Because relations are sets   b. To reduce storage   c. To enforce foreign keys   d. To improve indexing',
          a: '**a. Because relations are sets**. الـ relation في النموذج العلائقي **set** من الـ tuples، والـ set بطبيعته مفيش فيه تكرار. ده السبب النظري؛ تقليل التخزين أو الفهارس أسباب عملية مش تعريف.' }
    ]);

    add('db-ch4-l3', [
        { q: '[Q2-M3-5] A relation is in 2NF but not in 3NF. What is the most likely reason?\na. Presence of multivalued dependency   b. Presence of partial dependency   c. Presence of trivial dependency   d. Presence of transitive dependency',
          a: '**d. Presence of transitive dependency**. 3NF بتمنع الاعتماد الانتقالي (non-key → non-key). الـ partial dependency بتكسر **2NF**، والـ multivalued dependency بتكسر **4NF**.' },
        { q: '[Q2-M4-1] A table has a composite primary key, but a non-key attribute depends on only part of the key. Which normal form is violated?\na. 2NF   b. 1NF   c. BCNF   d. 3NF',
          a: '**a. 2NF**. ده تعريف **partial dependency** بالظبط: صفة غير مفتاحية بتعتمد على **جزء** من المفتاح المركّب. الحل: نفصل الجزء ده في جدول لوحده.' },
        { q: '[Q2-M4-2] Which situation violates Second Normal Form (2NF)?\na. Use of NULL values   b. Partial dependency on a composite key   c. Transitive dependency   d. Multivalued attribute',
          a: '**b. Partial dependency on a composite key**. الترتيب: multivalued attribute → **1NF**، partial dependency → **2NF**، transitive dependency → **3NF**.' }
    ]);

    add('db-ch4-l2', [
        { q: '[Q2-M3-1] Which of the following is a prime attribute?\na. Attribute that is part of any candidate key   b. Attribute not involved in any functional dependency   c. Attribute functionally dependent on a key   d. Any attribute with NULL values',
          a: '**a. Attribute that is part of any candidate key**. الـ prime attribute هو أي صفة داخلة في **candidate key** واحد على الأقل. والصفة اللي مش داخلة في أي مفتاح اسمها non-prime، وهي اللي 2NF و3NF بيتكلموا عنها.' }
    ]);

    add('db-ch1-l2', [
        { q: '[Q2-M4-3] Which of the following is NOT stored physically in the database?\na. View   b. Table   c. Base relation   d. Index',
          a: '**a. View**. الـ view عبارة عن استعلام مخزَّن **كتعريف** بس، ونتيجته بتتحسب وقت الاستخدام (virtual table). الجداول والـ base relations والـ indexes كلهم بياخدوا مساحة تخزين فعلية.' }
    ]);
})();
