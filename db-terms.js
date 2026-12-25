/* Key-terms tables for the Database book chapters: English term, exam-wording definition, Arabic meaning. */
(function () {
    function T(id, rows) {
        var l = LESSONS[id];
        if (!l) return;
        l.terms = rows.map(function (r) { return { t: r[0], d: r[1], ar: r[2] }; });
    }

    T('db-ch1-l1', [
        ['Data', 'Known facts that can be recorded and have implicit meaning, such as numbers, text, images and sound.', 'البيانات: حقائق معروفة قابلة للتسجيل وليها معنى، زي الأرقام والنصوص والصور.'],
        ['Information', 'Data that has been processed and organized so that it is meaningful for a decision.', 'المعلومة: بيانات اتعالجت واتنظمت وبقت مفيدة للقرار.'],
        ['Metadata', 'Data about data: the definition, type, size and constraints of the stored data.', 'الـ metadata: بيانات عن البيانات، تعريفها ونوعها وحجمها وقيودها.'],
        ['Database', 'An organized collection of logically related data that describes the activities of an organization.', 'الداتابيز: مجموعة منظمة من بيانات مرتبطة منطقيًا بتوصف نشاط مؤسسة.'],
        ['DBMS', 'A collection of programs that manages and maintains a database, providing fast, integrable and secure access.', 'الـ DBMS: برامج بتدير وتحافظ على الداتابيز، وبتوفر وصول سريع ومتكامل وآمن.'],
        ['Entity', 'An object or concept about which data is stored, such as a student or a course.', 'الكيان: شيء أو مفهوم بنخزن عنه بيانات، زي طالب أو مادة.'],
        ['Relationship', 'An association between two or more entities, such as a student enrolling in a course.', 'العلاقة: ارتباط بين كيانين أو أكتر، زي تسجيل طالب في مادة.'],
        ['File-processing limitations', 'The problems of storing data in separate files: duplication, program-data dependence, limited sharing and non-standard formats.', 'عيوب معالجة الملفات: التكرار والاعتمادية بين البرنامج والملف وقلة المشاركة وغياب صيغة موحدة.']
    ]);

    T('db-ch1-l2', [
        ['Data model', 'A collection of high-level constructs for describing the structure of a database, hiding storage details.', 'موديل البيانات: مجموعة مفاهيم عالية المستوى لوصف شكل الداتابيز مع إخفاء تفاصيل التخزين.'],
        ['Relational model', 'The data model in which data is represented as relations, that is tables of rows and columns.', 'الموديل العلائقي: البيانات بتبقى جداول من صفوف وأعمدة.'],
        ['Semantic model (ER)', 'A higher-level model, best known as the entity-relationship model, used to describe an enterprise before designing it.', 'الموديل الدلالي (ER): موديل أعلى مستوى لوصف المؤسسة قبل التصميم.'],
        ['Schema', 'The description of the database structure: the relations, their attributes and their constraints.', 'الـ schema: وصف تركيب الداتابيز من جداول وأعمدة وقيود.'],
        ['Instance', 'The actual data stored in the database at a particular moment.', 'الـ instance: البيانات الفعلية في الداتابيز في لحظة معينة.'],
        ['External level', 'The level of description seen by a particular user or group, made of views.', 'المستوى الخارجي: اللي بيشوفه مستخدم معين، وبيتكون من views.'],
        ['Conceptual level', 'The level that describes the whole database in the data model, the basic design.', 'المستوى المنطقي: بيوصف الداتابيز كلها بالموديل، وهو التصميم الأساسي.'],
        ['Physical level', 'The level that describes how the data is actually stored on disk, including file organization and indexes.', 'المستوى الفيزيائي: إزاي البيانات متخزنة فعلاً على الديسك.'],
        ['Data independence', 'The property that lets the schema at one level change without changing the level above it.', 'استقلال البيانات: تغيير مستوى مبيأثرش على المستوى اللي فوقه.'],
        ['DBA', 'The database administrator, responsible for the schemas, permissions, security and maintenance.', 'الـ DBA: مسؤول عن الـ schemas والصلاحيات والأمان والصيانة.']
    ]);

    T('db-ch1-l3', [
        ['DDL', 'The data definition language, whose statements define the schema: CREATE, ALTER, DROP and TRUNCATE.', 'الـ DDL: لغة تعريف التركيب، أوامرها CREATE و ALTER و DROP و TRUNCATE.'],
        ['DML', 'The data manipulation language, whose statements change the data: INSERT, UPDATE and DELETE.', 'الـ DML: لغة تعديل البيانات، أوامرها INSERT و UPDATE و DELETE.'],
        ['DQL', 'The data query language, whose main statement is SELECT.', 'الـ DQL: لغة الاستعلام، وأهم أمر فيها SELECT.'],
        ['DCL', 'The data control language, whose statements manage permissions such as GRANT and REVOKE.', 'الـ DCL: لغة التحكم في الصلاحيات زي GRANT و REVOKE.'],
        ['Data dictionary', 'The system catalog that stores metadata about the database, such as table and column definitions.', 'قاموس البيانات: بيحتفظ بالـ metadata عن الجداول والأعمدة.'],
        ['Query processor', 'The DBMS component that parses a query, optimizes it and produces an execution plan.', 'معالج الاستعلامات: بيفك الاستعلام ويحسّن خطته وينفذه.'],
        ['Transaction manager', 'The DBMS component that guarantees the ACID properties and recovery.', 'مدير المعاملات: بيضمن ACID والاسترجاع بعد الأعطال.'],
        ['Data independence', 'The ability to change the schema at one level without affecting the level above.', 'استقلال البيانات: تغيير مستوى من غير ما تأثر على اللي فوقه.']
    ]);

    T('db-ch2-l1', [
        ['Relation', 'A table of rows and columns, where each row is a tuple and each column an attribute.', 'العلاقة: جدول صفوف وأعمدة، كل صف tuple وكل عمود attribute.'],
        ['Tuple', 'A single row of a relation.', 'الـ tuple: صف واحد في العلاقة.'],
        ['Attribute', 'A named column of a relation, with a type and a domain.', 'الـ attribute: عمود باسم، ليه نوع و domain.'],
        ['Degree', 'The number of attributes (columns) of a relation.', 'الدرجة: عدد الأعمدة في العلاقة.'],
        ['Cardinality', 'The number of tuples (rows) in a relation instance.', 'الكارديناليتي: عدد الصفوف في الـ instance.'],
        ['Domain', 'The set of allowed values for an attribute.', 'الـ domain: مجموعة القيم المسموحة للعمود.'],
        ['Relation schema', 'The description of a relation: its name and the name, type and domain of each attribute.', 'مخطط العلاقة: اسم الجدول واسم ونوع وdomain كل عمود.'],
        ['View', 'A relation defined by a query whose rows are computed and not stored.', 'الـ view: علاقة بتتحسب من استعلام وصفوفها مش متخزنة.']
    ]);

    T('db-ch2-l2', [
        ['Integrity constraint', 'A condition on the database schema that every legal instance must satisfy.', 'قيد التكامل: شرط على الـ schema لازم كل instance سليم يحققه.'],
        ['Legal instance', 'An instance that satisfies all the integrity constraints defined on the schema.', 'الـ instance السليم: بيحقق كل قيود التكامل.'],
        ['Domain constraint', 'The constraint that every value in a column must belong to that column\'s domain.', 'قيد الـ domain: كل قيمة لازم تكون من الـ domain بتاع العمود.'],
        ['Candidate key', 'A minimal set of attributes that uniquely identifies each tuple of a relation.', 'المفتاح المرشح: أصغر مجموعة أعمدة بتميز كل صف بشكل فريد.'],
        ['Primary key', 'The candidate key chosen by the designer as the main identifier, which can never be NULL.', 'المفتاح الأساسي: المفتاح المرشح المختار، ومستحيل يكون NULL.'],
        ['Super key', 'Any set of attributes that contains a candidate key.', 'المفتاح الفائق: أي مجموعة أعمدة بتحتوي على مفتاح مرشح.'],
        ['Foreign key', 'A set of attributes in one relation that references the primary key of another relation.', 'المفتاح الأجنبي: أعمدة في جدول بتشاور على المفتاح الأساسي في جدول تاني.'],
        ['Referential integrity', 'The constraint that every foreign key value must exist as a primary key value in the referenced relation.', 'تكامل المرجعية: كل قيمة مفتاح أجنبي لازم تكون موجودة كمفتاح أساسي في الجدول المشار إليه.'],
        ['ON DELETE CASCADE', 'A referential action that deletes the referencing rows automatically when the referenced row is deleted.', 'CASCADE: بيحذف الصفوف اللي بتشاور على الصف المحذوف تلقائيًا.']
    ]);

    T('db-ch2-l3', [
        ['CREATE TABLE', 'The DDL statement that defines a new relation with its attributes, types and constraints.', 'CREATE TABLE: أمر DDL بيعرّف جدول جديد بأعمدته وأنواعها وقيودها.'],
        ['ALTER TABLE', 'The DDL statement that adds, removes or modifies columns and constraints of an existing table.', 'ALTER TABLE: بيضيف أو يشيل أو يعدل أعمدة وقيود جدول موجود.'],
        ['NOT NULL constraint', 'A constraint that forbids NULL values in a column.', 'قيد NOT NULL: بيمنع القيم الفارغة في العمود.'],
        ['CHECK constraint', 'A constraint that requires a condition to be true for every row.', 'قيد CHECK: بيطلب شرط يتحقق في كل صف.'],
        ['UNIQUE constraint', 'A constraint that requires the values of a column or set of columns to be distinct.', 'قيد UNIQUE: بيطلب إن قيم الأعمدة دي تكون فريدة.'],
        ['INSERT statement', 'The DML statement that adds new rows to a table.', 'أمر INSERT: بيضيف صفوف جديدة.'],
        ['UPDATE statement', 'The DML statement that modifies existing rows, usually restricted by a WHERE clause.', 'أمر UPDATE: بيعدل صفوف موجودة، وغالبًا بشرط WHERE.'],
        ['COMMIT', 'The statement that makes all changes since the last commit permanent.', 'COMMIT: بيثبّت كل التعديلات من آخر commit.'],
        ['ROLLBACK', 'The statement that undoes all changes since the last commit.', 'ROLLBACK: بيرجّع كل حاجة زي ما كانت من آخر commit.']
    ]);

    T('db-ch3-l1', [
        ['Relational algebra', 'A procedural query language whose operators take relations as input and produce a relation as output.', 'الجبر العلائقي: لغة استعلام إجرائية، عملياتها بتاخد علاقات وتطلع علاقة.'],
        ['Projection (π)', 'The operator that returns a relation containing only the specified attributes, removing duplicate tuples.', 'الإسقاط π: بيرجع أعمدة محددة بس ويشيل الصفوف المكررة.'],
        ['Selection (σ)', 'The operator that returns the tuples of a relation satisfying a given condition.', 'الاختيار σ: بيرجع الصفوف اللي بتحقق شرط معين.'],
        ['Unary operator', 'An operator that takes one relation as input, such as projection and selection.', 'عملية أحادية: بتاخد علاقة واحدة، زي π و σ.'],
        ['Binary operator', 'An operator that takes two relations as input, such as join and union.', 'عملية ثنائية: بتاخد علاقتين، زي join و union.'],
        ['Commutativity', 'The property that the order of two operations does not change the result; selection is commutative and projection is not.', 'التبديل: ترتيب عمليتين مبيغيرش النتيجة؛ σ بتتبدل و π لأ.']
    ]);

    T('db-ch3-l2', [
        ['Cartesian product (R × S)', 'The operator that pairs every tuple of R with every tuple of S, giving degree n+m and rows |R|×|S|.', 'الضرب الديكارتي: كل صف في R مع كل صف في S، والدرجة n+m وعدد الصفوف |R|×|S|.'],
        ['Natural join (R ⋈ S)', 'The join that pairs tuples agreeing on all common attributes and keeps those attributes once.', 'الـ natural join: بيوصل الصفوف المتفقة في كل الأعمدة المشتركة ويشيل التكرار.'],
        ['Theta join (R ⋈C S)', 'A join defined by an arbitrary condition C, equivalent to a selection over a cartesian product.', 'الـ theta join: join بشرط C، وبيعادل selection على الضرب الديكارتي.'],
        ['Renaming (ρ)', 'The operator that changes the name of a relation or its attributes without changing the data.', 'إعادة التسمية ρ: بتغير اسم العلاقة أو أعمدتها من غير تغيير البيانات.'],
        ['Equijoin', 'A theta join whose condition uses equality between attributes.', 'الـ equijoin: theta join بشرط تساوي.']
    ]);

    T('db-ch3-l3', [
        ['Union compatibility', 'The requirement that two relations have the same number of attributes, with the same domains in the same order.', 'التوافق: العلاقتين ليهم نفس عدد الأعمدة ونفس الأنواع وبنفس الترتيب.'],
        ['Union (∪)', 'The operator that returns all tuples appearing in either relation, without duplicates.', 'الاتحاد ∪: كل الصفوف اللي في أي من العلاقتين من غير تكرار.'],
        ['Intersection (∩)', 'The operator that returns the tuples appearing in both relations.', 'التقاطع ∩: الصفوف اللي في الاتنين.'],
        ['Set difference (−)', 'The operator that returns the tuples in the first relation that do not appear in the second.', 'الفرق: الصفوف اللي في الأولى ومش في التانية.'],
        ['Outer join', 'A join that preserves tuples without a matching partner, filling the missing side with NULL.', 'الـ outer join: بيحافظ على الصفوف اللي ملهاش تطابق ويملأ الناحية الناقصة بـ NULL.'],
        ['Expression tree', 'A tree representation of a relational algebra expression, with relations at the leaves and operators at the internal nodes.', 'شجرة التعبير: تمثيل شجري لتعبير الجبر، العلاقات في الأوراق والعمليات في العُقد.'],
        ['INNER JOIN', 'A join that returns only the tuples that have a matching partner in both relations.', 'الـ inner join: بيرجع الصفوف اللي ليها تطابق في الجدولين بس.']
    ]);

    T('db-ch4-l1', [
        ['Redundancy', 'The storage of the same fact more than once, which wastes space and causes anomalies.', 'التكرار: تخزين نفس المعلومة أكتر من مرة، فبيضيّع مساحة ويعمل anomalies.'],
        ['Update anomaly', 'The inconsistency that results when a fact stored redundantly is updated in one place only.', 'شذوذ التعديل: تعديل المعلومة في مكان ونسيانها في مكان تاني.'],
        ['Insertion anomaly', 'The inability to insert a fact without inserting unrelated data, caused by a poor design.', 'شذوذ الإضافة: مش قادر تضيف معلومة من غير بيانات تانية ملهاش لازمة.'],
        ['Deletion anomaly', 'The loss of unrelated facts when a row is deleted, caused by a poor design.', 'شذوذ الحذف: حذف صف بيضيّع معلومات تانية.'],
        ['Functional dependency (X → Y)', 'A constraint stating that any two tuples agreeing on X must also agree on Y.', 'الاعتماد الوظيفي: أي صفين متفقيين في X لازم يتفقوا في Y.'],
        ['Determinant', 'The left-hand side of a functional dependency, the attribute or set of attributes that determines others.', 'الـ determinant: الطرف الشمال في الاعتماد الوظيفي.'],
        ['Trivial FD', 'A functional dependency whose right side is a subset of its left side.', 'الاعتماد التافه: طرفه اليمين مجموعة جزئية من الشمال.'],
        ['Spurious tuples', 'Extra incorrect tuples produced by joining relations on attributes that are not related.', 'الصفوف الزائفة: صفوف غلط بتظهر من join على أعمدة مش مرتبطة.']
    ]);

    T('db-ch4-l2', [
        ['Inference rules', 'Rules such as reflexivity, augmentation, transitivity, union and decomposition used to derive new functional dependencies.', 'قواعد الاستنتاج: قواعد بتولّد اعتمادات جديدة من الموجودة.'],
        ['Transitivity', 'The rule that X → Y and Y → Z imply X → Z.', 'التعدي: من X → Y و Y → Z يبقى X → Z.'],
        ['Decomposition', 'The rule that X → YZ implies X → Y and X → Z.', 'التحليل: من X → YZ يبقى X → Y و X → Z.'],
        ['Union', 'The rule that X → Y and X → Z imply X → YZ.', 'الاتحاد: من X → Y و X → Z يبقى X → YZ.'],
        ['Attribute closure (X+)', 'The set of all attributes functionally determined by X under a given set of FDs.', 'إغلاق الأعمدة X+: كل الأعمدة اللي X بيحددها.'],
        ['Superkey by closure', 'X is a superkey exactly when its closure X+ is the set of all attributes.', 'X مفتاح فائق لو إغلاقه كل الأعمدة.'],
        ['Minimal key', 'A superkey that has no proper subset which is also a superkey.', 'المفتاح الأصغر: مفيش مجموعة جزئية منه تبقى مفتاح كمان.']
    ]);

    T('db-ch4-l3', [
        ['First normal form (1NF)', 'The normal form in which every attribute value is atomic, with no sets or nested relations.', 'الصيغة الأولى: كل قيمة في كل خانة ذرية، مفيش مجموعات ولا relations متداخلة.'],
        ['Atomic value', 'A value that cannot be divided into smaller meaningful parts.', 'القيمة الذرية: قيمة مينفعش تتقسم لأجزاء أصغر.'],
        ['Second normal form (2NF)', 'The normal form in which no non-prime attribute is partially dependent on the primary key.', 'الصيغة الثانية: مفيش عمود غير مفتاحي بيعتمد على جزء من المفتاح.'],
        ['Full functional dependency', 'A dependency in which removing any attribute from the determinant destroys the dependency.', 'الاعتماد الكامل: شيل أي عمود من الشمال فالاعتماد يبطل.'],
        ['Partial dependency', 'A dependency in which a non-prime attribute depends on part of a composite key.', 'الاعتماد الجزئي: عمود غير مفتاحي بيعتمد على جزء من المفتاح.'],
        ['Non-prime attribute', 'An attribute that is not part of any candidate key.', 'العمود غير المفتاحي: مش جزء من أي مفتاح مرشح.']
    ]);

    T('db-ch4-l4', [
        ['Third normal form (3NF)', 'The normal form in which the relation is in 2NF and no non-prime attribute depends transitively on the primary key.', 'الصيغة الثالثة: في 2NF ومفيش اعتماد متعدي على المفتاح من عمود غير مفتاحي.'],
        ['Transitive dependency', 'A dependency X → Y where Y depends on X through a non-key attribute Z.', 'الاعتماد المتعدي: Y بيعتمد على X عن طريق عمود غير مفتاحي Z.'],
        ['Boyce-Codd normal form (BCNF)', 'The normal form in which every determinant of a non-trivial FD is a candidate key.', 'صيغة BCNF: كل determinant لازم يكون مفتاح مرشح.'],
        ['Normalization', 'The process of decomposing relations to remove redundancy and anomalies by applying normal forms.', 'التطبيع: تحليل الجداول لإزالة التكرار والـ anomalies بالصيغ الطبيعية.'],
        ['Decomposition', 'Replacing a relation by several relations that project its attributes, without losing information.', 'التحليل: استبدال جدول بعدة جداول من غير فقدان معلومات.']
    ]);

    T('db-ch4-l5', [
        ['Candidate keys by closure', 'The keys found by computing the closure of attribute sets and keeping the minimal sets whose closure is all attributes.', 'المفاتيح المرشحة: بتتطلع بحساب الإغلاق وأخذ أصغر مجموعة إغلاقها كل الأعمدة.'],
        ['Prime attribute', 'An attribute that belongs to at least one candidate key.', 'العمود المفتاحي: جزء من مفتاح مرشح واحد على الأقل.'],
        ['Decomposition to 2NF', 'Splitting every partial dependency into its own relation with the determinant and its dependents.', 'التحليل لـ 2NF: كل اعتماد جزئي بيطلع جدول لوحده.'],
        ['Highest normal form', 'The strongest normal form a relation satisfies, tested in the order 1NF, 2NF, 3NF, BCNF.', 'أعلى صيغة: أقوى صيغة بيحققها الجدول، وبتتختبر بالترتيب.']
    ]);
})();
