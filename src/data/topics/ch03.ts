import type { TopicContent } from '../../types/curriculum';

export const CH03_TOPICS: TopicContent[] = [
  {
    id: 'ch3-t1',
    chapterId: 'ch3',
    number: '3.1',
    title: 'Determinant Hesabı: Sarrus, Minör ve Kofaktör',
    shortSummary: '1×1, 2×2, 3×3 determinantlar, Sarrus kuralı ve n×n için satır/sütun açılımı.',
    pdfPages: 'PDF s. 75–83',
    blocks: [
      {
        type: 'heading',
        text: 'Sezgi: Determinant Gerçekte Neyi Ölçer?',
      },
      {
        type: 'paragraph',
        text: '**Determinant**, yalnızca **kare matrislere** atanan ve matrisin tamamını tek bir reel sayıya özetleyen fonksiyondur; $\\det(A)$, $|A|$ veya $D(A)$ ile gösterilir. İki temel soruya anında cevap verir: (1) Matris terslenebilir mi? ($\\det(A) \\ne 0$ ise evet, $= 0$ ise hayır.) (2) Geometrik olarak matrisin tanımladığı dönüşüm alanı (2B) veya hacmi (3B) kaç katına çıkarıyor? Negatif determinant yönelimin ters döndüğünü (ayna yansıması gibi), sıfır determinant ise şeklin bir doğruya veya noktaya çöktüğünü söyler.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: '1×1 ve 2×2 Determinantlar',
        body: [
          'En küçük kare matrislerde kural doğrudan “esas köşegen çarpımı eksi yan köşegen çarpımı”dır:',
          String.raw`Örneğin $\begin{vmatrix} 4 & 1 \\ 2 & 3 \end{vmatrix} = 4 \cdot 3 - 1 \cdot 2 = 12 - 2 = 10$. Yani bu matris birim kareyi alanı $10$ olan bir paralelkenara dönüştürür.`,
        ],
        latex: String.raw`\begin{aligned}
1 \times 1 \text{ matris:} &\quad \det([a_{11}]) = a_{11} \\
2 \times 2 \text{ matris:} &\quad \begin{vmatrix} a_{11} & a_{12} \\ a_{21} & a_{22} \end{vmatrix} = a_{11}a_{22} - a_{12}a_{21}
\end{aligned}`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: '3×3 Determinant için Sarrus Kuralı',
        body: [
          'İlk iki satırı alta (veya ilk iki sütunu sağa) kopyalayın; sağa-aşağı giden üçlü köşegen çarpımlarını toplayıp sola-aşağı giden üçlü köşegen çarpımlarının toplamından çıkarın.',
          '**Çok önemli uyarı:** Sarrus kuralı **yalnızca $3 \\times 3$ matrislerde** çalışır! $4 \\times 4$ veya daha büyük matrislerde asla kullanılmaz — çapraz çizgiler tüm permütasyonları kapsamaz ve yanlış sonuç verir.',
        ],
        latex: String.raw`\begin{vmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{vmatrix} = (a_{11}a_{22}a_{33} + a_{12}a_{23}a_{31} + a_{13}a_{21}a_{32}) - (a_{13}a_{22}a_{31} + a_{11}a_{23}a_{32} + a_{12}a_{21}a_{33})`,
      },
      {
        type: 'heading',
        text: 'Her Boyut İçin Genel Araç: Minör, Kofaktör ve Satranç Tahtası İşaretleri',
      },
      {
        type: 'paragraph',
        text: String.raw`Bir $n \times n$ matrisin $a_{ij}$ elemanını seçip bulunduğu **$i$. satır ile $j$. sütunun üzerini çizdiğinizi** düşünün. Geriye $(n-1) \times (n-1)$ boyutunda daha küçük bir matris kalır; bu küçük matrisin determinantına $a_{ij}$’nin **minörü ($M_{ij}$)** denir. Minöre konumuna bağlı $(-1)^{i+j}$ işaretini (satranç tahtası kuralı: $i+j$ çiftse $+$, tekse $-$) taktığınızda **kofaktör ($A_{ij}$ veya $C_{ij}$)** elde edersiniz.`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\text{Kofaktör } (M_{ij}\text{: minör):} &\quad A_{ij} = (-1)^{i+j} M_{ij} \\
\text{Satranç tahtası işareti:} &\quad \begin{bmatrix} + & - & + & \cdots \\ - & + & - & \cdots \\ + & - & + & \cdots \\ \vdots & \vdots & \vdots & \ddots \end{bmatrix}
\end{aligned}`,
        caption: String.raw`Hızlı örnek: $D = \begin{bmatrix} 2 & 0 & 1 \\ -1 & 3 & 4 \\ 5 & 1 & -2 \end{bmatrix}$ matrisinin 2. sütununda bir sıfır var. Bu sütuna göre açarken $d_{12}=0$ terimi düşer; $d_{22}=3$ için $A_{22} = (+1)\begin{vmatrix} 2 & 1 \\ 5 & -2 \end{vmatrix} = -9$ ve $d_{32}=1$ için $A_{32} = (-1)\begin{vmatrix} 2 & 1 \\ -1 & 4 \end{vmatrix} = -9$ bulunur. Sonuç: $\det(D) = 0 + 3(-9) + 1(-9) = -36$.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Laplace (Kofaktör) Açılımı — Her Boyut İçin',
        body: [
          '$n \\times n$ bir $A$ matrisinin determinantı **istediğiniz herhangi bir** sabit $i$. satır veya sabit $j$. sütun boyunca açılabilir; hepsi aynı sayıyı verir. Bu yüzden akıllı seçim her zaman **en çok sıfır içeren satır veya sütuna** gitmektir — her sıfır bütün bir minör hesabını yok eder!',
        ],
        latex: String.raw`\begin{aligned}
\text{Sabit } i\text{. satıra göre açılım (}j\text{ değişir):} &\quad \det(A) = \sum_{j=1}^{n} a_{ij} A_{ij} \\
\text{Sabit } j\text{. sütuna göre açılım (}i\text{ değişir):} &\quad \det(A) = \sum_{i=1}^{n} a_{ij} A_{ij}
\end{aligned}`,
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Matrisin **kare** olduğundan emin olun; dikdörtgen matrisin determinantı tanımsızdır.',
          'Boyuta göre yöntem seçin: $2\\times 2$ doğrudan çarp-çıkar, $3\\times 3$ Sarrus veya kofaktör, $4\\times 4$ ve üzeri kofaktör açılımı (ya da 3.2’deki satır indirgeme).',
          'Kofaktör açılımı yapmadan önce matrisi tarayıp **en çok sıfır içeren** satır veya sütunu işaretleyin.',
          'Satranç tahtası işaretini $(-1)^{i+j}$ her terime **dikkatle** uygulayın; özellikle 1. satır 2. sütun ($-$) ve 2. satır 3. sütun ($-$) en sık unutulan eksi işaretleridir.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch3-t1-ex-01',
        title: 'Sarrus Kuralı ile 3×3 Determinant',
        problem: String.raw`$$A = \begin{bmatrix} 2 & -1 & 3 \\ 1 & 0 & 4 \\ -2 & 5 & 1 \end{bmatrix}$$ matrisinin determinantını Sarrus kuralıyla hesaplayınız.`,
        steps: [
          'Sarrus kuralı: ilk iki satırı alta (veya ilk iki sütunu sağa) kopyaladığımızı düşünerek sağa-aşağı giden 3 üçlünün toplamından sola-aşağı giden 3 üçlünün toplamını çıkarırız.',
          'Pozitif (sağa-aşağı) üçlüler: $2(0)(1) = 0$, $(-1)(4)(-2) = 8$, $3(1)(5) = 15$. Toplam $= 0 + 8 + 15 = 23$.',
          'Negatif (sola-aşağı) üçlüler: $3(0)(-2) = 0$, $2(4)(5) = 40$, $(-1)(1)(1) = -1$. Toplam $= 0 + 40 + (-1) = 39$.',
          'Sonuç: $\\det(A) = 23 - 39 = -16$.',
        ],
        finalAnswer: '$\\det(A) = -16$.',
      },
      {
        id: 'ch3-t1-ex-02',
        title: 'En Çok Sıfırlı Sütun Boyunca Kofaktör Açılımı',
        problem: String.raw`$$B = \begin{bmatrix} 3 & 0 & -1 & 2 \\ 1 & 4 & 0 & 0 \\ -2 & 0 & 3 & 1 \\ 5 & 0 & 2 & -1 \end{bmatrix}$$ determinantını bulunuz.`,
        steps: [
          'Laplace açılımı stratejisi: en çok sıfır içeren satır/sütunu seçeriz. 2. sütunda üç sıfır ($b_{12}=b_{32}=b_{42}=0$) ve tek bir sıfırdan farklı eleman ($b_{22}=4$) vardır.',
          'Açılım formülü $\\det(B) = b_{22} A_{22} = b_{22}(-1)^{2+2} M_{22}$. İşaret çarpanı $(-1)^{2+2} = (-1)^4 = +1$ olduğundan $\\det(B) = 4 \\cdot (+1) \\cdot M_{22} = 4M_{22}$.',
          String.raw`2. satır ve 2. sütunu silerek minörü yazarız: $M_{22} = \begin{vmatrix} 3 & -1 & 2 \\ -2 & 3 & 1 \\ 5 & 2 & -1 \end{vmatrix}$.`,
          'Sarrus pozitif üçlüleri: $3(3)(-1) = -9$, $(-1)(1)(5) = -5$, $2(-2)(2) = -8$. Toplam $= -9 + (-5) + (-8) = -22$.',
          'Sarrus negatif üçlüleri: $2(3)(5) = 30$, $3(1)(2) = 6$, $(-1)(-2)(-1) = -2$. Toplam $= 30 + 6 + (-2) = 34$.',
          'Minör ve son çarpım: $M_{22} = -22 - 34 = -56$, buradan $\\det(B) = 4 \\cdot (-56) = -224$.',
        ],
        finalAnswer: '$\\det(B) = -224$.',
      },
    ],
    tryIt: [
      {
        id: 'ch3-t1-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$$C = \begin{bmatrix} 1 & 3 & -2 \\ 2 & 0 & 4 \\ -1 & 2 & 1 \end{bmatrix}$$ matrisinde $c_{23}$ elemanının minörünü ($M_{23}$) ve kofaktörünü ($A_{23}$) bulunuz.`,
        steps: [
          'Minör tanımı: $c_{23}$ elemanının bulunduğu 2. satır ve 3. sütunu silerek kalan $2 \\times 2$ alt matrisin determinantını alırız.',
          String.raw`$2 \times 2$ kuralı ($ad - bc$): $M_{23} = \begin{vmatrix} 1 & 3 \\ -1 & 2 \end{vmatrix} = (1)(2) - (3)(-1) = 2 - (-3) = 2 + 3 = 5$.`,
          'Kofaktör formülü $A_{ij} = (-1)^{i+j} M_{ij}$. Burada $i + j = 2 + 3 = 5$ (tek) olduğundan işaret çarpanı $(-1)^5 = -1$.',
          'Çarpımı yaparız: $A_{23} = (-1) \\cdot 5 = -5$.',
        ],
        answer: '$M_{23} = 5$, $A_{23} = -5$.',
      },
    ],
  },
  {
    id: 'ch3-t2',
    chapterId: 'ch3',
    number: '3.2',
    title: 'Determinantın Özellikleri',
    shortSummary: 'Transpoz, satır/sütun işlemleri, üçgen matrisler ve det(AB) = det(A)det(B).',
    pdfPages: 'PDF s. 83–87',
    blocks: [
      {
        type: 'heading',
        text: 'Satır İşlemleri Determinantı Nasıl Etkiler?',
      },
      {
        type: 'paragraph',
        text: 'Sadece kofaktör açılımıyla $5 \\times 5$ bir matrisin determinantını açmak $5! = 120$ terim üretir — sınavda saatler sürer. Satır işlemleriyle matrisi üst üçgen forma indirgemek ise aynı hesabı birkaç adımda bitirir. Üstelik **$\\det(A^T) = \\det(A)$** olduğu için satırlar için öğrendiğiniz her kural **sütunlar için de birebir geçerlidir**.',
      },
      {
        type: 'table',
        headers: ['Elementer Satır İşlemi', 'Determinanta Etkisi', 'Yeni Determinant'],
        rows: [
          ['İki satırı yer değiştir ($R_i \\leftrightarrow R_j$)', 'İşaret ters döner', '$-\\det(A)$'],
          ['Bir satırı $k$ ile çarp ($kR_i \\to R_i$)', '$k$ çarpanı kazanır', '$k\\det(A)$'],
          ['Bir satırın katını diğerine ekle ($kR_i + R_j \\to R_j$)', '**Değişmez!**', '$\\det(A)$'],
        ],
        caption: 'En büyük dostunuz 3. işlemdir: determinantı bozmadan köşegen altını sıfırlamanızı sağlar.',
      },
      {
        type: 'callout',
        kind: 'property',
        title: 'Determinantın 9 Temel Özelliği',
        body: [
          '$A$ ve $B$, $n \\times n$ kare matrisler ve $k \\in \\mathbb{R}$ olmak üzere, özellikleri üç aile hâlinde aklınızda tutabilirsiniz — **simetri ve sıfır kuralları (1–3, 6–7)**, **ölçekleme (4–5)** ve **satır ekleme ile çarpım (8–9)**:',
        ],
        latex: String.raw`\begin{aligned}
1.\ & \det(A^T) = \det(A) \\
2.\ & \text{İki farklı satır (veya sütun) yer değiştirirse determinant işaret değiştirir } (-\det A). \\
3.\ & \text{İki satır (veya sütun) aynıysa } \det(A) = 0. \\
4.\ & \text{Tek bir satır (veya sütun) } k \text{ ile çarpılırsa determinant } k\det(A) \text{ olur.} \\
5.\ & \det(kA) = k^n \det(A) \quad \text{(tüm matris } k \text{ ile çarpıldığında!)} \\
6.\ & \text{İki satır (veya sütun) birbiriyle orantılıysa } \det(A) = 0. \\
7.\ & \text{Bir satırın (veya sütunun) tamamı sıfırsa } \det(A) = 0. \\
8.\ & \text{Bir satırın } k \text{ katını başka satıra eklemek determinantı değiştirmez.} \\
9.\ & \det(AB) = \det(A)\det(B) \quad \text{ve } \det(A^{-1}) = \frac{1}{\det(A)} \text{ (regüler ise)}.
\end{aligned}`,
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'İki Klasik Sınav Tuzağı: kA ve A + B',
        body: [
          String.raw`**Tuzak 1:** Tüm matrisi $k$ ile çarptığınızda $n$ satırın **her biri** $k$ ile çarpıldığı için dışarı $k$ değil **$k^n$** çıkar! Hızlı kontrol ($n = 2$, $k = 3$): $A = \begin{bmatrix} 1 & 2 \\ 0 & 4 \end{bmatrix}$ için $\det(A) = 4$, ama $3A = \begin{bmatrix} 3 & 6 \\ 0 & 12 \end{bmatrix}$ olduğundan $\det(3A) = 36 = 3^2 \cdot 4$ olur ($3 \cdot 4 = 12$ değil!).`,
          '**Tuzak 2:** Determinant toplama üzerine **dağılmaz** — yani genelde **$\\det(A + B) \\ne \\det(A) + \\det(B)$**! Örnek: $\\det(I_2 + I_2) = \\det(2I_2) = 4$, oysa $\\det(I_2) + \\det(I_2) = 1 + 1 = 2$.',
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Üçgen Matrislerin Determinantı',
        body: [
          'Bir üst üçgen, alt üçgen veya köşegen matriste kofaktör açılımını sürekli köşegen elemanından yaparsanız tüm diğer terimler sıfır olur; geriye yalnızca **esas köşegen elemanlarının çarpımı** kalır. Bu yüzden $4 \\times 4$ ve daha büyük matrislerde en hızlı yol üst üçgene indirgemektir.',
        ],
        latex: String.raw`\det(U) = u_{11} u_{22} \cdots u_{nn}`,
      },
      {
        type: 'callout',
        kind: 'correction',
        title: 'Kaynak PDF İşlem Hatası Düzeltmesi (s. 83)',
        body: [
          'Kaynak notun 83. sayfasındaki alt üçgen $4 \\times 4$ matris örneğinde köşegen elemanları $2, 2, 4, 5$ olup çarpım sonucu yanlışlıkla $160$ basılmıştır. Doğru sonuç:',
        ],
        latex: String.raw`2 \cdot 2 \cdot 4 \cdot 5 = 80`,
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Önce hızlı sıfır taraması yapın: tamamı sıfır bir satır/sütun veya birbirinin katı olan iki satır/sütun varsa cevabı doğrudan $0$ yazın.',
          'Köşegenin altını $kR_i + R_j \\to R_j$ hamleleriyle sıfırlayın (determinant bozulmaz).',
          'Her satır değişiminde ($R_i \\leftrightarrow R_j$) dışarı bir **$(-1)$** koymayı, bir satırdan ortak çarpan $k$ çektiğinizde dışarı **$k$** yazmayı not edin.',
          'Üst üçgen forma ulaşınca köşegen elemanlarını çarpıp biriktirdiğiniz işaretle/çarpanla birleştirin.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch3-t2-ex-01',
        title: 'Özelliklerle Determinant Hesabı',
        problem: String.raw`$A$ ve $B$, $3 \times 3$ boyutlu kare matrisler olup $\det(A) = 4$ ve $\det(B) = -3$ ise $\det(2 A^T B^{-1})$ değerini bulunuz.`,
        steps: [
          'Özellik 5 ($\\det(kM) = k^n \\det(M)$): $A^T B^{-1}$ matrisi $3 \\times 3$ boyutlu ($n = 3$) ve $k = 2$ olduğu için dışarı $2$ değil $2^3 = 8$ çıkar: $\\det(2 A^T B^{-1}) = 2^3 \\det(A^T B^{-1}) = 8 \\det(A^T B^{-1})$.',
          'Özellik 9 ($\\det(XY) = \\det(X)\\det(Y)$): $8 \\det(A^T B^{-1}) = 8 \\cdot \\det(A^T) \\cdot \\det(B^{-1})$.',
          'Özellik 1 ($\\det(A^T) = \\det(A)$) ve ters matris kuralı ($\\det(B^{-1}) = \\frac{1}{\\det(B)}$, $\\det(B) = -3 \\ne 0$ olduğundan geçerli): $8 \\cdot \\det(A) \\cdot \\frac{1}{\\det(B)}$.',
          'Verilenleri yerine koyarız: $8 \\cdot 4 \\cdot \\left(\\frac{1}{-3}\\right) = 32 \\cdot \\left(-\\frac{1}{3}\\right) = -\\frac{32}{3}$.',
        ],
        finalAnswer: String.raw`$-\frac{32}{3}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch3-t2-try-01',
        difficulty: 'Orta',
        prompt: String.raw`Satır işlemleriyle üçgen forma getirerek $$M = \begin{bmatrix} 0 & 2 & 1 \\ 1 & -1 & 3 \\ 2 & 0 & 1 \end{bmatrix}$$ matrisinin determinantını hesaplayınız.`,
        hint: 'Önce $R_1 \\leftrightarrow R_2$ yapıp dışarı bir $(-1)$ işareti çıkarmayı unutmayınız.',
        steps: [
          String.raw`Sol üst köşedeki $0$ yerine $1$ almak için $R_1 \leftrightarrow R_2$ yaparız. Kural: iki satır yer değiştirince determinant işaret değiştirir ($-\det$): $\det(M) = -\begin{vmatrix} 1 & -1 & 3 \\ 0 & 2 & 1 \\ 2 & 0 & 1 \end{vmatrix}$.`,
          String.raw`3. satır 1. sütundaki $2$’yi sıfırlamak için $-2R_1 + R_3 \to R_3$ uygularız (determinant değişmez). Yeni $R_3$: $-2(1)+2 = 0$, $-2(-1)+0 = 2$, $-2(3)+1 = -6+1 = -5$. Sonuç: $-\begin{vmatrix} 1 & -1 & 3 \\ 0 & 2 & 1 \\ 0 & 2 & -5 \end{vmatrix}$.`,
          String.raw`3. satır 2. sütundaki $2$’yi sıfırlamak için $-R_2 + R_3 \to R_3$ uygularız (determinant değişmez). Yeni $R_3$: $-0+0 = 0$, $-2+2 = 0$, $-1+(-5) = -6$. Üst üçgen form: $-\begin{vmatrix} 1 & -1 & 3 \\ 0 & 2 & 1 \\ 0 & 0 & -6 \end{vmatrix}$.`,
          'Üst üçgen matris kuralı (köşegen elemanlarının çarpımı) ve baştaki eksi işaretiyle: $\\det(M) = -(1 \\cdot 2 \\cdot (-6)) = -(-12) = 12$.',
        ],
        answer: '$\\det(M) = 12$.',
      },
    ],
  },
  {
    id: 'ch3-t3',
    chapterId: 'ch3',
    number: '3.3',
    title: 'Ek (Adjoint) Matris ve Ters Matris',
    shortSummary: 'Kofaktör matrisinin transpozu ile adj(A) hesabı ve ters matris formülü.',
    pdfPages: 'PDF s. 87–89',
    blocks: [
      {
        type: 'heading',
        text: 'Ek Matris Neden Çalışır?',
      },
      {
        type: 'paragraph',
        text: '$A \\cdot \\operatorname{adj}(A)$ çarpımına yakından bakarsanız kofaktör açılımının zekice bir yeniden kullanımı olduğunu görürsünüz. $\\operatorname{adj}(A)$’nın $i$. sütununda $A$’nın $i$. satırının kofaktörleri durur. Dolayısıyla çarpımın köşegen elemanı ($i$. satır $\\cdot$ $i$. sütun) tam olarak $\\det(A)$’nın Laplace açılımıdır! Köşegen dışı elemanlar ($i$. satır $\\cdot$ $j$. sütun, $i \\ne j$) ise $i$. satırın $j$. satır yerine kopyalandığı bir matrisin determinantına eşittir; iki satırı aynı olduğundan bu çarpımların hepsi **$0$** çıkar.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Ek (Adjoint) Matris',
        body: [
          '$A$, $n \\times n$ bir kare matris ve $A_{ij}$ elemanların kofaktörleri olsun. Kofaktör matrisinin **transpozuna (devriğine)** $A$’nın **ek (adjoint) matrisi** denir:',
        ],
        latex: String.raw`\operatorname{adj}(A) = [A_{ij}]^T = \begin{bmatrix} A_{11} & A_{21} & \cdots & A_{n1} \\ A_{12} & A_{22} & \cdots & A_{n2} \\ \vdots & \vdots & \ddots & \vdots \\ A_{1n} & A_{2n} & \cdots & A_{nn} \end{bmatrix}`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Ek Matris ve Ters Matris Formülü',
        body: [
          'Her $n \\times n$ kare $A$ matrisi için $A \\cdot \\operatorname{adj}(A) = \\operatorname{adj}(A) \\cdot A = \\det(A) I_n$. Bu nedenle $\\det(A) \\ne 0$ ise $A$ terslenebilirdir ve:',
        ],
        latex: String.raw`A^{-1} = \frac{1}{\det(A)} \operatorname{adj}(A)`,
      },
      {
        type: 'paragraph',
        text: String.raw`**$2 \times 2$’de hızlı doğrulama:** $A = \begin{bmatrix} 3 & 5 \\ 1 & 2 \end{bmatrix}$ matrisi için $\det(A) = 6 - 5 = 1$. Kofaktörler $A_{11}=2, A_{12}=-1, A_{21}=-5, A_{22}=3$ olup transpozu $\operatorname{adj}(A) = \begin{bmatrix} 2 & -5 \\ -1 & 3 \end{bmatrix}$ verir — yani bildiğimiz “$a$ ile $d$’yi yer değiştir, $b$ ve $c$’yi eksiyle çarp” kısayolunun ta kendisi! Çarpım kontrolü: $\begin{bmatrix} 3 & 5 \\ 1 & 2 \end{bmatrix}\begin{bmatrix} 2 & -5 \\ -1 & 3 \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$.`,
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'En Sık Yapılan Hata: Transpozu Unutmak',
        body: [
          'Öğrencilerin sınavlarda en çok kaçırdığı adım kofaktör matrisini yazıp **transpozunu almayı unutmaktır**. Unutmayın: $\\operatorname{adj}(A) = [A_{ij}]^T$ — yani 1. satırın kofaktörleri $\\operatorname{adj}(A)$’nın **1. sütununu** oluşturur.',
        ],
      },
      {
        type: 'heading',
        text: '4 Adımda Ters Matris Tarifi (ve Ne Zaman Gauss-Jordan Seçilir?)',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          '**Determinantı hesapla:** $\\det(A) = 0$ çıkarsa hemen dur; matrisin tersi yoktur!',
          '**Kofaktör matrisini doldur:** Her $a_{ij}$ için satranç tahtası işaretini $(-1)^{i+j}$ unutmadan $A_{ij} = (-1)^{i+j} M_{ij}$ değerini yaz.',
          '**Transpozunu al:** Satırları sütun yaparak $\\operatorname{adj}(A) = [A_{ij}]^T$ ek matrisini oluştur.',
          '**Determinanta böl:** $A^{-1} = \\frac{1}{\\det(A)} \\operatorname{adj}(A)$ yaz ve vaktin varsa $A \\cdot A^{-1} = I_n$ çarpımını tek bir satır-sütun üzerinde kontrol et.',
          '**Yöntem seçimi:** $2\\times 2$ matrislerde, sembolik/parametreli $3\\times 3$ sorularında ve teorik ispatlarda ek matris çok kullanışlıdır; bol sayılı büyük ($4\\times 4+$) matrislerde ise Gauss-Jordan ($[A \\mid I] \\to [I \\mid A^{-1}]$) çok daha hızlı ve az hataya açıktır.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch3-t3-ex-01',
        title: 'Ek Matris Yöntemiyle 3×3 Ters Matris',
        problem: String.raw`$$A = \begin{bmatrix} 1 & 2 & 0 \\ 0 & 1 & 3 \\ 2 & 0 & 1 \end{bmatrix}$$ matrisinin $\operatorname{adj}(A)$ ek matrisini ve $A^{-1}$ tersini bulunuz.`,
        steps: [
          String.raw`Terslenebilirlik kontrolü — 1. satıra göre Laplace açılımı ($a_{13}=0$ olduğu için son terim düşer): $\det(A) = 1(+1)\begin{vmatrix} 1 & 3 \\ 0 & 1 \end{vmatrix} + 2(-1)\begin{vmatrix} 0 & 3 \\ 2 & 1 \end{vmatrix} + 0 = 1(1 - 0) - 2(0 - 6) = 1 + 12 = 13 \ne 0$.`,
          String.raw`Kofaktör kuralı $A_{ij} = (-1)^{i+j} M_{ij}$ ile 1. satır kofaktörleri: $A_{11} = (+1)\begin{vmatrix} 1 & 3 \\ 0 & 1 \end{vmatrix} = 1$, $A_{12} = (-1)\begin{vmatrix} 0 & 3 \\ 2 & 1 \end{vmatrix} = -(0 - 6) = 6$, $A_{13} = (+1)\begin{vmatrix} 0 & 1 \\ 2 & 0 \end{vmatrix} = 0 - 2 = -2$.`,
          String.raw`2. satır kofaktörleri: $A_{21} = (-1)\begin{vmatrix} 2 & 0 \\ 0 & 1 \end{vmatrix} = -(2 - 0) = -2$, $A_{22} = (+1)\begin{vmatrix} 1 & 0 \\ 2 & 1 \end{vmatrix} = 1 - 0 = 1$, $A_{23} = (-1)\begin{vmatrix} 1 & 2 \\ 2 & 0 \end{vmatrix} = -(0 - 4) = 4$.`,
          String.raw`3. satır kofaktörleri: $A_{31} = (+1)\begin{vmatrix} 2 & 0 \\ 1 & 3 \end{vmatrix} = 6 - 0 = 6$, $A_{32} = (-1)\begin{vmatrix} 1 & 0 \\ 0 & 3 \end{vmatrix} = -(3 - 0) = -3$, $A_{33} = (+1)\begin{vmatrix} 1 & 2 \\ 0 & 1 \end{vmatrix} = 1 - 0 = 1$.`,
          String.raw`Kofaktör matrisi $[A_{ij}] = \begin{bmatrix} 1 & 6 & -2 \\ -2 & 1 & 4 \\ 6 & -3 & 1 \end{bmatrix}$ olup **transpozunu** (satırları sütun yaparak) alırız: $\operatorname{adj}(A) = [A_{ij}]^T = \begin{bmatrix} 1 & -2 & 6 \\ 6 & 1 & -3 \\ -2 & 4 & 1 \end{bmatrix}$.`,
          String.raw`Ters matris formülü $A^{-1} = \frac{1}{\det(A)}\operatorname{adj}(A)$ gereği $A^{-1} = \frac{1}{13}\operatorname{adj}(A)$. Hızlı kontrol (1. satır $\cdot$ 1. sütun): $\frac{1(1) + 2(6) + 0(-2)}{13} = \frac{13}{13} = 1$.`,
        ],
        finalAnswer: String.raw`$A^{-1} = \frac{1}{13}\begin{bmatrix} 1 & -2 & 6 \\ 6 & 1 & -3 \\ -2 & 4 & 1 \end{bmatrix}$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch3-t3-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$B$ matrisi $3 \times 3$ boyutlu ve $\det(B) = 5$ ise $\det(\operatorname{adj}(B))$ değerini bulunuz.`,
        hint: '$B \\cdot \\operatorname{adj}(B) = \\det(B) I_3$ eşitliğinin her iki tarafının determinantını alınız.',
        steps: [
          'Temel ek matris özdeşliğini $n = 3$ için yazarız: $B \\cdot \\operatorname{adj}(B) = \\det(B) I_3$.',
          'Her iki tarafın determinantını alırız: $\\det(B \\cdot \\operatorname{adj}(B)) = \\det(\\det(B) I_3)$.',
          'Solda $\\det(XY) = \\det(X)\\det(Y)$, sağda $\\det(kI_n) = k^n \\det(I_n)$ ($n = 3$, $k = \\det(B)$, $\\det(I_3) = 1$) kurallarını uygularız: $\\det(B) \\cdot \\det(\\operatorname{adj}(B)) = (\\det B)^3$.',
          '$\\det(B) = 5 \\ne 0$ olduğundan her iki tarafı $\\det(B)$ ile böleriz: $\\det(\\operatorname{adj}(B)) = (\\det B)^{3-1} = (\\det B)^2 = 5^2 = 25$.',
        ],
        answer: '$25$.',
      },
    ],
  },
  {
    id: 'ch3-t4',
    chapterId: 'ch3',
    number: '3.4',
    title: 'Cramer Metodu',
    shortSummary: 'Determinant oranlarıyla kare lineer sistemlerin doğrudan çözümü.',
    pdfPages: 'PDF s. 89–93',
    blocks: [
      {
        type: 'heading',
        text: 'Tüm Sistemi Çözmeden Tek Bir Bilinmeyeni Çekmek',
      },
      {
        type: 'paragraph',
        text: 'Kare bir lineer sistemde ($n$ denklem, $n$ bilinmeyen) **Cramer metodu** her bilinmeyeni doğrudan iki determinantın oranı olarak verir. Yapacağınız iş son derece mekaniktir: $x_j$ bilinmeyenini mi istiyorsunuz? Katsayılar matrisi $A$’nın **$j$. sütununu silip yerine sağ taraf vektörü $\\mathbf{b}$’yi** yazın; yeni determinantı ($D_j$) asıl determinant $D$’ye bölün.',
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Cramer Kuralı',
        body: [
          '$n$ denklemli ve $n$ bilinmeyenli $A\\mathbf{x} = \\mathbf{b}$ sisteminde $D = \\det(A) \\ne 0$ ise sistemin **tek bir çözümü** vardır. $D_j$, $A$ matrisinin $j$. sütunu yerine $\\mathbf{b}$ sağ taraf vektörünün yazılmasıyla elde edilen determinant olmak üzere:',
        ],
        latex: String.raw`x_j = \frac{D_j}{D} \qquad (j = 1, 2, \dots, n)`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned}
\text{Sistem:} &\quad \begin{cases} 2x + y = 7 \\ x - 3y = -7 \end{cases} \\
\text{Katsayılar determinantı:} &\quad D = \begin{vmatrix} 2 & 1 \\ 1 & -3 \end{vmatrix} = -7 \\
x\text{ için (1. sütuna sağ taraf):} &\quad D_x = \begin{vmatrix} 7 & 1 \\ -7 & -3 \end{vmatrix} = -14 \;\implies\; x = \frac{D_x}{D} = \frac{-14}{-7} = 2 \\
y\text{ için (2. sütuna sağ taraf):} &\quad D_y = \begin{vmatrix} 2 & 7 \\ 1 & -7 \end{vmatrix} = -21 \;\implies\; y = \frac{D_y}{D} = \frac{-21}{-7} = 3
\end{aligned}`,
        caption: 'Doğrulama: $2(2) + 3 = 7$ ve $2 - 3(3) = -7$.',
      },
      {
        type: 'table',
        headers: ['Durum', 'Daha Akıllı Yöntem', 'Neden?'],
        rows: [
          ['Sadece **tek bir bilinmeyen** (ör. $y$) lazım', 'Cramer', 'Diğer bilinmeyenleri hiç hesaplamazsınız'],
          ['Parametreli ($a, k$ içeren) $2\\times 2$ / $3\\times 3$ sistem', 'Cramer', 'Kesirli satır işlemlerinden kaçınırsınız'],
          ['$4\\times 4$ veya daha büyük sistemin tüm çözümü', 'Gauss / Gauss-Jordan', 'Cramer $n+1$ adet büyük determinant ister'],
          ['$D = 0$ veya denklem sayısı $\\ne$ bilinmeyen sayısı', 'Gauss / RREF', 'Cramer kuralı bu durumda kullanılamaz'],
        ],
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Kritik Uyarı: $D = 0$ “Çözüm Yok” Demek Değildir!',
        body: [
          String.raw`$D = 0$ çıktığında Cramer kuralı **hemen durur** — ama bu tek başına “çözüm yok” anlamına gelmez! Sistem ya **tutarsızdır (hiç çözüm yoktur)** ya da **sonsuz çözümlüdür**. Örneğin $x+y=2,\; 2x+2y=4$ sisteminde $D = 0$ ve **sonsuz** çözüm vardır; $x+y=2,\; 2x+2y=5$ sisteminde yine $D = 0$’dır ama **hiç** çözüm yoktur. Ayrım için Gauss elemesine geçin.`,
        ],
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Sistemi $A\\mathbf{x} = \\mathbf{b}$ biçiminde hizalayın (tüm değişkenler solda aynı sırada, sabit sayılar sağda!) ve denklem sayısının bilinmeyen sayısına eşit olduğunu kontrol edin.',
          'Önce **$D = \\det(A)$** değerini hesaplayın. $D = 0$ ise durun ve Gauss yöntemine geçin.',
          'Yalnızca istenen $x_j$ için $j$. sütunu $\\mathbf{b}$ ile değiştirip $D_j$’yi hesaplayın ve $x_j = D_j / D$ oranını yazın.',
          'Tüm bilinmeyenleri bulduysanız sonucu orijinal denklemlerden en az birinde yerine koyarak 5 saniyede doğrulayın.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch3-t4-ex-01',
        title: 'Cramer Kuralıyla 3×3 Sistemden Bilinmeyen Bulma',
        problem: String.raw`$$\begin{cases} x + y - z = 2 \\ 2x - y + z = 1 \\ x + 2y + z = 6 \end{cases}$$ sistemini Cramer yöntemiyle çözünüz.`,
        steps: [
          String.raw`Cramer kuralı ($x_j = \frac{D_j}{D}$, $D \ne 0$) için katsayılar matrisi $A$ ve sağ taraf vektörü $\mathbf{b} = \begin{bmatrix} 2 \\ 1 \\ 6 \end{bmatrix}$ değerlerini ayırırız.`,
          String.raw`$D = \begin{vmatrix} 1 & 1 & -1 \\ 2 & -1 & 1 \\ 1 & 2 & 1 \end{vmatrix}$ (Sarrus): pozitifler $= 1(-1)(1) + 1(1)(1) + (-1)(2)(2) = -1 + 1 - 4 = -4$; negatifler $= (-1)(-1)(1) + 1(1)(2) + 1(2)(1) = 1 + 2 + 2 = 5$. Buradan $D = -4 - 5 = -9 \ne 0$ (tek çözüm var).`,
          String.raw`1. sütunu $\mathbf{b}$ ile değiştirerek $D_x = \begin{vmatrix} 2 & 1 & -1 \\ 1 & -1 & 1 \\ 6 & 2 & 1 \end{vmatrix}$: pozitifler $= -2 + 6 - 2 = 2$; negatifler $= 6 + 4 + 1 = 11$. Böylece $D_x = 2 - 11 = -9 \implies x = \frac{D_x}{D} = \frac{-9}{-9} = 1$.`,
          String.raw`2. sütunu $\mathbf{b}$ ile değiştirerek $D_y = \begin{vmatrix} 1 & 2 & -1 \\ 2 & 1 & 1 \\ 1 & 6 & 1 \end{vmatrix}$: pozitifler $= 1 + 2 - 12 = -9$; negatifler $= -1 + 6 + 4 = 9$. Böylece $D_y = -9 - 9 = -18 \implies y = \frac{D_y}{D} = \frac{-18}{-9} = 2$.`,
          String.raw`3. sütunu $\mathbf{b}$ ile değiştirerek $D_z = \begin{vmatrix} 1 & 1 & 2 \\ 2 & -1 & 1 \\ 1 & 2 & 6 \end{vmatrix}$: pozitifler $= -6 + 1 + 8 = 3$; negatifler $= -2 + 2 + 12 = 12$. Böylece $D_z = 3 - 12 = -9 \implies z = \frac{D_z}{D} = \frac{-9}{-9} = 1$.`,
          'Hızlı doğrulama: $1 + 2 - 1 = 2$, $2(1) - 2 + 1 = 1$ ve $1 + 2(2) + 1 = 6$ (üç denklem de sağlanır).',
        ],
        finalAnswer: '$(x, y, z) = (1, 2, 1)$.',
      },
    ],
    tryIt: [
      {
        id: 'ch3-t4-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$$\begin{cases} 3x + 4y = 10 \\ 2x - y = 3 \end{cases}$$ sisteminde yalnız $y$ değerini Cramer kuralıyla hesaplayınız.`,
        steps: [
          String.raw`Cramer kuralında yalnızca $y$ için $y = \frac{D_y}{D}$ yeterlidir; $D_y$ determinantında $y$ katsayılarını tutan 2. sütun yerine sabitler vektörü $\begin{bmatrix} 10 \\ 3 \end{bmatrix}$ yazılır.`,
          String.raw`Katsayılar determinantı ($ad - bc$): $D = \begin{vmatrix} 3 & 4 \\ 2 & -1 \end{vmatrix} = (3)(-1) - (4)(2) = -3 - 8 = -11 \ne 0$.`,
          String.raw`$D_y$ determinantı: $D_y = \begin{vmatrix} 3 & 10 \\ 2 & 3 \end{vmatrix} = (3)(3) - (10)(2) = 9 - 20 = -11$.`,
          'Oranı hesaplarız: $y = \\frac{D_y}{D} = \\frac{-11}{-11} = 1$.',
        ],
        answer: '$y = 1$.',
      },
    ],
  },
];
