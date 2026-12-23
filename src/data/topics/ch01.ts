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
        text: 'Bir sınıftaki öğrencilerin farklı sınavlardan aldığı notları, bir görüntünün piksel parlaklıklarını ya da bir denklem sisteminin katsayılarını düşünün. Bu verileri anlamlı tutan şey yalnızca sayılar değil, her sayının **bulunduğu konumdur**. Lineer cebirde verileri, denklem sistemlerini ve geometrik dönüşümleri düzenlediğimiz bu dikdörtgen sayı tablolarına **matris** denir.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Matris ve Mertebe',
        body: [
          '$m$ satır ve $n$ sütundan oluşan dikdörtgen sayı dizilişine $m \\times n$ mertebesinden (tipinden) bir **matris** denir. Mertebe her zaman **"satır $\\times$ sütun"** sırasıyla okunur.',
          'Matrisler genellikle büyük harflerle ($A, B, C$), elemanları ise küçük harf ve çift indis ile ($a_{ij}$: $i$. satır, $j$. sütun elemanı) gösterilir.',
        ],
        latex: String.raw`A = [a_{ij}]_{m\times n} = \begin{bmatrix} a_{11} & a_{12} & \cdots & a_{1n} \\ a_{21} & a_{22} & \cdots & a_{2n} \\ \vdots & \vdots & \ddots & \vdots \\ a_{m1} & a_{m2} & \cdots & a_{mn} \end{bmatrix}`,
      },
      {
        type: 'heading',
        text: 'İndis Okuma: Küçük Bir 2×3 Örnek',
      },
      {
        type: 'formula',
        latex: String.raw`P = \begin{bmatrix} 4 & -1 & 6 \\ 0 & 3 & -2 \end{bmatrix}_{2\times 3} \quad \Longrightarrow \quad p_{11} = 4, \; p_{13} = 6, \; p_{21} = 0, \; p_{23} = -2`,
        caption: String.raw`İlk indis satırı, ikinci indis sütunu gösterir: $p_{13}$ elemanı 1. satır 3. sütundadır ($6$). Sadece $2$ satır olduğundan $p_{31}$ diye bir eleman yoktur.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Matrislerin Eşitliği',
        body: [
          '$A = [a_{ij}]$ ve $B = [b_{ij}]$ matrislerinin eşit olması için iki şartın birlikte sağlanması gerekir: her ikisi de **aynı mertebeden** ($m \\times n$) olmalı ve karşılıklı tüm elemanları eşit olmalıdır ($a_{ij} = b_{ij}$, her $i, j$ için).',
          String.raw`Örneğin $\begin{bmatrix} 1 & 2 \end{bmatrix}$ ($1 \times 2$) ile $\begin{bmatrix} 1 \\ 2 \end{bmatrix}$ ($2 \times 1$) aynı sayıları içerse de mertebeleri farklı olduğu için **eşit değildir**.`,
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
          ['Sıfır matrisi', 'Bütün elemanları $0$ olan matris ($a_{ij}=0$)', String.raw`$0_{2\times 2} = \begin{bmatrix}0&0\\0&0\end{bmatrix}$`],
          ['Satır matrisi', 'Yalnız $1$ satırdan oluşan matris ($1 \\times n$)', String.raw`$\begin{bmatrix}4 & -1 & 7\end{bmatrix}$`],
          ['Sütun matrisi', 'Yalnız $1$ sütundan oluşan matris ($m \\times 1$)', String.raw`$\begin{bmatrix}2\\-3\\5\end{bmatrix}$`],
          ['Kare matris', 'Satır ve sütun sayısı eşit ($m = n$)', '$n$. mertebeden kare matris'],
          ['Üst üçgen matris', 'Kare matriste esas köşegenin altı sıfır ($i > j \\Rightarrow a_{ij}=0$)', String.raw`$\begin{bmatrix}3&-2\\0&5\end{bmatrix}$`],
          ['Alt üçgen matris', 'Kare matriste esas köşegenin üstü sıfır ($i < j \\Rightarrow a_{ij}=0$)', String.raw`$\begin{bmatrix}4&0\\7&-1\end{bmatrix}$`],
          ['Köşegen (diyagonal) matris', 'Esas köşegen dışındaki tüm elemanlar sıfır ($i \\ne j \\Rightarrow a_{ij}=0$)', String.raw`$\begin{bmatrix}2&0&0\\0&-5&0\\0&0&6\end{bmatrix}$`],
          ['Skaler matris', 'Köşegen elemanlarının tamamı aynı $c$ sabiti olan köşegen matris', '$c I_n$'],
          ['Birim matris ($I_n$)', 'Köşegen elemanları $1$, diğerleri $0$ olan kare matris', String.raw`$I_2 = \begin{bmatrix}1&0\\0&1\end{bmatrix}$`],
        ],
        caption: String.raw`Özel durum ilişkisi: Köşegen matrislerin hem altı hem üstü sıfır olduğundan her köşegen matris **hem üst üçgen hem alt üçgendir**. Skaler matris bunun eşit köşegenli özel hâli, birim matris ise $c = 1$ durumudur. Tek sayılık $[7]$ de geçerli bir $1 \times 1$ matristir.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Esas Köşegen ve Matrisin İzi (Trace)',
        body: [
          'Sol üstten sağ alta inen $a_{11}, a_{22}, \\dots, a_{nn}$ elemanları **esas köşegen (asli köşegen)** elemanlarıdır. Bu köşegenin son elemana düzgünce ulaşabilmesi için satır ve sütun sayılarının eşit olması gerekir; bu yüzden **iz (trace) yalnızca kare matrisler için tanımlıdır**.',
          String.raw`Örneğin $Q = \begin{bmatrix} 2 & 5 \\ -3 & 4 \end{bmatrix}$ için köşegen dışı $5$ ve $-3$ ihmal edilir; $\operatorname{iz}(Q) = 2 + 4 = 6$ olur.`,
        ],
        latex: String.raw`\operatorname{iz}(A) = a_{11} + a_{22} + \cdots + a_{nn} = \sum_{i=1}^{n} a_{ii}`,
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Hızlı Kontrol Listesi ve Sık Yapılan Hatalar',
        body: [
          '- **Sıra hatası:** $3 \\times 2$ matriste $3$ satır, $2$ sütun vardır; sütun sayısını başa yazmayın.',
          '- **İndis karışıklığı:** $a_{12}$ ile $a_{21}$ farklı kutuları gösterir (yalnızca $a_{11}, a_{22}$ gibi köşegen elemanlarında indisler eşittir).',
          '- **İz uyarısı:** Dikdörtgen (kare olmayan) bir matriste iz sorulamaz; üst veya alt üçgen matriste köşegendeki sıfırlar serbesttir, zorunlu sıfırlar köşegenin dışındadır.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch1-t1-ex-01',
        title: 'Matris Eşitliğinden Bilinmeyenleri Bulma',
        problem: String.raw`$$A = \begin{bmatrix} x + 2 & 3y - 1 \\ 4 & z^2 \end{bmatrix}, \quad B = \begin{bmatrix} 7 & 8 \\ 4 & 9 \end{bmatrix}$$ olmak üzere $A = B$ ise $x, y$ ve $z$ değerlerini bulunuz.`,
        steps: [
          'Matris eşitliği kuralına göre iki matris de aynı mertebede ($2 \\times 2$) olduğundan karşılıklı tüm elemanlar ($a_{ij} = b_{ij}$) eşit olmalıdır.',
          '$(1,1)$ konumundan: $x + 2 = 7 \\Rightarrow x = 7 - 2 = 5$.',
          '$(1,2)$ konumundan: $3y - 1 = 8 \\Rightarrow 3y = 8 + 1 = 9 \\Rightarrow y = \\frac{9}{3} = 3$.',
          '$(2,2)$ konumundan: $z^2 = 9$. Hem $3^2 = 9$ hem $(-3)^2 = 9$ olduğundan iki kök vardır: $z = 3$ veya $z = -3$.',
          '$(2,1)$ konumunu kontrol edelim: $a_{21} = 4 = b_{21}$ koşulu zaten sağlanmaktadır.',
        ],
        finalAnswer: '$x = 5$, $y = 3$, $z = \\pm 3$.',
      },
      {
        id: 'ch1-t1-ex-02',
        title: 'Matrisin Türünü ve İzini Belirleme',
        problem: String.raw`$$M = \begin{bmatrix} 5 & -2 & 8 \\ 0 & -1 & 4 \\ 0 & 0 & 3 \end{bmatrix}$$ matrisinin mertebesini, türünü ve izini bulunuz.`,
        steps: [
          'Satır ($3$) ve sütun ($3$) sayılarını saydığımızda mertebe $3 \\times 3$ olur; satır = sütun olduğundan $M$ bir **kare matristir**.',
          'Esas köşegenin altındaki ($i > j$) elemanları kontrol ederiz: $m_{21} = 0$, $m_{31} = 0$, $m_{32} = 0$. Tanım gereği $M$ bir **üst üçgen matristir**.',
          'İz formülü yalnızca kare matrislerde geçerlidir: $\\operatorname{iz}(M) = m_{11} + m_{22} + m_{33} = 5 + (-1) + 3 = 4 + 3 = 7$.',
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
          'Köşegen dışındaki tüm elemanlar zaten $0$ olduğu için $K$ bir köşegen matristir.',
          'Skaler matris tanımına göre esas köşegendeki tüm elemanlar birbirine eşit olmalıdır: $a - 3 = 2b + 1 = 7$.',
          'Her ifadeyi $7$’ye eşitleriz: $a - 3 = 7 \\Rightarrow a = 7 + 3 = 10$ ve $2b + 1 = 7 \\Rightarrow 2b = 7 - 1 = 6 \\Rightarrow b = \\frac{6}{2} = 3$.',
          'Böylece $K = 7I_3$ olur. İz formülünden: $\\operatorname{iz}(K) = 7 + 7 + 7 = 21$.',
        ],
        answer: '$a = 10$, $b = 3$ ve $\\operatorname{iz}(K) = 21$.',
      },
      {
        id: 'ch1-t1-try-02',
        difficulty: 'Orta',
        prompt: String.raw`Elemanları $a_{ij} = 2i - j^2$ kuralıyla tanımlanan $2 \times 3$ tipindeki $A$ matrisini yazınız.`,
        hint: '$i \\in \\{1, 2\\}$ satır indisini, $j \\in \\{1, 2, 3\\}$ sütun indisini gösterir.',
        steps: [
          '$2 \\times 3$ boyutunda bir matriste $i \\in \\{1, 2\\}$ (satır) ve $j \\in \\{1, 2, 3\\}$ (sütun) değerlerini $a_{ij} = 2i - j^2$ kuralına tek tek koyarız.',
          '1. satır ($i=1$): $a_{11} = 2(1) - 1^2 = 2 - 1 = 1$, $a_{12} = 2(1) - 2^2 = 2 - 4 = -2$, $a_{13} = 2(1) - 3^2 = 2 - 9 = -7$.',
          '2. satır ($i=2$): $a_{21} = 2(2) - 1^2 = 4 - 1 = 3$, $a_{22} = 2(2) - 2^2 = 4 - 4 = 0$, $a_{23} = 2(2) - 3^2 = 4 - 9 = -5$.',
          'Bulunan her değeri kendi (satır, sütun) konumuna yerleştirerek $A$ matrisini yazarız.',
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
        text: 'Bir mağazanın Ocak ve Şubat ayı satış tablolarını toplamak istediğinizi düşünün: her ürünün (satır) her şubedeki (sütun) satışını karşılıklı olarak eklersiniz. İki tablodan birinde fazladan satır veya sütun varsa eşleşmeyen kutular açıkta kalır. İşte bu nedenle matrislerde toplama ve çıkarma **yalnızca aynı mertebeden** matrisler arasında tanımlıdır.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Toplama, Çıkarma ve Skaler ile Çarpma',
        body: [
          '$A = [a_{ij}]$ ve $B = [b_{ij}]$ aynı $m \\times n$ mertebeden matrisler, $\\lambda \\in \\mathbb{R}$ bir skaler (reel sayı) olsun. Her işlem kutu kutu (eleman bazlı) yapılır ve sonuç aynı $m \\times n$ mertebesinde kalır:',
        ],
        latex: String.raw`\begin{aligned}
\text{Toplama:} &\quad A + B = [a_{ij} + b_{ij}] \\
\text{Çıkarma:} &\quad A - B = [a_{ij} - b_{ij}] \\
\text{Skalerle çarpma:} &\quad \lambda A = [\lambda a_{ij}]
\end{aligned}`,
      },
      {
        type: 'paragraph',
        text: 'Skaler çarpımı bir **ölçekleme** gibi düşünebilirsiniz: $2A$ tüm elemanları iki katına büyütür, $0 \\cdot A$ bütün kutuları sıfırlayarak $0_{m \\times n}$ sıfır matrisini üretir, $(-1)A = -A$ ise her elemanın işaretini çevirerek $A$ matrisinin **negatifini (toplamaya göre tersini)** verir ve $A + (-A) = 0$ eşitliğini sağlar.',
      },
      {
        type: 'formula',
        latex: String.raw`\begin{bmatrix} 1 & 3 \\ -2 & 4 \end{bmatrix} + 2\begin{bmatrix} 5 & -1 \\ 2 & 0 \end{bmatrix} = \begin{bmatrix} 1 & 3 \\ -2 & 4 \end{bmatrix} + \begin{bmatrix} 10 & -2 \\ 4 & 0 \end{bmatrix} = \begin{bmatrix} 11 & 1 \\ 2 & 4 \end{bmatrix}`,
        caption: 'Önce skaler çarpımı tüm elemanlara dağıt, sonra aynı konumdaki sayıları topla.',
      },
      {
        type: 'callout',
        kind: 'property',
        title: 'Toplama ve Skaler Çarpımın Temel Özellikleri',
        body: [
          '$A, B, C$ aynı mertebeden matrisler ve $r, s \\in \\mathbb{R}$ skalerler olmak üzere bildiğimiz sayı aritmetiğinin tüm temel kuralları burada da geçerlidir:',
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
        type: 'heading',
        text: 'Matris Denklemlerinde Çözüm Mantığı',
      },
      {
        type: 'paragraph',
        text: 'Bilinmeyeni $X$ matrisi olan $2X + A = B$ gibi denklemler, lise cebirindeki $2x + a = b$ denklemleriyle aynı mantıkla çözülür: önce bilinen matrisi karşıya atıp $2X = B - A$ yazın, ardından her iki tarafı $\\frac{1}{2}$ skaleriyle çarparak $X = \\frac{1}{2}(B - A)$ elde edin. Bu yöntemde $X$, mutlaka $A$ ve $B$ ile aynı mertebede olmalıdır.',
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Sık Yapılan Hatalar ve Kontrol Listesi',
        body: [
          '- **Mertebe uyuşmazlığı:** Örneğin $2 \\times 3$ tipinde bir matris ile $3 \\times 2$ tipinde bir matris **toplanamaz ve çıkarılamaz**. (Her matris ise herhangi bir reel skaler ile çarpılabilir.)',
          '- **İşaret dağıtmayı unutma:** $-(A - B)$ ifadesi $-A + B$ verir; eksi işaretini yalnızca ilk elemana değil **tüm elemanlara** uygulayın.',
          '- **Tek satır/sütun hatası:** Skaler çarpımda $\\lambda$ sayısını sadece bir satıra ya da köşegene değil, matrisin her kutusuna dağıtın.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch1-t2-ex-01',
        title: 'Lineer Birleşim Hesabı',
        problem: String.raw`$$A = \begin{bmatrix} 2 & -1 & 3 \\ 0 & 4 & -2 \end{bmatrix}, \quad B = \begin{bmatrix} -1 & 5 & 1 \\ 3 & -2 & 6 \end{bmatrix}$$ olduğuna göre $3A - 2B$ matrisini bulunuz.`,
        steps: [
          'Her iki matris de $2 \\times 3$ olduğundan $3A - 2B$ işlemi tanımlıdır. Önce skaler çarpım kuralını ($\\lambda A = [\\lambda a_{ij}]$) uygularız.',
          String.raw`$3A = \begin{bmatrix} 3(2) & 3(-1) & 3(3) \\ 3(0) & 3(4) & 3(-2) \end{bmatrix} = \begin{bmatrix} 6 & -3 & 9 \\ 0 & 12 & -6 \end{bmatrix}$.`,
          String.raw`$2B = \begin{bmatrix} 2(-1) & 2(5) & 2(1) \\ 2(3) & 2(-2) & 2(6) \end{bmatrix} = \begin{bmatrix} -2 & 10 & 2 \\ 6 & -4 & 12 \end{bmatrix}$.`,
          'Şimdi karşılıklı elemanları çıkarırız ($(3A)_{ij} - (2B)_{ij}$). 1. satır: $6 - (-2) = 8$, $-3 - 10 = -13$, $9 - 2 = 7$. 2. satır: $0 - 6 = -6$, $12 - (-4) = 16$, $-6 - 12 = -18$.',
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
          'Normal denklem çözer gibi $2X$’i yalnız bırakmak için bilinen matrisi her iki taraftan çıkarırız ($2X = B - A$).',
          String.raw`Kutu kutu çıkarma yaparız: $2X = \begin{bmatrix} 10 - 4 & 4 - (-2) \\ -2 - 6 & 8 - 0 \end{bmatrix} = \begin{bmatrix} 6 & 6 \\ -8 & 8 \end{bmatrix}$.`,
          String.raw`İki tarafı $\frac{1}{2}$ skaleriyle çarparız (her elemanı $2$’ye böleriz): $X = \begin{bmatrix} 6/2 & 6/2 \\ -8/2 & 8/2 \end{bmatrix} = \begin{bmatrix} 3 & 3 \\ -4 & 4 \end{bmatrix}$.`,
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
        type: 'paragraph',
        text: 'Bir matrisin **esas köşegenini iğneyle sabitleyip** kâğıdı o çizgi boyunca çevirdiğinizi düşünün: 1. satır 1. sütuna, 2. satır 2. sütuna döner. Dikdörtgen bir tablo böylece yan yatar; $m \\times n$ boyutu $n \\times m$ olur. İşte bu işleme **transpoz (devrik) alma** denir.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Transpoz (Devrik) Matris',
        body: [
          '$A = [a_{ij}]$ $m \\times n$ mertebeden bir matris olsun. $A$ matrisinin satırlarını sütun, sütunlarını satır yaparak elde edilen $n \\times m$ mertebeden matrise $A$ matrisinin **transpozu** denir ve $A^T$ ile gösterilir. Yani $(A^T)_{ij} = a_{ji}$ olur.',
        ],
      },
      {
        type: 'formula',
        latex: String.raw`A = \begin{bmatrix} 2 & 5 & -1 \\ 0 & 3 & 4 \end{bmatrix}_{2\times 3} \quad \Longrightarrow \quad A^T = \begin{bmatrix} 2 & 0 \\ 5 & 3 \\ -1 & 4 \end{bmatrix}_{3\times 2}`,
        caption: String.raw`1. satır $(2, 5, -1)$ artık 1. sütun, 2. satır $(0, 3, 4)$ ise 2. sütun oldu.`,
      },
      {
        type: 'callout',
        kind: 'property',
        title: 'Transpozun Temel Özellikleri',
        body: [
          'Uygun mertebeden $A, B$ matrisleri ve $\\lambda \\in \\mathbb{R}$ skaleri için aşağıdaki kurallar geçerlidir. Özellikle **çarpımda sıranın tersine döndüğüne** dikkat edin: örneğin $A$ ($2 \\times 3$) ve $B$ ($3 \\times 4$) için $AB$ ($2 \\times 4$) olduğundan $(AB)^T$ ($4 \\times 2$) boyutundadır. $A^T B^T$ yazmaya kalksak $(3 \\times 2)(4 \\times 3)$ tanımsız olur; doğru boyut yalnızca $B^T A^T$ ile $(4 \\times 3)(3 \\times 2) = 4 \\times 2$ şeklinde tutar.',
        ],
        latex: String.raw`\begin{aligned}
\text{1. Çift transpoz:} &\quad (A^T)^T = A \\
\text{2. Toplamın transpozu:} &\quad (A + B)^T = A^T + B^T \\
\text{3. Skaler katın transpozu:} &\quad (\lambda A)^T = \lambda A^T \\
\text{4. Çarpımın transpozu (sıra döner!):} &\quad (AB)^T = B^T A^T
\end{aligned}`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Simetrik ve Ters Simetrik Matris',
        body: [
          'Bir matrisin kendisiyle transpozunun eşitliğinden bahsedebilmek için önce boyutları aynı olmalıdır; yani bu tanımlar **yalnızca kare matrisler** için anlamlıdır:',
          '- $A^T = A$ ise (yani $a_{ij} = a_{ji}$) $A$ matrisine **simetrik matris** denir. Esas köşegene göre ayna simetrisi vardır.',
          '- $A^T = -A$ ise (yani $a_{ij} = -a_{ji}$) $A$ matrisine **ters simetrik (antisimetrik) matris** denir. Bu eşitlikte $i = j$ yazarsak $a_{ii} = -a_{ii} \\Rightarrow 2a_{ii} = 0 \\Rightarrow a_{ii} = 0$ çıkar. Bu yüzden **ters simetrik bir matrisin esas köşegen elemanlarının tamamı sıfır olmak zorundadır.**',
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
        title: 'Yararlı Ayrıştırma (Her Kare Matrisin Gizli Simetrisi)',
        body: [
          'Herhangi bir $A$ kare matrisi tek bir biçimde bir simetrik ve bir ters simetrik matrisin toplamı olarak yazılabilir:',
          'Mantığı çok basittir: $A + A^T$ karşılıklı elemanları ($a_{ij}$ ile $a_{ji}$) toplayarak eşitler (simetrik parça), $A - A^T$ ise köşegendeki elemanları yok edip karşılıklı elemanları zıt işaretli yapar (ters simetrik parça). İkisini toplayıp $2$’ye böldüğünüzde $A^T$’ler sadeleşir ve geriye tekrar $A$ kalır.',
        ],
        latex: String.raw`A = \underbrace{\frac{1}{2}(A + A^T)}_{\text{simetrik } (S)} + \underbrace{\frac{1}{2}(A - A^T)}_{\text{ters simetrik } (K)}`,
      },
      {
        type: 'list',
        items: [
          '**Simetrik testi:** Kare matris mi? Esas köşegene göre karşılıklı sayılar birebir aynı mı ($a_{ij} = a_{ji}$)?',
          '**Ters simetrik testi:** Kare matris mi? Köşegendeki **her** eleman $0$ mı? Karşılıklı elemanlar zıt işaretli mi ($a_{ij} = -a_{ji}$)?',
          '**Çarpım transpozu:** $(AB)^T$ yazarken harflerin yerini çevirmeyi unutmayın: $(AB)^T = B^T A^T$.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch1-t3-ex-01',
        title: 'Simetrik ve Ters Simetrik Parçalarına Ayırma',
        problem: String.raw`$$A = \begin{bmatrix} 4 & 7 \\ 1 & -2 \end{bmatrix}$$ matrisini bir simetrik ($S$) ve bir ters simetrik ($K$) matrisin toplamı olarak yazınız.`,
        steps: [
          String.raw`Ayrıştırma formülü $S = \frac{1}{2}(A + A^T)$ ve $K = \frac{1}{2}(A - A^T)$ şeklindedir. Önce satırları sütun yaparak $A^T = \begin{bmatrix} 4 & 1 \\ 7 & -2 \end{bmatrix}$ buluruz.`,
          String.raw`Simetrik parça: $A + A^T = \begin{bmatrix} 4+4 & 7+1 \\ 1+7 & -2+(-2) \end{bmatrix} = \begin{bmatrix} 8 & 8 \\ 8 & -4 \end{bmatrix}$, ardından $\frac{1}{2}$ ile çarparız: $S = \begin{bmatrix} 4 & 4 \\ 4 & -2 \end{bmatrix}$. Gerçekten $S^T = S$.`,
          String.raw`Ters simetrik parça: $A - A^T = \begin{bmatrix} 4-4 & 7-1 \\ 1-7 & -2-(-2) \end{bmatrix} = \begin{bmatrix} 0 & 6 \\ -6 & 0 \end{bmatrix}$, ardından $\frac{1}{2}$ ile çarparız: $K = \begin{bmatrix} 0 & 3 \\ -3 & 0 \end{bmatrix}$. Gerçekten $K^T = -K$ ve köşegen sıfırdır.`,
          String.raw`Sağlama: $S + K = \begin{bmatrix} 4+0 & 4+3 \\ 4+(-3) & -2+0 \end{bmatrix} = \begin{bmatrix} 4 & 7 \\ 1 & -2 \end{bmatrix} = A$.`,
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
          'Ters simetrik koşulu ($T^T = -T$) iki kural verir: esas köşegen sıfırdır ($t_{ii} = 0$) ve simetrik konumlar zıt işaretlidir ($t_{ij} = -t_{ji}$).',
          'Esas köşegeni sıfıra eşitleriz: $t_{11} = a - 2 = 0 \\Rightarrow a = 2$ ve $t_{33} = d = 0$ ($t_{22} = 0$ zaten sağlanıyor).',
          '$(2,1)$ ve $(1,2)$ konumlarından: $t_{21} = -t_{12} \\Rightarrow b + 1 = -5 \\Rightarrow b = -5 - 1 = -6$.',
          '$(1,3)$ ve $(3,1)$ konumlarından: $t_{13} = -t_{31} \\Rightarrow -c = -3 \\Rightarrow c = 3$. ($(2,3)$ ve $(3,2)$ için $4 = -(-4)$ zaten sağlanır.)',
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
        type: 'paragraph',
        text: 'Matris çarpımı toplama gibi kutu kutu **yapılmaz**. Bunun nedeni matrislerin doğrusal dönüşümleri ve denklem sistemlerini temsil etmesidir. Temel kural **“satır, sütunla buluşur”** mantığıdır: sonuçtaki $c_{ij}$ elemanını bulmak için soldaki matrisin $i$. satırını sağdaki matrisin $j$. sütunuyla sırayla çarpıp toplarsınız.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Matris Çarpımı ve Boyut Kontrolü',
        body: [
          '$A$ matrisi $n \\times m$ ve $B$ matrisi $m \\times k$ mertebesinde olsun. Boyutları yan yana yazın: $(n \\times \\mathbf{m})(\\mathbf{m} \\times k) \\to (n \\times k)$. **İçteki sayılar ($m$) eşit olmalı** (yoksa satır ve sütun elemanları eşleşmez); **dıştaki sayılar ($n \\times k$)** ise sonucun mertebesini verir.',
        ],
        latex: String.raw`c_{ij} = \sum_{r=1}^{m} a_{ir} b_{rj} = a_{i1}b_{1j} + a_{i2}b_{2j} + \cdots + a_{im}b_{mj}`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
A B &= \begin{bmatrix} 1 & 0 \\ 2 & 1 \end{bmatrix}\begin{bmatrix} 1 & 3 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 1 & 3 \\ 2 & 7 \end{bmatrix} \\
B A &= \begin{bmatrix} 1 & 3 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 2 & 1 \end{bmatrix} = \begin{bmatrix} 7 & 3 \\ 2 & 1 \end{bmatrix} \qquad (AB \ne BA)
\end{aligned}`,
        caption: 'Çarpımın sırası sonucu tamamen değiştirir: soldaki $AB$, sağdaki $BA$ matrisine eşit değildir.',
      },
      {
        type: 'callout',
        kind: 'property',
        title: 'Matris Çarpımının Özellikleri, Değişmeli Matrisler ve Kuvvetler',
        body: [
          'Uygun mertebeden matrisler için:',
          '- $A(BC) = (AB)C$ (birleşme özelliği) ve $A(B+C) = AB + AC$, $(A+B)C = AC + BC$ (dağılma özellikleri).',
          '- $A I_m = A$ ve $I_n A = A$ (birim matris etkisiz elemandır).',
          '- **Değişmeli (komütatif) matrisler:** Genel olarak $AB \\ne BA$ olsa da özel olarak $AB = BA$ eşitliğini sağlayan $A$ ve $B$ kare matrislerine **değişmeli matrisler** denir.',
          '- **Matris kuvvetleri:** $A$ bir $n \\times n$ kare matris ve $p, q$ negatif olmayan tam sayılar olmak üzere $A^0 = I_n$, $A^1 = A$, $A^p = \\underbrace{A \\cdots A}_{p\\text{ kez}}$ tanımlanır. Üs kuralları geçerlidir: $A^p A^q = A^{p+q}$ ve $(A^p)^q = A^{pq}$.',
        ],
      },
      {
        type: 'paragraph',
        text: String.raw`Reel sayılardan alışık olduğumuz iki kural daha matrislerde bozulur:
- **Sıfır bölenler:** $M = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ ve $N = \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}$ sıfırdan farklı oldukları hâlde $MN = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$ çıkar.
- **Sadeleştirme kuralı geçersizdir:** Aynı $M$ için $P = \begin{bmatrix} 2 & 3 \\ 1 & 5 \end{bmatrix}$ ve $Q = \begin{bmatrix} 2 & 3 \\ 9 & 7 \end{bmatrix}$ alalım. İkisinin de 2. satırı sıfırlandığından $MP = MQ = \begin{bmatrix} 2 & 3 \\ 0 & 0 \end{bmatrix}$ olur, oysa $P \ne Q$!`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Ters Matris (Regüler ve Singüler Matris)',
        body: [
          'Sayılarda $5$ ile çarpmayı geri alan işlem $\\frac{1}{5}$ ile çarpmaktır ($5 \\cdot \\frac{1}{5} = 1$). Matrislerde de kare bir $A$ matrisinin etkisini geri alan ve $AB = BA = I_n$ eşitliğini sağlayan bir $B$ matrisi varsa $B$’ye $A$’nın **tersi** denir ve $A^{-1}$ ile gösterilir.',
          'Tersi olan matrise **terslenebilir (regüler / singüler olmayan)**, tersi olmayan matrise (örneğin yukarıdaki gibi bilgiyi ezip sıfırlayan $M$ matrisine) **singüler (terslenemeyen)** matris denir. Bir matrisin tersi varsa **tektir**.',
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: '2×2 Matrisin Tersi',
        body: [
          String.raw`$A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$ matrisinin terslenebilir olması için gerek ve yeter koşul $ad - bc \ne 0$ olmasıdır. Çünkü formülde doğrudan $ad - bc$ sayısına bölüyoruz; bu değer $0$ ise sıfıra bölme oluşur (satırlar birbirine paraleldir ve tersi alınamaz). Akılda tutma yolu: **esas köşegeni yer değiştir, yan köşegenin işaretini değiştir, $ad - bc$’ye böl.**`,
        ],
        latex: String.raw`A^{-1} = \frac{1}{ad - bc} \begin{bmatrix} d & -b \\ -c & a \end{bmatrix}`,
      },
      {
        type: 'list',
        items: [
          '$(A^{-1})^{-1} = A$',
          '$(AB)^{-1} = B^{-1}A^{-1}$ (**çorap-ayakkabı kuralı:** önce çorap $A$, sonra ayakkabı $B$ giyilir; geri alırken önce ayakkabı $B^{-1}$, sonra çorap $A^{-1}$ çıkarılır — **sıra tersine döner**)',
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
          'İki matris de $2 \\times 2$ olduğundan hem $AB$ hem $BA$ tanımlıdır ve $2 \\times 2$ çıkar. Her eleman için “satır $\\cdot$ sütun” kuralını ($c_{ij} = \\sum_r a_{ir}b_{rj}$) uygularız.',
          String.raw`$AB$ hesabında $A$’nın satırlarını $B$’nin sütunlarıyla eşleştiririz: $c_{11} = 2(1)+(-1)(-2) = 2+2 = 4$, $c_{12} = 2(4)+(-1)(5) = 8-5 = 3$, $c_{21} = 3(1)+0(-2) = 3+0 = 3$, $c_{22} = 3(4)+0(5) = 12+0 = 12 \Rightarrow AB = \begin{bmatrix} 4 & 3 \\ 3 & 12 \end{bmatrix}$.`,
          String.raw`$BA$ hesabında sırayı çevirip $B$’nin satırlarını $A$’nın sütunlarıyla eşleştiririz: $d_{11} = 1(2)+4(3) = 2+12 = 14$, $d_{12} = 1(-1)+4(0) = -1+0 = -1$, $d_{21} = (-2)(2)+5(3) = -4+15 = 11$, $d_{22} = (-2)(-1)+5(0) = 2+0 = 2 \Rightarrow BA = \begin{bmatrix} 14 & -1 \\ 11 & 2 \end{bmatrix}$.`,
          'Karşılıklı elemanlar farklı olduğundan (ör. $4 \\ne 14$) $AB \\ne BA$ sonucuna ulaşırız.',
        ],
        finalAnswer: String.raw`$AB = \begin{bmatrix} 4 & 3 \\ 3 & 12 \end{bmatrix}$, $BA = \begin{bmatrix} 14 & -1 \\ 11 & 2 \end{bmatrix}$ ($AB \ne BA$).`,
      },
      {
        id: 'ch1-t4-ex-02',
        title: '2×2 Ters Matris ve (AB)⁻¹ Kuralı',
        problem: String.raw`$$P = \begin{bmatrix} 3 & 2 \\ 4 & 3 \end{bmatrix}$$ matrisinin tersini bulup $P P^{-1} = I_2$ olduğunu doğrulayınız.`,
        steps: [
          'Önce $2 \\times 2$ terslenebilirlik şartını ($ad - bc \\ne 0$) $a=3, b=2, c=4, d=3$ ile kontrol ederiz: $ad - bc = 3(3) - 2(4) = 9 - 8 = 1 \\ne 0$, yani $P$ terslenebilirdir.',
          String.raw`$P^{-1} = \frac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$ formülünü uygularız (esas köşegeni yer değiştir, yan köşegeni eksi ile çarp, $1$’e böl): $P^{-1} = \frac{1}{1}\begin{bmatrix} 3 & -2 \\ -4 & 3 \end{bmatrix} = \begin{bmatrix} 3 & -2 \\ -4 & 3 \end{bmatrix}$.`,
          String.raw`Satır-sütun çarpımıyla $PP^{-1} = I_2$ doğrulaması: $(1,1): 3(3)+2(-4) = 9-8 = 1$, $(1,2): 3(-2)+2(3) = -6+6 = 0$, $(2,1): 4(3)+3(-4) = 12-12 = 0$, $(2,2): 4(-2)+3(3) = -8+9 = 1$.`,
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
          'Önce $A^{-1}$ için $ad - bc$ değerini hesaplarız ($a=2, b=5, c=1, d=3$): $ad - bc = 2(3) - 5(1) = 6 - 5 = 1 \\ne 0$.',
          String.raw`$2 \times 2$ ters formülünü uygularız: $A^{-1} = \frac{1}{1}\begin{bmatrix} 3 & -5 \\ -1 & 2 \end{bmatrix} = \begin{bmatrix} 3 & -5 \\ -1 & 2 \end{bmatrix}$.`,
          String.raw`Şimdi $c = 2 \ne 0$ için $(cA)^{-1} = c^{-1}A^{-1}$ kuralını kullanırız: $(2A)^{-1} = \frac{1}{2}A^{-1} = \begin{bmatrix} 3/2 & -5/2 \\ -1/2 & 2/2 \end{bmatrix} = \begin{bmatrix} 3/2 & -5/2 \\ -1/2 & 1 \end{bmatrix}$.`,
        ],
        answer: String.raw`$(2A)^{-1} = \begin{bmatrix} 3/2 & -5/2 \\ -1/2 & 1 \end{bmatrix}$.`,
      },
      {
        id: 'ch1-t4-try-02',
        difficulty: 'Temel',
        prompt: String.raw`Sıfırdan farklı $2 \times 2$ boyutlu $A = \begin{bmatrix} 2 & -4 \\ -1 & 2 \end{bmatrix}$ ve $B = \begin{bmatrix} 2 & 6 \\ 1 & 3 \end{bmatrix}$ matrisleri için $AB$ çarpımını hesaplayınız.`,
        steps: [
          'Satır-sütun çarpım kuralını ($c_{ij} = \\sum_r a_{ir}b_{rj}$) her dört eleman için uygularız (iki matrisin de sıfırdan farklı olduğuna dikkat edin).',
          '1. satır $\\cdot$ sütunlar: $c_{11} = 2(2) + (-4)(1) = 4 - 4 = 0$ ve $c_{12} = 2(6) + (-4)(3) = 12 - 12 = 0$.',
          '2. satır $\\cdot$ sütunlar: $c_{21} = (-1)(2) + 2(1) = -2 + 2 = 0$ ve $c_{22} = (-1)(6) + 2(3) = -6 + 6 = 0$.',
          'Tüm elemanlar $0$ çıktı; yani iki sıfırdan farklı matrisin çarpımı sıfır matrisi olabilir (sıfır bölen örneği).',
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
        text: 'Büyük bir $4 \\times 4$ veya $100 \\times 100$ matrisi tek tek çarpmak hem yorucu hem de hata risklidir. Eğer matris içinde geniş **sıfır ($0$)** veya **birim ($I$)** bölgeleri varsa, yatay ve dikey çizgiler çekerek onu küçük alt matrislere (bloklara) bölmek işlemi çok hızlandırır. Buna **parçalama** denir.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Blok Matris Gösterimi',
        body: [
          'Her $A_{ij}$ simgesi tek bir sayı değil, bir alt matris bloğudur:',
        ],
        latex: String.raw`A = \begin{bmatrix} A_{11} & A_{12} \\ A_{21} & A_{22} \end{bmatrix}`,
      },
      {
        type: 'paragraph',
        text: 'Blok çarpımında görsel uyum kontrolü çok kolaydır: **$A$’daki dikey bölme çizgileri, $B$’deki yatay bölme çizgileriyle birebir aynı desenle hizalanmalıdır.** Örneğin $A$’nın sütunları $(2 + 1)$ şeklinde bölünmüşse $B$’nin satırları da $(2 + 1)$ şeklinde bölünmelidir ki her $A_{ir} B_{rj}$ iç çarpımının boyutları tutsun.',
      },
      {
        type: 'callout',
        kind: 'property',
        title: 'Blok Matris İşlemleri',
        body: [
          '1. **Toplama (ve Çıkarma):** Karşılıklı blokların ($A_{ij}$ ve $B_{ij}$) aynı mertebede olması gerekir; sonuçta karşılıklı bloklar toplanır: $(A+B)_{ij} = A_{ij} + B_{ij}$.',
          '2. **Skalerle Çarpma:** Bir $\\lambda$ skaleri ile çarpmak için her alt blok $\\lambda$ ile çarpılır: $(\\lambda A)_{ij} = \\lambda A_{ij}$.',
          '3. **Çarpma:** Parçalamalar uyumluysa bloklar sanki tek birer sayıymış gibi çarpılır; ancak blokların kendisi matris olduğundan **çarpım sırası kesinlikle korunmalıdır** ($A_{ir} B_{rj} \\ne B_{rj} A_{ir}$).',
        ],
        latex: String.raw`\begin{bmatrix} A_{11} & A_{12} \\ A_{21} & A_{22} \end{bmatrix}\begin{bmatrix} B_{11} & B_{12} \\ B_{21} & B_{22} \end{bmatrix} = \begin{bmatrix} A_{11}B_{11}+A_{12}B_{21} & A_{11}B_{12}+A_{12}B_{22} \\ A_{21}B_{11}+A_{22}B_{21} & A_{21}B_{12}+A_{22}B_{22} \end{bmatrix}`,
      },
      {
        type: 'heading',
        text: 'Mini Blok Çarpım Yürüyüşü (3×3 → 2+1)',
      },
      {
        type: 'formula',
        latex: String.raw`\left[\begin{array}{cc|c} 2 & 0 & 1 \\ 0 & 3 & -1 \\ \hline 0 & 0 & 4 \end{array}\right] \left[\begin{array}{cc|c} 1 & 1 & 0 \\ 0 & 2 & 1 \\ \hline 0 & 0 & 5 \end{array}\right] = \left[\begin{array}{c|c} A_{11}B_{11}+0 & A_{11}B_{12}+A_{12}B_{22} \\ \hline 0 & A_{22}B_{22} \end{array}\right] = \left[\begin{array}{cc|c} 2 & 2 & 5 \\ 0 & 6 & -2 \\ \hline 0 & 0 & 20 \end{array}\right]`,
        caption: String.raw`Üst sağ blok: $\begin{bmatrix}2&0\\0&3\end{bmatrix}\begin{bmatrix}0\\1\end{bmatrix} + \begin{bmatrix}1\\-1\end{bmatrix}[5] = \begin{bmatrix}0\\3\end{bmatrix} + \begin{bmatrix}5\\-5\end{bmatrix} = \begin{bmatrix}5\\-2\end{bmatrix}$. Sıfır blokları sayesinde alttaki çarpımların çoğu hiç hesaplanmadı!`,
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Blok İşlemlerde 3 Hızlı Kontrol',
        body: [
          '- **Kesim uyumu:** Çarpmadan önce $A$’nın dikey çizgileriyle $B$’nin yatay çizgilerinin aynı blok genişliklerine denk geldiğini kontrol edin.',
          '- **Sırayı bozma:** $A_{12} B_{21}$ yerine yanlışlıkla $B_{21} A_{12}$ yazmayın; çoğu zaman boyutlar bile tutmaz, tutsa da sonuç değişir.',
          '- **Sıfır avcılığı:** Parçalama çizgilerinizi mümkün olduğunca büyük sıfır ($0$) veya birim ($I$) blokları oluşacak şekilde seçin.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch1-t5-ex-01',
        title: 'Blok Köşegen Matrislerin Çarpımı',
        problem: String.raw`$$A = \begin{bmatrix} 1 & 2 & 0 & 0 \\ 0 & 3 & 0 & 0 \\ 0 & 0 & 2 & 1 \\ 0 & 0 & -1 & 4 \end{bmatrix}, \quad B = \begin{bmatrix} 2 & -1 & 0 & 0 \\ 1 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 3 & 2 \end{bmatrix}$$ çarpımını $2 \times 2$ bloklara ayırarak bulunuz.`,
        steps: [
          String.raw`Her iki $4 \times 4$ matrisi tam ortadan ($2 + 2$) yatay ve dikey çizgilerle böleriz: $A = \begin{bmatrix} A_1 & 0 \\ 0 & A_2 \end{bmatrix}$ ve $B = \begin{bmatrix} B_1 & 0 \\ 0 & B_2 \end{bmatrix}$. Kesim boyutları birebir uyumludur.`,
          String.raw`Blok çarpım formülünde çapraz bloklar sıfırla çarpılıp kaybolur ($A_1 \cdot 0 + 0 \cdot B_2 = 0$), geriye $AB = \begin{bmatrix} A_1 B_1 & 0 \\ 0 & A_2 B_2 \end{bmatrix}$ kalır.`,
          String.raw`$A_1 B_1 = \begin{bmatrix} 1 & 2 \\ 0 & 3 \end{bmatrix}\begin{bmatrix} 2 & -1 \\ 1 & 0 \end{bmatrix}$ hesabını yaparız: $(1,1): 1(2)+2(1)=4$, $(1,2): 1(-1)+2(0)=-1$, $(2,1): 0(2)+3(1)=3$, $(2,2): 0(-1)+3(0)=0 \Rightarrow \begin{bmatrix} 4 & -1 \\ 3 & 0 \end{bmatrix}$.`,
          String.raw`$A_2 B_2 = \begin{bmatrix} 2 & 1 \\ -1 & 4 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 3 & 2 \end{bmatrix}$ hesabını yaparız: $(1,1): 2(1)+1(3)=5$, $(1,2): 2(0)+1(2)=2$, $(2,1): (-1)(1)+4(3)=11$, $(2,2): (-1)(0)+4(2)=8 \Rightarrow \begin{bmatrix} 5 & 2 \\ 11 & 8 \end{bmatrix}$.`,
          'İki $2 \\times 2$ sonucu köşegene, kalan köşelere $0_{2\\times 2}$ koyarak $4 \\times 4$ çarpımı tamamlarız.',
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
          String.raw`$M^2 = MM$ çarpımında $I_2, C, 0$ bloklarını $2 \times 2$ alt matrisler gibi çarparız: sol üst $I_2 I_2 + C \cdot 0 = I_2$, sağ üst $I_2 C + C I_2 = C + C = 2C$, sol alt $0 \cdot I_2 + I_2 \cdot 0 = 0$, sağ alt $0 \cdot C + I_2 I_2 = I_2$.`,
          String.raw`$2C$ bloğunu skaler çarpımla hesaplarız: $2\begin{bmatrix} 2 & -1 \\ 3 & 0 \end{bmatrix} = \begin{bmatrix} 4 & -2 \\ 6 & 0 \end{bmatrix}$.`,
          String.raw`Bulunan blokları ($I_2 = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$, $0_{2\times 2}$ ve $2C$) açarak $4 \times 4$ matrisi yazarız.`,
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
        text: 'Bir **vektöre** iki farklı gözlükle bakabiliriz: $\\mathbb{R}^2$ ve $\\mathbb{R}^3$’te onu başlangıçtan çizilen, hem **uzunluğu** hem **yönü** olan bir **ok** gibi hayal ederiz. Cebirsel olarak ise $n$ adet reel sayının sıralı bir listesi ($\\mathbf{x} = (x_1, x_2, \\dots, x_n)$, yani bir satır veya sütun matris) olarak yazarız. İkinci bakış açısı sayesinde 4, 10 ya da 100 boyutlu $\\mathbb{R}^n$ uzaylarında da resim çizmeden aynı kolaylıkla çalışabiliriz.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'ℝⁿ Uzayında Eşitlik ve Temel İşlemler',
        body: [
          '$\\mathbf{x} = (x_1, \\dots, x_n)$, $\\mathbf{y} = (y_1, \\dots, y_n) \\in \\mathbb{R}^n$ ve $c \\in \\mathbb{R}$ olmak üzere işlemler matrislerdeki gibi bileşen bileşen yapılır:',
        ],
        latex: String.raw`\begin{aligned}
\text{Eşitlik:} &\quad \mathbf{x} = \mathbf{y} \iff x_i = y_i \quad (\forall i = 1,\dots,n) \\
\text{Toplama:} &\quad \mathbf{x} + \mathbf{y} = (x_1 + y_1, \dots, x_n + y_n) \\
\text{Çıkarma:} &\quad \mathbf{x} - \mathbf{y} = (x_1 - y_1, \dots, x_n - y_n) \\
\text{Skaler çarpma:} &\quad c\mathbf{x} = (cx_1, \dots, cx_n)
\end{aligned}`,
      },
      {
        type: 'paragraph',
        text: '$\\mathbb{R}^2$’de $\\mathbf{x} + \\mathbf{y}$ toplamı geometrik olarak **uç uca ekleme** (önce $\\mathbf{x}$ kadar yürü, ucundan $\\mathbf{y}$ kadar yürü) veya **paralelkenar kuralıyla** (iki okun oluşturduğu paralelkenarın köşegeni) bulunur. $c\\mathbf{x}$ skaler çarpımı oku $|c|$ kat uzatır/kısaltır; $c < 0$ ise yönünü tam tersine çevirir. Çıkarma $\\mathbf{x} - \\mathbf{y} = \\mathbf{x} + (-\\mathbf{y})$ ise $\\mathbf{y}$’nin ucundan $\\mathbf{x}$’in ucuna çizilen fark okudur.',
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
        type: 'callout',
        kind: 'definition',
        title: 'Norm (Uzunluk), Öklid Uzaklığı ve Birim Vektör',
        body: [
          'Aşağıdaki formüllerde $\\mathbf{x} = (x_1, \\dots, x_n)$ ve $\\mathbf{y} = (y_1, \\dots, y_n)$ iki vektördür:',
          '- **Öklid normu ($\\|\\mathbf{x}\\|$):** Vektörün uzunluğudur; lisedeki Pisagor teoreminin ($\\sqrt{x_1^2 + x_2^2}$) doğrudan $n$ boyuta genelleştirilmiş hâlidir.',
          '- **Öklid uzaklığı ($d(\\mathbf{x}, \\mathbf{y})$):** İki nokta arasındaki uzaklıktır; fark okunun uzunluğu olarak hesaplanır.',
          '- **Birim vektör ($\\mathbf{u}$):** Uzunluğu tam $1$ olan vektördür. Sıfırdan farklı $\\mathbf{x}$ vektörünü kendi uzunluğuna bölerek (**normalleştirme**) yönünü bozmadan saf bir “yön oku” elde ederiz.',
        ],
        latex: String.raw`\begin{aligned}
\text{Norm (vektörün uzunluğu):} &\quad \|\mathbf{x}\| = \sqrt{x_1^2 + x_2^2 + \cdots + x_n^2} \\
\text{Öklid uzaklığı:} &\quad d(\mathbf{x}, \mathbf{y}) = \|\mathbf{x} - \mathbf{y}\| \\
\text{Birim vektör (normalleştirme):} &\quad \mathbf{u} = \frac{1}{\|\mathbf{x}\|}\mathbf{x} \qquad (\mathbf{x} \ne \mathbf{0})
\end{aligned}`,
      },
      {
        type: 'formula',
        latex: String.raw`\mathbf{p} = (1, 4), \; \mathbf{q} = (4, 0) \;\Longrightarrow\; \mathbf{p} - \mathbf{q} = (-3, 4) \;\Longrightarrow\; d(\mathbf{p}, \mathbf{q}) = \sqrt{(-3)^2 + 4^2} = \sqrt{25} = 5`,
        caption: 'İki nokta arasındaki uzaklık klasik 3-4-5 dik üçgeninin hipotenüsünü verir.',
      },
      {
        type: 'callout',
        kind: 'property',
        title: 'Norm Özellikleri ve Standart Birim Vektörler',
        body: [
          '- $\\|\\mathbf{x}\\| \\ge 0$ ve $\\|\\mathbf{x}\\| = 0 \\iff \\mathbf{x} = \\mathbf{0}$ (uzunluk asla negatif olmaz).',
          '- $\\|c\\mathbf{x}\\| = |c| \\cdot \\|\\mathbf{x}\\|$ (yön tersine dönse de uzunluk pozitif kalır).',
          '- $\\mathbb{R}^n$’in **standart birim vektörleri** $\\mathbf{e}_1 = (1,0,\\dots,0), \\mathbf{e}_2 = (0,1,\\dots,0), \\dots, \\mathbf{e}_n = (0,\\dots,0,1)$ olup her vektörü bir “yürüyüş tarifi” gibi tek biçimde yazarız: $\\mathbf{x} = x_1\\mathbf{e}_1 + x_2\\mathbf{e}_2 + \\cdots + x_n\\mathbf{e}_n$. Örneğin $(3, -2, 5) = 3\\mathbf{e}_1 - 2\\mathbf{e}_2 + 5\\mathbf{e}_3$.',
        ],
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Sık Yapılan Hatalar',
        body: [
          '- **Sıfır vektörü normalleştirme:** $\\|\\mathbf{0}\\| = 0$ olduğundan sıfır vektörün birim vektörü yoktur (sıfıra bölünmez ve yönü belirsizdir).',
          '- **Mutlak değer unutma:** $\\|-3\\mathbf{x}\\|$ ifadesi $-3\\|\\mathbf{x}\\|$ değil, $|-3| \\cdot \\|\\mathbf{x}\\| = 3\\|\\mathbf{x}\\|$ değerine eşittir.',
          '- **Karekökü unutma:** Bileşenlerin kareleri toplamı $\\|\\mathbf{x}\\|^2$ değerini verir; uzunluk ve uzaklık için en sonda karekök almayı unutmayın.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch1-t6-ex-01',
        title: 'Normalleştirme (Birim Vektör Bulma)',
        problem: String.raw`$\mathbf{v} = (2, -6, 3) \in \mathbb{R}^3$ vektörünün normunu ve aynı yöndeki birim vektörünü bulunuz.`,
        steps: [
          'Öklid normu formülünü ($\\|\\mathbf{v}\\| = \\sqrt{v_1^2 + v_2^2 + v_3^2}$) uygularız: $\\|\\mathbf{v}\\| = \\sqrt{2^2 + (-6)^2 + 3^2} = \\sqrt{4 + 36 + 9} = \\sqrt{49} = 7$.',
          String.raw`Yönü koruyup uzunluğu $1$ yapmak için normalleştirme formülünü ($\mathbf{u} = \frac{1}{\|\mathbf{v}\|}\mathbf{v}$) kullanırız: $\mathbf{u} = \frac{1}{7}(2, -6, 3) = \left(\frac{2}{7}, -\frac{6}{7}, \frac{3}{7}\right)$.`,
          String.raw`Sağlama (uzunluk gerçekten $1$ mi?): $\|\mathbf{u}\| = \sqrt{\left(\frac{2}{7}\right)^2 + \left(-\frac{6}{7}\right)^2 + \left(\frac{3}{7}\right)^2} = \sqrt{\frac{4+36+9}{49}} = \sqrt{\frac{49}{49}} = 1$.`,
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
          'Önce skaler çarpım kuralıyla her bileşeni $2$ ile çarparız: $2\\mathbf{x} = (2(1),\\; 2(-2),\\; 2(2),\\; 2(0)) = (2, -4, 4, 0)$.',
          'Şimdi $\\mathbf{y}$ ile bileşen bileşen toplarız: $2\\mathbf{x} + \\mathbf{y} = (2+(-3),\\; -4+0,\\; 4+2,\\; 0+4) = (-1, -4, 6, 4)$.',
          'Son olarak $\\mathbb{R}^4$’te Öklid normu formülünü ($\\sqrt{w_1^2 + w_2^2 + w_3^2 + w_4^2}$) uygularız: $\\|2\\mathbf{x} + \\mathbf{y}\\| = \\sqrt{(-1)^2 + (-4)^2 + 6^2 + 4^2} = \\sqrt{1 + 16 + 36 + 16} = \\sqrt{69}$.',
        ],
        answer: String.raw`$\sqrt{69}$.`,
      },
    ],
  },
];
