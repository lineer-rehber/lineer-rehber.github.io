import type { PracticeQuestion } from '../../../types/curriculum';

export const CH03_PRACTICE_EN: PracticeQuestion[] = [
  {
    id: 'ch3-pr-01',
    chapterId: 'ch3',
    topicRef: '3.1 Determinants',
    difficulty: 'Temel',
    prompt: String.raw`Solve the equation $$\begin{vmatrix} x - 1 & 2 \\ 3 & x + 4 \end{vmatrix} = 0$$ for $x$.`,
    steps: [
      'Expand: $(x - 1)(x + 4) - 6 = 0 \\Rightarrow x^2 + 3x - 10 = 0$.',
      'Factor: $(x + 5)(x - 2) = 0$.',
    ],
    answer: '$x = -5$ or $x = 2$.',
  },
  {
    id: 'ch3-pr-02',
    chapterId: 'ch3',
    topicRef: '3.1 Cofactor Expansion',
    difficulty: 'Orta',
    prompt: String.raw`Compute the determinant of $$A = \begin{bmatrix} 2 & 0 & -1 & 3 \\ 0 & 3 & 0 & 0 \\ 1 & 2 & 4 & 0 \\ -1 & 5 & 2 & 0 \end{bmatrix}$$ using cofactor expansion.`,
    steps: [
      String.raw`Expand along row 2: $\det(A) = 3(-1)^{2+2}\begin{vmatrix} 2 & -1 & 3 \\ 1 & 4 & 0 \\ -1 & 2 & 0 \end{vmatrix}$.`,
      String.raw`Expand along column 3: $3 \cdot 3(-1)^{1+3}\begin{vmatrix} 1 & 4 \\ -1 & 2 \end{vmatrix} = 9(2 + 4) = 54$.`,
    ],
    answer: '$\\det(A) = 54$.',
  },
  {
    id: 'ch3-pr-03',
    chapterId: 'ch3',
    topicRef: '3.2 Determinant Properties',
    difficulty: 'Orta',
    prompt: String.raw`If $A$ and $B$ are $4 \times 4$ matrices with $\det(A) = -2$ and $\det(B) = 3$, compute $\det(3 A^{-1} B^T A^2)$.`,
    steps: [
      'Pull out the scalar ($n = 4$): $3^4 \\det(A^{-1}) \\det(B^T) (\\det A)^2 = 81 \\det(A) \\det(B)$.',
      'Substitute: $81(-2)(3) = -486$.',
    ],
    answer: '$-486$.',
  },
  {
    id: 'ch3-pr-04',
    chapterId: 'ch3',
    topicRef: '3.2 Properties',
    difficulty: 'Temel',
    prompt: String.raw`For $$K = \begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 9 \end{bmatrix}$$ use row operations (without full expansion) to show that $\det(K) = 0$.`,
    steps: [
      String.raw`Apply $-R_1 + R_2 \to R_2$ and $-R_1 + R_3 \to R_3$ to get $\begin{bmatrix} 1 & 2 & 3 \\ 3 & 3 & 3 \\ 6 & 6 & 6 \end{bmatrix}$.`,
      'Row 3 is twice row 2 (proportional), so $\\det(K) = 0$.',
    ],
    answer: '$\\det(K) = 0$ (proportional rows).',
  },
  {
    id: 'ch3-pr-05',
    chapterId: 'ch3',
    topicRef: '3.3 Adjoint Matrix',
    difficulty: 'Orta',
    prompt: String.raw`Given $$M = \begin{bmatrix} 2 & -1 & 1 \\ 0 & 3 & -2 \\ 1 & 0 & 1 \end{bmatrix}$$ first compute every cofactor to assemble $\operatorname{adj}(M)$, then use $M \cdot \operatorname{adj}(M) = \det(M) I_3$ to find $M^{-1}$.`,
    steps: [
      '$\\det(M)$ along column 1: $2(3) + 1(2 - 3) = 5$.',
      'Cofactors: $A_{11}=3, A_{12}=-2, A_{13}=-3$; $A_{21}=1, A_{22}=1, A_{23}=-1$; $A_{31}=-1, A_{32}=4, A_{33}=6$.',
      String.raw`Transpose: $\operatorname{adj}(M) = \begin{bmatrix} 3 & 1 & -1 \\ -2 & 1 & 4 \\ -3 & -1 & 6 \end{bmatrix}$, and $M^{-1} = \frac{1}{5}\operatorname{adj}(M)$.`,
    ],
    answer: String.raw`$\operatorname{adj}(M) = \begin{bmatrix} 3 & 1 & -1 \\ -2 & 1 & 4 \\ -3 & -1 & 6 \end{bmatrix}$, $M^{-1} = \frac{1}{5}\operatorname{adj}(M)$.`,
  },
  {
    id: 'ch3-pr-06',
    chapterId: 'ch3',
    topicRef: '3.4 Cramer’s Rule',
    difficulty: 'İleri',
    prompt: String.raw`Solve $$\begin{cases} 2x - y + z = 5 \\ x + 3y - z = 2 \\ 3x + y + 2z = 11 \end{cases}$$ using Cramer’s rule.`,
    steps: [
      '$D = (12 + 3 + 1) - (9 - 2 - 2) = 11$.',
      '$D_x = (30 + 11 + 2) - (33 - 5 - 4) = 19 \\Rightarrow x = \\frac{19}{11}$.',
      '$D_y = (8 - 15 + 11) - (6 - 22 + 10) = 10 \\Rightarrow y = \\frac{10}{11}$.',
      '$D_z = (66 - 6 + 5) - (45 + 4 - 11) = 27 \\Rightarrow z = \\frac{27}{11}$.',
    ],
    answer: String.raw`$(x, y, z) = \left(\frac{19}{11},\; \frac{10}{11},\; \frac{27}{11}\right)$.`,
  },
];
