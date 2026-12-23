import type { PracticeQuestion } from '../../types/curriculum';

export const CH04_PRACTICE: PracticeQuestion[] = [
  {
    id: 'ch4-pr-01',
    chapterId: 'ch4',
    topicRef: '4.2 Alt Uzay',
    difficulty: 'Temel',
    prompt: String.raw`$W = \{(a, b, c) \in \mathbb{R}^3 \mid a + b + c = 1\}$ ve $U = \{(a, b, c) \in \mathbb{R}^3 \mid c = 2a - b\}$ kümelerinden hangisi $\mathbb{R}^3$’ün bir alt uzayıdır?`,
    steps: [
      '$W$ için: $(0, 0, 0)$ vektörü $0 + 0 + 0 = 0 \\ne 1$ olduğundan sıfır vektörünü içermez; alt uzay değildir.',
      '$U$ için: $(0,0,0) \\in U$. Ayrıca $c_1=2a_1-b_1$ ve $c_2=2a_2-b_2$ ise $c_1+c_2 = 2(a_1+a_2)-(b_1+b_2)$ ve $\\lambda c_1 = 2(\\lambda a_1)-(\\lambda b_1)$ sağlandığından $U$ alt uzaydır.',
    ],
    answer: 'Yalnızca $U$ bir alt uzaydır.',
  },
  {
    id: 'ch4-pr-02',
    chapterId: 'ch4',
    topicRef: '4.3 Lineer Kombinasyon',
    difficulty: 'Orta',
    prompt: String.raw`$p(x) = 3x^2 - x + 4$ polinomu, $p_1(x) = x^2 + 1$, $p_2(x) = x - 1$, $p_3(x) = x^2 - x$ polinomlarının lineer kombinasyonu olarak yazılabilir mi? Yazılabiliyorsa katsayıları bulunuz.`,
    steps: [
      '$a(x^2 + 1) + b(x - 1) + c(x^2 - x) = (a + c)x^2 + (b - c)x + (a - b) = 3x^2 - x + 4$.',
      'Denklem sistemi: $a + c = 3$, $b - c = -1$, $a - b = 4$.',
      '2. ve 3. denklemleri toplarsak: $a - c = 3$. 1. denklemle ($a + c = 3$) toplarsak: $2a = 6 \\Rightarrow a = 3$, $c = 0$.',
      '$a - b = 4 \\Rightarrow 3 - b = 4 \\Rightarrow b = -1$.',
      'Sağlama: $3(x^2+1) - 1(x-1) + 0 = 3x^2 - x + 4$.',
    ],
    answer: 'Evet; $a = 3, b = -1, c = 0$ ($p = 3p_1 - p_2$).',
  },
  {
    id: 'ch4-pr-03',
    chapterId: 'ch4',
    topicRef: '4.4 Wronskiyen',
    difficulty: 'Orta',
    prompt: '$f_1(x) = 1$, $f_2(x) = x$, $f_3(x) = x^2$ fonksiyonlarının Wronskiyen determinantını hesaplayarak lineer bağımsız olduklarını gösteriniz.',
    steps: [
      '1. türevler: $(0, 1, 2x)$; 2. türevler: $(0, 0, 2)$.',
      '$W(x) = \\begin{vmatrix} 1 & x & x^2 \\\\ 0 & 1 & 2x \\\\ 0 & 0 & 2 \\end{vmatrix} = 1 \\cdot 1 \\cdot 2 = 2$.',
      'Üst üçgen matrisin determinantı her $x \\in \\mathbb{R}$ için $2 \\ne 0$ olduğundan fonksiyonlar lineer bağımsızdır.',
    ],
    answer: '$W(x) = 2 \\ne 0$; lineer bağımsızdır.',
  },
  {
    id: 'ch4-pr-04',
    chapterId: 'ch4',
    topicRef: '4.4 Rank',
    difficulty: 'Orta',
    prompt: String.raw`$$A = \begin{bmatrix} 1 & -1 & 2 & 0 \\ 2 & -2 & 5 & 1 \\ -1 & 1 & -1 & 1 \end{bmatrix}$$ matrisini satırca eşolon forma indirgeyerek sıfır olmayan satır sayısını ve $\operatorname{rank}(A)$ değerini belirleyiniz.`,
    steps: [
      '$-2R_1 + R_2 \\to R_2$ ve $R_1 + R_3 \\to R_3$: $\\begin{bmatrix} 1 & -1 & 2 & 0 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 1 & 1 \\end{bmatrix}$.',
      '$-R_2 + R_3 \\to R_3$: $\\begin{bmatrix} 1 & -1 & 2 & 0 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 0 & 0 \\end{bmatrix}$.',
      'İki sıfır olmayan satır vardır.',
    ],
    answer: '$\\operatorname{rank}(A) = 2$.',
  },
  {
    id: 'ch4-pr-05',
    chapterId: 'ch4',
    topicRef: '4.5 Baz ve Koordinatlar',
    difficulty: 'İleri',
    prompt: String.raw`$S = \{(1, 0, 1), (0, 1, 1), (1, 1, 0)\}$ kümesinin $\mathbb{R}^3$ için bir baz olduğunu gösterip $\mathbf{v} = (4, 2, 0)$ vektörünün $S$ bazına göre koordinatlarını bulunuz.`,
    steps: [
      'Sütun matrisinin determinantı: $\\begin{vmatrix} 1 & 0 & 1 \\\\ 0 & 1 & 1 \\\\ 1 & 1 & 0 \\end{vmatrix} = 1(-1) + 1(-1) = -2 \\ne 0$. Dolayısıyla $S$ lineer bağımsızdır ve 3 vektör içerdiğinden $\\mathbb{R}^3$ için bir bazdır.',
      '$c_1 + c_3 = 4$, $c_2 + c_3 = 2$, $c_1 + c_2 = 0$.',
      'Üçünü toplarsak: $2(c_1 + c_2 + c_3) = 6 \\Rightarrow c_1 + c_2 + c_3 = 3$.',
      'Tek tek çıkarırsak: $c_2 = -1$, $c_1 = 1$, $c_3 = 3$.',
    ],
    answer: String.raw`Bazdır; $[\mathbf{v}]_S = (1, -1, 3)$.`,
  },
  {
    id: 'ch4-pr-06',
    chapterId: 'ch4',
    topicRef: '4.6 Boyut',
    difficulty: 'Temel',
    prompt: String.raw`$W = \{A \in M_{2\times 2}(\mathbb{R}) \mid A^T = A\}$ (simetrik $2\times 2$ matrisler uzayı) alt uzayının bir bazını ve boyutunu bulunuz.`,
    steps: [
      'Genel eleman: $A = \\begin{bmatrix} a & b \\\\ b & c \\end{bmatrix} = a\\begin{bmatrix} 1 & 0 \\\\ 0 & 0 \\end{bmatrix} + b\\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix} + c\\begin{bmatrix} 0 & 0 \\\\ 0 & 1 \\end{bmatrix}$.',
      'Bu üç matris $W$’yi gerer ve açıkça lineer bağımsızdır ($a, b, c$ bağımsız parametrelerdir).',
    ],
    answer: String.raw`Baz: $\left\{\begin{bmatrix}1&0\\0&0\end{bmatrix}, \begin{bmatrix}0&1\\1&0\end{bmatrix}, \begin{bmatrix}0&0\\0&1\end{bmatrix}\right\}$, $\dim(W) = 3$.`,
  },
];
