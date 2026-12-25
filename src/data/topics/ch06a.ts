import type { TopicContent } from '../../types/curriculum';

export const CH06A_TOPICS: TopicContent[] = [
  {
    id: 'ch6-t1',
    chapterId: 'ch6',
    number: '6.1',
    title: 'Lineer Dönüşümler ve Temel Özellikleri',
    shortSummary: 'Toplama/skaler çarpımı koruma, T(0)=0 ve taban görüntüleriyle belirleme.',
    pdfPages: 'PDF s. 133–142',
    blocks: [
      {
        type: 'heading',
        text: 'Lineer dönüşüm nedir? Izgarayı koruyan fonksiyon',
      },
      {
        type: 'paragraph',
        text: String.raw`Bir vektör uzayından başka bir vektör uzayına giden $T : V \to W$ fonksiyonunu geometrik olarak düzlemdeki kareli bir kağıdın üzerine etki eden bir kural gibi düşünebiliriz. Kağıdı bükmek, katlamak ya da kaydırmak yerine yalnızca döndürmek, uzatmak, sıkıştırmak, kesmek (shear) veya yansıtmak istiyorsak iki temel düzen hiç bozulmamalıdır: orijin sabit kalmalıdır ve birbirine paralel eşit aralıklı doğrular dönüşüm sonunda da düz, paralel ve eşit aralıklı kalmalıdır. Lineer dönüşüm, cebirsel olarak tam da bu yapıyı koruyan fonksiyondur.`,
      },
      {
        type: 'diagram',
        diagramId: 'linear-map-grid-transform',
        caption: String.raw`Bir lineer dönüşüm $T$ orijini sabit tutar ($T(\mathbf{0}) = \mathbf{0}$) ve kareli ızgaradaki düz, paralel, eşit aralıklı doğruları yine düz, paralel ve eşit aralıklı doğrulara taşır.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Lineer (Doğrusal) Dönüşüm',
        body: [
          String.raw`$V$ ve $W$ iki reel vektör uzayı olsun. Bir $T : V \to W$ fonksiyonu her $\mathbf{x}, \mathbf{y} \in V$ ve her $c \in \mathbb{R}$ için aşağıdaki iki koşulu (toplamsallık ve homojenlik) sağlıyorsa $T$ dönüşümüne lineer dönüşüm denir.`,
          String.raw`Bu iki aksiyom tek bir birleşik koşula indirgenebilir: her $\mathbf{x}_1, \mathbf{x}_2 \in V$ ve $c_1, c_2 \in \mathbb{R}$ için $T(c_1\mathbf{x}_1 + c_2\mathbf{x}_2) = c_1 T(\mathbf{x}_1) + c_2 T(\mathbf{x}_2)$. Yani önce lineer kombinasyon kurup sonra $T$ uygulamakla, önce $T$ uygulayıp sonra aynı katsayılarla birleştirmek her zaman aynı sonucu verir.`,
        ],
        latex: String.raw`\begin{aligned}
\text{(i) Toplamsallık:} &\quad T(\mathbf{x} + \mathbf{y}) = T(\mathbf{x}) + T(\mathbf{y}) \\
\text{(ii) Homojenlik:} &\quad T(c\mathbf{x}) = c\,T(\mathbf{x})
\end{aligned}`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Temel Cebirsel Sonuçlar ve Kanıtları',
        body: [
          String.raw`1. Birleşik koşul ile (i)–(ii) denkliği: (i) ve (ii) geçerliyse $T(c_1\mathbf{x}_1 + c_2\mathbf{x}_2) = T(c_1\mathbf{x}_1) + T(c_2\mathbf{x}_2) = c_1 T(\mathbf{x}_1) + c_2 T(\mathbf{x}_2)$ elde edilir. Tersine, birleşik koşulda $c_1 = c_2 = 1$ alınırsa (i); $c_1 = c$ ve $c_2 = 0$ alınırsa $T(c\mathbf{x}_1) = c\,T(\mathbf{x}_1)$ yani (ii) elde edilir.`,
          String.raw`2. Sıfır vektörünün görüntüsü ($T(\mathbf{0}_V) = \mathbf{0}_W$): Keyfi bir $\mathbf{x} \in V$ için $T(\mathbf{x}) = T(\mathbf{x} + \mathbf{0}_V) = T(\mathbf{x}) + T(\mathbf{0}_V)$ yazılır. Her iki yana $-T(\mathbf{x})$ eklenirse $T(\mathbf{0}_V) = \mathbf{0}_W$ bulunur. (Homojenlikle de doğrudan $T(\mathbf{0}_V) = T(0\cdot\mathbf{x}) = 0\cdot T(\mathbf{x}) = \mathbf{0}_W$ görülür.)`,
          String.raw`3. Negatifin korunması: $T(-\mathbf{x}) = T((-1)\mathbf{x}) = -T(\mathbf{x})$.`,
          String.raw`4. Sonlu lineer kombinasyonların korunması: Tümevarımla $k$ terim için doğru kabul edersek $(k+1)$ terimde son terimi ayırarak $T\!\left(\sum_{i=1}^{k+1} c_i\mathbf{x}_i\right) = T\!\left(\sum_{i=1}^{k} c_i\mathbf{x}_i\right) + T(c_{k+1}\mathbf{x}_{k+1}) = \sum_{i=1}^{k+1} c_i T(\mathbf{x}_i)$ elde edilir.`,
        ],
        latex: String.raw`T\!\left(\sum_{i=1}^{n} c_i \mathbf{x}_i\right) = \sum_{i=1}^{n} c_i T(\mathbf{x}_i)`,
      },
      {
        type: 'heading',
        text: 'Doğrusallık teşhisi: klasik örnekler ve karşı örnekler',
      },
      {
        type: 'table',
        headers: ['Aday Dönüşüm', 'Lineer mi?', 'Gerekçe / Hızlı Teşhis'],
        rows: [
          [String.raw`$R(x, y) = (-y, x)$ ($90^\circ$ döndürme)`, 'Evet', 'Orijini sabit tutar; hem toplamayı hem skaler katları korur.'],
          [String.raw`$f(x) = x + 1$ (öteleme)`, 'Hayır', String.raw`$f(0) = 1 \ne 0$: sıfır testi anında eler.`],
          [String.raw`$g(x) = x^2$ (kare alma)`, 'Hayır', String.raw`$g(0) = 0$ ama $g(2\cdot 1) = 4 \ne 2\cdot g(1) = 2$.`],
          [String.raw`$h(x, y) = (x, |y|)$ (mutlak değer)`, 'Hayır', String.raw`$h(0,0) = (0,0)$ ama $h(-(0,1)) = (0,1) \ne -(0,1)$.`],
          [String.raw`$D(p) = p'(x)$ (türev operatörü)`, 'Evet', String.raw`$(p+q)' = p' + q'$ ve $(cp)' = c\,p'$ temel türev kurallarıdır.`],
          [String.raw`$\text{iz}(A) = \sum a_{ii}$ (matris izi)`, 'Evet', String.raw`$\text{iz}(A+B) = \text{iz}(A)+\text{iz}(B)$ ve $\text{iz}(cA) = c\,\text{iz}(A)$.`],
        ],
        caption: String.raw`Aday bir fonksiyonu incelerken sabit eklenmesi, değişken çarpımı veya mutlak değer gibi eğrilik yaratan terimleri hemen karşı örneklerle test edin.`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Sıfır Testi Gereklidir, Yeterli Değildir',
        body: [
          String.raw`$T(\mathbf{0}_V) \ne \mathbf{0}_W$ bulduğunuz anda dönüşümün lineer olmadığı kesinleşir. Ancak $T(\mathbf{0}_V) = \mathbf{0}_W$ çıkması tek başına hiçbir şey kanıtlamaz: örneğin $T(x, y) = (x^2, y^2)$ ve $h(x, y) = (x, |y|)$ sıfırı sıfıra götürür, fakat yine de lineer değildir. Doğrusallığı kanıtlamak için daima keyfi vektörler üzerinden genel aksiyomları doğrulamak gerekir.`,
        ],
      },
      {
        type: 'heading',
        text: 'Polinom ve matris uzaylarında lineer dönüşümler',
      },
      {
        type: 'paragraph',
        text: String.raw`Lineer dönüşümler yalnızca $\mathbb{R}^n$ uzayları arasında tanımlı değildir; herhangi iki vektör uzayı arasında kurulabilir. Örneğin $P_n(\mathbb{R})$ polinom uzayında türev operatörü $D(p) = p'$, integral operatörü $J(p) = \int_0^x p(t)\,dt$ ve sabit bir $c \in \mathbb{R}$ noktasında değer alma fonksiyoneli $E_c(p) = p(c)$ birer lineer dönüşümdür. Benzer biçimde $M_{n\times n}(\mathbb{R})$ kare matrisler uzayında transpoze alma $T(A) = A^T$ ve iz alma $T(A) = \text{iz}(A)$ lineerdir. Buna karşılık determinant fonksiyonu $\det : M_{2\times 2}(\mathbb{R}) \to \mathbb{R}$ lineer değildir; çünkü $\det(cA) = c^2 \det(A)$ olup $c \ne 0, 1$ için $c\det(A)$ değerine eşit değildir.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Taban Görüntülerinin Dönüşümü Tek Olarak Belirlemesi',
        body: [
          String.raw`$E = \{\mathbf{x}_1, \dots, \mathbf{x}_n\}$, $V$ vektör uzayının bir tabanı ve $T : V \to W$ bir lineer dönüşüm olsun. Herhangi bir $\mathbf{x} \in V$ vektörü bu tabanda tek bir biçimde $\mathbf{x} = c_1\mathbf{x}_1 + \cdots + c_n\mathbf{x}_n$ olarak yazılır. Lineerlik gereği:`,
          String.raw`Bu eşitlik iki önemli sonuç doğurur: birincisi, her $T(\mathbf{x})$ görüntüsü $\{T(\mathbf{x}_1), \dots, T(\mathbf{x}_n)\}$ kümesinin lineer germesi içindedir; ikincisi, $S, T : V \to W$ lineer dönüşümleri bir tabanın her vektöründe eşit değer alıyorsa ($S(\mathbf{x}_i) = T(\mathbf{x}_i)$) tüm $V$ uzayında aynı dönüşümdür ($S = T$).`,
        ],
        latex: String.raw`T(\mathbf{x}) = c_1 T(\mathbf{x}_1) + c_2 T(\mathbf{x}_2) + \cdots + c_n T(\mathbf{x}_n)`,
      },
      {
        type: 'paragraph',
        text: String.raw`Somut bir uygulama görelim: $T : \mathbb{R}^2 \to \mathbb{R}^2$ lineer olsun ve bize yalnızca $T(1, 0) = (2, 1)$ ile $T(0, 1) = (-1, 3)$ bilgisi verilsin. Artık $T(3, 2)$ değerini hesaplamak için başka hiçbir formüle ihtiyacımız yoktur. $(3, 2) = 3(1, 0) + 2(0, 1)$ ayrıştırmasını yaptığımız anda lineerlik bize $T(3, 2) = 3T(1, 0) + 2T(0, 1) = 3(2, 1) + 2(-1, 3) = (6 - 2,\; 3 + 6) = (4, 9)$ sonucunu tek ve kesin biçimde verir.`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Sınavda Doğrusallık Kontrol Sırası',
        body: [
          String.raw`1. Önce $T(\mathbf{0}_V) = \mathbf{0}_W$ koşuluna bakın; sağlamıyorsa işlemi hemen sonlandırıp lineer olmadığını belirtin.`,
          String.raw`2. Kuralda kare ($x^2$), çarpım ($xy$), mutlak değer ($|x|$), trigonometrik/kök ifade veya sabit sayı ($+3$) görüyorsanız $c = 2$, $c = -1$ ya da basit iki vektörle somut bir karşı örnek yazın.`,
          String.raw`3. Dönüşüm lineer görünüyorsa özel sayı seçmek yerine genel $\mathbf{x}, \mathbf{y} \in V$ ve $c_1, c_2 \in \mathbb{R}$ ile hem toplamsallığı hem homojenliği (veya eşdeğer birleşik koşulu) açıkça ispatlayın.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch6-t1-ex-01',
        title: 'Taban Görüntülerinden T(x, y) Kuralını Bulma',
        problem: String.raw`$T : \mathbb{R}^2 \to \mathbb{R}^2$ lineer dönüşümü $T(1, 0) = (2, -1)$ ve $T(1, 1) = (3, 4)$ eşitliklerini sağlıyorsa $T(x, y)$ kuralını ve $T(5, 2)$ değerini bulunuz.`,
        steps: [
          String.raw`Önce $E = \{(1, 0), (1, 1)\}$ kümesinin $\mathbb{R}^2$ için bir taban olduğunu doğrularız: vektörleri sütun yaptığımız matrisin determinantı $\det\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix} = 1 \ne 0$ olduğundan $E$ bir tabandır.`,
          String.raw`Keyfi bir $(x, y) \in \mathbb{R}^2$ vektörünü $E$ tabanının lineer kombinasyonu olarak yazarız: $(x, y) = a(1, 0) + b(1, 1) = (a + b,\; b)$. Bileşenleri eşitlediğimizde $b = y$ ve $a = x - y$ elde edilir.`,
          String.raw`Lineerlik gereği $T(a\mathbf{v}_1 + b\mathbf{v}_2) = aT(\mathbf{v}_1) + bT(\mathbf{v}_2)$ uygularız: $T(x, y) = (x - y)T(1, 0) + yT(1, 1) = (x - y)(2, -1) + y(3, 4)$.`,
          String.raw`Bileşenleri açıp benzer terimleri toplarız: $T(x, y) = (2x - 2y + 3y,\; -x + y + 4y) = (2x + y,\; -x + 5y)$.`,
          String.raw`Hızlı sağlama: $T(1, 0) = (2, -1)$ ve $T(1, 1) = (2 + 1,\; -1 + 5) = (3, 4)$. Son olarak $(x, y) = (5, 2)$ yazarız: $T(5, 2) = (2(5) + 2,\; -5 + 5(2)) = (12, 5)$.`,
        ],
        finalAnswer: String.raw`$T(x, y) = (2x + y,\; -x + 5y)$ ve $T(5, 2) = (12, 5)$.`,
      },
      {
        id: 'ch6-t1-ex-02',
        title: 'Birleşik Koşulla Lineerlik İspatı',
        problem: String.raw`$T : \mathbb{R}^2 \to \mathbb{R}^3$, $T(x, y) = (2x - y,\; x + 3y,\; y)$ dönüşümünün lineer olduğunu gösteriniz.`,
        steps: [
          String.raw`Keyfi $\mathbf{u} = (x_1, y_1), \mathbf{v} = (x_2, y_2) \in \mathbb{R}^2$ ve $c_1, c_2 \in \mathbb{R}$ alalım. Birleşik koşul olan $T(c_1\mathbf{u} + c_2\mathbf{v}) = c_1 T(\mathbf{u}) + c_2 T(\mathbf{v})$ eşitliğini göstereceğiz.`,
          String.raw`Önce girdi vektörünü hesaplarız: $c_1\mathbf{u} + c_2\mathbf{v} = (c_1 x_1 + c_2 x_2,\; c_1 y_1 + c_2 y_2)$.`,
          String.raw`$T$ kuralını uygularız: $T(c_1\mathbf{u} + c_2\mathbf{v}) = \big(2(c_1 x_1 + c_2 x_2) - (c_1 y_1 + c_2 y_2),\; (c_1 x_1 + c_2 x_2) + 3(c_1 y_1 + c_2 y_2),\; c_1 y_1 + c_2 y_2\big)$.`,
          String.raw`Terimleri $c_1$ ve $c_2$ parantezinde ayırırız: $c_1(2x_1 - y_1,\; x_1 + 3y_1,\; y_1) + c_2(2x_2 - y_2,\; x_2 + 3y_2,\; y_2) = c_1 T(\mathbf{u}) + c_2 T(\mathbf{v})$.`,
          String.raw`Birleşik koşul her $\mathbf{u}, \mathbf{v} \in \mathbb{R}^2$ ve her $c_1, c_2 \in \mathbb{R}$ için sağlandığından $T$ bir lineer dönüşümdür.`,
        ],
        finalAnswer: String.raw`Evet, $T$ lineer bir dönüşümdür.`,
      },
      {
        id: 'ch6-t1-ex-03',
        title: 'Matris Uzayından Polinom Uzayına Lineer Dönüşüm',
        problem: String.raw`$T : M_{2\times 2}(\mathbb{R}) \to P_2(\mathbb{R})$ dönüşümü $T\begin{bmatrix} a & b \\ c & d \end{bmatrix} = (a + d) + (b - c)x + 2ax^2$ biçiminde tanımlanıyor. $T$ dönüşümünün lineer olduğunu gösteriniz ve $T\begin{bmatrix} 1 & 3 \\ -1 & 4 \end{bmatrix}$ polinomunu hesaplayınız.`,
        steps: [
          String.raw`Keyfi $A = \begin{bmatrix} a_1 & b_1 \\ c_1 & d_1 \end{bmatrix}$, $B = \begin{bmatrix} a_2 & b_2 \\ c_2 & d_2 \end{bmatrix} \in M_{2\times 2}(\mathbb{R})$ ve $k \in \mathbb{R}$ seçelim.`,
          String.raw`Toplamsallık: $A + B = \begin{bmatrix} a_1+a_2 & b_1+b_2 \\ c_1+c_2 & d_1+d_2 \end{bmatrix}$ olduğundan $T(A + B) = \big((a_1+a_2)+(d_1+d_2)\big) + \big((b_1+b_2)-(c_1+c_2)\big)x + 2(a_1+a_2)x^2 = \big((a_1+d_1)+(b_1-c_1)x+2a_1x^2\big) + \big((a_2+d_2)+(b_2-c_2)x+2a_2x^2\big) = T(A) + T(B)$.`,
          String.raw`Homojenlik: $kA = \begin{bmatrix} ka_1 & kb_1 \\ kc_1 & kd_1 \end{bmatrix}$ için $T(kA) = (ka_1+kd_1) + (kb_1-kc_1)x + 2ka_1x^2 = k\big((a_1+d_1)+(b_1-c_1)x+2a_1x^2\big) = k\,T(A)$.`,
          String.raw`İki koşul da sağlandığından $T$ lineerdir. Şimdi $(a, b, c, d) = (1, 3, -1, 4)$ değerlerini yerine koyarız: $T\begin{bmatrix} 1 & 3 \\ -1 & 4 \end{bmatrix} = (1 + 4) + (3 - (-1))x + 2(1)x^2 = 5 + 4x + 2x^2$.`,
        ],
        finalAnswer: String.raw`$T$ lineerdir ve $T\begin{bmatrix} 1 & 3 \\ -1 & 4 \end{bmatrix} = 5 + 4x + 2x^2$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch6-t1-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$S : \mathbb{R}^2 \to \mathbb{R}^2$, $S(x, y) = (x + 2,\; 3y)$ dönüşümü lineer midir? Gerekçelendiriniz.`,
        steps: [
          String.raw`En hızlı eleme testiyle başlarız: $S$ lineerse mutlaka $S(\mathbf{0}) = \mathbf{0}$ olmalıdır.`,
          String.raw`$(x, y) = (0, 0)$ yazdığımızda $S(0, 0) = (0 + 2,\; 3\cdot 0) = (2, 0) \ne (0, 0)$ bulunur.`,
          String.raw`Sıfır vektörü sıfıra gitmediği için $S$ lineer dönüşüm değildir.`,
        ],
        answer: String.raw`Hayır, lineer değildir ($S(0, 0) = (2, 0) \ne (0, 0)$).`,
      },
      {
        id: 'ch6-t1-try-02',
        difficulty: 'Temel',
        prompt: String.raw`$T : \mathbb{R}^2 \to \mathbb{R}^2$, $T(x, y) = (x,\; xy)$ dönüşümü $T(0, 0) = (0, 0)$ koşulunu sağlamaktadır. Yine de lineer midir?`,
        hint: String.raw`Homojenlik koşulunu $c = 2$ ve $(x, y) = (1, 1)$ için deneyin.`,
        steps: [
          String.raw`$T(0, 0) = (0, 0)$ yalnızca gerekli bir koşuldur; $xy$ çarpım terimi homojenliği bozar.`,
          String.raw`$\mathbf{x} = (1, 1)$ ve $c = 2$ seçersek $T(2\mathbf{x}) = T(2, 2) = (2,\; 2\cdot 2) = (2, 4)$ elde edilir.`,
          String.raw`Öte yandan $2T(\mathbf{x}) = 2T(1, 1) = 2(1, 1) = (2, 2)$ olur. $(2, 4) \ne (2, 2)$ olduğundan $T$ lineer değildir.`,
        ],
        answer: String.raw`Hayır, homojenlik bozulduğu için lineer değildir ($T(2,2) \ne 2T(1,1)$).`,
      },
      {
        id: 'ch6-t1-try-03',
        difficulty: 'Orta',
        prompt: String.raw`$T : P_2(\mathbb{R}) \to \mathbb{R}$, $T(p) = p(1) + p'(0)$ fonksiyonelinin lineer olup olmadığını belirleyiniz.`,
        steps: [
          String.raw`Genel olarak $p(x) = a + bx + cx^2$ yazarsak $p(1) = a + b + c$ ve $p'(0) = b$ olduğundan $T(p) = a + 2b + c$ elde edilir.`,
          String.raw`İspatı doğrudan türev ve değer alma doğrusallığıyla yapabiliriz: keyfi $p, q \in P_2(\mathbb{R})$ ve $\alpha, \beta \in \mathbb{R}$ için $T(\alpha p + \beta q) = (\alpha p + \beta q)(1) + (\alpha p + \beta q)'(0)$.`,
          String.raw`Düzenlersek $\alpha p(1) + \beta q(1) + \alpha p'(0) + \beta q'(0) = \alpha\big(p(1) + p'(0)\big) + \beta\big(q(1) + q'(0)\big) = \alpha T(p) + \beta T(q)$ olur. Dolayısıyla $T$ lineerdir.`,
        ],
        answer: String.raw`Evet, $T$ lineer bir dönüşümdür.`,
      },
      {
        id: 'ch6-t1-try-04',
        difficulty: 'İleri',
        prompt: String.raw`$T : \mathbb{R}^2 \to \mathbb{R}^2$ lineer dönüşümü $T(1, 2) = (3, 0)$ ve $T(2, 1) = (0, 3)$ eşitliklerini sağlıyorsa $T(x, y)$ kuralını ve $T(1, 1)$ değerini bulunuz.`,
        hint: String.raw`$(x, y) = a(1, 2) + b(2, 1)$ sistemini $a$ ve $b$ cinsinden çözün.`,
        steps: [
          String.raw`$\det\begin{bmatrix} 1 & 2 \\ 2 & 1 \end{bmatrix} = 1 - 4 = -3 \ne 0$ olduğundan $\{(1, 2), (2, 1)\}$ bir tabandır.`,
          String.raw`$(x, y) = a(1, 2) + b(2, 1)$ eşitliğinden $a + 2b = x$ ve $2a + b = y$ sistemi kurulur.`,
          String.raw`İlk denklemi $2$ ile çarpıp ikinci denklemi çıkarırsak $3b = 2x - y \implies b = \frac{2x - y}{3}$ bulunur. Yerine koyunca $a = x - 2b = \frac{2y - x}{3}$ elde edilir.`,
          String.raw`Lineerlikle $T(x, y) = aT(1, 2) + bT(2, 1) = \frac{2y - x}{3}(3, 0) + \frac{2x - y}{3}(0, 3) = (2y - x,\; 2x - y)$ çıkar. Buradan $T(1, 1) = (1, 1)$ bulunur.`,
        ],
        answer: String.raw`$T(x, y) = (2y - x,\; 2x - y)$ ve $T(1, 1) = (1, 1)$.`,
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
        type: 'heading',
        text: 'Ne sıfıra eziliyor, ne ayakta kalıyor?',
      },
      {
        type: 'paragraph',
        text: String.raw`Bir $T : V \to W$ lineer dönüşümünü bir sıkıştırma makinesi gibi düşünelim. Dönüşümün karakterini iki temel soru bütünüyle özetler: birinci soru hangi girdilerin sıfır vektörüne ezilip bilgi kaybı yarattığıdır; ikinci soru ise çıktı uzayı $W$ içinde gerçekten hangi noktalara ulaşabildiğimizdir. Örneğin $x$-eksenine izdüşüm yapan $P(x, y) = (x, 0)$ kuralında tüm $y$-ekseni ($\{(0, y)\}$) sıfıra ezilir (1 boyut kaybolur), geriye yalnızca $x$-ekseni ($\{(x, 0)\}$) ayakta kalır (1 boyut korunur). Kaybolan ve korunan boyutların toplamı tam olarak başlangıç boyutunu verir: $1 + 1 = 2$.`,
      },
      {
        type: 'diagram',
        diagramId: 'kernel-image-rank-nullity',
        caption: String.raw`$\text{Çek}\,T$ tanım uzayı $V$ içinde sıfıra giden girdilerin kümesidir; $\text{Gör}\,T$ ise değer uzayı $W$ içinde ulaşılan tüm çıktıların kümesidir. İkisinin boyutları toplamı $\dim(V)$ değerine eşittir.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Çekirdek ve Görüntü Uzayı',
        body: [
          String.raw`$T : V \to W$ bir lineer dönüşüm olsun. Değer uzayının sıfır vektörüne giden tüm $V$ vektörlerinin kümesine $T$ dönüşümünün çekirdeği ($\text{Çek}\,T$), $V$ altındaki tüm çıktıların kümesine ise görüntü uzayı ($\text{Gör}\,T$ veya $T(V)$) denir.`,
          String.raw`Sonlu boyutlu uzaylarda $\dim(\text{Çek}\,T)$ sayısına $T$ dönüşümünün nullity (sıfırlık / çekirdek boyutu), $\dim(\text{Gör}\,T)$ sayısına ise rank (görüntü boyutu) denir.`,
        ],
        latex: String.raw`\begin{aligned}
\text{Çek}\,T &= \{\mathbf{x} \in V \mid T(\mathbf{x}) = \mathbf{0}_W\} \\
\text{Gör}\,T &= T(V) = \{T(\mathbf{x}) \mid \mathbf{x} \in V\}
\end{aligned}`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Hangi Uzayda Yaşıyorlar?',
        body: [
          String.raw`En sık yapılan kavramsal hata çekirdek ve görüntü vektörlerinin boyutunu karıştırmaktır. $T : \mathbb{R}^3 \to \mathbb{R}^2$ verildiğinde $\text{Çek}\,T$ bir girdi kümesidir, yani $\mathbb{R}^3$ uzayının alt uzayıdır (vektörleri 3 bileşenlidir). $\text{Gör}\,T$ ise bir çıktı kümesidir, yani $\mathbb{R}^2$ uzayının alt uzayıdır (vektörleri 2 bileşenlidir).`,
        ],
      },
      {
        type: 'heading',
        text: 'Neden ikisi de alt uzaydır? (Tam kanıtlar)',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Teorem: Çekirdek, Tanım Uzayının Bir Alt Uzayıdır',
        body: [
          String.raw`$T : V \to W$ lineer ise $\text{Çek}\,T \le V$ olur.`,
          String.raw`1. Boş değildir: $T(\mathbf{0}_V) = \mathbf{0}_W$ olduğundan $\mathbf{0}_V \in \text{Çek}\,T$.`,
          String.raw`2. Toplamaya göre kapalıdır: $\mathbf{x}, \mathbf{y} \in \text{Çek}\,T$ olsun. O halde $T(\mathbf{x}) = \mathbf{0}_W$ ve $T(\mathbf{y}) = \mathbf{0}_W$ olur. Lineerlikle $T(\mathbf{x} + \mathbf{y}) = T(\mathbf{x}) + T(\mathbf{y}) = \mathbf{0}_W + \mathbf{0}_W = \mathbf{0}_W$, dolayısıyla $\mathbf{x} + \mathbf{y} \in \text{Çek}\,T$.`,
          String.raw`3. Skaler çarpıma göre kapalıdır: $\mathbf{x} \in \text{Çek}\,T$ ve $c \in \mathbb{R}$ için $T(c\mathbf{x}) = c\,T(\mathbf{x}) = c\,\mathbf{0}_W = \mathbf{0}_W$, yani $c\mathbf{x} \in \text{Çek}\,T$.`,
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Teorem: Görüntü, Değer Uzayının Bir Alt Uzayıdır',
        body: [
          String.raw`$T : V \to W$ lineer ise $\text{Gör}\,T \le W$ olur.`,
          String.raw`1. Boş değildir: $\mathbf{0}_W = T(\mathbf{0}_V)$ olduğundan $\mathbf{0}_W \in \text{Gör}\,T$.`,
          String.raw`2. Toplamaya göre kapalıdır: $\mathbf{y}_1, \mathbf{y}_2 \in \text{Gör}\,T$ ise $T(\mathbf{x}_1) = \mathbf{y}_1$ ve $T(\mathbf{x}_2) = \mathbf{y}_2$ olacak şekilde $\mathbf{x}_1, \mathbf{x}_2 \in V$ vardır. Lineerlikle $\mathbf{y}_1 + \mathbf{y}_2 = T(\mathbf{x}_1) + T(\mathbf{x}_2) = T(\mathbf{x}_1 + \mathbf{x}_2) \in \text{Gör}\,T$.`,
          String.raw`3. Skaler çarpıma göre kapalıdır: $\mathbf{y}_1 = T(\mathbf{x}_1) \in \text{Gör}\,T$ ve $c \in \mathbb{R}$ için $c\mathbf{y}_1 = c\,T(\mathbf{x}_1) = T(c\mathbf{x}_1) \in \text{Gör}\,T$.`,
        ],
      },
      {
        type: 'heading',
        text: 'Bire-birlik (sıfır bilgi kaybı) ölçütü',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Bire-birlik Testi (Gerek ve Yeter Koşul)',
        body: [
          String.raw`Bir $T : V \to W$ lineer dönüşümünün bire-bir olması için gerek ve yeter koşul $\text{Çek}\,T = \{\mathbf{0}_V\}$ olmasıdır.`,
          String.raw`Kanıt ($\Rightarrow$): $T$ bire-bir olsun ve $\mathbf{x} \in \text{Çek}\,T$ alalım. Tanım gereği $T(\mathbf{x}) = \mathbf{0}_W$. Ayrıca $T$ lineer olduğundan $T(\mathbf{0}_V) = \mathbf{0}_W$. Dolayısıyla $T(\mathbf{x}) = T(\mathbf{0}_V)$ olur; bire-birlik gereği $\mathbf{x} = \mathbf{0}_V$ çıkar. Yani $\text{Çek}\,T = \{\mathbf{0}_V\}$.`,
          String.raw`Kanıt ($\Leftarrow$): $\text{Çek}\,T = \{\mathbf{0}_V\}$ olsun ve $T(\mathbf{x}_1) = T(\mathbf{x}_2)$ eşitliğini sağlayan $\mathbf{x}_1, \mathbf{x}_2 \in V$ alalım. Lineerlikle $T(\mathbf{x}_1 - \mathbf{x}_2) = T(\mathbf{x}_1) - T(\mathbf{x}_2) = \mathbf{0}_W$, yani $\mathbf{x}_1 - \mathbf{x}_2 \in \text{Çek}\,T = \{\mathbf{0}_V\}$ olur. Buradan $\mathbf{x}_1 - \mathbf{x}_2 = \mathbf{0}_V$, yani $\mathbf{x}_1 = \mathbf{x}_2$ elde edilir.`,
        ],
        latex: String.raw`T \text{ bire-birdir} \iff \text{Çek}\,T = \{\mathbf{0}_V\}`,
      },
      {
        type: 'paragraph',
        text: String.raw`Çekirdekte sıfırdan farklı bir $\mathbf{k}$ vektörü bulunuyorsa neden mutlaka çakışma yaşandığını tek satırda görebiliriz: herhangi bir $\mathbf{x}$ için $\mathbf{x} + \mathbf{k} \ne \mathbf{x}$ olduğu halde $T(\mathbf{x} + \mathbf{k}) = T(\mathbf{x}) + T(\mathbf{k}) = T(\mathbf{x}) + \mathbf{0}_W = T(\mathbf{x})$ olur. Ders notundaki $T(x, y, z) = (x + y,\; x + z)$ örneğinde $\mathbf{k} = (1, -1, -1) \in \text{Çek}\,T$ vektörüdür. Gerçekten $(1, 2, 3)$ ile $(1, 2, 3) + (1, -1, -1) = (2, 1, 2)$ farklı vektörlerdir ama ikisi de $(3, 4)$ noktasına gider.`,
      },
      {
        type: 'heading',
        text: 'Boyut (Rank-Nullity) teoremi',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Boyut Teoremi (Rank-Nullity)',
        body: [
          String.raw`$T : V \to W$ bir lineer dönüşüm ve $V$ sonlu boyutlu ise girdi uzayının boyutu her zaman kaybolan (çekirdek) ve korunan (görüntü) boyutların toplamına eşittir.`,
          String.raw`Sezgisel gerekçe: $\text{Çek}\,T$ için $\{\mathbf{u}_1, \dots, \mathbf{u}_k\}$ tabanını seçip bunu $V$ uzayının $\{\mathbf{u}_1, \dots, \mathbf{u}_k, \mathbf{v}_1, \dots, \mathbf{v}_r\}$ tabanına genişlettiğimizde (yani $\dim V = k + r$), ilk $k$ vektör sıfıra gider; kalan $r$ vektörün görüntüleri $\{T(\mathbf{v}_1), \dots, T(\mathbf{v}_r)\}$ ise $\text{Gör}\,T$ uzayının lineer bağımsız bir tabanını oluşturur.`,
        ],
        latex: String.raw`\dim(V) = \dim(\text{Çek}\,T) + \dim(\text{Gör}\,T)`,
      },
      {
        type: 'table',
        headers: [String.raw`Boyut Koşulu ($T : V \to W$)`, 'Zorunlu Sonuç', 'Sebep (Rank-Nullity ile)'],
        rows: [
          [String.raw`$\dim(V) > \dim(W)$`, 'Bire-bir olamaz', String.raw`$\dim(\text{Gör}\,T) \le \dim(W) < \dim(V) \implies \dim(\text{Çek}\,T) \ge 1$.`],
          [String.raw`$\dim(V) < \dim(W)$`, 'Örten olamaz', String.raw`$\dim(\text{Gör}\,T) \le \dim(V) < \dim(W)$.`],
          [String.raw`$\dim(V) = \dim(W)$`, String.raw`Bire-bir $\iff$ Örten`, String.raw`$\dim(\text{Çek}\,T) = 0 \iff \dim(\text{Gör}\,T) = \dim(W)$.`],
        ],
        caption: String.raw`Sonlu boyutlu uzaylar arasında özellikle $\dim(V) = \dim(W)$ olduğunda bire-birlik ve örtenlik birbirine denktir; tek birini göstermek izomorfizma için yeterlidir.`,
      },
      {
        type: 'heading',
        text: 'Polinom ve matris uzaylarında çekirdek ve görüntü',
      },
      {
        type: 'paragraph',
        text: String.raw`$\mathbb{R}^n$ dışındaki uzaylarda boyut teoremi aynı güçle çalışır. Polinomlarda $D : P_3(\mathbb{R}) \to P_2(\mathbb{R})$, $D(p) = p'$ türev dönüşümü için $\dim(P_3) = 4$ olduğunu hatırlayalım: türevi sıfır olan polinomlar yalnızca sabitlerdir ($\text{Çek}\,D = \text{span}\{1\}$, boyut $1$), en çok 2. dereceden her polinom ise bir integral alınarak üretilebildiğinden $\text{Gör}\,D = P_2(\mathbb{R})$ (boyut $3$) ve $4 = 1 + 3$ eşitliği sağlanır. Matrislerde ise iz fonksiyoneli $\text{iz} : M_{2\times 2}(\mathbb{R}) \to \mathbb{R}$ örtendir ($\dim(\text{Gör}\,\text{iz}) = 1$), dolayısıyla izi sıfır olan $2 \times 2$ matrislerin alt uzayı mutlaka $4 - 1 = 3$ boyutludur. Benzer şekilde simetrik parçayı alan $S(A) = \frac{1}{2}(A + A^T)$ dönüşümünde ters-simetrik matrisler çekirdeği ($\dim 1$), simetrik matrisler görüntüyü ($\dim 3$) oluşturur ve $4 = 1 + 3$ dengesi korunur.`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Çekirdek ve Görüntü Bulma Reçetesi',
        body: [
          String.raw`1. $\text{Çek}\,T$ tabanı için $T(\mathbf{x}) = \mathbf{0}_W$ homojen sistemini çözün; serbest değişkenlere parametre verip vektörleri ayırarak tabanı okuyun.`,
          String.raw`2. $\text{Gör}\,T$ tabanı için çıktıyı değişken katsayılarına göre vektörlerin lineer kombinasyonu olarak yazın (veya $T$ dönüşümünü $V$ taban vektörlerine uygulayın); geren bu kümeden satır indirgeme yoluyla lineer bağımsız bir alt küme seçin.`,
          String.raw`3. Sağlama yapın: $\dim(\text{Çek}\,T) + \dim(\text{Gör}\,T)$ toplamı $\dim(V)$ çıkmıyorsa (özellikle $\dim(P_n) = n + 1$ ve $\dim(M_{m\times n}) = mn$ değerlerini kontrol edin) ara işlemlerde hata vardır.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch6-t2-ex-01',
        title: 'R³ → R² Dönüşümünde Çekirdek, Görüntü ve Boyut Teoremi',
        problem: String.raw`$T : \mathbb{R}^3 \to \mathbb{R}^2$, $T(x, y, z) = (x - y,\; y + z)$ lineer dönüşümünün çekirdek ve görüntü uzaylarına birer taban bulunuz, Rank-Nullity teoremini doğrulayınız ve $T$ dönüşümünün bire-bir olup olmadığını belirleyiniz.`,
        steps: [
          String.raw`Çekirdek için $T(x, y, z) = (0, 0)$ sistemini kurarız: $x - y = 0$ ve $y + z = 0$. Buradan $x = y$ ve $z = -y$ elde edilir.`,
          String.raw`Serbest değişkene $y = t \in \mathbb{R}$ dersek $(x, y, z) = (t, t, -t) = t(1, 1, -1)$ olur. Böylece $\text{Çek}\,T$ tabanı $\{(1, 1, -1)\}$ ve $\dim(\text{Çek}\,T) = 1$ bulunur.`,
          String.raw`Bire-birlik testi: $\text{Çek}\,T$ sıfırdan farklı vektörler içerdiğinden ($\text{Çek}\,T \ne \{\mathbf{0}\}$) $T$ bire-bir değildir.`,
          String.raw`Görüntü için çıktıyı değişkenlere göre ayırırız: $(x - y,\; y + z) = x(1, 0) + y(-1, 1) + z(0, 1)$. Burada $(-1, 1) = -(1, 0) + (0, 1)$ olduğundan $(1, 0)$ ve $(0, 1)$ bağımsız olarak tüm $\mathbb{R}^2$ uzayını gerer; taban $\{(1, 0), (0, 1)\}$ ve $\dim(\text{Gör}\,T) = 2$ olur.`,
          String.raw`Boyut teoremi sağlaması: $\dim(\mathbb{R}^3) = 3 = 1 + 2 = \dim(\text{Çek}\,T) + \dim(\text{Gör}\,T)$.`,
        ],
        finalAnswer: String.raw`Taban($\text{Çek}\,T$) $= \{(1, 1, -1)\}$, Taban($\text{Gör}\,T$) $= \{(1, 0), (0, 1)\}$, $3 = 1 + 2$; bire-bir değildir.`,
      },
      {
        id: 'ch6-t2-ex-02',
        title: 'Satır İndirgeme ile R⁴ → R³ Görüntü ve Çekirdek Tabanı',
        problem: String.raw`$T : \mathbb{R}^4 \to \mathbb{R}^3$, $T(x, y, z, u) = (x + y,\; z + u,\; x + z)$ lineer dönüşümü için $\text{Gör}\,T$ ve $\text{Çek}\,T$ tabanlarını bulunuz ve boyut teoremini doğrulayınız.`,
        steps: [
          String.raw`Görüntü vektörünü değişkenlere göre ayırırız: $(x+y,\; z+u,\; x+z) = x(1, 0, 1) + y(1, 0, 0) + z(0, 1, 1) + u(0, 1, 0)$. Bu 4 vektör $\mathbb{R}^3$ içinde olduğundan bağımlıdır.`,
          String.raw`Vektörleri satır yaparak basamak biçime indirgeriz: $\begin{bmatrix} 1 & 0 & 1 \\ 1 & 0 & 0 \\ 0 & 1 & 1 \\ 0 & 1 & 0 \end{bmatrix} \xrightarrow{R_2 \leftarrow R_2 - R_1,\; R_2 \leftrightarrow R_3} \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & -1 \\ 0 & 1 & 0 \end{bmatrix} \xrightarrow{R_4 \leftarrow R_4 - R_2} \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & -1 \\ 0 & 0 & -1 \end{bmatrix} \xrightarrow{R_4 \leftarrow R_4 - R_3,\; R_3 \leftarrow -R_3} \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix}$.`,
          String.raw`Sıfırdan farklı 3 satır $\text{Gör}\,T$ için bir tabandır: $\{(1, 0, 1), (0, 1, 1), (0, 0, 1)\}$. Dolayısıyla $\dim(\text{Gör}\,T) = 3$ ve $\text{Gör}\,T = \mathbb{R}^3$ ($T$ örtendir).`,
          String.raw`Çekirdek için $x + y = 0$, $z + u = 0$, $x + z = 0$ sistemini çözeriz (not: kaynak PDF s. 157 çıktısındaki baskı hatası olan $n + i = 0$ ifadesi $z + u = 0$ demektir). Serbest değişken $u$ seçilirse $z = -u$, $x = -z = u$ ve $y = -x = -u$ olur.`,
          String.raw`Böylece $(x, y, z, u) = u(1, -1, -1, 1)$ bulunur; taban $\{(1, -1, -1, 1)\}$ ve $\dim(\text{Çek}\,T) = 1$ olur. Sağlama: $T(1, -1, -1, 1) = (0, 0, 0)$ ve $\dim(\mathbb{R}^4) = 4 = 1 + 3$.`,
        ],
        finalAnswer: String.raw`Taban($\text{Gör}\,T$) $= \{(1, 0, 1), (0, 1, 1), (0, 0, 1)\}$ ($\dim = 3$), Taban($\text{Çek}\,T$) $= \{(1, -1, -1, 1)\}$ ($\dim = 1$); $4 = 3 + 1$.`,
      },
      {
        id: 'ch6-t2-ex-03',
        title: 'Polinom Uzayında Türev Operatörü',
        problem: String.raw`$D : P_3(\mathbb{R}) \to P_2(\mathbb{R})$, $D(p(x)) = p'(x)$ lineer dönüşümünün çekirdek ve görüntü uzaylarına birer taban bulunuz ve boyut teoremini doğrulayınız.`,
        steps: [
          String.raw`Keyfi bir $p(x) = a_0 + a_1 x + a_2 x^2 + a_3 x^3 \in P_3(\mathbb{R})$ için $D(p(x)) = a_1 + 2a_2 x + 3a_3 x^2$ olur.`,
          String.raw`Çekirdek koşulu $D(p(x)) = 0$ (sıfır polinomu) tüm katsayıların sıfır olmasını gerektirir: $a_1 = 0$, $2a_2 = 0 \implies a_2 = 0$, $3a_3 = 0 \implies a_3 = 0$. Sabit terim $a_0 \in \mathbb{R}$ serbesttir.`,
          String.raw`Böylece $\text{Çek}\,D = \{a_0 \mid a_0 \in \mathbb{R}\} = \text{span}\{1\}$ olur. Tabanı $\{1\}$ ve $\dim(\text{Çek}\,D) = 1$ olduğundan $D$ bire-bir değildir (örneğin $D(x^2 + 5) = D(x^2 - 3) = 2x$).`,
          String.raw`Görüntü için herhangi bir $b_0 + b_1 x + b_2 x^2 \in P_2(\mathbb{R})$ polinomu $p(x) = b_0 x + \frac{b_1}{2}x^2 + \frac{b_2}{3}x^3 \in P_3(\mathbb{R})$ polinomunun türevidir. Dolayısıyla $\text{Gör}\,D = P_2(\mathbb{R})$, tabanı $\{1, x, x^2\}$ ve $\dim(\text{Gör}\,D) = 3$ olur.`,
          String.raw`Boyut teoremi sağlaması ($\dim(P_n) = n + 1$): $\dim(P_3(\mathbb{R})) = 4 = 1 + 3$.`,
        ],
        finalAnswer: String.raw`Taban($\text{Çek}\,D$) $= \{1\}$ ($\dim = 1$), Taban($\text{Gör}\,D$) $= \{1, x, x^2\}$ ($\dim = 3$); $4 = 1 + 3$.`,
      },
      {
        id: 'ch6-t2-ex-04',
        title: 'Matris Uzayında Ters-Simetrik Parça Dönüşümü',
        problem: String.raw`$T : M_{2\times 2}(\mathbb{R}) \to M_{2\times 2}(\mathbb{R})$, $T(A) = A - A^T$ dönüşümünün lineer olduğunu gösteriniz; çekirdek ve görüntü uzaylarına birer taban bulup boyut teoremini doğrulayınız.`,
        steps: [
          String.raw`Lineerlik: $T(c_1 A + c_2 B) = (c_1 A + c_2 B) - (c_1 A + c_2 B)^T = c_1(A - A^T) + c_2(B - B^T) = c_1 T(A) + c_2 T(B)$ olduğundan $T$ lineerdir.`,
          String.raw`$A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$ için açık ifadeyi yazarız: $T(A) = \begin{bmatrix} a & b \\ c & d \end{bmatrix} - \begin{bmatrix} a & c \\ b & d \end{bmatrix} = \begin{bmatrix} 0 & b - c \\ c - b & 0 \end{bmatrix} = (b - c)\begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix}$.`,
          String.raw`Çekirdek: $T(A) = 0 \iff b - c = 0 \iff b = c$ (yani simetrik $2 \times 2$ matrisler). Bu durumda $A = a\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix} + d\begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix} + b\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$ yazılır.`,
          String.raw`Bu üç matris lineer bağımsızdır; dolayısıyla $\dim(\text{Çek}\,T) = 3$.`,
          String.raw`Görüntü: her çıktı $\begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix}$ matrisinin bir skaler katıdır (ters-simetrik matrisler). Tabanı $\left\{\begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix}\right\}$ ve $\dim(\text{Gör}\,T) = 1$ olur. Sağlama: $\dim(M_{2\times 2}(\mathbb{R})) = 4 = 3 + 1$.`,
        ],
        finalAnswer: String.raw`Taban($\text{Çek}\,T$) $= \left\{\begin{bmatrix}1&0\\0&0\end{bmatrix}, \begin{bmatrix}0&0\\0&1\end{bmatrix}, \begin{bmatrix}0&1\\1&0\end{bmatrix}\right\}$ ($\dim = 3$), Taban($\text{Gör}\,T$) $= \left\{\begin{bmatrix}0&1\\-1&0\end{bmatrix}\right\}$ ($\dim = 1$); $4 = 3 + 1$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch6-t2-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$T : \mathbb{R}^2 \to \mathbb{R}^3$, $T(x, y) = (x + y,\; x - y,\; 2y)$ dönüşümünün bire-bir olup olmadığını çekirdeğini bularak belirleyiniz.`,
        steps: [
          String.raw`Bire-birlik ölçütü gereği $T(x, y) = (0, 0, 0)$ sistemini çözeriz: $x + y = 0$, $x - y = 0$ ve $2y = 0$.`,
          String.raw`Üçüncü denklemden $y = 0$ bulunur. İlk denklemde yerine koyunca $x = 0$ elde edilir (ikinci denklem de sağlanır).`,
          String.raw`Sıfıra giden tek vektör $(0, 0)$ olduğundan $\text{Çek}\,T = \{\mathbf{0}\}$ ve $T$ bire-birdir.`,
        ],
        answer: String.raw`Evet, bire-birdir ($\text{Çek}\,T = \{(0, 0)\}$).`,
      },
      {
        id: 'ch6-t2-try-02',
        difficulty: 'Temel',
        prompt: String.raw`$T : \mathbb{R}^3 \to \mathbb{R}$, $T(x, y, z) = x + 2y + 3z$ lineer dönüşümünün $\text{Çek}\,T$ ve $\text{Gör}\,T$ uzaylarına birer taban yazıp boyut teoremini doğrulayınız.`,
        steps: [
          String.raw`$x + 2y + 3z = 0$ denkleminden $x = -2y - 3z$ bulunur. Serbest değişkenlere $y = s$ ve $z = t$ verirsek $(x, y, z) = (-2s - 3t,\; s,\; t) = s(-2, 1, 0) + t(-3, 0, 1)$ olur.`,
          String.raw`$(-2, 1, 0)$ ve $(-3, 0, 1)$ birbirinin katı olmadığından lineer bağımsızdır; $\dim(\text{Çek}\,T) = 2$.`,
          String.raw`$T(1, 0, 0) = 1 \ne 0$ olduğundan $\text{Gör}\,T = \mathbb{R}$, tabanı $\{1\}$ ve $\dim(\text{Gör}\,T) = 1$ olur. Boyut teoremi: $3 = 2 + 1$.`,
        ],
        answer: String.raw`Taban($\text{Çek}\,T$) $= \{(-2, 1, 0), (-3, 0, 1)\}$, Taban($\text{Gör}\,T$) $= \{1\}$; $3 = 2 + 1$.`,
      },
      {
        id: 'ch6-t2-try-03',
        difficulty: 'Orta',
        prompt: String.raw`$T : P_2(\mathbb{R}) \to \mathbb{R}^2$, $T(p) = \big(p(0),\; p(1)\big)$ dönüşümünün çekirdek ve görüntü uzaylarına birer taban bulunuz ve boyut teoremini doğrulayınız.`,
        steps: [
          String.raw`$p(x) = a + bx + cx^2$ için $T(p) = (a,\; a + b + c)$ olur.`,
          String.raw`Çekirdek için $a = 0$ ve $a + b + c = 0 \implies b = -c$ bulunur. Böylece $p(x) = -cx + cx^2 = c(x^2 - x)$ olur; taban $\{x^2 - x\}$ ve $\dim(\text{Çek}\,T) = 1$.`,
          String.raw`Görüntü için $T(1) = (1, 1)$ ve $T(x) = (0, 1)$ lineer bağımsız iki vektördür; $\mathbb{R}^2$ uzayını gererler ($\dim(\text{Gör}\,T) = 2$). Sağlama: $\dim(P_2(\mathbb{R})) = 3 = 1 + 2$.`,
        ],
        answer: String.raw`Taban($\text{Çek}\,T$) $= \{x^2 - x\}$ ($\dim = 1$), $\text{Gör}\,T = \mathbb{R}^2$ ($\dim = 2$); $3 = 1 + 2$.`,
      },
      {
        id: 'ch6-t2-try-04',
        difficulty: 'Orta',
        prompt: String.raw`Boyut teoremini kullanarak şu iki soruyu yanıtlayınız: (a) Bir $T : \mathbb{R}^5 \to \mathbb{R}^3$ lineer dönüşümü bire-bir olabilir mi? (b) Bir $S : \mathbb{R}^3 \to \mathbb{R}^5$ lineer dönüşümü örten olabilir mi?`,
        steps: [
          String.raw`(a) $\text{Gör}\,T \le \mathbb{R}^3$ olduğundan $\dim(\text{Gör}\,T) \le 3$. Boyut teoreminden $\dim(\text{Çek}\,T) = 5 - \dim(\text{Gör}\,T) \ge 5 - 3 = 2 > 0$. Çekirdek sıfır uzayından büyük olduğu için $T$ bire-bir olamaz.`,
          String.raw`(b) $\dim(\text{Gör}\,S) = 3 - \dim(\text{Çek}\,S) \le 3 < 5 = \dim(\mathbb{R}^5)$ olduğundan $\text{Gör}\,S$ hiçbir zaman tüm $\mathbb{R}^5$ uzayına eşit olamaz; $S$ örten olamaz.`,
        ],
        answer: String.raw`Her iki sorunun yanıtı da hayırdır: $T$ bire-bir olamaz ($\dim(\text{Çek}\,T) \ge 2$) ve $S$ örten olamaz ($\dim(\text{Gör}\,S) \le 3$).`,
      },
      {
        id: 'ch6-t2-try-05',
        difficulty: 'İleri',
        prompt: String.raw`İz fonksiyoneli $T : M_{2\times 2}(\mathbb{R}) \to \mathbb{R}$, $T\begin{bmatrix} a & b \\ c & d \end{bmatrix} = a + d$ için $\text{Çek}\,T$ uzayına bir taban bulunuz ve boyut teoremini doğrulayınız.`,
        steps: [
          String.raw`$T(A) = 0 \iff a + d = 0 \iff d = -a$ olur; $b$ ve $c$ serbesttir.`,
          String.raw`Matrisi serbest parametrelere göre ayırırız: $\begin{bmatrix} a & b \\ c & -a \end{bmatrix} = a\begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix} + b\begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix} + c\begin{bmatrix} 0 & 0 \\ 1 & 0 \end{bmatrix}$. Bu üç matris lineer bağımsızdır ve $\dim(\text{Çek}\,T) = 3$.`,
          String.raw`$T\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix} = 1 \ne 0$ olduğundan $\text{Gör}\,T = \mathbb{R}$ ($\dim(\text{Gör}\,T) = 1$). Sağlama: $\dim(M_{2\times 2}(\mathbb{R})) = 4 = 3 + 1$.`,
        ],
        answer: String.raw`Taban($\text{Çek}\,T$) $= \left\{\begin{bmatrix}1&0\\0&-1\end{bmatrix}, \begin{bmatrix}0&1\\0&0\end{bmatrix}, \begin{bmatrix}0&0\\1&0\end{bmatrix}\right\}$, $\dim(\text{Gör}\,T) = 1$; $4 = 3 + 1$.`,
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
        type: 'heading',
        text: 'Mevcut dönüşümlerden yeni dönüşümler üretmek',
      },
      {
        type: 'paragraph',
        text: String.raw`Lineer dönüşümler yalnızca tek başlarına incelenen nesneler değildir; onları tıpkı vektörler gibi toplayabilir, bir reel sayıyla ölçekleyebilir ve birinin çıktısını doğrudan diğerinin girdisine bağlayarak zincir (bileşke) kurabiliriz. Hatta aynı $V$ uzayından aynı $W$ uzayına giden tüm lineer dönüşümlerin kümesi, noktasal toplama ve skaler çarpım altında başlı başına bir vektör uzayı oluşturur.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Toplam, Fark ve Skaler Çarpım',
        body: [
          String.raw`$T, S : V \to W$ aynı tanım ve değer uzayına sahip iki lineer dönüşüm ve $c \in \mathbb{R}$ bir skaler olsun. Noktasal toplama/çıkarma ve skalerle çarpma işlemleri aşağıdaki gibi tanımlanır:`,
        ],
        latex: String.raw`\begin{aligned}
(T \pm S)(\mathbf{x}) &= T(\mathbf{x}) \pm S(\mathbf{x}) \\
(cT)(\mathbf{x}) &= c\,T(\mathbf{x})
\end{aligned}`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'T + S ve cT Neden Yine Lineerdir?',
        body: [
          String.raw`Keyfi $\mathbf{x}, \mathbf{y} \in V$ ve $k \in \mathbb{R}$ için:`,
          String.raw`Toplam: $(T + S)(\mathbf{x} + \mathbf{y}) = T(\mathbf{x} + \mathbf{y}) + S(\mathbf{x} + \mathbf{y}) = T(\mathbf{x}) + T(\mathbf{y}) + S(\mathbf{x}) + S(\mathbf{y}) = (T + S)(\mathbf{x}) + (T + S)(\mathbf{y})$. Ayrıca $(T + S)(k\mathbf{x}) = T(k\mathbf{x}) + S(k\mathbf{x}) = k\,T(\mathbf{x}) + k\,S(\mathbf{x}) = k(T + S)(\mathbf{x})$.`,
          String.raw`Skaler kat: $(cT)(\mathbf{x} + \mathbf{y}) = c\,T(\mathbf{x} + \mathbf{y}) = c\big(T(\mathbf{x}) + T(\mathbf{y})\big) = (cT)(\mathbf{x}) + (cT)(\mathbf{y})$ ve $(cT)(k\mathbf{x}) = c\,T(k\mathbf{x}) = c\big(k\,T(\mathbf{x})\big) = k\big(c\,T(\mathbf{x})\big) = k(cT)(\mathbf{x})$.`,
        ],
      },
      {
        type: 'heading',
        text: 'Bileşke dönüşüm (S ∘ T) ve ara uzay uyumu',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Lineer Dönüşümlerin Bileşkesi',
        body: [
          String.raw`$T : V \to W$ ve $S : W \to U$ birer lineer dönüşüm olsun. $T$ dönüşümünün ürettiği çıktıyı doğrudan $S$ dönüşümüne girdi olarak veren yeni $S \circ T : V \to U$ fonksiyonuna bileşke dönüşüm denir.`,
          String.raw`Okuma yönü her zaman sağdan soladır: önce sağdaki $T$ uygulanır, ardından elde edilen $T(\mathbf{x}) \in W$ vektörüne soldaki $S$ uygulanır.`,
        ],
        latex: String.raw`(S \circ T)(\mathbf{x}) = S\big(T(\mathbf{x})\big), \qquad V \xrightarrow{\;T\;} W \xrightarrow{\;S\;} U`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'İki Lineer Dönüşümün Bileşkesi Lineerdir',
        body: [
          String.raw`Keyfi $\mathbf{x}_1, \mathbf{x}_2 \in V$ ve $c_1, c_2 \in \mathbb{R}$ alalım. Önce $T$ sonra $S$ lineerliğini kullanarak tek satırda doğrulayabiliriz:`,
        ],
        latex: String.raw`\begin{aligned}
(S \circ T)(c_1\mathbf{x}_1 + c_2\mathbf{x}_2) &= S\big(T(c_1\mathbf{x}_1 + c_2\mathbf{x}_2)\big) \\
&= S\big(c_1 T(\mathbf{x}_1) + c_2 T(\mathbf{x}_2)\big) \\
&= c_1 S\big(T(\mathbf{x}_1)\big) + c_2 S\big(T(\mathbf{x}_2)\big) \\
&= c_1 (S \circ T)(\mathbf{x}_1) + c_2 (S \circ T)(\mathbf{x}_2)
\end{aligned}`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Ara Uzay Eşleşmeden Bileşke Yazılamaz',
        body: [
          String.raw`$S \circ T$ bileşkesinin tanımlı olması için sağdaki $T$ dönüşümünün değer uzayı ile soldaki $S$ dönüşümünün tanım uzayı aynı olmalıdır. Örneğin $T : \mathbb{R}^2 \to \mathbb{R}^3$ ve $S : \mathbb{R}^3 \to \mathbb{R}^4$ ise $S \circ T : \mathbb{R}^2 \to \mathbb{R}^4$ tanımlıdır (ara uzay $\mathbb{R}^3$ eşleşir), ancak $T \circ S$ tanımsızdır çünkü $S$ çıktıları $\mathbb{R}^4$ içindedir ve $T$ yalnızca $\mathbb{R}^2$ girdilerini kabul eder.`,
        ],
      },
      {
        type: 'heading',
        text: 'Sıra neden önemlidir ve operatör kuvvetleri nedir?',
      },
      {
        type: 'paragraph',
        text: String.raw`Hem $S \circ T$ hem $T \circ S$ tanımlı olduğunda bile genellikle $S \circ T \ne T \circ S$ çıkar. Bunu $\mathbb{R}^2$ düzleminde somut olarak görelim: $P(x, y) = (x, 0)$ ($x$-eksenine izdüşüm) ve $R(x, y) = (-y, x)$ ($90^\circ$ sola döndürme) seçelim. Önce izdüşüm sonra döndürme uyguladığımızda $(R \circ P)(x, y) = R(x, 0) = (0, x)$ elde edilir. Sırayı tersine çevirip önce döndürür sonra izdüşüm alırsak $(P \circ R)(x, y) = P(-y, x) = (-y, 0)$ çıkar. Özellikle $(1, 0)$ noktası $R \circ P$ altında $(0, 1)$ noktasına giderken $P \circ R$ altında $(0, 0)$ noktasına ezilir. Aynı uzaydan kendisine giden ($T : V \to V$) operatörlerde kendisiyle tekrar tekrar bileşke kurularak kuvvetler tanımlanır: $T^0 = I_V$, $T^2 = T \circ T$ ve $T^3 = T \circ T \circ T$.`,
      },
      {
        type: 'heading',
        text: 'Terslenebilir lineer dönüşümler ve ters kuralı',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Ters Dönüşümün Varlığı, Lineerliği ve Bileşke Tersi',
        body: [
          String.raw`$T : V \to W$ lineer dönüşümü hem bire-bir hem örten (bijektif) ise $T^{-1} \circ T = I_V$ ve $T \circ T^{-1} = I_W$ koşullarını sağlayan tek bir ters fonksiyon $T^{-1} : W \to V$ vardır. (Sonlu boyutlu uzaylarda $\dim(V) = \dim(W)$ ise yalnızca $\text{Çek}\,T = \{\mathbf{0}_V\}$ kontrolü yeterlidir.)`,
          String.raw`$T^{-1}$ otomatik olarak lineerdir: keyfi $\mathbf{y}_1 = T(\mathbf{x}_1)$ ve $\mathbf{y}_2 = T(\mathbf{x}_2)$ için $T(c_1\mathbf{x}_1 + c_2\mathbf{x}_2) = c_1\mathbf{y}_1 + c_2\mathbf{y}_2$ olduğundan her iki yana $T^{-1}$ uygulanırsa $T^{-1}(c_1\mathbf{y}_1 + c_2\mathbf{y}_2) = c_1 T^{-1}(\mathbf{y}_1) + c_2 T^{-1}(\mathbf{y}_2)$ elde edilir.`,
          String.raw`İki terslenebilir dönüşümün bileşkesinin tersi sırayı ters çevirerek alınır (çorap-ayakkabı kuralı): $(T^{-1} \circ S^{-1}) \circ (S \circ T) = T^{-1} \circ I_W \circ T = I_V$ ve benzer biçimde $(S \circ T) \circ (T^{-1} \circ S^{-1}) = I_U$.`,
        ],
        latex: String.raw`(S \circ T)^{-1} = T^{-1} \circ S^{-1}`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'İşlem ve Bileşke Kontrol Listesi',
        body: [
          String.raw`1. Toplam/fark almadan önce iki dönüşümün tanım ve değer uzaylarının birebir aynı olduğunu; bileşke almadan önce ara uzayların eşleştiğini kontrol edin.`,
          String.raw`2. Tek bir noktadaki $(S \circ T)(\mathbf{x}_0)$ değeri soruluyorsa genel formül çıkarmak yerine önce $T(\mathbf{x}_0)$ vektörünü bulun, ardından onu doğrudan $S$ içine yazın.`,
          String.raw`3. $T^2(x, y)$ ifadesi asla bileşenlerin karesi demek değildir; lineer cebirde her zaman $T(T(x, y))$ bileşkesini ifade eder.`,
          String.raw`4. $T^{-1}(\mathbf{y})$ kuralını bulmak için $T(\mathbf{x}) = \mathbf{y}$ denklemini kurup $\mathbf{x}$ bileşenlerini $\mathbf{y}$ cinsinden çözün; sonunda $T(T^{-1}(\mathbf{y})) = \mathbf{y}$ ile doğrulayın.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch6-t3-ex-01',
        title: 'Lineer Kombinasyon, S ∘ T ve T ∘ S Karşılaştırması',
        problem: String.raw`$T, S : \mathbb{R}^2 \to \mathbb{R}^2$ dönüşümleri $T(x, y) = (x + 2y,\; y - x)$ ve $S(x, y) = (3x,\; x + y)$ olarak veriliyor. $(2T - S)(1, 2)$, $(S \circ T)(x, y)$ ve $(T \circ S)(x, y)$ ifadelerini bulunuz.`,
        steps: [
          String.raw`$(1, 2)$ noktasındaki görüntüleri ayrı ayrı hesaplarız: $T(1, 2) = (1 + 4,\; 2 - 1) = (5, 1)$ ve $S(1, 2) = (3,\; 1 + 2) = (3, 3)$.`,
          String.raw`Noktasal tanımı uygularız: $(2T - S)(1, 2) = 2(5, 1) - (3, 3) = (10, 2) - (3, 3) = (7, -1)$.`,
          String.raw`Sağdan sola $(S \circ T)(x, y) = S(T(x, y)) = S(x + 2y,\; y - x)$ yazarız. $S(u, v) = (3u,\; u + v)$ kuralında $u = x + 2y$ ve $v = y - x$ koyarsak $(3x + 6y,\; 3y)$ bulunur.`,
          String.raw`Ters sırada $(T \circ S)(x, y) = T(S(x, y)) = T(3x,\; x + y) = \big(3x + 2(x + y),\; (x + y) - 3x\big) = (5x + 2y,\; -2x + y)$ elde edilir.`,
          String.raw`Karşılaştırma: $(S \circ T)(1, 0) = (3, 0) \ne (5, -2) = (T \circ S)(1, 0)$ olduğundan $S \circ T \ne T \circ S$.`,
        ],
        finalAnswer: String.raw`$(2T - S)(1, 2) = (7, -1)$, $(S \circ T)(x, y) = (3x + 6y,\; 3y)$ ve $(T \circ S)(x, y) = (5x + 2y,\; -2x + y)$.`,
      },
      {
        id: 'ch6-t3-ex-02',
        title: 'T² Operatörünün Çekirdeği, Görüntüsü ve Bileşke Değeri',
        problem: String.raw`$T, S : \mathbb{R}^3 \to \mathbb{R}^3$, $T(x, y, z) = (z, x, 0)$ ve $S(x, y, z) = (0, x, y)$ dönüşümleri için $T^2 = T \circ T$ kuralını, $\text{Çek}\,T^2$ ve $\text{Gör}\,T^2$ tabanlarını ve $(S \circ T)(1, 2, 3)$ değerini bulunuz.`,
        steps: [
          String.raw`Bileşke tanımıyla $T^2(x, y, z) = T\big(T(x, y, z)\big) = T(z, x, 0)$ olur. $T(a, b, c) = (c, a, 0)$ kuralında $(a, b, c) = (z, x, 0)$ yerine koyduğumuzda $T^2(x, y, z) = (0, z, 0)$ çıkar.`,
          String.raw`Çekirdek: $T^2(x, y, z) = (0, 0, 0) \implies (0, z, 0) = (0, 0, 0) \implies z = 0$. $x$ ve $y$ serbesttir, yani $\text{Çek}\,T^2 = \{(x, y, 0) \mid x, y \in \mathbb{R}\}$ ($xy$-düzlemi).`,
          String.raw`$(x, y, 0) = x(1, 0, 0) + y(0, 1, 0)$ ayrıştırmasından $\text{Çek}\,T^2$ tabanı $\{(1, 0, 0), (0, 1, 0)\}$ ve $\dim(\text{Çek}\,T^2) = 2$ bulunur.`,
          String.raw`Görüntü: $\text{Gör}\,T^2 = \{(0, z, 0) \mid z \in \mathbb{R}\}$ ($y$-ekseni). Tabanı $\{(0, 1, 0)\}$ ve $\dim(\text{Gör}\,T^2) = 1$ olur. Boyut sağlaması: $3 = 2 + 1$.`,
          String.raw`Tek nokta değeri: $(S \circ T)(1, 2, 3) = S\big(T(1, 2, 3)\big) = S(3, 1, 0) = (0, 3, 1)$.`,
        ],
        finalAnswer: String.raw`$T^2(x, y, z) = (0, z, 0)$, Taban($\text{Çek}\,T^2$) $= \{(1,0,0),(0,1,0)\}$, Taban($\text{Gör}\,T^2$) $= \{(0,1,0)\}$, $(S \circ T)(1, 2, 3) = (0, 3, 1)$.`,
      },
      {
        id: 'ch6-t3-ex-03',
        title: 'Ters Dönüşüm ve (S ∘ T)⁻¹ Hesabı',
        problem: String.raw`$T, S : \mathbb{R}^2 \to \mathbb{R}^2$, $T(x, y) = (2x + y,\; 3x + 2y)$ ve $S(x, y) = (x - y,\; y)$ dönüşümleri için $T^{-1}(u, v)$ kuralını bulunuz ve $(S \circ T)^{-1}(u, v) = (T^{-1} \circ S^{-1})(u, v)$ formülüyle bileşkenin tersini hesaplayınız.`,
        steps: [
          String.raw`Önce $T$ terslenebilir mi kontrol ederiz: $2x + y = 0$ ve $3x + 2y = 0$ sisteminden $y = -2x \implies 3x - 4x = 0 \implies x = 0, y = 0$. $\text{Çek}\,T = \{\mathbf{0}\}$ ve $\dim(\mathbb{R}^2) = \dim(\mathbb{R}^2)$ olduğundan $T$ bijektiftir.`,
          String.raw`$T^{-1}(u, v)$ için $u = 2x + y$ ve $v = 3x + 2y$ sistemini çözeriz: $2u - v = (4x + 2y) - (3x + 2y) = x$ ve $2v - 3u = (6x + 4y) - (6x + 3y) = y$. Böylece $T^{-1}(u, v) = (2u - v,\; -3u + 2v)$.`,
          String.raw`$S(x, y) = (u, v)$ için $u = x - y$ ve $v = y$ olduğundan $y = v$ ve $x = u + v$, yani $S^{-1}(u, v) = (u + v,\; v)$ elde edilir.`,
          String.raw`Sırayı ters çevirerek bileşke tersini hesaplarız: $(S \circ T)^{-1}(u, v) = T^{-1}\big(S^{-1}(u, v)\big) = T^{-1}(u + v,\; v) = \big(2(u + v) - v,\; -3(u + v) + 2v\big) = (2u + v,\; -3u - v)$.`,
          String.raw`Sağlama: $(S \circ T)(x, y) = S(2x + y,\; 3x + 2y) = (-x - y,\; 3x + 2y)$. Burada $(x, y) = (2u + v,\; -3u - v)$ yerine koyarsak $\big(-(2u+v)-(-3u-v),\; 3(2u+v)+2(-3u-v)\big) = (u, v)$ elde edilir.`,
        ],
        finalAnswer: String.raw`$T^{-1}(u, v) = (2u - v,\; -3u + 2v)$ ve $(S \circ T)^{-1}(u, v) = (2u + v,\; -3u - v)$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch6-t3-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$T : \mathbb{R}^3 \to \mathbb{R}^3$, $T(x, y, z) = (y, z, 0)$ dönüşümü için $T^2(x, y, z)$ ve $T^3(x, y, z)$ kurallarını bulunuz.`,
        steps: [
          String.raw`$T^2$ bileşenlerin karesi değil $T \circ T$ bileşkesidir: $T^2(x, y, z) = T(y, z, 0) = (z, 0, 0)$.`,
          String.raw`Bir kez daha uygularız: $T^3(x, y, z) = T\big(T^2(x, y, z)\big) = T(z, 0, 0) = (0, 0, 0)$. (Her uygulamada bileşenler sola kayıp sıfırlanır; $T^3$ sıfır dönüşümdür.)`,
        ],
        answer: String.raw`$T^2(x, y, z) = (z, 0, 0)$ ve $T^3(x, y, z) = (0, 0, 0)$.`,
      },
      {
        id: 'ch6-t3-try-02',
        difficulty: 'Temel',
        prompt: String.raw`$T, S : \mathbb{R}^2 \to \mathbb{R}^3$, $T(x, y) = (2x,\; x + y,\; y)$ ve $S(x, y) = (x - y,\; 3y,\; x)$ dönüşümleri için $(3T + S)(1, 2)$ ve $(T - 4S)(1, 1)$ değerlerini hesaplayınız.`,
        steps: [
          String.raw`$T(1, 2) = (2, 3, 2)$ ve $S(1, 2) = (-1, 6, 1)$ olduğundan $(3T + S)(1, 2) = 3(2, 3, 2) + (-1, 6, 1) = (6, 9, 6) + (-1, 6, 1) = (5, 15, 7)$.`,
          String.raw`$T(1, 1) = (2, 2, 1)$ ve $S(1, 1) = (0, 3, 1)$ olduğundan $(T - 4S)(1, 1) = (2, 2, 1) - 4(0, 3, 1) = (2, -10, -3)$.`,
        ],
        answer: String.raw`$(3T + S)(1, 2) = (5, 15, 7)$ ve $(T - 4S)(1, 1) = (2, -10, -3)$.`,
      },
      {
        id: 'ch6-t3-try-03',
        difficulty: 'Orta',
        prompt: String.raw`$T : \mathbb{R}^2 \to \mathbb{R}^3$, $T(x, y) = (x,\; y,\; x - y)$ ve $S : \mathbb{R}^3 \to \mathbb{R}^2$, $S(u, v, w) = (u + v,\; v + w)$ verilsin. $S \circ T$ ve $T \circ S$ bileşkelerinden hangileri tanımlıdır? Tanımlı olanların formülünü yazınız.`,
        steps: [
          String.raw`$S \circ T$ için $T$ çıktısı $\mathbb{R}^3$ ve $S$ girdisi $\mathbb{R}^3$ eşleşir: $S \circ T : \mathbb{R}^2 \to \mathbb{R}^2$ tanımlıdır. Formülü: $(S \circ T)(x, y) = S(x,\; y,\; x - y) = (x + y,\; x)$.`,
          String.raw`$T \circ S$ için $S$ çıktısı $\mathbb{R}^2$ ve $T$ girdisi $\mathbb{R}^2$ eşleşir: $T \circ S : \mathbb{R}^3 \to \mathbb{R}^3$ de tanımlıdır. Formülü: $(T \circ S)(u, v, w) = T(u + v,\; v + w) = (u + v,\; v + w,\; u - w)$.`,
          String.raw`İkisi de tanımlıdır ama farklı uzaylarda çalıştıkları için birbirine eşit olamazlar.`,
        ],
        answer: String.raw`İkisi de tanımlıdır: $(S \circ T)(x, y) = (x + y,\; x)$ ($\mathbb{R}^2 \to \mathbb{R}^2$) ve $(T \circ S)(u, v, w) = (u + v,\; v + w,\; u - w)$ ($\mathbb{R}^3 \to \mathbb{R}^3$).`,
      },
      {
        id: 'ch6-t3-try-04',
        difficulty: 'İleri',
        prompt: String.raw`$T : \mathbb{R}^3 \to \mathbb{R}^3$, $T(x, y, z) = (x + y,\; y + z,\; z)$ lineer dönüşümünün tersi $T^{-1}(u, v, w)$ kuralını bulunuz ve $T\big(T^{-1}(u, v, w)\big) = (u, v, w)$ eşitliğini doğrulayınız.`,
        steps: [
          String.raw`$u = x + y$, $v = y + z$, $w = z$ sistemini sondan başa doğru çözeriz: $z = w$.`,
          String.raw`İkinci denklemden $y = v - z = v - w$; ilk denklemden $x = u - y = u - (v - w) = u - v + w$ bulunur.`,
          String.raw`Doğrulama: $T(u - v + w,\; v - w,\; w) = \big((u - v + w) + (v - w),\; (v - w) + w,\; w\big) = (u, v, w)$.`,
        ],
        answer: String.raw`$T^{-1}(u, v, w) = (u - v + w,\; v - w,\; w)$.`,
      },
    ],
  },
];
