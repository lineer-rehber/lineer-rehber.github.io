import type { TopicContent } from '../../../types/curriculum';

export const CH02B_TOPICS_EN: TopicContent[] = [
  {
    id: 'ch2-t5',
    chapterId: 'ch2',
    number: '2.5',
    title: 'Homogeneous Linear Systems',
    shortSummary: 'Trivial vs. nontrivial solutions; guarantee when unknowns exceed equations.',
    pdfPages: 'PDF pp. 49–52',
    blocks: [
      {
        type: 'paragraph',
        text: String.raw`In the systems we have studied so far, the right-hand constants could be any numbers, so lines or planes could miss each other completely and produce an inconsistent system. Setting every right-hand constant to zero changes the picture completely: every equation automatically passes through the origin. Because the zero point satisfies all equations simultaneously, this family earns a special name and an unbeatable existence guarantee.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Homogeneous System, Trivial and Nontrivial Solutions',
        body: [
          String.raw`For an $m \times n$ coefficient matrix $A$, a linear system of the form $A\mathbf{x} = \mathbf{0}$ whose right-hand constants are all zero is called a homogeneous linear system.`,
          String.raw`Substituting $x_1 = x_2 = \dots = x_n = 0$ ($\mathbf{x} = \mathbf{0}$) gives $a_{i1}(0) + \dots + a_{in}(0) = 0$ in every row; this always-present solution is the trivial solution. Any solution with at least one nonzero component is called a nontrivial solution.`,
        ],
        latex: String.raw`A\mathbf{x} = \mathbf{0} \quad \Longleftrightarrow \quad \begin{cases} a_{11}x_1 + a_{12}x_2 + \cdots + a_{1n}x_n = 0 \\ a_{21}x_1 + a_{22}x_2 + \cdots + a_{2n}x_n = 0 \\ \vdots \\ a_{m1}x_1 + a_{m2}x_2 + \cdots + a_{mn}x_n = 0 \end{cases}`,
      },
      {
        type: 'paragraph',
        text: String.raw`Two immediate consequences follow. First, a homogeneous system can never be inconsistent because the origin is always inside its solution set. Second, the rightmost column of the augmented matrix $[A \mid \mathbf{0}]$ consists purely of zeros, and none of the elementary row operations (swapping rows, scaling by a nonzero constant, adding a multiple of one row to another) can turn zeros into a nonzero number. Thus you can simply row-reduce the coefficient matrix $A$ by itself without carrying the trailing zero column.`,
      },
      {
        type: 'heading',
        text: 'Only Two Possible Outcomes and Superposition',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Two-Outcome Theorem',
        body: [
          String.raw`A homogeneous linear system has only two possibilities: either it has only the trivial solution ($\{\mathbf{0}\}$), or it has infinitely many nontrivial solutions in addition to the trivial one.`,
          String.raw`Why? Suppose $\mathbf{u} \ne \mathbf{0}$ solves $A\mathbf{u} = \mathbf{0}$. Then for every scalar $c \in \mathbb{R}$, we have $A(c\mathbf{u}) = c(A\mathbf{u}) = c\mathbf{0} = \mathbf{0}$. That means every scalar multiple of a single nonzero solution is also a solution, immediately producing infinitely many solutions. Likewise, if $\mathbf{u}$ and $\mathbf{v}$ are solutions, their sum $\mathbf{u} + \mathbf{v}$ is also a solution.`,
        ],
      },
      {
        type: 'formula',
        latex: String.raw`A\mathbf{u} = \mathbf{0},\; A\mathbf{v} = \mathbf{0} \;\Longrightarrow\; A(c_1\mathbf{u} + c_2\mathbf{v}) = c_1 A\mathbf{u} + c_2 A\mathbf{v} = \mathbf{0}`,
        caption: String.raw`Any linear combination of two solutions is again a solution, so the solution set forms a flat structure passing through the origin.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Guarantee When Unknowns Exceed Equations (m < n)',
        body: [
          String.raw`If a homogeneous system of $m$ equations in $n$ unknowns satisfies $m < n$ (more unknowns than equations), then it necessarily has infinitely many nontrivial solutions.`,
          String.raw`The proof is pure pivot counting: $A$ has only $m$ rows, and each row can hold at most one pivot, so the total number of pivots $r$ satisfies $r \le m$. Because there are $n$ variable columns and $m < n$, at least $n - r \ge n - m \ge 1$ columns lack a pivot. Each non-pivot column yields a free parameter $t \in \mathbb{R}$, which automatically generates infinitely many nonzero solutions.`,
        ],
      },
      {
        type: 'heading',
        text: 'Geometric Meaning and Number of Free Variables',
      },
      {
        type: 'table',
        headers: ['Free Variables ($n - r$)', 'Geometric Shape', 'Example Solution Set'],
        rows: [
          ['$0$ (pivot in every column)', 'Only the origin point', String.raw`$\{(0, 0)\}$`],
          ['$1$ free variable', 'A line through the origin', String.raw`$\{t(1, 2) \mid t \in \mathbb{R}\}$`],
          ['$2$ free variables', 'A plane through the origin', String.raw`$\{s(1,0,-1) + t(0,1,2) \mid s,t \in \mathbb{R}\}$`],
        ],
        caption: String.raw`Each additional free variable widens the solution set into a higher-dimensional flat subspace through the origin.`,
      },
      {
        type: 'callout',
        kind: 'note',
        title: String.raw`Link to Nonhomogeneous Systems ($A\mathbf{x} = \mathbf{b}$)`,
        body: [
          String.raw`If $\mathbf{x}_p$ is any particular solution to a consistent system $A\mathbf{x} = \mathbf{b}$ and $\mathbf{x}_h$ solves $A\mathbf{x} = \mathbf{0}$, then $A(\mathbf{x}_p + \mathbf{x}_h) = A\mathbf{x}_p + A\mathbf{x}_h = \mathbf{b} + \mathbf{0} = \mathbf{b}$. In other words, every solution set of a consistent nonhomogeneous system is simply a shifted copy of the homogeneous solution set.`,
        ],
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Workflow for Solving Homogeneous Systems',
        body: [
          String.raw`1. Write down only the coefficient matrix $A$ (the right-hand column always stays $0$).`,
          String.raw`2. Reduce $A$ to RREF using elementary row operations.`,
          String.raw`3. Express each pivot variable in terms of the non-pivot (free) variables.`,
          String.raw`4. Write the solution as a linear combination of parameter vectors and specify that all parameters lie in $\mathbb{R}$.`,
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Do Not Reverse the Theorem',
        body: [
          String.raw`The condition $m < n$ guarantees nontrivial solutions, but the converse is false. Even when $m \ge n$ (as many equations as unknowns, or more), dependent equations can still produce infinitely many solutions. For instance, $x + y = 0$ and $2x + 2y = 0$ has $m = n = 2$, yet $\mathbf{x} = t(-1, 1)$ gives infinitely many solutions.`,
          String.raw`Also remember that this theorem applies only to homogeneous systems: a nonhomogeneous system with $m < n$ can still be inconsistent (for example, $x + y + z = 1$ and $2x + 2y + 2z = 3$).`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t5-ex-01',
        title: 'Infinitely Many Solutions in a 2×3 Homogeneous System',
        problem: String.raw`$$\begin{cases} x_1 + 2x_2 - x_3 = 0 \\ 2x_1 + 3x_2 + x_3 = 0 \end{cases}$$ Find the general solution.`,
        steps: [
          String.raw`Because unknowns ($n = 3$) exceed equations ($m = 2$), pivot counting guarantees at least $3 - 2 = 1$ free variable and hence infinitely many nontrivial solutions.`,
          String.raw`Since the right column stays zero, write just the coefficient matrix: $A = \begin{bmatrix} 1 & 2 & -1 \\ 2 & 3 & 1 \end{bmatrix}$.`,
          String.raw`Clear below the $(1,1)$ pivot using $R_2 - 2R_1 \to R_2$; row 2 becomes $(2-2,\; 3-4,\; 1-(-2)) = (0, -1, 3)$: $\begin{bmatrix} 1 & 2 & -1 \\ 0 & -1 & 3 \end{bmatrix}$.`,
          String.raw`Scale row 2 by $-1$ ($-R_2 \to R_2$) to get pivot $+1$: $\begin{bmatrix} 1 & 2 & -1 \\ 0 & 1 & -3 \end{bmatrix}$. Then clear the $2$ above it using $R_1 - 2R_2 \to R_1$: $(1,\; 2-2,\; -1-2(-3)) = (1, 0, 5)$, yielding $\begin{bmatrix} 1 & 0 & 5 \\ 0 & 1 & -3 \end{bmatrix}$.`,
          String.raw`Column 3 lacks a pivot, so let $x_3 = t \in \mathbb{R}$ be free. The rows give $x_1 + 5t = 0 \implies x_1 = -5t$ and $x_2 - 3t = 0 \implies x_2 = 3t$.`,
          String.raw`Check at $t = 1$ ($(-5, 3, 1)$): $-5 + 2(3) - 1 = 0$ and $2(-5) + 3(3) + 1 = 0$.`,
        ],
        finalAnswer: String.raw`$\mathbf{x} = t(-5, 3, 1)$, $t \in \mathbb{R}$.`,
      },
      {
        id: 'ch2-t5-ex-02',
        title: 'Nontrivial Solutions in a Square (3×3) Homogeneous System',
        problem: String.raw`$$\begin{cases} x_1 - 2x_2 + x_3 = 0 \\ 2x_1 - x_2 + 5x_3 = 0 \\ x_1 + x_2 + 4x_3 = 0 \end{cases}$$ Solve the system to see why $m = n$ can still yield infinitely many solutions.`,
        steps: [
          String.raw`Here $m = n = 3$, so the $m < n$ guarantee does not apply; reduce $A = \begin{bmatrix} 1 & -2 & 1 \\ 2 & -1 & 5 \\ 1 & 1 & 4 \end{bmatrix}$ directly.`,
          String.raw`Clear column 1 via $R_2 - 2R_1 \to R_2$ ($(0,\; -1+4,\; 5-2) = (0, 3, 3)$) and $R_3 - R_1 \to R_3$ ($(0,\; 1+2,\; 4-1) = (0, 3, 3)$): $\begin{bmatrix} 1 & -2 & 1 \\ 0 & 3 & 3 \\ 0 & 3 & 3 \end{bmatrix}$.`,
          String.raw`Rows 2 and 3 are identical: $R_3 - R_2 \to R_3$ zeroes out row 3. Scaling $\frac{1}{3}R_2 \to R_2$ gives $\begin{bmatrix} 1 & -2 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 0 \end{bmatrix}$.`,
          String.raw`For RREF, apply $R_1 + 2R_2 \to R_1$: $(1,\; -2+2,\; 1+2) = (1, 0, 3)$, yielding $\begin{bmatrix} 1 & 0 & 3 \\ 0 & 1 & 1 \\ 0 & 0 & 0 \end{bmatrix}$.`,
          String.raw`Because one row vanished, only $r = 2 < 3$ pivots remain; column 3 gives a free parameter $x_3 = t \in \mathbb{R}$, with $x_1 = -3t$ and $x_2 = -t$.`,
          String.raw`Check at $t = 1$ ($(-3, -1, 1)$): $-3 + 2 + 1 = 0$, $-6 + 1 + 5 = 0$, and $-3 - 1 + 4 = 0$.`,
        ],
        finalAnswer: String.raw`$\mathbf{x} = t(-3, -1, 1)$, $t \in \mathbb{R}$ (a line through the origin).`,
      },
      {
        id: 'ch2-t5-ex-03',
        title: 'Two-Parameter 3×5 Homogeneous System',
        problem: String.raw`$$\begin{cases} x_1 + 2x_2 + x_3 + x_5 = 0 \\ 2x_1 + 4x_2 + x_3 - x_4 + x_5 = 0 \\ x_1 + 2x_2 + x_3 + x_4 = 0 \end{cases}$$ Write the general solution in vector form.`,
        steps: [
          String.raw`Since $m = 3 < n = 5$, there are at least $2$ free variables. Write $A = \begin{bmatrix} 1 & 2 & 1 & 0 & 1 \\ 2 & 4 & 1 & -1 & 1 \\ 1 & 2 & 1 & 1 & 0 \end{bmatrix}$.`,
          String.raw`Apply $R_2 - 2R_1 \to R_2$ ($(0, 0, -1, -1, -1)$) and $R_3 - R_1 \to R_3$ ($(0, 0, 0, 1, -1)$). Then scale $-R_2 \to R_2$ so pivot 2 is $+1$: $\begin{bmatrix} 1 & 2 & 1 & 0 & 1 \\ 0 & 0 & 1 & 1 & 1 \\ 0 & 0 & 0 & 1 & -1 \end{bmatrix}$.`,
          String.raw`Sweep upward for RREF: $R_2 - R_3 \to R_2$ gives $(0, 0, 1, 0, 2)$, and $R_1 - R_2 \to R_1$ gives $(1, 2, 0, 0, -1)$: $\begin{bmatrix} 1 & 2 & 0 & 0 & -1 \\ 0 & 0 & 1 & 0 & 2 \\ 0 & 0 & 0 & 1 & -1 \end{bmatrix}$.`,
          String.raw`Pivot columns are $1, 3, 4$; non-pivot columns are $2$ and $5$. Set $x_2 = s$ and $x_5 = t$ ($s, t \in \mathbb{R}$) as free parameters.`,
          String.raw`Solve for the pivot variables: $x_4 - t = 0 \implies x_4 = t$, $x_3 + 2t = 0 \implies x_3 = -2t$, and $x_1 + 2s - t = 0 \implies x_1 = -2s + t$.`,
          String.raw`Split into vectors and verify: $\mathbf{x} = (-2s+t,\; s,\; -2t,\; t,\; t) = s(-2, 1, 0, 0, 0) + t(1, 0, -2, 1, 1)$. Checking equation 2: $2(-2s+t)+4s-2t-t+t = 0$.`,
        ],
        finalAnswer: String.raw`$\mathbf{x} = s(-2, 1, 0, 0, 0) + t(1, 0, -2, 1, 1)$, $s, t \in \mathbb{R}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch2-t5-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Does $$\begin{cases} 3x - y = 0 \\ 2x + 5y = 0 \end{cases}$$ have only the trivial solution or infinitely many solutions?`,
        steps: [
          String.raw`Here $m = n = 2$, so the $m < n$ guarantee does not apply; check whether the rows are proportional.`,
          String.raw`For $A = \begin{bmatrix} 3 & -1 \\ 2 & 5 \end{bmatrix}$, compute $ad - bc = 3(5) - (-1)(2) = 15 + 2 = 17 \ne 0$, so the matrix is invertible (distinct slopes).`,
          String.raw`Two non-parallel lines through the origin intersect only at $(0, 0)$, giving only the trivial solution.`,
        ],
        answer: String.raw`Only the trivial solution: $(x, y) = (0, 0)$.`,
      },
      {
        id: 'ch2-t5-try-02',
        difficulty: 'Orta',
        prompt: String.raw`For what value of $k$ does $$\begin{cases} x + 2y = 0 \\ 3x + ky = 0 \end{cases}$$ have nontrivial solutions? Write the general solution for that $k$.`,
        hint: String.raw`Apply $R_2 - 3R_1 \to R_2$ and inspect when the entire second row vanishes.`,
        steps: [
          String.raw`Apply $R_2 - 3R_1 \to R_2$ to $\begin{bmatrix} 1 & 2 \\ 3 & k \end{bmatrix}$ to get $\begin{bmatrix} 1 & 2 \\ 0 & k - 6 \end{bmatrix}$.`,
          String.raw`Nontrivial solutions occur iff column 2 lacks a pivot, i.e., $k - 6 = 0 \implies k = 6$. (If $k \ne 6$, both columns have pivots and only $(0,0)$ solves the system.)`,
          String.raw`For $k = 6$, the remaining equation is $x + 2y = 0$. Letting $y = t \in \mathbb{R}$ gives $x = -2t$.`,
        ],
        answer: String.raw`$k = 6$; general solution $\mathbf{x} = t(-2, 1)$, $t \in \mathbb{R}$.`,
      },
      {
        id: 'ch2-t5-try-03',
        difficulty: 'İleri',
        prompt: String.raw`Find the general solution of $$\begin{cases} x_1 - x_2 + 2x_3 + x_4 = 0 \\ 2x_1 - x_2 + 5x_3 = 0 \\ -x_1 + 2x_2 - x_3 - 3x_4 = 0. \end{cases}$$`,
        steps: [
          String.raw`Reduce $A = \begin{bmatrix} 1 & -1 & 2 & 1 \\ 2 & -1 & 5 & 0 \\ -1 & 2 & -1 & -3 \end{bmatrix}$ using $R_2 - 2R_1 \to R_2$ ($(0, 1, 1, -2)$) and $R_3 + R_1 \to R_3$ ($(0, 1, 1, -2)$).`,
          String.raw`Since rows 2 and 3 match, $R_3 - R_2 \to R_3$ zeroes row 3. Then $R_1 + R_2 \to R_1$ yields RREF: $\begin{bmatrix} 1 & 0 & 3 & -1 \\ 0 & 1 & 1 & -2 \\ 0 & 0 & 0 & 0 \end{bmatrix}$.`,
          String.raw`Non-pivot columns 3 and 4 become free variables: $x_3 = s$, $x_4 = t$ ($s, t \in \mathbb{R}$). Reading the rows gives $x_1 = -3s + t$ and $x_2 = -s + 2t$.`,
        ],
        answer: String.raw`$\mathbf{x} = s(-3, -1, 1, 0) + t(1, 2, 0, 1)$, $s, t \in \mathbb{R}$.`,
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
        type: 'paragraph',
        text: String.raw`So far we treated elementary row operations as mechanical edits performed by hand on a matrix. The big unifying idea of this section is that every elementary row operation is secretly left-multiplication by a special matrix. Once that clicks, both the invertibility equivalence theorem and the Gauss-Jordan algorithm $[A \mid I_n] \to [I_n \mid A^{-1}]$ stop looking like recipes and become completely transparent.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Elementary Matrix',
        body: [
          String.raw`An $n \times n$ square matrix obtained by applying exactly one elementary row operation to the identity matrix $I_n$ is called an elementary matrix.`,
        ],
      },
      {
        type: 'table',
        headers: ['Operation Type', String.raw`Operation on $I_3$`, String.raw`Elementary Matrix $E$`, String.raw`Inverse $E^{-1}$`],
        rows: [
          ['Row swap', String.raw`$R_2 \leftrightarrow R_3$`, String.raw`$\begin{bmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{bmatrix}$`, String.raw`$\begin{bmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{bmatrix}$ ($E^{-1} = E$)`],
          [String.raw`Scaling ($k \ne 0$)`, String.raw`$-\frac{1}{6}R_1 \to R_1$`, String.raw`$\begin{bmatrix} -1/6 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$`, String.raw`$\begin{bmatrix} -6 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$ ($\frac{1}{k}R_1$)`],
          ['Row addition', String.raw`$-2R_1 + R_3 \to R_3$`, String.raw`$\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ -2 & 0 & 1 \end{bmatrix}$`, String.raw`$\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 2 & 0 & 1 \end{bmatrix}$ ($+2R_1 + R_3$)`],
        ],
        caption: String.raw`The three basic types from the source PDF (pp. 54–56): every elementary matrix can be undone in a single step.`,
      },
      {
        type: 'heading',
        text: 'Why Does Left-Multiplication Perform Row Operations?',
      },
      {
        type: 'paragraph',
        text: String.raw`In the matrix product $EA$, row $r$ of the result is a linear combination of the rows of $A$ weighted by the entries in row $r$ of $E$. Because row $r$ of the identity matrix has a single $1$ in position $r$, $I_n A$ simply copies every row of $A$ unchanged. Modifying row $r$ of $I_n$ to form $E$ feeds those exact weights into the rows of $A$. By contrast, multiplying on the right ($AE$) uses the columns of $E$ to combine the columns of $A$, which performs column operations instead.`,
      },
      {
        type: 'formula',
        latex: String.raw`E = \begin{bmatrix} 1 & 0 \\ 3 & 1 \end{bmatrix}, \; A = \begin{bmatrix} 2 & 1 \\ -1 & 4 \end{bmatrix} \;\Longrightarrow\; EA = \begin{bmatrix} 2 & 1 \\ 5 & 7 \end{bmatrix} \text{ (row op)}, \quad AE = \begin{bmatrix} 5 & 1 \\ 11 & 4 \end{bmatrix} \text{ (col op)}`,
        caption: String.raw`$E$ came from applying $R_2 + 3R_1 \to R_2$ to $I_2$. $EA$ performs that exact row operation on $A$, whereas $AE$ adds $3$ times column 2 to column 1.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Sequential Row Operations as a Matrix Product',
        body: [
          String.raw`If $B$ is obtained from an $m \times n$ matrix $A$ by successively applying the row operations corresponding to elementary matrices $E_1, E_2, \dots, E_t$, then $B = E_t \cdots E_2 E_1 A$.`,
          String.raw`Notice the right-to-left order: the first operation $E_1$ sits closest to $A$ (on the right), and each subsequent operation multiplies the previous result from the left.`,
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Every Elementary Matrix Is Invertible',
        body: [
          String.raw`Every elementary matrix is invertible, and its inverse is an elementary matrix of the same type that reverses the operation: swapping rows back ($E_1^{-1} = E_1$), scaling by the reciprocal $\frac{1}{k}$ ($k \ne 0$), or adding $-kR_i$ to $R_j$. Multiplying in either order yields $E E^{-1} = E^{-1} E = I_n$.`,
        ],
      },
      {
        type: 'heading',
        text: String.raw`Why Does $[A \mid I_n] \to [I_n \mid A^{-1}]$ Work?`,
      },
      {
        type: 'paragraph',
        text: String.raw`Suppose row operations $E_1, E_2, \dots, E_k$ reduce a square matrix $A$ to $I_n$. Algebraically, that says $(E_k \cdots E_2 E_1) A = I_n$. Letting $P = E_k \cdots E_2 E_1$, we have $PA = I_n$. Because $P$ is a product of invertible elementary matrices, $P$ itself is invertible; left-multiplying by $P^{-1}$ gives $A = P^{-1}$ and therefore $AP = I_n$ as well. Hence $P = A^{-1}$. Applying that exact same sequence of row operations to the augmented matrix $[A \mid I_n]$ computes $P[A \mid I_n] = [PA \mid PI_n] = [I_n \mid P] = [I_n \mid A^{-1}]$ automatically.`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Gauss-Jordan Matrix Inversion Algorithm',
        body: [
          String.raw`1. Form the $n \times 2n$ block matrix $[A \mid I_n]$.`,
          String.raw`2. Apply only elementary row operations until the left block becomes $I_n$.`,
          String.raw`3. Once the left block is $I_n$, the right block is directly $A^{-1}$: $[A \mid I_n] \sim [I_n \mid A^{-1}]$.`,
          String.raw`4. Quick check: verify $A A^{-1} = I_n$.`,
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: String.raw`Equivalent Conditions for the Existence of $A^{-1}$`,
        body: [
          String.raw`For an $n \times n$ square matrix $A$, the following statements are equivalent (all true together, or all false together):`,
          String.raw`1. $A$ is invertible (regular).`,
          String.raw`2. $A$ is row equivalent to $I_n$ ($\operatorname{RREF}(A) = I_n$).`,
          String.raw`3. $A$ can be written as a product of elementary matrices.`,
          String.raw`4. The homogeneous system $A\mathbf{x} = \mathbf{0}$ has only the trivial solution.`,
          String.raw`5. For every $\mathbf{b} \in \mathbb{R}^n$, the system $A\mathbf{x} = \mathbf{b}$ has a unique solution.`,
        ],
      },
      {
        type: 'heading',
        text: String.raw`Reverse-Order Rule: Factoring $A$ into Elementary Matrices`,
      },
      {
        type: 'paragraph',
        text: String.raw`To isolate $A$ from $(E_k \cdots E_2 E_1) A = I_n$, you must peel off the matrices from the outside in. Multiply on the left first by $E_k^{-1}$, then by $E_{k-1}^{-1}$, all the way down to $E_1^{-1}$. It works just like socks and shoes: if you put on socks first and shoes second, you take off the shoes first and the socks second.`,
      },
      {
        type: 'formula',
        latex: String.raw`(E_k \cdots E_2 E_1) A = I_n \;\Longrightarrow\; A^{-1} = E_k \cdots E_2 E_1 \quad\text{and}\quad A = E_1^{-1} E_2^{-1} \cdots E_k^{-1}`,
        caption: String.raw`In $A^{-1}$, $E_1$ sits on the far right; when reconstructing $A$, $E_1^{-1}$ sits on the far left.`,
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Recognizing a Singular Matrix During Reduction',
        body: [
          String.raw`If an all-zero row appears on the left side while reducing $[A \mid I_n]$ (or a column fails to produce a pivot), no row operation can ever place a pivot there to reach $I_n$. Stop right away and conclude that $A$ is singular (not invertible).`,
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Two Classic Mistakes',
        body: [
          String.raw`1. Right-multiplication trap: to execute row operations, always multiply $E$ on the left ($EA$); $AE$ alters columns instead of rows.`,
          String.raw`2. Order reversal trap: writing $A = E_k^{-1} \cdots E_1^{-1}$ puts the factors backward. The correct formula is $A = E_1^{-1} E_2^{-1} \cdots E_k^{-1}$. Whenever unsure, multiply out two consecutive factors as a sanity check.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t6-ex-01',
        title: 'Inverting an Upper-Triangular 3×3 Matrix',
        problem: String.raw`$$A = \begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{bmatrix}$$ Compute $A^{-1}$ using $[A \mid I_3]$.`,
        steps: [
          String.raw`Form $[A \mid I_3]$. Because the left block is already upper triangular with $1$s on the diagonal, we only need to eliminate upward: $\left[\begin{array}{ccc|ccc} 1 & 1 & 0 & 1 & 0 & 0 \\ 0 & 1 & 1 & 0 & 1 & 0 \\ 0 & 0 & 1 & 0 & 0 & 1 \end{array}\right]$.`,
          String.raw`Clear $(2,3)$ via $R_2 - R_3 \to R_2$; left row 2 becomes $(0, 1, 0)$ and right row 2 becomes $(0,\; 1,\; -1)$: $\left[\begin{array}{ccc|ccc} 1 & 1 & 0 & 1 & 0 & 0 \\ 0 & 1 & 0 & 0 & 1 & -1 \\ 0 & 0 & 1 & 0 & 0 & 1 \end{array}\right]$.`,
          String.raw`Clear $(1,2)$ via $R_1 - R_2 \to R_1$; left row 1 becomes $(1, 0, 0)$ and right row 1 becomes $(1,\; -1,\; 1)$: $\left[\begin{array}{ccc|ccc} 1 & 0 & 0 & 1 & -1 & 1 \\ 0 & 1 & 0 & 0 & 1 & -1 \\ 0 & 0 & 1 & 0 & 0 & 1 \end{array}\right]$.`,
          String.raw`The left block is now $I_3$, so the right block is $A^{-1}$. Check ($A A^{-1}$): row 1 $(1, -1+1, 1-1) = (1,0,0)$; row 2 $(0, 1, -1+1) = (0,1,0)$; row 3 $(0, 0, 1)$.`,
        ],
        finalAnswer: String.raw`$A^{-1} = \begin{bmatrix} 1 & -1 & 1 \\ 0 & 1 & -1 \\ 0 & 0 & 1 \end{bmatrix}$.`,
      },
      {
        id: 'ch2-t6-ex-02',
        title: String.raw`Finding $A^{-1}$ and Factoring $A$ into Elementary Matrices (PDF pp. 56–58)`,
        problem: String.raw`$$A = \begin{bmatrix} 2 & 5 \\ 1 & 6 \end{bmatrix}$$ Compute $A^{-1}$ and write $A$ as a product of elementary matrices.`,
        steps: [
          String.raw`To avoid fractions early, first swap $R_1 \leftrightarrow R_2$ ($E_1 = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$): $\left[\begin{array}{cc|cc} 1 & 6 & 0 & 1 \\ 2 & 5 & 1 & 0 \end{array}\right]$.`,
          String.raw`Clear $(2,1)$ via $R_2 - 2R_1 \to R_2$ ($E_2 = \begin{bmatrix} 1 & 0 \\ -2 & 1 \end{bmatrix}$): $\left[\begin{array}{cc|cc} 1 & 6 & 0 & 1 \\ 0 & -7 & 1 & -2 \end{array}\right]$.`,
          String.raw`Scale row 2 to turn pivot 2 into $1$ via $-\frac{1}{7}R_2 \to R_2$ ($E_3 = \begin{bmatrix} 1 & 0 \\ 0 & -1/7 \end{bmatrix}$): $\left[\begin{array}{cc|cc} 1 & 6 & 0 & 1 \\ 0 & 1 & -1/7 & 2/7 \end{array}\right]$.`,
          String.raw`Clear $(1,2)$ via $R_1 - 6R_2 \to R_1$ ($E_4 = \begin{bmatrix} 1 & -6 \\ 0 & 1 \end{bmatrix}$): $\left[\begin{array}{cc|cc} 1 & 0 & 6/7 & -5/7 \\ 0 & 1 & -1/7 & 2/7 \end{array}\right]$. The right block is $A^{-1}$.`,
          String.raw`Verify $AA^{-1}$: entry $(1,1)$ is $\frac{12-5}{7} = 1$, $(1,2)$ is $\frac{-10+10}{7} = 0$, $(2,1)$ is $\frac{6-6}{7} = 0$, and $(2,2)$ is $\frac{-5+12}{7} = 1$.`,
          String.raw`From $E_4 E_3 E_2 E_1 A = I_2$, we obtain $A = E_1^{-1} E_2^{-1} E_3^{-1} E_4^{-1}$. Verify by multiplying back: $E_3^{-1} E_4^{-1} = \begin{bmatrix} 1 & 6 \\ 0 & -7 \end{bmatrix}$, $E_2^{-1}(E_3^{-1} E_4^{-1}) = \begin{bmatrix} 1 & 6 \\ 2 & 5 \end{bmatrix}$, and $E_1^{-1}\begin{bmatrix} 1 & 6 \\ 2 & 5 \end{bmatrix} = \begin{bmatrix} 2 & 5 \\ 1 & 6 \end{bmatrix} = A$.`,
        ],
        finalAnswer: String.raw`$A^{-1} = \begin{bmatrix} 6/7 & -5/7 \\ -1/7 & 2/7 \end{bmatrix}$ and $A = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 2 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 0 & -7 \end{bmatrix}\begin{bmatrix} 1 & 6 \\ 0 & 1 \end{bmatrix}$.`,
      },
      {
        id: 'ch2-t6-ex-03',
        title: 'Detecting a Singular 3×3 Matrix (PDF p. 60)',
        problem: String.raw`$$A = \begin{bmatrix} 1 & 3 & 4 \\ -2 & -5 & -3 \\ 1 & 4 & 9 \end{bmatrix}$$ Determine whether $A$ is invertible and justify your answer.`,
        steps: [
          String.raw`Build the block matrix $[A \mid I_3]$: $\left[\begin{array}{ccc|ccc} 1 & 3 & 4 & 1 & 0 & 0 \\ -2 & -5 & -3 & 0 & 1 & 0 \\ 1 & 4 & 9 & 0 & 0 & 1 \end{array}\right]$.`,
          String.raw`Clear below the $(1,1)$ pivot via $R_2 + 2R_1 \to R_2$ and $R_3 - R_1 \to R_3$: $\left[\begin{array}{ccc|ccc} 1 & 3 & 4 & 1 & 0 & 0 \\ 0 & 1 & 5 & 2 & 1 & 0 \\ 0 & 1 & 5 & -1 & 0 & 1 \end{array}\right]$.`,
          String.raw`Clear column 2 via $R_3 - R_2 \to R_3$ and $R_1 - 3R_2 \to R_1$: $\left[\begin{array}{ccc|ccc} 1 & 0 & -11 & -5 & -3 & 0 \\ 0 & 1 & 5 & 2 & 1 & 0 \\ 0 & 0 & 0 & -3 & -1 & 1 \end{array}\right]$.`,
          String.raw`Row 3 of the left block is all zeros and column 3 lacks a pivot. Therefore $A$ is not row equivalent to $I_3$, so by the equivalence theorem $A^{-1}$ does not exist.`,
        ],
        finalAnswer: String.raw`$A$ is singular; it has no inverse.`,
      },
    ],
    tryIt: [
      {
        id: 'ch2-t6-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Describe the row operation encoded by $$E = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ -4 & 0 & 1 \end{bmatrix}$$ and write $E^{-1}$.`,
        steps: [
          String.raw`Compare $E$ with $I_3$: only entry $(3,1)$ changed to $-4$, so $E$ came from $R_3 - 4R_1 \to R_3$ applied to $I_3$.`,
          String.raw`Left-multiplying $EA$ adds $-4$ times row 1 of $A$ to row 3 of $A$.`,
          String.raw`The inverse operation is $R_3 + 4R_1 \to R_3$, so entry $(3,1)$ flips to $+4$ in $E^{-1}$.`,
        ],
        answer: String.raw`Adds $-4$ times row 1 to row 3; $E^{-1} = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 4 & 0 & 1 \end{bmatrix}$.`,
      },
      {
        id: 'ch2-t6-try-02',
        difficulty: 'Temel',
        prompt: String.raw`Find the inverses of $$E_1 = \begin{bmatrix} 0 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & 0 \end{bmatrix}, \quad E_2 = \begin{bmatrix} 1 & 0 & 0 \\ 0 & -1/5 & 0 \\ 0 & 0 & 1 \end{bmatrix}.$$`,
        steps: [
          String.raw`$E_1$ swaps rows 1 and 3 of $I_3$. Repeating the exact same swap restores the identity, so $E_1^{-1} = E_1$.`,
          String.raw`$E_2$ scales row 2 of $I_3$ by $-\frac{1}{5}$. To undo it, scale row 2 by $-5$.`,
          String.raw`Check: $E_2 E_2^{-1} = I_3$ and $E_1 E_1^{-1} = I_3$.`,
        ],
        answer: String.raw`$E_1^{-1} = \begin{bmatrix} 0 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & 0 \end{bmatrix}$, $E_2^{-1} = \begin{bmatrix} 1 & 0 & 0 \\ 0 & -5 & 0 \\ 0 & 0 & 1 \end{bmatrix}$.`,
      },
      {
        id: 'ch2-t6-try-03',
        difficulty: 'Orta',
        prompt: String.raw`Write $$A = \begin{bmatrix} 1 & 2 \\ 3 & 8 \end{bmatrix}$$ as a product of elementary matrices and find $A^{-1}$.`,
        hint: String.raw`Use $R_2 - 3R_1$, $\frac{1}{2}R_2$, and $R_1 - 2R_2$, then build $A = E_1^{-1} E_2^{-1} E_3^{-1}$.`,
        steps: [
          String.raw`Apply $R_2 - 3R_1 \to R_2$ ($E_1 = \begin{bmatrix} 1 & 0 \\ -3 & 1 \end{bmatrix}$) to get $\begin{bmatrix} 1 & 2 \\ 0 & 2 \end{bmatrix}$, $\frac{1}{2}R_2 \to R_2$ ($E_2 = \begin{bmatrix} 1 & 0 \\ 0 & 1/2 \end{bmatrix}$) to get $\begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix}$, and $R_1 - 2R_2 \to R_1$ ($E_3 = \begin{bmatrix} 1 & -2 \\ 0 & 1 \end{bmatrix}$) to reach $I_2$.`,
          String.raw`Hence $A = E_1^{-1} E_2^{-1} E_3^{-1} = \begin{bmatrix} 1 & 0 \\ 3 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix}\begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix}$. Check: $\begin{bmatrix} 1 & 0 \\ 3 & 1 \end{bmatrix}\begin{bmatrix} 1 & 2 \\ 0 & 2 \end{bmatrix} = \begin{bmatrix} 1 & 2 \\ 3 & 8 \end{bmatrix} = A$.`,
          String.raw`Compute $A^{-1} = E_3 E_2 E_1 = \begin{bmatrix} 1 & -2 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ -3/2 & 1/2 \end{bmatrix} = \begin{bmatrix} 4 & -1 \\ -3/2 & 1/2 \end{bmatrix}$.`,
        ],
        answer: String.raw`$A = \begin{bmatrix} 1 & 0 \\ 3 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix}\begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix}$ and $A^{-1} = \begin{bmatrix} 4 & -1 \\ -3/2 & 1/2 \end{bmatrix}$.`,
      },
      {
        id: 'ch2-t6-try-04',
        difficulty: 'İleri',
        prompt: String.raw`Find the inverse of $$B = \begin{bmatrix} 1 & 2 & 1 \\ 2 & 5 & 2 \\ 1 & 1 & 2 \end{bmatrix}$$ using Gauss-Jordan elimination.`,
        steps: [
          String.raw`On $[B \mid I_3]$, apply $R_2 - 2R_1 \to R_2$ ($(0, 1, 0 \mid -2, 1, 0)$) and $R_3 - R_1 \to R_3$ ($(0, -1, 1 \mid -1, 0, 1)$).`,
          String.raw`Use pivot 2 ($1$) with $R_3 + R_2 \to R_3$ ($(0, 0, 1 \mid -3, 1, 1)$) and $R_1 - 2R_2 \to R_1$ ($(1, 0, 1 \mid 5, -2, 0)$).`,
          String.raw`Finish with $R_1 - R_3 \to R_1$ ($(1, 0, 0 \mid 8, -3, -1)$) so the left block is $I_3$. Check: $BB^{-1} = I_3$.`,
        ],
        answer: String.raw`$B^{-1} = \begin{bmatrix} 8 & -3 & -1 \\ -2 & 1 & 0 \\ -3 & 1 & 1 \end{bmatrix}$.`,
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
        type: 'paragraph',
        text: String.raw`In ordinary algebra, solving $5x = 15$ takes one step: multiply both sides by $5^{-1}$ to obtain $x = 5^{-1} \cdot 15 = 3$. Whenever the coefficient matrix $A$ is square and invertible, $A\mathbf{x} = \mathbf{b}$ follows the exact same logic—just remember that matrix multiplication does not commute, so multiplication must happen from the left.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Unique Solution Theorem Using Inverses',
        body: [
          String.raw`If $A$ is an invertible $n \times n$ matrix, then for every $\mathbf{b} \in \mathbb{R}^n$, the system $A\mathbf{x} = \mathbf{b}$ has a unique solution, given by $\mathbf{x} = A^{-1}\mathbf{b}$.`,
          String.raw`Two things must be verified: for existence, plugging $\mathbf{x} = A^{-1}\mathbf{b}$ into the system gives $A(A^{-1}\mathbf{b}) = (AA^{-1})\mathbf{b} = I_n \mathbf{b} = \mathbf{b}$. For uniqueness, if any other vector $\mathbf{x}_1$ satisfies $A\mathbf{x}_1 = \mathbf{b}$, left-multiplying by $A^{-1}$ forces $\mathbf{x}_1 = A^{-1}\mathbf{b}$.`,
        ],
        latex: String.raw`A\mathbf{x} = \mathbf{b} \;\Longrightarrow\; A^{-1}(A\mathbf{x}) = A^{-1}\mathbf{b} \;\Longrightarrow\; I_n \mathbf{x} = A^{-1}\mathbf{b} \;\Longrightarrow\; \mathbf{x} = A^{-1}\mathbf{b}`,
      },
      {
        type: 'formula',
        latex: String.raw`A = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix} \Rightarrow A^{-1} = \begin{bmatrix} 1 & -1 \\ -1 & 2 \end{bmatrix}, \quad \mathbf{b}_1 = \begin{bmatrix} 5 \\ 3 \end{bmatrix} \Rightarrow \mathbf{x}_1 = \begin{bmatrix} 2 \\ 1 \end{bmatrix}, \quad \mathbf{b}_2 = \begin{bmatrix} 1 \\ 0 \end{bmatrix} \Rightarrow \mathbf{x}_2 = \begin{bmatrix} 1 \\ -1 \end{bmatrix}`,
        caption: String.raw`Computing $A^{-1}$ only once lets you answer two different right-hand sides with a single matrix-vector product each.`,
      },
      {
        type: 'heading',
        text: 'The Power of Multiple Right-Hand Sides',
      },
      {
        type: 'paragraph',
        text: String.raw`For a single vector $\mathbf{b}$, computing $A^{-1}$ first and then multiplying $A^{-1}\mathbf{b}$ usually takes more arithmetic than Gaussian elimination. The real payoff arrives when the same coefficient matrix $A$ (for instance, a fixed electrical network or structural truss) must be solved for dozens of different inputs $\mathbf{b}_1, \mathbf{b}_2, \dots, \mathbf{b}_k$: invert $A$ once, and each new right-hand side finishes in one matrix-vector multiplication.`,
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Simultaneous Solving and the Hidden Meaning of Columns of A⁻¹',
        body: [
          String.raw`Several systems sharing $A$ can also be solved together as $[A \mid \mathbf{b}_1 \; \mathbf{b}_2 \; \cdots \; \mathbf{b}_k] \to [I_n \mid \mathbf{x}_1 \; \mathbf{x}_2 \; \cdots \; \mathbf{x}_k]$. Placing $I_n$ on the right solves $A\mathbf{x}_j = \mathbf{e}_j$ simultaneously, which reveals that column $j$ of $A^{-1}$ is precisely the solution to $A\mathbf{x} = \mathbf{e}_j$.`,
        ],
      },
      {
        type: 'table',
        headers: ['Scenario', 'Recommended Method', 'Reason'],
        rows: [
          [String.raw`One system with a single $\mathbf{b}$`, 'Gaussian elimination', String.raw`Finding $A^{-1}$ costs more work than solving once.`],
          [String.raw`Same $A$, many $\mathbf{b}_1, \mathbf{b}_2, \dots$`, String.raw`$A^{-1}$ or $LU$ factorization`, String.raw`Do the heavy step once, then solve each new $\mathbf{b}$ quickly.`],
          [String.raw`Non-square ($m \ne n$) or singular $A$`, 'Gauss / Gauss-Jordan', String.raw`$A^{-1}$ does not exist, so this formula cannot apply.`],
        ],
      },
      {
        type: 'callout',
        kind: 'rule',
        title: String.raw`Steps for Solving with $A^{-1}$`,
        body: [
          String.raw`1. Rewrite the system as $A\mathbf{x} = \mathbf{b}$ and confirm $A$ is an $n \times n$ square matrix.`,
          String.raw`2. Compute $A^{-1}$ (quick formula for $2 \times 2$, or $[A \mid I_n]$ for larger matrices).`,
          String.raw`3. Multiply on the left to compute $\mathbf{x} = A^{-1}\mathbf{b}$.`,
          String.raw`4. Substitute $\mathbf{x}$ back into the original equations to verify.`,
        ],
      },
      {
        type: 'heading',
        text: String.raw`What Happens When $A$ Is Singular?`,
      },
      {
        type: 'paragraph',
        text: String.raw`If $A$ turns out to be singular (not invertible), $A^{-1}$ does not exist and this method stops—yet that never implies the system has no solution. A singular square system may be inconsistent (no solution) for some right-hand sides $\mathbf{b}$ and have infinitely many solutions for others. Only Gaussian elimination on $[A \mid \mathbf{b}]$ distinguishes the two. For the special homogeneous case $\mathbf{b} = \mathbf{0}$, singularity always guarantees infinitely many nontrivial solutions.`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Two Common Pitfalls',
        body: [
          String.raw`1. Order error: never write $\mathbf{x} = \mathbf{b}A^{-1}$; $A^{-1}$ must multiply from the left (in most shapes $\mathbf{b}A^{-1}$ is not even dimensionally defined).`,
          String.raw`2. Singularity misread: concluding "no inverse means no solution" is wrong. Singularity leads to either no solution or infinitely many solutions.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t7-ex-01',
        title: 'Solving a 2×2 System Using the Inverse',
        problem: String.raw`$$\begin{cases} 5x + 3y = 11 \\ 3x + 2y = 7 \end{cases}$$ Solve using $A^{-1}$.`,
        steps: [
          String.raw`Rewrite the system as $A\mathbf{x} = \mathbf{b}$: $A = \begin{bmatrix} 5 & 3 \\ 3 & 2 \end{bmatrix}$ and $\mathbf{b} = \begin{bmatrix} 11 \\ 7 \end{bmatrix}$.`,
          String.raw`Check invertibility: $ad - bc = 5(2) - 3(3) = 10 - 9 = 1 \ne 0$. Swap the main diagonal and negate the off-diagonal to get $A^{-1} = \begin{bmatrix} 2 & -3 \\ -3 & 5 \end{bmatrix}$.`,
          String.raw`Multiply from the left via $\mathbf{x} = A^{-1}\mathbf{b}$: $x = 2(11) + (-3)(7) = 22 - 21 = 1$ and $y = (-3)(11) + 5(7) = -33 + 35 = 2$.`,
          String.raw`Check: $5(1) + 3(2) = 11$ and $3(1) + 2(2) = 7$.`,
        ],
        finalAnswer: String.raw`$(x, y) = (1, 2)$.`,
      },
      {
        id: 'ch2-t7-ex-02',
        title: 'Solving a 3×3 System Using the Inverse (PDF pp. 58 and 61)',
        problem: String.raw`$$\begin{cases} x_2 - 3x_3 = 1 \\ 2x_1 + 3x_2 - x_3 = -2 \\ 4x_1 + 5x_2 - 2x_3 = 4 \end{cases}$$ Solve using $A^{-1}$.`,
        steps: [
          String.raw`Write $A = \begin{bmatrix} 0 & 1 & -3 \\ 2 & 3 & -1 \\ 4 & 5 & -2 \end{bmatrix}$ and $\mathbf{b} = \begin{bmatrix} 1 \\ -2 \\ 4 \end{bmatrix}$.`,
          String.raw`By Gauss-Jordan (see PDF pp. 58–59), $A^{-1} = \begin{bmatrix} -1/6 & -13/6 & 4/3 \\ 0 & 2 & -1 \\ -1/3 & 2/3 & -1/3 \end{bmatrix}$. (Quick check on row 1 of $A A^{-1}$: $0+0+1=1$, $0+2-2=0$, $0-1+1=0$.)`,
          String.raw`Left-multiply $\mathbf{x} = A^{-1}\mathbf{b}$: $x_1 = -\frac{1}{6}(1) - \frac{13}{6}(-2) + \frac{4}{3}(4) = \frac{-1 + 26 + 32}{6} = \frac{57}{6} = \frac{19}{2}$.`,
          String.raw`$x_2 = 0(1) + 2(-2) - 1(4) = -8$ and $x_3 = -\frac{1}{3}(1) + \frac{2}{3}(-2) - \frac{1}{3}(4) = \frac{-1 - 4 - 4}{3} = -3$.`,
          String.raw`Check in the original equations: $-8 - 3(-3) = 1$, $2(\frac{19}{2}) + 3(-8) - (-3) = 19 - 24 + 3 = -2$, and $4(\frac{19}{2}) + 5(-8) - 2(-3) = 38 - 40 + 6 = 4$.`,
        ],
        finalAnswer: String.raw`$(x_1, x_2, x_3) = \left(\frac{19}{2},\; -8,\; -3\right)$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch2-t7-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Solve $\begin{cases} 4x - y = 5 \\ -3x + y = -3 \end{cases}$ using the matrix inverse method.`,
        steps: [
          String.raw`For $A = \begin{bmatrix} 4 & -1 \\ -3 & 1 \end{bmatrix}$ and $\mathbf{b} = \begin{bmatrix} 5 \\ -3 \end{bmatrix}$, check $ad - bc = 4(1) - (-1)(-3) = 1 \ne 0$.`,
          String.raw`By the $2 \times 2$ inverse formula, $A^{-1} = \begin{bmatrix} 1 & 1 \\ 3 & 4 \end{bmatrix}$.`,
          String.raw`Compute $\mathbf{x} = A^{-1}\mathbf{b} = \begin{bmatrix} 1(5) + 1(-3) \\ 3(5) + 4(-3) \end{bmatrix} = \begin{bmatrix} 2 \\ 3 \end{bmatrix}$.`,
        ],
        answer: String.raw`$(x, y) = (2, 3)$.`,
      },
      {
        id: 'ch2-t7-try-02',
        difficulty: 'Orta',
        prompt: String.raw`Compute the inverse of $A = \begin{bmatrix} 3 & 2 \\ 5 & 4 \end{bmatrix}$ once, then solve both $A\mathbf{x}_1 = \begin{bmatrix} 8 \\ 14 \end{bmatrix}$ and $A\mathbf{x}_2 = \begin{bmatrix} 1 \\ -1 \end{bmatrix}$.`,
        steps: [
          String.raw`Since $ad - bc = 3(4) - 2(5) = 2 \ne 0$, $A^{-1} = \frac{1}{2}\begin{bmatrix} 4 & -2 \\ -5 & 3 \end{bmatrix} = \begin{bmatrix} 2 & -1 \\ -5/2 & 3/2 \end{bmatrix}$.`,
          String.raw`First system: $\mathbf{x}_1 = A^{-1}\mathbf{b}_1 = \begin{bmatrix} 2(8) - 1(14) \\ -\frac{5}{2}(8) + \frac{3}{2}(14) \end{bmatrix} = \begin{bmatrix} 2 \\ 1 \end{bmatrix}$.`,
          String.raw`Second system: $\mathbf{x}_2 = A^{-1}\mathbf{b}_2 = \begin{bmatrix} 2(1) - 1(-1) \\ -\frac{5}{2}(1) + \frac{3}{2}(-1) \end{bmatrix} = \begin{bmatrix} 3 \\ -4 \end{bmatrix}$.`,
        ],
        answer: String.raw`$\mathbf{x}_1 = (2, 1)$ and $\mathbf{x}_2 = (3, -4)$.`,
      },
      {
        id: 'ch2-t7-try-03',
        difficulty: 'Orta',
        prompt: String.raw`Using $B = \begin{bmatrix} 1 & 2 & 1 \\ 2 & 5 & 2 \\ 1 & 1 & 2 \end{bmatrix}$ and $B^{-1} = \begin{bmatrix} 8 & -3 & -1 \\ -2 & 1 & 0 \\ -3 & 1 & 1 \end{bmatrix}$ from Section 2.6, solve $B\mathbf{x} = \begin{bmatrix} 1 \\ 2 \\ 3 \end{bmatrix}$.`,
        steps: [
          String.raw`Multiply $\mathbf{x} = B^{-1}\mathbf{b}$ row by row.`,
          String.raw`$x_1 = 8(1) - 3(2) - 1(3) = 8 - 6 - 3 = -1$, $x_2 = -2(1) + 1(2) + 0(3) = 0$, and $x_3 = -3(1) + 1(2) + 1(3) = 2$.`,
          String.raw`Check ($B\mathbf{x}$): $-1+0+2 = 1$, $-2+0+4 = 2$, and $-1+0+4 = 3$.`,
        ],
        answer: String.raw`$\mathbf{x} = (-1, 0, 2)$.`,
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
        text: String.raw`In large engineering problems, the system matrix $A$ often stays fixed while the right-hand load vector $\mathbf{b}$ changes dozens or even thousands of times. Restarting Gaussian elimination from scratch wastes effort repeating the exact same row eliminations. LU factorization captures those elimination steps once inside a lower triangular matrix $L$ and keeps the resulting upper triangular staircase in $U$, turning every new $\mathbf{b}$ into two fast triangular solves.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'LU Factorization',
        body: [
          String.raw`Let $A$ be a square matrix. If $A$ can be factored as $A = LU$, where $L$ is a lower triangular matrix (zeros above the main diagonal) and $U$ is an upper triangular matrix (zeros below the main diagonal), then $A$ is said to have an LU factorization.`,
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Existence Condition for A = LU',
        body: [
          String.raw`If a square matrix $A$ can be reduced to an upper triangular row-echelon matrix $U$ without swapping any two rows (no row interchanges), then $A$ admits an $A = LU$ factorization.`,
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Source PDF Clarification (p. 62)',
        body: [
          String.raw`The theorem on page 62 of the source notes phrases this condition ambiguously as "without changing any row" (and repeats a word in Turkish). The precise mathematical requirement is "without swapping any two rows (no row interchanges)". Scaling rows or adding a multiple of one row to another is completely allowed; only row swaps are forbidden. When row swaps are unavoidable, one uses a permutation matrix $P$ to write $PA = LU$.`,
        ],
      },
      {
        type: 'heading',
        text: String.raw`Why Does $L$ Store the Multipliers? (Derivation)`,
      },
      {
        type: 'paragraph',
        text: String.raw`Suppose $A$ reduces to an upper triangular matrix $U$ using no row swaps, only elimination steps of the form $R_j - m_{ji} R_i \to R_j$. Each step corresponds to left-multiplying by a unit lower-triangular elementary matrix $E_r$ whose $(j, i)$ entry is $-m_{ji}$. So $(E_k \cdots E_2 E_1) A = U$. Peeling off the elementary matrices from the outside in with their inverses yields $A = (E_1^{-1} E_2^{-1} \cdots E_k^{-1}) U$. Each inverse $E_r^{-1}$ flips $-m_{ji}$ to $+m_{ji}$. Because elimination proceeds cleanly left to right, multiplying those unit lower-triangular inverses never mixes their subdiagonal entries: every $+m_{ji}$ drops straight into entry $(j, i)$ of $L$.`,
      },
      {
        type: 'formula',
        latex: String.raw`E_k \cdots E_2 E_1 A = U \;\Longrightarrow\; A = \underbrace{E_1^{-1} E_2^{-1} \cdots E_k^{-1}}_{L} U`,
        caption: String.raw`Products of lower triangular matrices stay lower triangular, and left-to-right column order places each $+m_{ji}$ cleanly inside $L$.`,
      },
      {
        type: 'heading',
        text: 'Mini 2×2 LU Walk-Through',
      },
      {
        type: 'formula',
        latex: String.raw`A = \begin{bmatrix} 3 & 2 \\ 9 & 8 \end{bmatrix} \xrightarrow{R_2 - 3R_1 \to R_2} U = \begin{bmatrix} 3 & 2 \\ 0 & 2 \end{bmatrix}, \quad L = \begin{bmatrix} 1 & 0 \\ 3 & 1 \end{bmatrix} \quad (LU = A)`,
        caption: String.raw`For $\mathbf{b} = \begin{bmatrix} 7 \\ 25 \end{bmatrix}$: first solve $L\mathbf{y} = \mathbf{b}$ to get $y_1 = 7,\; 3(7) + y_2 = 25 \Rightarrow y_2 = 4$; then solve $U\mathbf{x} = \mathbf{y}$ to get $2x_2 = 4 \Rightarrow x_2 = 2,\; 3x_1 + 2(2) = 7 \Rightarrow x_1 = 1$.`,
      },
      {
        type: 'heading',
        text: String.raw`Two Common Conventions: Unit Diagonal $L$ vs. Unit Diagonal $U$`,
      },
      {
        type: 'table',
        headers: ['Feature', String.raw`Doolittle ($\operatorname{diag}(L) = 1$)`, String.raw`PDF Method ($\operatorname{diag}(U) = 1$)`],
        rows: [
          ['Diagonal choice', String.raw`Diagonal of $L$ is all $1$s; pivots stay on $\operatorname{diag}(U)$.`, String.raw`Diagonal of $U$ is scaled to $1$s; original pivots go onto $\operatorname{diag}(L)$.`],
          ['Scaling during elimination', 'Not needed (avoids fractions more easily).', String.raw`Divide each pivot row by its pivot (pp. 65–68).`],
          [String.raw`Subdiagonal entries of $L$`, String.raw`$+m_{ji}$ from $R_j - m_{ji} R_i$.`, String.raw`$-c$ from $R_j + c R_i$ using the scaled row.`],
          ['Conversion between them', String.raw`$L, U$`, String.raw`$LD,\; D^{-1}U$ ($D$: diagonal matrix of $U$’s pivots).`],
        ],
        caption: String.raw`Both conventions multiply back to the exact same $A$; Doolittle is usually cleaner by hand because it avoids early division.`,
      },
      {
        type: 'callout',
        kind: 'note',
        title: String.raw`Uniqueness Note: $A = (LD)(D^{-1}U)$ (PDF pp. 68–69)`,
        body: [
          String.raw`In general, an $A = LU$ factorization is not unique: for any invertible diagonal matrix $D$, $A = (LD)(D^{-1}U)$ is also a valid LU factorization. Fixing the diagonal of $L$ to $1$s (Doolittle) or the diagonal of $U$ to $1$s makes the factorization unique whenever it exists.`,
        ],
      },
      {
        type: 'heading',
        text: String.raw`Two-Stage Solution Algorithm ($A\mathbf{x} = \mathbf{b}$)`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: String.raw`Solving $LU\mathbf{x} = \mathbf{b}$`,
        body: [
          String.raw`Substituting $A = LU$ and defining the auxiliary vector $\mathbf{y} = U\mathbf{x}$ splits $A\mathbf{x} = \mathbf{b}$ into two easy triangular systems, $L\mathbf{y} = \mathbf{b}$ and $U\mathbf{x} = \mathbf{y}$:`,
          String.raw`1. Forward substitution (top to bottom): solve lower triangular $L\mathbf{y} = \mathbf{b}$ for $y_1$, then $y_2$, ..., down to $y_n$.`,
          String.raw`2. Back substitution (bottom to top): solve upper triangular $U\mathbf{x} = \mathbf{y}$ for $x_n$, then $x_{n-1}$, ..., up to $x_1$.`,
        ],
      },
      {
        type: 'table',
        headers: ['Method', String.raw`Rough Cost for $k$ Different $\mathbf{b}$`, 'Best Used When'],
        rows: [
          ['Gaussian elimination', String.raw`$k$ full eliminations ($\approx k \cdot \frac{2}{3}n^3$)`, String.raw`Solving for just one $\mathbf{b}$.`],
          [String.raw`Matrix inverse $A^{-1}$`, String.raw`Full inversion + $k$ products ($\approx 2n^3 + k \cdot 2n^2$)`, 'You explicitly need the inverse itself.'],
          [String.raw`$LU$ factorization`, String.raw`One elimination + $k$ triangular solves ($\approx \frac{2}{3}n^3 + k \cdot 2n^2$)`, String.raw`Solving the same $A$ for many different $\mathbf{b}$.`],
        ],
        caption: String.raw`For large $n$, LU factorization delivers the same reuse benefit as $A^{-1}$ at roughly one-third the upfront arithmetic.`,
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'What If a Zero Pivot Appears?',
        body: [
          String.raw`If a $0$ appears on the diagonal before elimination completes (for example, $A = \begin{bmatrix} 0 & 2 \\ 3 & 5 \end{bmatrix}$), you cannot proceed to upper triangular form without swapping rows. No plain $A = LU$ factorization exists; instead, a permutation matrix $P$ tracks the row swaps to give $PA = LU$.`,
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: String.raw`The #1 Sign Trap ($+m_{ji}$ vs. $-m_{ji}$)`,
        body: [
          String.raw`In the Doolittle method, always phrase every elimination step as $R_j - m_{ji} R_i \to R_j$. For instance, if you wrote $R_3 + R_1 \to R_3$, rewrite it as $R_3 - (-1)R_1 \to R_3$ so that $-1$, not $+1$, goes into entry $(3,1)$ of $L$.`,
        ],
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Mandatory 5-Second Verification',
        body: [
          String.raw`Always multiply $L \cdot U$ back together to confirm it equals $A$ (catching any sign slip immediately). When solving a system, plug $\mathbf{x}$ back into $A\mathbf{x} = \mathbf{b}$.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t8-ex-01',
        title: '2×2 LU Factorization and Two-Stage Solve',
        problem: String.raw`$$A = \begin{bmatrix} 2 & 1 \\ 6 & 5 \end{bmatrix}, \quad \mathbf{b} = \begin{bmatrix} 4 \\ 16 \end{bmatrix}$$ Find $A = LU$ and solve $A\mathbf{x} = \mathbf{b}$ in two stages.`,
        steps: [
          String.raw`Using pivot $2$ in row 1 to eliminate $6$ in row 2 gives multiplier $m_{21} = \frac{6}{2} = 3$. Applying $R_2 - 3R_1 \to R_2$ turns row 2 into $(6-6,\; 5-3) = (0, 2)$, giving $U = \begin{bmatrix} 2 & 1 \\ 0 & 2 \end{bmatrix}$.`,
          String.raw`Place $+m_{21} = 3$ into entry $(2,1)$ of unit lower triangular $L$: $L = \begin{bmatrix} 1 & 0 \\ 3 & 1 \end{bmatrix}$. Check: $LU = \begin{bmatrix} 2 & 1 \\ 6 & 3+2 \end{bmatrix} = \begin{bmatrix} 2 & 1 \\ 6 & 5 \end{bmatrix} = A$.`,
          String.raw`Stage 1 (forward substitution, $L\mathbf{y} = \mathbf{b}$): $y_1 = 4$, then $3(4) + y_2 = 16 \implies y_2 = 4$.`,
          String.raw`Stage 2 (back substitution, $U\mathbf{x} = \mathbf{y}$): $2x_2 = 4 \implies x_2 = 2$, then $2x_1 + 1(2) = 4 \implies x_1 = 1$.`,
          String.raw`Check ($A\mathbf{x}$): $2(1) + 1(2) = 4$ and $6(1) + 5(2) = 16$.`,
        ],
        finalAnswer: String.raw`$L = \begin{bmatrix} 1 & 0 \\ 3 & 1 \end{bmatrix}$, $U = \begin{bmatrix} 2 & 1 \\ 0 & 2 \end{bmatrix}$, $\mathbf{x} = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$.`,
      },
      {
        id: 'ch2-t8-ex-02',
        title: '3×3 LU Factorization, Convention Conversion, and Solve',
        problem: String.raw`$$A = \begin{bmatrix} 2 & 4 & -2 \\ 4 & 9 & -3 \\ -2 & -3 & 7 \end{bmatrix}, \quad \mathbf{b} = \begin{bmatrix} 2 \\ 8 \\ 10 \end{bmatrix}$$ Find the Doolittle $A = LU$ factorization, solve the system, and convert it to the PDF convention ($\operatorname{diag}(U) = 1$).`,
        steps: [
          String.raw`In column 1, pivot is $a_{11} = 2$. Multipliers: $m_{21} = \frac{4}{2} = 2$ ($R_2 - 2R_1 \to R_2$) and $m_{31} = \frac{-2}{2} = -1$ ($R_3 - (-1)R_1 = R_3 + R_1 \to R_3$): $\begin{bmatrix} 2 & 4 & -2 \\ 0 & 1 & 1 \\ 0 & 1 & 5 \end{bmatrix}$.`,
          String.raw`In column 2, pivot is $1$; eliminate the $1$ below it via $m_{32} = \frac{1}{1} = 1$ ($R_3 - R_2 \to R_3$), yielding $U = \begin{bmatrix} 2 & 4 & -2 \\ 0 & 1 & 1 \\ 0 & 0 & 4 \end{bmatrix}$.`,
          String.raw`Place the multipliers into positions $(2,1), (3,1), (3,2)$ of $L$: $L = \begin{bmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ -1 & 1 & 1 \end{bmatrix}$. Check ($LU$): row 1 $(2, 4, -2)$; row 2 $(4, 8+1, -4+1) = (4, 9, -3)$; row 3 $(-2, -4+1, 2+1+4) = (-2, -3, 7)$.`,
          String.raw`Forward substitution ($L\mathbf{y} = \mathbf{b}$): $y_1 = 2$; $2(2) + y_2 = 8 \implies y_2 = 4$; $-2 + 4 + y_3 = 10 \implies y_3 = 8$.`,
          String.raw`Back substitution ($U\mathbf{x} = \mathbf{y}$): $4x_3 = 8 \implies x_3 = 2$; $x_2 + 2 = 4 \implies x_2 = 2$; $2x_1 + 4(2) - 2(2) = 2 \implies 2x_1 = -2 \implies x_1 = -1$.`,
          String.raw`Converting to the PDF convention ($D = \operatorname{diag}(2, 1, 4)$): $\tilde{L} = LD = \begin{bmatrix} 2 & 0 & 0 \\ 4 & 1 & 0 \\ -2 & 1 & 4 \end{bmatrix}$ and $\tilde{U} = D^{-1}U = \begin{bmatrix} 1 & 2 & -1 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{bmatrix}$, which still satisfies $\tilde{L}\tilde{U} = A$.`,
        ],
        finalAnswer: String.raw`$L = \begin{bmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ -1 & 1 & 1 \end{bmatrix}$, $U = \begin{bmatrix} 2 & 4 & -2 \\ 0 & 1 & 1 \\ 0 & 0 & 4 \end{bmatrix}$, $\mathbf{x} = (-1, 2, 2)$.`,
      },
      {
        id: 'ch2-t8-ex-03',
        title: String.raw`Reusing the Same $L$ and $U$ for a New $\mathbf{b}$`,
        problem: String.raw`If the right-hand side for matrix $A$ in Example 2 changes to $\mathbf{b}_{\text{new}} = \begin{bmatrix} 6 \\ 11 \\ 1 \end{bmatrix}$, solve $A\mathbf{x} = \mathbf{b}_{\text{new}}$ without repeating any row elimination.`,
        steps: [
          String.raw`Because $A$ is unchanged, reuse $L = \begin{bmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ -1 & 1 & 1 \end{bmatrix}$ and $U = \begin{bmatrix} 2 & 4 & -2 \\ 0 & 1 & 1 \\ 0 & 0 & 4 \end{bmatrix}$ from Example 2 directly.`,
          String.raw`Forward substitution ($L\mathbf{y} = \mathbf{b}_{\text{new}}$): $y_1 = 6$; $2(6) + y_2 = 11 \implies y_2 = -1$; $-6 + (-1) + y_3 = 1 \implies y_3 = 8$.`,
          String.raw`Back substitution ($U\mathbf{x} = \mathbf{y}$): $4x_3 = 8 \implies x_3 = 2$; $x_2 + 2 = -1 \implies x_2 = -3$; $2x_1 + 4(-3) - 2(2) = 6 \implies 2x_1 = 22 \implies x_1 = 11$.`,
          String.raw`Check ($A\mathbf{x}$): $2(11) + 4(-3) - 2(2) = 6$, $4(11) + 9(-3) - 3(2) = 11$, and $-2(11) - 3(-3) + 7(2) = 1$.`,
        ],
        finalAnswer: String.raw`$\mathbf{x} = (11, -3, 2)$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch2-t8-try-01',
        difficulty: 'İleri',
        prompt: String.raw`Find the Doolittle $A = LU$ factorization of $$A = \begin{bmatrix} 1 & 2 & 1 \\ 2 & 5 & 0 \\ -1 & 0 & 4 \end{bmatrix}.$$`,
        steps: [
          String.raw`Column 1, pivot $a_{11} = 1$: apply $m_{21} = 2$ ($R_2 - 2R_1 \to R_2$) and $m_{31} = -1$ ($R_3 - (-1)R_1 = R_3 + R_1 \to R_3$): $\begin{bmatrix} 1 & 2 & 1 \\ 0 & 1 & -2 \\ 0 & 2 & 5 \end{bmatrix}$.`,
          String.raw`Column 2, pivot $1$: apply $m_{32} = 2$ ($R_3 - 2R_2 \to R_3$) so row 3 becomes $(0, 0, 5 - 2(-2)) = (0, 0, 9)$, giving $U = \begin{bmatrix} 1 & 2 & 1 \\ 0 & 1 & -2 \\ 0 & 0 & 9 \end{bmatrix}$.`,
          String.raw`Insert the multipliers into $L = \begin{bmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ -1 & 2 & 1 \end{bmatrix}$. Check ($LU$): row 2 is $(2, 5, 0)$ and row 3 is $(-1, -2+2, -1-4+9) = (-1, 0, 4)$.`,
        ],
        answer: String.raw`$L = \begin{bmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ -1 & 2 & 1 \end{bmatrix}$, $U = \begin{bmatrix} 1 & 2 & 1 \\ 0 & 1 & -2 \\ 0 & 0 & 9 \end{bmatrix}$.`,
      },
      {
        id: 'ch2-t8-try-02',
        difficulty: 'Temel',
        prompt: String.raw`Find the $A = LU$ factorization (with unit diagonal $L$) of $$A = \begin{bmatrix} 3 & 1 \\ -6 & 2 \end{bmatrix}.$$`,
        hint: String.raw`Read $R_2 + 2R_1 \to R_2$ as $R_2 - (-2)R_1 \to R_2$.`,
        steps: [
          String.raw`The multiplier is $m_{21} = \frac{-6}{3} = -2$, so apply $R_2 - (-2)R_1 \to R_2$.`,
          String.raw`Row 2 becomes $(-6 + 6,\; 2 + 2) = (0, 4)$, giving $U = \begin{bmatrix} 3 & 1 \\ 0 & 4 \end{bmatrix}$ and $L = \begin{bmatrix} 1 & 0 \\ -2 & 1 \end{bmatrix}$.`,
          String.raw`Check: $LU = \begin{bmatrix} 3 & 1 \\ -6 & -2+4 \end{bmatrix} = \begin{bmatrix} 3 & 1 \\ -6 & 2 \end{bmatrix} = A$.`,
        ],
        answer: String.raw`$L = \begin{bmatrix} 1 & 0 \\ -2 & 1 \end{bmatrix}$, $U = \begin{bmatrix} 3 & 1 \\ 0 & 4 \end{bmatrix}$.`,
      },
      {
        id: 'ch2-t8-try-03',
        difficulty: 'Orta',
        prompt: String.raw`Using $L = \begin{bmatrix} 1 & 0 \\ -2 & 1 \end{bmatrix}$ and $U = \begin{bmatrix} 3 & 1 \\ 0 & 4 \end{bmatrix}$ from above, solve $A\mathbf{x} = \begin{bmatrix} 5 \\ -2 \end{bmatrix}$ in two stages.`,
        steps: [
          String.raw`Stage 1 ($L\mathbf{y} = \mathbf{b}$): $y_1 = 5$ and $-2(5) + y_2 = -2 \implies y_2 = 8$.`,
          String.raw`Stage 2 ($U\mathbf{x} = \mathbf{y}$): $4x_2 = 8 \implies x_2 = 2$ and $3x_1 + 2 = 5 \implies x_1 = 1$.`,
          String.raw`Check ($A\mathbf{x}$): $3(1) + 1(2) = 5$ and $-6(1) + 2(2) = -2$.`,
        ],
        answer: String.raw`$\mathbf{x} = (1, 2)$.`,
      },
      {
        id: 'ch2-t8-try-04',
        difficulty: 'Orta',
        prompt: String.raw`Explain why $$A = \begin{bmatrix} 0 & 2 \\ 3 & 5 \end{bmatrix}$$ has no plain $A = LU$ factorization, and write a permuted factorization $PA = LU$.`,
        steps: [
          String.raw`If $A = LU$ existed, entry $(1,1)$ would give $l_{11} u_{11} = 0$, forcing either $l_{11} = 0$ or $u_{11} = 0$.`,
          String.raw`If $l_{11} = 0$, entry $(1,2)$ gives $l_{11} u_{12} = 0 \ne 2$ (contradiction). If $u_{11} = 0$, entry $(2,1)$ gives $l_{21} u_{11} = 0 \ne 3$ (contradiction). Thus no plain $A = LU$ exists.`,
          String.raw`Left-multiplying by the row-swap matrix $P = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$ yields $PA = \begin{bmatrix} 3 & 5 \\ 0 & 2 \end{bmatrix}$, which is already upper triangular, so $PA = I_2 \begin{bmatrix} 3 & 5 \\ 0 & 2 \end{bmatrix}$.`,
        ],
        answer: String.raw`No plain $A = LU$ exists because $l_{11} u_{11} = 0$ forces a contradiction; with $P = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$, $PA = I_2 \begin{bmatrix} 3 & 5 \\ 0 & 2 \end{bmatrix}$.`,
      },
    ],
  },
];
