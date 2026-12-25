import type { TopicContent } from '../../types/curriculum';

export const CH04A_TOPICS: TopicContent[] = [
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
        text: String.raw`Düzlemde iki oku uç uca eklemek, iki polinomu aynı dereceli terimlerden toplamak, iki $2 \times 2$ matrisi giriş giriş toplamak ve iki sürekli fonksiyonu bir reel sayıyla ölçeklemek ilk bakışta bambaşka işlemler gibi görünür. Ancak cebirsel olarak hepsi aynı on kurala uyar. Lineer cebirdeki teoremleri oklar, polinomlar, matrisler ve fonksiyonlar için dört kez ayrı ayrı kanıtlamak yerine ortak kuralları tek bir soyut yapıda toplarız. Bu yapıya vektör uzayı, içindeki nesnelere de vektör deriz.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Reel Vektör Uzayının 10 Aksiyomu',
        body: [
          String.raw`Boş olmayan bir $V$ kümesi üzerinde iki işlem tanımlansın: her $\mathbf{u}, \mathbf{v} \in V$ çiftine bir toplam ($\mathbf{u} + \mathbf{v}$) ve her $\lambda \in \mathbb{R}$ skaleri ile her $\mathbf{u} \in V$ elemanına bir skaler çarpım ($\lambda \mathbf{u}$) karşılık gelsin. Aşağıdaki 10 aksiyom her $\mathbf{u}, \mathbf{v}, \mathbf{w} \in V$ ve her $\lambda, \mu \in \mathbb{R}$ için sağlanıyorsa $V$ bir reel vektör uzayıdır (kaynak PDF s. 94–95’te 4. aksiyom $\mathbf{x} + \mathbf{0} = \mathbf{0} + \mathbf{x} = \mathbf{x}$ gösterimiyle de verilir):`,
        ],
        latex: String.raw`\begin{aligned}
\text{Toplama aksiyomları (1–5):} & \\
1.\ & \mathbf{u} + \mathbf{v} \in V \quad \text{(toplamaya göre kapalılık)} \\
2.\ & \mathbf{u} + \mathbf{v} = \mathbf{v} + \mathbf{u} \quad \text{(değişme)} \\
3.\ & \mathbf{u} + (\mathbf{v} + \mathbf{w}) = (\mathbf{u} + \mathbf{v}) + \mathbf{w} \quad \text{(birleşme)} \\
4.\ & \exists\,\mathbf{0} \in V:\ \mathbf{u} + \mathbf{0} = \mathbf{0} + \mathbf{u} = \mathbf{u} \quad \text{(sıfır vektörü)} \\
5.\ & \forall\,\mathbf{u} \in V,\ \exists\,(-\mathbf{u}) \in V:\ \mathbf{u} + (-\mathbf{u}) = (-\mathbf{u}) + \mathbf{u} = \mathbf{0} \quad \text{(negatif eleman)} \\
\text{Skaler çarpma aksiyomları (6–10):} & \\
6.\ & \lambda\mathbf{u} \in V \quad \text{(skaler çarpmaya göre kapalılık)} \\
7.\ & \lambda(\mathbf{u} + \mathbf{v}) = \lambda\mathbf{u} + \lambda\mathbf{v} \quad \text{(soldan dağılma)} \\
8.\ & (\lambda + \mu)\mathbf{u} = \lambda\mathbf{u} + \mu\mathbf{u} \quad \text{(sağdan dağılma)} \\
9.\ & \lambda(\mu\mathbf{u}) = (\lambda\mu)\mathbf{u} \quad \text{(skaler birleşme)} \\
10.\ & 1 \cdot \mathbf{u} = \mathbf{u} \quad \text{(birim skaler)}
\end{aligned}`,
      },
      {
        type: 'heading',
        text: '10 Aksiyomu Ezberlemek Yerine Görevlerine Göre Okumak',
      },
      {
        type: 'paragraph',
        text: String.raw`Aksiyomları üç küçük gruba ayırmak mantığını hızla netleştirir. İlk olarak kapalılık aksiyomları (1 ve 6), yapılan işlemlerin kümenin dışına taşmasını engeller; örneğin tam sayılar üzerinde $1/2$ ile çarpma dışarı çıktığı için kapalılık bozulur. İkinci grup (2, 3, 4 ve 5) toplama işlemini güvenli kılar: sıranın ve parantezin önemi yoktur, etkisiz bir sıfır vektörü bulunur ve her elemanın negatifi sayesinde çıkarma tanımlanabilir. Son grup (7, 8, 9 ve 10) ise toplama ile skaler ölçeklemenin birbiriyle uyumunu garanti eder. Özellikle 10. aksiyom ($1 \cdot \mathbf{u} = \mathbf{u}$) gereksiz görünse de, her vektörü sıfıra ezen $\lambda \odot \mathbf{u} = \mathbf{0}$ gibi bozuk çarpımların ilk dokuz aksiyomu geçip vektör uzayı sayılmasını önler.`,
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Skaler Cisim ve Kaynak PDF’te Küçük Bir Gösterim Notu',
        body: [
          String.raw`Skalerler $\mathbb{R}$ yerine kompleks sayılar $\mathbb{C}$ kümesinden seçilirse yapı kompleks vektör uzayı adını alır (PDF s. 94); aksi belirtilmedikçe bu rehberde skalerler reeldir.`,
          String.raw`Ayrıca kaynak PDF s. 98’de sürekli fonksiyonlar için 10. aksiyom yazılırken sabit fonksiyon $I(t) = 1$ üzerinden $(I \otimes f)(t) = I(t)f(t) = f(t)$ ifadesi kullanılmıştır. Bu aslında iki fonksiyonun çarpımıdır; 10. aksiyomun gerçek anlamı skaler olan $1 \in \mathbb{R}$ sayısının her fonksiyonu kendisine götürmesidir: $(1 \odot f)(t) = 1 \cdot f(t) = f(t)$.`,
        ],
      },
      {
        type: 'heading',
        text: 'Beş Klasik Vektör Uzayı',
      },
      {
        type: 'table',
        headers: ['Vektör Uzayı', 'Tipik Eleman', String.raw`Sıfır Vektörü ($\mathbf{0}$)`, 'Standart Toplama / Skaler Çarpma'],
        rows: [
          [String.raw`$\{\mathbf{0}\}$ (sıfır uzayı)`, String.raw`Yalnızca $\mathbf{0}$`, String.raw`$\mathbf{0}$`, String.raw`$\mathbf{0} + \mathbf{0} = \mathbf{0}$, $\lambda \cdot \mathbf{0} = \mathbf{0}$`],
          [String.raw`$\mathbb{R}^n$`, String.raw`$(x_1, x_2, \dots, x_n)$`, String.raw`$(0, 0, \dots, 0)$`, String.raw`Bileşen bileşen toplama ve ölçekleme`],
          [String.raw`$P_n(\mathbb{R})$ ve $P(\mathbb{R})$`, String.raw`$a_0 + a_1 x + \cdots + a_n x^n$`, String.raw`Sıfır polinomu ($0$)`, String.raw`Aynı dereceli katsayıların toplamı ve ölçeklenmesi`],
          [String.raw`$M_{m\times n}(\mathbb{R})$`, String.raw`$m \times n$ reel matris`, String.raw`Tüm girişleri $0$ olan matris`, String.raw`Karşılıklı girişlerin toplamı ve ölçeklenmesi`],
          [String.raw`$C(\mathbb{R})$ ve $F(\mathbb{R})$`, String.raw`Sürekli / tüm reel fonksiyonlar`, String.raw`Her $t \in \mathbb{R}$ için $g(t) = 0$`, String.raw`Noktasal: $(f+g)(t)=f(t)+g(t)$, $(\lambda f)(t)=\lambda f(t)$`],
        ],
        caption: String.raw`Sıfır vektörü her zaman alışılmış $0$ sayısı değildir; ilgili uzayda toplamayı etkilemeyen elemandır.`,
      },
      {
        type: 'paragraph',
        text: String.raw`Burada küçük ama önemli bir inceliğe dikkat edin: $P_n(\mathbb{R})$, derecesi en fazla $n$ olan polinomlarla birlikte sıfır polinomunu da içerir. İki polinom toplandığında en yüksek dereceli terimler birbirini götürebilir; derece düşebilir ama hiçbir zaman $\max(\deg p_1, \deg p_2)$ değerini aşamaz. Bu yüzden $P_n(\mathbb{R})$ toplamaya göre kapalıdır. Benzer şekilde sürekli iki fonksiyonun toplamı ve reel katı yine süreklidir; dolayısıyla $C(\mathbb{R})$, tüm reel fonksiyonların uzayı olan $F(\mathbb{R})$ içinde yaşayan bir vektör uzayıdır.`,
      },
      {
        type: 'heading',
        text: '10 Aksiyomdan Otomatik Doğan Temel Sonuçlar',
      },
      {
        type: 'paragraph',
        text: String.raw`Tanımda $0 \cdot \mathbf{u} = \mathbf{0}$ ya da $(-1)\mathbf{u} = -\mathbf{u}$ kurallarının ayrıca listelenmediğini fark etmiş olabilirsiniz. Bunun nedeni bu eşitliklerin yeni varsayımlar değil, zaten kabul ettiğimiz 10 aksiyomdan doğrudan kanıtlanabilen teoremler olmasıdır. Aksiyomlar listesini mümkün olduğunca yalın tutar, gerisini ispatla elde ederiz.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Vektör Uzaylarının Temel Cebirsel Sonuçları',
        body: [
          String.raw`Her reel vektör uzayı $V$, her $\mathbf{u} \in V$ ve her $\lambda \in \mathbb{R}$ için şunlar sağlanır:`,
          String.raw`1. Sıfır vektörü $\mathbf{0}$ tektir.`,
          String.raw`2. Her $\mathbf{u} \in V$ vektörünün negatifi $-\mathbf{u}$ tektir.`,
          String.raw`3. $0 \cdot \mathbf{u} = \mathbf{0}$ (buradaki sol $0$ reel skaler, sağ $\mathbf{0}$ vektördür).`,
          String.raw`4. $\lambda \cdot \mathbf{0} = \mathbf{0}$.`,
          String.raw`5. $(-1)\mathbf{u} = -\mathbf{u}$.`,
          String.raw`6. $\lambda \mathbf{u} = \mathbf{0}$ ise $\lambda = 0$ veya $\mathbf{u} = \mathbf{0}$ olur.`,
        ],
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\text{(3) } 0\mathbf{u} &= (0 + 0)\mathbf{u} = 0\mathbf{u} + 0\mathbf{u} \quad \text{(Aksiyom 8)} \\
\implies \mathbf{0} = 0\mathbf{u} + (-(0\mathbf{u})) &= (0\mathbf{u} + 0\mathbf{u}) + (-(0\mathbf{u})) = 0\mathbf{u} + \mathbf{0} = 0\mathbf{u} \quad \text{(Aksiyom 5, 3, 4)} \\[6pt]
\text{(5) } (-1)\mathbf{u} + \mathbf{u} &= (-1)\mathbf{u} + 1\mathbf{u} = (-1 + 1)\mathbf{u} = 0\mathbf{u} = \mathbf{0} \quad \text{(Aksiyom 10, 8 ve (3))} \\
&\implies (-1)\mathbf{u} = -\mathbf{u} \quad \text{(negatifin tekliğinden)}
\end{aligned}`,
        caption: String.raw`Aynı sadeleştirme fikri (4) için de çalışır: $\lambda\mathbf{0} = \lambda(\mathbf{0}+\mathbf{0}) = \lambda\mathbf{0} + \lambda\mathbf{0}$ eşitliğine $-(\lambda\mathbf{0})$ ekleyince $\lambda\mathbf{0} = \mathbf{0}$ bulunur.`,
      },
      {
        type: 'heading',
        text: 'Alışılmadık İşlemler ve Sık Bozulma Noktaları',
      },
      {
        type: 'table',
        headers: ['Aday Yapı', 'Bozulan Aksiyom', 'Somut Karşı Örnek'],
        rows: [
          [String.raw`$\mathbb{R}^+$ üzerinde standart $+$ ve $\cdot$`, String.raw`6 (ve 4, 5)`, String.raw`$(-1)\cdot 2 = -2 \notin \mathbb{R}^+$`],
          [String.raw`$\mathbb{Z}^2$ üzerinde reel skalerlerle standart $+, \cdot$`, String.raw`6 (skaler kapalılık)`, String.raw`$\frac{1}{2}(1, 0) = (\frac{1}{2}, 0) \notin \mathbb{Z}^2$`],
          [String.raw`$\mathbb{R}^2$, standart $+$, $\lambda \odot (x, y) = (\lambda x, y)$`, String.raw`8 (sağdan dağılma)`, String.raw`$2 \odot (1,1) = (2,1) \ne (2,2) = (1,1) \oplus (1,1)$`],
          [String.raw`$\mathbb{R}^2$, standart $+$, $\lambda \odot (x, y) = (\lambda x, 0)$`, String.raw`10 (birim skaler)`, String.raw`$1 \odot (1, 1) = (1, 0) \ne (1, 1)$`],
          [String.raw`$\mathbb{R}^2$, $(x_1,y_1)\oplus(x_2,y_2)=(x_1+x_2+1,y_1+y_2)$, standart $\cdot$`, String.raw`7 (soldan dağılma)`, String.raw`$2((0,0)\oplus(0,0))=(2,0) \ne (1,0) = (0,0)\oplus(0,0)$`],
        ],
        caption: String.raw`Bir yapının vektör uzayı olmadığını göstermek için tek bir somut karşı örnek yeterlidir.`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Tek Örnekle Kanıt Olmaz, Tek Karşı Örnek Yeter',
        body: [
          String.raw`Bir kümenin vektör uzayı olduğunu kanıtlamak için 10 aksiyomun hepsini keyfi harflerle ($\mathbf{u}, \mathbf{v}, \mathbf{w} \in V$ ve $\lambda, \mu \in \mathbb{R}$) doğrulamanız gerekir; sayı verip tuttuğunu görmek kanıt sayılmaz.`,
          String.raw`Buna karşılık bir kümenin vektör uzayı olmadığını kanıtlamak için bozulan tek bir aksiyom bulup somut sayılarla sol ve sağ tarafın eşit olmadığını göstermeniz yeterlidir. Ayrıca 5. aksiyomu (negatif eleman) test etmeden önce mutlaka 4. aksiyomdan sıfır vektörünü doğru bulmalısınız; sıfır vektörü her zaman $0$ değildir.`,
        ],
      },
      {
        type: 'list',
        ordered: true,
        items: [
          String.raw`Kümenin boş olmadığını ve $\oplus$ ile $\odot$ işlemlerinin tam kuralını dikkatle yazın.`,
          String.raw`Önce en sık kırılan 1. ve 6. aksiyomları (kapalılık) kontrol edin.`,
          String.raw`$\mathbf{u} \oplus \mathbf{e} = \mathbf{u}$ denklemini çözerek aday sıfır vektörünü bulun ve $\mathbf{e} \in V$ olduğunu doğrulayın; ardından $\mathbf{u} \oplus \mathbf{y} = \mathbf{e}$ denkleminden negatifi arayın.`,
          String.raw`Alışılmadık skaler çarpma varsa özellikle 7, 8 ve 10. aksiyomları hem küçük sayılarla yoklayın hem de tutuyorsa genel sembollerle kanıtlayın.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch4-t1-ex-01',
        title: 'Alışılmadık İşlemli Pozitif Reel Sayılar Uzayı',
        problem: String.raw`Pozitif reel sayılar kümesi $V = \mathbb{R}^+$ üzerinde toplama ve skaler çarpma $x \oplus y = xy$ ve $\lambda \odot x = x^\lambda$ olarak tanımlansın. Sıfır vektörünü ve $-x$ negatifini bulup $V$’nin reel vektör uzayı olup olmadığını 10 aksiyom üzerinden kontrol ediniz.`,
        steps: [
          String.raw`Aksiyom 1 ve 6 (kapalılık): Her $x, y > 0$ ve $\lambda \in \mathbb{R}$ için $xy > 0$ ve $x^\lambda = e^{\lambda \ln x} > 0$ olduğundan sonuçların ikisi de $\mathbb{R}^+$ içinde kalır.`,
          String.raw`Aksiyom 2 ve 3 (değişme ve birleşme): Reel çarpmada sıra ve parantez önemsiz olduğundan $x \oplus y = xy = yx = y \oplus x$ ve $x \oplus (y \oplus z) = x(yz) = (xy)z = (x \oplus y) \oplus z$ sağlanır.`,
          String.raw`Aksiyom 4 (sıfır vektörü): Yeni toplama kuralıyla $x \oplus e = x$, yani $xe = x$ denklemini çözeriz. Her $x > 0$ sıfırdan farklı olduğu için $e = 1$ bulunur ve $1 > 0$ olduğundan $1 \in \mathbb{R}^+$ olur. Kontrol: $x \oplus 1 = 1 \oplus x = x$.`,
          String.raw`Aksiyom 5 (negatif eleman): $x \oplus y = e$, yani $xy = 1$ denklemini çözersek $y = \frac{1}{x}$. $x > 0$ iken $\frac{1}{x} > 0$ olduğundan $-x = \frac{1}{x} \in \mathbb{R}^+$ sağlanır.`,
          String.raw`Aksiyom 7 ve 8 (dağılma): Soldan $\lambda \odot (x \oplus y) = (xy)^\lambda = x^\lambda y^\lambda = (\lambda \odot x) \oplus (\lambda \odot y)$. Sağdan $(\lambda + \mu) \odot x = x^{\lambda + \mu} = x^\lambda x^\mu = (\lambda \odot x) \oplus (\mu \odot x)$.`,
          String.raw`Aksiyom 9 ve 10 (skaler birleşme ve birim skaler): $\lambda \odot (\mu \odot x) = (x^\mu)^\lambda = x^{\lambda\mu} = (\lambda\mu) \odot x$ ve $1 \odot x = x^1 = x$. On aksiyomun tamamı sağlandığından $(\mathbb{R}^+, \oplus, \odot)$ bir reel vektör uzayıdır.`,
        ],
        finalAnswer: String.raw`Evet, reel vektör uzayıdır. Sıfır vektörü $1$, $x$’in negatifi $1/x$’tir.`,
      },
      {
        id: 'ch4-t1-ex-02',
        title: '9 Aksiyomun Tuttuğu Sinsi Bir Karşı Örnek',
        problem: String.raw`$\mathbb{R}^2$ üzerinde $(x_1, y_1) \oplus (x_2, y_2) = (x_1 + x_2, y_1 + y_2)$ ve $\lambda \odot (x, y) = (\lambda x, \lambda^2 y)$ tanımlansın. Bu yapının bir reel vektör uzayı olup olmadığını belirleyiniz.`,
        steps: [
          String.raw`Toplama standart olduğundan Aksiyom 1–5 doğrudan sağlanır. Skaler çarpma da her zaman $\mathbb{R}^2$ içinde kaldığından Aksiyom 6 sağlanır.`,
          String.raw`Şaşırtıcı biçimde Aksiyom 7 ($\lambda^2(y_1+y_2) = \lambda^2 y_1 + \lambda^2 y_2$), Aksiyom 9 ($\lambda^2(\mu^2 y) = (\lambda\mu)^2 y$) ve Aksiyom 10 ($1^2 y = y$) da sağlanır. Bu yüzden ilk bakışta doğru gibi görünebilir.`,
          String.raw`Geriye kalan Aksiyom 8’i (sağdan dağılma) test edelim: $(\lambda + \mu) \odot \mathbf{u}$ ile $(\lambda \odot \mathbf{u}) \oplus (\mu \odot \mathbf{u})$ eşit mi? İkinci bileşende $(\lambda + \mu)^2 y = (\lambda^2 + 2\lambda\mu + \mu^2)y$ gelirken sağ tarafta $(\lambda^2 + \mu^2)y$ gelir; aradaki $2\lambda\mu y$ terimi yüzünden eşitlik bozulur.`,
          String.raw`Somut bir karşı örnek verelim: $\mathbf{u} = (0, 1)$, $\lambda = 1$, $\mu = 1$ seçilir. Sol taraf $(1 + 1) \odot (0, 1) = 2 \odot (0, 1) = (0, 2^2 \cdot 1) = (0, 4)$ olur. Sağ taraf ise $(1 \odot (0, 1)) \oplus (1 \odot (0, 1)) = (0, 1) \oplus (0, 1) = (0, 2)$ olur.`,
          String.raw`$(0, 4) \ne (0, 2)$ olduğu için 8. aksiyom bozulur ve yapı bir vektör uzayı değildir.`,
        ],
        finalAnswer: String.raw`Hayır, vektör uzayı değildir (Aksiyom 8 bozulur).`,
      },
      {
        id: 'ch4-t1-ex-03',
        title: 'Aksiyomlardan İspat: Sadeleştirme ve Sıfır Çarpım Özelliği',
        problem: String.raw`Keyfi bir reel vektör uzayı $V$ içinde yalnız 10 aksiyom ve temel sonuç $\alpha \mathbf{0} = \mathbf{0}$ kullanılarak (a) $\mathbf{u} + \mathbf{v} = \mathbf{u} + \mathbf{w} \implies \mathbf{v} = \mathbf{w}$ olduğunu ve (b) $\lambda \mathbf{u} = \mathbf{0} \implies \lambda = 0$ veya $\mathbf{u} = \mathbf{0}$ olduğunu kanıtlayınız.`,
        steps: [
          String.raw`(a) $\mathbf{u} + \mathbf{v} = \mathbf{u} + \mathbf{w}$ eşitliği sağlansın. Aksiyom 5 gereği $\mathbf{u}$’nun negatifi $-\mathbf{u} \in V$ vardır; her iki tarafa soldan ekleriz: $(-\mathbf{u}) + (\mathbf{u} + \mathbf{v}) = (-\mathbf{u}) + (\mathbf{u} + \mathbf{w})$.`,
          String.raw`Aksiyom 3 (birleşme) ile parantezleri kaydırırız: $((-\mathbf{u}) + \mathbf{u}) + \mathbf{v} = ((-\mathbf{u}) + \mathbf{u}) + \mathbf{w}$. Aksiyom 5’ten $(-\mathbf{u}) + \mathbf{u} = \mathbf{0}$ olduğundan $\mathbf{0} + \mathbf{v} = \mathbf{0} + \mathbf{w}$ elde edilir. Aksiyom 4 ile $\mathbf{v} = \mathbf{w}$ çıkar.`,
          String.raw`(b) $\lambda \mathbf{u} = \mathbf{0}$ olsun. Eğer $\lambda = 0$ ise iddia zaten doğrudur. Diyelim ki $\lambda \ne 0$; o hâlde $\lambda \in \mathbb{R}$ sayısının çarpımsal tersi $\frac{1}{\lambda} \in \mathbb{R}$ mevcuttur.`,
          String.raw`Eşitliğin her iki tarafını $\frac{1}{\lambda}$ skaleriyle çarparız: $\frac{1}{\lambda}(\lambda \mathbf{u}) = \frac{1}{\lambda}\mathbf{0}$. Sağ taraf $\alpha \mathbf{0} = \mathbf{0}$ sonucundan $\mathbf{0}$ olur. Sol taraf ise Aksiyom 9 ile $\left(\frac{1}{\lambda} \cdot \lambda\right)\mathbf{u} = 1 \cdot \mathbf{u}$ ve Aksiyom 10 ile $\mathbf{u}$ olur. Dolayısıyla $\mathbf{u} = \mathbf{0}$.`,
        ],
        finalAnswer: String.raw`İki özellik de doğrudan aksiyomlardan kanıtlanmıştır.`,
      },
    ],
    tryIt: [
      {
        id: 'ch4-t1-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$\mathbb{R}^2$ üzerinde $(x_1, y_1) \oplus (x_2, y_2) = (x_1 + x_2, y_1 + y_2)$ ve $\lambda \odot (x, y) = (\lambda x, y)$ tanımlanırsa bu yapı bir vektör uzayı mıdır?`,
        hint: String.raw`8. aksiyomu ($(\lambda + \mu)\odot \mathbf{u} = (\lambda\odot\mathbf{u}) \oplus (\mu\odot\mathbf{u})$) küçük sayılarla deneyin.`,
        steps: [
          String.raw`Skaler çarpma yalnızca birinci bileşeni ölçeklediği için 8. aksiyomdan şüpheleniriz. Karşı örnek olarak $\mathbf{u} = (1, 1)$, $\lambda = 1$, $\mu = 1$ seçelim.`,
          String.raw`Sol taraf: $(1 + 1) \odot (1, 1) = 2 \odot (1, 1) = (2 \cdot 1,\, 1) = (2, 1)$.`,
          String.raw`Sağ taraf: $(1 \odot (1, 1)) \oplus (1 \odot (1, 1)) = (1, 1) \oplus (1, 1) = (2, 2)$.`,
          String.raw`$(2, 1) \ne (2, 2)$ olduğundan 8. aksiyom sağlanmaz.`,
        ],
        answer: String.raw`Hayır, vektör uzayı değildir (Aksiyom 8 bozulur).`,
      },
      {
        id: 'ch4-t1-try-02',
        difficulty: 'Temel',
        prompt: String.raw`$\mathbb{R}^2$ üzerinde standart toplama ve $\lambda \odot (x, y) = (\lambda x, 0)$ skaler çarpması tanımlanırsa hangi aksiyom bozulur?`,
        hint: String.raw`Birim skaler olan $\lambda = 1$ ile $(0, 1)$ vektörünü çarpın.`,
        steps: [
          String.raw`Bu işlemde ilk 9 aksiyomun tamamı sağlanır (örneğin 7. aksiyomda her iki taraf da $(\lambda(x_1+x_2), 0)$ çıkar).`,
          String.raw`Ancak 10. aksiyom ($1 \odot \mathbf{u} = \mathbf{u}$) için $\mathbf{u} = (0, 1)$ seçersek $1 \odot (0, 1) = (1 \cdot 0,\, 0) = (0, 0) \ne (0, 1)$ bulunur.`,
          String.raw`Tek bir karşı örnek yapının vektör uzayı olmadığını kanıtlar.`,
        ],
        answer: String.raw`Hayır, 10. aksiyom ($1 \odot \mathbf{u} = \mathbf{u}$) bozulur.`,
      },
      {
        id: 'ch4-t1-try-03',
        difficulty: 'Orta',
        prompt: String.raw`$V = \mathbb{R}$ üzerinde $x \oplus y = x + y - 1$ ve $\lambda \odot x = 1 + \lambda(x - 1)$ işlemleri tanımlanmıştır. Sıfır vektörünü, $x = 5$ elemanının negatifini bulunuz ve 7. aksiyomu doğrulayınız.`,
        hint: String.raw`Sıfır vektörü için $x \oplus e = x$ denklemini çözün.`,
        steps: [
          String.raw`Sıfır vektörü: $x \oplus e = x \implies x + e - 1 = x \implies e = 1 \in \mathbb{R}$. Kontrol: $x \oplus 1 = x + 1 - 1 = x$.`,
          String.raw`$x = 5$ elemanının negatifi: $5 \oplus y = e = 1 \implies 5 + y - 1 = 1 \implies y + 4 = 1 \implies y = -3$. Kontrol: $5 \oplus (-3) = 5 - 3 - 1 = 1$.`,
          String.raw`Aksiyom 7 sol taraf: $\lambda \odot (x \oplus y) = 1 + \lambda((x + y - 1) - 1) = 1 + \lambda(x + y - 2) = 1 + \lambda x + \lambda y - 2\lambda$.`,
          String.raw`Aksiyom 7 sağ taraf: $(\lambda \odot x) \oplus (\lambda \odot y) = (1 + \lambda(x - 1)) + (1 + \lambda(y - 1)) - 1 = 1 + \lambda x - \lambda + \lambda y - \lambda = 1 + \lambda x + \lambda y - 2\lambda$. İki taraf özdeştir.`,
        ],
        answer: String.raw`Sıfır vektörü $1$, $5$’in negatifi $-3$’tür; 7. aksiyom her $\lambda, x, y \in \mathbb{R}$ için sağlanır.`,
      },
      {
        id: 'ch4-t1-try-04',
        difficulty: 'İleri',
        prompt: String.raw`Alışılmış noktasal toplama ve skaler çarpma ile $W = \{f : \mathbb{R} \to \mathbb{R} \mid f(0) = 1\}$ kümesi bir reel vektör uzayı mıdır?`,
        hint: String.raw`Sabit $f(t) = 1$ fonksiyonu için $(f + f)(0)$ ve sıfır fonksiyonunun $0$ noktasındaki değerini kontrol edin.`,
        steps: [
          String.raw`Küme boş değildir çünkü $f(t) = 1$ fonksiyonu $f(0) = 1$ koşulunu sağlar ve $W$ içindedir.`,
          String.raw`Ancak $f, g \in W$ alırsak $(f + g)(0) = f(0) + g(0) = 1 + 1 = 2 \ne 1$ olduğundan $f + g \notin W$ olur; 1. aksiyom (toplamaya göre kapalılık) bozulur.`,
          String.raw`Benzer şekilde skaler kapalılık (6. aksiyom) da $(2f)(0) = 2 \cdot 1 = 2 \ne 1$ yüzünden bozulur ve sıfır fonksiyonu $0(0) = 0 \ne 1$ olduğu için 4. aksiyom da sağlanmaz.`,
        ],
        answer: String.raw`Hayır, vektör uzayı değildir (1, 4 ve 6. aksiyomlar bozulur).`,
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
        text: 'Büyük Uzayın İçinde Kendi Kendine Yeten Düz Dünya',
      },
      {
        type: 'paragraph',
        text: String.raw`Bir vektör uzayının alt uzayı, üst uzayın içinde yaşayan fakat kendi başına da eksiksiz bir vektör uzayı oluşturan düz ve orijinden geçen bir alt kümedir. Geometrik olarak ne kadar dar olursa olsun, içinden seçtiğiniz iki vektörü topladığınızda ya da bir vektörü istediğiniz reel sayıyla uzatıp ters çevirdiğinizde asla kümenin dışına çıkmazsınız.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: '3 Adımlı Alt Uzay Testi (Neden 10 Aksiyom Gerekmez?)',
        body: [
          String.raw`$W$, bir reel vektör uzayı $V$’nin alt kümesi olsun. Değişme, birleşme, dağılma ve $1 \cdot \mathbf{x} = \mathbf{x}$ aksiyomları (2, 3, 7, 8, 9 ve 10) zaten $V$’nin tüm elemanları için doğru olduğundan $W$’ye otomatik miras kalır. Sıfır vektörü ve negatif eleman ise kapalılık ile boş olmamadan türer: $W$ içinde herhangi bir $\mathbf{x}$ varsa skaler kapalılıkla $\mathbf{0} = 0\mathbf{x} \in W$ ve $-\mathbf{x} = (-1)\mathbf{x} \in W$ elde edilir.`,
          String.raw`Bu yüzden 10 aksiyom yerine yalnız şu 3 şartı kontrol etmek yeterlidir (kaynak PDF s. 99’da $W \ne \varnothing$ baştan varsayılarak yalnız 2. ve 3. şart yazılır):`,
          String.raw`1. $\mathbf{0} \in W$ (en pratik boş olmama kontrolü).`,
          String.raw`2. Her $\mathbf{x}, \mathbf{y} \in W$ için $\mathbf{x} + \mathbf{y} \in W$ (toplamaya göre kapalılık).`,
          String.raw`3. Her $\mathbf{x} \in W$ ve $\lambda \in \mathbb{R}$ için $\lambda \mathbf{x} \in W$ (skaler çarpmaya göre kapalılık).`,
        ],
      },
      {
        type: 'diagram',
        diagramId: 'subspace-origin-plane',
        caption: String.raw`$\mathbb{R}^2$’de $y = mx$ doğrusu orijinden geçer ve hem toplamaya hem skaler çarpmaya kapalıdır; kaydırılmış $y = mx + 2$ doğrusu orijini kaçırdığı için alt uzay değildir.`,
      },
      {
        type: 'heading',
        text: String.raw`$\mathbb{R}^2$ ve $\mathbb{R}^3$ İçindeki Tüm Alt Uzaylar`,
      },
      {
        type: 'list',
        items: [
          String.raw`Her vektör uzayı $V$ için en az iki aşikâr alt uzay vardır: sıfır alt uzayı $\{\mathbf{0}\}$ ve uzayın tamamı $V$.`,
          String.raw`$\mathbb{R}^2$ içindeki olası tüm alt uzaylar: $\{(0, 0)\}$, orijinden geçen doğrular ve $\mathbb{R}^2$’nin tamamı.`,
          String.raw`$\mathbb{R}^3$ içindeki olası tüm alt uzaylar: $\{(0, 0, 0)\}$, orijinden geçen doğrular, orijinden geçen düzlemler ve $\mathbb{R}^3$’ün tamamı.`,
        ],
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Tek Satırlık Birleşik Test',
        body: [
          String.raw`Toplama ve skaler kapalılık tek bir koşulda birleştirilebilir: $\mathbf{0} \in W$ ve her $\mathbf{u}, \mathbf{v} \in W$ ile $\alpha, \beta \in \mathbb{R}$ için $\alpha \mathbf{u} + \beta \mathbf{v} \in W$. Gerçekten $\alpha = \beta = 1$ seçmek toplamayı, $\beta = 0$ seçmek ise skaler çarpmayı verir. İki veya üç şartlı sürüm birbirine tamamen eşdeğerdir; hangisi daha okunaklıysa onu kullanabilirsiniz.`,
        ],
      },
      {
        type: 'heading',
        text: String.raw`$\mathbb{R}^n$, $P_n$ ve $M_{n\times n}$ Uzaylarında Klasik Tuzaklar`,
      },
      {
        type: 'table',
        headers: ['Ortam ve Alt Küme', 'Alt Uzay mı?', 'Neden? / Hızlı Karşı Örnek'],
        rows: [
          [String.raw`$\mathbb{R}^2$: $x + y = 1$`, 'Hayır', String.raw`$(0, 0) \implies 0 \ne 1$ (orijinden geçmez)`],
          [String.raw`$\mathbb{R}^2$: $x^2 + y^2 = r^2$ ($r > 0$)`, 'Hayır', String.raw`$(0, 0) \notin W$; ayrıca $(r, 0) + (0, r) = (r, r)$ ve $2(r,0)$ çember dışındadır`],
          [String.raw`$\mathbb{R}^2$: $x \ge 0$ (yarı düzlem)`, 'Hayır', String.raw`$(1, 0) \in W$ ama $(-1)(1, 0) = (-1, 0) \notin W$`],
          [String.raw`$\mathbb{R}^2$: $xy = 0$ (eksenlerin birleşimi)`, 'Hayır', String.raw`$(1, 0), (0, 1) \in W$ ama $(1, 1) \notin W$`],
          [String.raw`$P_2(\mathbb{R})$: derecesi tam $2$ olan polinomlar`, 'Hayır', String.raw`$0 \notin W$; ayrıca $(x^2 + x) + (-x^2) = x$ (derece $1$)`],
          [String.raw`$M_{2\times 2}(\mathbb{R})$: tersinir matrisler`, 'Hayır', String.raw`$0_{2\times 2} \notin W$; ayrıca $I_2 + (-I_2) = 0_{2\times 2}$`],
          [String.raw`$M_{2\times 2}(\mathbb{R})$: $\det(A) = 0$ (tekil matrisler)`, 'Hayır', String.raw`$\begin{bmatrix}1&0\\0&0\end{bmatrix} + \begin{bmatrix}0&0\\0&1\end{bmatrix} = I_2$, $\det(I_2) = 1 \ne 0$`],
        ],
        caption: String.raw`Soru metninde sıfır olmayan sabit, eşitsizlik, kare/çarpım, “tam derece” veya determinant koşulu gördüğünüzde bu karşı örnekleri yoklayın.`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Sıfır Vektörünü İçermek Yeterli Değildir',
        body: [
          String.raw`Bir alt küme $\mathbf{0}$ vektörünü içermiyorsa hiç devam etmeden alt uzay değildir diyebilirsiniz. Ancak tersi doğru değildir: $\mathbf{0} \in W$ olması tek başına garanti vermez (örneğin $y = x^2$ parabolü ve $xy = 0$ eksen birleşimi orijinden geçer ama alt uzay değildir).`,
          String.raw`Ek bir yapısal gerçek: iki alt uzayın kesişimi $W_1 \cap W_2$ her zaman bir alt uzaydır; fakat birleşimi $W_1 \cup W_2$ genellikle alt uzay olmaz.`,
        ],
      },
      {
        type: 'heading',
        text: 'Adım Adım Karar Akışı',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          String.raw`İlk olarak $\mathbf{0} \in W$ olup olmadığına bakın; sıfır vektörü dışarıdaysa gerekçeyi yazıp bitirin.`,
          String.raw`Küme alt uzay değilse tek bir somut karşı örnek bulun (negatif skalerle çarpma, toplamda baş terim sadeleşmesi veya iki tekil matrisin toplamı gibi).`,
          String.raw`Küme alt uzaysa asla sayısal örnek vererek yetinmeyin; keyfi $\mathbf{u}, \mathbf{v} \in W$ ve keyfi $\lambda \in \mathbb{R}$ ile toplama ve skaler kapalılığı cebirsel olarak gösterin.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch4-t2-ex-01',
        title: 'Alt Uzay Kontrolü: ℝ³ İçinde Bir Düzlem',
        problem: String.raw`$W = \{(x, y, z) \in \mathbb{R}^3 \mid 2x - y + 3z = 0\}$ kümesinin $\mathbb{R}^3$’ün bir alt uzayı olup olmadığını gösteriniz.`,
        steps: [
          String.raw`3 adımlı alt uzay testini uygularız: (1) $\mathbf{0} \in W$, (2) toplamaya göre kapalılık, (3) skaler çarpmaya göre kapalılık.`,
          String.raw`1. Sıfır vektörü: $(0, 0, 0)$ noktasını denklemde yerine koyarız: $2(0) - 0 + 3(0) = 0$. Sağlandığı için $(0, 0, 0) \in W$.`,
          String.raw`2. Toplama: Keyfi $\mathbf{u} = (x_1, y_1, z_1) \in W$ ve $\mathbf{v} = (x_2, y_2, z_2) \in W$ alalım; yani $2x_1 - y_1 + 3z_1 = 0$ ve $2x_2 - y_2 + 3z_2 = 0$. Toplam $\mathbf{u} + \mathbf{v} = (x_1+x_2, y_1+y_2, z_1+z_2)$ için $2(x_1+x_2) - (y_1+y_2) + 3(z_1+z_2) = (2x_1 - y_1 + 3z_1) + (2x_2 - y_2 + 3z_2) = 0 + 0 = 0$. Dolayısıyla $\mathbf{u} + \mathbf{v} \in W$.`,
          String.raw`3. Skaler çarpım: Keyfi $\lambda \in \mathbb{R}$ için $\lambda\mathbf{u} = (\lambda x_1, \lambda y_1, \lambda z_1)$ vektörünü denklemde yerine koyup $\lambda$ parantezine alırız: $2(\lambda x_1) - (\lambda y_1) + 3(\lambda z_1) = \lambda(2x_1 - y_1 + 3z_1) = \lambda \cdot 0 = 0$. Dolayısıyla $\lambda\mathbf{u} \in W$.`,
        ],
        finalAnswer: String.raw`Evet, $W$ bir alt vektör uzayıdır (orijinden geçen düzlem).`,
      },
      {
        id: 'ch4-t2-ex-02',
        title: 'Polinom Uzayında İki Alt Küme Karşılaştırması',
        problem: String.raw`$P_2(\mathbb{R})$ içinde (a) $W_1 = \{p \in P_2(\mathbb{R}) \mid p(1) = 0\}$ ve (b) $W_2 = \{p \in P_2(\mathbb{R}) \mid \deg(p) = 2\}$ kümelerinin alt uzay olup olmadığını inceleyiniz.`,
        steps: [
          String.raw`(a) Sıfır vektörü: Sıfır polinomu $z(x) = 0$ için $z(1) = 0$ olduğundan $z \in W_1$.`,
          String.raw`Toplama ve skaler çarpma: Keyfi $p, q \in W_1$ ($p(1) = 0$, $q(1) = 0$) ve $\lambda \in \mathbb{R}$ için $(p + q)(1) = p(1) + q(1) = 0 + 0 = 0$ ve $(\lambda p)(1) = \lambda p(1) = \lambda \cdot 0 = 0$. İkisi de $W_1$ içinde kaldığından $W_1$ bir alt uzaydır.`,
          String.raw`(b) $W_2$ için önce sıfır polinomunu kontrol ederiz: sıfır polinomunun derecesi $2$ değildir, dolayısıyla $0 \notin W_2$.`,
          String.raw`Ayrıca toplama da bozulur: $p(x) = x^2 + x$ ve $q(x) = -x^2 + 3$ polinomlarının ikisi de $2$. derecedendir ($p, q \in W_2$), ama toplamları $(p + q)(x) = x + 3$ yalnız $1$. derecedendir ve $W_2$ dışında kalır.`,
        ],
        finalAnswer: String.raw`(a) $W_1$ bir alt uzaydır; (b) $W_2$ bir alt uzay değildir.`,
      },
      {
        id: 'ch4-t2-ex-03',
        title: 'Matris Uzayında Simetrik Matrisler',
        problem: String.raw`$W = \{A \in M_{2\times 2}(\mathbb{R}) \mid A^T = A\}$ kümesinin $M_{2\times 2}(\mathbb{R})$ uzayının bir alt uzayı olduğunu gösteriniz.`,
        steps: [
          String.raw`1. Sıfır vektörü: $0_{2\times 2} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$ matrisinin transpozu yine kendisine eşit olduğundan ($0_{2\times 2}^T = 0_{2\times 2}$) $0_{2\times 2} \in W$ sağlanır.`,
          String.raw`2. Toplama: Keyfi $A, B \in W$ alalım; yani $A^T = A$ ve $B^T = B$. Transpozun doğrusallığından $(A + B)^T = A^T + B^T = A + B$ elde edilir, dolayısıyla $A + B \in W$.`,
          String.raw`3. Skaler çarpım: Keyfi $\lambda \in \mathbb{R}$ için $(\lambda A)^T = \lambda A^T = \lambda A$ olduğundan $\lambda A \in W$.`,
          String.raw`Somut yapı: $W$ içindeki her matris $\begin{bmatrix} a & b \\ b & c \end{bmatrix}$ ($a, b, c \in \mathbb{R}$) biçimindedir; üç şart da sağlandığı için $W$ bir alt uzaydır.`,
        ],
        finalAnswer: String.raw`Evet, simetrik $2 \times 2$ matrisler $M_{2\times 2}(\mathbb{R})$ uzayının bir alt uzayıdır.`,
      },
    ],
    tryIt: [
      {
        id: 'ch4-t2-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$S = \{(x, y) \in \mathbb{R}^2 \mid x \ge 0,\; y \ge 0\}$ (1. bölge) kümesi $\mathbb{R}^2$’nin bir alt uzayı mıdır?`,
        hint: String.raw`İlk iki şart sağlanır; negatif bir skaler deneyin.`,
        steps: [
          String.raw`$(0, 0) \in S$ sağlanır ve negatif olmayan iki sayının toplamı yine negatif olmadığından $S$ toplamaya göre kapalıdır.`,
          String.raw`Skaler kapalılık için $\mathbf{u} = (1, 2) \in S$ ve $\lambda = -1 \in \mathbb{R}$ seçelim.`,
          String.raw`$(-1)(1, 2) = (-1, -2)$ vektörünün bileşenleri negatif olduğu için $(-1, -2) \notin S$ olur.`,
        ],
        answer: String.raw`Hayır, skaler çarpmaya göre kapalı olmadığı için alt uzay değildir.`,
      },
      {
        id: 'ch4-t2-try-02',
        difficulty: 'Orta',
        prompt: String.raw`$W = \{A \in M_{n\times n}(\mathbb{R}) \mid \text{iz}(A) = 0\}$ (izi sıfır olan kare matrisler) kümesi $M_{n\times n}(\mathbb{R})$ uzayının bir alt uzayı mıdır?`,
        hint: String.raw`İz işleminin $\text{iz}(A + B) = \text{iz}(A) + \text{iz}(B)$ ve $\text{iz}(\lambda A) = \lambda\,\text{iz}(A)$ özelliklerini kullanın.`,
        steps: [
          String.raw`1. Sıfır matrisinin tüm köşegen elemanları $0$ olduğu için $\text{iz}(0_{n\times n}) = 0$, yani $0_{n\times n} \in W$.`,
          String.raw`2. Keyfi $A, B \in W$ alalım ($\text{iz}(A) = 0$ ve $\text{iz}(B) = 0$). İzin toplam kuralından $\text{iz}(A + B) = \text{iz}(A) + \text{iz}(B) = 0 + 0 = 0$, dolayısıyla $A + B \in W$.`,
          String.raw`3. Keyfi $\lambda \in \mathbb{R}$ için $\text{iz}(\lambda A) = \lambda\,\text{iz}(A) = \lambda \cdot 0 = 0$, dolayısıyla $\lambda A \in W$.`,
        ],
        answer: String.raw`Evet, $W$ bir alt vektör uzayıdır.`,
      },
      {
        id: 'ch4-t2-try-03',
        difficulty: 'Orta',
        prompt: String.raw`Merkezi orijinde ve yarıçapı $r > 0$ olan çember $C = \{(x, y) \in \mathbb{R}^2 \mid x^2 + y^2 = r^2\}$ kümesinin $\mathbb{R}^2$’nin bir alt uzayı olmadığını gösteriniz. ($r = 0$ olsaydı cevap değişir miydi?)`,
        hint: String.raw`Orijini ve çember üzerindeki $(r, 0)$, $(0, r)$ noktalarını deneyin.`,
        steps: [
          String.raw`$(0, 0)$ noktası için $0^2 + 0^2 = 0 \ne r^2$ ($r > 0$) olduğundan $(0, 0) \notin C$; alt uzay olma şartı daha ilk adımda bozulur.`,
          String.raw`Kapalılıkların da bozulduğunu görmek için $(r, 0), (0, r) \in C$ seçeriz: toplamları $(r, r)$ için $r^2 + r^2 = 2r^2 \ne r^2$ ve skaler katı $2(r, 0) = (2r, 0)$ için $4r^2 \ne r^2$ bulunur.`,
          String.raw`Özel durum: $r = 0$ olsaydı $x^2 + y^2 = 0$ denklemini yalnız $(0, 0)$ sağlardı; bu da sıfır alt uzayı olduğu için evet, alt uzay olurdu.`,
        ],
        answer: String.raw`$r > 0$ için alt uzay değildir (orijini içermez, toplamaya ve skaler çarpmaya kapalı değildir); $r = 0$ için $\{(0, 0)\}$ alt uzaydır.`,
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
        text: 'Sezgi: Yönleri Karıştırmak ve Ulaşılabilir Tüm Hedefler',
      },
      {
        type: 'paragraph',
        text: String.raw`Elinizde belirli hareket yönleri (vektörler) olduğunu düşünün. Birini iki katına çıkarıp, diğerini ters çevirerek yarısıyla toplamak bir lineer kombinasyondur. Bu katsayıları her reel sayıya serbestçe değiştirerek ulaşabildiğiniz tüm noktaların bütününe ise o kümenin germesi (span) denir.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Lineer Kombinasyon ve Germe (Span)',
        body: [
          String.raw`$S = \{\mathbf{w}_1, \mathbf{w}_2, \dots, \mathbf{w}_k\} \subseteq V$ boş olmayan bir küme olsun. $c_1, c_2, \dots, c_k \in \mathbb{R}$ skalerleri için oluşturulan $c_1\mathbf{w}_1 + c_2\mathbf{w}_2 + \cdots + c_k\mathbf{w}_k$ vektörüne $S$’deki vektörlerin bir lineer kombinasyonu, $c_i$ sayılarına da katsayıları denir.`,
          String.raw`Bu vektörlerin mümkün olan tüm lineer kombinasyonlarının kümesi $S$’nin germesi olarak adlandırılır ve $\operatorname{span}(S)$ ya da $\operatorname{span}\{\mathbf{w}_1, \dots, \mathbf{w}_k\}$ şeklinde gösterilir.`,
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Germe Daima En Küçük Alt Uzaydır',
        body: [
          String.raw`Boş olmayan her $S = \{\mathbf{w}_1, \dots, \mathbf{w}_k\} \subseteq V$ kümesi için $\operatorname{span}(S)$, $V$’nin bir alt uzayıdır ve $S$’yi içeren tüm alt uzayların en küçüğüdür.`,
          String.raw`Kısa kanıt: Tüm katsayıları $0$ alırsak $\mathbf{0} = 0\mathbf{w}_1 + \cdots + 0\mathbf{w}_k \in \operatorname{span}(S)$. İki kombinasyonun toplamı $\sum c_i\mathbf{w}_i + \sum d_i\mathbf{w}_i = \sum (c_i + d_i)\mathbf{w}_i$ ve skaler katı $\lambda \sum c_i\mathbf{w}_i = \sum (\lambda c_i)\mathbf{w}_i$ yine aynı biçimde olduğundan $\operatorname{span}(S)$ bir alt uzaydır. Ayrıca $S$’yi içeren herhangi bir $U$ alt uzayı kapalılık gereği tüm kombinasyonları içermek zorunda olduğundan $\operatorname{span}(S) \subseteq U$ olur.`,
        ],
      },
      {
        type: 'heading',
        text: 'Standart Birim Vektörler ve Germenin Geometrisi',
      },
      {
        type: 'paragraph',
        text: String.raw`En tanıdık germe örneği $\mathbb{R}^n$’deki standart birim vektörlerdir: $\mathbf{e}_1 = (1, 0, \dots, 0)$, $\mathbf{e}_2 = (0, 1, \dots, 0)$, $\dots$, $\mathbf{e}_n = (0, 0, \dots, 1)$. Her $\mathbf{x} = (x_1, x_2, \dots, x_n) \in \mathbb{R}^n$ vektörü $\mathbf{x} = x_1\mathbf{e}_1 + x_2\mathbf{e}_2 + \cdots + x_n\mathbf{e}_n$ biçiminde yazılabildiğinden $\operatorname{span}\{\mathbf{e}_1, \dots, \mathbf{e}_n\} = \mathbb{R}^n$ olur. Özel olarak $\mathbb{R}^3$’te $\mathbf{i} = (1, 0, 0)$, $\mathbf{j} = (0, 1, 0)$, $\mathbf{k} = (0, 0, 1)$ vektörleri tüm üç boyutlu uzayı gerer.`,
      },
      {
        type: 'table',
        headers: ['$S$ Kümesi', 'Ortam', String.raw`$\operatorname{span}(S)$ Geometrik Şekli`],
        rows: [
          [String.raw`$\{\mathbf{0}\}$`, 'Her uzay', String.raw`Yalnızca orijin noktası`],
          [String.raw`$1$ sıfırdan farklı vektör`, String.raw`$\mathbb{R}^2$ veya $\mathbb{R}^3$`, String.raw`Orijinden geçen doğru`],
          [String.raw`$2$ paralel (doğrultudaş) vektör`, String.raw`$\mathbb{R}^2$ veya $\mathbb{R}^3$`, String.raw`Yine tek bir doğru (ikinci vektör yeni yön eklemez)`],
          [String.raw`$2$ paralel olmayan vektör`, String.raw`$\mathbb{R}^2$`, String.raw`Tüm $\mathbb{R}^2$ düzlemi`],
          [String.raw`$2$ paralel olmayan vektör`, String.raw`$\mathbb{R}^3$`, String.raw`Orijinden geçen düzlem`],
          [String.raw`$3$ aynı düzlemde olan vektör`, String.raw`$\mathbb{R}^3$`, String.raw`Yine tek bir düzlem (veya doğru)`],
          [String.raw`$3$ aynı düzlemde olmayan vektör`, String.raw`$\mathbb{R}^3$`, String.raw`Tüm $\mathbb{R}^3$ uzayı`],
        ],
        caption: String.raw`Germenin büyüklüğünü vektörlerin ham sayısı değil, içerdikleri birbirinden bağımsız yön sayısı belirler.`,
      },
      {
        type: 'diagram',
        diagramId: 'span-vs-independence',
        caption: String.raw`Üçüncü vektör mevcut düzlemin içinde kalıyorsa ($\mathbf{v}_3 \in \operatorname{span}\{\mathbf{v}_1, \mathbf{v}_2\}$) germe büyümez; düzlem dışına çıktığı anda $\operatorname{span}\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\} = \mathbb{R}^3$ olur.`,
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'İki Vektör Ne Zaman Düzlem Gerer?',
        body: [
          String.raw`Kaynak PDF s. 101’de başlangıcı orijinde olan iki $\mathbf{x}, \mathbf{y}$ vektörü için $\operatorname{span}\{\mathbf{x}, \mathbf{y}\}$ ifadesinin bir düzlem olduğu söylenir. Bu cümle ancak iki vektör de sıfırdan farklıysa ve biri diğerinin skaler katı değilse (paralel değillerse) doğrudur. Örneğin $\mathbf{x} = (1, 2, 3)$ ve $\mathbf{y} = (2, 4, 6)$ seçilirse $\operatorname{span}\{\mathbf{x}, \mathbf{y}\}$ düzlem değil yalnız bir doğrudur.`,
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Eşdeğer Germe Kümeleri',
        body: [
          String.raw`$S_1$ ve $S_2$, $V$’nin boş olmayan iki alt kümesi olsun. $\operatorname{span}(S_1) = \operatorname{span}(S_2)$ olması için gerek ve yeter şart, $S_1$’deki her vektörün $S_2$’deki vektörlerin lineer kombinasyonu ve $S_2$’deki her vektörün $S_1$’deki vektörlerin lineer kombinasyonu olmasıdır.`,
          String.raw`Pratik anlamı: Zaten diğerlerinden üretebildiğiniz bir vektörü kümeye eklemek ya da kümeden çıkarmak $\operatorname{span}$ sonucunu değiştirmez.`,
        ],
      },
      {
        type: 'heading',
        text: 'Genişletilmiş Matrisle Cebirsel Test',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          String.raw`“$\mathbf{v} \in \operatorname{span}\{\mathbf{w}_1, \dots, \mathbf{w}_k\}$ mi?” sorusu, $c_1\mathbf{w}_1 + \cdots + c_k\mathbf{w}_k = \mathbf{v}$ vektör denkleminin çözümü var mı sorusudur.`,
          String.raw`$\mathbb{R}^m$’de vektörleri sütun olarak yan yana dizip $[\mathbf{w}_1\ \cdots\ \mathbf{w}_k \mid \mathbf{v}]$ genişletilmiş matrisini kurun.`,
          String.raw`Satırca eşolon forma indirgeyin: sistem tutarlıysa ($[0\ \cdots\ 0 \mid \text{sıfır olmayan}]$ satırı çıkmıyorsa) $\mathbf{v} \in \operatorname{span}(S)$ olur; çözüm değerleri de lineer kombinasyon katsayılarını verir.`,
          String.raw`“$S$ tüm $\mathbb{R}^m$ uzayını gerer mi?” sorusunda ise sağ sütun keyfi $(b_1, \dots, b_m)$ olur; sistemin her $\mathbf{b}$ için tutarlı olması, $A = [\mathbf{w}_1\ \cdots\ \mathbf{w}_k]$ matrisinin her satırında pivot bulunmasına ($\operatorname{rank}(A) = m$) eşdeğerdir.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch4-t3-ex-01',
        title: 'Vektörün Lineer Kombinasyon Olarak Yazılması',
        problem: String.raw`$\mathbf{v} = (5, 3)$ vektörünün $\mathbf{u}_1 = (1, 2)$ ve $\mathbf{u}_2 = (2, -1)$ vektörlerinin bir lineer kombinasyonu olup olmadığını bulunuz.`,
        steps: [
          String.raw`Lineer kombinasyon tanımından $c_1(1, 2) + c_2(2, -1) = (5, 3)$ eşitliğini sağlayan $c_1, c_2 \in \mathbb{R}$ ararız.`,
          String.raw`Bileşenleri eşitleyince iki denklemli sistem kurulur: (1) $c_1 + 2c_2 = 5$ ve (2) $2c_1 - c_2 = 3$.`,
          String.raw`$c_2$’yi yok etmek için (2) denklemini $2$ ile çarpıp ($4c_1 - 2c_2 = 6$) (1) ile toplarız: $5c_1 = 11 \implies c_1 = \frac{11}{5}$.`,
          String.raw`$c_1 = \frac{11}{5}$ değerini (2) denkleminde yerine koyarız: $c_2 = 2\left(\frac{11}{5}\right) - 3 = \frac{22}{5} - \frac{15}{5} = \frac{7}{5}$.`,
          String.raw`Kontrol: $\frac{11}{5}(1, 2) + \frac{7}{5}(2, -1) = \left(\frac{11 + 14}{5}, \frac{22 - 7}{5}\right) = \left(\frac{25}{5}, \frac{15}{5}\right) = (5, 3)$.`,
        ],
        finalAnswer: String.raw`Evet; $\mathbf{v} = \frac{11}{5}\mathbf{u}_1 + \frac{7}{5}\mathbf{u}_2$.`,
      },
      {
        id: 'ch4-t3-ex-02',
        title: 'Genişletilmiş Matrisle Germe Üyeliği ve Düzlem Koşulu',
        problem: String.raw`$S = \{(1, 1, 2), (2, 3, 5), (0, 1, 1)\}$ verilsin. (a) Genel bir $(a, b, c) \in \mathbb{R}^3$ vektörünün $\operatorname{span}(S)$ içinde olması için koşulu bulunuz. (b) $\mathbf{v} = (3, 1, 5)$ ve $\mathbf{v}' = (3, 1, 4)$ vektörlerinin $\operatorname{span}(S)$’e ait olup olmadığını belirleyiniz.`,
        steps: [
          String.raw`Vektörleri sütun yaparak genişletilmiş matrisi yazarız: $\left[\begin{array}{ccc|c} 1 & 2 & 0 & a \\ 1 & 3 & 1 & b \\ 2 & 5 & 1 & c \end{array}\right]$.`,
          String.raw`1. pivotun altını sıfırlarız ($R_2 \leftarrow R_2 - R_1$, $R_3 \leftarrow R_3 - 2R_1$): $\left[\begin{array}{ccc|c} 1 & 2 & 0 & a \\ 0 & 1 & 1 & b - a \\ 0 & 1 & 1 & c - 2a \end{array}\right]$.`,
          String.raw`2. pivotun altını sıfırlarız ($R_3 \leftarrow R_3 - R_2$): $\left[\begin{array}{ccc|c} 1 & 2 & 0 & a \\ 0 & 1 & 1 & b - a \\ 0 & 0 & 0 & c - a - b \end{array}\right]$.`,
          String.raw`Sistemin tutarlı olması için 3. satırın sağ tarafı sıfır olmalıdır: $c - a - b = 0$, yani $c = a + b$. Bu koşulu sağlayan tüm noktalar orijinden geçen $a + b - c = 0$ düzlemini oluşturur.`,
          String.raw`(b) $\mathbf{v} = (3, 1, 5)$ için $c - a - b = 5 - 3 - 1 = 1 \ne 0$ olduğundan sistem tutarsızdır; $\mathbf{v} \notin \operatorname{span}(S)$.`,
          String.raw`$\mathbf{v}' = (3, 1, 4)$ için $c - a - b = 4 - 3 - 1 = 0$ olduğundan sistem tutarlıdır; $\mathbf{v}' \in \operatorname{span}(S)$. (Örneğin $c_3 = 0$ seçilirse $c_2 = 1 - 3 = -2$ ve $c_1 = 3 - 2(-2) = 7$; kontrol: $7(1,1,2) - 2(2,3,5) = (3,1,4)$.)`,
        ],
        finalAnswer: String.raw`(a) $\operatorname{span}(S) = \{(a, b, c) \in \mathbb{R}^3 \mid a + b - c = 0\}$. (b) $\mathbf{v} \notin \operatorname{span}(S)$, ancak $\mathbf{v}' \in \operatorname{span}(S)$.`,
      },
      {
        id: 'ch4-t3-ex-03',
        title: 'Polinom Uzayında Lineer Kombinasyon',
        problem: String.raw`$P_2(\mathbb{R})$ uzayında $p(x) = 3x^2 - x + 5$ polinomunu $p_1(x) = x^2 + 1$, $p_2(x) = x^2 - x$ ve $p_3(x) = x + 2$ polinomlarının lineer kombinasyonu olarak yazınız.`,
        steps: [
          String.raw`$c_1(x^2 + 1) + c_2(x^2 - x) + c_3(x + 2) = 3x^2 - x + 5$ eşitliğini açıp aynı dereceli terimleri gruplarız: $(c_1 + c_2)x^2 + (-c_2 + c_3)x + (c_1 + 2c_3) = 3x^2 - x + 5$.`,
          String.raw`Katsayıları eşitleyerek genişletilmiş matrisi kurarız ($x^2, x, 1$ sırasıyla): $\left[\begin{array}{ccc|c} 1 & 1 & 0 & 3 \\ 0 & -1 & 1 & -1 \\ 1 & 0 & 2 & 5 \end{array}\right]$.`,
          String.raw`Satır indirgemesi: önce $R_3 \leftarrow R_3 - R_1$ ile 3. satır $[0\ -1\ 2 \mid 2]$ olur; ardından $R_3 \leftarrow R_3 - R_2$ ile $[0\ 0\ 1 \mid 3]$ elde edilir.`,
          String.raw`Geriye doğru yerine koyma: 3. satırdan $c_3 = 3$. 2. satırdan $-c_2 + 3 = -1 \implies c_2 = 4$. 1. satırdan $c_1 + 4 = 3 \implies c_1 = -1$.`,
          String.raw`Kontrol: $(-1)(x^2 + 1) + 4(x^2 - x) + 3(x + 2) = (-x^2 - 1) + (4x^2 - 4x) + (3x + 6) = 3x^2 - x + 5$.`,
        ],
        finalAnswer: String.raw`$p(x) = -p_1(x) + 4p_2(x) + 3p_3(x)$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch4-t3-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$S = \{(1, 2), (2, 4)\}$ kümesi $\mathbb{R}^2$ uzayını gerer mi? Germiyorsa $\operatorname{span}(S)$ geometrik olarak nedir?`,
        hint: String.raw`İkinci vektörün birincinin katı olduğuna dikkat edin.`,
        steps: [
          String.raw`$(2, 4) = 2(1, 2)$ olduğundan genel lineer kombinasyon $c_1(1, 2) + c_2(2, 4) = (c_1 + 2c_2)(1, 2) = t(1, 2) = (t, 2t)$ biçimine sadeleşir ($t \in \mathbb{R}$).`,
          String.raw`Üretilen her nokta $y = 2x$ denklemini sağlar. Örneğin $(1, 0)$ noktasında $0 \ne 2(1)$ olduğundan $(1, 0) \notin \operatorname{span}(S)$.`,
          String.raw`Bu nedenle $S$ tüm $\mathbb{R}^2$ düzlemini germeyip yalnızca orijinden geçen $y = 2x$ doğrusunu gerer.`,
        ],
        answer: String.raw`Hayır, $\mathbb{R}^2$’yi germez; $\operatorname{span}(S)$ orijinden geçen $y = 2x$ doğrusudur.`,
      },
      {
        id: 'ch4-t3-try-02',
        difficulty: 'Orta',
        prompt: String.raw`$\mathbf{v} = (1, 4, k)$ vektörünün $\operatorname{span}\{(1, 2, -1), (0, 1, 2)\}$ kümesine ait olması için $k$ kaç olmalıdır?`,
        hint: String.raw`$c_1(1, 2, -1) + c_2(0, 1, 2) = (1, 4, k)$ sistemini ilk iki bileşenden çözüp üçüncüde yerine koyun.`,
        steps: [
          String.raw`Bileşenleri eşitleyelim: (1) $c_1 = 1$, (2) $2c_1 + c_2 = 4$, (3) $-c_1 + 2c_2 = k$.`,
          String.raw`$c_1 = 1$ değerini (2) denklemine koyarsak $2(1) + c_2 = 4 \implies c_2 = 2$.`,
          String.raw`Her iki katsayıyı (3) denkleminde yerine koyarız: $k = -1 + 2(2) = -1 + 4 = 3$.`,
          String.raw`Kontrol: $1(1, 2, -1) + 2(0, 1, 2) = (1, 4, 3)$.`,
        ],
        answer: String.raw`$k = 3$.`,
      },
      {
        id: 'ch4-t3-try-03',
        difficulty: 'Orta',
        prompt: String.raw`$S = \{(1, 0, 1), (0, 1, 1), (1, 1, 0)\}$ kümesi tüm $\mathbb{R}^3$ uzayını gerer mi?`,
        hint: String.raw`Vektörleri sütun yaparak oluşturduğunuz $A$ matrisini satırca eşolon forma indirgeyin ve her satırda pivot olup olmadığına bakın.`,
        steps: [
          String.raw`Sütunlardan oluşan matris: $A = \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 1 & 1 & 0 \end{bmatrix}$.`,
          String.raw`$R_3 \leftarrow R_3 - R_1$ işlemiyle $\begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 1 & -1 \end{bmatrix}$ elde edilir.`,
          String.raw`$R_3 \leftarrow R_3 - R_2$ işlemiyle eşolon form $\begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & -2 \end{bmatrix}$ olur.`,
          String.raw`Her $3$ satırda da pivot vardır ($\operatorname{rank}(A) = 3$). Dolayısıyla $A\mathbf{x} = \mathbf{b}$ sistemi her $\mathbf{b} \in \mathbb{R}^3$ için tutarlıdır ve $S$ tüm $\mathbb{R}^3$ uzayını gerer.`,
        ],
        answer: String.raw`Evet, $S$ tüm $\mathbb{R}^3$ uzayını gerer.`,
      },
    ],
  },
];
