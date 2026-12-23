import type { TopicContent } from '../../types/curriculum';

export const CH07_TOPICS: TopicContent[] = [
  {
    id: 'ch7-t1',
    chapterId: 'ch7',
    number: '7.1',
    title: 'Özdeğer, Özvektör ve Özuzay',
    shortSummary: 'T(x) = λx denklemi, özuzay alt uzayı ve köşegenleştirme gerek-yeter koşulu.',
    pdfPages: 'PDF s. 191–195',
    blocks: [
      {
        type: 'heading',
        text: 'Döndürmeyen özel yönler: özvektör sezgisi',
      },
      {
        type: 'paragraph',
        text: String.raw`Bir $A$ kare matrisini düzlemdeki vektörlere uyguladığında çoğu vektör hem **uzayıp kısalır** hem de **yön değiştirir (döner)**. Fakat bazı nadir ve özel doğrultular vardır ki $A$ onlara dokunduğunda **doğrultularından hiç sapmazlar**; yalnızca bir $\lambda$ sayısı kadar uzar, kısalır, ters döner ya da sıfıra ezilirler. İşte o özel "değişmez eksenlerdeki" vektörlere **özvektör**, o ölçekleme çarpanına ise **özdeğer** denir.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Özdeğer ve Özvektör',
        body: [
          String.raw`$T : V \to V$ bir lineer dönüşüm olsun. $V$’deki **sıfırdan farklı** bir $\mathbf{x} \ne \mathbf{0}$ vektörü için aşağıdaki eşitliği sağlayan $\lambda$ sayısına $T$’nin bir **özdeğeri**, $\mathbf{x}$ vektörüne ise $\lambda$’ya karşılık gelen bir **özvektörü** denir.`,
          String.raw`Bir $A$ kare matrisi için aynı koşul: $A\mathbf{x} = \lambda\mathbf{x}$ ($\mathbf{x} \ne \mathbf{0}$).`,
        ],
        latex: String.raw`\begin{aligned}
\text{Lineer dönüşüm için:} &\quad T(\mathbf{x}) = \lambda\mathbf{x} \qquad (\lambda\text{: özdeğer, } \mathbf{x} \ne \mathbf{0}\text{: özvektör}) \\
\text{Kare matris için:} &\quad A\mathbf{x} = \lambda\mathbf{x} \qquad (\lambda\text{: özdeğer, } \mathbf{x} \ne \mathbf{0}\text{: özvektör})
\end{aligned}`,
      },
      {
        type: 'table',
        headers: [String.raw`$\lambda$ Değeri`, 'Özvektöre Geometrik Etkisi'],
        rows: [
          [String.raw`$\lambda > 1$`, 'Aynı yönde **uzatır**.'],
          [String.raw`$0 < \lambda < 1$`, 'Aynı yönde **kısaltır**.'],
          [String.raw`$\lambda = 1$`, 'Hiç değiştirmez (**sabit tutar**).'],
          [String.raw`$\lambda = 0$`, String.raw`Sıfıra ezer (**$\mathbf{x} \in \operatorname{Çek} A$** — geçerli bir özdeğerdir!).`],
          [String.raw`$\lambda < 0$`, String.raw`Zıt yöne **çevirip** $|\lambda|$ kadar ölçekler ($\lambda = -1$: saf yansıma).`],
        ],
        caption: String.raw`Hızlı mikro örnek: $M = \begin{bmatrix} 3 & 0 \\ 0 & -1 \end{bmatrix}$ matrisi $(1, 0)$’ı $(3, 0) = 3(1, 0)$’a uzatır ($\lambda=3$), $(0, 1)$’i $(0, -1) = -1(0, 1)$’e ters çevirir ($\lambda=-1$); ancak $(1, 1)$’i $(3, -1)$’e saptırdığı için $(1, 1)$ bir özvektör değildir.`,
      },
      {
        type: 'callout',
        kind: 'correction',
        title: String.raw`Kritik Ayrım: $\mathbf{x} = \mathbf{0}$ Yasak, $\lambda = 0$ Serbest!`,
        body: [
          String.raw`1. **Neden $\mathbf{x} \ne \mathbf{0}$ şarttır?** Eğer sıfır vektörüne izin verseydik, $A\mathbf{0} = \lambda\mathbf{0}$ eşitliği her matris ve **her $\lambda$ sayısı** için doğru olur, özdeğer kavramı tamamen anlamsızlaşırdı.`,
          String.raw`2. **Peki $\lambda = 0$ olabilir mi?** Kesinlikle evet! $A\mathbf{x} = \mathbf{0}$ denklemini sağlayan sıfırdan farklı bir $\mathbf{x}$ varsa ($\operatorname{Çek} A \ne \{\mathbf{0}\}$), $0$ gerçek bir özdeğerdir ve $\mathbf{x}$ de onun özvektörüdür.`,
        ],
      },
      {
        type: 'paragraph',
        text: String.raw`Belirli bir $\lambda$ özdeğerine ait tüm özvektörler ile sıfır vektörünün birleşimi $V$’nin bir alt uzayıdır ve **$\lambda$ özdeğerinin özuzayı** ($E_\lambda = \operatorname{Çek}(A - \lambda I_n)$) olarak adlandırılır. Yani $E_\lambda$, $A$ altında hep $\lambda$ katına ölçeklenen bütün doğruların/düzlemlerin kümesidir. (Sıfır vektörü alt uzay olması için $E_\lambda$’ya dahildir, ama tanım gereği **özvektör değildir**.)`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Köşegenleştirilebilirlik için Temel Kriter',
        body: [
          String.raw`$V$ sonlu boyutlu bir vektör uzayı ve $T : V \to V$ bir lineer dönüşüm olsun. $T$’nin dönüşüm matrisinin bir **köşegen matris** olması için gerek ve yeter koşul, **$T$’nin özdeğerlerine karşılık gelen özvektörlerin $V$ için bir taban oluşturmasıdır**.`,
        ],
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Klasik Örnekler',
        body: [
          String.raw`- Birim dönüşüm $I(\mathbf{x}) = \mathbf{x}$ için tek özdeğer $\lambda = 1$’dir; sıfırdan farklı her vektör özvektördür.`,
          String.raw`- Türev operatörü $D(f) = f'$ için $D(e^{3x}) = 3e^{3x}$ olduğundan $\lambda = 3$ bir özdeğer ve $e^{3x}$ ona karşılık gelen bir özvektördür (türev almak $e^{3x}$’i sadece $3$ ile çarpar!).`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch7-t1-ex-01',
        title: 'Verilen Vektörün Özvektör Olup Olmadığını Kontrol Etme',
        problem: String.raw`$$A = \begin{bmatrix} 4 & 1 \\ 2 & 3 \end{bmatrix}$$ matrisi için $\mathbf{v}_1 = (1, 1)$ ve $\mathbf{v}_2 = (1, 0)$ vektörlerinin özvektör olup olmadığını belirleyiniz.`,
        steps: [
          String.raw`Tanım gereği sıfırdan farklı bir $\mathbf{v}$ vektörü için $A\mathbf{v} = \lambda\mathbf{v}$ eşitliğini sağlayan bir $\lambda$ reel sayısı varsa $\mathbf{v}$ bir özvektördür (yani $A\mathbf{v}$, $\mathbf{v}$ ile aynı doğrultuda kalmalıdır).`,
          String.raw`$\mathbf{v}_1 = (1, 1)$ için: $A\mathbf{v}_1 = \begin{bmatrix} 4 & 1 \\ 2 & 3 \end{bmatrix}\begin{bmatrix} 1 \\ 1 \end{bmatrix} = \begin{bmatrix} 4 + 1 \\ 2 + 3 \end{bmatrix} = \begin{bmatrix} 5 \\ 5 \end{bmatrix} = 5\begin{bmatrix} 1 \\ 1 \end{bmatrix} = 5\mathbf{v}_1$. Özdeğer $\lambda = 5$ çıktığından **$\mathbf{v}_1$ bir özvektördür**.`,
          String.raw`$\mathbf{v}_2 = (1, 0)$ için: $A\mathbf{v}_2 = \begin{bmatrix} 4 & 1 \\ 2 & 3 \end{bmatrix}\begin{bmatrix} 1 \\ 0 \end{bmatrix} = \begin{bmatrix} 4 + 0 \\ 2 + 0 \end{bmatrix} = \begin{bmatrix} 4 \\ 2 \end{bmatrix}$.`,
          String.raw`$\begin{bmatrix} 4 \\ 2 \end{bmatrix}$ vektörünü $\lambda\begin{bmatrix} 1 \\ 0 \end{bmatrix} = \begin{bmatrix} \lambda \\ 0 \end{bmatrix}$ ile karşılaştırırsak $2 \ne 0$ olduğundan hiçbir $\lambda$ sayısı eşitliği sağlamaz; **$\mathbf{v}_2$ özvektör değildir**.`,
        ],
        finalAnswer: String.raw`$\mathbf{v}_1 = (1, 1)$ özvektördür ($\lambda = 5$); $\mathbf{v}_2 = (1, 0)$ özvektör değildir.`,
      },
    ],
    tryIt: [
      {
        id: 'ch7-t1-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$$B = \begin{bmatrix} 2 & -3 \\ 1 & -2 \end{bmatrix}$$ matrisi için $\lambda = 1$ özdeğerine karşılık gelen özuzayı ($E_1$) bulunuz.`,
        steps: [
          String.raw`Özuzay tanımı $E_1 = \operatorname{Çek}(B - 1\cdot I_2)$ gereği önce $B$’nin köşegen elemanlarından $1$ çıkarırız: $B - I_2 = \begin{bmatrix} 2 - 1 & -3 \\ 1 & -2 - 1 \end{bmatrix} = \begin{bmatrix} 1 & -3 \\ 1 & -3 \end{bmatrix}$.`,
          String.raw`$(B - I_2)\mathbf{x} = \mathbf{0}$ homojen sistemini kurarız: her iki satır da aynı denklemi verir, $x_1 - 3x_2 = 0 \implies x_1 = 3x_2$.`,
          String.raw`Serbest değişkeni $x_2 = t \in \mathbb{R}$ seçerek çözümü vektör formunda yazarız: $\mathbf{x} = (3t, t) = t(3, 1)$.`,
          String.raw`Sonuç olarak $E_1 = \{t(3, 1) \mid t \in \mathbb{R}\}$ (orijinden geçen bir doğru; özuzay bazı $\{(3, 1)\}$).`,
        ],
        answer: String.raw`$E_1 = \{t(3, 1) \mid t \in \mathbb{R}\}$; özuzay bazı $\{(3, 1)\}$.`,
      },
    ],
  },
  {
    id: 'ch7-t2',
    chapterId: 'ch7',
    number: '7.2',
    title: 'Karakteristik Polinom ve Katlı Kökler',
    shortSummary: '|A − λI| = 0 çözümü, benzerlikte değişmezlik, kübik kök bulma ve bağımsızlık.',
    pdfPages: 'PDF s. 196–210',
    blocks: [
      {
        type: 'heading',
        text: String.raw`$\det(A - \lambda I) = 0$ denklemi nereden geliyor?`,
      },
      {
        type: 'paragraph',
        text: String.raw`Bilinmeyen hem $\lambda$ hem $\mathbf{x}$ olduğu için $A\mathbf{x} = \lambda\mathbf{x}$ denklemini doğrudan çözemeyiz. Çözüm yolu harika bir cebirsel numaradır: önce $\lambda\mathbf{x} = \lambda I_n\mathbf{x}$ yazıp hepsini sol tarafa toplarız: **$(A - \lambda I_n)\mathbf{x} = \mathbf{0}$**. Şimdi biz bu homojen sistemin **sıfırdan farklı** bir $\mathbf{x}$ çözümüne sahip olmasını istiyoruz. Peki bir kare matris $M$ için $M\mathbf{x} = \mathbf{0}$ ne zaman sıfırdan farklı çözüm verir? Yalnızca $M$ terslenemiyorsa, yani **$\det(M) = 0$** ise!`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Karakteristik Matris, Polinom ve Denklem',
        body: [
          String.raw`$A$, $n \times n$ kare matris olsun. $A - \lambda I_n$ matrisine **karakteristik matris**, determinantına **karakteristik polinom** ve sıfıra eşitlenmesine **karakteristik denklem** denir:`,
        ],
        latex: String.raw`p(\lambda) = \det(A - \lambda I_n) = 0`,
      },
      {
        type: 'callout',
        kind: 'property',
        title: String.raw`$2 \times 2$ Matrisler İçin Hızlı Kısayol`,
        body: [
          String.raw`Her $2 \times 2$ matris için determinantı her seferinde uzun uzun açmana gerek yok:`,
          String.raw`**Mikro örnek:** $A = \begin{bmatrix} 2 & 3 \\ 1 & 4 \end{bmatrix}$ için $\operatorname{iz}(A) = 2 + 4 = 6$ ve $\det(A) = 8 - 3 = 5$. Hemen $\lambda^2 - 6\lambda + 5 = (\lambda - 5)(\lambda - 1) = 0 \implies \lambda_1 = 5, \lambda_2 = 1$!`,
        ],
        latex: String.raw`\lambda^2 - \operatorname{iz}(A)\,\lambda + \det(A) = 0`,
      },
      {
        type: 'callout',
        kind: 'tip',
        title: String.raw`$3 \times 3$ Kübik Polinomları Çarpanlarına Ayırma Stratejisi (PDF s. 206–210)`,
        body: [
          String.raw`1. **Önce sıfır veya üçgenlik ara:** Satır/sütununda çok sıfır varsa kofaktör açılımını o satır/sütundan yap; bazen $(\lambda - a)$ çarpanı hiç açmadan dışarı çıkar!`,
          String.raw`2. **Tam sayı bölenlerini dene:** Sabit terimin bölenlerini ($\pm 1, \pm 2, \dots$) yerine koyup bir kök ($\lambda_1$) bul.`,
          String.raw`3. **Polinom bölmesiyle indirge:** $p(\lambda)$’yı $(\lambda - \lambda_1)$’e bölüp kalan 2. derece denklemi çöz.`,
          String.raw`4. **Cebirsel katlılık:** Bir kök çarpanlarda $k$ kez görünüyorsa katlılığı $k$’dır ($1$: **basit**, $2$: **çift katlı**, $3$: **üç katlı**). Örneğin $p(\lambda) = (\lambda - 1)^3(\lambda + 2)^2(\lambda - 4)$’te $1$ üç katlı, $-2$ çift katlı, $4$ basittir.`,
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Önemli Teoremler (Benzerlik ve Lineer Bağımsızlık)',
        body: [
          String.raw`1. **Özdeğerler:** $A$ matrisinin özdeğerleri karakteristik polinomun (reel uzayda reel) kökleridir.`,
          String.raw`2. **Tabandan Bağımsızlık:** Benzer matrisler ($B = P^{-1}AP$) **aynı karakteristik polinoma** ve dolayısıyla aynı özdeğerlere sahiptir: $|A - \lambda I| = |PBP^{-1} - \lambda PP^{-1}| = |B - \lambda I|$.`,
          String.raw`3. **Bağımsızlık:** Bir $T : V_n \to V_n$ dönüşümünün **birbirinden farklı** $\lambda_1, \lambda_2, \dots, \lambda_k$ özdeğerlerine karşılık gelen $\mathbf{v}_1, \mathbf{v}_2, \dots, \mathbf{v}_k$ özvektörleri **lineer bağımsızdır**.`,
        ],
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Sık Yapılan İşaret Hatası',
        body: [
          String.raw`$A - \lambda I$ yazarken $\lambda$’yı **yalnızca esas köşegendeki** elemanlardan çıkar; köşegen dışı elemanlara dokunma! Ayrıca $2 \times 2$ kısayolunda $\operatorname{iz}(A)$’nın önündeki **eksi ($-$)** işaretini unutma ($\lambda^2 - \operatorname{iz}(A)\lambda + \det(A)$).`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch7-t2-ex-01',
        title: '3×3 Matriste Kübik Polinom ve Katlı Özdeğer Bulma',
        problem: String.raw`$$A = \begin{bmatrix} 2 & 1 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & -1 \end{bmatrix}$$ matrisinin karakteristik polinomunu, özdeğerlerini ve katlılıklarını bulunuz.`,
        steps: [
          String.raw`Esas köşegenden $\lambda$ çıkararak karakteristik matrisi yazarız: $A - \lambda I_3 = \begin{bmatrix} 2 - \lambda & 1 & 0 \\ 0 & 2 - \lambda & 0 \\ 0 & 0 & -1 - \lambda \end{bmatrix}$.`,
          String.raw`Köşegenin altındaki tüm elemanlar $0$ olduğundan $A - \lambda I_3$ bir **üst üçgen matristir**; dolayısıyla determinantı doğrudan köşegen elemanlarının çarpımına eşittir.`,
          String.raw`Karakteristik polinom ve denklemi yazarız: $p(\lambda) = (2 - \lambda)(2 - \lambda)(-1 - \lambda) = (2 - \lambda)^2(-1 - \lambda) = 0$.`,
          String.raw`Çarpanlardan kökleri ve katlılıklarını okuruz: $(2 - \lambda)^2 = 0 \implies \lambda = 2$ (**çift katlı**, katlılık $2$) ve $-1 - \lambda = 0 \implies \lambda = -1$ (**basit**, katlılık $1$).`,
        ],
        finalAnswer: '$p(\\lambda) = (2-\\lambda)^2(-1-\\lambda)$; $\\lambda = 2$ (çift katlı), $\\lambda = -1$ (basit).',
      },
    ],
    tryIt: [
      {
        id: 'ch7-t2-try-01',
        difficulty: 'Orta',
        prompt: String.raw`$$C = \begin{bmatrix} 3 & 2 \\ 1 & 4 \end{bmatrix}$$ matrisinin karakteristik polinomunu ve özdeğerlerini bulunuz. (Kontrol: $\lambda_1 + \lambda_2 = \operatorname{iz}(C)$ ve $\lambda_1\lambda_2 = \det(C)$.)`,
        steps: [
          String.raw`Karakteristik polinomu $p(\lambda) = \det(C - \lambda I_2)$ ile buluruz: $C - \lambda I_2 = \begin{bmatrix} 3 - \lambda & 2 \\ 1 & 4 - \lambda \end{bmatrix} \implies p(\lambda) = (3 - \lambda)(4 - \lambda) - 2(1) = (12 - 7\lambda + \lambda^2) - 2 = \lambda^2 - 7\lambda + 10$.`,
          String.raw`$p(\lambda) = 0$ denklemini çarpanlarına ayırırız (çarpımları $10$, toplamları $-7$ olan sayılar $-5$ ve $-2$): $(\lambda - 5)(\lambda - 2) = 0$.`,
          String.raw`Özdeğerleri okuruz: $\lambda_1 = 5$ ve $\lambda_2 = 2$.`,
          String.raw`Sağlama ($\operatorname{iz}$ ve $\det$ kuralları): $5 + 2 = 7 = 3 + 4 = \operatorname{iz}(C)$ ve $5 \cdot 2 = 10 = 12 - 2 = \det(C)$.`,
        ],
        answer: '$p(\\lambda) = \\lambda^2 - 7\\lambda + 10$; özdeğerler $\\lambda_1 = 5$, $\\lambda_2 = 2$.',
      },
    ],
  },
  {
    id: 'ch7-t3',
    chapterId: 'ch7',
    number: '7.3',
    title: 'Bir Matrisin Köşegenleştirilmesi',
    shortSummary: '5 adımlı algoritma, P⁻¹AP = D hesabı ve köşegenleştirilemeyen matris örnekleri.',
    pdfPages: 'PDF s. 211–233',
    blocks: [
      {
        type: 'heading',
        text: 'Köşegenleştirmek neden bu kadar işe yarar?',
      },
      {
        type: 'paragraph',
        text: String.raw`Bir $A$ matrisinin $100$. kuvvetini ($A^{100}$) doğrudan çarparak bulmak kâbus gibidir. Ama $A$’yı **$A = PDP^{-1}$** biçiminde yazabildiğimizde (yani **köşegenleştirdiğimizde**) aradaki $P^{-1}P = I$ çiftleri birbirini yok eder ve dev bir mucize gerçekleşir: **$A^k = P D^k P^{-1}$**! Köşegen bir matrisin kuvvetini almak ise yalnızca köşegendeki sayıların kuvvetini almaktan ibarettir.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Köşegenleştirilebilir Matris ve Kuvvet Formülü',
        body: [
          String.raw`$n \times n$ bir $A$ kare matrisi için $D = P^{-1}AP$ ifadesi bir **köşegen matris** olacak şekilde terslenebilir bir $P$ matrisi varsa $A$’ya **köşegenleştirilebilir** denir. $P$’nin sütunları lineer bağımsız özvektörler, $D$’nin esas köşegen elemanları ise **aynı sırayla** bu özvektörlere ait özdeğerlerdir.`,
        ],
        latex: String.raw`\begin{aligned}
\text{Köşegenleştirme:} &\quad D = P^{-1} A P \\
\text{Matrisi geri yazma:} &\quad A = P D P^{-1} \\
k\text{. kuvvet kısayolu:} &\quad A^k = P D^k P^{-1} = P\,\operatorname{diag}(\lambda_1^k, \dots, \lambda_n^k)\,P^{-1}
\end{aligned}`,
      },
      {
        type: 'callout',
        kind: 'property',
        title: '5 Adımlı Köşegenleştirme Algoritması',
        body: [
          String.raw`1. Karakteristik polinom $p(\lambda) = |A - \lambda I_n|$’i yaz.`,
          String.raw`2. $p(\lambda) = 0$ denkleminin köklerini (özdeğerleri) bul. (Reel kökler toplamda $n$ tane değilse reel olarak köşegenleştirilemez.)`,
          String.raw`3. Her $\lambda$ için $(A - \lambda I_n)\mathbf{x} = \mathbf{0}$ sistemini çözüp özuzayın baz vektörlerini (özvektörleri) bul.`,
          String.raw`4. Toplamda **$n$ adet lineer bağımsız özvektör** elde ediliyorsa $A$ köşegenleştirilebilir; edilmiyorsa **köşegenleştirilemez**.`,
          String.raw`5. Özvektörleri sütun yaparak $P = [\mathbf{v}_1 \mid \cdots \mid \mathbf{v}_n]$ matrisini oluştur ve $D$’nin köşegenine **aynı sırayla** $\lambda_1, \dots, \lambda_n$ yaz: $D = P^{-1}AP$.`,
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Farklı Reel Özdeğerler Teoremi (Garanti Kısayolu)',
        body: [
          String.raw`$n \times n$ bir $A$ matrisinin karakteristik polinomunun **$n$ adet birbirinden farklı reel kökü** varsa, farklı özdeğerlerin özvektörleri otomatik olarak bağımsız olacağından $A$ **kesinlikle köşegenleştirilebilir**! (Özuzay boyutlarını ayrı ayrı kıyaslaman gerekmez; yine de özvektörleri bulup $P$’ye dizmen gerekir.)`,
        ],
      },
      {
        type: 'heading',
        text: 'Katlı köklerde ne zaman başarısız olur? (Kayma matrisi)',
      },
      {
        type: 'paragraph',
        text: String.raw`Bir $\lambda$ özdeğerinin polinomdaki katlılığı $k$ (cebirsel katlılık), özuzayının boyutu ise $\dim E_\lambda$ (geometrik katlılık) olsun. Her zaman $1 \le \dim E_\lambda \le k$ geçerlidir; köşegenleştirilebilmek için **her katlı özdeğerde eşitlik ($\dim E_\lambda = k$)** şarttır. Örneğin $S = \begin{bmatrix} 2 & 1 \\ 0 & 2 \end{bmatrix}$ matrisinde $\lambda = 2$ çift katlıdır ($k = 2$). Ancak $(S - 2I)\mathbf{x} = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \mathbf{0}$ yalnızca $x_2 = 0$ verir; yani $E_2 = \operatorname{span}\{(1, 0)\}$ olup **$\dim E_2 = 1 < 2$**’dir. Geometrik olarak bu bir *kayma (shear)* dönüşümüdür: $x$-ekseni dışında tüm yönler eğilir, $\mathbb{R}^2$’yi gerecek 2 bağımsız özvektör bulunmadığından **köşegenleştirilemez**.`,
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Sınavda Sıra Eşleşmesi Uyarısı',
        body: [
          String.raw`1. **Sütun sırası = köşegen sırası:** $P = [\mathbf{v}_1 \mid \mathbf{v}_2]$ yazdıysan $D = \begin{bmatrix} \lambda_1 & 0 \\ 0 & \lambda_2 \end{bmatrix}$ olur. Sütunları değiştirirsen $D$’nin köşegen elemanları da aynı şekilde yer değiştirir!`,
          String.raw`2. **Hızlı sağlama:** $P^{-1}$ almadan önce **$AP = PD$** eşitliğini kontrol et (her $j$. sütun için $A\mathbf{v}_j = \lambda_j \mathbf{v}_j$!). Bu çok daha hızlıdır ve hatayı anında yakalar.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch7-t3-ex-01',
        title: '2×2 Matrisi Köşegenleştirme',
        problem: String.raw`$$A = \begin{bmatrix} 1 & 4 \\ 2 & 3 \end{bmatrix}$$ matrisini köşegenleştirip $P$ ve $D = P^{-1}AP$ matrislerini bulunuz.`,
        steps: [
          String.raw`Önce $\det(A - \lambda I_2) = 0$ denklemini çözeriz: $(1 - \lambda)(3 - \lambda) - 4(2) = (3 - 4\lambda + \lambda^2) - 8 = \lambda^2 - 4\lambda - 5 = (\lambda - 5)(\lambda + 1) = 0$. İki farklı reel kök çıktığından ($\lambda_1 = 5$, $\lambda_2 = -1$) $A$ kesinlikle köşegenleştirilebilir.`,
          String.raw`$\lambda_1 = 5$ için özvektör: $(A - 5I)\mathbf{x} = \begin{bmatrix} -4 & 4 \\ 2 & -2 \end{bmatrix}\mathbf{x} = \mathbf{0} \implies -4x_1 + 4x_2 = 0 \implies x_1 = x_2$. $x_2 = 1$ seçersek $\mathbf{v}_1 = (1, 1)$.`,
          String.raw`$\lambda_2 = -1$ için özvektör: $(A + I)\mathbf{x} = \begin{bmatrix} 2 & 4 \\ 2 & 4 \end{bmatrix}\mathbf{x} = \mathbf{0} \implies 2x_1 + 4x_2 = 0 \implies x_1 = -2x_2$. $x_2 = 1$ seçersek $\mathbf{v}_2 = (-2, 1)$.`,
          String.raw`Özvektörleri sütun yaparak $P$’yi kurarız: $P = \begin{bmatrix} 1 & -2 \\ 1 & 1 \end{bmatrix}$. $\det(P) = 1(1) - (-2)(1) = 3 \ne 0$ olduğundan $P^{-1} = \frac{1}{3}\begin{bmatrix} 1 & 2 \\ -1 & 1 \end{bmatrix}$.`,
          String.raw`Önce $AP$ çarpımını yaparız: $AP = \begin{bmatrix} 1 & 4 \\ 2 & 3 \end{bmatrix}\begin{bmatrix} 1 & -2 \\ 1 & 1 \end{bmatrix} = \begin{bmatrix} 5 & 2 \\ 5 & -1 \end{bmatrix}$.`,
          String.raw`Soldan $P^{-1}$ ile çarparız: $D = P^{-1}AP = \frac{1}{3}\begin{bmatrix} 1 & 2 \\ -1 & 1 \end{bmatrix}\begin{bmatrix} 5 & 2 \\ 5 & -1 \end{bmatrix} = \frac{1}{3}\begin{bmatrix} 15 & 0 \\ 0 & -3 \end{bmatrix} = \begin{bmatrix} 5 & 0 \\ 0 & -1 \end{bmatrix}$ (köşegen sırası $P$’deki sütun sırasıyla birebir eşleşir!).`,
        ],
        finalAnswer: String.raw`$P = \begin{bmatrix} 1 & -2 \\ 1 & 1 \end{bmatrix}$, $D = \begin{bmatrix} 5 & 0 \\ 0 & -1 \end{bmatrix}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch7-t3-try-01',
        difficulty: 'Orta',
        prompt: String.raw`$$N = \begin{bmatrix} 4 & 3 \\ 0 & 4 \end{bmatrix}$$ matrisi köşegenleştirilebilir mi? Gerekçesini gösteriniz.`,
        steps: [
          String.raw`$N$ üst üçgen bir matris olduğundan özdeğerleri köşegen elemanlarıdır: $\lambda_1 = \lambda_2 = 4$ (çift katlı kök, cebirsel katlılık $k = 2$).`,
          String.raw`Özuzayı bulmak için $(N - 4I)\mathbf{x} = \mathbf{0}$ sistemini çözeriz: $\begin{bmatrix} 0 & 3 \\ 0 & 0 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}$. İlk satır $3x_2 = 0 \implies x_2 = 0$ verir; $x_1 = t \in \mathbb{R}$ serbesttir.`,
          String.raw`Özuzay $E_4 = \{t(1, 0) \mid t \in \mathbb{R}\}$ olduğu için geometrik katlılık $\dim E_4 = 1$’dir.`,
          String.raw`$\dim E_4 = 1 < 2 = k$ olduğundan $P$’yi kuracak $2$ lineer bağımsız özvektör yoktur; dolayısıyla $N$ **köşegenleştirilemez**.`,
        ],
        answer: 'Hayır, köşegenleştirilemez ($\\dim E_4 = 1 < 2$).',
      },
    ],
  },
  {
    id: 'ch7-t4',
    chapterId: 'ch7',
    number: '7.4',
    title: 'Simetrik Matrisler ve Özdeğer Özellikleri',
    shortSummary: 'Simetrik matris teoremi (reel kök, dik özvektörler) ve temel özdeğer özellikleri.',
    pdfPages: 'PDF s. 234–239',
    blocks: [
      {
        type: 'heading',
        text: 'Lineer cebirin en uslu matrisleri: simetrik matrisler',
      },
      {
        type: 'paragraph',
        text: String.raw`Sıradan bir matrisin karmaşık özdeğerleri olabilir, özvektörleri eğik açılarla kesişebilir ya da katlı kök yüzünden hiç köşegenleştirilemeyebilir. Ama bir reel matris **simetrik** ($A^T = A$) ise bu dertlerin **hiçbiri yaşanmaz**: kökleri hep reeldir, farklı özdeğerlerin özvektörleri birbirine dimdiktir ve katlı köklerde bile her zaman tam sayıda bağımsız özvektör çıkar!`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Simetrik Matrislerin Köşegenleştirilmesi',
        body: [
          String.raw`$A = [a_{ij}]_{n\times n}$ bir reel **simetrik matris** ($A^T = A$) ise her zaman köşegenleştirilebilir ve şu güçlü özellikler sağlanır:`,
          String.raw`1. Karakteristik polinomunun **bütün kökleri reeldir**.`,
          String.raw`2. Farklı özdeğerlere karşılık gelen özvektörleri birbirine **ortogonaldir (diktir)**.`,
          String.raw`3. Her **$k$ katlı** özdeğerin tam olarak **$k$ adet lineer bağımsız özvektörü** vardır ($\dim E_\lambda = k$; geometrik katlılık = cebirsel katlılık).`,
          String.raw`4. $P^{-1}AP$ matrisi köşegen olup köşegen elemanları $A$’nın özdeğerleridir; özvektörler **ortonormal** seçildiğinde $P$ ortogonal bir matris olur ve ters almaya gerek kalmadan **$P^{-1} = P^T$** ($P^T A P = D$) sağlanır!`,
        ],
      },
      {
        type: 'heading',
        text: 'Ortogonal köşegenleştirme mikro örneği',
      },
      {
        type: 'paragraph',
        text: String.raw`$A = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$ simetriktir ($A^T = A$). Özdeğerleri $\lambda_1 = 1$ ve $\lambda_2 = -1$, özvektörleri $\mathbf{v}_1 = (1, 1)$ ve $\mathbf{v}_2 = (-1, 1)$’dir. Gerçekten $\langle \mathbf{v}_1, \mathbf{v}_2 \rangle = -1 + 1 = 0$! Her ikisini $\sqrt{2}$’ye bölüp sütun yaparsak $P = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix}$ elde edilir. Bu matris için $P^T P = I$ yani $P^{-1} = P^T$’dir ve $P^T A P = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$ doğrudan köşegen çıkar.`,
      },
      {
        type: 'table',
        headers: ['Altın Kural (PDF s. 239)', 'Kısa Sezgisel Neden'],
        rows: [
          ['Üçgen matrisin özdeğerleri köşegen elemanlarıdır.', String.raw`$A - \lambda I$ de üçgen kalır; determinantı direkt köşegen çarpımıdır.`],
          [String.raw`$A$ ve $A^T$ aynı özdeğerlere sahiptir.`, String.raw`$\det(A^T - \lambda I) = \det((A - \lambda I)^T) = \det(A - \lambda I)$.`],
          [String.raw`Nilpotent matrisin ($A^q = 0$) tek özdeğeri $\lambda = 0$’dır.`, String.raw`$A\mathbf{x} = \lambda\mathbf{x} \implies \mathbf{0} = A^q\mathbf{x} = \lambda^q\mathbf{x}$; $\mathbf{x}\ne\mathbf{0}$ ise $\lambda = 0$.`],
          [String.raw`$\det(A) = \prod \lambda_i$ ve $\operatorname{iz}(A) = \sum \lambda_i$ ($\mathbb{C}$ üzerinde).`, String.raw`$p(\lambda) = \prod(\lambda_i - \lambda)$ açılımının sabit terimi ve baş altı katsayısı.`],
          [String.raw`$A$ singülerdir $\iff \lambda = 0$ bir özdeğerdir.`, String.raw`$\det(A) = 0 \iff A\mathbf{x} = \mathbf{0}$ sıfırdan farklı çözüm verir.`],
          [String.raw`$A$ köşegenleştirilebilirse $A^T$ ve $A^n$ ($n\in\mathbb{N}$) de öyledir.`, String.raw`$A = PDP^{-1} \implies A^n = PD^nP^{-1}$ ve $A^T = (P^{-1})^T D P^T$.`],
        ],
      },
      {
        type: 'callout',
        kind: 'correction',
        title: String.raw`Neden "$\mathbb{C}$ Üzerinde" Diyoruz?`,
        body: [
          String.raw`$\det(A) = \prod \lambda_i$ ve $\operatorname{iz}(A) = \sum \lambda_i$ kuralları, karakteristik polinomun **$\mathbb{C}$ üzerindeki tüm köklerini** (katlılıklarıyla birlikte) saydığımızda her zaman istisnasız tutar. Örneğin $90^\circ$ döndürme matrisi $R = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$ için $p(\lambda) = \lambda^2 + 1 = 0$’dır; **reel kök yoktur**, ama karmaşık kökler $\lambda_1 = i$ ve $\lambda_2 = -i$’dir. Kontrol edelim: $\lambda_1 + \lambda_2 = i - i = 0 = \operatorname{iz}(R)$ ve $\lambda_1 \lambda_2 = -i^2 = 1 = \det(R)$!`,
        ],
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Hızlı Sınav Tarama Listesi',
        body: [
          String.raw`1. **$\det(A)$ ve $\operatorname{iz}(A)$ ile sağlamayı alışkanlık yap:** Özdeğerleri bulduğun an toplamlarını iz ile, çarpımlarını determinant ile karşılaştır.`,
          String.raw`2. **Simetrik matriste katlı kök çıkarsa:** Aynı özuzay içinde iki bağımsız özvektör bulduğunda bunların otomatik dik olması şart değildir; ortonormal $P$ istenirse o özuzayın içinde **Gram-Schmidt** uygulamalısın!`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch7-t4-ex-01',
        title: 'Simetrik Matrisin Ortogonal Özvektörleri',
        problem: String.raw`$$S = \begin{bmatrix} 2 & 2 \\ 2 & 5 \end{bmatrix}$$ simetrik matrisinin özdeğerlerini ve özvektörlerini bulup özvektörlerin birbirine dik olduğunu doğrulayınız.`,
        steps: [
          String.raw`Karakteristik denklemi çözeriz: $|S - \lambda I_2| = (2 - \lambda)(5 - \lambda) - 2(2) = (10 - 7\lambda + \lambda^2) - 4 = \lambda^2 - 7\lambda + 6 = (\lambda - 6)(\lambda - 1) = 0$. Simetrik matris teoremine uygun olarak her iki kök ($\lambda_1 = 6$, $\lambda_2 = 1$) reeldir.`,
          String.raw`$\lambda_1 = 6$ için özvektör: $(S - 6I)\mathbf{x} = \begin{bmatrix} -4 & 2 \\ 2 & -1 \end{bmatrix}\mathbf{x} = \mathbf{0} \implies 2x_1 - x_2 = 0 \implies x_2 = 2x_1$. $x_1 = 1$ seçersek $\mathbf{v}_1 = (1, 2)$.`,
          String.raw`$\lambda_2 = 1$ için özvektör: $(S - I)\mathbf{x} = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}\mathbf{x} = \mathbf{0} \implies x_1 + 2x_2 = 0 \implies x_1 = -2x_2$. $x_2 = 1$ seçersek $\mathbf{v}_2 = (-2, 1)$.`,
          String.raw`Diklik kontrolü (standart nokta çarpım): $\langle \mathbf{v}_1, \mathbf{v}_2 \rangle = 1(-2) + 2(1) = -2 + 2 = 0$.`,
          String.raw`İç çarpım sıfır çıktığından $\mathbf{v}_1 \perp \mathbf{v}_2$ — simetrik matrisin farklı özdeğerlerine ait özvektörlerin dik olduğu doğrulanır.`,
        ],
        finalAnswer: String.raw`$\lambda_1 = 6 \to (1, 2)$, $\lambda_2 = 1 \to (-2, 1)$; $\langle \mathbf{v}_1, \mathbf{v}_2 \rangle = 0$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch7-t4-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Bir $3 \times 3$ matrisin özdeğerleri $\lambda_1 = 2$, $\lambda_2 = -3$, $\lambda_3 = 5$ ise $\det(A)$, $\operatorname{iz}(A)$ ve $A$’nın terslenebilir olup olmadığını bulunuz.`,
        steps: [
          String.raw`Özdeğer çarpımı kuralı ($\det(A) = \prod \lambda_i$, $\mathbb{C}$ üzerinde) gereği: $\det(A) = 2 \cdot (-3) \cdot 5 = -30$.`,
          String.raw`Özdeğer toplamı kuralı ($\operatorname{iz}(A) = \sum \lambda_i$, $\mathbb{C}$ üzerinde) gereği: $\operatorname{iz}(A) = 2 + (-3) + 5 = 4$.`,
          String.raw`Bir kare matrisin terslenebilir (regüler) olması için gerek ve yeter koşul $\lambda = 0$’ın özdeğer olmamasıdır (eşdeğer olarak $\det(A) \ne 0$).`,
          String.raw`Özdeğerler $2, -3, 5$ arasında $0$ bulunmadığından ($\det(A) = -30 \ne 0$) $A$ **terslenebilirdir (regülerdir)**.`,
        ],
        answer: '$\\det(A) = -30$, $\\operatorname{iz}(A) = 4$; terslenebilirdir.',
      },
    ],
  },
];
