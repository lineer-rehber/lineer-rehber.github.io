import type { TopicContent } from '../../types/curriculum';

export const CH01_TOPICS: TopicContent[] = [
  {
    id: 'ch1-t1',
    chapterId: 'ch1',
    number: '1.1',
    title: 'Matrisler ve Temel Türleri',
    shortSummary: 'Mertebe, eşitlik, iz (trace) ve özel kare matris türlerinin tanımları.',
    pdfPages: 'PDF s. 1–5',
    blocks: [
      {
        type: 'paragraph',
        text: 'Lineer cebirde veri, denklem sistemleri ve geometrik dönüşümler düzenli sayı tabloları ile ifade edilir. Bu tablolara **matris** denir.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Matris ve Mertebe',
        body: [
          '$m$ satır ve $n$ sütundan oluşan dikdörtgen sayı dizilişine $m \\times n$ mertebesinden (tipinden) bir **matris** denir. Matrisler genellikle büyük harflerle ($A, B, C$), elemanları ise küçük harf ve çift indis ile ($a_{ij}$: $i$. satır, $j$. sütun elemanı) gösterilir.',
        ],
        latex: String.raw`A = [a_{ij}]_{m\times n} = \begin{bmatrix} a_{11} & a_{12} & \cdots & a_{1n} \\ a_{21} & a_{22} & \cdots & a_{2n} \\ \vdots & \vdots & \ddots & \vdots \\ a_{m1} & a_{m2} & \cdots & a_{mn} \end{bmatrix}`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Matrislerin Eşitliği',
        body: [
          '$A = [a_{ij}]$ ve $B = [b_{ij}]$ matrislerinin eşit olması için her ikisinin de **aynı mertebeden** ($m \\times n$) olması ve karşılıklı tüm elemanlarının eşit olması ($a_{ij} = b_{ij}$, her $i,j$ için) gerekir.',
        ],
      },
      {
        type: 'heading',
        text: 'Temel Matris Türleri',
      },
      {
        type: 'table',
        headers: ['Matris Türü', 'Tanım Koşulu', 'Kısa Gösterim / Örnek'],
        rows: [
          ['Sıfır matrisi', 'Bütün elemanları $0$ olan matris ($a_{ij}=0$)', '$0_{2\\times 2} = \\begin{bmatrix}0&0\\\\0&0\\end{bmatrix}$'],
          ['Satır matrisi', 'Yalnız $1$ satırdan oluşan matris ($1 \\times n$)', '$\\begin{bmatrix}4 & -1 & 7\\end{bmatrix}$'],
          ['Sütun matrisi', 'Yalnız $1$ sütundan oluşan matris ($m \\times 1$)', '$\\begin{bmatrix}2\\\\-3\\\\5\\end{bmatrix}$'],
          ['Kare matris', 'Satır ve sütun sayısı eşit ($m = n$)', '$n$. mertebeden kare matris'],
          ['Üst üçgen matris', 'Kare matriste esas köşegenin altı sıfır ($i > j \\Rightarrow a_{ij}=0$)', '$\\begin{bmatrix}3&-2\\\\0&5\\end{bmatrix}$'],
          ['Alt üçgen matris', 'Kare matriste esas köşegenin üstü sıfır ($i < j \\Rightarrow a_{ij}=0$)', '$\\begin{bmatrix}4&0\\\\7&-1\\end{bmatrix}$'],
          ['Köşegen (diyagonal) matris', 'Esas köşegen dışındaki tüm elemanlar sıfır ($i \\ne j \\Rightarrow a_{ij}=0$)', '$\\begin{bmatrix}2&0&0\\\\0&-5&0\\\\0&0&6\\end{bmatrix}$'],
          ['Skaler matris', 'Köşegen elemanlarının tamamı aynı $c$ sabiti olan köşegen matris', '$c I_n$'],
          ['Birim matris ($I_n$)', 'Köşegen elemanları $1$, diğerleri $0$ olan kare matris', '$I_2 = \\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}$'],
        ],
        caption: 'Not: Tek bir sayıdan oluşan $1 \\times 1$ boyutlu matris de (ör. $[7]$) geçerli bir matristir. Her köşegen matris hem üst üçgen hem alt üçgendir.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Esas Köşegen ve Matrisin İzi (Trace)',
        body: [
          '$n \\times n$ tipinde bir $A$ kare matrisinde $a_{11}, a_{22}, \\dots, a_{nn}$ elemanları **esas köşegen (asli köşegen)** elemanlarıdır. Bu elemanların toplamına $A$ matrisinin **izi** denir ve $\\operatorname{iz}(A)$ veya $\\operatorname{tr}(A)$ ile gösterilir.',
        ],
        latex: String.raw`\operatorname{iz}(A) = a_{11} + a_{22} + \cdots + a_{nn} = \sum_{i=1}^{n} a_{ii}`,
      },
    ],
    workedExamples: [
      {
        id: 'ch1-t1-ex-01',
        title: 'Matris Eşitliğinden Bilinmeyenleri Bulma',
        problem: String.raw`$$A = \begin{bmatrix} x + 2 & 3y - 1 \\ 4 & z^2 \end{bmatrix}, \quad B = \begin{bmatrix} 7 & 8 \\ 4 & 9 \end{bmatrix}$$ olmak üzere $A = B$ ise $x, y$ ve $z$ değerlerini bulunuz.`,
        steps: [
          'Her iki matris de $2 \\times 2$ mertebesindedir. Eşitlik için karşılıklı elemanları eşitleriz.',
          '$a_{11} = b_{11} \\Rightarrow x + 2 = 7 \\Rightarrow x = 5$.',
          '$a_{12} = b_{12} \\Rightarrow 3y - 1 = 8 \\Rightarrow 3y = 9 \\Rightarrow y = 3$.',
          '$a_{22} = b_{22} \\Rightarrow z^2 = 9 \\Rightarrow z = 3$ veya $z = -3$.',
          '$a_{21} = b_{21} = 4$ koşulu zaten sağlanmaktadır.',
        ],
        finalAnswer: '$x = 5$, $y = 3$, $z = \\pm 3$.',
      },
      {
        id: 'ch1-t1-ex-02',
        title: 'Matrisin Türünü ve İzini Belirleme',
        problem: String.raw`$$M = \begin{bmatrix} 5 & -2 & 8 \\ 0 & -1 & 4 \\ 0 & 0 & 3 \end{bmatrix}$$ matrisinin mertebesini, türünü ve izini bulunuz.`,
        steps: [
          '$M$ matrisinin $3$ satırı ve $3$ sütunu olduğundan mertebesi $3 \\times 3$ olan bir kare matristir.',
          'Esas köşegen altındaki tüm elemanlar ($m_{21}=m_{31}=m_{32}=0$) sıfır olduğundan $M$ bir **üst üçgen matristir**.',
          'İz hesabı için esas köşegen elemanlarını toplarız: $\\operatorname{iz}(M) = 5 + (-1) + 3 = 7$.',
        ],
        finalAnswer: '$3 \\times 3$ üst üçgen matris ve $\\operatorname{iz}(M) = 7$.',
      },
    ],
    tryIt: [
      {
        id: 'ch1-t1-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$$K = \begin{bmatrix} a - 3 & 0 & 0 \\ 0 & 2b + 1 & 0 \\ 0 & 0 & 7 \end{bmatrix}$$ matrisinin bir **skaler matris** olması için $a$ ve $b$ ne olmalıdır? Bu durumda $\operatorname{iz}(K)$ kaçtır?`,
        hint: 'Skaler matriste esas köşegendeki tüm elemanlar birbirine eşit olmalıdır.',
        steps: [
          'Esas köşegen dışındaki tüm elemanlar zaten $0$ olduğu için $K$ bir köşegen matristir.',
          'Skaler matris olması için $a - 3 = 2b + 1 = 7$ olmalıdır.',
          '$a - 3 = 7 \\Rightarrow a = 10$ ve $2b + 1 = 7 \\Rightarrow 2b = 6 \\Rightarrow b = 3$.',
          'Bu durumda $K = 7I_3$ olur ve $\\operatorname{iz}(K) = 7 + 7 + 7 = 21$.',
        ],
        answer: '$a = 10$, $b = 3$ ve $\\operatorname{iz}(K) = 21$.',
      },
      {
        id: 'ch1-t1-try-02',
        difficulty: 'Orta',
        prompt: String.raw`Elemanları $a_{ij} = 2i - j^2$ kuralıyla tanımlanan $2 \times 3$ tipindeki $A$ matrisini yazınız.`,
        hint: '$i \\in \\{1, 2\\}$ satır indisini, $j \\in \\{1, 2, 3\\}$ sütun indisini gösterir.',
        steps: [
          '1. satır ($i=1$): $a_{11} = 2(1) - 1^2 = 1$, $a_{12} = 2(1) - 2^2 = -2$, $a_{13} = 2(1) - 3^2 = -7$.',
          '2. satır ($i=2$): $a_{21} = 2(2) - 1^2 = 3$, $a_{22} = 2(2) - 2^2 = 0$, $a_{23} = 2(2) - 3^2 = -5$.',
        ],
        answer: String.raw`$A = \begin{bmatrix} 1 & -2 & -7 \\ 3 & 0 & -5 \end{bmatrix}$.`,
      },
    ],
  },
  {
    id: 'ch1-t2',
    chapterId: 'ch1',
    number: '1.2',
    title: 'Toplama, Çıkarma ve Skaler Çarpım',
    shortSummary: 'Aynı mertebeden matrislerde eleman bazlı işlemler ve temel cebirsel özellikler.',
    pdfPages: 'PDF s. 5–8',
    blocks: [
      {
        type: 'paragraph',
        text: 'Matrislerde toplama ve çıkarma işlemleri yalnızca **aynı mertebeden** matrisler arasında tanımlıdır. Sonuç matrisi de başlangıç matrisleriyle aynı mertebede olur.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Toplama, Çıkarma ve Skaler ile Çarpma',
        body: [
          '$A = [a_{ij}]$ ve $B = [b_{ij}]$ aynı $m \\times n$ mertebeden matrisler ve $\\lambda \\in \\mathbb{R}$ bir skaler olsun:',
        ],
        latex: String.raw`A + B = [a_{ij} + b_{ij}], \quad A - B = [a_{ij} - b_{ij}], \quad \lambda A = [\lambda a_{ij}]`,
      },
      {
        type: 'paragraph',
        text: 'Özel olarak $(-1)A = -A$ matrisine $A$ matrisinin **negatifi (toplamaya göre tersi)** denir ve $A + (-A) = 0$ eşitliğini sağlar.',
      },
      {
        type: 'callout',
        kind: 'property',
        title: 'Toplama ve Skaler Çarpımın Temel Özellikleri',
        body: [
          '$A, B, C$ aynı mertebeden matrisler ve $r, s \\in \\mathbb{R}$ skalerler olmak üzere:',
        ],
        latex: String.raw`\begin{aligned}
1.\ & A + 0 = 0 + A = A \quad \text{(etkisiz eleman)} \\
2.\ & A + B = B + A \quad \text{(değişme)} \\
3.\ & (A + B) + C = A + (B + C) \quad \text{(birleşme)} \\
4.\ & A + (-A) = 0 \quad \text{(ters eleman)} \\
5.\ & r(A + B) = rA + rB \\
6.\ & (r + s)A = rA + sA \\
7.\ & (rs)A = r(sA) \\
8.\ & 1 \cdot A = A
\end{aligned}`,
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Mertebe Kontrolü',
        body: [
          'Örneğin $2 \\times 3$ tipinde bir matris ile $3 \\times 2$ tipinde bir matris **toplanamaz ve çıkarılamaz**. Ancak her matris herhangi bir reel skaler ile çarpılabilir.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch1-t2-ex-01',
        title: 'Lineer Birleşim Hesabı',
        problem: String.raw`$$A = \begin{bmatrix} 2 & -1 & 3 \\ 0 & 4 & -2 \end{bmatrix}, \quad B = \begin{bmatrix} -1 & 5 & 1 \\ 3 & -2 & 6 \end{bmatrix}$$ olduğuna göre $3A - 2B$ matrisini bulunuz.`,
        steps: [
          String.raw`Skaler çarpımları ayrı ayrı hesaplarız: $3A = \begin{bmatrix} 6 & -3 & 9 \\ 0 & 12 & -6 \end{bmatrix}$ ve $2B = \begin{bmatrix} -2 & 10 & 2 \\ 6 & -4 & 12 \end{bmatrix}$.`,
          'Karşılıklı elemanları çıkarırız: $6-(-2)=8$, $-3-10=-13$, $9-2=7$; ikinci satırda $0-6=-6$, $12-(-4)=16$, $-6-12=-18$.',
        ],
        finalAnswer: String.raw`$3A - 2B = \begin{bmatrix} 8 & -13 & 7 \\ -6 & 16 & -18 \end{bmatrix}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch1-t2-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$$2X + \begin{bmatrix} 4 & -2 \\ 6 & 0 \end{bmatrix} = \begin{bmatrix} 10 & 4 \\ -2 & 8 \end{bmatrix}$$ matris denklemini sağlayan $X$ matrisini bulunuz.`,
        hint: 'Bilinen matrisi sağ tarafa atıp sonucu $\\frac{1}{2}$ ile çarpınız.',
        steps: [
          '$2X = \\begin{bmatrix} 10 & 4 \\\\ -2 & 8 \\end{bmatrix} - \\begin{bmatrix} 4 & -2 \\\\ 6 & 0 \\end{bmatrix} = \\begin{bmatrix} 6 & 6 \\\\ -8 & 8 \\end{bmatrix}$.',
          'Her elemanı $2$ ile böleriz: $X = \\begin{bmatrix} 3 & 3 \\\\ -4 & 4 \\end{bmatrix}$.',
        ],
        answer: String.raw`$X = \begin{bmatrix} 3 & 3 \\ -4 & 4 \end{bmatrix}$.`,
      },
    ],
  },
  {
    id: 'ch1-t3',
    chapterId: 'ch1',
    number: '1.3',
    title: 'Matrisin Transpozu, Simetrik ve Ters Simetrik Matrisler',
    shortSummary: 'Satır ve sütunların yer değişimi, transpoz kuralları ve simetri sınıfları.',
    pdfPages: 'PDF s. 8–9',
    blocks: [
      {
        type: 'callout',
        kind: 'definition',
        title: 'Transpoz (Devrik) Matris',
        body: [
          '$A = [a_{ij}]$ $m \\times n$ mertebeden bir matris olsun. $A$ matrisinin satırlarını sütun, sütunlarını satır yaparak elde edilen $n \\times m$ mertebeden matrise $A$ matrisinin **transpozu** denir ve $A^T$ ile gösterilir. Yani $(A^T)_{ij} = a_{ji}$ olur.',
        ],
      },
      {
        type: 'callout',
        kind: 'property',
        title: 'Transpozun Temel Özellikleri',
        body: [
          'Uygun mertebeden $A, B$ matrisleri ve $\\lambda \\in \\mathbb{R}$ skaleri için:',
        ],
        latex: String.raw`(A^T)^T = A, \quad (A + B)^T = A^T + B^T, \quad (\lambda A)^T = \lambda A^T, \quad (AB)^T = B^T A^T`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Simetrik ve Ters Simetrik Matris',
        body: [
          'Bir kare matris $A$ için:',
          '- $A^T = A$ ise (yani $a_{ij} = a_{ji}$) $A$ matrisine **simetrik matris** denir.',
          '- $A^T = -A$ ise (yani $a_{ij} = -a_{ji}$) $A$ matrisine **ters simetrik (antisimetrik) matris** denir. Bu eşitlik $i = j$ için $a_{ii} = -a_{ii}$ verdiğinden **ters simetrik bir matrisin esas köşegen elemanlarının tamamı sıfır olmak zorundadır.**',
        ],
      },
      {
        type: 'callout',
        kind: 'correction',
        title: 'Kaynak PDF Düzeltme Notu (s. 9)',
        body: [
          'Kaynak notun 9. sayfasında ters simetrik matris örneği olarak verilen matriste $b_{11} = 1$ basılmıştır. $B^T = -B$ koşulu gereği esas köşegenin tamamı sıfır olmalıdır ($b_{11} = 0$). Doğru biçim:',
        ],
        latex: String.raw`B = \begin{bmatrix} 0 & 3 & 2 \\ -3 & 0 & -3 \\ -2 & 3 & 0 \end{bmatrix}`,
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Yararlı Ayrıştırma',
        body: [
          'Herhangi bir $A$ kare matrisi tek bir biçimde bir simetrik ve bir ters simetrik matrisin toplamı olarak yazılabilir: $A = \\frac{1}{2}(A + A^T) + \\frac{1}{2}(A - A^T)$.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch1-t3-ex-01',
        title: 'Simetrik ve Ters Simetrik Parçalarına Ayırma',
        problem: String.raw`$$A = \begin{bmatrix} 4 & 7 \\ 1 & -2 \end{bmatrix}$$ matrisini bir simetrik ($S$) ve bir ters simetrik ($K$) matrisin toplamı olarak yazınız.`,
        steps: [
          '$A^T = \\begin{bmatrix} 4 & 1 \\\\ 7 & -2 \\end{bmatrix}$ bulunur.',
          'Simetrik parça: $S = \\frac{1}{2}(A + A^T) = \\frac{1}{2}\\begin{bmatrix} 8 & 8 \\\\ 8 & -4 \\end{bmatrix} = \\begin{bmatrix} 4 & 4 \\\\ 4 & -2 \\end{bmatrix}$. Gerçekten $S^T = S$.',
          'Ters simetrik parça: $K = \\frac{1}{2}(A - A^T) = \\frac{1}{2}\\begin{bmatrix} 0 & 6 \\\\ -6 & 0 \\end{bmatrix} = \\begin{bmatrix} 0 & 3 \\\\ -3 & 0 \\end{bmatrix}$. Gerçekten $K^T = -K$.',
          'Sağlama: $S + K = \\begin{bmatrix} 4 & 4+3 \\\\ 4-3 & -2 \\end{bmatrix} = A$.',
        ],
        finalAnswer: String.raw`$S = \begin{bmatrix} 4 & 4 \\ 4 & -2 \end{bmatrix}$, $K = \begin{bmatrix} 0 & 3 \\ -3 & 0 \end{bmatrix}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch1-t3-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$$T = \begin{bmatrix} a - 2 & 5 & -c \\ b + 1 & 0 & 4 \\ 3 & -4 & d \end{bmatrix}$$ matrisinin **ters simetrik** olması için $a, b, c, d$ değerleri ne olmalıdır?`,
        hint: 'Ters simetrik matriste $t_{ii} = 0$ ve $t_{ij} = -t_{ji}$ koşullarını kullanınız.',
        steps: [
          'Esas köşegen sıfır olmalıdır: $a - 2 = 0 \\Rightarrow a = 2$ ve $d = 0$.',
          'Simetrik konumlar birbirinin ters işaretlisidir: $b + 1 = -5 \\Rightarrow b = -6$.',
          'Benzer şekilde $-c = -3 \\Rightarrow c = 3$.',
        ],
        answer: '$a = 2$, $b = -6$, $c = 3$, $d = 0$.',
      },
    ],
  },
  {
    id: 'ch1-t4',
    chapterId: 'ch1',
    number: '1.4',
    title: 'Matris Çarpımı ve Ters Matris',
    shortSummary: 'Matris çarpım kuralı, komütatif olmama, sıfır bölenler ve terslenebilirlik.',
    pdfPages: 'PDF s. 9–16',
    blocks: [
      {
        type: 'callout',
        kind: 'definition',
        title: 'Matris Çarpımı',
        body: [
          '$A$, $n \\times m$ ve $B$, $m \\times k$ mertebesinde iki matris olsun. $AB$ çarpımının tanımlı olması için **birinci matrisin sütun sayısı ($m$), ikinci matrisin satır sayısına ($m$) eşit olmalıdır.** Sonuç matrisi $C = AB$, $n \\times k$ tipindedir ve her elemanı:',
        ],
        latex: String.raw`c_{ij} = \sum_{r=1}^{m} a_{ir} b_{rj} = a_{i1}b_{1j} + a_{i2}b_{2j} + \cdots + a_{im}b_{mj}`,
      },
      {
        type: 'callout',
        kind: 'property',
        title: 'Matris Çarpımının Özellikleri ve Önemli Uyarılar',
        body: [
          'Uygun mertebeden matrisler için:',
          '- $A(BC) = (AB)C$ (birleşme özelliği)',
          '- $A(B+C) = AB + AC$ ve $(A+B)C = AC + BC$ (dağılma özellikleri)',
          '- $A I_m = A$ ve $I_n A = A$ (birim matris etkisiz elemandır)',
          '- **Dikkat:** Genel olarak $AB \\ne BA$ (değişme özelliği yoktur). Özel olarak $AB = BA$ eşitliğini sağlayan $A$ ve $B$ kare matrislerine **değişmeli (komütatif) matrisler** denir.',
          '- **Matris kuvvetleri:** $A$ bir $n \\times n$ kare matris ve $p, q$ negatif olmayan tam sayılar olmak üzere $A^0 = I_n$, $A^1 = A$, $A^p = \\underbrace{A \\cdots A}_{p\\text{ kez}}$ tanımlanır. Üs kuralları geçerlidir: $A^p A^q = A^{p+q}$ ve $(A^p)^q = A^{pq}$.',
          '- **Dikkat:** $A \\ne 0$ ve $B \\ne 0$ iken $AB = 0$ olabilir (sıfır bölenler vardır).',
          '- **Dikkat:** $AB = AC$ (ve $A \\ne 0$) olması $B = C$ olmasını gerektirmez (sadeleştirme kuralı genel olarak geçerli değildir).',
        ],
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Ters Matris (Regüler ve Singüler Matris)',
        body: [
          '$A$, $n \\times n$ bir kare matris olsun. $AB = BA = I_n$ eşitliğini sağlayan bir $B$ matrisi varsa $B$’ye $A$’nın **tersi** denir ve $A^{-1}$ ile gösterilir. Bu durumda $A$ **terslenebilir (regüler / singüler olmayan)**; böyle bir matris yoksa **singüler (terslenemeyen)** matris olarak adlandırılır. Bir matrisin tersi varsa **tektir**.',
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: '2×2 Matrisin Tersi ve Ters Matris Kuralları',
        body: [
          '$A = \\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}$ matrisinin terslenebilir olması için gerek ve yeter koşul $ad - bc \\ne 0$ olmasıdır:',
        ],
        latex: String.raw`A^{-1} = \frac{1}{ad - bc} \begin{bmatrix} d & -b \\ -c & a \end{bmatrix}`,
      },
      {
        type: 'list',
        items: [
          '$(A^{-1})^{-1} = A$',
          '$(AB)^{-1} = B^{-1}A^{-1}$ (**sıra tersine döner**)',
          '$(A^n)^{-1} = (A^{-1})^n = A^{-n}$ (negatif olmayan tam sayı $n$ için)',
          '$(cA)^{-1} = c^{-1}A^{-1}$ ($c \\ne 0$ skaler olmak üzere)',
          '$(A^T)^{-1} = (A^{-1})^T$',
        ],
      },
      {
        type: 'callout',
        kind: 'correction',
        title: 'Kaynak PDF Düzeltme Notu (s. 16)',
        body: [
          'Kaynak notun 16. sayfasındaki teoremin iii. maddesinde ters üssü eksik ve $c \\ne 0$ koşulu atlanmış olarak $(c \\cdot A) = c^{-1} A^{-1}$ yazılmıştır. Doğru ifade: $c \\ne 0$ olmak üzere $(cA)^{-1} = c^{-1}A^{-1}$.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch1-t4-ex-01',
        title: 'Matris Çarpımının Sırasının Önemi',
        problem: String.raw`$$A = \begin{bmatrix} 2 & -1 \\ 3 & 0 \end{bmatrix}, \quad B = \begin{bmatrix} 1 & 4 \\ -2 & 5 \end{bmatrix}$$ için $AB$ ve $BA$ çarpımlarını hesaplayıp karşılaştırınız.`,
        steps: [
          '$AB = \\begin{bmatrix} 2(1)+(-1)(-2) & 2(4)+(-1)(5) \\\\ 3(1)+0(-2) & 3(4)+0(5) \\end{bmatrix} = \\begin{bmatrix} 4 & 3 \\\\ 3 & 12 \\end{bmatrix}$.',
          '$BA = \\begin{bmatrix} 1(2)+4(3) & 1(-1)+4(0) \\\\ -2(2)+5(3) & -2(-1)+5(0) \\end{bmatrix} = \\begin{bmatrix} 14 & -1 \\\\ 11 & 2 \\end{bmatrix}$.',
          'Görüldüğü gibi $AB \\ne BA$ sonucuna ulaşılır.',
        ],
        finalAnswer: String.raw`$AB = \begin{bmatrix} 4 & 3 \\ 3 & 12 \end{bmatrix}$, $BA = \begin{bmatrix} 14 & -1 \\ 11 & 2 \end{bmatrix}$ ($AB \ne BA$).`,
      },
      {
        id: 'ch1-t4-ex-02',
        title: '2×2 Ters Matris ve (AB)⁻¹ Kuralı',
        problem: String.raw`$$P = \begin{bmatrix} 3 & 2 \\ 4 & 3 \end{bmatrix}$$ matrisinin tersini bulup $P P^{-1} = I_2$ olduğunu doğrulayınız.`,
        steps: [
          'Determinant benzeri çarpan: $ad - bc = 3(3) - 2(4) = 9 - 8 = 1 \\ne 0$, yani $P$ terslenebilirdir.',
          'Formüle göre esas köşegen yer değiştirir, yan köşegen işaret değiştirir: $P^{-1} = \\frac{1}{1}\\begin{bmatrix} 3 & -2 \\\\ -4 & 3 \\end{bmatrix}$.',
          'Doğrulama: $\\begin{bmatrix} 3 & 2 \\\\ 4 & 3 \\end{bmatrix}\\begin{bmatrix} 3 & -2 \\\\ -4 & 3 \\end{bmatrix} = \\begin{bmatrix} 9-8 & -6+6 \\\\ 12-12 & -8+9 \\end{bmatrix} = I_2$.',
        ],
        finalAnswer: String.raw`$P^{-1} = \begin{bmatrix} 3 & -2 \\ -4 & 3 \end{bmatrix}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch1-t4-try-01',
        difficulty: 'Orta',
        prompt: String.raw`$$A = \begin{bmatrix} 2 & 5 \\ 1 & 3 \end{bmatrix}$$ matrisi için $(2A)^{-1}$ matrisini bulunuz.`,
        hint: 'Önce $A^{-1}$ matrisini bulup $(cA)^{-1} = c^{-1}A^{-1}$ özelliğini uygulayabilirsiniz.',
        steps: [
          '$ad - bc = 2(3) - 5(1) = 1$, dolayısıyla $A^{-1} = \\begin{bmatrix} 3 & -5 \\\\ -1 & 2 \\end{bmatrix}$.',
          '$(2A)^{-1} = \\frac{1}{2}A^{-1} = \\begin{bmatrix} 3/2 & -5/2 \\\\ -1/2 & 1 \\end{bmatrix}$.',
        ],
        answer: String.raw`$(2A)^{-1} = \begin{bmatrix} 3/2 & -5/2 \\ -1/2 & 1 \end{bmatrix}$.`,
      },
      {
        id: 'ch1-t4-try-02',
        difficulty: 'Temel',
        prompt: String.raw`Sıfırdan farklı $2 \times 2$ boyutlu $A = \begin{bmatrix} 2 & -4 \\ -1 & 2 \end{bmatrix}$ ve $B = \begin{bmatrix} 2 & 6 \\ 1 & 3 \end{bmatrix}$ matrisleri için $AB$ çarpımını hesaplayınız.`,
        steps: [
          '$c_{11} = 2(2)+(-4)(1) = 0$, $c_{12} = 2(6)+(-4)(3) = 0$.',
          '$c_{21} = (-1)(2)+2(1) = 0$, $c_{22} = (-1)(6)+2(3) = 0$.',
          'İki sıfırdan farklı matrisin çarpımı sıfır matrisi çıktı.',
        ],
        answer: String.raw`$AB = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$.`,
      },
    ],
  },
  {
    id: 'ch1-t5',
    chapterId: 'ch1',
    number: '1.5',
    title: 'Parçalanmış (Blok) Matrisler',
    shortSummary: 'Büyük matrisleri alt bloklara bölerek toplama, skaler çarpım ve çarpma işlemleri.',
    pdfPages: 'PDF s. 17–21',
    blocks: [
      {
        type: 'paragraph',
        text: 'Yüksek mertebeli matrisleri yatay ve dikey çizgilerle daha küçük alt matrislere (bloklara) ayırmaya **parçalama** denir. Çok sayıda sıfır bloğu içeren matrislerde bu yaklaşım işlemi büyük ölçüde sadeleştirir.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Blok Matris Gösterimi',
        body: [
          '$A$ matrisi $A_{ij}$ alt matrislerinden oluşacak şekilde parçalanabilir:',
        ],
        latex: String.raw`A = \begin{bmatrix} A_{11} & A_{12} \\ A_{21} & A_{22} \end{bmatrix}`,
      },
      {
        type: 'callout',
        kind: 'property',
        title: 'Blok Matris İşlemleri',
        body: [
          '1. **Toplama (ve Çıkarma):** İki blok matrisin aynı şekilde parçalanmış olması, yani karşılıklı blokların ($A_{ij}$ ve $B_{ij}$) aynı mertebede olması gerekir. Sonuçta karşılıklı bloklar toplanır: $(A+B)_{ij} = A_{ij} + B_{ij}$.',
          '2. **Skalerle Çarpma:** Bir $\\lambda$ skaleri ile çarpmak için her alt blok $\\lambda$ ile çarpılır: $(\\lambda A)_{ij} = \\lambda A_{ij}$.',
          '3. **Çarpma:** $A$’nın sütun parçalaması, $B$’nin satır parçalamasıyla uyumlu olmalıdır (yani her $A_{ir} B_{rj}$ blok çarpımı tanımlı olmalıdır). Bu durumda bloklar sanki tek birer sayıymış gibi çarpılır; ancak **blok çarpım sırası korunmalıdır** ($A_{ir} B_{rj} \\ne B_{rj} A_{ir}$).',
        ],
        latex: String.raw`\begin{bmatrix} A_{11} & A_{12} \\ A_{21} & A_{22} \end{bmatrix}\begin{bmatrix} B_{11} & B_{12} \\ B_{21} & B_{22} \end{bmatrix} = \begin{bmatrix} A_{11}B_{11}+A_{12}B_{21} & A_{11}B_{12}+A_{12}B_{22} \\ A_{21}B_{11}+A_{22}B_{21} & A_{21}B_{12}+A_{22}B_{22} \end{bmatrix}`,
      },
    ],
    workedExamples: [
      {
        id: 'ch1-t5-ex-01',
        title: 'Blok Köşegen Matrislerin Çarpımı',
        problem: String.raw`$$A = \begin{bmatrix} 1 & 2 & 0 & 0 \\ 0 & 3 & 0 & 0 \\ 0 & 0 & 2 & 1 \\ 0 & 0 & -1 & 4 \end{bmatrix}, \quad B = \begin{bmatrix} 2 & -1 & 0 & 0 \\ 1 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 3 & 2 \end{bmatrix}$$ çarpımını $2 \times 2$ bloklara ayırarak bulunuz.`,
        steps: [
          '$A = \\begin{bmatrix} A_1 & 0 \\\\ 0 & A_2 \\end{bmatrix}$ ve $B = \\begin{bmatrix} B_1 & 0 \\\\ 0 & B_2 \\end{bmatrix}$ şeklinde parçalanır.',
          'Blok çarpımı: $AB = \\begin{bmatrix} A_1 B_1 & 0 \\\\ 0 & A_2 B_2 \\end{bmatrix}$.',
          '$A_1 B_1 = \\begin{bmatrix} 1 & 2 \\\\ 0 & 3 \\end{bmatrix}\\begin{bmatrix} 2 & -1 \\\\ 1 & 0 \\end{bmatrix} = \\begin{bmatrix} 4 & -1 \\\\ 3 & 0 \\end{bmatrix}$.',
          '$A_2 B_2 = \\begin{bmatrix} 2 & 1 \\\\ -1 & 4 \\end{bmatrix}\\begin{bmatrix} 1 & 0 \\\\ 3 & 2 \\end{bmatrix} = \\begin{bmatrix} 5 & 2 \\\\ 11 & 8 \\end{bmatrix}$.',
        ],
        finalAnswer: String.raw`$AB = \begin{bmatrix} 4 & -1 & 0 & 0 \\ 3 & 0 & 0 & 0 \\ 0 & 0 & 5 & 2 \\ 0 & 0 & 11 & 8 \end{bmatrix}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch1-t5-try-01',
        difficulty: 'Orta',
        prompt: String.raw`$$M = \begin{bmatrix} I_2 & C \\ 0 & I_2 \end{bmatrix}, \quad C = \begin{bmatrix} 2 & -1 \\ 3 & 0 \end{bmatrix}$$ ise blok çarpımı kullanarak $M^2$ matrisini bulunuz.`,
        hint: 'Blokları doğrudan çarpınız: $I_2 C + C I_2 = 2C$.',
        steps: [
          '$M^2 = \\begin{bmatrix} I_2 & C \\\\ 0 & I_2 \\end{bmatrix}\\begin{bmatrix} I_2 & C \\\\ 0 & I_2 \\end{bmatrix} = \\begin{bmatrix} I_2^2 + 0 & I_2 C + C I_2 \\\\ 0 & I_2^2 \\end{bmatrix} = \\begin{bmatrix} I_2 & 2C \\\\ 0 & I_2 \\end{bmatrix}$.',
          '$2C = \\begin{bmatrix} 4 & -2 \\\\ 6 & 0 \\end{bmatrix}$ yerine yazılır.',
        ],
        answer: String.raw`$M^2 = \begin{bmatrix} 1 & 0 & 4 & -2 \\ 0 & 1 & 6 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}$.`,
      },
    ],
  },
  {
    id: 'ch1-t6',
    chapterId: 'ch1',
    number: '1.6',
    title: 'Vektörler, Norm ve Birim Vektörler',
    shortSummary: 'İki, üç ve n-boyutlu uzayda vektör işlemleri, uzunluk ve standart birim vektörler.',
    pdfPages: 'PDF s. 21–33',
    blocks: [
      {
        type: 'paragraph',
        text: 'Bir **vektör**, hem büyüklüğü (uzunluğu) hem de yönü olan matematiksel nesnedir. Cebirsel olarak $\\mathbb{R}^n$ uzayındaki bir vektör $n$ adet reel sayının sıralı $n$-lisi (satır veya sütun matris) olarak yazılır: $\\mathbf{x} = (x_1, x_2, \\dots, x_n)$.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'ℝⁿ Uzayında Eşitlik ve Temel İşlemler',
        body: [
          '$\\mathbf{x} = (x_1, \\dots, x_n)$, $\\mathbf{y} = (y_1, \\dots, y_n) \\in \\mathbb{R}^n$ ve $c \\in \\mathbb{R}$ olmak üzere:',
        ],
        latex: String.raw`\begin{aligned}
\mathbf{x} = \mathbf{y} &\iff x_i = y_i \quad (\forall i = 1,\dots,n) \\
\mathbf{x} + \mathbf{y} &= (x_1 + y_1, \dots, x_n + y_n) \\
\mathbf{x} - \mathbf{y} &= (x_1 - y_1, \dots, x_n - y_n) \\
c\mathbf{x} &= (cx_1, \dots, cx_n)
\end{aligned}`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'ℝⁿ Vektör İşlemlerinin 8 Özelliği',
        body: [
          'Her $\\mathbf{x}, \\mathbf{y}, \\mathbf{z} \\in \\mathbb{R}^n$ ve $r, s \\in \\mathbb{R}$ için:',
        ],
        latex: String.raw`\begin{aligned}
\text{(i)}\ & \mathbf{x}+\mathbf{y}=\mathbf{y}+\mathbf{x} & \text{(v)}\ & r(\mathbf{x}+\mathbf{y})=r\mathbf{x}+r\mathbf{y} \\
\text{(ii)}\ & (\mathbf{x}+\mathbf{y})+\mathbf{z}=\mathbf{x}+(\mathbf{y}+\mathbf{z}) & \text{(vi)}\ & (r+s)\mathbf{x}=r\mathbf{x}+s\mathbf{x} \\
\text{(iii)}\ & \mathbf{x}+\mathbf{0}=\mathbf{0}+\mathbf{x}=\mathbf{x} & \text{(vii)}\ & (rs)\mathbf{x}=r(s\mathbf{x}) \\
\text{(iv)}\ & \mathbf{x}+(-\mathbf{x})=\mathbf{0} & \text{(viii)}\ & 1\cdot\mathbf{x}=\mathbf{x}
\end{aligned}`,
      },
      {
        type: 'paragraph',
        text: '$\\mathbb{R}^2$’de vektör toplamı geometrik olarak **paralelkenar kuralı** veya **uç uca ekleme** yöntemiyle bulunur. Çıkarma işlemi $\\mathbf{x} - \\mathbf{y} = \\mathbf{x} + (-\\mathbf{y})$ olarak tanımlanır.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Norm (Uzunluk), Uzaklık ve Birim Vektör',
        body: [
          '$\\mathbf{x} = (x_1, x_2, \\dots, x_n) \\in \\mathbb{R}^n$ vektörünün **Öklid normu (uzunluğu)** ve iki $\\mathbf{x}, \\mathbf{y} \\in \\mathbb{R}^n$ noktası/vektörü arasındaki **Öklid uzaklığı** aşağıda verilir:',
          'Normu $1$ olan vektöre **birim vektör** denir. Sıfırdan farklı herhangi bir $\\mathbf{x}$ vektörünü kendi normuna bölerek aynı yönde birim vektör elde etme işlemine **normalleştirme** denir.',
        ],
        latex: String.raw`\|\mathbf{x}\| = \sqrt{x_1^2 + x_2^2 + \cdots + x_n^2}, \qquad d(\mathbf{x}, \mathbf{y}) = \|\mathbf{x} - \mathbf{y}\|, \qquad \mathbf{u} = \frac{1}{\|\mathbf{x}\|}\mathbf{x}`,
      },
      {
        type: 'callout',
        kind: 'property',
        title: 'Norm Özellikleri ve Standart Birim Vektörler',
        body: [
          '- $\\|\\mathbf{x}\\| \\ge 0$ ve $\\|\\mathbf{x}\\| = 0 \\iff \\mathbf{x} = \\mathbf{0}$.',
          '- $\\|c\\mathbf{x}\\| = |c| \\cdot \\|\\mathbf{x}\\|$.',
          '- $\\mathbb{R}^n$’in **standart birim vektörleri** $\\mathbf{e}_1 = (1,0,\\dots,0), \\mathbf{e}_2 = (0,1,\\dots,0), \\dots, \\mathbf{e}_n = (0,\\dots,0,1)$ olup her vektör $\\mathbf{x} = x_1\\mathbf{e}_1 + x_2\\mathbf{e}_2 + \\cdots + x_n\\mathbf{e}_n$ biçiminde tek olarak yazılır.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch1-t6-ex-01',
        title: 'Normalleştirme (Birim Vektör Bulma)',
        problem: String.raw`$\mathbf{v} = (2, -6, 3) \in \mathbb{R}^3$ vektörünün normunu ve aynı yöndeki birim vektörünü bulunuz.`,
        steps: [
          'Norm: $\\|\\mathbf{v}\\| = \\sqrt{2^2 + (-6)^2 + 3^2} = \\sqrt{4 + 36 + 9} = \\sqrt{49} = 7$.',
          'Aynı yöndeki birim vektör: $\\mathbf{u} = \\frac{1}{7}(2, -6, 3) = \\left(\\frac{2}{7}, -\\frac{6}{7}, \\frac{3}{7}\\right)$.',
          'Sağlama: $\\|\\mathbf{u}\\| = \\sqrt{\\frac{4+36+9}{49}} = \\sqrt{1} = 1$.',
        ],
        finalAnswer: String.raw`$\|\mathbf{v}\| = 7$ ve $\mathbf{u} = \left(\frac{2}{7}, -\frac{6}{7}, \frac{3}{7}\right)$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch1-t6-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$\mathbf{x} = (1, -2, 2, 0)$ ve $\mathbf{y} = (-3, 0, 2, 4)$ vektörleri için $\|2\mathbf{x} + \mathbf{y}\|$ değerini hesaplayınız.`,
        hint: 'Önce $2\\mathbf{x} + \\mathbf{y}$ bileşenlerini hesaplayın, ardından norm formülünü uygulayın.',
        steps: [
          '$2\\mathbf{x} = (2, -4, 4, 0)$.',
          '$2\\mathbf{x} + \\mathbf{y} = (2-3, -4+0, 4+2, 0+4) = (-1, -4, 6, 4)$.',
          '$\\|2\\mathbf{x} + \\mathbf{y}\\| = \\sqrt{(-1)^2 + (-4)^2 + 6^2 + 4^2} = \\sqrt{1 + 16 + 36 + 16} = \\sqrt{69}$.',
        ],
        answer: String.raw`$\sqrt{69}$.`,
      },
    ],
  },
];
