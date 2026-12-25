/* Bilingual layer for the Software Engineering lectures: Arabic untouched, English added per block. */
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
        if (spec.intro) l.introEn = spec.intro;
        setBlocks(l.blocks, spec.b);
        setBlocks(l.practical, spec.p);
        setQs(l.questions, spec.q);
    }

    lesson('se-l1', {
        intro: "Software engineering is not writing better code, it is managing the complexity of large projects. This lecture defines the problem the whole course exists to solve.",
        b: [
            "Software engineering is producing high-quality software within a fixed time and budget, on the basic premise that large software cannot be developed the individual way.",
            "1. What software engineering is",
            "An engineering discipline concerned with all aspects of software production, from requirement definition to maintenance after delivery. That means not only code but design, testing, management and documentation.",
            "2. Why software projects fail",
            ["**Complexity**: large projects have millions of lines and hundreds of interrelated parts.",
             "**Continuous change**: requirements change during development and the code must change with them.",
             "**Communication**: the team is large, and misunderstanding between the customer and the team is the most common cause of failure.",
             "**Pressure**: fixed deadlines and budgets against unclear requirements."],
            "3. The difference between a program and a software product",
            ["**Software product**: a complete system delivered to the customer, with code, documentation, tests, configuration files and a user guide.",
             "**A program on its own**: code running on the developer's machine, which is not enough to be a product.",
             "This difference is asked often: the product is software plus documentation plus configuration plus support."],
            "4. Professional ethics",
            "The engineer is responsible for quality, safety and the privacy of user data, and must not deliver a system they know harms people or breaks the law, even when the customer asks for it."
        ],
        p: [
            "Apply it to a real project",
            "Take any project idea you are considering, a booking site for example:", null,
            ["Write five lines: the problem, who the users are, and the three most important functions.",
             "Write what could make the project fail in each of the points above: complexity, change, communication.",
             "Decide what the deliverable is: code only, or code with documentation, tests and a guide?"]
        ],
        q: [
            { q: "Define software engineering.",
              a: "An engineering discipline concerned with all aspects of software production, from requirements through design, development and testing to maintenance, with the goal of producing high-quality software within time and budget." },
            { q: "Give four reasons why software projects fail.",
              a: "Increasing complexity, changing requirements, poor communication between the team and the customer, and pressure from fixed deadlines and budgets combined with unclear requirements." },
            { q: "What is the difference between a program and a software product?",
              a: "A product contains the code plus documentation, configuration files, tests, a user guide and support, while a program is just working code." },
            { q: "Why is software more expensive than hardware in large systems?",
              a: "Because hardware cost falls over time while the cost of developing and maintaining software rises as it grows more complex and keeps changing; most of the cost of a system ends up in the software." },
            { q: "Name two ethical responsibilities of a software engineer.",
              a: "Not to deliver a system they know harms users or breaks the law, and to preserve the confidentiality and privacy of user data." }
        ]
    });

    lesson('se-l2', {
        intro: "A software process is the way we build the software. The different models are different answers to one question: in what order do we do the work?",
        b: [
            "Every software process must contain four activities: specification, design and implementation, validation, and evolution. What differs between models is their order and how often they repeat.",
            "1. The four basic activities",
            ["**Software specification**: defining the functions and the constraints.",
             "**Design and implementation**: producing software that satisfies the requirements.",
             "**Validation (testing)**: confirming the program does what the customer wants.",
             "**Evolution**: changing the software as the needs change."],
            "2. The waterfall model",
            "Sequential stages: requirements, then design, then implementation, then testing, then maintenance. It is simple and clear, but it **does not handle change**, because going back to an earlier stage is very expensive. It suits projects whose requirements are stable and understood.",
            "3. Incremental development",
            "The system is built in increments, each adding a function and being delivered. Its advantages are lower cost of change and early customer feedback. Its disadvantages are harder management, and the overall structure may be unclear.",
            "4. Integration and configuration",
            "Reusing existing systems or components, integrating them and configuring them to the customer's needs. It is very common in business systems because it is faster and cheaper than building from scratch, but it depends on the quality of the available components.",
            "Requirements fixed and will not change means waterfall. Requirements that will change and a customer who wants to see something soon means incremental. Existing components or a product to configure means integration and configuration."
        ],
        p: [
            "Choose the right model", null,
            ["A government hospital system whose requirements are fixed by law: waterfall, because the requirements are stable and mistakes are expensive.",
             "A new food delivery app whose users change their minds every week: incremental.",
             "A company that wants an ERP system: integration and configuration, because ready-made products exist and are configured."]
        ],
        q: [
            { q: "Name the four basic activities of any software process.",
              a: "Specification, which defines the functions and constraints; design and implementation, which produces the software; validation, which tests and confirms it; and evolution, which maintains and develops it as needs change." },
            { q: "What are the main drawbacks of the waterfall model?",
              a: "It does not handle change, because returning to an earlier stage is very expensive, and the customer sees the system only at the end, so wrong requirements are a large loss." },
            { q: "Give two advantages and two disadvantages of incremental development.",
              a: "Advantages: the cost of change is lower and customer feedback comes early. Disadvantages: management and planning are harder, and the overall structure may be unclear with less documentation." },
            { q: "What is integration and configuration?",
              a: "Building the system by reusing existing components or systems, integrating them and configuring them to the customer's needs instead of building from scratch; it is common in business systems because it is faster and cheaper." },
            { q: "What is the difference between a process and a process model?",
              a: "The process is the actual set of activities carried out in a project, while the process model is an abstract description of how those activities are organized and ordered." }
        ]
    });

    lesson('se-l3', {
        intro: "Agile is a reaction to the weight of waterfall: deliver fast, collaborate with the customer, and respond to change instead of resisting it.",
        b: [
            "Agile prefers individuals and communication over tools, working software over documentation, customer collaboration over contract negotiation, and responding to change over following a rigid plan.",
            "1. The Agile principles",
            ["Delivering working software frequently, every two weeks for example, instead of one delivery at the end.",
             "Daily collaboration with the customer.",
             "Self-organizing teams.",
             "Simplicity: removing work that adds no value.",
             "Change is accepted even late in development."],
            "2. Scrum",
            ["**Sprints**: short development cycles of two to four weeks, each producing a usable version.",
             "**Product backlog**: everything required in the product, ordered by priority.",
             "**Sprint backlog**: the tasks selected for the current sprint.",
             "**Scrum master**: removes impediments and protects the process; not a traditional manager.",
             "**Daily standup**: a short daily meeting covering what was done, what is next and what is blocking.",
             "**Sprint review and retrospective**: reviewing what was built and improving the way of working."],
            "3. Extreme programming (XP)",
            ["**Test-first development**: writing the test before the code.",
             "**Pair programming**: two people at one machine, one writing and one reviewing.",
             "**Continuous integration**: integrating and running the tests continuously.",
             "**Refactoring**: improving the code without changing its behaviour.",
             "**Small releases** and **collective code ownership**."],
            "Agile is not suitable when the requirements are complex and need long analysis before building, when the team is geographically distributed, when the customer is not available for daily collaboration, or when the contract demands full documentation. Documentation is lighter under Agile, which is a problem in formal contracts."
        ],
        p: [
            "Write a small backlog", null,
            ["Choose a simple project, a task app.",
             "Write six user stories in the form: as a user, I want ... so that ...",
             "Order them by priority and decide what goes into the first two-week sprint.",
             "Define the acceptance criterion for each story, that is how you know it is done."]
        ],
        q: [
            { q: "Name four Agile values.",
              a: "Individuals and communication over tools and processes, working software over comprehensive documentation, customer collaboration over contract negotiation, and responding to change over following a rigid plan." },
            { q: "What is a sprint in Scrum, and how long is it usually?",
              a: "A short development cycle of fixed length between two and four weeks that produces a usable version, in which the team completes a set of tasks from the product backlog." },
            { q: "What is the difference between the product backlog and the sprint backlog?",
              a: "The product backlog is everything required in the product, ordered by priority and updated continuously, while the sprint backlog is only the tasks selected for the current sprint." },
            { q: "What is the job of the Scrum master?",
              a: "To remove the impediments blocking the team, to keep the process applied and to facilitate the meetings; not to assign tasks like a traditional manager." },
            { q: "Name three XP practices.",
              a: "Test-first development, pair programming, continuous integration, refactoring, small releases and collective code ownership." },
            { q: "When is Agile not a good choice?",
              a: "When the requirements are complex and need long analysis before building, when the team is geographically distributed, when the customer cannot collaborate continuously, or when the contract requires full documentation and fixed requirements." }
        ]
    });

    lesson('se-l4', {
        intro: "Most project failures start in the requirements. This lecture is about how to gather them and write them properly, and about the difference between what the customer says and what they mean.",
        b: [
            "Requirements come in two kinds: functional, what the system does, and non-functional, with what quality it does it: speed, security, reliability. Requirements engineering is the process that produces and manages them.",
            "1. The steps of requirements engineering",
            ["**Elicitation**: gathering requirements from the customer, the users and the existing systems.",
             "**Specification**: writing them down in an organized, understandable form.",
             "**Validation**: confirming they are really what the customer wants, and that they are consistent and complete.",
             "**Requirements management**: managing changes to them over time."],
            "2. Functional versus non-functional",
            ["**Functional**: the services of the system and its interaction with inputs. Example: \"the system lets a student register a course\".",
             "**Non-functional**: constraints on the services such as performance, security, availability and usability. Example: \"the response is under two seconds\".",
             "**Domain requirements**: derived from the business domain itself and its regulations.",
             "Non-functional requirements are more dangerous: they are hard to measure and they affect the whole architecture."],
            "3. Requirements problems",
            ["**Ambiguity**: a sentence you read one way and the customer meant another.",
             "**Incompleteness**: missing requirements that surface later.",
             "**Inconsistency**: two requirements that contradict each other.",
             "**Creep**: requirements that keep growing without control."],
            "4. User requirements and system requirements",
            ["**User requirements**: simple sentences in the user's language, for the customer and the managers.",
             "**System requirements**: a detailed document describing the functions in detail, for the developers.",
             "**SRS (software requirements specification)**: the official document gathering them, which must be complete, consistent and testable."]
        ],
        p: [
            "Turn a vague requirement into a testable one", null,
            ["Vague: \"the system should be fast\". Testable: \"the search results page appears in under two seconds for 95 percent of requests\".",
             "Vague: \"the system should be secure\". Testable: \"the password is at least eight characters, and after three failed attempts the account locks for fifteen minutes\".",
             "Vague: \"the interface should be easy\". Testable: \"a new user completes a purchase in under five minutes without help\"."]
        ],
        q: [
            { q: "Name the four steps of requirements engineering.",
              a: "Elicitation, gathering the requirements; specification, writing them in an organized form; validation, confirming they are correct and complete; and requirements management, managing changes to them." },
            { q: "What is the difference between functional and non-functional requirements? Give an example of each.",
              a: "Functional requirements describe what the system does, such as \"the system sends a confirmation email after the order\". Non-functional requirements describe constraints on quality such as \"the email is sent within thirty seconds\", or security and reliability." },
            { q: "Why are non-functional requirements dangerous?",
              a: "Because they are hard to measure and they affect the whole architecture of the system, so discovering them late costs many times more to fix." },
            { q: "Name four common requirements problems.",
              a: "Ambiguity, incompleteness, inconsistency, and requirements creep, where requirements keep growing without control." },
            { q: "What is the difference between user requirements and system requirements?",
              a: "User requirements are written in simple language for the user and the customer, while system requirements are a detailed document for the developers describing every function in detail." },
            { q: "How do you turn a vague requirement into a testable one?",
              a: "Add numbers and a criterion: who the user is, which operation, the expected time, and the success rate. For example: \"search returns results in under two seconds for 95 percent of requests\"." }
        ]
    });

    lesson('se-l5', {
        intro: "Models are how we talk about a design before writing code. The first two: the use case, who does what with the system, and the activity diagram, the flow of steps.",
        b: [
            "A use case describes the interaction between the system and its actors, and an activity diagram describes the flow of steps and decisions. Both are UML.",
            "1. Why we build models",
            "A model lets the team and the customer agree on the understanding before implementation, and it lowers cost because fixing a model is much cheaper than fixing code. Models are built from different perspectives: external, such as context and use cases, and behavioural, such as activity and sequence.",
            "2. The use case diagram",
            ["**Actor**: a user or another system interacting with the system, drawn as a stick figure.",
             "**Use case**: a function the system offers, drawn as an oval.",
             "**Association**: a line between an actor and a use case.",
             "**Include**: a use case that always uses another, such as \"log in\".",
             "**Extend**: an optional use case that branches off, such as \"print the invoice\"."],
            "Library example: the actors are student and librarian, and the use cases are borrowing a book, returning a book, searching the catalogue and renewing a loan.",
            "3. The activity diagram",
            ["**Start node**, a filled circle, and **end node**, a circle inside a circle.",
             "**Activity**: a rectangle with rounded corners, a step.",
             "**Decision node**: a diamond with guarded branches.",
             "**Fork and join**: a thick line that splits into parallel paths and joins them again.",
             "**Swimlanes**: columns that divide responsibility between roles."],
            "The use case answers \"who does what with the system\", and the activity diagram answers \"in what order do the steps happen and where are the decisions\". The use case does not show the flow, and the activity diagram does not show the user."
        ],
        p: [
            "Draw them yourself, on paper or in draw.io", null,
            ["Clinic appointment system: identify the actors, patient, secretary and accounting system.",
             "Write at least four use cases and mark which of them include the login.",
             "Draw an activity diagram for booking an appointment: the patient picks a specialty, sees availability, picks a time, registers if new, confirms, and receives a confirmation.",
             "Add a swimlane for the patient and a swimlane for the system."]
        ],
        q: [
            { q: "What is the benefit of building models before code?",
              a: "They make the team and the customer agree on the understanding, they reveal problems early because changing a model is far cheaper than changing code, and they document the design." },
            { q: "What are the main components of a use case diagram?",
              a: "Actors, the users or other systems; use cases, the functions; associations, the lines between them; and the include and extend relationships between use cases." },
            { q: "What is the difference between include and extend?",
              a: "Include means the base use case always uses the other one, such as logging in before any operation, while extend means optional behaviour that happens only in a certain case." },
            { q: "Name the elements of an activity diagram.",
              a: "Start and end nodes, activities, decision nodes with guarded branches, fork and join for parallel paths, and swimlanes that divide responsibilities." },
            { q: "When do you use a use case and when an activity diagram?",
              a: "A use case when identifying who uses the system and what functions are available to them, and an activity diagram when showing the flow of steps of one operation and the decisions inside it." }
        ]
    });

    lesson('se-l6', {
        intro: "The class diagram is the structural model: it describes the classes and their relationships, and it is the basis of any object-oriented design.",
        b: [
            "A class is a rectangle with three compartments: the name, the attributes and the operations. The relationships between classes are what separates a good design from a bad one.",
            "1. Classes and relationships",
            ["**Association**: a line between two classes meaning they are related, possibly annotated with multiplicity: 1, 0..1, *, 1..*.",
             "**Generalization (inheritance)**: an arrow with a hollow triangle from the parent to the child, as in Animal ← Dog.",
             "**Aggregation**: a hollow diamond, a \"part of\" relationship where the part can live on its own.",
             "**Composition**: a filled diamond, where the part dies with the whole, as in Order and OrderItem.",
             "**Dependency**: a dashed arrow, where one class uses another temporarily."],
            "2. Example",
            null,
            "1 to 1, 1 to * (one-to-many) and * to * (many-to-many). A many-to-many relationship usually becomes a table or a class in the middle of the design."
        ],
        p: [
            "Draw a class diagram for a library system", null,
            ["The classes: Book, Member, Loan and Librarian.",
             "The relationships: Member 1 — * Loan, Book 1 — * Loan, Librarian 1 — * Loan.",
             "Loan holds loanDate, dueDate and isOverdue().",
             "Decide what is composition and what is aggregation: Library * — * Book is aggregation if the books remain after the library."]
        ],
        q: [
            { q: "Name the three compartments of a class in a class diagram.",
              a: "The class name, the attributes with their types, and the operations with their parameters and return types." },
            { q: "What is the difference between aggregation and composition?",
              a: "Both are \"part of\", but in composition the part dies with the whole, as OrderItem with Order, while in aggregation the part can exist on its own, as an Employee in a Department." },
            { q: "What does multiplicity 1..* mean?",
              a: "At least one and possibly more, for example a student must register in at least one course and may register in several." },
            { q: "When do you use generalization?",
              a: "When two classes share attributes and operations, so a parent class holds the common part and the others inherit from it, as with Animal, Dog and Cat." },
            { q: "Why is the class diagram important in design?",
              a: "Because it fixes the structure of the system and the relationships between the classes before code, which reveals problems such as duplicated classes or wrong relationships early." }
        ]
    });

    lesson('se-l7', {
        intro: "The sequence diagram shows the messages in time order between objects, and the state diagram shows the state of one object and how it changes.",
        b: [
            "Sequence is the order of messages over time. State is the states of one object and the transitions between them caused by events.",
            "1. The sequence diagram",
            ["**Lifelines**: vertical lines, one per actor or object.",
             "**Messages**: horizontal arrows from sender to receiver, ordered top to bottom.",
             "**Activation bars**: rectangles on the lifeline showing the period of execution.",
             "**Alt and loop fragments**: frames showing conditions and repetition.",
             "**Example**: the user sends login, the system looks the user up in the database, and returns success or error."],
            "2. The state machine diagram",
            ["**State**: a rectangle with rounded corners, such as Pending or Shipped.",
             "**Initial state**: a filled circle, and **final state**: a circle inside a circle.",
             "**Transition**: an arrow from one state to another carrying an **event**, a **guard** and an **action**.",
             "**Order example**: New to Paid on paid, to Shipped on shipped, to Delivered on delivered, and from Paid to Cancelled on cancelled."],
            "The sequence diagram focuses on the collaboration between several objects over time, and the state diagram focuses on one object and its states. A question about messages and ordering means sequence, and a question about states and transitions means state."
        ],
        p: [
            "Draw both for an online order", null,
            ["Sequence: Customer to Cart to PaymentService to OrderService to EmailService, with an alt fragment for a failed payment.",
             "State: Draft to Placed to Paid to Shipped to Delivered, with a cancellation path from Placed and from Paid.",
             "Define the guard on each arrow: for example paid means the payment succeeded."]
        ],
        q: [
            { q: "Name the elements of a sequence diagram.",
              a: "Lifelines for the objects and users, messages in time order, activation bars showing the periods of execution, and fragments such as alt and loop for conditions and repetition." },
            { q: "Name the elements of a state diagram.",
              a: "States, initial and final states, transitions between them, and each transition may carry an event, a guard and an action." },
            { q: "When do you use a sequence diagram and when a state diagram?",
              a: "A sequence diagram when showing the collaboration and messages between several objects in time order, and a state diagram when showing the life cycle of one object and the states it passes through." },
            { q: "What does guard mean in a state diagram?",
              a: "A condition that must hold for the transition to happen, such as moving from Paid to Shipped only if stock is available." },
            { q: "Why do we draw sequence diagrams?",
              a: "Because they reveal the ordering of messages and the dependencies between components, and they show whether there are unnecessary messages or an unclear path before implementation." }
        ]
    });

    lesson('se-l8', {
        intro: "Testing is not one step at the end, it comes in levels. This lecture is about those levels, and about the difference between testing properly and testing the right thing.",
        b: [
            "We test at levels: unit, then integration, then system, then acceptance. Each level finds a different kind of defect.",
            "1. The goals of testing",
            "Testing shows the presence of errors, **not their absence**. Even exhaustive testing is no guarantee that the program is free of defects. Good testing finds errors, and a successful test is one that finds a defect.",
            "2. The levels",
            ["**Unit testing**: testing one component or function alone, done by the developer.",
             "**Integration testing**: testing the components together, which is where interface and shared-data problems appear.",
             "**System testing**: testing the whole system as one unit in an environment close to the real one.",
             "**Acceptance testing**: testing by the customer to decide whether the system meets their needs."],
            "3. The V-model",
            "Every development stage has a matching test stage: requirements with acceptance testing, design with system testing, detailed design with integration testing, and code with unit testing. The idea is to prepare the tests while the corresponding design is being written.",
            "4. Regression testing",
            "When you change something you rerun all the old tests to be sure you have not broken what used to work. That is what makes automated testing so important.",
            "Testing finds the defect and debugging locates and fixes it; they are two different stages."
        ],
        p: [
            "Write real unit tests", null,
            ["Run the tests with `python3 -m unittest test_calculator.py`.",
             "Each test checks one clear case, which is what unit testing means.",
             "Change add to a - b and watch the tests turn red: that is what reveals a regression."]
        ],
        q: [
            { q: "Does testing prove that the program is free of errors?",
              a: "No. Testing shows the presence of errors but does not prove their absence, and a successful test is one that finds a defect." },
            { q: "Name the four testing levels in order.",
              a: "Unit, then integration, then system, then acceptance testing." },
            { q: "What is the difference between integration and system testing?",
              a: "Integration testing tests the components assembled together and reveals interface problems, while system testing tests the whole system as one unit in an environment close to the real one." },
            { q: "Explain the V-model.",
              a: "Every development stage has a matching test stage: requirements with acceptance, design with system, detailed design with integration, and code with unit; the tests are prepared in parallel with the development." },
            { q: "What is regression testing?",
              a: "Rerunning the old tests after any change to confirm that the change has not broken something that used to work." },
            { q: "What is the difference between testing and debugging?",
              a: "Testing reveals the existence of a defect, while debugging locates its cause, fixes it and confirms the fix." }
        ]
    });

    lesson('se-l9', {
        intro: "How do you choose the cases to test? Testing every possibility is impossible, so you choose intelligently: black box or white box.",
        b: [
            "Black box tests without looking at the code, from inputs and outputs. White box tests with the code and its paths. The two complement each other.",
            "1. Black-box testing",
            ["**Equivalence partitioning**: divide the inputs into equivalent groups and test one from each group.",
             "**Boundary value analysis**: test the boundaries, because errors cluster there, such as 0, 1 and the maximum.",
             "**Decision table testing**: test every combination of conditions.",
             "**State transition testing**: test the transitions between states."],
            "2. White-box testing",
            ["**Statement coverage**: every line of code executed.",
             "**Branch coverage**: every branch, if and else, executed.",
             "**Path coverage**: every possible path.",
             "The problem is that paths grow exponentially, so covering them all is impossible."],
            "3. Test-driven development",
            "The TDD cycle: 1) write a failing test, 2) write the least code that makes it pass, 3) refactor while the tests stay green. The benefit is high coverage, simpler code and confidence when changing it.",
            "4. A boundary value example",
            "If a field accepts an age from 18 to 60, the cases to test are 17, below the boundary, 18, the boundary, 59, inside, 60, the boundary, and 61, above it. Not 30 alone."
        ],
        p: [
            "Apply boundary and branch testing to a function", null,
            ["Each of those numbers represents a different boundary or branch, so six tests cover all the branches.",
             "Testing only 50 and 95 would cover two branches and miss two."]
        ],
        q: [
            { q: "What is the difference between black-box and white-box testing?",
              a: "Black-box testing tests without looking at the code, using inputs, outputs and the specification, while white-box testing tests with the code itself and walks its paths and branches." },
            { q: "What is equivalence partitioning?",
              a: "Dividing the inputs into groups that behave the same way and testing one representative case from each group instead of every value." },
            { q: "Why do we test boundary values?",
              a: "Because errors cluster at the boundaries: the lowest value, the highest value, and the values just before and after them, while cases in the middle are usually fine." },
            { q: "Name the coverage types in white-box testing.",
              a: "Statement coverage, every line; branch coverage, every branch; and path coverage, every possible path." },
            { q: "Explain the TDD cycle.",
              a: "Write a failing test, write the least code that makes it pass, then refactor while keeping the tests passing." },
            { q: "If a field accepts 18 to 60, which cases do you test?",
              a: "17, 18, 59, 60 and 61 at least, because those are the boundaries and the values around them." }
        ]
    });


    /* Practical blocks realigned: these lessons have no code block in their practical section,
       so the English mirrors must sit at index 0 and 1 (and 2 for se-l1). */
    lesson('se-l1', { p: [
        "Apply it to a real project",
        "Take any project idea you are considering, a booking site for example:",
        ["Write five lines: the problem, who the users are, and the three most important functions.",
         "Write what could make the project fail in each of the points above: complexity, change, communication.",
         "Decide what the deliverable is: code only, or code with documentation, tests and a guide?"]
    ] });
    lesson('se-l2', { p: [
        "Choose the right model",
        ["A government hospital system whose requirements are fixed by law: waterfall, because the requirements are stable and mistakes are expensive.",
         "A new food delivery app whose users change their minds every week: incremental.",
         "A company that wants an ERP system: integration and configuration, because ready-made products exist and are configured."]
    ] });
    lesson('se-l3', { p: [
        "Write a small backlog",
        ["Choose a simple project, a task app.",
         "Write six user stories in the form: as a user, I want ... so that ...",
         "Order them by priority and decide what goes into the first two-week sprint.",
         "Define the acceptance criterion for each story, that is how you know it is done."]
    ] });
    lesson('se-l4', { p: [
        "Turn a vague requirement into a testable one",
        ["Vague: \"the system should be fast\". Testable: \"the search results page appears in under two seconds for 95 percent of requests\".",
         "Vague: \"the system should be secure\". Testable: \"the password is at least eight characters, and after three failed attempts the account locks for fifteen minutes\".",
         "Vague: \"the interface should be easy\". Testable: \"a new user completes a purchase in under five minutes without help\"."]
    ] });
    lesson('se-l5', { p: [
        "Draw them yourself, on paper or in draw.io",
        ["Clinic appointment system: identify the actors, patient, secretary and accounting system.",
         "Write at least four use cases and mark which of them include the login.",
         "Draw an activity diagram for booking an appointment: the patient picks a specialty, sees availability, picks a time, registers if new, confirms, and receives a confirmation.",
         "Add a swimlane for the patient and a swimlane for the system."]
    ] });
    lesson('se-l6', { p: [
        "Draw a class diagram for a library system",
        ["The classes: Book, Member, Loan and Librarian.",
         "The relationships: Member 1 — * Loan, Book 1 — * Loan, Librarian 1 — * Loan.",
         "Loan holds loanDate, dueDate and isOverdue().",
         "Decide what is composition and what is aggregation: Library * — * Book is aggregation if the books remain after the library."]
    ] });
    lesson('se-l7', { p: [
        "Draw both for an online order",
        ["Sequence: Customer to Cart to PaymentService to OrderService to EmailService, with an alt fragment for a failed payment.",
         "State: Draft to Placed to Paid to Shipped to Delivered, with a cancellation path from Placed and from Paid.",
         "Define the guard on each arrow: for example paid means the payment succeeded."]
    ] });

})();
