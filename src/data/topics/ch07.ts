import type { TopicContent } from '../../types/curriculum';

export const CH07_TOPICS: TopicContent[] = [
  {
    id: 'ch7-t1',
    chapterId: 'ch7',
    number: '7.1',
    title: 'Özdeğer, Özvektör ve Özuzay',
    shortSummary: 'T(x) = λx denklemi, değişmez doğrultu sezgisi, özuzay alt uzayı ispatı ve köşegenleştirme ölçütü.',
    pdfPages: 'PDF s. 191–195',
    blocks: [
      {
        type: 'heading',
        text: 'Döndürmeyen özel doğrultular: değişmez doğru sezgisi',
      },
      {
        type: 'paragraph',
        text: String.raw`Bir $A$ kare matrisini düzlemdeki vektörlere uyguladığımızda çoğu vektör hem uzunluğunu kaybeder ya da kazanır hem de çıktığı doğrudan saparak başka bir doğrultuya döner. Oysa bazı özel doğrultular vardır ki $A$ bu doğrultular üzerindeki vektörlere etki ettiğinde onları döndürmez; sonuç vektörü aynı doğru üzerinde kalır, yalnızca bir $\lambda$ reel sayısı kadar uzar, kısalır, yön tersine çevrilir ya da sıfıra indirgenir. Bu değişmez doğrular üzerindeki sıfır dışı vektörlere özvektör, ölçekleme çarpanına ise özdeğer denir.`,
      },
      {
        type: 'diagram',
        diagramId: 'eigenvector-invariant-line',
        caption: String.raw`Değişmez doğru geometrisi: $A\mathbf{v} = \lambda\mathbf{v}$ sağlayan bir özvektör dönüşüm sonrasında aynı $\operatorname{span}\{\mathbf{v}\}$ doğrusu üzerinde kalır; sıradan bir $\mathbf{w}$ vektörü ise bu doğrudan sapar.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Özdeğer ve Özvektör',
        body: [
          String.raw`$V$ bir vektör uzayı ve $T : V \to V$ bir lineer dönüşüm olsun. $V$ içinde sıfırdan farklı bir $\mathbf{x} \ne \mathbf{0}$ vektörü için $T(\mathbf{x}) = \lambda\mathbf{x}$ eşitliğini sağlayan $\lambda$ skaleri $T$ dönüşümünün bir özdeğeri, $\mathbf{x}$ vektörü ise $\lambda$ özdeğerine karşılık gelen bir özvektörüdür.`,
          String.raw`Aynı tanım $n \times n$ bir $A$ kare matrisi için $A\mathbf{x} = \lambda\mathbf{x}$ ($\mathbf{x} \ne \mathbf{0}$) şeklinde yazılır.`,
        ],
        latex: String.raw`\begin{aligned}
\text{Lineer dönüşüm için:} &\quad T(\mathbf{x}) = \lambda\mathbf{x} \qquad (\mathbf{x} \ne \mathbf{0}) \\
\text{Kare matris için:} &\quad A\mathbf{x} = \lambda\mathbf{x} \qquad (\mathbf{x} \ne \mathbf{0})
\end{aligned}`,
      },
      {
        type: 'table',
        headers: [String.raw`$\lambda$ Aralığı`, 'Özvektör Üzerindeki Geometrik Etki'],
        rows: [
          [String.raw`$\lambda > 1$`, 'Aynı yönde uzatır.'],
          [String.raw`$0 < \lambda < 1$`, 'Aynı yönde kısaltır.'],
          [String.raw`$\lambda = 1$`, 'Vektörü olduğu gibi sabit bırakır.'],
          [String.raw`$\lambda = 0$`, String.raw`Sıfır vektörüne indirger ($\mathbf{x} \in \text{Çek}(A)$).`],
          [String.raw`$-1 < \lambda < 0$`, String.raw`Zıt yöne çevirip $|\lambda|$ oranında kısaltır.`],
          [String.raw`$\lambda = -1$`, 'Orijine göre zıt yöne yansıtır (uzunluk korunur).'],
          [String.raw`$\lambda < -1$`, String.raw`Zıt yöne çevirip $|\lambda|$ oranında uzatır.`],
        ],
        caption: String.raw`Örnek: $M = \begin{bmatrix} 3 & 0 \\ 0 & -1 \end{bmatrix}$ matrisi $(1, 0)$ vektörünü $(3, 0) = 3(1, 0)$’a uzatır ($\lambda = 3$) ve $(0, 1)$ vektörünü $(0, -1) = -1(0, 1)$’e çevirir ($\lambda = -1$). Ancak $(1, 1)$ vektörü $(3, -1)$’e gittiği için kendi doğrultusundan sapar ve özvektör değildir.`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: String.raw`Neden $\mathbf{x} = \mathbf{0}$ Yasaktır ama $\lambda = 0$ Geçerlidir?`,
        body: [
          String.raw`Eğer sıfır vektörüne özvektör olarak izin verilseydi, her $A$ matrisi ve her $\lambda$ skaleri için $A\mathbf{0} = \mathbf{0} = \lambda\mathbf{0}$ eşitliği kendiliğinden doğru olurdu; bu durumda her sayı her matrisin özdeğeri haline gelir ve kavram ayırt ediciliğini yitirirdi. Bu nedenle tanımda $\mathbf{x} \ne \mathbf{0}$ şartı zorunludur.`,
          String.raw`Buna karşılık $\lambda = 0$ tamamen geçerli bir özdeğerdir: $A\mathbf{x} = \mathbf{0}$ homojen sisteminin sıfırdan farklı bir $\mathbf{x}$ çözümü varsa (yani $\text{Çek}(A) \ne \{\mathbf{0}\}$, eşdeğer olarak $\det(A) = 0$), $\lambda = 0$ gerçek bir özdeğerdir ve çekirdekteki her sıfır dışı vektör ona karşılık gelen bir özvektördür.`,
        ],
      },
      {
        type: 'heading',
        text: 'Özuzay ($E_\lambda$) ve alt uzay olma ispatı',
      },
      {
        type: 'paragraph',
        text: String.raw`Bir $\lambda$ özdeğerine karşılık gelen bir $\mathbf{x}$ özvektörü bulunduğunda, bu vektörün her sıfır dışı $c\mathbf{x}$ katı da $A(c\mathbf{x}) = c(A\mathbf{x}) = c(\lambda\mathbf{x}) = \lambda(c\mathbf{x})$ eşitliğini sağladığından aynı özdeğerin bir özvektörüdür. Yani özvektörler tekil değil, bütün bir değişmez alt uzayı doldurur. Bu kümenin alt uzay yapısına kavuşması için sıfır vektörünü de içine eklediğimizde özuzayı elde ederiz; yine de sıfır vektörü bir alt uzay elemanı olarak $E_\lambda$ içindedir ama tanım gereği özvektör olarak adlandırılmaz.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: String.raw`Özuzay $E_\lambda = \text{Çek}(A - \lambda I_n)$ Bir Alt Uzaydır`,
        body: [
          String.raw`Bir $A$ ($n \times n$) matrisi ve bir $\lambda$ skaleri için $E_\lambda = \{\mathbf{x} \in \mathbb{R}^n \mid A\mathbf{x} = \lambda\mathbf{x}\}$ kümesi $\mathbb{R}^n$’in bir alt vektör uzayıdır. İspat için üç alt uzay koşulu doğrudan kontrol edilir:`,
          String.raw`1. Sıfır vektörü: $A\mathbf{0} = \mathbf{0} = \lambda\mathbf{0}$ olduğundan $\mathbf{0} \in E_\lambda$.`,
          String.raw`2. Toplamaya kapalılık: $\mathbf{u}, \mathbf{v} \in E_\lambda$ ise $A\mathbf{u} = \lambda\mathbf{u}$ ve $A\mathbf{v} = \lambda\mathbf{v}$ yazılır; matris çarpımının doğrusallığından $A(\mathbf{u} + \mathbf{v}) = A\mathbf{u} + A\mathbf{v} = \lambda\mathbf{u} + \lambda\mathbf{v} = \lambda(\mathbf{u} + \mathbf{v})$, dolayısıyla $\mathbf{u} + \mathbf{v} \in E_\lambda$.`,
          String.raw`3. Skaler çarpmaya kapalılık: $\mathbf{u} \in E_\lambda$ ve $c \in \mathbb{R}$ için $A(c\mathbf{u}) = c(A\mathbf{u}) = c(\lambda\mathbf{u}) = \lambda(c\mathbf{u})$, dolayısıyla $c\mathbf{u} \in E_\lambda$.`,
        ],
      },
      {
        type: 'formula',
        latex: String.raw`E_\lambda = \text{Çek}(A - \lambda I_n) = \{\mathbf{x} \in \mathbb{R}^n \mid (A - \lambda I_n)\mathbf{x} = \mathbf{0}\}`,
        caption: String.raw`$A\mathbf{x} = \lambda\mathbf{x}$ denklemini $(A - \lambda I_n)\mathbf{x} = \mathbf{0}$ biçiminde yeniden yazdığımızda $E_\lambda$, homojen bir lineer sistemin çözüm uzayı (yani çekirdek) olarak ortaya çıkar.`,
      },
      {
        type: 'heading',
        text: 'Klasik geometrik ve fonksiyonel örnekler',
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'İzdüşüm, Yansıma ve Türev Operatörü',
        body: [
          String.raw`1. $x$-eksenine dik izdüşüm $P(x, y) = (x, 0)$: $x$-eksenindeki vektörler değişmeden kalır ($\lambda = 1$), $y$-eksenindeki vektörler sıfıra indirgenir ($\lambda = 0$).`,
          String.raw`2. $y = x$ doğrusuna göre yansıma $R(x, y) = (y, x)$: $(1, 1)$ doğrusu sabit kalır ($\lambda = 1$), $(-1, 1)$ doğrusu zıt yöne çevrilir ($\lambda = -1$).`,
          String.raw`3. Birim dönüşüm $I(\mathbf{x}) = \mathbf{x}$: Tek özdeğer $\lambda = 1$’dir; sıfır dışı her vektör bir özvektördür.`,
          String.raw`4. Türev operatörü $D(f) = f'$: $D(e^{kx}) = ke^{kx}$ eşitliği $e^{kx}$ fonksiyonunun $\lambda = k$ özdeğerine ait bir özfonksiyon (özvektör) olduğunu gösterir.`,
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Köşegenleştirilebilirlik için Temel Kriter',
        body: [
          String.raw`$V$ sonlu boyutlu bir vektör uzayı ve $T : V \to V$ bir lineer dönüşüm olsun. $T$’nin uygun bir tabana göre matrisinin köşegen matris olması için gerek ve yeter koşul, $T$’nin özvektörlerinden oluşan bir kümenin $V$ için bir taban teşkil etmesidir. Bölüm 7.3’te bu kriteri somut matris algoritmasına dönüştüreceğiz.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch7-t1-ex-01',
        title: 'Verilen Vektörlerin Özvektör Olup Olmadığını Sınama',
        problem: String.raw`$$A = \begin{bmatrix} 4 & 1 \\ 2 & 3 \end{bmatrix}$$ matrisi için $\mathbf{v}_1 = (1, 1)$, $\mathbf{v}_2 = (1, 0)$ ve $\mathbf{v}_3 = (1, -2)$ vektörlerinin özvektör olup olmadığını belirleyiniz.`,
        steps: [
          String.raw`Sıfırdan farklı bir $\mathbf{v}$ vektörünün özvektör olması için $A\mathbf{v} = \lambda\mathbf{v}$ eşitliğini sağlayan bir $\lambda$ reel sayısı bulunmalıdır; yani çıktı vektörü girdi vektörünün skaler bir katı olmalıdır.`,
          String.raw`$\mathbf{v}_1 = (1, 1)$ için: $A\mathbf{v}_1 = \begin{bmatrix} 4 & 1 \\ 2 & 3 \end{bmatrix}\begin{bmatrix} 1 \\ 1 \end{bmatrix} = \begin{bmatrix} 5 \\ 5 \end{bmatrix} = 5\begin{bmatrix} 1 \\ 1 \end{bmatrix} = 5\mathbf{v}_1$. Özdeğer $\lambda = 5$ olarak bulunur; $\mathbf{v}_1$ bir özvektördür.`,
          String.raw`$\mathbf{v}_2 = (1, 0)$ için: $A\mathbf{v}_2 = \begin{bmatrix} 4 & 1 \\ 2 & 3 \end{bmatrix}\begin{bmatrix} 1 \\ 0 \end{bmatrix} = \begin{bmatrix} 4 \\ 2 \end{bmatrix}$. Bu vektör $\lambda\begin{bmatrix} 1 \\ 0 \end{bmatrix} = \begin{bmatrix} \lambda \\ 0 \end{bmatrix}$ biçiminde yazılamaz ($2 \ne 0$); dolayısıyla $\mathbf{v}_2$ özvektör değildir.`,
          String.raw`$\mathbf{v}_3 = (1, -2)$ için: $A\mathbf{v}_3 = \begin{bmatrix} 4 & 1 \\ 2 & 3 \end{bmatrix}\begin{bmatrix} 1 \\ -2 \end{bmatrix} = \begin{bmatrix} 4 - 2 \\ 2 - 6 \end{bmatrix} = \begin{bmatrix} 2 \\ -4 \end{bmatrix} = 2\begin{bmatrix} 1 \\ -2 \end{bmatrix} = 2\mathbf{v}_3$. Özdeğer $\lambda = 2$ çıkar; $\mathbf{v}_3$ bir özvektördür.`,
        ],
        finalAnswer: String.raw`$\mathbf{v}_1 = (1, 1)$ özvektördür ($\lambda = 5$), $\mathbf{v}_2 = (1, 0)$ özvektör değildir, $\mathbf{v}_3 = (1, -2)$ özvektördür ($\lambda = 2$).`,
      },
      {
        id: 'ch7-t1-ex-02',
        title: String.raw`$\lambda = 0$ Özdeğeri ve İki Özuzay Hesabı`,
        problem: String.raw`$$A = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}$$ matrisinin $\lambda = 2$ ve $\lambda = 0$ özdeğerlerine karşılık gelen özuzaylarını ($E_2$ ve $E_0$) ve birer bazlarını bulunuz.`,
        steps: [
          String.raw`$\lambda = 2$ için $A - 2I_2 = \begin{bmatrix} 1 - 2 & 1 \\ 1 & 1 - 2 \end{bmatrix} = \begin{bmatrix} -1 & 1 \\ 1 & -1 \end{bmatrix}$ matrisini kurarız. Homojen sistem $(A - 2I_2)\mathbf{x} = \mathbf{0}$ her iki satırda $-x_1 + x_2 = 0$, yani $x_1 = x_2$ denklemini verir.`,
          String.raw`$x_2 = t \in \mathbb{R}$ serbest değişkeniyle $E_2 = \{t(1, 1) \mid t \in \mathbb{R}\} = \operatorname{span}\{(1, 1)\}$ bulunur. Sağlama: $A(1, 1) = (2, 2) = 2(1, 1)$.`,
          String.raw`$\lambda = 0$ için $A - 0I_2 = A = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}$ olur. $(A - 0I_2)\mathbf{x} = \mathbf{0}$ sistemi $x_1 + x_2 = 0 \implies x_1 = -x_2$ koşulunu verir.`,
          String.raw`$x_2 = s \in \mathbb{R}$ seçersek $E_0 = \{s(-1, 1) \mid s \in \mathbb{R}\} = \operatorname{span}\{(-1, 1)\}$ elde edilir. $\text{Çek}(A) \ne \{\mathbf{0}\}$ olduğundan $\lambda = 0$ geçerli bir özdeğerdir ve $E_0$ bazı $\{(-1, 1)\}$ kümesidir. Sağlama: $A(-1, 1) = (0, 0) = 0(-1, 1)$.`,
        ],
        finalAnswer: String.raw`$E_2 = \operatorname{span}\{(1, 1)\}$ (baz $\{(1, 1)\}$), $E_0 = \operatorname{span}\{(-1, 1)\}$ (baz $\{(-1, 1)\}$).`,
      },
      {
        id: 'ch7-t1-ex-03',
        title: String.raw`$\mathbb{R}^3$’te İki Boyutlu Bir Özuzay (Düzlem) Bulma`,
        problem: String.raw`$$C = \begin{bmatrix} 3 & -1 & 1 \\ 1 & 1 & 1 \\ 1 & -1 & 3 \end{bmatrix}$$ matrisinin $\lambda = 2$ özdeğerine karşılık gelen özuzayını ($E_2$) ve bir bazını belirleyiniz.`,
        steps: [
          String.raw`Köşegen elemanlarından $2$ çıkararak $C - 2I_3$ matrisini oluştururuz: $C - 2I_3 = \begin{bmatrix} 1 & -1 & 1 \\ 1 & -1 & 1 \\ 1 & -1 & 1 \end{bmatrix}$.`,
          String.raw`Üç satırın tamamı aynı olduğu için $(C - 2I_3)\mathbf{x} = \mathbf{0}$ sistemi tek bir bağımsız denkleme indirgenir: $x_1 - x_2 + x_3 = 0 \implies x_1 = x_2 - x_3$.`,
          String.raw`İki serbest değişkenimiz vardır: $x_2 = s$ ve $x_3 = t$ ($s, t \in \mathbb{R}$). Çözüm vektörü $\mathbf{x} = (s - t,\; s,\; t) = s(1, 1, 0) + t(-1, 0, 1)$ biçiminde ayrıştırılır.`,
          String.raw`$(1, 1, 0)$ ve $(-1, 0, 1)$ vektörleri birbirinin katı olmadığından lineer bağımsızdır ve $\mathbb{R}^3$ içinde orijinden geçen bir düzlemi gererler ($\dim E_2 = 2$). Sağlama: $C(1, 1, 0) = (2, 2, 0) = 2(1, 1, 0)$ ve $C(-1, 0, 1) = (-2, 0, 2) = 2(-1, 0, 1)$.`,
        ],
        finalAnswer: String.raw`$E_2 = \operatorname{span}\{(1, 1, 0), (-1, 0, 1)\}$, baz $\{(1, 1, 0), (-1, 0, 1)\}$ ($\dim E_2 = 2$).`,
      },
    ],
    tryIt: [
      {
        id: 'ch7-t1-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$$B = \begin{bmatrix} 2 & -3 \\ 1 & -2 \end{bmatrix}$$ matrisi için $\lambda = 1$ özdeğerine karşılık gelen özuzayı ($E_1$) bulunuz.`,
        steps: [
          String.raw`$E_1 = \text{Çek}(B - I_2)$ olduğundan köşegenden $1$ çıkarırız: $B - I_2 = \begin{bmatrix} 1 & -3 \\ 1 & -3 \end{bmatrix}$.`,
          String.raw`$(B - I_2)\mathbf{x} = \mathbf{0}$ sistemi $x_1 - 3x_2 = 0 \implies x_1 = 3x_2$ verir.`,
          String.raw`$x_2 = t \in \mathbb{R}$ seçilirse $\mathbf{x} = (3t, t) = t(3, 1)$ olur. Sağlama: $B(3, 1) = (6 - 3, 3 - 2) = (3, 1) = 1(3, 1)$.`,
        ],
        answer: String.raw`$E_1 = \{t(3, 1) \mid t \in \mathbb{R}\}$; özuzay bazı $\{(3, 1)\}$.`,
      },
      {
        id: 'ch7-t1-try-02',
        difficulty: 'Temel',
        prompt: String.raw`$$A = \begin{bmatrix} 5 & 4 \\ 1 & 2 \end{bmatrix}$$ matrisi için $\mathbf{u} = (2, -1)$ ve $\mathbf{w} = (1, -1)$ vektörlerinden hangisi özvektördür? Özdeğerini bulunuz.`,
        steps: [
          String.raw`$\mathbf{u}$ için çarpım: $A\mathbf{u} = \begin{bmatrix} 5 & 4 \\ 1 & 2 \end{bmatrix}\begin{bmatrix} 2 \\ -1 \end{bmatrix} = \begin{bmatrix} 6 \\ 0 \end{bmatrix}$. İkinci bileşen $0$ olup $\mathbf{u}$’nun ikinci bileşeni $-1 \ne 0$ olduğundan skaler kat ilişkisi yoktur; $\mathbf{u}$ özvektör değildir.`,
          String.raw`$\mathbf{w}$ için çarpım: $A\mathbf{w} = \begin{bmatrix} 5 & 4 \\ 1 & 2 \end{bmatrix}\begin{bmatrix} 1 \\ -1 \end{bmatrix} = \begin{bmatrix} 5 - 4 \\ 1 - 2 \end{bmatrix} = \begin{bmatrix} 1 \\ -1 \end{bmatrix} = 1\cdot\mathbf{w}$.`,
          String.raw`Dolayısıyla $\mathbf{w} = (1, -1)$, $\lambda = 1$ özdeğerine ait bir özvektördür.`,
        ],
        answer: String.raw`$\mathbf{u}$ özvektör değildir; $\mathbf{w} = (1, -1)$ özvektördür ($\lambda = 1$).`,
      },
      {
        id: 'ch7-t1-try-03',
        difficulty: 'Orta',
        prompt: String.raw`$$M = \begin{bmatrix} 3 & -6 \\ -1 & 2 \end{bmatrix}$$ matrisi için $\lambda = 0$ bir özdeğer midir? Evetse $E_0$ özuzayını bulunuz.`,
        steps: [
          String.raw`$\lambda = 0$’ın özdeğer olması için $M\mathbf{x} = \mathbf{0}$ sisteminin sıfırdan farklı çözümü bulunmalıdır.`,
          String.raw`İlk satır $3x_1 - 6x_2 = 0 \implies x_1 = 2x_2$, ikinci satır $-x_1 + 2x_2 = 0 \implies x_1 = 2x_2$ verir.`,
          String.raw`$x_2 = t \in \mathbb{R}$ alındığında $\mathbf{x} = t(2, 1)$ elde edilir; $t \ne 0$ için sıfır dışı çözümler olduğundan $\lambda = 0$ bir özdeğerdir ve $E_0 = \text{Çek}(M) = \{t(2, 1) \mid t \in \mathbb{R}\}$.`,
        ],
        answer: String.raw`Evet, $\lambda = 0$ özdeğerdir; $E_0 = \{t(2, 1) \mid t \in \mathbb{R}\}$.`,
      },
    ],
  },
  {
    id: 'ch7-t2',
    chapterId: 'ch7',
    number: '7.2',
    title: 'Karakteristik Polinom ve Katlı Kökler',
    shortSummary: '|A − λI| = 0 türetimi, 2×2 iz-det kısayolu, kübik kök bulma, katlılıklar ve benzerlik değişmezliği.',
    pdfPages: 'PDF s. 196–210',
    blocks: [
      {
        type: 'heading',
        text: String.raw`$\det(A - \lambda I_n) = 0$ denkleminin türetilmesi`,
      },
      {
        type: 'paragraph',
        text: String.raw`$A\mathbf{x} = \lambda\mathbf{x}$ denkleminde hem $\lambda$ skaleri hem de $\mathbf{x}$ vektörü bilinmediği için standart bir lineer sistem çözer gibi ilerleyemeyiz. İlk adım, sağdaki $\lambda\mathbf{x}$ terimini sol tarafa taşımaktır; ancak $A$ bir matris, $\lambda$ ise bir skaler olduğundan $(A - \lambda)\mathbf{x}$ ifadesi tanımsızdır. Bu yüzden $\lambda\mathbf{x}$ yerine eşdeğeri olan $\lambda I_n\mathbf{x}$ yazarak ortak $\mathbf{x}$ parantezine alırız.`,
      },
      {
        type: 'formula',
        latex: String.raw`A\mathbf{x} = \lambda\mathbf{x} \iff A\mathbf{x} - \lambda I_n\mathbf{x} = \mathbf{0} \iff (A - \lambda I_n)\mathbf{x} = \mathbf{0}`,
        caption: String.raw`Birim matris $I_n$ eklemek, skaler ile matrisin farkını anlamlı bir $n \times n$ matris farkına ($A - \lambda I_n$) dönüştürür.`,
      },
      {
        type: 'paragraph',
        text: String.raw`Şimdi elimizde homojen bir $(A - \lambda I_n)\mathbf{x} = \mathbf{0}$ sistemi vardır. Tanım gereği özvektör aradığımız için bu sistemin $\mathbf{x} \ne \mathbf{0}$ şeklinde aşikar olmayan bir çözüme sahip olmasını isteriz. Terslenebilir matrisler teoremi gereği bir $M$ kare matrisi için $M\mathbf{x} = \mathbf{0}$ sisteminin sıfır dışı çözüm vermesi ancak ve ancak $M$’nin singüler (terslenemez) olmasına, yani $\det(M) = 0$ olmasına denktir. Böylece özdeğerleri bulma problemi tek bir skaler denkleme indirgenir. (Ders notlarının bazı örneklerinde, örneğin PDF s. 206–210’da, $|A - \lambda I_n|$ yerine $|\lambda I_n - A|$ yazılır; $|\lambda I_n - A| = (-1)^n |A - \lambda I_n|$ olduğundan iki polinom yalnızca $(-1)^n$ işaretiyle ayrılır ve tam olarak aynı köklere sahiptir.)`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Karakteristik Matris, Polinom ve Denklem',
        body: [
          String.raw`$A$ bir $n \times n$ kare matris olsun. $A - \lambda I_n$ matrisine karakteristik matris, bu matrisin determinantına karakteristik polinom ve determinantın sıfıra eşitlenmesine karakteristik denklem denir. Polinomun derecesi $n$’dir; reel (veya karmaşık) kökleri $A$ matrisinin özdeğerleridir.`,
        ],
        latex: String.raw`p(\lambda) = \det(A - \lambda I_n) = 0`,
      },
      {
        type: 'heading',
        text: String.raw`$2 \times 2$ matrisler için iz–determinant kısayolu`,
      },
      {
        type: 'paragraph',
        text: String.raw`Genel bir $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$ matrisinde determinantı doğrudan açtığımızda $|A - \lambda I_2| = (a - \lambda)(d - \lambda) - bc = \lambda^2 - (a + d)\lambda + (ad - bc)$ elde edilir. Köşegen toplamı $a + d = \text{iz}(A)$ ve $ad - bc = \det(A)$ olduğundan, $2 \times 2$ bir matrisin karakteristik polinomunu her defasında uzun uzun determinant açmadan doğrudan okuyabiliriz.`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: String.raw`$2 \times 2$ Hızlı Karakteristik Denklem`,
        body: [
          String.raw`Örnek: $A = \begin{bmatrix} 2 & 3 \\ 1 & 4 \end{bmatrix}$ için $\text{iz}(A) = 2 + 4 = 6$ ve $\det(A) = 8 - 3 = 5$ bulunur. Denklem doğrudan $\lambda^2 - 6\lambda + 5 = (\lambda - 5)(\lambda - 1) = 0$ şeklinde yazılır ve $\lambda_1 = 5$, $\lambda_2 = 1$ elde edilir.`,
        ],
        latex: String.raw`\lambda^2 - \text{iz}(A)\,\lambda + \det(A) = 0`,
      },
      {
        type: 'heading',
        text: String.raw`$3 \times 3$ kübik polinomlar ve rasyonel kök testi`,
      },
      {
        type: 'paragraph',
        text: String.raw`$3 \times 3$ bir matrisin karakteristik denklemi üçüncü dereceden (kübik) bir polinom verir (PDF s. 207–210). Kübik ifadeler için ikinci derece denklem formülü kadar pratik bir kalıp olmadığından, tam sayı katsayılı ve baş katsayısı $1$ olan $\lambda^3 + a_2\lambda^2 + a_1\lambda + a_0 = 0$ biçimindeki denklemlerde rasyonel kök teoremi devreye girer: olası her tam sayı kök, sabit terim $a_0$’ın bölenlerinden ($\pm 1, \pm 2, \dots$) biri olmalıdır. Ancak determinantı hemen açmadan önce sıfırı bol satır veya sütuna bakmak çoğu zaman polinomu zaten çarpanlara ayrılmış biçimde karşımıza çıkarır.`,
      },
      {
        type: 'list',
        ordered: true,
        items: [
          String.raw`Üçgenlik ve sıfır taraması: $A - \lambda I_3$ üçgense özdeğerler doğrudan köşegen elemanlarıdır; bir satır veya sütunda iki sıfır varsa o satır/sütuna göre kofaktör açılımı yaparak doğrusal bir çarpanı dışarı al.`,
          String.raw`Standart biçime getir: $\det(\lambda I_3 - A)$ kullanırsan $\lambda^3$ teriminin katsayısı daima $+1$ (monik) olur ve işaret hatası azalır.`,
          String.raw`Bölenleri dene: Sabit terimin küçük tam sayı bölenlerini ($\pm 1, \pm 2, \pm 3, \dots$) polinomda yerine koyarak $p(\lambda_1) = 0$ yapan bir kök bul.`,
          String.raw`Polinom bölmesiyle indirge: Bulduğun köke karşılık gelen $(\lambda - \lambda_1)$ çarpanını polinomdan bölerek geriye ikinci dereceden bir çarpan bırak.`,
          String.raw`Kalan kuadratiği çöz ve sağlama yap: Kalan çarpanı çarpanlara ayır veya diskriminant kullan; son olarak $\sum \lambda_i = \text{iz}(A)$ ve $\prod \lambda_i = \det(A)$ eşitliklerini kontrol et.`,
        ],
      },
      {
        type: 'heading',
        text: 'Cebirsel katlılık ve geometrik katlılık',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Cebirsel Katlılık ve Geometrik Katlılık',
        body: [
          String.raw`Bir $\lambda_0$ özdeğerinin karakteristik polinomun çarpanlarına ayrılmış halinde kaç kez kök olarak tekrarlandığına cebirsel katlılık denir ve $m_a(\lambda_0)$ ile gösterilir ($1$: basit, $2$: çift katlı, $3$: üç katlı).`,
          String.raw`Aynı özdeğerin özuzayının boyutuna ise geometrik katlılık denir: $m_g(\lambda_0) = \dim E_{\lambda_0} = \dim\text{Çek}(A - \lambda_0 I_n)$.`,
        ],
      },
      {
        type: 'table',
        headers: ['Özellik', String.raw`Cebirsel Katlılık ($m_a$)` , String.raw`Geometrik Katlılık ($m_g$)`],
        rows: [
          ['Tanım', String.raw`$(\lambda - \lambda_0)$ çarpanının polinomdaki üssü`, String.raw`$\dim E_{\lambda_0} = n - \operatorname{rank}(A - \lambda_0 I_n)$`],
          ['Nasıl bulunur?', 'Karakteristik polinomu çarpanlarına ayırarak', String.raw`$(A - \lambda_0 I_n)\mathbf{x} = \mathbf{0}$ sistemindeki serbest değişken sayısından`],
          ['Temel eşitsizlik', String.raw`$m_a(\lambda_0) \ge m_g(\lambda_0)$`, String.raw`$1 \le m_g(\lambda_0) \le m_a(\lambda_0)$`],
          [String.raw`Örnek: $I_2$, $\lambda = 1$`, '$2$', '$2$ (iki bağımsız özvektör)'],
          [String.raw`Örnek: $\begin{bmatrix} 2 & 1 \\ 0 & 2 \end{bmatrix}$, $\lambda = 2$`, '$2$', '$1$ (yalnızca bir bağımsız özvektör)'],
        ],
        caption: String.raw`Basit bir özdeğerde ($m_a = 1$) eşitsizlik sıkışır ve $m_g = 1$ zorunludur. Asıl fark katlı köklerde ($m_a \ge 2$) ortaya çıkar.`,
      },
      {
        type: 'heading',
        text: 'Benzerlikte değişmezlik ve lineer bağımsızlık',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Benzer Matrisler Aynı Karakteristik Polinoma Sahiptir',
        body: [
          String.raw`$A$ ve $B$ benzer matrisler olsun; yani terslenebilir bir $P$ matrisi için $B = P^{-1}AP$ sağlansın. Bu durumda $A$ ve $B$ aynı karakteristik polinoma ve dolayısıyla aynı özdeğerlere (aynı cebirsel katlılıklarla) sahiptir.`,
          String.raw`İspat: $I_n = P^{-1} I_n P$ özdeşliğini kullanırsak $B - \lambda I_n = P^{-1}AP - \lambda P^{-1}I_n P = P^{-1}(A - \lambda I_n)P$ elde edilir. Determinantın çarpımsallık özelliğinden:`,
          String.raw`$\det(B - \lambda I_n) = \det(P^{-1})\,\det(A - \lambda I_n)\,\det(P) = \det(P^{-1}P)\,\det(A - \lambda I_n) = \det(A - \lambda I_n)$.`,
          String.raw`Bu sonuç özdeğerlerin seçilen tabana değil doğrudan lineer dönüşümün kendisine ait bir değişmez olduğunu kanıtlar.`,
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Farklı Özdeğerlere Ait Özvektörler Lineer Bağımsızdır',
        body: [
          String.raw`Bir $A$ ($n \times n$) matrisinin birbirinden farklı $\lambda_1, \dots, \lambda_k$ özdeğerlerine karşılık gelen $\mathbf{v}_1, \dots, \mathbf{v}_k$ özvektörleri lineer bağımsızdır.`,
          String.raw`$k = 2$ için kısa ispat: $c_1\mathbf{v}_1 + c_2\mathbf{v}_2 = \mathbf{0}$ eşitliğine soldan $A$ uygularsak $c_1\lambda_1\mathbf{v}_1 + c_2\lambda_2\mathbf{v}_2 = \mathbf{0}$ elde edilir. İlk eşitliği $\lambda_2$ ile çarpıp ikinciden çıkarırsak $c_1(\lambda_1 - \lambda_2)\mathbf{v}_1 = \mathbf{0}$ kalır. Özdeğerler farklı ($\lambda_1 - \lambda_2 \ne 0$) ve özvektör sıfır dışı ($\mathbf{v}_1 \ne \mathbf{0}$) olduğundan $c_1 = 0$ bulunur; ilk eşitlikte yerine konduğunda $c_2\mathbf{v}_2 = \mathbf{0} \implies c_2 = 0$ elde edilir. Genel $k$ durumu tümevarımla aynı fikri kullanır.`,
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Sık Yapılan İşaret ve Kök Hataları',
        body: [
          String.raw`1. $\lambda$ sayısı yalnızca esas köşegenden çıkarılır; köşegen dışı elemanlar olduğu gibi kalır.`,
          String.raw`2. $2 \times 2$ kısayolunda $\text{iz}(A)$’nın önündeki eksi işaretini unutma: $\lambda^2 - \text{iz}(A)\lambda + \det(A) = 0$.`,
          String.raw`3. Reel bir matrisin karakteristik polinomunun her zaman reel kökü olmayabilir (örneğin düzlemde $90^\circ$ döndürme matrisi $R = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$ için $\lambda^2 + 1 = 0$ olup kökler $\pm i$’dir).`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch7-t2-ex-01',
        title: 'Üst Üçgen Matriste Katlı Kök ve Katlılık Karşılaştırması',
        problem: String.raw`$$A = \begin{bmatrix} 2 & 1 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & -1 \end{bmatrix}$$ matrisinin karakteristik polinomunu, özdeğerlerini ve her özdeğerin cebirsel ($m_a$) ile geometrik ($m_g$) katlılıklarını bulunuz.`,
        steps: [
          String.raw`Karakteristik matris $A - \lambda I_3 = \begin{bmatrix} 2 - \lambda & 1 & 0 \\ 0 & 2 - \lambda & 0 \\ 0 & 0 & -1 - \lambda \end{bmatrix}$ üst üçgen olduğundan determinant doğrudan köşegen çarpımıdır: $p(\lambda) = (2 - \lambda)^2(-1 - \lambda)$.`,
          String.raw`$p(\lambda) = 0$ kökleri ve cebirsel katlılıkları: $\lambda_1 = 2$ ($m_a = 2$, çift katlı) ve $\lambda_2 = -1$ ($m_a = 1$, basit).`,
          String.raw`$\lambda_1 = 2$ için geometrik katlılık: $A - 2I_3 = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & -3 \end{bmatrix}$ matrisinin iki bağımsız sıfır dışı satırı vardır ($\operatorname{rank} = 2$). Dolayısıyla $m_g(2) = 3 - 2 = 1$ bulunur (çözüm $x_2 = 0, x_3 = 0$; $E_2 = \operatorname{span}\{(1, 0, 0)\}$).`,
          String.raw`$\lambda_2 = -1$ basit kök olduğundan $1 \le m_g(-1) \le m_a(-1) = 1 \implies m_g(-1) = 1$ zorunludur. (Kontrol: $A + I_3$ matrisinde $x_1 = x_2 = 0$ olup $E_{-1} = \operatorname{span}\{(0, 0, 1)\}$.)`,
        ],
        finalAnswer: String.raw`$p(\lambda) = (2 - \lambda)^2(-1 - \lambda)$; $\lambda = 2$ için $m_a = 2, m_g = 1$; $\lambda = -1$ için $m_a = 1, m_g = 1$.`,
      },
      {
        id: 'ch7-t2-ex-02',
        title: String.raw`$3 \times 3$ Kübik Polinom ve Rasyonel Kök Testi (PDF s. 207–208)`,
        problem: String.raw`$$A = \begin{bmatrix} 4 & 0 & 1 \\ -1 & -6 & -2 \\ 5 & 0 & 0 \end{bmatrix}$$ matrisinin tüm özdeğerlerini bulunuz.`,
        steps: [
          String.raw`Monik polinom elde etmek için $\lambda I_3 - A = \begin{bmatrix} \lambda - 4 & 0 & -1 \\ 1 & \lambda + 6 & 2 \\ -5 & 0 & \lambda \end{bmatrix}$ matrisini kuralım. İkinci sütunda iki sıfır bulunduğundan o sütuna göre kofaktör açılımı yapalım (işaret $(-1)^{2+2} = +1$).`,
          String.raw`Açılım: $\det(\lambda I_3 - A) = (\lambda + 6)\begin{vmatrix} \lambda - 4 & -1 \\ -5 & \lambda \end{vmatrix} = (\lambda + 6)\big(\lambda(\lambda - 4) - (-1)(-5)\big) = (\lambda + 6)(\lambda^2 - 4\lambda - 5)$.`,
          String.raw`Eğer aynı ifadeyi Sarrus ile kübik biçimde açsaydık $\lambda^3 + 2\lambda^2 - 29\lambda - 30 = 0$ elde ederdik. Sabit terim $-30$’un bölenlerinden $\lambda = -1$ denendiğinde $(-1)^3 + 2(-1)^2 - 29(-1) - 30 = -1 + 2 + 29 - 30 = 0$ sağlar; polinom bölmesiyle $(\lambda + 1)(\lambda^2 + \lambda - 30) = (\lambda + 1)(\lambda + 6)(\lambda - 5)$ bulunur.`,
          String.raw`Her iki yol da aynı üç basit özdeğeri verir: $\lambda_1 = -6$, $\lambda_2 = -1$, $\lambda_3 = 5$. Sağlama: toplam $-6 + (-1) + 5 = -2 = 4 + (-6) + 0 = \text{iz}(A)$; çarpım $(-6)(-1)(5) = 30 = (-6)(4\cdot 0 - 1\cdot 5) = \det(A)$.`,
        ],
        finalAnswer: String.raw`$\lambda_1 = -6$, $\lambda_2 = -1$, $\lambda_3 = 5$ (üç basit reel özdeğer).`,
      },
      {
        id: 'ch7-t2-ex-03',
        title: 'Aynı Karakteristik Polinoma Sahip İki Farklı Matris',
        problem: String.raw`$$A = \begin{bmatrix} 5 & 0 \\ 0 & 5 \end{bmatrix} \qquad \text{ve} \qquad B = \begin{bmatrix} 5 & 1 \\ 0 & 5 \end{bmatrix}$$ matrislerinin karakteristik polinomlarını, cebirsel ve geometrik katlılıklarını karşılaştırınız; bu iki matris benzer midir?`,
        steps: [
          String.raw`Her iki matris de üst üçgendir ve köşegenlerinde yalnızca $5$ vardır; dolayısıyla ikisi de aynı karakteristik polinoma sahiptir: $p_A(\lambda) = p_B(\lambda) = (\lambda - 5)^2$. İkisinde de $\lambda = 5$ için $m_a(5) = 2$’dir.`,
          String.raw`$A$ için $A - 5I_2 = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$ sıfır matrisidir ($\operatorname{rank} = 0$), dolayısıyla $E_5(A) = \mathbb{R}^2$ ve $m_g(5) = 2$’dir.`,
          String.raw`$B$ için $B - 5I_2 = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$ olup $\operatorname{rank} = 1$’dir; yalnızca $x_2 = 0$ denklemi gelir ve $E_5(B) = \operatorname{span}\{(1, 0)\}$ olduğundan $m_g(5) = 1$’dir.`,
          String.raw`Geometrik katlılıklar farklı olduğundan ($2 \ne 1$) $A$ ve $B$ benzer değildir (ayrıca $P^{-1}AP = P^{-1}(5I_2)P = 5I_2 = A \ne B$ olduğundan da hemen görülür). Bu örnek, aynı karakteristik polinoma sahip olmanın benzerlik için gerekli ama tek başına yeterli olmadığını gösterir.`,
        ],
        finalAnswer: String.raw`İkisinde de $p(\lambda) = (\lambda - 5)^2$ ($m_a = 2$); ancak $A$’da $m_g = 2$, $B$’de $m_g = 1$ olduğundan benzer değildirler.`,
      },
    ],
    tryIt: [
      {
        id: 'ch7-t2-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$$C = \begin{bmatrix} 3 & 2 \\ 1 & 4 \end{bmatrix}$$ matrisinin karakteristik polinomunu ve özdeğerlerini bulunuz; iz ve determinant kurallarıyla doğrulayınız.`,
        steps: [
          String.raw`$\text{iz}(C) = 3 + 4 = 7$ ve $\det(C) = 3(4) - 2(1) = 10$ olduğundan $p(\lambda) = \lambda^2 - 7\lambda + 10$.`,
          String.raw`$\lambda^2 - 7\lambda + 10 = (\lambda - 5)(\lambda - 2) = 0 \implies \lambda_1 = 5$, $\lambda_2 = 2$.`,
          String.raw`Sağlama: $\lambda_1 + \lambda_2 = 7 = \text{iz}(C)$ ve $\lambda_1\lambda_2 = 10 = \det(C)$.`,
        ],
        answer: String.raw`$p(\lambda) = \lambda^2 - 7\lambda + 10$; $\lambda_1 = 5$, $\lambda_2 = 2$.`,
      },
      {
        id: 'ch7-t2-try-02',
        difficulty: 'Orta',
        prompt: String.raw`$$D = \begin{bmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 0 \end{bmatrix}$$ matrisinin karakteristik polinomunu ve özdeğerlerini (katlılıklarıyla) bulunuz. (PDF s. 209)`,
        steps: [
          String.raw`$\det(\lambda I_3 - D) = \begin{vmatrix} \lambda & -1 & -1 \\ -1 & \lambda & -1 \\ -1 & -1 & \lambda \end{vmatrix}$ determinantını ilk satırdan açarız: $\lambda(\lambda^2 - 1) + 1(-\lambda - 1) - 1(1 + \lambda) = \lambda^3 - 3\lambda - 2$.`,
          String.raw`Sabit terim $-2$’nin bölenlerinden $\lambda = -1$ denenir: $(-1)^3 - 3(-1) - 2 = -1 + 3 - 2 = 0$.`,
          String.raw`Polinom bölmesiyle $(\lambda + 1)(\lambda^2 - \lambda - 2) = (\lambda + 1)^2(\lambda - 2) = 0$ elde edilir.`,
          String.raw`Kökler: $\lambda = -1$ ($m_a = 2$, çift katlı) ve $\lambda = 2$ ($m_a = 1$, basit). Sağlama: toplam $(-1) + (-1) + 2 = 0 = \text{iz}(D)$.`,
        ],
        answer: String.raw`$\lambda = -1$ (çift katlı), $\lambda = 2$ (basit).`,
      },
      {
        id: 'ch7-t2-try-03',
        difficulty: 'Orta',
        prompt: String.raw`$$M = \begin{bmatrix} 6 & 3 & -8 \\ 0 & -2 & 0 \\ 1 & 0 & -3 \end{bmatrix}$$ matrisinin özdeğerlerini ve cebirsel katlılıklarını bulunuz. (PDF s. 209)`,
        steps: [
          String.raw`$\lambda I_3 - M = \begin{bmatrix} \lambda - 6 & -3 & 8 \\ 0 & \lambda + 2 & 0 \\ -1 & 0 & \lambda + 3 \end{bmatrix}$ matrisinde 2. satıra göre açılım yaparız: $(\lambda + 2)\begin{vmatrix} \lambda - 6 & 8 \\ -1 & \lambda + 3 \end{vmatrix}$.`,
          String.raw`İç determinantı açarız: $(\lambda - 6)(\lambda + 3) - (8)(-1) = (\lambda^2 - 3\lambda - 18) + 8 = \lambda^2 - 3\lambda - 10 = (\lambda + 2)(\lambda - 5)$.`,
          String.raw`Birleştirildiğinde $(\lambda + 2)^2(\lambda - 5) = 0$ çıkar. Sağlama: $-2 - 2 + 5 = 1 = 6 - 2 - 3 = \text{iz}(M)$.`,
        ],
        answer: String.raw`$\lambda = -2$ (çift katlı), $\lambda = 5$ (basit).`,
      },
      {
        id: 'ch7-t2-try-04',
        difficulty: 'İleri',
        prompt: String.raw`$$R = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$$ döndürme matrisinin neden reel özdeğeri olmadığını gösteriniz ve $\mathbb{C}$ üzerindeki özdeğerlerini bulunuz.`,
        steps: [
          String.raw`$2 \times 2$ kısayolundan $\text{iz}(R) = 0$ ve $\det(R) = 0 - (-1) = 1$ olduğundan $p(\lambda) = \lambda^2 + 1 = 0$ elde edilir.`,
          String.raw`Her reel $\lambda$ için $\lambda^2 + 1 \ge 1 > 0$ olduğundan reel kök yoktur. (Geometrik olarak $90^\circ$ saat yönünün tersine döndürme orijinden geçen hiçbir reel doğruyu kendi üzerinde bırakmaz.)`,
          String.raw`$\mathbb{C}$ üzerinde $\lambda^2 = -1$ denkleminin kökleri $\lambda_1 = i$ ve $\lambda_2 = -i$’dir. Sağlama: $i + (-i) = 0 = \text{iz}(R)$ ve $i(-i) = -i^2 = 1 = \det(R)$.`,
        ],
        answer: String.raw`$\lambda^2 + 1 = 0$’ın reel kökü yoktur; $\mathbb{C}$ üzerinde $\lambda_1 = i$, $\lambda_2 = -i$.`,
      },
    ],
  },
  {
    id: 'ch7-t3',
    chapterId: 'ch7',
    number: '7.3',
    title: 'Bir Matrisin Köşegenleştirilmesi',
    shortSummary: '5 adımlı algoritma, 2×2 ve 3×3 örnekler, AP = PD kontrolü, defektif matris ve Aᵏ hesabı.',
    pdfPages: 'PDF s. 211–233',
    blocks: [
      {
        type: 'heading',
        text: 'Köşegenleştirme nedir ve neden işe yarar?',
      },
      {
        type: 'paragraph',
        text: String.raw`Bölüm 6.5’te aynı lineer operatörün farklı bir tabanda $B = P^{-1}AP$ benzer matrisiyle temsil edildiğini gördük. Standart tabanda karmaşık görünen bir $A$ matrisini, eğer mümkünse, operatörün kendi özvektörlerinden oluşan bir tabana taşırsak her eksen yalnızca kendi özdeğeriyle ölçeklenir ve matris köşegen hale gelir. Köşegen matrislerle çalışmak özellikle yüksek matris kuvvetleri almada büyük kolaylık sağlar: $A^{10}$ veya $A^{100}$ gibi çarpımları tek tek yürütmek yerine köşegendeki sayıların kuvvetini almak yeterli olur.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Köşegenleştirilebilir Matris',
        body: [
          String.raw`$A$, $n \times n$ bir kare matris olsun. $D = P^{-1}AP$ matrisi köşegen olacak şekilde terslenebilir bir $P$ matrisi varsa $A$ matrisine köşegenleştirilebilir denir. Burada $P$ matrisinin sütunları $A$’nın $n$ adet lineer bağımsız özvektörüdür; $D$ matrisinin esas köşegen elemanları ise bu sütunlarla aynı sıradaki özdeğerlerdir.`,
        ],
        latex: String.raw`D = P^{-1} A P \iff A = P D P^{-1}`,
      },
      {
        type: 'heading',
        text: String.raw`$A^k = P D^k P^{-1}$ kuvvet formülünün türetilmesi`,
      },
      {
        type: 'paragraph',
        text: String.raw`$A = PDP^{-1}$ eşitliğini kendisiyle çarptığımızda ortadaki $P^{-1}P = I_n$ çifti sadeleşir: $A^2 = (PDP^{-1})(PDP^{-1}) = PD(P^{-1}P)DP^{-1} = PD^2P^{-1}$. Aynı sadeleşme tümevarımla her $k \ge 1$ tam sayısı için devam eder. Ayrıca tüm özdeğerler sıfırdan farklıysa $A$ terslenebilir olup $A^{-1} = PD^{-1}P^{-1}$ eşitliği de geçerlidir.`,
      },
      {
        type: 'formula',
        latex: String.raw`A^k = P D^k P^{-1} = P \begin{bmatrix} \lambda_1^k & 0 & \cdots & 0 \\ 0 & \lambda_2^k & \cdots & 0 \\ \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & \cdots & \lambda_n^k \end{bmatrix} P^{-1}`,
        caption: String.raw`Köşegen matrisin $k$. kuvveti, yalnızca esas köşegen elemanlarının $k$. kuvvetlerini alarak elde edilir.`,
      },
      {
        type: 'heading',
        text: '5 adımlı köşegenleştirme algoritması',
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Köşegenleştirme Algoritması (PDF s. 212)',
        body: [
          String.raw`1. Karakteristik polinom $p(\lambda) = |A - \lambda I_n|$ ifadesini hesapla.`,
          String.raw`2. $p(\lambda) = 0$ denkleminin köklerini (özdeğerleri) bul. (Reel üzerinde katlılıklarla birlikte toplam $n$ reel kök yoksa matris $\mathbb{R}$ üzerinde köşegenleştirilemez.)`,
          String.raw`3. Her $\lambda$ özdeğeri için $(A - \lambda I_n)\mathbf{x} = \mathbf{0}$ homojen sistemini çözerek özuzay $E_\lambda$’nın bir bazını çıkar.`,
          String.raw`4. Tüm özuzay bazlarını birleştir. Toplamda $n$ adet lineer bağımsız özvektör oluşuyorsa $A$ köşegenleştirilebilir; daha az kalıyorsa köşegenleştirilemez.`,
          String.raw`5. Bu $n$ özvektörü sütun olarak $P = [\mathbf{v}_1 \mid \cdots \mid \mathbf{v}_n]$ matrisine yerleştir ve $D$ köşegenine aynı sırayla $\lambda_1, \dots, \lambda_n$ özdeğerlerini yaz: $D = P^{-1}AP$.`,
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Köşegenleştirilebilirlik için Gerek ve Yeter Koşul',
        body: [
          String.raw`Bir $n \times n$ reel $A$ matrisinin $\mathbb{R}$ üzerinde köşegenleştirilebilir olması için gerek ve yeter koşul, karakteristik polinomun tüm köklerinin reel olması ve her $\lambda$ özdeğeri için geometrik katlılığın cebirsel katlılığa eşit olmasıdır: $m_g(\lambda) = m_a(\lambda)$. Bu durumda $\sum_\lambda \dim E_\lambda = \sum_\lambda m_a(\lambda) = n$ sağlanır ve $\mathbb{R}^n$ için bir özvektör tabanı elde edilir.`,
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Farklı Reel Özdeğerler Teoremi (Yeterli Koşul)',
        body: [
          String.raw`Bir $n \times n$ matrisin $n$ adet birbirinden farklı reel özdeğeri varsa, Bölüm 7.2’deki bağımsızlık teoremi gereği bu özdeğerlerin özvektörleri otomatik olarak lineer bağımsızdır ve $A$ köşegenleştirilebilir. Dikkat: Bu koşul yeterlidir ama zorunlu değildir; örneğin $I_3$ matrisinin tek katlı olmayan üç katlı özdeğeri $\lambda = 1$’dir ama $I_3$ zaten köşegendir.`,
        ],
      },
      {
        type: 'heading',
        text: 'Defektif (köşegenleştirilemeyen) matris: kayma dönüşümü',
      },
      {
        type: 'paragraph',
        text: String.raw`Bazı matrisler tüm özdeğerleri reel olduğu halde yeterli sayıda bağımsız özvektör üretemez; bu tür matrislere defektif (eksik) matris denir. Klasik örnek $S = \begin{bmatrix} 2 & 1 \\ 0 & 2 \end{bmatrix}$ matrisidir (kayma / shear ve ölçekleme birleşimi). Üst üçgen olduğu için $\lambda = 2$ çift katlı köktür ($m_a = 2$). Ancak $(S - 2I_2)\mathbf{x} = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \mathbf{0}$ sistemi yalnızca $x_2 = 0$ koşulunu verir; dolayısıyla $E_2 = \operatorname{span}\{(1, 0)\}$ olup $m_g(2) = 1 < 2$ çıkar. Geometrik olarak $x$-ekseni dışındaki her doğru dönüşüm altında eğilir; düzlemi gerecek iki bağımsız değişmez doğrultu bulunmadığı için $S$ köşegenleştirilemez.`,
      },
      {
        type: 'table',
        headers: ['Durum', String.raw`$\mathbb{R}$ Üzerinde Köşegenleştirilebilir mi?`, 'Neden?'],
        rows: [
          [String.raw`$n$ farklı reel özdeğer`, 'Evet', 'Farklı özdeğerlerin özvektörleri daima bağımsızdır.'],
          [String.raw`Katlı reel kökler ve her $\lambda$ için $m_g(\lambda) = m_a(\lambda)$`, 'Evet', String.raw`Özuzay bazları birleşince $n$ bağımsız özvektör verir.`],
          [String.raw`En az bir kökte $m_g(\lambda) < m_a(\lambda)$`, 'Hayır (defektif)', String.raw`Toplam bağımsız özvektör sayısı $n$’den az kalır.`],
          ['Reel olmayan karmaşık kök var', String.raw`Hayır ($\mathbb{R}$ üzerinde)`, String.raw`$\mathbb{R}^n$’de bu köklere ait reel özvektör yoktur.`],
        ],
      },
      {
        type: 'heading',
        text: String.raw`Hızlı doğrulama: $P^{-1}$ almadan önce $AP = PD$ kontrolü`,
      },
      {
        type: 'paragraph',
        text: String.raw`Sınavda $P^{-1}$ hesaplamak uzun sürer ve küçük bir işaret hatası tüm sonucu bozar. Oysa $D = P^{-1}AP$ eşitliğini soldan $P$ ile çarparsak $AP = PD$ elde ederiz. Bu eşitliği sütun sütun incelediğimizde $j$. sütun yalnızca $A\mathbf{v}_j = \lambda_j \mathbf{v}_j$ özdeğer denkleminin kendisidir. Dolayısıyla önce $AP = PD$ eşitliğini doğrulamak hem çok daha hızlıdır hem de sütun sırası hatalarını anında yakalar.`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Yaygın Köşegenleştirme Hataları',
        body: [
          String.raw`1. Sütun ve köşegen sırasını karıştırmak: $P = [\mathbf{v}_1 \mid \mathbf{v}_2]$ yazıldıysa $D$ köşegeninde ilk sırada $\lambda_1$, ikinci sırada $\lambda_2$ olmalıdır. $P$’nin sütunlarını yer değiştirirsen $D$’nin köşegen elemanları da yer değiştirir.`,
          String.raw`2. $P^{-1}$ yerini şaşırmak: $P$ sütunları özvektörlerden oluştuğunda $D = P^{-1}AP$ ve $A = PDP^{-1}$ olur; $PAP^{-1}$ genellikle köşegen vermez.`,
          String.raw`3. Katlı kök görünce hemen "köşegenleştirilemez" demek: Her katlı kök defektif değildir; mutlaka $m_g(\lambda) = \dim\text{Çek}(A - \lambda I_n)$ değerini hesapla.`,
        ],
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Köşegenleştirme Tek Değildir',
        body: [
          String.raw`Bir matris köşegenleştirilebilir olduğunda $(P, D)$ çifti tek değildir. Herhangi bir özvektörü sıfır dışı bir skalerle çarpmak ya da $P$’nin sütun sırasını (aynı anda $D$’nin köşegen sırasını da değiştirerek) yeniden düzenlemek başka bir geçerli köşegenleştirme verir.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch7-t3-ex-01',
        title: String.raw`$2 \times 2$ Matrisi Köşegenleştirme ve Çift Doğrulama`,
        problem: String.raw`$$A = \begin{bmatrix} 1 & 4 \\ 2 & 3 \end{bmatrix}$$ matrisini köşegenleştiriniz; hem $AP = PD$ hem de $P^{-1}AP = D$ eşitliğini doğrulayınız.`,
        steps: [
          String.raw`$\text{iz}(A) = 4$ ve $\det(A) = 3 - 8 = -5$ olduğundan $\lambda^2 - 4\lambda - 5 = (\lambda - 5)(\lambda + 1) = 0$. İki farklı reel kök çıktığı için ($\lambda_1 = 5$, $\lambda_2 = -1$) $A$ köşegenleştirilebilir.`,
          String.raw`$\lambda_1 = 5$ için: $A - 5I_2 = \begin{bmatrix} -4 & 4 \\ 2 & -2 \end{bmatrix} \implies x_1 = x_2 \implies \mathbf{v}_1 = (1, 1)$.`,
          String.raw`$\lambda_2 = -1$ için: $A + I_2 = \begin{bmatrix} 2 & 4 \\ 2 & 4 \end{bmatrix} \implies x_1 = -2x_2 \implies \mathbf{v}_2 = (-2, 1)$.`,
          String.raw`Özvektörleri sütun yapıp $P = \begin{bmatrix} 1 & -2 \\ 1 & 1 \end{bmatrix}$ ve aynı sırayla $D = \begin{bmatrix} 5 & 0 \\ 0 & -1 \end{bmatrix}$ kurarız. Hızlı kontrol: $AP = \begin{bmatrix} 1 & 4 \\ 2 & 3 \end{bmatrix}\begin{bmatrix} 1 & -2 \\ 1 & 1 \end{bmatrix} = \begin{bmatrix} 5 & 2 \\ 5 & -1 \end{bmatrix}$ ve $PD = \begin{bmatrix} 1 & -2 \\ 1 & 1 \end{bmatrix}\begin{bmatrix} 5 & 0 \\ 0 & -1 \end{bmatrix} = \begin{bmatrix} 5 & 2 \\ 5 & -1 \end{bmatrix} = AP$.`,
          String.raw`$\det(P) = 1 - (-2) = 3$ olduğundan $P^{-1} = \frac{1}{3}\begin{bmatrix} 1 & 2 \\ -1 & 1 \end{bmatrix}$. Buradan $P^{-1}AP = \frac{1}{3}\begin{bmatrix} 1 & 2 \\ -1 & 1 \end{bmatrix}\begin{bmatrix} 5 & 2 \\ 5 & -1 \end{bmatrix} = \frac{1}{3}\begin{bmatrix} 15 & 0 \\ 0 & -3 \end{bmatrix} = \begin{bmatrix} 5 & 0 \\ 0 & -1 \end{bmatrix} = D$.`,
        ],
        finalAnswer: String.raw`$P = \begin{bmatrix} 1 & -2 \\ 1 & 1 \end{bmatrix}$, $D = \begin{bmatrix} 5 & 0 \\ 0 & -1 \end{bmatrix}$.`,
      },
      {
        id: 'ch7-t3-ex-02',
        title: String.raw`$3 \times 3$ Matrisi Tam Köşegenleştirme (PDF s. 213–215)`,
        problem: String.raw`$$A = \begin{bmatrix} 1 & -1 & -1 \\ 1 & 3 & 1 \\ -3 & 1 & -1 \end{bmatrix}$$ matrisinin köşegenleştirilebilir olup olmadığını inceleyip $P$ ve $D = P^{-1}AP$ matrislerini bulunuz.`,
        steps: [
          String.raw`İlk satıra göre $|A - \lambda I_3|$ açılımı: $(1 - \lambda)\big((3 - \lambda)(-1 - \lambda) - 1\big) + 1\big(-(1 + \lambda) + 3\big) - 1\big(1 + 3(3 - \lambda)\big) = -\lambda^3 + 3\lambda^2 + 4\lambda - 12$. Gruplandırırsak $-(\lambda^2(\lambda - 3) - 4(\lambda - 3)) = -(\lambda - 2)(\lambda + 2)(\lambda - 3) = 0$. Üç farklı reel özdeğer ($\lambda_1 = 2$, $\lambda_2 = 3$, $\lambda_3 = -2$) bulunduğundan $A$ köşegenleştirilebilir.`,
          String.raw`$\lambda_1 = 2$ için $A - 2I_3 = \begin{bmatrix} -1 & -1 & -1 \\ 1 & 1 & 1 \\ -3 & 1 & -3 \end{bmatrix}$: $x_1 + x_2 + x_3 = 0$ ve $-3x_1 + x_2 - 3x_3 = 0$ sisteminden $x_2 = -x_1 - x_3$ yazılırsa $-4x_1 - 4x_3 = 0 \implies x_3 = -x_1$, $x_2 = 0$. $x_1 = 1$ için $\mathbf{v}_1 = (1, 0, -1)$.`,
          String.raw`$\lambda_2 = 3$ için $A - 3I_3 = \begin{bmatrix} -2 & -1 & -1 \\ 1 & 0 & 1 \\ -3 & 1 & -4 \end{bmatrix}$: 2. satır $x_3 = -x_1$, 1. satır $-2x_1 - x_2 + x_1 = 0 \implies x_2 = -x_1$ verir. $x_1 = 1$ için $\mathbf{v}_2 = (1, -1, -1)$.`,
          String.raw`$\lambda_3 = -2$ için $A + 2I_3 = \begin{bmatrix} 3 & -1 & -1 \\ 1 & 5 & 1 \\ -3 & 1 & 1 \end{bmatrix}$: 1. ve 2. satırı toplarsak $4x_1 + 4x_2 = 0 \implies x_2 = -x_1$; 1. satırda yerine konunca $x_3 = 4x_1$. $x_1 = 1$ için $\mathbf{v}_3 = (1, -1, 4)$.`,
          String.raw`$P = \begin{bmatrix} 1 & 1 & 1 \\ 0 & -1 & -1 \\ -1 & -1 & 4 \end{bmatrix}$ ve $D = \begin{bmatrix} 2 & 0 & 0 \\ 0 & 3 & 0 \\ 0 & 0 & -2 \end{bmatrix}$ kurarız. $\det(P) = -5 \ne 0$ olup $P^{-1} = \frac{1}{5}\begin{bmatrix} 5 & 5 & 0 \\ -1 & -5 & -1 \\ 1 & 0 & 1 \end{bmatrix}$. Doğrulama: $AP = \begin{bmatrix} 2 & 3 & -2 \\ 0 & -3 & 2 \\ -2 & -3 & -8 \end{bmatrix} = PD$ ve $P^{-1}(AP) = \frac{1}{5}\begin{bmatrix} 10 & 0 & 0 \\ 0 & 15 & 0 \\ 0 & 0 & -10 \end{bmatrix} = D$.`,
        ],
        finalAnswer: String.raw`$P = \begin{bmatrix} 1 & 1 & 1 \\ 0 & -1 & -1 \\ -1 & -1 & 4 \end{bmatrix}$, $D = \begin{bmatrix} 2 & 0 & 0 \\ 0 & 3 & 0 \\ 0 & 0 & -2 \end{bmatrix}$.`,
      },
      {
        id: 'ch7-t3-ex-03',
        title: String.raw`Köşegenleştirme ile $A^k$ ve $A^4$ Hesabı`,
        problem: String.raw`$$A = \begin{bmatrix} 4 & -3 \\ 2 & -1 \end{bmatrix}$$ matrisi için genel $A^k$ ($k \in \mathbb{N}$) formülünü ve $A^4$ matrisini bulunuz.`,
        steps: [
          String.raw`Karakteristik denklem: $\text{iz}(A) = 3$, $\det(A) = -4 - (-6) = 2 \implies \lambda^2 - 3\lambda + 2 = (\lambda - 2)(\lambda - 1) = 0 \implies \lambda_1 = 2$, $\lambda_2 = 1$.`,
          String.raw`Özvektörler: $\lambda_1 = 2$ için $A - 2I_2 = \begin{bmatrix} 2 & -3 \\ 2 & -3 \end{bmatrix} \implies \mathbf{v}_1 = (3, 2)$; $\lambda_2 = 1$ için $A - I_2 = \begin{bmatrix} 3 & -3 \\ 2 & -2 \end{bmatrix} \implies \mathbf{v}_2 = (1, 1)$.`,
          String.raw`$P = \begin{bmatrix} 3 & 1 \\ 2 & 1 \end{bmatrix}$ ($\det P = 3 - 2 = 1$), $P^{-1} = \begin{bmatrix} 1 & -1 \\ -2 & 3 \end{bmatrix}$ ve $D = \begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix}$.`,
          String.raw`$A^k = PD^kP^{-1}$ formülünü uygularız: $PD^k = \begin{bmatrix} 3 & 1 \\ 2 & 1 \end{bmatrix}\begin{bmatrix} 2^k & 0 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 3\cdot 2^k & 1 \\ 2^{k+1} & 1 \end{bmatrix}$, ardından $A^k = \begin{bmatrix} 3\cdot 2^k & 1 \\ 2^{k+1} & 1 \end{bmatrix}\begin{bmatrix} 1 & -1 \\ -2 & 3 \end{bmatrix} = \begin{bmatrix} 3\cdot 2^k - 2 & -3\cdot 2^k + 3 \\ 2^{k+1} - 2 & -2^{k+1} + 3 \end{bmatrix}$.`,
          String.raw`Kontrol ($k = 1$): $\begin{bmatrix} 4 & -3 \\ 2 & -1 \end{bmatrix} = A$. $k = 4$ ($2^4 = 16$, $2^5 = 32$) için: $A^4 = \begin{bmatrix} 46 & -45 \\ 30 & -29 \end{bmatrix}$.`,
        ],
        finalAnswer: String.raw`$A^k = \begin{bmatrix} 3\cdot 2^k - 2 & 3 - 3\cdot 2^k \\ 2^{k+1} - 2 & 3 - 2^{k+1} \end{bmatrix}$, $A^4 = \begin{bmatrix} 46 & -45 \\ 30 & -29 \end{bmatrix}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch7-t3-try-01',
        difficulty: 'Orta',
        prompt: String.raw`$$N = \begin{bmatrix} 4 & 3 \\ 0 & 4 \end{bmatrix}$$ matrisi köşegenleştirilebilir mi? Katlılıklarla gerekçelendiriniz.`,
        steps: [
          String.raw`$N$ üst üçgen olduğundan tek özdeğeri $\lambda = 4$’tür ($m_a = 2$, çift katlı).`,
          String.raw`$(N - 4I_2)\mathbf{x} = \begin{bmatrix} 0 & 3 \\ 0 & 0 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \mathbf{0}$ sistemi $x_2 = 0$ verir; $x_1 = t \in \mathbb{R}$ serbesttir.`,
          String.raw`$E_4 = \operatorname{span}\{(1, 0)\}$ olduğundan $m_g(4) = 1 < 2 = m_a(4)$ çıkar; $2$ bağımsız özvektör bulunmadığı için $N$ köşegenleştirilemez.`,
        ],
        answer: String.raw`Hayır, köşegenleştirilemez ($m_g(4) = 1 < 2$).`,
      },
      {
        id: 'ch7-t3-try-02',
        difficulty: 'Orta',
        prompt: String.raw`$$B = \begin{bmatrix} 3 & 1 \\ 0 & 2 \end{bmatrix}$$ matrisini köşegenleştirip $BP = PD$ eşitliğini doğrulayınız.`,
        steps: [
          String.raw`$B$ üst üçgen olduğundan özdeğerleri $\lambda_1 = 3$ ve $\lambda_2 = 2$’dir (iki farklı reel kök).`,
          String.raw`$\lambda_1 = 3$ için $B - 3I_2 = \begin{bmatrix} 0 & 1 \\ 0 & -1 \end{bmatrix} \implies x_2 = 0 \implies \mathbf{v}_1 = (1, 0)$.`,
          String.raw`$\lambda_2 = 2$ için $B - 2I_2 = \begin{bmatrix} 1 & 1 \\ 0 & 0 \end{bmatrix} \implies x_1 = -x_2 \implies \mathbf{v}_2 = (-1, 1)$.`,
          String.raw`$P = \begin{bmatrix} 1 & -1 \\ 0 & 1 \end{bmatrix}$ ve $D = \begin{bmatrix} 3 & 0 \\ 0 & 2 \end{bmatrix}$. Doğrulama: $BP = \begin{bmatrix} 3 & -2 \\ 0 & 2 \end{bmatrix} = PD$.`,
        ],
        answer: String.raw`$P = \begin{bmatrix} 1 & -1 \\ 0 & 1 \end{bmatrix}$, $D = \begin{bmatrix} 3 & 0 \\ 0 & 2 \end{bmatrix}$.`,
      },
      {
        id: 'ch7-t3-try-03',
        difficulty: 'Orta',
        prompt: String.raw`$T : \mathbb{R}^2 \to \mathbb{R}^2$, $T(x, y) = (x, -2x + y)$ lineer dönüşümünün matrisi köşegenleştirilebilir mi? (PDF s. 232–233)`,
        steps: [
          String.raw`Standart matris $A = \begin{bmatrix} 1 & 0 \\ -2 & 1 \end{bmatrix}$ alt üçgen olduğundan tek özdeğer $\lambda = 1$ ($m_a = 2$).`,
          String.raw`$(A - I_2)\mathbf{x} = \begin{bmatrix} 0 & 0 \\ -2 & 0 \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix} = \mathbf{0} \implies x = 0$, $y \in \mathbb{R}$ serbest.`,
          String.raw`$E_1 = \operatorname{span}\{(0, 1)\}$ olduğu için $m_g(1) = 1 < 2$; $\mathbb{R}^2$ için özvektör tabanı kurulamaz, köşegenleştirilemez.`,
        ],
        answer: String.raw`Hayır, köşegenleştirilemez ($m_g(1) = 1 < 2$).`,
      },
      {
        id: 'ch7-t3-try-04',
        difficulty: 'İleri',
        prompt: String.raw`Çözümlü Örnek 1’deki $A = \begin{bmatrix} 1 & 4 \\ 2 & 3 \end{bmatrix}$ ($P = \begin{bmatrix} 1 & -2 \\ 1 & 1 \end{bmatrix}$, $D = \begin{bmatrix} 5 & 0 \\ 0 & -1 \end{bmatrix}$) köşegenleştirmesini kullanarak $A^3$ matrisini bulunuz.`,
        steps: [
          String.raw`$D^3 = \begin{bmatrix} 5^3 & 0 \\ 0 & (-1)^3 \end{bmatrix} = \begin{bmatrix} 125 & 0 \\ 0 & -1 \end{bmatrix}$ ve $P^{-1} = \frac{1}{3}\begin{bmatrix} 1 & 2 \\ -1 & 1 \end{bmatrix}$.`,
          String.raw`Önce $PD^3 = \begin{bmatrix} 1 & -2 \\ 1 & 1 \end{bmatrix}\begin{bmatrix} 125 & 0 \\ 0 & -1 \end{bmatrix} = \begin{bmatrix} 125 & 2 \\ 125 & -1 \end{bmatrix}$.`,
          String.raw`Ardından $A^3 = PD^3P^{-1} = \frac{1}{3}\begin{bmatrix} 125 & 2 \\ 125 & -1 \end{bmatrix}\begin{bmatrix} 1 & 2 \\ -1 & 1 \end{bmatrix} = \frac{1}{3}\begin{bmatrix} 123 & 252 \\ 126 & 249 \end{bmatrix} = \begin{bmatrix} 41 & 84 \\ 42 & 83 \end{bmatrix}$.`,
        ],
        answer: String.raw`$A^3 = \begin{bmatrix} 41 & 84 \\ 42 & 83 \end{bmatrix}$.`,
      },
    ],
  },
  {
    id: 'ch7-t4',
    chapterId: 'ch7',
    number: '7.4',
    title: 'Simetrik Matrisler ve Özdeğer Özellikleri',
    shortSummary: 'Spektral teorem, dik özvektör ispatı, ortogonal köşegenleştirme QᵀAQ = D ve temel özdeğer özellikleri.',
    pdfPages: 'PDF s. 234–239',
    blocks: [
      {
        type: 'heading',
        text: 'Reel simetrik matrisler ve Spektral Teorem',
      },
      {
        type: 'paragraph',
        text: String.raw`Genel bir reel kare matris karmaşık özdeğerler verebilir, özvektörleri dar ya da geniş açılarla kesişebilir veya katlı bir kökte defektif kalarak hiç köşegenleştirilemeyebilir. Reel simetrik matrislerde ($A^T = A$) ise bu üç engelin hiçbiri ortaya çıkmaz; köşegenleştirme hem her zaman mümkündür hem de bir ortogonal matrisle ($Q^{-1} = Q^T$) yapılabilir.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Reel Simetrik Matrisler Teoremi (Spektral Teorem, PDF s. 234)',
        body: [
          String.raw`$A = [a_{ij}]_{n \times n}$ bir reel simetrik matris ($A^T = A$) olsun. Bu durumda $A$ her zaman köşegenleştirilebilir ve şu dört özellik birlikte sağlanır:`,
          String.raw`1. Karakteristik polinomun tüm kökleri (tüm özdeğerler) reeldir.`,
          String.raw`2. Farklı özdeğerlere karşılık gelen özvektörler birbirine ortogonaldir (diktir).`,
          String.raw`3. Her $k$ cebirsel katlı özdeğerin tam olarak $k$ adet lineer bağımsız özvektörü vardır ($m_g(\lambda) = m_a(\lambda)$).`,
          String.raw`4. Özvektörler birbirine dik ve birim uzunlukta (ortonormal) seçildiğinde oluşan $Q$ matrisi ortogonaldir ($Q^TQ = I_n$, yani $Q^{-1} = Q^T$) ve ters matris almaya gerek kalmadan $Q^T A Q = D$ sağlanır.`,
        ],
        latex: String.raw`Q^T A Q = D \qquad (Q^{-1} = Q^T,\; Q^T Q = I_n)`,
      },
      {
        type: 'heading',
        text: 'Farklı özdeğerlere ait özvektörler neden diktir?',
      },
      {
        type: 'paragraph',
        text: String.raw`İspat oldukça kısadır: $A^T = A$ simetrik, $A\mathbf{u} = \lambda_1\mathbf{u}$ ve $A\mathbf{v} = \lambda_2\mathbf{v}$ ($\lambda_1 \ne \lambda_2$) olsun. Standart nokta çarpımı $\mathbf{u}\cdot\mathbf{v} = \mathbf{u}^T\mathbf{v}$ olarak yazarsak $\lambda_1(\mathbf{u}\cdot\mathbf{v}) = (A\mathbf{u})^T\mathbf{v} = \mathbf{u}^T A^T \mathbf{v} = \mathbf{u}^T A\mathbf{v} = \mathbf{u}\cdot(\lambda_2\mathbf{v}) = \lambda_2(\mathbf{u}\cdot\mathbf{v})$ elde edilir. İki terimi aynı tarafa toplarsak $(\lambda_1 - \lambda_2)(\mathbf{u}\cdot\mathbf{v}) = 0$ çıkar. $\lambda_1 \ne \lambda_2$ olduğundan $\mathbf{u}\cdot\mathbf{v} = 0$, yani $\mathbf{u} \perp \mathbf{v}$ zorunludur.`,
      },
      {
        type: 'heading',
        text: 'Ortogonal köşegenleştirme adımları',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          String.raw`Karakteristik denklemden $A$’nın tüm reel özdeğerlerini bul.`,
          String.raw`Her özdeğer için $(A - \lambda I_n)\mathbf{x} = \mathbf{0}$ sistemini çözerek özuzayın bir bazını elde et.`,
          String.raw`Katlı bir özdeğerin özuzayı birden çok baz vektörü içeriyorsa, o özuzayın içinde Gram–Schmidt sürecini uygulayarak vektörleri birbirine dikleştir. (Farklı özuzaylardan gelen vektörler teorem gereği zaten birbirine diktir.)`,
          String.raw`Tüm özvektörleri kendi normlarına bölerek birim uzunluğa getir.`,
          String.raw`Elde edilen ortonormal özvektörleri $Q$ matrisinin sütunlarına yerleştir; $D$ köşegenine aynı sıradaki özdeğerleri yazarak $Q^T A Q = D$ sonucunu elde et.`,
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Katlı Köklerde Ortogonallik Uyarısı',
        body: [
          String.raw`Simetrik matrislerde diklik garantisi yalnızca farklı özdeğerlere ait özvektörler arasındadır. Aynı katlı özdeğere ait iki bağımsız özvektör seçildiğinde bunların birbirine dik olması kendiliğinden sağlanmaz; ortogonal bir $Q$ matrisi kurmak için o özuzayın kendi içinde Gram–Schmidt uygulamak gerekir.`,
        ],
      },
      {
        type: 'heading',
        text: 'Temel özdeğer özellikleri (PDF s. 239)',
      },
      {
        type: 'table',
        headers: ['Özellik', 'Kısa Gerekçe'],
        rows: [
          ['Üst/alt üçgen matrisin özdeğerleri köşegen elemanlarıdır.', String.raw`$A - \lambda I_n$ de üçgen kalır; determinantı köşegen çarpımıdır.`],
          [String.raw`$A$ ve $A^T$ aynı özdeğerlere sahiptir.`, String.raw`$\det(A^T - \lambda I_n) = \det((A - \lambda I_n)^T) = \det(A - \lambda I_n)$.`],
          [String.raw`Nilpotent matrisin ($A^q = 0$) tek özdeğeri $\lambda = 0$’dır.`, String.raw`$\mathbf{0} = A^q\mathbf{x} = \lambda^q\mathbf{x}$ ve $\mathbf{x} \ne \mathbf{0} \implies \lambda = 0$.`],
          [String.raw`$\det(A) = \prod \lambda_i$ ve $\text{iz}(A) = \sum \lambda_i$ ($\mathbb{C}$ üzerinde).`, String.raw`$p(\lambda) = \prod(\lambda_i - \lambda)$ polinomunun sabit ve $\lambda^{n-1}$ terimleri.`],
          [String.raw`$A$ singülerdir $\iff \lambda = 0$ özdeğerdir.`, String.raw`$\det(A) = 0 \iff A\mathbf{x} = \mathbf{0}$ sıfır dışı çözüm verir.`],
          [String.raw`$A$ köşegenleştirilebilirse $A^T$ ve $A^n$ ($n \in \mathbb{N}$) de öyledir.`, String.raw`$A^n = PD^nP^{-1}$ ve $A^T = (P^{-1})^T D P^T$.`],
        ],
      },
      {
        type: 'callout',
        kind: 'note',
        title: String.raw`İz ve Determinant Eşitlikleri Neden $\mathbb{C}$ Üzerinde İfade Edilir?`,
        body: [
          String.raw`$\det(A) = \prod \lambda_i$ ve $\text{iz}(A) = \sum \lambda_i$ eşitlikleri, karakteristik polinomun tüm karmaşık kökleri katlılıklarıyla sayıldığında istisnasız her kare matris için sağlanır. Örneğin $R = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$ döndürme matrisinin reel özdeğeri yoktur, fakat $\mathbb{C}$ üzerindeki kökleri $i$ ve $-i$’dir: $i + (-i) = 0 = \text{iz}(R)$ ve $i(-i) = 1 = \det(R)$.`,
        ],
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Kuvvet, Ters ve Öteleme Matrislerinin Özdeğerleri',
        body: [
          String.raw`$A\mathbf{x} = \lambda\mathbf{x}$ ($\mathbf{x} \ne \mathbf{0}$) eşitliği sağlandığında aynı $\mathbf{x}$ özvektörü şu dönüşümleri de taşır:`,
          String.raw`1. Kuvvet: $A^k\mathbf{x} = \lambda^k\mathbf{x}$ ($A^k$ özdeğerleri $\lambda^k$).`,
          String.raw`2. Ters ($A$ terslenebilir ise $\lambda \ne 0$): her iki yana $A^{-1}$ uygulandığında $\mathbf{x} = \lambda A^{-1}\mathbf{x} \implies A^{-1}\mathbf{x} = \lambda^{-1}\mathbf{x}$ ($A^{-1}$ özdeğerleri $1/\lambda$).`,
          String.raw`3. Öteleme: $(A + cI_n)\mathbf{x} = (\lambda + c)\mathbf{x}$ ($A + cI_n$ özdeğerleri $\lambda + c$).`,
        ],
      },
      {
        type: 'paragraph',
        text: String.raw`Böylece özdeğer kuramı, kitabın önceki bölümlerinde ayrı ayrı kurduğumuz araçları tek çatı altında birleştirir: determinant ($\det(A - \lambda I) = 0$), alt uzay ve çekirdek ($E_\lambda = \text{Çek}(A - \lambda I)$), taban değişimi ve benzerlik ($D = P^{-1}AP$) ile iç çarpım ve Gram–Schmidt ($Q^T A Q = D$).`,
      },
    ],
    workedExamples: [
      {
        id: 'ch7-t4-ex-01',
        title: String.raw`$2 \times 2$ Simetrik Matrisin Ortogonal Köşegenleştirilmesi`,
        problem: String.raw`$$S = \begin{bmatrix} 2 & 2 \\ 2 & 5 \end{bmatrix}$$ simetrik matrisini ortogonal olarak köşegenleştiriniz ($Q^T S Q = D$).`,
        steps: [
          String.raw`Karakteristik denklem: $\text{iz}(S) = 7$, $\det(S) = 10 - 4 = 6 \implies \lambda^2 - 7\lambda + 6 = (\lambda - 6)(\lambda - 1) = 0$. İki reel kök: $\lambda_1 = 6$, $\lambda_2 = 1$.`,
          String.raw`$\lambda_1 = 6$ için: $S - 6I_2 = \begin{bmatrix} -4 & 2 \\ 2 & -1 \end{bmatrix} \implies x_2 = 2x_1 \implies \mathbf{v}_1 = (1, 2)$.`,
          String.raw`$\lambda_2 = 1$ için: $S - I_2 = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix} \implies x_1 = -2x_2 \implies \mathbf{v}_2 = (-2, 1)$.`,
          String.raw`Diklik kontrolü: $\mathbf{v}_1 \cdot \mathbf{v}_2 = 1(-2) + 2(1) = 0$ (beklendiği gibi dik). Normlar: $\|\mathbf{v}_1\| = \|\mathbf{v}_2\| = \sqrt{1^2 + 2^2} = \sqrt{5}$.`,
          String.raw`Birimleştirip sütun yaparsak $Q = \frac{1}{\sqrt{5}}\begin{bmatrix} 1 & -2 \\ 2 & 1 \end{bmatrix}$ ve $D = \begin{bmatrix} 6 & 0 \\ 0 & 1 \end{bmatrix}$. Doğrulama: $SQ = \frac{1}{\sqrt{5}}\begin{bmatrix} 6 & -2 \\ 12 & 1 \end{bmatrix}$ ve $Q^T SQ = \frac{1}{5}\begin{bmatrix} 1 & 2 \\ -2 & 1 \end{bmatrix}\begin{bmatrix} 6 & -2 \\ 12 & 1 \end{bmatrix} = \frac{1}{5}\begin{bmatrix} 30 & 0 \\ 0 & 5 \end{bmatrix} = \begin{bmatrix} 6 & 0 \\ 0 & 1 \end{bmatrix}$.`,
        ],
        finalAnswer: String.raw`$Q = \frac{1}{\sqrt{5}}\begin{bmatrix} 1 & -2 \\ 2 & 1 \end{bmatrix}$, $D = \begin{bmatrix} 6 & 0 \\ 0 & 1 \end{bmatrix}$.`,
      },
      {
        id: 'ch7-t4-ex-02',
        title: String.raw`Katlı Köklü $3 \times 3$ Simetrik Matris ve Gram–Schmidt (PDF s. 235–238)`,
        problem: String.raw`$$A = \begin{bmatrix} 3 & 0 & 3 \\ 0 & 6 & 0 \\ 3 & 0 & 3 \end{bmatrix}$$ simetrik matrisi için hem genel $P^{-1}AP$ hem de ortogonal $Q^T A Q$ köşegenleştirmesini bulunuz.`,
        steps: [
          String.raw`2. satıra göre $|A - \lambda I_3|$ açılımı: $(6 - \lambda)\big((3 - \lambda)^2 - 9\big) = (6 - \lambda)(\lambda^2 - 6\lambda) = -\lambda(\lambda - 6)^2 = 0$. Özdeğerler: $\lambda_1 = 0$ (basit), $\lambda_2 = \lambda_3 = 6$ (çift katlı).`,
          String.raw`$\lambda_1 = 0$ için: $3x + 3z = 0$ ve $6y = 0 \implies y = 0, x = -z \implies \mathbf{v}_1 = (1, 0, -1)$.`,
          String.raw`$\lambda = 6$ için: $A - 6I_3 = \begin{bmatrix} -3 & 0 & 3 \\ 0 & 0 & 0 \\ 3 & 0 & -3 \end{bmatrix} \implies x = z$, $y$ serbest. $E_6$ iki boyutludur ($m_g = m_a = 2$). Ders notunda (PDF s. 237) $\mathbf{v}_2 = (1, 0, 1)$ ve $\mathbf{v}_3 = (3, 1, 3)$ seçilerek geçerli bir $P$ kurulur; ancak $\mathbf{v}_2 \cdot \mathbf{v}_3 = 6 \ne 0$ olduğundan bu ikili birbirine dik değildir.`,
          String.raw`$E_6$ içinde Gram–Schmidt uygularsak: $\mathbf{w}_3 = \mathbf{v}_3 - \frac{\mathbf{v}_3 \cdot \mathbf{v}_2}{\mathbf{v}_2 \cdot \mathbf{v}_2}\mathbf{v}_2 = (3, 1, 3) - \frac{6}{2}(1, 0, 1) = (0, 1, 0)$. Artık $\mathbf{v}_1 = (1, 0, -1)$, $\mathbf{v}_2 = (1, 0, 1)$, $\mathbf{w}_3 = (0, 1, 0)$ üçlüsü ikişerli diktir.`,
          String.raw`Her vektörü birimleştirirsek $Q = \begin{bmatrix} 1/\sqrt{2} & 1/\sqrt{2} & 0 \\ 0 & 0 & 1 \\ -1/\sqrt{2} & 1/\sqrt{2} & 0 \end{bmatrix}$ ve $D = \begin{bmatrix} 0 & 0 & 0 \\ 0 & 6 & 0 \\ 0 & 0 & 6 \end{bmatrix}$ elde edilir. Kontrol: $AQ = \begin{bmatrix} 0 & 3\sqrt{2} & 0 \\ 0 & 0 & 6 \\ 0 & 3\sqrt{2} & 0 \end{bmatrix} = QD$ ve $Q^T AQ = D$.`,
        ],
        finalAnswer: String.raw`$Q = \begin{bmatrix} 1/\sqrt{2} & 1/\sqrt{2} & 0 \\ 0 & 0 & 1 \\ -1/\sqrt{2} & 1/\sqrt{2} & 0 \end{bmatrix}$, $D = \begin{bmatrix} 0 & 0 & 0 \\ 0 & 6 & 0 \\ 0 & 0 & 6 \end{bmatrix}$.`,
      },
      {
        id: 'ch7-t4-ex-03',
        title: 'Özdeğer Özellikleriyle Matrisi Bilmeden Hesap Yapma',
        problem: String.raw`Bir $3 \times 3$ matrisin özdeğerleri $\lambda_1 = 1$, $\lambda_2 = 2$, $\lambda_3 = -4$ ise $A^3$, $A^{-1}$ ve $A + 2I_3$ matrislerinin özdeğerlerini, determinantlarını ve izlerini bulunuz.`,
        steps: [
          String.raw`$A$’nın temel büyüklükleri: $\det(A) = 1 \cdot 2 \cdot (-4) = -8$ ve $\text{iz}(A) = 1 + 2 + (-4) = -1$. Sıfır özdeğer olmadığından $A$ terslenebilirdir.`,
          String.raw`$A^3$ için özdeğerler $\lambda_i^3$: $1, 8, -64$. Buradan $\det(A^3) = 1 \cdot 8 \cdot (-64) = -512 = (-8)^3$ ve $\text{iz}(A^3) = 1 + 8 - 64 = -55$.`,
          String.raw`$A^{-1}$ için özdeğerler $1/\lambda_i$: $1, \frac{1}{2}, -\frac{1}{4}$. Buradan $\det(A^{-1}) = -\frac{1}{8} = \frac{1}{\det(A)}$ ve $\text{iz}(A^{-1}) = 1 + \frac{1}{2} - \frac{1}{4} = \frac{5}{4}$.`,
          String.raw`$A + 2I_3$ için özdeğerler $\lambda_i + 2$: $3, 4, -2$. Buradan $\det(A + 2I_3) = 3 \cdot 4 \cdot (-2) = -24$ ve $\text{iz}(A + 2I_3) = 3 + 4 - 2 = 5 = \text{iz}(A) + 2 \cdot 3$.`,
        ],
        finalAnswer: String.raw`$A^3$: $\{1, 8, -64\}$, $\det = -512$, $\text{iz} = -55$; $A^{-1}$: $\{1, \frac{1}{2}, -\frac{1}{4}\}$, $\det = -\frac{1}{8}$, $\text{iz} = \frac{5}{4}$; $A + 2I_3$: $\{3, 4, -2\}$, $\det = -24$, $\text{iz} = 5$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch7-t4-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Bir $3 \times 3$ matrisin özdeğerleri $\lambda_1 = 2$, $\lambda_2 = -3$, $\lambda_3 = 5$ ise $\det(A)$, $\text{iz}(A)$ ve $A$’nın terslenebilir olup olmadığını bulunuz.`,
        steps: [
          String.raw`$\det(A) = \lambda_1\lambda_2\lambda_3 = 2(-3)(5) = -30$.`,
          String.raw`$\text{iz}(A) = \lambda_1 + \lambda_2 + \lambda_3 = 2 - 3 + 5 = 4$.`,
          String.raw`$\lambda = 0$ bir özdeğer olmadığından ($\det(A) = -30 \ne 0$) $A$ terslenebilirdir (regülerdir).`,
        ],
        answer: String.raw`$\det(A) = -30$, $\text{iz}(A) = 4$; terslenebilirdir.`,
      },
      {
        id: 'ch7-t4-try-02',
        difficulty: 'Orta',
        prompt: String.raw`$$A = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$$ simetrik matrisini ortogonal olarak köşegenleştirip $Q^T A Q = D$ eşitliğini doğrulayınız.`,
        steps: [
          String.raw`$\text{iz}(A) = 0$, $\det(A) = -1 \implies \lambda^2 - 1 = 0 \implies \lambda_1 = 1$, $\lambda_2 = -1$.`,
          String.raw`$\lambda_1 = 1 \implies \mathbf{v}_1 = (1, 1)$; $\lambda_2 = -1 \implies \mathbf{v}_2 = (-1, 1)$. İkisi diktir ($\mathbf{v}_1 \cdot \mathbf{v}_2 = 0$) ve normları $\sqrt{2}$’dir.`,
          String.raw`$Q = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix}$ ve $D = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$. Kontrol: $AQ = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}$ ve $Q^T AQ = \frac{1}{2}\begin{bmatrix} 2 & 0 \\ 0 & -2 \end{bmatrix} = D$.`,
        ],
        answer: String.raw`$Q = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix}$, $D = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$.`,
      },
      {
        id: 'ch7-t4-try-03',
        difficulty: 'Orta',
        prompt: String.raw`Terslenebilir bir $B$ matrisinin özdeğerleri $-2, 3, 4$ ise $B^2 - I_3$ ve $B^{-1}$ matrislerinin özdeğerleri ile $\det(B^2 - I_3)$ değerini bulunuz.`,
        steps: [
          String.raw`$B^2 - I_3$ özdeğerleri $\lambda_i^2 - 1$ kuralından: $(-2)^2 - 1 = 3$, $3^2 - 1 = 8$, $4^2 - 1 = 15$.`,
          String.raw`Determinant bu özdeğerlerin çarpımıdır: $\det(B^2 - I_3) = 3 \cdot 8 \cdot 15 = 360$.`,
          String.raw`$B^{-1}$ özdeğerleri $1/\lambda_i$ kuralından: $-\frac{1}{2}$, $\frac{1}{3}$, $\frac{1}{4}$.`,
        ],
        answer: String.raw`$B^2 - I_3$: $\{3, 8, 15\}$, $\det = 360$; $B^{-1}$: $\{-\frac{1}{2}, \frac{1}{3}, \frac{1}{4}\}$.`,
      },
    ],
  },
];
