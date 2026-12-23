import type { TopicContent } from '../../../types/curriculum';

export const CH02_TOPICS_EN: TopicContent[] = [
  {
    id: 'ch2-t1',
    chapterId: 'ch2',
    number: '2.1',
    title: 'Linear Equations',
    shortSummary: 'Distinguishing linear from nonlinear equations, solution sets, and parameters.',
    pdfPages: 'PDF pp. 34–35',
    blocks: [
      {
        type: 'callout',
        kind: 'definition',
        title: 'Linear Equation',
        body: [
          'An equation that can be written in the form below—where $x_1, \\dots, x_n$ are unknowns and $a_1, \\dots, a_n, b$ are real constants—is called a **linear equation**:',
        ],
        latex: String.raw`a_1 x_1 + a_2 x_2 + \cdots + a_n x_n = b`,
      },
      {
        type: 'paragraph',
        text: 'Every variable must appear to the first power only; products of variables ($x_1 x_2$), roots ($\\sqrt{x}$), reciprocals ($1/x$), or trigonometric/exponential/logarithmic functions of variables ($\\sin x, e^x, \\ln x$) make an equation nonlinear.',
      },
      {
        type: 'callout',
        kind: 'property',
        title: 'Solution Set and Parametric Form',
        body: [
          'An ordered $n$-tuple $(s_1, \\dots, s_n)$ satisfying the equation is a **solution**, and the collection of all solutions is the **solution set**. For example, setting $y = t \\in \\mathbb{R}$ in $x + 2y = 6$ gives $\\{(6 - 2t, t) \\mid t \\in \\mathbb{R}\\}$.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t1-ex-01',
        title: 'Identifying Linear Equations',
        problem: String.raw`Determine whether each equation is linear: (a) $3x - \sqrt{5}y + \pi z = 4$, (b) $2x + xy - z = 1$, (c) $x_1 - 2x_2 = \sin(30^\circ)$.`,
        steps: [
          '(a) Coefficients ($3, -\\sqrt{5}, \\pi$) are real constants and all unknowns are degree $1$. **Linear.**',
          '(b) Contains the product $xy$ of two unknowns. **Nonlinear.**',
          '(c) $\\sin(30^\\circ) = \\frac{1}{2}$ is a constant, not a function of an unknown. **Linear.**',
        ],
        finalAnswer: '(a) and (c) are linear; (b) is nonlinear.',
      },
    ],
    tryIt: [
      {
        id: 'ch2-t1-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Write the solution set of $2x - y + 3z = 6$ using free parameters $y = s$ and $z = t$ ($s, t \in \mathbb{R}$).`,
        steps: [
          '$2x = 6 + y - 3z = 6 + s - 3t$.',
          'Divide by $2$: $x = 3 + \\frac{1}{2}s - \\frac{3}{2}t$.',
        ],
        answer: String.raw`$\left\{\left(3 + \frac{1}{2}s - \frac{3}{2}t,\; s,\; t\right) \;\middle|\; s, t \in \mathbb{R}\right\}$.`,
      },
    ],
  },
  {
    id: 'ch2-t2',
    chapterId: 'ch2',
    number: '2.2',
    title: 'Linear Systems and Geometric Interpretation',
    shortSummary: 'Consistent vs. inconsistent systems; unique, infinite, and no-solution cases.',
    pdfPages: 'PDF pp. 35–39',
    blocks: [
      {
        type: 'paragraph',
        text: 'A collection of $m$ linear equations in the same $n$ unknowns is an $m \\times n$ **system of linear equations**, written in matrix form as $A\\mathbf{x} = \\mathbf{b}$.',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Three Possible Solution Cases',
        body: [
          'Every linear system has **exactly one** of the following three outcomes:',
          '1. **Unique solution (Consistent):** Two lines in $\\mathbb{R}^2$ intersect at a single point.',
          '2. **Infinitely many solutions (Consistent):** Two lines in $\\mathbb{R}^2$ coincide.',
          '3. **No solution (Inconsistent):** Two lines in $\\mathbb{R}^2$ are parallel and distinct.',
        ],
      },
      {
        type: 'table',
        headers: ['Two Lines: $a_1x+b_1y=c_1$, $a_2x+b_2y=c_2$', 'Coefficient Ratio Condition', 'Number of Solutions'],
        rows: [
          ['Intersecting lines', '$\\frac{a_1}{a_2} \\ne \\frac{b_1}{b_2}$', 'Unique solution'],
          ['Coincident lines', '$\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}$', 'Infinitely many'],
          ['Parallel lines', '$\\frac{a_1}{a_2} = \\frac{b_1}{b_2} \\ne \\frac{c_1}{c_2}$', 'No solution'],
        ],
        caption: 'Quick geometric check when denominators are nonzero.',
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t2-ex-01',
        title: 'Classifying Solutions Using Parameters',
        problem: String.raw`$$\begin{cases} 2x + ky = 4 \\ 4x + 6y = m \end{cases}$$ Find conditions on $k$ and $m$ so that the system has (a) a unique solution, (b) infinitely many solutions, (c) no solution.`,
        steps: [
          'The ratio of $x$-coefficients is $\\frac{2}{4} = \\frac{1}{2}$.',
          '(a) Unique solution: $\\frac{k}{6} \\ne \\frac{1}{2} \\Rightarrow k \\ne 3$ ($m$ arbitrary).',
          '(b) Infinitely many solutions: $\\frac{k}{6} = \\frac{4}{m} = \\frac{1}{2} \\Rightarrow k = 3$ and $m = 8$.',
          '(c) No solution: $k = 3$ and $m \\ne 8$.',
        ],
        finalAnswer: '(a) $k \\ne 3$; (b) $k=3, m=8$; (c) $k=3, m \\ne 8$.',
      },
    ],
    tryIt: [
      {
        id: 'ch2-t2-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Give the geometric interpretation and solution set of $$\begin{cases} 3x - y = 5 \\ -6x + 2y = -10. \end{cases}$$`,
        steps: [
          'The second equation is $-2$ times the first, so the two lines **coincide**.',
          'The system is consistent with infinitely many solutions: $y = 3x - 5$.',
        ],
        answer: 'Coincident lines; infinitely many solutions $\\{(t, 3t-5) \\mid t \\in \\mathbb{R}\\}$.',
      },
    ],
  },
  {
    id: 'ch2-t3',
    chapterId: 'ch2',
    number: '2.3',
    title: 'Augmented Matrices, Row Operations, and RREF',
    shortSummary: 'Matrix representation, three elementary row operations, row equivalence, and RREF.',
    pdfPages: 'PDF pp. 39–43',
    blocks: [
      {
        type: 'paragraph',
        text: 'Combining the coefficient matrix $A$ and the right-hand side vector $\\mathbf{b}$ side by side produces the **augmented matrix** $[A \\mid \\mathbf{b}]$.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Three Elementary Row Operations',
        body: [
          'Three operations that preserve the solution set of a linear system:',
          '1. Swap two rows ($R_i \\leftrightarrow R_j$).',
          '2. Multiply a row by a nonzero scalar ($kR_i \\to R_i$, $k \\ne 0$).',
          '3. Add a scalar multiple of one row to another row ($kR_i + R_j \\to R_j$).',
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Row Equivalence',
        body: [
          'If $B$ can be obtained from $A$ via a finite sequence of elementary row operations, then $A$ and $B$ are **row equivalent** ($A \\sim B$). If $[A \\mid \\mathbf{b}] \\sim [C \\mid \\mathbf{d}]$, then the corresponding systems have the **exact same solution set**. In particular, $A \\sim C$ implies $A\\mathbf{x}=\\mathbf{0}$ and $C\\mathbf{x}=\\mathbf{0}$ are equivalent.',
        ],
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Row Echelon Form (REF) and Reduced Row Echelon Form (RREF)',
        body: [
          'A matrix satisfying the first **three** conditions is in **row echelon form (REF)**; satisfying **all four** puts it in **reduced row echelon form (RREF)**:',
        ],
        latex: String.raw`\begin{aligned}
1.\ & \text{Any rows consisting entirely of zeros are at the bottom.} \\
2.\ & \text{The first nonzero entry (pivot) in each nonzero row is } 1. \\
3.\ & \text{Each leading } 1 \text{ is strictly to the right of the leading } 1 \text{ above it.} \\
4.\ & \text{Each column containing a leading } 1 \text{ has zeros everywhere else.}
\end{aligned}`,
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t3-ex-01',
        title: 'Reducing an Augmented Matrix to RREF',
        problem: String.raw`$$M = \begin{bmatrix} 1 & 2 & 5 \\ 2 & 5 & 12 \end{bmatrix}$$ Reduce $M$ to RREF using elementary row operations.`,
        steps: [
          String.raw`$-2R_1 + R_2 \to R_2$: $\begin{bmatrix} 1 & 2 & 5 \\ 0 & 1 & 2 \end{bmatrix}$. (Now in REF.)`,
          String.raw`$-2R_2 + R_1 \to R_1$: $\begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 2 \end{bmatrix}$. (Every pivot column now has zeros elsewhere.)`,
        ],
        finalAnswer: String.raw`$\operatorname{RREF}(M) = \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 2 \end{bmatrix}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch2-t3-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Is $$P = \begin{bmatrix} 1 & 3 & 0 \\ 0 & 1 & 2 \\ 0 & 0 & 0 \end{bmatrix}$$ in REF, RREF, or neither? Explain.`,
        steps: [
          'Condition 1: zero row is at the bottom (OK).',
          'Condition 2: leading nonzero entries are $1$ (OK).',
          'Condition 3: row 2 pivot is to the right of row 1 pivot (OK).',
          'Condition 4: column 2 has $3 \\ne 0$ above its pivot, so it is **not in RREF**.',
        ],
        answer: '**In REF, not RREF** (the $3$ in column 2 must be eliminated).',
      },
    ],
  },
  {
    id: 'ch2-t4',
    chapterId: 'ch2',
    number: '2.4',
    title: 'Gaussian and Gauss-Jordan Elimination',
    shortSummary: 'Systematic solution of linear systems via back-substitution and full reduction.',
    pdfPages: 'PDF pp. 44–49',
    blocks: [
      {
        type: 'callout',
        kind: 'definition',
        title: 'Gaussian Elimination',
        body: [
          '1. Form the augmented matrix $[A \\mid \\mathbf{b}]$.',
          '2. Apply row operations to reach **row echelon form (REF)**.',
          '3. Rewrite the resulting upper-triangular system and solve from the bottom up via **back-substitution**.',
        ],
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Gauss-Jordan Elimination',
        body: [
          '1. Form the augmented matrix $[A \\mid \\mathbf{b}]$.',
          '2. Reduce all the way to **reduced row echelon form (RREF)** (zero both below and above pivots).',
          '3. Read off the solution directly without back-substitution.',
        ],
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Spotting Inconsistency and Free Variables',
        body: [
          'A row of the form $[0\\;0\\;\\cdots\\;0 \\mid c]$ with $c \\ne 0$ means the system is **inconsistent (no solution)**. Columns without pivots correspond to **free variables**, yielding infinitely many solutions.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t4-ex-01',
        title: 'Solving a 3×3 System via Gaussian Elimination',
        problem: String.raw`$$\begin{cases} x + y + z = 6 \\ 2x - y + z = 3 \\ x + 2y - z = 2 \end{cases}$$ Solve using Gaussian elimination.`,
        steps: [
          String.raw`Augmented matrix: $\left[\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 2 & -1 & 1 & 3 \\ 1 & 2 & -1 & 2 \end{array}\right]$.`,
          String.raw`$-2R_1 + R_2 \to R_2$ and $-R_1 + R_3 \to R_3$: $\left[\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 0 & -3 & -1 & -9 \\ 0 & 1 & -2 & -4 \end{array}\right]$.`,
          String.raw`$R_2 \leftrightarrow R_3$: $\left[\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 0 & 1 & -2 & -4 \\ 0 & -3 & -1 & -9 \end{array}\right]$.`,
          String.raw`$3R_2 + R_3 \to R_3$: $\left[\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 0 & 1 & -2 & -4 \\ 0 & 0 & -7 & -21 \end{array}\right]$.`,
          'Scaling row 3 by $-\\frac{1}{7}$ gives $z = 3$. Back-substituting: $y - 2(3) = -4 \\Rightarrow y = 2$; $x + 2 + 3 = 6 \\Rightarrow x = 1$.',
        ],
        finalAnswer: '$(x, y, z) = (1, 2, 3)$.',
      },
    ],
    tryIt: [
      {
        id: 'ch2-t4-try-01',
        difficulty: 'Orta',
        prompt: String.raw`Determine the consistency of $$\begin{cases} x - 2y + z = 2 \\ 2x - 3y + 3z = 7 \\ 3x - 5y + 4z = 10. \end{cases}$$`,
        steps: [
          'Apply $-2R_1 + R_2 \\to R_2$ and $-3R_1 + R_3 \\to R_3$:',
          String.raw`$\left[\begin{array}{ccc|c} 1 & -2 & 1 & 2 \\ 0 & 1 & 1 & 3 \\ 0 & 1 & 1 & 4 \end{array}\right]$.`,
          'Applying $-R_2 + R_3 \\to R_3$ leaves $[0\\;0\\;0 \\mid 1]$ (contradiction $0 = 1$).',
        ],
        answer: 'The system is **inconsistent**; the solution set is $\\varnothing$.',
      },
    ],
  },
  {
    id: 'ch2-t5',
    chapterId: 'ch2',
    number: '2.5',
    title: 'Homogeneous Linear Systems',
    shortSummary: 'Trivial vs. nontrivial solutions; guarantee when unknowns exceed equations.',
    pdfPages: 'PDF pp. 49–52',
    blocks: [
      {
        type: 'callout',
        kind: 'definition',
        title: 'Homogeneous System',
        body: [
          'A system $A\\mathbf{x} = \\mathbf{0}$ where every right-hand side is zero is **homogeneous**. Every homogeneous system has at least the **trivial solution** $\\mathbf{x} = \\mathbf{0}$, so it is **never inconsistent**.',
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Guarantee of Nontrivial Solutions',
        body: [
          'If a homogeneous system has **more unknowns than equations** ($n > m$), it necessarily has infinitely many (nontrivial) solutions.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t5-ex-01',
        title: 'Solving a Homogeneous System with Infinite Solutions',
        problem: String.raw`$$\begin{cases} x_1 + 2x_2 - x_3 = 0 \\ 2x_1 + 3x_2 + x_3 = 0 \end{cases}$$ Find the general solution.`,
        steps: [
          'Since unknowns ($3$) exceed equations ($2$), nontrivial solutions are guaranteed.',
          String.raw`$-2R_1 + R_2 \to R_2$: $\left[\begin{array}{ccc|c} 1 & 2 & -1 & 0 \\ 0 & -1 & 3 & 0 \end{array}\right]$.`,
          String.raw`$-R_2 \to R_2$ gives $\left[\begin{array}{ccc|c} 1 & 2 & -1 & 0 \\ 0 & 1 & -3 & 0 \end{array}\right]$, then $-2R_2 + R_1 \to R_1$ gives $\left[\begin{array}{ccc|c} 1 & 0 & 5 & 0 \\ 0 & 1 & -3 & 0 \end{array}\right]$.`,
          'Setting $x_3 = t \\in \\mathbb{R}$ gives $x_1 = -5t$ and $x_2 = 3t$.',
        ],
        finalAnswer: String.raw`$\mathbf{x} = t(-5, 3, 1)$, $t \in \mathbb{R}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch2-t5-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Does $$\begin{cases} 3x - y = 0 \\ 2x + 5y = 0 \end{cases}$$ have only the trivial solution or infinitely many solutions?`,
        steps: [
          'The two equations are not proportional ($3 \\cdot 5 - (-1)\\cdot 2 = 17 \\ne 0$).',
          'Thus the two lines intersect only at the origin.',
        ],
        answer: 'Only the trivial solution: $(x, y) = (0, 0)$.',
      },
    ],
  },
  {
    id: 'ch2-t6',
    chapterId: 'ch2',
    number: '2.6',
    title: 'Elementary Matrices and Matrix Inverses',
    shortSummary: 'Encoding row operations as matrices and finding A⁻¹ via Gauss-Jordan.',
    pdfPages: 'PDF pp. 52–59',
    blocks: [
      {
        type: 'callout',
        kind: 'definition',
        title: 'Elementary Matrix',
        body: [
          'A matrix obtained by applying **exactly one** elementary row operation to the identity matrix $I_n$ is called an **elementary matrix**.',
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Action and Inverses of Elementary Matrices',
        body: [
          'Multiplying $A$ on the left by an elementary matrix $E$ ($EA$) performs the same row operation on $A$ that produced $E$ from $I_n$. Every elementary matrix is invertible, and its inverse is an elementary matrix of the same type that reverses the operation.',
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Equivalent Conditions for Invertibility',
        body: [
          'For an $n \\times n$ square matrix $A$, the following statements are equivalent:',
          '1. $A$ is invertible (regular).',
          '2. $A$ is row equivalent to $I_n$ ($\\operatorname{RREF}(A) = I_n$).',
          '3. $A$ can be written as a product of elementary matrices.',
          '4. $A\\mathbf{x} = \\mathbf{0}$ has only the trivial solution.',
        ],
      },
      {
        type: 'callout',
        kind: 'property',
        title: 'Finding A⁻¹ via Gauss-Jordan',
        body: [
          'Form $[A \\mid I_n]$ and apply row operations until the left half becomes $I_n$; the right half becomes $A^{-1}$: $[A \\mid I_n] \\sim [I_n \\mid A^{-1}]$. If a zero row appears on the left, $A$ is singular.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t6-ex-01',
        title: 'Finding a 3×3 Inverse via Gauss-Jordan',
        problem: String.raw`$$A = \begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{bmatrix}$$ Compute $A^{-1}$ using $[A \mid I_3]$.`,
        steps: [
          String.raw`$\left[\begin{array}{ccc|ccc} 1 & 1 & 0 & 1 & 0 & 0 \\ 0 & 1 & 1 & 0 & 1 & 0 \\ 0 & 0 & 1 & 0 & 0 & 1 \end{array}\right]$.`,
          String.raw`$-R_3 + R_2 \to R_2$: $\left[\begin{array}{ccc|ccc} 1 & 1 & 0 & 1 & 0 & 0 \\ 0 & 1 & 0 & 0 & 1 & -1 \\ 0 & 0 & 1 & 0 & 0 & 1 \end{array}\right]$.`,
          String.raw`$-R_2 + R_1 \to R_1$: $\left[\begin{array}{ccc|ccc} 1 & 0 & 0 & 1 & -1 & 1 \\ 0 & 1 & 0 & 0 & 1 & -1 \\ 0 & 0 & 1 & 0 & 0 & 1 \end{array}\right]$.`,
        ],
        finalAnswer: String.raw`$A^{-1} = \begin{bmatrix} 1 & -1 & 1 \\ 0 & 1 & -1 \\ 0 & 0 & 1 \end{bmatrix}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch2-t6-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Describe the row operation encoded by $$E = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ -4 & 0 & 1 \end{bmatrix}$$ and write $E^{-1}$.`,
        steps: [
          '$E$ is obtained from $I_3$ by $-4R_1 + R_3 \\to R_3$.',
          String.raw`The inverse operation is $4R_1 + R_3 \to R_3$, so $E^{-1} = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 4 & 0 & 1 \end{bmatrix}$.`,
        ],
        answer: String.raw`Adds $-4$ times row 1 to row 3; $E^{-1} = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 4 & 0 & 1 \end{bmatrix}$.`,
      },
    ],
  },
  {
    id: 'ch2-t7',
    chapterId: 'ch2',
    number: '2.7',
    title: 'Solving Systems Using Matrix Inverses',
    shortSummary: 'Solving Ax = b via x = A⁻¹b for invertible square systems.',
    pdfPages: 'PDF pp. 60–61',
    blocks: [
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Unique Solution Formula',
        body: [
          'If $A$ is an invertible $n \\times n$ matrix, then for every $\\mathbf{b} \\in \\mathbb{R}^n$, the system $A\\mathbf{x} = \\mathbf{b}$ has a **unique solution**:',
        ],
        latex: String.raw`A\mathbf{x} = \mathbf{b} \implies \mathbf{x} = A^{-1}\mathbf{b}`,
      },
      {
        type: 'paragraph',
        text: 'This is especially efficient when solving multiple systems sharing the **same coefficient matrix $A$** with different right-hand sides $\\mathbf{b}_1, \\mathbf{b}_2, \\dots$, because $A^{-1}$ only needs to be computed once.',
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t7-ex-01',
        title: 'Solving a 2×2 System with A⁻¹',
        problem: String.raw`$$\begin{cases} 5x + 3y = 11 \\ 3x + 2y = 7 \end{cases}$$ Solve using $A^{-1}$.`,
        steps: [
          String.raw`$A = \begin{bmatrix} 5 & 3 \\ 3 & 2 \end{bmatrix}$, $\mathbf{b} = \begin{bmatrix} 11 \\ 7 \end{bmatrix}$.`,
          String.raw`$ad - bc = 10 - 9 = 1 \Rightarrow A^{-1} = \begin{bmatrix} 2 & -3 \\ -3 & 5 \end{bmatrix}$.`,
          String.raw`$\mathbf{x} = A^{-1}\mathbf{b} = \begin{bmatrix} 2(11) - 3(7) \\ -3(11) + 5(7) \end{bmatrix} = \begin{bmatrix} 22 - 21 \\ -33 + 35 \end{bmatrix} = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$.`,
        ],
        finalAnswer: '$(x, y) = (1, 2)$.',
      },
    ],
    tryIt: [
      {
        id: 'ch2-t7-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Using the same method, solve $\begin{cases} 4x - y = 5 \\ -3x + y = -3 \end{cases}$.`,
        steps: [
          String.raw`$A = \begin{bmatrix} 4 & -1 \\ -3 & 1 \end{bmatrix}$, $ad - bc = 4 - 3 = 1$.`,
          String.raw`$A^{-1} = \begin{bmatrix} 1 & 1 \\ 3 & 4 \end{bmatrix}$.`,
          String.raw`$\mathbf{x} = \begin{bmatrix} 1 & 1 \\ 3 & 4 \end{bmatrix}\begin{bmatrix} 5 \\ -3 \end{bmatrix} = \begin{bmatrix} 2 \\ 3 \end{bmatrix}$.`,
        ],
        answer: '$(x, y) = (2, 3)$.',
      },
    ],
  },
  {
    id: 'ch2-t8',
    chapterId: 'ch2',
    number: '2.8',
    title: 'LU Factorization Method',
    shortSummary: 'Factoring A = LU, constructing L and U, and solving systems in two stages.',
    pdfPages: 'PDF pp. 62–73',
    blocks: [
      {
        type: 'paragraph',
        text: 'Placed after the Chapter 2 summary (p. 61) in the source PDF, LU factorization is a standard numerical method especially effective for solving large systems or multiple right-hand sides with the same matrix $A$.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'LU Factorization',
        body: [
          'A square matrix $A$ has an **LU factorization** if it can be written as $A = LU$, where $L$ is a **lower triangular matrix** and $U$ is an **upper triangular matrix**. In the standard (Doolittle) convention, all diagonal entries of $L$ equal $1$.',
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Existence Condition for A = LU',
        body: [
          'If a square matrix $A$ can be reduced to an upper triangular row-echelon matrix $U$ **without swapping any two rows (no row interchanges)**—using only operations $R_j - m_{ji} R_i \\to R_j$—then $A = LU$ exists.',
          'Here $L$ is the unit lower triangular matrix whose subdiagonal entry $l_{ji}$ equals the multiplier $m_{ji}$.',
        ],
      },
      {
        type: 'callout',
        kind: 'correction',
        title: 'Source PDF Clarification (p. 62)',
        body: [
          'The theorem on page 62 of the source notes phrases the condition ambiguously as "without changing any row" (also duplicating a word). The precise mathematical requirement is **"without swapping any two rows (no row interchanges)"**. When row swaps are needed, one uses $PA = LU$ (permuted LU factorization).',
        ],
      },
      {
        type: 'callout',
        kind: 'property',
        title: 'Two-Stage Solution Algorithm',
        body: [
          'From $LU\\mathbf{x} = \\mathbf{b}$, set $\\mathbf{y} = U\\mathbf{x}$:',
          '1. **Forward substitution:** Solve the lower triangular system $L\\mathbf{y} = \\mathbf{b}$ for $\\mathbf{y}$.',
          '2. **Back substitution:** Solve the upper triangular system $U\\mathbf{x} = \\mathbf{y}$ for $\\mathbf{x}$.',
          '**Uniqueness note:** A general $A = LU$ factorization is **not unique** (any invertible diagonal scaling $D$ gives $A = (LD)(D^{-1}U)$). Fixing the diagonal of $L$ to all $1$s (Doolittle) or the diagonal of $U$ to all $1$s (Crout) makes the factorization **unique** when it exists.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t8-ex-01',
        title: 'LU Factorization and Two-Stage Solve',
        problem: String.raw`$$A = \begin{bmatrix} 2 & 1 \\ 6 & 5 \end{bmatrix}, \quad \mathbf{b} = \begin{bmatrix} 4 \\ 16 \end{bmatrix}$$ Find $A = LU$ and solve $A\mathbf{x} = \mathbf{b}$ in two stages.`,
        steps: [
          String.raw`Eliminate $6$ via $R_2 - 3R_1 \to R_2$ ($m_{21} = 3$): $U = \begin{bmatrix} 2 & 1 \\ 0 & 2 \end{bmatrix}$.`,
          String.raw`Place $m_{21} = 3$ in entry $(2,1)$ of $L$: $L = \begin{bmatrix} 1 & 0 \\ 3 & 1 \end{bmatrix}$. Check: $LU = \begin{bmatrix} 2 & 1 \\ 6 & 5 \end{bmatrix} = A$.`,
          'Stage 1 ($L\\mathbf{y} = \\mathbf{b}$): $y_1 = 4$, $3y_1 + y_2 = 16 \\Rightarrow y_2 = 4$.',
          'Stage 2 ($U\\mathbf{x} = \\mathbf{y}$): $2x_2 = 4 \\Rightarrow x_2 = 2$; $2x_1 + 2 = 4 \\Rightarrow x_1 = 1$.',
        ],
        finalAnswer: String.raw`$L = \begin{bmatrix} 1 & 0 \\ 3 & 1 \end{bmatrix}$, $U = \begin{bmatrix} 2 & 1 \\ 0 & 2 \end{bmatrix}$, $\mathbf{x} = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch2-t8-try-01',
        difficulty: 'İleri',
        prompt: String.raw`Find the $A = LU$ factorization (with unit diagonal $L$) of $$A = \begin{bmatrix} 1 & 2 & 1 \\ 2 & 5 & 0 \\ -1 & 0 & 4 \end{bmatrix}.$$`,
        steps: [
          String.raw`$R_2 - 2R_1 \to R_2$ ($m_{21} = 2$) and $R_3 - (-1)R_1 \to R_3$ ($m_{31} = -1$): $\begin{bmatrix} 1 & 2 & 1 \\ 0 & 1 & -2 \\ 0 & 2 & 5 \end{bmatrix}$.`,
          String.raw`$R_3 - 2R_2 \to R_3$ ($m_{32} = 2$): $U = \begin{bmatrix} 1 & 2 & 1 \\ 0 & 1 & -2 \\ 0 & 0 & 9 \end{bmatrix}$.`,
          String.raw`$L = \begin{bmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ -1 & 2 & 1 \end{bmatrix}$.`,
        ],
        answer: String.raw`$L = \begin{bmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ -1 & 2 & 1 \end{bmatrix}$, $U = \begin{bmatrix} 1 & 2 & 1 \\ 0 & 1 & -2 \\ 0 & 0 & 9 \end{bmatrix}$.`,
      },
    ],
  },
];
