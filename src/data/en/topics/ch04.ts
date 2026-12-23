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
        type: 'paragraph',
        text: 'In linear algebra, a “vector” is not restricted to arrows or tuples. Any nonempty set of objects (**polynomials, matrices, continuous functions**, etc.) satisfying the 10 axioms below forms a **vector space**.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Ten Axioms of a Real Vector Space',
        body: [
          'Let $V$ be a nonempty set equipped with addition ($\\mathbf{u} + \\mathbf{v}$) and real scalar multiplication ($\\lambda\\mathbf{u}$). For all $\\mathbf{u}, \\mathbf{v}, \\mathbf{w} \\in V$ and $\\lambda, \\mu \\in \\mathbb{R}$ (the source PDF writes Axiom 4 using $\\mathbf{x}$ as $\\mathbf{x} + \\mathbf{0} = \\mathbf{0} + \\mathbf{x} = \\mathbf{x}$):',
        ],
        latex: String.raw`\begin{aligned}
1.\ & \mathbf{u} + \mathbf{v} \in V \quad \text{(closure under addition)} \\
2.\ & \mathbf{u} + \mathbf{v} = \mathbf{v} + \mathbf{u} \quad \text{(commutativity)} \\
3.\ & \mathbf{u} + (\mathbf{v} + \mathbf{w}) = (\mathbf{u} + \mathbf{v}) + \mathbf{w} \quad \text{(associativity)} \\
4.\ & \exists\,\mathbf{0} \in V:\ \mathbf{u} + \mathbf{0} = \mathbf{0} + \mathbf{u} = \mathbf{u} \quad \text{(zero vector)} \\
5.\ & \forall\,\mathbf{u} \in V,\ \exists\,(-\mathbf{u}) \in V:\ \mathbf{u} + (-\mathbf{u}) = (-\mathbf{u}) + \mathbf{u} = \mathbf{0} \\
6.\ & \lambda\mathbf{u} \in V \quad \text{(closure under scalar multiplication)} \\
7.\ & \lambda(\mathbf{u} + \mathbf{v}) = \lambda\mathbf{u} + \lambda\mathbf{v} \quad \text{(distributivity over vectors)} \\
8.\ & (\lambda + \mu)\mathbf{u} = \lambda\mathbf{u} + \mu\mathbf{u} \quad \text{(distributivity over scalars)} \\
9.\ & \lambda(\mu\mathbf{u}) = (\lambda\mu)\mathbf{u} \quad \text{(scalar associativity)} \\
10.\ & 1 \cdot \mathbf{u} = \mathbf{u} \quad \text{(unit scalar)}
\end{aligned}`,
      },
      {
        type: 'callout',
        kind: 'property',
        title: 'Standard Vector Spaces',
        body: [
          '- **Zero vector space:** $V = \\{\\mathbf{0}\\}$.',
          '- **$\\mathbb{R}^n$:** Real $n$-tuples.',
          '- **$P_n(\\mathbb{R})$:** Real polynomials of degree at most $n$ (and $P$ for all polynomials).',
          '- **$M_{m\\times n}(\\mathbb{R})$:** Real $m \\times n$ matrices.',
          '- **$C(\\mathbb{R})$ / $F(-\\infty, \\infty)$:** Continuous / all real-valued functions.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch4-t1-ex-01',
        title: 'Checking a Non-Standard Vector Space',
        problem: String.raw`On $V = \mathbb{R}^+$ (positive reals), define $x \oplus y = xy$ and $\lambda \odot x = x^\lambda$. Find the zero vector and additive inverse $-x$, and verify that $V$ is a vector space.`,
        steps: [
          'Closure: $x, y > 0 \\Rightarrow xy > 0$ and $x^\\lambda > 0$.',
          'Zero vector ($e$): $x \\oplus e = x \\Rightarrow xe = x \\Rightarrow e = 1 \\in \\mathbb{R}^+$.',
          'Negative ($-x$): $x \\oplus y = e \\Rightarrow xy = 1 \\Rightarrow y = \\frac{1}{x} \\in \\mathbb{R}^+$.',
          'Distributivity: $\\lambda \\odot (x \\oplus y) = (xy)^\\lambda = x^\\lambda y^\\lambda = (\\lambda \\odot x) \\oplus (\\lambda \\odot y)$ and $1 \\odot x = x$.',
          'All remaining axioms hold identically by laws of exponents.',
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
          'Take $\\mathbf{u} = (1, 1)$, $\\lambda = 1$, $\\mu = 1$.',
          'LHS: $(1 + 1) \\odot (1, 1) = 2 \\odot (1, 1) = (2, 1)$.',
          'RHS: $(1 \\odot (1, 1)) \\oplus (1 \\odot (1, 1)) = (1, 1) \\oplus (1, 1) = (2, 2)$.',
          'Since $(2, 1) \\ne (2, 2)$, Axiom 8 fails.',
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
        type: 'paragraph',
        text: 'To test whether a subset $W$ of a vector space $V$ is itself a vector space, you do not need to verify all 10 axioms—only three quick conditions are needed.',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Subspace Test',
        body: [
          'Let $W \\subseteq V$. $W$ is a **subspace** of $V$ if and only if:',
          '1. $W \\ne \\varnothing$ (fastest check: **is $\\mathbf{0} \\in W$?**)',
          '2. For all $\\mathbf{x}, \\mathbf{y} \\in W$, $\\mathbf{x} + \\mathbf{y} \\in W$ (closed under addition).',
          '3. For all $\\mathbf{x} \\in W$ and $\\lambda \\in \\mathbb{R}$, $\\lambda\\mathbf{x} \\in W$ (closed under scalar multiplication).',
        ],
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Fast Elimination Rule',
        body: [
          'If a subset does **not** contain the zero vector $\\mathbf{0}$ (such as a line $y = 2x + 1$ not passing through the origin), it is immediately **not** a subspace.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch4-t2-ex-01',
        title: 'Subspace Test: A Plane Through the Origin',
        problem: String.raw`Show whether $W = \{(x, y, z) \in \mathbb{R}^3 \mid 2x - y + 3z = 0\}$ is a subspace of $\mathbb{R}^3$.`,
        steps: [
          'Zero vector: $2(0) - 0 + 3(0) = 0 \\implies (0,0,0) \\in W$ ($W \\ne \\varnothing$).',
          'Addition: for $\\mathbf{u}, \\mathbf{v} \\in W$, $2(x_1+x_2)-(y_1+y_2)+3(z_1+z_2) = (2x_1-y_1+3z_1)+(2x_2-y_2+3z_2) = 0 \\implies \\mathbf{u}+\\mathbf{v} \\in W$.',
          'Scaling: for $\\lambda \\in \\mathbb{R}$, $2(\\lambda x_1)-(\\lambda y_1)+3(\\lambda z_1) = \\lambda(0) = 0 \\implies \\lambda\\mathbf{u} \\in W$.',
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
          '$(0,0) \\in S$ and it is closed under addition.',
          'However, $(1, 2) \\in S$ and $\\lambda = -1$ give $(-1)(1, 2) = (-1, -2) \\notin S$.',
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
        type: 'callout',
        kind: 'definition',
        title: 'Linear Combination and Span',
        body: [
          'For $S = \\{\\mathbf{w}_1, \\dots, \\mathbf{w}_k\\} \\subseteq V$, any vector $c_1\\mathbf{w}_1 + \\cdots + c_k\\mathbf{w}_k$ ($c_i \\in \\mathbb{R}$) is a **linear combination** of $S$.',
          'The set of **all** linear combinations of $S$ is called the **span** of $S$, denoted $\\operatorname{span}(S)$, and it is always a **subspace** of $V$.',
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Equivalent Spanning Sets',
        body: [
          'If every vector in $S_1$ is a linear combination of vectors in $S_2$ and vice versa, then $\\operatorname{span}(S_1) = \\operatorname{span}(S_2)$.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch4-t3-ex-01',
        title: 'Expressing a Vector as a Linear Combination',
        problem: String.raw`Determine whether $\mathbf{v} = (5, 3)$ is a linear combination of $\mathbf{u}_1 = (1, 2)$ and $\mathbf{u}_2 = (2, -1)$.`,
        steps: [
          'Set up $c_1(1, 2) + c_2(2, -1) = (5, 3)$: $c_1 + 2c_2 = 5$ and $2c_1 - c_2 = 3$.',
          'Multiply equation 2 by $2$ and add to equation 1: $5c_1 = 11 \\Rightarrow c_1 = \\frac{11}{5}$.',
          'Substitute back: $c_2 = 2c_1 - 3 = \\frac{7}{5}$.',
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
          '$(2, 4) = 2(1, 2)$, so the second vector is a scalar multiple of the first.',
          '$c_1(1, 2) + c_2(2, 4) = (c_1 + 2c_2)(1, 2) = t(1, 2)$.',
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
        title: 'Geometric Meaning and Practical Tests',
        body: [
          '- Any set containing the zero vector is linearly **dependent**.',
          '- Two vectors in $\\mathbb{R}^2$ are dependent iff they lie on the same line.',
          '- Three vectors in $\\mathbb{R}^3$ are dependent iff they are coplanar.',
          '- Putting $n$ vectors of $\\mathbb{R}^n$ as columns of $A$: **$\\det(A) \\ne 0 \\iff$ linearly independent**.',
        ],
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Rank of a Matrix',
        body: [
          'The number of linearly independent rows (or columns) of $A$ is its **rank**, denoted $\\operatorname{rank}(A)$. It equals the number of **nonzero rows** in row-echelon form.',
        ],
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Wronskian Determinant',
        body: [
          'For $(n-1)$-times continuously differentiable functions $f_1, \\dots, f_n$, the Wronskian is:',
        ],
        latex: String.raw`W(x) = \begin{vmatrix} f_1(x) & f_2(x) & \cdots & f_n(x) \\ f_1'(x) & f_2'(x) & \cdots & f_n'(x) \\ \vdots & \vdots & \ddots & \vdots \\ f_1^{(n-1)}(x) & f_2^{(n-1)}(x) & \cdots & f_n^{(n-1)}(x) \end{vmatrix}`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Wronskian Test',
        body: [
          'If the Wronskian is not identically zero—that is, **there exists at least one $x_0 \\in \\mathbb{R}$ such that $W(x_0) \\ne 0$**—then the functions are **linearly independent** in $C^{(n-1)}(\\mathbb{R})$.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch4-t4-ex-01',
        title: 'Finding the Rank of a Matrix',
        problem: String.raw`$$A = \begin{bmatrix} 1 & 2 & -1 \\ 2 & 4 & -2 \\ 0 & 1 & 3 \end{bmatrix}$$ Compute $\operatorname{rank}(A)$.`,
        steps: [
          String.raw`$-2R_1 + R_2 \to R_2$: $\begin{bmatrix} 1 & 2 & -1 \\ 0 & 0 & 0 \\ 0 & 1 & 3 \end{bmatrix}$.`,
          String.raw`$R_2 \leftrightarrow R_3$: $\begin{bmatrix} 1 & 2 & -1 \\ 0 & 1 & 3 \\ 0 & 0 & 0 \end{bmatrix}$.`,
          'There are $2$ nonzero rows in echelon form, so $\\operatorname{rank}(A) = 2$.',
        ],
        finalAnswer: '$\\operatorname{rank}(A) = 2$.',
      },
      {
        id: 'ch4-t4-ex-02',
        title: 'Wronskian Test for Exponential Functions',
        problem: 'Show that $f_1(x) = e^x$ and $f_2(x) = e^{2x}$ are linearly independent.',
        steps: [
          'Derivatives: $f_1\'(x) = e^x$, $f_2\'(x) = 2e^{2x}$.',
          String.raw`$W(x) = \begin{vmatrix} e^x & e^{2x} \\ e^x & 2e^{2x} \end{vmatrix} = 2e^{3x} - e^{3x} = e^{3x}$.`,
          'Since $e^{3x} > 0 \\ne 0$ for all $x \\in \\mathbb{R}$ (e.g., $W(0) = 1$), the functions are linearly independent.',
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
          String.raw`$\det\begin{bmatrix} 1 & 2 & 0 \\ 0 & 1 & 1 \\ 2 & 3 & k \end{bmatrix} = 0$.`,
          'Row 1 expansion: $1(k - 3) - 2(0 - 2) = k + 1 = 0 \\Rightarrow k = -1$.',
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
        type: 'callout',
        kind: 'definition',
        title: 'Basis',
        body: [
          'A finite set $S = \\{\\mathbf{v}_1, \\dots, \\mathbf{v}_n\\} \\subseteq V$ is a **basis** of $V$ if it both **spans $V$** ($\\operatorname{span}(S) = V$) **and** is **linearly independent**.',
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Uniqueness of Coordinates',
        body: [
          'If $S = \\{\\mathbf{v}_1, \\dots, \\mathbf{v}_n\\}$ is a basis of $V$, every $\\mathbf{v} \\in V$ writes **uniquely** as $\\mathbf{v} = c_1\\mathbf{v}_1 + \\cdots + c_n\\mathbf{v}_n$. The tuple $(c_1, \\dots, c_n)$ is the **coordinate vector** of $\\mathbf{v}$ relative to $S$, written $[\\mathbf{v}]_S$.',
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Invariance of Basis Size',
        body: [
          'Every basis of a finite-dimensional vector space contains the **exact same number of vectors**.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch4-t5-ex-01',
        title: 'Computing a Coordinate Vector',
        problem: String.raw`Find the coordinate vector $[\mathbf{v}]_S$ of $\mathbf{v} = (6, 2)$ relative to the basis $S = \{(1, 1), (1, -1)\}$.`,
        steps: [
          '$c_1(1, 1) + c_2(1, -1) = (6, 2) \\Rightarrow c_1 + c_2 = 6$ and $c_1 - c_2 = 2$.',
          'Adding gives $2c_1 = 8 \\Rightarrow c_1 = 4$; subtracting gives $2c_2 = 4 \\Rightarrow c_2 = 2$.',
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
          '$c_1(1 + x) + c_2(1 - x) = (c_1 + c_2) + (c_1 - c_2)x = 5 - x$.',
          '$c_1 + c_2 = 5$ and $c_1 - c_2 = -1 \\Rightarrow 2c_1 = 4 \\Rightarrow c_1 = 2$, $c_2 = 3$.',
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
        type: 'callout',
        kind: 'definition',
        title: 'Dimension',
        body: [
          'The number of vectors in any basis of a finite-dimensional vector space $V$ is its **dimension**, denoted $\\dim(V)$. By definition, $\\dim(\\{\\mathbf{0}\\}) = 0$.',
        ],
      },
      {
        type: 'table',
        headers: ['Vector Space', 'Standard Basis', 'Dimension'],
        rows: [
          ['$\\mathbb{R}^n$', '$\\{\\mathbf{e}_1, \\mathbf{e}_2, \\dots, \\mathbf{e}_n\\}$', '$n$'],
          ['$P_n(\\mathbb{R})$', '$\\{1, x, x^2, \\dots, x^n\\}$', '$n + 1$'],
          ['$M_{m\\times n}(\\mathbb{R})$', '$mn$ single-$1$ matrices', '$m \\cdot n$'],
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Subspace Dimension and Solution Space Formula',
        body: [
          '- If $W$ is a subspace of a finite-dimensional $V$, then **$\\dim(W) \\le \\dim(V)$**, with equality iff $W = V$.',
          '- For an $m \\times n$ matrix $A$, the solution space dimension of $A\\mathbf{x} = \\mathbf{0}$ (number of free variables) is:',
        ],
        latex: String.raw`\dim(\text{Solution Space}) = n - \operatorname{rank}(A)`,
      },
    ],
    workedExamples: [
      {
        id: 'ch4-t6-ex-01',
        title: 'Basis and Dimension of a Homogeneous Solution Space',
        problem: String.raw`$$\begin{cases} x_1 + x_2 - x_3 + 2x_4 = 0 \\ 2x_1 + 2x_2 - x_3 + 5x_4 = 0 \end{cases}$$ Find a basis and dimension for the solution space.`,
        steps: [
          String.raw`$-2R_1 + R_2 \to R_2$: $\begin{bmatrix} 1 & 1 & -1 & 2 \\ 0 & 0 & 1 & 1 \end{bmatrix}$.`,
          String.raw`$R_2 + R_1 \to R_1$: $\begin{bmatrix} 1 & 1 & 0 & 3 \\ 0 & 0 & 1 & 1 \end{bmatrix}$.`,
          'Rank is $2$, $n = 4$, so dimension is $4 - 2 = 2$.',
          'Set free variables $x_2 = s$, $x_4 = t$: $x_1 = -s - 3t$, $x_3 = -t$.',
          'Vector form: $s(-1, 1, 0, 0) + t(-3, 0, -1, 1)$.',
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
          '$\\dim(M_{2\\times 3}(\\mathbb{R})) = 2 \\cdot 3 = 6$.',
          '$\\dim(P_4(\\mathbb{R})) = 4 + 1 = 5$.',
          'Sum: $6 + 5 = 11$.',
        ],
        answer: '$\\dim(M_{2\\times 3}) = 6$, $\\dim(P_4) = 5$; sum is $11$.',
      },
    ],
  },
];
