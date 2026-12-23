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
        type: 'paragraph',
        text: 'The **determinant** is a scalar function defined solely for **square matrices**, denoted $\\det(A)$, $|A|$, or $D(A)$. Geometrically, its absolute value measures how a linear map scales area (2D) or volume (3D).',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: '1×1 and 2×2 Determinants',
        body: [
          'For the smallest square matrices, the determinant is computed directly:',
        ],
        latex: String.raw`\det([a_{11}]) = a_{11}, \qquad \begin{vmatrix} a_{11} & a_{12} \\ a_{21} & a_{22} \end{vmatrix} = a_{11}a_{22} - a_{12}a_{21}`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Sarrus’ Rule for 3×3 Determinants',
        body: [
          'Repeat the first two rows below (or first two columns to the right), add the three downward-right diagonal products, and subtract the three downward-left diagonal products. **Warning:** Sarrus’ rule applies **only** to $3 \\times 3$ matrices!',
        ],
        latex: String.raw`\begin{vmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{vmatrix} = (a_{11}a_{22}a_{33} + a_{12}a_{23}a_{31} + a_{13}a_{21}a_{32}) - (a_{13}a_{22}a_{31} + a_{11}a_{23}a_{32} + a_{12}a_{21}a_{33})`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Minor and Cofactor (Signed Minor)',
        body: [
          'Deleting row $i$ and column $j$ from $A$ leaves an $(n-1) \\times (n-1)$ submatrix whose determinant is the **minor ($M_{ij}$)** of $a_{ij}$. Multiplying by $(-1)^{i+j}$ gives the **cofactor ($A_{ij}$)**:',
        ],
        latex: String.raw`A_{ij} = (-1)^{i+j} M_{ij}`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Laplace (Cofactor) Expansion — Any Size',
        body: [
          'An $n \\times n$ determinant can be expanded along any fixed row $i$ or fixed column $j$. To minimize work, always choose the row or column with the **most zeros**.',
        ],
        latex: String.raw`\det(A) = \sum_{j=1}^{n} a_{ij} A_{ij} = \sum_{i=1}^{n} a_{ij} A_{ij}`,
      },
    ],
    workedExamples: [
      {
        id: 'ch3-t1-ex-01',
        title: '3×3 Determinant Using Sarrus’ Rule',
        problem: String.raw`$$A = \begin{bmatrix} 2 & -1 & 3 \\ 1 & 0 & 4 \\ -2 & 5 & 1 \end{bmatrix}$$ Compute $\det(A)$ using Sarrus’ rule.`,
        steps: [
          'Positive products: $2(0)(1) + (-1)(4)(-2) + 3(1)(5) = 0 + 8 + 15 = 23$.',
          'Negative products: $3(0)(-2) + 2(4)(5) + (-1)(1)(1) = 0 + 40 - 1 = 39$.',
          '$\\det(A) = 23 - 39 = -16$.',
        ],
        finalAnswer: '$\\det(A) = -16$.',
      },
      {
        id: 'ch3-t1-ex-02',
        title: 'Cofactor Expansion Along the Sparsest Column',
        problem: String.raw`Evaluate the $4 \times 4$ determinant of $$B = \begin{bmatrix} 3 & 0 & -1 & 2 \\ 1 & 4 & 0 & 0 \\ -2 & 0 & 3 & 1 \\ 5 & 0 & 2 & -1 \end{bmatrix}$$ by expanding along the column with the most zeros.`,
        steps: [
          'Column 2 contains three zeros; expand along it: $\\det(B) = 4(-1)^{2+2} M_{22} = 4 M_{22}$.',
          String.raw`$M_{22} = \begin{vmatrix} 3 & -1 & 2 \\ -2 & 3 & 1 \\ 5 & 2 & -1 \end{vmatrix}$.`,
          'By Sarrus: positive sum $= -9 - 5 - 8 = -22$; negative sum $= 30 + 6 - 2 = 34$.',
          '$M_{22} = -22 - 34 = -56 \\implies \\det(B) = 4(-56) = -224$.',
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
          String.raw`Delete row 2 and column 3: $M_{23} = \begin{vmatrix} 1 & 3 \\ -1 & 2 \end{vmatrix} = 1(2) - 3(-1) = 5$.`,
          'Sign factor $(-1)^{2+3} = -1$, so $A_{23} = -5$.',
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
        type: 'callout',
        kind: 'property',
        title: 'Nine Fundamental Determinant Properties',
        body: [
          'For $n \\times n$ square matrices $A, B$ and scalar $k \\in \\mathbb{R}$:',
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
        kind: 'theorem',
        title: 'Determinant of Triangular Matrices',
        body: [
          'The determinant of any upper triangular, lower triangular, or diagonal matrix equals the **product of its main diagonal entries**:',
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
    ],
    workedExamples: [
      {
        id: 'ch3-t2-ex-01',
        title: 'Evaluating Determinants via Properties',
        problem: String.raw`Suppose $A$ and $B$ are invertible $3 \times 3$ matrices satisfying $\det(A) = 4$ and $\det(B) = -3$. Use determinant properties to evaluate $\det(2 A^T B^{-1})$.`,
        steps: [
          'By Property 5 ($n = 3$): $\\det(2 A^T B^{-1}) = 2^3 \\det(A^T B^{-1}) = 8 \\det(A^T B^{-1})$.',
          'By Properties 9 and 1: $8 \\det(A^T) \\det(B^{-1}) = 8 \\det(A) \\frac{1}{\\det(B)}$.',
          'Substitute: $8 \\cdot 4 \\cdot \\left(-\\frac{1}{3}\\right) = -\\frac{32}{3}$.',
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
          String.raw`$R_1 \leftrightarrow R_2$ (sign flips): $\det(M) = -\begin{vmatrix} 1 & -1 & 3 \\ 0 & 2 & 1 \\ 2 & 0 & 1 \end{vmatrix}$.`,
          String.raw`$-2R_1 + R_3 \to R_3$: $-\begin{vmatrix} 1 & -1 & 3 \\ 0 & 2 & 1 \\ 0 & 2 & -5 \end{vmatrix}$.`,
          String.raw`$-R_2 + R_3 \to R_3$: $-\begin{vmatrix} 1 & -1 & 3 \\ 0 & 2 & 1 \\ 0 & 0 & -6 \end{vmatrix} = -(1 \cdot 2 \cdot (-6)) = 12$.`,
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
        kind: 'tip',
        title: 'Most Common Exam Mistake: Forgetting the Transpose',
        body: [
          'Always remember to take the transpose: $\\operatorname{adj}(A) = [A_{ij}]^T$ — the cofactors of row 1 form **column 1** of $\\operatorname{adj}(A)$.',
        ],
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
    ],
    workedExamples: [
      {
        id: 'ch3-t3-ex-01',
        title: '3×3 Inverse via the Adjoint Matrix',
        problem: String.raw`$$A = \begin{bmatrix} 1 & 2 & 0 \\ 0 & 1 & 3 \\ 2 & 0 & 1 \end{bmatrix}$$ Find $\operatorname{adj}(A)$ and $A^{-1}$.`,
        steps: [
          '$\\det(A)$ along row 1: $1(1 - 0) - 2(0 - 6) = 13 \\ne 0$.',
          'Cofactors: $A_{11}=1, A_{12}=6, A_{13}=-2$; $A_{21}=-2, A_{22}=1, A_{23}=4$; $A_{31}=6, A_{32}=-3, A_{33}=1$.',
          String.raw`Take the **transpose**: $\operatorname{adj}(A) = \begin{bmatrix} 1 & -2 & 6 \\ 6 & 1 & -3 \\ -2 & 4 & 1 \end{bmatrix}$.`,
          'Therefore $A^{-1} = \\frac{1}{13}\\operatorname{adj}(A)$.',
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
          '$\\det(B) \\det(\\operatorname{adj}(B)) = \\det(\\det(B) I_3) = (\\det B)^3$.',
          'Dividing by $\\det(B) \\ne 0$: $\\det(\\operatorname{adj}(B)) = (\\det B)^2 = 5^2 = 25$.',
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
        type: 'callout',
        kind: 'theorem',
        title: 'Cramer’s Rule',
        body: [
          'For an $n \\times n$ linear system $A\\mathbf{x} = \\mathbf{b}$ with $D = \\det(A) \\ne 0$, there is a **unique solution**. Letting $D_j$ be the determinant obtained by replacing column $j$ of $A$ with $\\mathbf{b}$:',
        ],
        latex: String.raw`x_j = \frac{D_j}{D} \qquad (j = 1, 2, \dots, n)`,
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'When Is It Practical?',
        body: [
          'Cramer’s rule is particularly convenient when you need only a **single unknown** or work with symbolic parameters. If $D = 0$, Cramer’s rule **cannot be applied** (the system has either no solution or infinitely many).',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch3-t4-ex-01',
        title: 'Solving a 3×3 System with Cramer’s Rule',
        problem: String.raw`$$\begin{cases} x + y - z = 2 \\ 2x - y + z = 1 \\ x + 2y + z = 6 \end{cases}$$ Solve using Cramer’s rule.`,
        steps: [
          String.raw`$D = \begin{vmatrix} 1 & 1 & -1 \\ 2 & -1 & 1 \\ 1 & 2 & 1 \end{vmatrix} = (-1 + 1 - 4) - (1 + 2 + 2) = -9 \ne 0$.`,
          String.raw`$D_x = \begin{vmatrix} 2 & 1 & -1 \\ 1 & -1 & 1 \\ 6 & 2 & 1 \end{vmatrix} = 2 - 11 = -9 \implies x = \frac{-9}{-9} = 1$.`,
          String.raw`$D_y = \begin{vmatrix} 1 & 2 & -1 \\ 2 & 1 & 1 \\ 1 & 6 & 1 \end{vmatrix} = -9 - 9 = -18 \implies y = \frac{-18}{-9} = 2$.`,
          String.raw`$D_z = \begin{vmatrix} 1 & 1 & 2 \\ 2 & -1 & 1 \\ 1 & 2 & 6 \end{vmatrix} = 3 - 12 = -9 \implies z = \frac{-9}{-9} = 1$.`,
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
          String.raw`$D = \begin{vmatrix} 3 & 4 \\ 2 & -1 \end{vmatrix} = -3 - 8 = -11$.`,
          String.raw`$D_y = \begin{vmatrix} 3 & 10 \\ 2 & 3 \end{vmatrix} = 9 - 20 = -11$.`,
          '$y = \\frac{-11}{-11} = 1$.',
        ],
        answer: '$y = 1$.',
      },
    ],
  },
];
