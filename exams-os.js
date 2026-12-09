/* OS exam questions: final 2026 (10 Jan 2026). Answers written by us, no official key in the folder. */
(function () {
    var S = 'نهائي ٢٠٢٦ (١٠ يناير ٢٠٢٦ - د. شادية سرحان و د. مصطفى الجندي)';
    var add = function (lid, arr) {
        arr.forEach(function (e) { e.src = S; e.mine = true; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    };

    add('os-ch1-l1', [
        { q: 'Embedded computers typically run on a ____ operating system.\na. real-time   b. network   c. clustered   d. Windows XP',
          a: 'الإجابة: **a. real-time**. الأجهزة المدمجة (زي الغسالة والراوتر و ABS العربية) ليها وقت استجابة محدد، فبتحتاج real-time OS.' },
        { q: 'The ____ is a program which is loaded at power-up and initializes all aspects of the system.\na. Bootstrap   b. Main   c. Rom   d. Bootloader',
          a: 'الإجابة: **a. Bootstrap**. الكتاب بيسميه bootstrap program: بيتحمّل أول ما الجهاز يشتغل وبيبدأ تشغيل الـ kernel. (لو الاختيار كان bootloader بس، ده نفس الفكرة لكن المصطلح في المقرر هو bootstrap.)' },
        { q: 'Which of the following operating systems runs on a server and provides the server the capability to manage data, users, groups, etc.?\na. Batch OS   b. Network OS   c. Mobile OS   d. Real-time OS',
          a: 'الإجابة: **b. Network OS**. ده اللي بيدير المستخدمين والمجموعات والملفات على سيرفر ويخدم الأجهزة اللي على الشبكة.' },
        { q: 'A process can be terminated due to ____.\na. normal exit   b. fatal error   c. killed by another process   d. all of the mentioned',
          a: 'الإجابة: **d. all of the mentioned**. العملية بتنتهي إما بانتهاء طبيعي (exit) أو بخطأ قاتل أو لما عملية تانية تقتلها.' },
        { q: 'In a multiprocessing system, processes:\na. Are executed one at a time   b. Can share resources efficiently   c. Are executed in parallel   d. Must communicate using inter-process communication (IPC)',
          a: 'الإجابة: **c. Are executed in parallel**. ده الفرق الأساسي: أكتر من CPU فبيتنفذوا فعلاً في نفس اللحظة. (مشاركة الموارد بكفاءة نتيجة للده، ومش شرط إن كل العمليات تتكلم IPC.)' },
        { q: 'What are the benefits of a multiprocessor system؟ (سؤال مقالي)',
          a: '١) **Increased throughput**: بتنفّذ شغل أكتر في نفس الوقت. ٢) **Economy of scale**: الأجهزة بتشارك الذاكرة والـ peripherals، فأرخص من عدة أنظمة منفصلة. ٣) **Increased reliability**: لو معالج وقع، الباقي يكمّل (graceful degradation و fault tolerance). وبيتحققوا بطريقتين: **Symmetric Multiprocessing (SMP)** كل معالج بيعمل نفس الشغل، أو **Asymmetric** معالج رئيسي بيوزّع على الباقي.' }
    ]);

    add('os-ch1-l2', [
        { q: 'What type of memory stores data in a swap file on a hard drive?\na. Secondary memory   b. Virtual memory   c. Low memory   d. RAM',
          a: 'الإجابة: **b. Virtual memory**. الـ swap file على القرص بيكمّل الـ RAM، والـ OS بيدير الاتنين كمساحة عنوان واحدة اسمها virtual memory.' },
        { q: 'What is a trap/exception?\na. hardware generated interrupt caused by an error   b. software generated interrupt caused by an error   c. user generated interrupt caused by an error   d. none of the mentioned',
          a: 'الإجابة: **b. software generated interrupt caused by an error**. الـ trap (أو exception) بيحصل جوه البرنامج نفسه زي القسمة على صفر أو system call، وبيوصل للـ OS كأنه interrupt.' }
    ]);

    add('os-ch2-l1', [
        { q: 'To access the services of the operating system, the interface is provided by the ____.\na. Library   b. System calls   c. Assembly instructions   d. API',
          a: 'الإجابة: **b. System calls**. البرنامج بيطلب خدمة من الكيرنل عن طريق system call، والـ API (زي Win32 أو POSIX) هي الغلاف اللي بينادي الـ system calls.' }
    ]);

    add('os-ch3-l1', [
        { q: 'When a process is in a "Blocked" state waiting for some I/O service. When the service is completed, it goes to the ____.\na. Ready state   b. Terminated state   c. Suspended state   d. Running state',
          a: 'الإجابة: **a. Ready state**. العملية مش بتقفز على الـ running على طول، بترجع للـ ready والـ dispatcher هو اللي يختارها تاني.' },
        { q: '____ is a section of a process that contains memory dynamically allocated during run time.\na. Heap   b. Stack   c. Code   d. Text',
          a: 'الإجابة: **a. Heap**. الـ heap بيتخصص وقت التشغيل بـ malloc/new، أما الـ stack فللدوال والمتغيرات المحلية، والـ text للكود.' },
        { q: 'A process is a program in execution, it exists in main memory, and it may be ____.\na. Independent or cooperating process   b. I/O bound process or CPU bound process   c. OS process or User process   d. All of them',
          a: 'الإجابة: **d. All of them**. التلات تصنيفات كلها صح وبتتستخدم مع بعض لوصف نفس العملية.' },
        { q: 'The entry of all the PCBs of the current processes is in ____.\na. Process Register   b. Program Counter   c. Process Table   d. Process Unit',
          a: 'الإجابة: **c. Process Table**. كل عملية ليها PCB، والـ PCB متخزن في جدول العمليات اللي الكيرنل بيديره.' },
        { q: 'The address of the next instruction to be executed by the current process is provided by the ____.\na. CPU registers   b. Program counter   c. Process stack   d. Pipe',
          a: 'الإجابة: **b. Program counter**. الـ PC بيحمل عنوان التعليمة الجاية، وبيتحفظ في الـ PCB وقت الـ context switch.' },
        { q: 'Most operating systems (including UNIX, Linux, and Windows) identify processes according to a unique ____.\na. Process counter   b. Process state   c. Process number   d. Process identifier',
          a: 'الإجابة: **d. Process identifier (PID)**. رقم فريد بيميز كل عملية، وبيستخدم في kill و ps وغيرها.' },
        { q: 'Which of the following state transitions is NOT possible?\na. Waiting to running   b. Ready to running   c. Waiting to ready   d. Running to waiting',
          a: 'الإجابة: **a. Waiting to running**. العملية لازم تعدّي على الـ ready الأول؛ الانتقال المباشر من waiting لـ running مش موجود في نموذج الحالات الخمسة.' },
        { q: 'What are the different states of a process؟ (ارسم process state diagram مع وصف قصير)',
          a: 'الحالات: **New** (بيتعمل)، **Ready** (مستنية الـ CPU)، **Running** (بتنفّذ)، **Waiting/Blocked** (مستنية I/O أو حدث)، **Terminated** (خلصت).\nالانتقالات: New → Ready (admitted)، Ready → Running (dispatcher)، Running → Ready (انتهى الـ time slice)، Running → Waiting (طلبت I/O)، Waiting → Ready (خلصت الـ I/O)، Running → Terminated (exit).' },
        { q: 'Give three reasons that cause a process to move from the waiting/blocked state.',
          a: '١) خلصت عملية الـ I/O اللي كانت مستنياها. ٢) وصل الحدث أو الـ signal اللي كانت مستنية (زي انتهاء child أو وصول رسالة من عملية تانية). ٣) انتهت مدة الـ timer أو الـ sleep اللي كانت فيه. وفي التلات حالات بتروح للـ **ready** مش للـ running.' }
    ]);

    add('os-ch3-l2', [
        { q: 'The child process completes execution, but the parent keeps executing, then the child process is known as ____.\na. Orphan   b. Zombie   c. Body   d. Dead',
          a: 'الإجابة: **b. Zombie**. الابن خلص لكن الأب لسه ما ناداش wait()، فسجل الابن بيفضل في جدول العمليات. العكس (الأب يموت والابن عايش) اسمه orphan.' },
        { q: 'A ____ saves the state of the currently running process and restores the state of the next process to run.\na. context switch   b. state switch   c. save and restore   d. none of them',
          a: 'الإجابة: **a. context switch**. بيحفظ PCB العملية الحالية ويحمّل PCB العملية الجاية، ووقته overhead لأن الـ CPU مش بينفّذ شغل مفيد خلاله.' }
    ]);

    add('os-ch5-l1', [
        { q: '____ is a scheduling method in which a process can be interrupted whether they have completed their current task or not.\na. Dynamic   b. Non-Preemptive   c. Preemptive   d. None of them',
          a: 'الإجابة: **c. Preemptive**. الـ OS بيقدر يسحب الـ CPU من العملية قبل ما تخلص (زي RR)، أما non-preemptive فبتفضل شغالة لحد ما تخلص أو تعمل block.' },
        { q: 'In the Round Robin (RR) scheduling: if the quantum (q) is too large, then ____.\na. More context switches will occur   b. Scheduling is the same as FCFS   c. The average turnaround time decrease   d. No effect',
          a: 'الإجابة: **b. Scheduling is the same as FCFS**. لو الـ quantum أكبر من أطول burst، كل عملية بتاخد الـ CPU لحد ما تخلص، فتبقى FCFS. ولو الـ q صغير جداً بيزيد الـ context switching.' },
        { q: 'Which of the following is a solution to the problem of indefinite blockage of low-priority processes?\na. Multilevel queue   b. Aging   c. Starvation   d. None of them',
          a: 'الإجابة: **b. Aging**. بنزوّد أولوية العملية كل ما تستنى مدة أطول، فأي عملية قديمة الأولوية في النهاية بتوصل.' }
    ]);

    add('os-ch5-l2', [
        { q: 'Consider the following processes (burst time and arrival time in ms):\nP0: burst 10, arrival 0\nP1: burst 6, arrival 1\nP2: burst 2, arrival 3\nP3: burst 4, arrival 5\nIf the CPU scheduling policy is SJF (non-preemptive), and if two processes have the same time use FCFS: draw the Gantt chart and calculate the average waiting time and average turnaround time.',
          a: 'الـ Gantt chart: **P0 (0-10) → P2 (10-12) → P3 (12-16) → P1 (16-22)**.\nشرح: عند 0 مفيش غير P0 فيشتغل لحد 10. عند 10 المتاح P1(6) و P2(2) و P3(4)، فالأقصر P2. بعدها P3(4) أقصر من P1(6)، وبعدها P1.\n**Waiting time**: P0=0، P1=16−1=15، P2=10−3=7، P3=12−5=7 → المتوسط = (0+15+7+7)/4 = **7.25 ms**.\n**Turnaround time**: P0=10−0=10، P1=22−1=21، P2=12−3=9، P3=16−5=11 → المتوسط = (10+21+9+11)/4 = **12.75 ms**.' }
    ]);
})();
