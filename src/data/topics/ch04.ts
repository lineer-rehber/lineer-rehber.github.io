import type { TopicContent } from '../../types/curriculum';

export const CH04_TOPICS: TopicContent[] = [
  {
    id: 'ch4-t1',
    chapterId: 'ch4',
    number: '4.1',
    title: 'Vektör Uzayı Tanımı ve 10 Aksiyom',
    shortSummary: 'Soyut vektör uzayı şartları ve ℝⁿ, polinom, matris ile fonksiyon uzayı örnekleri.',
    pdfPages: 'PDF s. 94–98',
    blocks: [
      {
        type: 'heading',
        text: 'Neden Okların Ötesine Geçiyoruz?',
      },
      {
        type: 'paragraph',
        text: 'Lineer cebirde “vektör” yalnızca ok veya sayı ikilisi demek değildir. İki polinomu toplamak da, iki matrisi toplamak da, iki sürekli fonksiyonu bir sayıyla ölçeklemek de **birebir aynı cebirsel kurallara** uyar. Aynı teoremleri oklar, polinomlar, matrisler ve fonksiyonlar için dört kez ayrı ayrı kanıtlamak yerine, ortak kuralları tek bir çatı altında toplarız: **vektör uzayı**.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Reel Vektör Uzayının 10 Aksiyomu (5 Toplama + 5 Skaler Çarpma)',
        body: [
          'Boş olmayan bir $V$ kümesi üzerinde toplama ($\\mathbf{u} + \\mathbf{v}$) ve reel skalerle çarpma ($\\lambda \\mathbf{u}$) işlemleri tanımlı olsun. Her $\\mathbf{u}, \\mathbf{v}, \\mathbf{w} \\in V$ ve $\\lambda, \\mu \\in \\mathbb{R}$ için (kaynak PDF’te 4. aksiyom $\\mathbf{x}$ harfiyle $\\mathbf{x} + \\mathbf{0} = \\mathbf{0} + \\mathbf{x} = \\mathbf{x}$ olarak yazılmıştır):',
        ],
        latex: String.raw`\begin{aligned}
\text{Toplama (1–5):} & \\
1.\ & \mathbf{u} + \mathbf{v} \in V \quad \text{(toplamaya göre kapalılık)} \\
2.\ & \mathbf{u} + \mathbf{v} = \mathbf{v} + \mathbf{u} \quad \text{(değişme)} \\
3.\ & \mathbf{u} + (\mathbf{v} + \mathbf{w}) = (\mathbf{u} + \mathbf{v}) + \mathbf{w} \quad \text{(birleşme)} \\
4.\ & \exists\,\mathbf{0} \in V:\ \mathbf{u} + \mathbf{0} = \mathbf{0} + \mathbf{u} = \mathbf{u} \quad \text{(sıfır vektörü)} \\
5.\ & \forall\,\mathbf{u} \in V,\ \exists\,(-\mathbf{u}) \in V:\ \mathbf{u} + (-\mathbf{u}) = (-\mathbf{u}) + \mathbf{u} = \mathbf{0} \\
\text{Skaler Çarpma (6–10):} & \\
6.\ & \lambda\mathbf{u} \in V \quad \text{(skaler çarpmaya göre kapalılık)} \\
7.\ & \lambda(\mathbf{u} + \mathbf{v}) = \lambda\mathbf{u} + \lambda\mathbf{v} \quad \text{(soldan dağılma)} \\
8.\ & (\lambda + \mu)\mathbf{u} = \lambda\mathbf{u} + \mu\mathbf{u} \quad \text{(sağdan dağılma)} \\
9.\ & \lambda(\mu\mathbf{u}) = (\lambda\mu)\mathbf{u} \quad \text{(skaler birleşme)} \\
10.\ & 1 \cdot \mathbf{u} = \mathbf{u} \quad \text{(birim skaler)}
\end{aligned}`,
      },
      {
        type: 'paragraph',
        text: 'Aksiyomları ezberlemek yerine ne iş yaptıklarına bakın: **kapalılık (1 ve 6)** işlemlerin kümenin dışına taşmasını engeller; **4 ve 5** sıfır elemanını ve tersini (çıkarma yapabilmeyi) garanti eder; **7 ve 8** toplama ile ölçeklemenin birbiriyle uyumlu çalışmasını sağlar; **10. aksiyom** ($1 \\cdot \\mathbf{u} = \\mathbf{u}$) ise her şeyi sıfıra ezen $\\lambda \\odot \\mathbf{u} = \\mathbf{0}$ gibi bozuk çarpımları dışarıda bırakır.',
      },
      {
        type: 'table',
        headers: ['Vektör Uzayı', 'Tipik Eleman', 'Sıfır Vektörü ($\\mathbf{0}$)'],
        rows: [
          ['$\\{\\mathbf{0}\\}$ (sıfır uzayı)', 'Yalnızca $\\mathbf{0}$', '$\\mathbf{0}$'],
          ['$\\mathbb{R}^n$', '$(x_1, x_2, \\dots, x_n)$', '$(0, 0, \\dots, 0)$'],
          ['$P_n(\\mathbb{R})$ (derece $\\le n$)', '$a_0 + a_1 x + \\cdots + a_n x^n$', '$0 + 0x + \\cdots + 0x^n$ (sıfır polinomu)'],
          ['$M_{m\\times n}(\\mathbb{R})$', '$m \\times n$ reel matris', 'Tüm girişleri $0$ olan $m \\times n$ matris'],
          ['$C(\\mathbb{R})$ / $F(-\\infty, \\infty)$', 'Sürekli / tüm reel fonksiyonlar', 'Her $x$ için $f(x) = 0$ fonksiyonu'],
        ],
        caption: 'Sıfır vektörü her zaman “sayı $0$” değildir; uzayın kendi türünde toplamayı etkilemeyen elemandır.',
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Bir Yapının Vektör Uzayı OLMADIĞINI Hızlıca Kanıtlamak',
        body: [
          'Bir kümenin vektör uzayı **olduğunu** göstermek için 10 aksiyomun hepsini genel sembollerle doğrulamalısınız. Ama **olmadığını** kanıtlamak çok daha hızlıdır: **bozulan tek bir aksiyom** bulup somut sayılarla bir karşı örnek verin, biter!',
          'Hızlı örnek: Pozitif reel sayılar $\\mathbb{R}^+$ üzerinde *standart* toplama ve skaler çarpma alalım. $x = 2 \\in \\mathbb{R}^+$ ve $\\lambda = -1$ için $(-1) \\cdot 2 = -2 \\notin \\mathbb{R}^+$ olduğundan 6. aksiyom (kapalılık) anında bozulur. (Ancak işlemler akıllıca değiştirilirse — aşağıdaki çözümlü örnekteki gibi — $\\mathbb{R}^+$ bile vektör uzayı olabilir!)',
        ],
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Kümenin boş olmadığını ve iki işlemin de nasıl tanımlandığını dikkatle okuyun (alışılmadık $\\oplus, \\odot$ sembolleri gelebilir).',
          'Önce en sık kırılan **1 ve 6. aksiyomları** (kapalılık) kontrol edin.',
          'Sıfır vektörünü ezbere $0$ sanmayın: $\\mathbf{u} \\oplus \\mathbf{e} = \\mathbf{u}$ denklemini çözüp $\\mathbf{e}$’nin $V$ içinde olup olmadığına bakın.',
          'Alışılmadık skaler çarpmada özellikle **7, 8 ve 10. aksiyomları** küçük sayılarla deneyin; çoğu bozuk örnek burada elenir.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch4-t1-ex-01',
        title: 'Alışılmadık İşlemli Bir Kümenin Vektör Uzayı Kontrolü',
        problem: String.raw`Pozitif reel sayılar kümesi $V = \mathbb{R}^+$ üzerinde toplama ve skaler çarpma $x \oplus y = xy$ ve $\lambda \odot x = x^\lambda$ olarak tanımlansın. Sıfır vektörünü ve $-x$ negatifini bulup $V$’nin vektör uzayı olup olmadığını kontrol ediniz.`,
        steps: [
          '**Kapalılık (Aksiyom 1 ve 6):** Her $x, y > 0$ ve $\\lambda \\in \\mathbb{R}$ için çarpım $xy > 0$ ve pozitif sayının her reel kuvveti $x^\\lambda > 0$ olduğundan iki işlem de $\\mathbb{R}^+$ içinde kalır.',
          '**Değişme ve birleşme (Aksiyom 2 ve 3):** Reel sayılarda çarpma değişmeli ve birleşmeli olduğundan $x \\oplus y = xy = yx = y \\oplus x$ ve $x \\oplus (y \\oplus z) = x(yz) = (xy)z = (x \\oplus y) \\oplus z$ sağlanır.',
          '**Sıfır vektörü (Aksiyom 4):** Yeni toplama kuralıyla $x \\oplus e = x$ denklemini çözeriz: $xe = x$. $x > 0$ olduğundan her iki tarafı $x$ ile bölersek $e = 1 \\in \\mathbb{R}^+$ bulunur. (Kontrol: $x \\oplus 1 = x \\cdot 1 = x$.)',
          '**Negatif eleman (Aksiyom 5):** $x \\oplus y = e$ (yani $xy = 1$) denklemini çözersek $y = \\frac{1}{x}$. $x > 0$ olduğundan $\\frac{1}{x} > 0$, yani $-x = \\frac{1}{x} \\in \\mathbb{R}^+$ sağlanır.',
          '**Dağılma (Aksiyom 7 ve 8):** Soldan $\\lambda \\odot (x \\oplus y) = (xy)^\\lambda = x^\\lambda y^\\lambda = (\\lambda \\odot x) \\oplus (\\lambda \\odot y)$; sağdan $(\\lambda + \\mu) \\odot x = x^{\\lambda + \\mu} = x^\\lambda x^\\mu = (\\lambda \\odot x) \\oplus (\\mu \\odot x)$.',
          '**Skaler birleşme ve birim skaler (Aksiyom 9 ve 10):** $\\lambda \\odot (\\mu \\odot x) = (x^\\mu)^\\lambda = x^{\\lambda\\mu} = (\\lambda\\mu) \\odot x$ ve $1 \\odot x = x^1 = x$. Böylece 10 aksiyomun tamamı sağlanır.',
        ],
        finalAnswer: 'Evet, vektör uzayıdır. Sıfır vektörü $1$, $x$’in negatifi $1/x$’tir.',
      },
    ],
    tryIt: [
      {
        id: 'ch4-t1-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$\mathbb{R}^2$ üzerinde $(x_1, y_1) \oplus (x_2, y_2) = (x_1 + x_2, y_1 + y_2)$ ve $\lambda \odot (x, y) = (\lambda x, y)$ tanımlanırsa bu yapı bir vektör uzayı mıdır?`,
        hint: '8. aksiyomu ($(\\lambda + \\mu)\\odot \\mathbf{u} = \\lambda\\odot\\mathbf{u} \\oplus \\mu\\odot\\mathbf{u}$) test ediniz.',
        steps: [
          'Vektör uzayı **olmadığını** göstermek için bozulan tek bir aksiyom bulmak yeterlidir. Buradaki skaler çarpma yalnızca 1. bileşeni ölçeklediği için 8. aksiyomu (sağdan dağılma) test ederiz: $(\\lambda + \\mu) \\odot \\mathbf{u} = (\\lambda \\odot \\mathbf{u}) \\oplus (\\mu \\odot \\mathbf{u})$.',
          'Basit bir karşı örnek seçeriz: $\\mathbf{u} = (1, 1)$, $\\lambda = 1$, $\\mu = 1$.',
          String.raw`Sol taraf: $(1 + 1) \odot (1, 1) = 2 \odot (1, 1) = (2 \cdot 1,\, 1) = (2, 1)$ (2. bileşen değişmez).`,
          String.raw`Sağ taraf: $(1 \odot (1, 1)) \oplus (1 \odot (1, 1)) = (1, 1) \oplus (1, 1) = (1 + 1,\, 1 + 1) = (2, 2)$.`,
          '$(2, 1) \\ne (2, 2)$ çıktığından 8. aksiyom bozulur ve yapı vektör uzayı değildir.',
        ],
        answer: 'Hayır, vektör uzayı değildir (sağdan dağılma aksiyomu sağlanmaz).',
      },
    ],
  },
  {
    id: 'ch4-t2',
    chapterId: 'ch4',
    number: '4.2',
    title: 'Alt Vektör Uzayı',
    shortSummary: 'Alt uzay testi: boş olmama, toplama ve skaler çarpıma göre kapalılık.',
    pdfPages: 'PDF s. 98–100',
    blocks: [
      {
        type: 'heading',
        text: 'Alt Uzay: Büyük Uzayın İçinde Kendi Kendine Yeten Düz Dünya',
      },
      {
        type: 'paragraph',
        text: 'Bir vektör uzayının **alt uzayı**, onun içinde yaşayan ama kendi başına da eksiksiz bir vektör uzayı olan **düz ve orijinden geçen** bir alt kümedir. Geometrik olarak ne kadar küçük bir dünya hayal ederseniz edin, içinden aldığınız iki vektörü topladığınızda veya istediğiniz sayıyla uzatıp ters çevirdiğinizde asla dışarı düşmezsiniz.',
      },
      {
        type: 'list',
        items: [
          '**$\\mathbb{R}^3$ içindeki tüm olası alt uzaylar yalnızca 4 tiptir:**',
          'Yalnızca orijin noktası: $\\{(0, 0, 0)\\}$.',
          'Orijinden geçen herhangi bir **doğru**.',
          'Orijinden geçen herhangi bir **düzlem**.',
          '$\\mathbb{R}^3$ uzayının **tamamı**.',
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: '3 Adımlı Alt Vektör Uzayı Testi (Neden 10 Aksiyom Gerekmez?)',
        body: [
          '$W \\subseteq V$ için değişme, birleşme, dağılma ve $1\\cdot\\mathbf{x}=\\mathbf{x}$ kuralları üst uzay $V$’den **otomatik miras alınır**. Negatif eleman ($-\\mathbf{x} = (-1)\\mathbf{x}$) ise skaler kapalılıktan bedavaya gelir! Bu yüzden yalnızca şu 3 şart yeterlidir:',
          '1. $W \\ne \\varnothing$ (pratikte en hızlı kontrol: **$\\mathbf{0} \\in W$** mi?)',
          '2. Her $\\mathbf{x}, \\mathbf{y} \\in W$ için $\\mathbf{x} + \\mathbf{y} \\in W$ (toplamaya göre kapalılık).',
          '3. Her $\\mathbf{x} \\in W$ ve $\\lambda \\in \\mathbb{R}$ için $\\lambda \\mathbf{x} \\in W$ (skaler çarpmaya göre kapalılık).',
        ],
      },
      {
        type: 'paragraph',
        text: 'İki doğruyu yan yana koyalım: $W_1 = \\{(x, y) : y = 3x\\}$ kümesinde $(0,0)$ vardır; iki elemanın toplamı $y_1+y_2 = 3(x_1+x_2)$ ve skaler katı $\\lambda y = 3(\\lambda x)$ yine kuralı sağlar — **alt uzaydır**. Oysa $W_2 = \\{(x, y) : y = 3x + 2\\}$ kümesinde $(0,0)$ denklemi sağlamaz ($0 \\ne 2$) — **alt uzay değildir**.',
      },
      {
        type: 'table',
        headers: ['Klasik Tuzak Kalıbı', 'Neden Bozulur?', 'Hızlı Karşı Örnek'],
        rows: [
          ['Sıfır olmayan sabit ($x + y = 1$)', 'Orijinden geçmez ($\\mathbf{0} \\notin W$)', '$(0, 0) \\implies 0 \\ne 1$'],
          ['Eşitsizlik ($x \\ge 0$ veya $|y| \\le 1$)', 'Negatif / büyük skaler dışarı atar', '$(2, 0) \\in S$ ama $(-1)(2, 0) = (-2, 0) \\notin S$'],
          ['Doğrusal olmayan terim ($y = x^2$)', 'Toplama/skaler kuralı bozar', '$(1, 1) + (1, 1) = (2, 2)$, oysa $2 \\ne 2^2 = 4$'],
          ['İki doğrunun birleşimi ($xy = 0$)', 'Toplam eksenlerden dışarı zıplar', '$(1, 0), (0, 1) \\in S$ ama $(1, 1) \\notin S$'],
        ],
        caption: 'Soru metninde sabit sayı, eşitsizlik, kare/çarpım veya “veya” görürseniz hemen bu karşı örnekleri yoklayın.',
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Hızlı Eleme İpucu',
        body: [
          'Bir alt küme **sıfır vektörünü ($\\mathbf{0}$) içermiyorsa** (örneğin orijinden geçmeyen $y = 2x + 1$ doğrusu), hiç işlem yapmadan alt uzay **değildir** diyebilirsiniz.',
        ],
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'İlk saniyede **$\\mathbf{0} \\in W$** kontrolü yapın; değilse gerekçeyi yazıp bitirin.',
          'Alt uzay **değildir** diyecekseniz somut sayılarla **tek bir karşı örnek** verin (toplama veya skaler çarpmayı bozan).',
          'Alt uzay **olduğunu** kanıtlayacaksanız asla tek bir sayısal örnek vermeyin — genel $\\mathbf{u}, \\mathbf{v} \\in W$ ve genel $\\lambda \\in \\mathbb{R}$ harfleriyle 2. ve 3. şartları cebirsel olarak gösterin.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch4-t2-ex-01',
        title: 'Alt Uzay Kontrolü: ℝ³ İçinde Bir Düzlem',
        problem: String.raw`$W = \{(x, y, z) \in \mathbb{R}^3 \mid 2x - y + 3z = 0\}$ kümesinin $\mathbb{R}^3$’ün bir alt uzayı olup olmadığını gösteriniz.`,
        steps: [
          '3 adımlı alt uzay testini uygularız: (1) $\\mathbf{0} \\in W$, (2) toplamaya göre kapalılık, (3) skaler çarpmaya göre kapalılık.',
          '**1. Sıfır vektörü:** $(0, 0, 0)$ noktasını denklemde yerine koyarız: $2(0) - 0 + 3(0) = 0 - 0 + 0 = 0$. Sağlandığı için $(0, 0, 0) \\in W$ ($W \\ne \\varnothing$).',
          String.raw`**2. Toplama:** Keyfi $\mathbf{u} = (x_1, y_1, z_1) \in W$ ve $\mathbf{v} = (x_2, y_2, z_2) \in W$ alalım; yani $2x_1 - y_1 + 3z_1 = 0$ ve $2x_2 - y_2 + 3z_2 = 0$. Toplam $\mathbf{u} + \mathbf{v} = (x_1+x_2,\, y_1+y_2,\, z_1+z_2)$ vektörünü denklemde yerine koyup gruplayalım: $2(x_1+x_2) - (y_1+y_2) + 3(z_1+z_2) = (2x_1 - y_1 + 3z_1) + (2x_2 - y_2 + 3z_2) = 0 + 0 = 0 \implies \mathbf{u} + \mathbf{v} \in W$.`,
          String.raw`**3. Skaler çarpım:** Keyfi $\lambda \in \mathbb{R}$ için $\lambda\mathbf{u} = (\lambda x_1,\, \lambda y_1,\, \lambda z_1)$ vektörünü denklemde yerine koyup $\lambda$ parantezine alırız: $2(\lambda x_1) - (\lambda y_1) + 3(\lambda z_1) = \lambda(2x_1 - y_1 + 3z_1) = \lambda \cdot 0 = 0 \implies \lambda\mathbf{u} \in W$.`,
        ],
        finalAnswer: 'Evet, $W$ bir alt vektör uzayıdır (orijinden geçen düzlem).',
      },
    ],
    tryIt: [
      {
        id: 'ch4-t2-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$S = \{(x, y) \in \mathbb{R}^2 \mid x \ge 0,\; y \ge 0\}$ (1. bölge) kümesi $\mathbb{R}^2$’nin bir alt uzayı mıdır?`,
        steps: [
          String.raw`Alt uzay testinin ilk iki şartı sağlanır: $(0, 0) \in S$ (çünkü $0 \ge 0$) ve $x_1, x_2 \ge 0,\, y_1, y_2 \ge 0$ ise $x_1+x_2 \ge 0,\, y_1+y_2 \ge 0$ olduğundan toplamaya göre kapalıdır.`,
          '3. şartı (skaler çarpmaya göre kapalılık) **negatif** bir skalerle test edelim: $\\mathbf{u} = (1, 2) \\in S$ ($1 \\ge 0, 2 \\ge 0$) ve $\\lambda = -1 \\in \\mathbb{R}$ seçeriz.',
          'Çarpım: $\\lambda\\mathbf{u} = (-1)(1, 2) = (-1, -2)$. İlk (ve ikinci) bileşen negatif olduğu için $(-1, -2) \\notin S$; skaler kapalılık bozulur.',
        ],
        answer: 'Hayır, skaler çarpmaya göre kapalı olmadığı için alt uzay değildir.',
      },
    ],
  },
  {
    id: 'ch4-t3',
    chapterId: 'ch4',
    number: '4.3',
    title: 'Lineer Kombinasyon ve Germe (Span)',
    shortSummary: 'Vektörlerin doğrusal bileşimi ve bir kümenin gerdiği alt uzayı belirleme.',
    pdfPages: 'PDF s. 100–102',
    blocks: [
      {
        type: 'heading',
        text: 'Sezgi: Malzeme Karıştırmak ve Ulaşılabilir Tüm Hedefler',
      },
      {
        type: 'paragraph',
        text: 'Bir **lineer kombinasyon**, elinizdeki temel yönleri (vektörleri) istediğiniz oranlarda **karıştırarak** yeni bir vektör üretmektir: birini $3$ kat uzatıp, diğerini ters çevirip yarısıyla toplayabilirsiniz. **Germe ($\\operatorname{span}(S)$)** ise sadece bu yönleri kullanarak **ulaşabileceğiniz tüm hedeflerin haritasıdır**.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Lineer Kombinasyon ve Germe (Span)',
        body: [
          '$S = \\{\\mathbf{w}_1, \\mathbf{w}_2, \\dots, \\mathbf{w}_k\\} \\subseteq V$ olsun. $c_1, \\dots, c_k \\in \\mathbb{R}$ skalerleriyle oluşan $c_1\\mathbf{w}_1 + c_2\\mathbf{w}_2 + \\cdots + c_k\\mathbf{w}_k$ ifadesine bu vektörlerin **lineer kombinasyonu** denir.',
          'Mümkün olan **tüm** lineer kombinasyonların kümesine $S$’nin **germesi (span)** denir ve $\\operatorname{span}(S)$ ile gösterilir. $\\operatorname{span}(S)$ her zaman $V$’nin bir **alt vektör uzayıdır** (tüm $c_i=0$ alınca $\\mathbf{0}$ içindedir; toplam ve skaler kat yine lineer kombinasyondur).',
        ],
      },
      {
        type: 'table',
        headers: ['$S$ Kümesindeki Vektörler', 'Ortam', '$\\operatorname{span}(S)$ Geometrik Şekli'],
        rows: [
          ['$\\{\\mathbf{0}\\}$', 'Her uzay', 'Yalnızca orijin noktası'],
          ['1 sıfırdan farklı vektör', '$\\mathbb{R}^2$ veya $\\mathbb{R}^3$', 'Orijinden geçen **doğru**'],
          ['2 aynı doğrultuda (paralel) vektör', '$\\mathbb{R}^2$ veya $\\mathbb{R}^3$', 'Yine tek bir **doğru**! (Fazla vektör yeni yön eklemedi)'],
          ['2 paralel olmayan vektör', '$\\mathbb{R}^2$', 'Tüm $\\mathbb{R}^2$ düzlemi'],
          ['2 paralel olmayan vektör', '$\\mathbb{R}^3$', 'Orijinden geçen bir **düzlem**'],
          ['3 aynı düzlemde olmayan vektör', '$\\mathbb{R}^3$', 'Tüm $\\mathbb{R}^3$ uzayı'],
        ],
        caption: 'Vektör sayısı değil, birbirinden gerçekten farklı yön sayısı germenin büyüklüğünü belirler.',
      },
      {
        type: 'paragraph',
        text: '**Küçük sayısal resim:** $\\mathbf{w}_1 = (1, 0)$ ve $\\mathbf{w}_2 = (2, 1)$ yönleriyle $\\mathbf{v} = (7, 1)$ noktasına ulaşabilir miyiz? $c_1(1, 0) + c_2(2, 1) = (7, 1)$ denkleminde ikinci bileşenden hemen $c_2 = 1$ çıkar; birinci bileşende $c_1 + 2(1) = 7 \\implies c_1 = 5$ bulunur. Gerçekten $5(1, 0) + 1(2, 1) = (7, 1)$! Buna karşılık elinizde yalnız $\\mathbf{u} = (1, 3)$ varsa sadece $(t, 3t)$ doğrusunda yürüyebilirsiniz; $(1, 4)$ noktası bu doğrunun dışındadır.',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Eşdeğer Germeler',
        body: [
          '$S_1$ ve $S_2$, $V$ uzayının boş olmayan alt kümeleri olsun. $S_1$’deki her vektör $S_2$’dekilerin lineer kombinasyonu ve $S_2$’deki her vektör $S_1$’dekilerin lineer kombinasyonu ise $\\operatorname{span}(S_1) = \\operatorname{span}(S_2)$ olur. Sezgisel olarak: zaten üretebildiğiniz bir vektörü kümeye eklemek veya oradan silmek ulaşabildiğiniz alanı değiştirmez.',
        ],
      },
      {
        type: 'list',
        ordered: true,
        items: [
          '**“$\\mathbf{v} \\in \\operatorname{span}(S)$ mi?”** sorusunda $c_1\\mathbf{w}_1 + \\cdots + c_k\\mathbf{w}_k = \\mathbf{v}$ denklemini kurun.',
          String.raw`Vektörleri **sütun** yaparak $[\mathbf{w}_1\ \cdots\ \mathbf{w}_k \mid \mathbf{v}]$ genişletilmiş matrisini yazın (yani $A\mathbf{x} = \mathbf{v}$ sistemi).`,
          String.raw`Satırca eşolon forma indirgeyin: sistem **tutarlıysa** ($[0\ \cdots\ 0 \mid \text{sıfır olmayan}]$ satırı yoksa) $\mathbf{v} \in \operatorname{span}(S)$ olur; katsayılar $c_i$ çözümüdür.`,
          String.raw`**“$S$ tüm $\mathbb{R}^m$’yi gerer mi?”** diye sorulursa $A = [\mathbf{w}_1\ \cdots\ \mathbf{w}_k]$ matrisinin **her satırında pivot** olup olmadığına bakın ($\operatorname{rank}(A) = m \iff$ gerer).`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch4-t3-ex-01',
        title: 'Vektörün Lineer Kombinasyon Olarak Yazılması',
        problem: String.raw`$\mathbf{v} = (5, 3)$ vektörünün $\mathbf{u}_1 = (1, 2)$ ve $\mathbf{u}_2 = (2, -1)$ vektörlerinin bir lineer kombinasyonu olup olmadığını bulunuz.`,
        steps: [
          'Lineer kombinasyon tanımı gereği $c_1\\mathbf{u}_1 + c_2\\mathbf{u}_2 = \\mathbf{v}$, yani $c_1(1, 2) + c_2(2, -1) = (5, 3)$ eşitliğini sağlayan $c_1, c_2 \\in \\mathbb{R}$ ararız.',
          'Bileşenleri eşitleyerek sistemi kurarız: (1) $c_1 + 2c_2 = 5$ ve (2) $2c_1 - c_2 = 3$.',
          '$c_2$’yi yok etmek için (2) denklemini $2$ ile çarpıp ($4c_1 - 2c_2 = 6$) (1) ile toplarız: $(c_1 + 2c_2) + (4c_1 - 2c_2) = 5 + 6 \\implies 5c_1 = 11 \\implies c_1 = \\frac{11}{5}$.',
          '$c_1 = \\frac{11}{5}$ değerini (2) denkleminde yerine koyup $c_2$’yi çözeriz: $c_2 = 2c_1 - 3 = 2\\left(\\frac{11}{5}\\right) - 3 = \\frac{22}{5} - \\frac{15}{5} = \\frac{7}{5}$.',
          'Kontrol (1. denklem): $\\frac{11}{5} + 2\\left(\\frac{7}{5}\\right) = \\frac{11 + 14}{5} = \\frac{25}{5} = 5$ (sağlanır).',
        ],
        finalAnswer: String.raw`Evet; $\mathbf{v} = \frac{11}{5}\mathbf{u}_1 + \frac{7}{5}\mathbf{u}_2$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch4-t3-try-01',
        difficulty: 'Orta',
        prompt: String.raw`$S = \{(1, 2), (2, 4)\}$ kümesi $\mathbb{R}^2$ uzayını gerer mi? Germiyorsa $\operatorname{span}(S)$ geometrik olarak nedir?`,
        steps: [
          'Genel lineer kombinasyonu yazarız: $c_1(1, 2) + c_2(2, 4)$. İkinci vektör birincinin katı olduğundan $(2, 4) = 2(1, 2)$.',
          'Ortak parantez alırsak: $c_1(1, 2) + 2c_2(1, 2) = (c_1 + 2c_2)(1, 2) = t(1, 2) = (t, 2t)$ ($t \\in \\mathbb{R}$). Yani üretilen her nokta $y = 2x$ denklemini sağlar.',
          'Örneğin $(1, 0)$ noktasında $0 \\ne 2(1)$ olduğundan $(1, 0) \\notin \\operatorname{span}(S)$; bu nedenle $S$ tüm $\\mathbb{R}^2$’yi germeyip yalnızca $y = 2x$ doğrusunu gerer.',
        ],
        answer: 'Hayır, $\\mathbb{R}^2$’yi germez; $\\operatorname{span}(S)$ orijinden geçen $y = 2x$ doğrusudur.',
      },
    ],
  },
  {
    id: 'ch4-t4',
    chapterId: 'ch4',
    number: '4.4',
    title: 'Lineer Bağımsızlık, Rank ve Wronskiyen',
    shortSummary: 'Bağımlılık/bağımsızlık testi, matris rankı ve fonksiyonlar için Wronskiyen determinantı.',
    pdfPages: 'PDF s. 102–110',
    blocks: [
      {
        type: 'heading',
        text: 'Fazlalık Var mı? Bağımlı ve Bağımsız Vektörlerin Sezgisi',
      },
      {
        type: 'paragraph',
        text: '**Lineer bağımlı** bir küme **fazlalık (gereksiz tekrar)** içerir: en az bir vektör diğerlerinin lineer kombinasyonu olarak zaten yazılabiliyordur, yani onu atsanız bile gerdiğiniz alan küçülmez. **Lineer bağımsız** bir kümede ise her vektör gerçekten **yeni bir yön** ekler; toplamları sıfıra getirmenin tek yolu bütün ağırlıkları sıfır seçmektir.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Lineer Bağımsızlık ve Bağımlılık',
        body: [
          '$S = \\{\\mathbf{v}_1, \\mathbf{v}_2, \\dots, \\mathbf{v}_k\\} \\subseteq V$ olsun.',
          '$$c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{0}$$ denklemini sağlayan **tek** çözüm $c_1 = c_2 = \\cdots = c_k = 0$ (önemsiz/trivial çözüm) ise $S$ **lineer bağımsızdır**. En az bir $c_i \\ne 0$ ile sağlanıyorsa $S$ **lineer bağımlıdır**.',
        ],
      },
      {
        type: 'callout',
        kind: 'property',
        title: 'Geometrik Yorum ve Pratik Kısayollar',
        body: [
          '- Sıfır vektörünü içeren her küme anında lineer **bağımlıdır** (çünkü $1 \\cdot \\mathbf{0} = \\mathbf{0}$).',
          '- $\\mathbb{R}^2$’de iki vektör aynı doğru üzerindeyse bağımlı, değilse bağımsızdır.',
          '- $\\mathbb{R}^3$’te üç vektör aynı düzlem üzerindeyse (düzlemsel) bağımlı, değilse bağımsızdır.',
          '- $\\mathbb{R}^n$ uzayında **$n$’den fazla vektör** varsa işlem yapmadan **bağımlı** diyebilirsiniz.',
          '- Tam $n$ adet $\\mathbb{R}^n$ vektörü sütun yapılıp kare $A$ matrisi oluşturulduğunda: **$\\det(A) \\ne 0 \\iff$ lineer bağımsızdır**.',
        ],
      },
      {
        type: 'paragraph',
        text: String.raw`**Hızlı kontrol:** $\mathbf{a} = (1, 2)$ ve $\mathbf{b} = (3, 1)$ vektörleri için $\begin{vmatrix} 1 & 3 \\ 2 & 1 \end{vmatrix} = 1 - 6 = -5 \ne 0$ olduğundan **bağımsızdırlar**. Üçüncü olarak $\mathbf{c} = (4, 3)$ eklenirse $\mathbf{a} + \mathbf{b} - \mathbf{c} = (0, 0)$ (katsayılar $1, 1, -1$) sağlanır ve küme anında **bağımlı** olur.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Matrisin Rankı ve Pivot Bağlantısı',
        body: [
          'Bir $A$ matrisindeki lineer bağımsız satırların sayısına — ve şaşırtıcı biçimde her zaman buna eşit olan bağımsız sütunların sayısına — $A$’nın **rankı** denir ve $\\operatorname{rank}(A)$ ile gösterilir. Matrisi satırca eşolon forma indirgediğinizde **pivot sayısı = sıfır olmayan satır sayısı = $\\operatorname{rank}(A)$** olur.',
        ],
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Wronskiyen Determinantı (Fonksiyonlar İçin Neden Türev Alırız?)',
        body: [
          'Fonksiyonlarda $c_1 f_1(x) + \\cdots + c_n f_n(x) = 0$ eşitliği **her $x$ için** sağlanmalıdır. Bu eşitliğin $(n-1)$ kez türevini almak $c_1, \\dots, c_n$ bilinmeyenleri için $n \\times n$ homojen bir lineer sistem üretir! Bu sistemin katsayı determinantına **Wronskiyen** denir:',
        ],
        latex: String.raw`W(x) = \begin{vmatrix} f_1(x) & f_2(x) & \cdots & f_n(x) \\ f_1'(x) & f_2'(x) & \cdots & f_n'(x) \\ \vdots & \vdots & \ddots & \vdots \\ f_1^{(n-1)}(x) & f_2^{(n-1)}(x) & \cdots & f_n^{(n-1)}(x) \end{vmatrix}`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Wronskiyen Testi (ve Önemli Tek Yönlü Uyarı!)',
        body: [
          'Wronskiyen determinantı özdeş olarak sıfır değilse — yani **en az bir $x_0 \\in \\mathbb{R}$ noktasında $W(x_0) \\ne 0$ ise** — fonksiyonlar $C^{(n-1)}(\\mathbb{R})$ uzayında **lineer bağımsızdır**.',
          '**Dikkat:** Tersine dikkat edin! Genel fonksiyonlarda $W(x) \\equiv 0$ çıkması tek başına **lineer bağımlılığı kanıtlamaz** (bu test yalnızca aynı lineer diferansiyel denklemin çözümleri için çift yönlüdür).',
        ],
      },
      {
        type: 'list',
        ordered: true,
        items: [
          '$\\mathbb{R}^m$’deki vektörleri **sütun** yaparak $A$ matrisini oluşturun ve $A\\mathbf{c} = \\mathbf{0}$ sistemini satırca indirgeyin.',
          '**Her sütunda pivot** varsa (serbest değişken yoksa) bağımsız; serbest değişken varsa bağımlıdır.',
          'Kare durum ($n$ vektör, $\\mathbb{R}^n$) için kısayol: doğrudan $\\det(A)$ hesaplayın ($\\ne 0 \\implies$ bağımsız).',
          'Fonksiyon kümesinde Wronskiyen determinantını hesaplayıp kolay bir nokta (ör. $x_0 = 0$) deneyin; $W(x_0) \\ne 0$ yakalarsanız bağımsızlık kanıtlanmıştır.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch4-t4-ex-01',
        title: 'Matrisin Rankını Bulma',
        problem: String.raw`$$A = \begin{bmatrix} 1 & 2 & -1 \\ 2 & 4 & -2 \\ 0 & 1 & 3 \end{bmatrix}$$ matrisinin rankını bulunuz.`,
        steps: [
          'Kural: $\\operatorname{rank}(A)$, matris satırca eşolon forma indirgendikten sonra kalan **sıfır olmayan satır** (yani pivot) sayısına eşittir.',
          String.raw`1. pivotun altındaki $2$’yi sıfırlamak için $-2R_1 + R_2 \to R_2$ uygularız. Yeni $R_2$: $-2(1)+2 = 0$, $-2(2)+4 = 0$, $-2(-1)+(-2) = 2-2 = 0$. Matris: $\begin{bmatrix} 1 & 2 & -1 \\ 0 & 0 & 0 \\ 0 & 1 & 3 \end{bmatrix}$.`,
          String.raw`Sıfır satırını alta indirmek için $R_2 \leftrightarrow R_3$ yaparız: $\begin{bmatrix} 1 & 2 & -1 \\ 0 & 1 & 3 \\ 0 & 0 & 0 \end{bmatrix}$.`,
          'Eşolon formda $(1,1)$ ve $(2,2)$ konumlarında $2$ pivot (2 sıfır olmayan satır) olduğundan $\\operatorname{rank}(A) = 2$.',
        ],
        finalAnswer: '$\\operatorname{rank}(A) = 2$.',
      },
      {
        id: 'ch4-t4-ex-02',
        title: 'Wronskiyen ile Fonksiyonların Bağımsızlığı',
        problem: '$f_1(x) = e^{x}$, $f_2(x) = e^{2x}$ fonksiyonlarının lineer bağımsız olduğunu gösteriniz.',
        steps: [
          String.raw`İki fonksiyon için Wronskiyen formülü $W(x) = \begin{vmatrix} f_1(x) & f_2(x) \\ f_1'(x) & f_2'(x) \end{vmatrix}$ şeklindedir (1. satır fonksiyonlar, 2. satır 1. türevleri).`,
          'Zincir kuralıyla türevleri alırız: $f_1\'(x) = (e^x)\' = e^x$ ve $f_2\'(x) = (e^{2x})\' = 2e^{2x}$.',
          String.raw`$2 \times 2$ determinant kuralı ($ad - bc$) ve üslü sayı kuralı ($e^x \cdot e^{2x} = e^{3x}$) ile: $W(x) = \begin{vmatrix} e^x & e^{2x} \\ e^x & 2e^{2x} \end{vmatrix} = (e^x)(2e^{2x}) - (e^{2x})(e^x) = 2e^{3x} - e^{3x} = e^{3x}$.`,
          'Wronskiyen testi: en az bir $x_0$ noktasında $W(x_0) \\ne 0$ yeterlidir. Her $x \\in \\mathbb{R}$ için $e^{3x} > 0 \\ne 0$ olduğundan (ör. $W(0) = e^0 = 1 \\ne 0$) fonksiyonlar lineer bağımsızdır.',
        ],
        finalAnswer: '$W(x) = e^{3x} \\ne 0$ olduğu için lineer bağımsızdır.',
      },
    ],
    tryIt: [
      {
        id: 'ch4-t4-try-01',
        difficulty: 'Orta',
        prompt: String.raw`$\mathbf{v}_1 = (1, 0, 2)$, $\mathbf{v}_2 = (2, 1, 3)$, $\mathbf{v}_3 = (0, 1, k)$ vektörlerinin $\mathbb{R}^3$’te **lineer bağımlı** olması için $k$ kaç olmalıdır?`,
        hint: 'Vektörlerden kurulan matrisin determinantını $0$’a eşitleyiniz.',
        steps: [
          'Kural: $\\mathbb{R}^3$’teki $3$ vektörün **lineer bağımlı** olması için onları sütun yapan $3 \\times 3$ matrisin determinantı $0$ olmalıdır.',
          String.raw`1. satıra göre açılım ($a_{13}=0$ olduğundan 3. terim sıfırdır): $\det\begin{bmatrix} 1 & 2 & 0 \\ 0 & 1 & 1 \\ 2 & 3 & k \end{bmatrix} = 1(+1)\begin{vmatrix} 1 & 1 \\ 3 & k \end{vmatrix} + 2(-1)\begin{vmatrix} 0 & 1 \\ 2 & k \end{vmatrix} + 0$.`,
          '$2 \\times 2$ minörleri hesaplarız: $1(1\\cdot k - 1\\cdot 3) - 2(0\\cdot k - 1\\cdot 2) = (k - 3) - 2(-2) = k - 3 + 4 = k + 1$.',
          'Determinantı $0$’a eşitleriz: $k + 1 = 0 \\implies k = -1$.',
        ],
        answer: '$k = -1$.',
      },
    ],
  },
  {
    id: 'ch4-t5',
    chapterId: 'ch4',
    number: '4.5',
    title: 'Bir Vektör Uzayının Bazı ve Koordinatlar',
    shortSummary: 'Germe + lineer bağımsızlık koşulları ve koordinat temsilinin tekliği.',
    pdfPages: 'PDF s. 110–111',
    blocks: [
      {
        type: 'heading',
        text: 'Baz: Her Yere Ulaşan, Sıfır Fazlalıklı Minimum Takım',
      },
      {
        type: 'paragraph',
        text: 'Bir **baz (taban)** iki karşıt şartı tam dengede tutar: uzaydaki her vektöre ulaşacak kadar **geniş** olmalı (germe), ama tek bir fazlalık vektör bile barındırmayacak kadar **yalın** olmalı (lineer bağımsızlık). Kısaca bir vektör uzayının kendi özel “eksen takımı”dır.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Baz (Taban)',
        body: [
          '$V$ bir vektör uzayı ve $S = \\{\\mathbf{v}_1, \\dots, \\mathbf{v}_n\\} \\subseteq V$ sonlu bir küme olsun. $S$ kümesi:',
          '1. **$V$ uzayını geriyorsa** ($\\operatorname{span}(S) = V$), **ve**',
          '2. **Lineer bağımsızsa**',
          '$S$ kümesine $V$ vektör uzayının bir **bazı (tabanı)** denir.',
        ],
      },
      {
        type: 'table',
        headers: ['Uzay', 'Standart Baz', 'Eleman Sayısı'],
        rows: [
          ['$\\mathbb{R}^n$', '$\\{\\mathbf{e}_1, \\mathbf{e}_2, \\dots, \\mathbf{e}_n\\}$', '$n$'],
          ['$P_n(\\mathbb{R})$', '$\\{1, x, x^2, \\dots, x^n\\}$', '$n + 1$'],
          [String.raw`$M_{2\times 2}(\mathbb{R})$`, String.raw`$\left\{\begin{bmatrix}1&0\\0&0\end{bmatrix}, \begin{bmatrix}0&1\\0&0\end{bmatrix}, \begin{bmatrix}0&0\\1&0\end{bmatrix}, \begin{bmatrix}0&0\\0&1\end{bmatrix}\right\}$`, '$4$'],
        ],
        caption: 'Standart bazlar en rahat olanlardır ama tek baz değildirler; bir uzayın sonsuz farklı bazı olabilir.',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Koordinat Temsilinin Tekliği (Neden Tek?)',
        body: [
          '$S = \\{\\mathbf{v}_1, \\dots, \\mathbf{v}_n\\}$ kümesi $V$’nin bir bazı ise her $\\mathbf{v} \\in V$ vektörü:',
          '$$\\mathbf{v} = c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_n\\mathbf{v}_n$$',
          'olarak **tek bir şekilde** yazılır. Bunun nedeni basittir: eğer iki farklı tarif olsaydı ($\\sum c_i \\mathbf{v}_i = \\sum d_i \\mathbf{v}_i$), çıkarınca $\\sum (c_i - d_i)\\mathbf{v}_i = \\mathbf{0}$ olurdu; baz vektörleri bağımsız olduğundan her $c_i - d_i = 0$ yani $c_i = d_i$ çıkar! $(c_1, \\dots, c_n)$ ikilisine/demetine $\\mathbf{v}$’nin $S$ bazına göre **koordinat vektörü** denir ve $[\\mathbf{v}]_S$ ile gösterilir.',
        ],
      },
      {
        type: 'paragraph',
        text: '**Sıra neden önemlidir?** Aynı baz vektörlerini farklı sırada yazmak koordinatları değiştirir! $\\mathbb{R}^2$’de $S_1 = \\{(1, 0), (0, 1)\\}$ ve $S_2 = \\{(0, 1), (1, 0)\\}$ alalım. $\\mathbf{v} = (3, 7)$ vektörü için $3(1, 0) + 7(0, 1) = (3, 7)$ olduğundan $[\\mathbf{v}]_{S_1} = (3, 7)$, ama $7(0, 1) + 3(1, 0) = (3, 7)$ olduğundan $[\\mathbf{v}]_{S_2} = (7, 3)$ olur.',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Baz Büyüklüğünün Değişmezliği',
        body: [
          'Sonlu boyutlu bir vektör uzayındaki **bütün bazlar aynı sayıda vektör içerir** — ister standart eksenleri ister eğik bir baz seçin, bu sayı asla değişmez.',
        ],
      },
      {
        type: 'list',
        ordered: true,
        items: [
          '$[\\mathbf{v}]_S$ sorusunda $c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_n\\mathbf{v}_n = \\mathbf{v}$ denklemini kurun.',
          'Bileşenleri (polinomlarda $1, x, x^2, \\dots$ katsayılarını; matrislerde aynı konumdaki girişleri) eşitleyip $c_1, \\dots, c_n$ sistemini çözün.',
          'Bulduğunuz katsayıları $S$’deki vektörlerin **verildiği sıraya** sadık kalarak $(c_1, c_2, \\dots, c_n)$ biçiminde yazın.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch4-t5-ex-01',
        title: 'Verilen Baza Göre Koordinat Vektörü Bulma',
        problem: String.raw`$S = \{(1, 1), (1, -1)\}$ bazına göre $\mathbf{v} = (6, 2)$ vektörünün koordinat vektörü $[\mathbf{v}]_S$’yi bulunuz.`,
        steps: [
          'Koordinat vektörü tanımı: $[\\mathbf{v}]_S = (c_1, c_2)$ değerleri $c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 = \\mathbf{v}$ eşitliğini sağlar, yani $c_1(1, 1) + c_2(1, -1) = (6, 2)$.',
          'Bileşenleri eşitleyerek sistemi kurarız: (1) $c_1 + c_2 = 6$ ve (2) $c_1 - c_2 = 2$.',
          '(1) + (2) toplamıyla $c_2$’yi yok ederiz: $(c_1 + c_2) + (c_1 - c_2) = 6 + 2 \\implies 2c_1 = 8 \\implies c_1 = 4$.',
          '(1) − (2) farkıyla $c_1$’i yok ederiz: $(c_1 + c_2) - (c_1 - c_2) = 6 - 2 \\implies 2c_2 = 4 \\implies c_2 = 2$.',
          String.raw`$S$’deki sıraya göre yazarız: $[\mathbf{v}]_S = (4, 2)$. Kontrol: $4(1, 1) + 2(1, -1) = (4+2,\, 4-2) = (6, 2)$.`,
        ],
        finalAnswer: String.raw`$[\mathbf{v}]_S = (4, 2)$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch4-t5-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$P_1(\mathbb{R})$ uzayında $S = \{1 + x,\; 1 - x\}$ bazına göre $p(x) = 5 - x$ polinomunun koordinat vektörünü bulunuz.`,
        steps: [
          'Koordinat eşitliğini kurup sabit ve $x$’li terimleri gruplarız: $c_1(1 + x) + c_2(1 - x) = (c_1 + c_2) + (c_1 - c_2)x = 5 + (-1)x$.',
          'Polinom eşitliğinde $1$ ve $x$ katsayılarını eşleriz: (1) $c_1 + c_2 = 5$ ve (2) $c_1 - c_2 = -1$.',
          '(1) + (2) toplamı: $2c_1 = 5 + (-1) = 4 \\implies c_1 = 2$.',
          '$c_1 = 2$ değerini (1) denklemine koyarız: $2 + c_2 = 5 \\implies c_2 = 3$.',
          '$S$’deki sıraya göre $[p(x)]_S = (2, 3)$. Kontrol: $2(1+x) + 3(1-x) = 2+2x+3-3x = 5-x$.',
        ],
        answer: String.raw`$[p(x)]_S = (2, 3)$.`,
      },
    ],
  },
  {
    id: 'ch4-t6',
    chapterId: 'ch4',
    number: '4.6',
    title: 'Boyut ve Çözüm Uzayı Boyutu',
    shortSummary: 'Sonlu boyutlu uzayların boyutu, alt uzay ilişkisi ve homojen sistem çözüm uzayı.',
    pdfPages: 'PDF s. 111–113',
    blocks: [
      {
        type: 'heading',
        text: 'Boyut: Bir Uzaydaki Değişmez Serbestlik Sayısı',
      },
      {
        type: 'paragraph',
        text: 'Bir düzlemi tanımlamak için sonsuz farklı baz seçebilirsiniz ama istisnasız **hepsinin içinde tam $2$ vektör** vardır. Bir uzayın tüm bazlarındaki bu değişmez vektör sayısı bize uzayın gerçek “serbestlik derecesini”, yani **boyutunu** verir.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Boyut (dim)',
        body: [
          'Sonlu boyutlu bir $V$ vektör uzayının herhangi bir bazındaki vektör sayısına $V$’nin **boyutu** denir ve $\\dim(V)$ (veya $\\operatorname{boy}(V)$) ile gösterilir. Sıfır uzayının bazı boş küme kabul edilir ve boyutu $\\dim(\\{\\mathbf{0}\\}) = 0$ olarak tanımlanır.',
        ],
      },
      {
        type: 'table',
        headers: ['Vektör Uzayı', 'Standart Baz', 'Boyut', 'Örnek'],
        rows: [
          ['$\\mathbb{R}^n$', '$\\{\\mathbf{e}_1, \\mathbf{e}_2, \\dots, \\mathbf{e}_n\\}$', '$n$', '$\\dim(\\mathbb{R}^3) = 3$'],
          ['$P_n(\\mathbb{R})$', '$\\{1, x, x^2, \\dots, x^n\\}$', '$n + 1$', '$\\dim(P_2) = 3$ ($a + bx + cx^2$)'],
          ['$M_{m\\times n}(\\mathbb{R})$', 'Tek girişi $1$, diğerleri $0$ olan $mn$ matris', '$m \\cdot n$', '$\\dim(M_{2\\times 2}) = 4$'],
        ],
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Klasik Tuzak: $P_n$ Uzayında $+1$’i Unutmayın!',
        body: [
          '$P_n(\\mathbb{R})$ polinom uzayının boyutu $n$ değil **$n + 1$**’dir! Çünkü sabit terim **$1 = x^0$** da bir baz elemanıdır. Örneğin $P_2(\\mathbb{R})$ içindeki genel polinom $a + bx + cx^2$ ifadesinde **3** serbest katsayı vardır ($1, x, x^2$).',
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Yarı İş Kısayolu ve Alt Uzay Boyutu',
        body: [
          '- **Yarı iş kısayolu:** $\\dim(V) = n$ olduğunu biliyorsanız ve elinizde **tam $n$ vektörlü** bir $S$ kümesi varsa hem germe hem bağımsızlık kontrolü yapmanız gerekmez! **Sadece bağımsız olduğunu** (veya sadece gerdiğini) göstermeniz diğer şartı otomatik garantiler.',
          '- $S$ kümesinde $n$’den **az** vektör varsa $V$’yi geremez; $n$’den **fazla** vektör varsa lineer bağımsız olamaz.',
          '- $W$, sonlu boyutlu $V$’nin bir alt uzayı ise **$\\dim(W) \\le \\dim(V)$**. Ayrıca $\\dim(W) = \\dim(V) \\iff W = V$.',
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Homojen Sistem Çözüm Uzayının Boyutu',
        body: [
          '$m \\times n$ tipinde bir $A$ matrisinin $A\\mathbf{x} = \\mathbf{0}$ homojen sisteminde her pivot değişkeni serbest değişkenlere bağlıdır; yani bağımsız seçim hakkını **serbest değişkenler** ($s, t, \\dots$) belirler. Her serbest değişken çözüm uzayının bazına **tam 1 vektör** ekler:',
        ],
        latex: String.raw`\dim(\text{Çözüm Uzayı}) = n - \operatorname{rank}(A) = \text{serbest değişken sayısı}`,
      },
      {
        type: 'list',
        ordered: true,
        items: [
          '$A\\mathbf{x} = \\mathbf{0}$ sisteminin katsayı matrisi $A$’yı indirgenmiş eşolon forma (RREF) getirin.',
          'Pivot sayısını ($\\operatorname{rank}(A)$) sayın; bilinmeyen sayısı $n$’den çıkararak boyutu hemen bulun: $n - \\operatorname{rank}(A)$.',
          'Pivot olmayan her sütun için bir parametre ($s, t, \\dots$) atayın ve pivot değişkenlerini bu parametreler cinsinden yazın.',
          'Genel çözümü parametrelerin parantezine alarak $s\\mathbf{v}_1 + t\\mathbf{v}_2 + \\cdots$ şeklinde ayırın; elde ettiğiniz $\\{\\mathbf{v}_1, \\mathbf{v}_2, \\dots\\}$ kümesi çözüm uzayının bir **bazıdır**. ($\\operatorname{rank}(A) = n$ ise tek çözüm $\\mathbf{0}$ olup boyut $0$’dır.)',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch4-t6-ex-01',
        title: 'Homojen Sistemin Çözüm Uzayına Baz ve Boyut',
        problem: String.raw`$$\begin{cases} x_1 + x_2 - x_3 + 2x_4 = 0 \\ 2x_1 + 2x_2 - x_3 + 5x_4 = 0 \end{cases}$$ homojen sisteminin çözüm uzayının bir bazını ve boyutunu bulunuz.`,
        steps: [
          String.raw`Katsayılar matrisini yazarız: $A = \begin{bmatrix} 1 & 1 & -1 & 2 \\ 2 & 2 & -1 & 5 \end{bmatrix}$. Amacımız RREF’e indirgemek.`,
          String.raw`$-2R_1 + R_2 \to R_2$ (yeni $R_2$: $-2(1)+2=0$, $-2(1)+2=0$, $-2(-1)+(-1)=1$, $-2(2)+5=1$): $\begin{bmatrix} 1 & 1 & -1 & 2 \\ 0 & 0 & 1 & 1 \end{bmatrix}$.`,
          String.raw`İkinci pivotun üstünü sıfırlamak için $R_2 + R_1 \to R_1$ (yeni $R_1$: $1+0=1$, $1+0=1$, $-1+1=0$, $2+1=3$): $\begin{bmatrix} 1 & 1 & 0 & 3 \\ 0 & 0 & 1 & 1 \end{bmatrix}$.`,
          'Pivotlar 1. ve 3. sütunlarda olduğundan $\\operatorname{rank}(A) = 2$. Bilinmeyen sayısı $n = 4$ için boyut formülü: $\\dim = n - \\operatorname{rank}(A) = 4 - 2 = 2$ (iki serbest değişken: $x_2, x_4$).',
          'RREF satırlarından denklemler: $x_1 + x_2 + 3x_4 = 0$ ve $x_3 + x_4 = 0$. Serbest değişkenlere $x_2 = s$, $x_4 = t$ dersek pivot değişkenler $x_1 = -s - 3t$ ve $x_3 = -t$ olur.',
          String.raw`Genel çözümü parametrelere göre ayırırız: $(x_1, x_2, x_3, x_4) = (-s - 3t,\, s,\, -t,\, t) = s(-1, 1, 0, 0) + t(-3, 0, -1, 1)$. Bu iki vektör çözüm uzayının bir bazıdır.`,
        ],
        finalAnswer: String.raw`Baz: $\{(-1, 1, 0, 0),\; (-3, 0, -1, 1)\}$, boyut: $2$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch4-t6-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$M_{2\times 3}(\mathbb{R})$ uzayında ve $P_4(\mathbb{R})$ uzayında boyutlar kaçar tanedir? Toplamlarını bulunuz.`,
        steps: [
          'Matris uzayı boyut formülü $\\dim(M_{m\\times n}(\\mathbb{R})) = m \\cdot n$. Burada $m = 2, n = 3$ olduğundan $\\dim(M_{2\\times 3}(\\mathbb{R})) = 2 \\cdot 3 = 6$.',
          'Polinom uzayı boyut formülü $\\dim(P_n(\\mathbb{R})) = n + 1$ (sabit terim $1 = x^0$ dâhil: $\\{1, x, x^2, x^3, x^4\\}$). Burada $n = 4$ olduğundan $\\dim(P_4(\\mathbb{R})) = 4 + 1 = 5$.',
          'İki boyutu toplarız: $6 + 5 = 11$.',
        ],
        answer: '$\\dim(M_{2\\times 3}) = 6$, $\\dim(P_4) = 5$; toplamları $11$.',
      },
    ],
  },
];
