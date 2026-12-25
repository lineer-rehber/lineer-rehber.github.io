import type { TopicContent } from '../../../types/curriculum';

export const CH06A_TOPICS_EN: TopicContent[] = [
  {
    id: 'ch6-t1',
    chapterId: 'ch6',
    number: '6.1',
    title: 'Linear Transformations and Basic Properties',
    shortSummary: 'Preserving addition and scaling, T(0) = 0, and determination on a basis.',
    pdfPages: 'PDF pp. 133–142',
    blocks: [
      {
        type: 'heading',
        text: 'What is a linear transformation? A grid-preserving map',
      },
      {
        type: 'paragraph',
        text: String.raw`Picture a function $T : V \to W$ acting on a sheet of graph paper in the plane. Instead of bending, folding, or sliding the whole sheet, imagine allowing only rotations, stretches, compressions, shears, or reflections. Two structural rules survive every such action: the origin stays pinned in place, and straight parallel evenly spaced grid lines stay straight, parallel, and evenly spaced. A linear transformation is the exact algebraic rule that preserves this vector-space structure.`,
      },
      {
        type: 'diagram',
        diagramId: 'linear-map-grid-transform',
        caption: String.raw`A linear transformation $T$ fixes the origin ($T(\mathbf{0}) = \mathbf{0}$) and carries straight, parallel, evenly spaced lines of the input grid to straight, parallel, evenly spaced lines.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Linear Transformation',
        body: [
          String.raw`Let $V$ and $W$ be real vector spaces. A function $T : V \to W$ is called a linear transformation if it satisfies both additivity and homogeneity for all $\mathbf{x}, \mathbf{y} \in V$ and every scalar $c \in \mathbb{R}$.`,
          String.raw`These two axioms combine into a single equivalent test: for all $\mathbf{x}_1, \mathbf{x}_2 \in V$ and $c_1, c_2 \in \mathbb{R}$, $T(c_1\mathbf{x}_1 + c_2\mathbf{x}_2) = c_1 T(\mathbf{x}_1) + c_2 T(\mathbf{x}_2)$. Forming a linear combination first and applying $T$ always matches applying $T$ first and forming the same combination.`,
        ],
        latex: String.raw`\begin{aligned}
\text{(i) Additivity:} &\quad T(\mathbf{x} + \mathbf{y}) = T(\mathbf{x}) + T(\mathbf{y}) \\
\text{(ii) Homogeneity:} &\quad T(c\mathbf{x}) = c\,T(\mathbf{x})
\end{aligned}`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Fundamental Consequences and Proofs',
        body: [
          String.raw`1. Equivalence with the combined condition: Assuming (i) and (ii), $T(c_1\mathbf{x}_1 + c_2\mathbf{x}_2) = T(c_1\mathbf{x}_1) + T(c_2\mathbf{x}_2) = c_1 T(\mathbf{x}_1) + c_2 T(\mathbf{x}_2)$. Conversely, setting $c_1 = c_2 = 1$ recovers (i), and setting $c_1 = c$, $c_2 = 0$ gives $T(c\mathbf{x}_1) = c\,T(\mathbf{x}_1)$, which is (ii).`,
          String.raw`2. Zero maps to zero ($T(\mathbf{0}_V) = \mathbf{0}_W$): Pick any $\mathbf{x} \in V$. Then $T(\mathbf{x}) = T(\mathbf{x} + \mathbf{0}_V) = T(\mathbf{x}) + T(\mathbf{0}_V)$. Adding $-T(\mathbf{x})$ to both sides yields $T(\mathbf{0}_V) = \mathbf{0}_W$. (Homogeneity also gives it directly: $T(\mathbf{0}_V) = T(0\cdot\mathbf{x}) = 0\cdot T(\mathbf{x}) = \mathbf{0}_W$.)`,
          String.raw`3. Negation is preserved: $T(-\mathbf{x}) = T((-1)\mathbf{x}) = -T(\mathbf{x})$.`,
          String.raw`4. Finite linear combinations are preserved: By induction, if the rule holds for $k$ terms, peeling off the last term gives $T\!\left(\sum_{i=1}^{k+1} c_i\mathbf{x}_i\right) = T\!\left(\sum_{i=1}^{k} c_i\mathbf{x}_i\right) + T(c_{k+1}\mathbf{x}_{k+1}) = \sum_{i=1}^{k+1} c_i T(\mathbf{x}_i)$.`,
        ],
        latex: String.raw`T\!\left(\sum_{i=1}^{n} c_i \mathbf{x}_i\right) = \sum_{i=1}^{n} c_i T(\mathbf{x}_i)`,
      },
      {
        type: 'heading',
        text: 'Diagnosing linearity: classic examples and counterexamples',
      },
      {
        type: 'table',
        headers: ['Candidate Map', 'Linear?', 'Quick Diagnosis'],
        rows: [
          [String.raw`$R(x, y) = (-y, x)$ ($90^\circ$ rotation)`, 'Yes', 'Fixes the origin and respects sums and scalar multiples.'],
          [String.raw`$f(x) = x + 1$ (translation)`, 'No', String.raw`$f(0) = 1 \ne 0$: rejected immediately by the zero test.`],
          [String.raw`$g(x) = x^2$ (squaring)`, 'No', String.raw`$g(0) = 0$, yet $g(2\cdot 1) = 4 \ne 2\cdot g(1) = 2$.`],
          [String.raw`$h(x, y) = (x, |y|)$ (absolute value)`, 'No', String.raw`$h(0,0) = (0,0)$, yet $h(-(0,1)) = (0,1) \ne -(0,1)$.`],
          [String.raw`$D(p) = p'(x)$ (derivative operator)`, 'Yes', String.raw`$(p+q)' = p' + q'$ and $(cp)' = c\,p'$ are standard differentiation rules.`],
          [String.raw`$\operatorname{tr}(A) = \sum a_{ii}$ (matrix trace)`, 'Yes', String.raw`$\operatorname{tr}(A+B) = \operatorname{tr}(A)+\operatorname{tr}(B)$ and $\operatorname{tr}(cA) = c\,\operatorname{tr}(A)$.`],
        ],
        caption: String.raw`When screening a candidate formula, watch for added constants, products of variables, or absolute values, and test them with concrete counterexamples.`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'The Zero Test Is Necessary, Never Sufficient',
        body: [
          String.raw`The moment $T(\mathbf{0}_V) \ne \mathbf{0}_W$, you can conclude with certainty that $T$ is not linear. Passing $T(\mathbf{0}_V) = \mathbf{0}_W$, however, proves nothing by itself: both $T(x, y) = (x^2, y^2)$ and $h(x, y) = (x, |y|)$ fix the origin yet fail linearity. To establish linearity, you must verify the axioms for arbitrary vectors and scalars.`,
        ],
      },
      {
        type: 'heading',
        text: 'Linear maps on polynomial and matrix spaces',
      },
      {
        type: 'paragraph',
        text: String.raw`Linear transformations live on far more than $\mathbb{R}^n$. On the polynomial space $P_n(\mathbb{R})$, differentiation $D(p) = p'$, definite integration $J(p) = \int_0^x p(t)\,dt$, and point evaluation $E_c(p) = p(c)$ for a fixed $c \in \mathbb{R}$ are all linear transformations. On the space $M_{n\times n}(\mathbb{R})$ of square matrices, transposition $T(A) = A^T$ and trace $T(A) = \operatorname{tr}(A)$ are linear. By contrast, the determinant $\det : M_{2\times 2}(\mathbb{R}) \to \mathbb{R}$ is not linear, since $\det(cA) = c^2\det(A)$, which disagrees with $c\det(A)$ whenever $c \notin \{0, 1\}$.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Basis Images Uniquely Determine T',
        body: [
          String.raw`Let $E = \{\mathbf{x}_1, \dots, \mathbf{x}_n\}$ be a basis of $V$, and let $T : V \to W$ be linear. Every vector $\mathbf{x} \in V$ has a unique coordinate expansion $\mathbf{x} = c_1\mathbf{x}_1 + \cdots + c_n\mathbf{x}_n$. Linearity then forces:`,
          String.raw`Two consequences follow immediately: first, every output $T(\mathbf{x})$ lies in $\operatorname{span}\{T(\mathbf{x}_1), \dots, T(\mathbf{x}_n)\}$; second, if two linear maps $S, T : V \to W$ agree on every vector of a basis ($S(\mathbf{x}_i) = T(\mathbf{x}_i)$), then $S = T$ everywhere on $V$.`,
        ],
        latex: String.raw`T(\mathbf{x}) = c_1 T(\mathbf{x}_1) + c_2 T(\mathbf{x}_2) + \cdots + c_n T(\mathbf{x}_n)`,
      },
      {
        type: 'paragraph',
        text: String.raw`For a quick concrete check, suppose $T : \mathbb{R}^2 \to \mathbb{R}^2$ is linear and we only know $T(1, 0) = (2, 1)$ and $T(0, 1) = (-1, 3)$. No extra formula is needed to find $T(3, 2)$: writing $(3, 2) = 3(1, 0) + 2(0, 1)$ lets linearity lock in $T(3, 2) = 3T(1, 0) + 2T(0, 1) = 3(2, 1) + 2(-1, 3) = (6 - 2,\; 3 + 6) = (4, 9)$.`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Three-Step Linearity Checklist',
        body: [
          String.raw`1. Check $T(\mathbf{0}_V) = \mathbf{0}_W$ first; if it fails, stop right away and state that $T$ is not linear.`,
          String.raw`2. Scan the formula for squares ($x^2$), variable products ($xy$), absolute values ($|x|$), trigonometric/root terms, or nonzero constants ($+3$). Test $c = 2$, $c = -1$, or two simple vectors to build a concrete counterexample.`,
          String.raw`3. If the map appears linear, prove additivity and homogeneity (or the equivalent combined condition) using arbitrary $\mathbf{x}, \mathbf{y} \in V$ and $c_1, c_2 \in \mathbb{R}$, never just numerical test points.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch6-t1-ex-01',
        title: 'Recovering T(x, y) from Basis Images',
        problem: String.raw`A linear transformation $T : \mathbb{R}^2 \to \mathbb{R}^2$ satisfies $T(1, 0) = (2, -1)$ and $T(1, 1) = (3, 4)$. Find the formula for $T(x, y)$ and evaluate $T(5, 2)$.`,
        steps: [
          String.raw`Verify that $E = \{(1, 0), (1, 1)\}$ is a basis of $\mathbb{R}^2$: placing its vectors as columns gives $\det\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix} = 1 \ne 0$, so $E$ is indeed a basis.`,
          String.raw`Express an arbitrary $(x, y) \in \mathbb{R}^2$ in terms of $E$: $(x, y) = a(1, 0) + b(1, 1) = (a + b,\; b)$. Matching components gives $b = y$ and $a = x - y$.`,
          String.raw`Apply linearity $T(a\mathbf{v}_1 + b\mathbf{v}_2) = aT(\mathbf{v}_1) + bT(\mathbf{v}_2)$: $T(x, y) = (x - y)T(1, 0) + yT(1, 1) = (x - y)(2, -1) + y(3, 4)$.`,
          String.raw`Expand and collect terms: $T(x, y) = (2x - 2y + 3y,\; -x + y + 4y) = (2x + y,\; -x + 5y)$.`,
          String.raw`Quick check: $T(1, 0) = (2, -1)$ and $T(1, 1) = (2 + 1,\; -1 + 5) = (3, 4)$. Evaluating at $(5, 2)$ yields $T(5, 2) = (2(5) + 2,\; -5 + 5(2)) = (12, 5)$.`,
        ],
        finalAnswer: String.raw`$T(x, y) = (2x + y,\; -x + 5y)$ and $T(5, 2) = (12, 5)$.`,
      },
      {
        id: 'ch6-t1-ex-02',
        title: 'Proving Linearity via the Combined Condition',
        problem: String.raw`Prove that $T : \mathbb{R}^2 \to \mathbb{R}^3$, $T(x, y) = (2x - y,\; x + 3y,\; y)$, is a linear transformation.`,
        steps: [
          String.raw`Take arbitrary $\mathbf{u} = (x_1, y_1), \mathbf{v} = (x_2, y_2) \in \mathbb{R}^2$ and scalars $c_1, c_2 \in \mathbb{R}$. We will verify $T(c_1\mathbf{u} + c_2\mathbf{v}) = c_1 T(\mathbf{u}) + c_2 T(\mathbf{v})$.`,
          String.raw`Compute the input combination first: $c_1\mathbf{u} + c_2\mathbf{v} = (c_1 x_1 + c_2 x_2,\; c_1 y_1 + c_2 y_2)$.`,
          String.raw`Apply the rule of $T$: $T(c_1\mathbf{u} + c_2\mathbf{v}) = \big(2(c_1 x_1 + c_2 x_2) - (c_1 y_1 + c_2 y_2),\; (c_1 x_1 + c_2 x_2) + 3(c_1 y_1 + c_2 y_2),\; c_1 y_1 + c_2 y_2\big)$.`,
          String.raw`Group the $c_1$ and $c_2$ terms separately: $c_1(2x_1 - y_1,\; x_1 + 3y_1,\; y_1) + c_2(2x_2 - y_2,\; x_2 + 3y_2,\; y_2) = c_1 T(\mathbf{u}) + c_2 T(\mathbf{v})$.`,
          String.raw`Because the combined identity holds for all vectors and scalars, $T$ is linear.`,
        ],
        finalAnswer: String.raw`Yes, $T$ is a linear transformation.`,
      },
      {
        id: 'ch6-t1-ex-03',
        title: 'A Linear Map from Matrices to Polynomials',
        problem: String.raw`Define $T : M_{2\times 2}(\mathbb{R}) \to P_2(\mathbb{R})$ by $T\begin{bmatrix} a & b \\ c & d \end{bmatrix} = (a + d) + (b - c)x + 2ax^2$. Prove that $T$ is linear and compute $T\begin{bmatrix} 1 & 3 \\ -1 & 4 \end{bmatrix}$.`,
        steps: [
          String.raw`Let $A = \begin{bmatrix} a_1 & b_1 \\ c_1 & d_1 \end{bmatrix}$, $B = \begin{bmatrix} a_2 & b_2 \\ c_2 & d_2 \end{bmatrix} \in M_{2\times 2}(\mathbb{R})$, and $k \in \mathbb{R}$.`,
          String.raw`Additivity: $A + B = \begin{bmatrix} a_1+a_2 & b_1+b_2 \\ c_1+c_2 & d_1+d_2 \end{bmatrix}$, so $T(A + B) = \big((a_1+a_2)+(d_1+d_2)\big) + \big((b_1+b_2)-(c_1+c_2)\big)x + 2(a_1+a_2)x^2 = \big((a_1+d_1)+(b_1-c_1)x+2a_1x^2\big) + \big((a_2+d_2)+(b_2-c_2)x+2a_2x^2\big) = T(A) + T(B)$.`,
          String.raw`Homogeneity: $kA = \begin{bmatrix} ka_1 & kb_1 \\ kc_1 & kd_1 \end{bmatrix}$ gives $T(kA) = (ka_1+kd_1) + (kb_1-kc_1)x + 2ka_1x^2 = k\big((a_1+d_1)+(b_1-c_1)x+2a_1x^2\big) = k\,T(A)$.`,
          String.raw`Both axioms hold, so $T$ is linear. Substituting $(a, b, c, d) = (1, 3, -1, 4)$ gives $T\begin{bmatrix} 1 & 3 \\ -1 & 4 \end{bmatrix} = (1 + 4) + (3 - (-1))x + 2(1)x^2 = 5 + 4x + 2x^2$.`,
        ],
        finalAnswer: String.raw`$T$ is linear and $T\begin{bmatrix} 1 & 3 \\ -1 & 4 \end{bmatrix} = 5 + 4x + 2x^2$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch6-t1-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Is $S : \mathbb{R}^2 \to \mathbb{R}^2$, $S(x, y) = (x + 2,\; 3y)$, a linear transformation? Justify your answer.`,
        steps: [
          String.raw`Start with the fastest elimination test: any linear map must satisfy $S(\mathbf{0}) = \mathbf{0}$.`,
          String.raw`Plugging in $(x, y) = (0, 0)$ gives $S(0, 0) = (0 + 2,\; 3\cdot 0) = (2, 0) \ne (0, 0)$.`,
          String.raw`Since zero does not map to zero, $S$ is not linear.`,
        ],
        answer: String.raw`No, it is not linear ($S(0, 0) = (2, 0) \ne (0, 0)$).`,
      },
      {
        id: 'ch6-t1-try-02',
        difficulty: 'Temel',
        prompt: String.raw`The map $T : \mathbb{R}^2 \to \mathbb{R}^2$, $T(x, y) = (x,\; xy)$, satisfies $T(0, 0) = (0, 0)$. Is it linear?`,
        hint: String.raw`Test homogeneity with $c = 2$ and $(x, y) = (1, 1)$.`,
        steps: [
          String.raw`$T(0, 0) = (0, 0)$ is only necessary, not sufficient; the product $xy$ breaks scaling.`,
          String.raw`For $\mathbf{x} = (1, 1)$ and $c = 2$, we get $T(2\mathbf{x}) = T(2, 2) = (2,\; 2\cdot 2) = (2, 4)$.`,
          String.raw`However, $2T(\mathbf{x}) = 2T(1, 1) = 2(1, 1) = (2, 2)$. Since $(2, 4) \ne (2, 2)$, $T$ is not linear.`,
        ],
        answer: String.raw`No, homogeneity fails ($T(2,2) \ne 2T(1,1)$).`,
      },
      {
        id: 'ch6-t1-try-03',
        difficulty: 'Orta',
        prompt: String.raw`Determine whether the functional $T : P_2(\mathbb{R}) \to \mathbb{R}$, $T(p) = p(1) + p'(0)$, is linear.`,
        steps: [
          String.raw`For $p(x) = a + bx + cx^2$, $p(1) = a + b + c$ and $p'(0) = b$, so $T(p) = a + 2b + c$.`,
          String.raw`Using linearity of evaluation and differentiation, take arbitrary $p, q \in P_2(\mathbb{R})$ and $\alpha, \beta \in \mathbb{R}$: $T(\alpha p + \beta q) = (\alpha p + \beta q)(1) + (\alpha p + \beta q)'(0)$.`,
          String.raw`Expanding yields $\alpha p(1) + \beta q(1) + \alpha p'(0) + \beta q'(0) = \alpha\big(p(1) + p'(0)\big) + \beta\big(q(1) + q'(0)\big) = \alpha T(p) + \beta T(q)$. Thus $T$ is linear.`,
        ],
        answer: String.raw`Yes, $T$ is a linear transformation.`,
      },
      {
        id: 'ch6-t1-try-04',
        difficulty: 'İleri',
        prompt: String.raw`If a linear transformation $T : \mathbb{R}^2 \to \mathbb{R}^2$ satisfies $T(1, 2) = (3, 0)$ and $T(2, 1) = (0, 3)$, find $T(x, y)$ and $T(1, 1)$.`,
        hint: String.raw`Solve $(x, y) = a(1, 2) + b(2, 1)$ for $a$ and $b$.`,
        steps: [
          String.raw`Since $\det\begin{bmatrix} 1 & 2 \\ 2 & 1 \end{bmatrix} = 1 - 4 = -3 \ne 0$, the pair $\{(1, 2), (2, 1)\}$ forms a basis of $\mathbb{R}^2$.`,
          String.raw`From $(x, y) = a(1, 2) + b(2, 1)$ we obtain $a + 2b = x$ and $2a + b = y$.`,
          String.raw`Doubling the first equation and subtracting the second gives $3b = 2x - y \implies b = \frac{2x - y}{3}$, and substituting back gives $a = x - 2b = \frac{2y - x}{3}$.`,
          String.raw`By linearity, $T(x, y) = aT(1, 2) + bT(2, 1) = \frac{2y - x}{3}(3, 0) + \frac{2x - y}{3}(0, 3) = (2y - x,\; 2x - y)$. Thus $T(1, 1) = (1, 1)$.`,
        ],
        answer: String.raw`$T(x, y) = (2y - x,\; 2x - y)$ and $T(1, 1) = (1, 1)$.`,
      },
    ],
  },
  {
    id: 'ch6-t2',
    chapterId: 'ch6',
    number: '6.2',
    title: 'Kernel, Image (Range), and Rank-Nullity Theorem',
    shortSummary: 'ker(T), im(T), injectivity test, derivative operator, and dimension theorem.',
    pdfPages: 'PDF pp. 143–157',
    blocks: [
      {
        type: 'heading',
        text: 'What collapses to zero, and what survives?',
      },
      {
        type: 'paragraph',
        text: String.raw`Think of a linear map $T : V \to W$ as a compression machine. Two questions capture nearly everything about how it behaves: which inputs get crushed to zero (information lost), and which points in the codomain $W$ can actually be reached (dimensions that survive)? Take the projection onto the $x$-axis, $P(x, y) = (x, 0)$. The entire $y$-axis ($\{(0, y)\}$) collapses to $(0, 0)$, so 1 dimension is lost. All outputs land on the $x$-axis ($\{(x, 0)\}$), so 1 dimension survives. Added together, lost and surviving dimensions recover the input dimension: $1 + 1 = 2$.`,
      },
      {
        type: 'diagram',
        diagramId: 'kernel-image-rank-nullity',
        caption: String.raw`$\ker(T)$ sits inside the domain $V$ and gathers everything sent to $\mathbf{0}_W$. $\operatorname{Im}(T)$ sits inside the codomain $W$ and gathers every reachable output. Their dimensions always add up to $\dim(V)$.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Kernel and Image (Range)',
        body: [
          String.raw`Let $T : V \to W$ be a linear transformation. The kernel $\ker(T)$ is the set of all inputs in $V$ mapped to the zero vector of $W$. The image (or range) $\operatorname{Im}(T)$ is the set of all outputs reached by $T$.`,
          String.raw`In finite-dimensional settings, $\dim(\ker(T))$ is called the nullity of $T$, and $\dim(\operatorname{Im}(T))$ is called the rank of $T$.`,
        ],
        latex: String.raw`\begin{aligned}
\ker(T) &= \{\mathbf{x} \in V \mid T(\mathbf{x}) = \mathbf{0}_W\} \\
\operatorname{Im}(T) &= T(V) = \{T(\mathbf{x}) \mid \mathbf{x} \in V\}
\end{aligned}`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Keep Track of Which Space Each Lives In',
        body: [
          String.raw`Mixing up the ambient spaces of $\ker(T)$ and $\operatorname{Im}(T)$ is one of the most common mistakes in linear algebra. For $T : \mathbb{R}^3 \to \mathbb{R}^2$, $\ker(T)$ consists of inputs, so it is a subspace of $\mathbb{R}^3$ (3-component vectors). $\operatorname{Im}(T)$ consists of outputs, so it is a subspace of $\mathbb{R}^2$ (2-component vectors).`,
        ],
      },
      {
        type: 'heading',
        text: 'Why both are subspaces (full proofs)',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Theorem: ker(T) Is a Subspace of V',
        body: [
          String.raw`If $T : V \to W$ is linear, then $\ker(T) \le V$.`,
          String.raw`1. Nonempty: Since $T(\mathbf{0}_V) = \mathbf{0}_W$, we have $\mathbf{0}_V \in \ker(T)$.`,
          String.raw`2. Closed under addition: Let $\mathbf{x}, \mathbf{y} \in \ker(T)$, so $T(\mathbf{x}) = \mathbf{0}_W$ and $T(\mathbf{y}) = \mathbf{0}_W$. By linearity, $T(\mathbf{x} + \mathbf{y}) = T(\mathbf{x}) + T(\mathbf{y}) = \mathbf{0}_W + \mathbf{0}_W = \mathbf{0}_W$, hence $\mathbf{x} + \mathbf{y} \in \ker(T)$.`,
          String.raw`3. Closed under scalar multiplication: For $\mathbf{x} \in \ker(T)$ and $c \in \mathbb{R}$, $T(c\mathbf{x}) = c\,T(\mathbf{x}) = c\,\mathbf{0}_W = \mathbf{0}_W$, so $c\mathbf{x} \in \ker(T)$.`,
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Theorem: Im(T) Is a Subspace of W',
        body: [
          String.raw`If $T : V \to W$ is linear, then $\operatorname{Im}(T) \le W$.`,
          String.raw`1. Nonempty: Because $\mathbf{0}_W = T(\mathbf{0}_V)$, we have $\mathbf{0}_W \in \operatorname{Im}(T)$.`,
          String.raw`2. Closed under addition: If $\mathbf{y}_1, \mathbf{y}_2 \in \operatorname{Im}(T)$, there exist $\mathbf{x}_1, \mathbf{x}_2 \in V$ with $T(\mathbf{x}_1) = \mathbf{y}_1$ and $T(\mathbf{x}_2) = \mathbf{y}_2$. Then $\mathbf{y}_1 + \mathbf{y}_2 = T(\mathbf{x}_1) + T(\mathbf{x}_2) = T(\mathbf{x}_1 + \mathbf{x}_2) \in \operatorname{Im}(T)$.`,
          String.raw`3. Closed under scalar multiplication: For $\mathbf{y}_1 = T(\mathbf{x}_1) \in \operatorname{Im}(T)$ and $c \in \mathbb{R}$, $c\mathbf{y}_1 = c\,T(\mathbf{x}_1) = T(c\mathbf{x}_1) \in \operatorname{Im}(T)$.`,
        ],
      },
      {
        type: 'heading',
        text: 'Zero information loss: the injectivity criterion',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Injectivity Test (If and Only If)',
        body: [
          String.raw`A linear transformation $T : V \to W$ is injective (one-to-one) if and only if $\ker(T) = \{\mathbf{0}_V\}$.`,
          String.raw`Proof ($\Rightarrow$): Suppose $T$ is injective and let $\mathbf{x} \in \ker(T)$. Then $T(\mathbf{x}) = \mathbf{0}_W = T(\mathbf{0}_V)$. By injectivity, $\mathbf{x} = \mathbf{0}_V$. Thus $\ker(T) = \{\mathbf{0}_V\}$.`,
          String.raw`Proof ($\Leftarrow$): Suppose $\ker(T) = \{\mathbf{0}_V\}$ and take $\mathbf{x}_1, \mathbf{x}_2 \in V$ with $T(\mathbf{x}_1) = T(\mathbf{x}_2)$. By linearity, $T(\mathbf{x}_1 - \mathbf{x}_2) = T(\mathbf{x}_1) - T(\mathbf{x}_2) = \mathbf{0}_W$, so $\mathbf{x}_1 - \mathbf{x}_2 \in \ker(T) = \{\mathbf{0}_V\}$. Therefore $\mathbf{x}_1 - \mathbf{x}_2 = \mathbf{0}_V$, giving $\mathbf{x}_1 = \mathbf{x}_2$.`,
        ],
        latex: String.raw`T \text{ is injective} \iff \ker(T) = \{\mathbf{0}_V\}`,
      },
      {
        type: 'paragraph',
        text: String.raw`One line shows why any nonzero vector $\mathbf{k} \in \ker(T)$ forces collisions: for every $\mathbf{x} \in V$, we have $\mathbf{x} + \mathbf{k} \ne \mathbf{x}$, yet $T(\mathbf{x} + \mathbf{k}) = T(\mathbf{x}) + T(\mathbf{k}) = T(\mathbf{x}) + \mathbf{0}_W = T(\mathbf{x})$. In the textbook example $T(x, y, z) = (x + y,\; x + z)$, the vector $\mathbf{k} = (1, -1, -1)$ sits in $\ker(T)$. Sure enough, $(1, 2, 3)$ and $(1, 2, 3) + (1, -1, -1) = (2, 1, 2)$ are distinct inputs that collide at $(3, 4)$.`,
      },
      {
        type: 'heading',
        text: 'The Rank-Nullity Theorem',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Rank-Nullity (Dimension) Theorem',
        body: [
          String.raw`Let $T : V \to W$ be linear with $V$ finite-dimensional. The dimension of the domain always splits cleanly into the lost dimension (kernel) plus the surviving dimension (image).`,
          String.raw`Why it holds: pick a basis $\{\mathbf{u}_1, \dots, \mathbf{u}_k\}$ of $\ker(T)$ and extend it to a basis $\{\mathbf{u}_1, \dots, \mathbf{u}_k, \mathbf{v}_1, \dots, \mathbf{v}_r\}$ of $V$ (so $\dim(V) = k + r$). The first $k$ vectors collapse to zero, while the images $\{T(\mathbf{v}_1), \dots, T(\mathbf{v}_r)\}$ form a linearly independent basis of $\operatorname{Im}(T)$.`,
        ],
        latex: String.raw`\dim(V) = \dim(\ker(T)) + \dim(\operatorname{Im}(T))`,
      },
      {
        type: 'table',
        headers: [String.raw`Dimension Case ($T : V \to W$)`, 'Forced Conclusion', 'Reason (via Rank-Nullity)'],
        rows: [
          [String.raw`$\dim(V) > \dim(W)$`, 'Cannot be injective', String.raw`$\dim(\operatorname{Im}(T)) \le \dim(W) < \dim(V) \implies \dim(\ker(T)) \ge 1$.`],
          [String.raw`$\dim(V) < \dim(W)$`, 'Cannot be surjective', String.raw`$\dim(\operatorname{Im}(T)) \le \dim(V) < \dim(W)$.`],
          [String.raw`$\dim(V) = \dim(W)$`, String.raw`Injective $\iff$ Surjective`, String.raw`$\dim(\ker(T)) = 0 \iff \dim(\operatorname{Im}(T)) = \dim(W)$.`],
        ],
        caption: String.raw`When $\dim(V) = \dim(W)$ are finite and equal, injectivity and surjectivity automatically imply each other — checking just one proves $T$ is an isomorphism.`,
      },
      {
        type: 'heading',
        text: 'Beyond Rⁿ: derivative operator and matrix maps',
      },
      {
        type: 'paragraph',
        text: String.raw`Rank-Nullity works just as cleanly on abstract spaces. For differentiation $D : P_3(\mathbb{R}) \to P_2(\mathbb{R})$, remember that $\dim(P_3) = 4$: only constant polynomials differentiate to zero ($\ker(D) = \operatorname{span}\{1\}$, dimension $1$), while every polynomial of degree at most $2$ has an antiderivative in $P_3$ ($\operatorname{Im}(D) = P_2(\mathbb{R})$, dimension $3$), giving $4 = 1 + 3$. On square matrices, the trace functional $\operatorname{tr} : M_{2\times 2}(\mathbb{R}) \to \mathbb{R}$ is surjective ($\dim(\operatorname{Im}(\operatorname{tr})) = 1$), so the subspace of traceless $2 \times 2$ matrices must have dimension $4 - 1 = 3$. Similarly, the symmetric-part map $S(A) = \frac{1}{2}(A + A^T)$ sends skew-symmetric matrices to zero ($\dim 1$) and hits every symmetric matrix ($\dim 3$), again preserving $4 = 1 + 3$.`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Step-by-Step Recipe for ker(T) and Im(T)',
        body: [
          String.raw`1. To find a basis of $\ker(T)$, solve the homogeneous system $T(\mathbf{x}) = \mathbf{0}_W$, assign parameters to free variables, and pull out the coefficient vectors.`,
          String.raw`2. To find a basis of $\operatorname{Im}(T)$, split the output as a linear combination of vectors multiplied by the input variables (or apply $T$ to a basis of $V$), then keep a linearly independent subset via row reduction.`,
          String.raw`3. Sanity-check every answer with Rank-Nullity: if $\dim(\ker(T)) + \dim(\operatorname{Im}(T)) \ne \dim(V)$ (double-checking $\dim(P_n) = n + 1$ and $\dim(M_{m\times n}) = mn$), there is an algebra error to catch.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch6-t2-ex-01',
        title: 'Bases of Kernel and Image for R³ → R²',
        problem: String.raw`For $T : \mathbb{R}^3 \to \mathbb{R}^2$, $T(x, y, z) = (x - y,\; y + z)$, find bases for $\ker(T)$ and $\operatorname{Im}(T)$, verify Rank-Nullity, and decide whether $T$ is injective.`,
        steps: [
          String.raw`For the kernel, solve $T(x, y, z) = (0, 0)$: $x - y = 0$ and $y + z = 0$, which yield $x = y$ and $z = -y$.`,
          String.raw`Set the free variable $y = t \in \mathbb{R}$ to obtain $(x, y, z) = (t, t, -t) = t(1, 1, -1)$. Thus $\ker(T)$ has basis $\{(1, 1, -1)\}$ and $\dim(\ker(T)) = 1$.`,
          String.raw`Injectivity test: because $\ker(T)$ contains nonzero vectors ($\ker(T) \ne \{\mathbf{0}\}$), $T$ is not one-to-one.`,
          String.raw`For the image, split the output by variables: $(x - y,\; y + z) = x(1, 0) + y(-1, 1) + z(0, 1)$. Since $(-1, 1) = -(1, 0) + (0, 1)$, the independent pair $\{(1, 0), (0, 1)\}$ spans $\mathbb{R}^2$, so $\dim(\operatorname{Im}(T)) = 2$.`,
          String.raw`Verify Rank-Nullity: $\dim(\mathbb{R}^3) = 3 = 1 + 2 = \dim(\ker(T)) + \dim(\operatorname{Im}(T))$.`,
        ],
        finalAnswer: String.raw`Basis($\ker(T)$) $= \{(1, 1, -1)\}$, Basis($\operatorname{Im}(T)$) $= \{(1, 0), (0, 1)\}$, $3 = 1 + 2$; not injective.`,
      },
      {
        id: 'ch6-t2-ex-02',
        title: 'Row Reduction for Image and Kernel of R⁴ → R³',
        problem: String.raw`Find bases for $\operatorname{Im}(T)$ and $\ker(T)$ for $T : \mathbb{R}^4 \to \mathbb{R}^3$, $T(x, y, z, u) = (x + y,\; z + u,\; x + z)$, and verify the Rank-Nullity theorem.`,
        steps: [
          String.raw`Split the output: $(x+y,\; z+u,\; x+z) = x(1, 0, 1) + y(1, 0, 0) + z(0, 1, 1) + u(0, 1, 0)$. Four vectors in $\mathbb{R}^3$ must be dependent.`,
          String.raw`Place them as rows and reduce to echelon form: $\begin{bmatrix} 1 & 0 & 1 \\ 1 & 0 & 0 \\ 0 & 1 & 1 \\ 0 & 1 & 0 \end{bmatrix} \xrightarrow{R_2 \leftarrow R_2 - R_1,\; R_2 \leftrightarrow R_3} \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & -1 \\ 0 & 1 & 0 \end{bmatrix} \xrightarrow{R_4 \leftarrow R_4 - R_2} \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & -1 \\ 0 & 0 & -1 \end{bmatrix} \xrightarrow{R_4 \leftarrow R_4 - R_3,\; R_3 \leftarrow -R_3} \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix}$.`,
          String.raw`The three nonzero rows form a basis of $\operatorname{Im}(T)$: $\{(1, 0, 1), (0, 1, 1), (0, 0, 1)\}$. Thus $\dim(\operatorname{Im}(T)) = 3$ and $\operatorname{Im}(T) = \mathbb{R}^3$ ($T$ is surjective).`,
          String.raw`For the kernel, solve $x + y = 0$, $z + u = 0$, and $x + z = 0$ (note: the typo $n + i = 0$ on source PDF p. 157 means $z + u = 0$). Letting $u$ be free gives $z = -u$, $x = -z = u$, and $y = -x = -u$.`,
          String.raw`Hence $(x, y, z, u) = u(1, -1, -1, 1)$, so $\ker(T)$ has basis $\{(1, -1, -1, 1)\}$ and $\dim(\ker(T)) = 1$. Check: $T(1, -1, -1, 1) = (0, 0, 0)$ and $\dim(\mathbb{R}^4) = 4 = 1 + 3$.`,
        ],
        finalAnswer: String.raw`Basis($\operatorname{Im}(T)$) $= \{(1, 0, 1), (0, 1, 1), (0, 0, 1)\}$ ($\dim = 3$), Basis($\ker(T)$) $= \{(1, -1, -1, 1)\}$ ($\dim = 1$); $4 = 3 + 1$.`,
      },
      {
        id: 'ch6-t2-ex-03',
        title: 'Derivative Operator on Polynomials',
        problem: String.raw`Find bases for $\ker(D)$ and $\operatorname{Im}(D)$ of the differentiation map $D : P_3(\mathbb{R}) \to P_2(\mathbb{R})$, $D(p(x)) = p'(x)$, and verify Rank-Nullity.`,
        steps: [
          String.raw`For an arbitrary polynomial $p(x) = a_0 + a_1 x + a_2 x^2 + a_3 x^3 \in P_3(\mathbb{R})$, we have $D(p(x)) = a_1 + 2a_2 x + 3a_3 x^2$.`,
          String.raw`Setting $D(p(x)) = 0$ (the zero polynomial) forces every coefficient to vanish: $a_1 = 0$, $2a_2 = 0 \implies a_2 = 0$, and $3a_3 = 0 \implies a_3 = 0$, while $a_0 \in \mathbb{R}$ remains free.`,
          String.raw`Thus $\ker(D) = \{a_0 \mid a_0 \in \mathbb{R}\} = \operatorname{span}\{1\}$, with basis $\{1\}$ and $\dim(\ker(D)) = 1$. $D$ is not injective (for example, $D(x^2 + 5) = D(x^2 - 3) = 2x$).`,
          String.raw`Every target polynomial $b_0 + b_1 x + b_2 x^2 \in P_2(\mathbb{R})$ is reached by $p(x) = b_0 x + \frac{b_1}{2}x^2 + \frac{b_2}{3}x^3 \in P_3(\mathbb{R})$. Therefore $\operatorname{Im}(D) = P_2(\mathbb{R})$, with basis $\{1, x, x^2\}$ and $\dim(\operatorname{Im}(D)) = 3$.`,
          String.raw`Verify Rank-Nullity (using $\dim(P_n) = n + 1$): $\dim(P_3(\mathbb{R})) = 4 = 1 + 3$.`,
        ],
        finalAnswer: String.raw`Basis($\ker(D)$) $= \{1\}$ ($\dim = 1$), Basis($\operatorname{Im}(D)$) $= \{1, x, x^2\}$ ($\dim = 3$); $4 = 1 + 3$.`,
      },
      {
        id: 'ch6-t2-ex-04',
        title: 'Skew-Symmetric Part Map on 2×2 Matrices',
        problem: String.raw`Prove that $T : M_{2\times 2}(\mathbb{R}) \to M_{2\times 2}(\mathbb{R})$, $T(A) = A - A^T$, is linear. Find bases for $\ker(T)$ and $\operatorname{Im}(T)$ and verify Rank-Nullity.`,
        steps: [
          String.raw`Linearity: $T(c_1 A + c_2 B) = (c_1 A + c_2 B) - (c_1 A + c_2 B)^T = c_1(A - A^T) + c_2(B - B^T) = c_1 T(A) + c_2 T(B)$, so $T$ is linear.`,
          String.raw`For $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$, compute explicitly: $T(A) = \begin{bmatrix} a & b \\ c & d \end{bmatrix} - \begin{bmatrix} a & c \\ b & d \end{bmatrix} = \begin{bmatrix} 0 & b - c \\ c - b & 0 \end{bmatrix} = (b - c)\begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix}$.`,
          String.raw`Kernel: $T(A) = 0 \iff b - c = 0 \iff b = c$ (symmetric $2 \times 2$ matrices). Writing $A = a\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix} + d\begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix} + b\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$ exhibits the general element.`,
          String.raw`These three matrices are linearly independent, giving $\dim(\ker(T)) = 3$.`,
          String.raw`Image: every output is a scalar multiple of $\begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix}$ (skew-symmetric matrices), so $\operatorname{Im}(T)$ has basis $\left\{\begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix}\right\}$ and $\dim(\operatorname{Im}(T)) = 1$. Check: $\dim(M_{2\times 2}(\mathbb{R})) = 4 = 3 + 1$.`,
        ],
        finalAnswer: String.raw`Basis($\ker(T)$) $= \left\{\begin{bmatrix}1&0\\0&0\end{bmatrix}, \begin{bmatrix}0&0\\0&1\end{bmatrix}, \begin{bmatrix}0&1\\1&0\end{bmatrix}\right\}$ ($\dim = 3$), Basis($\operatorname{Im}(T)$) $= \left\{\begin{bmatrix}0&1\\-1&0\end{bmatrix}\right\}$ ($\dim = 1$); $4 = 3 + 1$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch6-t2-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Test whether $T : \mathbb{R}^2 \to \mathbb{R}^3$, $T(x, y) = (x + y,\; x - y,\; 2y)$, is injective by computing $\ker(T)$.`,
        steps: [
          String.raw`Solve $T(x, y) = (0, 0, 0)$: $x + y = 0$, $x - y = 0$, and $2y = 0$.`,
          String.raw`The third equation gives $y = 0$. Substituting into the first gives $x = 0$ (which also satisfies $x - y = 0$).`,
          String.raw`Only $(0, 0)$ maps to zero, so $\ker(T) = \{\mathbf{0}\}$ and $T$ is injective.`,
        ],
        answer: String.raw`Yes, it is injective ($\ker(T) = \{(0, 0)\}$).`,
      },
      {
        id: 'ch6-t2-try-02',
        difficulty: 'Temel',
        prompt: String.raw`Find bases for $\ker(T)$ and $\operatorname{Im}(T)$ of $T : \mathbb{R}^3 \to \mathbb{R}$, $T(x, y, z) = x + 2y + 3z$, and verify Rank-Nullity.`,
        steps: [
          String.raw`From $x + 2y + 3z = 0$ we get $x = -2y - 3z$. Setting $y = s$ and $z = t$ yields $(x, y, z) = (-2s - 3t,\; s,\; t) = s(-2, 1, 0) + t(-3, 0, 1)$.`,
          String.raw`Because $(-2, 1, 0)$ and $(-3, 0, 1)$ are not scalar multiples of each other, they form a basis of $\ker(T)$ and $\dim(\ker(T)) = 2$.`,
          String.raw`Since $T(1, 0, 0) = 1 \ne 0$, $\operatorname{Im}(T) = \mathbb{R}$ with basis $\{1\}$ and $\dim(\operatorname{Im}(T)) = 1$. Rank-Nullity: $3 = 2 + 1$.`,
        ],
        answer: String.raw`Basis($\ker(T)$) $= \{(-2, 1, 0), (-3, 0, 1)\}$, Basis($\operatorname{Im}(T)$) $= \{1\}$; $3 = 2 + 1$.`,
      },
      {
        id: 'ch6-t2-try-03',
        difficulty: 'Orta',
        prompt: String.raw`Find bases for $\ker(T)$ and $\operatorname{Im}(T)$ of $T : P_2(\mathbb{R}) \to \mathbb{R}^2$, $T(p) = \big(p(0),\; p(1)\big)$, and verify Rank-Nullity.`,
        steps: [
          String.raw`Writing $p(x) = a + bx + cx^2$ gives $T(p) = (a,\; a + b + c)$.`,
          String.raw`For the kernel, $a = 0$ and $a + b + c = 0 \implies b = -c$. Hence $p(x) = -cx + cx^2 = c(x^2 - x)$, giving basis $\{x^2 - x\}$ and $\dim(\ker(T)) = 1$.`,
          String.raw`For the image, $T(1) = (1, 1)$ and $T(x) = (0, 1)$ are linearly independent in $\mathbb{R}^2$, so they span all of $\mathbb{R}^2$ ($\dim(\operatorname{Im}(T)) = 2$). Check: $\dim(P_2(\mathbb{R})) = 3 = 1 + 2$.`,
        ],
        answer: String.raw`Basis($\ker(T)$) $= \{x^2 - x\}$ ($\dim = 1$), $\operatorname{Im}(T) = \mathbb{R}^2$ ($\dim = 2$); $3 = 1 + 2$.`,
      },
      {
        id: 'ch6-t2-try-04',
        difficulty: 'Orta',
        prompt: String.raw`Use Rank-Nullity to answer both questions: (a) Can a linear map $T : \mathbb{R}^5 \to \mathbb{R}^3$ be injective? (b) Can a linear map $S : \mathbb{R}^3 \to \mathbb{R}^5$ be surjective?`,
        steps: [
          String.raw`(a) Because $\operatorname{Im}(T) \le \mathbb{R}^3$, we have $\dim(\operatorname{Im}(T)) \le 3$. Thus $\dim(\ker(T)) = 5 - \dim(\operatorname{Im}(T)) \ge 5 - 3 = 2 > 0$. Since $\ker(T)$ is nontrivial, $T$ cannot be injective.`,
          String.raw`(b) We have $\dim(\operatorname{Im}(S)) = 3 - \dim(\ker(S)) \le 3 < 5 = \dim(\mathbb{R}^5)$, so $\operatorname{Im}(S)$ can never equal $\mathbb{R}^5$. Thus $S$ cannot be surjective.`,
        ],
        answer: String.raw`No to both: $T$ cannot be injective ($\dim(\ker(T)) \ge 2$) and $S$ cannot be surjective ($\dim(\operatorname{Im}(S)) \le 3$).`,
      },
      {
        id: 'ch6-t2-try-05',
        difficulty: 'İleri',
        prompt: String.raw`Find a basis for the kernel of the trace functional $T : M_{2\times 2}(\mathbb{R}) \to \mathbb{R}$, $T\begin{bmatrix} a & b \\ c & d \end{bmatrix} = a + d$, and verify Rank-Nullity.`,
        steps: [
          String.raw`$T(A) = 0 \iff a + d = 0 \iff d = -a$, while $b$ and $c$ are free.`,
          String.raw`Decompose by free parameters: $\begin{bmatrix} a & b \\ c & -a \end{bmatrix} = a\begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix} + b\begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix} + c\begin{bmatrix} 0 & 0 \\ 1 & 0 \end{bmatrix}$. These three matrices are linearly independent, so $\dim(\ker(T)) = 3$.`,
          String.raw`Because $T\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix} = 1 \ne 0$, we have $\operatorname{Im}(T) = \mathbb{R}$ ($\dim(\operatorname{Im}(T)) = 1$). Check: $\dim(M_{2\times 2}(\mathbb{R})) = 4 = 3 + 1$.`,
        ],
        answer: String.raw`Basis($\ker(T)$) $= \left\{\begin{bmatrix}1&0\\0&-1\end{bmatrix}, \begin{bmatrix}0&1\\0&0\end{bmatrix}, \begin{bmatrix}0&0\\1&0\end{bmatrix}\right\}$, $\dim(\operatorname{Im}(T)) = 1$; $4 = 3 + 1$.`,
      },
    ],
  },
  {
    id: 'ch6-t3',
    chapterId: 'ch6',
    number: '6.3',
    title: 'Operations and Composition of Linear Transformations',
    shortSummary: 'Sums, differences, scalar multiples, and composition S∘T.',
    pdfPages: 'PDF pp. 158–163',
    blocks: [
      {
        type: 'heading',
        text: 'Building new linear maps from existing ones',
      },
      {
        type: 'paragraph',
        text: String.raw`Linear transformations can be combined algebraically just like vectors and functions: you can add them, scale them by real numbers, and chain them so the output of one feeds straight into the input of the next. In fact, the collection of all linear transformations from a fixed domain $V$ to a fixed codomain $W$ forms a vector space in its own right under pointwise addition and scalar multiplication.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Sum, Difference, and Scalar Multiple',
        body: [
          String.raw`Let $T, S : V \to W$ be linear transformations sharing the same domain and codomain, and let $c \in \mathbb{R}$. Pointwise addition, subtraction, and scalar multiplication are defined by:`,
        ],
        latex: String.raw`\begin{aligned}
(T \pm S)(\mathbf{x}) &= T(\mathbf{x}) \pm S(\mathbf{x}) \\
(cT)(\mathbf{x}) &= c\,T(\mathbf{x})
\end{aligned}`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Why T + S and cT Stay Linear',
        body: [
          String.raw`For arbitrary $\mathbf{x}, \mathbf{y} \in V$ and $k \in \mathbb{R}$:`,
          String.raw`Sum: $(T + S)(\mathbf{x} + \mathbf{y}) = T(\mathbf{x} + \mathbf{y}) + S(\mathbf{x} + \mathbf{y}) = T(\mathbf{x}) + T(\mathbf{y}) + S(\mathbf{x}) + S(\mathbf{y}) = (T + S)(\mathbf{x}) + (T + S)(\mathbf{y})$, and $(T + S)(k\mathbf{x}) = T(k\mathbf{x}) + S(k\mathbf{x}) = k\,T(\mathbf{x}) + k\,S(\mathbf{x}) = k(T + S)(\mathbf{x})$.`,
          String.raw`Scalar multiple: $(cT)(\mathbf{x} + \mathbf{y}) = c\,T(\mathbf{x} + \mathbf{y}) = c\big(T(\mathbf{x}) + T(\mathbf{y})\big) = (cT)(\mathbf{x}) + (cT)(\mathbf{y})$, and $(cT)(k\mathbf{x}) = c\,T(k\mathbf{x}) = c\big(k\,T(\mathbf{x})\big) = k\big(c\,T(\mathbf{x})\big) = k(cT)(\mathbf{x})$.`,
        ],
      },
      {
        type: 'heading',
        text: 'Composition (S ∘ T) and matching intermediate spaces',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Composition of Linear Transformations',
        body: [
          String.raw`Let $T : V \to W$ and $S : W \to U$ be linear transformations. Feeding the output of $T$ directly into $S$ produces the composite map $S \circ T : V \to U$.`,
          String.raw`Always read compositions from right to left: apply $T$ first, then apply $S$ to the resulting vector $T(\mathbf{x}) \in W$.`,
        ],
        latex: String.raw`(S \circ T)(\mathbf{x}) = S\big(T(\mathbf{x})\big), \qquad V \xrightarrow{\;T\;} W \xrightarrow{\;S\;} U`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'The Composition of Two Linear Maps Is Linear',
        body: [
          String.raw`Take any $\mathbf{x}_1, \mathbf{x}_2 \in V$ and $c_1, c_2 \in \mathbb{R}$. Applying linearity of $T$ and then linearity of $S$ gives a one-chain proof:`,
        ],
        latex: String.raw`\begin{aligned}
(S \circ T)(c_1\mathbf{x}_1 + c_2\mathbf{x}_2) &= S\big(T(c_1\mathbf{x}_1 + c_2\mathbf{x}_2)\big) \\
&= S\big(c_1 T(\mathbf{x}_1) + c_2 T(\mathbf{x}_2)\big) \\
&= c_1 S\big(T(\mathbf{x}_1)\big) + c_2 S\big(T(\mathbf{x}_2)\big) \\
&= c_1 (S \circ T)(\mathbf{x}_1) + c_2 (S \circ T)(\mathbf{x}_2)
\end{aligned}`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Intermediate Spaces Must Match',
        body: [
          String.raw`For $S \circ T$ to be defined, the codomain of $T$ must coincide with the domain of $S$. If $T : \mathbb{R}^2 \to \mathbb{R}^3$ and $S : \mathbb{R}^3 \to \mathbb{R}^4$, then $S \circ T : \mathbb{R}^2 \to \mathbb{R}^4$ is completely valid (the middle space $\mathbb{R}^3$ matches), whereas $T \circ S$ is undefined because $S$ outputs vectors in $\mathbb{R}^4$ while $T$ only accepts inputs in $\mathbb{R}^2$.`,
        ],
      },
      {
        type: 'heading',
        text: 'Why order matters and what powers of T mean',
      },
      {
        type: 'paragraph',
        text: String.raw`Even when both $S \circ T$ and $T \circ S$ are defined, they usually differ: composition is not commutative. On $\mathbb{R}^2$, let $P(x, y) = (x, 0)$ (projection onto the $x$-axis) and $R(x, y) = (-y, x)$ ($90^\circ$ counterclockwise rotation). Projecting first and rotating second gives $(R \circ P)(x, y) = R(x, 0) = (0, x)$, while rotating first and projecting second gives $(P \circ R)(x, y) = P(-y, x) = (-y, 0)$. The point $(1, 0)$ lands at $(0, 1)$ under $R \circ P$, yet collapses to $(0, 0)$ under $P \circ R$. For an operator mapping a space to itself ($T : V \to V$), repeated composition defines powers: $T^0 = I_V$, $T^2 = T \circ T$, and $T^3 = T \circ T \circ T$.`,
      },
      {
        type: 'heading',
        text: 'Invertible linear maps and inverse formulas',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Existence, Linearity, and Reversal Rule for Inverses',
        body: [
          String.raw`A linear transformation $T : V \to W$ is invertible if it is bijective (both injective and surjective), meaning there is a unique map $T^{-1} : W \to V$ such that $T^{-1} \circ T = I_V$ and $T \circ T^{-1} = I_W$. (When $V$ and $W$ are finite-dimensional with $\dim(V) = \dim(W)$, verifying $\ker(T) = \{\mathbf{0}_V\}$ alone guarantees invertibility.)`,
          String.raw`$T^{-1}$ is automatically linear: for any $\mathbf{y}_1 = T(\mathbf{x}_1)$ and $\mathbf{y}_2 = T(\mathbf{x}_2)$, $T(c_1\mathbf{x}_1 + c_2\mathbf{x}_2) = c_1\mathbf{y}_1 + c_2\mathbf{y}_2$. Applying $T^{-1}$ to both sides yields $T^{-1}(c_1\mathbf{y}_1 + c_2\mathbf{y}_2) = c_1 T^{-1}(\mathbf{y}_1) + c_2 T^{-1}(\mathbf{y}_2)$.`,
          String.raw`When inverting a composition, undo the outer step first (the shoes-and-socks rule): $(T^{-1} \circ S^{-1}) \circ (S \circ T) = T^{-1} \circ I_W \circ T = I_V$, and symmetrically $(S \circ T) \circ (T^{-1} \circ S^{-1}) = I_U$.`,
        ],
        latex: String.raw`(S \circ T)^{-1} = T^{-1} \circ S^{-1}`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Operations and Composition Checklist',
        body: [
          String.raw`1. Before adding or subtracting maps, verify that their domains and codomains match; before composing $S \circ T$, verify that the codomain of $T$ matches the domain of $S$.`,
          String.raw`2. To evaluate $(S \circ T)(\mathbf{x}_0)$ at a single point, skip expanding the general formula: compute $T(\mathbf{x}_0)$ first and plug the result directly into $S$.`,
          String.raw`3. Remember that $T^2(x, y)$ never means squaring each component; in linear algebra it always denotes the composition $T(T(x, y))$.`,
          String.raw`4. To find $T^{-1}(\mathbf{y})$, solve the equation $T(\mathbf{x}) = \mathbf{y}$ for $\mathbf{x}$ in terms of $\mathbf{y}$, then verify $T(T^{-1}(\mathbf{y})) = \mathbf{y}$.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch6-t3-ex-01',
        title: 'Evaluating 2T − S and Comparing S ∘ T with T ∘ S',
        problem: String.raw`Let $T, S : \mathbb{R}^2 \to \mathbb{R}^2$ be $T(x, y) = (x + 2y,\; y - x)$ and $S(x, y) = (3x,\; x + y)$. Compute $(2T - S)(1, 2)$, $(S \circ T)(x, y)$, and $(T \circ S)(x, y)$.`,
        steps: [
          String.raw`Evaluate both maps at $(1, 2)$: $T(1, 2) = (1 + 4,\; 2 - 1) = (5, 1)$ and $S(1, 2) = (3,\; 1 + 2) = (3, 3)$.`,
          String.raw`Apply the pointwise rule: $(2T - S)(1, 2) = 2(5, 1) - (3, 3) = (10, 2) - (3, 3) = (7, -1)$.`,
          String.raw`Read $S \circ T$ right to left: $(S \circ T)(x, y) = S(T(x, y)) = S(x + 2y,\; y - x)$. Substituting $u = x + 2y$ and $v = y - x$ into $S(u, v) = (3u,\; u + v)$ yields $(3x + 6y,\; 3y)$.`,
          String.raw`Reverse the order: $(T \circ S)(x, y) = T(S(x, y)) = T(3x,\; x + y) = \big(3x + 2(x + y),\; (x + y) - 3x\big) = (5x + 2y,\; -2x + y)$.`,
          String.raw`Compare at $(1, 0)$: $(S \circ T)(1, 0) = (3, 0) \ne (5, -2) = (T \circ S)(1, 0)$, confirming $S \circ T \ne T \circ S$.`,
        ],
        finalAnswer: String.raw`$(2T - S)(1, 2) = (7, -1)$, $(S \circ T)(x, y) = (3x + 6y,\; 3y)$, and $(T \circ S)(x, y) = (5x + 2y,\; -2x + y)$.`,
      },
      {
        id: 'ch6-t3-ex-02',
        title: 'Kernel and Image of T² and Point Evaluation of S ∘ T',
        problem: String.raw`Given $T, S : \mathbb{R}^3 \to \mathbb{R}^3$ with $T(x, y, z) = (z, x, 0)$ and $S(x, y, z) = (0, x, y)$, find $T^2 = T \circ T$, bases for $\ker(T^2)$ and $\operatorname{Im}(T^2)$, and $(S \circ T)(1, 2, 3)$.`,
        steps: [
          String.raw`Compose $T$ with itself: $T^2(x, y, z) = T\big(T(x, y, z)\big) = T(z, x, 0)$. Applying $T(a, b, c) = (c, a, 0)$ to $(z, x, 0)$ gives $T^2(x, y, z) = (0, z, 0)$.`,
          String.raw`For the kernel, $T^2(x, y, z) = (0, 0, 0) \implies (0, z, 0) = (0, 0, 0) \implies z = 0$, with $x$ and $y$ free. So $\ker(T^2) = \{(x, y, 0) \mid x, y \in \mathbb{R}\}$ (the $xy$-plane).`,
          String.raw`Writing $(x, y, 0) = x(1, 0, 0) + y(0, 1, 0)$ gives basis $\{(1, 0, 0), (0, 1, 0)\}$ and $\dim(\ker(T^2)) = 2$.`,
          String.raw`For the image, $\operatorname{Im}(T^2) = \{(0, z, 0) \mid z \in \mathbb{R}\}$ (the $y$-axis), with basis $\{(0, 1, 0)\}$ and $\dim(\operatorname{Im}(T^2)) = 1$. Check Rank-Nullity: $3 = 2 + 1$.`,
          String.raw`Evaluate at $(1, 2, 3)$ directly: $(S \circ T)(1, 2, 3) = S\big(T(1, 2, 3)\big) = S(3, 1, 0) = (0, 3, 1)$.`,
        ],
        finalAnswer: String.raw`$T^2(x, y, z) = (0, z, 0)$, Basis($\ker(T^2)$) $= \{(1,0,0),(0,1,0)\}$, Basis($\operatorname{Im}(T^2)$) $= \{(0,1,0)\}$, $(S \circ T)(1, 2, 3) = (0, 3, 1)$.`,
      },
      {
        id: 'ch6-t3-ex-03',
        title: 'Finding T⁻¹ and Using (S ∘ T)⁻¹ = T⁻¹ ∘ S⁻¹',
        problem: String.raw`Let $T, S : \mathbb{R}^2 \to \mathbb{R}^2$ be $T(x, y) = (2x + y,\; 3x + 2y)$ and $S(x, y) = (x - y,\; y)$. Find $T^{-1}(u, v)$ and compute $(S \circ T)^{-1}(u, v)$ via $(S \circ T)^{-1} = T^{-1} \circ S^{-1}$.`,
        steps: [
          String.raw`Verify invertibility of $T$: $2x + y = 0$ and $3x + 2y = 0$ give $y = -2x \implies 3x - 4x = 0 \implies x = 0, y = 0$. Since $\ker(T) = \{\mathbf{0}\}$ and $\dim(\mathbb{R}^2) = \dim(\mathbb{R}^2)$, $T$ is bijective.`,
          String.raw`Solve $u = 2x + y$, $v = 3x + 2y$: compute $2u - v = (4x + 2y) - (3x + 2y) = x$ and $2v - 3u = (6x + 4y) - (6x + 3y) = y$. Thus $T^{-1}(u, v) = (2u - v,\; -3u + 2v)$.`,
          String.raw`For $S$, setting $u = x - y$ and $v = y$ gives $y = v$ and $x = u + v$, so $S^{-1}(u, v) = (u + v,\; v)$.`,
          String.raw`Apply the reversal rule: $(S \circ T)^{-1}(u, v) = T^{-1}\big(S^{-1}(u, v)\big) = T^{-1}(u + v,\; v) = \big(2(u + v) - v,\; -3(u + v) + 2v\big) = (2u + v,\; -3u - v)$.`,
          String.raw`Check: $(S \circ T)(x, y) = S(2x + y,\; 3x + 2y) = (-x - y,\; 3x + 2y)$. Substituting $(x, y) = (2u + v,\; -3u - v)$ returns $\big(-(2u+v)-(-3u-v),\; 3(2u+v)+2(-3u-v)\big) = (u, v)$.`,
        ],
        finalAnswer: String.raw`$T^{-1}(u, v) = (2u - v,\; -3u + 2v)$ and $(S \circ T)^{-1}(u, v) = (2u + v,\; -3u - v)$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch6-t3-try-01',
        difficulty: 'Temel',
        prompt: String.raw`For $T : \mathbb{R}^3 \to \mathbb{R}^3$, $T(x, y, z) = (y, z, 0)$, compute $T^2(x, y, z)$ and $T^3(x, y, z)$.`,
        steps: [
          String.raw`$T^2$ denotes composition $T \circ T$ (not squaring entries): $T^2(x, y, z) = T(y, z, 0) = (z, 0, 0)$.`,
          String.raw`Compose one more time: $T^3(x, y, z) = T\big(T^2(x, y, z)\big) = T(z, 0, 0) = (0, 0, 0)$. (Every slot shifts left until all become zero; $T^3$ is the zero map.)`,
        ],
        answer: String.raw`$T^2(x, y, z) = (z, 0, 0)$ and $T^3(x, y, z) = (0, 0, 0)$.`,
      },
      {
        id: 'ch6-t3-try-02',
        difficulty: 'Temel',
        prompt: String.raw`For $T, S : \mathbb{R}^2 \to \mathbb{R}^3$ with $T(x, y) = (2x,\; x + y,\; y)$ and $S(x, y) = (x - y,\; 3y,\; x)$, compute $(3T + S)(1, 2)$ and $(T - 4S)(1, 1)$.`,
        steps: [
          String.raw`$T(1, 2) = (2, 3, 2)$ and $S(1, 2) = (-1, 6, 1)$, so $(3T + S)(1, 2) = 3(2, 3, 2) + (-1, 6, 1) = (6, 9, 6) + (-1, 6, 1) = (5, 15, 7)$.`,
          String.raw`$T(1, 1) = (2, 2, 1)$ and $S(1, 1) = (0, 3, 1)$, so $(T - 4S)(1, 1) = (2, 2, 1) - 4(0, 3, 1) = (2, -10, -3)$.`,
        ],
        answer: String.raw`$(3T + S)(1, 2) = (5, 15, 7)$ and $(T - 4S)(1, 1) = (2, -10, -3)$.`,
      },
      {
        id: 'ch6-t3-try-03',
        difficulty: 'Orta',
        prompt: String.raw`Let $T : \mathbb{R}^2 \to \mathbb{R}^3$, $T(x, y) = (x,\; y,\; x - y)$, and $S : \mathbb{R}^3 \to \mathbb{R}^2$, $S(u, v, w) = (u + v,\; v + w)$. Which of $S \circ T$ and $T \circ S$ are defined? Compute the formula for each defined composition.`,
        steps: [
          String.raw`For $S \circ T$, the codomain of $T$ ($\mathbb{R}^3$) matches the domain of $S$ ($\mathbb{R}^3$), so $S \circ T : \mathbb{R}^2 \to \mathbb{R}^2$ is defined: $(S \circ T)(x, y) = S(x,\; y,\; x - y) = (x + y,\; x)$.`,
          String.raw`For $T \circ S$, the codomain of $S$ ($\mathbb{R}^2$) matches the domain of $T$ ($\mathbb{R}^2$), so $T \circ S : \mathbb{R}^3 \to \mathbb{R}^3$ is also defined: $(T \circ S)(u, v, w) = T(u + v,\; v + w) = (u + v,\; v + w,\; u - w)$.`,
          String.raw`Both exist, yet they cannot be equal because they act on different vector spaces.`,
        ],
        answer: String.raw`Both are defined: $(S \circ T)(x, y) = (x + y,\; x)$ ($\mathbb{R}^2 \to \mathbb{R}^2$) and $(T \circ S)(u, v, w) = (u + v,\; v + w,\; u - w)$ ($\mathbb{R}^3 \to \mathbb{R}^3$).`,
      },
      {
        id: 'ch6-t3-try-04',
        difficulty: 'İleri',
        prompt: String.raw`Find the inverse formula $T^{-1}(u, v, w)$ for $T : \mathbb{R}^3 \to \mathbb{R}^3$, $T(x, y, z) = (x + y,\; y + z,\; z)$, and verify that $T\big(T^{-1}(u, v, w)\big) = (u, v, w)$.`,
        steps: [
          String.raw`Solve $u = x + y$, $v = y + z$, $w = z$ by back-substitution starting from the last equation: $z = w$.`,
          String.raw`Substitute into the second equation: $y = v - z = v - w$. Substitute into the first: $x = u - y = u - (v - w) = u - v + w$.`,
          String.raw`Check: $T(u - v + w,\; v - w,\; w) = \big((u - v + w) + (v - w),\; (v - w) + w,\; w\big) = (u, v, w)$.`,
        ],
        answer: String.raw`$T^{-1}(u, v, w) = (u - v + w,\; v - w,\; w)$.`,
      },
    ],
  },
];
