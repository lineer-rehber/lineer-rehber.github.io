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
        type: 'callout',
        kind: 'definition',
        title: 'Real Inner Product and Inner Product Space',
        body: [
          'Let $V$ be a real vector space. A function $\\langle \\mathbf{x}, \\mathbf{y} \\rangle : V \\times V \\to \\mathbb{R}$ satisfying the four axioms below is an **inner product**, and $(V, \\langle \\cdot, \\cdot \\rangle)$ is an **inner product space**:',
        ],
        latex: String.raw`\begin{aligned}
1.\ & \langle \mathbf{x}, \mathbf{y} \rangle = \langle \mathbf{y}, \mathbf{x} \rangle \quad \text{(symmetry)} \\
2.\ & \langle \mathbf{x} + \mathbf{y}, \mathbf{z} \rangle = \langle \mathbf{x}, \mathbf{z} \rangle + \langle \mathbf{y}, \mathbf{z} \rangle \quad \text{(additivity)} \\
3.\ & \langle c\mathbf{x}, \mathbf{y} \rangle = \langle \mathbf{x}, c\mathbf{y} \rangle = c\langle \mathbf{x}, \mathbf{y} \rangle \quad \text{(homogeneity, } c \in \mathbb{R}\text{)} \\
4.\ & \langle \mathbf{x}, \mathbf{x} \rangle \ge 0 \quad \text{and} \quad \langle \mathbf{x}, \mathbf{x} \rangle = 0 \iff \mathbf{x} = \mathbf{0} \quad \text{(positive definiteness)}
\end{aligned}`,
      },
      {
        type: 'paragraph',
        text: 'Note: Axioms 2 and 3 combine into **linearity**: $\\langle \\alpha\\mathbf{x} + \\beta\\mathbf{y}, \\mathbf{z} \\rangle = \\alpha\\langle \\mathbf{x}, \\mathbf{z} \\rangle + \\beta\\langle \\mathbf{y}, \\mathbf{z} \\rangle$.',
      },
      {
        type: 'table',
        headers: ['Space', 'Standard Inner Product'],
        rows: [
          ['$\\mathbb{R}^n$ (Euclidean)', '$\\langle \\mathbf{x}, \\mathbf{y} \\rangle = x_1 y_1 + x_2 y_2 + \\cdots + x_n y_n$'],
          ['$P_n(\\mathbb{R})$ (Integral)', '$\\langle p(x), q(x) \\rangle = \\int_0^1 p(x)q(x)\\,dx$ (or on $[a,b]$)'],
          ['$M_{n\\times n}(\\mathbb{R})$ (Frobenius)', '$\\langle A, B \\rangle = \\sum_{i=1}^n \\sum_{j=1}^n a_{ij} b_{ij} = \\operatorname{tr}(B^T A)$'],
        ],
        caption: 'Positive weighted inner products also exist on $\\mathbb{R}^n$, e.g. $\\langle \\mathbf{x}, \\mathbf{y} \\rangle = w_1 x_1 y_1 + w_2 x_2 y_2$ ($w_1, w_2 > 0$).',
      },
    ],
    workedExamples: [
      {
        id: 'ch5-t1-ex-01',
        title: 'Integral Inner Product on Polynomials',
        problem: String.raw`On $P_2(\mathbb{R})$ with $\langle p, q \rangle = \int_0^1 p(x)q(x)\,dx$, compute $\langle p, q \rangle$ for $p(x) = x^2 + 1$ and $q(x) = 3x - 2$.`,
        steps: [
          'Multiply: $p(x)q(x) = (x^2 + 1)(3x - 2) = 3x^3 - 2x^2 + 3x - 2$.',
          'Integrate: $\\int_0^1 (3x^3 - 2x^2 + 3x - 2)\\,dx = \\left[\\frac{3}{4}x^4 - \\frac{2}{3}x^3 + \\frac{3}{2}x^2 - 2x\\right]_0^1$.',
          'Common denominator $12$: $\\frac{9 - 8 + 18 - 24}{12} = -\\frac{5}{12}$.',
        ],
        finalAnswer: String.raw`$\langle p, q \rangle = -\frac{5}{12}$.`,
      },
      {
        id: 'ch5-t1-ex-02',
        title: 'Inner Product of Matrices',
        problem: String.raw`$$A = \begin{bmatrix} 2 & -1 \\ 3 & 0 \end{bmatrix}, \quad B = \begin{bmatrix} 4 & 5 \\ -2 & 7 \end{bmatrix}$$ Compute the standard Frobenius inner product $\langle A, B \rangle$.`,
        steps: [
          '$\\langle A, B \\rangle = a_{11}b_{11} + a_{12}b_{12} + a_{21}b_{21} + a_{22}b_{22}$.',
          '$= 2(4) + (-1)(5) + 3(-2) + 0(7) = 8 - 5 - 6 + 0 = -3$.',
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
          'Pick $\\mathbf{x} = (0, 1)$.',
          '$\\langle \\mathbf{x}, \\mathbf{x} \\rangle = 0^2 - 2(1)^2 = -2 < 0$.',
          'Axiom 4 fails, so it is not an inner product.',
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
        type: 'callout',
        kind: 'definition',
        title: 'Norm, Distance, and Angle',
        body: [
          'In an inner product space $(V, \\langle \\cdot, \\cdot \\rangle)$, for any $\\mathbf{u}, \\mathbf{v} \\in V$:',
        ],
        latex: String.raw`\|\mathbf{u}\| = \sqrt{\langle \mathbf{u}, \mathbf{u} \rangle}, \qquad d(\mathbf{u}, \mathbf{v}) = \|\mathbf{u} - \mathbf{v}\|, \qquad \cos\theta = \frac{\langle \mathbf{u}, \mathbf{v} \rangle}{\|\mathbf{u}\|\,\|\mathbf{v}\|} \ (\mathbf{u},\mathbf{v}\ne \mathbf{0})`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Cauchy-Schwarz Inequality',
        body: [
          'For any two vectors $\\mathbf{u}, \\mathbf{v}$ in an inner product space:',
        ],
        latex: String.raw`|\langle \mathbf{u}, \mathbf{v} \rangle| \le \|\mathbf{u}\| \cdot \|\mathbf{v}\|`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Norm and Distance Properties (Including Triangle Inequality)',
        body: [
          '1. $\\|\\mathbf{u}\\| \\ge 0$, and $\\|\\mathbf{u}\\| = 0 \\iff \\mathbf{u} = \\mathbf{0}$.',
          '2. $\\|c\\mathbf{u}\\| = |c|\\,\\|\\mathbf{u}\\|$.',
          '3. **Triangle inequality:** $\\|\\mathbf{u} + \\mathbf{v}\\| \\le \\|\\mathbf{u}\\| + \\|\\mathbf{v}\\|$.',
          '4. **Metric properties:** $d(\\mathbf{u},\\mathbf{v}) \\ge 0$; $d(\\mathbf{u},\\mathbf{v}) = 0 \\iff \\mathbf{u} = \\mathbf{v}$; $d(\\mathbf{u},\\mathbf{v}) = d(\\mathbf{v},\\mathbf{u})$; $d(\\mathbf{u},\\mathbf{w}) \\le d(\\mathbf{u},\\mathbf{v}) + d(\\mathbf{v},\\mathbf{w})$.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch5-t2-ex-01',
        title: 'Distance and Angle Between Vectors',
        problem: String.raw`With the standard inner product on $\mathbb{R}^3$, find the distance and angle $\theta$ between $\mathbf{u} = (1, 1, 0)$ and $\mathbf{v} = (1, 0, 1)$.`,
        steps: [
          'Distance: $\\mathbf{u} - \\mathbf{v} = (0, 1, -1) \\implies d(\\mathbf{u}, \\mathbf{v}) = \\sqrt{0 + 1 + 1} = \\sqrt{2}$.',
          'Inner product: $\\langle \\mathbf{u}, \\mathbf{v} \\rangle = 1(1) + 1(0) + 0(1) = 1$.',
          'Norms: $\\|\\mathbf{u}\\| = \\sqrt{2}$ and $\\|\\mathbf{v}\\| = \\sqrt{2}$.',
          '$\\cos\\theta = \\frac{1}{\\sqrt{2} \\cdot \\sqrt{2}} = \\frac{1}{2} \\implies \\theta = 60^\\circ$ ($\\frac{\\pi}{3}$ radians).',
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
          '$\\|K\\| = \\sqrt{\\langle K, K \\rangle} = \\sqrt{1^2 + (-2)^2 + 2^2 + 4^2} = \\sqrt{1 + 4 + 4 + 16} = \\sqrt{25} = 5$.',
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
        type: 'callout',
        kind: 'definition',
        title: 'Orthogonal and Orthonormal Sets',
        body: [
          '- Two vectors with $\\langle \\mathbf{u}, \\mathbf{v} \\rangle = 0$ are **orthogonal** ($\\mathbf{u} \\perp \\mathbf{v}$).',
          '- A set $S$ is **orthogonal** if every pair of distinct vectors in $S$ is orthogonal.',
          '- An orthogonal set where every vector has unit length ($\\|\\mathbf{v}_i\\| = 1$) is **orthonormal**.',
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Pythagorean Theorem, Independence, and Coordinates',
        body: [
          '1. **Pythagorean Theorem:** If $\\mathbf{u} \\perp \\mathbf{v}$, then $\\|\\mathbf{u} + \\mathbf{v}\\|^2 = \\|\\mathbf{u}\\|^2 + \\|\\mathbf{v}\\|^2$.',
          '2. **Independence:** Every orthogonal set of **nonzero** vectors is necessarily **linearly independent**.',
          '3. **Orthogonal and Orthonormal Coordinates:** If $S = \\{\\mathbf{v}_1, \\dots, \\mathbf{v}_n\\}$ is a nonzero **orthogonal basis**, any $\\mathbf{u} \\in V$ expands directly via inner products without solving a linear system:',
          'In particular, if $S$ is **orthonormal** ($\\|\\mathbf{v}_i\\| = 1$), the denominators become $1$ and the expansion simplifies to $\\mathbf{u} = \\sum_{i=1}^n \\langle \\mathbf{u}, \\mathbf{v}_i \\rangle \\mathbf{v}_i$.',
        ],
        latex: String.raw`\mathbf{u} = \sum_{i=1}^{n} \frac{\langle \mathbf{u}, \mathbf{v}_i \rangle}{\|\mathbf{v}_i\|^2}\,\mathbf{v}_i \qquad \text{(orthonormal basis: } \mathbf{u} = \sum_{i=1}^{n} \langle \mathbf{u}, \mathbf{v}_i \rangle\,\mathbf{v}_i\text{)}`,
      },
    ],
    workedExamples: [
      {
        id: 'ch5-t3-ex-01',
        title: 'Coordinates in an Orthonormal Basis',
        problem: String.raw`Find the coordinates of $\mathbf{v} = (5, 0)$ relative to the orthonormal basis $S = \left\{\left(\frac{3}{5}, \frac{4}{5}\right),\; \left(-\frac{4}{5}, \frac{3}{5}\right)\right\}$.`,
        steps: [
          '$c_1 = \\langle \\mathbf{v}, \\mathbf{u}_1 \\rangle = 5\\left(\\frac{3}{5}\\right) + 0 = 3$.',
          '$c_2 = \\langle \\mathbf{v}, \\mathbf{u}_2 \\rangle = 5\\left(-\\frac{4}{5}\\right) + 0 = -4$.',
          'Check: $3\\left(\\frac{3}{5}, \\frac{4}{5}\\right) - 4\\left(-\\frac{4}{5}, \\frac{3}{5}\\right) = (5, 0)$.',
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
          '$\\langle \\mathbf{a}, \\mathbf{b} \\rangle = 2(1) + (-1)(k) + 3(-1) = -k - 1 = 0 \\Rightarrow k = -1$.',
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
        type: 'paragraph',
        text: 'The **Gram-Schmidt orthogonalization process** proves that every finite-dimensional inner product space has an **orthonormal basis** and constructs it step by step.',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Gram-Schmidt Algorithm',
        body: [
          'Given a basis (or linearly independent set) $\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_n\\}$, first construct **orthogonal** vectors $\\{\\mathbf{w}_1, \\dots, \\mathbf{w}_n\\}$:',
          'There are two equivalent ways to run the algorithm: (a) **Orthogonalize first, normalize at the end** (recommended by hand to avoid square roots in intermediate steps), or (b) **Normalize at every step** ($\\mathbf{u}_j = \\mathbf{w}_j / \\|\\mathbf{w}_j\\|$) and subtract $\\sum_{j=1}^{k-1} \\langle \\mathbf{v}_k, \\mathbf{u}_j \\rangle \\mathbf{u}_j$. At every step, $\\operatorname{span}\\{\\mathbf{w}_1,\\dots,\\mathbf{w}_k\\} = \\operatorname{span}\\{\\mathbf{v}_1,\\dots,\\mathbf{v}_k\\}$.',
        ],
        latex: String.raw`\begin{aligned}
\mathbf{w}_1 &= \mathbf{v}_1 \\
\mathbf{w}_2 &= \mathbf{v}_2 - \frac{\langle \mathbf{v}_2, \mathbf{w}_1 \rangle}{\|\mathbf{w}_1\|^2}\mathbf{w}_1 \\
\mathbf{w}_k &= \mathbf{v}_k - \sum_{j=1}^{k-1} \frac{\langle \mathbf{v}_k, \mathbf{w}_j \rangle}{\|\mathbf{w}_j\|^2}\mathbf{w}_j \\
\mathbf{u}_k &= \frac{\mathbf{w}_k}{\|\mathbf{w}_k\|} \qquad (k = 1, \dots, n)
\end{aligned}`,
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Source PDF Note (p. 132)',
        body: [
          'On page 132, the source PDF finishes the $\\mathbb{R}^4$ Gram-Schmidt example through all four orthogonal vectors, their norms, and normalized vectors $\\mathbf{w}_1, \\dots, \\mathbf{w}_4$, but omits a Chapter 5 summary and end-of-chapter exercises. This guide provides independent practice problems and review quiz questions for the chapter.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch5-t4-ex-01',
        title: 'Building an Orthonormal Basis in ℝ³',
        problem: String.raw`Use Gram-Schmidt to find an orthonormal basis for $\operatorname{span}\{(1, 1, 0), (1, 0, 1)\}$.`,
        steps: [
          '$\\mathbf{w}_1 = (1, 1, 0)$, $\\|\\mathbf{w}_1\\|^2 = 2$.',
          '$\\langle \\mathbf{v}_2, \\mathbf{w}_1 \\rangle = 1$.',
          '$\\mathbf{w}_2 = (1, 0, 1) - \\frac{1}{2}(1, 1, 0) = \\left(\\frac{1}{2}, -\\frac{1}{2}, 1\\right)$.',
          'Check: $\\langle \\mathbf{w}_1, \\mathbf{w}_2 \\rangle = \\frac{1}{2} - \\frac{1}{2} = 0$.',
          'Normalize: $\\mathbf{u}_1 = \\frac{1}{\\sqrt{2}}(1, 1, 0)$ and $\\|\\mathbf{w}_2\\| = \\sqrt{\\frac{3}{2}} \\implies \\mathbf{u}_2 = \\frac{1}{\\sqrt{6}}(1, -1, 2)$.',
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
          '$\\mathbf{w}_1 = (3, 4)$, $\\|\\mathbf{w}_1\\|^2 = 25$.',
          '$\\langle \\mathbf{v}_2, \\mathbf{w}_1 \\rangle = 3 \\implies \\mathbf{w}_2 = (1, 0) - \\frac{3}{25}(3, 4) = \\frac{4}{25}(4, -3)$.',
          'Normalize: $\\mathbf{u}_1 = \\left(\\frac{3}{5}, \\frac{4}{5}\\right)$, $\\mathbf{u}_2 = \\left(\\frac{4}{5}, -\\frac{3}{5}\\right)$.',
        ],
        answer: String.raw`$\mathbf{u}_1 = \left(\frac{3}{5}, \frac{4}{5}\right)$, $\mathbf{u}_2 = \left(\frac{4}{5}, -\frac{3}{5}\right)$.`,
      },
    ],
  },
];
