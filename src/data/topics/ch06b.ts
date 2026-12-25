import type { TopicContent } from '../../types/curriculum';

export const CH06B_TOPICS: TopicContent[] = [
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
        text: 'Bir lineer dönüşüm neden bir matris olarak saklanabilir?',
      },
      {
        type: 'paragraph',
        text: String.raw`6.1 bölümünde ulaştığımız en temel fikir şuydu: bir $T : V \to W$ lineer dönüşümünün tanım uzayı $V$’nin bir tabanındaki vektörlere ne yaptığını bilirsek, $V$’deki bütün vektörlerin görüntüsü tek türlü olarak kilitlenir. Bu durum yalnızca $\mathbb{R}^n$ uzayları için değil, polinom uzayı $P_n(\mathbb{R})$ veya matris uzayı $M_{m \times n}(\mathbb{R})$ gibi soyut sonlu boyutlu uzaylar için de geçerlidir.`,
      },
      {
        type: 'paragraph',
        text: String.raw`Şimdi bunu adım adım türetelim. $V$’nin sıralı tabanı $E = \{\mathbf{v}_1, \mathbf{v}_2, \dots, \mathbf{v}_n\}$ ve $W$’nin sıralı tabanı $F = \{\mathbf{y}_1, \mathbf{y}_2, \dots, \mathbf{y}_m\}$ olsun. Herhangi bir $\mathbf{x} \in V$ vektörünü $E$ tabanında $\mathbf{x} = c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + \dots + c_n\mathbf{v}_n$ biçiminde yazarız; burada koordinat vektörü $[\mathbf{x}]_E = (c_1, c_2, \dots, c_n)^T \in \mathbb{R}^n$ olur. $T$ lineer olduğu için $T(\mathbf{x}) = c_1 T(\mathbf{v}_1) + c_2 T(\mathbf{v}_2) + \dots + c_n T(\mathbf{v}_n)$ elde edilir. Koordinat alma işlemi $[\,\cdot\,]_F : W \to \mathbb{R}^m$ de lineer olduğundan her iki tarafın $F$ tabanındaki koordinatlarını alabiliriz. Matris-vektör çarpımının sütunların lineer birleşimi olduğunu hatırlarsak, aranan matrisin $j$. sütununun kesinlikle $[T(\mathbf{v}_j)]_F$ olması gerektiği kendiliğinden ortaya çıkar.`,
      },
      {
        type: 'formula',
        latex: String.raw`[T(\mathbf{x})]_F = \left[\sum_{j=1}^n c_j T(\mathbf{v}_j)\right]_F = \sum_{j=1}^n c_j [T(\mathbf{v}_j)]_F = \Big[\,[T(\mathbf{v}_1)]_F \;\; [T(\mathbf{v}_2)]_F \;\; \cdots \;\; [T(\mathbf{v}_n)]_F\,\Big]\begin{bmatrix} c_1 \\ c_2 \\ \vdots \\ c_n \end{bmatrix}`,
        caption: String.raw`Sütun kuralının türetilmesi: $A[\mathbf{x}]_E$ çarpımının $[T(\mathbf{x})]_F$ değerini vermesi için $A$’nın $j$. sütunu $[T(\mathbf{v}_j)]_F$ olmak zorundadır.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: String.raw`$E$ ve $F$ Tabanlarına Göre Dönüşüm Matrisi`,
        body: [
          String.raw`$T : V \to W$ lineer dönüşümü ile sıralı tabanlar $E = \{\mathbf{v}_1, \dots, \mathbf{v}_n\}$ ($V$ için) ve $F = \{\mathbf{y}_1, \dots, \mathbf{y}_m\}$ ($W$ için) verilsin. Her $j \in \{1, \dots, n\}$ için $T(\mathbf{v}_j) = a_{1j}\mathbf{y}_1 + a_{2j}\mathbf{y}_2 + \dots + a_{mj}\mathbf{y}_m$ açılımı tek türlüdür.`,
          String.raw`Bu katsayıların sütun olarak yan yana dizilmesiyle oluşan $m \times n$ boyutlu $A = (a_{ij})_{m \times n}$ matrisine $T$’nin $E$ ve $F$ tabanlarına göre dönüşüm matrisi denir ve $[T]_{E, F}$ ile gösterilir.`,
        ],
        latex: String.raw`[T]_{E, F} = A = \begin{bmatrix} a_{11} & a_{12} & \cdots & a_{1n} \\ a_{21} & a_{22} & \cdots & a_{2n} \\ \vdots & \vdots & \ddots & \vdots \\ a_{m1} & a_{m2} & \cdots & a_{mn} \end{bmatrix}_{m \times n} = \Big[\,[T(\mathbf{v}_1)]_F \;\; [T(\mathbf{v}_2)]_F \;\; \cdots \;\; [T(\mathbf{v}_n)]_F\,\Big]`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: String.raw`Kaynak Not (PDF s. 165–166 ve s. 172): Transpoze ve İndis Dikkat`,
        body: [
          String.raw`Ders notunda (s. 165–166) $T(\mathbf{x}_1), \dots, T(\mathbf{x}_n)$ eşitlikleri alt alta yazıldığında katsayılar satırlar hâlinde dizilir; bu nedenle dönüşüm matrisi bu katsayı tablosunun transpozesidir. Kısacası $T(\mathbf{x}_j)$ görüntüsünün $F$’ye göre katsayıları her zaman $j$. sütuna iner, asla $j$. satıra yazılmaz.`,
          String.raw`Ayrıca PDF s. 172’deki genel matris şablonunda sol alt eleman basım hatasıyla $a_{1m}$ olarak geçmektedir; doğru indis $m$. satır ve $1$. sütun olduğu için $a_{m1}$’dir.`,
        ],
      },
      {
        type: 'heading',
        text: 'Boyut eşleşmesi ve standart taban özel durumu',
      },
      {
        type: 'paragraph',
        text: String.raw`Matrisin boyutunu karıştırmamanın en güvenilir yolu çarpım kuralına bakmaktır. Giriş koordinat vektörü $[\mathbf{x}]_E$, $n = \dim(V)$ satırlı bir sütun vektörüdür ($n \times 1$). Çıktı koordinat vektörü $[T(\mathbf{x})]_F$ ise $m = \dim(W)$ satırlı bir sütun vektörüdür ($m \times 1$). Dolayısıyla $A[\mathbf{x}]_E = [T(\mathbf{x})]_F$ eşitliğinin tanımlı olması için $A$ zorunlu olarak $m \times n$ boyutundadır: satır sayısı hedef uzayın boyutuna, sütun sayısı tanım uzayının boyutuna eşittir.`,
      },
      {
        type: 'table',
        headers: ['Dönüşüm', 'Matris Boyutu', 'Gerekçe (Satır × Sütun)'],
        rows: [
          [String.raw`$T : \mathbb{R}^n \to \mathbb{R}^m$`, String.raw`$m \times n$`, String.raw`$\dim(\mathbb{R}^m) = m$ satır, $\dim(\mathbb{R}^n) = n$ sütun.`],
          [String.raw`$T : \mathbb{R}^3 \to \mathbb{R}^2$`, String.raw`$2 \times 3$`, String.raw`$2$ çıktı bileşeni, $3$ girdi taban vektörü.`],
          [String.raw`$D : P_3(\mathbb{R}) \to P_2(\mathbb{R})$`, String.raw`$3 \times 4$`, String.raw`$\dim(P_2) = 3$ satır, $\dim(P_3) = 4$ sütun.`],
          [String.raw`$T : P_2(\mathbb{R}) \to P_3(\mathbb{R})$`, String.raw`$4 \times 3$`, String.raw`$\dim(P_3) = 4$ satır, $\dim(P_2) = 3$ sütun.`],
          [String.raw`$T : M_{2 \times 2}(\mathbb{R}) \to \mathbb{R}^2$`, String.raw`$2 \times 4$`, String.raw`$\dim(\mathbb{R}^2) = 2$ satır, $\dim(M_{2 \times 2}) = 4$ sütun.`],
        ],
        caption: String.raw`Her zaman satır = hedef uzay boyutu, sütun = tanım uzay boyutu. Polinom uzaylarında $\dim(P_k) = k + 1$ unutulmamalıdır.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Koordinat Çarpım Özelliği ve Standart Matris',
        body: [
          String.raw`$A = [T]_{E, F}$ olmak üzere her $\mathbf{x} \in V$ için dönüşüm uygulamak, $E$ koordinatlarını soldan $A$ ile çarpmaya denktir:`,
          String.raw`Özel olarak $T : \mathbb{R}^n \to \mathbb{R}^m$ için $E$ ve $F$ standart tabanlar seçildiğinde her vektörün koordinat vektörü kendisidir ($[\mathbf{x}]_E = \mathbf{x}$, $[T(\mathbf{x})]_F = T(\mathbf{x})$). Bu durumda $T(\mathbf{x}) = A\mathbf{x}$ olur ve $A$’ya $T$’nin standart matrisi denir.`,
        ],
        latex: String.raw`[T(\mathbf{x})]_F = [T]_{E, F}\,[\mathbf{x}]_E \qquad (\text{standart tabanlarda } T(\mathbf{x}) = A\mathbf{x})`,
      },
      {
        type: 'heading',
        text: 'Matristen kuralı geri okuma ve soyut uzaylarda sıralı taban',
      },
      {
        type: 'paragraph',
        text: String.raw`İlişki iki yönlü çalışır. Eğer elimizde $T : \mathbb{R}^n \to \mathbb{R}^m$ dönüşümünün standart tabanlara göre $A$ matrisi varsa, keyfi bir $\mathbf{x} = (x_1, \dots, x_n)^T$ ile $A\mathbf{x}$ çarpımını yaptığımız anda dönüşümün açık kuralını elde ederiz. Polinom uzayı gibi soyut uzaylarda ise sıralı taban seçimi hayati önem taşır: $\{1, x, x^2\}$ sırasıyla çalışan biri ile $\{x^2, x, 1\}$ sırasıyla çalışan biri aynı dönüşüm için satırları ve sütunları yeniden sıralanmış farklı matrisler bulur. Problemin başında seçilen taban sırası son adıma kadar hiç değiştirilmemelidir.`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: String.raw`$[T]_{E, F}$ Matrisini Oluşturma Reçetesi (4 Adım)`,
        body: [
          String.raw`1. Boyutu sabitle: $m = \dim(W)$ satır ve $n = \dim(V)$ sütun olmak üzere matrisin $m \times n$ olacağını en başta yaz.`,
          String.raw`2. Görüntüleri hesapla: tanım tabanı $E = \{\mathbf{v}_1, \dots, \mathbf{v}_n\}$ içindeki her $\mathbf{v}_j$ için $T(\mathbf{v}_j)$ değerini sırayla bul.`,
          String.raw`3. Değer tabanında aç: her $T(\mathbf{v}_j)$ çıktısını $F = \{\mathbf{y}_1, \dots, \mathbf{y}_m\}$ tabanının lineer birleşimi olarak yaz; katsayılar $[T(\mathbf{v}_j)]_F$ sütununu verir.`,
          String.raw`4. Sütunları diz ve sağla: sütunları sırayı bozmadan yerleştir. Mümkünse $E$ dışında kolay bir $\mathbf{v}$ vektörü seçip $A[\mathbf{v}]_E$ sonucunun $[T(\mathbf{v})]_F$ ile uyuştuğunu kontrol et.`,
        ],
      },
      {
        type: 'heading',
        text: String.raw`Değer tabanı $F$ standart değilse yapılan kritik hata`,
      },
      {
        type: 'paragraph',
        text: String.raw`Birçok öğrenci $T(\mathbf{v}_j)$ vektörünü bulur bulmaz bileşenlerini doğrudan matrisin $j$. sütununa yazar. Bu kestirme yol yalnızca $F$ standart taban olduğunda doğrudur. $F$ standart değilse, elde edilen $T(\mathbf{v}_j)$ çıktısı $c_1\mathbf{y}_1 + \dots + c_m\mathbf{y}_m = T(\mathbf{v}_j)$ lineer sistemi çözülerek $F$ tabanına çevrilmeli ve sütuna bu $(c_1, \dots, c_m)^T$ koordinatları konmalıdır. Benzer bir basım hatası kaynak PDF s. 176’daki çözümde de görülür: s. 175’te $T(x) = -x + 1$ için doğru sütun $(0, -1, 0)^T$ bulunup doğru matris $A$ elde edilmesine rağmen, s. 176’da aynı sütun vektörünün alt girişi yanlışlıkla $1$ basılmıştır; nihai sonuç $4x^2 + x + 1$ doğru $T(x) = -x + 1$ ifadesinden gelir.`,
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Çekirdek, Görüntü ve Rank ile Bağlantı',
        body: [
          String.raw`Seçilen $E$ ve $F$ tabanları ne olursa olsun koordinat eşlemeleri izomorfizma olduğu için $A = [T]_{E, F}$ matrisinin sıfır uzayı $\text{Çek}\,T$’nin koordinat karşılığıdır ve sütun uzayı $\text{Gör}\,T$’nin koordinat karşılığıdır.`,
          String.raw`Bu nedenle $\operatorname{rank}(A) = \dim(\text{Gör}\,T)$ ve $\dim(N(A)) = \dim(\text{Çek}\,T)$ eşitlikleri taban seçiminden bağımsızdır. Özel olarak $\dim(V) = \dim(W)$ iken $T$ terslenebilir bir dönüşümse $A$ kare matrisi de terslenebilirdir.`,
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Sınavda En Sık Yapılan 4 Hata',
        body: [
          String.raw`1. Sütun yerine satır yazmak: $[T(\mathbf{v}_j)]_F$ koordinatlarını satır yapmak $A[\mathbf{x}]_E$ çarpımını tamamen bozar.`,
          String.raw`2. Boyutu ters almak: $T : \mathbb{R}^2 \to \mathbb{R}^3$ için $2 \times 3$ değil, $3 \times 2$ matris oluşur.`,
          String.raw`3. Standart olmayan $F$’ye çevirmeyi unutmak: $T(\mathbf{v}_j)$ bileşenlerini doğrudan sütuna yazmak yalnızca $F$ standartken geçerlidir.`,
          String.raw`4. Polinom taban sırasını karıştırmak: $p(x) = 3x^2 + 2x + 1$ için $E = \{1, x, x^2\}$ sırasındaki koordinat vektörü $(3, 2, 1)^T$ değil, $(1, 2, 3)^T$’dir.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch6-t4-ex-01',
        title: 'Standart Matris Bulma ve Matristen Kuralı Okuma',
        problem: String.raw`(a) $T : \mathbb{R}^3 \to \mathbb{R}^2$, $T(x, y, z) = (2x - y + 3z,\; x + 4z)$ dönüşümünün standart matrisini bulup $T(1, 2, -1)$ değerini matris çarpımıyla doğrulayınız. (b) Standart matrisi $B = \begin{bmatrix} 1 & 0 & 1 \\ 2 & 3 & -1 \end{bmatrix}$ olan $S : \mathbb{R}^3 \to \mathbb{R}^2$ dönüşümünün açık kuralını ve $S(1, 2, 3)$ görüntüsünü bulunuz (PDF Örnek 1.5, s. 173).`,
        steps: [
          String.raw`(a) $\dim(\mathbb{R}^3) = 3$ ve $\dim(\mathbb{R}^2) = 2$ olduğundan $A$ matrisi $2 \times 3$ boyutundadır. Değer tabanı standart olduğu için standart taban vektörlerinin görüntüleri doğrudan sütun olur.`,
          String.raw`Üç taban görüntüsünü hesaplarız: $T(1, 0, 0) = (2, 1)$, $T(0, 1, 0) = (-1, 0)$, $T(0, 0, 1) = (3, 4)$. Sütun olarak dizersek $A = \begin{bmatrix} 2 & -1 & 3 \\ 1 & 0 & 4 \end{bmatrix}$.`,
          String.raw`Sağlama: $A\begin{bmatrix} 1 \\ 2 \\ -1 \end{bmatrix} = \begin{bmatrix} 2(1) + (-1)(2) + 3(-1) \\ 1(1) + 0(2) + 4(-1) \end{bmatrix} = \begin{bmatrix} -3 \\ -3 \end{bmatrix}$. Doğrudan kural da $T(1, 2, -1) = (2 - 2 - 3,\; 1 - 4) = (-3, -3)$ verir.`,
          String.raw`(b) Standart tabanda $S(a, b, c) = B\begin{bmatrix} a \\ b \\ c \end{bmatrix} = \begin{bmatrix} 1 & 0 & 1 \\ 2 & 3 & -1 \end{bmatrix}\begin{bmatrix} a \\ b \\ c \end{bmatrix} = \begin{bmatrix} a + c \\ 2a + 3b - c \end{bmatrix}$ bulunur. Dolayısıyla $S(a, b, c) = (a + c,\; 2a + 3b - c)$ ve $S(1, 2, 3) = (1 + 3,\; 2 + 6 - 3) = (4, 5)$.`,
        ],
        finalAnswer: String.raw`(a) $A = \begin{bmatrix} 2 & -1 & 3 \\ 1 & 0 & 4 \end{bmatrix}$, $T(1, 2, -1) = (-3, -3)$; (b) $S(a, b, c) = (a + c,\; 2a + 3b - c)$, $S(1, 2, 3) = (4, 5)$.`,
      },
      {
        id: 'ch6-t4-ex-02',
        title: String.raw`Polinom Türev Operatörünün Matrisi ($P_3 \to P_2$)`,
        problem: String.raw`$D : P_3(\mathbb{R}) \to P_2(\mathbb{R})$, $D(p(x)) = p'(x)$ türev dönüşümünün standart sıralı tabanlar $E = \{1, x, x^2, x^3\}$ ve $F = \{1, x, x^2\}$’ye göre matrisini bulunuz. Bu matrisi kullanarak $p(x) = 5 - 2x + 4x^2 - x^3$ polinomunun türevini hesaplayınız ve $\operatorname{rank}$ ile çekirdek boyutunu yorumlayınız.`,
        steps: [
          String.raw`$\dim(P_3) = 4$ ve $\dim(P_2) = 3$ olduğundan matris $3 \times 4$ boyutundadır. $E$’deki her taban polinomunun türevini alıp $F = \{1, x, x^2\}$ sırasıyla koordinat sütunlarını yazarız.`,
          String.raw`$D(1) = 0 = 0\cdot 1 + 0\cdot x + 0\cdot x^2 \implies \begin{bmatrix} 0 \\ 0 \\ 0 \end{bmatrix}$, $D(x) = 1 = 1\cdot 1 + 0\cdot x + 0\cdot x^2 \implies \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}$, $D(x^2) = 2x \implies \begin{bmatrix} 0 \\ 2 \\ 0 \end{bmatrix}$, $D(x^3) = 3x^2 \implies \begin{bmatrix} 0 \\ 0 \\ 3 \end{bmatrix}$.`,
          String.raw`Sütunları birleştiririz: $A = \begin{bmatrix} 0 & 1 & 0 & 0 \\ 0 & 0 & 2 & 0 \\ 0 & 0 & 0 & 3 \end{bmatrix}$.`,
          String.raw`$p(x) = 5 - 2x + 4x^2 - x^3$ için $[p]_E = \begin{bmatrix} 5 \\ -2 \\ 4 \\ -1 \end{bmatrix}$ olur. Çarparsak: $[D(p)]_F = A[p]_E = \begin{bmatrix} -2 \\ 8 \\ -3 \end{bmatrix}$, yani $p'(x) = -2 + 8x - 3x^2$ elde edilir (doğrudan türevle birebir aynı).`,
          String.raw`Matrisin $3$ pivotu olduğundan $\dim(\text{Gör}\,D) = \operatorname{rank}(A) = 3$ (yani $\text{Gör}\,D = P_2(\mathbb{R})$, dönüşüm örten). $1$. sütun serbest değişken olduğundan $\dim(\text{Çek}\,D) = 1$ (sabit polinomlar $\operatorname{span}\{1\}$). Rank-Nullity: $3 + 1 = 4 = \dim(P_3)$.`,
        ],
        finalAnswer: String.raw`$A = \begin{bmatrix} 0 & 1 & 0 & 0 \\ 0 & 0 & 2 & 0 \\ 0 & 0 & 0 & 3 \end{bmatrix}$; $p'(x) = -2 + 8x - 3x^2$; $\operatorname{rank}(A) = 3$, $\dim(\text{Çek}\,D) = 1$.`,
      },
      {
        id: 'ch6-t4-ex-03',
        title: String.raw`Her İki Taban Standart Olmadığında Matris (PDF Örnek 1.2)`,
        problem: String.raw`$T : \mathbb{R}^3 \to \mathbb{R}^2$, $T(x, y, z) = (x + y,\; y - z)$ dönüşümünün $E = \{(1, 0, 1),\; (0, 1, 1),\; (1, 1, 1)\}$ ve $F = \{(1, 2),\; (-1, 1)\}$ tabanlarına göre $A = [T]_{E, F}$ matrisini bulunuz. Ardından $\mathbf{v} = (2, 3, 4)$ için $A[\mathbf{v}]_E = [T(\mathbf{v})]_F$ eşitliğini doğrulayınız.`,
        steps: [
          String.raw`Matris $2 \times 3$ boyutundadır. Her $\mathbf{v}_j \in E$ için önce $T(\mathbf{v}_j)$ değerini hesaplayıp sonra $a(1, 2) + b(-1, 1) = (a - b,\; 2a + b)$ sistemini çözeriz.`,
          String.raw`$1$. sütun: $T(1, 0, 1) = (1, -1)$. $a - b = 1$ ve $2a + b = -1$ denklemlerini taraf tarafa toplarsak $3a = 0 \implies a = 0$, $b = -1$. İlk sütun $\begin{bmatrix} 0 \\ -1 \end{bmatrix}$ olur.`,
          String.raw`$2$. sütun: $T(0, 1, 1) = (1, 0)$. $a - b = 1$ ve $2a + b = 0$ toplamından $3a = 1 \implies a = 1/3$, $b = -2/3$. İkinci sütun $\begin{bmatrix} 1/3 \\ -2/3 \end{bmatrix}$ olur.`,
          String.raw`$3$. sütun: $T(1, 1, 1) = (2, 0)$. $a - b = 2$ ve $2a + b = 0$ toplamından $3a = 2 \implies a = 2/3$, $b = -4/3$. Üçüncü sütun $\begin{bmatrix} 2/3 \\ -4/3 \end{bmatrix}$ olur.`,
          String.raw`Böylece $A = \begin{bmatrix} 0 & 1/3 & 2/3 \\ -1 & -2/3 & -4/3 \end{bmatrix}$ bulunur.`,
          String.raw`Sağlama için $\mathbf{v} = (2, 3, 4) = c_1(1, 0, 1) + c_2(0, 1, 1) + c_3(1, 1, 1)$ sistemini çözeriz: $c_1 + c_3 = 2$, $c_2 + c_3 = 3$, $c_1 + c_2 + c_3 = 4$ denkleminden $c_2 = 2$, $c_3 = 1$, $c_1 = 1$, yani $[\mathbf{v}]_E = (1, 2, 1)^T$. Çarpalım: $A[\mathbf{v}]_E = \begin{bmatrix} 0 + 2/3 + 2/3 \\ -1 - 4/3 - 4/3 \end{bmatrix} = \begin{bmatrix} 4/3 \\ -11/3 \end{bmatrix}$. $F$ tabanında geri açarsak $(4/3)(1, 2) + (-11/3)(-1, 1) = (15/3,\; -3/3) = (5, -1) = T(2, 3, 4)$.`,
        ],
        finalAnswer: String.raw`$A = \begin{bmatrix} 0 & 1/3 & 2/3 \\ -1 & -2/3 & -4/3 \end{bmatrix}$; $A[\mathbf{v}]_E = \begin{bmatrix} 4/3 \\ -11/3 \end{bmatrix} \leftrightarrow (5, -1) = T(2, 3, 4)$.`,
      },
      {
        id: 'ch6-t4-ex-04',
        title: String.raw`Polinom Uzayında Standart Olmayan Değer Tabanı (PDF Örnek 1.6)`,
        problem: String.raw`$T : P_2(\mathbb{R}) \to P_2(\mathbb{R})$, $T(ax^2 + bx + c) = (a + c)x^2 + (a - b)x + (b - c)$ dönüşümünün $E = \{1, x, x^2\}$ ve $F = \{x,\; x - 1,\; x^2 - 1\}$ tabanlarına göre $A$ matrisini bulunuz ve $T(3x^2 + 2x + 1)$ değerini matris çarpımıyla hesaplayınız.`,
        steps: [
          String.raw`$\dim(P_2) = 3$ olduğu için $A$ matrisi $3 \times 3$ boyutundadır. $E = \{1, x, x^2\}$ elemanlarının görüntülerini $F = \{x,\; x - 1,\; x^2 - 1\}$ tabanında yazarız.`,
          String.raw`$1$. sütun ($a=0, b=0, c=1$): $T(1) = x^2 - 1 = 0\cdot x + 0\cdot(x - 1) + 1\cdot(x^2 - 1) \implies [T(1)]_F = \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}$.`,
          String.raw`$2$. sütun ($a=0, b=1, c=0$): $T(x) = -x + 1 = 0\cdot x + (-1)(x - 1) + 0\cdot(x^2 - 1) \implies [T(x)]_F = \begin{bmatrix} 0 \\ -1 \\ 0 \end{bmatrix}$. (PDF s. 176’daki alt eleman $1$ basım hatasına dikkat; doğrusu $0$’dır.)`,
          String.raw`$3$. sütun ($a=1, b=0, c=0$): $T(x^2) = x^2 + x = 2x + (-1)(x - 1) + 1\cdot(x^2 - 1) \implies [T(x^2)]_F = \begin{bmatrix} 2 \\ -1 \\ 1 \end{bmatrix}$. (Kontrol: $2x - x + 1 + x^2 - 1 = x^2 + x$.)`,
          String.raw`Matris $A = \begin{bmatrix} 0 & 0 & 2 \\ 0 & -1 & -1 \\ 1 & 0 & 1 \end{bmatrix}$. Şimdi $p(x) = 3x^2 + 2x + 1$ için $E = \{1, x, x^2\}$ sırasındaki koordinat vektörü $[p]_E = \begin{bmatrix} 1 \\ 2 \\ 3 \end{bmatrix}$ olur.`,
          String.raw`Çarparsak: $[T(p)]_F = A[p]_E = \begin{bmatrix} 6 \\ -5 \\ 4 \end{bmatrix}$. $F$ tabanında açalım: $6x - 5(x - 1) + 4(x^2 - 1) = 4x^2 + x + 1$. (Doğrudan kural: $a=3, b=2, c=1 \implies 4x^2 + x + 1$.)`,
        ],
        finalAnswer: String.raw`$A = \begin{bmatrix} 0 & 0 & 2 \\ 0 & -1 & -1 \\ 1 & 0 & 1 \end{bmatrix}$ ve $T(3x^2 + 2x + 1) = 4x^2 + x + 1$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch6-t4-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$T : \mathbb{R}^2 \to \mathbb{R}^3$, $T(x, y) = (x - 2y,\; 3x,\; y)$ lineer dönüşümünün standart tabanlara göre $3 \times 2$ matrisini bulunuz ve $T(2, -1)$ değerini çarpımla hesaplayınız.`,
        hint: String.raw`Standart taban vektörleri $(1, 0)$ ve $(0, 1)$’in görüntülerini doğrudan sütunlara yazınız.`,
        steps: [
          String.raw`$1$. sütun: $T(1, 0) = (1, 3, 0) \implies \begin{bmatrix} 1 \\ 3 \\ 0 \end{bmatrix}$.`,
          String.raw`$2$. sütun: $T(0, 1) = (-2, 0, 1) \implies \begin{bmatrix} -2 \\ 0 \\ 1 \end{bmatrix}$.`,
          String.raw`Matris $A = \begin{bmatrix} 1 & -2 \\ 3 & 0 \\ 0 & 1 \end{bmatrix}$. Çarpım: $A\begin{bmatrix} 2 \\ -1 \end{bmatrix} = \begin{bmatrix} 2 + 2 \\ 6 \\ -1 \end{bmatrix} = \begin{bmatrix} 4 \\ 6 \\ -1 \end{bmatrix}$.`,
        ],
        answer: String.raw`$A = \begin{bmatrix} 1 & -2 \\ 3 & 0 \\ 0 & 1 \end{bmatrix}$, $T(2, -1) = (4, 6, -1)$.`,
      },
      {
        id: 'ch6-t4-try-02',
        difficulty: 'Temel',
        prompt: String.raw`Standart tabanlara göre matrisi $A = \begin{bmatrix} 2 & -1 & 0 \\ 0 & 3 & 4 \end{bmatrix}$ olan $T : \mathbb{R}^3 \to \mathbb{R}^2$ dönüşümünün $T(x, y, z)$ kuralını ve $T(1, 2, -1)$ görüntüsünü bulunuz.`,
        steps: [
          String.raw`$T(x, y, z) = A\begin{bmatrix} x \\ y \\ z \end{bmatrix} = \begin{bmatrix} 2x - y \\ 3y + 4z \end{bmatrix}$ olur.`,
          String.raw`$(x, y, z) = (1, 2, -1)$ yerine koyarsak: $T(1, 2, -1) = (2(1) - 2,\; 3(2) + 4(-1)) = (0, 2)$.`,
        ],
        answer: String.raw`$T(x, y, z) = (2x - y,\; 3y + 4z)$, $T(1, 2, -1) = (0, 2)$.`,
      },
      {
        id: 'ch6-t4-try-03',
        difficulty: 'Orta',
        prompt: String.raw`$T : P_2(\mathbb{R}) \to P_3(\mathbb{R})$, $T(p(x)) = x\,p(x)$ dönüşümünün standart sıralı tabanlar $E = \{1, x, x^2\}$ ve $F = \{1, x, x^2, x^3\}$’ye göre matrisini yazınız (PDF Örnek 1.4, s. 170).`,
        hint: String.raw`$\dim(P_3) = 4$ ve $\dim(P_2) = 3$ olduğu için matris $4 \times 3$ boyutundadır.`,
        steps: [
          String.raw`$T(1) = x = 0\cdot 1 + 1\cdot x + 0\cdot x^2 + 0\cdot x^3 \implies$ $1$. sütun $(0, 1, 0, 0)^T$.`,
          String.raw`$T(x) = x^2 \implies$ $2$. sütun $(0, 0, 1, 0)^T$.`,
          String.raw`$T(x^2) = x^3 \implies$ $3$. sütun $(0, 0, 0, 1)^T$. Sütunları yan yana dizeriz: $A = \begin{bmatrix} 0 & 0 & 0 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$.`,
        ],
        answer: String.raw`$A = \begin{bmatrix} 0 & 0 & 0 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$.`,
      },
      {
        id: 'ch6-t4-try-04',
        difficulty: 'İleri',
        prompt: String.raw`$T : \mathbb{R}^2 \to \mathbb{R}^2$, $T(x, y) = (2x + y,\; x - y)$ dönüşümünün $E = \{(1, 1),\; (1, -1)\}$ ve $F = \{(1, 0),\; (1, 1)\}$ tabanlarına göre matrisini bulunuz ve $\mathbf{v} = (2, 0)$ üzerinde sağlama yapınız.`,
        hint: String.raw`Önce $T(1, 1)$ ve $T(1, -1)$ değerlerini bulun, sonra her birini $a(1, 0) + b(1, 1)$ biçiminde açın.`,
        steps: [
          String.raw`$T(1, 1) = (3, 0) = 3(1, 0) + 0(1, 1) \implies$ $1$. sütun $\begin{bmatrix} 3 \\ 0 \end{bmatrix}$.`,
          String.raw`$T(1, -1) = (1, 2) = a(1, 0) + b(1, 1) = (a + b,\; b) \implies b = 2$, $a = -1$. $2$. sütun $\begin{bmatrix} -1 \\ 2 \end{bmatrix}$.`,
          String.raw`Matris $A = \begin{bmatrix} 3 & -1 \\ 0 & 2 \end{bmatrix}$. Sağlama: $\mathbf{v} = (2, 0) = 1(1, 1) + 1(1, -1) \implies [\mathbf{v}]_E = (1, 1)^T$. $A[\mathbf{v}]_E = (2, 2)^T$ ve $F$ tabanında $2(1, 0) + 2(1, 1) = (4, 2) = T(2, 0)$.`,
        ],
        answer: String.raw`$A = \begin{bmatrix} 3 & -1 \\ 0 & 2 \end{bmatrix}$.`,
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
        text: 'Aynı geometrik dönüşüm, farklı koordinat gözlükleri',
      },
      {
        type: 'paragraph',
        text: String.raw`Bir vektör ve bir lineer dönüşüm, onları hangi koordinat eksenlerinden ölçtüğümüzden bağımsız olarak aynı geometrik nesnelerdir. Standart eksenleri döndürdüğümüzde veya eğdiğimizde (yeni bir tabana geçtiğimizde) hem vektörlerin koordinatları hem de dönüşümün matrisi değişir; fakat doğru tabanı seçmek karmaşık, birbirine dolanmış bir matrisi köşegen gibi son derece sade bir biçime getirebilir. Geçiş matrisi, bu iki koordinat sistemi arasındaki kusursuz çevirmendir.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Geçiş (Taban Değişimi) Matrisi',
        body: [
          String.raw`Sonlu boyutlu $V$ uzayında eski sıralı taban $E = \{\mathbf{e}_1, \dots, \mathbf{e}_n\}$ ve yeni sıralı taban $E' = \{\mathbf{b}_1, \dots, \mathbf{b}_n\}$ olsun. Sütunları yeni taban $E'$ vektörlerinin eski taban $E$ cinsinden koordinatları olan $n \times n$ matrise geçiş matrisi denir:`,
          String.raw`Yeni taban vektörleri lineer bağımsız olduğundan $P$ matrisi her zaman terslenebilirdir. Ters matris $P^{-1}$ ise ters yönde çeviri yapar.`,
        ],
        latex: String.raw`P = \Big[\,[\mathbf{b}_1]_E \;\; [\mathbf{b}_2]_E \;\; \cdots \;\; [\mathbf{b}_n]_E\,\Big], \qquad [\mathbf{v}]_E = P[\mathbf{v}]_{E'}, \qquad [\mathbf{v}]_{E'} = P^{-1}[\mathbf{v}]_E`,
      },
      {
        type: 'heading',
        text: String.raw`$P$’nin sütunlarına hangi taban yazılır?`,
      },
      {
        type: 'paragraph',
        text: String.raw`Bunu ezberlemek yerine bir satırda türetelim: $\mathbf{v} = c_1\mathbf{b}_1 + \dots + c_n\mathbf{b}_n$ eşitliğinde katsayılar $[\mathbf{v}]_{E'} = (c_1, \dots, c_n)^T$’dir. Her iki tarafın $E$ tabanına göre koordinatını alırsak $[\mathbf{v}]_E = c_1[\mathbf{b}_1]_E + \dots + c_n[\mathbf{b}_n]_E = P[\mathbf{v}]_{E'}$ çıkar. Yani soldan $P$ ile çarpmak koordinatı $E'$ tabanından $E$ tabanına çevirir; bu nedenle $P$’nin sütunları her zaman $E'$ (yeni) vektörlerinin $E$ (eski) koordinatlarıdır. Sağlama için $[\mathbf{b}_1]_{E'} = (1, 0, \dots, 0)^T$ vektörünü $P$ ile çarpın: sonuç $P$’nin $1$. sütunu, yani $[\mathbf{b}_1]_E$ olmalıdır!`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: String.raw`Kaynak PDF İsimlendirme Uyarısı (s. 180–182)`,
        body: [
          String.raw`Nurettin Doğan’ın ders notunda (s. 180–182), $P = [\,[\mathbf{b}_1]_E \; \cdots \; [\mathbf{b}_n]_E\,]$ matrisi “$E$’den $E'$’ye geçiş matrisi” olarak adlandırılır; çünkü $E$’nin vektörlerinden $E'$’nin vektörlerini üretmektedir. Ancak koordinat vektörleri üzerindeki çarpma etkisi ters yönlüdür: $P$ matrisi $[\mathbf{v}]_{E'}$ koordinatını $[\mathbf{v}]_E$’ye ($E' \to E$), $P^{-1}$ ise $[\mathbf{v}]_E$ koordinatını $[\mathbf{v}]_{E'}$’ye ($E \to E'$) dönüştürür.`,
          String.raw`İsimlendirme ders kitapları arasında değişebildiği için tek güvenli alışkanlık şudur: her zaman $P$’nin sütunlarına bakıp $[\mathbf{v}]_E = P[\mathbf{v}]_{E'}$ eşitliğini zihninizde doğrulayın.`,
        ],
      },
      {
        type: 'table',
        headers: ['Matris', 'Sütunlarının İçeriği', 'Koordinat Çeviri Yönü', String.raw`$E$ Standart Tabansa`],
        rows: [
          [String.raw`$P$`, String.raw`$[\mathbf{b}_j]_E$ (yeni taban, eski taban cinsinden)`, String.raw`$[\mathbf{v}]_{E'} \longmapsto [\mathbf{v}]_E$`, String.raw`$E'$ vektörleri doğrudan sütun olur.`],
          [String.raw`$P^{-1}$`, String.raw`$[\mathbf{e}_j]_{E'}$ (eski taban, yeni taban cinsinden)`, String.raw`$[\mathbf{v}]_E \longmapsto [\mathbf{v}]_{E'}$`, String.raw`$P$ matrisinin tersi alınarak bulunur.`],
        ],
      },
      {
        type: 'heading',
        text: String.raw`Değişmeli diyagramdan $B = P^{-1}AP$ formülünün türetilmesi`,
      },
      {
        type: 'diagram',
        diagramId: 'change-of-basis-commutative',
        caption: String.raw`Diyagramda $B$ harfi yeni tabanı ($E'$ ile aynı rolde) ve $E$ harfi eski/standart tabanı gösterir. Üstteki kestirme yol $B = P^{-1}AP$, aşağı inip ($P$) $A$’yı uygulayıp yukarı dönmeye ($P^{-1}$) eşittir.`,
      },
      {
        type: 'paragraph',
        text: String.raw`Diyagramdaki iki yol aynı çıktı vektörünü vermelidir. Eski taban $E$’de $T$’nin matrisi $A$, yeni taban $E'$’de (diyagramda $B$ indisiyle gösterilen taban) $T$’nin matrisi $B$ olsun. Herhangi bir $\mathbf{v} \in V$ için alttaki dolambaçlı yolu sağdan sola okuyarak takip edelim: önce $[\mathbf{v}]_{E'}$ vektörünü $P$ ile eski tabana çevirip $[\mathbf{v}]_E = P[\mathbf{v}]_{E'}$ elde ederiz; ardından eski matris $A$’yı uygulayıp $[T(\mathbf{v})]_E = AP[\mathbf{v}]_{E'}$ buluruz; son olarak çıktıyı $P^{-1}$ ile yeni tabana geri çevirip $[T(\mathbf{v})]_{E'} = P^{-1}AP[\mathbf{v}]_{E'}$ elde ederiz. Üstteki doğrudan yol ise $[T(\mathbf{v})]_{E'} = B[\mathbf{v}]_{E'}$ verdiğinden, her $[\mathbf{v}]_{E'} \in \mathbb{R}^n$ için $B = P^{-1}AP$ (ve eşdeğer olarak $A = PBP^{-1}$) özdeşliği kanıtlanır.`,
      },
      {
        type: 'formula',
        latex: String.raw`B = Q^{-1} A P \iff A = Q B P^{-1} \qquad (\text{özel durum } V = W,\; E = F,\; E' = F' \implies Q = P,\; B = P^{-1} A P)`,
        caption: String.raw`Genel iki uzaylı taban değişimi: $P$ ($n \times n$) tanım uzayı $V$ üzerinde, $Q$ ($m \times m$) değer uzayı $W$ üzerinde çalışır.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Genel Taban Değişimi ve Benzer Matrisler',
        body: [
          String.raw`$T : V \to W$ lineer dönüşümünün $(E, F)$ tabanlarına göre matrisi $A$ ($m \times n$) ve $(E', F')$ tabanlarına göre matrisi $B$ ($m \times n$) olsun. $P = [\,[\mathbf{b}_1]_E \; \cdots \; [\mathbf{b}_n]_E\,]$ ($n \times n$, $[\mathbf{v}]_E = P[\mathbf{v}]_{E'}$) ve $Q = [\,[\mathbf{w}'_1]_F \; \cdots \; [\mathbf{w}'_m]_F\,]$ ($m \times m$, $[\mathbf{w}]_F = Q[\mathbf{w}]_{F'}$) olmak üzere $B = Q^{-1}AP$ ve $A = QBP^{-1}$ eşitlikleri sağlanır.`,
          String.raw`Özel olarak $V = W$, $E = F$ ve $E' = F'$ seçildiğinde $Q = P$ olur ve $B = P^{-1}AP$ elde edilir. Terslenebilir bir $P$ matrisi için $B = P^{-1}AP$ eşitliğini sağlayan $n \times n$ boyutlu $A$ ve $B$ matrislerine benzer matrisler denir ($A \sim B$).`,
          String.raw`Kaynak PDF s. 187’deki uyarıyı dikkatle düzeltelim: yalnızca $\dim(V) = \dim(W)$ olması $P = Q$ için yeterli değildir! $Q = P$ ve $B = P^{-1}AP$ olması için $V = W$ olmalı ve hem tanım hem değer tarafında aynı taban çiftleri ($E = F$ ve $E' = F'$) kullanılmalıdır.`,
        ],
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Benzerlik Bir Denklik Bağıntısıdır',
        body: [
          String.raw`Yansıma: $A = I^{-1}AI$ olduğundan $A \sim A$.`,
          String.raw`Simetri: $B = P^{-1}AP$ ise $R = P^{-1}$ alındığında $A = PBP^{-1} = R^{-1}BR$, dolayısıyla $B \sim A$.`,
          String.raw`Geçişme: $B = P^{-1}AP$ ve $C = R^{-1}BR$ ise $C = (PR)^{-1}A(PR)$, dolayısıyla $A \sim C$.`,
        ],
      },
      {
        type: 'heading',
        text: 'Benzerlik değişmezleri: taban değiştiğinde ne aynı kalır?',
      },
      {
        type: 'paragraph',
        text: String.raw`Benzer iki matris aynı lineer operatörün iki farklı açıdan çekilmiş fotoğrafı olduğundan, dönüşümün içsel geometrik özellikleri tabanla değişemez. Determinant çarpımsal olduğundan $\det(P^{-1}AP) = \det(P)^{-1}\det(A)\det(P) = \det(A)$ olur. İz ($\text{iz}(XY) = \text{iz}(YX)$ döngüsel özelliği sayesinde) $\text{iz}(P^{-1}AP) = \text{iz}(APP^{-1}) = \text{iz}(A)$ verir. Aynı biçimde karakteristik polinom da $\det(B - \lambda I) = \det(P^{-1}(A - \lambda I)P) = \det(A - \lambda I)$ olduğundan özdeğerler de birebir korunur.`,
      },
      {
        type: 'table',
        headers: [String.raw`Benzerlik Değişmezi ($B = P^{-1}AP$)`, 'Kısa Kanıt / Anlamı'],
        rows: [
          [String.raw`$\det(A) = \det(B)$`, String.raw`$\det(P^{-1})\det(A)\det(P) = \det(A)$; hacim ölçeği tabana bağlı değildir.`],
          [String.raw`$\text{iz}(A) = \text{iz}(B)$`, String.raw`$\text{iz}(P^{-1}AP) = \text{iz}(APP^{-1}) = \text{iz}(A)$.`],
          [String.raw`$\operatorname{rank}(A) = \operatorname{rank}(B)$`, String.raw`Terslenebilir matrisle çarpım rankı ve çekirdek boyutunu değiştirmez.`],
          [String.raw`$\det(A - \lambda I) = \det(B - \lambda I)$`, String.raw`Karakteristik polinom ve özdeğerler aynıdır (Bölüm 7’nin temeli!).`],
          [String.raw`Terslenebilirlik ve $A^k = 0 \iff B^k = 0$`, String.raw`$B^k = P^{-1}A^kP$ olduğundan tüm kuvvet ilişkileri korunur.`],
        ],
        caption: String.raw`Dikkat (ters yön doğru değildir!): iki matrisin determinant ve izlerinin eşit olması benzer olduklarını kanıtlamaz. Örneğin $I_2$ ve $\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$ aynı $\det = 1$ ve $\text{iz} = 2$ değerlerine sahiptir ama benzer değillerdir (çünkü $P^{-1}I_2 P = I_2$).`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Bileşkenin Matrisi ve Kuvvet Hilesi',
        body: [
          String.raw`$T : V \to W$ ve $S : W \to U$ lineer dönüşümleri ile $E$ ($V$), $F$ ($W$), $G$ ($U$) tabanları verilsin. $(S \circ T)(\mathbf{x}) = S(T(\mathbf{x}))$ bileşkesinin matrisi sağdan sola çarpımdır: önce $T$, sonra $S$ uygulandığı için $[S \circ T]_{E, G} = [S]_{F, G}\,[T]_{E, F}$.`,
          String.raw`Aynı uzaydan kendisine giden operatörlerde $[T^k]_E = ([T]_E)^k$ olur. Bu ilişki tersten de kullanılabilir: bir $A$ matrisinin $A^k = 0$ olduğunu göstermek için bazen doğrudan matris çarpmak yerine $A$’nın temsil ettiği $T$ dönüşümünün $T^k = 0$ olduğunu göstermek çok daha hızlıdır (PDF s. 190).`,
        ],
        latex: String.raw`[S \circ T]_{E, G} = [S]_{F, G}\,[T]_{E, F}, \qquad [T^k]_E = \big([T]_E\big)^k`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: String.raw`Sınavda $P$ ve $P^{-1}$ Hatasını Yakalayan 3 Kontrol`,
        body: [
          String.raw`1. Ters almadan sağlama yap: $B = P^{-1}AP$ eşitliğinin her iki yanını soldan $P$ ile çarparsan $PB = AP$ elde edersin. Bu kontrol $P^{-1}$ almadan bütün çarpım hatalarını yakalar.`,
          String.raw`2. Ortadaki matrise dikkat: yeni taban matrisi $B = P^{-1}AP$ iken eski taban matrisi $A = PBP^{-1}$’dir; $P$ ve $P^{-1}$ yerleri asla karıştırılmamalıdır.`,
          String.raw`3. İki farklı taban ($E \ne F$ veya $E' \ne F'$) varsa $B = P^{-1}AP$ kullanılmaz; tanım uzayı için $P$, değer uzayı için $Q$ kurulup $B = Q^{-1}AP$ yazılır.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch6-t5-ex-01',
        title: 'İki Standart Olmayan Taban Arasında Geçiş Matrisi',
        problem: String.raw`$\mathbb{R}^2$ uzayında $E = \{(1, 1),\; (1, 0)\}$ ve $E' = \{(2, 1),\; (-1, 3)\}$ tabanları veriliyor. $[\mathbf{v}]_E = P[\mathbf{v}]_{E'}$ eşitliğini sağlayan $P$ matrisini ve $P^{-1}$ matrisini bulunuz. Ardından $\mathbf{v} = (3, 5)$ vektörünün $E'$ koordinatlarını $P^{-1}$ ile hesaplayıp doğrulayınız.`,
        steps: [
          String.raw`$P$’nin sütunları, yeni taban $E'$ vektörlerinin eski taban $E$ cinsinden koordinatlarıdır. Genel kural: $(u, w) = a(1, 1) + b(1, 0) = (a + b,\; a) \implies a = w,\; b = u - w$.`,
          String.raw`$1$. sütun: $(2, 1) = 1(1, 1) + 1(1, 0) \implies \begin{bmatrix} 1 \\ 1 \end{bmatrix}$. $2$. sütun: $(-1, 3) = 3(1, 1) - 4(1, 0) \implies \begin{bmatrix} 3 \\ -4 \end{bmatrix}$. Dolayısıyla $P = \begin{bmatrix} 1 & 3 \\ 1 & -4 \end{bmatrix}$.`,
          String.raw`$\det(P) = (1)(-4) - (3)(1) = -7$ olduğundan $P^{-1} = -\frac{1}{7}\begin{bmatrix} -4 & -3 \\ -1 & 1 \end{bmatrix} = \frac{1}{7}\begin{bmatrix} 4 & 3 \\ 1 & -1 \end{bmatrix}$. (Kontrol: $PP^{-1} = \frac{1}{7}\begin{bmatrix} 7 & 0 \\ 0 & 7 \end{bmatrix} = I_2$.)`,
          String.raw`$\mathbf{v} = (3, 5)$ vektörünü $E$ tabanında açalım: $a = 5$, $b = 3 - 5 = -2$, yani $[\mathbf{v}]_E = \begin{bmatrix} 5 \\ -2 \end{bmatrix}$.`,
          String.raw`$[\mathbf{v}]_{E'} = P^{-1}[\mathbf{v}]_E = \frac{1}{7}\begin{bmatrix} 4 & 3 \\ 1 & -1 \end{bmatrix}\begin{bmatrix} 5 \\ -2 \end{bmatrix} = \frac{1}{7}\begin{bmatrix} 20 - 6 \\ 5 + 2 \end{bmatrix} = \frac{1}{7}\begin{bmatrix} 14 \\ 7 \end{bmatrix} = \begin{bmatrix} 2 \\ 1 \end{bmatrix}$. Doğrulama: $2(2, 1) + 1(-1, 3) = (3, 5) = \mathbf{v}$.`,
        ],
        finalAnswer: String.raw`$P = \begin{bmatrix} 1 & 3 \\ 1 & -4 \end{bmatrix}$, $P^{-1} = \frac{1}{7}\begin{bmatrix} 4 & 3 \\ 1 & -1 \end{bmatrix}$, $[\mathbf{v}]_{E'} = \begin{bmatrix} 2 \\ 1 \end{bmatrix}$.`,
      },
      {
        id: 'ch6-t5-ex-02',
        title: String.raw`$B = P^{-1}AP$ ile Köşegenleştirme ve Değişmez Kontrolü`,
        problem: String.raw`Standart tabana göre matrisi $A = \begin{bmatrix} 4 & -2 \\ 1 & 1 \end{bmatrix}$ olan $T : \mathbb{R}^2 \to \mathbb{R}^2$ dönüşümünün $E' = \{(2, 1),\; (1, 1)\}$ tabanına göre $B$ matrisini bulunuz. $PB = AP$ eşitliğini ve benzerlik değişmezlerini doğrulayınız.`,
        steps: [
          String.raw`Eski taban standart olduğundan $E'$ vektörleri doğrudan $P$’nin sütunlarını oluşturur: $P = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}$.`,
          String.raw`$\det(P) = 2(1) - 1(1) = 1$ olduğundan $P^{-1} = \begin{bmatrix} 1 & -1 \\ -1 & 2 \end{bmatrix}$.`,
          String.raw`Önce $AP$ çarpımını hesaplayalım: $AP = \begin{bmatrix} 4 & -2 \\ 1 & 1 \end{bmatrix}\begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix} = \begin{bmatrix} 6 & 2 \\ 3 & 2 \end{bmatrix}$.`,
          String.raw`Soldan $P^{-1}$ ile çarparak $B$’yi bulalım: $B = P^{-1}(AP) = \begin{bmatrix} 1 & -1 \\ -1 & 2 \end{bmatrix}\begin{bmatrix} 6 & 2 \\ 3 & 2 \end{bmatrix} = \begin{bmatrix} 3 & 0 \\ 0 & 2 \end{bmatrix}$.`,
          String.raw`Sağlamalar: $PB = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}\begin{bmatrix} 3 & 0 \\ 0 & 2 \end{bmatrix} = \begin{bmatrix} 6 & 2 \\ 3 & 2 \end{bmatrix} = AP$. Ayrıca $\det(A) = 4 - (-2) = 6 = \det(B)$, $\text{iz}(A) = 4 + 1 = 5 = \text{iz}(B)$ ve $\det(A - \lambda I) = \lambda^2 - 5\lambda + 6 = (\lambda - 3)(\lambda - 2) = \det(B - \lambda I)$.`,
        ],
        finalAnswer: String.raw`$B = \begin{bmatrix} 3 & 0 \\ 0 & 2 \end{bmatrix}$ ($\det = 6$, $\text{iz} = 5$, özdeğerler $3$ ve $2$).`,
      },
      {
        id: 'ch6-t5-ex-03',
        title: String.raw`$3 \times 3$ Taban Değişimi (PDF Örnek 2.4, s. 183–187)`,
        problem: String.raw`$T : \mathbb{R}^3 \to \mathbb{R}^3$, $T(x, y, z) = (y + z,\; x + z,\; y + z)$ dönüşümünün standart taban $E$’ye göre $A$ matrisini ve $E' = \{(1, 1, 1),\; (1, -1, 0),\; (0, 1, -1)\}$ tabanına göre $B = P^{-1}AP$ matrisini bulunuz. Değişmezleri doğrulayınız.`,
        steps: [
          String.raw`Standart taban görüntüleri: $T(1,0,0) = (0,1,0)$, $T(0,1,0) = (1,0,1)$, $T(0,0,1) = (1,1,1)$. Böylece $A = \begin{bmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 0 & 1 & 1 \end{bmatrix}$.`,
          String.raw`$E'$ vektörlerini sütun yaparak $P$’yi kurarız: $P = \begin{bmatrix} 1 & 1 & 0 \\ 1 & -1 & 1 \\ 1 & 0 & -1 \end{bmatrix}$. Determinantı $\det(P) = 1(1 - 0) - 1(-1 - 1) = 3$.`,
          String.raw`Standart taban vektörlerini $E'$ cinsinden açarak (veya kofaktör yöntemiyle) ters matrisi buluruz: $P^{-1} = \frac{1}{3}\begin{bmatrix} 1 & 1 & 1 \\ 2 & -1 & -1 \\ 1 & 1 & -2 \end{bmatrix}$. (Kontrol: $PP^{-1} = \frac{1}{3}(3I_3) = I_3$.)`,
          String.raw`Önce $AP$ çarpımını hesaplarız: $AP = \begin{bmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 0 & 1 & 1 \end{bmatrix}\begin{bmatrix} 1 & 1 & 0 \\ 1 & -1 & 1 \\ 1 & 0 & -1 \end{bmatrix} = \begin{bmatrix} 2 & -1 & 0 \\ 2 & 1 & -1 \\ 2 & -1 & 0 \end{bmatrix}$.`,
          String.raw`Soldan $P^{-1}$ ile çarparız: $B = \frac{1}{3}\begin{bmatrix} 1 & 1 & 1 \\ 2 & -1 & -1 \\ 1 & 1 & -2 \end{bmatrix}\begin{bmatrix} 2 & -1 & 0 \\ 2 & 1 & -1 \\ 2 & -1 & 0 \end{bmatrix} = \frac{1}{3}\begin{bmatrix} 6 & -1 & -1 \\ 0 & -2 & 1 \\ 0 & 2 & -1 \end{bmatrix} = \begin{bmatrix} 2 & -1/3 & -1/3 \\ 0 & -2/3 & 1/3 \\ 0 & 2/3 & -1/3 \end{bmatrix}$.`,
          String.raw`Değişmez sağlama: $\text{iz}(A) = 0 + 0 + 1 = 1 = 2 - 2/3 - 1/3 = \text{iz}(B)$, $\det(A) = 0 = \det(B)$ ve $\operatorname{rank}(A) = 2 = \operatorname{rank}(B)$.`,
        ],
        finalAnswer: String.raw`$B = \begin{bmatrix} 2 & -1/3 & -1/3 \\ 0 & -2/3 & 1/3 \\ 0 & 2/3 & -1/3 \end{bmatrix}$.`,
      },
      {
        id: 'ch6-t5-ex-04',
        title: String.raw`Bileşke Dönüşümün Matrisi: $[S \circ T] = [S][T]$ (PDF Örnek 2.5)`,
        problem: String.raw`$T, S : \mathbb{R}^3 \to \mathbb{R}^3$ dönüşümleri $T(x, y, z) = (3x + y - 2z,\; x + 7y + z,\; x - 3y + 5z)$ ve $S(x, y, z) = (5x - y - z,\; 2x - 3z,\; x - 4y)$ olarak veriliyor. $(S \circ T)(x, y, z)$ kuralını standart dönüşüm matrislerini çarparak bulunuz.`,
        steps: [
          String.raw`$T$ ve $S$’nin standart matrislerini katsayılardan yazarız: $A = [T] = \begin{bmatrix} 3 & 1 & -2 \\ 1 & 7 & 1 \\ 1 & -3 & 5 \end{bmatrix}$ ve $B = [S] = \begin{bmatrix} 5 & -1 & -1 \\ 2 & 0 & -3 \\ 1 & -4 & 0 \end{bmatrix}$.`,
          String.raw`Bileşke sırası sağdan sola olduğundan (önce $T$, sonra $S$) $[S \circ T] = BA$ çarpımını kurarız.`,
          String.raw`Satır-sütun çarpımlarını hesaplayalım: $1$. satır $(15 - 1 - 1,\; 5 - 7 + 3,\; -10 - 1 - 5) = (13,\; 1,\; -16)$; $2$. satır $(6 + 0 - 3,\; 2 + 0 + 9,\; -4 + 0 - 15) = (3,\; 11,\; -19)$; $3$. satır $(3 - 4 + 0,\; 1 - 28 + 0,\; -2 - 4 + 0) = (-1,\; -27,\; -6)$.`,
          String.raw`Böylece $BA = \begin{bmatrix} 13 & 1 & -16 \\ 3 & 11 & -19 \\ -1 & -27 & -6 \end{bmatrix}$ elde edilir. Sağlama: $T(1, 0, 0) = (3, 1, 1)$ ve $S(3, 1, 1) = (13, 3, -1)$, $BA$’nın $1$. sütunuyla birebir aynıdır.`,
        ],
        finalAnswer: String.raw`$(S \circ T)(x, y, z) = (13x + y - 16z,\; 3x + 11y - 19z,\; -x - 27y - 6z)$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch6-t5-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$E_{\text{std}} = \{(1, 0), (0, 1)\}$ ve $E' = \{(2, 1), (1, 1)\}$ tabanları için $[\mathbf{v}]_{E_{\text{std}}} = P[\mathbf{v}]_{E'}$ eşitliğini sağlayan $P$ matrisini, $P^{-1}$ matrisini ve $\mathbf{v} = (5, 3)$ vektörünün $E'$ koordinatlarını bulunuz.`,
        hint: String.raw`$E'$ vektörlerini sütun yaparak $P = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}$ matrisini yazın, ardından tersini alıp $(5, 3)^T$ ile çarpın.`,
        steps: [
          String.raw`$P = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}$, determinantı $\det(P) = 2(1) - 1(1) = 1$.`,
          String.raw`$P^{-1} = \begin{bmatrix} 1 & -1 \\ -1 & 2 \end{bmatrix}$.`,
          String.raw`$[\mathbf{v}]_{E'} = P^{-1}\begin{bmatrix} 5 \\ 3 \end{bmatrix} = \begin{bmatrix} 5 - 3 \\ -5 + 6 \end{bmatrix} = \begin{bmatrix} 2 \\ 1 \end{bmatrix}$. Sağlama: $2(2, 1) + 1(1, 1) = (5, 3)$.`,
        ],
        answer: String.raw`$P = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}$, $P^{-1} = \begin{bmatrix} 1 & -1 \\ -1 & 2 \end{bmatrix}$, $[\mathbf{v}]_{E'} = \begin{bmatrix} 2 \\ 1 \end{bmatrix}$.`,
      },
      {
        id: 'ch6-t5-try-02',
        difficulty: 'Orta',
        prompt: String.raw`$A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$ ve $B = \begin{bmatrix} 2 & 1 \\ 4 & 3 \end{bmatrix}$ matrisleri benzer midir? Benzerlik değişmezlerini kullanarak gerekçelendiriniz.`,
        steps: [
          String.raw`Önce izleri kontrol edelim: $\text{iz}(A) = 1 + 4 = 5$ ve $\text{iz}(B) = 2 + 3 = 5$ (eşit olmaları tek başına yeterli değildir).`,
          String.raw`Determinantları hesaplayalım: $\det(A) = 1(4) - 2(3) = -2$, $\det(B) = 2(3) - 1(4) = 2$.`,
          String.raw`$\det(A) \ne \det(B)$ olduğundan benzerlik şartı bozulur; dolayısıyla $A$ ve $B$ benzer değildir.`,
        ],
        answer: String.raw`Hayır, benzer değillerdir ($\det(A) = -2 \ne 2 = \det(B)$).`,
      },
      {
        id: 'ch6-t5-try-03',
        difficulty: 'Orta',
        prompt: String.raw`Standart matrisi $A = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$ olan operatörün $E' = \{(1, 1),\; (1, -1)\}$ tabanına göre $B = P^{-1}AP$ matrisini bulunuz ve $PB = AP$ ile kontrol ediniz.`,
        steps: [
          String.raw`$P = \begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}$, $\det(P) = -2$, $P^{-1} = \frac{1}{2}\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}$.`,
          String.raw`$AP = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix} = \begin{bmatrix} 3 & 1 \\ 3 & -1 \end{bmatrix}$.`,
          String.raw`$B = P^{-1}(AP) = \frac{1}{2}\begin{bmatrix} 6 & 0 \\ 0 & 2 \end{bmatrix} = \begin{bmatrix} 3 & 0 \\ 0 & 1 \end{bmatrix}$. Kontrol: $PB = \begin{bmatrix} 3 & 1 \\ 3 & -1 \end{bmatrix} = AP$.`,
        ],
        answer: String.raw`$B = \begin{bmatrix} 3 & 0 \\ 0 & 1 \end{bmatrix}$.`,
      },
      {
        id: 'ch6-t5-try-04',
        difficulty: 'İleri',
        prompt: String.raw`Herhangi $k, m \in \mathbb{R}$ için $A = \begin{bmatrix} 0 & 0 & 0 \\ k & 0 & 0 \\ 0 & m & 0 \end{bmatrix}$ matrisinin $A^3 = 0$ eşitliğini sağladığını, temsil ettiği lineer dönüşüm üzerinden gösteriniz (PDF s. 190).`,
        hint: String.raw`$T(a, b, c) = A(a, b, c)^T$ kuralını yazıp $T^3 = T \circ T \circ T$ bileşkesini hesaplayınız.`,
        steps: [
          String.raw`Standart tabanda $A$ matrisinin temsil ettiği dönüşüm $T(a, b, c) = (0,\; ka,\; mb)$’dir.`,
          String.raw`Bir kez daha uygularız: $T^2(a, b, c) = T(0,\; ka,\; mb) = (0,\; 0,\; kma)$.`,
          String.raw`Üçüncü kez uygularız: $T^3(a, b, c) = T(0,\; 0,\; kma) = (0,\; 0,\; 0)$. $[T^3] = A^3$ ve $T^3$ sıfır dönüşümü olduğundan $A^3 = 0$ bulunur.`,
        ],
        answer: String.raw`$T^3(a, b, c) = (0, 0, 0)$ olduğundan $A^3 = 0$’dır.`,
      },
    ],
  },
];
