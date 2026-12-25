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
        text: String.raw`The determinant is a function defined strictly for square matrices that compresses an $n \times n$ matrix into a single real number, denoted $\det(A)$, $|A|$, or $D(A)$. Its magnitude measures the factor by which the linear transformation scales area (2D) or volume (3D). Its sign tracks orientation: a positive determinant preserves handedness, a negative determinant flips it like a mirror reflection, and a zero determinant means the region collapses flat onto a line, plane, or point. Algebraically, that collapse corresponds exactly to the matrix failing to be invertible.`,
      },
      {
        type: 'diagram',
        diagramId: 'det-area-orientation',
        caption: String.raw`Geometric meaning in 2D: the determinant equals the signed area of the parallelogram spanned by the columns. Swapping the columns preserves area but flips orientation ($\det < 0$); collinear columns flatten the area to zero ($\det = 0$).`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: '1×1 and 2×2 Determinants',
        body: [
          String.raw`For a single-entry matrix, the determinant is that entry itself. For a $2 \times 2$ matrix, subtract the anti-diagonal product from the main diagonal product.`,
          String.raw`For example, $A = \begin{bmatrix} 4 & 1 \\ 2 & 3 \end{bmatrix}$ gives $\det(A) = 4 \cdot 3 - 1 \cdot 2 = 10$, so the parallelogram spanned by $(4,2)$ and $(1,3)$ has area $10$ and positive orientation. Swapping the columns to $B = \begin{bmatrix} 1 & 4 \\ 3 & 2 \end{bmatrix}$ gives $\det(B) = 2 - 12 = -10$: same area $10$, opposite orientation.`,
        ],
        latex: String.raw`\begin{aligned}
1 \times 1 \text{ matrix:} &\quad \det([a_{11}]) = a_{11} \\
2 \times 2 \text{ matrix:} &\quad \begin{vmatrix} a_{11} & a_{12} \\ a_{21} & a_{22} \end{vmatrix} = a_{11}a_{22} - a_{12}a_{21}
\end{aligned}`,
      },
      {
        type: 'heading',
        text: '3×3 Determinants and Sarrus’ Rule',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Sarrus’ Rule (3×3 Only)',
        body: [
          String.raw`Copy the first two rows below the matrix (or the first two columns to its right). Add the three downward-right diagonal products, then subtract the sum of the three downward-left diagonal products. Both layouts produce the exact same six triple products; the compact triangle diagram from page 79 of the source notes simply lets you read those same six terms without rewriting any rows or columns.`,
        ],
        latex: String.raw`\begin{vmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{vmatrix} = (a_{11}a_{22}a_{33} + a_{12}a_{23}a_{31} + a_{13}a_{21}a_{32}) - (a_{13}a_{22}a_{31} + a_{11}a_{23}a_{32} + a_{12}a_{21}a_{33})`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Why Sarrus’ Rule Fails for 4×4 and Larger',
        body: [
          String.raw`The general definition of a determinant sums signed products choosing exactly one entry from each row and each column—giving $n!$ total terms for an $n \times n$ matrix.`,
          String.raw`When $n = 3$, there are $3! = 6$ permutations, and Sarrus’ 3 downward-right plus 3 downward-left diagonals happen to capture all six. When $n = 4$, you need $4! = 24$ permutations (12 positive and 12 negative). Extending the diagonal wrap only generates 4 positive plus 4 negative = 8 terms, silently dropping 16 required terms. Never use Sarrus’ rule for $4 \times 4$ or larger matrices.`,
        ],
      },
      {
        type: 'heading',
        text: 'The Universal Tool: Minors, Cofactors, and Checkerboard Signs',
      },
      {
        type: 'paragraph',
        text: String.raw`Pick any entry $a_{ij}$ of an $n \times n$ matrix and delete row $i$ and column $j$. The determinant of the remaining $(n-1) \times (n-1)$ submatrix is the minor $M_{ij}$. The cofactor sign $(-1)^{i+j}$ is not arbitrary: moving row $i$ to the top takes $i - 1$ adjacent row swaps, and moving column $j$ to the left takes $j - 1$ adjacent column swaps. That is $(i - 1) + (j - 1) = i + j - 2$ swaps in total, contributing $(-1)^{i+j-2} = (-1)^{i+j}$: positive when $i + j$ is even, negative when odd, forming a checkerboard across the matrix.`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\text{Cofactor } (M_{ij}\text{: minor):} &\quad A_{ij} = (-1)^{i+j} M_{ij} \\
\text{Checkerboard sign matrix:} &\quad \begin{bmatrix} + & - & + & \cdots \\ - & + & - & \cdots \\ + & - & + & \cdots \\ \vdots & \vdots & \vdots & \ddots \end{bmatrix}
\end{aligned}`,
        caption: String.raw`Quick illustration: in $D = \begin{bmatrix} 2 & 0 & 1 \\ -1 & 3 & 4 \\ 5 & 1 & -2 \end{bmatrix}$, column 2 contains a zero. Expanding along it kills $d_{12}=0$; for $d_{22}=3$, $A_{22} = (+1)\begin{vmatrix} 2 & 1 \\ 5 & -2 \end{vmatrix} = -9$, and for $d_{32}=1$, $A_{32} = (-1)\begin{vmatrix} 2 & 1 \\ -1 & 4 \end{vmatrix} = -9$. Thus $\det(D) = 0 + 3(-9) + 1(-9) = -36$.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Laplace (Cofactor) Expansion — Any Size',
        body: [
          String.raw`The determinant of an $n \times n$ matrix $A$ can be expanded along any fixed row $i$ or any fixed column $j$, and every choice yields the exact same real number. To save work, always pick the row or column with the most zeros because every zero eliminates an entire minor calculation.`,
        ],
        latex: String.raw`\begin{aligned}
\text{Along fixed row } i\text{ (}j\text{ varies):} &\quad \det(A) = \sum_{j=1}^{n} a_{ij} A_{ij} \\
\text{Along fixed column } j\text{ (}i\text{ varies):} &\quad \det(A) = \sum_{i=1}^{n} a_{ij} A_{ij}
\end{aligned}`,
      },
      {
        type: 'paragraph',
        text: String.raw`One practical warning matters for larger matrices: running raw Laplace expansion on a dense $n \times n$ matrix takes roughly $n!$ multiplications. A $4 \times 4$ matrix branches into four $3 \times 3$ minors, and a $5 \times 5$ matrix branches into five $4 \times 4$ minors. That rapid growth is the main reason Section 3.2 introduces row reduction to triangular form.`,
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Most Frequently Dropped Signs',
        body: [
          String.raw`During cofactor expansion, the minus signs at positions $(1,2)$, $(2,1)$, $(2,3)$, and $(3,2)$ are the easiest to drop. Writing tiny $+$ and $-$ signs along your chosen row or column before expanding, and keeping the entry’s own sign separate from $(-1)^{i+j}$ in parentheses, eliminates nearly all sign mistakes.`,
        ],
      },
      {
        type: 'heading',
        text: 'Choosing the Method by Size',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          String.raw`Confirm the matrix is square ($n \times n$); determinants are undefined for rectangular matrices.`,
          String.raw`Scan the matrix and mark the row or column with the most zeros.`,
          String.raw`Pick the method that fits the size ($2 \times 2$ cross-product, $3 \times 3$ Sarrus or cofactor, $4 \times 4+$ cofactor if sparse or Section 3.2 row reduction if dense).`,
          String.raw`Apply the checkerboard sign $(-1)^{i+j}$ to each nonzero term and add the results.`,
        ],
      },
      {
        type: 'table',
        headers: ['Matrix Size', 'Recommended Method', 'Why?'],
        rows: [
          [String.raw`$1 \times 1$`, String.raw`Direct $\det([a_{11}]) = a_{11}$`, 'Single entry'],
          [String.raw`$2 \times 2$`, String.raw`$a_{11}a_{22} - a_{12}a_{21}$`, 'Exact one-line formula'],
          [String.raw`$3 \times 3$`, 'Sarrus or cofactor along a zero-heavy line', '6 terms; cofactor is faster with zeros'],
          [String.raw`$4 \times 4$ and up`, 'Cofactor if sparse, row reduction (3.2) if dense', String.raw`Sarrus is invalid; raw Laplace grows like $n!$`],
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch3-t1-ex-01',
        title: '3×3 Determinant Using Sarrus’ Rule',
        problem: String.raw`Compute $\det(A)$ for $$A = \begin{bmatrix} 2 & -1 & 3 \\ 1 & 0 & 4 \\ -2 & 5 & 1 \end{bmatrix}$$ using Sarrus’ rule.`,
        steps: [
          String.raw`Think of copying the first two rows below (or first two columns to the right) and subtracting the sum of the downward-left triple products from the sum of the downward-right triple products.`,
          String.raw`Positive (downward-right) triples: $2(0)(1) = 0$, $(-1)(4)(-2) = 8$, $3(1)(5) = 15$. Sum $= 0 + 8 + 15 = 23$.`,
          String.raw`Negative (downward-left) triples: $3(0)(-2) = 0$, $2(4)(5) = 40$, $(-1)(1)(1) = -1$. Sum $= 0 + 40 + (-1) = 39$.`,
          String.raw`Subtract: $\det(A) = 23 - 39 = -16$. (Quick check along row 2: $-1(-1 - 15) + 0 - 4(10 - 2) = 16 - 32 = -16$.)`,
        ],
        finalAnswer: String.raw`$\det(A) = -16$.`,
      },
      {
        id: 'ch3-t1-ex-02',
        title: 'Cofactor Expansion Along the Sparsest Column',
        problem: String.raw`Evaluate the determinant of $$B = \begin{bmatrix} 3 & 0 & -1 & 2 \\ 1 & 4 & 0 & 0 \\ -2 & 0 & 3 & 1 \\ 5 & 0 & 2 & -1 \end{bmatrix}.$$`,
        steps: [
          String.raw`Column 2 has three zeros ($b_{12} = b_{32} = b_{42} = 0$) and only one nonzero entry ($b_{22} = 4$), so expand along column 2.`,
          String.raw`The position sign is $(-1)^{2+2} = (-1)^4 = +1$, giving $\det(B) = b_{22} A_{22} = 4(+1) M_{22} = 4 M_{22}$.`,
          String.raw`Delete row 2 and column 2 to form the $3 \times 3$ minor: $M_{22} = \begin{vmatrix} 3 & -1 & 2 \\ -2 & 3 & 1 \\ 5 & 2 & -1 \end{vmatrix}$.`,
          String.raw`Sarrus positive triples: $3(3)(-1) = -9$, $(-1)(1)(5) = -5$, $2(-2)(2) = -8$. Sum $= -22$.`,
          String.raw`Sarrus negative triples: $2(3)(5) = 30$, $3(1)(2) = 6$, $(-1)(-2)(-1) = -2$. Sum $= 34$.`,
          String.raw`Thus $M_{22} = -22 - 34 = -56$, so $\det(B) = 4 \cdot (-56) = -224$.`,
        ],
        finalAnswer: String.raw`$\det(B) = -224$.`,
      },
      {
        id: 'ch3-t1-ex-03',
        title: 'Confirming That Different Rows and Columns Agree',
        problem: String.raw`Compute the determinant of $$A = \begin{bmatrix} 1 & -2 & -1 \\ 2 & 2 & 4 \\ 3 & 4 & 3 \end{bmatrix}$$ by expanding along both row 2 and column 3.`,
        steps: [
          String.raw`Row 2 has entries $a_{21} = 2, a_{22} = 2, a_{23} = 4$ with checkerboard signs $(-, +, -)$.`,
          String.raw`Row 2 cofactors: $A_{21} = -\begin{vmatrix} -2 & -1 \\ 4 & 3 \end{vmatrix} = -(-6 - (-4)) = 2$, $A_{22} = +\begin{vmatrix} 1 & -1 \\ 3 & 3 \end{vmatrix} = 3 - (-3) = 6$, $A_{23} = -\begin{vmatrix} 1 & -2 \\ 3 & 4 \end{vmatrix} = -(4 - (-6)) = -10$.`,
          String.raw`Sum along row 2: $\det(A) = 2(2) + 2(6) + 4(-10) = 4 + 12 - 40 = -24$.`,
          String.raw`Now use column 3 with entries $a_{13} = -1, a_{23} = 4, a_{33} = 3$ and signs $(+, -, +)$: $A_{13} = +\begin{vmatrix} 2 & 2 \\ 3 & 4 \end{vmatrix} = 8 - 6 = 2$, $A_{23} = -10$, $A_{33} = +\begin{vmatrix} 1 & -2 \\ 2 & 2 \end{vmatrix} = 2 - (-4) = 6$.`,
          String.raw`Sum along column 3: $\det(A) = (-1)(2) + 4(-10) + 3(6) = -2 - 40 + 18 = -24$. Both expansions yield the exact same determinant.`,
        ],
        finalAnswer: String.raw`$\det(A) = -24$ (both row 2 and column 3 give $-24$).`,
      },
    ],
    tryIt: [
      {
        id: 'ch3-t1-try-01',
        difficulty: 'Temel',
        prompt: String.raw`For $$C = \begin{bmatrix} 1 & 3 & -2 \\ 2 & 0 & 4 \\ -1 & 2 & 1 \end{bmatrix}$$ find the minor $M_{23}$ and cofactor $A_{23}$ of $c_{23}$.`,
        steps: [
          String.raw`Delete row 2 and column 3 (containing $c_{23}$), leaving $\begin{bmatrix} 1 & 3 \\ -1 & 2 \end{bmatrix}$.`,
          String.raw`Minor: $M_{23} = \begin{vmatrix} 1 & 3 \\ -1 & 2 \end{vmatrix} = (1)(2) - (3)(-1) = 2 + 3 = 5$.`,
          String.raw`Since $i + j = 2 + 3 = 5$ is odd, the sign is $(-1)^5 = -1$, so $A_{23} = (-1) \cdot 5 = -5$.`,
        ],
        answer: String.raw`$M_{23} = 5$, $A_{23} = -5$.`,
      },
      {
        id: 'ch3-t1-try-02',
        difficulty: 'Temel',
        prompt: String.raw`Compute the determinant of $$P = \begin{bmatrix} 3 & -5 \\ 2 & 4 \end{bmatrix}$$ and interpret how it transforms the unit square in terms of area and orientation.`,
        steps: [
          String.raw`Apply the $2 \times 2$ formula: $\det(P) = (3)(4) - (-5)(2) = 12 - (-10) = 22$.`,
          String.raw`Since $|22| = 22$, the area of the unit square is scaled by a factor of $22$.`,
          String.raw`Since $22 > 0$, orientation is preserved (no reflection).`,
        ],
        answer: String.raw`$\det(P) = 22$; area scales by $22$ and orientation is preserved.`,
      },
      {
        id: 'ch3-t1-try-03',
        difficulty: 'Orta',
        prompt: String.raw`Compute the determinant of $$Q = \begin{bmatrix} 2 & 1 & 0 \\ -3 & 4 & 1 \\ 1 & 0 & 2 \end{bmatrix}$$ using Sarrus’ rule.`,
        hint: String.raw`Sum the positive and negative diagonal triples separately; verify with a row 1 cofactor expansion.`,
        steps: [
          String.raw`Positive (downward-right) triples: $2(4)(2) + 1(1)(1) + 0(-3)(0) = 16 + 1 + 0 = 17$.`,
          String.raw`Negative (downward-left) triples: $0(4)(1) + 2(1)(0) + 1(-3)(2) = 0 + 0 - 6 = -6$.`,
          String.raw`Subtract: $\det(Q) = 17 - (-6) = 23$. (Check along row 1: $2(8 - 0) - 1(-6 - 1) + 0 = 16 + 7 = 23$.)`,
        ],
        answer: String.raw`$\det(Q) = 23$.`,
      },
      {
        id: 'ch3-t1-try-04',
        difficulty: 'İleri',
        prompt: String.raw`Evaluate $$D = \begin{bmatrix} 1 & 0 & 2 & 0 \\ 3 & 2 & -1 & 0 \\ 0 & 1 & 4 & 5 \\ 2 & -1 & 0 & 0 \end{bmatrix}$$ by expanding along the best row or column.`,
        hint: String.raw`Column 4 has three zeros; check the checkerboard sign $(-1)^{3+4}$ for $d_{34} = 5$.`,
        steps: [
          String.raw`Only $d_{34} = 5$ is nonzero in column 4. Its sign is $(-1)^{3+4} = (-1)^7 = -1$, so $\det(D) = 5(-1) M_{34} = -5 M_{34}$.`,
          String.raw`Delete row 3 and column 4: $M_{34} = \begin{vmatrix} 1 & 0 & 2 \\ 3 & 2 & -1 \\ 2 & -1 & 0 \end{vmatrix}$.`,
          String.raw`Expand along row 1 (using the zero): $M_{34} = 1(0 - 1) - 0 + 2(-3 - 4) = -1 - 14 = -15$.`,
          String.raw`Finish: $\det(D) = -5 \cdot (-15) = 75$.`,
        ],
        answer: String.raw`$\det(D) = 75$.`,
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
        text: 'How Row Operations Affect Area, Volume, and the Determinant',
      },
      {
        type: 'paragraph',
        text: String.raw`Running raw cofactor expansion on a dense $5 \times 5$ matrix creates $5! = 120$ terms. Reducing to upper triangular form with row operations finishes the same problem in a few lines. Each elementary row operation has a direct geometric meaning: swapping two rows (or columns) flips the orientation of the parallelogram or parallelepiped, so the determinant changes sign; scaling one row by $k$ stretches that edge by $k$, multiplying the volume by $k$; adding a multiple of one row to another shears the shape parallel to its base while preserving both base and height, so the determinant stays unchanged.`,
      },
      {
        type: 'table',
        headers: ['Elementary Row Operation', 'Geometric Effect', 'New Determinant'],
        rows: [
          [String.raw`Swap two rows ($R_i \leftrightarrow R_j$)`, 'Flips orientation', String.raw`$-\det(A)$`],
          [String.raw`Scale one row by $k$ ($kR_i \to R_i$)`, String.raw`Scales one edge by $k$`, String.raw`$k\det(A)$`],
          [String.raw`Add multiple of another row ($kR_i + R_j \to R_j$)`, 'Shear; base and height unchanged', String.raw`$\det(A)$ (unchanged)`],
        ],
        caption: 'Operation 3 does the heavy lifting in numerical reduction: it clears entries below the main diagonal without altering the determinant.',
      },
      {
        type: 'heading',
        text: 'Nine Fundamental Determinant Properties',
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Nine Core Properties for Square Matrices',
        body: [
          String.raw`Let $A$ and $B$ be $n \times n$ square matrices and $k \in \mathbb{R}$. Group them mentally into symmetry and zero tests (1–3, 6–7), scaling rules (4–5), and elimination plus multiplication (8–9).`,
        ],
        latex: String.raw`\begin{aligned}
1.\ & \det(A^T) = \det(A) \\
2.\ & \text{Swapping two distinct rows (or columns) negates the determinant } (-\det A). \\
3.\ & \text{If two rows (or columns) are identical, } \det(A) = 0. \\
4.\ & \text{Multiplying one row (or column) by } k \text{ multiplies } \det(A) \text{ by } k. \\
5.\ & \det(kA) = k^n \det(A) \quad \text{(when scaling the entire matrix)} \\
6.\ & \text{If two rows (or columns) are proportional, } \det(A) = 0. \\
7.\ & \text{If a row (or column) is all zeros, } \det(A) = 0. \\
8.\ & \text{Adding a multiple of one row to another leaves } \det(A) \text{ unchanged.} \\
9.\ & \det(AB) = \det(A)\det(B) \quad \text{and } \det(A^{-1}) = \frac{1}{\det(A)} \text{ (if invertible)}.
\end{aligned}`,
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Every Row Rule Applies Equally to Columns',
        body: [
          String.raw`Property 1, $\det(A^T) = \det(A)$, tells us that turning rows into columns never changes the determinant. Therefore swapping, factoring out scalars, spotting zero or proportional lines, and adding a multiple of one line to another all work identically on columns.`,
        ],
      },
      {
        type: 'heading',
        text: 'Why det(kA) = kⁿ det(A) and Why det(A + B) ≠ det(A) + det(B)',
      },
      {
        type: 'paragraph',
        text: String.raw`The determinant is not linear on the entire matrix; it is multilinear, meaning it is linear in each row (or column) separately while the others stay fixed. Multiplying the whole matrix $A$ by $k$ scales row 1 by $k$, row 2 by $k$, and so on through row $n$. Applying Property 4 once per row pulls out $n$ copies of $k$, producing $k^n$. By the same token, addition splits cleanly only inside a single row at a time; adding all rows of $A$ and $B$ together creates cross terms, so in general $\det(A + B) \ne \det(A) + \det(B)$.`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\text{Example } (n = 2, k = 3): &\quad A = \begin{bmatrix} 1 & 2 \\ 0 & 4 \end{bmatrix},\; \det(A) = 4,\; 3A = \begin{bmatrix} 3 & 6 \\ 0 & 12 \end{bmatrix} \;\implies\; \det(3A) = 36 = 3^2 \cdot 4 \\
\text{Addition counterexample:} &\quad \det(I_2 + I_2) = \det(2I_2) = 2^2 \cdot 1 = 4 \ne 1 + 1 = \det(I_2) + \det(I_2)
\end{aligned}`,
        caption: String.raw`Quick sanity check: for the $n \times n$ identity matrix, $\det(kI_n) = k^n$; the exponent is always the matrix size $n$.`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Two Classic Exam Traps',
        body: [
          String.raw`Trap one: pulling $k$ out of $\det(kA)$ without raising it to the power $n$. For a $3 \times 3$ matrix, $\det(2A) = 8\det(A)$; for a $4 \times 4$ matrix, $\det(2A) = 16\det(A)$. Trap two: distributing the determinant across addition. Whenever you see $\det(A + B)$, add the matrices first (or factor if possible) before taking the determinant.`,
        ],
      },
      {
        type: 'heading',
        text: 'Determinants of Triangular Matrices',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Upper Triangular, Lower Triangular, and Diagonal Matrices',
        body: [
          String.raw`Expanding an upper triangular matrix along column 1 leaves only the $u_{11}$ term. Repeating that step on the remaining $(n-1) \times (n-1)$ submatrix leaves just the product of the main diagonal entries. The same holds for lower triangular and diagonal matrices.`,
        ],
        latex: String.raw`\det(U) = u_{11} u_{22} \cdots u_{nn}`,
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Source PDF Arithmetic Correction (p. 83)',
        body: [
          String.raw`On page 83 of the source notes, the $4 \times 4$ lower triangular matrix has diagonal entries $2, 2, 4, 5$. Although the intermediate step reduces to $2 \cdot 2 \cdot 20 = 80$, the final printed value is mistakenly written as $160$. The correct determinant is:`,
        ],
        latex: String.raw`2 \cdot 2 \cdot 4 \cdot 5 = 80`,
      },
      {
        type: 'heading',
        text: 'Multiplicativity and Inverse Determinants',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Products, Powers, and Inverses',
        body: [
          String.raw`For any two $n \times n$ matrices, $\det(AB) = \det(A)\det(B)$ reflects the fact that composing two linear transformations multiplies their volume scaling factors. Repeating this gives $\det(A^k) = (\det A)^k$. When $A$ is invertible, taking the determinant of $AA^{-1} = I_n$ yields $\det(A)\det(A^{-1}) = 1$, forcing $\det(A) \ne 0$ and $\det(A^{-1}) = \frac{1}{\det(A)}$.`,
        ],
        latex: String.raw`\det(AB) = \det(A)\det(B), \qquad \det(A^k) = (\det A)^k, \qquad \det(A^{-1}) = \frac{1}{\det(A)}`,
      },
      {
        type: 'list',
        ordered: true,
        items: [
          String.raw`Scan for instant zeros first: any zero row/column or any two proportional rows/columns immediately gives $\det(A) = 0$.`,
          String.raw`Clear entries below the diagonal using $kR_i + R_j \to R_j$, which preserves the determinant.`,
          String.raw`Record a factor of $(-1)$ outside for every row swap ($R_i \leftrightarrow R_j$) and a factor of $k$ for any scalar pulled from a single row.`,
          String.raw`Once upper triangular, multiply the diagonal entries together with your accumulated sign and scalar factors.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch3-t2-ex-01',
        title: 'Combining Properties to Evaluate a Determinant',
        problem: String.raw`Suppose $A$ and $B$ are invertible $3 \times 3$ matrices with $\det(A) = 4$ and $\det(B) = -3$. Find $\det(2 A^T B^{-1})$.`,
        steps: [
          String.raw`Because $A^T B^{-1}$ is $3 \times 3$ ($n = 3$), pulling out the scalar $2$ introduces $2^3 = 8$: $\det(2 A^T B^{-1}) = 8 \det(A^T B^{-1})$.`,
          String.raw`Apply multiplicativity: $8 \det(A^T B^{-1}) = 8 \cdot \det(A^T) \cdot \det(B^{-1})$.`,
          String.raw`Use $\det(A^T) = \det(A)$ and $\det(B^{-1}) = \frac{1}{\det(B)}$ (valid since $\det(B) = -3 \ne 0$): $8 \cdot 4 \cdot \left(\frac{1}{-3}\right) = -\frac{32}{3}$.`,
        ],
        finalAnswer: String.raw`$-\frac{32}{3}$.`,
      },
      {
        id: 'ch3-t2-ex-02',
        title: '4×4 Determinant via Row Reduction',
        problem: String.raw`Reduce $$P = \begin{bmatrix} 0 & 2 & 1 & 3 \\ 1 & -1 & 2 & 0 \\ 2 & 0 & 1 & 1 \\ -1 & 3 & 0 & 2 \end{bmatrix}$$ to upper triangular form to compute $\det(P)$.`,
        steps: [
          String.raw`Swap $R_1 \leftrightarrow R_2$ to place a $1$ in the top-left pivot; pull out $(-1)$: $\det(P) = -\begin{vmatrix} 1 & -1 & 2 & 0 \\ 0 & 2 & 1 & 3 \\ 2 & 0 & 1 & 1 \\ -1 & 3 & 0 & 2 \end{vmatrix}$.`,
          String.raw`Clear column 1 using $-2R_1 + R_3 \to R_3$ and $R_1 + R_4 \to R_4$ (unchanged): $\det(P) = -\begin{vmatrix} 1 & -1 & 2 & 0 \\ 0 & 2 & 1 & 3 \\ 0 & 2 & -3 & 1 \\ 0 & 2 & 2 & 2 \end{vmatrix}$.`,
          String.raw`Clear column 2 using $-R_2 + R_3 \to R_3$ and $-R_2 + R_4 \to R_4$ (unchanged): $\det(P) = -\begin{vmatrix} 1 & -1 & 2 & 0 \\ 0 & 2 & 1 & 3 \\ 0 & 0 & -4 & -2 \\ 0 & 0 & 1 & -1 \end{vmatrix}$.`,
          String.raw`To avoid fractions, swap $R_3 \leftrightarrow R_4$; the second $(-1)$ cancels the first to $+1$: $\det(P) = +\begin{vmatrix} 1 & -1 & 2 & 0 \\ 0 & 2 & 1 & 3 \\ 0 & 0 & 1 & -1 \\ 0 & 0 & -4 & -2 \end{vmatrix}$.`,
          String.raw`Finish with $4R_3 + R_4 \to R_4$ (new row 4 is $(0, 0, 0, -6)$): $\det(P) = +\begin{vmatrix} 1 & -1 & 2 & 0 \\ 0 & 2 & 1 & 3 \\ 0 & 0 & 1 & -1 \\ 0 & 0 & 0 & -6 \end{vmatrix}$.`,
          String.raw`Multiply the diagonal entries: $\det(P) = 1 \cdot 2 \cdot 1 \cdot (-6) = -12$.`,
        ],
        finalAnswer: String.raw`$\det(P) = -12$.`,
      },
      {
        id: 'ch3-t2-ex-03',
        title: 'Tracking Row Manipulations from a Known Determinant',
        problem: String.raw`Given $\begin{vmatrix} a & b & c \\ d & e & f \\ g & h & i \end{vmatrix} = 5$, evaluate $\begin{vmatrix} 2g & 2h & 2i \\ a + 3d & b + 3e & c + 3f \\ -d & -e & -f \end{vmatrix}$.`,
        steps: [
          String.raw`Factor $2$ out of row 1 and $-1$ out of row 3: $2(-1) \begin{vmatrix} g & h & i \\ a + 3d & b + 3e & c + 3f \\ d & e & f \end{vmatrix}$.`,
          String.raw`Apply $-3R_3 + R_2 \to R_2$ (unchanged) to remove $3d, 3e, 3f$: $-2 \begin{vmatrix} g & h & i \\ a & b & c \\ d & e & f \end{vmatrix}$.`,
          String.raw`Restore the original row order via $R_1 \leftrightarrow R_2$ (sign $-$) followed by $R_2 \leftrightarrow R_3$ (another $-$): $(-2)(-1)(-1) \begin{vmatrix} a & b & c \\ d & e & f \\ g & h & i \end{vmatrix} = -2 \cdot 5 = -10$.`,
        ],
        finalAnswer: String.raw`$-10$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch3-t2-try-01',
        difficulty: 'Orta',
        prompt: String.raw`Reduce $$M = \begin{bmatrix} 0 & 2 & 1 \\ 1 & -1 & 3 \\ 2 & 0 & 1 \end{bmatrix}$$ to triangular form via row operations to compute $\det(M)$.`,
        hint: String.raw`Swap $R_1 \leftrightarrow R_2$ first and remember to pull out a factor of $-1$.`,
        steps: [
          String.raw`Swap $R_1 \leftrightarrow R_2$ (sign $-$): $\det(M) = -\begin{vmatrix} 1 & -1 & 3 \\ 0 & 2 & 1 \\ 2 & 0 & 1 \end{vmatrix}$.`,
          String.raw`Apply $-2R_1 + R_3 \to R_3$ (unchanged): $-\begin{vmatrix} 1 & -1 & 3 \\ 0 & 2 & 1 \\ 0 & 2 & -5 \end{vmatrix}$.`,
          String.raw`Apply $-R_2 + R_3 \to R_3$ to reach upper triangular form: $-\begin{vmatrix} 1 & -1 & 3 \\ 0 & 2 & 1 \\ 0 & 0 & -6 \end{vmatrix}$.`,
          String.raw`Multiply the diagonal entries: $\det(M) = -(1 \cdot 2 \cdot (-6)) = 12$.`,
        ],
        answer: String.raw`$\det(M) = 12$.`,
      },
      {
        id: 'ch3-t2-try-02',
        difficulty: 'Temel',
        prompt: String.raw`If $A$ is a $4 \times 4$ matrix with $\det(A) = -3$, compute $\det(2A)$ and $\det(-A)$.`,
        steps: [
          String.raw`Apply $\det(kA) = k^n \det(A)$ with $n = 4$.`,
          String.raw`$\det(2A) = 2^4 \det(A) = 16 \cdot (-3) = -48$.`,
          String.raw`$\det(-A) = \det((-1)A) = (-1)^4 \det(A) = 1 \cdot (-3) = -3$ (even dimension leaves the sign intact).`,
        ],
        answer: String.raw`$\det(2A) = -48$, $\det(-A) = -3$.`,
      },
      {
        id: 'ch3-t2-try-03',
        difficulty: 'Orta',
        prompt: String.raw`Use $A = \begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix}$ and $B = \begin{bmatrix} 3 & 0 \\ 0 & 1 \end{bmatrix}$ to verify that $\det(A + B) \ne \det(A) + \det(B)$.`,
        steps: [
          String.raw`Individual determinants: $\det(A) = 1 \cdot 2 = 2$ and $\det(B) = 3 \cdot 1 = 3$; their sum is $2 + 3 = 5$.`,
          String.raw`Matrix sum: $A + B = \begin{bmatrix} 4 & 0 \\ 0 & 3 \end{bmatrix}$.`,
          String.raw`Determinant of the sum: $\det(A + B) = 4 \cdot 3 = 12$. Clearly $12 \ne 5$.`,
        ],
        answer: String.raw`$\det(A + B) = 12 \ne 5 = \det(A) + \det(B)$.`,
      },
      {
        id: 'ch3-t2-try-04',
        difficulty: 'İleri',
        prompt: String.raw`Suppose $A$ is a $3 \times 3$ matrix satisfying $A^2 = A$ (idempotent). What values can $\det(A)$ take? What if $A$ is invertible?`,
        steps: [
          String.raw`Take determinants on both sides of $A^2 = A$: $\det(A^2) = \det(A)$.`,
          String.raw`By multiplicativity, $(\det A)^2 = \det(A)$, so $\det(A)\big(\det(A) - 1\big) = 0$.`,
          String.raw`Hence $\det(A) = 0$ or $\det(A) = 1$. If $A$ is invertible, then $\det(A) \ne 0$, forcing $\det(A) = 1$.`,
        ],
        answer: String.raw`$\det(A) \in \{0, 1\}$; if $A$ is invertible, $\det(A) = 1$.`,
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
        text: 'From Cofactors to the Adjoint Matrix',
      },
      {
        type: 'paragraph',
        text: String.raw`In Section 3.1 we used cofactors to compute determinants. Remarkably, arranging those same cofactors into a matrix and taking the transpose yields a closed-form formula for the inverse of any invertible square matrix.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Cofactor Matrix and Adjoint (Adjugate) Matrix',
        body: [
          String.raw`Let $A = [a_{ij}]$ be an $n \times n$ square matrix with cofactors $A_{ij} = (-1)^{i+j} M_{ij}$. The transpose of the cofactor matrix $[A_{ij}]$ is called the adjoint (or adjugate) of $A$.`,
        ],
        latex: String.raw`\operatorname{adj}(A) = [A_{ij}]^T = \begin{bmatrix} A_{11} & A_{21} & \cdots & A_{n1} \\ A_{12} & A_{22} & \cdots & A_{n2} \\ \vdots & \vdots & \ddots & \vdots \\ A_{1n} & A_{2n} & \cdots & A_{nn} \end{bmatrix}`,
      },
      {
        type: 'heading',
        text: 'Why Does A · adj(A) = (det A) Iₙ Hold?',
      },
      {
        type: 'paragraph',
        text: String.raw`Because of the transpose, column $j$ of $\operatorname{adj}(A)$ holds the cofactors of row $j$ of $A$. Now look at entry $(i, j)$ of the product $A \cdot \operatorname{adj}(A)$: it is the dot product of row $i$ of $A$ with column $j$ of $\operatorname{adj}(A)$, namely $\sum_{k=1}^{n} a_{ik} A_{jk}$. Two cases arise. When $i = j$, that sum is literally the Laplace expansion of $\det(A)$ along row $i$. When $i \ne j$, that same sum is the Laplace expansion along row $j$ of a modified matrix $\tilde{A}$ whose row $j$ has been replaced by a copy of row $i$ (since the cofactors of row $j$ do not depend on the entries of row $j$). Because $\tilde{A}$ has two identical rows (row $i$ and row $j$), Property 3 from Section 3.2 forces $\det(\tilde{A}) = 0$.`,
      },
      {
        type: 'formula',
        latex: String.raw`\big(A \cdot \operatorname{adj}(A)\big)_{ij} = \sum_{k=1}^{n} a_{ik} A_{jk} = \begin{cases} \det(A), & i = j \quad (\text{Laplace expansion along row } i) \\ 0, & i \ne j \quad (\text{determinant with two identical rows}) \end{cases}`,
        caption: String.raw`Applying the same argument along columns yields $\operatorname{adj}(A) \cdot A = (\det A) I_n$ as well.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'The Adjoint Identity and Inverse Formula',
        body: [
          String.raw`Every $n \times n$ matrix satisfies $A \cdot \operatorname{adj}(A) = \operatorname{adj}(A) \cdot A = (\det A) I_n$. When $\det(A) \ne 0$, dividing both sides by $\det(A)$ gives the inverse directly.`,
        ],
        latex: String.raw`A^{-1} = \frac{1}{\det(A)} \operatorname{adj}(A) \qquad (\det(A) \ne 0)`,
      },
      {
        type: 'paragraph',
        text: String.raw`The familiar $2 \times 2$ inverse shortcut drops straight out of this formula: for $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$, the cofactors are $A_{11}=d, A_{12}=-c, A_{21}=-b, A_{22}=a$, whose transpose is $\operatorname{adj}(A) = \begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$. For $A = \begin{bmatrix} 3 & 5 \\ 1 & 2 \end{bmatrix}$, we get $\det(A) = 1$, $\operatorname{adj}(A) = \begin{bmatrix} 2 & -5 \\ -1 & 3 \end{bmatrix}$, and $A \cdot \operatorname{adj}(A) = \begin{bmatrix} 6-5 & -15+15 \\ 2-2 & -5+6 \end{bmatrix} = I_2$.`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Most Common Mistake: Forgetting the Transpose',
        body: [
          String.raw`Computing every cofactor accurately and then dividing by $\det(A)$ without transposing is the top exam error on this topic. Remember that the cofactors of row 1 of $A$ ($A_{11}, A_{12}, A_{13}$) become column 1 of $\operatorname{adj}(A)$. If you ever feel unsure, check one off-diagonal entry of $A \cdot \operatorname{adj}(A)$ to make sure it equals $0$.`,
        ],
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Determinant of the Adjoint and the Singular Case',
        body: [
          String.raw`Taking determinants on both sides of $A \cdot \operatorname{adj}(A) = (\det A)I_n$ yields $\det(A)\det(\operatorname{adj}(A)) = (\det A)^n$. Whenever $\det(A) \ne 0$, dividing through by $\det(A)$ gives the identity below. Even when $\det(A) = 0$ (no inverse exists), the equation $A \cdot \operatorname{adj}(A) = 0_{n\times n}$ still holds.`,
        ],
        latex: String.raw`\det(\operatorname{adj}(A)) = (\det A)^{n-1}`,
      },
      {
        type: 'list',
        ordered: true,
        items: [
          String.raw`Compute $\det(A)$ first. If $\det(A) = 0$, stop immediately; $A$ is not invertible.`,
          String.raw`Compute every cofactor $A_{ij} = (-1)^{i+j} M_{ij}$ using the checkerboard signs.`,
          String.raw`Take the transpose to form $\operatorname{adj}(A) = [A_{ij}]^T$.`,
          String.raw`Write $A^{-1} = \frac{1}{\det(A)} \operatorname{adj}(A)$ and spot-check one row-column product against $I_n$.`,
        ],
      },
      {
        type: 'table',
        headers: ['Situation', 'Better Method', 'Why?'],
        rows: [
          [String.raw`$2 \times 2$ inverse`, 'Adjoint shortcut', 'Written down in one line'],
          [String.raw`Symbolic/parametric $3 \times 3$ or proofs`, 'Adjoint method', 'Avoids messy fractional row operations'],
          [String.raw`Numeric $3 \times 3$ or $4 \times 4+$ inverse`, String.raw`Gauss-Jordan ($[A \mid I] \to [I \mid A^{-1}]$)`, 'Faster and less prone to sign slips'],
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch3-t3-ex-01',
        title: '3×3 Inverse via the Adjoint Matrix',
        problem: String.raw`Find $\operatorname{adj}(A)$ and $A^{-1}$ for $$A = \begin{bmatrix} 1 & 2 & 0 \\ 0 & 1 & 3 \\ 2 & 0 & 1 \end{bmatrix}.$$`,
        steps: [
          String.raw`Check invertibility along row 1: $\det(A) = 1(1 - 0) - 2(0 - 6) + 0 = 1 + 12 = 13 \ne 0$.`,
          String.raw`Row 1 cofactors: $A_{11} = +\begin{vmatrix} 1 & 3 \\ 0 & 1 \end{vmatrix} = 1$, $A_{12} = -\begin{vmatrix} 0 & 3 \\ 2 & 1 \end{vmatrix} = 6$, $A_{13} = +\begin{vmatrix} 0 & 1 \\ 2 & 0 \end{vmatrix} = -2$.`,
          String.raw`Row 2 cofactors: $A_{21} = -\begin{vmatrix} 2 & 0 \\ 0 & 1 \end{vmatrix} = -2$, $A_{22} = +\begin{vmatrix} 1 & 0 \\ 2 & 1 \end{vmatrix} = 1$, $A_{23} = -\begin{vmatrix} 1 & 2 \\ 2 & 0 \end{vmatrix} = 4$.`,
          String.raw`Row 3 cofactors: $A_{31} = +\begin{vmatrix} 2 & 0 \\ 1 & 3 \end{vmatrix} = 6$, $A_{32} = -\begin{vmatrix} 1 & 0 \\ 0 & 3 \end{vmatrix} = -3$, $A_{33} = +\begin{vmatrix} 1 & 2 \\ 0 & 1 \end{vmatrix} = 1$.`,
          String.raw`Transpose the cofactor matrix $\begin{bmatrix} 1 & 6 & -2 \\ -2 & 1 & 4 \\ 6 & -3 & 1 \end{bmatrix}$ to obtain $\operatorname{adj}(A) = \begin{bmatrix} 1 & -2 & 6 \\ 6 & 1 & -3 \\ -2 & 4 & 1 \end{bmatrix}$.`,
          String.raw`Divide by $\det(A) = 13$: $A^{-1} = \frac{1}{13}\operatorname{adj}(A)$. Spot-check: row 1 $\cdot$ col 1 $= \frac{1 + 12 + 0}{13} = 1$, row 1 $\cdot$ col 2 $= \frac{-2 + 2 + 0}{13} = 0$.`,
        ],
        finalAnswer: String.raw`$A^{-1} = \frac{1}{13}\begin{bmatrix} 1 & -2 & 6 \\ 6 & 1 & -3 \\ -2 & 4 & 1 \end{bmatrix}$.`,
      },
      {
        id: 'ch3-t3-ex-02',
        title: 'Adjoint and Inverse of a Parametric 3×3 Matrix',
        problem: String.raw`Determine all values of $k$ for which $$K = \begin{bmatrix} 1 & 0 & 2 \\ 0 & 1 & -1 \\ k & 0 & 1 \end{bmatrix}$$ is invertible, then find $\operatorname{adj}(K)$ and $K^{-1}$.`,
        steps: [
          String.raw`Expand along column 2 (two zeros): $\det(K) = 1(+1)\begin{vmatrix} 1 & 2 \\ k & 1 \end{vmatrix} = 1 - 2k$. Thus $K$ is invertible iff $k \ne \frac{1}{2}$.`,
          String.raw`Row 1 cofactors: $K_{11} = +(1 - 0) = 1$, $K_{12} = -(0 - (-k)) = -k$, $K_{13} = +(0 - k) = -k$.`,
          String.raw`Row 2 cofactors: $K_{21} = -(0 - 0) = 0$, $K_{22} = +(1 - 2k) = 1 - 2k$, $K_{23} = -(0 - 0) = 0$.`,
          String.raw`Row 3 cofactors: $K_{31} = +(0 - 2) = -2$, $K_{32} = -(-1 - 0) = 1$, $K_{33} = +(1 - 0) = 1$.`,
          String.raw`Transpose: $\operatorname{adj}(K) = \begin{bmatrix} 1 & -k & -k \\ 0 & 1-2k & 0 \\ -2 & 1 & 1 \end{bmatrix}^T = \begin{bmatrix} 1 & 0 & -2 \\ -k & 1-2k & 1 \\ -k & 0 & 1 \end{bmatrix}$. (Check: $K \cdot \operatorname{adj}(K) = (1 - 2k)I_3$.)`,
          String.raw`For $k \ne \frac{1}{2}$, $K^{-1} = \frac{1}{1 - 2k}\operatorname{adj}(K)$.`,
        ],
        finalAnswer: String.raw`For $k \ne \frac{1}{2}$, $K^{-1} = \frac{1}{1 - 2k}\begin{bmatrix} 1 & 0 & -2 \\ -k & 1-2k & 1 \\ -k & 0 & 1 \end{bmatrix}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch3-t3-try-01',
        difficulty: 'Temel',
        prompt: String.raw`If $B$ is a $3 \times 3$ matrix with $\det(B) = 5$, compute $\det(\operatorname{adj}(B))$.`,
        hint: String.raw`Take the determinant of both sides of $B \cdot \operatorname{adj}(B) = \det(B) I_3$.`,
        steps: [
          String.raw`Write $\det(B \cdot \operatorname{adj}(B)) = \det(\det(B) I_3)$.`,
          String.raw`Use multiplicativity on the left and scalar scaling ($n = 3$) on the right: $\det(B) \cdot \det(\operatorname{adj}(B)) = (\det B)^3$.`,
          String.raw`Since $\det(B) = 5 \ne 0$, divide through: $\det(\operatorname{adj}(B)) = (\det B)^2 = 5^2 = 25$.`,
        ],
        answer: String.raw`$25$.`,
      },
      {
        id: 'ch3-t3-try-02',
        difficulty: 'Temel',
        prompt: String.raw`Compute $\operatorname{adj}(A)$ and $A^{-1}$ for $$A = \begin{bmatrix} 4 & -2 \\ 3 & 1 \end{bmatrix}.$$`,
        steps: [
          String.raw`Determinant: $\det(A) = (4)(1) - (-2)(3) = 4 + 6 = 10 \ne 0$.`,
          String.raw`Cofactors: $A_{11} = 1$, $A_{12} = -3$, $A_{21} = 2$, $A_{22} = 4$. Transpose: $\operatorname{adj}(A) = \begin{bmatrix} 1 & 2 \\ -3 & 4 \end{bmatrix}$.`,
          String.raw`Inverse: $A^{-1} = \frac{1}{10}\begin{bmatrix} 1 & 2 \\ -3 & 4 \end{bmatrix}$. (Check: $\begin{bmatrix} 4 & -2 \\ 3 & 1 \end{bmatrix}\begin{bmatrix} 1 & 2 \\ -3 & 4 \end{bmatrix} = 10 I_2$.)`,
        ],
        answer: String.raw`$\operatorname{adj}(A) = \begin{bmatrix} 1 & 2 \\ -3 & 4 \end{bmatrix}$, $A^{-1} = \frac{1}{10}\begin{bmatrix} 1 & 2 \\ -3 & 4 \end{bmatrix}$.`,
      },
      {
        id: 'ch3-t3-try-03',
        difficulty: 'İleri',
        prompt: String.raw`Let $A$ be a $3 \times 3$ matrix with $\det(A) = 2$. Compute $\det(\operatorname{adj}(2A))$.`,
        hint: String.raw`Find $\det(2A) = 2^3 \det(A)$ first, then apply $\det(\operatorname{adj}(M)) = (\det M)^{n-1}$ to $M = 2A$.`,
        steps: [
          String.raw`Since $M = 2A$ is $3 \times 3$ ($n = 3$), $\det(M) = \det(2A) = 2^3 \det(A) = 8 \cdot 2 = 16$.`,
          String.raw`Apply $\det(\operatorname{adj}(M)) = (\det M)^{n-1}$ with $n = 3$ and $\det(M) = 16$.`,
          String.raw`$\det(\operatorname{adj}(2A)) = 16^{3-1} = 16^2 = 256$.`,
        ],
        answer: String.raw`$256$.`,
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
        text: 'Deriving Cramer’s Rule from the Adjoint Inverse',
      },
      {
        type: 'paragraph',
        text: String.raw`Let $A\mathbf{x} = \mathbf{b}$ be an $n \times n$ linear system with $\det(A) \ne 0$. From Section 3.3, $A^{-1} = \frac{1}{\det(A)}\operatorname{adj}(A)$. Left-multiplying both sides by $A^{-1}$ gives $\mathbf{x} = \frac{1}{\det(A)}\operatorname{adj}(A)\mathbf{b}$. Now read the $j$-th component of this vector: row $j$ of $\operatorname{adj}(A)$ holds the cofactors of column $j$ of $A$ ($A_{1j}, A_{2j}, \dots, A_{nj}$). Dotting that row with $\mathbf{b}$ produces the exact Laplace expansion along column $j$ of the matrix obtained by replacing column $j$ of $A$ with $\mathbf{b}$.`,
      },
      {
        type: 'formula',
        latex: String.raw`x_j = \frac{1}{\det(A)}\big(\operatorname{adj}(A)\,\mathbf{b}\big)_j = \frac{1}{\det(A)} \sum_{i=1}^{n} b_i A_{ij} = \frac{D_j}{D}`,
        caption: String.raw`Because the cofactors $A_{ij}$ do not depend on column $j$ of $A$, swapping column $j$ for $\mathbf{b}$ replaces $a_{ij}$ by $b_i$ in the expansion.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Cramer’s Rule',
        body: [
          String.raw`For a square $n \times n$ system $A\mathbf{x} = \mathbf{b}$ with $D = \det(A) \ne 0$, there is a unique solution. Letting $D_j$ be the determinant formed by replacing column $j$ of $A$ with the right-hand side vector $\mathbf{b}$, each unknown is given by the ratio below.`,
        ],
        latex: String.raw`x_j = \frac{D_j}{D} \qquad (j = 1, 2, \dots, n)`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\text{System:} &\quad \begin{cases} 2x + y = 7 \\ x - 3y = -7 \end{cases} \\
\text{Coefficient determinant:} &\quad D = \begin{vmatrix} 2 & 1 \\ 1 & -3 \end{vmatrix} = -7 \\
\text{For } x\text{ (replace col 1 with }\mathbf{b}\text{):} &\quad D_x = \begin{vmatrix} 7 & 1 \\ -7 & -3 \end{vmatrix} = -14 \;\implies\; x = \frac{-14}{-7} = 2 \\
\text{For } y\text{ (replace col 2 with }\mathbf{b}\text{):} &\quad D_y = \begin{vmatrix} 2 & 7 \\ 1 & -7 \end{vmatrix} = -21 \;\implies\; y = \frac{-21}{-7} = 3
\end{aligned}`,
        caption: String.raw`Check: $2(2) + 3 = 7$ and $2 - 3(3) = -7$.`,
      },
      {
        type: 'heading',
        text: 'Geometric Meaning in 2D',
      },
      {
        type: 'paragraph',
        text: String.raw`Write a two-variable system in column form as $x\mathbf{a}_1 + y\mathbf{a}_2 = \mathbf{b}$. The signed area of the parallelogram spanned by $\mathbf{b}$ and $\mathbf{a}_2$ is $\det([\mathbf{b}\; \mathbf{a}_2]) = \det([x\mathbf{a}_1 + y\mathbf{a}_2\; \mathbf{a}_2]) = x\det([\mathbf{a}_1\; \mathbf{a}_2])$, since subtracting a multiple of column 2 from column 1 leaves the determinant unchanged. Thus $x = D_x / D$ is literally a ratio of two signed parallelogram areas.`,
      },
      {
        type: 'heading',
        text: 'When to Use Cramer’s Rule — and When Not To',
      },
      {
        type: 'table',
        headers: ['Situation', 'Smarter Method', 'Why?'],
        rows: [
          [String.raw`You need only one unknown (e.g., $y$)`, 'Cramer', 'Skips computing the remaining variables'],
          [String.raw`Parametric $2 \times 2$ or $3 \times 3$ system`, 'Cramer', 'Avoids fractional row operations'],
          [String.raw`Full solution of a $4 \times 4$ or larger system`, 'Gauss / Gauss-Jordan', String.raw`Cramer requires $n+1$ large determinants`],
          [String.raw`$D = 0$ or non-square system ($m \ne n$)`, 'Gauss / RREF', 'Cramer’s rule does not apply'],
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Two Cases Where You Should Not Use Cramer’s Rule',
        body: [
          String.raw`First, when $D = 0$: the rule stops, and $D = 0$ does not mean no solution. The system is either inconsistent (no solution) or has infinitely many solutions, and you must switch to Gaussian elimination to decide. For instance, $x+y=2,\; 2x+2y=4$ has $D=0$ and infinitely many solutions, whereas $x+y=2,\; 2x+2y=5$ also has $D=0$ and no solution.`,
          String.raw`Second, for large $n$: evaluating $n+1$ determinants by cofactor expansion takes $O((n+1)!)$ operations, whereas Gaussian elimination solves the entire system in $O(n^3)$. For that reason, numerical software never solves large linear systems via Cramer’s rule.`,
        ],
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Quick Payoff for Homogeneous Systems',
        body: [
          String.raw`When $\mathbf{b} = \mathbf{0}$ ($A\mathbf{x} = \mathbf{0}$), every $D_j$ contains an all-zero column and therefore equals $0$. Whenever $\det(A) \ne 0$, Cramer’s rule immediately certifies that the trivial solution $\mathbf{x} = \mathbf{0}$ is the only solution.`,
        ],
      },
      {
        type: 'list',
        ordered: true,
        items: [
          String.raw`Align the system as $A\mathbf{x} = \mathbf{b}$ (variables lined up on the left, constants on the right) and confirm it is square.`,
          String.raw`Compute $D = \det(A)$ first. If $D = 0$, stop and switch to Gaussian elimination.`,
          String.raw`For each requested variable $x_j$, replace column $j$ with $\mathbf{b}$ to get $D_j$, then compute $x_j = D_j / D$.`,
          String.raw`Substitute your solution back into at least one original equation as a quick verification.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch3-t4-ex-01',
        title: 'Solving a 3×3 System with Cramer’s Rule',
        problem: String.raw`Solve $$\begin{cases} x + y - z = 2 \\ 2x - y + z = 1 \\ x + 2y + z = 6 \end{cases}$$ using Cramer’s rule.`,
        steps: [
          String.raw`Extract the coefficient matrix $A$ and right-hand side vector $\mathbf{b} = \begin{bmatrix} 2 \\ 1 \\ 6 \end{bmatrix}$.`,
          String.raw`$D = \begin{vmatrix} 1 & 1 & -1 \\ 2 & -1 & 1 \\ 1 & 2 & 1 \end{vmatrix}$: positives $(-1 + 1 - 4) = -4$, negatives $(1 + 2 + 2) = 5$, so $D = -4 - 5 = -9 \ne 0$ (unique solution).`,
          String.raw`Replace column 1 with $\mathbf{b}$: $D_x = \begin{vmatrix} 2 & 1 & -1 \\ 1 & -1 & 1 \\ 6 & 2 & 1 \end{vmatrix} = (-2 + 6 - 2) - (6 + 4 + 1) = 2 - 11 = -9 \implies x = \frac{-9}{-9} = 1$.`,
          String.raw`Replace column 2 with $\mathbf{b}$: $D_y = \begin{vmatrix} 1 & 2 & -1 \\ 2 & 1 & 1 \\ 1 & 6 & 1 \end{vmatrix} = (1 + 2 - 12) - (-1 + 6 + 4) = -9 - 9 = -18 \implies y = \frac{-18}{-9} = 2$.`,
          String.raw`Replace column 3 with $\mathbf{b}$: $D_z = \begin{vmatrix} 1 & 1 & 2 \\ 2 & -1 & 1 \\ 1 & 2 & 6 \end{vmatrix} = (-6 + 1 + 8) - (-2 + 2 + 12) = 3 - 12 = -9 \implies z = \frac{-9}{-9} = 1$.`,
          String.raw`Check: $1 + 2 - 1 = 2$, $2(1) - 2 + 1 = 1$, $1 + 2(2) + 1 = 6$.`,
        ],
        finalAnswer: String.raw`$(x, y, z) = (1, 2, 1)$.`,
      },
      {
        id: 'ch3-t4-ex-02',
        title: 'Parametric System: Unique Solution Condition and D = 0 Cases',
        problem: String.raw`For the system $$\begin{cases} kx + 2y = 4 \\ 3x + (k + 1)y = 6 \end{cases}$$ find the values of $k$ for which Cramer’s rule guarantees a unique solution, write $(x, y)$ in terms of $k$, and classify each case where $D = 0$.`,
        steps: [
          String.raw`Coefficient determinant: $D = \begin{vmatrix} k & 2 \\ 3 & k + 1 \end{vmatrix} = k(k + 1) - 6 = k^2 + k - 6 = (k + 3)(k - 2)$.`,
          String.raw`A unique solution exists iff $D \ne 0$, i.e., $k \ne -3$ and $k \ne 2$.`,
          String.raw`$D_x = \begin{vmatrix} 4 & 2 \\ 6 & k + 1 \end{vmatrix} = 4k + 4 - 12 = 4(k - 2)$ and $D_y = \begin{vmatrix} k & 4 \\ 3 & 6 \end{vmatrix} = 6k - 12 = 6(k - 2)$.`,
          String.raw`For $k \ne -3, 2$, cancel $(k - 2)$: $x = \frac{4(k - 2)}{(k + 3)(k - 2)} = \frac{4}{k + 3}$ and $y = \frac{6(k - 2)}{(k + 3)(k - 2)} = \frac{6}{k + 3}$.`,
          String.raw`At $k = 2$, the equations become $2x + 2y = 4$ and $3x + 3y = 6$; both reduce to $x + y = 2$ (infinitely many solutions).`,
          String.raw`At $k = -3$, the equations become $-3x + 2y = 4$ and $3x - 2y = 6$; adding them yields the contradiction $0 = 10$ (no solution).`,
        ],
        finalAnswer: String.raw`For $k \ne -3, 2$, $(x, y) = \left(\frac{4}{k + 3},\; \frac{6}{k + 3}\right)$; $k = 2$ gives infinitely many solutions, and $k = -3$ gives no solution.`,
      },
    ],
    tryIt: [
      {
        id: 'ch3-t4-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Using Cramer’s rule, find only $y$ in $$\begin{cases} 3x + 4y = 10 \\ 2x - y = 3. \end{cases}$$`,
        steps: [
          String.raw`Since only $y$ is requested, compute $D$ and $D_y$, replacing column 2 with the constant vector.`,
          String.raw`$D = \begin{vmatrix} 3 & 4 \\ 2 & -1 \end{vmatrix} = -3 - 8 = -11 \ne 0$.`,
          String.raw`$D_y = \begin{vmatrix} 3 & 10 \\ 2 & 3 \end{vmatrix} = 9 - 20 = -11 \implies y = \frac{-11}{-11} = 1$.`,
        ],
        answer: String.raw`$y = 1$.`,
      },
      {
        id: 'ch3-t4-try-02',
        difficulty: 'Orta',
        prompt: String.raw`Using Cramer’s rule, find only $z$ in $$\begin{cases} x + 2y + z = 4 \\ 2x - y + z = 1 \\ x + y - z = 2 \end{cases}$$ without solving for $x$ or $y$.`,
        hint: String.raw`Form $D_z$ by replacing column 3 of $A$ with $\mathbf{b} = (4, 1, 2)^T$.`,
        steps: [
          String.raw`$D = \begin{vmatrix} 1 & 2 & 1 \\ 2 & -1 & 1 \\ 1 & 1 & -1 \end{vmatrix} = (1 + 2 + 2) - (-1 + 1 - 4) = 5 - (-4) = 9 \ne 0$.`,
          String.raw`$D_z = \begin{vmatrix} 1 & 2 & 4 \\ 2 & -1 & 1 \\ 1 & 1 & 2 \end{vmatrix} = (-2 + 2 + 8) - (-4 + 1 + 8) = 8 - 5 = 3$.`,
          String.raw`Ratio: $z = \frac{D_z}{D} = \frac{3}{9} = \frac{1}{3}$.`,
        ],
        answer: String.raw`$z = \frac{1}{3}$.`,
      },
      {
        id: 'ch3-t4-try-03',
        difficulty: 'Orta',
        prompt: String.raw`Can Cramer’s rule be applied to $$\begin{cases} 2x - 4y = 6 \\ -x + 2y = -3? \end{cases}$$ Describe the solution set.`,
        steps: [
          String.raw`Compute the coefficient determinant: $D = \begin{vmatrix} 2 & -4 \\ -1 & 2 \end{vmatrix} = 4 - 4 = 0$.`,
          String.raw`Since $D = 0$, Cramer’s rule cannot be used.`,
          String.raw`Multiplying equation 2 by $-2$ reproduces equation 1 ($2x - 4y = 6$), so the system has infinitely many solutions: $(3 + 2t, t)$ for $t \in \mathbb{R}$.`,
        ],
        answer: String.raw`No ($D = 0$); the equations represent the same line, giving infinitely many solutions $(3 + 2t, t)$, $t \in \mathbb{R}$.`,
      },
    ],
  },
];
