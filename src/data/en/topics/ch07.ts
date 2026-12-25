import type { TopicContent } from '../../../types/curriculum';

export const CH07_TOPICS_EN: TopicContent[] = [
  {
    id: 'ch7-t1',
    chapterId: 'ch7',
    number: '7.1',
    title: 'Eigenvalues, Eigenvectors, and Eigenspaces',
    shortSummary: 'Equation T(x) = λx, invariant-line geometry, eigenspace subspace proof, and diagonalizability criterion.',
    pdfPages: 'PDF pp. 191–195',
    blocks: [
      {
        type: 'heading',
        text: 'Directions that do not rotate: invariant-line intuition',
      },
      {
        type: 'paragraph',
        text: String.raw`When a square matrix $A$ acts on vectors in the plane, most vectors both change length and swing off their original line. A few special directions behave differently: when $A$ hits them, they stay on the same line through the origin and are only stretched, shrunk, reversed, or collapsed to zero by a scalar factor $\lambda$. Nonzero vectors lying along those invariant lines are eigenvectors, and the scaling factor $\lambda$ is the corresponding eigenvalue.`,
      },
      {
        type: 'diagram',
        diagramId: 'eigenvector-invariant-line',
        caption: String.raw`Invariant-line geometry: an eigenvector satisfying $A\mathbf{v} = \lambda\mathbf{v}$ remains on $\operatorname{span}\{\mathbf{v}\}$ after the transformation, whereas a generic vector $\mathbf{w}$ rotates off its line.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Eigenvalue and Eigenvector',
        body: [
          String.raw`Let $V$ be a vector space and $T : V \to V$ a linear operator. A scalar $\lambda$ is an eigenvalue of $T$ if there exists a nonzero vector $\mathbf{x} \ne \mathbf{0}$ in $V$ such that $T(\mathbf{x}) = \lambda\mathbf{x}$; any such $\mathbf{x}$ is an eigenvector corresponding to $\lambda$.`,
          String.raw`For an $n \times n$ matrix $A$, the same condition reads $A\mathbf{x} = \lambda\mathbf{x}$ ($\mathbf{x} \ne \mathbf{0}$).`,
        ],
        latex: String.raw`\begin{aligned}
\text{For a linear operator:} &\quad T(\mathbf{x}) = \lambda\mathbf{x} \qquad (\mathbf{x} \ne \mathbf{0}) \\
\text{For a square matrix:} &\quad A\mathbf{x} = \lambda\mathbf{x} \qquad (\mathbf{x} \ne \mathbf{0})
\end{aligned}`,
      },
      {
        type: 'table',
        headers: [String.raw`Range of $\lambda$`, 'Geometric Effect on the Eigenvector'],
        rows: [
          [String.raw`$\lambda > 1$`, 'Stretches in the same direction.'],
          [String.raw`$0 < \lambda < 1$`, 'Shrinks in the same direction.'],
          [String.raw`$\lambda = 1$`, 'Leaves the vector fixed.'],
          [String.raw`$\lambda = 0$`, String.raw`Collapses the vector to zero ($\mathbf{x} \in \ker A$).`],
          [String.raw`$-1 < \lambda < 0$`, String.raw`Reverses direction and shrinks by $|\lambda|$.`],
          [String.raw`$\lambda = -1$`, 'Reflects across the origin while preserving length.'],
          [String.raw`$\lambda < -1$`, String.raw`Reverses direction and stretches by $|\lambda|$.`],
        ],
        caption: String.raw`Example: $M = \begin{bmatrix} 3 & 0 \\ 0 & -1 \end{bmatrix}$ stretches $(1, 0)$ to $(3, 0) = 3(1, 0)$ ($\lambda = 3$) and flips $(0, 1)$ to $(0, -1) = -1(0, 1)$ ($\lambda = -1$). However, $(1, 1)$ maps to $(3, -1)$, off its original line, so it is not an eigenvector.`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: String.raw`Why $\mathbf{x} = \mathbf{0}$ Is Excluded While $\lambda = 0$ Is Allowed`,
        body: [
          String.raw`If the zero vector were permitted as an eigenvector, $A\mathbf{0} = \mathbf{0} = \lambda\mathbf{0}$ would hold automatically for every matrix $A$ and every scalar $\lambda$. Every number would become an eigenvalue of every matrix, making the definition useless. Requiring $\mathbf{x} \ne \mathbf{0}$ avoids that triviality.`,
          String.raw`By contrast, $\lambda = 0$ is a genuine eigenvalue: whenever the homogeneous system $A\mathbf{x} = \mathbf{0}$ admits a nonzero solution (i.e., $\ker A \ne \{\mathbf{0}\}$, equivalently $\det(A) = 0$), zero is an eigenvalue and every nonzero vector in $\ker A$ is an eigenvector for $\lambda = 0$.`,
        ],
      },
      {
        type: 'heading',
        text: 'Eigenspaces ($E_\lambda$) and proof that $E_\lambda$ is a subspace',
      },
      {
        type: 'paragraph',
        text: String.raw`Once $\mathbf{x}$ satisfies $A\mathbf{x} = \lambda\mathbf{x}$, every nonzero scalar multiple $c\mathbf{x}$ also satisfies $A(c\mathbf{x}) = c(A\mathbf{x}) = c(\lambda\mathbf{x}) = \lambda(c\mathbf{x})$, so eigenvectors always occur in entire invariant subspaces. Adjoining the zero vector so the set becomes closed as a subspace yields the eigenspace $E_\lambda$ (keeping in mind that $\mathbf{0}$ belongs to $E_\lambda$ as a subspace element, though it is never called an eigenvector).`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: String.raw`The Eigenspace $E_\lambda = \ker(A - \lambda I_n)$ Is a Subspace`,
        body: [
          String.raw`For any $n \times n$ matrix $A$ and scalar $\lambda$, $E_\lambda = \{\mathbf{x} \in \mathbb{R}^n \mid A\mathbf{x} = \lambda\mathbf{x}\}$ is a subspace of $\mathbb{R}^n$. We check the three subspace axioms directly:`,
          String.raw`1. Contains zero: $A\mathbf{0} = \mathbf{0} = \lambda\mathbf{0}$, so $\mathbf{0} \in E_\lambda$.`,
          String.raw`2. Closed under addition: if $\mathbf{u}, \mathbf{v} \in E_\lambda$, then $A(\mathbf{u} + \mathbf{v}) = A\mathbf{u} + A\mathbf{v} = \lambda\mathbf{u} + \lambda\mathbf{v} = \lambda(\mathbf{u} + \mathbf{v})$, so $\mathbf{u} + \mathbf{v} \in E_\lambda$.`,
          String.raw`3. Closed under scalar multiplication: if $\mathbf{u} \in E_\lambda$ and $c \in \mathbb{R}$, then $A(c\mathbf{u}) = c(A\mathbf{u}) = c(\lambda\mathbf{u}) = \lambda(c\mathbf{u})$, so $c\mathbf{u} \in E_\lambda$.`,
        ],
      },
      {
        type: 'formula',
        latex: String.raw`E_\lambda = \ker(A - \lambda I_n) = \{\mathbf{x} \in \mathbb{R}^n \mid (A - \lambda I_n)\mathbf{x} = \mathbf{0}\}`,
        caption: String.raw`Rewriting $A\mathbf{x} = \lambda\mathbf{x}$ as $(A - \lambda I_n)\mathbf{x} = \mathbf{0}$ identifies $E_\lambda$ directly as the solution space (kernel) of a homogeneous linear system.`,
      },
      {
        type: 'heading',
        text: 'Geometric and differential-operator examples',
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Projections, Reflections, and the Derivative Operator',
        body: [
          String.raw`1. Orthogonal projection onto the $x$-axis, $P(x, y) = (x, 0)$: vectors along the $x$-axis stay unchanged ($\lambda = 1$), while vectors along the $y$-axis collapse to zero ($\lambda = 0$).`,
          String.raw`2. Reflection across the line $y = x$, $R(x, y) = (y, x)$: $(1, 1)$ stays fixed ($\lambda = 1$), while $(-1, 1)$ flips to its negative ($\lambda = -1$).`,
          String.raw`3. Identity map $I(\mathbf{x}) = \mathbf{x}$: $\lambda = 1$ is the only eigenvalue, and every nonzero vector is an eigenvector.`,
          String.raw`4. Derivative operator $D(f) = f'$: $D(e^{kx}) = ke^{kx}$ shows that $e^{kx}$ is an eigenfunction (eigenvector) with eigenvalue $\lambda = k$.`,
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Fundamental Diagonalizability Criterion',
        body: [
          String.raw`Let $T : V \to V$ be a linear operator on a finite-dimensional vector space $V$. $T$ has a diagonal matrix relative to some basis of $V$ if and only if the eigenvectors of $T$ can be assembled into a basis of $V$. In Section 7.3 we turn this criterion into a concrete matrix algorithm.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch7-t1-ex-01',
        title: 'Checking Candidate Eigenvectors',
        problem: String.raw`Determine which of $\mathbf{v}_1 = (1, 1)$, $\mathbf{v}_2 = (1, 0)$, and $\mathbf{v}_3 = (1, -2)$ are eigenvectors of $$A = \begin{bmatrix} 4 & 1 \\ 2 & 3 \end{bmatrix}.$$`,
        steps: [
          String.raw`A nonzero vector $\mathbf{v}$ is an eigenvector iff $A\mathbf{v} = \lambda\mathbf{v}$ for some scalar $\lambda$, meaning the output remains a scalar multiple of the input.`,
          String.raw`For $\mathbf{v}_1 = (1, 1)$: $A\mathbf{v}_1 = \begin{bmatrix} 4 & 1 \\ 2 & 3 \end{bmatrix}\begin{bmatrix} 1 \\ 1 \end{bmatrix} = \begin{bmatrix} 5 \\ 5 \end{bmatrix} = 5\begin{bmatrix} 1 \\ 1 \end{bmatrix} = 5\mathbf{v}_1$. Thus $\mathbf{v}_1$ is an eigenvector with $\lambda = 5$.`,
          String.raw`For $\mathbf{v}_2 = (1, 0)$: $A\mathbf{v}_2 = \begin{bmatrix} 4 & 1 \\ 2 & 3 \end{bmatrix}\begin{bmatrix} 1 \\ 0 \end{bmatrix} = \begin{bmatrix} 4 \\ 2 \end{bmatrix}$. This cannot equal $\lambda\begin{bmatrix} 1 \\ 0 \end{bmatrix} = \begin{bmatrix} \lambda \\ 0 \end{bmatrix}$ since $2 \ne 0$, so $\mathbf{v}_2$ is not an eigenvector.`,
          String.raw`For $\mathbf{v}_3 = (1, -2)$: $A\mathbf{v}_3 = \begin{bmatrix} 4 & 1 \\ 2 & 3 \end{bmatrix}\begin{bmatrix} 1 \\ -2 \end{bmatrix} = \begin{bmatrix} 4 - 2 \\ 2 - 6 \end{bmatrix} = \begin{bmatrix} 2 \\ -4 \end{bmatrix} = 2\begin{bmatrix} 1 \\ -2 \end{bmatrix} = 2\mathbf{v}_3$. Thus $\mathbf{v}_3$ is an eigenvector with $\lambda = 2$.`,
        ],
        finalAnswer: String.raw`$\mathbf{v}_1 = (1, 1)$ is an eigenvector ($\lambda = 5$), $\mathbf{v}_2 = (1, 0)$ is not, and $\mathbf{v}_3 = (1, -2)$ is an eigenvector ($\lambda = 2$).`,
      },
      {
        id: 'ch7-t1-ex-02',
        title: String.raw`The Eigenvalue $\lambda = 0$ and Two Eigenspaces`,
        problem: String.raw`For $$A = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix},$$ find the eigenspaces $E_2$ and $E_0$ corresponding to $\lambda = 2$ and $\lambda = 0$, together with a basis for each.`,
        steps: [
          String.raw`For $\lambda = 2$, form $A - 2I_2 = \begin{bmatrix} 1 - 2 & 1 \\ 1 & 1 - 2 \end{bmatrix} = \begin{bmatrix} -1 & 1 \\ 1 & -1 \end{bmatrix}$. Both rows of $(A - 2I_2)\mathbf{x} = \mathbf{0}$ give $-x_1 + x_2 = 0$, or $x_1 = x_2$.`,
          String.raw`Setting $x_2 = t \in \mathbb{R}$ gives $E_2 = \{t(1, 1) \mid t \in \mathbb{R}\} = \operatorname{span}\{(1, 1)\}$. Check: $A(1, 1) = (2, 2) = 2(1, 1)$.`,
          String.raw`For $\lambda = 0$, $A - 0I_2 = A = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}$. Solving $A\mathbf{x} = \mathbf{0}$ gives $x_1 + x_2 = 0 \implies x_1 = -x_2$.`,
          String.raw`Setting $x_2 = s \in \mathbb{R}$ gives $E_0 = \{s(-1, 1) \mid s \in \mathbb{R}\} = \operatorname{span}\{(-1, 1)\}$. Because $\ker A \ne \{\mathbf{0}\}$, $\lambda = 0$ is a valid eigenvalue with basis $\{(-1, 1)\}$. Check: $A(-1, 1) = (0, 0) = 0(-1, 1)$.`,
        ],
        finalAnswer: String.raw`$E_2 = \operatorname{span}\{(1, 1)\}$ (basis $\{(1, 1)\}$), $E_0 = \operatorname{span}\{(-1, 1)\}$ (basis $\{(-1, 1)\}$).`,
      },
      {
        id: 'ch7-t1-ex-03',
        title: String.raw`A Two-Dimensional Eigenspace (Plane) in $\mathbb{R}^3$`,
        problem: String.raw`Find the eigenspace $E_2$ and a basis for it for $\lambda = 2$ and $$C = \begin{bmatrix} 3 & -1 & 1 \\ 1 & 1 & 1 \\ 1 & -1 & 3 \end{bmatrix}.$$`,
        steps: [
          String.raw`Subtract $2$ from the main diagonal: $C - 2I_3 = \begin{bmatrix} 1 & -1 & 1 \\ 1 & -1 & 1 \\ 1 & -1 & 1 \end{bmatrix}$.`,
          String.raw`All three rows are identical, so $(C - 2I_3)\mathbf{x} = \mathbf{0}$ reduces to the single equation $x_1 - x_2 + x_3 = 0 \implies x_1 = x_2 - x_3$.`,
          String.raw`Two free variables remain: set $x_2 = s$ and $x_3 = t$ ($s, t \in \mathbb{R}$). Then $\mathbf{x} = (s - t,\; s,\; t) = s(1, 1, 0) + t(-1, 0, 1)$.`,
          String.raw`The vectors $(1, 1, 0)$ and $(-1, 0, 1)$ are not scalar multiples, so they are linearly independent and span a plane through the origin ($\dim E_2 = 2$). Check: $C(1, 1, 0) = (2, 2, 0) = 2(1, 1, 0)$ and $C(-1, 0, 1) = (-2, 0, 2) = 2(-1, 0, 1)$.`,
        ],
        finalAnswer: String.raw`$E_2 = \operatorname{span}\{(1, 1, 0), (-1, 0, 1)\}$, basis $\{(1, 1, 0), (-1, 0, 1)\}$ ($\dim E_2 = 2$).`,
      },
    ],
    tryIt: [
      {
        id: 'ch7-t1-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Find the eigenspace $E_1$ corresponding to $\lambda = 1$ for $$B = \begin{bmatrix} 2 & -3 \\ 1 & -2 \end{bmatrix}.$$`,
        steps: [
          String.raw`Since $E_1 = \ker(B - I_2)$, subtract $1$ from the main diagonal: $B - I_2 = \begin{bmatrix} 1 & -3 \\ 1 & -3 \end{bmatrix}$.`,
          String.raw`Solving $(B - I_2)\mathbf{x} = \mathbf{0}$ yields $x_1 - 3x_2 = 0 \implies x_1 = 3x_2$.`,
          String.raw`Setting $x_2 = t \in \mathbb{R}$ gives $\mathbf{x} = (3t, t) = t(3, 1)$. Check: $B(3, 1) = (6 - 3, 3 - 2) = (3, 1) = 1(3, 1)$.`,
        ],
        answer: String.raw`$E_1 = \{t(3, 1) \mid t \in \mathbb{R}\}$; basis $\{(3, 1)\}$.`,
      },
      {
        id: 'ch7-t1-try-02',
        difficulty: 'Temel',
        prompt: String.raw`Which of $\mathbf{u} = (2, -1)$ and $\mathbf{w} = (1, -1)$ is an eigenvector of $$A = \begin{bmatrix} 5 & 4 \\ 1 & 2 \end{bmatrix}?$$ State its eigenvalue.`,
        steps: [
          String.raw`Compute $A\mathbf{u} = \begin{bmatrix} 5 & 4 \\ 1 & 2 \end{bmatrix}\begin{bmatrix} 2 \\ -1 \end{bmatrix} = \begin{bmatrix} 6 \\ 0 \end{bmatrix}$. The second component vanishes while $\mathbf{u}$ has second component $-1 \ne 0$, so $A\mathbf{u}$ is not a multiple of $\mathbf{u}$.`,
          String.raw`Compute $A\mathbf{w} = \begin{bmatrix} 5 & 4 \\ 1 & 2 \end{bmatrix}\begin{bmatrix} 1 \\ -1 \end{bmatrix} = \begin{bmatrix} 5 - 4 \\ 1 - 2 \end{bmatrix} = \begin{bmatrix} 1 \\ -1 \end{bmatrix} = 1\cdot\mathbf{w}$.`,
          String.raw`Hence $\mathbf{w} = (1, -1)$ is an eigenvector with eigenvalue $\lambda = 1$.`,
        ],
        answer: String.raw`$\mathbf{u}$ is not an eigenvector; $\mathbf{w} = (1, -1)$ is an eigenvector ($\lambda = 1$).`,
      },
      {
        id: 'ch7-t1-try-03',
        difficulty: 'Orta',
        prompt: String.raw`Is $\lambda = 0$ an eigenvalue of $$M = \begin{bmatrix} 3 & -6 \\ -1 & 2 \end{bmatrix}?$$ If so, find $E_0$.`,
        steps: [
          String.raw`$\lambda = 0$ is an eigenvalue iff $M\mathbf{x} = \mathbf{0}$ has a nonzero solution.`,
          String.raw`The first row gives $3x_1 - 6x_2 = 0 \implies x_1 = 2x_2$, and the second row gives the same relation $-x_1 + 2x_2 = 0$.`,
          String.raw`Setting $x_2 = t \in \mathbb{R}$ gives $\mathbf{x} = t(2, 1)$. Nonzero solutions exist for $t \ne 0$, so $\lambda = 0$ is an eigenvalue and $E_0 = \ker(M) = \{t(2, 1) \mid t \in \mathbb{R}\}$.`,
        ],
        answer: String.raw`Yes, $\lambda = 0$ is an eigenvalue; $E_0 = \{t(2, 1) \mid t \in \mathbb{R}\}$.`,
      },
    ],
  },
  {
    id: 'ch7-t2',
    chapterId: 'ch7',
    number: '7.2',
    title: 'Characteristic Polynomial and Repeated Roots',
    shortSummary: 'Deriving |A − λI| = 0, 2×2 trace-det shortcut, cubic factoring, multiplicities, and similarity invariance.',
    pdfPages: 'PDF pp. 196–210',
    blocks: [
      {
        type: 'heading',
        text: String.raw`Deriving $\det(A - \lambda I_n) = 0$`,
      },
      {
        type: 'paragraph',
        text: String.raw`Because both $\lambda$ and $\mathbf{x}$ are unknown in $A\mathbf{x} = \lambda\mathbf{x}$, we cannot solve the equation directly as a linear system. The first move is to bring $\lambda\mathbf{x}$ to the left side. Since subtracting a scalar $\lambda$ from a matrix $A$ is undefined, we rewrite $\lambda\mathbf{x} = \lambda I_n\mathbf{x}$ and factor $\mathbf{x}$ out on the right.`,
      },
      {
        type: 'formula',
        latex: String.raw`A\mathbf{x} = \lambda\mathbf{x} \iff A\mathbf{x} - \lambda I_n\mathbf{x} = \mathbf{0} \iff (A - \lambda I_n)\mathbf{x} = \mathbf{0}`,
        caption: String.raw`Inserting $I_n$ turns a matrix-minus-scalar mismatch into a valid $n \times n$ matrix difference $A - \lambda I_n$.`,
      },
      {
        type: 'paragraph',
        text: String.raw`We now have a homogeneous system $(A - \lambda I_n)\mathbf{x} = \mathbf{0}$ and require a nonzero solution $\mathbf{x} \ne \mathbf{0}$. By the invertible matrix theorem, $M\mathbf{x} = \mathbf{0}$ has nontrivial solutions if and only if $M$ is singular — that is, $\det(M) = 0$. Finding eigenvalues therefore reduces to finding the roots of a single scalar polynomial. (Some examples in the course notes, such as PDF pp. 206–210, write $|\lambda I_n - A|$ instead of $|A - \lambda I_n|$; because $|\lambda I_n - A| = (-1)^n |A - \lambda I_n|$, the two polynomials differ only by a sign factor and share the exact same roots.)`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Characteristic Matrix, Polynomial, and Equation',
        body: [
          String.raw`For an $n \times n$ matrix $A$, $A - \lambda I_n$ is the characteristic matrix, its determinant is the characteristic polynomial of degree $n$, and setting it to zero yields the characteristic equation. Its real (or complex) roots are the eigenvalues of $A$.`,
        ],
        latex: String.raw`p(\lambda) = \det(A - \lambda I_n) = 0`,
      },
      {
        type: 'heading',
        text: String.raw`The $2 \times 2$ trace–determinant shortcut`,
      },
      {
        type: 'paragraph',
        text: String.raw`For a general $2 \times 2$ matrix $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$, expanding directly yields $|A - \lambda I_2| = (a - \lambda)(d - \lambda) - bc = \lambda^2 - (a + d)\lambda + (ad - bc)$. Recognizing $a + d = \operatorname{tr}(A)$ and $ad - bc = \det(A)$ lets us write the characteristic polynomial immediately without re-expanding the determinant.`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: String.raw`Fast $2 \times 2$ Characteristic Equation`,
        body: [
          String.raw`Example: for $A = \begin{bmatrix} 2 & 3 \\ 1 & 4 \end{bmatrix}$, $\operatorname{tr}(A) = 2 + 4 = 6$ and $\det(A) = 8 - 3 = 5$, so $\lambda^2 - 6\lambda + 5 = (\lambda - 5)(\lambda - 1) = 0$, giving $\lambda_1 = 5$ and $\lambda_2 = 1$.`,
        ],
        latex: String.raw`\lambda^2 - \operatorname{tr}(A)\,\lambda + \det(A) = 0`,
      },
      {
        type: 'heading',
        text: String.raw`Factoring $3 \times 3$ cubics and the rational root test`,
      },
      {
        type: 'paragraph',
        text: String.raw`For a $3 \times 3$ matrix, the characteristic equation is a cubic polynomial (PDF pp. 207–210). For a monic integer cubic $\lambda^3 + a_2\lambda^2 + a_1\lambda + a_0 = 0$, the rational root theorem tells us that any rational root must be an integer divisor of the constant term $a_0$ ($\pm 1, \pm 2, \dots$). Always scan for triangular structure or zero-rich rows and columns first, because expanding along them often extracts a linear factor before any cubic algebra is needed.`,
      },
      {
        type: 'list',
        ordered: true,
        items: [
          String.raw`Scan for triangularity and zeros: if $A - \lambda I_3$ is triangular, read the eigenvalues straight off the diagonal; if a row or column has two zeros, cofactor-expand along it to pull out a linear factor immediately.`,
          String.raw`Write in monic form: computing $\det(\lambda I_3 - A)$ guarantees leading coefficient $+1$ on $\lambda^3$, which reduces sign slips.`,
          String.raw`Test divisors of the constant term: plug small integer divisors ($\pm 1, \pm 2, \pm 3, \dots$) into $p(\lambda)$ until one gives $p(\lambda_1) = 0$.`,
          String.raw`Depress by polynomial division: divide out $(\lambda - \lambda_1)$ to leave a quadratic factor.`,
          String.raw`Solve and verify: factor or use the quadratic formula on the quotient, then check $\sum \lambda_i = \operatorname{tr}(A)$ and $\prod \lambda_i = \det(A)$.`,
        ],
      },
      {
        type: 'heading',
        text: 'Algebraic multiplicity vs geometric multiplicity',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Algebraic and Geometric Multiplicity',
        body: [
          String.raw`The algebraic multiplicity $m_a(\lambda_0)$ of an eigenvalue $\lambda_0$ is the exponent of $(\lambda - \lambda_0)$ in the factored characteristic polynomial ($1$: simple, $2$: double, $3$: triple).`,
          String.raw`Its geometric multiplicity $m_g(\lambda_0)$ is the dimension of its eigenspace: $m_g(\lambda_0) = \dim E_{\lambda_0} = \dim\ker(A - \lambda_0 I_n)$.`,
        ],
      },
      {
        type: 'table',
        headers: ['Feature', String.raw`Algebraic Multiplicity ($m_a$)`, String.raw`Geometric Multiplicity ($m_g$)`],
        rows: [
          ['Definition', String.raw`Exponent of $(\lambda - \lambda_0)$ in $p(\lambda)$`, String.raw`$\dim E_{\lambda_0} = n - \operatorname{rank}(A - \lambda_0 I_n)$`],
          ['How to compute', 'Factor the characteristic polynomial', String.raw`Count free variables in $(A - \lambda_0 I_n)\mathbf{x} = \mathbf{0}$`],
          ['Fundamental bound', String.raw`$m_a(\lambda_0) \ge m_g(\lambda_0)$`, String.raw`$1 \le m_g(\lambda_0) \le m_a(\lambda_0)$`],
          [String.raw`Example: $I_2$, $\lambda = 1$`, '$2$', '$2$ (two independent eigenvectors)'],
          [String.raw`Example: $\begin{bmatrix} 2 & 1 \\ 0 & 2 \end{bmatrix}$, $\lambda = 2$`, '$2$', '$1$ (only one independent eigenvector)'],
        ],
        caption: String.raw`For any simple eigenvalue ($m_a = 1$), the inequality forces $m_g = 1$. The distinction matters when eigenvalues repeat ($m_a \ge 2$).`,
      },
      {
        type: 'heading',
        text: 'Similarity invariance and linear independence',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Similar Matrices Share the Same Characteristic Polynomial',
        body: [
          String.raw`Let $A$ and $B$ be similar matrices, so $B = P^{-1}AP$ for some invertible matrix $P$. Then $A$ and $B$ have the exact same characteristic polynomial and therefore the same eigenvalues with the same algebraic multiplicities.`,
          String.raw`Proof: using $I_n = P^{-1} I_n P$, we write $B - \lambda I_n = P^{-1}AP - \lambda P^{-1}I_n P = P^{-1}(A - \lambda I_n)P$. By multiplicativity of the determinant:`,
          String.raw`$\det(B - \lambda I_n) = \det(P^{-1})\,\det(A - \lambda I_n)\,\det(P) = \det(P^{-1}P)\,\det(A - \lambda I_n) = \det(A - \lambda I_n)$.`,
          String.raw`Thus eigenvalues are intrinsic invariants of the underlying linear operator, independent of the chosen basis.`,
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Eigenvectors for Distinct Eigenvalues Are Linearly Independent',
        body: [
          String.raw`If $\mathbf{v}_1, \dots, \mathbf{v}_k$ are eigenvectors of an $n \times n$ matrix $A$ corresponding to pairwise distinct eigenvalues $\lambda_1, \dots, \lambda_k$, then $\{\mathbf{v}_1, \dots, \mathbf{v}_k\}$ is linearly independent.`,
          String.raw`Proof for $k = 2$: start with $c_1\mathbf{v}_1 + c_2\mathbf{v}_2 = \mathbf{0}$. Multiply on the left by $A$ to get $c_1\lambda_1\mathbf{v}_1 + c_2\lambda_2\mathbf{v}_2 = \mathbf{0}$, and subtract $\lambda_2$ times the first equation to obtain $c_1(\lambda_1 - \lambda_2)\mathbf{v}_1 = \mathbf{0}$. Since $\lambda_1 - \lambda_2 \ne 0$ and $\mathbf{v}_1 \ne \mathbf{0}$, we get $c_1 = 0$, and then $c_2\mathbf{v}_2 = \mathbf{0}$ forces $c_2 = 0$. The general case follows by induction using the same elimination step.`,
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Common Sign and Root Mistakes',
        body: [
          String.raw`1. Subtract $\lambda$ only from the main diagonal; leave off-diagonal entries untouched.`,
          String.raw`2. Keep the minus sign on $-\operatorname{tr}(A)\lambda$ in the $2 \times 2$ shortcut $\lambda^2 - \operatorname{tr}(A)\lambda + \det(A) = 0$.`,
          String.raw`3. A real matrix need not have real eigenvalues (for example, the $90^\circ$ rotation $R = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$ has $\lambda^2 + 1 = 0$, whose roots $\pm i$ are nonreal).`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch7-t2-ex-01',
        title: 'Upper Triangular Matrix: Comparing Both Multiplicities',
        problem: String.raw`For $$A = \begin{bmatrix} 2 & 1 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & -1 \end{bmatrix},$$ find the characteristic polynomial, eigenvalues, and both algebraic ($m_a$) and geometric ($m_g$) multiplicities.`,
        steps: [
          String.raw`Since $A - \lambda I_3 = \begin{bmatrix} 2 - \lambda & 1 & 0 \\ 0 & 2 - \lambda & 0 \\ 0 & 0 & -1 - \lambda \end{bmatrix}$ is upper triangular, its determinant is the diagonal product: $p(\lambda) = (2 - \lambda)^2(-1 - \lambda)$.`,
          String.raw`The roots and algebraic multiplicities are $\lambda_1 = 2$ ($m_a = 2$, double) and $\lambda_2 = -1$ ($m_a = 1$, simple).`,
          String.raw`For $\lambda_1 = 2$: $A - 2I_3 = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & -3 \end{bmatrix}$ has two nonzero independent rows ($\operatorname{rank} = 2$), so $m_g(2) = 3 - 2 = 1$ (solving gives $x_2 = x_3 = 0$, $E_2 = \operatorname{span}\{(1, 0, 0)\}$).`,
          String.raw`For the simple root $\lambda_2 = -1$, $1 \le m_g(-1) \le m_a(-1) = 1$ immediately forces $m_g(-1) = 1$ (with $E_{-1} = \operatorname{span}\{(0, 0, 1)\}$).`,
        ],
        finalAnswer: String.raw`$p(\lambda) = (2 - \lambda)^2(-1 - \lambda)$; $\lambda = 2$ has $m_a = 2, m_g = 1$; $\lambda = -1$ has $m_a = 1, m_g = 1$.`,
      },
      {
        id: 'ch7-t2-ex-02',
        title: String.raw`$3 \times 3$ Cubic Polynomial and Rational Root Test (PDF pp. 207–208)`,
        problem: String.raw`Find all eigenvalues of $$A = \begin{bmatrix} 4 & 0 & 1 \\ -1 & -6 & -2 \\ 5 & 0 & 0 \end{bmatrix}.$$`,
        steps: [
          String.raw`Form $\lambda I_3 - A = \begin{bmatrix} \lambda - 4 & 0 & -1 \\ 1 & \lambda + 6 & 2 \\ -5 & 0 & \lambda \end{bmatrix}$ so the cubic is monic. Column 2 has two zeros, so expand along column 2 (sign $(-1)^{2+2} = +1$).`,
          String.raw`Expansion: $\det(\lambda I_3 - A) = (\lambda + 6)\begin{vmatrix} \lambda - 4 & -1 \\ -5 & \lambda \end{vmatrix} = (\lambda + 6)\big(\lambda(\lambda - 4) - (-1)(-5)\big) = (\lambda + 6)(\lambda^2 - 4\lambda - 5)$.`,
          String.raw`Expanded by Sarrus, the same equation reads $\lambda^3 + 2\lambda^2 - 29\lambda - 30 = 0$. Testing integer divisors of $-30$, $\lambda = -1$ gives $-1 + 2 + 29 - 30 = 0$; dividing out $(\lambda + 1)$ yields $(\lambda + 1)(\lambda^2 + \lambda - 30) = (\lambda + 1)(\lambda + 6)(\lambda - 5)$.`,
          String.raw`Both routes yield the three simple eigenvalues $\lambda_1 = -6$, $\lambda_2 = -1$, $\lambda_3 = 5$. Check: sum $-6 - 1 + 5 = -2 = 4 - 6 + 0 = \operatorname{tr}(A)$; product $(-6)(-1)(5) = 30 = (-6)(4\cdot 0 - 1\cdot 5) = \det(A)$.`,
        ],
        finalAnswer: String.raw`$\lambda_1 = -6$, $\lambda_2 = -1$, $\lambda_3 = 5$ (three simple real eigenvalues).`,
      },
      {
        id: 'ch7-t2-ex-03',
        title: 'Two Matrices with the Same Characteristic Polynomial',
        problem: String.raw`Compare the characteristic polynomials and multiplicities of $$A = \begin{bmatrix} 5 & 0 \\ 0 & 5 \end{bmatrix} \qquad \text{and} \qquad B = \begin{bmatrix} 5 & 1 \\ 0 & 5 \end{bmatrix}.$$ Are $A$ and $B$ similar?`,
        steps: [
          String.raw`Both matrices are upper triangular with diagonal entries $5, 5$, so they share the exact same characteristic polynomial: $p_A(\lambda) = p_B(\lambda) = (\lambda - 5)^2$, with $m_a(5) = 2$ for both.`,
          String.raw`For $A$: $A - 5I_2 = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$ has $\operatorname{rank} = 0$, so $E_5(A) = \mathbb{R}^2$ and $m_g(5) = 2$.`,
          String.raw`For $B$: $B - 5I_2 = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$ has $\operatorname{rank} = 1$, giving $x_2 = 0$ and $E_5(B) = \operatorname{span}\{(1, 0)\}$, so $m_g(5) = 1$.`,
          String.raw`Because their geometric multiplicities differ ($2 \ne 1$), $A$ and $B$ are not similar (also obvious since $P^{-1}(5I_2)P = 5I_2 = A \ne B$). Sharing a characteristic polynomial is necessary for similarity, not sufficient.`,
        ],
        finalAnswer: String.raw`Both have $p(\lambda) = (\lambda - 5)^2$ ($m_a = 2$), yet $m_g = 2$ for $A$ and $m_g = 1$ for $B$; they are not similar.`,
      },
    ],
    tryIt: [
      {
        id: 'ch7-t2-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Find the characteristic polynomial and eigenvalues of $$C = \begin{bmatrix} 3 & 2 \\ 1 & 4 \end{bmatrix}$$ and verify using the trace and determinant.`,
        steps: [
          String.raw`With $\operatorname{tr}(C) = 3 + 4 = 7$ and $\det(C) = 3(4) - 2(1) = 10$, we get $p(\lambda) = \lambda^2 - 7\lambda + 10$.`,
          String.raw`Factoring: $(\lambda - 5)(\lambda - 2) = 0 \implies \lambda_1 = 5$, $\lambda_2 = 2$.`,
          String.raw`Check: $\lambda_1 + \lambda_2 = 7 = \operatorname{tr}(C)$ and $\lambda_1\lambda_2 = 10 = \det(C)$.`,
        ],
        answer: String.raw`$p(\lambda) = \lambda^2 - 7\lambda + 10$; $\lambda_1 = 5$, $\lambda_2 = 2$.`,
      },
      {
        id: 'ch7-t2-try-02',
        difficulty: 'Orta',
        prompt: String.raw`Find the characteristic polynomial and eigenvalues (with multiplicities) of $$D = \begin{bmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 0 \end{bmatrix}.$$ (PDF p. 209)`,
        steps: [
          String.raw`Expanding $\det(\lambda I_3 - D) = \begin{vmatrix} \lambda & -1 & -1 \\ -1 & \lambda & -1 \\ -1 & -1 & \lambda \end{vmatrix}$ along row 1 gives $\lambda(\lambda^2 - 1) + 1(-\lambda - 1) - 1(1 + \lambda) = \lambda^3 - 3\lambda - 2$.`,
          String.raw`Among divisors of $-2$, $\lambda = -1$ gives $-1 + 3 - 2 = 0$.`,
          String.raw`Dividing out $(\lambda + 1)$ yields $(\lambda + 1)(\lambda^2 - \lambda - 2) = (\lambda + 1)^2(\lambda - 2) = 0$.`,
          String.raw`Roots: $\lambda = -1$ ($m_a = 2$, double) and $\lambda = 2$ ($m_a = 1$, simple). Check: $-1 - 1 + 2 = 0 = \operatorname{tr}(D)$.`,
        ],
        answer: String.raw`$\lambda = -1$ (double), $\lambda = 2$ (simple).`,
      },
      {
        id: 'ch7-t2-try-03',
        difficulty: 'Orta',
        prompt: String.raw`Find the eigenvalues and algebraic multiplicities of $$M = \begin{bmatrix} 6 & 3 & -8 \\ 0 & -2 & 0 \\ 1 & 0 & -3 \end{bmatrix}.$$ (PDF p. 209)`,
        steps: [
          String.raw`Expand $\lambda I_3 - M = \begin{bmatrix} \lambda - 6 & -3 & 8 \\ 0 & \lambda + 2 & 0 \\ -1 & 0 & \lambda + 3 \end{bmatrix}$ along row 2: $(\lambda + 2)\begin{vmatrix} \lambda - 6 & 8 \\ -1 & \lambda + 3 \end{vmatrix}$.`,
          String.raw`The $2 \times 2$ factor simplifies to $(\lambda - 6)(\lambda + 3) + 8 = \lambda^2 - 3\lambda - 10 = (\lambda + 2)(\lambda - 5)$.`,
          String.raw`Combining gives $(\lambda + 2)^2(\lambda - 5) = 0$. Check: $-2 - 2 + 5 = 1 = 6 - 2 - 3 = \operatorname{tr}(M)$.`,
        ],
        answer: String.raw`$\lambda = -2$ (double), $\lambda = 5$ (simple).`,
      },
      {
        id: 'ch7-t2-try-04',
        difficulty: 'İleri',
        prompt: String.raw`Show that the rotation matrix $$R = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$$ has no real eigenvalues, and find its eigenvalues over $\mathbb{C}$.`,
        steps: [
          String.raw`With $\operatorname{tr}(R) = 0$ and $\det(R) = 1$, the characteristic equation is $\lambda^2 + 1 = 0$.`,
          String.raw`Since $\lambda^2 + 1 \ge 1 > 0$ for every real $\lambda$, no real root exists (a $90^\circ$ counterclockwise rotation leaves no real line through the origin invariant).`,
          String.raw`Over $\mathbb{C}$, $\lambda^2 = -1$ gives $\lambda_1 = i$ and $\lambda_2 = -i$. Check: $i + (-i) = 0 = \operatorname{tr}(R)$ and $i(-i) = -i^2 = 1 = \det(R)$.`,
        ],
        answer: String.raw`$\lambda^2 + 1 = 0$ has no real roots; over $\mathbb{C}$, $\lambda_1 = i$, $\lambda_2 = -i$.`,
      },
    ],
  },
  {
    id: 'ch7-t3',
    chapterId: 'ch7',
    number: '7.3',
    title: 'Diagonalizing a Matrix',
    shortSummary: '5-step algorithm, 2×2 and 3×3 examples, AP = PD check, defective counterexample, and Aᵏ powers.',
    pdfPages: 'PDF pp. 211–233',
    blocks: [
      {
        type: 'heading',
        text: 'What diagonalization is and why it matters',
      },
      {
        type: 'paragraph',
        text: String.raw`In Section 6.5 we saw that changing basis replaces an operator’s matrix $A$ by a similar matrix $B = P^{-1}AP$. If the new basis consists of eigenvectors of $A$, each basis direction is simply scaled by its own eigenvalue and the resulting matrix becomes diagonal. Working with a diagonal matrix makes high matrix powers vastly cheaper: instead of multiplying $A$ by itself ten or a hundred times, you only raise individual scalars on the diagonal.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Diagonalizable Matrix',
        body: [
          String.raw`An $n \times n$ matrix $A$ is diagonalizable if there exists an invertible matrix $P$ such that $D = P^{-1}AP$ is diagonal. The columns of $P$ are $n$ linearly independent eigenvectors of $A$, and the diagonal entries of $D$ are the matching eigenvalues in the same order.`,
        ],
        latex: String.raw`D = P^{-1} A P \iff A = P D P^{-1}`,
      },
      {
        type: 'heading',
        text: String.raw`Deriving the power formula $A^k = P D^k P^{-1}$`,
      },
      {
        type: 'paragraph',
        text: String.raw`Squaring $A = PDP^{-1}$ cancels the interior $P^{-1}P = I_n$ pair: $A^2 = (PDP^{-1})(PDP^{-1}) = PD(P^{-1}P)DP^{-1} = PD^2P^{-1}$. Repeating the same cancellation by induction gives $A^k = PD^kP^{-1}$ for every integer $k \ge 1$. Moreover, if all eigenvalues are nonzero, $A$ is invertible and $A^{-1} = PD^{-1}P^{-1}$.`,
      },
      {
        type: 'formula',
        latex: String.raw`A^k = P D^k P^{-1} = P \begin{bmatrix} \lambda_1^k & 0 & \cdots & 0 \\ 0 & \lambda_2^k & \cdots & 0 \\ \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & \cdots & \lambda_n^k \end{bmatrix} P^{-1}`,
        caption: String.raw`Raising a diagonal matrix to the $k$-th power simply raises each diagonal entry to the $k$-th power.`,
      },
      {
        type: 'heading',
        text: '5-step diagonalization algorithm',
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Diagonalization Algorithm (PDF p. 212)',
        body: [
          String.raw`1. Compute the characteristic polynomial $p(\lambda) = |A - \lambda I_n|$.`,
          String.raw`2. Find all roots (eigenvalues) of $p(\lambda) = 0$. (If fewer than $n$ real roots exist counting multiplicity, $A$ is not diagonalizable over $\mathbb{R}$.)`,
          String.raw`3. For each eigenvalue $\lambda$, solve $(A - \lambda I_n)\mathbf{x} = \mathbf{0}$ to get a basis of the eigenspace $E_\lambda$.`,
          String.raw`4. Combine all eigenspace bases. If you obtain $n$ linearly independent eigenvectors, $A$ is diagonalizable; if fewer than $n$, it is not.`,
          String.raw`5. Place those $n$ eigenvectors as the columns of $P = [\mathbf{v}_1 \mid \cdots \mid \mathbf{v}_n]$ and place $\lambda_1, \dots, \lambda_n$ on the diagonal of $D$ in the exact same order: $D = P^{-1}AP$.`,
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Necessary and Sufficient Condition for Diagonalizability',
        body: [
          String.raw`An $n \times n$ real matrix $A$ is diagonalizable over $\mathbb{R}$ if and only if all of its eigenvalues are real and $m_g(\lambda) = m_a(\lambda)$ for every eigenvalue $\lambda$. In that case $\sum_\lambda \dim E_\lambda = \sum_\lambda m_a(\lambda) = n$, yielding a basis of $\mathbb{R}^n$ made of eigenvectors.`,
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Distinct Real Eigenvalues Theorem (Sufficient Condition)',
        body: [
          String.raw`If an $n \times n$ matrix has $n$ distinct real eigenvalues, then by Section 7.2 their eigenvectors are automatically linearly independent, so $A$ is guaranteed to be diagonalizable. Note that this is sufficient, not necessary: $I_3$ has the triple eigenvalue $\lambda = 1$ yet is already diagonal.`,
        ],
      },
      {
        type: 'heading',
        text: 'Defective (non-diagonalizable) matrices: the shear example',
      },
      {
        type: 'paragraph',
        text: String.raw`A matrix can have all real eigenvalues and still fail to supply enough independent eigenvectors; such a matrix is called defective. The standard example is $S = \begin{bmatrix} 2 & 1 \\ 0 & 2 \end{bmatrix}$, a scaled shear. Being upper triangular, it has double root $\lambda = 2$ ($m_a = 2$). Yet $(S - 2I_2)\mathbf{x} = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \mathbf{0}$ forces $x_2 = 0$, leaving only $E_2 = \operatorname{span}\{(1, 0)\}$ with $m_g(2) = 1 < 2$. Geometrically, every non-horizontal line tilts under the shear, so $\mathbb{R}^2$ lacks a basis of invariant axes and $S$ cannot be diagonalized.`,
      },
      {
        type: 'table',
        headers: ['Case', String.raw`Diagonalizable over $\mathbb{R}$?`, 'Reason'],
        rows: [
          [String.raw`$n$ distinct real eigenvalues`, 'Yes', 'Eigenvectors for distinct eigenvalues are always independent.'],
          [String.raw`Repeated real roots with $m_g(\lambda) = m_a(\lambda)$ for all $\lambda$`, 'Yes', String.raw`Eigenspace bases combine to give $n$ independent eigenvectors.`],
          [String.raw`Some eigenvalue has $m_g(\lambda) < m_a(\lambda)$`, 'No (defective)', String.raw`Fewer than $n$ linearly independent eigenvectors exist.`],
          ['At least one nonreal complex root', String.raw`No (over $\mathbb{R}$)`, String.raw`No corresponding real eigenvectors exist in $\mathbb{R}^n$.`],
        ],
      },
      {
        type: 'heading',
        text: String.raw`Fast verification: check $AP = PD$ before inverting $P$`,
      },
      {
        type: 'paragraph',
        text: String.raw`Inverting $P$ by hand takes time and invites arithmetic errors. Multiplying $D = P^{-1}AP$ on the left by $P$ gives the equivalent relation $AP = PD$. Column by column, that simply asserts $A\mathbf{v}_j = \lambda_j \mathbf{v}_j$. Checking $AP = PD$ first is faster and immediately exposes any swapped column or sign error.`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Common Diagonalization Mistakes',
        body: [
          String.raw`1. Mismatched column and diagonal order: if $P = [\mathbf{v}_1 \mid \mathbf{v}_2]$, then $\lambda_1$ must sit above $\lambda_2$ on the diagonal of $D$. Swapping columns of $P$ swaps the corresponding entries of $D$.`,
          String.raw`2. Placing $P^{-1}$ on the wrong side: when columns of $P$ are eigenvectors, $D = P^{-1}AP$ and $A = PDP^{-1}$; $PAP^{-1}$ usually fails to be diagonal.`,
          String.raw`3. Assuming repeated roots automatically forbid diagonalization: always compute $m_g(\lambda) = \dim\ker(A - \lambda I_n)$ before concluding a matrix is defective.`,
        ],
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Diagonalization Is Not Unique',
        body: [
          String.raw`When $A$ is diagonalizable, the pair $(P, D)$ is not unique. Rescaling any eigenvector column by a nonzero constant or permuting columns of $P$ (while applying the same permutation to the diagonal entries of $D$) yields another valid diagonalization.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch7-t3-ex-01',
        title: String.raw`Diagonalizing a $2 \times 2$ Matrix with Both Checks`,
        problem: String.raw`Diagonalize $$A = \begin{bmatrix} 1 & 4 \\ 2 & 3 \end{bmatrix}$$ and verify both $AP = PD$ and $P^{-1}AP = D$.`,
        steps: [
          String.raw`With $\operatorname{tr}(A) = 4$ and $\det(A) = 3 - 8 = -5$, we solve $\lambda^2 - 4\lambda - 5 = (\lambda - 5)(\lambda + 1) = 0$. Two distinct real roots ($\lambda_1 = 5$, $\lambda_2 = -1$) guarantee diagonalizability.`,
          String.raw`For $\lambda_1 = 5$: $A - 5I_2 = \begin{bmatrix} -4 & 4 \\ 2 & -2 \end{bmatrix} \implies x_1 = x_2 \implies \mathbf{v}_1 = (1, 1)$.`,
          String.raw`For $\lambda_2 = -1$: $A + I_2 = \begin{bmatrix} 2 & 4 \\ 2 & 4 \end{bmatrix} \implies x_1 = -2x_2 \implies \mathbf{v}_2 = (-2, 1)$.`,
          String.raw`Assemble $P = \begin{bmatrix} 1 & -2 \\ 1 & 1 \end{bmatrix}$ and $D = \begin{bmatrix} 5 & 0 \\ 0 & -1 \end{bmatrix}$. Fast check: $AP = \begin{bmatrix} 1 & 4 \\ 2 & 3 \end{bmatrix}\begin{bmatrix} 1 & -2 \\ 1 & 1 \end{bmatrix} = \begin{bmatrix} 5 & 2 \\ 5 & -1 \end{bmatrix} = \begin{bmatrix} 1 & -2 \\ 1 & 1 \end{bmatrix}\begin{bmatrix} 5 & 0 \\ 0 & -1 \end{bmatrix} = PD$.`,
          String.raw`Since $\det(P) = 3$, $P^{-1} = \frac{1}{3}\begin{bmatrix} 1 & 2 \\ -1 & 1 \end{bmatrix}$, and $P^{-1}AP = \frac{1}{3}\begin{bmatrix} 1 & 2 \\ -1 & 1 \end{bmatrix}\begin{bmatrix} 5 & 2 \\ 5 & -1 \end{bmatrix} = \frac{1}{3}\begin{bmatrix} 15 & 0 \\ 0 & -3 \end{bmatrix} = \begin{bmatrix} 5 & 0 \\ 0 & -1 \end{bmatrix} = D$.`,
        ],
        finalAnswer: String.raw`$P = \begin{bmatrix} 1 & -2 \\ 1 & 1 \end{bmatrix}$, $D = \begin{bmatrix} 5 & 0 \\ 0 & -1 \end{bmatrix}$.`,
      },
      {
        id: 'ch7-t3-ex-02',
        title: String.raw`Full $3 \times 3$ Diagonalization (PDF pp. 213–215)`,
        problem: String.raw`Determine whether $$A = \begin{bmatrix} 1 & -1 & -1 \\ 1 & 3 & 1 \\ -3 & 1 & -1 \end{bmatrix}$$ is diagonalizable, and if so find $P$ and $D = P^{-1}AP$.`,
        steps: [
          String.raw`Expanding $|A - \lambda I_3|$ along row 1 gives $(1 - \lambda)\big((3 - \lambda)(-1 - \lambda) - 1\big) + 1\big(-(1 + \lambda) + 3\big) - 1\big(1 + 3(3 - \lambda)\big) = -\lambda^3 + 3\lambda^2 + 4\lambda - 12$. Factoring by grouping yields $-(\lambda^2(\lambda - 3) - 4(\lambda - 3)) = -(\lambda - 2)(\lambda + 2)(\lambda - 3) = 0$. Three distinct real eigenvalues ($\lambda_1 = 2$, $\lambda_2 = 3$, $\lambda_3 = -2$) guarantee diagonalizability.`,
          String.raw`For $\lambda_1 = 2$: $A - 2I_3 = \begin{bmatrix} -1 & -1 & -1 \\ 1 & 1 & 1 \\ -3 & 1 & -3 \end{bmatrix}$ gives $x_1 + x_2 + x_3 = 0$ and $-3x_1 + x_2 - 3x_3 = 0$. Substituting $x_2 = -x_1 - x_3$ gives $-4x_1 - 4x_3 = 0 \implies x_3 = -x_1$ and $x_2 = 0$. With $x_1 = 1$, $\mathbf{v}_1 = (1, 0, -1)$.`,
          String.raw`For $\lambda_2 = 3$: $A - 3I_3 = \begin{bmatrix} -2 & -1 & -1 \\ 1 & 0 & 1 \\ -3 & 1 & -4 \end{bmatrix}$. Row 2 gives $x_3 = -x_1$; row 1 then gives $-2x_1 - x_2 + x_1 = 0 \implies x_2 = -x_1$. With $x_1 = 1$, $\mathbf{v}_2 = (1, -1, -1)$.`,
          String.raw`For $\lambda_3 = -2$: $A + 2I_3 = \begin{bmatrix} 3 & -1 & -1 \\ 1 & 5 & 1 \\ -3 & 1 & 1 \end{bmatrix}$. Adding rows 1 and 2 yields $4x_1 + 4x_2 = 0 \implies x_2 = -x_1$; row 1 then yields $x_3 = 4x_1$. With $x_1 = 1$, $\mathbf{v}_3 = (1, -1, 4)$.`,
          String.raw`Set $P = \begin{bmatrix} 1 & 1 & 1 \\ 0 & -1 & -1 \\ -1 & -1 & 4 \end{bmatrix}$ and $D = \begin{bmatrix} 2 & 0 & 0 \\ 0 & 3 & 0 \\ 0 & 0 & -2 \end{bmatrix}$. Here $\det(P) = -5 \ne 0$ and $P^{-1} = \frac{1}{5}\begin{bmatrix} 5 & 5 & 0 \\ -1 & -5 & -1 \\ 1 & 0 & 1 \end{bmatrix}$. Verification: $AP = \begin{bmatrix} 2 & 3 & -2 \\ 0 & -3 & 2 \\ -2 & -3 & -8 \end{bmatrix} = PD$ and $P^{-1}(AP) = \frac{1}{5}\begin{bmatrix} 10 & 0 & 0 \\ 0 & 15 & 0 \\ 0 & 0 & -10 \end{bmatrix} = D$.`,
        ],
        finalAnswer: String.raw`$P = \begin{bmatrix} 1 & 1 & 1 \\ 0 & -1 & -1 \\ -1 & -1 & 4 \end{bmatrix}$, $D = \begin{bmatrix} 2 & 0 & 0 \\ 0 & 3 & 0 \\ 0 & 0 & -2 \end{bmatrix}$.`,
      },
      {
        id: 'ch7-t3-ex-03',
        title: String.raw`Computing $A^k$ and $A^4$ via Diagonalization`,
        problem: String.raw`Find a closed form for $A^k$ ($k \in \mathbb{N}$) and compute $A^4$ for $$A = \begin{bmatrix} 4 & -3 \\ 2 & -1 \end{bmatrix}.$$`,
        steps: [
          String.raw`With $\operatorname{tr}(A) = 3$ and $\det(A) = -4 - (-6) = 2$, we solve $\lambda^2 - 3\lambda + 2 = (\lambda - 2)(\lambda - 1) = 0 \implies \lambda_1 = 2$, $\lambda_2 = 1$.`,
          String.raw`Eigenvectors: for $\lambda_1 = 2$, $A - 2I_2 = \begin{bmatrix} 2 & -3 \\ 2 & -3 \end{bmatrix} \implies \mathbf{v}_1 = (3, 2)$; for $\lambda_2 = 1$, $A - I_2 = \begin{bmatrix} 3 & -3 \\ 2 & -2 \end{bmatrix} \implies \mathbf{v}_2 = (1, 1)$.`,
          String.raw`Set $P = \begin{bmatrix} 3 & 1 \\ 2 & 1 \end{bmatrix}$ ($\det P = 1$), $P^{-1} = \begin{bmatrix} 1 & -1 \\ -2 & 3 \end{bmatrix}$, and $D = \begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix}$.`,
          String.raw`Using $A^k = PD^kP^{-1}$: $PD^k = \begin{bmatrix} 3 & 1 \\ 2 & 1 \end{bmatrix}\begin{bmatrix} 2^k & 0 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 3\cdot 2^k & 1 \\ 2^{k+1} & 1 \end{bmatrix}$, so $A^k = \begin{bmatrix} 3\cdot 2^k & 1 \\ 2^{k+1} & 1 \end{bmatrix}\begin{bmatrix} 1 & -1 \\ -2 & 3 \end{bmatrix} = \begin{bmatrix} 3\cdot 2^k - 2 & 3 - 3\cdot 2^k \\ 2^{k+1} - 2 & 3 - 2^{k+1} \end{bmatrix}$.`,
          String.raw`Check at $k = 1$: $\begin{bmatrix} 4 & -3 \\ 2 & -1 \end{bmatrix} = A$. At $k = 4$ ($2^4 = 16$, $2^5 = 32$): $A^4 = \begin{bmatrix} 46 & -45 \\ 30 & -29 \end{bmatrix}$.`,
        ],
        finalAnswer: String.raw`$A^k = \begin{bmatrix} 3\cdot 2^k - 2 & 3 - 3\cdot 2^k \\ 2^{k+1} - 2 & 3 - 2^{k+1} \end{bmatrix}$, $A^4 = \begin{bmatrix} 46 & -45 \\ 30 & -29 \end{bmatrix}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch7-t3-try-01',
        difficulty: 'Orta',
        prompt: String.raw`Is $$N = \begin{bmatrix} 4 & 3 \\ 0 & 4 \end{bmatrix}$$ diagonalizable? Justify using multiplicities.`,
        steps: [
          String.raw`$N$ is upper triangular, so its only eigenvalue is $\lambda = 4$ ($m_a = 2$, double).`,
          String.raw`Solving $(N - 4I_2)\mathbf{x} = \begin{bmatrix} 0 & 3 \\ 0 & 0 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \mathbf{0}$ forces $x_2 = 0$, with $x_1 = t \in \mathbb{R}$ free.`,
          String.raw`Thus $E_4 = \operatorname{span}\{(1, 0)\}$ has $m_g(4) = 1 < 2 = m_a(4)$, so $N$ lacks two linearly independent eigenvectors and is not diagonalizable.`,
        ],
        answer: String.raw`No, it is not diagonalizable ($m_g(4) = 1 < 2$).`,
      },
      {
        id: 'ch7-t3-try-02',
        difficulty: 'Orta',
        prompt: String.raw`Diagonalize $$B = \begin{bmatrix} 3 & 1 \\ 0 & 2 \end{bmatrix}$$ and verify $BP = PD$.`,
        steps: [
          String.raw`Since $B$ is upper triangular, its eigenvalues are $\lambda_1 = 3$ and $\lambda_2 = 2$ (distinct real roots).`,
          String.raw`For $\lambda_1 = 3$: $B - 3I_2 = \begin{bmatrix} 0 & 1 \\ 0 & -1 \end{bmatrix} \implies x_2 = 0 \implies \mathbf{v}_1 = (1, 0)$.`,
          String.raw`For $\lambda_2 = 2$: $B - 2I_2 = \begin{bmatrix} 1 & 1 \\ 0 & 0 \end{bmatrix} \implies x_1 = -x_2 \implies \mathbf{v}_2 = (-1, 1)$.`,
          String.raw`With $P = \begin{bmatrix} 1 & -1 \\ 0 & 1 \end{bmatrix}$ and $D = \begin{bmatrix} 3 & 0 \\ 0 & 2 \end{bmatrix}$, verify: $BP = \begin{bmatrix} 3 & -2 \\ 0 & 2 \end{bmatrix} = PD$.`,
        ],
        answer: String.raw`$P = \begin{bmatrix} 1 & -1 \\ 0 & 1 \end{bmatrix}$, $D = \begin{bmatrix} 3 & 0 \\ 0 & 2 \end{bmatrix}$.`,
      },
      {
        id: 'ch7-t3-try-03',
        difficulty: 'Orta',
        prompt: String.raw`Is the standard matrix of $T(x, y) = (x, -2x + y)$ on $\mathbb{R}^2$ diagonalizable? (PDF pp. 232–233)`,
        steps: [
          String.raw`The standard matrix $A = \begin{bmatrix} 1 & 0 \\ -2 & 1 \end{bmatrix}$ is lower triangular, so $\lambda = 1$ is a double root ($m_a = 2$).`,
          String.raw`Solving $(A - I_2)\mathbf{x} = \begin{bmatrix} 0 & 0 \\ -2 & 0 \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix} = \mathbf{0}$ forces $x = 0$, leaving $y \in \mathbb{R}$ free.`,
          String.raw`Since $E_1 = \operatorname{span}\{(0, 1)\}$ has $m_g(1) = 1 < 2$, no eigenvector basis of $\mathbb{R}^2$ exists; $A$ is not diagonalizable.`,
        ],
        answer: String.raw`No, it is not diagonalizable ($m_g(1) = 1 < 2$).`,
      },
      {
        id: 'ch7-t3-try-04',
        difficulty: 'İleri',
        prompt: String.raw`Using the diagonalization of $A = \begin{bmatrix} 1 & 4 \\ 2 & 3 \end{bmatrix}$ from Example 1 ($P = \begin{bmatrix} 1 & -2 \\ 1 & 1 \end{bmatrix}$, $D = \begin{bmatrix} 5 & 0 \\ 0 & -1 \end{bmatrix}$), compute $A^3$.`,
        steps: [
          String.raw`Compute $D^3 = \begin{bmatrix} 5^3 & 0 \\ 0 & (-1)^3 \end{bmatrix} = \begin{bmatrix} 125 & 0 \\ 0 & -1 \end{bmatrix}$ and recall $P^{-1} = \frac{1}{3}\begin{bmatrix} 1 & 2 \\ -1 & 1 \end{bmatrix}$.`,
          String.raw`First multiply $PD^3 = \begin{bmatrix} 1 & -2 \\ 1 & 1 \end{bmatrix}\begin{bmatrix} 125 & 0 \\ 0 & -1 \end{bmatrix} = \begin{bmatrix} 125 & 2 \\ 125 & -1 \end{bmatrix}$.`,
          String.raw`Then $A^3 = PD^3P^{-1} = \frac{1}{3}\begin{bmatrix} 125 & 2 \\ 125 & -1 \end{bmatrix}\begin{bmatrix} 1 & 2 \\ -1 & 1 \end{bmatrix} = \frac{1}{3}\begin{bmatrix} 123 & 252 \\ 126 & 249 \end{bmatrix} = \begin{bmatrix} 41 & 84 \\ 42 & 83 \end{bmatrix}$.`,
        ],
        answer: String.raw`$A^3 = \begin{bmatrix} 41 & 84 \\ 42 & 83 \end{bmatrix}$.`,
      },
    ],
  },
  {
    id: 'ch7-t4',
    chapterId: 'ch7',
    number: '7.4',
    title: 'Symmetric Matrices and Eigenvalue Properties',
    shortSummary: 'Spectral theorem, orthogonality proof, orthogonal diagonalization QᵀAQ = D, and eigenvalue properties.',
    pdfPages: 'PDF pp. 234–239',
    blocks: [
      {
        type: 'heading',
        text: 'Real symmetric matrices and the Spectral Theorem',
      },
      {
        type: 'paragraph',
        text: String.raw`A general real square matrix can have nonreal eigenvalues, non-orthogonal eigenvectors, or fail to diagonalize altogether at a repeated root. For a real symmetric matrix ($A^T = A$), none of those obstructions occur: diagonalization always succeeds, and it can always be carried out with an orthogonal matrix satisfying $Q^{-1} = Q^T$.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Diagonalization of Real Symmetric Matrices (Spectral Theorem, PDF p. 234)',
        body: [
          String.raw`Let $A = [a_{ij}]_{n \times n}$ be a real symmetric matrix ($A^T = A$). Then $A$ is always diagonalizable and satisfies all four properties below:`,
          String.raw`1. Every root of the characteristic polynomial (every eigenvalue) is real.`,
          String.raw`2. Eigenvectors corresponding to distinct eigenvalues are mutually orthogonal.`,
          String.raw`3. Every eigenvalue of algebraic multiplicity $k$ admits exactly $k$ linearly independent eigenvectors ($m_g(\lambda) = m_a(\lambda)$).`,
          String.raw`4. Choosing orthonormal eigenvectors produces an orthogonal matrix $Q$ ($Q^TQ = I_n$, so $Q^{-1} = Q^T$) such that $Q^T A Q = D$ without computing a matrix inverse.`,
        ],
        latex: String.raw`Q^T A Q = D \qquad (Q^{-1} = Q^T,\; Q^T Q = I_n)`,
      },
      {
        type: 'heading',
        text: 'Why eigenvectors for distinct eigenvalues are orthogonal',
      },
      {
        type: 'paragraph',
        text: String.raw`The proof takes four lines. Suppose $A^T = A$, $A\mathbf{u} = \lambda_1\mathbf{u}$, and $A\mathbf{v} = \lambda_2\mathbf{v}$ with $\lambda_1 \ne \lambda_2$. Writing the standard dot product as $\mathbf{u}\cdot\mathbf{v} = \mathbf{u}^T\mathbf{v}$ gives $\lambda_1(\mathbf{u}\cdot\mathbf{v}) = (A\mathbf{u})^T\mathbf{v} = \mathbf{u}^T A^T \mathbf{v} = \mathbf{u}^T A\mathbf{v} = \mathbf{u}\cdot(\lambda_2\mathbf{v}) = \lambda_2(\mathbf{u}\cdot\mathbf{v})$. Moving both terms to one side yields $(\lambda_1 - \lambda_2)(\mathbf{u}\cdot\mathbf{v}) = 0$. Since $\lambda_1 \ne \lambda_2$, we must have $\mathbf{u}\cdot\mathbf{v} = 0$, so $\mathbf{u} \perp \mathbf{v}$.`,
      },
      {
        type: 'heading',
        text: 'Steps for orthogonal diagonalization',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          String.raw`Find all real eigenvalues of $A$ from the characteristic equation.`,
          String.raw`Solve $(A - \lambda I_n)\mathbf{x} = \mathbf{0}$ for each eigenvalue to get a basis of each eigenspace.`,
          String.raw`If a repeated eigenvalue has more than one basis vector, run Gram–Schmidt inside that eigenspace to make its basis orthogonal. (Vectors from different eigenspaces are already orthogonal by the theorem.)`,
          String.raw`Normalize every eigenvector by dividing by its norm so each has unit length.`,
          String.raw`Arrange the orthonormal eigenvectors as columns of $Q$ and place the matching eigenvalues on the diagonal of $D$; then $Q^T A Q = D$.`,
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Orthogonality Warning for Repeated Roots',
        body: [
          String.raw`For a symmetric matrix, automatic orthogonality holds only between eigenvectors belonging to distinct eigenvalues. Two independent eigenvectors picked arbitrarily inside the same repeated-root eigenspace need not be perpendicular; apply Gram–Schmidt inside that eigenspace before normalizing to build an orthogonal matrix $Q$.`,
        ],
      },
      {
        type: 'heading',
        text: 'Core eigenvalue properties (PDF p. 239)',
      },
      {
        type: 'table',
        headers: ['Property', 'Brief Reason'],
        rows: [
          ['Eigenvalues of a triangular matrix are its diagonal entries.', String.raw`$A - \lambda I_n$ remains triangular, so its determinant is the diagonal product.`],
          [String.raw`$A$ and $A^T$ share the same eigenvalues.`, String.raw`$\det(A^T - \lambda I_n) = \det((A - \lambda I_n)^T) = \det(A - \lambda I_n)$.`],
          [String.raw`A nilpotent matrix ($A^q = 0$) has only $\lambda = 0$.`, String.raw`$\mathbf{0} = A^q\mathbf{x} = \lambda^q\mathbf{x}$ with $\mathbf{x} \ne \mathbf{0} \implies \lambda = 0$.`],
          [String.raw`$\det(A) = \prod \lambda_i$ and $\operatorname{tr}(A) = \sum \lambda_i$ (over $\mathbb{C}$).`, String.raw`Constant and $\lambda^{n-1}$ coefficients of $p(\lambda) = \prod(\lambda_i - \lambda)$.`],
          [String.raw`$A$ is singular $\iff \lambda = 0$ is an eigenvalue.`, String.raw`$\det(A) = 0 \iff A\mathbf{x} = \mathbf{0}$ has a nonzero solution.`],
          [String.raw`If $A$ is diagonalizable, so are $A^T$ and $A^n$ ($n \in \mathbb{N}$).`, String.raw`$A^n = PD^nP^{-1}$ and $A^T = (P^{-1})^T D P^T$.`],
        ],
      },
      {
        type: 'callout',
        kind: 'note',
        title: String.raw`Why Trace and Determinant Identities Are Stated Over $\mathbb{C}$`,
        body: [
          String.raw`The formulas $\det(A) = \prod \lambda_i$ and $\operatorname{tr}(A) = \sum \lambda_i$ hold for every square matrix once all complex roots of $p(\lambda)$ are counted with multiplicity. For instance, the rotation $R = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$ has no real eigenvalues, yet over $\mathbb{C}$ its roots are $i$ and $-i$: $i + (-i) = 0 = \operatorname{tr}(R)$ and $i(-i) = 1 = \det(R)$.`,
        ],
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Eigenvalues of Powers, Inverses, and Shifts',
        body: [
          String.raw`If $A\mathbf{x} = \lambda\mathbf{x}$ ($\mathbf{x} \ne \mathbf{0}$), the same eigenvector $\mathbf{x}$ satisfies:`,
          String.raw`1. Powers: $A^k\mathbf{x} = \lambda^k\mathbf{x}$ (eigenvalues of $A^k$ are $\lambda^k$).`,
          String.raw`2. Inverse (when $A$ is invertible, so $\lambda \ne 0$): multiplying by $A^{-1}$ gives $\mathbf{x} = \lambda A^{-1}\mathbf{x} \implies A^{-1}\mathbf{x} = \lambda^{-1}\mathbf{x}$ (eigenvalues of $A^{-1}$ are $1/\lambda$).`,
          String.raw`3. Shifts: $(A + cI_n)\mathbf{x} = (\lambda + c)\mathbf{x}$ (eigenvalues of $A + cI_n$ are $\lambda + c$).`,
        ],
      },
      {
        type: 'paragraph',
        text: String.raw`Eigenvalue theory ties together the tools developed throughout the course: determinants ($\det(A - \lambda I) = 0$), subspaces and kernels ($E_\lambda = \ker(A - \lambda I)$), change of basis and similarity ($D = P^{-1}AP$), and inner products with Gram–Schmidt ($Q^T A Q = D$).`,
      },
    ],
    workedExamples: [
      {
        id: 'ch7-t4-ex-01',
        title: String.raw`Orthogonal Diagonalization of a $2 \times 2$ Symmetric Matrix`,
        problem: String.raw`Orthogonally diagonalize the symmetric matrix $$S = \begin{bmatrix} 2 & 2 \\ 2 & 5 \end{bmatrix}$$ by finding $Q$ and $D$ with $Q^T S Q = D$.`,
        steps: [
          String.raw`With $\operatorname{tr}(S) = 7$ and $\det(S) = 10 - 4 = 6$, solve $\lambda^2 - 7\lambda + 6 = (\lambda - 6)(\lambda - 1) = 0$, giving real eigenvalues $\lambda_1 = 6$ and $\lambda_2 = 1$.`,
          String.raw`For $\lambda_1 = 6$: $S - 6I_2 = \begin{bmatrix} -4 & 2 \\ 2 & -1 \end{bmatrix} \implies x_2 = 2x_1 \implies \mathbf{v}_1 = (1, 2)$.`,
          String.raw`For $\lambda_2 = 1$: $S - I_2 = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix} \implies x_1 = -2x_2 \implies \mathbf{v}_2 = (-2, 1)$.`,
          String.raw`Orthogonality check: $\mathbf{v}_1 \cdot \mathbf{v}_2 = 1(-2) + 2(1) = 0$, as guaranteed. Both have norm $\|\mathbf{v}_1\| = \|\mathbf{v}_2\| = \sqrt{1^2 + 2^2} = \sqrt{5}$.`,
          String.raw`Normalize to form $Q = \frac{1}{\sqrt{5}}\begin{bmatrix} 1 & -2 \\ 2 & 1 \end{bmatrix}$ and $D = \begin{bmatrix} 6 & 0 \\ 0 & 1 \end{bmatrix}$. Check: $SQ = \frac{1}{\sqrt{5}}\begin{bmatrix} 6 & -2 \\ 12 & 1 \end{bmatrix}$ and $Q^T SQ = \frac{1}{5}\begin{bmatrix} 1 & 2 \\ -2 & 1 \end{bmatrix}\begin{bmatrix} 6 & -2 \\ 12 & 1 \end{bmatrix} = \frac{1}{5}\begin{bmatrix} 30 & 0 \\ 0 & 5 \end{bmatrix} = \begin{bmatrix} 6 & 0 \\ 0 & 1 \end{bmatrix}$.`,
        ],
        finalAnswer: String.raw`$Q = \frac{1}{\sqrt{5}}\begin{bmatrix} 1 & -2 \\ 2 & 1 \end{bmatrix}$, $D = \begin{bmatrix} 6 & 0 \\ 0 & 1 \end{bmatrix}$.`,
      },
      {
        id: 'ch7-t4-ex-02',
        title: String.raw`$3 \times 3$ Symmetric Matrix with a Repeated Root and Gram–Schmidt (PDF pp. 235–238)`,
        problem: String.raw`For the symmetric matrix $$A = \begin{bmatrix} 3 & 0 & 3 \\ 0 & 6 & 0 \\ 3 & 0 & 3 \end{bmatrix},$$ find both an ordinary diagonalization $P^{-1}AP$ and an orthogonal diagonalization $Q^T A Q$.`,
        steps: [
          String.raw`Expanding $|A - \lambda I_3|$ along row 2 gives $(6 - \lambda)\big((3 - \lambda)^2 - 9\big) = (6 - \lambda)(\lambda^2 - 6\lambda) = -\lambda(\lambda - 6)^2 = 0$. The eigenvalues are $\lambda_1 = 0$ (simple) and $\lambda_2 = \lambda_3 = 6$ (double).`,
          String.raw`For $\lambda_1 = 0$: $3x + 3z = 0$ and $6y = 0 \implies y = 0, x = -z \implies \mathbf{v}_1 = (1, 0, -1)$.`,
          String.raw`For $\lambda = 6$: $A - 6I_3 = \begin{bmatrix} -3 & 0 & 3 \\ 0 & 0 & 0 \\ 3 & 0 & -3 \end{bmatrix} \implies x = z$ with $y$ free, so $E_6$ is two-dimensional ($m_g = m_a = 2$). The course notes (PDF p. 237) pick $\mathbf{v}_2 = (1, 0, 1)$ and $\mathbf{v}_3 = (3, 1, 3)$, which gives a valid invertible $P$, but note that $\mathbf{v}_2 \cdot \mathbf{v}_3 = 6 \ne 0$, so they are not orthogonal.`,
          String.raw`Apply Gram–Schmidt inside $E_6$: $\mathbf{w}_3 = \mathbf{v}_3 - \frac{\mathbf{v}_3 \cdot \mathbf{v}_2}{\mathbf{v}_2 \cdot \mathbf{v}_2}\mathbf{v}_2 = (3, 1, 3) - \frac{6}{2}(1, 0, 1) = (0, 1, 0)$. Now $\mathbf{v}_1 = (1, 0, -1)$, $\mathbf{v}_2 = (1, 0, 1)$, and $\mathbf{w}_3 = (0, 1, 0)$ are pairwise orthogonal.`,
          String.raw`Normalizing gives $Q = \begin{bmatrix} 1/\sqrt{2} & 1/\sqrt{2} & 0 \\ 0 & 0 & 1 \\ -1/\sqrt{2} & 1/\sqrt{2} & 0 \end{bmatrix}$ and $D = \begin{bmatrix} 0 & 0 & 0 \\ 0 & 6 & 0 \\ 0 & 0 & 6 \end{bmatrix}$. Verification: $AQ = \begin{bmatrix} 0 & 3\sqrt{2} & 0 \\ 0 & 0 & 6 \\ 0 & 3\sqrt{2} & 0 \end{bmatrix} = QD$, hence $Q^T AQ = D$.`,
        ],
        finalAnswer: String.raw`$Q = \begin{bmatrix} 1/\sqrt{2} & 1/\sqrt{2} & 0 \\ 0 & 0 & 1 \\ -1/\sqrt{2} & 1/\sqrt{2} & 0 \end{bmatrix}$, $D = \begin{bmatrix} 0 & 0 & 0 \\ 0 & 6 & 0 \\ 0 & 0 & 6 \end{bmatrix}$.`,
      },
      {
        id: 'ch7-t4-ex-03',
        title: 'Using Eigenvalue Properties Without Knowing the Matrix',
        problem: String.raw`A $3 \times 3$ matrix $A$ has eigenvalues $\lambda_1 = 1$, $\lambda_2 = 2$, and $\lambda_3 = -4$. Find the eigenvalues, determinants, and traces of $A^3$, $A^{-1}$, and $A + 2I_3$.`,
        steps: [
          String.raw`For $A$ itself: $\det(A) = 1 \cdot 2 \cdot (-4) = -8$ and $\operatorname{tr}(A) = 1 + 2 + (-4) = -1$. Since $0$ is not an eigenvalue, $A$ is invertible.`,
          String.raw`For $A^3$, the eigenvalues are $\lambda_i^3$: $1, 8, -64$. Thus $\det(A^3) = 1 \cdot 8 \cdot (-64) = -512 = (-8)^3$ and $\operatorname{tr}(A^3) = 1 + 8 - 64 = -55$.`,
          String.raw`For $A^{-1}$, the eigenvalues are $1/\lambda_i$: $1, \frac{1}{2}, -\frac{1}{4}$. Thus $\det(A^{-1}) = -\frac{1}{8} = \frac{1}{\det(A)}$ and $\operatorname{tr}(A^{-1}) = 1 + \frac{1}{2} - \frac{1}{4} = \frac{5}{4}$.`,
          String.raw`For $A + 2I_3$, the eigenvalues are $\lambda_i + 2$: $3, 4, -2$. Thus $\det(A + 2I_3) = 3 \cdot 4 \cdot (-2) = -24$ and $\operatorname{tr}(A + 2I_3) = 3 + 4 - 2 = 5 = \operatorname{tr}(A) + 2 \cdot 3$.`,
        ],
        finalAnswer: String.raw`$A^3$: $\{1, 8, -64\}$, $\det = -512$, $\operatorname{tr} = -55$; $A^{-1}$: $\{1, \frac{1}{2}, -\frac{1}{4}\}$, $\det = -\frac{1}{8}$, $\operatorname{tr} = \frac{5}{4}$; $A + 2I_3$: $\{3, 4, -2\}$, $\det = -24$, $\operatorname{tr} = 5$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch7-t4-try-01',
        difficulty: 'Temel',
        prompt: String.raw`A $3 \times 3$ matrix has eigenvalues $\lambda_1 = 2$, $\lambda_2 = -3$, $\lambda_3 = 5$. Find $\det(A)$, $\operatorname{tr}(A)$, and whether $A$ is invertible.`,
        steps: [
          String.raw`$\det(A) = \lambda_1\lambda_2\lambda_3 = 2(-3)(5) = -30$.`,
          String.raw`$\operatorname{tr}(A) = \lambda_1 + \lambda_2 + \lambda_3 = 2 - 3 + 5 = 4$.`,
          String.raw`Because $\lambda = 0$ is not an eigenvalue ($\det(A) = -30 \ne 0$), $A$ is invertible (non-singular).`,
        ],
        answer: String.raw`$\det(A) = -30$, $\operatorname{tr}(A) = 4$; invertible.`,
      },
      {
        id: 'ch7-t4-try-02',
        difficulty: 'Orta',
        prompt: String.raw`Orthogonally diagonalize $$A = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$$ and verify $Q^T A Q = D$.`,
        steps: [
          String.raw`With $\operatorname{tr}(A) = 0$ and $\det(A) = -1$, solve $\lambda^2 - 1 = 0 \implies \lambda_1 = 1$, $\lambda_2 = -1$.`,
          String.raw`Eigenvectors: $\lambda_1 = 1 \implies \mathbf{v}_1 = (1, 1)$; $\lambda_2 = -1 \implies \mathbf{v}_2 = (-1, 1)$. They are orthogonal ($\mathbf{v}_1 \cdot \mathbf{v}_2 = 0$) with norm $\sqrt{2}$.`,
          String.raw`Normalize: $Q = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix}$ and $D = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$. Check: $AQ = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}$ and $Q^T AQ = \frac{1}{2}\begin{bmatrix} 2 & 0 \\ 0 & -2 \end{bmatrix} = D$.`,
        ],
        answer: String.raw`$Q = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix}$, $D = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$.`,
      },
      {
        id: 'ch7-t4-try-03',
        difficulty: 'Orta',
        prompt: String.raw`If an invertible $3 \times 3$ matrix $B$ has eigenvalues $-2, 3, 4$, find the eigenvalues of $B^2 - I_3$ and $B^{-1}$, as well as $\det(B^2 - I_3)$.`,
        steps: [
          String.raw`Using $\lambda_i^2 - 1$, the eigenvalues of $B^2 - I_3$ are $(-2)^2 - 1 = 3$, $3^2 - 1 = 8$, and $4^2 - 1 = 15$.`,
          String.raw`Their product gives $\det(B^2 - I_3) = 3 \cdot 8 \cdot 15 = 360$.`,
          String.raw`Using $1/\lambda_i$, the eigenvalues of $B^{-1}$ are $-\frac{1}{2}$, $\frac{1}{3}$, and $\frac{1}{4}$.`,
        ],
        answer: String.raw`$B^2 - I_3$: $\{3, 8, 15\}$, $\det = 360$; $B^{-1}$: $\{-\frac{1}{2}, \frac{1}{3}, \frac{1}{4}\}$.`,
      },
    ],
  },
];
