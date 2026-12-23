import type { PracticeQuestion } from '../../../types/curriculum';

export const CH07_PRACTICE_EN: PracticeQuestion[] = [
  {
    id: 'ch7-pr-01',
    chapterId: 'ch7',
    topicRef: '7.1 Eigenvalues & Eigenvectors',
    difficulty: 'Temel',
    prompt: String.raw`Find all eigenvalues and eigenvectors of $$A = \begin{bmatrix} 5 & -2 \\ 3 & 0 \end{bmatrix}.$$`,
    steps: [
      '$|A - \\lambda I_2| = \\lambda^2 - 5\\lambda + 6 = (\\lambda - 3)(\\lambda - 2) = 0$.',
      '$\\lambda_1 = 3 \\implies \\mathbf{v}_1 = (1, 1)$; $\\lambda_2 = 2 \\implies \\mathbf{v}_2 = (2, 3)$.',
    ],
    answer: String.raw`$\lambda_1 = 3 \to t(1, 1)$, $\lambda_2 = 2 \to s(2, 3)$ ($t, s \ne 0$).`,
  },
  {
    id: 'ch7-pr-02',
    chapterId: 'ch7',
    topicRef: '7.2 Characteristic Polynomial',
    difficulty: 'Orta',
    prompt: String.raw`Find all eigenvalues (with multiplicities) of $$B = \begin{bmatrix} 1 & 0 & 1 \\ 0 & 3 & 0 \\ 2 & 0 & 2 \end{bmatrix}.$$`,
    steps: [
      String.raw`Expand along row 2: $|B - \lambda I_3| = (3 - \lambda)\begin{vmatrix} 1 - \lambda & 1 \\ 2 & 2 - \lambda \end{vmatrix} = (3 - \lambda)\lambda(\lambda - 3) = -\lambda(\lambda - 3)^2$.`,
    ],
    answer: '$\\lambda_1 = 0$ (simple), $\\lambda_2 = \\lambda_3 = 3$ (double).',
  },
  {
    id: 'ch7-pr-03',
    chapterId: 'ch7',
    topicRef: '7.3 Diagonalization',
    difficulty: 'İleri',
    prompt: String.raw`Diagonalize $$M = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$$ and use $D = P^{-1}MP$ to compute $M^5$.`,
    steps: [
      '$\\lambda_1 = 3 \\to (1, 1)$, $\\lambda_2 = 1 \\to (-1, 1)$.',
      String.raw`$P = \begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix}$, $P^{-1} = \frac{1}{2}\begin{bmatrix} 1 & 1 \\ -1 & 1 \end{bmatrix}$, $D = \begin{bmatrix} 3 & 0 \\ 0 & 1 \end{bmatrix}$.`,
      String.raw`$M^5 = PD^5P^{-1} = \frac{1}{2}\begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix}\begin{bmatrix} 243 & 0 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 1 \\ -1 & 1 \end{bmatrix} = \begin{bmatrix} 122 & 121 \\ 121 & 122 \end{bmatrix}$.`,
    ],
    answer: String.raw`$M^5 = \begin{bmatrix} 122 & 121 \\ 121 & 122 \end{bmatrix}$.`,
  },
  {
    id: 'ch7-pr-04',
    chapterId: 'ch7',
    topicRef: '7.3 Diagonalizability',
    difficulty: 'Orta',
    prompt: String.raw`Is $$K = \begin{bmatrix} 3 & 1 & 0 \\ 0 & 3 & 0 \\ 0 & 0 & 3 \end{bmatrix}$$ diagonalizable? Decide by finding $\dim(E_3)$.`,
    steps: [
      'Only eigenvalue is $\\lambda = 3$ (triple root).',
      String.raw`$K - 3I_3 = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}$ has rank $1$, so $\dim(E_3) = 3 - 1 = 2 < 3$.`,
    ],
    answer: 'No, it is not diagonalizable ($\\dim E_3 = 2 < 3$).',
  },
  {
    id: 'ch7-pr-05',
    chapterId: 'ch7',
    topicRef: '7.4 Symmetric Matrices',
    difficulty: 'Orta',
    prompt: String.raw`Given the symmetric matrix $$S = \begin{bmatrix} 0 & 0 & 2 \\ 0 & 3 & 0 \\ 2 & 0 & 0 \end{bmatrix}$$ verify the eigenvalues of $\mathbf{u} = (1, 0, 1)$, $\mathbf{v} = (-1, 0, 1)$, and $\mathbf{w} = (0, 1, 0)$, and check pairwise orthogonality.`,
    steps: [
      '$S\\mathbf{u} = 2\\mathbf{u}$, $S\\mathbf{v} = -2\\mathbf{v}$, $S\\mathbf{w} = 3\\mathbf{w}$.',
      'Dot products: $\\mathbf{u}\\cdot\\mathbf{v} = 0$, $\\mathbf{u}\\cdot\\mathbf{w} = 0$, $\\mathbf{v}\\cdot\\mathbf{w} = 0$.',
    ],
    answer: 'Eigenvalues are $2, -2, 3$ and all three eigenvectors are pairwise orthogonal.',
  },
  {
    id: 'ch7-pr-06',
    chapterId: 'ch7',
    topicRef: '7.4 Eigenvalue Properties',
    difficulty: 'Temel',
    prompt: String.raw`If $A$ is a $4 \times 4$ **nilpotent** matrix ($A^4 = 0$), what can be concluded about its eigenvalues, determinant, trace, and invertibility?`,
    steps: [
      'The only eigenvalue of a nilpotent matrix is $\\lambda = 0$ (multiplicity $4$).',
      'Thus $\\det(A) = 0$, $\\operatorname{tr}(A) = 0$, and $A$ is **singular** (not invertible).',
    ],
    answer: 'All eigenvalues are $0$; $\\det(A) = 0$, $\\operatorname{tr}(A) = 0$, singular.',
  },
];
