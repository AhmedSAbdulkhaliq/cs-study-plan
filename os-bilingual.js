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

})();
