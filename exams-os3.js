/* OS exam questions: final 2025 (2 Jan 2025) Dr Shadia Sarhan. No official key: answers written by us. */
(function () {
    var S = 'نهائي ٢٠٢٥ (٢ يناير ٢٠٢٥ - د. شادية سرحان)';
    function add(lid, arr) {
        arr.forEach(function (e) { e.src = S; e.mine = true; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    }

    add('os-ch1-l1', [
        { q: 'What is the main function of the command interpreter?\na. to get and execute the next user-specified command   b. to provide the interface between the API and application program   c. to handle the files in operating system   d. none of the mentioned',
          a: 'الإجابة: **a. to get and execute the next user-specified command**. ده الـ shell: بيقرأ الأمر من المستخدم وينفذه، إما بنفسه أو بنداء برنامج.' },
        { q: 'The ........ program initializes all aspects of the system, from CPU registers to device controllers and the contents of main memory, and then starts the operating system.\na. bootstrap   b. main   c. bootloader   d. rom',
          a: 'الإجابة: **a. bootstrap**. نفس المصطلح اللي في المقرر للبرنامج اللي بيشتغل أول ما الجهاز يتفتح.' }
    ]);

    add('os-ch1-l2', [
        { q: 'Context switching is part of\n(A) Interrupt servicing   (B) Interrupt handling   (C) Polling   (D) Spooling',
          a: 'الإجابة الأقرب: **(B) Interrupt handling**. الـ context switch بيحصل جوه معالجة الـ interrupt: الـ kernel بيحفظ حالة العملية الحالية ويسترجع حالة اللي بعدها. (الورقة عليها علامة على A، بس A و B بيتقالوا على نفس المرحلة تقريبًا؛ لو الدكتور بيفرّق بينهم فهو بيعتبر servicing = التعامل مع سبب المقاطعة نفسه.)' },
        { q: 'What type of memory stores data in a swap file on a hard drive?\na. Secondary memory   b. Virtual memory   c. Low memory   d. RAM',
          a: 'الإجابة: **b. Virtual memory**. الـ virtual memory بتدي مساحة منطقية أكبر من الـ RAM، والجزء اللي مش مستخدم بيتخزن في swap file على الهارد.' }
    ]);

    add('os-ch2-l1', [
        { q: 'To access the services of the operating system, the interface is provided by the ______\na. Library   b. System calls   c. Assembly instructions   d. API',
          a: 'الإجابة: **b. System calls**. الـ library والـ API بيلفوا حولين الـ system calls، لكن الوسيلة الفعلية للدخول للكيرنل هي system call.' },
        { q: 'Which system call can be used by a parent process to determine the termination of child process?\na. wait   b. exit   c. fork   d. get',
          a: 'الإجابة: **a. wait**. الـ wait بيوقف الأب لحد ما الطفل يخلص ويرجّعله الـ status.' },
        { q: 'In Unix, which system call creates the new process?\na. create   b. fork   c. new   d. none of the mentioned',
          a: 'الإجابة: **b. fork**. الـ fork بيعمل نسخة من العملية الحالية (الأب)، وبعدها الـ exec بيحمّل برنامج جديد جواها لو مطلوب.' }
    ]);

    add('os-ch3-l1', [
        { q: 'The state of a process is defined by ______\na. the final activity of the process   b. the activity just executed by the process   c. the activity to next be executed by the process   d. the current activity of the process',
          a: 'الإجابة: **d. the current activity of the process**. الحالة بتوصف هو بيعمل إيه دلوقتي: شغال، مستني، جاهز...' },
        { q: 'The child process completes execution, but the parent keeps executing, then the child process is known as ______\na. Orphan   b. Zombie   c. Body   d. Dead',
          a: 'الإجابة: **b. Zombie**. الطفل خلص بس الأب لسه ما استدعاش wait عشان يقرأ حالته، فبيفضل له entry في الجدول. (العكس — الأب يموت والطفل عايش — اسمه orphan.)' },
        { q: 'A Process Control Block (PCB) does not contain which of the following?\na. Code   b. Stack   c. Bootstrap program   d. Data',
          a: 'الإجابة: **c. Bootstrap program**. الـ PCB فيه مؤشرات وعناوين للـ code والـ stack والـ data، لكنه مش بيحتوي البرنامج نفسه ولا الـ bootstrap.' },
        { q: 'The address of the next instruction to be executed by the current process is provided by the\na. CPU registers   b. Program counter   c. Process stack   d. Pipe',
          a: 'الإجابة: **b. Program counter**. الـ PC بيشاور على التعليمة الجاية، وبيتحفظ في الـ PCB مع كل context switch.' },
        { q: 'If a process fails, most operating systems write the error information to a ______\na. new file   b. another running process   c. log file   d. none of the mentioned',
          a: 'الإجابة: **c. log file**. نفس فكرة سؤال ٢٠٢٥ بتاع د. مصطفى: الـ logs هي مكان تتبع الأخطاء.' },
        { q: 'What will happen when a process terminates?\na. It is removed from all queues   b. It is removed from all, but the job queue   c. Its process control block is de-allocated   d. Its process control block is never de-allocated',
          a: 'الإجابة: **a. It is removed from all queues**. وبعدها الـ PCB بيتحرر (لو الأب قرأ حالته) وموارده بتترجع للـ OS. الاختيار c صحيح جزئيًا لكنه بيحصل بعد ما الأب يعمل wait، فالوصف الأشمل هو a.' }
    ]);

    add('os-ch3-l2', [
        { q: 'A process can be terminated due to ______\na. normal exit   b. fatal error   c. killed by another process   d. all of the mentioned',
          a: 'الإجابة: **d. all of the mentioned**. نفس سؤال د. مصطفى في نفس الورقة: exit طبيعي، أو خطأ قاتل، أو عملية تانية قتلتها.' },
        { q: 'In the following cases non-preemptive scheduling occurs?\na. When a process switches from the running state to the ready state   b. When a process goes from the running state to the waiting state   c. When a process switches from the waiting state to the ready state   d. All of the mentioned',
          a: 'الإجابة: **b. running → waiting**. العملية بتسيب الـ CPU بنفسها لما تطلب I/O، والـ scheduler بيختار غيرها من غير ما يقطع حد. الاختيار a هو عكس الـ preemptive بالظبط (المقاطعة اللي بترجّع العملية للـ ready)، و c مش transition للـ CPU أصلاً.' }
    ]);

    add('os-ch3-l3', [
        { q: 'If a process is executing in its critical section, then no other processes can be executing in their critical section. What is this condition called?\na. Mutual exclusion   b. critical exclusion   c. synchronous exclusion   d. asynchronous exclusion',
          a: 'الإجابة: **a. Mutual exclusion**. شرط أساسي في أي حل للـ critical section.' },
        { q: 'What is Interprocess communication?\na. allows processes to communicate and synchronize their actions when using the same address space   b. allows processes to communicate and synchronize their actions   c. allows the processes to only synchronize their actions without communication   d. none of the mentioned',
          a: 'الإجابة: **b**. الـ IPC أعم من إنه يكون على نفس الـ address space: ممكن shared memory (نفس المساحة) أو message passing (مساحات مختلفة).' },
        { q: 'Bounded waiting implies that there exists a bound on the number of times a process is allowed to enter its critical section ______\na. after a process has made a request to enter its critical section and before the request is granted   b. when another process is in its critical section   c. before a process has made a request to enter its critical section   d. none of the mentioned',
          a: 'الإجابة: **a**. Bounded waiting = مفيش عملية تفضل تستنى للأبد: فيه حد أقصى لعدد المرات اللي غيرها يدخل قبله بعد ما طلب.' },
        { q: 'Process synchronization can be done on ______\na. hardware level   b. software level   c. both hardware and software level   d. none of the mentioned',
          a: 'الإجابة: **c. both**. software زي Peterson و semaphores، و hardware زي test-and-set و compare-and-swap و atomic instructions.' },
        { q: 'What are the Requirements of Synchronization mechanisms?',
          a: 'تلات شروط أي حل للـ critical section: ١) **Mutual exclusion**: عملية واحدة بس جوه الـ CS في أي لحظة. ٢) **Progress**: لو الـ CS فاضية ومجموعة عايزة تدخل، لازم واحد منهم يدخل ومحدش يقف blocker من بره. ٣) **Bounded waiting**: فيه حد أقصى للانتظار، فمفيش starvation.' }
    ]);

    add('os-ch4-l1', [
        { q: 'A thread shares its resources (like data section, code section, open files, signals) with ______\na. other process similar to the one that the thread belongs to   b. other threads that belong to similar processes   c. other threads that belong to the same process   d. all of the mentioned',
          a: 'الإجابة: **c. other threads that belong to the same process**. المشاركة جوه نفس العملية بس، والـ threads في عمليات تانية معزولة عنها.' },
        { q: 'The time required to create a new thread in an existing process is ______\na. greater than the time required to create a new process   b. less than the time required to create a new process   c. equal to the time required to create a new process   d. none of the mentioned',
          a: 'الإجابة: **b. less**. مفيش إنشاء لمساحة ذاكرة جديدة ولا PCB كامل، بس stack و registers و program counter.' },
        { q: 'A process having multiple threads of control implies ______\na. it can do more than one task at a time   b. it can do only one task at a time, but much faster   c. it has to use only one thread per process   d. none of the mentioned',
          a: 'الإجابة: **a. it can do more than one task at a time**. ده معنى multithreading: أكتر من مسار تنفيذ جوه نفس البرنامج.' }
    ]);

    add('os-ch5-l1', [
        { q: 'In Operating Systems, which of the following is/are CPU scheduling algorithms?\na. Priority   b. Round Robin   c. Shortest Job First   d. All of the mentioned',
          a: 'الإجابة: **d. All of the mentioned**. التلاتة خوارزميات جدولة CPU معروفة، وكل واحدة ليها ميزة وعيب.' },
        { q: 'Scheduling is done so as to ______\na. increase CPU utilization   b. decrease CPU utilization   c. keep the CPU more idle   d. none of the mentioned',
          a: 'الإجابة: **a. increase CPU utilization**. الهدف الأساسي إن الـ CPU يفضل مشغول، ومعاه تقليل وقت الانتظار والـ response.' },
        { q: 'Orders are processed in the sequence they arrive if ______ rule sequences the jobs.\na. earliest due date   b. slack time remaining   c. first come, first served   d. critical ratio',
          a: 'الإجابة: **c. first come, first served**. الـ FCFS بترتب حسب وقت الوصول، وبالتالي وقت الانتظار بيطول لو العملية الطويلة جت الأول (convoy effect).' },
        { q: 'What is the difference between Round Robin and FCFS as scheduling algorithms?',
          a: 'الـ FCFS بيخلي العملية تاخد الـ CPU لحد ما تخلص، فلو فيه عملية طويلة كل اللي وراها بيستنى. الـ RR بيدي كل عملية شريحة وقت (quantum) وبعدها بيقطعها ويرجعها آخر الطابور، فبيضمن عدالة ووقت استجابة أفضل للكل، لكنه بيدفع تمن الـ context switches. لو الـ quantum أكبر من أطول burst، الـ RR بيبقى FCFS بالظبط.' },
        { q: 'What is the difference between preemptive and non-preemptive scheduling?',
          a: 'في الـ **non-preemptive** العملية بتفضل على الـ CPU لحد ما تخلص أو تسيبها بنفسها (تطلب I/O أو تخرج). في الـ **preemptive** الـ OS بياخد منها الـ CPU غصب عنها لو وصلت عملية أهم (أولوية أعلى أو أقصر)، أو خلص الـ quantum. الـ preemptive أدق في العدالة والاستجابة لكن أغلى في الـ context switching وفيه مشاكل تزامن.' },
        { q: 'What are starvation and aging in OS?',
          a: 'الـ **starvation**: عملية تفضل مستنية الـ CPU فترة طويلة أو للأبد لأن دايماً فيه عمليات أولويتها أعلى أو أقصر منها (مشكلة في priority/SJF). الـ **aging**: الحل — أولوية العملية تزيد كل ما وقت انتظارها يزيد، فتبقى مضمون إنها توصل في وقت معقول.' }
    ]);

    add('os-ch1-l1', [
        { q: 'What is a bootstrap program in the OS?',
          a: 'برنامج صغير متخزن في الـ ROM (أو firmware) بيتنفذ أول ما الجهاز يشتغل: بيعمل فحص للهاردوير (POST)، بيجهّز الأجهزة والـ controllers، بيحمّل الـ kernel من الديسك للذاكرة، وبعدها بيسلم التحكم للـ kernel. من غيره الجهاز مش عارف يبدأ.' }
    ]);

    add('os-ch5-l2', [
        { q: 'Six processes arrive at the same time (0) with burst times and priorities: P1 (burst 9, priority 1), P2 (3, 3), P3 (2, 2), P4 (10, 3), P5 (6, 1), P6 (7, 4). Draw the Gantt charts and calculate the average waiting time for: (a) FCFS, (b) SJF, (c) RR with quantum 2, (d) preemptive priority (lower number = higher priority).',
          a: '**(a) FCFS** (بالترتيب): P1(0-9) P2(9-12) P3(12-14) P4(14-24) P5(24-30) P6(30-37). الانتظار: 0، 9، 12، 14، 24، 30 → المتوسط **14.83 ms**.\n**(b) SJF**: P3(0-2) P2(2-5) P5(5-11) P6(11-18) P1(18-27) P4(27-37). الانتظار: 0، 2، 5، 11، 18، 27 → المتوسط **10.5 ms**.\n**(c) RR q=2**: P1(0-2) P2(2-4) P3(4-6) P4(6-8) P5(8-10) P6(10-12) P1(12-14) P2(14-15) P4(15-17) P5(17-19) P6(19-21) P1(21-23) P4(23-25) P5(25-27) P6(27-29) P1(29-31) P4(31-33) P6(33-34) P1(34-35) P4(35-37). الانتظار: P1=26، P2=12، P3=4، P4=27، P5=21، P6=27 → المتوسط **19.5 ms** (و 19 context switch).\n**(d) preemptive priority**: P1(0-9) P5(9-15) P3(15-17) P2(17-20) P4(20-30) P6(30-37). الانتظار: 0، 17، 15، 20، 9، 30 → المتوسط **15.17 ms**.\nالخلاصة اللي بيتسأل عليها: SJF أقل متوسط انتظار، والـ RR أطولهم لكنه الأعدل في الاستجابة.' }
    ]);
})();
