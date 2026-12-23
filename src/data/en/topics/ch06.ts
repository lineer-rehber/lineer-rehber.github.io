import type { TopicContent } from '../../../types/curriculum';

export const CH06_TOPICS_EN: TopicContent[] = [
  {
    id: 'ch6-t1',
    chapterId: 'ch6',
    number: '6.1',
    title: 'Linear Transformations and Basic Properties',
    shortSummary: 'Preserving addition and scaling, T(0) = 0, and determination on a basis.',
    pdfPages: 'PDF pp. 133–142',
    blocks: [
      {
        type: 'callout',
        kind: 'definition',
        title: 'Linear Transformation',
        body: [
          'Let $V$ and $W$ be real vector spaces. A map $T : V \\to W$ is a **linear transformation** if for all $\\mathbf{x}, \\mathbf{y} \\in V$ and $c \\in \\mathbb{R}$:',
          'These two axioms combine into one equivalent condition: $T(c_1\\mathbf{x}_1 + c_2\\mathbf{x}_2) = c_1 T(\\mathbf{x}_1) + c_2 T(\\mathbf{x}_2)$.',
        ],
        latex: String.raw`\text{(i)}\ T(\mathbf{x} + \mathbf{y}) = T(\mathbf{x}) + T(\mathbf{y}), \qquad \text{(ii)}\ T(c\mathbf{x}) = c\,T(\mathbf{x})`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Key Consequences',
        body: [
          '1. **Zero maps to zero:** Every linear map satisfies **$T(\\mathbf{0}_V) = \\mathbf{0}_W$**. If $T(\\mathbf{0}) \\ne \\mathbf{0}$, it is definitely **not** linear.',
          '2. **Preserves linear combinations:** $T(\\sum c_i \\mathbf{x}_i) = \\sum c_i T(\\mathbf{x}_i)$.',
          '3. **Determined by a basis:** If $E = \\{\\mathbf{x}_1, \\dots, \\mathbf{x}_n\\}$ is a basis of $V$, then $T(\\mathbf{x})$ is uniquely determined by the images $T(\\mathbf{x}_1), \\dots, T(\\mathbf{x}_n)$.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch6-t1-ex-01',
        title: 'Recovering T(x, y) from Basis Images',
        problem: String.raw`If a linear map $T : \mathbb{R}^2 \to \mathbb{R}^2$ satisfies $T(1, 0) = (2, -1)$ and $T(1, 1) = (3, 4)$, find $T(x, y)$ and $T(5, 2)$.`,
        steps: [
          'Write $(x, y) = a(1, 0) + b(1, 1) \\Rightarrow b = y$ and $a = x - y$.',
          'Apply linearity: $T(x, y) = (x - y)(2, -1) + y(3, 4) = (2x + y,\\; -x + 5y)$.',
          'Evaluate: $T(5, 2) = (10 + 2,\\; -5 + 10) = (12, 5)$.',
        ],
        finalAnswer: '$T(x, y) = (2x + y,\\; -x + 5y)$ and $T(5, 2) = (12, 5)$.',
      },
    ],
    tryIt: [
      {
        id: 'ch6-t1-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Is $S : \mathbb{R}^2 \to \mathbb{R}^2$, $S(x, y) = (x + 2, 3y)$ linear? Why?`,
        steps: [
          'Check the zero vector: $S(0, 0) = (2, 0) \\ne (0, 0)$.',
          'Every linear map must send zero to zero.',
        ],
        answer: 'No, it is not linear ($S(0,0) \\ne (0,0)$).',
      },
    ],
  },
  {
    id: 'ch6-t2',
    chapterId: 'ch6',
    number: '6.2',
    title: 'Kernel, Image (Range), and Rank-Nullity Theorem',
    shortSummary: 'ker(T), im(T), injectivity test, derivative operator, and dimension theorem.',
    pdfPages: 'PDF pp. 143–157',
    blocks: [
      {
        type: 'callout',
        kind: 'definition',
        title: 'Kernel and Image (Range)',
        body: [
          'For a linear transformation $T : V \\to W$:',
          '- **Kernel ($\\ker T$):** vectors in $V$ mapped to $\\mathbf{0}_W$; always a **subspace of $V$**.',
          '- **Image ($\\operatorname{im} T$):** all outputs of $T$; always a **subspace of $W$**.',
        ],
        latex: String.raw`\ker T = \{\mathbf{x} \in V \mid T(\mathbf{x}) = \mathbf{0}_W\}, \qquad \operatorname{im} T = \{T(\mathbf{x}) \mid \mathbf{x} \in V\}`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Injectivity Test and Rank-Nullity Theorem',
        body: [
          '1. **One-to-one (injective):** $T$ is injective if and only if **$\\ker T = \\{\\mathbf{0}\\}$**.',
          '2. **Rank-Nullity Theorem:** When $V$ is finite-dimensional:',
        ],
        latex: String.raw`\dim(V) = \dim(\ker T) + \dim(\operatorname{im} T)`,
      },
      {
        type: 'paragraph',
        text: 'The derivative operator $D : P_n(\\mathbb{R}) \\to P_n(\\mathbb{R})$, $D(p) = p\'$, is linear: $\\ker D$ consists of constant polynomials ($\\dim = 1$), and $\\operatorname{im} D = P_{n-1}(\\mathbb{R})$ ($\\dim = n$).',
      },
    ],
    workedExamples: [
      {
        id: 'ch6-t2-ex-01',
        title: 'Bases of Kernel and Image & Rank-Nullity Check',
        problem: String.raw`For $T : \mathbb{R}^3 \to \mathbb{R}^2$, $T(x, y, z) = (x - y,\; y + z)$, find bases for $\ker T$ and $\operatorname{im} T$, verify Rank-Nullity, and check injectivity.`,
        steps: [
          'Kernel: $x - y = 0$ and $y + z = 0 \\Rightarrow x = y, z = -y$. So $\\ker T = \\{t(1, 1, -1)\\}$, basis $\\{(1, 1, -1)\\}$, $\\dim(\\ker T) = 1$. Not injective.',
          'Image: $x(1, 0) + y(-1, 1) + z(0, 1)$ spans $\\mathbb{R}^2$, basis $\\{(1, 0), (0, 1)\\}$, $\\dim(\\operatorname{im} T) = 2$.',
          'Rank-Nullity: $3 = 1 + 2$.',
        ],
        finalAnswer: 'Basis($\\ker T$)= $\\{(1,1,-1)\\}$, Basis($\\operatorname{im} T$)= $\\{(1,0),(0,1)\\}$, $3 = 1+2$; not injective.',
      },
    ],
    tryIt: [
      {
        id: 'ch6-t2-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Determine whether $T : \mathbb{R}^2 \to \mathbb{R}^3$, $T(x, y) = (x + y,\; x - y,\; 2y)$ is one-to-one by computing $\ker T$.`,
        steps: [
          '$T(x, y) = (0, 0, 0) \\implies 2y = 0 \\Rightarrow y = 0$, then $x + 0 = 0 \\Rightarrow x = 0$.',
          'Thus $\\ker T = \\{(0, 0)\\}$.',
        ],
        answer: 'Yes, it is one-to-one ($\\ker T = \\{(0,0)\\}$).',
      },
    ],
  },
  {
    id: 'ch6-t3',
    chapterId: 'ch6',
    number: '6.3',
    title: 'Operations and Composition of Linear Transformations',
    shortSummary: 'Sums, differences, scalar multiples, and composition S∘T.',
    pdfPages: 'PDF pp. 158–163',
    blocks: [
      {
        type: 'callout',
        kind: 'definition',
        title: 'Linear Combinations and Composition',
        body: [
          'For linear maps $T, S : V \\to W$ and $c \\in \\mathbb{R}$, both $(T \\pm S)(\\mathbf{x}) = T(\\mathbf{x}) \\pm S(\\mathbf{x})$ and $(cT)(\\mathbf{x}) = cT(\\mathbf{x})$ are linear.',
          'For $T : V \\to W$ and $S : W \\to U$, the **composition** $S \\circ T : V \\to U$ is also linear:',
        ],
        latex: String.raw`(S \circ T)(\mathbf{x}) = S\big(T(\mathbf{x})\big)`,
      },
      {
        type: 'paragraph',
        text: 'For $T : V \\to V$, powers are defined by $T^2 = T \\circ T$, $T^3 = T \\circ T \\circ T$, etc. In general, $S \\circ T \\ne T \\circ S$.',
      },
    ],
    workedExamples: [
      {
        id: 'ch6-t3-ex-01',
        title: 'Computing (2T − S) and S ∘ T',
        problem: String.raw`For $T(x, y) = (x + 2y,\; y - x)$ and $S(x, y) = (3x,\; x + y)$ on $\mathbb{R}^2$, find $(2T - S)(1, 2)$ and $(S \circ T)(x, y)$.`,
        steps: [
          '$T(1, 2) = (5, 1)$ and $S(1, 2) = (3, 3)$.',
          '$(2T - S)(1, 2) = 2(5, 1) - (3, 3) = (7, -1)$.',
          '$(S \\circ T)(x, y) = S(x + 2y,\\; y - x) = (3x + 6y,\\; 3y)$.',
        ],
        finalAnswer: '$(2T - S)(1, 2) = (7, -1)$ and $(S \\circ T)(x, y) = (3x + 6y,\\; 3y)$.',
      },
    ],
    tryIt: [
      {
        id: 'ch6-t3-try-01',
        difficulty: 'Temel',
        prompt: String.raw`For $T : \mathbb{R}^3 \to \mathbb{R}^3$, $T(x, y, z) = (y, z, 0)$, compute $T^2(x, y, z)$ and $T^3(x, y, z)$.`,
        steps: [
          '$T^2(x, y, z) = T(y, z, 0) = (z, 0, 0)$.',
          '$T^3(x, y, z) = T(z, 0, 0) = (0, 0, 0)$.',
        ],
        answer: '$T^2(x, y, z) = (z, 0, 0)$, $T^3(x, y, z) = (0, 0, 0)$.',
      },
    ],
  },
  {
    id: 'ch6-t4',
    chapterId: 'ch6',
    number: '6.4',
    title: 'Matrix of a Linear Transformation',
    shortSummary: 'Constructing transformation matrices for general and standard bases (T(x) = Ax).',
    pdfPages: 'PDF pp. 164–176',
    blocks: [
      {
        type: 'callout',
        kind: 'definition',
        title: 'Matrix Representation Relative to Bases E and F',
        body: [
          'Let $T : V \\to W$ be linear, with basis $E = \\{\\mathbf{x}_1, \\dots, \\mathbf{x}_n\\}$ for $V$ and $F = \\{\\mathbf{y}_1, \\dots, \\mathbf{y}_m\\}$ for $W$. The matrix $A$ of $T$ has size **$m \\times n$**, and its **$j$-th column** is the coordinate vector $[T(\\mathbf{x}_j)]_F$:',
        ],
        latex: String.raw`A = \Big[\, [T(\mathbf{x}_1)]_F \;\; [T(\mathbf{x}_2)]_F \;\; \cdots \;\; [T(\mathbf{x}_n)]_F \,\Big]_{m \times n}`,
      },
      {
        type: 'paragraph',
        text: 'Relative to standard bases on $\\mathbb{R}^n$ and $\\mathbb{R}^m$, applying $T$ reduces directly to matrix multiplication: $T(\\mathbf{x}) = A\\mathbf{x}$.',
      },
    ],
    workedExamples: [
      {
        id: 'ch6-t4-ex-01',
        title: 'Transformation Matrix Relative to Non-Standard Domain Basis',
        problem: String.raw`Find the matrix of $T(x, y) = (x + y,\; 2x - y)$ relative to $E = \{(1, 0), (1, 1)\}$ and the standard basis $F = \{(1, 0), (0, 1)\}$.`,
        steps: [
          String.raw`Column 1: $T(1, 0) = (1, 2) \implies [T(1, 0)]_F = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$.`,
          String.raw`Column 2: $T(1, 1) = (2, 1) \implies [T(1, 1)]_F = \begin{bmatrix} 2 \\ 1 \end{bmatrix}$.`,
          String.raw`Assemble columns: $A = \begin{bmatrix} 1 & 2 \\ 2 & 1 \end{bmatrix}$.`,
        ],
        finalAnswer: String.raw`$A = \begin{bmatrix} 1 & 2 \\ 2 & 1 \end{bmatrix}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch6-t4-try-01',
        difficulty: 'Orta',
        prompt: String.raw`Write the $2 \times 3$ matrix of the derivative map $D : P_2(\mathbb{R}) \to P_1(\mathbb{R})$, $D(p) = p'$, relative to standard bases $E = \{1, x, x^2\}$ and $F = \{1, x\}$.`,
        steps: [
          String.raw`$D(1) = 0 \implies \begin{bmatrix} 0 \\ 0 \end{bmatrix}$.`,
          String.raw`$D(x) = 1 \implies \begin{bmatrix} 1 \\ 0 \end{bmatrix}$.`,
          String.raw`$D(x^2) = 2x \implies \begin{bmatrix} 0 \\ 2 \end{bmatrix}$.`,
        ],
        answer: String.raw`$A = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 2 \end{bmatrix}$.`,
      },
    ],
  },
  {
    id: 'ch6-t5',
    chapterId: 'ch6',
    number: '6.5',
    title: 'Change of Basis Matrix and Similarity',
    shortSummary: 'Transition matrix P, A = QBP⁻¹, similarity B = P⁻¹AP, and composition matrices.',
    pdfPages: 'PDF pp. 177–190',
    blocks: [
      {
        type: 'callout',
        kind: 'definition',
        title: 'Transition (Change-of-Basis) Matrix',
        body: [
          'For two bases $E = \\{\\mathbf{x}_1, \\dots, \\mathbf{x}_n\\}$ and $E\' = \\{\\mathbf{y}_1, \\dots, \\mathbf{y}_n\\}$ of $V$, form the invertible $n \\times n$ matrix $P = [\\,[\\mathbf{y}_1]_E \\; \\cdots \\; [\\mathbf{y}_n]_E\\,]$. It converts coordinates via $[\\mathbf{v}]_E = P[\\mathbf{v}]_{E\'}$, and its inverse converts back via $[\\mathbf{v}]_{E\'} = P^{-1}[\\mathbf{v}]_E$.',
        ],
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Naming Convention Note (Source PDF pp. 180–182)',
        body: [
          'The source PDF (Nurettin Doğan, pp. 180–182) calls $P = [\\,[\\mathbf{y}_1]_E \\; \\cdots \\; [\\mathbf{y}_n]_E\\,]$ the "transition matrix from $E$ to $E\'$" and $P^{-1}$ the "transition matrix from $E\'$ to $E$." For coordinate vectors, however, multiplication acts in the opposite direction: $[\\mathbf{v}]_E = P[\\mathbf{v}]_{E\'}$ maps $E\'$-coordinates to $E$-coordinates, and $[\\mathbf{v}]_{E\'} = P^{-1}[\\mathbf{v}]_E$ maps $E$-coordinates to $E\'$-coordinates. Always check the columns of $P$ regardless of naming convention.',
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Change of Basis and Similarity',
        body: [
          'Suppose $T : V \\to W$ has matrix $A$ ($m \\times n$) in $(E, F)$ and matrix $B$ ($m \\times n$) in $(E\', F\')$. With $P = [\\,[\\mathbf{y}_1]_E \\; \\cdots \\; [\\mathbf{y}_n]_E\\,]$ ($n \\times n$ on $V$) and $Q = [\\,[\\mathbf{w}\'_1]_F \\; \\cdots \\; [\\mathbf{w}\'_m]_F\\,]$ ($m \\times m$ on $W$, where $F\' = \\{\\mathbf{w}\'_1, \\dots, \\mathbf{w}\'_m\\}$), we have $[T(\\mathbf{v})]_F = AP[\\mathbf{v}]_{E\'} = QB[\\mathbf{v}]_{E\'}$, so $AP = QB$. When **$V = W$** and $E=F, E\'=F\'$, $Q = P$ and $A, B$ are **similar** (sharing determinant, trace, rank, and characteristic polynomial):',
        ],
        latex: String.raw`A = Q B P^{-1}, \qquad B = Q^{-1} A P \qquad \text{and (for } V = W\text{)} \qquad B = P^{-1} A P`,
      },
      {
        type: 'callout',
        kind: 'property',
        title: 'Matrix of a Composition',
        body: [
          'If $A$ represents $T$ and $B$ represents $S$, then **$BA$** represents **$S \\circ T$** (apply $T$ first, then $S$).',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch6-t5-ex-01',
        title: 'Finding B = P⁻¹AP in a New Basis',
        problem: String.raw`Given $A = \begin{bmatrix} 1 & 2 \\ 0 & 3 \end{bmatrix}$ relative to the standard basis on $\mathbb{R}^2$, find its matrix $B$ relative to $E' = \{(1, 0), (1, 1)\}$.`,
        steps: [
          String.raw`$P = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$, $P^{-1} = \begin{bmatrix} 1 & -1 \\ 0 & 1 \end{bmatrix}$.`,
          String.raw`$AP = \begin{bmatrix} 1 & 3 \\ 0 & 3 \end{bmatrix}$.`,
          String.raw`$B = P^{-1}AP = \begin{bmatrix} 1 & -1 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 3 \\ 0 & 3 \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & 3 \end{bmatrix}$ (diagonal!).`,
        ],
        finalAnswer: String.raw`$B = \begin{bmatrix} 1 & 0 \\ 0 & 3 \end{bmatrix}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch6-t5-try-01',
        difficulty: 'Temel',
        prompt: String.raw`For bases $E_{\text{std}} = \{(1, 0), (0, 1)\}$ and $E' = \{(2, 1), (1, 1)\}$, find both $P$ (PDF naming: transition from $E_{\text{std}}$ to $E'$, satisfying $[\mathbf{v}]_{E_{\text{std}}} = P[\mathbf{v}]_{E'}$) and $P^{-1}$ (coordinate conversion $[\mathbf{v}]_{E'} = P^{-1}[\mathbf{v}]_{E_{\text{std}}}$).`,
        hint: String.raw`Place the vectors of $E'$ as columns to form $P = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}$, then invert it.`,
        steps: [
          String.raw`$P = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}$ (columns are the standard coordinates of $E'$).`,
          String.raw`$\det(P) = 1 \implies P^{-1} = \begin{bmatrix} 1 & -1 \\ -1 & 2 \end{bmatrix}$.`,
        ],
        answer: String.raw`$P = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}$ and $P^{-1} = \begin{bmatrix} 1 & -1 \\ -1 & 2 \end{bmatrix}$.`,
      },
    ],
  },
];
