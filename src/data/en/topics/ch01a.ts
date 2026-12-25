import type { TopicContent } from '../../../types/curriculum';

export const CH01A_TOPICS_EN: TopicContent[] = [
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
        text: String.raw`When we store student exam scores across courses, pixel brightness values of an image, or the coefficients of a linear system, what keeps the data meaningful is not only the numbers themselves, but which row and column each number occupies. A rectangular table that preserves that row-and-column structure is called a matrix. Keeping track of position will let us pack entire systems of equations and geometric transformations into a single algebraic symbol later on.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Matrix and Order',
        body: [
          String.raw`A rectangular array of numbers with $m$ rows and $n$ columns is called a matrix of order (size) $m \times n$. Always read the order with the row count first and the column count second.`,
          String.raw`Matrices are usually denoted by uppercase letters ($A, B, C$), and their entries by lowercase letters with double subscripts ($a_{ij}$: the entry in row $i$, column $j$).`,
        ],
        latex: String.raw`A = [a_{ij}]_{m\times n} = \begin{bmatrix} a_{11} & a_{12} & \cdots & a_{1n} \\ a_{21} & a_{22} & \cdots & a_{2n} \\ \vdots & \vdots & \ddots & \vdots \\ a_{m1} & a_{m2} & \cdots & a_{mn} \end{bmatrix}`,
      },
      {
        type: 'heading',
        text: 'Reading Indices and Position Sensitivity',
      },
      {
        type: 'formula',
        latex: String.raw`P = \begin{bmatrix} 4 & -1 & 6 \\ 0 & 3 & -2 \end{bmatrix}_{2\times 3} \quad \Longrightarrow \quad p_{11} = 4, \; p_{13} = 6, \; p_{21} = 0, \; p_{23} = -2`,
        caption: String.raw`The first subscript names the row and the second names the column: $p_{13}$ sits in row $1$, column $3$ ($6$). Because $P$ has only $2$ rows, $p_{31}$ is undefined.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Equality of Matrices',
        body: [
          String.raw`Two matrices $A = [a_{ij}]$ and $B = [b_{ij}]$ are equal if and only if two requirements hold together: they have the same order ($m \times n$), and every pair of corresponding entries matches ($a_{ij} = b_{ij}$ for all $i \in \{1,\dots,m\}$ and $j \in \{1,\dots,n\}$).`,
          String.raw`For example, $\begin{bmatrix} 1 & 2 \end{bmatrix}$ ($1 \times 2$) and $\begin{bmatrix} 1 \\ 2 \end{bmatrix}$ ($2 \times 1$) hold the same numbers, yet they are not equal because their shapes differ.`,
        ],
      },
      {
        type: 'heading',
        text: 'Basic Matrix Types and Nesting',
      },
      {
        type: 'table',
        headers: ['Matrix Type', 'Defining Condition', 'Short Notation / Example'],
        rows: [
          ['Zero matrix', String.raw`All entries are $0$ ($a_{ij}=0$)`, String.raw`$0_{2\times 2} = \begin{bmatrix}0&0\\0&0\end{bmatrix}$`],
          ['Row matrix', String.raw`Contains only $1$ row ($1 \times n$)`, String.raw`$\begin{bmatrix}4 & -1 & 7\end{bmatrix}$`],
          ['Column matrix', String.raw`Contains only $1$ column ($m \times 1$)`, String.raw`$\begin{bmatrix}2\\-3\\5\end{bmatrix}$`],
          ['Square matrix', String.raw`Equal numbers of rows and columns ($m = n$)`, String.raw`Square matrix of order $n$`],
          ['Upper triangular', String.raw`Square matrix with zeros below the main diagonal ($i > j \Rightarrow a_{ij}=0$)`, String.raw`$\begin{bmatrix}3&-2\\0&5\end{bmatrix}$`],
          ['Lower triangular', String.raw`Square matrix with zeros above the main diagonal ($i < j \Rightarrow a_{ij}=0$)`, String.raw`$\begin{bmatrix}4&0\\7&-1\end{bmatrix}$`],
          ['Diagonal matrix', String.raw`Zeros everywhere off the main diagonal ($i \ne j \Rightarrow a_{ij}=0$)`, String.raw`$\begin{bmatrix}2&0&0\\0&-5&0\\0&0&6\end{bmatrix}$`],
          ['Scalar matrix', String.raw`Diagonal matrix with all diagonal entries equal to a constant $c$`, String.raw`$c I_n$`],
          [String.raw`Identity matrix ($I_n$)`, String.raw`Square matrix with $1$s on the main diagonal and $0$s elsewhere`, String.raw`$I_2 = \begin{bmatrix}1&0\\0&1\end{bmatrix}$`],
        ],
        caption: String.raw`Nesting chain: Because a diagonal matrix has zeros both below and above the main diagonal, every diagonal matrix is both upper and lower triangular. A scalar matrix is the equal-diagonal special case, and the identity matrix corresponds to $c = 1$. A single-entry array $[7]$ is also a valid $1 \times 1$ matrix.`,
      },
      {
        type: 'paragraph',
        text: String.raw`Rather than memorizing the triangular index conditions blindly, compare $i$ and $j$ directly. On the main diagonal, $i = j$. Stepping downward increases the row index $i$, so every position below the diagonal satisfies $i > j$. Stepping rightward increases the column index $j$, so every position above the diagonal satisfies $i < j$. Thus an upper triangular matrix ($i > j \Rightarrow a_{ij} = 0$) is named after the upper region where nonzero entries are allowed to live, not the zeroed region below it.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Main Diagonal and Trace',
        body: [
          String.raw`In an $n \times n$ square matrix, the entries $a_{11}, a_{22}, \dots, a_{nn}$ running from top-left to bottom-right form the main diagonal. For that line to start at the top-left corner and land squarely on the bottom-right corner, the row and column counts must match—which is why trace is defined only for square matrices.`,
        ],
        latex: String.raw`\operatorname{tr}(A) = a_{11} + a_{22} + \cdots + a_{nn} = \sum_{i=1}^{n} a_{ii}`,
      },
      {
        type: 'formula',
        latex: String.raw`Q = \begin{bmatrix} 2 & 5 \\ -3 & 4 \end{bmatrix} \implies \operatorname{tr}(Q) = 2 + 4 = 6, \qquad \operatorname{tr}(I_n) = \underbrace{1 + \cdots + 1}_{n\text{ times}} = n`,
        caption: String.raw`Off-diagonal entries ($5$ and $-3$) do not enter the trace. By contrast, $R = \begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \end{bmatrix}$ ($2 \times 3$) is not square, so $\operatorname{tr}(R)$ is undefined.`,
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Source Notes Notation (PDF p. 4)',
        body: [
          String.raw`Page 4 of the Turkish source notes writes trace without parentheses ("İzA"). Here we follow standard notation: $\operatorname{tr}(A)$ in English and $\text{iz}(A)$ in Turkish. Also remember that triangular matrices are allowed to carry zeros on the main diagonal; the mandatory zeros lie strictly off the diagonal.`,
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Common Pitfalls',
        body: [
          String.raw`Swapping row and column order: a $3 \times 2$ matrix has $3$ rows and $2$ columns; putting columns first causes immediate dimension errors.`,
          String.raw`Confusing subscripts: $a_{12}$ and $a_{21}$ point to distinct positions; index order only stops mattering on the diagonal ($a_{11}, a_{22}$).`,
          String.raw`Taking the trace of a rectangular matrix or forbidding zeros on the diagonal: non-square matrices have no trace, and the zero matrix $0_{n\times n}$ is simultaneously upper triangular, lower triangular, diagonal, and scalar ($c = 0$).`,
        ],
      },
      {
        type: 'list',
        items: [
          String.raw`**Order check:** Count rows first, then columns, and write $m \times n$.`,
          String.raw`**Index reading:** For $a_{ij}$, move to row $i$ horizontally and column $j$ vertically.`,
          String.raw`**Type screening:** If the matrix is not square, rule out triangular, diagonal, scalar, identity, and trace right away.`,
          String.raw`**Equality check:** Verify identical sizes first, then confirm $a_{ij} = b_{ij}$ in every single slot.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch1-t1-ex-01',
        title: 'Finding Unknowns from Matrix Equality',
        problem: String.raw`$$A = \begin{bmatrix} x + 2 & 3y - 1 \\ 4 & z^2 \end{bmatrix}, \quad B = \begin{bmatrix} 7 & 8 \\ 4 & 9 \end{bmatrix}$$ If $A = B$, find $x, y$, and $z$.`,
        steps: [
          String.raw`By the definition of matrix equality, both matrices share the same order ($2 \times 2$), so every corresponding pair of entries ($a_{ij} = b_{ij}$) must match.`,
          String.raw`From position $(1,1)$: $x + 2 = 7 \Rightarrow x = 7 - 2 = 5$.`,
          String.raw`From position $(1,2)$: $3y - 1 = 8 \Rightarrow 3y = 8 + 1 = 9 \Rightarrow y = \frac{9}{3} = 3$.`,
          String.raw`From position $(2,2)$: $z^2 = 9$. Because both $3^2 = 9$ and $(-3)^2 = 9$, there are two real roots: $z = 3$ or $z = -3$.`,
          String.raw`Check position $(2,1)$: $a_{21} = 4 = b_{21}$ already holds.`,
        ],
        finalAnswer: String.raw`$x = 5$, $y = 3$, $z = \pm 3$.`,
      },
      {
        id: 'ch1-t1-ex-02',
        title: 'Identifying Matrix Type and Trace',
        problem: String.raw`$$M = \begin{bmatrix} 5 & -2 & 8 \\ 0 & -1 & 4 \\ 0 & 0 & 3 \end{bmatrix}$$ Find the order, type, and trace of $M$.`,
        steps: [
          String.raw`The row count ($3$) equals the column count ($3$), so the order is $3 \times 3$ and $M$ is a square matrix.`,
          String.raw`Check every entry below the main diagonal ($i > j$): $m_{21} = 0$, $m_{31} = 0$, $m_{32} = 0$. Since all entries below the diagonal vanish, $M$ is upper triangular.`,
          String.raw`Because nonzero entries appear above the diagonal (for example, $m_{12} = -2 \ne 0$), $M$ is neither lower triangular nor diagonal.`,
          String.raw`Since $M$ is square, its trace is defined: $\operatorname{tr}(M) = m_{11} + m_{22} + m_{33} = 5 + (-1) + 3 = 4 + 3 = 7$.`,
        ],
        finalAnswer: String.raw`$3 \times 3$ upper triangular matrix and $\operatorname{tr}(M) = 7$.`,
      },
      {
        id: 'ch1-t1-ex-03',
        title: 'Building a Matrix from a Piecewise Rule',
        problem: String.raw`Write out the $3 \times 3$ matrix $C = [c_{ij}]$ defined by $$c_{ij} = \begin{cases} i + j, & i < j \\ 2i, & i = j \\ 0, & i > j \end{cases}$$ and determine its type and trace.`,
        steps: [
          String.raw`For each pair $(i,j)$, compare $i$ and $j$ first to select the matching branch.`,
          String.raw`Row $1$ ($i=1$): $c_{11} = 2(1) = 2$ ($i=j$), $c_{12} = 1 + 2 = 3$ ($i<j$), $c_{13} = 1 + 3 = 4$ ($i<j$).`,
          String.raw`Row $2$ ($i=2$): $c_{21} = 0$ ($i>j$), $c_{22} = 2(2) = 4$ ($i=j$), $c_{23} = 2 + 3 = 5$ ($i<j$).`,
          String.raw`Row $3$ ($i=3$): $c_{31} = 0$ ($i>j$), $c_{32} = 0$ ($i>j$), $c_{33} = 2(3) = 6$ ($i=j$).`,
          String.raw`Every entry below the main diagonal ($i>j$) is zero while nonzero entries appear above it, so $C$ is upper triangular. Its trace is $\operatorname{tr}(C) = 2 + 4 + 6 = 12$.`,
        ],
        finalAnswer: String.raw`$C = \begin{bmatrix} 2 & 3 & 4 \\ 0 & 4 & 5 \\ 0 & 0 & 6 \end{bmatrix}$, upper triangular matrix, and $\operatorname{tr}(C) = 12$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch1-t1-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$$K = \begin{bmatrix} a - 3 & 0 & 0 \\ 0 & 2b + 1 & 0 \\ 0 & 0 & 7 \end{bmatrix}$$ What must $a$ and $b$ be for $K$ to be a scalar matrix? What is $\operatorname{tr}(K)$?`,
        hint: String.raw`In a scalar matrix, every entry on the main diagonal must equal the same constant.`,
        steps: [
          String.raw`All off-diagonal entries are already $0$, so $K$ is a diagonal matrix.`,
          String.raw`By definition, a scalar matrix requires all main diagonal entries to match: $a - 3 = 2b + 1 = 7$.`,
          String.raw`Set each expression equal to $7$: $a - 3 = 7 \Rightarrow a = 7 + 3 = 10$ and $2b + 1 = 7 \Rightarrow 2b = 6 \Rightarrow b = 3$.`,
          String.raw`Thus $K = 7I_3$ and $\operatorname{tr}(K) = 7 + 7 + 7 = 21$.`,
        ],
        answer: String.raw`$a = 10$, $b = 3$, and $\operatorname{tr}(K) = 21$.`,
      },
      {
        id: 'ch1-t1-try-02',
        difficulty: 'Orta',
        prompt: String.raw`Write out the $2 \times 3$ matrix $A$ whose entries are defined by $a_{ij} = 2i - j^2$.`,
        hint: String.raw`Let $i \in \{1, 2\}$ denote the row index and $j \in \{1, 2, 3\}$ the column index.`,
        steps: [
          String.raw`For a $2 \times 3$ matrix, substitute each pair $i \in \{1, 2\}$ and $j \in \{1, 2, 3\}$ into $a_{ij} = 2i - j^2$.`,
          String.raw`Row $1$ ($i=1$): $a_{11} = 2(1) - 1^2 = 2 - 1 = 1$, $a_{12} = 2(1) - 2^2 = 2 - 4 = -2$, $a_{13} = 2(1) - 3^2 = 2 - 9 = -7$.`,
          String.raw`Row $2$ ($i=2$): $a_{21} = 2(2) - 1^2 = 4 - 1 = 3$, $a_{22} = 2(2) - 2^2 = 4 - 4 = 0$, $a_{23} = 2(2) - 3^2 = 4 - 9 = -5$.`,
          String.raw`Place each computed value into its corresponding $(i,j)$ position to write $A$.`,
        ],
        answer: String.raw`$A = \begin{bmatrix} 1 & -2 & -7 \\ 3 & 0 & -5 \end{bmatrix}$.`,
      },
      {
        id: 'ch1-t1-try-03',
        difficulty: 'Orta',
        prompt: String.raw`$$D = \begin{bmatrix} 4 & p - 2 & 0 \\ 0 & 0 & r^2 - 4 \\ q + 1 & 0 & -5 \end{bmatrix}$$ Find all real values of $p, q, r$ for which $D$ is both upper triangular and lower triangular. What is $\operatorname{tr}(D)$?`,
        hint: String.raw`A matrix that is both upper and lower triangular has zeros in every off-diagonal position ($i \ne j$).`,
        steps: [
          String.raw`Being simultaneously upper triangular ($i>j \Rightarrow d_{ij}=0$) and lower triangular ($i<j \Rightarrow d_{ij}=0$) forces $D$ to be a diagonal matrix.`,
          String.raw`Set every unknown off-diagonal entry to zero: $d_{12} = p - 2 = 0 \Rightarrow p = 2$, $d_{23} = r^2 - 4 = 0 \Rightarrow r^2 = 4 \Rightarrow r = \pm 2$, $d_{31} = q + 1 = 0 \Rightarrow q = -1$.`,
          String.raw`Having $d_{22} = 0$ on the diagonal does not violate the diagonal definition. Its trace is $\operatorname{tr}(D) = 4 + 0 + (-5) = -1$.`,
        ],
        answer: String.raw`$p = 2$, $q = -1$, $r = \pm 2$, and $\operatorname{tr}(D) = -1$.`,
      },
      {
        id: 'ch1-t1-try-04',
        difficulty: 'İleri',
        prompt: String.raw`$$A = \begin{bmatrix} x + y & 2x - z \\ 3 & y + z \end{bmatrix}, \quad B = \begin{bmatrix} 5 & 1 \\ 3 & 7 \end{bmatrix}$$ Find $x, y, z$ and $\operatorname{tr}(A)$ such that $A = B$.`,
        hint: String.raw`Solve the first and third equations for $x$ and $z$ in terms of $y$, then substitute into the second equation.`,
        steps: [
          String.raw`Equating corresponding entries gives three linear equations: $x + y = 5$ from $(1,1)$, $2x - z = 1$ from $(1,2)$, and $y + z = 7$ from $(2,2)$ (while $3 = 3$ at $(2,1)$ already holds).`,
          String.raw`Write $x = 5 - y$ from the first equation and $z = 7 - y$ from the third, then substitute into the second: $2(5 - y) - (7 - y) = 1$.`,
          String.raw`Expand and simplify: $10 - 2y - 7 + y = 1 \Rightarrow 3 - y = 1 \Rightarrow y = 2$.`,
          String.raw`Back-substitute: $x = 5 - 2 = 3$ and $z = 7 - 2 = 5$. Check: $2(3) - 5 = 1$ and $2 + 5 = 7$.`,
          String.raw`Trace: $\operatorname{tr}(A) = (x+y) + (y+z) = 5 + 7 = 12$.`,
        ],
        answer: String.raw`$x = 3$, $y = 2$, $z = 5$, and $\operatorname{tr}(A) = 12$.`,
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
        text: String.raw`Suppose you want to merge January and February sales tables for a store: you add each product's (row) sales at each branch (column) to the matching cell in the other table. If one table had an extra row or column, cells would be left without partners. That exact one-to-one pairing requirement is why matrix addition and subtraction are defined only for matrices of the same order.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Addition, Subtraction, and Scalar Multiplication',
        body: [
          String.raw`Let $A = [a_{ij}]$ and $B = [b_{ij}]$ be matrices of the same order $m \times n$, and let $\lambda \in \mathbb{R}$ be a scalar (real number). Each operation acts entry by entry and preserves the $m \times n$ order. Scalar multiplication requires no shape match and applies to every matrix.`,
        ],
        latex: String.raw`\begin{aligned}
\text{Addition:} &\quad A + B = [a_{ij} + b_{ij}] \\
\text{Subtraction:} &\quad A - B = [a_{ij} - b_{ij}] \\
\text{Scalar multiplication:} &\quad \lambda A = [\lambda a_{ij}]
\end{aligned}`,
      },
      {
        type: 'paragraph',
        text: String.raw`Think of scalar multiplication as uniform scaling of the entire table. Thus $2A$ doubles every entry, $0 \cdot A$ zeroes out every slot to produce the zero matrix $0_{m \times n}$, and $(-1)A = -A$ flips every sign to yield the additive inverse (negative) of $A$. With that notation, $A + (-A) = 0_{m \times n}$ holds, and subtraction is simply $A - B = A + (-B)$.`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{bmatrix} 1 & 3 \\ -2 & 4 \end{bmatrix} + 2\begin{bmatrix} 5 & -1 \\ 2 & 0 \end{bmatrix} = \begin{bmatrix} 1 & 3 \\ -2 & 4 \end{bmatrix} + \begin{bmatrix} 10 & -2 \\ 4 & 0 \end{bmatrix} = \begin{bmatrix} 11 & 1 \\ 2 & 4 \end{bmatrix}`,
        caption: String.raw`Order of operations: distribute the scalar across every entry first, then add matching slots.`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Fundamental Algebraic Laws',
        body: [
          String.raw`For matrices $A, B, C$ of the same order $m \times n$ and scalars $r, s \in \mathbb{R}$, the eight laws below hold (with $0$ denoting the $m \times n$ zero matrix):`,
        ],
        latex: String.raw`\begin{aligned}
1.\ & A + 0 = 0 + A = A \quad \text{(additive identity)} \\
2.\ & A + B = B + A \quad \text{(commutativity)} \\
3.\ & (A + B) + C = A + (B + C) \quad \text{(associativity)} \\
4.\ & A + (-A) = 0 \quad \text{(additive inverse)} \\
5.\ & r(A + B) = rA + rB \quad \text{(distributivity over matrix sum)} \\
6.\ & (r + s)A = rA + sA \quad \text{(distributivity over scalar sum)} \\
7.\ & (rs)A = r(sA) \quad \text{(scalar associativity)} \\
8.\ & 1 \cdot A = A \quad \text{(unit scalar)}
\end{aligned}`,
      },
      {
        type: 'paragraph',
        text: String.raw`None of these laws are arbitrary axioms to memorize; every single one is inherited slot by slot from the ordinary rules of real numbers. For commutativity, check entry $(i,j)$: $(A+B)_{ij} = a_{ij} + b_{ij} = b_{ij} + a_{ij} = (B+A)_{ij}$. For distributivity, $(r(A+B))_{ij} = r(a_{ij} + b_{ij}) = ra_{ij} + rb_{ij} = (rA + rB)_{ij}$. The remaining six laws follow by the exact same entrywise argument.`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Linearity of the Trace',
        body: [
          String.raw`For square matrices $A, B$ of the same order $n \times n$ and any scalar $\lambda \in \mathbb{R}$, trace splits across addition and pulls out scalars. Since $(A+B)_{ii} = a_{ii} + b_{ii}$ and $(\lambda A)_{ii} = \lambda a_{ii}$, we can break up the summation directly:`,
        ],
        latex: String.raw`\operatorname{tr}(A + B) = \sum_{i=1}^{n}(a_{ii} + b_{ii}) = \operatorname{tr}(A) + \operatorname{tr}(B), \qquad \operatorname{tr}(\lambda A) = \sum_{i=1}^{n}\lambda a_{ii} = \lambda\,\operatorname{tr}(A)`,
      },
      {
        type: 'heading',
        text: 'Solving Linear Matrix Equations',
      },
      {
        type: 'paragraph',
        text: String.raw`Because those eight algebraic laws match ordinary arithmetic, an equation like $2X + A = B$ is solved by the same moves: add $-A$ to both sides ($2X + A + (-A) = B + (-A)$), simplify via the additive identity to $2X = B - A$, and scale both sides by $\frac{1}{2}$ to isolate $X = \frac{1}{2}(B - A)$. Systems in two unknown matrices $X, Y$ can likewise be solved by elimination.`,
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Source Notes Correction (PDF p. 7)',
        body: [
          String.raw`On page 7 of the Turkish source notes, the second bullet accidentally duplicates the commutativity formula ($A+B=B+AA+B=B+A$), and the fourth bullet writes closure ("there exists $C$ such that $A+B=C$") without listing the additive inverse $A+(-A)=0$. The rule block above presents the complete, corrected list of eight properties.`,
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Common Pitfalls',
        body: [
          String.raw`Adding mismatched orders: a $2 \times 3$ matrix and a $3 \times 2$ matrix cannot be added or subtracted.`,
          String.raw`Dropping a minus sign: $-(A - B) = -A + B$; distribute the negative sign to every entry, not just the first.`,
          String.raw`Partial scaling: when computing $\lambda A$, multiply every entry by $\lambda$—not merely one row or the main diagonal.`,
        ],
      },
      {
        type: 'list',
        items: [
          String.raw`**Match shapes first:** Confirm every matrix being added or subtracted shares the exact same order.`,
          String.raw`**Simplify symbolically:** Reduce expressions like $-2(A-3B)+4A$ to $2A+6B$ before plugging in numbers.`,
          String.raw`**Watch double negatives:** Double-check entries like $6 - (-2)$ whenever subtracting a negative term.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch1-t2-ex-01',
        title: 'Computing a Linear Combination',
        problem: String.raw`$$A = \begin{bmatrix} 2 & -1 & 3 \\ 0 & 4 & -2 \end{bmatrix}, \quad B = \begin{bmatrix} -1 & 5 & 1 \\ 3 & -2 & 6 \end{bmatrix}$$ Evaluate $3A - 2B$.`,
        steps: [
          String.raw`Both matrices are $2 \times 3$, so $3A - 2B$ is defined and produces a $2 \times 3$ matrix. Apply scalar multiplication first.`,
          String.raw`$3A = \begin{bmatrix} 3(2) & 3(-1) & 3(3) \\ 3(0) & 3(4) & 3(-2) \end{bmatrix} = \begin{bmatrix} 6 & -3 & 9 \\ 0 & 12 & -6 \end{bmatrix}$.`,
          String.raw`$2B = \begin{bmatrix} 2(-1) & 2(5) & 2(1) \\ 2(3) & 2(-2) & 2(6) \end{bmatrix} = \begin{bmatrix} -2 & 10 & 2 \\ 6 & -4 & 12 \end{bmatrix}$.`,
          String.raw`Subtract matching entries. Row $1$: $6 - (-2) = 8$, $-3 - 10 = -13$, $9 - 2 = 7$. Row $2$: $0 - 6 = -6$, $12 - (-4) = 16$, $-6 - 12 = -18$.`,
        ],
        finalAnswer: String.raw`$3A - 2B = \begin{bmatrix} 8 & -13 & 7 \\ -6 & 16 & -18 \end{bmatrix}$.`,
      },
      {
        id: 'ch1-t2-ex-02',
        title: 'Matrix Equation with Unknowns on Both Sides',
        problem: String.raw`$$A = \begin{bmatrix} 4 & -2 \\ 6 & 0 \end{bmatrix}, \quad B = \begin{bmatrix} 1 & 5 \\ -1 & 2 \end{bmatrix}$$ Solve $3X - A = X + 2B$ for $X$.`,
        steps: [
          String.raw`Isolate $X$ symbolically first: add $-X$ and $A$ to both sides to get $3X - X = A + 2B \Rightarrow 2X = A + 2B$.`,
          String.raw`$2B = \begin{bmatrix} 2(1) & 2(5) \\ 2(-1) & 2(2) \end{bmatrix} = \begin{bmatrix} 2 & 10 \\ -2 & 4 \end{bmatrix}$.`,
          String.raw`$A + 2B = \begin{bmatrix} 4+2 & -2+10 \\ 6+(-2) & 0+4 \end{bmatrix} = \begin{bmatrix} 6 & 8 \\ 4 & 4 \end{bmatrix}$.`,
          String.raw`Scale both sides by $\frac{1}{2}$: $X = \frac{1}{2}\begin{bmatrix} 6 & 8 \\ 4 & 4 \end{bmatrix} = \begin{bmatrix} 3 & 4 \\ 2 & 2 \end{bmatrix}$.`,
          String.raw`Verification: LHS $3X - A = \begin{bmatrix} 9 & 12 \\ 6 & 6 \end{bmatrix} - \begin{bmatrix} 4 & -2 \\ 6 & 0 \end{bmatrix} = \begin{bmatrix} 5 & 14 \\ 0 & 6 \end{bmatrix}$ matches RHS $X + 2B = \begin{bmatrix} 3 & 4 \\ 2 & 2 \end{bmatrix} + \begin{bmatrix} 2 & 10 \\ -2 & 4 \end{bmatrix} = \begin{bmatrix} 5 & 14 \\ 0 & 6 \end{bmatrix}$.`,
        ],
        finalAnswer: String.raw`$X = \begin{bmatrix} 3 & 4 \\ 2 & 2 \end{bmatrix}$.`,
      },
      {
        id: 'ch1-t2-ex-03',
        title: 'Solving a System of Two Matrix Equations',
        problem: String.raw`$$X + Y = \begin{bmatrix} 5 & -1 \\ 2 & 8 \end{bmatrix}, \quad X - Y = \begin{bmatrix} 1 & 7 \\ -4 & 2 \end{bmatrix}$$ Find the matrices $X$ and $Y$.`,
        steps: [
          String.raw`Add the two equations to cancel $Y$ and $-Y$: $2X = \begin{bmatrix} 5+1 & -1+7 \\ 2+(-4) & 8+2 \end{bmatrix} = \begin{bmatrix} 6 & 6 \\ -2 & 10 \end{bmatrix}$.`,
          String.raw`Multiply by $\frac{1}{2}$: $X = \begin{bmatrix} 3 & 3 \\ -1 & 5 \end{bmatrix}$.`,
          String.raw`Subtract the second equation from the first to cancel $X$: $2Y = \begin{bmatrix} 5-1 & -1-7 \\ 2-(-4) & 8-2 \end{bmatrix} = \begin{bmatrix} 4 & -8 \\ 6 & 6 \end{bmatrix}$.`,
          String.raw`Multiply by $\frac{1}{2}$: $Y = \begin{bmatrix} 2 & -4 \\ 3 & 3 \end{bmatrix}$.`,
          String.raw`Verification: $X + Y = \begin{bmatrix} 5 & -1 \\ 2 & 8 \end{bmatrix}$ and $X - Y = \begin{bmatrix} 1 & 7 \\ -4 & 2 \end{bmatrix}$ both hold.`,
        ],
        finalAnswer: String.raw`$X = \begin{bmatrix} 3 & 3 \\ -1 & 5 \end{bmatrix}$ and $Y = \begin{bmatrix} 2 & -4 \\ 3 & 3 \end{bmatrix}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch1-t2-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Solve $$2X + \begin{bmatrix} 4 & -2 \\ 6 & 0 \end{bmatrix} = \begin{bmatrix} 10 & 4 \\ -2 & 8 \end{bmatrix}$$ for $X$.`,
        hint: String.raw`Subtract the known matrix from the right-hand side, then scale by $\frac{1}{2}$.`,
        steps: [
          String.raw`Subtract the known matrix from both sides to isolate $2X$.`,
          String.raw`$2X = \begin{bmatrix} 10 - 4 & 4 - (-2) \\ -2 - 6 & 8 - 0 \end{bmatrix} = \begin{bmatrix} 6 & 6 \\ -8 & 8 \end{bmatrix}$.`,
          String.raw`Divide every entry by $2$: $X = \begin{bmatrix} 6/2 & 6/2 \\ -8/2 & 8/2 \end{bmatrix} = \begin{bmatrix} 3 & 3 \\ -4 & 4 \end{bmatrix}$.`,
        ],
        answer: String.raw`$X = \begin{bmatrix} 3 & 3 \\ -4 & 4 \end{bmatrix}$.`,
      },
      {
        id: 'ch1-t2-try-02',
        difficulty: 'Temel',
        prompt: String.raw`Given $$A = \begin{bmatrix} 1 & -2 \\ 3 & 0 \end{bmatrix}, \quad B = \begin{bmatrix} -2 & 4 \\ 1 & 5 \end{bmatrix}$$ simplify $-2(A - 3B) + 4A - 5B$ algebraically first, then evaluate it.`,
        hint: String.raw`Distribute $-2$ and combine like matrix terms ($A$ terms and $B$ terms).`,
        steps: [
          String.raw`By distributivity, $-2(A - 3B) = -2A + 6B$.`,
          String.raw`Combine like terms: $(-2A + 4A) + (6B - 5B) = 2A + B$.`,
          String.raw`Compute $2A = \begin{bmatrix} 2 & -4 \\ 6 & 0 \end{bmatrix}$.`,
          String.raw`Add $B$: $2A + B = \begin{bmatrix} 2+(-2) & -4+4 \\ 6+1 & 0+5 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 7 & 5 \end{bmatrix}$.`,
        ],
        answer: String.raw`$2A + B = \begin{bmatrix} 0 & 0 \\ 7 & 5 \end{bmatrix}$.`,
      },
      {
        id: 'ch1-t2-try-03',
        difficulty: 'Orta',
        prompt: String.raw`Solve the system $$2X + Y = \begin{bmatrix} 7 & -3 \\ 4 & 1 \end{bmatrix}, \quad X - Y = \begin{bmatrix} 2 & 6 \\ 5 & -4 \end{bmatrix}$$ for $X$ and $Y$.`,
        hint: String.raw`Adding the two equations directly eliminates $Y$.`,
        steps: [
          String.raw`Add the equations slot by slot: $3X = \begin{bmatrix} 7+2 & -3+6 \\ 4+5 & 1+(-4) \end{bmatrix} = \begin{bmatrix} 9 & 3 \\ 9 & -3 \end{bmatrix}$.`,
          String.raw`Scale by $\frac{1}{3}$: $X = \begin{bmatrix} 3 & 1 \\ 3 & -1 \end{bmatrix}$.`,
          String.raw`From the second equation, $Y = X - \begin{bmatrix} 2 & 6 \\ 5 & -4 \end{bmatrix} = \begin{bmatrix} 3-2 & 1-6 \\ 3-5 & -1-(-4) \end{bmatrix} = \begin{bmatrix} 1 & -5 \\ -2 & 3 \end{bmatrix}$.`,
          String.raw`Check: $2X + Y = \begin{bmatrix} 6+1 & 2+(-5) \\ 6+(-2) & -2+3 \end{bmatrix} = \begin{bmatrix} 7 & -3 \\ 4 & 1 \end{bmatrix}$.`,
        ],
        answer: String.raw`$X = \begin{bmatrix} 3 & 1 \\ 3 & -1 \end{bmatrix}$ and $Y = \begin{bmatrix} 1 & -5 \\ -2 & 3 \end{bmatrix}$.`,
      },
      {
        id: 'ch1-t2-try-04',
        difficulty: 'İleri',
        prompt: String.raw`Let $A$ and $B$ be $3 \times 3$ matrices with $\operatorname{tr}(A) = 4$ and $\operatorname{tr}(B) = -2$. Find the real scalar $k$ such that $\operatorname{tr}(kA - 3B + 2I_3) = 20$.`,
        hint: String.raw`Apply linearity of the trace and remember to compute $\operatorname{tr}(I_3)$.`,
        steps: [
          String.raw`Use linearity of trace: $\operatorname{tr}(kA - 3B + 2I_3) = k\,\operatorname{tr}(A) - 3\,\operatorname{tr}(B) + 2\,\operatorname{tr}(I_3)$.`,
          String.raw`Because $I_3$ has three $1$s on its main diagonal, $\operatorname{tr}(I_3) = 3$.`,
          String.raw`Substitute the given values: $4k - 3(-2) + 2(3) = 20 \Rightarrow 4k + 6 + 6 = 20 \Rightarrow 4k + 12 = 20$.`,
          String.raw`Solve for $k$: $4k = 8 \Rightarrow k = 2$.`,
        ],
        answer: String.raw`$k = 2$.`,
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
        text: String.raw`If you picture a matrix's main diagonal as a hinge and flip the grid over that crease, row $1$ becomes column $1$ and row $2$ becomes column $2$. A rectangular table tips onto its side, turning size $m \times n$ into $n \times m$. This operation of swapping the roles of rows and columns is called taking the transpose.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Transpose Matrix',
        body: [
          String.raw`Let $A = [a_{ij}]$ be an $m \times n$ matrix. The $n \times m$ matrix obtained by writing the rows of $A$ as columns (and columns as rows) is called the transpose of $A$, denoted $A^T$. In index notation, $(A^T)_{ij} = a_{ji}$.`,
        ],
      },
      {
        type: 'formula',
        latex: String.raw`A = \begin{bmatrix} 2 & 5 & -1 \\ 0 & 3 & 4 \end{bmatrix}_{2\times 3} \quad \Longrightarrow \quad A^T = \begin{bmatrix} 2 & 0 \\ 5 & 3 \\ -1 & 4 \end{bmatrix}_{3\times 2}`,
        caption: String.raw`Row $1$ $(2, 5, -1)$ becomes column $1$, and row $2$ $(0, 3, 4)$ becomes column $2$. Diagonal entries $a_{11} = 2$ and $a_{22} = 3$ stay put.`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Properties of the Transpose',
        body: [
          String.raw`For matrices $A, B$ of compatible orders and any scalar $\lambda \in \mathbb{R}$, the following identities hold:`,
        ],
        latex: String.raw`\begin{aligned}
1.\ & (A^T)^T = A \quad \text{(double transpose)} \\
2.\ & (A + B)^T = A^T + B^T \quad \text{(transpose of a sum)} \\
3.\ & (\lambda A)^T = \lambda A^T \quad \text{(scalar multiple)} \\
4.\ & (AB)^T = B^T A^T \quad \text{(transpose of a product — order reverses)}
\end{aligned}`,
      },
      {
        type: 'paragraph',
        text: String.raw`We can see why the fourth rule must reverse order even before doing full matrix multiplication in Section 1.4. Suppose $A$ is $2 \times 3$ and $B$ is $3 \times 4$. Then $AB$ is $2 \times 4$, so $(AB)^T$ must be $4 \times 2$. Keeping the original order and writing $A^T B^T$ produces $(3 \times 2)(4 \times 3)$, which is undefined; only $B^T A^T$ matches dimensions as $(4 \times 3)(3 \times 2) = 4 \times 2$.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Symmetric and Skew-Symmetric Matrices',
        body: [
          String.raw`Comparing a matrix directly against its transpose requires both to have the exact same order ($m \times n = n \times m \Rightarrow m = n$). Consequently, symmetry and skew-symmetry are defined only for square matrices:`,
          String.raw`If $A^T = A$ (i.e., $a_{ji} = a_{ij}$ for all $i, j$), $A$ is called symmetric: its entries mirror each other across the main diagonal.`,
          String.raw`If $A^T = -A$ (i.e., $a_{ji} = -a_{ij}$ for all $i, j$), $A$ is called skew-symmetric (antisymmetric): mirror entries are exact opposites.`,
        ],
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Why Every Diagonal Entry of a Skew-Symmetric Matrix Must Be Zero',
        body: [
          String.raw`In a skew-symmetric matrix $A$, the condition $A^T = -A$ translates entry by entry into $a_{ji} = -a_{ij}$ for every pair $(i, j)$. To inspect the main diagonal, set $j = i$:`,
          String.raw`As an immediate consequence, every skew-symmetric matrix has zero trace: $\operatorname{tr}(A) = \sum_{i=1}^{n} a_{ii} = 0$.`,
        ],
        latex: String.raw`a_{ii} = -a_{ii} \implies a_{ii} + a_{ii} = 0 \implies 2a_{ii} = 0 \implies a_{ii} = 0 \quad (\forall i = 1, \dots, n)`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Source PDF Correction Note (p. 9)',
        body: [
          String.raw`On page 9 of the source notes, the skew-symmetric matrix example prints $b_{11} = 1$. Since $B^T = -B$ forces $b_{11} = -b_{11} \implies b_{11} = 0$, that entry is a typographical error. The corrected matrix is:`,
        ],
        latex: String.raw`B = \begin{bmatrix} 0 & 3 & 2 \\ -3 & 0 & -3 \\ -2 & 3 & 0 \end{bmatrix}`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Symmetric and Skew-Symmetric Decomposition',
        body: [
          String.raw`Every $n \times n$ square matrix $A$ decomposes uniquely into the sum of a symmetric matrix $S$ and a skew-symmetric matrix $K$:`,
        ],
        latex: String.raw`A = S + K, \qquad S = \frac{1}{2}(A + A^T), \qquad K = \frac{1}{2}(A - A^T)`,
      },
      {
        type: 'paragraph',
        text: String.raw`We can derive this formula directly rather than taking it on faith. Suppose $A = S + K$ for some symmetric $S$ ($S^T = S$) and skew-symmetric $K$ ($K^T = -K$). Taking the transpose of both sides yields $A^T = (S + K)^T = S^T + K^T = S - K$. Adding $A = S + K$ and $A^T = S - K$ eliminates $K$ to give $A + A^T = 2S$, hence $S = \frac{1}{2}(A + A^T)$. Subtracting the second equation from the first eliminates $S$ to give $A - A^T = 2K$, hence $K = \frac{1}{2}(A - A^T)$. Conversely, with these two formulas we confirm $S^T = \frac{1}{2}(A^T + (A^T)^T) = \frac{1}{2}(A^T + A) = S$, $K^T = \frac{1}{2}(A^T - (A^T)^T) = \frac{1}{2}(A^T - A) = -K$, and $S + K = \frac{1}{2}(2A) = A$. Because any valid pair $(S, K)$ is forced to equal those exact two expressions, the decomposition both exists and is unique.`,
      },
      {
        type: 'formula',
        latex: String.raw`\operatorname{tr}(A^T) = \operatorname{tr}(A), \qquad \operatorname{tr}(A) = \operatorname{tr}(S) + \underbrace{\operatorname{tr}(K)}_{0} = \operatorname{tr}(S)`,
        caption: String.raw`Because transposing leaves every diagonal entry fixed, trace is unchanged. Therefore the entire trace of $A$ lives inside its symmetric part $S$.`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Common Pitfalls',
        body: [
          String.raw`Testing non-square matrices for symmetry: a $2 \times 3$ matrix has a $3 \times 2$ transpose, so it can never be symmetric or skew-symmetric.`,
          String.raw`Overlooking the diagonal: opposite off-diagonal pairs are not enough for skew-symmetry—even a single nonzero diagonal entry disqualifies the matrix.`,
          String.raw`Forgetting to reverse products: expanding $(AB)^T$ as $A^T B^T$ is wrong; the correct rule is $B^T A^T$.`,
        ],
      },
      {
        type: 'list',
        items: [
          String.raw`**Symmetric check:** Is it square? Does every mirror pair satisfy $a_{ij} = a_{ji}$?`,
          String.raw`**Skew-symmetric check:** Is it square? Is every diagonal entry $0$? Does every mirror pair satisfy $a_{ij} = -a_{ji}$?`,
          String.raw`**Decomposition check:** Verify $S^T = S$, $K^T = -K$, and $S + K = A$.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch1-t3-ex-01',
        title: 'Decomposing a 2×2 Matrix into Symmetric and Skew-Symmetric Parts',
        problem: String.raw`$$A = \begin{bmatrix} 4 & 7 \\ 1 & -2 \end{bmatrix}$$ Write $A$ as the sum of a symmetric matrix $S$ and a skew-symmetric matrix $K$.`,
        steps: [
          String.raw`Use $S = \frac{1}{2}(A + A^T)$ and $K = \frac{1}{2}(A - A^T)$. First write rows as columns to get $A^T = \begin{bmatrix} 4 & 1 \\ 7 & -2 \end{bmatrix}$.`,
          String.raw`Symmetric part: $A + A^T = \begin{bmatrix} 4+4 & 7+1 \\ 1+7 & -2+(-2) \end{bmatrix} = \begin{bmatrix} 8 & 8 \\ 8 & -4 \end{bmatrix}$. Dividing by $2$ gives $S = \begin{bmatrix} 4 & 4 \\ 4 & -2 \end{bmatrix}$ ($S^T = S$).`,
          String.raw`Skew-symmetric part: $A - A^T = \begin{bmatrix} 4-4 & 7-1 \\ 1-7 & -2-(-2) \end{bmatrix} = \begin{bmatrix} 0 & 6 \\ -6 & 0 \end{bmatrix}$. Dividing by $2$ gives $K = \begin{bmatrix} 0 & 3 \\ -3 & 0 \end{bmatrix}$ ($K^T = -K$, zero diagonal).`,
          String.raw`Check: $S + K = \begin{bmatrix} 4+0 & 4+3 \\ 4+(-3) & -2+0 \end{bmatrix} = \begin{bmatrix} 4 & 7 \\ 1 & -2 \end{bmatrix} = A$.`,
        ],
        finalAnswer: String.raw`$S = \begin{bmatrix} 4 & 4 \\ 4 & -2 \end{bmatrix}$ and $K = \begin{bmatrix} 0 & 3 \\ -3 & 0 \end{bmatrix}$.`,
      },
      {
        id: 'ch1-t3-ex-02',
        title: '3×3 Decomposition with Fractional Entries',
        problem: String.raw`$$B = \begin{bmatrix} 2 & 4 & -1 \\ 1 & 6 & 3 \\ -3 & 1 & -2 \end{bmatrix}$$ Write $B$ as $S + K$ (symmetric plus skew-symmetric) and verify the traces.`,
        steps: [
          String.raw`Transpose by writing rows as columns: $B^T = \begin{bmatrix} 2 & 1 & -3 \\ 4 & 6 & 1 \\ -1 & 3 & -2 \end{bmatrix}$.`,
          String.raw`$B + B^T = \begin{bmatrix} 2+2 & 4+1 & -1+(-3) \\ 1+4 & 6+6 & 3+1 \\ -3+(-1) & 1+3 & -2+(-2) \end{bmatrix} = \begin{bmatrix} 4 & 5 & -4 \\ 5 & 12 & 4 \\ -4 & 4 & -4 \end{bmatrix}$. Halving gives $S = \begin{bmatrix} 2 & 5/2 & -2 \\ 5/2 & 6 & 2 \\ -2 & 2 & -2 \end{bmatrix}$ ($S^T = S$).`,
          String.raw`$B - B^T = \begin{bmatrix} 2-2 & 4-1 & -1-(-3) \\ 1-4 & 6-6 & 3-1 \\ -3-(-1) & 1-3 & -2-(-2) \end{bmatrix} = \begin{bmatrix} 0 & 3 & 2 \\ -3 & 0 & 2 \\ -2 & -2 & 0 \end{bmatrix}$. Halving gives $K = \begin{bmatrix} 0 & 3/2 & 1 \\ -3/2 & 0 & 1 \\ -1 & -1 & 0 \end{bmatrix}$ ($K^T = -K$).`,
          String.raw`Check sum: at $(1,2)$, $5/2 + 3/2 = 8/2 = 4$; at $(2,1)$, $5/2 - 3/2 = 2/2 = 1$; all other slots also recover $B$. Trace check: $\operatorname{tr}(B) = 2 + 6 - 2 = 6 = \operatorname{tr}(S) + \operatorname{tr}(K) = 6 + 0$.`,
        ],
        finalAnswer: String.raw`$S = \begin{bmatrix} 2 & 5/2 & -2 \\ 5/2 & 6 & 2 \\ -2 & 2 & -2 \end{bmatrix}$ and $K = \begin{bmatrix} 0 & 3/2 & 1 \\ -3/2 & 0 & 1 \\ -1 & -1 & 0 \end{bmatrix}$.`,
      },
      {
        id: 'ch1-t3-ex-03',
        title: 'Solving a Matrix Equation Involving Transpose',
        problem: String.raw`Solve $$X + 2X^T = C, \qquad C = \begin{bmatrix} 6 & 1 \\ 5 & 9 \end{bmatrix}$$ for the $2 \times 2$ matrix $X$.`,
        steps: [
          String.raw`Label the given equation (1): $X + 2X^T = C$. Take the transpose of both sides and apply $(X^T)^T = X$ to get (2): $X^T + 2X = C^T$.`,
          String.raw`Eliminate $X^T$ by doubling (2) and subtracting (1): $(4X + 2X^T) - (X + 2X^T) = 2C^T - C \Rightarrow 3X = 2C^T - C$.`,
          String.raw`Since $C^T = \begin{bmatrix} 6 & 5 \\ 1 & 9 \end{bmatrix}$, we get $2C^T = \begin{bmatrix} 12 & 10 \\ 2 & 18 \end{bmatrix}$.`,
          String.raw`Subtract: $2C^T - C = \begin{bmatrix} 12-6 & 10-1 \\ 2-5 & 18-9 \end{bmatrix} = \begin{bmatrix} 6 & 9 \\ -3 & 9 \end{bmatrix}$. Divide by $3$: $X = \begin{bmatrix} 2 & 3 \\ -1 & 3 \end{bmatrix}$.`,
          String.raw`Check: $X + 2X^T = \begin{bmatrix} 2 & 3 \\ -1 & 3 \end{bmatrix} + 2\begin{bmatrix} 2 & -1 \\ 3 & 3 \end{bmatrix} = \begin{bmatrix} 2+4 & 3-2 \\ -1+6 & 3+6 \end{bmatrix} = \begin{bmatrix} 6 & 1 \\ 5 & 9 \end{bmatrix} = C$.`,
        ],
        finalAnswer: String.raw`$X = \begin{bmatrix} 2 & 3 \\ -1 & 3 \end{bmatrix}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch1-t3-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$$T = \begin{bmatrix} a - 2 & 5 & -c \\ b + 1 & 0 & 4 \\ 3 & -4 & d \end{bmatrix}$$ Find $a, b, c, d$ so that $T$ is skew-symmetric.`,
        hint: String.raw`Use $t_{ii} = 0$ and $t_{ij} = -t_{ji}$.`,
        steps: [
          String.raw`The skew-symmetric condition ($T^T = -T$) enforces two rules: every diagonal entry is zero ($t_{ii} = 0$), and mirror entries are exact negatives ($t_{ij} = -t_{ji}$).`,
          String.raw`Set the diagonal entries to zero: $t_{11} = a - 2 = 0 \Rightarrow a = 2$ and $t_{33} = d = 0$ ($t_{22} = 0$ already holds).`,
          String.raw`From $(2,1)$ and $(1,2)$: $b + 1 = -5 \Rightarrow b = -6$.`,
          String.raw`From $(1,3)$ and $(3,1)$: $-c = -3 \Rightarrow c = 3$. (At $(2,3)$ and $(3,2)$, $4 = -(-4)$ already holds.)`,
        ],
        answer: String.raw`$a = 2$, $b = -6$, $c = 3$, $d = 0$.`,
      },
      {
        id: 'ch1-t3-try-02',
        difficulty: 'Temel',
        prompt: String.raw`Given $$A = \begin{bmatrix} 1 & -2 & 4 \\ 3 & 0 & -1 \end{bmatrix}, \quad B = \begin{bmatrix} 2 & 5 \\ -1 & 3 \\ 0 & 4 \end{bmatrix}$$ compute $(2A - B^T)^T$.`,
        hint: String.raw`Transpose rules reduce the expression to $(2A - B^T)^T = 2A^T - B$, saving extra work.`,
        steps: [
          String.raw`Apply the sum, scalar, and double-transpose rules: $(2A - B^T)^T = 2A^T - (B^T)^T = 2A^T - B$.`,
          String.raw`Since $A^T = \begin{bmatrix} 1 & 3 \\ -2 & 0 \\ 4 & -1 \end{bmatrix}$, we obtain $2A^T = \begin{bmatrix} 2 & 6 \\ -4 & 0 \\ 8 & -2 \end{bmatrix}$ ($3 \times 2$).`,
          String.raw`Subtract $B$: $2A^T - B = \begin{bmatrix} 2-2 & 6-5 \\ -4-(-1) & 0-3 \\ 8-0 & -2-4 \end{bmatrix} = \begin{bmatrix} 0 & 1 \\ -3 & -3 \\ 8 & -6 \end{bmatrix}$.`,
        ],
        answer: String.raw`$(2A - B^T)^T = \begin{bmatrix} 0 & 1 \\ -3 & -3 \\ 8 & -6 \end{bmatrix}$.`,
      },
      {
        id: 'ch1-t3-try-03',
        difficulty: 'Orta',
        prompt: String.raw`Write $$M = \begin{bmatrix} 6 & -3 \\ 5 & -4 \end{bmatrix}$$ as the sum of a symmetric matrix $S$ and a skew-symmetric matrix $K$.`,
        hint: String.raw`Apply $S = \frac{1}{2}(M + M^T)$ and $K = \frac{1}{2}(M - M^T)$.`,
        steps: [
          String.raw`Compute $M^T = \begin{bmatrix} 6 & 5 \\ -3 & -4 \end{bmatrix}$.`,
          String.raw`$M + M^T = \begin{bmatrix} 6+6 & -3+5 \\ 5+(-3) & -4+(-4) \end{bmatrix} = \begin{bmatrix} 12 & 2 \\ 2 & -8 \end{bmatrix} \Rightarrow S = \begin{bmatrix} 6 & 1 \\ 1 & -4 \end{bmatrix}$.`,
          String.raw`$M - M^T = \begin{bmatrix} 6-6 & -3-5 \\ 5-(-3) & -4-(-4) \end{bmatrix} = \begin{bmatrix} 0 & -8 \\ 8 & 0 \end{bmatrix} \Rightarrow K = \begin{bmatrix} 0 & -4 \\ 4 & 0 \end{bmatrix}$.`,
          String.raw`Check: $S + K = \begin{bmatrix} 6+0 & 1+(-4) \\ 1+4 & -4+0 \end{bmatrix} = \begin{bmatrix} 6 & -3 \\ 5 & -4 \end{bmatrix} = M$.`,
        ],
        answer: String.raw`$S = \begin{bmatrix} 6 & 1 \\ 1 & -4 \end{bmatrix}$ and $K = \begin{bmatrix} 0 & -4 \\ 4 & 0 \end{bmatrix}$.`,
      },
      {
        id: 'ch1-t3-try-04',
        difficulty: 'İleri',
        prompt: String.raw`Find the matrix $X$ satisfying $$3X - X^T = D, \qquad D = \begin{bmatrix} 4 & 8 \\ 0 & -6 \end{bmatrix}$$`,
        hint: String.raw`Take the transpose of both sides to generate a second equation, then eliminate $X^T$.`,
        steps: [
          String.raw`Label the given equation (1): $3X - X^T = D$. Transposing both sides gives (2): $3X^T - X = D^T$.`,
          String.raw`Multiply (1) by $3$ and add (2) to eliminate $X^T$: $(9X - 3X^T) + (3X^T - X) = 3D + D^T \Rightarrow 8X = 3D + D^T$.`,
          String.raw`Compute $3D = \begin{bmatrix} 12 & 24 \\ 0 & -18 \end{bmatrix}$ and $D^T = \begin{bmatrix} 4 & 0 \\ 8 & -6 \end{bmatrix}$, giving $3D + D^T = \begin{bmatrix} 16 & 24 \\ 8 & -24 \end{bmatrix}$.`,
          String.raw`Scale by $\frac{1}{8}$: $X = \begin{bmatrix} 2 & 3 \\ 1 & -3 \end{bmatrix}$.`,
          String.raw`Check: $3X - X^T = \begin{bmatrix} 6 & 9 \\ 3 & -9 \end{bmatrix} - \begin{bmatrix} 2 & 1 \\ 3 & -3 \end{bmatrix} = \begin{bmatrix} 4 & 8 \\ 0 & -6 \end{bmatrix} = D$. (The exact same method yields a unique solution for every equation $aX + bX^T = D$ with $|a| \ne |b|$.)`,
        ],
        answer: String.raw`$X = \begin{bmatrix} 2 & 3 \\ 1 & -3 \end{bmatrix}$.`,
      },
    ],
  },
];
