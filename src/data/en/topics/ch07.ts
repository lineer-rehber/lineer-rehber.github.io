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
        type: 'callout',
        kind: 'definition',
        title: 'Eigenvalue and Eigenvector',
        body: [
          'For a linear operator $T : V \\to V$, a scalar $\\lambda$ is an **eigenvalue** if there exists a **nonzero** vector $\\mathbf{x} \\ne \\mathbf{0}$ such that $T(\\mathbf{x}) = \\lambda\\mathbf{x}$; $\\mathbf{x}$ is a corresponding **eigenvector**. For a square matrix $A$: $A\\mathbf{x} = \\lambda\\mathbf{x}$ ($\\mathbf{x} \\ne \\mathbf{0}$).',
        ],
        latex: String.raw`T(\mathbf{x}) = \lambda\mathbf{x} \quad (\mathbf{x} \ne \mathbf{0}), \qquad A\mathbf{x} = \lambda\mathbf{x} \quad (\mathbf{x} \ne \mathbf{0})`,
      },
      {
        type: 'paragraph',
        text: 'All eigenvectors for a given $\\lambda$ together with the zero vector form a subspace called the **eigenspace** $E_\\lambda = \\ker(A - \\lambda I_n)$. Note: $\\mathbf{0}$ belongs to $E_\\lambda$ but is **never** itself an eigenvector.',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Fundamental Diagonalizability Criterion',
        body: [
          'A linear operator $T : V \\to V$ on a finite-dimensional space has a **diagonal matrix** relative to some basis if and only if **the eigenvectors of $T$ form a basis of $V$**.',
        ],
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Classic Examples',
        body: [
          '- For the identity map $I(\\mathbf{x}) = \\mathbf{x}$, $\\lambda = 1$ is the only eigenvalue and every nonzero vector is an eigenvector.',
          '- For the derivative operator $D(f) = f\'$, $D(e^{3x}) = 3e^{3x}$ shows $\\lambda = 3$ is an eigenvalue with eigenvector $e^{3x}$.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch7-t1-ex-01',
        title: 'Checking Candidate Eigenvectors',
        problem: String.raw`Test whether $\mathbf{v}_1 = (1, 1)$ and $\mathbf{v}_2 = (1, 0)$ are eigenvectors of $$A = \begin{bmatrix} 4 & 1 \\ 2 & 3 \end{bmatrix}.$$`,
        steps: [
          String.raw`$A\mathbf{v}_1 = \begin{bmatrix} 5 \\ 5 \end{bmatrix} = 5\mathbf{v}_1$: eigenvector with $\lambda = 5$.`,
          String.raw`$A\mathbf{v}_2 = \begin{bmatrix} 4 \\ 2 \end{bmatrix}$, not a scalar multiple of $(1, 0)$: not an eigenvector.`,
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
          String.raw`$(B - I_2)\mathbf{x} = \begin{bmatrix} 1 & -3 \\ 1 & -3 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \mathbf{0} \implies x_1 = 3x_2$.`,
          'Setting $x_2 = t \\in \\mathbb{R}$ gives $\\mathbf{x} = t(3, 1)$.',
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
        type: 'callout',
        kind: 'definition',
        title: 'Characteristic Matrix, Polynomial, and Equation',
        body: [
          'For an $n \\times n$ matrix $A$, $A - \\lambda I_n$ is the **characteristic matrix**, its determinant is the **characteristic polynomial**, and setting it to $0$ gives the **characteristic equation**:',
        ],
        latex: String.raw`p(\lambda) = \det(A - \lambda I_n) = 0`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Similarity Invariance and Independence',
        body: [
          '1. **Eigenvalues:** Real roots of $p(\\lambda) = 0$ are the real eigenvalues of $A$.',
          '2. **Basis Independence:** Similar matrices ($B = P^{-1}AP$) share the **exact same characteristic polynomial** and eigenvalues.',
          '3. **Linear Independence:** Eigenvectors belonging to **distinct** eigenvalues $\\lambda_1, \\dots, \\lambda_k$ are **linearly independent**.',
        ],
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Factoring Cubic Characteristic Polynomials (PDF pp. 206–210)',
        body: [
          'For $3 \\times 3$ matrices, test integer divisors of the constant term ($\\pm 1, \\pm 2, \\dots$) to find one root $\\lambda_1$, then divide by $(\\lambda - \\lambda_1)$ to get a quadratic. Roots of multiplicity $1, 2, 3$ are called **simple, double, and triple** eigenvalues.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch7-t2-ex-01',
        title: 'Characteristic Polynomial with a Repeated Root',
        problem: String.raw`$$A = \begin{bmatrix} 2 & 1 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & -1 \end{bmatrix}$$ Find the characteristic polynomial and eigenvalues with multiplicities.`,
        steps: [
          'Since $A - \\lambda I_3$ is upper triangular, its determinant is the diagonal product: $p(\\lambda) = (2 - \\lambda)^2(-1 - \\lambda) = 0$.',
          'Roots: $\\lambda_1 = \\lambda_2 = 2$ (double) and $\\lambda_3 = -1$ (simple).',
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
          '$|C - \\lambda I_2| = (3 - \\lambda)(4 - \\lambda) - 2 = \\lambda^2 - 7\\lambda + 10 = (\\lambda - 5)(\\lambda - 2) = 0$.',
          'Eigenvalues: $\\lambda_1 = 5$, $\\lambda_2 = 2$. Check: $5 + 2 = 7 = \\operatorname{tr}(C)$ and $5 \\cdot 2 = 10 = \\det(C)$.',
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
        type: 'callout',
        kind: 'definition',
        title: 'Diagonalizable Matrix',
        body: [
          'An $n \\times n$ matrix $A$ is **diagonalizable** if there exists an invertible matrix $P$ such that $D = P^{-1}AP$ is **diagonal**. The columns of $P$ are linearly independent eigenvectors of $A$, and the diagonal entries of $D$ are the corresponding eigenvalues **in the same order**.',
        ],
      },
      {
        type: 'callout',
        kind: 'property',
        title: '5-Step Diagonalization Algorithm',
        body: [
          '1. Compute $p(\\lambda) = |A - \\lambda I_n|$.',
          '2. Find all roots of $p(\\lambda) = 0$. (If fewer than $n$ real roots exist counting multiplicity, $A$ is not diagonalizable over $\\mathbb{R}$.)',
          '3. Solve $(A - \\lambda I_n)\\mathbf{x} = \\mathbf{0}$ for each eigenvalue.',
          '4. If you obtain **$n$ linearly independent eigenvectors**, $A$ is diagonalizable; otherwise it is **not**.',
          '5. Form $P$ from those eigenvectors as columns; then $D = P^{-1}AP$ is diagonal.',
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Distinct Real Eigenvalues Theorem',
        body: [
          'If an $n \\times n$ matrix $A$ has **$n$ distinct real eigenvalues**, then $A$ is **guaranteed to be diagonalizable**.',
        ],
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Repeated Eigenvalue Check',
        body: [
          'For an eigenvalue of algebraic multiplicity $k$, diagonalizability requires $\\dim E_\\lambda = k$. If $\\dim E_\\lambda < k$ (for example $\\begin{bmatrix} 2 & 1 \\\\ 0 & 2 \\end{bmatrix}$), $A$ is **not diagonalizable**.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch7-t3-ex-01',
        title: 'Diagonalizing a 2×2 Matrix',
        problem: String.raw`Diagonalize $$A = \begin{bmatrix} 1 & 4 \\ 2 & 3 \end{bmatrix}$$ by finding $P$ and $D = P^{-1}AP$.`,
        steps: [
          '$(1 - \\lambda)(3 - \\lambda) - 8 = \\lambda^2 - 4\\lambda - 5 = (\\lambda - 5)(\\lambda + 1) = 0 \\implies \\lambda_1 = 5, \\lambda_2 = -1$.',
          '$\\lambda_1 = 5 \\implies \\mathbf{v}_1 = (1, 1)$; $\\lambda_2 = -1 \\implies \\mathbf{v}_2 = (-2, 1)$.',
          String.raw`$P = \begin{bmatrix} 1 & -2 \\ 1 & 1 \end{bmatrix}$, $P^{-1} = \frac{1}{3}\begin{bmatrix} 1 & 2 \\ -1 & 1 \end{bmatrix}$.`,
          String.raw`$D = P^{-1}AP = \begin{bmatrix} 5 & 0 \\ 0 & -1 \end{bmatrix}$.`,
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
          'Upper triangular, so $\\lambda_1 = \\lambda_2 = 4$ (double root).',
          String.raw`$(N - 4I)\mathbf{x} = \begin{bmatrix} 0 & 3 \\ 0 & 0 \end{bmatrix}\mathbf{x} = \mathbf{0} \implies x_2 = 0$.`,
          '$E_4 = \\{t(1, 0)\\}$ is only **1-dimensional**; two independent eigenvectors do not exist.',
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
        type: 'callout',
        kind: 'theorem',
        title: 'Diagonalization of Symmetric Matrices',
        body: [
          'Every real **symmetric matrix** ($A^T = A$) is diagonalizable, and:',
          '1. All roots of its characteristic polynomial are **real**.',
          '2. Eigenvectors corresponding to distinct eigenvalues are **orthogonal**.',
          '3. Every eigenvalue of algebraic multiplicity **$k$** has **$k$ linearly independent eigenvectors** ($\\dim E_\\lambda = k$).',
          '4. Choosing orthonormal eigenvectors produces $P^{-1} = P^T$ with $P^T A P$ diagonal.',
        ],
      },
      {
        type: 'callout',
        kind: 'property',
        title: 'Key Eigenvalue Properties (PDF p. 239)',
        body: [
          '1. The eigenvalues of an upper or lower triangular matrix are its **main diagonal entries**.',
          '2. $A$ and $A^T$ have the **exact same eigenvalues**.',
          '3. A **nilpotent** matrix ($A^q = 0$ for some integer $q > 0$) has $\\lambda = 0$ as its **only eigenvalue**.',
          '4. **$\\det(A)$** equals the **product** of all complex roots of the characteristic polynomial over **$\\mathbb{C}$** (with multiplicity); **$\\operatorname{tr}(A)$** equals their **sum**.',
          '5. $A$ is **singular (non-invertible)** if and only if **$\\lambda = 0$ is an eigenvalue of $A$**.',
          '6. If $A$ is diagonalizable, then **$A^T$** and **$A^n$ ($n \\in \\mathbb{N}$)** are also diagonalizable.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch7-t4-ex-01',
        title: 'Orthogonal Eigenvectors of a Symmetric Matrix',
        problem: String.raw`Find the eigenvalues and eigenvectors of the symmetric matrix $$S = \begin{bmatrix} 2 & 2 \\ 2 & 5 \end{bmatrix}$$ and verify that the eigenvectors are orthogonal.`,
        steps: [
          '$|S - \\lambda I_2| = (2 - \\lambda)(5 - \\lambda) - 4 = \\lambda^2 - 7\\lambda + 6 = (\\lambda - 6)(\\lambda - 1) = 0$.',
          'Eigenvalues: $\\lambda_1 = 6$, $\\lambda_2 = 1$.',
          '$\\lambda_1 = 6 \\implies \\mathbf{v}_1 = (1, 2)$; $\\lambda_2 = 1 \\implies \\mathbf{v}_2 = (-2, 1)$.',
          'Dot product: $\\langle \\mathbf{v}_1, \\mathbf{v}_2 \\rangle = 1(-2) + 2(1) = 0 \\implies \\mathbf{v}_1 \\perp \\mathbf{v}_2$.',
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
          '$\\det(A) = 2(-3)(5) = -30$; $\\operatorname{tr}(A) = 2 - 3 + 5 = 4$.',
          'Since $\\lambda = 0$ is not an eigenvalue, $A$ is **invertible**.',
        ],
        answer: '$\\det(A) = -30$, $\\operatorname{tr}(A) = 4$; invertible.',
      },
    ],
  },
];
