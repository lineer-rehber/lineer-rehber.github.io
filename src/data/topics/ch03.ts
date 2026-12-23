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
        type: 'paragraph',
        text: '**Determinant**, yalnızca **kare matrislere** atanan ve bir reel sayı döndüren fonksiyondur. $\\det(A)$, $|A|$ veya $D(A)$ ile gösterilir. Geometrik olarak bir dönüşümün alanı (2B) veya hacmi (3B) hangi oranda ölçeklediğini verir.',
      },
      {
        type: 'callout',
        kind: 'definition',
        title: '1×1 ve 2×2 Determinantlar',
        body: [
          'En küçük kare matrislerde determinant doğrudan tanımlanır:',
        ],
        latex: String.raw`\det([a_{11}]) = a_{11}, \qquad \begin{vmatrix} a_{11} & a_{12} \\ a_{21} & a_{22} \end{vmatrix} = a_{11}a_{22} - a_{12}a_{21}`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: '3×3 Determinant için Sarrus Kuralı',
        body: [
          'İlk iki satırı alta (veya ilk iki sütunu sağa) ekleyerek esas köşegene paralel üçlü çarpımlar toplamından yan köşegene paralel üçlü çarpımlar toplamı çıkarılır. **Uyarı:** Sarrus kuralı yalnızca $3 \\times 3$ matrisler için geçerlidir!',
        ],
        latex: String.raw`\begin{vmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{vmatrix} = (a_{11}a_{22}a_{33} + a_{12}a_{23}a_{31} + a_{13}a_{21}a_{32}) - (a_{13}a_{22}a_{31} + a_{11}a_{23}a_{32} + a_{12}a_{21}a_{33})`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Minör ve Kofaktör (İşaretli Minör)',
        body: [
          '$A$ kare matrisinde $a_{ij}$ elemanının bulunduğu $i$. satır ve $j$. sütun silindiğinde geriye kalan $(n-1) \\times (n-1)$ matrisin determinantına $a_{ij}$’nin **minörü ($M_{ij}$)** denir.',
          'İşaret faktörü $(-1)^{i+j}$ ile çarpılmasına ise **kofaktörü ($A_{ij}$ veya $C_{ij}$)** denir:',
        ],
        latex: String.raw`A_{ij} = (-1)^{i+j} M_{ij}`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Laplace (Kofaktör) Açılımı — Her Boyut İçin',
        body: [
          '$n \\times n$ mertebeden bir $A$ matrisinin determinantı herhangi bir sabit $i$. satır veya sabit $j$. sütun boyunca açılabilir. Hesabı hızlandırmak için **en çok sıfır içeren satır veya sütun** seçilir.',
        ],
        latex: String.raw`\det(A) = \sum_{j=1}^{n} a_{ij} A_{ij} = \sum_{i=1}^{n} a_{ij} A_{ij}`,
      },
    ],
    workedExamples: [
      {
        id: 'ch3-t1-ex-01',
        title: 'Sarrus Kuralı ile 3×3 Determinant',
        problem: String.raw`$$A = \begin{bmatrix} 2 & -1 & 3 \\ 1 & 0 & 4 \\ -2 & 5 & 1 \end{bmatrix}$$ matrisinin determinantını Sarrus kuralıyla hesaplayınız.`,
        steps: [
          'Pozitif üçlüler: $2(0)(1) + (-1)(4)(-2) + 3(1)(5) = 0 + 8 + 15 = 23$.',
          'Negatif üçlüler: $3(0)(-2) + 2(4)(5) + (-1)(1)(1) = 0 + 40 - 1 = 39$.',
          '$\\det(A) = 23 - 39 = -16$.',
        ],
        finalAnswer: '$\\det(A) = -16$.',
      },
      {
        id: 'ch3-t1-ex-02',
        title: 'En Çok Sıfırlı Sütun Boyunca Kofaktör Açılımı',
        problem: String.raw`$$B = \begin{bmatrix} 3 & 0 & -1 & 2 \\ 1 & 4 & 0 & 0 \\ -2 & 0 & 3 & 1 \\ 5 & 0 & 2 & -1 \end{bmatrix}$$ determinantını bulunuz.`,
        steps: [
          '2. sütunda üç adet sıfır vardır; bu sütuna göre açılım yaparız: $\\det(B) = b_{22} (-1)^{2+2} M_{22} = 4 \\cdot (+1) \\cdot M_{22}$.',
          '$M_{22} = \\begin{vmatrix} 3 & -1 & 2 \\\\ -2 & 3 & 1 \\\\ 5 & 2 & -1 \\end{vmatrix}$.',
          'Sarrus ile: pozitifler $= 3(3)(-1) + (-1)(1)(5) + 2(-2)(2) = -9 - 5 - 8 = -22$.',
          'Negatifler $= 2(3)(5) + 3(1)(2) + (-1)(-2)(-1) = 30 + 6 - 2 = 34$.',
          '$M_{22} = -22 - 34 = -56 \\implies \\det(B) = 4(-56) = -224$.',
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
          '2. satır ve 3. sütunu sileriz: $M_{23} = \\begin{vmatrix} 1 & 3 \\\\ -1 & 2 \\end{vmatrix} = 1(2) - 3(-1) = 5$.',
          'İşaret çarpanı $(-1)^{2+3} = (-1)^5 = -1$ olduğundan $A_{23} = -5$.',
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
        type: 'callout',
        kind: 'property',
        title: 'Determinantın 9 Temel Özelliği + Üçgen Matris Kuralı',
        body: [
          '$A$ ve $B$, $n \\times n$ kare matrisler ve $k \\in \\mathbb{R}$ olmak üzere:',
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
        kind: 'theorem',
        title: 'Üçgen Matrislerin Determinantı',
        body: [
          'Bir üst üçgen, alt üçgen veya köşegen matrisin determinantı **esas köşegen elemanlarının çarpımına** eşittir:',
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
    ],
    workedExamples: [
      {
        id: 'ch3-t2-ex-01',
        title: 'Özelliklerle Determinant Hesabı',
        problem: String.raw`$A$ ve $B$, $3 \times 3$ boyutlu kare matrisler olup $\det(A) = 4$ ve $\det(B) = -3$ ise $\det(2 A^T B^{-1})$ değerini bulunuz.`,
        steps: [
          'Özellik 5 ($n = 3$): $\\det(2 A^T B^{-1}) = 2^3 \\det(A^T B^{-1}) = 8 \\det(A^T B^{-1})$.',
          'Özellik 9 ve 1: $8 \\cdot \\det(A^T) \\cdot \\det(B^{-1}) = 8 \\cdot \\det(A) \\cdot \\frac{1}{\\det(B)}$.',
          'Değerleri yerine koyarız: $8 \\cdot 4 \\cdot \\left(-\\frac{1}{3}\\right) = -\\frac{32}{3}$.',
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
          '$R_1 \\leftrightarrow R_2$ (işaret değişir): $\\det(M) = -\\begin{vmatrix} 1 & -1 & 3 \\\\ 0 & 2 & 1 \\\\ 2 & 0 & 1 \\end{vmatrix}$.',
          '$-2R_1 + R_3 \\to R_3$ (determinant değişmez): $-\\begin{vmatrix} 1 & -1 & 3 \\\\ 0 & 2 & 1 \\\\ 0 & 2 & -5 \\end{vmatrix}$.',
          '$-R_2 + R_3 \\to R_3$: $-\\begin{vmatrix} 1 & -1 & 3 \\\\ 0 & 2 & 1 \\\\ 0 & 0 & -6 \\end{vmatrix} = -(1 \\cdot 2 \\cdot (-6)) = 12$.',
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
        kind: 'tip',
        title: 'En Sık Yapılan Hata: Transpozu Unutmak',
        body: [
          'Öğrencilerin sınavlarda en çok kaçırdığı adım kofaktör matrisini yazıp **transpozunu almayı unutmaktır**. Unutmayın: $\\operatorname{adj}(A) = [A_{ij}]^T$ — yani 1. satırın kofaktörleri $\\operatorname{adj}(A)$’nın **1. sütununu** oluşturur.',
        ],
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
    ],
    workedExamples: [
      {
        id: 'ch3-t3-ex-01',
        title: 'Ek Matris Yöntemiyle 3×3 Ters Matris',
        problem: String.raw`$$A = \begin{bmatrix} 1 & 2 & 0 \\ 0 & 1 & 3 \\ 2 & 0 & 1 \end{bmatrix}$$ matrisinin $\operatorname{adj}(A)$ ek matrisini ve $A^{-1}$ tersini bulunuz.`,
        steps: [
          '$\\det(A)$ (1. satıra göre): $1(1\\cdot 1 - 3\\cdot 0) - 2(0\\cdot 1 - 3\\cdot 2) = 1 + 12 = 13 \\ne 0$.',
          'Kofaktörleri hesaplarız: $A_{11}=1, A_{12}=6, A_{13}=-2$; $A_{21}=-2, A_{22}=1, A_{23}=4$; $A_{31}=6, A_{32}=-3, A_{33}=1$.',
          'Kofaktör matrisinin **transpozunu** alarak ek matrisi yazarız: $\\operatorname{adj}(A) = \\begin{bmatrix} 1 & -2 & 6 \\\\ 6 & 1 & -3 \\\\ -2 & 4 & 1 \\end{bmatrix}$.',
          'Sonuçta $A^{-1} = \\frac{1}{13}\\operatorname{adj}(A)$.',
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
          '$\\det(B) \\cdot \\det(\\operatorname{adj}(B)) = \\det(\\det(B) I_3) = (\\det B)^3$.',
          '$\\det(B) \\ne 0$ olduğundan sadeleştirirsek $\\det(\\operatorname{adj}(B)) = (\\det B)^2 = 5^2 = 25$.',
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
        type: 'callout',
        kind: 'theorem',
        title: 'Cramer Kuralı',
        body: [
          '$n$ denklemli ve $n$ bilinmeyenli $A\\mathbf{x} = \\mathbf{b}$ sisteminde $D = \\det(A) \\ne 0$ ise sistemin **tek bir çözümü** vardır. $D_j$, $A$ matrisinin $j$. sütunu yerine $\\mathbf{b}$ sağ taraf vektörünün yazılmasıyla elde edilen determinant olmak üzere:',
        ],
        latex: String.raw`x_j = \frac{D_j}{D} \qquad (j = 1, 2, \dots, n)`,
      },
      {
        type: 'callout',
        kind: 'tip',
        title: 'Ne Zaman Kullanılır?',
        body: [
          'Cramer metodu özellikle tüm bilinmeyenleri değil yalnızca **tek bir bilinmeyeni** (ör. sadece $y$’yi) bulmak istediğimizde ya da parametrik sistemlerde oldukça hızlıdır. $D = 0$ ise Cramer kuralı **uygulanamaz**; bu durumda sistem ya tutarsızdır ya da sonsuz çözümlüdür.',
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch3-t4-ex-01',
        title: 'Cramer Kuralıyla 3×3 Sistemden Bilinmeyen Bulma',
        problem: String.raw`$$\begin{cases} x + y - z = 2 \\ 2x - y + z = 1 \\ x + 2y + z = 6 \end{cases}$$ sistemini Cramer yöntemiyle çözünüz.`,
        steps: [
          '$D = \\begin{vmatrix} 1 & 1 & -1 \\\\ 2 & -1 & 1 \\\\ 1 & 2 & 1 \\end{vmatrix}$. Sarrus ile: $(-1 + 1 - 4) - (1 + 2 + 2) = -4 - 5 = -9 \\ne 0$.',
          '$D_x = \\begin{vmatrix} 2 & 1 & -1 \\\\ 1 & -1 & 1 \\\\ 6 & 2 & 1 \\end{vmatrix} = (-2 + 6 - 2) - (6 + 4 + 1) = 2 - 11 = -9 \\implies x = \\frac{-9}{-9} = 1$.',
          '$D_y = \\begin{vmatrix} 1 & 2 & -1 \\\\ 2 & 1 & 1 \\\\ 1 & 6 & 1 \\end{vmatrix} = (1 + 2 - 12) - (-1 + 6 + 4) = -9 - 9 = -18 \\implies y = \\frac{-18}{-9} = 2$.',
          '$D_z = \\begin{vmatrix} 1 & 1 & 2 \\\\ 2 & -1 & 1 \\\\ 1 & 2 & 6 \\end{vmatrix} = (-6 + 1 + 8) - (-2 + 2 + 12) = 3 - 12 = -9 \\implies z = \\frac{-9}{-9} = 1$.',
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
          '$D = \\begin{vmatrix} 3 & 4 \\\\ 2 & -1 \\end{vmatrix} = -3 - 8 = -11$.',
          '$D_y = \\begin{vmatrix} 3 & 10 \\\\ 2 & 3 \\end{vmatrix} = 9 - 20 = -11$.',
          '$y = \\frac{D_y}{D} = \\frac{-11}{-11} = 1$.',
        ],
        answer: '$y = 1$.',
      },
    ],
  },
];
