import type { TopicContent } from '../../types/curriculum';

export const CH02B_TOPICS: TopicContent[] = [
  {
    id: 'ch2-t5',
    chapterId: 'ch2',
    number: '2.5',
    title: 'Homojen Lineer Sistemler',
    shortSummary: 'Aşikar ve aşikar olmayan çözümler; denklem sayısı bilinmeyenden az olduğunda garanti.',
    pdfPages: 'PDF s. 49–52',
    blocks: [
      {
        type: 'paragraph',
        text: String.raw`Şimdiye kadar incelediğimiz sistemlerde sağ taraftaki sabitler keyfi sayılardı ve bu yüzden doğrular ya da düzlemler bazen hiç kesişmeyip tutarsız sonuç verebiliyordu. Sağ taraftaki tüm sabitleri sıfıra eşitlediğimizde resim köklü biçimde değişir: her denklem otomatik olarak orijinden geçer. Sıfır noktası bütün denklemleri aynı anda sağladığı için bu aile kendi özel adını ve son derece kullanışlı bir garanti teoremini hak eder.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Homojen Lineer Sistem, Aşikar ve Aşikar Olmayan Çözüm',
        body: [
          String.raw`$A$ bir $m \times n$ katsayılar matrisi olmak üzere tüm sağ taraf sabitleri sıfır olan $A\mathbf{x} = \mathbf{0}$ biçimindeki sisteme homojen lineer sistem denir.`,
          String.raw`$x_1 = x_2 = \dots = x_n = 0$ ($\mathbf{x} = \mathbf{0}$) seçildiğinde her satırda $a_{i1}(0) + \dots + a_{in}(0) = 0$ elde edilir; bu her zaman var olan çözüme aşikar (trivial) çözüm denir. Bileşenlerinden en az biri sıfırdan farklı olan çözümlere ise aşikar olmayan (nontrivial) çözüm adı verilir.`,
        ],
        latex: String.raw`A\mathbf{x} = \mathbf{0} \quad \Longleftrightarrow \quad \begin{cases} a_{11}x_1 + a_{12}x_2 + \cdots + a_{1n}x_n = 0 \\ a_{21}x_1 + a_{22}x_2 + \cdots + a_{2n}x_n = 0 \\ \vdots \\ a_{m1}x_1 + a_{m2}x_2 + \cdots + a_{mn}x_n = 0 \end{cases}`,
      },
      {
        type: 'paragraph',
        text: String.raw`Buradan hemen iki pratik sonuç çıkar. İlk olarak, homojen bir sistem asla tutarsız olamaz çünkü orijin her zaman çözüm kümesindedir. İkinci olarak, $[A \mid \mathbf{0}]$ ilaveli matrisinin en sağ sütunu tamamen sıfırdır; satır takası, sıfır olmayan bir sayıyla çarpma ya da bir satırın katını diğerine ekleme işlemlerinin hiçbiri sıfırları sıfır dışı bir sayıya çeviremez. Dolayısıyla işlem boyunca sağdaki sıfır sütununu taşımak yerine doğrudan katsayılar matrisi $A$’yı indirgemek yeterlidir.`,
      },
      {
        type: 'heading',
        text: 'Yalnızca İki Olası Sonuç ve Süperpozisyon',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'İki Seçenek Teoremi',
        body: [
          String.raw`Bir homojen lineer sistemin çözüm kümesi için yalnızca iki ihtimal vardır: ya sadece aşikar çözüm ($\{\mathbf{0}\}$) vardır ya da aşikar çözüme ek olarak sonsuz sayıda aşikar olmayan çözüm bulunur.`,
          String.raw`Neden? Eğer $\mathbf{u} \ne \mathbf{0}$ vektörü $A\mathbf{u} = \mathbf{0}$ eşitliğini sağlıyorsa, herhangi bir $c \in \mathbb{R}$ sabiti için $A(c\mathbf{u}) = c(A\mathbf{u}) = c\mathbf{0} = \mathbf{0}$ olur. Yani tek bir sıfır dışı çözümün bütün katları da çözümdür ve bu anında sonsuz çözüm üretir. Benzer şekilde $\mathbf{u}$ ve $\mathbf{v}$ iki çözümse toplamları $\mathbf{u} + \mathbf{v}$ de çözümdür.`,
        ],
      },
      {
        type: 'formula',
        latex: String.raw`A\mathbf{u} = \mathbf{0},\; A\mathbf{v} = \mathbf{0} \;\Longrightarrow\; A(c_1\mathbf{u} + c_2\mathbf{v}) = c_1 A\mathbf{u} + c_2 A\mathbf{v} = \mathbf{0}`,
        caption: String.raw`Herhangi iki çözümün lineer bileşimi yine bir çözümdür; bu nedenle çözüm kümesi orijinden geçen düz bir yapı oluşturur.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Bilinmeyen Sayısı Denklem Sayısından Fazlaysa Garanti (m < n)',
        body: [
          String.raw`$m$ denklemli ve $n$ bilinmeyenli bir homojen sistemde $m < n$ (bilinmeyen sayısı denklem sayısından fazla) ise sistemin mutlaka aşikar olmayan sonsuz sayıda çözümü vardır.`,
          String.raw`Kanıt fikri pivot sayımına dayanır: $A$ matrisinin $m$ satırı vardır ve her satırda en fazla bir pivot bulunabilir. Dolayısıyla toplam pivot sayısı $r$ için $r \le m$ olur. Elimizde $n$ değişken sütunu bulunduğundan ve $m < n$ olduğu için $n - r \ge n - m \ge 1$ sütunda pivot yoktur. Pivot olmayan her sütun $t \in \mathbb{R}$ gibi bir serbest parametre doğurur ve bu da sonsuz sayıda sıfır dışı çözümü garanti eder.`,
        ],
      },
      {
        type: 'heading',
        text: 'Geometrik Yorum ve Serbest Değişken Sayısı',
      },
      {
        type: 'table',
        headers: ['Serbest Değişken ($n - r$)', 'Geometrik Şekil', 'Örnek Çözüm Kümesi'],
        rows: [
          ['$0$ (tüm sütunlarda pivot var)', 'Yalnızca orijin noktası', String.raw`$\{(0, 0)\}$`],
          ['$1$ serbest değişken', 'Orijinden geçen bir doğru', String.raw`$\{t(1, 2) \mid t \in \mathbb{R}\}$`],
          ['$2$ serbest değişken', 'Orijinden geçen bir düzlem', String.raw`$\{s(1,0,-1) + t(0,1,2) \mid s,t \in \mathbb{R}\}$`],
        ],
        caption: String.raw`Serbest değişken sayısı arttıkça çözüm kümesi orijinden geçen daha yüksek boyutlu düz bir yapıya genişler.`,
      },
      {
        type: 'callout',
        kind: 'note',
        title: String.raw`Homojen Olmayan Sistem ($A\mathbf{x} = \mathbf{b}$) ile Bağ`,
        body: [
          String.raw`Tutarlı bir $A\mathbf{x} = \mathbf{b}$ sisteminin herhangi bir özel çözümü $\mathbf{x}_p$ ve $A\mathbf{x} = \mathbf{0}$ homojen sisteminin bir çözümü $\mathbf{x}_h$ ise $A(\mathbf{x}_p + \mathbf{x}_h) = A\mathbf{x}_p + A\mathbf{x}_h = \mathbf{b} + \mathbf{0} = \mathbf{b}$ olur. Başka bir deyişle homojen olmayan tutarlı bir sistemin tüm çözümleri, orijinden geçen homojen çözüm kümesinin $\mathbf{x}_p$ kadar ötelenmiş hâlidir.`,
        ],
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Homojen Sistem Çözüm Adımları',
        body: [
          String.raw`1. Yalnızca $A$ katsayılar matrisini yaz (sağ sütun hep $0$ kalacaktır).`,
          String.raw`2. Elementer satır işlemleriyle $A$’yı RREF biçimine indirge.`,
          String.raw`3. Pivot sütunlarındaki değişkenleri pivot olmayan (serbest) değişkenler cinsinden ifade et.`,
          String.raw`4. Çözümü parametre vektörlerinin lineer bileşimi olarak yaz ve her parametrenin $\mathbb{R}$’de olduğunu belirt.`,
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Teoremin Tersini Kurma Hatası',
        body: [
          String.raw`$m < n$ koşulu aşikar olmayan çözümü garanti eder, ancak tersi doğru değildir. Denklem sayısı bilinmeyene eşit ya da fazla olsa bile ($m \ge n$) satırlardan biri diğerlerinin katıysa yine sonsuz çözüm çıkar. Örneğin $x + y = 0$ ve $2x + 2y = 0$ sisteminde $m = n = 2$ olmasına rağmen $\mathbf{x} = t(-1, 1)$ sonsuz çözümü vardır.`,
          String.raw`Ayrıca bu teorem yalnızca homojen sistemler içindir: homojen olmayan bir sistemde $m < n$ olsa bile çelişki çıkıp çözüm kümesi boş olabilir (örneğin $x + y + z = 1$ ve $2x + 2y + 2z = 3$).`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t5-ex-01',
        title: 'Sonsuz Çözümlü 2×3 Homojen Sistem',
        problem: String.raw`$$\begin{cases} x_1 + 2x_2 - x_3 = 0 \\ 2x_1 + 3x_2 + x_3 = 0 \end{cases}$$ homojen sisteminin genel çözümünü bulunuz.`,
        steps: [
          String.raw`Bilinmeyen sayısı ($n = 3$) denklem sayısından ($m = 2$) fazla olduğundan pivot sayım teoremi gereği en az $3 - 2 = 1$ serbest değişken ve dolayısıyla sonsuz sayıda aşikar olmayan çözüm garantidir.`,
          String.raw`Sağ sütun hep sıfır kalacağından yalnızca katsayılar matrisini yazarız: $A = \begin{bmatrix} 1 & 2 & -1 \\ 2 & 3 & 1 \end{bmatrix}$.`,
          String.raw`$(1,1)$ pivotunun altını sıfırlamak için $R_2 - 2R_1 \to R_2$ uygularız; 2. satır $(2-2,\; 3-4,\; 1-(-2)) = (0, -1, 3)$ olur: $\begin{bmatrix} 1 & 2 & -1 \\ 0 & -1 & 3 \end{bmatrix}$.`,
          String.raw`2. pivotu $+1$ yapmak için $-R_2 \to R_2$ uygularız: $\begin{bmatrix} 1 & 2 & -1 \\ 0 & 1 & -3 \end{bmatrix}$. Ardından 2. pivotun üstündeki $2$’yi sıfırlamak için $R_1 - 2R_2 \to R_1$ uygularız: $(1,\; 2-2,\; -1-2(-3)) = (1, 0, 5)$, yani $\begin{bmatrix} 1 & 0 & 5 \\ 0 & 1 & -3 \end{bmatrix}$.`,
          String.raw`3. sütunda pivot olmadığından $x_3 = t \in \mathbb{R}$ serbest değişken seçilir. Satırlardan $x_1 + 5t = 0 \implies x_1 = -5t$ ve $x_2 - 3t = 0 \implies x_2 = 3t$ elde edilir.`,
          String.raw`Sağlama ($t = 1$ için $(-5, 3, 1)$): $-5 + 2(3) - 1 = 0$ ve $2(-5) + 3(3) + 1 = 0$.`,
        ],
        finalAnswer: String.raw`$\mathbf{x} = t(-5, 3, 1)$, $t \in \mathbb{R}$.`,
      },
      {
        id: 'ch2-t5-ex-02',
        title: 'Kare (3×3) Homojen Sistemde Aşikar Olmayan Çözüm',
        problem: String.raw`$$\begin{cases} x_1 - 2x_2 + x_3 = 0 \\ 2x_1 - x_2 + 5x_3 = 0 \\ x_1 + x_2 + 4x_3 = 0 \end{cases}$$ sistemini çözerek $m = n$ iken neden sonsuz çözüm çıkabildiğini gösteriniz.`,
        steps: [
          String.raw`Burada $m = n = 3$ olduğu için $m < n$ garantisi uygulanmaz; katsayılar matrisi $A = \begin{bmatrix} 1 & -2 & 1 \\ 2 & -1 & 5 \\ 1 & 1 & 4 \end{bmatrix}$ doğrudan indirgenir.`,
          String.raw`1. sütunu temizlemek için $R_2 - 2R_1 \to R_2$ ($(0,\; -1+4,\; 5-2) = (0, 3, 3)$) ve $R_3 - R_1 \to R_3$ ($(0,\; 1+2,\; 4-1) = (0, 3, 3)$) uygularız: $\begin{bmatrix} 1 & -2 & 1 \\ 0 & 3 & 3 \\ 0 & 3 & 3 \end{bmatrix}$.`,
          String.raw`2. ve 3. satırların birebir aynı olduğunu görürüz: $R_3 - R_2 \to R_3$ ile 3. satır tamamen sıfırlanır. Ardından $\frac{1}{3}R_2 \to R_2$ ile pivotu $1$ yaparız: $\begin{bmatrix} 1 & -2 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 0 \end{bmatrix}$.`,
          String.raw`RREF için $R_1 + 2R_2 \to R_1$ uygularız: $(1,\; -2+2,\; 1+2) = (1, 0, 3)$, yani $\begin{bmatrix} 1 & 0 & 3 \\ 0 & 1 & 1 \\ 0 & 0 & 0 \end{bmatrix}$.`,
          String.raw`Bir satır sıfırlandığı için pivot sayısı $r = 2 < 3$ kaldı; 3. sütun serbest değişken ($x_3 = t \in \mathbb{R}$) üretti. Satırlardan $x_1 = -3t$ ve $x_2 = -t$ bulunur.`,
          String.raw`Sağlama ($t = 1$ için $(-3, -1, 1)$): $-3 + 2 + 1 = 0$, $-6 + 1 + 5 = 0$ ve $-3 - 1 + 4 = 0$.`,
        ],
        finalAnswer: String.raw`$\mathbf{x} = t(-3, -1, 1)$, $t \in \mathbb{R}$ (orijinden geçen bir doğru).`,
      },
      {
        id: 'ch2-t5-ex-03',
        title: 'İki Parametreli 3×5 Homojen Sistem',
        problem: String.raw`$$\begin{cases} x_1 + 2x_2 + x_3 + x_5 = 0 \\ 2x_1 + 4x_2 + x_3 - x_4 + x_5 = 0 \\ x_1 + 2x_2 + x_3 + x_4 = 0 \end{cases}$$ sisteminin genel çözümünü vektör formunda yazınız.`,
        steps: [
          String.raw`$m = 3 < n = 5$ olduğu için en az $2$ serbest değişken vardır. Katsayılar matrisi: $A = \begin{bmatrix} 1 & 2 & 1 & 0 & 1 \\ 2 & 4 & 1 & -1 & 1 \\ 1 & 2 & 1 & 1 & 0 \end{bmatrix}$.`,
          String.raw`$R_2 - 2R_1 \to R_2$ ($(0, 0, -1, -1, -1)$) ve $R_3 - R_1 \to R_3$ ($(0, 0, 0, 1, -1)$) uygulayalım. Ardından $-R_2 \to R_2$ ile 2. pivotu $+1$ yapalım: $\begin{bmatrix} 1 & 2 & 1 & 0 & 1 \\ 0 & 0 & 1 & 1 & 1 \\ 0 & 0 & 0 & 1 & -1 \end{bmatrix}$.`,
          String.raw`RREF için yukarı doğru temizleyelim: $R_2 - R_3 \to R_2$ ile $(0, 0, 1, 0, 2)$ elde edilir; sonra $R_1 - R_2 \to R_1$ ile $(1, 2, 0, 0, -1)$ bulunur: $\begin{bmatrix} 1 & 2 & 0 & 0 & -1 \\ 0 & 0 & 1 & 0 & 2 \\ 0 & 0 & 0 & 1 & -1 \end{bmatrix}$.`,
          String.raw`Pivot sütunları $1, 3, 4$; pivot olmayan sütunlar $2$ ve $5$’tir. Dolayısıyla $x_2 = s$ ve $x_5 = t$ ($s, t \in \mathbb{R}$) serbest parametre seçilir.`,
          String.raw`Pivot değişkenlerini çözelim: $x_4 - t = 0 \implies x_4 = t$, $x_3 + 2t = 0 \implies x_3 = -2t$ ve $x_1 + 2s - t = 0 \implies x_1 = -2s + t$.`,
          String.raw`Vektör formunda ayrıştırıp kontrol edelim: $\mathbf{x} = (-2s+t,\; s,\; -2t,\; t,\; t) = s(-2, 1, 0, 0, 0) + t(1, 0, -2, 1, 1)$. 2. denklemde kontrol: $2(-2s+t)+4s-2t-t+t = 0$.`,
        ],
        finalAnswer: String.raw`$\mathbf{x} = s(-2, 1, 0, 0, 0) + t(1, 0, -2, 1, 1)$, $s, t \in \mathbb{R}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch2-t5-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$$\begin{cases} 3x - y = 0 \\ 2x + 5y = 0 \end{cases}$$ homojen sisteminin yalnızca aşikar çözüme mi yoksa sonsuz çözüme mi sahip olduğunu belirleyiniz.`,
        steps: [
          String.raw`Burada $m = n = 2$ olduğundan $m < n$ garantisi işlemez; iki denklemin birbirinin katı olup olmadığını kontrol ederiz.`,
          String.raw`Katsayılar matrisi $A = \begin{bmatrix} 3 & -1 \\ 2 & 5 \end{bmatrix}$ için $ad - bc = 3(5) - (-1)(2) = 15 + 2 = 17 \ne 0$ olduğundan matris terslenebilirdir (iki doğrunun eğimleri farklıdır).`,
          String.raw`Orijinden geçen ve birbirine paralel olmayan iki doğru yalnızca orijinde kesiştiğinden sistemin yalnızca aşikar çözümü vardır.`,
        ],
        answer: String.raw`Yalnızca aşikar çözüm: $(x, y) = (0, 0)$.`,
      },
      {
        id: 'ch2-t5-try-02',
        difficulty: 'Orta',
        prompt: String.raw`$$\begin{cases} x + 2y = 0 \\ 3x + ky = 0 \end{cases}$$ homojen sisteminin aşikar olmayan çözüme sahip olması için $k$ kaç olmalıdır? Bu $k$ değeri için genel çözümü yazınız.`,
        hint: String.raw`$R_2 - 3R_1 \to R_2$ işlemini uygulayıp 2. satırın ne zaman tamamen sıfırlandığına bakın.`,
        steps: [
          String.raw`Katsayılar matrisi $\begin{bmatrix} 1 & 2 \\ 3 & k \end{bmatrix}$ üzerinde $R_2 - 3R_1 \to R_2$ uygularız: $\begin{bmatrix} 1 & 2 \\ 0 & k - 6 \end{bmatrix}$.`,
          String.raw`Aşikar olmayan çözüm için 2. sütunda pivot olmaması, yani $k - 6 = 0 \implies k = 6$ olması gerekir. ($k \ne 6$ ise iki sütunda da pivot olur ve yalnız $(0,0)$ çıkar.)`,
          String.raw`$k = 6$ için kalan tek denklem $x + 2y = 0$ olur. $y = t \in \mathbb{R}$ seçildiğinde $x = -2t$ elde edilir.`,
        ],
        answer: String.raw`$k = 6$; genel çözüm $\mathbf{x} = t(-2, 1)$, $t \in \mathbb{R}$.`,
      },
      {
        id: 'ch2-t5-try-03',
        difficulty: 'İleri',
        prompt: String.raw`$$\begin{cases} x_1 - x_2 + 2x_3 + x_4 = 0 \\ 2x_1 - x_2 + 5x_3 = 0 \\ -x_1 + 2x_2 - x_3 - 3x_4 = 0 \end{cases}$$ homojen sisteminin genel çözümünü bulunuz.`,
        steps: [
          String.raw`Katsayılar matrisi $A = \begin{bmatrix} 1 & -1 & 2 & 1 \\ 2 & -1 & 5 & 0 \\ -1 & 2 & -1 & -3 \end{bmatrix}$ üzerinde $R_2 - 2R_1 \to R_2$ ($(0, 1, 1, -2)$) ve $R_3 + R_1 \to R_3$ ($(0, 1, 1, -2)$) uygularız.`,
          String.raw`2. ve 3. satırlar eşit çıktığından $R_3 - R_2 \to R_3$ ile 3. satır sıfırlanır. Ardından $R_1 + R_2 \to R_1$ ile RREF elde edilir: $\begin{bmatrix} 1 & 0 & 3 & -1 \\ 0 & 1 & 1 & -2 \\ 0 & 0 & 0 & 0 \end{bmatrix}$.`,
          String.raw`Pivot olmayan 3. ve 4. sütunlar serbest değişken olur: $x_3 = s$, $x_4 = t$ ($s, t \in \mathbb{R}$). Satırlardan $x_1 = -3s + t$ ve $x_2 = -s + 2t$ yazılır.`,
        ],
        answer: String.raw`$\mathbf{x} = s(-3, -1, 1, 0) + t(1, 2, 0, 1)$, $s, t \in \mathbb{R}$.`,
      },
    ],
  },
  {
    id: 'ch2-t6',
    chapterId: 'ch2',
    number: '2.6',
    title: 'Elementer Matrisler ve Ters Matris',
    shortSummary: 'Satır işlemlerini matris çarpımıyla yazma ve Gauss-Jordan ile ters matris bulma.',
    pdfPages: 'PDF s. 52–59',
    blocks: [
      {
        type: 'paragraph',
        text: String.raw`Şu ana kadar elementer satır işlemlerini bir matrise elle uyguladığımız mekanik adımlar gibi kullandık. Bu bölümün kilit fikri ise her şeyi tek bir cebirsel çatı altında birleştirir: her elementer satır işlemi, aslında matrisi soldan özel bir matrisle çarpmaktır. Bu bakış açısı oturduğunda hem ters matrisin varlık şartları hem de $[A \mid I_n] \to [I_n \mid A^{-1}]$ algoritması bir tarif olmaktan çıkıp tamamen saydam bir sonuca dönüşür.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Elementer Matris',
        body: [
          String.raw`$I_n$ birim matrisine yalnızca tek bir elementer satır işlemi uygulanarak elde edilen $n \times n$ kare matrise elementer matris denir.`,
        ],
      },
      {
        type: 'table',
        headers: ['İşlem Türü', String.raw`$I_3$’e Uygulanan İşlem`, String.raw`Elementer Matris $E$`, String.raw`Ters Matris $E^{-1}$`],
        rows: [
          ['Satır takası', String.raw`$R_2 \leftrightarrow R_3$`, String.raw`$\begin{bmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{bmatrix}$`, String.raw`$\begin{bmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{bmatrix}$ ($E^{-1} = E$)`],
          [String.raw`Skalerle çarpma ($k \ne 0$)`, String.raw`$-\frac{1}{6}R_1 \to R_1$`, String.raw`$\begin{bmatrix} -1/6 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$`, String.raw`$\begin{bmatrix} -6 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$ ($\frac{1}{k}R_1$)`],
          ['Kat ekleme', String.raw`$-2R_1 + R_3 \to R_3$`, String.raw`$\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ -2 & 0 & 1 \end{bmatrix}$`, String.raw`$\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 2 & 0 & 1 \end{bmatrix}$ ($+2R_1 + R_3$)`],
        ],
        caption: String.raw`Kaynak PDF’teki üç temel tür (s. 54–56): her elementer matris tek adımda geri alınabilir.`,
      },
      {
        type: 'heading',
        text: 'Neden Soldan Çarpım Satır İşlemi Yapar?',
      },
      {
        type: 'paragraph',
        text: String.raw`Matris çarpımında $EA$ ürününün $r$. satırı, $E$’nin $r$. satırındaki sayıların $A$’nın satırlarıyla oluşturduğu lineer bileşimdir. Birim matrisin $r$. satırında yalnızca $r$. konumda $1$ olduğu için $I_n A$ her satırı olduğu gibi kopyalar. Eğer $I_n$ üzerinde tek bir satır işlemi yapıp $E$ elde edersek, $EA$ çarpımında aynı katsayılar doğrudan $A$’nın satırlarını birleştirir. Buna karşılık $E$’yi sağdan çarpmak ($AE$), $E$’nin sütunları aracılığıyla $A$’nın sütunlarını birleştirir; yani sütun işlemi yapar.`,
      },
      {
        type: 'formula',
        latex: String.raw`E = \begin{bmatrix} 1 & 0 \\ 3 & 1 \end{bmatrix}, \; A = \begin{bmatrix} 2 & 1 \\ -1 & 4 \end{bmatrix} \;\Longrightarrow\; EA = \begin{bmatrix} 2 & 1 \\ 5 & 7 \end{bmatrix} \text{ (satır işlemi)}, \quad AE = \begin{bmatrix} 5 & 1 \\ 11 & 4 \end{bmatrix} \text{ (sütun işlemi)}`,
        caption: String.raw`$E$, $I_2$’ye $R_2 + 3R_1 \to R_2$ uygulanarak üretildi. $EA$ tam olarak aynı satır işlemini yaparken, $AE$ 1. sütuna 2. sütunun $3$ katını ekledi.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Ardışık Satır İşlemlerinin Çarpım Biçimi',
        body: [
          String.raw`$A$ bir $m \times n$ matrisi olsun. $A$’ya sırasıyla $E_1, E_2, \dots, E_t$ elementer matrislerine karşılık gelen satır işlemleri uygulanarak $B$ elde ediliyorsa $B = E_t \cdots E_2 E_1 A$ olur.`,
          String.raw`Sıralamaya dikkat edin: $A$’ya ilk dokunan işlem $E_1$ en içte (sağda), sonraki işlem $E_2$ onun solunda yer alır; çünkü her yeni satır işlemi bir önceki sonucu soldan çarpar.`,
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Elementer Matrislerin Terslenebilirliği',
        body: [
          String.raw`Her elementer matris terslenebilirdir ve tersi, aynı işlemi geri alan aynı türden bir elementer matristir: takasın tersi aynı takas ($E_1^{-1} = E_1$), $k \ne 0$ ile ölçeklemenin tersi $\frac{1}{k}$ ile ölçekleme, $kR_i + R_j$ eklemenin tersi $-kR_i + R_j$ eklemedir. Her iki yönde çarpıldığında $E E^{-1} = E^{-1} E = I_n$ sağlanır.`,
        ],
      },
      {
        type: 'heading',
        text: String.raw`$[A \mid I_n] \to [I_n \mid A^{-1}]$ Yöntemi Neden Çalışır?`,
      },
      {
        type: 'paragraph',
        text: String.raw`Diyelim ki $E_1, E_2, \dots, E_k$ satır işlemleri $A$ kare matrisini $I_n$ birim matrisine indirgiyor. Bu cümle cebirsel olarak $(E_k \cdots E_2 E_1) A = I_n$ demektir. Parantez içindeki çarpıma $P = E_k \cdots E_2 E_1$ dersek $PA = I_n$ olur. $P$, terslenebilir elementer matrislerin çarpımı olduğundan kendisi de terslenebilirdir; her iki tarafı $P^{-1}$ ile soldan çarptığımızda $A = P^{-1}$ ve dolayısıyla $AP = I_n$ de elde edilir. Yani $P = A^{-1}$ matrisidir. Şimdi aynı işlemleri $[A \mid I_n]$ blok matrisine uyguladığımızda $P[A \mid I_n] = [PA \mid PI_n] = [I_n \mid P] = [I_n \mid A^{-1}]$ çıktısını otomatik olarak okuruz.`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Gauss-Jordan ile Ters Matris Algoritması',
        body: [
          String.raw`1. $n \times 2n$ boyutundaki $[A \mid I_n]$ blok matrisini oluştur.`,
          String.raw`2. Yalnızca elementer satır işlemleri uygulayarak sol bloğu $I_n$’e indirge.`,
          String.raw`3. Sol blok $I_n$ olduğunda sağ blok doğrudan $A^{-1}$ matrisidir: $[A \mid I_n] \sim [I_n \mid A^{-1}]$.`,
          String.raw`4. Hızlı doğrulama: bulduğun $A^{-1}$ için $A A^{-1} = I_n$ çarpımını kontrol et.`,
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: String.raw`$A^{-1}$ Varlığı İçin Eşdeğer Koşullar`,
        body: [
          String.raw`$A$, $n \times n$ bir kare matris olmak üzere aşağıdaki ifadeler birbirine denktir (biri doğruysa hepsi doğrudur, biri yanlışsa hepsi yanlıştır):`,
          String.raw`1. $A$ terslenebilirdir (regülerdir).`,
          String.raw`2. $A$ matrisi satırca $I_n$ birim matrisine denktir ($\text{RREF}(A) = I_n$).`,
          String.raw`3. $A$ matrisi elementer matrislerin çarpımı olarak yazılabilir.`,
          String.raw`4. $A\mathbf{x} = \mathbf{0}$ homojen sisteminin yalnızca aşikar çözümü vardır.`,
          String.raw`5. Her $\mathbf{b} \in \mathbb{R}^n$ için $A\mathbf{x} = \mathbf{b}$ sisteminin tek bir çözümü vardır.`,
        ],
      },
      {
        type: 'heading',
        text: String.raw`Ters Sıra Kuralı: $A$’yı Elementer Çarpım Olarak Yazma`,
      },
      {
        type: 'paragraph',
        text: String.raw`$(E_k \cdots E_2 E_1) A = I_n$ denkleminden $A$’yı yalnız bırakmak için matrisleri dıştan içe soymanız gerekir. Önce soldan $E_k^{-1}$ ile, sonra $E_{k-1}^{-1}$ ile ve en son $E_1^{-1}$ ile çarpınca tüm elementer matrisler sadeleşir. Bu tıpkı çorabı giyip ayakkabıyı giydikten sonra çıkarırken önce ayakkabıyı sonra çorabı çıkarmaya benzer.`,
      },
      {
        type: 'formula',
        latex: String.raw`(E_k \cdots E_2 E_1) A = I_n \;\Longrightarrow\; A^{-1} = E_k \cdots E_2 E_1 \quad\text{ve}\quad A = E_1^{-1} E_2^{-1} \cdots E_k^{-1}`,
        caption: String.raw`$A^{-1}$ içinde $E_1$ en sağdadır; $A$’yı kurarken ise $E_1^{-1}$ en solda yer alır.`,
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Singüler Matrisin İndirgemede Görünümü',
        body: [
          String.raw`$[A \mid I_n]$ indirgenirken sol blokta tamamı sıfırlardan oluşan bir satır belirirse (ya da bir sütunda pivot bulunamazsa), satır işlemleriyle bu satırın altına yeni bir pivot getirilemeyeceği için sol taraf asla $I_n$ olamaz. Bu anda işlemi durdurabilir ve $A$’nın singüler (tersi olmayan) olduğunu söyleyebilirsiniz.`,
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Sık Yapılan İki Hata',
        body: [
          String.raw`1. Sağdan çarpım tuzağı: satır işlemi uygulamak için $E$ her zaman soldan ($EA$) çarpılmalıdır; $AE$ satır değil sütun işlemi yapar.`,
          String.raw`2. Çarpım sırası hatası: $A = E_k^{-1} \cdots E_1^{-1}$ yazmak ters sıradır; doğru formül $A = E_1^{-1} E_2^{-1} \cdots E_k^{-1}$ şeklindedir. Şüpheye düştüğünüzde sağdan sola iki adımlı küçük bir çarpım testi yapın.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t6-ex-01',
        title: 'Üst Üçgen 3×3 Matrisin Tersini Bulma',
        problem: String.raw`$$A = \begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{bmatrix}$$ matrisinin tersini $[A \mid I_3]$ yöntemiyle bulunuz.`,
        steps: [
          String.raw`$[A \mid I_3]$ blok matrisini kurarız. Sol blok zaten köşegeni $1$ olan bir üst üçgen matris olduğundan yalnızca pivotların üstünü sıfırlamamız yeterlidir: $\left[\begin{array}{ccc|ccc} 1 & 1 & 0 & 1 & 0 & 0 \\ 0 & 1 & 1 & 0 & 1 & 0 \\ 0 & 0 & 1 & 0 & 0 & 1 \end{array}\right]$.`,
          String.raw`$(2,3)$ konumunu sıfırlamak için $R_2 - R_3 \to R_2$ uygularız; sol 2. satır $(0, 1, 0)$, sağ 2. satır $(0,\; 1,\; -1)$ olur: $\left[\begin{array}{ccc|ccc} 1 & 1 & 0 & 1 & 0 & 0 \\ 0 & 1 & 0 & 0 & 1 & -1 \\ 0 & 0 & 1 & 0 & 0 & 1 \end{array}\right]$.`,
          String.raw`$(1,2)$ konumunu sıfırlamak için $R_1 - R_2 \to R_1$ uygularız; sol 1. satır $(1, 0, 0)$, sağ 1. satır $(1,\; -1,\; 1)$ olur: $\left[\begin{array}{ccc|ccc} 1 & 0 & 0 & 1 & -1 & 1 \\ 0 & 1 & 0 & 0 & 1 & -1 \\ 0 & 0 & 1 & 0 & 0 & 1 \end{array}\right]$.`,
          String.raw`Sol blok $I_3$ olduğuna göre sağ blok $A^{-1}$’dir. Sağlama ($A A^{-1}$): 1. satır $(1, -1+1, 1-1) = (1,0,0)$; 2. satır $(0, 1, -1+1) = (0,1,0)$; 3. satır $(0, 0, 1)$.`,
        ],
        finalAnswer: String.raw`$A^{-1} = \begin{bmatrix} 1 & -1 & 1 \\ 0 & 1 & -1 \\ 0 & 0 & 1 \end{bmatrix}$.`,
      },
      {
        id: 'ch2-t6-ex-02',
        title: String.raw`$A^{-1}$ Hesabı ve $A$’yı Elementer Çarpım Olarak Yazma (PDF s. 56–58)`,
        problem: String.raw`$$A = \begin{bmatrix} 2 & 5 \\ 1 & 6 \end{bmatrix}$$ matrisinin tersini bulunuz ve $A$’yı elementer matrislerin çarpımı olarak yazınız.`,
        steps: [
          String.raw`Kesirlerden kaçınmak için önce $R_1 \leftrightarrow R_2$ uygularız ($E_1 = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$): $\left[\begin{array}{cc|cc} 1 & 6 & 0 & 1 \\ 2 & 5 & 1 & 0 \end{array}\right]$.`,
          String.raw`$(2,1)$ konumunu sıfırlamak için $R_2 - 2R_1 \to R_2$ ($E_2 = \begin{bmatrix} 1 & 0 \\ -2 & 1 \end{bmatrix}$): $\left[\begin{array}{cc|cc} 1 & 6 & 0 & 1 \\ 0 & -7 & 1 & -2 \end{array}\right]$.`,
          String.raw`2. pivotu $1$ yapmak için $-\frac{1}{7}R_2 \to R_2$ ($E_3 = \begin{bmatrix} 1 & 0 \\ 0 & -1/7 \end{bmatrix}$): $\left[\begin{array}{cc|cc} 1 & 6 & 0 & 1 \\ 0 & 1 & -1/7 & 2/7 \end{array}\right]$.`,
          String.raw`$(1,2)$ konumunu sıfırlamak için $R_1 - 6R_2 \to R_1$ ($E_4 = \begin{bmatrix} 1 & -6 \\ 0 & 1 \end{bmatrix}$): $\left[\begin{array}{cc|cc} 1 & 0 & 6/7 & -5/7 \\ 0 & 1 & -1/7 & 2/7 \end{array}\right]$. Sağ blok $A^{-1}$’dir.`,
          String.raw`Ters doğrulaması ($AA^{-1}$): $(1,1)$ girişi $\frac{12-5}{7} = 1$, $(1,2)$ girişi $\frac{-10+10}{7} = 0$, $(2,1)$ girişi $\frac{6-6}{7} = 0$, $(2,2)$ girişi $\frac{-5+12}{7} = 1$.`,
          String.raw`$E_4 E_3 E_2 E_1 A = I_2$ olduğundan $A = E_1^{-1} E_2^{-1} E_3^{-1} E_4^{-1}$ yazılır. Her tersi alıp sırasıyla çarparak doğrulayalım: $E_3^{-1} E_4^{-1} = \begin{bmatrix} 1 & 6 \\ 0 & -7 \end{bmatrix}$, $E_2^{-1}(E_3^{-1} E_4^{-1}) = \begin{bmatrix} 1 & 6 \\ 2 & 5 \end{bmatrix}$ ve $E_1^{-1}\begin{bmatrix} 1 & 6 \\ 2 & 5 \end{bmatrix} = \begin{bmatrix} 2 & 5 \\ 1 & 6 \end{bmatrix} = A$.`,
        ],
        finalAnswer: String.raw`$A^{-1} = \begin{bmatrix} 6/7 & -5/7 \\ -1/7 & 2/7 \end{bmatrix}$ ve $A = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 2 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 0 & -7 \end{bmatrix}\begin{bmatrix} 1 & 6 \\ 0 & 1 \end{bmatrix}$.`,
      },
      {
        id: 'ch2-t6-ex-03',
        title: 'Tersi Olmayan (Singüler) 3×3 Matrisin Tespiti (PDF s. 60)',
        problem: String.raw`$$A = \begin{bmatrix} 1 & 3 & 4 \\ -2 & -5 & -3 \\ 1 & 4 & 9 \end{bmatrix}$$ matrisi terslenebilir mi? Gerekçeli olarak gösteriniz.`,
        steps: [
          String.raw`$[A \mid I_3]$ blok matrisini kuralım: $\left[\begin{array}{ccc|ccc} 1 & 3 & 4 & 1 & 0 & 0 \\ -2 & -5 & -3 & 0 & 1 & 0 \\ 1 & 4 & 9 & 0 & 0 & 1 \end{array}\right]$.`,
          String.raw`1. sütunda pivotun altını sıfırlamak için $R_2 + 2R_1 \to R_2$ ve $R_3 - R_1 \to R_3$ uygularız: $\left[\begin{array}{ccc|ccc} 1 & 3 & 4 & 1 & 0 & 0 \\ 0 & 1 & 5 & 2 & 1 & 0 \\ 0 & 1 & 5 & -1 & 0 & 1 \end{array}\right]$.`,
          String.raw`2. sütunu temizlemek için $R_3 - R_2 \to R_3$ ve $R_1 - 3R_2 \to R_1$ uygularız: $\left[\begin{array}{ccc|ccc} 1 & 0 & -11 & -5 & -3 & 0 \\ 0 & 1 & 5 & 2 & 1 & 0 \\ 0 & 0 & 0 & -3 & -1 & 1 \end{array}\right]$.`,
          String.raw`Sol bloğun 3. satırı tamamen sıfır çıktı ve 3. sütunda pivot yoktur. Dolayısıyla $A$ satırca $I_3$’e denk değildir; eşdeğerlik teoremi gereği $A^{-1}$ mevcut değildir.`,
        ],
        finalAnswer: String.raw`$A$ singülerdir; tersi yoktur.`,
      },
    ],
    tryIt: [
      {
        id: 'ch2-t6-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$$E = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ -4 & 0 & 1 \end{bmatrix}$$ elementer matrisinin $A$ üzerindeki etkisini ve $E^{-1}$ ters matrisini yazınız.`,
        steps: [
          String.raw`$E$ matrisini $I_3$ ile karşılaştırırız: yalnızca $(3,1)$ kutusunda $-4$ vardır, yani $E$ matrisi $I_3$’e $R_3 - 4R_1 \to R_3$ işlemi uygulanarak elde edilmiştir.`,
          String.raw`Soldan çarpım ($EA$), $A$’nın 1. satırının $-4$ katını 3. satırına ekler.`,
          String.raw`Bu işlemi geri alan işlem $R_3 + 4R_1 \to R_3$ olduğundan $E^{-1}$ içinde $(3,1)$ kutusu $+4$ olur.`,
        ],
        answer: String.raw`1. satırın $-4$ katını 3. satıra ekler; $E^{-1} = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 4 & 0 & 1 \end{bmatrix}$.`,
      },
      {
        id: 'ch2-t6-try-02',
        difficulty: 'Temel',
        prompt: String.raw`$$E_1 = \begin{bmatrix} 0 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & 0 \end{bmatrix}, \quad E_2 = \begin{bmatrix} 1 & 0 & 0 \\ 0 & -1/5 & 0 \\ 0 & 0 & 1 \end{bmatrix}$$ elementer matrislerinin terslerini bulunuz.`,
        steps: [
          String.raw`$E_1$, $I_3$’ün 1. ve 3. satırlarının yer değiştirmesiyle elde edilmiştir. Aynı takası tekrarlamak ilk hâle döndürdüğünden $E_1^{-1} = E_1$ olur.`,
          String.raw`$E_2$, $I_3$’ün 2. satırının $-\frac{1}{5}$ ile çarpılmasıyla elde edilmiştir. Bu işlemi geri almak için 2. satırı $-5$ ile çarparız.`,
          String.raw`Kontrol: $E_2 E_2^{-1} = I_3$ ve $E_1 E_1^{-1} = I_3$.`,
        ],
        answer: String.raw`$E_1^{-1} = \begin{bmatrix} 0 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & 0 \end{bmatrix}$, $E_2^{-1} = \begin{bmatrix} 1 & 0 & 0 \\ 0 & -5 & 0 \\ 0 & 0 & 1 \end{bmatrix}$.`,
      },
      {
        id: 'ch2-t6-try-03',
        difficulty: 'Orta',
        prompt: String.raw`$$A = \begin{bmatrix} 1 & 2 \\ 3 & 8 \end{bmatrix}$$ matrisini elementer matrislerin çarpımı olarak yazınız ve $A^{-1}$ matrisini bulunuz.`,
        hint: String.raw`Sırayla $R_2 - 3R_1$, $\frac{1}{2}R_2$ ve $R_1 - 2R_2$ adımlarını kullanıp $A = E_1^{-1} E_2^{-1} E_3^{-1}$ kurun.`,
        steps: [
          String.raw`$R_2 - 3R_1 \to R_2$ ($E_1 = \begin{bmatrix} 1 & 0 \\ -3 & 1 \end{bmatrix}$) ile $\begin{bmatrix} 1 & 2 \\ 0 & 2 \end{bmatrix}$, $\frac{1}{2}R_2 \to R_2$ ($E_2 = \begin{bmatrix} 1 & 0 \\ 0 & 1/2 \end{bmatrix}$) ile $\begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix}$ ve $R_1 - 2R_2 \to R_1$ ($E_3 = \begin{bmatrix} 1 & -2 \\ 0 & 1 \end{bmatrix}$) ile $I_2$ bulunur.`,
          String.raw`Böylece $A = E_1^{-1} E_2^{-1} E_3^{-1} = \begin{bmatrix} 1 & 0 \\ 3 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix}\begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix}$. Kontrol: $\begin{bmatrix} 1 & 0 \\ 3 & 1 \end{bmatrix}\begin{bmatrix} 1 & 2 \\ 0 & 2 \end{bmatrix} = \begin{bmatrix} 1 & 2 \\ 3 & 8 \end{bmatrix} = A$.`,
          String.raw`Aynı sıra ile $A^{-1} = E_3 E_2 E_1 = \begin{bmatrix} 1 & -2 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ -3/2 & 1/2 \end{bmatrix} = \begin{bmatrix} 4 & -1 \\ -3/2 & 1/2 \end{bmatrix}$.`,
        ],
        answer: String.raw`$A = \begin{bmatrix} 1 & 0 \\ 3 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix}\begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix}$ ve $A^{-1} = \begin{bmatrix} 4 & -1 \\ -3/2 & 1/2 \end{bmatrix}$.`,
      },
      {
        id: 'ch2-t6-try-04',
        difficulty: 'İleri',
        prompt: String.raw`$$B = \begin{bmatrix} 1 & 2 & 1 \\ 2 & 5 & 2 \\ 1 & 1 & 2 \end{bmatrix}$$ matrisinin tersini Gauss-Jordan yöntemiyle bulunuz.`,
        steps: [
          String.raw`$[B \mid I_3]$ üzerinde $R_2 - 2R_1 \to R_2$ ($(0, 1, 0 \mid -2, 1, 0)$) ve $R_3 - R_1 \to R_3$ ($(0, -1, 1 \mid -1, 0, 1)$) uygularız.`,
          String.raw`2. pivot ($1$) ile $R_3 + R_2 \to R_3$ ($(0, 0, 1 \mid -3, 1, 1)$) ve $R_1 - 2R_2 \to R_1$ ($(1, 0, 1 \mid 5, -2, 0)$) uygularız.`,
          String.raw`Son olarak $R_1 - R_3 \to R_1$ ($(1, 0, 0 \mid 8, -3, -1)$) uygulanır ve sol blok $I_3$ olur. Kontrol: $BB^{-1} = I_3$.`,
        ],
        answer: String.raw`$B^{-1} = \begin{bmatrix} 8 & -3 & -1 \\ -2 & 1 & 0 \\ -3 & 1 & 1 \end{bmatrix}$.`,
      },
    ],
  },
  {
    id: 'ch2-t7',
    chapterId: 'ch2',
    number: '2.7',
    title: 'Ters Matris ile Sistem Çözümü',
    shortSummary: 'Terslenebilir kare sistemlerde Ax = b denkleminin x = A⁻¹b ile çözülmesi.',
    pdfPages: 'PDF s. 60–61',
    blocks: [
      {
        type: 'paragraph',
        text: String.raw`Gerçel sayılarda $5x = 15$ denklemini çözmek için iki tarafı $5^{-1}$ ile çarpar ve tek adımda $x = 5^{-1} \cdot 15 = 3$ yazarız. Bir lineer denklem sisteminin katsayılar matrisi $A$ kare ve terslenebilir olduğunda $A\mathbf{x} = \mathbf{b}$ denklemini de birebir aynı mantıkla çözebiliriz; ancak matris çarpımı değişmeli olmadığı için çarpım yönüne dikkat etmek gerekir.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Ters Matris ile Tek Çözüm Teoremi',
        body: [
          String.raw`$A$, $n \times n$ boyutunda terslenebilir bir kare matris ise her $\mathbf{b} \in \mathbb{R}^n$ için $A\mathbf{x} = \mathbf{b}$ sisteminin tek bir çözümü vardır ve bu çözüm $\mathbf{x} = A^{-1}\mathbf{b}$ ile verilir.`,
          String.raw`İki ayrı olguyu göstermek gerekir: varlık için $\mathbf{x} = A^{-1}\mathbf{b}$ değerini yerine koyduğumuzda $A(A^{-1}\mathbf{b}) = (AA^{-1})\mathbf{b} = I_n \mathbf{b} = \mathbf{b}$ elde edilir. Teklik için başka bir $\mathbf{x}_1$ çözümünü ($A\mathbf{x}_1 = \mathbf{b}$) soldan $A^{-1}$ ile çarpınca $\mathbf{x}_1 = A^{-1}\mathbf{b}$ olmak zorunda kalır.`,
        ],
        latex: String.raw`A\mathbf{x} = \mathbf{b} \;\Longrightarrow\; A^{-1}(A\mathbf{x}) = A^{-1}\mathbf{b} \;\Longrightarrow\; I_n \mathbf{x} = A^{-1}\mathbf{b} \;\Longrightarrow\; \mathbf{x} = A^{-1}\mathbf{b}`,
      },
      {
        type: 'formula',
        latex: String.raw`A = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix} \Rightarrow A^{-1} = \begin{bmatrix} 1 & -1 \\ -1 & 2 \end{bmatrix}, \quad \mathbf{b}_1 = \begin{bmatrix} 5 \\ 3 \end{bmatrix} \Rightarrow \mathbf{x}_1 = \begin{bmatrix} 2 \\ 1 \end{bmatrix}, \quad \mathbf{b}_2 = \begin{bmatrix} 1 \\ 0 \end{bmatrix} \Rightarrow \mathbf{x}_2 = \begin{bmatrix} 1 \\ -1 \end{bmatrix}`,
        caption: String.raw`$A^{-1}$ yalnızca bir kez hesaplandıktan sonra iki farklı sağ taraf vektörü için tek bir matris-vektör çarpımıyla çözüm bulunur.`,
      },
      {
        type: 'heading',
        text: 'Çoklu Sağ Taraf Vektörlerinde Güç',
      },
      {
        type: 'paragraph',
        text: String.raw`Tek bir $\mathbf{b}$ vektörü için önce $A^{-1}$ hesaplamak, sonra $A^{-1}\mathbf{b}$ çarpmak genellikle doğrudan Gauss yok etme yapmaktan daha fazla işlem ister. Bu yöntemin gerçek değeri aynı katsayı matrisi $A$ (örneğin sabit bir elektrik devresi ya da yapısal kafes sistemi) için onlarca farklı giriş vektörü $\mathbf{b}_1, \mathbf{b}_2, \dots, \mathbf{b}_k$ çözüldüğünde ortaya çıkar: $A^{-1}$ bir kez bulunur, ardından her yeni sağ taraf tek bir çarpımla yanıtlanır.`,
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Eşzamanlı Çözüm ve Birim Matrisin Gizli Rolü',
        body: [
          String.raw`Aynı $A$ ile $A\mathbf{x}_1 = \mathbf{b}_1, \dots, A\mathbf{x}_k = \mathbf{b}_k$ sistemlerini birlikte $[A \mid \mathbf{b}_1 \; \mathbf{b}_2 \; \cdots \; \mathbf{b}_k] \to [I_n \mid \mathbf{x}_1 \; \mathbf{x}_2 \; \cdots \; \mathbf{x}_k]$ biçiminde de çözebiliriz. Sağ bloğa $I_n$ koyduğumuzda aslında $A\mathbf{x}_j = \mathbf{e}_j$ sistemlerini aynı anda çözeriz; bu yüzden $A^{-1}$’in $j$. sütunu tam olarak $A\mathbf{x} = \mathbf{e}_j$ sisteminin çözümüdür.`,
        ],
      },
      {
        type: 'table',
        headers: ['Senaryo', 'Önerilen Yöntem', 'Gerekçe'],
        rows: [
          [String.raw`Tek bir $\mathbf{b}$ için çözüm`, 'Gauss yok etme', String.raw`$A^{-1}$ hesaplamak sistemi bir kez çözmekten daha maliyetlidir.`],
          [String.raw`Aynı $A$, çok sayıda $\mathbf{b}_1, \mathbf{b}_2, \dots$`, String.raw`$A^{-1}$ veya $LU$ ayrışımı`, String.raw`Ağır kısım bir kez yapılır; her yeni $\mathbf{b}$ hızla çözülür.`],
          [String.raw`Kare olmayan ($m \ne n$) veya singüler $A$`, 'Gauss / Gauss-Jordan', String.raw`$A^{-1}$ tanımlı veya mevcut olmadığı için bu formül işlemez.`],
        ],
      },
      {
        type: 'callout',
        kind: 'rule',
        title: String.raw`$A^{-1}$ ile Sistem Çözme Adımları`,
        body: [
          String.raw`1. Sistemi $A\mathbf{x} = \mathbf{b}$ biçiminde yaz ve $A$’nın $n \times n$ kare matris olduğunu kontrol et.`,
          String.raw`2. $A^{-1}$ matrisini bul ($2 \times 2$ için kısa formülle, büyükse $[A \mid I_n]$ ile).`,
          String.raw`3. Soldan çarparak $\mathbf{x} = A^{-1}\mathbf{b}$ vektörünü hesapla.`,
          String.raw`4. Bulduğun $\mathbf{x}$ vektörünü orijinal denklemlerde yerine koyup sağlama yap.`,
        ],
      },
      {
        type: 'heading',
        text: String.raw`$A$ Singülerse Ne Olur?`,
      },
      {
        type: 'paragraph',
        text: String.raw`$A$ matrisi singüler (terslenemeyen) çıktığında $A^{-1}$ yoktur ve bu yöntem durur; fakat bu asla sistemin çözümsüz olduğu anlamına gelmez. Singüler bir kare sistem bazı $\mathbf{b}$ vektörleri için tutarsız (çözümsüz), bazı $\mathbf{b}$ vektörleri için ise sonsuz çözümlü olabilir. İkisi arasındaki ayrımı yalnızca $[A \mid \mathbf{b}]$ üzerinde Gauss yok etme yaparak görebilirsiniz. Homojen özel durumda ise $A$ singülerse $A\mathbf{x} = \mathbf{0}$ mutlaka sonsuz sayıda aşikar olmayan çözüme sahiptir.`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'İki Yaygın Tuzak',
        body: [
          String.raw`1. Sıra hatası: $\mathbf{x} = \mathbf{b}A^{-1}$ yazılamaz; $A^{-1}$ her zaman soldan çarpılmalıdır (çoğu durumda $\mathbf{b}A^{-1}$ boyut olarak bile tanımsızdır).`,
          String.raw`2. Singülerlik yorumu: "$A$’nın tersi yok, o hâlde çözüm kümesi boştur" çıkarımı yanlıştır. Singülerlik ya çözümsüzlük ya da sonsuz çözüm doğurur.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t7-ex-01',
        title: 'Ters Matris ile 2×2 Sistem Çözümü',
        problem: String.raw`$$\begin{cases} 5x + 3y = 11 \\ 3x + 2y = 7 \end{cases}$$ sistemini $A^{-1}$ kullanarak çözünüz.`,
        steps: [
          String.raw`Sistemi $A\mathbf{x} = \mathbf{b}$ biçiminde yazarız: $A = \begin{bmatrix} 5 & 3 \\ 3 & 2 \end{bmatrix}$ ve $\mathbf{b} = \begin{bmatrix} 11 \\ 7 \end{bmatrix}$.`,
          String.raw`Terslenebilirlik kontrolü: $ad - bc = 5(2) - 3(3) = 10 - 9 = 1 \ne 0$. Esas köşegeni değiştirip yan köşegeni eksiyle çarparak $A^{-1} = \begin{bmatrix} 2 & -3 \\ -3 & 5 \end{bmatrix}$ elde ederiz.`,
          String.raw`$\mathbf{x} = A^{-1}\mathbf{b}$ çarpımını soldan yaparız: $x = 2(11) + (-3)(7) = 22 - 21 = 1$ ve $y = (-3)(11) + 5(7) = -33 + 35 = 2$.`,
          String.raw`Sağlama: $5(1) + 3(2) = 11$ ve $3(1) + 2(2) = 7$.`,
        ],
        finalAnswer: String.raw`$(x, y) = (1, 2)$.`,
      },
      {
        id: 'ch2-t7-ex-02',
        title: 'Ters Matris ile 3×3 Sistem Çözümü (PDF s. 58 ve 61)',
        problem: String.raw`$$\begin{cases} x_2 - 3x_3 = 1 \\ 2x_1 + 3x_2 - x_3 = -2 \\ 4x_1 + 5x_2 - 2x_3 = 4 \end{cases}$$ sistemini $A^{-1}$ yardımıyla çözünüz.`,
        steps: [
          String.raw`Katsayılar matrisi $A = \begin{bmatrix} 0 & 1 & -3 \\ 2 & 3 & -1 \\ 4 & 5 & -2 \end{bmatrix}$ ve sağ taraf vektörü $\mathbf{b} = \begin{bmatrix} 1 \\ -2 \\ 4 \end{bmatrix}$ olarak yazılır.`,
          String.raw`Gauss-Jordan ile (bkz. PDF s. 58–59) ters matris $A^{-1} = \begin{bmatrix} -1/6 & -13/6 & 4/3 \\ 0 & 2 & -1 \\ -1/3 & 2/3 & -1/3 \end{bmatrix}$ bulunur. (Hızlı kontrol: 1. satır $A A^{-1}$ çarpımında $0+0+1=1$, $0+2-2=0$, $0-1+1=0$ verir.)`,
          String.raw`Soldan $\mathbf{x} = A^{-1}\mathbf{b}$ çarpalım: $x_1 = -\frac{1}{6}(1) - \frac{13}{6}(-2) + \frac{4}{3}(4) = \frac{-1 + 26 + 32}{6} = \frac{57}{6} = \frac{19}{2}$.`,
          String.raw`$x_2 = 0(1) + 2(-2) - 1(4) = -8$ ve $x_3 = -\frac{1}{3}(1) + \frac{2}{3}(-2) - \frac{1}{3}(4) = \frac{-1 - 4 - 4}{3} = -3$.`,
          String.raw`Orijinal denklemlerde sağlama: $-8 - 3(-3) = 1$, $2(\frac{19}{2}) + 3(-8) - (-3) = 19 - 24 + 3 = -2$ ve $4(\frac{19}{2}) + 5(-8) - 2(-3) = 38 - 40 + 6 = 4$.`,
        ],
        finalAnswer: String.raw`$(x_1, x_2, x_3) = \left(\frac{19}{2},\; -8,\; -3\right)$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch2-t7-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Ters matris yöntemiyle $\begin{cases} 4x - y = 5 \\ -3x + y = -3 \end{cases}$ sistemini çözünüz.`,
        steps: [
          String.raw`$A = \begin{bmatrix} 4 & -1 \\ -3 & 1 \end{bmatrix}$ ve $\mathbf{b} = \begin{bmatrix} 5 \\ -3 \end{bmatrix}$ için $ad - bc = 4(1) - (-1)(-3) = 1 \ne 0$.`,
          String.raw`$2 \times 2$ ters formülünden $A^{-1} = \begin{bmatrix} 1 & 1 \\ 3 & 4 \end{bmatrix}$ elde edilir.`,
          String.raw`$\mathbf{x} = A^{-1}\mathbf{b} = \begin{bmatrix} 1(5) + 1(-3) \\ 3(5) + 4(-3) \end{bmatrix} = \begin{bmatrix} 2 \\ 3 \end{bmatrix}$.`,
        ],
        answer: String.raw`$(x, y) = (2, 3)$.`,
      },
      {
        id: 'ch2-t7-try-02',
        difficulty: 'Orta',
        prompt: String.raw`$A = \begin{bmatrix} 3 & 2 \\ 5 & 4 \end{bmatrix}$ matrisinin tersini bir kez hesaplayarak $A\mathbf{x}_1 = \begin{bmatrix} 8 \\ 14 \end{bmatrix}$ ve $A\mathbf{x}_2 = \begin{bmatrix} 1 \\ -1 \end{bmatrix}$ sistemlerini çözünüz.`,
        steps: [
          String.raw`$ad - bc = 3(4) - 2(5) = 2 \ne 0$ olduğundan $A^{-1} = \frac{1}{2}\begin{bmatrix} 4 & -2 \\ -5 & 3 \end{bmatrix} = \begin{bmatrix} 2 & -1 \\ -5/2 & 3/2 \end{bmatrix}$.`,
          String.raw`1. sistem: $\mathbf{x}_1 = A^{-1}\mathbf{b}_1 = \begin{bmatrix} 2(8) - 1(14) \\ -\frac{5}{2}(8) + \frac{3}{2}(14) \end{bmatrix} = \begin{bmatrix} 2 \\ 1 \end{bmatrix}$.`,
          String.raw`2. sistem: $\mathbf{x}_2 = A^{-1}\mathbf{b}_2 = \begin{bmatrix} 2(1) - 1(-1) \\ -\frac{5}{2}(1) + \frac{3}{2}(-1) \end{bmatrix} = \begin{bmatrix} 3 \\ -4 \end{bmatrix}$.`,
        ],
        answer: String.raw`$\mathbf{x}_1 = (2, 1)$ ve $\mathbf{x}_2 = (3, -4)$.`,
      },
      {
        id: 'ch2-t7-try-03',
        difficulty: 'Orta',
        prompt: String.raw`Bölüm 2.6’da bulduğumuz $B = \begin{bmatrix} 1 & 2 & 1 \\ 2 & 5 & 2 \\ 1 & 1 & 2 \end{bmatrix}$ ve $B^{-1} = \begin{bmatrix} 8 & -3 & -1 \\ -2 & 1 & 0 \\ -3 & 1 & 1 \end{bmatrix}$ bilgisini kullanarak $B\mathbf{x} = \begin{bmatrix} 1 \\ 2 \\ 3 \end{bmatrix}$ sistemini çözünüz.`,
        steps: [
          String.raw`$\mathbf{x} = B^{-1}\mathbf{b}$ çarpımını satır satır hesaplarız.`,
          String.raw`$x_1 = 8(1) - 3(2) - 1(3) = 8 - 6 - 3 = -1$, $x_2 = -2(1) + 1(2) + 0(3) = 0$ ve $x_3 = -3(1) + 1(2) + 1(3) = 2$.`,
          String.raw`Sağlama ($B\mathbf{x}$): $-1+0+2 = 1$, $-2+0+4 = 2$ ve $-1+0+4 = 3$.`,
        ],
        answer: String.raw`$\mathbf{x} = (-1, 0, 2)$.`,
      },
    ],
  },
  {
    id: 'ch2-t8',
    chapterId: 'ch2',
    number: '2.8',
    title: 'LU Ayrışım Yöntemi ve Sistem Çözümü',
    shortSummary: 'A = LU çarpanlarına ayırma, L ve U inşası ile iki aşamalı hızlı çözüm yöntemi.',
    pdfPages: 'PDF s. 62–73',
    blocks: [
      {
        type: 'paragraph',
        text: String.raw`Büyük bir mühendislik probleminde katsayılar matrisi $A$ aynı kalırken sağ taraf yük vektörü $\mathbf{b}$ onlarca, hatta binlerce kez değişebilir. Her seferinde Gauss yok etmeyi baştan çalıştırmak aynı eleme adımlarını gereksiz yere tekrarlamaktır. $A$ matrisini bir kez alt üçgen $L$ ve üst üçgen $U$ matrislerinin çarpımı biçiminde saklayan LU ayrışımı, ağır işi bir defa yapar ve sonraki her $\mathbf{b}$ vektörünü iki çok hızlı üçgen sistem çözümüyle yanıtlar.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'LU Ayrışımı',
        body: [
          String.raw`$A$ bir kare matris olsun. $L$ bir alt üçgen matris (esas köşegenin üstü sıfır) ve $U$ bir üst üçgen matris (esas köşegenin altı sıfır) olmak üzere $A = LU$ şeklinde çarpanlarına ayrılabiliyorsa $A$’nın bir LU ayrışımına sahip olduğu söylenir.`,
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'LU Ayrışımının Varlık Şartı',
        body: [
          String.raw`$A$ kare matrisi herhangi iki satırın yerini değiştirmeden (satır takası yapmadan) yalnızca satırca eşolon formdaki bir üst üçgen $U$ matrisine indirgenebiliyorsa $A = LU$ ayrışımı mevcuttur.`,
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Kaynak PDF İfade Düzeltmesi (s. 62)',
        body: [
          String.raw`Kaynak notun 62. sayfasındaki teorem "herhangi bir satırı değiştirmeden" biçiminde muğlak bir ifade kullanır (ayrıca "üçgen üçgen" yazım tekrarı içerir). Doğru matematiksel koşul "herhangi iki satırın yerini değiştirmeden (satır takası yapmadan)" şeklindedir. Satırları ölçeklemek veya bir satıra başka bir satırın katını eklemek elbette serbesttir; yasak olan yalnızca satır takasıdır. Satır takası zorunlu olduğunda $P$ permütasyon matrisiyle $PA = LU$ ayrışımı kullanılır.`,
        ],
      },
      {
        type: 'heading',
        text: String.raw`$L$ Neden Eleme Çarpanlarını Saklar? (Türetme)`,
      },
      {
        type: 'paragraph',
        text: String.raw`Diyelim ki $A$’yı satır takası yapmadan $R_j - m_{ji} R_i \to R_j$ türünden eleme adımlarıyla üst üçgen $U$ matrisine indirgedik. Her adım soldan bir alt üçgen elementer matris $E_r$ ile çarpmak demektir ve bu matrisin $(j, i)$ konumunda $-m_{ji}$ sayısı yer alır. Dolayısıyla $(E_k \cdots E_2 E_1) A = U$ elde edilir. İki tarafı ters elementer matrislerle dıştan içe soldan çarptığımızda $A = (E_1^{-1} E_2^{-1} \cdots E_k^{-1}) U$ olur. Her $E_r^{-1}$ matrisi $(j, i)$ konumundaki $-m_{ji}$ işaretini $+m_{ji}$ yapar. Eleme işlemlerini sütun sütun soldan sağa sırayla yaptığımız için bu ters matrisleri çarparken alt köşegendeki çarpanlar birbirine hiç karışmaz; her $+m_{ji}$ sayısı doğrudan $L$’nin $(j, i)$ kutusuna oturur.`,
      },
      {
        type: 'formula',
        latex: String.raw`E_k \cdots E_2 E_1 A = U \;\Longrightarrow\; A = \underbrace{E_1^{-1} E_2^{-1} \cdots E_k^{-1}}_{L} U`,
        caption: String.raw`Alt üçgen matrislerin çarpımı yine alt üçgendir ve soldan sağa sütun sırası sayesinde $E_r^{-1}$’deki $+m_{ji}$ çarpanı doğrudan $L$’de görünür.`,
      },
      {
        type: 'heading',
        text: 'Mini 2×2 LU Yürüyüşü',
      },
      {
        type: 'formula',
        latex: String.raw`A = \begin{bmatrix} 3 & 2 \\ 9 & 8 \end{bmatrix} \xrightarrow{R_2 - 3R_1 \to R_2} U = \begin{bmatrix} 3 & 2 \\ 0 & 2 \end{bmatrix}, \quad L = \begin{bmatrix} 1 & 0 \\ 3 & 1 \end{bmatrix} \quad (LU = A)`,
        caption: String.raw`$\mathbf{b} = \begin{bmatrix} 7 \\ 25 \end{bmatrix}$ için: önce $L\mathbf{y} = \mathbf{b}$ ile $y_1 = 7,\; 3(7) + y_2 = 25 \Rightarrow y_2 = 4$; ardından $U\mathbf{x} = \mathbf{y}$ ile $2x_2 = 4 \Rightarrow x_2 = 2,\; 3x_1 + 2(2) = 7 \Rightarrow x_1 = 1$.`,
      },
      {
        type: 'heading',
        text: String.raw`İki Yaygın Konvansiyon: Köşegeni $1$ Olan $L$ vs Köşegeni $1$ Olan $U$`,
      },
      {
        type: 'table',
        headers: ['Özellik', String.raw`Doolittle ($\operatorname{diag}(L) = 1$)`, String.raw`PDF Yöntemi ($\operatorname{diag}(U) = 1$)`],
        rows: [
          ['Köşegen seçimi', String.raw`$L$’nin köşegeni hep $1$; pivotlar $U$’nun köşegeninde kalır.`, String.raw`$U$’nun köşegeni $1$ yapılır; pivotların kendisi $L$’nin köşegenine yazılır.`],
          ['Eleme sırasında ölçekleme', 'Gerekmez (kesirlerden daha rahat kaçınılır).', String.raw`Her adımda pivot satırı pivot sayısına bölünür (s. 65–68).`],
          [String.raw`$L$’nin altındaki elemanlar`, String.raw`$R_j - m_{ji} R_i$ adımındaki $+m_{ji}$ çarpanları.`, String.raw`Ölçeklenmiş satırla yapılan $R_j + c R_i$ adımındaki $-c$ sayıları.`],
          ['Birbirine geçiş', String.raw`$L, U$`, String.raw`$LD,\; D^{-1}U$ ($D$: $U$’nun köşegen matrisi).`],
        ],
        caption: String.raw`İki yöntem de birebir aynı $A$ matrisini üretir; elle çözümde kesir üretmediği için Doolittle konvansiyonu genellikle daha rahattır.`,
      },
      {
        type: 'callout',
        kind: 'note',
        title: String.raw`Teklik Notu: $A = (LD)(D^{-1}U)$ (PDF s. 68–69)`,
        body: [
          String.raw`Genel anlamda bir matrisin $A = LU$ ayrışımı tek değildir. Köşegeninde sıfır olmayan sayılar bulunan herhangi bir $D$ köşegen matrisi için $A = (LD)(D^{-1}U)$ de geçerli bir LU ayrışımıdır. Ancak $L$’nin köşegenini $1$ olarak (Doolittle) ya da $U$’nun köşegenini $1$ olarak sabitlediğimizde, ayrışım varsa tektir.`,
        ],
      },
      {
        type: 'heading',
        text: String.raw`İki Aşamalı Çözüm Algoritması ($A\mathbf{x} = \mathbf{b}$)`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: String.raw`$LU\mathbf{x} = \mathbf{b}$ Çözüm Adımları`,
        body: [
          String.raw`$A = LU$ yazılıp $\mathbf{y} = U\mathbf{x}$ yardımcı vektörü tanımlandığında sistem $L\mathbf{y} = \mathbf{b}$ ve $U\mathbf{x} = \mathbf{y}$ biçiminde iki kolay üçgen sisteme ayrılır:`,
          String.raw`1. İleriye yerine koyma (yukarıdan aşağıya): Alt üçgen $L\mathbf{y} = \mathbf{b}$ sisteminden önce $y_1$, sonra $y_2$, ..., en son $y_n$ bulunur.`,
          String.raw`2. Geriye yerine koyma (aşağıdan yukarıya): Üst üçgen $U\mathbf{x} = \mathbf{y}$ sisteminden önce $x_n$, sonra $x_{n-1}$, ..., en son $x_1$ bulunur.`,
        ],
      },
      {
        type: 'table',
        headers: ['Yöntem', String.raw`$k$ Farklı $\mathbf{b}$ İçin Yaklaşık İşlem Yükü`, 'Ne Zaman Avantajlı?'],
        rows: [
          ['Gauss yok etme', String.raw`$k$ kez tam eleme ($\approx k \cdot \frac{2}{3}n^3$)`, String.raw`Tek bir $\mathbf{b}$ vektörü varken.`],
          [String.raw`$A^{-1}$ hesabı`, String.raw`Büyük ters bulma + $k$ çarpım ($\approx 2n^3 + k \cdot 2n^2$)`, 'Matrisin tersi zaten ayrıca gerektiğinde.'],
          [String.raw`$LU$ ayrışımı`, String.raw`Bir kez eleme + $k$ üçgen çözüm ($\approx \frac{2}{3}n^3 + k \cdot 2n^2$)`, String.raw`Aynı $A$ ile çok sayıda $\mathbf{b}$ çözüldüğünde.`],
        ],
        caption: String.raw`Büyük $n$ değerlerinde $LU$ ayrışımı, ters matris hesaplamaya göre yaklaşık üç kat daha az işlemle aynı esnekliği sunar.`,
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Sıfır Pivot Çıktığında Ne Yapılır?',
        body: [
          String.raw`İndirgeme sırasında köşegen üzerinde $0$ belirirse (örneğin $A = \begin{bmatrix} 0 & 2 \\ 3 & 5 \end{bmatrix}$) satır takası yapmadan üst üçgen forma geçilemez. Bu durumda düz $A = LU$ ayrışımı mevcut değildir; satır takaslarını kaydeden $P$ permütasyon matrisi kullanılarak $PA = LU$ biçimi elde edilir.`,
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: String.raw`En Sık İşaret Hatası ($+m_{ji}$ mi $-m_{ji}$ mi?)`,
        body: [
          String.raw`Doolittle yönteminde her eleme adımını mutlaka $R_j - m_{ji} R_i \to R_j$ kalıbında okuyun. Örneğin 3. satırı sıfırlamak için $R_3 + R_1 \to R_3$ yaptıysanız bunu $R_3 - (-1)R_1 \to R_3$ diye yazın ve $L$’nin $(3,1)$ kutusuna $+1$ değil $-1$ yerleştirin.`,
        ],
      },
      {
        type: 'callout',
        kind: 'rule',
        title: '5 Saniyelik Zorunlu Doğrulama',
        body: [
          String.raw`Her $LU$ sorusunun sonunda tek bir işaret hatasını bile yakalamak için mutlaka $L \cdot U$ çarpımının gerçekten $A$’yı verdiğini kontrol edin; sistem çözüyorsanız bulduğunuz $\mathbf{x}$ vektörünü orijinal $A\mathbf{x} = \mathbf{b}$ denklemlerinde yerine koyun.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t8-ex-01',
        title: '2×2 LU Ayrışımı ve İki Aşamalı Çözüm',
        problem: String.raw`$$A = \begin{bmatrix} 2 & 1 \\ 6 & 5 \end{bmatrix}, \quad \mathbf{b} = \begin{bmatrix} 4 \\ 16 \end{bmatrix}$$ için $A = LU$ ayrışımını bulunuz ve $A\mathbf{x} = \mathbf{b}$ sistemini iki aşamada çözünüz.`,
        steps: [
          String.raw`1. satırdaki $2$ pivotunu kullanarak 2. satırdaki $6$’yı sıfırlamak için çarpan $m_{21} = \frac{6}{2} = 3$ bulunur. $R_2 - 3R_1 \to R_2$ ile 2. satır $(6-6,\; 5-3) = (0, 2)$ olur ve $U = \begin{bmatrix} 2 & 1 \\ 0 & 2 \end{bmatrix}$ elde edilir.`,
          String.raw`Köşegeni $1$ olan $L$ matrisinde $(2,1)$ kutusuna $+m_{21} = 3$ yazılır: $L = \begin{bmatrix} 1 & 0 \\ 3 & 1 \end{bmatrix}$. Sağlama: $LU = \begin{bmatrix} 2 & 1 \\ 6 & 3+2 \end{bmatrix} = \begin{bmatrix} 2 & 1 \\ 6 & 5 \end{bmatrix} = A$.`,
          String.raw`1. aşama (ileriye yerine koyma, $L\mathbf{y} = \mathbf{b}$): $y_1 = 4$, ardından $3(4) + y_2 = 16 \implies y_2 = 4$.`,
          String.raw`2. aşama (geriye yerine koyma, $U\mathbf{x} = \mathbf{y}$): $2x_2 = 4 \implies x_2 = 2$, ardından $2x_1 + 1(2) = 4 \implies x_1 = 1$.`,
          String.raw`Sağlama ($A\mathbf{x}$): $2(1) + 1(2) = 4$ ve $6(1) + 5(2) = 16$.`,
        ],
        finalAnswer: String.raw`$L = \begin{bmatrix} 1 & 0 \\ 3 & 1 \end{bmatrix}$, $U = \begin{bmatrix} 2 & 1 \\ 0 & 2 \end{bmatrix}$, $\mathbf{x} = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$.`,
      },
      {
        id: 'ch2-t8-ex-02',
        title: '3×3 LU Ayrışımı, Konvansiyon Geçişi ve Sistem Çözümü',
        problem: String.raw`$$A = \begin{bmatrix} 2 & 4 & -2 \\ 4 & 9 & -3 \\ -2 & -3 & 7 \end{bmatrix}, \quad \mathbf{b} = \begin{bmatrix} 2 \\ 8 \\ 10 \end{bmatrix}$$ için Doolittle $A = LU$ ayrışımını bulunuz, sistemi çözünüz ve aynı ayrışımı PDF’deki ($\operatorname{diag}(U) = 1$) biçimine dönüştürünüz.`,
        steps: [
          String.raw`1. sütunda pivot $a_{11} = 2$’dir. Çarpanlar $m_{21} = \frac{4}{2} = 2$ ($R_2 - 2R_1 \to R_2$) ve $m_{31} = \frac{-2}{2} = -1$ ($R_3 - (-1)R_1 = R_3 + R_1 \to R_3$): $\begin{bmatrix} 2 & 4 & -2 \\ 0 & 1 & 1 \\ 0 & 1 & 5 \end{bmatrix}$.`,
          String.raw`2. sütunda pivot $1$’dir; altındaki $1$’i sıfırlamak için $m_{32} = \frac{1}{1} = 1$ ($R_3 - R_2 \to R_3$) uygulanır ve $U = \begin{bmatrix} 2 & 4 & -2 \\ 0 & 1 & 1 \\ 0 & 0 & 4 \end{bmatrix}$ bulunur.`,
          String.raw`Çarpanları $(2,1), (3,1), (3,2)$ kutularına yerleştirince $L = \begin{bmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ -1 & 1 & 1 \end{bmatrix}$. Sağlama ($LU$): 1. satır $(2, 4, -2)$; 2. satır $(4, 8+1, -4+1) = (4, 9, -3)$; 3. satır $(-2, -4+1, 2+1+4) = (-2, -3, 7)$.`,
          String.raw`İleriye yerine koyma ($L\mathbf{y} = \mathbf{b}$): $y_1 = 2$; $2(2) + y_2 = 8 \implies y_2 = 4$; $-2 + 4 + y_3 = 10 \implies y_3 = 8$.`,
          String.raw`Geriye yerine koyma ($U\mathbf{x} = \mathbf{y}$): $4x_3 = 8 \implies x_3 = 2$; $x_2 + 2 = 4 \implies x_2 = 2$; $2x_1 + 4(2) - 2(2) = 2 \implies 2x_1 = -2 \implies x_1 = -1$.`,
          String.raw`PDF biçimine geçiş ($D = \operatorname{diag}(2, 1, 4)$): $\tilde{L} = LD = \begin{bmatrix} 2 & 0 & 0 \\ 4 & 1 & 0 \\ -2 & 1 & 4 \end{bmatrix}$ ve $\tilde{U} = D^{-1}U = \begin{bmatrix} 1 & 2 & -1 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{bmatrix}$ olup $\tilde{L}\tilde{U} = A$ yine sağlanır.`,
        ],
        finalAnswer: String.raw`$L = \begin{bmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ -1 & 1 & 1 \end{bmatrix}$, $U = \begin{bmatrix} 2 & 4 & -2 \\ 0 & 1 & 1 \\ 0 & 0 & 4 \end{bmatrix}$, $\mathbf{x} = (-1, 2, 2)$.`,
      },
      {
        id: 'ch2-t8-ex-03',
        title: String.raw`Aynı $L$ ve $U$’yu Yeni Bir $\mathbf{b}$ İçin Yeniden Kullanma`,
        problem: String.raw`Örnek 2’deki $A$ matrisi için sağ taraf vektörü $\mathbf{b}_{\text{yeni}} = \begin{bmatrix} 6 \\ 11 \\ 1 \end{bmatrix}$ olarak değişirse, hiç satır elemesi yapmadan $A\mathbf{x} = \mathbf{b}_{\text{yeni}}$ sistemini çözünüz.`,
        steps: [
          String.raw`$A$ değişmediği için Örnek 2’deki $L = \begin{bmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ -1 & 1 & 1 \end{bmatrix}$ ve $U = \begin{bmatrix} 2 & 4 & -2 \\ 0 & 1 & 1 \\ 0 & 0 & 4 \end{bmatrix}$ matrislerini doğrudan yeniden kullanırız.`,
          String.raw`İleriye yerine koyma ($L\mathbf{y} = \mathbf{b}_{\text{yeni}}$): $y_1 = 6$; $2(6) + y_2 = 11 \implies y_2 = -1$; $-6 + (-1) + y_3 = 1 \implies y_3 = 8$.`,
          String.raw`Geriye yerine koyma ($U\mathbf{x} = \mathbf{y}$): $4x_3 = 8 \implies x_3 = 2$; $x_2 + 2 = -1 \implies x_2 = -3$; $2x_1 + 4(-3) - 2(2) = 6 \implies 2x_1 = 22 \implies x_1 = 11$.`,
          String.raw`Sağlama ($A\mathbf{x}$): $2(11) + 4(-3) - 2(2) = 6$, $4(11) + 9(-3) - 3(2) = 11$ ve $-2(11) - 3(-3) + 7(2) = 1$.`,
        ],
        finalAnswer: String.raw`$\mathbf{x} = (11, -3, 2)$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch2-t8-try-01',
        difficulty: 'İleri',
        prompt: String.raw`$$A = \begin{bmatrix} 1 & 2 & 1 \\ 2 & 5 & 0 \\ -1 & 0 & 4 \end{bmatrix}$$ matrisinin Doolittle $A = LU$ ayrışımını bulunuz.`,
        steps: [
          String.raw`1. sütunda pivot $a_{11} = 1$: $m_{21} = 2$ ($R_2 - 2R_1 \to R_2$) ve $m_{31} = -1$ ($R_3 - (-1)R_1 = R_3 + R_1 \to R_3$) uygulanır: $\begin{bmatrix} 1 & 2 & 1 \\ 0 & 1 & -2 \\ 0 & 2 & 5 \end{bmatrix}$.`,
          String.raw`2. sütunda pivot $1$: $m_{32} = 2$ ($R_3 - 2R_2 \to R_3$) ile 3. satır $(0, 0, 5 - 2(-2)) = (0, 0, 9)$ olur ve $U = \begin{bmatrix} 1 & 2 & 1 \\ 0 & 1 & -2 \\ 0 & 0 & 9 \end{bmatrix}$ elde edilir.`,
          String.raw`Çarpanları yerlerine koyunca $L = \begin{bmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ -1 & 2 & 1 \end{bmatrix}$ bulunur. Sağlama ($LU$): 2. satır $(2, 5, 0)$ ve 3. satır $(-1, -2+2, -1-4+9) = (-1, 0, 4)$.`,
        ],
        answer: String.raw`$L = \begin{bmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ -1 & 2 & 1 \end{bmatrix}$, $U = \begin{bmatrix} 1 & 2 & 1 \\ 0 & 1 & -2 \\ 0 & 0 & 9 \end{bmatrix}$.`,
      },
      {
        id: 'ch2-t8-try-02',
        difficulty: 'Temel',
        prompt: String.raw`$$A = \begin{bmatrix} 3 & 1 \\ -6 & 2 \end{bmatrix}$$ matrisinin köşegeni $1$ olan $L$ ile $A = LU$ ayrışımını bulunuz.`,
        hint: String.raw`$R_2 + 2R_1 \to R_2$ işlemini $R_2 - (-2)R_1 \to R_2$ olarak okuyun.`,
        steps: [
          String.raw`Çarpan $m_{21} = \frac{-6}{3} = -2$ bulunur; yani $R_2 - (-2)R_1 \to R_2$ uygulanır.`,
          String.raw`2. satır $(-6 + 6,\; 2 + 2) = (0, 4)$ olur: $U = \begin{bmatrix} 3 & 1 \\ 0 & 4 \end{bmatrix}$ ve $L = \begin{bmatrix} 1 & 0 \\ -2 & 1 \end{bmatrix}$.`,
          String.raw`Sağlama: $LU = \begin{bmatrix} 3 & 1 \\ -6 & -2+4 \end{bmatrix} = \begin{bmatrix} 3 & 1 \\ -6 & 2 \end{bmatrix} = A$.`,
        ],
        answer: String.raw`$L = \begin{bmatrix} 1 & 0 \\ -2 & 1 \end{bmatrix}$, $U = \begin{bmatrix} 3 & 1 \\ 0 & 4 \end{bmatrix}$.`,
      },
      {
        id: 'ch2-t8-try-03',
        difficulty: 'Orta',
        prompt: String.raw`Yukarıdaki $L = \begin{bmatrix} 1 & 0 \\ -2 & 1 \end{bmatrix}$ ve $U = \begin{bmatrix} 3 & 1 \\ 0 & 4 \end{bmatrix}$ çarpanlarını kullanarak $A\mathbf{x} = \begin{bmatrix} 5 \\ -2 \end{bmatrix}$ sistemini iki aşamada çözünüz.`,
        steps: [
          String.raw`1. aşama ($L\mathbf{y} = \mathbf{b}$): $y_1 = 5$ ve $-2(5) + y_2 = -2 \implies y_2 = 8$.`,
          String.raw`2. aşama ($U\mathbf{x} = \mathbf{y}$): $4x_2 = 8 \implies x_2 = 2$ ve $3x_1 + 2 = 5 \implies x_1 = 1$.`,
          String.raw`Sağlama ($A\mathbf{x}$): $3(1) + 1(2) = 5$ ve $-6(1) + 2(2) = -2$.`,
        ],
        answer: String.raw`$\mathbf{x} = (1, 2)$.`,
      },
      {
        id: 'ch2-t8-try-04',
        difficulty: 'Orta',
        prompt: String.raw`$$A = \begin{bmatrix} 0 & 2 \\ 3 & 5 \end{bmatrix}$$ matrisi için düz $A = LU$ ayrışımı neden yoktur? Satır takası ($PA = LU$) ile nasıl yazılır?`,
        steps: [
          String.raw`Eğer $A = LU$ olsaydı $(1,1)$ elemanı $l_{11} u_{11} = 0$ olurdu; bu da $l_{11} = 0$ veya $u_{11} = 0$ olmasını zorunlu kılar.`,
          String.raw`$l_{11} = 0$ ise $(1,2)$ elemanı $l_{11} u_{12} = 0 \ne 2$ çelişkisi; $u_{11} = 0$ ise $(2,1)$ elemanı $l_{21} u_{11} = 0 \ne 3$ çelişkisi çıkar. Dolayısıyla $A = LU$ ayrışımı yoktur.`,
          String.raw`$P = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$ satır takası matrisiyle soldan çarparsak $PA = \begin{bmatrix} 3 & 5 \\ 0 & 2 \end{bmatrix}$ zaten üst üçgendir; $L = I_2$ ve $U = \begin{bmatrix} 3 & 5 \\ 0 & 2 \end{bmatrix}$ ile $PA = LU$ sağlanır.`,
        ],
        answer: String.raw`$l_{11}u_{11}=0$ çelişkisi nedeniyle düz $A=LU$ yoktur; $P = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$ ile $PA = I_2 \begin{bmatrix} 3 & 5 \\ 0 & 2 \end{bmatrix}$.`,
      },
    ],
  },
];
