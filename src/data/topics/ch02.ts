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
        type: 'callout',
        kind: 'definition',
        title: 'Lineer (Doğrusal) Denklem',
        body: [
          '$x_1, x_2, \\dots, x_n$ bilinmeyenler; $a_1, a_2, \\dots, a_n$ ve $b$ reel sabitler olmak üzere aşağıdaki biçimde yazılabilen denklemlere **lineer denklem** denir:',
        ],
        latex: String.raw`a_1 x_1 + a_2 x_2 + \cdots + a_n x_n = b`,
      },
      {
        type: 'paragraph',
        text: 'Bir denklemin lineer olabilmesi için bilinmeyenlerin kuvveti yalnızca $1$ olmalı; bilinmeyenlerin çarpımları ($x_1 x_2$), köklü ifadeleri ($\\sqrt{x}$), kesirli paydaları ($1/x$) veya trigonometrik/üstel/logaritmik terimleri ($\\sin x, e^x, \\ln x$) bulunmamalıdır.',
      },
      {
        type: 'callout',
        kind: 'property',
        title: 'Çözüm Kümesi ve Parametrik Gösterim',
        body: [
          'Denklemi sağlayan $(s_1, s_2, \\dots, s_n)$ sıralı $n$-lisine bir **çözüm**, tüm çözümlerin kümesine **çözüm kümesi** denir. Örneğin $x + 2y = 6$ denkleminde $y = t \\in \\mathbb{R}$ serbest parametre seçilirse çözüm kümesi $\\{(6 - 2t, t) \\mid t \\in \\mathbb{R}\\}$ şeklinde yazılır.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t1-ex-01',
        title: 'Lineer Denklemleri Ayırt Etme',
        problem: 'Aşağıdaki denklemlerin lineer olup olmadığını belirleyiniz:\n(a) $3x - \\sqrt{5}y + \\pi z = 4$\n(b) $2x + xy - z = 1$\n(c) $x_1 - 2x_2 = \\sin(30^\\circ)$',
        steps: [
          '(a) Katsayılar ($3, -\\sqrt{5}, \\pi$) sabit reel sayılardır ve bilinmeyenler 1. derecedendir. **Lineerdir.**',
          '(b) $xy$ terimi iki bilinmeyenin çarpımını içerdiğinden **lineer değildir.**',
          '(c) $\\sin(30^\\circ) = \\frac{1}{2}$ bir sabittir; bilinmeyen içinde değildir. **Lineerdir.**',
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
          '$2x = 6 + y - 3z = 6 + s - 3t$.',
          'Her iki tarafı $2$’ye bölersek $x = 3 + \\frac{1}{2}s - \\frac{3}{2}t$.',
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
        text: 'Aynı $x_1, \\dots, x_n$ bilinmeyenlerini içeren $m$ adet lineer denklemin oluşturduğu topluluğa $m \\times n$ **lineer cebirsel denklem sistemi** denir. Matris biçiminde $A\\mathbf{x} = \\mathbf{b}$ şeklinde yazılır.',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Üç Olası Çözüm Durumu',
        body: [
          'Herhangi bir lineer denklem sistemi yalnızca şu üç durumdan **tam olarak birine** sahiptir:',
          '1. **Tek çözüm (Tutarlı):** $\\mathbb{R}^2$’de iki doğrunun tek bir noktada kesişmesi.',
          '2. **Sonsuz sayıda çözüm (Tutarlı):** $\\mathbb{R}^2$’de iki doğrunun çakışık olması.',
          '3. **Çözüm yok (Tutarsız):** $\\mathbb{R}^2$’de iki doğrunun birbirine paralel ve ayrık olması.',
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
    ],
    workedExamples: [
      {
        id: 'ch2-t2-ex-01',
        title: 'Parametreye Göre Sistemin Çözüm Sayısı',
        problem: String.raw`$$\begin{cases} 2x + ky = 4 \\ 4x + 6y = m \end{cases}$$ sisteminin (a) tek çözümlü, (b) sonsuz çözümlü, (c) çözümsüz olması için $k$ ve $m$ koşullarını bulunuz.`,
        steps: [
          '1. denklemle 2. denklemin $x$ katsayıları oranı $\\frac{2}{4} = \\frac{1}{2}$’dir.',
          '(a) Tek çözüm için $\\frac{k}{6} \\ne \\frac{1}{2} \\Rightarrow k \\ne 3$ ($m$ herhangi bir reel sayı olabilir).',
          '(b) Sonsuz çözüm için $\\frac{k}{6} = \\frac{4}{m} = \\frac{1}{2} \\Rightarrow k = 3$ ve $m = 8$.',
          '(c) Çözümsüzlük için $k = 3$ ve $m \\ne 8$.',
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
          'İkinci denklem birinci denklemin $-2$ katıdır; yani iki doğru **çakışıktır**.',
          'Sistem tutarlıdır ve sonsuz sayıda çözüme sahiptir: $y = 3x - 5$.',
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
        text: '$A\\mathbf{x} = \\mathbf{b}$ sistemindeki katsayılar matrisi $A$ ile sağ taraf sütun vektörü $\\mathbf{b}$’nin yan yana yazılmasına **ilaveli (genişletilmiş) matris** $[A \\mid \\mathbf{b}]$ denir.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Üç Elementer Satır İşlemi',
        body: [
          'Bir sistemin çözüm kümesini değiştirmeyen üç temel satır işlemi:',
          '1. İki satırın yerini değiştirmek ($R_i \\leftrightarrow R_j$).',
          '2. Bir satırı sıfırdan farklı bir $k$ sabitiyle çarpmak ($kR_i \\to R_i$, $k \\ne 0$).',
          '3. Bir satırın $k$ katını başka bir satıra eklemek ($kR_i + R_j \\to R_j$).',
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
        title: 'Satırca Eşolon Form (REF) ve İndirgenmiş Eşolon Form (RREF)',
        body: [
          'Aşağıdaki ilk **üç** koşulu sağlayan matris **satırca eşolon formda (REF)**, **dördünün tamamını** sağlayan matris ise **satırca indirgenmiş eşolon formda (RREF)** olur:',
        ],
        latex: String.raw`\begin{aligned}
1.\ & \text{Tamamı sıfır olan satırlar varsa matrisin en altında bulunur.} \\
2.\ & \text{Sıfır olmayan her satırın ilk sıfır olmayan elemanı (pivot) } 1\text{'dir.} \\
3.\ & \text{Alttaki satırın ilk } 1\text{'i, üstteki satırın ilk } 1\text{'inin kesin olarak sağındadır.} \\
4.\ & \text{İlk } 1\text{ içeren her sütunda, ilk } 1\text{ dışındaki tüm elemanlar } 0\text{'dır.}
\end{aligned}`,
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t3-ex-01',
        title: 'İlaveli Matrisi RREF Biçimine İndirgeme',
        problem: String.raw`$$M = \begin{bmatrix} 1 & 2 & 5 \\ 2 & 5 & 12 \end{bmatrix}$$ matrisini elementer satır işlemleriyle RREF biçimine getiriniz.`,
        steps: [
          '$-2R_1 + R_2 \\to R_2$: $\\begin{bmatrix} 1 & 2 & 5 \\\\ 0 & 1 & 2 \\end{bmatrix}$. (Bu hâli REF biçimindedir.)',
          '$-2R_2 + R_1 \\to R_1$: $\\begin{bmatrix} 1 & 0 & 1 \\\\ 0 & 1 & 2 \\end{bmatrix}$. (Artık pivot sütunlarında diğer tüm girişler $0$’dır.)',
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
          '1. koşul: Sıfır satırı en altta (sağlanıyor).',
          '2. koşul: Sıfır olmayan satırlarda ilk sıfır olmayan elemanlar $1$ (sağlanıyor).',
          '3. koşul: 2. satırın ilk $1$’i 1. satırın ilk $1$’inin sağında (sağlanıyor).',
          '4. koşul: 2. sütunda pivotun üstünde $3 \\ne 0$ bulunduğundan **RREF değildir**.',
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
        type: 'callout',
        kind: 'definition',
        title: 'Gauss Yok Etme Yöntemi',
        body: [
          '1. Sistemin ilaveli matrisini $[A \\mid \\mathbf{b}]$ yaz.',
          '2. Elementer satır işlemleriyle matrisi **satırca eşolon forma (REF)** indirge.',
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
        type: 'callout',
        kind: 'tip',
        title: 'Tutarsızlık ve Serbest Değişken İşareti',
        body: [
          'İndirgeme sonunda $[0\\;0\\;\\cdots\\;0 \\mid c]$ ($c \\ne 0$) biçiminde bir satır oluşursa sistem **tutarsızdır (çözüm yok)**. Pivot içermeyen sütunlar **serbest değişkenlere** karşılık gelir ve sonsuz çözüm üretir.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t4-ex-01',
        title: '3×3 Sistemin Gauss Yok Etme ile Çözümü',
        problem: String.raw`$$\begin{cases} x + y + z = 6 \\ 2x - y + z = 3 \\ x + 2y - z = 2 \end{cases}$$ sistemini Gauss yok etme yöntemiyle çözünüz.`,
        steps: [
          'İlaveli matris: $\\left[\\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\\\ 2 & -1 & 1 & 3 \\\\ 1 & 2 & -1 & 2 \\end{array}\\right]$.',
          '$-2R_1 + R_2 \\to R_2$ ve $-R_1 + R_3 \\to R_3$: $\\left[\\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\\\ 0 & -3 & -1 & -9 \\\\ 0 & 1 & -2 & -4 \\end{array}\\right]$.',
          '$R_2 \\leftrightarrow R_3$: $\\left[\\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\\\ 0 & 1 & -2 & -4 \\\\ 0 & -3 & -1 & -9 \\end{array}\\right]$.',
          '$3R_2 + R_3 \\to R_3$: $\\left[\\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\\\ 0 & 1 & -2 & -4 \\\\ 0 & 0 & -7 & -21 \\end{array}\\right]$.',
          '$-\\frac{1}{7}R_3 \\to R_3$ ile son satır $z = 3$ verir. Geriye yerine koyma: $y - 2(3) = -4 \\Rightarrow y = 2$; $x + 2 + 3 = 6 \\Rightarrow x = 1$.',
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
          'İlaveli matriste $-2R_1 + R_2 \\to R_2$ ve $-3R_1 + R_3 \\to R_3$ uygulanır:',
          '$\\left[\\begin{array}{ccc|c} 1 & -2 & 1 & 2 \\\\ 0 & 1 & 1 & 3 \\\\ 0 & 1 & 1 & 4 \\end{array}\\right]$.',
          '$-R_2 + R_3 \\to R_3$ sonucunda son satır $[0\\;0\\;0 \\mid 1]$ olur ($0 = 1$ çelişkisi).',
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
        type: 'callout',
        kind: 'definition',
        title: 'Homojen Lineer Sistem',
        body: [
          'Tüm sağ taraf sabitleri sıfır olan $A\\mathbf{x} = \\mathbf{0}$ biçimindeki sisteme **homojen lineer sistem** denir. Her homojen sistemin en az bir çözümü vardır: $\\mathbf{x} = \\mathbf{0}$ (**aşikar / trivial çözüm**). Bu yüzden homojen sistemler **asla tutarsız olmaz**.',
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Aşikar Olmayan Çözüm Garantisi',
        body: [
          '$m$ denklemli ve $n$ bilinmeyenli bir homojen sistemde **bilinmeyen sayısı denklem sayısından fazla ise** ($n > m$), sistemin mutlaka sonsuz sayıda (aşikar olmayan) çözümü vardır.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t5-ex-01',
        title: 'Sonsuz Çözümlü Homojen Sistem',
        problem: String.raw`$$\begin{cases} x_1 + 2x_2 - x_3 = 0 \\ 2x_1 + 3x_2 + x_3 = 0 \end{cases}$$ homojen sisteminin genel çözümünü bulunuz.`,
        steps: [
          'Bilinmeyen sayısı ($3$) denklem sayısından ($2$) fazla olduğundan aşikar olmayan çözüm garantidir.',
          '$-2R_1 + R_2 \\to R_2$: $\\left[\\begin{array}{ccc|c} 1 & 2 & -1 & 0 \\\\ 0 & -1 & 3 & 0 \\end{array}\\right]$.',
          '$-R_2 \\to R_2$: $\\left[\\begin{array}{ccc|c} 1 & 2 & -1 & 0 \\\\ 0 & 1 & -3 & 0 \\end{array}\\right]$, ardından $-2R_2 + R_1 \\to R_1$: $\\left[\\begin{array}{ccc|c} 1 & 0 & 5 & 0 \\\\ 0 & 1 & -3 & 0 \\end{array}\\right]$.',
          '$x_3 = t \\in \\mathbb{R}$ serbest değişken alınırsa $x_1 = -5t$, $x_2 = 3t$.',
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
          'İlaveli matriste $R_1$ ve $R_2$ orantılı değildir ($3 \\cdot 5 - (-1)\\cdot 2 = 17 \\ne 0$).',
          'Dolayısıyla iki doğru yalnızca orijinde kesişir.',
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
        type: 'callout',
        kind: 'definition',
        title: 'Elementer Matris',
        body: [
          '$I_n$ birim matrisine **yalnızca tek bir** elementer satır işlemi uygulanarak elde edilen matrise **elementer matris** denir.',
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Elementer Matrislerin Temel Özelliği ve Tersleri',
        body: [
          'Bir $A$ matrisini soldan bir $E$ elementer matrisiyle çarpmak ($EA$), $E$’yi oluşturan satır işlemini doğrudan $A$’ya uygulamakla aynıdır.',
          'Her elementer matris terslenebilirdir ve tersi aynı türden bir elementer matristir (işlemi geri alan işlem).',
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'A⁻¹ Matrisinin Varlığı İçin Eşdeğer Koşullar',
        body: [
          '$A$, $n \\times n$ bir kare matris olmak üzere aşağıdaki ifadeler birbirine denktir:',
          '1. $A$ terslenebilirdir (regülerdir).',
          '2. $A$ matrisi satırca $I_n$ birim matrisine denktir ($\\text{RREF}(A) = I_n$).',
          '3. $A$ matrisi elementer matrislerin çarpımı olarak yazılabilir.',
          '4. $A\\mathbf{x} = \\mathbf{0}$ homojen sisteminin yalnızca aşikar çözümü vardır.',
        ],
      },
      {
        type: 'callout',
        kind: 'property',
        title: 'Gauss-Jordan Yöntemi ile Ters Matris Bulma',
        body: [
          '$[A \\mid I_n]$ blok matrisi oluşturulur. Elementer satır işlemleriyle sol blok $I_n$’e indirgendiğinde sağ blok $A^{-1}$ olur: $[A \\mid I_n] \\sim [I_n \\mid A^{-1}]$. Eğer sol blokta bir sıfır satırı çıkarsa $A$ singülerdir (tersi yoktur).',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t6-ex-01',
        title: 'Gauss-Jordan ile 3×3 Ters Matris',
        problem: String.raw`$$A = \begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{bmatrix}$$ matrisinin tersini $[A \mid I_3]$ yöntemiyle bulunuz.`,
        steps: [
          '$\\left[\\begin{array}{ccc|ccc} 1 & 1 & 0 & 1 & 0 & 0 \\\\ 0 & 1 & 1 & 0 & 1 & 0 \\\\ 0 & 0 & 1 & 0 & 0 & 1 \\end{array}\\right]$.',
          '$-R_3 + R_2 \\to R_2$: $\\left[\\begin{array}{ccc|ccc} 1 & 1 & 0 & 1 & 0 & 0 \\\\ 0 & 1 & 0 & 0 & 1 & -1 \\\\ 0 & 0 & 1 & 0 & 0 & 1 \\end{array}\\right]$.',
          '$-R_2 + R_1 \\to R_1$: $\\left[\\begin{array}{ccc|ccc} 1 & 0 & 0 & 1 & -1 & 1 \\\\ 0 & 1 & 0 & 0 & 1 & -1 \\\\ 0 & 0 & 1 & 0 & 0 & 1 \\end{array}\\right]$.',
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
          '$E$, $I_3$ matrisine $-4R_1 + R_3 \\to R_3$ işlemi uygulanarak elde edilmiştir.',
          'Bu işlemi geri alan işlem $4R_1 + R_3 \\to R_3$ olduğundan $E^{-1} = \\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 4 & 0 & 1 \\end{bmatrix}$.',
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
        type: 'callout',
        kind: 'theorem',
        title: 'Tek Çözüm Formülü',
        body: [
          '$A$, $n \\times n$ terslenebilir bir kare matris ise her $\\mathbf{b} \\in \\mathbb{R}^n$ için $A\\mathbf{x} = \\mathbf{b}$ sisteminin **tek bir çözümü** vardır ve şu şekilde verilir:',
        ],
        latex: String.raw`A\mathbf{x} = \mathbf{b} \implies \mathbf{x} = A^{-1}\mathbf{b}`,
      },
      {
        type: 'paragraph',
        text: 'Bu yöntem özellikle **aynı katsayılar matrisi $A$** için birden fazla farklı $\\mathbf{b}_1, \\mathbf{b}_2, \\dots$ sağ taraf vektörü çözüleceğinde pratiktir; çünkü $A^{-1}$ yalnızca bir kez hesaplanır.',
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t7-ex-01',
        title: 'Ters Matrisle 2×2 Sistem Çözümü',
        problem: String.raw`$$\begin{cases} 5x + 3y = 11 \\ 3x + 2y = 7 \end{cases}$$ sistemini $A^{-1}$ kullanarak çözünüz.`,
        steps: [
          '$A = \\begin{bmatrix} 5 & 3 \\\\ 3 & 2 \\end{bmatrix}$, $\\mathbf{b} = \\begin{bmatrix} 11 \\\\ 7 \\end{bmatrix}$.',
          '$ad - bc = 10 - 9 = 1 \\Rightarrow A^{-1} = \\begin{bmatrix} 2 & -3 \\\\ -3 & 5 \\end{bmatrix}$.',
          '$\\mathbf{x} = A^{-1}\\mathbf{b} = \\begin{bmatrix} 2(11) - 3(7) \\\\ -3(11) + 5(7) \\end{bmatrix} = \\begin{bmatrix} 22 - 21 \\\\ -33 + 35 \\end{bmatrix} = \\begin{bmatrix} 1 \\\\ 2 \\end{bmatrix}$.',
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
          '$A = \\begin{bmatrix} 4 & -1 \\\\ -3 & 1 \\end{bmatrix}$, $ad - bc = 4 - 3 = 1$.',
          '$A^{-1} = \\begin{bmatrix} 1 & 1 \\\\ 3 & 4 \\end{bmatrix}$.',
          '$\\mathbf{x} = \\begin{bmatrix} 1 & 1 \\\\ 3 & 4 \\end{bmatrix}\\begin{bmatrix} 5 \\\\ -3 \\end{bmatrix} = \\begin{bmatrix} 2 \\\\ 3 \\end{bmatrix}$.',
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
        text: 'Kaynak PDF’te Bölüm 2 Özet’ten (s. 61) sonra gelen bu konu, özellikle büyük sistemlerin sayısal çözümünde ve aynı $A$ matrisi için farklı $\\mathbf{b}$ vektörleri çözüldüğünde kullanılan güçlü bir yöntemdir.',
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
          'Bu durumda $L$, köşegeni $1$ olan alt üçgen matristir ve köşegen altındaki $l_{ji}$ elemanı, $i$. satırın $j$. satırı sıfırlamak için kullanılan çarpanı $m_{ji}$’dir.',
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
        type: 'callout',
        kind: 'property',
        title: 'LU ile Ax = b Çözüm Algoritması (İki Aşamalı)',
        body: [
          '$A\\mathbf{x} = \\mathbf{b} \\Rightarrow LU\\mathbf{x} = \\mathbf{b}$ yazılır ve $U\\mathbf{x} = \\mathbf{y}$ dönüşümü yapılır:',
          '1. **İleriye yerine koyma:** $L\\mathbf{y} = \\mathbf{b}$ alt üçgen sistemini çözüp $\\mathbf{y}$’yi bul.',
          '2. **Geriye yerine koyma:** $U\\mathbf{x} = \\mathbf{y}$ üst üçgen sistemini çözüp $\\mathbf{x}$’i bul.',
          '**Teklik notu:** Genel $A = LU$ ayrışımı **tek değildir** (köşegen ölçeklemesi $L$ ile $U$ arasında kaydırılabilir: $A = (LD)(D^{-1}U)$). Ancak $L$’nin esas köşegen elemanları $1$ olarak sabitlendiğinde (Doolittle) veya $U$’nun esas köşegeni $1$ yapıldığında (Crout), ayrışım varsa **tektir**.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch2-t8-ex-01',
        title: 'LU Ayrışımı ve Sistem Çözümü',
        problem: String.raw`$$A = \begin{bmatrix} 2 & 1 \\ 6 & 5 \end{bmatrix}, \quad \mathbf{b} = \begin{bmatrix} 4 \\ 16 \end{bmatrix}$$ için $A = LU$ ayrışımını bulun ve $A\mathbf{x} = \mathbf{b}$ sistemini iki aşamada çözünüz.`,
        steps: [
          '$6$’yı sıfırlamak için $R_2 - 3R_1 \\to R_2$ ($m_{21} = 3$) uygularız: $U = \\begin{bmatrix} 2 & 1 \\\\ 0 & 2 \\end{bmatrix}$.',
          'Çarpan $m_{21} = 3$ doğrudan $L$’nin $(2,1)$ konumuna yazılır: $L = \\begin{bmatrix} 1 & 0 \\\\ 3 & 1 \\end{bmatrix}$. Sağlama: $LU = \\begin{bmatrix} 2 & 1 \\\\ 6 & 5 \\end{bmatrix} = A$.',
          '1. aşama ($L\\mathbf{y} = \\mathbf{b}$): $y_1 = 4$, $3y_1 + y_2 = 16 \\Rightarrow y_2 = 4$.',
          '2. aşama ($U\\mathbf{x} = \\mathbf{y}$): $2x_2 = 4 \\Rightarrow x_2 = 2$; $2x_1 + 2 = 4 \\Rightarrow x_1 = 1$.',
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
          '$R_2 - 2R_1 \\to R_2$ ($m_{21} = 2$) ve $R_3 - (-1)R_1 \\to R_3$ ($m_{31} = -1$): $\\begin{bmatrix} 1 & 2 & 1 \\\\ 0 & 1 & -2 \\\\ 0 & 2 & 5 \\end{bmatrix}$.',
          '$R_3 - 2R_2 \\to R_3$ ($m_{32} = 2$): $U = \\begin{bmatrix} 1 & 2 & 1 \\\\ 0 & 1 & -2 \\\\ 0 & 0 & 9 \\end{bmatrix}$.',
          '$L = \\begin{bmatrix} 1 & 0 & 0 \\\\ 2 & 1 & 0 \\\\ -1 & 2 & 1 \\end{bmatrix}$.',
        ],
        answer: String.raw`$L = \begin{bmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ -1 & 2 & 1 \end{bmatrix}$, $U = \begin{bmatrix} 1 & 2 & 1 \\ 0 & 1 & -2 \\ 0 & 0 & 9 \end{bmatrix}$.`,
      },
    ],
  },
];
