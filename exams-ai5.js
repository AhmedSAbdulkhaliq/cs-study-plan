/* AI exam questions: final Jan 2022 (AI301, Benha, Dr. Sara Sweidan & Dr. Ibrahim Zaghloul).
   The paper's answers are not official: the marks on the scan are pen ticks, so every item is flagged as ours. */
(function () {
    var S = 'نهائي ٢٠٢٢ (يناير - AI301، د. سارة سويدان ود. إبراهيم زغلول)';
    function add(lid, arr) {
        arr.forEach(function (e) { e.src = S; e.mine = true; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    }

    add('ai-l1', [
        { q: '1.2) A learning agent can be divided into four conceptual components, ....... is responsible for selecting external actions.\nA. learning element   B. critic   C. performance element   D. problem generator',
          a: 'الإجابة: **C. performance element**. الأربعة: performance element (بيختار الفعل)، learning element (بيعدّل ويحسّن)، critic (بيقيّم أداء الـ agent)، problem generator (بيقترح أفعال استكشافية).' },
        { q: '1.3) ....... specifies the agent\'s action in response to every possible percept sequence.\nA. Agent function   B. Critic   C. Agent program   D. Mobile agent',
          a: 'الإجابة: **A. Agent function**. الـ agent function هي الخريطة من percepts لأفعال (مفهوم رياضي)، والـ agent program هو الكود اللي بينفذها فعليًا على الـ architecture.' },
        { q: '1.4) ....... is the ability to comprehend and profit from experience.\nA. Intelligence   B. Reasoning   C. Agent   D. Artificial intelligence',
          a: 'الإجابة: **A. Intelligence**. "تفهم وتستفيد من الخبرة" = intelligence. أما AI فهي العلم اللي بيبني أنظمة تعمل بذكاء.' },
        { q: '1.5) A pure reflex agent ignores previous percepts, so cannot obtain an optimal state estimate in ....... environment.\nA. partially observable   B. static   C. deterministic   D. discrete',
          a: 'الإجابة: **A. partially observable**. لو البيئة partially observable، لازم الـ agent يفتكر الـ percepts القديمة (model-based) عشان يعرف حالته؛ الـ reflex اللي بيعتمد على الـ percept الحالي بس بيبقى أعمى عن الجزء المخفي.' },
        { q: '2.1) True or False: An agent that senses only partial information about the state cannot be perfectly rational.',
          a: '**False**. الرشد نسبي للمعلومات المتاحة (rationality is relative to the percept sequence). الـ agent ممكن يكون عاقل تمامًا بالنسبة للي شايفه، حتى لو مش شايف كل حاجة.' },
        { q: '2.2) True or False: The input to an agent program is the same as the input to the agent function.',
          a: '**True**. الاتنين بياخدوا الـ percept sequence. الـ agent program بيحسب الـ agent function، فالـ input واحد والفرق إن الأولى كود والثانية دالة.' },
        { q: '[4.1] According to the properties of task environments, explain the difference between a static environment and a dynamic environment, with examples.',
          a: '**Static**: البيئة مش بتتغير أثناء ما الـ agent بياخد قراره، فمفيش ضغط وقت. مثال: الشطرنج لو الخصم مبيتحركش، وحل كلمات متقاطعة، والبحث في خريطة ثابتة.\n**Dynamic**: البيئة بتتغير أثناء التفكير، فالقرار لازم يتاخد بسرعة. مثال: قيادة عربية في الزحمة، والطيران، ومباراة فيديو.\n**Semi-dynamic**: البيئة نفسها ثابتة لكن تقييم الأداء بيتغير مع الوقت (الشطرنج: الرقعة ثابتة والنتيجة بتتغير).\nنقطة كمان: لو البيئة dynamic والـ agent بياخد وقت طويل في التفكير، ده معناه إنه هيبقى غير عاقل — لازم يبقى سريع.' },
        { q: '3.2) Match: "Specification includes the performance measure, the external environment, the actuators, and the sensors." — a) Depth-first  b) Inference engine  c) A task environment  d) Machine Learning  e) Genetic Algorithms',
          a: 'الإجابة: **c) A task environment**. التعريف ده هو **PEAS**: Performance measure, Environment, Actuators, Sensors — بنوصف بيه أي task environment قبل ما نصمم الـ agent.' }
    ]);

    add('ai-l3', [
        { q: '3.1) Match: "Search has much smaller needs for memory." — a) Depth-first  b) Inference engine  c) A task environment  d) Machine Learning  e) Genetic Algorithms',
          a: 'الإجابة: **a) Depth-first**. الـ DFS بيحتفظ بممر واحد بس من الجذر (O(bm) ميموري)، عكس الـ BFS اللي بيحتفظ بمستوى كامل (O(b^d)) وبيفرّغ الميموري.' }
    ]);

    add('ai-l4', [
        { q: '1.1) ....... expands nodes with minimal h(n), not optimal.\nA. Greedy best first search   B. A* search   C. Uniform cost search   D. none of them',
          a: 'الإجابة: **A. Greedy best first search**. بيبص على الـ h بس (تقديره للمسافة للهدف) ومش بيحسب الـ g، فممكن ياخد طريق طويل جدًا ويبقى غير optimal. الـ A* بيجمع الاتنين f = g + h فبيبقى optimal لو الـ h admissible.' },
        { q: '2.3) True or False: Inadmissible heuristic break optimality by trapping good plans on the fringe.',
          a: '**True**. لو الـ heuristic بتكبر عن التكلفة الحقيقية (inadmissible)، الـ A* ممكن يفتكر إن مسار كويس بعيد ويسيبه في الـ frontier وياخد مسار أوحش — فبيخسر الـ optimality.' },
        { q: '[4.2] Using the state space S→A(4)→D(6)→F(2)→H(2), S→B(3)→E(8)→F(2), S→C(2)→H(20), with heuristic values S=18, A=14, B=13, C=20, D=10, E=8, F=5, H=0:\n[a] find the best solution from start to goal using uniform cost search and A* search.\n[b] for each solution, indicate separately whether it is optimal or not.',
          a: '**[a] Uniform Cost Search**: بيوسّع بالتكلفة g. الترتيب: S(0) → C(2) → B(3) → A(4) → D(10) → E(11) → F(12) → F(13) → **H(14)**. المسار: **S → A → D → F → H = 14**.\n**[a] A***: بيوسّع بـ f = g + h. الترتيب: S(f=18) → B(f=16) → A(f=18) → E(f=19) → D(f=20) → F(f=18) → **H(f=15)**. المسار: **S → B → E → F → H = 15**.\n**[b]** الـ UCS **optimal** (14 هو أرخص مسار فعلًا). الـ A* هنا **مش optimal** لأنه رجّع 15، والسبب إن الـ heuristic مش admissible: h(B) = 13 لكن التكلفة الحقيقية من B = 8+2+2 = 12، فـ h أكبر من الحقيقة → الـ A* شال المسار الأرخص من الاعتبار. الدرس: A* بيبقى optimal بس لو الـ h admissible (أو consistent).' }
    ]);

    add('ai-l5', [
        { q: '[5.1] Given a game tree: MAX node A, MIN nodes B and C; B has MAX children D (leaves 4, 3) and E (leaf 6 and a pruned leaf); C has MAX children F (leaves 2, 1) and G (leaf 9 and a pruned leaf). Using Minimax, what value does MAX select at node A?',
          a: '**A = 4**.\nالخطوات: D = max(4,3) = **4**، E = **6** (الورقة المتشطبة مش موجودة في الـ minimax الكامل)، F = max(2,1) = **2**، G = **9**.\nعند الـ MIN: B = min(4,6) = **4**، C = min(2,9) = **2**.\nعند الـ MAX الجذر: A = max(4,2) = **4**. يعني MAX هيلعب في اتجاه B.' },
        { q: '[5.2] In the same tree, using Minimax with Alpha-Beta pruning (children left to right), how many states will be pruned (not examined)?',
          a: '**إجابتنا: ٣ أوراق مش هتتفحص** (فرع G كله: العقدة G وولاديها) لو طبّقنا alpha-beta بدقة:\n- عند D: 4 ثم 3 → D = 4، فـ β(B) = 4 و α(A) = 4.\n- عند E: أول ابن 6، والـ max بيكبر α لـ 6 ≥ β = 4 → نقص باقي أبناء E → **ورقة واحدة متشطبة**.\n- B = min(4,6) = 4.\n- عند C: α = 4. عند F: 2 ثم 1 → F = 2 → β(C) = 2 ≤ α = 4 → **فرع G كله مش هيتفحص** (عقدة + ورقتين) → ورقتين متشطبتين.\nالمجموع = **3 أوراق** (أو 4 عُقد لو حسبت عقدة G نفسها).\nملاحظة: علامات القلم على الورقة بتشطب ورقة واحدة تحت E وورقة واحدة تحت G (يعني 2) لأنها وقفت عند كل max node بعد أول ابن — الحساب السليم بيكمّل شروط β ≤ α على مستوى الأب، فالنتيجة 3.' }
    ]);

    add('ai-l7', [
        { q: '1.6) In the IF-THEN rule structure, the second part that comes after (Then) is called:\nA. Antecedent   B. Consequent   C. Result   D. Knowledge',
          a: 'الإجابة: **B. Consequent**. IF = الـ antecedent (الشرط)، THEN = الـ consequent (النتيجة/الفعل).' },
        { q: '1.7) Forward chaining is the ....... driven reasoning.\nA. rule   B. goal   C. data   D. None of these',
          a: 'الإجابة: **C. data**. الـ forward chaining بيبدأ من الـ facts (data) ويمشي بقواعد لحد ما يوصل لنتيجة، والـ backward chaining هو الـ goal-driven (بيبدأ من الهدف ويرجع يسأل عن الحقائق اللي محتاجها).' },
        { q: '1.10) In rule-based expert systems, rules are stored in .......\nA. knowledge base   B. database   C. dataset   D. none of these',
          a: 'الإجابة: **A. knowledge base**. الـ knowledge base فيها القواعد والحقائق، والـ inference engine هو اللي بيمشي عليها.' },
        { q: '1.11) In backward chaining, the inference engine stores the rules in a ....... while looking for a new sub-goal.\nA. queue   B. list   C. tree   D. stack',
          a: 'الإجابة: **D. stack**. الـ backward chaining بيدفع الـ sub-goals على stack (LIFO) ويحل آخر واحد الأول، فالرجوع لورا طبيعي.' },
        { q: '1.12) Rules in expert systems are represented as:\nA. for loops   B. low level code   C. binary strings   D. if-then statements',
          a: 'الإجابة: **D. if-then statements**. الشكل الأساسي للقاعدة: IF <conditions> THEN <action>.' },
        { q: '3.4) Match: "carries out the reasoning whereby the expert system reaches a solution." — a) Depth-first  b) Inference engine  c) A task environment  d) Machine Learning  e) Genetic Algorithms',
          a: 'الإجابة: **b) Inference engine**. هو المحرك اللي بيطبّق القواعد على الحقائق للوصول للحل.' }
    ]);

    add('ai-l8', [
        { q: '1.8) The stochastic operator in genetic algorithms that replicates the most successful solutions found in a population is called .......\nA. selection   B. crossover   C. mutation   D. deletion',
          a: 'الإجابة: **A. selection**. الـ selection بيختار الأفراد الأنسب (زي roulette wheel)، الـ crossover بيخلط جينات الأبوين، والـ mutation بيعمل تغيير عشوائي في الجينات.' },
        { q: '1.9) If the label in a machine-learning problem is a discrete variable, then ....... should be used for building the prediction model.\nA. data collection   B. classification   C. regression   D. feature extraction',
          a: 'الإجابة: **B. classification**. label متقطع (فئات) → classification. لو الـ label مستمر (رقم حقيقي) → regression.' },
        { q: '1.13) One of the disadvantages of expert systems:\nA. Rules are complex   B. Inability to learn   C. Knowledge should be complete   D. non-standard rule structure',
          a: 'الإجابة: **B. Inability to learn**. الـ expert system التقليدي مش بيتعلم من خبرته، لازم حد يعدّل الـ knowledge base بإيده. (واختيار C كمان فيه منطق: لازم المعرفة تكون كاملة، وده عيب، لكن الإجابة المتعارف عليها هي عدم القدرة على التعلم.)' },
        { q: '1.14) When training data contains only the input vectors with no target value, we use ....... learning.\nA. Supervised   B. Unsupervised   C. Directed   D. Active',
          a: 'الإجابة: **B. Unsupervised**. مفيش labels، فالنموذج بيدور على أنماط/تجمعات بنفسه (clustering).' },
        { q: '1.15) The phase in machine learning in which a portion of the raw data is used to evaluate the prediction accuracy is called:\nA. training   B. comparison   C. testing   D. none of these',
          a: 'الإجابة: **C. testing**. بنقسم البيانات: تدريب للنموذج، واختبار (test set) لقياس دقته على بيانات مشافها.' },
        { q: '2.4) True or False: The prediction accuracy in machine learning depends on the amount of training data.',
          a: '**False (زي ما الورقة محددة)**. الكمية لوحدها مش كفاية — الدقة بتعتمد على جودة البيانات، وتمثيل الـ features، واختيار النموذج، وتوازن الفئات. (في امتحانات تانية بتعتبرها True لأن بيانات أكتر غالبًا بتساعد، فاللي بيفرق هو السبب اللي مكتوب.)' },
        { q: '2.5) True or False: The project manager is the person capable of designing, building and testing an expert system.',
          a: '**False**. اللي بيصمم ويبني ويختبر هو **knowledge engineer** مع الـ domain expert. الـ project manager بيدير المشروع والوقت والموارد، مش بيبني النظام.' },
        { q: '3.3) Match: "A probabilistic optimization algorithm that is inspired by the biological evolution process." — a) Depth-first  b) Inference engine  c) A task environment  d) Machine Learning  e) Genetic Algorithms',
          a: 'الإجابة: **e) Genetic Algorithms**. مستوحاة من التطور الطبيعي: selection + crossover + mutation.' },
        { q: '3.5) Match: "Field of study that gives computers the ability to learn without being explicitly programmed." — a) Depth-first  b) Inference engine  c) A task environment  d) Machine Learning  e) Genetic Algorithms',
          a: 'الإجابة: **d) Machine Learning**. تعريف Samuel الشهير: التعلم من البيانات بدون برمجة صريحة لكل حالة.' },
        { q: '[4.3] What is a conflict set in a rule-based expert system?',
          a: 'الـ **conflict set** هو مجموعة القواعد اللي شرطها (antecedent) اتحقق في الـ working memory في اللحظة دي — يعني كل القواعد اللي "شغالة" وجاهزة تنفذ. الـ inference engine لازم يختار قاعدة واحدة منها، وده اسمه conflict resolution.' },
        { q: '[4.4] Mention at least ONE of the methods used for conflict resolution.',
          a: 'طرق حل التعارض (تكفي واحدة):\n- **Priority / rule order**: القواعد مرتبة بأهمية، الأعلى أولوية يتنفذ.\n- **Recency**: القاعدة اللي بتستخدم أحدث حقيقة في الـ working memory.\n- **Specificity**: القاعدة اللي شرطها أكثر تحديدًا (أقل عمومية).\n- **Longest match**: القاعدة اللي بتطابق أكبر عدد من الشروط.' },
        { q: '[4.5] What are the advantages of expert systems over conventional programs?',
          a: '1) **المعرفة منفصلة عن الكود** (knowledge base + inference engine) فسهل تعديلها وإضافة قواعد.\n2) بتشتغل في مجالات مفيش فيها حل خوارزمي واضح (تشخيص طبي، تقييم ائتماني).\n3) بتشرح استنتاجها (explanation facility): ليه وصلت للنتيجة دي.\n4) بتخلي خبرة خبير متاحة ومتكررة ٢٤ ساعة وفي أماكن كتير، وبتحافظ على الخبرة بعد ما الخبير يمشي.\n5) بتقلل التكلفة والأخطاء في القرارات الروتينية.' },
        { q: '[4.6] Define Machine Learning and mention: when we should use it? and learning in machine learning is classified into THREE main types — mention them.',
          a: '**التعريف**: Machine Learning فرع من AI بيبني نماذج بتتعلم من البيانات وتحسّن أداءها بالتجربة، بدون ما نكتب قواعد صريحة لكل حالة (Samuel: القدرة على التعلم بدون برمجة صريحة).\n**امتى نستخدمه؟** لما المشكلة معقدة/قواعدها مش معروفة أو بتتغير، أو عندنا بيانات كفاية ومحتاجين تنبؤ/تصنيف، أو محتاجين النظام يتحسن مع الوقت.\n**الثلاث أنواع**: **Supervised** (بيانات فيها labels)، **Unsupervised** (بدون labels، clustering)، **Reinforcement** (تعلم بالمكافأة والعقاب من البيئة).' }
    ]);
})();
