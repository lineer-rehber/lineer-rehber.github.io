import type { TopicContent } from '../../types/curriculum';

export const CH06_TOPICS: TopicContent[] = [
  {
    id: 'ch6-t1',
    chapterId: 'ch6',
    number: '6.1',
    title: 'Lineer Dönüşümler ve Temel Özellikleri',
    shortSummary: 'Toplama/skaler çarpımı koruma, T(0)=0 ve taban görüntüleriyle belirleme.',
    pdfPages: 'PDF s. 133–142',
    blocks: [
      {
        type: 'callout',
        kind: 'definition',
        title: 'Lineer (Doğrusal) Dönüşüm',
        body: [
          '$V$ ve $W$ iki reel vektör uzayı olsun. $T : V \\to W$ fonksiyonu her $\\mathbf{x}, \\mathbf{y} \\in V$ ve $c \\in \\mathbb{R}$ için aşağıdaki iki koşulu sağlıyorsa $T$’ye **lineer dönüşüm** denir:',
          'Bu iki koşul tek bir denk koşulda birleştirilebilir: $T(c_1\\mathbf{x}_1 + c_2\\mathbf{x}_2) = c_1 T(\\mathbf{x}_1) + c_2 T(\\mathbf{x}_2)$.',
        ],
        latex: String.raw`\text{(i)}\ T(\mathbf{x} + \mathbf{y}) = T(\mathbf{x}) + T(\mathbf{y}), \qquad \text{(ii)}\ T(c\mathbf{x}) = c\,T(\mathbf{x})`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Temel Sonuçlar (Sıfırın Görüntüsü ve Tabanla Belirleme)',
        body: [
          '1. **Sıfır vektörü korunur:** $T$ lineer ise **$T(\\mathbf{0}_V) = \\mathbf{0}_W$**. Dolayısıyla $T(\\mathbf{0}) \\ne \\mathbf{0}$ ise dönüşüm kesinlikle lineer **değildir**!',
          '2. **Lineer kombinasyon korunur:** $T(\\sum c_i \\mathbf{x}_i) = \\sum c_i T(\\mathbf{x}_i)$.',
          '3. **Taban görüntüsü yeterlidir:** $E = \\{\\mathbf{x}_1, \\dots, \\mathbf{x}_n\\}$, $V$’nin bir tabanıysa her $\\mathbf{x} \\in V$ için $T(\\mathbf{x})$ görüntüsü yalnızca taban vektörlerinin görüntüleri $T(\\mathbf{x}_1), \\dots, T(\\mathbf{x}_n)$ bilinerek tek olarak belirlenir.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch6-t1-ex-01',
        title: 'Taban Görüntülerinden T(x, y) Kuralını Bulma',
        problem: String.raw`$T : \mathbb{R}^2 \to \mathbb{R}^2$ lineer dönüşümü $T(1, 0) = (2, -1)$ ve $T(1, 1) = (3, 4)$ eşitliklerini sağlıyorsa $T(x, y)$ ve $T(5, 2)$ değerlerini bulunuz.`,
        steps: [
          '$(x, y)$ vektörünü $E = \\{(1, 0), (1, 1)\\}$ tabanı cinsinden yazarız: $(x, y) = a(1, 0) + b(1, 1) \\Rightarrow b = y$, $a = x - y$.',
          'Lineerliği uygularız: $T(x, y) = (x - y)T(1, 0) + yT(1, 1) = (x - y)(2, -1) + y(3, 4)$.',
          String.raw`Sadeleştirme: $T(x, y) = (2x - 2y + 3y,\; -x + y + 4y) = (2x + y,\; -x + 5y)$.`,
          String.raw`$T(5, 2) = (2(5) + 2,\; -5 + 5(2)) = (12, 5)$.`,
        ],
        finalAnswer: '$T(x, y) = (2x + y,\\; -x + 5y)$ ve $T(5, 2) = (12, 5)$.',
      },
    ],
    tryIt: [
      {
        id: 'ch6-t1-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$S : \mathbb{R}^2 \to \mathbb{R}^2$, $S(x, y) = (x + 2, 3y)$ dönüşümü lineer midir? Neden?`,
        steps: [
          'Sıfır testi uygularız: $S(0, 0) = (0 + 2, 0) = (2, 0) \\ne (0, 0)$.',
          'Lineer dönüşümde $S(\\mathbf{0}) = \\mathbf{0}$ olması zorunludur.',
        ],
        answer: 'Hayır, lineer değildir ($S(0,0) \\ne (0,0)$).',
      },
    ],
  },
  {
    id: 'ch6-t2',
    chapterId: 'ch6',
    number: '6.2',
    title: 'Çekirdek, Görüntü Uzayı ve Boyut Teoremi',
    shortSummary: 'Çek(T), Gör(T), bire-birlik ölçütü, türev dönüşümü ve Rank-Nullity teoremi.',
    pdfPages: 'PDF s. 143–157',
    blocks: [
      {
        type: 'callout',
        kind: 'definition',
        title: 'Çekirdek (Kernel) ve Görüntü (Range/Image)',
        body: [
          '$T : V \\to W$ lineer bir dönüşüm olsun:',
          '- **Çekirdek ($\\operatorname{Çek} T$):** $W$’deki sıfır vektörüne giden $V$ vektörlerinin kümesi. $\\operatorname{Çek} T$, $V$’nin bir **alt uzayıdır**.',
          '- **Görüntü ($\\operatorname{Gör} T$):** $T$ altındaki tüm çıktıların kümesi. $\\operatorname{Gör} T$, $W$’nin bir **alt uzayıdır**.',
        ],
        latex: String.raw`\operatorname{Çek} T = \{\mathbf{x} \in V \mid T(\mathbf{x}) = \mathbf{0}_W\}, \qquad \operatorname{Gör} T = \{T(\mathbf{x}) \mid \mathbf{x} \in V\}`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Bire-birlik Testi ve Boyut (Rank-Nullity) Teoremi',
        body: [
          '1. **Bire-birlik:** $T : V \\to W$ lineer dönüşümünün bire-bir olması için gerek ve yeter koşul **$\\operatorname{Çek} T = \\{\\mathbf{0}\\}$** olmasıdır.',
          '2. **Boyut Teoremi (Rank-Nullity):** $V$ sonlu boyutlu ise:',
        ],
        latex: String.raw`\dim(V) = \dim(\operatorname{Çek} T) + \dim(\operatorname{Gör} T)`,
      },
      {
        type: 'paragraph',
        text: 'Polinom uzayında türev operatörü $D : P_n(\\mathbb{R}) \\to P_n(\\mathbb{R})$, $D(p(x)) = p\'(x)$ bir lineer dönüşümdür. $\\operatorname{Çek} D$ sabit polinomlardan oluşur ($\\dim = 1$); $\\operatorname{Gör} D = P_{n-1}(\\mathbb{R})$ ($\\dim = n$).',
      },
    ],
    workedExamples: [
      {
        id: 'ch6-t2-ex-01',
        title: 'Çekirdek, Görüntü ve Boyut Teoremi Doğrulaması',
        problem: String.raw`$T : \mathbb{R}^3 \to \mathbb{R}^2$, $T(x, y, z) = (x - y,\; y + z)$ lineer dönüşümünün çekirdek ve görüntü uzaylarına birer baz bulunuz; Rank-Nullity teoremini doğrulayınız. $T$ bire-bir midir?`,
        steps: [
          'Çekirdek: $x - y = 0$ ve $y + z = 0 \\implies x = y$, $z = -y$. $y = t$ alınırsa $\\operatorname{Çek} T = \\{t(1, 1, -1) \\mid t \\in \\mathbb{R}\\}$.',
          'Baz: $\\{(1, 1, -1)\\}$, $\\dim(\\operatorname{Çek} T) = 1$. Çekirdek sıfır uzayı olmadığı için $T$ **bire-bir değildir**.',
          'Görüntü: $(x - y, y + z) = x(1, 0) + y(-1, 1) + z(0, 1)$. $(1, 0)$ ve $(0, 1)$ bağımsız olup $\\mathbb{R}^2$’yi gerdiğinden $\\operatorname{Gör} T = \\mathbb{R}^2$ ve $\\dim(\\operatorname{Gör} T) = 2$.',
          'Rank-Nullity: $\\dim(\\mathbb{R}^3) = 3 = 1 + 2 = \\dim(\\operatorname{Çek} T) + \\dim(\\operatorname{Gör} T)$.',
        ],
        finalAnswer: 'Baz($\\operatorname{Çek} T$)= $\\{(1,1,-1)\\}$, Baz($\\operatorname{Gör} T$)= $\\{(1,0),(0,1)\\}$, $3 = 1+2$; bire-bir değil.',
      },
    ],
    tryIt: [
      {
        id: 'ch6-t2-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$T : \mathbb{R}^2 \to \mathbb{R}^3$, $T(x, y) = (x + y,\; x - y,\; 2y)$ dönüşümünün bire-bir olup olmadığını çekirdeğini bularak kontrol ediniz.`,
        steps: [
          '$T(x, y) = (0, 0, 0) \\implies 2y = 0 \\Rightarrow y = 0$.',
          '$x + 0 = 0 \\Rightarrow x = 0$.',
          'Yalnız $(0, 0)$ çıktığından $\\operatorname{Çek} T = \\{\\mathbf{0}\\}$.',
        ],
        answer: 'Evet, bire-birdir ($\\operatorname{Çek} T = \\{(0,0)\\}$).',
      },
    ],
  },
  {
    id: 'ch6-t3',
    chapterId: 'ch6',
    number: '6.3',
    title: 'Lineer Dönüşümlerle İşlemler ve Bileşke',
    shortSummary: 'Dönüşümlerin toplamı, farkı, skalerle çarpımı ve S∘T bileşkesi.',
    pdfPages: 'PDF s. 158–163',
    blocks: [
      {
        type: 'callout',
        kind: 'definition',
        title: 'Toplam, Skaler Çarpım ve Bileşke',
        body: [
          '$T, S : V \\to W$ lineer dönüşümler ve $c \\in \\mathbb{R}$ olmak üzere $(T \\pm S)(\\mathbf{x}) = T(\\mathbf{x}) \\pm S(\\mathbf{x})$ ve $(cT)(\\mathbf{x}) = c\\,T(\\mathbf{x})$ işlemleri de **lineer dönüşümdür**.',
          '$T : V \\to W$ ve $S : W \\to U$ lineer dönüşümler ise **bileşke** dönüşüm $S \\circ T : V \\to U$ de lineerdir:',
        ],
        latex: String.raw`(S \circ T)(\mathbf{x}) = S\big(T(\mathbf{x})\big)`,
      },
      {
        type: 'paragraph',
        text: 'Özel olarak $T : V \\to V$ için $T^2 = T \\circ T$, $T^3 = T \\circ T \\circ T$ tanımlanır. Dikkat: genel olarak $S \\circ T \\ne T \\circ S$.',
      },
    ],
    workedExamples: [
      {
        id: 'ch6-t3-ex-01',
        title: 'Bileşke ve Lineer Kombinasyon Hesabı',
        problem: String.raw`$T(x, y) = (x + 2y,\; y - x)$ ve $S(x, y) = (3x,\; x + y)$ ($\mathbb{R}^2 \to \mathbb{R}^2$) için $(2T - S)(1, 2)$ ve $(S \circ T)(x, y)$ değerlerini bulunuz.`,
        steps: [
          '$T(1, 2) = (5, 1)$ ve $S(1, 2) = (3, 3)$.',
          String.raw`$(2T - S)(1, 2) = 2(5, 1) - (3, 3) = (10 - 3,\; 2 - 3) = (7, -1)$.`,
          String.raw`$(S \circ T)(x, y) = S(x + 2y,\; y - x) = (3(x + 2y),\; (x + 2y) + (y - x)) = (3x + 6y,\; 3y)$.`,
        ],
        finalAnswer: '$(2T - S)(1, 2) = (7, -1)$ ve $(S \\circ T)(x, y) = (3x + 6y,\\; 3y)$.',
      },
    ],
    tryIt: [
      {
        id: 'ch6-t3-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$T : \mathbb{R}^3 \to \mathbb{R}^3$, $T(x, y, z) = (y, z, 0)$ için $T^2(x, y, z)$ ve $T^3(x, y, z)$ kurallarını bulunuz.`,
        steps: [
          '$T^2(x, y, z) = T(y, z, 0) = (z, 0, 0)$.',
          '$T^3(x, y, z) = T(z, 0, 0) = (0, 0, 0)$ (sıfır dönüşüm).',
        ],
        answer: '$T^2(x, y, z) = (z, 0, 0)$, $T^3(x, y, z) = (0, 0, 0)$.',
      },
    ],
  },
  {
    id: 'ch6-t4',
    chapterId: 'ch6',
    number: '6.4',
    title: 'Bir Lineer Dönüşümün Matrisi',
    shortSummary: 'Genel ve standart tabanlara göre dönüşüm matrisi oluşturma ve T(x)=Ax kullanımı.',
    pdfPages: 'PDF s. 164–176',
    blocks: [
      {
        type: 'callout',
        kind: 'definition',
        title: 'E ve F Tabanlarına Göre Dönüşüm Matrisi',
        body: [
          '$T : V \\to W$ lineer dönüşümü ile $V$’nin $E = \\{\\mathbf{x}_1, \\dots, \\mathbf{x}_n\\}$ ve $W$’nin $F = \\{\\mathbf{y}_1, \\dots, \\mathbf{y}_m\\}$ tabanları verilsin.',
          'Dönüşüm matrisi $A$, **$m \\times n$** boyutundadır. **$j$. sütunu**, $E$’nin $j$. taban vektörünün $T$ altındaki görüntüsünün **$F$ tabanına göre koordinat vektörüdür**:',
        ],
        latex: String.raw`A = \Big[\, [T(\mathbf{x}_1)]_F \;\; [T(\mathbf{x}_2)]_F \;\; \cdots \;\; [T(\mathbf{x}_n)]_F \,\Big]_{m \times n}`,
      },
      {
        type: 'paragraph',
        text: 'Standart tabanlar seçildiğinde $T : \\mathbb{R}^n \\to \\mathbb{R}^m$ dönüşümü doğrudan matris çarpımıyla hesaplanır: $T(\\mathbf{x}) = A\\mathbf{x}$.',
      },
    ],
    workedExamples: [
      {
        id: 'ch6-t4-ex-01',
        title: 'Genel Tabanlara Göre Dönüşüm Matrisi',
        problem: String.raw`$T : \mathbb{R}^2 \to \mathbb{R}^2$, $T(x, y) = (x + y,\; 2x - y)$ dönüşümünün $E = \{(1, 0), (1, 1)\}$ ve $F = \{(1, 0), (0, 1)\}$ (standart) tabanlarına göre matrisini bulunuz.`,
        steps: [
          '1. sütun: $T(1, 0) = (1, 2)$. $F$ standart olduğundan $[T(1, 0)]_F = \\begin{bmatrix} 1 \\\\ 2 \\end{bmatrix}$.',
          '2. sütun: $T(1, 1) = (2, 1)$. $[T(1, 1)]_F = \\begin{bmatrix} 2 \\\\ 1 \\end{bmatrix}$.',
          'Sütunları yan yana yazarız: $A = \\begin{bmatrix} 1 & 2 \\\\ 2 & 1 \\end{bmatrix}$.',
        ],
        finalAnswer: String.raw`$A = \begin{bmatrix} 1 & 2 \\ 2 & 1 \end{bmatrix}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch6-t4-try-01',
        difficulty: 'Orta',
        prompt: String.raw`$D : P_2(\mathbb{R}) \to P_1(\mathbb{R})$, $D(p(x)) = p'(x)$ türev dönüşümünün standart tabanlara ($E = \{1, x, x^2\}$, $F = \{1, x\}$) göre $2 \times 3$ matrisini yazınız.`,
        steps: [
          '$D(1) = 0 = 0\\cdot 1 + 0\\cdot x \\implies$ 1. sütun $\\begin{bmatrix} 0 \\\\ 0 \\end{bmatrix}$.',
          '$D(x) = 1 = 1\\cdot 1 + 0\\cdot x \\implies$ 2. sütun $\\begin{bmatrix} 1 \\\\ 0 \\end{bmatrix}$.',
          '$D(x^2) = 2x = 0\\cdot 1 + 2\\cdot x \\implies$ 3. sütun $\\begin{bmatrix} 0 \\\\ 2 \\end{bmatrix}$.',
        ],
        answer: String.raw`$A = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 2 \end{bmatrix}$.`,
      },
    ],
  },
  {
    id: 'ch6-t5',
    chapterId: 'ch6',
    number: '6.5',
    title: 'Taban Değişimi Matrisi ve Benzerlik',
    shortSummary: 'Geçiş matrisi P, A = QBP⁻¹ ve B = P⁻¹AP benzerlik ilişkisi, bileşke matrisi.',
    pdfPages: 'PDF s. 177–190',
    blocks: [
      {
        type: 'callout',
        kind: 'definition',
        title: 'Geçiş (Taban Değişimi) Matrisi',
        body: [
          '$V$ uzayında $E = \\{\\mathbf{x}_1, \\dots, \\mathbf{x}_n\\}$ ve $E\' = \\{\\mathbf{y}_1, \\dots, \\mathbf{y}_n\\}$ iki taban olsun. Sütunları $E\'$ vektörlerinin $E$ tabanına göre koordinatları olan $n \\times n$ terslenebilir matris:',
          '$P = [\\,[\\mathbf{y}_1]_E \\; \\cdots \\; [\\mathbf{y}_n]_E\\,]$ koordinat dönüşümünü $[\\mathbf{v}]_E = P[\\mathbf{v}]_{E\'}$ ve tersi $[\\mathbf{v}]_{E\'} = P^{-1}[\\mathbf{v}]_E$ şeklinde yapar.',
        ],
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'İsimlendirme Notu (Kaynak PDF s. 180–182 ile Karşılaştırma)',
        body: [
          'Kaynak ders notunda (Nurettin Doğan, s. 180–182) $P = [\\,[\\mathbf{y}_1]_E \\; \\cdots \\; [\\mathbf{y}_n]_E\\,]$ matrisi “$E$’den $E\'$’ye geçiş matrisi”, $P^{-1}$ ise “$E\'$’den $E$’ye geçiş matrisi” olarak adlandırılır. Buna karşın **koordinat vektörlerine etkisi** terstir: $[\\mathbf{v}]_E = P[\\mathbf{v}]_{E\'}$ ($E\'$ koordinatlarını $E$’ye çevirir) ve $[\\mathbf{v}]_{E\'} = P^{-1}[\\mathbf{v}]_E$ ($E$ koordinatlarını $E\'$’ye çevirir). Sınavlarda hangi adlandırma kullanılırsa kullanılsın matrisin sütunlarını kontrol etmek en güvenli yoldur.',
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Farklı Tabanlarda Dönüşüm Matrisleri ve Benzerlik',
        body: [
          '$T : V \\to W$ dönüşümünün $(E, F)$ tabanlarına göre matrisi $A$ ($m \\times n$) ve $(E\', F\')$ tabanlarına göre matrisi $B$ ($m \\times n$) olsun. $V$ üzerinde $P = [\\,[\\mathbf{y}_1]_E \\; \\cdots \\; [\\mathbf{y}_n]_E\\,]$ ($n \\times n$) ve $W$ üzerinde $F = \\{\\mathbf{w}_1, \\dots, \\mathbf{w}_m\\}$, $F\' = \\{\\mathbf{w}\'_1, \\dots, \\mathbf{w}\'_m\\}$ için $Q = [\\,[\\mathbf{w}\'_1]_F \\; \\cdots \\; [\\mathbf{w}\'_m]_F\\,]$ ($m \\times m$) olmak üzere:',
          'Sağlama: $[T(\\mathbf{v})]_F = A[\\mathbf{v}]_E = AP[\\mathbf{v}]_{E\'}$ ve $[T(\\mathbf{v})]_F = Q[T(\\mathbf{v})]_{F\'} = QB[\\mathbf{v}]_{E\'} \\implies AP = QB$.',
          'Özel olarak **$V = W$** ve $E = F$, $E\' = F\'$ seçildiğinde $Q = P$ olur ve $B = P^{-1}AP$ elde edilir. Bu ilişkiyi sağlayan $A$ ve $B$ matrislerine **benzer matrisler** denir. Benzer matrislerin determinantı, izi, rankı ve karakteristik polinomu aynıdır.',
        ],
        latex: String.raw`A = Q B P^{-1}, \qquad B = Q^{-1} A P \qquad \text{ve } (V = W \text{ için}) \qquad B = P^{-1} A P`,
      },
      {
        type: 'callout',
        kind: 'property',
        title: 'Bileşkenin Matrisi',
        body: [
          '$T$ dönüşümünün matrisi $A$ ve $S$ dönüşümünün matrisi $B$ ise **$S \\circ T$ bileşkesinin matrisi $BA$ çarpımıdır** (sıraya dikkat: önce $T$, sonra $S$ uygulanır).',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch6-t5-ex-01',
        title: 'B = P⁻¹AP ile Yeni Tabanda Dönüşüm Matrisi',
        problem: String.raw`Standart tabana göre matrisi $A = \begin{bmatrix} 1 & 2 \\ 0 & 3 \end{bmatrix}$ olan $T : \mathbb{R}^2 \to \mathbb{R}^2$ dönüşümünün $E' = \{(1, 0), (1, 1)\}$ tabanına göre $B$ matrisini bulunuz.`,
        steps: [
          'Geçiş matrisi $P$ ($E\' \\to E_{\\text{std}}$): $P = \\begin{bmatrix} 1 & 1 \\\\ 0 & 1 \\end{bmatrix}$.',
          'Tersi: $P^{-1} = \\begin{bmatrix} 1 & -1 \\\\ 0 & 1 \\end{bmatrix}$.',
          '$AP = \\begin{bmatrix} 1 & 2 \\\\ 0 & 3 \\end{bmatrix}\\begin{bmatrix} 1 & 1 \\\\ 0 & 1 \\end{bmatrix} = \\begin{bmatrix} 1 & 3 \\\\ 0 & 3 \\end{bmatrix}$.',
          '$B = P^{-1}AP = \\begin{bmatrix} 1 & -1 \\\\ 0 & 1 \\end{bmatrix}\\begin{bmatrix} 1 & 3 \\\\ 0 & 3 \\end{bmatrix} = \\begin{bmatrix} 1 & 0 \\\\ 0 & 3 \\end{bmatrix}$ (köşegen form!).',
        ],
        finalAnswer: String.raw`$B = \begin{bmatrix} 1 & 0 \\ 0 & 3 \end{bmatrix}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch6-t5-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$E_{\text{std}} = \{(1, 0), (0, 1)\}$ ve $E' = \{(2, 1), (1, 1)\}$ tabanları için hem kaynak PDF adlandırmasıyla $E_{\text{std}}$’den $E'$’ye geçiş matrisi $P$’yi ($[\mathbf{v}]_{E_{\text{std}}} = P[\mathbf{v}]_{E'}$), hem de koordinatları $E_{\text{std}}$’den $E'$’ye dönüştüren $P^{-1}$ matrisini ($[\mathbf{v}]_{E'} = P^{-1}[\mathbf{v}]_{E_{\text{std}}}$) bulunuz.`,
        hint: 'Önce $E\'$ vektörlerini sütun yaparak $P = \\begin{bmatrix} 2 & 1 \\\\ 1 & 1 \\end{bmatrix}$ matrisini yazın, ardından tersini alın.',
        steps: [
          '$P = \\begin{bmatrix} 2 & 1 \\\\ 1 & 1 \\end{bmatrix}$ ($E\'$ vektörlerinin standart koordinatları sütun olarak yazılır).',
          '$\\det(P) = 2(1) - 1(1) = 1 \\implies P^{-1} = \\begin{bmatrix} 1 & -1 \\\\ -1 & 2 \\end{bmatrix}$.',
        ],
        answer: String.raw`$P = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}$ ve $P^{-1} = \begin{bmatrix} 1 & -1 \\ -1 & 2 \end{bmatrix}$.`,
      },
    ],
  },
];
