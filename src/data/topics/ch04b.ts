import type { TopicContent } from '../../types/curriculum';

export const CH04B_TOPICS: TopicContent[] = [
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
        text: 'Ne Zaman Bir Vektör Fazlalıktır?',
      },
      {
        type: 'paragraph',
        text: String.raw`Bir vektör kümesi elimizde olduğunda doğal bir verimlilik sorusu sorarız: bu vektörlerin her biri gerçekten yeni bir yön mü ekliyor, yoksa aralarından en az biri diğerlerinin lineer kombinasyonu olarak zaten üretilebiliyor mu? Bir vektör zaten diğerlerinin gerdiği bölgenin içindeyse onu atsak bile $\operatorname{span}(S)$ küçülmez; o vektör yalnızca sıfır vektörüne ulaşmak için fazladan bir yol daha yaratır. Bu fazlalığın yokluğuna lineer bağımsızlık, varlığına ise lineer bağımlılık deriz.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Lineer Bağımsızlık ve Lineer Bağımlılık',
        body: [
          String.raw`$V$ bir reel vektör uzayı ve $S = \{\mathbf{v}_1, \mathbf{v}_2, \dots, \mathbf{v}_k\} \subseteq V$ olsun. Aşağıdaki vektör denklemini sağlayan tek çözüm $c_1 = c_2 = \cdots = c_k = 0$ (önemsiz/trivial çözüm) ise $S$ kümesine lineer bağımsız denir.`,
          String.raw`Eğer tamamı sıfır olmayan en az bir $(c_1, \dots, c_k)$ katsayı seçimi (en az bir $c_i \ne 0$) bu eşitliği sağlıyorsa $S$ kümesi lineer bağımlıdır.`,
        ],
        latex: String.raw`c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + \cdots + c_k\mathbf{v}_k = \mathbf{0}`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Eşdeğer Yorum: Birini Diğerleri Cinsinden Yazabilmek',
        body: [
          String.raw`İki veya daha fazla vektör içeren bir $S = \{\mathbf{v}_1, \dots, \mathbf{v}_k\}$ kümesinin lineer bağımlı olması için gerek ve yeter koşul, içindeki en az bir vektörün diğer vektörlerin lineer kombinasyonu olarak yazılabilmesidir.`,
          String.raw`Kısa ispat: Eğer $c_1\mathbf{v}_1 + \cdots + c_k\mathbf{v}_k = \mathbf{0}$ eşitliğinde $c_j \ne 0$ ise $c_j\mathbf{v}_j$ terimini yalnız bırakıp $c_j$ ile bölerek $\mathbf{v}_j = -\sum_{i \ne j} (c_i/c_j)\mathbf{v}_i$ elde ederiz. Tersine $\mathbf{v}_j$ diğerlerinin lineer kombinasyonuysa tüm terimleri aynı tarafa topladığımızda $\mathbf{v}_j$’nin katsayısı $1$ (sıfırdan farklı!) olan bir sıfır toplamı ortaya çıkar.`,
        ],
      },
      {
        type: 'heading',
        text: String.raw`$\mathbb{R}^n$, Polinomlar ve Matrislerde Bağımsızlık Testi`,
      },
      {
        type: 'paragraph',
        text: String.raw`Tanımdaki vektör denklemi hangi uzayda olursak olalım aynı yönteme indirgenir. $\mathbb{R}^m$ uzayında vektörleri sütunlara dizdiğimizde doğrudan $A\mathbf{c} = \mathbf{0}$ homojen sistemini elde ederiz. Polinom uzayı $P_n(\mathbb{R})$ içinde aynı dereceli terimlerin katsayılarını sıfıra eşitleyerek, matris uzayı $M_{m\times n}(\mathbb{R})$ içinde ise karşılıklı girişleri sıfıra eşitleyerek aynı türde bir homojen lineer sistem kurarız.`,
      },
      {
        type: 'table',
        headers: ['Durum / Ortam', 'Geometrik veya Cebirsel Anlam', 'Hızlı Karar'],
        rows: [
          [String.raw`$\mathbf{0} \in S$`, String.raw`$1 \cdot \mathbf{0} + 0\mathbf{v}_2 + \cdots = \mathbf{0}$`, 'Her zaman bağımlı'],
          [String.raw`Tek vektör $\{\mathbf{v}\}$`, String.raw`$c\mathbf{v} = \mathbf{0} \iff c = 0$ (eğer $\mathbf{v} \ne \mathbf{0}$)`, String.raw`$\mathbf{v} \ne \mathbf{0}$ ise bağımsız`],
          [String.raw`$\mathbb{R}^2$’de 2 vektör`, 'Aynı doğru üzerinde mi (biri diğerinin katı mı)?', 'Paralel ise bağımlı, değilse bağımsız'],
          [String.raw`$\mathbb{R}^3$’te 3 vektör`, 'Aynı düzlem içinde mi (düzlemsel mi)?', String.raw`$\det(A) = 0$ ise bağımlı`],
          [String.raw`$\mathbb{R}^n$’de $k > n$ vektör`, String.raw`$A\mathbf{c} = \mathbf{0}$ sisteminde en az $k - n \ge 1$ serbest değişken`, 'Her zaman bağımlı'],
        ],
        caption: String.raw`Küçük veya aşırı kalabalık kümelerde bu hızlı kurallar satır indirgemeye başlamadan önce zaman kazandırır.`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: String.raw`Sütun Matrisi ve Determinant Kısayolu`,
        body: [
          String.raw`1. $\mathbb{R}^m$’deki $\mathbf{v}_1, \dots, \mathbf{v}_k$ vektörlerini sütun yaparak $A$ matrisini oluşturun ve $A\mathbf{c} = \mathbf{0}$ sistemini eşolon forma indirgeyin.`,
          String.raw`2. Her sütunda pivot varsa (serbest değişken yoksa) yalnızca trivial çözüm vardır; küme lineer bağımsızdır. En az bir serbest değişken varsa küme lineer bağımlıdır.`,
          String.raw`3. Tam $n$ adet $\mathbb{R}^n$ vektöründe $A$ kare olur: $\det(A) \ne 0$ ise lineer bağımsız, $\det(A) = 0$ ise lineer bağımlıdır.`,
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Kaynak PDF Düzeltme Notu (s. 105)',
        body: [
          String.raw`Kaynak PDF’in 105. sayfasındaki $\mathbf{v}_1 = (1, 2, 3)$, $\mathbf{v}_2 = (-1, -2, -3)$, $\mathbf{v}_3 = (1, 0, 1)$ örneğinde ilaveli matrisin indirgenmiş eşolon formu yanlışlıkla farklı bir matris ve çözüm $(c_1, c_2, c_3) = (-k, -k, k)$ olarak basılmıştır.`,
          String.raw`Doğru satır indirgemesi $\begin{bmatrix} 1 & -1 & 1 \\ 2 & -2 & 0 \\ 3 & -3 & 1 \end{bmatrix} \sim \begin{bmatrix} 1 & -1 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix}$ biçimindedir. Buradan $c_1 - c_2 = 0$ ve $c_3 = 0$, yani $(c_1, c_2, c_3) = (k, k, 0)$ çıkar. Sağlama: $k(1, 2, 3) + k(-1, -2, -3) + 0(1, 0, 1) = (0, 0, 0)$. Yine sonsuz çözüm olduğu için küme bağımlıdır.`,
        ],
      },
      {
        type: 'heading',
        text: 'Matrisin Rankı ve Bağımsızlık',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Matrisin Rankı',
        body: [
          String.raw`Bir $m \times n$ tipindeki $A$ matrisinin lineer bağımsız satırlarının sayısına (ve her zaman buna eşit olan lineer bağımsız sütunlarının sayısına) $A$’nın rankı denir ve $\operatorname{rank}(A)$ ile gösterilir. Elementer satır işlemleri satırların bağımlılık ilişkilerini bozmadığı için, matrisi satırca eşolon forma indirgediğimizde kalan sıfır olmayan satırların sayısı (pivot sayısı) doğrudan $\operatorname{rank}(A)$ değerini verir.`,
        ],
      },
      {
        type: 'formula',
        latex: String.raw`\operatorname{rank}(A) = \text{pivot sayısı} \le \min(m, n), \qquad A\text{’nın sütunları bağımsız} \iff \operatorname{rank}(A) = n`,
        caption: String.raw`Benzer biçimde $A$’nın satırlarının lineer bağımsız olması için gerek ve yeter koşul $\operatorname{rank}(A) = m$ olmasıdır.`,
      },
      {
        type: 'heading',
        text: 'Fonksiyon Uzaylarında Wronskiyen Determinantı',
      },
      {
        type: 'paragraph',
        text: String.raw`Fonksiyonlar söz konusu olduğunda $c_1 f_1(x) + \cdots + c_n f_n(x) = 0$ eşitliği tek bir noktada değil, tanım aralığındaki her $x$ için sağlanmalıdır. Elimizde yalnızca bir denklem varken $n$ adet $c_i$ sabitini çözmek için yeterli sayıda denklem üretmenin yolu türev almaktır: eşitliğin $(n - 1)$ kez türevini aldığımızda $c_1, \dots, c_n$ bilinmeyenleri için $n \times n$ homojen bir lineer sistem ortaya çıkar. Bu sistemin herhangi bir $x$ noktasında tek çözüme ($\mathbf{c} = \mathbf{0}$) sahip olması için katsayı determinantının o noktada sıfırdan farklı olması yeterlidir.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Wronskiyen Determinantı',
        body: [
          String.raw`Bir $I \subseteq \mathbb{R}$ aralığında en az $(n - 1)$ kez türevlenebilen $f_1, f_2, \dots, f_n$ fonksiyonlarının Wronskiyen determinantı aşağıdaki $n \times n$ determinantla tanımlanır:`,
        ],
        latex: String.raw`W(f_1, \dots, f_n)(x) = \begin{vmatrix} f_1(x) & f_2(x) & \cdots & f_n(x) \\ f_1'(x) & f_2'(x) & \cdots & f_n'(x) \\ \vdots & \vdots & \ddots & \vdots \\ f_1^{(n-1)}(x) & f_2^{(n-1)}(x) & \cdots & f_n^{(n-1)}(x) \end{vmatrix}`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Wronskiyen Bağımsızlık Testi',
        body: [
          String.raw`$f_1, \dots, f_n \in C^{(n-1)}(I)$ fonksiyonları için $I$ aralığında $W(x_0) \ne 0$ olacak şekilde en az bir $x_0$ noktası bulunabiliyorsa, bu fonksiyonlar $C^{(n-1)}(I)$ uzayında lineer bağımsızdır. Çünkü $c_1 f_1 + \cdots + c_n f_n = 0$ özdeşliğini ve türevlerini $x = x_0$ noktasında değerlendirdiğimizde katsayı matrisi terslenebilir olur ve $c_1 = \cdots = c_n = 0$ zorunlu hâle gelir.`,
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: String.raw`Tek Yönlü Tuzak: $W(x) \equiv 0$ Bağımlılığı Garanti Etmez!`,
        body: [
          String.raw`Wronskiyen testi genel (analitik olmayan) fonksiyonlarda tek yönlüdür: her $x$ için $W(x) = 0$ çıkması, fonksiyonların otomatik olarak lineer bağımlı olduğunu kanıtlamaz.`,
          String.raw`Klasik karşı örnek (Peano): $\mathbb{R}$ üzerinde $f_1(x) = x^2$ ve $f_2(x) = x|x|$ fonksiyonlarını alalım. $x > 0$ için $f_2(x) = x^2$ ve $f_2'(x) = 2x$ olduğundan $W(x) = x^2(2x) - x^2(2x) = 0$. $x < 0$ için $f_2(x) = -x^2$ ve $f_2'(x) = -2x$ olduğundan $W(x) = x^2(-2x) - (-x^2)(2x) = 0$. $x = 0$ noktasında ise $f_1'(0) = 0$ ve $f_2'(0) = \lim_{h\to 0} |h| = 0$ olduğundan $f_1, f_2 \in C^1(\mathbb{R})$ ve $W(0) = 0$ olur. Yani her $x \in \mathbb{R}$ için $W(x) \equiv 0$’dır.`,
          String.raw`Buna rağmen $c_1 x^2 + c_2 x|x| = 0$ eşitliğinde $x = 1$ koyunca $c_1 + c_2 = 0$, $x = -1$ koyunca $c_1 - c_2 = 0$ elde edilir; buradan $c_1 = c_2 = 0$ çıkar. Dolayısıyla $x^2$ ve $x|x|$ lineer bağımsızdır! (Karşıt yön yalnızca aynı lineer homojen diferansiyel denklemin çözümleri veya reel analitik fonksiyonlar gibi ek koşullar altında geçerlidir.)`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch4-t4-ex-01',
        title: String.raw`$\mathbb{R}^3$ Uzayında Sütun Matrisi ve Satır İndirgeme ile Test`,
        problem: String.raw`$\mathbb{R}^3$ uzayında $\mathbf{v}_1 = (1, 2, 3)$, $\mathbf{v}_2 = (-1, 2, 0)$ ve $\mathbf{v}_3 = (1, 0, 1)$ vektörlerinin lineer bağımsız olup olmadığını gösteriniz.`,
        steps: [
          String.raw`$c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + c_3\mathbf{v}_3 = \mathbf{0}$ vektör denklemini $A\mathbf{c} = \mathbf{0}$ homojen sistemi olarak yazarız; vektörleri sütunlara koyarız: $A = \begin{bmatrix} 1 & -1 & 1 \\ 2 & 2 & 0 \\ 3 & 0 & 1 \end{bmatrix}$.`,
          String.raw`1. sütundaki pivotun altını sıfırlamak için $R_2 - 2R_1 \to R_2$ ve $R_3 - 3R_1 \to R_3$ uygularız: $\begin{bmatrix} 1 & -1 & 1 \\ 0 & 4 & -2 \\ 0 & 3 & -2 \end{bmatrix}$.`,
          String.raw`Kesirlerden kaçınmak için $R_2 - R_3 \to R_2$ yaparak $(2,2)$ konumunda doğrudan $1$ pivotu elde ederiz: $\begin{bmatrix} 1 & -1 & 1 \\ 0 & 1 & 0 \\ 0 & 3 & -2 \end{bmatrix}$.`,
          String.raw`2. sütunu temizlemek üzere $R_1 + R_2 \to R_1$ ve $R_3 - 3R_2 \to R_3$ uygularız: $\begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 0 \\ 0 & 0 & -2 \end{bmatrix}$.`,
          String.raw`Son olarak $-\frac{1}{2}R_3 \to R_3$ ve $R_1 - R_3 \to R_1$ ile RREF olarak $I_3$ bulunur: $\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$.`,
          String.raw`Üç sütunun tamamında pivot bulunduğundan ($\operatorname{rank}(A) = 3$) tek çözüm $c_1 = c_2 = c_3 = 0$ olur. (Determinant kontrolü: $1(2\cdot 1 - 0) - (-1)(2\cdot 1 - 0) + 1(0 - 6) = 2 + 2 - 6 = -2 \ne 0$.)`,
        ],
        finalAnswer: String.raw`Vektörler lineer bağımsızdır ($\operatorname{rank}(A) = 3$, $\det(A) = -2 \ne 0$).`,
      },
      {
        id: 'ch4-t4-ex-02',
        title: String.raw`Polinom Uzayı $P_2(\mathbb{R})$ İçinde Bağımsızlık`,
        problem: String.raw`$p_1(x) = 1 + x + x^2$, $p_2(x) = 1 - x + 2x^2$ ve $p_3(x) = 2 + x^2$ polinomlarının $P_2(\mathbb{R})$ uzayında lineer bağımsız olup olmadığını belirleyiniz.`,
        steps: [
          String.raw`$c_1 p_1(x) + c_2 p_2(x) + c_3 p_3(x) = 0$ (sıfır polinomu) eşitliğini kurup aynı dereceli terimleri gruplarız: $(c_1 + c_2 + 2c_3) + (c_1 - c_2)x + (c_1 + 2c_2 + c_3)x^2 = 0$.`,
          String.raw`Sıfır polinomunda $1$, $x$ ve $x^2$ katsayılarının tamamı sıfır olmalıdır: $c_1 + c_2 + 2c_3 = 0$, $c_1 - c_2 = 0$ ve $c_1 + 2c_2 + c_3 = 0$.`,
          String.raw`İkinci denklemden hemen $c_1 = c_2$ elde edilir. Bunu birinci denklemde yerine koyarsak $2c_1 + 2c_3 = 0 \implies c_3 = -c_1$.`,
          String.raw`Hem $c_2 = c_1$ hem $c_3 = -c_1$ eşitliklerini üçüncü denklemde yerine koyarız: $c_1 + 2c_1 + (-c_1) = 0 \implies 2c_1 = 0 \implies c_1 = 0$.`,
          String.raw`Geriye döndüğümüzde $c_2 = 0$ ve $c_3 = 0$ bulunur. (Katsayı matrisinin determinantıyla kontrol: $\det\begin{bmatrix} 1 & 1 & 2 \\ 1 & -1 & 0 \\ 1 & 2 & 1 \end{bmatrix} = 3 - (-1) = 4 \ne 0$.)`,
        ],
        finalAnswer: String.raw`Polinomlar $P_2(\mathbb{R})$ uzayında lineer bağımsızdır.`,
      },
      {
        id: 'ch4-t4-ex-03',
        title: String.raw`Matrislerde Bağımsızlık ve Rank Testi`,
        problem: String.raw`$M_1 = \begin{bmatrix} 1 & 2 \\ 0 & -1 \end{bmatrix}$, $M_2 = \begin{bmatrix} 2 & 1 \\ 1 & 0 \end{bmatrix}$ ve $M_3 = \begin{bmatrix} 0 & 3 \\ -1 & -2 \end{bmatrix}$ matrislerinin $M_{2\times 2}(\mathbb{R})$ uzayında lineer bağımsız olup olmadığını rank testiyle belirleyiniz; bağımlıysa aralarındaki ilişkiyi yazınız.`,
        steps: [
          String.raw`$c_1 M_1 + c_2 M_2 + c_3 M_3 = 0_{2\times 2}$ matris denkleminin dört girişini $(m_{11}, m_{12}, m_{21}, m_{22})$ sırasıyla yazarak her matrisi bir sütuna dönüştürürüz: $A = \begin{bmatrix} 1 & 2 & 0 \\ 2 & 1 & 3 \\ 0 & 1 & -1 \\ -1 & 0 & -2 \end{bmatrix}$.`,
          String.raw`1. pivotun altını sıfırlamak için $R_2 - 2R_1 \to R_2$ ve $R_4 + R_1 \to R_4$ uygularız: $\begin{bmatrix} 1 & 2 & 0 \\ 0 & -3 & 3 \\ 0 & 1 & -1 \\ 0 & 2 & -2 \end{bmatrix}$.`,
          String.raw`$R_2 \leftrightarrow R_3$ takası yapıp $R_3 + 3R_2 \to R_3$ ve $R_4 - 2R_2 \to R_4$ uygularız: $\begin{bmatrix} 1 & 2 & 0 \\ 0 & 1 & -1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}$.`,
          String.raw`Üstü temizlemek için $R_1 - 2R_2 \to R_1$ uygularız: $\begin{bmatrix} 1 & 0 & 2 \\ 0 & 1 & -1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}$.`,
          String.raw`Pivot sayısı $\operatorname{rank}(A) = 2 < 3$ olduğundan (3. sütun serbesttir) matrisler lineer bağımlıdır. $c_3 = t$ dersek $c_1 = -2t$ ve $c_2 = t$ bulunur; $t = -1$ için $2M_1 - M_2 - M_3 = 0$, yani $M_3 = 2M_1 - M_2$ olur.`,
          String.raw`Doğrulama: $2\begin{bmatrix} 1 & 2 \\ 0 & -1 \end{bmatrix} - \begin{bmatrix} 2 & 1 \\ 1 & 0 \end{bmatrix} = \begin{bmatrix} 0 & 3 \\ -1 & -2 \end{bmatrix} = M_3$.`,
        ],
        finalAnswer: String.raw`Lineer bağımlıdırlar ($\operatorname{rank}(A) = 2 < 3$); $M_3 = 2M_1 - M_2$.`,
      },
      {
        id: 'ch4-t4-ex-04',
        title: String.raw`Üç Fonksiyon İçin Wronskiyen Hesabı`,
        problem: String.raw`$f_1(x) = 3$, $f_2(x) = e^{2x}$ ve $f_3(x) = e^{4x}$ fonksiyonlarının $C^2(\mathbb{R})$ uzayında lineer bağımsız olduklarını Wronskiyen determinantıyla gösteriniz.`,
        steps: [
          String.raw`Üç fonksiyon için 2. türeve kadar alırız: $f_1' = 0,\; f_1'' = 0$; $f_2' = 2e^{2x},\; f_2'' = 4e^{2x}$; $f_3' = 4e^{4x},\; f_3'' = 16e^{4x}$.`,
          String.raw`Wronskiyen matrisini kurarız: $W(x) = \begin{vmatrix} 3 & e^{2x} & e^{4x} \\ 0 & 2e^{2x} & 4e^{4x} \\ 0 & 4e^{2x} & 16e^{4x} \end{vmatrix}$.`,
          String.raw`1. sütunda iki sıfır bulunduğu için 1. sütuna göre kofaktör açılımı yaparız: $W(x) = 3 \begin{vmatrix} 2e^{2x} & 4e^{4x} \\ 4e^{2x} & 16e^{4x} \end{vmatrix}$.`,
          String.raw`$2 \times 2$ determinantı açar ve üsleri toplarız ($e^{2x} \cdot e^{4x} = e^{6x}$): $W(x) = 3\bigl(32e^{6x} - 16e^{6x}\bigr) = 3(16e^{6x}) = 48e^{6x}$.`,
          String.raw`Her $x \in \mathbb{R}$ için $e^{6x} > 0$ olduğundan $W(x) = 48e^{6x} > 0 \ne 0$ (örneğin $W(0) = 48 \ne 0$). Wronskiyen testi gereği fonksiyonlar lineer bağımsızdır.`,
        ],
        finalAnswer: String.raw`$W(x) = 48e^{6x} \ne 0$ olduğundan fonksiyonlar lineer bağımsızdır.`,
      },
    ],
    tryIt: [
      {
        id: 'ch4-t4-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$\mathbf{v}_1 = (1, 0, 2)$, $\mathbf{v}_2 = (2, 1, 3)$ ve $\mathbf{v}_3 = (0, 1, k)$ vektörlerinin $\mathbb{R}^3$’te lineer bağımlı olması için $k$ kaç olmalıdır?`,
        hint: String.raw`Vektörleri sütun yaparak oluşturduğunuz $3 \times 3$ matrisin determinantını $0$’a eşitleyiniz.`,
        steps: [
          String.raw`$\mathbb{R}^3$ içindeki üç vektör ancak sütun matrislerinin determinantı $0$ ise lineer bağımlıdır.`,
          String.raw`1. satıra göre açılım yaparız: $\det\begin{bmatrix} 1 & 2 & 0 \\ 0 & 1 & 1 \\ 2 & 3 & k \end{bmatrix} = 1\begin{vmatrix} 1 & 1 \\ 3 & k \end{vmatrix} - 2\begin{vmatrix} 0 & 1 \\ 2 & k \end{vmatrix} + 0 = (k - 3) - 2(-2) = k + 1$.`,
          String.raw`$k + 1 = 0 \implies k = -1$ bulunur. Sağlama: $k = -1$ için $2\mathbf{v}_1 - \mathbf{v}_2 + \mathbf{v}_3 = (2-2+0,\; 0-1+1,\; 4-3-1) = (0, 0, 0)$.`,
        ],
        answer: String.raw`$k = -1$.`,
      },
      {
        id: 'ch4-t4-try-02',
        difficulty: 'Orta',
        prompt: String.raw`$P_2(\mathbb{R})$ uzayında $p_1(x) = 1 - x$, $p_2(x) = x - x^2$ ve $p_3(x) = 1 - x^2$ polinomları lineer bağımsız mıdır?`,
        hint: String.raw`Polinomların toplamlarına dikkat ediniz veya $\{1, x, x^2\}$ katsayı matrisinin determinantını hesaplayınız.`,
        steps: [
          String.raw`$p_1(x) + p_2(x) = (1 - x) + (x - x^2) = 1 - x^2 = p_3(x)$ olduğundan sıfırdan farklı $(c_1, c_2, c_3) = (1, 1, -1)$ katsayılarıyla $p_1 + p_2 - p_3 = 0$ sağlanır.`,
          String.raw`Katsayı matrisiyle kontrol: $A = \begin{bmatrix} 1 & 0 & 1 \\ -1 & 1 & 0 \\ 0 & -1 & -1 \end{bmatrix}$ için $\det(A) = 1(-1 - 0) - 0 + 1(1 - 0) = 0$ çıkar.`,
          String.raw`Dolayısıyla küme lineer bağımlıdır.`,
        ],
        answer: String.raw`Hayır, lineer bağımlıdırlar ($p_1 + p_2 - p_3 = 0$).`,
      },
      {
        id: 'ch4-t4-try-03',
        difficulty: 'Orta',
        prompt: String.raw`$$A = \begin{bmatrix} 1 & 2 & -1 & 3 \\ 2 & 4 & -2 & 6 \\ -1 & -1 & 2 & 1 \end{bmatrix}$$ matrisinin rankını bulunuz. Satırlar lineer bağımsız mıdır?`,
        hint: String.raw`Satır indirgemesi sonunda kalan pivot sayısını satır sayısıyla ($3$) karşılaştırınız.`,
        steps: [
          String.raw`$R_2 - 2R_1 \to R_2$ ve $R_3 + R_1 \to R_3$ uygularız: $\begin{bmatrix} 1 & 2 & -1 & 3 \\ 0 & 0 & 0 & 0 \\ 0 & 1 & 1 & 4 \end{bmatrix}$.`,
          String.raw`Sıfır satırını en alta almak için $R_2 \leftrightarrow R_3$: $\begin{bmatrix} 1 & 2 & -1 & 3 \\ 0 & 1 & 1 & 4 \\ 0 & 0 & 0 & 0 \end{bmatrix}$.`,
          String.raw`1. ve 2. sütunlarda toplam $2$ pivot olduğundan $\operatorname{rank}(A) = 2$. Satır sayısı $3$’ten küçük olduğu için satırlar lineer bağımlıdır (zaten $R_2 = 2R_1$).`,
        ],
        answer: String.raw`$\operatorname{rank}(A) = 2$; satırlar lineer bağımlıdır.`,
      },
      {
        id: 'ch4-t4-try-04',
        difficulty: 'Orta',
        prompt: String.raw`$f_1(x) = \cos x$ ve $f_2(x) = x$ fonksiyonlarının $\mathbb{R}$ üzerinde lineer bağımsız olduklarını Wronskiyen ile gösteriniz.`,
        hint: String.raw`$W(x)$ hesapladıktan sonra $x_0 = 0$ veya $x_0 = \pi/2$ gibi kolay bir nokta deneyiniz.`,
        steps: [
          String.raw`Türevler: $f_1'(x) = -\sin x$ ve $f_2'(x) = 1$.`,
          String.raw`Wronskiyen: $W(x) = \begin{vmatrix} \cos x & x \\ -\sin x & 1 \end{vmatrix} = \cos x - x(-\sin x) = \cos x + x\sin x$.`,
          String.raw`$x_0 = 0$ noktasında $W(0) = \cos 0 + 0 \cdot \sin 0 = 1 \ne 0$ (benzer şekilde $W(\pi/2) = \pi/2 \ne 0$). En az bir noktada sıfırdan farklı olduğu için fonksiyonlar lineer bağımsızdır.`,
        ],
        answer: String.raw`$W(x) = \cos x + x\sin x$ ve $W(0) = 1 \ne 0$ olduğundan lineer bağımsızdır.`,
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
        text: 'Denge Noktası: Ne Eksik Ne Fazla',
      },
      {
        type: 'paragraph',
        text: String.raw`Bir vektör uzayında yön tarif etmek için iki karşıt isteği aynı anda karşılamak isteriz. Elimizde uzayın her noktasına ulaşabileceğimiz kadar çok vektör bulunmalıdır (germe koşulu); ama aynı noktaya iki farklı yoldan ulaşmamıza yol açacak tek bir fazlalık vektör bile olmamalıdır (lineer bağımsızlık koşulu). Bu iki şartın tam kesişiminde duran kümeye baz (taban) deriz.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Bir Vektör Uzayının Bazı (Tabanı)',
        body: [
          String.raw`$V$ bir vektör uzayı ve $B = \{\mathbf{v}_1, \mathbf{v}_2, \dots, \mathbf{v}_n\} \subseteq V$ sonlu bir küme olsun. Aşağıdaki iki koşul birlikte sağlanıyorsa $B$ kümesine $V$’nin bir bazı denir:`,
          String.raw`1. Germe: $\operatorname{span}(B) = V$ (uzaydaki her vektör $B$’dekilerin lineer kombinasyonu olarak yazılabilir).`,
          String.raw`2. Lineer bağımsızlık: $c_1\mathbf{v}_1 + \cdots + c_n\mathbf{v}_n = \mathbf{0}$ denkleminin tek çözümü $c_1 = \cdots = c_n = 0$’dır.`,
        ],
      },
      {
        type: 'heading',
        text: 'Sık Kullanılan Standart Bazlar',
      },
      {
        type: 'table',
        headers: ['Vektör Uzayı', 'Standart Baz', 'Eleman Sayısı'],
        rows: [
          [String.raw`$\{\mathbf{0}\}$`, String.raw`$\varnothing$ (boş küme kabul edilir)`, String.raw`$0$`],
          [String.raw`$\mathbb{R}^n$`, String.raw`$\{\mathbf{e}_1, \mathbf{e}_2, \dots, \mathbf{e}_n\}$`, String.raw`$n$`],
          [String.raw`$P_n(\mathbb{R})$`, String.raw`$\{1, x, x^2, \dots, x^n\}$`, String.raw`$n + 1$`],
          [String.raw`$M_{2\times 2}(\mathbb{R})$`, String.raw`$\left\{\begin{bmatrix}1&0\\0&0\end{bmatrix}, \begin{bmatrix}0&1\\0&0\end{bmatrix}, \begin{bmatrix}0&0\\1&0\end{bmatrix}, \begin{bmatrix}0&0\\0&1\end{bmatrix}\right\}$`, String.raw`$4$`],
        ],
        caption: String.raw`Standart bazlar okuması en kolay seçimdir; ancak sıfır uzayı dışındaki her uzayın sonsuz sayıda farklı bazı vardır.`,
      },
      {
        type: 'diagram',
        diagramId: 'basis-coordinate-grid',
        caption: String.raw`Eğik bir baz $B = \{\mathbf{b}_1, \mathbf{b}_2\}$ düzlemi yeni bir ızgaraya böler; aynı $\mathbf{v}$ noktası bu ızgarada tek bir $(c_1, c_2)$ koordinat çiftine karşılık gelir.`,
      },
      {
        type: 'paragraph',
        text: String.raw`Yukarıdaki ızgaraya dikkatlice baktığımızda bazın gerçek anlamı somutlaşır. Standart $x$–$y$ eksenleri yerine birbirine paralel olmayan herhangi iki $\mathbf{b}_1, \mathbf{b}_2$ vektörünü adım birimi olarak seçtiğimizde, $\mathbf{b}_1$ yönünde $c_1$ adım ve $\mathbf{b}_2$ yönünde $c_2$ adım atarak düzlemdeki her $\mathbf{v}$ noktasına tam olarak bir yoldan ulaşırız.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Koordinat Temsilinin Tekliği ve İspatı',
        body: [
          String.raw`$B = \{\mathbf{v}_1, \mathbf{v}_2, \dots, \mathbf{v}_n\}$ kümesi $V$ vektör uzayının bir bazı ise her $\mathbf{v} \in V$ vektörü $B$’nin elemanlarının lineer kombinasyonu olarak tek bir biçimde yazılır:`,
          String.raw`İspat: $B$ kümesi $V$’yi gerdiği için her $\mathbf{v} \in V$ en az bir $(c_1, \dots, c_n)$ seçimiyle $\mathbf{v} = c_1\mathbf{v}_1 + \cdots + c_n\mathbf{v}_n$ biçiminde yazılabilir (varlık). Diyelim ki aynı $\mathbf{v}$ vektörü başka bir $(d_1, \dots, d_n)$ seçimiyle $\mathbf{v} = d_1\mathbf{v}_1 + \cdots + d_n\mathbf{v}_n$ olarak da yazılabilsin. İki eşitliği taraf tarafa çıkardığımızda $(c_1 - d_1)\mathbf{v}_1 + (c_2 - d_2)\mathbf{v}_2 + \cdots + (c_n - d_n)\mathbf{v}_n = \mathbf{0}$ elde edilir. $B$ lineer bağımsız olduğundan bütün katsayılar sıfır olmalıdır: $c_i - d_i = 0 \implies c_i = d_i$ ($i = 1, \dots, n$). Dolayısıyla temsil tektir.`,
        ],
        latex: String.raw`\mathbf{v} = c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + \cdots + c_n\mathbf{v}_n`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Koordinat Vektörü',
        body: [
          String.raw`Sıralı $B = \{\mathbf{v}_1, \dots, \mathbf{v}_n\}$ bazına göre $\mathbf{v} = c_1\mathbf{v}_1 + \cdots + c_n\mathbf{v}_n$ eşitliğindeki tekil $c_1, \dots, c_n$ skalerlerine $\mathbf{v}$’nin $B$ bazına göre koordinatları denir. Bu katsayıların oluşturduğu $\mathbb{R}^n$ vektörüne koordinat vektörü denir ve $[\mathbf{v}]_B$ biçiminde (kaynak PDF’te $\mathbf{v}_S$ biçiminde) gösterilir.`,
        ],
        latex: String.raw`[\mathbf{v}]_B = (c_1, c_2, \dots, c_n) \in \mathbb{R}^n \quad \text{veya sütun biçiminde} \quad [\mathbf{v}]_B = \begin{bmatrix} c_1 \\ c_2 \\ \vdots \\ c_n \end{bmatrix}`,
      },
      {
        type: 'heading',
        text: 'Sıralı Bazlar: Vektör Sırası Neden Önemlidir?',
      },
      {
        type: 'paragraph',
        text: String.raw`Küme olarak aynı iki vektörü farklı sırayla listelediğimizde koordinat vektörü de yer değiştirir. Örneğin $\mathbb{R}^2$’de $B_1 = \{(1, 0), (0, 1)\}$ ve $B_2 = \{(0, 1), (1, 0)\}$ alalım. $\mathbf{v} = (3, 7)$ için $3(1, 0) + 7(0, 1) = (3, 7)$ olduğundan $[\mathbf{v}]_{B_1} = (3, 7)$ bulunur; buna karşılık $7(0, 1) + 3(1, 0) = (3, 7)$ olduğundan $[\mathbf{v}]_{B_2} = (7, 3)$ olur. Bu yüzden koordinat hesaplarken bazın her zaman sıralı bir liste olarak verildiğini kabul ederiz.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Koordinat Dönüşümünün Lineerliği',
        body: [
          String.raw`Sıralı bir $B$ bazı verildiğinde, her $\mathbf{u}, \mathbf{v} \in V$ ve $\lambda \in \mathbb{R}$ için $[\mathbf{u} + \mathbf{v}]_B = [\mathbf{u}]_B + [\mathbf{v}]_B$ ve $[\lambda\mathbf{u}]_B = \lambda[\mathbf{u}]_B$ eşitlikleri sağlanır. Bu sayede $P_n$ veya $M_{m\times n}$ içindeki vektörlerle çalışmak $\mathbb{R}^k$ içindeki sıradan koordinat vektörleriyle çalışmaya birebir eşdeğer hâle gelir.`,
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Baz Büyüklüğünün Değişmezliği',
        body: [
          String.raw`Sonlu boyutlu bir vektör uzayındaki bütün bazlar aynı sayıda vektör içerir. Standart eksenleri de seçseniz, döndürülmüş veya eğik bir baz da seçseniz eleman sayısı asla değişmez; bir sonraki konuda bu değişmez sayıya uzayın boyutu adını vereceğiz.`,
        ],
      },
      {
        type: 'heading',
        text: 'Baz Kontrolü ve Koordinat Bulma Adımları',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          String.raw`Polinom veya matrislerle çalışıyorsanız önce her elemanı standart baza göre bir sütun vektörü olarak yazıp problemi $\mathbb{R}^k$’ye taşıyın.`,
          String.raw`Verilen $S = \{\mathbf{v}_1, \dots, \mathbf{v}_n\}$ kümesinin baz olduğunu doğrudan göstermek için her $\mathbf{b} \in V$ vektörü için $c_1\mathbf{v}_1 + \cdots + c_n\mathbf{v}_n = \mathbf{b}$ sisteminin tek bir çözümü olup olmadığını (kare durumda $\det(A) \ne 0$) kontrol edin.`,
          String.raw`Belirli bir $\mathbf{v}$ vektörünün koordinatları $[\mathbf{v}]_B$ istendiğinde $[A \mid \mathbf{v}]$ sistemini çözüp $c_1, \dots, c_n$ katsayılarını bulun.`,
          String.raw`Bulduğunuz skalerleri $B$’deki vektörlerin verildiği sıraya sadık kalarak yazın ve $c_1\mathbf{v}_1 + \cdots + c_n\mathbf{v}_n = \mathbf{v}$ toplamıyla kısa bir sağlama yapın.`,
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Sık Karıştırılan İki Yön',
        body: [
          String.raw`Koordinat vektörü $[\mathbf{v}]_B$ verildiğinde $\mathbf{v}$ vektörünün kendisini bulmak kolaydır: sadece $c_1\mathbf{v}_1 + \cdots + c_n\mathbf{v}_n$ çarpımını yapıp toplarsınız ($A[\mathbf{v}]_B$). Tersine $\mathbf{v}$ verilip $[\mathbf{v}]_B$ sorulduğunda aynı formülü çarpım değil, lineer sistem olarak çözersiniz ($A[\mathbf{v}]_B = \mathbf{v}$). İki yönü birbirine karıştırmayın.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch4-t5-ex-01',
        title: String.raw`$\mathbb{R}^2$’de Baz Doğrulama, Koordinat Bulma ve Geri Dönüş`,
        problem: String.raw`$B = \{(1, 1), (1, -1)\}$ kümesinin $\mathbb{R}^2$ için bir baz olduğunu doğrulayınız. Ardından $\mathbf{v} = (6, 2)$ için $[\mathbf{v}]_B$ koordinat vektörünü ve $[\mathbf{w}]_B = (-3, 5)$ koordinatlarına karşılık gelen $\mathbf{w}$ vektörünü bulunuz.`,
        steps: [
          String.raw`Keyfi bir $(x, y) \in \mathbb{R}^2$ vektörü için $c_1(1, 1) + c_2(1, -1) = (x, y)$ denklemini kurarız: $c_1 + c_2 = x$ ve $c_1 - c_2 = y$.`,
          String.raw`İki denklemi toplayıp $2$’ye bölersek $c_1 = \frac{x + y}{2}$, çıkarıp $2$’ye bölersek $c_2 = \frac{x - y}{2}$ bulunur. Her $(x, y)$ için çözüm var olduğundan $B$ kümesi $\mathbb{R}^2$’yi gerer; $(x, y) = (0, 0)$ konulduğunda tek çözüm $c_1 = c_2 = 0$ çıktığından $B$ lineer bağımsızdır. Dolayısıyla $B$ bir bazdır.`,
          String.raw`$\mathbf{v} = (6, 2)$ için aynı formülde $x = 6, y = 2$ yerine koyarız: $c_1 = \frac{6 + 2}{2} = 4$ ve $c_2 = \frac{6 - 2}{2} = 2$. Böylece $[\mathbf{v}]_B = (4, 2)$. (Sağlama: $4(1, 1) + 2(1, -1) = (6, 2)$.)`,
          String.raw`Ters yönde $[\mathbf{w}]_B = (-3, 5)$ koordinatları doğrudan ağırlık olarak kullanılır: $\mathbf{w} = -3(1, 1) + 5(1, -1) = (-3 + 5,\; -3 - 5) = (2, -8)$.`,
        ],
        finalAnswer: String.raw`$B$ bir bazdır; $[\mathbf{v}]_B = (4, 2)$ ve $\mathbf{w} = (2, -8)$.`,
      },
      {
        id: 'ch4-t5-ex-02',
        title: String.raw`$\mathbb{R}^3$’te Standart Olmayan Baz ve Koordinat Vektörü`,
        problem: String.raw`$B = \{(1, 0, 2), (2, 1, 3), (1, 1, 0)\}$ kümesinin $\mathbb{R}^3$ için bir baz olduğunu gösteriniz ve $\mathbf{v} = (5, 3, 2)$ vektörünün $[\mathbf{v}]_B$ koordinat vektörünü bulunuz.`,
        steps: [
          String.raw`Baz vektörlerini sütunlara yerleştirip $A = \begin{bmatrix} 1 & 2 & 1 \\ 0 & 1 & 1 \\ 2 & 3 & 0 \end{bmatrix}$ matrisini kurarız. 1. sütuna göre determinant: $\det(A) = 1(1\cdot 0 - 1\cdot 3) - 0 + 2(2\cdot 1 - 1\cdot 1) = -3 + 2 = -1 \ne 0$.`,
          String.raw`$\det(A) \ne 0$ olduğundan $A$ terslenebilirdir; bu nedenle $A\mathbf{c} = \mathbf{b}$ denkleminin her $\mathbf{b} \in \mathbb{R}^3$ için tek bir çözümü vardır (hem germe hem bağımsızlık sağlanır). Dolayısıyla $B$ bir bazdır.`,
          String.raw`$[\mathbf{v}]_B$ için $\left[\begin{array}{ccc|c} 1 & 2 & 1 & 5 \\ 0 & 1 & 1 & 3 \\ 2 & 3 & 0 & 2 \end{array}\right]$ ilaveli matrisini indirgeriz. $R_3 - 2R_1 \to R_3$ sonucu: $\left[\begin{array}{ccc|c} 1 & 2 & 1 & 5 \\ 0 & 1 & 1 & 3 \\ 0 & -1 & -2 & -8 \end{array}\right]$.`,
          String.raw`$R_3 + R_2 \to R_3$ uygularız: $\left[\begin{array}{ccc|c} 1 & 2 & 1 & 5 \\ 0 & 1 & 1 & 3 \\ 0 & 0 & -1 & -5 \end{array}\right]$.`,
          String.raw`Geriye yerine koyma: $-c_3 = -5 \implies c_3 = 5$; $c_2 + 5 = 3 \implies c_2 = -2$; $c_1 + 2(-2) + 5 = 5 \implies c_1 = 4$.`,
          String.raw`Sağlama: $4(1, 0, 2) - 2(2, 1, 3) + 5(1, 1, 0) = (4 - 4 + 5,\; 0 - 2 + 5,\; 8 - 6 + 0) = (5, 3, 2)$.`,
        ],
        finalAnswer: String.raw`$B$ bir bazdır ve $[\mathbf{v}]_B = (4, -2, 5)$.`,
      },
      {
        id: 'ch4-t5-ex-03',
        title: String.raw`$P_2(\mathbb{R})$ Polinom Uzayında Baz ve Koordinatlar`,
        problem: String.raw`$B = \{1,\; 1 + x,\; (1 + x)^2\}$ kümesinin $P_2(\mathbb{R})$ için bir baz olduğunu gösteriniz ve $p(x) = 3 - x + 2x^2$ polinomunun $[p(x)]_B$ koordinat vektörünü bulunuz.`,
        steps: [
          String.raw`$(1 + x)^2 = 1 + 2x + x^2$ şeklinde açıp her baz polinomunun $\{1, x, x^2\}$ standart bazındaki koordinatlarını sütun olarak yazarız: $A = \begin{bmatrix} 1 & 1 & 1 \\ 0 & 1 & 2 \\ 0 & 0 & 1 \end{bmatrix}$.`,
          String.raw`$A$ üst üçgen bir matris olduğundan $\det(A) = 1 \cdot 1 \cdot 1 = 1 \ne 0$. Dolayısıyla her $a_0 + a_1 x + a_2 x^2 \in P_2(\mathbb{R})$ için $A\mathbf{c} = (a_0, a_1, a_2)^T$ sisteminin tek bir çözümü vardır; $B$ bir bazdır.`,
          String.raw`$p(x) = 3 - x + 2x^2$ için $c_1(1) + c_2(1 + x) + c_3(1 + 2x + x^2) = 3 - x + 2x^2$ eşitliğinde katsayıları eşleriz: $x^2$ teriminden $c_3 = 2$.`,
          String.raw`$x$ teriminden $c_2 + 2c_3 = -1 \implies c_2 + 4 = -1 \implies c_2 = -5$.`,
          String.raw`Sabit terimden $c_1 + c_2 + c_3 = 3 \implies c_1 - 5 + 2 = 3 \implies c_1 = 6$.`,
          String.raw`Sağlama: $6(1) - 5(1 + x) + 2(1 + 2x + x^2) = (6 - 5 + 2) + (-5 + 4)x + 2x^2 = 3 - x + 2x^2$.`,
        ],
        finalAnswer: String.raw`$B$ bir bazdır ve $[p(x)]_B = (6, -5, 2)$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch4-t5-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$P_1(\mathbb{R})$ uzayında $B = \{1 + x,\; 1 - x\}$ bazına göre $p(x) = 5 - x$ polinomunun koordinat vektörünü bulunuz.`,
        steps: [
          String.raw`$c_1(1 + x) + c_2(1 - x) = (c_1 + c_2) + (c_1 - c_2)x = 5 - x$ eşitliğinden $c_1 + c_2 = 5$ ve $c_1 - c_2 = -1$ sistemi çıkar.`,
          String.raw`Denklemleri toplarsak $2c_1 = 4 \implies c_1 = 2$. Birinci denklemde yerine koyunca $2 + c_2 = 5 \implies c_2 = 3$.`,
          String.raw`Sağlama: $2(1 + x) + 3(1 - x) = 5 - x$.`,
        ],
        answer: String.raw`$[p(x)]_B = (2, 3)$.`,
      },
      {
        id: 'ch4-t5-try-02',
        difficulty: 'Temel',
        prompt: String.raw`$\mathbb{R}^2$’de sıralı $B = \{(2, 1), (-1, 3)\}$ bazına göre $[\mathbf{v}]_B = (3, -2)$ ise $\mathbf{v}$ vektörünü standart koordinatlarda bulunuz.`,
        steps: [
          String.raw`Koordinat vektörünün tanımını doğrudan uygularız: $\mathbf{v} = 3(2, 1) + (-2)(-1, 3)$.`,
          String.raw`Bileşenleri hesaplarız: $\mathbf{v} = (6 + 2,\; 3 - 6) = (8, -3)$.`,
        ],
        answer: String.raw`$\mathbf{v} = (8, -3)$.`,
      },
      {
        id: 'ch4-t5-try-03',
        difficulty: 'Orta',
        prompt: String.raw`$S = \{(1, 2, 1), (2, 4, 2), (0, 1, 3)\}$ kümesi $\mathbb{R}^3$ için bir baz mıdır? Satır indirgemesi yapmadan gerekçelendiriniz.`,
        steps: [
          String.raw`İkinci vektör birincinin iki katıdır: $(2, 4, 2) = 2(1, 2, 1)$.`,
          String.raw`Dolayısıyla $S$ lineer bağımlıdır (bazın ikinci koşulunu bozar). Ayrıca gerçekte yalnızca iki farklı yön içerdiğinden tüm $\mathbb{R}^3$’ü de geremez.`,
        ],
        answer: String.raw`Hayır, lineer bağımlı olduğu için baz değildir.`,
      },
      {
        id: 'ch4-t5-try-04',
        difficulty: 'İleri',
        prompt: String.raw`$P_2(\mathbb{R})$ uzayında $B = \{1,\; x - 1,\; x^2 - 1\}$ kümesinin bir baz olduğunu gösterip $p(x) = 2x^2 + 3x + 4$ için $[p(x)]_B$ koordinat vektörünü bulunuz.`,
        steps: [
          String.raw`Keyfi bir $a_0 + a_1 x + a_2 x^2 \in P_2(\mathbb{R})$ için $c_1(1) + c_2(x - 1) + c_3(x^2 - 1) = (c_1 - c_2 - c_3) + c_2 x + c_3 x^2 = a_0 + a_1 x + a_2 x^2$ yazarız.`,
          String.raw`Katsayıları eşleriz: $c_3 = a_2$, $c_2 = a_1$ ve $c_1 = a_0 + a_1 + a_2$. Her polinom için tek bir çözüm bulunduğundan $B$ hem $P_2(\mathbb{R})$’yi gerer hem lineer bağımsızdır, yani bazdır.`,
          String.raw`$a_0 = 4, a_1 = 3, a_2 = 2$ yerine koyarsak $c_3 = 2$, $c_2 = 3$ ve $c_1 = 4 + 3 + 2 = 9$ elde edilir. Sağlama: $9 + 3(x - 1) + 2(x^2 - 1) = 2x^2 + 3x + 4$.`,
        ],
        answer: String.raw`$B$ bir bazdır; $[p(x)]_B = (9, 3, 2)$.`,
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
        text: 'Boyut: Bir Uzayın Değişmez Serbestlik Derecesi',
      },
      {
        type: 'paragraph',
        text: String.raw`Bir önceki konuda sonlu boyutlu bir vektör uzayındaki bütün bazların aynı sayıda eleman içerdiğini gördük. Bir düzlemi ister dik eksenlerle ister eğik iki okla tarif edin, her seferinde tam olarak iki vektöre ihtiyaç duyarsınız. Bu değişmez sayı uzayın gerçek serbestlik derecesini, yani bir elemanı tekil biçimde sabitlemek için kaç bağımsız parametre seçmemiz gerektiğini söyler.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Vektör Uzayının Boyutu',
        body: [
          String.raw`Sonlu boyutlu bir $V$ vektör uzayının herhangi bir bazındaki vektör sayısına $V$’nin boyutu denir ve $\dim(V)$ ile gösterilir. Sıfır uzayının bazı boş küme kabul edildiğinden $\dim(\{\mathbf{0}\}) = 0$ olarak tanımlanır.`,
        ],
      },
      {
        type: 'table',
        headers: ['Vektör Uzayı', 'Genel Eleman', 'Boyut', 'Örnek'],
        rows: [
          [String.raw`$\{\mathbf{0}\}$`, String.raw`$\mathbf{0}$`, String.raw`$0$`, String.raw`$\dim(\{\mathbf{0}\}) = 0$`],
          [String.raw`$\mathbb{R}^n$`, String.raw`$(x_1, x_2, \dots, x_n)$`, String.raw`$n$`, String.raw`$\dim(\mathbb{R}^4) = 4$`],
          [String.raw`$P_n(\mathbb{R})$`, String.raw`$a_0 + a_1 x + \cdots + a_n x^n$`, String.raw`$n + 1$`, String.raw`$\dim(P_2) = 3$`],
          [String.raw`$M_{m\times n}(\mathbb{R})$`, String.raw`$[a_{ij}]_{m\times n}$`, String.raw`$m \cdot n$`, String.raw`$\dim(M_{2\times 3}) = 6$`],
        ],
        caption: String.raw`Boyut kısaca genel bir elemanı tanımlarken serbestçe seçebildiğiniz bağımsız reel sayıların adedidir.`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: String.raw`Klasik Sınav Tuzağı: $P_n$ Uzayında $+1$’i Unutmayın`,
        body: [
          String.raw`En sık yapılan hatalardan biri $\dim(P_n(\mathbb{R})) = n$ yazmaktır. Oysa sabit terim $1 = x^0$ da standart bazın bir elemanıdır: $\{1, x, x^2, \dots, x^n\}$ kümesinde tam $n + 1$ polinom bulunur. Örneğin $P_2(\mathbb{R})$ uzayındaki $a_0 + a_1 x + a_2 x^2$ polinomunun $3$ katsayısı olduğundan $\dim(P_2(\mathbb{R})) = 3$’tür.`,
        ],
      },
      {
        type: 'heading',
        text: 'Yarı İş Kısayolu ve Alt Uzay Boyutu',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: String.raw`Boyut Sayısıyla Baz Kısayolları ($\dim(V) = n$)`,
        body: [
          String.raw`1. Eleman sayısı $n$’den az olan hiçbir küme $V$’yi geremez.`,
          String.raw`2. Eleman sayısı $n$’den fazla olan hiçbir küme lineer bağımsız olamaz.`,
          String.raw`3. Yarı iş kısayolu: Tam $n$ vektör içeren bir $S$ kümesinin baz olduğunu göstermek için hem germe hem bağımsızlık kontrolü yapmanız gerekmez. Yalnızca lineer bağımsız olduğunu veya yalnızca $V$’yi gerdiğini göstermeniz diğer koşulu otomatik olarak garantiler.`,
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Alt Uzay Boyut Eşitsizliği',
        body: [
          String.raw`$W$, sonlu boyutlu bir $V$ vektör uzayının alt vektör uzayı ise $W$ de sonlu boyutludur ve $\dim(W) \le \dim(V)$ eşitsizliği sağlanır. Ayrıca $\dim(W) = \dim(V)$ olması için gerek ve yeter koşul $W = V$ olmasıdır.`,
        ],
      },
      {
        type: 'heading',
        text: String.raw`Homojen Sistem Çözüm Uzayının Boyutu`,
      },
      {
        type: 'paragraph',
        text: String.raw`$m \times n$ tipinde bir $A$ matrisinin $A\mathbf{x} = \mathbf{0}$ homojen sisteminin tüm çözümlerinin kümesi $\mathbb{R}^n$’nin bir alt uzayıdır. Matrisi satırca indirgenmiş eşolon forma (RREF) getirdiğimizde her pivot değişkeni serbest değişkenlere bağlı olarak tekil biçimde belirlenir; gerçek seçim özgürlüğü yalnızca pivot olmayan sütunlardaki serbest değişkenlere aittir. Her serbest değişkene sırayla $1$, diğerlerine $0$ vererek çözüm uzayının bir bazını kurduğumuzda her serbest değişken tam bir baz vektörü üretir.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Çözüm Uzayı Boyutu (Boşluk Boyutu / Nullity)',
        body: [
          String.raw`$m$ denklem ve $n$ bilinmeyenli $A\mathbf{x} = \mathbf{0}$ homojen sisteminde çözüm uzayının boyutu (nullity) bilinmeyen sayısından matris rankı çıkarılarak bulunur:`,
        ],
        latex: String.raw`\dim(\text{Çözüm Uzayı}) = n - \operatorname{rank}(A) = \text{serbest değişken sayısı}`,
      },
      {
        type: 'list',
        ordered: true,
        items: [
          String.raw`$A\mathbf{x} = \mathbf{0}$ sisteminin katsayılar matrisi $A$’yı RREF biçimine indirgeyin (sağ sütun hep sıfır kaldığından yalnızca $A$ ile çalışmak yeterlidir).`,
          String.raw`Pivot sayısını ($\operatorname{rank}(A)$) sayın ve boyutu hemen $n - \operatorname{rank}(A)$ formülüyle hesaplayın.`,
          String.raw`Pivot olmayan her sütun için bir parametre ($s, t, \dots$) atayın ve pivot değişkenlerini bu parametreler cinsinden yazın.`,
          String.raw`Genel çözümü $s\mathbf{v}_1 + t\mathbf{v}_2 + \cdots$ biçiminde ayırın; elde ettiğiniz $\{\mathbf{v}_1, \mathbf{v}_2, \dots\}$ kümesi çözüm uzayının bir bazıdır.`,
        ],
      },
      {
        type: 'callout',
        kind: 'note',
        title: String.raw`$\mathbb{R}^3$ İçinde Geometrik Karşılık`,
        body: [
          String.raw`$n = 3$ bilinmeyenli bir homojen sistemde $\operatorname{rank}(A)$ değeri çözüm uzayının şeklini doğrudan belirler: rank $3$ ise boyut $0$ (yalnız orijin noktası), rank $2$ ise boyut $1$ (orijinden geçen doğru), rank $1$ ise boyut $2$ (orijinden geçen düzlem), rank $0$ ise boyut $3$ (tüm $\mathbb{R}^3$ uzayı).`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch4-t6-ex-01',
        title: String.raw`$3 \times 3$ Homojen Sistemin Çözüm Uzayına Baz ve Boyut`,
        problem: String.raw`$$\begin{cases} 3x_1 + x_2 - x_3 = 0 \\ 2x_1 + 2x_2 + 2x_3 = 0 \\ x_1 - x_3 = 0 \end{cases}$$ homojen sisteminin çözüm uzayının bir bazını ve boyutunu bulunuz.`,
        steps: [
          String.raw`Katsayılar matrisini yazar ve ilk pivotu $1$ yapmak için $R_1 \leftrightarrow R_3$ uygularız: $A = \begin{bmatrix} 3 & 1 & -1 \\ 2 & 2 & 2 \\ 1 & 0 & -1 \end{bmatrix} \sim \begin{bmatrix} 1 & 0 & -1 \\ 2 & 2 & 2 \\ 3 & 1 & -1 \end{bmatrix}$.`,
          String.raw`$R_2 - 2R_1 \to R_2$ ve $R_3 - 3R_1 \to R_3$ uygularız: $\begin{bmatrix} 1 & 0 & -1 \\ 0 & 2 & 4 \\ 0 & 1 & 2 \end{bmatrix}$.`,
          String.raw`$\frac{1}{2}R_2 \to R_2$ ve ardından $R_3 - R_2 \to R_3$ ile RREF’e ulaşırız: $\begin{bmatrix} 1 & 0 & -1 \\ 0 & 1 & 2 \\ 0 & 0 & 0 \end{bmatrix}$.`,
          String.raw`Pivotlar 1. ve 2. sütunlardadır ($\operatorname{rank}(A) = 2$). $n = 3$ olduğu için çözüm uzayının boyutu $3 - 2 = 1$ (bir serbest değişken: $x_3$).`,
          String.raw`$x_3 = k \in \mathbb{R}$ dersek denklemlerden $x_1 = k$ ve $x_2 = -2k$ bulunur. Genel çözüm $(x_1, x_2, x_3) = k(1, -2, 1)$ biçiminde ayrılır.`,
          String.raw`Sağlama: $(1, -2, 1)$ vektörü üç denklemi de sağlar: $3 - 2 - 1 = 0$, $2 - 4 + 2 = 0$, $1 - 1 = 0$. Sıfırdan farklı tek bir vektör kendi başına bağımsız olduğundan bir baz oluşturur.`,
        ],
        finalAnswer: String.raw`Baz: $\{(1, -2, 1)\}$, boyut: $1$ (orijinden geçen doğru).`,
      },
      {
        id: 'ch4-t6-ex-02',
        title: String.raw`İki Serbest Değişkenli Homojen Sistem ($n = 4$)`,
        problem: String.raw`$$\begin{cases} x_1 + x_2 - x_3 + 2x_4 = 0 \\ 2x_1 + 2x_2 - x_3 + 5x_4 = 0 \end{cases}$$ sisteminin çözüm uzayının bir bazını ve boyutunu bulunuz.`,
        steps: [
          String.raw`Katsayılar matrisi $A = \begin{bmatrix} 1 & 1 & -1 & 2 \\ 2 & 2 & -1 & 5 \end{bmatrix}$ üzerinde $R_2 - 2R_1 \to R_2$ uygularız: $\begin{bmatrix} 1 & 1 & -1 & 2 \\ 0 & 0 & 1 & 1 \end{bmatrix}$.`,
          String.raw`İkinci pivotun üstünü sıfırlamak için $R_1 + R_2 \to R_1$ uygularız: $\begin{bmatrix} 1 & 1 & 0 & 3 \\ 0 & 0 & 1 & 1 \end{bmatrix}$.`,
          String.raw`Pivotlar 1. ve 3. sütunlardadır, yani $\operatorname{rank}(A) = 2$. $n = 4$ bilinmeyen için boyut $n - \operatorname{rank}(A) = 4 - 2 = 2$ olur.`,
          String.raw`Serbest değişkenlere $x_2 = s$ ve $x_4 = t$ dersek RREF satırlarından $x_1 = -s - 3t$ ve $x_3 = -t$ elde edilir.`,
          String.raw`Genel çözümü parametrelere göre ayırırız: $(x_1, x_2, x_3, x_4) = (-s - 3t,\; s,\; -t,\; t) = s(-1, 1, 0, 0) + t(-3, 0, -1, 1)$.`,
          String.raw`Sağlama: $(-1, 1, 0, 0)$ için $-1+1=0$ ve $-2+2=0$; $(-3, 0, -1, 1)$ için $-3+1+2=0$ ve $-6+1+5=0$. İki vektör birbirinin katı olmadığından (2. ve 4. bileşenler) bağımsızdır ve baz oluşturur.`,
        ],
        finalAnswer: String.raw`Baz: $\{(-1, 1, 0, 0),\; (-3, 0, -1, 1)\}$, boyut: $2$.`,
      },
      {
        id: 'ch4-t6-ex-03',
        title: String.raw`Kısıtlı Polinom Alt Uzayının Boyutu`,
        problem: String.raw`$W = \{p(x) \in P_3(\mathbb{R}) \mid p(0) = 0 \text{ ve } p(1) = 0\}$ alt uzayının bir bazını ve boyutunu bulunuz.`,
        steps: [
          String.raw`$P_3(\mathbb{R})$ uzayındaki genel bir polinomu $p(x) = a_0 + a_1 x + a_2 x^2 + a_3 x^3$ biçiminde yazarız ($\dim(P_3) = 4$).`,
          String.raw`Birinci koşul $p(0) = 0$ doğrudan $a_0 = 0$ verir. İkinci koşul $p(1) = 0$ ise $a_1 + a_2 + a_3 = 0 \implies a_1 = -a_2 - a_3$ bağıntısını verir.`,
          String.raw`Bu kısıtları polinoma yerleştirip serbest parametreler olan $a_2, a_3$ parantezine alırız: $p(x) = (-a_2 - a_3)x + a_2 x^2 + a_3 x^3 = a_2(x^2 - x) + a_3(x^3 - x)$.`,
          String.raw`Dolayısıyla $B = \{x^2 - x,\; x^3 - x\}$ kümesi $W$’yi gerer. Ayrıca $a_2(x^2 - x) + a_3(x^3 - x) = 0$ eşitliğinde $x^2$ ve $x^3$ katsayılarından doğrudan $a_2 = 0$ ve $a_3 = 0$ çıkar; yani $B$ lineer bağımsızdır.`,
          String.raw`Baz iki elemandan oluştuğundan $\dim(W) = 2$ (beklediğimiz gibi $4$ boyutlu uzayda $2$ bağımsız lineer kısıt $4 - 2 = 2$ boyut bırakır).`,
        ],
        finalAnswer: String.raw`Baz: $\{x^2 - x,\; x^3 - x\}$, $\dim(W) = 2$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch4-t6-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$M_{2\times 3}(\mathbb{R})$ ve $P_4(\mathbb{R})$ uzaylarının boyutlarını bulup toplamlarını hesaplayınız.`,
        steps: [
          String.raw`$\dim(M_{m\times n}(\mathbb{R})) = m \cdot n$ formülüyle $\dim(M_{2\times 3}(\mathbb{R})) = 2 \cdot 3 = 6$.`,
          String.raw`$\dim(P_n(\mathbb{R})) = n + 1$ formülüyle (sabit terim $1 = x^0$ dâhil) $\dim(P_4(\mathbb{R})) = 4 + 1 = 5$.`,
          String.raw`Toplam: $6 + 5 = 11$.`,
        ],
        answer: String.raw`$\dim(M_{2\times 3}) = 6$, $\dim(P_4) = 5$; toplamları $11$.`,
      },
      {
        id: 'ch4-t6-try-02',
        difficulty: 'Orta',
        prompt: String.raw`$W = \{A \in M_{2\times 2}(\mathbb{R}) \mid \operatorname{iz}(A) = 0\}$ (izi sıfır olan $2 \times 2$ matrisler) alt uzayının bir bazını ve boyutunu bulunuz.`,
        hint: String.raw`$a + d = 0$ koşulundan $d = -a$ yazıp matrisi $a, b, c$ parantezine alınız.`,
        steps: [
          String.raw`$A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$ için $\operatorname{iz}(A) = a + d = 0 \implies d = -a$.`,
          String.raw`Parametrelere göre ayırırız: $A = a\begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix} + b\begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix} + c\begin{bmatrix} 0 & 0 \\ 1 & 0 \end{bmatrix}$. Bu üç matris $W$’yi gerer.`,
          String.raw`Toplamı sıfır matrisine eşitlersek $\begin{bmatrix} a & b \\ c & -a \end{bmatrix} = 0_{2\times 2} \implies a = b = c = 0$ çıkar; dolayısıyla lineer bağımsızdırlar ve $\dim(W) = 3$.`,
        ],
        answer: String.raw`Baz: $\left\{\begin{bmatrix}1&0\\0&-1\end{bmatrix}, \begin{bmatrix}0&1\\0&0\end{bmatrix}, \begin{bmatrix}0&0\\1&0\end{bmatrix}\right\}$, $\dim(W) = 3$.`,
      },
      {
        id: 'ch4-t6-try-03',
        difficulty: 'Orta',
        prompt: String.raw`$x_1 - 2x_2 + 3x_3 = 0$ homojen denkleminin $\mathbb{R}^3$ içindeki çözüm uzayının bir bazını ve boyutunu bulunuz.`,
        steps: [
          String.raw`Katsayılar matrisi $A = \begin{bmatrix} 1 & -2 & 3 \end{bmatrix}$ olup $\operatorname{rank}(A) = 1$. $n = 3$ olduğundan boyut $3 - 1 = 2$’dir.`,
          String.raw`Serbest değişkenlere $x_2 = s$, $x_3 = t$ dersek $x_1 = 2s - 3t$ bulunur.`,
          String.raw`$(x_1, x_2, x_3) = s(2, 1, 0) + t(-3, 0, 1)$. İki vektör birbirinin katı olmadığından çözüm uzayının bir bazıdır.`,
        ],
        answer: String.raw`Baz: $\{(2, 1, 0),\; (-3, 0, 1)\}$, boyut: $2$ (orijinden geçen düzlem).`,
      },
    ],
  },
];
