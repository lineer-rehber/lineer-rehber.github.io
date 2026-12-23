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
        text: 'Think of a spreadsheet of student exam scores across several courses, the pixel brightness grid of an image, or the coefficients of a system of equations. What gives the data meaning is not just the numbers, but **each number’s exact position**. In linear algebra, these rectangular tables of numbers are called **matrices**.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Matrix and Order',
        body: [
          'A rectangular array of numbers with $m$ rows and $n$ columns is called a **matrix** of order (size) $m \\times n$. Always read the order as **"row $\\times$ column"**.',
          'Matrices are usually denoted by uppercase letters ($A, B, C$), and their entries by lowercase letters with double subscripts ($a_{ij}$: the entry in row $i$, column $j$).',
        ],
        latex: String.raw`A = [a_{ij}]_{m\times n} = \begin{bmatrix} a_{11} & a_{12} & \cdots & a_{1n} \\ a_{21} & a_{22} & \cdots & a_{2n} \\ \vdots & \vdots & \ddots & \vdots \\ a_{m1} & a_{m2} & \cdots & a_{mn} \end{bmatrix}`,
      },
      {
        type: 'heading',
        text: 'Reading Indices: A Mini 2×3 Example',
      },
      {
        type: 'formula',
        latex: String.raw`P = \begin{bmatrix} 4 & -1 & 6 \\ 0 & 3 & -2 \end{bmatrix}_{2\times 3} \quad \Longrightarrow \quad p_{11} = 4, \; p_{13} = 6, \; p_{21} = 0, \; p_{23} = -2`,
        caption: String.raw`The first subscript is the row and the second is the column: $p_{13}$ sits in row 1, column 3 ($6$). Since $P$ only has $2$ rows, $p_{31}$ does not exist.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Equality of Matrices',
        body: [
          'Two matrices $A = [a_{ij}]$ and $B = [b_{ij}]$ are equal if and only if two conditions hold simultaneously: they have the **same order** ($m \\times n$) and every pair of corresponding entries matches ($a_{ij} = b_{ij}$ for all $i, j$).',
          String.raw`For example, $\begin{bmatrix} 1 & 2 \end{bmatrix}$ ($1 \times 2$) and $\begin{bmatrix} 1 \\ 2 \end{bmatrix}$ ($2 \times 1$) hold the same numbers, yet they are **not equal** because their shapes differ.`,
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
        caption: String.raw`How they nest: Because a diagonal matrix has zeros both below and above the diagonal, every diagonal matrix is **both upper and lower triangular**. A scalar matrix is a diagonal matrix with equal diagonal entries, and the identity matrix is the special case $c = 1$. A single-entry array $[7]$ is also a valid $1 \times 1$ matrix.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Main Diagonal and Trace',
        body: [
          'The entries $a_{11}, a_{22}, \\dots, a_{nn}$ running from top-left to bottom-right form the **main diagonal**. For that diagonal to end cleanly in the bottom-right corner, rows and columns must match—which is why **trace is only defined for square matrices**.',
          String.raw`For example, in $Q = \begin{bmatrix} 2 & 5 \\ -3 & 4 \end{bmatrix}$, ignore $5$ and $-3$; $\operatorname{tr}(Q) = 2 + 4 = 6$.`,
        ],
        latex: String.raw`\operatorname{tr}(A) = a_{11} + a_{22} + \cdots + a_{nn} = \sum_{i=1}^{n} a_{ii}`,
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Quick Checklist and Common Pitfalls',
        body: [
          '- **Order swap:** A $3 \\times 2$ matrix has $3$ rows and $2$ columns—never put columns first.',
          '- **Subscript mix-up:** $a_{12}$ and $a_{21}$ point to different positions (indices only coincide on diagonal entries like $a_{11}, a_{22}$).',
          '- **Trace check:** Rectangular (non-square) matrices do not have a trace. Also, triangular matrices are allowed to have zeros on the main diagonal—the required zeros are strictly off-diagonal.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch1-t1-ex-01',
        title: 'Finding Unknowns from Matrix Equality',
        problem: String.raw`$$A = \begin{bmatrix} x + 2 & 3y - 1 \\ 4 & z^2 \end{bmatrix}, \quad B = \begin{bmatrix} 7 & 8 \\ 4 & 9 \end{bmatrix}$$ If $A = B$, find $x, y$, and $z$.`,
        steps: [
          'By the matrix equality rule, both matrices share the same order ($2 \\times 2$), so every pair of matching entries ($a_{ij} = b_{ij}$) must be equal.',
          'From position $(1,1)$: $x + 2 = 7 \\Rightarrow x = 7 - 2 = 5$.',
          'From position $(1,2)$: $3y - 1 = 8 \\Rightarrow 3y = 8 + 1 = 9 \\Rightarrow y = \\frac{9}{3} = 3$.',
          'From position $(2,2)$: $z^2 = 9$. Because both $3^2 = 9$ and $(-3)^2 = 9$, there are two roots: $z = 3$ or $z = -3$.',
          'Check position $(2,1)$: $a_{21} = 4 = b_{21}$ is already satisfied.',
        ],
        finalAnswer: '$x = 5$, $y = 3$, $z = \\pm 3$.',
      },
      {
        id: 'ch1-t1-ex-02',
        title: 'Identifying Matrix Type and Trace',
        problem: String.raw`$$M = \begin{bmatrix} 5 & -2 & 8 \\ 0 & -1 & 4 \\ 0 & 0 & 3 \end{bmatrix}$$ Find the order, type, and trace of $M$.`,
        steps: [
          'Counting rows ($3$) and columns ($3$) gives order $3 \\times 3$; since rows equal columns, $M$ is a **square matrix**.',
          'Inspect every entry below the main diagonal ($i > j$): $m_{21} = 0$, $m_{31} = 0$, $m_{32} = 0$. By definition, $M$ is an **upper triangular matrix**.',
          'The trace formula applies only to square matrices: $\\operatorname{tr}(M) = m_{11} + m_{22} + m_{33} = 5 + (-1) + 3 = 4 + 3 = 7$.',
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
          'All off-diagonal entries are already $0$, so $K$ is a diagonal matrix.',
          'By definition, a scalar matrix must have all main diagonal entries equal: $a - 3 = 2b + 1 = 7$.',
          'Set each expression equal to $7$: $a - 3 = 7 \\Rightarrow a = 7 + 3 = 10$ and $2b + 1 = 7 \\Rightarrow 2b = 7 - 1 = 6 \\Rightarrow b = \\frac{6}{2} = 3$.',
          'Thus $K = 7I_3$. Using the trace formula: $\\operatorname{tr}(K) = 7 + 7 + 7 = 21$.',
        ],
        answer: '$a = 10$, $b = 3$, and $\\operatorname{tr}(K) = 21$.',
      },
      {
        id: 'ch1-t1-try-02',
        difficulty: 'Orta',
        prompt: String.raw`Write out the $2 \times 3$ matrix $A$ whose entries are defined by $a_{ij} = 2i - j^2$.`,
        hint: 'Let $i \\in \\{1, 2\\}$ denote the row index and $j \\in \\{1, 2, 3\\}$ the column index.',
        steps: [
          'For a $2 \\times 3$ matrix, substitute every pair $i \\in \\{1, 2\\}$ (row) and $j \\in \\{1, 2, 3\\}$ (column) into $a_{ij} = 2i - j^2$.',
          'Row 1 ($i=1$): $a_{11} = 2(1) - 1^2 = 2 - 1 = 1$, $a_{12} = 2(1) - 2^2 = 2 - 4 = -2$, $a_{13} = 2(1) - 3^2 = 2 - 9 = -7$.',
          'Row 2 ($i=2$): $a_{21} = 2(2) - 1^2 = 4 - 1 = 3$, $a_{22} = 2(2) - 2^2 = 4 - 4 = 0$, $a_{23} = 2(2) - 3^2 = 4 - 9 = -5$.',
          'Place each computed value into its corresponding (row, column) position to write $A$.',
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
        text: 'Imagine adding January and February sales tables for a store: you add each product’s (row) sales at each branch (column) slot by slot. If one table had an extra row or column, entries would be left without partners. That is why matrix addition and subtraction are defined **only for matrices of the exact same order**.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Addition, Subtraction, and Scalar Multiplication',
        body: [
          'Let $A = [a_{ij}]$ and $B = [b_{ij}]$ be $m \\times n$ matrices and $\\lambda \\in \\mathbb{R}$ be a scalar (real number). Every operation acts entry by entry and keeps the exact same $m \\times n$ order:',
        ],
        latex: String.raw`\begin{aligned}
\text{Addition:} &\quad A + B = [a_{ij} + b_{ij}] \\
\text{Subtraction:} &\quad A - B = [a_{ij} - b_{ij}] \\
\text{Scalar multiplication:} &\quad \lambda A = [\lambda a_{ij}]
\end{aligned}`,
      },
      {
        type: 'paragraph',
        text: 'Think of scalar multiplication as **scaling**: $2A$ doubles every entry, $0 \\cdot A$ zeroes out every slot to produce the zero matrix $0_{m \\times n}$, and $(-1)A = -A$ flips every sign to give the **negative (additive inverse)** of $A$, satisfying $A + (-A) = 0$.',
      },
      {
        type: 'formula',
        latex: String.raw`\begin{bmatrix} 1 & 3 \\ -2 & 4 \end{bmatrix} + 2\begin{bmatrix} 5 & -1 \\ 2 & 0 \end{bmatrix} = \begin{bmatrix} 1 & 3 \\ -2 & 4 \end{bmatrix} + \begin{bmatrix} 10 & -2 \\ 4 & 0 \end{bmatrix} = \begin{bmatrix} 11 & 1 \\ 2 & 4 \end{bmatrix}`,
        caption: 'Distribute the scalar across every entry first, then add matching slots.',
      },
      {
        type: 'callout',
        kind: 'property',
        title: 'Fundamental Algebraic Laws',
        body: [
          'For matrices $A, B, C$ of the same order and scalars $r, s \\in \\mathbb{R}$, every familiar rule from real-number arithmetic holds:',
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
        type: 'heading',
        text: 'Solving Matrix Equations',
      },
      {
        type: 'paragraph',
        text: 'An equation like $2X + A = B$ works just like $2x + a = b$ in ordinary algebra: move the known matrix to the right ($2X = B - A$), then multiply both sides by the scalar $\\frac{1}{2}$ to isolate $X = \\frac{1}{2}(B - A)$. Throughout, $X$ must match the order of $A$ and $B$.',
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Common Mistakes and Quick Checklist',
        body: [
          '- **Mismatched orders:** A $2 \\times 3$ matrix and a $3 \\times 2$ matrix **cannot be added or subtracted**. (Any matrix, however, can be multiplied by any real scalar.)',
          '- **Sign distribution:** $-(A - B) = -A + B$; distribute the minus sign to **every** entry, not just the first.',
          '- **Partial scaling:** When multiplying by $\\lambda$, scale every slot—not just one row or the main diagonal.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch1-t2-ex-01',
        title: 'Computing a Linear Combination',
        problem: String.raw`Given the $2 \times 3$ matrices $$A = \begin{bmatrix} 2 & -1 & 3 \\ 0 & 4 & -2 \end{bmatrix}, \quad B = \begin{bmatrix} -1 & 5 & 1 \\ 3 & -2 & 6 \end{bmatrix}$$ evaluate the linear combination $3A - 2B$ entry by entry.`,
        steps: [
          'Both matrices are $2 \\times 3$, so $3A - 2B$ is defined. First apply scalar multiplication ($\\lambda A = [\\lambda a_{ij}]$) to every entry.',
          String.raw`$3A = \begin{bmatrix} 3(2) & 3(-1) & 3(3) \\ 3(0) & 3(4) & 3(-2) \end{bmatrix} = \begin{bmatrix} 6 & -3 & 9 \\ 0 & 12 & -6 \end{bmatrix}$.`,
          String.raw`$2B = \begin{bmatrix} 2(-1) & 2(5) & 2(1) \\ 2(3) & 2(-2) & 2(6) \end{bmatrix} = \begin{bmatrix} -2 & 10 & 2 \\ 6 & -4 & 12 \end{bmatrix}$.`,
          'Now subtract matching entries ($(3A)_{ij} - (2B)_{ij}$). Row 1: $6 - (-2) = 8$, $-3 - 10 = -13$, $9 - 2 = 7$. Row 2: $0 - 6 = -6$, $12 - (-4) = 16$, $-6 - 12 = -18$.',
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
          'Just like in ordinary algebra, subtract the known matrix from both sides to isolate $2X$ ($2X = B - A$).',
          String.raw`Subtract entry by entry: $2X = \begin{bmatrix} 10 - 4 & 4 - (-2) \\ -2 - 6 & 8 - 0 \end{bmatrix} = \begin{bmatrix} 6 & 6 \\ -8 & 8 \end{bmatrix}$.`,
          String.raw`Multiply both sides by $\frac{1}{2}$ (divide every entry by $2$): $X = \begin{bmatrix} 6/2 & 6/2 \\ -8/2 & 8/2 \end{bmatrix} = \begin{bmatrix} 3 & 3 \\ -4 & 4 \end{bmatrix}$.`,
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
        type: 'paragraph',
        text: 'Picture pinning a matrix along its **main diagonal** and flipping the page over that crease: row 1 turns into column 1, row 2 turns into column 2, and a rectangular $m \\times n$ grid tips onto its side to become $n \\times m$. That flip is called taking the **transpose**.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Transpose Matrix',
        body: [
          'Let $A = [a_{ij}]$ be an $m \\times n$ matrix. The $n \\times m$ matrix obtained by writing the rows of $A$ as columns is called the **transpose** of $A$, denoted $A^T$. Thus $(A^T)_{ij} = a_{ji}$.',
        ],
      },
      {
        type: 'formula',
        latex: String.raw`A = \begin{bmatrix} 2 & 5 & -1 \\ 0 & 3 & 4 \end{bmatrix}_{2\times 3} \quad \Longrightarrow \quad A^T = \begin{bmatrix} 2 & 0 \\ 5 & 3 \\ -1 & 4 \end{bmatrix}_{3\times 2}`,
        caption: String.raw`Row 1 $(2, 5, -1)$ becomes column 1, and row 2 $(0, 3, 4)$ becomes column 2.`,
      },
      {
        type: 'callout',
        kind: 'property',
        title: 'Properties of the Transpose',
        body: [
          'For matrices $A, B$ of compatible orders and any scalar $\\lambda \\in \\mathbb{R}$, the rules below hold. Notice why **order reverses in a product**: if $A$ is $2 \\times 3$ and $B$ is $3 \\times 4$, then $AB$ is $2 \\times 4$, so $(AB)^T$ must be $4 \\times 2$. Writing $A^T B^T$ gives $(3 \\times 2)(4 \\times 3)$ (undefined!), whereas $B^T A^T$ gives $(4 \\times 3)(3 \\times 2) = 4 \\times 2$.',
        ],
        latex: String.raw`\begin{aligned}
\text{1. Double transpose:} &\quad (A^T)^T = A \\
\text{2. Transpose of a sum:} &\quad (A + B)^T = A^T + B^T \\
\text{3. Scalar multiple:} &\quad (\lambda A)^T = \lambda A^T \\
\text{4. Product (order reverses!):} &\quad (AB)^T = B^T A^T
\end{aligned}`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Symmetric and Skew-Symmetric Matrices',
        body: [
          'Comparing a matrix with its transpose requires both to share the same size, so these definitions apply **only to square matrices**:',
          '- If $A^T = A$ (i.e., $a_{ij} = a_{ji}$), $A$ is **symmetric**—its entries mirror each other across the main diagonal.',
          '- If $A^T = -A$ (i.e., $a_{ij} = -a_{ji}$), $A$ is **skew-symmetric (antisymmetric)**. Setting $i = j$ gives $a_{ii} = -a_{ii} \\Rightarrow 2a_{ii} = 0 \\Rightarrow a_{ii} = 0$, so **every main diagonal entry of a skew-symmetric matrix must be zero.**',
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
        title: 'Useful Decomposition (Hidden Symmetry in Every Square Matrix)',
        body: [
          'Every square matrix $A$ splits uniquely into a symmetric part plus a skew-symmetric part:',
          'The intuition is simple: $A + A^T$ adds mirror pairs ($a_{ij} + a_{ji}$) so they match (symmetric), while $A - A^T$ cancels the diagonal to zero and makes mirror pairs exact opposites (skew-symmetric). Adding them and dividing by $2$ cancels the $A^T$ terms and recovers $A$.',
        ],
        latex: String.raw`A = \underbrace{\frac{1}{2}(A + A^T)}_{\text{symmetric } (S)} + \underbrace{\frac{1}{2}(A - A^T)}_{\text{skew-symmetric } (K)}`,
      },
      {
        type: 'list',
        items: [
          '**Symmetric check:** Is it square? Do mirror entries across the main diagonal match ($a_{ij} = a_{ji}$)?',
          '**Skew-symmetric check:** Is it square? Is **every** diagonal entry $0$? Are mirror entries exact negatives ($a_{ij} = -a_{ji}$)?',
          '**Product transpose:** Always reverse the order when transposing a product: $(AB)^T = B^T A^T$.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch1-t3-ex-01',
        title: 'Decomposing into Symmetric and Skew-Symmetric Parts',
        problem: String.raw`$$A = \begin{bmatrix} 4 & 7 \\ 1 & -2 \end{bmatrix}$$ Write $A$ as the sum of a symmetric matrix $S$ and a skew-symmetric matrix $K$.`,
        steps: [
          String.raw`Use the decomposition formulas $S = \frac{1}{2}(A + A^T)$ and $K = \frac{1}{2}(A - A^T)$. First turn rows into columns to get $A^T = \begin{bmatrix} 4 & 1 \\ 7 & -2 \end{bmatrix}$.`,
          String.raw`Symmetric part: $A + A^T = \begin{bmatrix} 4+4 & 7+1 \\ 1+7 & -2+(-2) \end{bmatrix} = \begin{bmatrix} 8 & 8 \\ 8 & -4 \end{bmatrix}$, then multiply by $\frac{1}{2}$: $S = \begin{bmatrix} 4 & 4 \\ 4 & -2 \end{bmatrix}$. Indeed $S^T = S$.`,
          String.raw`Skew-symmetric part: $A - A^T = \begin{bmatrix} 4-4 & 7-1 \\ 1-7 & -2-(-2) \end{bmatrix} = \begin{bmatrix} 0 & 6 \\ -6 & 0 \end{bmatrix}$, then multiply by $\frac{1}{2}$: $K = \begin{bmatrix} 0 & 3 \\ -3 & 0 \end{bmatrix}$. Indeed $K^T = -K$ and the diagonal is zero.`,
          String.raw`Check: $S + K = \begin{bmatrix} 4+0 & 4+3 \\ 4+(-3) & -2+0 \end{bmatrix} = \begin{bmatrix} 4 & 7 \\ 1 & -2 \end{bmatrix} = A$.`,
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
          'The skew-symmetric condition ($T^T = -T$) gives two rules: every diagonal entry is zero ($t_{ii} = 0$), and mirror entries are exact negatives ($t_{ij} = -t_{ji}$).',
          'Set the diagonal entries to zero: $t_{11} = a - 2 = 0 \\Rightarrow a = 2$ and $t_{33} = d = 0$ ($t_{22} = 0$ already holds).',
          'From positions $(2,1)$ and $(1,2)$: $t_{21} = -t_{12} \\Rightarrow b + 1 = -5 \\Rightarrow b = -5 - 1 = -6$.',
          'From positions $(1,3)$ and $(3,1)$: $t_{13} = -t_{31} \\Rightarrow -c = -3 \\Rightarrow c = 3$. (Checking $(2,3)$ vs $(3,2)$: $4 = -(-4)$ already holds.)',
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
        type: 'paragraph',
        text: 'Unlike addition, matrix multiplication is **not** done entry by entry—because matrices encode linear transformations and systems of equations. Use the **"row meets column"** rule: to compute entry $c_{ij}$, take row $i$ of the left matrix, pair it slot-by-slot with column $j$ of the right matrix, multiply the pairs, and add them up.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Matrix Multiplication and Dimension Check',
        body: [
          'Let $A$ be $n \\times m$ and $B$ be $m \\times k$. Write their sizes side by side: $(n \\times \\mathbf{m})(\\mathbf{m} \\times k) \\to (n \\times k)$. The **inner numbers ($m$) must match** (so row and column entries pair up), and the **outer numbers ($n \\times k$)** give the size of the product.',
        ],
        latex: String.raw`c_{ij} = \sum_{r=1}^{m} a_{ir} b_{rj} = a_{i1}b_{1j} + a_{i2}b_{2j} + \cdots + a_{im}b_{mj}`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
A B &= \begin{bmatrix} 1 & 0 \\ 2 & 1 \end{bmatrix}\begin{bmatrix} 1 & 3 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 1 & 3 \\ 2 & 7 \end{bmatrix} \\
B A &= \begin{bmatrix} 1 & 3 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 2 & 1 \end{bmatrix} = \begin{bmatrix} 7 & 3 \\ 2 & 1 \end{bmatrix} \qquad (AB \ne BA)
\end{aligned}`,
        caption: 'Order completely changes the outcome: $AB$ on the left does not equal $BA$ on the right.',
      },
      {
        type: 'callout',
        kind: 'property',
        title: 'Properties, Commuting Matrices, and Matrix Powers',
        body: [
          'For matrices of compatible sizes:',
          '- $A(BC) = (AB)C$ (associativity) and $A(B+C) = AB + AC$, $(A+B)C = AC + BC$ (distributivity).',
          '- $A I_m = A$ and $I_n A = A$ (identity element).',
          '- **Commuting matrices:** Although $AB \\ne BA$ in general, two square matrices that happen to satisfy $AB = BA$ are called **commuting (commutative) matrices**.',
          '- **Matrix powers:** For an $n \\times n$ square matrix $A$ and nonnegative integers $p, q$, we define $A^0 = I_n$, $A^1 = A$, and $A^p = \\underbrace{A \\cdots A}_{p\\text{ times}}$. The exponent rules $A^p A^q = A^{p+q}$ and $(A^p)^q = A^{pq}$ hold.',
        ],
      },
      {
        type: 'paragraph',
        text: String.raw`Two more familiar real-number rules fail for matrices:
- **Zero divisors exist:** Both $M = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ and $N = \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}$ are nonzero, yet $MN = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$.
- **Cancellation fails:** Using the same $M$, take $P = \begin{bmatrix} 2 & 3 \\ 1 & 5 \end{bmatrix}$ and $Q = \begin{bmatrix} 2 & 3 \\ 9 & 7 \end{bmatrix}$. Because $M$ wipes out the second row, $MP = MQ = \begin{bmatrix} 2 & 3 \\ 0 & 0 \end{bmatrix}$, even though $P \ne Q$!`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Inverse Matrix (Regular / Nonsingular vs. Singular)',
        body: [
          'With real numbers, multiplying by $\\frac{1}{5}$ undoes multiplying by $5$ ($5 \\cdot \\frac{1}{5} = 1$). For an $n \\times n$ square matrix $A$, if there exists a matrix $B$ that undoes $A$—meaning $AB = BA = I_n$—then $B$ is called the **inverse** of $A$ and is written $A^{-1}$.',
          'A matrix with an inverse is **invertible (nonsingular / regular)**; one without (like $M$ above, which permanently destroys row 2) is **singular**. Whenever an inverse exists, it is **unique**.',
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Inverse of a 2×2 Matrix',
        body: [
          String.raw`$A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$ is invertible if and only if $ad - bc \ne 0$. Because the formula divides by $ad - bc$, having $ad - bc = 0$ causes division by zero (the rows are parallel and the inverse cannot exist). Quick memory hook: **swap the main diagonal, negate the off-diagonal, and divide by $ad - bc$.**`,
        ],
        latex: String.raw`A^{-1} = \frac{1}{ad - bc} \begin{bmatrix} d & -b \\ -c & a \end{bmatrix}`,
      },
      {
        type: 'list',
        items: [
          '$(A^{-1})^{-1} = A$',
          '$(AB)^{-1} = B^{-1}A^{-1}$ (**socks-and-shoes rule:** put on socks $A$ then shoes $B$; to undo it, remove shoes $B^{-1}$ first, then socks $A^{-1}$—**order reverses**)',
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
          'Both matrices are $2 \\times 2$, so both $AB$ and $BA$ are defined and $2 \\times 2$. Apply the row-meets-column rule ($c_{ij} = \\sum_r a_{ir}b_{rj}$) to every entry.',
          String.raw`For $AB$, pair rows of $A$ with columns of $B$: $c_{11} = 2(1)+(-1)(-2) = 2+2 = 4$, $c_{12} = 2(4)+(-1)(5) = 8-5 = 3$, $c_{21} = 3(1)+0(-2) = 3+0 = 3$, $c_{22} = 3(4)+0(5) = 12+0 = 12 \Rightarrow AB = \begin{bmatrix} 4 & 3 \\ 3 & 12 \end{bmatrix}$.`,
          String.raw`For $BA$, reverse the order and pair rows of $B$ with columns of $A$: $d_{11} = 1(2)+4(3) = 2+12 = 14$, $d_{12} = 1(-1)+4(0) = -1+0 = -1$, $d_{21} = (-2)(2)+5(3) = -4+15 = 11$, $d_{22} = (-2)(-1)+5(0) = 2+0 = 2 \Rightarrow BA = \begin{bmatrix} 14 & -1 \\ 11 & 2 \end{bmatrix}$.`,
          'Because corresponding entries differ (e.g., $4 \\ne 14$), we conclude $AB \\ne BA$.',
        ],
        finalAnswer: String.raw`$AB = \begin{bmatrix} 4 & 3 \\ 3 & 12 \end{bmatrix}$, $BA = \begin{bmatrix} 14 & -1 \\ 11 & 2 \end{bmatrix}$ ($AB \ne BA$).`,
      },
      {
        id: 'ch1-t4-ex-02',
        title: '2×2 Inverse Verification',
        problem: String.raw`$$P = \begin{bmatrix} 3 & 2 \\ 4 & 3 \end{bmatrix}$$ Find $P^{-1}$ and verify that $P P^{-1} = I_2$.`,
        steps: [
          'First test invertibility ($ad - bc \\ne 0$) with $a=3, b=2, c=4, d=3$: $ad - bc = 3(3) - 2(4) = 9 - 8 = 1 \\ne 0$, so $P$ is invertible.',
          String.raw`Apply $P^{-1} = \frac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$ (swap main diagonal, negate off-diagonal, divide by $1$): $P^{-1} = \frac{1}{1}\begin{bmatrix} 3 & -2 \\ -4 & 3 \end{bmatrix} = \begin{bmatrix} 3 & -2 \\ -4 & 3 \end{bmatrix}$.`,
          String.raw`Verify $PP^{-1} = I_2$ row by column: $(1,1): 3(3)+2(-4) = 9-8 = 1$, $(1,2): 3(-2)+2(3) = -6+6 = 0$, $(2,1): 4(3)+3(-4) = 12-12 = 0$, $(2,2): 4(-2)+3(3) = -8+9 = 1$.`,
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
          'First find $ad - bc$ for $A^{-1}$ ($a=2, b=5, c=1, d=3$): $ad - bc = 2(3) - 5(1) = 6 - 5 = 1 \\ne 0$.',
          String.raw`Apply the $2 \times 2$ inverse formula: $A^{-1} = \frac{1}{1}\begin{bmatrix} 3 & -5 \\ -1 & 2 \end{bmatrix} = \begin{bmatrix} 3 & -5 \\ -1 & 2 \end{bmatrix}$.`,
          String.raw`Now apply $(cA)^{-1} = c^{-1}A^{-1}$ with $c = 2 \ne 0$: $(2A)^{-1} = \frac{1}{2}A^{-1} = \begin{bmatrix} 3/2 & -5/2 \\ -1/2 & 2/2 \end{bmatrix} = \begin{bmatrix} 3/2 & -5/2 \\ -1/2 & 1 \end{bmatrix}$.`,
        ],
        answer: String.raw`$(2A)^{-1} = \begin{bmatrix} 3/2 & -5/2 \\ -1/2 & 1 \end{bmatrix}$.`,
      },
      {
        id: 'ch1-t4-try-02',
        difficulty: 'Temel',
        prompt: String.raw`Compute $AB$ for the nonzero $2 \times 2$ matrices $A = \begin{bmatrix} 2 & -4 \\ -1 & 2 \end{bmatrix}$ and $B = \begin{bmatrix} 2 & 6 \\ 1 & 3 \end{bmatrix}$.`,
        steps: [
          'Apply the row-meets-column rule ($c_{ij} = \\sum_r a_{ir}b_{rj}$) to all four entries (note that both $A$ and $B$ are nonzero).',
          'Row 1 $\\cdot$ columns: $c_{11} = 2(2) + (-4)(1) = 4 - 4 = 0$ and $c_{12} = 2(6) + (-4)(3) = 12 - 12 = 0$.',
          'Row 2 $\\cdot$ columns: $c_{21} = (-1)(2) + 2(1) = -2 + 2 = 0$ and $c_{22} = (-1)(6) + 2(3) = -6 + 6 = 0$.',
          'Every entry cancels to $0$, proving two nonzero matrices can multiply to the zero matrix (zero divisors).',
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
        text: 'Multiplying large matrices like $4 \\times 4$ or $100 \\times 100$ entry by entry is tedious and error-prone. Whenever a matrix contains big patches of **zeros ($0$)** or **identity blocks ($I$)**, drawing horizontal and vertical lines to split it into smaller submatrices (**blocks**) lets you exploit that structure. This is called **partitioning**.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Block Matrix Notation',
        body: [
          'Each symbol $A_{ij}$ represents a submatrix block rather than a single number:',
        ],
        latex: String.raw`A = \begin{bmatrix} A_{11} & A_{12} \\ A_{21} & A_{22} \end{bmatrix}`,
      },
      {
        type: 'paragraph',
        text: 'Checking block compatibility visually is easy: **the vertical cut lines in $A$ must match the horizontal cut lines in $B$**. If $A$’s columns are split as $(2 + 1)$, then $B$’s rows must also be split as $(2 + 1)$ so every paired block product $A_{ir} B_{rj}$ has matching inner dimensions.',
      },
      {
        type: 'callout',
        kind: 'property',
        title: 'Block Matrix Operations',
        body: [
          '1. **Addition (and Subtraction):** Corresponding blocks $A_{ij}$ and $B_{ij}$ must have the same size. Then $(A+B)_{ij} = A_{ij} + B_{ij}$.',
          '2. **Scalar Multiplication:** Multiply each block by the scalar: $(\\lambda A)_{ij} = \\lambda A_{ij}$.',
          '3. **Multiplication:** If the partitions are compatible, multiply blocks as if they were numbers—while **strictly preserving multiplication order** because blocks are matrices ($A_{ir} B_{rj} \\ne B_{rj} A_{ir}$).',
        ],
        latex: String.raw`\begin{bmatrix} A_{11} & A_{12} \\ A_{21} & A_{22} \end{bmatrix}\begin{bmatrix} B_{11} & B_{12} \\ B_{21} & B_{22} \end{bmatrix} = \begin{bmatrix} A_{11}B_{11}+A_{12}B_{21} & A_{11}B_{12}+A_{12}B_{22} \\ A_{21}B_{11}+A_{22}B_{21} & A_{21}B_{12}+A_{22}B_{22} \end{bmatrix}`,
      },
      {
        type: 'heading',
        text: 'Mini Block Multiplication Walk-Through (3×3 → 2+1)',
      },
      {
        type: 'formula',
        latex: String.raw`\left[\begin{array}{cc|c} 2 & 0 & 1 \\ 0 & 3 & -1 \\ \hline 0 & 0 & 4 \end{array}\right] \left[\begin{array}{cc|c} 1 & 1 & 0 \\ 0 & 2 & 1 \\ \hline 0 & 0 & 5 \end{array}\right] = \left[\begin{array}{c|c} A_{11}B_{11}+0 & A_{11}B_{12}+A_{12}B_{22} \\ \hline 0 & A_{22}B_{22} \end{array}\right] = \left[\begin{array}{cc|c} 2 & 2 & 5 \\ 0 & 6 & -2 \\ \hline 0 & 0 & 20 \end{array}\right]`,
        caption: String.raw`Top-right block: $\begin{bmatrix}2&0\\0&3\end{bmatrix}\begin{bmatrix}0\\1\end{bmatrix} + \begin{bmatrix}1\\-1\end{bmatrix}[5] = \begin{bmatrix}0\\3\end{bmatrix} + \begin{bmatrix}5\\-5\end{bmatrix} = \begin{bmatrix}5\\-2\end{bmatrix}$. Zero blocks let us skip most of the work!`,
      },
      {
        type: 'callout',
        kind: 'tip',
        title: '3 Quick Checks for Block Operations',
        body: [
          '- **Cut alignment:** Before multiplying, verify that $A$’s vertical splits match $B$’s horizontal splits.',
          '- **Order matters:** Never flip $A_{12} B_{21}$ into $B_{21} A_{12}$; the sizes may not even match, and even if they do, the product changes.',
          '- **Hunt for zeros:** Choose partition lines that isolate the largest possible zero ($0$) or identity ($I$) blocks.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch1-t5-ex-01',
        title: 'Multiplying Block Diagonal Matrices',
        problem: String.raw`Partition these two $4 \times 4$ block-diagonal matrices into $2 \times 2$ sub-blocks and multiply them: $$A = \begin{bmatrix} 1 & 2 & 0 & 0 \\ 0 & 3 & 0 & 0 \\ 0 & 0 & 2 & 1 \\ 0 & 0 & -1 & 4 \end{bmatrix}, \quad B = \begin{bmatrix} 2 & -1 & 0 & 0 \\ 1 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 3 & 2 \end{bmatrix}$$`,
        steps: [
          String.raw`Split both $4 \times 4$ matrices down the middle ($2 + 2$) with matching horizontal and vertical cuts: $A = \begin{bmatrix} A_1 & 0 \\ 0 & A_2 \end{bmatrix}$ and $B = \begin{bmatrix} B_1 & 0 \\ 0 & B_2 \end{bmatrix}$.`,
          String.raw`In the block multiplication formula, the off-diagonal terms multiply by zero blocks and vanish ($A_1 \cdot 0 + 0 \cdot B_2 = 0$), leaving $AB = \begin{bmatrix} A_1 B_1 & 0 \\ 0 & A_2 B_2 \end{bmatrix}$.`,
          String.raw`Compute $A_1 B_1 = \begin{bmatrix} 1 & 2 \\ 0 & 3 \end{bmatrix}\begin{bmatrix} 2 & -1 \\ 1 & 0 \end{bmatrix}$: $(1,1): 1(2)+2(1)=4$, $(1,2): 1(-1)+2(0)=-1$, $(2,1): 0(2)+3(1)=3$, $(2,2): 0(-1)+3(0)=0 \Rightarrow \begin{bmatrix} 4 & -1 \\ 3 & 0 \end{bmatrix}$.`,
          String.raw`Compute $A_2 B_2 = \begin{bmatrix} 2 & 1 \\ -1 & 4 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 3 & 2 \end{bmatrix}$: $(1,1): 2(1)+1(3)=5$, $(1,2): 2(0)+1(2)=2$, $(2,1): (-1)(1)+4(3)=11$, $(2,2): (-1)(0)+4(2)=8 \Rightarrow \begin{bmatrix} 5 & 2 \\ 11 & 8 \end{bmatrix}$.`,
          'Place both $2 \\times 2$ products on the block diagonal with $0_{2\\times 2}$ in the off-diagonal corners to form the $4 \\times 4$ result.',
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
          String.raw`In $M^2 = MM$, multiply the compatible $2 \times 2$ blocks directly: top-left $I_2 I_2 + C \cdot 0 = I_2$, top-right $I_2 C + C I_2 = C + C = 2C$, bottom-left $0 \cdot I_2 + I_2 \cdot 0 = 0$, bottom-right $0 \cdot C + I_2 I_2 = I_2$.`,
          String.raw`Scale $C$ entrywise: $2C = 2\begin{bmatrix} 2 & -1 \\ 3 & 0 \end{bmatrix} = \begin{bmatrix} 4 & -2 \\ 6 & 0 \end{bmatrix}$.`,
          String.raw`Expand the blocks ($I_2 = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$, $0_{2\times 2}$, and $2C$) to write the full $4 \times 4$ matrix.`,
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
        text: 'You can view a **vector** through two lenses: in $\\mathbb{R}^2$ and $\\mathbb{R}^3$, picture an **arrow** with both **length** and **direction**; algebraically, write it as an ordered **coordinate tuple** $\\mathbf{x} = (x_1, x_2, \\dots, x_n)$ (a row or column matrix). The tuple view lets us work smoothly in 4, 10, or 100 dimensions ($\\mathbb{R}^n$) without needing to draw a picture.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Equality and Operations in ℝⁿ',
        body: [
          'For $\\mathbf{x} = (x_1, \\dots, x_n)$, $\\mathbf{y} = (y_1, \\dots, y_n) \\in \\mathbb{R}^n$ and $c \\in \\mathbb{R}$, operations act component by component just like matrices:',
        ],
        latex: String.raw`\begin{aligned}
\text{Equality:} &\quad \mathbf{x} = \mathbf{y} \iff x_i = y_i \quad (\forall i = 1,\dots,n) \\
\text{Addition:} &\quad \mathbf{x} + \mathbf{y} = (x_1 + y_1, \dots, x_n + y_n) \\
\text{Subtraction:} &\quad \mathbf{x} - \mathbf{y} = (x_1 - y_1, \dots, x_n - y_n) \\
\text{Scalar multiplication:} &\quad c\mathbf{x} = (cx_1, \dots, cx_n)
\end{aligned}`,
      },
      {
        type: 'paragraph',
        text: 'Geometrically in $\\mathbb{R}^2$, $\\mathbf{x} + \\mathbf{y}$ follows either the **tip-to-tail rule** (walk along $\\mathbf{x}$, then from its tip walk along $\\mathbf{y}$) or the **parallelogram rule** (the diagonal of the parallelogram they span). Scaling $c\\mathbf{x}$ stretches or shrinks the arrow by $|c|$, reversing direction when $c < 0$. Subtraction $\\mathbf{x} - \\mathbf{y} = \\mathbf{x} + (-\\mathbf{y})$ points from the tip of $\\mathbf{y}$ to the tip of $\\mathbf{x}$.',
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
        type: 'callout',
        kind: 'definition',
        title: 'Norm (Length), Euclidean Distance, and Unit Vector',
        body: [
          'In the formulas below, $\\mathbf{x} = (x_1, \\dots, x_n)$ and $\\mathbf{y} = (y_1, \\dots, y_n)$ are two vectors in $\\mathbb{R}^n$:',
          '- **Euclidean norm ($\\|\\mathbf{x}\\|$):** The length of the vector—the Pythagorean theorem ($\\sqrt{x_1^2 + x_2^2}$) extended to $n$ dimensions.',
          '- **Euclidean distance ($d(\\mathbf{x}, \\mathbf{y})$):** The straight-line distance between two points, computed as the length of their difference vector.',
          '- **Unit vector ($\\mathbf{u}$):** A vector of length $1$. Dividing a nonzero vector $\\mathbf{x}$ by its length (**normalization**) keeps its direction intact and creates a pure “direction arrow.”',
        ],
        latex: String.raw`\begin{aligned}
\text{Norm (vector length):} &\quad \|\mathbf{x}\| = \sqrt{x_1^2 + x_2^2 + \cdots + x_n^2} \\
\text{Euclidean distance:} &\quad d(\mathbf{x}, \mathbf{y}) = \|\mathbf{x} - \mathbf{y}\| \\
\text{Unit vector (normalization):} &\quad \mathbf{u} = \frac{1}{\|\mathbf{x}\|}\mathbf{x} \qquad (\mathbf{x} \ne \mathbf{0})
\end{aligned}`,
      },
      {
        type: 'formula',
        latex: String.raw`\mathbf{p} = (1, 4), \; \mathbf{q} = (4, 0) \;\Longrightarrow\; \mathbf{p} - \mathbf{q} = (-3, 4) \;\Longrightarrow\; d(\mathbf{p}, \mathbf{q}) = \sqrt{(-3)^2 + 4^2} = \sqrt{25} = 5`,
        caption: 'The distance between these two points is the hypotenuse of a classic 3-4-5 right triangle.',
      },
      {
        type: 'callout',
        kind: 'property',
        title: 'Norm Properties and Standard Unit Vectors',
        body: [
          '- $\\|\\mathbf{x}\\| \\ge 0$, and $\\|\\mathbf{x}\\| = 0 \\iff \\mathbf{x} = \\mathbf{0}$ (length is never negative).',
          '- $\\|c\\mathbf{x}\\| = |c| \\cdot \\|\\mathbf{x}\\|$ (reversing direction does not make length negative).',
          '- The **standard unit vectors** of $\\mathbb{R}^n$ are $\\mathbf{e}_1 = (1,0,\\dots,0), \\mathbf{e}_2 = (0,1,\\dots,0), \\dots, \\mathbf{e}_n = (0,\\dots,0,1)$. Every vector reads like a step-by-step recipe: $\\mathbf{x} = x_1\\mathbf{e}_1 + x_2\\mathbf{e}_2 + \\cdots + x_n\\mathbf{e}_n$. For instance, $(3, -2, 5) = 3\\mathbf{e}_1 - 2\\mathbf{e}_2 + 5\\mathbf{e}_3$.',
        ],
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Common Pitfalls',
        body: [
          '- **Normalizing the zero vector:** Because $\\|\\mathbf{0}\\| = 0$, the zero vector cannot be normalized (you cannot divide by zero, and it has no direction).',
          '- **Dropping absolute value:** $\\|-3\\mathbf{x}\\| = |-3| \\cdot \\|\\mathbf{x}\\| = 3\\|\\mathbf{x}\\|$, **not** $-3\\|\\mathbf{x}\\|$.',
          '- **Forgetting the square root:** Summing the squared components gives $\\|\\mathbf{x}\\|^2$; always take the square root at the end for norm or distance.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch1-t6-ex-01',
        title: 'Normalization (Finding a Unit Vector)',
        problem: String.raw`Find the norm of $\mathbf{v} = (2, -6, 3) \in \mathbb{R}^3$ and the unit vector in the same direction.`,
        steps: [
          'Apply the Euclidean norm formula ($\\|\\mathbf{v}\\| = \\sqrt{v_1^2 + v_2^2 + v_3^2}$): $\\|\\mathbf{v}\\| = \\sqrt{2^2 + (-6)^2 + 3^2} = \\sqrt{4 + 36 + 9} = \\sqrt{49} = 7$.',
          String.raw`Normalize using $\mathbf{u} = \frac{1}{\|\mathbf{v}\|}\mathbf{v}$ to keep the direction while scaling length to $1$: $\mathbf{u} = \frac{1}{7}(2, -6, 3) = \left(\frac{2}{7}, -\frac{6}{7}, \frac{3}{7}\right)$.`,
          String.raw`Check that its length is indeed $1$: $\|\mathbf{u}\| = \sqrt{\left(\frac{2}{7}\right)^2 + \left(-\frac{6}{7}\right)^2 + \left(\frac{3}{7}\right)^2} = \sqrt{\frac{4+36+9}{49}} = \sqrt{\frac{49}{49}} = 1$.`,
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
          'First scale $\\mathbf{x}$ by $2$ component by component: $2\\mathbf{x} = (2(1),\\; 2(-2),\\; 2(2),\\; 2(0)) = (2, -4, 4, 0)$.',
          'Add $\\mathbf{y}$ component by component: $2\\mathbf{x} + \\mathbf{y} = (2+(-3),\\; -4+0,\\; 4+2,\\; 0+4) = (-1, -4, 6, 4)$.',
          'Apply the $\\mathbb{R}^4$ Euclidean norm formula ($\\sqrt{w_1^2 + w_2^2 + w_3^2 + w_4^2}$): $\\|2\\mathbf{x} + \\mathbf{y}\\| = \\sqrt{(-1)^2 + (-4)^2 + 6^2 + 4^2} = \\sqrt{1 + 16 + 36 + 16} = \\sqrt{69}$.',
        ],
        answer: String.raw`$\sqrt{69}$.`,
      },
    ],
  },
];
