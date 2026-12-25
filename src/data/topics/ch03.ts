import type { TopicContent } from '../../types/curriculum';

export const CH03_TOPICS: TopicContent[] = [
  {
    id: 'ch3-t1',
    chapterId: 'ch3',
    number: '3.1',
    title: 'Determinant Hesabı: Sarrus, Minör ve Kofaktör',
    shortSummary: '1×1, 2×2, 3×3 determinantlar, Sarrus kuralı ve n×n için satır/sütun açılımı.',
    pdfPages: 'PDF s. 75–83',
    blocks: [
      {
        type: 'heading',
        text: 'Sezgi: Determinant Gerçekte Neyi Ölçer?',
      },
      {
        type: 'paragraph',
        text: String.raw`Determinant, yalnızca kare matrislere atanan ve bir $n \times n$ matrisi tek bir reel sayıya özetleyen fonksiyondur; $\det(A)$, $|A|$ veya $D(A)$ ile gösterilir. Sayının büyüklüğü, matrisin tanımladığı lineer dönüşümün birim kareyi (2B) veya birim küpü (3B) kaç katına genişlettiğini ya da küçülttüğünü söyler. İşareti ise yönelimin korunup korunmadığını bildirir: pozitif determinant dönüşümün ayna yansıması yapmadığını, negatif determinant yönelimin ters döndüğünü, sıfır determinant ise şeklin düzleşerek bir doğruya, düzleme veya noktaya çöktüğünü gösterir. Cebirsel açıdan bu çöküş matrisin tersinin olmaması demektir.`,
      },
      {
        type: 'diagram',
        diagramId: 'det-area-orientation',
        caption: String.raw`2B’de determinantın geometrik anlamı: sütun vektörlerinin oluşturduğu paralelkenarın işaretli alanıdır. Sütunların sırası değiştiğinde alan aynı kalır ama yönelim ters döner ($\det < 0$); vektörler aynı doğru üzerine düşerse alan sıfırlanır ($\det = 0$).`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: '1×1 ve 2×2 Determinantlar',
        body: [
          String.raw`Tek elemanlı bir kare matrisin determinantı o elemanın kendisidir. $2 \times 2$ matriste ise esas köşegen çarpımından yan köşegen çarpımı çıkarılır.`,
          String.raw`Örneğin $A = \begin{bmatrix} 4 & 1 \\ 2 & 3 \end{bmatrix}$ için $\det(A) = 4 \cdot 3 - 1 \cdot 2 = 10$ bulunur; yani $(4,2)$ ve $(1,3)$ vektörlerinin gerdiği paralelkenarın alanı $10$ birimkaredir ve yönelim pozitiftir. Sütunları yer değiştirip $B = \begin{bmatrix} 1 & 4 \\ 3 & 2 \end{bmatrix}$ alırsanız $\det(B) = 2 - 12 = -10$ çıkar: alan hâlâ $10$’dur, yalnız yönelim tersine dönmüştür.`,
        ],
        latex: String.raw`\begin{aligned}
1 \times 1 \text{ matris:} &\quad \det([a_{11}]) = a_{11} \\
2 \times 2 \text{ matris:} &\quad \begin{vmatrix} a_{11} & a_{12} \\ a_{21} & a_{22} \end{vmatrix} = a_{11}a_{22} - a_{12}a_{21}
\end{aligned}`,
      },
      {
        type: 'heading',
        text: '3×3 Determinant ve Sarrus Kuralı',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Sarrus Kuralı (Yalnızca 3×3)',
        body: [
          String.raw`İlk iki satırı matrisin altına (veya ilk iki sütunu sağına) kopyalayın. Esas köşegene paralel sağa-aşağı inen üçlü çarpımları toplayın, ters köşegene paralel sola-aşağı inen üçlü çarpımların toplamını çıkarın. İki kopyalama yolu da aynı altı üçlü terimi üretir; kaynak notun 79. sayfasındaki pratik üçgen şema da tam olarak bu altı çarpımı kopyalamadan görmenin yoludur.`,
        ],
        latex: String.raw`\begin{vmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{vmatrix} = (a_{11}a_{22}a_{33} + a_{12}a_{23}a_{31} + a_{13}a_{21}a_{32}) - (a_{13}a_{22}a_{31} + a_{11}a_{23}a_{32} + a_{12}a_{21}a_{33})`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Sarrus Kuralı 4×4 ve Üzerinde Neden Çöker?',
        body: [
          String.raw`Determinantın genel tanımı her satırdan ve her sütundan tam bir eleman seçilerek kurulan tüm permütasyonların işaretli toplamıdır. Bir $n \times n$ matriste bu türden $n!$ terim vardır.`,
          String.raw`$n = 3$ için $3! = 6$ terim vardır ve Sarrus’un 3 pozitif + 3 negatif çaprazı bu 6 permütasyonun tamamını tesadüfen yakalar. Ancak $n = 4$ olduğunda $4! = 24$ permütasyon gerekir (12 pozitif, 12 negatif). Aynı çapraz çizgi yöntemini uygularsanız yalnızca 4 pozitif + 4 negatif = 8 terim üretirsiniz; kalan 16 terim tamamen kaybolur. Bu yüzden Sarrus kuralı $4 \times 4$ veya daha büyük matrislerde asla kullanılmaz.`,
        ],
      },
      {
        type: 'heading',
        text: 'Her Boyut İçin Genel Araç: Minör, Kofaktör ve Satranç Tahtası İşaretleri',
      },
      {
        type: 'paragraph',
        text: String.raw`Bir $n \times n$ matriste $a_{ij}$ elemanının bulunduğu $i$. satır ile $j$. sütunu sildiğinizde geriye $(n-1) \times (n-1)$ boyutunda bir alt matris kalır. Bu küçük matrisin determinantına $a_{ij}$’nin minörü ($M_{ij}$) denir. Kofaktördeki $(-1)^{i+j}$ işareti rastgele bir kural değildir: $i$. satırı komşu takaslarla en üste taşımak $i-1$ satır değişimi, $j$. sütunu en sola taşımak $j-1$ sütun değişimi gerektirir. Toplam $(i-1) + (j-1) = i + j - 2$ takas yapılır; $(-1)^{i+j-2} = (-1)^{i+j}$ olduğundan $i+j$ çiftse $+$, tekse $-$ gelir. Matris üzerinde bu işaretler satranç tahtası gibi sıralanır.`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\text{Kofaktör } (M_{ij}\text{: minör):} &\quad A_{ij} = (-1)^{i+j} M_{ij} \\
\text{Satranç tahtası işareti:} &\quad \begin{bmatrix} + & - & + & \cdots \\ - & + & - & \cdots \\ + & - & + & \cdots \\ \vdots & \vdots & \vdots & \ddots \end{bmatrix}
\end{aligned}`,
        caption: String.raw`Hızlı örnek: $D = \begin{bmatrix} 2 & 0 & 1 \\ -1 & 3 & 4 \\ 5 & 1 & -2 \end{bmatrix}$ matrisinin 2. sütununda bir sıfır var. Bu sütuna göre açarken $d_{12}=0$ terimi düşer; $d_{22}=3$ için $A_{22} = (+1)\begin{vmatrix} 2 & 1 \\ 5 & -2 \end{vmatrix} = -9$ ve $d_{32}=1$ için $A_{32} = (-1)\begin{vmatrix} 2 & 1 \\ -1 & 4 \end{vmatrix} = -9$ bulunur. Sonuç: $\det(D) = 0 + 3(-9) + 1(-9) = -36$.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Laplace (Kofaktör) Açılımı — Her Boyut İçin',
        body: [
          String.raw`$n \times n$ bir $A$ matrisinin determinantı seçeceğiniz herhangi bir sabit $i$. satır veya sabit $j$. sütun boyunca açılabilir ve bütün seçimler aynı reel sayıyı verir. İşlem yükünü küçültmek için daima en çok sıfır içeren satır ya da sütun seçilir; sıfır olan bir eleman kendi minörünü hesaplamadan terimi yok eder.`,
        ],
        latex: String.raw`\begin{aligned}
\text{Sabit } i\text{. satıra göre açılım (}j\text{ değişir):} &\quad \det(A) = \sum_{j=1}^{n} a_{ij} A_{ij} \\
\text{Sabit } j\text{. sütuna göre açılım (}i\text{ değişir):} &\quad \det(A) = \sum_{i=1}^{n} a_{ij} A_{ij}
\end{aligned}`,
      },
      {
        type: 'paragraph',
        text: String.raw`Dikkat edilmesi gereken bir verimlilik noktası da vardır: sıfırı olmayan yoğun bir $n \times n$ matrisi yalnızca Laplace açılımıyla hesaplamak yaklaşık $n!$ çarpım gerektirir. Örneğin $4 \times 4$ bir matris dört adet $3 \times 3$ minör, $5 \times 5$ bir matris beş adet $4 \times 4$ minör doğurur. Bu büyüme, bir sonraki bölümde satır işlemleriyle üçgen forma inmeyi neden öğrendiğimizin temel sebebidir.`,
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Sınavda En Sık Kaybolan İşaretler',
        body: [
          String.raw`Kofaktör açılımında en sık unutulan eksiler $(1,2)$, $(2,1)$, $(2,3)$ ve $(3,2)$ konumlarındaki $(-1)^{i+j} = -1$ çarpanlarıdır. Açılıma başlamadan önce seçtiğiniz satır veya sütunun üstüne küçük $+$ ve $-$ işaretlerini yazmak ve $a_{ij}$’nin kendi eksisi ile konum eksisini ayrı parantezlerde tutmak işlem hatasını neredeyse sıfıra indirir.`,
        ],
      },
      {
        type: 'heading',
        text: 'Boyuta Göre Yöntem Seçimi',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          String.raw`Önce matrisin kare ($n \times n$) olduğunu doğrulayın; dikdörtgen matrislerin determinantı tanımlı değildir.`,
          String.raw`Matrisi tarayıp en çok sıfır içeren satır veya sütunu belirleyin.`,
          String.raw`Boyuta göre uygun aracı seçin ($2 \times 2$ doğrudan çarp-çıkar, $3 \times 3$ Sarrus veya kofaktör, $4 \times 4+$ seyrekse kofaktör, yoğunsa 3.2’deki satır indirgeme).`,
          String.raw`Her sıfırdan farklı terim için satranç tahtası işaretini $(-1)^{i+j}$ uygulayıp sonucu toplayın.`,
        ],
      },
      {
        type: 'table',
        headers: ['Matris Boyutu', 'Önerilen Yöntem', 'Neden?'],
        rows: [
          [String.raw`$1 \times 1$`, String.raw`Doğrudan $\det([a_{11}]) = a_{11}$`, 'Tek eleman'],
          [String.raw`$2 \times 2$`, String.raw`$a_{11}a_{22} - a_{12}a_{21}$`, 'Tek satırda kesin sonuç'],
          [String.raw`$3 \times 3$`, 'Sarrus veya sıfırlı satır/sütuna göre kofaktör', '6 terim; sıfır varsa kofaktör daha kısa'],
          [String.raw`$4 \times 4$ ve üzeri`, 'Seyrekse kofaktör, yoğunsa satır indirgeme (3.2)', String.raw`Sarrus geçersiz; ham Laplace $n!$ terim üretir`],
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch3-t1-ex-01',
        title: 'Sarrus Kuralı ile 3×3 Determinant',
        problem: String.raw`$$A = \begin{bmatrix} 2 & -1 & 3 \\ 1 & 0 & 4 \\ -2 & 5 & 1 \end{bmatrix}$$ matrisinin determinantını Sarrus kuralıyla hesaplayınız.`,
        steps: [
          String.raw`Sarrus kuralında ilk iki satır alta (veya ilk iki sütun sağa) kopyalanmış gibi düşünülerek sağa-aşağı inen üçlü çarpımların toplamından sola-aşağı inen üçlü çarpımların toplamı çıkarılır.`,
          String.raw`Pozitif (sağa-aşağı) üçlüler: $2(0)(1) = 0$, $(-1)(4)(-2) = 8$, $3(1)(5) = 15$. Toplam $= 0 + 8 + 15 = 23$.`,
          String.raw`Negatif (sola-aşağı) üçlüler: $3(0)(-2) = 0$, $2(4)(5) = 40$, $(-1)(1)(1) = -1$. Toplam $= 0 + 40 + (-1) = 39$.`,
          String.raw`Farkı alalım: $\det(A) = 23 - 39 = -16$. (Hızlı kontrol: 2. satıra göre açılım $-1(-1-15) + 0 - 4(10-2) = 16 - 32 = -16$.)`,
        ],
        finalAnswer: String.raw`$\det(A) = -16$.`,
      },
      {
        id: 'ch3-t1-ex-02',
        title: 'En Çok Sıfırlı Sütun Boyunca Kofaktör Açılımı',
        problem: String.raw`$$B = \begin{bmatrix} 3 & 0 & -1 & 2 \\ 1 & 4 & 0 & 0 \\ -2 & 0 & 3 & 1 \\ 5 & 0 & 2 & -1 \end{bmatrix}$$ determinantını bulunuz.`,
        steps: [
          String.raw`2. sütunda üç sıfır ($b_{12} = b_{32} = b_{42} = 0$) ve yalnızca bir sıfırdan farklı eleman ($b_{22} = 4$) vardır; Laplace açılımını bu sütun boyunca yaparız.`,
          String.raw`Konum işareti $(-1)^{2+2} = (-1)^4 = +1$ olduğundan $\det(B) = b_{22} A_{22} = 4(+1) M_{22} = 4 M_{22}$.`,
          String.raw`2. satır ve 2. sütunu silerek kalan $3 \times 3$ minörü yazarız: $M_{22} = \begin{vmatrix} 3 & -1 & 2 \\ -2 & 3 & 1 \\ 5 & 2 & -1 \end{vmatrix}$.`,
          String.raw`Sarrus pozitif üçlüleri: $3(3)(-1) = -9$, $(-1)(1)(5) = -5$, $2(-2)(2) = -8$. Toplam $= -22$.`,
          String.raw`Sarrus negatif üçlüleri: $2(3)(5) = 30$, $3(1)(2) = 6$, $(-1)(-2)(-1) = -2$. Toplam $= 34$.`,
          String.raw`Minör $M_{22} = -22 - 34 = -56$ olur; buradan $\det(B) = 4 \cdot (-56) = -224$.`,
        ],
        finalAnswer: String.raw`$\det(B) = -224$.`,
      },
      {
        id: 'ch3-t1-ex-03',
        title: 'Farklı Satır ve Sütun Seçiminin Aynı Sonucu Vermesi',
        problem: String.raw`$$A = \begin{bmatrix} 1 & -2 & -1 \\ 2 & 2 & 4 \\ 3 & 4 & 3 \end{bmatrix}$$ matrisinin determinantını hem 2. satıra hem 3. sütuna göre kofaktör açılımıyla hesaplayınız.`,
        steps: [
          String.raw`2. satır elemanları $a_{21} = 2, a_{22} = 2, a_{23} = 4$ ve satranç tahtası işaretleri $(-, +, -)$ şeklindedir.`,
          String.raw`2. satır kofaktörleri: $A_{21} = -\begin{vmatrix} -2 & -1 \\ 4 & 3 \end{vmatrix} = -(-6 - (-4)) = 2$, $A_{22} = +\begin{vmatrix} 1 & -1 \\ 3 & 3 \end{vmatrix} = 3 - (-3) = 6$, $A_{23} = -\begin{vmatrix} 1 & -2 \\ 3 & 4 \end{vmatrix} = -(4 - (-6)) = -10$.`,
          String.raw`2. satıra göre toplam: $\det(A) = 2(2) + 2(6) + 4(-10) = 4 + 12 - 40 = -24$.`,
          String.raw`Şimdi 3. sütun elemanları $a_{13} = -1, a_{23} = 4, a_{33} = 3$ ve işaretleri $(+, -, +)$ alalım: $A_{13} = +\begin{vmatrix} 2 & 2 \\ 3 & 4 \end{vmatrix} = 8 - 6 = 2$, $A_{23} = -10$, $A_{33} = +\begin{vmatrix} 1 & -2 \\ 2 & 2 \end{vmatrix} = 2 - (-4) = 6$.`,
          String.raw`3. sütuna göre toplam: $\det(A) = (-1)(2) + 4(-10) + 3(6) = -2 - 40 + 18 = -24$. Her iki seçim de aynı sonucu verir.`,
        ],
        finalAnswer: String.raw`$\det(A) = -24$ (2. satır ve 3. sütun açılımlarının ikisi de aynıdır).`,
      },
    ],
    tryIt: [
      {
        id: 'ch3-t1-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$$C = \begin{bmatrix} 1 & 3 & -2 \\ 2 & 0 & 4 \\ -1 & 2 & 1 \end{bmatrix}$$ matrisinde $c_{23}$ elemanının minörünü ($M_{23}$) ve kofaktörünü ($A_{23}$) bulunuz.`,
        steps: [
          String.raw`$c_{23}$ elemanının bulunduğu 2. satır ve 3. sütunu silelim; geriye $\begin{bmatrix} 1 & 3 \\ -1 & 2 \end{bmatrix}$ kalır.`,
          String.raw`Minör: $M_{23} = \begin{vmatrix} 1 & 3 \\ -1 & 2 \end{vmatrix} = (1)(2) - (3)(-1) = 2 + 3 = 5$.`,
          String.raw`$i + j = 2 + 3 = 5$ tek olduğundan işaret $(-1)^5 = -1$ olur: $A_{23} = (-1) \cdot 5 = -5$.`,
        ],
        answer: String.raw`$M_{23} = 5$, $A_{23} = -5$.`,
      },
      {
        id: 'ch3-t1-try-02',
        difficulty: 'Temel',
        prompt: String.raw`$$P = \begin{bmatrix} 3 & -5 \\ 2 & 4 \end{bmatrix}$$ matrisinin determinantını hesaplayıp birim kareyi alan ve yönelim açısından nasıl dönüştürdüğünü yorumlayınız.`,
        steps: [
          String.raw`$2 \times 2$ determinant formülünü uygulayalım: $\det(P) = (3)(4) - (-5)(2) = 12 - (-10) = 22$.`,
          String.raw`Mutlak değer $|22| = 22$ olduğundan birim karenin alanı $22$ katına çıkar.`,
          String.raw`Determinant pozitif ($22 > 0$) olduğu için yönelim korunur (ayna yansıması oluşmaz).`,
        ],
        answer: String.raw`$\det(P) = 22$; alan $22$ katına çıkar ve yönelim korunur.`,
      },
      {
        id: 'ch3-t1-try-03',
        difficulty: 'Orta',
        prompt: String.raw`$$Q = \begin{bmatrix} 2 & 1 & 0 \\ -3 & 4 & 1 \\ 1 & 0 & 2 \end{bmatrix}$$ matrisinin determinantını Sarrus kuralıyla hesaplayınız.`,
        hint: String.raw`Pozitif ve negatif üçlü çarpımları ayrı toplayıp çıkarın; isterseniz 1. satıra göre kofaktör açılımıyla sağlamasını yapın.`,
        steps: [
          String.raw`Pozitif (sağa-aşağı) üçlüler: $2(4)(2) + 1(1)(1) + 0(-3)(0) = 16 + 1 + 0 = 17$.`,
          String.raw`Negatif (sola-aşağı) üçlüler: $0(4)(1) + 2(1)(0) + 1(-3)(2) = 0 + 0 - 6 = -6$.`,
          String.raw`Fark: $\det(Q) = 17 - (-6) = 23$. (Sağlama, 1. satır: $2(8 - 0) - 1(-6 - 1) + 0 = 16 + 7 = 23$.)`,
        ],
        answer: String.raw`$\det(Q) = 23$.`,
      },
      {
        id: 'ch3-t1-try-04',
        difficulty: 'İleri',
        prompt: String.raw`$$D = \begin{bmatrix} 1 & 0 & 2 & 0 \\ 3 & 2 & -1 & 0 \\ 0 & 1 & 4 & 5 \\ 2 & -1 & 0 & 0 \end{bmatrix}$$ determinantını en uygun satır veya sütuna göre açarak hesaplayınız.`,
        hint: String.raw`4. sütunda üç sıfır vardır; $d_{34} = 5$ elemanının satranç tahtası işaretini $(-1)^{3+4}$ olarak kontrol edin.`,
        steps: [
          String.raw`4. sütunda yalnızca $d_{34} = 5$ sıfırdan farklıdır. Konum işareti $(-1)^{3+4} = (-1)^7 = -1$ olduğundan $\det(D) = 5(-1) M_{34} = -5 M_{34}$.`,
          String.raw`3. satır ve 4. sütunu silelim: $M_{34} = \begin{vmatrix} 1 & 0 & 2 \\ 3 & 2 & -1 \\ 2 & -1 & 0 \end{vmatrix}$.`,
          String.raw`1. satıra göre açarsak ($0$ avantajıyla): $M_{34} = 1(0 - 1) - 0 + 2(-3 - 4) = -1 - 14 = -15$.`,
          String.raw`Çarpımı tamamlayalım: $\det(D) = -5 \cdot (-15) = 75$.`,
        ],
        answer: String.raw`$\det(D) = 75$.`,
      },
    ],
  },
  {
    id: 'ch3-t2',
    chapterId: 'ch3',
    number: '3.2',
    title: 'Determinantın Özellikleri',
    shortSummary: 'Transpoz, satır/sütun işlemleri, üçgen matrisler ve det(AB) = det(A)det(B).',
    pdfPages: 'PDF s. 83–87',
    blocks: [
      {
        type: 'heading',
        text: 'Satır İşlemleri Alanı, Hacmi ve Determinantı Nasıl Etkiler?',
      },
      {
        type: 'paragraph',
        text: String.raw`Sıfırı az olan bir $5 \times 5$ matrisi doğrudan kofaktör açılımıyla çözmek $5! = 120$ terim doğurur. Satır işlemleriyle matrisi üst üçgen forma indirgemek ise aynı hesabı birkaç sade adımda bitirir. Her satır işleminin determinanta etkisi doğrudan geometriktir: iki satırı (veya sütunu) yer değiştirmek paralelkenarın ya da paralelkenarlar prizmasının yönelimini ters çevirdiği için işareti $-$ yapar; tek bir satırı $k$ ile çarpmak o doğrultudaki kenarı $k$ katına uzattığı için hacmi $k$ ile çarpar; bir satırın katını diğerine eklemek ise tabanı sabit tutup tepeyi tabana paralel kaydırmak (kesme/shear) gibidir, bu yüzden alan ve hacim hiç değişmez.`,
      },
      {
        type: 'table',
        headers: ['Elementer Satır İşlemi', 'Geometrik Etki', 'Yeni Determinant'],
        rows: [
          [String.raw`İki satırı yer değiştir ($R_i \leftrightarrow R_j$)`, 'Yönelim ters döner', String.raw`$-\det(A)$`],
          [String.raw`Bir satırı $k$ ile çarp ($kR_i \to R_i$)`, String.raw`Tek kenar $k$ katına ölçeklenir`, String.raw`$k\det(A)$`],
          [String.raw`Bir satırın katını diğerine ekle ($kR_i + R_j \to R_j$)`, 'Kesme hareketi; taban ve yükseklik aynı', String.raw`$\det(A)$ (değişmez)`],
        ],
        caption: 'Sayısal indirgemede en çok 3. işlem kullanılır: determinantı değiştirmeden esas köşegenin altını sıfırlar.',
      },
      {
        type: 'heading',
        text: 'Determinantın 9 Temel Özelliği',
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Tüm Kare Matrisler İçin 9 Özellik',
        body: [
          String.raw`$A$ ve $B$, $n \times n$ kare matrisler ve $k \in \mathbb{R}$ olsun. Özellikleri üç grup hâlinde düşünmek kolaydır: simetri ve sıfır testleri (1–3, 6–7), ölçekleme kuralları (4–5), satır ekleme ile çarpım (8–9).`,
        ],
        latex: String.raw`\begin{aligned}
1.\ & \det(A^T) = \det(A) \\
2.\ & \text{İki farklı satır (veya sütun) yer değiştirirse } \det \text{ işaret değiştirir } (-\det A). \\
3.\ & \text{İki satır (veya sütun) aynıysa } \det(A) = 0. \\
4.\ & \text{Tek bir satır (veya sütun) } k \text{ ile çarpılırsa } \det \text{ değeri } k\det(A) \text{ olur.} \\
5.\ & \det(kA) = k^n \det(A) \quad \text{(tüm matris } k \text{ ile çarpıldığında)} \\
6.\ & \text{İki satır (veya sütun) birbiriyle orantılıysa } \det(A) = 0. \\
7.\ & \text{Bir satırın (veya sütunun) tamamı sıfırsa } \det(A) = 0. \\
8.\ & \text{Bir satırın } k \text{ katını başka satıra eklemek determinantı değiştirmez.} \\
9.\ & \det(AB) = \det(A)\det(B) \quad \text{ve regüler ise } \det(A^{-1}) = \frac{1}{\det(A)}.
\end{aligned}`,
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Satırlar İçin Doğru Olan Her Şey Sütunlar İçin de Doğrudur',
        body: [
          String.raw`1. özellik olan $\det(A^T) = \det(A)$ eşitliği, satırların yerini sütunların almasının determinantı değiştirmediğini gösterir. Bu yüzden satır değiştirme, ortak çarpan çekme, sıfır/orantılı satır testleri ve bir satırın katını diğerine ekleme kurallarının tamamı sütunlara da birebir uygulanabilir.`,
        ],
      },
      {
        type: 'heading',
        text: 'Neden det(kA) = kⁿ det(A) ve Neden det(A + B) ≠ det(A) + det(B)?',
      },
      {
        type: 'paragraph',
        text: String.raw`Determinant bütün matrisin lineer bir fonksiyonu değil, satırların (ve sütunların) ayrı ayrı lineer olduğu çok-doğrusal (multilinear) bir fonksiyondur. Tüm matrisi $k$ ile çarptığınızda aslında 1. satırı $k$ ile, 2. satırı $k$ ile, ..., $n$. satırı $k$ ile çarpmış olursunuz. Özellik 4’ü her satır için birer kez uyguladığınızda dışarı $k$ değil $n$ tane $k$’nın çarpımı olan $k^n$ çıkar. Aynı çok-doğrusallık nedeniyle toplama işlemi yalnızca tek bir satır sabit diğerleri aynıyken parçalanabilir; iki matrisin tüm satırları aynı anda toplandığında çapraz terimler ortaya çıkar ve bu yüzden genelde $\det(A + B) \ne \det(A) + \det(B)$ olur.`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\text{Örnek } (n = 2, k = 3): &\quad A = \begin{bmatrix} 1 & 2 \\ 0 & 4 \end{bmatrix},\; \det(A) = 4,\; 3A = \begin{bmatrix} 3 & 6 \\ 0 & 12 \end{bmatrix} \;\implies\; \det(3A) = 36 = 3^2 \cdot 4 \\
\text{Toplama karşı örneği:} &\quad \det(I_2 + I_2) = \det(2I_2) = 2^2 \cdot 1 = 4 \ne 1 + 1 = \det(I_2) + \det(I_2)
\end{aligned}`,
        caption: String.raw`Klasik kontrol: $n \times n$ birim matriste $\det(kI_n) = k^n$; üs daima matrisin boyutu olan $n$’dir.`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'İki Klasik Sınav Tuzağı',
        body: [
          String.raw`İlk tuzak: $\det(2A)$ ifadesinde $A$’nın boyutunu okumadan $2\det(A)$ yazmak. $3 \times 3$ matriste cevap $8\det(A)$, $4 \times 4$ matriste $16\det(A)$’dır. İkinci tuzak: $\det(A + B)$ ifadesini $\det(A) + \det(B)$ diye ayırmak. Matris toplamı varsa önce matrisleri toplayın (ya da ortak çarpan parantezine alın), determinantı en son hesaplayın.`,
        ],
      },
      {
        type: 'heading',
        text: 'Üçgen Matrislerin Determinantı',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Üst, Alt Üçgen ve Köşegen Matrisler',
        body: [
          String.raw`Bir üst üçgen matriste 1. sütuna göre kofaktör açılımı yaptığınızda yalnızca $u_{11}$ terimi hayatta kalır; aynı adımı $(n-1) \times (n-1)$ alt matriste tekrarladığınızda geriye esas köşegen elemanlarının çarpımı kalır. Alt üçgen ve köşegen matrisler için de aynı sonuç geçerlidir.`,
        ],
        latex: String.raw`\det(U) = u_{11} u_{22} \cdots u_{nn}`,
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Kaynak PDF İşlem Hatası Düzeltmesi (s. 83)',
        body: [
          String.raw`Kaynak notun 83. sayfasındaki $4 \times 4$ alt üçgen matris örneğinde esas köşegen elemanları $2, 2, 4, 5$ olup ara adımdaki $2 \cdot 2 \cdot 20$ hesabı $80$ ettiği hâlde son sonuç yanlışlıkla $160$ basılmıştır. Doğru değer:`,
        ],
        latex: String.raw`2 \cdot 2 \cdot 4 \cdot 5 = 80`,
      },
      {
        type: 'heading',
        text: 'Çarpım Özelliği ve Ters Matris Köprüsü',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Çarpım, Kuvvet ve Ters Matris Determinantı',
        body: [
          String.raw`Aynı boyuttaki iki kare matris için $\det(AB) = \det(A)\det(B)$ eşitliği geometrik olarak iki ardışık dönüşümün alan/hacim ölçekleme katsayılarının çarpılması anlamına gelir. Bu eşitliği tekrarlı uygulamak $\det(A^k) = (\det A)^k$ verir. $A$ terslenebilir ise $AA^{-1} = I_n$ eşitliğinin determinantı $\det(A)\det(A^{-1}) = 1$ verir; bu yüzden hem $\det(A) \ne 0$ olmalıdır hem de $\det(A^{-1}) = \frac{1}{\det(A)}$ olur.`,
        ],
        latex: String.raw`\det(AB) = \det(A)\det(B), \qquad \det(A^k) = (\det A)^k, \qquad \det(A^{-1}) = \frac{1}{\det(A)}`,
      },
      {
        type: 'list',
        ordered: true,
        items: [
          String.raw`Önce hızlı sıfır taraması yapın: tamamı sıfır bir satır/sütun ya da birbirinin katı iki satır/sütun varsa cevabı doğrudan $0$ yazın.`,
          String.raw`Esas köşegenin altını $kR_i + R_j \to R_j$ adımlarıyla sıfırlayın; bu hamle determinantı değiştirmez.`,
          String.raw`Her satır değişiminde ($R_i \leftrightarrow R_j$) dışarı bir $(-1)$, bir satırdan ortak çarpan $k$ çekerseniz dışarı bir $k$ yazmayı unutmayın.`,
          String.raw`Üst üçgen forma ulaşınca esas köşegen elemanlarını çarpıp biriktirdiğiniz işaret ve çarpanlarla birleştirin.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch3-t2-ex-01',
        title: 'Özelliklerle Birleşik Determinant Hesabı',
        problem: String.raw`$A$ ve $B$, $3 \times 3$ boyutlu kare matrisler olup $\det(A) = 4$ ve $\det(B) = -3$ ise $\det(2 A^T B^{-1})$ değerini bulunuz.`,
        steps: [
          String.raw`$A^T B^{-1}$ matrisi $3 \times 3$ boyutlu ($n = 3$) olduğu için $2$ skalerini dışarı $2^3 = 8$ olarak alırız: $\det(2 A^T B^{-1}) = 8 \det(A^T B^{-1})$.`,
          String.raw`Çarpım özelliğini uygulayalım: $8 \det(A^T B^{-1}) = 8 \cdot \det(A^T) \cdot \det(B^{-1})$.`,
          String.raw`$\det(A^T) = \det(A)$ ve $\det(B^{-1}) = \frac{1}{\det(B)}$ ($\det(B) = -3 \ne 0$) kurallarını yerine koyalım: $8 \cdot 4 \cdot \left(\frac{1}{-3}\right) = -\frac{32}{3}$.`,
        ],
        finalAnswer: String.raw`$-\frac{32}{3}$.`,
      },
      {
        id: 'ch3-t2-ex-02',
        title: 'Satır İndirgeme ile 4×4 Determinant',
        problem: String.raw`$$P = \begin{bmatrix} 0 & 2 & 1 & 3 \\ 1 & -1 & 2 & 0 \\ 2 & 0 & 1 & 1 \\ -1 & 3 & 0 & 2 \end{bmatrix}$$ matrisinin determinantını üst üçgen forma indirgeyerek hesaplayınız.`,
        steps: [
          String.raw`Sol üstteki $0$ yerine $1$ almak için $R_1 \leftrightarrow R_2$ yapalım; dışarı bir $(-1)$ işareti çıkar: $\det(P) = -\begin{vmatrix} 1 & -1 & 2 & 0 \\ 0 & 2 & 1 & 3 \\ 2 & 0 & 1 & 1 \\ -1 & 3 & 0 & 2 \end{vmatrix}$.`,
          String.raw`1. sütunu temizleyelim: $-2R_1 + R_3 \to R_3$ ve $R_1 + R_4 \to R_4$ (determinant değişmez): $\det(P) = -\begin{vmatrix} 1 & -1 & 2 & 0 \\ 0 & 2 & 1 & 3 \\ 0 & 2 & -3 & 1 \\ 0 & 2 & 2 & 2 \end{vmatrix}$.`,
          String.raw`2. sütunu temizleyelim: $-R_2 + R_3 \to R_3$ ve $-R_2 + R_4 \to R_4$ (determinant değişmez): $\det(P) = -\begin{vmatrix} 1 & -1 & 2 & 0 \\ 0 & 2 & 1 & 3 \\ 0 & 0 & -4 & -2 \\ 0 & 0 & 1 & -1 \end{vmatrix}$.`,
          String.raw`Kesirlerden kaçınmak için $R_3 \leftrightarrow R_4$ yapalım; ikinci $(-1)$ dıştaki eksiyle çarpılıp $+1$ olur: $\det(P) = +\begin{vmatrix} 1 & -1 & 2 & 0 \\ 0 & 2 & 1 & 3 \\ 0 & 0 & 1 & -1 \\ 0 & 0 & -4 & -2 \end{vmatrix}$.`,
          String.raw`Son adım olarak $4R_3 + R_4 \to R_4$ uygulayalım (yeni 4. satır: $(0, 0, 0, -6)$): $\det(P) = +\begin{vmatrix} 1 & -1 & 2 & 0 \\ 0 & 2 & 1 & 3 \\ 0 & 0 & 1 & -1 \\ 0 & 0 & 0 & -6 \end{vmatrix}$.`,
          String.raw`Üst üçgen matrisin esas köşegen elemanlarını çarpalım: $\det(P) = 1 \cdot 2 \cdot 1 \cdot (-6) = -12$.`,
        ],
        finalAnswer: String.raw`$\det(P) = -12$.`,
      },
      {
        id: 'ch3-t2-ex-03',
        title: 'Bilinen Bir Determinanttan Satır Dönüşümleriyle Yeni Değer',
        problem: String.raw`$\begin{vmatrix} a & b & c \\ d & e & f \\ g & h & i \end{vmatrix} = 5$ olduğuna göre $\begin{vmatrix} 2g & 2h & 2i \\ a + 3d & b + 3e & c + 3f \\ -d & -e & -f \end{vmatrix}$ değerini bulunuz.`,
        steps: [
          String.raw`1. satırdan ortak çarpan $2$, 3. satırdan ortak çarpan $-1$ dışarı çekelim: $2(-1) \begin{vmatrix} g & h & i \\ a + 3d & b + 3e & c + 3f \\ d & e & f \end{vmatrix}$.`,
          String.raw`Determinantı değiştirmeyen $-3R_3 + R_2 \to R_2$ hamlesiyle $3d, 3e, 3f$ fazlalığını atalım: $-2 \begin{vmatrix} g & h & i \\ a & b & c \\ d & e & f \end{vmatrix}$.`,
          String.raw`Orijinal satır sırasına dönmek için önce $R_1 \leftrightarrow R_2$ (işaret $-$), sonra $R_2 \leftrightarrow R_3$ (bir $-$ daha) yapalım: $(-2)(-1)(-1) \begin{vmatrix} a & b & c \\ d & e & f \\ g & h & i \end{vmatrix} = -2 \cdot 5 = -10$.`,
        ],
        finalAnswer: String.raw`$-10$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch3-t2-try-01',
        difficulty: 'Orta',
        prompt: String.raw`Satır işlemleriyle üçgen forma getirerek $$M = \begin{bmatrix} 0 & 2 & 1 \\ 1 & -1 & 3 \\ 2 & 0 & 1 \end{bmatrix}$$ matrisinin determinantını hesaplayınız.`,
        hint: String.raw`Önce $R_1 \leftrightarrow R_2$ yapıp dışarı bir $(-1)$ işareti çıkarmayı unutmayınız.`,
        steps: [
          String.raw`$R_1 \leftrightarrow R_2$ ile sol üstü $1$ yapalım (işaret $-$): $\det(M) = -\begin{vmatrix} 1 & -1 & 3 \\ 0 & 2 & 1 \\ 2 & 0 & 1 \end{vmatrix}$.`,
          String.raw`$-2R_1 + R_3 \to R_3$ uygulayalım (determinant değişmez): $-\begin{vmatrix} 1 & -1 & 3 \\ 0 & 2 & 1 \\ 0 & 2 & -5 \end{vmatrix}$.`,
          String.raw`$-R_2 + R_3 \to R_3$ ile üst üçgen forma ulaşalım: $-\begin{vmatrix} 1 & -1 & 3 \\ 0 & 2 & 1 \\ 0 & 0 & -6 \end{vmatrix}$.`,
          String.raw`Köşegen elemanlarını çarpalım: $\det(M) = -(1 \cdot 2 \cdot (-6)) = 12$.`,
        ],
        answer: String.raw`$\det(M) = 12$.`,
      },
      {
        id: 'ch3-t2-try-02',
        difficulty: 'Temel',
        prompt: String.raw`$A$ matrisi $4 \times 4$ boyutlu ve $\det(A) = -3$ olduğuna göre $\det(2A)$ ile $\det(-A)$ değerlerini bulunuz.`,
        steps: [
          String.raw`$\det(kA) = k^n \det(A)$ kuralında $n = 4$ alınır.`,
          String.raw`$\det(2A) = 2^4 \det(A) = 16 \cdot (-3) = -48$.`,
          String.raw`$\det(-A) = \det((-1)A) = (-1)^4 \det(A) = 1 \cdot (-3) = -3$ (çift boyutta işaret değişmez).`,
        ],
        answer: String.raw`$\det(2A) = -48$, $\det(-A) = -3$.`,
      },
      {
        id: 'ch3-t2-try-03',
        difficulty: 'Orta',
        prompt: String.raw`$A = \begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix}$ ve $B = \begin{bmatrix} 3 & 0 \\ 0 & 1 \end{bmatrix}$ matrisleri üzerinden $\det(A + B) \ne \det(A) + \det(B)$ olduğunu gösteriniz.`,
        steps: [
          String.raw`Ayrı determinantlar: $\det(A) = 1 \cdot 2 = 2$ ve $\det(B) = 3 \cdot 1 = 3$; toplamları $\det(A) + \det(B) = 2 + 3 = 5$.`,
          String.raw`Matris toplamı: $A + B = \begin{bmatrix} 4 & 0 \\ 0 & 3 \end{bmatrix}$.`,
          String.raw`Toplamın determinantı: $\det(A + B) = 4 \cdot 3 = 12$. Açıkça $12 \ne 5$.`,
        ],
        answer: String.raw`$\det(A + B) = 12 \ne 5 = \det(A) + \det(B)$.`,
      },
      {
        id: 'ch3-t2-try-04',
        difficulty: 'İleri',
        prompt: String.raw`$A$ bir $3 \times 3$ kare matris olup $A^2 = A$ (idempotent) eşitliğini sağlasın. $\det(A)$’nın alabileceği değerleri bulunuz; $A$ terslenebilirse sonuç ne olur?`,
        steps: [
          String.raw`$A^2 = A$ eşitliğinin her iki tarafının determinantını alalım: $\det(A^2) = \det(A)$.`,
          String.raw`Çarpım kuralıyla $(\det A)^2 = \det(A)$, buradan $\det(A)\big(\det(A) - 1\big) = 0$.`,
          String.raw`Böylece $\det(A) = 0$ veya $\det(A) = 1$ olabilir. $A$ terslenebilir ise $\det(A) \ne 0$ olacağından tek mümkün değer $\det(A) = 1$’dir.`,
        ],
        answer: String.raw`$\det(A) \in \{0, 1\}$; $A$ terslenebilirse $\det(A) = 1$.`,
      },
    ],
  },
  {
    id: 'ch3-t3',
    chapterId: 'ch3',
    number: '3.3',
    title: 'Ek (Adjoint) Matris ve Ters Matris',
    shortSummary: 'Kofaktör matrisinin transpozu ile adj(A) hesabı ve ters matris formülü.',
    pdfPages: 'PDF s. 87–89',
    blocks: [
      {
        type: 'heading',
        text: 'Kofaktörlerden Ek Matrise',
      },
      {
        type: 'paragraph',
        text: String.raw`Bölüm 3.1’de kofaktörleri determinant hesaplamak için kullandık. Şaşırtıcı biçimde aynı sayıları tek bir matriste toplayıp transpozunu aldığımızda, doğrudan bir kare matrisin tersini üreten kapalı bir formül elde ederiz.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Kofaktör Matrisi ve Ek (Adjoint) Matris',
        body: [
          String.raw`$A = [a_{ij}]$ bir $n \times n$ kare matris ve $A_{ij} = (-1)^{i+j} M_{ij}$ her elemanın kofaktörü olsun. Tüm kofaktörleri yerlerine dizerek oluşturulan $[A_{ij}]$ matrisinin transpozuna (devriğine) $A$’nın ek (adjoint) matrisi denir.`,
        ],
        latex: String.raw`\operatorname{adj}(A) = [A_{ij}]^T = \begin{bmatrix} A_{11} & A_{21} & \cdots & A_{n1} \\ A_{12} & A_{22} & \cdots & A_{n2} \\ \vdots & \vdots & \ddots & \vdots \\ A_{1n} & A_{2n} & \cdots & A_{nn} \end{bmatrix}`,
      },
      {
        type: 'heading',
        text: 'Neden A · adj(A) = (det A) Iₙ Çıkar?',
      },
      {
        type: 'paragraph',
        text: String.raw`Transpoz adımı yüzünden $\operatorname{adj}(A)$’nın $j$. sütununda $A$’nın $j$. satırının kofaktörleri durur. Şimdi $A \cdot \operatorname{adj}(A)$ çarpımının $(i, j)$ elemanını yazalım: bu, $A$’nın $i$. satırı ile $\operatorname{adj}(A)$’nın $j$. sütununun iç çarpımıdır, yani $\sum_{k=1}^{n} a_{ik} A_{jk}$. İki durum oluşur: $i = j$ ise bu toplam tam olarak $\det(A)$’nın $i$. satıra göre Laplace açılımıdır. $i \ne j$ ise aynı toplam, $A$ matrisinin $j$. satırını silip yerine $i$. satırın bir kopyasını koyduğumuz yeni bir $\tilde{A}$ matrisinin $j$. satıra göre Laplace açılımına eşittir (çünkü $j$. satırın kofaktörleri $j$. satırın kendi elemanlarına bağlı değildir). $\tilde{A}$’nın $i$. ve $j$. satırları birebir aynı olduğundan 3.2’deki Özellik 3 gereği $\det(\tilde{A}) = 0$ çıkar!`,
      },
      {
        type: 'formula',
        latex: String.raw`\big(A \cdot \operatorname{adj}(A)\big)_{ij} = \sum_{k=1}^{n} a_{ik} A_{jk} = \begin{cases} \det(A), & i = j \quad (i\text{. satıra göre Laplace açılımı}) \\ 0, & i \ne j \quad (\text{iki satırı aynı matrisin determinantı}) \end{cases}`,
        caption: String.raw`Aynı mantık sütunlara uygulanınca $\operatorname{adj}(A) \cdot A = (\det A)I_n$ eşitliği de elde edilir.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Ek Matris Özdeşliği ve Ters Matris Formülü',
        body: [
          String.raw`Her $n \times n$ kare $A$ matrisi için $A \cdot \operatorname{adj}(A) = \operatorname{adj}(A) \cdot A = (\det A) I_n$. Eğer $\det(A) \ne 0$ ise her iki tarafı $\det(A)$ sayısına bölerek $A$’nın tersini doğrudan yazarız.`,
        ],
        latex: String.raw`A^{-1} = \frac{1}{\det(A)} \operatorname{adj}(A) \qquad (\det(A) \ne 0)`,
      },
      {
        type: 'paragraph',
        text: String.raw`Bildik $2 \times 2$ ters matris kısayolu doğrudan bu formülden gelir: $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$ için kofaktörler $A_{11}=d, A_{12}=-c, A_{21}=-b, A_{22}=a$ olup transpozu $\operatorname{adj}(A) = \begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$ verir. Örnek olarak $A = \begin{bmatrix} 3 & 5 \\ 1 & 2 \end{bmatrix}$ alırsak $\det(A) = 1$, $\operatorname{adj}(A) = \begin{bmatrix} 2 & -5 \\ -1 & 3 \end{bmatrix}$ ve $A \cdot \operatorname{adj}(A) = \begin{bmatrix} 6-5 & -15+15 \\ 2-2 & -5+6 \end{bmatrix} = I_2$ elde edilir.`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'En Sık Yapılan Hata: Transpozu Unutmak',
        body: [
          String.raw`Kofaktör matrisini doğru hesaplayıp transpoz almadan doğrudan $\det(A)$’ya bölmek sınavlarda en çok puan götüren hatadır. Unutmayın: $A$’nın 1. satır kofaktörleri ($A_{11}, A_{12}, A_{13}$), $\operatorname{adj}(A)$’nın 1. sütununu oluşturur. Şüphe duyarsanız $A \cdot \operatorname{adj}(A)$ çarpımında tek bir köşegen dışı elemanın $0$ çıkıp çıkmadığını kontrol edin.`,
        ],
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Ek Matrisin Determinantı ve Tekil (Singüler) Durum',
        body: [
          String.raw`$A \cdot \operatorname{adj}(A) = (\det A)I_n$ eşitliğinin determinantını alırsanız $\det(A)\det(\operatorname{adj}(A)) = (\det A)^n$ bulunur. $\det(A) \ne 0$ iken her iki tarafı $\det(A)$ ile sadeleştirince aşağıdaki çok kullanışlı kimlik çıkar. $\det(A) = 0$ olduğunda ise $A$’nın tersi yoktur ama $A \cdot \operatorname{adj}(A) = 0_{n\times n}$ özdeşliği hâlâ geçerlidir.`,
        ],
        latex: String.raw`\det(\operatorname{adj}(A)) = (\det A)^{n-1}`,
      },
      {
        type: 'list',
        ordered: true,
        items: [
          String.raw`Önce $\det(A)$ değerini hesaplayın. $\det(A) = 0$ çıkarsa durun; matrisin tersi yoktur.`,
          String.raw`Satranç tahtası işaretini $(-1)^{i+j}$ koruyarak tüm $A_{ij}$ kofaktörlerini bulun.`,
          String.raw`Satırları sütun yaparak $\operatorname{adj}(A) = [A_{ij}]^T$ transpozunu alın.`,
          String.raw`$A^{-1} = \frac{1}{\det(A)}\operatorname{adj}(A)$ yazın ve vaktiniz varsa bir satır-sütun çarpımıyla kontrol edin.`,
        ],
      },
      {
        type: 'table',
        headers: ['Durum', 'Daha Uygun Yöntem', 'Neden?'],
        rows: [
          [String.raw`$2 \times 2$ matris tersi`, 'Ek matris kısayolu', 'Tek adımda doğrudan yazılır'],
          [String.raw`Parametreli/sembolik $3 \times 3$ matris veya ispat`, 'Ek matris', 'Kesirli satır işlemlerinden kaçınılır'],
          [String.raw`Sayısal $3 \times 3$ veya $4 \times 4+$ matris tersi`, String.raw`Gauss-Jordan ($[A \mid I] \to [I \mid A^{-1}]$)`, 'Daha az işlem ve daha düşük işaret hatası riski'],
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch3-t3-ex-01',
        title: 'Ek Matris Yöntemiyle 3×3 Ters Matris',
        problem: String.raw`$$A = \begin{bmatrix} 1 & 2 & 0 \\ 0 & 1 & 3 \\ 2 & 0 & 1 \end{bmatrix}$$ matrisinin $\operatorname{adj}(A)$ ek matrisini ve $A^{-1}$ tersini bulunuz.`,
        steps: [
          String.raw`1. satıra göre açılımla determinantı kontrol edelim: $\det(A) = 1(1 - 0) - 2(0 - 6) + 0 = 1 + 12 = 13 \ne 0$, yani $A$ terslenebilirdir.`,
          String.raw`1. satır kofaktörleri: $A_{11} = +\begin{vmatrix} 1 & 3 \\ 0 & 1 \end{vmatrix} = 1$, $A_{12} = -\begin{vmatrix} 0 & 3 \\ 2 & 1 \end{vmatrix} = 6$, $A_{13} = +\begin{vmatrix} 0 & 1 \\ 2 & 0 \end{vmatrix} = -2$.`,
          String.raw`2. satır kofaktörleri: $A_{21} = -\begin{vmatrix} 2 & 0 \\ 0 & 1 \end{vmatrix} = -2$, $A_{22} = +\begin{vmatrix} 1 & 0 \\ 2 & 1 \end{vmatrix} = 1$, $A_{23} = -\begin{vmatrix} 1 & 2 \\ 2 & 0 \end{vmatrix} = 4$.`,
          String.raw`3. satır kofaktörleri: $A_{31} = +\begin{vmatrix} 2 & 0 \\ 1 & 3 \end{vmatrix} = 6$, $A_{32} = -\begin{vmatrix} 1 & 0 \\ 0 & 3 \end{vmatrix} = -3$, $A_{33} = +\begin{vmatrix} 1 & 2 \\ 0 & 1 \end{vmatrix} = 1$.`,
          String.raw`Kofaktör matrisi $\begin{bmatrix} 1 & 6 & -2 \\ -2 & 1 & 4 \\ 6 & -3 & 1 \end{bmatrix}$ olup transpozunu alırız: $\operatorname{adj}(A) = \begin{bmatrix} 1 & -2 & 6 \\ 6 & 1 & -3 \\ -2 & 4 & 1 \end{bmatrix}$.`,
          String.raw`$\det(A) = 13$ ile böleriz: $A^{-1} = \frac{1}{13}\operatorname{adj}(A)$. Kontrol: 1. satır $\cdot$ 1. sütun $= \frac{1 + 12 + 0}{13} = 1$, 1. satır $\cdot$ 2. sütun $= \frac{-2 + 2 + 0}{13} = 0$.`,
        ],
        finalAnswer: String.raw`$A^{-1} = \frac{1}{13}\begin{bmatrix} 1 & -2 & 6 \\ 6 & 1 & -3 \\ -2 & 4 & 1 \end{bmatrix}$.`,
      },
      {
        id: 'ch3-t3-ex-02',
        title: 'Parametreli 3×3 Matriste Ek Matris ve Ters',
        problem: String.raw`$$K = \begin{bmatrix} 1 & 0 & 2 \\ 0 & 1 & -1 \\ k & 0 & 1 \end{bmatrix}$$ matrisinin hangi $k$ değerleri için terslenebilir olduğunu belirleyiniz ve bu değerler için $\operatorname{adj}(K)$ ile $K^{-1}$ matrislerini yazınız.`,
        steps: [
          String.raw`2. sütunda iki sıfır vardır; bu sütuna göre açalım: $\det(K) = 1(+1)\begin{vmatrix} 1 & 2 \\ k & 1 \end{vmatrix} = 1 - 2k$. Terslenebilirlik için $1 - 2k \ne 0$, yani $k \ne \frac{1}{2}$ olmalıdır.`,
          String.raw`1. satır kofaktörleri: $K_{11} = +(1 - 0) = 1$, $K_{12} = -(0 - (-k)) = -k$, $K_{13} = +(0 - k) = -k$.`,
          String.raw`2. satır kofaktörleri: $K_{21} = -(0 - 0) = 0$, $K_{22} = +(1 - 2k) = 1 - 2k$, $K_{23} = -(0 - 0) = 0$.`,
          String.raw`3. satır kofaktörleri: $K_{31} = +(0 - 2) = -2$, $K_{32} = -(-1 - 0) = 1$, $K_{33} = +(1 - 0) = 1$.`,
          String.raw`Transpoz alalım: $\operatorname{adj}(K) = \begin{bmatrix} 1 & -k & -k \\ 0 & 1-2k & 0 \\ -2 & 1 & 1 \end{bmatrix}^T = \begin{bmatrix} 1 & 0 & -2 \\ -k & 1-2k & 1 \\ -k & 0 & 1 \end{bmatrix}$. (Kontrol: $K \cdot \operatorname{adj}(K) = (1 - 2k)I_3$.)`,
          String.raw`$k \ne \frac{1}{2}$ için $K^{-1} = \frac{1}{1 - 2k}\operatorname{adj}(K)$.`,
        ],
        finalAnswer: String.raw`$k \ne \frac{1}{2}$ için $K^{-1} = \frac{1}{1 - 2k}\begin{bmatrix} 1 & 0 & -2 \\ -k & 1-2k & 1 \\ -k & 0 & 1 \end{bmatrix}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch3-t3-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$B$ matrisi $3 \times 3$ boyutlu ve $\det(B) = 5$ ise $\det(\operatorname{adj}(B))$ değerini bulunuz.`,
        hint: String.raw`$B \cdot \operatorname{adj}(B) = \det(B) I_3$ eşitliğinin her iki tarafının determinantını alınız.`,
        steps: [
          String.raw`$\det(B \cdot \operatorname{adj}(B)) = \det(\det(B) I_3)$ eşitliğini yazarız.`,
          String.raw`Solda çarpım, sağda skaler kuralı ($n = 3$) uygularız: $\det(B) \cdot \det(\operatorname{adj}(B)) = (\det B)^3$.`,
          String.raw`$\det(B) = 5 \ne 0$ ile sadeleştiririz: $\det(\operatorname{adj}(B)) = (\det B)^2 = 5^2 = 25$.`,
        ],
        answer: String.raw`$25$.`,
      },
      {
        id: 'ch3-t3-try-02',
        difficulty: 'Temel',
        prompt: String.raw`$$A = \begin{bmatrix} 4 & -2 \\ 3 & 1 \end{bmatrix}$$ matrisinin $\operatorname{adj}(A)$ ek matrisini ve $A^{-1}$ tersini hesaplayınız.`,
        steps: [
          String.raw`Determinant: $\det(A) = (4)(1) - (-2)(3) = 4 + 6 = 10 \ne 0$.`,
          String.raw`Kofaktörler: $A_{11} = 1$, $A_{12} = -3$, $A_{21} = 2$, $A_{22} = 4$. Transpoz: $\operatorname{adj}(A) = \begin{bmatrix} 1 & 2 \\ -3 & 4 \end{bmatrix}$.`,
          String.raw`Ters matris: $A^{-1} = \frac{1}{10}\begin{bmatrix} 1 & 2 \\ -3 & 4 \end{bmatrix}$. (Kontrol: $\begin{bmatrix} 4 & -2 \\ 3 & 1 \end{bmatrix}\begin{bmatrix} 1 & 2 \\ -3 & 4 \end{bmatrix} = 10 I_2$.)`,
        ],
        answer: String.raw`$\operatorname{adj}(A) = \begin{bmatrix} 1 & 2 \\ -3 & 4 \end{bmatrix}$, $A^{-1} = \frac{1}{10}\begin{bmatrix} 1 & 2 \\ -3 & 4 \end{bmatrix}$.`,
      },
      {
        id: 'ch3-t3-try-03',
        difficulty: 'İleri',
        prompt: String.raw`$A$, $3 \times 3$ boyutlu bir kare matris ve $\det(A) = 2$ olduğuna göre $\det(\operatorname{adj}(2A))$ değerini hesaplayınız.`,
        hint: String.raw`Önce $\det(2A)$ değerini $2^3 \det(A)$ olarak bulun, ardından $\det(\operatorname{adj}(M)) = (\det M)^{n-1}$ kuralını $M = 2A$ için uygulayın.`,
        steps: [
          String.raw`$M = 2A$ matrisi $3 \times 3$ ($n = 3$) olduğundan $\det(M) = \det(2A) = 2^3 \det(A) = 8 \cdot 2 = 16$.`,
          String.raw`$\det(\operatorname{adj}(M)) = (\det M)^{n-1}$ formülünde $n = 3$ ve $\det(M) = 16$ yerine koyalım.`,
          String.raw`$\det(\operatorname{adj}(2A)) = 16^{3-1} = 16^2 = 256$.`,
        ],
        answer: String.raw`$256$.`,
      },
    ],
  },
  {
    id: 'ch3-t4',
    chapterId: 'ch3',
    number: '3.4',
    title: 'Cramer Metodu',
    shortSummary: 'Determinant oranlarıyla kare lineer sistemlerin doğrudan çözümü.',
    pdfPages: 'PDF s. 89–93',
    blocks: [
      {
        type: 'heading',
        text: 'Cramer Kuralı Ek Matris Tersinden Nasıl Çıkar?',
      },
      {
        type: 'paragraph',
        text: String.raw`$A$ bir $n \times n$ matris, $\det(A) \ne 0$ ve $A\mathbf{x} = \mathbf{b}$ kare bir lineer sistem olsun. Bölüm 3.3’ten ters matrisin $A^{-1} = \frac{1}{\det(A)}\operatorname{adj}(A)$ olduğunu biliyoruz. Sistemin iki tarafını soldan $A^{-1}$ ile çarparsak $\mathbf{x} = \frac{1}{\det(A)}\operatorname{adj}(A)\mathbf{b}$ elde edilir. Şimdi bu vektörün $j$. bileşenini okuyalım: $\operatorname{adj}(A)$’nın $j$. satırında $A$’nın $j$. sütununun kofaktörleri ($A_{1j}, A_{2j}, \dots, A_{nj}$) durur. Bunları $\mathbf{b}$’nin elemanlarıyla çarpıp topladığımızda ortaya çıkan ifade, $A$’nın $j$. sütununu silip yerine $\mathbf{b}$ yazdığımız yeni matrisin $j$. sütuna göre Laplace açılımından başka bir şey değildir.`,
      },
      {
        type: 'formula',
        latex: String.raw`x_j = \frac{1}{\det(A)}\big(\operatorname{adj}(A)\,\mathbf{b}\big)_j = \frac{1}{\det(A)} \sum_{i=1}^{n} b_i A_{ij} = \frac{D_j}{D}`,
        caption: String.raw`$A_{ij}$ kofaktörleri $A$’nın $j$. sütununa bağlı olmadığından, $j$. sütunu $\mathbf{b}$ ile değiştirmek Laplace açılımındaki katsayıları $a_{ij}$ yerine $b_i$ yapar.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Cramer Kuralı',
        body: [
          String.raw`$n$ denklemli ve $n$ bilinmeyenli $A\mathbf{x} = \mathbf{b}$ sisteminde $D = \det(A) \ne 0$ ise sistemin tek bir çözümü vardır. $D_j$, katsayılar matrisi $A$’nın $j$. sütununun yerine $\mathbf{b}$ sağ taraf vektörünün yazılmasıyla oluşan determinant olmak üzere her bilinmeyen doğrudan aşağıdaki oranla bulunur.`,
        ],
        latex: String.raw`x_j = \frac{D_j}{D} \qquad (j = 1, 2, \dots, n)`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\text{Sistem:} &\quad \begin{cases} 2x + y = 7 \\ x - 3y = -7 \end{cases} \\
\text{Katsayılar determinantı:} &\quad D = \begin{vmatrix} 2 & 1 \\ 1 & -3 \end{vmatrix} = -7 \\
x\text{ için (1. sütuna }\mathbf{b}\text{):} &\quad D_x = \begin{vmatrix} 7 & 1 \\ -7 & -3 \end{vmatrix} = -14 \;\implies\; x = \frac{-14}{-7} = 2 \\
y\text{ için (2. sütuna }\mathbf{b}\text{):} &\quad D_y = \begin{vmatrix} 2 & 7 \\ 1 & -7 \end{vmatrix} = -21 \;\implies\; y = \frac{-21}{-7} = 3
\end{aligned}`,
        caption: String.raw`Doğrulama: $2(2) + 3 = 7$ ve $2 - 3(3) = -7$.`,
      },
      {
        type: 'heading',
        text: '2B’de Geometrik Anlam',
      },
      {
        type: 'paragraph',
        text: String.raw`İki bilinmeyenli bir $x\mathbf{a}_1 + y\mathbf{a}_2 = \mathbf{b}$ denklemini sütun vektörleriyle düşünün. $\mathbf{b}$ ile $\mathbf{a}_2$’nin oluşturduğu paralelkenarın işaretli alanı $\det([\mathbf{b}\; \mathbf{a}_2]) = \det([x\mathbf{a}_1 + y\mathbf{a}_2\; \mathbf{a}_2]) = x\det([\mathbf{a}_1\; \mathbf{a}_2])$ olur (çünkü $y\mathbf{a}_2$ sütununun katını diğer sütundan çıkarmak determinantı değiştirmez). Dolayısıyla Cramer kuralındaki $x = D_x / D$ oranı, geometrik olarak iki paralelkenarın işaretli alanlarının oranıdır.`,
      },
      {
        type: 'heading',
        text: 'Ne Zaman Cramer, Ne Zaman Gauss?',
      },
      {
        type: 'table',
        headers: ['Durum', 'Daha Akıllı Yöntem', 'Neden?'],
        rows: [
          [String.raw`Sadece tek bir bilinmeyen (ör. $y$) lazım`, 'Cramer', 'Diğer bilinmeyenleri hiç hesaplamazsınız'],
          [String.raw`Parametreli $2 \times 2$ veya $3 \times 3$ sistem`, 'Cramer', 'Kesirli satır işlemlerinden kaçınırsınız'],
          [String.raw`$4 \times 4$ veya daha büyük sistemin tüm çözümü`, 'Gauss / Gauss-Jordan', String.raw`Cramer $n+1$ adet büyük determinant ister`],
          [String.raw`$D = 0$ veya dikdörtgen sistem ($m \ne n$)`, 'Gauss / RREF', 'Cramer kuralı uygulanamaz'],
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Cramer’i Kullanmamanız Gereken İki Durum',
        body: [
          String.raw`Birincisi: $D = 0$ olduğunda kural durur ve bu tek başına çözüm yok demek değildir. Sistem ya tutarsızdır (hiç çözüm yoktur) ya da sonsuz çözümlüdür; ayrım için Gauss elemesine geçilmelidir. Örneğin $x+y=2,\; 2x+2y=4$ sisteminde $D=0$ ve sonsuz çözüm vardır, oysa $x+y=2,\; 2x+2y=5$ sisteminde yine $D=0$’dır ama hiç çözüm yoktur.`,
          String.raw`İkincisi: büyük $n$ değerleri. $n \times n$ bir sistemde $n+1$ adet determinantı Laplace açılımıyla hesaplamak $O((n+1)!)$ işlem yükü doğururken Gauss elemesi yalnızca $O(n^3)$ işlem ister. Bu yüzden pratikte ve mühendislik yazılımlarında büyük sistemler Cramer ile çözülmez.`,
        ],
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Homojen Sistemlerde Hızlı Sonuç',
        body: [
          String.raw`Sağ taraf vektörü $\mathbf{b} = \mathbf{0}$ ise ($A\mathbf{x} = \mathbf{0}$) her $D_j$ determinantında tamamı sıfır bir sütun bulunur, dolayısıyla $D_j = 0$ olur. $\det(A) \ne 0$ olduğu sürece Cramer kuralı tek çözümün önemsiz (trivial) çözüm $\mathbf{x} = \mathbf{0}$ olduğunu hemen garanti eder.`,
        ],
      },
      {
        type: 'list',
        ordered: true,
        items: [
          String.raw`Sistemi $A\mathbf{x} = \mathbf{b}$ biçiminde hizalayın (bilinmeyenler solda aynı sırada, sabitler sağda) ve kare olduğunu doğrulayın.`,
          String.raw`Önce $D = \det(A)$ hesaplayın. $D = 0$ çıkarsa durun ve Gauss elemesine geçin.`,
          String.raw`Yalnızca istenen $x_j$ için $j$. sütunu $\mathbf{b}$ ile değiştirip $D_j$ bulun ve $x_j = D_j / D$ yazın.`,
          String.raw`Bulduğunuz çözümü orijinal denklemlerden en az birinde yerine koyarak hızlıca doğrulayın.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch3-t4-ex-01',
        title: 'Cramer Kuralıyla 3×3 Sistem Çözümü',
        problem: String.raw`$$\begin{cases} x + y - z = 2 \\ 2x - y + z = 1 \\ x + 2y + z = 6 \end{cases}$$ sistemini Cramer yöntemiyle çözünüz.`,
        steps: [
          String.raw`Katsayılar matrisi $A$ ve sağ taraf vektörü $\mathbf{b} = \begin{bmatrix} 2 \\ 1 \\ 6 \end{bmatrix}$ değerlerini ayırırız.`,
          String.raw`$D = \begin{vmatrix} 1 & 1 & -1 \\ 2 & -1 & 1 \\ 1 & 2 & 1 \end{vmatrix}$: pozitifler $(-1 + 1 - 4) = -4$, negatifler $(1 + 2 + 2) = 5$; buradan $D = -4 - 5 = -9 \ne 0$ (tek çözüm var).`,
          String.raw`1. sütunu $\mathbf{b}$ ile değiştirelim: $D_x = \begin{vmatrix} 2 & 1 & -1 \\ 1 & -1 & 1 \\ 6 & 2 & 1 \end{vmatrix} = (-2 + 6 - 2) - (6 + 4 + 1) = 2 - 11 = -9 \implies x = \frac{-9}{-9} = 1$.`,
          String.raw`2. sütunu $\mathbf{b}$ ile değiştirelim: $D_y = \begin{vmatrix} 1 & 2 & -1 \\ 2 & 1 & 1 \\ 1 & 6 & 1 \end{vmatrix} = (1 + 2 - 12) - (-1 + 6 + 4) = -9 - 9 = -18 \implies y = \frac{-18}{-9} = 2$.`,
          String.raw`3. sütunu $\mathbf{b}$ ile değiştirelim: $D_z = \begin{vmatrix} 1 & 1 & 2 \\ 2 & -1 & 1 \\ 1 & 2 & 6 \end{vmatrix} = (-6 + 1 + 8) - (-2 + 2 + 12) = 3 - 12 = -9 \implies z = \frac{-9}{-9} = 1$.`,
          String.raw`Doğrulama: $1 + 2 - 1 = 2$, $2(1) - 2 + 1 = 1$, $1 + 2(2) + 1 = 6$.`,
        ],
        finalAnswer: String.raw`$(x, y, z) = (1, 2, 1)$.`,
      },
      {
        id: 'ch3-t4-ex-02',
        title: 'Parametreli Sistemde Tek Çözüm Koşulu ve D = 0 Analizi',
        problem: String.raw`$$\begin{cases} kx + 2y = 4 \\ 3x + (k + 1)y = 6 \end{cases}$$ sisteminde Cramer kuralının tek çözüm verdiği $k$ değerlerini bulunuz, $(x, y)$ çözümünü $k$ cinsinden yazınız ve $D = 0$ durumlarını ayrı ayrı inceleyiniz.`,
        steps: [
          String.raw`Katsayılar determinantı: $D = \begin{vmatrix} k & 2 \\ 3 & k + 1 \end{vmatrix} = k(k + 1) - 6 = k^2 + k - 6 = (k + 3)(k - 2)$.`,
          String.raw`Tek çözüm için $D \ne 0$, yani $k \ne -3$ ve $k \ne 2$ olmalıdır.`,
          String.raw`$D_x = \begin{vmatrix} 4 & 2 \\ 6 & k + 1 \end{vmatrix} = 4k + 4 - 12 = 4(k - 2)$ ve $D_y = \begin{vmatrix} k & 4 \\ 3 & 6 \end{vmatrix} = 6k - 12 = 6(k - 2)$.`,
          String.raw`$k \ne -3, 2$ için sadeleştirirsek: $x = \frac{4(k - 2)}{(k + 3)(k - 2)} = \frac{4}{k + 3}$ ve $y = \frac{6(k - 2)}{(k + 3)(k - 2)} = \frac{6}{k + 3}$.`,
          String.raw`$k = 2$ durumunda sistem $2x + 2y = 4$ ve $3x + 3y = 6$ olur; her ikisi de $x + y = 2$ doğrusudur (sonsuz çözüm).`,
          String.raw`$k = -3$ durumunda sistem $-3x + 2y = 4$ ve $3x - 2y = 6$ olur; taraf tarafa toplarsak $0 = 10$ çelişkisi çıkar (çözüm yok).`,
        ],
        finalAnswer: String.raw`$k \ne -3, 2$ için $(x, y) = \left(\frac{4}{k + 3},\; \frac{6}{k + 3}\right)$; $k = 2$’de sonsuz çözüm, $k = -3$’te çözüm yok.`,
      },
    ],
    tryIt: [
      {
        id: 'ch3-t4-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$$\begin{cases} 3x + 4y = 10 \\ 2x - y = 3 \end{cases}$$ sisteminde yalnız $y$ değerini Cramer kuralıyla hesaplayınız.`,
        steps: [
          String.raw`Yalnız $y$ istendiğinden $D$ ve $D_y$ yeterlidir; $D_y$ için 2. sütunu sabitler vektörüyle değiştiririz.`,
          String.raw`$D = \begin{vmatrix} 3 & 4 \\ 2 & -1 \end{vmatrix} = -3 - 8 = -11 \ne 0$.`,
          String.raw`$D_y = \begin{vmatrix} 3 & 10 \\ 2 & 3 \end{vmatrix} = 9 - 20 = -11 \implies y = \frac{-11}{-11} = 1$.`,
        ],
        answer: String.raw`$y = 1$.`,
      },
      {
        id: 'ch3-t4-try-02',
        difficulty: 'Orta',
        prompt: String.raw`$$\begin{cases} x + 2y + z = 4 \\ 2x - y + z = 1 \\ x + y - z = 2 \end{cases}$$ sisteminde diğer bilinmeyenleri bulmadan yalnız $z$ değerini Cramer kuralıyla hesaplayınız.`,
        hint: String.raw`$D_z$ determinantında 3. sütunu $\mathbf{b} = (4, 1, 2)^T$ ile değiştirin.`,
        steps: [
          String.raw`$D = \begin{vmatrix} 1 & 2 & 1 \\ 2 & -1 & 1 \\ 1 & 1 & -1 \end{vmatrix} = (1 + 2 + 2) - (-1 + 1 - 4) = 5 - (-4) = 9 \ne 0$.`,
          String.raw`$D_z = \begin{vmatrix} 1 & 2 & 4 \\ 2 & -1 & 1 \\ 1 & 1 & 2 \end{vmatrix} = (-2 + 2 + 8) - (-4 + 1 + 8) = 8 - 5 = 3$.`,
          String.raw`Oran: $z = \frac{D_z}{D} = \frac{3}{9} = \frac{1}{3}$.`,
        ],
        answer: String.raw`$z = \frac{1}{3}$.`,
      },
      {
        id: 'ch3-t4-try-03',
        difficulty: 'Orta',
        prompt: String.raw`$$\begin{cases} 2x - 4y = 6 \\ -x + 2y = -3 \end{cases}$$ sistemine Cramer kuralı uygulanabilir mi? Çözüm kümesini açıklayınız.`,
        steps: [
          String.raw`Katsayılar determinantını hesaplayalım: $D = \begin{vmatrix} 2 & -4 \\ -1 & 2 \end{vmatrix} = 4 - 4 = 0$.`,
          String.raw`$D = 0$ olduğundan Cramer kuralı uygulanamaz.`,
          String.raw`2. denklemi $-2$ ile çarparsak $2x - 4y = 6$ elde edilir; iki denklem de aynı doğruyu belirttiği için sistemin sonsuz çözümü vardır ($y = t$, $x = 3 + 2t$, $t \in \mathbb{R}$).`,
        ],
        answer: String.raw`Hayır ($D = 0$); denklemler aynı doğruyu verir, sonsuz çözüm vardır: $(3 + 2t, t)$, $t \in \mathbb{R}$.`,
      },
    ],
  },
];
