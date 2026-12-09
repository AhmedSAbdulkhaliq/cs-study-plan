/* Database platform quiz answers (official keys). Appends into EXAM_QUESTIONS. */
(function () {
  var K = 'كويز المنصة — موديل ١ (مفتاح رسمي)';
  var more = {

'db-ch1-l1': [
 { src: K, mine: false,
   q: 'The view of File is the same in Operating Systems and in Database Management Systems.',
   a: 'الإجابة الرسمية: **FALSE**.\nفي الـ OS الملف وحدة تخزين على القرص، لكن في الـ DBMS الملف عبارة عن مجموعة **data pages**، والوصول بيتم على مستوى الصفحات والصفوف مش على مستوى الملف كله.' },
 { src: K, mine: false,
   q: 'Database Systems consider a file as ...',
   a: 'الإجابة الرسمية: **A collection of data pages**.\nالـ DBMS بيقسم الملف لصفحات (blocks) وبيقرأ ويكتب صفحة صفحة.' }
],

'db-ch1-l2': [
 { src: K, mine: false,
   q: 'External Schema is designed to allow data access to be customized at the level of individual users.',
   a: 'الإجابة الرسمية: **TRUE**.\nالـ external (view) level هو اللي بيحدد كل مستخدم أو تطبيق بيشوف أنهي جزء من البيانات.' },
 { src: K, mine: false,
   q: 'Data dictionary is considered to be a special type of ...',
   a: 'الإجابة الرسمية: **Data file**.\nالـ data dictionary (system catalog) بيخزن الـ metadata في ملفات بيانات زي أي بيانات تانية.' },
 { src: K, mine: false,
   q: 'Conceptual schema summarizes how to store data and auxiliary data structures such as indexes.',
   a: 'الإجابة الرسمية: **FALSE**.\nاللي بيوصف التخزين والـ indexes هو الـ **internal (physical) schema**، أما الـ conceptual schema فبيوصف الكيانات والعلاقات والـ constraints.' }
],

'db-ch1-l3': [
 { src: K, mine: false,
   q: 'Integrity constraints are enforced when ...',
   a: 'الإجابة الرسمية: **Running a database application**.\nالـ DBMS بيتحقق من الـ constraints وقت تنفيذ العمليات على البيانات، وده اللي بيمنع إدخال بيانات مخالفة.' },
 { src: K, mine: false,
   q: 'In ... architecture, the application program and database system reside at the server machine.',
   a: 'الإجابة الرسمية: **One-tier**.\nفي الـ one-tier البرنامج والـ DBMS على نفس الجهاز (السيرفر)، وفي الـ two-tier البرنامج على العميل والـ DBMS على السيرفر.' },
 { src: K, mine: false,
   q: 'To create, modify and delete conceptual database schema we use ...',
   a: 'الإجابة الرسمية: **SQL-DDL**.\nأوامر CREATE و ALTER و DROP هي أدوات تعريف الـ schema.' }
],

'db-ch2-l1': [
 { src: K, mine: false,
   q: 'Superkey can contain both key and foreign key.',
   a: 'الإجابة الرسمية: **TRUE**.\nأي مجموعة أعمدة بتحدد الصف بشكل فريد تعتبر superkey، حتى لو فيها مفتاح أجنبي.' },
 { src: K, mine: false,
   q: 'Candidate keys in a relation is responsible for differentiating between records.',
   a: 'الإجابة الرسمية: **TRUE**.\nالـ candidate key (والـ primary key اللي بتتختار منها) بتميز كل صف عن التاني بشكل فريد.' },
 { src: K, mine: false,
   q: 'The relation which contains a foreign key is called referencing relation.',
   a: 'الإجابة الرسمية: **TRUE**.\nالجدول اللي فيه الـ FK اسمه **referencing relation**، والجدول اللي الـ FK بيشاور على مفتاحه اسمه **referenced relation**.' },
 { src: K, mine: false,
   q: 'The foreign key in the referencing relation must match the primary key of the referenced relation.',
   a: 'الإجابة الرسمية: **TRUE**.\nقيمة الـ FK لازم تكون موجودة في المفتاح الأساسي للجدول المرجعي، أو NULL لو العلاقة اختيارية.' },
 { src: K, mine: false,
   q: 'NULL value means ...',
   a: 'الإجابة الرسمية: **Not applicable or unknown**.\nالـ NULL مش صفر ومش نص فاضي، معناه إن القيمة مش موجودة أو مش معروفة.' },
 { src: K, mine: false,
   q: 'K is a key for a relation R if K is a superkey, but no proper subset of K is a superkey.',
   a: 'الإجابة الرسمية: **TRUE**.\nده تعريف الـ candidate key: superkey ومفيش منها subset أصغر يفضل superkey.' }
],

'db-ch2-l2': [
 { src: K, mine: false,
   q: 'A relation R can play as referencing and referenced relation.',
   a: 'الإجابة الرسمية: **TRUE**.\nزي جدول EMPLOYEE اللي فيه manager_id مفتاح أجنبي بيشاور على نفس الجدول، فبيعمل الدورين.' }
],

'db-sql-l1': [
 { src: K, mine: false,
   q: 'In SQL-DDL the ... clause is used to set the key constraint.',
   a: 'الإجابة الرسمية: **UNIQUE**.\nالـ UNIQUE بتضمن إن القيم في العمود (أو مجموعة الأعمدة) متتكررش، وهي اللي بتستخدم لتقييد المفتاح.' },
 { src: K, mine: false,
   q: 'In SQL-DDL the ... clause is used to set the domain constraint.',
   a: 'الإجابة الرسمية: **CHECK**.\nالـ CHECK بتحدد شروط على القيم المسموحة في العمود (زي CHECK (age >= 18)).' },
 { src: K, mine: false,
   q: 'In SQL, ... is used to remove a relation R and its definition.',
   a: 'الإجابة الرسمية: **DROP TABLE R**.\nالـ DROP بيمسح الجدول وتعريفه من الـ schema، أما DELETE فبتحذف صفوف بس.' }
]

  };
  for (var k in more) {
    EXAM_QUESTIONS[k] = (EXAM_QUESTIONS[k] || []).concat(more[k]);
  }
})();
