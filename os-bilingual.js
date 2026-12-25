/* Bilingual layer for the OS lessons: Arabic stays as it is, English is added per block.
   spec.b / spec.p are aligned to the block index; spec.q is aligned to the question index. */
(function () {
    function setBlocks(list, spec) {
        if (!list || !spec) return;
        spec.forEach(function (v, i) {
            var b = list[i];
            if (!b || v === null || v === undefined) return;
            if (typeof v === 'string') b.en = v;
            else if (Array.isArray(v)) b.enItems = v;
            else if (v.head && v.rows) { b.enHead = v.head; b.enRows = v.rows; }
            else if (v.en) { b.en = v.en; if (v.title) b.enTitle = v.title; }
        });
    }
    function setQs(list, spec) {
        if (!list || !spec) return;
        spec.forEach(function (v, i) {
            var q = list[i];
            if (!q || !v) return;
            if (v.q) q.qe = v.q;
            if (v.a) q.ae = v.a;
        });
    }
    function lesson(id, spec) {
        var l = LESSONS[id];
        if (!l) return;
        setBlocks(l.blocks, spec.b);
        setBlocks(l.practical, spec.p);
        setQs(l.questions, spec.q);
    }

    lesson('os-ch1-l1', {
        b: [
            "The OS is a program that acts as an intermediary between the user and the hardware. It has three objectives: execute user programs, make the computer system convenient to use, and use the hardware efficiently.",
            "1. The four components of a computer system",
            ["**Hardware**: the CPU, memory and I/O devices, which provide the basic computing resources.",
             "**Operating system**: controls and coordinates the use of hardware among application programs and users.",
             "**Application programs**: define the ways in which the resources are used to solve the users' problems, such as word processors, compilers, browsers and database systems.",
             "**Users**: people, machines or other computers."],
            "The operating system is a program that acts as an intermediary between a user of a computer and the computer hardware. It is not part of the hardware and it is not an ordinary application: it is the layer in between.",
            "2. What the operating system does",
            ["**Resource manager**: allocates the CPU, memory and I/O devices among programs and users.",
             "**Control program**: controls the execution of programs and prevents errors and improper use of the computer.",
             "**Hides the details**: the programmer writes `open(\"file.txt\")` instead of talking to the disk directly; the OS performs the details."],
            "3. Multiprogramming and multitasking",
            "A single user cannot keep the CPU and the I/O devices busy at all times, so the operating system does two things:",
            ["**Multiprogramming**: organizes jobs so that the CPU always has one to execute; a subset of the jobs is kept in memory, and when a job has to wait for I/O the CPU switches to another job.",
             "**Multitasking (timesharing)**: a logical extension of multiprogramming in which the CPU switches jobs so frequently that users can interact with each program while it is running; the response time should be less than one second."],
            "4. Dual mode: the basis of OS protection",
            "To protect itself and the other components, the hardware provides a **mode bit** that indicates whether the system is in user mode or kernel mode.",
            ["User code executes in **user mode** and operating-system code executes in **kernel mode**.",
             "Some instructions, called **privileged instructions**, execute only in kernel mode.",
             "A user program cannot change the mode bit itself: a **system call** switches the system to kernel mode, and the return from the call switches it back to user mode.",
             "**Timer**: to prevent a program from looping forever, the OS sets a counter that is decremented by the clock; when it reaches zero an interrupt is raised and control returns to the operating system."]
        ],
        p: [
            "See this on your own machine (Linux)", null,
            ["`uname -a` shows the kernel name and version, and the kernel is the core part of the operating system.",
             "`ps aux` lists the processes, each with a PID, an owner and a state.",
             "These commands talk to the kernel through system calls; you never touch the hardware directly."]
        ],
        q: [
            { q: "Define the operating system and state its three objectives.",
              a: "A program that acts as an intermediary between the user and the hardware. Its objectives are to execute user programs and make solving user problems easier, to make the computer system convenient to use, and to use the computer hardware in an efficient manner." },
            { q: "List the four components of a computer system.",
              a: "Hardware (CPU, memory and I/O devices), the operating system (controls and coordinates), application programs (define how resources are used) and users (people, machines or other computers)." },
            { q: "What is the difference between multiprogramming and multitasking?",
              a: "Multiprogramming organizes jobs so the CPU always has one to execute, switching to another job when the running one waits for I/O. Multitasking is a logical extension of it with very fast switching, so users can interact with each program while it runs, and the response time is kept under about one second." },
            { q: "What is the function of the mode bit?",
              a: "It distinguishes user mode from kernel mode. User code runs in user mode and OS code in kernel mode, privileged instructions execute only in kernel mode, and this protects the operating system from user programs." },
            { q: "How does the OS stop a program from taking over the CPU forever?",
              a: "With a timer: the OS sets a counter that the clock decrements, and when it reaches zero an interrupt occurs and control returns to the OS, so a program that exceeds its time is stopped." },
            { q: "Why is the system call essential to the dual-mode scheme?",
              a: "It is the only legitimate way for user code to request a kernel service: it switches the mode to kernel, and the return from the call switches it back to user mode. Without it a user program could not change the mode bit." }
        ]
    });

    lesson('os-ch1-l2', {
        b: [
            "An interrupt is a signal sent to the CPU meaning \"stop what you are doing and look at this\". The whole operating system is built on receiving interrupts and handling them.",
            "1. Computer-system organization",
            ["**CPU** executes instructions and contains registers that hold the data currently in use.",
             "**Device controllers** connect the I/O devices to the bus, and each controller has a local buffer.",
             "The **bootstrap program** is the first program that runs at start-up; it loads the kernel into memory.",
             "**Interrupt**: when a device finishes an operation it sends a signal to the CPU over the bus; the CPU stops, executes the interrupt handler and then resumes."],
            "2. Storage hierarchy",
            "Storage is organized from fastest, most expensive and smallest to slowest, cheapest and largest: registers, then cache, then main memory (RAM), then SSD, then hard disk, then magnetic tape. The OS is responsible for placing data in the right level, because the speed gap between registers and disk is enormous.",
            "3. Computer-system architecture",
            ["**Single-processor**: one main processor.",
             "**Multiprocessor (parallel)**: more than one CPU sharing memory, with the advantages of increased throughput, economy of scale and increased reliability, since the failure of one processor does not halt the system.",
             "**Multicore**: several cores on the same chip.",
             "**Clustered**: several machines share storage and work as a single system.",
             "**NUMA**: non-uniform memory access, where each processor has memory that is closer to it and therefore faster."],
            "4. Virtualization and distributed systems",
            ["**Virtualization**: a VMM (hypervisor) lets one machine run several operating systems at the same time, each believing it is on its own machine.",
             "**Distributed system**: a collection of separate machines connected by a network that appears to the user as a single system.",
             "**Computing environments**: client-server, peer-to-peer, cloud and mobile environments."],
            "An interrupt is not an error; it is the normal mechanism of coordination. A trap or exception is a kind of interrupt whose source is the program itself, such as division by zero, rather than an external device."
        ],
        p: [
            "Observe interrupts and resources", null,
            ["`/proc/interrupts` lists every interrupt, the device that raised it and how many times it occurred.",
             "`lscpu` shows the number of cores, which is multiprocessor in its smallest form.",
             "`lsblk` shows the storage hierarchy: the disks and their partitions."]
        ],
        q: [
            { q: "What is an interrupt and why does the OS need it?",
              a: "A signal from the hardware to the CPU indicating that an event needs attention. The OS needs it because it does not poll: it waits for the signal, then executes the interrupt handler and returns to the interrupted work." },
            { q: "What is the job of the bootstrap program?",
              a: "It is the first code to run when the machine is switched on; it locates the kernel, loads it into memory and starts its execution." },
            { q: "Order storage from fastest to slowest.",
              a: "Registers, cache, main memory (RAM), SSD, hard disk, magnetic tape." },
            { q: "Give three advantages of multiprocessor systems.",
              a: "Increased throughput (more work done in the same time), economy of scale because the devices and storage are shared, and increased reliability because the failure of one processor does not stop the system." },
            { q: "What is the difference between virtualization and a distributed system?",
              a: "Virtualization lets one machine run several isolated operating systems through a hypervisor. A distributed system is a set of real machines connected by a network that appears to the user as a single machine." },
            { q: "What is the difference between an interrupt and a trap?",
              a: "An interrupt comes from an external device, such as the completion of an I/O operation, while a trap comes from the program itself, such as a division by zero or a system call. Both are handled in roughly the same way." }
        ]
    });

    lesson('os-ch2-l1', {
        b: [
            "Operating-system services fall into two groups: services for the user (user interface, program execution, I/O, file systems, communications, error detection) and services for the system itself (resource allocation, accounting, protection and security). Programs request them with system calls.",
            "1. Services that are helpful to the user",
            ["**User interface**: command-line interface, graphical user interface, touch screen or batch.",
             "**Program execution**: load a program into memory and run it, ending it either normally or with an error.",
             "**I/O operations**: reading and writing files or devices.",
             "**File-system manipulation**: creating, reading and deleting files and directories, and managing permissions.",
             "**Communications**: exchanging data between processes, either by shared memory or by message passing.",
             "**Error detection**: detecting errors in the hardware, memory and programs and taking the appropriate action."],
            "2. Services that exist for the system itself",
            ["**Resource allocation**: allocating CPU cycles, memory, files and I/O devices among users and jobs.",
             "**Accounting (logging)**: recording which user used what and how much.",
             "**Protection and security**: preventing unauthorized access and protecting data.",
             "**Communication between systems** over a network."],
            "3. System calls",
            "A system call is the only way a program can request a service from the kernel. Most programming is not written against system calls directly; it uses an **API** such as POSIX or Win32, and the API calls the system call.",
            ["**Process control**: `fork`, `exec`, `exit`, `wait`, for creating and terminating processes.",
             "**File management**: `open`, `read`, `write`, `close`, `unlink`.",
             "**Device management**: `ioctl`, `read`, `write`.",
             "**Information maintenance**: `getpid`, `alarm`, `sleep`.",
             "**Communications**: `pipe`, `shmget`, `mmap`, `socket`.",
             "**Protection**: `chmod`, `umask`, `chown`."],
            "The program places the system-call number in a register and executes a trap instruction that switches the mode to kernel. The kernel looks the service up in the system-call table, executes it, returns the result and switches the mode back to user.",
            "4. How the kernel itself is structured",
            ["**Monolithic**: all services in one large kernel, roughly like Linux; fast but hard to modify.",
             "**Microkernel**: the minimum of services in the kernel and the rest in user space; easier to extend and safer, but slower because of the message passing.",
             "**Modules**: a kernel that loads additional parts at run time, such as Linux kernel modules.",
             "**Layered** and **hybrid**: a hierarchy of layers, or a mixture, as in Windows and macOS."]
        ],
        p: [
            "See the system calls yourself", null,
            ["`strace` shows the openat, read, write and close calls that `ls` actually performs.",
             "`man 2 open` opens section 2, which is reserved for system calls; section 3 is for library functions.",
             "`ulimit -a` shows the limits the OS places on processes, which are a form of resource protection."]
        ],
        q: [
            { q: "Name five OS services that are helpful to the user.",
              a: "User interface, program execution, I/O operations, file-system manipulation, communications and error detection; any five of them." },
            { q: "What is the difference between user services and system services?",
              a: "User services are used directly by users and programs, such as the interface, files and I/O. System services keep the system itself healthy, such as resource allocation, accounting, protection and security." },
            { q: "What is a system call, and why do we use an API instead?",
              a: "A system call is the formal request to the kernel for a service. We program against an API such as POSIX because it is easier to use and portable between systems, and the API translates the request into system calls." },
            { q: "Give system calls for creating a process and for working with a file.",
              a: "Process creation: fork, exec, exit and wait. Files: open, read, write, close and unlink." },
            { q: "What is the difference between a microkernel and a monolithic kernel?",
              a: "A monolithic kernel places all services in the kernel, so it is fast but large and hard to modify. A microkernel keeps the minimum in the kernel and moves the rest to user space, which is easier to extend and safer but slower because of the message passing." },
            { q: "What is the role of the mode bit in a system call?",
              a: "The trap instruction switches the mode from user to kernel so the kernel can perform the service, and the return from the system call switches it back to user mode, which keeps the user from executing privileged instructions." }
        ]
    });

    lesson('os-ch3-l1', {
        b: [
            "A program is a passive file on disk; a process is a program that is actually running in memory. A process passes through five states, and the OS manages each one through its PCB.",
            "1. A program is not a process",
            "A program is a **passive** entity stored on disk as an executable file. A process is an **active** entity: the program becomes a process when the executable is loaded into memory. One program can become several processes, for example when five users run the same program.",
            "2. The parts of a process in memory",
            ["**Text section**: the program code itself.",
             "**Program counter and registers**: the current activity, meaning the next instruction and the values held in the registers.",
             "**Stack**: temporary data such as function parameters, return addresses and local variables.",
             "**Data section**: global variables.",
             "**Heap**: memory allocated dynamically at run time, as with malloc."],
            "From the top down: stack, then heap, then data, and text at the bottom. The stack grows downwards and the heap grows upwards; if they meet, the process has run out of memory.",
            "3. The five process states",
            ["**New**: the process is being created.",
             "**Ready**: waiting to be assigned to a processor; it is not running but everything it needs is ready.",
             "**Running**: instructions are being executed on the CPU.",
             "**Waiting**: waiting for some event to occur, such as the completion of an I/O operation.",
             "**Terminated**: the process has finished execution."],
            "Ready means waiting for the CPU. Waiting means waiting for something else entirely, such as I/O or a signal. A process moves from Waiting to Ready, never directly to Running.",
            "4. The process control block (PCB)",
            "The PCB, also called the task control block, is where the OS stores all the information about a process. When the process is suspended, its PCB represents it.",
            ["**Process state**: running, waiting or another state.",
             "**Program counter**: the location of the next instruction.",
             "**CPU registers**: the contents of every register for that process.",
             "**CPU-scheduling information**: priority and pointers to scheduling queues.",
             "**Memory-management information**: the memory allocated to the process.",
             "**Accounting information**: CPU time used, elapsed time and time limits.",
             "**I/O status information**: devices allocated and files opened."]
        ],
        p: [
            "Look at processes on Linux", null,
            ["The `STAT` column is the process state: R running, S sleeping, Z zombie, T stopped.",
             "`PPID` is the parent process id; every process has a parent except the first one, PID 1.",
             "`/proc/<pid>/status` is that process's PCB as the kernel sees it: state, memory and threads."]
        ],
        q: [
            { q: "What is the difference between a program and a process?",
              a: "A program is a passive entity stored on disk as an executable file, while a process is an active entity: the program in execution in memory. A program becomes a process when it is loaded into memory, and one program can give rise to several processes." },
            { q: "List the parts of a process in memory.",
              a: "Text (the code), the program counter and registers (the current activity), the stack (temporary data and local variables), the data section (global variables) and the heap (dynamically allocated memory)." },
            { q: "List the five process states.",
              a: "New, Ready, Running, Waiting and Terminated." },
            { q: "What is the difference between the Ready state and the Waiting state?",
              a: "Ready means the process is prepared to run and is only waiting for the CPU. Waiting means it is waiting for an external event such as the completion of I/O, and it cannot become ready until that event occurs." },
            { q: "Give five pieces of information stored in the PCB.",
              a: "The process state, the program counter, the contents of the CPU registers, scheduling information such as priority, memory-management information, accounting information and I/O status information; any five." },
            { q: "Why is the PCB important when a process is suspended?",
              a: "Because it holds everything the process needs to resume from exactly where it stopped: the program counter, the registers and the state. Without it the OS could not restart the process." }
        ]
    });

    lesson('os-ch3-l2', {
        b: [
            "The CPU scheduler selects a process from the ready queue. The context switch saves the state of the old process and loads the state of the new one, and it is pure overhead that does no useful work for any process.",
            "1. Scheduling queues",
            ["**Job queue**: every process in the system.",
             "**Ready queue**: the processes in memory that are ready and waiting for the CPU.",
             "**Device queue**: the processes waiting for a particular device, such as the disk.",
             "A process moves between these queues continuously, and the OS keeps pointers for each process in its PCB."],
            "2. Types of scheduler",
            ["**Long-term scheduler (job scheduler)**: selects which processes should be brought into memory. It runs infrequently and matters because it controls the degree of multiprogramming, so it must keep a good mix of **I/O-bound** and **CPU-bound** processes.",
             "**Short-term scheduler (CPU scheduler)**: selects which process in the ready queue should execute on the CPU. It runs very often, every few milliseconds, so it must be fast.",
             "**Medium-term scheduler**: performs **swapping**, removing a process from memory to improve the process mix and bringing it back later."],
            "If every process is I/O-bound the CPU sits idle, and if every process is CPU-bound the I/O devices sit idle. The long-term scheduler mixes the two types so the whole system stays busy.",
            "3. The context switch",
            "When the CPU switches from one process to another it must save the **context** of the old process in its PCB and load the context of the new process from its PCB. The context is the program counter, the registers and the state.",
            ["The time spent switching is called **overhead**, and it does no useful work for any process.",
             "The more switching there is, the lower the efficiency of the system, which is why switch speed matters so much.",
             "The speed of a context switch depends on hardware support, such as the number of registers."],
            "4. Operations on processes",
            ["**Creation**: a parent creates a child with `fork()`. The child gets a copy of the memory, and then `exec()` loads a new program in its place.",
             "**Termination**: with `exit()`, and the parent collects the child's status with `wait()`.",
             "**Zombie**: a process that has terminated but whose parent has not yet collected its status, so it stays in the process table.",
             "**Orphan**: a process whose parent has died; it is adopted by another process, systemd on Linux."]
        ],
        p: [
            "See fork and wait yourself", null,
            ["After `fork()` two processes run the same code, and they differ in the returned value: zero in the child and the child's pid in the parent.",
             "`wait(NULL)` makes the parent wait until the child terminates, which prevents a zombie.",
             "Without `wait`, the child may finish before the parent and remain a zombie until the parent collects it."]
        ],
        q: [
            { q: "Name the scheduling queues.",
              a: "The job queue (all processes), the ready queue (those ready for the CPU) and the device queue (those waiting for a particular device)." },
            { q: "What is the difference between the long-term and short-term scheduler?",
              a: "The long-term scheduler decides which processes are admitted into memory, runs infrequently and controls the degree of multiprogramming and the balance of I/O-bound and CPU-bound processes. The short-term scheduler picks the next process for the CPU from the ready queue and runs very frequently, so it must be fast." },
            { q: "What is a context switch and why is it overhead?",
              a: "It is saving the state of the old process in its PCB and loading the state of the new process. It is overhead because the time spent switching does no useful work for any process." },
            { q: "What does the medium-term scheduler do?",
              a: "It performs swapping: it removes a process from memory to disk, or brings it back, in order to improve the process mix and reduce memory pressure." },
            { q: "What is the difference between a zombie and an orphan process?",
              a: "A zombie has terminated but its parent has not yet collected its status with wait, so it remains in the process table. An orphan is a process whose parent has died; it is adopted by another process." },
            { q: "What does fork do, and what does exec do?",
              a: "fork creates a new process that is a copy of the parent, returning zero in the child and the child's pid in the parent. exec replaces the process image with a new program, so the old code is gone." }
        ]
    });


    lesson('os-ch3-l3', {
        b: [
            "Shared memory is faster because there are no repeated system calls, but the two sides must synchronize themselves. Message passing is slower but simpler, safer and works across a network.",
            "1. Why processes cooperate",
            "A cooperating process is one that can affect or be affected by the other processes. The benefits are information sharing, computation speed-up by splitting work across cores, modularity, and convenience.",
            "2. The two mechanisms",
            ["**Shared memory**: a region of memory shared by the processes, each reading and writing it. It is the fastest method because the system calls happen once, at creation. The problem is that the processes must **synchronize** to avoid conflicts.",
             "**Message passing**: processes exchange messages through the kernel. It is slower but useful for distributed systems and needs no shared memory."],
            "3. Details of message passing",
            ["**Direct**: the message is sent to a specific process, as in send(P, msg).",
             "**Indirect**: the message goes to a mailbox or port, and any process that knows the mailbox can receive from it.",
             "**Blocking (synchronous)**: the sender waits until the message is actually sent, and the receiver waits until a message arrives.",
             "**Non-blocking (asynchronous)**: the sender sends and continues, and the receiver gets a message or NULL and continues.",
             "**Buffering**: the queue may have zero capacity (full synchronization required), bounded capacity (a limited number) or unbounded capacity."],
            "4. Pipes",
            ["**Ordinary pipe**: unidirectional, between a process and its parent or children, and it disappears when the processes terminate.",
             "**Named pipe (FIFO)**: has a name in the file system, so it works between any two processes and may be bidirectional.",
             "**Socket**: for communication over a network between different machines."],
            "5. The producer-consumer problem",
            "One process produces data and another consumes it while they share a buffer. If the buffer is **unbounded** the producer never waits and the consumer waits when it finds nothing. If it is **bounded**, the producer must wait when the buffer is full."
        ],
        p: [
            "Try pipes on Linux", null,
            ["`|` is an ordinary pipe: the output of the first command becomes the input of the second, in one direction.",
             "`mkfifo` creates a named pipe, which works between any two processes and stays on disk as a file.",
             "`ipcs -m` lists shared-memory segments, and `ss` lists sockets."]
        ],
        q: [
            { q: "What are the advantages and disadvantages of shared memory compared with message passing?",
              a: "Shared memory is faster because the system calls occur only once, at creation, but the processes must synchronize to prevent conflicts. Message passing is slower because every exchange goes through the kernel, but it is easier, safer and works across a network." },
            { q: "What is the difference between direct and indirect communication?",
              a: "In direct communication a message is addressed to a specific process. In indirect communication it is sent to a mailbox or port, and any process that knows the mailbox can receive it." },
            { q: "What is the difference between a blocking and a non-blocking send?",
              a: "A blocking send waits until the message has actually been sent or placed in the buffer, while a non-blocking send sends and continues immediately." },
            { q: "What are the types of buffering in message passing?",
              a: "Zero capacity, where the sender must wait for the receiver; bounded capacity, with a limited number of messages, where the sender waits when it is full; and unbounded capacity, where the sender never waits." },
            { q: "What is the difference between an ordinary pipe and a named pipe?",
              a: "An ordinary pipe is unidirectional and exists only between processes with a parent-child relationship, and it disappears when they terminate. A named pipe has a name in the file system, so unrelated processes can use it and it persists as a file." },
            { q: "Explain the producer-consumer problem with a bounded buffer.",
              a: "The producer inserts data into the buffer and the consumer removes it. When the buffer is full the producer must wait until the consumer frees a slot, and when it is empty the consumer must wait until the producer adds data." }
        ]
    });

    lesson('os-ch4-l1', {
        b: [
            "A process owns the resources; the thread is what actually executes. All threads of a process share its memory and open files, and each thread has its own stack, registers and program counter.",
            "1. What a thread is",
            "A thread is the smallest unit of execution that the CPU can schedule. A single process may contain several threads running together. Each thread has a thread id, a program counter, registers and a stack, but the threads share the code, the data, the heap and the open files.",
            "2. Why we use threads",
            ["**Responsiveness**: a program can keep one thread for the interface and another for heavy work, so the interface never blocks.",
             "**Resource sharing**: threads share memory by default, so there is no need to set up shared memory as processes must.",
             "**Economy**: creating a thread is much cheaper than creating a process, and a context switch between threads costs less.",
             "**Scalability on multiprocessors**: threads can run truly in parallel on several cores."],
            "3. User threads and kernel threads",
            ["**User threads**: managed by a library in user space, unknown to the kernel. They are fast, but if one thread makes a blocking call the whole process blocks.",
             "**Kernel threads**: managed by the kernel, so they can exploit multicore machines, but managing them is more expensive."],
            "4. Multithreading models",
            ["**Many-to-One**: many user threads on one kernel thread. If one makes a blocking call, all block, and there is no real parallelism.",
             "**One-to-One**: each user thread has a kernel thread. There is real parallelism, but the number of threads is limited.",
             "**Many-to-Many**: a number of user threads multiplexed onto a smaller or equal number of kernel threads, balancing the two."],
            "Because threads share memory, an unsynchronized update can corrupt the data, which is a race condition. That is why locks and semaphores are needed, and that is the subject of synchronization."
        ],
        p: [
            "See threads on Linux", null,
            ["The `NLWP` column is the number of threads in the process.",
             "`pthread_create` creates a new thread and `pthread_join` waits for it to finish.",
             "Without `-lpthread` at compile time the linker reports errors."]
        ],
        q: [
            { q: "What is the difference between a process and a thread?",
              a: "A process owns resources such as memory and open files and is an independent unit, while a thread is a unit of execution inside the process that shares those resources with the other threads. Each thread has its own stack, registers and program counter." },
            { q: "Give four benefits of using threads.",
              a: "Responsiveness, since the interface does not block; resource sharing; economy, because creating and switching threads is cheaper than with processes; and scalability on multiprocessor systems." },
            { q: "What is the difference between user threads and kernel threads?",
              a: "User threads are managed by a library in user space and the kernel is unaware of them, so one blocking call blocks the whole process. Kernel threads are managed by the kernel, so they can run in parallel on several cores, but their management is more expensive." },
            { q: "Name the multithreading models and assess each.",
              a: "Many-to-One puts all user threads on one kernel thread, so blocking stops everything and there is no parallelism. One-to-One gives each user thread a kernel thread, giving real parallelism at the cost of more kernel threads. Many-to-Many multiplexes many user threads onto a smaller or equal number of kernel threads." },
            { q: "Why do threads create synchronization problems?",
              a: "Because they share the same memory, so if two threads update the same variable at the same time a race condition can produce a wrong result. Locks and semaphores are the fix." },
            { q: "What is shared between the threads of one process, and what is private?",
              a: "Shared: the code, the data, the heap and the open files. Private to each thread: its stack, its registers and its program counter." }
        ]
    });


    lesson('os-ch5-l1', {
        b: [
            "CPU scheduling selects the process that will run next from the ready queue. The algorithms differ in fairness, speed and responsiveness, and no single algorithm is best in every case.",
            "1. The CPU-I/O burst cycle",
            "Execution consists of cycles: the process runs on the CPU for a while (a CPU burst), then waits for I/O (an I/O burst), and so on until it terminates. Programs whose bursts are mostly short are **I/O-bound**, and those with long bursts are **CPU-bound**. Most programs are I/O-bound, which is what makes scheduling matter.",
            "2. Preemptive and non-preemptive",
            ["**Non-preemptive**: the process keeps the CPU until it terminates or blocks voluntarily.",
             "**Preemptive**: the OS can take the CPU away at any time, for example when a higher-priority process arrives or when the time quantum expires.",
             "Preemption is harder: the OS must keep shared data consistent and it can introduce race conditions."],
            "3. The dispatcher",
            "The dispatcher is the module that actually hands control to the selected process: it performs the context switch, switches to user mode and jumps to the right place in the program. The time it takes is the **dispatch latency**.",
            "4. Scheduling criteria",
            ["**CPU utilization**: keep the CPU as busy as possible, from 40 to 90 percent in real systems.",
             "**Throughput**: the number of processes completed per unit of time.",
             "**Turnaround time**: from the moment a process enters the system until it terminates.",
             "**Waiting time**: the total time spent in the ready queue.",
             "**Response time**: from submission until the first response, which matters in interactive systems."],
            "Waiting time is the time in the ready queue only, not execution time and not I/O time. Turnaround time equals completion time minus arrival time, that is waiting plus burst time plus any I/O.",
            "5. The algorithms",
            ["**FCFS**: first come first served. It is very simple but suffers from the **convoy effect**, where one long process makes everything behind it wait.",
             "**SJF (Shortest Job First)**: the process with the shortest burst runs first. It gives the **minimum average waiting time**, but the burst length is not known in advance and long processes can **starve**.",
             "**SRTF**: the preemptive version of SJF; it compares the remaining time and preempts the running process when a shorter one arrives.",
             "**Priority scheduling**: every process has a priority and the highest priority runs. Its problem is starvation, and the fix is **aging**.",
             "**Round Robin**: each process gets a fixed time quantum and the queue rotates, which gives good response time for time-sharing systems; a very large quantum degenerates into FCFS and a very small one raises context-switch overhead."]
        ],
        p: [
            "Look at scheduling on your machine", null,
            ["Linux uses CFS, the Completely Fair Scheduler, which resembles round robin but computes fairness precisely.",
             "`nice` changes a process priority, and a lower nice value means a higher priority.",
             "The `NI` column is the nice value and `PRI` is the priority the kernel derives from it."]
        ],
        q: [
            { q: "What is the difference between preemptive and non-preemptive scheduling?",
              a: "With non-preemptive scheduling the process keeps the CPU until it terminates or blocks voluntarily. With preemptive scheduling the OS can take the CPU away at any time, for example when a higher-priority process arrives or the quantum expires, which requires care to keep shared data consistent." },
            { q: "Name five criteria for evaluating scheduling algorithms.",
              a: "CPU utilization, throughput, turnaround time, waiting time and response time." },
            { q: "Which algorithm gives the best average waiting time, and why is it not always used?",
              a: "SJF, Shortest Job First. It is not always usable because the length of the next CPU burst is not known in advance, and it can starve long processes." },
            { q: "What is the convoy effect?",
              a: "In FCFS, one long process holds the CPU and all the short processes behind it wait, which raises the average waiting time and makes the system feel slow." },
            { q: "What is aging and why is it used?",
              a: "A technique that gradually increases the priority of a process the longer it waits in the ready queue, which prevents starvation in priority scheduling." },
            { q: "In Round Robin, what happens if the time quantum is too large, and if it is too small?",
              a: "If it is too large the algorithm degenerates into FCFS and response time suffers. If it is too small there are too many context switches and the overhead dominates." },
            { q: "What is the job of the dispatcher?",
              a: "It hands control to the selected process: it switches context, switches to user mode and jumps to the proper location in the program. The time it takes is the dispatch latency." }
        ]
    });


    lesson('os-ch5-l2', {
        b: [
            "Turnaround time equals completion time minus arrival time, and waiting time equals turnaround time minus burst time. What is usually asked is the average waiting time, so compute it per process and divide by the number of processes.",
            "Problem 1: three processes that all arrive at the same time",
            "P1 has burst 24, P2 has burst 3 and P3 has burst 3, and all arrive at time 0.",
            "The FCFS solution", null,
            "The same problem with SJF", null,
            "The difference is clear: from 17 down to 3, which is why SJF gives the minimum average waiting time.",
            "The same problem with Round Robin and a quantum of 4", null,
            "P2 and P3 finish quickly under round robin, but the long P1 finishes later than it did under FCFS. Round robin improves the response time of short jobs at the cost of the overall turnaround time.",
            "Problem 2: processes with different arrival times",
            "P1 (arrival 0, burst 8), P2 (arrival 1, burst 4), P3 (arrival 2, burst 9) and P4 (arrival 3, burst 5).",
            "The SJF (non-preemptive) solution", null,
            "The same problem with SRTF (preemptive)", null,
            "P2 arrives at time 1 with a burst of 4, smaller than the 7 remaining for P1, so SRTF preempts P1. P4 is then shorter than what remains of P1, so it goes first as well. The result: the average waiting time falls from 7.75 to 6.5."
        ],
        p: [
            "Check your arithmetic with a small program", null,
            ["This code simulates SRTF: at every time unit it picks the process with the shortest remaining time.",
             "The result must come out as 6.5, which is the same answer computed by hand in problem 2.",
             "Try changing `min` to `max` and watch what happens to the schedule."]
        ],
        q: [
            { q: "What is the difference between turnaround time and waiting time?",
              a: "Turnaround time is the total time from arrival until the process terminates. Waiting time is the time it spent in the ready queue only, so waiting time equals turnaround time minus burst time." },
            { q: "Three processes arrive together with bursts 24, 3 and 3. Compute the average waiting time under FCFS.",
              a: "In that order P1 waits 0, P2 waits 24 and P3 waits 27, so the average is 51 divided by 3, which is 17." },
            { q: "Same processes under SJF, what is the average?",
              a: "The order is P2, then P3, then P1, with waiting times 0, 3 and 6, so the average is 9 divided by 3, which is 3." },
            { q: "Same processes under Round Robin with a quantum of 4, what is the average waiting time?",
              a: "P1 waits 6, P2 waits 4 and P3 waits 7, so the average waiting time is 17 divided by 3, about 5.67, and the average turnaround time is 47 divided by 3, about 15.67." },
            { q: "In the problem with different arrival times, why is SRTF better than SJF?",
              a: "Because SRTF compares the remaining time rather than the original burst, so it preempts the running process when a shorter one arrives, which lowers the average waiting time from 7.75 to 6.5." },
            { q: "What is the first step in solving any scheduling problem?",
              a: "Draw the Gantt chart in the correct order with the times, then compute the completion time of each process, from which the turnaround and waiting times follow." }
        ]
    });


    lesson('os-lab-l1', {
        b: [
            "The sheet has 4 labs and 66 commands: LAB 5 with 26 commands on navigation and system information, LAB 6 with 13 commands on help and searching, LAB 7 and 8 with 13 commands on files and directories, and LAB 9 with 14 commands on compression and archiving. Revise in that order.",
            "LAB 5: where am I and system information",
            ["`pwd` — prints the path of the current working directory. Example: `pwd`",
             "`ls` — lists the files and directories in the current location. Example: `ls`",
             "`ls path` — lists the contents of a given path. Example: `ls /bin` or `ls /`",
             "`ls -l` — the same listing in long format: permissions, owner, size and date. Example: `ls -l /etc`",
             "`ls -a` — also shows hidden files, those starting with a dot. Example: `ls -a`",
             "`whoami` — the name of the logged-in user. Example: `whoami`",
             "`uname` — the name of the kernel. Example: `uname`",
             "`uname -n` — the machine name on the network. Example: `uname -n`",
             "`uname --nodename` — exactly the same as `uname -n`. Example: `uname --nodename`",
             "`echo` — prints whatever you type. Example: `echo hello`",
             "`history` — every command you have used in the terminal. Example: `history`",
             "`history 5` — only the last five commands. Example: `history 5`",
             "`history !10` — executes command number 10 from the history. Example: `history !10`",
             "`echo $VARIABLE` — prints the value of an environment variable. Example: `echo $HOME`",
             "`echo $HISTSIZE` — the maximum number of commands the history keeps. Example: `echo $HISTSIZE`",
             "`echo $PATH` — every directory the system searches for commands. Example: `echo $PATH`",
             "`date` — the current date and time. Example: `date`",
             "`which command` — the PATH location the command comes from. Example: `which date`",
             "`type command` — the kind of command: a shell built-in or an executable file. Example: `type echo` and `type ls`",
             "`alias` — every shortcut name that is defined. Example: `alias`",
             "`echo D*` — prints every file whose name starts with D. Example: `echo D*`",
             "`echo *s` — every file whose name ends with s. Example: `echo *s`",
             "`echo ??????` — every file whose name is exactly six characters. Example: `echo ??????`",
             "`echo [bd]` — every file whose name starts with b or d. Example: `echo [bd]`",
             "`echo [!bd]` — every file whose name starts with neither b nor d. Example: `echo [!bd]`",
             "`;` — runs several commands on one line. Example: `echo x; echo y; echo z`",
             "`clear` — clears the screen. Example: `clear`"],
            "The wildcards at the end of LAB 5 are asked often: `*` means zero or more characters, `?` means exactly one character, `[bd]` is a choice from a set, and `!` negates. The `;` runs commands in sequence.",
            "LAB 6: help and searching",
            ["`cal` — the calendar of the month. Example: `cal`",
             "`man command` — the full manual page of the command. Example: `man ls`",
             "`/word` — searches for a word inside the man page. Example: inside `man ls` type `/date`",
             "`q` — quits the man page. Example: press `q`",
             "`man -f command` — shows where the command is documented, with a short description. Example: `man -f passwd`",
             "`man -k command` — the same idea with more detail, a keyword search. Example: `man -k passwd`",
             "`info command` — more information in info pages. Example: `info ls`",
             "`command --help` — quick help without opening the man page. Example: `ls --help`",
             "`locate name` — finds every file and directory whose name contains the word. Example: `locate passwd`",
             "`locate -b \"\\name\"` — finds files whose name matches exactly. Example: `locate -b \"\\passwd\"`",
             "`updatedb` — refreshes the locate database, which must be run for locate to give fresh results. Example: `sudo updatedb`",
             "`sudo command` — runs the command temporarily with root privileges. Example: `sudo updatedb`",
             "`whereis command` — the location of the executable, the source and the man page. Example: `whereis ls`"],
            "`which` tells you the path of the command that will actually run from PATH, while `whereis` searches for the program, its source and its man page. `locate` searches by name in a database, so it needs `updatedb` to stay current.",
            "LAB 7 and LAB 8: files and directories",
            ["`cd` or `cd ~` — returns to your home directory. Example: `cd ~`",
             "`cd path` — goes to a given directory. Example: `cd /usr/share/doc`",
             "`cd -` — returns to the directory you were in before. Example: `cd -`",
             "`cd ..` — moves up one level. Example: `cd ..`",
             "`ls -R path` — lists everything inside the directory and all its subdirectories. Example: `ls -R /etc`",
             "`ls -d path` — lists the directory itself without entering it. Example: `ls -d /etc`",
             "`cp path name` — copies a file to another file. Example: `cp /etc/hosts hosts`",
             "`cp -v` — the same as cp but it tells you what it is doing. Example: `cp -v /etc/hosts hosts`",
             "`rm file` — deletes a file. Example: `rm hosts`",
             "`mkdir dir` — creates a directory. Example: `mkdir dir1`",
             "`rm -r dir` — deletes a directory with everything inside it. Example: `rm -r dir1`",
             "`touch file` — creates an empty file, or updates its modification time. Example: `touch f1`",
             "`mv old new` — renames or moves a file. Example: `mv f1 f2`"],
            "`rm -r` deletes the directory and everything inside it immediately, and the terminal has no recycle bin, so check the path before running it.",
            "LAB 9: compression and archiving",
            ["`gzip file` — compresses the file into `.gz`. Example: `gzip f1`",
             "`gzip -l file` — details of the compression ratio and the file size. Example: `gzip -l f1.gz`",
             "`gunzip file.gz` — decompresses a `.gz` file. Example: `gunzip f1.gz`",
             "`bzip2 file` — compresses with a better ratio into `.bz2`. Example: `bzip2 f1`",
             "`bunzip2 file.bz2` — decompresses a `.bz2` file. Example: `bunzip2 f1.bz2`",
             "`tar -cf archive.tar file...` — creates an archive from files or directories, without compression. Example: `tar -cf a1.tar h1 h2`",
             "`tar -tf archive.tar` — lists the contents of the archive without extracting. Example: `tar -tf a1.tar`",
             "`tar -xf archive.tar` — extracts the archive. Example: `tar -xf a1.tar`",
             "`tar -czf archive.tar.gz dir` — creates a gzip-compressed archive in one step. Example: `tar -czf a1.tar.gz dir1`",
             "`tar -xvf archive.tar` — extracts the archive with verbose output. Example: `tar -xvf a1.tar`",
             "`tar -rvf archive.tar file` — appends a file to an existing archive. Example: `tar -rvf a1.tar f1`",
             "`zip z1.zip f1 h1` — creates a compressed archive in zip format. Example: `zip z1.zip f1 h1`",
             "`unzip -l z1.zip` — lists the contents of the zip without extracting. Example: `unzip -l z1.zip`",
             "`unzip z1.zip` — extracts the zip. Example: `unzip z1.zip`"],
            "The letters mean: `c` create, `x` extract, `t` list, `r` append, `f` the file name, `v` verbose, `z` gzip. So `-czf` means create a compressed archive whose name follows."
        ],
        p: [
            "Exercises to do yourself in the terminal",
            ["Create a directory called `lab9` in your home, enter it with `cd` and confirm with `pwd`.",
             "Create two files `f1` and `f2` with `touch`, write anything into `f1` with `echo hello > f1`, and read it with `cat f1`.",
             "Copy `f1` to a file called `f3` with `cp`, then rename `f3` to `f4` with `mv`.",
             "Create an archive `a1.tar` containing `f1` and `f2`, list it with `tar -tf`, then extract it into another directory.",
             "Compress `f1` with `gzip`, inspect it with `gzip -l`, then decompress it with `gunzip`.",
             "Find every file whose name contains `passwd` with `locate`, then compare with `whereis passwd`.",
             "Show your last five commands with `history 5`, then run one of them by number with `history !N`.",
             "Create a hidden file `.secret` with `touch .secret`, see it with `ls -a`, and compare with a plain `ls`."],
            "All the commands above come from the file 1-2.pdf in the اوامر العملي folder under Operating Systems in Drive."
        ],
        q: [
            { q: "What is the difference between > and >>?",
              a: "`>` writes to the file from the beginning and erases any existing content, while `>>` appends to the end of the file without erasing it." },
            { q: "What does chmod 755 mean?",
              a: "The owner has rwx, which is 7, the group has r-x, which is 5, and others have r-x, which is 5, so everyone can read and execute while only the owner can write." },
            { q: "What is the difference between kill -9 and kill -15?",
              a: "kill -15 sends SIGTERM, a polite termination request that lets the process clean up and close its files, while kill -9 sends SIGKILL, which terminates it immediately without cleanup." },
            { q: "How do you find every file whose name ends with .conf?",
              a: "With the find command using -name, as in find / -name '*.conf', or with locate if the database is up to date." },
            { q: "How do you get the number of lines in a file?",
              a: "With wc -l." },
            { q: "How do you turn the output of one command into the input of another?",
              a: "With the pipe `|`, for example ls -l | grep txt | wc -l." }
        ]
    });


    lesson('os-lab-l2', {
        b: [
            "The sheet has 8 sections and 73 commands: file commands (21), process management (8), permissions (the octal rule), searching (6), system information (15), compression (8), network (6) and shortcuts (8).",
            "1. File commands",
            ["`ls` — lists the contents of a directory. Example: `ls`",
             "`ls -al` — a detailed listing including hidden files. Example: `ls -al`",
             "`ls -lt` — a detailed listing sorted by most recently modified. Example: `ls -lt`",
             "`cd dir` — enters a directory. Example: `cd /etc`",
             "`cd` — returns to the home directory. Example: `cd`",
             "`pwd` — the current path. Example: `pwd`",
             "`mkdir dir` — creates a directory. Example: `mkdir notes`",
             "`cat > file` — writes from the keyboard into the file until Ctrl+D. Example: `cat > f1`",
             "`more file` — displays the file one page at a time. Example: `more /etc/passwd`",
             "`head file` — the first ten lines. Example: `head /etc/passwd`",
             "`tail file` — the last ten lines. Example: `tail /var/log/syslog`",
             "`tail -f file` — the last ten lines and keeps following new additions, which is how you watch a log. Example: `tail -f /var/log/syslog`",
             "`touch file` — creates a file or updates its time. Example: `touch f1`",
             "`rm file` — deletes a file. Example: `rm f1`",
             "`rm -r dir` — deletes a directory with everything inside it. Example: `rm -r notes`",
             "`rm -f file` — deletes without asking. Example: `rm -f f1`",
             "`rm -rf dir` — deletes a directory forcibly. Example: `rm -rf build`",
             "`cp file1 file2` — copies a file. Example: `cp f1 f2`",
             "`cp -r dir1 dir2` — copies a whole directory, creating dir2 if it does not exist. Example: `cp -r src backup`",
             "`mv file1 file2` — renames or moves a file; if file2 is an existing directory the file is moved into it. Example: `mv f1 old.txt`",
             "`ln -s file link` — creates a symbolic link, a shortcut to the file. Example: `ln -s /etc/hosts hosts_link`"],
            "2. Process management",
            ["`ps` — the processes running now. Example: `ps aux`",
             "`top` — a live screen of the processes and their CPU and memory use. Example: `top`",
             "`kill pid` — terminates a process by its PID. Example: `kill 1234`",
             "`killall proc` — terminates every process with that name. Example: `killall firefox`",
             "`pkill pattern` — terminates every process whose name matches the pattern. Example: `pkill -f python`",
             "`bg` — resumes a stopped job in the background. Example: `bg`",
             "`fg` — brings the last job back to the foreground. Example: `fg`",
             "`fg n` — brings job number n to the foreground. Example: `fg 2`"],
            "3. File permissions",
            "A permission is the sum of **4 = read**, **2 = write** and **1 = execute**, written in three digits in the order owner, then group, then others. So `chmod 755 file` gives 7, which is 4+2+1 or rwx, to the owner, 5, which is 4+1 or r-x, to the group, and 5 to others.",
            null,
            ["`chmod octal file` — changes permissions numerically. Example: `chmod 644 f1`",
             "`4` = read, `2` = write and `1` = execute, added together per digit. Example: `chmod 750 f1` gives rwxr-x---"],
            "4. Searching",
            ["`grep pattern file` — searches for text inside a file. Example: `grep root /etc/passwd`",
             "`grep -r pattern dir` — searches recursively inside a directory and everything under it. Example: `grep -r error /var/log`",
             "`command | grep pattern` — filters the output of a command. Example: `ps aux | grep python`",
             "`locate file` — finds every location holding that file. Example: `locate passwd`",
             "`find . -name filename` — searches the current directory and below by name. Example: `find . -name \"*.pdf\"`",
             "`pgrep pattern` — returns the PIDs of the processes whose name matches the pattern. Example: `pgrep sshd`"],
            "5. System information",
            ["`date` — the date and time. Example: `date`",
             "`cal` — the calendar of the month. Example: `cal`",
             "`uptime` — how long the machine has been up and the load average. Example: `uptime`",
             "`w` — who is logged in right now. Example: `w`",
             "`whoami` — which user you are logged in as. Example: `whoami`",
             "`finger user` — information about a user. Example: `finger ahmed`",
             "`uname -a` — full kernel information. Example: `uname -a`",
             "`cat /proc/cpuinfo` — processor details. Example: `cat /proc/cpuinfo`",
             "`cat /proc/meminfo` — memory details. Example: `cat /proc/meminfo`",
             "`man command` — the manual page of the command. Example: `man ls`",
             "`df` — disk space, human readable with `-h`. Example: `df -h`",
             "`du` — the space a directory uses. Example: `du -sh /var/log`",
             "`free` — memory and swap. Example: `free -h`",
             "`whereis app` — where the program and its man page live. Example: `whereis ls`",
             "`which app` — which path the command will run from. Example: `which python3`"],
            "6. Compression",
            ["`tar cf file.tar file` — creates a tar archive. Example: `tar cf a1.tar f1`",
             "`tar xf file.tar` — extracts the archive. Example: `tar xf a1.tar`",
             "`tar czf file.tar.gz files` — a gzip-compressed archive. Example: `tar czf a1.tar.gz dir1`",
             "`tar xzf file.tar.gz` — extracts a gzip archive. Example: `tar xzf a1.tar.gz`",
             "`tar cjf file.tar.bz2` — a bzip2-compressed archive. Example: `tar cjf a1.tar.bz2 dir1`",
             "`tar xjf file.tar.bz2` — extracts a bzip2 archive. Example: `tar xjf a1.tar.bz2`",
             "`gzip file` — compresses a file to `file.gz`. Example: `gzip f1`",
             "`gzip -d file.gz` — decompresses gzip. Example: `gzip -d f1.gz`"],
            "7. Network",
            ["`ping host` — checks that the machine answers on the network. Example: `ping google.com`",
             "`whois domain` — the registration data of a domain. Example: `whois example.com`",
             "`dig domain` — a DNS query for the domain. Example: `dig google.com`",
             "`dig -x host` — a reverse query from IP to name. Example: `dig -x 8.8.8.8`",
             "`wget file` — downloads a file from a link. Example: `wget https://example.com/f.zip`",
             "`wget -c file` — resumes a download that was interrupted. Example: `wget -c https://example.com/f.zip`"],
            "8. Keyboard shortcuts",
            ["`ctrl+c` — stops the running command.",
             "`ctrl+z` — suspends the command; bring it back with `fg` or continue it in the background with `bg`.",
             "`ctrl+d` — logs out, like `exit`.",
             "`ctrl+w` — deletes one word from the line.",
             "`ctrl+u` — deletes the whole line.",
             "`ctrl+r` — searches the command history while you type.",
             "`!!` — repeats the last command. Example: `sudo !!`",
             "`exit` — ends the session."],
            "`ps` shows the processes at one moment and `top` follows them live. `kill` takes a PID, while `killall` and `pkill` take a name or a pattern. For permissions: 7 is rwx, 6 is rw-, 5 is r-x and 4 is r--."
        ],
        p: [
            "Exercises on this sheet",
            ["List every running process with `ps aux`, then search inside that output with `ps aux | grep bash`.",
             "Open `top`, leave it for two seconds and quit with `q`.",
             "Create a note file with `cat > notes.txt`, type a few lines, save with Ctrl+D and read it back with `cat`.",
             "Change a file to `chmod 644` and check the result with `ls -l`, then try `chmod 750` and compare.",
             "Create an archive with `tar czf a1.tar.gz` and list its contents with `tar tzf a1.tar.gz`.",
             "Check connectivity with `ping -c 4 8.8.8.8`, then look up the address with `dig google.com`."],
            "The commands come from the file linux commandpdf.pdf, the Unix/Linux Command Reference sheet, in the اوامر العملي folder, together with practical examples."
        ]
    });


    var INTRO_EN = {
        'os-ch1-l1': "The first lesson in Operating Systems. Dr Mostafa's slides follow the Silberschatz textbook, which is the same source the exam comes from. Here you learn where the OS sits in the big picture and what it actually does.",
        'os-ch1-l2': "The OS does nothing on its own: it waits for hardware signals called interrupts. This lesson covers how the machine is organized, the interrupt, the storage hierarchy and virtualization.",
        'os-ch2-l1': "The OS offers a set of services to users and programs, and programs request them through system calls. This lesson connects the theory to what you actually write in code.",
        'os-ch3-l1': "A program is a file on disk; a process is a program running in memory. This lesson covers the parts of a process in memory, its five states, and the process control block the OS uses to manage it.",
        'os-ch3-l2': "The CPU scheduler chooses a process from the ready queue, and the context switch saves one state and loads another at a cost. This lesson also covers the queues, the three kinds of scheduler, and process creation and termination.",
        'os-ch3-l3': "Cooperating processes need to exchange data. This lesson compares shared memory with message passing, covers direct and indirect communication and buffering, then pipes, sockets and the producer-consumer problem.",
        'os-ch4-l1': "A process owns the resources and a thread is what executes. This lesson covers what threads share and what they keep private, why they are useful, the user and kernel thread distinction, and the three multithreading models.",
        'os-ch5-l1': "CPU scheduling decides which ready process runs next. This lesson covers the CPU-I/O burst cycle, preemption, the dispatcher, the five evaluation criteria and the standard algorithms: FCFS, SJF, SRTF, priority and round robin.",
        'os-ch5-l2': "Worked scheduling problems of the kind that appear in the exam. The method is always the same: draw the Gantt chart, compute the waiting and turnaround time for each process, then the average.",
        'os-lab-l1': "The command sheet for the practical, taken from the file 1-2.pdf in the اوامر العملي folder. Four labs and 66 commands, organized by the order you will be tested in.",
        'os-lab-l2': "A full Unix and Linux command reference from the linux commandpdf.pdf sheet: 8 sections and 73 commands, each with an example you can type."
    };
    Object.keys(INTRO_EN).forEach(function (id) {
        if (LESSONS[id]) LESSONS[id].introEn = INTRO_EN[id];
    });

})();
