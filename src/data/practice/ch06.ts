import type { PracticeQuestion } from '../../types/curriculum';

export const CH06_PRACTICE: PracticeQuestion[] = [
  {
    id: 'ch6-pr-01',
    chapterId: 'ch6',
    topicRef: '6.1 Lineer Dönüşümler',
    difficulty: 'Temel',
    prompt: String.raw`$T : \mathbb{R}^2 \to \mathbb{R}^3$, $T(x, y) = (2x - y,\; x,\; 3y)$ dönüşümünün lineer olduğunu doğrulayınız ve $T(-2, 4)$ görüntüsünü bulunuz.`,
    steps: [
      'Her $\\mathbf{u}=(x_1,y_1), \\mathbf{v}=(x_2,y_2)$ ve $c_1, c_2 \\in \\mathbb{R}$ için $T(c_1\\mathbf{u}+c_2\\mathbf{v}) = (2(c_1x_1+c_2x_2)-(c_1y_1+c_2y_2),\\; c_1x_1+c_2x_2,\\; 3(c_1y_1+c_2y_2)) = c_1 T(\\mathbf{u}) + c_2 T(\\mathbf{v})$ sağlanır.',
      '$T(-2, 4) = (2(-2) - 4,\\; -2,\\; 3(4)) = (-8, -2, 12)$.',
    ],
    answer: 'Lineerdir; $T(-2, 4) = (-8, -2, 12)$.',
  },
  {
    id: 'ch6-pr-02',
    chapterId: 'ch6',
    topicRef: '6.2 Çekirdek ve Görüntü',
    difficulty: 'Orta',
    prompt: String.raw`$T : \mathbb{R}^4 \to \mathbb{R}^2$, $T(x, y, z, w) = (x + y - z,\; y + w)$ dönüşümünün çekirdek ve görüntü uzaylarının boyutlarını bulunuz.`,
    steps: [
      '$\\operatorname{Çek} T$: $x + y - z = 0$ ve $y + w = 0 \\implies z = x + y$, $w = -y$.',
      'İki serbest değişken ($x, y$) olduğundan $\\dim(\\operatorname{Çek} T) = 2$. Baz: $\\{(1, 0, 1, 0),\\; (0, 1, 1, -1)\\}$.',
      'Rank-Nullity teoremine göre $\\dim(\\operatorname{Gör} T) = \\dim(\\mathbb{R}^4) - \\dim(\\operatorname{Çek} T) = 4 - 2 = 2$ (yani $\\operatorname{Gör} T = \\mathbb{R}^2$).',
    ],
    answer: '$\\dim(\\operatorname{Çek} T) = 2$, $\\dim(\\operatorname{Gör} T) = 2$.',
  },
  {
    id: 'ch6-pr-03',
    chapterId: 'ch6',
    topicRef: '6.3 Bileşke',
    difficulty: 'Temel',
    prompt: String.raw`$A = \begin{bmatrix} 1 & 2 \\ 0 & -1 \end{bmatrix}$ ($T$’nin matrisi) ve $B = \begin{bmatrix} 2 & -1 \\ 3 & 0 \end{bmatrix}$ ($S$’nin matrisi) ise $(S \circ T)$ dönüşümünün standart matrisini ve $(S \circ T)(1, -1)$ değerini bulunuz.`,
    steps: [
      '$S \\circ T$ matrisi $BA$ çarpımıdır: $BA = \\begin{bmatrix} 2 & -1 \\\\ 3 & 0 \\end{bmatrix}\\begin{bmatrix} 1 & 2 \\\\ 0 & -1 \\end{bmatrix} = \\begin{bmatrix} 2 & 5 \\\\ 3 & 6 \\end{bmatrix}$.',
      '$(S \\circ T)(1, -1) = \\begin{bmatrix} 2 & 5 \\\\ 3 & 6 \\end{bmatrix}\\begin{bmatrix} 1 \\\\ -1 \\end{bmatrix} = \\begin{bmatrix} -3 \\\\ -3 \\end{bmatrix}$.',
    ],
    answer: String.raw`$BA = \begin{bmatrix} 2 & 5 \\ 3 & 6 \end{bmatrix}$; $(S \circ T)(1, -1) = (-3, -3)$.`,
  },
  {
    id: 'ch6-pr-04',
    chapterId: 'ch6',
    topicRef: '6.4 Dönüşüm Matrisi',
    difficulty: 'Orta',
    prompt: String.raw`$T : P_1(\mathbb{R}) \to P_2(\mathbb{R})$, $T(ax + b) = ax^2 + (a + b)x - b$ dönüşümünün standart tabanlara göre matrisini yazıp $T(3x - 2)$ görüntüsünü matris çarpımıyla hesaplayınız.`,
    steps: [
      '$T(1) = -1\\cdot 1 + 1\\cdot x + 0\\cdot x^2$ (yani $b=1, a=0 \\Rightarrow T(1) = x - 1$) $\\implies$ 1. sütun $\\begin{bmatrix} -1 \\\\ 1 \\\\ 0 \\end{bmatrix}$.',
      '$T(x) = x^2 + x = 0\\cdot 1 + 1\\cdot x + 1\\cdot x^2 \\implies$ 2. sütun $\\begin{bmatrix} 0 \\\\ 1 \\\\ 1 \\end{bmatrix}$.',
      '$3x - 2 = -2(1) + 3(x) \\implies [3x-2]_E = \\begin{bmatrix} -2 \\\\ 3 \\end{bmatrix}$.',
      'Çarpım: $\\begin{bmatrix} -1 & 0 \\\\ 1 & 1 \\\\ 0 & 1 \\end{bmatrix}\\begin{bmatrix} -2 \\\\ 3 \\end{bmatrix} = \\begin{bmatrix} 2 \\\\ 1 \\\\ 3 \\end{bmatrix} \\Rightarrow 3x^2 + x + 2$.',
    ],
    answer: String.raw`$A = \begin{bmatrix} -1 & 0 \\ 1 & 1 \\ 0 & 1 \end{bmatrix}$, $T(3x - 2) = 3x^2 + x + 2$.`,
  },
  {
    id: 'ch6-pr-05',
    chapterId: 'ch6',
    topicRef: '6.5 Taban Değişimi',
    difficulty: 'İleri',
    prompt: String.raw`Standart tabana göre matrisi $A = \begin{bmatrix} 3 & -2 \\ 2 & -1 \end{bmatrix}$ olan $T : \mathbb{R}^2 \to \mathbb{R}^2$ dönüşümünün $E' = \{(1, 1), (2, 1)\}$ tabanına göre matrisi $B = P^{-1}AP$’yi hesaplayınız.`,
    steps: [
      '$P = \\begin{bmatrix} 1 & 2 \\\\ 1 & 1 \\end{bmatrix}$, $\\det(P) = 1 - 2 = -1 \\implies P^{-1} = \\begin{bmatrix} -1 & 2 \\\\ 1 & -1 \\end{bmatrix}$.',
      '$AP = \\begin{bmatrix} 3 & -2 \\\\ 2 & -1 \\end{bmatrix}\\begin{bmatrix} 1 & 2 \\\\ 1 & 1 \\end{bmatrix} = \\begin{bmatrix} 1 & 4 \\\\ 1 & 3 \\end{bmatrix}$.',
      '$B = P^{-1}(AP) = \\begin{bmatrix} -1 & 2 \\\\ 1 & -1 \\end{bmatrix}\\begin{bmatrix} 1 & 4 \\\\ 1 & 3 \\end{bmatrix} = \\begin{bmatrix} 1 & 2 \\\\ 0 & 1 \\end{bmatrix}$.',
    ],
    answer: String.raw`$B = \begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix}$.`,
  },
  {
    id: 'ch6-pr-06',
    chapterId: 'ch6',
    topicRef: '6.2 Bire-birlik ve Örtenlik',
    difficulty: 'Orta',
    prompt: String.raw`$T : \mathbb{R}^3 \to \mathbb{R}^3$ lineer dönüşümü $\dim(\operatorname{Çek} T) = 0$ koşulunu sağlıyorsa $\operatorname{Gör} T$ nedir? $T$’nin standart matrisi terslenebilir midir?`,
    steps: [
      'Boyut teoremine göre $\\dim(\\operatorname{Gör} T) = 3 - 0 = 3 = \\dim(\\mathbb{R}^3)$.',
      'Alt uzay boyut teoremi gereği $\\operatorname{Gör} T = \\mathbb{R}^3$ (dönüşüm **örtendir**).',
      '$\\operatorname{Çek} T = \\{\\mathbf{0}\\}$ olduğundan $A\\mathbf{x}=\\mathbf{0}$ yalnız aşikar çözüme sahiptir; dolayısıyla $A$ **terslenebilirdir**.',
    ],
    answer: '$\\operatorname{Gör} T = \\mathbb{R}^3$ ve standart matris terslenebilirdir.',
  },
];
