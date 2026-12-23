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
        text: String.raw`The familiar **dot product** ($x_1 y_1 + x_2 y_2$) in $\mathbb{R}^2$ or $\mathbb{R}^3$ is really just one example of a much bigger idea. How do you measure the "length" of a polynomial or the "angle" between two matrices? An inner product generalizes the dot product so the entire geometry of lengths, distances, orthogonality, and angles works inside abstract vector spaces too.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Real Inner Product and Inner Product Space',
        body: [
          String.raw`Let $V$ be a real vector space. A function $\langle \mathbf{x}, \mathbf{y} \rangle : V \times V \to \mathbb{R}$ satisfying the four axioms below is an **inner product**, and $(V, \langle \cdot, \cdot \rangle)$ is an **inner product space**:`,
        ],
        latex: String.raw`\begin{aligned}
1.\ & \langle \mathbf{x}, \mathbf{y} \rangle = \langle \mathbf{y}, \mathbf{x} \rangle \quad \text{(symmetry)} \\
2.\ & \langle \mathbf{x} + \mathbf{y}, \mathbf{z} \rangle = \langle \mathbf{x}, \mathbf{z} \rangle + \langle \mathbf{y}, \mathbf{z} \rangle \quad \text{(additivity)} \\
3.\ & \langle c\mathbf{x}, \mathbf{y} \rangle = \langle \mathbf{x}, c\mathbf{y} \rangle = c\langle \mathbf{x}, \mathbf{y} \rangle \quad \text{(homogeneity, } c \in \mathbb{R}\text{)} \\
4.\ & \langle \mathbf{x}, \mathbf{x} \rangle \ge 0 \quad \text{and} \quad \langle \mathbf{x}, \mathbf{x} \rangle = 0 \iff \mathbf{x} = \mathbf{0} \quad \text{(positive definiteness)}
\end{aligned}`,
      },
      {
        type: 'table',
        headers: ['Axiom', 'What It Means Intuitively'],
        rows: [
          ['1. Symmetry', String.raw`Measuring $\mathbf{x}$ against $\mathbf{y}$ gives the same number as $\mathbf{y}$ against $\mathbf{x}$; order does not matter.`],
          ['2–3. Linearity', String.raw`Addition and scalar multiplication pull straight out: $\langle \alpha\mathbf{x} + \beta\mathbf{y}, \mathbf{z} \rangle = \alpha\langle \mathbf{x}, \mathbf{z} \rangle + \beta\langle \mathbf{y}, \mathbf{z} \rangle$.`],
          ['4. Positive definiteness', String.raw`A vector paired with itself acts like squared length: it can **never be negative** and equals $0$ only for the zero vector.`],
        ],
        caption: String.raw`Axiom 4 explains why negative weights are forbidden in weighted dot products: if any weight had $w_i < 0$, the basis vector $\mathbf{e}_i$ would give $\langle \mathbf{e}_i, \mathbf{e}_i \rangle = w_i < 0$.`,
      },
      {
        type: 'heading',
        text: 'What inner products look like in three classic spaces',
      },
      {
        type: 'table',
        headers: ['Space', 'Standard Inner Product', 'Quick Micro-Example'],
        rows: [
          [
            String.raw`$\mathbb{R}^n$ (Euclidean / Weighted)`,
            String.raw`$\langle \mathbf{x}, \mathbf{y} \rangle = \sum_{i=1}^n x_i y_i$ (or $\sum w_i x_i y_i$ with $w_i > 0$)`,
            String.raw`With $2x_1y_1 + 5x_2y_2$ on $(1,-1)$ and $(3,1)$: $2(1)(3)+5(-1)(1)=1$.`,
          ],
          [
            String.raw`$P_n(\mathbb{R})$ (Integral)`,
            String.raw`$\langle p(x), q(x) \rangle = \int_0^1 p(x)q(x)\,dx$ (or on $[a,b]$)`,
            String.raw`For $p(x)=1$, $q(x)=x$: $\int_0^1 x\,dx = \left[\frac{x^2}{2}\right]_0^1 = \frac{1}{2}$.`,
          ],
          [
            String.raw`$M_{n\times n}(\mathbb{R})$ (Frobenius)`,
            String.raw`$\langle A, B \rangle = \sum_{i=1}^n \sum_{j=1}^n a_{ij} b_{ij} = \operatorname{tr}(B^T A)$`,
            String.raw`$\begin{bmatrix}1 & 0\\2 & -1\end{bmatrix}$ and $\begin{bmatrix}3 & 4\\1 & 2\end{bmatrix}$: $3+0+2-2=3$.`,
          ],
        ],
        caption: 'The Frobenius inner product is simply what you get by flattening both matrices into long vectors and taking their dot product.',
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Exam Recipe: Testing Whether a Formula Is an Inner Product',
        body: [
          String.raw`1. **Test positive definiteness first!** Most non-inner-products break here (minus signs, or missing variables like $x_1 y_1$ where $\langle (0,1),(0,1)\rangle = 0$ even though $(0,1)\ne\mathbf{0}$).`,
          String.raw`2. **Scan for constants or powers:** Constant terms like $x_1 y_1 + 1$ break $\langle \mathbf{0}, \mathbf{0}\rangle = 0$; powers like $x_1^2 y_1$ break homogeneity.`,
          String.raw`3. **One counterexample disproves it:** To answer "No," show one concrete vector pair violating one axiom.`,
          String.raw`4. **General variables prove it:** To answer "Yes," verify all four axioms with arbitrary vectors, not a single example.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch5-t1-ex-01',
        title: 'Integral Inner Product on Polynomials',
        problem: String.raw`On $P_2(\mathbb{R})$ with $\langle p, q \rangle = \int_0^1 p(x)q(x)\,dx$, compute $\langle p, q \rangle$ for $p(x) = x^2 + 1$ and $q(x) = 3x - 2$.`,
        steps: [
          String.raw`Expand the polynomial product by distribution: $p(x)q(x) = (x^2 + 1)(3x - 2) = 3x^3 - 2x^2 + 3x - 2$.`,
          String.raw`Apply the integral inner product $\langle p, q \rangle = \int_0^1 p(x)q(x)\,dx$ and integrate term by term: $\left[\frac{3}{4}x^4 - \frac{2}{3}x^3 + \frac{3}{2}x^2 - 2x\right]_0^1$.`,
          String.raw`Evaluate at the bounds $x = 1$ and $x = 0$: $\left(\frac{3}{4} - \frac{2}{3} + \frac{3}{2} - 2\right) - 0$.`,
          String.raw`Use common denominator $12$: $\frac{9}{12} - \frac{8}{12} + \frac{18}{12} - \frac{24}{12} = \frac{9 - 8 + 18 - 24}{12} = -\frac{5}{12}$.`,
        ],
        finalAnswer: String.raw`$\langle p, q \rangle = -\frac{5}{12}$.`,
      },
      {
        id: 'ch5-t1-ex-02',
        title: 'Inner Product of Matrices',
        problem: String.raw`$$A = \begin{bmatrix} 2 & -1 \\ 3 & 0 \end{bmatrix}, \quad B = \begin{bmatrix} 4 & 5 \\ -2 & 7 \end{bmatrix}$$ Compute the standard Frobenius inner product $\langle A, B \rangle$.`,
        steps: [
          String.raw`The Frobenius inner product multiplies corresponding entries and sums them up: $\langle A, B \rangle = a_{11}b_{11} + a_{12}b_{12} + a_{21}b_{21} + a_{22}b_{22}$.`,
          String.raw`Substitute the entries of $A$ and $B$: $2(4) + (-1)(5) + 3(-2) + 0(7)$.`,
          String.raw`Evaluate the sum: $8 - 5 - 6 + 0 = -3$.`,
        ],
        finalAnswer: '$\\langle A, B \\rangle = -3$.',
      },
    ],
    tryIt: [
      {
        id: 'ch5-t1-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Does $\langle (x_1, x_2), (y_1, y_2) \rangle = x_1 y_1 - 2 x_2 y_2$ define an inner product on $\mathbb{R}^2$?`,
        hint: 'Test positive definiteness ($\\langle \\mathbf{x}, \\mathbf{x} \\rangle \\ge 0$).',
        steps: [
          String.raw`To disprove an inner product, one counterexample breaking any axiom suffices — test **positive definiteness** ($\langle \mathbf{x}, \mathbf{x} \rangle \ge 0$) first.`,
          String.raw`Pick a vector that isolates the negative term: $\mathbf{x} = (0, 1)$.`,
          String.raw`Substitute into $\langle (x_1, x_2), (y_1, y_2) \rangle = x_1 y_1 - 2 x_2 y_2$: $\langle (0, 1), (0, 1) \rangle = 0 \cdot 0 - 2(1 \cdot 1) = 0 - 2 = -2 < 0$.`,
          String.raw`Because Axiom 4 ($\langle \mathbf{x}, \mathbf{x} \rangle \ge 0$) fails, this formula is not an inner product.`,
        ],
        answer: 'No, it is not an inner product ($\\langle (0,1),(0,1)\\rangle = -2 < 0$).',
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
        text: 'Once you pick an inner product, geometry appears automatically',
      },
      {
        type: 'paragraph',
        text: String.raw`The moment a vector space has an inner product $\langle \cdot, \cdot \rangle$, you do not need separate formulas for length, distance, or angle — all three fall straight out of it. Pairing a vector with itself acts like squared length, so its square root is the **norm**, and the norm of the difference is the **distance**. Remember: **change the inner product**, and the same vector can have a completely different length and angle!`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Norm, Distance, and Angle',
        body: [
          String.raw`In an inner product space $(V, \langle \cdot, \cdot \rangle)$, three geometric quantities are defined directly from the inner product for any $\mathbf{u}, \mathbf{v} \in V$:`,
          String.raw`- **Norm ($\|\mathbf{u}\|$):** The length of a vector — the square root of its inner product with itself.`,
          String.raw`- **Distance ($d(\mathbf{u}, \mathbf{v})$):** The length of the difference vector $\mathbf{u} - \mathbf{v}$.`,
          String.raw`- **Angle ($\theta$):** For nonzero vectors, the cosine of the angle between them equals their inner product divided by the product of their lengths.`,
        ],
        latex: String.raw`\begin{aligned}
\text{Norm (vector length):} &\quad \|\mathbf{u}\| = \sqrt{\langle \mathbf{u}, \mathbf{u} \rangle} \\
\text{Distance between two vectors:} &\quad d(\mathbf{u}, \mathbf{v}) = \|\mathbf{u} - \mathbf{v}\| \\
\text{Angle between two vectors } (\theta): &\quad \cos\theta = \frac{\langle \mathbf{u}, \mathbf{v} \rangle}{\|\mathbf{u}\|\,\|\mathbf{v}\|} \qquad (\mathbf{u}, \mathbf{v} \ne \mathbf{0})
\end{aligned}`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Cauchy-Schwarz Inequality (Why Angles Are Well-Defined)',
        body: [
          String.raw`For any two vectors $\mathbf{u}, \mathbf{v}$ in an inner product space:`,
          String.raw`Dividing both sides by $\|\mathbf{u}\|\,\|\mathbf{v}\|$ guarantees $-1 \le \frac{\langle \mathbf{u}, \mathbf{v} \rangle}{\|\mathbf{u}\|\,\|\mathbf{v}\|} \le 1$. That is the exact reason $\cos\theta$ always stays in $[-1, 1]$ and angles are **well-defined** even for polynomials and matrices! Exact equality ($|\langle \mathbf{u}, \mathbf{v}\rangle| = \|\mathbf{u}\|\,\|\mathbf{v}\|$) holds if and only if $\mathbf{u}$ and $\mathbf{v}$ are **linearly dependent** (scalar multiples of each other).`,
        ],
        latex: String.raw`|\langle \mathbf{u}, \mathbf{v} \rangle| \le \|\mathbf{u}\| \cdot \|\mathbf{v}\|`,
      },
      {
        type: 'paragraph',
        text: String.raw`**Quick numeric check:** For the parallel vectors $\mathbf{u} = (1, 2)$ and $\mathbf{v} = (2, 4)$, $|\langle \mathbf{u}, \mathbf{v}\rangle| = |2 + 8| = 10$ and $\|\mathbf{u}\|\,\|\mathbf{v}\| = \sqrt{5}\cdot 2\sqrt{5} = 10$ — exact equality ($\theta = 0^\circ$). Meanwhile, for $\mathbf{a} = (3, 0)$ and $\mathbf{b} = (0, 4)$, $\|\mathbf{a}\| = 3$, $\|\mathbf{b}\| = 4$, $d(\mathbf{a}, \mathbf{b}) = \|(3, -4)\| = \sqrt{9 + 16} = 5$, and $\langle \mathbf{a}, \mathbf{b}\rangle = 0$ gives $\theta = 90^\circ$.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Norm and Distance Properties (Including Triangle Inequality)',
        body: [
          String.raw`1. $\|\mathbf{u}\| \ge 0$, and $\|\mathbf{u}\| = 0 \iff \mathbf{u} = \mathbf{0}$.`,
          String.raw`2. $\|c\mathbf{u}\| = |c|\,\|\mathbf{u}\|$ (scaling by $-3$ flips direction, while length multiplies by $|{-3}| = 3$).`,
          String.raw`3. **Triangle inequality:** $\|\mathbf{u} + \mathbf{v}\| \le \|\mathbf{u}\| + \|\mathbf{v}\|$. Geometrically, **"a detour is never shorter than a straight line"** (for $\mathbf{a}=(3,0), \mathbf{b}=(0,4)$: $\|\mathbf{a}+\mathbf{b}\| = 5 \le 3 + 4 = 7$).`,
          String.raw`4. **Metric properties:** $d(\mathbf{u},\mathbf{v}) \ge 0$; $d(\mathbf{u},\mathbf{v}) = 0 \iff \mathbf{u} = \mathbf{v}$; $d(\mathbf{u},\mathbf{v}) = d(\mathbf{v},\mathbf{u})$; $d(\mathbf{u},\mathbf{w}) \le d(\mathbf{u},\mathbf{v}) + d(\mathbf{v},\mathbf{w})$.`,
        ],
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Exam Recipe: Orthogonality, Angles, and Common Pitfalls',
        body: [
          String.raw`1. **Checking orthogonality?** Skip computing norms completely — just check whether $\langle \mathbf{u}, \mathbf{v} \rangle = 0$.`,
          String.raw`2. **Finding an angle?** Compute $\langle \mathbf{u}, \mathbf{v} \rangle$, $\|\mathbf{u}\|$, $\|\mathbf{v}\|$, then form $\cos\theta$. If the ratio lands outside $[-1, 1]$, you made an arithmetic slip!`,
          String.raw`3. **Common mistake:** Dropping the absolute value in $\|c\mathbf{u}\| = |c|\,\|\mathbf{u}\|$ ($\|{-2}\mathbf{u}\| = 2\|\mathbf{u}\|$, never $-2\|\mathbf{u}\|$).`,
          String.raw`4. **Common mistake:** Using $\mathbf{u} + \mathbf{v}$ instead of $\mathbf{u} - \mathbf{v}$ for distance, or forgetting the square root ($\langle \mathbf{u}, \mathbf{u}\rangle = \|\mathbf{u}\|^2$, not $\|\mathbf{u}\|$).`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch5-t2-ex-01',
        title: 'Distance and Angle Between Vectors',
        problem: String.raw`With the standard inner product on $\mathbb{R}^3$, find the distance and angle $\theta$ between $\mathbf{u} = (1, 1, 0)$ and $\mathbf{v} = (1, 0, 1)$.`,
        steps: [
          String.raw`By the distance formula $d(\mathbf{u}, \mathbf{v}) = \|\mathbf{u} - \mathbf{v}\|$, first compute the difference vector: $\mathbf{u} - \mathbf{v} = (1-1,\; 1-0,\; 0-1) = (0, 1, -1)$.`,
          String.raw`Take its norm: $d(\mathbf{u}, \mathbf{v}) = \sqrt{0^2 + 1^2 + (-1)^2} = \sqrt{0 + 1 + 1} = \sqrt{2}$.`,
          String.raw`Inner product (standard dot product): $\langle \mathbf{u}, \mathbf{v} \rangle = u_1 v_1 + u_2 v_2 + u_3 v_3 = 1(1) + 1(0) + 0(1) = 1$.`,
          String.raw`Norms ($\|\mathbf{x}\| = \sqrt{\langle \mathbf{x}, \mathbf{x} \rangle}$): $\|\mathbf{u}\| = \sqrt{1^2 + 1^2 + 0^2} = \sqrt{2}$ and $\|\mathbf{v}\| = \sqrt{1^2 + 0^2 + 1^2} = \sqrt{2}$.`,
          String.raw`Angle formula: $\cos\theta = \frac{\langle \mathbf{u}, \mathbf{v} \rangle}{\|\mathbf{u}\|\,\|\mathbf{v}\|} = \frac{1}{\sqrt{2}\cdot\sqrt{2}} = \frac{1}{2}$. Since $\cos(60^\circ) = \frac{1}{2}$, we get $\theta = 60^\circ = \frac{\pi}{3}$ radians.`,
        ],
        finalAnswer: String.raw`$d(\mathbf{u}, \mathbf{v}) = \sqrt{2}$, $\theta = 60^\circ$ ($\pi/3$).`,
      },
    ],
    tryIt: [
      {
        id: 'ch5-t2-try-01',
        difficulty: 'Orta',
        prompt: String.raw`Compute the Frobenius norm $\|K\|$ of $$K = \begin{bmatrix} 1 & -2 \\ 2 & 4 \end{bmatrix} \in M_{2\times 2}(\mathbb{R}).$$`,
        steps: [
          String.raw`By definition, $\|K\| = \sqrt{\langle K, K \rangle}$; under the Frobenius inner product, that is the square root of the sum of squared entries: $\sqrt{k_{11}^2 + k_{12}^2 + k_{21}^2 + k_{22}^2}$.`,
          String.raw`Substitute the entries of $K$: $\|K\| = \sqrt{1^2 + (-2)^2 + 2^2 + 4^2} = \sqrt{1 + 4 + 4 + 16}$.`,
          String.raw`Take the square root: $\|K\| = \sqrt{25} = 5$.`,
        ],
        answer: '$\\|K\\| = 5$.',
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
        text: 'Why orthogonal bases are a superpower in linear algebra',
      },
      {
        type: 'paragraph',
        text: String.raw`In an ordinary basis, finding a vector's coordinates means setting up a linear system and running Gaussian elimination. When the basis vectors are **orthogonal (perpendicular)**, that entire system vanishes: every coordinate comes from a single independent inner product! On top of that, you get the generalized Pythagorean theorem and automatic linear independence for free.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Orthogonal and Orthonormal Sets',
        body: [
          String.raw`- Two vectors with $\langle \mathbf{u}, \mathbf{v} \rangle = 0$ are **orthogonal** ($\mathbf{u} \perp \mathbf{v}$).`,
          String.raw`- A set $S$ is **orthogonal** if every pair of distinct vectors in $S$ is orthogonal.`,
          String.raw`- An orthogonal set where every vector has unit length ($\|\mathbf{v}_i\| = 1$) is **orthonormal**.`,
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Pythagorean Theorem, Independence, and Coordinates',
        body: [
          String.raw`1. **Pythagorean Theorem:** If $\mathbf{u} \perp \mathbf{v}$, then $\|\mathbf{u} + \mathbf{v}\|^2 = \|\mathbf{u}\|^2 + \|\mathbf{v}\|^2$. (The cross term $\langle \mathbf{u}, \mathbf{v} \rangle = 0$ drops out in *every* inner product space!)`,
          String.raw`2. **Independence:** Every orthogonal set of **nonzero** vectors is necessarily **linearly independent**. Intuitively, each vector points in a completely fresh direction unreachable by combining the others.`,
          String.raw`3. **Orthogonal and Orthonormal Coordinates:** If $S = \{\mathbf{v}_1, \dots, \mathbf{v}_n\}$ is a nonzero **orthogonal basis**, any $\mathbf{u} \in V$ expands directly via inner products without solving a linear system:`,
          String.raw`In particular, if $S$ is **orthonormal** ($\|\mathbf{v}_i\| = 1$), the denominators become $1$ and the expansion simplifies to $\mathbf{u} = \sum_{i=1}^n \langle \mathbf{u}, \mathbf{v}_i \rangle \mathbf{v}_i$.`,
        ],
        latex: String.raw`\begin{aligned}
\text{Orthogonal basis } (\mathbf{v}_i \perp \mathbf{v}_j): &\quad \mathbf{u} = \sum_{i=1}^{n} \frac{\langle \mathbf{u}, \mathbf{v}_i \rangle}{\|\mathbf{v}_i\|^2}\,\mathbf{v}_i \\
\text{Orthonormal basis } (\|\mathbf{v}_i\| = 1): &\quad \mathbf{u} = \sum_{i=1}^{n} \langle \mathbf{u}, \mathbf{v}_i \rangle\,\mathbf{v}_i
\end{aligned}`,
      },
      {
        type: 'table',
        headers: ['Feature', 'Orthogonal Basis', 'Orthonormal Basis'],
        rows: [
          ['Pairwise perpendicular', String.raw`$\langle \mathbf{v}_i, \mathbf{v}_j \rangle = 0$ ($i \ne j$)`, String.raw`$\langle \mathbf{u}_i, \mathbf{u}_j \rangle = 0$ ($i \ne j$)`],
          ['Vector lengths', String.raw`Any positive length ($\mathbf{v}_i \ne \mathbf{0}$)`, String.raw`Always $\|\mathbf{u}_i\| = 1$`],
          ['Coordinate formula $c_i$', String.raw`$\dfrac{\langle \mathbf{u}, \mathbf{v}_i \rangle}{\|\mathbf{v}_i\|^2}$ (**denominator needed!**)`, String.raw`$\langle \mathbf{u}, \mathbf{u}_i \rangle$ (**no denominator!**)`],
        ],
      },
      {
        type: 'heading',
        text: 'Quick micro-example (orthogonal, not orthonormal)',
      },
      {
        type: 'paragraph',
        text: String.raw`Take $\mathbf{v}_1 = (1, 1)$ and $\mathbf{v}_2 = (1, -1)$. They are orthogonal since $\langle \mathbf{v}_1, \mathbf{v}_2 \rangle = 1 - 1 = 0$, and Pythagoras checks out on $\mathbf{v}_1 + \mathbf{v}_2 = (2, 0)$: $4 = 2 + 2$. Because $\|\mathbf{v}_1\|^2 = 2$ and $\|\mathbf{v}_2\|^2 = 2$, they are **not orthonormal**. To expand $\mathbf{u} = (4, 2)$: $c_1 = \frac{\langle (4,2), (1,1)\rangle}{2} = \frac{6}{2} = 3$ and $c_2 = \frac{\langle (4,2), (1,-1)\rangle}{2} = \frac{2}{2} = 1$. Check: $3(1,1) + 1(1,-1) = (4, 2)$!`,
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Common Exam Traps',
        body: [
          String.raw`1. **Squared norm in the denominator!** For an orthogonal basis, divide by $\|\mathbf{v}_i\|^2$, **not** $\|\mathbf{v}_i\|$ (no square root!).`,
          String.raw`2. **Zero-vector trap:** The zero vector is orthogonal to everything, yet $\{\mathbf{0}, \mathbf{v}\}$ is **linearly dependent**. Never forget the "nonzero" requirement.`,
          String.raw`3. **Check every pair:** With 3 vectors, checking $\mathbf{v}_1 \perp \mathbf{v}_2$ and $\mathbf{v}_2 \perp \mathbf{v}_3$ is not enough — you must also check $\mathbf{v}_1 \perp \mathbf{v}_3$.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch5-t3-ex-01',
        title: 'Coordinates in an Orthonormal Basis',
        problem: String.raw`Find the coordinates of $\mathbf{v} = (5, 0)$ relative to the orthonormal basis $S = \left\{\left(\frac{3}{5}, \frac{4}{5}\right),\; \left(-\frac{4}{5}, \frac{3}{5}\right)\right\}$.`,
        steps: [
          String.raw`Because $S = \{\mathbf{u}_1, \mathbf{u}_2\}$ is **orthonormal** ($\|\mathbf{u}_1\| = \|\mathbf{u}_2\| = 1$), the coordinate formula simplifies to $c_i = \langle \mathbf{v}, \mathbf{u}_i \rangle$ with no denominator.`,
          String.raw`First coordinate: $c_1 = \langle (5, 0), (\frac{3}{5}, \frac{4}{5}) \rangle = 5\left(\frac{3}{5}\right) + 0\left(\frac{4}{5}\right) = 3$.`,
          String.raw`Second coordinate: $c_2 = \langle (5, 0), (-\frac{4}{5}, \frac{3}{5}) \rangle = 5\left(-\frac{4}{5}\right) + 0\left(\frac{3}{5}\right) = -4$.`,
          String.raw`Check ($c_1\mathbf{u}_1 + c_2\mathbf{u}_2 = \mathbf{v}$): $3\left(\frac{3}{5}, \frac{4}{5}\right) - 4\left(-\frac{4}{5}, \frac{3}{5}\right) = \left(\frac{9 + 16}{5},\; \frac{12 - 12}{5}\right) = (5, 0)$.`,
        ],
        finalAnswer: String.raw`$[\mathbf{v}]_S = (3, -4)$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch5-t3-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Find $k$ so that $\mathbf{a} = (2, -1, 3)$ and $\mathbf{b} = (1, k, -1)$ are orthogonal.`,
        steps: [
          String.raw`Orthogonality requires $\mathbf{a} \perp \mathbf{b} \iff \langle \mathbf{a}, \mathbf{b} \rangle = 0$.`,
          String.raw`Expand the standard dot product: $\langle \mathbf{a}, \mathbf{b} \rangle = 2(1) + (-1)(k) + 3(-1) = 2 - k - 3 = -k - 1$.`,
          String.raw`Set equal to zero and solve: $-k - 1 = 0 \implies k = -1$.`,
        ],
        answer: '$k = -1$.',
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
        text: 'How to straighten a tilted basis step by step',
      },
      {
        type: 'paragraph',
        text: String.raw`If someone hands you a skewed basis $\{\mathbf{v}_1, \mathbf{v}_2, \dots, \mathbf{v}_n\}$, the **Gram-Schmidt process** converts it into a clean **orthogonal** (and optionally **orthonormal**) basis without changing the subspace it spans. The geometric idea is a single sentence: **subtract the shadow, keep the perpendicular piece!**`,
      },
      {
        type: 'list',
        ordered: true,
        items: [
          String.raw`Keep the first direction as-is: $\mathbf{w}_1 = \mathbf{v}_1$.`,
          String.raw`Find the **projection (shadow)** of $\mathbf{v}_2$ onto $\mathbf{w}_1$ and subtract it from $\mathbf{v}_2$; only the piece perpendicular to $\mathbf{w}_1$ survives ($\mathbf{w}_2$).`,
          String.raw`For $\mathbf{v}_3$, subtract its shadows along both $\mathbf{w}_1$ and $\mathbf{w}_2$; the leftover piece $\mathbf{w}_3$ is perpendicular to both.`,
          String.raw`Once every $\mathbf{w}_k$ is orthogonal, divide each by its own length to get the unit-length orthonormal basis $\mathbf{u}_k = \frac{\mathbf{w}_k}{\|\mathbf{w}_k\|}$.`,
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Gram-Schmidt Algorithm',
        body: [
          String.raw`Here $\{\mathbf{v}_1, \dots, \mathbf{v}_n\}$ is the **given basis** (or linearly independent set), $\mathbf{w}_1, \dots, \mathbf{w}_n$ are the **orthogonalized vectors**, and $\mathbf{u}_1, \dots, \mathbf{u}_n$ are the final **unit-length (orthonormal) vectors**:`,
          String.raw`There are two equivalent ways to run the algorithm: (a) **Orthogonalize first, normalize at the end** (recommended by hand to avoid square roots in intermediate steps), or (b) **Normalize at every step** ($\mathbf{u}_j = \mathbf{w}_j / \|\mathbf{w}_j\|$) and subtract $\sum_{j=1}^{k-1} \langle \mathbf{v}_k, \mathbf{u}_j \rangle \mathbf{u}_j$. At every step, $\operatorname{span}\{\mathbf{w}_1,\dots,\mathbf{w}_k\} = \operatorname{span}\{\mathbf{v}_1,\dots,\mathbf{v}_k\}$.`,
        ],
        latex: String.raw`\begin{aligned}
\mathbf{w}_1 &= \mathbf{v}_1 && \text{(1st orthogonal vector — keep as is)} \\
\mathbf{w}_2 &= \mathbf{v}_2 - \frac{\langle \mathbf{v}_2, \mathbf{w}_1 \rangle}{\|\mathbf{w}_1\|^2}\mathbf{w}_1 && \text{(2nd orthogonal vector — subtract shadow)} \\
\mathbf{w}_k &= \mathbf{v}_k - \sum_{j=1}^{k-1} \frac{\langle \mathbf{v}_k, \mathbf{w}_j \rangle}{\|\mathbf{w}_j\|^2}\mathbf{w}_j && \text{(}k\text{-th orthogonal vector)} \\
\mathbf{u}_k &= \frac{\mathbf{w}_k}{\|\mathbf{w}_k\|} && \text{(normalize to unit length, } k = 1, \dots, n\text{)}
\end{aligned}`,
      },
      {
        type: 'heading',
        text: 'A 10-second geometric micro-example',
      },
      {
        type: 'paragraph',
        text: String.raw`In $\mathbb{R}^2$, take $\mathbf{v}_1 = (2, 0)$ and $\mathbf{v}_2 = (1, 3)$. Set $\mathbf{w}_1 = (2, 0)$, so $\|\mathbf{w}_1\|^2 = 4$. The shadow of $\mathbf{v}_2$ onto $\mathbf{w}_1$ is $\frac{\langle (1,3), (2,0)\rangle}{4}(2, 0) = \frac{2}{4}(2, 0) = (1, 0)$. Subtracting that shadow leaves $\mathbf{w}_2 = (1, 3) - (1, 0) = (0, 3)$, and indeed $\langle (2,0), (0,3)\rangle = 0$! Normalizing returns the standard basis $\mathbf{u}_1 = (1, 0)$, $\mathbf{u}_2 = (0, 1)$.`,
      },
      {
        type: 'callout',
        kind: 'property',
        title: 'Self-Check Checklist Before You Normalize',
        body: [
          String.raw`1. **Project onto $\mathbf{w}_j$, NOT the original $\mathbf{v}_j$!** When computing $\mathbf{w}_3$, subtract shadows onto the already orthogonalized $\mathbf{w}_1, \mathbf{w}_2$.`,
          String.raw`2. **Verify $\langle \mathbf{w}_i, \mathbf{w}_j \rangle = 0$ before dividing by norms!** It catches sign errors immediately.`,
          String.raw`3. **Fraction-clearing shortcut:** Scaling any $\mathbf{w}_k$ by a positive constant keeps its direction and orthogonality intact (e.g., rescale $(\frac{1}{2}, -\frac{1}{2}, 1)$ to $(1, -1, 2)$ before normalizing — you get the exact same $\mathbf{u}_k$).`,
        ],
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Source PDF Note (p. 132)',
        body: [
          String.raw`On page 132, the source PDF finishes the $\mathbb{R}^4$ Gram-Schmidt example through all four orthogonal vectors ($\mathbf{u}_1, \dots, \mathbf{u}_4$), their norms, and normalized vectors $\mathbf{w}_1, \dots, \mathbf{w}_4$, but omits a Chapter 5 summary and end-of-chapter exercises. This guide provides independent practice problems and review quiz questions for the chapter.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch5-t4-ex-01',
        title: 'Building an Orthonormal Basis in ℝ³',
        problem: String.raw`Use Gram-Schmidt to find an orthonormal basis for $\operatorname{span}\{(1, 1, 0), (1, 0, 1)\}$.`,
        steps: [
          String.raw`Keep the first vector: $\mathbf{w}_1 = \mathbf{v}_1 = (1, 1, 0)$, and compute its squared norm: $\|\mathbf{w}_1\|^2 = 1^2 + 1^2 + 0^2 = 2$.`,
          String.raw`Compute the inner product for the projection: $\langle \mathbf{v}_2, \mathbf{w}_1 \rangle = 1(1) + 0(1) + 1(0) = 1$.`,
          String.raw`Subtract the projection using $\mathbf{w}_2 = \mathbf{v}_2 - \frac{\langle \mathbf{v}_2, \mathbf{w}_1 \rangle}{\|\mathbf{w}_1\|^2}\mathbf{w}_1$: $\mathbf{w}_2 = (1, 0, 1) - \frac{1}{2}(1, 1, 0) = \left(\frac{1}{2}, -\frac{1}{2}, 1\right)$.`,
          String.raw`Check orthogonality before normalizing: $\langle \mathbf{w}_1, \mathbf{w}_2 \rangle = 1\left(\frac{1}{2}\right) + 1\left(-\frac{1}{2}\right) + 0(1) = \frac{1}{2} - \frac{1}{2} + 0 = 0$.`,
          String.raw`Normalize $\mathbf{w}_1$: $\|\mathbf{w}_1\| = \sqrt{2} \implies \mathbf{u}_1 = \frac{\mathbf{w}_1}{\|\mathbf{w}_1\|} = \frac{1}{\sqrt{2}}(1, 1, 0)$.`,
          String.raw`Normalize $\mathbf{w}_2$: $\|\mathbf{w}_2\| = \sqrt{\left(\frac{1}{2}\right)^2 + \left(-\frac{1}{2}\right)^2 + 1^2} = \sqrt{\frac{1}{4} + \frac{1}{4} + 1} = \sqrt{\frac{3}{2}} \implies \mathbf{u}_2 = \sqrt{\frac{2}{3}}\left(\frac{1}{2}, -\frac{1}{2}, 1\right) = \frac{1}{\sqrt{6}}(1, -1, 2)$.`,
        ],
        finalAnswer: String.raw`$\mathbf{u}_1 = \frac{1}{\sqrt{2}}(1, 1, 0)$, $\mathbf{u}_2 = \frac{1}{\sqrt{6}}(1, -1, 2)$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch5-t4-try-01',
        difficulty: 'Orta',
        prompt: String.raw`Apply Gram-Schmidt to $\mathbf{v}_1 = (3, 4)$ and $\mathbf{v}_2 = (1, 0)$ to build an orthonormal basis for $\mathbb{R}^2$.`,
        steps: [
          String.raw`Keep the first vector: $\mathbf{w}_1 = \mathbf{v}_1 = (3, 4)$, with squared norm $\|\mathbf{w}_1\|^2 = 3^2 + 4^2 = 9 + 16 = 25$.`,
          String.raw`Compute the inner product: $\langle \mathbf{v}_2, \mathbf{w}_1 \rangle = 1(3) + 0(4) = 3$.`,
          String.raw`Subtract the projection: $\mathbf{w}_2 = \mathbf{v}_2 - \frac{\langle \mathbf{v}_2, \mathbf{w}_1 \rangle}{\|\mathbf{w}_1\|^2}\mathbf{w}_1 = (1, 0) - \frac{3}{25}(3, 4) = \left(1 - \frac{9}{25},\; -\frac{12}{25}\right) = \left(\frac{16}{25}, -\frac{12}{25}\right) = \frac{4}{25}(4, -3)$.`,
          String.raw`Check orthogonality: $\langle (3, 4), (4, -3) \rangle = 12 - 12 = 0$.`,
          String.raw`Normalize: $\|\mathbf{w}_1\| = \sqrt{25} = 5 \implies \mathbf{u}_1 = \left(\frac{3}{5}, \frac{4}{5}\right)$. Since $(4, -3)$ points in the same direction as $\mathbf{w}_2$ and has norm $\sqrt{16 + 9} = 5$, we get $\mathbf{u}_2 = \left(\frac{4}{5}, -\frac{3}{5}\right)$.`,
        ],
        answer: String.raw`$\mathbf{u}_1 = \left(\frac{3}{5}, \frac{4}{5}\right)$, $\mathbf{u}_2 = \left(\frac{4}{5}, -\frac{3}{5}\right)$.`,
      },
    ],
  },
];
