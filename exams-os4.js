/* OS exam questions: final 2024 (1 Jan 2024) Dr Mostafa Elgendy. No official key: answers written by us. */
(function () {
    var S = 'نهائي ٢٠٢٤ (١ يناير ٢٠٢٤ - د. مصطفى الجندي)';
    function add(lid, arr) {
        arr.forEach(function (e) { e.src = S; e.mine = true; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    }

    add('os-ch3-l1', [
        { q: 'The purpose of cooperating processes is ......\na. Information Sharing   b. Convenience   c. Computation Speed-Up   d. All of them',
          a: 'الإجابة: **d. All of them**. التعاون بين العمليات بيخدم التلاتة: مشاركة البيانات، تقسيم الشغل، وتسهيل بناء البرنامج.' },
        { q: 'When a process is in a "Blocked" state waiting for some I/O service. When the service is completed, it goes to the ...........\na. Ready state   b. Terminated state   c. Suspended state   d. Running state',
          a: 'الإجابة: **a. Ready state**. مش للـ Running مباشرة، لازم تستنى دورها في طابور الـ ready.' },
        { q: 'A process is a program in execution, it exists in main memory, and it may be...........\na. Independent or cooperating process   b. I/O bound process or CPU bound process   c. OS process or User process   d. All of them',
          a: 'الإجابة: **d. All of them**.' },
        { q: 'If a process fails, most operating systems write the error information to a .........\na. New file   b. Another running process   c. Batch file   d. Log file',
          a: 'الإجابة: **d. Log file**.' }
    ]);

    add('os-ch1-l1', [
        { q: '......... is a technology that allows operating systems to run applications within other operating systems.\na. Database   b. Wireless   c. None of them   d. Virtualization',
          a: 'الإجابة: **d. Virtualization**. الـ VM بتشغل نظام كامل جوه نظام، وده أساس السحابة.' },
        { q: 'Which of the following programs runs all the time on the computer?\na. Compiler   b. Assembler   c. Text editor   d. Kernel',
          a: 'الإجابة: **d. Kernel**. الـ kernel هو البرنامج الوحيد اللي بيفضل شغال طول الوقت وبيدير كل حاجة.' },
        { q: 'For real time operating systems, interrupt latency should be ...........\na. Zero   b. Minimal   c. Maximum   d. None of them',
          a: 'الإجابة: **b. Minimal**. الـ real-time بيحتاج استجابة في وقت محدد، فأي تأخير في معالجة المقاطعة بيبقى خطر.' },
        { q: '........ consists of everything below the system-call interface and above the physical hardware.\na. The Kernel   b. The software   c. The system   d. None of them',
          a: 'الإجابة: **a. The Kernel**. الـ kernel هو الطبقة اللي تحت الـ system-call interface وفوق الهاردوير مباشرة.' }
    ]);

    add('os-ch1-l2', [
        { q: 'DMA facility is required to increase the speed of data transfer between the ----------------\na. Processor and input output devices   b. Memory and input output devices   c. Processor and memory   d. Memory and register',
          a: 'الإجابة: **b. Memory and input output devices**. الـ DMA بينقل البيانات مباشرة بين الذاكرة والجهاز من غير ما يمررها على الـ CPU.' }
    ]);

    add('os-ch2-l1', [
        { q: 'To access the services of the operating system, the interface is provided by the ...........\na. Library   b. System calls   c. Assembly instructions   d. API',
          a: 'الإجابة: **b. System calls**.' },
        { q: 'Whenever a process needs I/O to or from a disk it issues a ...........\na. A special procedure   b. A system call to the CPU   c. System call to the operating system   d. All of them',
          a: 'الإجابة: **c. System call to the operating system**. العملية بتطلب من الـ OS، والـ OS هي اللي بتكلم الـ device driver.' }
    ]);

    add('os-ch3-l2', [
        { q: 'CPU scheduling decisions may take place when a process ...........\na. Switches from running to waiting state   b. Switches from running to ready state   c. Switches from waiting to ready   d. All of them',
          a: 'الإجابة: **d. All of them**. التلاتة حالات بيتاخد فيها قرار جدولة. (الأول والتالت non-preemptive، والتاني preemptive.)' },
        { q: 'Which module gives control of the CPU to the process selected by the short-term scheduler?\na. Dispatcher   b. Interrupt   c. Scheduler   d. None of them',
          a: 'الإجابة: **a. Dispatcher**. الـ dispatcher هو اللي بينفذ القرار: context switch، الرجوع لوضع المستخدم، والقفز لمكان البرنامج.' }
    ]);

    add('os-ch3-l1', [
        { q: 'Process execution consists of a cycle of ...........\na. CPU burst then IO burst   b. IO burst then CPU burst   c. CPU burst then CPU burst then IO burst   d. None of them',
          a: 'الإجابة: **a. CPU burst then IO burst**. العملية بتشتغل شوية على الـ CPU وبعدها تطلب I/O، والعكس بيتكرر.' },
        { q: 'The ........... of a process contains temporary data such as function parameters and return addresses.\na. Stack   b. Program counter   c. Text section   d. Data section',
          a: 'الإجابة: **a. Stack**.' },
        { q: 'The ........... is a program which is loaded at power-up and initializes all aspects of the system.\na. Bootstrap   b. Main   c. Rom   d. Bootloader',
          a: 'الإجابة: **a. Bootstrap**.' },
        { q: 'Which of the following contains the addresses of all the service routine?\na. Interrupt vector   b. Page table   c. System call table   d. File descriptor table',
          a: 'الإجابة: **a. Interrupt vector**.' },
        { q: 'The interval from the time of submission of a process to the time of completion is termed as ...........\na. Waiting time   b. Throughput   c. Response time   d. Turnaround time',
          a: 'الإجابة: **d. Turnaround time**. = وقت الانتظار + وقت التنفيذ الفعلي (+ أي I/O).' },
        { q: 'Which of the following contains dynamically allocated data during program run time?\na. Text section   b. Data section   c. Heap section   d. Stack section',
          a: 'الإجابة: **c. Heap section**. الـ stack للاستدعاءات والمتغيرات المحلية، والـ heap للـ malloc وما شابهها.' }
    ]);

    add('os-ch5-l1', [
        { q: '........... is a scheduling method in which a process can be interrupted whether they have completed their current task or not.\na. Dynamic   b. Non-Preemptive   c. Preemptive   d. None of them',
          a: 'الإجابة: **c. Preemptive**.' },
        { q: 'In the Round Robin (RR) scheduling: if the quantum(q) is too large, then .........\na. More context switches will occur   b. Scheduling is the same as FCFS   c. The average turnaround time decrease   d. No effect',
          a: 'الإجابة: **b. Scheduling is the same as FCFS**.' },
        { q: 'CPU scheduling is the basis of ...........\na. Larger memory sized systems   b. Multiprogramming operating systems   c. None of them   d. All of them',
          a: 'الإجابة: **b. Multiprogramming operating systems**. من غير جدولة مفيش أكتر من عملية بتتشارك الـ CPU، فمفيش multiprogramming.' },
        { q: 'In priority scheduling algorithm, when a process arrives at the ready queue, its priority is compared with the priority of\na. All process   b. Currently running process   c. Parent process   d. Init process',
          a: 'الإجابة: **b. Currently running process**.' },
        { q: 'Which of the following is a solution to the problem of indefinite blockage of low-priority processes?\na. Multilevel queue   b. Aging   c. Starvation   d. None of them',
          a: 'الإجابة: **b. Aging**.' }
    ]);

    add('os-ch3-l3', [
        { q: 'Define direct and indirect communication between processes, and clarify the difference between them.',
          a: 'في **direct communication** المرسل بيحدد المستقبل بالاسم (send(P2, msg))، والاتصال بيبقى بين اتنين معروفين، وكل زوج بيعمل link خاص. في **indirect communication** الرسالة بتروح لصندوق رسائل (mailbox) والمرسل مش عارف مين هيقرأها: send(mailbox, msg) و receive(mailbox, msg). الميزة إن الاتصال مرن وأكتر من عملية تقدر تتشارك نفس الصندوق، والعيب إن الصندوق محتاج إدارة (مين يملكه وإمتى يتمسح).' }
    ]);

    add('os-ch5-l2', [
        { q: 'Processes: P1 (arrival 0, burst 5), P2 (arrival 1, burst 7), P3 (arrival 3, burst 4). If the policy is RR with quantum 2, how many context switches are done?',
          a: 'الـ Gantt: P1(0-2) P2(2-4) P1(4-6) P3(6-8) P2(8-10) P1(10-11) P3(11-13) P2(13-15) P2(15-16). عدد الـ context switches = **7** بعد أول تحميل (8 لو حسبت أول تحميل).' },
        { q: 'Processes with arrival, burst and priority: P1 (0, 4, 2), P2 (1, 3, 3), P3 (2, 1, 4), P4 (3, 5, 5), P5 (4, 2, 5). Higher number = higher priority. Draw the Gantt chart and find average turnaround and average waiting time for (a) priority non-preemptive, (b) priority preemptive.',
          a: '**(a) non-preemptive**: P1(0-4) P4(4-9) P5(9-11) P3(11-12) P2(12-15). الانتظار: 0، 1، 5، 9، 11 → المتوسط **5.2 ms**، والـ turnaround المتوسط 8.2 ms.\n**(b) preemptive**: P1(0-1) P2(1-2) P3(2-3) P4(3-8) P5(8-10) P2(10-12) P1(12-15). الانتظار: P1=11، P2=8، P3=0، P4=0، P5=4 → المتوسط **4.6 ms**، والـ turnaround المتوسط **7.6 ms**.\nلاحظ إن P4 و P5 أولوية 5، والتعادل بيتحل بالوصول الأول (P4 قبل P5).' }
    ]);
})();
