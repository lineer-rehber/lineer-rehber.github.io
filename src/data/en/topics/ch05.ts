import type { TopicContent } from '../../../types/curriculum';

export const CH05_TOPICS_EN: TopicContent[] = [
  {
    id: 'ch5-t1',
    chapterId: 'ch5',
    number: '5.1',
    title: 'Inner Product Axioms and Standard Examples',
    shortSummary: 'General inner products on ℝⁿ, Pₙ(ℝ), and matrix spaces.',
    pdfPages: 'PDF pp. 114–119',
    blocks: [
      {
        type: 'heading',
        text: 'Why do we need a general inner product?',
      },
      {
        type: 'paragraph',
        text: String.raw`The dot product ($x_1 y_1 + x_2 y_2$) in $\mathbb{R}^2$ and $\mathbb{R}^3$ is only one special case of a much broader geometric tool. How do you measure the length of a polynomial, the overlap of two continuous functions, or the angle between two matrices? Rather than inventing a separate geometry for each space, we isolate the four algebraic rules that make the dot product work; any operation obeying all four is an inner product.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Real Inner Product and Inner Product Space',
        body: [
          String.raw`Let $V$ be a real vector space. A function $\langle \cdot, \cdot \rangle : V \times V \to \mathbb{R}$ assigning a real number to every pair $\mathbf{x}, \mathbf{y} \in V$ is called an inner product on $V$, and $(V, \langle \cdot, \cdot \rangle)$ is called an inner product space, if it satisfies these four axioms:`,
        ],
        latex: String.raw`\begin{aligned}
1.\ & \langle \mathbf{x}, \mathbf{y} \rangle = \langle \mathbf{y}, \mathbf{x} \rangle && \text{(symmetry)} \\
2.\ & \langle \mathbf{x} + \mathbf{y}, \mathbf{z} \rangle = \langle \mathbf{x}, \mathbf{z} \rangle + \langle \mathbf{y}, \mathbf{z} \rangle && \text{(additivity)} \\
3.\ & \langle c\mathbf{x}, \mathbf{y} \rangle = \langle \mathbf{x}, c\mathbf{y} \rangle = c\langle \mathbf{x}, \mathbf{y} \rangle && \text{(homogeneity, } c \in \mathbb{R}\text{)} \\
4.\ & \langle \mathbf{x}, \mathbf{x} \rangle \ge 0 \quad \text{and} \quad \langle \mathbf{x}, \mathbf{x} \rangle = 0 \iff \mathbf{x} = \mathbf{0} && \text{(positive definiteness)}
\end{aligned}`,
      },
      {
        type: 'table',
        headers: ['Axiom', 'Geometric and Algebraic Meaning'],
        rows: [
          ['1. Symmetry', String.raw`Pairing $\mathbf{x}$ with $\mathbf{y}$ returns the same scalar as pairing $\mathbf{y}$ with $\mathbf{x}$; order does not matter.`],
          ['2–3. Linearity', String.raw`Addition and scalar multiples pull directly out: $\langle \alpha\mathbf{x} + \beta\mathbf{y}, \mathbf{z} \rangle = \alpha\langle \mathbf{x}, \mathbf{z} \rangle + \beta\langle \mathbf{y}, \mathbf{z} \rangle$.`],
          ['4. Positive definiteness', String.raw`Pairing a vector with itself acts like squared length; it is never negative and vanishes only for $\mathbf{0}$.`],
        ],
        caption: String.raw`Positive definiteness rules out negative weights in weighted dot products: if some weight satisfied $w_i < 0$, the standard basis vector $\mathbf{e}_i$ would give $\langle \mathbf{e}_i, \mathbf{e}_i \rangle = w_i < 0$.`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Three Immediate Consequences of the Axioms',
        body: [
          String.raw`Combining symmetry with Axioms 2 and 3 yields linearity in the second slot automatically: $\langle \mathbf{x}, \alpha\mathbf{y} + \beta\mathbf{z} \rangle = \alpha\langle \mathbf{x}, \mathbf{y} \rangle + \beta\langle \mathbf{x}, \mathbf{z} \rangle$.`,
          String.raw`Setting $c = 0$ gives $\langle \mathbf{0}, \mathbf{y} \rangle = \langle 0\mathbf{x}, \mathbf{y} \rangle = 0\langle \mathbf{x}, \mathbf{y} \rangle = 0$, and symmetry gives $\langle \mathbf{x}, \mathbf{0} \rangle = 0$. So any candidate formula producing $\langle \mathbf{0}, \mathbf{0} \rangle \ne 0$ can be rejected immediately.`,
        ],
      },
      {
        type: 'heading',
        text: 'Four classic inner product spaces',
      },
      {
        type: 'table',
        headers: ['Space', 'Inner Product Formula', 'Quick Numeric Check'],
        rows: [
          [
            String.raw`$\mathbb{R}^n$ (Weighted Euclidean)`,
            String.raw`$\langle \mathbf{x}, \mathbf{y} \rangle = \sum_{i=1}^n w_i x_i y_i$ ($w_i > 0$)`,
            String.raw`$2x_1y_1 + 5x_2y_2$ on $(1,-1)$ and $(3,1)$: $2(1)(3) + 5(-1)(1) = 1$.`,
          ],
          [
            String.raw`$C[a, b]$ (Continuous functions)`,
            String.raw`$\langle f, g \rangle = \int_a^b f(x)g(x)\,dx$`,
            String.raw`On $[0, \pi]$: $\langle \sin x, \cos x \rangle = \frac{1}{2}\int_0^\pi \sin(2x)\,dx = 0$.`,
          ],
          [
            String.raw`$P_n(\mathbb{R})$ (Polynomials)`,
            String.raw`$\langle p, q \rangle = \int_a^b p(x)q(x)\,dx$`,
            String.raw`On $[0, 1]$ with $p(x)=1$, $q(x)=x$: $\int_0^1 x\,dx = \frac{1}{2}$.`,
          ],
          [
            String.raw`$M_{m\times n}(\mathbb{R})$ (Frobenius)`,
            String.raw`$\langle A, B \rangle = \sum_{i=1}^m \sum_{j=1}^n a_{ij} b_{ij} = \operatorname{tr}(B^T A)$`,
            String.raw`$\begin{bmatrix}1 & 0\\2 & -1\end{bmatrix}$ and $\begin{bmatrix}3 & 4\\1 & 2\end{bmatrix}$: $3+0+2-2 = 3$.`,
          ],
        ],
        caption: String.raw`Choosing all weights $w_i = 1$ recovers the ordinary dot product. In $C[a, b]$, continuity is crucial for positive definiteness: a nonnegative continuous function whose integral over $[a, b]$ is $0$ must vanish identically on $[a, b]$.`,
      },
      {
        type: 'heading',
        text: 'Where does the trace formula for Frobenius come from?',
      },
      {
        type: 'paragraph',
        text: String.raw`Flattening two $m \times n$ matrices into long vectors and taking their dot product gives $\sum_{i=1}^m \sum_{j=1}^n a_{ij} b_{ij}$. To see why this equals $\operatorname{tr}(B^T A)$, inspect the diagonal entries of $B^T A$: row $j$ of $B^T$ is column $j$ of $B$, so multiplying it by column $j$ of $A$ adds up the entrywise products down column $j$.`,
      },
      {
        type: 'formula',
        latex: String.raw`(B^T A)_{jj} = \sum_{i=1}^{m} (B^T)_{ji}\, a_{ij} = \sum_{i=1}^{m} b_{ij}\, a_{ij} \quad \Longrightarrow \quad \operatorname{tr}(B^T A) = \sum_{j=1}^{n} (B^T A)_{jj} = \sum_{j=1}^{n} \sum_{i=1}^{m} a_{ij} b_{ij}`,
        caption: String.raw`Each diagonal entry sums one column's paired products, and the trace sums across all columns. Symmetry follows cleanly too: $\operatorname{tr}(A^T B) = \operatorname{tr}((A^T B)^T) = \operatorname{tr}(B^T A)$.`,
      },
      {
        type: 'heading',
        text: 'Non-examples and counterexamples',
      },
      {
        type: 'paragraph',
        text: String.raw`Proving a formula is an inner product requires verifying all four axioms for arbitrary vectors $\mathbf{x}, \mathbf{y}, \mathbf{z}$ and scalars $c$; checking a couple of numeric pairs proves nothing. Disproving a candidate requires only one concrete counterexample that violates a single axiom.`,
      },
      {
        type: 'table',
        headers: [String.raw`Candidate Formula on $\mathbb{R}^2$`, 'Failed Axiom', 'One-Line Counterexample'],
        rows: [
          [
            String.raw`$x_1 y_1 - 3x_2 y_2$`,
            String.raw`Positivity ($\langle \mathbf{x}, \mathbf{x} \rangle \ge 0$)`,
            String.raw`$\mathbf{x} = (0, 1) \implies \langle \mathbf{x}, \mathbf{x} \rangle = -3 < 0$.`,
          ],
          [
            String.raw`$x_1 y_1$ (missing variable)`,
            String.raw`Definiteness ($\langle \mathbf{x}, \mathbf{x} \rangle = 0 \implies \mathbf{x} = \mathbf{0}$)`,
            String.raw`$\mathbf{x} = (0, 1) \ne \mathbf{0}$ yet $\langle \mathbf{x}, \mathbf{x} \rangle = 0$.`,
          ],
          [
            String.raw`$x_1 y_1 + 2x_1 y_2 + x_2 y_2$`,
            String.raw`Symmetry ($\langle \mathbf{x}, \mathbf{y} \rangle = \langle \mathbf{y}, \mathbf{x} \rangle$)`,
            String.raw`$\langle (1,0), (0,1) \rangle = 2$, while $\langle (0,1), (1,0) \rangle = 0$.`,
          ],
          [
            String.raw`$x_1 y_1 + x_2 y_2 + 1$`,
            'Positive definiteness and homogeneity',
            String.raw`$\langle (0,0), (0,0) \rangle = 1 \ne 0$.`,
          ],
          [
            String.raw`$x_1^2 y_1 + x_2^2 y_2$`,
            'Homogeneity (also symmetry, positivity)',
            String.raw`$c = 2$, $\mathbf{x} = \mathbf{y} = (1,0)$: $\langle 2\mathbf{x}, \mathbf{y} \rangle = 4 \ne 2\langle \mathbf{x}, \mathbf{y} \rangle = 2$.`,
          ],
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Sneaky Trap: Positivity Can Hold While Symmetry Fails',
        body: [
          String.raw`Consider $\langle (x_1, x_2), (y_1, y_2) \rangle = x_1 y_1 + x_1 y_2 + x_2 y_2$. Pairing a vector with itself gives $x_1^2 + x_1 x_2 + x_2^2 = \left(x_1 + \frac{x_2}{2}\right)^2 + \frac{3}{4}x_2^2 \ge 0$, so Axiom 4 actually holds. Yet the cross term $x_1 y_2$ lacks its partner $x_2 y_1$, so symmetry fails. Checking only Axiom 4 misses this completely.`,
        ],
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Order of Checks for Candidate Formulas',
        body: [
          String.raw`Scan for fast disqualifiers first: if there is a constant shift, evaluate $\langle \mathbf{0}, \mathbf{0} \rangle$; if there is a negative weight or missing coordinate, test an axis vector for positive definiteness; if there are cross terms such as $x_1 y_2$, check whether their coefficients match symmetrically; if variables appear squared or cubed, test homogeneity with $c = 2$. Only when all quick checks survive should you write out the general four-axiom proof.`,
        ],
      },
      {
        type: 'paragraph',
        text: String.raw`Once an inner product is fixed on a vector space, the next section derives length (norm), distance, and angle directly from it without needing any new assumptions.`,
      },
    ],
    workedExamples: [
      {
        id: 'ch5-t1-ex-01',
        title: 'Integral Inner Product on Polynomials',
        problem: String.raw`On $P_2(\mathbb{R})$ with $\langle p, q \rangle = \int_0^1 p(x)q(x)\,dx$, compute $\langle p, q \rangle$ for $p(x) = x^2 + 1$ and $q(x) = 3x - 2$.`,
        steps: [
          String.raw`Expand the product: $p(x)q(x) = (x^2 + 1)(3x - 2) = 3x^3 - 2x^2 + 3x - 2$.`,
          String.raw`Integrate term by term: $\int_0^1 (3x^3 - 2x^2 + 3x - 2)\,dx = \left[\frac{3}{4}x^4 - \frac{2}{3}x^3 + \frac{3}{2}x^2 - 2x\right]_0^1$.`,
          String.raw`Evaluate at the upper and lower limits: $\left(\frac{3}{4} - \frac{2}{3} + \frac{3}{2} - 2\right) - 0$.`,
          String.raw`Combine over common denominator $12$: $\frac{9 - 8 + 18 - 24}{12} = -\frac{5}{12}$.`,
        ],
        finalAnswer: String.raw`$\langle p, q \rangle = -\frac{5}{12}$.`,
      },
      {
        id: 'ch5-t1-ex-02',
        title: 'Frobenius Inner Product of Matrices (Two Methods)',
        problem: String.raw`$$A = \begin{bmatrix} 2 & -1 \\ 3 & 0 \end{bmatrix}, \quad B = \begin{bmatrix} 4 & 5 \\ -2 & 7 \end{bmatrix}$$ Compute the Frobenius inner product in $M_{2\times 2}(\mathbb{R})$ both directly entry by entry and via $\operatorname{tr}(B^T A)$.`,
        steps: [
          String.raw`Direct entrywise sum: $\langle A, B \rangle = a_{11}b_{11} + a_{12}b_{12} + a_{21}b_{21} + a_{22}b_{22} = 2(4) + (-1)(5) + 3(-2) + 0(7) = 8 - 5 - 6 + 0 = -3$.`,
          String.raw`For the trace method, first form $B^T = \begin{bmatrix} 4 & -2 \\ 5 & 7 \end{bmatrix}$.`,
          String.raw`Compute the diagonal entries of $B^T A$: $(B^T A)_{11} = 4(2) + (-2)(3) = 8 - 6 = 2$ and $(B^T A)_{22} = 5(-1) + 7(0) = -5$ (the full matrix is $B^T A = \begin{bmatrix} 2 & -4 \\ 31 & -5 \end{bmatrix}$).`,
          String.raw`Sum the diagonal entries: $\operatorname{tr}(B^T A) = 2 + (-5) = -3$, matching the entrywise calculation.`,
        ],
        finalAnswer: String.raw`$\langle A, B \rangle = \operatorname{tr}(B^T A) = -3$.`,
      },
      {
        id: 'ch5-t1-ex-03',
        title: 'Full Four-Axiom Proof for a Weighted Inner Product',
        problem: String.raw`Verify all four axioms to prove that $\langle \mathbf{x}, \mathbf{y} \rangle = 3x_1 y_1 + 2x_2 y_2$ is an inner product on $\mathbb{R}^2$, then compare $\langle (2, -1), (1, 3) \rangle$ with the standard dot product.`,
        steps: [
          String.raw`1. Symmetry: For all $\mathbf{x}, \mathbf{y} \in \mathbb{R}^2$, $\langle \mathbf{x}, \mathbf{y} \rangle = 3x_1 y_1 + 2x_2 y_2 = 3y_1 x_1 + 2y_2 x_2 = \langle \mathbf{y}, \mathbf{x} \rangle$.`,
          String.raw`2. Additivity: For $\mathbf{z} = (z_1, z_2)$, $\langle \mathbf{x} + \mathbf{y}, \mathbf{z} \rangle = 3(x_1 + y_1)z_1 + 2(x_2 + y_2)z_2 = (3x_1 z_1 + 2x_2 z_2) + (3y_1 z_1 + 2y_2 z_2) = \langle \mathbf{x}, \mathbf{z} \rangle + \langle \mathbf{y}, \mathbf{z} \rangle$.`,
          String.raw`3. Homogeneity: For any $c \in \mathbb{R}$, $\langle c\mathbf{x}, \mathbf{y} \rangle = 3(cx_1)y_1 + 2(cx_2)y_2 = c(3x_1 y_1 + 2x_2 y_2) = c\langle \mathbf{x}, \mathbf{y} \rangle$, and symmetry gives $\langle \mathbf{x}, c\mathbf{y} \rangle = c\langle \mathbf{x}, \mathbf{y} \rangle$.`,
          String.raw`4. Positive definiteness: $\langle \mathbf{x}, \mathbf{x} \rangle = 3x_1^2 + 2x_2^2 \ge 0$. Because both weights are strictly positive, $3x_1^2 + 2x_2^2 = 0 \iff x_1^2 = 0$ and $x_2^2 = 0 \iff \mathbf{x} = (0, 0)$.`,
          String.raw`Comparison: Under this weighted inner product, $\langle (2, -1), (1, 3) \rangle = 3(2)(1) + 2(-1)(3) = 6 - 6 = 0$ (orthogonal). Under the standard dot product, $2(1) + (-1)(3) = -1 \ne 0$, showing orthogonality depends on the chosen inner product.`,
        ],
        finalAnswer: String.raw`It satisfies all four axioms; $\langle \mathbf{u}, \mathbf{v} \rangle = 0$ (versus $-1$ for the standard dot product).`,
      },
      {
        id: 'ch5-t1-ex-04',
        title: 'Integral Inner Product on Continuous Functions',
        problem: String.raw`In $C[0, \pi]$ with $\langle f, g \rangle = \int_0^\pi f(x)g(x)\,dx$, evaluate $\langle \sin x, \cos x \rangle$ and $\langle \sin x, \sin x \rangle$.`,
        steps: [
          String.raw`Use $\sin x \cos x = \frac{1}{2}\sin(2x)$: $\langle \sin x, \cos x \rangle = \frac{1}{2}\int_0^\pi \sin(2x)\,dx = \frac{1}{2}\left[-\frac{\cos(2x)}{2}\right]_0^\pi$.`,
          String.raw`Substitute bounds: $-\frac{1}{4}(\cos 2\pi - \cos 0) = -\frac{1}{4}(1 - 1) = 0$.`,
          String.raw`Use $\sin^2 x = \frac{1 - \cos(2x)}{2}$: $\langle \sin x, \sin x \rangle = \int_0^\pi \frac{1 - \cos(2x)}{2}\,dx = \left[\frac{x}{2} - \frac{\sin(2x)}{4}\right]_0^\pi$.`,
          String.raw`Because $\sin 2\pi = \sin 0 = 0$, the integral evaluates to $\frac{\pi}{2} > 0$.`,
        ],
        finalAnswer: String.raw`$\langle \sin x, \cos x \rangle = 0$ and $\langle \sin x, \sin x \rangle = \frac{\pi}{2}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch5-t1-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Does $\langle (x_1, x_2), (y_1, y_2) \rangle = x_1 y_1 - 2 x_2 y_2$ define an inner product on $\mathbb{R}^2$?`,
        hint: String.raw`Test positive definiteness ($\langle \mathbf{x}, \mathbf{x} \rangle \ge 0$) with a vector that isolates the second coordinate.`,
        steps: [
          String.raw`A single counterexample breaking any axiom disproves the claim. Choose $\mathbf{x} = (0, 1)$.`,
          String.raw`Substitute into the formula: $\langle (0, 1), (0, 1) \rangle = 0 \cdot 0 - 2(1 \cdot 1) = -2 < 0$.`,
          String.raw`Positive definiteness fails, so this is not an inner product.`,
        ],
        answer: String.raw`No, it is not an inner product ($\langle (0,1), (0,1) \rangle = -2 < 0$).`,
      },
      {
        id: 'ch5-t1-try-02',
        difficulty: 'Orta',
        prompt: String.raw`Determine whether $\langle (x_1, x_2), (y_1, y_2) \rangle = x_1 y_1 + x_1 y_2 + x_2 y_2$ defines an inner product on $\mathbb{R}^2$.`,
        hint: String.raw`Do not stop at positivity; compare $\langle (1, 0), (0, 1) \rangle$ with $\langle (0, 1), (1, 0) \rangle$.`,
        steps: [
          String.raw`For $\mathbf{x} = (1, 0)$ and $\mathbf{y} = (0, 1)$, we get $\langle \mathbf{x}, \mathbf{y} \rangle = 1(0) + 1(1) + 0(1) = 1$.`,
          String.raw`Swapping the arguments gives $\langle \mathbf{y}, \mathbf{x} \rangle = 0(1) + 0(0) + 1(0) = 0$.`,
          String.raw`Since $1 \ne 0$, symmetry fails (even though $x_1^2 + x_1 x_2 + x_2^2 \ge 0$ holds).`,
        ],
        answer: String.raw`No, symmetry fails ($\langle (1,0), (0,1) \rangle = 1 \ne 0 = \langle (0,1), (1,0) \rangle$).`,
      },
      {
        id: 'ch5-t1-try-03',
        difficulty: 'Orta',
        prompt: String.raw`On $P_2(\mathbb{R})$ with $\langle p, q \rangle = \int_{-1}^1 p(x)q(x)\,dx$, compute $\langle 1 + x, x^2 - 1 \rangle$.`,
        hint: String.raw`After expanding the product, odd-degree terms integrate to $0$ over the symmetric interval $[-1, 1]$.`,
        steps: [
          String.raw`Expand: $(1 + x)(x^2 - 1) = x^3 + x^2 - x - 1$.`,
          String.raw`Over $[-1, 1]$, the odd terms $x^3$ and $-x$ integrate to $0$.`,
          String.raw`The even terms give $\int_{-1}^1 (x^2 - 1)\,dx = 2\int_0^1 (x^2 - 1)\,dx = 2\left[\frac{x^3}{3} - x\right]_0^1 = 2\left(\frac{1}{3} - 1\right) = 2\left(-\frac{2}{3}\right) = -\frac{4}{3}$.`,
        ],
        answer: String.raw`$\langle p, q \rangle = -\frac{4}{3}$.`,
      },
      {
        id: 'ch5-t1-try-04',
        difficulty: 'İleri',
        prompt: String.raw`For which real numbers $k$ does $\langle \mathbf{x}, \mathbf{y} \rangle = (k - 2)x_1 y_1 + (5 - k)x_2 y_2$ define an inner product on $\mathbb{R}^2$?`,
        hint: String.raw`Every weight in a weighted Euclidean inner product must be strictly positive ($w_i > 0$).`,
        steps: [
          String.raw`Symmetry, additivity, and homogeneity hold for every $k \in \mathbb{R}$; positive definiteness decides the range.`,
          String.raw`We need $(k - 2)x_1^2 + (5 - k)x_2^2 > 0$ for all $(x_1, x_2) \ne (0, 0)$. Plugging in $\mathbf{x} = (1, 0)$ requires $k - 2 > 0 \implies k > 2$.`,
          String.raw`Plugging in $\mathbf{x} = (0, 1)$ requires $5 - k > 0 \implies k < 5$.`,
          String.raw`Conversely, when $2 < k < 5$, both coefficients are positive, so positive definiteness holds. Thus $k \in (2, 5)$.`,
        ],
        answer: String.raw`$2 < k < 5$ (i.e., $k \in (2, 5)$).`,
      },
    ],
  },
  {
    id: 'ch5-t2',
    chapterId: 'ch5',
    number: '5.2',
    title: 'Norms, Distance, Cauchy-Schwarz, and Triangle Inequality',
    shortSummary: 'Vector length, distance, angles between vectors, and fundamental inequalities.',
    pdfPages: 'PDF pp. 119–124',
    blocks: [
      {
        type: 'heading',
        text: 'Once an inner product is chosen, geometry follows automatically',
      },
      {
        type: 'paragraph',
        text: String.raw`When a vector space carries an inner product $\langle \cdot, \cdot \rangle$, we do not need separate axioms for length, distance, or angle; every one of them comes straight from the inner product. Keep one subtlety in mind: changing the inner product on the same vector space changes both a vector's norm and the angle between two vectors.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Norm, Distance, and Angle',
        body: [
          String.raw`In any inner product space $(V, \langle \cdot, \cdot \rangle)$, the three core geometric quantities for $\mathbf{u}, \mathbf{v} \in V$ are defined as follows:`,
        ],
        latex: String.raw`\begin{aligned}
\text{Norm (length):} &\quad \|\mathbf{u}\| = \sqrt{\langle \mathbf{u}, \mathbf{u} \rangle} \\
\text{Distance:} &\quad d(\mathbf{u}, \mathbf{v}) = \|\mathbf{u} - \mathbf{v}\| \\
\text{Angle } (\theta \in [0, \pi]): &\quad \cos\theta = \frac{\langle \mathbf{u}, \mathbf{v} \rangle}{\|\mathbf{u}\|\,\|\mathbf{v}\|} \qquad (\mathbf{u}, \mathbf{v} \ne \mathbf{0})
\end{aligned}`,
      },
      {
        type: 'diagram',
        diagramId: 'inner-product-angle',
        caption: String.raw`The angle $\theta$ between two nonzero vectors is determined by their inner product divided by the product of their norms; $\langle \mathbf{u}, \mathbf{v} \rangle = 0$ corresponds to $\theta = 90^\circ$.`,
      },
      {
        type: 'heading',
        text: 'Deriving Cauchy-Schwarz from a quadratic discriminant',
      },
      {
        type: 'paragraph',
        text: String.raw`How do we know $\frac{\langle \mathbf{u}, \mathbf{v} \rangle}{\|\mathbf{u}\|\,\|\mathbf{v}\|}$ always stays inside $[-1, 1]$ even for polynomials and matrices? It falls out of the discriminant of a single-variable quadratic. If $\mathbf{v} = \mathbf{0}$, both sides vanish and $0 \le 0$ holds trivially. Otherwise assume $\mathbf{v} \ne \mathbf{0}$ and apply positive definiteness to $\|\mathbf{u} + t\mathbf{v}\|^2 \ge 0$ for all real $t$.`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
f(t) &= \|\mathbf{u} + t\mathbf{v}\|^2 = \langle \mathbf{u} + t\mathbf{v}, \mathbf{u} + t\mathbf{v} \rangle = \underbrace{\|\mathbf{v}\|^2}_{a > 0}\,t^2 + \underbrace{2\langle \mathbf{u}, \mathbf{v} \rangle}_{b}\,t + \underbrace{\|\mathbf{u}\|^2}_{c} \ge 0 \quad (\forall\, t \in \mathbb{R}) \\
\Delta &= b^2 - 4ac \le 0 \;\Longrightarrow\; 4\langle \mathbf{u}, \mathbf{v} \rangle^2 - 4\|\mathbf{u}\|^2\|\mathbf{v}\|^2 \le 0 \;\Longrightarrow\; |\langle \mathbf{u}, \mathbf{v} \rangle| \le \|\mathbf{u}\|\,\|\mathbf{v}\|
\end{aligned}`,
        caption: String.raw`A parabola opening upward ($a = \|\mathbf{v}\|^2 > 0$) stays nonnegative everywhere if and only if it has at most one real root, meaning $\Delta \le 0$. Equality holds when $\Delta = 0$: at that single root $t_0 = -\frac{\langle \mathbf{u}, \mathbf{v} \rangle}{\|\mathbf{v}\|^2}$, $\|\mathbf{u} + t_0\mathbf{v}\|^2 = 0$, so $\mathbf{u} = -t_0\mathbf{v}$.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Cauchy-Schwarz Inequality and Equality Condition',
        body: [
          String.raw`For all vectors $\mathbf{u}, \mathbf{v}$ in any inner product space, $|\langle \mathbf{u}, \mathbf{v} \rangle| \le \|\mathbf{u}\|\,\|\mathbf{v}\|$, with equality if and only if $\mathbf{u}$ and $\mathbf{v}$ are linearly dependent (one is a scalar multiple of the other).`,
          String.raw`For nonzero vectors, dividing by $\|\mathbf{u}\|\,\|\mathbf{v}\|$ guarantees $-1 \le \frac{\langle \mathbf{u}, \mathbf{v} \rangle}{\|\mathbf{u}\|\,\|\mathbf{v}\|} \le 1$, so the angle $\theta = \arccos\left(\frac{\langle \mathbf{u}, \mathbf{v} \rangle}{\|\mathbf{u}\|\,\|\mathbf{v}\|}\right)$ is always well-defined.`,
        ],
      },
      {
        type: 'heading',
        text: 'Deriving the triangle inequality from Cauchy-Schwarz',
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\|\mathbf{u} + \mathbf{v}\|^2 &= \langle \mathbf{u} + \mathbf{v}, \mathbf{u} + \mathbf{v} \rangle = \|\mathbf{u}\|^2 + 2\langle \mathbf{u}, \mathbf{v} \rangle + \|\mathbf{v}\|^2 \\
&\le \|\mathbf{u}\|^2 + 2|\langle \mathbf{u}, \mathbf{v} \rangle| + \|\mathbf{v}\|^2 \le \|\mathbf{u}\|^2 + 2\|\mathbf{u}\|\,\|\mathbf{v}\| + \|\mathbf{v}\|^2 = \big(\|\mathbf{u}\| + \|\mathbf{v}\|\big)^2
\end{aligned}`,
        caption: String.raw`Since both sides are nonnegative, taking square roots yields the triangle inequality: $\|\mathbf{u} + \mathbf{v}\| \le \|\mathbf{u}\| + \|\mathbf{v}\|$.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Norm and Metric Properties',
        body: [
          String.raw`1. Norm properties: $\|\mathbf{u}\| \ge 0$ with $\|\mathbf{u}\| = 0 \iff \mathbf{u} = \mathbf{0}$; $\|c\mathbf{u}\| = |c|\,\|\mathbf{u}\|$ for all $c \in \mathbb{R}$; triangle inequality $\|\mathbf{u} + \mathbf{v}\| \le \|\mathbf{u}\| + \|\mathbf{v}\|$.`,
          String.raw`2. Distance properties: $d(\mathbf{u}, \mathbf{v}) \ge 0$ with $d(\mathbf{u}, \mathbf{v}) = 0 \iff \mathbf{u} = \mathbf{v}$; symmetry $d(\mathbf{u}, \mathbf{v}) = d(\mathbf{v}, \mathbf{u})$; triangle inequality $d(\mathbf{u}, \mathbf{v}) \le d(\mathbf{u}, \mathbf{w}) + d(\mathbf{w}, \mathbf{v})$, obtained by applying the norm triangle inequality to $(\mathbf{u} - \mathbf{w}) + (\mathbf{w} - \mathbf{v})$.`,
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Common Mistakes and Normalization',
        body: [
          String.raw`To build a unit vector pointing in the same direction as a nonzero vector $\mathbf{x}$, set $\mathbf{u} = \frac{\mathbf{x}}{\|\mathbf{x}\|}$, which ensures $\|\mathbf{u}\| = 1$. Watch out for three frequent slips: dropping the absolute value in $\|c\mathbf{u}\| = |c|\,\|\mathbf{u}\|$ ($\|{-2}\mathbf{u}\| = 2\|\mathbf{u}\|$), writing $\mathbf{u} + \mathbf{v}$ instead of $\mathbf{u} - \mathbf{v}$ for distance, and forgetting that $\langle \mathbf{u}, \mathbf{u} \rangle$ is the squared norm rather than the norm. If your computed $\cos\theta$ falls outside $[-1, 1]$, recheck your arithmetic.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch5-t2-ex-01',
        title: 'Distance and Angle Between Vectors in ℝ³',
        problem: String.raw`With the standard inner product on $\mathbb{R}^3$, find the distance and angle $\theta$ between $\mathbf{u} = (1, 1, 0)$ and $\mathbf{v} = (1, 0, 1)$.`,
        steps: [
          String.raw`Compute the difference vector: $\mathbf{u} - \mathbf{v} = (1 - 1,\; 1 - 0,\; 0 - 1) = (0, 1, -1)$.`,
          String.raw`Take its norm for the distance: $d(\mathbf{u}, \mathbf{v}) = \|\mathbf{u} - \mathbf{v}\| = \sqrt{0^2 + 1^2 + (-1)^2} = \sqrt{2}$.`,
          String.raw`Compute the inner product: $\langle \mathbf{u}, \mathbf{v} \rangle = 1(1) + 1(0) + 0(1) = 1$.`,
          String.raw`Compute the norms: $\|\mathbf{u}\| = \sqrt{1^2 + 1^2 + 0^2} = \sqrt{2}$ and $\|\mathbf{v}\| = \sqrt{1^2 + 0^2 + 1^2} = \sqrt{2}$.`,
          String.raw`Find the angle: $\cos\theta = \frac{\langle \mathbf{u}, \mathbf{v} \rangle}{\|\mathbf{u}\|\,\|\mathbf{v}\|} = \frac{1}{\sqrt{2}\cdot\sqrt{2}} = \frac{1}{2} \implies \theta = 60^\circ = \frac{\pi}{3}$.`,
        ],
        finalAnswer: String.raw`$d(\mathbf{u}, \mathbf{v}) = \sqrt{2}$, $\theta = 60^\circ$ ($\pi/3$).`,
      },
      {
        id: 'ch5-t2-ex-02',
        title: 'Cauchy-Schwarz Check and Angle in a Polynomial Space',
        problem: String.raw`On $P_1(\mathbb{R})$ with $\langle p, q \rangle = \int_0^1 p(x)q(x)\,dx$, verify the Cauchy-Schwarz inequality for $p(x) = 1$ and $q(x) = x$, and find the angle between them.`,
        steps: [
          String.raw`Inner product: $\langle p, q \rangle = \int_0^1 1 \cdot x\,dx = \left[\frac{x^2}{2}\right]_0^1 = \frac{1}{2}$.`,
          String.raw`Norms: $\|p\| = \sqrt{\int_0^1 1^2\,dx} = 1$ and $\|q\| = \sqrt{\int_0^1 x^2\,dx} = \sqrt{\left[\frac{x^3}{3}\right]_0^1} = \frac{1}{\sqrt{3}}$.`,
          String.raw`Cauchy-Schwarz check: $|\langle p, q \rangle| = \frac{1}{2}$ versus $\|p\|\,\|q\| = \frac{1}{\sqrt{3}}$. Squaring gives $\frac{1}{4} < \frac{1}{3}$, so $\frac{1}{2} < \frac{1}{\sqrt{3}}$ strictly (the polynomials are linearly independent).`,
          String.raw`Angle: $\cos\theta = \frac{1/2}{1 \cdot (1/\sqrt{3})} = \frac{\sqrt{3}}{2} \implies \theta = 30^\circ = \frac{\pi}{6}$.`,
        ],
        finalAnswer: String.raw`$\frac{1}{2} < \frac{1}{\sqrt{3}}$ holds; $\theta = 30^\circ$ ($\pi/6$).`,
      },
    ],
    tryIt: [
      {
        id: 'ch5-t2-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Compute the Frobenius norm $\|K\|$ of $$K = \begin{bmatrix} 1 & -2 \\ 2 & 4 \end{bmatrix} \in M_{2\times 2}(\mathbb{R}).$$`,
        steps: [
          String.raw`The Frobenius norm is the square root of the sum of squared entries: $\|K\| = \sqrt{\langle K, K \rangle} = \sqrt{k_{11}^2 + k_{12}^2 + k_{21}^2 + k_{22}^2}$.`,
          String.raw`Substitute the entries: $\|K\| = \sqrt{1^2 + (-2)^2 + 2^2 + 4^2} = \sqrt{1 + 4 + 4 + 16} = \sqrt{25} = 5$.`,
        ],
        answer: String.raw`$\|K\| = 5$.`,
      },
      {
        id: 'ch5-t2-try-02',
        difficulty: 'Temel',
        prompt: String.raw`Normalize $\mathbf{w} = (2, 3, -6) \in \mathbb{R}^3$ under the standard inner product to obtain a unit vector in the same direction.`,
        steps: [
          String.raw`Compute the norm: $\|\mathbf{w}\| = \sqrt{2^2 + 3^2 + (-6)^2} = \sqrt{4 + 9 + 36} = \sqrt{49} = 7$.`,
          String.raw`Divide by the norm: $\mathbf{u} = \frac{\mathbf{w}}{\|\mathbf{w}\|} = \left(\frac{2}{7}, \frac{3}{7}, -\frac{6}{7}\right)$.`,
          String.raw`Check: $\|\mathbf{u}\| = \sqrt{\frac{4 + 9 + 36}{49}} = 1$.`,
        ],
        answer: String.raw`$\mathbf{u} = \left(\frac{2}{7}, \frac{3}{7}, -\frac{6}{7}\right)$.`,
      },
      {
        id: 'ch5-t2-try-03',
        difficulty: 'Orta',
        prompt: String.raw`If $a, b \in \mathbb{R}$ satisfy $a^2 + b^2 = 13$, use the Cauchy-Schwarz inequality to find the maximum and minimum values of $2a + 3b$.`,
        hint: String.raw`Apply Cauchy-Schwarz to the standard dot product of $\mathbf{u} = (2, 3)$ and $\mathbf{v} = (a, b)$.`,
        steps: [
          String.raw`Set $\mathbf{u} = (2, 3)$ and $\mathbf{v} = (a, b)$, so $2a + 3b = \langle \mathbf{u}, \mathbf{v} \rangle$.`,
          String.raw`By Cauchy-Schwarz, $|2a + 3b| \le \|\mathbf{u}\|\,\|\mathbf{v}\| = \sqrt{2^2 + 3^2}\cdot\sqrt{a^2 + b^2} = \sqrt{13}\cdot\sqrt{13} = 13$.`,
          String.raw`Hence $-13 \le 2a + 3b \le 13$. Equality holds when $\mathbf{v} = \pm \mathbf{u}$: maximum $13$ at $(a, b) = (2, 3)$ and minimum $-13$ at $(a, b) = (-2, -3)$.`,
        ],
        answer: String.raw`Maximum $13$, minimum $-13$.`,
      },
    ],
  },
  {
    id: 'ch5-t3',
    chapterId: 'ch5',
    number: '5.3',
    title: 'Orthogonality, Pythagorean Theorem, and Orthonormal Bases',
    shortSummary: 'Orthogonal vectors, orthogonal/orthonormal sets, independence, and fast coordinates.',
    pdfPages: 'PDF pp. 124–127',
    blocks: [
      {
        type: 'heading',
        text: 'Why orthogonal bases eliminate linear systems',
      },
      {
        type: 'paragraph',
        text: String.raw`Finding coordinates of a vector $\mathbf{v}$ in an ordinary basis requires setting up and solving a linear system. When the basis vectors are mutually orthogonal, that coupling disappears: every coordinate drops out independently from a single inner product. Along the way, you also get the generalized Pythagorean theorem and automatic linear independence.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Orthogonal and Orthonormal Sets',
        body: [
          String.raw`In an inner product space $(V, \langle \cdot, \cdot \rangle)$, two vectors are orthogonal ($\mathbf{u} \perp \mathbf{v}$) if $\langle \mathbf{u}, \mathbf{v} \rangle = 0$.`,
          String.raw`A set $S$ is orthogonal if every pair of distinct vectors in $S$ is orthogonal. It is orthonormal if it is orthogonal and every vector has unit norm ($\|\mathbf{u}_i\| = 1$). Remember that orthogonality depends on the chosen inner product: two vectors perpendicular under one inner product need not be perpendicular under another.`,
        ],
      },
      {
        type: 'heading',
        text: 'Why the Pythagorean theorem holds in every inner product space',
      },
      {
        type: 'formula',
        latex: String.raw`\mathbf{u} \perp \mathbf{v} \;\Longrightarrow\; \|\mathbf{u} + \mathbf{v}\|^2 = \langle \mathbf{u} + \mathbf{v}, \mathbf{u} + \mathbf{v} \rangle = \|\mathbf{u}\|^2 + \underbrace{2\langle \mathbf{u}, \mathbf{v} \rangle}_{=\,0} + \|\mathbf{v}\|^2 = \|\mathbf{u}\|^2 + \|\mathbf{v}\|^2`,
        caption: String.raw`Once the cross term vanishes, Pythagoras holds from right triangles in $\mathbb{R}^2$ to polynomial and matrix spaces. The converse holds as well: $\|\mathbf{u} + \mathbf{v}\|^2 = \|\mathbf{u}\|^2 + \|\mathbf{v}\|^2$ implies $2\langle \mathbf{u}, \mathbf{v} \rangle = 0$, so $\mathbf{u} \perp \mathbf{v}$.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Linear Independence of Nonzero Orthogonal Sets (With Proof)',
        body: [
          String.raw`Theorem: Every orthogonal set $S = \{\mathbf{u}_1, \dots, \mathbf{u}_k\}$ of nonzero vectors in an inner product space is linearly independent.`,
          String.raw`Proof: Suppose $c_1\mathbf{u}_1 + c_2\mathbf{u}_2 + \cdots + c_k\mathbf{u}_k = \mathbf{0}$. Fix any index $i \in \{1, \dots, k\}$ and take the inner product of both sides with $\mathbf{u}_i$: $\sum_{j=1}^k c_j \langle \mathbf{u}_j, \mathbf{u}_i \rangle = \langle \mathbf{0}, \mathbf{u}_i \rangle = 0$.`,
          String.raw`By orthogonality, every term with $j \ne i$ vanishes, leaving $c_i \langle \mathbf{u}_i, \mathbf{u}_i \rangle = c_i \|\mathbf{u}_i\|^2 = 0$. Because $\mathbf{u}_i \ne \mathbf{0}$, positive definiteness guarantees $\|\mathbf{u}_i\|^2 > 0$, so dividing yields $c_i = 0$. Since this works for every $i$, we conclude $c_1 = \cdots = c_k = 0$, proving $S$ is linearly independent.`,
        ],
      },
      {
        type: 'heading',
        text: 'Deriving the instant coordinate formula',
      },
      {
        type: 'formula',
        latex: String.raw`\mathbf{v} = \sum_{j=1}^{n} c_j \mathbf{u}_j \;\Longrightarrow\; \langle \mathbf{v}, \mathbf{u}_i \rangle = \sum_{j=1}^{n} c_j \langle \mathbf{u}_j, \mathbf{u}_i \rangle = c_i \|\mathbf{u}_i\|^2 \;\Longrightarrow\; c_i = \frac{\langle \mathbf{v}, \mathbf{u}_i \rangle}{\|\mathbf{u}_i\|^2}`,
        caption: String.raw`The exact same move from the independence proof (taking the inner product with $\mathbf{u}_i$) knocks out every other coefficient and isolates $c_i$ immediately.`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Coordinate Expansions in Orthogonal and Orthonormal Bases',
        body: [
          String.raw`If $S = \{\mathbf{u}_1, \dots, \mathbf{u}_n\}$ is an orthogonal basis of $V$, any $\mathbf{v} \in V$ expands directly without row reduction; if $S$ is orthonormal ($\|\mathbf{u}_i\| = 1$), the denominators become $1$ and drop out:`,
        ],
        latex: String.raw`\begin{aligned}
\text{Orthogonal basis } (\mathbf{u}_i \perp \mathbf{u}_j,\ \mathbf{u}_i \ne \mathbf{0}): &\quad \mathbf{v} = \sum_{i=1}^{n} \frac{\langle \mathbf{v}, \mathbf{u}_i \rangle}{\|\mathbf{u}_i\|^2}\,\mathbf{u}_i \\
\text{Orthonormal basis } (\|\mathbf{u}_i\| = 1): &\quad \mathbf{v} = \sum_{i=1}^{n} \langle \mathbf{v}, \mathbf{u}_i \rangle\,\mathbf{u}_i
\end{aligned}`,
      },
      {
        type: 'table',
        headers: ['Feature', 'Orthogonal Basis', 'Orthonormal Basis'],
        rows: [
          ['Pairwise orthogonality', String.raw`$\langle \mathbf{u}_i, \mathbf{u}_j \rangle = 0$ ($i \ne j$)`, String.raw`$\langle \mathbf{u}_i, \mathbf{u}_j \rangle = 0$ ($i \ne j$)`],
          ['Norm requirement', String.raw`Only $\mathbf{u}_i \ne \mathbf{0}$ (any positive length)`, String.raw`$\|\mathbf{u}_i\| = 1$ for every $i$`],
          ['Coordinate formula $c_i$', String.raw`$\dfrac{\langle \mathbf{v}, \mathbf{u}_i \rangle}{\|\mathbf{u}_i\|^2}$`, String.raw`$\langle \mathbf{v}, \mathbf{u}_i \rangle$`],
        ],
      },
      {
        type: 'paragraph',
        text: String.raw`Quick check: $\mathbf{u}_1 = (1, 1)$ and $\mathbf{u}_2 = (1, -1)$ satisfy $\langle \mathbf{u}_1, \mathbf{u}_2 \rangle = 0$, and Pythagoras matches on $\mathbf{u}_1 + \mathbf{u}_2 = (2, 0)$ since $4 = 2 + 2$. Because $\|\mathbf{u}_1\|^2 = \|\mathbf{u}_2\|^2 = 2 \ne 1$, they are orthogonal but not orthonormal. Expanding $\mathbf{v} = (4, 2)$ gives $c_1 = \frac{6}{2} = 3$ and $c_2 = \frac{2}{2} = 1$, and indeed $3(1, 1) + 1(1, -1) = (4, 2)$.`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Three Classic Exam Traps',
        body: [
          String.raw`1. Squared norm denominator: For an orthogonal basis, divide by $\|\mathbf{u}_i\|^2 = \langle \mathbf{u}_i, \mathbf{u}_i \rangle$, not $\|\mathbf{u}_i\|$ (no square root).`,
          String.raw`2. Zero vector trap: The zero vector is orthogonal to every vector, yet $\{\mathbf{0}, \mathbf{v}\}$ is linearly dependent. Always check that every vector is nonzero.`,
          String.raw`3. Incomplete pairwise checks: For three vectors, checking $\mathbf{u}_1 \perp \mathbf{u}_2$ and $\mathbf{u}_2 \perp \mathbf{u}_3$ is not enough; you must also check $\mathbf{u}_1 \perp \mathbf{u}_3$.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch5-t3-ex-01',
        title: 'Coordinates in an Orthonormal Basis',
        problem: String.raw`Verify that $S = \left\{\left(\frac{3}{5}, \frac{4}{5}\right),\; \left(-\frac{4}{5}, \frac{3}{5}\right)\right\}$ is orthonormal, and find the coordinates of $\mathbf{v} = (5, 0)$ relative to $S$.`,
        steps: [
          String.raw`Orthonormality check: $\langle \mathbf{u}_1, \mathbf{u}_2 \rangle = \frac{3}{5}\left(-\frac{4}{5}\right) + \frac{4}{5}\left(\frac{3}{5}\right) = 0$; also $\|\mathbf{u}_1\|^2 = \frac{9 + 16}{25} = 1$ and $\|\mathbf{u}_2\|^2 = \frac{16 + 9}{25} = 1$.`,
          String.raw`Because $S$ is orthonormal, $c_i = \langle \mathbf{v}, \mathbf{u}_i \rangle$: $c_1 = 5\left(\frac{3}{5}\right) + 0\left(\frac{4}{5}\right) = 3$.`,
          String.raw`Second coordinate: $c_2 = 5\left(-\frac{4}{5}\right) + 0\left(\frac{3}{5}\right) = -4$.`,
          String.raw`Check: $3\left(\frac{3}{5}, \frac{4}{5}\right) - 4\left(-\frac{4}{5}, \frac{3}{5}\right) = \left(\frac{9 + 16}{5},\; \frac{12 - 12}{5}\right) = (5, 0)$.`,
        ],
        finalAnswer: String.raw`$[\mathbf{v}]_S = (3, -4)$.`,
      },
      {
        id: 'ch5-t3-ex-02',
        title: 'Coordinates in an Orthogonal (Non-Unit) Basis',
        problem: String.raw`Show that $\mathbf{u}_1 = (1, 2, -1)$, $\mathbf{u}_2 = (1, -1, -1)$, and $\mathbf{u}_3 = (1, 0, 1)$ form an orthogonal basis for $\mathbb{R}^3$, and express $\mathbf{v} = (3, -1, 5)$ in this basis.`,
        steps: [
          String.raw`Check all three pairs: $\langle \mathbf{u}_1, \mathbf{u}_2 \rangle = 1 - 2 + 1 = 0$, $\langle \mathbf{u}_1, \mathbf{u}_3 \rangle = 1 + 0 - 1 = 0$, $\langle \mathbf{u}_2, \mathbf{u}_3 \rangle = 1 + 0 - 1 = 0$. Being three nonzero mutually orthogonal vectors in $\mathbb{R}^3$, they are linearly independent and hence form an orthogonal basis.`,
          String.raw`Squared norms: $\|\mathbf{u}_1\|^2 = 1 + 4 + 1 = 6$, $\|\mathbf{u}_2\|^2 = 1 + 1 + 1 = 3$, $\|\mathbf{u}_3\|^2 = 1 + 0 + 1 = 2$.`,
          String.raw`Coordinates: $c_1 = \frac{3 - 2 - 5}{6} = -\frac{4}{6} = -\frac{2}{3}$, $c_2 = \frac{3 + 1 - 5}{3} = -\frac{1}{3}$, $c_3 = \frac{3 + 0 + 5}{2} = 4$.`,
          String.raw`Check: $-\frac{2}{3}(1, 2, -1) - \frac{1}{3}(1, -1, -1) + 4(1, 0, 1) = (3, -1, 5)$.`,
        ],
        finalAnswer: String.raw`$\mathbf{v} = -\frac{2}{3}\mathbf{u}_1 - \frac{1}{3}\mathbf{u}_2 + 4\mathbf{u}_3$.`,
      },
      {
        id: 'ch5-t3-ex-03',
        title: 'Expanding a Polynomial in an Orthogonal Basis',
        problem: String.raw`In $P_2(\mathbb{R})$ with $\langle p, q \rangle = \int_{-1}^1 p(x)q(x)\,dx$, verify that $p_0(x) = 1$, $p_1(x) = x$, and $p_2(x) = 3x^2 - 1$ form an orthogonal basis, then expand $q(x) = 6x^2 + 2x - 1$.`,
        steps: [
          String.raw`Orthogonality checks: $\langle p_0, p_1 \rangle = \int_{-1}^1 x\,dx = 0$ (odd); $\langle p_0, p_2 \rangle = \int_{-1}^1 (3x^2 - 1)\,dx = [x^3 - x]_{-1}^1 = 0$; $\langle p_1, p_2 \rangle = \int_{-1}^1 (3x^3 - x)\,dx = 0$ (odd). Being three nonzero orthogonal vectors in the $3$-dimensional space $P_2(\mathbb{R})$, they form an orthogonal basis.`,
          String.raw`Squared norms: $\|p_0\|^2 = \int_{-1}^1 1\,dx = 2$, $\|p_1\|^2 = \int_{-1}^1 x^2\,dx = \frac{2}{3}$, $\|p_2\|^2 = \int_{-1}^1 (9x^4 - 6x^2 + 1)\,dx = 2\left(\frac{9}{5} - 2 + 1\right) = \frac{8}{5}$.`,
          String.raw`Inner products (odd terms vanish on $[-1, 1]$): $\langle q, p_0 \rangle = 2\int_0^1 (6x^2 - 1)\,dx = 2(2 - 1) = 2$, $\langle q, p_1 \rangle = 2\int_0^1 2x^2\,dx = \frac{4}{3}$, $\langle q, p_2 \rangle = 2\int_0^1 (18x^4 - 9x^2 + 1)\,dx = 2\left(\frac{18}{5} - 3 + 1\right) = \frac{16}{5}$.`,
          String.raw`Coordinates: $c_0 = \frac{2}{2} = 1$, $c_1 = \frac{4/3}{2/3} = 2$, $c_2 = \frac{16/5}{8/5} = 2$. Check: $1 + 2x + 2(3x^2 - 1) = 6x^2 + 2x - 1$.`,
        ],
        finalAnswer: String.raw`$q(x) = 1\cdot p_0(x) + 2\cdot p_1(x) + 2\cdot p_2(x)$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch5-t3-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Find $k$ so that $\mathbf{a} = (2, -1, 3)$ and $\mathbf{b} = (1, k, -1)$ are orthogonal under the standard inner product.`,
        steps: [
          String.raw`Orthogonality means $\langle \mathbf{a}, \mathbf{b} \rangle = 0$.`,
          String.raw`$\langle \mathbf{a}, \mathbf{b} \rangle = 2(1) + (-1)(k) + 3(-1) = -k - 1 = 0 \implies k = -1$.`,
        ],
        answer: String.raw`$k = -1$.`,
      },
      {
        id: 'ch5-t3-try-02',
        difficulty: 'Temel',
        prompt: String.raw`Find the coordinates of $\mathbf{v} = (7, -1)$ relative to the orthogonal basis $\{\mathbf{u}_1, \mathbf{u}_2\} = \{(1, 1), (1, -1)\}$ without solving a linear system.`,
        steps: [
          String.raw`Squared norms: $\|\mathbf{u}_1\|^2 = 2$ and $\|\mathbf{u}_2\|^2 = 2$.`,
          String.raw`$c_1 = \frac{\langle (7,-1), (1,1) \rangle}{2} = \frac{6}{2} = 3$ and $c_2 = \frac{\langle (7,-1), (1,-1) \rangle}{2} = \frac{8}{2} = 4$.`,
          String.raw`Check: $3(1, 1) + 4(1, -1) = (7, -1)$.`,
        ],
        answer: String.raw`$c_1 = 3$, $c_2 = 4$ (i.e., $\mathbf{v} = 3\mathbf{u}_1 + 4\mathbf{u}_2$).`,
      },
      {
        id: 'ch5-t3-try-03',
        difficulty: 'Orta',
        prompt: String.raw`If $\mathbf{u}, \mathbf{v}, \mathbf{w}$ are mutually orthogonal vectors with $\|\mathbf{u}\| = 2$, $\|\mathbf{v}\| = 3$, and $\|\mathbf{w}\| = 6$, compute $\|\mathbf{u} - \mathbf{v} + \mathbf{w}\|$.`,
        steps: [
          String.raw`The scaled vectors $\mathbf{u}$, $-\mathbf{v}$, and $\mathbf{w}$ remain mutually orthogonal.`,
          String.raw`By the generalized Pythagorean theorem, $\|\mathbf{u} - \mathbf{v} + \mathbf{w}\|^2 = \|\mathbf{u}\|^2 + \|-\mathbf{v}\|^2 + \|\mathbf{w}\|^2 = 2^2 + 3^2 + 6^2 = 4 + 9 + 36 = 49$.`,
          String.raw`Taking the square root gives $\|\mathbf{u} - \mathbf{v} + \mathbf{w}\| = \sqrt{49} = 7$.`,
        ],
        answer: String.raw`$7$.`,
      },
    ],
  },
  {
    id: 'ch5-t4',
    chapterId: 'ch5',
    number: '5.4',
    title: 'Gram-Schmidt Process',
    shortSummary: 'Systematically turning any basis into an orthogonal and orthonormal basis.',
    pdfPages: 'PDF pp. 127–132',
    blocks: [
      {
        type: 'heading',
        text: 'Straightening a tilted basis without changing its span',
      },
      {
        type: 'paragraph',
        text: String.raw`Given a non-orthogonal basis $\{\mathbf{v}_1, \mathbf{v}_2, \dots, \mathbf{v}_n\}$, the Gram-Schmidt process constructs an orthogonal (and optionally orthonormal) basis spanning the exact same subspace. The geometric maneuver is repeated once per vector: subtract the projection (shadow) onto the directions already straightened, leaving only the perpendicular component.`,
      },
      {
        type: 'diagram',
        diagramId: 'gram-schmidt-step',
        caption: String.raw`At step 2, subtracting the projection of $\mathbf{v}_2$ onto $\mathbf{w}_1$ produces a vector $\mathbf{w}_2$ perpendicular to $\mathbf{w}_1$ while preserving $\operatorname{span}\{\mathbf{w}_1, \mathbf{w}_2\} = \operatorname{span}\{\mathbf{v}_1, \mathbf{v}_2\}$.`,
      },
      {
        type: 'heading',
        text: 'Deriving the projection subtraction formula',
      },
      {
        type: 'paragraph',
        text: String.raw`Keep the first direction: $\mathbf{w}_1 = \mathbf{v}_1$. Next, set $\mathbf{w}_2 = \mathbf{v}_2 - c\mathbf{w}_1$ and demand $\langle \mathbf{w}_2, \mathbf{w}_1 \rangle = 0$. Linearity solves for $c$ in one line, and at any general step $k$, enforcing orthogonality against every earlier $\mathbf{w}_m$ kills all cross terms so each coefficient is solved independently.`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\text{Step 2:} &\quad 0 = \langle \mathbf{v}_2 - c\mathbf{w}_1, \mathbf{w}_1 \rangle = \langle \mathbf{v}_2, \mathbf{w}_1 \rangle - c\|\mathbf{w}_1\|^2 \;\Longrightarrow\; c = \frac{\langle \mathbf{v}_2, \mathbf{w}_1 \rangle}{\|\mathbf{w}_1\|^2} \\
\text{Step } k: &\quad \mathbf{w}_k = \mathbf{v}_k - \sum_{j=1}^{k-1} c_j \mathbf{w}_j,\quad 0 = \langle \mathbf{w}_k, \mathbf{w}_m \rangle = \langle \mathbf{v}_k, \mathbf{w}_m \rangle - c_m\|\mathbf{w}_m\|^2 \;\Longrightarrow\; c_m = \frac{\langle \mathbf{v}_k, \mathbf{w}_m \rangle}{\|\mathbf{w}_m\|^2}
\end{aligned}`,
        caption: String.raw`For each $m \in \{1, \dots, k - 1\}$, every cross term $\langle \mathbf{w}_j, \mathbf{w}_m \rangle$ with $j \ne m$ vanishes, isolating $c_m$ cleanly.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Gram-Schmidt Algorithm',
        body: [
          String.raw`Let $\{\mathbf{v}_1, \dots, \mathbf{v}_n\}$ be a linearly independent set (such as a basis) in an inner product space. The recursion below produces an orthogonal basis $\{\mathbf{w}_1, \dots, \mathbf{w}_n\}$ for the same span, and normalizing produces an orthonormal basis $\{\mathbf{u}_1, \dots, \mathbf{u}_n\}$:`,
        ],
        latex: String.raw`\begin{aligned}
\mathbf{w}_1 &= \mathbf{v}_1 \\
\mathbf{w}_k &= \mathbf{v}_k - \sum_{j=1}^{k-1} \frac{\langle \mathbf{v}_k, \mathbf{w}_j \rangle}{\|\mathbf{w}_j\|^2}\,\mathbf{w}_j \qquad (k = 2, \dots, n) \\
\mathbf{u}_k &= \frac{\mathbf{w}_k}{\|\mathbf{w}_k\|} \qquad (k = 1, \dots, n)
\end{aligned}`,
      },
      {
        type: 'heading',
        text: 'Why no vector turns into zero and why the span is preserved',
      },
      {
        type: 'paragraph',
        text: String.raw`Dividing by $\|\mathbf{w}_j\|^2$ is valid only if no $\mathbf{w}_k$ ever equals $\mathbf{0}$. By induction, suppose $\operatorname{span}\{\mathbf{w}_1, \dots, \mathbf{w}_{k-1}\} = \operatorname{span}\{\mathbf{v}_1, \dots, \mathbf{v}_{k-1}\}$. If $\mathbf{w}_k = \mathbf{0}$, then $\mathbf{v}_k = \sum_{j=1}^{k-1} c_j \mathbf{w}_j$ would lie in $\operatorname{span}\{\mathbf{v}_1, \dots, \mathbf{v}_{k-1}\}$, contradicting linear independence of $\{\mathbf{v}_1, \dots, \mathbf{v}_n\}$. Thus $\mathbf{w}_k \ne \mathbf{0}$, and because $\mathbf{w}_k$ combines $\mathbf{v}_k$ with earlier vectors while $\mathbf{v}_k = \mathbf{w}_k + \sum_{j=1}^{k-1} c_j \mathbf{w}_j$, the span matches at every step. Finally, dividing by positive lengths $\|\mathbf{w}_k\|$ preserves orthogonality while normalizing each vector to length $1$.`,
      },
      {
        type: 'table',
        headers: ['Workflow', 'Intermediate Formula', 'Practical Trade-Off by Hand'],
        rows: [
          [
            'Orthogonalize first, normalize last',
            String.raw`$\mathbf{v}_k - \sum_{j=1}^{k-1} \frac{\langle \mathbf{v}_k, \mathbf{w}_j \rangle}{\|\mathbf{w}_j\|^2}\mathbf{w}_j$`,
            'Avoids square roots in intermediate steps; cleaner and less error-prone by hand.',
          ],
          [
            'Normalize at every step',
            String.raw`$\mathbf{v}_k - \sum_{j=1}^{k-1} \langle \mathbf{v}_k, \mathbf{u}_j \rangle \mathbf{u}_j$`,
            'Denominators disappear, but square roots enter earlier calculations.',
          ],
        ],
      },
      {
        type: 'heading',
        text: 'A 10-second geometric check in ℝ²',
      },
      {
        type: 'paragraph',
        text: String.raw`Take $\mathbf{v}_1 = (2, 0)$ and $\mathbf{v}_2 = (1, 3)$. Set $\mathbf{w}_1 = (2, 0)$ with $\|\mathbf{w}_1\|^2 = 4$. The projection of $\mathbf{v}_2$ onto $\mathbf{w}_1$ is $\frac{\langle (1, 3), (2, 0) \rangle}{4}(2, 0) = \frac{2}{4}(2, 0) = (1, 0)$. Subtracting leaves $\mathbf{w}_2 = (1, 3) - (1, 0) = (0, 3)$, satisfying $\langle (2, 0), (0, 3) \rangle = 0$. Normalizing recovers the standard basis $\mathbf{u}_1 = (1, 0)$ and $\mathbf{u}_2 = (0, 1)$.`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Verification and Fraction-Clearing Shortcut',
        body: [
          String.raw`Before dividing by norms, verify $\langle \mathbf{w}_i, \mathbf{w}_j \rangle = 0$ for every pair; a single sign slip shows up instantly here. Also, if an orthogonal vector $\mathbf{w}_k$ contains fractions (such as $(\frac{1}{2}, -\frac{1}{2}, 1)$), scaling it by a positive constant to get $(1, -1, 2)$ preserves both its direction and orthogonality, and normalizing produces the exact same unit vector $\mathbf{u}_k$.`,
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Most Common Mistake: Projecting Onto Old vⱼ Instead of wⱼ',
        body: [
          String.raw`When building $\mathbf{w}_3$, subtract projections onto the already orthogonalized vectors $\mathbf{w}_1$ and $\mathbf{w}_2$, never the original vectors $\mathbf{v}_1$ and $\mathbf{v}_2$. Otherwise the cross terms used in the derivation do not cancel, and the resulting vector fails orthogonality.`,
        ],
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'The Same Algorithm Works in Abstract Spaces',
        body: [
          String.raw`Only $\langle \cdot, \cdot \rangle$ and $\|\mathbf{w}_j\|^2 = \langle \mathbf{w}_j, \mathbf{w}_j \rangle$ appear in Gram-Schmidt. That means weighted dot products and polynomial integral inner products run the exact same procedure unchanged; Example 3 below generates the orthogonal Legendre polynomials on $[-1, 1]$ straight from $\{1, x, x^2\}$.`,
        ],
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Source PDF Note (p. 132)',
        body: [
          String.raw`On page 132, the source PDF completes the $\mathbb{R}^4$ Gram-Schmidt example through all four orthogonal vectors, their norms, and normalized vectors, but omits a chapter summary and end-of-chapter exercises. The practice problems and review quiz questions in this guide are authored independently.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch5-t4-ex-01',
        title: 'Orthonormal Basis for a Subspace of ℝ³',
        problem: String.raw`Use Gram-Schmidt to find an orthonormal basis for $\operatorname{span}\{(1, 1, 0), (1, 0, 1)\}$.`,
        steps: [
          String.raw`Keep the first vector: $\mathbf{w}_1 = \mathbf{v}_1 = (1, 1, 0)$, with squared norm $\|\mathbf{w}_1\|^2 = 1^2 + 1^2 + 0^2 = 2$.`,
          String.raw`Compute the inner product: $\langle \mathbf{v}_2, \mathbf{w}_1 \rangle = 1(1) + 0(1) + 1(0) = 1$.`,
          String.raw`Subtract the projection: $\mathbf{w}_2 = (1, 0, 1) - \frac{1}{2}(1, 1, 0) = \left(\frac{1}{2}, -\frac{1}{2}, 1\right)$.`,
          String.raw`Check orthogonality: $\langle \mathbf{w}_1, \mathbf{w}_2 \rangle = \frac{1}{2} - \frac{1}{2} + 0 = 0$.`,
          String.raw`Normalize: $\|\mathbf{w}_1\| = \sqrt{2} \implies \mathbf{u}_1 = \frac{1}{\sqrt{2}}(1, 1, 0)$. Scaling $2\mathbf{w}_2 = (1, -1, 2)$ clears fractions and has norm $\sqrt{1 + 1 + 4} = \sqrt{6}$, giving $\mathbf{u}_2 = \frac{1}{\sqrt{6}}(1, -1, 2)$.`,
        ],
        finalAnswer: String.raw`$\mathbf{u}_1 = \frac{1}{\sqrt{2}}(1, 1, 0)$, $\mathbf{u}_2 = \frac{1}{\sqrt{6}}(1, -1, 2)$.`,
      },
      {
        id: 'ch5-t4-ex-02',
        title: 'Full Three-Vector Gram-Schmidt in ℝ³',
        problem: String.raw`Apply Gram-Schmidt under the standard inner product to turn $\mathbf{v}_1 = (1, 1, 1)$, $\mathbf{v}_2 = (1, 1, 0)$, and $\mathbf{v}_3 = (1, 0, 0)$ into an orthonormal basis for $\mathbb{R}^3$.`,
        steps: [
          String.raw`Step 1: $\mathbf{w}_1 = (1, 1, 1)$ with $\|\mathbf{w}_1\|^2 = 1 + 1 + 1 = 3$.`,
          String.raw`Step 2: $\langle \mathbf{v}_2, \mathbf{w}_1 \rangle = 1 + 1 + 0 = 2$, so $\mathbf{w}_2 = (1, 1, 0) - \frac{2}{3}(1, 1, 1) = \left(\frac{1}{3}, \frac{1}{3}, -\frac{2}{3}\right)$. Check: $\langle \mathbf{w}_1, \mathbf{w}_2 \rangle = \frac{1 + 1 - 2}{3} = 0$. Squared norm: $\|\mathbf{w}_2\|^2 = \frac{1 + 1 + 4}{9} = \frac{2}{3}$.`,
          String.raw`Step 3: $\langle \mathbf{v}_3, \mathbf{w}_1 \rangle = 1$ and $\langle \mathbf{v}_3, \mathbf{w}_2 \rangle = \frac{1}{3}$. Subtract both projections: $\mathbf{w}_3 = (1, 0, 0) - \frac{1}{3}(1, 1, 1) - \frac{1/3}{2/3}\left(\frac{1}{3}, \frac{1}{3}, -\frac{2}{3}\right) = (1, 0, 0) - \left(\frac{1}{3}, \frac{1}{3}, \frac{1}{3}\right) - \left(\frac{1}{6}, \frac{1}{6}, -\frac{1}{3}\right) = \left(\frac{1}{2}, -\frac{1}{2}, 0\right)$.`,
          String.raw`Orthogonality checks: $\langle \mathbf{w}_1, \mathbf{w}_3 \rangle = \frac{1}{2} - \frac{1}{2} = 0$ and $\langle \mathbf{w}_2, \mathbf{w}_3 \rangle = \frac{1}{6} - \frac{1}{6} = 0$.`,
          String.raw`Normalize: $\mathbf{u}_1 = \frac{1}{\sqrt{3}}(1, 1, 1)$. Scaling $3\mathbf{w}_2 = (1, 1, -2)$ gives norm $\sqrt{6}$, so $\mathbf{u}_2 = \frac{1}{\sqrt{6}}(1, 1, -2)$. Scaling $2\mathbf{w}_3 = (1, -1, 0)$ gives norm $\sqrt{2}$, so $\mathbf{u}_3 = \frac{1}{\sqrt{2}}(1, -1, 0)$.`,
        ],
        finalAnswer: String.raw`$\mathbf{u}_1 = \frac{1}{\sqrt{3}}(1, 1, 1)$, $\mathbf{u}_2 = \frac{1}{\sqrt{6}}(1, 1, -2)$, $\mathbf{u}_3 = \frac{1}{\sqrt{2}}(1, -1, 0)$.`,
      },
      {
        id: 'ch5-t4-ex-03',
        title: 'Gram-Schmidt in P₂(ℝ) (Legendre Polynomials)',
        problem: String.raw`On $P_2(\mathbb{R})$ with $\langle p, q \rangle = \int_{-1}^1 p(x)q(x)\,dx$, apply Gram-Schmidt to the standard basis $\{1, x, x^2\}$ to obtain both an orthogonal and an orthonormal basis.`,
        steps: [
          String.raw`Step 1: $w_1(x) = 1$, with $\|w_1\|^2 = \int_{-1}^1 1\,dx = 2$.`,
          String.raw`Step 2: $\langle x, w_1 \rangle = \int_{-1}^1 x\,dx = 0$ (odd function), so $w_2(x) = x$ and $\|w_2\|^2 = \int_{-1}^1 x^2\,dx = \frac{2}{3}$.`,
          String.raw`Step 3: $\langle x^2, w_1 \rangle = \int_{-1}^1 x^2\,dx = \frac{2}{3}$ and $\langle x^2, w_2 \rangle = \int_{-1}^1 x^3\,dx = 0$. Subtracting yields $w_3(x) = x^2 - \frac{2/3}{2}(1) - 0 = x^2 - \frac{1}{3}$.`,
          String.raw`Orthogonality checks: $\langle w_3, w_1 \rangle = \int_{-1}^1 \left(x^2 - \frac{1}{3}\right)dx = \frac{2}{3} - \frac{2}{3} = 0$ and $\langle w_3, w_2 \rangle = \int_{-1}^1 \left(x^3 - \frac{x}{3}\right)dx = 0$. Orthogonal basis: $\left\{1, x, x^2 - \frac{1}{3}\right\}$.`,
          String.raw`Norms and orthonormal basis: $\|w_1\| = \sqrt{2}$, $\|w_2\| = \sqrt{\frac{2}{3}}$, and $\|w_3\|^2 = \int_{-1}^1 \left(x^4 - \frac{2}{3}x^2 + \frac{1}{9}\right)dx = 2\left(\frac{1}{5} - \frac{2}{9} + \frac{1}{9}\right) = \frac{8}{45}$. Rescaling to $3w_3(x) = 3x^2 - 1$ gives $\|3w_3\|^2 = 9\cdot\frac{8}{45} = \frac{8}{5}$, so $u_3(x) = \sqrt{\frac{5}{8}}(3x^2 - 1)$.`,
        ],
        finalAnswer: String.raw`Orthogonal: $\left\{1,\; x,\; x^2 - \frac{1}{3}\right\}$. Orthonormal: $\left\{\frac{1}{\sqrt{2}},\; \sqrt{\frac{3}{2}}\,x,\; \sqrt{\frac{5}{8}}(3x^2 - 1)\right\}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch5-t4-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Apply Gram-Schmidt to $\mathbf{v}_1 = (3, 4)$ and $\mathbf{v}_2 = (1, 0)$ to obtain an orthonormal basis for $\mathbb{R}^2$.`,
        steps: [
          String.raw`$\mathbf{w}_1 = (3, 4)$, $\|\mathbf{w}_1\|^2 = 9 + 16 = 25$.`,
          String.raw`$\langle \mathbf{v}_2, \mathbf{w}_1 \rangle = 3 \implies \mathbf{w}_2 = (1, 0) - \frac{3}{25}(3, 4) = \left(\frac{16}{25}, -\frac{12}{25}\right) = \frac{4}{25}(4, -3)$.`,
          String.raw`Check: $\langle (3, 4), (4, -3) \rangle = 12 - 12 = 0$.`,
          String.raw`Normalizing gives $\mathbf{u}_1 = \left(\frac{3}{5}, \frac{4}{5}\right)$ and $\mathbf{u}_2 = \left(\frac{4}{5}, -\frac{3}{5}\right)$.`,
        ],
        answer: String.raw`$\mathbf{u}_1 = \left(\frac{3}{5}, \frac{4}{5}\right)$, $\mathbf{u}_2 = \left(\frac{4}{5}, -\frac{3}{5}\right)$.`,
      },
      {
        id: 'ch5-t4-try-02',
        difficulty: 'Orta',
        prompt: String.raw`Use Gram-Schmidt to find an orthonormal basis for $\operatorname{span}\{(1, 2, 2), (3, 0, 3)\}$ in $\mathbb{R}^3$.`,
        steps: [
          String.raw`$\mathbf{w}_1 = (1, 2, 2)$, $\|\mathbf{w}_1\|^2 = 1 + 4 + 4 = 9$.`,
          String.raw`$\langle \mathbf{v}_2, \mathbf{w}_1 \rangle = 3 + 0 + 6 = 9 \implies \mathbf{w}_2 = (3, 0, 3) - \frac{9}{9}(1, 2, 2) = (2, -2, 1)$.`,
          String.raw`Check: $\langle (1, 2, 2), (2, -2, 1) \rangle = 2 - 4 + 2 = 0$.`,
          String.raw`Norms: $\|\mathbf{w}_1\| = 3$ and $\|\mathbf{w}_2\| = \sqrt{4 + 4 + 1} = 3$. Thus $\mathbf{u}_1 = \left(\frac{1}{3}, \frac{2}{3}, \frac{2}{3}\right)$ and $\mathbf{u}_2 = \left(\frac{2}{3}, -\frac{2}{3}, \frac{1}{3}\right)$.`,
        ],
        answer: String.raw`$\mathbf{u}_1 = \left(\frac{1}{3}, \frac{2}{3}, \frac{2}{3}\right)$, $\mathbf{u}_2 = \left(\frac{2}{3}, -\frac{2}{3}, \frac{1}{3}\right)$.`,
      },
      {
        id: 'ch5-t4-try-03',
        difficulty: 'Orta',
        prompt: String.raw`In $P_1(\mathbb{R})$ with $\langle p, q \rangle = \int_0^1 p(x)q(x)\,dx$, apply Gram-Schmidt to $\{1, x\}$ to obtain an orthonormal basis.`,
        steps: [
          String.raw`$w_1(x) = 1$, $\|w_1\|^2 = \int_0^1 1\,dx = 1$.`,
          String.raw`$\langle x, w_1 \rangle = \int_0^1 x\,dx = \frac{1}{2} \implies w_2(x) = x - \frac{1}{2}$. Check: $\int_0^1 \left(x - \frac{1}{2}\right)dx = 0$.`,
          String.raw`$\|w_2\|^2 = \int_0^1 \left(x^2 - x + \frac{1}{4}\right)dx = \frac{1}{3} - \frac{1}{2} + \frac{1}{4} = \frac{1}{12} \implies \|w_2\| = \frac{1}{2\sqrt{3}}$.`,
          String.raw`Normalize: $u_1(x) = 1$ and $u_2(x) = 2\sqrt{3}\left(x - \frac{1}{2}\right) = \sqrt{3}(2x - 1)$.`,
        ],
        answer: String.raw`$u_1(x) = 1$, $u_2(x) = \sqrt{3}(2x - 1)$.`,
      },
      {
        id: 'ch5-t4-try-04',
        difficulty: 'İleri',
        prompt: String.raw`On $\mathbb{R}^2$ equipped with the weighted inner product $\langle \mathbf{x}, \mathbf{y} \rangle = 2x_1 y_1 + x_2 y_2$, apply Gram-Schmidt to $\mathbf{v}_1 = (1, 1)$ and $\mathbf{v}_2 = (1, 0)$ to build an orthonormal basis.`,
        hint: String.raw`Compute every inner product and norm using the given weighted formula, not the standard dot product.`,
        steps: [
          String.raw`$\mathbf{w}_1 = (1, 1)$, with weighted squared norm $\|\mathbf{w}_1\|^2 = 2(1)^2 + 1^2 = 3$.`,
          String.raw`$\langle \mathbf{v}_2, \mathbf{w}_1 \rangle = 2(1)(1) + 0(1) = 2 \implies \mathbf{w}_2 = (1, 0) - \frac{2}{3}(1, 1) = \left(\frac{1}{3}, -\frac{2}{3}\right)$.`,
          String.raw`Weighted orthogonality check: $\langle \mathbf{w}_1, \mathbf{w}_2 \rangle = 2(1)\left(\frac{1}{3}\right) + 1\left(-\frac{2}{3}\right) = 0$.`,
          String.raw`Normalize: $\|\mathbf{w}_1\| = \sqrt{3} \implies \mathbf{u}_1 = \frac{1}{\sqrt{3}}(1, 1)$. Scaling $3\mathbf{w}_2 = (1, -2)$ gives weighted norm $\sqrt{2(1)^2 + (-2)^2} = \sqrt{6}$, so $\mathbf{u}_2 = \frac{1}{\sqrt{6}}(1, -2)$.`,
        ],
        answer: String.raw`$\mathbf{u}_1 = \frac{1}{\sqrt{3}}(1, 1)$, $\mathbf{u}_2 = \frac{1}{\sqrt{6}}(1, -2)$.`,
      },
    ],
  },
];
