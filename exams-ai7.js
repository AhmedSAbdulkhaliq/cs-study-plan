/* AI exam questions: final Dec 2025 (AI301, information security, Dr. Sara Sweidan) page 1,
   and final May 2026 (AI201, information system, Dr. Sara Sweidan). Answers are ours. */
(function () {
    var S1 = 'نهائي ديسمبر ٢٠٢٥ (AI301 - برنامج أمن المعلومات، د. سارة سويدان) - صفحة ١';
    var S2 = 'نهائي مايو ٢٠٢٦ (AI201 - برنامج نظم المعلومات، د. سارة سويدان)';
    function add(src, lid, arr) {
        arr.forEach(function (e) { e.src = src; e.mine = true; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    }

    add(S1, 'ai-l1', [
        { q: '[1] A frame in Artificial Intelligence is best defined as:\n(A) A primitive data type   (B) A numerical data structure   (C) A structured method for representing knowledge   (D) A search strategy',
          a: 'الإجابة: **C. A structured method for representing knowledge**. الـ frame هو طريقة لتمثيل المعرفة على شكل "إطار" فيه slots وقيمها، وبيستخدم في الأنظمة الخبيرة.' },
        { q: '[2] Which statement best represents the core objective of Artificial Intelligence?\n(A) Programming computers with fixed rules   (B) Storing large volumes of human knowledge   (C) Making machines capable of intelligent behavior   (D) Designing faster algorithms',
          a: 'الإجابة: **C. Making machines capable of intelligent behavior**. ده هدف AI الأساسي: أنظمة بتفكر/تتصرف بذكاء، مش مجرد قواعد ثابتة أو تخزين بيانات.' },
        { q: '[3] Which combination correctly represents the essential components of an expert system?\n(A) Sensors and actuators   (B) Knowledge base and inference engine only   (C) Knowledge base, inference engine, and user interface   (D) Learning module and environment',
          a: 'الإجابة: **C. Knowledge base + inference engine + user interface**. الـ knowledge base فيها القواعد، الـ inference engine بيمشي عليها، والـ UI هي اللي المستخدم بيتعامل بيها (وفيها كمان explanation facility).' },
        { q: '[4] A search problem is formally defined starting from the:\n(A) Intermediate state   (B) Initial state   (C) Goal test   (D) Path cost',
          a: 'الإجابة: **B. Initial state**. تعريف المسألة: initial state + actions + transition model + goal test + path cost — والبداية دايمًا من الـ initial state.' },
        { q: '[5] An agent is composed of:\n(A) Architecture   (B) Agent function   (C) Architecture and program   (D) Perception sequence',
          a: 'الإجابة: **C. Architecture and program**. الـ agent = معمارية (الجسم/الهاردوير) + برنامج بيحسب الـ agent function.' },
        { q: '[6] If any change occurs in the environment, which type of agent requires updating?\n(A) Goal-based agent   (B) Utility-based agent   (C) Reflex-based agent   (D) Learning-based agent',
          a: 'الإجابة: **C. Reflex-based agent**. قواعده condition-action جاهزة، فلما البيئة تتغير القواعد تبقى غلط ولازم حد يعدّلها. الـ learning agent بيتكيف بنفسه.' },
        { q: '[7] If a robot can modify its path based on changes in the environment, it is considered:\n(A) Open-loop   (B) Non-servo   (C) Mobile   (D) Intelligent',
          a: 'الإجابة: **D. Intelligent**. القدرة على تعديل السلوك حسب تغيّر البيئة = سلوك ذكي (feedback loop)، عكس الـ open-loop اللي بيمشي على خطة ثابتة.' },
        { q: '[8] Turing Test was designed to determine whether a machine:\n(A) Can solve complex mathematical problems   (B) Demonstrates intelligent behavior indistinguishable from a human   (C) Can learn autonomously   (D) Uses heuristics effectively',
          a: 'الإجابة: **B**. اختبار تورينج: لو المحاور البشري مش قادر يفرّق بين ردود الماكينة والإنسان، تبقى الماكينة "ذكية" في نظر الاختبار.' },
        { q: '[9] Which type of agent does NOT improve or adapt over time?\n(A) Goal-based agent   (B) Utility-based agent   (C) Learning agent   (D) Simple reflex agent',
          a: 'الإجابة: **D. Simple reflex agent**. هو الوحيد اللي مفيش فيه أي آلية تحسّن أو تعلّم.' },
        { q: '[10] The function that maps every possible percept sequence to an action is called:\n(A) Agent program   (B) Agent function   (C) Critic   (D) Performance measure',
          a: 'الإجابة: **B. Agent function**. الـ agent program هو التنفيذ الفعلي للدالة دي.' },
        { q: '[11] Adversarial search problems typically operate in a:\n(A) Cooperative environment   (B) Random environment   (C) Competitive environment   (D) Fully observable environment',
          a: 'الإجابة: **C. Competitive environment**. الخصم بيحاول يقلل نتيجتك — عشان كده بنستخدم minimax و alpha-beta.' },
        { q: '[12] Hill climbing is classified as a greedy local search algorithm because it:\n(A) Explores all successor states   (B) Always finds the global optimum   (C) Chooses the best immediate neighboring state   (D) Uses cost functions for optimality',
          a: 'الإجابة: **C. Chooses the best immediate neighboring state**. بيبص على الجيران بس وبياخد الأحسن فورًا، ومن غير رجوع — فممكن يقع في local maximum.' },
        { q: '[13] A face recognition system is an example of:\n(A) Strong AI   (B) Parallel AI   (C) Applied AI   (D) Serial AI',
          a: 'الإجابة: **C. Applied AI**. نظام بيحل مشكلة محددة في الدنيا الحقيقية — عكس الـ Strong AI (AGI) اللي هدفه ذكاء عام زي الإنسان.' }
    ]);

    add(S1, 'ai-l2', [
        { q: '[1B] Consider a state space where the start state is 2 and each state k has three successors: 3k−1, 3k, and 3k+1.\n(a) Draw the portion of the state space for states 2 to 48.\n(b) Suppose the goal state is 42. List the order in which nodes will be visited for breadth-first search.',
          a: '**(a) الشجرة**:\n- 2 → **5, 6, 7**\n- 5 → 14, 15, 16 | 6 → 17, 18, 19 | 7 → 20, 21, 22\n- 14 → 41, 42, 43 | 15 → 44, 45, 46 | 16 → 47, 48, 49...\n(لاحظ إن 41 و42 و43 كلهم من 14، وده اللي بيخلي الهدف قريب.)\n**(b) ترتيب الـ BFS**:\n2 → 5 → 6 → 7 → 14 → 15 → 16 → 17 → 18 → 19 → 20 → 21 → 22 → **41 → 42** (توقف).\nالهدف 42 بيتلاقى لما نوسّع **14**، لأن أبناءها 41 و42 و43. وعمق الهدف = 3 (2 → 5 → 14 → 42).' }
    ]);

    add(S2, 'ai-l5', [
        { q: '[7] In a game tree, using alpha-beta pruning, current alpha = 4 at a MAX node, evaluating a child MIN node with children {2, 6, 5}. Which nodes can be pruned?\nA) 2 only.   B) 6 and 5 only.   C) 5 only.   D) None.',
          a: 'الإجابة: **B) 6 and 5 only**.\nالسبب: الـ MIN بياخد أول قيمة 2 → β = 2. وبما إن β = 2 ≤ α = 4، الـ MAX مش هيرضى بالفرع ده أصلًا، فمفيش فايدة إننا نكمل — الباقي (6 و5) بيتشطب. (خد بالك: 2 نفسها اتقرت، فمش هي اللي بتتشطب.)' },
        { q: '[10] Consider a MIN node with children values {7, 4, 6}. What is the MIN node value?\nA) 4.   B) 6.   C) 7.   D) 5.',
          a: 'الإجابة: **A) 4**. الـ MIN بيختار الأصغر: min(7,4,6) = 4.' },
        { q: '[2A] Draw a 3-level game tree with branching factor 2 for the minimax algorithm with alpha-beta pruning. Leaf values: {2, 3, 1, 5, 4, 7, 6, 2}. Identify the optimal value for the root and explain any cut-off points.',
          a: '**الشجرة**: الجذر MAX، تحته عقدتين MIN، كل واحدة تحتها عقدتين MAX، وكل واحدة تحتها ورقتين.\n- MAX₁(2,3) = **3**، MAX₂(1,5) = **5** → MIN₁ = min(3,5) = **3**. الجذر α = 3.\n- MAX₃(4,7) = **7**، MAX₄(6,2) = **6** → MIN₂ = min(7,6) = **6**.\n- الجذر = max(3,6) = **6**.\n**القيمة المثلى = 6**.\n**القطع (cut-off)**: بالترتيب ده **مفيش أي قطع** — عند MIN₂ بعد 7 (β=7 > α=3) لازم نكمل، وبعد 6 بيبقى β=6 وبرضه > 3. القطع بيحصل لو الترتيب اتغير: مثلًا لو MAX₃ قيّم 7 الأول وMIN₂ شاف 7 وبعده MAX₄ رجّع 2، كان β هيبقى 2 ≤ 3 ويتشطب الباقي. الدرس: alpha-beta بيعتمد على **ترتيب** الأبناء.' },
        { q: '[2B] Consider a state space where the start state is 1 and each state k has two successors: 2k and 2k+1.\n(a) Draw the portion of the state space for states 1 to 15.\n(b) Suppose the goal state is 11. List the order in which nodes will be visited for breadth-first search, depth-limited search with limit 3, and iterative deepening search.',
          a: '**(a) الشجرة**: 1 → 2, 3 → (4,5), (6,7) → (8,9), (10,11), (12,13), (14,15).\n**(b) BFS**: 1 → 2 → 3 → 4 → 5 → 6 → 7 → 8 → 9 → 10 → **11** (الهدف بيتلاقى لما نوسّع 5، لأن أبناءها 10 و11).\n**Depth-limited (limit = 3)**: 1 → 2 → 4 → 8 → 9 → 5 → 10 → **11** (بينزل لعمق 3 وبعدين يرجع).\n**Iterative deepening**:\n- depth 0: 1\n- depth 1: 1, 2, 3\n- depth 2: 1, 2, 4, 5, 3, 6, 7\n- depth 3: 1, 2, 4, 8, 9, 5, 10, **11** → توقف.\nملاحظة: الـ IDDFS بيعيد الزيارة من الأول كل مرة، لكن التكلفة الزيادة صغيرة لأن معظم العُقد في آخر مستوى.' }
    ]);
})();
