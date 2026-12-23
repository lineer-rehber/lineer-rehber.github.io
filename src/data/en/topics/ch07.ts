import type { TopicContent } from '../../../types/curriculum';

export const CH07_TOPICS_EN: TopicContent[] = [
  {
    id: 'ch7-t1',
    chapterId: 'ch7',
    number: '7.1',
    title: 'Eigenvalues, Eigenvectors, and Eigenspaces',
    shortSummary: 'Equation T(x) = λx, eigenspace subspaces, and diagonalizability criterion.',
    pdfPages: 'PDF pp. 191–195',
    blocks: [
      {
        type: 'heading',
        text: 'The rare directions that do not rotate: eigenvector intuition',
      },
      {
        type: 'paragraph',
        text: String.raw`When a square matrix $A$ acts on vectors in the plane, most vectors both **change length** and **get knocked off their line**. Eigenvectors are the rare, special "invariant axes" that **stay right on their own span** — $A$ only stretches, shrinks, flips, or crushes them to zero by a scalar factor $\lambda$. That factor is the **eigenvalue**.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Eigenvalue and Eigenvector',
        body: [
          String.raw`For a linear operator $T : V \to V$, a scalar $\lambda$ is an **eigenvalue** if there exists a **nonzero** vector $\mathbf{x} \ne \mathbf{0}$ such that $T(\mathbf{x}) = \lambda\mathbf{x}$; $\mathbf{x}$ is a corresponding **eigenvector**.`,
          String.raw`For a square matrix $A$: $A\mathbf{x} = \lambda\mathbf{x}$ ($\mathbf{x} \ne \mathbf{0}$).`,
        ],
        latex: String.raw`\begin{aligned}
\text{For a linear operator:} &\quad T(\mathbf{x}) = \lambda\mathbf{x} \qquad (\lambda\text{: eigenvalue, } \mathbf{x} \ne \mathbf{0}\text{: eigenvector}) \\
\text{For a square matrix:} &\quad A\mathbf{x} = \lambda\mathbf{x} \qquad (\lambda\text{: eigenvalue, } \mathbf{x} \ne \mathbf{0}\text{: eigenvector})
\end{aligned}`,
      },
      {
        type: 'table',
        headers: [String.raw`Value of $\lambda$`, 'Geometric Effect on Eigenvector'],
        rows: [
          [String.raw`$\lambda > 1$`, '**Stretches** in the same direction.'],
          [String.raw`$0 < \lambda < 1$`, '**Shrinks** in the same direction.'],
          [String.raw`$\lambda = 1$`, 'Leaves it **unchanged**.'],
          [String.raw`$\lambda = 0$`, String.raw`Crushes it to zero (**$\mathbf{x} \in \ker A$** — completely valid!).`],
          [String.raw`$\lambda < 0$`, String.raw`**Flips** direction and scales by $|\lambda|$ ($\lambda = -1$: pure reflection).`],
        ],
        caption: String.raw`Quick micro-example: $M = \begin{bmatrix} 3 & 0 \\ 0 & -1 \end{bmatrix}$ stretches $(1, 0)$ to $3(1, 0)$ ($\lambda=3$) and flips $(0, 1)$ to $-1(0, 1)$ ($\lambda=-1$), while $(1, 1)$ turns into $(3, -1)$ — off its original line, so NOT an eigenvector.`,
      },
      {
        type: 'callout',
        kind: 'correction',
        title: String.raw`Crucial Distinction: $\mathbf{x} = \mathbf{0}$ Is Forbidden, $\lambda = 0$ Is Allowed!`,
        body: [
          String.raw`1. **Why must $\mathbf{x} \ne \mathbf{0}$?** If zero were allowed, $A\mathbf{0} = \lambda\mathbf{0}$ would hold for *every* matrix and *every* scalar $\lambda$, making eigenvalues meaningless.`,
          String.raw`2. **Can $\lambda = 0$?** Yes! Whenever $A\mathbf{x} = \mathbf{0}$ has a nonzero solution ($\ker A \ne \{\mathbf{0}\}$), $\lambda = 0$ is a genuine eigenvalue and $\mathbf{x}$ is its eigenvector.`,
        ],
      },
      {
        type: 'paragraph',
        text: String.raw`All eigenvectors for a given $\lambda$ together with the zero vector form a subspace called the **eigenspace** $E_\lambda = \ker(A - \lambda I_n)$ — the entire collection of vectors scaled by $\lambda$. (The zero vector is included so $E_\lambda$ is a subspace, though $\mathbf{0}$ itself is **never** called an eigenvector.)`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Fundamental Diagonalizability Criterion',
        body: [
          String.raw`A linear operator $T : V \to V$ on a finite-dimensional space has a **diagonal matrix** relative to some basis if and only if **the eigenvectors of $T$ form a basis of $V$**.`,
        ],
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Classic Examples',
        body: [
          String.raw`- For the identity map $I(\mathbf{x}) = \mathbf{x}$, $\lambda = 1$ is the only eigenvalue and every nonzero vector is an eigenvector.`,
          String.raw`- For the derivative operator $D(f) = f'$, $D(e^{3x}) = 3e^{3x}$ shows $\lambda = 3$ is an eigenvalue with eigenvector $e^{3x}$ (differentiating just scales it by $3$!).`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch7-t1-ex-01',
        title: 'Checking Candidate Eigenvectors',
        problem: String.raw`Test whether $\mathbf{v}_1 = (1, 1)$ and $\mathbf{v}_2 = (1, 0)$ are eigenvectors of $$A = \begin{bmatrix} 4 & 1 \\ 2 & 3 \end{bmatrix}.$$`,
        steps: [
          String.raw`By definition, a nonzero vector $\mathbf{v}$ is an eigenvector if $A\mathbf{v} = \lambda\mathbf{v}$ for some scalar $\lambda$ ($A\mathbf{v}$ must stay parallel to $\mathbf{v}$).`,
          String.raw`Test $\mathbf{v}_1 = (1, 1)$: $A\mathbf{v}_1 = \begin{bmatrix} 4 & 1 \\ 2 & 3 \end{bmatrix}\begin{bmatrix} 1 \\ 1 \end{bmatrix} = \begin{bmatrix} 4 + 1 \\ 2 + 3 \end{bmatrix} = \begin{bmatrix} 5 \\ 5 \end{bmatrix} = 5\begin{bmatrix} 1 \\ 1 \end{bmatrix} = 5\mathbf{v}_1$. Since $\lambda = 5$ works, **$\mathbf{v}_1$ is an eigenvector**.`,
          String.raw`Test $\mathbf{v}_2 = (1, 0)$: $A\mathbf{v}_2 = \begin{bmatrix} 4 & 1 \\ 2 & 3 \end{bmatrix}\begin{bmatrix} 1 \\ 0 \end{bmatrix} = \begin{bmatrix} 4 + 0 \\ 2 + 0 \end{bmatrix} = \begin{bmatrix} 4 \\ 2 \end{bmatrix}$.`,
          String.raw`Comparing $\begin{bmatrix} 4 \\ 2 \end{bmatrix}$ with $\lambda\begin{bmatrix} 1 \\ 0 \end{bmatrix} = \begin{bmatrix} \lambda \\ 0 \end{bmatrix}$ shows $2 \ne 0$, so no scalar $\lambda$ works — **$\mathbf{v}_2$ is not an eigenvector**.`,
        ],
        finalAnswer: String.raw`$\mathbf{v}_1 = (1, 1)$ is an eigenvector ($\lambda = 5$); $\mathbf{v}_2 = (1, 0)$ is not.`,
      },
    ],
    tryIt: [
      {
        id: 'ch7-t1-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Find the eigenspace $E_1$ corresponding to $\lambda = 1$ for $$B = \begin{bmatrix} 2 & -3 \\ 1 & -2 \end{bmatrix}.$$`,
        steps: [
          String.raw`By definition $E_1 = \ker(B - 1\cdot I_2)$, so first subtract $1$ from the main diagonal of $B$: $B - I_2 = \begin{bmatrix} 2 - 1 & -3 \\ 1 & -2 - 1 \end{bmatrix} = \begin{bmatrix} 1 & -3 \\ 1 & -3 \end{bmatrix}$.`,
          String.raw`Solve $(B - I_2)\mathbf{x} = \mathbf{0}$: both rows give the exact same equation, $x_1 - 3x_2 = 0 \implies x_1 = 3x_2$.`,
          String.raw`Set the free variable $x_2 = t \in \mathbb{R}$ and write in vector form: $\mathbf{x} = (3t, t) = t(3, 1)$.`,
          String.raw`Thus $E_1 = \{t(3, 1) \mid t \in \mathbb{R}\}$ (a line through the origin with basis $\{(3, 1)\}$).`,
        ],
        answer: String.raw`$E_1 = \{t(3, 1) \mid t \in \mathbb{R}\}$; basis $\{(3, 1)\}$.`,
      },
    ],
  },
  {
    id: 'ch7-t2',
    chapterId: 'ch7',
    number: '7.2',
    title: 'Characteristic Polynomial and Repeated Roots',
    shortSummary: 'Solving |A − λI| = 0, similarity invariance, cubic factoring, and independence.',
    pdfPages: 'PDF pp. 196–210',
    blocks: [
      {
        type: 'heading',
        text: String.raw`Where does $\det(A - \lambda I) = 0$ actually come from?`,
      },
      {
        type: 'paragraph',
        text: String.raw`You cannot solve $A\mathbf{x} = \lambda\mathbf{x}$ directly because both $\lambda$ and $\mathbf{x}$ are unknown. The trick is simple: rewrite $\lambda\mathbf{x} = \lambda I_n\mathbf{x}$ and move everything to one side to get **$(A - \lambda I_n)\mathbf{x} = \mathbf{0}$**. We want a **nonzero** solution $\mathbf{x}$. For a square matrix $M$, the homogeneous system $M\mathbf{x} = \mathbf{0}$ has nonzero solutions *if and only if* $M$ is singular — meaning **$\det(M) = 0$**!`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Characteristic Matrix, Polynomial, and Equation',
        body: [
          String.raw`For an $n \times n$ matrix $A$, $A - \lambda I_n$ is the **characteristic matrix**, its determinant is the **characteristic polynomial**, and setting it to $0$ gives the **characteristic equation**:`,
        ],
        latex: String.raw`p(\lambda) = \det(A - \lambda I_n) = 0`,
      },
      {
        type: 'callout',
        kind: 'property',
        title: String.raw`Fast Shortcut for $2 \times 2$ Matrices`,
        body: [
          String.raw`You don't need to expand a $2 \times 2$ determinant from scratch every time:`,
          String.raw`**Micro-example:** For $A = \begin{bmatrix} 2 & 3 \\ 1 & 4 \end{bmatrix}$, $\operatorname{tr}(A) = 2 + 4 = 6$ and $\det(A) = 8 - 3 = 5$. Immediately $\lambda^2 - 6\lambda + 5 = (\lambda - 5)(\lambda - 1) = 0 \implies \lambda_1 = 5, \lambda_2 = 1$!`,
        ],
        latex: String.raw`\lambda^2 - \operatorname{tr}(A)\,\lambda + \det(A) = 0`,
      },
      {
        type: 'callout',
        kind: 'tip',
        title: String.raw`Strategy for Factoring $3 \times 3$ Cubics (PDF pp. 206–210)`,
        body: [
          String.raw`1. **Hunt for zeros first:** Expand along the row or column with the most zeros; often a factor $(\lambda - a)$ pops straight out!`,
          String.raw`2. **Test integer divisors** of the constant term ($\pm 1, \pm 2, \dots$) to find one root $\lambda_1$.`,
          String.raw`3. **Divide out $(\lambda - \lambda_1)$** using polynomial division to reduce to a quadratic.`,
          String.raw`4. **Algebraic multiplicity:** If a root appears $k$ times in the factorization, its multiplicity is $k$ ($1$: **simple**, $2$: **double**, $3$: **triple**). E.g., in $p(\lambda) = (\lambda - 1)^3(\lambda + 2)^2(\lambda - 4)$, $1$ is triple, $-2$ is double, and $4$ is simple.`,
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Similarity Invariance and Independence',
        body: [
          String.raw`1. **Eigenvalues:** Real roots of $p(\lambda) = 0$ are the real eigenvalues of $A$.`,
          String.raw`2. **Basis Independence:** Similar matrices ($B = P^{-1}AP$) share the **exact same characteristic polynomial** and eigenvalues.`,
          String.raw`3. **Linear Independence:** Eigenvectors belonging to **distinct** eigenvalues $\lambda_1, \dots, \lambda_k$ are **linearly independent**.`,
        ],
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Common Sign Mistake',
        body: [
          String.raw`When forming $A - \lambda I$, subtract $\lambda$ **only from the main diagonal** — leave off-diagonal entries untouched! Also remember the **minus sign** in front of $\operatorname{tr}(A)$ in $\lambda^2 - \operatorname{tr}(A)\lambda + \det(A)$.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch7-t2-ex-01',
        title: 'Characteristic Polynomial with a Repeated Root',
        problem: String.raw`$$A = \begin{bmatrix} 2 & 1 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & -1 \end{bmatrix}$$ Find the characteristic polynomial and eigenvalues with multiplicities.`,
        steps: [
          String.raw`Subtract $\lambda$ from the main diagonal to form the characteristic matrix: $A - \lambda I_3 = \begin{bmatrix} 2 - \lambda & 1 & 0 \\ 0 & 2 - \lambda & 0 \\ 0 & 0 & -1 - \lambda \end{bmatrix}$.`,
          String.raw`Since every entry below the main diagonal is $0$, $A - \lambda I_3$ is **upper triangular**, so its determinant is simply the product of its diagonal entries.`,
          String.raw`Write the characteristic polynomial and equation: $p(\lambda) = (2 - \lambda)(2 - \lambda)(-1 - \lambda) = (2 - \lambda)^2(-1 - \lambda) = 0$.`,
          String.raw`Read off the roots and multiplicities: $(2 - \lambda)^2 = 0 \implies \lambda = 2$ (**double**, multiplicity $2$), and $-1 - \lambda = 0 \implies \lambda = -1$ (**simple**, multiplicity $1$).`,
        ],
        finalAnswer: '$p(\\lambda) = (2-\\lambda)^2(-1-\\lambda)$; $\\lambda = 2$ (double), $\\lambda = -1$ (simple).',
      },
    ],
    tryIt: [
      {
        id: 'ch7-t2-try-01',
        difficulty: 'Orta',
        prompt: String.raw`Find the characteristic polynomial and eigenvalues of $$C = \begin{bmatrix} 3 & 2 \\ 1 & 4 \end{bmatrix}.$$ (Verify $\lambda_1 + \lambda_2 = \operatorname{tr}(C)$ and $\lambda_1\lambda_2 = \det(C)$.)`,
        steps: [
          String.raw`Compute $p(\lambda) = \det(C - \lambda I_2)$ with $C - \lambda I_2 = \begin{bmatrix} 3 - \lambda & 2 \\ 1 & 4 - \lambda \end{bmatrix}$: $(3 - \lambda)(4 - \lambda) - 2(1) = (12 - 7\lambda + \lambda^2) - 2 = \lambda^2 - 7\lambda + 10$.`,
          String.raw`Factor $p(\lambda) = 0$ (numbers multiplying to $10$ and summing to $-7$ are $-5$ and $-2$): $(\lambda - 5)(\lambda - 2) = 0$.`,
          String.raw`Eigenvalues: $\lambda_1 = 5$ and $\lambda_2 = 2$.`,
          String.raw`Verify with trace and determinant: $5 + 2 = 7 = 3 + 4 = \operatorname{tr}(C)$ and $5 \cdot 2 = 10 = 12 - 2 = \det(C)$.`,
        ],
        answer: '$p(\\lambda) = \\lambda^2 - 7\\lambda + 10$; eigenvalues $\\lambda_1 = 5$, $\\lambda_2 = 2$.',
      },
    ],
  },
  {
    id: 'ch7-t3',
    chapterId: 'ch7',
    number: '7.3',
    title: 'Diagonalizing a Matrix',
    shortSummary: '5-step algorithm, computing P⁻¹AP = D, and non-diagonalizable examples.',
    pdfPages: 'PDF pp. 211–233',
    blocks: [
      {
        type: 'heading',
        text: 'Why is diagonalization so useful?',
      },
      {
        type: 'paragraph',
        text: String.raw`Computing $A^{100}$ by direct matrix multiplication is miserable. Once you write **$A = PDP^{-1}$**, though, every interior $P^{-1}P = I$ cancels out like dominoes and you get **$A^k = P D^k P^{-1}$**! Raising a diagonal matrix to the $k$-th power simply raises each diagonal entry to the $k$-th power.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Diagonalizable Matrix and Power Formula',
        body: [
          String.raw`An $n \times n$ matrix $A$ is **diagonalizable** if there exists an invertible matrix $P$ such that $D = P^{-1}AP$ is **diagonal**. The columns of $P$ are linearly independent eigenvectors of $A$, and the diagonal entries of $D$ are the corresponding eigenvalues **in the same order**.`,
        ],
        latex: String.raw`\begin{aligned}
\text{Diagonalization:} &\quad D = P^{-1} A P \\
\text{Reconstructing } A: &\quad A = P D P^{-1} \\
k\text{-th power shortcut:} &\quad A^k = P D^k P^{-1} = P\,\operatorname{diag}(\lambda_1^k, \dots, \lambda_n^k)\,P^{-1}
\end{aligned}`,
      },
      {
        type: 'callout',
        kind: 'property',
        title: '5-Step Diagonalization Algorithm',
        body: [
          String.raw`1. Compute $p(\lambda) = |A - \lambda I_n|$.`,
          String.raw`2. Find all roots of $p(\lambda) = 0$. (If fewer than $n$ real roots exist counting multiplicity, $A$ is not diagonalizable over $\mathbb{R}$.)`,
          String.raw`3. Solve $(A - \lambda I_n)\mathbf{x} = \mathbf{0}$ for each eigenvalue to get a basis for each eigenspace.`,
          String.raw`4. If you obtain **$n$ linearly independent eigenvectors**, $A$ is diagonalizable; otherwise it is **not**.`,
          String.raw`5. Place those eigenvectors as columns of $P = [\mathbf{v}_1 \mid \cdots \mid \mathbf{v}_n]$ and put $\lambda_1, \dots, \lambda_n$ on the diagonal of $D$ **in the exact same order**: $D = P^{-1}AP$.`,
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Distinct Real Eigenvalues Theorem (Guaranteed Shortcut)',
        body: [
          String.raw`If an $n \times n$ matrix $A$ has **$n$ distinct real eigenvalues**, their eigenvectors are automatically linearly independent, so $A$ is **guaranteed to be diagonalizable**! (You still compute the eigenvectors to assemble $P$, of course.)`,
        ],
      },
      {
        type: 'heading',
        text: 'When repeated roots fail: the shear matrix',
      },
      {
        type: 'paragraph',
        text: String.raw`Let $k$ be an eigenvalue's algebraic multiplicity and $\dim E_\lambda$ its geometric multiplicity. You always have $1 \le \dim E_\lambda \le k$; diagonalizability requires **equality ($\dim E_\lambda = k$)** for every repeated eigenvalue. Consider the shear $S = \begin{bmatrix} 2 & 1 \\ 0 & 2 \end{bmatrix}$: $\lambda = 2$ is a double root ($k = 2$), yet $(S - 2I)\mathbf{x} = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \mathbf{0}$ forces $x_2 = 0$, leaving only $E_2 = \operatorname{span}\{(1, 0)\}$ — so **$\dim E_2 = 1 < 2$**. Geometrically, a shear tilts every non-horizontal line, so there are simply not enough invariant axes to build a basis of $\mathbb{R}^2$.`,
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Column-Order Matching Warning',
        body: [
          String.raw`1. **Match columns to diagonal entries:** If $P = [\mathbf{v}_1 \mid \mathbf{v}_2]$, then $D = \begin{bmatrix} \lambda_1 & 0 \\ 0 & \lambda_2 \end{bmatrix}$. Swapping columns of $P$ swaps the diagonal entries of $D$!`,
          String.raw`2. **Fast verification:** Check **$AP = PD$** *before* inverting $P$ (column-by-column, that is just $A\mathbf{v}_j = \lambda_j \mathbf{v}_j$). It catches mistakes in seconds.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch7-t3-ex-01',
        title: 'Diagonalizing a 2×2 Matrix',
        problem: String.raw`Diagonalize $$A = \begin{bmatrix} 1 & 4 \\ 2 & 3 \end{bmatrix}$$ by finding $P$ and $D = P^{-1}AP$.`,
        steps: [
          String.raw`Solve $\det(A - \lambda I_2) = 0$: $(1 - \lambda)(3 - \lambda) - 4(2) = (3 - 4\lambda + \lambda^2) - 8 = \lambda^2 - 4\lambda - 5 = (\lambda - 5)(\lambda + 1) = 0$. With two distinct real eigenvalues ($\lambda_1 = 5$, $\lambda_2 = -1$), $A$ is guaranteed diagonalizable.`,
          String.raw`Eigenvector for $\lambda_1 = 5$: $(A - 5I)\mathbf{x} = \begin{bmatrix} -4 & 4 \\ 2 & -2 \end{bmatrix}\mathbf{x} = \mathbf{0} \implies -4x_1 + 4x_2 = 0 \implies x_1 = x_2$. Choosing $x_2 = 1$ gives $\mathbf{v}_1 = (1, 1)$.`,
          String.raw`Eigenvector for $\lambda_2 = -1$: $(A + I)\mathbf{x} = \begin{bmatrix} 2 & 4 \\ 2 & 4 \end{bmatrix}\mathbf{x} = \mathbf{0} \implies 2x_1 + 4x_2 = 0 \implies x_1 = -2x_2$. Choosing $x_2 = 1$ gives $\mathbf{v}_2 = (-2, 1)$.`,
          String.raw`Assemble $P$ from the eigenvectors as columns: $P = \begin{bmatrix} 1 & -2 \\ 1 & 1 \end{bmatrix}$. Since $\det(P) = 1(1) - (-2)(1) = 3 \ne 0$, $P^{-1} = \frac{1}{3}\begin{bmatrix} 1 & 2 \\ -1 & 1 \end{bmatrix}$.`,
          String.raw`First compute $AP = \begin{bmatrix} 1 & 4 \\ 2 & 3 \end{bmatrix}\begin{bmatrix} 1 & -2 \\ 1 & 1 \end{bmatrix} = \begin{bmatrix} 5 & 2 \\ 5 & -1 \end{bmatrix}$.`,
          String.raw`Left-multiply by $P^{-1}$: $D = P^{-1}AP = \frac{1}{3}\begin{bmatrix} 1 & 2 \\ -1 & 1 \end{bmatrix}\begin{bmatrix} 5 & 2 \\ 5 & -1 \end{bmatrix} = \frac{1}{3}\begin{bmatrix} 15 & 0 \\ 0 & -3 \end{bmatrix} = \begin{bmatrix} 5 & 0 \\ 0 & -1 \end{bmatrix}$ (diagonal order matches the columns of $P$!).`,
        ],
        finalAnswer: String.raw`$P = \begin{bmatrix} 1 & -2 \\ 1 & 1 \end{bmatrix}$, $D = \begin{bmatrix} 5 & 0 \\ 0 & -1 \end{bmatrix}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch7-t3-try-01',
        difficulty: 'Orta',
        prompt: String.raw`Is $$N = \begin{bmatrix} 4 & 3 \\ 0 & 4 \end{bmatrix}$$ diagonalizable? Justify.`,
        steps: [
          String.raw`Because $N$ is upper triangular, its eigenvalues are its diagonal entries: $\lambda_1 = \lambda_2 = 4$ (double root, algebraic multiplicity $k = 2$).`,
          String.raw`Solve $(N - 4I)\mathbf{x} = \mathbf{0}$: $\begin{bmatrix} 0 & 3 \\ 0 & 0 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}$. The first row forces $3x_2 = 0 \implies x_2 = 0$, while $x_1 = t \in \mathbb{R}$ is free.`,
          String.raw`So $E_4 = \{t(1, 0) \mid t \in \mathbb{R}\}$ has geometric multiplicity $\dim E_4 = 1$.`,
          String.raw`Since $\dim E_4 = 1 < 2 = k$, we lack $2$ linearly independent eigenvectors to build $P$ — $N$ is **not diagonalizable**.`,
        ],
        answer: 'No, it is not diagonalizable ($\\dim E_4 = 1 < 2$).',
      },
    ],
  },
  {
    id: 'ch7-t4',
    chapterId: 'ch7',
    number: '7.4',
    title: 'Symmetric Matrices and Eigenvalue Properties',
    shortSummary: 'Symmetric matrix theorem (real roots, orthogonal eigenvectors) and key properties.',
    pdfPages: 'PDF pp. 234–239',
    blocks: [
      {
        type: 'heading',
        text: 'The best-behaved matrices in linear algebra: symmetric matrices',
      },
      {
        type: 'paragraph',
        text: String.raw`An ordinary real matrix can have complex eigenvalues, skewed eigenvector axes, or fail to diagonalize altogether. A real **symmetric matrix** ($A^T = A$) avoids *every single one* of those headaches: all roots are real, eigenspaces are mutually perpendicular, and repeated eigenvalues always supply a full set of independent eigenvectors!`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Diagonalization of Symmetric Matrices',
        body: [
          String.raw`Every real **symmetric matrix** ($A^T = A$) is diagonalizable, and:`,
          String.raw`1. All roots of its characteristic polynomial are **real**.`,
          String.raw`2. Eigenvectors corresponding to distinct eigenvalues are **orthogonal**.`,
          String.raw`3. Every eigenvalue of algebraic multiplicity **$k$** has **$k$ linearly independent eigenvectors** ($\dim E_\lambda = k$; geometric multiplicity = algebraic multiplicity).`,
          String.raw`4. Choosing **orthonormal** eigenvectors yields an orthogonal matrix $P$ with **$P^{-1} = P^T$**, so you don't even have to invert $P$: $P^T A P = D$!`,
        ],
      },
      {
        type: 'heading',
        text: 'Orthogonal diagonalization micro-example',
      },
      {
        type: 'paragraph',
        text: String.raw`Take the symmetric matrix $A = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$. Its eigenvalues are $\lambda_1 = 1$ with $\mathbf{v}_1 = (1, 1)$ and $\lambda_2 = -1$ with $\mathbf{v}_2 = (-1, 1)$. Notice $\langle \mathbf{v}_1, \mathbf{v}_2 \rangle = -1 + 1 = 0$! Divide each by $\sqrt{2}$ to form $P = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix}$. Then $P^T P = I$ (so $P^{-1} = P^T$), and $P^T A P = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$.`,
      },
      {
        type: 'table',
        headers: ['Golden Property (PDF p. 239)', 'Quick Intuition'],
        rows: [
          ['Eigenvalues of a triangular matrix are its diagonal entries.', String.raw`$A - \lambda I$ stays triangular, so its determinant is the diagonal product.`],
          [String.raw`$A$ and $A^T$ have the same eigenvalues.`, String.raw`$\det(A^T - \lambda I) = \det((A - \lambda I)^T) = \det(A - \lambda I)$.`],
          [String.raw`A nilpotent matrix ($A^q = 0$) has only $\lambda = 0$.`, String.raw`$A\mathbf{x} = \lambda\mathbf{x} \implies \mathbf{0} = A^q\mathbf{x} = \lambda^q\mathbf{x}$; since $\mathbf{x}\ne\mathbf{0}$, $\lambda = 0$.`],
          [String.raw`$\det(A) = \prod \lambda_i$ and $\operatorname{tr}(A) = \sum \lambda_i$ (over $\mathbb{C}$).`, String.raw`Constant term and next-to-leading coefficient of $p(\lambda) = \prod(\lambda_i - \lambda)$.`],
          [String.raw`$A$ is singular $\iff \lambda = 0$ is an eigenvalue.`, String.raw`$\det(A) = 0 \iff A\mathbf{x} = \mathbf{0}$ has a nonzero solution.`],
          [String.raw`If $A$ is diagonalizable, so are $A^T$ and $A^n$ ($n\in\mathbb{N}$).`, String.raw`$A = PDP^{-1} \implies A^n = PD^nP^{-1}$ and $A^T = (P^{-1})^T D P^T$.`],
        ],
      },
      {
        type: 'callout',
        kind: 'correction',
        title: String.raw`Why We Specify "Over $\mathbb{C}$"`,
        body: [
          String.raw`The identities $\det(A) = \prod \lambda_i$ and $\operatorname{tr}(A) = \sum \lambda_i$ hold universally once you include **all complex roots of $p(\lambda)$ over $\mathbb{C}$** with multiplicity. For example, the $90^\circ$ rotation matrix $R = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$ has $p(\lambda) = \lambda^2 + 1 = 0$: **no real roots**, but over $\mathbb{C}$ its roots are $\lambda_1 = i$ and $\lambda_2 = -i$. Check: $\lambda_1 + \lambda_2 = i - i = 0 = \operatorname{tr}(R)$ and $\lambda_1 \lambda_2 = -i^2 = 1 = \det(R)$!`,
        ],
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Quick Exam Checklist',
        body: [
          String.raw`1. **Always cross-check with $\det(A)$ and $\operatorname{tr}(A)$:** the moment you find eigenvalues, verify their sum equals the trace and their product equals the determinant.`,
          String.raw`2. **Repeated root in a symmetric matrix?** Two independent eigenvectors inside the *same* eigenspace aren't automatically orthogonal — if you need an orthonormal $P$, run **Gram-Schmidt** inside that eigenspace!`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch7-t4-ex-01',
        title: 'Orthogonal Eigenvectors of a Symmetric Matrix',
        problem: String.raw`Find the eigenvalues and eigenvectors of the symmetric matrix $$S = \begin{bmatrix} 2 & 2 \\ 2 & 5 \end{bmatrix}$$ and verify that the eigenvectors are orthogonal.`,
        steps: [
          String.raw`Solve the characteristic equation: $|S - \lambda I_2| = (2 - \lambda)(5 - \lambda) - 2(2) = (10 - 7\lambda + \lambda^2) - 4 = \lambda^2 - 7\lambda + 6 = (\lambda - 6)(\lambda - 1) = 0$. Both roots ($\lambda_1 = 6$, $\lambda_2 = 1$) are real, as guaranteed for symmetric matrices.`,
          String.raw`Eigenvector for $\lambda_1 = 6$: $(S - 6I)\mathbf{x} = \begin{bmatrix} -4 & 2 \\ 2 & -1 \end{bmatrix}\mathbf{x} = \mathbf{0} \implies 2x_1 - x_2 = 0 \implies x_2 = 2x_1$. Picking $x_1 = 1$ gives $\mathbf{v}_1 = (1, 2)$.`,
          String.raw`Eigenvector for $\lambda_2 = 1$: $(S - I)\mathbf{x} = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}\mathbf{x} = \mathbf{0} \implies x_1 + 2x_2 = 0 \implies x_1 = -2x_2$. Picking $x_2 = 1$ gives $\mathbf{v}_2 = (-2, 1)$.`,
          String.raw`Check orthogonality with the dot product: $\langle \mathbf{v}_1, \mathbf{v}_2 \rangle = 1(-2) + 2(1) = -2 + 2 = 0$.`,
          String.raw`Since the inner product vanishes, $\mathbf{v}_1 \perp \mathbf{v}_2$ — confirming the symmetric matrix theorem!`,
        ],
        finalAnswer: String.raw`$\lambda_1 = 6 \to (1, 2)$, $\lambda_2 = 1 \to (-2, 1)$; $\langle \mathbf{v}_1, \mathbf{v}_2 \rangle = 0$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch7-t4-try-01',
        difficulty: 'Temel',
        prompt: String.raw`A $3 \times 3$ matrix has eigenvalues $\lambda_1 = 2$, $\lambda_2 = -3$, $\lambda_3 = 5$. Find $\det(A)$, $\operatorname{tr}(A)$, and whether $A$ is invertible.`,
        steps: [
          String.raw`By the eigenvalue product rule (over $\mathbb{C}$): $\det(A) = \lambda_1\lambda_2\lambda_3 = 2 \cdot (-3) \cdot 5 = -30$.`,
          String.raw`By the eigenvalue sum rule (over $\mathbb{C}$): $\operatorname{tr}(A) = \lambda_1 + \lambda_2 + \lambda_3 = 2 + (-3) + 5 = 4$.`,
          String.raw`A square matrix is invertible iff $\lambda = 0$ is **not** an eigenvalue (equivalently, $\det(A) \ne 0$).`,
          String.raw`Because none of $2, -3, 5$ equals $0$ ($\det(A) = -30 \ne 0$), $A$ is **invertible (non-singular)**.`,
        ],
        answer: '$\\det(A) = -30$, $\\operatorname{tr}(A) = 4$; invertible.',
      },
    ],
  },
];
