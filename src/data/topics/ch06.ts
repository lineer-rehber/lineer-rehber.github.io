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
        type: 'heading',
        text: 'Lineer dönüşüm nedir? "Izgarayı koruyan" makine',
      },
      {
        type: 'paragraph',
        text: String.raw`Bir vektör uzayından başka bir vektör uzayına giden $T : V \to W$ fonksiyonunu geometrik olarak düşünelim: düzlemdeki bir kareli kağıdı bükmek veya eğmek yerine sadece **döndürmek, uzatmak, sıkıştırmak ya da yansıtmak** istiyorsak iki şey bozulmamalıdır: **orijin sabit kalmalı** ve **düz doğrular düz ve paralel kalmalı**. İşte lineer dönüşüm tam olarak bu yapıyı koruyan fonksiyondur.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Lineer (Doğrusal) Dönüşüm',
        body: [
          String.raw`$V$ ve $W$ iki reel vektör uzayı olsun. $T : V \to W$ fonksiyonu her $\mathbf{x}, \mathbf{y} \in V$ ve $c \in \mathbb{R}$ için aşağıdaki iki koşulu sağlıyorsa $T$’ye **lineer dönüşüm** denir:`,
          String.raw`Pratikte bu iki koşul tek satırda test edilebilir: $T(c_1\mathbf{x}_1 + c_2\mathbf{x}_2) = c_1 T(\mathbf{x}_1) + c_2 T(\mathbf{x}_2)$. Yani **"önce topla/ölçekle sonra $T$ uygula"** ile **"önce $T$ uygula sonra topla/ölçekle"** hep aynı sonucu vermelidir.`,
        ],
        latex: String.raw`\begin{aligned}
\text{1. Toplamsallık:} &\quad T(\mathbf{x} + \mathbf{y}) = T(\mathbf{x}) + T(\mathbf{y}) \\
\text{2. Homojenlik (skaler koruma):} &\quad T(c\mathbf{x}) = c\,T(\mathbf{x})
\end{aligned}`,
      },
      {
        type: 'table',
        headers: ['Aday Dönüşüm', 'Lineer mi?', 'Hızlı Teşhis'],
        rows: [
          [String.raw`$R(x, y) = (-y, x)$ ($90^\circ$ döndürme)`, 'Evet', 'Orijini sabit tutar, toplamayı ve skaler katları korur.'],
          [String.raw`$f(x) = x + 1$ (öteleme)`, '**Hayır**', String.raw`$f(0) = 1 \ne 0$: sıfır testi anında eler!`],
          [String.raw`$g(x) = x^2$ (kare alma)`, '**Hayır**', String.raw`$g(0) = 0$ ama $g(2\cdot 1) = 4 \ne 2\cdot g(1) = 2$`],
          [String.raw`$h(x, y) = (x, |y|)$ (mutlak değer)`, '**Hayır**', String.raw`$h(0,0) = (0,0)$ ama $h(-(0,1)) = (0,1) \ne -(0,1)$`],
        ],
        caption: 'Kritik tuzak: $T(\\mathbf{0}) = \\mathbf{0}$ şartı **gereklidir** ama tek başına **yeterli değildir**!',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Temel Sonuçlar (Sıfırın Görüntüsü ve Tabanla Belirleme)',
        body: [
          String.raw`1. **Sıfır vektörü korunur:** $T$ lineer ise **$T(\mathbf{0}_V) = \mathbf{0}_W$**. Dolayısıyla $T(\mathbf{0}) \ne \mathbf{0}$ ise dönüşüm kesinlikle lineer **değildir**!`,
          String.raw`2. **Lineer kombinasyon korunur:** $T(\sum c_i \mathbf{x}_i) = \sum c_i T(\mathbf{x}_i)$.`,
          String.raw`3. **Taban görüntüsü her şeyi kilitler:** $E = \{\mathbf{x}_1, \dots, \mathbf{x}_n\}$, $V$’nin bir tabanıysa her $\mathbf{x} \in V$ için $T(\mathbf{x})$ yalnızca taban vektörlerinin görüntüleri $T(\mathbf{x}_1), \dots, T(\mathbf{x}_n)$ bilinerek tek olarak belirlenir.`,
        ],
      },
      {
        type: 'heading',
        text: 'Taban bilgisi neden tüm kuralı belirler?',
      },
      {
        type: 'paragraph',
        text: String.raw`Örneğin $T : \mathbb{R}^2 \to \mathbb{R}^2$ lineer ve $T(1, 0) = (2, 1)$, $T(0, 1) = (-1, 3)$ bilgisine sahip olalım. Artık $T(3, 2)$’yi bilmek için ek bir formüle ihtiyacımız yok: $(3, 2) = 3(1, 0) + 2(0, 1)$ yazdığımız an lineerlik bize $T(3, 2) = 3T(1, 0) + 2T(0, 1) = 3(2, 1) + 2(-1, 3) = (4, 9)$ sonucunu kilitler.`,
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Sınavda Doğrusallık Kontrol Sırası',
        body: [
          String.raw`1. **Önce $T(\mathbf{0}) = \mathbf{0}$ bak:** Sağlamıyorsa hiç uzatma, "lineer değildir" de.`,
          String.raw`2. **İfadede gözle tarama yap:** $x^2$, $xy$, $|x|$, $\sin x$, $\sqrt{x}$ veya sabit sayı ($+3$) görürsen hemen somut bir karşı örnek dene (genelde $c = 2$ veya $c = -1$ işi bitirir).`,
          String.raw`3. **Lineerse genel ispat yaz:** $\mathbf{x} = (x_1, x_2)$ ve $\mathbf{y} = (y_1, y_2)$ alıp hem $T(\mathbf{x}+\mathbf{y})$ hem $T(c\mathbf{x})$ eşitliğini açıkça göster.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch6-t1-ex-01',
        title: 'Taban Görüntülerinden T(x, y) Kuralını Bulma',
        problem: String.raw`$T : \mathbb{R}^2 \to \mathbb{R}^2$ lineer dönüşümü $T(1, 0) = (2, -1)$ ve $T(1, 1) = (3, 4)$ eşitliklerini sağlıyorsa $T(x, y)$ ve $T(5, 2)$ değerlerini bulunuz.`,
        steps: [
          String.raw`Önce keyfi bir $(x, y)$ vektörünü $E = \{(1, 0), (1, 1)\}$ tabanının lineer kombinasyonu olarak yazarız: $(x, y) = a(1, 0) + b(1, 1) = (a + b,\; b)$. Bileşenleri eşitlediğimizde $b = y$ ve $a = x - y$ bulunur.`,
          String.raw`Lineerlik özelliği $T(a\mathbf{v}_1 + b\mathbf{v}_2) = aT(\mathbf{v}_1) + bT(\mathbf{v}_2)$ gereği: $T(x, y) = (x - y)T(1, 0) + yT(1, 1) = (x - y)(2, -1) + y(3, 4)$.`,
          String.raw`Bileşenleri açıp benzer terimleri toplarız: $T(x, y) = (2x - 2y + 3y,\; -x + y + 4y) = (2x + y,\; -x + 5y)$.`,
          String.raw`Bulduğumuz kuralda $(x, y) = (5, 2)$ yerine koyarız: $T(5, 2) = (2(5) + 2,\; -5 + 5(2)) = (10 + 2,\; -5 + 10) = (12, 5)$.`,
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
          String.raw`En hızlı eleme testiyle başlarız: dönüşüm lineerse mutlaka $S(\mathbf{0}) = \mathbf{0}$ olmalıdır.`,
          String.raw`$(x, y) = (0, 0)$ yerine koyarız: $S(0, 0) = (0 + 2,\; 3 \cdot 0) = (2, 0) \ne (0, 0)$.`,
          String.raw`Sıfır vektörü sıfıra gitmediği için $S$ lineer dönüşüm değildir.`,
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
        type: 'heading',
        text: 'Ne kayboluyor, ne ayakta kalıyor?',
      },
      {
        type: 'paragraph',
        text: String.raw`Bir $T : V \to W$ lineer dönüşümünü bir sıkıştırma makinesi gibi düşün. İki temel soru vardır: (1) **"Hangi girdiler sıfıra ezilip kayboluyor?"** — bu **çekirdektir** ($\operatorname{Çek} T$) ve kaybedilen bilgiyi ölçer. (2) **"Çıktı uzayında hangi noktalara gerçekten ulaşabiliyoruz?"** — bu **görüntü uzayıdır** ($\operatorname{Gör} T$) ve ayakta kalan boyutları ölçer.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Çekirdek (Kernel) ve Görüntü (Range/Image)',
        body: [
          String.raw`$T : V \to W$ lineer bir dönüşüm olsun:`,
          String.raw`- **Çekirdek ($\operatorname{Çek} T$):** $W$’deki sıfır vektörüne giden $V$ vektörlerinin kümesi. $\operatorname{Çek} T$, **tanım uzayı $V$’nin** bir alt uzayıdır.`,
          String.raw`- **Görüntü ($\operatorname{Gör} T$):** $T$ altındaki tüm çıktıların kümesi. $\operatorname{Gör} T$, **değer uzayı $W$’nin** bir alt uzayıdır.`,
        ],
        latex: String.raw`\begin{aligned}
\text{Çekirdek (sıfıra giden girdiler):} &\quad \operatorname{Çek} T = \{\mathbf{x} \in V \mid T(\mathbf{x}) = \mathbf{0}_W\} \\
\text{Görüntü (tüm olası çıktılar):} &\quad \operatorname{Gör} T = \{T(\mathbf{x}) \mid \mathbf{x} \in V\}
\end{aligned}`,
      },
      {
        type: 'paragraph',
        text: String.raw`**Görsel mikro örnek ($x$-eksenine izdüşüm):** $P : \mathbb{R}^2 \to \mathbb{R}^2$, $P(x, y) = (x, 0)$ kuralında tüm $y$-ekseni ($\{(0, y)\}$) sıfıra ezilir, yani $\dim(\operatorname{Çek} P) = 1$ (1 boyut kayboldu!). Ulaşılabilen tüm çıktılar ise yalnızca $x$-eksenidir ($\{(x, 0)\}$), yani $\dim(\operatorname{Gör} P) = 1$ (1 boyut ayakta kaldı). Toplamları girdi boyutunu verir: $1 + 1 = 2$!`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Bire-birlik Testi ve Boyut (Rank-Nullity) Teoremi',
        body: [
          String.raw`1. **Bire-birlik (sıfır bilgi kaybı):** $T : V \to W$ lineer dönüşümünün bire-bir olması için gerek ve yeter koşul **$\operatorname{Çek} T = \{\mathbf{0}\}$** olmasıdır. Çünkü yalnızca sıfır vektörü sıfıra gidiyorsa hiçbir iki farklı girdi aynı çıktıda çakışamaz.`,
          String.raw`2. **Boyut Teoremi (Rank-Nullity):** $V$ sonlu boyutlu ise **"girdi boyutu = kaybolan boyut + ayakta kalan boyut"** dengesi her zaman korunur:`,
        ],
        latex: String.raw`\dim(V) = \dim(\operatorname{Çek} T) + \dim(\operatorname{Gör} T)`,
      },
      {
        type: 'heading',
        text: 'Polinom uzayında türev operatörü nasıl çalışır?',
      },
      {
        type: 'paragraph',
        text: String.raw`$D : P_3(\mathbb{R}) \to P_3(\mathbb{R})$, $D(a + bx + cx^2 + dx^3) = b + 2cx + 3dx^2$ türev operatörünü inceleyelim. Türevi sıfır olan polinomlar yalnızca **sabit polinomlardır** ($\operatorname{Çek} D = \operatorname{span}\{1\}$, $\dim = 1$). Çıktılarda ise en çok 2. dereceden her polinom üretilebilir ($\operatorname{Gör} D = P_2(\mathbb{R})$, baz $\{1, x, x^2\}$, $\dim = 3$). Unutma: $\dim(P_n) = n + 1$ olduğundan $\dim(P_3) = 4 = 1 + 3$ tam oturur!`,
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Çekirdek ve Görüntü Bulma Reçetesi (Adım Adım)',
        body: [
          String.raw`1. **Çekirdek bazı:** $T(\mathbf{x}) = \mathbf{0}_W$ homojen sistemini çöz, serbest değişkenlere parametre verip vektörleri ayır; katsayıların yanındaki vektörler $\operatorname{Çek} T$’nin bazıdır.`,
          String.raw`2. **Görüntü bazı:** $T$’nin tanım uzayındaki standart baz vektörlerine uygulandığı çıktıları yaz (ya da çıktıyı $x(\cdots) + y(\cdots) + \cdots$ diye ayır); bu geren vektörlerden **lineer bağımsız** olanları seç.`,
          String.raw`3. **Hızlı sağlama:** Bulduğun iki boyutu topla; $\dim(V)$ çıkmıyorsa kesinlikle bir hata vardır! ($\dim(P_n) = n + 1$ olduğunu unutma.)`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch6-t2-ex-01',
        title: 'Çekirdek, Görüntü ve Boyut Teoremi Doğrulaması',
        problem: String.raw`$T : \mathbb{R}^3 \to \mathbb{R}^2$, $T(x, y, z) = (x - y,\; y + z)$ lineer dönüşümünün çekirdek ve görüntü uzaylarına birer baz bulunuz; Rank-Nullity teoremini doğrulayınız. $T$ bire-bir midir?`,
        steps: [
          String.raw`Çekirdek tanımı gereği $T(x, y, z) = (0, 0)$ sistemini kurarız: $x - y = 0$ ve $y + z = 0$. Buradan $x = y$ ve $z = -y$ elde edilir.`,
          String.raw`Serbest değişkene $y = t \in \mathbb{R}$ parametresi verirsek $(x, y, z) = (t, t, -t) = t(1, 1, -1)$ olur. Böylece $\operatorname{Çek} T$’nin bazı $\{(1, 1, -1)\}$ ve $\dim(\operatorname{Çek} T) = 1$’dir.`,
          String.raw`Bire-birlik testi ($T$ bire-birdir $\iff \operatorname{Çek} T = \{\mathbf{0}\}$): çekirdek sıfırdan farklı vektörler içerdiği için $T$ **bire-bir değildir**.`,
          String.raw`Görüntü uzayı ($\operatorname{Gör} T$): çıktıyı değişkenlere göre ayırırız: $(x - y,\; y + z) = x(1, 0) + y(-1, 1) + z(0, 1)$. $(-1, 1) = -(1, 0) + (0, 1)$ olduğundan $(1, 0)$ ve $(0, 1)$ vektörleri bağımsız olarak tüm $\mathbb{R}^2$’yi gerer; baz $\{(1, 0), (0, 1)\}$ ve $\dim(\operatorname{Gör} T) = 2$’dir.`,
          String.raw`Boyut (Rank-Nullity) teoremi kontrolü ($\dim V = \dim(\operatorname{Çek} T) + \dim(\operatorname{Gör} T)$): $\dim(\mathbb{R}^3) = 3 = 1 + 2$.`,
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
          String.raw`Bire-birlik ölçütü gereği $\operatorname{Çek} T = \{(0, 0)\}$ olup olmadığını kontrol ederiz; bunun için $T(x, y) = (0, 0, 0)$ sistemini kurarız: $x + y = 0$, $x - y = 0$, $2y = 0$.`,
          String.raw`Üçüncü denklemden $2y = 0 \implies y = 0$ bulunur.`,
          String.raw`$y = 0$ değerini ilk denklemde yerine koyarız: $x + 0 = 0 \implies x = 0$ (bu değer $x - y = 0$ denklemini de sağlar).`,
          String.raw`Sıfıra giden tek vektör $(0, 0)$ olduğundan $\operatorname{Çek} T = \{\mathbf{0}\}$ ve dolayısıyla $T$ bire-birdir.`,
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
        type: 'heading',
        text: 'Dönüşümleri birleştirme ve zincirleme',
      },
      {
        type: 'paragraph',
        text: String.raw`Tıpkı sayıları toplayıp çarptığımız gibi, lineer dönüşümleri de toplayabilir, bir sabitle ölçekleyebilir ve birinin çıktısını doğrudan diğerinin girdisine bağlayarak **bileşke** kurabiliriz. Üstelik elde edilen yeni dönüşüm de yine lineerdir.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Toplam, Skaler Çarpım ve Bileşke',
        body: [
          String.raw`$T, S : V \to W$ lineer dönüşümler ve $c \in \mathbb{R}$ olmak üzere $(T \pm S)(\mathbf{x}) = T(\mathbf{x}) \pm S(\mathbf{x})$ ve $(cT)(\mathbf{x}) = c\,T(\mathbf{x})$ işlemleri de **lineer dönüşümdür**.`,
          String.raw`$T : V \to W$ ve $S : W \to U$ lineer dönüşümler ise **bileşke** dönüşüm $S \circ T : V \to U$ de lineerdir:`,
        ],
        latex: String.raw`(S \circ T)(\mathbf{x}) = S\big(T(\mathbf{x})\big)`,
      },
      {
        type: 'callout',
        kind: 'property',
        title: 'Okuma Yönü: Sağdan Sola!',
        body: [
          String.raw`$S \circ T$ ifadesini okurken **önce sağdaki $T$**, ardından elde edilen çıktıya **soldaki $S$** uygulanır. Tanım/değer uzaylarının uyumu şarttır: $T : \mathbb{R}^2 \to \mathbb{R}^3$ ve $S : \mathbb{R}^3 \to \mathbb{R}^4$ için $S \circ T : \mathbb{R}^2 \to \mathbb{R}^4$ tanımlıdır (ara uzay $\mathbb{R}^3$ eşleşir!), ancak $T \circ S$ **tanımsızdır**.`,
        ],
      },
      {
        type: 'heading',
        text: String.raw`Sıra neden önemlidir? ($S \circ T \ne T \circ S$)`,
      },
      {
        type: 'paragraph',
        text: String.raw`$\mathbb{R}^2$’de $T(x, y) = (x, 0)$ ($x$-eksenine izdüşüm) ve $S(x, y) = (-y, x)$ ($90^\circ$ sola döndürme) seçelim. İkisini farklı sıralarla uygulayalım:
- **Önce izdüşüm, sonra döndür:** $(S \circ T)(x, y) = S(x, 0) = (0, x)$.
- **Önce döndür, sonra izdüşüm:** $(T \circ S)(x, y) = T(-y, x) = (-y, 0)$.
Örneğin $(1, 0)$ noktası $S \circ T$ ile $(0, 1)$’e giderken $T \circ S$ ile $(0, 0)$’da kaybolur! Yani **sırayı değiştirmek sonucu tamamen değiştirir**.`,
      },
      {
        type: 'paragraph',
        text: String.raw`Aynı uzaydan kendisine giden ($T : V \to V$) operatörlerde kendisiyle tekrar tekrar bileşke alınabilir: $T^2 = T \circ T$, $T^3 = T \circ T \circ T$. Dikkat: $T : V \to W$ ($V \ne W$) ise $T^2$ yazılamaz, çünkü çıktı uzayı tekrar girdi uzayına sığmaz.`,
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Sınav Kontrol Listesi',
        body: [
          String.raw`1. **Bileşke almadan önce** $T$’nin değer uzayı ile $S$’nin tanım uzayının aynı olduğunu kontrol et.`,
          String.raw`2. **Belirli bir noktada değer soruluyorsa** $(S \circ T)(1, 2)$ için önce genel formül çıkarmak zorunda değilsin: $T(1, 2)$’yi bul, çıkan sayıyı direkt $S$’ye koy!`,
          String.raw`3. **Sık hata:** $T^2(x, y)$ ifadesini "bileşenlerin karesini al" sanmak. Lineer cebirde $T^2$ her zaman **bileşke** $T(T(x, y))$ demektir.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch6-t3-ex-01',
        title: 'Bileşke ve Lineer Kombinasyon Hesabı',
        problem: String.raw`$T(x, y) = (x + 2y,\; y - x)$ ve $S(x, y) = (3x,\; x + y)$ ($\mathbb{R}^2 \to \mathbb{R}^2$) için $(2T - S)(1, 2)$ ve $(S \circ T)(x, y)$ değerlerini bulunuz.`,
        steps: [
          String.raw`Önce $(1, 2)$ noktasında iki dönüşümün değerlerini ayrı ayrı hesaplarız: $T(1, 2) = (1 + 2(2),\; 2 - 1) = (5, 1)$ ve $S(1, 2) = (3(1),\; 1 + 2) = (3, 3)$.`,
          String.raw`İşlem tanımı $(2T - S)(1, 2) = 2T(1, 2) - S(1, 2)$ gereği: $2(5, 1) - (3, 3) = (10, 2) - (3, 3) = (7, -1)$.`,
          String.raw`Bileşkede sağdan sola okuruz (önce $T$, sonra $S$): $(S \circ T)(x, y) = S(T(x, y)) = S(x + 2y,\; y - x)$.`,
          String.raw`$S(u, v) = (3u,\; u + v)$ kuralında $u = x + 2y$ ve $v = y - x$ yazarız: $(3(x + 2y),\; (x + 2y) + (y - x)) = (3x + 6y,\; 3y)$.`,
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
          String.raw`$T^2$ bileşenlerin karesi değil, $T \circ T$ bileşkesidir: $T^2(x, y, z) = T(T(x, y, z)) = T(y, z, 0)$.`,
          String.raw`$T(a, b, c) = (b, c, 0)$ kuralında $(a, b, c) = (y, z, 0)$ yazarsak $T^2(x, y, z) = (z, 0, 0)$ çıkar.`,
          String.raw`Aynı mantıkla $T^3(x, y, z) = T(T^2(x, y, z)) = T(z, 0, 0) = (0, 0, 0)$ bulunur (her bileşen sola kayıp sıfırlanır; $T^3$ sıfır dönüşümdür).`,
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
        type: 'heading',
        text: 'Her lineer dönüşüm gizlice bir matris çarpımıdır',
      },
      {
        type: 'paragraph',
        text: String.raw`6.1’de gördüğümüz en güçlü gerçek şuydu: bir lineer dönüşümün **taban vektörlerine ne yaptığını** bilirsek tüm uzaya ne yaptığını biliriz. O halde bu görüntüleri bir matrisin sütunları olarak yan yana dizdiğimizde, soyut bir fonksiyonu (polinom türevi bile olsa!) tek bir **matris çarpımına** dönüştürmüş oluruz.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'E ve F Tabanlarına Göre Dönüşüm Matrisi',
        body: [
          String.raw`$T : V \to W$ lineer dönüşümü ile $V$’nin $E = \{\mathbf{x}_1, \dots, \mathbf{x}_n\}$ ve $W$’nin $F = \{\mathbf{y}_1, \dots, \mathbf{y}_m\}$ tabanları verilsin.`,
          String.raw`Dönüşüm matrisi $A$, **$m \times n$** ($\dim W \times \dim V$) boyutundadır. **$j$. sütunu**, $E$’nin $j$. taban vektörünün $T$ altındaki görüntüsünün **$F$ tabanına göre koordinat vektörüdür**:`,
        ],
        latex: String.raw`A = \Big[\, [T(\mathbf{x}_1)]_F \;\; [T(\mathbf{x}_2)]_F \;\; \cdots \;\; [T(\mathbf{x}_n)]_F \,\Big]_{m \times n}`,
      },
      {
        type: 'table',
        headers: ['Dönüşüm', 'Matris Boyutu', 'Neden?'],
        rows: [
          [String.raw`$T : \mathbb{R}^n \to \mathbb{R}^m$`, String.raw`$m \times n$`, String.raw`$n$ sütun ($E$’de $n$ girdi vektörü), $m$ satır ($F$’de $m$ koordinat).`],
          [String.raw`$T : P_2 \to P_1$`, String.raw`$2 \times 3$`, String.raw`$\dim(P_1) = 2$ satır, $\dim(P_2) = 3$ sütun.`],
          [String.raw`$T : \mathbb{R}^3 \to \mathbb{R}^3$`, String.raw`$3 \times 3$`, String.raw`Kare matris; $T$ standart tabanda $T(\mathbf{x}) = A\mathbf{x}$ olur.`],
        ],
      },
      {
        type: 'list',
        ordered: true,
        items: [
          String.raw`**Uygula:** Tanım tabanı $E$’deki her $\mathbf{x}_j$ vektörünü tek tek $T$’ye gönderip $T(\mathbf{x}_j)$ çıktısını bul.`,
          String.raw`**$F$’de yaz:** Her $T(\mathbf{x}_j)$ çıktısını değer tabanı $F$’nin lineer kombinasyonu olarak yaz; elde ettiğin katsayılar $[T(\mathbf{x}_j)]_F$ koordinat vektörüdür.`,
          String.raw`**Sütun olarak diz:** Bu koordinat vektörlerini **sırayı bozmadan sütunlara** (asla satırlara değil!) yerleştir.`,
        ],
      },
      {
        type: 'heading',
        text: 'Mikro örnek: $F$ standart değilse ne yapılır?',
      },
      {
        type: 'paragraph',
        text: String.raw`$T(x, y) = (2x, x + y)$ için $E = \{(1, 0), (0, 1)\}$ (standart) ve $F = \{(1, 0), (1, 1)\}$ alalım.
- $T(1, 0) = (2, 1) = \mathbf{1}(1, 0) + \mathbf{1}(1, 1) \implies [T(1, 0)]_F = \begin{bmatrix} 1 \\ 1 \end{bmatrix}$.
- $T(0, 1) = (0, 1) = \mathbf{-1}(1, 0) + \mathbf{1}(1, 1) \implies [T(0, 1)]_F = \begin{bmatrix} -1 \\ 1 \end{bmatrix}$.
Sütunları yan yana koyarsak $A = \begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix}$. **Sağlama ($A[\mathbf{x}]_E = [T(\mathbf{x})]_F$):** $\mathbf{x} = (1, 2)$ için $A\begin{bmatrix} 1 \\ 2 \end{bmatrix} = \begin{bmatrix} -1 \\ 3 \end{bmatrix}$. Gerçekten $-1(1, 0) + 3(1, 1) = (2, 3) = T(1, 2)$!`,
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Sık Yapılan 3 Hata',
        body: [
          String.raw`1. **Satır–sütun karıştırmak:** Çıktı koordinatları **her zaman sütun** olur. Aksi halde $A[\mathbf{x}]_E$ çarpımı tutmaz.`,
          String.raw`2. **Boyutu ters yazmak:** $T : \mathbb{R}^2 \to \mathbb{R}^3$ için matris $2 \times 3$ değil, **$3 \times 2$**’dir (satır = hedef boyut).`,
          String.raw`3. **$F$ standart değilken dönüştürmeyi unutmak:** Çıkan $T(\mathbf{x}_j)$ vektörünü doğrudan yazmak yalnızca $F$ standart tabansa doğrudur!`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch6-t4-ex-01',
        title: 'Genel Tabanlara Göre Dönüşüm Matrisi',
        problem: String.raw`$T : \mathbb{R}^2 \to \mathbb{R}^2$, $T(x, y) = (x + y,\; 2x - y)$ dönüşümünün $E = \{(1, 0), (1, 1)\}$ ve $F = \{(1, 0), (0, 1)\}$ (standart) tabanlarına göre matrisini bulunuz.`,
        steps: [
          String.raw`Kural gereği $A$’nın $j$. sütunu $[T(\mathbf{x}_j)]_F$ koordinat vektörüdür ($\mathbf{x}_j$, $E$ tabanının $j$. vektörü). $F$ standart taban olduğundan $T(\mathbf{x}_j)$ çıktıları doğrudan sütun vektörü olarak yazılır.`,
          String.raw`1. sütun ($\mathbf{x}_1 = (1, 0)$): $T(1, 0) = (1 + 0,\; 2(1) - 0) = (1, 2) \implies [T(1, 0)]_F = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$.`,
          String.raw`2. sütun ($\mathbf{x}_2 = (1, 1)$): $T(1, 1) = (1 + 1,\; 2(1) - 1) = (2, 1) \implies [T(1, 1)]_F = \begin{bmatrix} 2 \\ 1 \end{bmatrix}$.`,
          String.raw`Bu koordinat vektörlerini sırayla **sütun** olarak yan yana dizeriz: $A = \begin{bmatrix} 1 & 2 \\ 2 & 1 \end{bmatrix}$.`,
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
          String.raw`$\dim(P_2) = 3$ girdi ve $\dim(P_1) = 2$ çıktı boyutu olduğundan matrisimiz $2 \times 3$ boyutundadır; $E = \{1, x, x^2\}$ elemanlarının türevlerini $F = \{1, x\}$ tabanında yazıp sütun yaparız.`,
          String.raw`1. sütun: $D(1) = 0 = 0\cdot 1 + 0\cdot x \implies \begin{bmatrix} 0 \\ 0 \end{bmatrix}$.`,
          String.raw`2. sütun: $D(x) = 1 = 1\cdot 1 + 0\cdot x \implies \begin{bmatrix} 1 \\ 0 \end{bmatrix}$.`,
          String.raw`3. sütun: $D(x^2) = 2x = 0\cdot 1 + 2\cdot x \implies \begin{bmatrix} 0 \\ 2 \end{bmatrix}$. Sütunları birleştiririz: $A = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 2 \end{bmatrix}$.`,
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
        type: 'heading',
        text: 'Aynı dönüşüm, farklı bakış açıları',
      },
      {
        type: 'paragraph',
        text: String.raw`Aynı vektörü ve aynı lineer dönüşümü farklı tabanlardan (farklı koordinat eksenlerinden) izlediğimizde sayılar değişir, ama **geometrik dönüşümün kendisi** değişmez. Doğru tabanı seçmek karmaşık bir matrisi köşegen gibi tertemiz bir forma sokabilir. Geçiş matrisi, iki koordinat sistemi arasındaki **çevirmen sözlüğüdür**.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Geçiş (Taban Değişimi) Matrisi',
        body: [
          String.raw`$V$ uzayında $E = \{\mathbf{x}_1, \dots, \mathbf{x}_n\}$ ve $E' = \{\mathbf{y}_1, \dots, \mathbf{y}_n\}$ iki taban olsun. Sütunları $E'$ vektörlerinin $E$ tabanına göre koordinatları olan $n \times n$ terslenebilir matris:`,
          String.raw`$P = [\,[\mathbf{y}_1]_E \; \cdots \; [\mathbf{y}_n]_E\,]$ koordinat dönüşümünü $[\mathbf{v}]_E = P[\mathbf{v}]_{E'}$ ($E'$’deki koordinatları $E$’ye çevirir) ve tersi $[\mathbf{v}]_{E'} = P^{-1}[\mathbf{v}]_E$ ($E$’deki koordinatları $E'$’ye çevirir) şeklinde yapar.`,
        ],
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'İsimlendirme Notu (Kaynak PDF s. 180–182 ile Karşılaştırma)',
        body: [
          String.raw`Kaynak ders notunda (Nurettin Doğan, s. 180–182) $P = [\,[\mathbf{y}_1]_E \; \cdots \; [\mathbf{y}_n]_E\,]$ matrisi “$E$’den $E'$’ye geçiş matrisi”, $P^{-1}$ ise “$E'$’den $E$’ye geçiş matrisi” olarak adlandırılır. Buna karşın **koordinat vektörlerine etkisi** terstir: $[\mathbf{v}]_E = P[\mathbf{v}]_{E'}$ ($E'$ koordinatlarını $E$’ye çevirir) ve $[\mathbf{v}]_{E'} = P^{-1}[\mathbf{v}]_E$ ($E$ koordinatlarını $E'$’ye çevirir). Sınavlarda hangi adlandırma kullanılırsa kullanılsın matrisin sütunlarını kontrol etmek en güvenli yoldur.`,
        ],
      },
      {
        type: 'paragraph',
        text: String.raw`**Kısa çeviri örneği:** $E_{\text{std}}$ ve $E' = \{(1, 2), (1, 0)\}$ için $P = \begin{bmatrix} 1 & 1 \\ 2 & 0 \end{bmatrix}$. $\det(P) = -2$ olduğundan $P^{-1} = \begin{bmatrix} 0 & 1/2 \\ 1 & -1/2 \end{bmatrix}$. $\mathbf{v} = (3, 4)$’ün $E'$ koordinatları: $[\mathbf{v}]_{E'} = P^{-1}\begin{bmatrix} 3 \\ 4 \end{bmatrix} = \begin{bmatrix} 2 \\ 1 \end{bmatrix}$. Sağlama: $2(1, 2) + 1(1, 0) = (3, 4)$ ve tersi $P\begin{bmatrix} 2 \\ 1 \end{bmatrix} = \begin{bmatrix} 3 \\ 4 \end{bmatrix}$!`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Farklı Tabanlarda Dönüşüm Matrisleri ve Benzerlik',
        body: [
          String.raw`$T : V \to W$ dönüşümünün $(E, F)$ tabanlarına göre matrisi $A$ ($m \times n$) ve $(E', F')$ tabanlarına göre matrisi $B$ ($m \times n$) olsun. $V$ üzerinde $P = [\,[\mathbf{y}_1]_E \; \cdots \; [\mathbf{y}_n]_E\,]$ ($n \times n$) ve $W$ üzerinde $F = \{\mathbf{w}_1, \dots, \mathbf{w}_m\}$, $F' = \{\mathbf{w}'_1, \dots, \mathbf{w}'_m\}$ için $Q = [\,[\mathbf{w}'_1]_F \; \cdots \; [\mathbf{w}'_m]_F\,]$ ($m \times m$) olmak üzere:`,
          String.raw`**$B = Q^{-1} A P$ formülünün okunuşu (sağdan sola!):** Önce $P$ ile girdiyi yeni tabandan ($E'$) eski tabana ($E$) çevir $\to$ sonra eski matris $A$’yı uygula $\to$ son olarak $Q^{-1}$ ile çıktıyı eski tabandan ($F$) yeni tabana ($F'$) çevir! Sağlama: $[T(\mathbf{v})]_F = A[\mathbf{v}]_E = AP[\mathbf{v}]_{E'}$ ve $[T(\mathbf{v})]_F = Q[T(\mathbf{v})]_{F'} = QB[\mathbf{v}]_{E'} \implies AP = QB$.`,
          String.raw`Özel olarak **$V = W$** ve $E = F$, $E' = F'$ seçildiğinde $Q = P$ olur ve $B = P^{-1}AP$ elde edilir. Bu ilişkiyi sağlayan $A$ ve $B$ matrislerine **benzer matrisler** denir (aynı operatörün iki farklı koordinat sistemindeki görüntüsü!).`,
        ],
        latex: String.raw`\begin{aligned}
\text{Eski taban matrisi } (A): &\quad A = Q B P^{-1} \\
\text{Yeni taban matrisi } (B): &\quad B = Q^{-1} A P \\
\text{Benzerlik } (V = W,\; Q = P): &\quad B = P^{-1} A P
\end{aligned}`,
      },
      {
        type: 'table',
        headers: ['Benzerlikte Değişmeyenler ($B = P^{-1}AP$)', 'Kısa Neden'],
        rows: [
          [String.raw`$\det(A) = \det(B)$`, String.raw`$\det(P^{-1}AP) = \det(P)^{-1}\det(A)\det(P) = \det(A)$.`],
          [String.raw`$\operatorname{iz}(A) = \operatorname{iz}(B)$`, String.raw`İz döngüsel sıradan etkilenmez.`],
          [String.raw`$\operatorname{rank}(A) = \operatorname{rank}(B)$`, String.raw`Terslenebilir matrisle çarpım rankı değiştirmez.`],
          [String.raw`Karakteristik polinom ve özdeğerler`, String.raw`Aynı dönüşümün geometrik uzama oranları tabana bağlı değildir.`],
        ],
      },
      {
        type: 'callout',
        kind: 'property',
        title: 'Bileşkenin Matrisi',
        body: [
          String.raw`$T$ dönüşümünün matrisi $A$ ve $S$ dönüşümünün matrisi $B$ ise **$S \circ T$ bileşkesinin matrisi $BA$ çarpımıdır** (sıraya dikkat: önce $T$, sonra $S$ uygulanır).`,
        ],
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Sınav Kontrol Listesi: $P$ ve $P^{-1}$ Yerini Şaşırma!',
        body: [
          String.raw`1. $B = P^{-1} A P$ formülünde **eski matris $A$ ortada**, **$P$ sağda**, **$P^{-1}$ solda** durur.`,
          String.raw`2. $P$’nin sütunları, **yeni taban $E'$ vektörlerinin eski taban $E$ cinsinden koordinatlarıdır** ($E$ standart tabansa doğrudan $E'$ vektörlerini sütun yap!).`,
          String.raw`3. Sağlama için $P B = A P$ eşitliğini kontrol edebilirsin; matris tersi almadan bile çarpım hatası varsa yakalar.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch6-t5-ex-01',
        title: 'B = P⁻¹AP ile Yeni Tabanda Dönüşüm Matrisi',
        problem: String.raw`Standart tabana göre matrisi $A = \begin{bmatrix} 1 & 2 \\ 0 & 3 \end{bmatrix}$ olan $T : \mathbb{R}^2 \to \mathbb{R}^2$ dönüşümünün $E' = \{(1, 0), (1, 1)\}$ tabanına göre $B$ matrisini bulunuz.`,
        steps: [
          String.raw`Geçiş matrisi $P$’nin sütunları, yeni taban $E' = \{(1, 0), (1, 1)\}$ vektörlerinin standart koordinatlarıdır: $P = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$.`,
          String.raw`$2 \times 2$ ters formülüyle ($\det(P) = 1(1) - 1(0) = 1$) tersini alırız: $P^{-1} = \begin{bmatrix} 1 & -1 \\ 0 & 1 \end{bmatrix}$.`,
          String.raw`Aynı uzayda ($V = W$) aynı taban kullanıldığından $B = P^{-1}AP$ formülünü uygularız. Önce $AP$ çarpımını hesaplarız: $AP = \begin{bmatrix} 1 & 2 \\ 0 & 3 \end{bmatrix}\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 1(1)+2(0) & 1(1)+2(1) \\ 0(1)+3(0) & 0(1)+3(1) \end{bmatrix} = \begin{bmatrix} 1 & 3 \\ 0 & 3 \end{bmatrix}$.`,
          String.raw`Soldan $P^{-1}$ ile çarparız: $B = \begin{bmatrix} 1 & -1 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 3 \\ 0 & 3 \end{bmatrix} = \begin{bmatrix} 1(1)+(-1)(0) & 1(3)+(-1)(3) \\ 0(1)+1(0) & 0(3)+1(3) \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & 3 \end{bmatrix}$.`,
          String.raw`Elde edilen $B$ matrisi köşegen formdadır: $E'$ tabanına geçmek $T$’nin sadece eksenleri ölçekleyen basit yapısını ortaya çıkardı!`,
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
          String.raw`$P$’nin sütunları, $E'$ vektörlerinin standart taban ($E_{\text{std}}$) cinsinden koordinatlarıdır: $P = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}$ (etkisi: $[\mathbf{v}]_{E_{\text{std}}} = P[\mathbf{v}]_{E'}$).`,
          String.raw`Tersi için determinantı hesaplarız: $\det(P) = 2(1) - 1(1) = 1$.`,
          String.raw`$2 \times 2$ ters kuralını (köşegeni yer değiştir, diğerlerini eksiyle çarp, determinant $1$’e böl) uygularız: $P^{-1} = \begin{bmatrix} 1 & -1 \\ -1 & 2 \end{bmatrix}$ (etkisi: $[\mathbf{v}]_{E'} = P^{-1}[\mathbf{v}]_{E_{\text{std}}}$).`,
        ],
        answer: String.raw`$P = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}$ ve $P^{-1} = \begin{bmatrix} 1 & -1 \\ -1 & 2 \end{bmatrix}$.`,
      },
    ],
  },
];
