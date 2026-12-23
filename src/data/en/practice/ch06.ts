import type { PracticeQuestion } from '../../../types/curriculum';

export const CH06_PRACTICE_EN: PracticeQuestion[] = [
  {
    id: 'ch6-pr-01',
    chapterId: 'ch6',
    topicRef: '6.1 Linear Transformations',
    difficulty: 'Temel',
    prompt: String.raw`Verify that $T : \mathbb{R}^2 \to \mathbb{R}^3$, $T(x, y) = (2x - y,\; x,\; 3y)$ is linear and compute $T(-2, 4)$.`,
    steps: [
      'Direct check gives $T(c_1\\mathbf{u} + c_2\\mathbf{v}) = c_1 T(\\mathbf{u}) + c_2 T(\\mathbf{v})$ for all vectors and scalars.',
      '$T(-2, 4) = (-4 - 4,\\; -2,\\; 12) = (-8, -2, 12)$.',
    ],
    answer: 'Linear; $T(-2, 4) = (-8, -2, 12)$.',
  },
  {
    id: 'ch6-pr-02',
    chapterId: 'ch6',
    topicRef: '6.2 Kernel & Image',
    difficulty: 'Orta',
    prompt: String.raw`Find $\dim(\ker T)$ and $\dim(\operatorname{im} T)$ for $T : \mathbb{R}^4 \to \mathbb{R}^2$, $T(x, y, z, w) = (x + y - z,\; y + w)$.`,
    steps: [
      '$x + y - z = 0$ and $y + w = 0 \\implies z = x + y$, $w = -y$. Two free variables ($x, y$), so $\\dim(\\ker T) = 2$.',
      'By Rank-Nullity, $\\dim(\\operatorname{im} T) = 4 - 2 = 2$.',
    ],
    answer: '$\\dim(\\ker T) = 2$, $\\dim(\\operatorname{im} T) = 2$.',
  },
  {
    id: 'ch6-pr-03',
    chapterId: 'ch6',
    topicRef: '6.3 Composition',
    difficulty: 'Temel',
    prompt: String.raw`Given $A = \begin{bmatrix} 1 & 2 \\ 0 & -1 \end{bmatrix}$ (for $T$) and $B = \begin{bmatrix} 2 & -1 \\ 3 & 0 \end{bmatrix}$ (for $S$), find the matrix of $S \circ T$ and compute $(S \circ T)(1, -1)$.`,
    steps: [
      String.raw`$BA = \begin{bmatrix} 2 & -1 \\ 3 & 0 \end{bmatrix}\begin{bmatrix} 1 & 2 \\ 0 & -1 \end{bmatrix} = \begin{bmatrix} 2 & 5 \\ 3 & 6 \end{bmatrix}$.`,
      String.raw`$(S \circ T)(1, -1) = \begin{bmatrix} 2 & 5 \\ 3 & 6 \end{bmatrix}\begin{bmatrix} 1 \\ -1 \end{bmatrix} = \begin{bmatrix} -3 \\ -3 \end{bmatrix}$.`,
    ],
    answer: String.raw`$BA = \begin{bmatrix} 2 & 5 \\ 3 & 6 \end{bmatrix}$; $(S \circ T)(1, -1) = (-3, -3)$.`,
  },
  {
    id: 'ch6-pr-04',
    chapterId: 'ch6',
    topicRef: '6.4 Transformation Matrix',
    difficulty: 'Orta',
    prompt: String.raw`Write the standard-basis matrix of $T : P_1(\mathbb{R}) \to P_2(\mathbb{R})$, $T(ax + b) = ax^2 + (a + b)x - b$, and compute $T(3x - 2)$ by matrix multiplication.`,
    steps: [
      String.raw`$T(1) = x - 1 \implies \begin{bmatrix} -1 \\ 1 \\ 0 \end{bmatrix}$, $T(x) = x^2 + x \implies \begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix}$.`,
      String.raw`$\begin{bmatrix} -1 & 0 \\ 1 & 1 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} -2 \\ 3 \end{bmatrix} = \begin{bmatrix} 2 \\ 1 \\ 3 \end{bmatrix} \Rightarrow 3x^2 + x + 2$.`,
    ],
    answer: String.raw`$A = \begin{bmatrix} -1 & 0 \\ 1 & 1 \\ 0 & 1 \end{bmatrix}$, $T(3x - 2) = 3x^2 + x + 2$.`,
  },
  {
    id: 'ch6-pr-05',
    chapterId: 'ch6',
    topicRef: '6.5 Change of Basis',
    difficulty: 'İleri',
    prompt: String.raw`Given standard matrix $A = \begin{bmatrix} 3 & -2 \\ 2 & -1 \end{bmatrix}$ for $T : \mathbb{R}^2 \to \mathbb{R}^2$, compute its matrix $B = P^{-1}AP$ relative to $E' = \{(1, 1), (2, 1)\}$.`,
    steps: [
      String.raw`$P = \begin{bmatrix} 1 & 2 \\ 1 & 1 \end{bmatrix}$, $P^{-1} = \begin{bmatrix} -1 & 2 \\ 1 & -1 \end{bmatrix}$.`,
      String.raw`$AP = \begin{bmatrix} 1 & 4 \\ 1 & 3 \end{bmatrix}$, $B = P^{-1}(AP) = \begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix}$.`,
    ],
    answer: String.raw`$B = \begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix}$.`,
  },
  {
    id: 'ch6-pr-06',
    chapterId: 'ch6',
    topicRef: '6.2 Injectivity & Surjectivity',
    difficulty: 'Orta',
    prompt: String.raw`If a linear map $T : \mathbb{R}^3 \to \mathbb{R}^3$ satisfies $\dim(\ker T) = 0$, what is $\operatorname{im} T$? Is its standard matrix invertible?`,
    steps: [
      'By Rank-Nullity, $\\dim(\\operatorname{im} T) = 3 - 0 = 3 = \\dim(\\mathbb{R}^3)$, so $\\operatorname{im} T = \\mathbb{R}^3$ (onto).',
      'Since $\\ker T = \\{\\mathbf{0}\\}$, the matrix equation $A\\mathbf{x} = \\mathbf{0}$ has only the trivial solution, so $A$ is invertible.',
    ],
    answer: '$\\operatorname{im} T = \\mathbb{R}^3$ and the standard matrix is invertible.',
  },
];
