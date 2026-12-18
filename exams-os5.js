/* OS exam questions: final 2023 (1 Jan 2023) Dr Mostafa Elgendy. No official key: answers written by us. */
(function () {
    var S = 'نهائي ٢٠٢٣ (١ يناير ٢٠٢٣ - د. مصطفى الجندي)';
    function add(lid, arr) {
        arr.forEach(function (e) { e.src = S; e.mine = true; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    }

    add('os-ch3-l1', [
        { q: 'In a timeshare operating system, when the time slot assigned to a process is completed, the process switches from the current state to\na. Ready state   b. Suspended state   c. Terminated state   d. Blocked state',
          a: 'الإجابة: **a. Ready state**. انتهاء الـ quantum مش معناه إن العملية خلصت ولا استنت؛ بترجع للطابور تستنى دورها تاني.' },
        { q: 'Give two main reasons for aborting (terminating) a child process?',
          a: 'أي اتنين من دول: ١) الطفل استهلك موارد أكتر من الحد المسموح. ٢) المهمة اللي اتعمل عشانها بقت مش مطلوبة (الأب قرر يوقفه). ٣) الأب نفسه بيخرج، فالـ OS بيمسح أطفاله معاه.' }
    ]);

    add('os-ch3-l3', [
        { q: 'Talk about general strategies of deadlock prevention?',
          a: 'الوقاية (prevention) معناها نمنع واحد من شروط الـ deadlock الأربعة يحصل من الأساس:\n١) **Mutual exclusion**: صعب نمنعه للأجهزة غير القابلة للمشاركة، بس ممكن نمنعه للموارد القابلة للمشاركة (ملفات للقراءة فقط).\n٢) **Hold and wait**: نجبر العملية تطلب كل مواردها مرة واحدة قبل ما تبدأ، أو تتنازل عن اللي معاها قبل ما تطلب جديد.\n٣) **No preemption**: نسمح بسحب المورد من العملية (زي الـ CPU في الـ preemptive scheduling) أو نطلب منها تسيبه لما تطلب حاجة مش متاحة.\n٤) **Circular wait**: نرتّب الموارد بترقيم ونمنع أي عملية تطلب مورد برقم أقل من اللي معاها، فالدايرة مستحيلة تتكوّن.\nالفرق عن الـ avoidance (زي Banker) إن الوقاية بتلغي الشرط، والـ avoidance بتفحص كل طلب وتقرر تسيبه ولا لأ.' }
    ]);

    add('os-ch5-l2', [
        { q: 'Processes: P1 (arrival 0, burst 8), P2 (arrival 1, burst 4), P3 (arrival 2, burst 9), P4 (arrival 3, burst 5). Draw the Gantt charts and find the average turnaround, average response and average waiting time for (a) non-preemptive SJF, (b) preemptive SJF.',
          a: '**(a) non-preemptive SJF**: P1(0-8) P2(8-12) P4(12-17) P3(17-26).\nالانتظار: 0، 7، 9، 15 → المتوسط **7.75 ms**. الـ turnaround: 8، 11، 24، 14 → المتوسط **14.25 ms**. الـ response زي الانتظار في الـ non-preemptive: **7.75 ms**.\n**(b) preemptive SJF (SRTF)**: P1(0-1) P2(1-5) P4(5-10) P1(10-17) P3(17-26).\nالانتظار: P1=9، P2=0، P3=15، P4=2 → المتوسط **6.5 ms**. الـ turnaround: 17، 4، 24، 7 → المتوسط **13 ms**. الـ response: 0، 0، 15، 2 → المتوسط **4.25 ms**.\nلاحظ إن P1 اتنفذ ١ مللي بس في الأول وبعدها رجع تاني في الآخر — ده الفرق اللي بيبان في الـ preemptive.' }
    ]);

    add('os-ch5-l1', [
        { q: 'ورقة ٢٠٢٣: باقي أسئلة الاختيار من متعدد هي نفسها أسئلة نهائي ٢٠٢٤ (١-١٠ و ١٢-٢٠) تقريبًا بنفس الصياغة.',
          a: 'الورقة بتعيد نفس بنك الأسئلة: cooperating processes، virtualization، preemptive، system calls، blocked→ready، CPU/IO cycle، RR quantum كبير، أساس الـ CPU scheduling، أنواع العمليات، log file، bootstrap، real-time latency، dispatcher، قرارات الجدولة، turnaround، priority، kernel. كلها موجودة في الموقع تحت ورق ٢٠٢٤ و٢٠٢٥ بنفس الإجابات، فمش مكررها هنا تاني عشان الصفحة متبقاش مليانة أسئلة مكررة. الفرق الوحيد في الاختيار من متعدد هو سؤال الـ timeshare اللي فوق.' }
    ]);
})();
