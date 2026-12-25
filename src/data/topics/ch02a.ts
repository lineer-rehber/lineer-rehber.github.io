import type { TopicContent } from '../../types/curriculum';

export const CH02A_TOPICS: TopicContent[] = [
  {
    id: 'ch2-t1',
    chapterId: 'ch2',
    number: '2.1',
    title: 'Lineer Denklem Kavramı',
    shortSummary: 'Doğrusal ve doğrusal olmayan denklemleri ayırt etme, çözüm kümesi ve parametreler.',
    pdfPages: 'PDF s. 34–35',
    blocks: [
      {
        type: 'paragraph',
        text: String.raw`Bir denkleme lineer (doğrusal) dememizin arkasında doğrudan geometrik bir görüntü vardır: bu denklemleri sağlayan noktaların oluşturduğu şekil hiçbir yerde eğilip bükülmez. İki boyutta ($\mathbb{R}^2$) bir doğru, üç boyutta ($\mathbb{R}^3$) düz bir düzlem, daha yüksek boyutlarda ise düz bir hiperdüzlem elde ederiz. Cebirsel tanım da tam olarak bu düzlüğü garanti altına alan kısıttır.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Lineer (Doğrusal) Denklem',
        body: [
          String.raw`$x_1, x_2, \dots, x_n$ bilinmeyenler; $a_1, a_2, \dots, a_n$ ve $b$ reel sabitler olmak üzere aşağıdaki biçime getirilebilen denklemlere lineer denklem denir. Her bilinmeyen tek başına, 1. kuvvetiyle ve sabit bir katsayıyla çarpılmış olarak yer almalıdır.`,
        ],
        latex: String.raw`a_1 x_1 + a_2 x_2 + \cdots + a_n x_n = b`,
      },
      {
        type: 'heading',
        text: String.raw`Lineerliği Neler Bozar, Neler Bozmaz?`,
      },
      {
        type: 'table',
        headers: ['İfade Türü', 'Örnek', 'Durum', 'Gerekçe'],
        rows: [
          [
            String.raw`Katsayıda kök, $\pi$ veya trigonometri`,
            String.raw`$\cos(60^\circ)x - \sqrt{7}y + \pi z = 3$`,
            'Lineer',
            String.raw`$\cos(60^\circ) = \frac{1}{2}$, $-\sqrt{7}$ ve $\pi$ yalnızca sabit reel sayılardır; bilinmeyenler dışarıda ve 1. derecededir.`,
          ],
          [
            'Bilinmeyende üs veya kök',
            String.raw`$x^2 + 3y = 1$ veya $\sqrt{x} - y = 2$`,
            'Lineer değil',
            String.raw`Bilinmeyenin üssü $2$ veya $\frac{1}{2}$ olduğundan kuvvet $1$ değildir; grafik eğriye döner.`,
          ],
          [
            'Bilinmeyenlerin çarpımı veya paydada yer alması',
            String.raw`$xy + z = 4$ veya $\frac{1}{x} + y = 5$`,
            'Lineer değil',
            String.raw`$xy$ teriminin toplam derecesi $2$’dir; $\frac{1}{x} = x^{-1}$ ise $-1$. kuvvet içerir.`,
          ],
          [
            'Bilinmeyenin özel fonksiyon içinde olması',
            String.raw`$\sin x + 2y = 0$ veya $e^x - y = 1$`,
            'Lineer değil',
            'Bilinmeyen doğrusal olmayan bir fonksiyonun (trigonometrik, üstel, logaritmik) argümanıdır.',
          ],
        ],
        caption: String.raw`Kontrol ederken katsayının karmaşıklığına değil, bilinmeyenin nerede ve hangi kuvvetle durduğuna bakın.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Homojen ve Homojen Olmayan Lineer Denklem',
        body: [
          String.raw`Sağ taraftaki sabit terim $b = 0$ olduğunda denklem homojen lineer denklem adını alır; $b \ne 0$ ise homojen olmayan lineer denklem olarak adlandırılır.`,
          String.raw`Geometrik olarak $b = 0$ durumu, doğrunun veya düzlemin orijinden $(0, 0, \dots, 0)$ geçtiğini söyler; çünkü tüm bilinmeyenlere $0$ yazıldığında sol taraf otomatik olarak $0$ olur.`,
        ],
        latex: String.raw`a_1 x_1 + a_2 x_2 + \cdots + a_n x_n = 0 \qquad (\text{homojen})`,
      },
      {
        type: 'heading',
        text: String.raw`Çözüm Kümesi, Parametreler ve Yozlaşmış Durumlar`,
      },
      {
        type: 'paragraph',
        text: String.raw`Denklemde $x_1 = s_1, x_2 = s_2, \dots, x_n = s_n$ yazıldığında eşitlik sağlanıyorsa $(s_1, s_2, \dots, s_n)$ sıralı $n$-lisine bir çözüm, tüm çözümlerin oluşturduğu kümeye de çözüm kümesi denir. Katsayıların en az biri sıfırdan farklı olan tek bir denklemde $n$ bilinmeyen varsa elimizde bilinmeyenleri birbirine bağlayan tek bir kısıt bulunur. Dolayısıyla $n - 1$ bilinmeyeni serbest bırakıp onlara reel parametreler ($s, t \in \mathbb{R}$) atar, kalan bilinmeyeni (katsayısı sıfırdan farklı olanı) bu parametreler cinsinden çekeriz.`,
      },
      {
        type: 'formula',
        latex: String.raw`x + 2y = 6 \;\xrightarrow{\;y = t\;}\; x = 6 - 2t \;\Longrightarrow\; \{(6 - 2t,\; t) \mid t \in \mathbb{R}\}`,
        caption: String.raw`$t = 0$ için $(6,0)$, $t = 1$ için $(4,1)$ ve $t = 3$ için $(0,3)$ bulunur; her $t \in \mathbb{R}$ aynı doğrunun başka bir noktasını üretir.`,
      },
      {
        type: 'table',
        headers: ['Biçim', 'Koşul', 'Çözüm Kümesi', 'Serbest Parametre Sayısı'],
        rows: [
          [
            String.raw`$a_1 x_1 + \cdots + a_n x_n = b$`,
            String.raw`En az bir $a_i \ne 0$`,
            String.raw`Sonsuz çözüm (hiperdüzlem)`,
            String.raw`$n - 1$ (yalnız $n = 1$ ise tek çözüm $x_1 = b/a_1$)`,
          ],
          [
            String.raw`$0x_1 + \cdots + 0x_n = 0$`,
            String.raw`Tüm $a_i = 0$ ve $b = 0$`,
            String.raw`Tüm $\mathbb{R}^n$`,
            String.raw`$n$ (her bilinmeyen serbesttir)`,
          ],
          [
            String.raw`$0x_1 + \cdots + 0x_n = b$`,
            String.raw`Tüm $a_i = 0$ ve $b \ne 0$`,
            String.raw`Boş küme $\varnothing$`,
            'Çözüm yok (hiçbir $n$-li $0 = b$ sağlayamaz)',
          ],
        ],
        caption: String.raw`Kaynak notlarda katsayıların hepsi birden sıfır alınmaz; ancak parametreli sorularda ve satır indirgeme sonunda son iki satırla sıkça karşılaşırız.`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Parametrik Çözüm Yazarken İzlenen Adımlar',
        body: [
          String.raw`1. Katsayısı sıfır olmayan ve bölmesi en kolay bilinmeyeni seç (mümkünse katsayısı $1$ veya $-1$ olanı).`,
          String.raw`2. Kalan $n - 1$ bilinmeyene $s, t, r \in \mathbb{R}$ gibi birbirinden farklı parametreler ata.`,
          String.raw`3. Seçtiğin bilinmeyeni bu parametreler cinsinden yalnız bırak ve sonucu $(x_1, \dots, x_n)$ sıralı $n$-lisi biçiminde, parametrelerin reel olduğunu belirterek yaz.`,
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Sık Karıştırılan Nokta: Sabit ile Bilinmeyen',
        body: [
          String.raw`$\sqrt{5}y$, $e^2 x$, $\ln(3)z$ veya $\sin(30^\circ)$ terimlerinin tamamı lineerdir; lineerliği bozan ifadeler $\sqrt{y}$, $e^x$, $\ln(z)$ ve $\sin(x)$ gibi bilinmeyenin fonksiyon veya kuvvet içinde kaldığı durumlardır. Benzer biçimde, parametrik çözüm kümesinde $t \in \mathbb{R}$ koşulunu yazmayı unutmayın.`,
        ],
      },
      {
        type: 'paragraph',
        text: String.raw`Tek bir lineer denklemde yalnızca bir kısıt olduğu için ($n \ge 2$ olduğunda) tekil bir nokta elde edemeyiz; çözümler bir doğru ya da düzlem doldurur. Belirli bir noktayı yakalamak veya kısıtların birbiriyle çelişip çelişmediğini görmek için birden fazla lineer denklemi aynı anda ele alırız. Sıradaki konu tam olarak bu adım olan lineer denklem sistemlerine geçiyor.`,
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t1-ex-01',
        title: 'Lineer ve Homojen Olma Kontrolü',
        problem: String.raw`Aşağıdaki denklemlerin lineer olup olmadığını belirleyiniz; lineer olanları homojen veya homojen olmayan diye sınıflandırınız:
(a) $3x - \sqrt{5}y + \pi z = 4$
(b) $2x + xy - z = 1$
(c) $x_1 - 2x_2 = \sin(30^\circ)$
(d) $\sqrt{x_1} + 3x_2 - x_3 = 0$
(e) $e^2 x - \ln(5)y = 0$`,
        steps: [
          String.raw`Standart biçim $a_1 x_1 + \cdots + a_n x_n = b$ ile karşılaştırırken her terimde bilinmeyenin yalnızca 1. kuvvetiyle ve sabit bir katsayıyla tek başına durup durmadığına bakarız.`,
          String.raw`(a) $3, -\sqrt{5}, \pi$ ve $4$ sabit reel sayılardır; $x, y, z$ bilinmeyenleri 1. derecedendir. Sağ taraf $4 \ne 0$ olduğundan lineer ve homojen olmayandır.`,
          String.raw`(b) $xy$ terimi iki bilinmeyenin çarpımını içerir (toplam derece $2$); bu nedenle standart biçime getirilemez. Lineer değildir.`,
          String.raw`(c) $\sin(30^\circ) = \frac{1}{2}$ içinde bilinmeyen barındırmayan bir sabittir; $x_1$ ve $x_2$ 1. derecedendir. Sağ taraf $\frac{1}{2} \ne 0$ olduğundan lineer ve homojen olmayandır.`,
          String.raw`(d) $\sqrt{x_1} = x_1^{1/2}$ teriminde bilinmeyenin kuvveti $\frac{1}{2} \ne 1$ olduğundan lineer değildir.`,
          String.raw`(e) $e^2$ ve $-\ln(5)$ reel sabitlerdir; $x, y$ bilinmeyenleri 1. derecedendir ve sağ taraf $0$’dır. Lineer ve homojendir.`,
        ],
        finalAnswer: String.raw`(a) ve (c) lineer (homojen olmayan); (e) lineer (homojen); (b) ve (d) lineer değildir.`,
      },
      {
        id: 'ch2-t1-ex-02',
        title: 'Parametrik Çözüm Kümesi ve Sağlama',
        problem: String.raw`$4x_1 - 2x_2 + 6x_3 = 10$ lineer denkleminin çözüm kümesini parametrik biçimde yazınız. Ardından iki somut çözüm bularak denklemi sağladıklarını kontrol ediniz ve aynı düzlemin farklı bir parametre seçimiyle nasıl yazılacağını gösteriniz.`,
        steps: [
          String.raw`Üç bilinmeyenli ($n = 3$) ve sıfır olmayan katsayılara sahip tek bir denklem olduğundan $n - 1 = 2$ serbest parametre gerekir. İlk gösterim için $x_2 = s$ ve $x_3 = t$ ($s, t \in \mathbb{R}$) seçelim.`,
          String.raw`Parametreleri denkleme yerleştirip $x_1$ terimini yalnız bırakırız: $4x_1 = 10 + 2s - 6t$. Her terimi $4$’e böldüğümüzde $x_1 = \frac{5}{2} + \frac{1}{2}s - \frac{3}{2}t$ elde edilir.`,
          String.raw`Çözüm kümesi $\left\{\left(\frac{5}{2} + \frac{1}{2}s - \frac{3}{2}t,\; s,\; t\right) \;\middle|\; s, t \in \mathbb{R}\right\}$ olur. Genel sağlamasını yapalım: $4\left(\frac{5}{2} + \frac{1}{2}s - \frac{3}{2}t\right) - 2s + 6t = 10 + 2s - 6t - 2s + 6t = 10$.`,
          String.raw`Somut kontrol: $s = 1, t = 0$ seçimi $(3, 1, 0)$ verir ($4(3) - 2(1) + 6(0) = 10$). $s = 0, t = 1$ seçimi $(1, 0, 1)$ verir ($4(1) - 2(0) + 6(1) = 10$).`,
          String.raw`Kesirlerden kaçınmak istersek katsayısı $-2$ olan $x_2$’yi çekebiliriz: $x_1 = u$, $x_3 = v$ ($u, v \in \mathbb{R}$) dersek $2x_2 = 4u + 6v - 10 \Rightarrow x_2 = 2u + 3v - 5$. Bu da aynı düzlemi $\{(u,\; 2u + 3v - 5,\; v) \mid u, v \in \mathbb{R}\}$ biçiminde tarif eder (örneğin $u = 3, v = 0$ yine $(3, 1, 0)$ noktasını verir).`,
        ],
        finalAnswer: String.raw`$\left\{\left(\frac{5}{2} + \frac{1}{2}s - \frac{3}{2}t,\; s,\; t\right) \;\middle|\; s, t \in \mathbb{R}\right\}$ (eşdeğer kesirsiz biçim: $\{(u,\; 2u + 3v - 5,\; v) \mid u, v \in \mathbb{R}\}$).`,
      },
      {
        id: 'ch2-t1-ex-03',
        title: 'Parametreye Bağlı Yozlaşmış Denklem',
        problem: String.raw`$(a^2 - 4)x + (a - 2)y = a - 2$ denkleminin çözüm kümesini $a \in \mathbb{R}$ parametresinin tüm değerlerine göre inceleyiniz.`,
        steps: [
          String.raw`Bilinmeyenlerin katsayılarını sıfır yapan değerler özel durum üretir. Önce $a^2 - 4 = (a - 2)(a + 2) = 0$ ve $a - 2 = 0$ denklemlerinden kritik değerleri $a = 2$ ve $a = -2$ olarak belirleriz.`,
          String.raw`$a = 2$ için denklem $0x + 0y = 0$ hâline gelir. Herhangi bir $(x, y) \in \mathbb{R}^2$ ikilisi bu eşitliği sağladığından çözüm kümesi tüm $\mathbb{R}^2$ düzlemidir ($2$ serbest parametre).`,
          String.raw`$a = -2$ için denklem $0x - 4y = -4$ yani $y = 1$ olur. $x$ katsayısı sıfır olduğundan $x = t \in \mathbb{R}$ serbest kalır; çözüm kümesi yatay doğru olan $\{(t, 1) \mid t \in \mathbb{R}\}$ kümesidir. Sağlama: $0(t) - 4(1) = -4$.`,
          String.raw`$a \ne \pm 2$ ise $a - 2 \ne 0$ olduğundan eşitliğin iki tarafını $(a - 2)$ ile bölebiliriz: $(a + 2)x + y = 1$. Buradan $x = t \in \mathbb{R}$ için $y = 1 - (a + 2)t$ bulunur. Sağlama: $(a^2 - 4)t + (a - 2)(1 - (a + 2)t) = a - 2$.`,
        ],
        finalAnswer: String.raw`$a = 2$ için $\mathbb{R}^2$; $a = -2$ için $\{(t, 1) \mid t \in \mathbb{R}\}$; $a \ne \pm 2$ için $\{(t,\; 1 - (a + 2)t) \mid t \in \mathbb{R}\}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch2-t1-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$2x - y + 3z = 6$ lineer denkleminin çözüm kümesini $y = s$ ve $z = t$ ($s, t \in \mathbb{R}$) parametreleriyle yazınız ve sonucunuzu yerine koyarak doğrulayınız.`,
        hint: String.raw`$y$ ve $z$ yerine $s, t$ yazıp $x$’i yalnız bırakın.`,
        steps: [
          String.raw`Serbest parametreleri denkleme koyarız: $2x - s + 3t = 6$.`,
          String.raw`Parametre terimlerini karşı tarafa geçiririz: $2x = 6 + s - 3t$.`,
          String.raw`Her terimi $2$’ye böleriz: $x = 3 + \frac{1}{2}s - \frac{3}{2}t$.`,
          String.raw`Sağlama: $2\left(3 + \frac{1}{2}s - \frac{3}{2}t\right) - s + 3t = 6 + s - 3t - s + 3t = 6$.`,
        ],
        answer: String.raw`$\left\{\left(3 + \frac{1}{2}s - \frac{3}{2}t,\; s,\; t\right) \;\middle|\; s, t \in \mathbb{R}\right\}$.`,
      },
      {
        id: 'ch2-t1-try-02',
        difficulty: 'Orta',
        prompt: String.raw`Aşağıdaki her denklemi lineer / lineer değil olarak belirleyiniz; lineer olanların homojen olup olmadığını yazınız:
(a) $x_1 + \frac{1}{3}x_2 - \cos\left(\frac{\pi}{4}\right)x_3 = 0$
(b) $2x - 3y^{-1} = 4$
(c) $\ln(2)x + 5y = 7$
(d) $x + 2\sin(y) = 0$`,
        steps: [
          String.raw`(a) $\frac{1}{3}$ ve $-\cos(\frac{\pi}{4}) = -\frac{\sqrt{2}}{2}$ sabit reel sayılardır; bilinmeyenler 1. kuvvettedir ve sağ taraf $0$’dır. Lineer ve homojendir.`,
          String.raw`(b) $y^{-1} = \frac{1}{y}$ ifadesinde bilinmeyenin üssü $-1 \ne 1$ olduğundan lineer değildir.`,
          String.raw`(c) $\ln(2)$ sabit bir reel sayıdır; $x, y$ bilinmeyenleri 1. derecedendir ve sağ taraf $7 \ne 0$’dır. Lineer ve homojen olmayandır.`,
          String.raw`(d) $y$ bilinmeyeni doğrusal olmayan $\sin$ fonksiyonunun içindedir; lineer değildir.`,
        ],
        answer: String.raw`(a) lineer (homojen); (c) lineer (homojen olmayan); (b) ve (d) lineer değil.`,
      },
      {
        id: 'ch2-t1-try-03',
        difficulty: 'İleri',
        prompt: String.raw`$0x_1 + (k - 3)x_2 = k^2 - 9$ denklemini $k \in \mathbb{R}$ değerlerine göre inceleyiniz. Bu denklem herhangi bir $k$ değeri için tutarsız (çözümsüz) olabilir mi?`,
        hint: String.raw`İki bilinmeyenin de katsayısını aynı anda sıfır yapan $k$ değerine sağ tarafın ne yaptığına bakın.`,
        steps: [
          String.raw`$x_1$ katsayısı zaten her $k$ için $0$’dır. $x_2$ katsayısını sıfırlayan tek değer $k = 3$’tür.`,
          String.raw`$k = 3$ yazıldığında sağ taraf $3^2 - 9 = 0$ olur; denklem $0x_1 + 0x_2 = 0$ biçimini alır ve çözüm kümesi tüm $\mathbb{R}^2$ olur.`,
          String.raw`$k \ne 3$ ise $(k - 3) \ne 0$ olduğundan böleriz: $x_2 = \frac{k^2 - 9}{k - 3} = k + 3$. $x_1 = t \in \mathbb{R}$ serbest olduğundan çözüm kümesi $\{(t,\; k + 3) \mid t \in \mathbb{R}\}$ doğrusudur. Sağlama: $0(t) + (k - 3)(k + 3) = k^2 - 9$.`,
          String.raw`Çözümsüzlük ($0 = b \ne 0$) için hem tüm katsayıların sıfır olması hem sağ tarafın sıfır olmaması gerekir; oysa $k - 3 = 0$ olduğunda sağ taraf $k^2 - 9$ da zorunlu olarak $0$ olur. Dolayısıyla hiçbir $k \in \mathbb{R}$ için çözümsüz olamaz.`,
        ],
        answer: String.raw`$k = 3$ için $\mathbb{R}^2$; $k \ne 3$ için $\{(t,\; k + 3) \mid t \in \mathbb{R}\}$; hiçbir $k$ değeri için tutarsız olamaz.`,
      },
    ],
  },
  {
    id: 'ch2-t2',
    chapterId: 'ch2',
    number: '2.2',
    title: 'Denklem Sistemleri ve Geometrik Yorum',
    shortSummary: 'Tutarlı/tutarsız sistemler; tek çözüm, sonsuz çözüm ve çözümsüzlük durumları.',
    pdfPages: 'PDF s. 35–39',
    blocks: [
      {
        type: 'paragraph',
        text: String.raw`Bir lineer denklem sistemi, aynı $x_1, x_2, \dots, x_n$ bilinmeyenlerini içeren birden fazla lineer denklemi aynı anda sağlayan ortak noktaları arar. Geometrik dilde her denklem bir doğru ya da düzlem olduğuna göre, sistemin çözümü bu şekillerin hepsinin birden kesiştiği noktalar kümesidir.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Lineer Sistem ve Matris Biçimi (A x = b)',
        body: [
          String.raw`$m$ denklem ve $n$ bilinmeyenli bir lineer sistemde katsayıları $m \times n$ boyutlu $A$ matrisine, bilinmeyenleri $n \times 1$ boyutlu $\mathbf{x}$ sütununa, sağ taraftaki sabitleri ise $m \times 1$ boyutlu $\mathbf{b}$ sütununa toplarsak sistemi tek bir matris eşitliği olarak yazarız. $\mathbf{b} = \mathbf{0}$ ise sisteme homojen, aksi hâlde homojen olmayan sistem denir.`,
        ],
        latex: String.raw`\begin{cases} a_{11}x_1 + \cdots + a_{1n}x_n = b_1 \\ \vdots \\ a_{m1}x_1 + \cdots + a_{mn}x_n = b_m \end{cases} \;\Longleftrightarrow\; \underbrace{\begin{bmatrix} a_{11} & \cdots & a_{1n} \\ \vdots & \ddots & \vdots \\ a_{m1} & \cdots & a_{mn} \end{bmatrix}}_{A}\underbrace{\begin{bmatrix} x_1 \\ \vdots \\ x_n \end{bmatrix}}_{\mathbf{x}} = \underbrace{\begin{bmatrix} b_1 \\ \vdots \\ b_m \end{bmatrix}}_{\mathbf{b}}`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Tutarlı ve Tutarsız Sistem',
        body: [
          String.raw`Bir lineer denklem sisteminin en az bir çözümü varsa sistem tutarlı (consistent) olarak adlandırılır. Tüm denklemleri aynı anda sağlayan hiçbir nokta yoksa (çözüm kümesi $\varnothing$ ise) sistem tutarsız (inconsistent) olarak adlandırılır.`,
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Çözüm Sayısı Üçlemesi (0, 1 veya Sonsuz)',
        body: [
          String.raw`Reel katsayılı herhangi bir lineer denklem sistemi yalnızca şu üç durumdan tam olarak birine sahiptir:`,
          String.raw`1. Tek bir çözüm vardır (tutarlı).`,
          String.raw`2. Sonsuz sayıda çözüm vardır (tutarlı).`,
          String.raw`3. Hiç çözüm yoktur (tutarsız).`,
          String.raw`Bir lineer sistemin tam olarak $2$, $3$ veya $100$ çözümü olması imkânsızdır.`,
        ],
      },
      {
        type: 'paragraph',
        text: String.raw`Bunun cebirsel gerekçesi şaşırtıcı derecede kısadır: diyelim ki $\mathbf{x}_1$ ve $\mathbf{x}_2$ ($\mathbf{x}_1 \ne \mathbf{x}_2$) aynı $A\mathbf{x} = \mathbf{b}$ sisteminin iki farklı çözümü olsun, yani $A\mathbf{x}_1 = \mathbf{b}$ ve $A\mathbf{x}_2 = \mathbf{b}$. Bu iki noktayı birleştiren doğrunun üzerindeki her $\mathbf{x}(t) = \mathbf{x}_1 + t(\mathbf{x}_2 - \mathbf{x}_1)$ noktası ($t \in \mathbb{R}$) için matris çarpımının doğrusallığı gereği aşağıdaki eşitlik çıkar. Dolayısıyla iki çözüm varsa onları birleştiren tüm doğru da çözümdür ve çözüm sayısı zorunlu olarak sonsuzdur.`,
      },
      {
        type: 'formula',
        latex: String.raw`A\big(\mathbf{x}_1 + t(\mathbf{x}_2 - \mathbf{x}_1)\big) = A\mathbf{x}_1 + t(A\mathbf{x}_2 - A\mathbf{x}_1) = \mathbf{b} + t(\mathbf{b} - \mathbf{b}) = \mathbf{b}`,
        caption: String.raw`Her $t \in \mathbb{R}$ farklı bir nokta verir; $t = 0$ için $\mathbf{x}_1$, $t = 1$ için $\mathbf{x}_2$, $t = \frac{1}{2}$ için orta nokta elde edilir.`,
      },
      {
        type: 'diagram',
        diagramId: 'system-2d-three-cases',
        caption: String.raw`İki bilinmeyenli lineer sistemde iki doğrunun düzlemdeki üç olası konumu: tek kesişim noktası (tutarlı), ayrık paralel doğrular (tutarsız) ve üst üste çakışık doğrular (tutarlı, sonsuz çözüm).`,
      },
      {
        type: 'heading',
        text: String.raw`İki Bilinmeyenli Sistemde Cebirsel Kontrol`,
      },
      {
        type: 'table',
        headers: ['Geometrik Durum', 'Çapraz Çarpım Koşulu (Her Zaman Geçerli)', String.raw`Oran Koşulu ($a_2, b_2, c_2 \ne 0$)`, 'Çözüm Sayısı'],
        rows: [
          [
            'Kesişen doğrular',
            String.raw`$a_1 b_2 - a_2 b_1 \ne 0$`,
            String.raw`$\frac{a_1}{a_2} \ne \frac{b_1}{b_2}$`,
            'Tek çözüm (tutarlı)',
          ],
          [
            'Çakışık doğrular',
            String.raw`$a_1 b_2 - a_2 b_1 = 0$ ve denklemler birbirinin sıfır dışı katı`,
            String.raw`$\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}$`,
            'Sonsuz çözüm (tutarlı)',
          ],
          [
            'Paralel ve ayrık doğrular',
            String.raw`$a_1 b_2 - a_2 b_1 = 0$ ancak sabitler aynı katta değil`,
            String.raw`$\frac{a_1}{a_2} = \frac{b_1}{b_2} \ne \frac{c_1}{c_2}$`,
            'Çözüm yok (tutarsız)',
          ],
        ],
        caption: String.raw`$a_1 x + b_1 y = c_1$ ve $a_2 x + b_2 y = c_2$ (her iki denklemde en az bir katsayı sıfır değil) için karşılaştırma. Çapraz çarpım koşulu $a_1 b_2 - a_2 b_1$ sıfıra bölme riski taşımaz.`,
      },
      {
        type: 'heading',
        text: String.raw`Üç Boyutta ($\mathbb{R}^3$) Üç Düzlemin Olası Konumları`,
      },
      {
        type: 'list',
        items: [
          String.raw`**Tek çözüm:** Üç düzlem tek bir köşe noktasında buluşur (odanın iki komşu duvarı ile zeminin birleştiği köşe gibi).`,
          String.raw`**Sonsuz çözüm (1 parametre):** Üç düzlem ortak bir doğru boyunca kesişir (bir kitabın sırtından açılan sayfalar gibi); iki düzlemin çakışıp üçüncünün onları bir doğru boyunca kesmesi de aynı sonucu verir.`,
          String.raw`**Sonsuz çözüm (2 parametre):** Üç düzlemin tamamı aynı düzlem üzerinde çakışıktır.`,
          String.raw`**Çözüm yok:** Düzlemlerin ikisi ya da üçü paralel ve ayrıktır; ya da düzlemler ikişer ikişer kesişip içi boş bir üçgen prizma (çadır) oluştururlar — her ikili kesişse bile üçünün birden dokunduğu tek bir nokta yoktur.`,
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Oran Testinde Sıfıra Bölme Tuzağı',
        body: [
          String.raw`Katsayılardan veya sağ taraftaki sabitlerden herhangi biri $0$ olduğunda $\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}$ biçiminde oran kurmayın; tanımsız bir kesir yazmış olursunuz. Önce $a_1 b_2 - a_2 b_1$ ifadesini kontrol edin; sıfır çıkarsa denklemleri doğrudan birbirinin katı mı diye inceleyin.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t2-ex-01',
        title: 'Parametreye Göre İki Bilinmeyenli Sistemin Sınıflandırılması',
        problem: String.raw`$$\begin{cases} 2x + ky = 4 \\ 4x + 6y = m \end{cases}$$ sisteminin (a) tek çözümlü, (b) sonsuz çözümlü, (c) çözümsüz olması için $k$ ve $m$ reel sayılarının koşullarını bulunuz.`,
        steps: [
          String.raw`$m = 0$ durumunu da kaçırmamak için önce sıfıra bölme riski olmayan çapraz çarpımı hesaplarız: $a_1 b_2 - a_2 b_1 = 2(6) - 4k = 12 - 4k$.`,
          String.raw`(a) Doğruların tek noktada kesişmesi için $12 - 4k \ne 0$ olmalıdır; yani $k \ne 3$. Bu durumda sağ taraf sabitleri kesişimin yerini değiştirse de tek çözüm özelliğini bozmadığından $m \in \mathbb{R}$ serbesttir.`,
          String.raw`$k = 3$ olduğunda sistem $\begin{cases} 2x + 3y = 4 \\ 4x + 6y = m \end{cases}$ hâline gelir. İlk denklemi $2$ ile çarparsak sol tarafları eşitlemiş oluruz: $4x + 6y = 8$.`,
          String.raw`(b) İki denklemin aynı doğruyu (çakışık) vermesi için $m = 8$ olmalıdır; bu durumda sonsuz çözüm vardır. (c) $m \ne 8$ (örneğin $m = 0$ dâhil) ise $4x + 6y$ aynı anda hem $8$’e hem farklı bir sayıya eşit olamayacağından doğrular paralel ve ayrıktır; çözüm yoktur.`,
        ],
        finalAnswer: String.raw`(a) $k \ne 3$ ve $m \in \mathbb{R}$; (b) $k = 3$ ve $m = 8$; (c) $k = 3$ ve $m \ne 8$.`,
      },
      {
        id: 'ch2-t2-ex-02',
        title: 'Sistemi A x = b Biçiminde Yazma ve Çözüm Doğrulama',
        problem: String.raw`$$\begin{cases} 2x_1 - x_2 + 5x_3 = 15 \\ x_1 + 2x_2 - 3x_3 = -4 \\ 3x_1 - 3x_2 + 4x_3 = 9 \end{cases}$$ sistemini $A\mathbf{x} = \mathbf{b}$ matris formunda yazınız ve $\mathbf{x} = (1, 2, 3)^T$ vektörünün bu sistemin bir çözümü olduğunu doğrulayınız.`,
        steps: [
          String.raw`Sütunları sırasıyla $x_1, x_2, x_3$ bilinmeyenlerine hizalayarak katsayılar matrisi $A$’yı ve sağ taraf sütunu $\mathbf{b}$’yi oluştururuz: $A = \begin{bmatrix} 2 & -1 & 5 \\ 1 & 2 & -3 \\ 3 & -3 & 4 \end{bmatrix}$, $\mathbf{x} = \begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix}$, $\mathbf{b} = \begin{bmatrix} 15 \\ -4 \\ 9 \end{bmatrix}$.`,
          String.raw`Doğrulama için $A\mathbf{x}$ çarpımını hesaplarız (her satır ilgili denklemin sol tarafına karşılık gelir).`,
          String.raw`1. satır: $2(1) + (-1)(2) + 5(3) = 2 - 2 + 15 = 15 = b_1$.`,
          String.raw`2. satır: $1(1) + 2(2) + (-3)(3) = 1 + 4 - 9 = -4 = b_2$.`,
          String.raw`3. satır: $3(1) + (-3)(2) + 4(3) = 3 - 6 + 12 = 9 = b_3$. Üç eşitlik de sağlandığı için $A\mathbf{x} = \mathbf{b}$ doğrudur.`,
        ],
        finalAnswer: String.raw`$\begin{bmatrix} 2 & -1 & 5 \\ 1 & 2 & -3 \\ 3 & -3 & 4 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} 15 \\ -4 \\ 9 \end{bmatrix}$; $\mathbf{x} = (1, 2, 3)^T$ bir çözümdür.`,
      },
      {
        id: 'ch2-t2-ex-03',
        title: 'Sıfır Katsayı ve Üç Düzlemde Tutarsızlık',
        problem: String.raw`Aşağıdaki iki sistemi oran tablosuna güvenmeden geometrik olarak yorumlayınız:
(a) $\begin{cases} 2y = 6 \\ 3x = -9 \end{cases}$
(b) $\begin{cases} x + y + z = 1 \\ x + y + z = 2 \\ 2x - y + z = 0 \end{cases}$`,
        steps: [
          String.raw`(a) Sistemde $x$ veya $y$ katsayılarından bazıları $0$ olduğu için $\frac{a_1}{a_2}$ oranı tanımsızdır. Çapraz çarpımla kontrol ederiz: $a_1 b_2 - a_2 b_1 = 0(0) - 3(2) = -6 \ne 0$.`,
          String.raw`Geometrik olarak $y = 3$ yatay doğrusu ile $x = -3$ düşey doğrusu birbirine diktir ve tek bir $(-3, 3)$ noktasında kesişir. Sağlama: $2(3) = 6$ ve $3(-3) = -9$.`,
          String.raw`(b) İlk iki denklemin sol tarafları tamamen aynı ($x + y + z$) fakat sağ tarafları farklıdır ($1 \ne 2$). Bunlar $\mathbb{R}^3$’te birbirine paralel ve ayrık iki düzlemdir.`,
          String.raw`Üçüncü düzlem ($2x - y + z = 0$) ilk düzlemi bir doğru boyunca, ikinci düzlemi başka bir paralel doğru boyunca kesse bile, üçünün birden ortak bir noktası olamaz (çünkü $1 = 2$ çelişkisi çıkar). Sistem tutarsızdır.`,
        ],
        finalAnswer: String.raw`(a) Tek çözüm $(-3, 3)$ (tutarlı); (b) ilk iki düzlem paralel ve ayrık olduğundan çözüm yok, $\varnothing$ (tutarsız).`,
      },
    ],
    tryIt: [
      {
        id: 'ch2-t2-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$$\begin{cases} 3x - y = 5 \\ -6x + 2y = -10 \end{cases}$$ sisteminin geometrik yorumunu, tutarlılık durumunu ve çözüm kümesini yazınız.`,
        steps: [
          String.raw`İlk denklemi $-2$ ile çarparsak $-6x + 2y = -10$ elde ederiz; yani ikinci denklem birincinin sıfır olmayan bir katıdır.`,
          String.raw`İki denklem aynı doğruyu gösterdiğinden doğrular çakışıktır. Sistem tutarlıdır ve sonsuz sayıda çözüme sahiptir.`,
          String.raw`1. denklemden $y = 3x - 5$ çeker ve $x = t \in \mathbb{R}$ seçersek çözüm kümesi $\{(t,\; 3t - 5) \mid t \in \mathbb{R}\}$ olur.`,
          String.raw`Sağlama: $3t - (3t - 5) = 5$ ve $-6t + 2(3t - 5) = -10$.`,
        ],
        answer: String.raw`Çakışık doğrular; tutarlı ve sonsuz çözümlü: $\{(t,\; 3t - 5) \mid t \in \mathbb{R}\}$.`,
      },
      {
        id: 'ch2-t2-try-02',
        difficulty: 'Orta',
        prompt: String.raw`$$\begin{cases} ax - 4y = 2 \\ 3x + (a - 7)y = 6 \end{cases}$$ sisteminin tek çözümlü, sonsuz çözümlü ve çözümsüz olduğu $a \in \mathbb{R}$ değerlerini belirleyiniz.`,
        hint: String.raw`Önce $a_1 b_2 - a_2 b_1$ ifadesini çarpanlara ayırın, sonra her kritik $a$ değerini doğrudan sisteme yerleştirip kontrol edin.`,
        steps: [
          String.raw`Çapraz çarpımı hesaplayıp çarpanlara ayırırız: $a(a - 7) - 3(-4) = a^2 - 7a + 12 = (a - 3)(a - 4)$.`,
          String.raw`$a \ne 3$ ve $a \ne 4$ ise $(a - 3)(a - 4) \ne 0$ olduğundan doğrular kesişir ve sistemin tek çözümü vardır.`,
          String.raw`$a = 3$ için sistem $\begin{cases} 3x - 4y = 2 \\ 3x - 4y = 6 \end{cases}$ olur. Sol taraflar aynı, sağ taraflar farklı ($2 \ne 6$) olduğundan doğrular paralel ve ayrıktır: çözüm yok.`,
          String.raw`$a = 4$ için sistem $\begin{cases} 4x - 4y = 2 \\ 3x - 3y = 6 \end{cases}$ olur. İlkini $4$’e, ikinciyi $3$’e bölersek $x - y = \frac{1}{2}$ ve $x - y = 2$ çıkar. Yine çelişki ($\frac{1}{2} \ne 2$): çözüm yok. Dolayısıyla sonsuz çözüm veren hiçbir $a$ değeri yoktur.`,
        ],
        answer: String.raw`Tek çözüm: $a \ne 3, 4$; çözümsüz: $a = 3$ veya $a = 4$; sonsuz çözüm: hiçbir $a \in \mathbb{R}$ için gerçekleşmez.`,
      },
      {
        id: 'ch2-t2-try-03',
        difficulty: 'İleri',
        prompt: String.raw`$\mathbf{x}_1 = (1, 2)$ ve $\mathbf{x}_2 = (4, -1)$ noktalarının aynı $A\mathbf{x} = \mathbf{b}$ lineer sisteminin iki çözümü olduğu biliniyor. Bu sistemin tüm çözümlerini üreten $\mathbf{x}(t)$ ifadesini yazınız ve $t = \frac{1}{2}$ ile $t = 2$ için iki ek çözüm bulunuz.`,
        steps: [
          String.raw`İki farklı çözüm verildiğinden $A\mathbf{x}(t) = \mathbf{b}$ özelliğini sağlayan doğru denklemi $\mathbf{x}(t) = \mathbf{x}_1 + t(\mathbf{x}_2 - \mathbf{x}_1)$ olur.`,
          String.raw`$\mathbf{x}_2 - \mathbf{x}_1 = (4 - 1,\; -1 - 2) = (3, -3)$ hesaplanır; böylece $\mathbf{x}(t) = (1 + 3t,\; 2 - 3t)$, $t \in \mathbb{R}$.`,
          String.raw`$t = \frac{1}{2}$ için $\mathbf{x}\left(\frac{1}{2}\right) = \left(1 + \frac{3}{2},\; 2 - \frac{3}{2}\right) = \left(\frac{5}{2},\; \frac{1}{2}\right)$ (iki noktanın orta noktası).`,
          String.raw`$t = 2$ için $\mathbf{x}(2) = (1 + 6,\; 2 - 6) = (7, -4)$. Doğrulama: tüm noktaların koordinat toplamı $(1 + 3t) + (2 - 3t) = 3$ sabitini korur.`,
        ],
        answer: String.raw`$\mathbf{x}(t) = (1 + 3t,\; 2 - 3t)$, $t \in \mathbb{R}$; ek çözümler: $\left(\frac{5}{2}, \frac{1}{2}\right)$ ve $(7, -4)$.`,
      },
    ],
  },
  {
    id: 'ch2-t3',
    chapterId: 'ch2',
    number: '2.3',
    title: 'İlaveli Matrisler, Elementer Satır İşlemleri ve RREF',
    shortSummary: 'Matris temsili, üç temel satır işlemi, satırca denklik ve indirgenmiş eşolon form.',
    pdfPages: 'PDF s. 39–43',
    blocks: [
      {
        type: 'paragraph',
        text: String.raw`Bilinmeyen ve denklem sayısı büyüdükçe yok etme yönteminde her adımda $x_1, x_2, \dots, x_n$ harflerini ve eşittir işaretlerini yeniden yazmak hem yorucu olur hem de işaret hatalarını artırır. Hâlbuki bir denklemde bütün bilgi yalnızca katsayıların hangi sırayla durduğunda ve sağ taraftaki sabitte saklıdır.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'İlaveli (Genişletilmiş) Matris',
        body: [
          String.raw`$A\mathbf{x} = \mathbf{b}$ lineer sisteminde katsayılar matrisi $A$’nın sağına sabitler sütunu $\mathbf{b}$ eklenerek elde edilen $m \times (n + 1)$ boyutlu matrise sistemin ilaveli matrisi denir ve $[A \mid \mathbf{b}]$ biçiminde gösterilir. Dikey çizgi eşittir işaretinin yerini tutar.`,
        ],
        latex: String.raw`\begin{cases} 2x_1 - x_2 + 5x_3 = 15 \\ x_1 + 2x_2 - 3x_3 = -4 \\ 3x_1 - 3x_2 + 4x_3 = 9 \end{cases} \;\Longleftrightarrow\; \left[\begin{array}{ccc|c} 2 & -1 & 5 & 15 \\ 1 & 2 & -3 & -4 \\ 3 & -3 & 4 & 9 \end{array}\right]`,
      },
      {
        type: 'paragraph',
        text: String.raw`İlaveli matrisi kurmadan önce her denklemi bilinmeyenler aynı sırada sol tarafta, sabit sayı sağ tarafta olacak biçimde düzenlemek şarttır. Bir denklemde herhangi bir bilinmeyen görünmüyorsa onun sütununa mutlaka $0$ yazılır; aksi hâlde sonraki sütunlar sola kayar ve tamamen farklı bir sistemi temsil edersiniz.`,
      },
      {
        type: 'heading',
        text: String.raw`Üç Elementer Satır İşlemi`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Elementer Satır İşlemleri',
        body: [
          String.raw`İlaveli matrisin her satırı bir denkleme karşılık geldiğinden, denklemler üzerinde yapılan üç temel cebirsel işlem doğrudan satırlara taşınır:`,
          String.raw`1. Satır takası ($R_i \leftrightarrow R_j$): $i$. satır ile $j$. satırın yerini değiştirmek.`,
          String.raw`2. Sıfır dışı sabitle çarpma ($cR_i \to R_i$, $c \ne 0$): $i$. satırın tüm elemanlarını sıfırdan farklı bir $c$ reel sayısıyla çarpmak.`,
          String.raw`3. Satırın katını diğerine ekleme ($R_j + cR_i \to R_j$, $i \ne j$): $i$. satırın $c$ katını $j$. satıra ekleyip sonucu $j$. satıra yazmak ($i$. satır değişmez).`,
        ],
      },
      {
        type: 'heading',
        text: String.raw`Bu Üç İşlem Çözüm Kümesini Neden Kesinlikle Değiştirmez?`,
      },
      {
        type: 'paragraph',
        text: String.raw`Bir denklemin çözüm kümesini bozmamak iki yönlü bir garanti gerektirir: eski sistemin her çözümü yeni sistemi de sağlamalı (çözüm kaybedilmemeli) ve yeni sistemin her çözümü eski sistemi de sağlamalı (sahte çözüm üretilmemeli). İlk yön açıktır: denklemlerin sırasını değiştirmek, iki tarafı aynı $c$ sayısıyla çarpmak ya da iki doğru eşitliğin lineer bileşimini almak doğru olan bir eşitliği doğru tutar. İkinci yön ise tersinirlikten gelir: üç işlemin her birini aynı türden başka bir elementer satır işlemiyle tamamen geri alabildiğimiz için, yeni sistemin herhangi bir çözümü geri adımda eski sistemi de sağlamak zorundadır.`,
      },
      {
        type: 'table',
        headers: ['Elementer İşlem', 'Geri Alan Ters İşlem', 'Neden Güvenli?'],
        rows: [
          [
            String.raw`$R_i \leftrightarrow R_j$`,
            String.raw`$R_i \leftrightarrow R_j$`,
            'Denklemlerin yazılış sırası “ve” bağlacını değiştirmez; aynı takas eski düzeni verir.',
          ],
          [
            String.raw`$cR_i \to R_i \quad (c \ne 0)$`,
            String.raw`$\frac{1}{c}R_i \to R_i$`,
            String.raw`$c \ne 0$ olduğundan $\frac{1}{c}$ vardır; sıfırla çarpmak ise geri alınamaz.`,
          ],
          [
            String.raw`$R_j + cR_i \to R_j \quad (i \ne j)$`,
            String.raw`$R_j - cR_i \to R_j$`,
            String.raw`$i$. satır değişmeden kaldığı için $c$ katını geri çıkararak tam olarak eski $j$. satır elde edilir.`,
          ],
        ],
        caption: String.raw`Not: İşlemi uygularken “hedef satır” olan $R_j$’yi kendi başına silip yerine yalnız $cR_i$ yazmadığımız sürece ($i \ne j$) bilgi kaybı oluşmaz.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Satırca Denklik ve Denk Sistemler',
        body: [
          String.raw`$B$ matrisi, $A$ matrisine sonlu sayıda elementer satır işlemi uygulanarak elde edilebiliyorsa $A$ ve $B$ matrisleri satırca denktir ($A \sim B$).`,
          String.raw`$[A \mid \mathbf{b}] \sim [C \mid \mathbf{d}]$ ise bu ilaveli matrislere karşılık gelen $A\mathbf{x} = \mathbf{b}$ ve $C\mathbf{x} = \mathbf{d}$ sistemleri denktir; yani birebir aynı çözüm kümesine sahiptir.`,
          String.raw`Sonuç: Özel olarak sağ taraf tamamen sıfır olduğunda hiçbir satır işlemi sıfır sütununu değiştirmeyeceğinden, $A \sim C$ olması $A\mathbf{x} = \mathbf{0}$ ve $C\mathbf{x} = \mathbf{0}$ homojen sistemlerinin aynı çözüm kümesine sahip olduğunu garanti eder.`,
        ],
      },
      {
        type: 'paragraph',
        text: String.raw`Ters işlemlerin varlığı nedeniyle satırca denklik bir denklik bağıntısıdır: her matris kendisine denktir ($A \sim A$, yansıma); $A \sim B$ ise ters işlemleri ters sırayla uygulayarak $B \sim A$ elde ederiz (simetri); ve $A \sim B$ ile $B \sim C$ ise işlemleri peş peşe uygulayarak $A \sim C$ buluruz (geçişme).`,
      },
      {
        type: 'heading',
        text: String.raw`Pivotlar, Temel/Serbest Değişkenler ve Eşolon Formlar`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Pivot, Pivot Sütunu ve Değişken Türleri',
        body: [
          String.raw`Bir matris satırca eşolon formdayken sıfır olmayan her satıra soldan baktığınızda gördüğünüz ilk sıfır olmayan elemana (bu kitapta $1$ olarak ölçeklenen elemana) pivot (veya ilk $1$), bulunduğu konuma pivot konumu, bulunduğu sütuna ise pivot sütunu denir.`,
          String.raw`Bir ilaveli matriste sol bloktaki pivot sütunlarına karşılık gelen değişkenlere temel (bağımlı) değişken, pivot içermeyen sütunlara karşılık gelen değişkenlere ise serbest değişken denir.`,
        ],
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Satırca Eşolon Form (REF) ve İndirgenmiş Eşolon Form (RREF)',
        body: [
          String.raw`Aşağıdaki koşullardan ilk üçünü sağlayan matris satırca eşolon formda (REF), dördünün tamamını sağlayan matris ise satırca indirgenmiş eşolon formda (RREF) adını alır.`,
        ],
        latex: String.raw`\begin{aligned}
1.\ & \text{Tamamı sıfır olan satırlar varsa matrisin en altında yer alır.} \\
2.\ & \text{Sıfır olmayan her satırın ilk sıfır olmayan elemanı (pivot) } 1\text{’dir.} \\
3.\ & \text{Ardışık iki sıfır dışı satırda, alttaki satırın ilk } 1\text{’i üsttekinin sağındadır.} \\
4.\ & \text{İlk } 1\text{ içeren her sütunda, ilk } 1\text{ dışındaki tüm elemanlar } 0\text{’dır.}
\end{aligned}`,
      },
      {
        type: 'diagram',
        diagramId: 'echelon-pivots-free',
        caption: String.raw`Bir RREF ilaveli matriste basamak yapısı: $x_1, x_2, x_4$ sütunları pivot (temel değişken) sütunlarıdır ve her pivotun üstü ile altı sıfırdır. $x_3$ sütununda pivot olmadığından $x_3 = t$ serbest değişkendir.`,
      },
      {
        type: 'table',
        headers: ['Matris', 'Sınıflandırma', 'Gerekçe'],
        rows: [
          [
            String.raw`$\begin{bmatrix} 1 & 2 & 0 \\ 0 & 1 & 4 \end{bmatrix}$`,
            'REF (RREF değil)',
            String.raw`İlk 3 kural sağlanır; ancak 2. pivot sütununda pivotun üstünde $2 \ne 0$ duruyor.`,
          ],
          [
            String.raw`$\begin{bmatrix} 1 & 0 & -8 \\ 0 & 1 & 4 \end{bmatrix}$`,
            'RREF (ve REF)',
            String.raw`Dört kuralın tamamı sağlanır; her pivot sütununda $1$ dışındaki bütün elemanlar $0$’dır.`,
          ],
          [
            String.raw`$\begin{bmatrix} 0 & 0 & 0 \\ 1 & 0 & 2 \end{bmatrix}$`,
            'İkisi de değil',
            'Tamamı sıfır olan satır en altta değil (1. kural ihlali).',
          ],
          [
            String.raw`$\begin{bmatrix} 1 & 0 & 3 \\ 0 & 2 & 4 \end{bmatrix}$`,
            'İkisi de değil',
            String.raw`2. satırın ilk sıfır olmayan elemanı $2$’dir, $1$ değil (2. kural ihlali).`,
          ],
          [
            String.raw`$\begin{bmatrix} 0 & 1 & 0 \\ 1 & 0 & 2 \end{bmatrix}$`,
            'İkisi de değil',
            String.raw`Alttaki pivot (1. sütun), üstteki pivotun (2. sütun) solunda kalıyor (3. kural ihlali).`,
          ],
        ],
        caption: String.raw`Her RREF matrisi aynı zamanda REF’tir; ancak tersi doğru değildir.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'RREF’nin Tekliği',
        body: [
          String.raw`Her matris satırca tam olarak bir tek indirgenmiş eşolon forma (RREF) denktir. İndirgeme sırasında farklı kişiler farklı satır takasları veya ara işlemler seçse bile 4. kuralı da tamamladıklarında aynı RREF matrisine ulaşırlar.`,
          String.raw`Buna karşılık REF tek değildir: pivotların üstündeki sayılar farklı seçimlerle değişebildiğinden aynı matrisin birden fazla geçerli REF biçimi bulunabilir.`,
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'İki Yasak Hamle: Sıfırla Çarpma ve Sütun İşlemi',
        body: [
          String.raw`1. Bir satırı $c = 0$ ile çarpmak ($0R_i \to R_i$) o denklemi tamamen siler ve geri döndürülemez. Orijinal sistemin sağlamadığı sahte çözümler çözüm kümesine sızar.`,
          String.raw`2. Lineer sistem çözerken sütunların yerini değiştirmeyin veya bir sütunu diğerine eklemeyin. Her sütun belirli bir bilinmeyene ($x_1, x_2, \dots$) bağlı olduğundan sütun işlemleri değişkenlerin kimliğini karıştırır; yalnız satır işlemleri kullanılır.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t3-ex-01',
        title: 'Karışık Denklemlerden İlaveli Matris Kurma',
        problem: String.raw`Aşağıdaki lineer sistemin değişkenlerini $x, y, z$ sırasına hizalayarak ilaveli matrisini yazınız:
$$\begin{cases} 2z - x + 3 = 4y \\ y + 5x = 7 \\ 3x - 2z = 1 \end{cases}$$`,
        steps: [
          String.raw`Önce her denklemi bilinmeyenler solda ($x, y, z$ sırasıyla) ve sabit terim sağda olacak şekilde standart biçime taşırız.`,
          String.raw`1. denklem: $2z - x + 3 = 4y \iff -x - 4y + 2z = -3$.`,
          String.raw`2. denklem: $5x + y + 0z = 7$ (eksik olan $z$ değişkeni için $0$ yer tutucu eklenir).`,
          String.raw`3. denklem: $3x + 0y - 2z = 1$ (eksik olan $y$ değişkeni için $0$ yer tutucu eklenir).`,
          String.raw`Katsayıları solda, sabitleri çizginin sağında birleştirerek $3 \times 4$ ilaveli matrisi yazarız.`,
        ],
        finalAnswer: String.raw`$\left[\begin{array}{ccc|c} -1 & -4 & 2 & -3 \\ 5 & 1 & 0 & 7 \\ 3 & 0 & -2 & 1 \end{array}\right]$.`,
      },
      {
        id: 'ch2-t3-ex-02',
        title: '3×4 Matrisi Adım Adım REF ve RREF Biçimine İndirgeme',
        problem: String.raw`$$M = \begin{bmatrix} 0 & 2 & -4 & 6 \\ 1 & -1 & 3 & 2 \\ 2 & 0 & 2 & 10 \end{bmatrix}$$ matrisini her satır işlemini ve ara matrisi göstererek önce REF, ardından RREF biçimine getiriniz.`,
        steps: [
          String.raw`1. sütunun en üstündeki eleman $0$ olduğundan hemen $R_1 \leftrightarrow R_2$ takası yaparak $1$’i en üste alırız: $\begin{bmatrix} 1 & -1 & 3 & 2 \\ 0 & 2 & -4 & 6 \\ 2 & 0 & 2 & 10 \end{bmatrix}$.`,
          String.raw`$(1,1)$ pivotunun altındaki $2$’yi sıfırlamak için $R_3 - 2R_1 \to R_3$ uygularız. 3. satır $(2 - 2(1),\; 0 - 2(-1),\; 2 - 2(3),\; 10 - 2(2)) = (0, 2, -4, 6)$ olur: $\begin{bmatrix} 1 & -1 & 3 & 2 \\ 0 & 2 & -4 & 6 \\ 0 & 2 & -4 & 6 \end{bmatrix}$.`,
          String.raw`2. satırın ilk sıfır olmayan elemanı $2$’yi pivot $1$ yapmak için $\frac{1}{2}R_2 \to R_2$ uygularız: $\begin{bmatrix} 1 & -1 & 3 & 2 \\ 0 & 1 & -2 & 3 \\ 0 & 2 & -4 & 6 \end{bmatrix}$.`,
          String.raw`Yeni pivotun altındaki $2$’yi sıfırlamak için $R_3 - 2R_2 \to R_3$ uygularız. 3. satır $(0,\; 2 - 2(1),\; -4 - 2(-2),\; 6 - 2(3)) = (0, 0, 0, 0)$ olur: $\begin{bmatrix} 1 & -1 & 3 & 2 \\ 0 & 1 & -2 & 3 \\ 0 & 0 & 0 & 0 \end{bmatrix}$. İlk üç kural sağlandığından bu matris REF biçimindedir.`,
          String.raw`RREF için 2. pivotun üstündeki $-1$’i sıfırlamak üzere $R_1 + R_2 \to R_1$ uygularız. 1. satır $(1 + 0,\; -1 + 1,\; 3 + (-2),\; 2 + 3) = (1, 0, 1, 5)$ olur: $\begin{bmatrix} 1 & 0 & 1 & 5 \\ 0 & 1 & -2 & 3 \\ 0 & 0 & 0 & 0 \end{bmatrix}$.`,
          String.raw`Son kontrol: pivotlar $(1,1)$ ve $(2,2)$ konumlarında $1$’dir, sıfır satırı en alttadır ve her pivot sütununun diğer tüm elemanları $0$’dır. ($M$ bir ilaveli matris sayılırsa $x_3 = t$ için $(5 - t, 3 + 2t, t)$ elde edilir; $t = 0$ yani $(5, 3, 0)$ orijinal $M$ satırlarında $6, 2, 10$ verir.)`,
        ],
        finalAnswer: String.raw`$\text{RREF}(M) = \begin{bmatrix} 1 & 0 & 1 & 5 \\ 0 & 1 & -2 & 3 \\ 0 & 0 & 0 & 0 \end{bmatrix}$.`,
      },
      {
        id: 'ch2-t3-ex-03',
        title: 'REF, RREF ve İkisi de Değil Sınıflandırması',
        problem: String.raw`Aşağıdaki matrisleri REF, RREF veya ikisi de değil olarak sınıflandırınız; her birinde pivot ve serbest sütunları (veya ihlal edilen kuralı) belirtiniz:
$$A = \begin{bmatrix} 0 & 1 & 4 & 0 & 3 \\ 0 & 0 & 0 & 1 & 2 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}, \quad B = \begin{bmatrix} 1 & 2 & -5 & 2 \\ 0 & 1 & 2 & -3 \\ 0 & 0 & 1 & 6 \end{bmatrix}, \quad C = \begin{bmatrix} 1 & 3 & 0 & 2 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 1 & 2 \end{bmatrix}, \quad D = \begin{bmatrix} 1 & 2 & 3 \\ 0 & 2 & 0 \\ 0 & 0 & 1 \end{bmatrix}$$`,
        steps: [
          String.raw`$A$: Sıfır satırı en altta (1), ilk sıfır dışı elemanlar $1$ (2), 2. pivot 4. sütunda yani 1. pivotun (2. sütun) sağında (3) ve hem 2. hem 4. sütunda $1$ dışındaki tüm elemanlar $0$ (4). RREF’tir (ve dolayısıyla REF’tir). Pivot sütunları 2 ve 4; serbest sütunlar 1, 3 ve 5’tir (tamamı sıfır olan 1. sütun da serbesttir).`,
          String.raw`$B$: İlk üç kural sağlanır; ancak 2. sütunda $1$’in üstünde $2$, 3. sütunda ise $-5$ ve $2$ sıfırdan farklıdır. REF’tir, RREF değildir. Pivot sütunları 1, 2 ve 3’tür.`,
          String.raw`$C$: Tamamı sıfır olan 2. satır en altta değildir (1. kural ihlali). İkisi de değildir. ($R_2 \leftrightarrow R_3$ takası yapılırsa RREF’e dönüşür.)`,
          String.raw`$D$: 2. satırın ilk sıfır olmayan elemanı $2$’dir, $1$ değildir (2. kural ihlali). İkisi de değildir. ($\frac{1}{2}R_2 \to R_2$ uygulanırsa REF olur.)`,
        ],
        finalAnswer: String.raw`$A$: RREF (pivot sütunları 2, 4); $B$: yalnız REF (pivot sütunları 1, 2, 3); $C$ ve $D$: ikisi de değil.`,
      },
    ],
    tryIt: [
      {
        id: 'ch2-t3-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$$P = \begin{bmatrix} 1 & 3 & 0 \\ 0 & 1 & 2 \\ 0 & 0 & 0 \end{bmatrix}$$ matrisi REF midir, RREF midir? RREF değilse onu tek bir satır işlemiyle RREF biçimine getiriniz.`,
        steps: [
          String.raw`1. kural: sıfır satırı (3. satır) en altta (sağlanıyor). 2. kural: sıfır dışı satırların ilk elemanları $1$ (sağlanıyor). 3. kural: 2. pivot 2. sütunda, 1. pivotun sağında (sağlanıyor). Dolayısıyla $P$ REF’tir.`,
          String.raw`4. kural: 2. sütundaki pivotun üstünde $3 \ne 0$ bulunduğundan RREF değildir.`,
          String.raw`$R_1 - 3R_2 \to R_1$ uygularız. 1. satır $(1 - 3(0),\; 3 - 3(1),\; 0 - 3(2)) = (1, 0, -6)$ olur.`,
        ],
        answer: String.raw`REF’tir, RREF değildir. $R_1 - 3R_2 \to R_1$ sonrası $\text{RREF}(P) = \begin{bmatrix} 1 & 0 & -6 \\ 0 & 1 & 2 \\ 0 & 0 & 0 \end{bmatrix}$.`,
      },
      {
        id: 'ch2-t3-try-02',
        difficulty: 'Temel',
        prompt: String.raw`Aşağıdaki elementer satır işlemlerinin her birini tam olarak geri alan ters elementer satır işlemini yazınız:
(a) $R_2 \leftrightarrow R_4$
(b) $-5R_3 \to R_3$
(c) $R_1 + 7R_2 \to R_1$`,
        steps: [
          String.raw`(a) İki satırı tekrar aynı şekilde yer değiştirmek orijinal sırayı geri getirir: $R_2 \leftrightarrow R_4$.`,
          String.raw`(b) $-5$ ile çarpmanın tersi $\frac{1}{-5} = -\frac{1}{5}$ ile çarpmaktır: $-\frac{1}{5}R_3 \to R_3$.`,
          String.raw`(c) 2. satır değişmeden kaldığı için onun $7$ katını 1. satırdan çıkarmak işlemi sıfırlar: $R_1 - 7R_2 \to R_1$.`,
        ],
        answer: String.raw`(a) $R_2 \leftrightarrow R_4$; (b) $-\frac{1}{5}R_3 \to R_3$; (c) $R_1 - 7R_2 \to R_1$.`,
      },
      {
        id: 'ch2-t3-try-03',
        difficulty: 'Orta',
        prompt: String.raw`$$Q = \begin{bmatrix} 1 & 3 & -2 & 0 \\ 2 & 6 & -3 & 5 \\ -1 & -3 & 3 & 5 \end{bmatrix}$$ matrisini RREF biçimine indirgeyiniz ve $Q$’yu bir katsayılar matrisi gibi düşünerek pivot ile serbest sütunları belirleyiniz.`,
        steps: [
          String.raw`1. sütundaki pivotun altını sıfırlamak için $R_2 - 2R_1 \to R_2$ ve $R_3 + R_1 \to R_3$ uygularız: 2. satır $(0, 0, 1, 5)$, 3. satır $(0, 0, 1, 5)$ olur: $\begin{bmatrix} 1 & 3 & -2 & 0 \\ 0 & 0 & 1 & 5 \\ 0 & 0 & 1 & 5 \end{bmatrix}$.`,
          String.raw`2. sütunda sıfır dışı aday olmadığından 3. sütuna geçeriz. $(2,3)$ pivotu zaten $1$’dir; altını sıfırlamak için $R_3 - R_2 \to R_3$ uygularız: $\begin{bmatrix} 1 & 3 & -2 & 0 \\ 0 & 0 & 1 & 5 \\ 0 & 0 & 0 & 0 \end{bmatrix}$ (REF).`,
          String.raw`$(2,3)$ pivotunun üstündeki $-2$’yi sıfırlamak için $R_1 + 2R_2 \to R_1$ uygularız; 1. satır $(1 + 0,\; 3 + 0,\; -2 + 2,\; 0 + 10) = (1, 3, 0, 10)$ olur.`,
          String.raw`Kontrol ($Q\mathbf{x} = \mathbf{0}$ için): $x_2 = s, x_4 = t$ ile $x_1 = -3s - 10t, x_3 = -5t$. Örnek olarak $(-3, 1, 0, 0)$ ve $(-10, 0, -5, 1)$ vektörleri $Q$’nun üç satırını da $0$ yapar.`,
        ],
        answer: String.raw`$\text{RREF}(Q) = \begin{bmatrix} 1 & 3 & 0 & 10 \\ 0 & 0 & 1 & 5 \\ 0 & 0 & 0 & 0 \end{bmatrix}$; pivot sütunları 1 ve 3, serbest sütunlar 2 ve 4.`,
      },
      {
        id: 'ch2-t3-try-04',
        difficulty: 'İleri',
        prompt: String.raw`$\begin{cases} x + 2y + z = 3 \\ 2x + 5y + 4z = 8 \end{cases}$ sisteminin ilaveli matrisine yanlışlıkla $0R_2 \to R_2$ işlemi uygulandığını varsayınız. Orijinal çözüm kümesi ile bozulmuş çözüm kümesini karşılaştırıp orijinal sistemi sağlamayan somut bir sahte çözüm gösteriniz.`,
        steps: [
          String.raw`Orijinal sistemin ilaveli matrisi $\left[\begin{array}{ccc|c} 1 & 2 & 1 & 3 \\ 2 & 5 & 4 & 8 \end{array}\right]$. $R_2 - 2R_1 \to R_2$ ile $\left[\begin{array}{ccc|c} 1 & 2 & 1 & 3 \\ 0 & 1 & 2 & 2 \end{array}\right]$, ardından $R_1 - 2R_2 \to R_1$ ile $\left[\begin{array}{ccc|c} 1 & 0 & -3 & -1 \\ 0 & 1 & 2 & 2 \end{array}\right]$ elde edilir.`,
          String.raw`$z = t \in \mathbb{R}$ serbest değişkeni ile orijinal çözüm kümesi $\{(-1 + 3t,\; 2 - 2t,\; t) \mid t \in \mathbb{R}\}$ doğrusudur. Sağlama: $(-1 + 3t) + 2(2 - 2t) + t = 3$ ve $2(-1 + 3t) + 5(2 - 2t) + 4t = 8$.`,
          String.raw`Bozulmuş sistem ($0R_2 \to R_2$) ise $\left[\begin{array}{ccc|c} 1 & 2 & 1 & 3 \\ 0 & 0 & 0 & 0 \end{array}\right]$ olup 2. denklem silinmiştir. $y = s, z = t \in \mathbb{R}$ serbest seçildiğinde çözüm kümesi $\{(3 - 2s - t,\; s,\; t) \mid s, t \in \mathbb{R}\}$ düzlemine genişler.`,
          String.raw`$s = 0, t = 0$ seçimi $(3, 0, 0)$ noktasını verir. Bu nokta bozulmuş sistemi sağlar ($3 = 3$, $0 = 0$) ancak orijinal 2. denklemde $2(3) + 5(0) + 4(0) = 6 \ne 8$ çelişkisini üretir.`,
        ],
        answer: String.raw`Orijinal: doğru $\{(-1 + 3t,\; 2 - 2t,\; t) \mid t \in \mathbb{R}\}$; bozulmuş: düzlem $\{(3 - 2s - t,\; s,\; t) \mid s, t \in \mathbb{R}\}$; örnek sahte çözüm: $(3, 0, 0)$.`,
      },
    ],
  },
  {
    id: 'ch2-t4',
    chapterId: 'ch2',
    number: '2.4',
    title: 'Gauss Yok Etme ve Gauss-Jordan Yöntemi',
    shortSummary: 'Geriye yerine koyma ve tam indirgeme ile lineer sistemlerin sistematik çözümü.',
    pdfPages: 'PDF s. 44–49',
    blocks: [
      {
        type: 'paragraph',
        text: String.raw`Satırca denkliğin verdiği güvenceyi şimdi eksiksiz bir çözüm algoritmasına dönüştürelim. Hem Gauss yok etme hem de Gauss-Jordan yöntemi aynı ileri aşamayı paylaşır: ilaveli matris $[A \mid \mathbf{b}]$ kurulur ve soldan sağa gidilerek her pivotun altı sıfırlanır. İki yöntem arasındaki tek fark, bu alt basamağa ulaştıktan sonra durup geriye yerine koyma mı yapacağımız yoksa yukarıya doğru da silme işlemine devam mı edeceğimizdir.`,
      },
      {
        type: 'heading',
        text: String.raw`İki Sistematik Yöntem`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Gauss Yok Etme Yöntemi',
        body: [
          String.raw`1. Sistemin ilaveli matrisi $[A \mid \mathbf{b}]$’yi kur.`,
          String.raw`2. İleri yok etme: Elementer satır işlemleriyle matrisi satırca eşolon forma (REF) indirge (her pivotu $1$ yap ve yalnızca altındaki elemanları sıfırla).`,
          String.raw`3. Geriye yerine koyma: Elde edilen üst üçgen sistemi denklemlere çevirip en alttaki satırdan başlayarak yukarıya doğru bilinmeyenleri tek tek çöz.`,
        ],
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Gauss-Jordan İndirgeme Yöntemi',
        body: [
          String.raw`1. Sistemin ilaveli matrisi $[A \mid \mathbf{b}]$’yi kur.`,
          String.raw`2. İleri yok etme ile REF biçimine ulaş.`,
          String.raw`3. Geri (yukarı) yok etme: En sağdaki pivottan başlayıp sola doğru ilerleyerek her pivotun üstündeki elemanları da sıfırla ve RREF’e ulaş. Sonucu doğrudan matristen oku.`,
        ],
      },
      {
        type: 'table',
        headers: ['Özellik', 'Gauss Yok Etme', 'Gauss-Jordan Yöntemi'],
        rows: [
          ['Hedef matris formu', 'REF (basamaklı üst üçgen)', 'RREF (tam indirgenmiş)'],
          ['Aşamalar', 'İleri yok etme + geriye yerine koyma', 'İleri yok etme + geri yok etme'],
          ['Çözümün okunması', 'Alttaki denklemden yukarı doğru yerine yazarak', 'Doğrudan satırlardan okunarak'],
          ['Ne zaman daha pratik?', 'Tek bir sistemi elde hızlı çözerken', String.raw`Ters matris ($[A \mid I_n]$) hesaplarken ve çok parametreli sistemleri temiz gösterirken`],
        ],
        caption: String.raw`İleri aşamanın sonuna geldiğinizde iki yöntem tamamen aynı noktadadır.`,
      },
      {
        type: 'heading',
        text: String.raw`İleri Aşamada Adım Sırası`,
      },
      {
        type: 'list',
        ordered: true,
        items: [
          String.raw`Sol taraftaki katsayı sütunlarında henüz kullanılmamış en soldaki sıfır dışı sütunu bul (tüm sütun sıfırsa atla ve sağa geç).`,
          String.raw`Seçili sütunun çalışılan satır ve altındaki kısmından sıfır olmayan bir eleman seç; mümkünse o satırı takas ($R_i \leftrightarrow R_j$) ile çalışma satırının en üstüne al.`,
          String.raw`Pivot konumundaki eleman $p \ne 1$ ise $\frac{1}{p}R_i \to R_i$ işlemiyle pivotu $1$ yap.`,
          String.raw`Pivotun altındaki sıfır olmayan her $a$ elemanı için $R_k - aR_i \to R_k$ uygulayarak sütunun altını tamamen sıfırla.`,
          String.raw`Çalışma satırını sabitleyip kalan alt satırlarda aynı döngüyü tekrarla; altta sıfır dışı satır kalmayınca REF tamamlanmıştır.`,
        ],
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Kesirlerden Kaçınma Stratejisi',
        body: [
          String.raw`Pivot sütununun en üstünde $3$ veya $7$ dururken alt satırlardan birinde $1$ veya $-1$ varsa, hemen bölme yapmak yerine önce satır takası ($R_i \leftrightarrow R_j$) uygulayın. Ayrıca REF’te pivotu $1$ yapmak zorunlu olsa da Gauss yok etme sırasında bir satırın altını sıfırladıktan sonra kesirden kaçınmak için ölçeklemeyi en sona erteleyebilirsiniz (böylece yalnız son adımda temiz bölme yaparsınız).`,
        ],
      },
      {
        type: 'heading',
        text: String.raw`Son Matrisi Okuma: Üç Olası Sonuç`,
      },
      {
        type: 'table',
        headers: ['Eşolon Matristeki İz', 'Anlamı', 'Yapılacak İşlem'],
        rows: [
          [
            String.raw`$[\,0\;0\;\cdots\;0 \mid c\,]$ ve $c \ne 0$`,
            String.raw`$0 = c$ çelişkisi (tutarsız)`,
            String.raw`Hemen durun; çözüm kümesi boş kümedir ($\varnothing$).`,
          ],
          [
            'Çelişki yok ve sol bloktaki her sütunda pivot var',
            'Serbest değişken yok (tek çözüm)',
            String.raw`REF ise geriye yerine koyma, RREF ise doğrudan sağ sütunu okuyarak tek $(x_1, \dots, x_n)$ çözümünü yazın.`,
          ],
          [
            'Çelişki yok ancak sol blokta pivot olmayan sütun(lar) var',
            'Serbest değişken var (sonsuz çözüm)',
            String.raw`Her serbest değişkene $s, t \in \mathbb{R}$ parametresi atayıp temel değişkenleri onların cinsinden yazın.`,
          ],
        ],
        caption: String.raw`Çelişki satırı kontrolünü her zaman en önce yapın; sol blokta ne kadar pivot olursa olsun tek bir $[0\;\cdots\;0 \mid c]$ ($c \ne 0$) satırı sistemi tutarsız kılar.`,
      },
      {
        type: 'paragraph',
        text: String.raw`Sonsuz çözüm durumunda RREF okuması özellikle berraktır: her temel değişken kendi satırında katsayısı $1$ olarak tek başına durur ve diğer temel değişkenlerin sütunlarında zaten $0$ vardır. Böylece her satırı doğrudan temel değişken = sabit − (serbest değişkenli terimler) biçiminde yazarız; sonucu ayrıca bir sabit vektör ile parametrelerin çarptığı yön vektörlerinin toplamı (vektör parametrik biçim) olarak toplamak geometriyi hemen gösterir.`,
      },
      {
        type: 'formula',
        latex: String.raw`\left[\begin{array}{cccc|c} 1 & 0 & 2 & 0 & 5 \\ 0 & 1 & -1 & 0 & 3 \\ 0 & 0 & 0 & 1 & -2 \end{array}\right] \;\xrightarrow{x_3 = t}\; \begin{bmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{bmatrix} = \begin{bmatrix} 5 \\ 3 \\ 0 \\ -2 \end{bmatrix} + t\begin{bmatrix} -2 \\ 1 \\ 1 \\ 0 \end{bmatrix}, \quad t \in \mathbb{R}`,
        caption: String.raw`2.3’teki diyagram matrisinin doğrudan çözümü: $t = 0$ özel çözümü $(5, 3, 0, -2)$ noktasını, $(-2, 1, 1, 0)$ ise doğrunun doğrultusunu verir.`,
      },
      {
        type: 'heading',
        text: String.raw`Sağlama, Parametre Analizi ve Kaynak Notlardaki İki Düzeltme`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Her Çözümü Orijinal Sisteme Geri Koyun',
        body: [
          String.raw`Tek bir aritmetik hatası tüm satırları kaydırabilir. Bulduğunuz tek çözümü veya parametrik genel çözümü mutlaka ara matrise değil, başlangıçtaki orijinal denklemlerin tamamına yerleştirerek doğrulayın. Parametreli bir sistemde ise bir pivot konumunda $k - 2$ gibi değişken içeren bir ifade oluştuğunda önce o ifadeyi sıfır yapan $k$ değerini ayrıca test edin.`,
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Kaynak Notlara Dair Doğruluk Notu (PDF s. 45 ve s. 47)',
        body: [
          String.raw`Ders notlarının 45. sayfasındaki “$A$ bir $n \times n$ kare matris ise $A\mathbf{x} = \mathbf{b}$ tek çözüme sahiptir” notu eksiktir: kare sistemler de sonsuz çözümlü veya tutarsız olabilir (örneğin $x + y = 1$, $2x + 2y = 2$ veya $x + y = 1$, $x + y = 2$). Tek çözüm garantisi için $A$’nın terslenebilir (yani her sütununda pivot bulunan, $\text{RREF}(A) = I_n$) olması gerekir.`,
          String.raw`Benzer biçimde 47. sayfadaki “$m \ne n$ ise $A\mathbf{x} = \mathbf{b}$ ya sonsuz çözümlüdür ya da çözümsüzdür” ifadesi yalnızca $m < n$ (denklem sayısı bilinmeyenden az) durumu için doğrudur. Denklem sayısı bilinmeyenden fazla olduğunda ($m > n$) tutarlı bir sistem tek çözüme de sahip olabilir: örneğin $x = 1$, $y = 2$, $x + y = 3$ sistemi ($m = 3 > n = 2$) tek $(1, 2)$ çözümüne sahiptir.`,
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Parametreli Satırlarda Sıfıra Bölme Uyarısı',
        body: [
          String.raw`Pivot konumunda $(k - 2)(k + 2)$ gibi $k$’ye bağlı bir çarpan çıktığında doğrudan $\frac{1}{(k - 2)(k + 2)}R_3 \to R_3$ uygulamayın. Bunu yalnız $k \ne \pm 2$ varsayımı altında yapabilirsiniz; $k = 2$ ve $k = -2$ değerlerini ise ilk satır işleminden sonraki matrise ayrı ayrı yazıp tek tek sınıflandırmanız gerekir.`,
        ],
      },
      {
        type: 'paragraph',
        text: String.raw`Tüm bu yöntemlerin özel ama çok sık karşılaşılan bir durumu, sağ taraf sütununun tamamen sıfır olduğu $A\mathbf{x} = \mathbf{0}$ sistemleridir. Sıfır sütunu hiçbir zaman çelişki üretemediği için bu sistemler özel bir teoremle birlikte bir sonraki konu olan homojen lineer sistemlerde incelenir.`,
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t4-ex-01',
        title: 'Tek Çözümlü 3×3 Sistem: Gauss ve Gauss-Jordan Karşılaştırması',
        problem: String.raw`$$\begin{cases} x + y + z = 6 \\ 2x - y + z = 3 \\ x + 2y - z = 2 \end{cases}$$ sistemini önce Gauss yok etme yöntemiyle, ardından aynı REF matrisinden devam ederek Gauss-Jordan indirgeme yöntemiyle çözünüz.`,
        steps: [
          String.raw`İlaveli matrisi $x, y, z$ sırasıyla kurarız: $\left[\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 2 & -1 & 1 & 3 \\ 1 & 2 & -1 & 2 \end{array}\right]$.`,
          String.raw`$(1,1)$ pivotu zaten $1$’dir. Altını sıfırlamak için $R_2 - 2R_1 \to R_2$ ($(0, -3, -1 \mid -9)$) ve $R_3 - R_1 \to R_3$ ($(0, 1, -2 \mid -4)$) uygularız: $\left[\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 0 & -3 & -1 & -9 \\ 0 & 1 & -2 & -4 \end{array}\right]$.`,
          String.raw`3. satırın 2. sütununda temiz bir $1$ olduğu için kesirden kaçınmak adına $R_2 \leftrightarrow R_3$ takası yaparız: $\left[\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 0 & 1 & -2 & -4 \\ 0 & -3 & -1 & -9 \end{array}\right]$.`,
          String.raw`2. pivotun altındaki $-3$’ü sıfırlamak için $R_3 + 3R_2 \to R_3$ uygularız; 3. satır $(0,\; -3 + 3(1),\; -1 + 3(-2) \mid -9 + 3(-4)) = (0, 0, -7 \mid -21)$ olur: $\left[\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 0 & 1 & -2 & -4 \\ 0 & 0 & -7 & -21 \end{array}\right]$.`,
          String.raw`3. pivotu $1$ yapmak için $-\frac{1}{7}R_3 \to R_3$ uygularız: $\left[\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 0 & 1 & -2 & -4 \\ 0 & 0 & 1 & 3 \end{array}\right]$ (REF).`,
          String.raw`Gauss geriye yerine koyma: 3. satırdan $z = 3$; 2. satırdan $y - 2(3) = -4 \Rightarrow y = 2$; 1. satırdan $x + 2 + 3 = 6 \Rightarrow x = 1$.`,
          String.raw`Gauss-Jordan devamı (RREF): önce $R_2 + 2R_3 \to R_2$ ve $R_1 - R_3 \to R_1$ ile 3. sütunu temizleriz: $\left[\begin{array}{ccc|c} 1 & 1 & 0 & 3 \\ 0 & 1 & 0 & 2 \\ 0 & 0 & 1 & 3 \end{array}\right]$. Ardından $R_1 - R_2 \to R_1$ uygularız: $\left[\begin{array}{ccc|c} 1 & 0 & 0 & 1 \\ 0 & 1 & 0 & 2 \\ 0 & 0 & 1 & 3 \end{array}\right]$. Doğrudan $(x, y, z) = (1, 2, 3)$ okunur.`,
          String.raw`Orijinal sistemde sağlama: $1 + 2 + 3 = 6$, $2(1) - 2 + 3 = 3$ ve $1 + 2(2) - 3 = 2$.`,
        ],
        finalAnswer: String.raw`Tek çözüm: $(x, y, z) = (1, 2, 3)$.`,
      },
      {
        id: 'ch2-t4-ex-02',
        title: 'Sonsuz Çözümlü 3×4 Sistem (İki Serbest Değişken)',
        problem: String.raw`$$\begin{cases} x_1 + 2x_2 - x_3 + x_4 = 3 \\ 2x_1 + 4x_2 - x_3 + 3x_4 = 8 \\ -x_1 - 2x_2 + 2x_3 = -1 \end{cases}$$ sistemini Gauss-Jordan yöntemiyle çözünüz ve genel çözümü hem bileşen hem vektör biçiminde yazınız.`,
        steps: [
          String.raw`İlaveli matrisi $x_4$ için eksik $0$ yer tutucusuyla kurarız: $\left[\begin{array}{cccc|c} 1 & 2 & -1 & 1 & 3 \\ 2 & 4 & -1 & 3 & 8 \\ -1 & -2 & 2 & 0 & -1 \end{array}\right]$.`,
          String.raw`1. sütunu temizlemek için $R_2 - 2R_1 \to R_2$ ($(0, 0, 1, 1 \mid 2)$) ve $R_3 + R_1 \to R_3$ ($(0, 0, 1, 1 \mid 2)$) uygularız: $\left[\begin{array}{cccc|c} 1 & 2 & -1 & 1 & 3 \\ 0 & 0 & 1 & 1 & 2 \\ 0 & 0 & 1 & 1 & 2 \end{array}\right]$.`,
          String.raw`2. sütunda çalışılacak satırlarda sıfır dışı eleman yok; 3. sütuna geçeriz. $(2,3)$ pivotu $1$’dir; altını sıfırlamak için $R_3 - R_2 \to R_3$ uygularız: $\left[\begin{array}{cccc|c} 1 & 2 & -1 & 1 & 3 \\ 0 & 0 & 1 & 1 & 2 \\ 0 & 0 & 0 & 0 & 0 \end{array}\right]$ (REF).`,
          String.raw`RREF için $(2,3)$ pivotunun üstündeki $-1$’i $R_1 + R_2 \to R_1$ ile sıfırlarız; 1. satır $(1, 2, 0, 2 \mid 5)$ olur: $\left[\begin{array}{cccc|c} 1 & 2 & 0 & 2 & 5 \\ 0 & 0 & 1 & 1 & 2 \\ 0 & 0 & 0 & 0 & 0 \end{array}\right]$.`,
          String.raw`Çelişki satırı yoktur. Pivot sütunları 1 ($x_1$) ve 3 ($x_3$); serbest sütunlar 2 ($x_2$) ve 4 ($x_4$). $x_2 = s$, $x_4 = t$ ($s, t \in \mathbb{R}$) seçersek satırlardan $x_1 = 5 - 2s - 2t$ ve $x_3 = 2 - t$ bulunur.`,
          String.raw`Genel çözümün orijinal 3 denklemde sağlaması: (1) $(5 - 2s - 2t) + 2s - (2 - t) + t = 3$; (2) $2(5 - 2s - 2t) + 4s - (2 - t) + 3t = 8$; (3) $-(5 - 2s - 2t) - 2s + 2(2 - t) = -1$.`,
        ],
        finalAnswer: String.raw`$(x_1, x_2, x_3, x_4) = (5 - 2s - 2t,\; s,\; 2 - t,\; t) = (5, 0, 2, 0) + s(-2, 1, 0, 0) + t(-2, 0, -1, 1)$, $s, t \in \mathbb{R}$.`,
      },
      {
        id: 'ch2-t4-ex-03',
        title: 'Tutarsız (Çözümsüz) 3×3 Sistem',
        problem: String.raw`$$\begin{cases} x_1 - 2x_2 + x_3 = 2 \\ 2x_1 - 3x_2 + 3x_3 = 7 \\ 3x_1 - 5x_2 + 4x_3 = 10 \end{cases}$$ sisteminin tutarlılık durumunu ve çözüm kümesini belirleyiniz.`,
        steps: [
          String.raw`İlaveli matrisi kurarız: $\left[\begin{array}{ccc|c} 1 & -2 & 1 & 2 \\ 2 & -3 & 3 & 7 \\ 3 & -5 & 4 & 10 \end{array}\right]$.`,
          String.raw`$(1,1)$ pivotunun altını sıfırlamak için $R_2 - 2R_1 \to R_2$ ($(0,\; -3 + 4,\; 3 - 2 \mid 7 - 4) = (0, 1, 1 \mid 3)$) ve $R_3 - 3R_1 \to R_3$ ($(0,\; -5 + 6,\; 4 - 3 \mid 10 - 6) = (0, 1, 1 \mid 4)$) uygularız: $\left[\begin{array}{ccc|c} 1 & -2 & 1 & 2 \\ 0 & 1 & 1 & 3 \\ 0 & 1 & 1 & 4 \end{array}\right]$.`,
          String.raw`2. ve 3. satırların sol kısımları aynı, sabitleri farklıdır. $R_3 - R_2 \to R_3$ uygulandığında 3. satır $(0, 0, 0 \mid 1)$ olur: $\left[\begin{array}{ccc|c} 1 & -2 & 1 & 2 \\ 0 & 1 & 1 & 3 \\ 0 & 0 & 0 & 1 \end{array}\right]$.`,
          String.raw`Son satır $0x_1 + 0x_2 + 0x_3 = 1$, yani $0 = 1$ çelişkisini verir. (Dikkat edilirse orijinal 1. ve 2. denklemlerin toplamı $3x_1 - 5x_2 + 4x_3 = 9$ verir; bu ise 3. denklemdeki $10$ değeriyle çelişir.)`,
        ],
        finalAnswer: String.raw`Sistem tutarsızdır; çözüm kümesi boş kümedir ($\varnothing$).`,
      },
      {
        id: 'ch2-t4-ex-04',
        title: 'Parametre k’ye Bağlı 3×3 Sistem Tartışması',
        problem: String.raw`$$\begin{cases} x + y + z = 2 \\ x + 2y + z = 3 \\ x + y + (k^2 - 3)z = k \end{cases}$$ sisteminin (a) tek çözümlü, (b) sonsuz çözümlü, (c) tutarsız olduğu $k \in \mathbb{R}$ değerlerini bulunuz ve her tutarlı durumda çözümü yazınız.`,
        steps: [
          String.raw`İlaveli matrisi kurarız: $\left[\begin{array}{ccc|c} 1 & 1 & 1 & 2 \\ 1 & 2 & 1 & 3 \\ 1 & 1 & k^2 - 3 & k \end{array}\right]$.`,
          String.raw`Parametreye bölmeden önce 1. sütunun altını sıfırlarız: $R_2 - R_1 \to R_2$ ve $R_3 - R_1 \to R_3$ ile $\left[\begin{array}{ccc|c} 1 & 1 & 1 & 2 \\ 0 & 1 & 0 & 1 \\ 0 & 0 & k^2 - 4 & k - 2 \end{array}\right]$ elde edilir.`,
          String.raw`3. satırdaki pivot adayı $k^2 - 4 = (k - 2)(k + 2)$’dir. Sıfıra bölmemek için $k = 2$, $k = -2$ ve $k \ne \pm 2$ durumlarını ayırırız.`,
          String.raw`Durum 1 ($k = 2$): 3. satır $(0, 0, 0 \mid 0)$ olur; çelişki yoktur ve $z$ sütunu serbesttir. $z = t \in \mathbb{R}$ ile 2. satırdan $y = 1$, 1. satırdan $x = 2 - 1 - t = 1 - t$ çıkar (sonsuz çözüm). Sağlama ($k = 2$): $(1-t)+1+t=2$, $(1-t)+2+t=3$, $(1-t)+1+(1)t=2$.`,
          String.raw`Durum 2 ($k = -2$): 3. satır $(0, 0, 0 \mid -4)$ olur; $0 = -4$ çelişkisi nedeniyle sistem tutarsızdır ($\varnothing$).`,
          String.raw`Durum 3 ($k \ne \pm 2$): $(k - 2)(k + 2) \ne 0$ olduğundan 3. satırı böleriz: $z = \frac{k - 2}{(k - 2)(k + 2)} = \frac{1}{k + 2}$. Geriye yerine koyma ile $y = 1$ ve $x = 2 - 1 - \frac{1}{k + 2} = \frac{k + 1}{k + 2}$ (tek çözüm). Sağlama: 3. denklemde $\frac{k + 1}{k + 2} + 1 + \frac{k^2 - 3}{k + 2} = \frac{k^2 + k - 2}{k + 2} + 1 = (k - 1) + 1 = k$.`,
        ],
        finalAnswer: String.raw`(a) $k \ne \pm 2$: tek çözüm $\left(\frac{k + 1}{k + 2},\; 1,\; \frac{1}{k + 2}\right)$; (b) $k = 2$: sonsuz çözüm $\{(1 - t,\; 1,\; t) \mid t \in \mathbb{R}\}$; (c) $k = -2$: çözüm yok ($\varnothing$).`,
      },
    ],
    tryIt: [
      {
        id: 'ch2-t4-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$$\begin{cases} 2x - y + z = 5 \\ x + y - z = 1 \\ x - 2y + 3z = 8 \end{cases}$$ sistemini Gauss yok etme yöntemiyle çözünüz ve bulduğunuz çözümü orijinal denklemlerde doğrulayınız.`,
        hint: String.raw`İlk adımda $R_1 \leftrightarrow R_2$ takası yaparak $1$’i sol üst köşeye alın.`,
        steps: [
          String.raw`İlaveli matriste $R_1 \leftrightarrow R_2$ takası yaparız: $\left[\begin{array}{ccc|c} 1 & 1 & -1 & 1 \\ 2 & -1 & 1 & 5 \\ 1 & -2 & 3 & 8 \end{array}\right]$.`,
          String.raw`$R_2 - 2R_1 \to R_2$ ve $R_3 - R_1 \to R_3$ ile $\left[\begin{array}{ccc|c} 1 & 1 & -1 & 1 \\ 0 & -3 & 3 & 3 \\ 0 & -3 & 4 & 7 \end{array}\right]$ elde edilir.`,
          String.raw`$-\frac{1}{3}R_2 \to R_2$ sonrası $\left[\begin{array}{ccc|c} 1 & 1 & -1 & 1 \\ 0 & 1 & -1 & -1 \\ 0 & -3 & 4 & 7 \end{array}\right]$; ardından $R_3 + 3R_2 \to R_3$ ile REF: $\left[\begin{array}{ccc|c} 1 & 1 & -1 & 1 \\ 0 & 1 & -1 & -1 \\ 0 & 0 & 1 & 4 \end{array}\right]$.`,
          String.raw`Geriye yerine koyma: $z = 4$; $y - 4 = -1 \Rightarrow y = 3$; $x + 3 - 4 = 1 \Rightarrow x = 2$.`,
          String.raw`Sağlama: $2(2) - 3 + 4 = 5$, $2 + 3 - 4 = 1$ ve $2 - 2(3) + 3(4) = 8$.`,
        ],
        answer: String.raw`$(x, y, z) = (2, 3, 4)$.`,
      },
      {
        id: 'ch2-t4-try-02',
        difficulty: 'Orta',
        prompt: String.raw`$$\begin{cases} x + y + 2z = 4 \\ 2x + 3y + 5z = 11 \\ -x + y = 2 \end{cases}$$ sistemini Gauss-Jordan yöntemiyle çözünüz.`,
        steps: [
          String.raw`İlaveli matrisi kurarız: $\left[\begin{array}{ccc|c} 1 & 1 & 2 & 4 \\ 2 & 3 & 5 & 11 \\ -1 & 1 & 0 & 2 \end{array}\right]$.`,
          String.raw`$R_2 - 2R_1 \to R_2$ ve $R_3 + R_1 \to R_3$ uygularız: $\left[\begin{array}{ccc|c} 1 & 1 & 2 & 4 \\ 0 & 1 & 1 & 3 \\ 0 & 2 & 2 & 6 \end{array}\right]$.`,
          String.raw`$R_3 - 2R_2 \to R_3$ ile 3. satırı sıfırlarız (REF), ardından $R_1 - R_2 \to R_1$ ile 2. sütunu yukarı doğru temizleriz (RREF): $\left[\begin{array}{ccc|c} 1 & 0 & 1 & 1 \\ 0 & 1 & 1 & 3 \\ 0 & 0 & 0 & 0 \end{array}\right]$.`,
          String.raw`3. sütun serbesttir; $z = t \in \mathbb{R}$ ile $x = 1 - t$ ve $y = 3 - t$. Sağlama: $(1 - t) + (3 - t) + 2t = 4$, $2(1 - t) + 3(3 - t) + 5t = 11$, $-(1 - t) + (3 - t) = 2$.`,
        ],
        answer: String.raw`Sonsuz çözüm: $\{(1 - t,\; 3 - t,\; t) \mid t \in \mathbb{R}\}$.`,
      },
      {
        id: 'ch2-t4-try-03',
        difficulty: 'Orta',
        prompt: String.raw`$$\begin{cases} x + 3y - 2z = 4 \\ 2x + 5y - 3z = 7 \\ -x - 4y + 3z = -2 \end{cases}$$ sisteminin çözüm durumunu satır işlemleriyle belirleyiniz.`,
        steps: [
          String.raw`İlaveli matriste $(1,1)$ pivotu $1$’dir. $R_2 - 2R_1 \to R_2$ ($(0, -1, 1 \mid -1)$) ve $R_3 + R_1 \to R_3$ ($(0, -1, 1 \mid 2)$) uygularız: $\left[\begin{array}{ccc|c} 1 & 3 & -2 & 4 \\ 0 & -1 & 1 & -1 \\ 0 & -1 & 1 & 2 \end{array}\right]$.`,
          String.raw`$-R_2 \to R_2$ sonrası $\left[\begin{array}{ccc|c} 1 & 3 & -2 & 4 \\ 0 & 1 & -1 & 1 \\ 0 & -1 & 1 & 2 \end{array}\right]$.`,
          String.raw`$R_3 + R_2 \to R_3$ uygulandığında 3. satır $(0, 0, 0 \mid 3)$ olur; bu satır $0 = 3$ çelişkisini üretir.`,
        ],
        answer: String.raw`Sistem tutarsızdır; çözüm kümesi $\varnothing$.`,
      },
      {
        id: 'ch2-t4-try-04',
        difficulty: 'İleri',
        prompt: String.raw`$$\begin{cases} x + 2y + z = 1 \\ 2x + 5y + 2z = 3 \\ x + 2y + (k^2 - 8)z = k - 2 \end{cases}$$ sistemini $k \in \mathbb{R}$ parametresine göre tamamen sınıflandırınız ve her tutarlı durumda çözümü yazınız.`,
        hint: String.raw`Önce 1. sütunun altını sıfırlayın; 3. satırda oluşan $k^2 - 9$ ifadesini çarpanlara ayırarak özel $k$ değerlerini inceleyin.`,
        steps: [
          String.raw`İlaveli matriste $R_2 - 2R_1 \to R_2$ ve $R_3 - R_1 \to R_3$ uygularız: $\left[\begin{array}{ccc|c} 1 & 2 & 1 & 1 \\ 0 & 1 & 0 & 1 \\ 0 & 0 & k^2 - 9 & k - 3 \end{array}\right]$.`,
          String.raw`$k^2 - 9 = (k - 3)(k + 3)$ olduğundan kritik değerler $k = 3$ ve $k = -3$’tür.`,
          String.raw`$k = 3$: 3. satır $(0, 0, 0 \mid 0)$ olur; $z = t \in \mathbb{R}$ serbest, $y = 1$, $x = 1 - 2(1) - t = -1 - t$. Sağlama: $(-1-t)+2+t=1$, $2(-1-t)+5+2t=3$, $(-1-t)+2+t=1=3-2$.`,
          String.raw`$k = -3$: 3. satır $(0, 0, 0 \mid -6)$ olur; $0 = -6$ çelişkisi nedeniyle tutarsızdır ($\varnothing$).`,
          String.raw`$k \ne \pm 3$: 3. satırdan $z = \frac{k - 3}{(k - 3)(k + 3)} = \frac{1}{k + 3}$, $y = 1$ ve $x = 1 - 2 - \frac{1}{k + 3} = -\frac{k + 4}{k + 3}$. Sağlama (3. denklem): $-\frac{k + 4}{k + 3} + 2 + \frac{k^2 - 8}{k + 3} = \frac{k^2 - k - 12}{k + 3} + 2 = (k - 4) + 2 = k - 2$.`,
        ],
        answer: String.raw`$k \ne \pm 3$: tek çözüm $\left(-\frac{k + 4}{k + 3},\; 1,\; \frac{1}{k + 3}\right)$; $k = 3$: sonsuz çözüm $\{(-1 - t,\; 1,\; t) \mid t \in \mathbb{R}\}$; $k = -3$: çözüm yok ($\varnothing$).`,
      },
    ],
  },
];
