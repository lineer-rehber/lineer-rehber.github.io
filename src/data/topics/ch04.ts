import type { TopicContent } from '../../types/curriculum';

export const CH04_TOPICS: TopicContent[] = [
  {
    id: 'ch4-t1',
    chapterId: 'ch4',
    number: '4.1',
    title: 'Vektör Uzayı Tanımı ve 10 Aksiyom',
    shortSummary: 'Soyut vektör uzayı şartları ve ℝⁿ, polinom, matris ile fonksiyon uzayı örnekleri.',
    pdfPages: 'PDF s. 94–98',
    blocks: [
      {
        type: 'paragraph',
        text: 'Lineer cebirde “vektör” yalnızca ok veya sayı ikilisi demek değildir. Aşağıdaki 10 aksiyomu sağlayan herhangi bir nesne kümesi (**polinomlar, matrisler, sürekli fonksiyonlar** vb.) bir **vektör uzayı** oluşturur.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Reel Vektör Uzayının 10 Aksiyomu',
        body: [
          'Boş olmayan bir $V$ kümesi üzerinde toplama ($\\mathbf{u} + \\mathbf{v}$) ve reel skalerle çarpma ($\\lambda \\mathbf{u}$) işlemleri tanımlı olsun. Her $\\mathbf{u}, \\mathbf{v}, \\mathbf{w} \\in V$ ve $\\lambda, \\mu \\in \\mathbb{R}$ için (kaynak PDF’te 4. aksiyom $\\mathbf{x}$ harfiyle $\\mathbf{x} + \\mathbf{0} = \\mathbf{0} + \\mathbf{x} = \\mathbf{x}$ olarak yazılmıştır):',
        ],
        latex: String.raw`\begin{aligned}
1.\ & \mathbf{u} + \mathbf{v} \in V \quad \text{(toplamaya göre kapalılık)} \\
2.\ & \mathbf{u} + \mathbf{v} = \mathbf{v} + \mathbf{u} \quad \text{(değişme)} \\
3.\ & \mathbf{u} + (\mathbf{v} + \mathbf{w}) = (\mathbf{u} + \mathbf{v}) + \mathbf{w} \quad \text{(birleşme)} \\
4.\ & \exists\,\mathbf{0} \in V:\ \mathbf{u} + \mathbf{0} = \mathbf{0} + \mathbf{u} = \mathbf{u} \quad \text{(sıfır vektörü)} \\
5.\ & \forall\,\mathbf{u} \in V,\ \exists\,(-\mathbf{u}) \in V:\ \mathbf{u} + (-\mathbf{u}) = (-\mathbf{u}) + \mathbf{u} = \mathbf{0} \\
6.\ & \lambda\mathbf{u} \in V \quad \text{(skaler çarpmaya göre kapalılık)} \\
7.\ & \lambda(\mathbf{u} + \mathbf{v}) = \lambda\mathbf{u} + \lambda\mathbf{v} \quad \text{(soldan dağılma)} \\
8.\ & (\lambda + \mu)\mathbf{u} = \lambda\mathbf{u} + \mu\mathbf{u} \quad \text{(sağdan dağılma)} \\
9.\ & \lambda(\mu\mathbf{u}) = (\lambda\mu)\mathbf{u} \quad \text{(skaler birleşme)} \\
10.\ & 1 \cdot \mathbf{u} = \mathbf{u} \quad \text{(birim skaler)}
\end{aligned}`,
      },
      {
        type: 'callout',
        kind: 'property',
        title: 'Standart Vektör Uzayı Örnekleri',
        body: [
          '- **Sıfır vektör uzayı:** $V = \\{\\mathbf{0}\\}$.',
          '- **$\\mathbb{R}^n$:** $n$-boyutlu reel sayı dizileri uzayı.',
          '- **$P_n(\\mathbb{R})$:** Derecesi en fazla $n$ olan reel katsayılı polinomlar uzayı (ve tüm polinomlar uzayı $P$).',
          '- **$M_{m\\times n}(\\mathbb{R})$:** $m \\times n$ tipinde reel matrisler uzayı.',
          '- **$C(\\mathbb{R})$ / $F(-\\infty, \\infty)$:** Sürekli / tüm reel değerli fonksiyonlar uzayı.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch4-t1-ex-01',
        title: 'Alışılmadık İşlemli Bir Kümenin Vektör Uzayı Kontrolü',
        problem: String.raw`Pozitif reel sayılar kümesi $V = \mathbb{R}^+$ üzerinde toplama ve skaler çarpma $x \oplus y = xy$ ve $\lambda \odot x = x^\lambda$ olarak tanımlansın. Sıfır vektörünü ve $-x$ negatifini bulup $V$’nin vektör uzayı olup olmadığını kontrol ediniz.`,
        steps: [
          'Kapalılık: $x, y > 0 \\Rightarrow xy > 0$ ve $x^\\lambda > 0$ (sağlanır).',
          'Sıfır vektörü ($e$): $x \\oplus e = x \\Rightarrow xe = x \\Rightarrow e = 1 \\in \\mathbb{R}^+$.',
          'Negatif ($-x$): $x \\oplus y = e \\Rightarrow xy = 1 \\Rightarrow y = \\frac{1}{x} \\in \\mathbb{R}^+$.',
          'Dağılma: $\\lambda \\odot (x \\oplus y) = (xy)^\\lambda = x^\\lambda y^\\lambda = (\\lambda \\odot x) \\oplus (\\lambda \\odot y)$ ve $1 \\odot x = x^1 = x$.',
          'Diğer aksiyomlar (değişme, birleşme, $(\\lambda+\\mu)\\odot x = x^{\\lambda+\\mu} = x^\\lambda x^\\mu$, $\\lambda\\odot(\\mu\\odot x)=x^{\\lambda\\mu}$) da sağlanır.',
        ],
        finalAnswer: 'Evet, vektör uzayıdır. Sıfır vektörü $1$, $x$’in negatifi $1/x$’tir.',
      },
    ],
    tryIt: [
      {
        id: 'ch4-t1-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$\mathbb{R}^2$ üzerinde $(x_1, y_1) \oplus (x_2, y_2) = (x_1 + x_2, y_1 + y_2)$ ve $\lambda \odot (x, y) = (\lambda x, y)$ tanımlanırsa bu yapı bir vektör uzayı mıdır?`,
        hint: '8. aksiyomu ($(\\lambda + \\mu)\\odot \\mathbf{u} = \\lambda\\odot\\mathbf{u} \\oplus \\mu\\odot\\mathbf{u}$) test ediniz.',
        steps: [
          '$\\mathbf{u} = (1, 1)$, $\\lambda = 1$, $\\mu = 1$ alalım.',
          'Sol taraf: $(1 + 1) \\odot (1, 1) = 2 \\odot (1, 1) = (2, 1)$.',
          'Sağ taraf: $(1 \\odot (1, 1)) \\oplus (1 \\odot (1, 1)) = (1, 1) \\oplus (1, 1) = (2, 2)$.',
          '$(2, 1) \\ne (2, 2)$ olduğundan 8. aksiyom bozulur.',
        ],
        answer: 'Hayır, vektör uzayı değildir (sağdan dağılma aksiyomu sağlanmaz).',
      },
    ],
  },
  {
    id: 'ch4-t2',
    chapterId: 'ch4',
    number: '4.2',
    title: 'Alt Vektör Uzayı',
    shortSummary: 'Alt uzay testi: boş olmama, toplama ve skaler çarpıma göre kapalılık.',
    pdfPages: 'PDF s. 98–100',
    blocks: [
      {
        type: 'paragraph',
        text: 'Bir vektör uzayının alt kümesinin yine vektör uzayı olup olmadığını görmek için 10 aksiyomun tamamını tek tek kontrol etmeye gerek yoktur; yalnızca üç kısa şart yeterlidir.',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Alt Vektör Uzayı Testi',
        body: [
          '$V$ bir vektör uzayı ve $W \\subseteq V$ olsun. $W$’nin $V$’nin bir **alt vektör uzayı** olması için gerek ve yeter şart:',
          '1. $W \\ne \\varnothing$ (pratikte en hızlı kontrol: **$\\mathbf{0} \\in W$** mi?)',
          '2. Her $\\mathbf{x}, \\mathbf{y} \\in W$ için $\\mathbf{x} + \\mathbf{y} \\in W$ (toplamaya göre kapalılık).',
          '3. Her $\\mathbf{x} \\in W$ ve $\\lambda \\in \\mathbb{R}$ için $\\lambda \\mathbf{x} \\in W$ (skaler çarpmaya göre kapalılık).',
        ],
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Hızlı Eleme İpucu',
        body: [
          'Bir alt küme **sıfır vektörünü ($\\mathbf{0}$) içermiyorsa** (örneğin orijinden geçmeyen $y = 2x + 1$ doğrusu), hiç işlem yapmadan alt uzay **değildir** diyebilirsiniz.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch4-t2-ex-01',
        title: 'Alt Uzay Kontrolü: ℝ³ İçinde Bir Düzlem',
        problem: String.raw`$W = \{(x, y, z) \in \mathbb{R}^3 \mid 2x - y + 3z = 0\}$ kümesinin $\mathbb{R}^3$’ün bir alt uzayı olup olmadığını gösteriniz.`,
        steps: [
          'Sıfır vektörü: $2(0) - 0 + 3(0) = 0 \\implies (0,0,0) \\in W$ ($W \\ne \\varnothing$).',
          'Toplama: $\\mathbf{u}=(x_1,y_1,z_1), \\mathbf{v}=(x_2,y_2,z_2) \\in W$ için $2(x_1+x_2)-(y_1+y_2)+3(z_1+z_2) = (2x_1-y_1+3z_1)+(2x_2-y_2+3z_2) = 0 + 0 = 0 \\implies \\mathbf{u}+\\mathbf{v} \\in W$.',
          'Skaler çarpım: $\\lambda \\in \\mathbb{R}$ için $2(\\lambda x_1)-(\\lambda y_1)+3(\\lambda z_1) = \\lambda(0) = 0 \\implies \\lambda\\mathbf{u} \\in W$.',
        ],
        finalAnswer: 'Evet, $W$ bir alt vektör uzayıdır (orijinden geçen düzlem).',
      },
    ],
    tryIt: [
      {
        id: 'ch4-t2-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$S = \{(x, y) \in \mathbb{R}^2 \mid x \ge 0,\; y \ge 0\}$ (1. bölge) kümesi $\mathbb{R}^2$’nin bir alt uzayı mıdır?`,
        steps: [
          '$(0,0) \\in S$ ve toplamaya göre kapalıdır.',
          'Ancak $(1, 2) \\in S$ ve $\\lambda = -1$ için $(-1)(1, 2) = (-1, -2) \\notin S$.',
        ],
        answer: 'Hayır, skaler çarpmaya göre kapalı olmadığı için alt uzay değildir.',
      },
    ],
  },
  {
    id: 'ch4-t3',
    chapterId: 'ch4',
    number: '4.3',
    title: 'Lineer Kombinasyon ve Germe (Span)',
    shortSummary: 'Vektörlerin doğrusal bileşimi ve bir kümenin gerdiği alt uzayı belirleme.',
    pdfPages: 'PDF s. 100–102',
    blocks: [
      {
        type: 'callout',
        kind: 'definition',
        title: 'Lineer Kombinasyon ve Germe (Span)',
        body: [
          '$S = \\{\\mathbf{w}_1, \\mathbf{w}_2, \\dots, \\mathbf{w}_k\\} \\subseteq V$ olsun. $c_1, \\dots, c_k \\in \\mathbb{R}$ skalerleriyle oluşan $c_1\\mathbf{w}_1 + c_2\\mathbf{w}_2 + \\cdots + c_k\\mathbf{w}_k$ ifadesine bu vektörlerin **lineer kombinasyonu** denir.',
          'Mümkün olan **tüm** lineer kombinasyonların kümesine $S$’nin **germesi (span)** denir ve $\\operatorname{span}(S)$ ile gösterilir. $\\operatorname{span}(S)$ her zaman $V$’nin bir **alt vektör uzayıdır**.',
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Eşdeğer Germeler',
        body: [
          '$S_1$ ve $S_2$, $V$ uzayının boş olmayan alt kümeleri olsun. $S_1$’deki her vektör $S_2$’dekilerin lineer kombinasyonu ve $S_2$’deki her vektör $S_1$’dekilerin lineer kombinasyonu ise $\\operatorname{span}(S_1) = \\operatorname{span}(S_2)$ olur.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch4-t3-ex-01',
        title: 'Vektörün Lineer Kombinasyon Olarak Yazılması',
        problem: String.raw`$\mathbf{v} = (5, 3)$ vektörünün $\mathbf{u}_1 = (1, 2)$ ve $\mathbf{u}_2 = (2, -1)$ vektörlerinin bir lineer kombinasyonu olup olmadığını bulunuz.`,
        steps: [
          '$c_1(1, 2) + c_2(2, -1) = (5, 3)$ denklemini kurarız: $c_1 + 2c_2 = 5$ ve $2c_1 - c_2 = 3$.',
          '2. denklemi $2$ ile çarpıp 1. ile toplarsak: $5c_1 = 11 \\Rightarrow c_1 = \\frac{11}{5}$.',
          'Yerine koyarsak: $c_2 = 2c_1 - 3 = \\frac{22}{5} - \\frac{15}{5} = \\frac{7}{5}$.',
        ],
        finalAnswer: String.raw`Evet; $\mathbf{v} = \frac{11}{5}\mathbf{u}_1 + \frac{7}{5}\mathbf{u}_2$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch4-t3-try-01',
        difficulty: 'Orta',
        prompt: String.raw`$S = \{(1, 2), (2, 4)\}$ kümesi $\mathbb{R}^2$ uzayını gerer mi? Germiyorsa $\operatorname{span}(S)$ geometrik olarak nedir?`,
        steps: [
          '$(2, 4) = 2(1, 2)$ olduğundan ikinci vektör birincinin katıdır.',
          '$c_1(1, 2) + c_2(2, 4) = (c_1 + 2c_2)(1, 2) = t(1, 2)$.',
        ],
        answer: 'Hayır, $\\mathbb{R}^2$’yi germez; $\\operatorname{span}(S)$ orijinden geçen $y = 2x$ doğrusudur.',
      },
    ],
  },
  {
    id: 'ch4-t4',
    chapterId: 'ch4',
    number: '4.4',
    title: 'Lineer Bağımsızlık, Rank ve Wronskiyen',
    shortSummary: 'Bağımlılık/bağımsızlık testi, matris rankı ve fonksiyonlar için Wronskiyen determinantı.',
    pdfPages: 'PDF s. 102–110',
    blocks: [
      {
        type: 'callout',
        kind: 'definition',
        title: 'Lineer Bağımsızlık ve Bağımlılık',
        body: [
          '$S = \\{\\mathbf{v}_1, \\mathbf{v}_2, \\dots, \\mathbf{v}_k\\} \\subseteq V$ olsun.',
          '$$c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{0}$$ denklemini sağlayan **tek** çözüm $c_1 = c_2 = \\cdots = c_k = 0$ ise $S$ **lineer bağımsızdır**. En az bir $c_i \\ne 0$ ile sağlanıyorsa $S$ **lineer bağımlıdır**.',
        ],
      },
      {
        type: 'callout',
        kind: 'property',
        title: 'Geometrik Yorum ve Pratik Test',
        body: [
          '- Sıfır vektörünü içeren her küme lineer **bağımlıdır**.',
          '- $\\mathbb{R}^2$’de iki vektör aynı doğru üzerindeyse bağımlı, değilse bağımsızdır.',
          '- $\\mathbb{R}^3$’te üç vektör aynı düzlem üzerindeyse (düzlemsel) bağımlı, değilse bağımsızdır.',
          '- $n$ adet $\\mathbb{R}^n$ vektörü sütun yapılıp $A$ matrisi oluşturulduğunda: **$\\det(A) \\ne 0 \\iff$ lineer bağımsızdır**.',
        ],
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Matrisin Rankı',
        body: [
          'Bir $A$ matrisindeki lineer bağımsız satırların (veya sütunların) sayısına $A$’nın **rankı** denir ve $\\operatorname{rank}(A)$ ile gösterilir. Satırca eşolon forma indirgendikten sonra **sıfır olmayan satır sayısına** eşittir.',
        ],
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Wronskiyen Determinantı (Fonksiyonlar İçin)',
        body: [
          '$f_1(x), f_2(x), \\dots, f_n(x)$ fonksiyonları $(n-1)$ kez sürekli türevlenebilir olsun. Wronskiyen determinantı:',
        ],
        latex: String.raw`W(x) = \begin{vmatrix} f_1(x) & f_2(x) & \cdots & f_n(x) \\ f_1'(x) & f_2'(x) & \cdots & f_n'(x) \\ \vdots & \vdots & \ddots & \vdots \\ f_1^{(n-1)}(x) & f_2^{(n-1)}(x) & \cdots & f_n^{(n-1)}(x) \end{vmatrix}`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Wronskiyen Testi',
        body: [
          'Wronskiyen determinantı özdeş olarak sıfır değilse — yani **en az bir $x_0 \\in \\mathbb{R}$ noktasında $W(x_0) \\ne 0$ ise** — fonksiyonlar $C^{(n-1)}(\\mathbb{R})$ uzayında **lineer bağımsızdır**.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch4-t4-ex-01',
        title: 'Matrisin Rankını Bulma',
        problem: String.raw`$$A = \begin{bmatrix} 1 & 2 & -1 \\ 2 & 4 & -2 \\ 0 & 1 & 3 \end{bmatrix}$$ matrisinin rankını bulunuz.`,
        steps: [
          '$-2R_1 + R_2 \\to R_2$: $\\begin{bmatrix} 1 & 2 & -1 \\\\ 0 & 0 & 0 \\\\ 0 & 1 & 3 \\end{bmatrix}$.',
          '$R_2 \\leftrightarrow R_3$: $\\begin{bmatrix} 1 & 2 & -1 \\\\ 0 & 1 & 3 \\\\ 0 & 0 & 0 \\end{bmatrix}$.',
          'Eşolon formda $2$ adet sıfır olmayan satır bulunduğundan $\\operatorname{rank}(A) = 2$.',
        ],
        finalAnswer: '$\\operatorname{rank}(A) = 2$.',
      },
      {
        id: 'ch4-t4-ex-02',
        title: 'Wronskiyen ile Fonksiyonların Bağımsızlığı',
        problem: '$f_1(x) = e^{x}$, $f_2(x) = e^{2x}$ fonksiyonlarının lineer bağımsız olduğunu gösteriniz.',
        steps: [
          'Türevler: $f_1\'(x) = e^x$, $f_2\'(x) = 2e^{2x}$.',
          '$W(x) = \\begin{vmatrix} e^x & e^{2x} \\\\ e^x & 2e^{2x} \\end{vmatrix} = 2e^{3x} - e^{3x} = e^{3x}$.',
          'Her $x \\in \\mathbb{R}$ için $e^{3x} > 0 \\ne 0$ olduğundan (ör. $W(0) = 1 \\ne 0$) fonksiyonlar lineer bağımsızdır.',
        ],
        finalAnswer: '$W(x) = e^{3x} \\ne 0$ olduğu için lineer bağımsızdır.',
      },
    ],
    tryIt: [
      {
        id: 'ch4-t4-try-01',
        difficulty: 'Orta',
        prompt: String.raw`$\mathbf{v}_1 = (1, 0, 2)$, $\mathbf{v}_2 = (2, 1, 3)$, $\mathbf{v}_3 = (0, 1, k)$ vektörlerinin $\mathbb{R}^3$’te **lineer bağımlı** olması için $k$ kaç olmalıdır?`,
        hint: 'Vektörlerden kurulan matrisin determinantını $0$’a eşitleyiniz.',
        steps: [
          '$\\det\\begin{bmatrix} 1 & 2 & 0 \\\\ 0 & 1 & 1 \\\\ 2 & 3 & k \\end{bmatrix} = 0$.',
          '1. satır açılımı: $1(k - 3) - 2(0 - 2) = k - 3 + 4 = k + 1 = 0$.',
          '$k = -1$.',
        ],
        answer: '$k = -1$.',
      },
    ],
  },
  {
    id: 'ch4-t5',
    chapterId: 'ch4',
    number: '4.5',
    title: 'Bir Vektör Uzayının Bazı ve Koordinatlar',
    shortSummary: 'Germe + lineer bağımsızlık koşulları ve koordinat temsilinin tekliği.',
    pdfPages: 'PDF s. 110–111',
    blocks: [
      {
        type: 'callout',
        kind: 'definition',
        title: 'Baz (Taban)',
        body: [
          '$V$ bir vektör uzayı ve $S = \\{\\mathbf{v}_1, \\dots, \\mathbf{v}_n\\} \\subseteq V$ sonlu bir küme olsun. $S$ kümesi:',
          '1. **$V$ uzayını geriyorsa** ($\\operatorname{span}(S) = V$), **ve**',
          '2. **Lineer bağımsızsa**',
          '$S$ kümesine $V$ vektör uzayının bir **bazı (tabanı)** denir.',
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Koordinat Temsilinin Tekliği',
        body: [
          '$S = \\{\\mathbf{v}_1, \\dots, \\mathbf{v}_n\\}$ kümesi $V$’nin bir bazı ise her $\\mathbf{v} \\in V$ vektörü:',
          '$$\\mathbf{v} = c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_n\\mathbf{v}_n$$',
          'olarak **tek bir şekilde** yazılır. $(c_1, c_2, \\dots, c_n)$ vektörüne $\\mathbf{v}$’nin $S$ bazına göre **koordinat vektörü** denir ve $[\\mathbf{v}]_S$ ile gösterilir.',
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Baz Büyüklüğünün Değişmezliği',
        body: [
          'Sonlu boyutlu bir vektör uzayındaki **bütün bazlar aynı sayıda vektör içerir**.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch4-t5-ex-01',
        title: 'Verilen Baza Göre Koordinat Vektörü Bulma',
        problem: String.raw`$S = \{(1, 1), (1, -1)\}$ bazına göre $\mathbf{v} = (6, 2)$ vektörünün koordinat vektörü $[\mathbf{v}]_S$’yi bulunuz.`,
        steps: [
          '$c_1(1, 1) + c_2(1, -1) = (6, 2)$ denklemini kurarız.',
          '$c_1 + c_2 = 6$ ve $c_1 - c_2 = 2$.',
          'Taraf tarafa toplarsak $2c_1 = 8 \\Rightarrow c_1 = 4$; çıkarırsak $2c_2 = 4 \\Rightarrow c_2 = 2$.',
        ],
        finalAnswer: String.raw`$[\mathbf{v}]_S = (4, 2)$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch4-t5-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$P_1(\mathbb{R})$ uzayında $S = \{1 + x,\; 1 - x\}$ bazına göre $p(x) = 5 - x$ polinomunun koordinat vektörünü bulunuz.`,
        steps: [
          '$c_1(1 + x) + c_2(1 - x) = (c_1 + c_2) + (c_1 - c_2)x = 5 - x$.',
          '$c_1 + c_2 = 5$ ve $c_1 - c_2 = -1$.',
          'Toplarsak $2c_1 = 4 \\Rightarrow c_1 = 2$; yerine koyarsak $c_2 = 3$.',
        ],
        answer: String.raw`$[p(x)]_S = (2, 3)$.`,
      },
    ],
  },
  {
    id: 'ch4-t6',
    chapterId: 'ch4',
    number: '4.6',
    title: 'Boyut ve Çözüm Uzayı Boyutu',
    shortSummary: 'Sonlu boyutlu uzayların boyutu, alt uzay ilişkisi ve homojen sistem çözüm uzayı.',
    pdfPages: 'PDF s. 111–113',
    blocks: [
      {
        type: 'callout',
        kind: 'definition',
        title: 'Boyut (dim)',
        body: [
          'Sonlu boyutlu bir $V$ vektör uzayının herhangi bir bazındaki vektör sayısına $V$’nin **boyutu** denir ve $\\dim(V)$ (veya $\\operatorname{boy}(V)$) ile gösterilir. Sıfır uzayının boyutu $\\dim(\\{\\mathbf{0}\\}) = 0$ olarak tanımlanır.',
        ],
      },
      {
        type: 'table',
        headers: ['Vektör Uzayı', 'Standart Baz', 'Boyut'],
        rows: [
          ['$\\mathbb{R}^n$', '$\\{\\mathbf{e}_1, \\mathbf{e}_2, \\dots, \\mathbf{e}_n\\}$', '$n$'],
          ['$P_n(\\mathbb{R})$', '$\\{1, x, x^2, \\dots, x^n\\}$', '$n + 1$'],
          ['$M_{m\\times n}(\\mathbb{R})$', 'Tek girişi $1$, diğerleri $0$ olan $mn$ matris', '$m \\cdot n$'],
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Alt Uzay Boyut Teoremi ve Çözüm Uzayı Boyutu',
        body: [
          '- $W$, sonlu boyutlu $V$’nin bir alt uzayı ise **$\\dim(W) \\le \\dim(V)$**. Ayrıca $\\dim(W) = \\dim(V) \\iff W = V$.',
          '- $m \\times n$ tipinde bir $A$ matrisinin $A\\mathbf{x} = \\mathbf{0}$ homojen sisteminin çözüm uzayının boyutu (**serbest değişken sayısı**):',
        ],
        latex: String.raw`\dim(\text{Çözüm Uzayı}) = n - \operatorname{rank}(A)`,
      },
    ],
    workedExamples: [
      {
        id: 'ch4-t6-ex-01',
        title: 'Homojen Sistemin Çözüm Uzayına Baz ve Boyut',
        problem: String.raw`$$\begin{cases} x_1 + x_2 - x_3 + 2x_4 = 0 \\ 2x_1 + 2x_2 - x_3 + 5x_4 = 0 \end{cases}$$ homojen sisteminin çözüm uzayının bir bazını ve boyutunu bulunuz.`,
        steps: [
          '$-2R_1 + R_2 \\to R_2$: $\\begin{bmatrix} 1 & 1 & -1 & 2 \\\\ 0 & 0 & 1 & 1 \\end{bmatrix}$.',
          '$R_2 + R_1 \\to R_1$: $\\begin{bmatrix} 1 & 1 & 0 & 3 \\\\ 0 & 0 & 1 & 1 \\end{bmatrix}$.',
          'Pivot sayısı $\\operatorname{rank}(A) = 2$, bilinmeyen sayısı $n = 4$ olduğundan boyut $4 - 2 = 2$’dir.',
          'Serbest değişkenler $x_2 = s$, $x_4 = t$: $x_1 = -s - 3t$, $x_3 = -t$.',
          'Vektör formu: $s(-1, 1, 0, 0) + t(-3, 0, -1, 1)$.',
        ],
        finalAnswer: String.raw`Baz: $\{(-1, 1, 0, 0),\; (-3, 0, -1, 1)\}$, boyut: $2$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch4-t6-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$M_{2\times 3}(\mathbb{R})$ uzayında ve $P_4(\mathbb{R})$ uzayında boyutlar kaçar tanedir? Toplamlarını bulunuz.`,
        steps: [
          '$\\dim(M_{2\\times 3}(\\mathbb{R})) = 2 \\cdot 3 = 6$.',
          '$\\dim(P_4(\\mathbb{R})) = 4 + 1 = 5$.',
          'Toplam: $6 + 5 = 11$.',
        ],
        answer: '$\\dim(M_{2\\times 3}) = 6$, $\\dim(P_4) = 5$; toplamları $11$.',
      },
    ],
  },
];
