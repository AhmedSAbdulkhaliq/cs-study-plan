/* AI exam questions: midterm 2026 (11 Oct 2026, AI301, Dr Mahmoud Abdelal & Dr Esraa Abdalla). Answers by us. */
(function () {
    var S = 'ميدتيرم ٢٠٢٦ (١١ أكتوبر ٢٠٢٦ - د. محمود عبد العال و د. إسراء عبد الله) AI301';
    var add = function (lid, arr) {
        arr.forEach(function (e) { e.src = S; e.mine = true; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    };

    add('ai-l1', [
        { q: 'An agent function maps actions to percept histories.',
          a: 'False. الـ agent function بتمشي في الاتجاه العكس: من **percept sequence** (تاريخ الـ percepts) إلى **action**.' },
        { q: 'An agent program runs on architecture to implement an agent function.',
          a: 'True. الـ program + الـ architecture مع بعض بيحققوا الـ agent function.' },
        { q: 'A rational agent is guaranteed to succeed because it maximizes expected performance.',
          a: 'False. الـ rational agent بيزوّد الـ **expected** performance؛ النجاح الفعلي مش مضمون لأن البيئة ممكن تكون stochastic.' },
        { q: 'In the taxi PEAS description, brakes are classified as sensors.',
          a: 'False. الفرامل **actuators**، والـ sensors هي الكاميرا والـ GPS والـ speedometer.' },
        { q: 'For the internet-shopping agent, following a URL is an actuator action.',
          a: 'True. الـ action هنا هو إنه يفتح اللينك (actuator = click/follow)، والـ sensor هو اللي بيقرأ الصفحة.' },
        { q: 'A simple reflex agent selects actions using condition-action rules.',
          a: 'True. ده تعريفه بالظبط: if condition then action على الـ percept الحالي.' },
        { q: 'All four basic agent types can be turned into learning agents.',
          a: 'True. أي نوع (reflex، model-based، goal-based، utility-based) ممكن نضيف له element learning فيبقى learning agent.' },
        { q: 'The environment in which an agent operates has no effect on its design.',
          a: 'False. شكل البيئة (observable/deterministic/static/...) هو اللي بيحدد تصميم الـ agent المناسب.' },
    ]);

    add('ai-l2', [
        { q: 'A deterministic, fully observable task gives rise to a single-state problem.',
          a: 'True. لو كل حاجة واضحة ومحددة، الـ agent عارف الـ state بالظبط ومحتاج يخطط من حالة واحدة.' },
        { q: 'A single-state problem includes an initial state, successor function, goal test, and path cost.',
          a: 'True. دي مكونات صياغة المسألة الخمسة (مع الـ actions).' },
        { q: 'An abstract state must represent exactly one real-world state.',
          a: 'False. الـ abstract state بتمثل **مجموعة** من الحالات الحقيقية (abstraction = تجميع حالات متشابهة).' },
        { q: 'A state, rather than a search node, stores the parent pointer and path cost.',
          a: 'False. الـ **node** هو اللي بيحفظ parent و path cost و depth؛ الـ state مجرد وصف للحالة.' },
        { q: 'An unknown state space leads to an online exploration problem.',
          a: 'True. لو مش عارف الـ state space، لازم يستكشفه وهو شغال (online search).' },
        { q: 'What determines the path cost in robotic assembly?\na. Execution time   b. Move count   c. Path length   d. Tile position',
          a: 'الإجابة: **a. Execution time**. في التجميع الآلي الوقت اللي بتاخده الحركة هو التكلفة الحقيقية.' },
        { q: 'What does b represent in search-complexity notation?\na. Goal depth   b. Path cost   c. Branching factor   d. Depth limit',
          a: 'الإجابة: **c. Branching factor**. b = عدد الـ successors في المتوسط، و d = عمق الحل، و m = أقصى عمق.' },
        { q: 'What is a sequence of actions from the initial state to a goal state called?\na. State   b. Percept   c. Branching   d. Solution',
          a: 'الإجابة: **d. Solution**.' },
    ]);

    add('ai-l3', [
        { q: 'Breadth-first search maintains its fringe as a LIFO queue.',
          a: 'False. BFS بيستخدم **FIFO** queue؛ الـ LIFO ده DFS.' },
        { q: 'Breadth-first search is always optimal even when step costs differ.',
          a: 'False. BFS optimal بس لما تكاليف الخطوات متساوية. لو التكاليف مختلفة، UCS هو اللي بيضمن الـ optimality.' },
        { q: 'Uniform-cost search expands the unexpanded node with the lowest path cost.',
          a: 'True. ده تعريف UCS بالظبط (fringe = priority queue على g(n)).' },
        { q: 'Depth-first search uses O(bm) space.',
          a: 'True. DFS بيحفظ بس المسار الحالي وإخواته: O(bm) — وده ميزته الكبيرة.' },
        { q: 'Iterative deepening repeatedly runs depth-limited search with increasing limits.',
          a: 'True. limit = 0, 1, 2, ... لحد ما يلاقي الحل، وبيدّي نفس نتيجة BFS بمساحة DFS.' },
        { q: 'Uniform-cost search is uninformed because it does not use a heuristic estimate.',
          a: 'True. UCS بيعتمد على g(n) بس، فمفيش heuristic، فهو uninformed (blind).' },
        { q: 'A search strategy is optimal if it finds any solution whenever one exists.',
          a: 'False. الوصف ده هو **completeness**. الـ optimality معناها إنها تلاقي **أقل تكلفة**.' },
        { q: 'What is the path cost of one 8-puzzle move?\na. 0   b. 2   c. 4   d. 1',
          a: 'الإجابة: **d. 1**. كل حركة تكلفتها 1، فالـ path cost = عدد الحركات.' },
        { q: 'Which search criterion measures the maximum number of nodes held in memory?\na. Completeness   b. Optimality   c. Time complexity   d. Space complexity',
          a: 'الإجابة: **d. Space complexity**.' },
        { q: 'What does tree search return when its fringe is empty?\na. Failure   b. Cutoff   c. Goal   d. Path',
          a: 'الإجابة: **a. Failure**. الـ Cutoff بترجع من depth-limited search لما توصل الحد.' },
        { q: 'Uniform-cost search becomes equivalent to breadth-first search when step costs are:\na. Negative   b. Equal   c. Random   d. Unknown',
          a: 'الإجابة: **b. Equal**. لو كل الخطوات نفس التكلفة، ترتيب UCS = ترتيب BFS.' },
        { q: 'What fringe discipline is used in depth-first search?\na. FIFO   b. Sorted   c. Priority   d. LIFO',
          a: 'الإجابة: **d. LIFO** (stack).' },
        { q: 'What does depth-limited search return on reaching its limit without a goal?\na. Cutoff   b. Success   c. Action   d. State',
          a: 'الإجابة: **a. Cutoff**.' },
        { q: 'What is the first depth limit used in iterative deepening?\na. 1   b. d   c. 0   d. m',
          a: 'الإجابة: **c. 0**. بيبدأ من الصفر وبيزود واحد كل مرة.' },
        { q: 'What does graph search use to record explored states?\na. Percepts   b. Closed set   c. Heuristic   d. PEAS',
          a: 'الإجابة: **b. Closed set** (explored set) عشان ميرجعش يوسّع نفس الـ state.' },
        { q: 'Which symbol denotes the depth of the least-cost solution?\na. d   b. m   c. b   d. l',
          a: 'الإجابة: **a. d**.' },
    ]);

    add('ai-l4', [
        { q: 'A* expands nodes with f(n) greater than the optimal solution cost C*.',
          a: 'False. A* بـ heuristic admissible **ما بيوسّعش** أي نود f(n) > C*، وده اللي بيضمن الـ optimality.' },
        { q: 'The effectiveness of an informed search algorithm depends largely on the quality of its heuristic function.',
          a: 'True. heuristic أدق = نودز أقل ووقت أقل.' },
        { q: 'Best-first search always expands the least desirable unexpanded node.',
          a: 'False. بيوسّع **الأكثر** مرغوبية، يعني اللي عنده أقل evaluation function.' },
        { q: 'Greedy best-first search uses both g(n) and h(n) to rank nodes.',
          a: 'False. Greedy بيستخدم **h(n)** بس؛ اللي بيستخدم g+h هو A*.' },
        { q: 'In greedy search, h(n) is the accumulated cost from the start node.',
          a: 'False. h(n) = التكلفة **المتوقعة** للهدف. اللي بيتجمع من البداية هو g(n).' },
        { q: 'Which function prioritizes nodes in greedy best-first search?\na. g(n)   b. h(n)   c. Depth   d. f(n)',
          a: 'الإجابة: **b. h(n)**.' },
        { q: 'If g(n) = 10 and h(n) = 3, what is A*\'s f(n)?\na. 3   b. 10   c. 13   d. 30',
          a: 'الإجابة: **c. 13**. f(n) = g(n) + h(n).' },
        { q: 'An admissible heuristic cannot exceed which quantity?\na. True cost   b. Node depth   c. Branching factor   d. Path prefix',
          a: 'الإجابة: **a. True cost**. h(n) ≤ التكلفة الحقيقية للوصول للهدف، وإلا مش admissible.' },
    ]);

})();
