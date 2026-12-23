import type { PracticeQuestion } from '../../../types/curriculum';

export const CH05_PRACTICE_EN: PracticeQuestion[] = [
  {
    id: 'ch5-pr-01',
    chapterId: 'ch5',
    topicRef: '5.1 Inner Products',
    difficulty: 'Temel',
    prompt: String.raw`On $\mathbb{R}^3$, define the weighted inner product $\langle \mathbf{x}, \mathbf{y} \rangle = 2x_1 y_1 + x_2 y_2 + 3x_3 y_3$. For $\mathbf{x} = (1, -2, 1)$ and $\mathbf{y} = (3, 4, -1)$, compute $\langle \mathbf{x}, \mathbf{y} \rangle$ and $\|\mathbf{x}\|$.`,
    steps: [
      '$\\langle \\mathbf{x}, \\mathbf{y} \\rangle = 2(1)(3) + (-2)(4) + 3(1)(-1) = -5$.',
      '$\\|\\mathbf{x}\\| = \\sqrt{2(1)^2 + (-2)^2 + 3(1)^2} = \\sqrt{9} = 3$.',
    ],
    answer: '$\\langle \\mathbf{x}, \\mathbf{y} \\rangle = -5$ and $\\|\\mathbf{x}\\| = 3$.',
  },
  {
    id: 'ch5-pr-02',
    chapterId: 'ch5',
    topicRef: '5.1 Polynomial Inner Product',
    difficulty: 'Orta',
    prompt: String.raw`In $P_1(\mathbb{R})$ with $\langle p, q \rangle = \int_0^1 p(x)q(x)\,dx$, find the relation between $a$ and $b$ so that $p(x) = x$ and $q(x) = ax + b$ are orthogonal.`,
    steps: [
      '$\\langle p, q \\rangle = \\int_0^1 (ax^2 + bx)\\,dx = \\frac{a}{3} + \\frac{b}{2} = 0 \\implies 2a + 3b = 0$.',
    ],
    answer: '$2a + 3b = 0$ (i.e., $b = -\\frac{2}{3}a$).',
  },
  {
    id: 'ch5-pr-03',
    chapterId: 'ch5',
    topicRef: '5.2 Cauchy-Schwarz',
    difficulty: 'Orta',
    prompt: String.raw`Verify the Cauchy-Schwarz inequality for $\mathbf{u} = (2, -1, 2)$ and $\mathbf{v} = (1, 2, -2)$, and find $\cos\theta$.`,
    steps: [
      '$|\\langle \\mathbf{u}, \\mathbf{v} \\rangle| = |-4| = 4$.',
      '$\\|\\mathbf{u}\\| = 3$ and $\\|\\mathbf{v}\\| = 3$, so $4 \\le 9$ holds.',
      '$\\cos\\theta = -\\frac{4}{9}$.',
    ],
    answer: String.raw`$4 \le 9$ holds; $\cos\theta = -\frac{4}{9}$.`,
  },
  {
    id: 'ch5-pr-04',
    chapterId: 'ch5',
    topicRef: '5.3 Orthogonal & Orthonormal',
    difficulty: 'Temel',
    prompt: String.raw`Verify that $S = \{(1, 1, 0), (1, -1, 0), (0, 0, 2)\}$ is orthogonal and normalize it into an orthonormal set.`,
    steps: [
      'All pairwise dot products vanish, so $S$ is orthogonal.',
      'Norms are $\\sqrt{2}, \\sqrt{2}, 2$; divide each vector by its norm.',
    ],
    answer: String.raw`Orthogonal. Orthonormal set: $\left\{\left(\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}, 0\right),\; \left(\frac{1}{\sqrt{2}}, -\frac{1}{\sqrt{2}}, 0\right),\; (0, 0, 1)\right\}$.`,
  },
  {
    id: 'ch5-pr-05',
    chapterId: 'ch5',
    topicRef: '5.3 Pythagorean Theorem',
    difficulty: 'Temel',
    prompt: String.raw`If $\mathbf{u} \perp \mathbf{v}$ with $\|\mathbf{u}\| = 5$ and $\|\mathbf{v}\| = 12$, compute $\|2\mathbf{u} - \mathbf{v}\|$.`,
    steps: [
      '$\\|2\\mathbf{u} - \\mathbf{v}\\|^2 = (2\\cdot 5)^2 + 12^2 = 100 + 144 = 244$.',
      '$\\|2\\mathbf{u} - \\mathbf{v}\\| = \\sqrt{244} = 2\\sqrt{61}$.',
    ],
    answer: String.raw`$2\sqrt{61}$.`,
  },
  {
    id: 'ch5-pr-06',
    chapterId: 'ch5',
    topicRef: '5.4 Gram-Schmidt',
    difficulty: 'İleri',
    prompt: String.raw`Apply Gram-Schmidt to $\mathbf{v}_1 = (1, 0, 1)$, $\mathbf{v}_2 = (1, 1, 1)$, $\mathbf{v}_3 = (0, 1, 2)$ in $\mathbb{R}^3$ to obtain an **orthogonal** basis.`,
    steps: [
      '$\\mathbf{w}_1 = (1, 0, 1)$, $\\|\\mathbf{w}_1\\|^2 = 2$.',
      '$\\mathbf{w}_2 = (1, 1, 1) - \\frac{2}{2}(1, 0, 1) = (0, 1, 0)$, $\\|\\mathbf{w}_2\\|^2 = 1$.',
      '$\\mathbf{w}_3 = (0, 1, 2) - \\frac{2}{2}(1, 0, 1) - \\frac{1}{1}(0, 1, 0) = (-1, 0, 1)$.',
    ],
    answer: 'Orthogonal basis: $\\{(1, 0, 1),\\; (0, 1, 0),\\; (-1, 0, 1)\\}$.',
  },
];
