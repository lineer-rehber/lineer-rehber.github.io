import type { TopicContent } from '../../../types/curriculum';

export const CH03_TOPICS_EN: TopicContent[] = [
  {
    id: 'ch3-t1',
    chapterId: 'ch3',
    number: '3.1',
    title: 'Computing Determinants: Sarrus, Minors, and Cofactors',
    shortSummary: '1×1, 2×2, and 3×3 determinants, Sarrus’ rule, and cofactor expansion for n×n.',
    pdfPages: 'PDF pp. 75–83',
    blocks: [
      {
        type: 'heading',
        text: 'Intuition: What Does a Determinant Actually Measure?',
      },
      {
        type: 'paragraph',
        text: 'The **determinant** is a scalar function defined solely for **square matrices**, denoted $\\det(A)$, $|A|$, or $D(A)$. It distills an entire matrix into one number that immediately answers two questions: (1) Is $A$ invertible? ($\\det(A) \\ne 0$ means yes; $= 0$ means no.) (2) Geometrically, by what factor does the linear map scale area (2D) or volume (3D)? A negative value means orientation flips (like a mirror reflection), while zero means the shape collapses flat onto a line or point.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: '1×1 and 2×2 Determinants',
        body: [
          'For the smallest square matrices, the rule is simply “main diagonal product minus anti-diagonal product”:',
          String.raw`For instance, $\begin{vmatrix} 4 & 1 \\ 2 & 3 \end{vmatrix} = 4 \cdot 3 - 1 \cdot 2 = 12 - 2 = 10$. This matrix stretches the unit square to a parallelogram of area $10$.`,
        ],
        latex: String.raw`\begin{aligned}
1 \times 1 \text{ matrix:} &\quad \det([a_{11}]) = a_{11} \\
2 \times 2 \text{ matrix:} &\quad \begin{vmatrix} a_{11} & a_{12} \\ a_{21} & a_{22} \end{vmatrix} = a_{11}a_{22} - a_{12}a_{21}
\end{aligned}`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Sarrus’ Rule for 3×3 Determinants',
        body: [
          'Copy the first two rows below (or first two columns to the right); add the three downward-right diagonal products, then subtract the sum of the three downward-left diagonal products.',
          '**Critical warning:** Sarrus’ rule works **ONLY for $3 \\times 3$ matrices**! Never apply it to $4 \\times 4$ or larger matrices—the diagonal strips miss required terms and produce the wrong answer.',
        ],
        latex: String.raw`\begin{vmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{vmatrix} = (a_{11}a_{22}a_{33} + a_{12}a_{23}a_{31} + a_{13}a_{21}a_{32}) - (a_{13}a_{22}a_{31} + a_{11}a_{23}a_{32} + a_{12}a_{21}a_{33})`,
      },
      {
        type: 'heading',
        text: 'The Universal Tool: Minors, Cofactors, and Checkerboard Signs',
      },
      {
        type: 'paragraph',
        text: 'Pick any entry $a_{ij}$ of an $n \\times n$ matrix and **cross out row $i$ and column $j$**. What remains is a smaller $(n-1) \\times (n-1)$ matrix whose determinant is the **minor ($M_{ij}$)**. Attach the position sign $(-1)^{i+j}$ (a checkerboard pattern: $+$ when $i+j$ is even, $-$ when odd) to get the **cofactor ($A_{ij}$ or $C_{ij}$)**.',
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\text{Cofactor } (M_{ij}\text{: minor):} &\quad A_{ij} = (-1)^{i+j} M_{ij} \\
\text{Checkerboard sign matrix:} &\quad \begin{bmatrix} + & - & + & \cdots \\ - & + & - & \cdots \\ + & - & + & \cdots \\ \vdots & \vdots & \vdots & \ddots \end{bmatrix}
\end{aligned}`,
        caption: String.raw`Quick illustration: in $D = \begin{bmatrix} 2 & 0 & 1 \\ -1 & 3 & 4 \\ 5 & 1 & -2 \end{bmatrix}$, column 2 has a zero. Expanding along it kills $d_{12}=0$; for $d_{22}=3$, $A_{22} = (+1)\begin{vmatrix} 2 & 1 \\ 5 & -2 \end{vmatrix} = -9$, and for $d_{32}=1$, $A_{32} = (-1)\begin{vmatrix} 2 & 1 \\ -1 & 4 \end{vmatrix} = -9$. Hence $\det(D) = 0 + 3(-9) + 1(-9) = -36$.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Laplace (Cofactor) Expansion — Any Size',
        body: [
          'An $n \\times n$ determinant can be expanded along **any** fixed row $i$ or fixed column $j$—every choice yields the exact same number. The smart strategy is always picking the row or column with the **most zeros**, because each zero wipes out an entire minor computation.',
        ],
        latex: String.raw`\begin{aligned}
\text{Along fixed row } i\text{ (}j\text{ varies):} &\quad \det(A) = \sum_{j=1}^{n} a_{ij} A_{ij} \\
\text{Along fixed column } j\text{ (}i\text{ varies):} &\quad \det(A) = \sum_{i=1}^{n} a_{ij} A_{ij}
\end{aligned}`,
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Verify the matrix is **square**; non-square matrices do not have determinants.',
          'Pick the method for the size: direct cross-product for $2\\times 2$, Sarrus or cofactor for $3\\times 3$, cofactor expansion (or Section 3.2 row reduction) for $4\\times 4+$.',
          'Before expanding, scan the matrix and circle the row or column with the **most zeros**.',
          'Apply the checkerboard sign $(-1)^{i+j}$ carefully to every nonzero term—entries like $(1,2)$ and $(2,3)$ carry minus signs that are easy to drop.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch3-t1-ex-01',
        title: '3×3 Determinant Using Sarrus’ Rule',
        problem: String.raw`$$A = \begin{bmatrix} 2 & -1 & 3 \\ 1 & 0 & 4 \\ -2 & 5 & 1 \end{bmatrix}$$ Compute $\det(A)$ using Sarrus’ rule.`,
        steps: [
          'Sarrus’ rule: imagine copying the first two rows below (or first two columns to the right), then subtract the sum of the 3 downward-left diagonal products from the sum of the 3 downward-right diagonal products.',
          'Positive (downward-right) triples: $2(0)(1) = 0$, $(-1)(4)(-2) = 8$, $3(1)(5) = 15$. Sum $= 0 + 8 + 15 = 23$.',
          'Negative (downward-left) triples: $3(0)(-2) = 0$, $2(4)(5) = 40$, $(-1)(1)(1) = -1$. Sum $= 0 + 40 + (-1) = 39$.',
          'Subtract: $\\det(A) = 23 - 39 = -16$.',
        ],
        finalAnswer: '$\\det(A) = -16$.',
      },
      {
        id: 'ch3-t1-ex-02',
        title: 'Cofactor Expansion Along the Sparsest Column',
        problem: String.raw`Evaluate the $4 \times 4$ determinant of $$B = \begin{bmatrix} 3 & 0 & -1 & 2 \\ 1 & 4 & 0 & 0 \\ -2 & 0 & 3 & 1 \\ 5 & 0 & 2 & -1 \end{bmatrix}$$ by expanding along the column with the most zeros.`,
        steps: [
          'Laplace expansion strategy: pick the row or column with the most zeros. Column 2 has three zeros ($b_{12}=b_{32}=b_{42}=0$) and only one nonzero entry ($b_{22}=4$).',
          'Expansion formula: $\\det(B) = b_{22} A_{22} = b_{22}(-1)^{2+2} M_{22}$. Since $(-1)^{2+2} = (-1)^4 = +1$, we get $\\det(B) = 4 \\cdot (+1) \\cdot M_{22} = 4M_{22}$.',
          String.raw`Delete row 2 and column 2 to form the minor: $M_{22} = \begin{vmatrix} 3 & -1 & 2 \\ -2 & 3 & 1 \\ 5 & 2 & -1 \end{vmatrix}$.`,
          'Sarrus positive triples: $3(3)(-1) = -9$, $(-1)(1)(5) = -5$, $2(-2)(2) = -8$. Sum $= -9 + (-5) + (-8) = -22$.',
          'Sarrus negative triples: $2(3)(5) = 30$, $3(1)(2) = 6$, $(-1)(-2)(-1) = -2$. Sum $= 30 + 6 + (-2) = 34$.',
          'Minor and final product: $M_{22} = -22 - 34 = -56$, so $\\det(B) = 4 \\cdot (-56) = -224$.',
        ],
        finalAnswer: '$\\det(B) = -224$.',
      },
    ],
    tryIt: [
      {
        id: 'ch3-t1-try-01',
        difficulty: 'Temel',
        prompt: String.raw`For $$C = \begin{bmatrix} 1 & 3 & -2 \\ 2 & 0 & 4 \\ -1 & 2 & 1 \end{bmatrix}$$ find the minor $M_{23}$ and cofactor $A_{23}$ of $c_{23}$.`,
        steps: [
          'Minor definition: delete row $i = 2$ and column $j = 3$ (containing $c_{23}$) to leave a $2 \\times 2$ submatrix.',
          String.raw`$2 \times 2$ rule ($ad - bc$): $M_{23} = \begin{vmatrix} 1 & 3 \\ -1 & 2 \end{vmatrix} = (1)(2) - (3)(-1) = 2 - (-3) = 2 + 3 = 5$.`,
          'Cofactor formula: $A_{ij} = (-1)^{i+j} M_{ij}$. Since $i + j = 2 + 3 = 5$ (odd), the sign factor is $(-1)^5 = -1$.',
          'Multiply: $A_{23} = (-1) \\cdot 5 = -5$.',
        ],
        answer: '$M_{23} = 5$, $A_{23} = -5$.',
      },
    ],
  },
  {
    id: 'ch3-t2',
    chapterId: 'ch3',
    number: '3.2',
    title: 'Properties of Determinants',
    shortSummary: 'Transpose, row/column operations, triangular matrices, and det(AB) = det(A)det(B).',
    pdfPages: 'PDF pp. 83–87',
    blocks: [
      {
        type: 'heading',
        text: 'How Row Operations Affect the Determinant',
      },
      {
        type: 'paragraph',
        text: 'Raw cofactor expansion on a $5 \\times 5$ matrix creates $5! = 120$ terms—painfully slow on an exam. Row-reducing to triangular form finishes the exact same problem in a few lines. Even better: because **$\\det(A^T) = \\det(A)$**, every rule you learn for rows works **identically for columns**.',
      },
      {
        type: 'table',
        headers: ['Elementary Row Operation', 'Effect on Determinant', 'New Value'],
        rows: [
          ['Swap two rows ($R_i \\leftrightarrow R_j$)', 'Flips sign', '$-\\det(A)$'],
          ['Scale one row by $k$ ($kR_i \\to R_i$)', 'Multiplies by $k$', '$k\\det(A)$'],
          ['Add multiple of another row ($kR_i + R_j \\to R_j$)', '**Unchanged!**', '$\\det(A)$'],
        ],
        caption: 'Operation 3 is your best friend: it zeros out entries below the diagonal without changing the determinant.',
      },
      {
        type: 'callout',
        kind: 'property',
        title: 'Nine Fundamental Determinant Properties',
        body: [
          'For $n \\times n$ square matrices $A, B$ and scalar $k \\in \\mathbb{R}$, group these into three families—**symmetry & zeros (1–3, 6–7)**, **scaling (4–5)**, and **elimination & multiplication (8–9)**:',
        ],
        latex: String.raw`\begin{aligned}
1.\ & \det(A^T) = \det(A) \\
2.\ & \text{Swapping two distinct rows (or columns) negates the determinant } (-\det A). \\
3.\ & \text{If two rows (or columns) are identical, } \det(A) = 0. \\
4.\ & \text{Multiplying one row (or column) by } k \text{ multiplies } \det(A) \text{ by } k. \\
5.\ & \det(kA) = k^n \det(A) \quad \text{(when scaling the entire matrix!)} \\
6.\ & \text{If two rows (or columns) are proportional, } \det(A) = 0. \\
7.\ & \text{If a row (or column) is all zeros, } \det(A) = 0. \\
8.\ & \text{Adding a multiple of one row to another leaves } \det(A) \text{ unchanged.} \\
9.\ & \det(AB) = \det(A)\det(B) \quad \text{and } \det(A^{-1}) = \frac{1}{\det(A)} \text{ (if invertible)}.
\end{aligned}`,
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Two Classic Exam Traps: kA and A + B',
        body: [
          String.raw`**Trap 1:** Scaling the entire matrix multiplies **each of the $n$ rows** by $k$, so you pull out **$k^n$**, not $k$! Quick $2 \times 2$ check ($k = 3$): $A = \begin{bmatrix} 1 & 2 \\ 0 & 4 \end{bmatrix}$ has $\det(A) = 4$, whereas $3A = \begin{bmatrix} 3 & 6 \\ 0 & 12 \end{bmatrix}$ has $\det(3A) = 36 = 3^2 \cdot 4$ (not $3 \cdot 4 = 12$!).`,
          '**Trap 2:** Determinants do **not** split across addition: in general **$\\det(A + B) \\ne \\det(A) + \\det(B)$**! Example: $\\det(I_2 + I_2) = \\det(2I_2) = 4$, while $\\det(I_2) + \\det(I_2) = 1 + 1 = 2$.',
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Determinant of Triangular Matrices',
        body: [
          'For any upper triangular, lower triangular, or diagonal matrix, repeatedly expanding along the diagonal kills every off-diagonal term, leaving just the **product of main diagonal entries**. That is why reducing to upper triangular form is the fastest strategy for $4 \\times 4+$ matrices.',
        ],
        latex: String.raw`\det(U) = u_{11} u_{22} \cdots u_{nn}`,
      },
      {
        type: 'callout',
        kind: 'correction',
        title: 'Source PDF Arithmetic Correction (p. 83)',
        body: [
          'On page 83 of the source notes, the product of diagonal entries $2, 2, 4, 5$ of a $4 \\times 4$ lower triangular matrix is misprinted as $160$. The correct value is:',
        ],
        latex: String.raw`2 \cdot 2 \cdot 4 \cdot 5 = 80`,
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Scan for instant zeros first: any zero row/column or any two proportional rows/columns immediately means $\\det(A) = 0$.',
          'Clear entries below the diagonal using $kR_i + R_j \\to R_j$ (leaves $\\det$ unchanged).',
          'Log every sign flip from row swaps ($R_i \\leftrightarrow R_j$) and every factor $k$ pulled from a single row outside the determinant.',
          'Once upper triangular, multiply the diagonal entries and apply the accumulated sign/factor.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch3-t2-ex-01',
        title: 'Evaluating Determinants via Properties',
        problem: String.raw`Suppose $A$ and $B$ are invertible $3 \times 3$ matrices satisfying $\det(A) = 4$ and $\det(B) = -3$. Use determinant properties to evaluate $\det(2 A^T B^{-1})$.`,
        steps: [
          'Property 5 ($\\det(kM) = k^n \\det(M)$): since $A^T B^{-1}$ is $3 \\times 3$ ($n = 3$) and $k = 2$, pulling out $2$ gives $2^3 = 8$: $\\det(2 A^T B^{-1}) = 2^3 \\det(A^T B^{-1}) = 8 \\det(A^T B^{-1})$.',
          'Property 9 ($\\det(XY) = \\det(X)\\det(Y)$): $8 \\det(A^T B^{-1}) = 8 \\cdot \\det(A^T) \\cdot \\det(B^{-1})$.',
          'Property 1 ($\\det(A^T) = \\det(A)$) and inverse rule ($\\det(B^{-1}) = \\frac{1}{\\det(B)}$, valid since $\\det(B) = -3 \\ne 0$): $8 \\cdot \\det(A) \\cdot \\frac{1}{\\det(B)}$.',
          'Substitute the given values: $8 \\cdot 4 \\cdot \\left(\\frac{1}{-3}\\right) = 32 \\cdot \\left(-\\frac{1}{3}\\right) = -\\frac{32}{3}$.',
        ],
        finalAnswer: String.raw`$-\frac{32}{3}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch3-t2-try-01',
        difficulty: 'Orta',
        prompt: String.raw`Reduce $$M = \begin{bmatrix} 0 & 2 & 1 \\ 1 & -1 & 3 \\ 2 & 0 & 1 \end{bmatrix}$$ to triangular form via row operations to compute $\det(M)$.`,
        hint: 'Swap $R_1 \\leftrightarrow R_2$ first and remember to pull out a factor of $-1$.',
        steps: [
          String.raw`The top-left pivot is $0$, so swap $R_1 \leftrightarrow R_2$. Rule: swapping two rows flips the sign ($-\det$): $\det(M) = -\begin{vmatrix} 1 & -1 & 3 \\ 0 & 2 & 1 \\ 2 & 0 & 1 \end{vmatrix}$.`,
          String.raw`Zero out the $2$ in row 3, col 1 via $-2R_1 + R_3 \to R_3$ (leaves $\det$ unchanged). New $R_3$: $-2(1)+2 = 0$, $-2(-1)+0 = 2$, $-2(3)+1 = -6+1 = -5$. Result: $-\begin{vmatrix} 1 & -1 & 3 \\ 0 & 2 & 1 \\ 0 & 2 & -5 \end{vmatrix}$.`,
          String.raw`Zero out the $2$ in row 3, col 2 via $-R_2 + R_3 \to R_3$ (leaves $\det$ unchanged). New $R_3$: $-0+0 = 0$, $-2+2 = 0$, $-1+(-5) = -6$. Upper triangular form: $-\begin{vmatrix} 1 & -1 & 3 \\ 0 & 2 & 1 \\ 0 & 0 & -6 \end{vmatrix}$.`,
          'Triangular determinant rule (multiply main diagonal entries) with the tracked minus sign: $\\det(M) = -(1 \\cdot 2 \\cdot (-6)) = -(-12) = 12$.',
        ],
        answer: '$\\det(M) = 12$.',
      },
    ],
  },
  {
    id: 'ch3-t3',
    chapterId: 'ch3',
    number: '3.3',
    title: 'Adjoint (Adjugate) and Inverse Matrices',
    shortSummary: 'Computing adj(A) as the transpose of the cofactor matrix and finding A⁻¹.',
    pdfPages: 'PDF pp. 87–89',
    blocks: [
      {
        type: 'heading',
        text: 'Why Does the Adjoint Matrix Work?',
      },
      {
        type: 'paragraph',
        text: 'Multiplying $A \\cdot \\operatorname{adj}(A)$ is a clever reuse of cofactor expansion. Column $i$ of $\\operatorname{adj}(A)$ stores the cofactors of **row $i$** of $A$. So every diagonal entry (row $i \\cdot$ column $i$) computes the exact Laplace expansion of $\\det(A)$. Every off-diagonal entry (row $i \\cdot$ column $j$, with $i \\ne j$) computes the determinant of a matrix with row $i$ copied onto row $j$—two identical rows, so it always equals **$0$**!',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Adjoint (Adjugate) Matrix',
        body: [
          'Let $A$ be an $n \\times n$ square matrix with cofactors $A_{ij}$. The **transpose** of the cofactor matrix is called the **adjoint (adjugate)** of $A$:',
        ],
        latex: String.raw`\operatorname{adj}(A) = [A_{ij}]^T = \begin{bmatrix} A_{11} & A_{21} & \cdots & A_{n1} \\ A_{12} & A_{22} & \cdots & A_{n2} \\ \vdots & \vdots & \ddots & \vdots \\ A_{1n} & A_{2n} & \cdots & A_{nn} \end{bmatrix}`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Inverse via the Adjoint',
        body: [
          'Every $n \\times n$ matrix satisfies $A \\cdot \\operatorname{adj}(A) = \\operatorname{adj}(A) \\cdot A = \\det(A) I_n$. Thus if $\\det(A) \\ne 0$, $A$ is invertible and:',
        ],
        latex: String.raw`A^{-1} = \frac{1}{\det(A)} \operatorname{adj}(A)`,
      },
      {
        type: 'paragraph',
        text: String.raw`**Quick $2 \times 2$ cross-check:** For $A = \begin{bmatrix} 3 & 5 \\ 1 & 2 \end{bmatrix}$, $\det(A) = 6 - 5 = 1$. The cofactors are $A_{11}=2, A_{12}=-1, A_{21}=-5, A_{22}=3$, whose transpose is $\operatorname{adj}(A) = \begin{bmatrix} 2 & -5 \\ -1 & 3 \end{bmatrix}$—the exact familiar rule “swap $a \leftrightarrow d$, negate $b$ and $c$”! Check: $\begin{bmatrix} 3 & 5 \\ 1 & 2 \end{bmatrix}\begin{bmatrix} 2 & -5 \\ -1 & 3 \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$.`,
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Most Common Exam Mistake: Forgetting the Transpose',
        body: [
          'Always remember to take the transpose: $\\operatorname{adj}(A) = [A_{ij}]^T$ — the cofactors of row 1 form **column 1** of $\\operatorname{adj}(A)$.',
        ],
      },
      {
        type: 'heading',
        text: '4-Step Recipe (and When to Pick Gauss-Jordan Instead)',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          '**Compute $\\det(A)$:** If $\\det(A) = 0$, stop immediately—$A$ has no inverse.',
          '**Find all cofactors:** Compute $A_{ij} = (-1)^{i+j} M_{ij}$ carefully with checkerboard signs.',
          '**Transpose:** Flip rows into columns to get $\\operatorname{adj}(A) = [A_{ij}]^T$.',
          '**Divide by $\\det(A)$:** Write $A^{-1} = \\frac{1}{\\det(A)} \\operatorname{adj}(A)$, and spot-check one row-column product of $A \\cdot A^{-1} = I_n$ if you have time.',
          '**Which method is smarter?** Use the adjoint for $2\\times 2$ matrices, symbolic $3\\times 3$ matrices, and theoretical proofs. For numeric $3\\times 3$ or $4\\times 4+$ inverses, Gauss-Jordan ($[A \\mid I] \\to [I \\mid A^{-1}]$) is much faster and far less error-prone.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch3-t3-ex-01',
        title: '3×3 Inverse via the Adjoint Matrix',
        problem: String.raw`$$A = \begin{bmatrix} 1 & 2 & 0 \\ 0 & 1 & 3 \\ 2 & 0 & 1 \end{bmatrix}$$ Find $\operatorname{adj}(A)$ and $A^{-1}$.`,
        steps: [
          String.raw`Check invertibility by expanding along row 1 ($a_{13}=0$ drops the last term): $\det(A) = 1(+1)\begin{vmatrix} 1 & 3 \\ 0 & 1 \end{vmatrix} + 2(-1)\begin{vmatrix} 0 & 3 \\ 2 & 1 \end{vmatrix} + 0 = 1(1 - 0) - 2(0 - 6) = 1 + 12 = 13 \ne 0$.`,
          String.raw`Using $A_{ij} = (-1)^{i+j} M_{ij}$, compute row 1 cofactors: $A_{11} = (+1)\begin{vmatrix} 1 & 3 \\ 0 & 1 \end{vmatrix} = 1$, $A_{12} = (-1)\begin{vmatrix} 0 & 3 \\ 2 & 1 \end{vmatrix} = -(0 - 6) = 6$, $A_{13} = (+1)\begin{vmatrix} 0 & 1 \\ 2 & 0 \end{vmatrix} = 0 - 2 = -2$.`,
          String.raw`Row 2 cofactors: $A_{21} = (-1)\begin{vmatrix} 2 & 0 \\ 0 & 1 \end{vmatrix} = -(2 - 0) = -2$, $A_{22} = (+1)\begin{vmatrix} 1 & 0 \\ 2 & 1 \end{vmatrix} = 1 - 0 = 1$, $A_{23} = (-1)\begin{vmatrix} 1 & 2 \\ 2 & 0 \end{vmatrix} = -(0 - 4) = 4$.`,
          String.raw`Row 3 cofactors: $A_{31} = (+1)\begin{vmatrix} 2 & 0 \\ 1 & 3 \end{vmatrix} = 6 - 0 = 6$, $A_{32} = (-1)\begin{vmatrix} 1 & 0 \\ 0 & 3 \end{vmatrix} = -(3 - 0) = -3$, $A_{33} = (+1)\begin{vmatrix} 1 & 2 \\ 0 & 1 \end{vmatrix} = 1 - 0 = 1$.`,
          String.raw`Form the cofactor matrix $[A_{ij}] = \begin{bmatrix} 1 & 6 & -2 \\ -2 & 1 & 4 \\ 6 & -3 & 1 \end{bmatrix}$ and take its **transpose** (rows become columns): $\operatorname{adj}(A) = [A_{ij}]^T = \begin{bmatrix} 1 & -2 & 6 \\ 6 & 1 & -3 \\ -2 & 4 & 1 \end{bmatrix}$.`,
          String.raw`Apply $A^{-1} = \frac{1}{\det(A)}\operatorname{adj}(A)$ to get $A^{-1} = \frac{1}{13}\operatorname{adj}(A)$. Quick check (row 1 $\cdot$ col 1): $\frac{1(1) + 2(6) + 0(-2)}{13} = \frac{13}{13} = 1$.`,
        ],
        finalAnswer: String.raw`$A^{-1} = \frac{1}{13}\begin{bmatrix} 1 & -2 & 6 \\ 6 & 1 & -3 \\ -2 & 4 & 1 \end{bmatrix}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch3-t3-try-01',
        difficulty: 'Temel',
        prompt: String.raw`If $B$ is a $3 \times 3$ matrix with $\det(B) = 5$, compute $\det(\operatorname{adj}(B))$.`,
        hint: 'Take the determinant of both sides of $B \\cdot \\operatorname{adj}(B) = \\det(B) I_3$.',
        steps: [
          'Start from the adjoint identity with $n = 3$: $B \\cdot \\operatorname{adj}(B) = \\det(B) I_3$.',
          'Take the determinant of both sides: $\\det(B \\cdot \\operatorname{adj}(B)) = \\det(\\det(B) I_3)$.',
          'Use $\\det(XY) = \\det(X)\\det(Y)$ on the left and $\\det(kI_n) = k^n \\det(I_n)$ ($n = 3$, $k = \\det(B)$, $\\det(I_3) = 1$) on the right: $\\det(B) \\cdot \\det(\\operatorname{adj}(B)) = (\\det B)^3$.',
          'Since $\\det(B) = 5 \\ne 0$, divide both sides by $\\det(B)$: $\\det(\\operatorname{adj}(B)) = (\\det B)^{3-1} = (\\det B)^2 = 5^2 = 25$.',
        ],
        answer: '$25$.',
      },
    ],
  },
  {
    id: 'ch3-t4',
    chapterId: 'ch3',
    number: '3.4',
    title: 'Cramer’s Rule',
    shortSummary: 'Solving square linear systems directly using ratios of determinants.',
    pdfPages: 'PDF pp. 89–93',
    blocks: [
      {
        type: 'heading',
        text: 'Pulling Out One Unknown Without Full Elimination',
      },
      {
        type: 'paragraph',
        text: 'For a square linear system ($n$ equations, $n$ unknowns), **Cramer’s rule** hands you any unknown directly as a ratio of two determinants. The procedure is purely mechanical: want $x_j$? Replace **column $j$** of the coefficient matrix $A$ with the right-hand side vector $\\mathbf{b}$, compute that new determinant $D_j$, and divide by $D = \\det(A)$.',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Cramer’s Rule',
        body: [
          'For an $n \\times n$ linear system $A\\mathbf{x} = \\mathbf{b}$ with $D = \\det(A) \\ne 0$, there is a **unique solution**. Letting $D_j$ be the determinant obtained by replacing column $j$ of $A$ with $\\mathbf{b}$:',
        ],
        latex: String.raw`x_j = \frac{D_j}{D} \qquad (j = 1, 2, \dots, n)`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\text{System:} &\quad \begin{cases} 2x + y = 7 \\ x - 3y = -7 \end{cases} \\
\text{Coefficient determinant:} &\quad D = \begin{vmatrix} 2 & 1 \\ 1 & -3 \end{vmatrix} = -7 \\
\text{For } x\text{ (replace col 1 with }\mathbf{b}\text{):} &\quad D_x = \begin{vmatrix} 7 & 1 \\ -7 & -3 \end{vmatrix} = -14 \;\implies\; x = \frac{D_x}{D} = \frac{-14}{-7} = 2 \\
\text{For } y\text{ (replace col 2 with }\mathbf{b}\text{):} &\quad D_y = \begin{vmatrix} 2 & 7 \\ 1 & -7 \end{vmatrix} = -21 \;\implies\; y = \frac{D_y}{D} = \frac{-21}{-7} = 3
\end{aligned}`,
        caption: 'Check: $2(2) + 3 = 7$ and $2 - 3(3) = -7$.',
      },
      {
        type: 'table',
        headers: ['Situation', 'Smarter Method', 'Why?'],
        rows: [
          ['You only need **one variable** (e.g., $y$)', 'Cramer', 'Skip solving for all the others'],
          ['Symbolic / parametric $2\\times 2$ or $3\\times 3$ system', 'Cramer', 'Avoids messy fractional row ops'],
          ['Full solution of a $4\\times 4+$ system', 'Gauss / Gauss-Jordan', 'Cramer requires $n+1$ large determinants'],
          ['$D = 0$ or non-square system', 'Gauss / RREF', 'Cramer’s rule does not apply'],
        ],
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Critical Trap: $D = 0$ Does NOT Mean “No Solution”!',
        body: [
          String.raw`When $D = 0$, Cramer’s rule **stops immediately**—but it does NOT automatically mean no solution! The system is either **inconsistent (no solution)** OR has **infinitely many solutions**. For example, $x+y=2,\; 2x+2y=4$ has $D=0$ and **infinitely many** solutions, whereas $x+y=2,\; 2x+2y=5$ also has $D=0$ and **no** solution. Switch to Gaussian elimination to tell them apart.`,
        ],
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Align the system as $A\\mathbf{x} = \\mathbf{b}$ (variables lined up on the left, constants on the right) and confirm it is square ($n \\times n$).',
          'Compute **$D = \\det(A)$** first. If $D = 0$, stop and switch to Gaussian elimination.',
          'For each requested variable $x_j$, swap column $j$ cleanly with $\\mathbf{b}$ to evaluate $D_j$, then divide $x_j = D_j / D$.',
          'If you solved for all variables, plug them back into at least one original equation for a 5-second sanity check.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch3-t4-ex-01',
        title: 'Solving a 3×3 System with Cramer’s Rule',
        problem: String.raw`$$\begin{cases} x + y - z = 2 \\ 2x - y + z = 1 \\ x + 2y + z = 6 \end{cases}$$ Solve using Cramer’s rule.`,
        steps: [
          String.raw`For Cramer’s rule ($x_j = \frac{D_j}{D}$, $D \ne 0$), extract the coefficient matrix $A$ and right-hand side vector $\mathbf{b} = \begin{bmatrix} 2 \\ 1 \\ 6 \end{bmatrix}$.`,
          String.raw`$D = \begin{vmatrix} 1 & 1 & -1 \\ 2 & -1 & 1 \\ 1 & 2 & 1 \end{vmatrix}$ (Sarrus): positives $= 1(-1)(1) + 1(1)(1) + (-1)(2)(2) = -1 + 1 - 4 = -4$; negatives $= (-1)(-1)(1) + 1(1)(2) + 1(2)(1) = 1 + 2 + 2 = 5$. Thus $D = -4 - 5 = -9 \ne 0$ (unique solution exists).`,
          String.raw`Replace **column 1** with $\mathbf{b}$: $D_x = \begin{vmatrix} 2 & 1 & -1 \\ 1 & -1 & 1 \\ 6 & 2 & 1 \end{vmatrix}$. Positives $= -2 + 6 - 2 = 2$; negatives $= 6 + 4 + 1 = 11$. So $D_x = 2 - 11 = -9 \implies x = \frac{D_x}{D} = \frac{-9}{-9} = 1$.`,
          String.raw`Replace **column 2** with $\mathbf{b}$: $D_y = \begin{vmatrix} 1 & 2 & -1 \\ 2 & 1 & 1 \\ 1 & 6 & 1 \end{vmatrix}$. Positives $= 1 + 2 - 12 = -9$; negatives $= -1 + 6 + 4 = 9$. So $D_y = -9 - 9 = -18 \implies y = \frac{D_y}{D} = \frac{-18}{-9} = 2$.`,
          String.raw`Replace **column 3** with $\mathbf{b}$: $D_z = \begin{vmatrix} 1 & 1 & 2 \\ 2 & -1 & 1 \\ 1 & 2 & 6 \end{vmatrix}$. Positives $= -6 + 1 + 8 = 3$; negatives $= -2 + 2 + 12 = 12$. So $D_z = 3 - 12 = -9 \implies z = \frac{D_z}{D} = \frac{-9}{-9} = 1$.`,
          'Quick check: $1 + 2 - 1 = 2$, $2(1) - 2 + 1 = 1$, and $1 + 2(2) + 1 = 6$ (all three equations hold).',
        ],
        finalAnswer: '$(x, y, z) = (1, 2, 1)$.',
      },
    ],
    tryIt: [
      {
        id: 'ch3-t4-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Using Cramer’s rule, find only $y$ in $$\begin{cases} 3x + 4y = 10 \\ 2x - y = 3. \end{cases}$$`,
        steps: [
          String.raw`To find only $y$ via Cramer’s rule, compute $y = \frac{D_y}{D}$, where $D_y$ replaces column 2 (the $y$-coefficients) with the constants $\begin{bmatrix} 10 \\ 3 \end{bmatrix}$.`,
          String.raw`Coefficient determinant ($ad - bc$): $D = \begin{vmatrix} 3 & 4 \\ 2 & -1 \end{vmatrix} = (3)(-1) - (4)(2) = -3 - 8 = -11 \ne 0$.`,
          String.raw`Replace column 2 to get $D_y$: $D_y = \begin{vmatrix} 3 & 10 \\ 2 & 3 \end{vmatrix} = (3)(3) - (10)(2) = 9 - 20 = -11$.`,
          'Divide: $y = \\frac{D_y}{D} = \\frac{-11}{-11} = 1$.',
        ],
        answer: '$y = 1$.',
      },
    ],
  },
];
