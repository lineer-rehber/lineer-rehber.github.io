import type { TopicContent } from '../../types/curriculum';

export const CH01A_TOPICS: TopicContent[] = [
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
        text: String.raw`Bir sınıftaki öğrencilerin sınav notlarını, bir görüntünün piksel parlaklıklarını ya da bir doğrusal denklem sisteminin katsayılarını tek bir yerde tutmak istediğimizde elimizdeki bilgiyi anlamlı kılan şey yalnızca sayıların kendisi değil, her sayının hangi satırda ve hangi sütunda durduğudur. Sayıları satır ve sütun düzenini bozmadan saklayan bu dikdörtgen tablolara matris denir. Bu konum duyarlılığı sayesinde ilerleyen bölümlerde karmaşık denklem sistemlerini ve geometrik dönüşümleri tek bir sembolle yazıp işleyebileceğiz.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Matris ve Mertebe',
        body: [
          String.raw`$m$ satır ve $n$ sütundan oluşan dikdörtgen sayı dizilişine $m \times n$ mertebesinden (tipinden) bir matris denir. Mertebe her zaman önce satır, ardından sütun sayısı gelecek biçimde okunur.`,
          String.raw`Matrisler genellikle büyük harflerle ($A, B, C$), elemanları ise küçük harf ve çift indis ile ($a_{ij}$: $i$. satır, $j$. sütun elemanı) gösterilir.`,
        ],
        latex: String.raw`A = [a_{ij}]_{m\times n} = \begin{bmatrix} a_{11} & a_{12} & \cdots & a_{1n} \\ a_{21} & a_{22} & \cdots & a_{2n} \\ \vdots & \vdots & \ddots & \vdots \\ a_{m1} & a_{m2} & \cdots & a_{mn} \end{bmatrix}`,
      },
      {
        type: 'heading',
        text: 'İndis Okuma ve Konum Duyarlılığı',
      },
      {
        type: 'formula',
        latex: String.raw`P = \begin{bmatrix} 4 & -1 & 6 \\ 0 & 3 & -2 \end{bmatrix}_{2\times 3} \quad \Longrightarrow \quad p_{11} = 4, \; p_{13} = 6, \; p_{21} = 0, \; p_{23} = -2`,
        caption: String.raw`İlk indis satırı, ikinci indis sütunu gösterir: $p_{13}$ elemanı $1$. satır $3$. sütundadır ($6$). Matriste yalnızca $2$ satır bulunduğundan $p_{31}$ diye bir eleman tanımlı değildir.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Matrislerin Eşitliği',
        body: [
          String.raw`$A = [a_{ij}]$ ve $B = [b_{ij}]$ matrislerinin eşit olması için iki şartın birlikte sağlanması gerekir: her ikisi de aynı mertebeden ($m \times n$) olmalı ve karşılıklı tüm elemanları eşit olmalıdır ($a_{ij} = b_{ij}$, her $i \in \{1,\dots,m\}$ ve $j \in \{1,\dots,n\}$ için).`,
          String.raw`Örneğin $\begin{bmatrix} 1 & 2 \end{bmatrix}$ ($1 \times 2$) ile $\begin{bmatrix} 1 \\ 2 \end{bmatrix}$ ($2 \times 1$) aynı sayıları içerse de biçimleri farklı olduğundan eşit değildir.`,
        ],
      },
      {
        type: 'heading',
        text: 'Temel Matris Türleri ve Kapsama İlişkisi',
      },
      {
        type: 'table',
        headers: ['Matris Türü', 'Tanım Koşulu', 'Kısa Gösterim / Örnek'],
        rows: [
          ['Sıfır matrisi', String.raw`Bütün elemanları $0$ olan matris ($a_{ij}=0$)`, String.raw`$0_{2\times 2} = \begin{bmatrix}0&0\\0&0\end{bmatrix}$`],
          ['Satır matrisi', String.raw`Yalnız $1$ satırdan oluşan matris ($1 \times n$)`, String.raw`$\begin{bmatrix}4 & -1 & 7\end{bmatrix}$`],
          ['Sütun matrisi', String.raw`Yalnız $1$ sütundan oluşan matris ($m \times 1$)`, String.raw`$\begin{bmatrix}2\\-3\\5\end{bmatrix}$`],
          ['Kare matris', String.raw`Satır ve sütun sayısı eşit ($m = n$)`, String.raw`$n$. mertebeden kare matris`],
          ['Üst üçgen matris', String.raw`Kare matriste esas köşegenin altı sıfır ($i > j \Rightarrow a_{ij}=0$)`, String.raw`$\begin{bmatrix}3&-2\\0&5\end{bmatrix}$`],
          ['Alt üçgen matris', String.raw`Kare matriste esas köşegenin üstü sıfır ($i < j \Rightarrow a_{ij}=0$)`, String.raw`$\begin{bmatrix}4&0\\7&-1\end{bmatrix}$`],
          ['Köşegen (diyagonal) matris', String.raw`Esas köşegen dışındaki tüm elemanlar sıfır ($i \ne j \Rightarrow a_{ij}=0$)`, String.raw`$\begin{bmatrix}2&0&0\\0&-5&0\\0&0&6\end{bmatrix}$`],
          ['Skaler matris', String.raw`Köşegen elemanlarının tamamı aynı $c$ sabiti olan köşegen matris`, String.raw`$c I_n$`],
          [String.raw`Birim matris ($I_n$)`, String.raw`Köşegen elemanları $1$, diğerleri $0$ olan kare matris`, String.raw`$I_2 = \begin{bmatrix}1&0\\0&1\end{bmatrix}$`],
        ],
        caption: String.raw`Kapsama zinciri: Köşegen matrislerin hem altı hem üstü sıfır olduğundan her köşegen matris hem üst üçgen hem alt üçgendir. Skaler matris eşit köşegenli özel durum, birim matris ise $c = 1$ hâlidir. Tek elemanlı $[7]$ de geçerli bir $1 \times 1$ matristir.`,
      },
      {
        type: 'paragraph',
        text: String.raw`Üçgen matris koşullarını ezberlemek yerine doğrudan indislerin büyüklüğüne bakmak yeterlidir. Esas köşegen üzerinde $i = j$ olur. Bir satır aşağı indiğimizde satır numarası $i$ büyür; dolayısıyla köşegenin altındaki her konum $i > j$ eşitsizliğini sağlar. Benzer biçimde, köşegenin sağında yani üstünde kalan her konumda sütun numarası daha büyük olduğundan $i < j$ sağlanır. Bu yüzden üst üçgen matris ($i > j \Rightarrow a_{ij} = 0$) adını sıfırların değil, sıfır olmayan elemanların toplanabildiği üst bölgeden alır.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Esas Köşegen ve Matrisin İzi (Trace)',
        body: [
          String.raw`Bir $n \times n$ kare matriste sol üst köşeden sağ alt köşeye inen $a_{11}, a_{22}, \dots, a_{nn}$ elemanları esas köşegen (asli köşegen) elemanlarıdır. Bu hattın sol üstten başlayıp sağ alt köşede tam olarak sonlanabilmesi için satır ve sütun sayısının eşit olması gerekir; iz kavramının yalnızca kare matrisler için tanımlı olmasının nedeni budur.`,
        ],
        latex: String.raw`\text{iz}(A) = a_{11} + a_{22} + \cdots + a_{nn} = \sum_{i=1}^{n} a_{ii}`,
      },
      {
        type: 'formula',
        latex: String.raw`Q = \begin{bmatrix} 2 & 5 \\ -3 & 4 \end{bmatrix} \implies \text{iz}(Q) = 2 + 4 = 6, \qquad \text{iz}(I_n) = \underbrace{1 + \cdots + 1}_{n\text{ kez}} = n`,
        caption: String.raw`İz hesabında köşegen dışındaki elemanlar ($5$ ve $-3$) toplama girmez. Buna karşılık $R = \begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \end{bmatrix}$ ($2 \times 3$) kare olmadığından $\text{iz}(R)$ tanımsızdır.`,
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Kaynak Not Gösterimi (PDF s. 4)',
        body: [
          String.raw`Kaynak ders notunun 4. sayfasında matrisin izi parantezsiz biçimde "İzA" olarak yazılmıştır; bu rehberde standart $\text{iz}(A)$ gösterimi kullanılmaktadır. Ayrıca üst veya alt üçgen matrislerde köşegen üzerindeki elemanların $0$ olmasında bir sakınca yoktur; sıfır olma zorunluluğu yalnızca köşegenin ilgili tarafı içindir.`,
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Sık Yapılan Hatalar',
        body: [
          String.raw`Mertebe sırasını ters yazmak: $3 \times 2$ matriste $3$ satır ve $2$ sütun vardır; sütun sayısını başa almak boyut uyumsuzluklarına yol açar.`,
          String.raw`İndisleri karıştırmak: $a_{12}$ ile $a_{21}$ farklı kutuları gösterir; indislerin sırası yalnızca $a_{11}, a_{22}$ gibi köşegen elemanlarında sonucu değiştirmez.`,
          String.raw`Kare olmayan matriste iz aramak veya köşegendeki sıfıra takılmak: Dikdörtgen matrisin izi tanımsızdır. Sıfır matrisi $0_{n\times n}$ ise hem üst üçgen hem alt üçgen hem köşegen hem de skaler ($c = 0$) matristir.`,
        ],
      },
      {
        type: 'list',
        items: [
          String.raw`**Mertebe kontrolü:** Önce satır, sonra sütun sayısını sayıp $m \times n$ biçiminde yaz.`,
          String.raw`**İndis okuma:** $a_{ij}$ için yatayda $i$. satıra, dikeyde $j$. sütuna git.`,
          String.raw`**Tür sınıflandırma:** Kare değilse üçgen, köşegen, skaler, birim veya iz soruları doğrudan elenir.`,
          String.raw`**Eşitlik testi:** Boyutlar aynı mı ve her $(i,j)$ çiftinde $a_{ij} = b_{ij}$ sağlanıyor mu kontrol et.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch1-t1-ex-01',
        title: 'Matris Eşitliğinden Bilinmeyenleri Bulma',
        problem: String.raw`$$A = \begin{bmatrix} x + 2 & 3y - 1 \\ 4 & z^2 \end{bmatrix}, \quad B = \begin{bmatrix} 7 & 8 \\ 4 & 9 \end{bmatrix}$$ olmak üzere $A = B$ ise $x, y$ ve $z$ değerlerini bulunuz.`,
        steps: [
          String.raw`Matris eşitliği tanımına göre iki matris de aynı mertebede ($2 \times 2$) olduğundan karşılıklı tüm elemanlar ($a_{ij} = b_{ij}$) eşit olmalıdır.`,
          String.raw`$(1,1)$ konumundan: $x + 2 = 7 \Rightarrow x = 7 - 2 = 5$.`,
          String.raw`$(1,2)$ konumundan: $3y - 1 = 8 \Rightarrow 3y = 8 + 1 = 9 \Rightarrow y = \frac{9}{3} = 3$.`,
          String.raw`$(2,2)$ konumundan: $z^2 = 9$. Hem $3^2 = 9$ hem $(-3)^2 = 9$ olduğundan iki reel kök vardır: $z = 3$ veya $z = -3$.`,
          String.raw`$(2,1)$ konumunu doğrulayalım: $a_{21} = 4 = b_{21}$ koşulu zaten sağlanmaktadır.`,
        ],
        finalAnswer: String.raw`$x = 5$, $y = 3$, $z = \pm 3$.`,
      },
      {
        id: 'ch1-t1-ex-02',
        title: 'Matrisin Türünü ve İzini Belirleme',
        problem: String.raw`$$M = \begin{bmatrix} 5 & -2 & 8 \\ 0 & -1 & 4 \\ 0 & 0 & 3 \end{bmatrix}$$ matrisinin mertebesini, türünü ve izini bulunuz.`,
        steps: [
          String.raw`Satır ($3$) ve sütun ($3$) sayıları eşit olduğundan mertebe $3 \times 3$ olur; dolayısıyla $M$ bir kare matristir.`,
          String.raw`Esas köşegenin altındaki ($i > j$) elemanları tek tek kontrol ederiz: $m_{21} = 0$, $m_{31} = 0$, $m_{32} = 0$. Alt taraf tamamen sıfır olduğundan $M$ üst üçgen matristir.`,
          String.raw`Köşegen üstünde sıfırdan farklı elemanlar bulunduğundan (örneğin $m_{12} = -2 \ne 0$) $M$ alt üçgen ya da köşegen matris değildir.`,
          String.raw`Kare matris olduğu için iz tanımlıdır: $\text{iz}(M) = m_{11} + m_{22} + m_{33} = 5 + (-1) + 3 = 4 + 3 = 7$.`,
        ],
        finalAnswer: String.raw`$3 \times 3$ üst üçgen matris ve $\text{iz}(M) = 7$.`,
      },
      {
        id: 'ch1-t1-ex-03',
        title: 'Parçalı Kural ile Matris Oluşturma',
        problem: String.raw`Elemanları $$c_{ij} = \begin{cases} i + j, & i < j \\ 2i, & i = j \\ 0, & i > j \end{cases}$$ kuralıyla tanımlanan $3 \times 3$ boyutundaki $C = [c_{ij}]$ matrisini yazınız; türünü ve izini belirleyiniz.`,
        steps: [
          String.raw`Her $(i,j)$ çifti için önce $i$ ile $j$ arasındaki sıralamaya bakarak uygun dalı seçeriz.`,
          String.raw`$1$. satır ($i=1$): $c_{11} = 2(1) = 2$ ($i=j$), $c_{12} = 1 + 2 = 3$ ($i<j$), $c_{13} = 1 + 3 = 4$ ($i<j$).`,
          String.raw`$2$. satır ($i=2$): $c_{21} = 0$ ($i>j$), $c_{22} = 2(2) = 4$ ($i=j$), $c_{23} = 2 + 3 = 5$ ($i<j$).`,
          String.raw`$3$. satır ($i=3$): $c_{31} = 0$ ($i>j$), $c_{32} = 0$ ($i>j$), $c_{33} = 2(3) = 6$ ($i=j$).`,
          String.raw`Esas köşegenin altındaki tüm elemanlar ($i>j$) sıfır olduğu ve üstte sıfırdan farklı elemanlar bulunduğu için $C$ bir üst üçgen matristir. İzi: $\text{iz}(C) = 2 + 4 + 6 = 12$.`,
        ],
        finalAnswer: String.raw`$C = \begin{bmatrix} 2 & 3 & 4 \\ 0 & 4 & 5 \\ 0 & 0 & 6 \end{bmatrix}$, üst üçgen matris ve $\text{iz}(C) = 12$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch1-t1-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$$K = \begin{bmatrix} a - 3 & 0 & 0 \\ 0 & 2b + 1 & 0 \\ 0 & 0 & 7 \end{bmatrix}$$ matrisinin bir skaler matris olması için $a$ ve $b$ ne olmalıdır? Bu durumda $\text{iz}(K)$ kaçtır?`,
        hint: String.raw`Skaler matriste esas köşegendeki tüm elemanlar aynı sabit sayıya eşit olmalıdır.`,
        steps: [
          String.raw`Köşegen dışındaki tüm elemanlar zaten $0$ olduğu için $K$ bir köşegen matristir.`,
          String.raw`Skaler matris tanımı gereği esas köşegendeki tüm elemanlar birbirine eşit olmalıdır: $a - 3 = 2b + 1 = 7$.`,
          String.raw`Her ifadeyi $7$'ye eşitleriz: $a - 3 = 7 \Rightarrow a = 7 + 3 = 10$ ve $2b + 1 = 7 \Rightarrow 2b = 6 \Rightarrow b = 3$.`,
          String.raw`Böylece $K = 7I_3$ olur ve $\text{iz}(K) = 7 + 7 + 7 = 21$.`,
        ],
        answer: String.raw`$a = 10$, $b = 3$ ve $\text{iz}(K) = 21$.`,
      },
      {
        id: 'ch1-t1-try-02',
        difficulty: 'Orta',
        prompt: String.raw`Elemanları $a_{ij} = 2i - j^2$ kuralıyla tanımlanan $2 \times 3$ tipindeki $A$ matrisini yazınız.`,
        hint: String.raw`$i \in \{1, 2\}$ satır indisini, $j \in \{1, 2, 3\}$ sütun indisini gösterir.`,
        steps: [
          String.raw`$2 \times 3$ boyutunda bir matriste $i \in \{1, 2\}$ ve $j \in \{1, 2, 3\}$ değerlerini $a_{ij} = 2i - j^2$ kuralına tek tek yerleştiririz.`,
          String.raw`$1$. satır ($i=1$): $a_{11} = 2(1) - 1^2 = 2 - 1 = 1$, $a_{12} = 2(1) - 2^2 = 2 - 4 = -2$, $a_{13} = 2(1) - 3^2 = 2 - 9 = -7$.`,
          String.raw`$2$. satır ($i=2$): $a_{21} = 2(2) - 1^2 = 4 - 1 = 3$, $a_{22} = 2(2) - 2^2 = 4 - 4 = 0$, $a_{23} = 2(2) - 3^2 = 4 - 9 = -5$.`,
          String.raw`Bulunan sayıları kendi $(i,j)$ konumlarına yerleştirerek matrisi yazarız.`,
        ],
        answer: String.raw`$A = \begin{bmatrix} 1 & -2 & -7 \\ 3 & 0 & -5 \end{bmatrix}$.`,
      },
      {
        id: 'ch1-t1-try-03',
        difficulty: 'Orta',
        prompt: String.raw`$$D = \begin{bmatrix} 4 & p - 2 & 0 \\ 0 & 0 & r^2 - 4 \\ q + 1 & 0 & -5 \end{bmatrix}$$ matrisinin hem üst üçgen hem alt üçgen olması için $p, q, r$ reel sayıları hangi değerleri almalıdır? Bu durumda $\text{iz}(D)$ kaçtır?`,
        hint: String.raw`Hem üst hem alt üçgen olan matrislerde köşegen dışındaki ($i \ne j$) bütün elemanlar sıfırdır.`,
        steps: [
          String.raw`Hem üst üçgen ($i>j \Rightarrow d_{ij}=0$) hem alt üçgen ($i<j \Rightarrow d_{ij}=0$) koşulu birlikte $D$'nin bir köşegen matris olmasını zorunlu kılar.`,
          String.raw`Esas köşegen dışındaki bilinmeyenli üç elemanı sıfıra eşitleriz: $d_{12} = p - 2 = 0 \Rightarrow p = 2$, $d_{23} = r^2 - 4 = 0 \Rightarrow r^2 = 4 \Rightarrow r = \pm 2$, $d_{31} = q + 1 = 0 \Rightarrow q = -1$.`,
          String.raw`Köşegen elemanı $d_{22} = 0$ olması köşegen matris tanımını bozmaz. İz: $\text{iz}(D) = 4 + 0 + (-5) = -1$.`,
        ],
        answer: String.raw`$p = 2$, $q = -1$, $r = \pm 2$ ve $\text{iz}(D) = -1$.`,
      },
      {
        id: 'ch1-t1-try-04',
        difficulty: 'İleri',
        prompt: String.raw`$$A = \begin{bmatrix} x + y & 2x - z \\ 3 & y + z \end{bmatrix}, \quad B = \begin{bmatrix} 5 & 1 \\ 3 & 7 \end{bmatrix}$$ olmak üzere $A = B$ eşitliğini sağlayan $x, y, z$ değerlerini ve $\text{iz}(A)$ değerini bulunuz.`,
        hint: String.raw`İlk ve son eşitliklerden $x$ ile $z$'yi $y$ cinsinden yazıp ikinci eşitlikte yerine koyabilirsiniz.`,
        steps: [
          String.raw`Karşılıklı eleman eşitliği üç lineer denklem verir: $(1,1)\text{'den } x + y = 5$, $(1,2)\text{'den } 2x - z = 1$ ve $(2,2)\text{'den } y + z = 7$ ($(2,1)$ konumunda $3=3$ zaten sağlanır).`,
          String.raw`Birinci denklemden $x = 5 - y$, üçüncü denklemden $z = 7 - y$ yazıp ikinci denklemde yerine koyarız: $2(5 - y) - (7 - y) = 1$.`,
          String.raw`Parantezleri açarız: $10 - 2y - 7 + y = 1 \Rightarrow 3 - y = 1 \Rightarrow y = 2$.`,
          String.raw`Buradan $x = 5 - 2 = 3$ ve $z = 7 - 2 = 5$ bulunur. Kontrol: $2(3) - 5 = 1$ ve $2 + 5 = 7$.`,
          String.raw`İz değeri: $\text{iz}(A) = (x+y) + (y+z) = 5 + 7 = 12$.`,
        ],
        answer: String.raw`$x = 3$, $y = 2$, $z = 5$ ve $\text{iz}(A) = 12$.`,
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
        text: String.raw`Bir mağazanın Ocak ve Şubat ayı satış tablolarını birleştirmek istediğinizi düşünün: her ürünün (satır) her şubedeki (sütun) satışını tam olarak karşısındaki hücreyle toplarsınız. Tablolardan birinde fazladan satır ya da sütun varsa bazı hücreler eşleşmeden açıkta kalır. Matrislerde toplama ve çıkarmanın yalnızca aynı mertebeden matrisler arasında tanımlı olmasının nedeni bu birebir eşleşme gereksinimidir.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Toplama, Çıkarma ve Skaler ile Çarpma',
        body: [
          String.raw`$A = [a_{ij}]$ ve $B = [b_{ij}]$ aynı $m \times n$ mertebeden matrisler, $\lambda \in \mathbb{R}$ bir skaler (reel sayı) olsun. Her işlem eleman bazlı yapılır ve sonuç aynı $m \times n$ mertebesinde kalır. Skaler çarpım ise boyut koşulu aramadan herhangi bir $m \times n$ matrisine uygulanabilir.`,
        ],
        latex: String.raw`\begin{aligned}
\text{Toplama:} &\quad A + B = [a_{ij} + b_{ij}] \\
\text{Çıkarma:} &\quad A - B = [a_{ij} - b_{ij}] \\
\text{Skalerle çarpma:} &\quad \lambda A = [\lambda a_{ij}]
\end{aligned}`,
      },
      {
        type: 'paragraph',
        text: String.raw`Skaler çarpımı bütün tablonun aynı katsayıyla ölçeklenmesi olarak düşünebilirsiniz. Örneğin $2A$ tüm elemanları iki katına çıkarır, $0 \cdot A$ bütün konumları sıfırlayarak $0_{m \times n}$ sıfır matrisini üretir ve $(-1)A = -A$ her elemanın işaretini tersine çevirerek $A$ matrisinin toplamaya göre tersini (negatifini) verir. Böylece $A + (-A) = 0_{m \times n}$ sağlanır ve çıkarma işlemi doğrudan $A - B = A + (-B)$ olarak yorumlanabilir.`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{bmatrix} 1 & 3 \\ -2 & 4 \end{bmatrix} + 2\begin{bmatrix} 5 & -1 \\ 2 & 0 \end{bmatrix} = \begin{bmatrix} 1 & 3 \\ -2 & 4 \end{bmatrix} + \begin{bmatrix} 10 & -2 \\ 4 & 0 \end{bmatrix} = \begin{bmatrix} 11 & 1 \\ 2 & 4 \end{bmatrix}`,
        caption: String.raw`İşlem sırası: önce skaler katsayı matrisin tüm elemanlarına dağıtılır, ardından aynı konumdaki sayılar toplanır.`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Toplama ve Skaler Çarpımın Temel Özellikleri',
        body: [
          String.raw`$A, B, C$ aynı $m \times n$ mertebesinden matrisler ve $r, s \in \mathbb{R}$ skalerler olmak üzere aşağıdaki sekiz kural geçerlidir (burada $0$, aynı mertebeden sıfır matrisidir):`,
        ],
        latex: String.raw`\begin{aligned}
1.\ & A + 0 = 0 + A = A \quad \text{(etkisiz eleman)} \\
2.\ & A + B = B + A \quad \text{(değişme)} \\
3.\ & (A + B) + C = A + (B + C) \quad \text{(birleşme)} \\
4.\ & A + (-A) = 0 \quad \text{(toplamaya göre ters eleman)} \\
5.\ & r(A + B) = rA + rB \quad \text{(matris toplamı üzerine dağılma)} \\
6.\ & (r + s)A = rA + sA \quad \text{(skaler toplamı üzerine dağılma)} \\
7.\ & (rs)A = r(sA) \quad \text{(skaler çarpımla birleşme)} \\
8.\ & 1 \cdot A = A \quad \text{(birim skaler)}
\end{aligned}`,
      },
      {
        type: 'paragraph',
        text: String.raw`Bu kurallar keyfi olarak ezberlenmesi gereken yeni aksiyomlar değildir; her biri doğrudan reel sayıların bilinen kurallarının $(i,j)$ konumlarında tek tek uygulanmasından çıkar. Örneğin değişme özelliğini görmek için $(A+B)_{ij} = a_{ij} + b_{ij} = b_{ij} + a_{ij} = (B+A)_{ij}$ yazmak yeterlidir. Benzer biçimde $(r(A+B))_{ij} = r(a_{ij} + b_{ij}) = ra_{ij} + rb_{ij} = (rA + rB)_{ij}$ olduğundan $5$. özellik de her konumda doğrudan doğrulanır.`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'İzin Lineerliği',
        body: [
          String.raw`$A$ ve $B$ aynı $n \times n$ mertebesinden kare matrisler ve $\lambda \in \mathbb{R}$ ise iz işlemi toplama ve skaler çarpımla uyumludur. Bunun nedeni her iki işlemin de köşegen elemanlarını kendi aralarında birleştirmesidir: $(A+B)_{ii} = a_{ii} + b_{ii}$ ve $(\lambda A)_{ii} = \lambda a_{ii}$ olduğundan toplam işareti ayrılabilir:`,
        ],
        latex: String.raw`\text{iz}(A + B) = \sum_{i=1}^{n}(a_{ii} + b_{ii}) = \text{iz}(A) + \text{iz}(B), \qquad \text{iz}(\lambda A) = \sum_{i=1}^{n}\lambda a_{ii} = \lambda\,\text{iz}(A)`,
      },
      {
        type: 'heading',
        text: 'Matris Denklemlerini Çözme Mantığı',
      },
      {
        type: 'paragraph',
        text: String.raw`Bilinmeyeni $X$ matrisi olan $2X + A = B$ biçimindeki bir denklem, yukarıdaki cebirsel kurallar sayesinde sayısal denklemlerle aynı adımlarla çözülür: her iki tarafa $-A$ eklenir ($2X + A + (-A) = B + (-A)$), etkisiz eleman kuralıyla $2X = B - A$ kalır ve son olarak her iki taraf $\frac{1}{2}$ skaleriyle çarpılarak $X = \frac{1}{2}(B - A)$ elde edilir. Aynı mantıkla iki bilinmeyenli $X, Y$ matris sistemleri de yok etme yöntemiyle çözülebilir.`,
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Kaynak Not Düzeltmesi (PDF s. 7)',
        body: [
          String.raw`Kaynak ders notunun 7. sayfasındaki özellik listesinin ikinci maddesinde dizgi tekrarı vardır ($A+B=B+AA+B=B+A$); dördüncü maddesinde ise toplamaya göre ters eleman ($A+(-A)=0$) yerine yalnızca kapalılık benzeri bir ifade ($A+B=C$ olacak şekilde bir $C$ matrisi vardır) yer alır. Yukarıdaki kural kutusunda sekiz özelliğin tamamı eksiksiz verilmiştir.`,
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Sık Yapılan Hatalar',
        body: [
          String.raw`Farklı mertebeli matrisleri toplamak: Örneğin $2 \times 3$ ile $3 \times 2$ boyutlu iki matris toplanamaz ve çıkarılamaz.`,
          String.raw`Eksi işaretini eksik dağıtmak: $-(A - B)$ ifadesi $-A + B$ verir; eksi işareti yalnızca ilk elemana değil bütün elemanlara etki eder.`,
          String.raw`Skalerle kısmi çarpma: $\lambda A$ yazılırken $\lambda$ sayısı yalnızca ilk satıra veya köşegene değil, matrisin tüm elemanlarına dağıtılmalıdır.`,
        ],
      },
      {
        type: 'list',
        items: [
          String.raw`**Önce mertebe:** Toplanan ya da çıkarılan tüm matrislerin satır ve sütun sayıları birebir aynı mı kontrol et.`,
          String.raw`**Önce sadeleştir:** Mümkünse $-2(A-3B)+4A$ gibi ifadeleri sayı koymadan önce $2A+6B$ biçiminde sadeleştir.`,
          String.raw`**Çift eksi kontrolü:** $6 - (-2)$ gibi çıkarılan negatif sayılarda işareti dikkatle doğrula.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch1-t2-ex-01',
        title: 'Lineer Birleşim Hesabı',
        problem: String.raw`$$A = \begin{bmatrix} 2 & -1 & 3 \\ 0 & 4 & -2 \end{bmatrix}, \quad B = \begin{bmatrix} -1 & 5 & 1 \\ 3 & -2 & 6 \end{bmatrix}$$ olduğuna göre $3A - 2B$ matrisini bulunuz.`,
        steps: [
          String.raw`Her iki matris de $2 \times 3$ mertebesinde olduğundan $3A - 2B$ işlemi tanımlıdır ve sonuç $2 \times 3$ çıkar. Önce skaler çarpımları uygularız.`,
          String.raw`$3A = \begin{bmatrix} 3(2) & 3(-1) & 3(3) \\ 3(0) & 3(4) & 3(-2) \end{bmatrix} = \begin{bmatrix} 6 & -3 & 9 \\ 0 & 12 & -6 \end{bmatrix}$.`,
          String.raw`$2B = \begin{bmatrix} 2(-1) & 2(5) & 2(1) \\ 2(3) & 2(-2) & 2(6) \end{bmatrix} = \begin{bmatrix} -2 & 10 & 2 \\ 6 & -4 & 12 \end{bmatrix}$.`,
          String.raw`Karşılıklı elemanları çıkarırız. $1$. satır: $6 - (-2) = 8$, $-3 - 10 = -13$, $9 - 2 = 7$. $2$. satır: $0 - 6 = -6$, $12 - (-4) = 16$, $-6 - 12 = -18$.`,
        ],
        finalAnswer: String.raw`$3A - 2B = \begin{bmatrix} 8 & -13 & 7 \\ -6 & 16 & -18 \end{bmatrix}$.`,
      },
      {
        id: 'ch1-t2-ex-02',
        title: 'İki Tarafta Bilinmeyen İçeren Matris Denklemi',
        problem: String.raw`$$A = \begin{bmatrix} 4 & -2 \\ 6 & 0 \end{bmatrix}, \quad B = \begin{bmatrix} 1 & 5 \\ -1 & 2 \end{bmatrix}$$ olmak üzere $3X - A = X + 2B$ denklemini sağlayan $X$ matrisini bulunuz.`,
        steps: [
          String.raw`Önce matris cebiriyle $X$'i yalnız bırakırız: her iki tarafa $-X$ ve $A$ eklediğimizde $3X - X = A + 2B \Rightarrow 2X = A + 2B$ olur.`,
          String.raw`$2B = \begin{bmatrix} 2(1) & 2(5) \\ 2(-1) & 2(2) \end{bmatrix} = \begin{bmatrix} 2 & 10 \\ -2 & 4 \end{bmatrix}$.`,
          String.raw`$A + 2B = \begin{bmatrix} 4+2 & -2+10 \\ 6+(-2) & 0+4 \end{bmatrix} = \begin{bmatrix} 6 & 8 \\ 4 & 4 \end{bmatrix}$.`,
          String.raw`İki tarafı $\frac{1}{2}$ skaleriyle çarparız: $X = \frac{1}{2}\begin{bmatrix} 6 & 8 \\ 4 & 4 \end{bmatrix} = \begin{bmatrix} 3 & 4 \\ 2 & 2 \end{bmatrix}$.`,
          String.raw`Sağlama: sol taraf $3X - A = \begin{bmatrix} 9 & 12 \\ 6 & 6 \end{bmatrix} - \begin{bmatrix} 4 & -2 \\ 6 & 0 \end{bmatrix} = \begin{bmatrix} 5 & 14 \\ 0 & 6 \end{bmatrix}$ ve sağ taraf $X + 2B = \begin{bmatrix} 3 & 4 \\ 2 & 2 \end{bmatrix} + \begin{bmatrix} 2 & 10 \\ -2 & 4 \end{bmatrix} = \begin{bmatrix} 5 & 14 \\ 0 & 6 \end{bmatrix}$ eşittir.`,
        ],
        finalAnswer: String.raw`$X = \begin{bmatrix} 3 & 4 \\ 2 & 2 \end{bmatrix}$.`,
      },
      {
        id: 'ch1-t2-ex-03',
        title: 'İki Bilinmeyenli Matris Denklem Sistemi',
        problem: String.raw`$$X + Y = \begin{bmatrix} 5 & -1 \\ 2 & 8 \end{bmatrix}, \quad X - Y = \begin{bmatrix} 1 & 7 \\ -4 & 2 \end{bmatrix}$$ sistemini sağlayan $X$ ve $Y$ matrislerini bulunuz.`,
        steps: [
          String.raw`İki denklemi taraf tarafa topladığımızda $Y$ ile $-Y$ birbirini yok eder: $2X = \begin{bmatrix} 5+1 & -1+7 \\ 2+(-4) & 8+2 \end{bmatrix} = \begin{bmatrix} 6 & 6 \\ -2 & 10 \end{bmatrix}$.`,
          String.raw`İki tarafı $\frac{1}{2}$ ile çarparız: $X = \begin{bmatrix} 3 & 3 \\ -1 & 5 \end{bmatrix}$.`,
          String.raw`İkinci denklemi birinciden çıkararak $X$'i yok ederiz: $2Y = \begin{bmatrix} 5-1 & -1-7 \\ 2-(-4) & 8-2 \end{bmatrix} = \begin{bmatrix} 4 & -8 \\ 6 & 6 \end{bmatrix}$.`,
          String.raw`İki tarafı $\frac{1}{2}$ ile çarparız: $Y = \begin{bmatrix} 2 & -4 \\ 3 & 3 \end{bmatrix}$.`,
          String.raw`Sağlama: $X + Y = \begin{bmatrix} 5 & -1 \\ 2 & 8 \end{bmatrix}$ ve $X - Y = \begin{bmatrix} 1 & 7 \\ -4 & 2 \end{bmatrix}$ verildiği gibidir.`,
        ],
        finalAnswer: String.raw`$X = \begin{bmatrix} 3 & 3 \\ -1 & 5 \end{bmatrix}$ ve $Y = \begin{bmatrix} 2 & -4 \\ 3 & 3 \end{bmatrix}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch1-t2-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$$2X + \begin{bmatrix} 4 & -2 \\ 6 & 0 \end{bmatrix} = \begin{bmatrix} 10 & 4 \\ -2 & 8 \end{bmatrix}$$ matris denklemini sağlayan $X$ matrisini bulunuz.`,
        hint: String.raw`Bilinen matrisi eşitliğin sağından çıkarıp sonucu $\frac{1}{2}$ skaleriyle çarpınız.`,
        steps: [
          String.raw`$2X$ terimini yalnız bırakmak için bilinen matrisi her iki taraftan çıkarırız.`,
          String.raw`$2X = \begin{bmatrix} 10 - 4 & 4 - (-2) \\ -2 - 6 & 8 - 0 \end{bmatrix} = \begin{bmatrix} 6 & 6 \\ -8 & 8 \end{bmatrix}$.`,
          String.raw`Her elemanı $2$'ye böleriz: $X = \begin{bmatrix} 6/2 & 6/2 \\ -8/2 & 8/2 \end{bmatrix} = \begin{bmatrix} 3 & 3 \\ -4 & 4 \end{bmatrix}$.`,
        ],
        answer: String.raw`$X = \begin{bmatrix} 3 & 3 \\ -4 & 4 \end{bmatrix}$.`,
      },
      {
        id: 'ch1-t2-try-02',
        difficulty: 'Temel',
        prompt: String.raw`$$A = \begin{bmatrix} 1 & -2 \\ 3 & 0 \end{bmatrix}, \quad B = \begin{bmatrix} -2 & 4 \\ 1 & 5 \end{bmatrix}$$ olmak üzere $-2(A - 3B) + 4A - 5B$ ifadesini önce cebirsel olarak sadeleştirip ardından hesaplayınız.`,
        hint: String.raw`Dağılma özelliğini kullanarak benzer terimleri ($A$'lı ve $B$'li olanları) toplayınız.`,
        steps: [
          String.raw`Dağılma kuralıyla $-2(A - 3B) = -2A + 6B$ yazarız.`,
          String.raw`Benzer terimleri birleştiririz: $(-2A + 4A) + (6B - 5B) = 2A + B$.`,
          String.raw`$2A = \begin{bmatrix} 2 & -4 \\ 6 & 0 \end{bmatrix}$ değerini hesaplarız.`,
          String.raw`$B$'yi ekleriz: $2A + B = \begin{bmatrix} 2+(-2) & -4+4 \\ 6+1 & 0+5 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 7 & 5 \end{bmatrix}$.`,
        ],
        answer: String.raw`$2A + B = \begin{bmatrix} 0 & 0 \\ 7 & 5 \end{bmatrix}$.`,
      },
      {
        id: 'ch1-t2-try-03',
        difficulty: 'Orta',
        prompt: String.raw`$$2X + Y = \begin{bmatrix} 7 & -3 \\ 4 & 1 \end{bmatrix}, \quad X - Y = \begin{bmatrix} 2 & 6 \\ 5 & -4 \end{bmatrix}$$ sistemini sağlayan $X$ ve $Y$ matrislerini bulunuz.`,
        hint: String.raw`İki denklemi doğrudan topladığınızda $Y$ ortadan kalkar.`,
        steps: [
          String.raw`İki denklemi taraf tarafa toplarız: $3X = \begin{bmatrix} 7+2 & -3+6 \\ 4+5 & 1+(-4) \end{bmatrix} = \begin{bmatrix} 9 & 3 \\ 9 & -3 \end{bmatrix}$.`,
          String.raw`İki tarafı $\frac{1}{3}$ ile çarparız: $X = \begin{bmatrix} 3 & 1 \\ 3 & -1 \end{bmatrix}$.`,
          String.raw`İkinci denklemden $Y = X - \begin{bmatrix} 2 & 6 \\ 5 & -4 \end{bmatrix}$ yazarak $Y$'yi buluruz: $Y = \begin{bmatrix} 3-2 & 1-6 \\ 3-5 & -1-(-4) \end{bmatrix} = \begin{bmatrix} 1 & -5 \\ -2 & 3 \end{bmatrix}$.`,
          String.raw`Sağlama: $2X + Y = \begin{bmatrix} 6+1 & 2+(-5) \\ 6+(-2) & -2+3 \end{bmatrix} = \begin{bmatrix} 7 & -3 \\ 4 & 1 \end{bmatrix}$.`,
        ],
        answer: String.raw`$X = \begin{bmatrix} 3 & 1 \\ 3 & -1 \end{bmatrix}$ ve $Y = \begin{bmatrix} 1 & -5 \\ -2 & 3 \end{bmatrix}$.`,
      },
      {
        id: 'ch1-t2-try-04',
        difficulty: 'İleri',
        prompt: String.raw`$A$ ve $B$ aynı $3 \times 3$ mertebeden kare matrisler olmak üzere $\text{iz}(A) = 4$ ve $\text{iz}(B) = -2$ veriliyor. $\text{iz}(kA - 3B + 2I_3) = 20$ eşitliğini sağlayan $k$ reel sayısını bulunuz.`,
        hint: String.raw`İzin lineerlik kuralını kullanınız ve $\text{iz}(I_3)$ değerini hesaplamayı unutmayınız.`,
        steps: [
          String.raw`İzin lineerlik özelliğiyle ifadeyi parçalarız: $\text{iz}(kA - 3B + 2I_3) = k\,\text{iz}(A) - 3\,\text{iz}(B) + 2\,\text{iz}(I_3)$.`,
          String.raw`$I_3$ birim matrisinin köşegeninde üç tane $1$ olduğundan $\text{iz}(I_3) = 3$ olur.`,
          String.raw`Verilen değerleri yerine koyarız: $4k - 3(-2) + 2(3) = 20 \Rightarrow 4k + 6 + 6 = 20 \Rightarrow 4k + 12 = 20$.`,
          String.raw`Denklemi çözeriz: $4k = 8 \Rightarrow k = 2$.`,
        ],
        answer: String.raw`$k = 2$.`,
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
        text: String.raw`Bir matrisin esas köşegenini eksen gibi düşünüp tabloyu bu çizgi boyunca çevirdiğinizde $1$. satır $1$. sütuna, $2$. satır $2$. sütuna yerleşir. Dikdörtgen bir tablo bu hareketle yan yatmış olur; yani $m \times n$ boyutu $n \times m$ boyutuna dönüşür. Satırlarla sütunların rollerini değiştiren bu temel işleme transpoz (devrik) alma denir.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Transpoz (Devrik) Matris',
        body: [
          String.raw`$A = [a_{ij}]$ matrisi $m \times n$ mertebesinde olsun. $A$'nın satırlarını sütun, sütunlarını satır yaparak elde edilen $n \times m$ mertebesindeki matrise $A$'nın transpozu denir ve $A^T$ ile gösterilir. İndis diliyle $(A^T)_{ij} = a_{ji}$ eşitliği sağlanır.`,
        ],
      },
      {
        type: 'formula',
        latex: String.raw`A = \begin{bmatrix} 2 & 5 & -1 \\ 0 & 3 & 4 \end{bmatrix}_{2\times 3} \quad \Longrightarrow \quad A^T = \begin{bmatrix} 2 & 0 \\ 5 & 3 \\ -1 & 4 \end{bmatrix}_{3\times 2}`,
        caption: String.raw`$1$. satır $(2, 5, -1)$ artık $1$. sütun, $2$. satır $(0, 3, 4)$ ise $2$. sütundur. Köşegen üzerindeki $a_{11} = 2$ ve $a_{22} = 3$ yer değiştirmez.`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Transpozun Temel Özellikleri',
        body: [
          String.raw`Uygun mertebeden $A, B$ matrisleri ve $\lambda \in \mathbb{R}$ skaleri için aşağıdaki kurallar geçerlidir:`,
        ],
        latex: String.raw`\begin{aligned}
1.\ & (A^T)^T = A \quad \text{(çift transpoz)} \\
2.\ & (A + B)^T = A^T + B^T \quad \text{(toplamın transpozu)} \\
3.\ & (\lambda A)^T = \lambda A^T \quad \text{(skaler katın transpozu)} \\
4.\ & (AB)^T = B^T A^T \quad \text{(çarpımın transpozu — sıra tersine döner)}
\end{aligned}`,
      },
      {
        type: 'paragraph',
        text: String.raw`Dördüncü kuralda sıranın neden tersine döndüğünü, Bölüm 1.4'te tanımlayacağımız matris çarpımının boyut kuralıyla şimdiden görebiliriz. Diyelim ki $A$ matrisi $2 \times 3$, $B$ matrisi $3 \times 4$ mertebesindedir. Bu durumda $AB$ çarpımı $2 \times 4$, dolayısıyla $(AB)^T$ matrisi $4 \times 2$ boyutundadır. Eğer sırayı koruyup $A^T B^T$ yazmaya kalkarsak $(3 \times 2)(4 \times 3)$ çarpımı boyut uyumsuzluğundan tanımsız olur; doğru boyut yalnızca $B^T A^T$ ile $(4 \times 3)(3 \times 2) = 4 \times 2$ biçiminde tutar.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Simetrik ve Ters Simetrik Matrisler',
        body: [
          String.raw`Bir matrisi kendi transpozuyla karşılaştırabilmek için ikisinin de aynı mertebede olması gerekir ($m \times n = n \times m \Rightarrow m = n$). Bu nedenle simetrik ve ters simetrik olma kavramları yalnızca kare matrisler için tanımlıdır:`,
          String.raw`$A^T = A$ ise (her $i, j$ için $a_{ji} = a_{ij}$) $A$ matrisine simetrik matris denir. Elemanlar esas köşegene göre ayna simetrisi taşır.`,
          String.raw`$A^T = -A$ ise (her $i, j$ için $a_{ji} = -a_{ij}$) $A$ matrisine ters simetrik (antisimetrik) matris denir. Karşılıklı elemanlar birbirinin zıt işaretlisidir.`,
        ],
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Ters Simetrik Matrisin Köşegeni Neden Sıfır Olmak Zorundadır?',
        body: [
          String.raw`Ters simetrik bir $A$ matrisinde $A^T = -A$ eşitliği her $(i,j)$ konumunda $a_{ji} = -a_{ij}$ anlamına gelir. Esas köşegen elemanlarını incelemek için $j = i$ seçelim:`,
          String.raw`Bu sonuç aynı zamanda her ters simetrik matrisin izinin zorunlu olarak sıfır olduğunu gösterir: $\text{iz}(A) = \sum_{i=1}^{n} a_{ii} = 0$.`,
        ],
        latex: String.raw`a_{ii} = -a_{ii} \implies a_{ii} + a_{ii} = 0 \implies 2a_{ii} = 0 \implies a_{ii} = 0 \quad (\forall i = 1, \dots, n)`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Kaynak PDF Düzeltme Notu (s. 9)',
        body: [
          String.raw`Kaynak ders notunun 9. sayfasında ters simetrik matris örneği olarak verilen matriste $b_{11} = 1$ basılmıştır. $B^T = -B$ koşulu $b_{11} = -b_{11} \implies b_{11} = 0$ gerektirdiğinden bu değer bir dizgi hatasıdır. Doğru biçim:`,
        ],
        latex: String.raw`B = \begin{bmatrix} 0 & 3 & 2 \\ -3 & 0 & -3 \\ -2 & 3 & 0 \end{bmatrix}`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Simetrik ve Ters Simetrik Ayrıştırma',
        body: [
          String.raw`Herhangi bir $n \times n$ kare matris $A$, biricik (tek) biçimde bir simetrik matris $S$ ile bir ters simetrik matris $K$'nın toplamı olarak yazılabilir:`,
        ],
        latex: String.raw`A = S + K, \qquad S = \frac{1}{2}(A + A^T), \qquad K = \frac{1}{2}(A - A^T)`,
      },
      {
        type: 'paragraph',
        text: String.raw`Bu ayrıştırma formülünü ezberlemeden adım adım türetebiliriz. Diyelim ki $A = S + K$ eşitliğini sağlayan simetrik bir $S$ ($S^T = S$) ve ters simetrik bir $K$ ($K^T = -K$) var. İki tarafın transpozunu aldığımızda $A^T = (S + K)^T = S^T + K^T = S - K$ elde ederiz. Şimdi $A = S + K$ ile $A^T = S - K$ denklemlerini taraf tarafa toplarsak $K$'lar sadeleşir ve $A + A^T = 2S$, buradan $S = \frac{1}{2}(A + A^T)$ çıkar. İkinci denklemi birinciden çıkarırsak bu kez $S$'ler sadeleşir ve $A - A^T = 2K$, buradan $K = \frac{1}{2}(A - A^T)$ bulunur. Tersine, bu tanımlarla gerçekten $S^T = \frac{1}{2}(A^T + (A^T)^T) = \frac{1}{2}(A^T + A) = S$, $K^T = \frac{1}{2}(A^T - (A^T)^T) = \frac{1}{2}(A^T - A) = -K$ ve $S + K = \frac{1}{2}(2A) = A$ sağlanır. Herhangi bir geçerli $(S, K)$ çifti zorunlu olarak aynı iki ifadeye eşit çıktığından bu ayrıştırma yalnızca var olmakla kalmaz, aynı zamanda tektir.`,
      },
      {
        type: 'formula',
        latex: String.raw`\text{iz}(A^T) = \text{iz}(A), \qquad \text{iz}(A) = \text{iz}(S) + \underbrace{\text{iz}(K)}_{0} = \text{iz}(S)`,
        caption: String.raw`Transpoz alma köşegen elemanlarını değiştirmediği için iz değişmez. Bu nedenle bir kare matrisin izinin tamamı simetrik parçasında taşınır.`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Sık Yapılan Hatalar',
        body: [
          String.raw`Dikdörtgen matriste simetri aramak: $2 \times 3$ bir matrisin transpozu $3 \times 2$ olacağından asla simetrik ya da ters simetrik olamaz.`,
          String.raw`Köşegeni atlamak: Bir matrisin köşegen dışı elemanları zıt işaretli olsa bile köşegen elemanlarından tek bir tanesi sıfırdan farklıysa matris ters simetrik değildir.`,
          String.raw`Çarpım transpozunda sırayı korumak: $(AB)^T$ ifadesini $A^T B^T$ diye açmak hatalıdır; doğrusu $B^T A^T$ biçimindedir.`,
        ],
      },
      {
        type: 'list',
        items: [
          String.raw`**Simetrik testi:** Kare matris mi? Esas köşegene göre karşılıklı her çift $a_{ij} = a_{ji}$ sağlıyor mu?`,
          String.raw`**Ters simetrik testi:** Kare matris mi? Esas köşegendeki her eleman $0$ mı? Karşılıklı her çift $a_{ij} = -a_{ji}$ sağlıyor mu?`,
          String.raw`**Ayrıştırma kontrolü:** Bulduğun $S$ simetrik mi, $K$ ters simetrik mi ve $S + K$ gerçekten $A$'ya eşit mi?`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch1-t3-ex-01',
        title: '2×2 Matrisi Simetrik ve Ters Simetrik Parçalara Ayırma',
        problem: String.raw`$$A = \begin{bmatrix} 4 & 7 \\ 1 & -2 \end{bmatrix}$$ matrisini bir simetrik ($S$) ve bir ters simetrik ($K$) matrisin toplamı olarak yazınız.`,
        steps: [
          String.raw`Ayrıştırma formülü $S = \frac{1}{2}(A + A^T)$ ve $K = \frac{1}{2}(A - A^T)$ şeklindedir. Önce satırları sütun yaparak $A^T = \begin{bmatrix} 4 & 1 \\ 7 & -2 \end{bmatrix}$ buluruz.`,
          String.raw`Simetrik parça: $A + A^T = \begin{bmatrix} 4+4 & 7+1 \\ 1+7 & -2+(-2) \end{bmatrix} = \begin{bmatrix} 8 & 8 \\ 8 & -4 \end{bmatrix}$. İkiye bölünce $S = \begin{bmatrix} 4 & 4 \\ 4 & -2 \end{bmatrix}$ elde edilir ($S^T = S$).`,
          String.raw`Ters simetrik parça: $A - A^T = \begin{bmatrix} 4-4 & 7-1 \\ 1-7 & -2-(-2) \end{bmatrix} = \begin{bmatrix} 0 & 6 \\ -6 & 0 \end{bmatrix}$. İkiye bölünce $K = \begin{bmatrix} 0 & 3 \\ -3 & 0 \end{bmatrix}$ elde edilir ($K^T = -K$ ve köşegen sıfırdır).`,
          String.raw`Sağlama: $S + K = \begin{bmatrix} 4+0 & 4+3 \\ 4+(-3) & -2+0 \end{bmatrix} = \begin{bmatrix} 4 & 7 \\ 1 & -2 \end{bmatrix} = A$.`,
        ],
        finalAnswer: String.raw`$S = \begin{bmatrix} 4 & 4 \\ 4 & -2 \end{bmatrix}$ ve $K = \begin{bmatrix} 0 & 3 \\ -3 & 0 \end{bmatrix}$.`,
      },
      {
        id: 'ch1-t3-ex-02',
        title: '3×3 Matriste Kesirli Ayrıştırma',
        problem: String.raw`$$B = \begin{bmatrix} 2 & 4 & -1 \\ 1 & 6 & 3 \\ -3 & 1 & -2 \end{bmatrix}$$ matrisini simetrik ($S$) ve ters simetrik ($K$) parçalarının toplamı olarak yazıp izleri kontrol ediniz.`,
        steps: [
          String.raw`Satırları sütun yaparak transpozu yazarız: $B^T = \begin{bmatrix} 2 & 1 & -3 \\ 4 & 6 & 1 \\ -1 & 3 & -2 \end{bmatrix}$.`,
          String.raw`$B + B^T = \begin{bmatrix} 2+2 & 4+1 & -1+(-3) \\ 1+4 & 6+6 & 3+1 \\ -3+(-1) & 1+3 & -2+(-2) \end{bmatrix} = \begin{bmatrix} 4 & 5 & -4 \\ 5 & 12 & 4 \\ -4 & 4 & -4 \end{bmatrix}$. Yarısını alınca $S = \begin{bmatrix} 2 & 5/2 & -2 \\ 5/2 & 6 & 2 \\ -2 & 2 & -2 \end{bmatrix}$ ($S^T = S$).`,
          String.raw`$B - B^T = \begin{bmatrix} 2-2 & 4-1 & -1-(-3) \\ 1-4 & 6-6 & 3-1 \\ -3-(-1) & 1-3 & -2-(-2) \end{bmatrix} = \begin{bmatrix} 0 & 3 & 2 \\ -3 & 0 & 2 \\ -2 & -2 & 0 \end{bmatrix}$. Yarısını alınca $K = \begin{bmatrix} 0 & 3/2 & 1 \\ -3/2 & 0 & 1 \\ -1 & -1 & 0 \end{bmatrix}$ ($K^T = -K$).`,
          String.raw`Toplam kontrolü: $(1,2)$ konumunda $5/2 + 3/2 = 8/2 = 4$, $(2,1)$ konumunda $5/2 - 3/2 = 2/2 = 1$; diğer konumlar da doğrudan $B$ ile eşleşir. İz kontrolü: $\text{iz}(B) = 2 + 6 - 2 = 6 = \text{iz}(S) + \text{iz}(K) = 6 + 0$.`,
        ],
        finalAnswer: String.raw`$S = \begin{bmatrix} 2 & 5/2 & -2 \\ 5/2 & 6 & 2 \\ -2 & 2 & -2 \end{bmatrix}$ ve $K = \begin{bmatrix} 0 & 3/2 & 1 \\ -3/2 & 0 & 1 \\ -1 & -1 & 0 \end{bmatrix}$.`,
      },
      {
        id: 'ch1-t3-ex-03',
        title: 'Transpoz İçeren Matris Denklemini Çözme',
        problem: String.raw`$$X + 2X^T = C, \qquad C = \begin{bmatrix} 6 & 1 \\ 5 & 9 \end{bmatrix}$$ denklemini sağlayan $2 \times 2$ boyutlu $X$ matrisini bulunuz.`,
        steps: [
          String.raw`İlk denklem (1): $X + 2X^T = C$. Her iki tarafın transpozunu alıp $(X^T)^T = X$ kuralını uygulayarak ikinci denklemi (2) elde ederiz: $X^T + 2X = C^T$.`,
          String.raw`$X^T$ terimini yok etmek için (2) denklemini $2$ ile çarpıp (1) denklemini çıkarırız: $(4X + 2X^T) - (X + 2X^T) = 2C^T - C \Rightarrow 3X = 2C^T - C$.`,
          String.raw`$C^T = \begin{bmatrix} 6 & 5 \\ 1 & 9 \end{bmatrix}$ olduğundan $2C^T = \begin{bmatrix} 12 & 10 \\ 2 & 18 \end{bmatrix}$ hesaplarız.`,
          String.raw`Çıkarma: $2C^T - C = \begin{bmatrix} 12-6 & 10-1 \\ 2-5 & 18-9 \end{bmatrix} = \begin{bmatrix} 6 & 9 \\ -3 & 9 \end{bmatrix}$. Üçe bölünce $X = \begin{bmatrix} 2 & 3 \\ -1 & 3 \end{bmatrix}$.`,
          String.raw`Sağlama: $X + 2X^T = \begin{bmatrix} 2 & 3 \\ -1 & 3 \end{bmatrix} + 2\begin{bmatrix} 2 & -1 \\ 3 & 3 \end{bmatrix} = \begin{bmatrix} 2+4 & 3-2 \\ -1+6 & 3+6 \end{bmatrix} = \begin{bmatrix} 6 & 1 \\ 5 & 9 \end{bmatrix} = C$.`,
        ],
        finalAnswer: String.raw`$X = \begin{bmatrix} 2 & 3 \\ -1 & 3 \end{bmatrix}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch1-t3-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$$T = \begin{bmatrix} a - 2 & 5 & -c \\ b + 1 & 0 & 4 \\ 3 & -4 & d \end{bmatrix}$$ matrisinin ters simetrik olması için $a, b, c, d$ değerleri ne olmalıdır?`,
        hint: String.raw`Ters simetrik matriste $t_{ii} = 0$ ve $t_{ij} = -t_{ji}$ koşullarını kullanınız.`,
        steps: [
          String.raw`Ters simetrik koşul ($T^T = -T$) gereği esas köşegen sıfırdır ($t_{ii} = 0$) ve simetrik konumlar zıt işaretlidir ($t_{ij} = -t_{ji}$).`,
          String.raw`Esas köşegeni sıfıra eşitleriz: $t_{11} = a - 2 = 0 \Rightarrow a = 2$ ve $t_{33} = d = 0$ ($t_{22} = 0$ zaten sağlanıyor).`,
          String.raw`$(2,1)$ ve $(1,2)$ konumlarından: $b + 1 = -5 \Rightarrow b = -6$.`,
          String.raw`$(1,3)$ ve $(3,1)$ konumlarından: $-c = -3 \Rightarrow c = 3$. ($(2,3)$ ve $(3,2)$ için $4 = -(-4)$ zaten sağlanır.)`,
        ],
        answer: String.raw`$a = 2$, $b = -6$, $c = 3$, $d = 0$.`,
      },
      {
        id: 'ch1-t3-try-02',
        difficulty: 'Temel',
        prompt: String.raw`$$A = \begin{bmatrix} 1 & -2 & 4 \\ 3 & 0 & -1 \end{bmatrix}, \quad B = \begin{bmatrix} 2 & 5 \\ -1 & 3 \\ 0 & 4 \end{bmatrix}$$ matrisleri için $(2A - B^T)^T$ matrisini bulunuz.`,
        hint: String.raw`Transpoz özellikleriyle ifadeyi $(2A - B^T)^T = 2A^T - B$ biçimine getirirseniz daha az işlem yaparsınız.`,
        steps: [
          String.raw`Transpozun toplama, skaler çarpım ve çift transpoz özelliklerini kullanırız: $(2A - B^T)^T = 2A^T - (B^T)^T = 2A^T - B$.`,
          String.raw`$A^T = \begin{bmatrix} 1 & 3 \\ -2 & 0 \\ 4 & -1 \end{bmatrix}$ olduğundan $2A^T = \begin{bmatrix} 2 & 6 \\ -4 & 0 \\ 8 & -2 \end{bmatrix}$ ($3 \times 2$).`,
          String.raw`$B$'yi çıkarırız: $2A^T - B = \begin{bmatrix} 2-2 & 6-5 \\ -4-(-1) & 0-3 \\ 8-0 & -2-4 \end{bmatrix} = \begin{bmatrix} 0 & 1 \\ -3 & -3 \\ 8 & -6 \end{bmatrix}$.`,
        ],
        answer: String.raw`$(2A - B^T)^T = \begin{bmatrix} 0 & 1 \\ -3 & -3 \\ 8 & -6 \end{bmatrix}$.`,
      },
      {
        id: 'ch1-t3-try-03',
        difficulty: 'Orta',
        prompt: String.raw`$$M = \begin{bmatrix} 6 & -3 \\ 5 & -4 \end{bmatrix}$$ matrisini bir simetrik ($S$) ve bir ters simetrik ($K$) matrisin toplamı olarak yazınız.`,
        hint: String.raw`$S = \frac{1}{2}(M + M^T)$ ve $K = \frac{1}{2}(M - M^T)$ formüllerini uygulayınız.`,
        steps: [
          String.raw`$M^T = \begin{bmatrix} 6 & 5 \\ -3 & -4 \end{bmatrix}$ bulunur.`,
          String.raw`$M + M^T = \begin{bmatrix} 6+6 & -3+5 \\ 5+(-3) & -4+(-4) \end{bmatrix} = \begin{bmatrix} 12 & 2 \\ 2 & -8 \end{bmatrix} \Rightarrow S = \begin{bmatrix} 6 & 1 \\ 1 & -4 \end{bmatrix}$.`,
          String.raw`$M - M^T = \begin{bmatrix} 6-6 & -3-5 \\ 5-(-3) & -4-(-4) \end{bmatrix} = \begin{bmatrix} 0 & -8 \\ 8 & 0 \end{bmatrix} \Rightarrow K = \begin{bmatrix} 0 & -4 \\ 4 & 0 \end{bmatrix}$.`,
          String.raw`Sağlama: $S + K = \begin{bmatrix} 6+0 & 1+(-4) \\ 1+4 & -4+0 \end{bmatrix} = \begin{bmatrix} 6 & -3 \\ 5 & -4 \end{bmatrix} = M$.`,
        ],
        answer: String.raw`$S = \begin{bmatrix} 6 & 1 \\ 1 & -4 \end{bmatrix}$ ve $K = \begin{bmatrix} 0 & -4 \\ 4 & 0 \end{bmatrix}$.`,
      },
      {
        id: 'ch1-t3-try-04',
        difficulty: 'İleri',
        prompt: String.raw`$$3X - X^T = D, \qquad D = \begin{bmatrix} 4 & 8 \\ 0 & -6 \end{bmatrix}$$ eşitliğini sağlayan $X$ matrisini bulunuz.`,
        hint: String.raw`Eşitliğin her iki tarafının transpozunu alarak ikinci bir denklem üretip $X^T$'yi yok ediniz.`,
        steps: [
          String.raw`Verilen denklem (1): $3X - X^T = D$. Her iki tarafın transpozunu alırız (2): $3X^T - X = D^T$.`,
          String.raw`$X^T$ terimini yok etmek için (1) denklemini $3$ ile çarpıp (2) ile toplarız: $(9X - 3X^T) + (3X^T - X) = 3D + D^T \Rightarrow 8X = 3D + D^T$.`,
          String.raw`$3D = \begin{bmatrix} 12 & 24 \\ 0 & -18 \end{bmatrix}$ ve $D^T = \begin{bmatrix} 4 & 0 \\ 8 & -6 \end{bmatrix}$ hesaplanır. Toplam: $3D + D^T = \begin{bmatrix} 16 & 24 \\ 8 & -24 \end{bmatrix}$.`,
          String.raw`İki tarafı $\frac{1}{8}$ ile çarparız: $X = \begin{bmatrix} 2 & 3 \\ 1 & -3 \end{bmatrix}$.`,
          String.raw`Sağlama: $3X - X^T = \begin{bmatrix} 6 & 9 \\ 3 & -9 \end{bmatrix} - \begin{bmatrix} 2 & 1 \\ 3 & -3 \end{bmatrix} = \begin{bmatrix} 4 & 8 \\ 0 & -6 \end{bmatrix} = D$. (Aynı yöntem, $|a| \ne |b|$ olduğu sürece her $aX + bX^T = D$ denklemine tek bir çözüm verir.)`,
        ],
        answer: String.raw`$X = \begin{bmatrix} 2 & 3 \\ 1 & -3 \end{bmatrix}$.`,
      },
    ],
  },
];
