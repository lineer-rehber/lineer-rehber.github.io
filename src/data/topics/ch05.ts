import type { TopicContent } from '../../types/curriculum';

export const CH05_TOPICS: TopicContent[] = [
  {
    id: 'ch5-t1',
    chapterId: 'ch5',
    number: '5.1',
    title: 'İç Çarpım Aksiyomları ve Örnek Uzaylar',
    shortSummary: 'Genel iç çarpım tanımı ve ℝⁿ, Pₙ(ℝ) ile matris uzaylarında iç çarpım.',
    pdfPages: 'PDF s. 114–119',
    blocks: [
      {
        type: 'callout',
        kind: 'definition',
        title: 'Reel İç Çarpım ve İç Çarpım Uzayı',
        body: [
          '$V$ bir reel vektör uzayı olsun. Her $\\mathbf{x}, \\mathbf{y} \\in V$ çiftine bir reel sayı karşılık getiren $\\langle \\mathbf{x}, \\mathbf{y} \\rangle : V \\times V \\to \\mathbb{R}$ fonksiyonu aşağıdaki 4 aksiyomu sağlıyorsa $V$ üzerinde bir **iç çarpım**, $(V, \\langle \\cdot, \\cdot \\rangle)$ ikilisine ise **iç çarpım uzayı** denir:',
        ],
        latex: String.raw`\begin{aligned}
1.\ & \langle \mathbf{x}, \mathbf{y} \rangle = \langle \mathbf{y}, \mathbf{x} \rangle \quad \text{(simetri)} \\
2.\ & \langle \mathbf{x} + \mathbf{y}, \mathbf{z} \rangle = \langle \mathbf{x}, \mathbf{z} \rangle + \langle \mathbf{y}, \mathbf{z} \rangle \quad \text{(toplamsallık)} \\
3.\ & \langle c\mathbf{x}, \mathbf{y} \rangle = \langle \mathbf{x}, c\mathbf{y} \rangle = c\langle \mathbf{x}, \mathbf{y} \rangle \quad \text{(homojenlik, } c \in \mathbb{R}\text{)} \\
4.\ & \langle \mathbf{x}, \mathbf{x} \rangle \ge 0 \quad \text{ve} \quad \langle \mathbf{x}, \mathbf{x} \rangle = 0 \iff \mathbf{x} = \mathbf{0} \quad \text{(pozitif tanımlılık)}
\end{aligned}`,
      },
      {
        type: 'paragraph',
        text: 'Not: 2. ve 3. aksiyom birlikte **lineerlik** olarak birleştirilebilir: $\\langle \\alpha\\mathbf{x} + \\beta\\mathbf{y}, \\mathbf{z} \\rangle = \\alpha\\langle \\mathbf{x}, \\mathbf{z} \\rangle + \\beta\\langle \\mathbf{y}, \\mathbf{z} \\rangle$.',
      },
      {
        type: 'table',
        headers: ['Uzay', 'Standart İç Çarpım Tanımı'],
        rows: [
          ['$\\mathbb{R}^n$ (Öklid)', '$\\langle \\mathbf{x}, \\mathbf{y} \\rangle = x_1 y_1 + x_2 y_2 + \\cdots + x_n y_n$'],
          ['$P_n(\\mathbb{R})$ (İntegral)', '$\\langle p(x), q(x) \\rangle = \\int_0^1 p(x)q(x)\\,dx$ (veya genel $[a,b]$ aralığı)'],
          ['$M_{n\\times n}(\\mathbb{R})$ (Frobenius)', '$\\langle A, B \\rangle = \\sum_{i=1}^n \\sum_{j=1}^n a_{ij} b_{ij} = \\operatorname{iz}(B^T A)$'],
        ],
        caption: 'Not: $\\mathbb{R}^n$ üzerinde pozitif ağırlıklı iç çarpımlar da tanımlanabilir, ör. $\\langle \\mathbf{x}, \\mathbf{y} \\rangle = w_1 x_1 y_1 + w_2 x_2 y_2$ ($w_1, w_2 > 0$).',
      },
    ],
    workedExamples: [
      {
        id: 'ch5-t1-ex-01',
        title: 'Polinom Uzayında İntegral İç Çarpımı',
        problem: String.raw`$P_2(\mathbb{R})$ uzayında $\langle p, q \rangle = \int_0^1 p(x)q(x)\,dx$ iç çarpımına göre $p(x) = x^2 + 1$ ve $q(x) = 3x - 2$ polinomlarının iç çarpımını bulunuz.`,
        steps: [
          'Çarpım: $p(x)q(x) = (x^2 + 1)(3x - 2) = 3x^3 - 2x^2 + 3x - 2$.',
          'İntegral: $\\int_0^1 (3x^3 - 2x^2 + 3x - 2)\\,dx = \\left[\\frac{3}{4}x^4 - \\frac{2}{3}x^3 + \\frac{3}{2}x^2 - 2x\\right]_0^1$.',
          'Payda eşitleme (ortak payda $12$): $\\frac{9 - 8 + 18 - 24}{12} = -\\frac{5}{12}$.',
        ],
        finalAnswer: String.raw`$\langle p, q \rangle = -\frac{5}{12}$.`,
      },
      {
        id: 'ch5-t1-ex-02',
        title: 'Matris Uzayında İç Çarpım',
        problem: String.raw`$$A = \begin{bmatrix} 2 & -1 \\ 3 & 0 \end{bmatrix}, \quad B = \begin{bmatrix} 4 & 5 \\ -2 & 7 \end{bmatrix}$$ matrislerinin $M_{2\times 2}(\mathbb{R})$ standart iç çarpımını hesaplayınız.`,
        steps: [
          '$\\langle A, B \\rangle = a_{11}b_{11} + a_{12}b_{12} + a_{21}b_{21} + a_{22}b_{22}$.',
          '$= 2(4) + (-1)(5) + 3(-2) + 0(7) = 8 - 5 - 6 + 0 = -3$.',
        ],
        finalAnswer: '$\\langle A, B \\rangle = -3$.',
      },
    ],
    tryIt: [
      {
        id: 'ch5-t1-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$\mathbb{R}^2$ üzerinde $\langle (x_1, x_2), (y_1, y_2) \rangle = x_1 y_1 - 2 x_2 y_2$ biçiminde tanımlanan ifade bir iç çarpım mıdır?`,
        hint: 'Pozitif tanımlılık aksiyomunu ($\\langle \\mathbf{x}, \\mathbf{x} \\rangle \\ge 0$) test ediniz.',
        steps: [
          '$\\mathbf{x} = (0, 1)$ seçelim.',
          '$\\langle \\mathbf{x}, \\mathbf{x} \\rangle = 0^2 - 2(1)^2 = -2 < 0$.',
          '4. aksiyom (pozitif tanımlılık) bozulduğundan iç çarpım değildir.',
        ],
        answer: 'Hayır, iç çarpım değildir ($\\langle (0,1),(0,1)\\rangle = -2 < 0$).',
      },
    ],
  },
  {
    id: 'ch5-t2',
    chapterId: 'ch5',
    number: '5.2',
    title: 'Norm, Uzaklık, Cauchy-Schwarz ve Üçgen Eşitsizliği',
    shortSummary: 'Vektör uzunluğu, iki vektör arası uzaklık, açı ve temel eşitsizlikler.',
    pdfPages: 'PDF s. 119–124',
    blocks: [
      {
        type: 'callout',
        kind: 'definition',
        title: 'Genel Norm, Uzaklık ve Vektörler Arası Açı',
        body: [
          'Bir $(V, \\langle \\cdot, \\cdot \\rangle)$ iç çarpım uzayında her $\\mathbf{u}, \\mathbf{v} \\in V$ için:',
        ],
        latex: String.raw`\|\mathbf{u}\| = \sqrt{\langle \mathbf{u}, \mathbf{u} \rangle}, \qquad d(\mathbf{u}, \mathbf{v}) = \|\mathbf{u} - \mathbf{v}\|, \qquad \cos\theta = \frac{\langle \mathbf{u}, \mathbf{v} \rangle}{\|\mathbf{u}\|\,\|\mathbf{v}\|} \ (\mathbf{u},\mathbf{v}\ne \mathbf{0})`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Cauchy-Schwarz Eşitsizliği',
        body: [
          'Her iç çarpım uzayında, herhangi iki $\\mathbf{u}, \\mathbf{v}$ vektörü için:',
        ],
        latex: String.raw`|\langle \mathbf{u}, \mathbf{v} \rangle| \le \|\mathbf{u}\| \cdot \|\mathbf{v}\|`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Norm ve Uzaklık Özellikleri (Üçgen Eşitsizliği Dahil)',
        body: [
          '1. $\\|\\mathbf{u}\\| \\ge 0$ ve $\\|\\mathbf{u}\\| = 0 \\iff \\mathbf{u} = \\mathbf{0}$.',
          '2. $\\|c\\mathbf{u}\\| = |c|\\,\\|\\mathbf{u}\\|$.',
          '3. **Üçgen eşitsizliği:** $\\|\\mathbf{u} + \\mathbf{v}\\| \\le \\|\\mathbf{u}\\| + \\|\\mathbf{v}\\|$.',
          '4. **Uzaklık aksiyomları:** $d(\\mathbf{u},\\mathbf{v}) \\ge 0$; $d(\\mathbf{u},\\mathbf{v}) = 0 \\iff \\mathbf{u} = \\mathbf{v}$; simetri $d(\\mathbf{u},\\mathbf{v}) = d(\\mathbf{v},\\mathbf{u})$; $d(\\mathbf{u},\\mathbf{w}) \\le d(\\mathbf{u},\\mathbf{v}) + d(\\mathbf{v},\\mathbf{w})$.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch5-t2-ex-01',
        title: 'İki Vektör Arasındaki Uzaklık ve Açı',
        problem: String.raw`$\mathbb{R}^3$’te standart iç çarpımla $\mathbf{u} = (1, 1, 0)$ ve $\mathbf{v} = (1, 0, 1)$ vektörleri arasındaki uzaklığı ve $\theta$ açısını bulunuz.`,
        steps: [
          'Uzaklık: $\\mathbf{u} - \\mathbf{v} = (0, 1, -1) \\implies d(\\mathbf{u}, \\mathbf{v}) = \\sqrt{0^2 + 1^2 + (-1)^2} = \\sqrt{2}$.',
          'İç çarpım: $\\langle \\mathbf{u}, \\mathbf{v} \\rangle = 1(1) + 1(0) + 0(1) = 1$.',
          'Normlar: $\\|\\mathbf{u}\\| = \\sqrt{2}$ ve $\\|\\mathbf{v}\\| = \\sqrt{2}$.',
          '$\\cos\\theta = \\frac{1}{\\sqrt{2} \\cdot \\sqrt{2}} = \\frac{1}{2} \\implies \\theta = 60^\\circ$ ($\\frac{\\pi}{3}$ radyan).',
        ],
        finalAnswer: String.raw`$d(\mathbf{u}, \mathbf{v}) = \sqrt{2}$, $\theta = 60^\circ$ ($\pi/3$).`,
      },
    ],
    tryIt: [
      {
        id: 'ch5-t2-try-01',
        difficulty: 'Orta',
        prompt: String.raw`$M_{2\times 2}(\mathbb{R})$ uzayında standart iç çarpımla $K = \begin{bmatrix} 1 & -2 \\ 2 & 4 \end{bmatrix}$ matrisinin normunu ($\|K\|$) bulunuz.`,
        steps: [
          '$\\|K\\| = \\sqrt{\\langle K, K \\rangle} = \\sqrt{1^2 + (-2)^2 + 2^2 + 4^2} = \\sqrt{1 + 4 + 4 + 16} = \\sqrt{25} = 5$.',
        ],
        answer: '$\\|K\\| = 5$.',
      },
    ],
  },
  {
    id: 'ch5-t3',
    chapterId: 'ch5',
    number: '5.3',
    title: 'Ortogonallik, Pisagor Teoremi ve Ortonormal Baz',
    shortSummary: 'Dik vektörler, ortogonal/ortonormal kümeler, bağımsızlık ve koordinat kolaylığı.',
    pdfPages: 'PDF s. 124–127',
    blocks: [
      {
        type: 'callout',
        kind: 'definition',
        title: 'Ortogonal ve Ortonormal Kümeler',
        body: [
          '- $\\langle \\mathbf{u}, \\mathbf{v} \\rangle = 0$ ise $\\mathbf{u}$ ve $\\mathbf{v}$ vektörlerine **ortogonal (dik)** denir ($\\mathbf{u} \\perp \\mathbf{v}$).',
          '- Bir $S$ kümesindeki **her farklı çift** birbirine dikse $S$ bir **ortogonal kümedir**.',
          '- Ortogonal kümedeki her vektörün normu ayrıca $1$ ise ($\\|\\mathbf{v}_i\\| = 1$) $S$ bir **ortonormal kümedir**.',
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Genel Pisagor Teoremi ve Lineer Bağımsızlık',
        body: [
          '1. **Pisagor Teoremi:** $\\mathbf{u} \\perp \\mathbf{v}$ ise $\\|\\mathbf{u} + \\mathbf{v}\\|^2 = \\|\\mathbf{u}\\|^2 + \\|\\mathbf{v}\\|^2$.',
          '2. **Bağımsızlık Teoremi:** Sıfır vektörünü içermeyen her **ortogonal küme** mutlaka **lineer bağımsızdır**.',
          '3. **Ortogonal ve Ortonormal Koordinatlar:** $S = \\{\\mathbf{v}_1, \\dots, \\mathbf{v}_n\\}$ sıfırdan farklı bir **ortogonal baz** ise herhangi bir $\\mathbf{u} \\in V$ vektörünün açılımı denklem sistemi çözmeden doğrudan iç çarpımla bulunur:',
          'Özel olarak $S$ bir **ortonormal baz** ise ($\\|\\mathbf{v}_i\\| = 1$) paydalar $1$ olur ve $\\mathbf{u} = \\sum_{i=1}^n \\langle \\mathbf{u}, \\mathbf{v}_i \\rangle \\mathbf{v}_i$ biçimine sadeleşir.',
        ],
        latex: String.raw`\mathbf{u} = \sum_{i=1}^{n} \frac{\langle \mathbf{u}, \mathbf{v}_i \rangle}{\|\mathbf{v}_i\|^2}\,\mathbf{v}_i \qquad \text{(ortonormal bazda: } \mathbf{u} = \sum_{i=1}^{n} \langle \mathbf{u}, \mathbf{v}_i \rangle\,\mathbf{v}_i\text{)}`,
      },
    ],
    workedExamples: [
      {
        id: 'ch5-t3-ex-01',
        title: 'Ortonormal Bazda Koordinat Bulma',
        problem: String.raw`$S = \left\{\left(\frac{3}{5}, \frac{4}{5}\right),\; \left(-\frac{4}{5}, \frac{3}{5}\right)\right\}$ ortonormal bazına göre $\mathbf{v} = (5, 0)$ vektörünün koordinatlarını bulunuz.`,
        steps: [
          '$c_1 = \\langle \\mathbf{v}, \\mathbf{u}_1 \\rangle = 5\\left(\\frac{3}{5}\\right) + 0\\left(\\frac{4}{5}\\right) = 3$.',
          '$c_2 = \\langle \\mathbf{v}, \\mathbf{u}_2 \\rangle = 5\\left(-\\frac{4}{5}\\right) + 0\\left(\\frac{3}{5}\\right) = -4$.',
          'Sağlama: $3\\left(\\frac{3}{5}, \\frac{4}{5}\\right) - 4\\left(-\\frac{4}{5}, \\frac{3}{5}\\right) = \\left(\\frac{25}{5}, \\frac{0}{5}\\right) = (5, 0)$.',
        ],
        finalAnswer: String.raw`$[\mathbf{v}]_S = (3, -4)$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch5-t3-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$\mathbf{a} = (2, -1, 3)$ ve $\mathbf{b} = (1, k, -1)$ vektörlerinin birbirine dik (ortogonal) olması için $k$ kaç olmalıdır?`,
        steps: [
          '$\\langle \\mathbf{a}, \\mathbf{b} \\rangle = 2(1) + (-1)(k) + 3(-1) = 2 - k - 3 = -k - 1 = 0$.',
          '$k = -1$.',
        ],
        answer: '$k = -1$.',
      },
    ],
  },
  {
    id: 'ch5-t4',
    chapterId: 'ch5',
    number: '5.4',
    title: 'Gram-Schmidt Süreci',
    shortSummary: 'Herhangi bir tabandan sistematik olarak ortogonal ve ortonormal taban üretme.',
    pdfPages: 'PDF s. 127–132',
    blocks: [
      {
        type: 'paragraph',
        text: 'Her sonlu boyutlu iç çarpım uzayının bir **ortonormal bazının** var olduğu **Gram-Schmidt dikleştirme yöntemi** ile kanıtlanır ve adım adım inşa edilir.',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Gram-Schmidt Algoritması',
        body: [
          '$\\{\\mathbf{v}_1, \\mathbf{v}_2, \\dots, \\mathbf{v}_n\\}$ bir baz (veya lineer bağımsız küme) olsun. Önce **ortogonal** $\\{\\mathbf{w}_1, \\dots, \\mathbf{w}_n\\}$ vektörleri üretilir:',
          'İki eşdeğer uygulama sırası vardır: (a) **Önce tüm $\\mathbf{w}_k$ ortogonal vektörlerini üretip en sonda normalize etmek** (köklü sayılarla ara adımlarda uğraşmamak için el ile çözümde önerilir), (b) **Her adımda normalize edip** ($\\mathbf{u}_j = \\mathbf{w}_j / \\|\\mathbf{w}_j\\|$) bir sonraki adımda $\\mathbf{v}_k - \\sum_{j=1}^{k-1} \\langle \\mathbf{v}_k, \\mathbf{u}_j \\rangle \\mathbf{u}_j$ formülünü kullanmak. Her adımda $\\operatorname{span}\\{\\mathbf{w}_1,\\dots,\\mathbf{w}_k\\} = \\operatorname{span}\\{\\mathbf{v}_1,\\dots,\\mathbf{v}_k\\}$ korunur.',
        ],
        latex: String.raw`\begin{aligned}
\mathbf{w}_1 &= \mathbf{v}_1 \\
\mathbf{w}_2 &= \mathbf{v}_2 - \frac{\langle \mathbf{v}_2, \mathbf{w}_1 \rangle}{\|\mathbf{w}_1\|^2}\mathbf{w}_1 \\
\mathbf{w}_k &= \mathbf{v}_k - \sum_{j=1}^{k-1} \frac{\langle \mathbf{v}_k, \mathbf{w}_j \rangle}{\|\mathbf{w}_j\|^2}\mathbf{w}_j \\
\mathbf{u}_k &= \frac{\mathbf{w}_k}{\|\mathbf{w}_k\|} \qquad (k = 1, \dots, n)
\end{aligned}`,
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Kaynak PDF Notu (s. 132)',
        body: [
          'Kaynak PDF 132. sayfada $\\mathbb{R}^4$ üzerindeki Gram-Schmidt örneğinin ortogonal vektörlerini ($\\mathbf{u}_1, \\dots, \\mathbf{u}_4$), normlarını ve normalize edilmiş $\\mathbf{w}_1, \\dots, \\mathbf{w}_4$ vektörlerini tamamlar; ancak bölüm özeti ve bölüm sonu alıştırma soruları içermez. Bu rehberde bölüm sonu pratik soruları ve genel tekrar testi soruları bağımsız olarak eklenmiştir.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch5-t4-ex-01',
        title: 'ℝ³’te Gram-Schmidt ile Ortonormal Baz Oluşturma',
        problem: String.raw`$\mathbf{v}_1 = (1, 1, 0)$ ve $\mathbf{v}_2 = (1, 0, 1)$ vektörlerinin gerdiği alt uzay için Gram-Schmidt yöntemiyle bir ortonormal baz bulunuz.`,
        steps: [
          '1. ortogonal vektör: $\\mathbf{w}_1 = \\mathbf{v}_1 = (1, 1, 0)$. $\\|\\mathbf{w}_1\\|^2 = 1^2 + 1^2 + 0^2 = 2$.',
          'İç çarpım: $\\langle \\mathbf{v}_2, \\mathbf{w}_1 \\rangle = 1(1) + 0(1) + 1(0) = 1$.',
          '2. ortogonal vektör: $\\mathbf{w}_2 = (1, 0, 1) - \\frac{1}{2}(1, 1, 0) = \\left(\\frac{1}{2}, -\\frac{1}{2}, 1\\right)$.',
          'Diklik kontrolü: $\\langle \\mathbf{w}_1, \\mathbf{w}_2 \\rangle = \\frac{1}{2} - \\frac{1}{2} + 0 = 0$.',
          'Normalleştirme: $\\|\\mathbf{w}_1\\| = \\sqrt{2} \\implies \\mathbf{u}_1 = \\frac{1}{\\sqrt{2}}(1, 1, 0)$.',
          '$\\|\\mathbf{w}_2\\| = \\sqrt{\\frac{1}{4} + \\frac{1}{4} + 1} = \\sqrt{\\frac{3}{2}} \\implies \\mathbf{u}_2 = \\frac{1}{\\sqrt{6}}(1, -1, 2)$.',
        ],
        finalAnswer: String.raw`$\mathbf{u}_1 = \frac{1}{\sqrt{2}}(1, 1, 0)$, $\mathbf{u}_2 = \frac{1}{\sqrt{6}}(1, -1, 2)$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch5-t4-try-01',
        difficulty: 'Orta',
        prompt: String.raw`$\mathbf{v}_1 = (3, 4)$ ve $\mathbf{v}_2 = (1, 0)$ vektörlerine Gram-Schmidt yöntemini uygulayarak $\mathbb{R}^2$ için bir ortonormal baz bulunuz.`,
        steps: [
          '$\\mathbf{w}_1 = (3, 4)$, $\\|\\mathbf{w}_1\\|^2 = 25$.',
          '$\\langle \\mathbf{v}_2, \\mathbf{w}_1 \\rangle = 3 \\implies \\mathbf{w}_2 = (1, 0) - \\frac{3}{25}(3, 4) = \\left(\\frac{16}{25}, -\\frac{12}{25}\\right) = \\frac{4}{25}(4, -3)$.',
          'Normalleştirme: $\\mathbf{u}_1 = \\left(\\frac{3}{5}, \\frac{4}{5}\\right)$, $\\mathbf{u}_2 = \\left(\\frac{4}{5}, -\\frac{3}{5}\\right)$.',
        ],
        answer: String.raw`$\mathbf{u}_1 = \left(\frac{3}{5}, \frac{4}{5}\right)$, $\mathbf{u}_2 = \left(\frac{4}{5}, -\frac{3}{5}\right)$.`,
      },
    ],
  },
];
