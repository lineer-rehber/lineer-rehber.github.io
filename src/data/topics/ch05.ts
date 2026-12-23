import type { TopicContent } from '../../types/curriculum';

export const CH05_TOPICS: TopicContent[] = [
  {
    id: 'ch5-t1',
    chapterId: 'ch5',
    number: '5.1',
    title: 'İç Çarpım Aksiyomları ve Örnek Uzaylar',
    shortSummary: 'Genel iç çarpım tanımı ve ℝⁿ, Pₙ(ℝ) ile matris uzaylarında iç çarpım.',
    pdfPages: 'PDF s. 114–119',
    blocks: [
      {
        type: 'heading',
        text: 'Neden genel bir iç çarpıma ihtiyacımız var?',
      },
      {
        type: 'paragraph',
        text: String.raw`$\mathbb{R}^2$ veya $\mathbb{R}^3$’te uzunluk ve açı ölçmek için alıştığımız **nokta çarpım** ($x_1 y_1 + x_2 y_2$) aslında çok daha genel bir fikrin yalnızca tek bir örneğidir. Peki iki **polinom** ya da iki **matris** arasındaki "açıyı" veya bir polinomun "uzunluğunu" nasıl ölçeriz? İç çarpım, nokta çarpımın geometrisini (uzunluk, uzaklık, diklik, açı) polinomlar ve matrisler gibi soyut vektör uzaylarına taşımamızı sağlayan genel kuraldır.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Reel İç Çarpım ve İç Çarpım Uzayı',
        body: [
          String.raw`$V$ bir reel vektör uzayı olsun. Her $\mathbf{x}, \mathbf{y} \in V$ çiftine bir reel sayı karşılık getiren $\langle \mathbf{x}, \mathbf{y} \rangle : V \times V \to \mathbb{R}$ fonksiyonu aşağıdaki 4 aksiyomu sağlıyorsa $V$ üzerinde bir **iç çarpım**, $(V, \langle \cdot, \cdot \rangle)$ ikilisine ise **iç çarpım uzayı** denir:`,
        ],
        latex: String.raw`\begin{aligned}
1.\ & \langle \mathbf{x}, \mathbf{y} \rangle = \langle \mathbf{y}, \mathbf{x} \rangle \quad \text{(simetri)} \\
2.\ & \langle \mathbf{x} + \mathbf{y}, \mathbf{z} \rangle = \langle \mathbf{x}, \mathbf{z} \rangle + \langle \mathbf{y}, \mathbf{z} \rangle \quad \text{(toplamsallık)} \\
3.\ & \langle c\mathbf{x}, \mathbf{y} \rangle = \langle \mathbf{x}, c\mathbf{y} \rangle = c\langle \mathbf{x}, \mathbf{y} \rangle \quad \text{(homojenlik, } c \in \mathbb{R}\text{)} \\
4.\ & \langle \mathbf{x}, \mathbf{x} \rangle \ge 0 \quad \text{ve} \quad \langle \mathbf{x}, \mathbf{x} \rangle = 0 \iff \mathbf{x} = \mathbf{0} \quad \text{(pozitif tanımlılık)}
\end{aligned}`,
      },
      {
        type: 'table',
        headers: ['Aksiyom', 'Sezgisel Anlamı'],
        rows: [
          ['1. Simetri', String.raw`$\mathbf{x}$’in $\mathbf{y}$ ile ölçümü ile $\mathbf{y}$’nin $\mathbf{x}$ ile ölçümü aynıdır; sıra önemli değildir.`],
          ['2–3. Lineerlik', String.raw`İç çarpım toplamayı ve skalerle çarpmayı dışarı alır: $\langle \alpha\mathbf{x} + \beta\mathbf{y}, \mathbf{z} \rangle = \alpha\langle \mathbf{x}, \mathbf{z} \rangle + \beta\langle \mathbf{y}, \mathbf{z} \rangle$.`],
          ['4. Pozitif tanımlılık', String.raw`Bir vektörün kendiyle çarpımı uzunluğunun karesi gibidir; **asla negatif olamaz** ve yalnız sıfır vektörü için $0$ olur.`],
        ],
        caption: String.raw`4. aksiyom, ağırlıklı çarpımlarda neden negatif ağırlıklara izin verilmediğini açıklar: eğer bir ağırlık $w_i < 0$ olsaydı, o eksendeki $\mathbf{e}_i$ vektörü için $\langle \mathbf{e}_i, \mathbf{e}_i \rangle = w_i < 0$ çıkardı.`,
      },
      {
        type: 'heading',
        text: 'Üç klasik uzayda iç çarpım nasıl görünür?',
      },
      {
        type: 'table',
        headers: ['Uzay', 'Standart İç Çarpım Tanımı', 'Hızlı Mikro Örnek'],
        rows: [
          [
            String.raw`$\mathbb{R}^n$ (Öklid / Ağırlıklı)`,
            String.raw`$\langle \mathbf{x}, \mathbf{y} \rangle = \sum_{i=1}^n x_i y_i$ (veya $w_i > 0$ ile $\sum w_i x_i y_i$)`,
            String.raw`$\langle (x_1,x_2),(y_1,y_2)\rangle = 2x_1y_1 + 5x_2y_2$ için $(1,-1)$ ve $(3,1)$: $2(1)(3)+5(-1)(1)=1$.`,
          ],
          [
            String.raw`$P_n(\mathbb{R})$ (İntegral)`,
            String.raw`$\langle p(x), q(x) \rangle = \int_0^1 p(x)q(x)\,dx$ (veya $[a,b]$ üzerinde)`,
            String.raw`$p(x)=1$, $q(x)=x$ için: $\int_0^1 x\,dx = \left[\frac{x^2}{2}\right]_0^1 = \frac{1}{2}$.`,
          ],
          [
            String.raw`$M_{n\times n}(\mathbb{R})$ (Frobenius)`,
            String.raw`$\langle A, B \rangle = \sum_{i=1}^n \sum_{j=1}^n a_{ij} b_{ij} = \operatorname{iz}(B^T A)$`,
            String.raw`$\begin{bmatrix}1 & 0\\2 & -1\end{bmatrix}$ ve $\begin{bmatrix}3 & 4\\1 & 2\end{bmatrix}$: $3+0+2-2=3$.`,
          ],
        ],
        caption: 'Matrislerde Frobenius iç çarpımı, matrisleri tek bir uzun vektör gibi düzleştirip nokta çarpım almakla birebir aynıdır.',
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Sınavda İç Çarpım Testi: Adım Adım Tarif',
        body: [
          '1. **Önce pozitif tanımlılığı kontrol et!** İç çarpım *olmayan* ifadelerin çoğu burada patlar (ör. eksi işaretli terim, eksik değişken: $x_1 y_1$’de $\\langle (0,1),(0,1)\\rangle = 0$ ama $(0,1)\\ne\\mathbf{0}$!).',
          '2. **Sabit terim veya kare/küp ara:** $x_1 y_1 + 1$ gibi sabit terimler $\\langle \\mathbf{0}, \\mathbf{0}\\rangle = 1 \\ne 0$ verdiği için hemen elenir; $x_1^2 y_1$ gibi kuvvetler homojenliği bozar.',
          '3. **Çürütmek için tek karşı örnek yeter:** "Değildir" demek için aksiyomlardan birini bozan somut bir sayı ikilisi yazmak kanıttır.',
          '4. **Onaylamak için genel harflerle 4 aksiyomu göster:** Tek bir örnekte çalışması ispat sayılmaz.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch5-t1-ex-01',
        title: 'Polinom Uzayında İntegral İç Çarpımı',
        problem: String.raw`$P_2(\mathbb{R})$ uzayında $\langle p, q \rangle = \int_0^1 p(x)q(x)\,dx$ iç çarpımına göre $p(x) = x^2 + 1$ ve $q(x) = 3x - 2$ polinomlarının iç çarpımını bulunuz.`,
        steps: [
          String.raw`Polinomları dağılma özelliğiyle çarparız: $p(x)q(x) = (x^2 + 1)(3x - 2) = 3x^3 - 2x^2 + 3x - 2$.`,
          String.raw`İntegral iç çarpım formülü $\langle p, q \rangle = \int_0^1 p(x)q(x)\,dx$ gereği her terimin belirsiz integralini alırız: $\left[\frac{3}{4}x^4 - \frac{2}{3}x^3 + \frac{3}{2}x^2 - 2x\right]_0^1$.`,
          String.raw`Üst ve alt sınırları ($x = 1$ ve $x = 0$) yerine koyarız: $\left(\frac{3}{4} - \frac{2}{3} + \frac{3}{2} - 2\right) - 0$.`,
          String.raw`Ortak payda $12$’de birleştiririz: $\frac{9}{12} - \frac{8}{12} + \frac{18}{12} - \frac{24}{12} = \frac{9 - 8 + 18 - 24}{12} = -\frac{5}{12}$.`,
        ],
        finalAnswer: String.raw`$\langle p, q \rangle = -\frac{5}{12}$.`,
      },
      {
        id: 'ch5-t1-ex-02',
        title: 'Matris Uzayında İç Çarpım',
        problem: String.raw`$$A = \begin{bmatrix} 2 & -1 \\ 3 & 0 \end{bmatrix}, \quad B = \begin{bmatrix} 4 & 5 \\ -2 & 7 \end{bmatrix}$$ matrislerinin $M_{2\times 2}(\mathbb{R})$ standart iç çarpımını hesaplayınız.`,
        steps: [
          String.raw`Frobenius iç çarpım kuralına göre karşılıklı konumlarda duran elemanlar çarpılıp toplanır: $\langle A, B \rangle = a_{11}b_{11} + a_{12}b_{12} + a_{21}b_{21} + a_{22}b_{22}$.`,
          String.raw`$A$ ve $B$ matrislerinin elemanlarını yerine koyarız: $2(4) + (-1)(5) + 3(-2) + 0(7)$.`,
          String.raw`Çarpımları toplayıp sonucu buluruz: $8 - 5 - 6 + 0 = -3$.`,
        ],
        finalAnswer: '$\\langle A, B \\rangle = -3$.',
      },
    ],
    tryIt: [
      {
        id: 'ch5-t1-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$\mathbb{R}^2$ üzerinde $\langle (x_1, x_2), (y_1, y_2) \rangle = x_1 y_1 - 2 x_2 y_2$ biçiminde tanımlanan ifade bir iç çarpım mıdır?`,
        hint: 'Pozitif tanımlılık aksiyomunu ($\\langle \\mathbf{x}, \\mathbf{x} \\rangle \\ge 0$) test ediniz.',
        steps: [
          String.raw`Bir ifadenin iç çarpım *olmadığını* göstermek için 4 aksiyomdan birini bozan tek bir karşı örnek yeterlidir; önce **pozitif tanımlılığı** ($\langle \mathbf{x}, \mathbf{x} \rangle \ge 0$) test ederiz.`,
          String.raw`Eksi katsayılı ikinci bileşeni öne çıkarmak için $\mathbf{x} = (0, 1)$ seçelim.`,
          String.raw`Verilen $\langle (x_1, x_2), (y_1, y_2) \rangle = x_1 y_1 - 2 x_2 y_2$ kuralında yerine koyarız: $\langle (0, 1), (0, 1) \rangle = 0 \cdot 0 - 2(1 \cdot 1) = 0 - 2 = -2 < 0$.`,
          String.raw`4. aksiyom ($\langle \mathbf{x}, \mathbf{x} \rangle \ge 0$) bozulduğundan bu ifade bir iç çarpım değildir.`,
        ],
        answer: 'Hayır, iç çarpım değildir ($\\langle (0,1),(0,1)\\rangle = -2 < 0$).',
      },
    ],
  },
  {
    id: 'ch5-t2',
    chapterId: 'ch5',
    number: '5.2',
    title: 'Norm, Uzaklık, Cauchy-Schwarz ve Üçgen Eşitsizliği',
    shortSummary: 'Vektör uzunluğu, iki vektör arası uzaklık, açı ve temel eşitsizlikler.',
    pdfPages: 'PDF s. 119–124',
    blocks: [
      {
        type: 'heading',
        text: 'İç çarpım tanımladığın an geometri otomatik gelir',
      },
      {
        type: 'paragraph',
        text: String.raw`Bir uzaya iç çarpım eklediğimizde artık uzunluk, uzaklık ve açı için yeni formül uydurmamız gerekmez: hepsi doğrudan $\langle \cdot, \cdot \rangle$ işleminden doğar. Vektörün kendisiyle iç çarpımı "uzunluğun karesi" olduğundan karekökü **normu**, iki vektörün farkının normu ise **uzaklığı** verir. Dikkat: **iç çarpım değişirse** aynı vektörün uzunluğu ve iki vektörün arasındaki açı da değişir.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Genel Norm, Uzaklık ve Vektörler Arası Açı',
        body: [
          String.raw`Bir $(V, \langle \cdot, \cdot \rangle)$ iç çarpım uzayında her $\mathbf{u}, \mathbf{v} \in V$ için üç temel büyüklük iç çarpımdan şöyle tanımlanır:`,
          String.raw`- **Norm ($\|\mathbf{u}\|$):** Vektörün uzunluğudur; kendisiyle iç çarpımının karekökü alınır.`,
          String.raw`- **Uzaklık ($d(\mathbf{u}, \mathbf{v})$):** İki vektörün farkının uzunluğudur.`,
          String.raw`- **Açı ($\theta$):** Sıfırdan farklı iki vektör arasındaki açının kosinüsü, iç çarpımın uzunluklar çarpımına oranıdır.`,
        ],
        latex: String.raw`\begin{aligned}
\text{Norm (vektörün uzunluğu):} &\quad \|\mathbf{u}\| = \sqrt{\langle \mathbf{u}, \mathbf{u} \rangle} \\
\text{İki vektör arası uzaklık:} &\quad d(\mathbf{u}, \mathbf{v}) = \|\mathbf{u} - \mathbf{v}\| \\
\text{İki vektör arası açı } (\theta): &\quad \cos\theta = \frac{\langle \mathbf{u}, \mathbf{v} \rangle}{\|\mathbf{u}\|\,\|\mathbf{v}\|} \qquad (\mathbf{u}, \mathbf{v} \ne \mathbf{0})
\end{aligned}`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Cauchy-Schwarz Eşitsizliği (Açı Neden Tanımlı?)',
        body: [
          String.raw`Her iç çarpım uzayında, herhangi iki $\mathbf{u}, \mathbf{v}$ vektörü için:`,
          String.raw`Bu eşitsizliğin her iki tarafını $\|\mathbf{u}\|\,\|\mathbf{v}\|$ çarpımına böldüğümüzde $-1 \le \frac{\langle \mathbf{u}, \mathbf{v} \rangle}{\|\mathbf{u}\|\,\|\mathbf{v}\|} \le 1$ çıkar. İşte bu yüzden soyut polinom veya matris uzaylarında bile $\cos\theta$ değeri her zaman $[-1, 1]$ aralığındadır ve açı **iyi tanımlıdır**! Eşitlik ($|\langle \mathbf{u}, \mathbf{v}\rangle| = \|\mathbf{u}\|\,\|\mathbf{v}\|$) yalnızca iki vektör **lineer bağımlı** (biri diğerinin skaler katı) olduğunda sağlanır.`,
        ],
        latex: String.raw`|\langle \mathbf{u}, \mathbf{v} \rangle| \le \|\mathbf{u}\| \cdot \|\mathbf{v}\|`,
      },
      {
        type: 'paragraph',
        text: String.raw`**Kısa sayısal kontrol:** $\mathbf{u} = (1, 2)$ ve $\mathbf{v} = (2, 4)$ birbirinin katı olduğundan $|\langle \mathbf{u}, \mathbf{v}\rangle| = |2 + 8| = 10$ ve $\|\mathbf{u}\|\,\|\mathbf{v}\| = \sqrt{5}\cdot 2\sqrt{5} = 10$ — tam eşitlik çıkar ($\theta = 0^\circ$). Öte yandan $\mathbf{a} = (3, 0)$ ve $\mathbf{b} = (0, 4)$ için $\|\mathbf{a}\| = 3$, $\|\mathbf{b}\| = 4$, $d(\mathbf{a}, \mathbf{b}) = \|(3, -4)\| = \sqrt{9 + 16} = 5$ ve $\langle \mathbf{a}, \mathbf{b}\rangle = 0$ olduğundan $\theta = 90^\circ$ bulunur.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Norm ve Uzaklık Özellikleri (Üçgen Eşitsizliği Dahil)',
        body: [
          String.raw`1. $\|\mathbf{u}\| \ge 0$ ve $\|\mathbf{u}\| = 0 \iff \mathbf{u} = \mathbf{0}$.`,
          String.raw`2. $\|c\mathbf{u}\| = |c|\,\|\mathbf{u}\|$ (vektörü $-3$ ile çarparsan yönü döner ama uzunluğu $|{-3}| = 3$ katına çıkar).`,
          String.raw`3. **Üçgen eşitsizliği:** $\|\mathbf{u} + \mathbf{v}\| \le \|\mathbf{u}\| + \|\mathbf{v}\|$. Geometrik olarak **"dolambaçlı yol, düz çizgiden daha kısa olamaz"** demektir (ör. $\mathbf{a}=(3,0), \mathbf{b}=(0,4)$ için $\|\mathbf{a}+\mathbf{b}\| = 5 \le 3 + 4 = 7$).`,
          String.raw`4. **Uzaklık (metrik) aksiyomları:** $d(\mathbf{u},\mathbf{v}) \ge 0$; $d(\mathbf{u},\mathbf{v}) = 0 \iff \mathbf{u} = \mathbf{v}$; simetri $d(\mathbf{u},\mathbf{v}) = d(\mathbf{v},\mathbf{u})$; $d(\mathbf{u},\mathbf{w}) \le d(\mathbf{u},\mathbf{v}) + d(\mathbf{v},\mathbf{w})$.`,
        ],
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Sınav Reçetesi: Diklik, Açı ve Sık Yapılan Hatalar',
        body: [
          String.raw`1. **Diklik sorulursa** norm hesabı yapma! Sadece $\langle \mathbf{u}, \mathbf{v} \rangle = 0$ olup olmadığını kontrol et.`,
          String.raw`2. **Açı sorulursa** sırayla $\langle \mathbf{u}, \mathbf{v} \rangle$, $\|\mathbf{u}\|$, $\|\mathbf{v}\|$ bul ve $\cos\theta$ oranını hesapla. Çıkan değer $[-1,1]$ dışındaysa işlem hatası yapmışsındır!`,
          String.raw`3. **Sık hata:** $\|c\mathbf{u}\|$ hesaplarken mutlak değeri unutmak ($\|{-2}\mathbf{u}\| = 2\|\mathbf{u}\|$, $-2\|\mathbf{u}\|$ değil!).`,
          String.raw`4. **Sık hata:** Uzaklıkta $\mathbf{u} - \mathbf{v}$ yerine $\mathbf{u} + \mathbf{v}$ almak veya karekökü unutmak ($\|\mathbf{u}\|^2 = \langle \mathbf{u}, \mathbf{u} \rangle$, norm ise kareköküdür).`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch5-t2-ex-01',
        title: 'İki Vektör Arasındaki Uzaklık ve Açı',
        problem: String.raw`$\mathbb{R}^3$’te standart iç çarpımla $\mathbf{u} = (1, 1, 0)$ ve $\mathbf{v} = (1, 0, 1)$ vektörleri arasındaki uzaklığı ve $\theta$ açısını bulunuz.`,
        steps: [
          String.raw`Uzaklık formülü $d(\mathbf{u}, \mathbf{v}) = \|\mathbf{u} - \mathbf{v}\|$ gereği önce fark vektörünü buluruz: $\mathbf{u} - \mathbf{v} = (1-1,\; 1-0,\; 0-1) = (0, 1, -1)$.`,
          String.raw`Fark vektörünün normunu alırız: $d(\mathbf{u}, \mathbf{v}) = \sqrt{0^2 + 1^2 + (-1)^2} = \sqrt{0 + 1 + 1} = \sqrt{2}$.`,
          String.raw`İç çarpım (standart nokta çarpım): $\langle \mathbf{u}, \mathbf{v} \rangle = u_1 v_1 + u_2 v_2 + u_3 v_3 = 1(1) + 1(0) + 0(1) = 1$.`,
          String.raw`Normlar ($\|\mathbf{x}\| = \sqrt{\langle \mathbf{x}, \mathbf{x} \rangle}$): $\|\mathbf{u}\| = \sqrt{1^2 + 1^2 + 0^2} = \sqrt{2}$ ve $\|\mathbf{v}\| = \sqrt{1^2 + 0^2 + 1^2} = \sqrt{2}$.`,
          String.raw`Açı formülü: $\cos\theta = \frac{\langle \mathbf{u}, \mathbf{v} \rangle}{\|\mathbf{u}\|\,\|\mathbf{v}\|} = \frac{1}{\sqrt{2}\cdot\sqrt{2}} = \frac{1}{2}$. $\cos(60^\circ) = \frac{1}{2}$ olduğundan $\theta = 60^\circ = \frac{\pi}{3}$ radyan bulunur.`,
        ],
        finalAnswer: String.raw`$d(\mathbf{u}, \mathbf{v}) = \sqrt{2}$, $\theta = 60^\circ$ ($\pi/3$).`,
      },
    ],
    tryIt: [
      {
        id: 'ch5-t2-try-01',
        difficulty: 'Orta',
        prompt: String.raw`$M_{2\times 2}(\mathbb{R})$ uzayında standart iç çarpımla $K = \begin{bmatrix} 1 & -2 \\ 2 & 4 \end{bmatrix}$ matrisinin normunu ($\|K\|$) bulunuz.`,
        steps: [
          String.raw`Norm tanımına göre $\|K\| = \sqrt{\langle K, K \rangle}$; standart (Frobenius) iç çarpımda bu, matrisin tüm elemanlarının kareleri toplamının kareköküdür: $\sqrt{k_{11}^2 + k_{12}^2 + k_{21}^2 + k_{22}^2}$.`,
          String.raw`$K$ matrisinin elemanlarını yerine koyarız: $\|K\| = \sqrt{1^2 + (-2)^2 + 2^2 + 4^2} = \sqrt{1 + 4 + 4 + 16}$.`,
          String.raw`Toplamın karekökünü alırız: $\|K\| = \sqrt{25} = 5$.`,
        ],
        answer: '$\\|K\\| = 5$.',
      },
    ],
  },
  {
    id: 'ch5-t3',
    chapterId: 'ch5',
    number: '5.3',
    title: 'Ortogonallik, Pisagor Teoremi ve Ortonormal Baz',
    shortSummary: 'Dik vektörler, ortogonal/ortonormal kümeler, bağımsızlık ve koordinat kolaylığı.',
    pdfPages: 'PDF s. 124–127',
    blocks: [
      {
        type: 'heading',
        text: 'Dik bazlar lineer cebirin süper gücüdür',
      },
      {
        type: 'paragraph',
        text: String.raw`Normal bir bazda bir vektörün koordinatlarını bulmak için denklem sistemi kurup Gauss eliminasyonu yapmamız gerekir. Fakat baz vektörlerimiz birbirine **dik (ortogonal)** ise tüm o sistem çöker: her katsayıyı diğerlerinden tamamen bağımsız olarak tek satırlık bir iç çarpımla buluruz. Üstelik liseden bildiğimiz Pisagor teoremi ve "otomatik bağımsızlık" da hediye gelir.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Ortogonal ve Ortonormal Kümeler',
        body: [
          String.raw`- $\langle \mathbf{u}, \mathbf{v} \rangle = 0$ ise $\mathbf{u}$ ve $\mathbf{v}$ vektörlerine **ortogonal (dik)** denir ($\mathbf{u} \perp \mathbf{v}$).`,
          String.raw`- Bir $S$ kümesindeki **her farklı çift** birbirine dikse $S$ bir **ortogonal kümedir**.`,
          String.raw`- Ortogonal kümedeki her vektörün normu ayrıca $1$ ise ($\|\mathbf{v}_i\| = 1$) $S$ bir **ortonormal kümedir**.`,
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Genel Pisagor Teoremi ve Lineer Bağımsızlık',
        body: [
          String.raw`1. **Pisagor Teoremi:** $\mathbf{u} \perp \mathbf{v}$ ise $\|\mathbf{u} + \mathbf{v}\|^2 = \|\mathbf{u}\|^2 + \|\mathbf{v}\|^2$. (Aradaki $\langle \mathbf{u}, \mathbf{v} \rangle = 0$ çapraz terimi kaybolduğu için her iç çarpım uzayında geçerlidir!)`,
          String.raw`2. **Bağımsızlık Teoremi:** Sıfır vektörünü içermeyen her **ortogonal küme** mutlaka **lineer bağımsızdır**. Sezgisel olarak her vektör diğerlerinden tamamen yeni bir yöne bakar; biri diğerlerinin karışımıyla yazılamaz.`,
          String.raw`3. **Ortogonal ve Ortonormal Koordinatlar:** $S = \{\mathbf{v}_1, \dots, \mathbf{v}_n\}$ sıfırdan farklı bir **ortogonal baz** ise herhangi bir $\mathbf{u} \in V$ vektörünün açılımı denklem sistemi çözmeden doğrudan iç çarpımla bulunur:`,
          String.raw`Özel olarak $S$ bir **ortonormal baz** ise ($\|\mathbf{v}_i\| = 1$) paydalar $1$ olur ve $\mathbf{u} = \sum_{i=1}^n \langle \mathbf{u}, \mathbf{v}_i \rangle \mathbf{v}_i$ biçimine sadeleşir.`,
        ],
        latex: String.raw`\begin{aligned}
\text{Ortogonal bazda } (\mathbf{v}_i \perp \mathbf{v}_j): &\quad \mathbf{u} = \sum_{i=1}^{n} \frac{\langle \mathbf{u}, \mathbf{v}_i \rangle}{\|\mathbf{v}_i\|^2}\,\mathbf{v}_i \\
\text{Ortonormal bazda } (\|\mathbf{v}_i\| = 1): &\quad \mathbf{u} = \sum_{i=1}^{n} \langle \mathbf{u}, \mathbf{v}_i \rangle\,\mathbf{v}_i
\end{aligned}`,
      },
      {
        type: 'table',
        headers: ['Özellik', 'Ortogonal Baz', 'Ortonormal Baz'],
        rows: [
          ['Çiftler arası diklik', String.raw`$\langle \mathbf{v}_i, \mathbf{v}_j \rangle = 0$ ($i \ne j$)`, String.raw`$\langle \mathbf{u}_i, \mathbf{u}_j \rangle = 0$ ($i \ne j$)`],
          ['Vektör uzunluğu', String.raw`Herhangi bir pozitif değer ($\mathbf{v}_i \ne \mathbf{0}$)`, String.raw`Her zaman $\|\mathbf{u}_i\| = 1$`],
          ['$c_i$ koordinat formülü', String.raw`$\dfrac{\langle \mathbf{u}, \mathbf{v}_i \rangle}{\|\mathbf{v}_i\|^2}$ (**payda var!**)`, String.raw`$\langle \mathbf{u}, \mathbf{u}_i \rangle$ (**payda yok!**)`],
        ],
      },
      {
        type: 'heading',
        text: 'Hızlı mikro örnek (ortogonal ama ortonormal değil)',
      },
      {
        type: 'paragraph',
        text: String.raw`$\mathbf{v}_1 = (1, 1)$ ve $\mathbf{v}_2 = (1, -1)$ vektörlerini alalım. $\langle \mathbf{v}_1, \mathbf{v}_2 \rangle = 1 - 1 = 0$ olduğu için diktirler; $\mathbf{v}_1 + \mathbf{v}_2 = (2, 0)$ için Pisagor da tutar: $4 = 2 + 2$. Ancak uzunluk kareleri $\|\mathbf{v}_1\|^2 = 2$ ve $\|\mathbf{v}_2\|^2 = 2$ olduğundan **ortonormal değildirler**. Şimdi $\mathbf{u} = (4, 2)$ vektörünün bu bazdaki koordinatlarını bulalım: $c_1 = \frac{\langle (4,2), (1,1)\rangle}{2} = \frac{6}{2} = 3$ ve $c_2 = \frac{\langle (4,2), (1,-1)\rangle}{2} = \frac{2}{2} = 1$. Sağlama: $3(1,1) + 1(1,-1) = (4, 2)$!`,
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Sınav Tuzakları',
        body: [
          String.raw`1. **Paydada kare var!** Ortogonal bazda $c_i$ bulurken $\frac{\langle \mathbf{u}, \mathbf{v}_i \rangle}{\|\mathbf{v}_i\|}$ değil, $\frac{\langle \mathbf{u}, \mathbf{v}_i \rangle}{\|\mathbf{v}_i\|^2}$ yazılır (yani karekök alınmaz!).`,
          String.raw`2. **Sıfır vektörü tuzağı:** Sıfır vektörü her vektöre diktir ama $\{ \mathbf{0}, \mathbf{v} \}$ kümesi **lineer bağımlıdır**. Bağımsızlık teoreminde "sıfırdan farklı" şartını unutma.`,
          String.raw`3. **Tüm çiftleri kontrol et:** 3 vektörlü bir kümede yalnızca $\mathbf{v}_1 \perp \mathbf{v}_2$ ve $\mathbf{v}_2 \perp \mathbf{v}_3$ yetmez; $\mathbf{v}_1 \perp \mathbf{v}_3$ de mutlaka kontrol edilmelidir.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch5-t3-ex-01',
        title: 'Ortonormal Bazda Koordinat Bulma',
        problem: String.raw`$S = \left\{\left(\frac{3}{5}, \frac{4}{5}\right),\; \left(-\frac{4}{5}, \frac{3}{5}\right)\right\}$ ortonormal bazına göre $\mathbf{v} = (5, 0)$ vektörünün koordinatlarını bulunuz.`,
        steps: [
          String.raw`$S = \{\mathbf{u}_1, \mathbf{u}_2\}$ bir **ortonormal** baz ($\|\mathbf{u}_1\| = \|\mathbf{u}_2\| = 1$) olduğundan koordinat formülü paydasız biçimde $c_i = \langle \mathbf{v}, \mathbf{u}_i \rangle$ olur.`,
          String.raw`1. koordinat: $c_1 = \langle (5, 0), (\frac{3}{5}, \frac{4}{5}) \rangle = 5\left(\frac{3}{5}\right) + 0\left(\frac{4}{5}\right) = 3$.`,
          String.raw`2. koordinat: $c_2 = \langle (5, 0), (-\frac{4}{5}, \frac{3}{5}) \rangle = 5\left(-\frac{4}{5}\right) + 0\left(\frac{3}{5}\right) = -4$.`,
          String.raw`Sağlama ($c_1\mathbf{u}_1 + c_2\mathbf{u}_2 = \mathbf{v}$): $3\left(\frac{3}{5}, \frac{4}{5}\right) - 4\left(-\frac{4}{5}, \frac{3}{5}\right) = \left(\frac{9 + 16}{5},\; \frac{12 - 12}{5}\right) = (5, 0)$.`,
        ],
        finalAnswer: String.raw`$[\mathbf{v}]_S = (3, -4)$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch5-t3-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$\mathbf{a} = (2, -1, 3)$ ve $\mathbf{b} = (1, k, -1)$ vektörlerinin birbirine dik (ortogonal) olması için $k$ kaç olmalıdır?`,
        steps: [
          String.raw`Diklik (ortogonallik) koşulu gereği $\mathbf{a} \perp \mathbf{b} \iff \langle \mathbf{a}, \mathbf{b} \rangle = 0$ olmalıdır.`,
          String.raw`Standart nokta çarpımı açıp sadeleştiririz: $\langle \mathbf{a}, \mathbf{b} \rangle = 2(1) + (-1)(k) + 3(-1) = 2 - k - 3 = -k - 1$.`,
          String.raw`Sıfıra eşitleyip $k$’yı çözeriz: $-k - 1 = 0 \implies k = -1$.`,
        ],
        answer: '$k = -1$.',
      },
    ],
  },
  {
    id: 'ch5-t4',
    chapterId: 'ch5',
    number: '5.4',
    title: 'Gram-Schmidt Süreci',
    shortSummary: 'Herhangi bir tabandan sistematik olarak ortogonal ve ortonormal taban üretme.',
    pdfPages: 'PDF s. 127–132',
    blocks: [
      {
        type: 'heading',
        text: 'Eğri bir tabanı adım adım nasıl dikleştiririz?',
      },
      {
        type: 'paragraph',
        text: String.raw`Elinde birbirine dik olmayan bir $\{\mathbf{v}_1, \mathbf{v}_2, \dots, \mathbf{v}_n\}$ tabanı varsa, **Gram-Schmidt süreci** bu tabanın gerdiği uzayı hiç bozmadan onu pırıl pırıl bir **ortogonal** (ve istersek **ortonormal**) tabana çevirir. Geometrik fikir tek bir cümledir: **gölgeyi çıkar, dik kalan parçayı tut!**`,
      },
      {
        type: 'list',
        ordered: true,
        items: [
          String.raw`İlk yönü olduğu gibi koru: $\mathbf{w}_1 = \mathbf{v}_1$.`,
          String.raw`İkinci vektör $\mathbf{v}_2$’nin $\mathbf{w}_1$ üzerindeki **izdüşümünü (gölgesini)** hesapla ve $\mathbf{v}_2$’den çıkar; geriye yalnızca $\mathbf{w}_1$’e dik parça ($\mathbf{w}_2$) kalır.`,
          String.raw`Üçüncü vektör $\mathbf{v}_3$ için hem $\mathbf{w}_1$ hem $\mathbf{w}_2$ yönündeki gölgeleri çıkar; geriye ikisine de dik olan $\mathbf{w}_3$ kalır.`,
          String.raw`Tüm $\mathbf{w}_k$ vektörleri hazır olduğunda her birini kendi uzunluğuna bölerek birim uzunluklu $\mathbf{u}_k = \frac{\mathbf{w}_k}{\|\mathbf{w}_k\|}$ ortonormal tabanını elde et.`,
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Gram-Schmidt Algoritması',
        body: [
          String.raw`Burada $\{\mathbf{v}_1, \dots, \mathbf{v}_n\}$ **verilen baz** (veya lineer bağımsız küme), $\mathbf{w}_1, \dots, \mathbf{w}_n$ üretilen **dikleştirilmiş (ortogonal) vektörler**, $\mathbf{u}_1, \dots, \mathbf{u}_n$ ise uzunlukları $1$ yapılan **birim (ortonormal) vektörlerdir**:`,
          String.raw`İki eşdeğer uygulama sırası vardır: (a) **Önce tüm $\mathbf{w}_k$ ortogonal vektörlerini üretip en sonda normalize etmek** (köklü sayılarla ara adımlarda uğraşmamak için el ile çözümde önerilir), (b) **Her adımda normalize edip** ($\mathbf{u}_j = \mathbf{w}_j / \|\mathbf{w}_j\|$) bir sonraki adımda $\mathbf{v}_k - \sum_{j=1}^{k-1} \langle \mathbf{v}_k, \mathbf{u}_j \rangle \mathbf{u}_j$ formülünü kullanmak. Her adımda $\operatorname{span}\{\mathbf{w}_1,\dots,\mathbf{w}_k\} = \operatorname{span}\{\mathbf{v}_1,\dots,\mathbf{v}_k\}$ korunur.`,
        ],
        latex: String.raw`\begin{aligned}
\mathbf{w}_1 &= \mathbf{v}_1 && \text{(1. ortogonal vektör — aynen alınır)} \\
\mathbf{w}_2 &= \mathbf{v}_2 - \frac{\langle \mathbf{v}_2, \mathbf{w}_1 \rangle}{\|\mathbf{w}_1\|^2}\mathbf{w}_1 && \text{(2. ortogonal vektör — gölge çıkarılır)} \\
\mathbf{w}_k &= \mathbf{v}_k - \sum_{j=1}^{k-1} \frac{\langle \mathbf{v}_k, \mathbf{w}_j \rangle}{\|\mathbf{w}_j\|^2}\mathbf{w}_j && \text{(}k\text{. ortogonal vektör)} \\
\mathbf{u}_k &= \frac{\mathbf{w}_k}{\|\mathbf{w}_k\|} && \text{(normalleştirme — birim vektör, } k = 1, \dots, n\text{)}
\end{aligned}`,
      },
      {
        type: 'heading',
        text: '10 saniyelik geometrik mikro örnek',
      },
      {
        type: 'paragraph',
        text: String.raw`$\mathbb{R}^2$’de $\mathbf{v}_1 = (2, 0)$ ve $\mathbf{v}_2 = (1, 3)$ alalım. $\mathbf{w}_1 = (2, 0)$ ve $\|\mathbf{w}_1\|^2 = 4$. $\mathbf{v}_2$’nin $\mathbf{w}_1$ üzerine gölgesi $\frac{\langle (1,3), (2,0)\rangle}{4}(2, 0) = \frac{2}{4}(2, 0) = (1, 0)$ olur. Gölgeyi çıkardığımızda $\mathbf{w}_2 = (1, 3) - (1, 0) = (0, 3)$ kalır; gerçekten $\langle (2,0), (0,3)\rangle = 0$! Son olarak normalleştirirsek $\mathbf{u}_1 = (1, 0)$ ve $\mathbf{u}_2 = (0, 1)$ standart tabanını geri alırız.`,
      },
      {
        type: 'callout',
        kind: 'property',
        title: 'Hata Önleme Kontrol Listesi',
        body: [
          String.raw`1. **Önceki $\mathbf{v}_j$’yi değil, $\mathbf{w}_j$’yi kullan!** $\mathbf{w}_3$ hesaplarken $\mathbf{v}_1, \mathbf{v}_2$ üzerine değil, zaten dikleştirdiğin $\mathbf{w}_1, \mathbf{w}_2$ üzerine izdüşüm çıkarılır.`,
          String.raw`2. **Normalize etmeden önce diklik testi yap:** $\langle \mathbf{w}_i, \mathbf{w}_j \rangle = 0$ mı? Küçük bir işaret hatası varsa hemen yakalarsın.`,
          String.raw`3. **Kesirlerden kurtulma hilesi:** $\mathbf{w}_k$ vektörünü pozitif bir skalerle çarpmak yönünü ve dikliğini bozmaz (ör. $(\frac{1}{2}, -\frac{1}{2}, 1)$ yerine $(1, -1, 2)$ ile normalize etmeye devam edebilirsin; sonuç aynı $\mathbf{u}_k$ çıkar).`,
        ],
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Kaynak PDF Notu (s. 132)',
        body: [
          'Kaynak PDF 132. sayfada $\\mathbb{R}^4$ üzerindeki Gram-Schmidt örneğinin ortogonal vektörlerini ($\\mathbf{u}_1, \\dots, \\mathbf{u}_4$), normlarını ve normalize edilmiş $\\mathbf{w}_1, \\dots, \\mathbf{w}_4$ vektörlerini tamamlar; ancak bölüm özeti ve bölüm sonu alıştırma soruları içermez. Bu rehberde bölüm sonu pratik soruları ve genel tekrar testi soruları bağımsız olarak eklenmiştir.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch5-t4-ex-01',
        title: 'ℝ³’te Gram-Schmidt ile Ortonormal Baz Oluşturma',
        problem: String.raw`$\mathbf{v}_1 = (1, 1, 0)$ ve $\mathbf{v}_2 = (1, 0, 1)$ vektörlerinin gerdiği alt uzay için Gram-Schmidt yöntemiyle bir ortonormal baz bulunuz.`,
        steps: [
          String.raw`İlk vektörü olduğu gibi alırız: $\mathbf{w}_1 = \mathbf{v}_1 = (1, 1, 0)$. Payda için norm karesini hesaplarız: $\|\mathbf{w}_1\|^2 = 1^2 + 1^2 + 0^2 = 2$.`,
          String.raw`$\mathbf{v}_2$’nin $\mathbf{w}_1$ üzerindeki izdüşümü için iç çarpımı buluruz: $\langle \mathbf{v}_2, \mathbf{w}_1 \rangle = 1(1) + 0(1) + 1(0) = 1$.`,
          String.raw`İzdüşüm formülü $\mathbf{w}_2 = \mathbf{v}_2 - \frac{\langle \mathbf{v}_2, \mathbf{w}_1 \rangle}{\|\mathbf{w}_1\|^2}\mathbf{w}_1$ gereği gölgeyi çıkarırız: $\mathbf{w}_2 = (1, 0, 1) - \frac{1}{2}(1, 1, 0) = \left(\frac{1}{2}, -\frac{1}{2}, 1\right)$.`,
          String.raw`Normalize etmeden önce dikliği kontrol ederiz: $\langle \mathbf{w}_1, \mathbf{w}_2 \rangle = 1\left(\frac{1}{2}\right) + 1\left(-\frac{1}{2}\right) + 0(1) = \frac{1}{2} - \frac{1}{2} + 0 = 0$.`,
          String.raw`$\mathbf{w}_1$’i normuna bölerek normalleştiririz: $\|\mathbf{w}_1\| = \sqrt{2} \implies \mathbf{u}_1 = \frac{\mathbf{w}_1}{\|\mathbf{w}_1\|} = \frac{1}{\sqrt{2}}(1, 1, 0)$.`,
          String.raw`$\mathbf{w}_2$’yi normuna bölerek normalleştiririz: $\|\mathbf{w}_2\| = \sqrt{\left(\frac{1}{2}\right)^2 + \left(-\frac{1}{2}\right)^2 + 1^2} = \sqrt{\frac{1}{4} + \frac{1}{4} + 1} = \sqrt{\frac{3}{2}} \implies \mathbf{u}_2 = \sqrt{\frac{2}{3}}\left(\frac{1}{2}, -\frac{1}{2}, 1\right) = \frac{1}{\sqrt{6}}(1, -1, 2)$.`,
        ],
        finalAnswer: String.raw`$\mathbf{u}_1 = \frac{1}{\sqrt{2}}(1, 1, 0)$, $\mathbf{u}_2 = \frac{1}{\sqrt{6}}(1, -1, 2)$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch5-t4-try-01',
        difficulty: 'Orta',
        prompt: String.raw`$\mathbf{v}_1 = (3, 4)$ ve $\mathbf{v}_2 = (1, 0)$ vektörlerine Gram-Schmidt yöntemini uygulayarak $\mathbb{R}^2$ için bir ortonormal baz bulunuz.`,
        steps: [
          String.raw`İlk vektörü koruruz: $\mathbf{w}_1 = \mathbf{v}_1 = (3, 4)$. Norm karesi: $\|\mathbf{w}_1\|^2 = 3^2 + 4^2 = 9 + 16 = 25$.`,
          String.raw`İç çarpımı hesaplarız: $\langle \mathbf{v}_2, \mathbf{w}_1 \rangle = 1(3) + 0(4) = 3$.`,
          String.raw`İzdüşümü çıkarıp 2. ortogonal vektörü buluruz: $\mathbf{w}_2 = \mathbf{v}_2 - \frac{\langle \mathbf{v}_2, \mathbf{w}_1 \rangle}{\|\mathbf{w}_1\|^2}\mathbf{w}_1 = (1, 0) - \frac{3}{25}(3, 4) = \left(1 - \frac{9}{25},\; -\frac{12}{25}\right) = \left(\frac{16}{25}, -\frac{12}{25}\right) = \frac{4}{25}(4, -3)$.`,
          String.raw`Diklik kontrolü: $\langle (3, 4), (4, -3) \rangle = 12 - 12 = 0$ (tam dik).`,
          String.raw`Normalleştirme: $\|\mathbf{w}_1\| = \sqrt{25} = 5 \implies \mathbf{u}_1 = \left(\frac{3}{5}, \frac{4}{5}\right)$. $\mathbf{w}_2$ ile aynı yönlü $(4, -3)$ vektörünün normu $\sqrt{16 + 9} = 5$ olduğundan $\mathbf{u}_2 = \left(\frac{4}{5}, -\frac{3}{5}\right)$ elde edilir.`,
        ],
        answer: String.raw`$\mathbf{u}_1 = \left(\frac{3}{5}, \frac{4}{5}\right)$, $\mathbf{u}_2 = \left(\frac{4}{5}, -\frac{3}{5}\right)$.`,
      },
    ],
  },
];
