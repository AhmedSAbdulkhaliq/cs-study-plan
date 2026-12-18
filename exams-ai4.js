/* AI exam questions: final 2025 (cs/sc/ai) — the folder holds only part of the paper (fill-ins + MCQs 21-30). Answers are the paper's own key. */
(function () {
    var S = 'نهائي ٢٠٢٥ (AI301 - ورقة cs/sc/ai، مفتاح الورقة نفسه)';
    function add(lid, arr) {
        arr.forEach(function (e) { e.src = S; e.mine = false; });
        EXAM_QUESTIONS[lid] = (EXAM_QUESTIONS[lid] || []).concat(arr);
    }

    add('ai-l2', [
        { q: '[1] In a search problem, a ......... describes what each action does. Results(s, a) returns the state that results from doing action a in state s.',
          a: '**transition model**. هي اللي بتقول: لو أنا في حالة s وعملت a، هبقى في أنهي حالة. ومعاها الـ state space والـ initial state والـ goal test والـ path cost بيكملوا تعريف المسألة.' },
        { q: '[2] The state space can be represented as a ......... in which the vertices are ......... and the directed edges between them are .........',
          a: '**graph** / **states** / **actions**. الرسم البياني ده هو اللي البحث بيمشي فيه: كل عقدة حالة، وكل ضلع فعل بيوصلك لحالة تانية.' }
    ]);

    add('ai-l1', [
        { q: '[3] Through the properties of environment, ......... and ......... are examples of partially observable stochastic environment. But image analysis is a ......... environment.',
          a: '**taxi driving** و **medical diagnosis** / **fully observable**. السواقة والتشخيص الطبي مفيش فيهم رؤية كاملة والنتيجة مش مضمونة (stochastic)، أما تحليل صورة فكل اللي في الصورة قدامك (fully observable).' },
        { q: '21. In which type of environment does a navigation agent in a GPS application operate?\nA. Fully observable and deterministic   B. Dynamic and partially observable   C. Static and discrete   D. Deterministic and single-agent',
          a: 'الإجابة: **B. Dynamic and partially observable**. الطريق بيتغير (dynamic) والـ agent مش شايف كل حاجة حواليه (partially observable).' },
        { q: '22. Why is the stock market considered a stochastic environment for prediction?\nA. The stock market follows a deterministic pattern   B. Events occur randomly, making future prices uncertain   C. The environment remains static over time   D. The number of trades is fully observable',
          a: 'الإجابة: **B**. الـ stochastic معناه إن نفس الفعل مش بيضمن نفس النتيجة، فالأسعار مش قابلة للتنبؤ بشكل مؤكد.' },
        { q: '23. What determines the complexity of the task environment in a language translation system?\nA. The number of languages and phrases to be translated   B. The visibility of input sentences   C. The static nature of grammar rules   D. The deterministic generation of output',
          a: 'الإجابة: **A**. حجم فضاء المسألة (عدد اللغات والعبارات) هو اللي بيحدد التعقيد، مش ثبات القواعد.' },
        { q: '24. How is a semi-dynamic environment characterized?\nA. The environment changes randomly   B. The environment remains unchanged, but the performance score changes   C. Only other agents can modify the environment   D. The environment changes at fixed intervals',
          a: 'الإجابة: **B**. الـ semi-dynamic: البيئة نفسها ثابتة، لكن تقييم أداء الـ agent بيتغير مع الوقت (زي الشطرنج: الرقعة ثابتة والنتيجة بتتغير).' },
        { q: '25. Which of the following is considered an actuator in an autonomous taxi system?\nA. GPS   B. Camera   C. Steering wheel   D. Speedometer',
          a: 'الإجابة: **C. Steering wheel**. الـ actuators هي اللي بتنفذ (عجلة القيادة، الفرامل، البنزين)، أما الـ sensors فهي اللي بتقرأ (GPS، كاميرا، عدّاد سرعة).' },
        { q: '26. What are the main components of an agent?\nA. Architecture   B. Agent function   C. Architecture and program   D. Perception sequence',
          a: 'الإجابة: **C. Architecture and program**. الـ agent = معمارية (الهاردوير/الجسم) + برنامج (اللي بيحول الـ percepts لأفعال).' },
        { q: '27. When a change occurs in the environment, which type of agent requires updating?\nA. Goal-based agent   B. Utility-based agent   C. Reflex-based agent   D. Learning-based agent',
          a: 'الإجابة: **C. Reflex-based agent**. الـ reflex agent بيعتمد على قواعد جاهزة (condition-action)، فلما البيئة تتغير قواعده بتبقى غلط ولازم تتحدث. الـ learning agent هو اللي بيتكيف بنفسه.' },
        { q: '28. How is poker classified as an environment?\nA. Fully observable   B. Partially observable   C. Deterministic   D. Static only',
          a: 'الإجابة: **B. Partially observable**. مش شايف كروت الخصم، وفيها عنصر حظ (stochastic) كمان.' },
        { q: '29. What is the relationship between rationality and the thought process?\nA. Rationality concerns only the thought process   B. Rationality concerns only the decisions made   C. Rationality involves both decisions and the thought process   D. Rationality is independent of both',
          a: 'الإجابة: **B. Rationality concerns only the decisions made**. الـ rational agent بيتحكم في قراراته وأفعاله، مش في طريقة تفكيره الداخلية. (وفيه تعريف في الكتاب: act rationally.)' },
        { q: '30. What is a key element of the "standard model" in AI?\nA. Emotional intelligence   B. Human-like behavior   C. Goal achievement   D. Speed of processing',
          a: 'الإجابة: **C. Goal achievement**. الـ standard model = الـ agent العاقل اللي بيحقق هدفه بأفضل نتيجة، مش بالضرورة إنه يتصرف زي الإنسان.' }
    ]);

    add('ai-l8', [
        { q: '[4] Genetic Algorithms (GA) use principles of natural evolution. Five important features: ......... (possible solution considered as an individual), ......... (represents the main requirements of the desired solution), ......... (defines how individuals are selected for reproduction), ......... (how chromosomes of parents are mixed), and ......... (creates random changes in the genetic codes of the offspring).',
          a: '**encoding** / **fitness function** / **selection operator** / **crossover operator** / **mutation operator**.\nبالعربي: ترميز الحل كفرد (chromosome)، دالة اللياقة اللي بتقيّم الحل، اختيار الأفراد للتناسل (زي roulette wheel)، التزاوج بين الآباء لتكوين أبناء، والطفرة العشوائية اللي بتضيف تنوع. ودي مكونات GA الخمسة اللي بيتسأل عليها.' }
    ]);
})();
