import type { TopicContent } from '../../../types/curriculum';

export const CH04_TOPICS_EN: TopicContent[] = [
  {
    id: 'ch4-t1',
    chapterId: 'ch4',
    number: '4.1',
    title: 'Vector Space Definition and 10 Axioms',
    shortSummary: 'Abstract vector space rules and examples: ℝⁿ, polynomials, matrices, and functions.',
    pdfPages: 'PDF pp. 94–98',
    blocks: [
      {
        type: 'heading',
        text: 'Why Go Beyond Arrows?',
      },
      {
        type: 'paragraph',
        text: 'In linear algebra, a “vector” is not restricted to arrows or tuples. Adding two polynomials, adding two matrices, or scaling a continuous function all follow the **exact same algebraic rules**. Instead of proving every theorem four separate times for arrows, polynomials, matrices, and functions, we package those shared rules into one idea: a **vector space**.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Ten Axioms of a Real Vector Space (5 Addition + 5 Scalar Multiplication)',
        body: [
          'Let $V$ be a nonempty set equipped with addition ($\\mathbf{u} + \\mathbf{v}$) and real scalar multiplication ($\\lambda\\mathbf{u}$). For all $\\mathbf{u}, \\mathbf{v}, \\mathbf{w} \\in V$ and $\\lambda, \\mu \\in \\mathbb{R}$ (the source PDF writes Axiom 4 using $\\mathbf{x}$ as $\\mathbf{x} + \\mathbf{0} = \\mathbf{0} + \\mathbf{x} = \\mathbf{x}$):',
        ],
        latex: String.raw`\begin{aligned}
\text{Addition (1–5):} & \\
1.\ & \mathbf{u} + \mathbf{v} \in V \quad \text{(closure under addition)} \\
2.\ & \mathbf{u} + \mathbf{v} = \mathbf{v} + \mathbf{u} \quad \text{(commutativity)} \\
3.\ & \mathbf{u} + (\mathbf{v} + \mathbf{w}) = (\mathbf{u} + \mathbf{v}) + \mathbf{w} \quad \text{(associativity)} \\
4.\ & \exists\,\mathbf{0} \in V:\ \mathbf{u} + \mathbf{0} = \mathbf{0} + \mathbf{u} = \mathbf{u} \quad \text{(zero vector)} \\
5.\ & \forall\,\mathbf{u} \in V,\ \exists\,(-\mathbf{u}) \in V:\ \mathbf{u} + (-\mathbf{u}) = (-\mathbf{u}) + \mathbf{u} = \mathbf{0} \\
\text{Scalar Multiplication (6–10):} & \\
6.\ & \lambda\mathbf{u} \in V \quad \text{(closure under scalar multiplication)} \\
7.\ & \lambda(\mathbf{u} + \mathbf{v}) = \lambda\mathbf{u} + \lambda\mathbf{v} \quad \text{(distributivity over vectors)} \\
8.\ & (\lambda + \mu)\mathbf{u} = \lambda\mathbf{u} + \mu\mathbf{u} \quad \text{(distributivity over scalars)} \\
9.\ & \lambda(\mu\mathbf{u}) = (\lambda\mu)\mathbf{u} \quad \text{(scalar associativity)} \\
10.\ & 1 \cdot \mathbf{u} = \mathbf{u} \quad \text{(unit scalar)}
\end{aligned}`,
      },
      {
        type: 'paragraph',
        text: 'Rather than memorizing symbols cold, group them by job: **closure (1 and 6)** keeps operations from escaping the set $V$; **4 and 5** provide a neutral element and inverses so subtraction works; **7 and 8** tie addition and scaling together; and **Axiom 10** ($1\\cdot\\mathbf{u} = \\mathbf{u}$) rules out degenerate rules like $\\lambda \\odot \\mathbf{u} = \\mathbf{0}$.',
      },
      {
        type: 'table',
        headers: ['Vector Space', 'Typical Element', 'Zero Vector ($\\mathbf{0}$)'],
        rows: [
          ['$\\{\\mathbf{0}\\}$ (zero space)', 'Only $\\mathbf{0}$', '$\\mathbf{0}$'],
          ['$\\mathbb{R}^n$', '$(x_1, x_2, \\dots, x_n)$', '$(0, 0, \\dots, 0)$'],
          ['$P_n(\\mathbb{R})$ (degree $\\le n$)', '$a_0 + a_1 x + \\cdots + a_n x^n$', '$0 + 0x + \\cdots + 0x^n$ (zero polynomial)'],
          ['$M_{m\\times n}(\\mathbb{R})$', '$m \\times n$ real matrix', 'All-zero $m \\times n$ matrix'],
          ['$C(\\mathbb{R})$ / $F(-\\infty, \\infty)$', 'Continuous / all real functions', 'Constant zero function $f(x) = 0$ for all $x$'],
        ],
        caption: 'The zero vector is not always the number $0$—it is the neutral element for addition in that specific space.',
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'How to Disprove a Vector Space Quickly',
        body: [
          'Proving a set **is** a vector space requires verifying all 10 axioms for arbitrary vectors and scalars. Disproving it is much faster: find **one failing axiom** and give a single concrete counterexample with real numbers!',
          'Quick example: take positive reals $\\mathbb{R}^+$ with *ordinary* addition and scalar multiplication. With $x = 2 \\in \\mathbb{R}^+$ and $\\lambda = -1$, we get $(-1)\\cdot 2 = -2 \\notin \\mathbb{R}^+$, so Axiom 6 (closure) fails immediately. (Redefine the operations cleverly—as in the worked example below—and even $\\mathbb{R}^+$ becomes a vector space!)',
        ],
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Check that $V$ is nonempty and read the exact definitions of $\\oplus$ and $\\odot$ carefully.',
          'Test **Axioms 1 and 6 (closure)** first—they break most frequently.',
          'Never assume the zero vector is $0$: solve $\\mathbf{u} \\oplus \\mathbf{e} = \\mathbf{u}$ and confirm $\\mathbf{e} \\in V$.',
          'For unusual scalar multiplications, plug small numbers into **Axioms 7, 8, and 10**—most non-examples fail right there.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch4-t1-ex-01',
        title: 'Checking a Non-Standard Vector Space',
        problem: String.raw`On $V = \mathbb{R}^+$ (positive reals), define $x \oplus y = xy$ and $\lambda \odot x = x^\lambda$. Find the zero vector and additive inverse $-x$, and verify that $V$ is a vector space.`,
        steps: [
          '**Closure (Axioms 1 & 6):** For any $x, y > 0$ and $\\lambda \\in \\mathbb{R}$, both the product $xy > 0$ and any real power $x^\\lambda > 0$ remain positive, so both stay inside $\\mathbb{R}^+$.',
          '**Commutativity & associativity (Axioms 2 & 3):** By ordinary real multiplication rules, $x \\oplus y = xy = yx = y \\oplus x$ and $x \\oplus (y \\oplus z) = x(yz) = (xy)z = (x \\oplus y) \\oplus z$.',
          '**Zero vector (Axiom 4):** Solve $x \\oplus e = x$ with the new addition: $xe = x$. Dividing by $x > 0$ gives $e = 1 \\in \\mathbb{R}^+$. (Check: $x \\oplus 1 = x \\cdot 1 = x$.)',
          '**Additive inverse (Axiom 5):** Solve $x \\oplus y = e$ (i.e., $xy = 1$), giving $y = \\frac{1}{x}$. Since $x > 0$, we have $\\frac{1}{x} > 0$, so $-x = \\frac{1}{x} \\in \\mathbb{R}^+$.',
          '**Distributivity (Axioms 7 & 8):** Left: $\\lambda \\odot (x \\oplus y) = (xy)^\\lambda = x^\\lambda y^\\lambda = (\\lambda \\odot x) \\oplus (\\lambda \\odot y)$. Right: $(\\lambda + \\mu) \\odot x = x^{\\lambda + \\mu} = x^\\lambda x^\\mu = (\\lambda \\odot x) \\oplus (\\mu \\odot x)$.',
          '**Scalar associativity & unit scalar (Axioms 9 & 10):** $\\lambda \\odot (\\mu \\odot x) = (x^\\mu)^\\lambda = x^{\\lambda\\mu} = (\\lambda\\mu) \\odot x$ and $1 \\odot x = x^1 = x$. All 10 axioms hold.',
        ],
        finalAnswer: 'Yes, it is a vector space. Zero vector is $1$; negative of $x$ is $1/x$.',
      },
    ],
    tryIt: [
      {
        id: 'ch4-t1-try-01',
        difficulty: 'Temel',
        prompt: String.raw`On $\mathbb{R}^2$, define $(x_1, y_1) \oplus (x_2, y_2) = (x_1 + x_2, y_1 + y_2)$ and $\lambda \odot (x, y) = (\lambda x, y)$. Is this a vector space?`,
        hint: 'Test Axiom 8: $(\\lambda + \\mu)\\odot \\mathbf{u} = \\lambda\\odot\\mathbf{u} \\oplus \\mu\\odot\\mathbf{u}$.',
        steps: [
          'To show a structure is **not** a vector space, one failing axiom is enough. Since $\\odot$ scales only the first coordinate, test Axiom 8 (scalar distributivity): $(\\lambda + \\mu) \\odot \\mathbf{u} = (\\lambda \\odot \\mathbf{u}) \\oplus (\\mu \\odot \\mathbf{u})$.',
          'Pick a simple counterexample: $\\mathbf{u} = (1, 1)$, $\\lambda = 1$, $\\mu = 1$.',
          String.raw`LHS: $(1 + 1) \odot (1, 1) = 2 \odot (1, 1) = (2 \cdot 1,\, 1) = (2, 1)$ (second coordinate is unchanged).`,
          String.raw`RHS: $(1 \odot (1, 1)) \oplus (1 \odot (1, 1)) = (1, 1) \oplus (1, 1) = (1 + 1,\, 1 + 1) = (2, 2)$.`,
          'Since $(2, 1) \\ne (2, 2)$, Axiom 8 fails, so this is not a vector space.',
        ],
        answer: 'No, it is not a vector space (Axiom 8 fails).',
      },
    ],
  },
  {
    id: 'ch4-t2',
    chapterId: 'ch4',
    number: '4.2',
    title: 'Subspaces',
    shortSummary: 'Subspace test: non-emptiness, closure under addition and scalar multiplication.',
    pdfPages: 'PDF pp. 98–100',
    blocks: [
      {
        type: 'heading',
        text: 'Subspace: A Self-Contained Flat World Through the Origin',
      },
      {
        type: 'paragraph',
        text: 'A **subspace** of $V$ is a flat, endless mini-world living inside $V$ that passes straight through the origin. Take any two vectors inside it, add them, or stretch and flip them by any real scalar—you never leave the subset.',
      },
      {
        type: 'list',
        items: [
          '**The only 4 types of subspaces in $\\mathbb{R}^3$:**',
          'Just the origin point: $\\{(0, 0, 0)\\}$.',
          'Any **line** passing through the origin.',
          'Any **plane** passing through the origin.',
          'All of $\\mathbb{R}^3$.',
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: '3-Step Subspace Test (Why 3 Conditions Replace All 10)',
        body: [
          'For $W \\subseteq V$, rules like commutativity, associativity, distributivity, and $1\\cdot\\mathbf{x}=\\mathbf{x}$ are **automatically inherited** from $V$, and additive inverses come free from scalar closure ($-\\mathbf{x} = (-1)\\mathbf{x}$). So only three checks remain:',
          '1. $W \\ne \\varnothing$ (fastest check: **is $\\mathbf{0} \\in W$?**)',
          '2. For all $\\mathbf{x}, \\mathbf{y} \\in W$, $\\mathbf{x} + \\mathbf{y} \\in W$ (closed under addition).',
          '3. For all $\\mathbf{x} \\in W$ and $\\lambda \\in \\mathbb{R}$, $\\lambda\\mathbf{x} \\in W$ (closed under scalar multiplication).',
        ],
      },
      {
        type: 'paragraph',
        text: 'Compare two lines in $\\mathbb{R}^2$: $W_1 = \\{(x, y) : y = 3x\\}$ contains $(0,0)$, and both sums ($y_1+y_2 = 3(x_1+x_2)$) and scalar multiples ($\\lambda y = 3(\\lambda x)$) stay on the line—**yes, a subspace**. By contrast, $W_2 = \\{(x, y) : y = 3x + 2\\}$ misses $(0,0)$ since $0 \\ne 2$—**immediately not a subspace**.',
      },
      {
        type: 'table',
        headers: ['Classic Trap Pattern', 'Why It Fails', 'Quick Counterexample'],
        rows: [
          ['Nonzero constant ($x + y = 1$)', 'Misses the origin ($\\mathbf{0} \\notin W$)', '$(0, 0) \\implies 0 \\ne 1$'],
          ['Inequality ($x \\ge 0$ or $|y| \\le 1$)', 'Negative / large scalar escapes', '$(2, 0) \\in S$, but $(-1)(2, 0) = (-2, 0) \\notin S$'],
          ['Nonlinear term ($y = x^2$)', 'Fails addition & scaling', '$(1, 1) + (1, 1) = (2, 2)$, yet $2 \\ne 2^2 = 4$'],
          ['Union of two lines ($xy = 0$)', 'Sum jumps off both axes', '$(1, 0), (0, 1) \\in S$, yet $(1, 1) \\notin S$'],
        ],
        caption: 'Whenever you spot a constant shift, inequality, square/product, or “or” condition, test these counterexamples first.',
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Fast Elimination Rule',
        body: [
          'If a subset does **not** contain the zero vector $\\mathbf{0}$ (such as a line $y = 2x + 1$ not passing through the origin), it is immediately **not** a subspace.',
        ],
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Check **$\\mathbf{0} \\in W$** first—if it fails, stop and state why.',
          'To **disprove** a subspace, give **one concrete counterexample** breaking addition or scalar multiplication.',
          'To **prove** it IS a subspace, never rely on specific numbers—use generic $\\mathbf{u}, \\mathbf{v} \\in W$ and generic $\\lambda \\in \\mathbb{R}$ to verify Steps 2 and 3 algebraically.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch4-t2-ex-01',
        title: 'Subspace Test: A Plane Through the Origin',
        problem: String.raw`Show whether $W = \{(x, y, z) \in \mathbb{R}^3 \mid 2x - y + 3z = 0\}$ is a subspace of $\mathbb{R}^3$.`,
        steps: [
          'Apply the 3-step subspace test: (1) $\\mathbf{0} \\in W$, (2) closed under addition, (3) closed under scalar multiplication.',
          '**1. Zero vector:** Substitute $(0, 0, 0)$ into the equation: $2(0) - 0 + 3(0) = 0 - 0 + 0 = 0$. Holds, so $(0, 0, 0) \\in W$ ($W \\ne \\varnothing$).',
          String.raw`**2. Addition:** Let $\mathbf{u} = (x_1, y_1, z_1) \in W$ and $\mathbf{v} = (x_2, y_2, z_2) \in W$ be arbitrary, so $2x_1 - y_1 + 3z_1 = 0$ and $2x_2 - y_2 + 3z_2 = 0$. Test $\mathbf{u} + \mathbf{v} = (x_1+x_2,\, y_1+y_2,\, z_1+z_2)$ and regroup: $2(x_1+x_2) - (y_1+y_2) + 3(z_1+z_2) = (2x_1 - y_1 + 3z_1) + (2x_2 - y_2 + 3z_2) = 0 + 0 = 0 \implies \mathbf{u} + \mathbf{v} \in W$.`,
          String.raw`**3. Scalar multiplication:** For any $\lambda \in \mathbb{R}$, test $\lambda\mathbf{u} = (\lambda x_1,\, \lambda y_1,\, \lambda z_1)$ and factor out $\lambda$: $2(\lambda x_1) - (\lambda y_1) + 3(\lambda z_1) = \lambda(2x_1 - y_1 + 3z_1) = \lambda \cdot 0 = 0 \implies \lambda\mathbf{u} \in W$.`,
        ],
        finalAnswer: 'Yes, $W$ is a subspace of $\\mathbb{R}^3$.',
      },
    ],
    tryIt: [
      {
        id: 'ch4-t2-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Is the first quadrant $S = \{(x, y) \in \mathbb{R}^2 \mid x \ge 0,\; y \ge 0\}$ a subspace of $\mathbb{R}^2$?`,
        steps: [
          String.raw`The first two conditions hold: $(0, 0) \in S$ (since $0 \ge 0$), and adding two vectors with nonnegative entries gives nonnegative entries ($x_1+x_2 \ge 0,\, y_1+y_2 \ge 0$).`,
          'Test condition 3 (scalar closure) with a **negative** scalar: pick $\\mathbf{u} = (1, 2) \\in S$ (since $1 \\ge 0, 2 \\ge 0$) and $\\lambda = -1 \\in \\mathbb{R}$.',
          'Compute $\\lambda\\mathbf{u} = (-1)(1, 2) = (-1, -2)$. Both entries are negative, so $(-1, -2) \\notin S$; scalar closure fails.',
        ],
        answer: 'No, it fails closure under scalar multiplication.',
      },
    ],
  },
  {
    id: 'ch4-t3',
    chapterId: 'ch4',
    number: '4.3',
    title: 'Linear Combinations and Span',
    shortSummary: 'Combining vectors linearly and describing the subspace spanned by a set.',
    pdfPages: 'PDF pp. 100–102',
    blocks: [
      {
        type: 'heading',
        text: 'Intuition: Mixing Ingredients and Every Reachable Destination',
      },
      {
        type: 'paragraph',
        text: 'A **linear combination** mixes a set of allowed vectors using scalar weights—scale forward, reverse direction, or turn an ingredient off completely with weight $0$. The **span** $\\operatorname{span}(S)$ is the full map of **every destination you can reach** using only those directions.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Linear Combination and Span',
        body: [
          'For $S = \\{\\mathbf{w}_1, \\dots, \\mathbf{w}_k\\} \\subseteq V$, any vector $c_1\\mathbf{w}_1 + \\cdots + c_k\\mathbf{w}_k$ ($c_i \\in \\mathbb{R}$) is a **linear combination** of $S$.',
          'The set of **all** linear combinations of $S$ is called the **span** of $S$, denoted $\\operatorname{span}(S)$, and it is always a **subspace** of $V$ (setting all $c_i=0$ gives $\\mathbf{0}$, and adding or scaling combinations yields new combinations).',
        ],
      },
      {
        type: 'table',
        headers: ['Vectors in $S$', 'Ambient Space', 'Geometric Picture of $\\operatorname{span}(S)$'],
        rows: [
          ['$\\{\\mathbf{0}\\}$', 'Any space', 'Just the origin point'],
          ['1 nonzero vector', '$\\mathbb{R}^2$ or $\\mathbb{R}^3$', 'A **line** through the origin'],
          ['2 collinear (parallel) vectors', '$\\mathbb{R}^2$ or $\\mathbb{R}^3$', 'Still just that same **line**!'],
          ['2 non-collinear vectors', '$\\mathbb{R}^2$', 'All of $\\mathbb{R}^2$'],
          ['2 non-collinear vectors', '$\\mathbb{R}^3$', 'A **plane** through the origin'],
          ['3 non-coplanar vectors', '$\\mathbb{R}^3$', 'All of $\\mathbb{R}^3$'],
        ],
        caption: 'It is the number of genuinely distinct directions—not raw vector count—that determines the size of the span.',
      },
      {
        type: 'paragraph',
        text: '**Tiny concrete picture:** Can we reach $\\mathbf{v} = (7, 1)$ using $\\mathbf{w}_1 = (1, 0)$ and $\\mathbf{w}_2 = (2, 1)$? From $c_1(1, 0) + c_2(2, 1) = (7, 1)$, the second entry forces $c_2 = 1$, and the first gives $c_1 + 2(1) = 7 \\implies c_1 = 5$. Indeed $5(1, 0) + 1(2, 1) = (7, 1)$! In contrast, from $\\mathbf{u} = (1, 3)$ alone you can only reach multiples $(t, 3t)$, so $(1, 4)$ lies outside $\\operatorname{span}\\{\\mathbf{u}\\}$.',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Equivalent Spanning Sets',
        body: [
          'If every vector in $S_1$ is a linear combination of vectors in $S_2$ and vice versa, then $\\operatorname{span}(S_1) = \\operatorname{span}(S_2)$. Intuitively, adding or dropping a redundant vector already built from the others never changes what you can reach.',
        ],
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'To test **whether $\\mathbf{v} \\in \\operatorname{span}(S)$**, write $c_1\\mathbf{w}_1 + \\cdots + c_k\\mathbf{w}_k = \\mathbf{v}$.',
          String.raw`Put the vectors of $S$ as **columns** to form the augmented matrix $[\mathbf{w}_1\ \cdots\ \mathbf{w}_k \mid \mathbf{v}]$ (i.e., the system $A\mathbf{x} = \mathbf{v}$).`,
          String.raw`Row-reduce: if the system is **consistent** (no row $[0\ \cdots\ 0 \mid \text{nonzero}]$), then $\mathbf{v} \in \operatorname{span}(S)$ and the solution gives the weights $c_i$.`,
          String.raw`To test **whether $S$ spans all of $\mathbb{R}^m$**, check whether $A = [\mathbf{w}_1\ \cdots\ \mathbf{w}_k]$ has a **pivot in every row** ($\operatorname{rank}(A) = m$).`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch4-t3-ex-01',
        title: 'Expressing a Vector as a Linear Combination',
        problem: String.raw`Determine whether $\mathbf{v} = (5, 3)$ is a linear combination of $\mathbf{u}_1 = (1, 2)$ and $\mathbf{u}_2 = (2, -1)$.`,
        steps: [
          'By definition of linear combination, ask whether scalars $c_1, c_2 \\in \\mathbb{R}$ exist satisfying $c_1\\mathbf{u}_1 + c_2\\mathbf{u}_2 = \\mathbf{v}$, i.e., $c_1(1, 2) + c_2(2, -1) = (5, 3)$.',
          'Equate components to form the system: (1) $c_1 + 2c_2 = 5$ and (2) $2c_1 - c_2 = 3$.',
          'Eliminate $c_2$: multiply (2) by $2$ ($4c_1 - 2c_2 = 6$) and add to (1): $(c_1 + 2c_2) + (4c_1 - 2c_2) = 5 + 6 \\implies 5c_1 = 11 \\implies c_1 = \\frac{11}{5}$.',
          'Substitute $c_1 = \\frac{11}{5}$ into (2): $c_2 = 2c_1 - 3 = 2\\left(\\frac{11}{5}\\right) - 3 = \\frac{22}{5} - \\frac{15}{5} = \\frac{7}{5}$.',
          'Check in (1): $\\frac{11}{5} + 2\\left(\\frac{7}{5}\\right) = \\frac{11 + 14}{5} = \\frac{25}{5} = 5$.',
        ],
        finalAnswer: String.raw`Yes; $\mathbf{v} = \frac{11}{5}\mathbf{u}_1 + \frac{7}{5}\mathbf{u}_2$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch4-t3-try-01',
        difficulty: 'Orta',
        prompt: String.raw`Does $S = \{(1, 2), (2, 4)\}$ span $\mathbb{R}^2$? If not, describe $\operatorname{span}(S)$ geometrically.`,
        steps: [
          'Form a general linear combination $c_1(1, 2) + c_2(2, 4)$. Notice the second vector is a multiple of the first: $(2, 4) = 2(1, 2)$.',
          'Factor out $(1, 2)$: $c_1(1, 2) + 2c_2(1, 2) = (c_1 + 2c_2)(1, 2) = t(1, 2) = (t, 2t)$ ($t \\in \\mathbb{R}$). Every reachable vector obeys $y = 2x$.',
          'Test a point off that line, such as $(1, 0)$: here $0 \\ne 2(1)$, so $(1, 0) \\notin \\operatorname{span}(S)$. Thus $S$ does not span $\\mathbb{R}^2$; it spans only the line $y = 2x$.',
        ],
        answer: 'No; $\\operatorname{span}(S)$ is the line $y = 2x$ through the origin.',
      },
    ],
  },
  {
    id: 'ch4-t4',
    chapterId: 'ch4',
    number: '4.4',
    title: 'Linear Independence, Rank, and the Wronskian',
    shortSummary: 'Testing independence, matrix rank, and the Wronskian determinant for functions.',
    pdfPages: 'PDF pp. 102–110',
    blocks: [
      {
        type: 'heading',
        text: 'Is Anything Redundant? Dependent vs. Independent Intuition',
      },
      {
        type: 'paragraph',
        text: 'A **linearly dependent** set contains **redundancy**: at least one vector can already be built from the others, so deleting it does not shrink your span. In a **linearly independent** set, every single vector contributes a genuinely new direction; the only way to cancel them back to $\\mathbf{0}$ is to set every weight to zero.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Linear Independence and Dependence',
        body: [
          'A set $S = \\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\} \\subseteq V$ is **linearly independent** if $c_1\\mathbf{v}_1 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{0}$ has **only** the trivial solution $c_1 = \\cdots = c_k = 0$. Otherwise it is **linearly dependent**.',
        ],
      },
      {
        type: 'callout',
        kind: 'property',
        title: 'Geometric Meaning and Practical Shortcuts',
        body: [
          '- Any set containing the zero vector is immediately linearly **dependent** (since $1 \\cdot \\mathbf{0} = \\mathbf{0}$).',
          '- Two vectors in $\\mathbb{R}^2$ are dependent iff they lie on the same line.',
          '- Three vectors in $\\mathbb{R}^3$ are dependent iff they are coplanar.',
          '- **More than $n$ vectors in $\\mathbb{R}^n$** are **always dependent**—no calculation needed!',
          '- Putting exactly $n$ vectors of $\\mathbb{R}^n$ as columns of $A$: **$\\det(A) \\ne 0 \\iff$ linearly independent**.',
        ],
      },
      {
        type: 'paragraph',
        text: String.raw`**Quick check:** For $\mathbf{a} = (1, 2)$ and $\mathbf{b} = (3, 1)$ in $\mathbb{R}^2$, $\begin{vmatrix} 1 & 3 \\ 2 & 1 \end{vmatrix} = 1 - 6 = -5 \ne 0$, so they are **independent**. Toss in $\mathbf{c} = (4, 3)$ and now $\mathbf{a} + \mathbf{b} - \mathbf{c} = (0, 0)$ (nonzero weights $1, 1, -1$), making the triple **dependent**.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Rank of a Matrix and Its Link to Pivots',
        body: [
          'The number of linearly independent rows of $A$—which always equals the number of linearly independent columns—is its **rank**, denoted $\\operatorname{rank}(A)$. Row-reduce $A$ to echelon form and simply count: **number of pivots = number of nonzero rows = $\\operatorname{rank}(A)$**.',
        ],
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Wronskian Determinant (Why Differentiate Functions?)',
        body: [
          'For functions, $c_1 f_1(x) + \\cdots + c_n f_n(x) = 0$ must hold for **all $x$**. Differentiating $(n-1)$ times turns that single identity into an $n \\times n$ homogeneous linear system in the constants $c_1, \\dots, c_n$! Its coefficient determinant is the **Wronskian**:',
        ],
        latex: String.raw`W(x) = \begin{vmatrix} f_1(x) & f_2(x) & \cdots & f_n(x) \\ f_1'(x) & f_2'(x) & \cdots & f_n'(x) \\ \vdots & \vdots & \ddots & \vdots \\ f_1^{(n-1)}(x) & f_2^{(n-1)}(x) & \cdots & f_n^{(n-1)}(x) \end{vmatrix}`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Wronskian Test (and One Crucial Caveat!)',
        body: [
          'If the Wronskian is not identically zero—that is, **there exists at least one $x_0 \\in \\mathbb{R}$ such that $W(x_0) \\ne 0$**—then the functions are **linearly independent** in $C^{(n-1)}(\\mathbb{R})$.',
          '**Important caveat:** The converse does **not** hold in general! Getting $W(x) \\equiv 0$ does **not** automatically prove linear dependence for arbitrary smooth functions (it is only both ways for solutions of the same linear ODE).',
        ],
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Place vectors of $\\mathbb{R}^m$ as **columns** of $A$ and row-reduce the homogeneous system $A\\mathbf{c} = \\mathbf{0}$.',
          '**Pivot in every column** (no free variables) $\\implies$ linearly independent; any free variable $\\implies$ dependent.',
          'Square shortcut ($n$ vectors in $\\mathbb{R}^n$): just compute $\\det(A)$ ($\\ne 0 \\implies$ independent).',
          'For functions: build $W(x)$ and plug in an easy point like $x_0 = 0$; one nonzero value proves independence.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch4-t4-ex-01',
        title: 'Finding the Rank of a Matrix',
        problem: String.raw`$$A = \begin{bmatrix} 1 & 2 & -1 \\ 2 & 4 & -2 \\ 0 & 1 & 3 \end{bmatrix}$$ Compute $\operatorname{rank}(A)$.`,
        steps: [
          'Rule: $\\operatorname{rank}(A)$ equals the number of **nonzero rows** (equivalently, pivots) in row-echelon form.',
          String.raw`Eliminate the $2$ below the first pivot via $-2R_1 + R_2 \to R_2$ (new $R_2$: $-2(1)+2 = 0$, $-2(2)+4 = 0$, $-2(-1)+(-2) = 2-2 = 0$): $\begin{bmatrix} 1 & 2 & -1 \\ 0 & 0 & 0 \\ 0 & 1 & 3 \end{bmatrix}$.`,
          String.raw`Move the zero row to the bottom via $R_2 \leftrightarrow R_3$: $\begin{bmatrix} 1 & 2 & -1 \\ 0 & 1 & 3 \\ 0 & 0 & 0 \end{bmatrix}$.`,
          'In echelon form there are $2$ pivots (at $(1,1)$ and $(2,2)$, i.e., $2$ nonzero rows), so $\\operatorname{rank}(A) = 2$.',
        ],
        finalAnswer: '$\\operatorname{rank}(A) = 2$.',
      },
      {
        id: 'ch4-t4-ex-02',
        title: 'Wronskian Test for Exponential Functions',
        problem: 'Show that $f_1(x) = e^x$ and $f_2(x) = e^{2x}$ are linearly independent.',
        steps: [
          String.raw`For two functions, the Wronskian is $W(x) = \begin{vmatrix} f_1(x) & f_2(x) \\ f_1'(x) & f_2'(x) \end{vmatrix}$ (functions in row 1, first derivatives in row 2).`,
          'Differentiate using the chain rule on $e^{2x}$: $f_1\'(x) = (e^x)\' = e^x$ and $f_2\'(x) = (e^{2x})\' = 2e^{2x}$.',
          String.raw`Apply the $2 \times 2$ determinant rule ($ad - bc$) and exponent rule ($e^x \cdot e^{2x} = e^{3x}$): $W(x) = \begin{vmatrix} e^x & e^{2x} \\ e^x & 2e^{2x} \end{vmatrix} = (e^x)(2e^{2x}) - (e^{2x})(e^x) = 2e^{3x} - e^{3x} = e^{3x}$.`,
          'Wronskian test: finding even one $x_0$ with $W(x_0) \\ne 0$ suffices. Here $e^{3x} > 0 \\ne 0$ for all $x \\in \\mathbb{R}$ (e.g., $W(0) = e^0 = 1 \\ne 0$), so $f_1$ and $f_2$ are linearly independent.',
        ],
        finalAnswer: '$W(x) = e^{3x} \\ne 0$, so they are linearly independent.',
      },
    ],
    tryIt: [
      {
        id: 'ch4-t4-try-01',
        difficulty: 'Orta',
        prompt: String.raw`Find $k$ such that $\mathbf{v}_1 = (1, 0, 2)$, $\mathbf{v}_2 = (2, 1, 3)$, and $\mathbf{v}_3 = (0, 1, k)$ are **linearly dependent** in $\mathbb{R}^3$.`,
        hint: 'Set the determinant of the matrix formed by these vectors equal to $0$.',
        steps: [
          'Rule: $3$ vectors in $\\mathbb{R}^3$ are linearly **dependent** iff the determinant of the $3 \\times 3$ matrix with them as columns equals $0$.',
          String.raw`Expand along row 1 ($a_{13}=0$ drops the third term): $\det\begin{bmatrix} 1 & 2 & 0 \\ 0 & 1 & 1 \\ 2 & 3 & k \end{bmatrix} = 1(+1)\begin{vmatrix} 1 & 1 \\ 3 & k \end{vmatrix} + 2(-1)\begin{vmatrix} 0 & 1 \\ 2 & k \end{vmatrix} + 0$.`,
          'Evaluate the $2 \\times 2$ minors: $1(1\\cdot k - 1\\cdot 3) - 2(0\\cdot k - 1\\cdot 2) = (k - 3) - 2(-2) = k - 3 + 4 = k + 1$.',
          'Set equal to $0$: $k + 1 = 0 \\implies k = -1$.',
        ],
        answer: '$k = -1$.',
      },
    ],
  },
  {
    id: 'ch4-t5',
    chapterId: 'ch4',
    number: '4.5',
    title: 'Basis and Coordinates',
    shortSummary: 'Spanning plus linear independence and uniqueness of coordinate vectors.',
    pdfPages: 'PDF pp. 110–111',
    blocks: [
      {
        type: 'heading',
        text: 'Basis: Reach Everywhere With Zero Redundancy',
      },
      {
        type: 'paragraph',
        text: 'A **basis** balances two competing requirements perfectly: it has enough vectors to **span** all of $V$ (no unreachable corners), yet zero extra vectors so it stays **linearly independent** (no redundancy). Think of it as a custom coordinate grid for $V$.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Basis',
        body: [
          'A finite set $S = \\{\\mathbf{v}_1, \\dots, \\mathbf{v}_n\\} \\subseteq V$ is a **basis** of $V$ if it both **spans $V$** ($\\operatorname{span}(S) = V$) **and** is **linearly independent**.',
        ],
      },
      {
        type: 'table',
        headers: ['Space', 'Standard Basis', 'Size'],
        rows: [
          ['$\\mathbb{R}^n$', '$\\{\\mathbf{e}_1, \\mathbf{e}_2, \\dots, \\mathbf{e}_n\\}$', '$n$'],
          ['$P_n(\\mathbb{R})$', '$\\{1, x, x^2, \\dots, x^n\\}$', '$n + 1$'],
          [String.raw`$M_{2\times 2}(\mathbb{R})$`, String.raw`$\left\{\begin{bmatrix}1&0\\0&0\end{bmatrix}, \begin{bmatrix}0&1\\0&0\end{bmatrix}, \begin{bmatrix}0&0\\1&0\end{bmatrix}, \begin{bmatrix}0&0\\0&1\end{bmatrix}\right\}$`, '$4$'],
        ],
        caption: 'Standard bases are the simplest to read, though every nontrivial space has infinitely many valid bases.',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Uniqueness of Coordinates (Why Is It Always Unique?)',
        body: [
          'If $S = \\{\\mathbf{v}_1, \\dots, \\mathbf{v}_n\\}$ is a basis of $V$, every $\\mathbf{v} \\in V$ writes **uniquely** as $\\mathbf{v} = c_1\\mathbf{v}_1 + \\cdots + c_n\\mathbf{v}_n$. Why unique? If there were two recipes ($\\sum c_i \\mathbf{v}_i = \\sum d_i \\mathbf{v}_i$), subtracting gives $\\sum (c_i - d_i)\\mathbf{v}_i = \\mathbf{0}$; linear independence forces every $c_i - d_i = 0$, so $c_i = d_i$! The tuple $(c_1, \\dots, c_n)$ is the **coordinate vector** of $\\mathbf{v}$ relative to $S$, written $[\\mathbf{v}]_S$.',
        ],
      },
      {
        type: 'paragraph',
        text: '**Why order matters:** Keeping the same vectors in a different order changes the coordinate vector! In $\\mathbb{R}^2$, compare $S_1 = \\{(1, 0), (0, 1)\\}$ and $S_2 = \\{(0, 1), (1, 0)\\}$. For $\\mathbf{v} = (3, 7)$, we have $3(1, 0) + 7(0, 1) = (3, 7)$ so $[\\mathbf{v}]_{S_1} = (3, 7)$, whereas $7(0, 1) + 3(1, 0) = (3, 7)$ so $[\\mathbf{v}]_{S_2} = (7, 3)$.',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Invariance of Basis Size',
        body: [
          'Every basis of a finite-dimensional vector space contains the **exact same number of vectors**—whether you choose standard axes or a tilted basis, that count never changes.',
        ],
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'To compute $[\\mathbf{v}]_S$, set up $c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_n\\mathbf{v}_n = \\mathbf{v}$.',
          'Match corresponding entries (for polynomials, coefficients of $1, x, x^2, \\dots$; for matrices, matching positions) and solve for $c_1, \\dots, c_n$.',
          'Write $(c_1, c_2, \\dots, c_n)$ strictly in the **exact order** the vectors appear in $S$.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch4-t5-ex-01',
        title: 'Computing a Coordinate Vector',
        problem: String.raw`Find the coordinate vector $[\mathbf{v}]_S$ of $\mathbf{v} = (6, 2)$ relative to the basis $S = \{(1, 1), (1, -1)\}$.`,
        steps: [
          'By definition, $[\\mathbf{v}]_S = (c_1, c_2)$ satisfies $c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 = \\mathbf{v}$, so set up $c_1(1, 1) + c_2(1, -1) = (6, 2)$.',
          'Equate components: (1) $c_1 + c_2 = 6$ and (2) $c_1 - c_2 = 2$.',
          'Add (1) + (2) to eliminate $c_2$: $(c_1 + c_2) + (c_1 - c_2) = 6 + 2 \\implies 2c_1 = 8 \\implies c_1 = 4$.',
          'Subtract (1) − (2) to eliminate $c_1$: $(c_1 + c_2) - (c_1 - c_2) = 6 - 2 \\implies 2c_2 = 4 \\implies c_2 = 2$.',
          String.raw`List in the order of $S$: $[\mathbf{v}]_S = (4, 2)$. Check: $4(1, 1) + 2(1, -1) = (4+2,\, 4-2) = (6, 2)$.`,
        ],
        finalAnswer: String.raw`$[\mathbf{v}]_S = (4, 2)$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch4-t5-try-01',
        difficulty: 'Temel',
        prompt: String.raw`In $P_1(\mathbb{R})$, find the coordinate vector of $p(x) = 5 - x$ relative to $S = \{1 + x,\; 1 - x\}$.`,
        steps: [
          'Set up the coordinate equation and group constant and $x$-terms: $c_1(1 + x) + c_2(1 - x) = (c_1 + c_2) + (c_1 - c_2)x = 5 + (-1)x$.',
          'Match coefficients of $1$ and $x$: (1) $c_1 + c_2 = 5$ and (2) $c_1 - c_2 = -1$.',
          'Add (1) + (2): $2c_1 = 5 + (-1) = 4 \\implies c_1 = 2$.',
          'Substitute $c_1 = 2$ into (1): $2 + c_2 = 5 \\implies c_2 = 3$.',
          'List in the order of $S$: $[p(x)]_S = (2, 3)$. Check: $2(1+x) + 3(1-x) = 2+2x+3-3x = 5-x$.',
        ],
        answer: String.raw`$[p(x)]_S = (2, 3)$.`,
      },
    ],
  },
  {
    id: 'ch4-t6',
    chapterId: 'ch4',
    number: '4.6',
    title: 'Dimension and Solution Space Dimension',
    shortSummary: 'Dimensions of finite-dimensional spaces, subspaces, and homogeneous solution spaces.',
    pdfPages: 'PDF pp. 111–113',
    blocks: [
      {
        type: 'heading',
        text: 'Dimension: The Unchanging Size of Every Basis',
      },
      {
        type: 'paragraph',
        text: 'You can invent infinitely many bases for a plane—standard axes, rotated axes, skewed axes—yet **every single one contains exactly $2$ vectors**. That invariant count measures the space’s true degrees of freedom: its **dimension**.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Dimension',
        body: [
          'The number of vectors in any basis of a finite-dimensional vector space $V$ is its **dimension**, denoted $\\dim(V)$. By convention, the zero space has empty basis and $\\dim(\\{\\mathbf{0}\\}) = 0$.',
        ],
      },
      {
        type: 'table',
        headers: ['Vector Space', 'Standard Basis', 'Dimension', 'Example'],
        rows: [
          ['$\\mathbb{R}^n$', '$\\{\\mathbf{e}_1, \\mathbf{e}_2, \\dots, \\mathbf{e}_n\\}$', '$n$', '$\\dim(\\mathbb{R}^3) = 3$'],
          ['$P_n(\\mathbb{R})$', '$\\{1, x, x^2, \\dots, x^n\\}$', '$n + 1$', '$\\dim(P_2) = 3$ ($a + bx + cx^2$)'],
          ['$M_{m\\times n}(\\mathbb{R})$', '$mn$ single-$1$ matrices', '$m \\cdot n$', '$\\dim(M_{2\\times 2}) = 4$'],
        ],
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Classic Trap: Don’t Forget the $+1$ in $P_n$!',
        body: [
          'Students frequently guess $\\dim(P_n(\\mathbb{R})) = n$, forgetting the constant term **$1 = x^0$**! Counting from $x^0$ through $x^n$ gives **$n + 1$** basis polynomials (for example, $a + bx + cx^2 \\in P_2$ has **3** free numbers, not 2).',
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'The Half-Work Shortcut and Subspace Dimension',
        body: [
          '- **Half-work shortcut:** Once you know $\\dim(V) = n$, if a set $S$ already has **exact size $n$**, you do NOT have to check both conditions! Showing **either** linear independence **or** spanning alone automatically guarantees the other.',
          '- Any set with fewer than $n$ vectors cannot span $V$; any set with more than $n$ vectors cannot be linearly independent.',
          '- If $W$ is a subspace of a finite-dimensional $V$, then **$\\dim(W) \\le \\dim(V)$**, with equality iff $W = V$.',
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Solution Space Dimension of Ax = 0',
        body: [
          'In an $m \\times n$ homogeneous system $A\\mathbf{x} = \\mathbf{0}$, every pivot variable is forced by the others, while each non-pivot column yields one **free variable** ($s, t, \\dots$). Each free variable produces one independent vector in the solution-space basis:',
        ],
        latex: String.raw`\dim(\text{Solution Space}) = n - \operatorname{rank}(A) = \text{number of free variables}`,
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Row-reduce the coefficient matrix $A$ of $A\\mathbf{x} = \\mathbf{0}$ to RREF.',
          'Count pivots ($\\operatorname{rank}(A)$); subtract from the total number of unknowns $n$ to get the dimension $n - \\operatorname{rank}(A)$.',
          'Assign a parameter ($s, t, \\dots$) to each non-pivot (free) variable and solve for the pivot variables in terms of those parameters.',
          'Factor out the parameters as $s\\mathbf{v}_1 + t\\mathbf{v}_2 + \\cdots$; the set $\\{\\mathbf{v}_1, \\mathbf{v}_2, \\dots\\}$ is a **basis** of the solution space. (If $\\operatorname{rank}(A) = n$, the only solution is $\\mathbf{0}$ and dimension is $0$.)',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch4-t6-ex-01',
        title: 'Basis and Dimension of a Homogeneous Solution Space',
        problem: String.raw`$$\begin{cases} x_1 + x_2 - x_3 + 2x_4 = 0 \\ 2x_1 + 2x_2 - x_3 + 5x_4 = 0 \end{cases}$$ Find a basis and dimension for the solution space.`,
        steps: [
          String.raw`Write the coefficient matrix $A = \begin{bmatrix} 1 & 1 & -1 & 2 \\ 2 & 2 & -1 & 5 \end{bmatrix}$ and reduce to RREF.`,
          String.raw`Apply $-2R_1 + R_2 \to R_2$ (new $R_2$: $-2(1)+2=0$, $-2(1)+2=0$, $-2(-1)+(-1)=1$, $-2(2)+5=1$): $\begin{bmatrix} 1 & 1 & -1 & 2 \\ 0 & 0 & 1 & 1 \end{bmatrix}$.`,
          String.raw`Clear above the second pivot via $R_2 + R_1 \to R_1$ (new $R_1$: $1+0=1$, $1+0=1$, $-1+1=0$, $2+1=3$): $\begin{bmatrix} 1 & 1 & 0 & 3 \\ 0 & 0 & 1 & 1 \end{bmatrix}$.`,
          'Pivots sit in columns $1$ and $3$, so $\\operatorname{rank}(A) = 2$. With $n = 4$ unknowns, $\\dim = n - \\operatorname{rank}(A) = 4 - 2 = 2$ (two free variables: $x_2, x_4$).',
          'Equations from RREF: $x_1 + x_2 + 3x_4 = 0$ and $x_3 + x_4 = 0$. Set $x_2 = s$, $x_4 = t$ and solve for pivot variables: $x_1 = -s - 3t$ and $x_3 = -t$.',
          String.raw`Split by parameter: $(x_1, x_2, x_3, x_4) = (-s - 3t,\, s,\, -t,\, t) = s(-1, 1, 0, 0) + t(-3, 0, -1, 1)$. These two vectors form a basis of the solution space.`,
        ],
        finalAnswer: String.raw`Basis: $\{(-1, 1, 0, 0),\; (-3, 0, -1, 1)\}$, dimension: $2$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch4-t6-try-01',
        difficulty: 'Temel',
        prompt: String.raw`What are the dimensions of $M_{2\times 3}(\mathbb{R})$ and $P_4(\mathbb{R})$? Find their sum.`,
        steps: [
          'Matrix space dimension formula: $\\dim(M_{m\\times n}(\\mathbb{R})) = m \\cdot n$. With $m = 2, n = 3$, we get $\\dim(M_{2\\times 3}(\\mathbb{R})) = 2 \\cdot 3 = 6$.',
          'Polynomial space dimension formula: $\\dim(P_n(\\mathbb{R})) = n + 1$ (including the constant term $1 = x^0$: $\\{1, x, x^2, x^3, x^4\\}$). With $n = 4$, we get $\\dim(P_4(\\mathbb{R})) = 4 + 1 = 5$.',
          'Add them together: $6 + 5 = 11$.',
        ],
        answer: '$\\dim(M_{2\\times 3}) = 6$, $\\dim(P_4) = 5$; sum is $11$.',
      },
    ],
  },
];
