import type { TopicContent } from '../../../types/curriculum';

export const CH06B_TOPICS_EN: TopicContent[] = [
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
        text: 'Why can every linear transformation be stored as a matrix?',
      },
      {
        type: 'paragraph',
        text: String.raw`The central takeaway of Section 6.1 was that once you know what a linear transformation $T : V \to W$ does to a basis of its domain $V$, its action on every vector in $V$ is uniquely locked down. That holds not only for $\mathbb{R}^n$, but also for abstract finite-dimensional spaces such as polynomials $P_n(\mathbb{R})$ or matrices $M_{m \times n}(\mathbb{R})$.`,
      },
      {
        type: 'paragraph',
        text: String.raw`Let us derive the matrix formula directly. Fix ordered bases $E = \{\mathbf{v}_1, \mathbf{v}_2, \dots, \mathbf{v}_n\}$ for $V$ and $F = \{\mathbf{y}_1, \mathbf{y}_2, \dots, \mathbf{y}_m\}$ for $W$. Any vector $\mathbf{x} \in V$ expands uniquely as $\mathbf{x} = c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + \dots + c_n\mathbf{v}_n$, giving its coordinate column $[\mathbf{x}]_E = (c_1, c_2, \dots, c_n)^T \in \mathbb{R}^n$. Linearity of $T$ gives $T(\mathbf{x}) = c_1 T(\mathbf{v}_1) + \dots + c_n T(\mathbf{v}_n)$. Because taking coordinates $[\,\cdot\,]_F : W \to \mathbb{R}^m$ is also linear, we can push $[\,\cdot\,]_F$ inside the sum. Recognizing a linear combination of column vectors as matrix-vector multiplication forces the $j$-th column of the matrix to be exactly $[T(\mathbf{v}_j)]_F$.`,
      },
      {
        type: 'formula',
        latex: String.raw`[T(\mathbf{x})]_F = \left[\sum_{j=1}^n c_j T(\mathbf{v}_j)\right]_F = \sum_{j=1}^n c_j [T(\mathbf{v}_j)]_F = \Big[\,[T(\mathbf{v}_1)]_F \;\; [T(\mathbf{v}_2)]_F \;\; \cdots \;\; [T(\mathbf{v}_n)]_F\,\Big]\begin{bmatrix} c_1 \\ c_2 \\ \vdots \\ c_n \end{bmatrix}`,
        caption: String.raw`Derivation of the column rule: for $A[\mathbf{x}]_E$ to equal $[T(\mathbf{x})]_F$, column $j$ of $A$ must be $[T(\mathbf{v}_j)]_F$.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: String.raw`Matrix of $T$ Relative to Bases $E$ and $F$`,
        body: [
          String.raw`Let $T : V \to W$ be linear, with ordered bases $E = \{\mathbf{v}_1, \dots, \mathbf{v}_n\}$ of $V$ and $F = \{\mathbf{y}_1, \dots, \mathbf{y}_m\}$ of $W$. For each $j \in \{1, \dots, n\}$, there are unique scalars such that $T(\mathbf{v}_j) = a_{1j}\mathbf{y}_1 + a_{2j}\mathbf{y}_2 + \dots + a_{mj}\mathbf{y}_m$.`,
          String.raw`The $m \times n$ matrix $A = (a_{ij})_{m \times n}$ whose columns are these coordinate vectors is the transformation matrix of $T$ relative to $E$ and $F$, written $[T]_{E, F}$.`,
        ],
        latex: String.raw`[T]_{E, F} = A = \begin{bmatrix} a_{11} & a_{12} & \cdots & a_{1n} \\ a_{21} & a_{22} & \cdots & a_{2n} \\ \vdots & \vdots & \ddots & \vdots \\ a_{m1} & a_{m2} & \cdots & a_{mn} \end{bmatrix}_{m \times n} = \Big[\,[T(\mathbf{v}_1)]_F \;\; [T(\mathbf{v}_2)]_F \;\; \cdots \;\; [T(\mathbf{v}_n)]_F\,\Big]`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Source Note (PDF pp. 165–166 & p. 172): Transpose and Index Typo',
        body: [
          String.raw`In the course notes (pp. 165–166), listing the equations for $T(\mathbf{x}_1), \dots, T(\mathbf{x}_n)$ one below another places each image's coefficients across a horizontal row; the transformation matrix is therefore the transpose of that table. The $F$-coordinates of $T(\mathbf{x}_j)$ always land in column $j$, never in row $j$.`,
          String.raw`Also note a minor printing typo in the general template on PDF p. 172: the bottom-left entry is printed as $a_{1m}$, whereas row $m$, column $1$ is properly $a_{m1}$.`,
        ],
      },
      {
        type: 'heading',
        text: 'Dimension matching and the standard-basis special case',
      },
      {
        type: 'paragraph',
        text: String.raw`The multiplication rule removes any guesswork about matrix dimensions. The input coordinate column $[\mathbf{x}]_E$ is $n \times 1$ (where $n = \dim V$), and the output coordinate column $[T(\mathbf{x})]_F$ is $m \times 1$ (where $m = \dim W$). For $A[\mathbf{x}]_E = [T(\mathbf{x})]_F$ to make sense, $A$ must be $m \times n$: rows equal the codomain dimension, and columns equal the domain dimension.`,
      },
      {
        type: 'table',
        headers: ['Transformation', 'Matrix Size', 'Reason (Rows × Columns)'],
        rows: [
          [String.raw`$T : \mathbb{R}^n \to \mathbb{R}^m$`, String.raw`$m \times n$`, String.raw`$\dim(\mathbb{R}^m) = m$ rows, $\dim(\mathbb{R}^n) = n$ columns.`],
          [String.raw`$T : \mathbb{R}^3 \to \mathbb{R}^2$`, String.raw`$2 \times 3$`, String.raw`$2$ output components, $3$ input basis vectors.`],
          [String.raw`$D : P_3(\mathbb{R}) \to P_2(\mathbb{R})$`, String.raw`$3 \times 4$`, String.raw`$\dim(P_2) = 3$ rows, $\dim(P_3) = 4$ columns.`],
          [String.raw`$T : P_2(\mathbb{R}) \to P_3(\mathbb{R})$`, String.raw`$4 \times 3$`, String.raw`$\dim(P_3) = 4$ rows, $\dim(P_2) = 3$ columns.`],
          [String.raw`$T : M_{2 \times 2}(\mathbb{R}) \to \mathbb{R}^2$`, String.raw`$2 \times 4$`, String.raw`$\dim(\mathbb{R}^2) = 2$ rows, $\dim(M_{2 \times 2}) = 4$ columns.`],
        ],
        caption: String.raw`Always remember rows = codomain dimension and columns = domain dimension. For polynomial spaces, $\dim(P_k) = k + 1$.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Coordinate Multiplication Identity and Standard Matrix',
        body: [
          String.raw`For $A = [T]_{E, F}$ and every $\mathbf{x} \in V$, applying $T$ is identical to left-multiplying the $E$-coordinate vector by $A$:`,
          String.raw`When $T : \mathbb{R}^n \to \mathbb{R}^m$ uses the standard bases on both spaces, every vector coincides with its coordinate column ($[\mathbf{x}]_E = \mathbf{x}$, $[T(\mathbf{x})]_F = T(\mathbf{x})$), giving $T(\mathbf{x}) = A\mathbf{x}$. In that case $A$ is called the standard matrix of $T$.`,
        ],
        latex: String.raw`[T(\mathbf{x})]_F = [T]_{E, F}\,[\mathbf{x}]_E \qquad (\text{standard bases: } T(\mathbf{x}) = A\mathbf{x})`,
      },
      {
        type: 'heading',
        text: 'Recovering a rule from its matrix and respecting basis order',
      },
      {
        type: 'paragraph',
        text: String.raw`The correspondence works in reverse too. Given the standard matrix $A$ of a map $T : \mathbb{R}^n \to \mathbb{R}^m$, multiplying $A\mathbf{x}$ for a symbolic vector $\mathbf{x} = (x_1, \dots, x_n)^T$ immediately recovers the formula for $T$. In abstract spaces like polynomials, ordering is critical: using $\{1, x, x^2\}$ versus $\{x^2, x, 1\}$ permutes both the rows and columns of the resulting matrix. Fix one ordering at the start of a problem and keep it consistent through the final step.`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: String.raw`4-Step Recipe for $[T]_{E, F}$`,
        body: [
          String.raw`1. Lock in the size: note right away that the matrix is $m \times n$, with $m = \dim(W)$ rows and $n = \dim(V)$ columns.`,
          String.raw`2. Compute images: apply $T$ to each basis vector $\mathbf{v}_j$ of the domain basis $E = \{\mathbf{v}_1, \dots, \mathbf{v}_n\}$ in order.`,
          String.raw`3. Express in the codomain basis: write each image $T(\mathbf{v}_j)$ as a linear combination of $F = \{\mathbf{y}_1, \dots, \mathbf{y}_m\}$ to get $[T(\mathbf{v}_j)]_F$.`,
          String.raw`4. Stack as columns and verify: place the coordinate vectors side-by-side as columns in the order of $E$. Test one extra vector $\mathbf{v}$ to confirm $A[\mathbf{v}]_E = [T(\mathbf{v})]_F$.`,
        ],
      },
      {
        type: 'heading',
        text: String.raw`The classic trap when $F$ is non-standard`,
      },
      {
        type: 'paragraph',
        text: String.raw`A frequent mistake is dropping the raw components of $T(\mathbf{v}_j)$ straight into column $j$ of $A$. That shortcut is valid only when $F$ is the standard basis. Otherwise you must solve the linear system $c_1\mathbf{y}_1 + \dots + c_m\mathbf{y}_m = T(\mathbf{v}_j)$ and enter $(c_1, \dots, c_m)^T$. Notice also a minor typo on PDF p. 176: on p. 175 the column for $T(x) = -x + 1$ is correctly computed as $(0, -1, 0)^T$ and gives the correct matrix $A$, while p. 176 reprints its bottom entry as $1$ instead of $0$ (the final polynomial $4x^2 + x + 1$ still uses the true $T(x) = -x + 1$).`,
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Connection to Kernel, Image, and Rank',
        body: [
          String.raw`Because coordinate maps are isomorphisms, for any choice of bases $E$ and $F$ the null space of $A = [T]_{E, F}$ consists precisely of the $E$-coordinates of $\ker(T)$, and the column space of $A$ consists of the $F$-coordinates of $\operatorname{Im}(T)$.`,
          String.raw`Consequently, $\operatorname{rank}(A) = \dim(\operatorname{Im}(T))$ and $\dim(N(A)) = \dim(\ker(T))$ do not depend on the chosen bases. When $\dim(V) = \dim(W)$, $T$ is invertible if and only if the square matrix $A$ is invertible.`,
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: '4 Frequent Exam Mistakes',
        body: [
          String.raw`1. Writing rows instead of columns: putting $[T(\mathbf{v}_j)]_F$ horizontally breaks $A[\mathbf{x}]_E = [T(\mathbf{x})]_F$.`,
          String.raw`2. Flipping dimensions: $T : \mathbb{R}^2 \to \mathbb{R}^3$ yields a $3 \times 2$ matrix, not $2 \times 3$.`,
          String.raw`3. Skipping conversion into $F$: raw output components belong in $A$ only when $F$ is the standard basis.`,
          String.raw`4. Mixing polynomial order: relative to $E = \{1, x, x^2\}$, the coordinate vector of $3x^2 + 2x + 1$ is $(1, 2, 3)^T$, not $(3, 2, 1)^T$.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch6-t4-ex-01',
        title: 'Finding a Standard Matrix and Recovering a Rule',
        problem: String.raw`(a) Find the standard matrix of $T : \mathbb{R}^3 \to \mathbb{R}^2$, $T(x, y, z) = (2x - y + 3z,\; x + 4z)$, and verify $T(1, 2, -1)$ by matrix multiplication. (b) Given standard matrix $B = \begin{bmatrix} 1 & 0 & 1 \\ 2 & 3 & -1 \end{bmatrix}$ for $S : \mathbb{R}^3 \to \mathbb{R}^2$, find its formula and $S(1, 2, 3)$ (PDF Example 1.5, p. 173).`,
        steps: [
          String.raw`(a) Since $\dim(\mathbb{R}^3) = 3$ and $\dim(\mathbb{R}^2) = 2$, $A$ is $2 \times 3$. Because the codomain basis is standard, images of standard basis vectors become columns directly.`,
          String.raw`Compute the three images: $T(1, 0, 0) = (2, 1)$, $T(0, 1, 0) = (-1, 0)$, $T(0, 0, 1) = (3, 4)$. Stacking them as columns gives $A = \begin{bmatrix} 2 & -1 & 3 \\ 1 & 0 & 4 \end{bmatrix}$.`,
          String.raw`Check: $A\begin{bmatrix} 1 \\ 2 \\ -1 \end{bmatrix} = \begin{bmatrix} 2(1) + (-1)(2) + 3(-1) \\ 1(1) + 0(2) + 4(-1) \end{bmatrix} = \begin{bmatrix} -3 \\ -3 \end{bmatrix}$, matching $T(1, 2, -1) = (2 - 2 - 3,\; 1 - 4) = (-3, -3)$.`,
          String.raw`(b) In standard bases, $S(a, b, c) = B\begin{bmatrix} a \\ b \\ c \end{bmatrix} = \begin{bmatrix} 1 & 0 & 1 \\ 2 & 3 & -1 \end{bmatrix}\begin{bmatrix} a \\ b \\ c \end{bmatrix} = \begin{bmatrix} a + c \\ 2a + 3b - c \end{bmatrix}$. Therefore $S(a, b, c) = (a + c,\; 2a + 3b - c)$ and $S(1, 2, 3) = (1 + 3,\; 2 + 6 - 3) = (4, 5)$.`,
        ],
        finalAnswer: String.raw`(a) $A = \begin{bmatrix} 2 & -1 & 3 \\ 1 & 0 & 4 \end{bmatrix}$, $T(1, 2, -1) = (-3, -3)$; (b) $S(a, b, c) = (a + c,\; 2a + 3b - c)$, $S(1, 2, 3) = (4, 5)$.`,
      },
      {
        id: 'ch6-t4-ex-02',
        title: String.raw`Matrix of the Polynomial Derivative ($P_3 \to P_2$)`,
        problem: String.raw`Find the matrix of the derivative map $D : P_3(\mathbb{R}) \to P_2(\mathbb{R})$, $D(p(x)) = p'(x)$, relative to standard ordered bases $E = \{1, x, x^2, x^3\}$ and $F = \{1, x, x^2\}$. Use it to differentiate $p(x) = 5 - 2x + 4x^2 - x^3$, and interpret its rank and nullity.`,
        steps: [
          String.raw`Since $\dim(P_3) = 4$ and $\dim(P_2) = 3$, the matrix is $3 \times 4$. Differentiate each basis polynomial in $E$ and write its coordinates in $F = \{1, x, x^2\}$.`,
          String.raw`$D(1) = 0 = 0\cdot 1 + 0\cdot x + 0\cdot x^2 \implies \begin{bmatrix} 0 \\ 0 \\ 0 \end{bmatrix}$, $D(x) = 1 = 1\cdot 1 + 0\cdot x + 0\cdot x^2 \implies \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}$, $D(x^2) = 2x \implies \begin{bmatrix} 0 \\ 2 \\ 0 \end{bmatrix}$, $D(x^3) = 3x^2 \implies \begin{bmatrix} 0 \\ 0 \\ 3 \end{bmatrix}$.`,
          String.raw`Assemble the columns: $A = \begin{bmatrix} 0 & 1 & 0 & 0 \\ 0 & 0 & 2 & 0 \\ 0 & 0 & 0 & 3 \end{bmatrix}$.`,
          String.raw`For $p(x) = 5 - 2x + 4x^2 - x^3$, $[p]_E = \begin{bmatrix} 5 \\ -2 \\ 4 \\ -1 \end{bmatrix}$. Multiplying gives $[D(p)]_F = A[p]_E = \begin{bmatrix} -2 \\ 8 \\ -3 \end{bmatrix}$, which decodes to $p'(x) = -2 + 8x - 3x^2$ (matching direct differentiation).`,
          String.raw`There are $3$ pivots, so $\dim(\operatorname{Im}(D)) = \operatorname{rank}(A) = 3$ (hence $\operatorname{Im}(D) = P_2(\mathbb{R})$, surjective). Column $1$ is free, so $\dim(\ker(D)) = 1$ (constant polynomials $\operatorname{span}\{1\}$). Rank-Nullity checks: $3 + 1 = 4 = \dim(P_3)$.`,
        ],
        finalAnswer: String.raw`$A = \begin{bmatrix} 0 & 1 & 0 & 0 \\ 0 & 0 & 2 & 0 \\ 0 & 0 & 0 & 3 \end{bmatrix}$; $p'(x) = -2 + 8x - 3x^2$; $\operatorname{rank}(A) = 3$, $\dim(\ker(D)) = 1$.`,
      },
      {
        id: 'ch6-t4-ex-03',
        title: 'Matrix Relative to Two Non-Standard Bases (PDF Example 1.2)',
        problem: String.raw`Find $A = [T]_{E, F}$ for $T : \mathbb{R}^3 \to \mathbb{R}^2$, $T(x, y, z) = (x + y,\; y - z)$, relative to $E = \{(1, 0, 1),\; (0, 1, 1),\; (1, 1, 1)\}$ and $F = \{(1, 2),\; (-1, 1)\}$. Verify $A[\mathbf{v}]_E = [T(\mathbf{v})]_F$ for $\mathbf{v} = (2, 3, 4)$.`,
        steps: [
          String.raw`The matrix is $2 \times 3$. For each $\mathbf{v}_j \in E$, compute $T(\mathbf{v}_j)$ and solve $a(1, 2) + b(-1, 1) = (a - b,\; 2a + b)$.`,
          String.raw`Column 1: $T(1, 0, 1) = (1, -1)$. Adding $a - b = 1$ and $2a + b = -1$ gives $3a = 0 \implies a = 0$, $b = -1$. Column 1 is $\begin{bmatrix} 0 \\ -1 \end{bmatrix}$.`,
          String.raw`Column 2: $T(0, 1, 1) = (1, 0)$. Adding $a - b = 1$ and $2a + b = 0$ gives $3a = 1 \implies a = 1/3$, $b = -2/3$. Column 2 is $\begin{bmatrix} 1/3 \\ -2/3 \end{bmatrix}$.`,
          String.raw`Column 3: $T(1, 1, 1) = (2, 0)$. Adding $a - b = 2$ and $2a + b = 0$ gives $3a = 2 \implies a = 2/3$, $b = -4/3$. Column 3 is $\begin{bmatrix} 2/3 \\ -4/3 \end{bmatrix}$.`,
          String.raw`Hence $A = \begin{bmatrix} 0 & 1/3 & 2/3 \\ -1 & -2/3 & -4/3 \end{bmatrix}$.`,
          String.raw`Verification: solve $\mathbf{v} = (2, 3, 4) = c_1(1, 0, 1) + c_2(0, 1, 1) + c_3(1, 1, 1)$ to obtain $c_1 + c_3 = 2$, $c_2 + c_3 = 3$, $c_1 + c_2 + c_3 = 4$, so $c_2 = 2$, $c_3 = 1$, $c_1 = 1$, giving $[\mathbf{v}]_E = (1, 2, 1)^T$. Multiplying gives $A[\mathbf{v}]_E = \begin{bmatrix} 0 + 2/3 + 2/3 \\ -1 - 4/3 - 4/3 \end{bmatrix} = \begin{bmatrix} 4/3 \\ -11/3 \end{bmatrix}$. Decoding in $F$: $(4/3)(1, 2) + (-11/3)(-1, 1) = (15/3,\; -3/3) = (5, -1) = T(2, 3, 4)$.`,
        ],
        finalAnswer: String.raw`$A = \begin{bmatrix} 0 & 1/3 & 2/3 \\ -1 & -2/3 & -4/3 \end{bmatrix}$; $A[\mathbf{v}]_E = \begin{bmatrix} 4/3 \\ -11/3 \end{bmatrix} \leftrightarrow (5, -1) = T(2, 3, 4)$.`,
      },
      {
        id: 'ch6-t4-ex-04',
        title: 'Polynomial Map with Non-Standard Codomain Basis (PDF Example 1.6)',
        problem: String.raw`For $T : P_2(\mathbb{R}) \to P_2(\mathbb{R})$, $T(ax^2 + bx + c) = (a + c)x^2 + (a - b)x + (b - c)$, find $A = [T]_{E, F}$ relative to $E = \{1, x, x^2\}$ and $F = \{x,\; x - 1,\; x^2 - 1\}$, then compute $T(3x^2 + 2x + 1)$ using $A$.`,
        steps: [
          String.raw`Since $\dim(P_2) = 3$, $A$ is $3 \times 3$. Map each vector of $E = \{1, x, x^2\}$ and expand the image in $F = \{x,\; x - 1,\; x^2 - 1\}$.`,
          String.raw`Column 1 ($a=0, b=0, c=1$): $T(1) = x^2 - 1 = 0\cdot x + 0\cdot(x - 1) + 1\cdot(x^2 - 1) \implies [T(1)]_F = \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}$.`,
          String.raw`Column 2 ($a=0, b=1, c=0$): $T(x) = -x + 1 = 0\cdot x + (-1)(x - 1) + 0\cdot(x^2 - 1) \implies [T(x)]_F = \begin{bmatrix} 0 \\ -1 \\ 0 \end{bmatrix}$. (Note the typo on PDF p. 176 where the bottom entry is printed as $1$ instead of $0$.)`,
          String.raw`Column 3 ($a=1, b=0, c=0$): $T(x^2) = x^2 + x = 2x + (-1)(x - 1) + 1\cdot(x^2 - 1) \implies [T(x^2)]_F = \begin{bmatrix} 2 \\ -1 \\ 1 \end{bmatrix}$. (Check: $2x - x + 1 + x^2 - 1 = x^2 + x$.)`,
          String.raw`Thus $A = \begin{bmatrix} 0 & 0 & 2 \\ 0 & -1 & -1 \\ 1 & 0 & 1 \end{bmatrix}$. Relative to $E = \{1, x, x^2\}$, the polynomial $p(x) = 3x^2 + 2x + 1$ has coordinate vector $[p]_E = \begin{bmatrix} 1 \\ 2 \\ 3 \end{bmatrix}$.`,
          String.raw`Multiply: $[T(p)]_F = A[p]_E = \begin{bmatrix} 6 \\ -5 \\ 4 \end{bmatrix}$. Decode in $F$: $6x - 5(x - 1) + 4(x^2 - 1) = 4x^2 + x + 1$. (Direct check with $a=3, b=2, c=1$: $4x^2 + x + 1$.)`,
        ],
        finalAnswer: String.raw`$A = \begin{bmatrix} 0 & 0 & 2 \\ 0 & -1 & -1 \\ 1 & 0 & 1 \end{bmatrix}$ and $T(3x^2 + 2x + 1) = 4x^2 + x + 1$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch6-t4-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Find the $3 \times 2$ standard matrix of $T : \mathbb{R}^2 \to \mathbb{R}^3$, $T(x, y) = (x - 2y,\; 3x,\; y)$, and compute $T(2, -1)$ by matrix multiplication.`,
        hint: String.raw`Place the images of $(1, 0)$ and $(0, 1)$ directly as the columns of $A$.`,
        steps: [
          String.raw`Column 1: $T(1, 0) = (1, 3, 0) \implies \begin{bmatrix} 1 \\ 3 \\ 0 \end{bmatrix}$.`,
          String.raw`Column 2: $T(0, 1) = (-2, 0, 1) \implies \begin{bmatrix} -2 \\ 0 \\ 1 \end{bmatrix}$.`,
          String.raw`Matrix $A = \begin{bmatrix} 1 & -2 \\ 3 & 0 \\ 0 & 1 \end{bmatrix}$. Multiplication: $A\begin{bmatrix} 2 \\ -1 \end{bmatrix} = \begin{bmatrix} 2 + 2 \\ 6 \\ -1 \end{bmatrix} = \begin{bmatrix} 4 \\ 6 \\ -1 \end{bmatrix}$.`,
        ],
        answer: String.raw`$A = \begin{bmatrix} 1 & -2 \\ 3 & 0 \\ 0 & 1 \end{bmatrix}$, $T(2, -1) = (4, 6, -1)$.`,
      },
      {
        id: 'ch6-t4-try-02',
        difficulty: 'Temel',
        prompt: String.raw`Given the standard matrix $A = \begin{bmatrix} 2 & -1 & 0 \\ 0 & 3 & 4 \end{bmatrix}$ of $T : \mathbb{R}^3 \to \mathbb{R}^2$, recover the formula $T(x, y, z)$ and evaluate $T(1, 2, -1)$.`,
        steps: [
          String.raw`Multiply $T(x, y, z) = A\begin{bmatrix} x \\ y \\ z \end{bmatrix} = \begin{bmatrix} 2x - y \\ 3y + 4z \end{bmatrix}$.`,
          String.raw`Evaluate at $(x, y, z) = (1, 2, -1)$: $T(1, 2, -1) = (2(1) - 2,\; 3(2) + 4(-1)) = (0, 2)$.`,
        ],
        answer: String.raw`$T(x, y, z) = (2x - y,\; 3y + 4z)$, $T(1, 2, -1) = (0, 2)$.`,
      },
      {
        id: 'ch6-t4-try-03',
        difficulty: 'Orta',
        prompt: String.raw`Write the matrix of $T : P_2(\mathbb{R}) \to P_3(\mathbb{R})$, $T(p(x)) = x\,p(x)$, relative to the standard ordered bases $E = \{1, x, x^2\}$ and $F = \{1, x, x^2, x^3\}$ (PDF Example 1.4, p. 170).`,
        hint: String.raw`Since $\dim(P_3) = 4$ and $\dim(P_2) = 3$, the matrix has size $4 \times 3$.`,
        steps: [
          String.raw`$T(1) = x = 0\cdot 1 + 1\cdot x + 0\cdot x^2 + 0\cdot x^3 \implies$ column 1 is $(0, 1, 0, 0)^T$.`,
          String.raw`$T(x) = x^2 \implies$ column 2 is $(0, 0, 1, 0)^T$.`,
          String.raw`$T(x^2) = x^3 \implies$ column 3 is $(0, 0, 0, 1)^T$. Combining columns yields $A = \begin{bmatrix} 0 & 0 & 0 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$.`,
        ],
        answer: String.raw`$A = \begin{bmatrix} 0 & 0 & 0 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$.`,
      },
      {
        id: 'ch6-t4-try-04',
        difficulty: 'İleri',
        prompt: String.raw`Find the matrix of $T : \mathbb{R}^2 \to \mathbb{R}^2$, $T(x, y) = (2x + y,\; x - y)$, relative to $E = \{(1, 1),\; (1, -1)\}$ and $F = \{(1, 0),\; (1, 1)\}$, and verify on $\mathbf{v} = (2, 0)$.`,
        hint: String.raw`Compute $T(1, 1)$ and $T(1, -1)$ first, then express each as $a(1, 0) + b(1, 1)$.`,
        steps: [
          String.raw`$T(1, 1) = (3, 0) = 3(1, 0) + 0(1, 1) \implies$ column 1 is $\begin{bmatrix} 3 \\ 0 \end{bmatrix}$.`,
          String.raw`$T(1, -1) = (1, 2) = a(1, 0) + b(1, 1) = (a + b,\; b) \implies b = 2$, $a = -1$. Column 2 is $\begin{bmatrix} -1 \\ 2 \end{bmatrix}$.`,
          String.raw`Thus $A = \begin{bmatrix} 3 & -1 \\ 0 & 2 \end{bmatrix}$. Verification: $\mathbf{v} = (2, 0) = 1(1, 1) + 1(1, -1) \implies [\mathbf{v}]_E = (1, 1)^T$. Multiplying gives $A[\mathbf{v}]_E = (2, 2)^T$, which decodes in $F$ to $2(1, 0) + 2(1, 1) = (4, 2) = T(2, 0)$.`,
        ],
        answer: String.raw`$A = \begin{bmatrix} 3 & -1 \\ 0 & 2 \end{bmatrix}$.`,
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
        text: 'Same geometric map, different coordinate lenses',
      },
      {
        type: 'paragraph',
        text: String.raw`Vectors and linear transformations exist independently of whichever coordinate grid we choose to measure them with. Tilting or rescaling the axes changes both the coordinates of every vector and the entries of the transformation matrix, yet the underlying geometric action stays untouched. Choosing a clever basis can turn a coupled, messy matrix into a diagonal matrix whose behavior is obvious at a glance. The transition matrix is the exact dictionary translating between the two coordinate systems.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Transition (Change-of-Basis) Matrix',
        body: [
          String.raw`Let $E = \{\mathbf{e}_1, \dots, \mathbf{e}_n\}$ (old basis) and $E' = \{\mathbf{b}_1, \dots, \mathbf{b}_n\}$ (new basis) be two ordered bases of a finite-dimensional vector space $V$. The $n \times n$ matrix whose columns are the new basis vectors written in the old basis $E$ is called the transition matrix:`,
          String.raw`Because the vectors of $E'$ are linearly independent, $P$ is always invertible, and $P^{-1}$ translates coordinates in the opposite direction.`,
        ],
        latex: String.raw`P = \Big[\,[\mathbf{b}_1]_E \;\; [\mathbf{b}_2]_E \;\; \cdots \;\; [\mathbf{b}_n]_E\,\Big], \qquad [\mathbf{v}]_E = P[\mathbf{v}]_{E'}, \qquad [\mathbf{v}]_{E'} = P^{-1}[\mathbf{v}]_E`,
      },
      {
        type: 'heading',
        text: String.raw`Which basis goes into the columns of $P$?`,
      },
      {
        type: 'paragraph',
        text: String.raw`Rather than memorizing a rule, derive it in one line: expand $\mathbf{v} = c_1\mathbf{b}_1 + \dots + c_n\mathbf{b}_n$, so $[\mathbf{v}]_{E'} = (c_1, \dots, c_n)^T$. Applying the linear coordinate map $[\,\cdot\,]_E$ yields $[\mathbf{v}]_E = c_1[\mathbf{b}_1]_E + \dots + c_n[\mathbf{b}_n]_E = P[\mathbf{v}]_{E'}$. Thus left-multiplying by $P$ turns $E'$-coordinates into $E$-coordinates, so the columns of $P$ must be the new basis $E'$ vectors expressed in the old basis $E$. Quick sanity check: multiplying $P$ by $[\mathbf{b}_1]_{E'} = (1, 0, \dots, 0)^T$ returns column $1$ of $P$, which is $[\mathbf{b}_1]_E$.`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Source PDF Naming Warning (pp. 180–182)',
        body: [
          String.raw`The source notes (Nurettin Doğan, pp. 180–182) call $P = [\,[\mathbf{b}_1]_E \; \cdots \; [\mathbf{b}_n]_E\,]$ the "transition matrix from $E$ to $E'$" because its columns construct the vectors of $E'$ out of $E$. On coordinate vectors, however, multiplication runs in the opposite direction: $P$ maps $[\mathbf{v}]_{E'}$ to $[\mathbf{v}]_E$ ($E' \to E$), and $P^{-1}$ maps $[\mathbf{v}]_E$ to $[\mathbf{v}]_{E'}$ ($E \to E'$).`,
          String.raw`Since textbooks disagree on the English/Turkish label for $P$, always inspect the columns of $P$ and verify $[\mathbf{v}]_E = P[\mathbf{v}]_{E'}$.`,
        ],
      },
      {
        type: 'table',
        headers: ['Matrix', 'Column Entries', 'Coordinate Action', String.raw`When $E$ Is Standard`],
        rows: [
          [String.raw`$P$`, String.raw`$[\mathbf{b}_j]_E$ (new basis in terms of old)`, String.raw`$[\mathbf{v}]_{E'} \longmapsto [\mathbf{v}]_E$`, String.raw`Vectors of $E'$ go directly into columns.`],
          [String.raw`$P^{-1}$`, String.raw`$[\mathbf{e}_j]_{E'}$ (old basis in terms of new)`, String.raw`$[\mathbf{v}]_E \longmapsto [\mathbf{v}]_{E'}$`, String.raw`Computed by inverting $P$.`],
        ],
      },
      {
        type: 'heading',
        text: String.raw`Deriving $B = P^{-1}AP$ from the commutative diagram`,
      },
      {
        type: 'diagram',
        diagramId: 'change-of-basis-commutative',
        caption: String.raw`In the diagram, $B$ denotes the new basis (playing the role of $E'$) and $E$ denotes the old/standard basis. The direct top arrow $B = P^{-1}AP$ equals going down ($P$), applying $A$, and returning up ($P^{-1}$).`,
      },
      {
        type: 'paragraph',
        text: String.raw`Both routes around the square must land on the exact same coordinate vector. Let $A$ be the matrix of $T$ in the old basis $E$, and $B$ be its matrix in the new basis $E'$ (labeled with subscript $B$ in the diagram). Follow the bottom detour right-to-left: start with $[\mathbf{v}]_{E'}$, go down via $P$ to get $[\mathbf{v}]_E = P[\mathbf{v}]_{E'}$, move right via $A$ to get $[T(\mathbf{v})]_E = AP[\mathbf{v}]_{E'}$, and go back up via $P^{-1}$ to obtain $[T(\mathbf{v})]_{E'} = P^{-1}AP[\mathbf{v}]_{E'}$. Comparing this with the top arrow $[T(\mathbf{v})]_{E'} = B[\mathbf{v}]_{E'}$ for all $[\mathbf{v}]_{E'} \in \mathbb{R}^n$ proves $B = P^{-1}AP$ (equivalently $A = PBP^{-1}$).`,
      },
      {
        type: 'formula',
        latex: String.raw`B = Q^{-1} A P \iff A = Q B P^{-1} \qquad (\text{special case } V = W,\; E = F,\; E' = F' \implies Q = P,\; B = P^{-1} A P)`,
        caption: String.raw`General two-space change of basis: $P$ ($n \times n$) acts on the domain $V$, and $Q$ ($m \times m$) acts on the codomain $W$.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'General Change of Basis and Matrix Similarity',
        body: [
          String.raw`Suppose $T : V \to W$ has matrix $A$ ($m \times n$) in bases $(E, F)$ and matrix $B$ ($m \times n$) in bases $(E', F')$. With $P = [\,[\mathbf{b}_1]_E \; \cdots \; [\mathbf{b}_n]_E\,]$ ($n \times n$, $[\mathbf{v}]_E = P[\mathbf{v}]_{E'}$) and $Q = [\,[\mathbf{w}'_1]_F \; \cdots \; [\mathbf{w}'_m]_F\,]$ ($m \times m$, $[\mathbf{w}]_F = Q[\mathbf{w}]_{F'}$), we have $B = Q^{-1}AP$ and $A = QBP^{-1}$.`,
          String.raw`When $V = W$, $E = F$, and $E' = F'$, we get $Q = P$ and $B = P^{-1}AP$. Two $n \times n$ matrices $A$ and $B$ related by $B = P^{-1}AP$ for some invertible matrix $P$ are called similar ($A \sim B$).`,
          String.raw`Clarifying a remark on PDF p. 187: merely having $\dim(V) = \dim(W)$ is NOT enough to conclude $P = Q$! You need $V = W$ AND the same basis pairs on domain and codomain ($E = F$ and $E' = F'$).`,
        ],
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Similarity Is an Equivalence Relation',
        body: [
          String.raw`Reflexive: $A = I^{-1}AI$, so $A \sim A$.`,
          String.raw`Symmetric: if $B = P^{-1}AP$, setting $R = P^{-1}$ gives $A = PBP^{-1} = R^{-1}BR$, so $B \sim A$.`,
          String.raw`Transitive: if $B = P^{-1}AP$ and $C = R^{-1}BR$, then $C = (PR)^{-1}A(PR)$, so $A \sim C$.`,
        ],
      },
      {
        type: 'heading',
        text: 'Similarity invariants: what survives a change of basis?',
      },
      {
        type: 'paragraph',
        text: String.raw`Because similar matrices depict the very same linear operator in two different bases, intrinsic geometric quantities cannot change. Multiplicativity of determinants gives $\det(P^{-1}AP) = \det(P)^{-1}\det(A)\det(P) = \det(A)$. Cyclic invariance of the trace ($\operatorname{tr}(XY) = \operatorname{tr}(YX)$) yields $\operatorname{tr}(P^{-1}AP) = \operatorname{tr}(APP^{-1}) = \operatorname{tr}(A)$. Likewise, $\det(B - \lambda I) = \det(P^{-1}(A - \lambda I)P) = \det(A - \lambda I)$, preserving both the characteristic polynomial and every eigenvalue.`,
      },
      {
        type: 'table',
        headers: [String.raw`Similarity Invariant ($B = P^{-1}AP$)`, 'Brief Proof / Meaning'],
        rows: [
          [String.raw`$\det(A) = \det(B)$`, String.raw`$\det(P^{-1})\det(A)\det(P) = \det(A)$; volume scaling is basis-independent.`],
          [String.raw`$\operatorname{tr}(A) = \operatorname{tr}(B)$`, String.raw`$\operatorname{tr}(P^{-1}AP) = \operatorname{tr}(APP^{-1}) = \operatorname{tr}(A)$.`],
          [String.raw`$\operatorname{rank}(A) = \operatorname{rank}(B)$`, String.raw`Multiplying by invertible matrices preserves rank and nullity.`],
          [String.raw`$\det(A - \lambda I) = \det(B - \lambda I)$`, String.raw`Same characteristic polynomial and eigenvalues (foundation of Chapter 7!).`],
          [String.raw`Invertibility & $A^k = 0 \iff B^k = 0$`, String.raw`$B^k = P^{-1}A^kP$ preserves every power identity.`],
        ],
        caption: String.raw`Warning (converse fails!): matching determinant and trace does NOT guarantee similarity. For example, $I_2$ and $\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$ share $\det = 1$ and $\operatorname{tr} = 2$, yet are not similar because $P^{-1}I_2 P = I_2$.`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Matrix of a Composition and the Power Shortcut',
        body: [
          String.raw`For linear maps $T : V \to W$ and $S : W \to U$ with ordered bases $E$ ($V$), $F$ ($W$), and $G$ ($U$), the matrix of $(S \circ T)(\mathbf{x}) = S(T(\mathbf{x}))$ multiplies right-to-left: $[S \circ T]_{E, G} = [S]_{F, G}\,[T]_{E, F}$.`,
          String.raw`For operators $T : V \to V$, $[T^k]_E = ([T]_E)^k$. This also works backwards: to prove $A^k = 0$ for a matrix $A$, it is often much faster to show that its associated transformation satisfies $T^k = 0$ (PDF p. 190).`,
        ],
        latex: String.raw`[S \circ T]_{E, G} = [S]_{F, G}\,[T]_{E, F}, \qquad [T^k]_E = \big([T]_E\big)^k`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: String.raw`3 Checks That Prevent $P$ / $P^{-1}$ Swaps`,
        body: [
          String.raw`1. Check without inverting: left-multiplying $B = P^{-1}AP$ by $P$ gives $PB = AP$, catching arithmetic mistakes before you ever invert $P$.`,
          String.raw`2. Watch which matrix sits in the middle: the new-basis matrix is $B = P^{-1}AP$, while the old-basis matrix is $A = PBP^{-1}$.`,
          String.raw`3. When $E \ne F$ or $E' \ne F'$, do not use $P^{-1}AP$; build separate matrices $P$ (domain) and $Q$ (codomain) and compute $B = Q^{-1}AP$.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch6-t5-ex-01',
        title: 'Transition Matrix Between Two Non-Standard Bases',
        problem: String.raw`Given bases $E = \{(1, 1),\; (1, 0)\}$ and $E' = \{(2, 1),\; (-1, 3)\}$ of $\mathbb{R}^2$, find $P$ satisfying $[\mathbf{v}]_E = P[\mathbf{v}]_{E'}$ and its inverse $P^{-1}$. Then compute $[\mathbf{v}]_{E'}$ for $\mathbf{v} = (3, 5)$ and verify.`,
        steps: [
          String.raw`The columns of $P$ are the vectors of the new basis $E'$ expressed in the old basis $E$. Solve $(u, w) = a(1, 1) + b(1, 0) = (a + b,\; a)$ to get $a = w$ and $b = u - w$.`,
          String.raw`Column 1: $(2, 1) = 1(1, 1) + 1(1, 0) \implies \begin{bmatrix} 1 \\ 1 \end{bmatrix}$. Column 2: $(-1, 3) = 3(1, 1) - 4(1, 0) \implies \begin{bmatrix} 3 \\ -4 \end{bmatrix}$. Hence $P = \begin{bmatrix} 1 & 3 \\ 1 & -4 \end{bmatrix}$.`,
          String.raw`Since $\det(P) = (1)(-4) - (3)(1) = -7$, we get $P^{-1} = -\frac{1}{7}\begin{bmatrix} -4 & -3 \\ -1 & 1 \end{bmatrix} = \frac{1}{7}\begin{bmatrix} 4 & 3 \\ 1 & -1 \end{bmatrix}$. (Check: $PP^{-1} = \frac{1}{7}\begin{bmatrix} 7 & 0 \\ 0 & 7 \end{bmatrix} = I_2$.)`,
          String.raw`Write $\mathbf{v} = (3, 5)$ in $E$: $a = 5$, $b = 3 - 5 = -2$, so $[\mathbf{v}]_E = \begin{bmatrix} 5 \\ -2 \end{bmatrix}$.`,
          String.raw`Multiply: $[\mathbf{v}]_{E'} = P^{-1}[\mathbf{v}]_E = \frac{1}{7}\begin{bmatrix} 4 & 3 \\ 1 & -1 \end{bmatrix}\begin{bmatrix} 5 \\ -2 \end{bmatrix} = \frac{1}{7}\begin{bmatrix} 20 - 6 \\ 5 + 2 \end{bmatrix} = \frac{1}{7}\begin{bmatrix} 14 \\ 7 \end{bmatrix} = \begin{bmatrix} 2 \\ 1 \end{bmatrix}$. Verification: $2(2, 1) + 1(-1, 3) = (3, 5) = \mathbf{v}$.`,
        ],
        finalAnswer: String.raw`$P = \begin{bmatrix} 1 & 3 \\ 1 & -4 \end{bmatrix}$, $P^{-1} = \frac{1}{7}\begin{bmatrix} 4 & 3 \\ 1 & -1 \end{bmatrix}$, $[\mathbf{v}]_{E'} = \begin{bmatrix} 2 \\ 1 \end{bmatrix}$.`,
      },
      {
        id: 'ch6-t5-ex-02',
        title: String.raw`Diagonalizing via $B = P^{-1}AP$ and Checking Invariants`,
        problem: String.raw`Let $T : \mathbb{R}^2 \to \mathbb{R}^2$ have standard matrix $A = \begin{bmatrix} 4 & -2 \\ 1 & 1 \end{bmatrix}$. Find its matrix $B$ relative to $E' = \{(2, 1),\; (1, 1)\}$, and verify $PB = AP$ along with the similarity invariants.`,
        steps: [
          String.raw`Because the old basis is standard, the columns of $P$ are the vectors of $E'$ directly: $P = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}$.`,
          String.raw`Compute $\det(P) = 2(1) - 1(1) = 1$, so $P^{-1} = \begin{bmatrix} 1 & -1 \\ -1 & 2 \end{bmatrix}$.`,
          String.raw`First compute $AP = \begin{bmatrix} 4 & -2 \\ 1 & 1 \end{bmatrix}\begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix} = \begin{bmatrix} 6 & 2 \\ 3 & 2 \end{bmatrix}$.`,
          String.raw`Left-multiply by $P^{-1}$: $B = P^{-1}(AP) = \begin{bmatrix} 1 & -1 \\ -1 & 2 \end{bmatrix}\begin{bmatrix} 6 & 2 \\ 3 & 2 \end{bmatrix} = \begin{bmatrix} 3 & 0 \\ 0 & 2 \end{bmatrix}$.`,
          String.raw`Checks: $PB = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}\begin{bmatrix} 3 & 0 \\ 0 & 2 \end{bmatrix} = \begin{bmatrix} 6 & 2 \\ 3 & 2 \end{bmatrix} = AP$. Also $\det(A) = 4 - (-2) = 6 = \det(B)$, $\operatorname{tr}(A) = 4 + 1 = 5 = \operatorname{tr}(B)$, and $\det(A - \lambda I) = \lambda^2 - 5\lambda + 6 = (\lambda - 3)(\lambda - 2) = \det(B - \lambda I)$.`,
        ],
        finalAnswer: String.raw`$B = \begin{bmatrix} 3 & 0 \\ 0 & 2 \end{bmatrix}$ ($\det = 6$, $\operatorname{tr} = 5$, eigenvalues $3$ and $2$).`,
      },
      {
        id: 'ch6-t5-ex-03',
        title: String.raw`$3 \times 3$ Change of Basis (PDF Example 2.4, pp. 183–187)`,
        problem: String.raw`For $T : \mathbb{R}^3 \to \mathbb{R}^3$, $T(x, y, z) = (y + z,\; x + z,\; y + z)$, find its standard matrix $A$ and its matrix $B = P^{-1}AP$ relative to $E' = \{(1, 1, 1),\; (1, -1, 0),\; (0, 1, -1)\}$. Verify the similarity invariants.`,
        steps: [
          String.raw`Images of the standard basis give $T(1,0,0) = (0,1,0)$, $T(0,1,0) = (1,0,1)$, $T(0,0,1) = (1,1,1)$, so $A = \begin{bmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 0 & 1 & 1 \end{bmatrix}$.`,
          String.raw`Place $E'$ as columns of $P$: $P = \begin{bmatrix} 1 & 1 & 0 \\ 1 & -1 & 1 \\ 1 & 0 & -1 \end{bmatrix}$, with $\det(P) = 1(1 - 0) - 1(-1 - 1) = 3$.`,
          String.raw`Expanding the standard basis vectors in $E'$ (or using cofactors) yields $P^{-1} = \frac{1}{3}\begin{bmatrix} 1 & 1 & 1 \\ 2 & -1 & -1 \\ 1 & 1 & -2 \end{bmatrix}$. (Check: $PP^{-1} = \frac{1}{3}(3I_3) = I_3$.)`,
          String.raw`Compute $AP$: $AP = \begin{bmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 0 & 1 & 1 \end{bmatrix}\begin{bmatrix} 1 & 1 & 0 \\ 1 & -1 & 1 \\ 1 & 0 & -1 \end{bmatrix} = \begin{bmatrix} 2 & -1 & 0 \\ 2 & 1 & -1 \\ 2 & -1 & 0 \end{bmatrix}$.`,
          String.raw`Left-multiply by $P^{-1}$: $B = \frac{1}{3}\begin{bmatrix} 1 & 1 & 1 \\ 2 & -1 & -1 \\ 1 & 1 & -2 \end{bmatrix}\begin{bmatrix} 2 & -1 & 0 \\ 2 & 1 & -1 \\ 2 & -1 & 0 \end{bmatrix} = \frac{1}{3}\begin{bmatrix} 6 & -1 & -1 \\ 0 & -2 & 1 \\ 0 & 2 & -1 \end{bmatrix} = \begin{bmatrix} 2 & -1/3 & -1/3 \\ 0 & -2/3 & 1/3 \\ 0 & 2/3 & -1/3 \end{bmatrix}$.`,
          String.raw`Invariant check: $\operatorname{tr}(A) = 0 + 0 + 1 = 1 = 2 - 2/3 - 1/3 = \operatorname{tr}(B)$, $\det(A) = 0 = \det(B)$, and $\operatorname{rank}(A) = 2 = \operatorname{rank}(B)$.`,
        ],
        finalAnswer: String.raw`$B = \begin{bmatrix} 2 & -1/3 & -1/3 \\ 0 & -2/3 & 1/3 \\ 0 & 2/3 & -1/3 \end{bmatrix}$.`,
      },
      {
        id: 'ch6-t5-ex-04',
        title: String.raw`Matrix of a Composition: $[S \circ T] = [S][T]$ (PDF Example 2.5)`,
        problem: String.raw`Given $T(x, y, z) = (3x + y - 2z,\; x + 7y + z,\; x - 3y + 5z)$ and $S(x, y, z) = (5x - y - z,\; 2x - 3z,\; x - 4y)$ on $\mathbb{R}^3$, find the formula for $(S \circ T)(x, y, z)$ by multiplying their standard matrices.`,
        steps: [
          String.raw`Read off the standard matrices: $A = [T] = \begin{bmatrix} 3 & 1 & -2 \\ 1 & 7 & 1 \\ 1 & -3 & 5 \end{bmatrix}$ and $B = [S] = \begin{bmatrix} 5 & -1 & -1 \\ 2 & 0 & -3 \\ 1 & -4 & 0 \end{bmatrix}$.`,
          String.raw`Because $S \circ T$ applies $T$ first and $S$ second, its matrix is $BA$.`,
          String.raw`Compute each row of $BA$: row $1$ is $(15 - 1 - 1,\; 5 - 7 + 3,\; -10 - 1 - 5) = (13,\; 1,\; -16)$; row $2$ is $(6 + 0 - 3,\; 2 + 0 + 9,\; -4 + 0 - 15) = (3,\; 11,\; -19)$; row $3$ is $(3 - 4 + 0,\; 1 - 28 + 0,\; -2 - 4 + 0) = (-1,\; -27,\; -6)$.`,
          String.raw`Hence $BA = \begin{bmatrix} 13 & 1 & -16 \\ 3 & 11 & -19 \\ -1 & -27 & -6 \end{bmatrix}$. Quick check: $T(1, 0, 0) = (3, 1, 1)$ and $S(3, 1, 1) = (13, 3, -1)$, matching column $1$ of $BA$.`,
        ],
        finalAnswer: String.raw`$(S \circ T)(x, y, z) = (13x + y - 16z,\; 3x + 11y - 19z,\; -x - 27y - 6z)$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch6-t5-try-01',
        difficulty: 'Temel',
        prompt: String.raw`For $E_{\text{std}} = \{(1, 0), (0, 1)\}$ and $E' = \{(2, 1), (1, 1)\}$, find $P$ (satisfying $[\mathbf{v}]_{E_{\text{std}}} = P[\mathbf{v}]_{E'}$), its inverse $P^{-1}$, and $[\mathbf{v}]_{E'}$ for $\mathbf{v} = (5, 3)$.`,
        hint: String.raw`Stack the vectors of $E'$ as columns to get $P = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}$, invert it, and multiply by $(5, 3)^T$.`,
        steps: [
          String.raw`$P = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}$, with determinant $\det(P) = 2(1) - 1(1) = 1$.`,
          String.raw`Invert: $P^{-1} = \begin{bmatrix} 1 & -1 \\ -1 & 2 \end{bmatrix}$.`,
          String.raw`Multiply: $[\mathbf{v}]_{E'} = P^{-1}\begin{bmatrix} 5 \\ 3 \end{bmatrix} = \begin{bmatrix} 5 - 3 \\ -5 + 6 \end{bmatrix} = \begin{bmatrix} 2 \\ 1 \end{bmatrix}$. Check: $2(2, 1) + 1(1, 1) = (5, 3)$.`,
        ],
        answer: String.raw`$P = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}$, $P^{-1} = \begin{bmatrix} 1 & -1 \\ -1 & 2 \end{bmatrix}$, $[\mathbf{v}]_{E'} = \begin{bmatrix} 2 \\ 1 \end{bmatrix}$.`,
      },
      {
        id: 'ch6-t5-try-02',
        difficulty: 'Orta',
        prompt: String.raw`Are $A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$ and $B = \begin{bmatrix} 2 & 1 \\ 4 & 3 \end{bmatrix}$ similar? Justify using similarity invariants.`,
        steps: [
          String.raw`First compare traces: $\operatorname{tr}(A) = 1 + 4 = 5$ and $\operatorname{tr}(B) = 2 + 3 = 5$ (matching trace alone is not sufficient).`,
          String.raw`Now compare determinants: $\det(A) = 1(4) - 2(3) = -2$, while $\det(B) = 2(3) - 1(4) = 2$.`,
          String.raw`Because $\det(A) \ne \det(B)$, the two matrices cannot be similar.`,
        ],
        answer: String.raw`No, they are not similar ($\det(A) = -2 \ne 2 = \det(B)$).`,
      },
      {
        id: 'ch6-t5-try-03',
        difficulty: 'Orta',
        prompt: String.raw`Given standard matrix $A = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$, find $B = P^{-1}AP$ relative to $E' = \{(1, 1),\; (1, -1)\}$ and verify $PB = AP$.`,
        steps: [
          String.raw`$P = \begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}$, $\det(P) = -2$, $P^{-1} = \frac{1}{2}\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}$.`,
          String.raw`$AP = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix} = \begin{bmatrix} 3 & 1 \\ 3 & -1 \end{bmatrix}$.`,
          String.raw`$B = P^{-1}(AP) = \frac{1}{2}\begin{bmatrix} 6 & 0 \\ 0 & 2 \end{bmatrix} = \begin{bmatrix} 3 & 0 \\ 0 & 1 \end{bmatrix}$. Check: $PB = \begin{bmatrix} 3 & 1 \\ 3 & -1 \end{bmatrix} = AP$.`,
        ],
        answer: String.raw`$B = \begin{bmatrix} 3 & 0 \\ 0 & 1 \end{bmatrix}$.`,
      },
      {
        id: 'ch6-t5-try-04',
        difficulty: 'İleri',
        prompt: String.raw`For any $k, m \in \mathbb{R}$, prove that $A = \begin{bmatrix} 0 & 0 & 0 \\ k & 0 & 0 \\ 0 & m & 0 \end{bmatrix}$ satisfies $A^3 = 0$ by examining the linear transformation it represents (PDF p. 190).`,
        hint: String.raw`Write $T(a, b, c) = A(a, b, c)^T$ and evaluate $T^3 = T \circ T \circ T$.`,
        steps: [
          String.raw`In the standard basis, $A$ represents $T(a, b, c) = (0,\; ka,\; mb)$.`,
          String.raw`Apply $T$ a second time: $T^2(a, b, c) = T(0,\; ka,\; mb) = (0,\; 0,\; kma)$.`,
          String.raw`Apply $T$ a third time: $T^3(a, b, c) = T(0,\; 0,\; kma) = (0,\; 0,\; 0)$. Since $[T^3] = A^3$ and $T^3 = 0$, we conclude $A^3 = 0$.`,
        ],
        answer: String.raw`Because $T^3(a, b, c) = (0, 0, 0)$, we have $A^3 = 0$.`,
      },
    ],
  },
];
