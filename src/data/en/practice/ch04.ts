import type { PracticeQuestion } from '../../../types/curriculum';

export const CH04_PRACTICE_EN: PracticeQuestion[] = [
  {
    id: 'ch4-pr-01',
    chapterId: 'ch4',
    topicRef: '4.2 Subspaces',
    difficulty: 'Temel',
    prompt: String.raw`Which of $W = \{(a, b, c) \in \mathbb{R}^3 \mid a + b + c = 1\}$ and $U = \{(a, b, c) \in \mathbb{R}^3 \mid c = 2a - b\}$ is a subspace of $\mathbb{R}^3$?`,
    steps: [
      '$(0,0,0) \\notin W$ since $0 \\ne 1$, so $W$ is not a subspace.',
      '$U$ contains $(0,0,0)$ and is closed under both addition and scalar multiplication, so $U$ is a subspace.',
    ],
    answer: 'Only $U$ is a subspace.',
  },
  {
    id: 'ch4-pr-02',
    chapterId: 'ch4',
    topicRef: '4.3 Linear Combinations',
    difficulty: 'Orta',
    prompt: String.raw`Can $p(x) = 3x^2 - x + 4$ be written as a linear combination of $p_1 = x^2 + 1$, $p_2 = x - 1$, and $p_3 = x^2 - x$? If so, find the coefficients.`,
    steps: [
      'Equating powers: $a + c = 3$, $b - c = -1$, $a - b = 4$.',
      'Adding equations 2 and 3 gives $a - c = 3$; adding to equation 1 gives $2a = 6 \\Rightarrow a = 3, c = 0$, and $b = -1$.',
    ],
    answer: 'Yes; $a = 3, b = -1, c = 0$ ($p = 3p_1 - p_2$).',
  },
  {
    id: 'ch4-pr-03',
    chapterId: 'ch4',
    topicRef: '4.4 Wronskian',
    difficulty: 'Orta',
    prompt: 'Compute the Wronskian of $f_1(x) = 1$, $f_2(x) = x$, and $f_3(x) = x^2$ to show they are linearly independent.',
    steps: [
      String.raw`$W(x) = \begin{vmatrix} 1 & x & x^2 \\ 0 & 1 & 2x \\ 0 & 0 & 2 \end{vmatrix} = 2 \ne 0$.`,
      'Since $W(x)$ is nonzero everywhere, the functions are linearly independent.',
    ],
    answer: '$W(x) = 2 \\ne 0$; linearly independent.',
  },
  {
    id: 'ch4-pr-04',
    chapterId: 'ch4',
    topicRef: '4.4 Rank',
    difficulty: 'Orta',
    prompt: String.raw`Reduce $$A = \begin{bmatrix} 1 & -1 & 2 & 0 \\ 2 & -2 & 5 & 1 \\ -1 & 1 & -1 & 1 \end{bmatrix}$$ to row-echelon form to count its nonzero rows and determine $\operatorname{rank}(A)$.`,
    steps: [
      String.raw`$-2R_1 + R_2 \to R_2$ and $R_1 + R_3 \to R_3$: $\begin{bmatrix} 1 & -1 & 2 & 0 \\ 0 & 0 & 1 & 1 \\ 0 & 0 & 1 & 1 \end{bmatrix}$.`,
      String.raw`$-R_2 + R_3 \to R_3$: $\begin{bmatrix} 1 & -1 & 2 & 0 \\ 0 & 0 & 1 & 1 \\ 0 & 0 & 0 & 0 \end{bmatrix}$.`,
      'There are $2$ nonzero rows.',
    ],
    answer: '$\\operatorname{rank}(A) = 2$.',
  },
  {
    id: 'ch4-pr-05',
    chapterId: 'ch4',
    topicRef: '4.5 Basis & Coordinates',
    difficulty: 'İleri',
    prompt: String.raw`Verify that $S = \{(1, 0, 1), (0, 1, 1), (1, 1, 0)\}$ is a basis for $\mathbb{R}^3$ and find $[\mathbf{v}]_S$ for $\mathbf{v} = (4, 2, 0)$.`,
    steps: [
      'Determinant of the column matrix is $-2 \\ne 0$, so $S$ is a linearly independent set of $3$ vectors in $\\mathbb{R}^3$, hence a basis.',
      'Solving $c_1+c_3=4, c_2+c_3=2, c_1+c_2=0$ gives $c_1=1, c_2=-1, c_3=3$.',
    ],
    answer: String.raw`Yes, it is a basis; $[\mathbf{v}]_S = (1, -1, 3)$.`,
  },
  {
    id: 'ch4-pr-06',
    chapterId: 'ch4',
    topicRef: '4.6 Dimension',
    difficulty: 'Temel',
    prompt: String.raw`Find a basis and the dimension of the subspace $W = \{A \in M_{2\times 2}(\mathbb{R}) \mid A^T = A\}$ of symmetric $2\times 2$ matrices.`,
    steps: [
      String.raw`$A = \begin{bmatrix} a & b \\ b & c \end{bmatrix} = a\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix} + b\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix} + c\begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}$.`,
      'These three matrices span $W$ and are linearly independent.',
    ],
    answer: String.raw`Basis: $\left\{\begin{bmatrix}1&0\\0&0\end{bmatrix}, \begin{bmatrix}0&1\\1&0\end{bmatrix}, \begin{bmatrix}0&0\\0&1\end{bmatrix}\right\}$, $\dim(W) = 3$.`,
  },
];
