import type { TopicContent } from '../../../types/curriculum';

export const CH01_TOPICS_EN: TopicContent[] = [
  {
    id: 'ch1-t1',
    chapterId: 'ch1',
    number: '1.1',
    title: 'Matrices and Basic Types',
    shortSummary: 'Order, equality, trace, and definitions of special square matrix types.',
    pdfPages: 'PDF pp. 1–5',
    blocks: [
      {
        type: 'paragraph',
        text: 'In linear algebra, data, systems of equations, and geometric transformations are expressed using rectangular tables of numbers called **matrices**.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Matrix and Order',
        body: [
          'A rectangular array of numbers with $m$ rows and $n$ columns is called a **matrix** of order (size) $m \\times n$. Matrices are usually denoted by uppercase letters ($A, B, C$), and their entries by lowercase letters with double subscripts ($a_{ij}$: the entry in row $i$, column $j$).',
        ],
        latex: String.raw`A = [a_{ij}]_{m\times n} = \begin{bmatrix} a_{11} & a_{12} & \cdots & a_{1n} \\ a_{21} & a_{22} & \cdots & a_{2n} \\ \vdots & \vdots & \ddots & \vdots \\ a_{m1} & a_{m2} & \cdots & a_{mn} \end{bmatrix}`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Equality of Matrices',
        body: [
          'Two matrices $A = [a_{ij}]$ and $B = [b_{ij}]$ are equal if and only if they have the **same order** ($m \\times n$) and all corresponding entries are equal ($a_{ij} = b_{ij}$ for all $i, j$).',
        ],
      },
      {
        type: 'heading',
        text: 'Basic Matrix Types',
      },
      {
        type: 'table',
        headers: ['Matrix Type', 'Defining Condition', 'Short Notation / Example'],
        rows: [
          ['Zero matrix', 'All entries are $0$ ($a_{ij} = 0$)', String.raw`$0_{2\times 2} = \begin{bmatrix}0&0\\0&0\end{bmatrix}$`],
          ['Row matrix', 'Contains only $1$ row ($1 \\times n$)', String.raw`$\begin{bmatrix}4 & -1 & 7\end{bmatrix}$`],
          ['Column matrix', 'Contains only $1$ column ($m \\times 1$)', String.raw`$\begin{bmatrix}2\\-3\\5\end{bmatrix}$`],
          ['Square matrix', 'Equal numbers of rows and columns ($m = n$)', 'Square matrix of order $n$'],
          ['Upper triangular', 'Zero below the main diagonal ($i > j \\Rightarrow a_{ij}=0$)', String.raw`$\begin{bmatrix}3&-2\\0&5\end{bmatrix}$`],
          ['Lower triangular', 'Zero above the main diagonal ($i < j \\Rightarrow a_{ij}=0$)', String.raw`$\begin{bmatrix}4&0\\7&-1\end{bmatrix}$`],
          ['Diagonal matrix', 'Zero everywhere off the main diagonal ($i \\ne j \\Rightarrow a_{ij}=0$)', String.raw`$\begin{bmatrix}2&0&0\\0&-5&0\\0&0&6\end{bmatrix}$`],
          ['Scalar matrix', 'Diagonal matrix with all diagonal entries equal to a constant $c$', '$c I_n$'],
          ['Identity matrix ($I_n$)', 'Square matrix with $1$s on the main diagonal and $0$s elsewhere', String.raw`$I_2 = \begin{bmatrix}1&0\\0&1\end{bmatrix}$`],
        ],
        caption: 'Note: A single-entry $1 \\times 1$ array (e.g. $[7]$) is a valid matrix. Every diagonal matrix is both upper and lower triangular.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Main Diagonal and Trace',
        body: [
          'In an $n \\times n$ square matrix $A$, the entries $a_{11}, a_{22}, \\dots, a_{nn}$ form the **main diagonal**. Their sum is called the **trace** of $A$, written $\\operatorname{tr}(A)$.',
        ],
        latex: String.raw`\operatorname{tr}(A) = a_{11} + a_{22} + \cdots + a_{nn} = \sum_{i=1}^{n} a_{ii}`,
      },
    ],
    workedExamples: [
      {
        id: 'ch1-t1-ex-01',
        title: 'Finding Unknowns from Matrix Equality',
        problem: String.raw`$$A = \begin{bmatrix} x + 2 & 3y - 1 \\ 4 & z^2 \end{bmatrix}, \quad B = \begin{bmatrix} 7 & 8 \\ 4 & 9 \end{bmatrix}$$ If $A = B$, find $x, y$, and $z$.`,
        steps: [
          'Both matrices are $2 \\times 2$. Equate corresponding entries.',
          '$a_{11} = b_{11} \\Rightarrow x + 2 = 7 \\Rightarrow x = 5$.',
          '$a_{12} = b_{12} \\Rightarrow 3y - 1 = 8 \\Rightarrow 3y = 9 \\Rightarrow y = 3$.',
          '$a_{22} = b_{22} \\Rightarrow z^2 = 9 \\Rightarrow z = 3$ or $z = -3$.',
          '$a_{21} = b_{21} = 4$ is already satisfied.',
        ],
        finalAnswer: '$x = 5$, $y = 3$, $z = \\pm 3$.',
      },
      {
        id: 'ch1-t1-ex-02',
        title: 'Identifying Matrix Type and Trace',
        problem: String.raw`$$M = \begin{bmatrix} 5 & -2 & 8 \\ 0 & -1 & 4 \\ 0 & 0 & 3 \end{bmatrix}$$ Find the order, type, and trace of $M$.`,
        steps: [
          '$M$ has $3$ rows and $3$ columns, so it is a $3 \\times 3$ square matrix.',
          'All entries below the main diagonal ($m_{21}=m_{31}=m_{32}=0$) are zero, so $M$ is an **upper triangular matrix**.',
          'Sum the main diagonal entries: $\\operatorname{tr}(M) = 5 + (-1) + 3 = 7$.',
        ],
        finalAnswer: '$3 \\times 3$ upper triangular matrix and $\\operatorname{tr}(M) = 7$.',
      },
    ],
    tryIt: [
      {
        id: 'ch1-t1-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$$K = \begin{bmatrix} a - 3 & 0 & 0 \\ 0 & 2b + 1 & 0 \\ 0 & 0 & 7 \end{bmatrix}$$ What must $a$ and $b$ be for $K$ to be a **scalar matrix**? What is $\operatorname{tr}(K)$?`,
        hint: 'In a scalar matrix, all main diagonal entries must be equal.',
        steps: [
          'All off-diagonal entries are already $0$, so $K$ is diagonal.',
          'For a scalar matrix, $a - 3 = 2b + 1 = 7$.',
          '$a - 3 = 7 \\Rightarrow a = 10$ and $2b + 1 = 7 \\Rightarrow 2b = 6 \\Rightarrow b = 3$.',
          'Thus $K = 7I_3$ and $\\operatorname{tr}(K) = 7 + 7 + 7 = 21$.',
        ],
        answer: '$a = 10$, $b = 3$, and $\\operatorname{tr}(K) = 21$.',
      },
      {
        id: 'ch1-t1-try-02',
        difficulty: 'Orta',
        prompt: String.raw`Write out the $2 \times 3$ matrix $A$ whose entries are defined by $a_{ij} = 2i - j^2$.`,
        hint: 'Let $i \\in \\{1, 2\\}$ denote the row index and $j \\in \\{1, 2, 3\\}$ the column index.',
        steps: [
          'Row 1 ($i=1$): $a_{11} = 2(1) - 1^2 = 1$, $a_{12} = 2(1) - 2^2 = -2$, $a_{13} = 2(1) - 3^2 = -7$.',
          'Row 2 ($i=2$): $a_{21} = 2(2) - 1^2 = 3$, $a_{22} = 2(2) - 2^2 = 0$, $a_{23} = 2(2) - 3^2 = -5$.',
        ],
        answer: String.raw`$A = \begin{bmatrix} 1 & -2 & -7 \\ 3 & 0 & -5 \end{bmatrix}$.`,
      },
    ],
  },
  {
    id: 'ch1-t2',
    chapterId: 'ch1',
    number: '1.2',
    title: 'Addition, Subtraction, and Scalar Multiplication',
    shortSummary: 'Entrywise operations on matrices of equal order and core algebraic laws.',
    pdfPages: 'PDF pp. 5–8',
    blocks: [
      {
        type: 'paragraph',
        text: 'Matrix addition and subtraction are only defined for matrices of the **exact same order**. The resulting matrix keeps that same order.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Addition, Subtraction, and Scalar Multiplication',
        body: [
          'Let $A = [a_{ij}]$ and $B = [b_{ij}]$ be $m \\times n$ matrices and $\\lambda \\in \\mathbb{R}$ be a scalar:',
        ],
        latex: String.raw`A + B = [a_{ij} + b_{ij}], \quad A - B = [a_{ij} - b_{ij}], \quad \lambda A = [\lambda a_{ij}]`,
      },
      {
        type: 'paragraph',
        text: 'In particular, $(-1)A = -A$ is called the **negative (additive inverse)** of $A$ and satisfies $A + (-A) = 0$.',
      },
      {
        type: 'callout',
        kind: 'property',
        title: 'Fundamental Algebraic Laws',
        body: [
          'For matrices $A, B, C$ of the same order and scalars $r, s \\in \\mathbb{R}$:',
        ],
        latex: String.raw`\begin{aligned}
1.\ & A + 0 = 0 + A = A \quad \text{(additive identity)} \\
2.\ & A + B = B + A \quad \text{(commutativity)} \\
3.\ & (A + B) + C = A + (B + C) \quad \text{(associativity)} \\
4.\ & A + (-A) = 0 \quad \text{(additive inverse)} \\
5.\ & r(A + B) = rA + rB \\
6.\ & (r + s)A = rA + sA \\
7.\ & (rs)A = r(sA) \\
8.\ & 1 \cdot A = A
\end{aligned}`,
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Dimension Check',
        body: [
          'For instance, a $2 \\times 3$ matrix and a $3 \\times 2$ matrix **cannot be added or subtracted**. However, any matrix can be multiplied by any real scalar.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch1-t2-ex-01',
        title: 'Computing a Linear Combination',
        problem: String.raw`Given the $2 \times 3$ matrices $$A = \begin{bmatrix} 2 & -1 & 3 \\ 0 & 4 & -2 \end{bmatrix}, \quad B = \begin{bmatrix} -1 & 5 & 1 \\ 3 & -2 & 6 \end{bmatrix}$$ evaluate the linear combination $3A - 2B$ entry by entry.`,
        steps: [
          String.raw`Scale each matrix: $3A = \begin{bmatrix} 6 & -3 & 9 \\ 0 & 12 & -6 \end{bmatrix}$ and $2B = \begin{bmatrix} -2 & 10 & 2 \\ 6 & -4 & 12 \end{bmatrix}$.`,
          'Subtract entrywise: $6-(-2)=8$, $-3-10=-13$, $9-2=7$; second row: $0-6=-6$, $12-(-4)=16$, $-6-12=-18$.',
        ],
        finalAnswer: String.raw`$3A - 2B = \begin{bmatrix} 8 & -13 & 7 \\ -6 & 16 & -18 \end{bmatrix}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch1-t2-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Solve the matrix equation $$2X + \begin{bmatrix} 4 & -2 \\ 6 & 0 \end{bmatrix} = \begin{bmatrix} 10 & 4 \\ -2 & 8 \end{bmatrix}$$ for $X$.`,
        hint: 'Subtract the known matrix from the right-hand side, then multiply by $\\frac{1}{2}$.',
        steps: [
          String.raw`$2X = \begin{bmatrix} 10 & 4 \\ -2 & 8 \end{bmatrix} - \begin{bmatrix} 4 & -2 \\ 6 & 0 \end{bmatrix} = \begin{bmatrix} 6 & 6 \\ -8 & 8 \end{bmatrix}$.`,
          String.raw`Divide every entry by $2$: $X = \begin{bmatrix} 3 & 3 \\ -4 & 4 \end{bmatrix}$.`,
        ],
        answer: String.raw`$X = \begin{bmatrix} 3 & 3 \\ -4 & 4 \end{bmatrix}$.`,
      },
    ],
  },
  {
    id: 'ch1-t3',
    chapterId: 'ch1',
    number: '1.3',
    title: 'Transpose, Symmetric, and Skew-Symmetric Matrices',
    shortSummary: 'Swapping rows and columns, transpose rules, and symmetry classes.',
    pdfPages: 'PDF pp. 8–9',
    blocks: [
      {
        type: 'callout',
        kind: 'definition',
        title: 'Transpose Matrix',
        body: [
          'Let $A = [a_{ij}]$ be an $m \\times n$ matrix. The $n \\times m$ matrix obtained by writing the rows of $A$ as columns is called the **transpose** of $A$, denoted $A^T$. Thus $(A^T)_{ij} = a_{ji}$.',
        ],
      },
      {
        type: 'callout',
        kind: 'property',
        title: 'Properties of the Transpose',
        body: [
          'For matrices $A, B$ of compatible orders and any scalar $\\lambda \\in \\mathbb{R}$:',
        ],
        latex: String.raw`(A^T)^T = A, \quad (A + B)^T = A^T + B^T, \quad (\lambda A)^T = \lambda A^T, \quad (AB)^T = B^T A^T`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Symmetric and Skew-Symmetric Matrices',
        body: [
          'For a square matrix $A$:',
          '- If $A^T = A$ (i.e., $a_{ij} = a_{ji}$), $A$ is **symmetric**.',
          '- If $A^T = -A$ (i.e., $a_{ij} = -a_{ji}$), $A$ is **skew-symmetric (antisymmetric)**. Setting $i = j$ gives $a_{ii} = -a_{ii}$, so **every main diagonal entry of a skew-symmetric matrix must be zero.**',
        ],
      },
      {
        type: 'callout',
        kind: 'correction',
        title: 'Source PDF Correction Note (p. 9)',
        body: [
          'On page 9 of the source notes, the skew-symmetric matrix example prints $b_{11} = 1$. Since $B^T = -B$ forces every diagonal entry to vanish, $b_{11}$ must be $0$. Corrected matrix:',
        ],
        latex: String.raw`B = \begin{bmatrix} 0 & 3 & 2 \\ -3 & 0 & -3 \\ -2 & 3 & 0 \end{bmatrix}`,
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Useful Decomposition',
        body: [
          'Every square matrix $A$ can be written uniquely as the sum of a symmetric matrix and a skew-symmetric matrix: $A = \\frac{1}{2}(A + A^T) + \\frac{1}{2}(A - A^T)$.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch1-t3-ex-01',
        title: 'Decomposing into Symmetric and Skew-Symmetric Parts',
        problem: String.raw`$$A = \begin{bmatrix} 4 & 7 \\ 1 & -2 \end{bmatrix}$$ Write $A$ as the sum of a symmetric matrix $S$ and a skew-symmetric matrix $K$.`,
        steps: [
          String.raw`$A^T = \begin{bmatrix} 4 & 1 \\ 7 & -2 \end{bmatrix}$.`,
          String.raw`Symmetric part: $S = \frac{1}{2}(A + A^T) = \frac{1}{2}\begin{bmatrix} 8 & 8 \\ 8 & -4 \end{bmatrix} = \begin{bmatrix} 4 & 4 \\ 4 & -2 \end{bmatrix}$. Indeed $S^T = S$.`,
          String.raw`Skew-symmetric part: $K = \frac{1}{2}(A - A^T) = \frac{1}{2}\begin{bmatrix} 0 & 6 \\ -6 & 0 \end{bmatrix} = \begin{bmatrix} 0 & 3 \\ -3 & 0 \end{bmatrix}$. Indeed $K^T = -K$.`,
          String.raw`Check: $S + K = \begin{bmatrix} 4 & 4+3 \\ 4-3 & -2 \end{bmatrix} = A$.`,
        ],
        finalAnswer: String.raw`$S = \begin{bmatrix} 4 & 4 \\ 4 & -2 \end{bmatrix}$, $K = \begin{bmatrix} 0 & 3 \\ -3 & 0 \end{bmatrix}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch1-t3-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$$T = \begin{bmatrix} a - 2 & 5 & -c \\ b + 1 & 0 & 4 \\ 3 & -4 & d \end{bmatrix}$$ Find $a, b, c, d$ so that $T$ is **skew-symmetric**.`,
        hint: 'Use $t_{ii} = 0$ and $t_{ij} = -t_{ji}$.',
        steps: [
          'The main diagonal must be zero: $a - 2 = 0 \\Rightarrow a = 2$ and $d = 0$.',
          'Opposite off-diagonal entries have opposite signs: $b + 1 = -5 \\Rightarrow b = -6$.',
          'Similarly, $-c = -3 \\Rightarrow c = 3$.',
        ],
        answer: '$a = 2$, $b = -6$, $c = 3$, $d = 0$.',
      },
    ],
  },
  {
    id: 'ch1-t4',
    chapterId: 'ch1',
    number: '1.4',
    title: 'Matrix Multiplication and Inverse Matrices',
    shortSummary: 'Multiplication rule, non-commutativity, zero divisors, and invertibility.',
    pdfPages: 'PDF pp. 9–16',
    blocks: [
      {
        type: 'callout',
        kind: 'definition',
        title: 'Matrix Multiplication',
        body: [
          'Let $A$ be an $n \\times m$ matrix and $B$ be an $m \\times k$ matrix. For $AB$ to be defined, **the number of columns of $A$ must equal the number of rows of $B$**. The product $C = AB$ has order $n \\times k$ with entries:',
        ],
        latex: String.raw`c_{ij} = \sum_{r=1}^{m} a_{ir} b_{rj} = a_{i1}b_{1j} + a_{i2}b_{2j} + \cdots + a_{im}b_{mj}`,
      },
      {
        type: 'callout',
        kind: 'property',
        title: 'Properties and Common Pitfalls',
        body: [
          'For matrices of compatible sizes:',
          '- $A(BC) = (AB)C$ (associativity)',
          '- $A(B+C) = AB + AC$ and $(A+B)C = AC + BC$ (distributivity)',
          '- $A I_m = A$ and $I_n A = A$ (identity element)',
          '- **Warning:** In general, $AB \\ne BA$ (not commutative). In the special case where two square matrices satisfy $AB = BA$, they are called **commuting (commutative) matrices**.',
          '- **Matrix powers:** For an $n \\times n$ square matrix $A$ and nonnegative integers $p, q$, we define $A^0 = I_n$, $A^1 = A$, and $A^p = \\underbrace{A \\cdots A}_{p\\text{ times}}$. The exponent rules $A^p A^q = A^{p+q}$ and $(A^p)^q = A^{pq}$ hold.',
          '- **Warning:** $AB = 0$ does **not** imply $A = 0$ or $B = 0$ (zero divisors exist).',
          '- **Warning:** $AB = AC$ (with $A \\ne 0$) does **not** imply $B = C$ (cancellation generally fails).',
        ],
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Inverse Matrix (Regular / Nonsingular vs. Singular)',
        body: [
          'Let $A$ be an $n \\times n$ square matrix. If there exists a matrix $B$ such that $AB = BA = I_n$, then $B$ is called the **inverse** of $A$ and is written $A^{-1}$. In this case $A$ is **invertible (nonsingular / regular)**; otherwise $A$ is **singular**. When an inverse exists, it is **unique**.',
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Inverse of a 2×2 Matrix',
        body: [
          String.raw`$A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$ is invertible if and only if $ad - bc \ne 0$, in which case:`,
        ],
        latex: String.raw`A^{-1} = \frac{1}{ad - bc} \begin{bmatrix} d & -b \\ -c & a \end{bmatrix}`,
      },
      {
        type: 'list',
        items: [
          '$(A^{-1})^{-1} = A$',
          '$(AB)^{-1} = B^{-1}A^{-1}$ (**order reverses**)',
          '$(A^n)^{-1} = (A^{-1})^n = A^{-n}$ (for nonnegative integer $n$)',
          '$(cA)^{-1} = c^{-1}A^{-1}$ (for scalar $c \\ne 0$)',
          '$(A^T)^{-1} = (A^{-1})^T$',
        ],
      },
      {
        type: 'callout',
        kind: 'correction',
        title: 'Source PDF Correction Note (p. 16)',
        body: [
          'In item (iii) of the theorem on page 16 of the source PDF, the inverse exponent and $c \\ne 0$ condition are omitted, printing $(c \\cdot A) = c^{-1}A^{-1}$. The correct identity is: for $c \\ne 0$, $(cA)^{-1} = c^{-1}A^{-1}$.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch1-t4-ex-01',
        title: 'Order Matters in Matrix Multiplication',
        problem: String.raw`$$A = \begin{bmatrix} 2 & -1 \\ 3 & 0 \end{bmatrix}, \quad B = \begin{bmatrix} 1 & 4 \\ -2 & 5 \end{bmatrix}$$ Compute and compare $AB$ and $BA$.`,
        steps: [
          String.raw`$AB = \begin{bmatrix} 2(1)+(-1)(-2) & 2(4)+(-1)(5) \\ 3(1)+0(-2) & 3(4)+0(5) \end{bmatrix} = \begin{bmatrix} 4 & 3 \\ 3 & 12 \end{bmatrix}$.`,
          String.raw`$BA = \begin{bmatrix} 1(2)+4(3) & 1(-1)+4(0) \\ -2(2)+5(3) & -2(-1)+5(0) \end{bmatrix} = \begin{bmatrix} 14 & -1 \\ 11 & 2 \end{bmatrix}$.`,
          'Clearly $AB \\ne BA$.',
        ],
        finalAnswer: String.raw`$AB = \begin{bmatrix} 4 & 3 \\ 3 & 12 \end{bmatrix}$, $BA = \begin{bmatrix} 14 & -1 \\ 11 & 2 \end{bmatrix}$ ($AB \ne BA$).`,
      },
      {
        id: 'ch1-t4-ex-02',
        title: '2×2 Inverse Verification',
        problem: String.raw`$$P = \begin{bmatrix} 3 & 2 \\ 4 & 3 \end{bmatrix}$$ Find $P^{-1}$ and verify that $P P^{-1} = I_2$.`,
        steps: [
          'Compute $ad - bc = 3(3) - 2(4) = 9 - 8 = 1 \\ne 0$, so $P$ is invertible.',
          String.raw`Swap the main diagonal and negate the off-diagonal: $P^{-1} = \frac{1}{1}\begin{bmatrix} 3 & -2 \\ -4 & 3 \end{bmatrix}$.`,
          String.raw`Check: $\begin{bmatrix} 3 & 2 \\ 4 & 3 \end{bmatrix}\begin{bmatrix} 3 & -2 \\ -4 & 3 \end{bmatrix} = \begin{bmatrix} 9-8 & -6+6 \\ 12-12 & -8+9 \end{bmatrix} = I_2$.`,
        ],
        finalAnswer: String.raw`$P^{-1} = \begin{bmatrix} 3 & -2 \\ -4 & 3 \end{bmatrix}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch1-t4-try-01',
        difficulty: 'Orta',
        prompt: String.raw`For $$A = \begin{bmatrix} 2 & 5 \\ 1 & 3 \end{bmatrix}$$ find $(2A)^{-1}$.`,
        hint: 'Find $A^{-1}$ first and apply $(cA)^{-1} = c^{-1}A^{-1}$.',
        steps: [
          String.raw`$ad - bc = 2(3) - 5(1) = 1$, so $A^{-1} = \begin{bmatrix} 3 & -5 \\ -1 & 2 \end{bmatrix}$.`,
          String.raw`$(2A)^{-1} = \frac{1}{2}A^{-1} = \begin{bmatrix} 3/2 & -5/2 \\ -1/2 & 1 \end{bmatrix}$.`,
        ],
        answer: String.raw`$(2A)^{-1} = \begin{bmatrix} 3/2 & -5/2 \\ -1/2 & 1 \end{bmatrix}$.`,
      },
      {
        id: 'ch1-t4-try-02',
        difficulty: 'Temel',
        prompt: String.raw`Compute $AB$ for the nonzero $2 \times 2$ matrices $A = \begin{bmatrix} 2 & -4 \\ -1 & 2 \end{bmatrix}$ and $B = \begin{bmatrix} 2 & 6 \\ 1 & 3 \end{bmatrix}$.`,
        steps: [
          '$c_{11} = 2(2)+(-4)(1) = 0$, $c_{12} = 2(6)+(-4)(3) = 0$.',
          '$c_{21} = (-1)(2)+2(1) = 0$, $c_{22} = (-1)(6)+2(3) = 0$.',
          'The product of two nonzero matrices equals the zero matrix.',
        ],
        answer: String.raw`$AB = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$.`,
      },
    ],
  },
  {
    id: 'ch1-t5',
    chapterId: 'ch1',
    number: '1.5',
    title: 'Partitioned (Block) Matrices',
    shortSummary: 'Adding, scaling, and multiplying large matrices using sub-blocks.',
    pdfPages: 'PDF pp. 17–21',
    blocks: [
      {
        type: 'paragraph',
        text: 'Dividing a large matrix with horizontal and vertical lines into smaller submatrices (**blocks**) is called **partitioning**. This is especially useful when matrices contain large zero blocks.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Block Matrix Notation',
        body: [
          'A matrix $A$ can be partitioned into submatrices $A_{ij}$:',
        ],
        latex: String.raw`A = \begin{bmatrix} A_{11} & A_{12} \\ A_{21} & A_{22} \end{bmatrix}`,
      },
      {
        type: 'callout',
        kind: 'property',
        title: 'Block Matrix Operations',
        body: [
          '1. **Addition (and Subtraction):** Corresponding blocks $A_{ij}$ and $B_{ij}$ must have the same size. Then $(A+B)_{ij} = A_{ij} + B_{ij}$.',
          '2. **Scalar Multiplication:** Multiply each block by the scalar: $(\\lambda A)_{ij} = \\lambda A_{ij}$.',
          '3. **Multiplication:** Column partitions of $A$ must match row partitions of $B$ so each block product $A_{ir} B_{rj}$ is defined. Multiply blocks as if they were scalars, **preserving multiplication order** ($A_{ir} B_{rj} \\ne B_{rj} A_{ir}$).',
        ],
        latex: String.raw`\begin{bmatrix} A_{11} & A_{12} \\ A_{21} & A_{22} \end{bmatrix}\begin{bmatrix} B_{11} & B_{12} \\ B_{21} & B_{22} \end{bmatrix} = \begin{bmatrix} A_{11}B_{11}+A_{12}B_{21} & A_{11}B_{12}+A_{12}B_{22} \\ A_{21}B_{11}+A_{22}B_{21} & A_{21}B_{12}+A_{22}B_{22} \end{bmatrix}`,
      },
    ],
    workedExamples: [
      {
        id: 'ch1-t5-ex-01',
        title: 'Multiplying Block Diagonal Matrices',
        problem: String.raw`Partition these two $4 \times 4$ block-diagonal matrices into $2 \times 2$ sub-blocks and multiply them: $$A = \begin{bmatrix} 1 & 2 & 0 & 0 \\ 0 & 3 & 0 & 0 \\ 0 & 0 & 2 & 1 \\ 0 & 0 & -1 & 4 \end{bmatrix}, \quad B = \begin{bmatrix} 2 & -1 & 0 & 0 \\ 1 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 3 & 2 \end{bmatrix}$$`,
        steps: [
          String.raw`Write $A = \begin{bmatrix} A_1 & 0 \\ 0 & A_2 \end{bmatrix}$ and $B = \begin{bmatrix} B_1 & 0 \\ 0 & B_2 \end{bmatrix}$.`,
          String.raw`Block product: $AB = \begin{bmatrix} A_1 B_1 & 0 \\ 0 & A_2 B_2 \end{bmatrix}$.`,
          String.raw`$A_1 B_1 = \begin{bmatrix} 1 & 2 \\ 0 & 3 \end{bmatrix}\begin{bmatrix} 2 & -1 \\ 1 & 0 \end{bmatrix} = \begin{bmatrix} 4 & -1 \\ 3 & 0 \end{bmatrix}$.`,
          String.raw`$A_2 B_2 = \begin{bmatrix} 2 & 1 \\ -1 & 4 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 3 & 2 \end{bmatrix} = \begin{bmatrix} 5 & 2 \\ 11 & 8 \end{bmatrix}$.`,
        ],
        finalAnswer: String.raw`$AB = \begin{bmatrix} 4 & -1 & 0 & 0 \\ 3 & 0 & 0 & 0 \\ 0 & 0 & 5 & 2 \\ 0 & 0 & 11 & 8 \end{bmatrix}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch1-t5-try-01',
        difficulty: 'Orta',
        prompt: String.raw`Given $$M = \begin{bmatrix} I_2 & C \\ 0 & I_2 \end{bmatrix}, \quad C = \begin{bmatrix} 2 & -1 \\ 3 & 0 \end{bmatrix}$$ use block multiplication to find $M^2$.`,
        hint: 'Multiply the blocks directly: $I_2 C + C I_2 = 2C$.',
        steps: [
          String.raw`$M^2 = \begin{bmatrix} I_2 & C \\ 0 & I_2 \end{bmatrix}\begin{bmatrix} I_2 & C \\ 0 & I_2 \end{bmatrix} = \begin{bmatrix} I_2^2 + 0 & I_2 C + C I_2 \\ 0 & I_2^2 \end{bmatrix} = \begin{bmatrix} I_2 & 2C \\ 0 & I_2 \end{bmatrix}$.`,
          String.raw`Substitute $2C = \begin{bmatrix} 4 & -2 \\ 6 & 0 \end{bmatrix}$.`,
        ],
        answer: String.raw`$M^2 = \begin{bmatrix} 1 & 0 & 4 & -2 \\ 0 & 1 & 6 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}$.`,
      },
    ],
  },
  {
    id: 'ch1-t6',
    chapterId: 'ch1',
    number: '1.6',
    title: 'Vectors, Norms, and Unit Vectors',
    shortSummary: 'Vector operations in ℝ², ℝ³, and ℝⁿ, Euclidean length, and standard unit vectors.',
    pdfPages: 'PDF pp. 21–33',
    blocks: [
      {
        type: 'paragraph',
        text: 'A **vector** has both magnitude (length) and direction. Algebraically, a vector in $\\mathbb{R}^n$ is written as an ordered $n$-tuple of real numbers (row or column matrix): $\\mathbf{x} = (x_1, x_2, \\dots, x_n)$.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Equality and Operations in ℝⁿ',
        body: [
          'For $\\mathbf{x} = (x_1, \\dots, x_n)$, $\\mathbf{y} = (y_1, \\dots, y_n) \\in \\mathbb{R}^n$ and $c \\in \\mathbb{R}$:',
        ],
        latex: String.raw`\begin{aligned}
\mathbf{x} = \mathbf{y} &\iff x_i = y_i \quad (\forall i = 1,\dots,n) \\
\mathbf{x} + \mathbf{y} &= (x_1 + y_1, \dots, x_n + y_n) \\
\mathbf{x} - \mathbf{y} &= (x_1 - y_1, \dots, x_n - y_n) \\
c\mathbf{x} &= (cx_1, \dots, cx_n)
\end{aligned}`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Eight Properties of Vectors in ℝⁿ',
        body: [
          'For all $\\mathbf{x}, \\mathbf{y}, \\mathbf{z} \\in \\mathbb{R}^n$ and $r, s \\in \\mathbb{R}$:',
        ],
        latex: String.raw`\begin{aligned}
\text{(i)}\ & \mathbf{x}+\mathbf{y}=\mathbf{y}+\mathbf{x} & \text{(v)}\ & r(\mathbf{x}+\mathbf{y})=r\mathbf{x}+r\mathbf{y} \\
\text{(ii)}\ & (\mathbf{x}+\mathbf{y})+\mathbf{z}=\mathbf{x}+(\mathbf{y}+\mathbf{z}) & \text{(vi)}\ & (r+s)\mathbf{x}=r\mathbf{x}+s\mathbf{x} \\
\text{(iii)}\ & \mathbf{x}+\mathbf{0}=\mathbf{0}+\mathbf{x}=\mathbf{x} & \text{(vii)}\ & (rs)\mathbf{x}=r(s\mathbf{x}) \\
\text{(iv)}\ & \mathbf{x}+(-\mathbf{x})=\mathbf{0} & \text{(viii)}\ & 1\cdot\mathbf{x}=\mathbf{x}
\end{aligned}`,
      },
      {
        type: 'paragraph',
        text: 'Geometrically in $\\mathbb{R}^2$, vector addition follows the **parallelogram rule** (or tip-to-tail rule). Subtraction is defined as $\\mathbf{x} - \\mathbf{y} = \\mathbf{x} + (-\\mathbf{y})$.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Norm (Length), Distance, and Unit Vector',
        body: [
          'The **Euclidean norm (length)** of $\\mathbf{x} = (x_1, x_2, \\dots, x_n) \\in \\mathbb{R}^n$ and the **Euclidean distance** between $\\mathbf{x}, \\mathbf{y} \\in \\mathbb{R}^n$ are given below. A vector of length $1$ is a **unit vector**. Dividing a nonzero vector by its norm to obtain a unit vector in the same direction is called **normalization**.',
        ],
        latex: String.raw`\|\mathbf{x}\| = \sqrt{x_1^2 + x_2^2 + \cdots + x_n^2}, \qquad d(\mathbf{x}, \mathbf{y}) = \|\mathbf{x} - \mathbf{y}\|, \qquad \mathbf{u} = \frac{1}{\|\mathbf{x}\|}\mathbf{x}`,
      },
      {
        type: 'callout',
        kind: 'property',
        title: 'Norm Properties and Standard Unit Vectors',
        body: [
          '- $\\|\\mathbf{x}\\| \\ge 0$, and $\\|\\mathbf{x}\\| = 0 \\iff \\mathbf{x} = \\mathbf{0}$.',
          '- $\\|c\\mathbf{x}\\| = |c| \\cdot \\|\\mathbf{x}\\|$.',
          '- The **standard unit vectors** of $\\mathbb{R}^n$ are $\\mathbf{e}_1 = (1,0,\\dots,0), \\mathbf{e}_2 = (0,1,\\dots,0), \\dots, \\mathbf{e}_n = (0,\\dots,0,1)$. Every vector writes uniquely as $\\mathbf{x} = x_1\\mathbf{e}_1 + x_2\\mathbf{e}_2 + \\cdots + x_n\\mathbf{e}_n$.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch1-t6-ex-01',
        title: 'Normalization (Finding a Unit Vector)',
        problem: String.raw`Find the norm of $\mathbf{v} = (2, -6, 3) \in \mathbb{R}^3$ and the unit vector in the same direction.`,
        steps: [
          'Norm: $\\|\\mathbf{v}\\| = \\sqrt{2^2 + (-6)^2 + 3^2} = \\sqrt{4 + 36 + 9} = \\sqrt{49} = 7$.',
          String.raw`Unit vector: $\mathbf{u} = \frac{1}{7}(2, -6, 3) = \left(\frac{2}{7}, -\frac{6}{7}, \frac{3}{7}\right)$.`,
          String.raw`Check: $\|\mathbf{u}\| = \sqrt{\frac{4+36+9}{49}} = \sqrt{1} = 1$.`,
        ],
        finalAnswer: String.raw`$\|\mathbf{v}\| = 7$ and $\mathbf{u} = \left(\frac{2}{7}, -\frac{6}{7}, \frac{3}{7}\right)$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch1-t6-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Let $\mathbf{x} = (1, -2, 2, 0)$ and $\mathbf{y} = (-3, 0, 2, 4)$ be vectors in $\mathbb{R}^4$. Calculate the Euclidean norm $\|2\mathbf{x} + \mathbf{y}\|$.`,
        hint: 'Compute the components of $2\\mathbf{x} + \\mathbf{y}$ first, then apply the norm formula.',
        steps: [
          '$2\\mathbf{x} = (2, -4, 4, 0)$.',
          '$2\\mathbf{x} + \\mathbf{y} = (2-3, -4+0, 4+2, 0+4) = (-1, -4, 6, 4)$.',
          '$\\|2\\mathbf{x} + \\mathbf{y}\\| = \\sqrt{(-1)^2 + (-4)^2 + 6^2 + 4^2} = \\sqrt{1 + 16 + 36 + 16} = \\sqrt{69}$.',
        ],
        answer: String.raw`$\sqrt{69}$.`,
      },
    ],
  },
];
