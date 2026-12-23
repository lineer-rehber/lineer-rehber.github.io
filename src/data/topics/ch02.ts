import type { TopicContent } from '../../types/curriculum';

export const CH02_TOPICS: TopicContent[] = [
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
        text: 'Bir denkleme **“lineer” (doğrusal)** dememizin nedeni çok geometrik: bu denklemlerin grafikleri her zaman tamamen **düzdür**. $\\mathbb{R}^2$’de bir doğru, $\\mathbb{R}^3$’te bir düzlem, daha yüksek boyutlarda ise eğilip bükülmeyen düz bir hiperdüzlem çizerler.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Lineer (Doğrusal) Denklem',
        body: [
          '$x_1, x_2, \\dots, x_n$ bilinmeyenler; $a_1, a_2, \\dots, a_n$ ve $b$ reel sabitler olmak üzere aşağıdaki biçimde yazılabilen denklemlere **lineer denklem** denir. Her bilinmeyen yalnızca **1. kuvvetiyle** ve sabit bir katsayıyla tek başına durmalıdır:',
        ],
        latex: String.raw`a_1 x_1 + a_2 x_2 + \cdots + a_n x_n = b`,
      },
      {
        type: 'heading',
        text: 'Lineer mi, Değil mi? Tuzak Kontrolü',
      },
      {
        type: 'table',
        headers: ['İfade Türü', 'Örnek', 'Durum', 'Neden?'],
        rows: [
          ['Katsayıda kök / trigonometri / $\\pi$', String.raw`$\cos(60^\circ)x - \sqrt{7}y = 3$`, '**Lineer**', 'Kök ve $\\cos(60^\\circ) = \\frac{1}{2}$ sadece sabit sayıdır; bilinmeyen dışarıdadır.'],
          ['Bilinmeyende üs veya kök', String.raw`$x^2 + 3y = 1$ veya $\sqrt{x} - y = 2$`, 'Lineer değil', 'Bilinmeyenin kuvveti $1$ değildir; grafik eğriye döner.'],
          ['Çarpım veya paydada bilinmeyen', String.raw`$xy + z = 4$ veya $\frac{1}{x} + y = 5$`, 'Lineer değil', 'İki bilinmeyen çarpılmış ya da bilinmeyen paydaya düşmüştür.'],
          ['Fonksiyon içinde bilinmeyen', String.raw`$\sin x + 2y = 0$ veya $e^x - y = 1$`, 'Lineer değil', 'Bilinmeyen doğrusal olmayan bir fonksiyonun içindedir.'],
        ],
        caption: 'Kısaca katsayının nasıl göründüğüne değil, **bilinmeyenin nerede durduğuna** bakın.',
      },
      {
        type: 'callout',
        kind: 'property',
        title: 'Çözüm Kümesi ve Parametrik Gösterim',
        body: [
          'Denklemi sağlayan $(s_1, s_2, \\dots, s_n)$ sıralı $n$-lisine bir **çözüm**, tüm çözümlerin kümesine **çözüm kümesi** denir.',
          'Tek bir denklemde $2$ veya daha fazla bilinmeyen varsa elimizde birden fazla değişkeni birbirine bağlayan **tek bir kural** vardır. Bu yüzden diğer bilinmeyenleri serbest bırakıp onlara $s, t \\in \\mathbb{R}$ gibi **parametreler** atar, kalan bilinmeyeni onların cinsinden yazarız; sonuç sonsuz sayıda çözüm üretir.',
        ],
      },
      {
        type: 'formula',
        latex: String.raw`x + 2y = 6 \;\xrightarrow{\;y = t\;}\; x = 6 - 2t \;\Longrightarrow\; \{(6 - 2t, t) \mid t \in \mathbb{R}\}`,
        caption: '$t = 0$ için $(6,0)$, $t = 1$ için $(4,1)$, $t = 3$ için $(0,3)$ bulunur — her seçim aynı doğrunun üzerindedir.',
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Hızlı Kontrol Listesi',
        body: [
          '- **Sabitlere aldanmayın:** $\\sqrt{5}y$, $\\pi z$ veya $\\sin(30^\\circ)$ lineerliği bozmaz; bozan şey $\\sqrt{y}$, $yz$ ya da $\\sin(y)$ gibi ifadelerdir.',
          '- **Parametre kümesi:** Parametrik çözüm yazarken mutlaka $t \\in \\mathbb{R}$ (veya $s, t \\in \\mathbb{R}$) notunu ekleyin.',
          '- **Kaç parametre gerekir?** Sıfır olmayan katsayılara sahip tek bir lineer denklemde $n$ bilinmeyen varsa $n - 1$ adet serbest parametre seçilir.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t1-ex-01',
        title: 'Lineer Denklemleri Ayırt Etme',
        problem: String.raw`Aşağıdaki denklemlerin lineer olup olmadığını belirleyiniz:
(a) $3x - \sqrt{5}y + \pi z = 4$
(b) $2x + xy - z = 1$
(c) $x_1 - 2x_2 = \sin(30^\circ)$`,
        steps: [
          'Lineer denklem tanımını ($a_1 x_1 + \\cdots + a_n x_n = b$) hatırla: tüm katsayılar sabit sayı olmalı ve her bilinmeyen tek başına $1$. kuvvetle görünmelidir.',
          '(a) $3, -\\sqrt{5}, \\pi$ ve $4$ birer reel sabittir; $x, y, z$ bilinmeyenleri 1. derecedendir. **Lineerdir.**',
          '(b) $xy$ terimi iki bilinmeyenin çarpımını içerir (toplam derece $2$), bu yüzden standart biçime yazılamaz. **Lineer değildir.**',
          '(c) $\\sin(30^\\circ) = \\frac{1}{2}$ içinde bilinmeyen olmayan bir sabittir; $x_1$ ve $x_2$ de 1. derecedendir. **Lineerdir.**',
        ],
        finalAnswer: '(a) ve (c) lineer, (b) lineer değildir.',
      },
    ],
    tryIt: [
      {
        id: 'ch2-t1-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$2x - y + 3z = 6$ lineer denkleminin çözüm kümesini $y = s$ ve $z = t$ ($s, t \in \mathbb{R}$) parametreleriyle yazınız.`,
        steps: [
          'Serbest parametreleri ($y = s$ ve $z = t$) doğrudan denklemde yerine koyarız: $2x - s + 3t = 6$.',
          'Parametre terimlerini karşıya atarak $2x$ terimini yalnız bırakırız: $2x = 6 + s - 3t$.',
          'İki tarafın her terimini $2$’ye böleriz: $x = \\frac{6}{2} + \\frac{1}{2}s - \\frac{3}{2}t = 3 + \\frac{1}{2}s - \\frac{3}{2}t$.',
          'Sonucu $(x, y, z)$ sıralı üçlüsü biçiminde yazar, $s, t \\in \\mathbb{R}$ koşulunu ekleriz.',
        ],
        answer: String.raw`$\left\{\left(3 + \frac{1}{2}s - \frac{3}{2}t,\; s,\; t\right) \;\middle|\; s, t \in \mathbb{R}\right\}$.`,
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
        text: 'Bir **lineer denklem sistemi**, aynı bilinmeyenleri içeren birden fazla denklemi **aynı anda** sağlayan ortak noktaları arar. $m$ denklem ve $n$ bilinmeyenli böyle bir sistemi matris çarpımı sayesinde derli toplu biçimde $A\\mathbf{x} = \\mathbf{b}$ olarak yazarız.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Sistemi A x = b Biçiminde Yazma',
        body: [
          'Katsayılar $A$ matrisine, bilinmeyenler $\\mathbf{x}$ sütununa, sağ taraftaki sabitler ise $\\mathbf{b}$ sütununa yerleştirilir:',
        ],
        latex: String.raw`\begin{cases} 2x - y = 3 \\ x + 4y = 5 \end{cases} \quad \Longleftrightarrow \quad \underbrace{\begin{bmatrix} 2 & -1 \\ 1 & 4 \end{bmatrix}}_{A}\underbrace{\begin{bmatrix} x \\ y \end{bmatrix}}_{\mathbf{x}} = \underbrace{\begin{bmatrix} 3 \\ 5 \end{bmatrix}}_{\mathbf{b}}`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Üç Olası Çözüm Durumu',
        body: [
          'Herhangi bir lineer denklem sistemi yalnızca şu üç durumdan **tam olarak birine** sahiptir — hiçbir zaman “tam 2 çözümü” olamaz (çünkü iki düz doğru veya düzlem iki farklı noktayı paylaşıyorsa, onları birleştiren tüm doğruyu da paylaşmak zorundadır):',
          '1. **Tek çözüm (Tutarlı):** $\\mathbb{R}^2$’de iki doğru tek bir noktada kesişir.',
          '2. **Sonsuz sayıda çözüm (Tutarlı):** $\\mathbb{R}^2$’de iki doğru üst üste çakışır.',
          '3. **Çözüm yok (Tutarsız):** $\\mathbb{R}^2$’de iki doğru paralel ve ayrıktır; hiç kesişmezler.',
        ],
      },
      {
        type: 'table',
        headers: ['İki Doğru: $a_1x+b_1y=c_1$, $a_2x+b_2y=c_2$', 'Katsayı Oran Koşulu', 'Çözüm Sayısı'],
        rows: [
          ['Kesişen doğrular', '$\\frac{a_1}{a_2} \\ne \\frac{b_1}{b_2}$', 'Tek çözüm'],
          ['Çakışık doğrular', '$\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}$', 'Sonsuz çözüm'],
          ['Paralel doğrular', '$\\frac{a_1}{a_2} = \\frac{b_1}{b_2} \\ne \\frac{c_1}{c_2}$', 'Çözüm yok'],
        ],
        caption: 'Paydaların sıfır olmadığı durum için hızlı geometrik kontrol tablosu.',
      },
      {
        type: 'heading',
        text: 'Üç Boyutta (ℝ³) Görsel Anlam',
      },
      {
        type: 'list',
        items: [
          '**Tek çözüm:** Üç düzlem tek bir köşe noktasında buluşur (odanın iki duvarı ile tabanının kesiştiği köşe gibi).',
          '**Sonsuz çözüm:** Üç düzlem ortak bir doğru boyunca kesişir (bir kitabın sırtından açılan sayfalar gibi) ya da aynı düzlem olarak çakışır.',
          '**Çözüm yok:** Düzlemlerden en az ikisi paralel ve ayrıktır **veya** üç düzlem ikişer ikişer kesişip boş bir üçgen prizma oluşturur (üçünün birden dokunduğu tek bir nokta yoktur).',
        ],
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Oran Tablosunu Kullanırken Dikkat',
        body: [
          'Katsayılardan herhangi biri $0$ ise $\\frac{a_1}{a_2}$ şeklinde bölme yapmayın (sıfıra bölme hatası oluşur). Böyle durumlarda doğrudan denklemleri yok etme yöntemiyle inceleyin. Ayrıca **tutarlı** = en az bir çözüm var, **tutarsız** = hiç çözüm yok demektir.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t2-ex-01',
        title: 'Parametreye Göre Sistemin Çözüm Sayısı',
        problem: String.raw`$$\begin{cases} 2x + ky = 4 \\ 4x + 6y = m \end{cases}$$ sisteminin (a) tek çözümlü, (b) sonsuz çözümlü, (c) çözümsüz olması için $k$ ve $m$ koşullarını bulunuz.`,
        steps: [
          'İki doğru için katsayı oran testini kullanırız ($a_2 = 4 \\ne 0$, $b_2 = 6 \\ne 0$). Önce $x$ katsayılarının oranını buluruz: $\\frac{a_1}{a_2} = \\frac{2}{4} = \\frac{1}{2}$.',
          '(a) Tek çözüm (kesişen doğrular) için $\\frac{a_1}{a_2} \\ne \\frac{b_1}{b_2}$ olmalıdır: $\\frac{k}{6} \\ne \\frac{1}{2} \\Rightarrow k \\ne 3$ ($m$ eğimi etkilemediğinden herhangi bir reel sayı olabilir).',
          '(b) Sonsuz çözüm (çakışık doğrular) için üç oran da eşit olmalıdır: $\\frac{k}{6} = \\frac{1}{2} \\Rightarrow k = 3$ ve $\\frac{4}{m} = \\frac{1}{2} \\Rightarrow m = 8$ (burada $m \\ne 0$ olmalıdır).',
          '(c) Çözümsüzlük (paralel ayrık doğrular) için eğimler eşit ama sabitler farklı olmalıdır: $k = 3$ ve $m \\ne 8$.',
        ],
        finalAnswer: '(a) $k \\ne 3$; (b) $k=3, m=8$; (c) $k=3, m \\ne 8$.',
      },
    ],
    tryIt: [
      {
        id: 'ch2-t2-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$$\begin{cases} 3x - y = 5 \\ -6x + 2y = -10 \end{cases}$$ sisteminin geometrik yorumunu ve çözüm kümesini yazınız.`,
        steps: [
          'İki denklemi doğrudan karşılaştırırız (veya oranlara bakarız: $\\frac{3}{-6} = \\frac{-1}{2} = \\frac{5}{-10} = -\\frac{1}{2}$). 1. denklemi $-2$ ile çarpmak birebir $-6x + 2y = -10$ verir.',
          'İki denklem aynı doğruyu temsil ettiğinden doğrular **çakışıktır**; sistem tutarlıdır ve sonsuz sayıda çözüme sahiptir.',
          '1. denklemden $y$’yi çekeriz: $y = 3x - 5$. $x = t \\in \\mathbb{R}$ serbest parametresi ile tüm noktalar $(t, 3t - 5)$ biçiminde yazılır.',
        ],
        answer: 'Çakışık doğrular; sonsuz çözüm $\\{(t, 3t-5) \\mid t \\in \\mathbb{R}\\}$.',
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
        text: 'Bir denklem sistemini çözerken her adımda $x, y, z$ harflerini ve eşittir işaretini tekrar tekrar yazmak hem zaman kaybettirir hem de işlem hatasını artırır. Katsayılar matrisi $A$ ile sağ taraf sütunu $\\mathbf{b}$’yi dikey bir çizgiyle yan yana koyarak **ilaveli (genişletilmiş) matris** $[A \\mid \\mathbf{b}]$ elde ederiz; dikey çizgi adeta “$=$” işaretinin yerini tutar.',
      },
      {
        type: 'formula',
        latex: String.raw`\begin{cases} x - 3y = 4 \\ 2x + y = -1 \end{cases} \quad \Longleftrightarrow \quad \left[\begin{array}{cc|c} 1 & -3 & 4 \\ 2 & 1 & -1 \end{array}\right]`,
        caption: 'Her sütun bir değişkene ($x$, $y$), çizginin sağı ise sabit terimlere aittir.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Üç Elementer Satır İşlemi (Neden Çözümü Bozmaz?)',
        body: [
          '1. **İki satırın yerini değiştirmek ($R_i \\leftrightarrow R_j$):** İki denklemi alt alta farklı sırayla yazmak ortak çözümlerini değiştirmez.',
          '2. **Bir satırı sıfırdan farklı bir $k$ sabitiyle çarpmak ($kR_i \\to R_i$, $k \\ne 0$):** Eşitliğin iki tarafını sıfır olmayan bir sayıyla çarpmak geri alınabilir ($\\frac{1}{k}$ ile). **$k = 0$ yasaktır**, çünkü denklemi silip sahte çözümler doğurur.',
          '3. **Bir satırın $k$ katını başka bir satıra eklemek ($kR_i + R_j \\to R_j$):** İki doğru eşitliğin birleşimi yine doğrudur ve $-kR_i$ ekleyerek eski hâle dönülebilir.',
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Satırca Denklik',
        body: [
          '$B$ matrisi, $A$’ya sonlu sayıda elementer satır işlemi uygulanarak elde edilebiliyorsa $A$ ve $B$ **satırca denktir** ($A \\sim B$). $[A \\mid \\mathbf{b}] \\sim [C \\mid \\mathbf{d}]$ ise bu iki ilaveli matrise karşılık gelen sistemler **aynı çözüm kümesine** sahiptir. Özel olarak $A \\sim C$ ise $A\\mathbf{x}=\\mathbf{0}$ ve $C\\mathbf{x}=\\mathbf{0}$ homojen sistemleri denktir.',
        ],
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Pivot, REF ve RREF',
        body: [
          'Sıfır olmayan bir satıra soldan baktığınızda gördüğünüz **ilk sıfır olmayan elemana pivot** denir (merdiven basamağının köşesi gibi düşünün). İlk **üç** koşulu sağlayan matris **satırca eşolon formda (REF)**, **dördünün tamamını** sağlayan matris ise **satırca indirgenmiş eşolon formda (RREF)** olur:',
        ],
        latex: String.raw`\begin{aligned}
1.\ & \text{Tamamı sıfır olan satırlar varsa matrisin en altında bulunur.} \\
2.\ & \text{Sıfır olmayan her satırın ilk sıfır olmayan elemanı (pivot) } 1\text{'dir.} \\
3.\ & \text{Alttaki satırın ilk } 1\text{'i, üstteki satırın ilk } 1\text{'inin kesin olarak sağındadır.} \\
4.\ & \text{İlk } 1\text{ içeren her sütunda, ilk } 1\text{ dışındaki tüm elemanlar } 0\text{'dır.}
\end{aligned}`,
      },
      {
        type: 'heading',
        text: 'REF mi, RREF mi? Hızlı Karşılaştırma',
      },
      {
        type: 'table',
        headers: ['Örnek Matris', 'Durum', 'Gerekçe'],
        rows: [
          [String.raw`$\begin{bmatrix} 1 & 2 & 0 \\ 0 & 1 & 4 \end{bmatrix}$`, '**REF** (RREF değil)', 'İlk 3 kural tam; ancak 2. pivot sütununda $1$’in üstünde $2$ duruyor.'],
          [String.raw`$\begin{bmatrix} 1 & 0 & -8 \\ 0 & 1 & 4 \end{bmatrix}$`, '**RREF** (ve REF)', '4 kuralın tamamı sağlanıyor; pivot sütunlarının altı ve üstü sıfır.'],
          [String.raw`$\begin{bmatrix} 0 & 0 & 0 \\ 1 & 0 & 2 \end{bmatrix}$`, 'İkisi de değil', 'Tamamı sıfır olan satır en altta değil (1. kural ihlali).'],
          [String.raw`$\begin{bmatrix} 1 & 0 & 3 \\ 0 & 2 & 4 \end{bmatrix}$`, 'İkisi de değil', '2. satırın ilk sıfır olmayan elemanı $2$, $1$ değil (2. kural ihlali).'],
        ],
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Yaygın Hata: Sütun İşlemi Yasaktır',
        body: [
          'Denklem sistemi çözerken **yalnızca satır işlemi** yapabilirsiniz. Sütunların yerini değiştirmek ya da bir sütunu diğerine eklemek $x, y, z$ değişkenlerinin yerini ve anlamını karıştırır.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t3-ex-01',
        title: 'İlaveli Matrisi RREF Biçimine İndirgeme',
        problem: String.raw`$$M = \begin{bmatrix} 1 & 2 & 5 \\ 2 & 5 & 12 \end{bmatrix}$$ matrisini elementer satır işlemleriyle RREF biçimine getiriniz.`,
        steps: [
          String.raw`1. satır 1. sütundaki pivot zaten $1$’dir. Altındaki $2$’yi sıfırlamak için $-2R_1 + R_2 \to R_2$ uygularız; 2. satır $(2 - 2(1),\; 5 - 2(2),\; 12 - 2(5)) = (0, 1, 2)$ olur: $\begin{bmatrix} 1 & 2 & 5 \\ 0 & 1 & 2 \end{bmatrix}$. (Bu hâli **REF** biçimindedir.)`,
          String.raw`RREF için 2. pivotun üstündeki $2$’yi de sıfırlamak üzere $-2R_2 + R_1 \to R_1$ uygularız; 1. satır $(1 - 2(0),\; 2 - 2(1),\; 5 - 2(2)) = (1, 0, 1)$ olur: $\begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 2 \end{bmatrix}$.`,
          '4 RREF koşulunu da kontrol edelim: her iki pivot sütununda $1$ dışındaki tüm elemanlar $0$’dır; işlem tamamdır.',
        ],
        finalAnswer: String.raw`RREF$(M) = \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 2 \end{bmatrix}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch2-t3-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$$P = \begin{bmatrix} 1 & 3 & 0 \\ 0 & 1 & 2 \\ 0 & 0 & 0 \end{bmatrix}$$ matrisi REF midir, RREF midir? Nedenini açıklayınız.`,
        steps: [
          'REF/RREF için 4 kuralı sırayla test ederiz.',
          '1. koşul (sıfır satırları en altta): 3. satır tamamen sıfır ve en altta (sağlanıyor).',
          '2. koşul (ilk sıfır olmayan elemanlar $1$): 1. satır $1$ ile, 2. satır $1$ ile başlıyor (sağlanıyor).',
          '3. koşul (merdiven sağa kayışı): 2. satırın ilk $1$’i (2. sütun), 1. satırın ilk $1$’inin (1. sütun) sağında (sağlanıyor). Dolayısıyla $P$ **REF biçimindedir**.',
          '4. koşul (pivot sütunlarında başka sıfır dışı eleman yok): 2. sütunda pivotun üstünde $3 \\ne 0$ bulunduğundan **RREF değildir**.',
        ],
        answer: '**REF’tir, RREF değildir** (2. sütundaki $3$ sıfırlanmalıdır).',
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
        text: 'İki yöntem de **aynı başlangıç yolunu** izler: $[A \\mid \\mathbf{b}]$ matrisini kur, soldan sağa doğru pivotları $1$ yap ve her pivotun **altını sıfırlayarak** aşağıya in (merdiven görünümü). Tek fark, aşağıya ulaştıktan sonra durup geriye yerine koyma mı yapacağın yoksa yukarıya doğru da devam mı edeceğindir.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Gauss Yok Etme Yöntemi',
        body: [
          '1. Sistemin ilaveli matrisini $[A \\mid \\mathbf{b}]$ yaz.',
          '2. Elementer satır işlemleriyle matrisi **satırca eşolon forma (REF)** indirge (yalnızca pivotların altını sıfırla).',
          '3. Karşılık gelen üst üçgen sistemi yazıp alttan yukarıya **geriye yerine koyma** yaparak bilinmeyenleri bul.',
        ],
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Gauss-Jordan İndirgeme Yöntemi',
        body: [
          '1. Sistemin ilaveli matrisini $[A \\mid \\mathbf{b}]$ yaz.',
          '2. Matrisi **satırca indirgenmiş eşolon forma (RREF)** kadar indirge (pivotların hem altını hem üstünü sıfırla).',
          '3. Çözümü geriye yerine koymaya gerek kalmadan doğrudan matristen oku.',
        ],
      },
      {
        type: 'table',
        headers: ['Özellik', 'Gauss Yok Etme', 'Gauss-Jordan Yöntemi'],
        rows: [
          ['Hedef form', 'REF (basamaklı üst üçgen)', 'RREF (en sade form)'],
          ['Aşama', 'İleri yok etme + geriye yerine koyma', 'İleri yok etme + geri (yukarı) yok etme'],
          ['Çözüm okuma', 'Alttaki satırdan başlayıp yerine yazarak', 'Doğrudan sağ sütundan'],
          ['Ne zaman tercih edilir?', 'Tek bir sistemi elde hızlıca çözerken', 'Ters matris bulurken ve çok parametreli sistemlerde'],
        ],
      },
      {
        type: 'heading',
        text: 'Son Matrisi Okuma Rehberi',
      },
      {
        type: 'list',
        items: [
          '**Çelişki satırı (çözüm yok):** $[0\\;0\\;\\cdots\\;0 \\mid c]$ ($c \\ne 0$) şeklinde bir satır çıkarsa bu $0 = c$ demektir; sistem **tutarsızdır**, hemen durup çözüm kümesine $\\varnothing$ yazın.',
          '**Her değişkende pivot var (tek çözüm):** Çelişki satırı yoksa ve sol taraftaki her sütunda bir pivot varsa sistemin tek bir çözümü vardır.',
          String.raw`**Pivot olmayan sütun (serbest değişken):** Örnek olarak $\left[\begin{array}{ccc|c} 1 & 0 & 2 & 5 \\ 0 & 1 & -1 & 3 \end{array}\right]$ matrisinde 3. sütunda pivot yoktur. $z = t \in \mathbb{R}$ seçip $x = 5 - 2t$ ve $y = 3 + t$ şeklinde sonsuz çözümü yazarız.`,
        ],
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Kesirlerden Kaçınma İpucu',
        body: [
          'Bir sütunun tepesinde $3$ veya $7$ gibi bir sayı varken hemen o satırı bölerseniz daha ilk adımda kesirlerle uğraşırsınız. Altta $1$ veya $-1$ ile başlayan bir satır varsa **önce satır takası ($R_i \\leftrightarrow R_j$) yapıp onu üste alın**; işlem hatası riskiniz yarı yarıya düşer.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t4-ex-01',
        title: '3×3 Sistemin Gauss Yok Etme ile Çözümü',
        problem: String.raw`$$\begin{cases} x + y + z = 6 \\ 2x - y + z = 3 \\ x + 2y - z = 2 \end{cases}$$ sistemini Gauss yok etme yöntemiyle çözünüz.`,
        steps: [
          String.raw`Sütunları $x, y, z$ sırasıyla hizalayarak ilaveli matrisi yazarız: $\left[\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 2 & -1 & 1 & 3 \\ 1 & 2 & -1 & 2 \end{array}\right]$.`,
          String.raw`$(1,1)$ pivotu zaten $1$’dir; altını sıfırlamak için $-2R_1 + R_2 \to R_2$ ($(2-2,\; -1-2,\; 1-2 \mid 3-12) = (0,-3,-1 \mid -9)$) ve $-R_1 + R_3 \to R_3$ ($(1-1,\; 2-1,\; -1-1 \mid 2-6) = (0,1,-2 \mid -4)$) uygularız: $\left[\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 0 & -3 & -1 & -9 \\ 0 & 1 & -2 & -4 \end{array}\right]$.`,
          String.raw`3. satırda 2. sütun temiz bir $1$ ile başladığı için kesirlerden kaçınmak adına $R_2 \leftrightarrow R_3$ takası yaparız: $\left[\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 0 & 1 & -2 & -4 \\ 0 & -3 & -1 & -9 \end{array}\right]$.`,
          String.raw`Yeni pivotun altındaki $-3$’ü sıfırlamak için $3R_2 + R_3 \to R_3$ uygularız; 3. satır $(0,\; -3+3(1),\; -1+3(-2) \mid -9+3(-4)) = (0, 0, -7 \mid -21)$ olur: $\left[\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 0 & 1 & -2 & -4 \\ 0 & 0 & -7 & -21 \end{array}\right]$.`,
          'Son pivotu $1$ yapmak için $-\\frac{1}{7}R_3 \\to R_3$ uygularız: $\\frac{-21}{-7} = 3$, yani $z = 3$.',
          'Geriye yerine koyma (alttan yukarı): 2. satırdan $y - 2(3) = -4 \\Rightarrow y = -4 + 6 = 2$; 1. satırdan $x + 2 + 3 = 6 \\Rightarrow x = 6 - 5 = 1$.',
        ],
        finalAnswer: '$(x, y, z) = (1, 2, 3)$.',
      },
    ],
    tryIt: [
      {
        id: 'ch2-t4-try-01',
        difficulty: 'Orta',
        prompt: String.raw`$$\begin{cases} x - 2y + z = 2 \\ 2x - 3y + 3z = 7 \\ 3x - 5y + 4z = 10 \end{cases}$$ sisteminin çözüm durumunu belirleyiniz.`,
        steps: [
          String.raw`İlaveli matriste $(1,1)$ pivotu zaten $1$’dir. 1. sütunun altını sıfırlamak için $-2R_1 + R_2 \to R_2$ ($(0,\; -3+4,\; 3-2 \mid 7-4) = (0,1,1 \mid 3)$) ve $-3R_1 + R_3 \to R_3$ ($(0,\; -5+6,\; 4-3 \mid 10-6) = (0,1,1 \mid 4)$) uygularız: $\left[\begin{array}{ccc|c} 1 & -2 & 1 & 2 \\ 0 & 1 & 1 & 3 \\ 0 & 1 & 1 & 4 \end{array}\right]$.`,
          '2. ve 3. satırların sol tarafları aynı $(0, 1, 1)$ fakat sağ sabitleri farklı ($3$ ve $4$). $-R_2 + R_3 \\to R_3$ uygularız: 3. satır $(0,\\; 1-1,\\; 1-1 \\mid 4-3) = (0, 0, 0 \\mid 1)$ olur.',
          'Bu satır $0x + 0y + 0z = 1$ yani $0 = 1$ çelişkisi üretir; dolayısıyla sistem tutarsızdır.',
        ],
        answer: 'Sistem **tutarsızdır**; çözüm kümesi boş kümedir ($\\varnothing$).',
      },
    ],
  },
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
        text: 'Sağ taraftaki tüm sabit sayıları $0$ yaptığımızda her doğrunun ya da her düzlemin **orijinden** $(0, 0, \\dots, 0)$ geçtiğini görürüz. Böyle sistemler özel bir adı ve çok rahat bir garantiyi hak eder.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Homojen Lineer Sistem',
        body: [
          'Tüm sağ taraf sabitleri sıfır olan $A\\mathbf{x} = \\mathbf{0}$ biçimindeki sisteme **homojen lineer sistem** denir. $\\mathbf{x} = \\mathbf{0}$ koyduğumuzda her denklem otomatik olarak $0 = 0$ verir; buna **aşikar (trivial) çözüm** denir. Sıfırdan farklı en az bir bileşeni olan çözüme ise **aşikar olmayan (nontrivial) çözüm** denir.',
          'Orijin her zaman bir çözüm olduğundan **homojen sistemler asla tutarsız olmaz**.',
        ],
      },
      {
        type: 'paragraph',
        text: '**Pratik kısayol:** $[A \\mid \\mathbf{0}]$ ilaveli matrisinin sağ sütunu tamamen sıfırdır ve hiçbir satır işlemi sıfırları sıfır dışı bir sayıya çeviremez. Dolayısıyla işlem boyunca sağ sütunu takip etmek yerine yalnızca $A$ katsayılar matrisini indirgemeniz yeterlidir.',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Aşikar Olmayan Çözüm Garantisi (n > m)',
        body: [
          '$m$ denklemli ve $n$ bilinmeyenli bir homojen sistemde **bilinmeyen sayısı denklem sayısından fazla ise** ($n > m$), sistemin mutlaka sonsuz sayıda (aşikar olmayan) çözümü vardır.',
          '**Neden?** Matriste en fazla $m$ satır bulunduğundan en fazla $m$ tane pivot olabilir. $n > m$ olduğu için en az $n - m \\ge 1$ sütunda pivot bulunamayacaktır; bu sütunlar otomatik olarak **serbest değişken** üretir ve sonsuz çözüm doğurur.',
        ],
      },
      {
        type: 'formula',
        latex: String.raw`2x - y = 0 \quad (m=1,\; n=2) \;\Longrightarrow\; y = 2x \;\Longrightarrow\; \mathbf{x} = t(1, 2), \; t \in \mathbb{R}`,
        caption: '$t = 0$ aşikar çözümü $(0,0)$, $t = 1$ ise $(1,2)$ aşikar olmayan çözümü verir — çözüm kümesi orijinden geçen tam bir doğrudur.',
      },
      {
        type: 'list',
        items: [
          '**Yalnızca aşikar çözüm:** Çözüm kümesi sadece orijin noktasıdır ($\\{\\mathbf{0}\\}$).',
          '**1 serbest değişken:** Orijinden geçen bir doğru.',
          '**2 serbest değişken:** Orijinden geçen bir düzlem.',
        ],
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Sık Yapılan Hata: Teoremin Tersini Sanmak',
        body: [
          '$n > m$ koşulu sonsuz çözümü **garanti eder**, ama tersi doğru değildir! Denklem sayısı bilinmeyene eşit ya da fazla olsa bile ($n \\le m$) denklemler birbirinin katıysa yine sonsuz çözüm çıkabilir. Örneğin $x + y = 0$ ve $2x + 2y = 0$ sisteminde $n = m = 2$ olmasına rağmen $\\mathbf{x} = t(-1, 1)$ sonsuz çözümü vardır.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t5-ex-01',
        title: 'Sonsuz Çözümlü Homojen Sistem',
        problem: String.raw`$$\begin{cases} x_1 + 2x_2 - x_3 = 0 \\ 2x_1 + 3x_2 + x_3 = 0 \end{cases}$$ homojen sisteminin genel çözümünü bulunuz.`,
        steps: [
          String.raw`Bilinmeyen sayısı ($n = 3$) denklem sayısından ($m = 2$) fazla olduğundan teorem gereği aşikar olmayan sonsuz çözüm garantidir. $[A \mid \mathbf{0}]$ ilaveli matrisini kurarız.`,
          String.raw`$(1,1)$ pivotunun altını sıfırlamak için $-2R_1 + R_2 \to R_2$ uygularız; 2. satır $(2-2,\; 3-4,\; 1-(-2) \mid 0) = (0, -1, 3 \mid 0)$ olur: $\left[\begin{array}{ccc|c} 1 & 2 & -1 & 0 \\ 0 & -1 & 3 & 0 \end{array}\right]$.`,
          String.raw`2. pivotu $+1$ yapmak için $-R_2 \to R_2$ uygularız: $\left[\begin{array}{ccc|c} 1 & 2 & -1 & 0 \\ 0 & 1 & -3 & 0 \end{array}\right]$. Ardından üstündeki $2$’yi sıfırlamak için $-2R_2 + R_1 \to R_1$ ($(1,\; 2-2,\; -1-2(-3) \mid 0) = (1, 0, 5 \mid 0)$) uygularız: $\left[\begin{array}{ccc|c} 1 & 0 & 5 & 0 \\ 0 & 1 & -3 & 0 \end{array}\right]$.`,
          '3. sütunda pivot olmadığından $x_3 = t \\in \\mathbb{R}$ serbest değişken seçeriz. Satırlardan: $x_1 + 5t = 0 \\Rightarrow x_1 = -5t$ ve $x_2 - 3t = 0 \\Rightarrow x_2 = 3t$.',
        ],
        finalAnswer: String.raw`$\mathbf{x} = t(-5, 3, 1)$, $t \in \mathbb{R}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch2-t5-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$$\begin{cases} 3x - y = 0 \\ 2x + 5y = 0 \end{cases}$$ homojen sisteminin yalnızca aşikar çözüme mi yoksa sonsuz çözüme mi sahip olduğunu belirleyiniz.`,
        steps: [
          'Burada $m = n = 2$ olduğundan $n > m$ garantisi işlemez; iki denklemin birbirinin katı olup olmadığını kontrol etmeliyiz.',
          '$ad - bc = 3(5) - (-1)(2) = 15 + 2 = 17 \\ne 0$ çıktığından katsayılar matrisi terslenebilirdir (doğruların eğimleri farklıdır).',
          'Orijinden geçen paralel olmayan iki doğru yalnızca orijinde kesiştiğinden sistemin yalnızca aşikar çözümü vardır.',
        ],
        answer: 'Yalnızca aşikar çözüm: $(x, y) = (0, 0)$.',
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
        text: 'Bu bölümün kilit fikri tek cümlelik bir keşiftir: **her elementer satır işlemi, aslında matrisi soldan özel bir matrisle çarpmak demektir.** Bunu gördüğünüz anda $[A \\mid I_n] \\to [I_n \\mid A^{-1}]$ yönteminin neden mucize gibi çalıştığı tamamen berraklaşır.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Elementer Matris',
        body: [
          '$I_n$ birim matrisine **yalnızca tek bir** elementer satır işlemi uygulanarak elde edilen matrise **elementer matris** denir.',
        ],
      },
      {
        type: 'formula',
        latex: String.raw`E = \begin{bmatrix} 1 & 0 \\ 3 & 1 \end{bmatrix}, \; A = \begin{bmatrix} 2 & 1 \\ -1 & 4 \end{bmatrix} \;\Longrightarrow\; EA = \begin{bmatrix} 2 & 1 \\ 3(2)-1 & 3(1)+4 \end{bmatrix} = \begin{bmatrix} 2 & 1 \\ 5 & 7 \end{bmatrix}`,
        caption: String.raw`$E$, $I_2$ matrisine $R_2 + 3R_1 \to R_2$ uygulanarak elde edildi. $EA$ çarpımı da $A$’ya birebir aynı satır işlemini uyguladı!`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Elementer Matrislerin Temel Özelliği ve Tersleri',
        body: [
          'Bir $A$ matrisini **soldan** bir $E$ elementer matrisiyle çarpmak ($EA$), $E$’yi oluşturan satır işlemini doğrudan $A$’ya uygulamakla aynıdır. Her elementer matris terslenebilirdir ve tersi işlemi geri alan aynı türden elementer matristir:',
          '- Takas ($R_i \\leftrightarrow R_j$) $\\longleftrightarrow$ aynı takası tekrar yap ($E^{-1} = E$).',
          '- Ölçekleme ($kR_i \\to R_i$, $k \\ne 0$) $\\longleftrightarrow$ tersiyle çarp ($\\frac{1}{k}R_i \\to R_i$).',
          '- Kat ekleme ($kR_i + R_j \\to R_j$) $\\longleftrightarrow$ ters işaretle ekle ($-kR_i + R_j \\to R_j$).',
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'A⁻¹ Matrisinin Varlığı İçin Eşdeğer Koşullar',
        body: [
          '$A$, $n \\times n$ bir kare matris olmak üzere aşağıdaki ifadeler birbirine denktir (biri doğruysa hepsi doğrudur):',
          '1. $A$ terslenebilirdir (regülerdir).',
          '2. $A$ matrisi satırca $I_n$ birim matrisine denktir ($\\text{RREF}(A) = I_n$).',
          '3. $A$ matrisi elementer matrislerin çarpımı olarak yazılabilir.',
          '4. $A\\mathbf{x} = \\mathbf{0}$ homojen sisteminin yalnızca aşikar çözümü vardır.',
        ],
      },
      {
        type: 'heading',
        text: '[A | Iₙ] → [Iₙ | A⁻¹] Yöntemi Neden Çalışır?',
      },
      {
        type: 'paragraph',
        text: '$A$ matrisini $I_n$’e dönüştürmek için sırasıyla $E_1, E_2, \\dots, E_k$ satır işlemlerini uyguladığımızı varsayalım. Bu $(E_k \\cdots E_2 E_1) A = I_n$ demektir; yani parantez içindeki matris çarpımı tam olarak $A^{-1}$’dir! Aynı işlemleri çizginin sağındaki $I_n$ üzerine de uyguladığımızda otomatik olarak $(E_k \\cdots E_2 E_1) I_n = A^{-1}$ hesaplanmış olur.',
      },
      {
        type: 'callout',
        kind: 'property',
        title: 'Gauss-Jordan Yöntemi ile Ters Matris Bulma',
        body: [
          '1. $[A \\mid I_n]$ blok matrisini oluştur.',
          '2. Elementer satır işlemleriyle sol bloğu $I_n$ biçimine indirge; bu sırada sağ blok doğrudan $A^{-1}$ olur: $[A \\mid I_n] \\sim [I_n \\mid A^{-1}]$.',
          '3. **Uyarı:** Sol blokta bir sıfır satırı çıkarsa sol taraf asla $I_n$ olamaz; bu durumda $A$ singülerdir (tersi yoktur). Ayrıca $E$ her zaman **soldan** çarpılmalıdır ($EA$); sağdan çarpma ($AE$) sütun işlemi yapar.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t6-ex-01',
        title: 'Gauss-Jordan ile 3×3 Ters Matris',
        problem: String.raw`$$A = \begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{bmatrix}$$ matrisinin tersini $[A \mid I_3]$ yöntemiyle bulunuz.`,
        steps: [
          String.raw`$[A \mid I_3]$ blok matrisini kurarız. Sol blok zaten köşegeni $1$ olan bir üst üçgen matris olduğundan yalnızca pivotların **üstünü** sıfırlamamız yeterlidir: $\left[\begin{array}{ccc|ccc} 1 & 1 & 0 & 1 & 0 & 0 \\ 0 & 1 & 1 & 0 & 1 & 0 \\ 0 & 0 & 1 & 0 & 0 & 1 \end{array}\right]$.`,
          String.raw`$(2,3)$ konumunu sıfırlamak için $-R_3 + R_2 \to R_2$ uygularız; sol 2. satır $(0, 1, 1-1) = (0, 1, 0)$, sağ 2. satır $(0-0,\; 1-0,\; 0-1) = (0, 1, -1)$ olur: $\left[\begin{array}{ccc|ccc} 1 & 1 & 0 & 1 & 0 & 0 \\ 0 & 1 & 0 & 0 & 1 & -1 \\ 0 & 0 & 1 & 0 & 0 & 1 \end{array}\right]$.`,
          String.raw`$(1,2)$ konumunu sıfırlamak için $-R_2 + R_1 \to R_1$ uygularız; sol 1. satır $(1, 1-1, 0) = (1, 0, 0)$, sağ 1. satır $(1-0,\; 0-1,\; 0-(-1)) = (1, -1, 1)$ olur: $\left[\begin{array}{ccc|ccc} 1 & 0 & 0 & 1 & -1 & 1 \\ 0 & 1 & 0 & 0 & 1 & -1 \\ 0 & 0 & 1 & 0 & 0 & 1 \end{array}\right]$.`,
          'Sol blok $I_3$’e dönüştüğüne göre sağ blok doğrudan $A^{-1}$ matrisidir.',
        ],
        finalAnswer: String.raw`$A^{-1} = \begin{bmatrix} 1 & -1 & 1 \\ 0 & 1 & -1 \\ 0 & 0 & 1 \end{bmatrix}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch2-t6-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$$E = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ -4 & 0 & 1 \end{bmatrix}$$ elementer matrisinin $A$ üzerindeki etkisini ve $E^{-1}$ ters matrisini yazınız.`,
        steps: [
          '$E$ matrisini $I_3$ ile karşılaştırırız: 1. ve 2. satırlar aynı, 3. satırda ise 1. sütunda $-4$ var; yani $E$, $I_3$ matrisine $-4R_1 + R_3 \\to R_3$ işlemi uygulanarak elde edilmiştir.',
          'Elementer matris özelliğine göre $EA$ çarpımı da $A$ üzerinde birebir aynı işlemi yapar (1. satırın $-4$ katını 3. satıra ekler).',
          String.raw`Bu işlemi geri alan ters işlem $4R_1 + R_3 \to R_3$ olduğundan $I_3$’e aynı işlemi uygulayıp $E^{-1}$’i buluruz (kısaca $-4$’ü $+4$ yaparız): $E^{-1} = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 4 & 0 & 1 \end{bmatrix}$.`,
        ],
        answer: String.raw`1. satırın $-4$ katını 3. satıra ekler; $E^{-1} = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 4 & 0 & 1 \end{bmatrix}$.`,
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
        text: 'Normal sayılarda $5x = 15$ denklemini çözmek için iki tarafı $5^{-1}$ ile çarparız ve $x = 5^{-1} \\cdot 15 = 3$ buluruz. Katsayılar matrisi $A$ kare ve terslenebilir olduğunda $A\\mathbf{x} = \\mathbf{b}$ sisteminde de birebir aynı hareketi yaparız.',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Tek Çözüm Formülü',
        body: [
          '$A$, $n \\times n$ terslenebilir bir kare matris ise her $\\mathbf{b} \\in \\mathbb{R}^n$ için $A\\mathbf{x} = \\mathbf{b}$ sisteminin **tek bir çözümü** vardır. Eşitliğin iki tarafını **soldan** $A^{-1}$ ile çarptığımızda $A^{-1}(A\\mathbf{x}) = I_n \\mathbf{x} = \\mathbf{x}$ elde edilir:',
          'Dikkat: Sıra önemlidir; $\\mathbf{b}A^{-1}$ yazılmaz (boyutlar bile uymaz).',
        ],
        latex: String.raw`A\mathbf{x} = \mathbf{b} \implies \mathbf{x} = A^{-1}\mathbf{b}`,
      },
      {
        type: 'formula',
        latex: String.raw`A = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix} \Rightarrow A^{-1} = \begin{bmatrix} 1 & -1 \\ -1 & 2 \end{bmatrix} \quad\Longrightarrow\quad \mathbf{b}_1 = \begin{bmatrix} 5 \\ 3 \end{bmatrix} \Rightarrow \mathbf{x}_1 = \begin{bmatrix} 2 \\ 1 \end{bmatrix}, \quad \mathbf{b}_2 = \begin{bmatrix} 1 \\ 0 \end{bmatrix} \Rightarrow \mathbf{x}_2 = \begin{bmatrix} 1 \\ -1 \end{bmatrix}`,
        caption: '$A^{-1}$ yalnızca **bir kez** hesaplandı; sonra iki farklı sağ taraf vektörü için tek satır çarpımla çözüm bulundu.',
      },
      {
        type: 'table',
        headers: ['Senaryo', 'En Pratik Yöntem', 'Neden?'],
        rows: [
          ['Tek bir $\\mathbf{b}$ için tek çözüm', 'Gauss yok etme', '$A^{-1}$ bulmak, sistemi bir kez çözmekten daha çok işlem ister.'],
          ['Aynı $A$, çok sayıda $\\mathbf{b}_1, \\mathbf{b}_2, \\dots$', '$A^{-1}$ (veya $LU$)', '$A^{-1}$ bir kez bulunur, her yeni $\\mathbf{b}$ sadece bir matris çarpımıdır.'],
          ['Kare olmayan ($m \\ne n$) veya singüler $A$', 'Gauss / Gauss-Jordan', '$A^{-1}$ var olmadığından bu formül kullanılamaz.'],
        ],
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Yöntem Ne Zaman Başarısız Olur?',
        body: [
          '$A$ matrisi kare değilse veya singülerse ($ad - bc = 0$ ya da ters alırken sıfır satırı çıkarsa) $A^{-1}$ yoktur. **Önemli tuzak:** $A$’nın singüler olması “çözüm yok” demek **değildir**; sistem ya **çözümsüz** ya da **sonsuz çözümlüdür**. Hangisi olduğunu anlamak için Gauss yok etme yöntemine dönmelisiniz.',
        ],
      },
      {
        type: 'list',
        items: [
          '1. Sistemi $A\\mathbf{x} = \\mathbf{b}$ biçiminde yaz ve $A$’nın kare olduğunu kontrol et.',
          '2. $A^{-1}$ matrisini bul ($2 \\times 2$ ise kısa formülle, büyükse $[A \\mid I_n]$ ile).',
          '3. **Soldan** çarparak $\\mathbf{x} = A^{-1}\\mathbf{b}$ vektörünü hesapla.',
          '4. Bulduğun değerleri orijinal denklemlerde yerine koyup birkaç saniyede sağlama yap.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t7-ex-01',
        title: 'Ters Matrisle 2×2 Sistem Çözümü',
        problem: String.raw`$$\begin{cases} 5x + 3y = 11 \\ 3x + 2y = 7 \end{cases}$$ sistemini $A^{-1}$ kullanarak çözünüz.`,
        steps: [
          String.raw`Sistemi $A\mathbf{x} = \mathbf{b}$ matris biçiminde yazarız: $A = \begin{bmatrix} 5 & 3 \\ 3 & 2 \end{bmatrix}$ ve $\mathbf{b} = \begin{bmatrix} 11 \\ 7 \end{bmatrix}$.`,
          String.raw`Terslenebilirlik testi: $ad - bc = 5(2) - 3(3) = 10 - 9 = 1 \ne 0$. $2 \times 2$ ters formülüyle (köşegeni değiştir, yan köşegeni eksiyle çarp, $1$’e böl) $A^{-1} = \begin{bmatrix} 2 & -3 \\ -3 & 5 \end{bmatrix}$ bulunur.`,
          String.raw`$\mathbf{x} = A^{-1}\mathbf{b}$ formülüyle **soldan** çarparız: $x = 2(11) + (-3)(7) = 22 - 21 = 1$ ve $y = (-3)(11) + 5(7) = -33 + 35 = 2 \Rightarrow \mathbf{x} = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$.`,
        ],
        finalAnswer: '$(x, y) = (1, 2)$.',
      },
    ],
    tryIt: [
      {
        id: 'ch2-t7-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Yukarıdaki yöntemle $\begin{cases} 4x - y = 5 \\ -3x + y = -3 \end{cases}$ sistemini çözünüz.`,
        steps: [
          String.raw`Katsayılar matrisi $A = \begin{bmatrix} 4 & -1 \\ -3 & 1 \end{bmatrix}$ ve $\mathbf{b} = \begin{bmatrix} 5 \\ -3 \end{bmatrix}$. Önce $ad - bc = 4(1) - (-1)(-3) = 4 - 3 = 1 \ne 0$ kontrolü yaparız.`,
          String.raw`$2 \times 2$ ters formülüyle esas köşegeni değiştirip ($4,1 \to 1,4$) yan köşegeni eksiyle çarparız ($-1,-3 \to 1,3$): $A^{-1} = \begin{bmatrix} 1 & 1 \\ 3 & 4 \end{bmatrix}$.`,
          String.raw`$\mathbf{x} = A^{-1}\mathbf{b}$ çarpımını yaparız: $x = 1(5) + 1(-3) = 5 - 3 = 2$ ve $y = 3(5) + 4(-3) = 15 - 12 = 3 \Rightarrow \mathbf{x} = \begin{bmatrix} 2 \\ 3 \end{bmatrix}$.`,
        ],
        answer: '$(x, y) = (2, 3)$.',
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
        text: 'Kaynak PDF’te Bölüm 2 Özet’ten (s. 61) sonra gelen **LU ayrışımı**, gerçek hayatta aynı $A$ matrisi için onlarca farklı $\\mathbf{b}$ vektörü çözüldüğünde Gauss yok etmedeki zahmetli sıfırlama işini tekrar tekrar yapmaktan kurtarır. Eleme adımlarını **bir kez** yapıp $L$ ve $U$ matrislerine kaydederiz; sonrasında her yeni $\\mathbf{b}$ yalnızca iki çok hızlı üçgen sistem çözümüyle bulunur.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'LU Ayrışımı',
        body: [
          '$A$ bir kare matris olsun. $L$ bir **alt üçgen matris** ve $U$ bir **üst üçgen matris** olmak üzere $A = LU$ şeklinde yazılabiliyorsa $A$’nın bir **LU ayrışımına** sahip olduğu söylenir. Standart yöntemde $L$’nin köşegen elemanları $1$ olarak seçilir (Doolittle ayrışımı).',
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'LU Ayrışımının Varlık Şartı',
        body: [
          '$A$ kare matrisi **herhangi iki satırın yerini değiştirmeden (satır takası yapmadan)** yalnızca satıra başka satırın katını ekleme işlemleriyle ($R_j - m_{ji} R_i \\to R_j$) üst üçgen bir $U$ matrisine indirgenebiliyorsa, $A = LU$ ayrışımı vardır.',
          'Bu durumda $U$ indirgeme sonunda elde edilen üst üçgen matristir. $L$ ise köşegeni $1$ olan alt üçgen matristir ve köşegen altındaki $l_{ji}$ kutusuna, $i$. satırla $j$. satırı sıfırlamak için kullanılan **$m_{ji}$ çarpanı** doğrudan yazılır (elementer işlemlerin terslerinin çarpımından geldiği için).',
        ],
      },
      {
        type: 'callout',
        kind: 'correction',
        title: 'Kaynak PDF İfade Düzeltmesi (s. 62)',
        body: [
          'Kaynak notun 62. sayfasındaki teoremde “herhangi bir satırı değiştirmeden” şeklinde muğlak bir ifade yer alır (ayrıca “üçgen üçgen” yazım tekrarı vardır). Doğru matematiksel koşul: **“herhangi iki satırın yerini değiştirmeden (satır takası yapmadan)”** biçimindedir. Satır takası gerekiyorsa $PA = LU$ (permütasyonlu ayrışım) kullanılır.',
        ],
      },
      {
        type: 'heading',
        text: 'Mini 2×2 LU Yürüyüşü',
      },
      {
        type: 'formula',
        latex: String.raw`A = \begin{bmatrix} 3 & 2 \\ 9 & 8 \end{bmatrix} \xrightarrow{R_2 - \mathbf{3}R_1 \to R_2} U = \begin{bmatrix} 3 & 2 \\ 0 & 2 \end{bmatrix}, \quad L = \begin{bmatrix} 1 & 0 \\ \mathbf{3} & 1 \end{bmatrix} \quad (\text{Sağlama: } LU = A)`,
        caption: String.raw`Örneğin $\mathbf{b} = \begin{bmatrix} 7 \\ 25 \end{bmatrix}$ için: önce $L\mathbf{y} = \mathbf{b}$ ile $y_1 = 7,\; 3(7)+y_2 = 25 \Rightarrow y_2 = 4$; sonra $U\mathbf{x} = \mathbf{y}$ ile $2x_2 = 4 \Rightarrow x_2 = 2,\; 3x_1+2(2) = 7 \Rightarrow x_1 = 1$.`,
      },
      {
        type: 'callout',
        kind: 'property',
        title: 'LU ile Ax = b Çözüm Algoritması (İki Aşamalı)',
        body: [
          '$A\\mathbf{x} = \\mathbf{b} \\Rightarrow LU\\mathbf{x} = \\mathbf{b}$ yazılır ve $U\\mathbf{x} = \\mathbf{y}$ dönüşümü yapılır:',
          '1. **İleriye yerine koyma (yukarıdan aşağıya):** $L\\mathbf{y} = \\mathbf{b}$ alt üçgen sistemini çözüp $\\mathbf{y}$’yi bul.',
          '2. **Geriye yerine koyma (aşağıdan yukarıya):** $U\\mathbf{x} = \\mathbf{y}$ üst üçgen sistemini çözüp $\\mathbf{x}$’i bul.',
          '**Teklik notu:** Genel $A = LU$ ayrışımı **tek değildir** (köşegen ölçeklemesi $L$ ile $U$ arasında kaydırılabilir: $A = (LD)(D^{-1}U)$). Ancak $L$’nin esas köşegen elemanları $1$ olarak sabitlendiğinde (Doolittle) veya $U$’nun esas köşegeni $1$ yapıldığında (Crout), ayrışım varsa **tektir**.',
        ],
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'En Sık İşaret Hatası ve 5 Saniyelik Kontrol',
        body: [
          'En yaygın hata $L$’ye $+m_{ji}$ yerine $-m_{ji}$ yazmaktır. Satır işlemini mutlaka **$R_j - m_{ji} R_i \\to R_j$** kalıbında düşünün: örneğin $R_2 + 2R_1 \\to R_2$ aslında $R_2 - (-2)R_1$ olduğu için $L$’nin $(2,1)$ kutusuna **$-2$** yazılır. İş bitince $LU$ çarpımını hızlıca kontrol edip $A$’yı verdiğini görün.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t8-ex-01',
        title: 'LU Ayrışımı ve Sistem Çözümü',
        problem: String.raw`$$A = \begin{bmatrix} 2 & 1 \\ 6 & 5 \end{bmatrix}, \quad \mathbf{b} = \begin{bmatrix} 4 \\ 16 \end{bmatrix}$$ için $A = LU$ ayrışımını bulun ve $A\mathbf{x} = \mathbf{b}$ sistemini iki aşamada çözünüz.`,
        steps: [
          String.raw`1. satırdaki $2$ pivotunu kullanarak 2. satırdaki $6$’yı sıfırlamak için çarpan $m_{21} = \frac{6}{2} = 3$ bulunur. $R_2 - 3R_1 \to R_2$ uygulanır; 2. satır $(6 - 3(2),\; 5 - 3(1)) = (0, 2)$ olur ve $U = \begin{bmatrix} 2 & 1 \\ 0 & 2 \end{bmatrix}$ elde edilir.`,
          String.raw`Köşegeni $1$ olan $L$ matrisinde $(2,1)$ kutusuna doğrudan $+m_{21} = 3$ yazılır: $L = \begin{bmatrix} 1 & 0 \\ 3 & 1 \end{bmatrix}$. Sağlama: $LU = \begin{bmatrix} 1(2)+0 & 1(1)+0 \\ 3(2)+0 & 3(1)+1(2) \end{bmatrix} = \begin{bmatrix} 2 & 1 \\ 6 & 5 \end{bmatrix} = A$.`,
          '1. aşama — ileriye yerine koyma ($L\\mathbf{y} = \\mathbf{b}$): 1. satırdan $1\\cdot y_1 = 4 \\Rightarrow y_1 = 4$. Bunu 2. satıra yazarız: $3(4) + 1\\cdot y_2 = 16 \\Rightarrow 12 + y_2 = 16 \\Rightarrow y_2 = 4$.',
          '2. aşama — geriye yerine koyma ($U\\mathbf{x} = \\mathbf{y}$): 2. satırdan $2x_2 = 4 \\Rightarrow x_2 = 2$. Bunu 1. satıra yazarız: $2x_1 + 1(2) = 4 \\Rightarrow 2x_1 = 2 \\Rightarrow x_1 = 1$.',
        ],
        finalAnswer: String.raw`$L = \begin{bmatrix} 1 & 0 \\ 3 & 1 \end{bmatrix}$, $U = \begin{bmatrix} 2 & 1 \\ 0 & 2 \end{bmatrix}$, $\mathbf{x} = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch2-t8-try-01',
        difficulty: 'İleri',
        prompt: String.raw`$$A = \begin{bmatrix} 1 & 2 & 1 \\ 2 & 5 & 0 \\ -1 & 0 & 4 \end{bmatrix}$$ matrisinin $A = LU$ ayrışımını bulunuz (köşegeni $1$ olan $L$ ile).`,
        steps: [
          '1. sütunda pivot $a_{11} = 1$’dir. Çarpanlar: $m_{21} = \\frac{2}{1} = 2$ ($R_2 - 2R_1 \\to R_2$) ve $m_{31} = \\frac{-1}{1} = -1$ ($R_3 - (-1)R_1 \\to R_3$, yani $R_3 + R_1$).',
          String.raw`2. satır $(2-2,\; 5-4,\; 0-2) = (0, 1, -2)$ ve 3. satır $(-1+1,\; 0+2,\; 4+1) = (0, 2, 5)$ olur: $\begin{bmatrix} 1 & 2 & 1 \\ 0 & 1 & -2 \\ 0 & 2 & 5 \end{bmatrix}$.`,
          String.raw`2. sütunda pivot $1$’dir; altındaki $2$’yi sıfırlamak için çarpan $m_{32} = \frac{2}{1} = 2$ ($R_3 - 2R_2 \to R_3$) uygularız. 3. satır $(0,\; 2-2(1),\; 5-2(-2)) = (0, 0, 9)$ olur ve $U = \begin{bmatrix} 1 & 2 & 1 \\ 0 & 1 & -2 \\ 0 & 0 & 9 \end{bmatrix}$ elde edilir.`,
          String.raw`Köşegeni $1$ olan $L$ matrisine $m_{21} = 2$, $m_{31} = -1$ ve $m_{32} = 2$ çarpanlarını sırasıyla $(2,1), (3,1), (3,2)$ konumlarına yazarız ($m_{31}$’in eksi işaretine dikkat!): $L = \begin{bmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ -1 & 2 & 1 \end{bmatrix}$.`,
        ],
        answer: String.raw`$L = \begin{bmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ -1 & 2 & 1 \end{bmatrix}$, $U = \begin{bmatrix} 1 & 2 & 1 \\ 0 & 1 & -2 \\ 0 & 0 & 9 \end{bmatrix}$.`,
      },
    ],
  },
];
