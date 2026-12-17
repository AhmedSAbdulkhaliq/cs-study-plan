/* OS exam questions: final 2025 (2 Jan 2025) for both doctors. No official key in the folder: answers written by us. */
(function () {
    var M = 'نهائي ٢٠٢٥ (٢ يناير ٢٠٢٥ - د. مصطفى الجندي)';
    var S = 'نهائي ٢٠٢٥ (٢ يناير ٢٠٢٥ - د. شادية سرحان)';
    function add(src, lid, arr) {
        arr.forEach(function (e) { e.src = src; e.mine = true; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    }

    add(M, 'os-ch1-l2', [
        { q: 'Which of the following storage medium is the slowest regarding access speed?\na. Cache   b. Main memory   c. Register   d. Solid state drive',
          a: 'الإجابة: **d. Solid state drive**. الترتيب من الأسرع للأبطأ: Register ← Cache ← Main memory ← SSD ← Hard disk. السؤال بيقول الأبطأ بين الأربعة، فالإجابة الـ SSD.' },
        { q: 'Kernel mode of operating system runs when mode bit is ...........\na. X   b. 1   c. Undefined   d. 0',
          a: 'الإجابة: **d. 0**. الـ mode bit = 0 معناه kernel mode، و = 1 معناه user mode. (بعض الكتب بتعكس الترميز، بس المتعارف عليه في المقرر: صفر للكيرنل.)' },
        { q: 'Boot strap loader is always stored in ...........\na. ROM   b. RAM   c. Cache   d. Disk',
          a: 'الإجابة: **a. ROM**. لازم يبقى في مكان ثابت مش بيتمسح، عشان أول ما الجهاز يشتغل يبدأ منه.' },
        { q: '........... is the process of transferring data without the involvement of the processor itself\na. SSD   b. ALU   c. DMA   d. None of them',
          a: 'الإجابة: **c. DMA** (Direct Memory Access). الـ DMA controller بينقل البيانات بين الذاكرة والجهاز، والـ CPU بيبقى فاضي لشغله.' },
        { q: 'If a process fails, most operating systems write the error information to a .........\na. New file   b. Another running process   c. Batch file   d. Log file',
          a: 'الإجابة: **d. Log file**. ده اللي بيخليك تلاقي سبب المشكلة بعدين في الـ logs.' },
        { q: 'Software may trigger an interrupt by executing a special operation called a ...........\na. System process   b. System calls   c. Assembly instructions   d. API',
          a: 'الإجابة: **b. System calls**. الـ trap/software interrupt بيتولد من system call عشان ينقل التنفيذ لوضع الكيرنل.' }
    ]);

    add(M, 'os-ch3-l1', [
        { q: 'When a process is in a "Blocked" state waiting for some I/O service. When the service is completed, it goes to the ...........\na. Ready state   b. Terminated state   c. Suspended state   d. Running state',
          a: 'الإجابة: **a. Ready state**. العملية مش بتروح للـ CPU على طول؛ بتستنى في طابور الـ ready لحد ما الـ scheduler يختارها.' },
        { q: 'A process is a program in execution, it exists in main memory, and it may be...........\na. Independent or cooperating process   b. I/O bound process or CPU bound process   c. OS process or User process   d. All of them',
          a: 'الإجابة: **d. All of them**. كل التصنيفات دي بتتقال على العمليات، كل واحد من زاوية مختلفة.' },
        { q: 'What is the meaning of a Process Control Block (PCB)?',
          a: 'الـ PCB هو بنية بيانات في الكيرنل بتمثل العملية: فيها process state، الـ program counter، الـ registers، معلومات الـ scheduling (priority)، معلومات الذاكرة، معلومات الـ accounting، وحالة ملفاتها المفتوحة. هو الهوية اللي الـ OS بيتعامل بيها مع العملية، وبيتبني أول ما العملية تتخلق وبيتغير مع كل context switch.' },
        { q: 'What are the three main reasons for aborting (terminating) a child process?',
          a: '١) الطفل استخدم موارد أكتر من المسموح ليه. ٢) المهمة اللي اتعمل عشانها بقت مش مطلوبة (الأب خلص أو قرر يوقفها). ٣) الأب نفسه انتهى، والـ OS مش بيسمح لطفل يكمل لوحده (في الأنظمة اللي بتقتل الأطفال مع الأب).' }
    ]);

    add(M, 'os-ch1-l1', [
        { q: 'Multi programmed batch systems, the objective is to maximize ..........., whereas in Time-Sharing systems, the objective is to minimize .........\na. Response time, processor use   b. Processor use, response time   c. Response time, memory usage   d. Memory usage and response time',
          a: 'الإجابة: **b. Processor use, response time**. الـ batch عايز الـ CPU يبقى مشغول على طول (maximize utilization)، والـ time-sharing عايز المستخدم يستلم رد بسرعة (minimize response time).' },
        { q: 'The ........... is a program which is loaded at power-up and initializes all aspects of the system\na. Bootstrap   b. Main   c. Rom   d. Bootloader',
          a: 'الإجابة: **a. Bootstrap**. بيبدأ من الـ ROM، بيعمل فحص للهاردوير ويحمّل الـ kernel في الذاكرة وبعدها بيسلم له التحكم.' },
        { q: 'Which of the following contains the addresses of all the service routines?\na. Interrupt vector   b. Page table   c. System call table   d. File descriptor table',
          a: 'الإجابة: **a. Interrupt vector**. جدول في الذاكرة، كل عنصر فيه عنوان روتين الخدمة الخاص بنوع معين من الـ interrupts.' }
    ]);

    add(M, 'os-ch3-l2', [
        { q: 'The portion of the process scheduler that dispatches processes is concerned with assigning .........\na. Ready processes to waiting queue   b. Running processes to blocked queue   c. Ready processes to CPU   d. All of them',
          a: 'الإجابة: **c. Ready processes to CPU**. الـ dispatcher هو اللي بيسلم الـ CPU فعليًا للعملية اللي الـ scheduler اختارها.' },
        { q: 'In priority scheduling algorithm, when a process arrives at the ready queue, its priority is compared with the priority of\na. All process   b. Currently running process   c. Parent process   d. Init process',
          a: 'الإجابة: **b. Currently running process**. ده أساس الـ preemptive priority: العملية الجديدة بتنافس اللي شغالة دلوقتي، ولو أولوية أعلى بتاخد منها الـ CPU.' }
    ]);

    add(M, 'os-ch3-l3', [
        { q: 'A blocking send() and blocking receive() is known as a(n)?\na. Blocked message   b. Synchronized message   c. rendezvous   d. Asynchronous message',
          a: 'الإجابة: **c. rendezvous**. الاتنين بيستنوا بعض: المرسل مستني المستقبل ياخد، والمستقبل مستني الرسالة، فلما يتقابلوا بيسلمها له في اللحظة.' }
    ]);

    add(M, 'os-ch5-l1', [
        { q: '........... is a scheduling method in which a process can be interrupted whether they have completed their current task or not.\na. Dynamic   b. Non-Preemptive   c. Preemptive   d. None of them',
          a: 'الإجابة: **c. Preemptive**. الـ preemptive بياخد الـ CPU من العملية حتى لو لسه مخلصتش، لو ظهرت عملية أهم.' },
        { q: 'In the Round Robin (RR) scheduling: if the quantum(q) is too large, then .........\na. More context switches will occur   b. Scheduling is the same as FCFS   c. The average turnaround time decrease   d. No effect',
          a: 'الإجابة: **b. Scheduling is the same as FCFS**. لو الـ quantum أكبر من أطول burst، كل عملية هتخلص في دورها، فتبقى FCFS بالظبط. (ولو الـ quantum صغير جدًا بيزيد الـ context switches.)' },
        { q: 'Which of the following is a solution to the problem of indefinite blockage of low-priority processes?\na. Multilevel queue   b. Aging   c. Starvation   d. None of them',
          a: 'الإجابة: **b. Aging**. كل ما العملية تستنى أكتر أولويتها تزيد، فمستحيل تفضل مستنية للأبد.' }
    ]);

    add(M, 'os-ch5-l2', [
        { q: 'Consider the set of processes: P1 (arrival 0, burst 5), P2 (arrival 1, burst 7), P3 (arrival 3, burst 4). If the scheduling policy is RR with quantum 2, how many context switches are done?',
          a: 'الـ Gantt: P1(0-2) P2(2-4) P1(4-6) P3(6-8) P2(8-10) P1(10-11) P3(11-13) P2(13-15) P2(15-16). عدد الـ context switches = **7** بعد أول تحميل للـ CPU (8 لو حسبت أول تحميل كمان). لاحظ إن P2 خد دورين ورا بعض في الآخر (13-15 و 15-16) من غير switch لأنه كان لوحده في الطابور.' },
        { q: 'Processes: P0 (arrival 0, burst 10), P1 (arrival 1, burst 6), P2 (arrival 3, burst 2), P3 (arrival 5, burst 4). If the policy is SJF preemptive and FCFS on ties, draw the Gantt chart and calculate the average waiting time.',
          a: 'الـ Gantt: P0(0-1) P1(1-3) P2(3-5) P1(5-9) P3(9-13) P0(13-22).\nالانتظار: P0 = 22-0-10 = 12، P1 = 9-1-6 = 2، P2 = 5-3-2 = 0، P3 = 13-5-4 = 4.\nالمتوسط = (12+2+0+4)/4 = **4.5 ms**. الفكرة: SJF preemptive = أقصر وقت متبقي، فبيفصل P0 لما P1 ييجي، وبعدها P2 ياخد من P1.' },
        { q: 'Processes: P1 (arrival 0, burst 8, priority 4), P2 (arrival 2, burst 6, priority 1), P3 (arrival 2, burst 1, priority 2), P4 (arrival 1, burst 9, priority 2). If the policy is preemptive priority (lower number = higher priority, SJF on ties), draw the Gantt chart and calculate average waiting and turnaround time.',
          a: 'الـ Gantt: P1(0-1) P4(1-2) P2(2-8) P3(8-9) P4(9-17) P1(17-24).\nالانتظار: P1 = 16، P2 = 0، P3 = 6، P4 = 7 → المتوسط **7.25 ms**.\nالـ turnaround: P1 = 24، P2 = 6، P3 = 7، P4 = 16 → المتوسط **13.25 ms**.\nP3 سبقت P4 عند الثانية 8 لأن الاتنين أولوية 2، والتي-break هو SJF فـ P3 (burst 1) قبل P4 (burst 8).' }
    ]);

    add(M, 'os-ch3-l1', [
        { q: 'Draw the state diagram of a process from its creation to termination, including all transitions, and briefly elaborate every state and every transition.',
          a: 'الحالات الخمسة: **New** (اتعملت لسه)، **Ready** (مستنية الـ CPU)، **Running** (شغالة على الـ CPU)، **Waiting/Blocked** (مستنية I/O أو event)، **Terminated** (خلصت).\nالانتقالات: New→Ready (admitted)، Ready→Running (dispatched)، Running→Ready (interrupt / انتهى الـ quantum)، Running→Waiting (طلب I/O)، Waiting→Ready (خلص الـ I/O)، Running→Terminated (exit).\nملاحظة مهمة للامتحان: Waiting→Running مستحيلة، ولازم تعدي على Ready الأول.' },
        { q: 'Give three reasons that cause a process to move from the waiting/blocked state.',
          a: 'أي سبب معناه إن الـ event اللي كانت مستنياه حصل: ١) خلص عملية I/O كانت طالبها (قراءة/كتابة). ٢) وصلت إشارة أو رسالة من عملية تانية (signal / IPC message). ٣) انتهى الـ timer أو الـ resource اللي كانت مستنية تتاح (مثال: قفل على ملف). في الحالات دي بتروح للـ Ready مش للـ Running.' }
    ]);

    add(M, 'os-ch4-l1', [
        { q: 'Make sure to clarify the differences between Process and thread.',
          a: 'العملية برنامج شغال وليها مساحة ذاكرة وعنوان خاص بيها و PCB كامل، وأي تبديل بينها وبين عملية تانية بياخد context switch تقيل. الـ thread وحدة تنفيذ جوه العملية: بيشارك مع اخواته الـ code والـ data والملفات المفتوحة، وبيكون له هو بس stack و registers و program counter. إنشاء thread أرخص وأسرع من إنشاء process، والتواصل بين threads أسهل لأنه على نفس الذاكرة، لكن خطر: أي thread بيبوّظ الذاكرة المشتركة بيأثر على الكل.' }
    ]);
})();
