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
        type: 'heading',
        text: 'Neden genel bir iç çarpıma ihtiyacımız var?',
      },
      {
        type: 'paragraph',
        text: String.raw`$\mathbb{R}^2$ ve $\mathbb{R}^3$ uzaylarında uzunluk ya da açı ölçerken kullandığımız nokta çarpım ($x_1 y_1 + x_2 y_2$), aslında çok daha geniş bir geometrik fikrin yalnızca bir örneğidir. Peki iki polinomun ne kadar birbirine benzediğini, bir sürekli fonksiyonun uzunluğunu ya da iki matris arasındaki açıyı nasıl ölçeriz? Her uzay için ayrı bir geometri icat etmek yerine, nokta çarpımı yararlı kılan dört temel kuralı soyutlarız; bu dört kuralı sağlayan her işleme iç çarpım denir.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Reel İç Çarpım ve İç Çarpım Uzayı',
        body: [
          String.raw`$V$ bir reel vektör uzayı olsun. Her $\mathbf{x}, \mathbf{y} \in V$ çiftine bir reel sayı karşılık getiren $\langle \cdot, \cdot \rangle : V \times V \to \mathbb{R}$ fonksiyonu aşağıdaki dört aksiyomu sağlıyorsa $V$ üzerinde bir iç çarpım, $(V, \langle \cdot, \cdot \rangle)$ ikilisine ise bir iç çarpım uzayı denir:`,
        ],
        latex: String.raw`\begin{aligned}
1.\ & \langle \mathbf{x}, \mathbf{y} \rangle = \langle \mathbf{y}, \mathbf{x} \rangle && \text{(simetri)} \\
2.\ & \langle \mathbf{x} + \mathbf{y}, \mathbf{z} \rangle = \langle \mathbf{x}, \mathbf{z} \rangle + \langle \mathbf{y}, \mathbf{z} \rangle && \text{(toplamsallık)} \\
3.\ & \langle c\mathbf{x}, \mathbf{y} \rangle = \langle \mathbf{x}, c\mathbf{y} \rangle = c\langle \mathbf{x}, \mathbf{y} \rangle && \text{(homojenlik, } c \in \mathbb{R}\text{)} \\
4.\ & \langle \mathbf{x}, \mathbf{x} \rangle \ge 0 \quad \text{ve} \quad \langle \mathbf{x}, \mathbf{x} \rangle = 0 \iff \mathbf{x} = \mathbf{0} && \text{(pozitif tanımlılık)}
\end{aligned}`,
      },
      {
        type: 'table',
        headers: ['Aksiyom', 'Geometrik ve Cebirsel Anlamı'],
        rows: [
          ['1. Simetri', String.raw`$\mathbf{x}$’in $\mathbf{y}$ ile ölçümü ile $\mathbf{y}$’nin $\mathbf{x}$ ile ölçümü aynı reel sayıyı verir; sıra sonucu değiştirmez.`],
          ['2–3. Lineerlik', String.raw`Toplama ve skaler çarpmayı dışarı alır: $\langle \alpha\mathbf{x} + \beta\mathbf{y}, \mathbf{z} \rangle = \alpha\langle \mathbf{x}, \mathbf{z} \rangle + \beta\langle \mathbf{y}, \mathbf{z} \rangle$.`],
          ['4. Pozitif tanımlılık', String.raw`Bir vektörün kendiyle iç çarpımı uzunluğunun karesi rolünü oynar; negatif olamaz ve yalnız sıfır vektörü için $0$ olur.`],
        ],
        caption: String.raw`Pozitif tanımlılık ağırlıklı çarpımlarda negatif ağırlıklara neden izin verilmediğini açıklar: herhangi bir $w_i < 0$ olsaydı, $\mathbf{e}_i$ eksen vektörü için $\langle \mathbf{e}_i, \mathbf{e}_i \rangle = w_i < 0$ çıkardı.`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Aksiyomlardan Doğrudan Çıkan Üç Sonuç',
        body: [
          String.raw`Simetriyi 2. ve 3. aksiyomlarla birleştirdiğimizde ikinci bileşende de lineerlik kendiliğinden elde edilir: $\langle \mathbf{x}, \alpha\mathbf{y} + \beta\mathbf{z} \rangle = \alpha\langle \mathbf{x}, \mathbf{y} \rangle + \beta\langle \mathbf{x}, \mathbf{z} \rangle$.`,
          String.raw`Ayrıca $c = 0$ seçildiğinde $\langle \mathbf{0}, \mathbf{y} \rangle = \langle 0\mathbf{x}, \mathbf{y} \rangle = 0\langle \mathbf{x}, \mathbf{y} \rangle = 0$ ve simetriden $\langle \mathbf{x}, \mathbf{0} \rangle = 0$ olur. Yani bir aday formül $\langle \mathbf{0}, \mathbf{0} \rangle \ne 0$ veriyorsa aksiyomları baştan sona kontrol etmeye gerek bile yoktur.`,
        ],
      },
      {
        type: 'heading',
        text: 'Dört klasik uzayda iç çarpım',
      },
      {
        type: 'table',
        headers: ['Uzay', 'İç Çarpım Tanımı', 'Hızlı Sayısal Örnek'],
        rows: [
          [
            String.raw`$\mathbb{R}^n$ (Ağırlıklı Öklid)`,
            String.raw`$\langle \mathbf{x}, \mathbf{y} \rangle = \sum_{i=1}^n w_i x_i y_i$ ($w_i > 0$)`,
            String.raw`$2x_1y_1 + 5x_2y_2$ için $(1,-1)$ ve $(3,1)$: $2(1)(3) + 5(-1)(1) = 1$.`,
          ],
          [
            String.raw`$C[a, b]$ (Sürekli fonksiyonlar)`,
            String.raw`$\langle f, g \rangle = \int_a^b f(x)g(x)\,dx$`,
            String.raw`$[0, \pi]$ üzerinde $\langle \sin x, \cos x \rangle = \frac{1}{2}\int_0^\pi \sin(2x)\,dx = 0$.`,
          ],
          [
            String.raw`$P_n(\mathbb{R})$ (Polinomlar)`,
            String.raw`$\langle p, q \rangle = \int_a^b p(x)q(x)\,dx$`,
            String.raw`$[0, 1]$ üzerinde $p(x)=1$, $q(x)=x$: $\int_0^1 x\,dx = \frac{1}{2}$.`,
          ],
          [
            String.raw`$M_{m\times n}(\mathbb{R})$ (Frobenius)`,
            String.raw`$\langle A, B \rangle = \sum_{i=1}^m \sum_{j=1}^n a_{ij} b_{ij} = \text{iz}(B^T A)$`,
            String.raw`$\begin{bmatrix}1 & 0\\2 & -1\end{bmatrix}$ ve $\begin{bmatrix}3 & 4\\1 & 2\end{bmatrix}$: $3+0+2-2 = 3$.`,
          ],
        ],
        caption: String.raw`Tüm ağırlıklar $w_i = 1$ alındığında ağırlıklı Öklid çarpımı standart nokta çarpıma indirgenir. $C[a, b]$ uzayında süreklilik şartı pozitif tanımlılık için kritiktir: sürekli ve negatif olmayan bir fonksiyonun $[a, b]$ üzerindeki integrali $0$ ise fonksiyon o aralıkta her noktada $0$ olmak zorundadır.`,
      },
      {
        type: 'heading',
        text: 'Frobenius iç çarpımındaki iz gösterimi nereden gelir?',
      },
      {
        type: 'paragraph',
        text: String.raw`İki $m \times n$ matrisi uzun birer vektör gibi düzleştirip nokta çarpım aldığımızda $\sum_{i=1}^m \sum_{j=1}^n a_{ij} b_{ij}$ toplamını elde ederiz. Bu toplamın neden $\text{iz}(B^T A)$ ifadesine eşit olduğunu görmek için $B^T A$ çarpımının esas köşegen elemanlarına bakmak yeterlidir: $B^T$ matrisinin $j$. satırı, $B$ matrisinin $j$. sütunudur; $A$ matrisinin $j$. sütunuyla çarpıldığında tam olarak $j$. sütun boyunca karşılıklı çarpımların toplamı çıkar.`,
      },
      {
        type: 'formula',
        latex: String.raw`(B^T A)_{jj} = \sum_{i=1}^{m} (B^T)_{ji}\, a_{ij} = \sum_{i=1}^{m} b_{ij}\, a_{ij} \quad \Longrightarrow \quad \text{iz}(B^T A) = \sum_{j=1}^{n} (B^T A)_{jj} = \sum_{j=1}^{n} \sum_{i=1}^{m} a_{ij} b_{ij}`,
        caption: String.raw`Esas köşegendeki her terim bir sütunun katkısını toplar; iz bu sütun katkılarını birleştirince bütün elemanların karşılıklı çarpım toplamını verir. Simetri de hemen görünür: $\text{iz}(A^T B) = \text{iz}((A^T B)^T) = \text{iz}(B^T A)$.`,
      },
      {
        type: 'heading',
        text: 'İç çarpım olmayan ifadeler ve karşı örnekler',
      },
      {
        type: 'paragraph',
        text: String.raw`Bir formülün iç çarpım olduğunu kanıtlamak için dört aksiyomu genel harflerle ($\mathbf{x}, \mathbf{y}, \mathbf{z}$ ve $c$) göstermek şarttır; birkaç sayı çiftinde çalışması ispat sayılmaz. Buna karşılık bir formülün iç çarpım olmadığını göstermek için aksiyomlardan yalnızca birini bozan tek bir somut karşı örnek yeterlidir.`,
      },
      {
        type: 'table',
        headers: [String.raw`Aday Formül ($\mathbb{R}^2$ üzerinde)`, 'Bozulan Aksiyom', 'Tek Satırlık Karşı Örnek'],
        rows: [
          [
            String.raw`$x_1 y_1 - 3x_2 y_2$`,
            String.raw`Pozitiflik ($\langle \mathbf{x}, \mathbf{x} \rangle \ge 0$)`,
            String.raw`$\mathbf{x} = (0, 1) \implies \langle \mathbf{x}, \mathbf{x} \rangle = -3 < 0$.`,
          ],
          [
            String.raw`$x_1 y_1$ (eksik değişken)`,
            String.raw`Kesin pozitiflik ($\langle \mathbf{x}, \mathbf{x} \rangle = 0 \implies \mathbf{x} = \mathbf{0}$)`,
            String.raw`$\mathbf{x} = (0, 1) \ne \mathbf{0}$ iken $\langle \mathbf{x}, \mathbf{x} \rangle = 0$.`,
          ],
          [
            String.raw`$x_1 y_1 + 2x_1 y_2 + x_2 y_2$`,
            String.raw`Simetri ($\langle \mathbf{x}, \mathbf{y} \rangle = \langle \mathbf{y}, \mathbf{x} \rangle$)`,
            String.raw`$\langle (1,0), (0,1) \rangle = 2$, ama $\langle (0,1), (1,0) \rangle = 0$.`,
          ],
          [
            String.raw`$x_1 y_1 + x_2 y_2 + 1$`,
            'Pozitif tanımlılık ve homojenlik',
            String.raw`$\langle (0,0), (0,0) \rangle = 1 \ne 0$.`,
          ],
          [
            String.raw`$x_1^2 y_1 + x_2^2 y_2$`,
            'Homojenlik (ve simetri, pozitiflik)',
            String.raw`$c = 2$, $\mathbf{x} = \mathbf{y} = (1,0)$: $\langle 2\mathbf{x}, \mathbf{y} \rangle = 4 \ne 2\langle \mathbf{x}, \mathbf{y} \rangle = 2$.`,
          ],
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Sık Düşülen Tuzak: Pozitiflik Tutsa Bile Simetri Bozulabilir',
        body: [
          String.raw`$\langle (x_1, x_2), (y_1, y_2) \rangle = x_1 y_1 + x_1 y_2 + x_2 y_2$ gibi bir formülde $\langle \mathbf{x}, \mathbf{x} \rangle = x_1^2 + x_1 x_2 + x_2^2 = \left(x_1 + \frac{x_2}{2}\right)^2 + \frac{3}{4}x_2^2 \ge 0$ olduğundan 4. aksiyom tamamen sağlanır. Ancak $x_1 y_2$ teriminin simetrik eşi $x_2 y_1$ olmadığı için simetri aksiyomu bozulur. Yalnızca 4. aksiyoma bakıp karar vermek bu yüzden hatalıdır.`,
        ],
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Aksiyom Kontrol Sırası',
        body: [
          String.raw`Bir aday formülü incelerken önce en hızlı elenen durumlara bakın: sabit terim varsa $\langle \mathbf{0}, \mathbf{0} \rangle$ değerini hesaplayın; negatif katsayı veya eksik değişken varsa uygun bir eksen vektöründe pozitif tanımlılığı deneyin; çapraz terim varsa ($x_1 y_2$ gibi) katsayılarının simetrik olup olmadığına bakın; kare veya küp görüyorsanız $c = 2$ ile homojenliği sınayın. Hiçbiri bozulmuyorsa dört aksiyomu genel vektörlerle sırayla kanıtlayın.`,
        ],
      },
      {
        type: 'paragraph',
        text: String.raw`Bir uzayda iç çarpım tanımını sabitlediğimiz anda, bir sonraki bölümde göreceğimiz uzunluk (norm), uzaklık ve açı kavramlarının tamamı ek bir varsayıma gerek kalmadan bu işlemden doğar.`,
      },
    ],
    workedExamples: [
      {
        id: 'ch5-t1-ex-01',
        title: 'Polinom Uzayında İntegral İç Çarpımı',
        problem: String.raw`$P_2(\mathbb{R})$ uzayında $\langle p, q \rangle = \int_0^1 p(x)q(x)\,dx$ iç çarpımına göre $p(x) = x^2 + 1$ ve $q(x) = 3x - 2$ polinomlarının iç çarpımını bulunuz.`,
        steps: [
          String.raw`Polinomları dağılma özelliğiyle çarparız: $p(x)q(x) = (x^2 + 1)(3x - 2) = 3x^3 - 2x^2 + 3x - 2$.`,
          String.raw`İntegrali terim terim alırız: $\int_0^1 (3x^3 - 2x^2 + 3x - 2)\,dx = \left[\frac{3}{4}x^4 - \frac{2}{3}x^3 + \frac{3}{2}x^2 - 2x\right]_0^1$.`,
          String.raw`Üst ve alt sınırları yerine koyarız: $\left(\frac{3}{4} - \frac{2}{3} + \frac{3}{2} - 2\right) - 0$.`,
          String.raw`Ortak payda $12$’de birleştiririz: $\frac{9 - 8 + 18 - 24}{12} = -\frac{5}{12}$.`,
        ],
        finalAnswer: String.raw`$\langle p, q \rangle = -\frac{5}{12}$.`,
      },
      {
        id: 'ch5-t1-ex-02',
        title: 'Matris Uzayında Frobenius İç Çarpımı (İki Yöntemle)',
        problem: String.raw`$$A = \begin{bmatrix} 2 & -1 \\ 3 & 0 \end{bmatrix}, \quad B = \begin{bmatrix} 4 & 5 \\ -2 & 7 \end{bmatrix}$$ matrislerinin $M_{2\times 2}(\mathbb{R})$ Frobenius iç çarpımını hem doğrudan eleman toplamıyla hem de $\text{iz}(B^T A)$ formülüyle hesaplayınız.`,
        steps: [
          String.raw`Doğrudan eleman bazlı toplam: $\langle A, B \rangle = a_{11}b_{11} + a_{12}b_{12} + a_{21}b_{21} + a_{22}b_{22} = 2(4) + (-1)(5) + 3(-2) + 0(7) = 8 - 5 - 6 + 0 = -3$.`,
          String.raw`İz yöntemi için önce $B^T$ matrisini yazarız: $B^T = \begin{bmatrix} 4 & -2 \\ 5 & 7 \end{bmatrix}$.`,
          String.raw`Çarpımın esas köşegen elemanlarını buluruz: $(B^T A)_{11} = 4(2) + (-2)(3) = 8 - 6 = 2$ ve $(B^T A)_{22} = 5(-1) + 7(0) = -5$ (tam çarpım $B^T A = \begin{bmatrix} 2 & -4 \\ 31 & -5 \end{bmatrix}$ olur).`,
          String.raw`İz değerini toplarız: $\text{iz}(B^T A) = 2 + (-5) = -3$; iki yöntem aynı sonucu verir.`,
        ],
        finalAnswer: String.raw`$\langle A, B \rangle = \text{iz}(B^T A) = -3$.`,
      },
      {
        id: 'ch5-t1-ex-03',
        title: 'Ağırlıklı İç Çarpımın 4 Aksiyomla İspatı ve Sayısal Uygulama',
        problem: String.raw`$\mathbb{R}^2$ üzerinde $\langle \mathbf{x}, \mathbf{y} \rangle = 3x_1 y_1 + 2x_2 y_2$ ifadesinin bir iç çarpım olduğunu dört aksiyomla gösteriniz ve $\mathbf{u} = (2, -1)$, $\mathbf{v} = (1, 3)$ için $\langle \mathbf{u}, \mathbf{v} \rangle$ değerini standart nokta çarpımla karşılaştırınız.`,
        steps: [
          String.raw`1. Simetri: Her $\mathbf{x}, \mathbf{y} \in \mathbb{R}^2$ için $\langle \mathbf{x}, \mathbf{y} \rangle = 3x_1 y_1 + 2x_2 y_2 = 3y_1 x_1 + 2y_2 x_2 = \langle \mathbf{y}, \mathbf{x} \rangle$.`,
          String.raw`2. Toplamsallık: $\mathbf{z} = (z_1, z_2)$ olmak üzere $\langle \mathbf{x} + \mathbf{y}, \mathbf{z} \rangle = 3(x_1 + y_1)z_1 + 2(x_2 + y_2)z_2 = (3x_1 z_1 + 2x_2 z_2) + (3y_1 z_1 + 2y_2 z_2) = \langle \mathbf{x}, \mathbf{z} \rangle + \langle \mathbf{y}, \mathbf{z} \rangle$.`,
          String.raw`3. Homojenlik: Her $c \in \mathbb{R}$ için $\langle c\mathbf{x}, \mathbf{y} \rangle = 3(cx_1)y_1 + 2(cx_2)y_2 = c(3x_1 y_1 + 2x_2 y_2) = c\langle \mathbf{x}, \mathbf{y} \rangle$; simetriden $\langle \mathbf{x}, c\mathbf{y} \rangle = c\langle \mathbf{x}, \mathbf{y} \rangle$ de sağlanır.`,
          String.raw`4. Pozitif tanımlılık: $\langle \mathbf{x}, \mathbf{x} \rangle = 3x_1^2 + 2x_2^2 \ge 0$. Her iki katsayı pozitif olduğundan $3x_1^2 + 2x_2^2 = 0 \iff x_1^2 = 0$ ve $x_2^2 = 0 \iff \mathbf{x} = (0, 0)$.`,
          String.raw`Sayısal karşılaştırma: Ağırlıklı iç çarpımda $\langle (2, -1), (1, 3) \rangle = 3(2)(1) + 2(-1)(3) = 6 - 6 = 0$ (diktirler). Standart nokta çarpımda ise $2(1) + (-1)(3) = -1 \ne 0$ çıkar; diklik seçilen iç çarpıma bağlıdır.`,
        ],
        finalAnswer: String.raw`Dört aksiyom sağlandığından iç çarpımdır; $\langle \mathbf{u}, \mathbf{v} \rangle = 0$ (standart nokta çarpım $-1$).`,
      },
      {
        id: 'ch5-t1-ex-04',
        title: 'Sürekli Fonksiyon Uzayında İntegral İç Çarpımı',
        problem: String.raw`$C[0, \pi]$ uzayında $\langle f, g \rangle = \int_0^\pi f(x)g(x)\,dx$ iç çarpımı için $\langle \sin x, \cos x \rangle$ ve $\langle \sin x, \sin x \rangle$ değerlerini hesaplayınız.`,
        steps: [
          String.raw`Yarım açı özdeşliği $\sin x \cos x = \frac{1}{2}\sin(2x)$ yardımıyla ilk integrali yazarız: $\langle \sin x, \cos x \rangle = \frac{1}{2}\int_0^\pi \sin(2x)\,dx = \frac{1}{2}\left[-\frac{\cos(2x)}{2}\right]_0^\pi$.`,
          String.raw`Sınırları yerine koyarız: $-\frac{1}{4}(\cos 2\pi - \cos 0) = -\frac{1}{4}(1 - 1) = 0$.`,
          String.raw`İkinci integralde $\sin^2 x = \frac{1 - \cos(2x)}{2}$ özdeşliğini kullanırız: $\langle \sin x, \sin x \rangle = \int_0^\pi \frac{1 - \cos(2x)}{2}\,dx = \left[\frac{x}{2} - \frac{\sin(2x)}{4}\right]_0^\pi$.`,
          String.raw`$\sin 2\pi = \sin 0 = 0$ olduğundan sonuç $\frac{\pi}{2} - 0 = \frac{\pi}{2} > 0$ bulunur.`,
        ],
        finalAnswer: String.raw`$\langle \sin x, \cos x \rangle = 0$ ve $\langle \sin x, \sin x \rangle = \frac{\pi}{2}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch5-t1-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$\mathbb{R}^2$ üzerinde $\langle (x_1, x_2), (y_1, y_2) \rangle = x_1 y_1 - 2 x_2 y_2$ biçiminde tanımlanan ifade bir iç çarpım mıdır?`,
        hint: String.raw`Pozitif tanımlılık aksiyomunu ($\langle \mathbf{x}, \mathbf{x} \rangle \ge 0$) ikinci bileşeni izole eden bir vektörle test ediniz.`,
        steps: [
          String.raw`Olumsuz yanıt için tek bir aksiyomu bozan bir karşı örnek yeterlidir. $\mathbf{x} = (0, 1)$ seçelim.`,
          String.raw`Verilen kuralda yerine koyarız: $\langle (0, 1), (0, 1) \rangle = 0 \cdot 0 - 2(1 \cdot 1) = -2 < 0$.`,
          String.raw`Pozitif tanımlılık aksiyomu bozulduğundan ifade iç çarpım değildir.`,
        ],
        answer: String.raw`Hayır, iç çarpım değildir ($\langle (0,1), (0,1) \rangle = -2 < 0$).`,
      },
      {
        id: 'ch5-t1-try-02',
        difficulty: 'Orta',
        prompt: String.raw`$\mathbb{R}^2$ üzerinde $\langle (x_1, x_2), (y_1, y_2) \rangle = x_1 y_1 + x_1 y_2 + x_2 y_2$ ifadesinin iç çarpım olup olmadığını belirleyiniz.`,
        hint: String.raw`Yalnızca pozitifliğe bakmakla yetinmeyip $\langle (1, 0), (0, 1) \rangle$ ile $\langle (0, 1), (1, 0) \rangle$ değerlerini karşılaştırınız.`,
        steps: [
          String.raw`$\mathbf{x} = (1, 0)$ ve $\mathbf{y} = (0, 1)$ için $\langle \mathbf{x}, \mathbf{y} \rangle = 1(0) + 1(1) + 0(1) = 1$.`,
          String.raw`Sırayı değiştirerek hesaplayalım: $\langle \mathbf{y}, \mathbf{x} \rangle = 0(1) + 0(0) + 1(0) = 0$.`,
          String.raw`$1 \ne 0$ olduğundan simetri aksiyomu bozulur (pozitiflik $x_1^2 + x_1 x_2 + x_2^2 \ge 0$ sağlansa bile).`,
        ],
        answer: String.raw`Hayır, simetri aksiyomu bozulur ($\langle (1,0), (0,1) \rangle = 1 \ne 0 = \langle (0,1), (1,0) \rangle$).`,
      },
      {
        id: 'ch5-t1-try-03',
        difficulty: 'Orta',
        prompt: String.raw`$P_2(\mathbb{R})$ üzerinde $\langle p, q \rangle = \int_{-1}^1 p(x)q(x)\,dx$ iç çarpımına göre $p(x) = 1 + x$ ve $q(x) = x^2 - 1$ polinomlarının iç çarpımını bulunuz.`,
        hint: String.raw`Çarpımı açtıktan sonra $[-1, 1]$ simetrik aralığında tek kuvvetli terimlerin integralinin $0$ olduğunu kullanabilirsiniz.`,
        steps: [
          String.raw`Çarpımı açarız: $(1 + x)(x^2 - 1) = x^3 + x^2 - x - 1$.`,
          String.raw`Simetrik $[-1, 1]$ aralığında $x^3$ ve $-x$ tek fonksiyon olduğundan integralleri $0$ olur.`,
          String.raw`Çift terimler kalır: $\int_{-1}^1 (x^2 - 1)\,dx = 2\int_0^1 (x^2 - 1)\,dx = 2\left[\frac{x^3}{3} - x\right]_0^1 = 2\left(\frac{1}{3} - 1\right) = 2\left(-\frac{2}{3}\right) = -\frac{4}{3}$.`,
        ],
        answer: String.raw`$\langle p, q \rangle = -\frac{4}{3}$.`,
      },
      {
        id: 'ch5-t1-try-04',
        difficulty: 'İleri',
        prompt: String.raw`$\mathbb{R}^2$ üzerinde $\langle \mathbf{x}, \mathbf{y} \rangle = (k - 2)x_1 y_1 + (5 - k)x_2 y_2$ ifadesinin bir iç çarpım tanımlaması için $k$ reel sayısı hangi aralıkta olmalıdır?`,
        hint: String.raw`Ağırlıklı Öklid iç çarpımında her ağırlık kesin pozitif ($w_i > 0$) olmalıdır.`,
        steps: [
          String.raw`Simetri, toplamsallık ve homojenlik her $k \in \mathbb{R}$ için sağlanır; belirleyici koşul pozitif tanımlılıktır.`,
          String.raw`Her $(x_1, x_2) \ne (0, 0)$ için $(k - 2)x_1^2 + (5 - k)x_2^2 > 0$ olması gerekir. $\mathbf{x} = (1, 0)$ seçimi $k - 2 > 0 \implies k > 2$ şartını verir.`,
          String.raw`$\mathbf{x} = (0, 1)$ seçimi $5 - k > 0 \implies k < 5$ şartını verir.`,
          String.raw`Tersine $2 < k < 5$ iken iki katsayı da pozitif olduğundan toplam kesin pozitiftir. Aralık $k \in (2, 5)$ olur.`,
        ],
        answer: String.raw`$2 < k < 5$ (yani $k \in (2, 5)$).`,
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
        type: 'heading',
        text: 'İç çarpım seçildiğinde geometri kendiliğinden oluşur',
      },
      {
        type: 'paragraph',
        text: String.raw`Bir vektör uzayına iç çarpım eklediğimizde uzunluk, uzaklık ve açı için ayrıca formül varsaymamıza gerek kalmaz; her biri doğrudan $\langle \cdot, \cdot \rangle$ işleminden türetilir. Tek kritik nokta şudur: aynı vektör uzayında farklı bir iç çarpım seçerseniz, aynı vektörün normu ve aynı iki vektör arasındaki açı da değişir.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Norm, Uzaklık ve Vektörler Arası Açı',
        body: [
          String.raw`Bir $(V, \langle \cdot, \cdot \rangle)$ iç çarpım uzayında her $\mathbf{u}, \mathbf{v} \in V$ için üç temel geometrik büyüklük şöyle tanımlanır:`,
        ],
        latex: String.raw`\begin{aligned}
\text{Norm (uzunluk):} &\quad \|\mathbf{u}\| = \sqrt{\langle \mathbf{u}, \mathbf{u} \rangle} \\
\text{Uzaklık:} &\quad d(\mathbf{u}, \mathbf{v}) = \|\mathbf{u} - \mathbf{v}\| \\
\text{Açı } (\theta \in [0, \pi]): &\quad \cos\theta = \frac{\langle \mathbf{u}, \mathbf{v} \rangle}{\|\mathbf{u}\|\,\|\mathbf{v}\|} \qquad (\mathbf{u}, \mathbf{v} \ne \mathbf{0})
\end{aligned}`,
      },
      {
        type: 'diagram',
        diagramId: 'inner-product-angle',
        caption: String.raw`İki sıfırdan farklı vektör arasındaki açı $\theta$, iç çarpımın uzunluklar çarpımına oranıyla belirlenir; $\langle \mathbf{u}, \mathbf{v} \rangle = 0$ olduğunda $\theta = 90^\circ$ dikliği doğar.`,
      },
      {
        type: 'heading',
        text: 'Cauchy-Schwarz eşitsizliğinin diskriminanttan türetilişi',
      },
      {
        type: 'paragraph',
        text: String.raw`Polinomlar ya da matrisler gibi soyut uzaylarda $\frac{\langle \mathbf{u}, \mathbf{v} \rangle}{\|\mathbf{u}\|\,\|\mathbf{v}\|}$ oranının gerçekten $[-1, 1]$ aralığında kaldığını nereden biliyoruz? Bunun cevabı, tek değişkenli bir ikinci derece ifadenin diskriminantından gelir. Eğer $\mathbf{v} = \mathbf{0}$ ise eşitsizliğin iki tarafı da $0$ olduğundan $0 \le 0$ doğrudan sağlanır. Şimdi $\mathbf{v} \ne \mathbf{0}$ varsayıp her $t \in \mathbb{R}$ için pozitif tanımlılıktan $\|\mathbf{u} + t\mathbf{v}\|^2 \ge 0$ yazalım.`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
f(t) &= \|\mathbf{u} + t\mathbf{v}\|^2 = \langle \mathbf{u} + t\mathbf{v}, \mathbf{u} + t\mathbf{v} \rangle = \underbrace{\|\mathbf{v}\|^2}_{a > 0}\,t^2 + \underbrace{2\langle \mathbf{u}, \mathbf{v} \rangle}_{b}\,t + \underbrace{\|\mathbf{u}\|^2}_{c} \ge 0 \quad (\forall\, t \in \mathbb{R}) \\
\Delta &= b^2 - 4ac \le 0 \;\Longrightarrow\; 4\langle \mathbf{u}, \mathbf{v} \rangle^2 - 4\|\mathbf{u}\|^2\|\mathbf{v}\|^2 \le 0 \;\Longrightarrow\; |\langle \mathbf{u}, \mathbf{v} \rangle| \le \|\mathbf{u}\|\,\|\mathbf{v}\|
\end{aligned}`,
        caption: String.raw`Baş katsayı $a = \|\mathbf{v}\|^2 > 0$ olan bir parabolün daima $t$ ekseninin üzerinde veya ona teğet kalabilmesi için en fazla bir reel kökü olabilir; bu da tam olarak $\Delta \le 0$ şartıdır. Eşitlik $\Delta = 0$ durumunda sağlanır: o tek kök $t_0 = -\frac{\langle \mathbf{u}, \mathbf{v} \rangle}{\|\mathbf{v}\|^2}$ için $\|\mathbf{u} + t_0\mathbf{v}\|^2 = 0$, yani $\mathbf{u} = -t_0\mathbf{v}$ olur.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Cauchy-Schwarz Eşitsizliği ve Eşitlik Koşulu',
        body: [
          String.raw`Her iç çarpım uzayında herhangi iki $\mathbf{u}, \mathbf{v}$ vektörü için $|\langle \mathbf{u}, \mathbf{v} \rangle| \le \|\mathbf{u}\|\,\|\mathbf{v}\|$ eşitsizliği geçerlidir. Eşitlik yalnızca $\mathbf{u}$ ve $\mathbf{v}$ lineer bağımlı (biri diğerinin skaler katı) olduğunda sağlanır.`,
          String.raw`Sıfırdan farklı $\mathbf{u}, \mathbf{v}$ için iki tarafı $\|\mathbf{u}\|\,\|\mathbf{v}\|$ çarpımına bölersek $-1 \le \frac{\langle \mathbf{u}, \mathbf{v} \rangle}{\|\mathbf{u}\|\,\|\mathbf{v}\|} \le 1$ elde edilir; bu nedenle soyut uzaylarda bile $\theta = \arccos\left(\frac{\langle \mathbf{u}, \mathbf{v} \rangle}{\|\mathbf{u}\|\,\|\mathbf{v}\|}\right)$ açısı iyi tanımlıdır.`,
        ],
      },
      {
        type: 'heading',
        text: 'Üçgen eşitsizliğinin Cauchy-Schwarz ile ispatı',
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\|\mathbf{u} + \mathbf{v}\|^2 &= \langle \mathbf{u} + \mathbf{v}, \mathbf{u} + \mathbf{v} \rangle = \|\mathbf{u}\|^2 + 2\langle \mathbf{u}, \mathbf{v} \rangle + \|\mathbf{v}\|^2 \\
&\le \|\mathbf{u}\|^2 + 2|\langle \mathbf{u}, \mathbf{v} \rangle| + \|\mathbf{v}\|^2 \le \|\mathbf{u}\|^2 + 2\|\mathbf{u}\|\,\|\mathbf{v}\| + \|\mathbf{v}\|^2 = \big(\|\mathbf{u}\| + \|\mathbf{v}\|\big)^2
\end{aligned}`,
        caption: String.raw`İki taraf da negatif olmadığından karekök aldığımızda üçgen eşitsizliği çıkar: $\|\mathbf{u} + \mathbf{v}\| \le \|\mathbf{u}\| + \|\mathbf{v}\|$.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Norm ve Uzaklık (Metrik) Özellikleri',
        body: [
          String.raw`1. Norm özellikleri: $\|\mathbf{u}\| \ge 0$ ve $\|\mathbf{u}\| = 0 \iff \mathbf{u} = \mathbf{0}$; her $c \in \mathbb{R}$ için $\|c\mathbf{u}\| = |c|\,\|\mathbf{u}\|$; üçgen eşitsizliği $\|\mathbf{u} + \mathbf{v}\| \le \|\mathbf{u}\| + \|\mathbf{v}\|$.`,
          String.raw`2. Uzaklık özellikleri: $d(\mathbf{u}, \mathbf{v}) \ge 0$ ve $d(\mathbf{u}, \mathbf{v}) = 0 \iff \mathbf{u} = \mathbf{v}$; simetri $d(\mathbf{u}, \mathbf{v}) = d(\mathbf{v}, \mathbf{u})$; üçgen eşitsizliği $d(\mathbf{u}, \mathbf{v}) \le d(\mathbf{u}, \mathbf{w}) + d(\mathbf{w}, \mathbf{v})$. Son eşitsizlik, norm üçgen eşitsizliğinde $\mathbf{u} - \mathbf{w}$ ve $\mathbf{w} - \mathbf{v}$ vektörlerinin toplamını yazarak doğrudan görülür.`,
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Sık Yapılan Hatalar ve Normalleştirme',
        body: [
          String.raw`Sıfırdan farklı bir $\mathbf{x}$ vektörüyle aynı yönlü birim vektörü elde etmek için $\mathbf{u} = \frac{\mathbf{x}}{\|\mathbf{x}\|}$ alınır; bu durumda $\|\mathbf{u}\| = \frac{1}{\|\mathbf{x}\|}\|\mathbf{x}\| = 1$ olur. Hesap yaparken üç hataya dikkat edin: $\|c\mathbf{u}\|$ ifadesinde mutlak değeri unutmak ($\|{-2}\mathbf{u}\| = 2\|\mathbf{u}\|$), uzaklıkta $\mathbf{u} - \mathbf{v}$ yerine $\mathbf{u} + \mathbf{v}$ almak ve $\langle \mathbf{u}, \mathbf{u} \rangle$ değerinin norm değil normun karesi olduğunu karıştırmak. Ayrıca hesapladığınız $\cos\theta$ değeri $[-1, 1]$ dışına çıkıyorsa arada kesinlikle işlem hatası vardır.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch5-t2-ex-01',
        title: 'ℝ³’te İki Vektör Arasındaki Uzaklık ve Açı',
        problem: String.raw`$\mathbb{R}^3$’te standart iç çarpımla $\mathbf{u} = (1, 1, 0)$ ve $\mathbf{v} = (1, 0, 1)$ vektörleri arasındaki uzaklığı ve $\theta$ açısını bulunuz.`,
        steps: [
          String.raw`Fark vektörünü buluruz: $\mathbf{u} - \mathbf{v} = (1 - 1,\; 1 - 0,\; 0 - 1) = (0, 1, -1)$.`,
          String.raw`Uzaklık: $d(\mathbf{u}, \mathbf{v}) = \|\mathbf{u} - \mathbf{v}\| = \sqrt{0^2 + 1^2 + (-1)^2} = \sqrt{2}$.`,
          String.raw`İç çarpım: $\langle \mathbf{u}, \mathbf{v} \rangle = 1(1) + 1(0) + 0(1) = 1$.`,
          String.raw`Normlar: $\|\mathbf{u}\| = \sqrt{1^2 + 1^2 + 0^2} = \sqrt{2}$ ve $\|\mathbf{v}\| = \sqrt{1^2 + 0^2 + 1^2} = \sqrt{2}$.`,
          String.raw`Açı formülü: $\cos\theta = \frac{\langle \mathbf{u}, \mathbf{v} \rangle}{\|\mathbf{u}\|\,\|\mathbf{v}\|} = \frac{1}{\sqrt{2}\cdot\sqrt{2}} = \frac{1}{2} \implies \theta = 60^\circ = \frac{\pi}{3}$.`,
        ],
        finalAnswer: String.raw`$d(\mathbf{u}, \mathbf{v}) = \sqrt{2}$, $\theta = 60^\circ$ ($\pi/3$).`,
      },
      {
        id: 'ch5-t2-ex-02',
        title: 'Polinom Uzayında Cauchy-Schwarz Kontrolü ve Açı',
        problem: String.raw`$P_1(\mathbb{R})$ uzayında $\langle p, q \rangle = \int_0^1 p(x)q(x)\,dx$ iç çarpımı için $p(x) = 1$ ve $q(x) = x$ polinomlarında Cauchy-Schwarz eşitsizliğini doğrulayınız ve aralarındaki açıyı bulunuz.`,
        steps: [
          String.raw`İç çarpımı hesaplarız: $\langle p, q \rangle = \int_0^1 1 \cdot x\,dx = \left[\frac{x^2}{2}\right]_0^1 = \frac{1}{2}$.`,
          String.raw`Normları hesaplarız: $\|p\| = \sqrt{\int_0^1 1^2\,dx} = \sqrt{1} = 1$ ve $\|q\| = \sqrt{\int_0^1 x^2\,dx} = \sqrt{\left[\frac{x^3}{3}\right]_0^1} = \frac{1}{\sqrt{3}}$.`,
          String.raw`Cauchy-Schwarz kontrolü: $|\langle p, q \rangle| = \frac{1}{2}$ ve $\|p\|\,\|q\| = \frac{1}{\sqrt{3}}$. Karelerini karşılaştırırsak $\frac{1}{4} < \frac{1}{3}$ olduğundan $\frac{1}{2} < \frac{1}{\sqrt{3}}$ kesin eşitsizliği sağlanır (iki polinom lineer bağımsızdır).`,
          String.raw`Açı: $\cos\theta = \frac{1/2}{1 \cdot (1/\sqrt{3})} = \frac{\sqrt{3}}{2} \implies \theta = 30^\circ = \frac{\pi}{6}$.`,
        ],
        finalAnswer: String.raw`$\frac{1}{2} < \frac{1}{\sqrt{3}}$ sağlanır; $\theta = 30^\circ$ ($\pi/6$).`,
      },
    ],
    tryIt: [
      {
        id: 'ch5-t2-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$M_{2\times 2}(\mathbb{R})$ uzayında standart Frobenius iç çarpımıyla $K = \begin{bmatrix} 1 & -2 \\ 2 & 4 \end{bmatrix}$ matrisinin normunu ($\|K\|$) bulunuz.`,
        steps: [
          String.raw`Frobenius normu, tüm elemanların kareleri toplamının kareköküdür: $\|K\| = \sqrt{\langle K, K \rangle} = \sqrt{k_{11}^2 + k_{12}^2 + k_{21}^2 + k_{22}^2}$.`,
          String.raw`Değerleri yerine koyarız: $\|K\| = \sqrt{1^2 + (-2)^2 + 2^2 + 4^2} = \sqrt{1 + 4 + 4 + 16} = \sqrt{25} = 5$.`,
        ],
        answer: String.raw`$\|K\| = 5$.`,
      },
      {
        id: 'ch5-t2-try-02',
        difficulty: 'Temel',
        prompt: String.raw`$\mathbb{R}^3$’te standart iç çarpımla $\mathbf{w} = (2, 3, -6)$ vektörünü normalleştirerek aynı yönlü birim vektörü bulunuz.`,
        steps: [
          String.raw`Normu hesaplarız: $\|\mathbf{w}\| = \sqrt{2^2 + 3^2 + (-6)^2} = \sqrt{4 + 9 + 36} = \sqrt{49} = 7$.`,
          String.raw`Vektörü normuna böleriz: $\mathbf{u} = \frac{\mathbf{w}}{\|\mathbf{w}\|} = \left(\frac{2}{7}, \frac{3}{7}, -\frac{6}{7}\right)$.`,
          String.raw`Kontrol: $\|\mathbf{u}\| = \sqrt{\frac{4 + 9 + 36}{49}} = 1$.`,
        ],
        answer: String.raw`$\mathbf{u} = \left(\frac{2}{7}, \frac{3}{7}, -\frac{6}{7}\right)$.`,
      },
      {
        id: 'ch5-t2-try-03',
        difficulty: 'Orta',
        prompt: String.raw`$a, b \in \mathbb{R}$ sayıları $a^2 + b^2 = 13$ koşulunu sağladığına göre Cauchy-Schwarz eşitsizliğini kullanarak $2a + 3b$ ifadesinin alabileceği en büyük ve en küçük değerleri bulunuz.`,
        hint: String.raw`$\mathbf{u} = (2, 3)$ ve $\mathbf{v} = (a, b)$ vektörlerinin standart nokta çarpımına Cauchy-Schwarz uygulayınız.`,
        steps: [
          String.raw`$\mathbf{u} = (2, 3)$ ve $\mathbf{v} = (a, b)$ alırsak $2a + 3b = \langle \mathbf{u}, \mathbf{v} \rangle$ olur.`,
          String.raw`Cauchy-Schwarz gereği $|2a + 3b| \le \|\mathbf{u}\|\,\|\mathbf{v}\| = \sqrt{2^2 + 3^2}\cdot\sqrt{a^2 + b^2} = \sqrt{13}\cdot\sqrt{13} = 13$.`,
          String.raw`Dolayısıyla $-13 \le 2a + 3b \le 13$. Eşitlik $\mathbf{v} = \pm \mathbf{u}$ için sağlanır: $(a, b) = (2, 3)$ değerinde en büyük $13$, $(a, b) = (-2, -3)$ değerinde en küçük $-13$ elde edilir.`,
        ],
        answer: String.raw`En büyük değer $13$, en küçük değer $-13$.`,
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
        type: 'heading',
        text: 'Dik bazlar neden denklem sistemini ortadan kaldırır?',
      },
      {
        type: 'paragraph',
        text: String.raw`Sıradan bir bazda verilen bir $\mathbf{v}$ vektörünün koordinatlarını bulmak için lineer denklem sistemi kurup indirgeme yapmamız gerekir. Baz vektörleri birbirine dik olduğunda ise bu sistem tamamen dağılır: her katsayı, diğer baz vektörlerine hiç bulaşmadan tek bir iç çarpımla bağımsız olarak okunur. Üstelik genel Pisagor teoremi ve otomatik lineer bağımsızlık da aynı yapıdan çıkar.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Ortogonal ve Ortonormal Kümeler',
        body: [
          String.raw`Bir $(V, \langle \cdot, \cdot \rangle)$ iç çarpım uzayında $\langle \mathbf{u}, \mathbf{v} \rangle = 0$ ise $\mathbf{u}$ ve $\mathbf{v}$ vektörlerine ortogonal (dik) denir ($\mathbf{u} \perp \mathbf{v}$).`,
          String.raw`Bir $S$ kümesindeki her farklı çift birbirine dikse $S$ ortogonal bir kümedir. Ayrıca her vektörün normu $1$ ise ($\|\mathbf{u}_i\| = 1$) $S$ ortonormal bir kümedir. Diklik kavramı kullanılan iç çarpıma bağlıdır: bir iç çarpımda dik olan iki vektör başka bir iç çarpımda dik olmayabilir.`,
        ],
      },
      {
        type: 'heading',
        text: 'Pisagor teoremi ve neden her iç çarpım uzayında geçerlidir',
      },
      {
        type: 'formula',
        latex: String.raw`\mathbf{u} \perp \mathbf{v} \;\Longrightarrow\; \|\mathbf{u} + \mathbf{v}\|^2 = \langle \mathbf{u} + \mathbf{v}, \mathbf{u} + \mathbf{v} \rangle = \|\mathbf{u}\|^2 + \underbrace{2\langle \mathbf{u}, \mathbf{v} \rangle}_{=\,0} + \|\mathbf{v}\|^2 = \|\mathbf{u}\|^2 + \|\mathbf{v}\|^2`,
        caption: String.raw`Çapraz terim kaybolduğunda Pisagor bağıntısı $\mathbb{R}^2$’deki dik üçgenden polinomlara ve matris uzaylarına kadar her iç çarpım uzayında geçerli olur. Tersi de doğrudur: $\|\mathbf{u} + \mathbf{v}\|^2 = \|\mathbf{u}\|^2 + \|\mathbf{v}\|^2$ ise $2\langle \mathbf{u}, \mathbf{v} \rangle = 0$, yani $\mathbf{u} \perp \mathbf{v}$ elde edilir.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Sıfırdan Farklı Ortogonal Kümelerin Lineer Bağımsızlığı (İspatlı)',
        body: [
          String.raw`Teorem: Bir iç çarpım uzayında sıfırdan farklı vektörlerden oluşan her ortogonal küme $S = \{\mathbf{u}_1, \dots, \mathbf{u}_k\}$ lineer bağımsızdır.`,
          String.raw`İspat: $c_1\mathbf{u}_1 + c_2\mathbf{u}_2 + \cdots + c_k\mathbf{u}_k = \mathbf{0}$ olduğunu varsayalım. Herhangi bir $i \in \{1, \dots, k\}$ indisi seçip eşitliğin iki tarafının $\mathbf{u}_i$ ile iç çarpımını alalım: $\sum_{j=1}^k c_j \langle \mathbf{u}_j, \mathbf{u}_i \rangle = \langle \mathbf{0}, \mathbf{u}_i \rangle = 0$.`,
          String.raw`Küme ortogonal olduğundan $j \ne i$ olan bütün terimler sıfırlanır ve geriye yalnızca $c_i \langle \mathbf{u}_i, \mathbf{u}_i \rangle = c_i \|\mathbf{u}_i\|^2 = 0$ kalır. Her $\mathbf{u}_i \ne \mathbf{0}$ olduğundan pozitif tanımlılık $\|\mathbf{u}_i\|^2 > 0$ garantisini verir; iki tarafı $\|\mathbf{u}_i\|^2$’ye bölersek $c_i = 0$ bulunur. Bu her $i$ için geçerli olduğundan $c_1 = \cdots = c_k = 0$ olur ve $S$ lineer bağımsızdır.`,
        ],
      },
      {
        type: 'heading',
        text: 'Koordinat bulma formülünün türetilişi',
      },
      {
        type: 'formula',
        latex: String.raw`\mathbf{v} = \sum_{j=1}^{n} c_j \mathbf{u}_j \;\Longrightarrow\; \langle \mathbf{v}, \mathbf{u}_i \rangle = \sum_{j=1}^{n} c_j \langle \mathbf{u}_j, \mathbf{u}_i \rangle = c_i \|\mathbf{u}_i\|^2 \;\Longrightarrow\; c_i = \frac{\langle \mathbf{v}, \mathbf{u}_i \rangle}{\|\mathbf{u}_i\|^2}`,
        caption: String.raw`Bağımsızlık ispatındaki aynı hamleyi (iki tarafın $\mathbf{u}_i$ ile iç çarpımını alma) $\mathbf{v}$ açılımına uyguladığımızda bütün yabancı katsayılar tek seferde düşer ve $c_i$ yalnız kalır.`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Ortogonal ve Ortonormal Bazda Koordinat Açılımı',
        body: [
          String.raw`$S = \{\mathbf{u}_1, \dots, \mathbf{u}_n\}$ bir iç çarpım uzayı için ortogonal baz ise herhangi bir $\mathbf{v} \in V$ vektörü doğrudan aşağıdaki açılımla yazılır; baz ayrıca ortonormal ise ($\|\mathbf{u}_i\| = 1$) paydalar $1$ olur ve sadeleşir:`,
        ],
        latex: String.raw`\begin{aligned}
\text{Ortogonal baz } (\mathbf{u}_i \perp \mathbf{u}_j,\ \mathbf{u}_i \ne \mathbf{0}): &\quad \mathbf{v} = \sum_{i=1}^{n} \frac{\langle \mathbf{v}, \mathbf{u}_i \rangle}{\|\mathbf{u}_i\|^2}\,\mathbf{u}_i \\
\text{Ortonormal baz } (\|\mathbf{u}_i\| = 1): &\quad \mathbf{v} = \sum_{i=1}^{n} \langle \mathbf{v}, \mathbf{u}_i \rangle\,\mathbf{u}_i
\end{aligned}`,
      },
      {
        type: 'table',
        headers: ['Özellik', 'Ortogonal Baz', 'Ortonormal Baz'],
        rows: [
          ['Çiftler arası diklik', String.raw`$\langle \mathbf{u}_i, \mathbf{u}_j \rangle = 0$ ($i \ne j$)`, String.raw`$\langle \mathbf{u}_i, \mathbf{u}_j \rangle = 0$ ($i \ne j$)`],
          ['Norm şartı', String.raw`Yalnız $\mathbf{u}_i \ne \mathbf{0}$ (uzunluk serbest)`, String.raw`Her $i$ için $\|\mathbf{u}_i\| = 1$`],
          ['$c_i$ koordinat formülü', String.raw`$\dfrac{\langle \mathbf{v}, \mathbf{u}_i \rangle}{\|\mathbf{u}_i\|^2}$`, String.raw`$\langle \mathbf{v}, \mathbf{u}_i \rangle$`],
        ],
      },
      {
        type: 'paragraph',
        text: String.raw`Hızlı bir kontrol yapalım: $\mathbf{u}_1 = (1, 1)$ ve $\mathbf{u}_2 = (1, -1)$ vektörleri $\langle \mathbf{u}_1, \mathbf{u}_2 \rangle = 0$ olduğundan diktir; $\mathbf{u}_1 + \mathbf{u}_2 = (2, 0)$ için Pisagor da $4 = 2 + 2$ biçiminde tutar. Fakat $\|\mathbf{u}_1\|^2 = \|\mathbf{u}_2\|^2 = 2 \ne 1$ olduğundan ortonormal değildirler. Bu bazda $\mathbf{v} = (4, 2)$ için $c_1 = \frac{6}{2} = 3$ ve $c_2 = \frac{2}{2} = 1$ bulunur; gerçekten $3(1, 1) + 1(1, -1) = (4, 2)$ olur.`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Sınavlarda Üç Klasik Tuzak',
        body: [
          String.raw`1. Payda karesi: Ortogonal bazda $c_i$ bulurken $\|\mathbf{u}_i\|$ değerine değil, karekökü olmayan $\|\mathbf{u}_i\|^2 = \langle \mathbf{u}_i, \mathbf{u}_i \rangle$ değerine bölünür.`,
          String.raw`2. Sıfır vektörü şartı: Sıfır vektörü her vektöre diktir ancak $\{\mathbf{0}, \mathbf{v}\}$ lineer bağımlıdır. Bağımsızlık teoreminde sıfırdan farklı olma koşulu vazgeçilmezdir.`,
          String.raw`3. Eksik çift kontrolü: Üç vektörlü bir kümede yalnız $\mathbf{u}_1 \perp \mathbf{u}_2$ ve $\mathbf{u}_2 \perp \mathbf{u}_3$ kontrolü yetmez; $\mathbf{u}_1 \perp \mathbf{u}_3$ çarpımını da doğrulamak gerekir.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch5-t3-ex-01',
        title: 'Ortonormal Bazda Koordinat Bulma',
        problem: String.raw`$S = \left\{\left(\frac{3}{5}, \frac{4}{5}\right),\; \left(-\frac{4}{5}, \frac{3}{5}\right)\right\}$ kümesinin ortonormal olduğunu doğrulayıp $\mathbf{v} = (5, 0)$ vektörünün $S$ bazına göre koordinatlarını bulunuz.`,
        steps: [
          String.raw`Ortonormallik kontrolü: $\langle \mathbf{u}_1, \mathbf{u}_2 \rangle = \frac{3}{5}\left(-\frac{4}{5}\right) + \frac{4}{5}\left(\frac{3}{5}\right) = 0$; ayrıca $\|\mathbf{u}_1\|^2 = \frac{9 + 16}{25} = 1$ ve $\|\mathbf{u}_2\|^2 = \frac{16 + 9}{25} = 1$.`,
          String.raw`Ortonormal bazda payda $1$ olduğundan $c_i = \langle \mathbf{v}, \mathbf{u}_i \rangle$ uygulanır: $c_1 = 5\left(\frac{3}{5}\right) + 0\left(\frac{4}{5}\right) = 3$.`,
          String.raw`İkinci koordinat: $c_2 = 5\left(-\frac{4}{5}\right) + 0\left(\frac{3}{5}\right) = -4$.`,
          String.raw`Sağlama: $3\left(\frac{3}{5}, \frac{4}{5}\right) - 4\left(-\frac{4}{5}, \frac{3}{5}\right) = \left(\frac{9 + 16}{5},\; \frac{12 - 12}{5}\right) = (5, 0)$.`,
        ],
        finalAnswer: String.raw`$[\mathbf{v}]_S = (3, -4)$.`,
      },
      {
        id: 'ch5-t3-ex-02',
        title: 'Ortogonal (Ortonormal Olmayan) Bazda Koordinatlar',
        problem: String.raw`$\mathbb{R}^3$’te $\mathbf{u}_1 = (1, 2, -1)$, $\mathbf{u}_2 = (1, -1, -1)$ ve $\mathbf{u}_3 = (1, 0, 1)$ vektörlerinin bir ortogonal baz oluşturduğunu gösterip $\mathbf{v} = (3, -1, 5)$ vektörünü bu baz cinsinden yazınız.`,
        steps: [
          String.raw`Üç çiftin iç çarpımını kontrol ederiz: $\langle \mathbf{u}_1, \mathbf{u}_2 \rangle = 1 - 2 + 1 = 0$, $\langle \mathbf{u}_1, \mathbf{u}_3 \rangle = 1 + 0 - 1 = 0$, $\langle \mathbf{u}_2, \mathbf{u}_3 \rangle = 1 + 0 - 1 = 0$. Sıfırdan farklı ve ikişerli dik olduklarından lineer bağımsızdırlar; $\dim(\mathbb{R}^3) = 3$ olduğu için ortogonal baz oluştururlar.`,
          String.raw`Karesel normlar: $\|\mathbf{u}_1\|^2 = 1 + 4 + 1 = 6$, $\|\mathbf{u}_2\|^2 = 1 + 1 + 1 = 3$, $\|\mathbf{u}_3\|^2 = 1 + 0 + 1 = 2$.`,
          String.raw`Koordinatlar: $c_1 = \frac{3 - 2 - 5}{6} = -\frac{4}{6} = -\frac{2}{3}$, $c_2 = \frac{3 + 1 - 5}{3} = -\frac{1}{3}$, $c_3 = \frac{3 + 0 + 5}{2} = 4$.`,
          String.raw`Sağlama: $-\frac{2}{3}(1, 2, -1) - \frac{1}{3}(1, -1, -1) + 4(1, 0, 1) = (3, -1, 5)$.`,
        ],
        finalAnswer: String.raw`$\mathbf{v} = -\frac{2}{3}\mathbf{u}_1 - \frac{1}{3}\mathbf{u}_2 + 4\mathbf{u}_3$.`,
      },
      {
        id: 'ch5-t3-ex-03',
        title: 'Polinom Uzayında Ortogonal Baz Açılımı',
        problem: String.raw`$P_2(\mathbb{R})$ üzerinde $\langle p, q \rangle = \int_{-1}^1 p(x)q(x)\,dx$ iç çarpımı için $p_0(x) = 1$, $p_1(x) = x$, $p_2(x) = 3x^2 - 1$ polinomlarının ortogonal baz oluşturduğunu gösterip $q(x) = 6x^2 + 2x - 1$ polinomunu bu bazda açınız.`,
        steps: [
          String.raw`Diklik kontrolleri: $\langle p_0, p_1 \rangle = \int_{-1}^1 x\,dx = 0$ (tek fonksiyon); $\langle p_0, p_2 \rangle = \int_{-1}^1 (3x^2 - 1)\,dx = [x^3 - x]_{-1}^1 = 0$; $\langle p_1, p_2 \rangle = \int_{-1}^1 (3x^3 - x)\,dx = 0$ (tek fonksiyon). Üçü sıfırdan farklı ve dik olduğundan $\dim(P_2(\mathbb{R})) = 3$ için ortogonal bazdır.`,
          String.raw`Karesel normlar: $\|p_0\|^2 = \int_{-1}^1 1\,dx = 2$, $\|p_1\|^2 = \int_{-1}^1 x^2\,dx = \frac{2}{3}$, $\|p_2\|^2 = \int_{-1}^1 (9x^4 - 6x^2 + 1)\,dx = 2\left(\frac{9}{5} - 2 + 1\right) = \frac{8}{5}$.`,
          String.raw`İç çarpımlar (tek terimler $[-1, 1]$ üzerinde sıfırlanır): $\langle q, p_0 \rangle = 2\int_0^1 (6x^2 - 1)\,dx = 2(2 - 1) = 2$, $\langle q, p_1 \rangle = 2\int_0^1 2x^2\,dx = \frac{4}{3}$, $\langle q, p_2 \rangle = 2\int_0^1 (18x^4 - 9x^2 + 1)\,dx = 2\left(\frac{18}{5} - 3 + 1\right) = \frac{16}{5}$.`,
          String.raw`Katsayılar: $c_0 = \frac{2}{2} = 1$, $c_1 = \frac{4/3}{2/3} = 2$, $c_2 = \frac{16/5}{8/5} = 2$. Kontrol: $1 + 2x + 2(3x^2 - 1) = 6x^2 + 2x - 1$.`,
        ],
        finalAnswer: String.raw`$q(x) = 1\cdot p_0(x) + 2\cdot p_1(x) + 2\cdot p_2(x)$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch5-t3-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$\mathbf{a} = (2, -1, 3)$ ve $\mathbf{b} = (1, k, -1)$ vektörlerinin standart iç çarpıma göre dik olması için $k$ kaç olmalıdır?`,
        steps: [
          String.raw`Diklik koşulu $\langle \mathbf{a}, \mathbf{b} \rangle = 0$ demektir.`,
          String.raw`$\langle \mathbf{a}, \mathbf{b} \rangle = 2(1) + (-1)(k) + 3(-1) = -k - 1 = 0 \implies k = -1$.`,
        ],
        answer: String.raw`$k = -1$.`,
      },
      {
        id: 'ch5-t3-try-02',
        difficulty: 'Temel',
        prompt: String.raw`Ortogonal $\{\mathbf{u}_1, \mathbf{u}_2\} = \{(1, 1), (1, -1)\}$ bazında denklem sistemi kurmadan $\mathbf{v} = (7, -1)$ vektörünün koordinatlarını bulunuz.`,
        steps: [
          String.raw`Karesel normlar: $\|\mathbf{u}_1\|^2 = 2$ ve $\|\mathbf{u}_2\|^2 = 2$.`,
          String.raw`$c_1 = \frac{\langle (7,-1), (1,1) \rangle}{2} = \frac{6}{2} = 3$ ve $c_2 = \frac{\langle (7,-1), (1,-1) \rangle}{2} = \frac{8}{2} = 4$.`,
          String.raw`Sağlama: $3(1, 1) + 4(1, -1) = (7, -1)$.`,
        ],
        answer: String.raw`$c_1 = 3$, $c_2 = 4$ (yani $\mathbf{v} = 3\mathbf{u}_1 + 4\mathbf{u}_2$).`,
      },
      {
        id: 'ch5-t3-try-03',
        difficulty: 'Orta',
        prompt: String.raw`Bir iç çarpım uzayında $\mathbf{u}, \mathbf{v}, \mathbf{w}$ ikişerli ortogonal vektörler olup $\|\mathbf{u}\| = 2$, $\|\mathbf{v}\| = 3$ ve $\|\mathbf{w}\| = 6$ ise $\|\mathbf{u} - \mathbf{v} + \mathbf{w}\|$ değerini bulunuz.`,
        steps: [
          String.raw`Skalerle çarpılmış $\mathbf{u}$, $-\mathbf{v}$ ve $\mathbf{w}$ vektörleri de ikişerli diktir.`,
          String.raw`Genelleştirilmiş Pisagor teoremiyle $\|\mathbf{u} - \mathbf{v} + \mathbf{w}\|^2 = \|\mathbf{u}\|^2 + \|-\mathbf{v}\|^2 + \|\mathbf{w}\|^2 = 2^2 + 3^2 + 6^2 = 4 + 9 + 36 = 49$.`,
          String.raw`Karekökünü alırız: $\|\mathbf{u} - \mathbf{v} + \mathbf{w}\| = \sqrt{49} = 7$.`,
        ],
        answer: String.raw`$7$.`,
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
        type: 'heading',
        text: 'Eğri bir tabanı gerdiği uzayı bozmadan nasıl dikleştiririz?',
      },
      {
        type: 'paragraph',
        text: String.raw`Elinde birbirine dik olmayan bir $\{\mathbf{v}_1, \mathbf{v}_2, \dots, \mathbf{v}_n\}$ tabanı varsa, Gram-Schmidt süreci aynı alt uzayı geren bir ortogonal (ve istenirse ortonormal) taban inşa eder. Geometrik olarak her adımda yaptığımız iş tek bir harekettir: yeni vektörün önceki dik vektörler üzerindeki gölgesini (izdüşümünü) çıkarmak ve geriye yalnızca dik kalan bileşeni tutmak.`,
      },
      {
        type: 'diagram',
        diagramId: 'gram-schmidt-step',
        caption: String.raw`İkinci adımda $\mathbf{v}_2$ vektöründen $\mathbf{w}_1$ doğrultusundaki izdüşüm çıkarılır; kalan $\mathbf{w}_2$ vektörü $\mathbf{w}_1$’e tam diktir ve $\operatorname{span}\{\mathbf{w}_1, \mathbf{w}_2\} = \operatorname{span}\{\mathbf{v}_1, \mathbf{v}_2\}$ eşitliği korunur.`,
      },
      {
        type: 'heading',
        text: 'İzdüşüm katsayısının adım adım türetilişi',
      },
      {
        type: 'paragraph',
        text: String.raw`İlk yönü olduğu gibi sabitleriz: $\mathbf{w}_1 = \mathbf{v}_1$. İkinci vektör için $\mathbf{w}_2 = \mathbf{v}_2 - c\mathbf{w}_1$ biçiminde bir fark kurup $\langle \mathbf{w}_2, \mathbf{w}_1 \rangle = 0$ şartını dayatırız. İç çarpımın lineerliği $c$ katsayısını tek satırda çözer; aynı hesap genel $k$. adımda önceki tüm dik vektörlerle yapıldığında yabancı terimler ortogonallikten dolayı düşer.`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\text{2. adım:} &\quad 0 = \langle \mathbf{v}_2 - c\mathbf{w}_1, \mathbf{w}_1 \rangle = \langle \mathbf{v}_2, \mathbf{w}_1 \rangle - c\|\mathbf{w}_1\|^2 \;\Longrightarrow\; c = \frac{\langle \mathbf{v}_2, \mathbf{w}_1 \rangle}{\|\mathbf{w}_1\|^2} \\
k\text{. adım:} &\quad \mathbf{w}_k = \mathbf{v}_k - \sum_{j=1}^{k-1} c_j \mathbf{w}_j,\quad 0 = \langle \mathbf{w}_k, \mathbf{w}_m \rangle = \langle \mathbf{v}_k, \mathbf{w}_m \rangle - c_m\|\mathbf{w}_m\|^2 \;\Longrightarrow\; c_m = \frac{\langle \mathbf{v}_k, \mathbf{w}_m \rangle}{\|\mathbf{w}_m\|^2}
\end{aligned}`,
        caption: String.raw`Her $m \in \{1, \dots, k - 1\}$ için diğer bütün $\langle \mathbf{w}_j, \mathbf{w}_m \rangle$ ($j \ne m$) terimleri sıfırlandığından, her $c_m$ katsayısı öbürlerinden bağımsız olarak hesaplanır.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Gram-Schmidt Algoritması',
        body: [
          String.raw`$\{\mathbf{v}_1, \dots, \mathbf{v}_n\}$ bir iç çarpım uzayında lineer bağımsız bir küme (örneğin bir taban) olsun. Aşağıdaki özyinelemeli kural aynı uzayı geren ortogonal $\{\mathbf{w}_1, \dots, \mathbf{w}_n\}$ vektörlerini ve normalleştirme sonrası ortonormal $\{\mathbf{u}_1, \dots, \mathbf{u}_n\}$ tabanını üretir:`,
        ],
        latex: String.raw`\begin{aligned}
\mathbf{w}_1 &= \mathbf{v}_1 \\
\mathbf{w}_k &= \mathbf{v}_k - \sum_{j=1}^{k-1} \frac{\langle \mathbf{v}_k, \mathbf{w}_j \rangle}{\|\mathbf{w}_j\|^2}\,\mathbf{w}_j \qquad (k = 2, \dots, n) \\
\mathbf{u}_k &= \frac{\mathbf{w}_k}{\|\mathbf{w}_k\|} \qquad (k = 1, \dots, n)
\end{aligned}`,
      },
      {
        type: 'heading',
        text: 'Her adımda sıfırdan farklılık ve gerilen uzayın korunması',
      },
      {
        type: 'paragraph',
        text: String.raw`Formülde $\|\mathbf{w}_j\|^2$’ye bölebilmemiz için hiçbir $\mathbf{w}_k$ vektörünün sıfır çıkmadığından emin olmalıyız. Tümevarımla $\operatorname{span}\{\mathbf{w}_1, \dots, \mathbf{w}_{k-1}\} = \operatorname{span}\{\mathbf{v}_1, \dots, \mathbf{v}_{k-1}\}$ varsayalım. Eğer $\mathbf{w}_k = \mathbf{0}$ olsaydı $\mathbf{v}_k = \sum_{j=1}^{k-1} c_j \mathbf{w}_j \in \operatorname{span}\{\mathbf{v}_1, \dots, \mathbf{v}_{k-1}\}$ olur ve bu, başlangıçtaki lineer bağımsızlıkla çelişirdi. Dolayısıyla her $\mathbf{w}_k \ne \mathbf{0}$ çıkar; üstelik $\mathbf{w}_k$ hem önceki vektörlerin hem $\mathbf{v}_k$’nin birleşimi ve tersine $\mathbf{v}_k = \mathbf{w}_k + \sum_{j=1}^{k-1} c_j \mathbf{w}_j$ olduğundan her adımda gerilen uzay birebir korunur. Son olarak pozitif bir skalere bölmek ($\mathbf{u}_k = \mathbf{w}_k / \|\mathbf{w}_k\|$) dikliği bozmadığı için $\{\mathbf{u}_1, \dots, \mathbf{u}_n\}$ ortonormal bir tabandır.`,
      },
      {
        type: 'table',
        headers: ['Yaklaşım', 'Ara Adım Formülü', 'El ile Çözümde Avantaj / Dezavantaj'],
        rows: [
          [
            'Önce ortogonal, sonda normalize et',
            String.raw`$\mathbf{v}_k - \sum_{j=1}^{k-1} \frac{\langle \mathbf{v}_k, \mathbf{w}_j \rangle}{\|\mathbf{w}_j\|^2}\mathbf{w}_j$`,
            'Ara adımlarda karekök taşımazsın; el ile çözümde daha temiz ve hatasızdır.',
          ],
          [
            'Her adımda normalize et',
            String.raw`$\mathbf{v}_k - \sum_{j=1}^{k-1} \langle \mathbf{v}_k, \mathbf{u}_j \rangle \mathbf{u}_j$`,
            'Payda her zaman $1$ olur fakat vektörlerde erken karekök birikir.',
          ],
        ],
      },
      {
        type: 'heading',
        text: 'On saniyelik geometrik kontrol: ℝ² örneği',
      },
      {
        type: 'paragraph',
        text: String.raw`$\mathbb{R}^2$’de $\mathbf{v}_1 = (2, 0)$ ve $\mathbf{v}_2 = (1, 3)$ alalım. $\mathbf{w}_1 = (2, 0)$ olup $\|\mathbf{w}_1\|^2 = 4$. $\mathbf{v}_2$’nin $\mathbf{w}_1$ üzerine izdüşümü $\frac{\langle (1, 3), (2, 0) \rangle}{4}(2, 0) = \frac{2}{4}(2, 0) = (1, 0)$ çıkar. Gölgeyi çıkardığımızda $\mathbf{w}_2 = (1, 3) - (1, 0) = (0, 3)$ kalır; gerçekten $\langle (2, 0), (0, 3) \rangle = 0$. Normalleştirirsek $\mathbf{u}_1 = (1, 0)$ ve $\mathbf{u}_2 = (0, 1)$ standart bazını geri alırız.`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Hata Önleme ve Kesirlerden Kurtulma Yöntemi',
        body: [
          String.raw`Normalize etmeden önce mutlaka tüm $\langle \mathbf{w}_i, \mathbf{w}_j \rangle = 0$ eşitliklerini kontrol edin; tek bir işaret hatası bile burada anında yakalanır. Ayrıca bir $\mathbf{w}_k$ vektörü kesirli geldiyse (örneğin $(\frac{1}{2}, -\frac{1}{2}, 1)$), onu pozitif bir skalerle çarpıp $(1, -1, 2)$ olarak sadeleştirmek yönünü ve dikliğini değiştirmez; normalleştirme sonunda aynı $\mathbf{u}_k$ elde edilir.`,
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'En Sık Yapılan Hata: Eski vⱼ Üzerine İzdüşüm Çıkarmak',
        body: [
          String.raw`Üçüncü vektör $\mathbf{w}_3$ hesaplanırken $\mathbf{v}_1$ ve $\mathbf{v}_2$ üzerine değil, zaten dikleştirilmiş $\mathbf{w}_1$ ve $\mathbf{w}_2$ üzerine olan izdüşümler çıkarılır. Aksi hâlde formülün türetilişinde kullandığımız çapraz terimlerin sıfırlanma özelliği bozulur ve elde edilen $\mathbf{w}_3$ vektörü dik çıkmaz.`,
        ],
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Soyut Uzaylarda Aynı Algoritma Çalışır',
        body: [
          String.raw`Gram-Schmidt formülünde yalnızca $\langle \cdot, \cdot \rangle$ ve $\|\mathbf{w}_j\|^2 = \langle \mathbf{w}_j, \mathbf{w}_j \rangle$ yer alır. Dolayısıyla ağırlıklı Öklid iç çarpımlarında ve $P_n(\mathbb{R})$ integral iç çarpım uzaylarında da algoritma tek bir sembol değişmeden uygulanır; aşağıdaki 3. örnekte standart $\{1, x, x^2\}$ bazından $[-1, 1]$ üzerinde Legendre ortogonal polinomları doğrudan bu şekilde doğar.`,
        ],
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Kaynak PDF Notu (s. 132)',
        body: [
          String.raw`Kaynak PDF 132. sayfada $\mathbb{R}^4$ üzerindeki Gram-Schmidt örneğinin dört ortogonal vektörünü, normlarını ve normalize edilmiş vektörlerini tamamlar; ancak bölüm özeti ve bölüm sonu alıştırma soruları içermez. Bu rehberdeki bölüm sonu pratik soruları ve tekrar soruları bağımsız olarak hazırlanmıştır.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch5-t4-ex-01',
        title: 'ℝ³ İçindeki Bir Alt Uzay İçin Ortonormal Baz',
        problem: String.raw`$\mathbf{v}_1 = (1, 1, 0)$ ve $\mathbf{v}_2 = (1, 0, 1)$ vektörlerinin gerdiği alt uzay için Gram-Schmidt yöntemiyle bir ortonormal baz bulunuz.`,
        steps: [
          String.raw`İlk vektörü sabitleriz: $\mathbf{w}_1 = \mathbf{v}_1 = (1, 1, 0)$, karesel normu $\|\mathbf{w}_1\|^2 = 1^2 + 1^2 + 0^2 = 2$.`,
          String.raw`İç çarpımı hesaplarız: $\langle \mathbf{v}_2, \mathbf{w}_1 \rangle = 1(1) + 0(1) + 1(0) = 1$.`,
          String.raw`İzdüşümü çıkarırız: $\mathbf{w}_2 = (1, 0, 1) - \frac{1}{2}(1, 1, 0) = \left(\frac{1}{2}, -\frac{1}{2}, 1\right)$.`,
          String.raw`Diklik kontrolü: $\langle \mathbf{w}_1, \mathbf{w}_2 \rangle = \frac{1}{2} - \frac{1}{2} + 0 = 0$.`,
          String.raw`Normalleştirme: $\|\mathbf{w}_1\| = \sqrt{2} \implies \mathbf{u}_1 = \frac{1}{\sqrt{2}}(1, 1, 0)$. Kesirden kurtulmak için $2\mathbf{w}_2 = (1, -1, 2)$ alırsak normu $\sqrt{1 + 1 + 4} = \sqrt{6}$ olur ve $\mathbf{u}_2 = \frac{1}{\sqrt{6}}(1, -1, 2)$ elde edilir.`,
        ],
        finalAnswer: String.raw`$\mathbf{u}_1 = \frac{1}{\sqrt{2}}(1, 1, 0)$, $\mathbf{u}_2 = \frac{1}{\sqrt{6}}(1, -1, 2)$.`,
      },
      {
        id: 'ch5-t4-ex-02',
        title: 'ℝ³ İçin Tam Üç Vektörlü Gram-Schmidt Süreci',
        problem: String.raw`$\mathbf{v}_1 = (1, 1, 1)$, $\mathbf{v}_2 = (1, 1, 0)$ ve $\mathbf{v}_3 = (1, 0, 0)$ tabanına standart iç çarpımla Gram-Schmidt uygulayarak $\mathbb{R}^3$ için bir ortonormal baz bulunuz.`,
        steps: [
          String.raw`1. adım: $\mathbf{w}_1 = (1, 1, 1)$ ve $\|\mathbf{w}_1\|^2 = 1 + 1 + 1 = 3$.`,
          String.raw`2. adım: $\langle \mathbf{v}_2, \mathbf{w}_1 \rangle = 1 + 1 + 0 = 2$ olduğundan $\mathbf{w}_2 = (1, 1, 0) - \frac{2}{3}(1, 1, 1) = \left(\frac{1}{3}, \frac{1}{3}, -\frac{2}{3}\right)$. Kontrol: $\langle \mathbf{w}_1, \mathbf{w}_2 \rangle = \frac{1 + 1 - 2}{3} = 0$. Karesel norm: $\|\mathbf{w}_2\|^2 = \frac{1 + 1 + 4}{9} = \frac{2}{3}$.`,
          String.raw`3. adım: $\langle \mathbf{v}_3, \mathbf{w}_1 \rangle = 1$ ve $\langle \mathbf{v}_3, \mathbf{w}_2 \rangle = \frac{1}{3}$. İki izdüşümü de çıkarırız: $\mathbf{w}_3 = (1, 0, 0) - \frac{1}{3}(1, 1, 1) - \frac{1/3}{2/3}\left(\frac{1}{3}, \frac{1}{3}, -\frac{2}{3}\right) = (1, 0, 0) - \left(\frac{1}{3}, \frac{1}{3}, \frac{1}{3}\right) - \left(\frac{1}{6}, \frac{1}{6}, -\frac{1}{3}\right) = \left(\frac{1}{2}, -\frac{1}{2}, 0\right)$.`,
          String.raw`Diklik kontrolleri: $\langle \mathbf{w}_1, \mathbf{w}_3 \rangle = \frac{1}{2} - \frac{1}{2} = 0$ ve $\langle \mathbf{w}_2, \mathbf{w}_3 \rangle = \frac{1}{6} - \frac{1}{6} = 0$.`,
          String.raw`Normalleştirme: $\mathbf{u}_1 = \frac{1}{\sqrt{3}}(1, 1, 1)$. Ayrıca $3\mathbf{w}_2 = (1, 1, -2)$ normu $\sqrt{6}$ olduğundan $\mathbf{u}_2 = \frac{1}{\sqrt{6}}(1, 1, -2)$; $2\mathbf{w}_3 = (1, -1, 0)$ normu $\sqrt{2}$ olduğundan $\mathbf{u}_3 = \frac{1}{\sqrt{2}}(1, -1, 0)$.`,
        ],
        finalAnswer: String.raw`$\mathbf{u}_1 = \frac{1}{\sqrt{3}}(1, 1, 1)$, $\mathbf{u}_2 = \frac{1}{\sqrt{6}}(1, 1, -2)$, $\mathbf{u}_3 = \frac{1}{\sqrt{2}}(1, -1, 0)$.`,
      },
      {
        id: 'ch5-t4-ex-03',
        title: 'P₂(ℝ) İntegral İç Çarpım Uzayında Gram-Schmidt (Legendre Polinomları)',
        problem: String.raw`$P_2(\mathbb{R})$ üzerinde $\langle p, q \rangle = \int_{-1}^1 p(x)q(x)\,dx$ iç çarpımı tanımlıdır. Standart $\{1, x, x^2\}$ bazına Gram-Schmidt uygulayarak bir ortogonal ve bir ortonormal baz bulunuz.`,
        steps: [
          String.raw`1. adım: $w_1(x) = 1$. Karesel normu $\|w_1\|^2 = \int_{-1}^1 1\,dx = 2$.`,
          String.raw`2. adım: $\langle x, w_1 \rangle = \int_{-1}^1 x\,dx = 0$ (tek fonksiyon). Dolayısıyla $w_2(x) = x - 0 = x$ ve $\|w_2\|^2 = \int_{-1}^1 x^2\,dx = \frac{2}{3}$.`,
          String.raw`3. adım: $\langle x^2, w_1 \rangle = \int_{-1}^1 x^2\,dx = \frac{2}{3}$ ve $\langle x^2, w_2 \rangle = \int_{-1}^1 x^3\,dx = 0$. İzdüşümleri çıkarırsak $w_3(x) = x^2 - \frac{2/3}{2}(1) - 0 = x^2 - \frac{1}{3}$.`,
          String.raw`Diklik kontrolleri: $\langle w_3, w_1 \rangle = \int_{-1}^1 \left(x^2 - \frac{1}{3}\right)dx = \frac{2}{3} - \frac{2}{3} = 0$ ve $\langle w_3, w_2 \rangle = \int_{-1}^1 \left(x^3 - \frac{x}{3}\right)dx = 0$. Ortogonal baz $\left\{1, x, x^2 - \frac{1}{3}\right\}$ olur.`,
          String.raw`Normlar ve ortonormal baz: $\|w_1\| = \sqrt{2}$, $\|w_2\| = \sqrt{\frac{2}{3}}$ ve $\|w_3\|^2 = \int_{-1}^1 \left(x^4 - \frac{2}{3}x^2 + \frac{1}{9}\right)dx = 2\left(\frac{1}{5} - \frac{2}{9} + \frac{1}{9}\right) = \frac{8}{45}$. Kesirden kurtulmak için $3w_3(x) = 3x^2 - 1$ kullanırsak $\|3w_3\|^2 = 9\cdot\frac{8}{45} = \frac{8}{5}$, yani $u_3(x) = \sqrt{\frac{5}{8}}(3x^2 - 1)$.`,
        ],
        finalAnswer: String.raw`Ortogonal: $\left\{1,\; x,\; x^2 - \frac{1}{3}\right\}$. Ortonormal: $\left\{\frac{1}{\sqrt{2}},\; \sqrt{\frac{3}{2}}\,x,\; \sqrt{\frac{5}{8}}(3x^2 - 1)\right\}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch5-t4-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$\mathbf{v}_1 = (3, 4)$ ve $\mathbf{v}_2 = (1, 0)$ vektörlerine Gram-Schmidt yöntemini uygulayarak $\mathbb{R}^2$ için bir ortonormal baz bulunuz.`,
        steps: [
          String.raw`$\mathbf{w}_1 = (3, 4)$, $\|\mathbf{w}_1\|^2 = 9 + 16 = 25$.`,
          String.raw`$\langle \mathbf{v}_2, \mathbf{w}_1 \rangle = 3 \implies \mathbf{w}_2 = (1, 0) - \frac{3}{25}(3, 4) = \left(\frac{16}{25}, -\frac{12}{25}\right) = \frac{4}{25}(4, -3)$.`,
          String.raw`Diklik: $\langle (3, 4), (4, -3) \rangle = 12 - 12 = 0$.`,
          String.raw`Normları $5$ olduğundan $\mathbf{u}_1 = \left(\frac{3}{5}, \frac{4}{5}\right)$ ve $\mathbf{u}_2 = \left(\frac{4}{5}, -\frac{3}{5}\right)$.`,
        ],
        answer: String.raw`$\mathbf{u}_1 = \left(\frac{3}{5}, \frac{4}{5}\right)$, $\mathbf{u}_2 = \left(\frac{4}{5}, -\frac{3}{5}\right)$.`,
      },
      {
        id: 'ch5-t4-try-02',
        difficulty: 'Orta',
        prompt: String.raw`$\mathbb{R}^3$’te $\mathbf{v}_1 = (1, 2, 2)$ ve $\mathbf{v}_2 = (3, 0, 3)$ vektörlerinin gerdiği alt uzay için Gram-Schmidt ile bir ortonormal baz bulunuz.`,
        steps: [
          String.raw`$\mathbf{w}_1 = (1, 2, 2)$, $\|\mathbf{w}_1\|^2 = 1 + 4 + 4 = 9$.`,
          String.raw`$\langle \mathbf{v}_2, \mathbf{w}_1 \rangle = 3 + 0 + 6 = 9 \implies \mathbf{w}_2 = (3, 0, 3) - \frac{9}{9}(1, 2, 2) = (2, -2, 1)$.`,
          String.raw`Diklik kontrolü: $\langle (1, 2, 2), (2, -2, 1) \rangle = 2 - 4 + 2 = 0$.`,
          String.raw`Normlar: $\|\mathbf{w}_1\| = 3$ ve $\|\mathbf{w}_2\| = \sqrt{4 + 4 + 1} = 3$. Sonuç: $\mathbf{u}_1 = \left(\frac{1}{3}, \frac{2}{3}, \frac{2}{3}\right)$, $\mathbf{u}_2 = \left(\frac{2}{3}, -\frac{2}{3}, \frac{1}{3}\right)$.`,
        ],
        answer: String.raw`$\mathbf{u}_1 = \left(\frac{1}{3}, \frac{2}{3}, \frac{2}{3}\right)$, $\mathbf{u}_2 = \left(\frac{2}{3}, -\frac{2}{3}, \frac{1}{3}\right)$.`,
      },
      {
        id: 'ch5-t4-try-03',
        difficulty: 'Orta',
        prompt: String.raw`$P_1(\mathbb{R})$ uzayında $\langle p, q \rangle = \int_0^1 p(x)q(x)\,dx$ iç çarpımı için $\{1, x\}$ bazına Gram-Schmidt uygulayarak bir ortonormal baz bulunuz.`,
        steps: [
          String.raw`$w_1(x) = 1$, $\|w_1\|^2 = \int_0^1 1\,dx = 1$.`,
          String.raw`$\langle x, w_1 \rangle = \int_0^1 x\,dx = \frac{1}{2} \implies w_2(x) = x - \frac{1}{2}$. Kontrol: $\int_0^1 \left(x - \frac{1}{2}\right)dx = 0$.`,
          String.raw`$\|w_2\|^2 = \int_0^1 \left(x^2 - x + \frac{1}{4}\right)dx = \frac{1}{3} - \frac{1}{2} + \frac{1}{4} = \frac{1}{12} \implies \|w_2\| = \frac{1}{2\sqrt{3}}$.`,
          String.raw`Normalleştirme: $u_1(x) = 1$ ve $u_2(x) = 2\sqrt{3}\left(x - \frac{1}{2}\right) = \sqrt{3}(2x - 1)$.`,
        ],
        answer: String.raw`$u_1(x) = 1$, $u_2(x) = \sqrt{3}(2x - 1)$.`,
      },
      {
        id: 'ch5-t4-try-04',
        difficulty: 'İleri',
        prompt: String.raw`$\mathbb{R}^2$ üzerinde $\langle \mathbf{x}, \mathbf{y} \rangle = 2x_1 y_1 + x_2 y_2$ ağırlıklı iç çarpımı altında $\mathbf{v}_1 = (1, 1)$ ve $\mathbf{v}_2 = (1, 0)$ bazına Gram-Schmidt uygulayarak ortonormal baz bulunuz.`,
        hint: String.raw`Tüm iç çarpımları ve normları standart nokta çarpımla değil, verilen ağırlıklı kurala göre hesaplayınız.`,
        steps: [
          String.raw`$\mathbf{w}_1 = (1, 1)$, ağırlıklı karesel norm $\|\mathbf{w}_1\|^2 = 2(1)^2 + 1^2 = 3$.`,
          String.raw`$\langle \mathbf{v}_2, \mathbf{w}_1 \rangle = 2(1)(1) + 0(1) = 2 \implies \mathbf{w}_2 = (1, 0) - \frac{2}{3}(1, 1) = \left(\frac{1}{3}, -\frac{2}{3}\right)$.`,
          String.raw`Ağırlıklı diklik kontrolü: $\langle \mathbf{w}_1, \mathbf{w}_2 \rangle = 2(1)\left(\frac{1}{3}\right) + 1\left(-\frac{2}{3}\right) = 0$.`,
          String.raw`Normalleştirme: $\|\mathbf{w}_1\| = \sqrt{3} \implies \mathbf{u}_1 = \frac{1}{\sqrt{3}}(1, 1)$. Ayrıca $3\mathbf{w}_2 = (1, -2)$ için ağırlıklı norm $\sqrt{2(1)^2 + (-2)^2} = \sqrt{6}$ olduğundan $\mathbf{u}_2 = \frac{1}{\sqrt{6}}(1, -2)$.`,
        ],
        answer: String.raw`$\mathbf{u}_1 = \frac{1}{\sqrt{3}}(1, 1)$, $\mathbf{u}_2 = \frac{1}{\sqrt{6}}(1, -2)$.`,
      },
    ],
  },
];
