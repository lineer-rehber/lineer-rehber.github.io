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
        type: 'heading',
        text: 'What is a linear transformation? A grid-preserving machine',
      },
      {
        type: 'paragraph',
        text: String.raw`Picture a map $T : V \to W$ acting on a sheet of graph paper. Instead of bending or warping the sheet, suppose you only allow **rotations, stretches, compressions, or reflections** — two rules must hold: **the origin stays pinned** and **straight parallel lines stay straight and parallel**. A linear transformation is simply any function that preserves vector-space structure in that exact way.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Linear Transformation',
        body: [
          String.raw`Let $V$ and $W$ be real vector spaces. A map $T : V \to W$ is a **linear transformation** if for all $\mathbf{x}, \mathbf{y} \in V$ and $c \in \mathbb{R}$:`,
          String.raw`In practice, both axioms combine into one test: $T(c_1\mathbf{x}_1 + c_2\mathbf{x}_2) = c_1 T(\mathbf{x}_1) + c_2 T(\mathbf{x}_2)$. That means **"combine first, then apply $T$"** always matches **"apply $T$ first, then combine."**`,
        ],
        latex: String.raw`\begin{aligned}
\text{1. Additivity:} &\quad T(\mathbf{x} + \mathbf{y}) = T(\mathbf{x}) + T(\mathbf{y}) \\
\text{2. Homogeneity (scaling):} &\quad T(c\mathbf{x}) = c\,T(\mathbf{x})
\end{aligned}`,
      },
      {
        type: 'table',
        headers: ['Candidate Map', 'Linear?', 'Quick Diagnosis'],
        rows: [
          [String.raw`$R(x, y) = (-y, x)$ ($90^\circ$ rotation)`, 'Yes', 'Keeps origin fixed and respects sums and scalar multiples.'],
          [String.raw`$f(x) = x + 1$ (shift)`, '**No**', String.raw`$f(0) = 1 \ne 0$: fails the zero test instantly!`],
          [String.raw`$g(x) = x^2$ (squaring)`, '**No**', String.raw`$g(0) = 0$, yet $g(2\cdot 1) = 4 \ne 2\cdot g(1) = 2$.`],
          [String.raw`$h(x, y) = (x, |y|)$ (absolute value)`, '**No**', String.raw`$h(0,0) = (0,0)$, yet $h(-(0,1)) = (0,1) \ne -(0,1)$.`],
        ],
        caption: String.raw`Classic trap: $T(\mathbf{0}) = \mathbf{0}$ is **necessary**, NOT **sufficient** on its own!`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Key Consequences',
        body: [
          String.raw`1. **Zero maps to zero:** Every linear map satisfies **$T(\mathbf{0}_V) = \mathbf{0}_W$**. If $T(\mathbf{0}) \ne \mathbf{0}$, it is definitely **not** linear.`,
          String.raw`2. **Preserves linear combinations:** $T(\sum c_i \mathbf{x}_i) = \sum c_i T(\mathbf{x}_i)$.`,
          String.raw`3. **Determined by a basis:** If $E = \{\mathbf{x}_1, \dots, \mathbf{x}_n\}$ is a basis of $V$, knowing just the images $T(\mathbf{x}_1), \dots, T(\mathbf{x}_n)$ completely locks down $T(\mathbf{x})$ for every vector in $V$.`,
        ],
      },
      {
        type: 'heading',
        text: 'Why knowing T on a basis locks down everything',
      },
      {
        type: 'paragraph',
        text: String.raw`Suppose $T : \mathbb{R}^2 \to \mathbb{R}^2$ is linear with $T(1, 0) = (2, 1)$ and $T(0, 1) = (-1, 3)$. You already know $T(3, 2)$ without any extra formula: rewrite $(3, 2) = 3(1, 0) + 2(0, 1)$, and linearity forces $T(3, 2) = 3T(1, 0) + 2T(0, 1) = 3(2, 1) + 2(-1, 3) = (4, 9)$.`,
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Exam Checklist for Testing Linearity',
        body: [
          String.raw`1. **Check $T(\mathbf{0}) = \mathbf{0}$ first:** If it fails, stop right there — definitely not linear.`,
          String.raw`2. **Scan for red flags:** $x^2$, $xy$, $|x|$, $\sin x$, $\sqrt{x}$, or standalone constants ($+3$) almost always break linearity. Plug in $c = 2$ or $c = -1$ to produce a quick counterexample.`,
          String.raw`3. **If it looks linear, prove it generally:** Use arbitrary vectors $\mathbf{x} = (x_1, x_2)$ and $\mathbf{y} = (y_1, y_2)$ to verify both additivity and homogeneity.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch6-t1-ex-01',
        title: 'Recovering T(x, y) from Basis Images',
        problem: String.raw`If a linear map $T : \mathbb{R}^2 \to \mathbb{R}^2$ satisfies $T(1, 0) = (2, -1)$ and $T(1, 1) = (3, 4)$, find $T(x, y)$ and $T(5, 2)$.`,
        steps: [
          String.raw`First express an arbitrary $(x, y)$ as a linear combination of the basis $E = \{(1, 0), (1, 1)\}$: $(x, y) = a(1, 0) + b(1, 1) = (a + b,\; b)$. Matching components yields $b = y$ and $a = x - y$.`,
          String.raw`Apply linearity $T(a\mathbf{v}_1 + b\mathbf{v}_2) = aT(\mathbf{v}_1) + bT(\mathbf{v}_2)$: $T(x, y) = (x - y)T(1, 0) + yT(1, 1) = (x - y)(2, -1) + y(3, 4)$.`,
          String.raw`Expand and combine like terms: $T(x, y) = (2x - 2y + 3y,\; -x + y + 4y) = (2x + y,\; -x + 5y)$.`,
          String.raw`Evaluate at $(x, y) = (5, 2)$: $T(5, 2) = (2(5) + 2,\; -5 + 5(2)) = (10 + 2,\; -5 + 10) = (12, 5)$.`,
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
          String.raw`Start with the fastest rejection test: any linear map must satisfy $S(\mathbf{0}) = \mathbf{0}$.`,
          String.raw`Plug in $(x, y) = (0, 0)$: $S(0, 0) = (0 + 2,\; 3 \cdot 0) = (2, 0) \ne (0, 0)$.`,
          String.raw`Because zero does not map to zero, $S$ is not linear.`,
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
        type: 'heading',
        text: 'What gets squashed, and what survives?',
      },
      {
        type: 'paragraph',
        text: String.raw`Think of a linear map $T : V \to W$ as a compression machine. Two questions tell you almost everything about it: (1) **"Which inputs get crushed to zero?"** — that is the **kernel** ($\ker T$), measuring *information lost*. (2) **"Which outputs can you actually reach?"** — that is the **image** ($\operatorname{im} T$), measuring the *surviving dimensions*.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Kernel and Image (Range)',
        body: [
          String.raw`For a linear transformation $T : V \to W$:`,
          String.raw`- **Kernel ($\ker T$):** vectors in $V$ mapped to $\mathbf{0}_W$; always a **subspace of the domain $V$**.`,
          String.raw`- **Image ($\operatorname{im} T$):** all reachable outputs of $T$; always a **subspace of the codomain $W$**.`,
        ],
        latex: String.raw`\begin{aligned}
\text{Kernel (inputs sent to zero):} &\quad \ker T = \{\mathbf{x} \in V \mid T(\mathbf{x}) = \mathbf{0}_W\} \\
\text{Image (all reachable outputs):} &\quad \operatorname{im} T = \{T(\mathbf{x}) \mid \mathbf{x} \in V\}
\end{aligned}`,
      },
      {
        type: 'paragraph',
        text: String.raw`**Visual micro-example (projection onto the $x$-axis):** For $P : \mathbb{R}^2 \to \mathbb{R}^2$, $P(x, y) = (x, 0)$, the entire $y$-axis ($\{(0, y)\}$) collapses to zero, so $\dim(\ker P) = 1$ (1 dimension lost!). Every output lands on the $x$-axis ($\{(x, 0)\}$), so $\dim(\operatorname{im} P) = 1$ (1 dimension survives!). Together they recover the input dimension: $1 + 1 = 2$!`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Injectivity Test and Rank-Nullity Theorem',
        body: [
          String.raw`1. **One-to-one (zero information loss):** $T$ is injective if and only if **$\ker T = \{\mathbf{0}\}$**. When only zero maps to zero, no two distinct inputs can ever collide.`,
          String.raw`2. **Rank-Nullity Theorem:** When $V$ is finite-dimensional, **"input dim = lost dim + surviving dim"** always holds:`,
        ],
        latex: String.raw`\dim(V) = \dim(\ker T) + \dim(\operatorname{im} T)`,
      },
      {
        type: 'heading',
        text: 'How the derivative operator behaves on polynomials',
      },
      {
        type: 'paragraph',
        text: String.raw`Consider $D : P_3(\mathbb{R}) \to P_3(\mathbb{R})$, $D(a + bx + cx^2 + dx^3) = b + 2cx + 3dx^2$. The only polynomials whose derivative is zero are **constants** ($\ker D = \operatorname{span}\{1\}$, $\dim = 1$). Every polynomial of degree at most $2$ can be reached ($\operatorname{im} D = P_2(\mathbb{R})$, basis $\{1, x, x^2\}$, $\dim = 3$). Remember $\dim(P_n) = n + 1$, so $\dim(P_3) = 4 = 1 + 3$ checks out cleanly!`,
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Step-by-Step Recipe for Bases of ker T and im T',
        body: [
          String.raw`1. **Kernel basis:** Solve the homogeneous system $T(\mathbf{x}) = \mathbf{0}_W$, assign parameters to free variables, and pull out the coefficient vectors — those form a basis of $\ker T$.`,
          String.raw`2. **Image basis:** Apply $T$ to the standard basis of $V$ (or split the output as $x(\cdots) + y(\cdots) + \cdots$), then keep only a **linearly independent** subset.`,
          String.raw`3. **Sanity check:** Add the two dimensions; if they do not equal $\dim(V)$, re-check your algebra! (Don't forget $\dim(P_n) = n + 1$.)`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch6-t2-ex-01',
        title: 'Bases of Kernel and Image & Rank-Nullity Check',
        problem: String.raw`For $T : \mathbb{R}^3 \to \mathbb{R}^2$, $T(x, y, z) = (x - y,\; y + z)$, find bases for $\ker T$ and $\operatorname{im} T$, verify Rank-Nullity, and check injectivity.`,
        steps: [
          String.raw`For the kernel, solve $T(x, y, z) = (0, 0)$: $x - y = 0$ and $y + z = 0$, which gives $x = y$ and $z = -y$.`,
          String.raw`Setting the free variable $y = t \in \mathbb{R}$ gives $(x, y, z) = (t, t, -t) = t(1, 1, -1)$. So $\ker T$ has basis $\{(1, 1, -1)\}$ and $\dim(\ker T) = 1$.`,
          String.raw`Injectivity test ($T$ is injective $\iff \ker T = \{\mathbf{0}\}$): since nonzero vectors lie in $\ker T$, $T$ is **not** one-to-one.`,
          String.raw`For the image, split the output by variables: $(x - y,\; y + z) = x(1, 0) + y(-1, 1) + z(0, 1)$. Because $(-1, 1) = -(1, 0) + (0, 1)$, the independent pair $\{(1, 0), (0, 1)\}$ spans all of $\mathbb{R}^2$, so $\operatorname{im} T = \mathbb{R}^2$ and $\dim(\operatorname{im} T) = 2$.`,
          String.raw`Verify Rank-Nullity ($\dim V = \dim(\ker T) + \dim(\operatorname{im} T)$): $\dim(\mathbb{R}^3) = 3 = 1 + 2$.`,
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
          String.raw`By the injectivity test, $T$ is one-to-one iff $\ker T = \{(0, 0)\}$. Set $T(x, y) = (0, 0, 0)$ to get $x + y = 0$, $x - y = 0$, and $2y = 0$.`,
          String.raw`From the third equation, $2y = 0 \implies y = 0$.`,
          String.raw`Substitute $y = 0$ into the first equation: $x + 0 = 0 \implies x = 0$ (which also satisfies $x - y = 0$).`,
          String.raw`Only $(0, 0)$ maps to zero, so $\ker T = \{\mathbf{0}\}$ and $T$ is one-to-one.`,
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
        type: 'heading',
        text: 'Combining and chaining linear maps',
      },
      {
        type: 'paragraph',
        text: String.raw`Just like numbers, linear transformations can be added, scaled by constants, and chained together so the output of one feeds directly into the input of the next (**composition**). The resulting map is guaranteed to stay linear.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Linear Combinations and Composition',
        body: [
          String.raw`For linear maps $T, S : V \to W$ and $c \in \mathbb{R}$, both $(T \pm S)(\mathbf{x}) = T(\mathbf{x}) \pm S(\mathbf{x})$ and $(cT)(\mathbf{x}) = cT(\mathbf{x})$ are linear.`,
          String.raw`For $T : V \to W$ and $S : W \to U$, the **composition** $S \circ T : V \to U$ is also linear:`,
        ],
        latex: String.raw`(S \circ T)(\mathbf{x}) = S\big(T(\mathbf{x})\big)`,
      },
      {
        type: 'callout',
        kind: 'property',
        title: 'Read Right-to-Left!',
        body: [
          String.raw`In $S \circ T$, **first apply $T$ (on the right)**, then feed its output into **$S$ (on the left)**. Domain and codomain must line up: for $T : \mathbb{R}^2 \to \mathbb{R}^3$ and $S : \mathbb{R}^3 \to \mathbb{R}^4$, the chain $S \circ T : \mathbb{R}^2 \to \mathbb{R}^4$ is valid (middle space $\mathbb{R}^3$ matches!), while $T \circ S$ is **undefined**.`,
        ],
      },
      {
        type: 'heading',
        text: String.raw`Why order matters ($S \circ T \ne T \circ S$)`,
      },
      {
        type: 'paragraph',
        text: String.raw`On $\mathbb{R}^2$, let $T(x, y) = (x, 0)$ (project onto the $x$-axis) and $S(x, y) = (-y, x)$ (rotate $90^\circ$ counterclockwise). Compare both orders:
- **Project first, then rotate:** $(S \circ T)(x, y) = S(x, 0) = (0, x)$.
- **Rotate first, then project:** $(T \circ S)(x, y) = T(-y, x) = (-y, 0)$.
Test $(1, 0)$: $S \circ T$ sends it to $(0, 1)$, whereas $T \circ S$ wipes it out to $(0, 0)$! **Swapping the order changes the transformation completely.**`,
      },
      {
        type: 'paragraph',
        text: String.raw`When a linear operator maps a space back to itself ($T : V \to V$), you can compose it with itself to form powers: $T^2 = T \circ T$, $T^3 = T \circ T \circ T$. Note that if $V \ne W$, $T^2$ does not even exist because outputs cannot be fed back in as inputs.`,
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Exam Checklist',
        body: [
          String.raw`1. **Check compatibility first:** make sure the codomain of $T$ equals the domain of $S$ before computing $S \circ T$.`,
          String.raw`2. **Evaluating at a single point?** For $(S \circ T)(1, 2)$, skip finding the general formula: compute $T(1, 2)$ first, then plug that result directly into $S$.`,
          String.raw`3. **Common mistake:** Treating $T^2(x, y)$ as "square each component." In linear algebra, $T^2$ always means **compose**: $T(T(x, y))$.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch6-t3-ex-01',
        title: 'Computing (2T − S) and S ∘ T',
        problem: String.raw`For $T(x, y) = (x + 2y,\; y - x)$ and $S(x, y) = (3x,\; x + y)$ on $\mathbb{R}^2$, find $(2T - S)(1, 2)$ and $(S \circ T)(x, y)$.`,
        steps: [
          String.raw`Evaluate both maps at $(1, 2)$: $T(1, 2) = (1 + 2(2),\; 2 - 1) = (5, 1)$ and $S(1, 2) = (3(1),\; 1 + 2) = (3, 3)$.`,
          String.raw`Apply $(2T - S)(1, 2) = 2T(1, 2) - S(1, 2)$: $2(5, 1) - (3, 3) = (10, 2) - (3, 3) = (7, -1)$.`,
          String.raw`For composition, read right-to-left (apply $T$ first, then $S$): $(S \circ T)(x, y) = S(T(x, y)) = S(x + 2y,\; y - x)$.`,
          String.raw`Substitute $u = x + 2y$ and $v = y - x$ into $S(u, v) = (3u,\; u + v)$: $(3(x + 2y),\; (x + 2y) + (y - x)) = (3x + 6y,\; 3y)$.`,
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
          String.raw`$T^2$ means composition $T \circ T$ (not squaring components): $T^2(x, y, z) = T(T(x, y, z)) = T(y, z, 0)$.`,
          String.raw`Apply $T(a, b, c) = (b, c, 0)$ to $(y, z, 0)$: $T^2(x, y, z) = (z, 0, 0)$.`,
          String.raw`Compose once more: $T^3(x, y, z) = T(T^2(x, y, z)) = T(z, 0, 0) = (0, 0, 0)$ (every slot shifts left until all become zero; $T^3$ is the zero map).`,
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
        type: 'heading',
        text: 'Every linear transformation is secretly a matrix multiplication',
      },
      {
        type: 'paragraph',
        text: String.raw`In 6.1 we learned that a linear map is completely determined by what it does to a **basis**. Stack the coordinates of those basis images side-by-side as the **columns** of a matrix, and even an abstract map (like taking derivatives of polynomials!) turns into ordinary **matrix multiplication**.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Matrix Representation Relative to Bases E and F',
        body: [
          String.raw`Let $T : V \to W$ be linear, with basis $E = \{\mathbf{x}_1, \dots, \mathbf{x}_n\}$ for $V$ and $F = \{\mathbf{y}_1, \dots, \mathbf{y}_m\}$ for $W$. The matrix $A$ of $T$ has size **$m \times n$** ($\dim W \times \dim V$), and its **$j$-th column** is the coordinate vector $[T(\mathbf{x}_j)]_F$:`,
        ],
        latex: String.raw`A = \Big[\, [T(\mathbf{x}_1)]_F \;\; [T(\mathbf{x}_2)]_F \;\; \cdots \;\; [T(\mathbf{x}_n)]_F \,\Big]_{m \times n}`,
      },
      {
        type: 'table',
        headers: ['Transformation', 'Matrix Size', 'Why?'],
        rows: [
          [String.raw`$T : \mathbb{R}^n \to \mathbb{R}^m$`, String.raw`$m \times n$`, String.raw`$n$ columns ($n$ inputs in $E$), $m$ rows ($m$ output coordinates in $F$).`],
          [String.raw`$T : P_2 \to P_1$`, String.raw`$2 \times 3$`, String.raw`$\dim(P_1) = 2$ rows, $\dim(P_2) = 3$ columns.`],
          [String.raw`$T : \mathbb{R}^3 \to \mathbb{R}^3$`, String.raw`$3 \times 3$`, String.raw`Square matrix; in standard bases, $T(\mathbf{x}) = A\mathbf{x}$.`],
        ],
      },
      {
        type: 'list',
        ordered: true,
        items: [
          String.raw`**Apply:** Feed each domain basis vector $\mathbf{x}_j \in E$ into $T$ to get $T(\mathbf{x}_j)$.`,
          String.raw`**Express in $F$:** Write each image $T(\mathbf{x}_j)$ as a linear combination of the codomain basis $F$; those coefficients form $[T(\mathbf{x}_j)]_F$.`,
          String.raw`**Stack as columns:** Place those coordinate vectors side-by-side as **columns** (never rows!) in the same order as $E$.`,
        ],
      },
      {
        type: 'heading',
        text: 'Micro-example: when F is not the standard basis',
      },
      {
        type: 'paragraph',
        text: String.raw`Let $T(x, y) = (2x, x + y)$ with standard domain basis $E = \{(1, 0), (0, 1)\}$ and non-standard codomain basis $F = \{(1, 0), (1, 1)\}$.
- $T(1, 0) = (2, 1) = \mathbf{1}(1, 0) + \mathbf{1}(1, 1) \implies [T(1, 0)]_F = \begin{bmatrix} 1 \\ 1 \end{bmatrix}$.
- $T(0, 1) = (0, 1) = \mathbf{-1}(1, 0) + \mathbf{1}(1, 1) \implies [T(0, 1)]_F = \begin{bmatrix} -1 \\ 1 \end{bmatrix}$.
Putting these as columns gives $A = \begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix}$. **Check ($A[\mathbf{x}]_E = [T(\mathbf{x})]_F$):** for $\mathbf{x} = (1, 2)$, $A\begin{bmatrix} 1 \\ 2 \end{bmatrix} = \begin{bmatrix} -1 \\ 3 \end{bmatrix}$. Indeed, $-1(1, 0) + 3(1, 1) = (2, 3) = T(1, 2)$!`,
      },
      {
        type: 'callout',
        kind: 'tip',
        title: '3 Mistakes to Avoid',
        body: [
          String.raw`1. **Rows instead of columns:** Coordinate vectors of images **always go in columns**. Otherwise $A[\mathbf{x}]_E$ fails to match $[T(\mathbf{x})]_F$.`,
          String.raw`2. **Flipping the dimensions:** For $T : \mathbb{R}^2 \to \mathbb{R}^3$, the matrix is **$3 \times 2$**, not $2 \times 3$ (rows = codomain dim).`,
          String.raw`3. **Forgetting to convert into $F$:** Dropping raw $T(\mathbf{x}_j)$ coordinates straight into $A$ only works when $F$ is the standard basis!`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch6-t4-ex-01',
        title: 'Transformation Matrix Relative to Non-Standard Domain Basis',
        problem: String.raw`Find the matrix of $T(x, y) = (x + y,\; 2x - y)$ relative to $E = \{(1, 0), (1, 1)\}$ and the standard basis $F = \{(1, 0), (0, 1)\}$.`,
        steps: [
          String.raw`By rule, column $j$ of $A$ is $[T(\mathbf{x}_j)]_F$, where $\mathbf{x}_j$ is the $j$-th basis vector of $E$. Because $F$ is the standard basis, $T(\mathbf{x}_j)$ enters directly as a column vector.`,
          String.raw`Column 1 ($\mathbf{x}_1 = (1, 0)$): $T(1, 0) = (1 + 0,\; 2(1) - 0) = (1, 2) \implies [T(1, 0)]_F = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$.`,
          String.raw`Column 2 ($\mathbf{x}_2 = (1, 1)$): $T(1, 1) = (1 + 1,\; 2(1) - 1) = (2, 1) \implies [T(1, 1)]_F = \begin{bmatrix} 2 \\ 1 \end{bmatrix}$.`,
          String.raw`Stack these coordinate vectors as **columns**: $A = \begin{bmatrix} 1 & 2 \\ 2 & 1 \end{bmatrix}$.`,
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
          String.raw`Since $\dim(P_2) = 3$ and $\dim(P_1) = 2$, the matrix is $2 \times 3$. Differentiate each basis element of $E = \{1, x, x^2\}$ and write the result in $F = \{1, x\}$.`,
          String.raw`Column 1: $D(1) = 0 = 0\cdot 1 + 0\cdot x \implies \begin{bmatrix} 0 \\ 0 \end{bmatrix}$.`,
          String.raw`Column 2: $D(x) = 1 = 1\cdot 1 + 0\cdot x \implies \begin{bmatrix} 1 \\ 0 \end{bmatrix}$.`,
          String.raw`Column 3: $D(x^2) = 2x = 0\cdot 1 + 2\cdot x \implies \begin{bmatrix} 0 \\ 2 \end{bmatrix}$. Combine as columns: $A = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 2 \end{bmatrix}$.`,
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
        type: 'heading',
        text: 'Same transformation, different point of view',
      },
      {
        type: 'paragraph',
        text: String.raw`When you describe the exact same vector or linear map using a different basis (a tilted or rotated coordinate grid), the numbers change — yet the **underlying geometric map** does not. Choosing the right basis can turn a messy matrix into something as simple as a diagonal matrix. The transition matrix is your **coordinate translator**.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Transition (Change-of-Basis) Matrix',
        body: [
          String.raw`For two bases $E = \{\mathbf{x}_1, \dots, \mathbf{x}_n\}$ and $E' = \{\mathbf{y}_1, \dots, \mathbf{y}_n\}$ of $V$, form the invertible $n \times n$ matrix $P = [\,[\mathbf{y}_1]_E \; \cdots \; [\mathbf{y}_n]_E\,]$.`,
          String.raw`It translates coordinates via $[\mathbf{v}]_E = P[\mathbf{v}]_{E'}$ ($E'$-coordinates to $E$-coordinates), and its inverse translates back via $[\mathbf{v}]_{E'} = P^{-1}[\mathbf{v}]_E$ ($E$-coordinates to $E'$-coordinates).`,
        ],
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Naming Convention Note (Source PDF pp. 180–182)',
        body: [
          String.raw`The source PDF (Nurettin Doğan, pp. 180–182) calls $P = [\,[\mathbf{y}_1]_E \; \cdots \; [\mathbf{y}_n]_E\,]$ the "transition matrix from $E$ to $E'$" and $P^{-1}$ the "transition matrix from $E'$ to $E$." For coordinate vectors, however, multiplication acts in the opposite direction: $[\mathbf{v}]_E = P[\mathbf{v}]_{E'}$ maps $E'$-coordinates to $E$-coordinates, and $[\mathbf{v}]_{E'} = P^{-1}[\mathbf{v}]_E$ maps $E$-coordinates to $E'$-coordinates. Always check the columns of $P$ regardless of naming convention.`,
        ],
      },
      {
        type: 'paragraph',
        text: String.raw`**Quick translation check:** With $E_{\text{std}}$ and $E' = \{(1, 2), (1, 0)\}$, we get $P = \begin{bmatrix} 1 & 1 \\ 2 & 0 \end{bmatrix}$. Since $\det(P) = -2$, $P^{-1} = \begin{bmatrix} 0 & 1/2 \\ 1 & -1/2 \end{bmatrix}$. For $\mathbf{v} = (3, 4)$, $[\mathbf{v}]_{E'} = P^{-1}\begin{bmatrix} 3 \\ 4 \end{bmatrix} = \begin{bmatrix} 2 \\ 1 \end{bmatrix}$. Check: $2(1, 2) + 1(1, 0) = (3, 4)$, and in reverse $P\begin{bmatrix} 2 \\ 1 \end{bmatrix} = \begin{bmatrix} 3 \\ 4 \end{bmatrix}$!`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Change of Basis and Similarity',
        body: [
          String.raw`Suppose $T : V \to W$ has matrix $A$ ($m \times n$) in $(E, F)$ and matrix $B$ ($m \times n$) in $(E', F')$. With $P = [\,[\mathbf{y}_1]_E \; \cdots \; [\mathbf{y}_n]_E\,]$ ($n \times n$ on $V$) and $Q = [\,[\mathbf{w}'_1]_F \; \cdots \; [\mathbf{w}'_m]_F\,]$ ($m \times m$ on $W$, where $F' = \{\mathbf{w}'_1, \dots, \mathbf{w}'_m\}$):`,
          String.raw`**Reading $B = Q^{-1} A P$ right-to-left:** translate the input from the new basis ($E'$) to the old basis ($E$) with $P$ $\to$ apply the old matrix $A$ $\to$ translate the output from the old basis ($F$) to the new basis ($F'$) with $Q^{-1}$! Check: $[T(\mathbf{v})]_F = AP[\mathbf{v}]_{E'} = QB[\mathbf{v}]_{E'} \implies AP = QB$.`,
          String.raw`When **$V = W$** and $E = F$, $E' = F'$, we have $Q = P$, so $B = P^{-1}AP$. Such matrices $A$ and $B$ are called **similar** — the exact same operator viewed from two different coordinate systems!`,
        ],
        latex: String.raw`\begin{aligned}
\text{Old-basis matrix } (A): &\quad A = Q B P^{-1} \\
\text{New-basis matrix } (B): &\quad B = Q^{-1} A P \\
\text{Similarity } (V = W,\; Q = P): &\quad B = P^{-1} A P
\end{aligned}`,
      },
      {
        type: 'table',
        headers: ['Similarity Invariants ($B = P^{-1}AP$)', 'Quick Reason'],
        rows: [
          [String.raw`$\det(A) = \det(B)$`, String.raw`$\det(P^{-1}AP) = \det(P)^{-1}\det(A)\det(P) = \det(A)$.`],
          [String.raw`$\operatorname{tr}(A) = \operatorname{tr}(B)$`, String.raw`Trace is unaffected by cyclic permutation.`],
          [String.raw`$\operatorname{rank}(A) = \operatorname{rank}(B)$`, String.raw`Multiplying by invertible matrices preserves rank.`],
          [String.raw`Characteristic polynomial & eigenvalues`, String.raw`Geometric stretch factors do not depend on your basis.`],
        ],
      },
      {
        type: 'callout',
        kind: 'property',
        title: 'Matrix of a Composition',
        body: [
          String.raw`If $A$ represents $T$ and $B$ represents $S$, then **$BA$** represents **$S \circ T$** (apply $T$ first, then $S$).`,
        ],
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Exam Checklist: Don’t Swap P and P⁻¹!',
        body: [
          String.raw`1. In $B = P^{-1} A P$, the **old matrix $A$ sits in the middle**, **$P$ is on the right**, and **$P^{-1}$ is on the left**.`,
          String.raw`2. The columns of $P$ are the **new basis $E'$ vectors expressed in the old basis $E$** (when $E$ is standard, just drop $E'$ straight into the columns).`,
          String.raw`3. Quick check: verify $P B = A P$ — you catch multiplication slips even without inverting $P$.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch6-t5-ex-01',
        title: 'Finding B = P⁻¹AP in a New Basis',
        problem: String.raw`Given $A = \begin{bmatrix} 1 & 2 \\ 0 & 3 \end{bmatrix}$ relative to the standard basis on $\mathbb{R}^2$, find its matrix $B$ relative to $E' = \{(1, 0), (1, 1)\}$.`,
        steps: [
          String.raw`Place the vectors of the new basis $E' = \{(1, 0), (1, 1)\}$ (in standard coordinates) as columns of $P$: $P = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$.`,
          String.raw`Invert using the $2 \times 2$ inverse formula ($\det(P) = 1(1) - 1(0) = 1$): $P^{-1} = \begin{bmatrix} 1 & -1 \\ 0 & 1 \end{bmatrix}$.`,
          String.raw`Because $V = W$ and the same basis is used for input and output, use $B = P^{-1}AP$. First compute $AP$: $AP = \begin{bmatrix} 1 & 2 \\ 0 & 3 \end{bmatrix}\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 1(1)+2(0) & 1(1)+2(1) \\ 0(1)+3(0) & 0(1)+3(1) \end{bmatrix} = \begin{bmatrix} 1 & 3 \\ 0 & 3 \end{bmatrix}$.`,
          String.raw`Left-multiply by $P^{-1}$: $B = \begin{bmatrix} 1 & -1 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 3 \\ 0 & 3 \end{bmatrix} = \begin{bmatrix} 1(1)+(-1)(0) & 1(3)+(-1)(3) \\ 0(1)+1(0) & 0(3)+1(3) \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & 3 \end{bmatrix}$.`,
          String.raw`Notice $B$ is diagonal — changing to $E'$ revealed the simple pure-scaling action of $T$!`,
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
          String.raw`The columns of $P$ are the vectors of $E'$ expressed in $E_{\text{std}}$: $P = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}$ (action: $[\mathbf{v}]_{E_{\text{std}}} = P[\mathbf{v}]_{E'}$).`,
          String.raw`Compute the determinant: $\det(P) = 2(1) - 1(1) = 1$.`,
          String.raw`Apply the $2 \times 2$ inverse rule (swap diagonal entries, negate off-diagonal entries, divide by $\det(P) = 1$): $P^{-1} = \begin{bmatrix} 1 & -1 \\ -1 & 2 \end{bmatrix}$ (action: $[\mathbf{v}]_{E'} = P^{-1}[\mathbf{v}]_{E_{\text{std}}}$).`,
        ],
        answer: String.raw`$P = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}$ and $P^{-1} = \begin{bmatrix} 1 & -1 \\ -1 & 2 \end{bmatrix}$.`,
      },
    ],
  },
];
