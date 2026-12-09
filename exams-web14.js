/* Web exam questions: oral 2024 quiz (Google Form on PHP OOP and SQL). The answer screenshots mark the correct option, so these are official. */
(function () {
    var S = 'أسئلة oral ٢٠٢٤ - فورم (الإجابات الرسمية)';
    var add = function (lid, arr) {
        arr.forEach(function (e) { e.src = S; e.mine = false; e.official = true; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    };

    add('web-l6', [
        { q: 'Which of the following is a supported feature in PHP object oriented?\na. Method overloading   b. Operator overloading   c. Multiple inheritance   d. Encapsulation',
          a: 'الإجابة الرسمية: **d. Encapsulation**. PHP مش بتدعم multiple inheritance (بس فيه traits)، والـ operator overloading مش موجود فيها، والـ method overloading الحقيقي مش مدعوم بنفس شكل Java.' },
        { q: '....... members can be referenced only by the object\'s class methods and those of any subclasses.\na. Public   b. Protected   c. Private   d. Default',
          a: 'الإجابة الرسمية: **b. Protected**. الـ private للكلاس نفسه بس، والـ protected للكلاس وأي كلاس وارث منه، والـ public لأي حد.' },
        { q: '....... is a special kind of methods that are invoked to construct objects.\na. Constructors   b. Method Overloading   c. Method Overriding   d. None of them',
          a: 'الإجابة الرسمية: **a. Constructors**. في PHP بتتكتب `function __construct() { }` وبتشتغل أوتوماتيك أول ما تعمل `new` للكلاس.' },
        { q: 'Create properties and methods that are not invoked by any particular object but rather are shared by all class instances?\na. Global members   b. Static members   c. Local variables   d. All of them',
          a: 'الإجابة الرسمية: **b. Static members**. بتتعرف بـ `static` وبتتنادى بـ `ClassName::member` أو `self::` جوه الكلاس، ومش محتاجة object.' },
    ]);

    add('web-l7', [
        { q: 'Which of the following is a default join type?\na. Right join   b. Inner join   c. Left join   d. None of the above',
          a: 'الإجابة الرسمية: **b. Inner join**. لو كتبت `JOIN` من غير ما تحدد نوع، الافتراضي إنه INNER JOIN.' },
        { q: 'Which of the following SQL statement selects only unique values from \'section\' column of table \'school\'?\na. SELECT section FROM school;   b. SELECT * FROM school;   c. SELECT DISTINCT section FROM school;   d. SELECT ALL section FROM school;',
          a: 'الإجابة الرسمية: **c. `SELECT DISTINCT section FROM school;`**. الـ DISTINCT بتشيل التكرار من النتيجة.' },
        { q: 'What is the purpose of the SQL keyword "DISTINCT" in a SELECT statement?\na. To filter NULL values   b. To retrieve unique values from a column   c. To delete duplicate records   d. To sort the result set',
          a: 'الإجابة الرسمية: **b. To retrieve unique values from a column**. مهم: DISTINCT بتشيل التكرار من نتيجة العرض بس، مش بتحذف صفوف من الجدول.' },
        { q: 'Which one of the following statements is used to create a table?\na. CREATE TABLE table_name (column_name column_type);   b. CREATE table_name (column_type column_name);   c. CREATE table_name (column_name column_type);   d. CREATE TABLE table_name (column_type column_name);',
          a: 'الإجابة الرسمية: **a. `CREATE TABLE table_name (column_name column_type);`**. لازم `CREATE TABLE` بالكامل، والترتيب اسم العمود الأول وبعده نوعه.' },
        { q: 'The SQL LIKE operator is used in which of the following clause?\na. Having   b. Option 2   c. Where   d. Group by',
          a: 'الإجابة الرسمية: **c. Where**. مثال: `SELECT * FROM students WHERE name LIKE "Ah%";` والـ `%` معناها أي حاجة بعد كده.' },
        { q: '....... is a software that facilitates the creation and maintenance of a database.\na. Database Management System   b. Database   c. Database System   d. Relation',
          a: 'الإجابة الرسمية: **a. Database Management System**. الـ DBMS هو البرنامج (زي MySQL Workbench والسيرفر بتاعه) اللي بيدير قواعد البيانات.' },
    ]);
})();
