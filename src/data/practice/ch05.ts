import type { PracticeQuestion } from '../../types/curriculum';

export const CH05_PRACTICE: PracticeQuestion[] = [
  {
    id: 'ch5-pr-01',
    chapterId: 'ch5',
    topicRef: '5.1 İç Çarpım',
    difficulty: 'Temel',
    prompt: String.raw`$\mathbb{R}^3$’te ağırlıklı iç çarpım $\langle \mathbf{x}, \mathbf{y} \rangle = 2x_1 y_1 + x_2 y_2 + 3x_3 y_3$ olarak tanımlansın. $\mathbf{x} = (1, -2, 1)$ ve $\mathbf{y} = (3, 4, -1)$ için $\langle \mathbf{x}, \mathbf{y} \rangle$ değerini ve $\|\mathbf{x}\|$ normunu bulunuz.`,
    steps: [
      '$\\langle \\mathbf{x}, \\mathbf{y} \\rangle = 2(1)(3) + (-2)(4) + 3(1)(-1) = 6 - 8 - 3 = -5$.',
      '$\\langle \\mathbf{x}, \\mathbf{x} \\rangle = 2(1)^2 + (-2)^2 + 3(1)^2 = 2 + 4 + 3 = 9$.',
      '$\\|\\mathbf{x}\\| = \\sqrt{9} = 3$.',
    ],
    answer: '$\\langle \\mathbf{x}, \\mathbf{y} \\rangle = -5$ ve $\\|\\mathbf{x}\\| = 3$.',
  },
  {
    id: 'ch5-pr-02',
    chapterId: 'ch5',
    topicRef: '5.1 Polinom İç Çarpımı',
    difficulty: 'Orta',
    prompt: String.raw`$P_1(\mathbb{R})$ üzerinde $\langle p, q \rangle = \int_0^1 p(x)q(x)\,dx$ iç çarpımına göre $p(x) = x$ ve $q(x) = ax + b$ polinomlarının dik olması için $a$ ve $b$ arasındaki bağıntıyı bulunuz.`,
    steps: [
      '$\\langle p, q \\rangle = \\int_0^1 (ax^2 + bx)\\,dx = \\left[\\frac{a}{3}x^3 + \\frac{b}{2}x^2\\right]_0^1 = \\frac{a}{3} + \\frac{b}{2}$.',
      'Diklik şartı: $\\frac{a}{3} + \\frac{b}{2} = 0 \\implies 2a + 3b = 0$.',
    ],
    answer: '$2a + 3b = 0$ (yani $b = -\\frac{2}{3}a$).',
  },
  {
    id: 'ch5-pr-03',
    chapterId: 'ch5',
    topicRef: '5.2 Cauchy-Schwarz',
    difficulty: 'Orta',
    prompt: String.raw`$\mathbf{u} = (2, -1, 2)$ ve $\mathbf{v} = (1, 2, -2)$ vektörleri için Cauchy-Schwarz eşitsizliğini doğrulayınız ve aralarındaki açının kosinüsünü bulunuz.`,
    steps: [
      '$\\langle \\mathbf{u}, \\mathbf{v} \\rangle = 2(1) + (-1)(2) + 2(-2) = -4 \\implies |\\langle \\mathbf{u}, \\mathbf{v} \\rangle| = 4$.',
      '$\\|\\mathbf{u}\\| = \\sqrt{4+1+4} = 3$, $\\|\\mathbf{v}\\| = \\sqrt{1+4+4} = 3$.',
      '$4 \\le 3 \\cdot 3 = 9$ olduğundan Cauchy-Schwarz eşitsizliği sağlanır.',
      '$\\cos\\theta = \\frac{-4}{9}$.',
    ],
    answer: String.raw`$4 \le 9$ sağlanır; $\cos\theta = -\frac{4}{9}$.`,
  },
  {
    id: 'ch5-pr-04',
    chapterId: 'ch5',
    topicRef: '5.3 Ortogonal/Ortonormal',
    difficulty: 'Temel',
    prompt: String.raw`$S = \{(1, 1, 0), (1, -1, 0), (0, 0, 2)\}$ kümesinin ortogonal olup olmadığını kontrol edip ortonormal kümeye dönüştürünüz.`,
    steps: [
      'İkili iç çarpımlar: $(1,1,0)\\cdot(1,-1,0) = 0$; $(1,1,0)\\cdot(0,0,2) = 0$; $(1,-1,0)\\cdot(0,0,2) = 0$. Küme **ortogonaldir**.',
      'Normlar: $\\|\\mathbf{v}_1\\| = \\sqrt{2}$, $\\|\\mathbf{v}_2\\| = \\sqrt{2}$, $\\|\\mathbf{v}_3\\| = 2$.',
      'Her vektör kendi normuna bölünür.',
    ],
    answer: String.raw`Ortogonaldir. Ortonormal hâli: $\left\{\left(\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}, 0\right),\; \left(\frac{1}{\sqrt{2}}, -\frac{1}{\sqrt{2}}, 0\right),\; (0, 0, 1)\right\}$.`,
  },
  {
    id: 'ch5-pr-05',
    chapterId: 'ch5',
    topicRef: '5.3 Pisagor Teoremi',
    difficulty: 'Temel',
    prompt: String.raw`Bir iç çarpım uzayında $\mathbf{u} \perp \mathbf{v}$ olup $\|\mathbf{u}\| = 5$ ve $\|\mathbf{v}\| = 12$ ise $\|2\mathbf{u} - \mathbf{v}\|$ değerini bulunuz.`,
    steps: [
      '$2\\mathbf{u}$ ile $-\\mathbf{v}$ de birbirine diktir.',
      'Pisagor teoremi: $\\|2\\mathbf{u} - \\mathbf{v}\\|^2 = \\|2\\mathbf{u}\\|^2 + \\|-\\mathbf{v}\\|^2 = (2\\cdot 5)^2 + 12^2 = 100 + 144 = 244$.',
      '$\\|2\\mathbf{u} - \\mathbf{v}\\| = \\sqrt{244} = 2\\sqrt{61}$.',
    ],
    answer: String.raw`$2\sqrt{61}$.`,
  },
  {
    id: 'ch5-pr-06',
    chapterId: 'ch5',
    topicRef: '5.4 Gram-Schmidt',
    difficulty: 'İleri',
    prompt: String.raw`$\mathbb{R}^3$’te $\mathbf{v}_1 = (1, 0, 1)$, $\mathbf{v}_2 = (1, 1, 1)$, $\mathbf{v}_3 = (0, 1, 2)$ bazına Gram-Schmidt uygulayarak bir **ortogonal** baz bulunuz.`,
    steps: [
      '$\\mathbf{w}_1 = (1, 0, 1)$, $\\|\\mathbf{w}_1\\|^2 = 2$.',
      '$\\langle \\mathbf{v}_2, \\mathbf{w}_1 \\rangle = 2 \\implies \\mathbf{w}_2 = (1, 1, 1) - \\frac{2}{2}(1, 0, 1) = (0, 1, 0)$, $\\|\\mathbf{w}_2\\|^2 = 1$.',
      '$\\langle \\mathbf{v}_3, \\mathbf{w}_1 \\rangle = 2$ ve $\\langle \\mathbf{v}_3, \\mathbf{w}_2 \\rangle = 1$.',
      '$\\mathbf{w}_3 = (0, 1, 2) - \\frac{2}{2}(1, 0, 1) - \\frac{1}{1}(0, 1, 0) = (-1, 0, 1)$.',
      'Sağlama: $\\mathbf{w}_1 \\cdot \\mathbf{w}_2 = 0$, $\\mathbf{w}_1 \\cdot \\mathbf{w}_3 = 0$, $\\mathbf{w}_2 \\cdot \\mathbf{w}_3 = 0$.',
    ],
    answer: 'Ortogonal baz: $\\{(1, 0, 1),\\; (0, 1, 0),\\; (-1, 0, 1)\\}$.',
  },
];
