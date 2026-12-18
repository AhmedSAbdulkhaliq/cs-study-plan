/* DB platform quiz 3 - the 15-question bank (Database_Questions_Quiz 3.pdf). No official key, answers are ours. */
(function () {
    var S = 'كويز المنصة ٣ - Database (بنك ١٥ سؤال، حل بإعدادنا)';
    function add(lid, arr) {
        arr.forEach(function (e) { e.src = S; e.mine = true; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    }

    add('db-sql-adv', [
        { q: '[Q3-1] SQL commands are compiled into .......\na. High-level language statements   b. Relational algebra expressions   c. Machine language statements',
          a: '**b. Relational algebra expressions**. الـSQL أمر **declarative** عالي المستوى، فالـRDBMS بيترجمه لخطة مبنية على عمليات الـ**relational algebra** (select/project/join)، وبعدين الـquery optimizer يختار خطة تنفيذ. مش بيتحول لـmachine code مباشرة.' },
        { q: '[Q3-4] Each SQL-DML command is translated by the RDBMS into .......\na. High-level language expression   b. Machine language expression   c. Relational algebra expression',
          a: '**c. Relational algebra expression**. نفس فكرة السؤال الأول: الطبقة اللي بين الـSQL والتنفيذ الفعلي هي **relational algebra**، وبعدها الـexecution engine ينفّذ الخطة.' },
        { q: '[Q3-10] ....... represent internal nodes of the expression tree.\na. Output Relation   b. Relational operators   c. Input relations',
          a: '**b. Relational operators**. في شجرة التعبير (expression tree): الأوراق (**leaves**) هي الـ**input relations**، والعُقد الداخلية (**internal nodes**) هي العمليات (select/project/join)، والجذر (**root**) هو الـ**output relation**. وترتيب التنفيذ من الأوراق للجذر.' }
    ]);

    add('db-ch3-l1', [
        { q: '[Q3-2] Selection is a commutative relational operation.\na. False   b. True',
          a: '**b. True**. الـselection **commutative**: σ(cond1)(σ(cond2)(R)) = σ(cond2)(σ(cond1)(R)) — الترتيب مش مهم والنتيجة واحدة. وده اللي بيسمح للـoptimizer يفلتر بدري ويصغّر البيانات.' },
        { q: '[Q3-8] Projection is a commutative relational operation.\na. True   b. False',
          a: '**a. True**. لو الأعمدة المطلوبة جزئية من اللي قبلها: π(A)(π(A,B)(R)) = π(A)(R). الـprojection **commutative** بشرط إن مجموعة الأعمدة النهائية محتواة في الوسطانية.' },
        { q: '[Q3-7] Theta-join can be expressed by cross product followed by selection.\na. True   b. False',
          a: '**a. True**. ده تعريف الـ**theta-join**: R ⋈θ S = σθ(R × S). الـCartesian product بيولّد كل التوليفات، والـselection بتفلتر اللي يحقق الشرط θ (سواء = أو > أو <).' },
        { q: '[Q3-15] The projection operation removes any duplicate tuples in the resulting relation.\na. False   b. True',
          a: '**b. True**. الـprojection نتيجة **set**، فالتكرار بيختفي تلقائيًا. ودي بالظبط الفرق بين relational algebra والـSQL العادي: `SELECT` من غير `DISTINCT` ممكن ترجّع تكرار.' }
    ]);

    add('db-ch3-l2', [
        { q: '[Q3-12] R and S have 5 and 4 attributes; they have 3 common attributes. R ⋈ S (natural join) has ....... attributes.\na. 5   b. 6   c. 3',
          a: '**b. 6**. الـnatural join بيضم الأعمدة المشتركة مرة واحدة: 5 + 4 − 3 = **6**. لو كان Cartesian product كان هيبقى 5 + 4 = 9 أعمدة (والأعمدة المشتركة متكررة).' }
    ]);

    add('db-ch4-l2', [
        { q: '[Q3-3] K is a superkey for a relation R if K functionally determines all other attributes of R.\na. True   b. False',
          a: '**a. True**. الـ**superkey**: K → كل الصفات التانية. الـ**candidate key** أقوى شرطًا: superkey **minimal** (مفيش subset منها بتحقق نفس الحاجة).' },
        { q: '[Q3-6] X → A1 A2 ... An holds for R exactly when each of X → A1, X → A2, ..., X → An holds for R.\na. True   b. False',
          a: '**a. True**. دي قاعدة **union/decomposition** في Armstrong: الاعتماد على مجموعة صفات = مجموعة اعتمادات على كل صفة لوحدها. ودي اللي بتخليك تفكك الـFD لصيغة أبسط.' },
        { q: '[Q3-14] Decomposition of a functional dependency BC → FD yields .......\na. BC → F and BC → D   b. B → F and C → D   c. B → FD and C → FD',
          a: '**a. BC → F and BC → D**. الـ**decomposition rule** بتفكك **اليمين** (RHS) بس، والـ**left-hand side** بيفضل زي ما هو. تفكيك الشمال (الاختيار b) غلط رياضيًا: `B → F` مش لازم يتحقق من `BC → FD`.' }
    ]);

    add('db-ch4-l3', [
        { q: '[Q3-11] 3NF means that .......\na. No partial dependency on a primary key   b. No transitive dependency on a primary key   c. Every determinant must be a candidate key',
          a: '**b. No transitive dependency on a primary key**. الترتيب: 1NF قيم atomic، 2NF مفيش **partial dependency**، 3NF مفيش **transitive dependency**، و**BCNF** هي اللي بتقول "كل determinant لازم يكون candidate key" (الاختيار c).' }
    ]);

    add('db-sql-ddl', [
        { q: '[Q3-5] Constraints in DEFERRED mode are checked .......\na. At commit   b. Before insert   c. Immediately',
          a: '**a. At commit**. الـconstraint ممكن يكون `DEFERRABLE INITIALLY DEFERRED`، فبيتأجل لحد الـ**COMMIT** — مفيد لو عندك عمليات متتابعة بتكسر القيد مؤقتًا في النص. أما الوضع الافتراضي فهو **IMMEDIATE** (بيتفحص مع كل statement).' },
        { q: '[Q3-9] When a record in the referenced table is deleted and we want the connected records in the referencing table to be deleted automatically, which action should be applied?\na. ON DELETE CASCADE   b. ON DELETE NO ACTION   c. ON DELETE SET NULL',
          a: '**a. ON DELETE CASCADE**. الـCASCADE بيمسح الأبناء مع الأب. `NO ACTION`/`RESTRICT` بيرفض الحذف، و`SET NULL` بيخلي المفتاح الأجنبي NULL (وبيتطلب إن العمود يسمح بـNULL).' }
    ]);

    add('db-ch2-l1', [
        { q: '[Q3-13] Null values cannot help eliminate redundant storage or update anomalies.\na. True   b. False',
          a: '**True** (وده رأي المادة، والمسألة فيها خلاف في الصياغة). المنطق: الـNULL اتعمل عشان "قيمة غير معروفة أو غير منطبقة"، **مش** عشان تحل مشكلة تكرار. الحل الصح للتكرار والـanomalies هو **التطبيع** وتقسيم الجداول، والاعتماد على NULL عشان "تخبّي" تكرار بيسيب المشكلة مستخبية وبيعقّد الاستعلامات. **ملاحظة**: لو أستاذك بيعتبر إن NULL بتوفّر مساحة في حالات معينة، الإجابة هتبقى False — فاسأل قبل الامتحان، ده سؤال صياغته خلافية.' }
    ]);
})();
