import type { TopicContent } from '../../../types/curriculum';

export const CH04B_TOPICS_EN: TopicContent[] = [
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
        text: 'When Is a Vector Redundant?',
      },
      {
        type: 'paragraph',
        text: String.raw`Once we have a set of vectors, a natural efficiency question comes up: does each vector contribute a genuinely new direction, or can at least one of them already be built as a linear combination of the others? If a vector sits inside the span of the remaining ones, dropping it does not shrink $\operatorname{span}(S)$ at all—it only creates an extra way to loop back to zero. The absence of such redundancy is linear independence; its presence is linear dependence.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Linear Independence and Linear Dependence',
        body: [
          String.raw`Let $V$ be a real vector space and $S = \{\mathbf{v}_1, \mathbf{v}_2, \dots, \mathbf{v}_k\} \subseteq V$. The set $S$ is linearly independent if the only solution to the vector equation below is the trivial solution $c_1 = c_2 = \cdots = c_k = 0$.`,
          String.raw`If there exists at least one choice of scalars $(c_1, \dots, c_k)$ not all zero (at least one $c_i \ne 0$) satisfying the equation, then $S$ is linearly dependent.`,
        ],
        latex: String.raw`c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + \cdots + c_k\mathbf{v}_k = \mathbf{0}`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Equivalent Meaning: Expressing One Vector Using the Others',
        body: [
          String.raw`A set $S = \{\mathbf{v}_1, \dots, \mathbf{v}_k\}$ with two or more vectors is linearly dependent if and only if at least one vector in $S$ is a linear combination of the remaining vectors.`,
          String.raw`Brief proof: if $c_1\mathbf{v}_1 + \cdots + c_k\mathbf{v}_k = \mathbf{0}$ has some $c_j \ne 0$, isolate $c_j\mathbf{v}_j$ and divide by $c_j$ to write $\mathbf{v}_j = -\sum_{i \ne j} (c_i/c_j)\mathbf{v}_i$. Conversely, if $\mathbf{v}_j$ is a linear combination of the others, moving everything to one side yields a zero combination in which $\mathbf{v}_j$ carries coefficient $1 \ne 0$.`,
        ],
      },
      {
        type: 'heading',
        text: String.raw`Testing Independence in $\mathbb{R}^n$, Polynomials, and Matrices`,
      },
      {
        type: 'paragraph',
        text: String.raw`Regardless of the vector space, the defining equation reduces to the exact same calculation. In $\mathbb{R}^m$, stacking the vectors as columns turns it into the homogeneous system $A\mathbf{c} = \mathbf{0}$. In $P_n(\mathbb{R})$, equating coefficients of like powers of $x$ to zero produces the same kind of homogeneous system; in $M_{m\times n}(\mathbb{R})$, equating corresponding matrix entries to zero does the same.`,
      },
      {
        type: 'table',
        headers: ['Setting / Case', 'Geometric or Algebraic Meaning', 'Quick Verdict'],
        rows: [
          [String.raw`$\mathbf{0} \in S$`, String.raw`$1 \cdot \mathbf{0} + 0\mathbf{v}_2 + \cdots = \mathbf{0}$`, 'Always dependent'],
          [String.raw`Single vector $\{\mathbf{v}\}$`, String.raw`$c\mathbf{v} = \mathbf{0} \iff c = 0$ (when $\mathbf{v} \ne \mathbf{0}$)`, String.raw`Independent iff $\mathbf{v} \ne \mathbf{0}$`],
          [String.raw`2 vectors in $\mathbb{R}^2$`, 'Collinear (one is a scalar multiple of the other)?', 'Parallel means dependent'],
          [String.raw`3 vectors in $\mathbb{R}^3$`, 'Coplanar (lie in the same plane through the origin)?', String.raw`$\det(A) = 0$ means dependent`],
          [String.raw`$k > n$ vectors in $\mathbb{R}^n$`, String.raw`$A\mathbf{c} = \mathbf{0}$ has at least $k - n \ge 1$ free variables`, 'Always dependent'],
        ],
        caption: String.raw`These quick checks save time before starting a full row reduction on small or oversized sets.`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: String.raw`Column-Matrix Test and Determinant Shortcut`,
        body: [
          String.raw`1. Place vectors $\mathbf{v}_1, \dots, \mathbf{v}_k \in \mathbb{R}^m$ as columns of $A$ and row-reduce $A\mathbf{c} = \mathbf{0}$ to echelon form.`,
          String.raw`2. If every column has a pivot (no free variables), only the trivial solution exists and the set is linearly independent. Any free variable means the set is dependent.`,
          String.raw`3. For exactly $n$ vectors in $\mathbb{R}^n$, $A$ is square: $\det(A) \ne 0$ implies linear independence, and $\det(A) = 0$ implies dependence.`,
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Source PDF Correction Note (p. 105)',
        body: [
          String.raw`In the source PDF (p. 105), for $\mathbf{v}_1 = (1, 2, 3)$, $\mathbf{v}_2 = (-1, -2, -3)$, and $\mathbf{v}_3 = (1, 0, 1)$, the printed RREF and solution $(c_1, c_2, c_3) = (-k, -k, k)$ contain a typo.`,
          String.raw`The correct reduction is $\begin{bmatrix} 1 & -1 & 1 \\ 2 & -2 & 0 \\ 3 & -3 & 1 \end{bmatrix} \sim \begin{bmatrix} 1 & -1 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix}$. This yields $c_1 - c_2 = 0$ and $c_3 = 0$, so $(c_1, c_2, c_3) = (k, k, 0)$. Check: $k(1, 2, 3) + k(-1, -2, -3) + 0(1, 0, 1) = (0, 0, 0)$. Infinitely many solutions still exist, so the set is indeed dependent.`,
        ],
      },
      {
        type: 'heading',
        text: 'Matrix Rank and Independence',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Rank of a Matrix',
        body: [
          String.raw`The number of linearly independent rows of an $m \times n$ matrix $A$—which always equals the number of linearly independent columns—is the rank of $A$, written $\operatorname{rank}(A)$. Because elementary row operations preserve linear relations among columns and the span of rows, the number of nonzero rows (pivots) in row-echelon form equals $\operatorname{rank}(A)$.`,
        ],
      },
      {
        type: 'formula',
        latex: String.raw`\operatorname{rank}(A) = \text{number of pivots} \le \min(m, n), \qquad \text{columns of } A \text{ independent} \iff \operatorname{rank}(A) = n`,
        caption: String.raw`Similarly, the rows of $A$ are linearly independent if and only if $\operatorname{rank}(A) = m$.`,
      },
      {
        type: 'heading',
        text: 'The Wronskian Determinant for Function Spaces',
      },
      {
        type: 'paragraph',
        text: String.raw`For functions, the identity $c_1 f_1(x) + \cdots + c_n f_n(x) = 0$ must hold for every $x$ in the domain, not just at one point. To produce enough equations to pin down $n$ unknown constants $c_1, \dots, c_n$, we differentiate the identity $(n - 1)$ times. That generates an $n \times n$ homogeneous linear system in the constants, and evaluating its coefficient determinant at any single point $x_0$ tests whether $\mathbf{c} = \mathbf{0}$ is forced.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Wronskian Determinant',
        body: [
          String.raw`For functions $f_1, f_2, \dots, f_n$ that are at least $(n - 1)$ times differentiable on an interval $I \subseteq \mathbb{R}$, the Wronskian determinant is defined by:`,
        ],
        latex: String.raw`W(f_1, \dots, f_n)(x) = \begin{vmatrix} f_1(x) & f_2(x) & \cdots & f_n(x) \\ f_1'(x) & f_2'(x) & \cdots & f_n'(x) \\ \vdots & \vdots & \ddots & \vdots \\ f_1^{(n-1)}(x) & f_2^{(n-1)}(x) & \cdots & f_n^{(n-1)}(x) \end{vmatrix}`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Wronskian Test for Linear Independence',
        body: [
          String.raw`If $f_1, \dots, f_n \in C^{(n-1)}(I)$ and there exists at least one point $x_0 \in I$ with $W(x_0) \ne 0$, then $f_1, \dots, f_n$ are linearly independent in $C^{(n-1)}(I)$. Indeed, evaluating $c_1 f_1 + \cdots + c_n f_n = 0$ and its first $(n - 1)$ derivatives at $x_0$ gives a square homogeneous system with an invertible coefficient matrix, forcing $c_1 = \cdots = c_n = 0$.`,
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: String.raw`One-Way Caution: $W(x) \equiv 0$ Does Not Guarantee Dependence!`,
        body: [
          String.raw`For general (non-analytic) differentiable functions, the Wronskian test works in one direction only: getting $W(x) = 0$ identically does not automatically prove linear dependence.`,
          String.raw`Classic counterexample (Peano): consider $f_1(x) = x^2$ and $f_2(x) = x|x|$ on $\mathbb{R}$. For $x > 0$, $f_2(x) = x^2$ and $f_2'(x) = 2x$, so $W(x) = x^2(2x) - x^2(2x) = 0$. For $x < 0$, $f_2(x) = -x^2$ and $f_2'(x) = -2x$, so $W(x) = x^2(-2x) - (-x^2)(2x) = 0$. At $x = 0$, $f_1'(0) = 0$ and $f_2'(0) = \lim_{h\to 0} |h| = 0$, so both functions belong to $C^1(\mathbb{R})$ and $W(0) = 0$. Thus $W(x) \equiv 0$ on all of $\mathbb{R}$.`,
          String.raw`Yet in $c_1 x^2 + c_2 x|x| = 0$, plugging in $x = 1$ gives $c_1 + c_2 = 0$ and plugging in $x = -1$ gives $c_1 - c_2 = 0$, forcing $c_1 = c_2 = 0$. So $x^2$ and $x|x|$ are linearly independent on $\mathbb{R}$ despite having identically zero Wronskian! (The converse holds under stronger hypotheses, such as solutions of the same linear homogeneous ODE with continuous coefficients or real-analytic functions.)`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch4-t4-ex-01',
        title: String.raw`Column Matrix and Row Reduction in $\mathbb{R}^3$`,
        problem: String.raw`Determine whether $\mathbf{v}_1 = (1, 2, 3)$, $\mathbf{v}_2 = (-1, 2, 0)$, and $\mathbf{v}_3 = (1, 0, 1)$ are linearly independent in $\mathbb{R}^3$.`,
        steps: [
          String.raw`Write $c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + c_3\mathbf{v}_3 = \mathbf{0}$ as $A\mathbf{c} = \mathbf{0}$ with the vectors as columns: $A = \begin{bmatrix} 1 & -1 & 1 \\ 2 & 2 & 0 \\ 3 & 0 & 1 \end{bmatrix}$.`,
          String.raw`Clear below the first pivot using $R_2 - 2R_1 \to R_2$ and $R_3 - 3R_1 \to R_3$: $\begin{bmatrix} 1 & -1 & 1 \\ 0 & 4 & -2 \\ 0 & 3 & -2 \end{bmatrix}$.`,
          String.raw`Avoid fractions by applying $R_2 - R_3 \to R_2$, which places a clean pivot $1$ at $(2,2)$: $\begin{bmatrix} 1 & -1 & 1 \\ 0 & 1 & 0 \\ 0 & 3 & -2 \end{bmatrix}$.`,
          String.raw`Clear column 2 with $R_1 + R_2 \to R_1$ and $R_3 - 3R_2 \to R_3$: $\begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 0 \\ 0 & 0 & -2 \end{bmatrix}$.`,
          String.raw`Apply $-\frac{1}{2}R_3 \to R_3$ followed by $R_1 - R_3 \to R_1$ to reach RREF: $\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$.`,
          String.raw`Every column has a pivot ($\operatorname{rank}(A) = 3$), so the only solution is $c_1 = c_2 = c_3 = 0$. (Determinant check: $1(2\cdot 1 - 0) - (-1)(2\cdot 1 - 0) + 1(0 - 6) = 2 + 2 - 6 = -2 \ne 0$.)`,
        ],
        finalAnswer: String.raw`The vectors are linearly independent ($\operatorname{rank}(A) = 3$, $\det(A) = -2 \ne 0$).`,
      },
      {
        id: 'ch4-t4-ex-02',
        title: String.raw`Linear Independence in $P_2(\mathbb{R})$`,
        problem: String.raw`Determine whether $p_1(x) = 1 + x + x^2$, $p_2(x) = 1 - x + 2x^2$, and $p_3(x) = 2 + x^2$ are linearly independent in $P_2(\mathbb{R})$.`,
        steps: [
          String.raw`Set $c_1 p_1(x) + c_2 p_2(x) + c_3 p_3(x) = 0$ (the zero polynomial) and collect like powers of $x$: $(c_1 + c_2 + 2c_3) + (c_1 - c_2)x + (c_1 + 2c_2 + c_3)x^2 = 0$.`,
          String.raw`Each coefficient of the zero polynomial must vanish: $c_1 + c_2 + 2c_3 = 0$, $c_1 - c_2 = 0$, and $c_1 + 2c_2 + c_3 = 0$.`,
          String.raw`The second equation gives $c_1 = c_2$. Substituting into the first gives $2c_1 + 2c_3 = 0 \implies c_3 = -c_1$.`,
          String.raw`Substituting $c_2 = c_1$ and $c_3 = -c_1$ into the third equation yields $c_1 + 2c_1 + (-c_1) = 0 \implies 2c_1 = 0 \implies c_1 = 0$.`,
          String.raw`Hence $c_2 = 0$ and $c_3 = 0$ as well. (Matrix determinant check: $\det\begin{bmatrix} 1 & 1 & 2 \\ 1 & -1 & 0 \\ 1 & 2 & 1 \end{bmatrix} = 3 - (-1) = 4 \ne 0$.)`,
        ],
        finalAnswer: String.raw`The polynomials are linearly independent in $P_2(\mathbb{R})$.`,
      },
      {
        id: 'ch4-t4-ex-03',
        title: String.raw`Independence of Matrices via the Rank Test`,
        problem: String.raw`Use the rank test to determine whether $M_1 = \begin{bmatrix} 1 & 2 \\ 0 & -1 \end{bmatrix}$, $M_2 = \begin{bmatrix} 2 & 1 \\ 1 & 0 \end{bmatrix}$, and $M_3 = \begin{bmatrix} 0 & 3 \\ -1 & -2 \end{bmatrix}$ are linearly independent in $M_{2\times 2}(\mathbb{R})$; if dependent, find the relation among them.`,
        steps: [
          String.raw`Write the four entries of $c_1 M_1 + c_2 M_2 + c_3 M_3 = 0_{2\times 2}$ in the order $(m_{11}, m_{12}, m_{21}, m_{22})$ to turn each matrix into a column: $A = \begin{bmatrix} 1 & 2 & 0 \\ 2 & 1 & 3 \\ 0 & 1 & -1 \\ -1 & 0 & -2 \end{bmatrix}$.`,
          String.raw`Clear below the first pivot using $R_2 - 2R_1 \to R_2$ and $R_4 + R_1 \to R_4$: $\begin{bmatrix} 1 & 2 & 0 \\ 0 & -3 & 3 \\ 0 & 1 & -1 \\ 0 & 2 & -2 \end{bmatrix}$.`,
          String.raw`Swap $R_2 \leftrightarrow R_3$ and apply $R_3 + 3R_2 \to R_3$ and $R_4 - 2R_2 \to R_4$: $\begin{bmatrix} 1 & 2 & 0 \\ 0 & 1 & -1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}$.`,
          String.raw`Apply $R_1 - 2R_2 \to R_1$ to reach RREF: $\begin{bmatrix} 1 & 0 & 2 \\ 0 & 1 & -1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}$.`,
          String.raw`Since $\operatorname{rank}(A) = 2 < 3$ (column 3 is free), the matrices are linearly dependent. Setting $c_3 = t$ gives $c_1 = -2t$ and $c_2 = t$. Choosing $t = -1$ yields $2M_1 - M_2 - M_3 = 0$, i.e., $M_3 = 2M_1 - M_2$.`,
          String.raw`Check: $2\begin{bmatrix} 1 & 2 \\ 0 & -1 \end{bmatrix} - \begin{bmatrix} 2 & 1 \\ 1 & 0 \end{bmatrix} = \begin{bmatrix} 0 & 3 \\ -1 & -2 \end{bmatrix} = M_3$.`,
        ],
        finalAnswer: String.raw`Linearly dependent ($\operatorname{rank}(A) = 2 < 3$); $M_3 = 2M_1 - M_2$.`,
      },
      {
        id: 'ch4-t4-ex-04',
        title: String.raw`Wronskian of Three Functions`,
        problem: String.raw`Use the Wronskian to prove that $f_1(x) = 3$, $f_2(x) = e^{2x}$, and $f_3(x) = e^{4x}$ are linearly independent in $C^2(\mathbb{R})$.`,
        steps: [
          String.raw`Compute derivatives up to second order: $f_1' = 0,\; f_1'' = 0$; $f_2' = 2e^{2x},\; f_2'' = 4e^{2x}$; $f_3' = 4e^{4x},\; f_3'' = 16e^{4x}$.`,
          String.raw`Assemble the Wronskian determinant: $W(x) = \begin{vmatrix} 3 & e^{2x} & e^{4x} \\ 0 & 2e^{2x} & 4e^{4x} \\ 0 & 4e^{2x} & 16e^{4x} \end{vmatrix}$.`,
          String.raw`Expand along column 1 (two zeros eliminate the other terms): $W(x) = 3 \begin{vmatrix} 2e^{2x} & 4e^{4x} \\ 4e^{2x} & 16e^{4x} \end{vmatrix}$.`,
          String.raw`Evaluate the $2 \times 2$ determinant and add exponents ($e^{2x} \cdot e^{4x} = e^{6x}$): $W(x) = 3\bigl(32e^{6x} - 16e^{6x}\bigr) = 3(16e^{6x}) = 48e^{6x}$.`,
          String.raw`Because $e^{6x} > 0$ for all $x \in \mathbb{R}$, we have $W(x) = 48e^{6x} > 0 \ne 0$ (e.g., $W(0) = 48 \ne 0$). By the Wronskian test, the functions are linearly independent.`,
        ],
        finalAnswer: String.raw`$W(x) = 48e^{6x} \ne 0$, so the functions are linearly independent.`,
      },
    ],
    tryIt: [
      {
        id: 'ch4-t4-try-01',
        difficulty: 'Temel',
        prompt: String.raw`For which value of $k$ are $\mathbf{v}_1 = (1, 0, 2)$, $\mathbf{v}_2 = (2, 1, 3)$, and $\mathbf{v}_3 = (0, 1, k)$ linearly dependent in $\mathbb{R}^3$?`,
        hint: String.raw`Set the determinant of the $3 \times 3$ matrix formed by these column vectors equal to $0$.`,
        steps: [
          String.raw`Three vectors in $\mathbb{R}^3$ are linearly dependent if and only if the determinant of their column matrix is $0$.`,
          String.raw`Expand along row 1: $\det\begin{bmatrix} 1 & 2 & 0 \\ 0 & 1 & 1 \\ 2 & 3 & k \end{bmatrix} = 1\begin{vmatrix} 1 & 1 \\ 3 & k \end{vmatrix} - 2\begin{vmatrix} 0 & 1 \\ 2 & k \end{vmatrix} + 0 = (k - 3) - 2(-2) = k + 1$.`,
          String.raw`Setting $k + 1 = 0$ yields $k = -1$. Check: for $k = -1$, $2\mathbf{v}_1 - \mathbf{v}_2 + \mathbf{v}_3 = (2-2+0,\; 0-1+1,\; 4-3-1) = (0, 0, 0)$.`,
        ],
        answer: String.raw`$k = -1$.`,
      },
      {
        id: 'ch4-t4-try-02',
        difficulty: 'Orta',
        prompt: String.raw`Are $p_1(x) = 1 - x$, $p_2(x) = x - x^2$, and $p_3(x) = 1 - x^2$ linearly independent in $P_2(\mathbb{R})$?`,
        hint: String.raw`Look at the sum of the first two polynomials, or compute the determinant of the coefficient matrix relative to $\{1, x, x^2\}$.`,
        steps: [
          String.raw`Observe that $p_1(x) + p_2(x) = (1 - x) + (x - x^2) = 1 - x^2 = p_3(x)$, so the nonzero weights $(c_1, c_2, c_3) = (1, 1, -1)$ give $p_1 + p_2 - p_3 = 0$.`,
          String.raw`Determinant check: $A = \begin{bmatrix} 1 & 0 & 1 \\ -1 & 1 & 0 \\ 0 & -1 & -1 \end{bmatrix}$ has $\det(A) = 1(-1 - 0) - 0 + 1(1 - 0) = 0$.`,
          String.raw`Hence the set is linearly dependent.`,
        ],
        answer: String.raw`No, they are linearly dependent ($p_1 + p_2 - p_3 = 0$).`,
      },
      {
        id: 'ch4-t4-try-03',
        difficulty: 'Orta',
        prompt: String.raw`Find $\operatorname{rank}(A)$ for $$A = \begin{bmatrix} 1 & 2 & -1 & 3 \\ 2 & 4 & -2 & 6 \\ -1 & -1 & 2 & 1 \end{bmatrix}$$ and state whether its rows are linearly independent.`,
        hint: String.raw`Compare the pivot count after row reduction with the total number of rows ($3$).`,
        steps: [
          String.raw`Apply $R_2 - 2R_1 \to R_2$ and $R_3 + R_1 \to R_3$: $\begin{bmatrix} 1 & 2 & -1 & 3 \\ 0 & 0 & 0 & 0 \\ 0 & 1 & 1 & 4 \end{bmatrix}$.`,
          String.raw`Swap $R_2 \leftrightarrow R_3$ to move the zero row to the bottom: $\begin{bmatrix} 1 & 2 & -1 & 3 \\ 0 & 1 & 1 & 4 \\ 0 & 0 & 0 & 0 \end{bmatrix}$.`,
          String.raw`There are $2$ pivots (columns 1 and 2), so $\operatorname{rank}(A) = 2 < 3$. Therefore the rows are linearly dependent (indeed $R_2 = 2R_1$).`,
        ],
        answer: String.raw`$\operatorname{rank}(A) = 2$; the rows are linearly dependent.`,
      },
      {
        id: 'ch4-t4-try-04',
        difficulty: 'Orta',
        prompt: String.raw`Use the Wronskian to show that $f_1(x) = \cos x$ and $f_2(x) = x$ are linearly independent on $\mathbb{R}$.`,
        hint: String.raw`Compute $W(x)$ and evaluate it at a convenient point like $x_0 = 0$ or $x_0 = \pi/2$.`,
        steps: [
          String.raw`First derivatives: $f_1'(x) = -\sin x$ and $f_2'(x) = 1$.`,
          String.raw`Wronskian: $W(x) = \begin{vmatrix} \cos x & x \\ -\sin x & 1 \end{vmatrix} = \cos x - x(-\sin x) = \cos x + x\sin x$.`,
          String.raw`At $x_0 = 0$, $W(0) = \cos 0 + 0 \cdot \sin 0 = 1 \ne 0$ (likewise $W(\pi/2) = \pi/2 \ne 0$). Because it is nonzero at least at one point, the functions are linearly independent.`,
        ],
        answer: String.raw`$W(x) = \cos x + x\sin x$ and $W(0) = 1 \ne 0$, so they are linearly independent.`,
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
        text: 'The Sweet Spot: Neither Too Few Nor Too Many',
      },
      {
        type: 'paragraph',
        text: String.raw`To set up an addressing system inside a vector space, we balance two competing demands. We need enough vectors to reach every element of the space (spanning), yet zero redundant vectors that would let us reach the same element in two different ways (linear independence). A set that strikes this exact balance is called a basis.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Basis of a Vector Space',
        body: [
          String.raw`Let $V$ be a vector space and $B = \{\mathbf{v}_1, \mathbf{v}_2, \dots, \mathbf{v}_n\} \subseteq V$ be a finite set. We call $B$ a basis of $V$ if both of the following hold:`,
          String.raw`1. Spanning: $\operatorname{span}(B) = V$ (every vector in $V$ is a linear combination of vectors in $B$).`,
          String.raw`2. Linear independence: $c_1\mathbf{v}_1 + \cdots + c_n\mathbf{v}_n = \mathbf{0}$ has only the trivial solution $c_1 = \cdots = c_n = 0$.`,
        ],
      },
      {
        type: 'heading',
        text: 'Common Standard Bases',
      },
      {
        type: 'table',
        headers: ['Vector Space', 'Standard Basis', 'Number of Elements'],
        rows: [
          [String.raw`$\{\mathbf{0}\}$`, String.raw`$\varnothing$ (empty set by convention)`, String.raw`$0$`],
          [String.raw`$\mathbb{R}^n$`, String.raw`$\{\mathbf{e}_1, \mathbf{e}_2, \dots, \mathbf{e}_n\}$`, String.raw`$n$`],
          [String.raw`$P_n(\mathbb{R})$`, String.raw`$\{1, x, x^2, \dots, x^n\}$`, String.raw`$n + 1$`],
          [String.raw`$M_{2\times 2}(\mathbb{R})$`, String.raw`$\left\{\begin{bmatrix}1&0\\0&0\end{bmatrix}, \begin{bmatrix}0&1\\0&0\end{bmatrix}, \begin{bmatrix}0&0\\1&0\end{bmatrix}, \begin{bmatrix}0&0\\0&1\end{bmatrix}\right\}$`, String.raw`$4$`],
        ],
        caption: String.raw`Standard bases are the easiest to read, though every nontrivial vector space has infinitely many valid bases.`,
      },
      {
        type: 'diagram',
        diagramId: 'basis-coordinate-grid',
        caption: String.raw`A tilted basis $B = \{\mathbf{b}_1, \mathbf{b}_2\}$ lays a custom grid over the plane; the same vector $\mathbf{v}$ receives a unique pair $(c_1, c_2)$ of coordinates on that grid.`,
      },
      {
        type: 'paragraph',
        text: String.raw`Reading that grid makes the idea concrete. Instead of walking along the horizontal and vertical unit arrows, we pick any two non-collinear vectors $\mathbf{b}_1$ and $\mathbf{b}_2$ as our step units. Taking $c_1$ steps along $\mathbf{b}_1$ and $c_2$ steps along $\mathbf{b}_2$ reaches every point $\mathbf{v}$ in the plane along exactly one path.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Uniqueness of Coordinate Representation (with Proof)',
        body: [
          String.raw`If $B = \{\mathbf{v}_1, \mathbf{v}_2, \dots, \mathbf{v}_n\}$ is a basis of $V$, then every vector $\mathbf{v} \in V$ can be written in a unique way as a linear combination of the vectors in $B$:`,
          String.raw`Proof: because $B$ spans $V$, at least one tuple $(c_1, \dots, c_n)$ satisfies $\mathbf{v} = c_1\mathbf{v}_1 + \cdots + c_n\mathbf{v}_n$ (existence). Suppose another tuple $(d_1, \dots, d_n)$ also satisfies $\mathbf{v} = d_1\mathbf{v}_1 + \cdots + d_n\mathbf{v}_n$. Subtracting the two equations yields $(c_1 - d_1)\mathbf{v}_1 + (c_2 - d_2)\mathbf{v}_2 + \cdots + (c_n - d_n)\mathbf{v}_n = \mathbf{0}$. Because $B$ is linearly independent, every coefficient must be zero: $c_i - d_i = 0$, so $c_i = d_i$ for all $i = 1, \dots, n$. Thus the representation is unique.`,
        ],
        latex: String.raw`\mathbf{v} = c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + \cdots + c_n\mathbf{v}_n`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Coordinate Vector',
        body: [
          String.raw`For an ordered basis $B = \{\mathbf{v}_1, \dots, \mathbf{v}_n\}$, the unique scalars $c_1, \dots, c_n$ in $\mathbf{v} = c_1\mathbf{v}_1 + \cdots + c_n\mathbf{v}_n$ are called the coordinates of $\mathbf{v}$ relative to $B$. The resulting vector in $\mathbb{R}^n$ is the coordinate vector of $\mathbf{v}$ relative to $B$, written $[\mathbf{v}]_B$ (or $\mathbf{v}_S$ in the source PDF).`,
        ],
        latex: String.raw`[\mathbf{v}]_B = (c_1, c_2, \dots, c_n) \in \mathbb{R}^n \quad \text{or in column form} \quad [\mathbf{v}]_B = \begin{bmatrix} c_1 \\ c_2 \\ \vdots \\ c_n \end{bmatrix}`,
      },
      {
        type: 'heading',
        text: 'Ordered Bases: Why Sequence Matters',
      },
      {
        type: 'paragraph',
        text: String.raw`Listing the exact same vectors in a different order changes the coordinate vector. Compare $B_1 = \{(1, 0), (0, 1)\}$ and $B_2 = \{(0, 1), (1, 0)\}$ in $\mathbb{R}^2$. For $\mathbf{v} = (3, 7)$, we have $3(1, 0) + 7(0, 1) = (3, 7)$, so $[\mathbf{v}]_{B_1} = (3, 7)$. Yet $7(0, 1) + 3(1, 0) = (3, 7)$, so $[\mathbf{v}]_{B_2} = (7, 3)$. For this reason, we always treat a basis for coordinates as an ordered list.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Linearity of the Coordinate Map',
        body: [
          String.raw`Relative to any fixed ordered basis $B$, we have $[\mathbf{u} + \mathbf{v}]_B = [\mathbf{u}]_B + [\mathbf{v}]_B$ and $[\lambda\mathbf{u}]_B = \lambda[\mathbf{u}]_B$ for all $\mathbf{u}, \mathbf{v} \in V$ and $\lambda \in \mathbb{R}$. This lets us translate linear algebra problems inside $P_n$ or $M_{m\times n}$ directly into ordinary coordinate vectors in $\mathbb{R}^k$.`,
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Invariance of Basis Size',
        body: [
          String.raw`Every basis of a finite-dimensional vector space contains the exact same number of vectors. Whether you use standard axes, rotated axes, or a skewed grid, that count never changes; in the next section we define it as the dimension of the space.`,
        ],
      },
      {
        type: 'heading',
        text: 'Procedure for Verifying a Basis and Finding $[\mathbf{v}]_B$',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          String.raw`If working with polynomials or matrices, first express each element as a column vector relative to the standard basis so the problem lives in $\mathbb{R}^k$.`,
          String.raw`To verify that $S = \{\mathbf{v}_1, \dots, \mathbf{v}_n\}$ is a basis directly, check that $c_1\mathbf{v}_1 + \cdots + c_n\mathbf{v}_n = \mathbf{b}$ has a unique solution for every $\mathbf{b} \in V$ (for a square matrix $A$, simply verify $\det(A) \ne 0$).`,
          String.raw`To compute $[\mathbf{v}]_B$ for a specific $\mathbf{v}$, solve the augmented system $[A \mid \mathbf{v}]$ for $c_1, \dots, c_n$.`,
          String.raw`Write $(c_1, \dots, c_n)$ strictly in the order the vectors appear in $B$, and verify quickly by forming $c_1\mathbf{v}_1 + \cdots + c_n\mathbf{v}_n$.`,
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Do Not Mix Up the Two Directions',
        body: [
          String.raw`Given $[\mathbf{v}]_B$, recovering $\mathbf{v}$ is pure multiplication and addition: $\mathbf{v} = c_1\mathbf{v}_1 + \cdots + c_n\mathbf{v}_n = A[\mathbf{v}]_B$. Given $\mathbf{v}$, finding $[\mathbf{v}]_B$ goes the other way: solve the linear system $A[\mathbf{v}]_B = \mathbf{v}$. Always check which one the prompt gives you.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch4-t5-ex-01',
        title: String.raw`Basis Verification, Coordinates, and Reconstruction in $\mathbb{R}^2$`,
        problem: String.raw`Verify that $B = \{(1, 1), (1, -1)\}$ is a basis for $\mathbb{R}^2$. Then find $[\mathbf{v}]_B$ for $\mathbf{v} = (6, 2)$ and recover $\mathbf{w}$ if $[\mathbf{w}]_B = (-3, 5)$.`,
        steps: [
          String.raw`For an arbitrary $(x, y) \in \mathbb{R}^2$, set up $c_1(1, 1) + c_2(1, -1) = (x, y)$, giving $c_1 + c_2 = x$ and $c_1 - c_2 = y$.`,
          String.raw`Adding and dividing by $2$ yields $c_1 = \frac{x + y}{2}$; subtracting and dividing by $2$ yields $c_2 = \frac{x - y}{2}$. Because a solution exists for every $(x, y)$, $B$ spans $\mathbb{R}^2$. Setting $(x, y) = (0, 0)$ forces $c_1 = c_2 = 0$, so $B$ is linearly independent. Hence $B$ is a basis.`,
          String.raw`For $\mathbf{v} = (6, 2)$, plug in $x = 6, y = 2$: $c_1 = \frac{6 + 2}{2} = 4$ and $c_2 = \frac{6 - 2}{2} = 2$, so $[\mathbf{v}]_B = (4, 2)$. (Check: $4(1, 1) + 2(1, -1) = (6, 2)$.)`,
          String.raw`In the reverse direction, use $[\mathbf{w}]_B = (-3, 5)$ directly as weights: $\mathbf{w} = -3(1, 1) + 5(1, -1) = (-3 + 5,\; -3 - 5) = (2, -8)$.`,
        ],
        finalAnswer: String.raw`$B$ is a basis; $[\mathbf{v}]_B = (4, 2)$ and $\mathbf{w} = (2, -8)$.`,
      },
      {
        id: 'ch4-t5-ex-02',
        title: String.raw`Non-Standard Basis and Coordinate Vector in $\mathbb{R}^3$`,
        problem: String.raw`Show that $B = \{(1, 0, 2), (2, 1, 3), (1, 1, 0)\}$ is a basis of $\mathbb{R}^3$ and find $[\mathbf{v}]_B$ for $\mathbf{v} = (5, 3, 2)$.`,
        steps: [
          String.raw`Place the basis vectors as columns of $A = \begin{bmatrix} 1 & 2 & 1 \\ 0 & 1 & 1 \\ 2 & 3 & 0 \end{bmatrix}$ and expand along column 1: $\det(A) = 1(1\cdot 0 - 1\cdot 3) - 0 + 2(2\cdot 1 - 1\cdot 1) = -3 + 2 = -1 \ne 0$.`,
          String.raw`Because $\det(A) \ne 0$, $A$ is invertible, so $A\mathbf{c} = \mathbf{b}$ has a unique solution for every $\mathbf{b} \in \mathbb{R}^3$ (both spanning and linear independence hold). Thus $B$ is a basis.`,
          String.raw`To find $[\mathbf{v}]_B$, row-reduce $\left[\begin{array}{ccc|c} 1 & 2 & 1 & 5 \\ 0 & 1 & 1 & 3 \\ 2 & 3 & 0 & 2 \end{array}\right]$. Apply $R_3 - 2R_1 \to R_3$: $\left[\begin{array}{ccc|c} 1 & 2 & 1 & 5 \\ 0 & 1 & 1 & 3 \\ 0 & -1 & -2 & -8 \end{array}\right]$.`,
          String.raw`Apply $R_3 + R_2 \to R_3$: $\left[\begin{array}{ccc|c} 1 & 2 & 1 & 5 \\ 0 & 1 & 1 & 3 \\ 0 & 0 & -1 & -5 \end{array}\right]$.`,
          String.raw`Back-substitute: $-c_3 = -5 \implies c_3 = 5$; $c_2 + 5 = 3 \implies c_2 = -2$; $c_1 + 2(-2) + 5 = 5 \implies c_1 = 4$.`,
          String.raw`Check: $4(1, 0, 2) - 2(2, 1, 3) + 5(1, 1, 0) = (4 - 4 + 5,\; 0 - 2 + 5,\; 8 - 6 + 0) = (5, 3, 2)$.`,
        ],
        finalAnswer: String.raw`$B$ is a basis and $[\mathbf{v}]_B = (4, -2, 5)$.`,
      },
      {
        id: 'ch4-t5-ex-03',
        title: String.raw`Basis and Coordinates in $P_2(\mathbb{R})$`,
        problem: String.raw`Show that $B = \{1,\; 1 + x,\; (1 + x)^2\}$ is a basis of $P_2(\mathbb{R})$ and find $[p(x)]_B$ for $p(x) = 3 - x + 2x^2$.`,
        steps: [
          String.raw`Expand $(1 + x)^2 = 1 + 2x + x^2$ and place the coordinates of each basis polynomial relative to $\{1, x, x^2\}$ as columns: $A = \begin{bmatrix} 1 & 1 & 1 \\ 0 & 1 & 2 \\ 0 & 0 & 1 \end{bmatrix}$.`,
          String.raw`Because $A$ is upper triangular, $\det(A) = 1 \cdot 1 \cdot 1 = 1 \ne 0$. Hence $A\mathbf{c} = (a_0, a_1, a_2)^T$ has a unique solution for every $a_0 + a_1 x + a_2 x^2 \in P_2(\mathbb{R})$, proving $B$ is a basis.`,
          String.raw`For $p(x) = 3 - x + 2x^2$, expand $c_1(1) + c_2(1 + x) + c_3(1 + 2x + x^2) = 3 - x + 2x^2$. Matching the $x^2$ term gives $c_3 = 2$.`,
          String.raw`Matching the $x$ term gives $c_2 + 2c_3 = -1 \implies c_2 + 4 = -1 \implies c_2 = -5$.`,
          String.raw`Matching the constant term gives $c_1 + c_2 + c_3 = 3 \implies c_1 - 5 + 2 = 3 \implies c_1 = 6$.`,
          String.raw`Check: $6(1) - 5(1 + x) + 2(1 + 2x + x^2) = (6 - 5 + 2) + (-5 + 4)x + 2x^2 = 3 - x + 2x^2$.`,
        ],
        finalAnswer: String.raw`$B$ is a basis and $[p(x)]_B = (6, -5, 2)$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch4-t5-try-01',
        difficulty: 'Temel',
        prompt: String.raw`In $P_1(\mathbb{R})$, find the coordinate vector of $p(x) = 5 - x$ relative to $B = \{1 + x,\; 1 - x\}$.`,
        steps: [
          String.raw`From $c_1(1 + x) + c_2(1 - x) = (c_1 + c_2) + (c_1 - c_2)x = 5 - x$, equate coefficients: $c_1 + c_2 = 5$ and $c_1 - c_2 = -1$.`,
          String.raw`Adding gives $2c_1 = 4 \implies c_1 = 2$. Substituting into the first gives $2 + c_2 = 5 \implies c_2 = 3$.`,
          String.raw`Check: $2(1 + x) + 3(1 - x) = 5 - x$.`,
        ],
        answer: String.raw`$[p(x)]_B = (2, 3)$.`,
      },
      {
        id: 'ch4-t5-try-02',
        difficulty: 'Temel',
        prompt: String.raw`In $\mathbb{R}^2$, relative to the ordered basis $B = \{(2, 1), (-1, 3)\}$, suppose $[\mathbf{v}]_B = (3, -2)$. Find $\mathbf{v}$ in standard coordinates.`,
        steps: [
          String.raw`Apply the definition directly: $\mathbf{v} = 3(2, 1) + (-2)(-1, 3)$.`,
          String.raw`Combine components: $\mathbf{v} = (6 + 2,\; 3 - 6) = (8, -3)$.`,
        ],
        answer: String.raw`$\mathbf{v} = (8, -3)$.`,
      },
      {
        id: 'ch4-t5-try-03',
        difficulty: 'Orta',
        prompt: String.raw`Is $S = \{(1, 2, 1), (2, 4, 2), (0, 1, 3)\}$ a basis for $\mathbb{R}^3$? Explain without running row reduction.`,
        steps: [
          String.raw`Notice that the second vector is a multiple of the first: $(2, 4, 2) = 2(1, 2, 1)$.`,
          String.raw`Therefore $S$ is linearly dependent, which breaks the second condition of a basis. With only two distinct directions, it also fails to span $\mathbb{R}^3$.`,
        ],
        answer: String.raw`No, it is linearly dependent and therefore not a basis.`,
      },
      {
        id: 'ch4-t5-try-04',
        difficulty: 'İleri',
        prompt: String.raw`Show that $B = \{1,\; x - 1,\; x^2 - 1\}$ is a basis for $P_2(\mathbb{R})$ and find $[p(x)]_B$ for $p(x) = 2x^2 + 3x + 4$.`,
        steps: [
          String.raw`For an arbitrary $a_0 + a_1 x + a_2 x^2 \in P_2(\mathbb{R})$, write $c_1(1) + c_2(x - 1) + c_3(x^2 - 1) = (c_1 - c_2 - c_3) + c_2 x + c_3 x^2 = a_0 + a_1 x + a_2 x^2$.`,
          String.raw`Matching coefficients gives $c_3 = a_2$, $c_2 = a_1$, and $c_1 = a_0 + a_1 + a_2$. A unique solution exists for every polynomial, so $B$ spans $P_2(\mathbb{R})$ and is linearly independent—hence a basis.`,
          String.raw`Setting $a_0 = 4, a_1 = 3, a_2 = 2$ gives $c_3 = 2$, $c_2 = 3$, and $c_1 = 4 + 3 + 2 = 9$. Check: $9 + 3(x - 1) + 2(x^2 - 1) = 2x^2 + 3x + 4$.`,
        ],
        answer: String.raw`$B$ is a basis; $[p(x)]_B = (9, 3, 2)$.`,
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
        text: 'Dimension: The Invariant Degrees of Freedom',
      },
      {
        type: 'paragraph',
        text: String.raw`In the previous section we saw that every basis of a finite-dimensional vector space has the exact same number of elements. Whether you describe a plane with perpendicular axes or two skewed arrows, you always need exactly two vectors. That invariant number captures the true degrees of freedom of the space—how many independent parameters you must specify to pin down a single element.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Dimension of a Vector Space',
        body: [
          String.raw`The number of vectors in any basis of a finite-dimensional vector space $V$ is called the dimension of $V$, denoted $\dim(V)$. By convention, the zero space has the empty basis and $\dim(\{\mathbf{0}\}) = 0$.`,
        ],
      },
      {
        type: 'table',
        headers: ['Vector Space', 'Typical Element', 'Dimension', 'Example'],
        rows: [
          [String.raw`$\{\mathbf{0}\}$`, String.raw`$\mathbf{0}$`, String.raw`$0$`, String.raw`$\dim(\{\mathbf{0}\}) = 0$`],
          [String.raw`$\mathbb{R}^n$`, String.raw`$(x_1, x_2, \dots, x_n)$`, String.raw`$n$`, String.raw`$\dim(\mathbb{R}^4) = 4$`],
          [String.raw`$P_n(\mathbb{R})$`, String.raw`$a_0 + a_1 x + \cdots + a_n x^n$`, String.raw`$n + 1$`, String.raw`$\dim(P_2) = 3$`],
          [String.raw`$M_{m\times n}(\mathbb{R})$`, String.raw`$[a_{ij}]_{m\times n}$`, String.raw`$m \cdot n$`, String.raw`$\dim(M_{2\times 3}) = 6$`],
        ],
        caption: String.raw`Informally, dimension counts how many independent real numbers you are free to choose when writing a generic element.`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: String.raw`Classic Exam Trap: Do Not Forget $+1$ in $P_n$`,
        body: [
          String.raw`One of the most common mistakes is writing $\dim(P_n(\mathbb{R})) = n$. Remember that the constant polynomial $1 = x^0$ is also part of the standard basis $\{1, x, x^2, \dots, x^n\}$, which contains $n + 1$ elements. For example, $a_0 + a_1 x + a_2 x^2 \in P_2(\mathbb{R})$ has $3$ coefficients, so $\dim(P_2(\mathbb{R})) = 3$.`,
        ],
      },
      {
        type: 'heading',
        text: 'The Half-Work Shortcut and Subspace Dimension',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: String.raw`Counting Shortcuts When $\dim(V) = n$`,
        body: [
          String.raw`1. Any set with fewer than $n$ vectors cannot span $V$.`,
          String.raw`2. Any set with more than $n$ vectors cannot be linearly independent.`,
          String.raw`3. Half-work shortcut: if a set $S$ has exact size $n$, you do not have to check both basis conditions. Proving either linear independence alone or spanning alone automatically guarantees the other.`,
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Subspace Dimension Inequality',
        body: [
          String.raw`If $W$ is a subspace of a finite-dimensional vector space $V$, then $W$ is also finite-dimensional and $\dim(W) \le \dim(V)$. Moreover, $\dim(W) = \dim(V)$ if and only if $W = V$.`,
        ],
      },
      {
        type: 'heading',
        text: String.raw`Dimension of a Homogeneous Solution Space`,
      },
      {
        type: 'paragraph',
        text: String.raw`The solution set of an $m \times n$ homogeneous system $A\mathbf{x} = \mathbf{0}$ is always a subspace of $\mathbb{R}^n$. After reducing $A$ to RREF, every pivot variable is fixed uniquely by the non-pivot (free) variables. Setting one free variable equal to $1$ and the others to $0$ produces one linearly independent solution vector for each free variable, so the free variable count gives the exact dimension of the solution space.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Solution-Space Dimension (Nullity)',
        body: [
          String.raw`For a homogeneous system $A\mathbf{x} = \mathbf{0}$ with $m$ equations and $n$ unknowns, the dimension of the solution space (nullity) equals the number of unknowns minus the rank of $A$:`,
        ],
        latex: String.raw`\dim(\text{Solution Space}) = n - \operatorname{rank}(A) = \text{number of free variables}`,
      },
      {
        type: 'list',
        ordered: true,
        items: [
          String.raw`Row-reduce the coefficient matrix $A$ of $A\mathbf{x} = \mathbf{0}$ to RREF (the right-hand column stays zero, so reducing $A$ alone suffices).`,
          String.raw`Count the pivots ($\operatorname{rank}(A)$) and compute the dimension immediately via $n - \operatorname{rank}(A)$.`,
          String.raw`Assign a parameter ($s, t, \dots$) to each non-pivot column and solve for the pivot variables in terms of those parameters.`,
          String.raw`Split the general solution by parameter as $s\mathbf{v}_1 + t\mathbf{v}_2 + \cdots$; the resulting set $\{\mathbf{v}_1, \mathbf{v}_2, \dots\}$ is a basis for the solution space.`,
        ],
      },
      {
        type: 'callout',
        kind: 'note',
        title: String.raw`Geometric Meaning in $\mathbb{R}^3$`,
        body: [
          String.raw`For a homogeneous system in $n = 3$ unknowns, $\operatorname{rank}(A)$ determines the shape of the solution space directly: rank $3$ gives dimension $0$ (just the origin), rank $2$ gives dimension $1$ (a line through the origin), rank $1$ gives dimension $2$ (a plane through the origin), and rank $0$ gives dimension $3$ (all of $\mathbb{R}^3$).`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch4-t6-ex-01',
        title: String.raw`Basis and Dimension for a $3 \times 3$ Homogeneous System`,
        problem: String.raw`Find a basis and the dimension of the solution space of $$\begin{cases} 3x_1 + x_2 - x_3 = 0 \\ 2x_1 + 2x_2 + 2x_3 = 0 \\ x_1 - x_3 = 0 \end{cases}$$`,
        steps: [
          String.raw`Write the coefficient matrix and swap $R_1 \leftrightarrow R_3$ to place a leading $1$ on top: $A = \begin{bmatrix} 3 & 1 & -1 \\ 2 & 2 & 2 \\ 1 & 0 & -1 \end{bmatrix} \sim \begin{bmatrix} 1 & 0 & -1 \\ 2 & 2 & 2 \\ 3 & 1 & -1 \end{bmatrix}$.`,
          String.raw`Apply $R_2 - 2R_1 \to R_2$ and $R_3 - 3R_1 \to R_3$: $\begin{bmatrix} 1 & 0 & -1 \\ 0 & 2 & 4 \\ 0 & 1 & 2 \end{bmatrix}$.`,
          String.raw`Apply $\frac{1}{2}R_2 \to R_2$ followed by $R_3 - R_2 \to R_3$ to reach RREF: $\begin{bmatrix} 1 & 0 & -1 \\ 0 & 1 & 2 \\ 0 & 0 & 0 \end{bmatrix}$.`,
          String.raw`Pivots sit in columns 1 and 2 ($\operatorname{rank}(A) = 2$). With $n = 3$, the solution space has dimension $3 - 2 = 1$ (one free variable: $x_3$).`,
          String.raw`Setting $x_3 = k \in \mathbb{R}$ gives $x_1 = k$ and $x_2 = -2k$, so $(x_1, x_2, x_3) = k(1, -2, 1)$.`,
          String.raw`Check: $(1, -2, 1)$ satisfies all three equations: $3 - 2 - 1 = 0$, $2 - 4 + 2 = 0$, and $1 - 1 = 0$. One nonzero vector is automatically linearly independent, so it forms a basis.`,
        ],
        finalAnswer: String.raw`Basis: $\{(1, -2, 1)\}$, dimension: $1$ (a line through the origin).`,
      },
      {
        id: 'ch4-t6-ex-02',
        title: String.raw`Homogeneous System with Two Free Variables ($n = 4$)`,
        problem: String.raw`Find a basis and the dimension of the solution space of $$\begin{cases} x_1 + x_2 - x_3 + 2x_4 = 0 \\ 2x_1 + 2x_2 - x_3 + 5x_4 = 0 \end{cases}$$`,
        steps: [
          String.raw`Reduce $A = \begin{bmatrix} 1 & 1 & -1 & 2 \\ 2 & 2 & -1 & 5 \end{bmatrix}$ via $R_2 - 2R_1 \to R_2$: $\begin{bmatrix} 1 & 1 & -1 & 2 \\ 0 & 0 & 1 & 1 \end{bmatrix}$.`,
          String.raw`Clear above the second pivot via $R_1 + R_2 \to R_1$: $\begin{bmatrix} 1 & 1 & 0 & 3 \\ 0 & 0 & 1 & 1 \end{bmatrix}$.`,
          String.raw`Pivots sit in columns 1 and 3, so $\operatorname{rank}(A) = 2$. With $n = 4$, dimension is $n - \operatorname{rank}(A) = 4 - 2 = 2$.`,
          String.raw`Assign parameters $x_2 = s$ and $x_4 = t$ to the free variables; the RREF rows yield $x_1 = -s - 3t$ and $x_3 = -t$.`,
          String.raw`Split by parameter: $(x_1, x_2, x_3, x_4) = (-s - 3t,\; s,\; -t,\; t) = s(-1, 1, 0, 0) + t(-3, 0, -1, 1)$.`,
          String.raw`Check: $(-1, 1, 0, 0)$ gives $-1+1=0$ and $-2+2=0$; $(-3, 0, -1, 1)$ gives $-3+1+2=0$ and $-6+1+5=0$. They are clearly not scalar multiples of each other (entries 2 and 4), so they form a basis.`,
        ],
        finalAnswer: String.raw`Basis: $\{(-1, 1, 0, 0),\; (-3, 0, -1, 1)\}$, dimension: $2$.`,
      },
      {
        id: 'ch4-t6-ex-03',
        title: String.raw`Dimension of a Constrained Polynomial Subspace`,
        problem: String.raw`Find a basis and the dimension of $W = \{p(x) \in P_3(\mathbb{R}) \mid p(0) = 0 \text{ and } p(1) = 0\}$.`,
        steps: [
          String.raw`Write a generic polynomial in $P_3(\mathbb{R})$ as $p(x) = a_0 + a_1 x + a_2 x^2 + a_3 x^3$ ($\dim(P_3) = 4$).`,
          String.raw`The condition $p(0) = 0$ immediately gives $a_0 = 0$. The condition $p(1) = 0$ gives $a_1 + a_2 + a_3 = 0 \implies a_1 = -a_2 - a_3$.`,
          String.raw`Substitute back and factor out the free parameters $a_2, a_3$: $p(x) = (-a_2 - a_3)x + a_2 x^2 + a_3 x^3 = a_2(x^2 - x) + a_3(x^3 - x)$.`,
          String.raw`Thus $B = \{x^2 - x,\; x^3 - x\}$ spans $W$. Setting $a_2(x^2 - x) + a_3(x^3 - x) = 0$ and reading the $x^2$ and $x^3$ coefficients gives $a_2 = 0$ and $a_3 = 0$, so $B$ is linearly independent.`,
          String.raw`Because $B$ has two elements, $\dim(W) = 2$ (as expected: $2$ independent linear constraints in a $4$-dimensional space leave dimension $4 - 2 = 2$).`,
        ],
        finalAnswer: String.raw`Basis: $\{x^2 - x,\; x^3 - x\}$, $\dim(W) = 2$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch4-t6-try-01',
        difficulty: 'Temel',
        prompt: String.raw`What are the dimensions of $M_{2\times 3}(\mathbb{R})$ and $P_4(\mathbb{R})$? Find their sum.`,
        steps: [
          String.raw`Using $\dim(M_{m\times n}(\mathbb{R})) = m \cdot n$, we get $\dim(M_{2\times 3}(\mathbb{R})) = 2 \cdot 3 = 6$.`,
          String.raw`Using $\dim(P_n(\mathbb{R})) = n + 1$ (including $1 = x^0$), we get $\dim(P_4(\mathbb{R})) = 4 + 1 = 5$.`,
          String.raw`Sum: $6 + 5 = 11$.`,
        ],
        answer: String.raw`$\dim(M_{2\times 3}) = 6$, $\dim(P_4) = 5$; sum is $11$.`,
      },
      {
        id: 'ch4-t6-try-02',
        difficulty: 'Orta',
        prompt: String.raw`Find a basis and the dimension of $W = \{A \in M_{2\times 2}(\mathbb{R}) \mid \operatorname{tr}(A) = 0\}$ (trace-zero $2 \times 2$ matrices).`,
        hint: String.raw`Use $a + d = 0 \implies d = -a$ and separate the matrix by the parameters $a, b, c$.`,
        steps: [
          String.raw`For $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$, $\operatorname{tr}(A) = a + d = 0$ forces $d = -a$.`,
          String.raw`Separate parameters: $A = a\begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix} + b\begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix} + c\begin{bmatrix} 0 & 0 \\ 1 & 0 \end{bmatrix}$. These three matrices span $W$.`,
          String.raw`Setting the combination equal to $0_{2\times 2}$ yields $\begin{bmatrix} a & b \\ c & -a \end{bmatrix} = 0_{2\times 2} \implies a = b = c = 0$, so they are linearly independent and $\dim(W) = 3$.`,
        ],
        answer: String.raw`Basis: $\left\{\begin{bmatrix}1&0\\0&-1\end{bmatrix}, \begin{bmatrix}0&1\\0&0\end{bmatrix}, \begin{bmatrix}0&0\\1&0\end{bmatrix}\right\}$, $\dim(W) = 3$.`,
      },
      {
        id: 'ch4-t6-try-03',
        difficulty: 'Orta',
        prompt: String.raw`Find a basis and the dimension of the solution space of $x_1 - 2x_2 + 3x_3 = 0$ in $\mathbb{R}^3$.`,
        steps: [
          String.raw`The coefficient matrix $A = \begin{bmatrix} 1 & -2 & 3 \end{bmatrix}$ has $\operatorname{rank}(A) = 1$. With $n = 3$, the dimension is $3 - 1 = 2$.`,
          String.raw`Set free variables $x_2 = s$ and $x_3 = t$, giving $x_1 = 2s - 3t$.`,
          String.raw`Write $(x_1, x_2, x_3) = s(2, 1, 0) + t(-3, 0, 1)$. These two vectors are not scalar multiples of each other, so they form a basis.`,
        ],
        answer: String.raw`Basis: $\{(2, 1, 0),\; (-3, 0, 1)\}$, dimension: $2$ (a plane through the origin).`,
      },
    ],
  },
];
