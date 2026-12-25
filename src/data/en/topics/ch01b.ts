import type { TopicContent } from '../../../types/curriculum';

export const CH01B_TOPICS_EN: TopicContent[] = [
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
        text: String.raw`In addition and subtraction, matching entries pair up directly, so it can feel natural to expect multiplication to behave the same way. Yet matrices are more than grids of numbers: they carry the coefficients of linear systems and encode transformations of space. When you apply one transformation after another, each output component depends on a weighted sum of all input components rather than a single entry. That is why matrix multiplication is defined as a row-by-column inner product.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Matrix Multiplication and Size Compatibility',
        body: [
          String.raw`Let $A = [a_{ij}]$ be an $n \times m$ matrix and $B = [b_{ij}]$ be an $m \times k$ matrix. For the product $AB$ to exist, the number of columns of the left matrix ($m$) must equal the number of rows of the right matrix ($m$). Otherwise, entries in a row and a column cannot pair up one to one.`,
          String.raw`Writing the dimensions side by side as $(n \times m)(m \times k) \to (n \times k)$ gives a quick check: the inner numbers confirm compatibility, and the outer numbers give the size of $C = AB$.`,
        ],
        latex: String.raw`c_{ij} = \sum_{r=1}^{m} a_{ir} b_{rj} = a_{i1}b_{1j} + a_{i2}b_{2j} + \cdots + a_{im}b_{mj}`,
      },
      {
        type: 'diagram',
        diagramId: 'matrix-mul-row-col',
        caption: String.raw`In $C = AB$, entry $c_{ij}$ comes from pairing row $i$ of $A$ with column $j$ of $B$, multiplying matching terms, and summing them.`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\begin{bmatrix} 1 & 2 & 0 \\ 0 & 2 & -1 \end{bmatrix}_{2\times 3}
\begin{bmatrix} 1 & 0 & 1 & -2 \\ 2 & 1 & 3 & 0 \\ 0 & 4 & 3 & 2 \end{bmatrix}_{3\times 4}
&= \begin{bmatrix} 1(1)+2(2)+0(0) & 1(0)+2(1)+0(4) & 1(1)+2(3)+0(3) & 1(-2)+2(0)+0(2) \\ 0(1)+2(2)+(-1)(0) & 0(0)+2(1)+(-1)(4) & 0(1)+2(3)+(-1)(3) & 0(-2)+2(0)+(-1)(2) \end{bmatrix} \\
&= \begin{bmatrix} 5 & 2 & 7 & -2 \\ 4 & -2 & 3 & -2 \end{bmatrix}_{2\times 4}
\end{aligned}`,
        caption: String.raw`The inner dimensions match ($3 = 3$), so the product is defined and has outer size $2 \times 4$ (PDF p. 10). By contrast, $BA$ would be $(3\times 4)(2\times 3)$ and is not even defined.`,
      },
      {
        type: 'heading',
        text: 'Loss of Commutativity and Broken Arithmetic Rules',
      },
      {
        type: 'paragraph',
        text: String.raw`With real numbers, $3 \cdot 5 = 5 \cdot 3$, so order never affects the answer. With matrices, multiplication represents applying two actions in sequence, and order changes the result: putting on socks and then shoes is not the same as doing it in reverse. Beyond that, $BA$ may fail to exist even when $AB$ is well defined, and even when both matrices are square of the same size, $AB \ne BA$ in general.`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
AB &= \begin{bmatrix} 1 & 0 \\ 2 & 1 \end{bmatrix}\begin{bmatrix} 1 & 3 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 1 & 3 \\ 2 & 7 \end{bmatrix} \\
BA &= \begin{bmatrix} 1 & 3 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 2 & 1 \end{bmatrix} = \begin{bmatrix} 7 & 3 \\ 2 & 1 \end{bmatrix} \qquad (AB \ne BA)
\end{aligned}`,
        caption: String.raw`Multiplying the exact same two $2 \times 2$ matrices in reverse order changes the diagonal entries completely.`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Valid Multiplication Rules, Commuting Matrices, and Powers',
        body: [
          String.raw`Whenever matrix dimensions allow the sums and products to be formed, the following rules hold:`,
          String.raw`- Associativity: $A(BC) = (AB)C$. You may shift parentheses, provided you never rearrange the order of the factors.`,
          String.raw`- Distributivity: $A(B + C) = AB + AC$ and $(A + B)C = AC + BC$. Keep left multiplication on the left and right multiplication on the right.`,
          String.raw`- Identity matrix: for an $n \times m$ matrix $A$, $I_n A = A$ and $A I_m = A$. The single $1$ in each row of the identity matrix simply copies each entry unchanged.`,
          String.raw`- Commuting (commutative) matrices: although $AB \ne BA$ in general, two square matrices of the same size that satisfy $AB = BA$ are called commuting matrices.`,
          String.raw`- Matrix powers: for an $n \times n$ square matrix $A$ and nonnegative integers $p, q$, define $A^0 = I_n$, $A^1 = A$, and $A^p = A \cdots A$ ($p$ factors). Since a matrix always commutes with itself, $A^p A^q = A^{p+q}$ and $(A^p)^q = A^{pq}$.`,
        ],
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
A &= \begin{bmatrix} 1 & 3 \\ 3 & 1 \end{bmatrix}, \quad B = \begin{bmatrix} 1 & -2 \\ -2 & 1 \end{bmatrix} \\
AB &= \begin{bmatrix} 1(1)+3(-2) & 1(-2)+3(1) \\ 3(1)+1(-2) & 3(-2)+1(1) \end{bmatrix} = \begin{bmatrix} -5 & 1 \\ 1 & -5 \end{bmatrix} = BA
\end{aligned}`,
        caption: String.raw`A special commuting pair (PDF p. 13): both multiplication orders yield the exact same matrix.`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Zero Divisors and Failure of Cancellation',
        body: [
          String.raw`For real numbers, $ab = 0$ forces at least one factor to be zero, and $ab = ac$ with $a \ne 0$ implies $b = c$. Both laws break down for matrices because a nonzero matrix can collapse an entire row or direction and permanently destroy information.`,
          String.raw`Zero divisors: both $M = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ and $N = \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}$ are nonzero, yet $MN = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$.`,
          String.raw`Cancellation fails: using the same $M$, take $P = \begin{bmatrix} 2 & 3 \\ 1 & 5 \end{bmatrix}$ and $Q = \begin{bmatrix} 2 & 3 \\ 9 & 7 \end{bmatrix}$. Because $M$ zeroes out row 2, $MP = MQ = \begin{bmatrix} 2 & 3 \\ 0 & 0 \end{bmatrix}$ even though $P \ne Q$. You cannot cancel $M$ from both sides.`,
        ],
      },
      {
        type: 'heading',
        text: 'Inverse Matrices and Reversibility',
      },
      {
        type: 'paragraph',
        text: String.raw`Because the matrix $M$ above erases row 2 permanently, no matrix can reconstruct the input from $MP$. When a square matrix $A$ loses no information and admits another matrix that completely reverses its effect, we obtain the matrix analogue of $a \cdot a^{-1} = 1$. For rectangular matrices, the symmetric condition $AB = BA = I$ cannot even have matching sizes, so inverses are defined solely for square matrices.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Inverse Matrix (Regular vs. Singular)',
        body: [
          String.raw`Let $A$ be a square matrix of order $n$. If there exists a matrix $B$ such that $AB = BA = I_n$, then $B$ is called the inverse of $A$ and is written $A^{-1}$.`,
          String.raw`A matrix possessing an inverse is called invertible (regular or nonsingular); one without an inverse is called singular.`,
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Uniqueness of the Inverse',
        body: [
          String.raw`If a square matrix $A$ has an inverse, that inverse is unique. A short associative chain proves why: suppose $AB = I_n$ and $CA = I_n$. Then:`,
        ],
        latex: String.raw`B = I_n B = (CA)B = C(AB) = C I_n = C`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Inverse of a 2×2 Matrix and Its Derivation',
        body: [
          String.raw`Given $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$, form $A^{\#} = \begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$ by swapping the main diagonal and negating the off-diagonal. Multiplying directly cancels both off-diagonal entries:`,
          String.raw`$AA^{\#} = \begin{bmatrix} ad - bc & -ab + ba \\ cd - dc & -cb + ad \end{bmatrix} = (ad - bc)I_2$, and the same holds for $A^{\#}A$. Whenever $ad - bc \ne 0$, dividing both sides by $ad - bc$ produces the inverse; when $ad - bc = 0$, no inverse exists and $A$ is singular.`,
        ],
        latex: String.raw`A^{-1} = \frac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix} \qquad (ad - bc \ne 0)`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Core Laws for Invertible Matrices',
        body: [
          String.raw`Let $A$ and $B$ be invertible $n \times n$ matrices, $n$ a nonnegative integer, and $c \ne 0$ a scalar:`,
          String.raw`- $(A^{-1})^{-1} = A$. Undoing the undo returns the original matrix.`,
          String.raw`- $(AB)^{-1} = B^{-1}A^{-1}$. If $A$ acts first and $B$ acts second, reversing the sequence requires undoing $B$ first and $A$ second—just like taking off shoes before socks. Check: $(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = A I_n A^{-1} = I_n$.`,
          String.raw`- $(A^n)^{-1} = (A^{-1})^n = A^{-n}$. Undoing $n$ applications of $A$ equals applying $A^{-1}$ exactly $n$ times.`,
          String.raw`- $(cA)^{-1} = c^{-1}A^{-1}$ ($c \ne 0$). Reversing a scaling by $c$ requires scaling by $1/c$ along with $A^{-1}$.`,
          String.raw`- $(A^T)^{-1} = (A^{-1})^T$. From $(AB)^T = B^T A^T$, we get $A^T (A^{-1})^T = (A^{-1}A)^T = I_n^T = I_n$.`,
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Source PDF Correction Note (p. 16)',
        body: [
          String.raw`In item (iii) of the theorem on page 16 of the source PDF, both the inverse exponent and the condition $c \ne 0$ were omitted, printing $(c \cdot A) = c^{-1}A^{-1}$. The correct statement is: for $c \ne 0$, $(cA)^{-1} = c^{-1}A^{-1}$. When $c = 0$, $0 \cdot A = 0$ is the zero matrix and has no inverse.`,
        ],
      },
      {
        type: 'table',
        headers: ['Property / Rule', 'Real Numbers', 'Matrices'],
        rows: [
          ['Multiplication order', String.raw`Always $ab = ba$`, String.raw`In general $AB \ne BA$`],
          ['Zero product', String.raw`$ab = 0 \implies a=0$ or $b=0$`, String.raw`$AB = 0$ is possible with $A \ne 0, B \ne 0$`],
          ['Cancellation', String.raw`$ab = ac, a \ne 0 \implies b = c$`, String.raw`$B = C$ holds only if $A$ is invertible`],
          ['Inverse of a product', String.raw`$(ab)^{-1} = a^{-1}b^{-1}$`, String.raw`$(AB)^{-1} = B^{-1}A^{-1}$ (order reverses)`],
          ['Associativity & distributivity', String.raw`Hold`, String.raw`Hold whenever sizes match`],
        ],
        caption: String.raw`Summary of the key differences separating matrix algebra from ordinary real-number arithmetic.`,
      },
    ],
    workedExamples: [
      {
        id: 'ch1-t4-ex-01',
        title: 'How Order Changes the Product (AB vs. BA)',
        problem: String.raw`$$A = \begin{bmatrix} 2 & -1 \\ 3 & 0 \end{bmatrix}, \quad B = \begin{bmatrix} 1 & 4 \\ -2 & 5 \end{bmatrix}$$ Compute both $AB$ and $BA$ and compare them.`,
        steps: [
          String.raw`Both matrices are $2 \times 2$, so both $AB$ and $BA$ exist and are $2 \times 2$. Compute every entry using $c_{ij} = \sum_{r=1}^{2} a_{ir}b_{rj}$.`,
          String.raw`For $AB$, pair the rows of $A$ with the columns of $B$: $c_{11} = 2(1) + (-1)(-2) = 2 + 2 = 4$, $c_{12} = 2(4) + (-1)(5) = 8 - 5 = 3$, $c_{21} = 3(1) + 0(-2) = 3 + 0 = 3$, $c_{22} = 3(4) + 0(5) = 12 + 0 = 12$.`,
          String.raw`Thus $AB = \begin{bmatrix} 4 & 3 \\ 3 & 12 \end{bmatrix}$.`,
          String.raw`For $BA$, swap the order and pair the rows of $B$ with the columns of $A$: $d_{11} = 1(2) + 4(3) = 2 + 12 = 14$, $d_{12} = 1(-1) + 4(0) = -1 + 0 = -1$, $d_{21} = (-2)(2) + 5(3) = -4 + 15 = 11$, $d_{22} = (-2)(-1) + 5(0) = 2 + 0 = 2$.`,
          String.raw`Thus $BA = \begin{bmatrix} 14 & -1 \\ 11 & 2 \end{bmatrix}$. Because entries differ (for instance, $4 \ne 14$ at $(1,1)$), we conclude $AB \ne BA$.`,
        ],
        finalAnswer: String.raw`$AB = \begin{bmatrix} 4 & 3 \\ 3 & 12 \end{bmatrix}$, $BA = \begin{bmatrix} 14 & -1 \\ 11 & 2 \end{bmatrix}$ ($AB \ne BA$).`,
      },
      {
        id: 'ch1-t4-ex-02',
        title: 'Matrix Powers and a Matrix Polynomial',
        problem: String.raw`Given $$A = \begin{bmatrix} 1 & 2 \\ -1 & 3 \end{bmatrix}$$ compute $A^2$, $A^3$, and $A^2 - 4A + 5I_2$.`,
        steps: [
          String.raw`Compute $A^2 = AA$ entry by entry: $(1,1): 1(1)+2(-1) = -1$, $(1,2): 1(2)+2(3) = 8$, $(2,1): (-1)(1)+3(-1) = -4$, $(2,2): (-1)(2)+3(3) = 7$. Hence $A^2 = \begin{bmatrix} -1 & 8 \\ -4 & 7 \end{bmatrix}$.`,
          String.raw`Multiply $A^3 = A^2 A$: $(1,1): (-1)(1)+8(-1) = -9$, $(1,2): (-1)(2)+8(3) = 22$, $(2,1): (-4)(1)+7(-1) = -11$, $(2,2): (-4)(2)+7(3) = 13$. So $A^3 = \begin{bmatrix} -9 & 22 \\ -11 & 13 \end{bmatrix}$.`,
          String.raw`Cross-check with $AA^2$: $(1,1): 1(-1)+2(-4) = -9$, $(1,2): 1(8)+2(7) = 22$, $(2,1): (-1)(-1)+3(-4) = -11$, $(2,2): (-1)(8)+3(7) = 13$. Both orders agree.`,
          String.raw`For the polynomial, evaluate $-4A = \begin{bmatrix} -4 & -8 \\ 4 & -12 \end{bmatrix}$ and $5I_2 = \begin{bmatrix} 5 & 0 \\ 0 & 5 \end{bmatrix}$. Adding the three matrices yields $A^2 - 4A + 5I_2 = \begin{bmatrix} -1-4+5 & 8-8+0 \\ -4+4+0 & 7-12+5 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$.`,
        ],
        finalAnswer: String.raw`$A^2 = \begin{bmatrix} -1 & 8 \\ -4 & 7 \end{bmatrix}$, $A^3 = \begin{bmatrix} -9 & 22 \\ -11 & 13 \end{bmatrix}$, $A^2 - 4A + 5I_2 = 0_{2\times 2}$.`,
      },
      {
        id: 'ch1-t4-ex-03',
        title: '2×2 Inverse and Verifying (PQ)⁻¹ = Q⁻¹P⁻¹',
        problem: String.raw`$$P = \begin{bmatrix} 3 & 2 \\ 4 & 3 \end{bmatrix}, \quad Q = \begin{bmatrix} 2 & 1 \\ 5 & 3 \end{bmatrix}$$ Compute $(PQ)^{-1}$ both directly from the product $PQ$ and via $Q^{-1}P^{-1}$, then compare.`,
        steps: [
          String.raw`First compute the product: $PQ = \begin{bmatrix} 3(2)+2(5) & 3(1)+2(3) \\ 4(2)+3(5) & 4(1)+3(3) \end{bmatrix} = \begin{bmatrix} 16 & 9 \\ 23 & 13 \end{bmatrix}$.`,
          String.raw`For $PQ$, $ad - bc = 16(13) - 9(23) = 208 - 207 = 1 \ne 0$, so $(PQ)^{-1} = \frac{1}{1}\begin{bmatrix} 13 & -9 \\ -23 & 16 \end{bmatrix} = \begin{bmatrix} 13 & -9 \\ -23 & 16 \end{bmatrix}$.`,
          String.raw`Now find each inverse separately. For $P$, $ad - bc = 3(3) - 2(4) = 1 \implies P^{-1} = \begin{bmatrix} 3 & -2 \\ -4 & 3 \end{bmatrix}$. For $Q$, $ad - bc = 2(3) - 1(5) = 1 \implies Q^{-1} = \begin{bmatrix} 3 & -1 \\ -5 & 2 \end{bmatrix}$.`,
          String.raw`Multiply in reverse order: $Q^{-1}P^{-1} = \begin{bmatrix} 3 & -1 \\ -5 & 2 \end{bmatrix}\begin{bmatrix} 3 & -2 \\ -4 & 3 \end{bmatrix} = \begin{bmatrix} 9+4 & -6-3 \\ -15-8 & 10+6 \end{bmatrix} = \begin{bmatrix} 13 & -9 \\ -23 & 16 \end{bmatrix}$, matching $(PQ)^{-1}$ exactly.`,
          String.raw`Notice that the unreversed product fails: $P^{-1}Q^{-1} = \begin{bmatrix} 3 & -2 \\ -4 & 3 \end{bmatrix}\begin{bmatrix} 3 & -1 \\ -5 & 2 \end{bmatrix} = \begin{bmatrix} 19 & -7 \\ -27 & 10 \end{bmatrix} \ne (PQ)^{-1}$.`,
        ],
        finalAnswer: String.raw`$(PQ)^{-1} = Q^{-1}P^{-1} = \begin{bmatrix} 13 & -9 \\ -23 & 16 \end{bmatrix}$.`,
      },
      {
        id: 'ch1-t4-ex-04',
        title: 'Solving AX = B Using an Inverse Matrix',
        problem: String.raw`Given $$A = \begin{bmatrix} 5 & 2 \\ 2 & 1 \end{bmatrix}, \quad B = \begin{bmatrix} 3 & -1 \\ 1 & 2 \end{bmatrix}$$ solve the matrix equation $AX = B$ for $X$.`,
        steps: [
          String.raw`Because matrix multiplication is not commutative and $A$ sits on the left of $X$, multiply both sides on the left by $A^{-1}$: $A^{-1}(AX) = A^{-1}B \implies I_2 X = A^{-1}B \implies X = A^{-1}B$.`,
          String.raw`Compute $ad - bc = 5(1) - 2(2) = 5 - 4 = 1 \ne 0$, so $A$ is invertible and $A^{-1} = \begin{bmatrix} 1 & -2 \\ -2 & 5 \end{bmatrix}$.`,
          String.raw`Multiply on the left: $X = A^{-1}B = \begin{bmatrix} 1 & -2 \\ -2 & 5 \end{bmatrix}\begin{bmatrix} 3 & -1 \\ 1 & 2 \end{bmatrix} = \begin{bmatrix} 1(3)+(-2)(1) & 1(-1)+(-2)(2) \\ (-2)(3)+5(1) & (-2)(-1)+5(2) \end{bmatrix} = \begin{bmatrix} 1 & -5 \\ -1 & 12 \end{bmatrix}$.`,
          String.raw`Verify: $AX = \begin{bmatrix} 5 & 2 \\ 2 & 1 \end{bmatrix}\begin{bmatrix} 1 & -5 \\ -1 & 12 \end{bmatrix} = \begin{bmatrix} 5-2 & -25+24 \\ 2-1 & -10+12 \end{bmatrix} = \begin{bmatrix} 3 & -1 \\ 1 & 2 \end{bmatrix} = B$.`,
        ],
        finalAnswer: String.raw`$X = \begin{bmatrix} 1 & -5 \\ -1 & 12 \end{bmatrix}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch1-t4-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Compute $AB$ for the nonzero matrices $A = \begin{bmatrix} 2 & -4 \\ -1 & 2 \end{bmatrix}$ and $B = \begin{bmatrix} 2 & 6 \\ 1 & 3 \end{bmatrix}$.`,
        hint: String.raw`Apply the row-by-column rule to each of the four positions.`,
        steps: [
          String.raw`Both matrices are $2 \times 2$ and nonzero. Using $c_{ij} = \sum_{r=1}^{2} a_{ir}b_{rj}$ for row 1: $c_{11} = 2(2) + (-4)(1) = 4 - 4 = 0$ and $c_{12} = 2(6) + (-4)(3) = 12 - 12 = 0$.`,
          String.raw`For row 2: $c_{21} = (-1)(2) + 2(1) = -2 + 2 = 0$ and $c_{22} = (-1)(6) + 2(3) = -6 + 6 = 0$.`,
          String.raw`All four entries vanish, giving $AB = 0_{2\times 2}$—a concrete pair of zero divisors.`,
        ],
        answer: String.raw`$AB = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$.`,
      },
      {
        id: 'ch1-t4-try-02',
        difficulty: 'Temel',
        prompt: String.raw`For $U = \begin{bmatrix} 1 & -2 & 3 \end{bmatrix}$ and $V = \begin{bmatrix} 4 \\ 0 \\ -1 \end{bmatrix}$, compute both $UV$ and $VU$ along with their orders.`,
        hint: String.raw`$UV$ has sizes $(1 \times 3)(3 \times 1) \to 1 \times 1$, whereas $VU$ has sizes $(3 \times 1)(1 \times 3) \to 3 \times 3$.`,
        steps: [
          String.raw`Since $U$ is $1 \times 3$ and $V$ is $3 \times 1$, the inner dimensions match ($3 = 3$), so $UV$ is a $1 \times 1$ matrix: $UV = [1(4) + (-2)(0) + 3(-1)] = [4 + 0 - 3] = [1]$.`,
          String.raw`For $VU$, the sizes are $(3 \times 1)(1 \times 3)$, so inner dimensions match ($1 = 1$) and the product is $3 \times 3$. Each entry is simply the $i$th number of $V$ times the $j$th number of $U$.`,
          String.raw`Writing row by row gives row 1 $[4, -8, 12]$, row 2 $[0, 0, 0]$, and row 3 $[-1, 2, -3]$.`,
        ],
        answer: String.raw`$UV = [1]_{1\times 1}$, $VU = \begin{bmatrix} 4 & -8 & 12 \\ 0 & 0 & 0 \\ -1 & 2 & -3 \end{bmatrix}_{3\times 3}$.`,
      },
      {
        id: 'ch1-t4-try-03',
        difficulty: 'Orta',
        prompt: String.raw`For $$A = \begin{bmatrix} 2 & 5 \\ 1 & 3 \end{bmatrix}$$ find $(2A)^{-1}$.`,
        hint: String.raw`Compute $A^{-1}$ first and then apply $(cA)^{-1} = c^{-1}A^{-1}$.`,
        steps: [
          String.raw`Check invertibility: $ad - bc = 2(3) - 5(1) = 6 - 5 = 1 \ne 0$, so $A$ is invertible.`,
          String.raw`By the $2 \times 2$ inverse formula, $A^{-1} = \frac{1}{1}\begin{bmatrix} 3 & -5 \\ -1 & 2 \end{bmatrix} = \begin{bmatrix} 3 & -5 \\ -1 & 2 \end{bmatrix}$.`,
          String.raw`With $c = 2 \ne 0$, apply $(2A)^{-1} = \frac{1}{2}A^{-1} = \begin{bmatrix} 3/2 & -5/2 \\ -1/2 & 1 \end{bmatrix}$.`,
          String.raw`Check: $2A = \begin{bmatrix} 4 & 10 \\ 2 & 6 \end{bmatrix}$, and $(2A)(2A)^{-1} = \begin{bmatrix} 6-5 & -10+10 \\ 3-3 & -5+6 \end{bmatrix} = I_2$.`,
        ],
        answer: String.raw`$(2A)^{-1} = \begin{bmatrix} 3/2 & -5/2 \\ -1/2 & 1 \end{bmatrix}$.`,
      },
      {
        id: 'ch1-t4-try-04',
        difficulty: 'İleri',
        prompt: String.raw`Find all real values of $k$ that make $$A = \begin{bmatrix} k & 3 \\ 2 & k - 1 \end{bmatrix}$$ singular (non-invertible). Then compute $A^{-1}$ for $k = 4$.`,
        hint: String.raw`A $2 \times 2$ matrix is singular if and only if $ad - bc = 0$.`,
        steps: [
          String.raw`Set up the singularity condition: $ad - bc = k(k - 1) - 3(2) = 0 \implies k^2 - k - 6 = 0$.`,
          String.raw`Factor: $(k - 3)(k + 2) = 0$. Thus $A$ is singular for $k = 3$ or $k = -2$.`,
          String.raw`At $k = 4$, $A = \begin{bmatrix} 4 & 3 \\ 2 & 3 \end{bmatrix}$ and $ad - bc = 4(3) - 3(2) = 12 - 6 = 6 \ne 0$, so $A$ is invertible.`,
          String.raw`Using the inverse formula: $A^{-1} = \frac{1}{6}\begin{bmatrix} 3 & -3 \\ -2 & 4 \end{bmatrix} = \begin{bmatrix} 1/2 & -1/2 \\ -1/3 & 2/3 \end{bmatrix}$.`,
          String.raw`Check: $\begin{bmatrix} 4 & 3 \\ 2 & 3 \end{bmatrix}\begin{bmatrix} 1/2 & -1/2 \\ -1/3 & 2/3 \end{bmatrix} = \begin{bmatrix} 2-1 & -2+2 \\ 1-1 & -1+2 \end{bmatrix} = I_2$.`,
        ],
        answer: String.raw`Singular at $k = 3$ and $k = -2$; for $k = 4$, $A^{-1} = \begin{bmatrix} 1/2 & -1/2 \\ -1/3 & 2/3 \end{bmatrix}$.`,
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
        text: String.raw`Multiplying a $4 \times 4$, $6 \times 6$, or hundred-row matrix entry by entry is slow and invites sign mistakes. In practice, large matrices frequently contain sizable regions of zeros ($0$) or identity blocks ($I$). Drawing horizontal and vertical lines to split the matrix into smaller sub-blocks lets those zero blocks drop out automatically, turning one bulky calculation into a handful of small, manageable operations.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Submatrices and Partitioned (Block) Matrices',
        body: [
          String.raw`A smaller matrix obtained by deleting selected rows and columns from a matrix $A$ is called a submatrix of $A$.`,
          String.raw`Drawing horizontal lines between rows and vertical lines between columns—without deleting anything—splits a matrix into submatrix blocks. That process is partitioning, and the resulting array is a partitioned (block) matrix. Each symbol $A_{ij}$ below stands for a whole submatrix block rather than a single number.`,
        ],
        latex: String.raw`A = \begin{bmatrix} A_{11} & A_{12} \\ A_{21} & A_{22} \end{bmatrix}`,
      },
      {
        type: 'formula',
        latex: String.raw`M = \left[\begin{array}{cc|cc} 1 & -1 & 0 & 2 \\ 3 & 2 & 5 & -3 \\ \hline 0 & 7 & 4 & 2 \\ 3 & -2 & 1 & 0 \end{array}\right] = \begin{bmatrix} M_{11} & M_{12} \\ M_{21} & M_{22} \end{bmatrix}, \qquad M_{\text{sub}} = \begin{bmatrix} 1 & -1 & 2 \\ 0 & 7 & 2 \\ 3 & -2 & 0 \end{bmatrix}`,
        caption: String.raw`On the left, $M$ is partitioned into $(2+2) \times (2+2)$ blocks; on the right is the $3 \times 3$ submatrix formed by deleting row 2 and column 3 (PDF p. 17).`,
      },
      {
        type: 'heading',
        text: 'Block Addition and Scalar Multiplication',
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Addition, Subtraction, and Scalar Multiplication by Blocks',
        body: [
          String.raw`- Addition and subtraction: $A$ and $B$ must share the same overall size and be partitioned by the exact same pattern of horizontal and vertical lines. Corresponding blocks $A_{ij}$ and $B_{ij}$ then have matching sizes, and $(A \pm B)_{ij} = A_{ij} \pm B_{ij}$.`,
          String.raw`- Scalar multiplication: for any real scalar $\lambda$, multiply each block individually: $(\lambda A)_{ij} = \lambda A_{ij}$.`,
        ],
        latex: String.raw`\begin{bmatrix} A_{11} & A_{12} \\ A_{21} & A_{22} \end{bmatrix} + \begin{bmatrix} B_{11} & B_{12} \\ B_{21} & B_{22} \end{bmatrix} = \begin{bmatrix} A_{11}+B_{11} & A_{12}+B_{12} \\ A_{21}+B_{21} & A_{22}+B_{22} \end{bmatrix}`,
      },
      {
        type: 'heading',
        text: 'Why Partition Cuts Must Align for Multiplication',
      },
      {
        type: 'paragraph',
        text: String.raw`In ordinary matrix multiplication, $A$'s column count must match $B$'s row count so individual entries line up. The exact same requirement applies one level up for block multiplication: when multiplying a block row of $A$ by a block column of $B$, the vertical split lines of $A$ must match the horizontal split lines of $B$ with identical widths. For instance, if $A$'s columns are split as $(2 + 1)$, then $B$'s rows must also be split as $(2 + 1)$; meanwhile, $A$'s row splits and $B$'s column splits may be chosen independently.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Compatible Block Matrix Multiplication',
        body: [
          String.raw`Whenever $A$ ($n \times m$) and $B$ ($m \times k$) are partitioned compatibly (so every inner block product $A_{ir} B_{rj}$ is defined and produces compatible sizes to sum), blocks multiply by the usual row-by-column pattern. Because each block is itself a matrix, multiplication order must always be preserved (never replace $A_{ir}B_{rj}$ with $B_{rj}A_{ir}$).`,
        ],
        latex: String.raw`\begin{bmatrix} A_{11} & A_{12} \\ A_{21} & A_{22} \end{bmatrix}\begin{bmatrix} B_{11} & B_{12} \\ B_{21} & B_{22} \end{bmatrix} = \begin{bmatrix} A_{11}B_{11}+A_{12}B_{21} & A_{11}B_{12}+A_{12}B_{22} \\ A_{21}B_{11}+A_{22}B_{21} & A_{21}B_{12}+A_{22}B_{22} \end{bmatrix}`,
      },
      {
        type: 'formula',
        latex: String.raw`\left[\begin{array}{cc|c} 2 & 0 & 1 \\ 0 & 3 & -1 \\ \hline 0 & 0 & 4 \end{array}\right]
\left[\begin{array}{cc|c} 1 & 1 & 0 \\ 0 & 2 & 1 \\ \hline 0 & 0 & 5 \end{array}\right]
= \left[\begin{array}{c|c} A_{11}B_{11} + 0 & A_{11}B_{12} + A_{12}B_{22} \\ \hline 0 & A_{22}B_{22} \end{array}\right]
= \left[\begin{array}{cc|c} 2 & 2 & 5 \\ 0 & 6 & -2 \\ \hline 0 & 0 & 20 \end{array}\right]`,
        caption: String.raw`Top-right block calculation: $\begin{bmatrix} 2 & 0 \\ 0 & 3 \end{bmatrix}\begin{bmatrix} 0 \\ 1 \end{bmatrix} + \begin{bmatrix} 1 \\ -1 \end{bmatrix}[5] = \begin{bmatrix} 0 \\ 3 \end{bmatrix} + \begin{bmatrix} 5 \\ -5 \end{bmatrix} = \begin{bmatrix} 5 \\ -2 \end{bmatrix}$. Zero blocks eliminated the lower-left computation completely.`,
      },
      {
        type: 'table',
        headers: ['Operation', 'Partition Requirement', 'Block Rule'],
        rows: [
          ['Addition / Subtraction', String.raw`Same size; identical row and column cuts`, String.raw`$(A \pm B)_{ij} = A_{ij} \pm B_{ij}$`],
          ['Scalar multiplication', String.raw`Any valid partition`, String.raw`$(\lambda A)_{ij} = \lambda A_{ij}$`],
          ['Multiplication ($AB$)', String.raw`Column cuts of $A$ = row cuts of $B$`, String.raw`$(AB)_{ij} = \sum_r A_{ir}B_{rj}$`],
        ],
        caption: String.raw`Checking cut alignment against this table before computing prevents dimension mismatches.`,
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Big Payoff: Block Diagonal Matrices and Powers',
        body: [
          String.raw`If a square matrix $A$ has zero blocks off the main block diagonal, $A = \begin{bmatrix} A_1 & 0 \\ 0 & A_2 \end{bmatrix}$ (with $A_1, A_2$ square), its powers stay block diagonal: $A^k = \begin{bmatrix} A_1^k & 0 \\ 0 & A_2^k \end{bmatrix}$. Cubing two $2 \times 2$ blocks is dramatically faster and cleaner than cubing a full $4 \times 4$ matrix.`,
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Common Mistakes in Block Operations',
        body: [
          String.raw`- Misaligned cuts: if $A$'s columns split as $(2 + 1)$ while $B$'s rows split as $(1 + 2)$, block multiplication is invalid until you repartition them consistently.`,
          String.raw`- Flipping block order: $A_{12}B_{21}$ and $B_{21}A_{12}$ often fail to even have matching sizes, and even when square they need not be equal.`,
          String.raw`- Confusing submatrices with partitioning: deleting rows or columns shrinks the matrix into a submatrix, whereas drawing partition lines keeps every entry and the original size intact.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch1-t5-ex-01',
        title: 'Multiplying Block Diagonal Matrices',
        problem: String.raw`$$A = \begin{bmatrix} 1 & 2 & 0 & 0 \\ 0 & 3 & 0 & 0 \\ 0 & 0 & 2 & 1 \\ 0 & 0 & -1 & 4 \end{bmatrix}, \quad B = \begin{bmatrix} 2 & -1 & 0 & 0 \\ 1 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 3 & 2 \end{bmatrix}$$ Compute $AB$ by partitioning both matrices into $2 \times 2$ blocks.`,
        steps: [
          String.raw`Partition both $4 \times 4$ matrices down the middle as $(2 + 2) \times (2 + 2)$: $A = \begin{bmatrix} A_1 & 0 \\ 0 & A_2 \end{bmatrix}$ and $B = \begin{bmatrix} B_1 & 0 \\ 0 & B_2 \end{bmatrix}$. The cut lines match exactly.`,
          String.raw`In the block product formula, both off-diagonal blocks multiply by zero blocks and vanish ($A_1 \cdot 0 + 0 \cdot B_2 = 0$ and $0 \cdot B_1 + A_2 \cdot 0 = 0$), leaving $AB = \begin{bmatrix} A_1 B_1 & 0 \\ 0 & A_2 B_2 \end{bmatrix}$.`,
          String.raw`First diagonal block: $A_1 B_1 = \begin{bmatrix} 1 & 2 \\ 0 & 3 \end{bmatrix}\begin{bmatrix} 2 & -1 \\ 1 & 0 \end{bmatrix} = \begin{bmatrix} 1(2)+2(1) & 1(-1)+2(0) \\ 0(2)+3(1) & 0(-1)+3(0) \end{bmatrix} = \begin{bmatrix} 4 & -1 \\ 3 & 0 \end{bmatrix}$.`,
          String.raw`Second diagonal block: $A_2 B_2 = \begin{bmatrix} 2 & 1 \\ -1 & 4 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 3 & 2 \end{bmatrix} = \begin{bmatrix} 2(1)+1(3) & 2(0)+1(2) \\ (-1)(1)+4(3) & (-1)(0)+4(2) \end{bmatrix} = \begin{bmatrix} 5 & 2 \\ 11 & 8 \end{bmatrix}$.`,
          String.raw`Place the two $2 \times 2$ products on the block diagonal and $0_{2\times 2}$ in the off-diagonal corners to assemble the $4 \times 4$ answer.`,
        ],
        finalAnswer: String.raw`$AB = \begin{bmatrix} 4 & -1 & 0 & 0 \\ 3 & 0 & 0 & 0 \\ 0 & 0 & 5 & 2 \\ 0 & 0 & 11 & 8 \end{bmatrix}$.`,
      },
      {
        id: 'ch1-t5-ex-02',
        title: 'Block Multiplication with a Nonzero Off-Diagonal Block',
        problem: String.raw`$$P = \left[\begin{array}{cc|cc} 1 & 0 & 2 & -1 \\ 0 & 1 & 0 & 3 \\ \hline 0 & 0 & 2 & 1 \\ 0 & 0 & 0 & -1 \end{array}\right], \quad Q = \left[\begin{array}{cc|cc} 3 & 1 & 1 & 0 \\ -1 & 2 & 4 & -2 \\ \hline 0 & 0 & 1 & 2 \\ 0 & 0 & 3 & 0 \end{array}\right]$$ Compute $PQ$ using $2 \times 2$ blocks.`,
        steps: [
          String.raw`Label the blocks: $P = \begin{bmatrix} I_2 & C \\ 0 & D \end{bmatrix}$ and $Q = \begin{bmatrix} E & F \\ 0 & G \end{bmatrix}$, where $C = \begin{bmatrix} 2 & -1 \\ 0 & 3 \end{bmatrix}$, $D = \begin{bmatrix} 2 & 1 \\ 0 & -1 \end{bmatrix}$, $E = \begin{bmatrix} 3 & 1 \\ -1 & 2 \end{bmatrix}$, $F = \begin{bmatrix} 1 & 0 \\ 4 & -2 \end{bmatrix}$, and $G = \begin{bmatrix} 1 & 2 \\ 3 & 0 \end{bmatrix}$.`,
          String.raw`Expand the block product: $PQ = \begin{bmatrix} I_2 E + C \cdot 0 & I_2 F + CG \\ 0 \cdot E + D \cdot 0 & 0 \cdot F + DG \end{bmatrix} = \begin{bmatrix} E & F + CG \\ 0 & DG \end{bmatrix}$.`,
          String.raw`For the top-right block, compute $CG = \begin{bmatrix} 2 & -1 \\ 0 & 3 \end{bmatrix}\begin{bmatrix} 1 & 2 \\ 3 & 0 \end{bmatrix} = \begin{bmatrix} 2-3 & 4+0 \\ 0+9 & 0+0 \end{bmatrix} = \begin{bmatrix} -1 & 4 \\ 9 & 0 \end{bmatrix}$, then add $F$: $F + CG = \begin{bmatrix} 1 & 0 \\ 4 & -2 \end{bmatrix} + \begin{bmatrix} -1 & 4 \\ 9 & 0 \end{bmatrix} = \begin{bmatrix} 0 & 4 \\ 13 & -2 \end{bmatrix}$.`,
          String.raw`For the bottom-right block, compute $DG = \begin{bmatrix} 2 & 1 \\ 0 & -1 \end{bmatrix}\begin{bmatrix} 1 & 2 \\ 3 & 0 \end{bmatrix} = \begin{bmatrix} 2+3 & 4+0 \\ 0-3 & 0+0 \end{bmatrix} = \begin{bmatrix} 5 & 4 \\ -3 & 0 \end{bmatrix}$.`,
          String.raw`Reassemble all four blocks into the full $4 \times 4$ matrix.`,
        ],
        finalAnswer: String.raw`$PQ = \begin{bmatrix} 3 & 1 & 0 & 4 \\ -1 & 2 & 13 & -2 \\ 0 & 0 & 5 & 4 \\ 0 & 0 & -3 & 0 \end{bmatrix}$.`,
      },
      {
        id: 'ch1-t5-ex-03',
        title: 'Block Addition and Scalar Combination',
        problem: String.raw`$$A = \left[\begin{array}{cc|c} 2 & -1 & 4 \\ 0 & 3 & -2 \\ \hline 1 & 5 & 0 \end{array}\right], \quad B = \left[\begin{array}{cc|c} -1 & 2 & 1 \\ 3 & 0 & 5 \\ \hline -2 & 1 & 4 \end{array}\right]$$ Compute $2A - B$ using the given partition.`,
        steps: [
          String.raw`Both $3 \times 3$ matrices share the exact same $(2 + 1) \times (2 + 1)$ partition, so scalar multiplication and subtraction act block by block.`,
          String.raw`Top-left ($2 \times 2$): $2A_{11} - B_{11} = \begin{bmatrix} 4 & -2 \\ 0 & 6 \end{bmatrix} - \begin{bmatrix} -1 & 2 \\ 3 & 0 \end{bmatrix} = \begin{bmatrix} 5 & -4 \\ -3 & 6 \end{bmatrix}$.`,
          String.raw`Top-right ($2 \times 1$): $2A_{12} - B_{12} = \begin{bmatrix} 8 \\ -4 \end{bmatrix} - \begin{bmatrix} 1 \\ 5 \end{bmatrix} = \begin{bmatrix} 7 \\ -9 \end{bmatrix}$.`,
          String.raw`Bottom-left ($1 \times 2$) and bottom-right ($1 \times 1$): $2A_{21} - B_{21} = \begin{bmatrix} 2 & 10 \end{bmatrix} - \begin{bmatrix} -2 & 1 \end{bmatrix} = \begin{bmatrix} 4 & 9 \end{bmatrix}$ and $2A_{22} - B_{22} = [0] - [4] = [-4]$.`,
        ],
        finalAnswer: String.raw`$2A - B = \left[\begin{array}{cc|c} 5 & -4 & 7 \\ -3 & 6 & -9 \\ \hline 4 & 9 & -4 \end{array}\right]$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch1-t5-try-01',
        difficulty: 'Temel',
        prompt: String.raw`A $5 \times 4$ matrix $A$ is partitioned with row split $(3 + 2)$ and column split $(2 + 2)$, and $B$ is a $4 \times 3$ matrix. How must the rows of $B$ be partitioned so that block multiplication $AB$ is valid? If the columns of $B$ are split as $(1 + 2)$, what are the sizes of the four result blocks?`,
        hint: String.raw`The vertical (column) split of $A$ must match the horizontal (row) split of $B$.`,
        steps: [
          String.raw`Because $A$'s columns are split as $(2 + 2)$, the rows of $B$ must also be split as $(2 + 2)$ for block multiplication $AB$ to be valid.`,
          String.raw`Splitting $B$'s columns as $(1 + 2)$ pairs with $A$'s row split $(3 + 2)$ to produce four blocks with layout $(3 + 2) \times (1 + 2)$.`,
          String.raw`The resulting block sizes are: $(AB)_{11}$ ($3 \times 1$), $(AB)_{12}$ ($3 \times 2$), $(AB)_{21}$ ($2 \times 1$), and $(AB)_{22}$ ($2 \times 2$).`,
        ],
        answer: String.raw`$B$'s rows must be split as $(2 + 2)$; result blocks have sizes $3 \times 1$, $3 \times 2$, $2 \times 1$, and $2 \times 2$.`,
      },
      {
        id: 'ch1-t5-try-02',
        difficulty: 'Orta',
        prompt: String.raw`Given $$M = \begin{bmatrix} I_2 & C \\ 0 & I_2 \end{bmatrix}, \quad C = \begin{bmatrix} 2 & -1 \\ 3 & 0 \end{bmatrix}$$ use block multiplication to compute $M^2$.`,
        hint: String.raw`Multiply the blocks directly: the top-right block becomes $I_2 C + C I_2 = 2C$.`,
        steps: [
          String.raw`In $M^2 = MM$ using $2 \times 2$ blocks: top-left $I_2 I_2 + C \cdot 0 = I_2$, top-right $I_2 C + C I_2 = C + C = 2C$, bottom-left $0 \cdot I_2 + I_2 \cdot 0 = 0$, and bottom-right $0 \cdot C + I_2 I_2 = I_2$.`,
          String.raw`Scale $C$: $2C = 2\begin{bmatrix} 2 & -1 \\ 3 & 0 \end{bmatrix} = \begin{bmatrix} 4 & -2 \\ 6 & 0 \end{bmatrix}$.`,
          String.raw`Expand $I_2$, $0_{2\times 2}$, and $2C$ into the full $4 \times 4$ matrix.`,
        ],
        answer: String.raw`$M^2 = \begin{bmatrix} 1 & 0 & 4 & -2 \\ 0 & 1 & 6 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}$.`,
      },
      {
        id: 'ch1-t5-try-03',
        difficulty: 'İleri',
        prompt: String.raw`Without doing $4 \times 4$ entrywise work, find the inverse of $M = \begin{bmatrix} I_2 & C \\ 0 & I_2 \end{bmatrix}$ ($C = \begin{bmatrix} 2 & -1 \\ 3 & 0 \end{bmatrix}$) using the block ansatz $M^{-1} = \begin{bmatrix} X & Y \\ Z & W \end{bmatrix}$.`,
        hint: String.raw`Expand $MM^{-1} = I_4$ in blocks and solve from the bottom row upward for $Z, W, X, Y$.`,
        steps: [
          String.raw`Block multiplication gives $\begin{bmatrix} I_2 & C \\ 0 & I_2 \end{bmatrix}\begin{bmatrix} X & Y \\ Z & W \end{bmatrix} = \begin{bmatrix} X + CZ & Y + CW \\ Z & W \end{bmatrix} = \begin{bmatrix} I_2 & 0 \\ 0 & I_2 \end{bmatrix}$.`,
          String.raw`From the bottom row, $Z = 0$ and $W = I_2$ follow immediately.`,
          String.raw`Substitute into the top row: $X + C(0) = I_2 \implies X = I_2$ and $Y + CI_2 = 0 \implies Y = -C$.`,
          String.raw`Check from the left: $\begin{bmatrix} I_2 & -C \\ 0 & I_2 \end{bmatrix}\begin{bmatrix} I_2 & C \\ 0 & I_2 \end{bmatrix} = \begin{bmatrix} I_2 & C - C \\ 0 & I_2 \end{bmatrix} = I_4$. Inserting $-C = \begin{bmatrix} -2 & 1 \\ -3 & 0 \end{bmatrix}$ gives the explicit $4 \times 4$ inverse.`,
        ],
        answer: String.raw`$M^{-1} = \begin{bmatrix} 1 & 0 & -2 & 1 \\ 0 & 1 & -3 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}$.`,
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
        text: String.raw`Quantities such as temperature ($25^{\circ}\text{C}$) or length ($125\text{ m}$) are fully specified by a single number and are called scalars. Velocity and force carry a direction along with their magnitude; those directed quantities are vectors. In linear algebra we read a vector through two lenses: in $\mathbb{R}^2$ and $\mathbb{R}^3$, picture a directed arrow; in general $\mathbb{R}^n$, treat it as an ordered tuple of $n$ real numbers (equivalently, a row or column matrix). The tuple view lets us compute in 4, 10, or 100 dimensions without needing to draw a picture.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Position Vectors and Displacement Between Two Points',
        body: [
          String.raw`In $\mathbb{R}^2$, the directed segment $\overrightarrow{OP}$ from the origin to $P(x, y)$ corresponds to the column matrix $\begin{bmatrix} x \\ y \end{bmatrix}$ (or tuple $(x, y)$). When a vector starts at $P(x_1, y_1)$ and ends at $Q(x_2, y_2)$ instead of the origin, subtracting "terminal minus initial" produces its equivalent position vector rooted at the origin.`,
          String.raw`The exact same rule extends to $\mathbb{R}^3$ by including the third coordinate $z$.`,
        ],
        latex: String.raw`\overrightarrow{PQ} = \overrightarrow{OQ} - \overrightarrow{OP} = (x_2 - x_1,\; y_2 - y_1) \quad (\mathbb{R}^2), \qquad \overrightarrow{PQ} = (x_2 - x_1,\; y_2 - y_1,\; z_2 - z_1) \quad (\mathbb{R}^3)`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Vector Equality and Operations in ℝⁿ',
        body: [
          String.raw`Let $\mathbf{x} = (x_1, \dots, x_n)$ and $\mathbf{y} = (y_1, \dots, y_n)$ be vectors in $\mathbb{R}^n$ and $c \in \mathbb{R}$ be a scalar. Every operation works component by component, just as with matrices.`,
        ],
        latex: String.raw`\begin{aligned}
\text{Equality:} &\quad \mathbf{x} = \mathbf{y} \iff x_i = y_i \quad (i = 1, \dots, n) \\
\text{Addition:} &\quad \mathbf{x} + \mathbf{y} = (x_1 + y_1, \dots, x_n + y_n) \\
\text{Subtraction:} &\quad \mathbf{x} - \mathbf{y} = (x_1 - y_1, \dots, x_n - y_n) \\
\text{Scalar mult.:} &\quad c\mathbf{x} = (cx_1, \dots, cx_n)
\end{aligned}`,
      },
      {
        type: 'diagram',
        diagramId: 'vector-addition-norm',
        caption: String.raw`Vector addition in the plane (tip-to-tail / parallelogram rule) and vector length ($\|\mathbf{x}\|$) computed from its perpendicular components via Pythagoras.`,
      },
      {
        type: 'paragraph',
        text: String.raw`Geometrically, $\mathbf{x} + \mathbf{y}$ places the tail of $\mathbf{y}$ at the tip of $\mathbf{x}$ and draws the resulting arrow from the origin to the final tip (equivalently, the diagonal of the parallelogram formed by $\mathbf{x}$ and $\mathbf{y}$). Scalar multiplication $c\mathbf{x}$ scales the length by $|c|$ and flips the arrow to the exact opposite direction when $c < 0$. Subtraction $\mathbf{x} - \mathbf{y} = \mathbf{x} + (-\mathbf{y})$ draws the arrow from the tip of $\mathbf{y}$ to the tip of $\mathbf{x}$ when both share the same tail.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Eight Properties of Vectors in ℝⁿ',
        body: [
          String.raw`For all $\mathbf{x}, \mathbf{y}, \mathbf{z} \in \mathbb{R}^n$ and all scalars $r, s \in \mathbb{R}$, the following eight laws hold (they form the core of the vector-space axioms you will meet later):`,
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
        title: 'Linear Combination',
        body: [
          String.raw`Let $\mathbf{x}_1, \mathbf{x}_2, \dots, \mathbf{x}_k$ be vectors in $\mathbb{R}^n$ and $c_1, c_2, \dots, c_k \in \mathbb{R}$ be scalars. Scaling each vector and summing the results yields a linear combination of those vectors, with coefficients $c_i$ (PDF p. 29).`,
        ],
        latex: String.raw`\mathbf{x} = c_1 \mathbf{x}_1 + c_2 \mathbf{x}_2 + \cdots + c_k \mathbf{x}_k`,
      },
      {
        type: 'heading',
        text: 'Euclidean Norm, Distance, and Unit Vectors',
      },
      {
        type: 'paragraph',
        text: String.raw`In the plane, a vector $\mathbf{x} = (x_1, x_2)$ is the hypotenuse of a right triangle with legs $|x_1|$ and $|x_2|$, so the Pythagorean theorem gives its length as $\sqrt{x_1^2 + x_2^2}$. In three dimensions, first compute the base diagonal $h = \sqrt{x_1^2 + x_2^2}$, then apply Pythagoras once more with the vertical leg $x_3$: $\sqrt{h^2 + x_3^2} = \sqrt{x_1^2 + x_2^2 + x_3^2}$. Repeating that step in $n$ dimensions produces the Euclidean norm.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Norm, Euclidean Distance, and Normalization',
        body: [
          String.raw`For vectors $\mathbf{x} = (x_1, \dots, x_n)$ and $\mathbf{y} = (y_1, \dots, y_n)$ in $\mathbb{R}^n$:`,
          String.raw`- The Euclidean norm ($\|\mathbf{x}\|$) measures the length (magnitude) of $\mathbf{x}$.`,
          String.raw`- The Euclidean distance ($d(\mathbf{x}, \mathbf{y})$) is the length of the difference vector connecting the two points.`,
          String.raw`- A unit vector has norm exactly $1$. Dividing a nonzero vector $\mathbf{x}$ by $\|\mathbf{x}\|$ preserves its direction while rescaling its length to $1$; this process is normalization.`,
        ],
        latex: String.raw`\begin{aligned}
\|\mathbf{x}\| &= \sqrt{x_1^2 + x_2^2 + \cdots + x_n^2} \\
d(\mathbf{x}, \mathbf{y}) &= \|\mathbf{x} - \mathbf{y}\| = \sqrt{(x_1 - y_1)^2 + (x_2 - y_2)^2 + \cdots + (x_n - y_n)^2} \\
\mathbf{u} &= \frac{1}{\|\mathbf{x}\|}\mathbf{x} \qquad (\mathbf{x} \ne \mathbf{0})
\end{aligned}`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Three Fundamental Properties of the Norm',
        body: [
          String.raw`For every $\mathbf{x} \in \mathbb{R}^n$ and every scalar $c \in \mathbb{R}$:`,
          String.raw`- (i) $\|\mathbf{x}\| \ge 0$ (the principal square root of a sum of squares is never negative).`,
          String.raw`- (ii) $\|\mathbf{x}\| = 0 \iff \mathbf{x} = \mathbf{0}$ (length vanishes only when every component is zero).`,
          String.raw`- (iii) $\|c\mathbf{x}\| = |c|\,\|\mathbf{x}\|$ (because $\sqrt{c^2 x_1^2 + \cdots + c^2 x_n^2} = \sqrt{c^2}\,\|\mathbf{x}\| = |c|\,\|\mathbf{x}\|$).`,
          String.raw`Property (iii) immediately confirms why normalization works: taking $c = 1/\|\mathbf{x}\| > 0$ gives $\|\mathbf{u}\| = \|c\mathbf{x}\| = \frac{1}{\|\mathbf{x}\|}\|\mathbf{x}\| = 1$.`,
        ],
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Standard Unit Vectors',
        body: [
          String.raw`The unit-length vectors pointing along the positive coordinate axes are the standard unit vectors: $\mathbf{i} = (1, 0)$, $\mathbf{j} = (0, 1)$ in $\mathbb{R}^2$, and $\mathbf{i} = (1, 0, 0)$, $\mathbf{j} = (0, 1, 0)$, $\mathbf{k} = (0, 0, 1)$ in $\mathbb{R}^3$.`,
          String.raw`In general $\mathbb{R}^n$, we write $\mathbf{e}_1 = (1, 0, \dots, 0), \mathbf{e}_2 = (0, 1, \dots, 0), \dots, \mathbf{e}_n = (0, \dots, 0, 1)$. Every vector $\mathbf{x} = (x_1, \dots, x_n)$ expands uniquely as a linear combination of them—for example, $(2, -2, 3) = 2\mathbf{i} - 2\mathbf{j} + 3\mathbf{k}$.`,
        ],
        latex: String.raw`\mathbf{x} = x_1\mathbf{e}_1 + x_2\mathbf{e}_2 + \cdots + x_n\mathbf{e}_n`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Common Pitfalls in Vector and Norm Calculations',
        body: [
          String.raw`- Normalizing the zero vector: since $\|\mathbf{0}\| = 0$, the factor $1/\|\mathbf{0}\|$ is undefined, and the zero vector has no direction.`,
          String.raw`- Dropping the absolute value: $\|-3\mathbf{x}\|$ equals $|-3|\,\|\mathbf{x}\| = 3\|\mathbf{x}\|$, not $-3\|\mathbf{x}\|$.`,
          String.raw`- Forgetting the square root: summing the squared components yields $\|\mathbf{x}\|^2$, not $\|\mathbf{x}\|$.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch1-t6-ex-01',
        title: 'Normalizing a Vector (Finding Its Unit Vector)',
        problem: String.raw`Find the Euclidean norm of $\mathbf{v} = (2, -6, 3) \in \mathbb{R}^3$ and the unit vector $\mathbf{u}$ pointing in the same direction.`,
        steps: [
          String.raw`Apply the norm formula: $\|\mathbf{v}\| = \sqrt{2^2 + (-6)^2 + 3^2} = \sqrt{4 + 36 + 9} = \sqrt{49} = 7$.`,
          String.raw`Since $\mathbf{v} \ne \mathbf{0}$, normalize it: $\mathbf{u} = \frac{1}{\|\mathbf{v}\|}\mathbf{v} = \frac{1}{7}(2, -6, 3) = \left(\frac{2}{7}, -\frac{6}{7}, \frac{3}{7}\right)$.`,
          String.raw`Multiplying by the positive scalar $\frac{1}{7}$ keeps the direction unchanged. Verify the length: $\|\mathbf{u}\| = \sqrt{\left(\frac{2}{7}\right)^2 + \left(-\frac{6}{7}\right)^2 + \left(\frac{3}{7}\right)^2} = \sqrt{\frac{4 + 36 + 9}{49}} = \sqrt{\frac{49}{49}} = 1$.`,
        ],
        finalAnswer: String.raw`$\|\mathbf{v}\| = 7$ and $\mathbf{u} = \left(\frac{2}{7}, -\frac{6}{7}, \frac{3}{7}\right)$.`,
      },
      {
        id: 'ch1-t6-ex-02',
        title: 'Displacement Vector and Distance in ℝ⁴',
        problem: String.raw`Given $P = (2, 3, 4, 2)$ and $Q = (1, 0, 3, 4)$ in $\mathbb{R}^4$, find the vector $\overrightarrow{PQ}$ and the Euclidean distance $d(P, Q)$.`,
        steps: [
          String.raw`Subtract "terminal minus initial" componentwise: $\overrightarrow{PQ} = Q - P = (1 - 2,\; 0 - 3,\; 3 - 4,\; 4 - 2) = (-1, -3, -1, 2)$.`,
          String.raw`The Euclidean distance is the norm of this difference vector: $d(P, Q) = \|\overrightarrow{PQ}\| = \sqrt{(-1)^2 + (-3)^2 + (-1)^2 + 2^2} = \sqrt{1 + 9 + 1 + 4} = \sqrt{15}$.`,
          String.raw`Note: taking $P - Q = (1, 3, 1, -2)$ reverses the sign, and by $\|-\mathbf{w}\| = |-1|\|\mathbf{w}\| = \|\mathbf{w}\|$ the distance stays $\sqrt{15}$ (PDF p. 32).`,
        ],
        finalAnswer: String.raw`$\overrightarrow{PQ} = (-1, -3, -1, 2)$ and $d(P, Q) = \sqrt{15}$.`,
      },
      {
        id: 'ch1-t6-ex-03',
        title: 'Linear Combination, Standard Basis, and Scaled Norm',
        problem: String.raw`Let $\mathbf{u} = (1, 2, 1)$, $\mathbf{v} = (3, 2, -2)$, and $\mathbf{w} = (1, 1, 2)$. Express $\mathbf{r} = 2\mathbf{u} - \mathbf{v} + 2\mathbf{w}$ in terms of $\mathbf{i}, \mathbf{j}, \mathbf{k}$, then find $\|\mathbf{r}\|$ and $\|-2\mathbf{r}\|$.`,
        steps: [
          String.raw`Compute each scalar multiple first: $2\mathbf{u} = (2, 4, 2)$, $-\mathbf{v} = (-3, -2, 2)$, and $2\mathbf{w} = (2, 2, 4)$.`,
          String.raw`Add component by component: $\mathbf{r} = (2 - 3 + 2,\; 4 - 2 + 2,\; 2 + 2 + 4) = (1, 4, 8)$.`,
          String.raw`Rewrite in standard unit vectors: $\mathbf{r} = \mathbf{i} + 4\mathbf{j} + 8\mathbf{k}$.`,
          String.raw`Compute the norm: $\|\mathbf{r}\| = \sqrt{1^2 + 4^2 + 8^2} = \sqrt{1 + 16 + 64} = \sqrt{81} = 9$.`,
          String.raw`By $\|c\mathbf{r}\| = |c|\,\|\mathbf{r}\|$, we obtain $\|-2\mathbf{r}\| = |-2| \cdot 9 = 2 \cdot 9 = 18$.`,
        ],
        finalAnswer: String.raw`$\mathbf{r} = \mathbf{i} + 4\mathbf{j} + 8\mathbf{k}$, $\|\mathbf{r}\| = 9$, and $\|-2\mathbf{r}\| = 18$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch1-t6-try-01',
        difficulty: 'Temel',
        prompt: String.raw`For $\mathbf{x} = (1, -2, 2, 0)$ and $\mathbf{y} = (-3, 0, 2, 4)$ in $\mathbb{R}^4$, compute $\|2\mathbf{x} + \mathbf{y}\|$.`,
        hint: String.raw`Find the components of $2\mathbf{x} + \mathbf{y}$ first, then apply the norm formula.`,
        steps: [
          String.raw`Scale $\mathbf{x}$ by $2$: $2\mathbf{x} = (2, -4, 4, 0)$.`,
          String.raw`Add $\mathbf{y}$ componentwise: $2\mathbf{x} + \mathbf{y} = (2 + (-3),\; -4 + 0,\; 4 + 2,\; 0 + 4) = (-1, -4, 6, 4)$.`,
          String.raw`Apply the $\mathbb{R}^4$ norm formula: $\|2\mathbf{x} + \mathbf{y}\| = \sqrt{(-1)^2 + (-4)^2 + 6^2 + 4^2} = \sqrt{1 + 16 + 36 + 16} = \sqrt{69}$.`,
        ],
        answer: String.raw`$\sqrt{69}$.`,
      },
      {
        id: 'ch1-t6-try-02',
        difficulty: 'Orta',
        prompt: String.raw`Find all real values of $k$ such that the Euclidean distance between $A = (1, k, -2)$ and $B = (3, -1, 4)$ equals $7$.`,
        hint: String.raw`Square both sides of $d(A, B) = \|B - A\| = 7$.`,
        steps: [
          String.raw`Compute the difference vector: $B - A = (3 - 1,\; -1 - k,\; 4 - (-2)) = (2,\; -1 - k,\; 6)$.`,
          String.raw`Set the distance equal to $7$: $\sqrt{2^2 + (-1 - k)^2 + 6^2} = 7 \implies \sqrt{4 + (k + 1)^2 + 36} = 7 \implies \sqrt{40 + (k + 1)^2} = 7$.`,
          String.raw`Square both sides and solve: $40 + (k + 1)^2 = 49 \implies (k + 1)^2 = 9 \implies k + 1 = \pm 3$.`,
          String.raw`This yields $k = 2$ or $k = -4$. Both give $(-1 - k)^2 = 9$ and distance $\sqrt{49} = 7$.`,
        ],
        answer: String.raw`$k = 2$ or $k = -4$.`,
      },
      {
        id: 'ch1-t6-try-03',
        difficulty: 'İleri',
        prompt: String.raw`In $\mathbb{R}^4$, find the unit vector $\mathbf{u}$ in the same direction as $\mathbf{a} = 2\mathbf{e}_1 - \mathbf{e}_2 + 2\mathbf{e}_3 - 4\mathbf{e}_4$ and verify that $\|\mathbf{u}\| = 1$. Also find the positive scalar $t > 0$ satisfying $\|t\mathbf{a}\| = 15$.`,
        hint: String.raw`Write $\mathbf{a}$ in coordinates to find its norm; for the second part, use $\|t\mathbf{a}\| = |t|\,\|\mathbf{a}\|$.`,
        steps: [
          String.raw`Read off the standard unit vector coefficients: $\mathbf{a} = (2, -1, 2, -4)$.`,
          String.raw`Compute the norm: $\|\mathbf{a}\| = \sqrt{2^2 + (-1)^2 + 2^2 + (-4)^2} = \sqrt{4 + 1 + 4 + 16} = \sqrt{25} = 5$.`,
          String.raw`Normalize: $\mathbf{u} = \frac{1}{5}(2, -1, 2, -4) = \left(\frac{2}{5}, -\frac{1}{5}, \frac{2}{5}, -\frac{4}{5}\right)$.`,
          String.raw`Verify: $\|\mathbf{u}\| = \sqrt{\frac{4 + 1 + 4 + 16}{25}} = \sqrt{\frac{25}{25}} = 1$.`,
          String.raw`Since $t > 0$, $\|t\mathbf{a}\| = |t|\,\|\mathbf{a}\| = 5t = 15 \implies t = 3$.`,
        ],
        answer: String.raw`$\mathbf{u} = \left(\frac{2}{5}, -\frac{1}{5}, \frac{2}{5}, -\frac{4}{5}\right)$ and $t = 3$.`,
      },
    ],
  },
];
